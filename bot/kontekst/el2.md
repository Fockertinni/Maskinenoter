# M5 Elektroteknik 2
Noter til faget, fra Maskinenoter.dk.

## Emne: Faget, laboratoriet og rapporter
Side: noter/el2/faget.html
Hvad faget kræver til eksamen, de 9 sikkerhedsregler i stærkstrømslaboratoriet, udstyret på bænkene og hvordan målerapporter og rapporter skal skrives.

### Noter

> **Kilder**
> Studieplan for M5 Elektroteknik 2 · sikkerhedsinstruktionen i labvejledningerne

M5 Elektroteknik 2 (10 ECTS) afsluttes med en **individuel mundtlig fremlæggelse på baggrund af en praktisk prøve i stærkstrømslaboratoriet**. Derfor skal sikkerhedsreglerne og udstyret sidde på rygraden, ikke kun teorien.

## Om faget

**Formål:** viden om elektriske komponenter, materialer, materiel og maskiner, og kompetence til at måle på dem, behandle måledata, rapportere på dansk og engelsk og deltage i drift, vedligehold og fejlfinding af el-anlæg om bord og i land.

| Krav | Indhold |
|---|---|
| Forudsætning for eksamen | Deltaget i alle labøvelser, rapporter, obligatoriske opgaver I–III og lysquiz godkendt eller betinget godkendt |
| Hjælpemidler til eksamen | Lærebøger og UV-materialer fra CN, papir, blyant, passer og lommeregner |
| Må ikke medbringes | Egne noter og rapporter |
| STCW | A-III/1, A-III/2 og A-III/6 (drift, vedligehold og fejlfinding af elektriske anlæg og generatorer) |

### Emner og labøvelser

| UV-gang | Emne | Labøvelse | Rapport | Litteratur |
|---|---|---|---|---|
| 1–4 | 3-faset vekselstrøm | 1: Symmetrisk og usymmetrisk last | Målerapport | FL1 5.5, UV8 5.4, Bog 2 kap. 6.5–6.10 + 7.5 |
| 5–8 | Synkrongeneratoren | 2: AC-generatorundersøgelse | Målerapport | Bog 3 kap. 1, 4.1.1–4.1.6, 4.5 |
| 9–12 | Vekselstrømsmotorer | 3: Asynkronmotoren | Rapport på engelsk | Bog 3 kap. 4.2, 4.4, 4.6.2, 8.1, SUV1–2, UV2 |
| 13–16 | Målebroer, materialer, systemer | 4: Overgangsmodstand til jord | Rapport | UV9 6.2.3, 6.3, 10.4, UV1, UV4, UV7 |
| 17–20 | Transformere I | 5: Tomgangs- og kortslutningsforsøg | Rapport | Bog 3 kap. 2.1–2.5.1, 2.7, UV6B |
| 21–24 | Transformere II | 6: Koblingsciffer og Ik | Målerapport | Bog 3 kap. 2.5–2.6, UV6A, UV6C, UV12 |
| 25–28 | Generator, indkobling og drift | 7: Synkronisering og paralleldrift | Rapport | Bog 3 kap. 4.1.7–4.1.8, Bog 2 kap. 5, UV4, UV7 |
| 29–32 | Frekvensomformer og halvledere | 8: Reluktansmotor med frekvensomformer | Målerapport | SH s. 15–49, 118–157, FL1 kap. 6, UV11, UV2 |
| Selvstudie | Tilstandsbaseret vedligehold, lysteknik | – | Obl. opgave + lysquiz | UV10, UV3 |

### Læringsmål i kort form

- **Viden:** lysteknik, lineære og ulineære forbrugere, strømfortrængning og THDi/THDu, 3-fasede maskiner (asynkron, synkron, transformer), frekvensomformerens opbygning, ækvivalentskemaer, samspillet drivmaskine–generator–magnetisering–synkronisering–beskyttelse, el-anlægs opbygning (systemspændinger, jording, nød- og reserveforsyning).
- **Færdigheder:** regne på DC, 1-, 2- og 3-fasede kredse (symmetrisk og usymmetrisk), tegne vektordiagrammer, bruge komplekse tal, vælge måleinstrumenter og vurdere måleusikkerhed, tegne diagrammer efter IEC 60617, analysere maskiners driftsegenskaber og fejlfinde.

## Sikkerhedsregler i stærkstrømslaboratoriet

Sikkerhedsinstruktionen er den samme i alle otte øvelser.

1. Alt udstyr med jordklemme forbindes til forsyningens PE med grøn-gule sikkerhedsprøveledninger.
2. Jordforbindelsens kontinuitet kontrolleres med **Elma Contilight** (stilling 200 mA): prøvestandens tavle → udstyrets stel → metalbord → hovedtavle.
3. Forsyningen er afsikret med max **10 A diazed** og går gennem en **RCD type B** fra hovedtavlen med nødstop og nødstopsrelæ. Der er nødstop ved hver prøvestand.
4. Alt udstyr kontrolleres visuelt for mekanisk og elektrisk skade inden tilslutning.
5. Underviseren godkender opstillingen, før der tændes.
6. Tilslutning, ændring og nedtagning sker kun i spændingsløs tilstand. Ved variotransformer: skru til 0 V og mål, at spændingen er væk.
7. Under spænding må der kun afprøves og måles.
8. Strømme måles med tangamperemeter, hvor vejledningen siger det.
9. Uisolerede krokodillenæb og prøvespidser bruges aldrig i stærkstrømslaboratoriet.

> **Kend det ubeskyttede**
> Generatorens magnetiseringskreds og statorvikling, DC-generatorerne på momentbænkene og øvelsestransformeren er ikke beskyttet mod overbelastning og kortslutning. Flere kører isoleret (ujordet stjernepunkt) uden isolationsovervågning. Beregn derfor altid max-strømme i forberedelsen.

**Tangens pil skal pege mod forbrugeren.** For en generator er nettet forbrugeren. Vender pilen forkert, får P forkert fortegn.

<details markdown="1"><summary>Forudsig først: hvorfor RCD type B og ikke type A?</summary>

Labbet har frekvensomformere og ensrettere. En fejlstrøm efter en ensretter kan være glat DC, og den kan mætte kernen i en type A, så den ikke udløser. Type B registrerer også glat DC.
</details>

## Laboratorieudstyr

| Udstyr | Data og brug |
|---|---|
| Bordtavle AB-5.11 | 3 × 230/400 V AC + 2 × 220 V DC |
| Terco MV1103 / Noratel variac | 3 × 0–400 V, 8 A |
| Noratel Transformer 08 | 3-faset 400/400 V, Dyn (2 kVA øvelsestransformer) |
| Voltcraft LPS 1305 | DC 0–30 V / 0–5 A (generatormagnetisering) |
| Danotherm ZRF 55/600 | 3-faset modstandslast: 57,5 / 115 / 230 / 460 Ω pr. fase, max 3,5 kW |
| Terco MV1101 Load Reactor | 3-faset spole, trin 0–11, 400 V Y / 230 V Δ |
| Terco MV1102 Load Capacitor | 3-faset kondensatorlast, ca. 2,8–3,3 kvar |
| Langlois C20 / variabel spole | Kondensatordekade 0,5–10 µF; spole 0,15–1,4 H, R = 12 Ω |
| Maskinsæt NR.2 | ABB 1,5 kW asynkronmotor + Terco DC-maskine |
| Terco MV1040 | Digitalt moment- og omdrejningsmeter, styrer DC-maskinens felt |
| Ølgod momentbænk | Drivmotor (2,2 kW) + generator, betjeningspult |
| Emerson Unidrive SP / ABB-drev | Frekvensomformere |
| Metrix PX120 | Effektmåler (10 A / 600 V) |
| Chauvin Arnoux CA8335 | Power quality / THD-meter |
| Elma BM251s / Elma 9400 | Multimeter / tangamperemeter |
| Metrel MI3101 Eurotest | Installationstester, jordmodstand |
| Elma Contilight | Gennemgangstester (200 mA) |

## Rapporter

| Type | Øvelser | Krav |
|---|---|---|
| Målerapport | Lab 1, 2, 6, 8 | 2 sider: én side med tabeller og grafer, én side med svar på spørgsmål og observationer. Ingen abstract eller teoriafsnit |
| Rapport | Lab 3, 4, 5, 7 | Teknikas formkrav. Lab 3 skrives på engelsk. Flere er begrænset til max 2 sider ekskl. forside |

- **Peer review-fokus:** Er abstract bygget rigtigt op? Svarer konklusionen på formålet? Dækker diskussionen alt i konklusionen? Er formkravene overholdt?
- **Forberedelse til hver øvelse:** et Excel-måleskema, der regner resultaterne live i labbet, og de beregnede max-strømme.
- **GAI-regler:** AI må bruges til forståelse og forklaringer, ikke til tekst, diagrammer eller beregninger i obligatoriske afleveringer.

<div class="genkald" markdown="1">
### Test dig selv

1. Nævn de ni sikkerhedsregler uden at kigge.
2. Hvilke dele af udstyret er ikke beskyttet mod kortslutning, og hvad betyder det for din forberedelse?
3. Hvad er forskellen på en målerapport og en rapport?

<details markdown="1"><summary>Svar</summary>

1. PE på alt udstyr · kontinuitet med Contilight · 10 A diazed og RCD type B med nødstop · visuel kontrol · underviser godkender · kun ændringer i spændingsløs tilstand · under spænding kun afprøve og måle · strøm med tang · aldrig uisolerede krokodillenæb.
2. Generatorens magnetisering og stator, DC-generatorerne og øvelsestransformeren. Du skal selv regne max-strømme ud på forhånd, fordi intet værn stopper dig.
3. Målerapporten er 2 sider med tabeller, grafer og svar uden abstract og teori. Rapporten følger Teknikas formkrav med abstract, diskussion og konklusion.
</details>
</div>

### Formler

### Grundformler

| Formel | Bemærkning |
|---|---|
| U = R · I | Ohms lov |
| P = U · I · cos φ | 1-faset |
| P = √3 · U_L · I_L · cos φ | 3-faset, både Y og Δ |
| S² = P² + Q² | Uden harmoniske |
| I_1 + I_2 + I_3 + I_N = 0 | Kirchhoffs 1. lov: tang om alle ledere viser 0 |

### Måleusikkerhed

| Formel | Bemærkning |
|---|---|
| ΔX = p / 100 · X_vist + c · opløsning | Databladets ± (p % af visning + c cifre) |
| Δ_rel = ΔX / X_vist · 100 % | Relativ usikkerhed |
| Δ_P = Δ_U + Δ_I | Worst case: relative usikkerheder lægges sammen, når P = U · I |

### Tilnærmet spændingsfald

| Formel | Bemærkning |
|---|---|
| ΔU ≈ b · I · (R cos φ + X sin φ) | b = 2 (1-faset), √3 (3-faset netspænding), 1 (pr. fase) |

### Ulineære laster

| Formel | Bemærkning |
|---|---|
| THD_i = √(Σ I_h²) / I_1 · 100 % | h ≥ 2 |
| PF = P / S = cos φ_1 · I_1 / I_RMS | Effektfaktor |


## Emne: Læringsmål med svar
Side: noter/el2/laeringsmaal.html
Alle læringsmål til den praktiske prøve i Elektroteknik 2 (2026) besvaret ét for ét med formler eller tekst, plus svar på eksemplerne på eksamensspørgsmål.

### Noter

> **Sådan foregår prøven**
> Du trækker en forsøgsopstilling med 6 spørgsmål (1 min), forbereder dig (5 min), måler og gør svar klar (18 min) og bliver eksamineret (10 min). Øvelsesoplægget udleveres, og UV- og SUV-materialer må bruges. PC, mobiltelefon og andre hjælpemidler må ikke medbringes.

