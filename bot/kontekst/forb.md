# M5 Forbrændingsmotoranlæg
Martins noter til faget, fra Maskinenoter.dk.

## Emne: Motoropbygning og stempelringe
Side: noter/forb/opbygning.html
Krydshovedmotoren bygget op nedefra, fra bundramme til topstykke, og stempelringenes opgaver med tætning, køling og slid.

### Noter

> **Kilder**
> K50.1, K50.2 (kun figurer), K50.5 · JW s. 7–51 · Lektion 9–12

En krydshovedmotor (fx MAN S60MC) er bygget op nedefra: **bundramme → A-stativ → cylinderramme → topstykke**, spændt sammen af stagbolte.

## Krydshovedmotorens dele

| Del | Funktion |
|---|---|
| Bundramme | Fastgjort i skibet. Lukket, så den bruges som smøreolietank. Rummer hovedlejernes underdel, som bærer krumtapakslen |
| A-stativ (motorstativ) | Danner krumtaphuset sammen med bundrammen. Bærer guideplanerne |
| Plejlstang | Bindeled mellem krydshoved og krumtapaksel. Omsætter lodret, lineær bevægelse til rotation |
| Krydshoved | Overfører sidekræfterne fra plejlstangen til guideplanerne |
| Cylinderramme | Bærer cylinderforingen. Danner skylleluftrum, forbundet til skylleluftreceiveren |
| Cylinderforing | Hænger i en krave øverst. Det er eneste fastgørelse, så varmeudvidelse sker nedad uden spændinger. Øverste del er vandkølet |
| Stempelstang og pakdåse | Adskiller skylleluftrum og krumtaphus: holder skylleluft og smøreolie hver for sig og stopper en skylleluftbrand i at nå krumtaphuset |
| Topstykke | Lukker foringen og klemmer den mod cylinderrammen. Rummer brændstofventiler, starteluftventil, indikatorhane og central udstødningsventil |
| Stagbolte | 4 pr. cylinderparti. Strækkes hydraulisk, og møtrikken spændes med fingerkraft. Når trykket fjernes, trykker bolten delene sammen |

- **Ventilbetjening:** på ældre motorer mekanisk (kam → rullestyr → stødstang → vippearm), på moderne motorer hydraulisk fra kamakslen.
- Alle bevægelige dele med metallisk kontakt (fx lejer) skal have smøreolie.

> **Hvorfor krydshoved?**
> Krydshovedet tager sidekræfterne, så stemplet ikke presses mod foringen. Stempelstangen og pakdåsen gør, at forbrændingsrum og krumtaphus er adskilt. Det er forskellen fra trunkmotoren (se Smøreolie og smøresystemer).

## Stempelringe (K50.5)

Stempelringene tætner mellem stempel og foring, så forbrændingsgas ikke slår forbi (**gennemslag**). Gennemslag giver effekttab, risiko for skylleluftbrand og krumtaphuseksplosion samt forurenet smøreolie.

- **Tæthed:** gastrykket presser ringen ned mod ringsporet og ud mod foringen.
- **Køling:** kontakten mellem foring og ring leder store varmemængder væk fra stemplet.
- **Slid:** størst omkring TDC, hvor trykket er højest. Øverste ring slides mest, nederste mindst.
- Nyere ringe har indbyggede "lækager", så ringene får nogenlunde ens tryk.
- **Olieskraberinge** nederst på stemplet skraber overskydende olie tilbage og efterlader kun den nødvendige oliefilm.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvorfor er foringen kun fastgjort i toppen?
2. Hvilke tre opgaver har stempelstangspakdåsen?
3. Hvorfor slides øverste stempelring mest?
4. Hvordan spændes en stagbolt?

<details markdown="1"><summary>Svar</summary>

1. Så den kan udvide sig nedad, når den bliver varm, uden at der opstår spændinger.
2. Holde skylleluften ude af krumtaphuset, holde smøreolien ude af skylleluftrummet og stoppe en skylleluftbrand i at nå krumtaphuset.
3. Den sidder nærmest forbrændingen og får det højeste tryk og den højeste temperatur, især omkring TDC.
4. Bolten strækkes hydraulisk, møtrikken spændes med fingerkraft, og når trykket fjernes, trækker bolten sig sammen og presser delene sammen.
</details>
</div>


## Emne: Forbrændingsprocessen og fejl
Side: noter/forb/forbraending.html
Hvordan en oliedråbe brænder, hvorfor tændingstidspunktet skal ligge lidt efter TDC, det forsatte diagram og hvordan du aflæser fejl i forbrændingen.

### Noter

> **Kilder**
> K04, K12, K24, K24.1 · Lektion 21 og 25

Maksimaltrykket skal ligge **nogle grader efter TDC**: før TDC modarbejder trykket stemplet, i TDC giver det intet moment, og for sent er trykket faldet.

## Forbrænding af en oliedråbe (K04)

Olien fordamper fra dråbens overflade og antænder, når temperatur og blanding er rigtig.

- Røgbæltet (CO₂, H₂O, rest-O₂, N₂) danner en barriere mellem brændstof og ilt.
- Hastighed på dråben (og luft i modsat retning) "slider" røglaget væk.
- Små dråber giver stor samlet overflade og kort udbrændingstid.
- **Oliekoks:** rester, hvor de lette dele er brændt væk. Årsag: for lidt tid.
- **Sod:** rester med både lette og tunge dele. Årsag: for lav temperatur (store dråber eller kolde flader).

## Tændingstidspunktet (K12)

Omkring TDC indsprøjtes brændstof, som opvarmes, fordamper, reagerer og antænder. Tiden indtil antændelse er **tændingsforhalingen**. Trykket stiger kraftigt, fordi volumen næsten ikke når at ændre sig.

| Tændingstidspunkt | Konsekvens |
|---|---|
| Før TDC | Øget kompressionsarbejde, mindre ekspansionsarbejde, for højt maksimaltryk. Lav ydelse, højt lejetryk. Skal undgås |
| Præcis i TDC | Størst muligt tryk, men krumtapvinkel 0° giver ingen arm og intet arbejde. Alt havner som lejetryk |
| Efter TDC (optimalt) | Kraften får en arm (op til ca. 45°). Men større vinkel giver større volumen og lavere tryk. Optimum ligger nogle grader efter TDC |

Tidlig indsprøjtning giver højere maksimaltryk, sen indsprøjtning lavere.

## Forsat diagram og forbrændingens faser (K24)

1. **a:** brændselsventilen åbner (indsprøjtningen varer til d).
2. **a–b:** tændingsforhaling. Længden afhænger af oliens sammensætning, kompressionstryk, lufttemperatur og forstøverhullernes størrelse og antal.
3. **b–c:** ustyret forbrænding. Olien fra forhalingen brænder sammen med noget af den nye, og trykket stiger til max.
4. **c:** maksimalt forbrændingstryk (skel mellem ustyret og styret).
5. **c–d:** styret forbrænding.
6. **d–e:** efterforbrænding.

- Skift af brændselsolie kan kræve justering af brændstofpumpernes kamme: frem, hvis p_max er for lav, tilbage, hvis den er for høj. Udeluk først andre årsager.
- **MAN B&W S-MC (langslagsmotor):** antændelse 2–3° efter TDC, og p_max må højst være 35 bar over kompressionstrykket. Derfor kan trækdiagrammet vise to maksima.

## Fejl i forbrændingen (K24.1)

Til bedømmelse tages normalt et diagram, et forsat diagram og et diagram med forbrændings- og kompressionstryk. En 45°-linje gennem punkt 0 (enden af atmosfærelinjen) giver en hurtig vurdering af diagramarealet.

| Fejl | Tegn | Mulige årsager |
|---|---|---|
| For tidlig tænding | p_max højere, ekspansionslinje lavere, udstødningstemp. lavere. Forbrænding starter før TDC | Olie med højere cetantal (lavere CCAI). Pumpestempel for højt. Forkert indstillet brændstofkam eller VIT |
| For sen tænding | p_max lavere, ekspansionslinje højere, udstødningstemp. højere, ydelse lavere | Olie med lavere cetantal (højere CCAI). Pumpestempel sunket (slid). Forkert kam eller VIT. Utæt brændstofpumpe (både ydelse og udst.temp. falder) |
| Utæthed eller luftmangel | Kompressions-, forbrændings- og ekspansionslinje alle lavere. Udstødningstemp. højere, ydelse lavere | Utætte stempelringe eller udstødningsventil. Snavset filter eller luftkøler, for lidt ventilation. Tilsmudset turbolader. Blokeret udstødning. Meget lav barometerstand. Hjælpeblæser ude af drift |
| Efterforbrænding | Forbrændingen fortsætter sent | Brændstofventil savler (lukker ikke tæt, eller fjederen er i resonans). Defekt kontraventil i pumpen. Gas eller damp i brændstofsystemet |

> **Tæthedskontrol**
> Tag et kompressionsdiagram. Cylinderen er tæt nok, hvis forholdet mellem absolut kompressionstryk og absolut skyllelufttryk er som på prøveturen.

> **Hvorfor varmere udstødning ved sen tænding?**
> Forbrændingen sker senere i ekspansionen, så mindre af varmen bliver til arbejde på stemplet, og mere forlader cylinderen med gassen.

<div class="genkald" markdown="1">
### Test dig selv

1. Tegn et forsat diagram og markér a–e.
2. Hvad sker der med p_max og udstødningstemperaturen ved for sen tænding, og hvorfor?
3. Forklar forskellen på oliekoks og sod.
4. Hvorfor giver tænding præcis i TDC intet arbejde?

<details markdown="1"><summary>Svar</summary>

1. a: ventilen åbner. a–b: forhaling. b–c: ustyret forbrænding med stejl trykstigning. c: p_max. c–d: styret forbrænding. d–e: efterforbrænding.
2. p_max falder, fordi forbrændingen sker, mens volumen vokser. Udstødningstemperaturen stiger, fordi varmen frigives sent og ikke når at blive til arbejde.
3. Oliekoks: de lette dele er brændt, men der var for lidt tid. Sod: både lette og tunge dele er tilbage, fordi temperaturen var for lav.
4. Krumtapvinklen er 0°, så kraften har ingen arm. M = F · a = 0. Kraften går til lejerne.
</details>
</div>

### Formler

```
C  + O₂ → CO₂
4H + O₂ → 2H₂O
```

```
M = F · a              moment = kraft · arm (krumtap)
Effekt = M · ω         ω = 2π·n / 60
```


## Emne: Brændstofsystemer og common rail
Side: noter/forb/braendstof.html
Det eksterne og interne brændstofsystem, viskositetsregulering, skift mellem DO og HFO, og hvorfor common rail giver bedre forbrænding.

### Noter

> **Kilder**
> K40.4, K50.4 (kun figurer), K29 · JW s. 95–126 · Lektion 27, 29–30 og 58

Brændstofsystemet er delt i to: et **eksternt**, der opbevarer og klargør brændstoffet, og et **internt**, der leverer det til motoren i rette mængde, viskositet og renhed.

## Eksternt system

1. **Lagertank:** alle tanke er dampopvarmede, så HFO kan pumpes.
2. **Transferpumpe → settlingstank:** vand og tunge urenheder bundfældes og drænes.
3. **Centrifuge → servicetank:** grundig rensning for vand og cat fines.
4. **Boosterpumpe** forsyner det interne system.

> **Bunkring**
> Pejl lagertanken før og efter (og tanken, der leveres fra, for der snydes ofte). Masse = volumen ud fra tankdimensioner · massefylde. Tag flere repræsentative prøver gennem hele leveringen. Gem nogle, og send andre til analyse. Det er vigtigt ved en tvist.

## Internt system (Kongsberg)

Forvarmer olien til korrekt indsprøjtningsviskositet, finfiltrerer og leverer en kontinuerlig strøm ved korrekt tryk. Kan køre HFO (op til 700 cSt ved 50 °C), DO eller en blanding. Systemet er **tryksat for at undgå skum og kavitation** i højtrykspumpen. DO bruges kun ved unormale forhold eller større eftersyn.

1. 2 forsyningspumper suger fra HFO- eller DO-servicetank via en justerbar 3-vejs blandeventil (kontraventiler hindrer sammenblanding). Ca. 4 bar.
2. Flow- og forbrugsmåler med bypass.
3. Fuel-Water Emulsion Control Unit tilsætter vand for at sænke NOx. Husk: samme effekt kræver mere brændstof.
4. 2 cirkulationspumper (1 i drift) → dampopvarmet forvarmer, styret af viskositetsregulator.
5. Trykholdeventil (5–10 bar) holder trykket i cirkulationsledningen.
6. Venting box afgasser olien, når trykket sænkes. Kan drænes til spildolietank.
7. Fjernbetjent nødafspærringsventil til hovedmotoren (betjenes uden for maskinrummet).

Pumpekapaciteten overstiger altid det samlede maksimale forbrug. Steam tracing og forvarmer forsynes via reduktionsventil (0–10 bar).

## Viskositetsregulering

Viskositeten er setpunkt for dampventilen til forvarmeren:

- **Direkte:** én PID-sløjfe.
- **Kaskade:** en master sætter setpunkt for en slave, der føler på rørmetaltemperaturen. Kaskade er mere stabil og mindre følsom for svingninger i damptrykket.

## Procedurer

- **Start på DO:** 3-vejsventil 100 % DO → tjek niveau og dræn tank → klargør vej til venting box (flowmåler-bypass lukket) → luk dræn på venting box → start forsyningspumpe manuelt. Herefter: åbn forvarmer og back flush-filter, tjek at nødstopventilen er åben, åbn afspærringsventiler, returtryk 7–8 bar, retur til venting box, viskositetsregulator i manuel, damp lukket, start cirkulationspumpe, sæt pumper i auto standby.
- **DO → HFO:** HFO-separator i drift → niveau og temperatur i HFO-servicetank, dræn vand → klargør vej til 3-vejsventilen → åbn damp til forvarmer og steam tracing (5–8 barg) → viskositetsregulator i manuel → skift gradvist til HFO, mens viskositeten holdes inden for grænserne.
- **HFO → DO:** sænk temperaturen langsomt → bland DO gradvist i → overvåg temperaturfaldet.

> **Advarsler**
> Opvarmet DO får for lav viskositet → dårlig smøring af pumpestempel og dysenål → de kan sætte sig fast. For hurtigt temperaturfald → sammentrækning af stempel og foring i højtrykspumpen → fastsiddende stempel. Intet forbrug → stop forsyningspumperne (de skades af høj temperatur). Hurtigere skift via retur til servicetank kan få injektornåle til at sætte sig fast.

## Common rail (K29)

Ved en kamdrevet pumpe afhænger indsprøjtningstrykket af stempelhastigheden og dermed omdrejningstallet. Forstøvningen er derfor ikke optimal ved alle belastninger. Højere strålehastighed giver finere forstøvning, mere homogen blanding, roligere forbrænding, lavere temperatur og bedre virkningsgrad.

- **Princip:** et fælles rør i hele motorens længde holdes konstant på 1500–2000 bar. Elektronisk styrede ventiler åbner til hver brændstofventil.
- **Fordele:** online justering af indsprøjtningens tidspunkt, mængde og antal. Lavere forbrug. Let skift mellem økonomi- og emissionsdrift.
- **2-takt:** kamakslen skal kun betjene udstødningsventilen. Gøres den hydraulisk, kan kamakslen helt udelades.
- **MAN's løsning:** intet fælles højtryksrør. Hydrauliksystemet (smøreolie) driver i stedet en hydraulisk brændstofpumpe pr. cylinder. Starteluftfordeler og cylindersmøring styres elektronisk.

<div class="genkald" markdown="1">
### Test dig selv

1. Tegn brændstofvejen fra lagertank til motor.
2. Hvorfor er det interne system tryksat?
3. Forklar kaskaderegulering af viskositeten.
4. Hvorfor skal et brændstofskift ske langsomt?

<details markdown="1"><summary>Svar</summary>

1. Lagertank → transferpumpe → settlingstank → centrifuge → servicetank → forsyningspumper → flowmåler → venting box → cirkulationspumper → forvarmer → viskosimeter → filter → motor, med retur til venting box.
2. For at undgå skum og kavitation i højtrykspumpen, når den varme olie suges ind.
3. Masteren måler viskositeten og giver et temperatursetpunkt til slaven. Slaven måler rørmetaltemperaturen og styrer dampventilen. Slaven retter hurtigt op på svingninger i damptrykket, før de når viskositeten.
4. Et hurtigt temperaturfald trækker pumpestempel og foring sammen forskelligt, så stemplet kan sætte sig fast.
</details>
</div>


## Emne: Pumper og kompressorer
Side: noter/forb/pumper.html
Strømnings- og deplacementpumper, pumpekurve og rørkarakteristik, kavitation, ejektoren og stalling i centrifugalkompressoren.

### Noter

> **Kilder**
> K15 · Lektion 28

Pumper deles i **strømningspumper** (centrifugalpumpe, ejektor) og **deplacementpumper**. Ved en centrifugalpumpe bestemmer rørsystemet trykket. Ved en deplacementpumpe er flowet (næsten) fast uanset modtryk.

| | Strømningspumpe | Deplacementpumpe |
|---|---|---|
| Adskillelse tryk/suge | Ingen mekanisk adskillelse | Mekanisk adskillelse |
| Pumpevirkning | Strømmende medie skaber trykdifferens | Volumenændringer |
| Ved blokeret afgang | Tomgangstryk (max H), intet flow | Trykket stiger, til motoren stopper eller røret sprænger → kræver trykaflastningsventil |
| Kurve | Q falder med stigende modtryk | Ideelt lodret, lækagetab giver let fald |
| Krav | Skal spædes, hvis den er tom for væske | Kun smørende medier, aldrig uden flow |

## Centrifugalpumpen

- Løberen (impelleren) kaster vandet ud mod periferien med stor hastighed.
- Huset udvider sig i strømningsretningen (diffusor), så hastighed omsættes til tryk (Bernoulli).
- I centrum falder trykket, så atmosfæretrykket presser nyt vand ind.
- **Kavitation:** lavt tryk på sugesiden sænker kogepunktet. Hold sugetrykket højt og temperaturen lav.
- Ved stop kan vand løbe baglæns gennem pumpen.
- En luftfyldt pumpe suger ikke an. Spæd den før start.

**Pumpekurve og rørkarakteristik:** Pumpekurven viser løftehøjden H (m vandsøjle) mod Q. Højere modtryk giver mindre flow. Rørkarakteristikken viser det nødvendige trykfald mod flow. Mere flow giver større trykfald. **Skæringen er driftspunktet.** Et ændret omdrejningstal parallelforskyder pumpekurven, mens rørkarakteristikken er uændret.

## Ejektoren

Et drivmiddel (damp, luft, vand) accelereres i en dyse, så trykket falder under atmosfæretryk. Mediet presses op i røret og blandes med drivmidlet til afgangen.

## Deplacementpumpe (lamelpumpe)

En excentrisk rotor med to fjederbelastede plader. Rummet bag pladen vokser (suger ved A) og skrumper (presser ud ved B). Flowet er deplacementet gange omdrejningstallet.

## Centrifugalkompressor og stalling

Virker som centrifugalpumpen, men på gas, fx turboladerens kompressor. Kurven har et toppunkt, så der til venstre for toppen er et ustabilt område, hvor driftspunktet ikke er entydigt.

- Toppunkterne ved forskellige omdrejningstal ligger på en parabel: **stallgrænsen**. Driftspunktet skal ligge et stykke til højre for den.
- Mere luft end motoren bruger løfter anlægskarakteristikken. Tilsmudsning gør den stejlere. I begge tilfælde flytter driftspunktet mod toppen.
- Når afgangstrykket er lig receivertrykket, kan kompressoren ikke levere. Luften strømmer baglæns, og leveringen genoptages pludseligt.
- **Stalling (surging):** voldsomme vibrationer, svingende rotoromdrejninger, støj og skader på sigt.

**Typiske årsager**

- To parallelle turboladere: én turbine mister kraft (fx tilsmudsede skovle) → lavere omdrejninger og afgangstryk → receivertrykket er højest → den staller.
- Én turbolader: for hurtig lastreduktion. Afgangstrykket falder hurtigt, men receiveren holder trykket længere → tilbagestrømning.

<div class="genkald" markdown="1">
### Test dig selv

1. Tegn pumpekurve og rørkarakteristik, og vis, hvad der sker med driftspunktet ved øget rørmodstand.
2. Hvorfor skal en deplacementpumpe have en trykaflastningsventil?
3. Forklar stalling med kompressorkurven.

<details markdown="1"><summary>Svar</summary>

1. Rørkarakteristikken bliver stejlere, så skæringen flytter op og til venstre: højere tryk, mindre flow.
2. Den leverer et næsten fast volumen uanset modtryk. Lukkes afgangen, stiger trykket, til noget går i stykker.
3. Kurven har et toppunkt. Kommer driftspunktet til venstre for toppen, er det ikke entydigt. Afgangstrykket falder under receivertrykket, luften løber baglæns, og leveringen genoptages i stød.
</details>
</div>

### Formler

```
Q = D · n            deplacementpumpe
                     D = deplacement (volumen pr. omdrejning), n = omdrejningstal
```

```
p = ρ · g · H        tryk fra en væskesøjle (løftehøjde H i m)
```


## Emne: Turboladning og beregninger
Side: noter/forb/turbo.html
Hvorfor turboladning giver mere effekt og lavere forbrug, luftens vej gennem anlægget, impuls- mod jævntryksladning, og et fuldt gennemregnet eksempel med effekter og virkningsgrader.

### Noter

> **Kilder**
> K30 · JW s. 63–68 · Lektion 39–40

Turboladning øger **fyldningsgraden**: mere skylleluft i cylinderen giver plads til mere brændstof, højere effektivt middeltryk, højere bremseeffekt og lavere specifikt brændstofforbrug.

## Luftens og gassens vej

1. Kompressoren suger luft fra maskinrummet gennem filter og lyddæmper.
2. Komprimering: tryk og temperatur stiger, og massefylden falder (fordi temperaturen stiger).
3. Skylleluftkøleren sænker temperaturen, så massefylden (og fyldningen) stiger.
4. Water mist catcher fanger udskilt vand, som drænes.
5. Skylleluftreceiver → skylleluftporte (2-takt) eller indsugningsventiler (4-takt).
6. Udstødningsgas → udstødningsreceiver → turbine (entalpifald → rotation) → udstødskedel.

Skyllelufttrykket skal være højere end trykket i udstødningsreceiveren, ellers kan cylinderen ikke skylles.

> **Vand i skylleluften**
> Varm luft kan rumme mere vanddamp, højt tryk mindre. Eksempel: 20 °C og 60 % RF = 8,7 g/kg. Ved 3 bar kan luften højst rumme 4,9 g/kg → 3,8 g vand pr. kg luft udskilles i køleren. Dråber, der når cylinderen, fordamper eksplosivt på foringen og ødelægger oliefilmen → øget slid.

