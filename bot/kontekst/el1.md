# M4 Elektroteknik 1
Martins noter til faget, fra Maskinenoter.dk.

## Emne: DC-kredse
Side: noter/el1/dc.html
Serie og parallel, Kirchhoffs love, spændings- og strømdeling, maskeligninger, superposition, Thevenin, potentialdiagram og batterier.

### Noter

> **Kilder**
> PP1 DC-kredse · Lab 1 (serie og parallel) · Lab 2 (Thevenin) · Obligatorisk opgavesæt 1, opgave 3 og 5

Alt i DC-kredse bygger på tre ting: Ohms lov (U = R · I), Kirchhoffs strømlov og Kirchhoffs spændingslov. Resten (spændingsdeling, superposition, Thevenin) er genveje, så du slipper for at løse store ligningssystemer.

## Serie og parallel

| | Serie | Parallel |
|---|---|---|
| Fælles størrelse | Strømmen I | Spændingen U |
| Erstatning | R = R1 + R2 + … | 1/R = 1/R1 + 1/R2 + … |
| To modstande | R1 + R2 | R1 · R2 / (R1 + R2) |
| Fordeling | Spændingen deles i forhold til R | Strømmen deles omvendt i forhold til R |

- Parallel er altid mindre end den mindste modstand. Er det ikke det, har du regnet forkert.
- Skriv parallelkoblinger som (R1⁻¹ + R2⁻¹)⁻¹. Det er let at taste og svært at lave fejl i.

## Spændings- og strømdeling

```
Spændingsdeler (serie):   U1 = U · R1 / (R1 + R2)
Strømdeler (parallel):    I1 = I · R2 / (R1 + R2)     ← bemærk: den ANDEN modstand i tælleren
```

Strømmen vælger helst den lette vej, derfor står den modsatte modstand i tælleren.

## Kirchhoffs love

- **1. lov (strømloven, knudepunkt):** ΣI = 0. Det, der løber ind i et knudepunkt, løber ud igen.
- **2. lov (spændingsloven, maske):** ΣE = ΣU i en lukket maske. Går du rundt i masken, kommer du tilbage til samme potential.

Når du opstiller **maskeligninger**, vælger du en omløbsretning i hver maske. Spændingskilder tæller med fortegn efter deres retning, og spændingsfaldene R · I tæller med fortegn efter strømpilens retning. Med tre ukendte strømme skal du bruge tre ligninger: én knudepunktsligning og to maskeligninger.

> **Trykfejl på slides (PP1)**
> Slide 3 skriver I = I1 + I2 + I3 ved en kreds med kun to grene. Det skal være I = I1 + I2. "Kirchoff" staves Kirchhoff.

## Potentialdiagram

Et potentialdiagram viser potentialet (spændingen mod et valgt nulpunkt) i hvert punkt, når du går rundt i kredsen. En spændingskilde giver et spring op, en modstand giver et fald på R · I. Diagrammet er en god kontrol: du skal ende samme sted, som du startede (Kirchhoffs 2. lov).

## Superposition

I en lineær kreds med flere kilder kan du regne virkningen af én kilde ad gangen og lægge resultaterne sammen.

1. Behold én kilde. **Kortslut de andre spændingskilder** (men behold deres indre modstand). En strømkilde afbrydes.
2. Regn strømmene med serie, parallel og strømdeling.
3. Gentag for hver kilde.
4. Læg delstrømmene sammen med fortegn efter en fælles retning.

Superposition gælder kun for strøm og spænding, ikke for effekt, fordi P = R · I² ikke er lineær.

### Gennemregnet eksempel (opgavesæt 1, opgave 5)

Tre grene i parallel mellem to knudepunkter: E1 = 12 V med R_iE1 = 1,5 Ω og R1 = 3 Ω, E2 = 15 V med R_iE2 = 0,2 Ω, og en belastning R2 + R_B = 2 + 5 = 7 Ω. Regn strømmene, før du åbner.

<details markdown="1"><summary>Vis udregning</summary>

| Trin | Udregning | Resultat |
|---|---|---|
| Kun E1 (E2 kortsluttet) | R = 4,5 + (7⁻¹ + 0,2⁻¹)⁻¹ = 4,5 + 0,194 | 4,694 Ω |
| | I_E1' = 12 / 4,694 | 2,556 A |
| | I_RB' = 2,556 · 0,2 / (7 + 0,2) | 0,071 A |
| Kun E2 (E1 kortsluttet) | R = 0,2 + (4,5⁻¹ + 7⁻¹)⁻¹ = 0,2 + 2,739 | 2,939 Ω |
| | I_E2'' = 15 / 2,939 | 5,104 A |
| | I_RB'' = 5,104 · 4,5 / (4,5 + 7) | 1,997 A |
| Sammenlagt | I_RB = 0,071 + 1,997 | 2,068 A |
| | I_E2 = 5,104 − (2,556 − 0,071) | 2,618 A (afgiver) |
| | I_E1 = 2,556 − (5,104 − 1,997) | −0,550 A (oplades) |

Kontrol med knudepunktsmetoden: spændingen over belastningen er 2,068 · 7 = 14,48 V. Det er mere end E1 = 12 V, så E1 bliver opladet. Det passer med det negative fortegn.
</details>

## Thevenin

Enhver lineær kreds set fra to klemmer a og b kan erstattes af én spændingskilde E_Th i serie med én modstand R_Th.

1. **E_Th:** fjern belastningen og regn tomgangsspændingen U_ab (ofte en spændingsdeler).
2. **R_Th:** kortslut alle spændingskilder og regn modstanden set ind fra a og b.
3. **Kontrol:** I_k = E_Th / R_Th er den strøm, du ville få ved kortslutning af a–b.

Bagefter er enhver belastning let: I = E_Th / (R_Th + R_L) og U_ab = E_Th · R_L / (R_Th + R_L).

<details markdown="1"><summary>Forudsig først: ved hvilken belastning får R_L mest effekt?</summary>

Når R_L = R_Th. Så får belastningen P_max = E_Th² / (4 · R_Th), men halvdelen af effekten går tabt i R_Th, så virkningsgraden er kun 50 %. Prøv det i modellen.
</details>

<div class="m" data-m="thevenin"></div>

### Gennemregnet eksempel (opgavesæt 1, opgave 3)

U = 45 V gennem R1 = 1 Ω og R2 ∥ R3 (2 Ω og 3 Ω) ned over R4 = 4 Ω. Fra toppen af R4 går R5 = 5 Ω ud til klemme a.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| R2 ∥ R3 | (2⁻¹ + 3⁻¹)⁻¹ | 1,2 Ω |
| E_Th (tomgang, ingen strøm i R5) | 45 · 4 / (1 + 1,2 + 4) | 29,03 V |
| R_Th (kilden kortsluttet) | 5 + ((1,2 + 1)⁻¹ + 4⁻¹)⁻¹ = 5 + 1,419 | 6,42 Ω |
| U_ab med R_ab = 5 Ω | 29,03 · 5 / (6,42 + 5) | 12,71 V |

Den direkte beregning i den oprindelige kreds giver også 12,71 V. Det er beviset for, at Thevenin-ækvivalenten er rigtig.
</details>

> **Lab 2 (Thevenin)**
> E_Th måles som tomgangsspænding (R4 = ∞), og R_Th findes ud fra kortslutningsstrømmen (R4 = 0) eller ved at måle U_ab ved to belastninger. Målingerne afviger lidt, fordi strømforsyningen også har en indre modstand.

## Batterier og elementer

Et element består af to elektroder i en elektrolyt. Ved afladning sker der oxidation ved den negative elektrode (anoden), og elektronerne løber gennem den ydre kreds til den positive elektrode (katoden).

| | Eksempler fra slides |
|---|---|
| Anode (minus ved afladning) | Grafit eller silicium (Li-ion), lithium, zink (alkaline og zink) |
| Katode (plus ved afladning) | Manganoxid (alkaline), lithiumkoboltoxid, lithiumjernfosfat, nikkel-mangan-koboltoxid (Li-ion) |
| Elektrolyt | Basisk (alkaline), lithiumsalt i organisk opløsning (Li-ion), sur (zink-kul) |

- **Serie:** spændingerne lægges sammen, kapaciteten (Ah) er den samme.
- **Parallel:** kapaciteten lægges sammen, spændingen er den samme. Kun ens celler må parallelkobles.
- Indre modstand og klemspænding hører til tema 11 (akkumulator).

> **Usikkert på slides (PP1, slide 7)**
> Batteriskemaet viser anoden ved plus. Ved afladning er anoden minus, og listen på samme slide (grafit og zink som anode) passer med det. Brug: anode = minus ved afladning.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvorfor står den modsatte modstand i tælleren i strømdelerformlen?
2. Hvad gør du med en spændingskilde, når du "fjerner" den i superposition og i Thevenin?
3. Hvorfor kan superposition ikke bruges til at regne effekt?
4. Hvilken belastning giver maksimal effekt, og hvad er virkningsgraden så?

<details markdown="1"><summary>Svar</summary>

