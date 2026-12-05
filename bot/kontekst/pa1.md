# M5 Procesanalyse og automation 1
Martins noter til faget, fra Maskinenoter.dk.

## Emne: Ladder og SPU-metoden
Side: noter/pa1/ladder.html

M5 · Procesanalyse og automation 1 · Emne 3 af 6

Ladder og SPU-metoden

Ladder-instruktionerne i Studio 5000, tommelfingerregler for gode programmer og SPU-metoden fra opgave til færdigt program. Lektion 2–3.

#### 1 · Sådan er et ladder-program bygget

Lektion 2–3 · LD-bogen

Et ladder-program ligner et relæskema, der er drejet 90 grader. Der er to lodrette skinner, og imellem dem vandrette rungs. Betingelserne står til venstre, udgangen til højre. En rung er sand, når der er en sammenhængende vej af sande instruktioner fra venstre skinne til udgangen.

Instruktion | Symbol | Betydning | 

XIC · Examine If Closed | ] [ | Sand når bitten er 1 | 

XIO · Examine If Open | ]/[ | Sand når bitten er 0 | 

OTE · Output Energize | ( ) | Bitten er 1, så længe rungen er sand, og 0 når den er falsk | 

OTL · Output Latch | (L) | Sætter bitten til 1 og lader den blive der | 

OTU · Output Unlatch | (U) | Nulstiller bitten til 0 | 

ONS · One Shot Uddybet | [ONS] | Sand i kun ét scan, når rungen går fra 0 til 1 | 

RES · Reset | (RES) | Nulstiller en timer eller tæller | 

Faldgrube: XIC og XIO handler om bitten, ikke om knappen
XIC betyder "sand hvis bitten er 1", ikke "NO-kontakt". Om den fysiske knap er NO eller NC, afgør bare hvornår bitten er 1. Se emne 2 om NC-stopknappen.

#### 2 · Tommelfingerregler

Lektion 2–3

Kun én rung pr. OTE. Skriver du samme udgang flere steder, er det kun den sidste rung i scannet, der vinder. Prøv det i modellen herunder.

Sigende tag-navne, fx light_1, limit_switch_2, Pumpe_P1, og en kommentar på hver rung.

OTL og OTU bruges i par. En latchet bit bliver ved med at være 1, også når betingelsen forsvinder, indtil en OTU nulstiller den. Det bruges typisk til step-bits i sekvenser (emne 4).

Model: samme OTE i to rungs

Lampen H1 er skrevet i både rung 0 (A) og rung 1 (B). Slå A og B til og fra.

A = 1 og B = 0. Lyser H1?

Nej. Rung 0 sætter H1 = 1 i output-billedet, men rung 1 overskriver den med 0 i samme scan, før udgangene skrives ud. Den rigtige løsning er én rung med A og B i parallel (OR).

 Vis den rigtige løsning (A OR B i én rung)

Model: OTE, OTL og OTU

Hold knapperne nede. OTE følger knappen. OTL husker, indtil OTU nulstiller.

Du holder både S2 og S3 nede samtidig. Hvad bliver Lampe_2?

0. OTL-rungen sætter bitten, men OTU-rungen kommer bagefter i samme scan og nulstiller den. Den sidste rung vinder, ligesom ved dobbelt OTE. Vil du have, at "sæt" vinder, skal OTL-rungen stå sidst.

#### 3 · SPU-metoden Uddybet

Lektion 2 · Struktureret Program-Udvikling

SPU er en fast arbejdsgang fra opgavetekst til færdigt program. Pointen er, at du tænker og tegner, før du programmerer. Det sparer tid og giver den dokumentation, semesteropgaven kræver.

Trin | Hvad du gør | Resultat | 

1 · Analyse | Find ud af, hvad anlægget skal gøre, også ved stop og fejl | Funktionsbeskrivelse | 

2 · I/O-liste | Alle sensorer og aktuatorer med tag, beskrivelse og adresse | I/O-liste | 

3 · Design | Tegn forløbet, før du koder | Funktions-/fasediagram, GRAFCET eller SFC | 

4 · Implementering | Skriv SFC og ladder i Studio 5000 | Program | 

5 · Test | Testcases i emulator og på rigtig PLC | Testsuite med resultater | 

6 · Dokumentation | Saml det hele (se emne 6) | Rapport | 

#### Eksempel på I/O-liste

Tag | Type | Beskrivelse | Adresse | Signal | 

S0_Stop | DI | Stopknap | Local:1:I.Data.0 | NC, 1 = ikke trykket | 

S1_Start | DI | Startknap | Local:1:I.Data.1 | NO | 

B1_Cyl_inde | DI | Reed-kontakt, cylinder inde | Local:1:I.Data.2 | 1 = inde | 

Y1_Cyl_ud | DO | Magnetventil, cylinder ud | Local:2:O.Data.0 | Monostabil | 

Adresserne er eksempler. Brug dem, I/O-kortene i labbet faktisk har.

Martins noter til Procesanalyse og automation 1 · Maskinenoter.dk · Kilder: modulbeskrivelsen, slides og "PLC styring med Ladder Diagram (LD)".


## Emne: PLC og Studio 5000
Side: noter/pa1/plc.html

M5 · Procesanalyse og automation 1 · Emne 1 af 6

PLC og Studio 5000

Om faget, PC'en og den virtuelle maskine, hvad en PLC er, scan-cyklussen, emulatoren og Studio 5000. Lektion 1–2.

Sådan læser du noterne
Noterne bygger på modulbeskrivelsen og slides. Afsnit mærket Uddybet er udfyldt med generel PLC- og Studio 5000-viden, fordi der ikke var slides til dem. Tjek dem mod LD-bogen (Tom Mejer Antonsen) og dine egne lektionsnoter.

#### 0 · Om faget

Modulbeskrivelse (TeknikaQMS) · M5 · 5 ECTS

Formål: Du får grundlæggende viden om procestekniske komponenter og om, hvordan man bygger kontrolsystemer til styringsopgaver. Du skal kunne opbygge og programmere styringer, analysere en problemstilling og vælge en relevant løsning.

#### Læringsmål, og hvor de dækkes

Læringsmål | Hvad du skal kunne | Emne | 

Opbygge kontrolsystemer | Forbinde sensorer, aktuatorer og PLC. Læse og tegne styrestrømsskema. | 1, 2, 6 | 

Analysere et PLC-program | Forklare hvad hver rung gør, begrunde løsninger og driftsoptimere. | 3, 4 | 

Kombinatorisk og sekventiel styring | Designe begge typer og vide hvornår hvilken bruges. | 2, 4 | 

Programmere i LD og SFC | Skrive ladder og SFC i Studio 5000 efter IEC 61131-3. | 3, 4, 5 | 

Idriftsætte en proces | Teste med testcases, først i emulator og så på rigtig PLC. | 6 | 

#### Eksamen

Prøveform | Skriftlig opgavebesvarelse, bestået/ikke bestået (helhedsvurdering) | 

Forudsætning | Den obligatoriske semesteropgave skal være godkendt | 

Form | Individuel | 

Omfang | Semesteropgave på højst 25 sider á 2600 anslag | 

Hjælpemidler | Egne noter på PC. Internet kun til CampusNet, OneDrive, fagets YouTube-playliste og Wiseflow. Ingen mobil. | 

Bedømmelse | Intern, eksaminator alene | 

Litteratur: "PLC styring med Ladder Diagram (LD)", Tom Mejer Antonsen (ISBN 978-87-4303-288-5), plus materiale fra underviseren. Lab: lokale 405, Process Lab A.

STCW: A-III/1.4 og 1.6 (betjene maskineri og el- og kontrolsystemer), A-III/1.7 og 6.8 (vedligehold), A-III/2.5–2.6 (lede drift og fejlfinding), A-III/6.1 (overvåge drift), samt engelsk og intern kommunikation.

#### Forløbsplan

Lektion | Emne | Her på siden | 

1 | Intro, PC'en, virtuel maskine (VMware + IMAGE) | Emne 1 | 

2 | SPU-metoden, relæteknik, boolske variable, hvad er en PLC, emulator, Studio 5000, første ladder-program | Emne 1, 2, 3 | 

3 | Flere ladder-opgaver, intro til sekvensstyringer | Emne 3, 4 | 

4 | Fasediagram-metoden, sekvensdiagrammer, on/off-sensorer og aktuatorer, TON-timere | Emne 4, 5 | 

5 | GRAFCET, SFC, dokumentation af sekventiel styring | Emne 4, 6 | 

6 | Forgreninger, løkker, parallelforløb | Emne 4 | 

7 | Timere og tællere, kvalitetssikring, testsuites og testcases | Emne 5, 6 | 

8 | Flere sekvenseksempler | Emne 4 | 

9 | Maskinsikkerhed, nødstop og nødstopsrelæ | Emne 6 | 

10 | Avancerede sekventielle styringer, kvalitetssikring, tællere (CTU/CTD/CTUD) | Emne 5, 6 | 

11–12 | Afsluttende projekt og repetition | Emne 6 | 

#### 1 · PC'en og den virtuelle maskine Uddybet

Lektion 1

Studio 5000 er tungt software med licenser, så alle på holdet kører det i den samme virtuelle maskine. Derfor skal du kende de dele af PC'en, der bestemmer, hvor godt den virtuelle maskine kører.

Del | Hvad den gør | Betydning for VM'en | 

CPU | Udfører instruktionerne. Kerner er antal parallelle regneenheder. Clockfrekvensen (GHz) er cyklusser pr. sekund. | Du tildeler VM'en et antal kerner. Giv den ikke alle, for værts-PC'en skal også køre. | 

Cache | Lille og meget hurtig hukommelse tæt på CPU'en (L1, L2, L3). | Kan ikke indstilles, men forklarer hvorfor to CPU'er med samme GHz kan være forskellige. | 

RAM | Arbejdshukommelse. Hurtig, men flygtig: den tømmes når strømmen går. | VM'en får en fast del af RAM. For lidt gør Studio 5000 langsom. | 

HDD/SSD | Permanent lager. SSD er markant hurtigere end HDD. | IMAGE-filen fylder meget og kører klart bedst fra SSD. | 

En virtuel maskine (VM) er en computer, der er simuleret i software (her VMware). Fordelen er, at alle kører samme IMAGE med Studio 5000 og licenser, uden at det roder i din egen PC.

Vigtige VM-indstillinger: antal CPU-kerner, RAM, skærmopløsning, shared folders (deling af filer mellem din PC og VM'en) og en fornuftig mappestruktur, så du kan finde dine projekter igen.

HuskGem dine projektfiler i en delt mappe eller tag backup ud af VM'en. Går IMAGE'et i stykker, er filerne inde i det væk.

#### 2 · Hvad er en PLC?

Lektion 2

En PLC er en robust industricomputer, der læser indgange, kører et program og styrer udgange. Indgangene er sensorer og knapper. Udgangene er ventiler, kontaktorer og lamper. PLC'en erstatter fortrådet relælogik med software, så man kan ændre styringen uden at trække nye ledninger.

#### PLC eller PC? Uddybet

PLC | PC | 

Bygget til industrimiljø: støj, vibration, temperatur | Bygget til kontormiljø | 

Deterministisk real-time scan: samme svartid hver gang | Ingen garanteret svartid | 

Direkte I/O-kort til sensorer og aktuatorer | Ingen industri-I/O | 

Kører ét styringsprogram i mange år | Mange programmer og hyppige opdateringer | 

#### 3 · Scan-cyklussen Uddybet

Lektion 2 · LD-bogen

PLC'en kører programmet i en uendelig løkke, der kaldes et scan. Et scan tager typisk få millisekunder og har tre trin:

Læs alle indgange og gem dem i et input-billede (en kopi i hukommelsen).

Kør programmet rung for rung, oppefra og ned. Programmet ser kun input-billedet, ikke de fysiske indgange.

Skriv alle udgange fra output-billedet ud til de fysiske udgange.

Det har to vigtige følger. For det første ser programmet ikke en indgang, der skifter midt i et scan, før næste scan. For det andet bliver en udgang først fysisk tændt i trin 3, så hvis den samme udgang skrives i to rungs, er det kun den sidste, der "vinder".

Model: ét scan ad gangen

Programmet er én rung: XIC B1 → OTE H1. Tryk på B1 midt i et scan og se, hvornår lampen reagerer.

B1 trykkes ned, mens PLC'en er i trin 2. Hvornår lyser H1?

Først i trin 3 i det næste scan. Input-billedet blev læst i trin 1, før du trykkede, så programmet ser stadig B1 = 0 i dette scan. I næste scan læses B1 = 1, rungen bliver sand, og H1 skrives ud i trin 3. Med et scan på få ms mærker man det ikke, men korte impulser kan blive overset.

#### I/O

Digitale indgange og udgange er on/off. Analoge er fx 4–20 mA fra en tryk- eller niveautransmitter. I Studio 5000 adresserer du dem via tags, der er knyttet til modul og kanal, fx Local:1:I.Data.0. Giv dem et alias med et sigende navn, så programmet kan læses.

#### 4 · Emulator og Studio 5000

Lektion 2

En emulator er software, der efterligner en PLC på din PC (Studio 5000 Logix Emulate). Du bruger den til at teste programmet uden fysisk hardware. Forskellen til en rigtig PLC er, at der ikke er rigtig I/O, og at timingen ikke er helt den samme som på en fysisk controller.

Studio 5000 (Rockwell / Allen-Bradley) er udviklingsmiljøet. Projektet er bygget op i lag:

Controller
 └ Tasks (fx MainTask, kører kontinuerligt)
 └ Programs (fx MainProgram)
 └ Routines (MainRoutine i ladder kalder de øvrige med JSR)

#### Programmeringssprog (IEC 61131-3) Uddybet

Sprog | Ligner | Bruges til | 

Ladder Diagram (LD) | Et relæskema drejet 90° | Logik og outputs. Fagets hovedsprog. | 

Sequential Function Chart (SFC) | Et flowdiagram med steps og transitions | Sekvenser. Fagets andet sprog. | 

Function Block Diagram (FBD) | Et blokdiagram med forbundne funktioner | Regulering og analog behandling | 

Structured Text (ST) | Pascal-lignende tekstkode | Beregninger og komplekse algoritmer | 

Martins noter til Procesanalyse og automation 1 · Maskinenoter.dk · Kilder: modulbeskrivelsen, slides og "PLC styring med Ladder Diagram (LD)".


## Emne: Relæteknik og boolsk logik
Side: noter/pa1/relae.html

M5 · Procesanalyse og automation 1 · Emne 2 af 6

Relæteknik og boolsk logik

NO- og NC-kontakter, relæer, hoved- og styrestrøm, holdekreds, gensidig spærring og boolsk logik. Lektion 2.

#### 1 · Kontakter og relæer

Lektion 2

Alle styringer starter med to slags kontakter. Hvad de gør i hvile, er det vigtigste at huske.

Type | Dansk navn | I hvile | Når den aktiveres | 

NO · Normally Open | Sluttekontakt | Åben, ingen strøm | Slutter | 

NC · Normally Closed | Brydekontakt | Sluttet, strøm | Bryder | 

Et relæ er en spole, der trækker et anker, når den får strøm. Ankeret skifter et eller flere kontaktsæt. På den måde kan en lille styrestrøm styre en anden og evt. meget større strøm. En kontaktor er et kraftigt relæ til motorer.

#### Hovedstrøm og styrestrøm

 | Hovedstrøm | Styrestrøm | 

Hvad | Den "tunge" strøm til forbrugeren | Logikken, der bestemmer hvornår | 

Typisk | 3×400 V til motor via kontaktorens hovedkontakter og motorværn | 24 V til trykknapper, relæspoler og hjælpekontakter | 

Tegnes i | Hovedstrømsskema | Styrestrømsskema | 

Styrestrømsskemaet bestemmer, hvornår kontaktoren trækker. Hovedstrømsskemaet viser, hvad den så slutter for.

#### 2 · Holdekreds (selvhold)

Lektion 2

En holdekreds får en motor til at blive ved med at køre, når start-knappen slippes. Start (NO) aktiverer spolen K1. En hjælpekontakt fra K1 sidder parallelt med start-knappen og holder K1 inde, når knappen slippes. Stop (NC) sidder i serie og bryder kredsen.

I ladder ser det sådan ud. Bemærk at stop-tagget læses med XIC, selvom knappen er NC:

Faldgrube: NC-stop i PLC'en
En fysisk NC-stopknap giver signal = 1 på PLC-indgangen, når den ikke er trykket. Derfor bruges XIC ] [ i programmet, ikke XIO. Det er fail-safe: knækker ledningen, falder signalet til 0, og maskinen stopper.

Model: holdekreds og fail-safe

Hold knapperne nede med musen eller fingeren. Skift knaptype og instruktion, og prøv et ledningsbrud på stop-kredsen.

 Stopknap NC (brydekontakt)NO (sluttekontakt)
 Instruktion XIC ] [XIO ]/[

Med NO-stopknap og XIO virker stop fint. Hvad er så problemet?

Prøv det: vælg NO og XIO, start motoren og klik "Ledningsbrud". Motoren kører videre, og stop-knappen virker ikke længere, fordi signalet aldrig kan blive 1. Med NC og XIC stopper motoren i det øjeblik ledningen knækker. Derfor bruger man altid NC til stop.

#### 3 · Gensidig spærring (interlock)

Lektion 2

Nogle udgange må aldrig være aktive samtidig, fx motor højre og motor venstre (ellers kortslutter man to faser i hovedstrømmen). Hver udgang får derfor en XIO-betingelse på den anden udgang. Her har hver rung også sin egen holdekreds.

Model: højre/venstre med spærring

Start højre, og prøv så at starte venstre uden at stoppe først.

I praksisSoftwarespærring alene er ikke nok ved vendekontaktorer. Man laver også en elektrisk spærring med NC-hjælpekontakter i styrestrømmen og ofte en mekanisk spærring mellem kontaktorerne. Uddybet

#### 4 · Boolske variable og logik

Lektion 2

En boolsk variabel har kun to tilstande: 0 eller 1, falsk eller sand, slukket eller tændt. Alle ladder-betingelser er boolske, og de tre grundfunktioner tegnes sådan:

Funktion | I ladder | Udgang = 1 når | 

AND | Kontakter i serie | A og B begge er 1 | 

OR | Kontakter i parallel | A eller B (eller begge) er 1 | 

NOT | XIO-kontakt ]/[ | A er 0 | 

A | B | A AND B | A OR B | NOT A | 

0 | 0 | 0 | 0 | 1 | 

0 | 1 | 0 | 1 | 1 | 

1 | 0 | 0 | 1 | 0 | 

1 | 1 | 1 | 1 | 0 | 

Model: AND, OR og NOT i ladder

Slå A og B til og fra. Den aktuelle række i sandhedstabellen fremhæves.

#### Kombinatorisk eller sekventiel styring

 | Kombinatorisk | Sekventiel | 

Udgangene afhænger af | Kun indgangenes værdi lige nu | Indgangene og hvor i forløbet man er | 

Hukommelse | Nej, ren logik | Ja, tilstande (steps) | 

Eksempel | Lampe lyser når dør er åben OG alarm er aktiv | Fyld tank → vent 3 s → tøm tank | 

BemærkHoldekredsen er faktisk den simpleste form for hukommelse: K1 "husker", at der blev trykket start. Derfor er den første skridt fra kombinatorisk mod sekventiel styring.

Martins noter til Procesanalyse og automation 1 · Maskinenoter.dk · Kilder: modulbeskrivelsen, slides og "PLC styring med Ladder Diagram (LD)".


## Emne: Sekvenser, GRAFCET og SFC
Side: noter/pa1/sekvens.html

M5 · Procesanalyse og automation 1 · Emne 4 af 6

Sekvenser, GRAFCET og SFC

Steps og transitions, fasediagram-metoden, on/off-sensorer og aktuatorer, sekvenser i ladder med OTL/OTU, GRAFCET og SFC med forgreninger og løkker. Lektion 3–6 og 8.

#### 1 · Hvad er en sekvens?

Lektion 3–4

En sekvens er et forløb, der går fra tilstand til tilstand. Hver tilstand hedder et step, og betingelsen for at gå videre hedder en transition. Kun ét step er aktivt ad gangen, medmindre der er parallelforløb.

Til forskel fra kombinatorisk styring kan samme indgang betyde noget forskelligt i forskellige steps. "Cylinder ude" betyder "stop med at køre ud" i ét step og ingenting i et andet.

#### Fasediagram (funktionsdiagram)

Et fasediagram er et tidsdiagram over alle input- og outputsignaler, opdelt i steps med transitions imellem. Det tegnes før man programmerer. Her er eksemplet, som modellen længere nede kører: en cylinder skal køre ud, vente 3 s og køre ind igen.

Læs det lodret: i hvert step kan du se, hvilke signaler der er høje, og hvilket signal der skifter, når sekvensen går videre (transitionen).

#### 2 · Sekvens i ladder med OTL/OTU Uddybet

Lektion 3–4 · LD-bogen

Fasediagrammet kan oversættes direkte til ladder efter en fast opskrift:

Hvert step får en intern bit: Step_0, Step_1, …

En skift-rung pr. transition: Step_n AND transition → OTL Step_n+1 og OTU Step_n.

Output-rungs til sidst: én rung pr. output, hvor outputtet er OR af de steps, hvor det skal være tændt.

Initialsteppet sættes ved opstart, fx med first scan-bitten S:FS.

Model: cylinder ud, vent 3 s, cylinder ind

Tryk START. Følg det aktive step i SFC'en og de grønne rungs. Monostabil ventil Y1 skal være høj i både Step_1 og Step_2.

 Fejl: Y1 sidder kun i Step_1

Hvad sker der, hvis Y1 kun er tændt i Step_1, og ikke i Step_2?

Y1 er monostabil (fjeder-retur). Når sekvensen går til Step_2, falder Y1, og cylinderen begynder at køre ind med det samme i stedet for at vente 3 s ude. Slå fejlen til i modellen og se det. Derfor er outputtet OR af alle de steps, hvor det skal være tændt.

#### 3 · On/off-sensorer og aktuatorer Uddybet

Lektion 4

Sensor (digital indgang) | Registrerer | Typisk brug | 

Mekanisk endestop / limit switch | Fysisk berøring | Endepositioner, låger | 

Induktiv nærhedsføler | Metal, uden berøring | Emner på bånd, akselposition | 

Kapacitiv nærhedsføler | De fleste materialer | Væskeniveau, plast, granulat | 

Fotocelle | At en lysstråle brydes | Kasser på transportbånd | 

Reed-kontakt / magnetføler | Magnet i cylinderstemplet | Cylinder inde/ude | 

Niveauvippe, tryk- og termostatkontakt | Grænseværdi nået | Tank fuld, tryk for højt | 

Aktuator (digital udgang) | Bemærkning | 

Magnetventil, monostabil | Fjeder-retur. Udgangen skal holdes høj, så længe cylinderen skal være ude. | 

Magnetventil, bistabil | To spoler. En kort puls er nok, ventilen bliver i positionen. Begge spoler må ikke være aktive samtidig (gensidig spærring). | 

Pneumatisk cylinder | Styres via ventilen. Positionen meldes med reed-kontakter. | 

Motor via kontaktor | Udgangen trækker kontaktorens spole. | 

Lamper, horn, pumper | Direkte eller via relæ. | 

Husk i labbetSpørg altid: er ventilen mono- eller bistabil? Det afgør, om output-rungen skal være OR af flere steps (monostabil) eller kun en puls i ét step (bistabil).

#### 4 · GRAFCET og SFC

Lektion 5–6

GRAFCET er en standard (IEC 60848) til at beskrive en sekvens grafisk. SFC er programmeringssproget (IEC 61131-3), der bygger på samme idé og kan køres direkte i PLC'en.

Element | Tegnes som | Betydning | 

Initialstep | Kasse med dobbelt ramme | Aktivt ved opstart | 

Step | Kasse med nummer | En tilstand med tilhørende handlinger | 

Transition | Vandret streg på forbindelseslinjen | Sekvensen går videre, når forrige step er aktivt OG betingelsen er sand | 

Action | Kasse til højre for steppet | Hvad der sker i steppet, fx sæt en bit der bruges i ladder | 

#### Forgreninger og løkker

 | Selection branch | Simultaneous branch | 

Logik | OR: én af flere veje vælges | AND: alle veje kører samtidig (parallelforløb) | 

Tegnes med | Enkelt vandret streg | Dobbelt vandret streg | 

Transitions | Én pr. gren, under forgreningen | Én fælles over den dobbelte streg | 

Samles når | Den valgte gren er færdig | Alle grene er færdige | 

Eksempel | Emne er metal → sortér til venstre, ellers højre | Fyld tank og varm op samtidig | 

En løkke er en transition, der fører tilbage til et tidligere step, fx "gentag indtil tæller = 10".

God praksis (lab-krav)Giv hvert step en kommentarboks med en overskrift og hvilke outputs der er sat. Selve outputs styres i ladder, én rung pr. output.

Martins noter til Procesanalyse og automation 1 · Maskinenoter.dk · Kilder: modulbeskrivelsen, slides og "PLC styring med Ladder Diagram (LD)".


## Emne: Sikkerhed, test og dokumentation
Side: noter/pa1/sikkerhed.html

M5 · Procesanalyse og automation 1 · Emne 6 af 6

Sikkerhed, test og dokumentation

Maskinsikkerhed og nødstop, testcases og testsuites, de syv dele af en fuld dokumentation, og fagets labøvelser og projekter. Lektion 5, 7, 9–12.

#### 1 · Maskinsikkerhed og nødstop Uddybet

Lektion 9

Nødstop skal stoppe farlige bevægelser hurtigst muligt og må ikke kunne genstarte maskinen af sig selv. Reset skal være en bevidst handling.

Nødstopknappen er NC og fastlåsende: rød svamp på gul baggrund. NC gør den fail-safe ved ledningsbrud.

Nødstopsrelæ (sikkerhedsrelæ) overvåger nødstopkredsen, ofte tokanalet, og bryder strømmen til aktuatorerne i hardware. Nødstop må ikke kun afhænge af PLC-programmet.

I programmet: nødstop-indgangen (XIC på NC-signalet) bør nulstille sekvensen og alle outputs.

Stopkategori (EN 60204-1) | Hvad sker der | Eksempel | 

0 | Strømmen fjernes straks (ukontrolleret stop) | Klassisk nødstop på en simpel maskine | 

1 | Kontrolleret stop, derefter fjernes strømmen | Frekvensomformer bremser motoren ned, så slås den fra | 

2 | Kontrolleret stop, strømmen bevares | Driftsstop, hvor motoren holder positionen. Ikke til nødstop. | 

Model: hvorfor nødstop skal være i hardware

Motoren får kun strøm, hvis både PLC-udgangen og sikkerhedsrelæet er sluttet. Tryk RESET og START, og prøv så nødstop, også mens PLC-udgangen hænger fast.

 PLC-fejl: udgang Q_Motor hænger fast i 1 Nødstop kun i PLC-software (intet sikkerhedsrelæ)

Q_Motor hænger fast, og nødstop er kun lavet i softwaren. Hvad sker der, når du trykker nødstop?

Ingenting. Programmet ser nødstoppet og prøver at slå udgangen fra, men udgangen hænger (fx en svejset relækontakt eller defekt udgangskort). Med et sikkerhedsrelæ brydes strømmen til motoren direkte i hardware, uanset hvad PLC'en gør. Bemærk også: når du slipper nødstop igen, starter motoren ikke, før der er trykket RESET og START.

#### 2 · Kvalitetssikring og test

Lektion 7 og 10

Testcase: én konkret test med forudsætning, handling (fx "aktiver B1"), forventet resultat ("Y1 tænder"), faktisk resultat og bestået/ikke bestået.

Testsuite: en samling testcases, der tilsammen dækker hele styringen: normalforløb, alle grene, stop og nødstop, og fejl.

Uddybet Test først i emulatoren, derefter på den rigtige PLC. Test hver transition og hvert output mindst én gang, og test grænsetilfælde, fx tælleren ved 9, 10 og 11.

#### Eksempel: testsuite til "lampen lyser efter 10 kasser"

Nr. | Forudsætning | Handling | Forventet | Faktisk | OK | 

1 | ACC = 0 | 9 kasser forbi sensoren | ACC = 9, light_1 slukket | | ☐ | 

2 | ACC = 9 | 1 kasse mere | ACC = 10, light_1 tænder | | ☐ | 

3 | ACC = 10 | 1 kasse mere | ACC = 11, light_1 stadig tændt | | ☐ | 

4 | ACC = 3 | Sensoren holdes høj i 10 s | ACC = 4 (kun én tælling) | | ☐ | 

5 | light_1 tændt | Tryk S1 (limit_switch_2) | ACC = 0, light_1 slukker | | ☐ | 

#### 3 · Dokumentation af en sekventiel PLC-styring

Lektion 5 · Krav fra Lab 2

Lab 2 stiller syv krav til dokumentationen. Det er også et godt mønster til semester- og eksamensopgaven.

IO-konfiguration: PLC'en og de input- og outputkort, der findes.

I/O-liste: tagnumre, og hvilken ind- eller udgang på IO-kortet hver sensor og aktuator er forbundet til.

Styrestrømsskema: hvordan PLC'en er forbundet til sensorer og aktuatorer.

Funktionsdiagram: tidsforløbet af input- og outputsignaler med steps og transitions.

SFC-program: steps og transitions med en kommentarboks til hvert step (overskrift og hvilke outputs der er sat).

Ladder-program: hvornår outputs er sat. Kun én rung pr. output.

Main-program: hvordan de øvrige routines kaldes.

HuskeregelHardware først (1–3), så forløbet (4–5), så koden (6–7). Det er samme rækkefølge som SPU-metoden, og læseren kan følge signalet fra knap til udgang.

#### 4 · Labøvelser og projekter

Forløbsplan

Opgave | Indhold | Se emne | 

Lab 1 (uge 10) | Counter CTU: "Sådan bruges den" | 5 | 

Lab 2 (uge 10) | Fylde vand på dunke, med fuld dokumentation efter afsnit 3 | 4, 5, 6 | 

Eksamenseksempel (2025) | Sortering på transportbånd | 4 (selection branch), 5 | 

Semesterprojekt | Pneumatisk boremaskine-celle i Studio 5000, ladder og sekvensdiagrammer | Alle | 

ManglerOpgaveteksterne til Lab 1, Lab 2, eksamenseksemplet og semesterprojektet ligger ikke i materialet her. Send dem, så kan der laves forberedelse og løsningsskitser til hver.

Martins noter til Procesanalyse og automation 1 · Maskinenoter.dk · Kilder: modulbeskrivelsen, slides og "PLC styring med Ladder Diagram (LD)".


## Emne: Timere og tællere
Side: noter/pa1/timere.html

M5 · Procesanalyse og automation 1 · Emne 5 af 6

Timere og tællere

TON, TOF og RTO med EN-, TT- og DN-bits, og tællerne CTU, CTD og CTUD med eksemplet fra LD-bogen. Lektion 4, 7 og 10.

#### 1 · TON – Timer On Delay

Lektion 4 og 7 · LD-bogen

En TON begynder at tælle, når rungen bliver sand. Når den akkumulerede tid ACC når preset PRE, bliver DN sand. Bliver rungen falsk undervejs, nulstilles timeren helt.

Bit / værdi | Betydning | 

.EN | Enable: rungen er sand | 

.TT | Timer timing: tæller lige nu (EN = 1 og DN = 0) | 

.DN | Done: tiden er gået (ACC ≥ PRE) | 

.PRE | Preset: den ønskede tid. I Studio 5000 i millisekunder. | 

.ACC | Akkumuleret tid i ms | 

PRE [ms] = tid [s] × 1000
5 s → PRE = 5000
2,5 s → PRE = 2500

Typisk brug i en sekvens: transitionen er Timer.DN, fx "vent 3 s i step 4". Timeren aktiveres af step-bitten, så den nulstiller sig selv, når sekvensen forlader steppet.

#### TOF og RTO Uddybet

Timer | Starter når | DN | Når rungen falder | 

TON | Rungen bliver sand | Bliver 1, når tiden er gået | Alt nulstilles | 

TOF · Off Delay | Rungen bliver falsk | Er 1, mens rungen er sand, og falder først, når tiden er gået efter rungen blev falsk | Starter tællingen | 

RTO · Retentive | Rungen bliver sand | Bliver 1, når den samlede tid er gået | ACC huskes. Skal nulstilles med RES. | 

TOF bruges til efterløb, fx en ventilator der kører 30 s efter, at motoren er stoppet. RTO bruges til at summere driftstid, fx "skift filter efter 500 timers drift".

Model: timerens bits over tid

Hold rung-knappen nede (eller lås den) og se EN, TT, DN og ACC. Skift timertype.

 Type TONTOFRTO
 PRE 3000 ms

 Lås rungen sand

RungENTTDNACC/PRE

TON med PRE = 3000. Du holder rungen sand i 2 s, slipper og holder den igen i 2 s. Bliver DN nogensinde 1?

Nej. TON nulstiller ACC, når rungen falder, så den når kun 2000 ms hver gang. Med RTO ville ACC huske de første 2000 ms og nå 3000 ms efter 1 s mere. Prøv begge i modellen.

#### 2 · Tællere (counters)

Lektion 10 · LD-bogen s. 106–109

Der findes tre indbyggede tællefunktioner. De bruges fx til at tælle emner, en maskine har produceret, eller hvor mange gange en maskine er startet.

Tæller | Hvad den gør | 

CTU · Count Up | ACC tæller én op, hver gang rungen går fra falsk til sand (en flanke). Når rungen er sand og .CU er falsk, øges ACC med 1, og CU sættes. Når rungen er falsk, cleares .CU. | 

CTD · Count Down | ACC tæller én ned ved hver flanke fra falsk til sand. | 

CTUD · Count Up/Down | Når CUEnable er sand, tælles én op. Når CDEnable er sand, tælles én ned. Uddybet I Studio 5000 er CTUD en funktionsblok til FBD og ST, ikke en ladder-instruktion. | 

Bit / værdi | Betydning | 

.CU / .CD | Enable-bit for op / ned | 

.DN | Done: ACC ≥ PRE | 

.PRE | Det antal, der skal nås | 

.ACC | Det akkumulerede antal | 

.OV / .UN Uddybet | Overflow / underflow | 

To ting man glemmer
Tælleren bruger internt en 32-bit variabel (DINT), så den kan højst tælle til 2.147.483.647.

Uddybet ACC stopper ikke ved PRE. Den tæller videre, og DN bliver bare ved med at være 1. Nulstil med RES.

#### Eksempel: lampe efter 10 kasser

Når 10 kasser er kørt forbi sensoren, skal lampen L1 (light_1) lyse. Operatøren nulstiller med S1 (limit_switch_2). Tre rungs: tæl, vis, nulstil.

Model: CTU fra LD-bogen

Klik på kasse-sensoren for hver kasse. Prøv også at lade sensoren stå konstant høj.

 Sensoren står konstant høj
PRE 10

PRE = 5. Sensoren står konstant høj i 10 sekunder. Hvad er ACC?

ACC = 1. CTU tæller kun på flanken fra falsk til sand. Så længe sensoren står høj, er CU = 1, og der tælles ikke mere. Det er derfor, en blokeret fotocelle ikke tæller hele lageret op.

Martins noter til Procesanalyse og automation 1 · Maskinenoter.dk · Kilder: modulbeskrivelsen, slides og "PLC styring med Ladder Diagram (LD)".