## Lejer, tætning og køling

- Glidelejer og trykleje (aksialkræfter), eller sfæriske rullelejer (både radiale og aksiale).
- Olie fra hovedsmøresystemet eller et separat system.
- Labyrintpakdåser med låseluft, så udstødningsgas ikke slipper ud eller når smøreolien.
- Evt. vandkøling ved lejerne (water jacket), men så lidt som muligt, da køling gør processerne mindre adiabatiske og sænker effektiviteten.

## Vedligehold

- **Luftfilter:** skiftes ved max trykfald. Vaskes normalt ikke (mister filtreringsevne).
- **Vandvask** af kompressor og turbine under drift ved lav last: dråberne "eksploderer" på metallet og slår belægninger af.
- Turbinesiden kan også renses med **nøddeskaller** blæst ind med trykluft.
- **Skylleluftkøler:** renses på luftsiden ved stop med opløsningsmiddel og skylles med vand. Temperaturerne over køleren viser tilsmudsningsgraden.

## Turboladersystemer

- Parallelle turboladere skal give samme afgangstryk, ellers staller den svage.
- **Cut-out (TCV):** kobler en turbolader fra ved lav last, så de andre får mere gas.
- **CBV (Cylinder Bypass Valve):** reducerer luftmængden ved lav last.
- **Air waste-gate eller bypass:** afblæser eller leder luft uden om receiveren ved for stor kompressorkapacitet. Hindrer for højt kompressionstryk.
- **Exhaust waste-gate:** leder gas uden om turbinen, fx for mere effekt i udstødskedlen (påvirker turbo og motor).

| | Impulsturboladning | Jævntryksturboladning |
|---|---|---|
| Tilslutning | Hver udstødningsventil direkte til turboladeren (typisk 3 cylindre pr. lader) | Korte rør til fælles receiver |
| Gastilførsel | Impulser ved hver ventilåbning | Jævnt tryk |
| Energiomsætning | Mindre effektiv, lange rør, stort trykfald | God, lille trykfald |
| Lastskift | Reagerer hurtigt | Langsom trykopbygning, kræver el-drevne hjælpeblæsere ved start og lav last |
| Middeltryk og forbrug | Lidt højere specifikt forbrug | Udstødningsventilen kan åbne senere → højere middeltryk og termisk virkningsgrad |

Skylleluftreceiveren har CO₂-udløsning mod skylleluftbrand (gnister fra gennemslag). På røggassiden kan der sidde en SCR-reaktor til NOx-reduktion.

## Virkningsgrader

- **η_is,T og η_is,C:** hvor tæt turbine og kompressor kommer på den tabsfri (isentropiske) proces.
- **η_m:** mekaniske tab (lejefriktion, berøring mellem roterende og faste dele).
- **η_tot:** alle tab i forhold til de isentropiske processer.
- Turbinetab: hvirveltab, gnidningstab og lækagetab.

> **Trykfejl i kompendiet**
> Kompendiet skriver η_is,T i kompressorformlen. Det skal være η_is,C. Formlen er rettet på formelsiden.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvorfor køles skylleluften?
2. Hvorfor kræver jævntryksladning hjælpeblæsere?
3. Tegn T-s-diagrammet for kompressor og turbine, og markér den isentropiske og den virkelige proces.
4. Hvorfor er kompressorens virkelige effekt større end den isentropiske?

<details markdown="1"><summary>Svar</summary>

1. Kold luft har større massefylde, så der kommer flere kg luft i cylinderen. Det giver plads til mere brændstof og lavere termisk belastning.
2. Ved start og lav last er der for lidt gasenergi til at bygge trykket op i den store receiver. Blæserne sikrer skyllelufttrykket.
3. Kompressor: fra p₁ op til p₂. Den virkelige proces ender til højre for isentropen (højere temperatur). Turbine: fra p₁ ned til p₂. Den virkelige ender til højre for isentropen (højere sluttemperatur).
4. Tabene (friktion i luften) bliver til varme, som opvarmer luften yderligere. Det kræver mere arbejde for at nå samme tryk.
</details>
</div>

### Formler

### Turbinen (G = udstødningsgas)
```
P_T    = ṁ_G · (h₁,T – h₂,T) = ṁ_G · c_p,G · (t₁,T – t₂,T)
P_is,T = ṁ_G · (h₁,T – h₂,is,T)
η_is,T = P_T / P_is,T
```

### Kompressoren (A = luft)
```
P_C    = ṁ_A · (h₂,C – h₁,C) = ṁ_A · (h₂,is,C – h₁,C) / η_is,C
P_is,C = ṁ_A · (h₂,is,C – h₁,C)
η_is,C = P_is,C / P_C
```

### Turboladeren samlet
```
η_m   = P_C / P_T
η_tot = P_is,C / P_is,T
```

## Eksempel: Kongsberg MC90, full ahead

| Side | t | p | ṁ | h ind | h ud | h ud, is |
|---|---|---|---|---|---|---|
| Kompressor | 37 → 171 °C | 1 → 3,05 bar | 43,3 kg/s | 539 kJ/kg | 675 kJ/kg | 656 kJ/kg (152 °C) |
| Turbine | 371 → 240 °C | 2,69 → 1,02 bar | 44,2 kg/s | 883 kJ/kg | 746 kJ/kg | 726 kJ/kg (220 °C) |

Beregn P_T, P_C, η_is,T, η_is,C, η_m og η_tot, før du åbner løsningen.

<details markdown="1"><summary>Vis udregning</summary>

| Størrelse | Udregning | Resultat |
|---|---|---|
| P_T | 44,2 · (883 − 746) | ≈ 6.060 kW |
| P_C | 43,3 · (675 − 539) | ≈ 5.890 kW |
| η_is,T | (883 − 746) / (883 − 726) | 0,87 |
| η_is,C | (656 − 539) / (675 − 539) | 0,86 |
| η_m | 5.890 / 6.060 | 0,97 |
| η_tot | 43,3 · 117 / (44,2 · 157) | 0,73 |

Gassens massestrøm er større end luftens, fordi brændstoffet lægges til.
</details>


## Emne: Smøreolie og smøresystemer
Side: noter/forb/smoering.html
Hovedsmøresystem, kamakselsystem og cylindersmøring, system- mod cylinderolie, hydrodynamisk smøring og forskellen på trunk- og krydshovedmotorer.

### Noter

> **Kilder**
> K40.3, K27 (kun figurer) · JW s. 201–214 · MW kap. 2 (teori) · Lektion 6 og 33–34

En stormotor har tre smøresystemer: **hovedsmøresystem** (lejer, krydshoved, turbolader, stempelkøling), **kamakselolie- eller hydrauliksystem** og **cylindersmøresystem**.

## Hovedsmøresystemet (Kongsberg)

1. Bundkar under motoren → sump (bundtank).
2. 2 deplacementpumper (1 i drift, 1 i reserve = redundans) suger gennem strainers. Sikret med fjederbelastede omløbsventiler.
3. Kontraventiler → ferskvandskølede oliekølere. En delstrøm bypasser og blandes i en 3-vejsventil (setpunkt 45 °C).
4. Back flush-filter finfiltrerer (automatisk rensning til sump). Bypassfilter ved service.
5. Deling: én strøm via teleskoprør til krydshoveder og stempelkøling, én til hovedlejerne.
6. Retur til bundkar. Make-up-pumpe efterfylder fra lagertank. En delstrøm renses i purifier.

## Kamakselsmøresystemet

Eget system, fordi kamakslen har direkte forbindelse til brændstofpumperne. Lækage kan blande brændstof i olien, så flammepunktet falder, og olien må kasseres. Cam LO-tanken er max 1,5 m³ (systemolietanken op til 58 m³), så der er mindre olie at kassere. Efterfyldes fra hovedsystemet efter finfilteret. Omløbsventil 4 bar, 3-vejsventil setpunkt 50 °C.

## Cylindersmøresystemet

Lagertank → make-up-pumpe → dagtank → ét cylindersmøreapparat pr. cylinder, som trykker olie gennem boringer i foringen. Olien brændes til sidst af og ender i udstødningsgassen.

| | Systemolie | Cylinderolie |
|---|---|---|
| Opgaver | Reducere friktion, bortlede friktionsvarme, transportere slidpartikler til filter og centrifuge, hindre korrosion | Reducere friktion mellem ring og foring, neutralisere svovlsyre. Sidegevinst: bedre tætning. Skal ikke køle |
| Krav | – | Tåle høj temperatur, højt TBN (Total Base Number), brænde uden slibende aske |
| Nedbrydning (krydshoved) | Primært ældning og oxidering → svage syrer | Forbruges |

## Friktion og hydrodynamisk smøring

Metaloverflader er altid ujævne. Ved bevægelse griber toppene i hinanden, og friktionen bliver til varme. Et olielag adskiller fladerne, så kun oliens indre friktion skal overvindes.

1. **Stillestående:** akslen hviler i bunden af lejet (metallisk kontakt).
2. **Start:** akslen "kravler" op ad lejevæggen.
3. **Drift:** olielagene trækkes med rundt og løfter akslen → fuld adskillelse = **hydrodynamisk smøring**.

**Friktion mod omdrejningstal:** høj ved start (tørfriktion), falder til et minimum (optimal drift), stiger igen med forskydningshastigheden. Højere viskositet giver mindre startfriktion, men større tab ved høje omdrejninger. Derfor skal viskositet og olietemperatur passe til omdrejningstallet. Friktionstab sænker den mekaniske virkningsgrad og øger brændstofforbruget.

Krydshovedlejer og ring/foring skifter retning hele tiden, så her kan ingen blivende oliefilm opbygges. Lejefladerne dimensioneres til belastningen, og olien tilføres i de mest belastede områder.

## Trunk- mod krydshovedmotor

- **Trunk:** sumpolien sprøjtes op på cylindervæggen og udgør cylindersmøringen. Olieforbruget giver efterfyldning med nye additiver. Gennemslag bringer sod, uforbrændt olie og svovlsyre i olien (nedbryder viskositet og TBN). Kraftigt gennemslag kan antænde olien → **krumtaphuseksplosion**.
- **Krydshoved:** stempelringe og stempelstangspakdåse adskiller forbrændingsrum og krumtaphus → meget mindre risiko. Separat cylindersmøresystem og minimalt forbrug af systemolie.
- Krumtaphuseksplosion kan også udløses af varmløbne lejer. En **oil mist detector** overvåger og alarmerer eller stopper motoren.
- Olieanalyse bør ske regelmæssigt.

<div class="genkald" markdown="1">
### Test dig selv

1. Tegn hovedsmøresystemet fra sump til lejer.
2. Hvorfor har kamakslen sit eget system?
3. Tegn friktionskurven, og forklar viskositetens betydning.
4. Hvorfor må cylinderolie ikke danne aske?

<details markdown="1"><summary>Svar</summary>

1. Sump → strainer → pumpe → kontraventil → oliekøler (med 3-vejsventil) → finfilter → deling til krydshoveder/stempelkøling og hovedlejer → bundkar → sump.
2. Brændstof kan lække ind i kamakselolien fra brændstofpumperne. Med et lille, separat system skal der kun kasseres lidt olie.
3. Høj ved start, minimum ved driftsomdrejninger, stigende derefter. Høj viskositet giver mindre startfriktion, men større tab ved høj hastighed.
4. Asken vil virke som slibemiddel mellem ringe og foring og øge sliddet.
</details>
</div>


## Emne: Centrifuger og separation
Side: noter/forb/centrifuger.html
Stokes' lov, hvorfor en centrifuge separerer ca. 6000 gange bedre end en settlingstank, purifier mod clarifier, gravity disc, tallerkenstakken og Alcap.

### Noter

> **Kilder**
> K31 · Lektion 35

En centrifuge separerer ca. **6000 gange kraftigere** end en settlingstank, fordi tyngdeaccelerationen g erstattes af r·ω².

## Stokes' lov

Faldhastigheden for en partikel i en væske stiger med partikelstørrelsen i anden potens og med massefyldeforskellen, og den falder med viskositeten.

- Stor massefyldeforskel → bedre separation.
- Lav massefylde og viskositet af væsken → bedre separation.
- **Derfor opvarmes olien** før separation: større massefyldeforskel og lavere viskositet.
- I en settlingstank er hastigheden meget lille, så olien skal blive længe i tanken.

## Purifier mod clarifier

| | Purifier | Clarifier |
|---|---|---|
| Fjerner | Faste partikler og vand | Kun faste partikler |
| Vandudløb | Åbent, vandlås | Lukket. Vand fjernes kun med slammet ved skud |
| Interface | Justeres med gravity disc | Ingen |
| Placering | Først | Efter purifier i serie ("sikkerhedsnet") |

Begge har en grænse på **991 kg/m³ ved 15 °C**.

## Interface og gravity disc

Interfacet er skillelinjen mellem olie og vand i den roterende skål. Dets radius bestemmes af massefylderne og udløbsradierne. Olieudløbets radius er fast, så interfacet flyttes ved at ændre vandudløbets radius: **gravity disc**. Den skiftes ved ny brændstoftype (ny massefylde), ofte ved trial and error.

> **Forkert gravity disc**
> Vandlåsen brydes, og olie løber ud med vandet til slamtanken.

**Selvrensning ("skud"):** luk for olie og vand → tøm skålen → bunden falder, og slammet skydes ud med stor kraft → skålen lukker → vand åbnes (genskaber vandlåsen) → olie åbnes.

## Tallerkenstakken

Olien strømmer laminart ind mod centrum mellem tallerkenerne (hastighed W). Centrifugalkraften giver partiklen en hastighed V ud mod periferien. Resultanten skal ramme den øvre tallerken, før partiklen når ud med den rene olie. Ved tallerkenoverfladen er hastigheden 0, så partiklen glider ud til slamrummet. **Lavere flow (mindre W) → partiklen rammer tidligere → bedre rensning.**

## Alcap (Alfa Laval)

En clarifier med automatisk vanddræn, til brændstof med høj massefylde.

1. Forvarmet olie tilføres kontinuerligt. Vand og slam samles ved periferien.
2. Når vandet når tallerkenstakken, slipper spor af vand ud med den rene olie.
3. Transduceren MT 50 i olieudløbet måler vandindholdet.
4. Over grænsen åbner en magnetventil vanddrænet, og interfacet flyttes ud.
5. Ved skud: olietilførslen lukkes, vand fortrænger resten af olien til rent-olie-siden, og skålen åbner.

## Separation i praksis

- **Cat fines** (aluminiumoxider fra raffineringen) ødelægger højtrykspumper, injektorer og cylindre.
- ISO 8217 tillader max 80 ppm. Motorfabrikanter vil helst have max 15 ppm. Separatorer kan fjerne partikler ned til 2 µm.
- Optimerende faktorer: temperatur, viskositet, feed rate, tallerkenstak, massefylde af olie og vand, partikelstørrelse og -antal, vandindhold og kemiske egenskaber.
- **Tommelfingerregel:** jo lavere kapacitet, desto renere brændstof. Derfor er separatorer overdimensionerede og kører ved en procentdel af max.

<div class="genkald" markdown="1">
### Test dig selv

1. Udled Z, og forklar, hvorfor centrifugen er ca. 6000 gange bedre.
2. Hvad sker der med en forkert gravity disc?
3. Forklar Alcap-princippet trin for trin.
4. Hvorfor giver lavere flow renere olie?

<details markdown="1"><summary>Svar</summary>

1. I Stokes' lov står g. I centrifugen erstattes g af r·ω². Z = r·ω²/g. Med r = 0,2 m og 5000 o/min er Z ≈ 5600.
2. Interfacet flytter. For langt ud: olie i vandudløbet. For langt ind: vand i olien. Vandlåsen kan brydes, og olie løber til slamtanken.
3. Se listen: olie ind, vand samles ude, MT 50 måler vand i olieudløbet, magnetventil dræner vand, skud.
4. Olien bruger længere tid mellem tallerkenerne, så partiklen når at ramme tallerkenen, før den kommer ud.
</details>
</div>

### Formler

### Stokes' lov (tyngde)
```
V_g = d² · (ρ_p – ρ_v) / (18 · η) · g

d   = partikeldiameter (m)
ρ_p = partiklens massefylde, ρ_v = væskens massefylde (kg/m³)
η   = dynamisk viskositet (kg/m·s)
g   = 9,81 m/s²
```

### I centrifugen
```
ω = 2π · n / 60          (n i o/min)
a = r · ω²
Z = r · ω² / g           separationsfaktor
V = d² · Δρ / (18 · η) · r · ω² = V_g · Z
```

## Eksempel

Settlingstank: d = 8 µm, Δρ = 50 kg/m³, η = 10⁻³ kg/m·s. Centrifuge: r = 0,2 m, n = 5000 o/min. Find V_g, ω, Z og V.

<details markdown="1"><summary>Vis udregning</summary>

- V_g = (8·10⁻⁶)² · 50 / (18 · 10⁻³) · 9,81 = **1,75 · 10⁻⁶ m/s**.
- ω = 2π · 5000/60 = **523,6 rad/s**.
- Z = 0,2 · 523,6² / 9,81 ≈ **5590**.
- V = V_g · Z ≈ **0,0098 m/s**. Forholdet V/V_g ≈ 5600.
</details>


## Emne: Kølevandssystemer
Side: noter/forb/koelevand.html
Centralkølesystemet med søvand, LT- og HT-kreds, ekspansionstanken, vandbehandling og typiske fejl.

### Noter

> **Kilder**
> K40, K26 (kun figurer) · JW s. 215–232 · Lektion 37–38

Store skibe bruger et **centralkølesystem**: søvand køler et lukket ferskvandssystem gennem en varmeveksler, så motoren aldrig møder korrosivt havvand.

## Søvandssystemet (SW)

1. **Søkiste** med høj og lav indsugning. Den høje bruges i havn, så mudder ikke suges ind. Kan renses med trykluft og damp.
2. **Søfilter** (2–4 mm) fjerner større ting, ikke alger og småpartikler. Beskytter pumper og varmevekslere.
3. **Søvandspumper:** 2 hovedpumper og 1 aux, centrifugalpumper. Dårlig sugeevne, så de placeres under vandlinjen ("druknet").
4. **Varmevekslere:** ferskvand, damp/kondens, dieselgeneratorer.
5. **3-vejsventil** (setpunkt 20 °C) recirkulerer varmt vand. Mere last → mindre recirkulation, mere vand over bord og ind fra havet.

Alternativ: frekvensstyret søvandspumpe (VSD) uden recirkulation. Tommelfingerregel: vandhastighed over 1 m/s, så faststof ikke bundfælder.

- **Kavitation:** lokalt lavt tryk → dampbobler → de kollapser → trykbølger ødelægger metallet. Tegn: støj og vibrationer. Sker lettere i varmt vand.
- **Pladevarmeveksler:** plader spændt sammen med pakninger, der adskiller medierne. Titanium mod korrosion. Stor overflade, lavt vedligehold. Renses med vand og kemikalier efter manualen. Bruges mere end den dyrere rørveksler.

## Ferskvandssystemet (FW)

| Kreds | Temperatur | Køler | Hvorfor |
|---|---|---|---|
| Lavtemperatur (LT) | 20–30 °C | Kamakselolie, smøreolie, skylleluftkøler, luftkompressorer | Olien skal have rette viskositet og ikke nedbrydes termisk. Kold skylleluft = højere massefylde og fyldningsgrad. Kompressorer: nær-isoterm kompression (mindst energi) |
| Højtemperatur (HT) | 80–90 °C | Cylinderforing, topstykke, udstødningsventil | Beskytter ståldele og cylinderolie. Høj temperatur = mindre varmetab (bedre termisk virkningsgrad) og små varmespændinger i foringen. Undgår kondensation af svovlsyre |

**Vejen:** ferskvandskølere → LT-pumper → oliekølere og skylleluftkøler → deling: retur til kølerne, eller via 3-vejsventil som opspædning til HT-kredsen → HT-pumper → motor → aflufter og ekspansionstank → retur. Skylleluftkøleren passerer ofte dugpunktet, så store mængder kondensvand skal drænes.

## Ekspansionstanken

- Optager vandets udvidelse og sammentrækning ved stop, halv og fuld last.
- Buffer, der genfylder ved tab.
- Langsom afluftning af udskilt luft.
- Påfyldning og kemikalietilsætning.
- **Placeret højt:** luften samles her, og det statiske tryk på pumpernes sugeside forhindrer kavitation.

Der er intet filter i det lukkede FW-system. Vandet er ofte kondensat eller demineraliseret vand fra ferskvandsgeneratoren, tilsat additiver.

- **Flowretning:** kølevandet tilføres nederst i foringen og strømmer op. Varmt vand og udskilt luft søger opad. Modsat retning ville fange luftbobler og give lokal overophedning.
- **Stempelkøling:** stempelringene leder noget varme til foringen, men hovedkølingen er intern stempelkøling med olie.

## Vandbehandling: problemer ved for lidt

- Korrosion ved lav pH.
- Kalkaflejringer (hårdt vandværksvand).
- Olieemulgering → slamlag → dårlig varmeledning, overophedning.
- Iltkorrosion → grubetæring.
- Biologisk forurening → syre → korrosion.

## Typiske fejl og konsekvenser

| Fejl | Virkning |
|---|---|
| Luft i systemet | Hæmmer flow → ringe køling, rivning og revner. Udstødningsgas i vandet udløser alarm ved ekspansionstanken |
| For lav kapacitet | Lukkede ventiler, kavitationsskadet impeller, forurening → lavere flow og varmeoverførsel |
| Kontaminerede kølere | FW-side: korrosionslag. SW-side: silt, sand, rurer (Balanus) → lavere varmetransmission |
| Mangelfuld køling | Kryb, rivning, fastsiddende stempel. Nedbrudt olie → kulstof og ringklæbning. Snavset luftkøler → højere temperaturer i hele forbrændingen |

**Forvarmning:** store motorer forvarmes før start efter længere stop (med hjælpemotorernes kølevand eller damp). Ved kortere stop (fx 24 timer) holdes de varme. Stilstandstemperatur 50–60 °C, driftstemperatur op mod 90 °C. Lasten øges også kun langsomt.

<div class="genkald" markdown="1">
### Test dig selv

1. Tegn centralkølesystemet med SW, LT og HT.
2. Hvorfor er der to temperaturkredse?
3. Hvorfor sidder ekspansionstanken højt?
4. Hvorfor strømmer vandet nedefra og op i foringen?

<details markdown="1"><summary>Svar</summary>