1. Den gren med mindst modstand får mest strøm, så strømmen i gren 1 vokser med R2.
2. Den kortsluttes (erstattes af sin indre modstand).
3. Effekten er R · I², og (I' + I'')² er ikke I'² + I''².
4. R_L = R_Th. Så er virkningsgraden 50 %.
</details>
</div>

### Formler

### Grundlov og erstatning
```
U = R · I              P = U · I = R · I² = U² / R
Serie:     R = R1 + R2 + …
Parallel:  R = (R1⁻¹ + R2⁻¹ + …)⁻¹      to stk.: R1·R2 / (R1 + R2)
```

### Deling
```
U1 = U · R1 / (R1 + R2)        (spændingsdeler)
I1 = I · R2 / (R1 + R2)        (strømdeler)
```

### Kirchhoff
```
ΣI = 0          (knudepunkt)
ΣE = Σ R·I      (maske)
```

### Thevenin
```
E_Th = U_ab i tomgang
R_Th = modstand set fra a–b med kilderne kortsluttet
I = E_Th / (R_Th + R_L)     U_ab = E_Th · R_L / (R_Th + R_L)
P_max = E_Th² / (4 · R_Th)  når R_L = R_Th
```


## Emne: Alt du skal bruge til eksamen: DC-kredse
Side: noter/el1/dc-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensopgaven til temaet**
> "En opgave kunne være at forklare beregning af et givent DC-kredsløb m. batteri." (fra listen over de 13 eksamenstemaer)

Hvis du kun når én ting: kunne tage en kreds med to kilder, vælge metode (superposition, maskeligninger eller Thevenin), regne strømmene og bagefter kontrollere dem med Kirchhoff. Kontrollen er det, der overbeviser censor.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | U = R · I og P = R · I² | Altid |
| 2 | R_serie = R1 + R2 | Samme strøm |
| 3 | R_par = (R1⁻¹ + R2⁻¹)⁻¹ | Samme spænding |
| 4 | U1 = U · R1 / (R1 + R2) | Spændingsdeler |
| 5 | I1 = I · R2 / (R1 + R2) | Strømdeler (modsat modstand i tælleren) |
| 6 | ΣI = 0 og ΣE = Σ R·I | Kirchhoffs 1. og 2. lov |
| 7 | I = E_Th / (R_Th + R_L) | Thevenin |
| 8 | U_kl = E − I · R_i | Batteri med indre modstand |

## 2 · Det du skal kunne forklare

### Kirchhoffs love

**Pointe:** strøm forsvinder ikke i et knudepunkt, og spændingen rundt i en lukket maske summerer til nul.

**Hvorfor:** ladning bevares (1. lov), og potentialet i et punkt har kun én værdi, så du ender samme sted, når du går rundt (2. lov).

### Superposition

**Pointe:** i en lineær kreds kan du regne én kilde ad gangen og lægge strømmene sammen.

**Sådan:** behold én kilde, kortslut de andre (behold deres indre modstand), regn strømmene, gentag, og læg sammen med fortegn. Effekt må ikke lægges sammen, fordi P følger I².

### Thevenin

**Pointe:** set fra to klemmer opfører enhver lineær kreds sig som én kilde E_Th bag én modstand R_Th.

**Sådan:** E_Th er tomgangsspændingen. R_Th er modstanden set ind i kredsen med kilderne kortsluttet. Kontrollér med kortslutningsstrømmen I_k = E_Th / R_Th.

**Tal du kan nævne:** opgavesæt 1, opgave 3 gav E_Th = 29,0 V og R_Th = 6,42 Ω. Med 5 Ω bliver U_ab = 12,7 V både i den rigtige kreds og i Thevenin-kredsen.

### Batteri i kredsen

**Pointe:** et batteri, der får en højere spænding påtrykt udefra, bliver opladet, og strømmen løber ind i plus.

**Tal:** i opgavesæt 1, opgave 5 ligger 14,5 V over belastningen. E1 = 12 V er lavere, så I_E1 bliver −0,55 A, altså ladestrøm.

## 3 · Det du skal kunne tegne

1. En serie- og en parallelkobling med U og I markeret.
2. En kreds med to kilder og tre grene, med strømpile og omløbsretning i to masker.
3. Superpositionens to delkredse ved siden af hinanden.
4. Thevenin-ækvivalenten: E_Th, R_Th og belastningen mellem a og b.
5. Et potentialdiagram for én maske.

## 4 · Spørgsmål du kan forvente

Svar højt, før du åbner.

<details markdown="1"><summary>Hvordan finder du R_Th i en kreds med to batterier?</summary>

Kortslut begge spændingskilder, men lad deres indre modstande sidde. Regn så modstanden set ind fra a og b med serie- og parallelreglerne.
</details>

<details markdown="1"><summary>Hvordan kan du se, om dine strømme er rigtige?</summary>

Brug Kirchhoffs 1. lov i et knudepunkt (summen skal være 0) og 2. lov rundt i en maske (spændingerne skal gå op). Med knudepunktsspændingen kan du også regne hver grenstrøm direkte som (E − U) / R.
</details>

<details markdown="1"><summary>Hvad betyder det, at en strøm bliver negativ i superpositionen?</summary>

At den løber modsat den retning, du antog. For et batteri betyder det, at det bliver opladet i stedet for at afgive strøm.
</details>

<details markdown="1"><summary>Hvorfor er belastningen med maksimal effekt ikke den bedste i praksis?</summary>

Ved R_L = R_Th går halvdelen af effekten tabt i kildens indre modstand. I et forsyningsnet vil man have høj virkningsgrad, så R_L skal være meget større end R_Th.
</details>

<details markdown="1"><summary>Hvad sker der med strømmen og kapaciteten, når du kobler batterier i serie og i parallel?</summary>

Serie: spændingerne lægges sammen, kapaciteten i Ah er uændret. Parallel: kapaciteten lægges sammen, spændingen er uændret, men cellerne skal være ens, ellers lader den ene den anden.
</details>

<details markdown="1"><summary>Hvad er forskellen på anode og katode i et batteri?</summary>

Ved afladning er anoden den negative elektrode, hvor der sker oxidation (fx zink eller grafit i Li-ion). Katoden er den positive elektrode, hvor der sker reduktion (fx manganoxid eller lithiumkoboltoxid).
</details>

## 5 · Faldgruber

- Den forkerte modstand i tælleren i strømdeleren.
- Kilden afbrudt i stedet for kortsluttet i superposition og Thevenin.
- Effekter lagt sammen med superposition.
- Fortegn på delstrømmene glemt, når de lægges sammen.
- Den indre modstand fjernet sammen med kilden.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

En DC-kreds løses med Ohms lov og Kirchhoffs to love: strømmen ind i et knudepunkt er lig strømmen ud, og spændingerne rundt i en maske går op. Serie deler spændingen, parallel deler strømmen. Med flere kilder bruger jeg superposition: én kilde ad gangen, de andre kortsluttet, og strømmene lægges sammen med fortegn. Vil jeg kun kende belastningen, laver jeg en Thevenin-ækvivalent: E_Th er tomgangsspændingen, R_Th er modstanden set ind med kilderne kortsluttet. Et batteri med lavere EMK end spændingen over sig bliver opladet. Til sidst kontrollerer jeg altid med Kirchhoff.
</details>
</div>


## Emne: AC-kredse
Side: noter/el1/ac.html
R, L og C i vekselstrøm, impedanser i serie og parallel, ækvivalentskema, Kirchhoff og Thevenin med komplekse tal, og strøm- og spændingsvektordiagrammer.

### Noter

> **Kilder**
> PP2 AC-kredse · Lab 4 (AC-komponenter i serie og parallel) · Obligatorisk opgavesæt 2, opgave 4 og 8

I vekselstrøm har strøm og spænding både en størrelse og en vinkel. Derfor regner vi med vektorer (komplekse tal), og alle love fra DC gælder stadig, bare vektorielt.

## De tre komponenter

| Komponent | Modstand mod AC | Fase | Hvorfor |
|---|---|---|---|
| Resistans R | R (uafhængig af f) | I i fase med U | Energien bliver til varme |
| Spole L | X_L = ωL = 2πfL | I 90° **efter** U | Spolen modarbejder ændringer i strømmen |
| Kondensator C | X_C = 1/(ωC) | I 90° **før** U | Kondensatoren skal lades op, før spændingen kan stige |

Huskeregel: **ELI the ICE man**. I en spole (L) kommer E (spændingen) før I. I en kondensator (C) kommer I før E.

> **Fortegn på slides (PP2, slide 2)**
> Vektordiagrammerne skriver φ = −90° ved spolen og φ = +90° ved kondensatoren. Det er vinklen fra U til I. I resten af faget (og i cos φ) er φ vinklen fra I til U, så spolen har φ = +90° og kondensatoren φ = −90°. Kurverne på sliden er rigtige.

## Impedans i serie og parallel

Impedansen Z samler modstand og reaktans i ét komplekst tal: Z = R + jX, hvor X_L tæller positivt og X_C negativt.

```
Serie:     Z = R + j(X_L − X_C)         |Z| = √(R² + (X_L − X_C)²)     φ = tan⁻¹((X_L − X_C)/R)
Parallel:  Z = (1/R + 1/(jX_L) + 1/(−jX_C))⁻¹
```

- **Serie:** strømmen er fælles, så den er reference i vektordiagrammet. U_R ligger langs I, U_L 90° foran, U_C 90° bagud.
- **Parallel:** spændingen er fælles, så den er reference. I_R ligger langs U, I_L 90° bagud, I_C 90° foran.
- **Serieresonans:** X_L = X_C ved f₀ = 1 / (2π√(LC)). Z er rent resistiv og mindst, strømmen størst, og U_L og U_C kan hver for sig blive større end U.

<details markdown="1"><summary>Forudsig først: R = 100 Ω, L = 0,32 H og C = 50 µF i serie ved 50 Hz. Er kredsen induktiv eller kapacitiv?</summary>

X_L = 2π · 50 · 0,32 = 100,5 Ω og X_C = 1 / (2π · 50 · 50·10⁻⁶) = 63,7 Ω. X_L > X_C, så kredsen er induktiv. Træk f ned i modellen, og se den blive kapacitiv under resonansfrekvensen (ca. 40 Hz).
</details>

<div class="m" data-m="rlc"></div>

> **Trykfejl på slides (PP2, slide 3)**
> Parallelformlen er skrevet (X_C∠ − 90⁻¹). Det skal være (X_C∠−90°)⁻¹, altså hele leddet opløftet i −1.

## Ækvivalentskema

En virkelig komponent kan tegnes som en serieforbindelse (R_s + jX_s) eller en parallelforbindelse (R_p ∥ jX_p). De to er ækvivalente ved én frekvens:

```
R_p = (R_s² + X_s²) / R_s        X_p = (R_s² + X_s²) / X_s
```

En spole med kobbermodstand tegnes som R_Cu i serie med X_L, og impedansen er Z = √(R_Cu² + X_L²). En blandet kreds reduceres skridt for skridt: hver gren bliver én impedans Z1, Z2 …, og så regnes de sammen som i DC.

## Kirchhoff og Thevenin i AC

- **1. lov:** ΣĪ = 0 vektorielt. Tre grenstrømme på 2 A kan give en samlet strøm på 0, hvis de står 120° fra hinanden.
- **2. lov:** ΣĒ + ΣŪ = 0 vektorielt rundt i masken.
- **Thevenin:** E_Th og Z_Th findes som i DC, bare med komplekse tal. Med to kilder i parallel: Z_Th = (Z_G1⁻¹ + Z_iB⁻¹)⁻¹, og E_Th = E_G1 − Z_G1 · I = E_B + Z_iB · I, hvor I er den strøm, der løber rundt mellem kilderne i tomgang.

> **Brug lommeregneren i polær form**
> Gange og dividere er lettest i polær form (længder ganges, vinkler lægges sammen). Lægge sammen og trække fra er lettest i rektangulær form (a + jb). Skift form undervejs.

## Strøm- og spændingsvektordiagram

Fremgangsmåde for en serieforbindelse (N–R–A–L–B–C–L som på slide 7):

1. Tegn I vandret som reference.
2. U_R langs I fra N til A.
3. U_L lodret op fra A til B.
4. U_C lodret ned fra B til L.
5. Den samlede spænding U_LN går fra N til L, og vinklen fra I op til U_LN er φ.

For en parallelforbindelse tegner du U lodret (eller vandret) og strømmene I_R, I_L og I_C spids til hale. Den samlede strøm er vektoren fra start til slut.

### Gennemregnet eksempel (opgavesæt 2, opgave 4)

R = 35 Ω, en spole med 50 Ω og 0,2 H og en kondensator C i serie. Resonansfrekvensen er 70 Hz. Kredsen sluttes til 230 V, 50 Hz.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| C | 1 / ((2π · 70)² · 0,2) | 25,85 µF |
| X_L ved 50 Hz | 2π · 50 · 0,2 | 62,83 Ω |
| X_C ved 50 Hz | 1 / (2π · 50 · 25,85·10⁻⁶) | 123,2 Ω |
| Z | 85 + j(62,83 − 123,2) = 85 − j60,3 | 104,2 Ω ∠ −35,4° |
| I | 230 / 104,2 | 2,21 A |
| φ | −35,4° | Kapacitiv, strømmen ligger før spændingen |
| U_C | 2,21 · 123,2 | 272 V (mere end de 230 V) |

Under resonansfrekvensen er X_C større end X_L, så kredsen er kapacitiv.
</details>

### Gennemregnet eksempel (opgavesæt 2, opgave 8: tre voltmetre)

En ukendt spole Z (R + jX_L) i serie med R1 = 200 Ω på 50 Hz. V1 over R1 viser 55 V, V2 over Z viser 75 V, og V3 over det hele viser 125 V.

<details markdown="1"><summary>Vis udregning</summary>

De tre spændinger danner en trekant. Vinklen mellem U1 (i fase med I) og U3 findes med cosinusrelationen:

| Størrelse | Udregning | Resultat |
|---|---|---|
| φ for hele kredsen | cos⁻¹((55² + 125² − 75²) / (2 · 55 · 125)) | 18,69° |
| I | 55 / 200 | 0,275 A |
| U_Z som vektor | 125∠18,69° − 55∠0° | 75 V ∠ 32,28° |
| Z | 75 / 0,275 | 272,7 Ω ∠ 32,28° |
| R | 272,7 · cos 32,28° | 230,6 Ω |
| X_L og L | 272,7 · sin 32,28° = 145,6 Ω, L = 145,6 / 314,16 | 0,464 H |
| Spolens P, Q, S | 0,275² · (230,6; 145,6; 272,7) | 17,4 W, 11,0 var, 20,6 VA |
| Hele kredsens P, Q, S | 125 · 0,275 · (cos; sin; 1) | 32,6 W, 11,0 var, 34,4 VA |

Q er den samme for spolen og hele kredsen, fordi R1 ikke har reaktiv effekt.
</details>

> **Lab 4**
> Spolen med jernkerne helt inde, halvt inde og RLC i serie og parallel. Med kernen trukket ud falder L, så strømmen stiger. I serieforsøget opnås resonans, og så er det kun resistanserne, der begrænser strømmen.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvorfor kommer strømmen efter spændingen i en spole?
2. Hvad er reference i vektordiagrammet for en serie- og for en parallelkreds, og hvorfor?
3. Hvad sker der ved serieresonans?
4. Hvorfor kan spændingen over kondensatoren være større end netspændingen?

<details markdown="1"><summary>Svar</summary>

1. Spolen inducerer en modspænding, der modarbejder ændringer i strømmen, så strømmen bygges langsomt op.
2. Serie: strømmen, fordi den er fælles for alle komponenter. Parallel: spændingen, fordi den er fælles.
3. X_L = X_C, så de ophæver hinanden. Z = R, strømmen er størst, og φ = 0.
4. U_L og U_C står modsat hinanden og ophæver delvist hinanden. Hver for sig kan de være store.
</details>
</div>

### Formler

### Reaktans
```
X_L = ω · L = 2π · f · L
X_C = 1 / (ω · C) = 1 / (2π · f · C)
```

### Impedans
```
Serie:     Z = R + j(X_L − X_C)      |Z| = √(R² + (X_L − X_C)²)
Parallel:  Z = (Z1⁻¹ + Z2⁻¹ + …)⁻¹
φ = tan⁻¹((X_L − X_C) / R)          cos φ = R / |Z|
I = U / Z
```

### Resonans
```
f₀ = 1 / (2π · √(L · C))
```

### Ækvivalentskema (serie ↔ parallel)
```
R_p = (R_s² + X_s²) / R_s
X_p = (R_s² + X_s²) / X_s
```

### Cosinusrelationen (tre voltmetre)
```
cos φ = (U1² + U3² − U2²) / (2 · U1 · U3)
```


## Emne: Alt du skal bruge til eksamen: AC-kredse
Side: noter/el1/ac-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensopgaven til temaet**
> "En opgave kunne være at tegne/forklare ækvivalentskemaet for en serie eller parallelkreds."

Hvis du kun når én ting: kunne tegne en serie-RLC og en parallel-RLC med vektordiagram, og forklare hvorfor reference er strømmen i den ene og spændingen i den anden.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | X_L = 2πfL | Spolens reaktans, vokser med f |
| 2 | X_C = 1 / (2πfC) | Kondensatorens reaktans, falder med f |
| 3 | Z = R + j(X_L − X_C) | Serie |
| 4 | Z = (Z1⁻¹ + Z2⁻¹)⁻¹ | Parallel |
| 5 | φ = tan⁻¹(X / R) og cos φ = R / Z | Faseforskydning |
| 6 | f₀ = 1 / (2π√(LC)) | Serieresonans |
| 7 | R_p = (R² + X²) / R, X_p = (R² + X²) / X | Serie ↔ parallel ækvivalent |

## 2 · Det du skal kunne forklare

### Fasen i de tre komponenter

**Pointe:** i R er strøm og spænding i fase, i L ligger strømmen 90° efter, i C ligger den 90° før.

**Hvorfor:** spolen modarbejder ændringer i strømmen med sin selvinduktion. Kondensatoren skal have ladning ind, før spændingen over den kan stige, så strømmen kommer først.

### Ækvivalentskemaet

**Pointe:** en virkelig spole eller en sammensat kreds tegnes som én resistans og én reaktans, enten i serie eller i parallel.

**Sådan:** en spole er R_Cu i serie med X_L. En blandet kreds reduceres gren for gren til Z1, Z2 …, og de regnes sammen som i DC. Serie og parallel ækvivalent giver samme Z ved én frekvens: R_p = (R² + X²) / R.

### Serie mod parallel

| | Serie | Parallel |
|---|---|---|
| Fælles størrelse og reference | I | U |
| Det, der lægges sammen vektorielt | Spændingerne | Strømmene |
| Ved resonans | Z mindst, I størst | Z størst, I mindst |

### Resonans

**Pointe:** ved f₀ er X_L = X_C, så reaktanserne ophæver hinanden.

**Tal:** opgavesæt 2, opgave 4 gav C = 25,85 µF for f₀ = 70 Hz. Ved 50 Hz er kredsen kapacitiv (φ = −35°), I = 2,21 A og U_C = 272 V, altså mere end netspændingen.

## 3 · Det du skal kunne tegne

1. Symbol, vektordiagram og kurve for R, L og C hver for sig.
2. Serie-RLC med vektordiagram: I vandret, U_R, U_L og U_C spids til hale, U som resultant.
3. Parallel-RLC med vektordiagram: U som reference, I_R, I_L, I_C og den samlede I.
4. Impedanstrekanten (R vandret, X lodret, Z som hypotenuse) og effekttrekanten.
5. En spole som ækvivalentskema i serie og i parallel.

<details markdown="1"><summary>Tjek din tegning af serie-RLC</summary>

I vandret. U_R langs I. U_L lodret op fra spidsen af U_R. U_C lodret ned fra spidsen af U_L. U går fra start til slut. Er U_L længere end U_C, peger U opad (induktiv), og φ er positiv.
</details>

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvorfor stiger strømmen i en spole, når du trækker jernkernen ud?</summary>

L afhænger af μ i kernen. Uden jern falder L og dermed X_L = 2πfL, så impedansen falder, og strømmen stiger. Det så I i Lab 4.
</details>

<details markdown="1"><summary>Hvorfor kan U_C være større end netspændingen i en seriekreds?</summary>

U_L og U_C står 180° fra hinanden og ophæver hinanden delvist. Hver for sig er de I · X, og når I er stor tæt på resonans, kan de blive større end U.
</details>

<details markdown="1"><summary>Hvordan finder du R og L i en ukendt spole med tre voltmetre?</summary>

Sæt en kendt R1 i serie. U1, U2 og U3 danner en trekant, og cosinusrelationen giver vinklen. I = U1 / R1. Spolens spænding som vektor er U3 − U1, og Z = U2 / I. R = Z · cos φ_Z og X_L = Z · sin φ_Z.
</details>

<details markdown="1"><summary>Hvad er forskellen på at gange og lægge komplekse tal sammen på lommeregneren?</summary>

Gange og dividere: brug polær form (gang længderne, læg vinklerne sammen). Lægge sammen: brug rektangulær form (a + jb). Det fanger mange fejl, at vinkler bliver lagt sammen ved en addition.
</details>

<details markdown="1"><summary>Hvad viser en negativ vinkel på Z?</summary>

At kredsen er kapacitiv: X_C er større end X_L, og strømmen ligger før spændingen.
</details>

## 5 · Faldgruber

- Spændingerne lagt sammen som tal i stedet for vektorer.
- Grader og radianer blandet sammen på lommeregneren.
- X_C sat ind med plus i en serieimpedans.
- Vinklen på strømmen forvekslet med φ. φ er vinklen fra I til U, så en strøm på ∠+35° med U på ∠0° betyder φ = −35° (kapacitiv).

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

I AC har strøm og spænding en vinkel, så jeg regner med vektorer. R har strøm og spænding i fase, spolen har strømmen 90° efter, kondensatoren 90° før. X_L = 2πfL og X_C = 1/(2πfC). I serie er strømmen fælles og spændingerne lægges vektorielt sammen; i parallel er spændingen fælles og strømmene lægges sammen. Z = R + j(X_L − X_C), og cos φ = R/Z. Ved resonans ophæver X_L og X_C hinanden. Enhver kreds kan tegnes som et ækvivalentskema med én R og én X i serie eller i parallel.
</details>
</div>


## Emne: Kondensatoren
Side: noter/el1/kondensator.html
Elektrisk felt, flux og kapacitans, kondensatorer i serie og parallel, op- og afladning, kapacitans i kabler og luftledninger, og fasekompensering.

### Noter

> **Kilder**
> PP3 Kondensatoren · Obligatorisk opgavesæt 1, opgave 2 · Obligatorisk opgavesæt 2, opgave 6

En kondensator er to ledende plader adskilt af en isolator (dielektrikum). Lægger du en spænding over, samles der +Q på den ene plade og −Q på den anden, og der opstår et elektrisk felt imellem dem. Kondensatoren lagrer energi i feltet.

## Felt, flux og kapacitans

```
C = Q / U = ε · A / a          [F]       ε = ε₀ · ε_r,  ε₀ = 8,85·10⁻¹² F/m
E = U / a                       [V/m]     elektrisk feltstyrke
D = Q / A                       [C/m²]    forskydningstæthed (fluxtæthed)
ψ = E · A = Q / ε               [Vm]      elektrisk flux
W = ½ · C · U²                  [J]       energi i feltet
```

- C vokser med pladearealet A og ε_r og falder med afstanden a.
- Et dielektrikum med højt ε_r polariseres (figur b på slide 2). Molekylerne vender sig, så feltet inde i materialet bliver svagere, og pladerne kan rumme mere ladning ved samme spænding.

### Coulombs lov (opgavesæt 1, opgave 2.2)

```
F = (1 / (4π · ε₀ · ε_r)) · Q1 · Q2 / r²
```

To ladninger på +25 µC og −25 µC med 0,15 m imellem i luft: F = 8,99·10⁹ · 625·10⁻¹² / 0,0225 = **250 N** (tiltrækning). Fordobles afstanden, bliver kraften en fjerdedel: **62,4 N**. I transformerolie (ε_r = 2,2) bliver den 250 / 2,2 = **114 N**.

### To dielektrika i serie (opgavesæt 1, opgave 2.1)

Luft og PVC (ε_r = 7) i lige tykke lag mellem pladerne. Samme ladning går gennem begge lag, så D er ens. Da E = D / ε, bliver feltet i luften **7 gange** større end i PVC, og luftlaget tager 7/8 af spændingen.

<details markdown="1"><summary>Forudsig først: hvad sker der, hvis du øger ε_r i det faste lag? Får luften mere eller mindre af spændingen?</summary>

Mere. Jo bedre det faste materiale er (højere ε_r), jo mere skubbes feltet over i luften. Derfor er luftlommer i kabelisolation og viklinger farlige. Prøv det i modellen.
</details>

<div class="m" data-m="dielektrikum"></div>

## Serie og parallel

| | Serie | Parallel |
|---|---|---|
| Ladning | Q = Q1 = Q2 | Q = Q1 + Q2 |
| Spænding | U = U1 + U2 | U = U1 = U2 |
| Kapacitans | C = (C1⁻¹ + C2⁻¹)⁻¹ | C = C1 + C2 |
| Reaktans | X_C = X_C1 + X_C2 | X_C = (X_C1⁻¹ + X_C2⁻¹)⁻¹ |

Kondensatorer regnes "omvendt" af modstande: parallel lægges sammen, serie regnes som modstande i parallel. Reaktansen X_C = 1/(ωC) regnes derimod som modstande.

> **Trykfejl på slides (PP3, slide 4)**
> Ved parallelforbindelse står Q = Q1 + Q2 [Q]. Enheden er coulomb [C].

## Op- og afladning

Gennem en modstand R lades kondensatoren op med tidskonstanten τ = R · C.

```
Opladning:  u_C = U · (1 − e^(−t/τ))      i = I · e^(−t/τ)      (I = U / R)
Afladning:  u_C = U · e^(−t/τ)            i = −I · e^(−t/τ)
```

| t | 1τ | 2τ | 3τ | 4τ | 5τ |
|---|---|---|---|---|---|
| Opladning | 63,2 % | 86,5 % | 95,0 % | 98,2 % | 99,3 % |
| Afladning | 36,8 % | 13,5 % | 5,0 % | 1,8 % | 0,7 % |

Efter 5τ regnes forløbet som slut. Strømmen er størst i første øjeblik, hvor kondensatoren opfører sig som en kortslutning.

<div class="m" data-m="rc"></div>

> **Sikkerhed**
> En opladet kondensator kan holde på en farlig spænding længe efter, at den er afbrudt (fx i frekvensomformere og kompenseringsanlæg). Aflad og mål, før du rører.

## Kapacitans i kabler og luftledninger

Et kabel er en lang kondensator: lederne er pladerne, og isolationen er dielektrikum. Der er kapacitans mellem lederne (C_c) og fra hver leder til skærm eller jord (C_s). Selv uden belastning trækker kablet en **ladestrøm** I_C = U / X_C, som ligger 90° før spændingen.

- Kabler har meget større kapacitans end luftledninger, fordi lederne ligger tæt og ε_r er større end i luft.
- Lange, ubelastede kabler leverer reaktiv effekt til nettet. Spændingen for enden kan blive højere end ved forsyningen (Ferranti-effekten, går ud over slides).
- Kapacitansen er grunden til, at en isolationsprøve med DC skal have tid, og at et kabel skal aflades bagefter.

## Fasekompensering

Induktive laster (motorer, lysstofrør med spole) trækker en wattløs strøm, der belaster kabler og transformere uden at udføre arbejde. En kondensator i parallel leverer den reaktive strøm lokalt, så nettet kun skal levere den aktive strøm.

```
Q_C = P · (tan φ₁ − tan φ₂)       X_C = U² / Q_C       C = 1 / (ω · X_C)
```

- Den aktive strøm I_w = I · cos φ ændres ikke. Det er kun den wattløse del, der bliver mindre.
- Kompensér ikke til cos φ = 1. Ved lav last kan anlægget blive kapacitivt, og der er risiko for resonans med nettets induktans.

<div class="m" data-m="kompensering"></div>

### Gennemregnet eksempel (opgavesæt 2, opgave 6: lysstofrør)

Et lysstofrør på 24 W med reaktansspole på 230 V, 50 Hz. Strømmen I2 er 0,25 A, og spolen har 4 W tab. Efter kompensering er strømmen I1 = 0,15 A (stadig induktiv).

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| R_rør og R_spole | 24 / 0,25² og 4 / 0,25² | 384 Ω og 64 Ω |
| Z for grenen | 230 / 0,25 | 920 Ω |
| φ for I2 | cos⁻¹((384 + 64) / 920) | 60,9° |
| Spolens impedans | 920∠60,9° − 384 | 806 Ω ∠ 85,5° |
| U over spolen | 806 · 0,25 | 201,5 V |
| Aktiv strøm (uændret) | 0,25 · cos 60,9° | 0,1217 A |
| Ny vinkel | cos⁻¹(0,1217 / 0,15) | 35,7° |
| I_C | 0,25 · sin 60,9° − 0,15 · sin 35,7° = 0,2184 − 0,0876 | 0,131 A |
| C | 0,131 / (230 · 314,16) | 1,81 µF |

U over spolen og røret er tilsammen mere end 230 V, fordi de lægges vektorielt sammen.
</details>

<div class="genkald" markdown="1">
### Test dig selv

1. Hvad sker der med C, hvis du halverer afstanden mellem pladerne?
2. Hvorfor er feltet størst i luftlaget, når luft og PVC sidder i serie?
3. Hvor stor en del af vejen er kondensatoren opladet efter 3τ?
4. Hvilken strøm ændrer sig ikke ved fasekompensering?

<details markdown="1"><summary>Svar</summary>

1. C fordobles, fordi C = εA/a.
2. D er den samme i begge lag, og E = D/ε. Luften har lavest ε, så den får størst E.
3. 95 %.
4. Den aktive strøm (wattstrømmen) I · cos φ.
</details>
</div>

### Formler

### Felt og kapacitans
```
C = Q / U = ε₀ · ε_r · A / a
E = U / a          D = Q / A          ψ = E · A = Q / ε
W = ½ · C · U²
F = Q1 · Q2 / (4π · ε₀ · ε_r · r²)
```

### Serie og parallel
```
Serie:     C = (C1⁻¹ + C2⁻¹)⁻¹      Q ens, U deles
Parallel:  C = C1 + C2              U ens, Q deles
X_C = 1 / (ω · C)
```

### Op- og afladning
```
τ = R · C
Op:   u_C = U · (1 − e^(−t/τ))     i = I · e^(−t/τ)
Af:   u_C = U · e^(−t/τ)           i = −I · e^(−t/τ)
```

### Fasekompensering
```
Q_C = P · (tan φ₁ − tan φ₂)
X_C = U² / Q_C          C = 1 / (ω · X_C) = Q_C / (ω · U²)
cos⁻¹ 0,90 = 25,84°     cos⁻¹ 0,95 = 18,19°
```


## Emne: Alt du skal bruge til eksamen: Kondensatoren
Side: noter/el1/kondensator-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensopgaven til temaet**
> "En opgave kunne være at skitsere et strøm-spændingsdiagram ud fra fasekompensering."

Hvis du kun når én ting: kunne tegne vektordiagrammet før og efter fasekompensering (U som reference, I_w vandret, I_wl nedad, I_C opad) og effekttrekanten med Q_C, og forklare hvad der er vundet.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | C = Q / U = ε₀ε_r · A / a | Kapacitans |
| 2 | E = U / a og D = Q / A | Feltstyrke og fluxtæthed |
| 3 | F = Q1Q2 / (4πε₀ε_r r²) | Coulombs lov |
| 4 | Serie: C = (C1⁻¹ + C2⁻¹)⁻¹, parallel: C = C1 + C2 | Sammenkobling |
| 5 | X_C = 1 / (ωC) | Reaktans |
| 6 | τ = RC, u_C = U(1 − e^(−t/τ)) | Opladning |
| 7 | Q_C = P(tan φ₁ − tan φ₂) | Fasekompensering |
| 8 | C = Q_C / (ω · U²) | Kondensatorens størrelse |

## 2 · Det du skal kunne forklare

### Fasekompensering

**Pointe:** en kondensator i parallel med en induktiv last leverer den wattløse strøm lokalt, så nettet kun leverer den aktive strøm og lidt reaktiv.

**Hvorfor:** kondensatorens strøm ligger 90° før spændingen, og lastens wattløse strøm ligger 90° efter. De peger modsat og ophæver hinanden.

**Hvad vinder man:** mindre strøm i kabler og transformere, mindre tab (R · I²), mindre spændingsfald, og elselskabet tager betaling for reaktiv effekt. P er uændret.

**Tal du kan nævne:** lysstofrøret i opgavesæt 2, opgave 6: strømmen falder fra 0,25 A til 0,15 A med en kondensator på 1,81 µF, mens den aktive strøm på 0,122 A er den samme.

### Elektrisk felt og dielektrikum

**Pointe:** feltet mellem pladerne er E = U / a. Et dielektrikum med højt ε_r gør, at pladerne kan rumme mere ladning ved samme spænding.

**To lag i serie:** samme D i begge lag, så E = D/ε er størst i laget med lavest ε. Luft i serie med PVC (ε_r = 7) får 7 gange feltet. Derfor er luftlommer i isolation farlige.

### Op- og afladning

**Pointe:** spændingen kan ikke springe over en kondensator. Den følger en e-funktion med τ = RC: 63 % efter 1τ og færdig efter ca. 5τ.

### Kabler og luftledninger

**Pointe:** et kabel har kapacitans mellem lederne og mod skærm/jord, så det trækker en ladestrøm, selv når det er ubelastet. Kabler har mere kapacitans end luftledninger.

## 3 · Det du skal kunne tegne

1. Pladekondensatoren med feltlinjer, +Q og −Q, og afstanden a.
2. Op- og afladningskurven med 63 % og 37 % markeret ved 1τ.
3. **Vektordiagrammet for fasekompensering:** U vandret, I_w langs U, I_wl lodret ned, I før kompensering som resultant, I_C lodret op, I_ny som den nye resultant med mindre vinkel.
4. **Effekttrekanten:** P vandret, Q₁ lodret, S₁ som hypotenuse. Q_C trækkes fra oppefra, så Q₂ og S₂ bliver mindre.
5. Diagrammet med kondensatoren i parallel med en spole og en modstand (I2 i lasten, I_C i kondensatoren, I1 fra nettet).

<details markdown="1"><summary>Tjek din skitse af vektordiagrammet</summary>

I_w (wattstrømmen) ligger langs U og er den samme før og efter. I_wl før peger ned. I_C peger op og er kortere end I_wl, så der stadig er lidt induktiv strøm tilbage. Den nye strøm er kortere og ligger tættere på U.
</details>

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvorfor kompenserer man ikke helt til cos φ = 1?</summary>

Ved lav last ville anlægget blive kapacitivt (overkompenseret), og spændingen kan stige. Der er også risiko for resonans mellem kondensatorerne og nettets induktans, især med harmoniske.
</details>

<details markdown="1"><summary>Hvad sker der med strømmen i den induktive last, når du sætter kondensatoren på?</summary>

Intet. Lasten får samme spænding og trækker samme strøm. Det er kun strømmen fra nettet (før knudepunktet), der bliver mindre.
</details>

<details markdown="1"><summary>Hvor skal kondensatorbatteriet sidde, Y eller Δ?</summary>

I Δ får hver kondensator 400 V i stedet for 230 V, så C bliver 3 gange mindre for samme Q_C. Til gengæld skal de tåle højere spænding. (Opgavesæt 3, opgave 7: 29,9 µF i Δ mod 89,6 µF i Y.)
</details>

<details markdown="1"><summary>Hvorfor er en opladet kondensator farlig efter afbrydelse?</summary>

Den holder sin ladning, indtil den aflades gennem en modstand. I store anlæg sidder der afladningsmodstande, men du skal altid måle, før du rører.
</details>

<details markdown="1"><summary>Hvad sker der med C, hvis afstanden mellem pladerne halveres og ε_r fordobles?</summary>

C = εA/a bliver 2 · 2 = 4 gange større.
</details>

## 5 · Faldgruber

- C i serie og parallel regnet som modstande (det er omvendt).
- 230 V brugt i stedet for 400 V for et Δ-koblet batteri.
- Q_C regnet som P · tan φ₂ i stedet for forskellen.
- Wattstrømmen tegnet anderledes efter kompensering.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

En kondensator er to plader med et dielektrikum imellem. C = εA/a. Feltet er E = U/a, og i lag i serie får det materiale med lavest ε den største feltstyrke. Parallel lægges kapacitanser sammen, i serie regnes de som modstande i parallel. Den oplades med τ = RC: 63 % efter 1τ, færdig efter 5τ. I AC ligger strømmen 90° før spændingen, og X_C = 1/(ωC). Det udnyttes til fasekompensering: kondensatorens strøm ophæver lastens wattløse strøm, så nettet leverer mindre strøm ved samme P. Q_C = P(tan φ₁ − tan φ₂) og C = Q_C/(ωU²).
</details>
</div>


## Emne: Magnetisme
Side: noter/el1/magnetisme.html
Magnetisk flux og fluxtæthed, feltstyrke og permeabilitet, magnetiske kredse med og uden luftgab, jerntab og AC-spolen med jernkerne.

### Noter

> **Kilder**
> PP4 Magnetisme · Lab 4 (spole med jernkerne) · Obligatorisk opgavesæt 2, opgave 3 og 9

En strøm gennem en spole skaber et magnetfelt. Hvor stærkt feltet bliver, afhænger af amperevindingerne N · I og af, hvor let fluxen kan løbe gennem kernen. Det regnes på samme måde som en DC-kreds: N · I er "spændingen", fluxen Φ er "strømmen", og reluktansen R_m er "modstanden".

## Flux, fluxtæthed og feltstyrke

```
Φ                    [Wb]       magnetisk flux (antal feltlinjer)
B = Φ / A            [T = Wb/m²] fluxtæthed
H = N · I / l        [A/m]      magnetisk feltstyrke
B = μ · H = μ₀ · μ_r · H        μ₀ = 4π·10⁻⁷ H/m
```

- **μ_r** er materialets relative permeabilitet. Luft har 1, elektroblik typisk 1.000–5.000.
- **B-H-kurven** for jern er ikke lineær. Over ca. 1,2–1,6 T går jernet i **mætning**: μ_r falder, og mere strøm giver næsten ikke mere flux. Det ses på slide 2.

## Magnetiske kredse

| Elektrisk kreds | Magnetisk kreds |
|---|---|
| Spænding U | Magnetomotorisk kraft F_m = N · I [A] |
| Strøm I | Flux Φ [Wb] |
| Modstand R = l / (γ · A) | Reluktans R_m = l / (μ · A) [1/H] |
| U = R · I | N · I = Φ · R_m |

Består kredsen af flere dele (jern og luftgab), sidder reluktanserne i serie:

```
N · I = Φ · (l_Fe / (μ₀ μ_r A_Fe) + δ / (μ₀ A_δ))
```

**Luftgabet dominerer.** Et luftgab på 1 mm har samme reluktans som 2 m jern med μ_r = 2.000. Derfor bruger en motor med luftgab meget af sin magnetiseringsstrøm på at drive fluxen over gabet.

> **Trykfejl på slides (PP4, slide 3)**
> Formlen er skrevet I = Φ · l₁/(μ₁A₁) + Φ · l₂/(μ₂A₂). Venstre side skal være N · I (amperevindinger), ikke I. Ved A_L = A_Fe · σ er σ fyldfaktoren for den lamellerede kerne (andelen af tværsnittet, der er jern). Den sidste tolkning er **usikker**, da sliden ikke forklarer σ.

<details markdown="1"><summary>Forudsig først: kernen har μ_r = 2.000, 400 mm jernvej og et luftgab på 1 mm. Hvor stor en del af amperevindingerne bruges i luftgabet?</summary>

Jernet svarer til 400 / 2.000 = 0,2 mm luft. Gabet er 1 mm. Så gabet bruger 1 / 1,2 ≈ 83 %. Prøv i modellen, og se hvad der sker, når du sætter δ til 0.
</details>

<div class="m" data-m="luftgab"></div>

### Gennemregnet eksempel

En kerne har jernvej 400 mm, A = 4 cm², μ_r = 2.000 og et luftgab på 1 mm. Hvor mange amperevindinger skal der til for B = 1 T?

<details markdown="1"><summary>Vis udregning</summary>

| Del | Udregning | Resultat |
|---|---|---|
| H i jernet | 1 / (4π·10⁻⁷ · 2.000) | 398 A/m |
| N·I i jernet | 398 · 0,399 m | 159 A |
| H i luftgabet | 1 / (4π·10⁻⁷) | 795.800 A/m |
| N·I i luftgabet | 795.800 · 0,001 m | 796 A |
| I alt | 159 + 796 | 955 A, fx 500 vindinger og 1,91 A |
| L | N² / R_m = 500² / (0,399/(μ₀·2000·4·10⁻⁴) + 0,001/(μ₀·4·10⁻⁴)) | 0,105 H |
</details>

### Spolens selvinduktion (opgavesæt 2, opgave 3)

```
L = μ · A · N² / l = N² / R_m
```

L følger N². En ringkerne med 800 vindinger har L = 1,40 H. Bruges et udtag med 500 vindinger, bliver L = 1,40 · (500/800)² = **0,547 H**. Kobbertråden (0,12 mm, 60 mm pr. vinding) har R = 0,0175 · 500 · 0,06 / 0,01131 = 46,4 Ω, så ved 50 Hz er X_L = 171,8 Ω og cos φ = 46,4 / 178 = **0,26**.

## Jerntab

Jerntabet P_Fe er varme i kernen og består af to dele:

| Tab | Årsag | Afhænger af f | Mindskes ved |
|---|---|---|---|
| Hysteresetab P_hy | Domænerne i jernet vendes 2 gange pr. periode, og det koster energi (arealet af hysteresesløjfen) | P_hy ∝ f | Blødt magnetisk materiale med smal sløjfe (siliciumjern, kornorienteret blik) |
| Hvirvelstrømstab P_hv | Den skiftende flux inducerer strømme rundt i selve kernen | P_hv ∝ f² | Lamellering (tynde, isolerede plader) og silicium, der øger jernets resistivitet |

```
P_Fe = P_hy + P_hv        P_hy = k₂ · f        P_hv = k₁ · f²     (ved samme B)
```

- **B_r (remanens)** er den flux, der bliver tilbage, når H = 0. **H_c (koercitivkraft)** er den H, der skal til for at fjerne den.
- Fra 50 til 60 Hz (samme B) stiger hysteresetabet 20 % og hvirvelstrømstabet 44 %.

> **Bemærk**
> P_hv ∝ f² og P_hy ∝ f gælder kun ved konstant fluxtæthed. Holder du spændingen fast og hæver f, falder B (U ≈ 4,44 · f · N · B · A), og så falder jerntabet i stedet. Dette går ud over slides.

## AC-spolen med jernkerne

En spole med jernkerne har både kobbertab og jerntab. Wattmeteret måler summen:

```
P = P_Cu + P_Fe = I² · R_Cu + I² · R_Fe = I² · R_eff
Z = U / I        X_L,eff = √(Z² − R_eff²)        tan α = R_Fe / X_L,eff
```

- **φ** er vinklen mellem U og I.
- **α** er vinklen mellem fluxen Φ og strømmen I. Uden jerntab ligger Φ i fase med I. Hysteresen får Φ til at halte α efter I.

<div class="m" data-m="jernspole"></div>

### Gennemregnet eksempel (opgavesæt 2, opgave 9)

230 V, 50 Hz, I = 1,25 A, P = 250 W og R_Cu = 130 Ω.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| P_Cu | 1,25² · 130 | 203,1 W |
| P_Fe | 250 − 203,1 | 46,9 W |
| φ (U mod I) | cos⁻¹(250 / (230 · 1,25)) | 29,6° |
| Z og R_eff | 230 / 1,25 og 250 / 1,25² | 184 Ω og 160 Ω |
| R_Fe | 160 − 130 | 30 Ω |
| X_L,eff | √(184² − 160²) | 90,9 Ω |
| α (Φ mod I) | tan⁻¹(30 / 90,9) | 18,3° |

> **Usikkert i besvarelsen**
> Opgave 9.2 spørger efter vinklen mellem feltet og strømmen. Den indsendte besvarelse regnede φ = 29,5° (U mod I). Vinklen mellem Φ og I er α ≈ 18,3°.
</details>

<div class="genkald" markdown="1">
### Test dig selv

1. Hvad svarer til spænding, strøm og modstand i en magnetisk kreds?
2. Hvorfor kræver et luftgab så mange amperevindinger?
3. Hvorfor lamellerer man en jernkerne?
4. Hvad er forskellen på vinklen φ og vinklen α i en jernspole?

<details markdown="1"><summary>Svar</summary>

1. N · I, fluxen Φ og reluktansen R_m = l/(μA).
2. Luft har μ_r = 1, så reluktansen pr. mm er 1.000–5.000 gange større end i jern.
3. Tynde, isolerede plader afbryder hvirvelstrømmenes vej og mindsker hvirvelstrømstabet.
4. φ er mellem U og I. α er mellem Φ og I og skyldes jerntabet.
</details>
</div>

### Formler

### Grundbegreber
```
B = Φ / A                 [T]
H = N · I / l             [A/m]
B = μ₀ · μ_r · H          μ₀ = 4π·10⁻⁷ H/m
```

### Magnetisk kreds
```
R_m = l / (μ₀ · μ_r · A)        [1/H]
F_m = N · I = Φ · R_m           [A]
N · I = Φ · (R_m,Fe + R_m,δ)    (serie)
L = μ · A · N² / l = N² / R_m   [H]
```

### Jerntab
```
P_Fe = P_hy + P_hv
P_hy = k₂ · f       P_hv = k₁ · f²      (ved samme B)
```

### AC-spole med jernkerne
```
P = I² · (R_Cu + R_Fe)     Z = U / I
X_L,eff = √(Z² − R_eff²)   tan α = R_Fe / X_L,eff
```


## Emne: Alt du skal bruge til eksamen: Magnetisme
Side: noter/el1/magnetisme-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensopgaven til temaet**
> "En opgave kunne være at forklare beregning af reluktans og fluxtæthed i en oplyst magnetisk kreds ud fra oplyst data."

Hvis du kun når én ting: kunne opstille N · I = Φ · (R_m,Fe + R_m,δ) for en kerne med luftgab, regne B, og forklare hvorfor luftgabet bruger det meste af amperevindingerne.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | B = Φ / A | Fluxtæthed |
| 2 | H = N · I / l | Feltstyrke |
| 3 | B = μ₀ · μ_r · H | Sammenhæng, μ₀ = 4π·10⁻⁷ |
| 4 | R_m = l / (μ₀ μ_r A) | Reluktans (1/H) |
| 5 | N · I = Φ · ΣR_m | Den magnetiske "Ohms lov" |
| 6 | L = N² / R_m | Selvinduktion |
| 7 | P_hy ∝ f, P_hv ∝ f² | Jerntab ved samme B |
| 8 | tan α = R_Fe / X_L,eff | Vinklen mellem Φ og I |

## 2 · Det du skal kunne forklare

### Beregningsgangen i en magnetisk kreds

1. Del kredsen op i stykker med samme materiale og tværsnit (jern, luftgab).
2. Regn reluktansen for hvert stykke: R_m = l / (μ₀ μ_r A). Luftgabet har μ_r = 1.
3. Læg reluktanserne sammen (de sidder i serie).
4. Φ = N · I / ΣR_m og B = Φ / A.
5. Tjek at B er under mætning (ca. 1,5 T), ellers holder μ_r ikke.

**Tal du kan nævne:** 400 mm jern (μ_r = 2.000) og 1 mm luftgab, A = 4 cm². For B = 1 T bruger jernet 159 A og luftgabet 796 A. Luftgabet tager over 80 %.

### Hvorfor har motorer og nogle spoler luftgab?

En motor skal have et luftgab, så rotoren kan dreje. I en drosselspole bruges luftgabet bevidst: det gør L mindre afhængig af μ_r og strømmen, så spolen ikke så let går i mætning.

### Jerntab

**Hysteresetab:** jernets domæner vendes hver halve periode. Energien svarer til arealet af hysteresesløjfen. Mindskes med blødt magnetisk materiale (smal sløjfe).

**Hvirvelstrømstab:** den skiftende flux inducerer strømme i selve kernen. Mindskes ved lamellering og silicium i jernet (højere resistivitet).

### AC-spolen med jernkerne

**Pointe:** wattmeteret måler både kobbertab og jerntab. Trækker du I² · R_Cu fra, har du jerntabet. Jerntabet får fluxen til at ligge vinklen α efter strømmen.

## 3 · Det du skal kunne tegne

1. En jernkerne med vikling, fluxens vej og luftgabet, og den tilsvarende "elektriske" kreds med N·I, R_m,Fe og R_m,δ i serie.
2. B-H-kurven med mætning.
3. Hysteresesløjfen med B_r og H_c markeret.
4. Vektordiagrammet for en jernspole: I vandret, Φ lidt under I (vinklen α), I·R_Cu langs I, I·X_L op, og U som resultant med vinklen φ.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvad sker der med strømmen i en spole, når kernen går i mætning?</summary>

μ_r falder, så L falder, og strømmen stiger kraftigt for at give den flux, spændingen kræver. Strømmen bliver også forvrænget (spidser).
</details>

<details markdown="1"><summary>Hvorfor bruges siliciumjern i transformerkerner?</summary>

Silicium øger jernets resistivitet, så hvirvelstrømmene bliver mindre, og det giver en smallere hysteresesløjfe. Begge dele mindsker jerntabet.
</details>

<details markdown="1"><summary>Hvad betyder remanens og koercitivkraft?</summary>

Remanens B_r er den fluxtæthed, der bliver tilbage, når strømmen er nul. Koercitivkraften H_c er den modsatte feltstyrke, der skal til for at fjerne den. En permanent magnet har stor H_c, en transformerkerne lille.
</details>

<details markdown="1"><summary>Hvordan ændrer jerntabet sig fra 50 til 60 Hz?</summary>

Ved samme B stiger hysteresetabet med 20 % (∝ f) og hvirvelstrømstabet med 44 % (∝ f²). Holdes spændingen fast, falder B dog med 1/f, og så kan jerntabet faktisk falde.
</details>

<details markdown="1"><summary>Hvordan finder du jerntabet i en spole med en måling?</summary>

Mål P med wattmeter, I og R_Cu (med DC). P_Fe = P − I² · R_Cu.
</details>

## 5 · Faldgruber

- N glemt i N · I.
- μ_r brugt i luftgabet.
- mm ikke regnet om til m, eller cm² ikke til m².
- B over mætning uden at kommentere det.
- φ (U mod I) svaret, når der spørges om α (Φ mod I).

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Amperevindingerne N · I driver fluxen Φ gennem kernen, og reluktansen R_m = l/(μA) bremser den, ligesom Ohms lov. B = Φ/A og H = NI/l. Jern har μ_r i tusinder, luft 1, så et luftgab på en millimeter bruger det meste af amperevindingerne. Over ca. 1,5 T går jernet i mætning. I AC giver jernet tab: hysteresetab (∝ f) fordi domænerne vendes, og hvirvelstrømstab (∝ f²) fordi der induceres strømme i kernen. Lamellering og siliciumjern mindsker dem. I en jernspole måler wattmeteret kobbertab plus jerntab, og jerntabet får fluxen til at halte vinklen α efter strømmen.
</details>
</div>


## Emne: Blandede AC-kredse
Side: noter/el1/blandet.html
Parallelforbundne seriekredse og serieforbundne parallelkredse med R, X_L og X_C. Beregning trin for trin og strøm-spændingsvektordiagrammer med Thales-cirklen.

### Noter

> **Kilder**
> PP5 Parallelforbundne seriekredse / serieforbindelse med parallelkredse · Obligatorisk opgavesæt 2, opgave 2 og 7

En blandet kreds løses ved at reducere den skridt for skridt, præcis som i DC: hver seriegren bliver én impedans, parallelle grene regnes sammen, og til sidst går du baglæns og finder strømme og spændinger i hver del. Forskellen er, at alt er vektorer.

## Byggestenene

| Komponent | Formel | Kompleks |
|---|---|---|
| Resistans | R = ρ · l / S | R∠0° |
| Spole | X_L = ωL | jX_L = X_L∠90° |
| Kondensator | X_C = 1/(ωC) | −jX_C = X_C∠−90° |

## Parallelforbundne seriekredse

To seriegrene i parallel: Z1 = R1 + jX_L og Z2 = R2 − jX_C.

```
Z_kreds = (Z1⁻¹ + Z2⁻¹)⁻¹
I1 = U / Z1        I2 = U / Z2        I = I1 + I2   (vektorielt)
U_cd = U_ca − U_ad   (spændingen mellem midtpunkterne i de to grene)
```

**Vektordiagrammet:** U er fælles og tegnes som reference. I hver gren står U_R og U_X vinkelret på hinanden og lægges sammen til U. Derfor ligger midtpunktet i hver gren (c og d) på en **Thales-cirkel** med U som diameter. Spændingen U_cd er korden mellem de to punkter.

<details markdown="1"><summary>Forudsig først: hvad sker der med U_cd, når grenene er ens (samme R og samme X med samme fortegn)?</summary>

Så ligger c og d i samme punkt, og U_cd = 0. Broen er i balance. Med en spole i den ene gren og en kondensator i den anden ligger punkterne på hver sin side af U, og U_cd bliver stor. Prøv i modellen.
</details>

<div class="m" data-m="blandet"></div>

### Gennemregnet eksempel (opgavesæt 2, opgave 7)

R1 = 100 Ω i serie med L = 0,25 H i den ene gren, R2 = 80 Ω i serie med C = 20 µF i den anden. U = 100 V, 50 Hz. Klemme c sidder mellem L og R1, klemme d mellem C og R2.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| X_L og X_C | 2π·50·0,25 og 1/(2π·50·20·10⁻⁶) | 78,5 Ω og 159,2 Ω |
| Z1 | 100 + j78,5 | 127,2 Ω ∠ 38,2° |
| Z2 | 80 − j159,2 | 178,1 Ω ∠ −63,3° |
| I1 | 100 / 127,2∠38,2° | 0,786 A ∠ −38,2° |
| I2 | 100 / 178,1∠−63,3° | 0,561 A ∠ 63,3° |
| I = I1 + I2 | (0,618 − j0,486) + (0,252 + j0,502) | 0,871 A ∠ 1,0° |
| Z_kreds | 100 / 0,871∠1,0° | 114,8 Ω ∠ −1,0° |
| cos φ | cos(−1,0°) | 1,00 (en anelse kapacitiv) |
| U_cd = I1·R1 − I2·R2 | 78,6∠−38,2° − 44,9∠63,3° | 98,0 V |

> **Usikkert i besvarelsen**
> Den indsendte besvarelse skrev Z2 = 80 + 159,15 · i. Kondensatorens reaktans skal have minus. Med det rigtige fortegn er de to grene næsten i balance, så den samlede strøm ligger i fase med spændingen (cos φ ≈ 1,00), og I = 0,87 A, ikke 1,54 A.
</details>

## Serieforbundne parallelkredse

En parallelkreds (to grene mellem b og e) i serie med andre komponenter. Regn parallelkredsen om til én impedans Z_eb, og læg resten til i serie.

```
Z_eb = ((R2 + jX_L2)⁻¹ + (R3 − jX_C)⁻¹)⁻¹
Z_fa = R1 + Z_eb + jX_L1
I1 = U / Z_fa      U_eb = I1 · Z_eb      I2 = U_eb / (R2 + jX_L2)      I3 = U_eb / (R3 − jX_C)
```

**Vektordiagrammet:** I serieleddene er I1 fælles. Start med I1 som reference, tegn U_R1, så U_eb, så U_L1. Parallelkredsens to grene tegnes ud fra U_eb med sin egen Thales-cirkel.

> **Trykfejl på slides (PP5, slide 4)**
> Formlen skriver Z_fa = R1 + Z_eb + X_L1. Spolen skal med som jX_L1 (90° drejet). Lægges X_L1 til som et reelt tal, bliver både størrelse og vinkel forkert.

### Gennemregnet eksempel (opgavesæt 2, opgave 2)

R1 = 145 Ω i serie med en parallelkreds af C = 75 µF og (R2 = 50 Ω + L = 0,11 H). Spændingen over kondensatoren er 70 V, 50 Hz.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| X_L og X_C | 2π·50·0,11 og 1/(2π·50·75·10⁻⁶) | 34,6 Ω og 42,4 Ω |
| I_C | 70 / 42,4∠−90° | 1,65 A ∠ 90° |
| Z for R2 + L | 50 + j34,6 | 60,8 Ω ∠ 34,7° |
| I_R2 | 70 / 60,8∠34,7° | 1,15 A ∠ −34,7° |
| I_R1 = I_C + I_R2 | | 1,37 A ∠ 46,4° |
| U_R1 | 145 · 1,37∠46,4° | 199 V ∠ 46,4° |
| U = U_R1 + U_C | | 252,6 V ∠ 34,8° |
| φ = vinkel(U) − vinkel(I) | 34,8° − 46,4° | −11,6° (kapacitiv) |
| cos φ | | 0,98 |

> **Usikkert i besvarelsen**
> Den indsendte besvarelse brugte vinklen på U (34,8°) som φ og fik cos φ = 0,82. φ er vinklen mellem U og I, og strømmen ligger på 46,4°, så φ = −11,6° og cos φ = 0,98.
</details>

## Fremgangsmåde, der altid virker

1. Regn alle reaktanser ud.
2. Skriv hver gren som et komplekst tal (R + jX_L eller R − jX_C).
3. Reducer: serie lægges sammen, parallel med (Z1⁻¹ + Z2⁻¹)⁻¹.
4. Find den samlede strøm I = U / Z.
5. Gå baglæns: spænding over parallelkredsen, så strømmen i hver gren.
6. Kontrollér med Kirchhoff: grenstrømmene skal summere vektorielt til I, og spændingerne rundt skal gå op.
7. φ er altid vinklen fra I til U. cos φ = R_kreds / |Z|.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvorfor ligger c og d på en cirkel i vektordiagrammet?
2. Hvad er reference i en parallelforbundet seriekreds, og hvad i en serieforbundet parallelkreds?
3. Hvordan finder du φ, når du kender U∠α og I∠β?
4. Hvornår er U_cd = 0?

<details markdown="1"><summary>Svar</summary>

1. U_R og U_X står vinkelret i hver gren. Toppunktet af en retvinklet trekant med U som hypotenuse ligger på Thales-cirklen.
2. Parallelforbundne seriekredse: U (fælles for grenene). Serieforbundne parallelkredse: I1 (fælles for seriedelen).
3. φ = α − β.
4. Når de to grene deler spændingen ens, fx R1/X1 = R2/X2 med samme fortegn på X (en balanceret bro).
</details>
</div>

### Formler

### Grene og reduktion
```
Z_RL = R + jX_L        Z_RC = R − jX_C
Serie:     Z = Z1 + Z2
Parallel:  Z = (Z1⁻¹ + Z2⁻¹)⁻¹
```

### Strømme og spændinger
```
I = U / Z                  I = I1 + I2 (vektorielt)
U_cd = U_ca − U_ad
φ = vinkel(U) − vinkel(I)     cos φ = Re(Z) / |Z|
```

### Serieforbundet parallelkreds
```
Z_eb = ((R2 + jX_L2)⁻¹ + (R3 − jX_C)⁻¹)⁻¹
Z_fa = R1 + Z_eb + jX_L1
U_eb = I1 · Z_eb
```


## Emne: Alt du skal bruge til eksamen: Blandede AC-kredse
Side: noter/el1/blandet-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensopgaven til temaet**
> "En opgave kunne være at tegne strøm-spændingsdiagram."

Hvis du kun når én ting: kunne tegne vektordiagrammet for to seriegrene i parallel (U som reference, Thales-cirklen, I1, I2 og I) og forklare, hvorfor U_cd er korden mellem de to midtpunkter.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | Z = R + jX_L eller R − jX_C | Én gren |
| 2 | Z = (Z1⁻¹ + Z2⁻¹)⁻¹ | Grene i parallel |
| 3 | I = U / Z og I = I1 + I2 | Strømme (vektorielt) |
| 4 | U_cd = U_ca − U_ad | Spænding mellem grenenes midtpunkter |
| 5 | φ = vinkel(U) − vinkel(I) | Faseforskydning |
| 6 | Z_fa = R1 + Z_eb + jX_L1 | Parallelkreds i serie med andet |

## 2 · Det du skal kunne forklare

### Beregningsgangen

**Pointe:** reducer kredsen fra inderst til yderst, find den samlede strøm, og gå baglæns.

**Sådan:** reaktanser først. Hver gren som et komplekst tal. Parallel med (Z1⁻¹ + Z2⁻¹)⁻¹. I = U/Z. Spændingen over parallelkredsen, så grenstrømmene. Kontrollér med Kirchhoff.

### Vektordiagrammet for parallelforbundne seriekredse

**Pointe:** U er reference. I spolegrenen ligger I1 efter U, i kondensatorgrenen ligger I2 før U. I er vektorsummen.

**Spændingerne:** i hver gren står U_R og U_X vinkelret, så midtpunkterne c og d ligger på Thales-cirklen over U. U_cd er linjen mellem c og d.

**Tal du kan nævne:** opgavesæt 2, opgave 7: I1 = 0,79 A og I2 = 0,56 A, men den samlede strøm er kun 0,87 A, fordi de næsten står 100° fra hinanden. U_cd = 98 V, næsten hele netspændingen.

### Vektordiagrammet for serieforbundne parallelkredse

**Pointe:** I1 er fælles for seriedelen og er reference. Spændingerne U_R1, U_eb og U_L1 lægges spids til hale til U. Parallelkredsens to strømme findes ud fra U_eb.

## 3 · Det du skal kunne tegne

1. Kredsløbet med a, b, c og d markeret og strømpile.
2. Vektordiagram for parallelforbundne seriekredse: U lodret, Thales-cirklen, U_R1 og U_L i den ene gren, U_R2 og U_C i den anden, I1, I2 og I, og U_cd.
3. Vektordiagram for en serieforbundet parallelkreds: I1, U_R1, U_eb, U_L1 og U, og I2 og I3 ud fra U_eb.
4. Vælg målestok for strømme og spændinger hver for sig, og skriv den på.

<details markdown="1"><summary>Tjek din tegning af opgave 7</summary>

U = 100 V lodret. Spolegrenen: U_R1 = 78,6 V drejet 38° fra U mod højre, U_L = 61,8 V vinkelret derpå. Kondensatorgrenen: U_R2 = 44,9 V drejet 63° mod venstre, U_C = 89,4 V vinkelret. c og d ligger på hver sin side af U på cirklen. I1 = 0,79 A til højre for U, I2 = 0,56 A til venstre, I = 0,87 A næsten langs U.
</details>

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvorfor kan den samlede strøm være mindre end en af grenstrømmene?</summary>

Grenstrømmene har forskellige vinkler. En induktiv og en kapacitiv grenstrøm har modsat rettede reaktive dele, som ophæver hinanden.
</details>

<details markdown="1"><summary>Hvordan ser du på vektordiagrammet, om kredsen er induktiv eller kapacitiv?</summary>

Ligger den samlede strøm efter spændingen (med uret fra U), er kredsen induktiv. Ligger den før, er den kapacitiv.
</details>

<details markdown="1"><summary>Hvad bruger man en bro som c–d til?</summary>

Til at sammenligne to impedanser. Er U_cd = 0, er grenene i balance, og en ukendt impedans kan bestemmes ud fra de kendte. Det er princippet i målebroer.
</details>

<details markdown="1"><summary>Hvorfor må du ikke lægge X_L1 til som et reelt tal i en seriekreds?</summary>

Spolen er drejet 90°. Den skal lægges til imaginærdelen (jX_L1), ellers bliver både |Z| og φ forkerte.
</details>

## 5 · Faldgruber

- X_C skrevet med plus.
- Vinklen på U eller I brugt som φ i stedet for forskellen.
- Strømme lagt sammen som tal.
- Samme målestok brugt til spændinger og strømme uden at skrive det på.
- Glemt at regne baglæns til grenstrømmene.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

En blandet AC-kreds reduceres som i DC, bare med komplekse tal: en spole er +jX_L og en kondensator −jX_C. Grene i parallel regnes med (Z1⁻¹ + Z2⁻¹)⁻¹. Jeg finder den samlede strøm, går baglæns og finder grenstrømmene, og kontrollerer med Kirchhoff. I vektordiagrammet er reference den størrelse, der er fælles: spændingen for parallelle grene, strømmen for serieled. I hver gren står U_R og U_X vinkelret, så midtpunkterne ligger på Thales-cirklen, og U_cd er korden mellem dem. φ er vinklen fra strømmen til spændingen.
</details>
</div>


## Emne: 3-faset symmetrisk belastning
Side: noter/el1/symmetrisk.html
Stjerne og trekant, fase- og netstrømme, effekt i 3-fasede systemer, 1-, 2- og 3-wattmetermetoden, vektordiagrammer og fasekompensering med kondensatorbatteri.

### Noter

> **Kilder**
> PP6 3-faset symmetrisk belastning · Lab 6 (symmetrisk Y og Δ, 1- og 2-wattmeter) · Obligatorisk opgavesæt 3, opgave 1, 4, 7 og 9

Et 3 × 400/230 V net har tre fasespændinger på 230 V med 120° imellem. Spændingen mellem to faser (netspændingen) er √3 · 230 = 400 V. Ved symmetrisk last trækker alle tre faser lige meget strøm, og summen af strømmene er nul.

## Stjerne (Y) og trekant (Δ)

| | Stjerne (Y) | Trekant (Δ) |
|---|---|---|
| Spænding over hver last | U_f = U_n / √3 = 230 V | U_f = U_n = 400 V |
| Netstrøm | I_n = I_f | I_n = √3 · I_f |
| Samme last flyttet fra Y til Δ | P_Y | P_Δ = 3 · P_Y |

Effekten følger U². Flyttes en modstand fra 230 V til 400 V, bliver effekten (400/230)² = 3 gange større.

**Mærkepladen:** "230/400 V Δ/Y" betyder, at hver vikling tåler 230 V. På et 400 V-net kobles motoren i **Y** (opgavesæt 3, opgave 4). "400/690 V Δ/Y" kobles i **Δ** på 400 V.

## Effekt

```
P = √3 · U_n · I_n · cos φ = 3 · U_f · I_f · cos φ
Q = √3 · U_n · I_n · sin φ        S = √3 · U_n · I_n        S² = P² + Q²
```

Formlen med √3 bruger **netværdier** og gælder både for Y og Δ, fordi √3 · U_n · I_n = 3 · U_f · I_f i begge koblinger.

## Vektordiagrammet

- Tegn de tre fasespændinger U_1N, U_2N og U_3N fra nulpunktet med 120° imellem. Netspændingerne U_12, U_23 og U_31 er siderne i trekanten mellem spidserne.
- I Y: hver strøm ligger φ efter sin fasespænding.
- I Δ: grenstrømmene I_12, I_23 og I_31 ligger φ efter deres netspænding. Netstrømmen er forskellen mellem to grenstrømme, fx I_L1 = I_12 − I_31. Derfor er den √3 gange større og drejet 30°.

## Wattmetermetoderne

| Metode | Kræver | Last | Samlet effekt |
|---|---|---|---|
| 1 wattmeter | Adgang til N (eller kunstigt nulpunkt) | Kun symmetrisk | P = 3 · W |
| 2 wattmetre (Aron) | 3-ledernet | Vilkårlig | P = W1 + W2 (med fortegn) |
| 3 wattmetre | 4-ledernet | Vilkårlig | P = W1 + W2 + W3 |

**Aron-koblingen:** strømspolerne sidder i to faser, og spændingsspolerne måler mellem hver af dem og den tredje fase. Den virker, fordi I1 + I2 + I3 = 0 i et 3-ledernet. Ved symmetrisk last:

```
W1 = U_n · I_n · cos(30° + φ)       W2 = U_n · I_n · cos(30° − φ)
P = W1 + W2                          Q = √3 · (W2 − W1)
```

Ved cos φ under 0,5 (φ > 60°) bliver W1 negativ. Det er ikke en fejl. Læg visningerne sammen med fortegn.

<details markdown="1"><summary>Forudsig først: en ubelastet motor har cos φ = 0,3. Hvad viser de to wattmetre?</summary>

φ = 72,5°. W1 ∝ cos(102,5°) er negativ, W2 ∝ cos(42,5°) er positiv og større. Summen er den lille P. Prøv i modellen.
</details>

<div class="m" data-m="aron"></div>

### Gennemregnet eksempel (opgavesæt 3, opgave 9: pumpen på coasteren)

Et 3 × 115 V, 60 Hz net. Aron-koblingen viser 1.880 W og −280 W. Pumpen flytter 100 m³ søvand (1.027 kg/m³) 5,5 m op på 1 time og 22 minutter. Motorens η = 92 %.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| P1 | 1.880 + (−280) | 1.600 W |
| Q | √3 · (1.880 − (−280)) | 3.741 var |
| S | √(1.600² + 3.741²) | 4.069 VA |
| cos φ | 1.600 / 4.069 | 0,39 (derfor negativt wattmeter) |
| I_n | 4.069 / (√3 · 115) | 20,4 A |
| P2 (akselen) | 0,92 · 1.600 | 1.472 W |
| Hydraulisk effekt | (100 · 1.027 / 4.920 s) · 9,82 · 5,5 | 1.127 W |
| η pumpe | 1.127 / 1.472 | 76,6 % |
| η motor og pumpe | 1.127 / 1.600 | 70,5 % |

> **Usikkert i besvarelsen**
> Den indsendte besvarelse regnede S = P1 / η = 1.739 VA. S har intet med virkningsgraden at gøre: S = √(P² + Q²) = 4.069 VA, og Q findes direkte fra Aron-visningerne. Opgaven spørger efter pumpens virkningsgrad, som er 76,6 % for pumpen alene. 70,5 % er motor og pumpe tilsammen.
</details>

## Tangamperemeter (opgavesæt 3, opgave 1)

En motor trækker 37 A pr. fase. Hvad viser tangen?

| Tangen omslutter | Visning | Hvorfor |
|---|---|---|
| Én fase | 37 A | Fasestrømmen |
| To faser | 37 A | Summen af to strømme med 120° imellem er lige så stor som den tredje |
| Tre faser | 0 A | Symmetrisk: summen er nul |
| Én fase og PE | 37 A | Ingen strøm i PE i en fejlfri installation |

## To symmetriske belastninger på samme net

Strømme fra flere laster lægges sammen vektorielt i hver fase. Del dem op i wattstrøm (I · cos φ) og wattløs strøm (I · sin φ), læg delene sammen hver for sig, og brug Pythagoras.

### Gennemregnet eksempel

Varmelegemer 3 × 23 Ω i Y og en Δ-koblet motor, der trækker 9,3 A med cos φ = 0,8, på 3 × 400/230 V.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| Varme: I_n = I_f | 230 / 23 | 10,0 A (cos φ = 1) |
| Varme: P | 3 · 230 · 10 | 6.900 W |
| Motor: fasestrøm i viklingen | 9,3 / √3 | 5,37 A |
| Motor: P | √3 · 400 · 9,3 · 0,8 | 5.155 W |
| Wattstrøm pr. fase | 10 + 9,3 · 0,8 | 17,44 A |
| Wattløs strøm pr. fase | 9,3 · 0,6 | 5,58 A |
| Samlet netstrøm | √(17,44² + 5,58²) | 18,3 A |
| Samlet cos φ | 17,44 / 18,3 | 0,95 |

Netstrømmen er 18,3 A, ikke 10 + 9,3 = 19,3 A.
</details>

## Fasekompensering i 3-fasede net

Kondensatorbatteriet består af tre kondensatorer i Y eller Δ.

```
Q_C = P · (tan φ₁ − tan φ₂)
Y:  C = (Q_C / 3) / (ω · U_f²)        Δ:  C = (Q_C / 3) / (ω · U_n²)   (3 gange mindre)
```

<div class="m" data-m="kompensering"></div>

### Gennemregnet eksempel (opgavesæt 3, opgave 7: færgen Rødby–Puttgarden)

En thrustermotor på 6,6 kV, 50 Hz optager 2,78 MW ved 246 A. Uden kompensering er cos φ = 0,86.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| cos φ efter | 2,78·10⁶ / (√3 · 6.600 · 246) | 0,989 (φ = 8,7°) |
| I før | 2,78·10⁶ / (√3 · 6.600 · 0,86) | 283 A |
| Q_C | 2,78·10⁶ · (tan 30,7° − tan 8,7°) | 1,23 Mvar |
| C i Δ | (1,23·10⁶ / 3) / (314,16 · 6.600²) | 29,9 µF |
| C i Y | (1,23·10⁶ / 3) / (314,16 · 3.811²) | 89,6 µF |

Q_C er den samme i begge koblinger. Det er kun C, der ændrer sig.
</details>

> **Lab 6**
> Symmetrisk resistiv last i Y og Δ, målt med 1 og 2 wattmetre. P i Δ blev ca. 3 gange P i Y. Med rent resistiv last viser de to wattmetre i Aron-koblingen det samme (cos(±30°)). Modstandene blev varme undervejs og ændrede værdi, og skydemodstandene var ikke helt ens.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvorfor gælder P = √3 · U_n · I_n · cos φ både for Y og Δ?
2. Hvornår må du bruge 1-wattmetermetoden?
3. Hvorfor viser tangen 37 A om to faser?
4. Hvorfor bliver C 3 gange mindre i Δ?

<details markdown="1"><summary>Svar</summary>

1. I Y er I_f = I_n og U_f = U_n/√3, i Δ er U_f = U_n og I_f = I_n/√3. I begge tilfælde er 3 · U_f · I_f = √3 · U_n · I_n.
2. Kun ved symmetrisk last med adgang til et nulpunkt.
3. I1 + I2 = −I3, og |I3| = 37 A.
4. Kondensatoren får 400 V i stedet for 230 V, og Q = U²/X_C. (400/230)² = 3.
</details>
</div>

### Formler

### Y og Δ
```
Y:  U_n = √3 · U_f      I_n = I_f
Δ:  U_n = U_f           I_n = √3 · I_f
P_Δ = 3 · P_Y  (samme impedans)
```

### Effekt
```
P = √3 · U_n · I_n · cos φ = 3 · U_f · I_f · cos φ
Q = √3 · U_n · I_n · sin φ
S = √3 · U_n · I_n         S² = P² + Q²
```

### Wattmetre
```
1 W:  W = U_f · I_f · cos φ        P = 3 · W
2 W:  W1 = U_n·I_n·cos(30° + φ)    W2 = U_n·I_n·cos(30° − φ)
      P = W1 + W2                  Q = √3 · (W2 − W1)
3 W:  P = W1 + W2 + W3
```

### Fasekompensering
```
Q_C = P · (tan φ₁ − tan φ₂)
C_Y = Q_C / (3 · ω · U_f²)        C_Δ = Q_C / (3 · ω · U_n²)
```


## Emne: Alt du skal bruge til eksamen: 3-faset symmetrisk belastning
Side: noter/el1/symmetrisk-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensopgaven til temaet**
> "En opgave kunne være at forklare beregning af fase- og netlederstrømme for f.eks. to symmetriske belastninger."

Hvis du kun når én ting: kunne tage to laster (fx en Y-koblet varmelast og en Δ-koblet motor), regne fasestrømmen i hver last, netstrømmen fra hver, og lægge netstrømmene sammen vektorielt med wattstrøm og wattløs strøm.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | U_n = √3 · U_f | 400 = √3 · 230 |
| 2 | Y: I_n = I_f | Stjerne |
| 3 | Δ: I_n = √3 · I_f | Trekant |
| 4 | P = √3 · U_n · I_n · cos φ | Altid netværdier |
| 5 | S² = P² + Q² | Effekttrekanten |
| 6 | I = √((ΣI·cos φ)² + (ΣI·sin φ)²) | Flere laster i samme fase |
| 7 | P = W1 + W2, Q = √3 (W2 − W1) | Aron |
| 8 | C_Δ = Q_C / (3ωU_n²) | Kondensatorbatteri i Δ |

## 2 · Det du skal kunne forklare

### Fase- og netstrømme for to laster

**Sådan:**

1. Find fasestrømmen i hver last: I_f = U_f / Z_f (U_f = 230 V i Y, 400 V i Δ).
2. Find netstrømmen fra hver last: Y: I_n = I_f. Δ: I_n = √3 · I_f.
3. Del hver netstrøm op: I_w = I_n · cos φ og I_wl = I_n · sin φ.
4. Læg wattstrømmene sammen og de wattløse strømme sammen.
5. I_samlet = √(ΣI_w² + ΣI_wl²) og cos φ_samlet = ΣI_w / I_samlet.

**Tal du kan nævne:** varmelegemer 3 × 23 Ω i Y (10 A) og en Δ-motor (9,3 A, cos φ = 0,8). Strømmen i motorviklingen er 5,37 A. Netstrømmen er 18,3 A, ikke 19,3 A.

### Y og Δ

**Pointe:** i Y får hver last 230 V, i Δ 400 V. Samme last giver 3 gange effekten i Δ.

**Hvorfor:** P ∝ U² og (400/230)² = 3. Strømmen i ledningen stiger også 3 gange: √3 fordi grenstrømmen er √3 større, og √3 fordi to grene mødes i hver linje.

### Wattmetermetoderne

**Pointe:** 1 wattmeter kun ved symmetri og adgang til N. Aron i et 3-ledernet ved al last. 3 wattmetre i et 4-ledernet ved al last.

**Det negative wattmeter:** ved cos φ < 0,5 er cos(30° + φ) negativ. Coasterens pumpe viste 1.880 og −280 W, cos φ = 0,39.

### Fasekompensering

**Pointe:** Q_C = P (tan φ₁ − tan φ₂). Samme Q_C kræver 3 gange mindre C i Δ, fordi kondensatoren får 400 V.

## 3 · Det du skal kunne tegne

1. Y- og Δ-kobling med U_f, U_n, I_f og I_n markeret.
2. Vektordiagrammet: U_1N, U_2N, U_3N med 120° imellem og netspændingerne som trekant.
3. Strømmene i Y (φ efter hver fasespænding) og i Δ (grenstrømme efter netspændingerne, netstrømmen som forskel).
4. Aron-koblingen og 1- og 3-wattmeterkoblingen.
5. Effekttrekanten før og efter kompensering.

<details markdown="1"><summary>Tjek din tegning af Δ-strømmene</summary>

I_12 ligger φ efter U_12, I_31 ligger φ efter U_31. I_L1 = I_12 − I_31: vend I_31 og læg den til I_12. Resultatet er √3 gange længere og drejet 30° bagud i forhold til I_12.
</details>

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvorfor kan du ikke bare lægge netstrømmene fra to laster sammen?</summary>

De har forskellig faseforskydning. Varmelasten er i fase med spændingen, motorens strøm ligger efter. De skal lægges sammen vektorielt.
</details>

<details markdown="1"><summary>Hvad viser en tang om to af tre faser ved symmetrisk last?</summary>

Det samme som om én fase, fordi I1 + I2 = −I3, og alle tre er lige store.
</details>

<details markdown="1"><summary>Hvordan finder du S med Aron-koblingen?</summary>

P = W1 + W2 og Q = √3 (W2 − W1) ved symmetrisk last. S = √(P² + Q²). S kan ikke findes som P/η, for virkningsgraden handler om motorens tab, ikke om den reaktive effekt.
</details>

<details markdown="1"><summary>Hvorfor er mærkepladen vigtig, før du kobler en motor?</summary>

Den viser viklingsspændingen. "230/400 V Δ/Y" skal i Y på 400 V. Kobles den i Δ, får viklingerne 400 V, √3 for meget, og motoren brænder.
</details>

<details markdown="1"><summary>Hvorfor viser de to Aron-wattmetre det samme ved rent resistiv last?</summary>

φ = 0, så W1 = W2 = U_n · I_n · cos 30°. Summen er √3 · U_n · I_n.
</details>

## 5 · Faldgruber

- 230 V brugt i √3-formlen.
- √3 ganget på spændingen i Δ i stedet for på strømmen.
- Strømme fra to laster lagt sammen som tal.
- S regnet som P/η.
- Et negativt wattmeter "rettet" ved at vende ledningerne.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Et 3 × 400/230 V net har tre fasespændinger med 120° imellem. I Y får lasten 230 V og netstrømmen er fasestrømmen. I Δ får lasten 400 V og netstrømmen er √3 gange fasestrømmen. P = √3 · U_n · I_n · cos φ i begge. Ved symmetri er summen af strømmene nul. Har jeg to laster, deler jeg hver netstrøm i wattstrøm og wattløs strøm, lægger dem sammen hver for sig og bruger Pythagoras. Effekten måles med 1 wattmeter ved symmetri, Aron i et 3-ledernet og 3 wattmetre i et 4-ledernet. Et kondensatorbatteri i Δ skal have 3 gange mindre C end i Y.
</details>
</div>


## Emne: Y-Δ-transformation og stjernelast uden nul
Side: noter/el1/stjerne.html
Stjerne-trekant-transformation, usymmetrisk Y-last uden nul, stjernepunktets forskydning, Millmans formel og vektordiagrammer.

### Noter

> **Kilder**
> PP7 Stjerne-trekant transformation, 3-faset Y-forbundet belastning u. nul · Obligatorisk opgavesæt 3, opgave 3 og 6

Er en stjernelast symmetrisk, er det lige meget, om nullen er tilsluttet. Er den usymmetrisk og uden nul, kan strømmene ikke længere løbe tilbage i nullen. De skal summere til nul, og det tvinger lastens stjernepunkt væk fra nettets nulpunkt. Fasespændingerne over lasten bliver forskellige.

## Usymmetrisk Y-last med nul

Med nul ligger lastens stjernepunkt fast på nettets nulpunkt. Hver last får sine 230 V, og strømmene regnes hver for sig:

```
I1 = U_1N / Z1      I2 = U_2N / Z2      I3 = U_3N / Z3      I_N = I1 + I2 + I3   (vektorielt)
```

## Usymmetrisk Y-last uden nul

Uden nul skal I1 + I2 + I3 = 0. Lastens stjernepunkt X flytter sig mod den fase, der har **mindst impedans**. Fasen med **størst impedans** får den højeste spænding.

Der er to måder at regne det:

**Metode 1: Y-Δ-transformation (slides).** Omregn stjernen til en ækvivalent trekant. Trekanten ligger direkte på netspændingerne, så grenstrømmene er lette at regne. Bagefter findes netstrømmene og spændingerne over de oprindelige stjernemodstande.

**Metode 2: Millmans formel (går ud over slides).** Stjernepunktets forskydning regnes direkte:

```
U_X0 = (U_1N/Z1 + U_2N/Z2 + U_3N/Z3) / (1/Z1 + 1/Z2 + 1/Z3)
Spænding over last i:  U_iX = U_iN − U_X0
```

<details markdown="1"><summary>Forudsig først: R1 = 80 Ω, R2 = 125 Ω og R3 = 45 Ω uden nul. Hvilken modstand får den højeste spænding?</summary>

R2 (125 Ω, den største). Stjernepunktet trækkes mod L3, fordi R3 er mindst. Tjek i modellen.
</details>

<div class="m" data-m="stjerne"></div>

## Y-Δ-transformation

```
Y → Δ:   R12 = (R10·R20 + R20·R30 + R30·R10) / R30
         R23 = (R10·R20 + R20·R30 + R30·R10) / R10
         R31 = (R10·R20 + R20·R30 + R30·R10) / R20

Δ → Y:   R10 = R12 · R31 / (R12 + R23 + R31)
         R20 = R12 · R23 / (R12 + R23 + R31)
         R30 = R23 · R31 / (R12 + R23 + R31)
```

Huskeregel Y → Δ: tælleren er den samme for alle tre (summen af de parvise produkter), og nævneren er den stjernemodstand, der sidder **over for** trekantgrenen. Ved symmetri er R_Δ = 3 · R_Y.

Beregningen bagefter:

1. Grenstrømme i trekanten: I_12 = U_12 / R12, I_23 = U_23 / R23, I_31 = U_31 / R31.
2. Netstrømme (Kirchhoff i hjørnerne): I1 = I_12 − I_31, I2 = I_23 − I_12, I3 = I_31 − I_23.
3. Spændinger over stjernemodstandene: U_1X = I1 · R10 osv.
4. Stjernepunktets forskydning: U_X0 = U_10 − U_1X (skal give det samme for alle tre faser, det er din kontrol).

> **Trykfejl på slides (PP7, slide 5)**
> Netstrømmen i L2 står som I2 = I23 + (−I21). Det skal være I2 = I23 + (−I12), altså I23 − I12. Med −I21 (= +I12) får du et forkert resultat.

### Gennemregnet eksempel (opgavesæt 3, opgave 6)

Tre ukendte modstande i Y. Ohmmeteret viser 205 Ω mellem 1 og 2, 170 Ω mellem 2 og 3 og 125 Ω mellem 3 og 1.

<details markdown="1"><summary>Vis udregning</summary>

**Modstandene:** R1 + R2 = 205, R2 + R3 = 170, R3 + R1 = 125. Læg alle tre sammen: 2(R1 + R2 + R3) = 500, så summen er 250. R1 = 250 − 170 = **80 Ω**, R2 = 250 − 125 = **125 Ω**, R3 = 250 − 205 = **45 Ω**.

**Med nul (3 × 400/230 V):**

| Størrelse | Udregning | Resultat |
|---|---|---|
| I1 | 230∠0° / 80 | 2,875 A ∠ 0° |
| I2 | 230∠−120° / 125 | 1,84 A ∠ −120° |
| I3 | 230∠120° / 45 | 5,11 A ∠ 120° |
| I_N | I1 + I2 + I3 | 2,90 A ∠ 102° |

**Uden nul (voltmeter mellem X og N):**

| Størrelse | Udregning | Resultat |
|---|---|---|
| Fælles tæller | 80·125 + 125·45 + 45·80 | 19.225 Ω² |
| R12, R23, R31 | 19.225/45, 19.225/80, 19.225/125 | 427,2 · 240,3 · 153,8 Ω |
| I_12, I_23, I_31 | 400∠30°/427,2 · 400∠−90°/240,3 · 400∠150°/153,8 | 0,936 · 1,665 · 2,601 A |
| I1 = I_12 − I_31 | | 3,17 A ∠ −15,2° |
| I2 = I_23 − I_12 | | 2,28 A ∠ −110,8° |
| I3 = I_31 − I_23 | | 3,72 A ∠ 127,2° |
| U over R1, R2, R3 | 3,17·80 · 2,28·125 · 3,72·45 | 254 · 285 · 168 V |
| Voltmeteret U_X0 | 230,9∠0° − 254∠−15,2° | 68 V ∠ 102° |

Kontrol: U_X0 regnet fra fase 2 og 3 giver også 68 V ∠ 102°. Den største modstand (R2) får 285 V, den mindste (R3) kun 168 V. Den samlede effekt falder fra 2,28 kW med nul til 2,08 kW uden.
</details>

## En fase falder ud (opgavesæt 3, opgave 3)

En vandvarmer på 15 kW (resistiv, 3 × 400 V). Hvad sker der, når L3 afbrydes?

| Kobling | Før | L3 afbrudt | Effekt |
|---|---|---|---|
| Y, 3 × 10,67 Ω (I = 21,7 A) | 230 V over hver | Z1 og Z2 i serie på 400 V, 200 V over hver | 2 · 200² / 10,67 = 7,5 kW |
| Δ, 3 × 32 Ω (I = 21,7 A) | 400 V over hver | Z12 på 400 V, Z23 + Z31 i serie på 400 V | 400²/32 + 400²/64 = 7,5 kW |

Begge koblinger mister halvdelen af effekten.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvorfor flytter stjernepunktet sig kun, når nullen er væk?
2. Mod hvilken fase flytter stjernepunktet?
3. Hvad er tælleren i Y → Δ-formlen?
4. Hvordan kontrollerer du din beregning af U_X0?

<details markdown="1"><summary>Svar</summary>

1. Med nul ligger stjernepunktet fast på nettets nulpunkt, og nullen tager differensstrømmen. Uden nul skal strømmene summere til nul.
2. Mod fasen med mindst impedans.
3. R10·R20 + R20·R30 + R30·R10, den samme for alle tre.
4. Regn U_X0 = U_i0 − U_iX for alle tre faser. Det skal give det samme.
</details>
</div>

### Formler

### Y → Δ
```
R12 = (R10·R20 + R20·R30 + R30·R10) / R30
R23 = (R10·R20 + R20·R30 + R30·R10) / R10
R31 = (R10·R20 + R20·R30 + R30·R10) / R20
```

### Δ → Y
```
R10 = R12·R31 / (R12 + R23 + R31)
R20 = R12·R23 / (R12 + R23 + R31)
R30 = R23·R31 / (R12 + R23 + R31)
Symmetrisk: R_Δ = 3 · R_Y
```

### Strømme og forskydning
```
I_12 = U_12 / R12     I_23 = U_23 / R23     I_31 = U_31 / R31
I1 = I_12 − I_31      I2 = I_23 − I_12      I3 = I_31 − I_23
U_iX = I_i · R_i0     U_X0 = U_i0 − U_iX
Millman:  U_X0 = Σ(U_i0 / Z_i) / Σ(1 / Z_i)
```


## Emne: Alt du skal bruge til eksamen: Y-Δ-transformation og stjernelast uden nul
Side: noter/el1/stjerne-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensopgaven til temaet**
> "En opgave kunne være at vise beregning af stjernepunktets forskydning."

Hvis du kun når én ting: kunne vise hele vejen fra tre stjernemodstande til U_X0: Y → Δ, grenstrømme, netstrømme, spændinger over stjernemodstandene og U_X0 = U_10 − U_1X, med kontrollen fra de to andre faser.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | R12 = (R10R20 + R20R30 + R30R10) / R30 | Y → Δ (nævner: modstanden over for) |
| 2 | R10 = R12R31 / (R12 + R23 + R31) | Δ → Y |
| 3 | I_12 = U_12 / R12 | Grenstrøm i trekanten |
| 4 | I1 = I_12 − I_31 | Netstrøm (Kirchhoff i hjørnet) |
| 5 | U_1X = I1 · R10 | Spænding over stjernemodstanden |
| 6 | U_X0 = U_10 − U_1X | Stjernepunktets forskydning |
| 7 | U_X0 = Σ(U_i0/Z_i) / Σ(1/Z_i) | Millman (direkte) |

## 2 · Det du skal kunne forklare

### Hvorfor flytter stjernepunktet sig?

**Pointe:** uden nul skal de tre strømme summere til nul. Ved usymmetrisk last kan det kun ske, hvis spændingerne over lasterne bliver forskellige.

**Hvorfor:** den lille impedans vil trække meget strøm. For at holde summen på nul trækkes stjernepunktet mod den fase, så den får mindre spænding, og den store impedans får mere.

**Praksis:** en knækket nul i en bolig. Apparater på den let belastede fase kan få op mod 400 V og brænde af.

### Beregningen med Y-Δ-transformation

1. Omregn de tre stjernemodstande til en trekant.
2. Trekanten ligger på netspændingerne (400 V med vinklerne 30°, −90° og 150°, når U_10 er 0°).
3. Grenstrømme, så netstrømme i hjørnerne.
4. Spændingen over hver stjernemodstand er netstrøm gange modstand.
5. U_X0 = U_10 − U_1X. Gentag for fase 2 og 3 som kontrol.

**Tal du kan nævne:** 80/125/45 Ω gav U_X0 = 68 V. R2 (125 Ω) fik 285 V og R3 (45 Ω) kun 168 V.

### Afbrudt fase

**Pointe:** mister en Y-last én fase, sidder de to andre modstande i serie på netspændingen. Mister en Δ-last én fase, ligger den ene gren stadig på 400 V, og de to andre i serie på 400 V. Begge giver halv effekt for resistiv last.

## 3 · Det du skal kunne tegne

1. Stjernen med R10, R20, R30 og den ækvivalente trekant med R12, R23, R31.
2. Spændingstrekanten (L1, L2, L3) med nulpunktet N i midten.
3. Lastens stjernepunkt X forskudt fra N mod den mindste modstand, og pilene U_1X, U_2X, U_3X fra X til hjørnerne.
4. Vektoren U_X0 fra N til X.
5. Netstrømmene som forskelle af grenstrømmene.

<details markdown="1"><summary>Tjek din tegning</summary>

Med 80/125/45 Ω ligger X tættest på L3 (45 Ω). Pilen fra X til L2 er længst (285 V), pilen til L3 kortest (168 V). U_X0 peger fra N op mod venstre (102°).
</details>

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvorfor bruger man Y-Δ-transformation i stedet for at regne direkte på stjernen?</summary>

I trekanten ligger hver modstand direkte på en kendt netspænding, så strømmene er lette at regne. I stjernen uden nul kender man ikke spændingen over hver modstand, før man kender stjernepunktet.
</details>

<details markdown="1"><summary>Hvad viser et voltmeter mellem lastens stjernepunkt og N, når lasten er symmetrisk?</summary>

0 V. Ved symmetri ligger stjernepunktet i nulpunktet, også uden nul.
</details>

<details markdown="1"><summary>Hvordan måler du tre ukendte stjernemodstande uden at åbne stjernen?</summary>

Mål mellem hvert par klemmer. Hver måling er to modstande i serie. Tre ligninger med tre ubekendte: læg dem sammen og del med 2 for at få summen, og træk så hver måling fra.
</details>

<details markdown="1"><summary>Hvorfor falder effekten, når nullen fjernes?</summary>

Spændingen flyttes væk fra de små modstande, der tog mest effekt (P = U²/R), og over på den store. Med 80/125/45 Ω faldt P fra 2,28 til 2,08 kW.
</details>

## 5 · Faldgruber

- Forkert nævner i Y → Δ (det er modstanden over for grenen).
- I2 = I_23 + I_12 (fortegnsfejl, som også står på sliden).
- 230 V brugt på trekanten i stedet for 400 V.
- Vinklerne på netspændingerne glemt (U_12 ligger 30° foran U_10).
- Ingen kontrol af U_X0 fra de andre faser.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

En usymmetrisk stjernelast uden nul kan ikke sende differensstrømmen tilbage, så strømmene skal summere til nul. Derfor flytter lastens stjernepunkt sig mod den mindste impedans, og den største impedans får den højeste spænding. Jeg regner det ved at omregne stjernen til en trekant (fælles tæller, nævner = modstanden over for), regne grenstrømmene på 400 V, netstrømmene i hjørnerne, spændingen over hver stjernemodstand og til sidst U_X0 = U_10 − U_1X. Det skal give det samme fra alle tre faser. Millmans formel giver U_X0 direkte. En knækket nul i en installation giver samme fænomen.
</details>
</div>


## Emne: Usymmetrisk belastning med nul
Side: noter/el1/usymmetrisk.html
1-, 2- og 3-fasede belastninger på samme 4-ledernet, knudepunktsligninger, nulstrømmen og strøm-spændingsdiagrammer.

### Noter

> **Kilder**
> PP8 Usymmetrisk belastning af 3-faset net m. nul · Obligatorisk opgavesæt 3, opgave 5

I en virkelig installation sidder der laster af alle slags på samme net: 3-fasede motorer, 2-fasede laster mellem to faser (400 V) og 1-fasede laster mellem fase og nul (230 V). Strømmen i hver faseleder er summen af strømmene til de laster, der hænger på den. Nullen fører differensen.

## De tre slags tilslutning

| Tilslutning | Spænding | Strømmens vinkel (når U_1N er 0°) |
|---|---|---|
| 1-faset L1–N | U_1N = 230 V ∠ 0° | 0° − φ |
| 1-faset L2–N | U_2N = 230 V ∠ −120° | −120° − φ |
| 1-faset L3–N | U_3N = 230 V ∠ 120° | 120° − φ |
| 2-faset L1–L2 | U_12 = 400 V ∠ 30° | 30° − φ (strømmen løber ud i L1 og tilbage i L2) |
| 2-faset L2–L3 | U_23 = 400 V ∠ −90° | −90° − φ |
| 2-faset L3–L1 | U_31 = 400 V ∠ 150° | 150° − φ |
| 3-faset symmetrisk | U_1N, U_2N, U_3N | Hver fase φ efter sin fasespænding |

φ er positiv for induktiv last (strømmen ligger efter).

## Knudepunktsligninger

Opstil Kirchhoffs 1. lov for hver faseleder. Med en motor (m), en 2-faset transformer mellem L2 og L3 (t23) og en 1-faset lampe mellem L1 og N (l10) som på slide 6:

```
I_L1 = I_m1 + I_l10
I_L2 = I_m2 + I_t23
I_L3 = I_m3 − I_t23      (strømmen fra L2 til L3 løber tilbage i L3)
I_0  = −I_l10            (nullen fører kun de 1-fasede strømme tilbage)
```

Den 3-fasede motor bidrager ikke til nullen, fordi dens tre strømme summerer til nul. En 2-faset last bidrager heller ikke: den har ingen forbindelse til nul.

## Nulstrømmen

```
I_N = −(I_L1 + I_L2 + I_L3)
```

Med tre ens resistive 1-fasede laster er nulstrømmen 0. Med forskellige laster eller forskellige cos φ bliver den forskellig fra 0, og den kan i særlige tilfælde blive større end den største fasestrøm (fx ved 3. harmoniske fra elektronik, hvor bidragene er i fase og lægges sammen).

<details markdown="1"><summary>Forudsig først: 10 A resistivt på L1–N og 10 A resistivt på L2–N, intet på L3. Hvad er I_N?</summary>

10 A. To lige store strømme med 120° imellem giver en sum på samme størrelse. Nullen fører det, L3 ville have ført. Prøv i modellen: sæt I3 til 0.
</details>

<div class="m" data-m="nulstrom"></div>

### Gennemregnet eksempel (opgavesæt 3, opgave 5)

På 3 × 400/230 V skal tilsluttes: en 1-faset motor på 400 V, 7,2 A, cos φ = 0,84, en induktiv last på 230 V, 1,4 kVA, cos φ = 0,65 (skal på L1–N), og et varmelegeme på 230 V, 2,5 kW. Varmelegemet placeres, så nulstrømmen bliver mindst. Motoren placeres, så forskellen mellem største og mindste fasestrøm bliver mindst.

<details markdown="1"><summary>Vis udregning</summary>

**Placering af varmelegemet:** den induktive last har strømmen ∠ −49,5°. Nulstrømmen bliver mindst, hvis varmelegemets strøm peger så modsat som muligt, altså tæt på −49,5° + 180° = 130,5°. Af 0°, −120° og 120° er 120° tættest, så varmelegemet sættes på **L3–N**.

| Varmelegeme på | L1–N | L2–N | L3–N |
|---|---|---|---|
| I_N | 15,5 A | 14,1 A | **5,0 A** |

**Placering af motoren:** prøv alle tre muligheder.

| Motor på | I_L1 / I_L2 / I_L3 | Forskel |
|---|---|---|
| L1–L2 | 12,2 / 7,2 / 10,9 A | **5,0 A** |
| L2–L3 | 6,1 / 7,2 / 15,5 A | 9,5 A |
| L3–L1 | 13,2 / 0 / 18,1 A | 18,1 A |

**Strømmene med motoren på L1–L2:**

| Strøm | Udregning | Resultat |
|---|---|---|
| I_motor | 7,2 ∠ (30° − 32,9°) | 7,2 A ∠ −2,9° |
| I_induktiv | (1.400/230) ∠ −49,5° | 6,09 A ∠ −49,5° |
| I_varme | (2.500/230) ∠ 120° | 10,87 A ∠ 120° |
| I_L1 = I_motor + I_induktiv | | 12,2 A ∠ −24,1° |
| I_L2 = −I_motor | | 7,2 A ∠ 177,1° |
| I_L3 = I_varme | | 10,87 A ∠ 120° |
| I_N | størrelsen af I_induktiv + I_varme | 5,0 A |
</details>

## Sådan tegner du strøm-spændingsdiagrammet

1. Tegn U_1N, U_2N og U_3N fra nulpunktet med 120° imellem og netspændingstrekanten mellem spidserne.
2. Tegn hver lasts strøm fra spidsen af den spænding, den sidder på (1-faset: fra fasespændingen; 2-faset: langs netspændingen, drejet φ).
3. Læg strømmene i hver faseleder sammen spids til hale. Resultanten er I_L1, I_L2 og I_L3.
4. I_N er den vektor, der lukker figuren: −(I_L1 + I_L2 + I_L3).
5. Skriv målestokken på (fx 1 cm = 2 A).

> **Bemærk om slides (PP8, slide 2)**
> Slide 2 er en kopi af PP5's oversigt over R, L og C. Vektordiagrammerne har samme fortegnsproblem: φ = −90° ved spolen. Brug φ = +90° (strømmen efter spændingen).

<div class="genkald" markdown="1">
### Test dig selv

1. Hvilke laster bidrager til nulstrømmen?
2. Hvilken vinkel har strømmen i en resistiv last mellem L1 og L2, når U_1N er 0°?
3. Hvorfor sætter man varmelegemet på L3 i eksemplet?
4. Hvad er I_N, hvis alle tre faser har samme resistive 1-fasede last?

<details markdown="1"><summary>Svar</summary>

1. Kun de 1-fasede (mellem fase og nul). 3-fasede symmetriske og 2-fasede laster summerer til nul eller har ingen forbindelse til nul.
2. 30°, samme vinkel som U_12.
3. Varmelegemets strøm (120°) ligger tættest på at være modsat den induktive lasts strøm (−49,5°), så de ophæver mest muligt i nullen.
4. 0 A.
</details>
</div>

### Formler

### Spændingernes vinkler (U_1N = 0°)
```
U_1N = 230∠0°     U_2N = 230∠−120°     U_3N = 230∠120°
U_12 = 400∠30°    U_23 = 400∠−90°      U_31 = 400∠150°
```

### Strøm i en last
```
1-faset:  I = S / U_f = P / (U_f · cos φ)     vinkel = vinkel(U) − φ
2-faset:  I = S / U_n                         vinkel = vinkel(U_n) − φ
```

### Knudepunkter
```
I_L1 = summen af strømme ud på L1  (en 2-faset last tæller + på den ene, − på den anden)
I_N = −(I_L1 + I_L2 + I_L3)
```


## Emne: Alt du skal bruge til eksamen: Usymmetrisk belastning med nul
Side: noter/el1/usymmetrisk-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensopgaven til temaet**
> "En opgave kunne være at benytte Kirchhoffs strømlov på beregnede og oplyste fasestrømme."

Hvis du kun når én ting: kunne opstille en knudepunktsligning for hver faseleder og for nullen, når der sidder 1-, 2- og 3-fasede laster på samme net, og regne summerne vektorielt.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | U_12 = 400∠30°, U_23 = 400∠−90°, U_31 = 400∠150° | Netspændingernes vinkler, når U_1N = 0° |
| 2 | I = S / U | Strømmens størrelse |
| 3 | vinkel(I) = vinkel(U) − φ | Strømmens vinkel (φ > 0 induktiv) |
| 4 | I_L1 = ΣI på L1 | Kirchhoff i hver faseleder |
| 5 | I_N = −(I_L1 + I_L2 + I_L3) | Nulstrømmen |

## 2 · Det du skal kunne forklare

### Kirchhoff i et 4-ledernet

**Pointe:** strømmen i en faseleder er vektorsummen af strømmene til de laster, der hænger på den. Summen af alle fire ledere (L1, L2, L3, N) er nul.

**Sådan:**

1. Find størrelse og vinkel for hver lasts strøm ud fra den spænding, den sidder på.
2. En 2-faset last mellem L2 og L3 tæller + i L2 og − i L3.
3. En symmetrisk 3-faset last giver én strøm i hver fase og intet i nullen.
4. Læg sammen pr. faseleder (rektangulær form), og regn tilbage til polær form.
5. Kontrol: I_L1 + I_L2 + I_L3 + I_N = 0.

**Tal du kan nævne:** opgavesæt 3, opgave 5: motoren på L1–L2, den induktive last på L1–N og varmelegemet på L3–N gav 12,2 / 7,2 / 10,9 A og en nulstrøm på kun 5,0 A, selv om lasterne tilsammen trækker over 24 A.

### Hvor skal en 1-faset last sidde?

**Pointe:** for mindst nulstrøm skal en ny 1-faset last sidde på den fase, hvor dens strøm peger mest modsat den eksisterende nulstrøm. For jævn belastning af faserne skal den sidde på den mindst belastede fase.

### Hvorfor er nulstrømmen vigtig?

En for stor nulstrøm kan overbelaste nullederen, som ofte ikke er sikret. Ikke-lineære laster (LED, PC, frekvensomformere) laver 3. harmoniske, der lægges sammen i nullen.

## 3 · Det du skal kunne tegne

1. Forbindelsesskemaet med L1, L2, L3, N og de tre laster tegnet ind.
2. Vektordiagrammet: fasespændingerne og netspændingstrekanten, hver lasts strøm, faselederstrømmene spids til hale og nulstrømmen.
3. Målestok for strømme og spændinger.

<details markdown="1"><summary>Tjek din tegning af opgave 5</summary>

Motorens strøm ligger næsten langs U_1N (−2,9°) i L1 og modsat i L2 (177°). Den induktive last ligger på −49,5°. Varmelegemet ligger på 120° langs U_3N. I_L1 er summen af motor og induktiv last (12,2 A ∠ −24°). I_N er 5,0 A.
</details>

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvad er forskellen på en usymmetrisk last med og uden nul?</summary>

Med nul ligger stjernepunktet fast, hver 1-faset last får 230 V, og nullen fører differensstrømmen. Uden nul flytter stjernepunktet sig, og spændingerne over lasterne bliver forskellige (tema 7).
</details>

<details markdown="1"><summary>Hvorfor ligger strømmen fra en resistiv last mellem L1 og L2 på 30°?</summary>

Fordi den følger netspændingen U_12, som ligger 30° foran U_1N.
</details>

<details markdown="1"><summary>Hvordan kan du kontrollere dine fasestrømme med en tang?</summary>

Tang om L1 + L2 + L3 skal vise det samme som tang om N. Tang om alle fire ledere skal vise 0.
</details>

<details markdown="1"><summary>Hvad sker der, hvis nullen knækker i en installation med usymmetrisk last?</summary>

Lasterne mellem fase og nul sidder nu i serie mellem faserne. Stjernepunktet flytter sig, og den let belastede fase kan få op mod 400 V.
</details>

## 5 · Faldgruber

- P brugt i stedet for S til at finde strømmen.
- Vinklen på en 2-faset last sat til fasespændingens vinkel i stedet for netspændingens.
- Fortegnet glemt for den 2-fasede last i den anden faseleder.
- Strømme lagt sammen som tal.
- Fortegn på φ forkert (induktiv: strømmen efter).

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

I et 4-ledernet hænger der 1-fasede laster mellem fase og nul, 2-fasede mellem to faser og 3-fasede på alle tre. Hver lasts strøm har vinklen fra den spænding, den sidder på, minus φ. Netspændingerne ligger 30° foran fasespændingerne. Med Kirchhoffs strømlov er strømmen i hver faseleder vektorsummen af lastens strømme, og en 2-faset last tæller med plus i den ene og minus i den anden. Nullen fører kun de 1-fasede strømmes sum tilbage: I_N = −(I_L1 + I_L2 + I_L3). Ved at vælge den rigtige fase til hver last kan man holde nulstrømmen og ubalancen nede.
</details>
</div>


## Emne: Magnetfelt, håndregler og induktion
Side: noter/el1/haandregler.html
Spoleregel, proptrækkerregel, motor- og generatorregel, Lenz' lov, induktion, selvinduktion og ind- og udkobling af spoler.

### Noter

> **Kilder**
> PP9 Magnetisk felt – håndregler · Obligatorisk opgavesæt 1, opgave 1 · Lab 3 (DC-motor og generator)

Håndreglerne giver retningen af felter, kræfter og inducerede spændinger. Størrelsen giver formlerne: F = B · I · l for kraften og E = B · l · v for den inducerede spænding. Alle motorer, generatorer og transformere bygger på de to.

## Retninger i tegninger

- **⊗ (kryds):** strømmen løber **ind** i papiret (du ser enden af en pil bagfra).
- **⊙ (prik):** strømmen løber **ud** af papiret (du ser pilens spids).
- **Feltlinjer** går uden for en magnet fra **N til S**, inde i magneten fra S til N.

## Håndreglerne

| Regel | Hånd | Sådan | Giver |
|---|---|---|---|
| Proptrækkerreglen | — | Skru en proptrækker i strømmens retning. Drejeretningen er feltets retning | Feltet om en leder. Strøm ind (⊗) giver felt med uret |
| Spolereglen | Højre | Fingrene følger strømmen rundt i vindingerne | Tommelfingeren peger mod spolens nordpol |
| Motorreglen | Venstre | Feltlinjerne ind i håndfladen, fingrene i strømmens retning | Tommelfingeren viser kraften |
| Generatorreglen | Højre | Feltlinjerne ind i håndfladen, tommelfingeren i bevægelsens retning | Fingrene viser den inducerede strøm |

**Uden hænder:** tegn lederens felt (proptrækker) oven i hovedfeltet. På den side, hvor felterne har samme retning, bliver feltet stærkt. Lederen skubbes mod den svage side, som et elastik af feltlinjer, der vil rette sig ud.

> **Usikkert**
> Hvilken hånd der bruges til motor- og generatorreglen varierer mellem lærebøger (nogle bruger højre hånd med andre fingre). Lær én version sikkert, og kontrollér den med feltbilledet ovenfor.

<details markdown="1"><summary>Forudsig først: N foroven, S forneden, strømmen løber ind i papiret. Hvilken vej skubbes lederen?</summary>

Mod venstre. Strøm ind giver et felt med uret. Til venstre for lederen peger det op, mod hovedfeltet (som går ned fra N til S), så feltet er svagt der. Til højre peger begge ned, så feltet er stærkt. Lederen skubbes mod venstre. Tjek i modellen.
</details>

<div class="m" data-m="kraft"></div>

## Kraft og induceret spænding

```
F = B · I · l          [N]     kraft på en leder vinkelret på feltet
E = B · l · v          [V]     induceret spænding i en leder, der bevæges vinkelret på feltet
v = Δs / Δt            [m/s]
```

I opgavesæt 1, opgave 1.5 skrives E = B · l · Δs/Δt. Δs/Δt er bevægelseshastigheden. Jo hurtigere lederen skærer feltlinjerne, jo større spænding.

> **Bemærk om slides (PP9, slide 3)**
> Generatorreglen står som E = −B · l · v. Minus kommer fra Lenz' lov og fortæller kun, at den inducerede strøm modarbejder bevægelsen. Til beregning af størrelsen bruges E = B · l · v.

## Induktion og Lenz' lov

```
e = −N · dΦ/dt       [V]
```

Der induceres en spænding i en spole, når fluxen gennem den ændrer sig, uanset om det er magneten, der bevæges, eller strømmen, der ændres.

**Lenz' lov:** den inducerede strøm har en retning, så dens eget felt **modarbejder ændringen**, der skabte den. Skubbes en nordpol ind i en spole, laver spolen selv en nordpol i den ende for at skubbe imod. Trækkes magneten ud, vender strømmen (slide 4).

## Selvinduktion

En spole reagerer også på ændringer i sin egen strøm. Når strømmen stiger, stiger fluxen, og spolen inducerer en modspænding.

```
e_s = −L · di/dt              L = μ · A · N² / l      [H]
W = ½ · L · I²                [J]  energi i magnetfeltet
```

Spolen er "træg" over for strømændringer, ligesom en masse er træg over for hastighedsændringer. Den kan ikke ændre strømmen momentant.

## Ind- og udkobling af spoler

```
τ = L / R
Indkobling:  i = I · (1 − e^(−t/τ))        e_s = U · e^(−t/τ)
Udkobling:   i = I · e^(−t/τ)              e_s = −U · e^(−t/τ)     (med friløbsdiode)
```

- **Indkobling:** strømmen stiger langsomt. 63 % efter 1τ, færdig efter ca. 5τ.
- **Udkobling uden diode:** strømmen vil afbrydes på næsten ingen tid, så di/dt bliver enormt, og e_s = −L · di/dt bliver flere hundrede eller tusinde volt. Det giver gnister over kontakten og kan ødelægge transistorer.
- **Udkobling med friløbsdiode:** dioden sidder i spærreretning over spolen under drift. Ved afbrydelse vender spolens spænding, dioden leder, og strømmen kan løbe videre rundt gennem spolen og dø ud med τ. Energien ½LI² bliver til varme i spolens modstand.

<div class="m" data-m="rl"></div>

### Gennemregnet eksempel

En relæspole har L = 2 H og R = 100 Ω og sidder på 24 V DC.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| I (slutstrøm) | 24 / 100 | 0,24 A |
| τ | 2 / 100 | 20 ms |
| Tid til 63 % | 1τ | 20 ms |
| Tid til fuld strøm | 5τ | 100 ms |
| Energi i feltet | ½ · 2 · 0,24² | 0,058 J |
| e_s hvis strømmen afbrydes på 10 µs | 2 · 0,24 / 10·10⁻⁶ | 48.000 V (teoretisk) |

Den sidste linje viser, hvorfor en friløbsdiode er nødvendig.
</details>

<div class="genkald" markdown="1">
### Test dig selv

1. Hvilken vej går feltet om en leder med strøm ud af papiret?
2. Hvad siger Lenz' lov?
3. Hvorfor kommer der en gnist, når du afbryder strømmen til en spole?
4. Hvad gør en friløbsdiode?

<details markdown="1"><summary>Svar</summary>

1. Mod uret.
2. Den inducerede strøm modarbejder den ændring, der skabte den.
3. Strømmen vil falde til nul på næsten ingen tid. e = −L · di/dt bliver meget stor, og spændingen slår over kontakten.
4. Den giver spolens strøm en vej at løbe rundt i ved udkobling, så strømmen dør ud med τ = L/R uden en høj spændingsspids.
</details>
</div>

### Formler

### Kraft og induktion
```
F = B · I · l
E = B · l · v          (v = Δs / Δt)
e = −N · dΦ/dt
```

### Selvinduktion
```
e_s = −L · di/dt
L = μ · A · N² / l
W = ½ · L · I²
```

### Ind- og udkobling
```
τ = L / R
Ind:  i = I · (1 − e^(−t/τ))     e_s = U · e^(−t/τ)
Ud:   i = I · e^(−t/τ)           e_s = −U · e^(−t/τ)
1τ: 63,2 % / 36,8 %    3τ: 95 % / 5 %    5τ: 99,3 % / 0,7 %
```


## Emne: Alt du skal bruge til eksamen: Håndregler og induktion
Side: noter/el1/haandregler-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensopgaven til temaet**
> "En opgave kunne være at forklare felt-, strøm- og kraftretninger v. håndregler i et givent eksempel."

Hvis du kun når én ting: kunne tage en tegning med to magnetpoler og en leder med ⊗ eller ⊙, tegne lederens felt med proptrækkerreglen, finde den stærke og den svage side, og sige hvilken vej kraften går. Vis det også med motorreglen.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | F = B · I · l | Kraft på leder (motor) |
| 2 | E = B · l · v | Induceret spænding i bevæget leder (generator) |
| 3 | e = −N · dΦ/dt | Induktion i spole, minus = Lenz |
| 4 | e_s = −L · di/dt | Selvinduktion |
| 5 | L = μ · A · N² / l | Spolens selvinduktion |
| 6 | τ = L / R, W = ½LI² | Ind- og udkobling |

## 2 · Det du skal kunne forklare

### Retningerne i en tegning

1. **Hovedfeltet** går fra N til S.
2. **Lederens felt** findes med proptrækkerreglen: ⊗ giver felt med uret, ⊙ mod uret.
3. **Kraften:** hvor de to felter peger samme vej, bliver feltet stærkt. Lederen skubbes mod den svage side.
4. **Kontrol med motorreglen (venstre hånd):** felt ind i håndfladen, fingre i strømmens retning, tommelfingeren viser kraften.

### Spolereglen

**Pointe:** grib om spolen med højre hånd, så fingrene følger strømmen. Tommelfingeren peger mod nordpolen. I opgavesæt 1, opgave 1 skal du bruge den baglæns: fra feltlinjerne til polerne og strømretningen.

### Generatorreglen og Lenz

**Pointe:** bevæges en leder gennem et felt, induceres en spænding E = B · l · v. Den strøm, der løber, laver selv en kraft, der bremser bevægelsen (Lenz). Derfor skal en generator drives med et moment, når den leverer strøm.

**Lab 3:** når generatoren blev belastet, faldt omdrejningstallet, og drivmotoren måtte trække mere strøm.

### Selvinduktion og udkobling

**Pointe:** en spole modarbejder ændringer i sin egen strøm. Ved indkobling stiger strømmen med τ = L/R. Ved udkobling uden friløbsdiode bliver di/dt enorm, og spændingsspidsen giver gnister.

## 3 · Det du skal kunne tegne

1. Feltlinjer om en stangmagnet (N → S udenfor).
2. Feltet om en leder med ⊗ og med ⊙.
3. En leder i et hovedfelt med det samlede feltbillede, stærk og svag side, og kraftpilen.
4. To parallelle ledere: samme strømretning tiltrækker, modsat frastøder (slide 2).
5. En spole med strømretning og N og S.
6. Ind- og udkoblingskurverne for strømmen i en spole med 1τ markeret, og kredsen med friløbsdiode.

<details markdown="1"><summary>Tjek: to parallelle ledere med strøm i samme retning</summary>

Mellem lederne peger deres felter modsat og svækker hinanden. Udenfor er feltet stærkere. Lederne skubbes mod den svage side, altså mod hinanden. De tiltrækker.
</details>

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvordan vender du omløbsretningen på en DC-motor?</summary>

Vend enten strømmen i ankeret eller feltet. Vender du begge, er retningen uændret. (Lab 3, forsøg 2.)
</details>

<details markdown="1"><summary>Hvordan indgår hastigheden i E = B · l · Δs/Δt?</summary>

Δs/Δt er hastigheden v. Jo hurtigere lederen skærer feltlinjerne, jo mere flux skæres pr. sekund, og jo større spænding.
</details>

<details markdown="1"><summary>Hvorfor er der minus i induktionsloven?</summary>

Lenz' lov: den inducerede strøm modarbejder ændringen. Var det plus, ville en lille ændring forstærke sig selv, og energien ville komme fra ingenting.
</details>

<details markdown="1"><summary>Hvad sker der i det øjeblik, en spole kobles ind på DC?</summary>

Strømmen er nul og stiger langsomt, fordi spolen inducerer en modspænding på hele U. Efter 1τ er strømmen 63 %, efter 5τ fuld.
</details>

<details markdown="1"><summary>Hvordan virker en friløbsdiode?</summary>

Under drift spærrer den. Ved afbrydelse vender spolens spænding, dioden leder, og strømmen løber rundt gennem spole og diode og dør ud med τ = L/R. Spændingen over spolen begrænses til ca. 0,7 V.
</details>

## 5 · Faldgruber

- Feltlinjerne tegnet fra S til N udenfor magneten.
- ⊗ og ⊙ byttet om.
- Højre og venstre hånd byttet om i motor- og generatorreglen. Kontrollér altid med feltbilledet.
- Minus i E = −B · l · v brugt i en talberegning.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Feltet går fra N til S. Om en leder finder jeg feltet med proptrækkerreglen: strøm ind i papiret giver felt med uret. I en spole peger højre tommelfinger mod nordpolen, når fingrene følger strømmen. Ligger en strømførende leder i et felt, bliver feltet stærkt på den side, hvor felterne har samme retning, og lederen skubbes mod den svage side med F = B·I·l. Det er motorprincippet. Bevæges en leder gennem feltet, induceres E = B·l·v. Det er generatorprincippet. Lenz' lov siger, at den inducerede strøm modarbejder ændringen. En spole modarbejder ændringer i sin egen strøm med e = −L·di/dt, så strømmen stiger med τ = L/R, og ved udkobling skal energien ½LI² have en vej ud, fx gennem en friløbsdiode.
</details>
</div>


## Emne: DC-motoren
Side: noter/el1/dcmotor.html
Opbygning, kommutering og ankerreaktion, vendepoler, serie-, shunt- og permanentmagnetmotoren, spændingsligningen, moment, tab og virkningsgrad.

### Noter

> **Kilder**
> PP10 DC-motoren · Lab 3 (DC-motor og generator) · Obligatorisk opgavesæt 1, opgave 6 · Obligatorisk opgavesæt 2, opgave 1

En DC-motor er en leder i et magnetfelt (F = B · I · l), der drejer rundt. Når den drejer, skærer den feltlinjer og inducerer en modspænding E (E = B · l · v). Modspændingen er nøglen til hele motoren: den bestemmer omdrejningstallet, og den begrænser strømmen.

## Opbygning

| Del | Opgave |
|---|---|
| Anker (rotor) | Bærer viklingerne, hvor strømmen I_a løber, og hvor momentet dannes |
| Statorhus | Mekanisk ramme og en del af den magnetiske kreds |
| Hovedpoler | Danner hovedfeltet Φ (med feltvikling eller permanente magneter) |
| Kommutator og børstebro | Vender strømmen i ankerlederne, så momentet altid har samme retning |
| Vendepoler | Små poler mellem hovedpolerne, der ophæver ankerreaktionen i den neutrale zone |
| Ventilator | Køling |

## Kommutering og ankerreaktion

**Kommutering:** når en ankerleder passerer fra under en nordpol til under en sydpol, skal strømmen i den vende, ellers vender kraften også. Kommutatoren gør det mekanisk: børsterne skifter forbindelse, netop når lederen er i den **neutrale zone**, hvor den ikke skærer feltlinjer og ikke har spænding induceret.

**Ankerreaktion:** ankerstrømmen laver sit eget felt (tværfeltet Φ_t), som står vinkelret på hovedfeltet Φ_h. Det resulterende felt Φ_r bliver skævt, og den neutrale zone flytter sig. Børsterne kortslutter nu en leder, der har spænding, og det giver **gnister** og slid på kommutatoren. Hovedfeltet svækkes også en smule.

**Vendepoler** sidder i den neutrale zone og er seriekoblet med ankeret. De laver et felt Φ_v, der er lige så stort og modsat tværfeltet, ved alle belastninger. Så bliver den neutrale zone, hvor den skal være.

## De tre motortyper

| | Seriemotor | Shuntmotor | Permanentmagnetmotor |
|---|---|---|---|
| Feltvikling | I serie med ankeret (R_s) | Parallel med ankeret (R_sh) | Ingen, permanente magneter |
| Felt Φ | ∝ I_a (før mætning) | Næsten konstant | Konstant |
| Moment | Meget stort startmoment (M ∝ I_a²) | M ∝ I_a | M ∝ I_a |
| Omdrejningstal | Falder kraftigt med lasten. **Løber løbsk ubelastet** | Næsten konstant | Næsten konstant |
| Bruges til | Startmotorer, kraner, traktion | Værktøjsmaskiner, pumper, ventilatorer | Små drev, servo, ventilatorer i biler |

## Spændingsligningen og moment

```
Shunt:  E = U − I_a · (R_a + R_v) − ΔU_b         I = I_a + I_sh,  I_sh = U / R_sh
Serie:  E = U − I_a · (R_a + R_v + R_s) − ΔU_b
E = k_E · Φ · n          M = k_M · Φ · I_a        E · I_a = M · ω   (indre effekt)
n = (U − I_a · R − ΔU_b) / (k_E · Φ)
```

R_v er vendepolsviklingen, ΔU_b børstespændingsfaldet (ca. 2 V).

- **Belastning stiger:** n falder lidt, E falder, og I_a stiger, indtil momentet passer.
- **Start:** n = 0, så E = 0. Strømmen bliver I_a = (U − ΔU_b) / R_a, som er mange gange mærkestrømmen. Derfor bruges en **igangsætter** (startmodstand), der kobles ud trin for trin.
- **Feltet afbrydes (shunt):** Φ falder til remanensen. For at lave E skal n stige voldsomt, og I_a stiger. Motoren løber løbsk eller brænder af.

<details markdown="1"><summary>Forudsig først: hvad sker der med en seriemotors omdrejningstal, når lasten fjernes?</summary>

I_a bliver lille, så Φ bliver lille. E skal stadig være næsten U, og E = k_E · Φ · n, så n stiger voldsomt. Seriemotoren må aldrig køre ubelastet eller med remtræk, der kan springe af. Skift til "Serie" i modellen, og træk I_a ned.
</details>

<div class="m" data-m="dcmotor"></div>

## Tab og virkningsgrad

```
P1 = U · I                       optaget effekt
P_Cu = I_a² · (R_a + R_v) + I_sh² · R_sh      (shunt)   eller   I_a² · (R_a + R_v + R_s)   (serie)
P_b = ΔU_b · I_a                 børstetab
P_mek + P_Fe                     friktion, ventilation og jerntab i ankeret
P2 = M · ω = P1 − ΣP_tab         η = P2 / P1
```

Sankey-diagrammet på slide 7: P1 ind, så går P_Cu, P_mek og P_B fra, og P2 kommer ud på akslen.

> **Bemærk om slides (PP10, slide 7)**
> Tabslisten nævner ikke jerntabet i ankeret. Ankeret drejer i feltet og har både hysterese- og hvirvelstrømstab. I opgaverne lægges det normalt sammen med det mekaniske tab (P_mek+Fe).

### Gennemregnet eksempel (opgavesæt 1, opgave 6: shuntmotor)

220 V, I = 2,0 A, η = 0,68, R_sh = 1.200 Ω, R_av = 24 Ω, ΔU_b = 2 V, n = 50 o/s.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| P1 | 220 · 2,0 | 440 W |
| P2 | 0,68 · 440 | 299,2 W |
| I_sh | 220 / 1.200 | 0,183 A |
| I_a | 2,0 − 0,183 | 1,817 A |
| P_sh | 220 · 0,183 | 40,3 W |
| P_av | 24 · 1,817² | 79,2 W |
| P_b | 2 · 1,817 | 3,6 W |
| P_mek+Fe | 440 − 299,2 − 40,3 − 79,2 − 3,6 | 17,7 W |
| E | 220 − 1,817 · 24 − 2 | 174,4 V |
| M på akslen | 299,2 / (2π · 50) | 0,95 Nm |

**Last øget til 2,8 A:** I_a = 2,8 − 0,183 = 2,617 A. Φ er konstant, så det indre moment følger I_a: M_i = (174,4 · 1,817 / 314,16) · 2,617 / 1,817 = 1,01 · 1,44 = 1,45 Nm. Trækkes det mekaniske tab (ca. 0,06 Nm) fra, er akselmomentet ca. 1,40 Nm.

> **Usikkert**
> Den indsendte besvarelse skalerede akselmomentet direkte (0,952 · 2,617/1,817 = 1,37 Nm). Det er strengt taget det indre moment, der er proportionalt med I_a. Forskellen er lille, men forklar antagelsen, hvis du bruger den genvej.
</details>

### Gennemregnet eksempel (opgavesæt 2, opgave 1: seriemotor)

P2 = 10 kW, U = 460 V, n = 1.500 o/min, ΔU_b = 2 V, R_a + R_v = 0,52 Ω, R_s = 0,33 Ω, η = 0,88.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| P1 | 10.000 / 0,88 | 11.364 W |
| I | 11.364 / 460 | 24,7 A |
| P_Cu | 24,7² · (0,52 + 0,33) | 518,7 W |
| P_b | 2 · 24,7 | 49,4 W |
| P_mek+Fe | 11.364 − 10.000 − 518,7 − 49,4 | 795 W |
| Startstrøm (1,6 · I) | 1,6 · 24,7 | 39,5 A |
| Igangsætter | (460 − 2) / 39,5 − 0,85 | 10,7 Ω |
| E ved 1.500 o/min | 460 − 24,7 · 0,85 − 2 | 437 V |
| E ved 900 o/min, samme M (samme I, samme Φ) | 437 · 900 / 1.500 | 262 V |
| Formodstand ved 900 o/min | (460 − 262 − 2) / 24,7 − 0,85 | 7,1 Ω |

Hastighedsregulering med formodstand virker, men brænder meget effekt af: 24,7² · 7,1 = 4,3 kW.
</details>

> **Lab 3**
> En permanentmagnetmotor trak en generator. Højere forsyningsspænding gav højere omdrejningstal og højere generatorspænding (E ∝ n). Vendt polaritet vendte omløbsretningen. Belastet generator gav lavere n og højere strøm i motoren.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvorfor er startstrømmen så stor i en DC-motor?
2. Hvad er ankerreaktion, og hvad gør vendepolerne?
3. Hvorfor må en seriemotor ikke køre ubelastet?
4. Hvad er formålet med shuntviklingen?

<details markdown="1"><summary>Svar</summary>

1. Ved n = 0 er E = 0, så kun den lille ankermodstand begrænser strømmen.
2. Ankerstrømmens tværfelt forskyder den neutrale zone, så der kommer gnister. Vendepolerne laver et modsat felt, så zonen bliver på plads.
3. Lille strøm giver lille felt, og så skal n være meget stor for at lave E. Den løber løbsk.
4. Feltviklingen ligger direkte på klemspændingen, så feltet er næsten konstant, og omdrejningstallet er stabilt.
</details>
</div>

### Formler

### Spændingsligning
```
Shunt:  E = U − I_a · (R_a + R_v) − ΔU_b      I = I_a + U / R_sh
Serie:  E = U − I_a · (R_a + R_v + R_s) − ΔU_b
```

### Moment og hastighed
```
E = k_E · Φ · n          M = k_M · Φ · I_a
E · I_a = M · ω          ω = 2π · n   (n i o/s)
Samme Φ:  E2 / E1 = n2 / n1     M2 / M1 = I_a2 / I_a1
```

### Tab og virkningsgrad
```
P1 = U · I
P_Cu = I_a² · R_anker(+serie) + U² / R_sh
P_b = ΔU_b · I_a
P2 = M · ω = P1 − P_Cu − P_b − P_mek+Fe
η = P2 / P1
```

### Igangsætter
```
R_start = (U − ΔU_b) / I_start − R_a(+R_v + R_s)
```


## Emne: Alt du skal bruge til eksamen: DC-motoren
Side: noter/el1/dcmotor-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensopgaven til temaet**
> "En opgave kunne være at opstille DC-motorens spændingsligning med brug af oplyst data."

Hvis du kun når én ting: kunne tegne ækvivalentdiagrammet for en shunt- og en seriemotor, opstille E = U − I_a · R − ΔU_b, og bruge det til at forklare start, belastning og hastighedsregulering.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | E = U − I_a(R_a + R_v) − ΔU_b | Shunt |
| 2 | E = U − I_a(R_a + R_v + R_s) − ΔU_b | Serie |
| 3 | I = I_a + U/R_sh | Shunt, Kirchhoff |
| 4 | E = k_E · Φ · n | Modspænding ∝ hastighed |
| 5 | M = k_M · Φ · I_a | Moment ∝ strøm |
| 6 | E · I_a = M · ω | Indre effekt |
| 7 | η = P2 / P1, P2 = M · ω | Virkningsgrad |
| 8 | R_start = (U − ΔU_b)/I_start − R_a | Igangsætter |

## 2 · Det du skal kunne forklare

### Spændingsligningen

**Pointe:** klemspændingen U bruges til tre ting: modspændingen E, spændingsfaldet i viklingerne I_a · R og børstespændingsfaldet ΔU_b.

**Hvorfor er E vigtig:** E er næsten lige så stor som U under drift. Det er E, der begrænser strømmen. Ved start er E = 0, og strømmen bliver kun begrænset af den lille R_a.

**Tal du kan nævne:** shuntmotoren i opgavesæt 1: 220 V, I_a = 1,82 A, R_av = 24 Ω, ΔU_b = 2 V giver E = 174 V.

### Hastighedsregulering

Fra n = (U − I_a R − ΔU_b) / (k_E Φ) kan n ændres på tre måder:

| Metode | Virkning | Ulempe |
|---|---|---|
| Lavere ankerspænding U | n ned | Kræver styret forsyning |
| Formodstand i ankeret | n ned | Store tab (opgave 2.1: 4,3 kW ved 900 o/min) |
| Feltsvækning (mindre Φ) | n op | Mindre moment pr. ampere |

### Kommutering, ankerreaktion og vendepoler

**Pointe:** kommutatoren vender strømmen i lederne i den neutrale zone. Ankerstrømmens tværfelt flytter zonen, og det giver gnister. Vendepolerne laver et modsat felt, så zonen bliver på plads ved alle belastninger.

### Serie mod shunt

**Seriemotor:** feltet følger strømmen, så startmomentet er stort (M ∝ I_a²), men omdrejningstallet stiger voldsomt ved lille last.

**Shuntmotor:** feltet er næsten konstant, så omdrejningstallet er stabilt. Afbrydes feltet, løber den løbsk.

## 3 · Det du skal kunne tegne

1. Ækvivalentdiagram for shuntmotoren: U, I, I_sh gennem R_sh parallelt, I_a gennem R_v, R_a og E, og ΔU_b ved børsterne.
2. Ækvivalentdiagram for seriemotoren: R_v, R_a, E og R_s i serie, og igangsætteren.
3. n-M-kurverne for serie og shunt.
4. Sankey-diagrammet: P1 → P_Cu, P_b, P_mek+Fe → P2.
5. Hovedfelt, tværfelt og det resulterende felt med den forskudte neutrale zone.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Hvorfor skal en DC-motor have en igangsætter?</summary>

Ved start er E = 0. Strømmen bliver (U − ΔU_b)/R_a, fx (460 − 2)/0,85 = 539 A for seriemotoren i opgavesæt 2 mod 24,7 A ved fuldlast. Igangsætteren begrænser strømmen, til motoren har fået fart og bygget E op.
</details>

<details markdown="1"><summary>Hvad betyder "shunt", og hvad er formålet?</summary>

Shunt betyder parallel. Feltviklingen ligger parallelt med ankeret direkte på klemspændingen, så feltstrømmen og dermed Φ er næsten konstant. Det giver et stabilt omdrejningstal.
</details>

<details markdown="1"><summary>Hvordan regner du det nye moment, når belastningen øges?</summary>

Ved konstant Φ (shunt) er M ∝ I_a. Find den nye ankerstrøm (I − I_sh), og gang det gamle indre moment med I_a2/I_a1. Træk eventuelt friktionsmomentet fra for at få akselmomentet.
</details>

<details markdown="1"><summary>Hvordan finder du de mekaniske tab og jerntabet?</summary>

Regn P1 = U · I og P2 = η · P1. Regn kobbertab og børstetab. Resten er P_mek+Fe = P1 − P2 − P_Cu − P_b.
</details>

<details markdown="1"><summary>Hvad sker der med omdrejningstallet, når en shuntmotor belastes?</summary>

Det falder lidt. I_a stiger for at give mere moment, så I_a · R stiger, E falder, og n = E/(k_E Φ) falder lidt.
</details>

## 5 · Faldgruber

- Shuntstrømmen glemt, så hele I bruges som ankerstrøm.
- R_s glemt i seriemotorens ligning.
- n i o/min sat ind i ω = 2πn uden at dele med 60.
- Moment regnet med P1 i stedet for P2.
- Børstespændingsfaldet glemt.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

DC-motoren er en strømførende vikling i et magnetfelt. Kommutatoren vender strømmen i den neutrale zone, så momentet altid går samme vej, og vendepolerne ophæver ankerreaktionen, så der ikke kommer gnister. Spændingsligningen er E = U − I_a · R − ΔU_b, hvor E = k_E·Φ·n er modspændingen. Momentet er M = k_M·Φ·I_a. Ved start er E = 0, så strømmen skal begrænses med en igangsætter. Shuntmotoren har konstant felt og stabilt omdrejningstal, men løber løbsk, hvis feltet afbrydes. Seriemotoren har stort startmoment, men løber løbsk ubelastet. Tabene er kobbertab, børstetab, mekaniske tab og jerntab, og η = P2/P1.
</details>
</div>


## Emne: Ledere, effekt og energi
Side: noter/el1/leder.html
Lederens resistans, resistivitet og temperatur, strømtæthed og strømvarmetab, moment og vinkelhastighed, effekt, arbejde, energi og virkningsgrad, og akkumulatoren.

### Noter

> **Kilder**
> PP11 Ledere, strømvarmetab, effekt, arbejde og energi · Obligatorisk opgavesæt 1, opgave 4 · Obligatorisk opgavesæt 2, opgave 5 · Obligatorisk opgavesæt 3, opgave 2

Strøm gennem en leder giver varme. Hvor meget, afhænger af lederens resistans, og resistansen afhænger af materiale, længde, tværsnit og temperatur. Det er grundlaget for at dimensionere kabler og regne energiforbrug.

## Lederens resistans

```
R = ρ · l / S = l / (γ · S)        G = 1 / R = γ · S / l   [S, siemens]
```

| Materiale | ρ ved 20 °C [Ω·mm²/m] | α [1/°C] |
|---|---|---|
| Kobber | 0,0175 | 0,004 |
| Aluminium | 0,028 | 0,0037 |
| Konstantan | ca. 0,5 | 0,000005 (næsten konstant) |

Med l i meter og S i mm² kan ρ = 0,0175 Ω·mm²/m bruges direkte.

## Resistans og temperatur

```
R₂ = R₁ · (1 + α · (T₂ − T₁))       →   T₂ = T₁ + (R₂/R₁ − 1) / α
```

Metaller har positiv α: modstanden stiger med temperaturen. Kul har negativ α. Det bruges omvendt til at **måle** temperaturen i en vikling: mål R kold og varm, og regn T₂ ud.

### Gennemregnet eksempel (opgavesæt 1, opgave 4: svejsekabel)

Kobberkabel, S = 10 mm², R = 8,75 mΩ ved 20 °C, I = 50 A. Efter 240 minutter er R = 11,2 mΩ.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| Længde | 8,75·10⁻³ · 10 / 0,0175 | 5,0 m |
| Effekttab ved start | 8,75·10⁻³ · 50² | 21,9 W |
| Strømtæthed | 50 / 10 | 5 A/mm² |
| Sluttemperatur | 20 + (11,2 / 8,75 − 1) / 0,004 | 90 °C |
| Effekttab ved slut | 11,2·10⁻³ · 50² | 28 W |
</details>

## Strømtæthed og strømvarmetab

```
J = I / S          [A/mm²]
P = R · I²         [W]       strømvarmetab (kobbertab)
```

Høj strømtæthed betyder meget varme pr. volumen. Et tyndt kabel med høj J bliver varmt, og isolationen ældes. Varmeafgivelsen afhænger af overfladen, så kabler dimensioneres efter tilladt temperatur, ikke kun efter J.

> **Trykfejl på slides (PP11, slide 2)**
> Strømvarmetabet står som P = R · I² · N. Enheden er watt [W], ikke newton. N skal ikke ganges på.

<div class="m" data-m="leder"></div>

## Moment og vinkelhastighed

```
M = F · r          [Nm]
ω = 2π · n         [rad/s]   (n i omdr./s)     ω = 2π · n / 60  (n i o/min)
P = M · ω          [W]       M = P_aksel / ω
```

> **Bemærk om slides (PP11, slide 4)**
> Sliden skriver ω = 2π · f. Det gælder for elektriske størrelser. For en aksel skal du bruge omdrejningstallet n. For en 2-polet motor er n og f næsten ens, men for en 4-polet motor er n kun halvdelen.

## Effekt, arbejde, energi og virkningsgrad

```
W = F · s          [J]        mekanisk arbejde
P = W / t          [W]        effekt
P = U · I          [J/C · C/s = J/s = W]
W = P · t          [J] eller [kWh]      1 kWh = 3,6 MJ
η = P2 / P1 = (P1 − ΔP) / P1 = P2 / (P2 + ΔP)
```

### Gennemregnet eksempel (opgavesæt 3, opgave 2: komfuret juleaften)

To kogezoner på 1,5 kW, to på 2 kW, over- og undervarme i ovnen (0,8 + 1 kW) i 2 timer. Elpris 2,30 kr./kWh.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| Samlet effekt | 2 · 1,5 + 2 · 2 + 0,8 + 1 | 8,8 kW |
| Energi | 8,8 kW · 2 h | 17,6 kWh |
| I joule | 17,6 · 3,6·10⁶ | 63,4 MJ |
| Pris | 17,6 · 2,30 | 40,48 kr. |

Grillen (1,5 kW) er ikke tændt.
</details>

### Gennemregnet eksempel (opgavesæt 2, opgave 5: to varmelegemer)

Ved 230 V udvikles 500 kJ på 25 minutter i serie og 2.500 kJ i parallel.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| P serie og parallel | 500.000/1.500 og 2.500.000/1.500 | 333 W og 1.667 W |
| R serie | 230² / 333 | 158,7 Ω = R1 + R2 |
| R parallel | 230² / 1.667 | 31,74 Ω = R1R2/(R1 + R2) |
| R1 · R2 | 31,74 · 158,7 | 5.037 Ω² |
| Løs x² − 158,7x + 5.037 = 0 | | R1 = 43,9 Ω og R2 = 114,8 Ω |

Frekvensen (60 Hz) er ligegyldig, fordi lasten er rent resistiv.
</details>

## Elektromotorisk kraft, ladning og akkumulatoren

```
E = W / Q          [V = J/C]     EMK: energi pr. ladning, som kilden tilfører
Q = I · t          [C = As]      kapacitet angives i Ah (1 Ah = 3.600 C)
U_kl = E − I · R_i               klemspænding
R_i = (E − U_kl) / I             indre modstand
```

- **EMK** måles i tomgang (I = 0). Under belastning falder klemspændingen med I · R_i.
- **Kapacitet:** 60 Ah kan levere 5 A i 12 timer. Ved høj strøm er den reelle kapacitet mindre.
- **Virkningsgrad (går ud over slides):** Ah-virkningsgraden = afgivet Ah / tilført Ah (bly typisk 85–90 %). Wh-virkningsgraden er lavere (70–80 %), fordi opladning sker ved højere spænding end afladning.
- **Indre modstand:** ældes et batteri, stiger R_i. Det ses ved, at klemspændingen falder meget ved start af en motor, selv om tomgangsspændingen ser fin ud.

<details markdown="1"><summary>Forudsig først: et 12,6 V-batteri med R_i = 0,05 Ω belastes med 1 Ω. Hvad er klemspændingen?</summary>

I = 12,6 / 1,05 = 12 A. U_kl = 12,6 − 12 · 0,05 = 12,0 V. Ved en startmotor på 0,05 Ω falder den til 6,3 V. Prøv i modellen.
</details>

<div class="m" data-m="akku"></div>

<div class="genkald" markdown="1">
### Test dig selv

1. Hvad sker der med R, når du fordobler tværsnittet?
2. Hvordan kan du måle temperaturen i en motorvikling uden termometer?
3. Hvor mange joule er 1 kWh?
4. Hvorfor falder klemspændingen, når et batteri belastes?

<details markdown="1"><summary>Svar</summary>

1. Den halveres.
2. Mål viklingens modstand kold og varm. T₂ = T₁ + (R₂/R₁ − 1)/α.
3. 3,6 MJ.
4. Strømmen giver et spændingsfald I · R_i over batteriets indre modstand.
</details>
</div>

### Formler

### Resistans
```
R = ρ · l / S = 1 / G        ρ_Cu = 0,0175 Ω·mm²/m
R₂ = R₁ · (1 + α · (T₂ − T₁))     α_Cu = 0,004 /°C
J = I / S
P = R · I²
```

### Mekanik
```
M = F · r       ω = 2π · n       P = M · ω
W = F · s       P = W / t
```

### Energi og virkningsgrad
```
W = P · t        1 kWh = 3,6·10⁶ J
η = P2 / P1 = P2 / (P2 + ΔP)
```

### Akkumulator
```
E = W / Q        Q = I · t
U_kl = E − I · R_i       R_i = (E − U_kl) / I
```


## Emne: Alt du skal bruge til eksamen: Ledere, effekt og energi
Side: noter/el1/leder-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensopgaven til temaet**
> "En opgave kunne være at beregne afsat effekt og energi i en leder ud fra oplyst data."

Hvis du kun når én ting: kunne regne en leders modstand ud fra ρ, l og S, rette den for temperaturen, og derfra finde P = R · I², W = P · t og strømtætheden J = I/S. Brug svejsekablet fra opgavesæt 1 som dit eksempel.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | R = ρ · l / S | Lederens modstand |
| 2 | R₂ = R₁(1 + α(T₂ − T₁)) | Modstand ved anden temperatur |
| 3 | J = I / S | Strømtæthed |
| 4 | P = R · I² = U · I | Afsat effekt (strømvarmetab) |
| 5 | W = P · t, 1 kWh = 3,6 MJ | Energi |
| 6 | M = F · r, ω = 2πn, P = M · ω | Mekanisk effekt |
| 7 | η = P2 / P1 | Virkningsgrad |
| 8 | Q = I · t, U_kl = E − I · R_i | Akkumulator |

## 2 · Det du skal kunne forklare

### Hvad lederens modstand afhænger af

**Pointe:** modstanden stiger med længden og falder med tværsnittet. Materialet giver ρ, og temperaturen ændrer den.

**Hvorfor:** en længere leder er flere modstande i serie. Et større tværsnit er flere ledere i parallel. Varme får atomerne i metallet til at svinge mere, så elektronerne støder oftere ind i dem.

**Tal du kan nævne:** 5 m kobber på 10 mm² er 8,75 mΩ. Ved 90 °C er det 11,2 mΩ, altså 28 % mere.

### Strømtæthed og opvarmning

**Pointe:** P = R · I² betyder, at dobbelt strøm giver fire gange så meget varme. Strømtætheden fortæller, hvor hårdt lederen belastes pr. mm².

**Kæden:** større strøm → mere varme → højere temperatur → større R → endnu mere varme. Derfor skal kablet vælges, så temperaturen holder sig under isolationens grænse.

### Effekt, arbejde og energi

**Pointe:** effekt er, hvor hurtigt energien bruges. Energi er effekt gange tid. På elregningen står kWh, i fysik står J.

### EMK, ladning og akkumulatoren

**Pointe:** EMK er den spænding, batteriet laver indvendigt. Klemspændingen er det, du måler udvendigt, og den falder med I · R_i under belastning.

**Kapacitet:** Ah er en ladningsmængde. Virkningsgraden findes som afgivet mod tilført (Ah eller Wh). En stigende indre modstand er tegnet på et slidt batteri.

## 3 · Det du skal kunne tegne

1. En leder med l, S og strømretning, og hvordan R ændrer sig, når l eller S fordobles.
2. R som funktion af temperaturen: en ret linje med hældning α · R₁.
3. Batteriets ækvivalentdiagram: E i serie med R_i, klemmerne og belastningen R.
4. Klemspændingen som funktion af strømmen: en ret linje, der starter i E og falder med hældningen R_i.
5. Et Sankey-diagram: P1 ind, tab ud, P2 ud.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Beregn afsat effekt og energi i et kobberkabel på 25 m, 2,5 mm², med 16 A i 8 timer.</summary>

R = 0,0175 · 25 / 2,5 = 0,175 Ω. P = 0,175 · 16² = 44,8 W. W = 44,8 · 8 = 358 Wh = 0,358 kWh = 1,29 MJ. J = 16 / 2,5 = 6,4 A/mm². Bliver kablet varmt, stiger R, og tabet bliver lidt større.
</details>

<details markdown="1"><summary>Hvorfor stiger modstanden med temperaturen?</summary>

I et metal svinger atomerne mere, jo varmere det er. Elektronerne støder oftere ind i dem, og det giver større modstand. Kobber har α ≈ 0,004, altså 0,4 % pr. grad.
</details>

<details markdown="1"><summary>Hvad er forskellen på EMK og klemspænding?</summary>

EMK er kildens indre spænding, målt uden last. Klemspændingen er spændingen ved klemmerne under belastning: U_kl = E − I · R_i.
</details>

<details markdown="1"><summary>Hvordan finder du et batteris indre modstand?</summary>

Mål spændingen uden last (E) og med en kendt strøm (U_kl). R_i = (E − U_kl) / I.
</details>

<details markdown="1"><summary>Hvad koster det at have et komfur på 8,8 kW tændt i 2 timer ved 2,30 kr./kWh?</summary>

W = 8,8 · 2 = 17,6 kWh = 63,4 MJ. Pris = 17,6 · 2,30 = 40,48 kr.
</details>

## 5 · Faldgruber

- Tværsnittet sat ind i m² i stedet for mm², når ρ er i Ω·mm²/m.
- R regnet ved 20 °C, selv om lederen er varm.
- Minutter brugt som timer i W = P · t.
- ω regnet med 2πf i stedet for 2πn for en motor.
- Trykfejlen P = R · I² · N fra PP11 skrevet af.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

En leders modstand er R = ρ·l/S. Kobber har ρ = 0,0175 Ω·mm²/m og α = 0,004 pr. grad, så modstanden stiger med temperaturen: R₂ = R₁(1 + α·ΔT). Strømtætheden er J = I/S, og det afsatte tab er P = R·I², som bliver til varme. Energien er W = P·t, og 1 kWh er 3,6 MJ. Mekanisk effekt er P = M·ω med ω = 2πn. Virkningsgraden er η = P2/P1. Et batteri har en EMK E og en indre modstand R_i, så klemspændingen falder under belastning: U_kl = E − I·R_i. Kapaciteten i Ah er en ladningsmængde, Q = I·t.
</details>
</div>


## Emne: Halvledere, dioder og solceller
Side: noter/el1/halvleder.html
PN-overgangen, dioden, LED og fotodioden, friløbsdioden, solcellens ækvivalentmodel, solindstråling, AM, STC og NOCT, IV-kurven og virkningsgrad.

### Noter

> **Kilder**
> PP12 Halvlederen, dioder, lysdioder og solceller · Lab 5 (tyndfilm-solpanel) · Obligatorisk opgavesæt 3, opgave 8

En halvleder er hverken en god leder eller en god isolator. Ved at tilsætte små mængder af andre stoffer (doping) kan man styre, hvordan den leder. Sætter man to forskellige lag sammen, får man en PN-overgang, og den er grundlaget for dioden, lysdioden og solcellen.

## PN-overgangen

| Lag | Dopes med | Valenselektroner | Frie ladningsbærere |
|---|---|---|---|
| Silicium (rent) | — | 4 | Næsten ingen |
| P-type | Bor (B) | 3 | Huller (mangler en elektron), positive |
| N-type | Fosfor (P) | 5 | Frie elektroner, negative |

Når P og N lægges sammen, vandrer frie elektroner fra N over og fylder huller i P. Tilbage står faste ioner: negative borioner på P-siden og positive fosforioner på N-siden. Det område kaldes **rumladningszonen** (spærrelaget). Ionerne laver et **indbygget elektrisk felt**, der stopper yderligere vandring.

## Dioden

- **Lederetning:** plus på anoden (P), minus på katoden (N). Den ydre spænding presser spærrelaget sammen. Over ca. **0,7 V** (silicium) leder dioden, og strømmen stiger stejlt.
- **Spærreretning:** plus på katoden. Spærrelaget bliver bredere, og kun en lille lækstrøm løber. Ved gennembrudsspændingen (på slides ca. −100 V) bryder den igennem.
- Symbolet: pilen viser lederetningen fra anode til katode. Stregen er katoden.

### Friløbsdioden over en DC-relæspole

Det er en af eksamensopgaverne under temaet. Dioden sættes **i spærreretning** over spolen (katoden mod plus).

1. Under drift spærrer den, så al strøm går gennem spolen.
2. Når kontakten eller transistoren afbryder, vil spolen holde strømmen i gang (e = −L · di/dt). Spændingen over spolen vender.
3. Nu er dioden i lederetning. Strømmen løber rundt gennem spole og diode og dør ud med τ = L/R.
4. Spændingen over spolen begrænses til ca. 0,7 V, i stedet for flere hundrede volt. Det beskytter kontakt eller transistor mod gnister og overspænding.

Ulempen er, at relæet slipper lidt langsommere. Se også ind- og udkoblingsmodellen under [håndregler og induktion](haandregler.html).

## LED og fotodiode

```
E_foton = h · c / λ        [J]  (÷ 1,602·10⁻¹⁹ for eV)
λ = h · c / E_foton        [m]  (× 10⁹ for nm)
h = 6,626·10⁻³⁴ Js     c = 3·10⁸ m/s
```

- **LED:** i lederetning falder elektroner fra lederbåndet ned i huller i valensbåndet (rekombination). Energien sendes ud som en foton. Båndgabet bestemmer farven: stort båndgab giver kort bølgelængde (blåt), lille giver langt (rødt).
- **Fotodiode:** omvendt. En foton med nok energi slår en elektron fri i spærrelaget, og feltet trækker den væk. Det giver en strøm, der er proportional med lyset. Bruges i spærreretning som lyssensor.

> **Trykfejl på slides (PP12, slide 4)**
> E_foton = h · c / λ står med enheden [eV]. Med h i Js giver formlen joule. Del med 1,602·10⁻¹⁹ for at få eV. Tilsvarende giver λ = h · c / E meter, ikke nm, medmindre du omregner.

<details markdown="1"><summary>Forudsig først: hvor lang en bølgelængde kan lige netop frigøre en elektron i silicium (båndgab 1,12 eV)?</summary>

E = 1,12 · 1,602·10⁻¹⁹ = 1,79·10⁻¹⁹ J. λ = 6,626·10⁻³⁴ · 3·10⁸ / 1,79·10⁻¹⁹ = 1,11·10⁻⁶ m = 1.110 nm (infrarødt). Lys med længere bølgelængde går igennem uden at gøre noget.
</details>

## Solcellen

En solcelle er en stor fotodiode uden ydre spænding. Fotonerne laver elektron-hul-par, det indbyggede felt skiller dem, og cellen bliver en strømkilde (ca. 0,5–0,6 V pr. siliciumcelle).

### Ækvivalentmodellen

```
I_sc (strømkilde, ∝ lyset) ∥ D (dioden) ∥ R_p (lækmodstand)  →  R_s i serie  →  belastning
```

| Del | Betyder | Ideelt |
|---|---|---|
| I_sc | Lysstrømmen, proportional med indstrålingen | — |
| D | PN-overgangen. Begrænser spændingen til U_oc | — |
| R_p | Lækstrøm i cellen | Uendelig |
| R_s | Modstand i kontakter og materiale | Nul |

### Indstråling, pyranometer, AM, STC og NOCT

```
asr = U_målt [mV] / K [mV/(kW/m²)]     [kW/m²]
AM = 1 / cos θ       (θ = solens vinkel fra lodret)
```

| Betingelse | Indstråling | Temperatur | Andet |
|---|---|---|---|
| **STC** (datablad) | 1.000 W/m² | **Celle** 25 °C | AM 1,5 |
| **NOCT** (mere realistisk) | 800 W/m² | **Omgivelser** 20 °C | Vind 1 m/s |

AM 1 er solen lige over hovedet. AM 1,5 svarer til θ ≈ 48°, og lyset går gennem 1,5 gange så meget luft.

### IV-kurven, R_optimal og P_m

- **U_oc:** tomgangsspænding (I = 0). **I_sc:** kortslutningsstrøm (U = 0).
- Panelet leverer mest effekt i knækket på IV-kurven: **MPP** (U_mpp, I_mpp).
- **Indstråling** flytter strømmen (I_sc ∝ asr). **Temperatur** flytter spændingen: højere temperatur giver lavere U og lavere P (ca. −0,4 %/°C).

```
R_optimal ≈ U_oc / I_sc                         (grov, til valg af skydemodstand)
R_optimal = U_mpp,nominel / I_mpp,nominel · 1000 / asr    (bedre)
η = P_m / (asr · A)
```

> **Bemærk om slides (PP12, slide 8)**
> R = U_oc / I_sc er kun et groft bud. MPP ligger ved lavere spænding og strøm, så den rigtige R_optimal er typisk 25 % lavere. For panelet i opgavesæt 3 er U_oc/I_sc = 4,9 Ω, mens U_mpp/I_mpp = 27,4/7,3 = 3,75 Ω.

<div class="m" data-m="solcelle"></div>

### Serie, parallel og bypass-dioder

- Paneler i **serie** lægger spændingerne sammen. Strømmen er den samme.
- Strenge i **parallel** lægger strømmene sammen.
- En skygget celle i en serieforbindelse begrænser hele strengens strøm. **Bypass-dioden** over panelet (eller en del af det) leder strømmen udenom, så strengen kun mister det skyggede panels spænding plus ca. 0,7 V.
- **Lab 5:** dækkes tyndfilmpanelet til på den ene led, falder effekten næsten med det samme til nul (alle cellerne i serie skygges). På den anden led falder effekten i takt med, hvor meget der dækkes.

### Gennemregnet eksempel (opgavesæt 3, opgave 8: Axitec AC-260)

Datablad: P_mpp = 260 W, η = 15,98 % ved STC, α_Pmpp = −0,42 %/°C. Målt: U_oc = 37,6 V, I_sc = 7,66 A, pyranometer 125,8 mV (K = 148 mV/(kW/m²)), MPP ved 27,4 V og 7,3 A. Anlæg: 4 strenge parallelt, 22 paneler i serie.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| Areal | 260 / (1.000 · 0,1598) | 1,627 m² |
| asr | 125,8 / 148 | 0,85 kW/m² = 850 W/m² |
| P_m | 27,4 · 7,3 | 200 W |
| η aktuelt | 200 / (850 · 1,627) | 14,46 % |
| Relativt fald | 14,46 / 15,98 − 1 | −9,5 % |
| T_x | 25 + (−9,5) / (−0,42) | ca. 47,6 °C |
| Anlæg U | 22 · 27,4 | 602,8 V |
| Anlæg I | 4 · 7,3 | 29,2 A |
| Anlæg P | 602,8 · 29,2 | 17,6 kW |
| Ét panel skygget pr. streng | 21 · 27,4 − 0,7 = 574,7 V, · 29,2 A | 16,8 kW |

> **Usikker: afviger fra besvarelsen**
> I afleveringen blev T_x = 28,6 °C. Der blev regnet med forskellen i procentpoint (14,46 − 15,98 = −1,52) delt med 0,42. Men α_Pmpp er et **relativt** fald pr. grad, så faldet skal regnes som 14,46/15,98 − 1 = −9,5 %. Det giver ca. 47,6 °C, hvilket passer bedre med et panel i sol. Det forudsætter, at virkningsgraden ellers er den samme ved 850 og 1.000 W/m².
</details>

<div class="genkald" markdown="1">
### Test dig selv

1. Hvad dopes P-laget og N-laget med, og hvorfor?
2. Hvilken vej skal en friløbsdiode vende over en relæspole?
3. Hvad er forskellen på STC og NOCT?
4. Hvad sker der med U_oc og I_sc, når panelet bliver varmt?

<details markdown="1"><summary>Svar</summary>

1. P: bor (3 valenselektroner, giver huller). N: fosfor (5 valenselektroner, giver frie elektroner).
2. I spærreretning, katoden mod plus. Den leder kun, når spolens spænding vender ved afbrydelse.
3. STC: 1.000 W/m², celletemperatur 25 °C, AM 1,5. NOCT: 800 W/m², omgivelsestemperatur 20 °C, vind 1 m/s.
4. U_oc falder tydeligt. I_sc stiger en smule. Effekten falder ca. 0,4 % pr. grad.
</details>
</div>

### Formler

### Foton
```
E = h · c / λ      [J]     1 eV = 1,602·10⁻¹⁹ J
h = 6,626·10⁻³⁴ Js     c = 3·10⁸ m/s
```

### Solindstråling
```
asr = U_målt / K        [kW/m²]
AM = 1 / cos θ
STC: 1.000 W/m², celle 25 °C, AM 1,5
NOCT: 800 W/m², omgivelser 20 °C, vind 1 m/s
```

### Solpanel
```
R_optimal ≈ U_oc / I_sc     (groft)
R_optimal = U_mpp / I_mpp · 1000 / asr
P_m = U_mpp · I_mpp
η = P_m / (asr · A)
T_x = 25 + (η_akt/η_STC − 1) / α_Pmpp
Serie: U = n · U_panel    Parallel: I = m · I_streng
```

### Diode
```
Silicium: ca. 0,7 V i lederetning
Friløbsdiode: i spærreretning over spolen, τ = L / R ved udkobling
```


## Emne: Alt du skal bruge til eksamen: Halvledere, dioder og solceller
Side: noter/el1/halvleder-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensopgaven til temaet**
> "En opgave kunne være at opstille beregning af virkningsgrad ud fra oplyste data, eller forklare formålet med en friløbsdiode i forhold til et DC-relæ."

Hvis du kun når én ting: kunne tegne solcellens ækvivalentmodel og en IV-kurve med U_oc, I_sc og MPP, og regne η = P_m / (asr · A) med asr fra pyranometeret. Øv også friløbsdioden, for den kan komme som den korte opgave.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | asr = U_målt / K | Indstråling fra pyranometer |
| 2 | P_m = U_mpp · I_mpp | Effekt i MPP |
| 3 | η = P_m / (asr · A) | Virkningsgrad |
| 4 | A = P_STC / (1.000 · η_STC) | Areal, hvis kun η og P er givet |
| 5 | R_opt ≈ U_oc / I_sc (groft) | Valg af belastning til IV-kurven |
| 6 | AM = 1 / cos θ | Luftmasse |
| 7 | T_x = 25 + (η/η_STC − 1)/α | Celletemperatur ud fra η |
| 8 | E = h · c / λ | Fotonenergi |

## 2 · Det du skal kunne forklare

### PN-overgangen

**Pointe:** P-laget har huller (bor), N-laget frie elektroner (fosfor). Ved overgangen udligner de hinanden, og der bliver en rumladningszone med et indbygget felt.

**Hvorfor det betyder noget:** feltet er det, der skiller elektron og hul ad i en solcelle, og det, der skal overvindes (0,7 V), før en diode leder.

### Friløbsdioden og DC-relæet

**Pointe:** en relæspole vil holde sin strøm i gang, når den afbrydes. Uden diode giver e = −L · di/dt en spændingsspids på hundredvis af volt.

**Sådan virker den:** dioden sidder i spærreretning over spolen. Ved afbrydelse vender spolens spænding, dioden leder, og strømmen løber i ring og dør ud med τ = L/R. Spændingen bliver kun ca. 0,7 V. Det beskytter kontakten eller transistoren.

**Ulempe:** relæet slipper langsommere, fordi strømmen dør langsomt ud.

### Solcellen og IV-kurven

**Pointe:** solcellen er en strømkilde, hvis strøm følger lyset. Dioden i modellen begrænser spændingen til U_oc.

**Kæden:** mere lys → større I_sc → mere effekt. Højere temperatur → lavere U_oc → mindre effekt (ca. −0,4 %/°C).

**Tal du kan nævne:** Axitec-panelet giver 15,98 % ved STC, men kun 14,46 % i målingen ved 850 W/m², fordi cellen var ca. 48 °C.

### Bypass-dioder

**Pointe:** cellerne er i serie, så én skygget celle kan stoppe hele strengen. Bypass-dioden leder strømmen udenom. Strengen mister så kun det skyggede panels spænding.

## 3 · Det du skal kunne tegne

1. PN-overgangen med borioner, fosforioner, huller, frie elektroner og rumladningszonen.
2. Diodens IV-karakteristik: lederetning med knæ ved 0,7 V, lækstrøm og gennembrud i spærreretning.
3. Relæspole med friløbsdiode, kontakt og forsyning, med strømvejen ved afbrydelse.
4. Solcellens ækvivalentmodel: I_sc, D, R_p parallelt, R_s i serie, belastning.
5. IV-kurve og P-kurve med U_oc, I_sc og MPP, for to indstrålinger.
6. Målekredsen fra Lab 5: panel, skydemodstand, amperemeter, voltmeter (eller wattmeter) og pyranometer ved siden af.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Opstil beregningen af virkningsgraden ud fra: pyranometer 125,8 mV, K = 148 mV/(kW/m²), MPP 27,4 V og 7,3 A, areal 1,627 m².</summary>

asr = 125,8 / 148 = 0,85 kW/m² = 850 W/m². Indstrålet effekt = 850 · 1,627 = 1.383 W. P_m = 27,4 · 7,3 = 200 W. η = 200 / 1.383 = 14,46 %.
</details>

<details markdown="1"><summary>Hvorfor er den målte virkningsgrad lavere end databladets 15,98 %?</summary>

Databladet gælder ved STC med en celletemperatur på 25 °C. I solen bliver cellen varm, og spændingen falder ca. 0,4 % pr. grad. 14,46 % svarer til en celletemperatur på ca. 48 °C.
</details>

<details markdown="1"><summary>Hvilke driftsbetingelser gælder databladets virkningsgrad ved?</summary>

STC: 1.000 W/m², celletemperatur 25 °C, AM 1,5. I praksis er cellen varmere, og virkningsgraden lavere.
</details>

<details markdown="1"><summary>Hvordan vælger du en belastningsmodstand til at optage IV-kurven?</summary>

Mål U_oc og I_sc. R_optimal ≈ U_oc / I_sc (fx 37,6/7,66 = 4,9 Ω). Vælg en skydemodstand, der kan gå et godt stykke over og ned til næsten nul, og som tåler I_sc. Mål hurtigt ved lave modstande.
</details>

<details markdown="1"><summary>Hvad sker der, når ét panel i hver streng skygges?</summary>

Bypass-dioden leder strømmen udenom. Strengen mister ét panels spænding plus ca. 0,7 V: 21 · 27,4 − 0,7 = 574,7 V. Strømmen er uændret, så effekten falder fra 17,6 til 16,8 kW.
</details>

<details markdown="1"><summary>Hvordan virker en LED?</summary>

I lederetning falder elektroner fra lederbåndet ned i huller i valensbåndet. Energien, som svarer til båndgabet, sendes ud som en foton. Båndgabet bestemmer bølgelængden: λ = h · c / E.
</details>

## 5 · Faldgruber

- Pyranometerets mV sat direkte ind som W/m² uden at dele med K.
- Arealet glemt, så η bliver over 100 %.
- STC (celle 25 °C) blandet sammen med NOCT (omgivelser 20 °C).
- α_Pmpp brugt på forskellen i procentpoint i stedet for på det relative fald.
- Friløbsdioden tegnet i lederetning, så den kortslutter forsyningen.
- E = h·c/λ angivet i eV uden at dele med 1,602·10⁻¹⁹ (trykfejl på PP12).

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

Silicium dopes med bor til P-lag (huller) og fosfor til N-lag (frie elektroner). Ved overgangen dannes en rumladningszone med et indbygget felt. En diode leder over ca. 0,7 V i lederetning. En friløbsdiode sidder i spærreretning over en relæspole og giver strømmen en vej ved afbrydelse, så der ikke kommer en spændingsspids. I en LED bliver energien til lys, i en fotodiode og solcelle bliver lys til strøm. Solcellen er en strømkilde I_sc parallelt med en diode og R_p, og med R_s i serie. Databladet gælder ved STC: 1.000 W/m², 25 °C celle, AM 1,5. Indstrålingen måles med pyranometer: asr = U/K. Virkningsgraden er η = U_mpp·I_mpp / (asr·A). Varme sænker spændingen og effekten ca. 0,4 % pr. grad. Paneler i serie lægger spændinger sammen, og bypass-dioder hjælper ved skygge.
</details>
</div>


## Emne: Vekselspænding, strøm og effekt (enfaset)
Side: noter/el1/vekselspaending.html
Hvordan vekselspænding laves, middel-, effektiv- og spidsværdi, formfaktor, S, P og Q, effektfaktor og watt- og wattløs strøm.

### Noter

> **Kilder**
> PP13 Vekselspænding, strøm og effekter (enfaset) · Obligatorisk opgavesæt 2, opgave 8 og 9

Vekselspænding er grundlaget for alt det andet i faget. Her ser du, hvor sinussen kommer fra, hvad de forskellige værdier betyder, og hvordan effekten deles i en aktiv og en reaktiv del.

## Fremstilling af vekselspænding

En ledersløjfe drejer i et magnetfelt. Når lederne bevæger sig vinkelret på feltlinjerne, skærer de flest linjer, og spændingen er størst. Når de bevæger sig langs linjerne, er spændingen nul. Projicerer du et punkt på en roterende cirkel ind på en tidsakse, får du en sinus.

```
E_max = B · l · v           [V]   (én leder, vinkelret på feltet)
e = E_max · sin(ω · t)      ω = 2π · f
T = 1 / f                   50 Hz → T = 20 ms
```

> **Bemærk om slides (PP13, slide 2)**
> E_max = B · l · v gælder for én leder. En sløjfe har to sider, der begge skærer feltet, så for en sløjfe med N vindinger er E_max = 2 · N · B · l · v.

## Middel-, effektiv- og spidsværdi

```
U_max = √2 · U_eff                 230 V → 325 V
U_eff = U_max / √2 ≈ 0,707 · U_max
U_mid = (2/π) · U_max ≈ 0,637 · U_max   (middelværdi over en halv periode)
ξ = U_eff / U_mid ≈ 1,11              formfaktor
k = U_max / U_eff = √2 ≈ 1,414        spidsfaktor (crest)
```

| Værdi | Betyder | Bruges til |
|---|---|---|
| Spidsværdi (peak) | Den højeste værdi | Isolation, overslag, spærrespænding for dioder |
| Effektivværdi (RMS) | Den DC-spænding, der giver samme varme i en modstand | Alt hvad der står på typeskilte og måles med et multimeter |
| Middelværdi | Gennemsnit over en halv periode | Ensretning, billige instrumenter |

Formfaktoren 1,11 gælder kun for en ren sinus. Et billigt instrument måler middelværdien og ganger med 1,11. Er kurven forvrænget, viser det forkert. Et **true RMS**-instrument måler den rigtige effektivværdi.

## Effekt i en vekselstrømskreds

Når strømmen er forskudt φ efter spændingen, kan den deles i to komposanter:

```
I_W  = I · cos φ      [A]   wattstrøm (aktiv), i fase med U
I_WL = I · sin φ      [A]   wattløs strøm (reaktiv), 90° på U

P = U · I · cos φ     [W]     aktiv effekt: bliver til varme og arbejde
Q = U · I · sin φ     [var]   reaktiv effekt: pendler frem og tilbage
S = U · I             [VA]    tilsyneladende effekt: det kablet skal dimensioneres efter
S = √(P² + Q²)        λ = cos φ = P / S
S̄ = Ū · Ī*            (kompleks, Ī* er den konjugerede strøm)
```

Effekttrekanten har P vandret, Q lodret og S som hypotenuse. Vinklen mellem P og S er φ.

**Hvorfor Q betyder noget:** reaktiv effekt laver ikke arbejde, men strømmen skal stadig løbe i kablerne og give tab. Derfor fasekompenserer man (se [kondensatoren](kondensator.html)).

<details markdown="1"><summary>Forudsig først: 230 V og 10 A med φ = 37°. Hvor stor er P og Q?</summary>

cos 37° = 0,80 og sin 37° = 0,60. P = 230 · 10 · 0,80 = 1.837 W. Q = 230 · 10 · 0,60 = 1.384 var. S = 2.300 VA. Træk φ til 0 i modellen og se, at effektkurven aldrig går negativ.
</details>

<div class="m" data-m="sinus"></div>

I modellen er p = u · i. Middelværdien af p er P. Når φ ≠ 0, er p negativ en del af tiden: energien går tilbage til nettet. Det er den reaktive del.

### Gennemregnet eksempel (opgavesæt 2, opgave 9: spole med jernkerne)

230 V, 50 Hz, I = 1,25 A, P = 250 W, kobberresistans 130 Ω.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| S | 230 · 1,25 | 287,5 VA |
| cos φ | 250 / 287,5 | 0,870 (φ = 29,6°) |
| Q | 287,5 · sin 29,6° | 142 var |
| I_W | 1,25 · 0,870 | 1,09 A |
| I_WL | 1,25 · sin 29,6° | 0,62 A |
| Kobbertab | 130 · 1,25² | 203,1 W |
| Jerntab | 250 − 203,1 | 46,9 W |

Wattstrømmen dækker både kobber- og jerntab. Den wattløse strøm er magnetiseringsstrømmen.
</details>

### Gennemregnet eksempel (opgavesæt 2, opgave 8: tre-voltmeter-metoden)

R1 = 200 Ω i serie med en ukendt spole Z. V1 (over R1) = 55 V, V2 (over Z) = 75 V, V3 (over det hele) = 125 V.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| I | 55 / 200 | 0,275 A |
| Z | 75 / 0,275 | 272,7 Ω |
| cos φ_Z (cosinusrelationen) | (125² − 55² − 75²) / (2 · 55 · 75) | 0,845 |
| R | 272,7 · 0,845 | 230,6 Ω |
| X_L | 272,7 · sin φ_Z | 145,6 Ω |
| L | 145,6 / (2π · 50) | 0,464 H |
| Spole: S, P, Q | 75 · 0,275 · (1; 0,845; 0,534) | 20,6 VA, 17,4 W, 11,0 var |
| Kreds: P | 17,4 + 55 · 0,275 | 32,6 W |
| Kreds: Q og S | 11,0 og 125 · 0,275 | 11,0 var og 34,4 VA |

Metoden virker, fordi spændingerne danner en trekant: U_R1 og U_Z lægges vektorielt sammen til U.
</details>

<div class="genkald" markdown="1">
### Test dig selv

1. Hvad er spidsværdien af 230 V?
2. Hvad betyder effektivværdi?
3. Hvad er forskellen på P, Q og S?
4. Hvad er wattstrøm og wattløs strøm?

<details markdown="1"><summary>Svar</summary>

1. 230 · √2 = 325 V.
2. Den DC-spænding, der giver samme varmeudvikling i en modstand.
3. P er den aktive effekt, der laver arbejde [W]. Q er den reaktive effekt, der pendler [var]. S = U · I er den samlede, som kablet belastes med [VA].
4. Wattstrømmen I · cos φ er i fase med spændingen og giver P. Den wattløse strøm I · sin φ er 90° forskudt og giver Q.
</details>
</div>

### Formler

### Sinus
```
e = E_max · sin(ωt)     ω = 2πf     T = 1/f
E_max = B · l · v  (én leder)
```

### Værdier
```
U_max = √2 · U_eff
U_mid = (2/π) · U_max = 0,637 · U_max
ξ = U_eff / U_mid = 1,11      k = U_max / U_eff = 1,414
```

### Effekt
```
P = U · I · cos φ     [W]
Q = U · I · sin φ     [var]
S = U · I = √(P² + Q²)   [VA]
λ = cos φ = P / S
I_W = I · cos φ       I_WL = I · sin φ
S̄ = Ū · Ī*
```


## Emne: Alt du skal bruge til eksamen: Vekselspænding og effekt
Side: noter/el1/vekselspaending-eksamen.html
De vigtigste formler, det du skal kunne forklare og tegne, de spørgsmål du kan forvente, og et huskekort.

### Noter

> **Eksamensopgaven til temaet**
> "En opgave kunne være at opstille beregning af aktiv effekt."

Hvis du kun når én ting: kunne tegne effekttrekanten og strømmens deling i I_W og I_WL, og opstille P = U · I · cos φ, også når cos φ først skal findes fra R og Z eller fra en måling.

## 1 · De vigtigste formler

| # | Formel | Hvornår |
|---|---|---|
| 1 | U_max = √2 · U_eff | Spidsværdi |
| 2 | U_mid = 0,637 · U_max | Middelværdi |
| 3 | ξ = U_eff / U_mid = 1,11 | Formfaktor |
| 4 | P = U · I · cos φ | Aktiv effekt |
| 5 | P = R · I² | Aktiv effekt, når R er kendt |
| 6 | Q = U · I · sin φ | Reaktiv effekt |
| 7 | S = U · I = √(P² + Q²) | Tilsyneladende effekt |
| 8 | I_W = I cos φ, I_WL = I sin φ | Watt- og wattløs strøm |
| 9 | cos φ = R / Z = P / S | Effektfaktor |

## 2 · Det du skal kunne forklare

### Hvordan vekselspænding laves

**Pointe:** en ledersløjfe drejer i et magnetfelt. Spændingen er størst, når lederne skærer feltlinjerne vinkelret, og nul, når de bevæger sig langs dem. Det giver e = E_max · sin(ωt).

### Effektivværdi

**Pointe:** effektivværdien er den DC-spænding, der giver samme varme i en modstand. 230 V AC varmer lige så meget som 230 V DC, selv om spidsen er 325 V.

### Aktiv effekt på tre måder

1. **Fra spænding, strøm og vinkel:** P = U · I · cos φ.
2. **Fra modstanden:** P = R · I². Kun resistanser bruger aktiv effekt. Spoler og kondensatorer bruger ingen.
3. **Fra wattstrømmen:** P = U · I_W.

**Tal du kan nævne:** spolen i opgavesæt 2, opgave 9: P = 230 · 1,25 · 0,870 = 250 W. Heraf er 203 W kobbertab (R · I²) og 47 W jerntab.

### Hvorfor reaktiv effekt er et problem

**Pointe:** Q laver ikke arbejde, men strømmen skal løbe i kablerne. Større strøm giver større tab og kræver større kabler og transformere. Derfor fasekompenserer man.

## 3 · Det du skal kunne tegne

1. Sinuskurven med U_max, U_eff og U_mid og en periode T.
2. Den roterende vektor og projektionen til sinus.
3. Strømvektoren delt i I_W (langs U) og I_WL (vinkelret på U).
4. Effekttrekanten: P vandret, Q lodret, S som hypotenuse, φ mellem P og S.
5. Impedanstrekanten (R, X, Z) ved siden af. Den har samme form som effekttrekanten.

## 4 · Spørgsmål du kan forvente

<details markdown="1"><summary>Opstil beregningen af den aktive effekt for en serieforbindelse af R = 30 Ω og X_L = 40 Ω på 230 V.</summary>

Z = √(30² + 40²) = 50 Ω. I = 230 / 50 = 4,6 A. cos φ = 30 / 50 = 0,6. P = 230 · 4,6 · 0,6 = 634,8 W. Kontrol: P = R · I² = 30 · 4,6² = 634,8 W. Q = 40 · 4,6² = 846,4 var, S = 1.058 VA.
</details>

<details markdown="1"><summary>Hvad er forskellen på P, Q og S?</summary>

P [W] er den effekt, der bliver til varme og arbejde. Q [var] er den effekt, der pendler mellem nettet og spolers og kondensatorers felter. S [VA] = U · I er det, nettet og kablerne skal levere strøm til. S² = P² + Q².
</details>

<details markdown="1"><summary>Hvorfor er formfaktoren vigtig ved måling?</summary>

Billige instrumenter måler middelværdien og ganger med 1,11. Det passer kun for ren sinus. Ved forvrængede kurver fra fx frekvensomformere skal du bruge et true RMS-instrument.
</details>

<details markdown="1"><summary>Hvordan måler du cos φ, hvis du kun har et voltmeter, et amperemeter og et wattmeter?</summary>

Mål U, I og P. S = U · I. cos φ = P / S. Q = √(S² − P²).
</details>

<details markdown="1"><summary>Hvad er wattstrøm og wattløs strøm, og hvad bruges de til?</summary>

Wattstrømmen I · cos φ ligger i fase med spændingen og giver den aktive effekt. Den wattløse strøm I · sin φ ligger 90° forskudt og giver den reaktive effekt. Ved fasekompensering ophæver kondensatorens strøm den induktive wattløse strøm, mens wattstrømmen er uændret.
</details>

## 5 · Faldgruber

- Spidsværdien brugt i P = U · I · cos φ. Brug altid effektivværdier.
- P = U · I uden cos φ, når kredsen har reaktans.
- R · I² regnet med hele Z i stedet for R.
- φ i grader sat ind i en lommeregner, der står i radianer.
- E_max = B · l · v brugt for en hel sløjfe. To sider og N vindinger giver 2·N·B·l·v.

<div class="genkald" markdown="1">
### Huskekort: emnet på ét minut

<details markdown="1"><summary>Vis huskekortet</summary>

En ledersløjfe, der drejer i et magnetfelt, giver en sinusspænding e = E_max·sin(ωt). Ved 50 Hz er perioden 20 ms. Effektivværdien er den DC-værdi, der giver samme varme, og spidsværdien er √2 gange større: 230 V har spids 325 V. Middelværdien er 0,637 af spidsen, og formfaktoren er 1,11 for ren sinus. Er strømmen forskudt φ efter spændingen, deles den i en wattstrøm I·cos φ og en wattløs strøm I·sin φ. Den aktive effekt er P = U·I·cos φ = R·I², den reaktive Q = U·I·sin φ, og den tilsyneladende S = U·I. De danner effekttrekanten, og cos φ = P/S er effektfaktoren.
</details>
</div>


## Emne: Samlet formelsamling
Side: noter/el1/formelsamling.html
Alle formler fra Elektroteknik 1 samlet på ét sted og ordnet efter de 13 eksamenstemaer. God til repetition og til opslag, når du regner opgaver.

### Formler

> **Husk**
> Formelsamlingen er til opslag. Tjek selv i studieordningen, hvilke hjælpemidler der er tilladt til eksamen. Det står ikke i materialet.

## 1 · DC-kredse

| Formel | Bemærkning |
|---|---|
| U = R · I | Ohms lov |
| ΣI_ind = ΣI_ud | Kirchhoffs strømlov |
| ΣE = Σ(R · I) | Kirchhoffs spændingslov, rundt i en maske |
| R = R1 + R2 + … | Serie |
| 1/R = 1/R1 + 1/R2 + … | Parallel. To: R1R2/(R1 + R2) |
| U_x = U · R_x / R_total | Spændingsdeler |
| I_x = I · R_andre / (R1 + R2) | Strømdeler, to grene |
| U_th = tomgangsspænding, R_th = indre modstand set fra a-b | Thevenin |
| I = U_th / (R_th + R_b) | Thevenin belastet |
| U_kl = E − I · R_i | Kilde med indre modstand |

## 2 · AC-kredse

| Formel | Bemærkning |
|---|---|
| X_L = 2πfL | Induktiv reaktans |
| X_C = 1 / (2πfC) | Kapacitiv reaktans |
| Z = √(R² + (X_L − X_C)²) | Serie |
| cos φ = R / Z | Serie |
| 1/Z = √((1/R)² + (1/X_L − 1/X_C)²) | Parallel |
| cos φ = Z / R | Parallel |
| f₀ = 1 / (2π√(LC)) | Resonans |
| Z̄ = R + jX = Z∠φ | Kompleks |

## 3 · Kondensatoren

| Formel | Bemærkning |
|---|---|
| C = Q / U | [F] |
| C = ε₀ · ε_r · A / d | Pladekondensator, ε₀ = 8,85·10⁻¹² F/m |
| E = U / d | Feltstyrke [V/m] |
| F = Q1 · Q2 / (4π · ε₀ · ε_r · r²) | Coulombs lov |
| W = ½ · C · U² | Energi |
| C = C1 + C2 | Parallel |
| 1/C = 1/C1 + 1/C2 | Serie |
| τ = R · C | Op- og afladning, 63 % efter 1τ |
| u_C = U(1 − e^(−t/τ)) | Opladning |
| Q_C = P(tan φ1 − tan φ2) | Fasekompensering |
| C = Q_C / (ω · U²) | Enfaset |
| C_Δ = Q_C / (3 · ω · U_n²), C_Y = Q_C / (3 · ω · U_f²) | 3-faset, C_Y = 3 · C_Δ |

## 4 · Magnetisme

| Formel | Bemærkning |
|---|---|
| Φ = B · A | Flux [Wb] |
| H = N · I / l | Feltstyrke [A/m] |
| B = μ₀ · μ_r · H | μ₀ = 4π·10⁻⁷ H/m |
| F_m = N · I = Φ · R_m | Magnetomotorisk kraft |
| R_m = l / (μ₀ · μ_r · A) | Reluktans |
| N · I = H_Fe · l_Fe + H_luft · l_luft | Kreds med luftgab |
| H_luft = B / μ₀ | Luftgab |

## 5 · Blandede forbindelser

| Formel | Bemærkning |
|---|---|
| Z̄ = Z̄1 + Z̄2 | Serie, kompleks |
| Z̄ = Z̄1 · Z̄2 / (Z̄1 + Z̄2) | Parallel, kompleks |
| Ī = Ū / Z̄ | Ohms lov på kompleks form |
| a + jb = r∠θ, r = √(a² + b²), θ = arctan(b/a) | Omregning |

## 6 · 3-faset symmetrisk

| Formel | Bemærkning |
|---|---|
| U_L = √3 · U_f, I_L = I_f | Stjerne |
| U_L = U_f, I_L = √3 · I_f | Trekant |
| P = √3 · U_L · I_L · cos φ | Altid netværdier |
| Q = √3 · U_L · I_L · sin φ | |
| S = √3 · U_L · I_L | |
| P = W1 + W2 | Aron |

## 7 · Y-Δ og stjerne uden nul

| Formel | Bemærkning |
|---|---|
| Z_Y = Z_Δ / 3 | Symmetrisk |
| R_a = R_ab · R_ca / (R_ab + R_bc + R_ca) | Δ → Y |
| R_ab = (R_a R_b + R_b R_c + R_c R_a) / R_c | Y → Δ |
| U_0 = (Ū1 Ȳ1 + Ū2 Ȳ2 + Ū3 Ȳ3) / (Ȳ1 + Ȳ2 + Ȳ3) | Stjernepunktets forskydning |
| Ū_fase = Ū_net,fase − Ū_0 | Spænding over hver last |

## 8 · Usymmetrisk med nul

| Formel | Bemærkning |
|---|---|
| Ī_N = Ī1 + Ī2 + Ī3 | Kirchhoff i stjernepunktet |
| 230∠0°, 230∠−120°, 230∠120° | Fasespændinger L1, L2, L3 |
| Ī = Ū / Z̄ | Hver fase for sig |

## 9 · Håndregler og induktion

| Formel | Bemærkning |
|---|---|
| F = B · I · l | Kraft på leder |
| E = B · l · v | Induceret spænding |
| e = −N · dΦ/dt | Induktionsloven, minus = Lenz |
| e = −L · di/dt | Selvinduktion |
| L = μ · A · N² / l | Spolens induktans |
| τ = L / R, W = ½ · L · I² | Ind- og udkobling |

## 10 · DC-motoren

| Formel | Bemærkning |
|---|---|
| E = U − I_a(R_a + R_v) − ΔU_b | Shunt |
| E = U − I_a(R_a + R_v + R_s) − ΔU_b | Serie |
| I = I_a + U / R_sh | Shunt |
| E = k_E · Φ · n | Modspænding |
| M = k_M · Φ · I_a | Moment |
| E · I_a = M · ω | Indre effekt |
| R_start = (U − ΔU_b) / I_start − R_a | Igangsætter |

## 11 · Ledere, effekt og energi

| Formel | Bemærkning |
|---|---|
| R = ρ · l / S | ρ_Cu = 0,0175 Ω·mm²/m |
| R₂ = R₁ · (1 + α(T₂ − T₁)) | α_Cu = 0,004 /°C |
| J = I / S | Strømtæthed |
| P = R · I² = U · I | Effekt |
| W = P · t | 1 kWh = 3,6 MJ |
| M = F · r, ω = 2πn, P = M · ω | Mekanik |
| η = P2 / P1 | Virkningsgrad |
| Q = I · t, R_i = (E − U_kl) / I | Akkumulator |

## 12 · Halvledere og solceller

| Formel | Bemærkning |
|---|---|
| E = h · c / λ | Fotonenergi [J], 1 eV = 1,602·10⁻¹⁹ J |
| asr = U_målt / K | Pyranometer |
| AM = 1 / cos θ | Luftmasse |
| R_opt ≈ U_oc / I_sc | Groft |
| η = U_mpp · I_mpp / (asr · A) | Virkningsgrad |
| STC: 1.000 W/m², celle 25 °C, AM 1,5 | Datablad |
| NOCT: 800 W/m², omgivelser 20 °C, 1 m/s | |

## 13 · Vekselspænding og effekt

| Formel | Bemærkning |
|---|---|
| U_max = √2 · U_eff | Spidsværdi |
| U_mid = (2/π) · U_max | Middelværdi |
| ξ = U_eff / U_mid = 1,11 | Formfaktor |
| T = 1/f, ω = 2πf | |
| P = U · I · cos φ, Q = U · I · sin φ, S = U · I | Enfaset |
| I_W = I cos φ, I_WL = I sin φ | Watt- og wattløs strøm |
| S̄ = Ū · Ī* | Kompleks effekt |


## Emne: Eksamen 2026
Side: noter/el1/eksamen2026.html
De 13 eksamenstemaer med eksempelopgaven og alle punkterne fra temalisten som spørgsmål. Læs spørgsmålet, svar selv højt, og tryk så for at se svaret.

### Kort

## 1 · DC-kredse

### 1.1 Forklar beregningen af et givent DC-kredsløb med batteri

Fremgangsmåden, vist med opgavesæt 1, opgave 3 (U = 45 V, R1–R5 = 1–5 Ω):

1. **Tegn kredsen** og sæt strømretninger og spændingspile på. Batteriet er en EMK E med en indre modstand R_i i serie.
2. **Vælg metode:** serie/parallel-reduktion, hvis kredsen kan reduceres. Ellers Kirchhoff (masker og knuder), superposition eller Thevenin.
3. **Thevenin:** fjern belastningen. U_Th = tomgangsspændingen mellem a og b (her 29,0 V). R_Th = modstanden set fra a-b med kilderne kortsluttet (her 6,42 Ω).
4. **Belast:** I = U_Th / (R_Th + R_b). Med 5 Ω: U_ab = 29,0 · 5 / 11,42 = 12,7 V.
5. **Kontrollér** med Kirchhoffs spændingslov eller et potentialdiagram: rundt i en maske skal summen være nul.

### 1.2 Resistanser i serie eller parallel

Serie: R = R1 + R2 + …, samme strøm, spændingerne deles. Parallel: 1/R = 1/R1 + 1/R2 + …, samme spænding, strømmene deles. To i parallel: R1 · R2 / (R1 + R2). Den samlede parallelmodstand er altid mindre end den mindste.

### 1.3 Kirchhoffs love

**Strømloven:** summen af strømme ind i en knude er lig summen ud (ladning hober sig ikke op). **Spændingsloven:** rundt i en lukket maske er ΣE = Σ(R · I) (du kommer tilbage til samme potential). Med n knuder og m grene: n − 1 knudeligninger og m − (n − 1) maskeligninger.

### 1.4 Spændings- og strømdeling

Spændingsdeler (serie): U_x = U · R_x / R_total. Strømdeler (to grene i parallel): I_1 = I · R_2 / (R_1 + R_2). Strømmen vælger mest den lette vej.

### 1.5 Superposition

Med flere kilder regner du én kilde ad gangen, mens de andre er kortsluttet (men deres indre modstand bliver). Til sidst lægges delstrømmene sammen med fortegn. Opgavesæt 1, opgave 5: I_RB = 0,071 + 1,997 = 2,07 A. I_E1 bliver negativ (−0,55 A), så E1 bliver opladet.

### 1.6 Thevenin

Enhver lineær kreds set fra to klemmer kan erstattes af én spændingskilde U_Th i serie med R_Th. U_Th måles i tomgang. R_Th findes med kilderne kortsluttet, eller som U_Th / I_kortslutning. Fordel: du kan hurtigt regne mange forskellige belastninger.

### 1.7 Potentialdiagram

Vælg et nulpunkt og gå rundt i kredsen. En kilde giver et spring op (fra − til +), en modstand et fald på R · I i strømmens retning. Ender du samme sted, som du startede, er regningen rigtig.

### 1.8 Batterier og elementer

Et element er en galvanisk celle: to forskellige metaller i en elektrolyt giver en EMK. Batteri = flere celler. Serie: spændingerne lægges sammen. Parallel: kapaciteten og strømmen lægges sammen (cellerne skal have samme spænding). Klemspænding U_kl = E − I · R_i.

> **Usikker**
> Slides kalder den positive pol anoden. Ved afladning er den positive pol katoden (reduktion), ved opladning anoden. Det afhænger af, hvilken konvention læreren bruger. Spørg, hvis det kommer op.

## 2 · AC-kredse

### 2.1 Tegn og forklar ækvivalentskemaet for en serie- eller parallelkreds

**Serie** (opgavesæt 2, opgave 4: R = 35 Ω, spole 50 Ω og 0,2 H, C = 25,85 µF, 230 V 50 Hz):

1. Ækvivalentskemaet: spolen er en ideel L i serie med sin modstand. Alle R lægges sammen: R = 85 Ω. X_L = 62,8 Ω, X_C = 123,2 Ω.
2. Z = 85 − j60,3 = 104,2 Ω ∠ −35,4°. I = 230 / 104,2 = 2,21 A.
3. Kredsen er kapacitiv (under resonans på 70 Hz), så strømmen ligger 35,4° før spændingen.

**Parallel:** samme spænding over alle grene. Regn strømmene I_R = U/R, I_L = U/X_L, I_C = U/X_C og læg dem sammen vektorielt: I = √(I_R² + (I_L − I_C)²).

Et serieskema kan omregnes til et parallelt med samme Z og φ, men så er R og X andre værdier.

### 2.2 Impedanser i serie eller parallel

Serie: Z̄ = Z̄1 + Z̄2 (læg R og X sammen hver for sig). Parallel: Z̄ = Z̄1 · Z̄2 / (Z̄1 + Z̄2) eller via admittanser Ȳ = 1/Z̄. Brug kompleks regning, når grenene både har R og X.

### 2.3 Kirchhoffs love i AC

De gælder også i AC, men med vektorer (komplekse tal). Summen af strømmene i en knude er nul som vektorsum, ikke som talsum. To strømme på 0,79 og 0,56 A kan give 0,87 A.

### 2.4 Thevenin i AC

Samme fremgangsmåde som DC, men U_Th og Z_Th er komplekse.

### 2.5 Strøm-spændingsvektordiagrammer

Serie: læg strømmen vandret (den er fælles). U_R ligger langs I, U_L 90° foran, U_C 90° bagud. U er vektorsummen. Parallel: læg spændingen vandret, og tegn grenstrømmene ud fra den.

## 3 · Kondensatoren

### 3.1 Skitser et strøm-spændingsdiagram ud fra fasekompensering

Lysstofrøret i opgavesæt 2, opgave 6 (230 V, P = 28 W):

1. Tegn U vandret.
2. Tegn I₂ = 0,25 A med φ₂ = 60,9° bagud (cos φ = 28 / (230 · 0,25) = 0,487).
3. Del I₂ i en wattstrøm 0,122 A langs U og en wattløs strøm 0,218 A nedad.
4. Tegn I_C = 0,131 A lodret opad (90° før U).
5. I₁ = I₂ + I_C = 0,15 A. Den aktive strøm er uændret. Kun den wattløse er blevet mindre.
6. C = I_C / (U · ω) = 1,81 µF.

### 3.2 Kondensatoren som komponent

To ledende plader adskilt af en isolator (dielektrikum). Den lagrer ladning og energi i et elektrisk felt. DC: spærrer, når den er ladet. AC: leder, med X_C = 1/(2πfC), og strømmen ligger 90° før spændingen.

### 3.3 Elektrisk felt, elektrisk flux og kapacitans

E = U / d [V/m]. Kapacitans C = Q / U = ε₀ · ε_r · A / d. Med to lag dielektrikum (opgavesæt 1, opgave 2.1) er D den samme i begge lag, så E er størst i laget med lavest ε_r (luften). Luften tager den største del af spændingen og bryder først igennem.

### 3.4 Kondensatorer i serie og parallel (C og X_C)

Parallel: C = C1 + C2 (større areal). Serie: 1/C = 1/C1 + 1/C2 (større afstand). For X_C er det omvendt: i serie lægges X_C sammen.

### 3.5 Op- og afladning

τ = R · C. Opladning: u_C = U(1 − e^(−t/τ)), 63 % efter 1τ, fuld efter 5τ. Strømmen starter på U/R og falder til nul. Afladning: u_C = U · e^(−t/τ).

### 3.6 X_C i kabler og luftledninger

Et kabel er en lang kondensator. Det trækker en ladestrøm I_C = U / X_C, også i tomgang. Kabler har langt større kapacitans end luftledninger (tætte ledere, højere ε_r). Lange kabler kan give spændingsstigning i tomgang.

### 3.7 Fasekompensering

Kondensatorens strøm ligger 180° modsat spolens wattløse strøm og ophæver den. Q_C = P(tan φ₁ − tan φ₂). Gevinst: mindre strøm, mindre tab, mindre kabler. Aktiv effekt uændret.

## 4 · Magnetisme

### 4.1 Forklar beregningen af reluktans og fluxtæthed i en oplyst magnetisk kreds

Eksempel: jernkerne l_Fe = 400 mm, μ_r = 2.000, luftgab 1 mm, A = 4 cm², ønsket B = 1 T.

1. Φ = B · A = 1 · 4·10⁻⁴ = 0,4 mWb.
2. R_m,Fe = l / (μ₀ μ_r A) = 0,4 / (4π·10⁻⁷ · 2.000 · 4·10⁻⁴) = 0,398·10⁶ A/Wb.
3. R_m,luft = 0,001 / (4π·10⁻⁷ · 4·10⁻⁴) = 1,99·10⁶ A/Wb.
4. N · I = Φ(R_Fe + R_luft) = 159 + 796 = 955 A.
5. Pointen: luftgabet på 1 mm kræver fem gange så mange ampervindinger som 400 mm jern.

Omvendt: kendes N · I, regn Φ = N·I / ΣR_m og B = Φ / A.

### 4.2 Magnetisk flux og fluxtæthed

Flux Φ [Wb] er den samlede mængde feltlinjer. Fluxtæthed B = Φ / A [T] er linjer pr. m². H = N · I / l [A/m] er "trykket" og B = μ₀ μ_r H.

### 4.3 Jerntab

**Hysteresetab:** domænerne vendes 2 gange pr. periode. Tabet er arealet af hysteresesløjfen, ∝ f. Mindskes med blødt magnetisk materiale (siliciumjern). **Hvirvelstrømstab:** den skiftende flux inducerer strømme i jernet, ∝ f². Mindskes med tynde, isolerede plader.

### 4.4 Magnetiske kredsløb med og uden luftgab

Den magnetiske kreds regnes som en elektrisk: N·I svarer til E, Φ til I og R_m til R. Delene ligger i serie. Luftgab har μ_r = 1, så selv et lille gab dominerer. Luftgab gør kredsen mere lineær og forhindrer mætning.

### 4.5 AC-spole med jernkerne

Ækvivalentskema: kobbermodstanden R_Cu i serie, og en parallel med R_Fe (jerntab) og X_m (magnetisering). Effekten P = P_Cu + P_Fe. Opgavesæt 2, opgave 9: 250 W, heraf 203 W kobbertab og 47 W jerntab.

## 5 · Parallelforbundne seriekredse og serieforbindelse med parallelkredse

### 5.1 Tegn strøm-spændingsdiagrammet

Opgavesæt 2, opgave 7 (100 V, 50 Hz):

1. Regn hver gren som en serieimpedans: Z̄1 = R1 + jX_L, Z̄2 = R2 − jX_C.
2. Strømmene I1 = 0,79 A (induktiv) og I2 = 0,56 A (kapacitiv).
3. Tegn U vandret. I1 bagud, I2 foran. ΣI = 0,87 A, næsten i fase med U.
4. Tegn grenspændingerne: U_R1 langs I1, U_L 90° foran I1. Tilsvarende for gren 2. Hver gren skal summe til U.
5. U_cd = 98 V er afstanden mellem midtpunkterne i de to grenes spændingstrekanter.

### 5.2 AC-kredse med R, X_L og X_C

Hver gren regnes med Z̄ = R + j(X_L − X_C). Spoler giver +j, kondensatorer −j.

### 5.3 Strøm-spændingsvektordiagrammer

Parallelgrene: fælles spænding, tegn den vandret. Serieforbindelse: fælles strøm, tegn den vandret. I en blandet kreds starter du med det, der er fælles for den del, du tegner.

### 5.4 Beregning af blandet forbindelse

Reducér indefra og ud: parallelgrenene samles til én Z̄_p, som lægges i serie med resten. Find totalstrømmen, og regn baglæns spændinger og grenstrømme.

> **Usikker**
> I besvarelsen af opgave 7 var fortegnet på Z2 forkert. Med rettet fortegn bliver Z = 114,8 Ω ∠ −1,0° og I = 0,871 A. Se emnet om blandede forbindelser.

## 6 · 3-faset symmetrisk belastning

### 6.1 Forklar beregningen af fase- og netlederstrømme for to symmetriske belastninger

Varmelegemer 3 × 23 Ω i Y og en Δ-motor med netstrøm 9,3 A og cos φ = 0,8 på 3 × 400 V:

1. Varmelegemer (Y): I_f = I_L = 230 / 23 = 10 A, i fase med fasespændingen.
2. Motor (Δ): netstrøm 9,3 A. Strømmen i hver vikling: I_f = 9,3 / √3 = 5,37 A.
3. Netstrømmene skal lægges sammen som vektorer: aktiv del 10 + 9,3 · 0,8 = 17,44 A, reaktiv del 9,3 · 0,6 = 5,58 A.
4. I_L = √(17,44² + 5,58²) = 18,3 A, ikke 19,3 A.

### 6.2 Wattmetermetoder (1, 2 og 3 wattmetre)

**1 wattmeter:** kun symmetrisk last. P = 3 · W. **2 wattmetre (Aron):** 3-leder net, vilkårlig last. P = W1 + W2. Ved symmetrisk last også Q = √3(W2 − W1). Under cos φ = 0,5 viser det ene negativt. **3 wattmetre:** 4-leder net, vilkårlig last. P = W1 + W2 + W3.

### 6.3 Strøm-spændingsvektordiagrammer

Tegn de tre fasespændinger 120° fra hinanden og netspændingerne som forskellen mellem dem (30° foran). Hver strøm ligger φ efter sin fasespænding.

### 6.4 Fasekompensering

Q_C = P(tan φ₁ − tan φ₂). Δ: C = Q_C / (3ωU_n²). Y: C = Q_C / (3ωU_f²), tre gange større. Δ giver mindre kondensatorer. Færgen (opgavesæt 3, opgave 7) skulle bruge 1,23 Mvar.

## 7 · Stjerne-trekant transformation og Y-forbundet belastning uden nul

### 7.1 Vis beregningen af stjernepunktets forskydning

R1 = 80, R2 = 125, R3 = 45 Ω i Y uden nul på 3 × 400 V:

1. Δ-omregn: R12 = 427,2, R23 = 240,3, R31 = 153,8 Ω.
2. Strømmene i Δ: I_12 = 400∠30°/427,2 osv.
3. Netstrømmene ved Kirchhoff: I1 = I_12 − I_31 = 3,17 A ∠ −15,2° osv.
4. Spændingerne over hver R: 254 V, 285 V og 168 V. Ikke 230 V.
5. Forskydning: U_X0 = U_1N − U_R1 = 68 V ∠ 102°.

Alternativt direkte: Ū_0 = Σ(Ū_f · Ȳ) / ΣȲ.

### 7.2 Y-D transformation

Δ → Y: R_a = R_ab · R_ca / (R_ab + R_bc + R_ca). Y → Δ: R_ab = (R_a R_b + R_b R_c + R_c R_a) / R_c. Symmetrisk: Z_Y = Z_Δ / 3.

### 7.3 Strøm-spændingsvektordiagrammer

Tegn netspændingstrekanten. Ved symmetri ligger stjernepunktet i midten. Ved usymmetri uden nul flytter det mod den fase med den største impedans. Spændingerne over lasterne er fra hver hjørnespids til det forskudte stjernepunkt.

## 8 · Usymmetrisk belastning af 3-faset net med nul

### 8.1 Benyt Kirchhoffs strømlov på beregnede og oplyste fasestrømme

1. Skriv hver strøm som vektor med vinkel ud fra sin spænding: fase L1 230∠0°, L2 230∠−120°, L3 230∠120°. En 2-faset last på L1–L2 har spænding 400∠30°.
2. Træk φ fra spændingens vinkel for induktive laster.
3. Strømmen i hver faseleder er summen af strømmene til de laster, der hænger på den (med fortegn for 2-fasede laster).
4. Nulstrøm: Ī_N = Ī1 + Ī2 + Ī3 (komplekst).
5. Opgavesæt 3, opgave 5: 12,2 / 7,2 / 10,9 A og I_N = 5,0 A.

### 8.2 1-, 2- og 3-fasede belastninger

1-faset: mellem fase og nul, 230 V. 2-faset: mellem to faser, 400 V, ingen nulstrøm. 3-faset symmetrisk: ingen nulstrøm. Placér 1-fasede laster, så de fordeles jævnt.

### 8.3 Strøm-spændingsdiagrammer og knudepunktsligninger

I stjernepunktet: Ī_N = Ī1 + Ī2 + Ī3. For en 2-faset last på L1–L2 tæller strømmen positivt i L1 og negativt i L2. Tegn alle strømme fra origo og læg dem sammen hoved til hale.

> **Usikker**
> PP7 skriver I2 = I23 + (−I21). Det skal være −I12. Se emnet om stjerne uden nul.

## 9 · Magnetisk felt og håndregler

### 9.1 Forklar felt-, strøm- og kraftretninger med håndregler i et givent eksempel

1. Hovedfeltet går fra N til S.
2. Lederens felt: proptrækkerreglen. ⊗ (ind) giver felt med uret.
3. Hvor felterne peger samme vej, bliver feltet stærkt. Lederen skubbes mod den svage side.
4. Kontrollér med motorreglen: venstre hånd, feltet ind i håndfladen, fingrene i strømmens retning, tommelfingeren viser kraften.
5. Størrelse: F = B · I · l.

### 9.2 Spoleregel, generatorregel og motorregel

Spoleregel (højre hånd): fingrene følger strømmen, tommelfingeren viser N. Motorregel (venstre): felt i håndfladen, fingre = strøm, tommel = kraft. Generatorregel (højre): felt i håndfladen, tommel = bevægelse, fingre = induceret strøm.

### 9.3 Proptrækkerreglen

Skru en proptrækker i strømmens retning. Drejeretningen er feltets retning. Strøm ind i papiret: felt med uret.

### 9.4 Lenz' lov

Den inducerede strøm modarbejder den ændring, der skabte den. Derfor minus i e = −N·dΦ/dt, og derfor skal en generator drives hårdere, når den belastes.

### 9.5 Induktion

Ændres fluxen gennem en spole, induceres e = −N · dΦ/dt. En leder, der bevæges i et felt: E = B · l · v.

### 9.6 Selvinduktion

En spole modarbejder ændringer i sin egen strøm: e = −L · di/dt. L = μ · A · N² / l. Energien i feltet er ½LI².

### 9.7 Ind- og udkobling af spoler

τ = L / R. Indkobling: i stiger til 63 % efter 1τ. Udkobling uden diode: di/dt bliver enorm og giver gnister. Med friløbsdiode dør strømmen ud med τ.

## 10 · DC-motoren

### 10.1 Opstil DC-motorens spændingsligning med oplyst data

Shuntmotor fra opgavesæt 1, opgave 6: U = 220 V, I = 2,0 A, R_sh = 1.200 Ω, R_av = 24 Ω, ΔU_b = 2 V.

1. Tegn ækvivalentdiagrammet: R_sh parallelt med ankergrenen (R_av, E, børster).
2. I_sh = 220 / 1.200 = 0,183 A. I_a = 2,0 − 0,183 = 1,82 A.
3. E = U − I_a · R_av − ΔU_b = 220 − 1,82 · 24 − 2 = 174 V.
4. Serie: E = U − I_a(R_a + R_v + R_s) − ΔU_b.

### 10.2 Opbygning

Stator med hovedpoler (feltvikling eller permanente magneter) og vendepoler. Rotor (anker) med vikling i noter, kommutator og børster.

### 10.3 Kommutering og ankerreaktion

Kommutatoren vender strømmen i lederne, når de passerer den neutrale zone, så momentet altid går samme vej. Ankerstrømmen laver et tværfelt, der forskyder den neutrale zone (ankerreaktion), og det giver gnister. Vendepolerne ophæver tværfeltet.

### 10.4 Serie-, shunt- og permanentmagnetmotor

Serie: stort startmoment, løber løbsk ubelastet. Shunt: næsten konstant hastighed, løber løbsk ved feltafbrydelse. Permanentmagnet: konstant felt uden feltvikling, små motorer, ligner shunt.

### 10.5 Tab, virkningsgrad og EMK

Tab: kobbertab (I²R), børstetab (ΔU_b · I_a), jerntab og mekaniske tab. η = P2 / P1. EMK (modspændingen) E = k_E · Φ · n begrænser strømmen under drift.

> **Usikker**
> PP10 nævner ikke jerntabet i tabslisten. Det er med i alle lærebøger og i opgavesæt 2, opgave 1.

## 11 · Ledere, strømvarmetab, effekt, arbejde og energi

### 11.1 Beregn afsat effekt og energi i en leder ud fra oplyst data

Svejsekablet fra opgavesæt 1, opgave 4 (Cu, 10 mm², 8,75 mΩ ved 20 °C, 50 A, 240 min):

1. l = R · S / ρ = 8,75·10⁻³ · 10 / 0,0175 = 5,0 m.
2. P = R · I² = 0,00875 · 2.500 = 21,9 W ved start.
3. Ved 11,2 mΩ: P = 28 W, og T = 20 + (11,2/8,75 − 1) / 0,004 = 90 °C.
4. Energi over 4 timer: mellem 21,9 · 4 = 88 Wh og 28 · 4 = 112 Wh, altså ca. 0,1 kWh (0,36 MJ).

> **Usikker**
> Opgaven spørger ikke efter energien. Den sidste linje er et overslag, fordi modstanden stiger undervejs.

### 11.2 Lederens resistans (resistivitet, ledertemperatur, strømtæthed)

R = ρ · l / S. R₂ = R₁(1 + α(T₂ − T₁)), α_Cu = 0,004 /°C. J = I / S [A/mm²].

### 11.3 Strømvarmetab

P = R · I² [W]. Dobbelt strøm giver fire gange så meget varme. (PP11 skriver fejlagtigt P = R · I² · N.)

### 11.4 Moment og vinkelhastighed

M = F · r [Nm]. ω = 2π · n [rad/s] med n i omdr./s. P = M · ω.

### 11.5 Effekt, arbejde, energi og virkningsgrad

W = F · s [J]. P = W / t. W = P · t, 1 kWh = 3,6 MJ. η = P2 / P1. Komfuret: 8,8 kW i 2 timer = 17,6 kWh = 63,4 MJ = 40,48 kr.

### 11.6 Elektromotorisk kraft og ladningsmængder

E = W / Q [V = J/C]: den energi, kilden giver hver coulomb. Q = I · t [C = As]. 1 Ah = 3.600 C.

### 11.7 Akkumulator: kapacitet, virkningsgrad, indre modstand og klemspænding

Kapacitet i Ah (ladning). Virkningsgrad: afgivet Ah/tilført Ah (85–90 % for bly) eller Wh (70–80 %). U_kl = E − I · R_i. R_i = (E − U_kl) / I, stiger med alder og kulde.

## 12 · Halvledere, dioder, lysdioder og solceller

### 12.1 Opstil beregningen af virkningsgrad ud fra oplyste data

Opgavesæt 3, opgave 8: pyranometer 125,8 mV, K = 148 mV/(kW/m²), MPP ved 27,4 V og 7,3 A, P_STC = 260 W, η_STC = 15,98 %.

1. Areal: A = 260 / (1.000 · 0,1598) = 1,627 m².
2. Indstråling: asr = 125,8 / 148 = 0,85 kW/m².
3. Indstrålet effekt: 850 · 1,627 = 1.383 W.
4. P_m = 27,4 · 7,3 = 200 W.
5. η = 200 / 1.383 = 14,46 %.

### 12.2 Forklar formålet med en friløbsdiode i forhold til et DC-relæ

Dioden sidder i spærreretning over relæspolen. Når strømmen afbrydes, vil spolen holde den i gang, og e = −L · di/dt giver en spændingsspids på hundredvis af volt. Dioden leder i det øjeblik, strømmen løber rundt gennem spole og diode og dør ud med τ = L/R. Spændingen bliver kun ca. 0,7 V, så kontakt eller transistor ikke ødelægges. Ulempe: relæet slipper langsommere.

### 12.3 PN-overgang og det elektriske felt

P-lag dopet med bor (huller), N-lag med fosfor (frie elektroner). Ved overgangen fylder elektroner huller, og der efterlades faste ioner: rumladningszonen. Ionerne laver et indbygget felt, der stopper yderligere vandring.

### 12.4 Dioden, LED og fotodiode

Diode: leder over ca. 0,7 V i lederetning, spærrer i spærreretning. LED: rekombination sender en foton ud, λ = h·c/E. Fotodiode: lys laver elektron-hul-par, feltet skiller dem, strømmen følger lyset.

### 12.5 Solcellens ækvivalentmodel

Strømkilde I_sc (∝ lys) parallelt med en diode D og en lækmodstand R_p, og en seriemodstand R_s ud til belastningen. Ideelt: R_p uendelig, R_s nul.

### 12.6 Solindstråling, pyranometer, Air Mass, STC og NOCT

asr = U_målt / K. AM = 1/cos θ. STC: 1.000 W/m², celle 25 °C, AM 1,5. NOCT: 800 W/m², omgivelser 20 °C, vind 1 m/s.

### 12.7 IV-kurve, R-optimal og P_m

IV-kurven går fra I_sc (U = 0) til U_oc (I = 0). P_m ligger i knækket (MPP). R_optimal ≈ U_oc / I_sc er et groft bud til valg af skydemodstand. Varme sænker U og P, lys hæver I.

> **Usikker**
> I afleveringen blev celletemperaturen 28,6 °C. Med α_Pmpp som relativt fald (−0,42 %/°C) bliver den ca. 47,6 °C. Se emnet om halvledere.

## 13 · Vekselspænding, strøm og effekter (enfaset)

### 13.1 Opstil beregningen af aktiv effekt

Tre veje, vist med en spole med jernkerne (230 V, 1,25 A, R_Cu = 130 Ω, opgavesæt 2, opgave 9):

1. **Med cos φ:** P = U · I · cos φ. Måles P = 250 W, er cos φ = 250 / 287,5 = 0,87.
2. **Med R:** P = R · I² for alle resistive dele. Her 130 · 1,25² = 203 W kobbertab plus 47 W jerntab.
3. **Med wattstrømmen:** P = U · I_W = 230 · 1,09 = 250 W.

For en serie-RL: Z = √(R² + X²), I = U/Z, cos φ = R/Z, P = U · I · cos φ = R · I².

### 13.2 Fremstilling af vekselspænding

En ledersløjfe drejer i et magnetfelt. Når lederne skærer feltet vinkelret, er spændingen størst. e = E_max · sin(ωt), ω = 2πf, T = 1/f = 20 ms ved 50 Hz.

### 13.3 Middelværdi, effektivværdi, peak-værdi og formfaktor

U_max = √2 · U_eff (230 → 325 V). U_mid = 0,637 · U_max (207 V). Formfaktor ξ = U_eff / U_mid = 1,11. Effektivværdien er den DC-spænding, der giver samme varme.

### 13.4 Effekt: S, P, Q, I_W og I_WL

P = U·I·cos φ [W], Q = U·I·sin φ [var], S = U·I [VA], S² = P² + Q². I_W = I·cos φ (i fase med U), I_WL = I·sin φ (90° på U). cos φ = P/S.
