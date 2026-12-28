id: laeringsmaal
navn: Læringsmål med svar
ikon: eksamen
intro: Alle læringsmål til den praktiske prøve i Elektroteknik 2 (2026) besvaret ét for ét med formler eller tekst, plus svar på eksemplerne på eksamensspørgsmål.
---
# Noter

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
