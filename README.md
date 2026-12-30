# Maskinenoter.dk

Mine noter og interaktive modeller fra maskinmesteruddannelsen. Siden er ren HTML, CSS og JavaScript uden build-trin, og den hostes på GitHub Pages på maskinenoter.dk (se `CNAME` og `.nojekyll`).

## Login

Alle sider kræver login (Supabase), så vi kan se hvem og hvor mange der bruger siden. Se [`supabase/README.md`](supabase/README.md) for opsætning og hvordan det virker. Nye HTML-sider skal have `<script src="(sti til roden)auth/vagt.js"></script>` som første linje i `<head>`.

## Sådan er siden bygget op

- `index.html` er hele siden. Den skifter skærm via adressen:
  - `#m5` er et semester
  - `#m5-el2` er et fag
  - `#m5-el2-trefaset` er et emne
  - `#m5-quiz` og `#m5-el2-quiz` er samlede quizzer (pladsholdere indtil videre)
- Alt indhold står i listen `SEMESTRE` øverst i scriptet i `index.html`.
- `modeller/el2/` indeholder EL2-labsene:
  - `lab1.html` til `lab8.html` er de guidede simulatorer. `?vis=sim` tilføjer en tilbage-knap til forsiden.
  - `lab1-noter.html` til `lab8-noter.html` indeholder noter (med modellerne inde i teksten), forståelse og quiz. Med `?vis=noter`, `?vis=forstaa` eller `?vis=test` vises kun den del.
  - Gamle links som `lab1.html#noter` eller `lab1.html?vis=test` sendes automatisk videre til noter-filen.
  - `index.html` er oversigten over alle otte øvelser.
- `noter/pa1/` indeholder emnerne til Procesanalyse og automation 1. Hver fil (fx `plc.html`) har tre dele: Noter (med modellerne inde i teksten), Forståelse og Quiz. Med `?vis=noter`, `?vis=forstaa` eller `?vis=test` vises kun den del. Fælles stil og værktøjer ligger i `pa1.css` og `pa1.js`. Genvejen `pa1("plc")` i `index.html` giver alle tre dele.

## Driftsøkonomi, Forbrændingsmotoranlæg, Elektroteknik 1 og 2 og Grundlæggende termodynamik

- `noter/drift/`, `noter/forb/`, `noter/el1/` og `noter/el2/` er bygget af scriptet `noter/kilde/byg.py` ud fra markdown-filerne i `noter/kilde/drift/`, `noter/kilde/forb/`, `noter/kilde/el1/` og `noter/kilde/el2/`. Ret altid i markdown-filen og kør `python3 noter/kilde/byg.py` (kræver `pip install markdown`). De færdige HTML-filer ligger i repoet, så siden stadig ikke har noget build-trin.
- Hver emnefil har tre dele: Noter, Formler og Quiz. Med `?vis=noter`, `?vis=formler` eller `?vis=quiz` vises den del. `noter/<fag>/quiz.html` er en samlet quiz for hele faget.
- Øverst i hver markdown-fil står `id`, `navn`, `ikon` og `intro`. Under `# Quiz` står spørgsmålene i et lille format, der er forklaret øverst i `byg.py`.
- En kildefil med `# Kort` i stedet for Noter/Formler/Quiz bliver en side med ét spørgsmål ad gangen og svaret bag et tryk (skabelon `noter/kilde/kort.html`). Det bruges til "Eksamen 2026" i Forbrændingsmotoranlæg: `noter/kilde/forb/14-eksamen2026.md`, med siderne fra prøvespørgsmålene som billeder i `noter/forb/eksamen2026/`. Svar markeret `> **Usikker**` vises med gul boks. På emnesiden hedder delen `kort` ("Prøvespørgsmål med svar").
- Grundlæggende termodynamik (M4) ligger i `noter/kilde/term/` og bygges til `noter/term/`. Hvert emne har også en eksamensside (`<id>-eksamen.html`), og modellerne ligger i `noter/term/modeller.js`. `12-formelsamling.md` er samlet automatisk fra emnernes Formler-dele.
- EL1- og EL2-noterne har interaktive modeller inde i teksten. I markdown skrives fx `<div class="m" data-m="stjerne"></div>`, og `noter/el1/modeller.js` eller `noter/el2/modeller.js` tegner modellen. Listen over modeller står i filerne.
- Genvejen `emne("drift", "budget")` i `index.html` giver alle tre dele. Skriv `emne("forb", "smoering", false)`, hvis emnet ikke har formler.