1. Søkiste → filter → SW-pumper → centralkøler → over bord (med recirkulation). FW: centralkøler → LT-pumper → olie- og skylleluftkølere → 3-vejsventil → HT-pumper → motor → ekspansionstank → retur.
2. Olie og skylleluft skal være kolde (viskositet, massefylde), mens motorens ståldele skal være varme (mindre varmetab, små spændinger, ingen svovlsyrekondensation).
3. Luften samles der, og vandsøjlen giver statisk tryk på pumpernes sugeside, så de ikke kavitererer.
4. Varmt vand og luft stiger op. Strømmer vandet nedad, fanges luftbobler, og der opstår lokal overophedning.
</details>
</div>

### Formler

```
p = ρ · g · H        statisk tryk fra væskesøjlen (fx ekspansionstankens højde)
```


## Emne: Skibskedler og WHR
Side: noter/forb/kedler.html
Udstødskedel og hjælpekedel, kedeltyper, regulering af dampproduktionen, kedelsystemet med Waste Heat Recovery og damptabellen.

### Noter

> **Kilder**
> K22 · Lektion 43–44

Udstødskedlen udnytter spildvarmen i udstødningsgassen under sejlads. Hjælpekedlen (HFO- eller slamoliefyret) leverer varmen, når motoren står stille, fx i havn.

## Kedeltyper

| Type | Hvad er i rørene | Kendetegn |
|---|---|---|
| Vandrørskedel | Vand og damp | Sektioner: economiser, fordamper, evt. overheder. Større kapacitet. Har ingen egen beholder, men bruger hjælpekedlens |
| Røgrørskedel | Røggas | Vandkammer. Sjældent overhedning (kan tilføjes som rørslange) |
| Kombi- eller kompositkedel | Begge dele | Én kedel med udstødsgasdel og oliebrænder. Ofte på mindre skibe |

## Udstødskedlen

Gassen efter turboladeren er 250–300 °C. Den må **højst køles til 140–150 °C**, ellers kondenserer svovlsyredampe og æder skorstenen. Varmen under denne grænse er et tab.

Tilført effekt beregnes på røggassiden. Samme formel bruges pr. sektion: overheder (t_ind → t_y), fordamper (t_y → t_x) og economiser (t_x → t_ud). Nyttig effekt beregnes på vand- og dampsiden. Tabet skyldes udstråling til omgivelserne.

## Regulering

Setpunktet er damptemperaturen ud af kedlen. Effekten fra gassen kan ikke reguleres, for den følger motorlasten.

1. **Bypass-spjæld** leder en del af røggassen uden om hedefladen.
2. **Luk for røggas** til nogle rør (røgrørskedel).
3. **Luk for vand** til nogle rør (vandrørskedel).
4. **Kondensér overskudsdamp** i en dampkondensator (kræver ekstra pumpeeffekt til kølevand).

Metode 1–3 regulerer arealet A i varmetransmissionsformlen. Effekten følger A ligefrem proportionalt.

**Rensning:** belægninger (kulstof, aske) sænker U. Under drift: sodblæsning med damp, eller en væske, der fordamper og får belægningen til at trække sig sammen og knække af. Under stop: højtryksrenser og børster.

## Hjælpekedlen

Olie og luft fyres ind i et brændkammer (helst fuldstændig forbrænding, så flammen ikke rører metallet). Røggassen passerer **pinrør**: vandrør med påsvejste ståltappe, der giver større areal A og mere turbulens (højere U).

h_i er nedre brændværdi (svær at kende for slamolie). Luftens varmeindhold ses der bort fra. Tab: røggastab (størst), udstråling og uforbrændt.

## Kedelsystemet og WHR

1. **Fødevandstank** samler kondensat fra forbrugere og turbine.
2. Pumpes til udstødskedlens **economiser** → lige under mætningstemperatur.
3. Til hjælpekedlens **separeringsbeholder**: vand i bunden (h′), tør mættet damp i toppen (h″).
4. **Cirkulationspumpe** sender vand til udstødskedlens **fordamper** → vand/damp-blanding retur til beholderen.
5. Damp til forbrugere, eller til **overhederen** → dampturbine → kondensator (havvand) → kondensat retur.

Ved stort forbrug river dampen dråber med: tørhedsgrad x ≈ 98–99 %, altså våd damp (h_x), ikke h″.

**WHR (Waste Heat Recovery):** overskudsdampen driver en turbine i stedet for at blive kondenseret væk. Den mekaniske effekt bruges i en generator (sparer olie i hjælpemotorer) eller på propelakslen (sparer olie i hovedmotoren).

## Damptabel: mættet vanddamp (bilag 1)

| p (bar) | t_m (°C) | h′ (kJ/kg) | h″ (kJ/kg) | r (kJ/kg) |
|---|---|---|---|---|
| 0,02 | 17,5 | 73,5 | 2533,6 | 2460,2 |
| 0,04 | 28,9 | 121,4 | 2554,5 | 2433,1 |
| 0,05 | 32,9 | 137,8 | 2561,6 | 2423,8 |
| 0,056 | 35,0 | 146,6 | 2565,4 | 2418,8 |
| 0,06 | 36,2 | 151,5 | 2567,5 | 2416,0 |
| 0,08 | 41,5 | 173,9 | 2577,1 | 2403,2 |
| 0,096 | 45,0 | 188,4 | 2583,3 | 2394,9 |
| 0,1 | 45,8 | 191,8 | 2584,8 | 2392,9 |
| 0,2 | 60,1 | 251,5 | 2609,9 | 2358,4 |
| 0,31 | 70,0 | 293,0 | 2626,9 | 2334,0 |
| 0,386 | 75,0 | 313,9 | 2635,4 | 2321,5 |
| 0,578 | 85,0 | 355,9 | 2652,0 | 2296,5 |
| 0,6 | 85,9 | 359,9 | 2653,6 | 2293,6 |
| 0,7 | 90,0 | 376,8 | 2660,1 | 2283,3 |
| 0,8 | 93,5 | 391,7 | 2665,8 | 2274,0 |
| 1 | 99,6 | 417,5 | 2675,4 | 2257,9 |
| 1,21 | 105,0 | 440,2 | 2683,7 | 2243,6 |
| 1,433 | 110,0 | 461,3 | 2691,3 | 2230,0 |
| 2 | 120,2 | 504,7 | 2706,3 | 2201,6 |
| 2,32 | 125,0 | 525,1 | 2713,1 | 2188,0 |
| 3 | 133,5 | 561,4 | 2724,7 | 2163,2 |
| 4 | 143,6 | 604,7 | 2737,6 | 2133,0 |
| 6 | 158,8 | 670,4 | 2755,5 | 2085,0 |
| 6,2 | 160,0 | 675,5 | 2756,7 | 2081,3 |
| 7 | 165,0 | 697,3 | 2762,0 | 2064,8 |
| 8 | 170,4 | 720,9 | 2767,5 | 2046,5 |
| 10 | 179,9 | 762,6 | 2776,2 | 2013,6 |
| 20 | 212,4 | 908,6 | 2797,2 | 1888,6 |
| 30 | 233,8 | 1008,4 | 2802,3 | 1793,9 |
| 40 | 250,3 | 1087,4 | 2800,3 | 1712,9 |
| 42 | 253,2 | 1101,6 | 2799,4 | 1697,8 |
| 44 | 256,1 | 1115,4 | 2798,3 | 1683,9 |
| 46 | 258,8 | 1128,8 | 2797,0 | 1668,3 |
| 48 | 261,4 | 1141,8 | 2795,7 | 1653,9 |
| 50 | 263,9 | 1154,2 | 2794,2 | 1639,7 |
| 60 | 275,6 | 1213,7 | 2785,0 | 1571,3 |
| 70 | 285,8 | 1267,4 | 2773,5 | 1506,0 |
| 80 | 295,0 | 1317,1 | 2759,9 | 1442,8 |

> **Trykfejl i kompendiet**
> Tabellen for overhedet damp (bilag 2, 2–200 bar og 140–600 °C) står i kompendiet. Den har et par tydelige trykfejl, fx 9 bar/200 °C = 2933 og 100 bar/560 °C = 3426. Interpolér fra nabocellerne der.

<div class="genkald" markdown="1">
### Test dig selv

1. Hvorfor må udstødningsgassen ikke køles under ca. 150 °C?
2. Tegn kedelsystemet med economiser, separeringsbeholder, fordamper og overheder.
3. Hvordan regulerer man dampproduktionen fra udstødskedlen?
4. Hvorfor bruger man h_x og ikke h″ ved stort dampforbrug?

<details markdown="1"><summary>Svar</summary>

1. Så kondenserer svovlsyredampe og tærer skorstenen og kedlen.
2. Fødevandstank → fødevandspumpe → economiser → separeringsbeholder. Cirkulationspumpe → fordamper → tilbage til beholderen. Damp fra toppen → forbrugere eller overheder → turbine → kondensator → fødevandstank.
3. Bypass-spjæld for røggassen, luk for gas eller vand til nogle rør (mindre areal A), eller kondensér overskudsdampen.
4. Dampen river vanddråber med, så den ikke er tør mættet. Med x ≈ 0,98–0,99 er entalpien lidt lavere end h″.
</details>
</div>

### Formler

### Udstødskedel
```
P_røg   = ṁ_røg · c_p,røg · (t_røg,ind – t_røg,ud)      c_p,røg ≈ 1,03–1,06 kJ/kg·K
P_kedel = ṁ_damp · (h_afg,oh – h_f)                     h_f = fødevandets entalpi
η_kedel = P_kedel / P_røg
Pr. sektion (vand/damp-siden):  P = ṁ · (h_afg – h_til)
```

### Hjælpekedel
```
P_brændstof = ṁ_brændstof · h_i                        h_i = nedre brændværdi
P_røgtab    = ṁ_røg · c_p,røg · (t_røg,ud – t_luft,ind)
P_kedel     = ṁ_damp · (h_afg – h_f)
η_kedel     = P_kedel / P_brændstof
```

### Varmetransmission og våd damp
```
Q   = U · A · Δt_m          U = varmetransmissionstal, A = areal
h_x = h′ + x · r            x = tørhedsgrad
```

## Eksempel

Udstødningsgas 20 kg/s køles fra 280 til 160 °C (c_p = 1,05 kJ/kg·K). Kedlen laver 0,9 kg/s damp ved 7 bar med x = 0,98. Fødevandet har h_f = 251 kJ/kg (60 °C). Find P_røg, h_x, P_kedel og η_kedel.

<details markdown="1"><summary>Vis udregning</summary>

- P_røg = 20 · 1,05 · (280 − 160) = **2.520 kW**.
- h_x = 697,3 + 0,98 · 2.064,8 = **2.720,8 kJ/kg** (7 bar fra tabellen).
- P_kedel = 0,9 · (2.720,8 − 251) = **2.223 kW**.
- η_kedel = 2.223 / 2.520 = **0,88**.
</details>


## Emne: Hydraulikventiler
Side: noter/forb/hydraulik.html
Trykbegrænsning og trykreduktion, bremseventilen, og 2-vejs, 3-vejs og variabel pumpe til mængderegulering, med fokus på energitab.

### Noter

> **Kilder**
> K18 · Hydraulik for driftsteknikere (LT) · Lektion 46–55

Hydraulikventiler deles i **trykbegrænsning**, **trykreduktion**, **bremseventiler** og **mængderegulering**. Alle virker principielt med en ventilkegle på et stempel, hvor olietrykket på den ene side holdes i balance af en justerbar fjeder.

## Trykventiler

| Ventil | Føler på | Ved stigende tryk | Placering |
|---|---|---|---|
| Trykbegrænsning (sikkerheds-, aflastnings-, chokventil) | Tilgangstryk | Åbner mere → mere flow til tank | Dræn fra hovedrør til tank, eller omløb fra tryk- til sugeside |
| Trykreduktion | Afgangstryk | Lukker mere → mindre flow | I hovedrøret (in line), med dræn ved fjederen |

Begge er **proportionalregulatorer**: trykket stiger lidt med flowet (en acceptabel afvigelse). Fjederspændingen bestemmer det tryk, der holdes.

## Bremseventil

- **Problem:** en byrde kan presse olien ud af cylinderen hurtigere, end pumpen kan fylde den anden side. Så bestemmer byrden sænkehastigheden ("man taber lasten"), og der kan opstå kavitation.
- **Løsning:** bremseventilen åbner først for drænet fra +-kammeret, når trykket i −-kammeret (via signalledning) overvinder fjederen. Løber byrden fra, falder trykket, og ventilen lukker.

## Mængderegulering

En hydraulikmotor eller -cylinder hastighedsreguleres kun via volumenstrømmen. Med en simpel drøvleventil bestemmer belastningen hastigheden: tungere byrde = højere tryk = mere dræn gennem trykbegrænsningen = lavere hastighed.

| | 2-vejs mængderegulering | 3-vejs mængderegulering | Pumpe med variabelt deplacement |
|---|---|---|---|
| Princip | Trykfaldet over drøvling A holdes konstant af ventil B i serie | Trykfaldet over A holdes konstant ved at dræne overskud fra pumpen til tank via B | Pumpen leverer præcis det nødvendige volumen |
| Pumpetryk | Altid max (trykbegrænsningens indstilling, fx 300 bar, selvom lasten kun kræver 100) | Kun det, belastningen kræver | Kun det, belastningen kræver |
| Energitab | Stort: i trykbegrænsningsventilen og i B | Mindre: tabet i drøvleventilen er væk, trykbegrænsningen er kun sikkerhed | Minimalt |
| Tilslutninger | 1 tilgang, 1 afgang | 1 tilgang, 1 afgang til cylinder, 1 til tank | – |
| Ulempe | Spild bliver til varme | – | Dyrere i anskaffelse og vedligehold |

**I 2-vejs:** stiger belastningen, stiger tilgangstrykket, og trykfaldet over A falder → B åbner mere → hastigheden fastholdes (næsten). Åbnes A mere, kræves større flow for samme trykfald → højere hastighed.

> **Energitab bliver til varme**
> Effekten afsat i en ventil er trykfald gange flow. Står pumpen på 300 bar, mens lasten kun kræver 100, går forskellen til varme i olien.

<div class="genkald" markdown="1">
### Test dig selv

1. Forklar forskellen på en trykbegrænsnings- og en trykreduktionsventil ud fra, hvad de føler på.
2. Hvorfor er 3-vejs mere energieffektiv end 2-vejs?
3. Tegn bremseventilens kredsløb.

<details markdown="1"><summary>Svar</summary>

1. Trykbegrænsning føler på tilgangstrykket og åbner til tank, når det stiger. Trykreduktion føler på afgangstrykket og lukker, når det stiger.
2. Pumpen arbejder kun mod det tryk, lasten kræver, i stedet for altid at stå på max. Overskuddet drænes ved lavt tryk.
3. Pumpe → retningsventil → +-kammer. −-kammer → bremseventil → tank, med en signalledning fra +-siden, der åbner bremseventilen mod fjederen.
</details>
</div>

### Formler

```
P = Δp · Q          effekt afsat i en ventil (bliver til varme)
                    Δp i Pa, Q i m³/s → P i W
                    1 bar = 10⁵ Pa,  1 l/min = 1/60.000 m³/s
```

## Eksempel

En 2-vejs mængderegulering: pumpen står på 300 bar, lasten kræver 100 bar, og flowet er 40 l/min. Hvor stor effekt går tabt i ventilerne?

<details markdown="1"><summary>Vis udregning</summary>

Δp = 200 bar = 2 · 10⁷ Pa. Q = 40/60.000 = 6,67 · 10⁻⁴ m³/s.
P = 2 · 10⁷ · 6,67 · 10⁻⁴ = **13.300 W ≈ 13,3 kW**, som bliver til varme i olien.
</details>


## Emne: Regulering og omdrejningsregulator
Side: noter/forb/regulering.html
P- og PI-regulatoren forklaret med vandtårnet og den hydrauliske omdrejningsregulator, varig afvigelse og hvorfor parallelkoblede generatorer skal have speeddroop.

### Noter

> **Kilder**
> K16 (Woodward-regulatoren kun som figurer) · Lektion 56

En regulator sammenligner **setpunkt** (ønskeværdi) med **øjebliksværdi** (indgangssignal) og giver et udgangssignal, der påvirker processen. P-regulatoren efterlader en varig afvigelse. PI-regulatoren fjerner den.

Eksempler: radiatortermostaten (holder 21 °C) og en generators drivmotor, der øger brændstoffet, når belastningen sænker omdrejningstal og frekvens.

## P-regulator (proportional)

**Vandtårnet:** en svømmer (W) styrer via en vægtstang X–Y–Z tilgangsventilen. Stiger forbruget, falder vandstanden, og ventilen åbner mere, indtil tilgang = afgang. Men det sker på et **lavere niveau**.

- **Varig afvigelse:** P-regulatoren kan ikke holde værdien 100 % konstant, kun inden for et interval. Ventilen kan kun stå mere åben, hvis vandstanden står lavere.
- **Forstærkning** = ZY/YX. Flyttes Y mod højre, bliver afvigelsen mindre, men risikoen for ustabil regulering (svingninger) større.
- Flyttes Y lodret, ændres setpunktet.
- Det er den mest anvendte regulatortype.

**Hydraulisk omdrejningsregulator:** svingklodser presser med centrifugalkraften mod en fjeder (11). Falder omdrejningstallet (mere last), presser fjederen punkt 1 ned → glideren (13) går ned → trykolie løfter stemplet i cylinder (6) → mere brændstof → punkt 3 op → glideren tilbage i midtstilling. Resultat: lidt lavere omdrejningstal end før (varig afvigelse).

## PI-regulator

I-delen bliver ved med at regulere, til afvigelsen er væk. Den kan ikke bruges alene, da den pendler.

**Opbygning:** en oliefyldt cylinder (8) på stempelstangen, en fjeder (10) og en drøvleventil (9). Efter P-reaktionen presser fjederen olien langsomt gennem ventil 9, så punkt 3 sænkes gradvist → mere brændstof → omdrejningstallet stiger, indtil vægtstangen igen er vandret. **Ingen varig afvigelse.** Fjederspændingen i (11) er setpunktet.

## Statik og speeddroop

| Drift | Indstilling | Hvorfor |
|---|---|---|
| Én generator alene | Isokron (PI uden droop): konstant frekvens ved alle laster | Ingen lastdeling nødvendig |
| Flere generatorer parallelt | Speeddroop: højere last → lavere setpunkt | Til en bestemt frekvens hører en bestemt last. Uden droop fordeles lasten tilfældigt, og en generator kan blive aflastet og udkoble på retureffekt |

Statikken viser sammenhængen mellem belastning og omdrejningstal. Frekvensen finjusteres manuelt.

> **Kobling til EL2**
> Det samme ses i laboratorieøvelsen om synkronisering og paralleldrift: frekvensstatikken bestemmer, hvordan den aktive effekt fordeler sig, når en generator kobles fra.

<div class="genkald" markdown="1">
### Test dig selv

1. Forklar varig afvigelse med vandtårnet.
2. Hvad sker der ved for høj forstærkning?
3. Hvorfor skal parallelkoblede generatorer have speeddroop?
4. Hvorfor kan en I-regulator ikke bruges alene?

<details markdown="1"><summary>Svar</summary>

1. Ventilen åbnes af, at svømmeren synker. For at holde ventilen mere åben (større forbrug) skal vandstanden blive stående lavere.
2. Regulatoren overreagerer, og værdien svinger omkring setpunktet (ustabil regulering).
3. Med droop hører en bestemt last til en bestemt frekvens, så lasten fordeles fast mellem maskinerne. Uden droop kan én maskine tage al lasten, og en anden kan gå i retureffekt.
4. Den reagerer langsomt og bliver ved, til afvigelsen er væk, så den skyder over og pendler.
</details>
</div>


## Emne: Starteluft og motorstart
Side: noter/forb/starteluft.html
Startmetoder, start med direkte trykluft, starteluftventilen, sikkerhed mod utilsigtet start, Kongsberg-systemet og manøvresystemet.

### Noter

> **Kilder**
> K40.5 · JW s. 168–178 · Lektion 59

Ved start skal krumtapakslen i rotation, så kompressionen opvarmer luften nok til at antænde brændstoffet. En kold cylinder tager varme fra luften, så der indsprøjtes først, når delene er varmet op.

**Startmetoder:** elektrisk startmotor, luftmotor, spændt fjeder (hånd eller hydraulik), håndsving (små motorer) og direkte trykluft i cylinderen (store motorer). Kritiske motorer (redningsbåd, nødgenerator) har flere uafhængige metoder.

## Start med direkte trykluft

- Trykluft (ca. 40 bar) ledes gennem en starteluftventil i topstykket ind på stempeltoppen.
- Kun stempler på vej ned i arbejdsslaget får luft, og kun til de nærmer sig BDC. Det styres af **starteluftfordeleren**.
- **Starteluftventilen:** kegle og stempel med stor diameter. En fjeder holder den lukket, når rummet over stemplet er trykløst. Styreluft åbner den.

## Sikkerhed

| Element | Funktion |
|---|---|
| Hoved-starteluftventil | Lukkes manuelt før arbejde på motoren og blokerer start. "Auto", når motoren må startes |
| Tørnegear | Fastlåser krumtapakslen (skruen kan drejes af bølger, både, is) og drejer den langsomt ved inspektion. Start med indkoblet tørnegear = totalhavari. En pneumatisk sikring forhindrer det |
| Indikatorhaner | Åbnes efter stop ved længere stilstand, så intet tryk kan opbygges |
| Kontraventil i hovedrør | Hindrer forbrændingsgas (fra en utæt starteluftventil) i at nå startelufttankene |
| Overtryksventil | Åbner ved for højt tryk i hovedfordelingsrøret |

> **Før start**
> Giv starteluft med reduceret tryk og åbne indikatorhaner. Se efter udsprøjtende væske (væske på stempeltoppen kan blokere og give hydraulisk lås). Luk hanerne. **Slow turning:** reduceret tryk, til krumtappen har drejet én omgang, derefter fuldt tryk. Ingen rotation inden for en given tid → start afbrydes, og der gives alarm.

## Kongsberg-systemet

- 3 kompressorer: 2 hovedkompressorer og 1 nødkompressor (fra nødstrømtavlen).
- 2-trins kompression med mellemkøling (LT-ferskvand). Det sparer energi.
- 2 startelufttanke forsyner hoved- og hjælpemotorer med starte- og manøvreluft.
- Kondensvand skal drænes regelmæssigt, ellers falder luftkapaciteten.
- **Søfartsstyrelsens krav:** reversible motorer 12 starter uden påfyldning, ikke-reversible 6. Reversible motorer skal kunne starte i begge retninger under manøvrering, så de skal bruge dobbelt så mange.

## Manøvresystemet

Starter motoren og skifter omdrejningsretning (frem/bak). Ved reversering stoppes motoren først og startes i modsat retning. Det bruger meget starteluft.

1. Main starting valve (luft ved start).
2. Slow turning valve (luft ved slow turning).
3. Kontraventil.
4. Overtryksventil.
5. Pneumatisk tørnegear-sikring.
6. Komponent, der ændrer indsprøjtningstidspunktet ved reversering.

