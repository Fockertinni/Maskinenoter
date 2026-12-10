-- =====================================================================
-- Maskinenoter.dk: profilsiden (profil.html), runde 2
-- Kør i Supabase: SQL Editor > New query > indsæt hele filen > Run. Kan køres igen.
--
-- Indhold:
--   1. quizsvar og fejlmeldinger (samme som 01-overvaagning.sql, afsnit 1-2)
--   2. laest, favoritter, quizstatus, studiedata (samme som 02-studie.sql)
--   3. Eksamensdatoer og automatisk skift til næste semester
--   4. Profilbillede (privat Storage-mappe 'profilbilleder')
--   5. Slet min profil
-- Afsnit 1 og 2 står her, så du kun skal køre én fil. Har du allerede kørt
-- 01-overvaagning.sql og 02-studie.sql, gør det ingenting at køre dem igen.
-- =====================================================================

-- ---------- 1a. Quizsvar: én række pr. færdigt quizspørgsmål ------------
create table if not exists public.quizsvar (
  id           bigint generated always as identity primary key,
  bruger_id    uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  sti          text not null check (char_length(sti) <= 300),
  nr           int  not null check (nr >= 0 and nr < 1000),
  spoergsmaal  text check (char_length(spoergsmaal) <= 300),
  rigtigt      boolean not null,
  forsoeg      int not null default 1 check (forsoeg between 1 and 20),
  tidspunkt    timestamptz not null default now()
);
create index if not exists quizsvar_bruger_tid on public.quizsvar (bruger_id, tidspunkt desc);
create index if not exists quizsvar_spg on public.quizsvar (sti, nr);
alter table public.quizsvar enable row level security;
drop policy if exists "gem eget quizsvar" on public.quizsvar;
create policy "gem eget quizsvar" on public.quizsvar for insert to authenticated with check (bruger_id = auth.uid());
drop policy if exists "se egne quizsvar" on public.quizsvar;
create policy "se egne quizsvar" on public.quizsvar for select to authenticated using (bruger_id = auth.uid() or public.er_admin());
revoke all on public.quizsvar from anon;
revoke update, delete on public.quizsvar from authenticated;
grant  select, insert on public.quizsvar to authenticated;

-- ---------- 1b. Fejlmeldinger (knappen "Fandt du en fejl?") -------------
create table if not exists public.fejlmeldinger (
  id         bigint generated always as identity primary key,
  bruger_id  uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  type       text not null default 'fejl' check (type in ('fejl', 'oenske')),
  sti        text check (char_length(sti) <= 500),
  titel      text check (char_length(titel) <= 200),
  tekst      text not null check (char_length(tekst) between 1 and 2000),
  status     text not null default 'ny' check (status in ('ny', 'set', 'loest')),
  oprettet   timestamptz not null default now()
);
create index if not exists fejlmeldinger_tid on public.fejlmeldinger (oprettet desc);
alter table public.fejlmeldinger enable row level security;
drop policy if exists "send fejlmelding" on public.fejlmeldinger;
create policy "send fejlmelding" on public.fejlmeldinger for insert to authenticated with check (bruger_id = auth.uid() and status = 'ny');
drop policy if exists "se egne fejlmeldinger" on public.fejlmeldinger;
create policy "se egne fejlmeldinger" on public.fejlmeldinger for select to authenticated using (bruger_id = auth.uid() or public.er_admin());
revoke all on public.fejlmeldinger from anon;
revoke update, delete on public.fejlmeldinger from authenticated;
grant  select, insert on public.fejlmeldinger to authenticated;

-- ---------- 2. Læst, favoritter, quizstatus og studiedata ---------------
create table if not exists public.laest (
  bruger_id  uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  sti        text not null check (char_length(sti) <= 300),
  tidspunkt  timestamptz not null default now(),
  primary key (bruger_id, sti)
);
create table if not exists public.favoritter (
  bruger_id  uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  sti        text not null check (char_length(sti) <= 500),
  titel      text check (char_length(titel) <= 200),
  oprettet   timestamptz not null default now(),
  primary key (bruger_id, sti)
);
create table if not exists public.quizstatus (
  bruger_id  uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  noegle     text not null check (char_length(noegle) <= 100),
  sti        text check (char_length(sti) <= 300),
  data       jsonb not null default '{}'::jsonb check (pg_column_size(data) < 60000),
  rigtige    int not null default 0,
  besvaret   int not null default 0,
  antal      int not null default 0,
  opdateret  timestamptz not null default now(),
  primary key (bruger_id, noegle)
);
create table if not exists public.studiedata (
  bruger_id  uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  noegle     text not null check (char_length(noegle) <= 100),
  data       jsonb not null default '{}'::jsonb check (pg_column_size(data) < 200000),
  opdateret  timestamptz not null default now(),
  primary key (bruger_id, noegle)
);

