-- =====================================================================
-- Maskinenoter.dk: undervisere og dokumenter fra undervisere
-- Kræver at supabase/schema.sql er kørt først (tabellen profiler og er_admin()).
-- Kør hele filen én gang i Supabase: SQL Editor > New query > indsæt > Run.
-- Filen kan køres igen uden at noget går tabt.
--
-- Sådan hænger det sammen:
--   1. Når man opretter en profil, kan man vælge "Underviser". Så står profilen som
--      'afventer', til Martin (admin) godkender den på admin-undervisning.html.
--      Ingen kan gøre sig selv til underviser: kun admin kan godkende.
--   2. Godkendte undervisere kan uploade filer på underviser.html. Filerne ligger i en
--      privat Storage-mappe ('undervisning') og kan kun ses af underviseren selv og admin.
--   3. Admin gennemser, retter titel/fag/tekst og trykker "Publicér". Først da kan alle
--      indloggede se og hente filen på materiale.html.
-- =====================================================================

-- ---------- 1. Underviser-felter på profilen ---------------------------
alter table public.profiler add column if not exists underviser text
  check (underviser in ('afventer', 'godkendt', 'afvist'));          -- null = studerende
alter table public.profiler add column if not exists underviser_info text
  check (char_length(underviser_info) <= 300);                        -- fx 'Elektroteknik 2 på Teknika'
alter table public.profiler add column if not exists underviser_behandlet timestamptz;
comment on column public.profiler.underviser is 'null = studerende. afventer/godkendt/afvist sættes ved tilmelding og af admin. Brugeren kan ikke selv rette feltet.';

-- (Brugerne har kun lov til at rette navn, skole og semester, jf. schema.sql. Det gælder stadig.)

-- Sæt 'afventer', når nogen opretter en profil som underviser.
-- Ligger i sin egen trigger, så schema.sql kan køres igen uden at fjerne den.
-- Triggere kører i navne-rækkefølge, så denne kører efter ved_ny_bruger, der laver profilen.
create or replace function public.ny_bruger_underviser()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.raw_user_meta_data ->> 'rolle' = 'underviser' then
    update public.profiler
       set underviser = 'afventer',
           underviser_info = left(new.raw_user_meta_data ->> 'underviser_info', 300)
     where id = new.id and underviser is null;
  end if;
  return new;
end $$;

drop trigger if exists ved_ny_bruger_underviser on auth.users;
create trigger ved_ny_bruger_underviser after insert on auth.users
  for each row execute function public.ny_bruger_underviser();

-- En bruger der allerede har en profil, kan bede om at blive underviser (underviser.html)
create or replace function public.anmod_underviser(info text)
returns text language plpgsql security definer set search_path = '' as $$
declare st text;
begin
  if auth.uid() is null then raise exception 'Ikke logget ind'; end if;
  update public.profiler
     set underviser = 'afventer', underviser_info = left(btrim(info), 300), underviser_behandlet = null
   where id = auth.uid() and (underviser is null or underviser = 'afvist')
   returning underviser into st;
  return coalesce(st, (select underviser from public.profiler where id = auth.uid()));
end $$;

-- Er jeg godkendt underviser?
create or replace function public.er_underviser()
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce((select underviser = 'godkendt' from public.profiler where id = auth.uid()), false);
$$;