Udstødningsventilernes trykluft til lukkefunktionen leveres også fra manøvresystemet. Følg altid fabrikantens opstartsprocedure.

<div class="genkald" markdown="1">
### Test dig selv

1. Forklar starteluftventilens virkemåde.
2. Nævn fem sikkerhedsforanstaltninger mod utilsigtet start.
3. Hvorfor kræver reversible motorer dobbelt så mange starter?
4. Hvorfor slow turning før start?

<details markdown="1"><summary>Svar</summary>

1. Fjederen holder keglen lukket. Når fordeleren sender styreluft til rummet over stemplet, presses ventilen op, og startluften strømmer ind på stempeltoppen.
2. Lukket hoved-starteluftventil, indkoblet tørnegear med pneumatisk sikring, åbne indikatorhaner, kontraventil i hovedrøret, overtryksventil (plus spærring i manøvresystemet).
3. De skal kunne stoppe og starte i modsat retning under manøvrering, og hver reversering bruger en start.
4. For at opdage væske i cylindrene ved lavt tryk, før fuldt starttryk kan give hydraulisk lås og havari.
</details>
</div>


## Emne: Eksamen og formelsamling
Side: noter/forb/eksamen.html
Sådan foregår den mundtlige prøve, hvad du skal kunne efter læringsmålene, studieplanens emner og kilder, hele formelsamlingen og huller i materialet.

### Noter

M5 Forbrændingsmotoranlæg (10 ECTS) giver grundlæggende indsigt i drift af forbrændingsmotoranlæg og hjælpesystemer: energiomsætning, drift, sikkerhed, økonomi og miljø.

## Eksamen

- Individuel mundtlig prøve på 20 minutter, uden forberedelsestid, med kendte spørgsmål ud fra læringsmålene og simulatorøvelserne.
- Hjælpemidler: lommeregner og formelsamling. 7-trinsskala, intern bedømmelse.
- **Forudsætning for eksamen:** obligatoriske opgaver (simulatorøvelse B, C, D og E = obligatorisk opgave 1–4) afleveret og godkendt, samt deltagelse i ekskursioner (fx Everllence PrimeServ, Diesel House, skibsbesøg).

> **Til den mundtlige prøve**
> Øv dig i at tegne systemerne fra hukommelsen (brændstof, smøreolie, kølevand, kedel, starteluft) og forklare dem højt på 3–4 minutter. Brug "Test dig selv"-spørgsmålene under hvert emne som eksamensspørgsmål.

## Læringsmål

**Viden og forståelse, du skal kende:**

- Energiomsætningen fra brændstof til akseleffekt: kemiske reaktioner, termodynamik, forbrug, emissioner, virkningsgrader.
- Hjælpesystemerne: smøreolie, kølevand, starteluft, forbrændingsluft, turbolader, udstødningsgas og brændselsolie (opbygning, virkemåde, betjening, fejlsøgning, vedligehold).
- Arbejdsprincip: luftskifte, trunk, krydshoved, trykladning.
- Oliers oprindelse, fremstilling, egenskaber og miljøpåvirkning.
- Motorens opbygning: stempel, plejlstang, krumtap, topdæksel med ventiler.
- Udstødningsgaskedel, brændstofindsprøjtningssystemer, tegningsforståelse, hydraulik- og pneumatiksystemer.

**Færdigheder, du skal kunne:**

- Analysere og bedømme forbrændingsprocessen.
- Beregne nøgletal: effekt, middeltryk, forbrug, emission, virkningsgrader, varmegenvinding.
- Starte, drive og evaluere et simuleret dieselmotoranlæg (Kongsberg).
- Analysere anlæg ud fra konstruktions- og procestegninger.
- Lave simple hydrauliske beregninger.

**Litteratur:** Skibsmotorlære 4. udg. (Jørn Wetterberg, JW) · Hydraulik for driftsteknikere 4. udg. (Leif Terkelsen, LT) · Motorlære Kompendium v2.6 (Michael Winther, MW) · Kompendier (K) · Opgavesamlinger.

## Emner og kilder i studieplanen

| Emne | Lektion | Kilde |
|---|---|---|
| Motorprincipper (diesel/otto, 2-/4-takt) | 2 | JW s. 52–63, 69–73 |
| Brændstof, flydende og gas | 3–5 | MW kap. 1 |
| Smøreolie (teori) | 6 | MW kap. 2 |
| Luftforbrug og luftoverskud | 7–8 | MW kap. 3 |
| Motoropbygning 4-takt / 2-takt | 9–12 | JW s. 7–51, K50.5, K50.1, K50.2 |
| Motorens ydelse, effektiv ydelse | 13–17 | MW kap. 4 |
| Teoretisk kredsproces (Seiliger) | 18 | MW kap. 5 |
| Forbrændingsprocessen | 21 | K04, K12, K24 |
| Energifordeling, Sankey | 22–23 | MW kap. 6–7 |
| Bedømmelse af forbrænding og fejl | 25 | K24.1 |
| Brændstofpumpe og -systemer | 27, 29–30 | K50.4, K40.4, JW s. 95–119 |
| Pumper og kompressorer | 28 | K15 |
| Smøreoliesystemer | 33–34 | K27, K40.3, JW s. 201–214 |
| Centrifuger | 35 | K31 |
| Kølevandssystemer | 37–38 | K26, K40, JW s. 215–232 |
| Turboladning | 39–40 | K30, JW s. 63–68 |
| Emissioner | 41–42 | MW kap. 8 |
| Udstødskedler og WHR | 43–44 | K22 |
| Hydraulik | 46–55 | LT, K18 |
| Omdrejningsregulering | 56 | K16 |
| Common rail | 58 | K29, JW s. 120–126 |
| Starteluft og motorstart | 59 | K40.5, JW s. 168–178 |

## Huller i materialet

Flere kompendier består kun af figurer, så deres indhold mangler i noterne og skal tilføjes fra figurerne eller bogen.

| Kompendium | Status | Hvor finder jeg det |
|---|---|---|
| K50.2 Krydshovedmotor komponenter | Kun billeder | Figurerne i kompendiet, JW s. 7–51 |
| K50.4 Brændstofpumpe | Kun billeder | JW s. 101–119 |
| K27 Oliesmøring | Kun billeder (teorien står i K40.3) | JW s. 201–214 |
| K26 Vandbehandling af kølevand | Kun billeder (MAN-manual) | K26-MAN |
| K16 Woodward-regulator | Beskrivelse og principtegning kun som billeder | Kompendiets sidste sider |
| K31 interface-formel | Formlen for væsketryk i skålen er kun en figur | Figuren i K31 |
| Emner uden kompendium | Motorprincipper, brændstof og olier, luftforbrug, ydelse, Seiliger, energifordeling, emissioner, hydraulikpumper, -motorer og -cylindre | MW kap. 1–8, LT |

### Formler

Alle formler fra kompendierne samlet ét sted. Forklaringerne står under hvert emne.

### Forbrænding og moment
```
C + O₂ → CO₂          4H + O₂ → 2H₂O
M = F · a             Effekt = M · ω          ω = 2π·n / 60
```

### Pumper og tryk
```
Q = D · n             D = deplacement pr. omdrejning
p = ρ · g · H         H = væskesøjlens højde
```

### Turbolader (G = gas, A = luft)
```
P_T    = ṁ_G · (h₁,T – h₂,T) = ṁ_G · c_p,G · (t₁,T – t₂,T)
P_is,T = ṁ_G · (h₁,T – h₂,is,T)            η_is,T = P_T / P_is,T
P_C    = ṁ_A · (h₂,C – h₁,C) = ṁ_A · (h₂,is,C – h₁,C) / η_is,C
P_is,C = ṁ_A · (h₂,is,C – h₁,C)            η_is,C = P_is,C / P_C
η_m    = P_C / P_T                         η_tot  = P_is,C / P_is,T
```

### Centrifuger
```
V_g = d² · (ρ_p – ρ_v) / (18 · η) · g      d i m, η i kg/m·s
a   = r · ω²       Z = r · ω² / g          V = V_g · Z
```

### Kedler
```
P_røg       = ṁ_røg · c_p,røg · (t_ind – t_ud)       c_p,røg ≈ 1,03–1,06 kJ/kg·K
P_kedel     = ṁ_damp · (h_afg – h_f)                 h_f = fødevand
η_kedel     = P_kedel / P_tilført
P_brændstof = ṁ_brændstof · h_i                      h_i = nedre brændværdi
P_røgtab    = ṁ_røg · c_p,røg · (t_røg,ud – t_luft,ind)
Q           = U · A · Δt_m
h_x         = h′ + x · r                             x = tørhedsgrad
```

### Hydraulik
```
P = Δp · Q            effekt afsat i en ventil
```

Formler til ydelse, middeltryk, fyldningsgrad, brændværdi, luftforbrug, energifordeling og emissioner står i Michael Winthers Motorlære Kompendium (MW kap. 1–8), ikke i disse kompendier.


## Emne: Eksamen 2026
Side: noter/forb/eksamen2026.html
Alle 30 prøvespørgsmål til den mundtlige eksamen med underspørgsmål. Læs spørgsmålet, svar selv højt, og tryk så for at se svaret.

### Kort

## 1 · Motorprincipper
sider: 3, 4

### 1.1 Beskriv forbrændingsmotorers arbejdsprincipper (Diesel/Otto, To-takt/firtakt)

| | Otto | Diesel |
|---|---|---|
| Indsuget og komprimeret | Blanding af luft og brændstof | Kun luft |
| Tænding | Ekstern (tændrør) | Selvantændelse i den varme luft |
| Kompressionsforhold, typisk | 8–12 | 12–22 |
| Idealiseret varmetilførsel | Ved konstant volumen | Ved konstant tryk (i praksis begge: Seiliger) |
| Ydelsesregulering | Blandingsmængde (spjæld) | Brændstofmængde |

**Firetakt:** Indsugning, kompression, arbejde og udstødning. Én arbejdsproces tager to omdrejninger. Ventiler styrer gasskiftet (Figur 1).

**Totakt:** Én arbejdsproces pr. omdrejning. Gasskiftet sker omkring nederste dødpunkt (ND) gennem skylleporte i foringen og udstødsventil i toppen, altså længdeskylning (Figur 2). Det kræver skylleluft med overtryk.

### 1.2 Beskriv sekvenserne (kompression, tænding, forbrænding og udstødning) for Diesel/Otto, To-takt/firtakt motoren

**Firetakt:**

1. Indsugning (OD→ND): indsugningsventilen er åben. Diesel suger luft, Otto suger blanding.
2. Kompression (ND→OD): ventilerne er lukkede, og tryk og temperatur stiger. Lige før øverste dødpunkt (OD) tænder gnisten (Otto), eller brændstoffet indsprøjtes (Diesel).
3. Arbejde (OD→ND): forbrænding omkring OD og derefter ekspansion, som driver stemplet ned.
4. Udstødning (ND→OD): udstødsventilen åbner før ND, og stemplet skubber røggassen ud. Ventiloverlap ved OD skyller kompressionsrummet.

**Totakt:**

1. Opadgående slag: skylleportene dækkes, udstødsventilen lukker, og luften komprimeres. Tænding eller indsprøjtning sker lige før OD.
2. Nedadgående slag: forbrænding og ekspansion. Udstødsventilen åbner før ND (blowdown), derefter frilægges skylleportene, og frisk luft skyller røggassen ud.

I en totakts Ottomotor tilføres gassen efter skylningen eller sammen med luften.

### 1.3 Beskriv temperaturstigning og trykstigning igennem takterne og vurder betydningen for motorens effektivitet

Vejledende værdier for en turboladet dieselmotor:

| Tilstand | Tryk | Temperatur |
|---|---|---|
| Start kompression | 2–5 bar | 40–80 °C |
| Slut kompression | 100–180 bar | 500–700 °C |
| Forbrænding (maks.) | 150–230 bar | 1500–2000 °C |
| Udstødsventil åbner | 8–15 bar | 700–900 °C |
| Efter udstødsventil | ca. ladetryk | 300–450 °C |

```
p₂ = p₁ · ε^κ        T₂ = T₁ · ε^(κ−1)        η_Otto = 1 − 1 / ε^(κ−1)
```

Højt kompressionsforhold og høj forbrændingstemperatur giver stor temperaturforskel og dermed høj termisk virkningsgrad. Grænserne er materialestyrke, termisk belastning, NOx-dannelse og for Otto bankning.

### 1.4 Beskriv energiomdannelse fra kemisk energi i brændstoffet til et mekanisk arbejde i form af rotationsbevægelse på krumtapakslen

1. Kemisk energi i brændstoffet frigøres som varme ved forbrændingen: Q = ṁ · hn.
2. Varmen øger gassens tryk og temperatur.
3. Trykket giver en kraft på stemplet: F = p · A.
4. Kraften udfører arbejde under ekspansionen: W = ∫p dV (indiceret arbejde).
5. Plejlstang og krumtap omsætter den frem- og tilbagegående bevægelse til rotation: M = Ft · r.
6. Effekten på akslen er P = M · 2π · n.

Undervejs tabes energi til udstødsgas, kølevand, smøreolie og stråling (termiske tab) samt friktion og drevne hjælpemaskiner (mekaniske tab).

### 1.5 En motors slagvolumen er 1 m³ og dens kompressionsforhold (epsilon) er 11. Beregn motorens kompressionsvolumen og cylindervolumen

```
ε = (Vs + Vc) / Vc   ⇒   Vc = Vs / (ε − 1) = 1 / (11 − 1) = 0,1 m³

Vcyl = Vs + Vc = 1 + 0,1 = 1,1 m³
```

## 2 · Flydende brændstof
sider: 5, 6

### 2.1 Forklar begrebet nedre brændværdi og beskriv hvordan det kan anvendes i forbrændingsmotorer

Nedre brændværdi (hn, hi) er den varme, 1 kg brændstof afgiver ved fuldstændig forbrænding, når røggassens vand forbliver damp. Den bruges, fordi vandet normalt ikke kondenserer i en motor.

Den indgår i tilført effekt, virkningsgrad og specifikt brændstofforbrug, og når forbrug sammenlignes mellem olier (korrektion til ISO-reference 42.700 kJ/kg).

```
P_tilført = ṁ_bf · hn          ηe = Pe / (ṁ_bf · hn) = 3600 / (be · hn)
```

I den sidste formel er be i kg/kWh og hn i kJ/kg. Bruges MJ/kg, skrives 3,6 i stedet for 3600.

### 2.2 Forklar formlen hi = hn = 1200·H + 337·C − 126·O + 93·S − 25·F

Formlen beregner nedre brændværdi i kJ/kg ud fra elementaranalysen. Bogstaverne er masseprocent.

- **H (brint)** og **C (kulstof)** giver det største bidrag. Brint giver ca. 3,5 gange mere pr. kg end kulstof.
- **S (svovl)** giver et lille positivt bidrag.
- **O (ilt)** trækker fra, fordi brændstoffet allerede er delvist iltet.
- **F (fugt)** trækker fra, fordi vandet skal fordampes og ikke brænder.

```
Eksempel: 85 % C, 12 % H, 2 % S og 1 % fugt
hn = 1200·12 + 337·85 + 93·2 − 25·1
   = 14.400 + 28.645 + 186 − 25 = 43.206 kJ/kg
```

### 2.3 Forklar hvad indholdet af vanadium hhv. cat-fines har af betydning for motorens drift, og herunder hvordan disse søges fjernet

**Vanadium** er kemisk bundet i olien. Ved forbrænding dannes vanadiumoxider, som sammen med natrium giver askeforbindelser med lavt smeltepunkt (fra ca. 500–600 °C). De klæber på udstødsventiler og turbine og giver højtemperaturkorrosion og belægninger. Vanadium kan ikke centrifugeres fra. Man begrænser skaden ved at vaske natrium (saltvand) ud i separatoren, holde ventiltemperaturen lav, bruge roterende ventiler og eventuelt magnesiumadditiv.

**Cat-fines** er hårde partikler af aluminium- og siliciumoxid fra katalytisk krakning. De giver slid på brændstofpumper, dyser, stempelringe og foringer. De fjernes ved bundfældning og dræning i settlingtank, centrifugering ved ca. 98 °C med lav gennemstrømning og finfiltrering. Specifikationen tillader her 80 mg/kg Al+Si. Før motoren bør der typisk højst være ca. 15 mg/kg.

### 2.4 En brændolie har ved 38 grader Celcius en densitet på 991,0 kg/m³. Beregn om denne olie vil leve op til kravene til RMG380 iht. specifikationen

Kravet er højst 991,0 kg/m³ ved 15 °C. Olien er målt ved 38 °C, så den skal regnes om til 15 °C. Den er tungere ved 15 °C.

```
ρ15 = ρ38 + 0,65 · (38 − 15) = 991,0 + 15,0 = 1006 kg/m³
```

**Nej.** 1006 > 991 kg/m³, så olien opfylder ikke RMG380. Den ligger inden for densitetskravet til RMK (1010).

> **Usikker** Korrektionen 0,65 kg/m³ pr. °C er en antaget standardværdi. Brug den værdi eller tabel, I har fået i undervisningen, hvis den er en anden.

### 2.5 Olien har en viskositet på 310 cSt ved 50 °C. Undersøg i vedstående diagram den laveste temperatur olien kan pumpes ved

Gå ind i diagrammet ved 50 °C mellem linjerne 180 og 380 cSt (tæt på 380). Følg en parallel linje op til pumpegrænsen ved ca. 1000 cSt, og aflæs temperaturen: **ca. 32–33 °C**.

I praksis holdes tanken lidt varmere, typisk omkring 40 °C, og mindst ca. 10 °C over flydepunktet.

> **Usikker** Aflæst på diagrammet, så tag et par grader med i begge retninger.

### 2.6 Forklar begrebet cetantal, og angiv hvad det har betydning for i motorens forbrænding

Cetantallet angiver brændstoffets tændvillighed målt mod referencebrændstoffer (cetan = 100).

- **Højt cetantal** giver kort tændingsforsinkelse, jævn trykstigning, rolig gang, bedre koldstart og mindre bankning.
- **Lavt cetantal** giver, at meget brændstof samles før antændelsen, med hård trykstigning og større mekanisk og termisk belastning.

For tunge olier vurderes tændkvaliteten med CCAI. Højere CCAI betyder dårligere tænding.

## 3 · Gasformige brændstoffer
sider: 7

### 3.1 Beskriv ud fra Figur 1 princippet for hhv. Otto, Dual fuel og Gas-diesel

**A – Otto (gnisttændt gasmotor):** Gas tilsættes luften ved indsugningen ved lavt tryk. Den magre blanding komprimeres og tændes af tændrør, ofte i et forkammer.

**B – Dual fuel:** Gas blandes med luften i indsugningen ved lavt tryk og komprimeres. En lille mængde pilotolie indsprøjtes nær OD, selvantænder og tænder gasblandingen. Motoren kan også køre på olie alene.

**C – Gas-diesel:** Kun luft komprimeres. Nær OD indsprøjtes pilotolie og gas under højt tryk (ca. 300 bar) direkte i cylinderen. Forbrændingen sker som i en dieselmotor med meget lille metanslip, men med højere NOx end Otto-princippet.

### 3.2 Beskriv fordele og ulemper ved at nogle gasmotorer kræver pilot-olie for at fungere

| Fordele | Ulemper |
|---|---|
| Kraftig og sikker tændkilde, stabil forbrænding af mager blanding | Ekstra brændstofsystem, pumper og dyser |
| Ingen tændrør | CO₂, partikler og evt. SOx fra olien |
| Brændstoffleksibilitet og backup på olie | To brændstoffer skal bunkres og opbevares |
| Velegnet til store cylindre | Risiko for tilstopning og koksning af pilotdyser |

### 3.3 Sammenlign anvendelsen af hhv. naturgas (CH₄) og ammoniak (NH₃) i relation til opbevaring, energitæthed (kJ/kg), arbejdsmiljø og -sikkerhed og skadelig udstødsgas

| | Metan / LNG | Ammoniak |
|---|---|---|
| Opbevaring | Flydende ved ca. −162 °C i isolerede tanke, boil-off skal håndteres | Flydende ved ca. −33 °C (1 bar) eller ca. 9 bar ved 20 °C; angriber kobber og zink |
| Energi pr. kg | ca. 50.000 kJ/kg | ca. 18.600 kJ/kg |
| Sikkerhed | Brand og eksplosion (5–15 vol.%), kvælning, kuldeskader | Giftig og ætsende selv i små koncentrationer; brændbar ca. 15–28 vol.%; kraftig lugt |
| Skadelig udstødsgas | CO₂ (lavere end olie), NOx, metanslip; næsten ingen SOx og partikler | Ingen CO₂ eller sod fra selve ammoniakken; NOx, N₂O og ammoniakslip; pilotolie giver lidt CO₂ |

### 3.4 Beskriv ved beregning hvor stort rumfanget af flydende metan skal være, hvis det skal have samme energimængde som en kubikmeter HFO

Tabel: flydende metan 425 kg/m³ og 50.000, ammoniak 700 kg/m³ og 12.000, HFO 980 kg/m³ og 42.000.

```
E_HFO = 1 m³ · 980 kg/m³ · 42 MJ/kg = 41.160 MJ

V_CH4 = 41.160 / (425 · 50) = 1,94 m³
```

Der skal altså ca. **1,94 m³** flydende metan til, uden isolering og tankgeometri.

> **Usikker** Tabellens enheder hænger ikke sammen. Den skriver MJ/m³, men 50.000 (metan) er en værdi i kJ/kg, mens ammoniaks 12.000 snarere passer til MJ/m³ (pr. kg ca. 18.600 kJ/kg). Her er 50.000 og 42.000 regnet som kJ/kg. Regnes tabellens enhed bogstaveligt, fås 42.000/50.000 = 0,84 m³, hvilket er fysisk urealistisk. Spørg eventuelt underviseren.

### 3.5 Beskriv forskellen på et brændstofs øvre og nedre brændværdi og hvorfor den øvre brændværdi kan være interessant for brændstoffer uden svovl

Øvre brændværdi medregner kondensationsvarmen fra vanddampen i røggassen. Nedre gør ikke.

```
hø = hn + r · (9H + F)        r ≈ 2500 kJ/kg      (H og F som massedele)
```

Uden svovl dannes ingen svovlsyre. Røggassen kan derfor køles under vandets dugpunkt uden alvorlig syrekorrosion, så kondensationsvarmen kan udnyttes i en kondenserende veksler. Metan har ca. 25 % brint, så gevinsten er omkring 11 %.

## 4 · Smøreolie
sider: 8, 9

### 4.1 Beskriv smøreprincipper for en totakts- og firetakts dieselmotor

