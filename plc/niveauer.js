/* Maskinenoter PLC-simulator: niveauer, opgaver og testcases.
   Hver opgave har en historie, krav, hints, et løsningsforslag (Logix neutral text) og en testsuite,
   der kører programmet i en controller uden anlæg og tjekker udgangene trin for trin. */
(function (root) {
  "use strict";
  const PLC = root.PLC;

  /* ---------- Motoranlægget: I/O-listen (samme som i anlaeg.js) ---------- */
  const MOTOR_IO = [
    { navn: "Stop_PB",   adresse: "Local:1:I.Data.0", retning: "ind", tekst: "S0 Stop. NC: 1 når den IKKE er trykket", nc: true },
    { navn: "Start_PB",  adresse: "Local:1:I.Data.1", retning: "ind", tekst: "S1 Start frem (NO)" },
    { navn: "Rev_PB",    adresse: "Local:1:I.Data.2", retning: "ind", tekst: "S2 Start baglæns (NO)" },
    { navn: "Reset_PB",  adresse: "Local:1:I.Data.3", retning: "ind", tekst: "S3 Reset / kvittér (NO)" },
    { navn: "Test_PB",   adresse: "Local:1:I.Data.4", retning: "ind", tekst: "S4 Lampetest (NO)" },
    { navn: "Klar_SW",   adresse: "Local:1:I.Data.5", retning: "ind", tekst: "S5 Nøglekontakt Driftklar (1 = til)" },
    { navn: "Motor_OL",  adresse: "Local:1:I.Data.6", retning: "ind", tekst: "F2 Termorelæ. NC: 1 = OK, 0 = udløst", nc: true },
    { navn: "Box_Eye",   adresse: "Local:1:I.Data.7", retning: "ind", tekst: "B1 Fotocelle (1 = kasse foran)" },
    { navn: "Motor_K1",  adresse: "Local:2:O.Data.0", retning: "ud",  tekst: "K1 Kontaktor, motor frem" },
    { navn: "Motor_K2",  adresse: "Local:2:O.Data.1", retning: "ud",  tekst: "K2 Kontaktor, motor baglæns" },
    { navn: "Lamp_Run",  adresse: "Local:2:O.Data.2", retning: "ud",  tekst: "H1 Grøn lampe, drift" },
    { navn: "Lamp_Fault",adresse: "Local:2:O.Data.3", retning: "ud",  tekst: "H2 Rød lampe, fejl" },
    { navn: "Lamp_Info", adresse: "Local:2:O.Data.4", retning: "ud",  tekst: "H3 Gul lampe, info / service" },
    { navn: "Horn",      adresse: "Local:2:O.Data.5", retning: "ud",  tekst: "P1 Horn" },
  ];
  const HVILE = { Stop_PB: 1, Motor_OL: 1 };   // NC-kontakter er 1, når intet sker

  /* ---------- Niveauer ---------- */
  const NIVEAUER = [
    { n: 1, navn: "Ladder basis", kort: "Kontakter, spoler, AND, OR og selvhold", klar: true,
      intro: "Her lærer du de første ladder-instruktioner: XIC, XIO og OTE. Du bygger AND og OR med serie og grene, og til sidst den klassiske start/stop med selvhold og gensidig spærring." },
    { n: 2, navn: "Ladder videre", kort: "Latch, one-shot, timere og tællere", klar: true,
      intro: "Nu kommer hukommelsen ind: OTL og OTU, flanker med ONS, timerne TON, TOF og RTO og tællerne CTU med RES. Det er de byggeklodser, næsten alle eksamensopgaver bruger." },
    { n: 3, navn: "Function Block (FBD)", kort: "Samme logik i funktionsblokke", klar: true,
      intro: "De samme opgaver som i ladder, men nu i funktionsblokke. Blokkene udføres i dataflow-rækkefølge, og ledningerne viser, hvor signalet går hen. IREF er et tag, der læses ind, og OREF er et tag, der skrives ud." },
    { n: 4, navn: "Structured Text (ST)", kort: "IF, CASE, variabler og analoge værdier", klar: false },
    { n: 5, navn: "Sequential Function Chart (SFC)", kort: "Trin, transitioner og actions i ladder/ST", klar: false },
    { n: 6, navn: "Flere programmer samtidig", kort: "SFC, ladder og ST side om side", klar: false },
    { n: 7, navn: "Eksamen og fejlfinding", kort: "Find fejlen og løs hele anlæg", klar: false },
  ];

  /* ---------- Opgaver ----------
     test: trin i rækkefølge.  { t, saet:{tag:v}, vent:ms, forvent:{tag:v} }  eller  { t, puls:"tag" }  eller  { t, fn:c=>true|"fejl" }
     Efter saet/puls ventes 200 ms (kan ændres med vent), før forvent tjekkes. */
  const OPGAVER = [
    /* ================= NIVEAU 1 ================= */
    { id: "1-1", niveau: 1, titel: "Din første rung",
      historie: "Den grønne lampe H1 skal lyse, så længe du holder startknappen S1 inde. Slipper du knappen, slukker lampen.",
      krav: ["Lamp_Run er tændt, mens Start_PB holdes inde", "Lamp_Run er slukket, når Start_PB er sluppet"],
      io: ["Start_PB", "Lamp_Run"],
      hints: ["En betingelse til venstre, en udgang til højre. Vælg rung 0, og klik på XIC i værktøjslinjen.",
              "Skriv Start_PB i XIC'ens tag-felt. Klik så på XIC'en og vælg OTE, og giv den tagget Lamp_Run."],
      loesning: [["Lampen følger knappen", "XIC(Start_PB)OTE(Lamp_Run);"]],
      forklaring: "XIC er sand, når bitten er 1. OTE skriver rungens resultat til bitten i hvert scan, så lampen følger knappen.",
      test: [
        { t: "Ingen knap trykket: lampen er slukket", vent: 100, forvent: { Lamp_Run: 0 } },
        { t: "Hold S1 Start inde: lampen lyser", saet: { Start_PB: 1 }, forvent: { Lamp_Run: 1 } },
        { t: "Slip S1: lampen slukker", saet: { Start_PB: 0 }, forvent: { Lamp_Run: 0 } },
      ] },
    { id: "1-2", niveau: 1, titel: "XIO: når noget IKKE sker",
      historie: "Den gule lampe H3 skal lyse, når anlægget IKKE er driftklart, altså når nøglekontakten S5 står på fra. Drejer man nøglen til, slukker lampen.",
      krav: ["Lamp_Info lyser, når Klar_SW er 0", "Lamp_Info er slukket, når Klar_SW er 1"],
      io: ["Klar_SW", "Lamp_Info"],
      hints: ["XIO (Examine If Open) er sand, når bitten er 0.", "Én rung: XIO(Klar_SW) og så OTE(Lamp_Info)."],
      loesning: [["Gul lampe: ikke driftklar", "XIO(Klar_SW)OTE(Lamp_Info);"]],
      forklaring: "XIO spørger om bitten er 0. Den svarer til en NC-kontakt i et relæskema, men det er programmet, der vender signalet, ikke ledningsføringen.",
      test: [
        { t: "Nøglen står på fra: gul lampe lyser", vent: 100, forvent: { Lamp_Info: 1 } },
        { t: "Drej nøglen til: gul lampe slukker", saet: { Klar_SW: 1 }, forvent: { Lamp_Info: 0 } },
        { t: "Drej nøglen fra igen: gul lampe lyser", saet: { Klar_SW: 0 }, forvent: { Lamp_Info: 1 } },
      ] },
    { id: "1-3", niveau: 1, titel: "Stopknappen er en NC-kontakt",
      historie: "Stopknappen S0 er koblet som NC (normally closed). Det er standard af sikkerhedsgrunde: knækker ledningen, ser PLC'en det som et tryk på stop. Det betyder, at Stop_PB er 1, når ingen rører knappen, og 0 når den trykkes. Den røde lampe H2 skal lyse, mens stop holdes inde.",
      krav: ["Lamp_Fault er slukket, når ingen trykker på stop", "Lamp_Fault lyser, mens S0 Stop holdes inde"],
      io: ["Stop_PB", "Lamp_Fault"],
      hints: ["Kig på Stop_PB i tag-listen, mens du trykker på knappen. Hvilken værdi har den, når den er trykket?",
              "Når stop trykkes, bliver bitten 0. Så skal du bruge XIO."],
      loesning: [["Rød lampe, mens stop trykkes (NC-knap: 0 = trykket)", "XIO(Stop_PB)OTE(Lamp_Fault);"]],
      forklaring: "Fordi stopknappen er NC, er signalet 1 i hvile. Et tryk giver 0, så XIO(Stop_PB) er sand, mens knappen trykkes. Derfor bruger man XIC(Stop_PB) i en start/stop-rung: den er sand, så længe ingen trykker stop.",
      test: [
        { t: "Ingen trykker stop (Stop_PB = 1): rød lampe er slukket", vent: 100, forvent: { Lamp_Fault: 0 } },
        { t: "Hold S0 Stop inde (Stop_PB = 0): rød lampe lyser", saet: { Stop_PB: 0 }, forvent: { Lamp_Fault: 1 } },
        { t: "Slip S0: rød lampe slukker", saet: { Stop_PB: 1 }, forvent: { Lamp_Fault: 0 } },
      ] },
    { id: "1-4", niveau: 1, titel: "AND: to betingelser i serie",
      historie: "Båndet må kun køre (jog), mens S1 Start holdes inde OG nøglekontakten S5 Driftklar står på til. Det er to kontakter efter hinanden i samme rung.",
      krav: ["Motor_K1 kører kun, når både Start_PB og Klar_SW er 1", "Slipper man knappen, stopper motoren"],
      io: ["Start_PB", "Klar_SW", "Motor_K1"],
      hints: ["To kontakter i serie er AND: begge skal være sande, før der kommer strøm igennem.",
              "XIC(Start_PB) XIC(Klar_SW) OTE(Motor_K1)."],
      loesning: [["Jog: start og driftklar", "XIC(Start_PB)XIC(Klar_SW)OTE(Motor_K1);"]],
      forklaring: "Instruktioner i serie på samme rung giver AND. Rækkefølgen af kontakterne er ligegyldig for resultatet.",
      test: [
        { t: "Kun Start: motoren står stille", saet: { Start_PB: 1, Klar_SW: 0 }, forvent: { Motor_K1: 0 } },
        { t: "Kun Driftklar: motoren står stille", saet: { Start_PB: 0, Klar_SW: 1 }, forvent: { Motor_K1: 0 } },
        { t: "Start og Driftklar: motoren kører", saet: { Start_PB: 1, Klar_SW: 1 }, forvent: { Motor_K1: 1 } },
        { t: "Slip Start: motoren stopper", saet: { Start_PB: 0 }, forvent: { Motor_K1: 0 } },
      ] },
    { id: "1-5", niveau: 1, titel: "OR: en gren",
      historie: "Den røde fejllampe H2 skal lyse, hvis termorelæet F2 er udløst, ELLER hvis man holder lampetest S4 inde. Termorelæet er også en NC-kontakt: Motor_OL er 1, når alt er OK, og 0 når det er udløst.",
      krav: ["Lamp_Fault lyser, mens Test_PB holdes inde", "Lamp_Fault lyser, når Motor_OL er 0 (udløst)", "Ellers er Lamp_Fault slukket"],
      io: ["Test_PB", "Motor_OL", "Lamp_Fault"],
      hints: ["OR laves med en gren (branch): to ben i parallel, hvor det er nok, at ét af dem er sandt.",
              "Sæt XIC(Test_PB) ind, vælg den og klik på Gren. Vælg det tomme ben og sæt en XIO(Motor_OL) ind."],
      loesning: [["Fejllampe: lampetest eller termorelæ udløst", "[XIC(Test_PB),XIO(Motor_OL)]OTE(Lamp_Fault);"]],
      forklaring: "En gren (BST/BND i Studio 5000) giver OR. Bemærk XIO på termorelæet: det er NC, så 0 betyder udløst.",
      test: [
        { t: "Alt OK: lampen er slukket", vent: 100, forvent: { Lamp_Fault: 0 } },
        { t: "Hold lampetest S4 inde: lampen lyser", saet: { Test_PB: 1 }, forvent: { Lamp_Fault: 1 } },
        { t: "Slip S4: lampen slukker", saet: { Test_PB: 0 }, forvent: { Lamp_Fault: 0 } },
        { t: "Termorelæet udløser (Motor_OL = 0): lampen lyser", saet: { Motor_OL: 0 }, forvent: { Lamp_Fault: 1 } },
        { t: "Termorelæet resettes: lampen slukker", saet: { Motor_OL: 1 }, forvent: { Lamp_Fault: 0 } },
      ] },
    { id: "1-6", niveau: 1, titel: "Start/stop med selvhold",
      historie: "Nu den vigtigste rung af dem alle. Et kort tryk på S1 Start skal starte motoren, og den skal blive ved med at køre, når knappen slippes. S0 Stop og et udløst termorelæ F2 stopper motoren. Den grønne lampe H1 viser, at motoren kører. Når termorelæet resettes, må motoren IKKE starte af sig selv.",
      krav: ["Kort tryk på Start_PB starter Motor_K1, og den bliver kørende", "Stop_PB eller Motor_OL = 0 stopper motoren",
             "Motoren starter ikke igen af sig selv", "Lamp_Run lyser, når motoren kører"],
      io: ["Start_PB", "Stop_PB", "Motor_OL", "Motor_K1", "Lamp_Run"],
      hints: ["Selvhold: læg en XIC(Motor_K1) parallelt med startknappen. Så holder motoren sig selv inde.",
              "Stop og termorelæ skal stå i serie efter grenen. Begge er NC, så brug XIC: de er sande, så længe intet er galt.",
              "Den grønne lampe er en rung for sig: XIC(Motor_K1) OTE(Lamp_Run)."],
      loesning: [["Motor start/stop med selvhold. Stop og termorelæ er NC", "[XIC(Start_PB),XIC(Motor_K1)]XIC(Stop_PB)XIC(Motor_OL)OTE(Motor_K1);"],
                 ["Grøn lampe: motor kører", "XIC(Motor_K1)OTE(Lamp_Run);"]],
      forklaring: "Selvholdet XIC(Motor_K1) i grenen holder rungen sand, efter startknappen er sluppet. Stop og termorelæ står i serie, så de bryder selvholdet. Fordi de er NC, bruges XIC.",
      test: [
        { t: "Motoren står stille fra start", vent: 100, forvent: { Motor_K1: 0, Lamp_Run: 0 } },
        { t: "Kort tryk på S1 Start: motoren kører og grøn lampe lyser", puls: "Start_PB", forvent: { Motor_K1: 1, Lamp_Run: 1 } },
        { t: "Et sekund senere kører den stadig (selvhold)", vent: 1000, forvent: { Motor_K1: 1 } },
        { t: "Kort tryk på S0 Stop: motoren stopper og lampen slukker", puls: "Stop_PB", forvent: { Motor_K1: 0, Lamp_Run: 0 } },
        { t: "Start igen: motoren kører", puls: "Start_PB", forvent: { Motor_K1: 1 } },
        { t: "Termorelæet F2 udløser: motoren stopper", saet: { Motor_OL: 0 }, forvent: { Motor_K1: 0 } },
        { t: "Start mens F2 er udløst: motoren må ikke starte", puls: "Start_PB", forvent: { Motor_K1: 0 } },
        { t: "F2 resettes: motoren starter IKKE af sig selv", saet: { Motor_OL: 1 }, vent: 500, forvent: { Motor_K1: 0 } },
      ] },
    { id: "1-7", niveau: 1, titel: "Frem og bak med gensidig spærring",
      historie: "Båndet skal kunne køre begge veje. S1 starter frem (K1), S2 starter baglæns (K2), og S0 Stop eller termorelæet stopper begge. K1 og K2 må ALDRIG trække samtidig, for så kortslutter de to faser i hovedstrømmen. Kører motoren frem, skal et tryk på baglæns ignoreres og omvendt. Man skal trykke stop først.",
      krav: ["Start_PB starter Motor_K1 med selvhold, Rev_PB starter Motor_K2 med selvhold", "Stop_PB og Motor_OL stopper begge",
             "Motor_K1 og Motor_K2 er aldrig 1 på samme tid", "Lamp_Run lyser, når motoren kører den ene eller den anden vej"],
      io: ["Start_PB", "Rev_PB", "Stop_PB", "Motor_OL", "Motor_K1", "Motor_K2", "Lamp_Run"],
      hints: ["Lav to selvhold-rungs som i opgaven før, én for K1 og én for K2.",
              "Spærringen: læg XIO(Motor_K2) i K1's rung og XIO(Motor_K1) i K2's rung.",
              "Lampen: en gren med XIC(Motor_K1) og XIC(Motor_K2) foran OTE(Lamp_Run)."],
      loesning: [["Frem: selvhold, stop, termorelæ og spærring mod K2", "[XIC(Start_PB),XIC(Motor_K1)]XIC(Stop_PB)XIC(Motor_OL)XIO(Motor_K2)OTE(Motor_K1);"],
                 ["Bak: selvhold, stop, termorelæ og spærring mod K1", "[XIC(Rev_PB),XIC(Motor_K2)]XIC(Stop_PB)XIC(Motor_OL)XIO(Motor_K1)OTE(Motor_K2);"],
                 ["Grøn lampe: kører en af vejene", "[XIC(Motor_K1),XIC(Motor_K2)]OTE(Lamp_Run);"]],
      forklaring: "Den gensidige spærring er XIO af den anden kontaktor. I et rigtigt anlæg laver man også spærringen med hjælpekontakter i hardwaren, så den virker selv hvis PLC'en fejler.",
      test: [
        { t: "Kort tryk på S1: motoren kører frem", puls: "Start_PB", forvent: { Motor_K1: 1, Motor_K2: 0, Lamp_Run: 1 } },
        { t: "Tryk på S2 Bak mens den kører frem: ignoreres", puls: "Rev_PB", forvent: { Motor_K1: 1, Motor_K2: 0 } },
        { t: "Stop: begge kontaktorer falder", puls: "Stop_PB", forvent: { Motor_K1: 0, Motor_K2: 0, Lamp_Run: 0 } },
        { t: "Kort tryk på S2: motoren kører baglæns", puls: "Rev_PB", forvent: { Motor_K1: 0, Motor_K2: 1, Lamp_Run: 1 } },
        { t: "Tryk på S1 Start mens den kører baglæns: ignoreres", puls: "Start_PB", forvent: { Motor_K1: 0, Motor_K2: 1 } },
        { t: "Termorelæet udløser: begge stopper", saet: { Motor_OL: 0 }, forvent: { Motor_K1: 0, Motor_K2: 0 } },
        { t: "F2 resettes, og S1 og S2 trykkes samtidig: K1 og K2 må ikke trække sammen",
          saet: { Motor_OL: 1, Start_PB: 1, Rev_PB: 1 }, fn: c => !(c.laesBit("Motor_K1") && c.laesBit("Motor_K2")) || "K1 og K2 trak samtidig. Det er en kortslutning mellem faserne!" },
      ] },

    /* ================= NIVEAU 2 ================= */
    { id: "2-1", niveau: 2, titel: "Start/stop med OTL og OTU",
      historie: "Samme start/stop som med selvhold, men nu med Latch og Unlatch. S1 Start sætter motoren (OTL), og S0 Stop eller et udløst termorelæ nulstiller den (OTU). Holder nogen både start og stop inde, skal stop vinde.",
      krav: ["Start_PB latcher Motor_K1 (OTL)", "Stop_PB eller Motor_OL = 0 unlatcher Motor_K1 (OTU)", "Stop vinder, hvis begge holdes inde", "Lamp_Run lyser, når motoren kører"],
      io: ["Start_PB", "Stop_PB", "Motor_OL", "Motor_K1", "Lamp_Run"],
      krævInstr: ["OTL", "OTU"],
      hints: ["Rung 0: XIC(Start_PB) OTL(Motor_K1). Rung 1: en gren med XIO(Stop_PB) og XIO(Motor_OL) foran OTU(Motor_K1).",
              "Hvis start vinder, står din OTL-rung efter OTU-rungen. Den sidste rung, der skriver en bit i scannet, bestemmer."],
      loesning: [["Start sætter motoren", "XIC(Start_PB)OTL(Motor_K1);"],
                 ["Stop eller termorelæ nulstiller (NC-kontakter, derfor XIO)", "[XIO(Stop_PB),XIO(Motor_OL)]OTU(Motor_K1);"],
                 ["Grøn lampe", "XIC(Motor_K1)OTE(Lamp_Run);"]],
      forklaring: "OTL og OTU husker bitten, også når rungen går falsk. Pas på: en latchet bit bliver ved med at være 1 efter et strømsvigt eller skift til Program, hvor en OTE ville være faldet ud. Derfor bruger man oftest selvhold til motorer.",
      test: [
        { t: "Kort tryk på S1: motoren kører", puls: "Start_PB", forvent: { Motor_K1: 1, Lamp_Run: 1 } },
        { t: "Kort tryk på S0: motoren stopper", puls: "Stop_PB", forvent: { Motor_K1: 0, Lamp_Run: 0 } },
        { t: "Start igen og lad termorelæet udløse: motoren stopper", puls: "Start_PB", forvent: { Motor_K1: 1 } },
        { t: "F2 udløst", saet: { Motor_OL: 0 }, forvent: { Motor_K1: 0 } },
        { t: "F2 resettes: motoren bliver stående", saet: { Motor_OL: 1 }, forvent: { Motor_K1: 0 } },
        { t: "Hold både start og stop inde: stop vinder", saet: { Start_PB: 1, Stop_PB: 0 }, forvent: { Motor_K1: 0 } },
      ] },
    { id: "2-2", niveau: 2, titel: "Én knap til og fra (ONS)",
      historie: "Operatøren vil starte og stoppe båndet med den samme knap S1. Første tryk starter, næste tryk stopper, og så videre. Det svære er, at PLC'en scanner mange gange, mens knappen holdes inde. Uden en flanke vil motoren blinke til og fra, så længe knappen er nede.",
      krav: ["Hvert tryk på Start_PB skifter Motor_K1 mellem til og fra", "Motoren skifter kun én gang pr. tryk, uanset hvor længe knappen holdes", "Programmet bruger ONS", "Lamp_Run lyser, når motoren kører"],
      io: ["Start_PB", "Motor_K1", "Lamp_Run"],
      krævInstr: ["ONS"],
      hints: ["XIC(Start_PB) ONS(Start_ONS) OTE(Start_Puls) giver en bit, der kun er 1 i ét scan pr. tryk.",
              "Skift-rungen: en gren med to ben. Ben 1: XIC(Start_Puls) XIO(Motor_K1). Ben 2: XIO(Start_Puls) XIC(Motor_K1). Bagefter OTE(Motor_K1)."],
      loesning: [["Flanke: Start_Puls er 1 i ét scan pr. tryk", "XIC(Start_PB)ONS(Start_ONS)OTE(Start_Puls);"],
                 ["Skift (toggle): pulsen vender motoren, ellers holder den sig selv", "[XIC(Start_Puls)XIO(Motor_K1),XIO(Start_Puls)XIC(Motor_K1)]OTE(Motor_K1);"],
                 ["Grøn lampe", "XIC(Motor_K1)OTE(Lamp_Run);"]],
      forklaring: "ONS bruger sin storage-bit til at huske, om rungen var sand i sidste scan. Kun i det første scan efter en stigende flanke er den sand. Derfor skifter motoren præcis én gang pr. tryk.",
      test: [
        { t: "Tryk S1 og hold den inde i 1 sekund: motoren starter og bliver ved", saet: { Start_PB: 1 }, vent: 1000, forvent: { Motor_K1: 1, Lamp_Run: 1 } },
        { t: "Slip S1: motoren kører stadig", saet: { Start_PB: 0 }, forvent: { Motor_K1: 1 } },
        { t: "Tryk igen og hold i 1 sekund: motoren stopper og bliver stoppet", saet: { Start_PB: 1 }, vent: 1000, forvent: { Motor_K1: 0, Lamp_Run: 0 } },
        { t: "Slip S1: motoren står stille", saet: { Start_PB: 0 }, forvent: { Motor_K1: 0 } },
        { t: "Kort tryk: motoren starter igen", puls: "Start_PB", forvent: { Motor_K1: 1 } },
      ] },
    { id: "2-3", niveau: 2, titel: "Advarsel før start (TON)",
      historie: "Før transportbåndet starter, skal hornet P1 advare folk i 3 sekunder. Et kort tryk på S1 starter advarslen. Efter 3 s stopper hornet, og motoren K1 starter. S0 Stop eller termorelæet stopper alt, også hvis man stopper midt i advarslen.",
      krav: ["Kort tryk på Start_PB: Horn lyder med det samme", "Efter 3 s: Horn stopper og Motor_K1 kører", "Stop_PB eller Motor_OL = 0 stopper både horn og motor"],
      io: ["Start_PB", "Stop_PB", "Motor_OL", "Motor_K1", "Horn"],
      hints: ["Lav et selvhold på en intern bit, fx Startet. Den holder start-ordren.",
              "XIC(Startet) TON(T_Advarsel,3000,0). Preset er i millisekunder.",
              "Horn: XIC(Startet) XIO(T_Advarsel.DN). Motor: XIC(T_Advarsel.DN)."],
      loesning: [["Start-ordre med selvhold på en intern bit", "[XIC(Start_PB),XIC(Startet)]XIC(Stop_PB)XIC(Motor_OL)OTE(Startet);"],
                 ["Advarselstid 3 s", "XIC(Startet)TON(T_Advarsel,3000,0);"],
                 ["Horn, mens timeren tæller", "XIC(Startet)XIO(T_Advarsel.DN)OTE(Horn);"],
                 ["Motoren starter, når tiden er gået", "XIC(T_Advarsel.DN)OTE(Motor_K1);"]],
      forklaring: "TON tæller ACC op, mens rungen er sand. Når ACC når PRE, bliver .DN sand. Går rungen falsk, nulstilles timeren. Derfor stopper alt, når selvholdet på Startet brydes.",
      test: [
        { t: "Kort tryk på S1: hornet lyder, motoren venter", puls: "Start_PB", forvent: { Horn: 1, Motor_K1: 0 } },
        { t: "Efter ca. 2 s: hornet lyder stadig", vent: 1500, forvent: { Horn: 1, Motor_K1: 0 } },
        { t: "Efter ca. 3,2 s: hornet stopper, og motoren kører", vent: 1300, forvent: { Horn: 0, Motor_K1: 1 } },
        { t: "Stop: motoren stopper", puls: "Stop_PB", forvent: { Horn: 0, Motor_K1: 0 } },
        { t: "Start, og stop midt i advarslen", puls: "Start_PB", vent: 800, forvent: { Horn: 1 } },
        { t: "Stop under advarslen: hornet stopper", puls: "Stop_PB", forvent: { Horn: 0, Motor_K1: 0 } },
        { t: "3 s senere er motoren stadig ikke startet", vent: 3000, forvent: { Motor_K1: 0, Horn: 0 } },
      ] },
    { id: "2-4", niveau: 2, titel: "Kør båndet tomt (TOF)",
      historie: "Båndet kører, så længe nøglekontakten S5 Driftklar står på til. Når den slås fra, skal båndet køre videre i 5 sekunder, så det bliver kørt tomt. Den gule lampe H3 lyser, mens båndet kører tomt.",
      krav: ["Motor_K1 kører, når Klar_SW er 1", "Motor_K1 kører videre i 5 s, efter Klar_SW går til 0", "Lamp_Info lyser kun i de 5 s efterløb"],
      io: ["Klar_SW", "Motor_K1", "Lamp_Info"],
      krævInstr: ["TOF"],
      hints: ["TOF: .DN er 1, mens rungen er sand, og bliver ved i PRE ms efter den er gået falsk.",
              "XIC(Klar_SW) TOF(T_Efterloeb,5000,0). Motor: XIC(T_Efterloeb.DN). Lampe: .TT er 1, mens timeren tæller."],
      loesning: [["Efterløbstimer", "XIC(Klar_SW)TOF(T_Efterloeb,5000,0);"],
                 ["Motoren kører, mens DN er 1", "XIC(T_Efterloeb.DN)OTE(Motor_K1);"],
                 ["Gul lampe under efterløb", "XIC(T_Efterloeb.TT)OTE(Lamp_Info);"]],
      forklaring: "TOF er spejlvendt TON: DN går til 1 med det samme, rungen er sand, og falder først PRE ms efter rungen er gået falsk. TT er 1 i netop den periode.",
      test: [
        { t: "Nøglen til: båndet kører, ingen gul lampe", saet: { Klar_SW: 1 }, forvent: { Motor_K1: 1, Lamp_Info: 0 } },
        { t: "Nøglen fra: båndet kører videre, og gul lampe lyser", saet: { Klar_SW: 0 }, forvent: { Motor_K1: 1, Lamp_Info: 1 } },
        { t: "Efter ca. 4,7 s: båndet kører stadig", vent: 4500, forvent: { Motor_K1: 1 } },
        { t: "Efter ca. 5,2 s: båndet er stoppet, og lampen slukket", vent: 500, forvent: { Motor_K1: 0, Lamp_Info: 0 } },
      ] },
    { id: "2-5", niveau: 2, titel: "Blinkende fejllampe",
      historie: "Når termorelæet F2 er udløst, skal den røde lampe H2 blinke: 0,5 s tændt og 0,5 s slukket. Det gør den, indtil termorelæet resettes. PLC'en har ingen indbygget blinker, så du bygger den selv af to timere.",
      krav: ["Lamp_Fault blinker ca. 1 gang i sekundet, mens Motor_OL = 0", "Lamp_Fault er slukket, når Motor_OL = 1"],
      io: ["Motor_OL", "Lamp_Fault"],
      krævInstr: ["TON"],
      hints: ["To TON'er der starter hinanden: T_Til tæller, når F2 er udløst og T_Fra ikke er færdig. T_Fra tæller, når T_Til er færdig.",
              "Når T_Fra bliver færdig, går T_Til's rung falsk et scan, så begge nulstilles, og det starter forfra.",
              "Lampen: XIO(Motor_OL) XIO(T_Til.DN) OTE(Lamp_Fault)."],
      loesning: [["Blinker: tændt-tid", "XIO(Motor_OL)XIO(T_Fra.DN)TON(T_Til,500,0);"],
                 ["Blinker: slukket-tid", "XIC(T_Til.DN)TON(T_Fra,500,0);"],
                 ["Rød lampe blinker, mens F2 er udløst", "XIO(Motor_OL)XIO(T_Til.DN)OTE(Lamp_Fault);"]],
      forklaring: "To timere, der skiftes til, er den klassiske blinker. T_Fra.DN bryder T_Til's rung i ét scan, så begge timere nulstilles og starter forfra.",
      test: [
        { t: "Alt OK: lampen er slukket", vent: 500, forvent: { Lamp_Fault: 0 } },
        { t: "F2 udløser: lampen blinker ca. 1 gang i sekundet", saet: { Motor_OL: 0 }, vent: 0, fn: c => {
            let til = 0, flanker = 0, sidst = c.laesBit("Lamp_Fault");
            for (let i = 0; i < 300; i++) { c.koerTid(10); const v = c.laesBit("Lamp_Fault"); if (v) til++; if (v && !sidst) flanker++; sidst = v; }
            if (til === 0) return "Lampen lyste slet ikke i 3 sekunder";
            if (til === 300) return "Lampen lyste konstant. Den skal blinke";
            if (flanker < 2 || flanker > 5) return `Lampen tændte ${flanker} gange på 3 s. Den skal blinke ca. 1 gang i sekundet (0,5 s til, 0,5 s fra)`;
            const andel = til / 300;
            if (andel < 0.3 || andel > 0.7) return `Lampen var tændt ${Math.round(andel * 100)} % af tiden. Den skal være tændt ca. halvdelen`;
            return true;
          } },
        { t: "F2 resettes: lampen slukker og bliver slukket", saet: { Motor_OL: 1 }, vent: 200, fn: c => {
            for (let i = 0; i < 150; i++) { c.koerTid(10); if (c.laesBit("Lamp_Fault")) return "Lampen blinker stadig, selvom F2 er resat"; }
            return true;
          } },
      ] },
    { id: "2-6", niveau: 2, titel: "Tæl kasser (CTU)",
      historie: "Båndet startes og stoppes med S1 og S0 (selvhold). Fotocellen B1 ser kasserne, der kører forbi. Når der er kommet 5 kasser, er pallen fuld: båndet stopper, og den gule lampe H3 lyser. Båndet kan ikke startes igen, før operatøren har trykket S3 Reset, som nulstiller tælleren.",
      krav: ["Start/stop med selvhold på Motor_K1", "CTU tæller kasser på Box_Eye", "Ved 5 kasser: Motor_K1 stopper og Lamp_Info lyser", "Reset_PB nulstiller tælleren (RES)", "Båndet kan ikke starte, mens tælleren er fuld"],
      io: ["Start_PB", "Stop_PB", "Motor_OL", "Reset_PB", "Box_Eye", "Motor_K1", "Lamp_Info"],
      krævInstr: ["CTU", "RES"],
      hints: ["XIC(Box_Eye) CTU(C_Kasser,5,0). CTU tæller én op, hver gang rungen går fra falsk til sand.",
              "Læg XIO(C_Kasser.DN) i serie i motorens rung, så den stopper og ikke kan starte, når pallen er fuld.",
              "XIC(Reset_PB) RES(C_Kasser)."],
      loesning: [["Båndet: selvhold, stoppes når pallen er fuld", "[XIC(Start_PB),XIC(Motor_K1)]XIC(Stop_PB)XIC(Motor_OL)XIO(C_Kasser.DN)OTE(Motor_K1);"],
                 ["Tæl kasser ved fotocellen", "XIC(Box_Eye)CTU(C_Kasser,5,0);"],
                 ["Gul lampe: pallen er fuld", "XIC(C_Kasser.DN)OTE(Lamp_Info);"],
                 ["Reset nulstiller tælleren", "XIC(Reset_PB)RES(C_Kasser);"]],
      forklaring: "CTU tæller på den stigende flanke af rungen (den bruger .CU til at huske sidste scan), så en kasse, der står foran fotocellen, kun tæller én gang. .DN bliver 1, når ACC ≥ PRE. RES nulstiller ACC og statusbits.",
      test: [
        { t: "Start båndet", puls: "Start_PB", forvent: { Motor_K1: 1, Lamp_Info: 0 } },
        { t: "4 kasser kører forbi: båndet kører stadig", fn: c => { for (let i = 0; i < 4; i++) { c.saetInd("Box_Eye", 1); c.koerTid(300); c.saetInd("Box_Eye", 0); c.koerTid(300); }
            return (c.laesBit("Motor_K1") === 1 && c.laesBit("Lamp_Info") === 0) || "Efter 4 kasser skal båndet stadig køre, og den gule lampe være slukket"; } },
        { t: "Kasse nr. 5: båndet stopper, og den gule lampe lyser", saet: { Box_Eye: 1 }, vent: 300, forvent: { Motor_K1: 0, Lamp_Info: 1 } },
        { t: "Kassen kører væk: lampen bliver ved at lyse", saet: { Box_Eye: 0 }, forvent: { Motor_K1: 0, Lamp_Info: 1 } },
        { t: "Tryk start uden reset: båndet må ikke starte", puls: "Start_PB", forvent: { Motor_K1: 0 } },
        { t: "Tryk S3 Reset: lampen slukker", puls: "Reset_PB", forvent: { Lamp_Info: 0 } },
        { t: "Start igen: båndet kører", puls: "Start_PB", forvent: { Motor_K1: 1 } },
        { t: "Tælleren startede forfra: 4 nye kasser, båndet kører stadig", fn: c => { for (let i = 0; i < 4; i++) { c.saetInd("Box_Eye", 1); c.koerTid(300); c.saetInd("Box_Eye", 0); c.koerTid(300); }
            return c.laesBit("Motor_K1") === 1 || "Båndet stoppede for tidligt. Blev tælleren nulstillet af RES?"; } },
      ] },
    { id: "2-7", niveau: 2, titel: "Driftstimer og service (RTO)",
      historie: "Motoren skal til service, når den samlet har kørt 10 sekunder (i virkeligheden ville det være fx 2000 timer). Tiden skal kun tælle, mens motoren kører, og den skal huskes, når motoren stopper. Når tiden er gået, lyser den gule servicelampe H3, men motoren må gerne køre videre. S3 Reset kvitterer for udført service og nulstiller tiden. Motoren startes og stoppes med S1 og S0 (selvhold).",
      krav: ["Start/stop med selvhold på Motor_K1", "Tiden tæller kun, mens Motor_K1 kører, og huskes ved stop (RTO)", "Lamp_Info lyser efter 10 s samlet drift", "Reset_PB nulstiller tiden"],
      io: ["Start_PB", "Stop_PB", "Motor_OL", "Reset_PB", "Motor_K1", "Lamp_Info"],
      krævInstr: ["RTO", "RES"],
      hints: ["En TON glemmer tiden, når rungen går falsk. RTO (retentive) husker den.",
              "XIC(Motor_K1) RTO(T_Drift,10000,0). XIC(T_Drift.DN) OTE(Lamp_Info). XIC(Reset_PB) RES(T_Drift)."],
      loesning: [["Motor start/stop med selvhold", "[XIC(Start_PB),XIC(Motor_K1)]XIC(Stop_PB)XIC(Motor_OL)OTE(Motor_K1);"],
                 ["Driftstid: tæller kun når motoren kører, og husker tiden", "XIC(Motor_K1)RTO(T_Drift,10000,0);"],
                 ["Gul lampe: service", "XIC(T_Drift.DN)OTE(Lamp_Info);"],
                 ["Service udført: nulstil driftstiden", "XIC(Reset_PB)RES(T_Drift);"]],
      forklaring: "RTO beholder ACC, når rungen går falsk, og kan kun nulstilles med RES. Det bruges til driftstimer, smøreintervaller og lignende.",
      test: [
        { t: "Start motoren og lad den køre ca. 5,8 s", puls: "Start_PB", vent: 5600, forvent: { Motor_K1: 1, Lamp_Info: 0 } },
        { t: "Stop i 3 s: ingen servicelampe", puls: "Stop_PB", vent: 3000, forvent: { Motor_K1: 0, Lamp_Info: 0 } },
        { t: "Start igen. Efter ca. 9 s samlet drift: stadig ingen lampe", puls: "Start_PB", vent: 3000, forvent: { Motor_K1: 1, Lamp_Info: 0 } },
        { t: "Efter ca. 10,2 s samlet drift: servicelampen lyser", vent: 1200, forvent: { Motor_K1: 1, Lamp_Info: 1 } },
        { t: "S3 Reset: lampen slukker, motoren kører videre", puls: "Reset_PB", forvent: { Motor_K1: 1, Lamp_Info: 0 } },
      ] },
  ];

  /* ---------- Niveau 3: FBD. Samme anlæg og samme testcases som i ladder ---------- */
  const fra = id => OPGAVER.find(o => o.id === id);
  const fbd = (id, base, o) => OPGAVER.push(Object.assign({ id, niveau: 3, sprog: "fbd", io: fra(base).io, test: fra(base).test }, o));
  fbd("3-1", "1-4", { titel: "BAND: to betingelser",
    historie: "Samme jog som i opgave 1.4, nu i FBD: båndet må kun køre, mens S1 Start holdes inde OG nøglekontakten S5 Driftklar står på til.",
    krav: ["Motor_K1 er 1, når både Start_PB og Klar_SW er 1", "Programmet er lavet i FBD med en BAND-blok"], krævInstr: ["BAND"],
    hints: ["Klik på BAND i værktøjslinjen. Skriv Start_PB i In1 og Klar_SW i In2. Tomme indgange på en BAND tæller som 1.",
            "Vælg blokken og klik på OREF. Skriv Motor_K1 som tag. Så skrives BAND_01.Out til motoren i hvert scan."],
    loesning: "BAND_01 := BAND(In1 := Start_PB, In2 := Klar_SW);\nMotor_K1 := BAND_01.Out;",
    forklaring: "BAND er AND: Out er 1, når alle forbundne indgange er 1. En OREF skriver ledningens værdi til et tag, ligesom en OTE i ladder." });
  fbd("3-2", "1-5", { titel: "BOR og BNOT: en OR med en NC-kontakt",
    historie: "Som opgave 1.5: den røde lampe H2 lyser ved lampetest S4 ELLER når termorelæet F2 er udløst. Termorelæet er NC, så Motor_OL er 0, når det er udløst. I FBD er der ingen XIO, så du vender signalet med BNOT.",
    krav: ["Lamp_Fault = Test_PB ELLER IKKE Motor_OL", "Programmet bruger BOR og BNOT"], krævInstr: ["BOR", "BNOT"],
    hints: ["BNOT_01 med In = Motor_OL giver 1, når termorelæet er udløst.", "BOR_01: In1 = Test_PB, In2 = BNOT_01.Out. Træk en ledning fra BNOT_01's udgang (●) til BOR_01's In2."],
    loesning: "BNOT_01 := BNOT(In := Motor_OL);\nBOR_01 := BOR(In1 := Test_PB, In2 := BNOT_01.Out);\nLamp_Fault := BOR_01.Out;",
    forklaring: "BNOT svarer til XIO i ladder. BOR er en gren: Out er 1, når mindst én indgang er 1." });
  fbd("3-3", "1-6", { titel: "Selvhold i FBD",
    historie: "Start/stop med selvhold som i opgave 1.6. I FBD laves selvholdet ved at føre motorens eget tag tilbage ind i en BOR sammen med startknappen.",
    krav: ["Kort tryk på Start_PB starter Motor_K1, og den bliver kørende", "Stop_PB eller Motor_OL = 0 stopper motoren", "Lamp_Run lyser, når motoren kører"],
    hints: ["BOR_01: In1 = Start_PB, In2 = Motor_K1 (selvholdet).", "BAND_01: In1 = BOR_01.Out, In2 = Stop_PB, In3 = Motor_OL. To OREF'er fra BAND_01.Out: Motor_K1 og Lamp_Run."],
    loesning: "BOR_01 := BOR(In1 := Start_PB, In2 := Motor_K1);\nBAND_01 := BAND(In1 := BOR_01.Out, In2 := Stop_PB, In3 := Motor_OL);\nMotor_K1 := BAND_01.Out;\nLamp_Run := BAND_01.Out;",
    forklaring: "Motor_K1 læses som IREF med værdien fra sidste scan. Det er præcis det samme som XIC(Motor_K1) i grenen i ladder." });
  fbd("3-4", "2-1", { titel: "RESD: reset-dominant hukommelse",
    historie: "Start/stop som i opgave 2.1, men med blokken RESD (Reset Dominant). Set starter motoren, og Reset stopper den. Holder man både start og stop, skal stop vinde, og det er netop det, RESD gør.",
    krav: ["Start_PB sætter motoren", "Stop_PB eller et udløst termorelæ nulstiller den", "Stop vinder, hvis begge holdes", "Programmet bruger RESD"], krævInstr: ["RESD"],
    hints: ["Reset skal være 1, når stop trykkes ELLER termorelæet er udløst. Det er IKKE (Stop_PB OG Motor_OL): BAND efterfulgt af BNOT.",
            "RESD_01: Set = Start_PB, Reset = BNOT_01.Out. OREF Motor_K1 og Lamp_Run fra RESD_01.Out."],
    loesning: "BAND_01 := BAND(In1 := Stop_PB, In2 := Motor_OL);\nBNOT_01 := BNOT(In := BAND_01.Out);\nRESD_01 := RESD(Set := Start_PB, Reset := BNOT_01.Out);\nMotor_K1 := RESD_01.Out;\nLamp_Run := RESD_01.Out;",
    forklaring: "RESD svarer til OTL/OTU, hvor OTU står sidst. SETD er det modsatte: der vinder Set. Til motorer vil man altid have, at stop vinder." });
  fbd("3-5", "2-2", { titel: "OSRI: én knap til og fra",
    historie: "Toggle-opgaven fra 2.2 i FBD. OSRI (One Shot Rising) giver en puls i ét scan, når knappen trykkes. BXOR vender motoren, når pulsen kommer.",
    krav: ["Hvert tryk på Start_PB skifter Motor_K1", "Kun ét skift pr. tryk", "Programmet bruger OSRI"], krævInstr: ["OSRI"],
    hints: ["OSRI_01: InputBit = Start_PB. Udgangen hedder OutputBit.", "BXOR_01: In1 = OSRI_01.OutputBit, In2 = Motor_K1. Out er motorens nye værdi: den vender kun, når pulsen er 1."],
    loesning: "OSRI_01 := OSRI(InputBit := Start_PB);\nBXOR_01 := BXOR(In1 := OSRI_01.OutputBit, In2 := Motor_K1);\nMotor_K1 := BXOR_01.Out;\nLamp_Run := BXOR_01.Out;",
    forklaring: "XOR med 1 vender en bit, og XOR med 0 lader den være. Pulsen fra OSRI er kun 1 i ét scan, så motoren vender præcis én gang pr. tryk." });
  fbd("3-6", "2-3", { titel: "TONR: advarsel før start",
    historie: "Hornet før start fra opgave 2.3, nu med TONR (Timer On Delay with Reset). Et kort tryk på S1 starter 3 s advarsel, derefter kører motoren. Stop eller termorelæ stopper alt.",
    krav: ["Horn i 3 s efter start, derefter Motor_K1", "Stop_PB eller Motor_OL = 0 stopper horn og motor", "Programmet bruger TONR"], krævInstr: ["TONR"],
    hints: ["Hold start-ordren i en RESD som i opgave 3.4.", "TONR_01: TimerEnable = RESD_01.Out, PRE = 3000. Motor_K1 = TONR_01.DN.",
            "Horn = RESD_01.Out OG IKKE TONR_01.DN (BNOT og BAND)."],
    loesning: "BAND_01 := BAND(In1 := Stop_PB, In2 := Motor_OL);\nBNOT_01 := BNOT(In := BAND_01.Out);\nRESD_01 := RESD(Set := Start_PB, Reset := BNOT_01.Out);\nTONR_01 := TONR(TimerEnable := RESD_01.Out, PRE := 3000);\nBNOT_02 := BNOT(In := TONR_01.DN);\nBAND_02 := BAND(In1 := RESD_01.Out, In2 := BNOT_02.Out);\nHorn := BAND_02.Out;\nMotor_K1 := TONR_01.DN;",
    forklaring: "TONR virker som TON i ladder, men har en ekstra Reset-indgang. ACC vises ved blokken, mens den tæller." });
  fbd("3-7", "2-6", { titel: "CTUD: tæl kasser",
    historie: "Kasse-tælleren fra 2.6 i FBD. Båndet startes med S1 og stoppes med S0. Efter 5 kasser forbi B1 stopper båndet, og den gule lampe lyser. S3 Reset nulstiller tælleren, og båndet kan ikke startes, før det er sket.",
    krav: ["CTUD tæller kasser på Box_Eye, Reset_PB nulstiller", "Ved 5 kasser: Motor_K1 stopper og Lamp_Info lyser", "Programmet bruger CTUD"], krævInstr: ["CTUD"],
    hints: ["CTUD_01: CUEnable = Box_Eye, Reset = Reset_PB, PRE = 5. Lamp_Info = CTUD_01.DN.",
            "Båndet: RESD med Set = Start_PB. Reset skal være 1 ved stop, termorelæ ELLER fuld palle: BOR(IKKE(Stop_PB OG Motor_OL), CTUD_01.DN)."],
    loesning: "CTUD_01 := CTUD(CUEnable := Box_Eye, Reset := Reset_PB, PRE := 5);\nBAND_01 := BAND(In1 := Stop_PB, In2 := Motor_OL);\nBNOT_01 := BNOT(In := BAND_01.Out);\nBOR_01 := BOR(In1 := BNOT_01.Out, In2 := CTUD_01.DN);\nRESD_01 := RESD(Set := Start_PB, Reset := BOR_01.Out);\nMotor_K1 := RESD_01.Out;\nLamp_Info := CTUD_01.DN;",
    forklaring: "CTUD tæller op på flanken af CUEnable og ned på flanken af CDEnable. Fordi Reset på RESD vinder, kan båndet ikke startes, så længe tælleren er fuld." });
  fbd("3-8", "2-5", { titel: "Blinklys med to TONR",
    historie: "Blinklyset fra 2.5 i FBD: den røde lampe H2 blinker 0,5 s til og 0,5 s fra, så længe termorelæet er udløst.",
    krav: ["Lamp_Fault blinker ca. 1 gang i sekundet, mens Motor_OL = 0", "Lamp_Fault er slukket, når Motor_OL = 1"], krævInstr: ["TONR"],
    hints: ["TONR_01 tæller, når F2 er udløst og TONR_02 ikke er færdig. TONR_02 tæller, når TONR_01 er færdig.",
            "Her går en ledning baglæns (TONR_02.DN tilbage til starten). Så bruger blokken værdien fra sidste scan, ligesom i ladder."],
    loesning: "BNOT_01 := BNOT(In := Motor_OL);\nBNOT_02 := BNOT(In := TONR_02.DN);\nBAND_01 := BAND(In1 := BNOT_01.Out, In2 := BNOT_02.Out);\nTONR_01 := TONR(TimerEnable := BAND_01.Out, PRE := 500);\nTONR_02 := TONR(TimerEnable := TONR_01.DN, PRE := 500);\nBNOT_03 := BNOT(In := TONR_01.DN);\nBAND_02 := BAND(In1 := BNOT_01.Out, In2 := BNOT_03.Out);\nLamp_Fault := BAND_02.Out;",
    forklaring: "En ledning, der går tilbage til en tidligere blok, er en løkke. Studio 5000 markerer den med en lille trekant (Assume Data Available). Simulatoren bruger automatisk værdien fra sidste scan." });

  /* ---------- Testcase-kører ---------- */
  function koerTest(opgave, program) {
    const c = new PLC.Controller(MOTOR_IO);
    for (const [k, v] of Object.entries(HVILE)) c.saetInd(k, v);
    const res = c.indlaes(program);
    const ud = { ok: false, fejl: res.fejl, advarsler: res.advarsler, trin: [] };
    if (res.fejl.length) return ud;
    if (opgave.krævInstr) {
      const brugt = new Set();
      for (const r of program.rutiner) if (PLC.sprog[r.sprog]) PLC.sprog[r.sprog].ops(r.kilde).forEach(op => brugt.add(op));
      const mangler = opgave.krævInstr.filter(i => !brugt.has(i));
      if (mangler.length) { ud.trin.push({ t: "Programmet bruger " + opgave.krævInstr.join(" og "), ok: false, besked: "Mangler " + mangler.join(" og ") }); return ud; }
    }
    const nc = n => !!(MOTOR_IO.find(s => s.navn === n) || {}).nc;
    for (const trin of opgave.test) {
      if (trin.saet) for (const [k, v] of Object.entries(trin.saet)) c.saetInd(k, v);
      if (trin.puls) {
        c.saetInd(trin.puls, nc(trin.puls) ? 0 : 1); c.koerTid(200);
        c.saetInd(trin.puls, nc(trin.puls) ? 1 : 0);
      }
      c.koerTid(trin.vent != null ? trin.vent : 200);
      let ok = true, besked = "";
      if (trin.forvent) {
        const forkert = Object.entries(trin.forvent).filter(([k, v]) => c.laesBit(k) !== v);
        if (forkert.length) { ok = false; besked = forkert.map(([k, v]) => `${k} skulle være ${v}, men var ${c.laesBit(k)}`).join(". "); }
      }
      if (ok && trin.fn) { const r = trin.fn(c); if (r !== true) { ok = false; besked = typeof r === "string" ? r : "Fejl"; } }
      ud.trin.push({ t: trin.t, ok, besked });
      if (!ok) return ud;
    }
    ud.ok = true;
    return ud;
  }

  PLC.niveauer = { NIVEAUER, OPGAVER, MOTOR_IO, HVILE, koerTest };
})(typeof window !== "undefined" ? window : globalThis);
