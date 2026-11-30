-- =====================================================================
-- Maskinenoter.dk: studiefunktioner (fremskridt, favoritter, quizresultater,
-- flashcards og eksamenstilstand gemt på profilen)
--
-- Kør EFTER supabase/schema.sql og supabase/migrationer/01-overvaagning.sql
-- (01 laver tabellerne fejlmeldinger og quizsvar, som studiefunktionerne også skriver i).
-- SQL Editor > New query > indsæt hele filen > Run. Filen kan køres igen uden at noget går tabt.
-- =====================================================================

-- ---------- 1. Læst: emner man har markeret som læst ------------------
create table if not exists public.laest (
  bruger_id  uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  sti        text not null check (char_length(sti) <= 300),   -- sidens fil uden ?vis og #, fx 'noter/el2/trefaset.html'
  tidspunkt  timestamptz not null default now(),
  primary key (bruger_id, sti)
);
comment on table public.laest is 'Sider en bruger har markeret som læst (knappen "Læst" på hver side). Bruges til fremskridt pr. fag.';

-- ---------- 2. Favoritter ---------------------------------------------
create table if not exists public.favoritter (
  bruger_id  uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  sti        text not null check (char_length(sti) <= 500),   -- med ?vis=..., så man lander på samme del
  titel      text check (char_length(titel) <= 200),
  oprettet   timestamptz not null default now(),
  primary key (bruger_id, sti)
);
comment on table public.favoritter is 'Sider en bruger har markeret med stjerne. Vises på forsiden.';

-- ---------- 3. Quizstatus: svarene på en quiz, så de følger profilen ----
create table if not exists public.quizstatus (
  bruger_id  uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  noegle     text not null check (char_length(noegle) <= 100),  -- fx 'mn-el2-trefaset' (samme nøgle som i browseren)
  sti        text check (char_length(sti) <= 300),
  data       jsonb not null default '{}'::jsonb check (pg_column_size(data) < 60000),
  rigtige    int not null default 0,
  besvaret   int not null default 0,
  antal      int not null default 0,
  opdateret  timestamptz not null default now(),
  primary key (bruger_id, noegle)
);
comment on table public.quizstatus is 'Seneste svar på hver quiz pr. bruger (gendannes på andre enheder). Historik pr. spørgsmål ligger i quizsvar.';

-- ---------- 4. Studiedata: flashcards, eksamensforsøg og indstillinger ---
create table if not exists public.studiedata (
  bruger_id  uuid not null default auth.uid() references public.profiler (id) on delete cascade,
  noegle     text not null check (char_length(noegle) <= 100),  -- fx 'kort', 'proever', 'tema'
  data       jsonb not null default '{}'::jsonb check (pg_column_size(data) < 200000),
  opdateret  timestamptz not null default now(),
  primary key (bruger_id, noegle)
);
comment on table public.studiedata is 'Diverse pr. bruger: flashcard-bunker (kort), resultater fra eksamenstilstand (proever), tema.';

-- ---------- 5. Adgangsregler: hver bruger ser og retter kun sit eget ----
alter table public.laest      enable row level security;
alter table public.favoritter enable row level security;
alter table public.quizstatus enable row level security;
alter table public.studiedata enable row level security;

do $$
declare t text;
begin
  foreach t in array array['laest', 'favoritter', 'quizstatus', 'studiedata'] loop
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

-- Admin må også læse læst og quizstatus (til statistik). Studiedata og favoritter er private.
drop policy if exists "se egne" on public.laest;
create policy "se egne" on public.laest for select to authenticated using (bruger_id = auth.uid() or public.er_admin());
drop policy if exists "se egne" on public.quizstatus;
create policy "se egne" on public.quizstatus for select to authenticated using (bruger_id = auth.uid() or public.er_admin());
drop policy if exists "se egne" on public.favoritter;
create policy "se egne" on public.favoritter for select to authenticated using (bruger_id = auth.uid());
drop policy if exists "se egne" on public.studiedata;
create policy "se egne" on public.studiedata for select to authenticated using (bruger_id = auth.uid());
