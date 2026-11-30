-- =====================================================================
-- Maskinenoter.dk, migration 01b: ugentlig mail til admin
-- Forudsætter supabase/schema.sql og 01-overvaagning.sql.
--
-- Hver mandag morgen bygger databasen en lille rapport (nye brugere, aktive,
-- visninger, mest læste sider, sværeste quizspørgsmål og nye fejlmeldinger)
-- og sender den med Resend (resend.com) til alle profiler med er_admin = true.
-- Det kører helt i Supabase med pg_cron og pg_net; der er ingen server at passe.
--
-- FØR du kører filen: opret en gratis konto på resend.com med SAMME e-mail som
-- din admin-profil, lav en API-nøgle, og sæt den ind i linjen nederst i afsnit 0
-- (se supabase/README.md, "Ugentlig mail"). Kør derefter hele filen.
-- =====================================================================

-- ---------- 0. Udvidelser og hemmeligheder ---------------------------
create extension if not exists pg_cron with schema pg_catalog;
create extension if not exists pg_net  with schema extensions;

-- Resend-nøglen gemmes krypteret i Supabase Vault, ikke i repoet.
-- Fjern de to streger foran linjen herunder, sæt din nøgle ind (den starter med re_), og kør.
-- Har du allerede gemt den, så lad linjen være udkommenteret.
-- select vault.create_secret('re_DIN_NOEGLE_HER', 'resend_api_key', 'Resend API-nøgle til ugerapporten');
--
-- Valgfrit: når du har verificeret maskinenoter.dk hos Resend, kan mailen komme fra dit eget domæne:
-- select vault.create_secret('Maskinenoter <rapport@maskinenoter.dk>', 'rapport_afsender', 'Afsender på ugerapporten');

-- ---------- 1. Rapportens indhold ------------------------------------
create or replace function public._ugerapport()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  nu      timestamptz := now();
  fra     timestamptz := now() - interval '7 days';
  foer    timestamptz := now() - interval '14 days';
  uge     text := to_char((now() at time zone 'Europe/Copenhagen') - interval '1 day', 'IW');
  t       jsonb;
  nye     text; sider text; quiz text; meld text; html text;
