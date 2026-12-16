# Migrationer

Ændringer til databasen, der kommer efter `supabase/schema.sql`. Kør dem i dato-rækkefølge i Supabase: **SQL Editor > New query > indsæt hele filen > Run**. Alle filer kan køres igen uden at noget går tabt.

| Fil | Hvad den gør |
| --- | --- |
| `2026-11-30-faellesskab.sql` | Kommentarer under emnerne, forslag til noter og rettelser, nyheder. Kun admin kan godkende forslag, slette andres kommentarer og skrive nyheder. |
| `2026-12-05-undervisere.sql` | Underviserprofiler, upload af dokumenter (Supabase Storage) og godkendelse. Kun admin kan godkende undervisere og publicere dokumenter. |
| `2026-12-05-maskinmester-botten.sql` | Maskinmester-botten: dagligt loft og forbrugslog. Se `bot/GUIDE.md` for hele opsætningen. |
| `2026-12-07-slet-brugere.sql` | Admin kan slette brugerprofiler (studerende og undervisere) med alt tilhørende. |
| `2026-12-10-profil.sql` | Profilsiden: studiefunktionerne (læst, favoritter, quizstatus, studiedata, quizsvar, fejlmeldinger), eksamensdatoer, automatisk semesterskift, profilbillede og slet min profil. Indeholder også det fra `02-studie.sql`, så den ene fil er nok. |
| `2026-12-10-semester.sql` | Et semester man selv har rettet, bliver ikke rykket tilbage af det automatiske semesterskift (`profiler.semester_sat`). Kør efter `2026-12-10-profil.sql`. |
| `2026-12-08-rediger-side.sql` | Admin retter tekster, sletter bokse og opretter nye bokse direkte på siderne. Alle ser ændringerne. |

## Fællesskab (2026-11-30-faellesskab.sql)

- **Kommentarer**: nederst på alle sider under `noter/` står "Spørgsmål og kommentarer". Alle indloggede kan læse, skrive og svare. Man kan slette sine egne. Navn og "Forfatter"-mærket sættes af databasen, så ingen kan udgive sig for at være dig.
- **Forslag**: `foreslaa.html`. En studerende vælger rettelse eller ny note, skriver en beskrivelse og evt. et link til filer. Brugeren ser kun sine egne forslag og dit svar.
- **Nyheder**: en lille boks nederst til venstre på alle sider. Hver bruger ser den nyeste nyhed, de ikke har lukket.
- **Admin**: `admin-faelles.html` (linket "Fællesskab" ved siden af "Brugere" på forsiden og på admin.html). Godkend/afvis forslag med et svar, kopier forslaget til Kalle, lav en nyhed ud fra det, slet kommentarer, skriv og skjul nyheder.

Koden ligger i `faelles/faelles.js`, som `auth/vagt.js` henter efter login. En side kan slå det fra med `data-faelles="nej"` på vagt.js-tagget. Er migrationen ikke kørt, vises intet af det.

## Undervisere (2026-12-05-undervisere.sql)

- **Opret profil som underviser**: på `login.html` vælger man "Studerende" eller "Underviser". Undervisere skriver hvilke fag de har i stedet for semester. Send gerne dine lærere linket `https://maskinenoter.dk/login.html?rolle=underviser`, så er "Underviser" valgt på forhånd.
- **Godkendelse**: en ny underviser står som "venter", til du godkender dem på `admin-undervisning.html` under fanen *Undervisere*. Ingen kan gøre sig selv til underviser. En bruger med en almindelig profil kan bede om underviseradgang på `underviser.html`.
- **Upload**: godkendte undervisere uploader på `underviser.html` (højst 50 MB pr. fil: PDF, Office, billeder, zip). Filerne ligger i en **privat** Storage-mappe, `undervisning`, og kun underviseren selv og admin kan åbne dem.
- **Publicér**: på `admin-undervisning.html` under *Dokumenter* åbner du filen, retter titel/fag/semester/beskrivelse og trykker **Publicér**. Først da kan alle indloggede hente den på `materiale.html`. "Lav nyhed" udfylder en nyhed med link til materialet.
- **Forsiden**: godkendte undervisere får et "Upload"-link øverst til højre. Studerende får et "Materiale"-link, så snart der er publiceret noget. Admin får linket "Undervisning (n)" med antal ting, der venter.
- Studerende kan ikke se underviserens profil. Navnet, der vises ved materialet, gemmes på dokumentet, og du kan rette det.

## Slet brugere (2026-12-07-slet-brugere.sql)

- **Hvor**: knappen "Slet" ud for hver bruger på `admin.html`, og "Slet profil" på hver underviser på `admin-undervisning.html` (fanen *Undervisere*).
- **Bekræftelse**: et vindue viser hvad der slettes (kommentarer, forslag, dokumenter, filer, sidevisninger). Du skal skrive brugerens e-mail, før knappen virker.
- **Hvad der slettes**: login (auth.users), profilen og alt med on delete cascade: sidevisninger, kommentarer og svar på dem, forslag, dokumenter, quizsvar, fejlmeldinger og botforbrug. Underviserens filer i Storage-mappen `undervisning` slettes af siden lige før.
- Du kan ikke slette dig selv eller en anden admin herfra. Det kan ikke fortrydes.