## Studiekompetence og metode (M4)

- `noter/stud/` bygges af `byg.py` fra `noter/kilde/stud/` på samme måde som EL2: 13 emner, hver med en eksamensside (`<id>-eksamen.html`), noter, quiz og formler hvor det giver mening (kun `opgave3` og `maaling`). `noter/stud/quiz.html` er den samlede quiz.
- Modellerne ligger i `noter/stud/modeller.js` (hatte, skive, sorter, raekkefolge, belbin, instrument, wcgk). `sorter` vælger sæt med `data-s="kvkl"`, `"indded"` eller `"posher"`.
- Materialet havde ingen prøvespørgsmål, så der er ikke noget "Eksamen"-emne med kort.

## Tilføj et emne

Find faget i `SEMESTRE`, og tilføj én post til dets `emner`:

```js
{ id: "isolation", navn: "Isolation", ikon: "el",
  intro: "Et par sætninger om emnet.",
  dele: {
    noter: "noter/el2/isolation.html",
    formler: null,
    simulation: null,
    modeller: null,
    forstaaelse: null,
    quiz: null,
  } },
```

- Fag på M6 til M9 uden emner kan åbnes og viser "Er du studerende med noter til dette semester?" med link til `indsend.html`. Teksten forsvinder af sig selv, når faget får sit første emne.
- `id` må kun indeholde små bogstaver og tal (ingen bindestreg). Den bliver en del af adressen.
- Kun de dele, der har et link, bliver vist som felter. `null` betyder, at delen ikke findes endnu.
- Et emne uden nogen dele vises som et nedtonet felt.
- Delen `eksamen` ("Alt du skal bruge til eksamen") er en eksamensside for emnet, fx `noter/el2/trefaset-eksamen.html`, bygget af byg.py fra `noter/kilde/el2/01b-trefaset-eksamen.md`. Den vises først på emnesiden.
- Til EL1-emner (M4) findes genvejen `el1("id")`. Den giver eksamenssiden, noter, formler og quiz fra `noter/el1/<id>-eksamen.html` og `noter/el1/<id>.html`. "Eksamen 2026" i EL1 er de 13 eksamenstemaer som kort (`noter/kilde/el1/15-eksamen2026.md`).
- Til EL2-emner med labøvelse findes genvejen `el2Lab(n, "id")`. Den giver teorinoter, formler og quiz fra `noter/el2/<id>.html` og labnoter, simulation og forståelse fra lab nr. n.

## Tilføj et fag

Tilføj én post til semestrets `fag`:

```js
{ id: "pa1", navn: "Procesanalyse og automation 1", ikon: "auto",
  laeringsmaal: "https://...",   // valgfri
  quiz: null,                    // link til en samlet quiz for faget, eller null
  emner: [] },
```

Et fag uden emner vises nedtonet og kan ikke åbnes. Det bliver aktivt, så snart det får sit første emne.

## Tilføj et semester

Tilføj én post til `SEMESTRE`, fx `{ n: 10, quiz: null, fag: [ ... ] }`. `NU` øverst angiver det semester, der er markeret i semesterbaren.

## Ikoner

Brug en af nøglerne i `IKON`:

