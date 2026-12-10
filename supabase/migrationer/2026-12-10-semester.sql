-- =====================================================================
-- Maskinenoter.dk: rettet semester bliver ikke længere rykket tilbage
-- Kør i Supabase: SQL Editor > New query > indsæt hele filen > Run. Kan køres igen.
-- Kræver 2026-12-10-profil.sql.
--
-- Før: rettede man selv sit semester (fx M6 tilbage til M5), rykkede
-- tjek_semester() det op igen ved næste besøg, fordi M5-eksamenerne var overstået.
-- Nu husker profilen hvornår semesteret sidst blev ændret (semester_sat), og der
-- rykkes kun, hvis semesterets sidste eksamen ligger samme dag eller efter.
-- =====================================================================

alter table public.profiler add column if not exists semester_sat timestamptz;

create or replace function public.semester_stempel()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.semester is distinct from old.semester then new.semester_sat := now(); end if;
  return new;
end $$;

drop trigger if exists ved_semester_aendring on public.profiler;
create trigger ved_semester_aendring before update of semester on public.profiler
  for each row execute function public.semester_stempel();

create or replace function public.tjek_semester()
returns text language plpgsql volatile security definer set search_path = '' as $$
declare p record; idag date := (now() at time zone 'Europe/Copenhagen')::date; sidste date; ny text;
begin
  select id, semester, auto_semester, semester_sat into p from public.profiler where id = auth.uid();
  if p.id is null or not p.auto_semester or p.semester is null or p.semester !~ '^M[1-9]$' then return null; end if;
  select max(dato) into sidste from public.eksamener where bruger_id = p.id and semester = p.semester;
  if sidste is null or sidste >= idag then return null; end if;
  -- Semesteret er valgt efter den sidste eksamen: brugeren har selv valgt det, så lad det stå
  if p.semester_sat is not null and sidste < (p.semester_sat at time zone 'Europe/Copenhagen')::date then return null; end if;
  ny := case when p.semester = 'M9' then 'Færdig' else 'M' || (substr(p.semester, 2)::int + 1) end;
  update public.profiler set semester = ny where id = p.id;
  return ny;
end $$;
revoke execute on function public.tjek_semester() from public, anon;
grant  execute on function public.tjek_semester() to authenticated;