Smøringen går gennem tre faser: **grænsesmøring** (metalkontakt, fx ved start og i dødpunkterne), **blandet/partiel smøring** og **hydrodynamisk smøring** (en oliekile adskiller fladerne helt). Friktionskoefficienten følger Stribeck-kurven med viskositet × hastighed / belastning. I lejet ligger akslen i bunden ved stilstand, løftes ved start og bæres af oliefilmen i drift.

**Totakt (krydshoved):** To adskilte systemer. Systemolie smører lejer og krydshoved og køler stemplet. Cylinderolie doseres gennem smørestudser i foringen og forbruges (total loss). Pakdåsen adskiller dem. Krydshovedlejet vipper kun og får derfor højt olietryk.

**Firetakt (trunk):** Ét fælles system. Tryksmøring af lejer, sprøjte- eller tryksmøring af cylinderen og olieskrabering til at fjerne overskud. Store motorer kan have ekstra cylindersmøring.

### 4.2 Beskriv hvilke funktioner smøreolien har i en totakts dieselmotor

- Mindske friktion og slid
- Køle stempelkrone og lejer
- Tætne mellem stempelringe og foring
- Neutralisere svovlsyre (cylinderolie med base number)
- Rense og holde forbrændingsrester svævende
- Beskytte mod korrosion og dæmpe stød
- Virke som hydraulikolie (ME-motorer: indsprøjtning og udstødsventil)

### 4.3 Beskriv krav til olier, filtrering og centrifugering og tilsætning af additiver

**Olier:** Korrekt viskositet (systemolie typisk SAE 30, cylinderolie SAE 50), termisk og oxidationsstabilitet, vandudskillende evne og BN tilpasset brændstoffets svovl. Systemolie har lavt BN (ca. 5–10), cylinderolie typisk 15–140.

**Filtrering:** Fuldstrømsfilter, ofte automatisk returskyllende (typisk 25–50 µm), og magnetfilter.

**Centrifugering:** Kontinuerligt i delstrøm ved ca. 85–95 °C og lav gennemstrømning, så hele oliemængden passerer flere gange i døgnet. Fjerner vand og partikler.

**Additiver:** Detergenter, dispergenter, alkaliske additiver (BN), antioxidanter, antislid, antiskum, korrosionsinhibitorer, VI-forbedrere og flydepunktsnedsættere.

### 4.4 Beskriv hvilke fysiske parametre, der er med til at definere begrebet viskositet og påvirke viskositetens størrelse

Viskositet er væskens modstand mod forskydning.

```
τ = F / A = η · dv/dy          ν = η / ρ
```

η er dynamisk viskositet (Pa·s), ν kinematisk viskositet (m²/s, 1 cSt = 1 mm²/s).

- **Temperaturen** påvirker mest: højere temperatur giver lavere viskositet. Viskositetsindekset angiver hvor meget.
- **Tryk** øger viskositeten.
- **Brændstof** i olien sænker den. **Sod, oxidation og vandemulsion** øger den.
- Olier med polymerer afhænger også af forskydningshastigheden.

### 4.5 I et leje udvikles 30 kW ved friktion. Olien tilgår med 45 °C, varmefylde 2 kJ/(kg·°C), massefylde 890 kg/m³, og der strømmer 10 tons olie pr. time. Beregn oliens temperatur ved afgang

```
ṁ = 10.000 / 3600 = 2,78 kg/s

Δt = Φ / (ṁ · c) = 30 / (2,78 · 2) = 5,4 °C

t_afgang = 45 + 5,4 = 50,4 °C
```

Massefylden skal ikke bruges, fordi flowet er opgivet i masse.

## 5 · Luftforbrug
sider: 10, 11

### 5.1 Beskriv metoden til beregning af luftforbrug ved afbrænding af brændstof (Lmin)

Man opstiller reaktionsligningerne for de brændbare stoffer:

| Reaktion | Ilt pr. kg stof |
|---|---|
| C + O₂ → CO₂ | 32/12 = 2,67 kg |
| 2H₂ + O₂ → 2H₂O | 32/4 = 8 kg |
| S + O₂ → SO₂ | 32/32 = 1 kg |

Ilt i brændstoffet trækkes fra, og luften har 23,2 masseprocent ilt (c, h, s, o er massedele):

```
O_min = 2,67c + 8h + s − o          L_min = O_min / 0,232   [kg luft/kg brændstof]
```

For dieselolie er Lmin ca. 14 kg/kg. Figuren viser forskellen: Otto har en homogen blanding, Diesel har brændstoffet koncentreret ved dysen i et overskud af luft.

### 5.2 Redegør for metoder til omregning af luftmasse til volumen

```
V = m · R · T / p,   R_luft = 287 J/(kg·K)        eller        V = m / ρ
```

Ved normaltilstand (0 °C, 1,013 bar) er ρ = 1,293 kg/m³. Alternativt bruges molvolumen 22,4 m³/kmol og M = 29 kg/kmol. T skal være i kelvin og p absolut.

### 5.3 Redegør for begrebet luftoverskud, dets betydning og metoder til måling og efterfølgende beregning af luftoverskud

```
λ = L_virkelig / L_min = ṁ_luft / (ṁ_bf · L_min)          λ ≈ 21 / (21 − O₂ [%])
```

Diesel kræver λ > 1 (typisk ca. 1,8–2,5 i cylinderen, højere i udstødningen på totaktsmotorer pga. skylleluft), fordi blandingen sker sent. For lidt luft giver sod, CO og høje temperaturer. For meget giver større røggastab.

**Måling:** O₂ (eller CO₂: λ ≈ CO₂max / CO₂) i tør røggas, eller måling af luft- og brændstofflow.

### 5.4 Det støkiometriske luftforbrug er 14 kg luft/kg brændstof. Efter forbrændingen er 28 kg luft i overskud i udstødningsgassen. Beregn luftoverskudskoefficienten og mængden af udstødningsgas pr. kg brændstof

```
λ = (14 + 28) / 14 = 3

m_røg = 1 + 42 = 43 kg pr. kg brændstof
```

Der ses bort fra aske.

## 6 · Firetakts dieselmotoren
sider: 12, 13

### 6.1 Navngiv de mest gængse hovedkomponenter i 4-takts dieselmotoren, samt angiv deres hovedfunktion

| Komponent | Hovedfunktion |
|---|---|
| Bundramme og bundkar | Bærer krumtapakslen og samler smøreolien |
| Motorstativ/blok | Bærer cylindrene og optager kræfterne |
| Krumtapaksel og hovedlejer | Omdanner plejlkraften til drejningsmoment |
| Plejlstang og lejer | Forbinder stempel og krumtap |
| Stempel med stempelbolt og ringe | Overfører gaskraften og tætner |
| Cylinderforing | Glideflade og forbrændingsrummets væg; køles med vand |
| Topstykke | Lukker cylinderen; bærer ventiler, brændstofventil og starteluftventil |
| Indsugnings- og udstødsventiler | Styrer gasskiftet |
| Kamaksel, stødstænger og vippearme | Styrer ventiler og brændstofpumper |
| Brændstofpumpe og brændstofventil | Doserer, sætter tryk på og forstøver brændstoffet |
| Turbolader og ladeluftkøler | Øger luftmængden til cylinderen |
| Udstøds- og ladeluftreceiver | Fordeler gas og luft |

### 6.2 Beskriv stempelringenes funktion i en 4-takts dieselmotor

**Kompressionsringe** (1 i figuren): tætner mod gastrykket, leder varme fra stemplet til foringen og støtter oliefilmen.

**Olieskraberinge** (2): skraber overskydende olie af foringen og tilbage til bundkarret, så olieforbrug og koksdannelse begrænses.

### 6.3 Beskriv de forhold der adskiller trunk- og krydshovedmotor

| Forhold | Trunkmotor | Krydshovedmotor |
|---|---|---|
| Forbindelse | Plejlstang direkte til stemplet | Stempel – stempelstang – krydshoved – plejlstang |
| Sidekræfter | Optages af stempelskørtet mod foringen | Optages af glidesko og styreflader |
| Smøring | Fælles smøreolie | Adskilt system- og cylinderolie (pakdåse) |
| Typisk | Firetakt, middel/høj hastighed | Totakt, lav hastighed, lang slaglængde |
| Størrelse | Lav og kompakt | Høj og tung, høj virkningsgrad, tåler dårlig olie |

### 6.4 En 6-cylindret 4-takt trunkdieselmotor har slaglængde 0,6 m, boring 0,2 m og stempelmiddelhastighed 7 m/s. Beskriv hvordan du kan beregne kamakslens omdrejningshastighed

Stemplet bevæger sig to slaglængder pr. omdrejning. På en firetaktsmotor kører kamakslen med halv hastighed. Boring og cylinderantal skal ikke bruges.

```
cm = 2 · s · n   ⇒   n = 7 / (2 · 0,6) = 5,83 s⁻¹ = 350 o/min

n_kam = n / 2 = 175 o/min
```

## 7 · To-takts dieselmotoren
sider: 14

### 7.1 Beskriv ud fra figuren navn og formål med komponenterne 3, 5 og 11 på to-takts dieselmotoren

| Nr. | Navn | Formål |
|---|---|---|
| 3 | Pakdåse (stempelstangens stopbøsning) | Tætner om stempelstangen, så skylleluft og forbrændingsrester holdes ude af krumtaphuset, og systemolie holdes ude af skyllerummet |
| 5 | Krydshovedets glidesko | Overfører sidekræfterne fra krydshovedet til styrefladerne, så stempelstangen kun bevæger sig lodret |
| 11 | Kamaksel (ved brændstofpumpen) | Driver brændstofpumper og udstødsventilernes hydrauliske aktuatorer i takt med krumtappen |

### 7.2 Beskriv hvordan og hvornår udstødsventilen åbner og lukker

På MC-motoren trykker en knast en hydraulisk stempelpumpe. Olietrykket åbner ventilen mod en luftfjeder, som lukker den igen, når trykket aflastes. En oliebremse dæmper lukningen, og vinger på spindlen drejer ventilen. På ME-motorer styres olien elektronisk.

Ventilen åbner typisk ca. 110–120° efter OD, før skylleportene (blowdown). Den lukker ca. 250–270° efter OD, efter portene er lukket, hvorefter kompressionen begynder.

### 7.3 Beskriv systemsmøreoliens vej til og fra lejer og stempelkrone

1. Bundtank → smøreoliepumpe → køler → filter.
2. En gren går til hovedlejer, trykleje og kamdrev.
3. En gren går via teleskoprør (eller leddelt rør) til krydshovedet.
4. Fra krydshovedet smøres krydshovedlejer og glidesko. Krumtapslejet forsynes gennem en boring i plejlstangen.
5. Stempelkøleolien går op gennem stempelstangen til kronen, køler ved rystekøling og løber retur gennem stangen.
6. Afgangen passerer temperatur- og flowovervågning, løber til bundrammen og tilbage til bundtanken.

### 7.4 Beskriv to-takts dieselmotorens behov for hjælpeblæsere ved igangsætning

Ved start og lav last er der for lidt røggasenergi til, at turboladeren kan skabe skylletryk. En totaktsmotor kan ikke selv suge luft, så elektriske hjælpeblæsere skal levere skylleluften.

De starter og stopper automatisk efter skylletrykket, typisk omkring 25–40 % last. Kontraventiler sørger for den rigtige strømningsvej.

### 7.5 Forklar betydningen af ladeluftkøleren for motorens driftsparametre og beskriv hvad der sker med luften, når den passerer igennem dieselmotorens luftsystem

Luftfilter → kompressor (tryk og temperatur stiger til ca. 150–220 °C) → ladeluftkøler (køles til ca. 35–50 °C) → vandudskiller → kontraklapper/hjælpeblæser → skylleluftreceiver → skylleporte → kompression og forbrænding → udstødsventil → udstødsreceiver → turbine → evt. udstødskedel.

Kølingen øger massefylden og dermed luftmassen, så der kan brændes mere brændstof. Den sænker termisk belastning, udstødstemperatur og NOx og forbedrer forbruget. Køler man under dugpunktet, dannes kondensat, som skal drænes for at undgå slid og korrosion.

### 7.6 Beskriv stempelringenes funktion i en to-takts dieselmotor

Ringene tætner mod forbrændingstrykket, leder varme til foringen og fordeler cylinderolien. De skal kunne passere skylleportene. Den øverste ring har ofte kontrollerede lækspor, som fordeler trykket til de næste ringe. Olieskrabningen mod systemolien sker i pakdåsen.

## 8 · Motorens indicerede ydelse
sider: 15

### 8.1 Hvilke konkrete varmetab opstår ved omdannelsen af brændstoffets tilførte kemiske effekt til indiceret effekt?

| Tab (stor totaktsmotor, ca.) | Andel af tilført effekt |
|---|---|
| Udstødsgas | 23–28 % |
| Ladeluftkøler | 12–18 % |
| Cylinderkølevand (foring, dæksel, ventil) | 5–8 % |
| Smøre- og stempelkøleolie | 2–5 % |
| Stråling og konvektion | ca. 1 % |
| Ufuldstændig forbrænding | under 1 % |

### 8.2 Hvilke faktorer påvirker motorens indicerede effekt?

**Direkte:** indiceret middeltryk, slagvolumen, omdrejningstal, cylinderantal og takttal.

**Middeltrykket** afhænger af brændstofmængde, luftmængde (ladetryk og -temperatur), indsprøjtningstidspunkt, forstøvning, brændstofkvalitet, kompressionstryk, tæthed af ringe og ventiler og omgivelsesforhold.

### 8.3 Beskriv hvorfor man har indført begrebet indiceret middeltryk, i stedet for direkte at anvende det varierende cylindertryk til at beregne og beskrive motorens indicerede ydelse

Cylindertrykket varierer hele tiden og kan ikke indgå direkte i en simpel formel. Middeltrykket er det konstante tryk, som over ét slag ville give samme arbejde som kredsprocessen. Det gør beregningen enkel, viser belastningen og kan sammenlignes mellem cylindre og motorer uanset størrelse.

### 8.4 Hvad er forskellen på beregningen af den indicerede effekt for henholdsvis en firetaktsmotor og en totaktsmotor ud fra det indicerede middeltryk? Forklar også årsagen til denne forskel

```
P_i,2T = pi · Vs · n · z          P_i,4T = pi · Vs · (n/2) · z

(p i Pa, V i m³, n i s⁻¹)
```

Totaktsmotoren har et arbejdsslag pr. omdrejning, firetaktsmotoren kun ét hver anden omdrejning.

### 8.5 En 12-cylindret 2-takt dieselmotor: diameter 900 mm, slaglængde 2560 mm, 90 o/min, fjederskala 0,4 mm/bar, pV-diagram areal 380 mm² og længde 65 mm. Beregn og forklar (A) det indicerede middeltryk i bar og (B) den indicerede effekt i kW

**A.** Diagrammets middelhøjde er areal divideret med længde. Divideret med fjederskalaen fås trykket:

```
pi = A / (l · kf) = 380 / (65 · 0,4) = 14,6 bar
```

**B.** Først slagvolumen, derefter effekten:

```
Vs = π/4 · 0,9² · 2,56 = 1,629 m³

Pi = 14,62·10⁵ · 1,629 · 90/60 · 12 = 42,8·10⁶ W ≈ 42.840 kW
```

## 9 · Dieselmotorens effektive ydelse
sider: 16, 17

### 9.1 Redegør for de mulige mekaniske tab, der opstår under dieselmotorens drift og beskriv årsagen til tabene opstår

| Tab | Årsag |
|---|---|
| Stempel og ringe mod foring (største) | Glidning, ringtryk, blandet smøring i dødpunkterne |
| Hoved-, krumtaps- og krydshovedlejer, trykleje | Forskydning i oliefilmen |
| Glidesko | Sidekræfter og glidning |
| Kamaksel, tandhjul/kæde, ventildrev | Kontakttryk og friktion |
| Direkte drevne pumper | Effekt tages fra akslen |
| Luft- og olieplask i krumtaphus | Strømningsmodstand |

### 9.2 Beskriv hvordan dieselmotorens belastningsgrad kan defineres ud fra motorens aktuelle bremseeffekt og MCR

MCR (Maximum Continuous Rating) er den største effekt, motoren må levere vedvarende.

```
Belastningsgrad = Pe / P_MCR · 100 %
```

### 9.3 Redegør for, hvilke fysiske størrelser symbolerne i Figur 1 repræsenterer. Forklar deres indbyrdes sammenhæng og årsagen til denne sammenhæng

- **P Fuel:** tilført effekt med brændstoffet (ṁ · hn)
- **Pi:** indiceret effekt på stemplet
- **Pe:** effektiv effekt (bremseeffekt) på krumtapakslen
- **ηt:** termisk (indiceret) virkningsgrad
- **ηm:** mekanisk virkningsgrad
- **ηø:** økonomisk (total) virkningsgrad

```
ηt = Pi / P_fuel        ηm = Pe / Pi        ηø = Pe / P_fuel = ηt · ηm
```

Tabene sker i rækkefølge: først termiske tab fra brændstof til stempel, derefter mekaniske tab fra stempel til aksel. Derfor ganges virkningsgraderne.

### 9.4 Dieselmotoren på Figur 2 er en femcylindret totakts dieselmotor ved 57,7 o/min. Beregn motorens bremseeffekt ved brug af drejningsmomentet og effektive middeltryk på grundlag af simulatorens skærmbillede

Skærmbilledet viser M = 1653,1 kNm. Boring 900 mm og slag 2916 mm giver Vs = 1,855 m³.

**Via moment:**

```
Pe = M · 2π · n = 1653,1 · 2π · 57,7/60 = 9989 kW
```

**Via effektivt middeltryk:** pe vises ikke på skærmen og beregnes af momentet. De 16,9 bar (MIP) er det indicerede tryk ved MCR og må ikke bruges her.

```
pe = 2π · M / (z · Vs) = 2π · 1653,1·10³ / (5 · 1,855) = 11,2·10⁵ Pa = 11,2 bar

Pe = pe · Vs · n · z = 11,2·10⁵ · 1,855 · 57,7/60 · 5 ≈ 9990 kW
```

Kontrol: brændstofforbrug 1,86 t/h divideret med 186,25 g/kWh giver også ca. 9987 kW. (Måleren Shaft Power viser 9,83 MW.)

### 9.5 Beregn også belastningsgraden for motoren på Figur 2

```
9989 / 18.000 · 100 = 55,5 %
```

## 10 · Motorens teoretiske kredsproces
sider: 18

### 10.1 Forklar og benævn de fem delprocesser, der indgår i Seiliger-processen

| Proces | Navn | Hvad sker der |
|---|---|---|
| 1→2 | Isentrop kompression | Luften komprimeres uden varmeudveksling |
| 2→3 | Isokor varmetilførsel | Første del af forbrændingen ved konstant volumen, trykket stiger |
| 3→4 | Isobar varmetilførsel | Resten af forbrændingen ved konstant tryk, stemplet går ned |
| 4→5 | Isentrop ekspansion | Gassen ekspanderer og udfører arbejde |
| 5→1 | Isokor varmebortførsel | Udstødning og skylning, varmen afgives |

### 10.2 Angiv hvor på figuren temperaturen er hhv. højest og lavest

**Højest i punkt 4** (slut på varmetilførslen). **Lavest i punkt 1** (start på kompressionen).

### 10.3 Aflæs skyllelufttrykket og forklar hvad der vil ske med punkt 1–5, hvis dette tryk øges med 10 % (og alle andre parametre fastholdes)

Skylletrykket er trykket i punkt 1: **ca. 3,5 bar**. 10 % mere giver ca. 3,85 bar.

Antages samme temperatur i punkt 1, samme ε, trykforhold p3/p2 og volumenforhold V4/V3, så:

- Trykket i alle punkter 1–5 stiger 10 %.
- Volumener og temperaturer er uændrede.
- Luftmasse, tilført varme og arbejde stiger 10 %. Virkningsgraden er uændret.

Holdes brændstofmængden i stedet fast, stiger p1 og p2, mens T3–T5 falder, fordi varmen fordeles på mere luft.

> **Usikker** Trykket er aflæst på figuren, og svaret afhænger af, hvad man antager bliver holdt fast. Sig antagelsen højt til eksamen.

### 10.4 Beregn kompressionsforholdet med baggrund i figuren og forklar hvordan du har gjort

Volumenet aflæses i punkt 1 (ca. 166,5) og punkt 2 (ca. 12). Aksen hedder slagvolumen, men viser hele cylindervolumenet inkl. kompressionsrummet.

```
ε = V1 / V2 = 166,5 / 12 ≈ 13,9
```

> **Usikker** Værdierne er aflæst på figuren.

### 10.5 Gør rede for tilførsel og bortledning af varme og arbejde under hver delproces

| Proces | Navn | Varme | Arbejde |
|---|---|---|---|
| 1→2 | Isentrop kompression | Ingen | Tilføres gassen (W ind) |
| 2→3 | Isokor varmetilførsel | Q23 tilføres | Intet |
| 3→4 | Isobar varmetilførsel | Q34 tilføres | Afgives |
| 4→5 | Isentrop ekspansion | Ingen | Afgives (W ud) |
| 5→1 | Isokor varmebortførsel | Q2 bortføres | Intet |

Nettoarbejdet W0 er arealet inde i kurven:

```
W0 = Q23 + Q34 − Q2
```

### 10.6 Forklar ud fra udtrykket ηt,0 = 1 − (t5 − t1)·(t3 − t2) / (κ·(t4 − t3)) hvordan du kan opnå en høj termisk virkningsgrad

Det korrekte Seiliger-udtryk er:

```
ηt,0 = 1 − (T5 − T1) / ((T3 − T2) + κ · (T4 − T3))
```

Brøken skal være lille: lav T5 − T1 (lille bortført varme) i forhold til den tilførte varme. Det opnås med **højt kompressionsforhold**, **stor andel varme ved konstant volumen** (højt maksimaltryk) og **kort isobar forbrænding**, så ekspansionen bliver lang.

> **Usikker** Udtrykket i opgaven har en trykfejl. Som det står, giver det en temperatur og ikke et dimensionsløst tal. Svaret bruger det korrekte udtryk ovenfor.

### 10.7 Beskriv de to størrelser som den termiske virkningsgrad angiver forholdet imellem

Det udnyttede nettoarbejde og den tilførte varme:

```
ηt,0 = W0 / Q1 = (Q1 − Q2) / Q1        Q1 = Q23 + Q34
```

## 11 · Forbrændingsprocessen i dieselmotoren
sider: 19

### 11.1 Beskriv forbrændingsprocessen i cylinderen

1. **Tændingsforsinkelse:** indsprøjtningen starter nær OD. Brændstoffet opvarmes og fordamper uden mærkbar trykstigning.
2. **Forblandet forbrænding:** det opblandede brændstof antænder samtidig og giver en hurtig trykstigning.
3. **Diffusionsforbrænding:** brændstoffet brænder, efterhånden som det indsprøjtes og blandes med luft.
4. **Efterforbrænding:** rester og sod brænder under ekspansionen.