- Studiekompetence: `opgave`, `rapport`, `metode`, `viden`, `data`, `maal`, `synopsis`, `hat`
- Fag: `el`, `energi`, `motoranlaeg`, `auto`, `oekonomi`, `ledelse`, `studie`, `vaerksted`, `praktik`, `koel`
- Emner: `termometer`, `maal`, `tryk`, `udvid`, `gas`, `varmeovf`, `stiv`, `trefase`, `generator`, `motor`, `jord`, `transformer`, `kortslutning`, `synkron`, `frekvens`, `plc`, `relae`, `ladder`, `sekvens`, `timer`, `sikkerhed`

Vil du have et nyt ikon, så tilføj en linje til `IKON` med SVG-stier i et 24×24-gitter.

## Havbaggrund på alle sider
Alle undersider (noter, formler, labnoter, simulation, forståelse, quiz) henter `hav.css` fra roden, så de har samme mørke vandbaggrund som forsiden. En ny side skal have denne linje lige efter `<title>`:

```html
<link rel="stylesheet" href="../../hav.css"><script>document.documentElement.dataset.theme="dark"</script>
```

Skabelonen `noter/kilde/skabelon.html` har den allerede.

## Mobil
`mobil.css` i roden hentes af `auth/vagt.js` på alle sider og indeholder de fælles mobilregler (alt i `@media`, så computerudgaven ikke ændres). Nye sider får den automatisk. I EL2-labs kan ledninger på touch sættes ved at trykke på ét stik og derefter på det næste, og i Tegneværktøjet placeres et symbol med et tryk.

På telefoner har studiebaren nederst (`studie/studie.js`) en Tilbage-knap, der følger sidens egen tilbage-knap (`a.tilbage`, `.solo-bar a` eller `.top a`).

## Skjult indhold og gennemsyn
Øverst i datadelen af `index.html` står `const FRIGIVET = [...]`. Kun de dele, der står der, vises på den live side. Lige nu er alle dele frigivet. Fjern en del fra listen for at skjule den igen.

- Frigiv en del for alle emner: tilføj den i `FRIGIVET`, fx `["simulation", "noter"]`.
- Frigiv dele for ét emne: skriv `frigivet: ["noter", "quiz"]` på emnet i `SEMESTRE`.
- Frigiv quizzen for et helt fag: skriv `frigivet: ["quiz"]` på faget.
- Se alt, også det skjulte: åbn `https://maskinenoter.dk/?gennemse`. Browseren husker det, til du trykker "Slå fra" eller åbner `?gennemse=nej`.

Bemærk: de skjulte filer ligger stadig på serveren, så den der kender den præcise adresse, kan åbne dem. De er bare ikke linket fra siden.

## Eksamensforberedelse (#m5-eksamen)

Knappen "Eksamensforberedelse" på semestersiden trækker tilfældigt (uden gentagelser, gemt i browseren) for de fag, der har `traek:` i index.html:

- Forbrændingsmotoranlæg: et af de 30 prøvespørgsmål til eksamen 2026. Listen `noter/forb/eksamen2026-spm.json` bygges af `noter/kilde/byg.py`.
- Elektroteknik 2: en af 19 forsøgsopstillinger med 6 spørgsmål og svar, som ved den praktiske prøve. Kortene rettes i `noter/kilde/eksamenskort_el2.py` → `noter/el2/eksamenskort.json` (køres også af `byg.py`). Svarene hentes fra `noter/kilde/el2/00b-laeringsmaal.md`.
- Driftsøkonomi: et af 10 øve-eksamenssæt med facit. Rettes i `noter/kilde/eksamenssaet_drift.py`, kør den for at lave `noter/drift/eksamenssaet.json`.
- PA1: en af 10 PLC-opgaver i samme form som eksamen 2024. Rettes i `noter/kilde/eksamenssaet_pa1.py` → `noter/pa1/eksamensopgaver.json`.

## Eksamen: emnetræk (studie/emnetraek/)

