-- GDPR: "Hent mine data" og automatisk oprydning af gamle data.
-- Kør hele filen i Supabase: SQL Editor -> New query -> indsæt -> Run.
-- Den kan køres flere gange uden at gå i stykker.

-- ---------- 1. Hent mine data (indsigtsret og dataportabilitet) ----------
-- Returnerer alt hvad der er gemt om den indloggede bruger som én JSON.
-- Tabeller der ikke findes (fordi en migration ikke er kørt) springes over.
create or replace function public.mine_data()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  res jsonb;
  t   text;
  kol text;
  r   jsonb;
begin
  if uid is null then raise exception 'Ikke logget ind'; end if;

  select jsonb_build_object(
           'hentet', now(),
           'konto', jsonb_build_object(
              'id', u.id, 'email', u.email, 'oprettet', u.created_at,
              'sidst_logget_ind', u.last_sign_in_at, 'oplysninger', u.raw_user_meta_data))
    into res
    from auth.users u where u.id = uid;

  foreach t in array array['profiler', 'sidevisninger', 'laest', 'favoritter', 'quizstatus', 'studiedata',
                           'quizsvar', 'fejlmeldinger', 'eksamener', 'kommentarer', 'forslag', 'dokumenter',
                           'bot_forbrug', 'plc_fremskridt']
  loop
    if to_regclass('public.' || t) is null then continue; end if;
    kol := case when t = 'profiler' then 'id' else 'bruger_id' end;
    execute format('select coalesce(jsonb_agg(to_jsonb(x)), ''[]''::jsonb) from public.%I x where x.%I = $1', t, kol)
      into r using uid;
    res := res || jsonb_build_object(t, r);
  end loop;

  -- Filer i Storage (kun navnene; selve filerne kan hentes på siden)
  select coalesce(jsonb_agg(jsonb_build_object('mappe', o.bucket_id, 'fil', o.name, 'oprettet', o.created_at)), '[]'::jsonb)
    into r
    from storage.objects o
   where (storage.foldername(o.name))[1] = uid::text;
  res := res || jsonb_build_object('filer', r);

  return res;
end $$;
revoke execute on function public.mine_data() from public, anon;
grant  execute on function public.mine_data() to authenticated;

-- ---------- 2. Automatisk oprydning (opbevaringsperioder) ----------
-- Samme perioder som står i privatlivspolitikken (privatliv.html):
--   * sidevisninger ældre end 24 måneder slettes
--   * spørgsmål og svar til Maskinmester-botten ældre end 12 måneder slettes
--     (selve tællingen af forbrug bliver stående uden tekst)
--   * profiler hvor man ikke har logget ind i 3 år slettes (ikke admin)
-- Kører hver nat kl. 03.30 (UTC) via pg_cron.
create extension if not exists pg_cron;

create or replace function public.gdpr_oprydning()
returns void language plpgsql security definer set search_path = '' as $$
begin
  delete from public.sidevisninger where tidspunkt < now() - interval '24 months';

  if to_regclass('public.bot_forbrug') is not null then
    update public.bot_forbrug
       set spoergsmaal = null, svar = null
     where tidspunkt < now() - interval '12 months'
       and (spoergsmaal is not null or svar is not null);
  end if;

  delete from auth.users u
   where coalesce(u.last_sign_in_at, u.created_at) < now() - interval '3 years'
     and not exists (select 1 from public.profiler p where p.id = u.id and p.er_admin);
end $$;
revoke execute on function public.gdpr_oprydning() from public, anon, authenticated;

select cron.unschedule('gdpr-oprydning') where exists (select 1 from cron.job where jobname = 'gdpr-oprydning');
select cron.schedule('gdpr-oprydning', '30 3 * * *', 'select public.gdpr_oprydning()');