-- Admin godkender, afviser eller fjerner underviser-status
create or replace function public.admin_saet_underviser(bruger uuid, ny_status text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.er_admin() then raise exception 'Kun admin'; end if;
  if ny_status is not null and ny_status not in ('afventer', 'godkendt', 'afvist') then raise exception 'Ukendt status'; end if;
  update public.profiler
     set underviser = ny_status, underviser_behandlet = case when ny_status in ('godkendt', 'afvist') then now() end
   where id = bruger;
end $$;

revoke execute on function public.anmod_underviser(text), public.er_underviser(), public.admin_saet_underviser(uuid, text) from public, anon;
grant  execute on function public.anmod_underviser(text), public.er_underviser(), public.admin_saet_underviser(uuid, text) to authenticated;

-- ---------- 2. Dokumenter -----------------------------------------------
create table if not exists public.dokumenter (
  id           bigint generated always as identity primary key,
  bruger_id    uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  navn         text check (char_length(navn) <= 120),                    -- underviserens navn, vises for de studerende (admin kan rette det)
  titel        text not null check (char_length(btrim(titel)) between 1 and 150),
  beskrivelse  text check (char_length(beskrivelse) <= 2000),
  fag          text check (char_length(fag) <= 80),
  semester     text check (char_length(semester) <= 20),
  fil_sti      text not null unique check (char_length(fil_sti) <= 400),   -- sti i Storage-mappen 'undervisning': '<bruger-id>/<tid>-<filnavn>'
  fil_navn     text not null check (char_length(fil_navn) <= 200),        -- det oprindelige filnavn
  fil_type     text check (char_length(fil_type) <= 120),
  stoerrelse   bigint,
  status       text not null default 'afventer' check (status in ('afventer', 'publiceret', 'afvist')),
  admin_svar   text check (char_length(admin_svar) <= 2000),
  oprettet     timestamptz not null default now(),
  behandlet    timestamptz
);
comment on table public.dokumenter is 'Filer uploadet af undervisere. Kun admin kan publicere dem (admin-undervisning.html). Publicerede ses af alle indloggede på materiale.html.';
create index if not exists dokumenter_status on public.dokumenter (status, oprettet desc);
create index if not exists dokumenter_bruger on public.dokumenter (bruger_id, oprettet desc);

-- Upload: bruger_id, tidspunkt og status sættes af databasen, så de ikke kan forfalskes
create or replace function public.nyt_dokument()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  new.bruger_id  := auth.uid();
  new.oprettet   := now();
  new.status     := 'afventer';
  new.admin_svar := null;
  new.behandlet  := null;
  new.titel      := btrim(new.titel);
  select nullif(btrim(p.navn), '') into new.navn from public.profiler p where p.id = auth.uid();
  if split_part(new.fil_sti, '/', 1) <> auth.uid()::text then
    raise exception 'Filen skal ligge i din egen mappe';
  end if;
  return new;
end $$;

drop trigger if exists ved_nyt_dokument on public.dokumenter;
create trigger ved_nyt_dokument before insert on public.dokumenter
  for each row execute function public.nyt_dokument();

alter table public.dokumenter enable row level security;

drop policy if exists "se publicerede, egne eller som admin" on public.dokumenter;
create policy "se publicerede, egne eller som admin" on public.dokumenter
  for select to authenticated using (status = 'publiceret' or bruger_id = auth.uid() or public.er_admin());

drop policy if exists "underviser uploader" on public.dokumenter;
create policy "underviser uploader" on public.dokumenter
  for insert to authenticated with check (bruger_id = auth.uid() and public.er_underviser());

drop policy if exists "admin behandler dokumenter" on public.dokumenter;
create policy "admin behandler dokumenter" on public.dokumenter
  for update to authenticated using (public.er_admin()) with check (public.er_admin());

drop policy if exists "slet eget upubliceret eller som admin" on public.dokumenter;
create policy "slet eget upubliceret eller som admin" on public.dokumenter
  for delete to authenticated using ((bruger_id = auth.uid() and status <> 'publiceret') or public.er_admin());

revoke all on public.dokumenter from anon;
revoke update on public.dokumenter from authenticated;
grant  select, insert, delete on public.dokumenter to authenticated;
grant  update (navn, titel, beskrivelse, fag, semester, status, admin_svar, behandlet) on public.dokumenter to authenticated;   -- og RLS siger: kun admin

-- ---------- 3. Storage: privat mappe til filerne -------------------------
-- Højst 50 MB pr. fil (gratis-planens grænse). Kun almindelige dokument- og billedtyper.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('undervisning', 'undervisning', false, 52428800, array[
  'application/pdf',
  'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.oasis.opendocument.text', 'application/vnd.oasis.opendocument.presentation', 'application/vnd.oasis.opendocument.spreadsheet',
  'text/plain', 'text/csv', 'image/png', 'image/jpeg', 'image/gif', 'image/webp',
  'application/zip', 'application/x-zip-compressed'
])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Godkendte undervisere må lægge filer i deres egen mappe (<bruger-id>/...)
drop policy if exists "undervisning: underviser uploader" on storage.objects;
create policy "undervisning: underviser uploader" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'undervisning' and (storage.foldername(name))[1] = auth.uid()::text and public.er_underviser());

-- Hente: egne filer, admin alle, og alle indloggede når dokumentet er publiceret
drop policy if exists "undervisning: hent fil" on storage.objects;
create policy "undervisning: hent fil" on storage.objects
  for select to authenticated
  using (bucket_id = 'undervisning' and (
    (storage.foldername(name))[1] = auth.uid()::text
    or public.er_admin()
    or exists (select 1 from public.dokumenter d where d.fil_sti = name and d.status = 'publiceret')
  ));

-- Slette: egne upublicerede filer, eller admin
drop policy if exists "undervisning: slet fil" on storage.objects;
create policy "undervisning: slet fil" on storage.objects
  for delete to authenticated
  using (bucket_id = 'undervisning' and (
    public.er_admin()
    or ((storage.foldername(name))[1] = auth.uid()::text
        and not exists (select 1 from public.dokumenter d where d.fil_sti = name and d.status = 'publiceret'))
  ));

-- ---------- 4. Tal til admin-linket ---------------------------------------
create or replace function public.admin_undervisning_nyt()
returns table (undervisere_afventer bigint, dokumenter_afventer bigint)
language sql stable security definer set search_path = '' as $$
  select (select count(*) from public.profiler where underviser = 'afventer'),
         (select count(*) from public.dokumenter where status = 'afventer')
  where public.er_admin();
$$;
revoke execute on function public.admin_undervisning_nyt() from public, anon;
grant  execute on function public.admin_undervisning_nyt() to authenticated;
