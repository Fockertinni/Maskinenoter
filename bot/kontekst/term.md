# M4 Grundlæggende termodynamik
Martins noter til faget, fra Maskinenoter.dk.

## Emne: Temperatur og temperaturskalaer
Side: noter/term/temperatur.html
Hvad temperatur er, termodynamikkens 0. hovedsætning, Celsius, Kelvin og Fahrenheit, og hvorfor gasformler altid skal have kelvin.

### Noter

> **Kilder**
> Slides "Typer af termometre – Gruppefremlæggelse" (slide 7, temperaturskalaer). Resten bygger på standardteori, fordi bogkapitlerne ikke var med i materialet.

Temperatur er et mål for, hvor kraftigt molekylerne i et stof bevæger sig. Jo varmere, jo større er den gennemsnitlige bevægelsesenergi. Ved det absolutte nulpunkt, 0 K eller −273,15 °C, er bevægelsen så lille, som den overhovedet kan blive.

## Temperatur og varme er ikke det samme

- **Temperatur** er en tilstand: hvor varmt noget er. Den måles i °C eller K.
- **Varme** er energi, der strømmer fra et varmt til et koldt sted på grund af temperaturforskellen. Den måles i J (joule).

En kop kaffe på 80 °C har højere temperatur end et badekar med vand på 40 °C, men badekarret indeholder langt mere varmeenergi.

## Termodynamikkens 0. hovedsætning

Er legeme A i termisk ligevægt med B, og B i ligevægt med C, så er A og C også i ligevægt. Det lyder banalt, men det er grunden til, at et termometer virker: termometret (B) får samme temperatur som det, det måler (A), og så kan man aflæse temperaturen på skalaen.

> **Konsekvens i praksis**
> Et termometer viser sin egen temperatur. Det viser kun mediets temperatur, når det har haft tid til at komme i ligevægt med det. Derfor har en føler en responstid, og en lommeføler i et rør skal have god kontakt (olie eller pasta i lommen).

## De tre skalaer

| Skala | Fryse­punkt for vand | Kogepunkt (1 atm) | Absolut nul | Bruges til |
|---|---|---|---|---|
| Celsius (°C) | 0 | 100 | −273,15 | Dagligdag og aflæsning i maskinrummet |
| Kelvin (K) | 273,15 | 373,15 | 0 | Alle termodynamiske formler med T |
| Fahrenheit (°F) | 32 | 212 | −459,67 | Amerikansk udstyr og manualer |

<div class="m" data-m="skala"></div>

### Omregning

```
K  = °C + 273,15          °C = K − 273,15
°F = °C · 1,8 + 32        °C = (°F − 32) / 1,8
```

**Forudsig først:** ved hvilken temperatur viser Celsius og Fahrenheit samme tal?

<details markdown="1"><summary>Vis svar</summary>

Sæt °F = °C = x: x = 1,8x + 32 ⇒ −0,8x = 32 ⇒ x = −40. Altså −40 °C = −40 °F.
</details>

## Temperatur og temperaturforskel

En temperaturforskel er den samme i kelvin og i grader Celsius: fra 20 °C til 80 °C er Δt = 60 °C = 60 K. Derfor står specifik varmekapacitet ofte i kJ/(kg·K), og man kan sætte forskellen i °C direkte ind.

En forskel i Fahrenheit er 1,8 gange større: Δ 60 K = 108 °F.

> **Faldgrube**
> I formler med T alene (idealgasloven, stråling, Carnot) skal temperaturen være i kelvin. I formler med Δt (Q = m · c · Δt) er det ligegyldigt. Det er den hyppigste fejl i termodynamik.

### Gennemregnet eksempel

En amerikansk manual siger, at smøreolien maksimalt må have 185 °F. Hvad er det i °C og K? Regn først.

<details markdown="1"><summary>Vis udregning</summary>

°C = (185 − 32) / 1,8 = 153 / 1,8 = 85 °C. K = 85 + 273,15 = 358,15 K.
</details>

### Formler

### Omregning mellem skalaer
```
T [K]  = t [°C] + 273,15
t [°C] = T [K] − 273,15
t [°F] = t [°C] · 1,8 + 32
t [°C] = (t [°F] − 32) / 1,8
```

### Temperaturforskelle
```
Δt [K] = Δt [°C]
Δt [°F] = 1,8 · Δt [°C]
```

### Faste punkter
```
Absolut nul:          0 K = −273,15 °C = −459,67 °F
Is smelter (1 atm):   273,15 K = 0 °C = 32 °F
Vand koger (1 atm):   373,15 K = 100 °C = 212 °F
```


## Emne: Alt du skal bruge til eksamen: Temperatur og temperaturskalaer
Side: noter/term/temperatur-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensformen**
> Eksamensformen for Grundlæggende termodynamik stod ikke i materialet. Tjek læringsmålene og studieordningen. Siden her er bygget, så du kan både regne og forklare emnet mundtligt.

Hvis du kun når én ting: kunne forklare forskellen på temperatur og varme, og hvorfor gasformler skal have kelvin, mens Δt er det samme i °C og K.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | T = t + 273,15 | Til alle formler med absolut temperatur |
| 2 | °F = °C · 1,8 + 32 | Amerikanske manualer |
| 3 | °C = (°F − 32) / 1,8 | Den anden vej |
| 4 | Δt [K] = Δt [°C] | Temperaturforskelle |
| 5 | Δ°F = 1,8 · Δ°C | Forskelle i Fahrenheit |

## 2 · Det du skal kunne forklare

### Temperatur og varme

**Pointe:** temperatur er en tilstand (hvor varmt), varme er energi, der strømmer på grund af en temperaturforskel.

**Hvorfor:** temperaturen er et mål for molekylernes gennemsnitlige bevægelsesenergi, ikke for den samlede energi. Et badekar på 40 °C har mere varmeenergi end en kop kaffe på 80 °C.

### 0. hovedsætning

**Pointe:** er A i ligevægt med B, og B med C, så er A og C i ligevægt.

**Hvorfor det betyder noget:** det er derfor et termometer virker. Termometret viser sin egen temperatur, og den er kun lig mediets, når de er i ligevægt. Det giver responstid.

### Kelvin

**Pointe:** kelvin starter ved det absolutte nulpunkt, så den kan bruges i formler, hvor temperaturen indgår som et forhold (p/T, T⁴, T_kold/T_varm).

**Tal du kan nævne:** 0 K = −273,15 °C. Et kelvin er lige så stort som en grad Celsius.

## 3 · Det du skal kunne tegne

1. **Tre skalaer side om side** med absolut nul, frysepunkt og kogepunkt for vand.

<details markdown="1"><summary>Tjek din tegning</summary>

| | Absolut nul | Fryse | Koge |
|---|---|---|---|
| °C | −273,15 | 0 | 100 |
| K | 0 | 273,15 | 373,15 |
| °F | −459,67 | 32 | 212 |
</details>

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvorfor er en temperaturforskel den samme i °C og K?</summary>

Fordi de to skalaer har samme gradstørrelse og kun er forskudt 273,15. Forskydningen forsvinder, når man trækker to temperaturer fra hinanden.
</details>

<details markdown="1"><summary>Hvornår skal du bruge kelvin?</summary>

Når temperaturen indgår alene, som forhold eller i en potens: idealgasloven, den kombinerede gaslov, adiabatisk kompression, stråling (T⁴) og Carnot. Ved Δt i Q = m · c · Δt er det ligegyldigt.
</details>

<details markdown="1"><summary>Hvad er det absolutte nulpunkt?</summary>

Den lavest mulige temperatur, 0 K = −273,15 °C, hvor molekylernes bevægelse er minimal. En gas ville i teorien have trykket nul.
</details>

<details markdown="1"><summary>Hvad er 350 °F i °C?</summary>

(350 − 32) / 1,8 = 176,7 °C.
</details>

## 5 · Faldgruber

- 273,15 lagt til en temperaturforskel.
- °C sat ind i gasloven eller Carnot.
- Ganget med 1,8 og glemt +32, eller omvendt rækkefølge ved omregning fra °F.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Temperatur er et mål for molekylernes bevægelse, og varme er energi, der strømmer på grund af en temperaturforskel. 0. hovedsætning siger, at legemer i ligevægt med det samme tredje er i ligevægt med hinanden, og det er grundlaget for termometret. Kelvin starter i det absolutte nulpunkt, K = °C + 273,15, og skal bruges, når temperaturen indgår alene i en formel. En temperaturforskel er den samme i °C og K. Fahrenheit: °F = 1,8 · °C + 32.
</details>
</div>


## Emne: Termometre og temperaturmåling
Side: noter/term/termometre.html
Væsketermometer, metaludvidelse og bimetal, termistorer, Pt100, termoelementer og strålingstermometre: måleprincip, måleområde og usikkerhed.

### Noter

> **Kilder**
> Klasseopgaven "Oplæg til typer af termometre" og gruppefremlæggelsen "Typer af termometre" (Gruppe A). Usikkerheder og måleområder er suppleret fra metrologi.dk (T1 "Temperaturmåling ved hjælp af elektrisk modstand") og standardværdier (IEC 60751 og IEC 60584).

Klasseopgaven spørger om tre ting for hver målemetode: **måleprincip, måleområde og usikkerhed.** Det er også den rækkefølge, du bør svare i til eksamen.

Termometre deles i to grupper:

- **Berøringstermometre:** føleren skal have samme temperatur som mediet. Væske, bimetal, termistor, Pt100 og termoelement.
- **Berøringsfrie termometre:** måler den varmestråling, en overflade udsender. IR-termometer og termografikamera.

## Oversigt

| Termometer | Måleprincip | Typisk måleområde | Typisk usikkerhed | Fordel / ulempe |
|---|---|---|---|---|
| Væsketermometer (sprit) | Væsken udvider sig | ca. −100 til +70 °C | ±0,5–1 °C | Billigt, ingen strøm / skrøbeligt, kun lokal aflæsning |
| Væsketermometer (kviksølv) | Væsken udvider sig | −39 til +356 °C | ±0,1–1 °C | Præcist / giftigt, udfases |
| Bimetaltermometer | To metaller udvider sig forskelligt | ca. −50 til +500 °C | ±1–2 % af skala | Robust, tåler høj temperatur / unøjagtigt |
| Termistor (NTC/PTC) | Modstanden ændrer sig kraftigt | ca. −50 til +150 °C | ±0,1–1 °C | Følsom og hurtig / ulineær, smalt område |
| Pt100 (modstandstermometer) | Platins modstand stiger lineært | −200 til +850 °C | Klasse A: ±(0,15 + 0,002·\|t\|) °C | Præcis og stabil / langsommere, dyrere |
| Termoelement (type K) | Seebeck: spænding mellem to metaller | ca. −200 til +1260 °C | Klasse 2: ±2,5 °C eller ±0,75 % | Høje temperaturer, robust / lille signal, kræver kompensering |
| Strålings- / IR-termometer | Overfladens varmestråling | ca. −50 til +3000 °C | ±1–2 °C eller ±1–2 % | Berøringsfri, hurtig / kun overflade, afhænger af ε |

> **Trykfejl og usikkert på slides**
> Gruppefremlæggelsen giver sprit "ca. −100 til 80 °C". Ren ethanol koger ved 78 °C, så ca. +70 °C er en mere realistisk øvre grænse. Tallene for usikkerhed og måleområde i tabellen er typiske værdier, ikke fra slides, og konkrete følere kan afvige.

## Væsketermometer

**Princip:** omgivelsestemperaturen stiger, og væsken udvider sig og stiger op i et tyndt kapillarrør. Falder temperaturen, trækker væsken sig sammen. Kapillaret er tyndt, så en lille volumenændring giver et langt udslag.

**Måleområde** afhænger af væsken: den må hverken fryse eller koge. Kviksølv størkner ved −39 °C og koger ved 357 °C. Sprit kan bruges langt under frysepunktet, men koger tidligt.

**Fejlkilder:** parallaksefejl ved aflæsning, og nedsænkningsdybden. Et termometer er kalibreret til en bestemt dybde (helt nedsænket eller til en mærkestreg), og står resten af søjlen koldere, viser det forkert.

## Metaludvidelsestermometer og bimetal

Slides nævner to konstruktionstyper:

1. **Stavudvidelse:** en metalstav i et rør af et materiale med lille udvidelse. Stavens forlængelse overføres til en viser eller en kontakt (klassisk termostat).
2. **Bimetal:** to metalstrimler med forskellig udvidelseskoefficient (fx messing og invar) er valset sammen. Ved opvarmning udvider det ene sig mest, og strimlen bøjer mod metallet med den mindste udvidelse. Rullet som en spiral drejer den en viser.

Bimetal er robust og tåler høje temperaturer, men er mindre nøjagtig. Den bruges i viserinstrumenter på rør, i termostater og i motorværn (termisk overstrømsrelæ), hvor strømmen varmer strimlen op.

<div class="m" data-m="udvid"></div>

## Termistor (NTC og PTC)

En termistor er en halvleder, hvis modstand ændrer sig meget med temperaturen.

- **NTC** (Negative Temperature Coefficient): modstanden falder, når temperaturen stiger. Typisk 10 kΩ ved 25 °C.
- **PTC** (Positive Temperature Coefficient): modstanden stiger, ofte brat ved en bestemt temperatur. Bruges som beskyttelse i motorviklinger.

```
NTC:  R = R25 · e^(B · (1/T − 1/T25))      T i kelvin, T25 = 298,15 K
```

Termistoren er meget følsom (flere procent pr. grad) og hurtig, men kurven er stærkt ulineær, og området er smalt.

## Modstandstermometer (Pt100)

Et Pt100 er en platinmodstand på 100 Ω ved 0 °C. Modstanden stiger næsten lineært med temperaturen.

```
R = R0 · (1 + α · t)        R0 = 100 Ω, α = 0,00385 /°C
```

Det giver 0,385 Ω pr. grad. Ved 100 °C er R = 138,5 Ω.

<div class="m" data-m="pt100"></div>

### 2-, 3- og 4-leder

Ledningerne til føleren har også modstand, og den bliver målt med, hvis man kun har to ledere. 1 Ω ledningsmodstand giver 1 / 0,385 = 2,6 °C fejl. Med 3 ledere kompenserer instrumentet for ledningen, og med 4 ledere måles spændingen direkte over føleren, så ledningen er helt ude af målingen.

### Gennemregnet eksempel

Et Pt100 måler 119,4 Ω. Hvad er temperaturen? Og hvad ville en 2-leder-tilslutning med 2 × 0,5 Ω ledning vise? Regn først.

<details markdown="1"><summary>Vis udregning</summary>

t = (R / R0 − 1) / α = (119,4 / 100 − 1) / 0,00385 = 0,194 / 0,00385 = 50,4 °C.