begin
  -- Nøgletal (admins tælles ikke med)
  select jsonb_build_object(
    'brugere',          (select count(*) from public.profiler where not er_admin),
    'nye',              (select count(*) from public.profiler where not er_admin and oprettet > fra),
    'nye_foer',         (select count(*) from public.profiler where not er_admin and oprettet > foer and oprettet <= fra),
    'aktive',           (select count(distinct v.bruger_id) from public.sidevisninger v join public.profiler p on p.id = v.bruger_id where not p.er_admin and v.tidspunkt > fra),
    'aktive_foer',      (select count(distinct v.bruger_id) from public.sidevisninger v join public.profiler p on p.id = v.bruger_id where not p.er_admin and v.tidspunkt > foer and v.tidspunkt <= fra),
    'visninger',        (select count(*) from public.sidevisninger v join public.profiler p on p.id = v.bruger_id where not p.er_admin and v.tidspunkt > fra),
    'visninger_foer',   (select count(*) from public.sidevisninger v join public.profiler p on p.id = v.bruger_id where not p.er_admin and v.tidspunkt > foer and v.tidspunkt <= fra),
    'tilbagevendende',  (select count(distinct v.bruger_id) from public.sidevisninger v join public.profiler p on p.id = v.bruger_id
                          where not p.er_admin and v.tidspunkt > fra and p.oprettet <= fra
                            and exists (select 1 from public.sidevisninger w where w.bruger_id = v.bruger_id and w.tidspunkt <= fra)),
    'quizsvar',         (select count(*) from public.quizsvar q join public.profiler p on p.id = q.bruger_id where not p.er_admin and q.tidspunkt > fra),
    'meldinger_nye',    (select count(*) from public.fejlmeldinger where oprettet > fra),
    'meldinger_aabne',  (select count(*) from public.fejlmeldinger where status = 'ny')
  ) into t;

  -- Nye brugere
  select string_agg(format('<tr><td>%s</td><td>%s</td><td>%s</td></tr>',
           public._esc(coalesce(navn, email)), public._esc(skole), public._esc(semester)), '' order by oprettet desc)
    into nye
    from (select * from public.profiler where not er_admin and oprettet > fra order by oprettet desc limit 25) x;

  -- Mest læste sider
  select string_agg(format('<tr><td>%s<br><span style="color:#7a8794;font-size:12px">%s</span></td><td align="right">%s</td><td align="right">%s</td></tr>',
           public._esc(replace(titel, ' · Maskinenoter', '')), public._esc(side), vis, br), '' order by vis desc)
    into sider
    from (select split_part(split_part(v.sti, '#', 1), '?', 1) as side, max(v.titel) as titel, count(*) as vis, count(distinct v.bruger_id) as br
          from public.sidevisninger v join public.profiler p on p.id = v.bruger_id
          where not p.er_admin and v.tidspunkt > fra
          group by 1 order by 3 desc limit 8) x;

  -- Sværeste quizspørgsmål (sidste 30 dage, mindst 3 svar)
  select string_agg(format('<tr><td>%s<br><span style="color:#7a8794;font-size:12px">%s, nr. %s</span></td><td align="right">%s</td><td align="right">%s %%</td></tr>',
           public._esc(spg), public._esc(sti), nr + 1, svar, round(100.0 * forkerte / svar)), '' order by forkerte::numeric / svar desc, svar desc)
    into quiz
    from (select q.sti, q.nr, max(q.spoergsmaal) as spg, count(*) as svar, count(*) filter (where not q.rigtigt) as forkerte
          from public.quizsvar q join public.profiler p on p.id = q.bruger_id
          where not p.er_admin and q.tidspunkt > nu - interval '30 days'
          group by 1, 2 having count(*) >= 3
          order by count(*) filter (where not q.rigtigt)::numeric / count(*) desc, count(*) desc limit 5) x;

  -- Nye fejlmeldinger og ønsker
  select string_agg(format('<p style="margin:0 0 12px;padding:10px 12px;background:#f4f6f8;border-radius:8px"><b>%s</b> · %s<br>%s<br><span style="color:#7a8794;font-size:12px">%s · %s</span></p>',
           case when f.type = 'oenske' then 'Ønske' else 'Fejl' end, public._esc(coalesce(f.titel, f.sti, '')),
           replace(public._esc(left(f.tekst, 400)), E'\n', '<br>'), public._esc(coalesce(p.navn, p.email, 'Ukendt')),
           to_char(f.oprettet at time zone 'Europe/Copenhagen', 'DD.MM HH24:MI')), '' order by f.oprettet desc)
    into meld
    from (select * from public.fejlmeldinger where oprettet > fra order by oprettet desc limit 10) f
    left join public.profiler p on p.id = f.bruger_id;

  html := '<!doctype html><html lang="da"><body style="margin:0;background:#eef1f4;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#13202c">'
    || '<div style="max-width:620px;margin:0 auto;padding:24px 16px">'
    || '<h1 style="font-size:22px;margin:0 0 4px">Maskinenoter, uge ' || uge || '</h1>'
    || '<p style="margin:0 0 20px;color:#5b6773">De sidste 7 dage, uden admins. Tal i parentes er ugen før.</p>'
    || '<table width="100%" cellpadding="0" cellspacing="8" style="margin:0 -8px 12px"><tr>'
    || public._flise(t->>'nye', 'nye brugere', t->>'nye_foer')
    || public._flise(t->>'aktive', 'aktive brugere', t->>'aktive_foer')
    || public._flise(t->>'visninger', 'sidevisninger', t->>'visninger_foer')
    || '</tr><tr>'
    || public._flise(t->>'tilbagevendende', 'kom igen fra før', null)
    || public._flise(t->>'quizsvar', 'quizsvar', null)
    || public._flise(t->>'brugere', 'brugere i alt', null)
    || '</tr></table>'
    || public._afsnit('Nye brugere', case when nye is null then '<p style="color:#5b6773">Ingen nye brugere i ugen.</p>'
         else '<table width="100%" cellpadding="6" style="border-collapse:collapse;font-size:14px"><tr style="color:#5b6773;text-align:left"><th align="left">Navn</th><th align="left">Skole</th><th align="left">Sem.</th></tr>' || nye || '</table>' end)
    || public._afsnit('Mest læste sider', case when sider is null then '<p style="color:#5b6773">Ingen visninger i ugen.</p>'
         else '<table width="100%" cellpadding="6" style="border-collapse:collapse;font-size:14px"><tr style="color:#5b6773"><th align="left">Side</th><th align="right">Visn.</th><th align="right">Brugere</th></tr>' || sider || '</table>' end)
    || public._afsnit('Sværeste quizspørgsmål', case when quiz is null then '<p style="color:#5b6773">For få quizsvar endnu (mindst 3 pr. spørgsmål de sidste 30 dage).</p>'
         else '<table width="100%" cellpadding="6" style="border-collapse:collapse;font-size:14px"><tr style="color:#5b6773"><th align="left">Spørgsmål</th><th align="right">Svar</th><th align="right">Forkert</th></tr>' || quiz || '</table>' end)
    || public._afsnit('Indbakke: ' || (t->>'meldinger_nye') || ' nye i ugen, ' || (t->>'meldinger_aabne') || ' ulæste i alt',
         coalesce(meld, '<p style="color:#5b6773">Ingen nye fejlmeldinger eller ønsker.</p>'))
    || '<p style="margin:24px 0 0"><a href="https://maskinenoter.dk/admin.html" style="display:inline-block;background:#f08a35;color:#1b0f04;text-decoration:none;font-weight:600;padding:10px 16px;border-radius:8px">Åbn admin-siden</a></p>'
    || '<p style="color:#7a8794;font-size:12px;margin-top:24px">Sendt automatisk fra Supabase hver mandag. Slå den fra med: select cron.unschedule(''maskinenoter-ugerapport'');</p>'
    || '</div></body></html>';

  return jsonb_build_object(
    'emne', 'Maskinenoter uge ' || uge || ': ' || (t->>'aktive') || ' aktive, ' || (t->>'nye') || case when t->>'nye' = '1' then ' ny' else ' nye' end
            || case when (t->>'meldinger_nye')::int > 0 then ', ' || (t->>'meldinger_nye') || case when t->>'meldinger_nye' = '1' then ' fejlmelding' else ' fejlmeldinger' end else '' end,
    'html', html,
    'tal', t);
