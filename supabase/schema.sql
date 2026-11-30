-- =====================================================================
-- Maskinenoter.dk: database til login og brugsstatistik
-- Kør hele filen én gang i Supabase: SQL Editor > New query > indsæt > Run.
-- Filen kan køres igen uden at noget går tabt (den opretter kun det, der mangler,
-- og erstatter funktioner og regler).
-- =====================================================================

-- ---------- 1. Profiler: én række pr. bruger -------------------------
create table if not exists public.profiler (
  id        uuid primary key references auth.users (id) on delete cascade,
  email     text,
  navn      text,
  skole     text,
  semester  text,
  er_admin  boolean not null default false,
  oprettet  timestamptz not null default now()
);
comment on table public.profiler is 'Én række pr. bruger. Oprettes automatisk, når nogen opretter en profil på login.html.';

-- ---------- 2. Sidevisninger: én række pr. side en bruger åbner ------
create table if not exists public.sidevisninger (
  id         bigint generated always as identity primary key,
  bruger_id  uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  sti        text not null check (char_length(sti) <= 500),   -- fx 'noter/el2/trefaset.html?vis=quiz' eller 'index.html#m5-el2'
  titel      text check (char_length(titel) <= 200),
  tidspunkt  timestamptz not null default now()
);
comment on table public.sidevisninger is 'Logges af auth/vagt.js hver gang en indlogget bruger åbner en side.';
create index if not exists sidevisninger_bruger_tid on public.sidevisninger (bruger_id, tidspunkt desc);
create index if not exists sidevisninger_tid on public.sidevisninger (tidspunkt desc);

-- ---------- 3. Profil oprettes automatisk ved tilmelding --------------
create or replace function public.ny_bruger()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiler (id, email, navn, skole, semester)
  values (
    new.id,
    new.email,
    left(new.raw_user_meta_data ->> 'navn', 80),
    left(new.raw_user_meta_data ->> 'skole', 80),
    left(new.raw_user_meta_data ->> 'semester', 20)
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists ved_ny_bruger on auth.users;
create trigger ved_ny_bruger after insert on auth.users
  for each row execute function public.ny_bruger();

-- ---------- 4. Hvem er admin? ----------------------------------------
create or replace function public.er_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce((select er_admin from public.profiler where id = auth.uid()), false);
$$;

-- ---------- 5. Adgangsregler (Row Level Security) ---------------------
alter table public.profiler      enable row level security;
alter table public.sidevisninger enable row level security;

-- Brugere må se og rette deres egen profil. Admin ser alle.
drop policy if exists "se egen profil" on public.profiler;
create policy "se egen profil" on public.profiler
  for select to authenticated using (id = auth.uid() or public.er_admin());

drop policy if exists "ret egen profil" on public.profiler;
create policy "ret egen profil" on public.profiler
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Kun navn, skole og semester må rettes af brugeren selv (ikke er_admin)
revoke insert, update, delete on public.profiler from anon, authenticated;
grant  select on public.profiler to authenticated;
grant  update (navn, skole, semester) on public.profiler to authenticated;

-- Brugere må kun gemme visninger for sig selv. De ser kun deres egne. Admin ser alle.
drop policy if exists "gem egen visning" on public.sidevisninger;
create policy "gem egen visning" on public.sidevisninger
  for insert to authenticated with check (bruger_id = auth.uid());

drop policy if exists "se egne visninger" on public.sidevisninger;
create policy "se egne visninger" on public.sidevisninger
  for select to authenticated using (bruger_id = auth.uid() or public.er_admin());

revoke all on public.sidevisninger from anon;
revoke update, delete on public.sidevisninger from authenticated;
grant  select, insert on public.sidevisninger to authenticated;

-- ---------- 6. Tal til admin.html (kun for admin) ---------------------
create or replace function public.admin_brugere()
returns table (id uuid, navn text, email text, skole text, semester text, oprettet timestamptz,
               sidst_set timestamptz, visninger bigint, visninger_7d bigint)
language sql stable security definer set search_path = '' as $$
  select p.id, p.navn, p.email, p.skole, p.semester, p.oprettet,
         max(v.tidspunkt), count(v.id), count(v.id) filter (where v.tidspunkt > now() - interval '7 days')
  from public.profiler p
  left join public.sidevisninger v on v.bruger_id = p.id
  where public.er_admin()
  group by p.id
  order by max(v.tidspunkt) desc nulls last;
$$;

create or replace function public.admin_dage(antal_dage int default 30)
returns table (dag date, visninger bigint, brugere bigint)
language sql stable security definer set search_path = '' as $$
  select (v.tidspunkt at time zone 'Europe/Copenhagen')::date, count(*), count(distinct v.bruger_id)
  from public.sidevisninger v
  where public.er_admin() and v.tidspunkt > now() - make_interval(days => antal_dage)
  group by 1 order by 1;
$$;

create or replace function public.admin_sider(antal_dage int default 30)
returns table (side text, titel text, visninger bigint, brugere bigint)
language sql stable security definer set search_path = '' as $$
  -- Grupperer på filen (uden ?vis=… og #…), så de tre dele af et emne tæller sammen
  select split_part(split_part(v.sti, '#', 1), '?', 1), max(v.titel), count(*), count(distinct v.bruger_id)
  from public.sidevisninger v
  where public.er_admin() and v.tidspunkt > now() - make_interval(days => antal_dage)
  group by 1 order by 3 desc limit 50;
$$;

create or replace function public.admin_seneste(antal int default 50)
returns table (tidspunkt timestamptz, navn text, email text, sti text, titel text)
language sql stable security definer set search_path = '' as $$
  select v.tidspunkt, p.navn, p.email, v.sti, v.titel
  from public.sidevisninger v join public.profiler p on p.id = v.bruger_id
  where public.er_admin()
  order by v.tidspunkt desc limit least(antal, 500);
$$;

create or replace function public.admin_overblik()
returns table (brugere bigint, nye_7d bigint, aktive_i_dag bigint, aktive_7d bigint, visninger_i_dag bigint, visninger_7d bigint, visninger_ialt bigint)
language sql stable security definer set search_path = '' as $$
  select
    (select count(*) from public.profiler),
    (select count(*) from public.profiler where oprettet > now() - interval '7 days'),
    (select count(distinct bruger_id) from public.sidevisninger where tidspunkt >= date_trunc('day', now() at time zone 'Europe/Copenhagen') at time zone 'Europe/Copenhagen'),
    (select count(distinct bruger_id) from public.sidevisninger where tidspunkt > now() - interval '7 days'),
    (select count(*) from public.sidevisninger where tidspunkt >= date_trunc('day', now() at time zone 'Europe/Copenhagen') at time zone 'Europe/Copenhagen'),
    (select count(*) from public.sidevisninger where tidspunkt > now() - interval '7 days'),
    (select count(*) from public.sidevisninger)
  where public.er_admin();
$$;

revoke execute on function public.admin_brugere(), public.admin_dage(int), public.admin_sider(int),
  public.admin_seneste(int), public.admin_overblik() from public, anon;
grant execute on function public.admin_brugere(), public.admin_dage(int), public.admin_sider(int),
  public.admin_seneste(int), public.admin_overblik(), public.er_admin() to authenticated;

-- ---------- 7. Gør dig selv til admin --------------------------------
-- Opret først din egen profil på maskinenoter.dk/login.html, og kør så (med din e-mail):
--
--   update public.profiler set er_admin = true where email = 'din@mail.dk';