Med 2-leder ser instrumentet 120,4 Ω: t = 0,204 / 0,00385 = 53,0 °C. Fejlen er 2,6 °C for høj.
</details>

**Tolerance:** klasse A er ±(0,15 + 0,002·|t|) °C, klasse B ±(0,3 + 0,005·|t|) °C. Ved 100 °C giver det ±0,35 °C og ±0,8 °C.

## Termoelement

To forskellige metaller er svejset sammen i målestedet (det varme loddested). Når der er en temperaturforskel mellem målestedet og tilslutningsstedet (det kolde loddested), opstår en lille spænding: **Seebeck-effekten.** Type K (NiCr/NiAl) giver ca. 41 µV pr. grad.

Termoelementet måler altså en **forskel.** Instrumentet skal derfor kende temperaturen ved klemmerne og lægge den til: **koldt loddested-kompensering.**

<div class="m" data-m="termoel"></div>

> **Husk**
> Forlængerledningen skal være af samme metaller som termoelementet (kompensationsledning). Almindelig kobberledning skaber nye loddesteder og giver fejl. Termoelementer bruges fx til udstødningstemperaturer på dieselmotorer, hvor temperaturen er 300–550 °C.

## Strålingstermometer (IR)

Alle legemer udsender varmestråling, og jo varmere de er, jo mere stråler de (Stefan-Boltzmann, T⁴). Et IR-termometer samler strålingen med en linse på en detektor og regner den om til en temperatur.

- Måler kun **overfladen**, ikke det indre.
- Afhænger af **emissionstallet ε.** Blanke metaloverflader har lav ε og reflekterer omgivelserne, så de måles for koldt. Sæt ε korrekt eller sæt sort tape på.
- **Målefeltet** vokser med afstanden (fx 12:1 betyder 1 cm målefelt pr. 12 cm afstand).
- Termografikamera er samme princip med mange pixels og bruges til at finde varme el-forbindelser og lejer.

## Måling af andre størrelser

Gruppefordelingen i klasseopgaven indeholdt også "Hvad er måling?", "Hvad er usikkerheden på måleresultatet?" og "Måling af masse". De to første er samlet i emnet **Måling og måleusikkerhed.** Måling af masse var ikke med i materialet.

### Formler

### Pt100
```
R = R0 · (1 + α · t)          R0 = 100 Ω, α = 0,00385 /°C
t = (R / R0 − 1) / α
Følsomhed: 0,385 Ω/°C
Klasse A: ±(0,15 + 0,002·|t|) °C
Klasse B: ±(0,3 + 0,005·|t|) °C
```

### NTC-termistor
```
R = R25 · e^(B · (1/T − 1/298,15))     T i kelvin
```

### Termoelement type K (tilnærmet)
```
U ≈ 41 µV/°C · (t_mål − t_ref)
t_vist = U / k + t_ref        (med koldt loddested-kompensering)
```

### Ledningsfejl ved 2-leder Pt100
```
Δt = R_ledning / 0,385 Ω/°C
```


## Emne: Alt du skal bruge til eksamen: Termometre og temperaturmåling
Side: noter/term/termometre-eksamen.html
Måleprincip, måleområde og usikkerhed for hvert termometer, det du skal kunne tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensformen**
> Eksamensformen stod ikke i materialet. Klasseopgaven spørger om måleprincip, måleområde og usikkerhed, så øv dig i at svare i den rækkefølge for hver type.

Hvis du kun når én ting: kunne forklare Pt100 og termoelementet, og hvorfor det ene måler en absolut temperatur, mens det andet måler en forskel.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | R = 100 · (1 + 0,00385 · t) | Pt100 |
| 2 | t = (R/100 − 1) / 0,00385 | Pt100 baglæns |
| 3 | 0,385 Ω/°C | Pt100's følsomhed og ledningsfejl |
| 4 | U ≈ 41 µV/°C · (t_mål − t_ref) | Termoelement type K |
| 5 | Klasse A: ±(0,15 + 0,002·\|t\|) °C | Pt100-tolerance |
| 6 | R = R25 · e^(B·(1/T − 1/298,15)) | NTC |

## 2 · Det du skal kunne forklare

| Type | Princip i én sætning | Område | Typisk usikkerhed |
|---|---|---|---|
| Væske | Væsken udvider sig op i et kapillar | Sprit ca. −100…+70 °C, Hg −39…+356 °C | ±0,1–1 °C |
| Bimetal | To metaller med forskellig α bøjer | ca. −50…+500 °C | ±1–2 % af skala |
| NTC/PTC | Halvlederens modstand ændrer sig kraftigt | ca. −50…+150 °C | ±0,1–1 °C |
| Pt100 | Platins modstand stiger næsten lineært | −200…+850 °C | Klasse A ±0,35 °C ved 100 °C |
| Termoelement | Seebeck-spænding fra temperaturforskel | ca. −200…+1260 °C (K) | ±2,5 °C / 0,75 % |
| IR | Overfladens varmestråling | ca. −50…+3000 °C | ±1–2 °C, afhænger af ε |

### Pt100

**Pointe:** 100 Ω ved 0 °C, stiger 0,385 Ω pr. grad.

**Hvorfor 3- eller 4-leder:** ledningsmodstanden måles med i en 2-leder. 1 Ω giver 2,6 °C fejl.

### Termoelement

**Pointe:** to forskellige metaller giver en spænding, der afhænger af temperaturforskellen mellem målestedet og klemmerne.

**Hvorfor kompensering:** uden kendt klemmetemperatur ved instrumentet ikke, hvad forskellen skal lægges til. Forlængelse skal ske med kompensationsledning.

### IR

**Pointe:** måler kun overfladen, og resultatet afhænger af emissionstallet. Blanke flader måles for koldt.

## 3 · Det du skal kunne tegne

1. **Pt100-kurve og NTC-kurve** i samme diagram: Pt100 en svagt stigende ret linje, NTC en stejlt faldende kurve.
2. **Termoelement:** to metaller samlet i målestedet, klemmer ved instrumentet og koldt loddested.
3. **Bimetalstrimmel** før og efter opvarmning, med metallet med størst α på ydersiden.
4. **2-, 3- og 4-leder-tilslutning** af en Pt100.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvilket termometer vil du vælge til kølevandet, og hvorfor?</summary>

Pt100 i en lomme. Området passer, den er præcis og stabil, og den giver et signal til automatikken. 3- eller 4-leder for at undgå ledningsfejl.
</details>

<details markdown="1"><summary>Hvilket termometer vil du vælge til udstødningsgassen?</summary>

Termoelement type K. Det tåler 300–600 °C, er robust over for vibrationer og hurtigt.
</details>

<details markdown="1"><summary>Hvorfor viser et termoelement forkert, hvis det forlænges med almindelig kobberledning?</summary>

Overgangen mellem termoelementets metaller og kobberet danner nye termoelementer, hvis temperatur ikke kendes. Instrumentet kompenserer for klemmerne, men ikke for samlingen ude i ledningen.
</details>

<details markdown="1"><summary>Et Pt100 måler 119,4 Ω. Hvad er temperaturen?</summary>

t = (1,194 − 1) / 0,00385 = 50,4 °C.
</details>

<details markdown="1"><summary>Hvorfor er en NTC ikke god til at måle over et stort område?</summary>

Kurven er stærkt ulineær, så følsomheden ændrer sig meget. Den er god i et smalt område, fx viklingsbeskyttelse eller rumtemperatur.
</details>

<details markdown="1"><summary>Hvorfor skal en føler i et rør sidde i en lomme med god kontakt?</summary>

Føleren viser sin egen temperatur (0. hovedsætning). Luft i lommen isolerer og giver lang responstid og forkert visning. Olie eller pasta forbedrer kontakten.
</details>

## 5 · Faldgruber

- At tro, et termoelement måler en absolut temperatur.
- Glemme ledningsmodstanden ved 2-leder Pt100.
- IR på blankt metal uden at justere ε.
- Spritermometret over ca. 70 °C (slides siger 80 °C, men sprit koger ved 78 °C).

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Berøringstermometre skal i ligevægt med mediet, berøringsfrie måler strålingen. Væsketermometre og bimetal bruger varmeudvidelse og er enkle og robuste. Termistorer (NTC/PTC) ændrer modstand kraftigt og er følsomme, men ulineære. Pt100 er 100 Ω ved 0 °C og stiger 0,385 Ω/°C, præcist fra −200 til 850 °C, og tilsluttes med 3 eller 4 ledere. Termoelementet giver en spænding fra forskellen mellem målested og klemmer, tåler høje temperaturer og kræver kompensering. IR måler overfladen og afhænger af emissionstallet. Svar altid med princip, område og usikkerhed.
</details>
</div>


## Emne: Måling og måleusikkerhed
Side: noter/term/maaling.html
Hvad en måling er, måleresultat og usikkerhed, systematiske og tilfældige fejl, middelværdi, spredning, standardusikkerhed og kalibrering.

### Noter

> **Kilder**
> Klasseopgaven henviser til metrologi.dk, "A1 – Introduktion til målinger" kap. 1–8. Selve PDF'en var ikke med i materialet, så noterne bygger på standardteori (GUM-metoden), som A1 følger.

En måling er en sammenligning med en kendt reference. Et måleresultat er først komplet, når der står en usikkerhed på: "80,1 °C ± 0,3 °C" siger, hvor sikkert tallet er, "80,1 °C" alene gør ikke.

## Begreber

| Begreb | Betydning |
|---|---|
| Målestørrelse | Det, der måles, fx temperaturen i kølevandet ud af motoren |
| Måleværdi | Det tal, instrumentet viser |
| Måleusikkerhed | Et interval, som den sande værdi med en given sandsynlighed ligger i |
| Nøjagtighed | Hvor tæt måleværdien er på den sande værdi |
| Præcision (gentagelighed) | Hvor tæt gentagne målinger ligger på hinanden |
| Opløsning | Den mindste ændring, instrumentet kan vise, fx 0,1 °C |
| Kalibrering | Sammenligning med en bedre reference, som giver korrektion og usikkerhed |
| Sporbarhed | En ubrudt kæde af kalibreringer tilbage til den nationale standard |

> **Nøjagtighed og præcision er ikke det samme**
> Tænk på en skydeskive. Præcis, men unøjagtig: alle skud sidder samlet, men ved siden af centrum (systematisk fejl). Nøjagtig, men upræcis: skuddene spredt omkring centrum (tilfældig fejl).

## Fejltyper

- **Systematiske fejl** giver samme afvigelse hver gang: forkert kalibreret føler, ledningsmodstand på en 2-leder Pt100, termometer der ikke er nedsænket nok. De fjernes ikke ved at måle flere gange, men ved kalibrering og korrektion.
- **Tilfældige fejl** svinger fra måling til måling: støj, aflæsning, små temperaturudsving. De bliver mindre i middelværdien, jo flere målinger man tager.
- **Grove fejl** er fejl i udførelsen: forkert aflæst, forkert enhed, forkert kanal. De findes ved at tænke over, om resultatet er rimeligt.

## Middelværdi, spredning og usikkerhed

Ved n gentagne målinger:

```
Middelværdi:         x̄ = Σx / n
Spredning:           s = √( Σ(x − x̄)² / (n − 1) )
Standardusikkerhed:  u = s / √n           (type A)
Udvidet usikkerhed:  U = k · u            k = 2 giver ca. 95 %
```

Usikkerheden kan også komme fra andet end gentagne målinger (type B): kalibreringsbeviset, instrumentets opløsning eller databladets tolerance. Uafhængige bidrag lægges sammen kvadratisk:

```
u_c = √(u₁² + u₂² + u₃² + …)
```

<div class="m" data-m="usikkerhed"></div>

**Forudsig først:** hvad sker der med standardusikkerheden, hvis du firedobler antallet af målinger?

<details markdown="1"><summary>Vis svar</summary>

Den halveres, fordi u = s / √n og √4 = 2. Spredningen s på den enkelte måling ændrer sig ikke.
</details>

### Gennemregnet eksempel

Fem aflæsninger af kølevandstemperaturen: 80,2 · 79,8 · 80,5 · 80,1 · 79,9 °C. Termometrets kalibreringsbevis angiver en standardusikkerhed på 0,3 °C. Find resultatet med udvidet usikkerhed. Regn først.

<details markdown="1"><summary>Vis udregning</summary>

| Trin | Udregning | Resultat |
|---|---|---|
| Middelværdi | (80,2 + 79,8 + 80,5 + 80,1 + 79,9) / 5 | 80,10 °C |
| Afvigelser² | 0,01 + 0,09 + 0,16 + 0 + 0,04 | 0,30 |
| Spredning s | √(0,30 / 4) | 0,27 °C |
| Type A, u_A | 0,27 / √5 | 0,12 °C |
| Type B, u_B | fra kalibreringsbeviset | 0,30 °C |
| Samlet u_c | √(0,12² + 0,30²) | 0,32 °C |
| Udvidet U | 2 · 0,32 | 0,65 °C |

Resultat: **80,1 °C ± 0,6 °C (k = 2).** Læg mærke til, at kalibreringen dominerer. Flere aflæsninger hjælper næsten ikke.
</details>

> **Usikkert**
> Ved få målinger (n under ca. 10) bør man egentlig bruge en t-faktor i stedet for k = 2. Det står sandsynligvis i A1 kap. 6–8, som ikke var med.

## Angivelse af resultatet

- Usikkerheden afrundes til 1–2 betydende cifre, og måleværdien afrundes til samme decimal: 80,1 ± 0,6 °C, ikke 80,10 ± 0,646 °C.
- Skriv dækningsfaktoren: (k = 2) eller (ca. 95 %).

### Formler

### Statistik på en måleserie
```
x̄ = Σx / n
s = √( Σ(x − x̄)² / (n − 1) )
u_A = s / √n
```

### Samlet og udvidet usikkerhed
```
u_c = √(u₁² + u₂² + …)       (uafhængige bidrag)
U = k · u_c                  k = 2 ≈ 95 %
Resultat: x̄ ± U (k = 2)
```

### Opløsning som usikkerhedsbidrag (rektangulær fordeling)
```
u = (opløsning / 2) / √3
```


## Emne: Alt du skal bruge til eksamen: Måling og måleusikkerhed
Side: noter/term/maaling-eksamen.html
De vigtigste formler, det du skal kunne forklare, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensformen**
> Eksamensformen for Grundlæggende termodynamik stod ikke i materialet. Tjek læringsmålene. Siden er bygget, så du kan både regne og forklare emnet mundtligt.

