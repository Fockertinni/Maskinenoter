-- Maskinenoter.dk: admin retter tekster, sletter bokse og opretter nye bokse direkte på siderne
-- Kør i Supabase: SQL Editor > New query > indsæt hele filen > Run. Kan køres igen.
--
-- Hver række er én ændring på én side:
--   type 'tekst' = ny tekst i en eksisterende boks
--   type 'skjul' = boksen er slettet (skjult for alle)
--   type 'ny'    = en ny boks, som admin har oprettet
-- Alle indloggede kan læse ændringerne (så alle ser dem). Kun admin kan skrive.

create table if not exists public.side_rettelser (
  id          bigint generated always as identity primary key,
  side        text not null check (length(side) between 1 and 500),
  noegle      text not null check (length(noegle) between 1 and 1000),
  type        text not null check (type in ('tekst', 'skjul', 'ny')),
  indhold     jsonb not null default '{}'::jsonb,
  oprettet    timestamptz not null default now(),
  opdateret   timestamptz not null default now(),
  rettet_af   uuid references public.profiler(id) on delete set null default auth.uid(),
  unique (side, noegle, type)
);

create index if not exists side_rettelser_side on public.side_rettelser (side);

alter table public.side_rettelser enable row level security;

drop policy if exists "alle indloggede kan læse rettelser" on public.side_rettelser;
create policy "alle indloggede kan læse rettelser" on public.side_rettelser
  for select to authenticated using (true);

drop policy if exists "kun admin kan oprette rettelser" on public.side_rettelser;
create policy "kun admin kan oprette rettelser" on public.side_rettelser
  for insert to authenticated with check (public.er_admin());

drop policy if exists "kun admin kan ændre rettelser" on public.side_rettelser;
create policy "kun admin kan ændre rettelser" on public.side_rettelser
  for update to authenticated using (public.er_admin()) with check (public.er_admin());

drop policy if exists "kun admin kan slette rettelser" on public.side_rettelser;
create policy "kun admin kan slette rettelser" on public.side_rettelser
  for delete to authenticated using (public.er_admin());

-- Tidsstempel og hvem der rettede, sættes af databasen
create or replace function public.side_rettelse_stempel()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  new.opdateret := now();
  new.rettet_af := auth.uid();
  return new;
end;
$$;

drop trigger if exists side_rettelse_stempel on public.side_rettelser;
create trigger side_rettelse_stempel before insert or update on public.side_rettelser
  for each row execute function public.side_rettelse_stempel();

grant select, insert, update, delete on public.side_rettelser to authenticated;
