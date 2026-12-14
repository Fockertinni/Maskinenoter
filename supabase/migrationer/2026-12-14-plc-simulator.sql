-- PLC-simulatoren (plc/index.html): fremskridt og gemte programmer pr. opgave.
-- Hver bruger ser og skriver kun sine egne rækker. Vises ikke på profilsiden.
-- Kan køres flere gange.
create table if not exists public.plc_fremskridt (
  bruger_id   uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  opgave      text not null check (char_length(opgave) <= 20),
  klaret      boolean not null default false,
  klaret_tid  timestamptz,
  program     jsonb check (program is null or pg_column_size(program) < 200000),
  opdateret   timestamptz not null default now(),
  primary key (bruger_id, opgave)
);
alter table public.plc_fremskridt enable row level security;

drop policy if exists "se eget plc-fremskridt" on public.plc_fremskridt;
create policy "se eget plc-fremskridt" on public.plc_fremskridt for select to authenticated using (bruger_id = auth.uid() or public.er_admin());
drop policy if exists "gem eget plc-fremskridt" on public.plc_fremskridt;
create policy "gem eget plc-fremskridt" on public.plc_fremskridt for insert to authenticated with check (bruger_id = auth.uid());
drop policy if exists "ret eget plc-fremskridt" on public.plc_fremskridt;
create policy "ret eget plc-fremskridt" on public.plc_fremskridt for update to authenticated using (bruger_id = auth.uid()) with check (bruger_id = auth.uid());
drop policy if exists "slet eget plc-fremskridt" on public.plc_fremskridt;
create policy "slet eget plc-fremskridt" on public.plc_fremskridt for delete to authenticated using (bruger_id = auth.uid());

grant select, insert, update, delete on public.plc_fremskridt to authenticated;