### 11.2 Beskriv brændstoffets opvarmning-fordampning-antændelse, tændingsforsinkelsen, opblanding af ilt og fuel, forstøvningens betydning

Dysen forstøver brændstoffet til små dråber. Små dråber giver stor overflade, så de hurtigt optager varme fra den komprimerede luft og fordamper. Dampen blandes med ilten, hjulpet af luftens hvirvel og strålens bevægelse, og selvantænder, hvor blandingsforholdet og temperaturen er egnede.

**Tændingsforsinkelsen** er tiden fra indsprøjtningsstart til antændelse. Den bliver kortere med højere temperatur, tryk og cetantal og bedre forstøvning.

Dårlig forstøvning (slidte dyser, lavt tryk, for høj viskositet) giver sod, efterforbrænding og høj udstødstemperatur. Strålerne skal have tilpas gennemtrængning uden at ramme foring og stempel.

### 11.3 Beskriv forbrændingsprocessen på forsat diagram

Det forsatte diagram (Figur 2) optages faseforskudt 90°, så forløbet omkring OD strækkes ud. Den stiplede kurve er ren kompression og ekspansion uden forbrænding. Punkterne tolkes sådan:

- **a:** indsprøjtningen begynder; a–b er tændingsforsinkelsen
- **b:** antændelse; trykket forlader kompressionskurven
- **b–c:** hurtig trykstigning til maksimaltrykket ved c
- **c–d–e:** fortsat styret forbrænding og afslutning af indsprøjtningen
- **efter e:** ekspansion og efterforbrænding

Man aflæser kompressionstryk, maksimaltryk, trykstigning og tændingstidspunkt.

### 11.4 Hvordan ændres pV-diagrammet og forsat-diagrammet ved dellast set i forhold til fuldlast?

| | Fuldlast | Dellast |
|---|---|---|
| Ladetryk og kompressionstryk | Højt | Lavere |
| Maksimaltryk | Højt | Lavere (VIT/elektronisk styring holder det oppe i øvre lastområde) |
| Indsprøjtningens varighed | Lang | Kort |
| pV-diagrammets areal og pi | Stort | Mindre |
| Forsat diagram | Tydelig, høj trykstigning | Lavere kompressionstop og mindre trykstigning |

### 11.5 Indikatordiagrammet fra én cylinder i en totakts dieselmotor har et areal svarende til 1940 kJ. Motoren har 10 cylindre og 97 o/min. Bestem den indicerede effekt i kW og beskriv beregningsmetoden

Arealet er arbejdet pr. cylinder pr. arbejdsproces. En totaktsmotor har én proces pr. omdrejning, så arbejdet ganges med omdrejninger pr. sekund og antal cylindre.

```
Pi = W · n · z = 1940 · 97/60 · 10 = 31.363 kW ≈ 31,4 MW
```

## 12 · Energifordeling 1
sider: 20

### 12.1 Beskriv hvilke termiske effekter (termiske tab), der ikke anvendes til at give en kraft på motorens stempel

Varme i udstødsgassen, ladeluftkøleren, cylinderkølevandet, stempelkøleolien, stråling og konvektion fra motoren samt en lille mængde uforbrændt brændstof.

### 12.2 Beskriv hvordan disse effekter har indflydelse på motorens termiske virkningsgrad og hvorfor de er nødvendige for motoren

```
ηt = Pi / P_fuel = 1 − ΣΦ_tab / P_fuel
```

Jo større tab, jo lavere virkningsgrad. Tabene kan ikke undgås: en varmekraftmaskine skal afgive varme ved lavere temperatur. Kølingen holder materialer og oliefilm inden for temperaturgrænserne. Ladeluftkølingen giver mere luftmasse, og udstødsenergien driver turboladeren og evt. udstødskedlen.

### 12.3 Beskriv hvilke størrelser, der skal kendes eller måles, når effekterne skal bestemmes/beregnes, og hvordan de indgår i beregningen

| Effekt | Måles/kendes | Beregning |
|---|---|---|
| Tilført | Brændstofflow, brændværdi | Φ = ṁbf · hn |
| Cylinderkøling | Vandflow, t ind/ud, c ≈ 4,18 | Φ = ṁ · c · Δt |
| Stempel- og smøreolie | Olieflow, t ind/ud, c ≈ 2,0 | Φ = ṁ · c · Δt |
| Ladeluft | Luftflow, t før/efter, cp ≈ 1,01 (eller vandsiden) | Φ = ṁ · cp · Δt |
| Udstødsgas | ṁrøg = ṁluft + ṁbf, t røg, t omg., cp ≈ 1,1 | Φ = ṁrøg · cp · (t røg − t omg) |
| Stråling | Restled eller skøn ca. 1 % | Φ = tilført − Pe − øvrige |

c og cp i kJ/(kg·K), flow i kg/s.

### 12.4 Beskriv hvad figurerne viser om energifordeling i motoren og hvordan de kan anvendes i en driftssituation

De er Sankey-diagrammer, hvor bredden svarer til effektens størrelse. A er tilført brændstofeffekt, og den nederste pil er nyttig effekt.

- **Venstre figur:** simpel balance. D (største tab) er udstødsgassen, B køling, C smøreolie, F stråling og E den effektive effekt.
- **Højre figur:** viser også energi, der føres tilbage i processen (C, D, E, J, K). Et eksempel er turboladeren, som returnerer udstødsenergi til ladeluften. B, F og H forlader systemet.

I drift sammenlignes den aktuelle fordeling med prøvestandsdata. Afvigelser peger på fx snavsede kølere, slidt turbolader eller dårlig indsprøjtning, og diagrammet viser potentialet for spildvarmeudnyttelse.

> **Usikker** Figurerne har ingen forklaring på bogstaverne, så fordelingen af bogstaver er en tolkning.

## 13 · Energifordeling 2
sider: 21, 22

### 13.1 Beskriv hvilke effekter (mekaniske tab) der ikke anvendes til at give hovedakslen et drejningsmoment

Friktion mellem stempelringe og foring, i hoved-, krumtaps-, krydshoved- og trykleje, ved glidesko og pakdåse, i kamaksel og drev samt effekt til direkte drevne pumper og strømningstab i krumtaphuset.

### 13.2 Beskriv hvordan disse effekter har indflydelse på motorens mekaniske virkningsgrad og hvorfor de er nødvendige i motoren

```
ηm = Pe / Pi = (Pi − P_mek) / Pi
```

Tabene sænker ηm (typisk 0,90–0,95 ved fuld last for en stor totaktsmotor). De følger af, at dele skal bevæge sig mod hinanden, ringene skal tætne, og ventiler og pumper skal drives. Da tabene er næsten konstante, falder ηm ved lav last.

### 13.3 Beskriv hvilke størrelser der skal kendes eller måles, når effekterne skal bestemmes/beregnes, og hvordan de indgår i beregningen

Indiceret effekt findes af indikatordiagram (pi), omdrejningstal, slagvolumen og cylinderantal. Effektiv effekt findes af moment og omdrejningstal (eller generatoreffekt og generatorvirkningsgrad).

```
Pi = pi · Vs · n · z        Pe = M · 2π · n        P_mek = Pi − Pe
```

### 13.4 Beskriv hvorfor der skal fjernes varmeenergi i smøreoliekøleren og hvordan varmeenergien fjernes

Olien optager friktionsvarme fra lejer og varme fra stempelkronen. Uden køling falder viskositeten, oliefilmen bryder sammen, og olien oxiderer.

Varmen overføres i en (plade)varmeveksler til LT-ferskvand eller søvand. En trevejsventil lader noget olie gå uden om køleren og holder tilgangstemperaturen på ca. 45 °C.

### 13.5 Vurder på baggrund af figurerne om energitabet i smøreolien er termiske eller mekaniske tab

**Begge dele.** Figurerne viser, at olien gennem stempelstangen køler stempelkronen: det er varme fra forbrændingen og dermed et **termisk** tab. Olien til krydshovedleje, glidesko og krumtapleje fjerner friktionsvarme: et **mekanisk** tab. På en krydshovedmotor udgør stempelkølingen den største del af olieflowet.

### 13.6 Beskriv hvordan du praktisk kan beregne den effekt som smøreolien fjerner fra stemplet i cylinder 3

Aflæs flow og temperaturer på skærmbilledet MD 23: G = 80,79 t/h, ind 45,00 °C, ud 48,61 °C. Antaget c = 2,0 kJ/(kg·K).

```
Φ = ṁ · c · Δt = 80,79/3,6 · 2,0 · (48,61 − 45,00) ≈ 162 kW
```

> **Usikker** Oliens varmefylde er ikke opgivet. 2,0 kJ/(kg·K) er antaget.

## 14 · Brændstofsystem
sider: 23

### 14.1 Beskriv brændstofsystemets opbygning og komponenternes funktion

Simulatoren MD 11, i strømningsrækkefølge:

| | Komponent | Funktion |
|---|---|---|
| 1 | HFO- og DO-servicetank, omskifterventil | Forsyning og valg af brændstof |
| 2 | Strainere og forsyningspumper (ca. 3,4 bar) | Beskytter pumper og sætter forsyningstryk |
| 3 | Flowmåler og emulsionsenhed (FWE) | Forbrugsmåling; evt. vandemulsion mod NOx |
| 4 | Venting box med afluftningsventil | Blander returolie med frisk olie og fjerner gas og damp |
| 5 | Cirkulationspumper (ca. 8,8 bar) | Højt tryk hindrer kogning; overkapacitet holder temperaturen |
| 6 | Dampforvarmere (ca. 120 °C) | Sænker viskositeten |
| 7 | Returskylle- og bypassfilter | Fjerner partikler; slam til sludgetank |
| 8 | Viskosimeter og regulator | Måler og styrer viskositeten (15 cSt) |
| 9 | Brændstofpumper (cyl. 1–5), trykholdeventil | Indsprøjtning; overskud retur til venting box |

Der er også grene til hjælpemotorerne (DG1/2) og en lækagedetektor.

### 14.2 Beskriv hvordan viskositeten kan reguleres og forklar vigtigheden af korrekt viskositet af brændolien til brændstofpumperne

Viskosimeteret sender signal til viskositetsregulatoren. I kaskade ændrer den sætpunktet for temperaturregulatoren, som styrer dampventilen til forvarmeren. Typisk ønskes 10–15 cSt.

- **For høj viskositet** giver dårlig forstøvning, høje tryk og stor belastning på pumper og kam.
- **For lav viskositet** giver lækage i pumpen, dårlig smøring og risiko for fastbrænding af stemplet.

### 14.3 Forklar hvordan skift af brændstoftype foregår

**HFO til DO:** reducer evt. last efter fabrikantens anvisning, luk gradvist ned for dampen, og skift trevejsventilen, mens temperaturen ændres langsomt (højst ca. 2 °C/min). Undgå varm tynd gasolie og termisk chok.

**DO til HFO:** forvarm HFO-tanken, skift ventilen, øg temperaturen gradvist, og aktiver viskositetsreguleringen.

Kontrollér kompatibilitet, tilpas cylinderoliens BN og dosering, logfør skiftet, og afslut det før indsejling i et ECA-område.

### 14.4 En brændstofpumpe indsprøjter 100 g dieselolie (890 kg/m³) pr. pumpeslag. Der skiftes til heavy fuel (950 kg/m³). Hvor mange gram heavy fuel indsprøjtes pr. pumpeslag, når pumpens index ikke ændres?

Samme index giver samme volumen:

```
m_HFO = m_DO · ρ_HFO / ρ_DO = 100 · 950 / 890 = 106,7 g
```

Det forudsætter, at densiteterne gælder ved pumpetemperaturen, og at lækagen er ens.

## 15 · Smøreoliesystemer
sider: 24, 25

### 15.1 Redegør for ulemperne ved, at smøreolien har henholdsvis for lav og for høj viskositet

| For lav | For høj |
|---|---|
| Oliefilmen bliver for tynd, metalkontakt og slid | Stor indre friktion, effekttab og varme |
| Risiko for lejehavari | Træg oliefordeling, især ved koldstart |
| Øget lækage og lavere olietryk | Højt trykfald i filtre og kølere, dårlig pumpning |
| Dårligere tætning | Dårligere køling og separation |

### 15.2 Beskriv med udgangspunkt i figuren, hvordan smøreolien fordeles i forskellige strømme efter tilførslen til krydshovedet, og hvilke motordele de enkelte strømme smører eller køler

Opgaven kalder figuren "Figur 2", men i oplægget er den mærket Figur 4 (smøreoliens strømningsvej i en krydshovedmotor).

Olien kommer gennem teleskoprøret til krydshovedet og deles:

- til krydshovedlejernes lejepander (smøring)
- ud til glideskoenes kanaler (smøring af styrefladerne)
- ned gennem boringen i plejlstangen til krumtapslejet
- op gennem stempelstangen til stempelkronen (køling), retur gennem stangen og ud ad afgangsrøret for køleolie

### 15.3 Brug figuren og bestem den specifikke cylinderoliedosering ved et svovlindhold på 1 %, 2 % og 3 %. Beregn derefter motorens cylinderolieforbrug pr. minut ved 40.000 kW

Doseringsdiagrammet er mærket Figur 3 i oplægget.

```
Forbrug pr. minut = dosering · effekt / 60
```

| Svovl | Dosering (g/kWh) | Forbrug (kg/h) | Forbrug (g/min) |
|---|---|---|---|
| 1 % | 0,68 | 27,2 | 453 |
| 2 % | 0,68 | 27,2 | 453 |
| 3 % | ca. 1,02–1,04 | ca. 41 | ca. 680–690 |

> **Usikker** Doseringerne er aflæst på diagrammet, især værdien ved 3 %.

### 15.4 Hvor mange separate smøreoliesystemer findes der i simulatoren?

**Tre:** hovedmotorens systemolie, kamakselolien og cylinderolien.

### 15.5 Redegør for smøreoliens strømningsvej i hvert af de separate smøreoliesystemer, og forklar hovedkomponenternes funktion

**Systemolie:** bundtank (58 m³) → strainere → hovedpumper → køler og bypass med trevejsventil (45 °C) → returskylle-/bypassfilter → stempelkøling og lejer → retur til bundtanken. En delstrøm går til LO-separatoren.

**Kamakselolie:** tank (1,5 m³) → strainere → pumper → trevejsventil og køler (50 °C) → filtre → kamaksel → retur til tanken. En trykreguleringsventil (4 bar) leder overskud tilbage.

**Cylinderolie:** lagertank (8,5 m³) → transferpumpe og filter → dagtank (0,21 m³) → lubrikatorer → cylindre, hvor olien forbruges.

Pumper skaber flow og tryk, strainere og filtre fjerner partikler, kølere og trevejsventiler styrer temperaturen, og tanke giver reserve og afluftning.

### 15.6 Beregn, hvor stor en procentdel af den samlede systemsmøreolie der anvendes til stempelkøling

Skærmen viser 393,64 t/h til stempelkøling (2,32 bar) og 52,21 t/h til lejer.

```
393,64 / (393,64 + 52,21) · 100 = 393,64 / 445,85 · 100 = 88,3 %
```

## 16 · Centrifuger og rensning
sider: 26, 27

### 16.1 Beskriv ved hjælp af Figur 1, hvordan centrifuger separerer stoffer der er blandet med olie

Urenset olie ledes ind yderst ved A og strømmer indad og opad mellem to koniske tallerkener. Centrifugalkraften giver en partikel X en udadrettet hastighed v, mens olien bærer den indad med hastigheden w. Resultanten er vp.

Rammer partiklen den øverste tallerken før B', er den udskilt. Den glider udad til slamrummet. Vand og snavs er tungest og samles yderst, mens ren olie løber ud inderst. Tallerkenerne gør bundfældningsvejen kort.

### 16.2 Beskriv hvilke fysiske parametre der har indflydelse på effektiviteten af separationen og hvorfor de har en betydning

```
v = d² · (ρp − ρolie) · ω² · r / (18 · η)
```

| Parameter | Betydning |
|---|---|
| Partikelstørrelse d | Størst virkning (kvadratisk); små partikler er svære |
| Densitetsforskel | Drivkraften; ingen forskel giver ingen separation |
| Viskositet η | Sænkes med opvarmning, så hastigheden stiger |
| Omdrejningshastighed ω og radius r | Bestemmer centrifugalaccelerationen |
| Flow | Lavere flow giver længere opholdstid |
| Antal tallerkener, vinkel og areal | Mere areal giver større kapacitet |
| Renhed og slamtømning | Tilsmudsede tallerkener forringer separationen |

### 16.3 Beskriv forskellen på Figur 2 og Figur 3, hvorfor der er to typer og hvordan de kan anvendes i oliesystemer

**Figur 2 – purifikator:** tre faser. 1 tilgang, 2 ren olie, 3 vandafgang, 4 betjeningsvand. Den bruger en vandlås og fjerner både frit vand og partikler. En gravitationsskive eller regulering holder skillefladen.

**Figur 3 – klarifikator:** to faser. 1 tilgang, 2 ren olie, 3 betjeningsvand. Den fjerner faste partikler; vand og slam samles i skillerummet.

Purifikatoren bruges ved væsentligt vandindhold, klarifikatoren som efterrensning. De kan køres i serie (purifikator → klarifikator) for HFO eller parallelt for større kapacitet og lavere flow. Moderne anlæg (fx ALCAP) kører som klarifikator med vandføler og automatisk dræn og kan klare olier med høj densitet.

### 16.4 Vurder om den nedre brændværdi af en heavy fuel olie, der centrifugeres, ændres, og hvis den gør, hvordan og hvorfor

**Ja, pr. kg stiger den en smule.** Vand og aske fjernes, så andelen af brændbart stof bliver større, og der skal ikke bruges varme på at fordampe vandet.

```
Eksempel: 1 % vand i en olie med tør brændværdi 40.500 kJ/kg
hn = 0,99 · 40.500 − 25 = 40.070 kJ/kg
```

Altså ca. 430 kJ/kg (1,1 %) mindre end den rensede. Den samlede energi stiger ikke; massen bliver mindre.

### 16.5 Beskriv hvorfor HF-olien på simulatorbilledet af HFO-separatoren har en temperaturindstilling på 98 °C, og hvordan denne temperatur opretholdes under drift

Høj temperatur giver lav viskositet og god densitetsforskel til vandet, altså hurtigere separation. Man bliver under 100 °C, så vandet i vandlås og olie ikke koger.

På skærmen måler temperaturregulatoren (sætpunkt 98 °C) olien efter dampforvarmeren og styrer dampventilen. Flowregulatoren holder gennemstrømningen jævn. ALCAP-styringen afventer korrekt temperatur, recirkulerer olien, indtil den er nået, og alarmerer ved for høj eller lav temperatur.

## 17 · Kølevandssystemer og varmeveksling
sider: 28

### 17.1 Beskriv vejen af vandet igennem HTFW-systemet, og vis hvilke pumper der er aktive

Motorafgang (ca. 79 °C) → ferskvandsgenerator (delvis omledning) → deaerator med ekspansionstank → ned gennem returledningen (232 t/h) → trevejsventil → HTFW-pumpe → forvarmer (uden flow på dampen) → motortilgang (ca. 74 °C).

**Kun HTFW-pumpe 1 kører.** Pumpe 2 og aux-pumpen er standby. Trevejsventilen står på 100 % recirkulation, så der tilføres intet LT-vand (0 t/h). I LT-kredsen kører LTFW-pumpe 1.

### 17.2 Hvilken pumpetype vil du forvente er anvendt som "HTFW Pumps", og hvorfor bruger man disse typer?

**Centrifugalpumper.** De giver stort og jævnt flow ved moderat tryk, er enkle, robuste, billige og lette at vedligeholde, tåler drosling og kræver ingen sikkerhedsventil.

### 17.3 Forklar hvad der vil ske i systemet, hvis lavere last på motoren får temperaturen af afgangsvandet til at falde

HTFW-regulatoren (sætpunkt 80 °C) åbner mindre for koldt LT-vand og recirkulerer mere. På billedet er ventilen allerede på 100 % recirkulation (78,96 °C < 80 °C). Falder temperaturen yderligere, må ferskvandsgeneratoren aftage mindre varme (mere bypass), og til sidst skal forvarmeren have damp.

### 17.4 Hvilket system fjerner varme fra FW Coolers 1?

**Søvandssystemet** (køleren henviser til billede 001).

### 17.5 Beregn den effekt der overføres i FW Cooler 1 og FW Cooler 2

**Cooler 1:** 403,02 t/h, ind 38,36 °C, ud 30,95 °C, c = 4,18 kJ/(kg·K).

```
Φ1 = 403,02/3,6 · 4,18 · (38,36 − 30,95) ≈ 3468 kW
```

**Cooler 2:** 0 kW, da flowet er 0 (lukket ventil; de 23,10 °C er stillestående vand).

Kontrol: blandes 403,02 t/h ved 30,95 °C med 282,43 t/h bypass ved 38,36 °C, fås 34,00 °C, som er LT-sætpunktet.

### 17.6 Forklar hvorfor nogen af kølerne er rørvarmevekslere og andre er pladevarmevekslere

| Pladeveksler | Rørveksler |
|---|---|
| Kompakt, høj varmeovergang | Tåler højere tryk og temperatur |
| God til store flows og små temperaturforskelle | Mindre følsom for snavs |
| Kan udvides og adskilles; titan mod søvand | Robust til små flows og hjælpekølere |
| FW-kølere og hovedmotorens LO-kølere | Kamaksel-, servo- og kompressorkølere m.fl. |

### 17.7 Forklar hvorfor der ofte findes både et HT og et LT ferskvandskølesystem i forbindelse med dieselmotorer

**HT-kredsen** (ca. 70–90 °C) køler motoren uden termisk chok og koldkorrosion, og varmen kan udnyttes i ferskvandsgeneratoren.

**LT-kredsen** (ca. 34–36 °C) køler smøreolie, ladeluft og hjælpeudstyr.

Kun få centrale kølere har søvand, så korrosion og vedligehold mindskes.

### 17.8 Angiv hvorfor man bør være opmærksom på kvaliteten af ferskvandskølevandet, og angiv hvilke ioner der er uheldige at have i vandet

Dårligt vand giver korrosion, kedelsten (dårlig varmeovergang) og kavitationsskader.

Uheldige ioner er **klorid (Cl⁻)** og **sulfat (SO₄²⁻)**, der fremmer korrosion, samt **calcium (Ca²⁺)** og **magnesium (Mg²⁺)**, der danner belægninger.

Brug destilleret vand med inhibitor (fx nitritbaseret), og kontrollér pH, klorid og inhibitorniveau jævnligt.

## 18 · Turboladning
sider: 29