Hvis du kun når én ting: kunne forklare forskellen på systematiske og tilfældige fejl, og hvorfor et måleresultat skal have en usikkerhed.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | x̄ = Σx / n | Middelværdi |
| 2 | s = √(Σ(x − x̄)² / (n − 1)) | Spredning på den enkelte måling |
| 3 | u = s / √n | Standardusikkerhed på middelværdien (type A) |
| 4 | u_c = √(u₁² + u₂² + …) | Flere uafhængige bidrag |
| 5 | U = k · u_c, k = 2 | Udvidet usikkerhed, ca. 95 % |
| 6 | u = (opløsning/2) / √3 | Opløsning som bidrag (type B) |

## 2 · Det du skal kunne forklare

### Hvad er en måling?

**Pointe:** en sammenligning med en kendt reference. Resultatet er kun komplet med en usikkerhed og en enhed.

### Systematiske og tilfældige fejl

**Pointe:** systematiske fejl er ens hver gang og fjernes ved kalibrering. Tilfældige fejl svinger og bliver mindre i middelværdien, jo flere målinger.

**Eksempel:** en 2-leder Pt100 viser altid 2,6 °C for meget (systematisk). Støj på signalet giver ±0,2 °C (tilfældig).

### Nøjagtighed og præcision

**Pointe:** præcision er gentagelighed (lille spredning), nøjagtighed er tæt på den sande værdi. Skydeskiven er det bedste billede.

### Type A og type B

**Pointe:** type A findes statistisk ud fra gentagne målinger. Type B findes på anden måde: kalibreringsbevis, datablad, opløsning.

### Sporbarhed

**Pointe:** en ubrudt kæde af kalibreringer tilbage til den nationale standard. Uden den kan målinger ikke sammenlignes.

## 3 · Det du skal kunne tegne

1. **Skydeskiven** fire gange: præcis/nøjagtig, præcis/unøjagtig, upræcis/nøjagtig, upræcis/unøjagtig.
2. **En normalfordeling** med middelværdien og ±2u markeret.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hjælper det at måle 100 gange, hvis termometret er forkert kalibreret?</summary>

Nej. Den tilfældige del bliver mindre, men den systematiske fejl er der stadig. Den kræver kalibrering og korrektion.
</details>

<details markdown="1"><summary>Hvorfor lægges usikkerheder sammen kvadratisk?</summary>

Uafhængige bidrag går sjældent i samme retning på samme tid, så de ophæver delvist hinanden. Kvadratisk sum (som Pythagoras) er det statistisk rigtige.
</details>

<details markdown="1"><summary>Hvordan skriver du et resultat korrekt?</summary>

Måleværdi ± udvidet usikkerhed, enhed og dækningsfaktor: 80,1 °C ± 0,6 °C (k = 2). Usikkerheden med 1–2 betydende cifre, og værdien afrundet til samme decimal.
</details>

<details markdown="1"><summary>Fem målinger giver x̄ = 80,10 og s = 0,27 °C. Kalibreringen giver u = 0,3 °C. Resultat?</summary>

u_A = 0,27/√5 = 0,12. u_c = √(0,12² + 0,3²) = 0,32. U = 0,65. Resultat 80,1 ± 0,6 °C (k = 2).
</details>

## 5 · Faldgruber

- Usikkerheder lagt direkte sammen i stedet for kvadratisk.
- Spredningen s brugt som usikkerhed på middelværdien (glemt √n).
- Alt for mange decimaler i resultatet.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

En måling er en sammenligning med en reference, og et resultat skal have en usikkerhed. Systematiske fejl er ens hver gang og fjernes ved kalibrering, tilfældige fejl svinger og mindskes ved at tage middelværdien af flere målinger. Spredningen s beskriver den enkelte måling, og u = s/√n middelværdien. Type B-bidrag fra kalibrering og opløsning lægges sammen kvadratisk med type A, og den udvidede usikkerhed er U = 2 · u_c for ca. 95 %. Sporbarhed er kæden af kalibreringer tilbage til den nationale standard.
</details>
</div>


## Emne: Tryk
Side: noter/term/tryk.html
Tryk som kraft pr. areal, enheder, absolut tryk og overtryk, hydrostatisk tryk, manometre og trykkets betydning i hydraulik.

### Noter

> **Kilder**
> Ikke dækket af slides i materialet. Noterne bygger på standardteori fra grundlæggende termodynamik.

Tryk er kraft fordelt på et areal. Et stort tryk betyder, at en stor kraft presser på hver kvadratmeter. I en væske eller gas virker trykket lige meget i alle retninger.

```
p = F / A        [Pa = N/m²]
```

## Enheder

| Enhed | I pascal | Bruges til |
|---|---|---|
| 1 Pa | 1 N/m² | SI-enheden, meget lille |
| 1 kPa | 1.000 Pa | Lave tryk, ventilation |
| 1 bar | 100.000 Pa = 100 kPa | Maskinrummet |
| 1 MPa | 1.000.000 Pa = 10 bar | Hydraulik og styrke |
| 1 atm | 101.325 Pa = 1,01325 bar | Standardatmosfære |
| 1 mVS (meter vandsøjle) | ca. 9.810 Pa ≈ 0,1 bar | Pumper og løftehøjde |
| 1 mmHg | 133,3 Pa | Barometre, vakuum |
| 1 psi | 6.895 Pa ≈ 0,069 bar | Amerikansk udstyr |

## Absolut tryk og overtryk

- **Absolut tryk** (bar(a)) måles fra det fuldstændige vakuum.
- **Overtryk** (bar(o) eller barg) er det, et almindeligt manometer viser: trykket over atmosfæretrykket.
- **Undertryk / vakuum** er tryk under atmosfæretrykket.

```
p_abs = p_o + p_atm        p_atm ≈ 1,013 bar
```

> **Faldgrube**
> Idealgasloven og damptabeller bruger **absolut** tryk. Et manometer på en trykluftflaske, der viser 30 bar, betyder ca. 31 bar(a). Glemmer du atmosfæren, regner du massen ca. 3 % for lav, og ved lave tryk bliver fejlen meget større.

## Hydrostatisk tryk

Trykket i en væske stiger med dybden, fordi væsken ovenover vejer.

```
p = ρ · g · h        ρ [kg/m³], g = 9,81 m/s², h [m]
```

10 m vand giver 1000 · 9,81 · 10 = 98.100 Pa ≈ 1 bar. Det er en god huskeregel: **10 meter vandsøjle ≈ 1 bar.**

<div class="m" data-m="tryk"></div>

Hydrostatisk tryk bruges til niveaumåling i tanke (en tryktransmitter i bunden), og det forklarer, hvorfor en pumpe skal yde mere tryk, jo højere den skal løfte.

### U-rørsmanometer

Et U-rør med væske måler en trykforskel som en højdeforskel: Δp = ρ · g · Δh. Med vand måles små tryk (ventilation), med kviksølv store. 760 mm kviksølv svarer til 1 atm: 13.600 · 9,81 · 0,76 = 101.400 Pa.

## Andre trykmålere

- **Bourdonrørsmanometer:** et krumt, fladt rør retter sig ud, når trykket stiger, og bevægelsen drejer viseren. Det almindelige manometer i maskinrummet.
- **Membranmanometer:** en membran bøjer. Bruges til lave tryk og urene medier.
- **Tryktransmitter:** en piezoresistiv eller kapacitiv føler giver et 4–20 mA-signal til automatikken.

## Tryk i hydraulik (Pascals lov)

Et tryk i en lukket væske forplanter sig uformindsket i alle retninger. Derfor kan en lille kraft på et lille stempel løfte en stor kraft på et stort stempel.

```
F = p · A        A = π · D² / 4
```

### Gennemregnet eksempel

En hydraulikcylinder har stempeldiameter 50 mm, og systemtrykket er 100 bar. Hvor stor kraft kan den give? Regn først.

<details markdown="1"><summary>Vis udregning</summary>

A = π · 0,050² / 4 = 1,963 · 10⁻³ m². p = 100 bar = 10 · 10⁶ Pa.
F = p · A = 10 · 10⁶ · 1,963 · 10⁻³ = 19.635 N ≈ 19,6 kN (ca. 2 tons).
</details>

### Formler

### Tryk
```
p = F / A              [Pa = N/m²]
p_abs = p_o + p_atm    p_atm ≈ 1,013 bar
```

### Hydrostatisk tryk
```
p = ρ · g · h
Δp = ρ · g · Δh        (U-rør)
10 m vand ≈ 1 bar
```

### Enheder
```
1 bar = 10⁵ Pa = 100 kPa
1 MPa = 10 bar
1 atm = 1,01325 bar = 760 mmHg
1 psi ≈ 0,0690 bar
```

### Hydraulik
```
F = p · A        A = π · D² / 4
```


## Emne: Alt du skal bruge til eksamen: Tryk
Side: noter/term/tryk-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensformen**
> Eksamensformen for Grundlæggende termodynamik stod ikke i materialet. Tjek læringsmålene. Siden er bygget, så du kan både regne og forklare emnet mundtligt.

Hvis du kun når én ting: kunne forklare absolut tryk og overtryk, og regne hydrostatisk tryk med huskereglen 10 m vand ≈ 1 bar.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | p = F / A | Definitionen |
| 2 | p_abs = p_o + p_atm | Til gasloven og damptabellen |
| 3 | p = ρ · g · h | Væskesøjle, tank, U-rør |
| 4 | F = p · A, A = π · D²/4 | Hydraulikcylinder |
| 5 | 1 bar = 10⁵ Pa, 1 atm = 1,01325 bar | Enheder |

## 2 · Det du skal kunne forklare

### Absolut tryk og overtryk

**Pointe:** absolut tryk regnes fra vakuum, overtryk fra atmosfæren. Manometre viser overtryk.

**Hvorfor det betyder noget:** gasloven og damptabeller gælder for absolut tryk. 0 bar på manometeret er ikke tomt, der er stadig 1 bar luft i flasken.

### Hydrostatisk tryk

**Pointe:** trykket i en væske stiger lineært med dybden, fordi væsken ovenover vejer.

**Tal:** 10 m vand ≈ 0,98 bar. Havvand og olie giver lidt mere og lidt mindre.

### Pascals lov

**Pointe:** tryk i en lukket væske forplanter sig ens i alle retninger. Derfor kan hydraulik forstærke kræfter: F = p · A.

### Bourdonrør

**Pointe:** et fladt, krumt rør retter sig ud, når trykket indeni stiger, og bevægelsen drejer viseren.

## 3 · Det du skal kunne tegne

1. **Trykskala** med vakuum (0 bar(a)), atmosfæren (1 bar(a) = 0 bar(o)) og et overtryk.
2. **U-rørsmanometer** med Δh markeret.
3. **Bourdonrør** med tandhjulsværk og viser.

<details markdown="1"><summary>Tjek din trykskala</summary>

Nederst 0 bar(a) = fuldt vakuum. Ved 1,013 bar(a) ligger atmosfæren = 0 bar(o). Et manometer, der viser 5 bar, ligger ved 6,013 bar(a). Et vakuummeter på −0,9 bar ligger ved 0,11 bar(a).
</details>

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvorfor skal du lægge 1 bar til, før du bruger gasloven?</summary>

Gasloven bygger på molekylernes stød, som er nul ved vakuum. Den gælder derfor kun med absolut tryk.
</details>

<details markdown="1"><summary>Hvad er trykket i bunden af en 6 m høj olietank (ρ = 870)?</summary>

p = 870 · 9,81 · 6 = 51.200 Pa = 0,51 bar(o).
</details>

<details markdown="1"><summary>Hvordan kan man måle niveauet i en tank med en tryktransmitter?</summary>

Transmitteren i bunden måler p = ρ · g · h. Kendes ρ, er h = p / (ρ · g). Er tanken lukket, skal man måle differenstrykket mellem bund og top.
</details>

<details markdown="1"><summary>Hvor stor kraft giver en cylinder på Ø 50 mm ved 100 bar?</summary>

A = 1,963 · 10⁻³ m², F = 10⁷ · 1,963 · 10⁻³ = 19,6 kN.
</details>

## 5 · Faldgruber

- Overtryk sat ind i gasloven.
- bar ikke omregnet til Pa (faktor 10⁵), eller mm ikke til m.
- Diameter brugt i stedet for radius i A = π · r².

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Tryk er kraft pr. areal, p = F/A, i pascal. 1 bar er 100 kPa, og atmosfæren er ca. 1,013 bar. Manometre viser overtryk, og det absolutte tryk er overtrykket plus atmosfæren. Gasloven og damptabeller kræver absolut tryk. I en væske stiger trykket med ρ · g · h, og 10 m vand er ca. 1 bar. Pascals lov siger, at trykket i en lukket væske virker ens overalt, så en hydraulikcylinder giver F = p · A.
</details>
</div>


## Emne: Varmeudvidelse
Side: noter/term/udvidelse.html
Lineær udvidelse og volumenudvidelse, udvidelseskoefficienter, bimetal, termiske spændinger og hvordan man tager højde for udvidelse i rørsystemer.

### Noter

> **Kilder**
> Gruppefremlæggelsen "Typer af termometre", slide 4–5 (metaludvidelse, varmeudvidelseskoefficient, bimetal). Resten er standardteori.

Når et stof bliver varmere, bevæger molekylerne sig mere og fylder mere. Stoffet udvider sig. Hvor meget, afhænger af materialet, og det angives med en **udvidelseskoefficient.**

## Lineær udvidelse

For en stang, et rør eller en aksel er det længden, der betyder noget:

```
ΔL = α · L₀ · Δt
```

α er den lineære udvidelseskoefficient i 1/K. Den fortæller, hvor stor en del af længden stangen vokser med pr. grad.

| Materiale | α [10⁻⁶ /K] |
|---|---|
| Invar (Fe-Ni) | ca. 1,5 |
| Glas | ca. 9 |
| Stål | 11–13 (brug 12) |
| Rustfrit stål (austenitisk) | ca. 16 |
| Kobber | ca. 17 |
| Messing | ca. 19 |
| Aluminium | ca. 23 |

<div class="m" data-m="udvid"></div>

### Gennemregnet eksempel

En 10 m lang damprørsledning af stål monteres ved 20 °C og kører ved 120 °C. Hvor meget bliver den længere? Regn først.

<details markdown="1"><summary>Vis udregning</summary>

ΔL = 12 · 10⁻⁶ · 10 m · 100 K = 0,012 m = **12 mm.**

Det lyder lidt, men kan røret ikke bevæge sig, skal 12 mm optages et sted, ellers bøjer røret eller river beslagene løs.
</details>

## Volumenudvidelse

For væsker og for hele legemer er det rumfanget, der vokser:

```
ΔV = β · V₀ · Δt        β ≈ 3 · α for faste stoffer
```

Væsker udvider sig meget mere end metaller. Olie har β ≈ 0,0007 /K, og vand ca. 0,0002 /K ved 20 °C (stigende med temperaturen).

