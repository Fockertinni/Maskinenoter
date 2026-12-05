# Migrationer

Ændringer til databasen, der kommer efter `supabase/schema.sql`. Kør dem i den rækkefølge, de står i tabellen herunder, i Supabase: **SQL Editor > New query > indsæt hele filen > Run**. Alle filer kan køres igen uden at noget går tabt.

| Fil | Hvad den gør |
| --- | --- |
| `01-overvaagning.sql` | Tabellerne `quizsvar` og `fejlmeldinger` plus statistikken bag fanerne på `admin.html` (sider pr. fag, aktive pr. dag og uge, fastholdelse, kohorter, skole og semester, quiz, indbakke). |
| `01b-ugerapport.sql` | Ugentlig mail til admin mandag morgen via Resend. Kræver en Resend-nøgle først, se herunder. |
| `2026-11-30-faellesskab.sql` | Kommentarer under emnerne, forslag til noter og rettelser, nyheder. Kun admin kan godkende forslag, slette andres kommentarer og skrive nyheder. |
| `2026-12-05-undervisere.sql` | Underviserprofiler, upload af dokumenter (Supabase Storage) og godkendelse. Kun admin kan godkende undervisere og publicere dokumenter. |
| `2026-12-05-maskinmester-botten.sql` | Maskinmester-botten: dagligt loft og forbrugslog. Se `bot/GUIDE.md` for hele opsætningen. |

## Fællesskab (2026-11-30-faellesskab.sql)

- **Kommentarer**: nederst på alle sider under `noter/` står "Spørgsmål og kommentarer". Alle indloggede kan læse, skrive og svare. Man kan slette sine egne. Navn og "Forfatter"-mærket sættes af databasen, så ingen kan udgive sig for at være dig.
- **Forslag**: `foreslaa.html`. En studerende vælger rettelse eller ny note, skriver en beskrivelse og evt. et link til filer. Brugeren ser kun sine egne forslag og dit svar.
- **Nyheder**: en lille boks nederst til venstre på alle sider. Hver bruger ser den nyeste nyhed, de ikke har lukket.
- **Admin**: `admin-faelles.html` (linket "Fællesskab" ved siden af "Brugere" på forsiden og på admin.html). Godkend/afvis forslag med et svar, kopier forslaget til Kalle, lav en nyhed ud fra det, slet kommentarer, skriv og skjul nyheder.

Koden ligger i `faelles/faelles.js`, som `auth/vagt.js` henter efter login. En side kan slå det fra med `data-faelles="nej"` på vagt.js-tagget. Er migrationen ikke kørt, vises intet af det.

## Overvågning (01-overvaagning.sql)

`admin.html` har nu faner:

- **Overblik**: aktive brugere, visninger og nye profiler pr. dag, aktive pr. uge delt i første gang og tilbagevendende, "kommer de igen?"-tal, kohorter (hvor mange af ugens nye brugere der stadig er aktive 1 til 4 uger efter) og fordeling på skole, semester og skole × semester.
- **Sider**: alle sider pr. fag, også dem uden visninger (listen hentes fra GitHub), mest eller mindst læste først, filtreret på periode, fag og læsernes semester.
- **Brugere**: brugerlisten med CSV og seneste aktivitet, som før.
- **Quiz**: de spørgsmål flest svarer forkert på, og hvert emnes andel forkerte. Kræver at quizsiderne skriver i `quizsvar`.
- **Indbakke**: fejlmeldinger og ønsker fra "Fandt du en fejl?"-knappen. Markér som set eller løst; svar via mail-linket.
- **Ugerapport**: forhåndsvisning af mandagsmailen og en knap til en testmail.

Admins tælles ikke med i de nye tal. Nyt fag? Tilføj en linje i `FAG` øverst i scriptet i `admin.html`.

## Ugentlig mail (01b-ugerapport.sql)

Mailen sendes fra databasen med [Resend](https://resend.com) (gratis op til 3.000 mails om måneden) til alle profiler med `er_admin = true`.

1. Opret en konto på resend.com **med samme e-mail som din admin-profil**. Uden eget domæne må Resend kun sende til kontoens egen e-mail, og det er netop dig.
2. **API Keys > Create API key**, navn `maskinenoter`, adgang *Sending access*. Kopier nøglen (starter med `re_`).
3. I Supabase: **SQL Editor > New query**, kør (med din nøgle):

   ```sql
   select vault.create_secret('re_DIN_NOEGLE', 'resend_api_key', 'Resend API-nøgle til ugerapporten');
   ```

4. Kør hele `01b-ugerapport.sql`. Får du en fejl om `pg_cron` eller `pg_net`, så slå dem til under **Database > Extensions** og kør filen igen.
5. Gå til fanen **Ugerapport** på `admin.html` og tryk **Send testmail nu**. Kommer der ingen mail, så kør `select status_code, content from net._http_response order by created desc limit 5;` og se hvad Resend svarede.

Mailen sendes mandag kl. 7 (kl. 8 om sommeren). Slå den fra med `select cron.unschedule('maskinenoter-ugerapport');`.

Valgfrit: verificér `maskinenoter.dk` under **Domains** i Resend (tre DNS-poster hos Simply), og gem afsenderen med `select vault.create_secret('Maskinenoter <rapport@maskinenoter.dk>', 'rapport_afsender');`. Så kan mailen også gå til andre admins.

## Undervisere (2026-12-05-undervisere.sql)

- **Opret profil som underviser**: på `login.html` vælger man "Studerende" eller "Underviser". Undervisere skriver hvilke fag de har i stedet for semester. Send gerne dine lærere linket `https://maskinenoter.dk/login.html?rolle=underviser`, så er "Underviser" valgt på forhånd.
- **Godkendelse**: en ny underviser står som "venter", til du godkender dem på `admin-undervisning.html` under fanen *Undervisere*. Ingen kan gøre sig selv til underviser. En bruger med en almindelig profil kan bede om underviseradgang på `underviser.html`.
- **Upload**: godkendte undervisere uploader på `underviser.html` (højst 50 MB pr. fil: PDF, Office, billeder, zip). Filerne ligger i en **privat** Storage-mappe, `undervisning`, og kun underviseren selv og admin kan åbne dem.
- **Publicér**: på `admin-undervisning.html` under *Dokumenter* åbner du filen, retter titel/fag/semester/beskrivelse og trykker **Publicér**. Først da kan alle indloggede hente den på `materiale.html`. "Lav nyhed" udfylder en nyhed med link til materialet.
- **Forsiden**: godkendte undervisere får et "Upload"-link øverst til højre. Studerende får et "Materiale"-link, så snart der er publiceret noget. Admin får linket "Undervisning (n)" med antal ting, der venter.
- Studerende kan ikke se underviserens profil. Navnet, der vises ved materialet, gemmes på dokumentet, og du kan rette det.
