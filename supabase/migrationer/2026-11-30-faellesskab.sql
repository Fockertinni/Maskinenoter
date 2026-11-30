-- =====================================================================
-- Maskinenoter.dk: fællesskab (kommentarer, forslag og nyheder)
-- Kræver at supabase/schema.sql er kørt først (tabellen profiler og er_admin()).
-- Kør hele filen én gang i Supabase: SQL Editor > New query > indsæt > Run.
-- Filen kan køres igen uden at noget går tabt.
-- =====================================================================

-- ---------- 1. Kommentarer og spørgsmål under hvert emne --------------
create table if not exists public.kommentarer (
  id         bigint generated always as identity primary key,
  side       text not null check (char_length(side) between 1 and 300 and side ~ '^[A-Za-z0-9_./-]+$'),   -- fx 'noter/el2/trefaset.html'
  bruger_id  uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  navn       text,                                                         -- sættes automatisk fra profilen
  fra_admin  boolean not null default false,                               -- sættes automatisk (Martins svar får et mærke)
  svar_til   bigint references public.kommentarer (id) on delete cascade,  -- null = nyt spørgsmål, ellers et svar
  tekst      text not null check (char_length(btrim(tekst)) between 1 and 2000),
  oprettet   timestamptz not null default now()
);
comment on table public.kommentarer is 'Spørgsmål og kommentarer under emnesiderne. Brugeren kan slette sine egne, admin kan slette alle.';
create index if not exists kommentarer_side on public.kommentarer (side, oprettet);
create index if not exists kommentarer_tid  on public.kommentarer (oprettet desc);

-- Udfylder navn, admin-mærke og tidspunkt, så de ikke kan forfalskes fra browseren.
-- Svar på et svar hænges på det oprindelige spørgsmål (kun ét niveau).
create or replace function public.ny_kommentar()
returns trigger language plpgsql security definer set search_path = '' as $$
declare forælder record;
begin
  new.bruger_id := auth.uid();
  new.oprettet  := now();
  new.tekst     := btrim(new.tekst);
  select coalesce(nullif(btrim(p.navn), ''), 'Studerende'), p.er_admin
    into new.navn, new.fra_admin
    from public.profiler p where p.id = auth.uid();
  new.fra_admin := coalesce(new.fra_admin, false);
  if new.svar_til is not null then
    select id, side, svar_til into forælder from public.kommentarer where id = new.svar_til;
    if not found then raise exception 'Kommentaren findes ikke længere'; end if;
    new.side     := forælder.side;
    new.svar_til := coalesce(forælder.svar_til, forælder.id);
  end if;
  return new;
end $$;

drop trigger if exists ved_ny_kommentar on public.kommentarer;
create trigger ved_ny_kommentar before insert on public.kommentarer
  for each row execute function public.ny_kommentar();

alter table public.kommentarer enable row level security;

drop policy if exists "alle indloggede læser kommentarer" on public.kommentarer;
create policy "alle indloggede læser kommentarer" on public.kommentarer
  for select to authenticated using (true);

drop policy if exists "skriv egen kommentar" on public.kommentarer;
create policy "skriv egen kommentar" on public.kommentarer
  for insert to authenticated with check (bruger_id = auth.uid());

drop policy if exists "slet egen kommentar eller som admin" on public.kommentarer;
create policy "slet egen kommentar eller som admin" on public.kommentarer
  for delete to authenticated using (bruger_id = auth.uid() or public.er_admin());

revoke all on public.kommentarer from anon;
revoke update on public.kommentarer from authenticated;
grant  select, insert, delete on public.kommentarer to authenticated;