> **Praksis**
> Derfor har et lukket varmeanlæg en ekspansionsbeholder, og derfor må en olietank aldrig fyldes helt. 1.000 L olie, der varmes 30 K, vokser 0,0007 · 1000 · 30 = 21 L.

> **Vands anomali**
> Vand har sin største massefylde ved ca. 4 °C. Under 4 °C udvider det sig igen, og når det fryser, vokser rumfanget ca. 9 %. Det er derfor, frostsprængte rør og motorblokke opstår.

## Bimetal

To metaller med forskellig α valset sammen. Ved opvarmning bøjer strimlen mod metallet med **mindst** udvidelse, fordi det andet bliver længst. Bruges i termostater, bimetaltermometre og termiske motorværn.

## Termiske spændinger

Kan et emne ikke udvide sig frit, opstår der en spænding. Tøjningen, der "mangler", er α · Δt, og med Hookes lov:

```
σ = E · α · Δt
```

For stål (E = 210.000 MPa) giver 50 K: σ = 210.000 · 12 · 10⁻⁶ · 50 = 126 MPa. Det er over halvdelen af flydegrænsen for almindeligt konstruktionsstål (235 MPa). Se også emnet **Stivhed og materialelære.**

## Sådan tager man højde for udvidelse

- **Kompensatorer** (bælge) og **U-bøjninger** i rørføringer.
- **Glidebeslag** og faste punkter, så røret kan bevæge sig i den rigtige retning.
- **Krympning:** en ring varmes op, så den kan skubbes på en aksel, og sidder fast, når den køler (krympepasning). Omvendt kan et leje køles i tøris.
- **Ventilspillerum** på en motor måles kold, fordi ventilen bliver længere, når den bliver varm.

### Formler

### Lineær udvidelse
```
ΔL = α · L₀ · Δt
L = L₀ · (1 + α · Δt)
```

### Volumenudvidelse
```
ΔV = β · V₀ · Δt
β ≈ 3 · α     (faste stoffer)
```

### Termisk spænding (fastholdt emne)
```
σ = E · α · Δt
```

### Typiske værdier
```
α stål ≈ 12 · 10⁻⁶ /K     α Al ≈ 23 · 10⁻⁶ /K     α Cu ≈ 17 · 10⁻⁶ /K
β olie ≈ 0,0007 /K        β vand ≈ 0,0002 /K (20 °C)
```


## Emne: Alt du skal bruge til eksamen: Varmeudvidelse
Side: noter/term/udvidelse-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensformen**
> Eksamensformen for Grundlæggende termodynamik stod ikke i materialet. Tjek læringsmålene. Siden er bygget, så du kan både regne og forklare emnet mundtligt.

Hvis du kun når én ting: kunne regne ΔL = α · L₀ · Δt og forklare, hvad der sker, når udvidelsen forhindres.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | ΔL = α · L₀ · Δt | Rør, stænger, aksler |
| 2 | ΔV = β · V₀ · Δt | Væsker og hele legemer |
| 3 | β ≈ 3 · α | Faste stoffer |
| 4 | σ = E · α · Δt | Fastholdt emne |
| 5 | α_stål ≈ 12 · 10⁻⁶ /K | Huskeværdi |

## 2 · Det du skal kunne forklare

### Hvorfor stoffer udvider sig

**Pointe:** varmere molekyler svinger mere og fylder mere.

### Bimetal

**Pointe:** to metaller med forskellig α valset sammen bøjer mod det med mindst udvidelse.

**Anvendelse:** termostater, bimetaltermometre og termiske motorværn.

### Termiske spændinger

**Pointe:** kan emnet ikke udvide sig, opstår σ = E · α · Δt. 50 K i fastholdt stål giver 126 MPa.

**Løsning:** kompensatorer, U-bøjninger, glidebeslag og faste punkter.

### Væsker

**Pointe:** væsker udvider sig 10–50 gange mere end stål. Derfor ekspansionsbeholdere og aldrig helt fyldte tanke.

### Vands anomali

**Pointe:** vand er tungest ved 4 °C og vokser ca. 9 %, når det fryser. Frostsprængning.

## 3 · Det du skal kunne tegne

1. **Bimetalstrimmel** kold og varm.
2. **Rørføring med U-bøjning,** fast punkt og glidebeslag.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvor meget bliver 10 m stålrør længere fra 20 til 120 °C?</summary>

ΔL = 12 · 10⁻⁶ · 10 · 100 = 0,012 m = 12 mm.
</details>

<details markdown="1"><summary>Hvorfor måles ventilspillerum på en kold motor?</summary>

Ventilen og stødstangen bliver længere, når de bliver varme. Spillerummet skal være stort nok, til at ventilen stadig lukker helt, når motoren er varm.
</details>

<details markdown="1"><summary>Hvordan monterer man et leje med krympepasning?</summary>

Lejet (den ydre del) varmes op, så det udvider sig og kan skubbes på akslen. Når det køler, trækker det sig sammen og sidder fast. Alternativt køles akslen.
</details>

<details markdown="1"><summary>Hvad sker der i et lukket varmeanlæg uden ekspansionsbeholder?</summary>

Vandet udvider sig, men kan ikke komme nogen steder hen, og vand er næsten usammentrykkeligt. Trykket stiger voldsomt, og sikkerhedsventilen åbner eller noget sprænger.
</details>

## 5 · Faldgruber

- α i 10⁻⁶ glemt, så svaret bliver en million gange for stort.
- L₀ i m, svaret læst som mm.
- Bimetallet bøjet den forkerte vej.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Stoffer udvider sig, når de bliver varme, fordi molekylerne svinger mere. Lineær udvidelse er ΔL = α · L₀ · Δt med α ≈ 12 · 10⁻⁶ /K for stål, og volumenudvidelse ΔV = β · V₀ · Δt med β ≈ 3α for faste stoffer. Væsker udvider sig langt mere, så lukkede systemer har ekspansionsbeholdere. Kan et emne ikke udvide sig, opstår en spænding σ = E · α · Δt, og derfor har rør kompensatorer og glidebeslag. Bimetal udnytter forskellig udvidelse til termostater og motorværn.
</details>
</div>


## Emne: Varme og varmekapacitet
Side: noter/term/varme.html
Varme som energi, specifik varmekapacitet, Q = m · c · Δt, blandingstemperatur, varmeeffekt i en strøm af væske og kalorimetri.

### Noter

> **Kilder**
> Ikke dækket af slides i materialet. Noterne bygger på standardteori.

Varme er energi, der strømmer på grund af en temperaturforskel. Den strømmer altid af sig selv fra varmt til koldt, og den måles i joule (J). I maskinrummet bruger man ofte kJ, MJ og kWh.

```
1 kWh = 3,6 MJ = 3.600 kJ
```

## Specifik varmekapacitet

Den specifikke varmekapacitet c fortæller, hvor meget energi der skal til for at opvarme 1 kg af stoffet 1 K.

```
Q = m · c · Δt        [kJ] = [kg] · [kJ/(kg·K)] · [K]
```

| Stof | c [kJ/(kg·K)] |
|---|---|
| Vand | 4,19 |
| Is | 2,1 |
| Vanddamp (ca.) | 2,0 |
| Smøreolie | ca. 1,9–2,0 |
| Luft (ved konstant tryk), c_p | 1,005 |
| Aluminium | 0,90 |
| Stål | 0,46 |
| Kobber | 0,385 |

Vand har en usædvanlig høj varmekapacitet. Det er grunden til, at vand er så godt et kølemiddel: det kan optage meget varme uden at blive ret meget varmere.

### Gennemregnet eksempel

En varmtvandsbeholder på 200 L skal varmes fra 15 °C til 60 °C med en 3 kW-varmelegeme. Hvor meget energi skal der til, og hvor lang tid tager det? Regn først.

<details markdown="1"><summary>Vis udregning</summary>

m = 200 kg (1 L vand ≈ 1 kg). Q = 200 · 4,19 · 45 = 37.710 kJ = 37,7 MJ = 10,5 kWh.

t = Q / P = 37.710 kJ / 3 kW = 12.570 s = **3,5 timer** (uden varmetab).
</details>

## Varmeeffekt i en strøm

I en varmeveksler eller et kølesystem strømmer væsken hele tiden. Så regner man med massestrøm ṁ (kg/s) i stedet for masse, og får en effekt (kW):

```
Φ = ṁ · c · Δt        [kW] = [kg/s] · [kJ/(kg·K)] · [K]
```

**Eksempel:** 2 kg/s kølevand opvarmes 10 K i motorens køler: Φ = 2 · 4,19 · 10 = 83,8 kW. Det er den varme, kølevandet fjerner fra motoren.

## Blandingstemperatur

Når to stoffer blandes eller bringes i kontakt uden varmetab, afgiver det varme varme, til de har samme temperatur. **Afgivet varme = optaget varme.**

```
m₁ · c₁ · (t₁ − t) = m₂ · c₂ · (t − t₂)

t = (m₁c₁t₁ + m₂c₂t₂) / (m₁c₁ + m₂c₂)
```

<div class="m" data-m="blanding"></div>

**Forudsig først:** 1 kg stål på 200 °C kommes i 2 kg vand på 20 °C. Bliver sluttemperaturen tæt på 110 °C?

<details markdown="1"><summary>Vis svar</summary>

Nej. Vandets varmekapacitet er 2 · 4,19 = 8,38 kJ/K, stålets kun 0,46 kJ/K. Vandet "vinder": t = (8,38 · 20 + 0,46 · 200) / 8,84 = 29,4 °C.
</details>

## Kalorimetri

Med et blandingsforsøg kan man bestemme et ukendt stofs c: varm emnet op til en kendt temperatur, læg det i en kendt mængde vand, mål sluttemperaturen, og løs ligningen for c₂. I praksis skal man også regne med beholderens varmekapacitet (kalorimeterets vandværdi) og varmetabet.

### Formler

### Varmemængde
```
Q = m · c · Δt            [kJ]
1 kWh = 3,6 MJ
```

### Varmeeffekt i en strøm
```
Φ = ṁ · c · Δt            [kW]
ṁ = ρ · V̇                 (V̇ i m³/s)
```

### Blanding (intet tab)
```
t = (m₁c₁t₁ + m₂c₂t₂) / (m₁c₁ + m₂c₂)
```

### Tid og effekt
```
t = Q / P
```

### Typiske c-værdier [kJ/(kg·K)]
```
vand 4,19   is 2,1   damp 2,0   olie ca. 1,9   luft c_p 1,005
stål 0,46   aluminium 0,90   kobber 0,385
```


## Emne: Alt du skal bruge til eksamen: Varme og varmekapacitet
Side: noter/term/varme-eksamen.html
De vigtigste formler, det du skal kunne forklare, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensformen**
> Eksamensformen for Grundlæggende termodynamik stod ikke i materialet. Tjek læringsmålene. Siden er bygget, så du kan både regne og forklare emnet mundtligt.

Hvis du kun når én ting: kunne bruge Q = m · c · Δt og Φ = ṁ · c · Δt, og forklare forskellen på energi og effekt.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | Q = m · c · Δt | Opvarmning af en masse (kJ) |
| 2 | Φ = ṁ · c · Δt | Varmeeffekt i en strøm (kW) |
| 3 | t = (m₁c₁t₁ + m₂c₂t₂) / (m₁c₁ + m₂c₂) | Blanding uden tab |
| 4 | t = Q / P | Opvarmningstid |
| 5 | 1 kWh = 3,6 MJ | Enheder |
| 6 | c_vand = 4,19 kJ/(kg·K) | Huskeværdi |

## 2 · Det du skal kunne forklare

### Specifik varmekapacitet

**Pointe:** den energi, der skal til for at opvarme 1 kg stof 1 K.

**Hvorfor vand er et godt kølemiddel:** c = 4,19 er meget højt. Vandet optager meget varme med lille temperaturstigning.

### Energi og effekt

**Pointe:** energi (kJ, kWh) er en mængde. Effekt (kW) er energi pr. tid. Q = m · c · Δt giver energi, Φ = ṁ · c · Δt giver effekt.

### Blanding

**Pointe:** afgivet varme = optaget varme. Sluttemperaturen ligger tættest på det stof med størst m · c.

### Kalorimetri

**Pointe:** ukendt c bestemmes ved at lægge et opvarmet emne i en kendt mængde vand og måle sluttemperaturen.

## 3 · Det du skal kunne tegne

1. **Energibalance for blanding:** to kasser med m, c, t og en pil med Q fra den varme til den kolde.
2. **Kølevandskreds** med ṁ, t_ind og t_ud ved motoren.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvor lang tid tager det at varme 200 L vand fra 15 til 60 °C med 3 kW?</summary>

Q = 200 · 4,19 · 45 = 37.710 kJ. t = 37.710 / 3 = 12.570 s = 3,5 h.
</details>

<details markdown="1"><summary>Kølevandet fra motoren: 2 kg/s, 70 → 80 °C. Hvor meget varme fjernes?</summary>

Φ = 2 · 4,19 · 10 = 83,8 kW.
</details>

<details markdown="1"><summary>Hvorfor bliver vandet kun lidt varmere, når du lægger et varmt stålemne i?</summary>

Stål har c = 0,46, vand 4,19. Pr. kg kan vandet optage ni gange så meget varme pr. grad. 1 kg stål på 200 °C i 2 kg vand på 20 °C giver kun 29 °C.
</details>

<details markdown="1"><summary>Hvordan bestemmer du c for et ukendt metal?</summary>

Kalorimetri: varm emnet op (fx i kogende vand til 100 °C), læg det i kendt vandmængde, mål sluttemperaturen, og løs m₂c₂(t₂ − t) = m₁c₁(t − t₁) for c₂.
</details>

## 5 · Faldgruber

- kJ og kW blandet sammen.
- Liter brugt som kg for andet end vand (olie har ρ ≈ 870 kg/m³).
- Varmetab ignoreret uden at sige det.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Varme er energi, der strømmer fra varmt til koldt. Den energi, der skal til for at opvarme et stof, er Q = m · c · Δt, hvor c er den specifikke varmekapacitet. Vand har c = 4,19 kJ/(kg·K), hvilket er meget højt og gør vand til et godt kølemiddel. I en strøm regnes effekten Φ = ṁ · c · Δt i kW. Ved blanding uden tab er afgivet varme lig optaget varme, og sluttemperaturen ligger tættest på stoffet med størst m · c. 1 kWh er 3,6 MJ.
</details>
</div>


## Emne: Faseovergange og vanddamp
Side: noter/term/damp.html
Smelte- og fordampningsvarme, opvarmningskurven fra is til damp, kogepunkt og tryk, mættet og overhedet damp, dampkvalitet og entalpi fra damptabellen.