end $$;

-- Små hjælpere til HTML
create or replace function public._esc(s text) returns text language sql immutable set search_path = '' as $$
  select replace(replace(replace(replace(coalesce(s, ''), '&', '&amp;'), '<', '&lt;'), '>', '&gt;'), '"', '&quot;');
$$;
create or replace function public._flise(tal text, tekst text, foer text) returns text language sql immutable set search_path = '' as $$
  select '<td width="33%" style="background:#fff;border-radius:10px;padding:12px 14px;vertical-align:top"><div style="font-size:24px;font-weight:700">'
    || coalesce(tal, '0') || '</div><div style="color:#5b6773;font-size:13px">' || tekst
    || case when foer is null then '' else ' (' || foer || ')' end || '</div></td>';
$$;
create or replace function public._afsnit(titel text, indhold text) returns text language sql immutable set search_path = '' as $$
  select '<div style="background:#fff;border-radius:10px;padding:14px 16px;margin:0 0 12px"><h2 style="font-size:16px;margin:0 0 8px">'
    || public._esc(titel) || '</h2>' || indhold || '</div>';
$$;

-- ---------- 2. Send rapporten -----------------------------------------
create or replace function public._send_ugerapport()
returns bigint language plpgsql security definer set search_path = '' as $$
declare
  noegle    text;
  afsender  text;
  til       text[];
  r         jsonb;
begin
  select decrypted_secret into noegle from vault.decrypted_secrets where name = 'resend_api_key' limit 1;
  if noegle is null then raise exception 'Resend-nøglen mangler. Kør vault.create_secret(...) fra 01b-ugerapport.sql.'; end if;
  select decrypted_secret into afsender from vault.decrypted_secrets where name = 'rapport_afsender' limit 1;
  select array_agg(email) into til from public.profiler where er_admin and email is not null;
  if til is null then raise exception 'Ingen admin-profiler med e-mail.'; end if;

  r := public._ugerapport();
  return net.http_post(
    url     := 'https://api.resend.com/emails',
    headers := jsonb_build_object('Authorization', 'Bearer ' || noegle, 'Content-Type', 'application/json'),
    body    := jsonb_build_object('from', coalesce(afsender, 'Maskinenoter <onboarding@resend.dev>'),
                                  'to', to_jsonb(til), 'subject', r->>'emne', 'html', r->>'html'),
    timeout_milliseconds := 10000
  );
end $$;

-- ---------- 3. Til admin.html: se rapporten og send en testmail ------
create or replace function public.admin_ugerapport()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.er_admin() then raise exception 'Kun for admin'; end if;
  return public._ugerapport();
end $$;

create or replace function public.admin_send_ugerapport()
returns bigint language plpgsql security definer set search_path = '' as $$
begin
  if not public.er_admin() then raise exception 'Kun for admin'; end if;
  return public._send_ugerapport();
end $$;

revoke execute on function public._ugerapport(), public._send_ugerapport(), public._esc(text), public._flise(text, text, text),
  public._afsnit(text, text), public.admin_ugerapport(), public.admin_send_ugerapport() from public, anon, authenticated;
grant execute on function public.admin_ugerapport(), public.admin_send_ugerapport() to authenticated;

-- ---------- 4. Hver mandag kl. 6 UTC (kl. 7 dansk vintertid, 8 sommertid) ----
select cron.schedule('maskinenoter-ugerapport', '0 6 * * 1', 'select public._send_ugerapport()');

-- Nyttigt:
--   Send en rapport nu:            select public._send_ugerapport();
--   Se om Resend tog imod den:     select status_code, content from net._http_response order by created desc limit 5;
--   Se kørsler:                    select * from cron.job_run_details order by start_time desc limit 5;
--   Slå mailen fra:                select cron.unschedule('maskinenoter-ugerapport');
