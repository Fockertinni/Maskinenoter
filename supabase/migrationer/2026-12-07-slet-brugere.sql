-- Maskinenoter.dk: admin kan slette brugerprofiler (studerende og undervisere)
-- Kør i Supabase: SQL Editor > New query > indsæt hele filen > Run. Kan køres igen.
--
-- Sletter login-brugeren i auth.users. Alt hvad der hører til brugeren, forsvinder
-- med (on delete cascade via public.profiler): sidevisninger, kommentarer (og svar
-- på dem), forslag, dokumenter, bot-forbrug, quizsvar og fejlmeldinger.
-- Filerne i Storage-mappen 'undervisning' kan Supabase ikke slette fra SQL. Dem
-- sletter admin-siden via Storage, lige før den kalder funktionen her.

-- Hvad der slettes, så admin kan se det i bekræftelsen
create or replace function public.admin_bruger_indhold(bruger uuid)
returns table (navn text, email text, underviser text, er_admin boolean,
               kommentarer bigint, forslag bigint, dokumenter bigint, visninger bigint)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.er_admin() then raise exception 'Kun admin kan se det her.'; end if;
  return query
  select p.navn, p.email, p.underviser, p.er_admin,
         (select count(*) from public.kommentarer k where k.bruger_id = p.id),
         (select count(*) from public.forslag f     where f.bruger_id = p.id),
         (select count(*) from public.dokumenter d  where d.bruger_id = p.id),
         (select count(*) from public.sidevisninger v where v.bruger_id = p.id)
  from public.profiler p where p.id = bruger;
end;
$$;

create or replace function public.admin_slet_bruger(bruger uuid)
returns void
language plpgsql volatile security definer set search_path = '' as $$
begin
  if not public.er_admin() then
    raise exception 'Kun admin kan slette brugere.';
  end if;
  if bruger is null or bruger = auth.uid() then
    raise exception 'Du kan ikke slette din egen profil herfra.';
  end if;
  if exists (select 1 from public.profiler where id = bruger and er_admin) then
    raise exception 'Brugeren er admin. Fjern admin-rettigheden først.';
  end if;
  if not exists (select 1 from auth.users where id = bruger) then
    -- Ingen login-bruger (fx kun en løs profil): slet profilen direkte
    delete from public.profiler where id = bruger;
    return;
  end if;
  delete from auth.users where id = bruger;   -- profil og alt tilhørende følger med
end;
$$;

revoke execute on function public.admin_bruger_indhold(uuid), public.admin_slet_bruger(uuid) from public, anon;
grant  execute on function public.admin_bruger_indhold(uuid), public.admin_slet_bruger(uuid) to authenticated;