### Noter

> **Kilder**
> Ikke dækket af slides i materialet. Standardteori. Damptabelværdierne er afrundede værdier fra en almindelig damptabel (IAPWS-IF97).

Når et stof skifter tilstand (fast → væske → gas), bruges der energi uden at temperaturen ændrer sig. Den energi kaldes **latent varme** ("skjult" varme), fordi den ikke kan ses på termometret. Varme, der ændrer temperaturen, kaldes **følelig varme.**

## Latent varme

```
Smeltning:    Q = m · L_s        L_s (is) = 334 kJ/kg
Fordampning:  Q = m · r          r (vand, 1 atm) = 2.257 kJ/kg
```

Samme energi frigives igen ved den modsatte overgang: når damp kondenserer, afgiver den r, og når vand fryser, afgiver det L_s. Det er derfor, damp er så effektivt til opvarmning.

## Opvarmningskurven

<div class="m" data-m="opvarm"></div>

**Forudsig først:** hvad kræver mest energi, at varme 1 kg vand fra 0 til 100 °C, eller at fordampe det ved 100 °C?

<details markdown="1"><summary>Vis svar</summary>

Fordampningen: 2.257 kJ mod 419 kJ, altså mere end 5 gange så meget.
</details>

### Gennemregnet eksempel

Hvor meget energi skal der til at gøre 1 kg is på −20 °C til damp på 120 °C ved 1 atm? Regn først.

<details markdown="1"><summary>Vis udregning</summary>

| Trin | Udregning | kJ |
|---|---|---|
| Is −20 → 0 °C | 1 · 2,1 · 20 | 42 |
| Smeltning | 1 · 334 | 334 |
| Vand 0 → 100 °C | 1 · 4,19 · 100 | 419 |
| Fordampning | 1 · 2.257 | 2.257 |
| Damp 100 → 120 °C | 1 · 2,0 · 20 | 40 |
| **I alt** | | **3.092** |
</details>

## Kogepunktet afhænger af trykket

Vand koger ved 100 °C kun ved 1 atm. Højere tryk giver højere kogepunkt, lavere tryk lavere. Sammenhængen mellem tryk og temperatur ved kogning kaldes **mætningskurven.**

| p [bar(a)] | t_s [°C] | h' [kJ/kg] | r [kJ/kg] | h'' [kJ/kg] |
|---|---|---|---|---|
| 0,1 | 45,8 | 192 | 2.392 | 2.584 |
| 0,5 | 81,3 | 340 | 2.305 | 2.645 |
| 1,013 | 100,0 | 419 | 2.257 | 2.676 |
| 2 | 120,2 | 505 | 2.202 | 2.706 |
| 5 | 151,8 | 640 | 2.107 | 2.748 |
| 10 | 179,9 | 763 | 2.015 | 2.777 |
| 20 | 212,4 | 909 | 1.890 | 2.798 |

h' er entalpien af kogende vand, h'' af tør mættet damp, og r = h'' − h' er fordampningsvarmen. Læg mærke til, at r falder, når trykket stiger.

> **Praksis**
> I en kondensator er der vakuum (fx 0,1 bar(a)), så dampen kondenserer ved kun ca. 46 °C og kan køles med havvand. I en dampkedel på 10 bar er vandet 180 °C uden at koge. Falder trykket pludselig (et rør sprænger), koger vandet eksplosivt.

## Damp: mættet, våd og overhedet

- **Våd damp:** en blanding af vanddråber og damp ved mætningstemperaturen. Beskrives med **dampkvaliteten x** (tørhedsgraden): x = 0 er kogende vand, x = 1 er tør mættet damp.
- **Tør mættet damp:** lige netop fordampet, x = 1.
- **Overhedet damp:** opvarmet over mætningstemperaturen. Bruges i turbiner, så der ikke dannes dråber, der slider på skovlene.

```
Våd damp:  h = h' + x · r
```

## Entalpi

Entalpien h (kJ/kg) er den energi, et kg af stoffet indeholder i forhold til et nulpunkt, når man regner med strømmende medier. For vand er nulpunktet ved 0,01 °C. Ved opvarmning i en kedel eller kondensering i en varmeveksler er den overførte varme bare forskellen i entalpi:

```
Φ = ṁ · (h₂ − h₁)
```

### Gennemregnet eksempel

En kedel leverer 500 kg/h mættet damp ved 10 bar(a) med x = 0,9. Hvad er dampens entalpi, og hvor stor effekt afgiver den, når den kondenserer helt til kogende vand ved samme tryk? Regn først.

<details markdown="1"><summary>Vis udregning</summary>

h = h' + x · r = 763 + 0,9 · 2.015 = 763 + 1.813,5 = 2.576 kJ/kg.

Ved kondensering til h' afgives x · r = 1.813,5 kJ/kg.
ṁ = 500 / 3.600 = 0,139 kg/s. Φ = 0,139 · 1.813,5 = **252 kW.**
</details>

### Formler

### Latent varme
```
Q = m · L_s       L_s (is) = 334 kJ/kg
Q = m · r         r (vand, 1 atm) = 2.257 kJ/kg
```

### Våd damp
```
h = h' + x · r        r = h'' − h'
x = 0: kogende vand   x = 1: tør mættet damp
```

### Varme i en strøm
```
Φ = ṁ · (h₂ − h₁)
```

### Mætningstemperaturer (huskeværdier)
```
0,1 bar → 46 °C    1 bar → 100 °C    5 bar → 152 °C
10 bar → 180 °C    20 bar → 212 °C   (absolut tryk)
```


## Emne: Alt du skal bruge til eksamen: Faseovergange og vanddamp
Side: noter/term/damp-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensformen**
> Eksamensformen for Grundlæggende termodynamik stod ikke i materialet. Tjek læringsmålene. Siden er bygget, så du kan både regne og forklare emnet mundtligt.

Hvis du kun når én ting: kunne tegne opvarmningskurven fra is til damp og forklare latent varme, og at kogepunktet stiger med trykket.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | Q = m · L_s, L_s = 334 kJ/kg | Smeltning af is |
| 2 | Q = m · r, r = 2.257 kJ/kg (1 atm) | Fordampning / kondensering |
| 3 | h = h' + x · r | Våd damp |
| 4 | Φ = ṁ · (h₂ − h₁) | Kedel, kondensator, veksler |
| 5 | 1 bar → 100 °C, 10 bar → 180 °C | Mætningstemperatur |

## 2 · Det du skal kunne forklare

### Latent og følelig varme

**Pointe:** følelig varme ændrer temperaturen. Latent varme ændrer tilstanden ved konstant temperatur.

**Tal:** at fordampe 1 kg vand kræver 2.257 kJ, mere end 5 gange de 419 kJ, der skal til for at varme det fra 0 til 100 °C.

### Kogepunkt og tryk

**Pointe:** jo højere tryk, jo højere kogepunkt.

**Praksis:** en kedel på 10 bar har 180 °C vand. En kondensator med vakuum (0,1 bar(a)) kondenserer damp ved ca. 46 °C.

### Våd, mættet og overhedet damp

**Pointe:** våd damp er en blanding med dampkvalitet x. Tør mættet damp har x = 1. Overhedet damp er varmere end mætningstemperaturen.

**Hvorfor overhedning:** i turbinen undgås dråber, der eroderer skovlene.

### Entalpi

**Pointe:** energiindholdet pr. kg i et strømmende medie. Den overførte varme er forskellen i h gange massestrømmen.

## 3 · Det du skal kunne tegne

1. **Opvarmningskurven** (t over Q) fra is ved −20 °C til damp ved 120 °C med vandrette stykker ved 0 og 100 °C.
2. **Mætningskurven** (t_s over p), stigende og krum.

<details markdown="1"><summary>Tjek din opvarmningskurve</summary>

Fem stykker: skrå (is, 42 kJ), vandret ved 0 °C (334 kJ), skrå (vand, 419 kJ), langt vandret ved 100 °C (2.257 kJ), skrå (damp, 40 kJ). Det lange vandrette stykke er det vigtigste.
</details>

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvorfor er damp så godt til opvarmning?</summary>

Når damp kondenserer, afgiver den hele fordampningsvarmen (ca. 2.000 kJ/kg) ved konstant temperatur, og overgangstallet ved kondensering er meget højt.
</details>

<details markdown="1"><summary>Hvad sker der, hvis trykket pludselig falder i en kedel?</summary>

Vandet er varmere end kogepunktet ved det nye tryk, så det koger eksplosivt (flashdamp). Derfor er kedelsprængninger så farlige.
</details>

<details markdown="1"><summary>Find h for damp ved 10 bar(a) og x = 0,9.</summary>

h = 763 + 0,9 · 2.015 = 2.576 kJ/kg.
</details>

<details markdown="1"><summary>Hvorfor falder r, når trykket stiger?</summary>

Ved højere tryk og temperatur ligner væsken og dampen hinanden mere. Ved det kritiske punkt (221 bar, 374 °C) er der ingen forskel, og r = 0.
</details>

## 5 · Faldgruber

- Overtryk brugt i damptabellen (den er i absolut tryk).
- Latent varme glemt, så kun m · c · Δt regnet.
- x brugt på h'' i stedet for på r.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Ved en faseovergang tilføres eller afgives latent varme ved konstant temperatur: 334 kJ/kg ved smeltning af is og 2.257 kJ/kg ved fordampning af vand ved 1 atm. Kogepunktet stiger med trykket, så en kedel på 10 bar har 180 °C, og en kondensator med vakuum kondenserer ved lav temperatur. Våd damp beskrives med dampkvaliteten x og h = h' + x · r. Overhedet damp er varmere end mætningstemperaturen og bruges i turbiner. Varmen i et strømmende medie er Φ = ṁ · (h₂ − h₁).
</details>
</div>


## Emne: Idealgasloven og tilstandsændringer
Side: noter/term/gas.html
Idealgasloven, den kombinerede gaslov, normalkubikmeter, isobar, isokor, isoterm og adiabatisk proces, pV-diagrammet og volumenændringsarbejde.

### Noter

> **Kilder**
> Ikke dækket af slides i materialet. Standardteori.

En gas består af molekyler, der flyver frit rundt og støder ind i beholderens vægge. Stødene er trykket. Gør man gassen varmere, flyver molekylerne hurtigere og støder hårdere: trykket stiger, eller gassen udvider sig.

## Idealgasloven

```
p · V = m · R · T
```

- p er **absolut** tryk i Pa
- V er rumfang i m³
- m er masse i kg
- R er gaskonstanten for den bestemte gas i J/(kg·K). For luft er R = 287 J/(kg·K).
- T er **absolut** temperatur i K

Den gælder godt for luft, nitrogen, ilt og forbrændingsgas ved normale tryk. Den gælder ikke for damp tæt på mætningskurven: der bruges damptabellen.

### Gennemregnet eksempel

En startluftflaske på 0,5 m³ viser 30 bar på manometeret ved 20 °C. Hvor mange kg luft er der i? Og hvad viser manometeret, hvis maskinrummet bliver 50 °C? Regn først.

<details markdown="1"><summary>Vis udregning</summary>

p = 30 + 1,013 = 31,013 bar(a) = 31,013 · 10⁵ Pa. T = 293,15 K.

m = p · V / (R · T) = 31,013 · 10⁵ · 0,5 / (287 · 293,15) = 1.550.650 / 84.134 = **18,4 kg.**

Opvarmning ved konstant volumen: p₂ = p₁ · T₂ / T₁ = 31,013 · 323,15 / 293,15 = 34,19 bar(a). Manometeret viser **33,2 bar.**
</details>

## Den kombinerede gaslov

Er massen den samme før og efter, går m · R ud:

```
p₁ · V₁ / T₁ = p₂ · V₂ / T₂
```

Den er nok til de fleste opgaver om luft i flasker, cylindre og kompressorer.

## Normalkubikmeter

En kubikmeter luft vejer forskelligt alt efter tryk og temperatur. Derfor angiver man gasmængder i **normalkubikmeter (Nm³)**: rumfanget ved 0 °C og 1,01325 bar. 1 Nm³ luft vejer 1,293 kg.

## De fire tilstandsændringer

| Proces | Konstant | Sammenhæng | Arbejde W | Eksempel |
|---|---|---|---|---|
| Isobar | p | V / T = konst. | p · (V₂ − V₁) | Opvarmning af luft i en cylinder med frit stempel |
| Isokor | V | p / T = konst. | 0 | Startluftflaske der bliver varm |
| Isoterm | T | p · V = konst. | p₁V₁ · ln(V₂/V₁) | Langsom kompression med god køling |
| Adiabatisk | ingen varme | p · V^κ = konst. | (p₁V₁ − p₂V₂) / (κ − 1) | Kompressionsslaget i en dieselmotor |

For luft er κ = c_p / c_v = 1,005 / 0,718 = 1,4.

<div class="m" data-m="pv"></div>

**Forudsig først:** luft komprimeres til halvt volumen. Hvilken proces giver højest sluttryk, isoterm eller adiabatisk?

<details markdown="1"><summary>Vis svar</summary>

Adiabatisk. Uden køling bliver luften varm under kompressionen, og den varme luft giver et ekstra tryk. Isoterm: p₂ = 2 bar. Adiabatisk: p₂ = 2^1,4 = 2,64 bar, og temperaturen stiger fra 20 °C til ca. 113 °C.
</details>

### Adiabatisk kompression i en dieselmotor

```
T₂ = T₁ · (V₁/V₂)^(κ−1)        p₂ = p₁ · (V₁/V₂)^κ
```

Med kompressionsforhold ε = 15, 1 bar og 20 °C: T₂ = 293,15 · 15^0,4 = 293,15 · 2,954 = 866 K ≈ **593 °C**, og p₂ = 15^1,4 = 44,3 bar. Det er varmt nok til, at brændstoffet selvantænder. (I virkeligheden er det lidt mindre, fordi cylindervæggen køler.)

## Volumenændringsarbejde og pV-diagrammet

Når en gas udvider sig mod et stempel, udfører den arbejde. Arbejdet er **arealet under kurven** i pV-diagrammet:

```
W = ∫ p dV
```

- Ekspansion (V vokser): W er positivt, gassen afgiver arbejde.
- Kompression (V falder): W er negativt, der skal tilføres arbejde.
- Isokor: ingen volumenændring, intet arbejde.

Et kredsløb (fx en motorcyklus) er en lukket kurve i pV-diagrammet, og arealet inden i kurven er nettoarbejdet pr. cyklus.

### Formler

### Idealgasloven
```
p · V = m · R · T          p og T absolutte
R_luft = 287 J/(kg·K)
ρ = p / (R · T)
```

### Kombineret gaslov
```
p₁V₁ / T₁ = p₂V₂ / T₂
```

