/* Maskinenoter: "Før du svarer" til emnetrækket i Elektroteknik 2. Én lille guide pr. spørgsmål: hvilken aktivitet der skal laves først,
   og hvad man skal have målt eller fundet. Formler og svar hører ikke til her.
   nr: [aktivitet i labbets simulator (knappens data-act, 0 = ingen måling), hvad skal laves først, hvad skal du have klar]
   Teksterne følger aktiviteterne i modeller/el2/labN.html og svarene i noter/kilde/el2/00b-laeringsmaal.md. */
(function () {
  "use strict";
  const KOBLING = [4, "Sæt 100 V på primærsiden, og forbind primær- og sekundærsiden i ét punkt. Mål så spændingerne fra de sekundære klemmer til de primære.", "Primærspændingen, sekundærspændingen og spændingerne mellem B, C og b, c. Desuden lineal og passer."];
  const PARALLEL = [5, "Find først koblingscifferet på begge transformere (aktivitet 2). Sæt derefter begge på samme net, og sæt voltmetre mellem sekundærsiderne.", "Begge koblingscifre og tre spændinger mellem de klemmer, der skal samles."];
  const SYNK = [2, "Lav opstarten først (aktivitet 1), så generatoren kører med ca. 1.500 o/min. Magnetisér den derefter, og kontrollér fasefølgen.", "Spænding, frekvens og fasefølge for både generator og net samt synkronoskopets visning."];
  const GENTAB = [0, "Spørgsmålet kan besvares uden måling. Tænk generatoren igennem fra akslen til klemmerne.", "En liste over de steder, hvor der bliver afsat varme."];
  const GENSKEMA = [0, "Spørgsmålet kan besvares uden måling. Tegn skemaet for én fase, før du forklarer.", "Papir og blyant og navnene på alle dele i skemaet."];
  const PE = [0, "Opstillingen skal være koblet op, men spændingsløs. Mål gennemgang, før der bliver sat spænding på.", "En gennemgangstester på 200 mA og modstanden fra tavlens jord til udstyrets stel."];
  const SKILT = "Spørgsmålet kræver ingen måling, men du skal have aflæst typeskiltet på udstyret først.";

  // Lab: knappens data-act -> nummer og navn på aktiviteten, som det står i labbet
  window.TRAEK.AKT = {
    1: { 1: "1: Symmetrisk last i trekant", 2: "2: Symmetrisk last med spoler", 3: "3: Usymmetrisk last i stjerne med nul", 4: "4: Usymmetrisk last i stjerne uden nul" },
    2: { 1: "1: Opstart af drivmotor", 2: "2: Remanent spænding", 3: "3: Magnetiseringskarakteristik", 4: "4: Belastningskarakteristik" },
    3: { 1: "1: Opstart og viklingsmodstand", 2: "2: Effektforhold", 3: "3: Tab, forenklet metode", 4: "4: Tab, fuld metode", 5: "5: Fasekompensering" },
    5: { 1: "1: Tomgangsforsøg", 2: "2: P₀ og spænding", 3: "3: Kortslutningsforsøg", 4: "4: Spændingsfald" },
    6: { 1: "1: Kortslutningsforsøg, 3-faset", 2: "1: Kortslutningsforsøg, 2-faset", 3: "1: Kortslutningsforsøg, 1-faset", 4: "2: Koblingsciffer", 5: "3: Paralleldrift" },
    7: { 1: "1: Opstart", 2: "2: Synkronisering og indkobling", 3: "3: Belastning", 4: "4: Afkobling og frekvensstatik" },
    8: { 1: "1: Opstart og tomgang", 2: "2: Belastning", 3: "3: Harmoniske", 4: "4: Lavere hastighed" },
  };
  window.TRAEK.GUIDE = {
    // Lab 1
    "1.1": [0, "Gør opstillingen spændingsløs, og find begge ender på de tre grene, før du kobler.", "Tre grene med mærkede ender, og hvilken spænding hver gren kan tåle."],
    "1.2": [1, "Gør opstillingen spændingsløs, og kontrollér først, at hver gren kan tåle 400 V.", "Grenenes mærkespænding og mærkeeffekt."],
    "1.3": [1, "Kobl belastningen op i stjerne eller trekant, og mål modstanden i hver gren, mens den er spændingsløs. Så ved du, hvad du skal regne på.", "Netspændingen, modstanden i hver gren, og om der er koblet i stjerne eller trekant."],
    "1.4": [3, "Find først ud af, om lasten er symmetrisk, og om nullen er ført med frem. Sammenlign aktivitet 1, 3 og 4, som bruger hver sin metode.", "Koblingen, antallet af ledere og modstanden i de tre grene."],
    "1.5": [1, "Regn den forventede værdi ud, før du måler. Mål modstanden først, mens lasten er spændingsløs og koblet fra.", "Modstand, spænding og strøm samt den beregnede strøm at sammenligne med."],
    "1.6": [0, SKILT, "Begge spændinger på skiltet og netspændingen i laboratoriet."],
    "2.1": [4, "Mål modstanden i de tre grene, mens lasten er spændingsløs. De må ikke være ens, for så er der ingen forskydning.", "R₁, R₂ og R₃ og nettets fasespænding."],
    "2.2": [4, "Kobl den usymmetriske last i stjerne, og fjern nullen til stjernepunktet, før du måler.", "Et voltmeter mellem stjernepunktet og nettets nul samt de tre spændinger over grenene."],
    "2.3": [3, "Kobl den usymmetriske last i stjerne med nul, og sæt spænding på. Så går der strøm i alle fire ledere.", "Strømmen i hver faseleder og i nullen, målt med tang."],
    "2.4": [0, "Spørgsmålet kan besvares uden måling. Find pilen på tangen, og se, hvilken vej forbrugeren ligger.", "En strømtang og et wattmeter at forklare ud fra."],
    "2.5": [4, "Vælg først wattmetermetode ud fra lasten. Sæt lusen over strømspolen, før der bliver tændt, og fjern den, når strømmen er faldet til ro.", "Visningen på hvert wattmeter med fortegn."],
    "2.6": [0, "Lav en måling først, for usikkerheden regnes ud fra det, instrumentet viser.", "Den viste værdi, instrumentets opløsning og tolerancen fra databladet."],
    // Lab 2
    "3.1": [3, "Lav opstarten (aktivitet 1), og kør 1.500 o/min uden last. Mål den remanente spænding (aktivitet 2), før magnetiseringen bliver tilsluttet.", "Den remanente spænding og sammenhørende værdier af magnetiseringsstrøm og spænding."],
    "3.2": [3, "Optag magnetiseringskarakteristikken først, både op og ned. Så kan du se, at kurven ikke følger den samme vej tilbage.", "Målepunkterne for stigende og faldende magnetiseringsstrøm."],
    "3.3": GENSKEMA,
    "3.4": [1, "Kør drivmotoren op til 1.500 o/min, og magnetisér til 400 V, før der bliver koblet last på.", "Spænding, frekvens og fasefølge samt lastens størrelse."],
    "3.5": PE,
    "3.6": [3, "Kontrollér først, at generatoren kører med 1.500 o/min, og at der går magnetiseringsstrøm.", "Omdrejningstallet, magnetiseringsstrømmen og spændingen på alle tre faser."],
    "4.1": [4, "Indstil 400 V og 1.500 o/min i tomgang, før du kobler last på. Rør ikke magnetiseringen bagefter.", "Sammenhørende værdier af spænding og strøm for resistiv, induktiv og kapacitiv last."],
    "4.2": [4, "Optag belastningskarakteristikken først, så du har et punkt at tegne vektordiagrammet ud fra.", "Fasespænding, strøm, cos φ og synkronreaktansen."],
    "4.3": [0, "Spørgsmålet kan besvares uden måling. Tegn ækvivalentskemaet, og del synkronreaktansen op i to.", "Ækvivalentskemaet og vektordiagrammet."],
    "4.4": [0, SKILT, "Mærkespænding, mærkestrøm og mærkeeffekt samt de største værdier, der kan komme i forsøget."],
    "4.5": [1, "Hav tilslutningsdiagrammet klar, og sørg for, at alt er spændingsløst. Jordforbindelserne kobles først.", "Diagrammet, en gennemgangstester og underviserens godkendelse, før der tændes."],
    "4.6": GENTAB,
    // Lab 3
    "5.1": [2, "Kalibrér momentet til 0 Nm i tomgang (aktivitet 1). Start motoren direkte med lus over strømspolen, og belast den derefter.", "Spænding, strøm, wattmeterets visning, moment og omdrejningstal ved samme belastning."],
    "5.2": [2, "Motoren skal være startet og belastet, så strømmen er til at aflæse.", "Tre aflæsninger med tangen: om én, to og tre faseledere."],
    "5.3": [2, "Motoren skal køre, og wattmeteret skal være koblet ind. Se efter, hvilken fase strømspolen og spændingsspolen sidder på.", "Fortegnet på visningen og retningen på strømspolen eller tangen."],
    "5.4": [2, "Mål motoren i tomgang og ved flere belastninger, og hold øje med den reaktive effekt.", "Spænding, strøm, P og Q i tomgang og ved fuld last."],
    "5.5": [0, "Spørgsmålet kan besvares uden måling, men aflæs typeskiltet først, så du ved, hvor stor mærkestrømmen er.", "Mærkestrømmen og papir til at skitsere strøm som funktion af tid."],
    "5.6": [3, "Lav først målingen af effektforholdene (aktivitet 2), og beregn derefter tabene, så pilene får tal på.", "Optagen effekt, akseleffekt og tabene i stator og rotor."],
    "6.1": [2, "Kalibrér momentet til 0 Nm i tomgang (aktivitet 1). Start motoren direkte med lus over strømspolerne, og belast den derefter.", "W1 og W2 med fortegn, spænding, strøm, moment og omdrejningstal."],
    "6.2": [2, "Find først ud af, hvilken fase W3's strømspole sidder i, og hvor spændingsspolen er forbundet.", "Visningen på W1, W2 og W3 ved samme belastning."],
    "6.3": [1, "Afbryd motoren fra nettet, åbn klemdækslet, og tag laskerne af, før du måler.", "Tre modstande: U1–U2, V1–V2 og W1–W2."],
    "6.4": [0, "Aflæs typeskiltet først. Motoren skal være beregnet til trekant på nettets spænding.", "Motorens spændinger, mærkestrømmen og belastningen ved start."],
    "6.5": [5, "Gør opstillingen spændingsløs, og aflad kondensatorerne, før du kobler. Batteriet skal være slukket ved start.", "Kondensatorernes mærkespænding og motorens tilslutning."],
    "6.6": [0, "Spørgsmålet kan besvares uden måling. Skal der tal på skemaet, skal du først have målt viklingsmodstanden (aktivitet 1) og tomgang (aktivitet 2).", "Papir og blyant, og eventuelt slippet ved den belastning, du forklarer."],
    "7.1": [2, "Kalibrér momentet til 0 Nm i tomgang med feltet på MIN (aktivitet 1), og belast derefter motoren.", "Moment og omdrejningstal ved samme belastning."],
    "7.2": [2, "Lad motoren køre i tomgang uden belastning, og mål den optagne effekt med feltet på MIN og på MAX.", "To værdier af P₀ og de to stillinger af magnetiseringen."],
    "7.3": [1, "Afbryd motoren fra nettet. Se, om laskerne sidder i stjerne eller trekant, før du måler.", "Modstanden mellem to klemmer og motorens kobling."],
    "7.4": [3, "Mål viklingsmodstanden (aktivitet 1) og motoren i tomgang og ved fuld last (aktivitet 2), før du regner.", "Viklingsmodstand, P₀ i tomgang samt P₁, strøm og omdrejningstal ved fuld last."],
    "7.5": [4, "Mål viklingsmodstanden (aktivitet 1) og motoren i tomgang og ved fuld last (aktivitet 2). Lav helst den forenklede beregning først (aktivitet 3).", "Som i den forenklede model, plus tomgangsstrømmen og friktionstabet."],
    "7.6": [5, "Mål motorens effekt og cos φ uden kondensatorer først, og beslut, hvilken cos φ du vil op på.", "P, cos φ før og ønsket cos φ samt spændingen over hver kondensator."],
    // Lab 5
    "10.1": [1, "Åbn sekundærsiden. Start med 0 V og lus over strømspolerne, og skru derefter op til nominel spænding.", "U₁, I₀, P₀ (W1 + W2 med fortegn) og sekundærspændingen U₂₀."],
    "10.2": [2, "Lav tomgangsforsøget først (aktivitet 1), så du har tabet ved nominel spænding. Mål det igen ved 25, 50 og 75 %.", "Sammenhørende værdier af spænding og P₀."],
    "10.3": [1, "Du skal have lavet tomgangsforsøget, før du kan beregne tværimpedansen.", "U₁, I₀ og P₀ fra tomgangsforsøget."],
    "10.4": [1, "Lav tomgangsforsøget først, og sammenlign tomgangsstrømmen med mærkestrømmen.", "I₀ fra forsøget og I_N fra typeskiltet."],
    "10.5": [1, "Lav både tomgangsforsøget (aktivitet 1) og kortslutningsforsøget (aktivitet 3) med to wattmetre.", "W1 og W2 med fortegn fra begge forsøg."],
    "10.6": [3, "Du skal have lavet både tomgangsforsøget (aktivitet 1) og kortslutningsforsøget (aktivitet 3).", "P₀, P_k, mærkeeffekten, belastningsgraden og cos φ."],
    "11.1": [3, "Kontrollér, at der er 0 V på sekundærsiden, før kortslutningen bliver sat på. Skru derefter langsomt op, til strømmen er nominel.", "Mærkestrømmen fra typeskiltet samt U₁k, strømmen og P_k."],
    "11.2": [3, "Lav kortslutningsforsøget først, så du kender kobbertabet ved mærkestrøm.", "P_k, laststrømmen og mærkestrømmen."],
    "11.3": [3, "Du skal have lavet kortslutningsforsøget, før du kan beregne impedanserne. Skal de henføres, skal du også bruge omsætningsforholdet.", "U₁k, strømmen og P_k samt omsætningsforholdet fra tomgangsforsøget."],
    "11.4": [3, "Lav begge forsøg først (aktivitet 1 og 3), og sammenlign strømmen i tomgang med mærkestrømmen.", "I₀ ved nominel spænding, mærkestrømmen og kortslutningsspændingen."],
    "11.5": [4, "Kend først R og X i det, strømmen løber igennem: fra kortslutningsforsøget (aktivitet 3) for transformeren. Mål derefter spændingen før og efter med last på.", "Spændingen før og efter, strømmen, cos φ samt R og X."],
    "11.6": [3, "Du skal kende kortslutningsspændingen for begge transformere, fra typeskiltet eller fra kortslutningsforsøget.", "Mærkeeffekt og e_k for begge transformere samt den samlede last."],
    // Lab 6
    "12.1": KOBLING, "12.2": PARALLEL,
    "12.3": [4, "Mål først mellem de to sider uden en forbindelse, og derefter med. Så kan du vise forskellen.", "To aflæsninger af den samme spænding, før og efter forbindelsen er lavet."],
    "12.4": [0, "Spørgsmålet kan besvares uden måling. Tegn de to viklinger, før du forklarer.", "En skitse af trekanten på primærsiden og stjernen med nul på sekundærsiden."],
    "12.5": [0, "Spørgsmålet kan besvares uden måling. Skitsér spænding og flux i det øjeblik, der bliver koblet ind.", "Papir til to kurver: spændingen og fluxen."],
    "12.6": [0, "Spørgsmålet kan besvares uden måling. Skitsér magnetiseringskurven, og vis, hvor jernet går i mætning.", "Magnetiseringskurven og ækvivalentskemaet."],
    "13.1": KOBLING, "13.2": PARALLEL,
    "13.3": [0, "Tomgangsforsøget laves i Lab 5 (aktivitet 1): nominel spænding på primærsiden og åben sekundærside.", "P₀ og I₀ fra tomgangsforsøget."],
    "13.4": [0, "Målingerne laves i Lab 5 (aktivitet 3 og 4). Du skal have et eksempel med tal, før fejlen kan vises.", "Spænding, strøm, cos φ samt R og X."],
    "13.5": [0, "Spørgsmålet kan besvares uden måling. Tegn vektordiagrammet for spændingsfaldet først.", "Vektordiagrammet og Bog 3, side 64."],
    "13.6": [0, "Spørgsmålet kan besvares uden måling. Slå tegnet op i Bog 3 under måletransformere først.", "Strømtransformerens omsætning, for eksempel 100/5 A."],
    "14.1": [1, "Sæt den 3-fasede kortslutning på ved 0 V, og skru op, til strømmen er nominel. Brug den samme spænding til den 2-fasede og den 1-fasede.", "Sekundærstrømmene ved alle tre slags kortslutning, eller mærkestrøm og e_k til beregningen."],
    "14.2": [1, "Lav de tre kortslutningsforsøg først, så du kan holde modellen op mod målingerne.", "Sekundærstrømmene ved 3-, 2- og 1-faset kortslutning."],
    "14.3": [3, "Mål strømmene på primærsiden ved alle tre slags kortslutning. Den 1-fasede viser forskellen tydeligst.", "Alle tre primære linjestrømme ved hver kortslutning."],
    "14.4": PARALLEL, "14.5": PARALLEL,
    "14.6": [0, SKILT, "Mærkeeffekt, spændinger, mærkestrøm og e_k."],
    // Lab 7
    "15.1": SYNK,
    "15.2": [3, "Generatoren skal være synkroniseret og koblet ind på nettet først (aktivitet 1 og 2).", "P, Q og strømmen, før og efter du ændrer moment og magnetisering."],
    "15.3": [0, "Spørgsmålet kan besvares uden måling. Gennemgå indkoblingen trin for trin (aktivitet 1 og 2), og peg på det udstyr, du bruger undervejs.", "Styretavlen eller et billede af den."],
    "15.4": [3, "Generatoren skal være koblet ind på nettet (aktivitet 2). Pålast derefter først P og så Q, så du har punkter at tegne.", "Spænding, strøm, P, Q og cos φ før og efter hver ændring."],
    "15.5": [0, "Spørgsmålet kan besvares uden måling. Tænk på, hvad der sker med spændingen, når lasten ændrer sig.", "Sammenhængen mellem magnetisering og spænding."],
    "15.6": [0, "Opgaven kan regnes uden måling. I labbet svarer den til at koble generatoren af ved 600 W (aktivitet 4).", "Statikken, mærkefrekvensen og lasten før og efter aflastningen."],
    "16.1": SYNK,
    "16.2": [3, "Generatoren skal være koblet ind på nettet og levere P (aktivitet 2 og første del af aktivitet 3). Ændr derefter kun magnetiseringen.", "P, Q, strøm og cos φ ved mindst to værdier af magnetiseringsstrømmen."],
    "16.3": [4, "Generatoren skal være koblet ind på nettet. Aflast P til 100–150 W, og bring Q tæt på 0, før du kobler fra.", "P, Q og strømmen lige før afbryderen bliver åbnet."],
    "16.4": GENTAB,
    "16.5": [0, "Spørgsmålet kan besvares uden måling. Skal du regne på det, skal du kende spændingen i tomgang og ved fuld last.", "Tomgangsspænding, spænding ved fuld last og mærkespænding."],
    "16.6": GENSKEMA,
    "17.1": SYNK,
    "17.2": [2, "Lav opstarten først (aktivitet 1), og følg instrumenterne, mens du nærmer dig indkoblingen.", "Visningen på alle fire instrumenter lige før indkobling."],
    "17.3": [0, "Spørgsmålet kan besvares uden måling. Tænk på belastningskarakteristikken fra Lab 2 (aktivitet 4), hvor magnetiseringen blev holdt fast.", "Hvordan spændingen ændrer sig med lasten uden regulering."],
    "17.4": [0, "Spørgsmålet kan besvares uden måling. Tegn spændingen som funktion af Q, før du forklarer.", "Tomgangsspænding, spænding ved fuld last og mærkespænding."],
    "17.5": [4, "Kobl generatoren af ved lav og ved høj last, og aflæs frekvensen hver gang.", "Frekvensen før og efter afkobling samt lasten."],
    "17.6": [0, "Spørgsmålet kan besvares uden måling. Få styr på frekvensstatik først, for isokron drift er et særtilfælde af den.", "En skitse af frekvensen som funktion af P."],
    // Lab 8
    "18.1": [0, "Spørgsmålet kan besvares uden måling. Tegn de tre dele i rækkefølge, før du forklarer.", "En skitse med net, frekvensomformer og motor."],
    "18.2": [2, "Mål strømmen før frekvensomformeren ved mindst to belastninger, så du kan vise, hvad lasten betyder.", "Strømmens kurveform og THDi ved lav og høj last."],
    "18.3": [3, "Start motoren (aktivitet 1), og belast den, for eksempel med 2/3 last. Mål derefter før frekvensomformeren.", "Grundtonen I₁ og de harmoniske strømme I₅, I₇, I₁₁ og I₁₃."],
    "18.4": [1, "Gør opstillingen spændingsløs, mens spændingsledninger og tænger bliver sat på. Tangens pil skal pege mod frekvensomformeren.", "Nettypen, tangens omsætning og en kontrol af fasefølgen."],
    "18.5": [3, "Mål strømmen før frekvensomformeren først, og sammenlign dens form med spændingens.", "Kurveformerne for spænding og strøm samt de harmoniske."],
    "18.6": [2, "Mål før frekvensomformeren med last på motoren, så du har alle effekterne.", "P, Q, D, S og cos φ samt THDi."],
    "19.1": [2, "Start motoren (aktivitet 1), belast den, og sæt meteret før frekvensomformeren.", "Spænding, I₁, cos φ og P før frekvensomformeren."],
    "19.2": [2, "Mål ved samme belastning både før og efter frekvensomformeren.", "P før frekvensomformeren og udgangseffekten fra dens display."],
    "19.3": [2, "Mål før frekvensomformeren med last på motoren først. Så kan du vise forskellen med tal.", "P, S, cos φ og THDi."],
    "19.4": [0, "Spørgsmålet kan besvares uden måling. Tegn et snit gennem rotoren først.", "En skitse af rotoren med den lette og den svære vej for feltet."],
    "19.5": [1, "Lad motoren køre i tomgang, og sammenlign omdrejningstallet med frekvensen. Resten kan forklares ud fra en skitse af rotoren.", "Omdrejningstal, frekvens og poltal."],
    "19.6": [2, "Mål virkningsgraden ved flere belastninger først, så du har tal at støtte dig til.", "Virkningsgraden for motoren og strømmen efter frekvensomformeren."],
  };
})();