Knappen "Eksamen" ved siden af "Maskinmesteruddannelsen" på forsiden åbner et fagvalg (`index.html`), og derfra `?fag=forb` (30 emner) eller `?fag=el2` (8 emner). Man trækker et kort, får spørgsmålene ét ad gangen, tegner selv, vælger mellem tre modeller og går til censor.

- `app.js` er fælles for fagene. Øverst står `FAGE` med navn, data, ord og standardtid for hvert fag. `tegn.js` er fælles byggeklodser til tegningerne.
- `<fag>/modeller.js`: modelvalgene (den første tegning er den rigtige, rækkefølgen blandes på siden). Forbrænding har også figurer og felter til "Sæt navne på". EL2 har også regneopgaverne (`REGN`, ét sæt tilfældige måletal pr. opstilling) og de interaktive modeller, der vises sammen med svaret (`INTER`).
- Forbrænding: `forb/data.json` og `forb/fig/` bygges af `python3 noter/kilde/emnetraek.py` ud fra `noter/kilde/forb/14-eksamen2026.md`.
- `el2/guide.js`: den lille guide ved hvert spørgsmål (hvilken aktivitet der skal laves først, og hvad man skal have klar). Linket åbner aktiviteten i simulatoren med `?akt=N` (`modeller/el2/hint.js`).
- EL2: man trækker et af 8 emner (`temaer` i `FAGE`). Spørgsmål og svar er sættene i `noter/el2/eksamenskort.json` (se ovenfor), og `temaer` bestemmer, hvilke sæt der hører til hvert emne. Jordmodstand (sæt 8 og 9) er ikke med i trækket. Er der sæt med skolens egne eksempler, trækkes kun dem. Sikker/usikker gemmes pr. læringsmål, så et læringsmål, der er på flere kort, følger med. Kommer der nye kort eller en ny rækkefølge, skal numrene i `el2/modeller.js` passe.
- Censor er Maskinmester-botten (samme `tilstand: "censor"` som mock-eksamen). Modelsvarene til EL2 findes via "Eksamenskort" sidst i `bot/kontekst/el2.md`. Fagene står i `MOCK` i Edge Function'en, som skal rulles ud igen, når der kommer et nyt.
- Oplæsning er `studie/oplaes.js`, og fremskridt gemmes i `studiedata` med nøglerne `emnetraek-forb` og `emnetraek-el2`. Ingen ny SQL.

## Studieværktøjer (søg, fremskridt, favoritter, eksamenstilstand, flashcards, app)

- `studie/studie.js` hentes automatisk af `auth/vagt.js` på alle sider. Den giver studiebaren nederst til højre (søg, gem som favorit, markér som læst, "Fandt du en fejl?", Profil), søgningen (tast `/`), "Fortsæt hvor du slap", favoritter og fremskridt på forsiden, og den gemmer quizsvar på profilen.
- Sider i `studie/`: `mine.html` (Min side), `oev.html` (eksamenstilstand på tid, `?fag=el2&kun=fejl`), `kort.html` (flashcards), `formelsamling.html` (samlet formelsamling til print/PDF, `?fag=el2` eller `?fag=alle`).
- `studie/data/*.json` (søgeindeks, quizbank, flashcards, formler, fag) bygges af `python3 studie/byg.py` (kræver `pip install beautifulsoup4`). Den køres automatisk til sidst i `noter/kilde/byg.py`. Ændres PA1-sider, labs eller fag i `index.html` på anden vis, så kør den bagefter.
- Appen: `manifest.webmanifest`, `sw.js` (nettet først, gemt kopi offline) og ikoner i `studie/ikon/`.
- Database: `supabase/migrationer/02-studie.sql` (tabellerne `laest`, `favoritter`, `quizstatus`, `studiedata`). Fejlknappen skriver i `fejlmeldinger` og quizzerne i `quizsvar`, som laves af `01-overvaagning.sql`.