### Tilstandsændringer
```
Isobar:      V₁/T₁ = V₂/T₂          W = p · (V₂ − V₁)
Isokor:      p₁/T₁ = p₂/T₂          W = 0
Isoterm:     p₁V₁ = p₂V₂            W = p₁V₁ · ln(V₂/V₁)
Adiabatisk:  p₁V₁^κ = p₂V₂^κ        W = (p₁V₁ − p₂V₂) / (κ − 1)
             T₂/T₁ = (V₁/V₂)^(κ−1) = (p₂/p₁)^((κ−1)/κ)
```

### Luft
```
c_p = 1,005 kJ/(kg·K)    c_v = 0,718 kJ/(kg·K)
R = c_p − c_v = 0,287 kJ/(kg·K)    κ = c_p / c_v = 1,4
1 Nm³ luft = 1,293 kg (0 °C, 1,01325 bar)
```


## Emne: Alt du skal bruge til eksamen: Idealgasloven og tilstandsændringer
Side: noter/term/gas-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensformen**
> Eksamensformen for Grundlæggende termodynamik stod ikke i materialet. Tjek læringsmålene. Siden er bygget, så du kan både regne og forklare emnet mundtligt.

Hvis du kun når én ting: kunne bruge p · V = m · R · T med absolut tryk og temperatur, og tegne de fire tilstandsændringer i et pV-diagram.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | p · V = m · R · T | Masse, tryk eller rumfang af en gas |
| 2 | p₁V₁/T₁ = p₂V₂/T₂ | Samme gas før og efter |
| 3 | p · V^κ = konst., κ = 1,4 | Adiabatisk (ingen varme) |
| 4 | T₂/T₁ = (V₁/V₂)^(κ−1) | Kompressionstemperatur |
| 5 | W = ∫ p dV | Arbejde = areal under kurven |
| 6 | R_luft = 287 J/(kg·K) | Huskeværdi |

## 2 · Det du skal kunne forklare

### Idealgasloven

**Pointe:** tryk, rumfang og temperatur hænger sammen for en gas. Trykket er molekylernes stød på væggene.

**Hvorfor absolutte værdier:** ved 0 K og vakuum er der ingen stød. Formlen bygger på forhold, og de virker kun fra et rigtigt nulpunkt.

### De fire processer

| Proces | Konstant | Hvad sker der |
|---|---|---|
| Isobar | p | Opvarmning → gassen udvider sig |
| Isokor | V | Opvarmning → trykket stiger, intet arbejde |
| Isoterm | T | Kompression med fuld køling, p · V konstant |
| Adiabatisk | Q = 0 | Kompression uden køling, temperaturen stiger |

### Adiabatisk kompression i dieselmotoren

**Pointe:** luften komprimeres så hurtigt, at der ikke når at gå varme ud. Temperaturen stiger til 500–700 °C, og brændstoffet selvantænder.

**Tal:** ε = 15 fra 20 °C giver ca. 593 °C og 44 bar.

### Arbejde i pV-diagrammet

**Pointe:** arbejdet er arealet under kurven. Et kredsløb giver nettoarbejdet som arealet inden i kurven.

## 3 · Det du skal kunne tegne

1. **pV-diagram** med isobar (vandret), isokor (lodret), isoterm og adiabat fra samme startpunkt.
2. **Arealet under kurven** skraveret som arbejde.

<details markdown="1"><summary>Tjek din tegning</summary>

Fra samme punkt ved kompression ligger adiabaten over isotermen (stejlere), fordi temperaturen stiger. Isobaren er vandret, isokoren lodret.
</details>

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvor meget luft er der i en 0,5 m³ flaske på 30 bar(o) og 20 °C?</summary>

m = 31,013 · 10⁵ · 0,5 / (287 · 293,15) = 18,4 kg.
</details>

<details markdown="1"><summary>Hvorfor stiger manometertrykket på en startluftflaske, når maskinrummet bliver varmt?</summary>

Isokor proces: V er konstant, så p/T er konstant. Fra 20 til 50 °C stiger det absolutte tryk med faktoren 323/293 = 1,10.
</details>

<details markdown="1"><summary>Hvorfor har en luftkompressor mellemkøler?</summary>

Kompressionen er tæt på adiabatisk, så luften bliver meget varm. Køling mellem trinene bringer processen tættere på isoterm, som kræver mindre arbejde og giver køligere, tættere luft.
</details>

<details markdown="1"><summary>Hvad er et normalkubikmeter?</summary>

Rumfanget ved 0 °C og 1,01325 bar. 1 Nm³ luft vejer 1,293 kg. Det gør gasmængder sammenlignelige uanset tryk og temperatur.
</details>

## 5 · Faldgruber

- Overtryk eller °C sat ind i gasloven.
- R = 8,314 brugt pr. kg i stedet for 287.
- Isoterm og adiabat byttet om.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Idealgasloven p · V = m · R · T gælder for luft og andre gasser med absolut tryk og temperatur, og for luft er R = 287 J/(kg·K). For samme gas før og efter gælder p₁V₁/T₁ = p₂V₂/T₂. Ved isobar er trykket konstant, ved isokor rumfanget (og arbejdet nul), ved isoterm temperaturen, og ved adiabatisk går der ingen varme ind eller ud, så p · V^1,4 er konstant og temperaturen stiger ved kompression. Det er sådan, en dieselmotor tænder brændstoffet. Arbejdet er arealet under kurven i pV-diagrammet.
</details>
</div>


## Emne: Energi, effekt og virkningsgrad
Side: noter/term/energi.html
Termodynamikkens 1. og 2. hovedsætning, indre energi, arbejde og varme, effekt, brændværdi, specifikt brændstofforbrug, virkningsgrad i en kæde og Carnot.

### Noter

> **Kilder**
> Ikke dækket af slides i materialet. Standardteori.

Energi kan omdannes, men den kan hverken opstå eller forsvinde. Det er termodynamikkens 1. hovedsætning, og det er grundlaget for alle energiregnskaber i maskinrummet.

## 1. hovedsætning

For et lukket system (en gas i en cylinder):

```
Q = ΔU + W
```

Den tilførte varme Q går dels til at øge gassens **indre energi** U (den bliver varmere), dels til at udføre **arbejde** W (den skubber stemplet).

For et åbent system med en strøm igennem (kedel, turbine, pumpe, varmeveksler) bruger man entalpi:

```
Φ − P = ṁ · (h₂ − h₁)        (når kinetisk og potentiel energi ses bort fra)
```

Φ er tilført varmeeffekt, og P er den akseleffekt, systemet afgiver.

> **Fortegn**
> Her regnes tilført varme og afgivet arbejde som positive. Nogle bøger bruger andre fortegn. Tjek hvilken konvention bogen bruger.

## Energi, arbejde og effekt

| Størrelse | Enhed | Sammenhæng |
|---|---|---|
| Energi, arbejde, varme | J, kJ, kWh | 1 kWh = 3,6 MJ |
| Effekt | W, kW | P = W / t |
| Mekanisk arbejde | J | W = F · s |
| Akseleffekt | W | P = M · ω = 2π · n · M |

## Brændværdi og brændstofforbrug

Brændværdien H (kJ/kg) er den energi, der frigives ved fuldstændig forbrænding. Den **nedre brændværdi** H_n regner med, at vandet i røggassen forbliver damp, og bruges ved motorer. Marine diesel har H_n ≈ 42,7 MJ/kg.

```
Φ_brændsel = ṁ_b · H_n
η = P_aksel / Φ_brændsel
b = ṁ_b / P   [g/kWh]          b = 3.600.000 / (η · H_n [kJ/kg])
```

### Gennemregnet eksempel

En hjælpemotor yder 500 kW på akslen med en virkningsgrad på 42 %. Brændstoffets H_n = 42.700 kJ/kg. Hvad er brændstofforbruget i kg/h og det specifikke forbrug? Regn først.

<details markdown="1"><summary>Vis udregning</summary>

Φ_b = P / η = 500 / 0,42 = 1.190,5 kW.
ṁ_b = 1.190,5 / 42.700 = 0,02788 kg/s = **100,4 kg/h.**
b = 100.400 g/h / 500 kW = **201 g/kWh.**
</details>

## Virkningsgrad

```
η = nyttig effekt / tilført effekt = P_ud / P_ind
```

Virkningsgraden er altid under 1. Resten bliver til tab, næsten altid som varme. I en kæde af maskiner **ganges** virkningsgraderne:

```
η_total = η₁ · η₂ · η₃ · …
```

<div class="m" data-m="eta"></div>

## 2. hovedsætning

Varme strømmer af sig selv kun fra varmt til koldt. Og en varmemaskine kan aldrig omdanne al tilført varme til arbejde: noget skal afgives til et koldere reservoir (kølevand, omgivelser). Den højest mulige virkningsgrad er **Carnot-virkningsgraden:**

```
η_Carnot = 1 − T_kold / T_varm        T i kelvin
```

En dampturbine med damp på 550 °C og kondensator på 30 °C kan højst få η = 1 − 303,15 / 823,15 = 0,63. I praksis får et dampkraftværk 35–45 %, fordi processen ikke er ideel.

> **Faldgrube**
> Carnot-formlen kræver kelvin. Med °C får du 1 − 30/550 = 0,95, hvilket er helt forkert.

**Forudsig først:** hvorfor kan et varmepumpeanlæg levere mere varme, end det bruger af el (COP over 1), når virkningsgraden altid er under 1?

<details markdown="1"><summary>Vis svar</summary>

Varmepumpen laver ikke varmen af el. Den bruger el til at **flytte** varme fra et koldt sted (luft, havvand) til et varmt. Den leverede varme er elen plus den optagne varme, så 1. hovedsætning holder stadig. COP er ikke en virkningsgrad.
</details>

### Formler

### 1. hovedsætning
```
Lukket system:   Q = ΔU + W
Åbent system:    Φ − P = ṁ · (h₂ − h₁)
ΔU = m · c_v · Δt   (idealgas)
```

### Effekt og arbejde
```
P = W / t        W = F · s        P = 2π · n · M  (n i o/s)
1 kWh = 3,6 MJ
```

### Brændstof
```
Φ_b = ṁ_b · H_n
η = P / Φ_b
b = 3.600.000 / (η · H_n)   [g/kWh], H_n i kJ/kg
```

### Virkningsgrad
```
η = P_ud / P_ind
η_total = η₁ · η₂ · η₃
Tab = P_ind − P_ud
```

### Carnot
```
η_Carnot = 1 − T_kold / T_varm     (kelvin)
```


## Emne: Alt du skal bruge til eksamen: Energi, effekt og virkningsgrad
Side: noter/term/energi-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensformen**
> Eksamensformen for Grundlæggende termodynamik stod ikke i materialet. Tjek læringsmålene. Siden er bygget, så du kan både regne og forklare emnet mundtligt.

Hvis du kun når én ting: kunne formulere 1. og 2. hovedsætning med et eksempel fra maskinrummet, og regne en virkningsgrad og et brændstofforbrug.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | Q = ΔU + W | 1. hovedsætning, lukket system |
| 2 | Φ − P = ṁ · (h₂ − h₁) | 1. hovedsætning, åbent system |
| 3 | η = P_ud / P_ind | Virkningsgrad |
| 4 | η_total = η₁ · η₂ · η₃ | Kæde af maskiner |
| 5 | Φ_b = ṁ_b · H_n | Brændstoffets effekt |
| 6 | η_Carnot = 1 − T_k / T_v | Største mulige virkningsgrad (kelvin) |

## 2 · Det du skal kunne forklare

### 1. hovedsætning

**Pointe:** energi kan omdannes, men ikke opstå eller forsvinde.

**Eksempel:** i en dieselmotor bliver brændstoffets energi til akselarbejde (ca. 45 %), varme i kølevandet, varme i udstødningen og stråling. Summen er lig den tilførte energi.

### 2. hovedsætning

**Pointe:** varme strømmer af sig selv kun fra varmt til koldt, og en varmemaskine skal altid afgive noget varme til et koldere sted.

**Konsekvens:** η er altid under Carnot-virkningsgraden. 550 °C og 30 °C giver højst 63 %.

### Virkningsgrad

**Pointe:** nyttig effekt delt med tilført effekt. Resten er tab, næsten altid varme.

**I en kæde ganges de:** 0,9 · 0,35 · 0,96 = 0,30.

### Specifikt brændstofforbrug

**Pointe:** gram brændstof pr. kWh akselarbejde. Jo lavere, jo bedre. Moderne store dieselmotorer ligger på ca. 160–200 g/kWh.

### COP er ikke en virkningsgrad

**Pointe:** en varmepumpe flytter varme. Leveret varme = el + optaget varme, så COP kan være 3–5 uden at bryde 1. hovedsætning.

## 3 · Det du skal kunne tegne

1. **Energistrømsdiagram (Sankey)** for en dieselmotor: brændstof ind, akselarbejde, kølevand, udstødning og stråling ud.
2. **Varmemaskine** som kasse mellem et varmt og et koldt reservoir med Q_v ind, W ud og Q_k ud.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvad er brændstofforbruget for en motor på 500 kW med η = 42 % og H_n = 42.700 kJ/kg?</summary>

Φ_b = 500/0,42 = 1.190,5 kW. ṁ = 1.190,5/42.700 = 0,0279 kg/s = 100,4 kg/h. b = 201 g/kWh.
</details>

<details markdown="1"><summary>Hvorfor kan et dampkraftværk ikke få 100 % virkningsgrad, selv uden friktion?</summary>

2. hovedsætning: dampen skal kondenseres, og fordampningsvarmen afgives til kølevandet. Carnot-grænsen er 1 − T_k/T_v.
</details>

<details markdown="1"><summary>Hvordan kan man udnytte tabene fra en motor?</summary>

Spildvarmegenvinding: udstødningskedel til damp, ferskvandsgenerator på kølevandet, varme til opholdsrum og brændstofopvarmning. Det hæver den samlede energiudnyttelse, ikke motorens η.
</details>

<details markdown="1"><summary>Gas tilføres 50 kJ og udfører 20 kJ arbejde. Hvad sker der med den indre energi?</summary>

ΔU = 50 − 20 = 30 kJ. Gassen bliver varmere.
</details>

## 5 · Faldgruber

- Virkningsgrader lagt sammen i stedet for ganget.
- Carnot regnet i °C.
- kW og kWh blandet sammen.
- COP kaldt virkningsgrad.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