### 18.1 Beskriv hvorfor turboladning anvendes til dieselmotordrift, og beskriv ved brug af Figur 1 luftens og røggassens strømning og tilstandsændringer igennem motoren

Mere luftmasse i cylinderen giver mulighed for mere brændstof: højere effekt pr. størrelse og vægt og bedre virkningsgrad med energi, der ellers går tabt.

| Trin (Figur 1) | Tilstandsændring |
|---|---|
| Kompressor | p stiger (ca. 3–4 bar abs.), T stiger |
| Ladeluftkøler | T falder, massefylde stiger, lille trykfald |
| Vandudskiller og skylleluftreceiver | Kondensat fjernes, trykket udjævnes |
| Cylinder | Skylning, kompression, forbrænding, ekspansion |
| Udstødsreceiver | Varm gas (ca. 350–450 °C) med lidt lavere tryk end skylleluften |
| Turbine | p og T falder; arbejdet driver kompressoren |

### 18.2 Beskriv ved anvendelse af Figur 2, hvilke muligheder der er for at tilpasse motorens luftforbrug ved forskellige belastninger og belastningsændringer

- **Ladeluftbypass** (kompressorafgang til turbinetilgang): øger flowet gennem laderen ved dellast og holder afstand til surge.
- **Udstøds-wastegate:** leder gas uden om turbinen ved høj last, så ladetrykket begrænses. Laderen kan dermed optimeres til dellast.
- **Luft-wastegate:** blæser ladeluft af, når trykket bliver for højt, fx ved kold omgivelsesluft.

Ved belastningsændringer bruges desuden hjælpeblæsere, brændstofbegrænser, variabel turbine eller udkobling af en lader.

### 18.3 Beskriv hvilke fejl der kan opstå omkring en turbolader og hvordan disse fejl kan afhjælpes

| Fejl | Afhjælpning |
|---|---|
| Snavset luftfilter eller kompressor | Rens filter; vandvask af kompressor |
| Belægninger i turbine og dysering | Vask eller granulatrensning ifølge manual (ofte reduceret last) |
| Surging | Reducer last, åbn bypass, rens køler/filter/turbine, tjek cylinderbalance |
| Vibration og ubalance | Rens, inspicér og udskift skovle, afbalancér |
| Lejeskade | Kontrollér olietryk, temperatur og kvalitet; udskift |
| Fremmedlegemeskader | Kontrollér beskyttelsesgitter, ringe og ventiler |
| Tilstoppet ladeluftkøler | Rens luft- og vandside |

### 18.4 Beskriv hvilke fysiske størrelser du skal anvende for at beregne effekter og virkningsgrader på turboladeren

Masseflow af luft og gas, absolutte tryk og temperaturer før og efter kompressor (1, 2) og turbine (3, 4), cp, κ og evt. omdrejningstal.

```
Pk = ṁl · cp,l · (T2 − T1)              Pt = ṁg · cp,g · (T3 − T4)

T2s = T1 · (p2/p1)^((κ−1)/κ)

ηk = (T2s − T1) / (T2 − T1)              ηt = (T3 − T4) / (T3 − T4s)

ηTL = ṁl · cp,l · (T2s − T1) / (ṁg · cp,g · (T3 − T4s))
```

### 18.5 Beskriv hvad Figur 3 viser, og hvordan den kan anvendes

Den viser luftens vandindhold (g/kg) som funktion af relativ fugtighed ved 20 °C og 1, 2 og 3 bar. Højere tryk giver plads til mindre vand: ved 100 % ca. 14,7, 7,4 og 4,9 g/kg.

Den bruges til at bestemme kondensmængden. Eksempel: indsugning ved 1 bar og 80 % giver ca. 11,7 g/kg. Køles luften ved 3 bar til 20 °C, kan den holde ca. 4,9 g/kg. **Der udskilles ca. 6,8 g pr. kg luft.** Ved en reel kølerafgang over 20 °C bliver mængden mindre.

## 19 · Emissioner
sider: 30, 31

### 19.1 Forklar, hvordan kulmonoxid (CO), kuldioxid (CO₂), svovloxider (SOₓ), kvælstofoxider (NOₓ), partikler (PM) og lattergas (N₂O) dannes under forbrændingen i en dieselmotor

| Stof | Dannelse |
|---|---|
| CO | Ufuldstændig forbrænding ved lokal iltmangel eller afkøling af flammen |
| CO₂ | Fuldstændig forbrænding af kulstof; følger brændstofforbruget |
| SOx | Brændstoffets svovl iltes til SO₂ og lidt SO₃ (med vand: svovlsyre) |
| NOx | Mest termisk NOx: luftens N₂ og O₂ reagerer over ca. 1500–1800 K (Zeldovich); lidt fra brændstofkvælstof |
| PM | Sod fra fede zoner, aske, sulfater og uforbrændt olie |
| N₂O | Små mængder ved forbrænding og i katalysatorer; især relevant ved ammoniak |

### 19.2 Hvilke primære metoder kan anvendes til at reducere de skadelige stoffer fra udstødningsgassen?

Primære metoder virker på selve forbrændingen: senere eller delt indsprøjtning, common rail, optimerede dyser, Miller-timing, vand i brændstof eller ladeluft, EGR, lavsvovl-brændstof, lavere cylinderolieforbrug, god vedligeholdelse og lavere last og fart.

Efterbehandling (sekundære metoder) er SCR, scrubber og partikelfilter.

### 19.3 Forklar detaljeret, hvordan udstødningsgasrecirkulation (EGR) og selektiv katalytisk reduktion (SCR) fungerer

**EGR:** En del af udstødsgassen (typisk op til 30–40 %) tages før turbinen, vaskes i en scrubber, køles, afvandes og trykkes med en blæser ind i ladeluften. Iltkoncentrationen falder, og gassens varmekapacitet øges. Derved sænkes flammetemperaturen og NOx (op til Tier III-niveau). Vaskevandet renses, tilsættes NaOH, og slam opsamles.

**SCR (Figur 1):** NH₃ (eller urea) pumpes fra tanken til doseringsenheden og indsprøjtes i røggassen før katalysatoren. NOx-analysatoren giver signal til styringen, som tilpasser doseringen. Trykluft sodblæser katalysatoren. Derefter følger kedel og lyddæmper.

```
4NO + 4NH₃ + O₂  →  4N₂ + 6H₂O
2NO₂ + 4NH₃ + O₂ →  3N₂ + 6H₂O
(NH₂)₂CO + H₂O   →  2NH₃ + CO₂        (urea bliver til ammoniak)
```

Typisk arbejdstemperatur er ca. 300–400 °C (afhængig af svovl). For lav temperatur giver ammoniumbisulfat, der tilstopper katalysatoren. Overdosering giver ammoniakslip. NOx kan reduceres ca. 80–90 %. På totaktsmotorer placeres den ofte før turbinen.

### 19.4 Hvilke alternative brændstoffer til motorer mener du kan reducere udledningen af disse forurenende stoffer? Begrund dit svar

| Brændstof | Fordele | Forbehold |
|---|---|---|
| LNG | Ca. 20–25 % mindre CO₂, næsten ingen SOx og PM, lavere NOx (Otto) | Metanslip |
| Metanol | Ingen svovl, lav PM og NOx; kan være CO₂-neutral (grøn) | Giftig, lavere energitæthed |
| Ammoniak | Ingen CO₂ eller sod fra brændstoffet | Giftig, NOx og N₂O, pilotolie |
| Brint | Ingen CO₂, SOx eller sod | Opbevaring, eksplosionsfare, NOx |
| Biobrændstof (HVO/FAME) | Lavt netto-CO₂, lavt svovl, drop-in | Tilgængelighed; FAME kan være ustabil; NOx |

Den samlede klimagevinst afhænger af, hvordan brændstoffet fremstilles.

### 19.5 Et brændstof indeholder 85 % C, 12 % H, 2 % S og 1 % fugt (masseprocent). (a) Hvor meget SO₂ og (b) hvor meget CO₂ dannes ved fuldstændig forbrænding af ét kg brændstof?

**a. SO₂** (M = 64, S = 32):

```
m_SO2 = 0,02 · 64/32 = 0,040 kg pr. kg brændstof
```

**b. CO₂** (M = 44, C = 12):

```
m_CO2 = 0,85 · 44/12 = 3,12 kg pr. kg brændstof
```

### 19.6 Beskriv hvordan man fjerner svovl fra røggassen. Brug eventuelt figur 8.9

Røggassen ledes op gennem en scrubber, mens vand sprøjtes ned i modstrøm og optager SO₂. Anlægget er en hybrid:

- **Åben kreds:** søvand pumpes til scrubberen. Vandets naturlige alkalitet neutraliserer syren, og det udledes efter overvågning (bl.a. pH, PAH og turbiditet).
- **Lukket kreds:** vand cirkulerer via cirkulationstank, pumpe og køler. Der doseres NaOH og ferskvand. En delstrøm renses i WCU; slam går til slamtank, og renset vand kan udledes.

```
SO₂ + 2NaOH → Na₂SO₃ + H₂O
```

Røggassen overvåges efter scrubberen.

## 20 · Dampsystemer
sider: 32

### 20.1 Beskriv vandets og dampens vej igennem dampanlægget på Figur 1

1. Kondensatpumpen sender kondensat til fødevandstanken.
2. Fødepumpen trykker vandet gennem economiseren i udstødskedlen til separeringsbeholderen i hjælpekedlen.
3. Cirkulationspumpen sender kedelvand gennem fordamperen; vand og damp returnerer til beholderen.
4. Mættet damp tages fra toppen. En trevejsventil fordeler den til forbrugere eller til overhederen.
5. Overhedet damp driver turbinen med generator.
6. Dampen kondenserer i den søvandskølede kondensator.

### 20.2 Beskriv hvordan du praktisk kan beregne røggastabet fra en oliefyret hjælpekedel

Mål brændstofflow, O₂ i røggassen, røggastemperatur og lufttemperatur. Find λ og røggasmængden:

```
λ ≈ 21 / (21 − O₂)              ṁ_røg = ṁ_bf · (1 + λ · L_min)

Φ_røg = ṁ_røg · cp · (t_røg − t_luft)

q_røg = Φ_røg / (ṁ_bf · hn) · 100 %
```

### 20.3 Beskriv hvorfor der ofte placeres en udstødskedel i et forbrændingsmotoranlæg, og giv eksempler på hvad udstødskedlen kan anvendes til

Udstødsgassen rummer ca. en fjerdedel af brændstofenergien. Genvinding sparer brændstof til hjælpekedlen og øger anlæggets samlede virkningsgrad.

Dampen bruges til forvarmning af brændstof, tanke og separatorer, opvarmning af apterering og varmt vand, lastopvarmning, ferskvandsproduktion og turbinegenerator. Kedlen dæmper også støj.

### 20.4 Beskriv hvordan du praktisk kan beregne kedelvirkningsgraden på en udstødskedel (Figur 2)

Nyttig effekt findes på vand- og dampsiden som summen af de tre hedeflader:

```
Φ_nytte = ṁf · (h_afg,eco − hf) + ṁ_ford · (hd − h_til,ford) + ṁ_oh · (h_afg,oh − h_til,oh)
```

Entalpierne slås op ud fra målt tryk og temperatur. Ved cirkulation skal afgangen fra fordamperen kendes (dampindhold), eller man bruger nettodampflowet.

```
ηk = Φ_nytte / (ṁ_røg · cp · (t_røg,ind − t_omg))

   ≈ (t_røg,ind − t_røg,ud) / (t_røg,ind − t_omg)
```

Den sidste form ser bort fra strålingstab. De mellemliggende temperaturer tx og ty viser fordelingen mellem economiser, fordamper og overheder.

### 20.5 Beskriv hvilke muligheder der findes til at regulere en udstødskedel

- Røggasspjæld, der leder gas uden om hedefladerne
- Ind- og udkobling af fordampersektioner
- Trevejsventiler om economiseren (Figur 2)
- Dumpning af overskudsdamp til kondensator via trykregulering
- Supplerende fyring i hjælpekedlen ved dampunderskud

Cirkulationen skal holdes i gang, og hedefladerne skal sodblæses for at undgå sodbrand.

## 21 · Hydraulik: ventiler og cylindre
sider: 33, 34

### 21.1 Figur 1 viser en processkitse af et simpelt hydraulikanlæg. Beskriv de enkelte komponenter og deres funktion i processen

| Komponent | Funktion |
|---|---|
| Tank | Opbevarer, køler, aflufter og bundfælder olien |
| Returfilter (og tankens luftfilter) | Renser returolien og luften til tanken |
| Pumpe | Leverer volumenstrømmen; trykket opstår ved belastningen |
| Trykbegrænsningsventil | Sikrer anlægget mod overtryk |
| Retningsventil (4/3) | Styrer cylinderens retning og stop |
| Drosselventil | Regulerer flowet og dermed hastigheden |
| Kontraventil | Fri strømning den ene vej uden om droslen |
| Dobbeltvirkende cylinder | Omdanner hydraulisk effekt til lineær bevægelse i begge retninger |

### 21.2 Figur 2 viser et symbol for en retningsventil. Fortæl hvordan retningsventilers funktion kan beskrives, og hvordan de kan aktiveres

Ventilen beskrives ved antal tilslutninger og stillinger: her **4/3** med P (pumpe), T (tank) og A/B (forbruger). Hver firkant er en stilling:

- **0 (midt):** alle porte lukkede, cylinderen holdes
- **I:** krydset forbindelse, P→B og A→T
- **II:** lige forbindelse, P→A og B→T

Fjedrene centrerer ventilen. Aktivering kan være manuel (håndtag, knap, pedal), mekanisk (rulle), pneumatisk, hydraulisk pilot, elektrisk (magnet) eller elektrohydraulisk.

### 21.3 Beskriv hvordan trykbegrænsningsventilen på Figur 1 indgår i anlægget, og beskriv hvilken effekt der afsættes i den

Den sidder parallelt med pumpen mellem trykledning og tank. Når trykket overstiger fjederindstillingen, åbner den og leder flow til tank, fx ved endestop eller drosling. Hele trykfaldet omdannes til varme:

```
P = Δp · Q_ventil              P [kW] = Δp [bar] · Q [l/min] / 600
```

### 21.4 Beskriv med udgangspunkt i Figur 3 hvordan en hydraulisk cylinder virker, og giv nogle eksempler på hvor de anvendes i praksis

Olie under tryk ledes ind på den ene side af stemplet, som bevæger sig, mens olien på den anden side løber retur. Cylinderrøret holdes mellem for- og baggavl af stagbolte.

Stempeltætningen adskiller kamrene, styr og bøsning støtter stangen, stangtætningen holder olien inde, og skraberingen holder snavs ude. Bremsetætning og bremseventil dæmper stemplet ved endestop.

**Anvendelse:** styremaskine, luger, kraner, ramper, ventilaktuatorer og stilbare propeller.

### 21.5 Beskriv hvordan du kan beregne stemplets kraft, hastighed og nødvendig volumenstrøm

```
A1 = π/4 · D²                  A2 = π/4 · (D² − d²)

F = (p1 · A1 − p2 · A2) · ηhm

v = Q · ηv / A                 Q = v · A / ηv
```

Formlerne gælder plusbevægelsen (stangen går ud). Ved indadgående bevægelse bytter siderne.

### 21.6 Beskriv hvordan den mekanisk/hydrauliske virkningsgrad og den volumetriske virkningsgrad beregnes, og hvad de udtrykker

```
ηhm = F_virkelig / F_teoretisk          ηv = v · A / Q_tilført

ηtot = ηhm · ηv = F · v / (Δp · Q)
```

- **ηhm** udtrykker tab af kraft til friktion i tætninger og styr samt trykmodstand.
- **ηv** udtrykker tab af flow til lækage.

## 22 · Trykventiler, mængderegulering og retningsventiler
sider: 35, 36

### 22.1 Beskriv anvendelsen af trykventiler i hydrauliksystemer

| Ventil | Anvendelse |
|---|---|
| Trykbegrænsning/sikkerhed | Begrænser maksimaltrykket |
| Reduktionsventil | Holder lavere tryk i en delkreds |
| Sekvensventil | Kobler næste funktion ind ved et bestemt tryk |
| Bremse-/modholdsventil | Holder en last og hindrer, at den løber løbsk |
| Aflastningsventil | Sætter pumpen trykløs, når flow ikke behøves |

### 22.2 Beskriv virkemåde og regulering af trykventiler

Olietrykkets kraft på kegle eller stempel balanceres af en fjeder (Figur 2a–2b). Når p · A overstiger fjederkraften, flytter ventilen sig. Indstillingen ændres med fjederforspændingen.

Med større flow skal ventilen åbne mere, fjederen presses mere sammen, og trykket stiger (Figur 2c). Pilotstyrede ventiler har fladere karakteristik og passer til store flows.

Begrænsningsventiler er normalt **lukkede** og føler **tilgangstrykket**. Reduktionsventiler er normalt **åbne** og føler **afgangstrykket**.

### 22.3 Beskriv funktionsprincip og anvendelse af mængdereguleringsventiler

```
Q = Cd · A · √(2 · Δp / ρ)
```

- **Drosselventil:** flowet afhænger af åbningsareal og trykfald og dermed af belastningen.
- **Trykkompenseret 2-vejs:** en kompensator holder Δp over droslen konstant, så flowet er uafhængigt af belastningen.
- **3-vejs (Fig. 7.6):** kompensatoren leder overskuddet til tank via BP. Balancen p1·A1 = p2·A2 + fjederkraft giver konstant Δp. Pumpen arbejder kun mod p2 + Δp, så tabet er mindre.

Anvendes til hastighedsstyring af cylindre og motorer.

### 22.4 Beskriv funktionsprincip og anvendelse af retningsventiler

En glider (eller et sæde) forbinder portene forskelligt i hver stilling. De bruges til start, stop og retningsskift. Typer er fx 2/2, 3/2, 4/2 og 4/3.

Midterstillingen kan være lukket (holder lasten), åben, tandem (pumpen trykløs) eller flydende. Proportionalventiler kan desuden dosere flowet.

### 22.5 I et hydraulikrør med indvendigt areal 0,008 m² reducerer en reduktionsventil trykket fra 500 bar til 480 bar. Olien strømmer med 1 m/s før ventilen. Beregn den effekt olien afsætter i ventilen i kW

```
Q = A · v = 0,008 · 1 = 0,008 m³/s

P = Δp · Q = 20·10⁵ · 0,008 = 16.000 W = 16 kW
```

## 23 · Hydraulikpumper
sider: 37, 38

### 23.1 Beskriv betydningen af at en hydraulikpumpe er en fortrængningspumpe/deplacementspumpe

Pumpen flytter et fast volumen pr. omdrejning. Flowet følger omdrejningstal og deplacement og er næsten uafhængigt af trykket (kun lækagen øges).

Trykket skabes af modstanden. Der skal derfor altid være en sikkerhedsventil, og man må ikke drosle til lukket uden den.

### 23.2 Beskriv hvordan du kan bestemme den volumetriske virkningsgrad ved forskellige tryk ved brug af Fig. 9.17 (datablad fra en Denison hydraulikpumpe)

Flowet ved 0 bar tages som teoretisk flow:

```
ηv = Qp / Q0 = (Qth − Qlæk) / Qth
```

Eksempel for den markerede pumpe T6C-010 (34,1 ml/omdr.):

| o/min | p (bar) | Q (l/min) | ηv |
|---|---|---|---|
| 1000 | 140 | 29,1 | 85,3 % |
| 1000 | 240 | 25,6 | 75,1 % |
| 1500 | 140 | 46,2 | 90,4 % |
| 1500 | 240 | 42,6 | 83,4 % |

Lækagen (ca. 5 l/min ved 140 bar og 8,5 l/min ved 240 bar) kan kontrolleres i kurven "Internal leakage". Den afhænger af tryk og viskositet, men næsten ikke af omdrejningstallet.

> **Usikker** Tallene er aflæst i databladet for T6C-010. Tjek at det er den pumpe, figuren markerer.

### 23.3 Beskriv hvordan du kan bestemme den hydrauliske effekt og den tilførte effekt ved forskellige tryk ved brug af Fig. 9.17

```
P_hyd = p · Q / 600  [kW]   (p i bar, Q i l/min)

ηtot = P_hyd / P_tilf          ηhm = ηtot / ηv
```

Den tilførte effekt aflæses direkte i databladets højre kolonner.

| o/min | p (bar) | P_hyd (kW) | P_tilf (kW) | ηtot | ηhm |
|---|---|---|---|---|---|
| 1000 | 140 | 6,8 | 8,9 | 76 % | 89 % |
| 1000 | 240 | 10,2 | 15,1 | 68 % | 90 % |
| 1500 | 140 | 10,8 | 13,4 | 80 % | 89 % |
| 1500 | 240 | 17,0 | 22,3 | 76 % | 92 % |

### 23.4 Beskriv ved brug af Figur 3 og Figur 4 hvordan et hydraulikanlæg med load sensing (LS) fungerer, og hvordan det påvirker pumpens tilførte effekt

En variabel pumpe får besked om belastningstrykket p2 via LS-ledningen efter droslen. LS-ventilen (med fjeder) justerer deplacementet, så pumpetrykket er p2 + Δp. Dermed er trykfaldet over droslen konstant, og pumpen leverer netop det flow V2, som droslen er åbnet til. En trykbegrænsningsventil på LS-ledningen sætter maksimaltrykket.

```
P_LS = V2 · (p2 + Δp)          P_nytte = V2 · p2          P_tab = V2 · Δp
```

Et anlæg med fast pumpe og overstrømningsventil bruger V1 · p1 (den stiplede firkant i Figur 4). LS reducerer den tilførte effekt og varmeudviklingen kraftigt, især ved dellast. Pumpens akseleffekt er P_LS divideret med virkningsgraden.

## 24 · Hydraulikmotorer
sider: 39, 40

### 24.1 Beskriv hvad der kendetegner en hydraulisk deplacementsmotor (Fig. 1)

Den optager et bestemt olievolumen pr. omdrejning. **Hastigheden bestemmes af flowet, og momentet af trykfaldet.**

Fig. 10.11 viser en aksialstempelmotor med skrå akse (bent axis): stemplerne i den vinklede cylinderblok driver udgangsakslen, og vinklen kan justeres af en reguleringsenhed, så deplacementet er variabelt.

```
n = Q · ηv / D          M = Δp · D / (2π) · ηhm
```

### 24.2 Beskriv hvordan hydraulikmotoren kan reguleres

- **Flow:** variabel pumpe, flowventil eller bypass ændrer hastigheden.
- **Deplacement:** mindre vinkel og D giver højere hastighed og lavere moment.
- **Tryk:** trykventil begrænser momentet.
- **Retning og bremsning:** retningsventil og modholdsventil.

### 24.3 Hvilke parametre beskriver den volumetriske virkningsgrad for en hydraulikmotor, og hvordan opstår de fysiske størrelser, der beskriver den? Brug Figur 2

