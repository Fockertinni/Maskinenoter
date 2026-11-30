-- =====================================================================
-- Maskinenoter.dk, migration 01: overvågning til admin.html
-- Forudsætter supabase/schema.sql. Kør hele filen én gang i Supabase:
-- SQL Editor > New query > indsæt > Run. Den kan køres igen uden at noget går tabt.
--
-- Indhold:
--   1. Tabellen quizsvar       (én række pr. færdigt quizspørgsmål)
--   2. Tabellen fejlmeldinger  (fejlknappen og ønsker fra brugerne)
--   3. Statistikfunktioner til admin.html (kun for admin)
--
-- Admins (profiler.er_admin = true) tælles ikke med i de nye tal, så
-- dine egne besøg ikke forvrænger billedet.
-- =====================================================================

-- ---------- 1. Quizsvar ----------------------------------------------
create table if not exists public.quizsvar (
  id           bigint generated always as identity primary key,
  bruger_id    uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  sti          text not null check (char_length(sti) <= 300),          -- emnesiden, fx 'noter/el2/trefaset.html' (uden ?vis og #)
  nr           int  not null check (nr >= 0 and nr < 1000),            -- spørgsmålets plads i sidens quiz, 0-baseret
  spoergsmaal  text check (char_length(spoergsmaal) <= 300),           -- ren tekst uden HTML
  rigtigt      boolean not null,
  forsoeg      int not null default 1 check (forsoeg between 1 and 20),
  tidspunkt    timestamptz not null default now()
);
comment on table public.quizsvar is 'Én række hver gang en bruger er færdig med et quizspørgsmål. Skrives af quizsiderne.';
create index if not exists quizsvar_bruger_tid on public.quizsvar (bruger_id, tidspunkt desc);
create index if not exists quizsvar_spg on public.quizsvar (sti, nr);

alter table public.quizsvar enable row level security;

drop policy if exists "gem eget quizsvar" on public.quizsvar;
create policy "gem eget quizsvar" on public.quizsvar
  for insert to authenticated with check (bruger_id = auth.uid());

drop policy if exists "se egne quizsvar" on public.quizsvar;
create policy "se egne quizsvar" on public.quizsvar
  for select to authenticated using (bruger_id = auth.uid() or public.er_admin());

revoke all on public.quizsvar from anon;
revoke update, delete on public.quizsvar from authenticated;
grant  select, insert on public.quizsvar to authenticated;

-- ---------- 2. Fejlmeldinger og ønsker -------------------------------
create table if not exists public.fejlmeldinger (
  id         bigint generated always as identity primary key,
  bruger_id  uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  type       text not null default 'fejl' check (type in ('fejl', 'oenske')),
  sti        text check (char_length(sti) <= 500),                     -- siden man stod på
  titel      text check (char_length(titel) <= 200),                   -- sidens titel
  tekst      text not null check (char_length(tekst) between 1 and 2000),
  status     text not null default 'ny' check (status in ('ny', 'set', 'loest')),
  oprettet   timestamptz not null default now()
);
comment on table public.fejlmeldinger is 'Fejl og ønsker sendt fra "Fandt du en fejl?"-knappen. Ses i indbakken på admin.html.';
create index if not exists fejlmeldinger_tid on public.fejlmeldinger (oprettet desc);

alter table public.fejlmeldinger enable row level security;

drop policy if exists "send fejlmelding" on public.fejlmeldinger;
create policy "send fejlmelding" on public.fejlmeldinger
  for insert to authenticated with check (bruger_id = auth.uid() and status = 'ny');

drop policy if exists "se egne fejlmeldinger" on public.fejlmeldinger;
create policy "se egne fejlmeldinger" on public.fejlmeldinger
  for select to authenticated using (bruger_id = auth.uid() or public.er_admin());

revoke all on public.fejlmeldinger from anon;
revoke update, delete on public.fejlmeldinger from authenticated;
grant  select, insert on public.fejlmeldinger to authenticated;

-- ---------- 3. Statistik til admin.html ------------------------------

-- Alle sider med visninger i perioden (ikke kun top 50), evt. kun læst af ét semester.
-- admin.html lægger sider uden visninger til og grupperer pr. fag.
create or replace function public.admin_sider_alle(antal_dage int default 30, bruger_semester text default null)
returns table (side text, titel text, visninger bigint, brugere bigint, sidst timestamptz)
language sql stable security definer set search_path = '' as $$
  select split_part(split_part(v.sti, '#', 1), '?', 1), max(v.titel), count(*), count(distinct v.bruger_id), max(v.tidspunkt)
  from public.sidevisninger v join public.profiler p on p.id = v.bruger_id
  where public.er_admin() and not p.er_admin
    and v.tidspunkt > now() - make_interval(days => antal_dage)
    and (bruger_semester is null or p.semester = bruger_semester)
  group by 1 order by 3 desc limit 3000;
$$;

-- Pr. dag: visninger, aktive brugere og nye profiler.
create or replace function public.admin_aktivitet(antal_dage int default 30)
returns table (dag date, visninger bigint, brugere bigint, nye bigint)
language sql stable security definer set search_path = '' as $$
  with dage as (
    select generate_series((now() at time zone 'Europe/Copenhagen')::date - (antal_dage - 1),
                           (now() at time zone 'Europe/Copenhagen')::date, interval '1 day')::date as dag
  ), v as (
    select (v.tidspunkt at time zone 'Europe/Copenhagen')::date as dag, count(*) as visninger, count(distinct v.bruger_id) as brugere
    from public.sidevisninger v join public.profiler p on p.id = v.bruger_id
    where not p.er_admin and v.tidspunkt > now() - make_interval(days => antal_dage + 1)
    group by 1
  ), n as (
    select (oprettet at time zone 'Europe/Copenhagen')::date as dag, count(*) as nye
    from public.profiler where not er_admin and oprettet > now() - make_interval(days => antal_dage + 1)
    group by 1
  )
  select d.dag, coalesce(v.visninger, 0), coalesce(v.brugere, 0), coalesce(n.nye, 0)
  from dage d left join v using (dag) left join n using (dag)
  where public.er_admin()
  order by d.dag;
$$;

-- Pr. uge (mandag-søndag): aktive brugere, heraf første uge og heraf tilbagevendende.
create or replace function public.admin_uger(antal_uger int default 12)
returns table (uge date, aktive bigint, foerste_gang bigint, tilbagevendende bigint, visninger bigint)
language sql stable security definer set search_path = '' as $$
  with u as (
    select v.bruger_id, date_trunc('week', v.tidspunkt at time zone 'Europe/Copenhagen')::date as uge, count(*) as visninger
    from public.sidevisninger v join public.profiler p on p.id = v.bruger_id
    where not p.er_admin
    group by 1, 2
  ), f as (
    select bruger_id, min(uge) as foerste from u group by 1
  )
  select u.uge, count(*), count(*) filter (where f.foerste = u.uge), count(*) filter (where f.foerste < u.uge), sum(u.visninger)::bigint
  from u join f using (bruger_id)
  where public.er_admin()
    and u.uge > date_trunc('week', now() at time zone 'Europe/Copenhagen')::date - 7 * antal_uger
  group by u.uge order by u.uge;
$$;

-- Kommer folk igen? Nøgletal over alle brugere (uden admins).
create or replace function public.admin_fastholdelse()
returns table (brugere bigint, med_besoeg bigint, flere_dage bigint, efter_7_dage bigint, aktive_14d bigint, gns_dage numeric)
language sql stable security definer set search_path = '' as $$
  with d as (
    select p.id, p.oprettet,
           count(distinct (v.tidspunkt at time zone 'Europe/Copenhagen')::date) as dage,
           bool_or(v.tidspunkt > p.oprettet + interval '7 days') as senere,
           bool_or(v.tidspunkt > now() - interval '14 days') as nylig
    from public.profiler p left join public.sidevisninger v on v.bruger_id = p.id
    where not p.er_admin
    group by p.id
  )
  select count(*), count(*) filter (where dage > 0), count(*) filter (where dage >= 2),
         count(*) filter (where senere), count(*) filter (where nylig),
         round(avg(dage) filter (where dage > 0), 1)
  from d where public.er_admin();
$$;

-- Kohorter: brugere oprettet i samme uge, og hvor mange der var aktive 1, 2, 3 og 4 uger efter.
-- null = den uge er ikke kommet endnu.
create or replace function public.admin_kohorter(antal_uger int default 8)
returns table (kohorte date, brugere bigint, uge1 bigint, uge2 bigint, uge3 bigint, uge4 bigint)
language sql stable security definer set search_path = '' as $$
  with p as (
    select id, date_trunc('week', oprettet at time zone 'Europe/Copenhagen')::date as kohorte
    from public.profiler where not er_admin
  ), a as (
    select distinct v.bruger_id, date_trunc('week', v.tidspunkt at time zone 'Europe/Copenhagen')::date as uge
    from public.sidevisninger v
  ), nu as (select date_trunc('week', now() at time zone 'Europe/Copenhagen')::date as uge)
  select p.kohorte, count(distinct p.id),
    case when p.kohorte + 7  <= nu.uge then count(distinct a.bruger_id) filter (where a.uge = p.kohorte + 7)  end,
    case when p.kohorte + 14 <= nu.uge then count(distinct a.bruger_id) filter (where a.uge = p.kohorte + 14) end,
    case when p.kohorte + 21 <= nu.uge then count(distinct a.bruger_id) filter (where a.uge = p.kohorte + 21) end,
    case when p.kohorte + 28 <= nu.uge then count(distinct a.bruger_id) filter (where a.uge = p.kohorte + 28) end
  from p cross join nu left join a on a.bruger_id = p.id
  where public.er_admin() and p.kohorte > nu.uge - 7 * antal_uger
  group by p.kohorte, nu.uge order by p.kohorte desc;
$$;

-- Fordeling på skole og semester (alle kombinationer, admin.html summerer).
create or replace function public.admin_fordeling()
returns table (skole text, semester text, brugere bigint, aktive_7d bigint, aktive_30d bigint)
language sql stable security definer set search_path = '' as $$
  select coalesce(nullif(p.skole, ''), 'Ikke oplyst'), coalesce(nullif(p.semester, ''), 'Ikke oplyst'), count(*),
         count(*) filter (where exists (select 1 from public.sidevisninger v where v.bruger_id = p.id and v.tidspunkt > now() - interval '7 days')),
         count(*) filter (where exists (select 1 from public.sidevisninger v where v.bruger_id = p.id and v.tidspunkt > now() - interval '30 days'))
  from public.profiler p
  where public.er_admin() and not p.er_admin
  group by 1, 2 order by 3 desc;
$$;

-- Quizstatistik: hvert spørgsmål med antal svar og hvor mange der var forkerte.
create or replace function public.admin_quiz(antal_dage int default 365)
returns table (sti text, nr int, spoergsmaal text, svar bigint, forkerte bigint, brugere bigint, gns_forsoeg numeric)
language sql stable security definer set search_path = '' as $$
  select q.sti, q.nr, max(q.spoergsmaal), count(*), count(*) filter (where not q.rigtigt),
         count(distinct q.bruger_id), round(avg(q.forsoeg), 2)
  from public.quizsvar q join public.profiler p on p.id = q.bruger_id
  where public.er_admin() and not p.er_admin
    and q.tidspunkt > now() - make_interval(days => antal_dage)
  group by q.sti, q.nr
  order by count(*) filter (where not q.rigtigt)::numeric / count(*) desc, count(*) desc
  limit 2000;
$$;

-- Indbakken: fejlmeldinger og ønsker med afsender.
create or replace function public.admin_fejlmeldinger(antal int default 300)
returns table (id bigint, type text, sti text, titel text, tekst text, status text, oprettet timestamptz, navn text, email text, skole text, semester text)
language sql stable security definer set search_path = '' as $$
  select f.id, f.type, f.sti, f.titel, f.tekst, f.status, f.oprettet, p.navn, p.email, p.skole, p.semester
  from public.fejlmeldinger f left join public.profiler p on p.id = f.bruger_id
  where public.er_admin()
  order by (f.status = 'ny') desc, f.oprettet desc
  limit least(antal, 1000);
$$;

-- Marker en fejlmelding som ny, set eller løst.
create or replace function public.admin_saet_status(melding_id bigint, ny_status text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.er_admin() then raise exception 'Kun for admin'; end if;
  if ny_status not in ('ny', 'set', 'loest') then raise exception 'Ukendt status: %', ny_status; end if;
  update public.fejlmeldinger set status = ny_status where id = melding_id;
end $$;

revoke execute on function public.admin_sider_alle(int, text), public.admin_aktivitet(int), public.admin_uger(int),
  public.admin_fastholdelse(), public.admin_kohorter(int), public.admin_fordeling(), public.admin_quiz(int),
  public.admin_fejlmeldinger(int), public.admin_saet_status(bigint, text) from public, anon;
grant execute on function public.admin_sider_alle(int, text), public.admin_aktivitet(int), public.admin_uger(int),
  public.admin_fastholdelse(), public.admin_kohorter(int), public.admin_fordeling(), public.admin_quiz(int),
  public.admin_fejlmeldinger(int), public.admin_saet_status(bigint, text) to authenticated;