-- ---------- 3. Eksamensdatoer ------------------------------------------
create table if not exists public.eksamener (
  id         bigint generated always as identity primary key,
  bruger_id  uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  fag        text not null check (char_length(btrim(fag)) between 1 and 80),   -- fag-id (fx 'el2') eller et navn
  semester   text check (char_length(semester) <= 20),                         -- fx 'M5'
  dato       date not null,
  oprettet   timestamptz not null default now()
);
comment on table public.eksamener is 'Brugerens egne eksamensdatoer. Bruges til nedtælling og til at rykke semester automatisk.';
create index if not exists eksamener_bruger on public.eksamener (bruger_id, dato);

-- Samme regler for alle de personlige tabeller: man ser og retter kun sit eget
alter table public.laest      enable row level security;
alter table public.favoritter enable row level security;
alter table public.quizstatus enable row level security;
alter table public.studiedata enable row level security;
alter table public.eksamener  enable row level security;
do $$
declare t text;
begin
  foreach t in array array['laest', 'favoritter', 'quizstatus', 'studiedata', 'eksamener'] loop
    execute format('drop policy if exists "se egne" on public.%I', t);
    execute format('drop policy if exists "gem egne" on public.%I', t);
    execute format('drop policy if exists "ret egne" on public.%I', t);
    execute format('drop policy if exists "slet egne" on public.%I', t);
    execute format('create policy "gem egne" on public.%I for insert to authenticated with check (bruger_id = auth.uid())', t);
    execute format('create policy "ret egne" on public.%I for update to authenticated using (bruger_id = auth.uid()) with check (bruger_id = auth.uid())', t);
    execute format('create policy "slet egne" on public.%I for delete to authenticated using (bruger_id = auth.uid())', t);
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;
-- Admin må også læse læst og quizstatus (statistik). Resten er privat.
create policy "se egne" on public.laest      for select to authenticated using (bruger_id = auth.uid() or public.er_admin());
create policy "se egne" on public.quizstatus for select to authenticated using (bruger_id = auth.uid() or public.er_admin());
create policy "se egne" on public.favoritter for select to authenticated using (bruger_id = auth.uid());
create policy "se egne" on public.studiedata for select to authenticated using (bruger_id = auth.uid());
create policy "se egne" on public.eksamener  for select to authenticated using (bruger_id = auth.uid());

-- ---------- 3b. Automatisk skift til næste semester ----------------------
-- Når alle dine eksamener for dit nuværende semester (fx M5) ligger før i dag,
-- rykker du til næste semester (M5 -> M6, M9 -> Færdig). Kaldes af auth/vagt.js
-- én gang pr. besøg. Kan slås fra på profilen (auto_semester).
alter table public.profiler add column if not exists auto_semester boolean not null default true;
alter table public.profiler add column if not exists billede text check (char_length(billede) <= 200);   -- sti i 'profilbilleder'
grant update (navn, skole, semester, auto_semester, billede) on public.profiler to authenticated;

create or replace function public.tjek_semester()
returns text language plpgsql volatile security definer set search_path = '' as $$
declare p record; idag date := (now() at time zone 'Europe/Copenhagen')::date; ny text;
begin
  select id, semester, auto_semester into p from public.profiler where id = auth.uid();
  if p.id is null or not p.auto_semester or p.semester is null or p.semester !~ '^M[1-9]$' then return null; end if;
  if not exists (select 1 from public.eksamener where bruger_id = p.id and semester = p.semester) then return null; end if;
  if exists (select 1 from public.eksamener where bruger_id = p.id and semester = p.semester and dato >= idag) then return null; end if;
  ny := case when p.semester = 'M9' then 'Færdig' else 'M' || (substr(p.semester, 2)::int + 1) end;
  update public.profiler set semester = ny where id = p.id;
  return ny;
end $$;
revoke execute on function public.tjek_semester() from public, anon;
grant  execute on function public.tjek_semester() to authenticated;

-- ---------- 4. Profilbillede ---------------------------------------------
-- Privat mappe. Billedet skaleres ned til 256x256 i browseren før upload.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('profilbilleder', 'profilbilleder', false, 1048576, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "profilbilleder: egne" on storage.objects;
create policy "profilbilleder: egne" on storage.objects
  for all to authenticated
  using (bucket_id = 'profilbilleder' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'profilbilleder' and (storage.foldername(name))[1] = auth.uid()::text);

-- ---------- 5. Slet min profil -------------------------------------------
-- Sletter login og alt med on delete cascade. Billede og upublicerede filer
-- slettes af profil.html via Storage lige før. Admin kan ikke slette sig selv.
create or replace function public.slet_min_profil()
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Ikke logget ind'; end if;
  if exists (select 1 from public.profiler where id = auth.uid() and er_admin) then
    raise exception 'Du er admin. Fjern admin-rettigheden først.';
  end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke execute on function public.slet_min_profil() from public, anon;
grant  execute on function public.slet_min_profil() to authenticated;