1. hovedsætning er energibevarelse: Q = ΔU + W i et lukket system, og Φ − P = ṁ · Δh i et åbent. 2. hovedsætning siger, at varme kun strømmer af sig selv fra varmt til koldt, og at en varmemaskine altid må afgive varme til et koldere sted, så η er under Carnot-grænsen 1 − T_k/T_v i kelvin. Virkningsgraden er nyttig effekt delt med tilført, og i en kæde ganges de. Brændstofforbruget findes som P/(η · H_n), og det specifikke forbrug i g/kWh er et mål for motorens økonomi.
</details>
</div>


## Emne: Varmetransmission
Side: noter/term/varmetransmission.html
Varmeledning, konvektion og stråling, varmeledningsevne, overgangstal, U-værdi og isolering, og hvordan varme overføres i en varmeveksler.

### Noter

> **Kilder**
> Ikke dækket af slides i materialet. Standardteori. Strålingsdelen hænger sammen med IR-termometret i emnet Termometre.

Varme kan bevæge sig på tre måder: ved **ledning** gennem et materiale, ved **konvektion** med en strømmende væske eller gas, og ved **stråling** som elektromagnetiske bølger. I praksis sker det ofte alle tre på én gang.

## Varmeledning (konduktion)

Varmen vandrer gennem materialet fra molekyle til molekyle. Hvor godt det går, afhænger af **varmeledningsevnen λ** (lambda) i W/(m·K).

```
Φ = λ · A · Δt / d        [W]
```

| Materiale | λ [W/(m·K)] |
|---|---|
| Kobber | ca. 390 |
| Aluminium | ca. 220 |
| Stål | ca. 50 |
| Rustfrit stål | ca. 15 |
| Murværk | ca. 0,6 |
| Vand | ca. 0,6 |
| Mineraluld | ca. 0,04 |
| Stillestående luft | ca. 0,026 |

Isoleringsmaterialer virker, fordi de holder luft stille i små lommer.

## Konvektion

En væske eller gas strømmer forbi en overflade og tager varmen med. Overgangen beskrives med **varmeovergangstallet h** (også kaldet α) i W/(m²·K):

```
Φ = h · A · Δt
```

| Situation | h [W/(m²·K)] |
|---|---|
| Luft, naturlig konvektion | 5–25 |
| Luft, blæser | 25–250 |
| Vand, strømmende | 500–10.000 |
| Kondenserende damp | 5.000–100.000 |

**Naturlig konvektion** drives af, at varm væske er lettere og stiger op. **Tvungen konvektion** drives af en pumpe eller blæser og er langt mere effektiv.

## Stråling

Alle legemer udsender varmestråling, og jo varmere, jo mere. Stråling kræver intet medium og går også gennem vakuum.

```
Φ = ε · σ · A · (T₁⁴ − T₂⁴)        σ = 5,67 · 10⁻⁸ W/(m²·K⁴)
```

ε (emissionstallet) er mellem 0 og 1. Mat sort er tæt på 1, blankt metal tæt på 0. Det er derfor, rør i maskinrummet isoleres og beklædes med blank aluminium.

<div class="m" data-m="straal"></div>

## Gennemgang gennem en væg: U-værdi

Varmen fra et medium gennem en væg til et andet medium skal igennem flere "modstande" i serie: overgangen på indersiden, hvert lag i væggen og overgangen på ydersiden. Modstandene lægges sammen ligesom elektriske modstande i serie.

```
R = 1/h_i + d₁/λ₁ + d₂/λ₂ + … + 1/h_u      [m²·K/W]
U = 1 / R                                 [W/(m²·K)]
Φ = U · A · Δt
```

<div class="m" data-m="vaeg"></div>

### Gennemregnet eksempel

En 10 mm stålvæg med 50 mm mineraluld har 180 °C inde og 25 °C ude, og h_i = h_u = 10 W/(m²·K). Find U, varmetabet pr. m², og overfladetemperaturen på ydersiden. Regn først.

<details markdown="1"><summary>Vis udregning</summary>

| Lag | Udregning | R [m²K/W] |
|---|---|---|
| Overgang inde | 1 / 10 | 0,100 |
| Stål | 0,010 / 50 | 0,0002 |
| Mineraluld | 0,050 / 0,04 | 1,250 |
| Overgang ude | 1 / 10 | 0,100 |
| **I alt** | | **1,450** |

U = 1 / 1,45 = 0,69 W/(m²·K). q = 0,69 · 155 = 107 W/m².
Yderste overflade: t = 25 + 107 / 10 = 35,7 °C.

Uden isolering er R = 0,2, U = 5,0 og q = 774 W/m², og overfladen bliver ca. 102 °C. Læg mærke til, at stålets bidrag er helt ubetydeligt.
</details>

> **Praksis**
> SOLAS kræver, at varme overflader over 220 °C, hvor brændstof kan sprøjte hen, er isoleret. For personsikkerhed er tommelfingerreglen, at en overflade over ca. 60 °C kan give forbrændinger.

## Varmevekslere

I en varmeveksler (fx ferskvandskøler med havvand) overføres varmen fra det varme medium gennem en metalvæg til det kolde. Temperaturforskellen ændrer sig gennem veksleren, så man bruger den **logaritmiske middeltemperaturdifferens:**

```
Φ = U · A · Δt_m        Δt_m = (Δt₁ − Δt₂) / ln(Δt₁ / Δt₂)
```

Δt₁ og Δt₂ er temperaturforskellen i hver ende. **Modstrøm** (medierne løber hver sin vej) giver større Δt_m og dermed en mindre veksler end **medstrøm.**

**Eksempel:** varmt vand 80 → 50 °C, koldt 20 → 40 °C i modstrøm: Δt₁ = 80 − 40 = 40 K, Δt₂ = 50 − 20 = 30 K. Δt_m = 10 / ln(40/30) = 34,8 K.

### Formler

### Ledning
```
Φ = λ · A · Δt / d
```

### Konvektion
```
Φ = h · A · Δt
```

### Stråling
```
Φ = ε · σ · A · (T₁⁴ − T₂⁴)     σ = 5,67 · 10⁻⁸ W/(m²K⁴), T i kelvin
```

### Sammensat væg
```
R = 1/h_i + Σ(d/λ) + 1/h_u
U = 1/R
Φ = U · A · Δt
t_overflade = t_u + q / h_u
```

### Varmeveksler
```
Φ = U · A · Δt_m
Δt_m = (Δt₁ − Δt₂) / ln(Δt₁/Δt₂)
```


## Emne: Alt du skal bruge til eksamen: Varmetransmission
Side: noter/term/varmetransmission-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensformen**
> Eksamensformen for Grundlæggende termodynamik stod ikke i materialet. Tjek læringsmålene. Siden er bygget, så du kan både regne og forklare emnet mundtligt.

Hvis du kun når én ting: kunne forklare ledning, konvektion og stråling med et eksempel på hver fra maskinrummet, og regne en U-værdi.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | Φ = λ · A · Δt / d | Ledning gennem et lag |
| 2 | Φ = h · A · Δt | Konvektion ved en overflade |
| 3 | Φ = ε · σ · A · (T₁⁴ − T₂⁴) | Stråling (kelvin) |
| 4 | R = 1/h_i + Σ d/λ + 1/h_u, U = 1/R | Sammensat væg |
| 5 | Φ = U · A · Δt | Gennemgang |
| 6 | Δt_m = (Δt₁ − Δt₂) / ln(Δt₁/Δt₂) | Varmeveksler |

## 2 · Det du skal kunne forklare

### De tre måder

| Måde | Pointe | Eksempel |
|---|---|---|
| Ledning | Varme vandrer gennem materialet | Gennem rørvæggen i en køler |
| Konvektion | En strømmende væske eller gas tager varmen med | Kølevand langs cylinderforingen |
| Stråling | Elektromagnetiske bølger, intet medium | Varm udstødningsmanifold mod omgivelserne |

### Isolering

**Pointe:** isolering virker ved at holde luft stille. Den største modstand bestemmer det hele, og i en isoleret stålvæg er stålets bidrag ubetydeligt.

### Modstande i serie

**Pointe:** som elektriske modstande: de lægges sammen, og U er den reciprokke værdi.

### Modstrøm

**Pointe:** modstrøm holder en større temperaturforskel gennem hele veksleren og kræver mindre areal end medstrøm.

### Emission

**Pointe:** blank overflade = lav ε = lidt stråling. Derfor alu-beklædning på isolering, og derfor måler IR-termometre blanke flader forkert.

## 3 · Det du skal kunne tegne

1. **Temperaturforløbet gennem en væg** med to lag og overgange: små fald i overgangene og stålet, stort fald i isoleringen.
2. **Varmeveksler i med- og modstrøm** med temperaturkurver for begge medier.

<details markdown="1"><summary>Tjek din vægtegning</summary>

Temperaturen falder lidt i overgangen inde, næsten intet gennem stålet, meget gennem isoleringen (stejlest, fordi λ er lille) og lidt i overgangen ude. Faldet i hvert lag er proportionalt med lagets R.
</details>

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Find U og varmetabet for 10 mm stål + 50 mm mineraluld, 180/25 °C, h = 10.</summary>

R = 0,1 + 0,0002 + 1,25 + 0,1 = 1,45. U = 0,69 W/(m²K). q = 0,69 · 155 = 107 W/m².
</details>

<details markdown="1"><summary>Hvorfor isoleres varme rør i maskinrummet?</summary>

Energitab, personsikkerhed (forbrænding over ca. 60 °C) og brandsikkerhed: SOLAS kræver isolering af flader over 220 °C, hvor olie kan sprøjte hen.
</details>

<details markdown="1"><summary>Hvordan påvirker belægninger en varmeveksler?</summary>

Kalk, slam eller olie lægger et ekstra lag med lav λ (en ekstra modstand). U falder, og veksleren yder mindre. Det ses som stigende temperaturforskel eller faldende Δt på kølevandet.
</details>

<details markdown="1"><summary>Hvorfor er stråling vigtigst ved høje temperaturer?</summary>

Den følger T⁴. Fordobles den absolutte temperatur, bliver strålingen 16 gange større, mens ledning og konvektion kun følger Δt.
</details>

## 5 · Faldgruber

- Stråling regnet i °C.
- mm ikke omregnet til m i d/λ.
- 1/h glemt i U-værdien.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Varme overføres ved ledning gennem materialer (Φ = λ · A · Δt/d), ved konvektion med strømmende medier (Φ = h · A · Δt) og ved stråling (Φ = ε · σ · A · (T₁⁴ − T₂⁴) i kelvin). Gennem en væg lægges modstandene 1/h og d/λ sammen i serie, og U = 1/R. Isolering virker ved stillestående luft og dominerer modstanden. I en varmeveksler bruges Φ = U · A · Δt_m, og modstrøm er mere effektiv end medstrøm. Belægninger sænker U.
</details>
</div>