## Rediger siden (2026-12-08-rediger-side.sql)

- **Hvor**: som admin står knappen **✎ Rediger side** nederst i midten på alle sider. Andre brugere ser den ikke, og databasen afviser deres ændringer (RLS).
- **Brug**: tryk *Rediger side*, og klik på en boks (en flise, en overskrift, et afsnit, en liste). Værktøjslinjen giver: *Ret tekst* (skriv direkte, Ctrl+Enter gemmer, Esc annullerer), *Link* (på fliser), *+ Ny boks efter* (samme udseende som den valgte), *Større boks* (vælg boksen udenom), *Slet boks* og *Nulstil til original*. Tryk *Færdig* for at se siden som alle andre.
- **Formler (som WordMat)**: mens du retter en tekst, giver knappen *∑ Formel* en formel-editor. Skriv `/` for brøk, `^` for potens, `_` for indeks og `sqrt` for kvadratrod, eller brug knapperne. Formlen gemmes som MathML, som browseren selv viser. Klik på en formel, mens du retter teksten, for at ændre den. Editoren (MathLive, MIT-licens) ligger i `rediger/mathlive/` og hentes kun for admin.
- **Skjul for andre end admin**: boksen vises kun for admins (lilla stiplet kant). Godt til kladder. Teksten ligger stadig i de offentlige filer, så det er ikke en rigtig hemmelighed.
- **Slettede bokse** skjules for alle. Mens du redigerer, ses de svagt med rød stiplet kant, og de kan gendannes.
- **Gemmes** i tabellen `side_rettelser`, én række pr. ændring. Filerne på GitHub ændres ikke. Ændres en side senere, så den rettede boks ikke kan findes, bruges ændringen ikke, og den står under "ikke fundet" i redigeringen.
- Koden ligger i `rediger/rediger.js`, som `auth/vagt.js` henter efter login. En side kan slå det fra med `data-rediger="nej"` på vagt.js-tagget.

## Profil (2026-12-10-profil.sql)

- **Profil-knappen**: avataren med initialer (eller profilbillede) øverst til højre på forsiden og "Profil" i studiebaren fører til `profil.html`.
- **Eksamen**: brugeren lægger sine eksamensdatoer ind (tabellen `eksamener`). Profilen tæller ned til den næste og viser "eksamensklar" pr. fag: halvt emner markeret som læst, halvt quizspørgsmål svaret rigtigt.
- **Automatisk semesterskift**: `auth/vagt.js` kalder `tjek_semester()` én gang pr. besøg. Når alle eksamener i brugerens semester ligger før i dag, rykkes semesteret én op (M9 bliver "Færdig"). Kan slås fra på profilen (`profiler.auto_semester`).
- **Quizhistorik**: de spørgsmål man oftest svarer forkert på, fra `quizsvar`.
- **Streak**: dage i træk med sidevisninger (regnes i browseren).
- **Profilbillede**: skaleres til 256x256 i browseren og lægges i den private Storage-mappe `profilbilleder/<bruger-id>/`.
- **Underviser**: brugere kan søge om underviseradgang fra profilen (`anmod_underviser`).
- **Slet min profil**: `slet_min_profil()` sletter login og alt tilhørende. Admin kan ikke slette sig selv.

## Oplæsning i eksamenstilstand (10. dec 2026)

`studie/oplaes.js` læser spørgsmål og svarmuligheder op i `studie/oev.html`. Den studerende slår det til og fra selv (gemmes i browseren).
Uden opsætning bruges browserens egen danske stemme. For en bedre stemme:

1. Kør `2026-12-10-oplaesning.sql` i SQL Editor (opretter en privat Storage-bucket til lydfilerne).
2. Edge Functions > Deploy a new function > Via Editor, navn `oplaesning`, indsæt `supabase/functions/oplaesning/index.ts`.
3. Sæt én af tjenesterne som secret: `GOOGLE_TTS_KEY` (Google Cloud Text-to-Speech, stemme da-DK-Chirp3-HD-Aoede) eller `AZURE_SPEECH_KEY` + `AZURE_SPEECH_REGION` (Azure, stemme da-DK-ChristelNeural).

Hver tekst laves kun én gang og gemmes derefter, så forbruget holder sig langt inde i gratiskvoten.

## PLC-simulator (14. dec 2026)

`plc/index.html` gemmer hver opgaves program og om den er klaret. Kør `2026-12-14-plc-simulator.sql` i SQL Editor (opretter tabellen `plc_fremskridt`, kun egne rækker). Fremskridtet vises ikke på profilsiden.
Uden tabellen virker simulatoren stadig; så gemmes fremskridtet kun i browseren.

## GDPR (16. dec 2026)

Kør `2026-12-16-gdpr.sql` i SQL Editor. Den laver `mine_data()` (knappen "Hent mine data" på profilen) og et natligt pg_cron-job `gdpr-oprydning`, der sletter sidevisninger over 24 mdr., fjerner teksten i bot-spørgsmål over 12 mdr. og sletter profiler uden login i 3 år (ikke admin). Perioderne står også i `privatliv.html`; ret begge steder, hvis de ændres. Filer i Storage fra slettede, inaktive profiler bliver liggende og skal ryddes i hånden.