```
ηv = V_th / V_e = D · n / (V_th + V_læk)
```

V_th (den stiplede linje) er det volumen, deplacement og omdrejningstal kræver. V_e er det faktisk tilførte flow. Forskellen er lækage gennem spalter ved stempler, fordelerplade og lejer til drænet. Den vokser med trykket og med lavere viskositet.

### 24.4 Forklar hvordan et muslingediagram for en hydraulikmotor anvendes (Figur 3)

Akserne er omdrejningstal og moment (daNm). Diagrammet har kurver for trykfald, flow, afgiven effekt og total virkningsgrad ("muslingerne"). Kendes to størrelser, aflæses de øvrige.

Det bruges til at vælge motor og driftspunkt med høj virkningsgrad. Område A er kontinuerlig drift, B kun intermitterende. Over 100 bar og over 60 l/min må ikke forekomme samtidig.

### 24.5 Hvis motoren kører med 250 o/min ved et tryk på 80 bar, hvilke parametre kan aflæses og beregnes?

| Størrelse | Værdi |
|---|---|
| Moment | ca. 17 daNm = 170 Nm |
| Flow | ca. 50 l/min |
| Total virkningsgrad (kurverne) | lidt over 70 % |
| Område | A, kontinuerlig drift |

```
P_ud = M · 2π · n / 60 = 170 · 26,2 ≈ 4,5 kW

P_ind = 80 · 50 / 600 = 6,7 kW          ηtot = 4,5 / 6,7 ≈ 67 %
```

Forskellen mellem 67 % og kurvernes ca. 70 % kan skyldes aflæsningsusikkerheden.

> **Usikker** Alle værdier er aflæst på diagrammet og er omtrentlige.

### 24.6 Beskriv ud fra diagrammet Fig. 10.3, hvordan den volumetriske virkningsgrad for motoren kan bestemmes/beregnes

Brug deplacementet D ≈ 198 cm³/omdr. for OMP 200. Aflæs sammenhørende n og Q:

```
ηv = D · n / Q = 0,198 · 250 / 50 ≈ 0,99
```

Følger man flowlinjen 50 l/min fra lavt til højt tryk, falder omdrejningstallet. Ved 100 bar (ca. 242 o/min) fås ca. 96 %.

> **Usikker** Deplacementet er en katalogværdi og står ikke i diagrammet. Aflæsningen er følsom: nogle få o/min ændrer resultatet et par procentpoint.

## 25 · Omdrejningshastighedsregulering af dieselmotorer
sider: 41, 42

### 25.1 Beskriv reguleringsprincip generelt og for dieselmotorer. Tag udgangspunkt i Figur 1 og 2

Regulering er en lukket sløjfe: mål, sammenlign med ønsket værdi, korriger med et stelorgan.

**Figur 1:** niveauet W er den regulerede størrelse, og afløbet B er forstyrrelsen. Når afløbet øges, synker niveauet og svømmeren (X). Vægtstangen drejer om Y, Z løftes, og tilførslen A åbnes mere. Ligevægten findes ved et lidt lavere niveau (blivende afvigelse).

**Figur 2:** en hydraulisk regulator. Svængklodserne (12), drevet af motoren, måler omdrejningstallet. Fjederen (11) giver den ønskede værdi.

Ved stigende belastning falder omdrejningstallet. Svængklodserne klapper ind, og punkt 1 går ned. Punkt 2 og styreglideren (13) følger med. Trykolie (4) ledes under kraftstemplet (6), og olien ovenover løber til afløb (5). Stemplet går op og giver mere brændstof (7). Samtidig løfter punkt 3 armen (14), så glideren føres tilbage til midterstilling (tilbageføring). Ved faldende belastning sker det modsatte.

### 25.2 Beskriv begrebet statik (Figur 3)

Statik (droop) er det blivende fald i omdrejningstal fra tomgang til fuld last:

```
δ = (n_tomgang − n_fuldlast) / n_nom · 100 %
```

Typisk 3–5 %. Isokron regulering (0 %) holder konstant omdrejningstal.

Statik giver stabilitet og stabil lastfordeling mellem parallelkoblede generatorer. Lasten flyttes ved at ændre omdrejningsindstillingen (fjederspændingen), som parallelforskyder droop-linjen.

### 25.3 En dieselmotor driver en generator, der er parallelkoblet på et elnet. Motoren tilfører generatoren 1800 kW ved et effektivt middeltryk på 18 bar. Brændstoftilførslen reduceres, så belastningen falder til 1500 kW. Beregn det effektive middeltryk

Nettet fastholder omdrejningstallet. Da Pe = pe · Vs · n · z · i, er pe proportional med effekten:

```
pe2 = 18 · 1500 / 1800 = 15 bar
```

## 26 · Common rail i dieselmotor
sider: 43

### 26.1 Forklar, hvad et common rail-system er, og hvordan det fungerer i en dieselmotor

Trykdannelse og indsprøjtningsstyring er adskilt. Højtrykspumper holder brændstof under konstant, reguleret tryk i et fælles rør (rail, ofte 1000–2000 bar). Elektronisk styrede ventiler bestemmer, hvornår og hvor længe hver dyse får brændstof.

På figuren (MAN 32/44CR) driver knastakslen pumperne, og rail-enhederne er forbundet i serie.

### 26.2 Hvilke fordele har motorens common rail-system?

- Indsprøjtningstryk uafhængigt af omdrejningstal og last, god forstøvning også ved lav last
- Frit valg af tidspunkt og varighed, evt. flere indsprøjtninger
- Mindre røg, lavere forbrug og bedre afvejning mod NOx
- Jævnere last mellem cylindre, enklere tilpasning og diagnostik

### 26.3 Beskriv brændstoffets vej gennem brændstofsystemet i en motor med common rail-system

1. Servicetank → føde- og cirkulationspumpe → forvarmer, viskosimeter og filter
2. Indløb → regulerbar drosselventil → sugeventil
3. Højtrykspumpe → trykventil (kontraventil) → rail-enheder
4. Styreventil → indsprøjtningsventil → cylinder
5. Læk- og styreolie → retur til brændstofsystemet

En trykbegrænsningsventil sikrer railen, og en skylleventil tillader cirkulation af varmt brændstof før start (HFO) og trykaflastning.

### 26.4 Forklar forskellen mellem et common rail-system og et traditionelt mekanisk styret indsprøjtningssystem

| | Mekanisk | Common rail |
|---|---|---|
| Pumpe | En pr. cylinder, doserer og timer | Fælles trykforsyning |
| Tryk | Afhænger af omdrejningstal og last | Frit reguleret |
| Timing | Knast og skråkant (evt. VIT) | Elektronisk |
| Mængde | Pumpestemplets drejning | Ventilens åbningstid og railtryk |

### 26.5 Hvilke sensorsignaler bruger et common rail-system til at styre brændstofindsprøjtningen, og hvilken funktion har hvert af disse signaler?

| Signal | Funktion |
|---|---|
| Krumtapposition og omdrejninger | Timing og hastighedsregulering |
| Knastposition | Finder cylinder og arbejdstakt |
| Railtryk | Regulerer drosselventilen; indgår i dosering |
| Belastning og ønsket omdrejningstal | Brændstofmængde |
| Ladelufttryk og -temperatur | Røgbegrænsning og timing |
| Brændstoftemperatur og viskositet | Korrektion af mængde |
| Kølevand, smøreolie, udstødning | Korrektioner og beskyttelse |

### 26.6 Betyder et højere railtryk i et common rail-system altid bedre?

**Nej.** Højere tryk giver finere forstøvning, hurtigere forbrænding og mindre sod. Men det kan give mere NOx, højere maksimaltryk, større pumpeeffekt, mere slid og lækage samt brændstof på cylindervæggene ved lavt lufttryk. Det optimale tryk afhænger af driftspunktet.

## 27 · Starteluftsystem og motorstart
sider: 44, 45

### 27.1 Aflæs lufttrykket i alle startluftbeholdere

| Beholder | Tryk |
|---|---|
| Start 1 (12 m³) | 25,32 bar |
| Start 2 (12 m³) | 27,11 bar |
| Nødstartbeholder (4 m³) | 29,95 bar |

"Figur 1" og "Figur 2" i spørgsmålene er figurerne mærket 6 (startluft) og 7 (manøvresystem).

### 27.2 Kontrollér ud fra figuren om motoren er klar til start

Luftsiden ser klar ud:

- Start 1 er åben til hovedmotoren med 25,25 bar, og begge kompressorer lader den (134,5 + 134,5 ≈ 269)
- Styreluften er 7,10 bar
- Start 2 er lukket af og står med 27,11 bar som reserve
- Alle drænventiler er lukkede

Trykket er under de ca. 30 bar fulde tryk, men stiger. Dræn kondensat før start. Manøvresystemet skal også kontrolleres: torneværk udkoblet, blokeringsventiler åbne og luft til stede.

> **Usikker** Ventilstillingerne er tolket ud fra farven: grå = åben, sort = lukket.

### 27.3 Hvad er formålet med håndpumpen (hand pump) omtrent midt på figuren?

Den er forbundet til nødstartbeholderen. Man kan dermed manuelt opbygge eller supplere trykket uden elektricitet (dødt skib), så en hjælpemotor kan startes. I figuren er den slukket, og ventilen er lukket.

### 27.4 Forklar hvorfor der er drænledninger (Drain) forskellige steder i systemet, og aflæs om der er flow i nogen af drænene

Fugt kondenserer efter kompression og køling, og der kan følge olie med. Kondensatet skal ud ved mellemkølere, efterkølere, rør og beholdere for at undgå korrosion, vandslag, ventilfejl, mindre beholdervolumen og brand eller eksplosion fra olie.

**Alle dræn viser G 0,00, så der er intet flow.**

> **Usikker** Z-værdierne (fx 10,99 og 5,00) kan tyde på opsamlet kondensat. Det er en tolkning.

### 27.5 Forklar princippet for start af en 5L90MC hovedmotor. Brug Figur 2

1. **Forudsætninger:** torneværk udkoblet (spærreventil 5), blokeringsventiler åbne, styre-, sikkerheds- og startluft til stede. Efter længere stilstand slow turning (2).
2. Ahead/astern vælges. Omstyringsmekanismen (6) og startluftfordeleren stilles.
3. **Startordre:** styreluft åbner hovedstartventilen (1), og startluft fylder manifolden.
4. Fordeleren sender pilotluft til startventilen på den cylinder, der netop har passeret topdødpunktet.
5. Ventilen åbner, luften driver stemplet ned, og cylindrene følger i tændingsrækkefølge.
6. Ved startomdrejningstallet lukkes luften, og brændstof frigives (punkteringsventilerne aflastes).

### 27.6 Forklar hvorfor der er tilførsel af luft fra to separate systemer til startluftventilerne

**Hovedluften** (ca. 30 bar, stort rør) udfører arbejdet på stemplet. **Pilotluften** (tynde ledninger via fordeleren) åbner og lukker blot ventilen.

Dermed kan en lille fordeler styre store ventiler hurtigt og præcist, og store luftmængder gives kun til den rigtige cylinder. Manøvrelogikken forsynes desuden af styreluft (7 bar).

### 27.7 Forklar hvordan sekvens og varighed af tilførslen af startluft til de forskellige cylindre styres, og angiv navnet på den styrende komponent

De styres af **startluftfordeleren**, der drives synkront med motoren (knastakslen). Knastskiven aktiverer pilotventilerne i tændingsrækkefølgen, og knastprofilen bestemmer varigheden.

Der åbnes omkring TDP og lukkes før udstødsventilen åbner. For en 5-cylindret totakter skal åbningen være over 360/5 = 72°, så motoren kan starte fra enhver stilling.

### 27.8 Forklar sammenhængen mellem manøvresystemet (Figur 2) og starteluftsystemet (Figur 1)

Startluftsystemet leverer to forsyninger: **startluft** (udgang 020, 25 bar) til hovedstartventilen og **styreluft** (udgang 018, 7,1 bar) til manøvresystemet.

Manøvresystemet bestemmer via sine ventiler og sikringer, hvornår startluften må komme til cylindrene. Tallene afviger lidt mellem figurerne, da de viser forskellige tidspunkter.

## 28 · DTU-dieselmotor
sider: 46, 47

### 28.1 Beskriv definitionen af et brændstofs flammepunkt

Den laveste temperatur, korrigeret til 101,3 kPa, hvor brændstoffets dampe kort kan antændes af en ydre tændkilde under standardiserede forhold. For brændstof i skibe kræver SOLAS normalt mindst 60 °C.

### 28.2 Forklar, hvordan PME-apparatet (Pensky-Martens lukket kop) bruges til at bestemme GTL-brændstoffets flammepunkt

1. Rengør og tør koppen, og fyld GTL til mærket.
2. Sæt låg, termometer og omrører på.
3. Opvarm jævnt (typisk 5–6 °C/min) under omrøring.
4. Fra ca. 23 °C under forventet flammepunkt føres prøveflammen ned i koppen for hver 1 °C (2 °C ved flammepunkt over 110 °C). Omrøringen stoppes imens.
5. Temperaturen ved første tydelige opblusning aflæses.
6. Korriger for lufttrykket:

```
Tk = T_målt + 0,25 · (101,3 − p [kPa])
```

### 28.3 Forklar, hvilke driftsparametre der skal kontrolleres på motorens operationspanel før start, og hvorfor

| Parameter | Hvorfor |
|---|---|
| Startlufttryk | Nok energi til start |
| Smøreolietryk og -temperatur (forsmøring), også til turbolader | Undgå lejeskader |
| HT-vandtryk og -temperatur (forvarmet) | Mindre termisk spænding og koldkorrosion |
| LT-vandtryk og -temperatur | Køling af ladeluft og smøreolie |
| Brændstoftryk og -temperatur | Korrekt viskositet og forsyning |
| Alarmer og nødstop | Ingen aktive blokeringer; lampetest |
| Local/remote | Korrekt betjeningssted |
| Omdrejninger (motor og turbo) | 0 før start |

### 28.4 Forklar ud fra figuren, hvilke motorkomponenter der køles af generatorsættets HT- og LT-kreds, og beskriv kølevandets strømning gennem begge kredse

"Figur 1–3" i spørgsmålet svarer til figurerne mærket 8–10.

**HT:** pumpe → HT-trin i ladeluftkøleren → cylinderforinger/kølekappe → cylinderdæksel → termostatventil (80 °C). Ventilen sender vandet tilbage til pumpen eller ud af kredsen.

**LT:** pumpe → LT-trin i ladeluftkøleren → smøreoliekøler → termostatventil (40 °C) → recirkulation eller afgang.

Koldt vand tilføres udefra til begge pumpers sugeside, og det varme vand går retur i en fælles ledning.

### 28.5 Beskriv fordele og ulemper ved at måle motorparametre med generatorsættets sensorbaserede målesystem sammenlignet med en mekanisk indikator

| | Fordele | Ulemper |
|---|---|---|
| Sensorbaseret | Kontinuerlig måling, logning, alarmer, mange parametre, ingen manuel håndtering | Pris, kalibrering, fejl i elektronik; viser kun cylindertryk, hvis der er tryktransducere |
| Mekanisk indikator | Enkel, billig, uafhængig af strøm, direkte pV-diagram | Manuel, én cylinder ad gangen, øjebliksbillede, unøjagtig ved høje omdrejninger (inerti), planimetrering |

## 29 · Simulatorøvelse C
sider: 48, 42

### 29.1 Beskriv hvordan du praktisk kan beregne effekt, der fjernes fra motorens smøreolie (hvilke formler og værdier på figuren)

Grundformel (G i t/h divideres med 3,6 for kg/s):

```
Φ = ṁ · c · ΔT
```

Smøreolie: flow 19,88 t/h, olie ind 48,99 °C, bundkar 54,73 °C.

```
Φ_LO = 19,88/3,6 · 2,0 · (54,73 − 48,99) = 63 kW
```

Kontrol på vandsiden (16,01 t/h; 36,14 → 39,69 °C) giver 66 kW, altså god overensstemmelse.

> **Usikker** Figuren til spørgsmålet viser en stoppet motor (0 kW, 0 o/min, forvarmning), så tabene kan ikke beregnes ud fra den. Tallene her er fra skærmbilledet af hjælpemotoren i drift (side 42, under Figur 3 til spørgsmål 25). Antaget: c_olie = 2,0 og c_vand = 4,18 kJ/(kg·K).

### 29.2 Beskriv hvordan motorens køling af cylindre praktisk kan beregnes (hvilke formler og værdier på figuren)

Cylinderkøling (HT): flow 30,56 t/h, ind 78,46 °C, ud 82,63 °C.

```
Φ_cyl = 30,56/3,6 · 4,18 · (82,63 − 78,46) = 148 kW
```

### 29.3 Beskriv hvordan motorens køling af skylleluft praktisk kan beregnes (hvilke formler og værdier på figuren)

LT-flow 6,17 + 17,84 t/h (køler og bypass), 36,14 → 37,07 °C. HT-trinnet afgiver varme til luften (82,63 → 82,15 °C), som trækkes fra.

```
Φ_LT = 24,01/3,6 · 4,18 · 0,93 = 25,9 kW

Φ_HT = 30,56/3,6 · 4,18 · 0,48 = 17,0 kW

Φ_luft = 25,9 − 17,0 = 8,9 kW
```

Luftsiden (1813,7 kg/h; 68,72 → 62,34 °C) giver kun ca. 3 kW.

> **Usikker** De små temperaturforskelle gør tallet usikkert.

### 29.4 Beskriv hvordan du praktisk kan beregne røggastabet (hvilke formler og værdier på figuren)

Luft 1813,7 + brændstof 63,2 kg/h = 0,521 kg/s. Røggas efter turbolader 298,17 °C. Antaget cp,røg = 1,1 kJ/(kg·K) og omgivelser 25 °C.

```
Φ_røg = 0,521 · 1,1 · (298,17 − 25) = 157 kW
```

### 29.5 Beskriv hvordan du praktisk kan beregne udstrålingstabet fra motoren

Det findes som rest i energibalancen. Resten indeholder også generatortab og målefejl. Antaget Hi = 42.700 kJ/kg.

```
Φ_br = 63,2/3600 · 42.700 = 750 kW

Φ_rest = 750 − 275 − 157 − 148 − 63 − 9 = 98 kW
```

### 29.6 Skitser et Sankeydiagram for hjælpemotorsystemet på figuren

| Post | kW | % |
|---|---|---|
| Tilført med brændstof | 750 | 100 |
| Elektrisk effekt | 275 | 36,7 |
| Røggas | 157 | 20,9 |
| Cylinderkøling | 148 | 19,7 |
| Smøreolie | 63 | 8,5 |
| Ladeluftkøling | 9 | 1,2 |
| Udstråling, generator og rest | 98 | 13,1 |

![Sankeydiagram for hjælpemotoren](eksamen2026/sankey-29.jpg){.lys}

### 29.7 Vis hvordan du vil beregne hjælpemotorens totale virkningsgrad (økonomiske virkningsgrad)

```
η = P / (ṁ_br · Hi) = 275 / 750 = 36,7 %
```

Det er generatorsættets virkningsgrad (elektrisk effekt). Motorens egen findes med akseleffekten P / η_generator.

Specifikt forbrug: 63.200 g/h / 274,87 kW ≈ 230 g/kWh.

## 30 · Brændstofpumpe og -ventil
sider: 49, 50

### 30.1 Beskriv brændstofpumpens opbygning, virkemåde og regulering af brændstofmængde. Brug figurerne 2 og 3

"Figur 1, 2 og 3" i spørgsmålene svarer til figurerne mærket 11, 12 og 13.

Pumpen (Figur 12) består af pumpecylinder med porte, stempel med skråkant og længdenot, trykventil, reguleringsstang (5), reguleringsbøsning (6), returfjeder (8) og rullestøder på knasten. Knasten giver et fast slag, og fjederen fører stemplet tilbage.

Positionerne i Figur 13:

1. **Fyldning:** stemplet er nede, og brændstof strømmer ind.
2. **Fødning:** stemplet har lukket portene, trykket stiger, og der leveres.
3. **Afslutning:** skråkanten frigør spildporten, og trykket falder.
4. **Fuld last:** lang effektiv slaglængde.
5. **Dellast:** kort effektiv slaglængde.
6. **Stop:** noten står ud for porten, så der ikke leveres.

Mængden reguleres ved at dreje stemplet med reguleringsstangen. Slaglængden er uændret, men den effektive slaglængde ændres.

> **Usikker** Komponentnumrene er tolket ud fra tegningerne.

### 30.2 Forklar hvordan brændstofpumpen kan regulere indsprøjtningstidspunktet. Brug Figur 1

VIT-indekset hæver eller sænker pumpeforingen via et gevind. Hæves foringen, lukker stemplet portene senere, og indsprøjtningen begynder senere. Sænkes den, begynder den tidligere.

Brændstofindekset drejer fortsat stemplet og styrer mængden. VIT bruges til at holde højt maksimaltryk ved dellast (typisk omkring 75–85 % last) og dermed spare brændstof.

### 30.3 Beskriv brændstofventilens arbejdsprincip. Brug Figur 4

Brændstoffet går gennem tilgangen med stavfilter (11–12) og en boring til rummet ved nålens koniske skulder. Når trykkraften overstiger fjederkraften, løftes nålen, og brændstoffet forstøves gennem dysehullerne. Arealet vokser ved løft, så åbningen sker hurtigt.

Når pumpen aflaster, lukker fjederen nålen skarpt. Åbningstrykket indstilles med skruen over fjederen. Lækolie ledes bort (13), og ventilen (14) bruges til udluftning.

> **Usikker** Komponentnumrene er tolket ud fra tegningen.

### 30.4 Beskriv årsager til at overskydende brændstof ledes tilbage til servicetanken

- Pumperne forsynes med et overskud og er altid fyldte med stabilt tryk
- Cirkulationen holder temperatur og viskositet, også ved stop (HFO størkner ikke)
- Luft og gas føres væk, og dampdannelse undgås
- Pumper og ventiler køles eller holdes jævnt varme
- Ubrugt brændstof genbruges

I mange anlæg går returen til en blande- og udluftningstank frem for direkte til servicetanken.

### 30.5 En 4-takt 6-cylindret dieselmotor får 1 g brændstof pr. indsprøjtning pr. cylinder. Krumtapakslen roterer med 720 o/min, og det indicerede middeltryk er 22 bar. Bestem motorens brændstofforbrug i kg/s, og beskriv fremgangsmåden

En firetakter indsprøjter én gang pr. to omdrejninger:

```
f = 720 / (60 · 2) = 6 indsprøjtninger/s pr. cylinder

ṁ = 6 · 6 · 0,001 = 0,036 kg/s   (129,6 kg/h)
```

Det indicerede middeltryk (22 bar) skal ikke bruges til forbruget.