## Emne: Stivhed og materialelære
Side: noter/term/stivhed.html
Spænding og tøjning, Hookes lov og elasticitetsmodulet (Young's modulus), spændings-tøjningskurven for metaller, stivhed contra styrke og trækprøven.

### Noter

> **Kilder**
> Gruppefremlæggelsen "Stivhed – Materialelære" (Gruppe A): Young's modulus med tabel, typisk stress/strain-kurve for metaller og hvordan man måler stivhed (trækprøve med ekstensometer). Formler og tal er suppleret med standardteori.

Stivhed er, hvor meget et materiale modstår at blive deformeret. Et stift materiale strækker sig kun lidt under en given belastning. Stivhed er **ikke** det samme som styrke: glas er stift, men svagt, og gummi er blødt, men kan holde til meget tøjning.

## Spænding og tøjning

For at kunne sammenligne materialer uafhængigt af emnets størrelse regner man med spænding og tøjning i stedet for kraft og forlængelse.

```
Spænding:  σ = F / A          [N/mm² = MPa]
Tøjning:   ε = ΔL / L₀        [uden enhed, ofte i %]
```

## Hookes lov og elasticitetsmodulet

I det elastiske område er spændingen proportional med tøjningen. Proportionalitetskonstanten er **elasticitetsmodulet E** (Young's modulus):

```
σ = E · ε        E = σ / ε
```

E er materialets stivhed. Det er hældningen på den rette linje i begyndelsen af spændings-tøjningskurven. I det elastiske område går emnet tilbage til sin oprindelige længde, når kraften fjernes.

| Materiale | E [GPa] (fra slides) |
|---|---|
| Gummi | 0,01–0,1 |
| TPU (3D-print) | 0,02–0,05 |
| Nylon PA12 | 1,4–1,8 |
| ABS | 1,5–2,5 |
| PLA | 2,5–3,5 |
| Aluminium | ca. 70 |
| Titan | ca. 110 |
| Stål | ca. 200 (i regneopgaver ofte 210) |

> **Enheder**
> 1 GPa = 1.000 MPa = 1.000 N/mm². Stål har altså E ≈ 210.000 N/mm². Regn med kraft i N og areal i mm², så får du spændingen i MPa direkte.

**Forudsig først:** en stålstang og en aluminiumsstang med samme mål belastes med samme kraft. Hvilken strækker sig mest, og hvor meget mere?

<details markdown="1"><summary>Vis svar</summary>

Aluminium, ca. 3 gange så meget (210 / 70 = 3). Spændingen er den samme, men aluminium er 3 gange mindre stift.
</details>

## Spændings-tøjningskurven for metaller

<div class="m" data-m="stiv"></div>

Kurven fra en trækprøve har nogle vigtige punkter:

| Punkt | Betydning |
|---|---|
| Elastisk område | Ret linje, σ = E · ε. Deformationen går tilbage |
| Flydegrænse R_e (eller R_p0,2) | Her begynder blivende (plastisk) deformation. Konstruktioner dimensioneres efter den |
| Plastisk område | Materialet hærdes og kan tage lidt mere spænding |
| Trækstyrke R_m | Største spænding, materialet kan tåle |
| Indsnævring | Stangen bliver tynd ét sted (halsdannelse) |
| Brud | Brudforlængelsen A [%] er et mål for sejhed (duktilitet) |

R_p0,2 bruges for materialer uden tydelig flydegrænse (fx aluminium og rustfrit stål): den spænding, der giver 0,2 % blivende tøjning.

| Stål | R_e [MPa] | R_m [MPa] |
|---|---|---|
| S235 | 235 | 360–510 |
| S355 | 355 | 470–630 |

## Stivhed af en stang

Stivheden af et helt emne afhænger både af materialet og af geometrien:

```
ΔL = F · L₀ / (E · A)        k = F / ΔL = E · A / L₀
```

En lang og tynd stang er mindre stiv end en kort og tyk, selv af samme materiale.

### Gennemregnet eksempel

En stålstang (E = 210.000 MPa, R_e = 235 MPa) er 2 m lang med tværsnit 200 mm². Den belastes med 30 kN. Find spænding, tøjning, forlængelse og sikkerhed mod flydning. Regn først.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| σ | 30.000 N / 200 mm² | 150 MPa |
| ε | 150 / 210.000 | 0,000714 = 0,071 % |
| ΔL | 0,000714 · 2.000 mm | 1,43 mm |
| Sikkerhed | 235 / 150 | 1,57 |

Stangen er elastisk og går tilbage til 2.000 mm, når kraften fjernes.
</details>

## Hvordan måler man stivhed? (trækprøven)

Slides viser en trækprøvemaskine med et ekstensometer.

1. En standardiseret prøvestav spændes fast i to kæber.
2. Maskinen trækker med stigende kraft, og en kraftmåler registrerer F.
3. **Ekstensometret** klemmer på staven over en kendt målelængde og måler forlængelsen meget præcist.
4. Ud fra F, A₀, ΔL og L₀ tegnes spændings-tøjningskurven, og E findes som hældningen i det elastiske område.

Andre metoder: hårdhedsprøvning (Brinell, Vickers, Rockwell) siger noget om styrken, og slagprøvning (Charpy) om sejheden. Elasticitetsmodulet kan også findes ved ultralyd, fordi lydens hastighed afhænger af E og massefylden.

## Sammenhæng med termodynamik

Et emne, der ikke kan udvide sig frit, får en termisk spænding σ = E · α · Δt (se **Varmeudvidelse**). Derfor betyder både stivheden og udvidelseskoefficienten noget, når man designer rør, cylinderforinger og stempler.

### Formler

### Spænding og tøjning
```
σ = F / A              [MPa = N/mm²]
ε = ΔL / L₀
```

### Hookes lov
```
σ = E · ε
ΔL = F · L₀ / (E · A)
k = E · A / L₀          (stangens stivhed, N/mm)
```

### Sikkerhed
```
n = R_e / σ
σ_tilladt = R_e / n
```

### Termisk spænding
```
σ = E · α · Δt
```

### Typiske værdier
```
E stål ≈ 210 GPa   E Al ≈ 70 GPa   E Ti ≈ 110 GPa
S235: R_e = 235 MPa    S355: R_e = 355 MPa
1 GPa = 1.000 MPa = 1.000 N/mm²
```


## Emne: Alt du skal bruge til eksamen: Stivhed og materialelære
Side: noter/term/stivhed-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensformen**
> Eksamensformen for Grundlæggende termodynamik stod ikke i materialet. Tjek læringsmålene. Siden er bygget, så du kan både regne og forklare emnet mundtligt.

Hvis du kun når én ting: kunne tegne spændings-tøjningskurven, forklare forskellen på stivhed og styrke, og hvordan E måles i en trækprøve.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | σ = F / A | Spænding (N/mm² = MPa) |
| 2 | ε = ΔL / L₀ | Tøjning |
| 3 | σ = E · ε | Hookes lov, elastisk område |
| 4 | ΔL = F · L₀ / (E · A) | Forlængelse af en stang |
| 5 | n = R_e / σ | Sikkerhed mod flydning |
| 6 | E_stål ≈ 210 GPa, E_Al ≈ 70 GPa | Huskeværdier |

## 2 · Det du skal kunne forklare

### Stivhed og styrke

**Pointe:** stivhed (E) er modstand mod elastisk deformation. Styrke (R_e, R_m) er, hvor meget spænding der skal til, før materialet flyder eller brister.

**Eksempel:** glas er stift, men skørt. Gummi er blødt, men kan strækkes meget.

### Young's modulus

**Pointe:** hældningen på den rette linje i spændings-tøjningskurven. En materialekonstant, som næsten ikke afhænger af legering eller varmebehandling.

**Tal fra slides:** gummi 0,01–0,1 GPa, plast 1,5–3,5 GPa, aluminium 70, titan 110, stål ca. 200 GPa.

### Kurvens punkter

**Pointe:** elastisk område, flydegrænse R_e, plastisk område med hærdning, trækstyrke R_m, indsnævring og brud.

### Trækprøven

**Pointe:** en standardprøvestav trækkes med stigende kraft. Kraftmåleren giver F, ekstensometret giver ΔL over en kendt målelængde. E er hældningen i det elastiske stykke.

## 3 · Det du skal kunne tegne

1. **Spændings-tøjningskurven for stål** med R_e, R_m, elastisk og plastisk område og brud.
2. **Trækprøvemaskine** med kæber, prøvestav og ekstensometer.

<details markdown="1"><summary>Tjek din kurve</summary>

Ret, stejl linje fra origo til R_e (ca. 0,1 % tøjning for S235). Derefter et fladt flydeområde, en buet stigning op til R_m (ved 15–20 % tøjning) og et fald til brud efter indsnævringen. Aluminium har ingen tydelig flydegrænse, så man bruger R_p0,2.
</details>

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>En stålstang, 2 m, 200 mm², belastes med 30 kN. Hvad sker der?</summary>

σ = 150 MPa, ε = 0,071 %, ΔL = 1,43 mm. Under R_e = 235, så elastisk. Sikkerhed 1,57.
</details>

<details markdown="1"><summary>Hvorfor bliver en aluminiumskonstruktion mere bøjet end en ens stålkonstruktion?</summary>

E_Al er ca. 1/3 af E_stål. Samme spænding giver 3 gange så stor tøjning.
</details>

<details markdown="1"><summary>Hvad betyder det, at stål er sejt?</summary>

Det har stor brudforlængelse (A ≈ 20 % eller mere) og kan deformeres plastisk, før det brister. Det giver en advarsel før brud.
</details>

<details markdown="1"><summary>Hvordan hænger stivhed sammen med termodynamik?</summary>

Et fastholdt emne, der opvarmes, får spændingen σ = E · α · Δt. Jo stivere materialet er, jo større spænding.
</details>

## 5 · Faldgruber

- kN ikke omregnet til N.
- GPa og MPa blandet (faktor 1.000).
- Stivhed og styrke brugt som samme ord.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Spænding er σ = F/A i MPa, og tøjning er ε = ΔL/L₀. I det elastiske område gælder Hookes lov σ = E · ε, og elasticitetsmodulet E (Young's modulus) er materialets stivhed: ca. 210 GPa for stål og 70 GPa for aluminium. Over flydegrænsen R_e bliver deformationen blivende, og ved trækstyrken R_m er materialet ved sin grænse. Stivhed er ikke styrke. E måles i en trækprøve, hvor kraften og forlængelsen over en målelængde registreres med et ekstensometer, og E er hældningen i det elastiske stykke.
</details>
</div>


## Emne: Samlet formelsamling
Side: noter/term/formelsamling.html
Alle formler fra Grundlæggende termodynamik samlet på ét sted og ordnet efter emne. God til repetition og til at slå op i, når du regner opgaver.

### Formler

> **Husk**
> Formelsamlingen er til opslag. Tjek i læringsmålene, hvilke hjælpemidler du må have med til eksamen.

## Temperatur og temperaturskalaer

#### Omregning mellem skalaer
```
T [K]  = t [°C] + 273,15
t [°C] = T [K] − 273,15
t [°F] = t [°C] · 1,8 + 32
t [°C] = (t [°F] − 32) / 1,8
```

#### Temperaturforskelle
```
Δt [K] = Δt [°C]
Δt [°F] = 1,8 · Δt [°C]
```

#### Faste punkter
```
Absolut nul:          0 K = −273,15 °C = −459,67 °F
Is smelter (1 atm):   273,15 K = 0 °C = 32 °F
Vand koger (1 atm):   373,15 K = 100 °C = 212 °F
```

## Termometre og temperaturmåling

#### Pt100
```
R = R0 · (1 + α · t)          R0 = 100 Ω, α = 0,00385 /°C
t = (R / R0 − 1) / α
Følsomhed: 0,385 Ω/°C
Klasse A: ±(0,15 + 0,002·|t|) °C
Klasse B: ±(0,3 + 0,005·|t|) °C
```

#### NTC-termistor
```
R = R25 · e^(B · (1/T − 1/298,15))     T i kelvin
```

#### Termoelement type K (tilnærmet)
```
U ≈ 41 µV/°C · (t_mål − t_ref)
t_vist = U / k + t_ref        (med koldt loddested-kompensering)
```

#### Ledningsfejl ved 2-leder Pt100
```
Δt = R_ledning / 0,385 Ω/°C
```

## Måling og måleusikkerhed

#### Statistik på en måleserie
```
x̄ = Σx / n
s = √( Σ(x − x̄)² / (n − 1) )
u_A = s / √n
```

#### Samlet og udvidet usikkerhed
```
u_c = √(u₁² + u₂² + …)       (uafhængige bidrag)
U = k · u_c                  k = 2 ≈ 95 %
Resultat: x̄ ± U (k = 2)
```

#### Opløsning som usikkerhedsbidrag (rektangulær fordeling)
```
u = (opløsning / 2) / √3
```

## Tryk

#### Tryk
```
p = F / A              [Pa = N/m²]
p_abs = p_o + p_atm    p_atm ≈ 1,013 bar
```

#### Hydrostatisk tryk
```
p = ρ · g · h
Δp = ρ · g · Δh        (U-rør)
10 m vand ≈ 1 bar
```

#### Enheder
```
1 bar = 10⁵ Pa = 100 kPa
1 MPa = 10 bar
1 atm = 1,01325 bar = 760 mmHg
1 psi ≈ 0,0690 bar
```

#### Hydraulik
```
F = p · A        A = π · D² / 4
```

## Varmeudvidelse

#### Lineær udvidelse
```
ΔL = α · L₀ · Δt
L = L₀ · (1 + α · Δt)
```

#### Volumenudvidelse
```
ΔV = β · V₀ · Δt
β ≈ 3 · α     (faste stoffer)
```

#### Termisk spænding (fastholdt emne)
```
σ = E · α · Δt
```

#### Typiske værdier
```
α stål ≈ 12 · 10⁻⁶ /K     α Al ≈ 23 · 10⁻⁶ /K     α Cu ≈ 17 · 10⁻⁶ /K
β olie ≈ 0,0007 /K        β vand ≈ 0,0002 /K (20 °C)
```

## Varme og varmekapacitet

#### Varmemængde
```
Q = m · c · Δt            [kJ]
1 kWh = 3,6 MJ
```

#### Varmeeffekt i en strøm
```
Φ = ṁ · c · Δt            [kW]
ṁ = ρ · V̇                 (V̇ i m³/s)
```

#### Blanding (intet tab)
```
t = (m₁c₁t₁ + m₂c₂t₂) / (m₁c₁ + m₂c₂)
```

#### Tid og effekt
```
t = Q / P
```

#### Typiske c-værdier [kJ/(kg·K)]
```
vand 4,19   is 2,1   damp 2,0   olie ca. 1,9   luft c_p 1,005
stål 0,46   aluminium 0,90   kobber 0,385
```

## Faseovergange og vanddamp

#### Latent varme
```
Q = m · L_s       L_s (is) = 334 kJ/kg
Q = m · r         r (vand, 1 atm) = 2.257 kJ/kg
```

#### Våd damp
```
h = h' + x · r        r = h'' − h'
x = 0: kogende vand   x = 1: tør mættet damp
```

#### Varme i en strøm
```
Φ = ṁ · (h₂ − h₁)
```

#### Mætningstemperaturer (huskeværdier)
```
0,1 bar → 46 °C    1 bar → 100 °C    5 bar → 152 °C
10 bar → 180 °C    20 bar → 212 °C   (absolut tryk)
```

## Idealgasloven og tilstandsændringer

#### Idealgasloven
```
p · V = m · R · T          p og T absolutte
R_luft = 287 J/(kg·K)
ρ = p / (R · T)
```

#### Kombineret gaslov
```
p₁V₁ / T₁ = p₂V₂ / T₂
```

#### Tilstandsændringer
```
Isobar:      V₁/T₁ = V₂/T₂          W = p · (V₂ − V₁)
Isokor:      p₁/T₁ = p₂/T₂          W = 0
Isoterm:     p₁V₁ = p₂V₂            W = p₁V₁ · ln(V₂/V₁)
Adiabatisk:  p₁V₁^κ = p₂V₂^κ        W = (p₁V₁ − p₂V₂) / (κ − 1)
             T₂/T₁ = (V₁/V₂)^(κ−1) = (p₂/p₁)^((κ−1)/κ)
```

#### Luft
```
c_p = 1,005 kJ/(kg·K)    c_v = 0,718 kJ/(kg·K)
R = c_p − c_v = 0,287 kJ/(kg·K)    κ = c_p / c_v = 1,4
1 Nm³ luft = 1,293 kg (0 °C, 1,01325 bar)
```

## Energi, effekt og virkningsgrad

#### 1. hovedsætning
```
Lukket system:   Q = ΔU + W
Åbent system:    Φ − P = ṁ · (h₂ − h₁)
ΔU = m · c_v · Δt   (idealgas)
```

#### Effekt og arbejde
```
P = W / t        W = F · s        P = 2π · n · M  (n i o/s)
1 kWh = 3,6 MJ
```

#### Brændstof
```
Φ_b = ṁ_b · H_n
η = P / Φ_b
b = 3.600.000 / (η · H_n)   [g/kWh], H_n i kJ/kg
```

#### Virkningsgrad
```
η = P_ud / P_ind
η_total = η₁ · η₂ · η₃
Tab = P_ind − P_ud
```

#### Carnot
```
η_Carnot = 1 − T_kold / T_varm     (kelvin)
```

## Varmetransmission

#### Ledning
```
Φ = λ · A · Δt / d
```

#### Konvektion
```
Φ = h · A · Δt
```

#### Stråling
```
Φ = ε · σ · A · (T₁⁴ − T₂⁴)     σ = 5,67 · 10⁻⁸ W/(m²K⁴), T i kelvin
```

#### Sammensat væg
```
R = 1/h_i + Σ(d/λ) + 1/h_u
U = 1/R
Φ = U · A · Δt
t_overflade = t_u + q / h_u
```

#### Varmeveksler
```
Φ = U · A · Δt_m
Δt_m = (Δt₁ − Δt₂) / ln(Δt₁/Δt₂)
```

## Stivhed og materialelære

#### Spænding og tøjning
```
σ = F / A              [MPa = N/mm²]
ε = ΔL / L₀
```

#### Hookes lov
```
σ = E · ε
ΔL = F · L₀ / (E · A)
k = E · A / L₀          (stangens stivhed, N/mm)
```

#### Sikkerhed
```
n = R_e / σ
σ_tilladt = R_e / n
```

#### Termisk spænding
```
σ = E · α · Δt
```

#### Typiske værdier
```
E stål ≈ 210 GPa   E Al ≈ 70 GPa   E Ti ≈ 110 GPa
S235: R_e = 235 MPa    S355: R_e = 355 MPa
1 GPa = 1.000 MPa = 1.000 N/mm²
```
