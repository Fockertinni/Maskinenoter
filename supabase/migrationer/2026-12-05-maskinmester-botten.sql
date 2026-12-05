-- =====================================================================
-- Maskinenoter.dk: Maskinmester-botten (AI-chat på fagsiderne)
-- Kræver at supabase/schema.sql er kørt først (tabellen profiler og er_admin()).
-- Kør hele filen én gang i Supabase: SQL Editor > New query > indsæt > Run.
-- Filen kan køres igen uden at noget går tabt.
-- =====================================================================

-- ---------- 1. Indstillinger (én række, rettes på admin-bot.html) -----
create table if not exists public.bot_indstillinger (
  id              int primary key default 1 check (id = 1),
  slaaet_til      boolean not null default true,
  loft_pr_bruger  int not null default 20  check (loft_pr_bruger between 0 and 1000),   -- spørgsmål pr. bruger pr. dag
  loft_i_alt      int not null default 500 check (loft_i_alt between 0 and 100000),     -- spørgsmål i alt pr. dag (alle brugere)
  rettet          timestamptz not null default now()
);
comment on table public.bot_indstillinger is 'Lofter for Maskinmester-botten. Admins tæller ikke med i lofterne.';
insert into public.bot_indstillinger (id) values (1) on conflict (id) do nothing;

alter table public.bot_indstillinger enable row level security;
drop policy if exists "alle laeser bot_indstillinger" on public.bot_indstillinger;
create policy "alle laeser bot_indstillinger" on public.bot_indstillinger
  for select to authenticated using (true);
drop policy if exists "admin retter bot_indstillinger" on public.bot_indstillinger;
create policy "admin retter bot_indstillinger" on public.bot_indstillinger
  for update to authenticated using (public.er_admin()) with check (public.er_admin());

-- ---------- 2. Forbrug: én række pr. spørgsmål -----------------------
-- Skrives KUN af Edge Function'en (med service role), så ingen kan snyde med tallene.
create table if not exists public.bot_forbrug (
  id             bigint generated always as identity primary key,
  bruger_id      uuid not null references public.profiler (id) on delete cascade,
  tidspunkt      timestamptz not null default now(),
  fag            text not null,
  sti            text,
  spoergsmaal    text,
  svar           text,
  model          text,
  input_tokens   int not null default 0,
  output_tokens  int not null default 0,
  cache_skrevet  int not null default 0,
  cache_laest    int not null default 0,
  pris_usd       numeric(10,6) not null default 0,
  varighed_ms    int,
  fejl           text                       -- udfyldt hvis Claude ikke kunne svare (tæller ikke med i loftet)
);
comment on table public.bot_forbrug is 'Ét spørgsmål til Maskinmester-botten pr. række. Brugeren ser sine egne, admin ser alle.';
create index if not exists bot_forbrug_bruger_tid on public.bot_forbrug (bruger_id, tidspunkt desc);
create index if not exists bot_forbrug_tid on public.bot_forbrug (tidspunkt desc);

alter table public.bot_forbrug enable row level security;
drop policy if exists "egne eller admin laeser bot_forbrug" on public.bot_forbrug;
create policy "egne eller admin laeser bot_forbrug" on public.bot_forbrug
  for select to authenticated using (bruger_id = auth.uid() or public.er_admin());
-- Ingen insert/update/delete-regler: browseren kan ikke skrive i tabellen.

-- ---------- 3. Status for den indloggede bruger -----------------------
-- Bruges af Edge Function'en (før hvert spørgsmål) og af chatfeltet (viser "x af 20 i dag").
-- "I dag" regnes i dansk tid.
create or replace function public.bot_status()
returns table (slaaet_til boolean, brugt_i_dag int, loft_pr_bruger int, i_alt_i_dag int, loft_i_alt int)
language sql stable security definer set search_path = '' as $$
  with dag as (
    select (date_trunc('day', now() at time zone 'Europe/Copenhagen') at time zone 'Europe/Copenhagen') as start
  )
  select
    i.slaaet_til,
    (select count(*)::int from public.bot_forbrug f, dag
       where f.bruger_id = auth.uid() and f.tidspunkt >= dag.start and f.fejl is null),
    case when public.er_admin() then 100000 else i.loft_pr_bruger end,
    (select count(*)::int from public.bot_forbrug f, dag, public.profiler p
       where f.tidspunkt >= dag.start and f.fejl is null and p.id = f.bruger_id and not p.er_admin),
    case when public.er_admin() then 100000 else i.loft_i_alt end
  from public.bot_indstillinger i
  where i.id = 1 and auth.uid() is not null;
$$;

-- ---------- 4. Admin: forbrug pr. dag og pr. bruger ------------------
create or replace function public.admin_bot_dage(antal_dage int default 30)
returns table (dag date, spoergsmaal int, brugere int, pris_usd numeric, fejl int)
language sql stable security definer set search_path = '' as $$
  select (f.tidspunkt at time zone 'Europe/Copenhagen')::date,
         count(*) filter (where f.fejl is null)::int,
         count(distinct f.bruger_id)::int,
         coalesce(sum(f.pris_usd), 0),
         count(*) filter (where f.fejl is not null)::int
  from public.bot_forbrug f
  where public.er_admin() and f.tidspunkt > now() - make_interval(days => antal_dage)
  group by 1 order by 1 desc;
$$;

create or replace function public.admin_bot_brugere(antal_dage int default 30)
returns table (bruger_id uuid, navn text, email text, spoergsmaal int, pris_usd numeric, seneste timestamptz)
language sql stable security definer set search_path = '' as $$
  select f.bruger_id, p.navn, p.email,
         count(*) filter (where f.fejl is null)::int,
         coalesce(sum(f.pris_usd), 0),
         max(f.tidspunkt)
  from public.bot_forbrug f join public.profiler p on p.id = f.bruger_id
  where public.er_admin() and f.tidspunkt > now() - make_interval(days => antal_dage)
  group by f.bruger_id, p.navn, p.email order by 4 desc;
$$;

create or replace function public.admin_bot_seneste(antal int default 50)
returns table (id bigint, tidspunkt timestamptz, navn text, fag text, sti text, spoergsmaal text, svar text,
               input_tokens int, output_tokens int, cache_laest int, pris_usd numeric, varighed_ms int, fejl text)
language sql stable security definer set search_path = '' as $$
  select f.id, f.tidspunkt, coalesce(nullif(btrim(p.navn), ''), p.email), f.fag, f.sti, f.spoergsmaal, f.svar,
         f.input_tokens, f.output_tokens, f.cache_laest, f.pris_usd, f.varighed_ms, f.fejl
  from public.bot_forbrug f join public.profiler p on p.id = f.bruger_id
  where public.er_admin()
  order by f.tidspunkt desc limit least(antal, 500);
$$;

revoke all on function public.bot_status(), public.admin_bot_dage(int), public.admin_bot_brugere(int), public.admin_bot_seneste(int) from public, anon;
grant execute on function public.bot_status(), public.admin_bot_dage(int), public.admin_bot_brugere(int), public.admin_bot_seneste(int) to authenticated;
