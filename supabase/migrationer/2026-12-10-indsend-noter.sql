-- =====================================================================
-- Maskinenoter.dk: "Indsend dine noter" (studerende kan uploade egne noter)
-- Kræver at 2026-12-05-undervisere.sql er kørt først (tabellen dokumenter og bucket 'undervisning').
-- Kør hele filen i Supabase: SQL Editor > New query > indsæt > Run. Kan køres igen.
--
-- Sådan hænger det sammen:
--   Alle indloggede kan nu uploade filer på indsend.html. De lægges i samme private
--   Storage-mappe og samme tabel som undervisernes materiale, men markeres fra_studerende.
--   Intet bliver vist for andre, før admin publicerer det på admin-undervisning.html.
-- =====================================================================

alter table public.dokumenter add column if not exists fra_studerende boolean not null default false;
comment on column public.dokumenter.fra_studerende is 'true = indsendt af en studerende på indsend.html. Sættes af databasen.';

-- Upload: databasen sætter bruger, tid, status og om det er fra en studerende.
-- Højst 20 filer der venter pr. bruger, så ingen kan fylde mappen op.
create or replace function public.nyt_dokument()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  new.bruger_id      := auth.uid();
  new.oprettet       := now();
  new.status         := 'afventer';
  new.admin_svar     := null;
  new.behandlet      := null;
  new.titel          := btrim(new.titel);
  new.fra_studerende := not public.er_underviser();
  select nullif(btrim(p.navn), '') into new.navn from public.profiler p where p.id = auth.uid();
  if split_part(new.fil_sti, '/', 1) <> auth.uid()::text then
    raise exception 'Filen skal ligge i din egen mappe';
  end if;
  if new.fra_studerende and (select count(*) from public.dokumenter d
                              where d.bruger_id = auth.uid() and d.status = 'afventer') >= 20 then
    raise exception 'Du har allerede 20 filer, der venter på at blive gennemgået. Vent lidt, før du sender flere.';
  end if;
  return new;
end $$;

-- Alle indloggede må indsende (før: kun godkendte undervisere)
drop policy if exists "underviser uploader" on public.dokumenter;
drop policy if exists "indlogget uploader" on public.dokumenter;
create policy "indlogget uploader" on public.dokumenter
  for insert to authenticated with check (bruger_id = auth.uid());

-- Storage: alle indloggede må lægge filer i deres egen mappe (<bruger-id>/...)
drop policy if exists "undervisning: underviser uploader" on storage.objects;
drop policy if exists "undervisning: indlogget uploader" on storage.objects;
create policy "undervisning: indlogget uploader" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'undervisning' and (storage.foldername(name))[1] = auth.uid()::text);