-- ---------- 2. Forslag til nye noter og rettelser ----------------------
create table if not exists public.forslag (
  id          bigint generated always as identity primary key,
  bruger_id   uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  type        text not null check (type in ('rettelse', 'ny')),
  fag         text check (char_length(fag) <= 80),
  side        text check (char_length(side) <= 300 and side ~ '^[A-Za-z0-9_./-]+$'),        -- siden rettelsen handler om (kan være tom)
  titel       text not null check (char_length(btrim(titel)) between 1 and 150),
  tekst       text not null check (char_length(btrim(tekst)) between 1 and 20000),
  link        text check (char_length(link) <= 500),        -- fx et delt Google Drive- eller OneDrive-link
  status      text not null default 'afventer' check (status in ('afventer', 'godkendt', 'afvist')),
  admin_svar  text check (char_length(admin_svar) <= 2000),
  oprettet    timestamptz not null default now(),
  behandlet   timestamptz
);
comment on table public.forslag is 'Forslag fra brugerne. Kun admin kan godkende eller afvise (admin-faelles.html).';
create index if not exists forslag_status on public.forslag (status, oprettet desc);
create index if not exists forslag_bruger on public.forslag (bruger_id, oprettet desc);

alter table public.forslag enable row level security;

drop policy if exists "send eget forslag" on public.forslag;
create policy "send eget forslag" on public.forslag
  for insert to authenticated
  with check (bruger_id = auth.uid() and status = 'afventer' and admin_svar is null and behandlet is null);

drop policy if exists "se egne forslag eller som admin" on public.forslag;
create policy "se egne forslag eller som admin" on public.forslag
  for select to authenticated using (bruger_id = auth.uid() or public.er_admin());

drop policy if exists "admin behandler forslag" on public.forslag;
create policy "admin behandler forslag" on public.forslag
  for update to authenticated using (public.er_admin()) with check (public.er_admin());

drop policy if exists "admin sletter forslag" on public.forslag;
create policy "admin sletter forslag" on public.forslag
  for delete to authenticated using (public.er_admin());

revoke all on public.forslag from anon;
revoke update on public.forslag from authenticated;
grant  select, insert, delete on public.forslag to authenticated;
grant  update (status, admin_svar, behandlet) on public.forslag to authenticated;   -- og RLS siger: kun admin

-- ---------- 3. Nyheder (banneret nederst på siderne) -------------------
create table if not exists public.nyheder (
  id        bigint generated always as identity primary key,
  titel     text not null check (char_length(btrim(titel)) between 1 and 120),
  tekst     text check (char_length(tekst) <= 500),
  link      text check (char_length(link) <= 500),            -- fx 'noter/el2/trefaset.html' eller 'index.html#m5-el2'
  aktiv     boolean not null default true,
  vis_til   date,                                             -- tom = vises indtil den slås fra
  oprettet  timestamptz not null default now()
);
comment on table public.nyheder is 'Nyheder der vises som banner. Kun admin kan oprette og rette.';

alter table public.nyheder enable row level security;

drop policy if exists "alle indloggede læser nyheder" on public.nyheder;
create policy "alle indloggede læser nyheder" on public.nyheder
  for select to authenticated using (aktiv or public.er_admin());

drop policy if exists "admin skriver nyheder" on public.nyheder;
create policy "admin skriver nyheder" on public.nyheder
  for all to authenticated using (public.er_admin()) with check (public.er_admin());

revoke all on public.nyheder from anon;
grant  select, insert, update, delete on public.nyheder to authenticated;

-- ---------- 4. Tal til admin-badgen ------------------------------------
create or replace function public.admin_faelles_nyt()
returns table (forslag_afventer bigint, kommentarer_7d bigint)
language sql stable security definer set search_path = '' as $$
  select (select count(*) from public.forslag where status = 'afventer'),
         (select count(*) from public.kommentarer where oprettet > now() - interval '7 days' and not fra_admin)
  where public.er_admin();
$$;
revoke execute on function public.admin_faelles_nyt() from public, anon;
grant  execute on function public.admin_faelles_nyt() to authenticated;

-- ---------- 5. Første nyhed --------------------------------------------
insert into public.nyheder (titel, tekst, link)
select 'Nu kan du stille spørgsmål under hvert emne',
       'Nederst på alle emnesider kan du spørge, svare andre og foreslå rettelser eller nye noter.',
       'foreslaa.html'
where not exists (select 1 from public.nyheder);