**Gå til:** [Generelt M5](#lm-generelt) · [1 Symmetrisk og usymmetrisk](#lm-trefaset) · [2 Generatorundersøgelse](#lm-generator) · [3 Asynkronmotor](#lm-asynkron) · [4 Jordmodstand](#lm-jord) · [5 Transformer](#lm-trafo) · [6 Ik og koblingsciffer](#lm-ik) · [7 Paralleldrift](#lm-parallel) · [8 Frekvensomformer](#lm-fo) · [Eksamensspørgsmål](#lm-spm)

## Generelt M5 {#lm-generelt style="scroll-margin-top:4.5rem"}

### Måle spænding, strøm og modstand og vurdere resultatet

- **Spænding** måles parallelt over komponenten, **strøm** med tang om én leder, og **modstand** kun i spændingsløs tilstand med komponenten koblet fra.
- Regn den forventede værdi ud først med U = R · I, og sammenlign. Afviger målingen mere end måleusikkerheden, så led efter en fejl i opstilling, måleområde eller kobling.

### Måle effekt med 1, 2 og 3 wattmetre og bruge lus over strømspolen

| Metode | Formel | Bruges ved |
|---|---|---|
| 1 wattmeter | P = 3 · W | Symmetrisk last med adgang til nul |
| 2 wattmetre (Aron) | P = W1 + W2 | 3-ledernet, al last. Læg sammen med fortegn |
| 3 wattmetre | P = W1 + W2 + W3 | 4-ledernet, al last |

**Lusen** er en kortslutningsbøjle over wattmeterets strømspole. Den sidder i ved indkobling, så startstrømmen eller inrush-strømmen går uden om spolen. Den fjernes, når strømmen er faldet til driftsværdien.

### Overveje måleusikkerhed ud fra databladet

ΔX = p / 100 · X_vist + c · opløsning

p er procent af visningen, og c er antal cifre på sidste plads. Eksempel: 230,0 V med en tolerance på 1 % af visningen plus 3 cifre og opløsning 0,1 V giver ΔU = 2,3 + 0,3 = 2,6 V. Skal to målinger ganges eller divideres, lægges de relative usikkerheder sammen (worst case).

### Måle gennemgang (virksom beskyttelsesleder)

Måles spændingsløst med en gennemgangstester (Elma Contilight, 200 mA) fra prøvestandens tavle til udstyrets stel, metalbordet og hovedtavlen. Modstanden skal være tæt på 0 Ω. Er den høj, er PE afbrudt eller har dårlig forbindelse, og så må der ikke tændes.

### Læse typeskilte: stjerne eller trekant?

Viklingen skal have den spænding, den er bygget til. Den laveste spænding på skiltet er viklingsspændingen.

| Typeskilt | På et 3 × 400 V net |
|---|---|
| 230 V Δ / 400 V Y | Stjerne |
| 400 V Δ / 690 V Y | Trekant. Kan også startes med stjerne-trekant |

### Læse typeskilte: kan komponenten klare spænding, strøm og effekt?

Beregn de største værdier, der kan opstå, og sammenlign med skiltet:

- For en modstand: P = U² / R og I = U / R.
- For en maskine eller transformer: I_N = S_N / (√3 · U_N).

Alle tre størrelser skal holdes. En modstand kan sagtens tåle spændingen, men blive overbelastet på effekten.

### Gennemføre opstilling og kontrollere mod tilslutningsdiagrammet

1. PE først, og kontrollér gennemgang.
2. Kobl strømvejene, derefter spændingsmålingerne.
3. Gå diagrammet igennem leder for leder.
4. Få underviseren til at godkende, før der tændes.
5. Alle ændringer sker spændingsløst.

### Fejlfinde ved manglende spænding og uventede målinger

Mål fra forsyningen og ud mod lasten, til spændingen forsvinder: tavle, sikring, afbryder, ledning, klemme. Tjek alle tre faser mod hinanden og mod nul. Ved uventede tal: rigtigt måleområde, tangens retning, om wattmeterets spændings- og strømspole sidder på samme fase, og om lasten er koblet i Y eller Δ som planlagt.

### Demonstrere Kirchhoffs 1. lov med strømtang

Summen af strømmene i et knudepunkt er nul.

- Tang om L1+L2+L3 i et 3-ledernet viser 0.
- Tang om to faser viser strømmen i den tredje.
- Tang om L1+L2+L3 i et 4-ledernet viser nulstrømmen. Tages N med, viser den 0.

### Hvorfor har strømtangen en pil på kæberne?

Pilen viser den retning, der regnes som positiv, og skal pege mod forbrugeren. Ved ren strømmåling med AC betyder den ikke noget for visningen. Ved effektmåling afgør den strømmens vinkel i forhold til spændingen: vendes tangen, drejes strømmen 180°, og P får forkert fortegn.

### Betjene THD-meteret (Energy Power Analyzer)

Forbind spændingsledningerne til L1, L2, L3 (og N), og sæt tængerne på de samme faser med pilen mod forbrugeren. Vælg nettype (3- eller 4-leder) og tangens omsætning. Kontrollér fasefølge og fortegn på P. Aflæs derefter U, I, P, Q, S, D, cos φ, PF, THDu, THDi og de enkelte harmoniske.

### Karakterisere ikke-lineære belastninger

Strømmen har ikke samme form som spændingen, selv om spændingen er en ren sinus. Strømmen kommer i korte pulser og indeholder harmoniske. Eksempler: frekvensomformere, PC'er, LED-drivere og UPS.

### Virkeeffekt og power faktor ved ikke-lineære belastninger

P = √3 · U · I_1 · cos φ_1

S² = P² + Q² + D²

PF = P / S = cos φ_1 · I_1 / I_RMS

Ved sinusformet spænding giver kun grundtonen I_1 virkeeffekt. De harmoniske øger I_RMS og dermed S, uden at P stiger. Derfor er PF lavere end cos φ_1.

### Beregne tilnærmet spændingsfald, og hvorfor vi bruger det

ΔU ≈ b · I · (R cos φ + X sin φ)

b = 1 pr. fase, √3 for 3-faset netspænding og 2 for 1-faset. Vi bruger den, fordi den kun kræver talværdier og cos φ, ikke komplekse tal eller vinklen mellem U_1 og U_2. Fejlen er meget lille, når spændingsfaldet er lille.

## 1 · Symmetrisk og usymmetrisk belastning {#lm-trefaset style="scroll-margin-top:4.5rem"}

### Beregne strømme og spændinger

- Stjerne: U_L = √3 · U_f og I_L = I_f
- Trekant: U_L = U_f og I_L = √3 · I_f
- Fasestrøm: I_f = U_f / Z_f
- Usymmetrisk med nul: I_N = I_1 + I_2 + I_3 (lagt sammen som vektorer)

### Beregne det forskudte stjernepunkt

U_N'N = (U_1·Y_1 + U_2·Y_2 + U_3·Y_3) / (Y_1 + Y_2 + Y_3)

Y = 1 / Z for hver fase, og U_1, U_2 og U_3 regnes komplekst med 0°, −120° og 120°. Spændingen over last 1 er derefter U_1 − U_N'N, og tilsvarende for de to andre.

Eksempel: 200, 160 og 320 Ω på 3 × 400 V giver en forskydning på ca. 44 V og fasespændingerne 229, 197 og 271 V.

### Måle det forskudte stjernepunkt i forhold til forsyningens nulpunkt

Sæt voltmeteret mellem lastens stjernepunkt N' og forsyningens nul N, mens nullen til lasten er afbrudt. Visningen er U_N'N. Ved symmetrisk last er den 0 V. Kontrollér ved også at måle de tre spændinger fra faserne til N'.

### Vælge mellem 1-, 2- og 3-wattmetermetoden

- **Symmetrisk last med nul til rådighed:** 1 wattmeter.
- **3-leder uden nul, også usymmetrisk:** 2 wattmetre (Aron).
- **4-leder med usymmetrisk last:** 3 wattmetre. Aron kan ikke bruges, når der går strøm i nullen, fordi I_1 + I_2 + I_3 så ikke er 0.

### Tilslutte belastning i stjernekobling

Forbind de tre ender (U2, V2, W2) i et stjernepunkt, og L1, L2 og L3 til U1, V1 og W1. Hver gren får U_L / √3 = 230 V. Nullen føres til stjernepunktet ved usymmetrisk last.

### Tilslutte belastning i trekantkobling

Forbind slutningen af én gren med begyndelsen af den næste: U1–W2, V1–U2 og W1–V2, og L1, L2 og L3 til de tre samlinger. Hver gren får 400 V. Tjek først, at grenen tåler det: samme modstand giver 3 gange så stor effekt som i stjerne.

## 2 · Generatorundersøgelse {#lm-generator style="scroll-margin-top:4.5rem"}

### Optage magnetiseringskarakteristikken

U = E = k · Φ · n

Kør generatoren i tomgang ved konstant omdrejningstal (1.500 o/min). Øg magnetiseringsstrømmen I_m trinvis fra 0, aldrig ned igen undervejs, og notér U. I tomgang er U = E, fordi der ikke går strøm i statoren.

- **Arbejdsområdet** ligger omkring knækket, hvor jernet begynder at mættes. Her er spændingen forholdsvis stabil, og jernet er udnyttet godt. Længere oppe kræver lidt mere spænding meget mere I_m.
- **Φ-remanent** er restmagnetismen i rotorens jern. Den giver en lille spænding ved I_m = 0, og en selvmagnetiseret generator skal bruge den for at kunne bygge spænding op.

### Hvad sker der, hvis strømmen i magnetiseringskredsen vendes?

Det nye felt modvirker først remanensen, så spændingen falder til 0. Den strøm, der skal til, svarer til koercitivkraften. Øges strømmen videre, opbygges feltet med modsat polaritet, og spændingen stiger igen, 180° forskudt. Gennemløbes strømmen frem og tilbage, tegner kurven **hysteresesløjfen**, og sløjfens areal svarer til hysteresetabet.

### Sammenhængen mellem ækvivalentskema, vektordiagram, spændingsfald og ankerreaktion

E = U + I · (R + jX_s) ≈ U + jX_s · I

- **Ækvivalentskemaet** er E i serie med R og X_s = X_σ + X_a.
- **Vektordiagrammet** tegner den samme ligning: U, strømmen I drejet φ, og jX_s · I vinkelret på I. Summen er E, og vinklen mellem U og E er lastvinklen δ.
- **Ankerreaktionen** er statorstrømmens felt, der påvirker hovedfeltet. I skemaet er den regnet med som X_a.
- **Spændingsfaldet** er forskellen mellem E og U. Det er stort ved induktiv last og kan blive negativt ved kapacitiv last.

### Forskellen på sprednings- og ankerreaktans, og har de samme retning?

- **Spredningsreaktansen X_σ** kommer fra den del af statorfeltet, der kun lukker sig om statorens egen vikling (noter og viklingshoveder).
- **Ankerreaktansen X_a** kommer fra den del af statorfeltet, der går over luftgabet og ændrer hovedfeltet. Den er normalt langt den største.

**Ja, samme retning.** Begge spændingsfald, jX_σ · I og jX_a · I, ligger 90° foran strømmen og kan derfor lægges direkte sammen til jX_s · I.

### Optage belastningskarakteristikken og forklare den

Indstil 400 V og 1.500 o/min, og hold I_m og n konstant. Øg belastningen, og notér U som funktion af I.

- **Resistiv last:** spændingen falder svagt.
- **Induktiv last:** spændingen falder meget, fordi ankerfeltet modvirker hovedfeltet.
- **Kapacitiv last:** spændingen stiger, fordi ankerfeltet understøtter hovedfeltet.

### Krav før indkobling i ø-drift

Generatoren er alene, så der skal ikke synkroniseres. Kravene er:

1. Nominel spænding og nominel frekvens.
2. Rigtig fasefølge til forbrugerne.
3. Skinnen er spændingsløs, så der ikke kobles ind på et net i drift.
4. Generatoren og drivmaskinen kan klare lasten, og beskyttelsen er i orden.

Efter indkobling efterreguleres hastighed og magnetisering, fordi både f og U falder ved belastning.

## 3 · Asynkronmotorens effektforhold og fasekompensering {#lm-asynkron style="scroll-margin-top:4.5rem"}

### Anvende belastningsbænk

Motoren trækker en DC-generator, som afsætter effekten i modstande. Lasten styres med generatorens magnetiseringsstrøm eller belastningsmodstanden. Kalibrér momentet til 0 Nm i tomgang først. Aflæs M og n, og beregn akseleffekten:

P_2 = M · ω = M · 2π · n / 60

### Hvorfor afhænger motorens P₀ af DC-generatorens magnetiseringsstrøm uden belastning?

Når DC-generatoren er magnetiseret, roterer dens anker i et magnetfelt. Det giver jerntab (hysterese og hvirvelstrømme) i ankeret, også uden belastningsstrøm. De tab skal motoren levere over akslen. Større magnetiseringsstrøm giver større flux, større jerntab og dermed højere P_0. Motorens rigtige tomgangstab måles derfor uden magnetisering på generatoren.

### Måle og beregne viklingsmodstanden ved Y- og D-kobling

Mål R_mål mellem to klemmer med motoren spændingsløs (ohmmeter, eller DC med R = U / I).

- Stjerne: to viklinger i serie, så R_fase = R_mål / 2
- Trekant: én vikling parallelt med to i serie, så R_fase = 3 / 2 · R_mål

Med åbent klemdæksel og laskerne fjernet kan hver vikling måles direkte, U1–U2, V1–V2 og W1–W2.

### Motorens tab efter den forenklede model

Alle konstante tab samles på primærsiden, og kobbertabet i tomgang ses bort fra:

- P_0 ≈ P_Fe + P_mek
- P_Cu1 = 3 · I_f² · R_fase
- P_δ = P_1 − P_Cu1 − P_0
- P_Cu2 = s · P_δ
- P_2 = P_δ − P_Cu2

De mekaniske tab er altså henført til primærsiden og trukket fra sammen med jerntabet.

### Motorens tab efter den fulde model

Her deles tomgangstabet op, og de mekaniske tab trækkes fra på akslen, hvor de faktisk opstår:

- P_Fe = P_0 − P_Cu1,tomgang − P_frik
- P_δ = P_1 − P_Cu1 − P_Fe
- P_Cu2 = s · P_δ
- P_mek = (1 − s) · P_δ
- P_2 = P_mek − P_frik

Sammenlign med P_tab = P_1 − P_2 fra målingen på bænken.

### Forklare Sankey-diagrammet

Et Sankey-diagram er en pil, der bliver smallere for hvert tab. Bredden svarer til effekten:

1. **P_1** ind fra nettet.
2. I **statoren** tabes P_Cu1 og P_Fe.
3. **P_δ** går over luftgabet.
4. I **rotoren** tabes P_Cu2 = s · P_δ.
5. **P_mek** er tilbage, og derfra går P_frik til lejer og ventilator.
6. **P_2** er ude på akslen, og η = P_2 / P_1.

### Beregne fasekompensering og eftervise den

Q_C = P · (tan φ_1 − tan φ_2)

- Stjerne: C_Y = Q_C / (3 · ω · U_f²)
- Trekant: C_Δ = Q_C / (3 · ω · U_L²), altså C_Δ = C_Y / 3

**Efterviser du det ved måling,** sætter du wattmeter og tang før forgreningen til kondensatorerne. P er uændret, strømmen fra nettet falder, og cos φ stiger til den ønskede værdi. Motorens egen strøm er uændret. Kondensatorstrømmen giver kontrollen C = I_C / (ω · U_f) i stjerne.

## 4 · Jordmodstandsmåling {#lm-jord style="scroll-margin-top:4.5rem"}

### Hvad påvirker jordens specifikke modstand?

- **Vand:** fugtig jord leder bedre end tør.
- **Salt:** opløste salte giver flere ioner og lavere modstand.
- **Temperatur:** kold jord har højere modstand, og frossen jord meget højere.
- **Type:** ler og muld leder godt, sand og grus dårligere, og klippe meget dårligt.

### Måles der med DC eller AC?

**AC.** Strømmen i jorden føres af ioner. DC giver elektrolyse og polarisering ved elektroderne, som lægger en ekstra spænding oven i målingen. Vagabonderende jævnstrømme i jorden kan også forstyrre. Instrumentet bruger en frekvens, der ikke er 50 Hz, så støj fra elnettet kan filtreres fra.

### Strømmens spredning, potentialebjerg, skridt- og berøringsspænding

Strømmen spredes i skaller ud fra elektroden. Tæt på er arealet lille og modstanden stor, så det meste af spændingsfaldet ligger her. Længere væk er arealet så stort, at spændingen er flad: neutral jord. Kurven kaldes **potentialebjerget**. For en halvkugleformet elektrode er U_x = ρ · I / (2π · x).

- **Skridtspænding:** spændingen mellem fødderne, når man står på bjergets skråning.
- **Berøringsspænding:** spændingen mellem en berørt, spændingsførende del og det sted, man står.

### Hvorfor måles der i forhold til neutral jord, og hvor mange målinger skal der til?

Elektrodens modstand er hele modstanden fra elektroden og ud til neutral jord. Står spændingsspyddet inde på et potentialebjerg, måler man kun en del af den, eller får strømspyddets bjerg med.

Der skal **tre målinger** til, med spændingsspyddet ved 55, 60 og 65 % af afstanden a. Er de næsten ens, står spyddet på det flade stykke, altså i neutral jord.

### Wheatstones målebro og beregning ud fra målinger mellem elektroder

Broen har fire modstande i en firkant og et nulinstrument i diagonalen. I balance går der ingen strøm i diagonalen:

R_x = R_2 · R_3 / R_4

Har du tre elektroder A, B og C, måler du dem to og to. Hver måling er summen af to overgangsmodstande, så:

R_A = (R_AB + R_AC − R_BC) / 2

Eksempel: R_AB = 50 Ω, R_AC = 60 Ω og R_BC = 70 Ω giver R_A = 20 Ω, R_B = 30 Ω og R_C = 40 Ω. Elektroderne skal stå så langt fra hinanden, at potentialebjergene ikke overlapper.

### Kompensationsmålebroen (UV9, figur 10.4.6)

Der sendes en kendt vekselstrøm gennem jordelektroden og strømspyddet. Spændingen fra elektroden til spændingsspyddet sammenlignes med en justerbar spænding, som instrumentet selv laver ud fra den samme strøm. Når nulinstrumentet viser 0, er de to spændinger ens, og R_E kan aflæses på skalaen.

**Fordelen:** ved balance går der ingen strøm i spændingsspyddet. Dets egen overgangsmodstand R_P giver derfor intet spændingsfald og påvirker ikke resultatet.

> **Tjek figuren**
> Svaret beskriver kompensationsprincippet generelt. Hold det op mod figur 10.4.6 i UV9, så du bruger de samme betegnelser.

### Hvad er kriteriet for, at målingerne kan godkendes?

(R_max − R_min) / R_min · 100 % ≤ 3 %

### Beregne tolerancen på resultatet ud fra måleudstyrets usikkerhed

ΔR = p / 100 · R_vist + c · opløsning

Eksempel: 20,0 Ω med en tolerance på 2 % af visningen plus 3 cifre og opløsning 0,1 Ω giver ΔR = 0,4 + 0,3 = 0,7 Ω. Resultatet skrives R_E = 20,0 ± 0,7 Ω. Tallene er eksempler, så brug dem fra databladet.

### Hvad gør man, hvis målingerne er meget forskellige?

Potentialebjergene overlapper, så afstanden a skal **fordobles**, og de tre målinger tages om. Tjek også, at spyddene står på lige linje og væk fra rør og andre jordinger, og at R_C og R_P ikke er for høje. Er de det, vandes jorden, eller spyddene slås dybere.

### Hvad gør man, hvis overgangsmodstanden er for stor?

- Længere eller dybere spyd, gerne ned til fugtig jord.
- Flere spyd i parallel med mindst én spydlængdes afstand.
- Ringjord eller fundamentsjord.
- Et sted med bedre jordforhold.

## 5 · Transformerundersøgelse {#lm-trafo style="scroll-margin-top:4.5rem"}

### Udføre tomgangsforsøg, kortslutningsforsøg og spændingsfaldsmålinger

- **Tomgang:** nominel spænding på primærsiden og åben sekundærside. Mål U_1, I_0, P_0 og U_20.
- **Kortslutning:** kontrollér 0 V, kortslut sekundærsiden, og skru langsomt op, til I = I_N. Mål U_1k, I_1 og P_k.
- **Spændingsfald:** belast med symmetrisk R-, L- og C-last. Mål spændingen før og efter, og sammenlign med beregningen.

### Hvordan afhænger tomgangstabet af spændingen?

P_0 = P_0N · (U / U_N)²

Tabet følger spændingen i anden, så halv spænding giver en fjerdedel af tabet.

### Hvordan afhænger kobbertabet af belastningsgraden?

P_Cu = x² · P_k, hvor x = I / I_N

Halv last giver en fjerdedel af kobbertabet.

### Hvordan beregnes virkningsgraden?

η = P_2 / (P_2 + P_0 + x² · P_k)

P_2 = x · S_N · cos φ. Virkningsgraden er størst, når kobbertab = jerntab, altså ved x = √(P_0 / P_k).

### Hvad viser wattmetrene i Aron-kobling ved tomgang og kortslutning?

W_a = U_L · I_L · cos(30° + φ) og W_b = U_L · I_L · cos(30° − φ)

- **Tomgang:** strømmen er næsten ren magnetisering, så cos φ_0 er lav. Er den under 0,5, viser det ene wattmeter negativt. P_0 er stadig summen med fortegn.
- **Kortslutning:** på en lille transformer er cos φ_k høj, og begge viser positivt, men forskelligt. På store transformere er X meget større end R, så cos φ_k er lav, og det ene kan også her vise negativt.

### Bestemme spændingsfald efter definitionen og den tilnærmede formel

- Definition: ΔU = U_1 − U_2 (forskellen i talværdi, henført til samme side)
- Tilnærmet: ΔU ≈ I · (R · cos φ + X · sin φ) pr. fase

De to ligger tæt på hinanden ved normale spændingsfald. Den forkerte metode, ΔU = I · Z, giver for stort et tal, medmindre lastens vinkel er den samme som impedansens.

### Beregne og henføre impedanser

- Z_1 = U_1k,f / I_1N
- R_1 = Z_1 · cos φ_k og X_1 = Z_1 · sin φ_k
- Fra sekundær til primær: Z' = n² · Z

Fra primær til sekundær divideres der med n².

### Beregne tværimpedansen

- R_Fe = U_f² / P_0,fase
- X_h = U_f² / Q_0,fase

P_0,fase = P_0 / 3, og Q_0 findes af Q_0 = √(S_0² − P_0²).

### Hvorfor ses der bort fra r₁ og x₁ ved tomgangsforsøget?

Tomgangsstrømmen er kun få procent af I_N. Spændingsfaldet over r_1 og x_1 er derfor næsten 0, og kobbertabet, som følger I², er ubetydeligt. Hele spændingen ligger over tværgrenen.

### Hvorfor ses der bort fra R_Fe og X_h ved belastning og kortslutning?

Tværgrenen har meget større impedans end seriegrenen. Ved belastning er strømmen i den lille i forhold til laststrømmen. Ved kortslutningsforsøget er spændingen kun 3–10 % af U_N, og jerntabet følger U², så det er under 1 % af det normale.

### Hvilken metode bruges til beregning af parallelkoblede transformere?

De regnes som to impedanser i parallel med samme spændingsfald:

I_A · Z_A = I_B · Z_B

S_A / S_B = (S_NA · e_kB) / (S_NB · e_kA)

Transformeren med lavest e_k tager forholdsvis mest last og bliver først fuldt belastet.

Eksempel: to ens transformere på 100 kVA med e_k = 4 % og 5 % deler en last på 180 kVA som 100 og 80 kVA. Metoden forudsætter, at de to impedanser har næsten samme vinkel.

### Hvilke fordele har D/Y-koblede transformere?

- Stjernen på sekundærsiden giver nulpunkt og dermed både 230 V og 400 V.
- Trekanten på primærsiden klarer usymmetrisk last uden stor forskydning af stjernepunktet, fordi en 1-faset last kun belaster én primærvikling.
- Strømme af 3. harmoniske kan løbe rundt i trekanten og kommer ikke ud i nettet på primærsiden.

## 6 · Transformer, Ik og koblingsciffer {#lm-ik style="scroll-margin-top:4.5rem"}

### Bestemme og måle koblingscifferet

1. Forbind A og a, og sæt lav spænding (100 V) på primærsiden.
2. Mål spændingerne mellem primær- og sekundærklemmerne: B–b, B–c, C–b og C–c, samt sekundærspændingen.
3. Tegn primærtrekanten i målestok.
4. Slå cirkler fra B og C med de målte spændinger som radius. Skæringerne giver b og c.
5. Aflæs vinklen mellem primær- og sekundærvektorerne, og del med 30°.

Eksempel: 150° bagud giver ciffer 5.

### Vælge korrekt sammenkobling med en transformer med andet koblingsciffer

| Gruppe | Cifre | Kan parallelkobles med |
|---|---|---|
| I | 0, 4, 8 | Samme gruppe, ved at flytte faserne cyklisk på sekundærsiden |
| II | 2, 6, 10 | Samme gruppe, på samme måde |
| III | 1, 5 | Samme gruppe, og gruppe IV ved at bytte to faser på begge sider |
| IV | 7, 11 | Samme gruppe, og gruppe III på samme måde |

Gruppe I og II kan ikke kobles med III og IV. Omsætningsforhold og e_k skal også passe.

### Vise sammenkobling af to transformere med forskellige koblingscifre

Eksempel med Dyn5 og Dyn11:

1. Byt to faser på primærsiden af den ene og de tilsvarende to på sekundærsiden.
2. Forbind stjernepunkterne, og sæt spænding på begge primærsider.
3. Mål mellem de sekundærklemmer, der skal samles. Alle tre skal vise **0 V**.
4. Viser de en spænding, er koblingen forkert, og så må der ikke samles.
5. Gør anlægget spændingsløst, før du ændrer noget eller laver den endelige forbindelse.

### Bestemme Ik ved 1-, 2- og 3-faset kortslutning

- 3-faset: I_k3 = I_N · 100 / e_k
- 2-faset: I_k2 = (√3 / 2) · I_k3 ≈ 0,87 · I_k3
- 1-faset på klemmerne af en Dyn: I_k1 ≈ I_k3

### Forklare kortslutningerne ud fra modellen med 3 enfasede i stjerne

Hver fase er en spændingskilde U_f i serie med Z.

- **3-faset:** hver fase driver sin egen kortslutning, I_k3 = U_f / Z.
- **2-faset:** netspændingen driver strømmen gennem to impedanser, I_k2 = √3 · U_f / (2 · Z), altså 0,87 · I_k3. Den tredje fase er strømløs.
- **1-faset:** kun én fase og nullen er med, I_k1 = U_f / Z, det samme som I_k3, når nullens impedans er lille.

På primærsiden går strømmen kun i de faser, der også er kortsluttet på sekundærsiden.

### Forklare kortslutningerne ud fra D/Y-koblingen

Hver sekundærfase hører til én primærvikling, som ligger mellem to linjer. Strømmen fordeles derfor anderledes på primærsiden, hvor I_k3' er den 3-fasede strøm henført til primærsiden:

| Fejl på sekundærsiden | Primære linjestrømme |
|---|---|
| 3-faset | I_k3' i alle tre |
| 2-faset | I_k3' i én linje og det halve i de to andre |
| 1-faset | I_k3' / √3 i to linjer og 0 i den tredje |

## 7 · Generator, synkronisering og paralleldrift {#lm-parallel style="scroll-margin-top:4.5rem"}

### Krav før indkobling

1. Samme fasefølge.
2. Samme spænding (generatoren gerne 5–10 V over nettet).
3. Samme frekvens (generatoren lidt hurtigere).
4. Samme fasevinkel (synkronoskopet ved kl. 12).

### Hvorfor bruges voltmeter, frekvensmeter, synkronoskop og fasefølgeviser?

| Instrument | Kontrollerer | Fejl giver |
|---|---|---|
| Voltmeter | Samme spænding | Reaktiv udligningsstrøm |
| Frekvensmeter | Samme frekvens | Effektpendling |
| Synkronoskop | Fasevinkel, og om generatoren er for hurtig eller langsom | Strøm- og momentstød |
| Fasefølgeviser | Samme omdrejningsretning på drejefeltet | Kortslutningslignende strøm |

### Gennemføre synkronisering

1. Kør generatoren op på ca. 1.500 o/min.
2. Magnetisér til 400 V, og læg 5–10 V til.
3. Kontrollér fasefølgen.
4. Justér hastigheden, til synkronoskopet drejer langsomt med uret.
5. Kobl ind lige før kl. 12.
6. Giv straks lidt mere drivmoment, så generatoren ikke går i motordrift.

### Fordele P- og Q-effekt

- **P** styres med drivmaskinen (governor eller moment). Mere moment giver større lastvinkel: P = 3 · E · U_f · sin δ / X_s.
- **Q** styres med magnetiseringen. Mere magnetisering giver mere leveret Q.

Skal lasten flyttes mellem to generatorer i ø-drift, skrues den ene op og den anden tilsvarende ned, så frekvens og spænding holdes.

### Aflaste og frakoble generatoren fra nettet

1. Sænk drivmomentet, til P er nær 0 (100–150 W i labbet).
2. Justér magnetiseringen, til Q er nær 0, så strømmen er mindst mulig.
3. Åbn generatorafbryderen.
4. Tag magnetiseringen af, og stop drivmaskinen.

P må ikke blive negativ, for så er generatoren i motordrift, og bakeffektrelæet udløser.

### Formålet med AVR

AVR'en (automatisk spændingsregulator) måler klemspændingen og styrer magnetiseringen, så spændingen holdes konstant, når lasten ændrer sig. I paralleldrift er den med til at fordele Q.

### Redegøre for spændingsstatik

S_u = (U_tomgang − U_fuldlast) / U_N · 100 %

Spændingen falder lidt, når generatoren leverer mere Q. Det gør, at parallelle generatorer deler den reaktive last stabilt i stedet for at arbejde mod hinanden.

### Redegøre for frekvensstatik

S_f = (f_tomgang − f_fuldlast) / f_N · 100 %

Frekvensen falder lidt med stigende P, typisk 3–5 % fra tomgang til fuld last. Generatorer med samme statik deler lasten i forhold til deres mærkeeffekt. Den med lavest statik tager mest af en laststigning.

### Redegøre for isokron drift

Isokron drift er statik 0 %: frekvensen er den samme ved al last. Det passer til en generator alene. To isokrone generatorer i parallel vil "slås" om lasten, medmindre regulatorerne er forbundet med lastdeling. Man kan også køre én isokront og resten med statik. Så tager den isokrone alle lastændringer.

## 8 · Frekvensomformer med reluktansmotor {#lm-fo style="scroll-margin-top:4.5rem"}

### Frekvensomformerens opbygning i 3 elementer

1. **Ensretter:** laver netspændingen om til pulserende DC, typisk med en 6-puls diodebro.
2. **Mellemkreds:** kondensatorer og eventuelt en spole udglatter. Spændingen er U_DC ≈ √2 · U_L, ca. 565 V på 400 V net.
3. **Vekselretter:** seks IGBT'er laver med PWM en ny 3-faset spænding med variabel frekvens og størrelse.

### Det ikke-lineære strømoptag og sammenhængen med lasten

Dioderne leder kun, når netspændingen er højere end kondensatorens spænding. Strømmen kommer derfor i korte pulser omkring toppene. Ved stigende last bliver pulserne længere, og grundtonen vokser mere end de harmoniske. **THDi i procent falder** derfor med lasten, mens de harmoniske strømme i ampere stiger.

### Måle og analysere THDu og THDi med beregning

THD_i = √(Σ I_h²) / I_1 · 100 %

THD_u = √(Σ U_h²) / U_1 · 100 %

Mål før omformeren. Notér grundtonen og de ulige harmoniske. En 6-puls ensretter giver h = 6k ± 1, altså 5, 7, 11, 13.

Eksempel: I_1 = 2,0 A, I_5 = 1,2 A og I_7 = 0,9 A giver √(1,2² + 0,9²) = 1,5 A og THDi = 75 %. I_RMS = √(2,0² + 1,5²) = 2,5 A.

THDu opstår, når de harmoniske strømme løber gennem nettets impedans, og er størst i et svagt net.

### Måle og beregne optagen effekt

Mål P med THD-meteret før omformeren. Kontrollér med grundtonen:

P = √3 · U · I_1 · cos φ_1

Bruges I_RMS i stedet for I_1, skal der ganges med PF og ikke cos φ_1.

### Beregne virkningsgraden

- Frekvensomformer: η_FO = P_{ud,FO} / P_{ind,FO}
- Motor: η_motor = M · ω / P_{ud,FO}, hvor ω = 2π · n / 60
- Samlet: η_samlet = η_FO · η_motor

### Forskellen på cos φ og PF

**cos φ** gælder kun vinklen mellem grundtonerne af spænding og strøm. **PF = P / S** har alle harmoniske med. De er ens ved rene sinuskurver. En frekvensomformer kan have cos φ tæt på 1 og en PF på fx 0,7:

PF = cos φ_1 · I_1 / I_RMS

### Reluktansmotorens princip

Reluktans er magnetisk modstand. Rotoren er formet, så feltet har lettere ved at gå igennem den ene vej end den anden. Den drejer sig derfor, til den magnetiske modstand er mindst, og følger på den måde statorens felt.

### SynRM-motorens princip og egenskaber

Statoren er en almindelig 3-faset vikling med drejefelt. Rotoren er lamineret jern med luftspalter, uden vikling og magneter. **d-aksen** har lav reluktans og **q-aksen** høj. Rotoren følger drejefeltet synkront: n = 60 · f / p, uden slip. Momentet vokser med lastvinklen og med forskellen mellem L_d og L_q.

### SynRM-motorens fordele og ulemper

| Fordele | Ulemper |
|---|---|
| Næsten ingen rotortab, så høj virkningsgrad | Lavere effektfaktor, så større strøm fra omformeren |
| Køligere rotor og lejer | Kræver frekvensomformer |
| Ingen magneter og en enkel, robust rotor | Kan normalt ikke starte direkte på nettet |
| Præcis hastighed uden slip | Kan have mere momentrippel og støj |

## Eksempler på eksamensspørgsmål {#lm-spm style="scroll-margin-top:4.5rem"}

Spørgsmålene er dem, der står i dokumentet. Er svaret givet i et læringsmål ovenfor, er det kun kort her.

### Transformer: Hvordan bestemmes koblingscifferet, og hvordan parallelkobles med en anden transformer?

Se cirkelslagsmetoden og gruppetabellen under [Ik og koblingsciffer](#lm-ik). Husk at vise 0 V mellem klemmerne, før de samles.

### Transformer: Hvorfor forbindes sekundær- og primærviklingen før målingen?

De to sider er galvanisk adskilt og har ikke noget fælles punkt. Uden en forbindelse er spændingen mellem fx B og b ikke defineret, og voltmeteret viser noget tilfældigt. Når A og a forbindes, får de to trekanter et fælles punkt og kan tegnes i samme diagram.

### Transformer: Hvad er fordelen ved en D/Y-koblet transformer?

Nulpunkt på sekundærsiden, god til usymmetrisk last, og trekanten fanger 3. harmoniske.

### Transformer: Hvad skyldes inrush?

Fluxen er integralet af spændingen. Kobles der ind i spændingens nulgennemgang, kan fluxen nå næsten 2 · Φ_max plus remanensen. Kernen går i mætning, og magnetiseringsstrømmen bliver i de første perioder mange gange mærkestrømmen. Indkobling ved spændingsmaksimum giver mindst inrush.

### Transformer: Hvad sker der, hvis jernet går i mætning?

Fluxen kan næsten ikke stige mere, så X_h falder kraftigt. Magnetiseringsstrømmen bliver stor og spids med mange harmoniske, især den 3. Tab, varme og støj stiger, og sekundærspændingen bliver forvrænget.

### Transformer: Hvilke tab bestemmes ved tomgangsforsøget?

Jerntabene: hysteresetab og hvirvelstrømstab. Kobbertabet er ubetydeligt, fordi strømmen er lille.

### Transformer: Hvilken fejl begås med den tilnærmede spændingsfaldsformel?

Formlen tager kun den del af spændingsfaldet med, der ligger i samme retning som U_2. Den vinkelrette del ses der bort fra:

δU = I · (X · cos φ − R · sin φ)

Den præcise værdi er U_1 = √((U_2 + ΔU)² + δU²), så fejlen er ca. δU² / (2 · U_1). Er δU 5 % af spændingen, bliver fejlen kun ca. 0,13 % af spændingen.

### Transformer: Hvad er forudsætningen for at bruge den tilnærmede metode?

At vinklen mellem U_1 og U_2 er lille, altså at spændingsfaldet er lille i forhold til spændingen. Så er forskellen i talværdi næsten lig med projektionen på U_2.

> **Tjek bogen**
> Spørgsmålet henviser til Bog 3, side 64 øverst. Svaret er den almindelige begrundelse, så sammenlign med bogens formulering.

### Transformer: Hvad er ksi (ξ) for en strømtransformer?

> **Usikkert svar**
> ξ står ikke i noterne til EL2. Den er sandsynligvis bogens tegn for strømtransformerens omsætningsforhold, I_1 / I_2 = N_2 / N_1, så 100/5 A giver 20. Slå tegnet op i Bog 3 under måletransformere, før du bruger svaret.

### Generator: Hvordan indkobles et generatorsæt parallelt med elnettet, og hvilket udstyr skal bruges?

Opfyld de fire krav, og kobl ind lige før kl. 12. Udstyret er voltmetre, frekvensmetre, synkronoskop (eller synkroniseringslamper), fasefølgeviser, generatorafbryder, regulering af hastighed og magnetisering samt beskyttelse, blandt andet bakeffektrelæ. Se [Paralleldrift](#lm-parallel).

### Generator: Hvordan fordeles P og Q, og hvad gør magnetiseringen?

P følger drivmomentet, Q følger magnetiseringen. Ændres magnetiseringen i paralleldrift med nettet, er P uændret, mens Q, strømmen og cos φ ændrer sig. Overmagnetiseret leverer generatoren Q. Undermagnetiseret optager den Q.

### Generator: Vis med strøm- og spændingsdiagram, hvordan P og Q fordeles

Tegn U_f lodret som reference på y-aksen (fast, bestemt af nettet), og E = U + jX_s · I.

- **Mere P:** E drejer længere frem (større δ). Den vandrette del, E · sin δ, vokser, og den aktive del af strømmen, I · cos φ, bliver større.
- **Mere Q:** E bliver længere, men E · sin δ er uændret. Spidsen af E flytter sig lodret, og kun den reaktive del af strømmen, I · sin φ, ændres.

### Generator: Hvad betyder AVR?

Automatic Voltage Regulator, automatisk spændingsregulator. Den holder spændingen konstant ved at styre magnetiseringen.

### Generator: Beregn frekvensen efter aflastning med statik på 6 %

Driften er P = 0,75 · P_N ved f = f_N = 60 Hz.

f_ny = f + (S_f · f_N · (P_før − P_efter)) / (100 · P_N)

- Fuld aflastning til 0: f = 60 + 0,06 · 60 · 0,75 = 62,7 Hz
- Aflastning til 0,25 · P_N: f = 60 + 0,06 · 60 · 0,50 = 61,8 Hz

> **Trykfejl i opgaven**
> I dokumentet står der, at generatoren aflastes fra 0,75 · P_N til 0,75 · P_N. Det er ingen ændring, så et af tallene må være forkert. Brug metoden med det tal, du får til prøven.

### Generator: Hvordan frakobles generatorsættet fra elnettet?

Aflast P til nær 0 og Q til nær 0, åbn generatorafbryderen, tag magnetiseringen af, og stop drivmaskinen.

### Generator: Hvilke tab optræder i en generator?

- Kobbertab i statoren: P_Cu = 3 · I² · R
- Kobbertab i magnetiseringsviklingen: P_m = U_m · I_m
- Jerntab: hysterese og hvirvelstrømme
- Mekaniske tab: lejer og ventilation
- Tillægstab: spredningsfelter og harmoniske

### Generator: Hvad menes med spændingsstatik?

At spændingen falder lidt med stigende reaktiv last, så generatorerne kan dele Q stabilt. Se [Paralleldrift](#lm-parallel).

### Generator: Vis og forklar ækvivalentdiagrammet

Pr. fase: E i serie med R og X_s ud til klemmerne med spændingen U. X_s = X_σ + X_a, og R er normalt så lille, at den kan udelades.

### Asynkronmotor: Mål de nødvendige data, og beregn virkningsgrad og cos φ

1. Mål U, I, P_1 (wattmeter), M og n.
2. P_1 = 3 · W med 1 wattmeter, eller P_1 = W1 + W2 med to.
3. P_2 = M · 2π · n / 60
4. η = P_2 / P_1
5. cos φ = P_1 / (√3 · U · I)

Med to wattmetre kan vinklen også findes af tan φ = √3 · (W_b − W_a) / (W_a + W_b).

### Asynkronmotor: Mål med tang om én, to og tre faseledere, og forklar visningen

- Én leder: linjestrømmen I.
- To ledere: også I, fordi summen af to strømme med 120° imellem er lige så stor som den tredje.
- Tre ledere: 0, fordi summen af strømmene i et 3-ledernet er nul.

### Asynkronmotor: Hvorfor giver 1-wattmeteret negativt udslag?

Et wattmeter viser U · I · cos(vinklen mellem dem). Visningen bliver negativ, når vinklen er over 90°. Med spænding og strøm fra samme fase kan det kun ske, hvis strømspolen (tangen) eller spændingsspolen er vendt, eller hvis motoren arbejder som generator. Er spændingsspolen sat på en forkert fase, er vinklen også forkert. Vend den spole, der sidder forkert, i spændingsløs tilstand.

### Asynkronmotor: Hvilken forudsætning ligger bag, at I_WL er konstant i motormodellen?

At motoren kører med **konstant spænding og frekvens**. Så er fluxen konstant, og dermed er den wattløse strøm til magnetiseringen, I_WL, den samme fra tomgang til fuld last. Man ser samtidig bort fra den ekstra reaktive strøm, som spredningsreaktanserne giver, når lasten stiger.

### Asynkronmotor: Hvad er konsekvensen af en tung start?

Startstrømmen er 4–8 · I_N, indtil motoren nærmer sig fuld hastighed. En let start varer kort tid, men en tung start kan vare mange sekunder. Varmen følger I² · t, så viklinger og rotor bliver varme, motorværnet kan udløse, og spændingen på nettet falder. Falder spændingen, falder momentet med U², og starten bliver endnu længere. Løsninger: motorværn til tung start, frekvensomformer eller slæberingsmotor.

**Skitsen:** strømmen på y-aksen og tiden på x-aksen. Kurven ligger næsten vandret på startstrømmen og falder først til driftsstrømmen, når motoren er forbi kipmomentet.

### Asynkronmotor: Vis og forklar Sankey-diagrammet

P_1, minus P_Cu1 og P_Fe, giver P_δ. Minus P_Cu2 giver P_mek. Minus P_frik giver P_2. Se [Asynkronmotor](#lm-asynkron).

### Asynkronmotor: Hvad fastlægges med wattmeter W3?

Med W1 og W2 i Aron-kobling måles hele effekten P. Et tredje wattmeter med strøm- og spændingsspole på samme fase og nul måler effekten i den ene fase. Ved symmetrisk last skal 3 · W3 være lig med W1 + W2, så W3 kontrollerer målingen og symmetrien.

> **Se på opstillingen**
> Sidder W3's strømspole i én fase og spændingsspolen mellem de to andre faser, viser det i stedet den reaktive effekt: Q = √3 · W3. Aflæs koblingen, før du svarer.

### Asynkronmotor: Bestem viklingsmodstanden med åbent klemdæksel

Gør motoren spændingsløs, fjern laskerne, og mål U1–U2, V1–V2 og W1–W2 direkte. De tre værdier skal være næsten ens. Sidder laskerne i, bruges R_fase = R_mål / 2 i stjerne og R_fase = 3 / 2 · R_mål i trekant.

### Asynkronmotor: Fordele og ulemper ved Y/D-start

| Fordele | Ulemper |
|---|---|
| Startstrømmen fra nettet er kun 1/3 | Startmomentet er også kun 1/3 |
| Billig og enkel | Strøm- og momentstød ved omkobling |
| Mindre spændingsfald på nettet | Kræver 6 klemmer og en motor, der er Δ-koblet ved netspændingen |

### Asynkronmotor: Vis tilslutning af et kondensatorbatteri i Y-kobling

Forbind den ene side af de tre kondensatorer i et stjernepunkt og den anden side til L1, L2 og L3, parallelt med motoren. Hver kondensator får 230 V. Stjernepunktet behøver ikke nul, fordi batteriet er symmetrisk. Husk afladning, før klemmerne berøres.

### Asynkronmotor: Skitsér og forklar ækvivalentdiagrammet

Pr. fase: R_1 og X_1 i serie (statoren), derefter tværgrenen R_Fe parallelt med X_h (jerntab og magnetisering), og til sidst rotoren henført til statorsiden, X_2' i serie med R_2' / s.

R_2' / s = R_2' + R_2' · (1 − s) / s

Det første led er rotorens kobbertab, det andet er den mekaniske effekt.


## Emne: Trefaset belastning
Side: noter/el2/trefaset.html
Stjerne og trekant, effekt i 3-fasede systemer, usymmetrisk last med og uden nul, Kirchhoff med tangamperemeter og de tre wattmetermetoder.

### Noter

> **Kilder**
> UV 1–4 · FL1 5.5 · UV8 5.4 · Bog 2 kap. 6.5–6.10 og 7.5 · Lab 1

I et 3 × 400/230 V net er netspændingen √3 gange større end fasespændingen, og ved symmetri summerer de tre fasestrømme til nul. Når lasten er usymmetrisk, skal nullen enten føre differensstrømmen, eller stjernepunktet flytter sig.

## Stjerne (Y) og trekant (Δ)

| | Stjerne (Y) | Trekant (Δ) |
|---|---|---|
| Spænding over hver impedans | U_f = U_L / √3 (230 V) | U_L (400 V) |
| Linjestrøm | I_L = I_f | I_L = √3 · I_f |
| Samme impedans Z i hver gren | P_Y | P_Δ = 3 · P_Y |
| Ækvivalent impedans | Z_Y = Z_Δ / 3 | Z_Δ = 3 · Z_Y |

- Samme effekt i begge koblinger kræver R_Δ = 3 · R_Y. Det gælder også X og L. I Lab 1, aktivitet 2 betyder det: skal en Y-koblet spole optage samme Q i Δ, skal L være 3 gange større.
- **Mærkeplade:** "400 V Δ / 690 V Y" kobles i Δ på et 400 V-net. "230 V Δ / 400 V Y" kobles i Y. Forkert kobling giver √3 for høj viklingsspænding.

## Effekt i 3-fasede systemer

Formlerne bruger altid netværdier (U_L og I_L), uanset om lasten er Y eller Δ.

```
S = √3 · U_L · I_L      P = √3 · U_L · I_L · cos φ      Q = √3 · U_L · I_L · sin φ
S² = P² + Q²            S = 3 · U_f · I_f*  (kompleks)
```

- Strømme lægges sammen vektorielt, aldrig aritmetisk. Resistiv og induktiv last i parallel: I = √(I_w² + I_b²).
- Reaktiv effekt for en spole: Q = U² / X_L, og X_L = 2πfL, så L = X_L / (2πf).

### Gennemregnet eksempel (Lab 1, aktivitet 1 og 2)

Symmetrisk Δ med 320 Ω pr. gren på 400 V, og derefter en symmetrisk Y-koblet spole med X_L = 100 Ω i parallel. Regn I_L, P, Q, L og den samlede linjestrøm, før du åbner.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| I_f (Δ) | 400 / 320 | 1,25 A |
| I_L (Δ) = I_w | √3 · 1,25 | 2,17 A |
| P | 3 · 400² / 320 = 3 · 500 | 1.500 W |
| I_L (Y-spole) = I_b | 230 / 100 | 2,30 A |
| Q | 3 · 230² / 100 | 1.587 var |
| L | 100 / (2π · 50) | 0,318 H |
| Samlet I_L | √(2,17² + 2,30²) | 3,16 A |

Skulle spolen yde samme Q i Δ, skal X_L være 300 Ω, altså L = 0,955 H.
</details>

## Usymmetrisk belastning

**Med nul (4-leder):** hver fase får sine 230 V uanset lasten. Nulstrømmen er vektorsummen af fasestrømmene: I_N = I_1 + I_2 + I_3 (komplekst). Med ikke-lineære laster (LED, PC, omformere) kan nulstrømmen blive større end fasestrømmen, fordi 3. harmoniske lægges sammen i nullen.

**Uden nul (3-leder):** stjernepunktet forskydes mod den fase, der har mindst impedans. Fasen med størst impedans får højest spænding. Forskydningen findes med Millmans sætning, eller ved at omregne lasten fra Y til Δ, så den regnes som trekant på 400 V.

<details markdown="1"><summary>Forudsig først: R1 = 200, R2 = 160 og R3 = 320 Ω. Hvilken fase får højest spænding, når nullen fjernes?</summary>

R3, fordi den har størst modstand. Stjernepunktet trækkes mod R2 (mindst modstand), så R2 får lavest spænding. Prøv det i modellen herunder.
</details>

<div class="m" data-m="stjerne"></div>

Med 200/160/320 Ω og nul er I_N ≈ 0,63 A og P ≈ 760 W. Uden nul forskydes stjernepunktet ca. 44 V, faserne får 229 / 197 / 271 V, og P falder til ca. 733 W.

> **Hvorfor falder P uden nul?**
> Spændingen flyttes væk fra de små modstande, som tog mest effekt, og over på den store.

Afbrudt nul i en landinstallation giver det samme fænomen. Apparater på den let belastede fase kan få op mod 400 V.

## Kirchhoffs 1. lov med tangamperemeter

- **3-leder:** tang om L1+L2+L3 viser altid 0. Tang om to ledere viser strømmen i den tredje (den, der mangler).
- **4-leder:** L1+L2+L3 viser nulstrømmen. L1+L2+L3+N viser 0.

## Wattmetermetoder

| Metode | Net | Belastning | Samlet effekt |
|---|---|---|---|
| 1-wattmeter | Adgang til N (eller kunstigt nulpunkt) | Kun symmetrisk | P = 3 · W |
| 3-wattmeter | 4-leder | Vilkårlig | P = W1 + W2 + W3 |
| 2-wattmeter (Aron) | 3-leder uden nul | Vilkårlig | P = W1 + W2 (med fortegn) |

Aron-koblingen har strømspoler i to faser og spændingsspoler mod den tredje. Den virker, fordi I1 + I2 + I3 = 0. Wattmeterets visning er generelt U_spændingsspole · I_strømspole · cos(vinklen mellem netop de to vektorer).

<details markdown="1"><summary>Forudsig først: ved hvilken cos φ viser det ene wattmeter 0?</summary>

Ved cos φ = 0,5 (φ = 60°), fordi cos(30° + 60°) = cos 90° = 0. Under 0,5 bliver visningen negativ, og det er ikke en fejl.
</details>

<div class="m" data-m="aron"></div>

> **Typiske fejl i Lab 1**
> Strømme lagt sammen som tal i stedet for vektorer · √3 på den forkerte side i Δ · 1-wattmetermetoden brugt på usymmetrisk last · 230 V pr. fase brugt i aktivitet 4, hvor nullen er fjernet.

## Lab 1 kort

| Aktivitet | Opstilling | Målemetode | Pointe |
|---|---|---|---|
| 1 | Symmetrisk Δ, resistiv (320 Ω pr. gren) | 1-wattmeter | KCL med tang, P = 3 · W |
| 2 | + symmetrisk Y induktiv (X_L = 100 Ω) i parallel | 1-wattmeter | Vektoriel sum af strømme, beregn L |
| 3 | Usymmetrisk Y med nul (fx 200/160/320 Ω) | 3-wattmeter | Nulstrøm, KCL |
| 4 | Samme, nul fjernet | 2-wattmeter (Aron) | Stjernepunktsforskydning, lavere samlet P |

> **Mere til labøvelse 1**
> [Labnoterne](../../modeller/el2/lab1-noter.html?vis=noter) har hele forberedelsen og måleskemaet, [simulatoren](../../modeller/el2/lab1.html?vis=sim) lader dig øve opstillingen, og [Test dig selv](../../modeller/el2/lab1-noter.html?vis=test) har flere regneopgaver med trin-for-trin løsning.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvorfor bruger effektformlen √3 · U_L · I_L både for Y og Δ?
2. Hvad viser en tang om L1+L2+L3 i et 4-ledernet?
3. Hvorfor kan nulstrømmen blive større end fasestrømmen?
4. Tegn vektordiagrammet for U1, U2, U3 og stjernepunktet N' uden nul.

<details markdown="1"><summary>Svar</summary>

1. I Y er I_L = I_f og U_f = U_L/√3. I Δ er U_f = U_L og I_f = I_L/√3. I begge tilfælde bliver 3 · U_f · I_f = √3 · U_L · I_L.
2. Nulstrømmen (vektorsummen af fasestrømmene).
3. Ved ikke-lineære 1-fasede laster er 3. harmoniske i fase i alle tre faser, så de lægges sammen i nullen i stedet for at udligne hinanden.
4. Spændingstrekanten ligger fast. N' trækkes mod hjørnet for fasen med mindst impedans, og pilene fra N' til hjørnerne er fasespændingerne over lasten.
</details>
</div>

### Formler

### Stjerne og trekant

| Formel | Bemærkning |
|---|---|
| U_L = √3 · U_f | Stjerne, hvor I_L = I_f |
| I_L = √3 · I_f | Trekant, hvor U_L = U_f |
| Z_Δ = 3 · Z_Y | Samme effekt |
| P_Δ = 3 · P_Y | Samme modstande koblet om fra Y til Δ |

### Effekt

| Formel | Bemærkning |
|---|---|
| S = √3 · U_L · I_L | Altid netværdier |
| P = √3 · U_L · I_L · cos φ | Både Y og Δ |
| Q = √3 · U_L · I_L · sin φ | |
| S² = P² + Q² | Uden harmoniske |
| I = √(I_w² + I_b²) | Resistiv og reaktiv strøm lægges vektorielt sammen |

### Reaktans

| Formel | Bemærkning |
|---|---|
| X_L = 2πfL | Spole |
| X_C = 1 / (2πfC) | Kondensator |
| Q = U² / X | U er spændingen over reaktansen |
| L = X_L / (2πf) | |

### Usymmetrisk last

| Formel | Bemærkning |
|---|---|
| I_f = U_f / Z_f | Hver fase regnes for sig, når nullen er med |
| I_N = I_1 + I_2 + I_3 | Nulstrøm, regnes komplekst |
| U_N'N = (U_1·Y_1 + U_2·Y_2 + U_3·Y_3) / (Y_1 + Y_2 + Y_3) | Forskudt stjernepunkt uden nul (Millman), Y = 1 / Z |
| U_{1N'} = U_1 − U_N'N | Spændingen over lasten i fase 1 uden nul |
| R_12 = (R_1·R_2 + R_2·R_3 + R_3·R_1) / R_3 | Omregning fra Y til Δ |

### Wattmetre

| Formel | Bemærkning |
|---|---|
| P = 3 · W | 1 wattmeter, kun symmetrisk last |
| P = W1 + W2 + W3 | 3 wattmetre, 4-leder, al last |
| P = W1 + W2 | Aron, 3-leder, al last. Læg sammen med fortegn |
| W_a = U_L · I_L · cos(30° + φ) | Aron, symmetrisk last. Negativ når cos φ er under 0,5 |
| W_b = U_L · I_L · cos(30° − φ) | Aron, symmetrisk last |
| Q = √3 · (W_b − W_a) | Aron, kun symmetrisk last |


## Emne: Guide til eksamen: Trefaset belastning
Side: noter/el2/trefaset-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, samt de spørgsmål du kan forvente, og hvad du skal vise ved bordet i laboratoriet.

### Noter

> **Sådan foregår eksamen**
> Individuel mundtlig fremlæggelse på baggrund af en praktisk prøve i stærkstrømslaboratoriet. Du må have lærebøger og UV-materialer fra CN, papir, blyant, passer og lommeregner med. **Egne noter og rapporter må ikke medbringes**, så alt herunder skal sidde i hovedet.

Hvis du kun når én ting: kunne tegne vektordiagrammet for et 3-faset net, forklare forskellen på Y og Δ med tal, og forklare hvorfor stjernepunktet flytter sig, når nullen forsvinder. Det binder hele emnet sammen.

## 1 · De vigtigste formler

Kan du disse ti udenad, kan du regne alt i emnet.

| # | Formel | Hvornår |
|---|---|---|
| 1 | U_L = √3 · U_f | Stjerne: 400 V = √3 · 230 V |
| 2 | I_L = √3 · I_f | Trekant: linjestrømmen er √3 gange grenstrømmen |
| 3 | P = √3 · U_L · I_L · cos φ | Altid netværdier, både Y og Δ |
| 4 | Q = √3 · U_L · I_L · sin φ og S² = P² + Q² | Reaktiv og tilsyneladende effekt |
| 5 | P_Δ = 3 · P_Y og Z_Δ = 3 · Z_Y | Samme modstande: Δ giver 3 gange effekten |
| 6 | I = √(I_w² + I_b²) | Resistiv og induktiv strøm lægges vektorielt sammen |
| 7 | X_L = 2πfL, Q = U² / X_L | Spolen i Lab 1, aktivitet 2 |
| 8 | I_N = I_1 + I_2 + I_3 (komplekst) | Nulstrøm ved usymmetrisk last med nul |
| 9 | U_N'N = Σ(U_i · Y_i) / Σ Y_i | Millman: stjernepunktsforskydning uden nul |
| 10 | P = W1 + W2, Q = √3 · (W_b − W_a) | Aron. Q-formlen kun ved symmetrisk last |

> **Den ene formel, der fanger flest**
> P = √3 · U_L · I_L · cos φ bruger netspænding og linjestrøm. Sætter du 230 V og grenstrøm ind, mangler du en faktor √3. Bruger du fasestørrelser, hedder det P = 3 · U_f · I_f · cos φ.

## 2 · Det du skal kunne forklare

Til en mundtlig eksamen skal du kunne sige pointen i én sætning og så forklare hvorfor. Øv dig i at sige dem højt.

### Stjerne og trekant

**Pointe:** i stjerne ligger 230 V over hver last, i trekant ligger 400 V. Derfor giver samme modstand 3 gange så meget effekt i trekant.

**Hvorfor:** effekten følger U². (400 / 230)² = (√3)² = 3. Strømmen i ledningen stiger også 3 gange: √3 fordi grenstrømmen er √3 større, og √3 fordi to grene mødes i hver linje.

**Tal du kan nævne:** 320 Ω pr. gren i Δ på 400 V giver 1,25 A i grenen, 2,17 A i linjen og 1.500 W i alt. De samme modstande i Y giver 500 W.

**Mærkepladen:** "400 V Δ / 690 V Y" kobles i Δ på 400 V. "230 V Δ / 400 V Y" kobles i Y. Forkert kobling giver √3 for høj viklingsspænding.

### Symmetrisk last og nul

**Pointe:** ved symmetrisk last er summen af de tre strømme nul, så nullen fører ingen strøm.

**Hvorfor:** tre lige store strømme forskudt 120° danner en lukket trekant, når man lægger dem sammen som vektorer.

### Usymmetrisk last med nul

**Pointe:** nullen holder hver fase på 230 V og fører differensstrømmen.

**Hvorfor:** nullen forbinder lastens stjernepunkt fast til forsyningens. Med 200/160/320 Ω bliver strømmene 1,15 / 1,44 / 0,72 A, og nulstrømmen ca. 0,63 A. Den er ikke 1,44 − 0,72, fordi strømmene står 120° fra hinanden.

**Ekstra point:** ved ikke-lineære laster (LED, PC, frekvensomformere) kan nulstrømmen blive større end fasestrømmen, fordi 3. harmoniske er i fase i alle tre faser og lægges sammen i nullen.

### Usymmetrisk last uden nul

**Pointe:** stjernepunktet forskydes mod fasen med mindst impedans, og fasen med størst impedans får højest spænding.

**Hvorfor:** uden nul skal de tre strømme summere til nul. Det kan de kun, hvis spændingerne over lasterne ændrer sig, så den lille modstand får mindre spænding og den store mere. Med 200/160/320 Ω flytter stjernepunktet ca. 44 V, og faserne får 229 / 197 / 271 V.

**Hvorfor falder P?** Spændingen flyttes væk fra de små modstande, som tog mest effekt, og over på den store. P falder fra ca. 760 W til ca. 733 W.

**Praksis:** en afbrudt nul i en landinstallation giver samme fænomen. Apparater på den let belastede fase kan få op mod 400 V og brænde af.

### Kirchhoff med tangamperemeter

**Pointe:** tangen måler summen af de strømme, der går gennem den.

- 3-leder: tang om L1+L2+L3 viser 0. Om to ledere viser den strømmen i den tredje.
- 4-leder: L1+L2+L3 viser nulstrømmen. L1+L2+L3+N viser 0.

### Wattmetermetoderne

**Pointe:** metoden vælges efter nettet og lasten.

| Metode | Kræver | Må bruges ved |
|---|---|---|
| 1 wattmeter, P = 3 · W | Adgang til N | Kun symmetrisk last |
| 3 wattmetre | 4-leder | Al last |
| 2 wattmetre (Aron) | 3-leder | Al last |

**Hvorfor virker Aron?** I et 3-ledernet er I1 + I2 + I3 = 0, så den tredje strøm er givet af de to andre. To wattmetre er nok.

**Det negative wattmeter:** ved cos φ under 0,5 viser det ene wattmeter negativt, fordi cos(30° + φ) bliver negativ. Det er ikke en fejl. Visningerne lægges sammen med fortegn.

## 3 · Det du skal kunne tegne

Tegn dem på papir, til du kan gøre det uden at tænke.

1. **Stjerne- og trekantkobling** med U_f, U_L, I_f og I_L markeret.
2. **Vektordiagram for et symmetrisk net:** U1, U2 og U3 med 120° imellem, og netspændingerne som trekanten mellem spidserne.
3. **Strømmene ved usymmetrisk last med nul,** lagt sammen spids til hale, så I_N bliver den manglende side.
4. **Stjernepunktsforskydningen uden nul:** spændingstrekanten ligger fast, N' trækkes mod den mindste modstand, og pilene fra N' til hjørnerne er spændingerne over lasterne.
5. **Aron-koblingen:** strømspoler i L1 og L2, spændingsspoler mod L3.
6. **Resistiv og induktiv strøm i parallel:** I_w vandret, I_b 90° nedad, I som hypotenusen.

<details markdown="1"><summary>Tjek din tegning af stjernepunktsforskydningen</summary>

Med R1 = 200, R2 = 160 og R3 = 320 Ω ligger N' tættest på L2's hjørne (mindst modstand). Pilen fra N' til L3 er længst (271 V), pilen til L2 kortest (197 V).
</details>

## 4 · Spørgsmål du kan forvente

Svar højt, før du åbner.

<details markdown="1"><summary>Hvorfor er netspændingen √3 gange fasespændingen?</summary>

Netspændingen er forskellen mellem to fasespændinger, der står 120° fra hinanden. I vektordiagrammet danner de en ligebenet trekant med 120° i toppen, og grundlinjen bliver 2 · 230 · cos 30° = √3 · 230 = 400 V.
</details>

<details markdown="1"><summary>Hvorfor bruger effektformlen √3 både i stjerne og trekant?</summary>

I Y er I_f = I_L og U_f = U_L / √3. I Δ er U_f = U_L og I_f = I_L / √3. I begge tilfælde bliver 3 · U_f · I_f = √3 · U_L · I_L.
</details>

<details markdown="1"><summary>Hvad sker der, hvis nullen knækker i en bolig?</summary>

Lasten bliver en usymmetrisk stjerne uden nul. Stjernepunktet flytter sig mod den tungest belastede fase, og apparaterne på den let belastede fase kan få op mod 400 V. Apparater kan brænde af.
</details>

<details markdown="1"><summary>Hvorfor kan du ikke bruge 1-wattmetermetoden i aktivitet 3 og 4?</summary>

Lasten er usymmetrisk, så de tre faser trækker forskellig effekt. P = 3 · W forudsætter, at alle faser er ens. I aktivitet 4 er der heller ikke noget nulpunkt at koble spændingsspolen til.
</details>

<details markdown="1"><summary>Det ene wattmeter viser negativt. Har du koblet forkert?</summary>

Ikke nødvendigvis. Ved symmetrisk last viser W_a = U · I · cos(30° + φ), som bliver negativ, når cos φ er under 0,5. Vend ikke ledningerne, men læg visningerne sammen med fortegn.
</details>

<details markdown="1"><summary>Hvorfor er den samlede strøm ikke 2,17 + 2,30 A i aktivitet 2?</summary>

Den resistive strøm er i fase med spændingen, den induktive ligger 90° efter. De lægges sammen vektorielt: √(2,17² + 2,30²) = 3,16 A.
</details>

<details markdown="1"><summary>En Y-koblet spole skal kobles om til Δ og give samme Q. Hvad skal der ske med L?</summary>

L skal være 3 gange større. I Δ får spolen 400 V i stedet for 230 V, altså 3 gange så meget Q ved samme X. For at holde Q skal X (og dermed L) gøres 3 gange større.
</details>

<details markdown="1"><summary>Hvordan kan du med én tang kontrollere, at du har målt rigtigt?</summary>

Kirchhoff: i et 3-ledernet skal tangen om alle tre faser vise 0. Om to faser skal den vise strømmen i den tredje. I et 4-ledernet skal L1+L2+L3 vise det samme som tangen om N.
</details>

## 5 · Ved bordet i laboratoriet

Den praktiske prøve er en opstilling som i Lab 1. Det, censor kigger efter:

1. **Sikkerheden først.** PE på alt udstyr, kontinuitet med Contilight, visuel kontrol, og underviseren godkender, før du tænder. Alle ændringer i spændingsløs tilstand.
2. **Beregn før du måler.** Forventede strømme og effekt ud fra modstandene, så du ved, om målingen er rimelig, og så du ikke overbelaster noget.
3. **Vælg den rigtige målemetode** og sig hvorfor (se tabellen i afsnit 2).
4. **Tangens pil mod forbrugeren**, og brug Kirchhoff som kontrol af dine strømme.
5. **Forklar afvigelser.** Netspændingen er sjældent præcis 400 V, og modstandene er ikke præcis de mærkede værdier. Regn efter med den målte spænding.

| Aktivitet | Opstilling | Metode | Det skal du kunne sige |
|---|---|---|---|
| 1 | Symmetrisk Δ, 320 Ω pr. gren | 1 wattmeter | P = 3 · W, tang om tre faser viser 0 |
| 2 | + Y-spole, X_L = 100 Ω | 1 wattmeter | Strømmene lægges vektorielt sammen, L = 0,318 H |
| 3 | Usymmetrisk Y med nul | 3 wattmetre | Nullen fører differensstrømmen, hver fase har 230 V |
| 4 | Samme uden nul | Aron | Stjernepunktet flytter sig, P falder |

## 6 · Faldgruber censor spørger ind til

- Strømme lagt sammen som tal i stedet for vektorer.
- √3 på den forkerte side i Δ (det er strømmen, ikke spændingen, der ganges med √3).
- 1-wattmetermetoden brugt på usymmetrisk last.
- 230 V pr. fase brugt i aktivitet 4, hvor nullen er fjernet.
- Et negativt wattmeter "rettet" ved at vende ledningerne.
- Glemt at regne effekten ud fra den målte spænding i stedet for 400 V.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

Sig det højt uden at kigge, og tjek bagefter.

<details markdown="1"><summary>Vis huskekortet</summary>

Et 3 × 400/230 V net har tre fasespændinger med 120° imellem, og netspændingen er √3 gange fasespændingen. I stjerne får lasten 230 V, i trekant 400 V, så samme modstand giver 3 gange effekten i trekant. Effekten er √3 · U_L · I_L · cos φ i begge koblinger. Ved symmetrisk last summerer strømmene til nul. Ved usymmetrisk last fører nullen differensstrømmen, og uden nul flytter stjernepunktet sig mod den mindste impedans, så den største impedans får mest spænding. Effekten måles med 1 wattmeter ved symmetri, 3 wattmetre i et 4-ledernet og Aron med 2 wattmetre i et 3-ledernet.
</details>
</div>


## Emne: Synkrongenerator
Side: noter/el2/generator.html
Opbygning og magnetisering, f = p·n/60, ækvivalentskema og ankerreaktion, de tre karakteristikker, remanens, THDu og asynkrongeneratoren.

### Noter

> **Kilder**
> UV 5–8 · Bog 3 kap. 1, 4.1.1–4.1.6 og 4.5 · Lab 2

Synkrongeneratoren laver spænding ved, at et DC-magnetiseret polhjul drejer inde i en 3-faset statorvikling. **Frekvensen bestemmes af omdrejningstallet, spændingen af magnetiseringen**, og belastningens art afgør, om klemspændingen falder eller stiger.

## Opbygning

- **Stator (anker):** 3-faset vikling i noter. Her induceres spændingen.
- **Rotor (polhjul):** DC-magnetiseringsvikling. Fuldpolsrotor til turbogeneratorer (2–4 poler, høj hastighed) eller udprægede poler til dieselgeneratorer og vandkraft (mange poler).
- **Dæmpervikling:** kortslutningsstave i polskoene. Dæmper pendlinger og hjælper ved asymmetri.
- **Magnetisering på marinegeneratorer:** børsteløs. En lille vekselstrøms-magnetiseringsgenerator på samme aksel og roterende dioder. AVR'en styrer magnetiseringsgeneratorens statorfelt.

## Grundformler

```
f = p · n / 60          n_s = 60 · f / p          (p = antal polpar)
E = 4,44 · f · N · Φ · k_w
```

En 4-polet generator (p = 2) skal køre 1.500 o/min for at give 50 Hz. EMK'en er proportional med frekvensen (omdrejningerne) og fluxen (magnetiseringsstrømmen), indtil jernet mættes.

## Ækvivalentskema og ankerreaktion

Pr. fase: en konstant EMK E i serie med statormodstanden R og synkronreaktansen X_s = X_σ (spredning) + X_a (ankerreaktion).

```
E = U + I · (R + jX_s) ≈ U + jX_s · I
```

**Ankerreaktion** er statorstrømmens eget felt, som påvirker hovedfeltet:

| Last | Ankerfeltet i forhold til hovedfeltet | Klemspænding ved konstant I_m |
|---|---|---|
| Resistiv | Tværfelt, forskyder og svækker lidt | Falder svagt |
| Induktiv | Næsten modsat rettet, svækker kraftigt | Falder meget |
| Kapacitiv | Understøtter hovedfeltet | Stiger (begrænset af mætning) |

I vektordiagrammet tegnes U lodret som reference på y-aksen, I med vinklen φ (induktiv: bagud, til højre), og jX_s·I står vinkelret på I. E er summen. Vinklen mellem E og U er **lastvinklen δ** (polhjulsvinklen).

<details markdown="1"><summary>Forudsig først: skal E være større eller mindre end U ved induktiv last? Og ved kapacitiv?</summary>

Ved induktiv last peger jX_s·I næsten i samme retning som U, så E skal være langt større end U. Ved kapacitiv last peger den modsat, så E kan være mindre end U. Skru på φ i modellen.
</details>

<div class="m" data-m="generator"></div>

Med I = 1 pu, X_s = 1 pu og cos φ = 0,8 induktiv (φ = 37°) bliver E ≈ 1,79 pu og δ ≈ 27°. Magnetiseringen skal altså næsten fordobles i forhold til tomgang for at holde spændingen.

## Karakteristikker

- **Magnetiseringskarakteristik (tomgang):** E = f(I_m) ved nominel n. Starter i den remanente spænding, stiger lineært og knækker, når jernet mættes. Hysterese giver forskellig kurve op og ned.
- **Belastningskarakteristik (ydre karakteristik):** U = f(I) ved konstant I_m og n. Tre kurver: resistiv (svagt faldende), induktiv (stærkt faldende) og kapacitiv (stigende).
- **Reguleringskarakteristik:** den I_m, der kræves for at holde U konstant ved stigende last. Det er AVR'ens opgave.

## Remanent spænding

Restmagnetisme i polhjulets jern giver en lille spænding uden magnetisering. Den er nødvendig, for at en selvmagnetiseret generator kan bygge spænding op.

Størrelsen efter et forsøg afhænger af, hvor på hysteresekurven man slap. Blev magnetiseringen slået fra efter høj strøm, stiger den typisk. Afmagnetisering eller vendt polaritet kan sænke den. Mistet remanens løses ved at "flashe" feltet med DC.

## THDu i generatoren

Generatorens spænding er ikke en ren sinus. Noterne, viklingsfordelingen og polskoenes form giver overharmoniske. Derfor måles en THDu også i tomgang. THD-formlen står under Frekvensomformer.

## Effekt

```
S_N = √3 · U_N · I_N          P_2 = √3 · U_N · I_N · cos φ
```

Generatoren dimensioneres efter S (strøm og opvarmning). Drivmaskinen dimensioneres efter P.

## Asynkrongeneratoren

En asynkronmaskine, der trækkes over synkron hastighed (negativt slip), leverer effekt til nettet. Den kan ikke selv lave sit magnetfelt, men trækker reaktiv effekt fra nettet (eller fra kondensatorer i ø-drift). Bruges i vindmøller og små vandkraftværker. Kipmomentet er højere i generatordrift end i motordrift.

## Lab 2 kort

Ølgod-momentbænk med 2,2 kW drivmotor (max 2 kW last på grund af 0,2 kW tab), 4-polet generator, nominel spænding ved 1.500 o/min og ca. 0,4 A magnetisering. Stjernepunktet er ikke jordet (isoleret drift), og magnetisering og stator er ubeskyttede.

1. Start drivmotoren (rpm-mode, setpunkt op til 1.500).
2. Mål den remanente spænding, før magnetiseringen tilsluttes.
3. Optag magnetiseringskarakteristikken. I_m op fra 0 A, aldrig over mærkepladens I_ex. Størst ændring mellem 0 og 0,7 A.
4. Optag belastningskarakteristikken ved 400 V og 1.500 o/min for R-, L- og C-last.
5. Mål THDu i tomgang.
6. Mål den remanente spænding igen efter afrigning, og forklar ændringen ud fra hysteresekurven.

> **Mere til labøvelse 2**
> [Labnoterne](../../modeller/el2/lab2-noter.html?vis=noter) har hele forberedelsen og måleskemaet, [simulatoren](../../modeller/el2/lab2.html?vis=sim) lader dig øve opstillingen, og [Test dig selv](../../modeller/el2/lab2-noter.html?vis=test) har flere regneopgaver med trin-for-trin løsning.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvad bestemmer frekvensen, og hvad bestemmer spændingen?
2. Hvorfor falder klemspændingen mest ved induktiv last?
3. Tegn magnetiseringskarakteristikken og markér remanens, lineært område og mætning.
4. Hvad er AVR'ens opgave set ud fra reguleringskarakteristikken?

<details markdown="1"><summary>Svar</summary>

1. Frekvensen af omdrejningstallet (f = p·n/60). Spændingen af magnetiseringen (flux) og omdrejningstallet.
2. Ankerfeltet står næsten modsat hovedfeltet og svækker det kraftigt.
3. Kurven starter i en lille spænding ved I_m = 0, stiger lineært og flader ud, når jernet mættes. Kurven ned ligger lidt over kurven op (hysterese).
4. At øge I_m, når lasten stiger (mest ved induktiv last), så U holdes konstant.
</details>
</div>

### Formler

### Frekvens og omdrejninger

| Formel | Bemærkning |
|---|---|
| f = p · n / 60 | p = antal polpar |
| n_s = 60 · f / p | 4-polet (p = 2): 1.500 o/min ved 50 Hz |

### EMK

| Formel | Bemærkning |
|---|---|
| E = 4,44 · f · N · Φ · k_w | |
| E = k · Φ · n | Magnetiseringskarakteristikken, U = E i tomgang |

### Ækvivalentskema pr. fase

| Formel | Bemærkning |
|---|---|
| E = U + I · (R + jX_s) | Komplekst |
| E ≈ U + jX_s · I | R ses bort fra |
| X_s = X_σ + X_a | Spredningsreaktans + ankerreaktans |
| E = √((U_f + I · X_s · sin φ)² + (I · X_s · cos φ)²) | Størrelsen af E ved induktiv last. Skift fortegn på sin φ ved kapacitiv |

### Effekt

| Formel | Bemærkning |
|---|---|
| S_N = √3 · U_N · I_N | Generatoren dimensioneres efter S |
| P_2 = √3 · U_N · I_N · cos φ | Drivmaskinen dimensioneres efter P |
| P = 3 · E · U_f · sin δ / X_s | Lastvinkel δ |

### Tab og virkningsgrad

| Formel | Bemærkning |
|---|---|
| P_1 = M · ω, ω = 2π · n / 60 | Effekt fra drivmaskinen |
| η = P_2 / P_1 | |


## Emne: Guide til eksamen: Synkrongenerator
Side: noter/el2/generator-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, samt de spørgsmål du kan forvente, og hvad du skal vise ved bordet i laboratoriet.

### Noter

> **Sådan foregår eksamen**
> Individuel mundtlig fremlæggelse på baggrund af en praktisk prøve i stærkstrømslaboratoriet. Egne noter og rapporter må ikke medbringes, så alt herunder skal sidde i hovedet.

Hvis du kun når én ting: kunne tegne vektordiagrammet E = U + jX_s·I for induktiv og kapacitiv last og forklare, hvorfor klemspændingen falder ved induktiv last og stiger ved kapacitiv. Det forklarer belastningskarakteristikken og AVR'ens arbejde.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | f = p · n / 60 | Frekvens ud fra omdrejninger (p = polpar) |
| 2 | n_s = 60 · f / p | 4-polet: 1.500 o/min ved 50 Hz |
| 3 | E = 4,44 · f · N · Φ · k_w | EMK ∝ frekvens og flux |
| 4 | E = U + jX_s · I | Ækvivalentskema pr. fase |
| 5 | X_s = X_σ + X_a | Spredning + ankerreaktion |
| 6 | S_N = √3 · U_N · I_N | Generatoren dimensioneres efter S |
| 7 | P_2 = √3 · U_N · I_N · cos φ | Drivmaskinen dimensioneres efter P |
| 8 | P = 3 · E · U_f · sin δ / X_s | Effekt og lastvinkel |

> **Fælden**
> p er antal **polpar**, ikke poler. En 4-polet generator har p = 2.

## 2 · Det du skal kunne forklare

### Frekvens og spænding

**Pointe:** frekvensen bestemmes af omdrejningstallet, spændingen af magnetiseringen (og omdrejningstallet).

**Hvorfor:** hver gang en nord- og en sydpol passerer en vikling, går spændingen en periode. EMK'en er proportional med hvor hurtigt fluxen ændrer sig, altså med f · Φ.

### Opbygning og magnetisering

**Pointe:** stator med 3-faset vikling, rotor (polhjul) med DC-felt, og om bord børsteløs magnetisering.

**Hvorfor børsteløs:** en lille AC-magnetiseringsgenerator på samme aksel og roterende dioder giver rotorens DC uden slæberinge og kul. Mindre vedligehold. AVR'en styrer magnetiseringsgeneratorens statorfelt.

**Ekstra point:** fuldpolsrotor til hurtige turbogeneratorer, udprægede poler til dieselgeneratorer. Dæmperviklingen dæmper pendlinger.

### Ankerreaktion

**Pointe:** statorstrømmens eget felt påvirker hovedfeltet, og virkningen afhænger af lastens art.

| Last | Ankerfelt | Klemspænding ved fast I_m |
|---|---|---|
| Resistiv | Tværfelt, svækker lidt | Falder svagt |
| Induktiv | Modsat hovedfeltet | Falder meget |
| Kapacitiv | Understøtter hovedfeltet | Stiger |

**Tal du kan nævne:** ved I = 1 pu, X_s = 1 pu og cos φ = 0,8 induktiv skal E være ca. 1,8 pu for at holde U = 1 pu. Magnetiseringen skal næsten fordobles.

### De tre karakteristikker

- **Magnetiseringskarakteristik:** E = f(I_m) i tomgang. Starter i remanensen, lineær, knækker ved mætning. Hysterese giver forskellige kurver op og ned.
- **Belastningskarakteristik:** U = f(I) ved fast I_m. Svagt faldende (R), stærkt faldende (L), stigende (C).
- **Reguleringskarakteristik:** den I_m der holder U konstant. Det er AVR'ens opgave.

### Remanens

**Pointe:** restmagnetismen giver en lille spænding uden magnetisering, og den er nødvendig for at en selvmagnetiseret generator kan bygge spænding op.

**Hvorfor ændrer den sig i Lab 2?** Den afhænger af, hvor på hysteresekurven man slap. Efter høj magnetisering er den typisk højere. Mistet remanens løses ved at "flashe" feltet med DC.

### THDu

**Pointe:** generatorens spænding er ikke en ren sinus, heller ikke i tomgang.

**Hvorfor:** noterne, viklingsfordelingen og polskoenes form giver overharmoniske.

### Asynkrongeneratoren

**Pointe:** en asynkronmaskine over synkron hastighed (negativt slip) leverer P, men skal have Q udefra til sit magnetfelt. Bruges i vindmøller.

## 3 · Det du skal kunne tegne

1. **Vektordiagram ved induktiv last:** U lodret som reference på y-aksen, I bagud med φ (til højre), jX_s·I vinkelret på I, E som summen, δ mellem U og E.
2. **Samme ved kapacitiv last**, hvor E kan blive mindre end U.
3. **Magnetiseringskarakteristikken** med remanens, lineært område, mætning og hysterese.
4. **Belastningskarakteristikken** med de tre kurver for R, L og C.
5. **Ækvivalentskemaet** pr. fase: E, R og X_s i serie med klemmerne.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvilket omdrejningstal skal en 6-polet generator køre for at give 60 Hz?</summary>

p = 3. n = 60 · 60 / 3 = 1.200 o/min.
</details>

<details markdown="1"><summary>Hvorfor falder spændingen mest ved induktiv last?</summary>

Ankerstrømmen ligger 90° efter, og dens felt står næsten modsat hovedfeltet. Det svækker fluxen kraftigt, så E og dermed U falder. I vektordiagrammet peger jX_s·I næsten i U's retning, så der skal en stor E til.
</details>

<details markdown="1"><summary>Hvad gør AVR'en, og hvor ser du det i dine målinger?</summary>

Den måler klemspændingen og regulerer magnetiseringen, så U holdes konstant. Det er reguleringskarakteristikken: den nødvendige I_m stiger med lasten, mest ved induktiv last.
</details>

<details markdown="1"><summary>Hvorfor måler I den remanente spænding både før og efter forsøget?</summary>

For at se hysteresen. Efter en høj magnetisering er der typisk mere restmagnetisme. Ændringen viser, at jernets tilstand afhænger af historikken.
</details>

<details markdown="1"><summary>Hvorfor dimensioneres generatoren efter S og drivmaskinen efter P?</summary>

Generatorens opvarmning afhænger af strømmen, og strømmen følger S. Drivmaskinen leverer kun den aktive effekt, den reaktive koster ikke brændstof (ud over tabene).
</details>

<details markdown="1"><summary>Hvorfor må magnetiseringsstrømmen ikke overstige mærkepladens I_ex?</summary>

Feltviklingen opvarmes, og magnetiseringskredsen er ikke beskyttet i labbet. Desuden giver jernets mætning ingen nævneværdig ekstra spænding.
</details>

## 5 · Ved bordet i laboratoriet

Ølgod-momentbænk, 2,2 kW drivmotor (max 2 kW last), 4-polet generator, 400 V ved 1.500 o/min og ca. 0,4 A magnetisering. Stjernepunktet er ikke jordet, og magnetisering og stator er ubeskyttede.

1. **Start drivmotoren** i rpm-mode og kør op til 1.500 o/min.
2. **Mål remanensen**, før magnetiseringen tilsluttes.
3. **Magnetiseringskarakteristik:** I_m op fra 0 A og aldrig ned igen undervejs (hysterese), aldrig over I_ex.
4. **Belastningskarakteristik** ved 400 V og 1.500 o/min for R-, L- og C-last.
5. **THDu i tomgang** og remanens igen efter afrigning.

Sig undervejs, hvad du forventer, før du måler. Det er det, censor gerne vil høre.

## 6 · Faldgruber

- Poler i stedet for polpar i f = p · n / 60.
- Skruet op og ned i I_m under magnetiseringskarakteristikken, så hysteresen blander kurverne.
- Glemt at holde omdrejningstallet konstant, når E skal sammenlignes.
- Forklaret det kapacitive spændingsløft som en målefejl.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Synkrongeneratoren har et DC-magnetiseret polhjul, der drejer i en 3-faset stator. Frekvensen er p · n / 60, og spændingen følger magnetiseringen. Pr. fase er E = U + jX_s · I. Statorstrømmens felt, ankerreaktionen, svækker hovedfeltet kraftigt ved induktiv last og styrker det ved kapacitiv last, så klemspændingen falder eller stiger. AVR'en regulerer magnetiseringen, så spændingen holdes. Magnetiseringskarakteristikken starter i remanensen og knækker ved mætning. Generatoren dimensioneres efter S, drivmaskinen efter P.
</details>
</div>


## Emne: Asynkronmotor
Side: noter/el2/asynkron.html
Drejefelt og slip, rotortyper, ækvivalentskema og effektbalance, momentkurven, startmetoder, fasekompensering og 1-fasede motorer.

### Noter

> **Kilder**
> UV 9–12 · Bog 3 kap. 4.2, 4.4, 4.6.2 og 8.1 · SUV1–2 · UV2 · Lab 3

Asynkronmotoren (induktionsmotoren) kører altid lidt langsommere end statorens drejefelt. **Det er slippet, der inducerer rotorstrøm og dermed moment.** Ved fuld last er slippet typisk 2–5 %, så en 4-polet motor kører ca. 1.420–1.450 o/min.

## Drejefelt og slip

Tre viklinger forskudt 120° og fodret med 3-faset strøm giver et magnetfelt med konstant styrke, der roterer med synkron hastighed. Bytter man to faser, vender drejefeltet, og dermed motoren.

```
n_1 = 60 · f / p        s = (n_1 − n_2) / n_1        n_2 = n_1 · (1 − s)        f_2 = s · f_1
```

- Synkron hastighed ved 50 Hz: 2-polet 3.000, 4-polet 1.500, 6-polet 1.000 o/min.
- s = 1 ved stilstand (start), s ≈ 0 i tomgang, s < 0 er generatordrift.

## Opbygning

- **Kortslutningsrotor (burrotor):** trykstøbte aluminiumsstave kortsluttet med ringe. Robust, billig, ingen børster. Langt den mest brugte.
- **Slæberingsrotor (kontaktringsmotor):** 3-faset rotorvikling ført ud over slæberinge til ydre modstande. Højt startmoment og lav startstrøm.
- **Strømfortrængningsmotor:** dybe eller dobbelte rotorstave. Ved start (høj rotorfrekvens) presses strømmen ud i den yderste del af staven, så rotormodstanden og startmomentet bliver højt.

## Ækvivalentskema og effektbalance

Pr. fase: statorviklingen R1 + jX1 i serie, en tværgren (R_Fe ∥ jX_h) til magnetisering og jerntab, og rotoren henført til statorsiden som R2'/s + jX2'. Det ligner transformeren, men med en lastafhængig rotormodstand:

```
R2'/s = R2' + R2' · (1 − s) / s
```

Det første led er rotorens kobbertab. Det andet repræsenterer den mekaniske effekt.

| Trin | Formel |
|---|---|
| Optaget effekt | P_1 = √3 · U · I · cos φ |
| Luftgabseffekt | P_δ = P_1 − P_Cu1 − P_Fe |
| Rotorkobbertab | P_Cu2 = s · P_δ |
| Mekanisk effekt | P_mek = (1 − s) · P_δ |
| Akseleffekt | P_2 = P_mek − P_frik |
| Virkningsgrad | η = P_2 / P_1 |
| Moment | M = P_2 / ω = 60 · P_2 / (2π · n) ≈ 9,55 · P_2 / n |

**Forenklet metode (Lab 3, aktivitet 3):** tomgangsmålingen giver P_0 ≈ P_Fe + P_mek (kobbertabet i tomgang ses bort fra). Ved fuld last er P_Cu1 = 3 · I² · R_fase (målt viklingsmodstand) og P_Cu2 = s · P_δ.

**Fuld metode (aktivitet 4):** træk også tomgangens statorkobbertab og de kendte mekaniske tab (10 W pr. fase) fra P_0 for at få P_Fe alene.

### Gennemregnet eksempel: mærkepladen

En motor har 1,5 kW, 400 V, 3,3 A, cos φ = 0,80 og 1.440 o/min (eksempeltal, brug din egen mærkeplade i labbet). Find M_N, η_N og s_N, før du åbner.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| P_1 | √3 · 400 · 3,3 · 0,80 | 1.829 W |
| η_N | 1.500 / 1.829 | 0,82 |
| s_N | (1.500 − 1.440) / 1.500 | 4 % |
| M_N | 9,55 · 1.500 / 1.440 | 9,95 Nm |

Mærkepladens effekt er altid akseleffekten P_2.
</details>

## Momentkurven M = f(n)

- **Startmoment** (n = 0): ofte 1,3–2 × M_N.
- **Kipmoment** (maksimum): typisk 2–3 × M_N. Ved større slip end kipslippet er driften ustabil.
- **Driftsområde:** den næsten lineære del tæt ved synkron hastighed.
- **Momentet er proportionalt med U².** 10 % lavere spænding giver ca. 19 % mindre moment.
- Motoren skal under hele starten give mindst ca. 20 % mere moment end lasten (accelerationsmoment).

Lastkarakteristikker: konstant moment (kraner, transportbånd), lineært stigende, kvadratisk stigende (pumper, blæsere) og faldende (oprulning).

<details markdown="1"><summary>Forudsig først: en kran med konstant lastmoment lige under startmomentet. Hvad sker der, hvis spændingen falder 10 %?</summary>

Startmomentet falder til ca. 81 %, så motoren kan ikke længere starte. En pumpe har næsten intet moment ved n = 0, så den starter stadig. Prøv begge i modellen.
</details>

<div class="m" data-m="moment"></div>

## Startmetoder

| Metode | Startstrøm | Startmoment | Brug |
|---|---|---|---|
| Direkte start (DOL) | 4–8 × I_N | 1,3–2 × M_N | Standard, når nettet kan klare det |
| Stjerne-trekant | ⅓ af direkte | ⅓ af direkte | Kun let belastet start. Motoren skal være Δ ved netspænding og have 6 klemmer |
| Softstarter | Reduceret, indstillelig | Reduceret (∝ U²) | Pumper og blæsere, blød start og stop |
| Frekvensomformer | ≈ I_N | Op til M_N eller mere | Hastighedsregulering og start |
| Slæberingsmotor med rotormodstand | Lav | Høj | Tung start |

Y/Δ-start giver to strømstød (ved start og ved omkobling) og for lang starttid ved belastet start. Det giver varme og nedbrudt isolation.

## Fasekompensering

Motoren trækker reaktiv strøm til magnetiseringen, især ved lav last (dårlig cos φ). Kondensatorer leverer Q lokalt, så strømmen i kablerne falder.

```
Q_C = P · (tan φ_1 − tan φ_2)
C_Y = Q_C / (3 · ω · U_f²)        C_Δ = Q_C / (3 · ω · U_L²) = C_Y / 3
```

Kontrol i labbet: C = I_C / (ω · U_f) ud fra den målte kondensatorstrøm.

<div class="m" data-m="kompensering"></div>

> **Husk**
> Kondensatorerne ændrer ikke motorens egen strøm. Det er strømmen i forsyningen før kondensatorerne, der falder.

## 1-fasede motorer

En enkelt vikling giver kun et pulserende felt og intet startmoment. En hjælpevikling forskudt 90° med en kondensator (eller modstand) i serie giver en faseforskudt strøm og dermed et drejefelt.

| Type | Kondensator | Startmoment |
|---|---|---|
| PSC | Driftskondensator altid inde | Lavt |
| CSIR | Startkondensator, kobles ud efter start | Højt |
| CSR | Start- og driftskondensator | Ca. 150 % af M_N, bedst ydeevne |
| Skyggepolsmotor | Ingen (kortslutningsring om en del af polen) | Meget lavt, små ventilatorer |

Omdrejningsretningen vendes ved at bytte tilledningerne på enten hoved- eller hjælpeviklingen. En 3-faset motor kan køre 1-faset med Steinmetz-kobling (kondensator), men med reduceret ydeevne.

## Lab 3 kort

ABB 1,5 kW motor belastet af en fremmedmagnetiseret DC-generator på Terco-momentbænken. Rapporten skrives på engelsk, max 2 sider.

1. Forberedelse: beregn M_N, η_N og s_N fra mærkepladen, og vælg Y eller Δ til 3 × 400 V.
2. Mål statorviklingernes modstand, og kalibrér momentet til 0 Nm i tomgang.
3. Direkte start. Mål n, U, I, P, Q og cos φ ved tomgang, 1/3, 2/3, 1/1 og 6/5 last. Beregn P2, η og s, og tegn kurver som i Bog 3 kap. 4.4.5.
4. Tab med forenklet og fuld metode. Sammenlign med P_tab = P1 − P2.
5. Fasekompensér ved ca. ½ M_N til cos φ ≈ 0,95 med et Y-koblet kondensatorbatteri, og vis det vektorielt.

> **Mere til labøvelse 3**
> [Labnoterne](../../modeller/el2/lab3-noter.html?vis=noter) har hele forberedelsen og måleskemaet, [simulatoren](../../modeller/el2/lab3.html?vis=sim) lader dig øve opstillingen, og [Test dig selv](../../modeller/el2/lab3-noter.html?vis=test) har flere regneopgaver med trin-for-trin løsning.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvorfor kan en asynkronmotor aldrig nå synkron hastighed af sig selv?
2. Hvad sker der med rotorfrekvensen fra start til fuld last?
3. Hvorfor er P_Cu2 = s · P_δ?
4. Hvorfor duer Y/Δ-start ikke til en tungt belastet start?

<details markdown="1"><summary>Svar</summary>

1. Uden slip skærer feltet ikke rotorlederne, så der induceres ingen strøm og intet moment.
2. Den falder fra 50 Hz (s = 1) til 1–2,5 Hz (s = 2–5 %).
3. Af luftgabseffekten går brøkdelen s tabt som varme i rotoren, resten (1 − s) bliver mekanisk effekt. Det følger af R2'/s = R2' + R2'(1 − s)/s.
4. Startmomentet bliver kun ⅓, så motoren kan ikke accelerere lasten, eller starten tager for lang tid.
</details>
</div>

### Formler

### Hastighed og slip

| Formel | Bemærkning |
|---|---|
| n_1 = 60 · f / p | Synkron hastighed, p = polpar |
| s = (n_1 − n_2) / n_1 | |
| n_2 = n_1 · (1 − s) | |
| f_2 = s · f_1 | Rotorfrekvens |

### Effektbalance

| Formel | Bemærkning |
|---|---|
| P_1 = √3 · U · I · cos φ | Optaget effekt |
| P_Cu1 = 3 · I_f² · R_fase | Statorens kobbertab. I_f = I_L i Y og I_L / √3 i Δ |
| P_δ = P_1 − P_Cu1 − P_Fe | Luftgabseffekt |
| P_Cu2 = s · P_δ | Rotorens kobbertab |
| P_mek = (1 − s) · P_δ | Mekanisk effekt |
| P_2 = P_mek − P_frik | Akseleffekt |
| η = P_2 / P_1 | |
| R_2' / s = R_2' + R_2' · (1 − s) / s | Ækvivalentskemaet: rotortab + mekanisk effekt |

### Tomgang og viklingsmodstand

| Formel | Bemærkning |
|---|---|
| P_0 ≈ P_Fe + P_mek | Forenklet metode. P_mek er her de mekaniske tab |
| P_Fe = P_0 − P_Cu0 − P_mek | Fuld metode, P_Cu0 er kobbertabet i tomgang |
| R_fase = R_mål / 2 | Y, målt mellem to klemmer |
| R_fase = 3 / 2 · R_mål | Δ, målt mellem to klemmer |

### Moment

| Formel | Bemærkning |
|---|---|
| M = P_2 / ω, ω = 2π · n / 60 | |
| M ≈ 9,55 · P_2 / n | Nm, W, o/min |
| M ∝ U² | 10 % lavere spænding giver ca. 19 % mindre moment |

### Start

| Formel | Bemærkning |
|---|---|
| I_Y = I_Δ / 3 | Startstrøm ved Y/Δ-start i forhold til direkte start |
| M_Y = M_Δ / 3 | Startmoment ved Y/Δ-start |

### Fasekompensering

| Formel | Bemærkning |
|---|---|
| Q_C = P · (tan φ_1 − tan φ_2) | |
| C_Y = Q_C / (3 · ω · U_f²) | Pr. fase, ω = 2πf |
| C_Δ = Q_C / (3 · ω · U_L²) | C_Δ = C_Y / 3 |
| C = I_C / (ω · U_f) | Kontrol ud fra målt strøm i Y |


## Emne: Guide til eksamen: Asynkronmotor
Side: noter/el2/asynkron-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, samt de spørgsmål du kan forvente, og hvad du skal vise ved bordet i laboratoriet.

### Noter

> **Sådan foregår eksamen**
> Individuel mundtlig fremlæggelse på baggrund af en praktisk prøve i stærkstrømslaboratoriet. Egne noter og rapporter må ikke medbringes, så alt herunder skal sidde i hovedet.

Hvis du kun når én ting: kunne forklare slip, gå effektbalancen igennem fra P_1 til P_2 og tegne momentkurven med start-, kip- og driftspunkt. Så kan du forklare alt fra Lab 3.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | n_1 = 60 · f / p | Synkron hastighed (p = polpar) |
| 2 | s = (n_1 − n_2) / n_1 | Slip, typisk 2–5 % ved fuld last |
| 3 | f_2 = s · f_1 | Rotorfrekvens |
| 4 | P_1 = √3 · U · I · cos φ | Optaget effekt |
| 5 | P_δ = P_1 − P_Cu1 − P_Fe | Luftgabseffekt |
| 6 | P_Cu2 = s · P_δ og P_mek = (1 − s) · P_δ | Rotortab og mekanisk effekt |
| 7 | η = P_2 / P_1 | P_2 er mærkepladens effekt |
| 8 | M = 9,55 · P_2 / n | Nm, W og o/min |
| 9 | Q_C = P · (tan φ_1 − tan φ_2) | Fasekompensering |
| 10 | C_Y = Q_C / (3 · ω · U_f²), C_Δ = C_Y / 3 | Kondensator pr. fase |

> **Fælden**
> Mærkepladens kW er **akseleffekten** P_2, ikke den optagne effekt. η = P_2 / P_1, hvor P_1 regnes ud fra U, I og cos φ.

## 2 · Det du skal kunne forklare

### Drejefelt og slip

**Pointe:** tre viklinger forskudt 120° fodret med 3-faset strøm giver et roterende felt, og rotoren kører lidt langsommere end feltet.

**Hvorfor slip er nødvendigt:** kun når feltet glider forbi rotorstavene, induceres der spænding og strøm i rotoren, og det er strømmen i feltet, der giver moment. Ved synkron hastighed er der intet moment.

**Retning:** byt to faser, så vender drejefeltet og motoren.

### Rotortyper

- **Burrotor:** robust og billig, ingen børster. Langt den mest brugte.
- **Slæberingsrotor:** ydre modstande giver højt startmoment og lav startstrøm.
- **Strømfortrængningsrotor:** dybe stave, hvor strømmen ved start (50 Hz i rotoren) presses ud i staven, så modstanden og startmomentet bliver højt.

### Effektbalancen

**Pointe:** P_1 ind, statortab og jerntab af, luftgabseffekten over til rotoren, og af den går brøkdelen s til rotorkobbertab.

**Hvorfor s · P_δ:** rotormodstanden ses fra statoren som R2'/s = R2' + R2'(1 − s)/s. Første led er tab, andet led er mekanisk effekt.

**Lab 3, tabsmetoder:** tomgangen giver P_0 ≈ P_Fe + P_mek. Forenklet metode bruger det direkte, fuld metode trækker også tomgangens kobbertab og de kendte mekaniske tab (10 W pr. fase) fra.

### Momentkurven

**Pointe:** startmoment 1,3–2 × M_N, kipmoment 2–3 × M_N, og drift på den stejle del tæt ved synkron hastighed.

**Hvorfor M ∝ U²:** fluxen ∝ U og rotorstrømmen ∝ U. 10 % lavere spænding giver ca. 19 % mindre moment.

**Ved start:** motoren skal give mindst ca. 20 % mere moment end lasten under hele starten.

### Startmetoder

| Metode | Startstrøm | Startmoment |
|---|---|---|
| Direkte | 4–8 × I_N | 1,3–2 × M_N |
| Y/Δ | ⅓ | ⅓ |
| Softstarter | Reduceret | Reduceret (∝ U²) |
| Frekvensomformer | ≈ I_N | Op til M_N |

**Hvorfor ⅓ ved Y/Δ:** viklingen får 230 V i stedet for 400 V. Viklingsstrømmen falder √3, og linjestrømmen falder yderligere √3, fordi Y ikke har trekantens √3. Momentet følger U² = 1/3.

### Fasekompensering

**Pointe:** kondensatorer leverer motorens reaktive effekt lokalt, så strømmen i forsyningen falder.

**Tal du kan nævne:** P = 1,2 kW fra cos φ 0,65 til 0,95 kræver Q_C ≈ 1.009 var, altså ca. 20 µF pr. fase i Y eller 6,7 µF i Δ.

### 1-fasede motorer

**Pointe:** én vikling giver kun et pulserende felt og intet startmoment. En hjælpevikling med kondensator giver et drejefelt. Retningen vendes ved at bytte tilledningerne på hoved- eller hjælpeviklingen.

## 3 · Det du skal kunne tegne

1. **Momentkurven** M = f(n) med start-, kip- og driftspunkt og en lastkurve (konstant og kvadratisk).
2. **Effektflowet** fra P_1 til P_2 med alle tab.
3. **Ækvivalentskemaet:** R1, X1, tværgren R_Fe ∥ X_h, R2'/s og X2'.
4. **Fasekompenseringen** som effekttrekant: P vandret, Q_1 og Q_2, Q_C som forskellen.
5. **Y/Δ-starteren** med de tre kontaktorer.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>En 4-polet motor kører 1.440 o/min. Hvad er slip og rotorfrekvens?</summary>

n_1 = 1.500. s = 60 / 1.500 = 4 %. f_2 = 0,04 · 50 = 2 Hz.
</details>

<details markdown="1"><summary>Hvorfor kan motoren ikke nå synkron hastighed?</summary>

Uden slip skærer feltet ikke rotorlederne. Ingen induceret strøm, intet moment. Friktionen bremser den, så den altid ligger lidt under.
</details>

<details markdown="1"><summary>Hvorfor er cos φ dårlig i tomgang?</summary>

Magnetiseringsstrømmen er næsten den samme ved alle laster, men den aktive strøm er lille i tomgang. Den reaktive del dominerer.
</details>

<details markdown="1"><summary>Hvornår må du ikke bruge Y/Δ-start?</summary>

Ved tung start, fordi startmomentet kun er en tredjedel. Og motoren skal være Δ-koblet ved netspændingen (fx 400 V Δ / 690 V Y) og have seks klemmer.
</details>

<details markdown="1"><summary>Hvorfor stiger strømmen i forsyningen ikke, når du sætter kondensatorer på?</summary>

Den falder. Kondensatorerne leverer den reaktive strøm, som motoren ellers trak gennem forsyningen. Motorens egen strøm er uændret.
</details>

<details markdown="1"><summary>Hvordan kan du se på tomgangsmålingen, hvor store jern- og friktionstabene er?</summary>

I tomgang er P_2 = 0 og kobbertabet lille, så den optagne effekt P_0 er næsten jerntab plus friktion og ventilation.
</details>

## 5 · Ved bordet i laboratoriet

ABB 1,5 kW motor belastet af en fremmedmagnetiseret DC-generator på Terco-momentbænken.

1. **Forberedelse:** M_N, η_N og s_N fra mærkepladen, og vælg Y eller Δ til 3 × 400 V. Vis at du kan læse mærkepladen.
2. **Mål viklingsmodstanden** og kalibrér momentet til 0 Nm i tomgang.
3. **Direkte start** og målinger ved tomgang, 1/3, 2/3, 1/1 og 6/5 last: n, U, I, P, Q og cos φ. Beregn P_2, η og s.
4. **Tab** med forenklet og fuld metode.
5. **Fasekompensér** ved ca. ½ M_N til cos φ ≈ 0,95 med et Y-koblet batteri.

## 6 · Faldgruber

- Mærkepladens effekt brugt som optaget effekt.
- Poler i stedet for polpar.
- Slip regnet i forhold til n_2 i stedet for n_1.
- C beregnet med 400 V for et Y-koblet batteri (det skal være 230 V).
- Påstået at Y/Δ halverer startstrømmen. Den bliver en tredjedel.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Statorens tre viklinger giver et drejefelt med n_1 = 60 · f / p. Rotoren kører med slippet s langsommere, og det er slippet, der inducerer rotorstrøm og moment. Af luftgabseffekten går s til rotorkobbertab og 1 − s til mekanisk effekt. Momentkurven har startmoment, kipmoment og et stabilt driftsområde tæt ved synkron hastighed, og momentet følger U². Direkte start giver 4–8 gange I_N, Y/Δ giver en tredjedel strøm og moment. Kondensatorer forbedrer cos φ og sænker strømmen i forsyningen.
</details>
</div>


## Emne: Jording, målebroer og fordelingssystemer
Side: noter/el2/jording.html
Wheatstone-bro og kompensationsmåling, jordelektrodens overgangsmodstand med 3-punktsmetoden, TN, TT og IT, personfaren, materialer og spændingsfald i installationer.

### Noter

> **Kilder**
> UV 13–16 · UV9 6.2.3, 6.3 og 10.4 · UV1 · UV4 · UV7 · Lab 4

Emnet handler om tre ting: at måle modstande præcist (broer og kompensation), at kontrollere at en jordelektrode virker, og hvordan systemets jording afgør personfaren ved en fejl.

## Målebroer og kompensationsmåling

- **Wheatstone-bro (DC):** fire modstande i en firkant med et nulinstrument i diagonalen. Ved balance går der ingen strøm i diagonalen, og den ukendte modstand findes af forholdet: R_x = R_2 · R_3 / R_4. Fordelen er, at resultatet ikke afhænger af forsyningsspændingen eller instrumentets nøjagtighed, kun af de kendte modstande.
- **Thomson-bro og 4-leder-måling:** til meget små modstande, hvor ledningsmodstand og overgangsmodstand ellers ville dominere. Strømmen sendes i to ledninger, og spændingen måles i to andre.
- **AC-broer:** samme princip med impedanser. Balance kræver både størrelse og vinkel: Z_x · Z_4 = Z_2 · Z_3. Bruges til at måle L og C.
- **Kompensationsmåling:** en kendt, justerbar spænding stilles op imod den ukendte, til strømmen gennem nulinstrumentet er 0. Så belastes måleobjektet ikke.

**Spole målt med U, I og P:** Z = U / I, R = P / I², X_L = √(Z² − R²), L = X_L / (2πf) og cos φ = R / Z.

<details markdown="1"><summary>Prøv selv: en spole måles til 50 V, 2 A og 40 W ved 50 Hz. Find R, X_L og L.</summary>

Z = 50 / 2 = 25 Ω. R = 40 / 2² = 10 Ω. X_L = √(25² − 10²) = 22,9 Ω. L = 22,9 / 314,16 = 0,073 H. cos φ = 10 / 25 = 0,4.
</details>

## Overgangsmodstand til jord

Når en jordelektrode fører strøm, spreder strømmen sig i halvkugleskaller rundt om den. Spændingen falder stærkt tæt på elektroden og flader ud mod neutral jord. Kurven kaldes **potentialebjerget**. Den er farlig ved nedfaldne højspændingsledninger og lynnedslag (skridtspænding).

**3-punktsmetoden (Metrel Eurotest):**

- **R_E** er elektroden, der måles. Forbindelsen til hovedjordskinnen afbrydes først.
- **C** (strømspyd, H) placeres i afstanden a ≈ 5 × elektrodens dybde d.
- **P** (spændingsspyd, S) placeres ved 55, 60 og 65 % af a. Ca. 62 % af afstanden giver den sande værdi (Tagg, 1964).
- **R_C og R_P** er hjælpeelektrodernes egne overgangsmodstande. Instrumentet viser dem, så man kan vurdere, om målingen er gyldig. Er de for høje, er målingen usikker: vand jorden, eller slå spyddene dybere.

Krav til neutral jord:

```
afvigelse = (R_max − R_min) / R_min · 100 % ≤ 3 %
```

Opfyldes kravet ikke, ligger hjælpeelektroderne inden for elektrodens potentialeområde. Så fordobles afstanden. Hjælpeelektroderne placeres på lige linje og væk fra vandrør og andre jordingsanlæg.

<details markdown="1"><summary>Forudsig først: hvad sker der med de tre målinger, hvis strømspyddet sættes for tæt på?</summary>

Potentialebjergene fra elektroden og strømspyddet overlapper, så der er intet fladt stykke i midten. De tre målinger ved 55/60/65 % bliver forskellige, og 3 %-kravet fejler. Træk a ned i modellen og se.
</details>

<div class="m" data-m="jord"></div>

Modellen bruger halvkugleformede elektroder i ensartet jord. Den viser mekanismen, ikke de præcise tal for et rigtigt spyd.

**Hvis R_E er for høj:** længere eller dybere spyd, flere spyd i parallel (med mindst én spydlængdes afstand), ringjord eller fundamentsjord, og bedre jordforhold.

## Lab 4 kort

Fem spyd i haven: A = 2 m galvaniseret stål, B–E = 2, 3, 4 og 5 m kobberbelagt stål. Rapport, max 2 sider.

1. Lær Metrel MI3101 at kende ud fra kvikmanualen.
2. Mål R_E ved 55/60/65 % af a = 5 × d, og kontrollér 3 %-kravet. Gentag på ét spyd ved a = 2,5 × d og 10 × d.
3. Optag potentialebjerget for ét spyd: 5–20 %, 55–65 % og 85–95 % af a. Tegn kurven.
4. Forklar R_C og R_P, betydningen af hjælpespyddenes længde og af afstanden a.

> **Sikkerhed**
> Uisolerede krokodillenæb må ikke berøres under måling og må aldrig bruges i stærkstrømslaboratoriet.

## Fordelingssystemer (systemjording)

Første bogstav er forsyningens forbindelse til jord. Andet bogstav er de udsatte deles forbindelse.

| System | Forsyning | Udsatte dele | Ved første jordfejl | Typisk brug |
|---|---|---|---|---|
| TN-S / TN-C-S | Stjernepunkt direkte jordet | Forbundet til jordet nul via PE | Stor fejlstrøm, sikring eller afbryder kobler ud | Landinstallationer, dansk forsyning |
| TT | Stjernepunkt jordet | Egen lokal jordelektrode | Lille fejlstrøm, RCD er nødvendig | Ældre og landlige installationer |
| IT | Isoleret (eller højimpedant) | Jordet lokalt | Kun lille kapacitiv strøm, driften kan fortsætte. Isolationsovervågning (IMD) alarmerer | Skibe (fx 440 V uden nul), hospitaler, proces |

IT-nettet om bord giver forsyningssikkerhed: en enkelt jordfejl stopper ikke styremaskinen eller pumperne. Men fejlen skal findes hurtigt. **En anden jordfejl på en anden fase giver en fase-fase-kortslutning gennem skroget.**

## Den personlige fare

- Det er strømmen gennem kroppen, der er farlig. Ca. 30 mA kan give hjerteflimmer, og risikoen stiger med tid og strømvej (hånd–hånd eller hånd–fødder over hjertet).
- Berøringsspændingen må ikke overstige 50 V AC vedvarende. Derfor skal beskyttelsesudstyret udkoble hurtigt nok (DS/HD 60364-4-41).
- **RCD (fejlstrømsafbryder)** sammenligner udgående og tilbagegående strøm. 30 mA til personbeskyttelse. Type A: AC og pulserende DC. Type B: også glat DC, nødvendig efter frekvensomformere. Udkoblingstiden testes, og en fejlstrøm ≥ 5 × I_Δn giver hurtigst udkobling.
- **Sløjfeimpedans:** skal være lav nok til, at sikringen udløser inden for den tilladte tid. I et IT-net kan den ikke måles direkte på grund af IMD'en.

## Materialer og materiel

- **Ledere:** kobber (ca. 0,0175 Ω·mm²/m ved 20 °C) og aluminium (ca. 0,028, lettere og billigere). Modstanden stiger med temperaturen. Ved 70–90 °C driftstemperatur regnes R ≈ 1,25 · R_20.
- **Isolation:** PVC (70 °C), PEX/XLPE (90 °C) og gummi. Isolationsklasserne A, E, B, F og H angiver maks. temperatur i maskiner. Hver 8–10 °C over grænsen halverer ca. levetiden.
- **Beskyttelsesudstyr:** smeltesikringer (gG/aM), kredsbrydere (MCB/MCCB med termisk og magnetisk udløser), motorværn, RCD/RCBO og overbelastningsrelæer.
- **Kapslingsklasse (IP-kode):** 1. ciffer er beskyttelse mod faste genstande og støv, 2. ciffer mod vand (fx IP55, IP56 på dæk).

## Spændingsfald i installationer

```
ΔU = b · I_B · (R · cos φ + X · sin φ)
```

b = 2 for 1-fasede kredse (fase-nul), b = √3 for 3-faset netspænding (b = 1, når man regner fasespændingsfald). Kravet er typisk 3–8 % alt efter installationstype. cos φ sættes til 0,8 i industri og 1,0 i boliger, hvis den ikke er oplyst.

<details markdown="1"><summary>Prøv selv: 3-faset kreds, 20 A, 50 m kobber 2,5 mm², cos φ = 0,8, X ses bort fra. Hvor mange procent er spændingsfaldet?</summary>

R_20 = 0,0175 · 50 / 2,5 = 0,35 Ω. Ved driftstemperatur R = 1,25 · 0,35 = 0,44 Ω. ΔU = √3 · 20 · 0,44 · 0,8 = 12,1 V, som er 3,0 % af 400 V.
</details>

> **Mere til labøvelse 4**
> [Labnoterne](../../modeller/el2/lab4-noter.html?vis=noter) har hele forberedelsen og måleskemaet, [simulatoren](../../modeller/el2/lab4.html?vis=sim) lader dig øve opstillingen, og [Test dig selv](../../modeller/el2/lab4-noter.html?vis=test) har flere regneopgaver med trin-for-trin løsning.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvorfor er en Wheatstone-bro uafhængig af forsyningsspændingen?
2. Hvorfor placeres spændingsspyddet ved ca. 62 % af a?
3. Hvorfor kan et skib sejle videre med én jordfejl, og hvorfor skal den alligevel findes hurtigt?
4. Hvorfor skal der RCD type B efter en frekvensomformer?

<details markdown="1"><summary>Svar</summary>

1. Ved balance er der ingen strøm i diagonalen, og resultatet afhænger kun af forholdet mellem de kendte modstande.
2. Der udligner potentialet fra elektroden og fra strømspyddet hinanden, så målingen giver elektrodens sande modstand til neutral jord.
3. I et IT-net giver første jordfejl kun en lille kapacitiv strøm. En anden jordfejl på en anden fase giver en fase-fase-kortslutning gennem skroget.
4. En fejl efter ensretteren kan give glat DC-fejlstrøm, som en type A ikke opdager.
</details>
</div>

### Formler

### Målebroer

| Formel | Bemærkning |
|---|---|
| R_x = R_2 · R_3 / R_4 | Wheatstone-bro i balance |
| Z_x · Z_4 = Z_2 · Z_3 | AC-bro, både størrelse og vinkel |

### Spole målt med U, I og P

| Formel | Bemærkning |
|---|---|
| Z = U / I | |
| R = P / I² | |
| X_L = √(Z² − R²) | |
| L = X_L / (2πf) | |
| cos φ = R / Z | |

### Jordmåling

| Formel | Bemærkning |
|---|---|
| a ≈ 5 · d | Afstand til strømspyddet, d = elektrodens dybde |
| R_E = U / I | U måles mellem elektroden og spændingsspyddet |
| (R_max − R_min) / R_min · 100 % ≤ 3 % | Målinger ved 55, 60 og 65 % af a |
| R_middel = (R_55 + R_60 + R_65) / 3 | Når 3 %-kravet er opfyldt |

### Jordelektroder regnet ud fra tre målinger

| Formel | Bemærkning |
|---|---|
| R_A = (R_AB + R_AC − R_BC) / 2 | Tre elektroder målt to og to. R_AB er målt mellem A og B |

### Potentialebjerget

| Formel | Bemærkning |
|---|---|
| R_E = ρ / (2π · r) | Halvkugleformet elektrode med radius r, ρ = jordens specifikke modstand |
| U_x = ρ · I / (2π · x) | Potentialet i afstanden x fra elektroden |

### Berøringsspænding

| Formel | Bemærkning |
|---|---|
| R_A · I_Δn ≤ 50 V | TT-net med RCD. R_A er her jordelektrodens modstand |

### Usikkerhed

| Formel | Bemærkning |
|---|---|
| ΔR = p / 100 · R_vist + c · opløsning | Databladets ± (p % af visning + c cifre) |

### Ledere

| Formel | Bemærkning |
|---|---|
| R = ρ · l / A | ρ_Cu ≈ 0,0175 og ρ_Al ≈ 0,028 med l i meter og A i mm² |
| R_drift ≈ 1,25 · R_20 | Ved driftstemperatur |

### Spændingsfald

| Formel | Bemærkning |
|---|---|
| ΔU = b · I_B · (R · cos φ + X · sin φ) | b = 2 (1-faset), √3 (3-faset netspænding), 1 (fasespænding) |


## Emne: Guide til eksamen: Jording, målebroer og fordelingssystemer
Side: noter/el2/jording-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, samt de spørgsmål du kan forvente, og hvad du skal vise i laboratoriet.

### Noter

> **Sådan foregår eksamen**
> Individuel mundtlig fremlæggelse på baggrund af en praktisk prøve i stærkstrømslaboratoriet. Egne noter og rapporter må ikke medbringes, så alt herunder skal sidde i hovedet.

Hvis du kun når én ting: kunne tegne 3-punktsmålingen med potentialebjerget og forklare, hvorfor spændingsspyddet står ved ca. 62 %, og hvorfor 3 %-kravet viser, om målingen er gyldig. Og kunne forklare, hvorfor skibe bruger IT-net.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | R_x = R_2 · R_3 / R_4 | Wheatstone-bro i balance |
| 2 | Z = U / I, R = P / I², X_L = √(Z² − R²) | Spole målt med U, I og P |
| 3 | L = X_L / (2πf), cos φ = R / Z | Samme måling |
| 4 | a ≈ 5 · d | Afstand til strømspyddet |
| 5 | (R_max − R_min) / R_min · 100 % ≤ 3 % | Målinger ved 55/60/65 % af a |
| 6 | R = ρ · l / A, R_drift ≈ 1,25 · R_20 | Ledermodstand |
| 7 | ΔU = b · I_B · (R cos φ + X sin φ) | Spændingsfald, b = 2 (1-faset) eller √3 |

> **Fælden**
> 3 %-afvigelsen regnes i forhold til den **mindste** værdi, og opfyldes den ikke, skal afstanden a **fordobles**, ikke bare flyttes lidt.

## 2 · Det du skal kunne forklare

### Målebroer

**Pointe:** ved balance går der ingen strøm i diagonalen, og den ukendte modstand findes ud fra forholdet mellem de kendte.

**Hvorfor præcis:** resultatet afhænger hverken af forsyningsspændingen eller instrumentets nøjagtighed, kun af de kendte modstande. 4-leder-måling (Thomson) bruges til meget små modstande, så ledningernes modstand ikke tæller med. Kompensationsmåling belaster ikke måleobjektet.

### Potentialebjerget

**Pointe:** strømmen fra en jordelektrode spreder sig i halvkugleskaller, så spændingen falder stærkt tæt ved elektroden og flader ud længere væk.

**Hvorfor farligt:** står man på skrånende potentiale, er der spænding mellem fødderne (skridtspænding). Det sker ved nedfaldne højspændingsledninger og lynnedslag.

### 3-punktsmetoden

**Pointe:** strøm sendes fra elektroden til strømspyddet C ved a ≈ 5 · d, og spændingen måles med spændingsspyddet P ved 55, 60 og 65 % af a.

**Hvorfor 62 %:** her udligner potentialet fra elektroden og fra strømspyddet hinanden, så målingen giver elektrodens modstand til neutral jord (Tagg 1964).

**Hvorfor tre målinger:** er de tre næsten ens (højst 3 % afvigelse), står P i det flade stykke mellem de to potentialebjerge. Ellers overlapper bjergene, og a skal fordobles.

**R_C og R_P:** hjælpespyddenes egne overgangsmodstande. Er de for høje, bliver målingen usikker. Vand jorden, eller slå spyddene dybere.

**For høj R_E:** længere spyd, flere spyd i parallel (mindst én spydlængde imellem), ringjord eller bedre jordforhold.

### Fordelingssystemer

| System | Ved første jordfejl | Brug |
|---|---|---|
| TN | Stor fejlstrøm, sikringen kobler ud | Landinstallationer |
| TT | Lille fejlstrøm, RCD nødvendig | Ældre og landlige installationer |
| IT | Kun lille kapacitiv strøm, driften fortsætter, IMD alarmerer | Skibe, hospitaler |

**Pointe om IT:** en jordfejl stopper ikke styremaskinen eller pumperne. Men en anden jordfejl på en anden fase giver kortslutning gennem skroget, så den første skal findes hurtigt.

### Personfaren

- Ca. 30 mA gennem kroppen kan give hjerteflimmer.
- Berøringsspændingen må ikke overstige 50 V AC vedvarende.
- RCD 30 mA til personbeskyttelse. Type B fanger også glat DC efter frekvensomformere.

### Materialer og materiel

- Kobber ca. 0,0175 og aluminium ca. 0,028 Ω·mm²/m. Ved driftstemperatur ca. 25 % højere modstand.
- PVC 70 °C, PEX 90 °C. 8–10 °C over isolationsklassens grænse halverer ca. levetiden.
- IP-kode: 1. ciffer støv og faste genstande, 2. ciffer vand.

## 3 · Det du skal kunne tegne

1. **Wheatstone-broen** med nulinstrumentet i diagonalen.
2. **3-punktsopstillingen:** elektrode, P og C på lige linje med afstandene.
3. **Potentialebjerget** fra elektroden ud til C, med det flade stykke omkring 62 %.
4. **Den målte R som funktion af P's placering:** stigende kurve med et fladt plateau. For lille a fjerner plateauet.
5. **TN, TT og IT** med fejlstrømmens vej ved en jordfejl.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Spyddet er 3 m dybt. Hvor sætter du spyddene?</summary>

Strømspyddet ved a = 15 m. Spændingsspyddet ved 8,25, 9 og 9,75 m (55, 60 og 65 %).
</details>

<details markdown="1"><summary>Du måler 41,0 / 41,6 / 42,5 Ω. Er målingen gyldig?</summary>

(42,5 − 41,0) / 41,0 = 3,7 %. Nej, kravet er 3 %. Fordobl afstanden a og mål igen.
</details>

<details markdown="1"><summary>Hvad sker der med målingen, når a = 2,5 · d?</summary>

Potentialebjergene overlapper, så der er intet fladt stykke. De tre målinger bliver forskellige, og 3 %-kravet fejler.
</details>

<details markdown="1"><summary>Hvorfor afbryder du forbindelsen til hovedjordskinnen før målingen?</summary>

Ellers måler du parallelforbindelsen med resten af jordingsanlægget og vandrør, ikke den ene elektrode.
</details>

<details markdown="1"><summary>Hvorfor bruger skibe IT-net?</summary>

Forsyningssikkerhed. Første jordfejl giver kun en lille kapacitiv strøm, så vigtige forbrugere kører videre. IMD'en alarmerer, så fejlen kan findes, før en anden fejl giver kortslutning.
</details>

<details markdown="1"><summary>En spole måles til 50 V, 2 A og 40 W. Hvad er R, X_L og L?</summary>

Z = 25 Ω, R = 40 / 4 = 10 Ω, X_L = √(625 − 100) = 22,9 Ω, L = 22,9 / 314 = 0,073 H.
</details>

## 5 · I laboratoriet

Lab 4 foregår ude i haven med fem spyd (A = 2 m galvaniseret stål, B–E = 2, 3, 4 og 5 m kobberbelagt) og Metrel MI3101.

1. Sæt spyddene på lige linje, væk fra vandrør og andre jordanlæg.
2. Mål ved 55, 60 og 65 % af a = 5 · d, og kontrollér 3 %-kravet.
3. Gentag ved a = 2,5 · d og 10 · d, og forklar forskellen.
4. Optag potentialebjerget for ét spyd.
5. Kig på R_C og R_P og vurdér, om målingen er gyldig.

> **Sikkerhed**
> Uisolerede krokodillenæb må ikke berøres under måling og må aldrig bruges i stærkstrømslaboratoriet.

## 6 · Faldgruber

- Glemt at afbryde forbindelsen til hovedjordskinnen.
- 3 %-afvigelsen regnet i forhold til den største eller midterste værdi.
- Afstanden kun flyttet lidt i stedet for fordoblet, når kravet fejler.
- IT-net forklaret som "uden jord" i stedet for med isoleret stjernepunkt og jordede udsatte dele.
- RCD type A nævnt efter en frekvensomformer.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Små modstande måles præcist med broer, fordi resultatet kun afhænger af de kendte modstande. En jordelektrodes overgangsmodstand måles med 3-punktsmetoden: strømspyd ved fem gange spyddets dybde og spændingsspyd ved 55, 60 og 65 procent. Afviger de tre målinger højst 3 procent, står spændingsspyddet uden for begge potentialebjerge, og målingen er gyldig. TN-net kobler ud ved første jordfejl, TT kræver RCD, og IT-nettet om bord kører videre ved første fejl, men den skal findes, før en anden fejl giver kortslutning gennem skroget.
</details>
</div>


## Emne: Transformer
Side: noter/el2/transformer.html
Opbygning, den ideelle transformer, ækvivalentskemaet, tomgangs- og kortslutningsforsøget, tab og virkningsgrad, spændingsfald og de andre transformertyper.

### Noter

> **Kilder**
> UV 17–20 · Bog 3 kap. 2.1–2.5.1 og 2.7 · UV6B · Lab 5

Transformeren overfører energi mellem to viklinger via en fælles jernkerne. **To simple forsøg, tomgang og kortslutning, giver alle parametre i ækvivalentskemaet**, og dermed tab, virkningsgrad og spændingsfald.

## Opbygning

- **Kerne:** koldvalsede, kornorienterede, isolerede jernplader (lamineret) for at holde hvirvelstrømstabet nede. Samlinger i 45°.
- **Kernetransformer** (viklinger på to ben, større transformere) og **kappetransformer** (viklinger på midterbenet, små transformere).
- LS-viklingen ligger inderst, tættest på kernen, og HS-viklingen yderst. Det er lettere at isolere.
- **Store transformere:** olie som isolation og kølemiddel, ekspansionsbeholder med silicagel-filter og gasrelæ (Buchholz), der opdager indre fejl. **Tørtransformere** er støbt i epoxy og bruges om bord.

## Ideel transformer

```
n = U_1 / U_2 = N_1 / N_2 = I_2 / I_1          U = 4,44 · f · N · Φ_max
```

Impedanser henføres mellem siderne med n²: Z' = n² · Z (fra sekundær til primær).

## Ækvivalentskema

- **Seriegren (serieimpedans):** R_1 + jX_1. Viklingsmodstand og spredningsreaktans for begge viklinger henført til én side. Findes ved kortslutningsforsøget.
- **Tværgren (tværimpedans):** R_Fe ∥ jX_h. Jerntab og magnetisering. Findes ved tomgangsforsøget.

## Tomgangsforsøget

Nominel spænding på primærsiden, sekundærsiden åben. Strømmen er kun få % af I_N, så kobbertabet er ubetydeligt. **Den målte effekt er jerntabet.**

```
P_0 = P_Fe        cos φ_0 = P_0 / (√3 · U_1 · I_0)        n = U_1 / U_20
R_Fe = U_f² / P_0,fase        X_h = U_f² / Q_0,fase
P_0 = P_0N · (U / U_N)²
```

Jerntabet stiger med kvadratet på spændingen (Lab 5, aktivitet 2).

## Kortslutningsforsøget

Sekundærsiden kortsluttes, og primærspændingen skrues op fra 0, til der løber fuldlaststrøm. Spændingen er kun 3–10 % af U_N, så jerntabet er ubetydeligt. **Den målte effekt er kobbertabet ved fuld last.**

```
P_k = P_Cu,1/1        Z_1 = U_1k,f / I_1,1/1        R_1 = Z_1 · cos φ_k        X_1 = Z_1 · sin φ_k
e_k = U_1k / U_1N · 100 %        e_r = e_k · cos φ_k        e_x = e_k · sin φ_k        e_k² = e_r² + e_x²
```

e_k er typisk 4–6 % for distributionstransformere og bestemmer kortslutningsstrømmen (se Kortslutning og koblingsciffer).

> **Hvorfor er R fra kortslutningsforsøget større end DC-modstanden?**
> Kortslutningseffekten indeholder også hvirvelstrømstab i metaldele og strømfortrængning i tykke ledere.

### Gennemregnet eksempel (2 kVA øvelsestransformer, 400/400 V)

Eksempeltal: tomgang ved 400 V giver I_0 = 0,15 A og P_0 = 40 W. Kortslutning ved I_N giver U_1k = 20 V og P_k = 80 W. Regn I_N, cos φ_0, R_Fe, X_h, Z_1, R_1, X_1, e_k, e_r og e_x, før du åbner.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| I_N | 2.000 / (√3 · 400) | 2,89 A |
| cos φ_0 | 40 / (√3 · 400 · 0,15) | 0,385 |
| Q_0 | √(103,9² − 40²) | 95,9 var |
| R_Fe | 230,9² / (40 / 3) | 4.000 Ω |
| X_h | 230,9² / (95,9 / 3) | 1.668 Ω |
| Z_1 | (20 / √3) / 2,89 | 4,0 Ω |
| cos φ_k | 80 / (√3 · 20 · 2,89) | 0,80 |
| R_1 / X_1 | 4,0 · 0,8 / 4,0 · 0,6 | 3,2 / 2,4 Ω |
| e_k / e_r / e_x | 20 / 400 · 100 %, · 0,8, · 0,6 | 5 / 4 / 3 % |

Alle værdier er pr. fase i en tænkt stjerne.
</details>

## Tab og virkningsgrad

```
η = P_2 / (P_2 + P_0 + x² · P_k)        x = I / I_N
```

- P_0 (jerntab) er konstant, så længe spændingen er konstant. Kobbertabet varierer med belastningen i anden.
- **Maksimal virkningsgrad, når kobbertab = jerntab:** x = √(P_0 / P_k).

<details markdown="1"><summary>Forudsig først: ved hvilken belastningsgrad har eksempeltransformeren (P_0 = 40 W, P_k = 80 W) den højeste virkningsgrad?</summary>

x = √(40 / 80) = 0,71, altså ved ca. 71 % last. Prøv at gøre jerntabet mindre i modellen, og se toppunktet flytte mod lav last. Det er derfor, transformere, der står meget i tomgang, bygges med lavt jerntab.
</details>

<div class="m" data-m="trafoeta"></div>

## Spændingsfald

Definitionen er forskellen i talværdi: ΔU = |U_1| − |U_2|. I praksis bruges den tilnærmede formel (DS/HD 60364), som ligger tæt på definitionen:

```
ΔU ≈ I · R · cos φ + I · X · sin φ
ε  ≈ x · (e_r · cos φ + e_x · sin φ)        (procent, Kapp-diagrammet)
```

Den forkerte metode ΔU = I · Z giver en fejl, der vokser, jo større forskellen er mellem strømmens vinkel og impedansens vinkel. Fasespændingsfald × √3 = netspændingsfald. Kapacitiv last kan give negativt spændingsfald (spændingsstigning).

<div class="m" data-m="spfald"></div>

## Andre transformertyper

| Type | Kendetegn |
|---|---|
| Sparetransformer (autotransformer) | Én vikling med udtag. Billig og let, men ingen galvanisk adskillelse |
| Variotransformer | Justerbar sparetransformer med kulkontakt (bruges i labbet, 0–100 %) |
| Skilletransformer | Galvanisk adskillelse af en enkelt brugsgenstand |
| Sikkerhedstransformer | Leverer SELV (max 50 V AC), forstærket isolation |
| Strømtransformer (CT) | Primær i serie med lederen, typisk x/5 A eller x/1 A. **Sekundæren må aldrig åbnes under drift.** Kortslut den først, ellers opstår farlig højspænding og overophedning |
| Spændingstransformer (VT) | Arbejder næsten ubelastet, typisk 100 V eller 110 V sekundært. **Må ikke kortsluttes** |

Måletransformere angives med nøjagtighedsklasse og VA-tal (belastningsevne). Flere strømspoler kobles i serie på en CT, flere spændingsspoler i parallel på en VT. Den ene sekundærklemme jordes altid.

## Lab 5 kort

Øvelsestransformer: S_N = 2.000 VA, 3 × 400 V / 3 × 400/230 V, Dyn. Forsynes via variotransformer. Strømme måles med tang (I = gennemsnit af I_L1 og I_L3), effekten med 2-wattmetermetoden.

1. Forberedelse: I_N på primær- og sekundærsiden (≈ 2,9 A).
2. Tomgangsforsøg ved U_1N: cos φ_0, R_Fe, X_h og n.
3. P_0 ved 25, 50, 75 og 100 % af U_1N. Vis den kvadratiske sammenhæng.
4. Kortslutningsforsøg: kontrollér 0 V, før kortslutningen monteres, og skru op til I_k = I_N. Find Z_1, R_1, X_1, e_k, e_r og e_x.
5. Spændingsfald over R_installation (ca. 2,2 Ω pr. fase) ved tre belastninger. Sammenlign definitionen, den tilnærmede formel og den "forkerte" metode.

> **Mere til labøvelse 5**
> [Labnoterne](../../modeller/el2/lab5-noter.html?vis=noter) har hele forberedelsen og måleskemaet, [simulatoren](../../modeller/el2/lab5.html?vis=sim) lader dig øve opstillingen, og [Test dig selv](../../modeller/el2/lab5-noter.html?vis=test) har flere regneopgaver med trin-for-trin løsning.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvorfor måler tomgangsforsøget jerntabet og kortslutningsforsøget kobbertabet?
2. Hvorfor må en strømtransformers sekundærkreds aldrig åbnes?
3. Hvad sker der med jerntabet, hvis spændingen halveres?
4. Tegn ækvivalentskemaet, og skriv, hvilket forsøg der giver hver komponent.

<details markdown="1"><summary>Svar</summary>

1. I tomgang er strømmen så lille, at I²R er ubetydelig. I kortslutning er spændingen så lav, at fluxen og jerntabet er ubetydelige.
2. Uden sekundærstrøm er der intet modfelt. Primærstrømmen magnetiserer kernen i dyb mætning, og der induceres farlig høj spænding og varme.
3. Det falder til en fjerdedel (P_0 ∝ U²).
4. Seriegren R_1 + jX_1 (kortslutningsforsøget) og tværgren R_Fe ∥ jX_h (tomgangsforsøget).
</details>
</div>

### Formler

### Ideel transformer

| Formel | Bemærkning |
|---|---|
| n = U_1 / U_2 = N_1 / N_2 = I_2 / I_1 | Omsætningsforhold |
| U = 4,44 · f · N · Φ_max | |
| Z' = n² · Z | Henføring fra sekundær til primær |
| I_N = S_N / (√3 · U_N) | Mærkestrøm |

### Tomgangsforsøg

| Formel | Bemærkning |
|---|---|
| P_0 = P_Fe | Den målte effekt er jerntabet |
| cos φ_0 = P_0 / (√3 · U_1 · I_0) | |
| R_Fe = U_f² / P_0,fase | P_0,fase = P_0 / 3 |
| X_h = U_f² / Q_0,fase | |
| P_0 = P_0N · (U / U_N)² | Jerntabet følger spændingen i anden |

### Kortslutningsforsøg

| Formel | Bemærkning |
|---|---|
| P_k = P_Cu | Kobbertabet ved fuld last |
| P_Cu = x² · P_k | Kobbertabet ved belastningsgraden x = I / I_N |
| Z_1 = U_1k,f / I_1N | |
| cos φ_k = P_k / (√3 · U_1k · I_1N) | |
| R_1 = Z_1 · cos φ_k | |
| X_1 = Z_1 · sin φ_k | |
| e_k = U_1k / U_1N · 100 % | Kortslutningsspænding |
| e_r = e_k · cos φ_k, e_x = e_k · sin φ_k | |
| e_k² = e_r² + e_x² | |

### Virkningsgrad

| Formel | Bemærkning |
|---|---|
| η = P_2 / (P_2 + P_0 + x² · P_k) | x = I / I_N |
| P_2 = x · S_N · cos φ | |
| x_ηmax = √(P_0 / P_k) | Kobbertab = jerntab |

### Spændingsfald

| Formel | Bemærkning |
|---|---|
| ΔU = U_1 − U_2 | Definitionen: forskel i talværdi, henført til samme side |
| ΔU ≈ I · (R · cos φ + X · sin φ) | Tilnærmet, pr. fase (DS/HD 60364) |
| ε ≈ x · (e_r · cos φ + e_x · sin φ) | Procent |


## Emne: Guide til eksamen: Transformer
Side: noter/el2/transformer-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, samt de spørgsmål du kan forvente, og hvad du skal vise ved bordet i laboratoriet.

### Noter

> **Sådan foregår eksamen**
> Individuel mundtlig fremlæggelse på baggrund af en praktisk prøve i stærkstrømslaboratoriet. Egne noter og rapporter må ikke medbringes, så alt herunder skal sidde i hovedet.

Hvis du kun når én ting: kunne tegne ækvivalentskemaet og forklare, hvorfor tomgangsforsøget giver tværgrenen og jerntabet, og kortslutningsforsøget giver seriegrenen og kobbertabet. Resten af emnet bygger på det.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | n = U_1 / U_2 = N_1 / N_2 = I_2 / I_1 | Omsætningsforhold |
| 2 | Z' = n² · Z | Henføring fra sekundær til primær |
| 3 | I_N = S_N / (√3 · U_N) | 2 kVA på 400 V: 2,89 A |
| 4 | R_Fe = U_f² / P_0,fase, X_h = U_f² / Q_0,fase | Tomgangsforsøg |
| 5 | P_0 = P_0N · (U / U_N)² | Jerntabet følger U² |
| 6 | Z_1 = U_1k,f / I_1N, R_1 = Z_1 cos φ_k, X_1 = Z_1 sin φ_k | Kortslutningsforsøg |
| 7 | e_k = U_1k / U_1N · 100 %, e_k² = e_r² + e_x² | Kortslutningsspænding |
| 8 | η = P_2 / (P_2 + P_0 + x² · P_k) | x = I / I_N |
| 9 | x_ηmax = √(P_0 / P_k) | Maks. virkningsgrad når kobbertab = jerntab |
| 10 | ΔU ≈ I · (R cos φ + X sin φ), ε ≈ x · (e_r cos φ + e_x sin φ) | Spændingsfald |

> **Fælden**
> I tomgangs- og kortslutningsformlerne skal du bruge **fasestørrelser**: U_f = U_L / √3 og effekten pr. fase = P / 3.

## 2 · Det du skal kunne forklare

### Opbygning

**Pointe:** to viklinger på en fælles lamineret jernkerne. LS inderst, HS yderst.

**Hvorfor lamineret:** de isolerede plader holder hvirvelstrømstabet nede. **Hvorfor HS yderst:** den høje spænding holdes væk fra den jordede kerne, så den er lettere at isolere.

**Store transformere:** olie til isolation og køling, ekspansionsbeholder med silicagel og Buchholz-relæ, der opdager indre fejl. Om bord: tørtransformere i epoxy.

### Ækvivalentskemaet

**Pointe:** seriegren R_1 + jX_1 (viklinger og spredning) og tværgren R_Fe ∥ jX_h (jerntab og magnetisering).

### Tomgangsforsøget

**Pointe:** nominel spænding, åben sekundær. Den målte effekt er jerntabet.

**Hvorfor:** strømmen er kun få % af I_N, så I²R er ubetydelig. Fluxen er nominel, så jerntabet er det samme som i drift. Forsøget giver også n.

### Kortslutningsforsøget

**Pointe:** kortsluttet sekundær, spændingen skrues op fra 0, til der løber I_N. Den målte effekt er kobbertabet ved fuld last.

**Hvorfor:** spændingen er kun 3–10 % af U_N, så fluxen og jerntabet er ubetydelige.

**Hvorfor R større end DC-modstanden:** hvirvelstrømstab i metaldele og strømfortrængning i tykke ledere tæller med.

**Tal du kan nævne:** 2 kVA, 20 V og 80 W giver e_k = 5 %, Z_1 = 4,0 Ω, R_1 = 3,2 Ω, X_1 = 2,4 Ω, e_r = 4 % og e_x = 3 %.

### Virkningsgrad

**Pointe:** jerntabet er konstant, kobbertabet vokser med x². Virkningsgraden er størst, hvor de to er lige store.

**Tal:** P_0 = 40 W og P_k = 80 W giver maks. η ved x = 0,71, og η = 94,3 % ved fuld last og cos φ = 1.

### Spændingsfald

**Pointe:** ΔU ≈ I · (R cos φ + X sin φ). Kun den del af spændingsfaldet, der ligger i U's retning, ændrer spændingens størrelse.

**Hvorfor I · Z er forkert:** den lægger hele I·Z til, uanset vinklen mellem strømmen og impedansen. Kapacitiv last kan give spændingsstigning.

### Måletransformere

- **Strømtransformer:** sekundæren må aldrig åbnes under drift. Uden sekundærstrøm magnetiserer primærstrømmen kernen i dyb mætning, og der opstår farlig højspænding.
- **Spændingstransformer:** må aldrig kortsluttes.
- Den ene sekundærklemme jordes altid.

## 3 · Det du skal kunne tegne

1. **Ækvivalentskemaet** med hvilket forsøg, der giver hvilken komponent.
2. **Tomgangs- og kortslutningsopstillingen** med variotransformer, tang og Aron-kobling.
3. **η som funktion af x** med jerntab som vandret linje og kobbertab som parabel, og toppunktet hvor de krydser.
4. **Kapp-diagrammet:** U_2 vandret, I·R parallelt med I, I·X vinkelret, U_1 som summen.
5. **P_0 som funktion af U**: en parabel.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvorfor er P_0 jerntabet og P_k kobbertabet?</summary>

I tomgang er strømmen lille (ingen kobbertab), men fluxen nominel. I kortslutning er strømmen nominel, men spændingen og dermed fluxen meget lav (intet jerntab).
</details>

<details markdown="1"><summary>Hvad sker der med P_0, når du halverer spændingen?</summary>

Det falder til en fjerdedel, fordi jerntabet følger U². Det er Lab 5, aktivitet 2.
</details>

<details markdown="1"><summary>Hvorfor skal du måle 0 V, før kortslutningen monteres?</summary>

Variotransformeren skal stå på 0, ellers giver kortslutningen en stor strøm i det øjeblik, den sluttes. Øvelsestransformeren er ikke beskyttet.
</details>

<details markdown="1"><summary>Hvad bruges e_k til?</summary>

Den bestemmer kortslutningsstrømmen (I_k3 = I_N · 100 / e_k), spændingsfaldet og lastfordelingen ved paralleldrift.
</details>

<details markdown="1"><summary>Hvorfor har distributionstransformere lavt jerntab?</summary>

De står ofte på lav last, og jerntabet er der døgnet rundt. Maks. virkningsgrad ved lav last kræver lavt P_0 i forhold til P_k.
</details>

<details markdown="1"><summary>Hvorfor må en strømtransformer ikke åbnes?</summary>

Sekundærstrømmens modfelt forsvinder. Primærstrømmen driver kernen i mætning, og der induceres meget høj spænding og varme. Kortslut den først.
</details>

## 5 · Ved bordet i laboratoriet

Øvelsestransformer 2 kVA, 3 × 400 V / 3 × 400/230 V, Dyn, forsynet via variotransformer. Strømme med tang, effekt med 2-wattmetermetoden.

1. **Forberedelse:** I_N på begge sider (≈ 2,9 A).
2. **Tomgang ved U_1N:** cos φ_0, R_Fe, X_h og n.
3. **P_0 ved 25, 50, 75 og 100 %** og vis U²-sammenhængen.
4. **Kortslutning:** 0 V før montering, op til I_N, og find Z_1, R_1, X_1, e_k, e_r og e_x.
5. **Spændingsfald** ved tre belastninger med tre metoder.

## 6 · Faldgruber

- Linjespænding brugt i stedet for fasespænding i R_Fe, X_h og Z_1.
- Den samlede effekt brugt i stedet for effekten pr. fase.
- Kortslutningen monteret med spænding på.
- ΔU = I · Z brugt som facit.
- Påstået at jerntabet afhænger af lasten.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Transformeren har to viklinger på en lamineret jernkerne. Ækvivalentskemaet har en seriegren for viklinger og spredning og en tværgren for jerntab og magnetisering. Tomgangsforsøget ved nominel spænding giver jerntabet og tværgrenen, fordi strømmen er lille. Kortslutningsforsøget ved nominel strøm giver kobbertabet og seriegrenen, fordi spændingen er lav. Jerntabet er konstant og følger U², kobbertabet følger x², og virkningsgraden er størst, hvor de er lige store. Spændingsfaldet er I gange R cos φ plus X sin φ. En strømtransformer må aldrig åbnes under drift.
</details>
</div>


## Emne: Kortslutning og koblingsciffer
Side: noter/el2/kortslutning.html
Koblingsbetegnelser som Dyn11, urskive-metoden og cirkelslag, betingelser for paralleldrift, inrush og kortslutningsstrømmenes størrelse og fordeling bag en Dyn-transformer.

### Noter

> **Kilder**
> UV 21–24 · Bog 3 kap. 2.5–2.6 · UV6A · UV6C · UV12 · Lab 6

Koblingsbetegnelsen (fx Dyn11) fortæller, hvordan viklingerne er forbundet, og hvor mange 30°-trin sekundærspændingen ligger efter primærspændingen. **Den bestemmer, om to transformere kan parallelkobles, og hvordan en kortslutningsstrøm fordeler sig.**

## Koblinger og betegnelse

- Y / y = stjerne, D / d = trekant, Z / z = zigzag. Stort bogstav er højspændingssiden, lille bogstav lavspændingssiden. N / n = udført stjernepunkt.
- **Koblingsciffer = faseforskydning bagud / 30°.** Dyn5 = 150° bagud, Dyn11 = 330° bagud (= 30° foran), Yy0 = i fase.
- I Danmark bruges Dyn5 eller Dyn11 til distribution (små transformere evt. Yzn5/Yzn11).

> **Hvorfor ikke Yy til distribution?**
> Ved usymmetrisk last (fase-nul) kan primærstrømmen i den belastede fase kun vende tilbage gennem de to andre primærviklinger. Feltet i de ubelastede ben udlignes ikke, og stjernepunktet forskydes kraftigt. Trekant (eller zigzag) på primærsiden løser problemet, fordi en enfaset last på sekundærsiden kun belaster én primærvikling. Δ-viklingen fanger også 3. harmoniske strømme, så de ikke går ud i højspændingsnettet.

## Bestem koblingscifferet (urskive-metoden)

1. Tegn primærsidens fasespændingsvektorer med A pegende mod kl. 12.
2. Viklinger på samme ben er i fase (eller i modfase). Tegn sekundærsidens vektorer parallelt med de primære viklinger, de sidder på samme ben som.
3. Sekundærens fasespændingsvektor a peger nu på koblingscifferet.

<div class="m" data-m="ciffer"></div>

**Målemetode i labbet (cirkelslag):** forbind A og a, sæt lav spænding (100 V) på, og mål spændingerne mellem primær- og sekundærklemmer (B–b, C–c, B–c, C–b osv.). Tegn primærtrekanten i målestok, og slå cirkler med passeren fra B og C med de målte spændinger som radius. Skæringspunkterne giver b og c, og dermed sekundærtrekantens placering og cifferet.

## Paralleldrift af transformere

Betingelser:

1. Samme omsætningsforhold (ellers cirkulerende strøm allerede i tomgang).
2. Samme koblingsciffer, eller cifre der kan gøres ens ved at ombytte klemmer (se grupperne).
3. Samme fasefølge.
4. Næsten samme e_k (max ca. ±10 %), ellers fordeles lasten forkert. Transformeren med lavest e_k tager mest.
5. Effektforholdet helst ikke over ca. 1:3.

| Gruppe | Koblingscifre | Kan parallelkobles indbyrdes ved klemombytning |
|---|---|---|
| I | 0, 4, 8 | Ja (cyklisk ombytning af faser) |
| II | 6, 10, 2 | Ja |
| III | 1, 5 | Ja, og med gruppe IV ved at bytte to faser på begge sider |
| IV | 7, 11 | Ja, og med gruppe III |

En Dyn5 og en Dyn11 kan altså parallelkobles, hvis man bytter to faser på både primær- og sekundærsiden af den ene. Gruppe I og II kan aldrig parallelkobles med III og IV.

> **I labbet**
> Før sekundærsiderne forbindes, måles spændingen mellem de klemmer, der skal sammen. 0 V er korrekt. En spænding betyder fejlkobling, som ville give kortslutning.

## Indkobling og inrush

Kobles en ubelastet transformer ind i spændingens nulgennemgang, skal fluxen bygges op fra 0 og kan nå næsten 2 × Φ_max (plus remanens). Kernen går i dyb mætning, og magnetiseringsstrømmen bliver mange gange fuldlaststrømmen i de første perioder, før den klinger af. **Indkobling ved spændingsmaksimum giver mindst inrush.**

Inrush-strømmen er rig på 2. harmoniske. Differentialbeskyttelse (UV6C) bruger netop 2. harmoniske til at blokere, så relæet ikke fejludløser ved indkobling.

## Kortslutningsstrømme

Ved en kortslutning direkte på sekundærklemmerne begrænses strømmen kun af transformerens egen impedans:

```
I_k3 = I_N · 100 / e_k        S_k = S_N · 100 / e_k        I_k3 = U_f / Z_T
I_k2 = (√3 / 2) · I_k3 ≈ 0,87 · I_k3
i_p  = κ · √2 · I_k           (κ mellem 1 og 2)
```

- **Stødstrøm:** sker kortslutningen i spændingens nulgennemgang, får strømmen et DC-led, og første top kan teoretisk blive 2 · √2 · I_k. I praksis er i_p = κ · √2 · I_k, hvor κ afhænger af R/X.
- **I_k3 er normalt størst** og bestemmer kortslutningsfastheden (tavler og afbrydere).
- **Den mindste I_k** (ofte 1-faset i enden af kablet) bestemmer, om sikringen når at udløse.
- Medregnes net og kabler: Z_total = Z_net + Z_T + Z_kabel (henført til samme spænding), og I_k = c · U_f / Z_total.

<details markdown="1"><summary>Forudsig først: en 1.000 kVA transformer på 400 V med e_k = 6 %. Er I_k3 omkring 2, 24 eller 240 kA?</summary>

I_N = 1.000.000 / (√3 · 400) = 1.443 A. I_k3 = 1.443 · 100 / 6 = 24,1 kA. Sæt værdierne ind i modellen og se også stødstrømmen.
</details>

<div class="m" data-m="kortslut"></div>

### Fordeling i en Dyn-transformer

Henført til samme spænding er I'k3 = I_k3 / n.

| Fejl på sekundærsiden | Sekundære fasestrømme | Primære linjestrømme |
|---|---|---|
| 3-faset | I_k3 i alle tre | I'k3 i alle tre |
| 2-faset (fx b–c) | I_k2 i to faser, 0 i den tredje | I'k3 i én linje, I'k3/2 i de to andre |
| 1-faset (fx a–n) | I_k1 ≈ I_k3 i én fase | I'k3/√3 i to linjer, 0 i den tredje |

Pointen er, at Δ-viklingen fordeler en usymmetrisk fejl ud over flere primære ledere, så nettet ser en mere symmetrisk belastning.

## Lab 6 kort

Samme 2 kVA Dyn-transformer. Variotransformeren skrues op fra 0 V, til der måles I_2,1/1 = I_k3 på sekundærsiden. Målerapport.

1. 3-, 2- og 1-faset kortslutning på sekundærsiden. Mål alle tre strømme på begge sider med tang, og sammenlign med tabellen.
2. Koblingsciffer ved U_n = 100 V. Tegn med cirkelslag, og find a, b og c.
3. Paralleldrift med gruppen overfor. Find den korrekte tilslutning, mål med voltmeter mellem klemmerne før sammenkobling, og vis processen vektorielt.

> **Mere til labøvelse 6**
> [Labnoterne](../../modeller/el2/lab6-noter.html?vis=noter) har hele forberedelsen og måleskemaet, [simulatoren](../../modeller/el2/lab6.html?vis=sim) lader dig øve opstillingen, og [Test dig selv](../../modeller/el2/lab6-noter.html?vis=test) har flere regneopgaver med trin-for-trin løsning.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvad betyder hvert tegn i Dyn11?
2. Hvorfor kan en Dyn11 og en Yy0 aldrig parallelkobles?
3. Hvorfor indkobles en transformer helst ved spændingsmaksimum?
4. Hvorfor ser nettet en mere symmetrisk last ved en 1-faset fejl bag en Dyn-transformer?

<details markdown="1"><summary>Svar</summary>

1. D: trekant på HS. y: stjerne på LS. n: udført nul på LS. 11: LS ligger 11 · 30° = 330° bagud (30° foran).
2. 11 er i gruppe IV og 0 i gruppe I. Der er 30° mellem dem, og det kan ingen klemombytning rette.
3. Fluxen ligger 90° efter spændingen. Ved spændingsmaksimum skal fluxen netop være nul, så den starter symmetrisk uden DC-forskydning og mætning.
4. Den 1-fasede sekundærstrøm løber i én trekantvikling, som er forbundet til to primære linjer. Strømmen fordeles på to ledere i stedet for én.
</details>
</div>

### Formler

### Koblingsciffer

| Formel | Bemærkning |
|---|---|
| Faseforskydning = ciffer · 30° | Sekundærsiden er bagud |
| Dyn5 = 150°, Dyn11 = 330°, Yy0 = 0° | 330° bagud er det samme som 30° foran |

### Paralleldrift af transformere

| Formel | Bemærkning |
|---|---|
| I_A · Z_A = I_B · Z_B | Samme spændingsfald over begge transformere |
| S_A / S_B = (S_NA · e_kB) / (S_NB · e_kA) | Lavest e_k tager mest |

### Kortslutning direkte på klemmerne

| Formel | Bemærkning |
|---|---|
| I_N = S_N / (√3 · U_N) | Mærkestrøm |
| I_k3 = I_N · 100 / e_k | 3-faset, stiv forsyning |
| I_k3 = U_f / Z_T | Samme strøm regnet med impedansen |
| S_k = S_N · 100 / e_k | Kortslutningseffekt |
| I_k2 = (√3 / 2) · I_k3 ≈ 0,87 · I_k3 | 2-faset |
| I_k1 ≈ I_k3 | 1-faset på klemmerne af en Dyn-transformer |
| i_p = κ · √2 · I_k | Stødstrøm, κ mellem 1 og 2 |

### Primærstrømme i en Dyn-transformer

| Formel | Bemærkning |
|---|---|
| I_k3' = I_k3 / n | 3-faset fejl: i alle tre linjer |
| I_1 = I_k3' | 2-faset fejl: i én linje, og det halve i de to andre |
| I_1 = I_k3' / √3 | 1-faset fejl: i to linjer, 0 i den tredje |

### Med net og kabler

| Formel | Bemærkning |
|---|---|
| Z_total = Z_net + Z_T + Z_kabel | Henført til samme spænding, lægges komplekst sammen |
| I_k = c · U_f / Z_total | c = spændingsfaktor |


## Emne: Guide til eksamen: Kortslutning og koblingsciffer
Side: noter/el2/kortslutning-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, samt de spørgsmål du kan forvente, og hvad du skal vise ved bordet i laboratoriet.

### Noter

> **Sådan foregår eksamen**
> Individuel mundtlig fremlæggelse på baggrund af en praktisk prøve i stærkstrømslaboratoriet. Egne noter og rapporter må ikke medbringes, så alt herunder skal sidde i hovedet. Husk passeren, du skal måske slå cirkler.

Hvis du kun når én ting: kunne forklare hvad Dyn11 betyder, finde et koblingsciffer på urskiven og regne I_k3 = I_N · 100 / e_k. Og kunne sige de fem betingelser for paralleldrift.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | Faseforskydning = ciffer · 30° bagud | Dyn5 = 150°, Dyn11 = 330° (30° foran) |
| 2 | I_N = S_N / (√3 · U_N) | Mærkestrøm |
| 3 | I_k3 = I_N · 100 / e_k | Kortslutning direkte på klemmerne |
| 4 | S_k = S_N · 100 / e_k | Kortslutningseffekt |
| 5 | I_k2 = (√3 / 2) · I_k3 ≈ 0,87 · I_k3 | 2-faset kortslutning |
| 6 | i_p = κ · √2 · I_k, 1 ≤ κ ≤ 2 | Stødstrøm (første top) |
| 7 | I_k = c · U_f / Z_total | Med net, transformer og kabel |

**Grupperne:** I = 0, 4, 8 · II = 2, 6, 10 · III = 1, 5 · IV = 7, 11.

> **Fælden**
> Koblingscifferet angiver hvor meget **sekundærsiden ligger efter** primærsiden, målt i 30°-trin. 11 er altså 30° foran, ikke 30° efter.

## 2 · Det du skal kunne forklare

### Koblingsbetegnelsen

**Pointe:** stort bogstav er HS, lille er LS, n er udført nul, og tallet er faseforskydningen i 30°-trin.

**Hvorfor Dyn til distribution og ikke Yy:** ved enfaset last på sekundærsiden kan primærstrømmen i en Yy kun løbe tilbage gennem de to andre primærviklinger. Feltet udlignes ikke, og stjernepunktet forskydes. Med trekant på primærsiden belaster en enfaset last kun én primærvikling. Δ fanger også 3. harmoniske.

### Urskive-metoden

1. Primærens A peger mod kl. 12.
2. Sekundærviklingerne tegnes parallelt med de primære viklinger på samme ben.
3. Sekundærens a peger på cifferet.

**Cirkelslag i labbet:** forbind A og a, sæt 100 V på, mål spændingerne mellem klemmerne, og slå cirkler fra B og C. Skæringspunkterne giver b og c.

### Paralleldrift

**De fem betingelser:** samme omsætningsforhold, samme koblingsciffer (eller i samme gruppe), samme fasefølge, næsten samme e_k (±10 %), effektforhold højst ca. 1:3.

**Hvorfor samme e_k:** transformerne har samme spændingsfald, så den med lavest impedans tager mest strøm. **Hvorfor samme omsætning:** ellers løber der en cirkulationsstrøm allerede i tomgang.

**Dyn5 og Dyn11:** kan parallelkobles ved at bytte to faser på begge sider af den ene. Gruppe I/II kan aldrig kobles med III/IV.

**Sikkerhed:** mål spændingen mellem de klemmer, der skal forbindes. 0 V er korrekt.

### Inrush

**Pointe:** indkobling i spændingens nulgennemgang kan give fluxen op til ca. 2 × Φ_max, så kernen mætter, og strømmen bliver mange gange I_N.

**Hvorfor:** fluxen er integralet af spændingen. Starter den fra 0 i nulgennemgangen, når den en hel halvperiodes areal. Ved spændingsmaksimum starter den symmetrisk.

**Ekstra point:** inrush er rig på 2. harmoniske, og differentialbeskyttelse blokerer på dem, så den ikke fejludløser.

### Kortslutningsstrømmene

**Pointe:** kortslutning på klemmerne begrænses kun af transformerens egen impedans, så I_k3 = I_N · 100 / e_k.

**Tal du kan nævne:** 2 kVA og e_k = 5 % giver 57,7 A (20 gange I_N). En 1.000 kVA på 400 V med 6 % giver 24 kA.

**Største og mindste:** I_k3 dimensionerer kortslutningsfastheden. Den mindste (ofte 1-faset i enden af kablet) bestemmer, om sikringen når at udløse.

**Stødstrøm:** sker fejlen i nulgennemgangen, får strømmen et DC-led, og første top kan blive næsten 2 · √2 · I_k.

### Fordelingen i en Dyn-transformer

| Fejl på LS | Primære linjestrømme |
|---|---|
| 3-faset | I'k3 i alle tre |
| 2-faset | I'k3 i én, I'k3/2 i to |
| 1-faset | I'k3/√3 i to, 0 i én |

**Pointe:** Δ-viklingen fordeler en usymmetrisk fejl ud over flere primære ledere.

## 3 · Det du skal kunne tegne

1. **Urskiven** for Dyn5 og Dyn11 med primær- og sekundærvektorer.
2. **Cirkelslag:** primærtrekanten i målestok og cirkler fra B og C.
3. **Viklingsdiagrammet** for en Dyn, så du kan vise hvilke viklinger der sidder på samme ben.
4. **Strømfordelingen** for 1-faset fejl gennem Δ-viklingen.
5. **Inrush-strømmen** som høje, ensidige toppe der klinger af.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvad betyder Dyn11?</summary>

Trekant på HS, stjerne på LS med udført nul, og LS ligger 11 · 30° = 330° efter HS, altså 30° foran.
</details>

<details markdown="1"><summary>Kan en Dyn11 og en Yy0 parallelkobles?</summary>

Nej. 11 er i gruppe IV, 0 i gruppe I. Der er 30° mellem dem, og ingen klemombytning kan rette det.
</details>

<details markdown="1"><summary>To transformere har e_k 4 % og 6 %. Hvad sker der?</summary>

Den med 4 % tager mest last og kan blive overbelastet, før den anden er fuldt udnyttet.
</details>

<details markdown="1"><summary>Hvorfor er I_k2 mindre end I_k3?</summary>

Ved 2-faset fejl driver netspændingen (√3 · U_f) strømmen gennem to faseimpedanser: I_k2 = √3 · U_f / (2 · Z) = (√3/2) · I_k3.
</details>

<details markdown="1"><summary>Hvornår er inrush mindst?</summary>

Ved indkobling i spændingsmaksimum, fordi fluxen her skal være nul og starter symmetrisk.
</details>

<details markdown="1"><summary>Hvorfor er en 1-faset fejl bag en Dyn ikke så slem for nettet?</summary>

Strømmen løber i én trekantvikling, som hænger på to primære linjer. Fejlen fordeles på to ledere med I'k3/√3.
</details>

## 5 · Ved bordet i laboratoriet

Samme 2 kVA Dyn-transformer. Variotransformeren skrues op fra 0 V, til der løber I_k3 på sekundærsiden.

1. **3-, 2- og 1-faset kortslutning:** mål alle strømme på begge sider med tang og sammenlign med tabellen.
2. **Koblingsciffer ved 100 V:** forbind A og a, mål og tegn med cirkelslag.
3. **Paralleldrift:** find den rigtige tilslutning, mål 0 V mellem klemmerne, og vis det vektorielt.

## 6 · Faldgruber

- Koblingscifferet læst som "foran" i stedet for "bagud".
- Kortslutningen monteret med spænding på.
- Sekundærsiderne forbundet uden at måle 0 V først.
- I_k3 regnet med 230 V i stedet for I_N · 100 / e_k.
- Glemt at det er den mindste I_k, der bestemmer om sikringen udløser.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Koblingsbetegnelsen som Dyn11 fortæller viklingernes kobling og hvor mange 30°-trin sekundærsiden ligger efter. Cifferet findes med urskiven eller ved cirkelslag. To transformere kan parallelkobles med samme omsætning, samme ciffer eller gruppe, samme fasefølge, næsten samme e_k og højst 1:3 i effekt. Kortslutningsstrømmen på klemmerne er I_N gange 100 delt med e_k, den 2-fasede er 0,87 gange den, og stødstrømmen kan blive næsten 2√2 gange I_k. Trekantviklingen fordeler usymmetriske fejl på flere ledere og fanger 3. harmoniske. Indkobling i nulgennemgangen giver inrush.
</details>
</div>


## Emne: Synkronisering og paralleldrift
Side: noter/el2/synkronisering.html
Ø-drift, de fire synkroniseringsbetingelser og instrumenterne, lastfordeling af P og Q, lastvinkel, statik, udkobling, generatorudrustning og generatoren ved kortslutning.

### Noter

> **Kilder**
> UV 25–28 · Bog 3 kap. 4.1.7–4.1.8 · Bog 2 kap. 5 · UV4 · UV7 · Lab 7

Når en generator kører parallelt med andre, **styrer drivmaskinens brændstof eller moment den aktive effekt P, og magnetiseringen styrer den reaktive effekt Q.** Frekvens og spænding bestemmes af nettet. Det er kerneforståelsen for drift af et skibs hovedtavle.

## Ø-drift (én generator alene)

1. Start drivmaskinen, og bring den op på nominelt omdrejningstal.
2. Regulér spændingen op med magnetiseringen.
3. Kontrollér U og f, og kobl lasten ind.
4. Efterregulér. Lasten bremser drivmaskinen (frekvensen falder) og giver spændingsfald (spændingen falder). Hastighed og spænding påvirker hinanden, fordi E ∝ Φ · n.

I ø-drift bestemmer lasten P og Q. Generatoren leverer det, der trækkes.

## Synkroniseringsbetingelser

| Betingelse | Hvordan kontrolleres | Fejl giver |
|---|---|---|
| Samme spænding | Voltmetre (generatoren 5–10 V over nettet) | Stor reaktiv udligningsstrøm |
| Samme frekvens | Frekvensmetre. Synkronoskopet drejer langsomt | Effektpendling, mekanisk stød |
| Samme fasevinkel | Synkronoskop ved kl. 12, mørke lamper | Kraftigt strøm- og momentstød, kan beskadige aksel og kobling |
| Samme fasefølge | Fasefølgeviser (kun ved nyopstilling eller ændring) | Kortslutning |

**Praksis:** lad synkronoskopet dreje langsomt med uret (generatoren lidt hurtigere end nettet), og kobl ind lige før kl. 12. Så tager generatoren straks lidt P-last og går ikke i motordrift (bakeffekt).

<div class="m" data-m="synkronoskop"></div>

<details markdown="1"><summary>Prøv selv: hvilke indstillinger giver en pæn indkobling?</summary>

Frekvensforskel lidt positiv (fx +0,05 til +0,15 Hz), spændingen 5–10 V over nettet, og tryk, når viseren er lige før kl. 12. Prøv også at koble ind ved kl. 6 eller med generatoren for langsom, og læs, hvad der går galt.
</details>

## Synkroniseringsinstrumenter

- **Synkronoskop:** stator med 3-faset vikling fra nettet (drejefelt), rotor med 1-faset vikling fra generatoren. Viseren drejer med differensfrekvensen. Højre om betyder, at generatoren er for hurtig. Moderne udgaver er en ring af 36 LED'er med 10° mellemrum.
- **Synkroniseringslamper:** mørkkobling (alle lamper mørke ved synkronisme) eller rotationskobling (lyset "løber rundt", og retningen viser, om generatoren er for hurtig eller langsom).
- **Frekvensmeter:** tungefrekvensmeter (vibrerende ståltunger) eller digitalt.
- **Fasefølgeviser:** lille 3-faset motor eller elektronik, der viser drejefeltets omdrejningsretning.
- **Automatisk synkronisering** (fx DEIF) indkobler, når betingelserne har været opfyldt i et kort tidsrum.

## Lastfordeling efter indkobling

| Man ændrer | Virkning i paralleldrift | Virkning i ø-drift |
|---|---|---|
| Drivmaskinens setpunkt (governor/moment) op | Generatoren tager mere P. Frekvensen ændres næsten ikke | Frekvensen stiger |
| Magnetisering op | Generatoren leverer mere Q (overmagnetiseret, induktiv). Spændingen ændres næsten ikke | Spændingen stiger |
| Magnetisering ned | Generatoren optager Q (undermagnetiseret) | Spændingen falder |

**V-kurven:** ankerstrømmen som funktion af magnetiseringen ved konstant P. Minimum ved cos φ = 1.

**Lastvinkel:** mere drivmoment trykker polhjulet længere frem i forhold til nettets spænding. Det giver større δ og større P. Bliver δ for stor (teoretisk over 90°), falder generatoren ud af synkronisme (polslip).

```
P = 3 · E · U_f · sin δ / X_s
```

<details markdown="1"><summary>Forudsig først: du skruer op for magnetiseringen på en generator i paralleldrift. Stiger P?</summary>

Nej. P bestemmes af drivmomentet. Mere magnetisering giver kun mere Q (og større strøm). Vil du have mere P, skal governorens setpunkt op.
</details>

## Statik (droop)

For at flere generatorer kan dele lasten stabilt, har både governor og AVR en faldende karakteristik.

- **Frekvensstatik:** frekvensen falder lidt med stigende P (fx 3–5 % fra tomgang til fuld last). Generatorer med samme statik deler den aktive last forholdsvis ens.
- **Spændingsstatik (reaktiv statik):** spændingen falder lidt med stigende Q, så den reaktive last fordeles.
- Uden statik (isokron) vil to generatorer "slås" om lasten.

Ved udkobling i labbet ses frekvensstatikken: når generatoren frakobles nettet, stiger dens frekvens og omdrejningstal, fordi governoren nu kører på tomgangsdelen af statikkurven.

## Udkobling

Aflast P (og Q) til nær nul, før afbryderen åbnes. Ellers får drivmaskinen pludselig et lastfald (overspeed), og nettet mister brat effekt. Udkobles der under negativ P (motordrift), udløser bakeffektrelæet.

## Generatorudrustning

- **Magnetiseringsudstyr:** børsteløs exciter og roterende dioder. AVR'en (automatisk spændingsregulator) måler klemspændingen og styrer exciterens felt. Ved kortslutning skal magnetiseringen kunne holde strømmen oppe (compound eller PMG), så beskyttelsen når at virke selektivt.
- **Governor** (hastighedsregulator) på drivmaskinen. Styrer P og frekvens.
- **Generatorafbryder (ACB)** med overstrøm, kortslutning og underspændingsværn.
- **Beskyttelsesrelæer:** overstrøm, kortslutning, bakeffekt (motordrift), over- og underspænding, over- og underfrekvens, differentialbeskyttelse på store maskiner.
- **Preferential tripping / load shedding:** ikke-vigtige forbrugere kobles fra ved overbelastning, så de vigtige holdes i drift.

## Generatoren ved kortslutning

Strømmen er højest i de første perioder og klinger af i tre faser:

| Fase | Bestemmes af | Varighed | Reaktans |
|---|---|---|---|
| Subtransient | Dæmperviklingen | Få perioder | X"_d |
| Transient | Feltviklingen | Op til ca. et sekund | X'_d |
| Stationær | Synkronreaktansen | Herefter | X_d |

Beskyttelse og afbrydere dimensioneres efter den subtransiente strøm.

## Lab 7 kort

Ølgod-momentbænk med frekvensomformerstyret drivmotor. Generatoren magnetiseres af en DC-forsyning (Voltcraft). Effekten måles med THD-meter, og tangens pil skal pege mod nettet, så positiv P betyder levering til nettet. Rapport, max 2 sider.

1. Opstart: hovedafbryder, reset nødstop, indkobling, frigiv og kør.
2. Ca. 1.500 o/min, juster U til 400 V, kontrollér fasefølgen, lad synkronoskopet dreje langsomt med uret med U 5–10 V over nettet, og tryk indkobling lige før kl. 12.
3. Last op til 600 W (hastigheds- eller momentsetpunkt) og derefter 600 var (magnetisering). Notér P, Q, S, U, I_b, I_m og cos φ ved hver ændring.
4. Aflast til 100–150 W, og udkobl. Observér frekvensstatikken.

> **Mere til labøvelse 7**
> [Labnoterne](../../modeller/el2/lab7-noter.html?vis=noter) har hele forberedelsen og måleskemaet, [simulatoren](../../modeller/el2/lab7.html?vis=sim) lader dig øve opstillingen, og [Test dig selv](../../modeller/el2/lab7-noter.html?vis=test) har flere regneopgaver med trin-for-trin løsning.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvad styrer P, og hvad styrer Q i paralleldrift?
2. Hvorfor skal generatoren være lidt hurtigere end nettet ved indkobling?
3. Hvorfor skal generatorer have statik?
4. Hvad sker der, hvis man åbner afbryderen ved fuld last?

<details markdown="1"><summary>Svar</summary>

1. P styres af drivmaskinens moment (governor). Q styres af magnetiseringen (AVR).
2. Så den straks tager lidt P og ikke går i motordrift, hvor bakeffektrelæet kan udløse.
3. Uden en faldende karakteristik er lastfordelingen ikke entydig, og regulatorerne "slås" om lasten.
4. Drivmaskinen får et pludseligt lastfald og kan gå i overspeed, og nettet mister brat effekt.
</details>
</div>

### Formler

### Effekt og lastvinkel

| Formel | Bemærkning |
|---|---|
| P = 3 · E · U_f · sin δ / X_s | Lastvinkel δ |
| E ∝ Φ · n | Hastighed og spænding hænger sammen i ø-drift |
| S = √3 · U · I | Effekter ved måling |
| P = S · cos φ, Q = S · sin φ | P styres med governor, Q med magnetisering |

### Statik

| Formel | Bemærkning |
|---|---|
| S_f = (f_tomgang − f_fuldlast) / f_N · 100 % | Frekvensstatik, typisk 3–5 % |
| f_ny = f + (S_f · f_N · (P_før − P_efter)) / (100 · P_N) | Frekvensen lige efter en lastændring |
| S_u = (U_tomgang − U_fuldlast) / U_N · 100 % | Spændingsstatik, fra tomgang til fuld reaktiv last |
| P_A / P_NA = P_B / P_NB | Samme statik og samme tomgangsfrekvens: lasten deles i forhold til mærkeeffekten |
| S_f = 0 | Isokron drift: samme frekvens ved al last |

### Kortslutning af generator

| Formel | Bemærkning |
|---|---|
| I_k^{''} = E^{''} / X_d^{''} | Subtransient, størst |
| I_k' = E' / X_d' | Transient |
| I_k = E / X_d | Stationær |


## Emne: Guide til eksamen: Synkronisering og paralleldrift
Side: noter/el2/synkronisering-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, samt de spørgsmål du kan forvente, og hvad du skal vise ved bordet i laboratoriet.

### Noter

> **Sådan foregår eksamen**
> Individuel mundtlig fremlæggelse på baggrund af en praktisk prøve i stærkstrømslaboratoriet. Egne noter og rapporter må ikke medbringes, så alt herunder skal sidde i hovedet.

Hvis du kun når én ting: de fire synkroniseringsbetingelser, og at **drivmaskinen styrer P og magnetiseringen styrer Q** i paralleldrift. Det er kernen i at køre et skibs hovedtavle.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | f = p · n / 60 | Frekvens og omdrejninger |
| 2 | E ∝ Φ · n | Hastighed og spænding hænger sammen i ø-drift |
| 3 | P = 3 · E · U_f · sin δ / X_s | Effekt og lastvinkel |
| 4 | S = √3 · U · I, P = S · cos φ, Q = S · sin φ | Effekter ved måling |
| 5 | Statik = (f_tomgang − f_fuldlast) / f_N · 100 % | Typisk 3–5 % |

> **Fælden**
> Mere magnetisering giver **ikke** mere P i paralleldrift, kun mere Q. Vil du have mere P, skal governorens setpunkt op.

## 2 · Det du skal kunne forklare

### Ø-drift

**Pointe:** alene på nettet bestemmer lasten P og Q, og generatoren leverer, hvad der trækkes.

**Hvorfor efterregulering:** lasten bremser drivmaskinen (frekvensen falder) og giver spændingsfald. Hastighed og spænding påvirker hinanden, fordi E ∝ Φ · n.

### De fire synkroniseringsbetingelser

| Betingelse | Fejl giver |
|---|---|
| Samme spænding | Reaktiv udligningsstrøm |
| Samme frekvens | Effektpendling og mekanisk stød |
| Samme fasevinkel | Kraftigt strøm- og momentstød |
| Samme fasefølge | Kortslutning |

**Praksis:** synkronoskopet drejer langsomt med uret (generatoren lidt hurtigere), generatoren 5–10 V over nettet, og indkobling lige før kl. 12.

**Hvorfor lidt hurtigere:** så generatoren straks tager lidt P og ikke går i motordrift, hvor bakeffektrelæet kan udløse. **Hvorfor før kl. 12:** afbryderen har en lukketid.

### Instrumenterne

- **Synkronoskop:** viseren drejer med differensfrekvensen. Med uret = generatoren er hurtigst.
- **Lamper:** mørkkobling (mørke ved synkronisme) eller rotationskobling (lyset løber rundt).
- **Fasefølgeviser:** kun ved nyopstilling eller ændringer.
- **Automatisk synkronisering** (fx DEIF) kobler ind, når betingelserne har holdt et kort tidsrum.

### Lastfordeling

| Man ændrer | Paralleldrift | Ø-drift |
|---|---|---|
| Governor op | Mere P | Frekvensen stiger |
| Magnetisering op | Mere Q (overmagnetiseret) | Spændingen stiger |
| Magnetisering ned | Optager Q | Spændingen falder |

**Hvorfor:** et stort net holder frekvens og spænding fast. Mere drivmoment trykker polhjulet frem (større δ) og giver mere P. Mere magnetisering ændrer kun den reaktive strøm.

**V-kurven:** ankerstrømmen mod magnetiseringen ved fast P, med minimum ved cos φ = 1.

**Polslip:** bliver δ for stor (over 90° teoretisk), falder generatoren ud af synkronisme.

### Statik

**Pointe:** governor og AVR har en faldende karakteristik, så flere generatorer deler lasten stabilt.

**Hvorfor:** uden statik er fordelingen ikke entydig, og regulatorerne "slås" om lasten. Med samme statik deler de forholdsvis ens.

**I labbet:** når generatoren kobles fra, stiger dens frekvens, fordi governoren nu er på tomgangsdelen af statikkurven.

### Udkobling og beskyttelse

- Aflast P og Q til nær nul, før afbryderen åbnes. Ellers overspeed og brat effekttab på nettet.
- Udkobling under negativ P udløser bakeffektrelæet.
- Beskyttelse: overstrøm, kortslutning, bakeffekt, over- og underspænding og -frekvens, differential. Load shedding kobler uvigtige forbrugere fra.

### Generatoren ved kortslutning

**Pointe:** strømmen klinger af fra subtransient (X"_d, dæmpervikling) over transient (X'_d) til stationær (X_d). Afbrydere dimensioneres efter den subtransiente.

## 3 · Det du skal kunne tegne

1. **Synkronoskopet** med viser og retningen for "for hurtig".
2. **Vektordiagrammet** for U og E med lastvinklen δ, før og efter mere drivmoment.
3. **Frekvensstatikken:** f mod P for to generatorer, og hvordan lasten fordeles.
4. **V-kurven:** I_a mod I_m med minimum ved cos φ = 1.
5. **Kortslutningsstrømmen** fra en generator med de tre faser.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvordan synkroniserer du en generator til tavlen?</summary>

Op på omdrejninger, spændingen op med magnetiseringen, kontrollér fasefølge, hold U 5–10 V over nettet, lad synkronoskopet dreje langsomt med uret, og kobl ind lige før kl. 12.
</details>

<details markdown="1"><summary>Du skruer op for magnetiseringen i paralleldrift. Hvad sker der?</summary>

Generatoren leverer mere reaktiv effekt og bliver overmagnetiseret. P og frekvens er uændrede, og strømmen stiger.
</details>

<details markdown="1"><summary>Hvad sker der, hvis du kobler ind ved kl. 6?</summary>

Spændingerne er i modfase, og forskellen er dobbelt fasespænding. Det giver et voldsomt strøm- og momentstød, der kan ødelægge aksel og kobling.
</details>

<details markdown="1"><summary>Hvorfor stiger frekvensen, når du kobler fra i labbet?</summary>

Statikken. Governoren har en faldende karakteristik, og uden last kører den på tomgangsdelen med højere frekvens.
</details>

<details markdown="1"><summary>Hvad er bakeffekt, og hvorfor er det farligt?</summary>

Generatoren går i motordrift og trækker effekt fra nettet. Drivmaskinen kan tage skade, og de andre generatorer overbelastes. Bakeffektrelæet kobler den fra.
</details>

<details markdown="1"><summary>Hvorfor skal magnetiseringen kunne holde strømmen oppe ved kortslutning?</summary>

Ellers falder strømmen, før beskyttelsen når at virke selektivt. Compound eller PMG holder magnetiseringen, selvom klemspændingen falder.
</details>

## 5 · Ved bordet i laboratoriet

Ølgod-momentbænk med frekvensomformerstyret drivmotor. Generatoren magnetiseres fra en DC-forsyning. Tangens pil mod nettet, så positiv P = levering til nettet.

1. **Opstart:** hovedafbryder, reset nødstop, indkobling, frigiv og kør.
2. **Synkronisering:** ca. 1.500 o/min, U til 400 V, kontrollér fasefølge, synkronoskopet langsomt med uret, U 5–10 V over, indkobling lige før kl. 12.
3. **Last:** op til 600 W med setpunktet, derefter 600 var med magnetiseringen. Notér P, Q, S, U, I og cos φ.
4. **Udkobling:** aflast til 100–150 W, kobl fra og observér statikken.

Sig højt, hvad du forventer, før du drejer på noget. Fx: "Nu skruer jeg op for setpunktet, så P stiger, men frekvensen holdes af nettet."

## 6 · Faldgruber

- Magnetiseringen brugt til at styre P.
- Koblet ind med generatoren langsommere end nettet.
- Koblet fra under last.
- Tangens pil mod generatoren, så P får forkert fortegn.
- Glemt at forklare forskellen på ø-drift og paralleldrift.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

I ø-drift bestemmer lasten P og Q, og generatoren efterreguleres for frekvens og spænding. Før indkobling til en tavle skal spænding, frekvens, fasevinkel og fasefølge passe. Generatoren skal være lidt hurtigere og lidt over i spænding, og man kobler ind lige før kl. 12. I paralleldrift styrer drivmaskinen P via lastvinklen, og magnetiseringen styrer Q. Statik sørger for, at generatorerne deler lasten stabilt. Aflast før udkobling, ellers overspeed eller bakeffekt.
</details>
</div>


## Emne: Frekvensomformer
Side: noter/el2/frekvensomformer.html
Halvlederkomponenter, styret ensretning, frekvensomformerens fire dele, PAM og PWM, U/f-styring, lineære og ulineære forbrugere, harmoniske og THD, DC-fordeling og reluktansmotoren.

### Noter

> **Kilder**
> UV 29–32 · SH s. 15–49 og 118–157 · FL1 kap. 6 · UV11 · UV2 · UV4 · Lab 8

Frekvensomformeren gør det muligt at styre en vekselstrømsmotors hastighed trinløst ved at **ændre frekvens og spænding sammen**. Prisen er et ikke-sinusformet strømoptag fra nettet (høj THDi) og højfrekvente spændingspulser på motoren.

## Halvlederkomponenter

| Komponent | Styring | Tænder | Slukker | Brug |
|---|---|---|---|---|
| Diode | Ingen | Når anoden er positiv i forhold til katoden | Når strømmen vender | Ustyret ensretter |
| Thyristor (SCR) | Gate-puls | Gate-puls + fremadspænding | Først når strømmen går i nul | Styret ensretter, softstarter, DC-drev |
| Triac | Gate | Begge retninger | Ved strømmens nulgennemgang | 1-faset AC-styring (dæmpere) |
| Transistor / IGBT / MOSFET | Gate/basis kontinuert | Når gaten er på | Når gaten slås fra | Vekselretter (PWM), choppere |

**Styret ensretning (thyristorbro):** tændvinklen α forsinker tændingen og sænker middelspændingen. For en 6-puls bro:

```
U_d = 1,35 · U_L · cos α
```

Ved α > 90° bliver U_d negativ, og broen kører som vekselretter (energi tilbage til nettet). To antiparallelle broer giver 4-kvadrantdrift af en DC-motor.

## Frekvensomformerens opbygning

1. **Ensretter:** typisk en ustyret 6-puls diodebro (B6). Laver pulserende DC.
2. **Mellemkreds:** kondensatorer (og ofte en DC-spole) udglatter. Spændingen er ≈ √2 · U_L, altså 540–565 V DC på et 400 V-net. Indeholder evt. også bremsechopper og bremsemodstand.
3. **Vekselretter (inverter):** 6 IGBT'er med friløbsdioder, der skifter mellemkredsspændingen ud på motorens tre faser.
4. **Styre- og reguleringsdel:** danner koblingsmønsteret, måler strøm og spænding og beskytter.

**PAM og PWM:** ved PAM varieres mellemkredsspændingen (chopper eller thyristorbro), og vekselretteren sætter frekvensen. Ved PWM er mellemkredsspændingen fast, og både spænding og frekvens dannes ved at variere pulsbredderne i et højfrekvent mønster (kHz). Motorens induktans udglatter strømmen til næsten sinus. Moderne drev er PWM.

## Hastighedsregulering af asynkronmotorer

```
n_2 = 60 · f / p · (1 − s)
```

Hastigheden kan ændres via polpartallet (polomkobling, faste trin), slippet (rotormodstand eller lavere statorspænding, som giver tab) eller frekvensen (frekvensomformer, bedst).

- **U/f-styring:** U holdes proportional med f op til 50 Hz, så fluxen og dermed momentet er konstant. Over 50 Hz kan U ikke stige mere, og der opstår feltsvækning med faldende moment.
- **Slipkompensation:** øger frekvensen med lasten, så hastigheden holdes.
- **Startkompensation / boost:** ekstra spænding ved lav frekvens for at klare spændingsfaldet i R1 og give startmoment.
- **Vektorstyring / DTC:** en motormodel i softwaren styrer flux og moment direkte, med en dynamik som en DC-motor.
- **Energibesparelse:** pumper og blæsere følger affinitetslovene (P ∝ n³). 20 % lavere hastighed giver ca. halv effekt.

<div class="m" data-m="uf"></div>

**Ulemper:** overharmoniske strømme i nettet, høje du/dt-pulser (lejestrømme, isolationsbelastning, EMC), krav om skærmet kabel og ofte RCD type B.

## Lineære og ulineære forbrugere

- **Lineær:** strømmen har samme form som spændingen (R, L, C og motorer direkte på nettet).
- **Ulineær:** strømmen trækkes i pulser. Det gælder ensrettere med kondensator (frekvensomformere, PC'er, LED-drivere, UPS). Diodebroen leder kun, når netspændingen er over kondensatorens spænding, så strømmen kommer i korte, høje spidser.

## Overharmoniske og THD

En periodisk, ikke-sinusformet kurve kan skrives som en sum af sinuskurver ved grundfrekvensen (50 Hz) og heltallige multipla af den (Fourier). En 6-puls ensretter giver harmoniske af orden h = 6k ± 1: 5., 7., 11., 13. osv. Der er ingen lige og ingen, der er delelige med 3, i en symmetrisk 3-lederforsyning.

```
THD_i = √(I_2² + I_3² + I_4² + …) / I_1 · 100 %
I_RMS = √(I_1² + I_2² + I_3² + …) = I_1 · √(1 + THD_i²)
S² = P² + Q² + D²        PF = P / S = cos φ_1 · I_1 / I_RMS
```

THDu defineres på samme måde med spændinger. Harmoniske strømme giver spændingsforvrængning gennem nettets impedans: U_h = I_h · h · X_net. **Derfor er THDu størst i svage net**, fx et skib i ø-drift på én generator.

D (Q_D) er forvrængningseffekten. cos φ (displacement) kan være næsten 1 på en frekvensomformer, mens den samlede effektfaktor PF er meget lavere.

<details markdown="1"><summary>Forudsig først: hvad sker der med I_RMS, hvis THDi er 100 %?</summary>

I_RMS = I_1 · √(1 + 1) = 1,41 · I_1. Kablet skal føre 41 % mere strøm end grundtonen alene, selvom den nyttige effekt er den samme. Skru på skyderne i modellen.
</details>

<div class="m" data-m="thd"></div>

**Konsekvenser:** opvarmning af kabler, transformere og motorer, overbelastet nul (3. harmoniske lægges sammen i N fra 1-fasede ikke-lineære laster), resonans med kompenseringskondensatorer, fejlfunktion i elektronik og RCD'er, og støj.

**Afhjælpning:** DC-spole eller AC-netspole i drevet, 12- eller 18-puls ensretter (fasedrejningstransformer), passive filtre, aktive filtre og Active Front End (IGBT-ensretter).

**Strømfortrængning (skin-effekt):** ved højere frekvens presses strømmen ud mod lederens overflade. Det giver større effektiv modstand og ekstra tab ved harmoniske.

## DC-fordelingssystemer (UV4)

Nyere skibe bruger DC-hovedfordeling. Generatorerne leverer via ensrettere til en fælles DC-skinne, og forbrugerne fødes via vekselrettere.

- **Fordele:** generatorerne skal ikke synkroniseres og kan køre ved variabel hastighed (bedste brændstoføkonomi), batterier kobles direkte på, og der skal bruges færre transformere.
- **Ulempe:** DC-kortslutninger er svære at afbryde, fordi der ingen nulgennemgang er. Det kræver halvlederbeskyttelse.

## Reluktansmotoren

Rotoren har ingen vikling og ingen magneter, kun jern formet så den magnetiske modstand (reluktans) er lav i én retning (d-aksen) og høj på tværs (q-aksen). Rotoren søger at stille sig, så reluktansen er mindst, og følger derfor drejefeltet synkront, uden slip.

- **Synkron reluktansmotor (SynRM):** almindelig 3-faset stator, kræver frekvensomformer. Ingen rotortab, så virkningsgraden er højere end en asynkronmotors, og rotor og lejer er køligere.
- **Switched reluctance (SR):** udprægede poler på både stator og rotor. Faserne tændes på skift ud fra rotorpositionen.
- **Ulempe:** lavere effektfaktor end en permanentmagnetmotor (rotoren skal magnetiseres fra statoren), og den kan ikke køre direkte på nettet.

## Lab 8 kort

Frekvensomformeren (local mode) driver reluktansmotoren, som belastes af Terco-momentbænken med DC-generator og modstandskasse. THD-meter Chauvin Arnoux CA8335, tangens pil mod frekvensomformeren. Målerapport.

1. 1.500 o/min. Mål I_RMS før og efter omformeren i tomgang, og forklar forskellen (pulseret netstrøm mod motorens magnetiseringsstrøm).
2. Tomgang, 1/3, 2/3 og 1/1 last: mål S, P, Q, Q_D, n og THDi før omformeren. Beregn η for omformer, motor og samlet.
3. Ved en valgt typisk lastgrad: mål de ulige harmoniske, beregn THDi og P1, og sammenlign med det målte.
4. 1.000 o/min ved 2/3 M_N: beregn virkningsgraderne igen.

```
η_FO = P_ud,FO / P_ind,FO        η_motor = M · ω / P_ud,FO        η_samlet = η_FO · η_motor
```

> **Mere til labøvelse 8**
> [Labnoterne](../../modeller/el2/lab8-noter.html?vis=noter) har hele forberedelsen og måleskemaet, [simulatoren](../../modeller/el2/lab8.html?vis=sim) lader dig øve opstillingen, og [Test dig selv](../../modeller/el2/lab8-noter.html?vis=test) har flere regneopgaver med trin-for-trin løsning.

<div class="genkald" markdown="1">
### Test dig selv

1. Nævn frekvensomformerens fire dele, og hvad hver gør.
2. Hvorfor holdes U/f konstant under 50 Hz?
3. Hvorfor giver en 6-puls ensretter ikke 3. harmoniske i et symmetrisk 3-ledernet?
4. Hvorfor kan cos φ være 0,98, mens PF kun er 0,7?

<details markdown="1"><summary>Svar</summary>

1. Ensretter (AC til pulserende DC), mellemkreds (udglatter og lagrer energi), vekselretter (IGBT'er danner motorens spænding og frekvens), styring (koblingsmønster, måling og beskyttelse).
2. Fluxen er proportional med U/f. Konstant flux giver konstant moment og undgår mætning ved lav frekvens.
3. 3. harmoniske er i fase i alle tre faser og har ingen vej tilbage uden nul. Ordenerne bliver 6k ± 1.
4. cos φ måler kun vinklen for grundtonen. PF medregner også, at I_RMS er større end I_1 på grund af de harmoniske.
</details>
</div>

### Formler

### Ensretter

| Formel | Bemærkning |
|---|---|
| U_d = 1,35 · U_L · cos α | 6-puls, styret |
| U_DC ≈ √2 · U_L | Ustyret, 540–565 V på et 400 V net |

### Hastighed

| Formel | Bemærkning |
|---|---|
| n_2 = 60 · f / p · (1 − s) | Asynkronmotor |
| n = 60 · f / p | Reluktansmotor (SynRM), intet slip |
| U / f = konstant | Op til 50 Hz |
| P ∝ n³ | Pumper og blæsere |

### Harmoniske

| Formel | Bemærkning |
|---|---|
| h = 6k ± 1 | 6-puls: 5, 7, 11, 13 … |
| THD_i = √(Σ I_h²) / I_1 · 100 % | h ≥ 2 |
| THD_u = √(Σ U_h²) / U_1 · 100 % | h ≥ 2 |
| I_RMS = I_1 · √(1 + THD_i²) | THD_i som decimaltal |
| U_h = I_h · h · X_net | Størst i svage net |

### Effekt og effektfaktor

| Formel | Bemærkning |
|---|---|
| S = √3 · U · I_RMS | 3-faset |
| P = √3 · U · I_1 · cos φ_1 | Kun grundtonen giver nyttig effekt (sinusformet spænding) |
| S² = P² + Q² + D² | D er forvrængningseffekten |
| PF = P / S = cos φ_1 · I_1 / I_RMS | cos φ_1 gælder kun grundtonen |

### Virkningsgrader (Lab 8)

| Formel | Bemærkning |
|---|---|
| η_FO = P_{ud,FO} / P_{ind,FO} | Frekvensomformer |
| η_motor = M · ω / P_{ud,FO} | ω = 2π · n / 60 |
| η_samlet = η_FO · η_motor | |


## Emne: Guide til eksamen: Frekvensomformer
Side: noter/el2/frekvensomformer-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, samt de spørgsmål du kan forvente, og hvad du skal vise ved bordet i laboratoriet.

### Noter

> **Sådan foregår eksamen**
> Individuel mundtlig fremlæggelse på baggrund af en praktisk prøve i stærkstrømslaboratoriet. Egne noter og rapporter må ikke medbringes, så alt herunder skal sidde i hovedet.

Hvis du kun når én ting: kunne tegne frekvensomformerens fire dele og forklare, hvorfor den trækker en pulseret strøm fra nettet med høj THDi, mens motoren får en næsten sinusformet strøm.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | U_DC ≈ √2 · U_L ≈ 540–565 V | Mellemkredsen på et 400 V-net |
| 2 | U_d = 1,35 · U_L · cos α | Styret 6-puls thyristorbro |
| 3 | n_2 = 60 · f / p · (1 − s) | Hastighed |
| 4 | U / f = konstant op til 50 Hz | Konstant flux og moment |
| 5 | P ∝ n³ | Pumper og blæsere (affinitetslovene) |
| 6 | h = 6k ± 1 | 6-puls: 5., 7., 11., 13. harmoniske |
| 7 | THD_i = √(Σ I_h²) / I_1 · 100 % | Strømforvrængning |
| 8 | I_RMS = I_1 · √(1 + THD²) | Den faktiske strøm |
| 9 | S² = P² + Q² + D², PF = cos φ_1 · I_1 / I_RMS | Effekter med harmoniske |
| 10 | η_samlet = η_FO · η_motor | Lab 8 |

> **Fælden**
> cos φ og effektfaktoren PF er **ikke** det samme ved harmoniske. En frekvensomformer kan have cos φ ≈ 1 og PF på 0,7.

## 2 · Det du skal kunne forklare

### Halvlederne

| Komponent | Tænder | Slukker |
|---|---|---|
| Diode | Når anoden er positiv | Når strømmen vender |
| Thyristor | Gate-puls + fremadspænding | Når strømmen går i nul |
| Triac | Gate, begge retninger | Ved nulgennemgang |
| IGBT/MOSFET | Når gaten er på | Når gaten slås fra |

**Pointe:** kun transistorer (IGBT) kan slukkes aktivt, derfor bruges de i vekselretteren.

**Styret ensretning:** tændvinklen α sænker middelspændingen. Over 90° bliver U_d negativ, og broen sender energi tilbage til nettet.

### De fire dele

1. **Ensretter:** 6-puls diodebro, laver pulserende DC.
2. **Mellemkreds:** kondensatorer (og DC-spole) udglatter til ca. 540–565 V DC. Evt. bremsechopper.
3. **Vekselretter:** 6 IGBT'er med friløbsdioder danner motorens spænding og frekvens.
4. **Styring:** koblingsmønster, måling og beskyttelse.

**PWM:** fast mellemkredsspænding, og pulsbredderne varieres i et kHz-mønster. Motorens induktans udglatter strømmen til næsten sinus.

### Hastighedsregulering

**Pointe:** U/f holdes konstant op til 50 Hz, så fluxen og momentet er konstant. Over 50 Hz feltsvækning.

**Hvorfor:** fluxen ∝ U / f. Lav frekvens med fuld spænding ville mætte motoren. Boost ved lav frekvens kompenserer spændingsfaldet i R1. Vektorstyring styrer flux og moment direkte.

**Energi:** pumper og blæsere: 20 % lavere hastighed giver ca. halv effekt (0,8³ = 0,51).

### Lineære og ulineære forbrugere

**Pointe:** en ensretter med kondensator leder kun, når netspændingen er højere end kondensatorens. Strømmen kommer i korte, høje pulser.

### Harmoniske og THD

**Pointe:** den pulserede strøm kan skrives som grundtonen plus harmoniske. En 6-puls ensretter giver 5., 7., 11., 13. osv.

**Hvorfor ingen 3.:** i et symmetrisk 3-ledernet er 3. harmoniske i fase i alle faser og har ingen vej uden nul.

**Hvorfor THDu er størst i svage net:** U_h = I_h · h · X_net. Et skib i ø-drift på én generator har stor X_net.

**Konsekvenser:** opvarmning, overbelastet nul (fra 1-fasede ulineære laster), resonans med kompenseringskondensatorer, fejl i elektronik og RCD'er.

**Afhjælpning:** DC- eller AC-spole, 12- eller 18-puls ensretter, passive og aktive filtre, Active Front End.

### Ulemper ved frekvensomformere

Harmoniske i nettet, høje du/dt-pulser (lejestrømme, isolationsbelastning, EMC), skærmet kabel og RCD type B.

### DC-fordeling og reluktansmotor

- **DC-fordeling om bord:** ingen synkronisering, generatorer på variabel hastighed, batterier direkte på skinnen. Ulempe: DC-kortslutninger er svære at afbryde.
- **Reluktansmotor (SynRM):** rotor af formet jern uden vikling og magneter. Kører synkront uden slip og uden rotortab, så virkningsgraden er høj. Kræver frekvensomformer og har lavere effektfaktor end en PM-motor.

## 3 · Det du skal kunne tegne

1. **Blokdiagrammet:** ensretter, mellemkreds, vekselretter, styring og motor.
2. **Netstrømmen** før omformeren: to korte pulser pr. halvperiode.
3. **PWM-spændingen** og den udglattede motorstrøm.
4. **U/f-kurven** med knæk ved 50 Hz og boost ved lav frekvens.
5. **Effektflowet** i Lab 8 med η_FO og η_motor.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvorfor er I_RMS før omformeren anderledes end efter?</summary>

Før omformeren er strømmen pulseret og rig på harmoniske. Efter er den næsten sinusformet, og i tomgang er den mest motorens magnetiseringsstrøm, som omformeren leverer fra mellemkredsen. Den reaktive strøm går ikke gennem nettet.
</details>

<details markdown="1"><summary>I_5 = 20 %, I_7 = 14 %, I_11 = 9 %, I_13 = 7 %. Hvad er THDi?</summary>

√(400 + 196 + 81 + 49) = √726 = 26,9 %.
</details>

<details markdown="1"><summary>Hvorfor skal der RCD type B efter en frekvensomformer?</summary>

En jordfejl efter ensretteren kan give glat DC-fejlstrøm, som en type A ikke kan se.
</details>

<details markdown="1"><summary>Hvorfor sparer en frekvensomformer energi på en pumpe?</summary>

Effekten følger n³. I stedet for at drøvle flowet med en ventil sænkes hastigheden, og 20 % lavere hastighed giver ca. halv effekt.
</details>

<details markdown="1"><summary>Hvad er fordelen ved en reluktansmotor?</summary>

Ingen rotorvikling og intet slip, så ingen rotortab. Højere virkningsgrad og køligere lejer end en asynkronmotor.
</details>

<details markdown="1"><summary>Hvordan nedbringer man harmoniske fra en frekvensomformer?</summary>

DC- eller netspole, 12- eller 18-puls ensretter med fasedrejningstransformer, passive eller aktive filtre, eller Active Front End.
</details>

## 5 · Ved bordet i laboratoriet

Frekvensomformeren i local mode driver reluktansmotoren, belastet af Terco-momentbænken med DC-generator og modstandskasse. THD-meter CA8335, tangens pil mod omformeren.

1. **1.500 o/min:** mål I_RMS før og efter omformeren i tomgang og forklar forskellen.
2. **Tomgang til fuld last:** S, P, Q, Q_D, n og THDi før omformeren. Beregn η_FO, η_motor og η_samlet.
3. **Harmoniske:** mål de ulige harmoniske og regn THDi selv.
4. **1.000 o/min:** virkningsgraderne igen.

## 6 · Faldgruber

- cos φ og PF blandet sammen.
- Harmoniske lagt sammen lineært i stedet for kvadratisk.
- Påstået at 3. harmoniske dominerer fra en 3-faset 6-puls ensretter.
- η_motor regnet uden at omregne n til ω (ω = 2π · n / 60).
- Mellemkredsspændingen sat til 400 V.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Frekvensomformeren ensretter nettet til ca. 560 V DC, udglatter i mellemkredsen og danner med IGBT'er og PWM en spænding med variabel frekvens til motoren. U/f holdes konstant op til 50 Hz, så momentet er konstant. Fordi ensretteren kun leder i korte pulser, trækker den en strøm med 5., 7., 11. og 13. harmoniske. THDi måler forvrængningen, og den samlede strøm er I_1 gange kvadratroden af 1 plus THD². Harmoniske giver varme, belastet nul og spændingsforvrængning, størst i svage net som et skib i ø-drift. Reluktansmotoren kører synkront uden rotortab og kræver en frekvensomformer.
</details>
</div>


## Emne: Tilstandsbaseret vedligehold
Side: noter/el2/vedligehold.html
Selvstudie. Korrektiv, forebyggende og tilstandsbaseret vedligehold, termografering af el-anlæg og partielle udladninger i højspændingsudstyr.

### Noter

> **Kilder**
> Selvstudie med obligatorisk opgave · UV10 og UV3
> UV3 og UV10 var ikke med i materialet, så afsnittet bygger på kursets emneliste og standardteori. Tjek det mod UV-materialet.

I stedet for at udskifte eller efterse til faste tider **måles udstyrets faktiske tilstand, og der gribes ind, når målingerne viser en udvikling.** Det sparer unødige stop og fanger fejl, før de bliver til havari.

## Tre strategier

| Strategi | Hvornår gribes ind | Eksempel |
|---|---|---|
| Korrektiv (havari) | Når det er gået i stykker | Ikke-kritiske småmotorer |
| Forebyggende (tidsbaseret) | Efter fast interval eller driftstimer | Olieskift, lejeskift |
| Tilstandsbaseret (CBM) | Når målinger viser en tendens | Termografi, PD, vibration, isolationsmåling |

Typiske målinger på el-anlæg: termografi, partielle udladninger, isolationsmodstand (megger, polarisationsindeks), vibrationsanalyse på motorer, strømsignaturanalyse og olieanalyse på transformere.

<details markdown="1"><summary>Forudsig først: hvilken strategi passer til styremaskinens pumpemotor, og hvilken til en lille ventilator i et lagerrum?</summary>

Styremaskinen er kritisk, så den skal have tilstandsbaseret (eller mindst forebyggende) vedligehold. Ventilatoren er billig og ikke kritisk, så korrektiv vedligehold er fornuftigt: skift den, når den står af.
</details>

## Termografering

Et IR-kamera viser overfladetemperaturen. Dårlige forbindelser, overbelastede ledere, ubalance mellem faser og defekte sikringer bliver varmere end omgivelserne.

- **Mål under belastning**, helst over 40 % af nominel last, fordi opvarmningen stiger med I².
- **Sammenlign** samme punkt på de tre faser (ΔT mellem faser) og mod referencen eller omgivelsen.
- **Emissivitet:** blanke metaloverflader reflekterer og viser en forkert (for lav) temperatur. Indstil emissiviteten, eller mål på isolering, tape eller maling.
- **Tavlelåger** skal ofte åbnes, fordi IR ikke går gennem glas og plast. Det kræver sikkerhed for arbejde nær spændingsførende dele, eller IR-vinduer.
- **Rapport:** IR-billede og normalfoto, last, ΔT, vurdering af alvoren og anbefalet handling.

> **Faldgrube**
> En blank kobberskinne kan se kold ud på kameraet, selvom den er varm. Det er emissiviteten, ikke temperaturen.

<details markdown="1"><summary>Prøv selv: en forbindelse er 15 K varmere end de to andre faser ved 30 % last. Hvor varm ville den ca. være ved fuld last?</summary>

Opvarmningen følger I². Fra 30 % til 100 % stiger I² med (1 / 0,3)² ≈ 11. ΔT bliver altså ca. 11 · 15 ≈ 165 K. Derfor skal man måle ved høj last, eller regne op, før man vurderer alvoren.
</details>

## Partielle udladninger (PD)

Små elektriske udladninger, der kun delvist bryder isolationen igennem. De opstår typisk i luftlommer i støbt isolation, på overflader (krybestrømme) eller som korona ved skarpe kanter. PD nedbryder isolationen gradvist og ender i et fuldt gennemslag.

- Relevant for højspændingsudstyr: generatorer og motorer på 3,3–11 kV om bord, kabler, transformere og tavler.
- Måles online med HF-strømtransformere, koblingskondensatorer, TEV-sensorer (transient earth voltage) eller ultralyd.
- **Udviklingen over tid (trending) er vigtigere end en enkelt måling.**

<div class="genkald" markdown="1">
### Test dig selv

1. Hvad er forskellen på forebyggende og tilstandsbaseret vedligehold?
2. Hvorfor skal termografering ske ved høj last?
3. Hvorfor kan en blank overflade vise for lav temperatur?
4. Hvorfor er trending vigtigere end én PD-måling?

<details markdown="1"><summary>Svar</summary>

1. Forebyggende sker efter et fast interval uanset tilstand. Tilstandsbaseret sker, når målinger viser, at tilstanden er ved at blive dårligere.
2. Varmeudviklingen følger I², så fejl ved lav last ser små ud.
3. Den har lav emissivitet og reflekterer omgivelsernes stråling i stedet for at udsende sin egen.
4. Niveauet afhænger af udstyret og målemetoden. Det er en stigning over tid, der viser, at isolationen nedbrydes.
</details>
</div>

### Formler

### Termografering

| Formel | Bemærkning |
|---|---|
| P = I² · R | Varmen i en dårlig forbindelse |
| ΔT_2 = ΔT_1 · (I_2 / I_1)² | Omregning til en anden last. Mål helst over 40 % last |

### Isolationsmåling

| Formel | Bemærkning |
|---|---|
| PI = R_10 / R_1 | Polarisationsindeks: isolationsmodstand efter 10 minutter og 1 minut |


## Emne: Guide til eksamen: Tilstandsbaseret vedligehold
Side: noter/el2/vedligehold-eksamen.html
Det du skal kunne forklare, samt de spørgsmål du kan forvente, og hvordan du kobler emnet til resten af faget.

### Noter

> **Selvstudie**
> Emnet er selvstudie med obligatorisk opgave. UV3 og UV10 var ikke med i materialet, så tjek tallene mod UV-materialet. Til eksamen kommer det typisk som en kobling: "hvordan ville du finde fejlen, før den bliver til havari?"

Hvis du kun når én ting: kunne forklare forskellen på de tre vedligeholdsstrategier, og hvordan man termograferer en tavle rigtigt.

## 1 · Det vigtigste at huske

| Emne | Det skal du kunne sige |
|---|---|
| Strategier | Korrektiv (når det går i stykker), forebyggende (fast interval), tilstandsbaseret (når målinger viser en tendens) |
| Termografi | Mål over ca. 40 % last, sammenlign faserne, pas på emissiviteten |
| Opvarmning | Følger I², så 30 % last viser kun ca. 1/11 af opvarmningen ved fuld last |
| PD | Små udladninger i isolationen på HS-udstyr (3,3–11 kV), måles online, trending er vigtigst |
| Andre målinger | Isolationsmodstand (megger, polarisationsindeks), vibration, strømsignatur, olieanalyse |

## 2 · Det du skal kunne forklare

### De tre strategier

**Pointe:** tilstandsbaseret vedligehold måler den faktiske tilstand og griber ind, når målingerne viser en udvikling.

**Hvorfor:** det sparer unødige stop og udskiftninger, og det fanger fejl, før de bliver til havari. Korrektiv vedligehold er fint til billige, ikke-kritiske ting. Kritisk udstyr som styremaskinen skal have tilstandsbaseret eller forebyggende vedligehold.

### Termografering

**Pointe:** dårlige forbindelser, overbelastede ledere, faseubalance og defekte sikringer bliver varmere end omgivelserne.

**Sådan gør du det rigtigt:**

1. Mål under belastning, helst over 40 %, fordi opvarmningen følger I².
2. Sammenlign samme punkt på tre faser (ΔT mellem faser).
3. Indstil emissiviteten, eller mål på tape, maling eller isolering. Blanke metaloverflader viser for lav temperatur.
4. Åbn lågerne (IR går ikke gennem glas og plast), og overhold reglerne for arbejde nær spændingsførende dele. Eller brug IR-vinduer.
5. Rapportér med IR-billede, normalfoto, last, ΔT, vurdering og anbefalet handling.

### Partielle udladninger

**Pointe:** små udladninger, der kun delvist bryder isolationen igennem, i luftlommer, på overflader eller som korona. De nedbryder isolationen og ender i gennemslag.

**Hvorfor trending:** niveauet afhænger af udstyr og målemetode. Det er stigningen over tid, der viser nedbrydningen.

## 3 · Koblinger til resten af faget

- **Generatorer og motorer:** isolationsklasser, hvor 8–10 °C over grænsen halverer levetiden. Termografi og PD fanger det.
- **Trefaset belastning:** faseubalance ses som forskel i temperatur mellem faserne.
- **Harmoniske:** ekstra opvarmning af kabler, transformere og nul kan ses med termografi.
- **IT-net om bord:** isolationsovervågningen (IMD) er i sig selv en form for tilstandsovervågning.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvad er forskellen på forebyggende og tilstandsbaseret vedligehold?</summary>

Forebyggende sker efter et fast interval uanset tilstand. Tilstandsbaseret sker, når målinger viser, at tilstanden er ved at blive dårligere.
</details>

<details markdown="1"><summary>En forbindelse er 15 K varmere end de andre ved 30 % last. Er det alvorligt?</summary>

Opvarmningen følger I². Ved fuld last bliver den ca. (1/0,3)² ≈ 11 gange større, altså ca. 165 K. Det er alvorligt og skal udbedres.
</details>

<details markdown="1"><summary>Hvorfor viser en blank kobberskinne for lav temperatur?</summary>

Den har lav emissivitet og reflekterer omgivelsernes stråling i stedet for at udsende sin egen.
</details>

<details markdown="1"><summary>Hvor giver PD-måling mening om bord?</summary>

På højspændingsudstyr: generatorer, motorer, kabler, transformere og tavler på 3,3–11 kV.
</details>

<details markdown="1"><summary>Hvilke målinger ville du bruge på en vigtig elmotor?</summary>

Vibrationsanalyse (lejer), termografi (forbindelser og opvarmning), isolationsmodstand og strømsignaturanalyse (rotorstave og belastning).
</details>

## 5 · Faldgruber

- Termograferet ved lav last og konkluderet, at alt er fint.
- Glemt emissiviteten.
- Én PD-måling brugt som facit i stedet for trending.
- Sagt at tilstandsbaseret vedligehold altid er bedst. Til billigt, ikke-kritisk udstyr er korrektiv fin.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Vedligehold kan være korrektivt, forebyggende efter faste intervaller eller tilstandsbaseret, hvor man måler den faktiske tilstand og griber ind ved en tendens. På el-anlæg bruges termografi, partielle udladninger, isolationsmodstand, vibration og olieanalyse. Termografi skal ske ved høj last, fordi opvarmningen følger I², med sammenligning mellem faserne og korrekt emissivitet. Partielle udladninger nedbryder isolationen i højspændingsudstyr, og det er udviklingen over tid, der tæller.
</details>
</div>


## Emne: Lysteknik
Side: noter/el2/lys.html
Selvstudie. Lysstrøm, lysstyrke, belysningsstyrke og luminans, afstandskvadratloven og cosinusloven, rumbelysning og lyskilderne fra glødelampe til LED.

### Noter

> **Kilder**
> Selvstudie med obligatorisk opgave og lysquiz på Wiseflow · UV3 og UV10
> UV-materialet var ikke med i materialet, så afsnittet bygger på kursets emneliste og standardteori. Tjek det mod UV-materialet.

Lysteknik handler om at beskrive, hvor meget lys en kilde giver, hvordan det fordeler sig, og hvor meget der rammer arbejdsfladen.

## Grundbegreber

| Størrelse | Symbol | Enhed | Betydning |
|---|---|---|---|
| Lysstrøm | Φ | lumen (lm) | Den samlede synlige lysmængde fra kilden |
| Lysstyrke | I | candela (cd) = lm/sr | Lysstrøm pr. rumvinkel i en bestemt retning |
| Belysningsstyrke | E | lux (lx) = lm/m² | Lysstrøm, der rammer en flade |
| Luminans | L | cd/m² | Hvor lys en flade ser ud for øjet |
| Lysudbytte | η | lm/W | Lysstrøm pr. tilført effekt (effektivitet) |

Candela er SI-grundenhed: stråling ved 540 THz (grønt lys, hvor øjet er mest følsomt) med 1/683 W pr. steradian.

## Fotometriske love

**Afstandskvadratloven** (punktformig kilde, lyset rammer vinkelret):

```
E = I / r²
```

**Cosinusloven** (lyset rammer fladen skråt med vinklen α fra fladens normal):

```
E = I · cos α / r²        E_vandret = I · cos³α / h²
```

Den sidste form bruges, når lampen hænger i højden h over et vandret bord: r = h / cos α, så r² = h² / cos²α.

<details markdown="1"><summary>Forudsig først: lampen hejses fra 2 m til 4 m over bordet. Hvad sker der med E lige under lampen?</summary>

Den falder til en fjerdedel, fordi E = I / h². Prøv i modellen, og se også hvordan E falder, når du går til siden.
</details>

<div class="m" data-m="lys"></div>

**Gennemsnitlig belysning i et rum:**

```
E_m = n · Φ · UF · MF / A
```

n er antal lyskilder, UF udnyttelsesfaktoren (hvor meget af lyset der når arbejdsfladen), MF vedligeholdelsesfaktoren (snavs og aldring) og A arealet.

### Gennemregnet eksempel

Et værksted på 60 m² har 12 armaturer med 4.000 lm hver. UF = 0,6 og MF = 0,8. Hvad er E_m? Regn først.

<details markdown="1"><summary>Vis udregning</summary>

E_m = 12 · 4.000 · 0,6 · 0,8 / 60 = 23.040 / 60 = 384 lx.
</details>

## Lyskilder

| Lyskilde | Princip | Lysudbytte | Bemærkninger |
|---|---|---|---|
| Glødelampe/halogen | Termisk stråler | Ca. 10–25 lm/W | Ra = 100, kort levetid |
| Lysstofrør | Gasudladning i kviksølvdamp. UV omdannes i et fluorescerende lag | Ca. 60–100 lm/W | Kræver forkobling (spole + starter eller elektronisk). Lav cos φ med konventionel spole, derfor kompenseringskondensator (lysrørspanel 09 i labbet) |
| LED | Halvlederdiode | Ca. 100–200 lm/W | Lang levetid, dæmpbar. Driveren er en ulineær last og giver harmoniske strømme |

- **Farvetemperatur (K):** varmhvid ca. 2.700–3.000 K, neutral 4.000 K, dagslys 5.000–6.500 K.
- **Farvegengivelse (Ra/CRI):** 0–100. Mindst 80 på arbejdspladser.

> **Stroboskopeffekt**
> Lys, der flimrer med 100 Hz, kan få roterende maskiner til at se stillestående ud. Det er farligt i et maskinrum. Undgås med elektronisk forkobling eller ved at fordele armaturerne på tre faser.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvad er forskellen på lumen, candela og lux?
2. Hvorfor indgår cos³α og ikke cos α, når lampen hænger over et vandret bord?
3. Hvorfor har et lysstofrør med konventionel forkobling dårlig cos φ?
4. Hvordan undgår man stroboskopeffekt i et maskinrum?

<details markdown="1"><summary>Svar</summary>

1. Lumen er den samlede lysmængde, candela er lysstyrken i én retning (lm pr. steradian), og lux er hvor meget lys der rammer en flade (lm/m²).
2. Én cos α kommer fra den skrå indfaldsvinkel. De to andre kommer fra, at afstanden r er større end h: r² = h² / cos²α.
3. Forkoblingsspolen er en induktiv last, der trækker reaktiv strøm.
4. Elektronisk forkobling (højfrekvent drift) eller ved at fordele armaturerne på tre faser, så flimmeret ikke er i takt.
</details>
</div>

### Formler

### Enheder

| Formel | Bemærkning |
|---|---|
| 1 cd = 1 lm/sr | Lysstyrke I |
| 1 lx = 1 lm/m² | Belysningsstyrke E |
| η = Φ / P | Lysudbytte i lm/W |

### Punktkilde

| Formel | Bemærkning |
|---|---|
| E = I / r² | Vinkelret indfald |
| E = I · cos α / r² | Skråt indfald |
| E_vandret = I · cos³α / h² | Lampe i højden h |

### Rumbelysning

| Formel | Bemærkning |
|---|---|
| E_m = n · Φ · UF · MF / A | Middelbelysningsstyrke |
| n = E_m · A / (Φ · UF · MF) | Antal lamper |


## Emne: Guide til eksamen: Lysteknik
Side: noter/el2/lys-eksamen.html
De vigtigste formler og begreber, det du skal kunne forklare, og de spørgsmål du kan forvente til lysquizzen og eksamen.

### Noter

> **Selvstudie**
> Emnet er selvstudie med obligatorisk opgave og lysquiz på Wiseflow. UV3 og UV10 var ikke med i materialet, så tjek tallene mod UV-materialet.

Hvis du kun når én ting: kunne skelne lumen, candela og lux, og regne E = I · cos³α / h².

## 1 · De vigtigste formler og enheder

| # | Formel eller enhed | Hvornår |
|---|---|---|
| 1 | Lysstrøm Φ i lumen (lm) | Al lyset fra kilden |
| 2 | Lysstyrke I i candela (cd = lm/sr) | Lyset i én retning |
| 3 | Belysningsstyrke E i lux (lx = lm/m²) | Lyset, der rammer en flade |
| 4 | Luminans L i cd/m² | Hvor lys en flade ser ud |
| 5 | Lysudbytte η = Φ / P i lm/W | Effektivitet |
| 6 | E = I / r² | Vinkelret indfald |
| 7 | E = I · cos α / r² | Skråt indfald |
| 8 | E_vandret = I · cos³α / h² | Lampe i højden h over et bord |
| 9 | E_m = n · Φ · UF · MF / A | Rumbelysning |

> **Fælden**
> I cos³α / h² bruges **højden** h, ikke den skrå afstand r. Bruger du r, er det kun cos α.

## 2 · Det du skal kunne forklare

### Begreberne

**Pointe:** lumen er al lyset, candela er lyset i én retning, lux er lyset pr. kvadratmeter på fladen, og luminans er det, øjet ser.

**Eksempel:** to lamper med samme lumen kan give forskellig lux på bordet, hvis den ene samler lyset i en kegle (høj candela nedad).

### Afstand og vinkel

**Pointe:** E falder med afstanden i anden, og når lyset rammer skråt, fordeles det over et større areal.

**Hvorfor cos³α:** én cos α fra den skrå indfaldsvinkel og to fra, at r² = h² / cos²α.

**Tal:** 1.000 cd i 2 m højde giver 250 lx lige under og 128 lx 1,5 m til siden.

### Rumbelysning

**Pointe:** E_m = n · Φ · UF · MF / A. UF er den del af lyset, der når arbejdsfladen, MF tager højde for snavs og aldring.

**Tal:** 12 armaturer à 4.000 lm, UF 0,6, MF 0,8 på 60 m² giver 384 lx.

### Lyskilderne

| Lyskilde | lm/W | Det skal du kunne sige |
|---|---|---|
| Glødelampe/halogen | 10–25 | Termisk stråler, Ra = 100, kort levetid |
| Lysstofrør | 60–100 | Kræver forkobling, lav cos φ med spole, derfor kondensator |
| LED | 100–200 | Lang levetid, dæmpbar, driveren er en ulineær last |

- **Farvetemperatur:** varmhvid 2.700–3.000 K, neutral 4.000 K, dagslys 5.000–6.500 K.
- **Ra:** mindst 80 på arbejdspladser.

### Stroboskopeffekt

**Pointe:** lys, der flimrer med 100 Hz, kan få roterende maskiner til at se stillestående ud. Farligt i maskinrum.

**Afhjælpning:** elektronisk forkobling eller armaturer fordelt på tre faser.

## 3 · Koblinger til resten af faget

- **Lysstofrør** med konventionel forkobling er en induktiv last, som fasekompenseres (lysrørspanel 09 i labbet).
- **LED-drivere** er ulineære laster, der giver harmoniske og kan overbelaste nullen.
- **Trefaset fordeling** af armaturer mod stroboskopeffekt.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvad er forskellen på lumen og lux?</summary>

Lumen er hele lysmængden fra kilden. Lux er lumen pr. kvadratmeter, der rammer en flade.
</details>

<details markdown="1"><summary>Lampen hejses fra 2 m til 4 m. Hvad sker der med E under lampen?</summary>

Den falder til en fjerdedel, fordi E = I / h².
</details>

<details markdown="1"><summary>Hvorfor har lysstofrør med spole dårlig cos φ, og hvad gør man ved det?</summary>

Forkoblingsspolen er induktiv og trækker reaktiv strøm. Man sætter en kompenseringskondensator på, eller bruger elektronisk forkobling.
</details>

<details markdown="1"><summary>Hvorfor er LED-belysning et problem for nullen?</summary>

Driverne er ulineære og giver 3. harmoniske, som er i fase i alle tre faser og lægges sammen i nullen.
</details>

<details markdown="1"><summary>Hvad er candela defineret ud fra?</summary>

Stråling ved 540 THz (grønt lys, hvor øjet er mest følsomt) med 1/683 W pr. steradian.
</details>

## 5 · Faldgruber

- Lumen, candela og lux blandet sammen.
- r brugt i stedet for h i cos³α-formlen.
- MF glemt i rumbelysningen.
- Stroboskopeffekt forklaret som "flimmer, der er irriterende" i stedet for en sikkerhedsrisiko ved roterende maskiner.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Lysstrøm i lumen er al lyset fra kilden, lysstyrke i candela er lyset i én retning, og belysningsstyrke i lux er lyset pr. kvadratmeter på en flade. E falder med afstanden i anden og med cos α ved skråt indfald, og for en lampe over et bord er E = I cos³α / h². Rumbelysning regnes som antal gange lumen gange UF og MF delt med arealet. LED har det højeste lysudbytte, men driveren giver harmoniske. Lysstofrør med spole skal kompenseres, og flimmer på 100 Hz giver stroboskopeffekt ved roterende maskiner.
</details>
</div>


## Emne: Samlet formelsamling
Side: noter/el2/formelsamling.html
Alle formler fra Elektroteknik 2 samlet på ét sted og ordnet efter emne. God til repetition og til at slå op i, når du regner opgaver.

### Formler

> **Husk**
> Formelsamlingen er til opslag. Til eksamen må du kun have lærebøger og UV-materialer med, ikke egne noter.

## 3-faset vekselstrøm

| Formel | Bemærkning |
|---|---|
| U_L = √3 · U_f | Stjerne |
| I_L = √3 · I_f | Trekant |
| P = √3 · U_L · I_L · cos φ | Altid netværdier |
| Q = √3 · U_L · I_L · sin φ | |
| S² = P² + Q² | Uden harmoniske |
| Z_Δ = 3 · Z_Y | Samme effekt |
| P = 3 · W | 1 wattmeter, kun symmetrisk last |
| U_N'N = (U_1·Y_1 + U_2·Y_2 + U_3·Y_3) / (Y_1 + Y_2 + Y_3) | Forskudt stjernepunkt uden nul |
| P = W1 + W2 | Aron, 3-leder, vilkårlig last |
| Q = √3 · (W_b − W_a) | Aron, kun symmetrisk last |
| X_L = 2πfL, X_C = 1 / (2πfC) | Reaktans |

## Synkronmaskinen

| Formel | Bemærkning |
|---|---|
| n = 60 · f / p | p = polpar |
| E = 4,44 · f · N · Φ · k_w | |
| E = U + jX_s · I | Pr. fase |
| P = 3 · E · U_f · sin δ / X_s | Lastvinkel δ |
| S_f = (f_tomgang − f_fuldlast) / f_N · 100 % | Frekvensstatik |
| S_u = (U_tomgang − U_fuldlast) / U_N · 100 % | Spændingsstatik |

## Asynkronmotoren

| Formel | Bemærkning |
|---|---|
| s = (n_1 − n_2) / n_1 | |
| n_1 = 60 · f / p | Synkron hastighed |
| f_2 = s · f_1 | Rotorfrekvens |
| P_Cu2 = s · P_δ | P_δ = luftgabseffekt |
| P_mek = (1 − s) · P_δ | |
| M = 9,55 · P_2 / n | Nm, W, o/min |
| η = P_2 / P_1 | |
| R_fase = R_mål / 2 | Y, målt mellem to klemmer |
| R_fase = 3 / 2 · R_mål | Δ, målt mellem to klemmer |
| Q_C = P · (tan φ_1 − tan φ_2) | Kompensering |
| C_Y = Q_C / (3 · ω · U_f²) | C_Δ = C_Y / 3 |

## Transformeren

| Formel | Bemærkning |
|---|---|
| n = U_1 / U_2 = N_1 / N_2 = I_2 / I_1 | |
| Z' = n² · Z | Henføring til primær |
| I_N = S_N / (√3 · U_N) | |
| R_Fe = U_f² / P_0,fase, X_h = U_f² / Q_0,fase | Tomgangsforsøg |
| P_0 = P_0N · (U / U_N)² | Tomgangsforsøg |
| Z_1 = U_1k,f / I_1N, R_1 = Z_1 cos φ_k, X_1 = Z_1 sin φ_k | Kortslutningsforsøg |
| e_k = U_1k / U_1N · 100 % | e_k² = e_r² + e_x² |
| η = P_2 / (P_2 + P_0 + x² · P_k) | x = I / I_N |
| x_ηmax = √(P_0 / P_k) | |
| ΔU ≈ I · (R cos φ + X sin φ) | DS/HD 60364 |
| ε ≈ x · (e_r cos φ + e_x sin φ) | Procent |

## Kortslutning

| Formel | Bemærkning |
|---|---|
| I_k3 = I_N · 100 / e_k | Stiv forsyning |
| I_k2 = (√3 / 2) · I_k3 | |
| S_A / S_B = (S_NA · e_kB) / (S_NB · e_kA) | Paralleldrift af transformere |
| i_p = κ · √2 · I_k | Stødstrøm, κ ≤ 2 |

## Jording og installation

| Formel | Bemærkning |
|---|---|
| (R_max − R_min) / R_min · 100 % ≤ 3 % | 55/60/65 % af a = 5 · d |
| R_x = R_2 · R_3 / R_4 | Wheatstone-bro |
| ΔU = b · I_B · (R cos φ + X sin φ) | b = 2 (1-faset), √3 (3-faset) |

## Frekvensomformer og harmoniske

| Formel | Bemærkning |
|---|---|
| THD = √(Σ I_h²) / I_1 · 100 % | h ≥ 2 |
| I_RMS = I_1 · √(1 + THD²) | |
| S² = P² + Q² + D² | Med forvrængning |
| PF = cos φ_1 · I_1 / I_RMS | |
| η_samlet = η_FO · η_motor | |
| U_d = 1,35 · U_L · cos α | 6-puls bro |

## Lysteknik

| Formel | Bemærkning |
|---|---|
| E = I / r² · cos α | lux |
| E_vandret = I · cos³α / h² | Lampe i højden h |
| E_m = n · Φ · UF · MF / A | Rumbelysning |


## Emne: Eksamenskort
Side: studie/emnetraek/index.html?fag=el2

## 1 · Symmetrisk last i stjerne og trekant
Forsøgsopstilling i lab 1.
### 1.1 Tilslut belastningen i stjernekobling.
Modelsvar: Tilslutte belastning i stjernekobling
### 1.2 Tilslut belastningen i trekantkobling.
Modelsvar: Tilslutte belastning i trekantkobling
### 1.3 Beregn strømme og spændinger.
Modelsvar: Beregne strømme og spændinger
### 1.4 Vælg mellem 1-, 2- og 3-wattmetermetoden ud fra belastningen, og begrund valget.
Modelsvar: Vælge mellem 1-, 2- og 3-wattmetermetoden
### 1.5 Mål spænding, strøm og modstand, og vurdér resultatet.
Modelsvar: Måle spænding, strøm og modstand og vurdere resultatet
### 1.6 Læs typeskiltet, og vurdér, om komponenten kan benyttes i stjerne- eller trekantkobling.
Modelsvar: Læse typeskilte: stjerne eller trekant?
## 2 · Usymmetrisk last og forskudt stjernepunkt
Forsøgsopstilling i lab 1.
### 2.1 Beregn det forskudte stjernepunkt.
Modelsvar: Beregne det forskudte stjernepunkt
### 2.2 Mål det forskudte stjernepunkt i forhold til forsyningens nulpunkt.
Modelsvar: Måle det forskudte stjernepunkt i forhold til forsyningens nulpunkt
### 2.3 Demonstrér Kirchhoffs 1. lov ved måling med strømtang.
Modelsvar: Demonstrere Kirchhoffs 1. lov med strømtang
### 2.4 Hvorfor er der en pil, som viser retning, på en strømtangs kæber?
Modelsvar: Hvorfor har strømtangen en pil på kæberne?
### 2.5 Mål effekten, og forklar, hvorfor der bruges en lus over strømspolen ved indkobling.
Modelsvar: Måle effekt med 1, 2 og 3 wattmetre og bruge lus over strømspolen
### 2.6 Hvor stor er måleusikkerheden ifølge databladet, og hvad betyder den for resultatet?
Modelsvar: Overveje måleusikkerhed ud fra databladet
## 3 · AC-generator, magnetiseringskarakteristik
Forsøgsopstilling i lab 2.
### 3.1 Optag magnetiseringskarakteristikken. Hvilken del af kurven er arbejdsområdet, og hvorfor er Φ-remanent vigtig?
Modelsvar: Optage magnetiseringskarakteristikken
### 3.2 Hvad sker der, hvis strømretningen i magnetiseringskredsen vendes? Skitsér hysteresesløjfen.
Modelsvar: Hvad sker der, hvis strømmen i magnetiseringskredsen vendes?
### 3.3 Vis og forklar generatorens ækvivalentdiagram.
Modelsvar: Generator: Vis og forklar ækvivalentdiagrammet
### 3.4 Hvilke krav skal være opfyldt før indkobling i ø-drift?
Modelsvar: Krav før indkobling i ø-drift
### 3.5 Mål gennemgang (virksom beskyttelsesleder), og vurdér resultatet.
Modelsvar: Måle gennemgang (virksom beskyttelsesleder)
### 3.6 Generatoren giver ikke den spænding, du forventer. Hvordan fejlfinder du?
Modelsvar: Fejlfinde ved manglende spænding og uventede målinger
## 4 · AC-generator, belastningskarakteristik
Forsøgsopstilling i lab 2.
### 4.1 Optag belastningskarakteristikken, og forklar sammenhængen.
Modelsvar: Optage belastningskarakteristikken og forklare den
### 4.2 Forklar sammenhængen mellem ækvivalentskema, vektordiagram, spændingsfald og ankerreaktion.
Modelsvar: Sammenhængen mellem ækvivalentskema, vektordiagram, spændingsfald og ankerreaktion
### 4.3 Hvad er forskellen på sprednings- og ankerreaktans, og har de samme retning?
Modelsvar: Forskellen på sprednings- og ankerreaktans, og har de samme retning?
### 4.4 Læs typeskiltene, og vurdér, om komponenterne kan klare spænding, strøm og effekt.
Modelsvar: Læse typeskilte: kan komponenten klare spænding, strøm og effekt?
### 4.5 Gennemfør opstillingen, og kontrollér den mod tilslutningsdiagrammet.
Modelsvar: Gennemføre opstilling og kontrollere mod tilslutningsdiagrammet
### 4.6 Hvilke tab optræder i en generator?
Modelsvar: Generator: Hvilke tab optræder i en generator?
## 5 · Asynkronmotor: direkte start, 1-wattmetermetode og tilsluttet fasekompensering
Forsøgsopstilling i lab 3.
### 5.1 Mål nødvendige data, og beregn motorens virkningsgrad.
Modelsvar: Asynkronmotor: Mål de nødvendige data, og beregn virkningsgrad og cos φ
### 5.2 Mål strømmen med tangamperemeter omkring hhv. én, to og tre faseledere, og forklar visningen.
Modelsvar: Asynkronmotor: Mål med tang om én, to og tre faseledere, og forklar visningen
### 5.3 Hvorfor giver 1-wattmeteret negativt udslag?
Modelsvar: Asynkronmotor: Hvorfor giver 1-wattmeteret negativt udslag?
### 5.4 Hvilken forudsætning ligger til grund for antagelsen, at IWL er konstant i motormodellen?
Modelsvar: Asynkronmotor: Hvilken forudsætning ligger bag, at I_WL er konstant i motormodellen?
### 5.5 Skitsér og diskutér konsekvensen af en tung start (strøm/tid).
Modelsvar: Asynkronmotor: Hvad er konsekvensen af en tung start?
### 5.6 Vis og forklar motorens Sankey-diagram.
Modelsvar: Forklare Sankey-diagrammet
## 6 · Asynkronmotor: direkte start, 2 wattmetre (W1, W2) og 1 wattmeter (W3)
Forsøgsopstilling i lab 3.
### 6.1 Beregn motorens virkningsgrad og cos φ på baggrund af måling.
Modelsvar: Asynkronmotor: Mål de nødvendige data, og beregn virkningsgrad og cos φ
### 6.2 Forklar, hvad der fastlægges ved måling med wattmeter W3.
Modelsvar: Asynkronmotor: Hvad fastlægges med wattmeter W3?
### 6.3 Bestem viklingsmodstanden på motor med åbent klemdæksel.
Modelsvar: Asynkronmotor: Bestem viklingsmodstanden med åbent klemdæksel
### 6.4 Diskutér fordele og ulemper ved Y/D-start.
Modelsvar: Asynkronmotor: Fordele og ulemper ved Y/D-start
### 6.5 Vis tilslutning af kondensatorbatteri i Y-kobling.
Modelsvar: Asynkronmotor: Vis tilslutning af et kondensatorbatteri i Y-kobling
### 6.6 Skitsér og forklar motorens ækvivalentdiagram.
Modelsvar: Asynkronmotor: Skitsér og forklar ækvivalentdiagrammet
## 7 · Asynkronmotor: belastningsbænk, tab og fasekompensering
Forsøgsopstilling i lab 3.
### 7.1 Anvend belastningsbænken, og bestem motorens akseleffekt.
Modelsvar: Anvende belastningsbænk
### 7.2 Hvorfor er motorens P₀ afhængig af DC-generatorens magnetiseringsstrøm uden belastning?
Modelsvar: Hvorfor afhænger motorens P₀ af DC-generatorens magnetiseringsstrøm uden belastning?
### 7.3 Mål og beregn viklingsmodstanden ved Y- og D-kobling.
Modelsvar: Måle og beregne viklingsmodstanden ved Y- og D-kobling
### 7.4 Beregn motorens tab efter den forenklede model.
Modelsvar: Motorens tab efter den forenklede model
### 7.5 Beregn motorens tab efter den fulde model.
Modelsvar: Motorens tab efter den fulde model
### 7.6 Beregn den ønskede fasekompensering, og eftervis den ved måling med kondensatorbatteri i Y- eller D-kobling.
Modelsvar: Beregne fasekompensering og eftervise den
## 8 · Overgangsmodstand til neutral jord: målingen
Forsøgsopstilling i lab 4.
### 8.1 Hvad har indflydelse på jordens specifikke modstand?
Modelsvar: Hvad påvirker jordens specifikke modstand?
### 8.2 Måles der med DC eller AC? Forklar hvorfor.
Modelsvar: Måles der med DC eller AC?
### 8.3 Hvordan spredes strømmen i jorden? Forklar potentialebjerg, skridt- og berøringsspænding.
Modelsvar: Strømmens spredning, potentialebjerg, skridt- og berøringsspænding
### 8.4 Hvorfor måles der i forhold til neutral jord, og hvor mange målinger skal der til?
Modelsvar: Hvorfor måles der i forhold til neutral jord, og hvor mange målinger skal der til?
### 8.5 Hvad er kriteriet for, at målingerne kan godkendes?
Modelsvar: Hvad er kriteriet for, at målingerne kan godkendes?
### 8.6 Hvad skal gøres, hvis målingerne er meget forskellige?
Modelsvar: Hvad gør man, hvis målingerne er meget forskellige?
## 9 · Overgangsmodstand til neutral jord: målebroer og resultat
Forsøgsopstilling i lab 4.
### 9.1 Forklar målemetoden med Wheatstones målebro, og beregn ud fra oplyste målinger mellem elektroderne.
Modelsvar: Wheatstones målebro og beregning ud fra målinger mellem elektroder
### 9.2 Forklar kompensationsmålebroen (M5 UV9, fig. 10.4.6).
Modelsvar: Kompensationsmålebroen (UV9, figur 10.4.6)
### 9.3 Hvordan beregnes tolerancen på resultatet ud fra måleudstyrets usikkerhed?
Modelsvar: Beregne tolerancen på resultatet ud fra måleudstyrets usikkerhed
### 9.4 Hvad er kriteriet for, at målingerne kan godkendes?
Modelsvar: Hvad er kriteriet for, at målingerne kan godkendes?
### 9.5 Hvad skal gøres, hvis overgangsmodstanden er for stor?
Modelsvar: Hvad gør man, hvis overgangsmodstanden er for stor?
### 9.6 Mål gennemgang (virksom beskyttelsesleder), og vurdér resultatet.
Modelsvar: Måle gennemgang (virksom beskyttelsesleder)
## 10 · 3-faset transformer, tomgangsforsøg
Forsøgsopstilling i lab 5.
### 10.1 Udfør tomgangsforsøget, og forklar, hvad du måler.
Modelsvar: Udføre tomgangsforsøg, kortslutningsforsøg og spændingsfaldsmålinger
### 10.2 Hvordan afhænger tomgangstabet af spændingen?
Modelsvar: Hvordan afhænger tomgangstabet af spændingen?
### 10.3 Beregn tværimpedansen.
Modelsvar: Beregne tværimpedansen
### 10.4 Hvorfor ses der bort fra r₁ og x₁ ved tomgangsforsøget?
Modelsvar: Hvorfor ses der bort fra r₁ og x₁ ved tomgangsforsøget?
### 10.5 Hvilken visning fås på wattmetrene i Aron-kobling ved tomgangs- og kortslutningsforsøg?
Modelsvar: Hvad viser wattmetrene i Aron-kobling ved tomgang og kortslutning?
### 10.6 Hvordan beregnes transformerens virkningsgrad?
Modelsvar: Hvordan beregnes virkningsgraden?
## 11 · 3-faset transformer, kortslutningsforsøg
Forsøgsopstilling i lab 5.
### 11.1 Udfør kortslutningsforsøget, og forklar, hvad du måler.
Modelsvar: Udføre tomgangsforsøg, kortslutningsforsøg og spændingsfaldsmålinger
### 11.2 Hvordan afhænger kobbertabet af belastningsgraden?
Modelsvar: Hvordan afhænger kobbertabet af belastningsgraden?
### 11.3 Beregn og henfør impedanserne.
Modelsvar: Beregne og henføre impedanser
### 11.4 Hvorfor ses der bort fra RFe og Xh ved belastning og kortslutning?
Modelsvar: Hvorfor ses der bort fra R_Fe og X_h ved belastning og kortslutning?
### 11.5 Bestem spændingsfaldet efter definitionen og med den tilnærmede formel. Hvorfor bruger vi den tilnærmede?
Modelsvar: Bestemme spændingsfald efter definitionen og den tilnærmede formel | Beregne tilnærmet spændingsfald, og hvorfor vi bruger det
### 11.6 Hvilken metode bruges ved beregning på parallelkoblede transformere?
Modelsvar: Hvilken metode bruges til beregning af parallelkoblede transformere?
## 12 · 3-faset transformer, Ik og koblingsciffer m.m. (eksempel 1)
Forsøgsopstilling i lab 6.
### 12.1 Bestem transformerens koblingsciffer.
Modelsvar: Bestemme og måle koblingscifferet
### 12.2 Bestem/vis, hvordan parallelkobling med en anden transformer med kendt koblingsciffer er mulig.
Modelsvar: Vælge korrekt sammenkobling med en transformer med andet koblingsciffer | Vise sammenkobling af to transformere med forskellige koblingscifre
### 12.3 Hvorfor etableres der forbindelse mellem sekundær- og primærviklinger før måling (spm. 1)?
Modelsvar: Transformer: Hvorfor forbindes sekundær- og primærviklingen før målingen?
### 12.4 Hvad er fordelen ved en D/Y-koblet transformer?
Modelsvar: Hvilke fordele har D/Y-koblede transformere?
### 12.5 Hvad skyldes inrush?
Modelsvar: Transformer: Hvad skyldes inrush?
### 12.6 Hvad er resultatet, hvis transformerjernet går i mætning?
Modelsvar: Transformer: Hvad sker der, hvis jernet går i mætning?
## 13 · 3-faset transformer, Ik og koblingsciffer m.m. (eksempel 2)
Forsøgsopstilling i lab 6.
### 13.1 Bestem transformerens koblingsciffer.
Modelsvar: Bestemme og måle koblingscifferet
### 13.2 Bestem/vis, hvordan parallelkobling med en anden transformer med kendt koblingsciffer er mulig.
Modelsvar: Vælge korrekt sammenkobling med en transformer med andet koblingsciffer | Vise sammenkobling af to transformere med forskellige koblingscifre
### 13.3 Hvilke tab bestemmes ved tomgangsforsøg?
Modelsvar: Transformer: Hvilke tab bestemmes ved tomgangsforsøget?
### 13.4 Redegør for fejlen, der begås ved brug af den tilnærmede spændingsfaldsformel.
Modelsvar: Transformer: Hvilken fejl begås med den tilnærmede spændingsfaldsformel?
### 13.5 Hvad er forudsætningen for brug af tilnærmet-metoden (bog 3, side 64 øverst)?
Modelsvar: Transformer: Hvad er forudsætningen for at bruge den tilnærmede metode?
### 13.6 Hvad er ksi (ξ) for en strømtransformer?
Modelsvar: Transformer: Hvad er ksi (ξ) for en strømtransformer?
## 14 · 3-faset transformer, 1-, 2- og 3-faset kortslutning
Forsøgsopstilling i lab 6.
### 14.1 Bestem Ik ved 1-, 2- og 3-faset kortslutning.
Modelsvar: Bestemme Ik ved 1-, 2- og 3-faset kortslutning
### 14.2 Forklar kortslutningerne ud fra modellen med 3 enfasede i stjerne.
Modelsvar: Forklare kortslutningerne ud fra modellen med 3 enfasede i stjerne
### 14.3 Forklar kortslutningerne ud fra modellen med D/Y-kobling.
Modelsvar: Forklare kortslutningerne ud fra D/Y-koblingen
### 14.4 Vælg korrekt sammenkobling med en transformer med et andet koblingsciffer.
Modelsvar: Vælge korrekt sammenkobling med en transformer med andet koblingsciffer
### 14.5 Vis sammenkobling af to transformere med forskellige koblingscifre.
Modelsvar: Vise sammenkobling af to transformere med forskellige koblingscifre
### 14.6 Læs typeskiltet, og vurdér, om transformeren kan klare spænding, strøm og effekt.
Modelsvar: Læse typeskilte: kan komponenten klare spænding, strøm og effekt?
## 15 · Generator, paralleldrift (eksempel 1)
Forsøgsopstilling i lab 7.
### 15.1 Vis/forklar indkobling af generatorsæt parallelt med elnettet.
Modelsvar: Gennemføre synkronisering | Krav før indkobling
### 15.2 Vis, hvordan P- og Q-effekt kan fordeles.
Modelsvar: Fordele P- og Q-effekt
### 15.3 Redegør for nødvendigt udstyr, når en generator skal indkobles på net.
Modelsvar: Generator: Hvordan indkobles et generatorsæt parallelt med elnettet, og hvilket udstyr skal bruges?
### 15.4 Vis ved hjælp af strøm- og spændingsdiagram, hvordan aktiv og reaktiv effekt kan fordeles.
Modelsvar: Generator: Vis med strøm- og spændingsdiagram, hvordan P og Q fordeles
### 15.5 Hvad betyder AVR?
Modelsvar: Generator: Hvad betyder AVR?
### 15.6 En generators laststatik Sf er 6 %. I en given driftssituation er P = 0,75 · PN og f = fN = 60 Hz. Bestem frekvensen umiddelbart efter en spontan aflastning af generatoren. (Dokumentet skriver, at der aflastes til 0,75 · PN, hvilket må være en trykfejl. Regn med aflastning til 0 og til 0,25 · PN.)
Modelsvar: Generator: Beregn frekvensen efter aflastning med statik på 6 %
## 16 · Generator, paralleldrift (eksempel 2)
Forsøgsopstilling i lab 7.
### 16.1 Vis/forklar indkobling af generatorsæt parallelt med elnettet.
Modelsvar: Gennemføre synkronisering | Krav før indkobling
### 16.2 Vis/forklar, hvordan magnetiseringen af generatoren indvirker på fordelingen af P og Q.
Modelsvar: Generator: Hvordan fordeles P og Q, og hvad gør magnetiseringen?
### 16.3 Vis, hvordan generatorsæt frakobles elnettet.
Modelsvar: Aflaste og frakoble generatoren fra nettet
### 16.4 Hvilke tab optræder i en generator?
Modelsvar: Generator: Hvilke tab optræder i en generator?
### 16.5 Hvad menes med spændingsstatik?
Modelsvar: Redegøre for spændingsstatik
### 16.6 Vis/forklar generatorens ækvivalentdiagram.
Modelsvar: Generator: Vis og forklar ækvivalentdiagrammet
## 17 · Generator, synkronisering og statik
Forsøgsopstilling i lab 7.
### 17.1 Forklar kravene, som skal være opfyldt før indkobling.
Modelsvar: Krav før indkobling
### 17.2 Hvorfor benyttes voltmeter, frekvensmeter, synkronoskop og fasefølgeviser?
Modelsvar: Hvorfor bruges voltmeter, frekvensmeter, synkronoskop og fasefølgeviser?
### 17.3 Forklar formålet med AVR (automatisk spændingsregulering).
Modelsvar: Formålet med AVR
### 17.4 Redegør for spændingsstatik.
Modelsvar: Redegøre for spændingsstatik
### 17.5 Redegør for frekvensstatik.
Modelsvar: Redegøre for frekvensstatik
### 17.6 Redegør for isokron drift.
Modelsvar: Redegøre for isokron drift
## 18 · Frekvensomformer: opbygning, strømoptag og THD
Forsøgsopstilling i lab 8.
### 18.1 Redegør for frekvensomformerens opbygning i 3 elementer.
Modelsvar: Frekvensomformerens opbygning i 3 elementer
### 18.2 Forklar det ikke-lineære strømoptag og sammenhængen med lasten.
Modelsvar: Det ikke-lineære strømoptag og sammenhængen med lasten
### 18.3 Mål og analysér THDu og THDi, og udfør beregninger.
Modelsvar: Måle og analysere THDu og THDi med beregning
### 18.4 Vis, hvordan du betjener THD-meteret (Energy Power Analyzer).
Modelsvar: Betjene THD-meteret (Energy Power Analyzer)
### 18.5 Karakterisér ikke-lineære belastninger.
Modelsvar: Karakterisere ikke-lineære belastninger
### 18.6 Redegør for virkeeffekt og power faktor ved ikke-lineære belastninger.
Modelsvar: Virkeeffekt og power faktor ved ikke-lineære belastninger
## 19 · Frekvensomformer med AC-reluktansmotor: effekt og motor
Forsøgsopstilling i lab 8.
### 19.1 Mål og beregn optagen effekt for frekvensomformeren.
Modelsvar: Måle og beregne optagen effekt
### 19.2 Beregn frekvensomformerens virkningsgrad.
Modelsvar: Beregne virkningsgraden
### 19.3 Forklar forskellen på cos φ og PF (power factor).
Modelsvar: Forskellen på cos φ og PF
### 19.4 Forklar reluktansmotorens princip.
Modelsvar: Reluktansmotorens princip
### 19.5 Forklar SynRM-motorens princip og egenskaber.
Modelsvar: SynRM-motorens princip og egenskaber
### 19.6 Forklar SynRM-motorens fordele og ulemper.
Modelsvar: SynRM-motorens fordele og ulemper
