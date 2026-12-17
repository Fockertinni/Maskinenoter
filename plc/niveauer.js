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

  /* ---------- Tankanlægget (niveau 4 og frem): digitale og analoge signaler ---------- */
  const TANK_IO = [
    { navn: "Stop_PB",   adresse: "Local:1:I.Data.0", retning: "ind", tekst: "S0 Stop. NC: 1 når den IKKE er trykket", nc: true },
    { navn: "Start_PB",  adresse: "Local:1:I.Data.1", retning: "ind", tekst: "S1 Start (NO)" },
    { navn: "Reset_PB",  adresse: "Local:1:I.Data.3", retning: "ind", tekst: "S3 Reset / kvittér (NO)" },
    { navn: "Auto_SW",   adresse: "Local:1:I.Data.5", retning: "ind", tekst: "S5 Nøglekontakt Auto (1 = til)" },
    { navn: "Level_HH",  adresse: "Local:1:I.Data.6", retning: "ind", tekst: "LSHH Overløbsvagt. NC: 1 = OK, 0 = tanken er over 95 %", nc: true },
    { navn: "Level_LT",  adresse: "Local:3:I.Ch0Data", retning: "ind", type: "REAL", tekst: "LT1 Niveau i tanken, 0-100 %" },
    { navn: "Temp_TT",   adresse: "Local:3:I.Ch1Data", retning: "ind", type: "REAL", tekst: "TT1 Temperatur i tanken, °C" },
    { navn: "Pump_P1",   adresse: "Local:2:O.Data.0", retning: "ud",  tekst: "P1 Fødepumpe (fylder tanken)" },
    { navn: "Valve_V2",  adresse: "Local:2:O.Data.1", retning: "ud",  tekst: "V2 Afløbsventil (tømmer tanken)" },
    { navn: "Lamp_Run",  adresse: "Local:2:O.Data.2", retning: "ud",  tekst: "H1 Grøn lampe, drift" },
    { navn: "Lamp_Fault",adresse: "Local:2:O.Data.3", retning: "ud",  tekst: "H2 Rød lampe, alarm" },
    { navn: "Lamp_Info", adresse: "Local:2:O.Data.4", retning: "ud",  tekst: "H3 Gul lampe, info" },
    { navn: "Horn",      adresse: "Local:2:O.Data.5", retning: "ud",  tekst: "P2 Horn" },
    { navn: "Heater_E1", adresse: "Local:2:O.Data.6", retning: "ud",  tekst: "E1 Varmelegeme i tanken" },
    { navn: "Valve_FCV", adresse: "Local:4:O.Ch0Data", retning: "ud", type: "REAL", tekst: "FCV1 Reguleringsventil på tilløbet, 0-100 % åben" },
  ];
  /* ---------- Kasseanlægget (eksamensopgaven 2024): tre bånd, to cylindere ---------- */
  const KASSE_IO = [
    { navn: "Stop",   adresse: "Local:1:I.Data.0", retning: "ind", tekst: "Stop. Impulstrykknap NC: 1 når den IKKE er trykket", nc: true },
    { navn: "Start",  adresse: "Local:1:I.Data.1", retning: "ind", tekst: "Start. Impulstrykknap NO" },
    { navn: "B100",   adresse: "Local:1:I.Data.2", retning: "ind", tekst: "-B100 Nærhedsføler, kasse ved A (Q100 start)" },
    { navn: "B101",   adresse: "Local:1:I.Data.3", retning: "ind", tekst: "-B101 Nærhedsføler, kasse ved B (Q100 ende)" },
    { navn: "B102",   adresse: "Local:1:I.Data.4", retning: "ind", tekst: "-B102 Nærhedsføler, enden af Q101" },
    { navn: "B103",   adresse: "Local:1:I.Data.5", retning: "ind", tekst: "-B103 Nærhedsføler, enden af Q102 (C)" },
    { navn: "B200_1", adresse: "Local:1:I.Data.6", retning: "ind", tekst: "-B200.1 Cylinder M200 i udgangsposition" },
    { navn: "B200_2", adresse: "Local:1:I.Data.7", retning: "ind", tekst: "-B200.2 Cylinder M200 i fremmeposition" },
    { navn: "B201_1", adresse: "Local:1:I.Data.8", retning: "ind", tekst: "-B201.1 Cylinder M201 i udgangsposition" },
    { navn: "B201_2", adresse: "Local:1:I.Data.9", retning: "ind", tekst: "-B201.2 Cylinder M201 i fremmeposition" },
    { navn: "M100",   adresse: "Local:2:O.Data.0", retning: "ud",  tekst: "-M100 Motor, transportbånd Q100" },
    { navn: "M101",   adresse: "Local:2:O.Data.1", retning: "ud",  tekst: "-M101 Motor, transportbånd Q101" },
    { navn: "M102",   adresse: "Local:2:O.Data.2", retning: "ud",  tekst: "-M102 Motor, transportbånd Q102" },
    { navn: "K200",   adresse: "Local:2:O.Data.3", retning: "ud",  tekst: "-K200 Magnetventil 5/2 for cylinder M200 (1 = frem)" },
    { navn: "K201",   adresse: "Local:2:O.Data.4", retning: "ud",  tekst: "-K201 Magnetventil 5/2 for cylinder M201 (1 = frem)" },
    { navn: "Drift",  adresse: "Local:2:O.Data.5", retning: "ud",  tekst: "Driftslampe" },
  ];
  const ANLAEG = {
    motor: { io: MOTOR_IO, hvile: { Stop_PB: 1, Motor_OL: 1 }, navn: "Motoranlæg", under: "transportbånd med M1" },
    kasse: { io: KASSE_IO, hvile: { Stop: 1, B200_1: 1, B201_1: 1 }, navn: "Kasseanlæg", under: "eksamen 2024: kasse-flow gennem maskinen" },
    tank:  { io: TANK_IO, hvile: { Stop_PB: 1, Level_HH: 1, Level_LT: 20, Temp_TT: 20 }, navn: "Tankanlæg", under: "niveau og temperatur med analoge signaler" },
  };

  /* ---------- Niveauer ---------- */
  const NIVEAUER = [
    { n: 1, vis: 1, navn: "Ladder basis", kort: "Kontakter, spoler, AND, OR og selvhold", klar: true,
      intro: "Her lærer du de første ladder-instruktioner: XIC, XIO og OTE. Du bygger AND og OR med serie og grene, og til sidst den klassiske start/stop med selvhold og gensidig spærring." },
    { n: 2, vis: 2, navn: "Ladder videre", kort: "Latch, one-shot, timere og tællere", klar: true,
      intro: "Nu kommer hukommelsen ind: OTL og OTU, flanker med ONS, timerne TON, TOF og RTO og tællerne CTU med RES. Det er de byggeklodser, næsten alle eksamensopgaver bruger." },
    { n: 5, vis: 3, navn: "Sequential Function Chart (SFC)", kort: "Trin, transitioner og actions", klar: true,
      intro: "Nu kommer et nyt anlæg: en tank med pumpe, afløb, varmelegeme og analoge signaler for niveau (0-100 %) og temperatur. Styringen er en sekvens tegnet som trin og transitioner. Kun de aktive trin kører deres actions, og en transition flytter sekvensen videre, når betingelsen er sand. Actions og betingelser skrives som korte linjer tekst, ligesom i Studio 5000: en action er fx Pump_P1 := 1; og en betingelse er fx Start_PB eller Level_LT > 80.0. En N-action slukker sine BOOL-udgange igen, når trinnet forlades." },
    { n: 6, vis: 4, navn: "Flere programmer samtidig", kort: "SFC og ladder side om side", klar: true,
      intro: "I et rigtigt projekt er styringen delt i flere programmer: en sekvens, alarmer, betjening og lamper. De kører alle i hvert scan, i rækkefølgen fra venstre mod højre i fanerne, og de deler controllerens tags. Skriver to programmer til samme udgang, vinder det, der kører sidst." },
    { n: 7, vis: 5, navn: "Eksamen og fejlfinding", kort: "Find fejlen og løs hele anlæg", klar: true,
      intro: "Først fejlfinding: programmet i editoren virker næsten, men der er en fejl. Kør testcases, prøv anlægget, se på de grønne markeringer og find fejlen. Til sidst to eksamensopgaver, hvor du selv bygger et helt anlæg fra bunden." },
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
  
    /* ================= NIVEAU 5: SFC på tankanlægget ================= */
    { id: "5-1", niveau: 5, sprog: "sfc", anlaeg: "tank", titel: "Dine første trin",
      historie: "En sekvens med to trin. I initialtrinnet Klar lyser den gule lampe H3. Et tryk på S1 Start går til trinnet Fyld, hvor pumpen P1 kører. Når niveauet er over 80 %, går sekvensen tilbage til Klar.",
      krav: ["Klar (initialtrin): Lamp_Info lyser", "Transition Klar → Fyld: Start_PB", "Fyld: Pump_P1 kører, Lamp_Info er slukket", "Transition Fyld → Klar: Level_LT > 80.0"],
      io: ["Start_PB", "Level_LT", "Pump_P1", "Lamp_Info"],
      hints: ["Vælg initialtrinnet og omdøb det til Klar. Tilføj en N-action: Lamp_Info := 1;",
              "Klik på Trin for at lave et nyt trin under det valgte. Det får en transition fra det valgte trin. Klik på transitionen for at skrive betingelsen og vælge, hvor den går hen."],
      loesning: "STEP Klar INITIAL\n  N: Lamp_Info := 1;\nTRAN Klar -> Fyld: Start_PB\nSTEP Fyld\n  N: Pump_P1 := 1;\nTRAN Fyld -> Klar: Level_LT > 80.0",
      forklaring: "En N-action kører, så længe trinnet er aktivt, og når trinnet forlades, sættes dens BOOL-udgange til 0 igen. Derfor slukker Lamp_Info af sig selv, når Fyld bliver aktivt. Du skal ikke selv huske at slukke den.",
      test: [
        { t: "Klar: H3 lyser, pumpen står stille", saet: { Level_LT: 20 }, forvent: { Lamp_Info: 1, Pump_P1: 0 } },
        { t: "Tryk Start: Fyld, pumpen kører, H3 slukker", puls: "Start_PB", forvent: { Lamp_Info: 0, Pump_P1: 1 } },
        { t: "Niveau 60 %: fylder stadig", saet: { Level_LT: 60 }, forvent: { Pump_P1: 1 } },
        { t: "Niveau 82 %: tilbage til Klar", saet: { Level_LT: 82 }, forvent: { Lamp_Info: 1, Pump_P1: 0 } },
        { t: "Start igen, selvom tanken er fuld: straks tilbage", puls: "Start_PB", forvent: { Lamp_Info: 1, Pump_P1: 0 } },
      ] },
    { id: "5-2", niveau: 5, sprog: "sfc", anlaeg: "tank", titel: "Tid i et trin: .T og .DN",
      historie: "Efter fyldningen skal væsken stå stille i 4 sekunder (den gule lampe H3 lyser imens), før den tømmes gennem V2. Klar → Start → Fyld (P1) → over 80 % → Hvil i 4 s (H3) → Tøm (V2) → under 5 % → Klar.",
      krav: ["Klar → Fyld på Start_PB", "Fyld: Pump_P1, til Level_LT > 80.0", "Hvil: Lamp_Info i 4 s. Brug trinnets egen timer (.T eller PRE og .DN)", "Tøm: Valve_V2, til Level_LT < 5.0, så Klar"],
      io: ["Start_PB", "Level_LT", "Pump_P1", "Lamp_Info", "Valve_V2"],
      hints: ["Hvert trin har en indbygget timer. Hvil.T er antal ms, trinnet har været aktivt.",
              "Sæt PRE på trinnet Hvil til 4000 og brug transitionen Hvil.DN. Eller skriv Hvil.T >= 4000."],
      loesning: "STEP Klar INITIAL\nTRAN Klar -> Fyld: Start_PB\nSTEP Fyld\n  N: Pump_P1 := 1;\nTRAN Fyld -> Hvil: Level_LT > 80.0\nSTEP Hvil PRE=4000\n  N: Lamp_Info := 1;\nTRAN Hvil -> Toem: Hvil.DN\nSTEP Toem\n  N: Valve_V2 := 1;\nTRAN Toem -> Klar: Level_LT < 5.0",
      forklaring: "Et SFC-trin er et tag af typen SFC_STEP. .X er 1, når trinnet er aktivt, .T tæller tiden i trinnet, og .DN bliver 1, når .T når PRE. Så behøver du ingen ekstra timer til ventetider.",
      test: [
        { t: "Klar: alt slukket", saet: { Level_LT: 2 }, forvent: { Pump_P1: 0, Valve_V2: 0, Lamp_Info: 0 } },
        { t: "Start: pumpen fylder", puls: "Start_PB", forvent: { Pump_P1: 1 } },
        { t: "Niveau 85 %: pumpen stopper, H3 lyser", saet: { Level_LT: 85 }, forvent: { Pump_P1: 0, Lamp_Info: 1, Valve_V2: 0 } },
        { t: "Efter 3 s: stadig hvil", vent: 2800, forvent: { Lamp_Info: 1, Valve_V2: 0 } },
        { t: "Efter godt 4 s: afløbet åbner", vent: 1200, forvent: { Lamp_Info: 0, Valve_V2: 1 } },
        { t: "Niveau 3 %: tilbage til Klar", saet: { Level_LT: 3 }, forvent: { Valve_V2: 0, Pump_P1: 0, Lamp_Info: 0 } },
      ] },
    { id: "5-3", niveau: 5, sprog: "sfc", anlaeg: "tank", titel: "Varmebatch i SFC",
      historie: "En hel batch i tre arbejdstrin: Klar → Start → Fyld (P1, til over 80 %) → Varm (E1, til over 60 °C) → Tøm (V2, til under 5 %) → Klar. Den grønne lampe H1 skal lyse i alle tre arbejdstrin.",
      krav: ["Fyld: Pump_P1 og Lamp_Run", "Varm: Heater_E1 og Lamp_Run", "Tøm: Valve_V2 og Lamp_Run", "Klar: alt slukket"],
      io: ["Start_PB", "Level_LT", "Temp_TT", "Pump_P1", "Heater_E1", "Valve_V2", "Lamp_Run"],
      hints: ["Et trin kan godt have flere actions, eller én action med flere linjer: Pump_P1 := 1; Lamp_Run := 1;",
              "Fordi N-actions nulstiller deres udgange, når trinnet forlades, kan Lamp_Run sættes i hvert af de tre trin uden problemer."],
      loesning: "STEP Klar INITIAL\nTRAN Klar -> Fyld: Start_PB\nSTEP Fyld\n  N: Pump_P1 := 1; Lamp_Run := 1;\nTRAN Fyld -> Varm: Level_LT > 80.0\nSTEP Varm\n  N: Heater_E1 := 1; Lamp_Run := 1;\nTRAN Varm -> Toem: Temp_TT > 60.0\nSTEP Toem\n  N: Valve_V2 := 1; Lamp_Run := 1;\nTRAN Toem -> Klar: Level_LT < 5.0",
      forklaring: "Sammenlign med CASE-løsningen: SFC gør trinnene synlige, og du kan se, hvilket trin der er aktivt, mens anlægget kører. Det er derfor, SFC bruges til sekvenser i industrien.",
      test: [
        { t: "Klar: alt slukket", saet: { Level_LT: 2, Temp_TT: 20 }, forvent: { Pump_P1: 0, Heater_E1: 0, Valve_V2: 0, Lamp_Run: 0 } },
        { t: "Start: Fyld", puls: "Start_PB", forvent: { Pump_P1: 1, Lamp_Run: 1 } },
        { t: "Niveau 82 %: Varm", saet: { Level_LT: 82 }, forvent: { Pump_P1: 0, Heater_E1: 1, Lamp_Run: 1 } },
        { t: "62 °C: Tøm", saet: { Temp_TT: 62 }, forvent: { Heater_E1: 0, Valve_V2: 1, Lamp_Run: 1 } },
        { t: "Niveau 3 %: Klar", saet: { Level_LT: 3 }, forvent: { Valve_V2: 0, Lamp_Run: 0 } },
      ] },
    { id: "5-4", niveau: 5, sprog: "sfc", anlaeg: "tank", titel: "Selektiv gren: fyld eller tøm",
      historie: "Fra Klar skal Start vælge vej. Er niveauet under 50 %, fyldes tanken med P1 til over 80 %. Er det 50 % eller mere, tømmes den med V2 til under 5 %. I både Fyld og Tøm skal S0 Stop gå direkte tilbage til Klar.",
      krav: ["Klar → Fyld: Start_PB AND Level_LT < 50.0", "Klar → Tøm: Start_PB AND Level_LT >= 50.0", "Fyld → Klar: Level_LT > 80.0 eller Stop", "Tøm → Klar: Level_LT < 5.0 eller Stop"],
      io: ["Stop_PB", "Start_PB", "Level_LT", "Pump_P1", "Valve_V2"],
      hints: ["Vælg Klar og klik på Gren. Så får trinnet en transition mere, der fører til et nyt trin. Transitionerne under et trin er en selektiv gren: kun én vej vælges.",
              "Stop kan være en ekstra transition fra Fyld til Klar med betingelsen NOT Stop_PB. Eller skriv det ind i én betingelse: Level_LT > 80.0 OR NOT Stop_PB."],
      loesning: "STEP Klar INITIAL\nTRAN Klar -> Fyld: Start_PB AND Level_LT < 50.0\nTRAN Klar -> Toem: Start_PB AND Level_LT >= 50.0\nSTEP Fyld\n  N: Pump_P1 := 1;\nTRAN Fyld -> Klar: NOT Stop_PB\nTRAN Fyld -> Klar: Level_LT > 80.0\nSTEP Toem\n  N: Valve_V2 := 1;\nTRAN Toem -> Klar: NOT Stop_PB\nTRAN Toem -> Klar: Level_LT < 5.0",
      forklaring: "En selektiv gren er en række transitioner under det samme trin. Er flere sande på én gang, vinder den til venstre. Derfor står Stop først: den skal altid have forrang.",
      test: [
        { t: "Niveau 30 %, tryk Start: Fyld", saet: { Level_LT: 30 }, puls: "Start_PB", forvent: { Pump_P1: 1, Valve_V2: 0 } },
        { t: "Stop: tilbage til Klar", puls: "Stop_PB", forvent: { Pump_P1: 0, Valve_V2: 0 } },
        { t: "Start igen: Fyld", puls: "Start_PB", forvent: { Pump_P1: 1 } },
        { t: "Niveau 85 %: Klar", saet: { Level_LT: 85 }, forvent: { Pump_P1: 0 } },
        { t: "Tryk Start ved 85 %: Tøm", puls: "Start_PB", forvent: { Valve_V2: 1, Pump_P1: 0 } },
        { t: "Niveau 40 %: tømmer stadig", saet: { Level_LT: 40 }, forvent: { Valve_V2: 1 } },
        { t: "Stop: Klar", puls: "Stop_PB", forvent: { Valve_V2: 0, Pump_P1: 0 } },
        { t: "Start ved 40 %: nu fyldes der", puls: "Start_PB", forvent: { Pump_P1: 1, Valve_V2: 0 } },
      ] },
    { id: "5-5", niveau: 5, sprog: "sfc", anlaeg: "tank", titel: "P1-action: tæl batches",
      historie: "Udvid fyld/tøm-sekvensen med en batchtæller. Klar → Start → Fyld (P1, til over 80 %) → Tøm (V2, til under 5 %) → Klar. Hver gang Tøm begynder, tælles DINT-tagget Batch_Count én op. Når der er kørt 3 batches eller flere, lyser den gule H3 i Klar. S3 Reset i Klar nulstiller tælleren.",
      krav: ["Batch_Count tæller én op, hver gang Tøm bliver aktivt (P1-action)", "Lamp_Info lyser i Klar, når Batch_Count >= 3", "Reset_PB i Klar sætter Batch_Count til 0"],
      io: ["Start_PB", "Reset_PB", "Level_LT", "Pump_P1", "Valve_V2", "Lamp_Info"],
      krævInstr: ["P1"],
      hints: ["En N-action kører i hvert scan. Skrev du Batch_Count := Batch_Count + 1; i en N-action, ville den tælle 100 gange i sekundet. P1 kører kun én gang, når trinnet bliver aktivt.",
              "I Klar: N: Lamp_Info := Batch_Count >= 3; IF Reset_PB THEN Batch_Count := 0; END_IF;"],
      loesning: "STEP Klar INITIAL\n  N: Lamp_Info := Batch_Count >= 3; IF Reset_PB THEN Batch_Count := 0; END_IF;\nTRAN Klar -> Fyld: Start_PB\nSTEP Fyld\n  N: Pump_P1 := 1;\nTRAN Fyld -> Toem: Level_LT > 80.0\nSTEP Toem\n  P1: Batch_Count := Batch_Count + 1;\n  N: Valve_V2 := 1;\nTRAN Toem -> Klar: Level_LT < 5.0",
      forklaring: "P1 (pulse, rising) kører én gang, når trinnet bliver aktivt, og P0 én gang, når det forlades. Det er SFC'ens one-shot. En DINT bliver ikke nulstillet af N, kun BOOL-tags gør.",
      test: (() => {
        const batch = n => [
          { t: `Batch ${n}: Start`, saet: { Level_LT: 2 }, puls: "Start_PB", forvent: { Pump_P1: 1 } },
          { t: `Batch ${n}: fuld, tømmer`, saet: { Level_LT: 85 }, forvent: { Valve_V2: 1 } },
          { t: `Batch ${n}: tom, Klar`, saet: { Level_LT: 3 }, forvent: { Valve_V2: 0, Lamp_Info: n >= 3 ? 1 : 0 }, fn: c => c.laesBit("Batch_Count") === n || `Batch_Count skulle være ${n}, men var ${c.laesBit("Batch_Count")}` },
        ];
        return [...batch(1), ...batch(2), ...batch(3),
          { t: "Reset i Klar: tælleren nulstilles, og H3 slukker", puls: "Reset_PB", forvent: { Lamp_Info: 0 }, fn: c => c.laesBit("Batch_Count") === 0 || "Batch_Count skulle være 0" }];
      })() },

    /* ================= NIVEAU 6: flere programmer ================= */
    { id: "6-1", niveau: 6, anlaeg: "tank", sprog: "sfc", titel: "Sekvens og alarm i hver sit program",
      rutiner: [{ navn: "Sekvens", sprog: "sfc" }, { navn: "Alarm", sprog: "ladder" }],
      historie: "Programmet Sekvens (SFC) fylder tanken: Klar → Start → Fyld (P1) → over 80 % → Klar. Programmet Alarm (ladder) holder øje med overløbsvagten LSHH (Level_HH, NC). Går den til 0, låses en alarm: den røde H2 lyser, hornet tuder, og pumpen skal stoppe, uanset hvad sekvensen gør. Reset stopper hornet. Alarmen kan først kvitteres, når LSHH er OK igen, og så fortsætter sekvensen.",
      krav: ["Sekvens (SFC): Klar → Start_PB → Fyld med Pump_P1 → Level_LT > 80.0 → Klar", "Alarm (ladder): Level_HH = 0 låser en alarm (OTL)", "Alarmen tænder Lamp_Fault og Horn og stopper Pump_P1", "Reset_PB stopper Horn. Alarmen låses op med Reset_PB, når Level_HH er 1"],
      io: ["Start_PB", "Reset_PB", "Level_HH", "Level_LT", "Pump_P1", "Lamp_Fault", "Horn"],
      hints: ["Skift mellem programmerne med fanerne over editoren. Alarm kører efter Sekvens i hvert scan.",
              "Pumpen stoppes fra Alarm med XIC(Overloeb)OTU(Pump_P1);. Fordi Alarm kører sidst, vinder den over sekvensens N-action. Hornet: XIO(Level_HH)ONS(HH_Flanke)OTL(Horn); og XIC(Reset_PB)OTU(Horn);"],
      loesning: {
        Sekvens: "STEP Klar INITIAL\nTRAN Klar -> Fyld: Start_PB\nSTEP Fyld\n  N: Pump_P1 := 1;\nTRAN Fyld -> Klar: Level_LT > 80.0",
        Alarm: [["Overløb: lås alarmen", "XIO(Level_HH)OTL(Overloeb);"],
                ["Kvittér, når LSHH er OK igen", "XIC(Reset_PB)XIC(Level_HH)OTU(Overloeb);"],
                ["Hornet starter, når alarmen kommer", "XIO(Level_HH)ONS(HH_Flanke)OTL(Horn);"],
                ["Reset stopper hornet", "XIC(Reset_PB)OTU(Horn);"],
                ["Rød lampe", "XIC(Overloeb)OTE(Lamp_Fault);"],
                ["Spærring: Alarm kører efter Sekvens, så pumpen stoppes", "XIC(Overloeb)OTU(Pump_P1);"]],
      },
      forklaring: "Programmerne kører efter hinanden i hvert scan og deler tags. Sekvensen sætter pumpen, men Alarm-programmet kører bagefter og slukker den igen, før udgangene sendes ud. Det er en almindelig måde at lægge sikkerhedsspærringer i et separat program på.",
      test: [
        { t: "Start: pumpen fylder", saet: { Level_LT: 40 }, puls: "Start_PB", forvent: { Pump_P1: 1, Lamp_Fault: 0, Horn: 0 } },
        { t: "LSHH går til 0: alarm, horn, og pumpen stopper", saet: { Level_HH: 0 }, forvent: { Lamp_Fault: 1, Horn: 1, Pump_P1: 0 } },
        { t: "Reset mens LSHH stadig er 0: hornet stopper, alarmen bliver", puls: "Reset_PB", forvent: { Horn: 0, Lamp_Fault: 1, Pump_P1: 0 } },
        { t: "LSHH OK igen: alarmen er stadig låst", saet: { Level_HH: 1 }, forvent: { Lamp_Fault: 1, Pump_P1: 0 } },
        { t: "Reset: alarmen forsvinder, og sekvensen fylder videre", puls: "Reset_PB", forvent: { Lamp_Fault: 0, Pump_P1: 1 } },
        { t: "Niveau 85 %: sekvensen er færdig", saet: { Level_LT: 85 }, forvent: { Pump_P1: 0 } },
      ] },
    { id: "6-2", niveau: 6, anlaeg: "tank", sprog: "sfc", titel: "Sekvens i SFC, batchtæller i ladder",
      rutiner: [{ navn: "Sekvens", sprog: "sfc" }, { navn: "Taeller", sprog: "ladder" }],
      historie: "Sekvensen fylder og tømmer tanken: Klar → Start → Fyld (P1) til over 80 % → Tøm (V2) til under 5 % → Klar. H1 lyser i Fyld og Tøm. Programmet Taeller (ladder) tæller batches med en CTU, hver gang trinnet Tøm bliver aktivt. Efter 3 batches lyser H3, og sekvensen kan ikke startes igen, før der er trykket Reset.",
      krav: ["Sekvens: Klar → (Start_PB AND NOT C_Batch.DN) → Fyld → Level_LT > 80.0 → Toem → Level_LT < 5.0 → Klar", "Fyld: Pump_P1 og Lamp_Run. Toem: Valve_V2 og Lamp_Run", "Taeller (ladder): CTU C_Batch med PRE 3 tæller på Toem.X", "Lamp_Info lyser, når C_Batch.DN er 1. Reset_PB nulstiller tælleren (RES)"],
      io: ["Start_PB", "Reset_PB", "Level_LT", "Pump_P1", "Valve_V2", "Lamp_Run", "Lamp_Info"],
      hints: ["Et SFC-trin er et tag. Toem.X er 1, mens trinnet er aktivt, og det kan ladder læse med en XIC. En CTU tæller, når rungen går fra falsk til sand.",
              "Taeller: XIC(Toem.X)CTU(C_Batch,3,0); og XIC(C_Batch.DN)OTE(Lamp_Info); og XIC(Reset_PB)RES(C_Batch);. Transitionen fra Klar: Start_PB AND NOT C_Batch.DN"],
      loesning: {
        Sekvens: "STEP Klar INITIAL\nTRAN Klar -> Fyld: Start_PB AND NOT C_Batch.DN\nSTEP Fyld\n  N: Pump_P1 := 1; Lamp_Run := 1;\nTRAN Fyld -> Toem: Level_LT > 80.0\nSTEP Toem\n  N: Valve_V2 := 1; Lamp_Run := 1;\nTRAN Toem -> Klar: Level_LT < 5.0",
        Taeller: [["Tæl en batch, hver gang Tøm begynder", "XIC(Toem.X)CTU(C_Batch,3,0);"],
                  ["Gul lampe: 3 batches er kørt", "XIC(C_Batch.DN)OTE(Lamp_Info);"],
                  ["Reset nulstiller tælleren", "XIC(Reset_PB)RES(C_Batch);"]],
      },
      forklaring: "Programmerne deler tags, også SFC-trinnenes. Ladder kan læse Toem.X som en almindelig kontakt, og sekvensen kan læse tællerens C_Batch.DN i en transition. På den måde holdes sekvensen og optællingen hver for sig.",
      test: [
        { t: "Start: Fyld", saet: { Level_LT: 10 }, puls: "Start_PB", forvent: { Pump_P1: 1, Lamp_Run: 1, Lamp_Info: 0 } },
        { t: "Niveau 85 %: Tøm", saet: { Level_LT: 85 }, forvent: { Pump_P1: 0, Valve_V2: 1, Lamp_Run: 1 } },
        { t: "Niveau 3 %: Klar efter første batch", saet: { Level_LT: 3 }, forvent: { Valve_V2: 0, Lamp_Run: 0, Lamp_Info: 0 } },
        { t: "Batch 2", puls: "Start_PB", forvent: { Pump_P1: 1 } },
        { t: "", saet: { Level_LT: 85 }, forvent: { Valve_V2: 1 } },
        { t: "", saet: { Level_LT: 3 }, forvent: { Valve_V2: 0, Lamp_Info: 0 } },
        { t: "Batch 3", puls: "Start_PB", forvent: { Pump_P1: 1 } },
        { t: "Tøm i batch 3: tælleren når 3, og H3 lyser", saet: { Level_LT: 85 }, forvent: { Valve_V2: 1, Lamp_Info: 1 } },
        { t: "", saet: { Level_LT: 3 }, forvent: { Valve_V2: 0, Lamp_Info: 1 } },
        { t: "Start efter 3 batches: intet sker", puls: "Start_PB", forvent: { Pump_P1: 0, Lamp_Run: 0 } },
        { t: "Reset: H3 slukker", puls: "Reset_PB", forvent: { Lamp_Info: 0 } },
        { t: "Start virker igen", puls: "Start_PB", forvent: { Pump_P1: 1 } },
      ].map(x => x.t ? x : Object.assign(x, { t: "Batchen kører videre" })) },
    { id: "6-3", niveau: 6, anlaeg: "tank", sprog: "ladder", titel: "Tre programmer side om side",
      rutiner: [{ navn: "Betjening", sprog: "ladder" }, { navn: "Niveau", sprog: "sfc" }, { navn: "Lamper", sprog: "ladder" }],
      historie: "Tre programmer, der hver har sin opgave. Betjening (ladder): start/stop af anlægget med selvhold på det interne tag Anlaeg_Til. Overløbsvagten LSHH stopper også anlægget. Niveau (SFC): når anlægget er til, og niveauet er under 30 %, fylder pumpen til over 80 %. Stoppes anlægget, stopper pumpen. Lamper (ladder): H1 lyser, når anlægget er til. H3 lyser, når anlægget er til, men pumpen står stille.",
      krav: ["Betjening: Anlaeg_Til med selvhold, Start_PB starter, Stop_PB og Level_HH = 0 stopper", "Niveau (SFC): Venter → (Anlaeg_Til AND Level_LT < 30.0) → Fyld med Pump_P1 → (Level_LT > 80.0 OR NOT Anlaeg_Til) → Venter", "Lamper: Lamp_Run = Anlaeg_Til. Lamp_Info = Anlaeg_Til og ikke Pump_P1"],
      io: ["Stop_PB", "Start_PB", "Level_HH", "Level_LT", "Pump_P1", "Lamp_Run", "Lamp_Info"],
      hints: ["Betjening er selvholdet fra opgave 1.6 med en ekstra XIC(Level_HH) i serie.",
              "Lamper: XIC(Anlaeg_Til)OTE(Lamp_Run); og XIC(Anlaeg_Til)XIO(Pump_P1)OTE(Lamp_Info);. Lamper kører efter Niveau, så den ser pumpens nye værdi i samme scan."],
      loesning: {
        Betjening: [["Start/stop med selvhold. LSHH stopper også", "[XIC(Start_PB),XIC(Anlaeg_Til)]XIC(Stop_PB)XIC(Level_HH)OTE(Anlaeg_Til);"]],
        Niveau: "STEP Venter INITIAL\nTRAN Venter -> Fyld: Anlaeg_Til AND Level_LT < 30.0\nSTEP Fyld\n  N: Pump_P1 := 1;\nTRAN Fyld -> Venter: Level_LT > 80.0 OR NOT Anlaeg_Til",
        Lamper: [["Grøn lampe: anlægget er til", "XIC(Anlaeg_Til)OTE(Lamp_Run);"],
                 ["Gul lampe: til, men pumpen venter", "XIC(Anlaeg_Til)XIO(Pump_P1)OTE(Lamp_Info);"]],
      },
      forklaring: "Hvert program har én opgave: betjening og spærringer i ladder, niveauet som en lille sekvens i SFC og lamperne i ladder til sidst. Alle deler de samme tags i controlleren, og rækkefølgen i fanerne er den rækkefølge, de kører i.",
      test: [
        { t: "Anlægget er stoppet: alt er slukket", saet: { Level_LT: 50 }, forvent: { Pump_P1: 0, Lamp_Run: 0, Lamp_Info: 0 } },
        { t: "Start: H1 lyser. Niveau 50 %, så pumpen venter, og H3 lyser", puls: "Start_PB", forvent: { Lamp_Run: 1, Pump_P1: 0, Lamp_Info: 1 } },
        { t: "Niveau 25 %: pumpen starter, H3 slukker", saet: { Level_LT: 25 }, forvent: { Pump_P1: 1, Lamp_Info: 0 } },
        { t: "Niveau 60 %: pumpen kører videre", saet: { Level_LT: 60 }, forvent: { Pump_P1: 1 } },
        { t: "Niveau 85 %: pumpen stopper, H3 lyser", saet: { Level_LT: 85 }, forvent: { Pump_P1: 0, Lamp_Info: 1 } },
        { t: "Niveau 25 % og Stop: alt slukker", saet: { Level_LT: 25 }, puls: "Stop_PB", forvent: { Pump_P1: 0, Lamp_Run: 0, Lamp_Info: 0 } },
        { t: "Start med LSHH udløst: anlægget starter ikke", saet: { Level_HH: 0 }, puls: "Start_PB", forvent: { Lamp_Run: 0, Pump_P1: 0 } },
      ] },

    /* ================= NIVEAU 7: eksamensopgaver ================= */
    { id: "7-7", niveau: 7, sprog: "ladder", titel: "Eksamen: palletering på båndet",
      historie: "Byg hele styringen til transportbåndet. Båndet må kun køre med S5 Driftklar. Start og stop med selvhold. Fotocellen tæller kasser, og efter 3 kasser er pallen fuld: båndet holder pause i 2 s (H3 lyser), tælleren nulstilles, og båndet kører videre af sig selv. Udløser termorelæet F2, stopper båndet, H2 lyser, og hornet tuder, til der trykkes Reset. S4 er lampetest og tænder alle tre lamper.",
      krav: ["Motor_K1 med selvhold på Start_PB. Stop_PB, Motor_OL = 0 og Klar_SW = 0 stopper", "CTU tæller Box_Eye. Ved 3: pause i 2 s med Lamp_Info, så RES og videre", "Lamp_Run lyser, når motoren kører", "Motor_OL = 0: Lamp_Fault lyser, og Horn tuder til Reset_PB", "Motoren starter ikke igen af sig selv efter et stop", "Test_PB tænder Lamp_Run, Lamp_Info og Lamp_Fault"],
      io: ["Stop_PB", "Start_PB", "Reset_PB", "Test_PB", "Klar_SW", "Motor_OL", "Box_Eye", "Motor_K1", "Lamp_Run", "Lamp_Info", "Lamp_Fault", "Horn"],
      hints: ["Lav selvholdet på en intern bit, fx Drift, og lad Motor_K1 være Drift og ikke pause. Så kører båndet videre efter pausen.",
              "Pausen: XIC(C_Kasser.DN)TON(T_Pause,2000,0); og XIC(T_Pause.DN)RES(C_Kasser);. Lampetest er en gren med XIC(Test_PB) parallelt med hver lampes betingelse."],
      loesning: [["Drift med selvhold", "[XIC(Start_PB),XIC(Drift)]XIC(Stop_PB)XIC(Motor_OL)XIC(Klar_SW)OTE(Drift);"],
                 ["Tæl kasser", "XIC(Box_Eye)CTU(C_Kasser,3,0);"],
                 ["Pause, når pallen er fuld", "XIC(C_Kasser.DN)TON(T_Pause,2000,0);"],
                 ["Ny palle: nulstil tælleren", "XIC(T_Pause.DN)RES(C_Kasser);"],
                 ["Motoren: drift og ikke pause", "XIC(Drift)XIO(C_Kasser.DN)OTE(Motor_K1);"],
                 ["H1 drift (og lampetest)", "[XIC(Motor_K1),XIC(Test_PB)]OTE(Lamp_Run);"],
                 ["H3 pause (og lampetest)", "[XIC(Drift)XIC(C_Kasser.DN),XIC(Test_PB)]OTE(Lamp_Info);"],
                 ["H2 termorelæ (og lampetest)", "[XIO(Motor_OL),XIC(Test_PB)]OTE(Lamp_Fault);"],
                 ["Hornet starter, når F2 udløser", "XIO(Motor_OL)ONS(OL_Flanke)OTL(Horn);"],
                 ["Reset stopper hornet", "XIC(Reset_PB)OTU(Horn);"]],
      forklaring: "Opgaven er bygget af de byggeklodser, du har brugt i niveau 1 og 2: selvhold, tæller, timer, one-shot og latch. Til eksamen hjælper det at dele opgaven op i rungs med en kommentar til hver, ligesom her.",
      test: [
        { t: "Uden Driftklar kan båndet ikke starte", puls: "Start_PB", forvent: { Motor_K1: 0 } },
        { t: "Driftklar og Start: båndet kører, H1 lyser", saet: { Klar_SW: 1 }, puls: "Start_PB", forvent: { Motor_K1: 1, Lamp_Run: 1 } },
        { t: "To kasser: båndet kører stadig", puls: "Box_Eye", forvent: { Motor_K1: 1 } },
        { t: "", puls: "Box_Eye", forvent: { Motor_K1: 1 } },
        { t: "Tredje kasse: pause, H3 lyser", puls: "Box_Eye", forvent: { Motor_K1: 0, Lamp_Info: 1, Lamp_Run: 0 } },
        { t: "Efter 2 s: båndet kører igen af sig selv", vent: 2000, forvent: { Motor_K1: 1, Lamp_Info: 0 } },
        { t: "Lampetest: alle tre lamper lyser", saet: { Test_PB: 1 }, forvent: { Lamp_Run: 1, Lamp_Info: 1, Lamp_Fault: 1 } },
        { t: "Slip lampetest", saet: { Test_PB: 0 }, forvent: { Lamp_Fault: 0, Lamp_Info: 0 } },
        { t: "F2 udløser: båndet stopper, H2 lyser, hornet tuder", saet: { Motor_OL: 0 }, forvent: { Motor_K1: 0, Lamp_Fault: 1, Horn: 1 } },
        { t: "Reset: hornet stopper, H2 lyser stadig", puls: "Reset_PB", forvent: { Horn: 0, Lamp_Fault: 1 } },
        { t: "F2 OK: båndet starter ikke af sig selv", saet: { Motor_OL: 1 }, forvent: { Motor_K1: 0, Lamp_Fault: 0 } },
        { t: "Start, og så Stop", puls: "Start_PB", forvent: { Motor_K1: 1 } },
        { t: "", puls: "Stop_PB", forvent: { Motor_K1: 0 } },
      ].map(x => x.t ? x : Object.assign(x, { t: "Endnu en kasse: båndet kører stadig" })) },
    { id: "7-9", niveau: 7, anlaeg: "kasse", sprog: "ladder", titel: "Eksamen 2024: kasse-flow gennem maskinen",
      rutiner: [{ navn: "Betjening", sprog: "ladder" }, { navn: "Sekvens", sprog: "sfc" }],
      historie: "Eksamensopgaven fra juni 2024. En tom kasse køres fra kasserejseren ved A over tre transportbånd til C. Ved B fyldes en melpose i kassen. Cylinder -M200 skubber kassen fra Q100 til Q101, og -M201 skubber den fra Q101 til Q102. Start (NO) og Stop (NC) er impulstryk, og driftslampen lyser, når anlægget er startet. Følernes navne B200.1 osv. hedder B200_1 osv. her, fordi et tag ikke må indeholde punktum. Byg programstrukturen med et ladder-program til betjeningen og et SFC-program til sekvensen. IO-liste, styrestrømsskema og funktionsdiagram kan du tegne i Tegneværktøjet.",
      krav: [
        "Betjening (ladder): Start sætter Drift med selvhold, Stop (NC) stopper. En ny sekvens starter kun i Drift",
        "Kasse ved B100 og Drift: Q100 kører (M100), til B101 melder kassen, eller maks. transporttid (8 s) er gået",
        "Fyldning: Q100 står stille i 5 s",
        "M200 skubber (K200). Når B200_2 er aktiv og B101 ikke er, ventes 2 s, før M200 returnerer",
        "Når M200 er hjemme (B200_1): Q101 kører (M101), til B102 melder kassen",
        "M201 skubber (K201). Når B201_2 er aktiv: Q102 kører (M102). Efter 5 s returnerer M201",
        "Når M201 er hjemme (B201_1), køres der videre, til kassen er nået B103 og kører af den igen. Så stopper Q102, og sekvensen er klar igen",
      ],
      io: ["Start", "Stop", "B100", "B101", "B102", "B103", "B200_1", "B200_2", "B201_1", "B201_2", "M100", "M101", "M102", "K200", "K201", "Drift"],
      hints: ["Betjening: [XIC(Start),XIC(Drift)]XIC(Stop)OTE(Drift);. I SFC'en starter transitionen fra initialtrinnet med Drift AND B100.",
              "Giv trinnene en PRE til tiderne: transporttrinnet PRE=8000 og transitionen B101 OR Transport.DN. Fyldetrinnet PRE=5000 og transitionen Fyld.DN.",
              "En cylinder med fjeder retur skal have K200 = 1 i alle trin, hvor den skal være fremme. Skriv derfor K200 := 1; i både skubbetrinnet og ventetrinnet. Q102 skal køre i alle trin fra M201 er fremme, til kassen er kørt af B103."],
      loesning: {
        Betjening: [["Drift: start med selvhold, Stop er NC", "[XIC(Start),XIC(Drift)]XIC(Stop)OTE(Drift);"]],
        Sekvens: "STEP Klar INITIAL\nTRAN Klar -> Transport: Drift AND B100\nSTEP Transport PRE=8000\n  N: M100 := 1;\nTRAN Transport -> Fyld: B101 OR Transport.DN\nSTEP Fyld PRE=5000\nTRAN Fyld -> Skub1: Fyld.DN\nSTEP Skub1\n  N: K200 := 1;\nTRAN Skub1 -> Rolig: B200_2 AND NOT B101\nSTEP Rolig PRE=2000\n  N: K200 := 1;\nTRAN Rolig -> Retur1: Rolig.DN\nSTEP Retur1\nTRAN Retur1 -> Baand2: B200_1\nSTEP Baand2\n  N: M101 := 1;\nTRAN Baand2 -> Skub2: B102\nSTEP Skub2\n  N: K201 := 1;\nTRAN Skub2 -> Baand3: B201_2\nSTEP Baand3 PRE=5000\n  N: K201 := 1; M102 := 1;\nTRAN Baand3 -> Retur2: Baand3.DN\nSTEP Retur2\n  N: M102 := 1;\nTRAN Retur2 -> Venter: B201_1\nSTEP Venter\n  N: M102 := 1;\nTRAN Venter -> Afgang: B103\nSTEP Afgang\n  N: M102 := 1;\nTRAN Afgang -> Klar: NOT B103",
      },
      forklaring: "Sekvensen følger opgaveteksten punkt for punkt: ét trin for hver ting, anlægget gør, og én transition for hver betingelse, der skal være opfyldt. Tiderne ligger som PRE på trinnene, og .DN bruges i transitionerne. Betjeningen ligger for sig i ladder, så Stop kun forhindrer, at en ny kasse bliver startet. Kassen, der er i gang, kører færdig til C.",
      test: [
        { t: "Start uden kasse: driftslampen lyser, båndene står stille", puls: "Start", forvent: { Drift: 1, M100: 0, M101: 0, M102: 0, K200: 0, K201: 0 } },
        { t: "Kasse ved B100: Q100 kører", saet: { B100: 1 }, forvent: { M100: 1 } },
        { t: "Kassen forlader B100: Q100 kører videre", saet: { B100: 0 }, forvent: { M100: 1 } },
        { t: "B101: Q100 stopper, fyldning", saet: { B101: 1 }, forvent: { M100: 0, K200: 0 } },
        { t: "Efter 5 s: M200 skubber", vent: 5000, forvent: { K200: 1, M100: 0 } },
        { t: "M200 er fremme, men kassen er stadig ved B101: M200 bliver fremme", saet: { B200_1: 0, B200_2: 1 }, vent: 2500, forvent: { K200: 1, M101: 0 } },
        { t: "Kassen er væk fra B101: M200 er stadig fremme i 2 s", saet: { B101: 0 }, vent: 1500, forvent: { K200: 1 } },
        { t: "Efter 2 s returnerer M200", vent: 700, forvent: { K200: 0, M101: 0 } },
        { t: "M200 hjemme: Q101 kører", saet: { B200_2: 0, B200_1: 1 }, forvent: { M101: 1 } },
        { t: "B102: Q101 stopper, M201 skubber", saet: { B102: 1 }, forvent: { M101: 0, K201: 1, M102: 0 } },
        { t: "M201 fremme: Q102 kører", saet: { B102: 0, B201_1: 0, B201_2: 1 }, forvent: { M102: 1, K201: 1 } },
        { t: "Efter 5 s returnerer M201, og Q102 kører videre", vent: 5000, forvent: { K201: 0, M102: 1 } },
        { t: "M201 hjemme: Q102 kører, til kassen når B103", saet: { B201_2: 0, B201_1: 1 }, vent: 1000, forvent: { M102: 1 } },
        { t: "Kassen ved B103: Q102 kører stadig", saet: { B103: 1 }, forvent: { M102: 1 } },
        { t: "Kassen kører af B103: Q102 stopper", saet: { B103: 0 }, forvent: { M102: 0, M100: 0 } },
        { t: "Ny kasse ved B100: ny cyklus", saet: { B100: 1 }, forvent: { M100: 1 } },
        { t: "B101 svigter: efter maks. transporttid (8 s) stopper Q100", saet: { B100: 0 }, vent: 8200, forvent: { M100: 0 } },
        { t: "Stop: driftslampen slukker", puls: "Stop", forvent: { Drift: 0 } },
      ] },
    { id: "7-8", niveau: 7, anlaeg: "tank", sprog: "sfc", titel: "Eksamen: batch med alarm",
      rutiner: [{ navn: "Sekvens", sprog: "sfc" }, { navn: "Alarm", sprog: "ladder" }],
      historie: "Byg en hel batch på tankanlægget i to programmer. Sekvens (SFC): Klar → Start → Fyld (P1) til over 80 % → Varm (E1) til over 60 °C → Hold i 3 s (H3) → Tøm (V2) til under 5 % → Klar. H1 lyser i alle trin undtagen Klar. Alarm (ladder): overløbsvagten LSHH låser en alarm med H2 og horn. Alarmen stopper pumpen og varmen og sender sekvensen tilbage til Klar fra Fyld, Varm og Hold (tømning fortsætter). Reset stopper hornet og kvitterer alarmen, når LSHH er OK igen. Der kan ikke startes under alarm.",
      krav: ["Sekvens: Klar → Fyld → Varm → Hold (3 s) → Tøm → Klar", "Lamp_Run i Fyld, Varm, Hold og Tøm. Lamp_Info i Hold", "Alarm (ladder): Level_HH = 0 låser Alarm (OTL), Lamp_Fault og Horn", "Alarm slukker Pump_P1 og Heater_E1 og sender Fyld, Varm og Hold til Klar", "Reset_PB stopper Horn og kvitterer Alarm, når Level_HH er 1", "Start virker ikke under alarm"],
      io: ["Stop_PB", "Start_PB", "Reset_PB", "Level_HH", "Level_LT", "Temp_TT", "Pump_P1", "Heater_E1", "Valve_V2", "Lamp_Run", "Lamp_Info", "Lamp_Fault", "Horn"],
      hints: ["Giv Fyld, Varm og Hold en ekstra transition til Klar med betingelsen Alarm. Sæt den til venstre, så den har forrang.",
              "Alarm-programmet kører efter Sekvens, så XIC(Alarm)OTU(Pump_P1); og XIC(Alarm)OTU(Heater_E1); slukker med det samme, i samme scan. Brug OTU og ikke OTE, ellers tænder Alarm pumpen, når der ikke er alarm."],
      loesning: {
        Sekvens: "STEP Klar INITIAL\nTRAN Klar -> Fyld: Start_PB AND NOT Alarm\nSTEP Fyld\n  N: Pump_P1 := 1; Lamp_Run := 1;\nTRAN Fyld -> Klar: Alarm\nTRAN Fyld -> Varm: Level_LT > 80.0\nSTEP Varm\n  N: Heater_E1 := 1; Lamp_Run := 1;\nTRAN Varm -> Klar: Alarm\nTRAN Varm -> Hold: Temp_TT > 60.0\nSTEP Hold PRE=3000\n  N: Lamp_Run := 1; Lamp_Info := 1;\nTRAN Hold -> Klar: Alarm\nTRAN Hold -> Toem: Hold.DN\nSTEP Toem\n  N: Valve_V2 := 1; Lamp_Run := 1;\nTRAN Toem -> Klar: Level_LT < 5.0",
        Alarm: [["Overløb: lås alarmen", "XIO(Level_HH)OTL(Alarm);"],
                ["Hornet starter, når alarmen kommer", "XIO(Level_HH)ONS(HH_Flanke)OTL(Horn);"],
                ["Reset stopper hornet", "XIC(Reset_PB)OTU(Horn);"],
                ["Kvittér, når LSHH er OK igen", "XIC(Reset_PB)XIC(Level_HH)OTU(Alarm);"],
                ["Rød lampe", "XIC(Alarm)OTE(Lamp_Fault);"],
                ["Spærring: pumpen stopper", "XIC(Alarm)OTU(Pump_P1);"],
                ["Spærring: varmen stopper", "XIC(Alarm)OTU(Heater_E1);"]],
      },
      forklaring: "Sådan er mange rigtige anlæg bygget: sekvensen i SFC, så man kan se, hvor processen er, og alarmer og spærringer i et separat program, der kører bagefter og altid har det sidste ord over udgangene.",
      test: [
        { t: "Klar: alt slukket", saet: { Level_LT: 10, Temp_TT: 20 }, forvent: { Pump_P1: 0, Heater_E1: 0, Valve_V2: 0, Lamp_Run: 0, Lamp_Fault: 0 } },
        { t: "Start: Fyld", puls: "Start_PB", forvent: { Pump_P1: 1, Lamp_Run: 1 } },
        { t: "Niveau 85 %: Varm", saet: { Level_LT: 85 }, forvent: { Pump_P1: 0, Heater_E1: 1 } },
        { t: "62 °C: Hold, H3 lyser", saet: { Temp_TT: 62 }, forvent: { Heater_E1: 0, Lamp_Info: 1, Lamp_Run: 1 } },
        { t: "Efter 3 s: Tøm", vent: 3000, forvent: { Valve_V2: 1, Lamp_Info: 0 } },
        { t: "Niveau 3 %: Klar", saet: { Level_LT: 3, Temp_TT: 20 }, forvent: { Valve_V2: 0, Lamp_Run: 0 } },
        { t: "Ny batch: Fyld", puls: "Start_PB", forvent: { Pump_P1: 1 } },
        { t: "Niveau 85 %: Varm", saet: { Level_LT: 85 }, forvent: { Heater_E1: 1 } },
        { t: "LSHH udløser: alarm, horn, varmen stopper, tilbage til Klar", saet: { Level_HH: 0 }, forvent: { Lamp_Fault: 1, Horn: 1, Heater_E1: 0, Lamp_Run: 0 } },
        { t: "Start under alarm: intet sker", saet: { Level_LT: 10 }, puls: "Start_PB", forvent: { Pump_P1: 0, Lamp_Run: 0 } },
        { t: "Reset, mens LSHH stadig er udløst: hornet stopper, alarmen bliver", puls: "Reset_PB", forvent: { Horn: 0, Lamp_Fault: 1 } },
        { t: "LSHH OK og Reset: alarmen forsvinder", saet: { Level_HH: 1 }, puls: "Reset_PB", forvent: { Lamp_Fault: 0 } },
        { t: "Start virker igen", puls: "Start_PB", forvent: { Pump_P1: 1, Lamp_Run: 1 } },
        { t: "LSHH udløser under fyldning: pumpen stopper", saet: { Level_HH: 0 }, forvent: { Lamp_Fault: 1, Horn: 1, Pump_P1: 0, Lamp_Run: 0 } },
      ] },
];

  const fra = id => OPGAVER.find(o => o.id === id);

  /* ---------- Testcase-kører ---------- */
  // Fejlfinding: samme I/O, test og løsning som en tidligere opgave, men editoren starter med et program med fejl
  const fejlfind = (id, base, o) => { const b = fra(base);
    OPGAVER.push(Object.assign({ id, niveau: 7, sprog: b.sprog, anlaeg: b.anlaeg, rutiner: b.rutiner, io: b.io, test: b.test, krav: b.krav, loesning: b.loesning, krævInstr: b.krævInstr }, o)); };
  fejlfind("7-1", "1-7", { titel: "Fejlfinding: Q1 slår fra",
    historie: "Operatøren melder, at motorværnet Q1 slår fra, hvis man trykker Bak, mens båndet kører frem. Programmet i editoren skulle styre frem og bak med gensidig spærring. Find fejlen og ret den.",
    start: [["Frem: selvhold, stop, termorelæ og spærring mod K2", "[XIC(Start_PB),XIC(Motor_K1)]XIC(Stop_PB)XIC(Motor_OL)XIO(Motor_K2)OTE(Motor_K1);"],
            ["Bak: selvhold, stop og termorelæ", "[XIC(Rev_PB),XIC(Motor_K2)]XIC(Stop_PB)XIC(Motor_OL)OTE(Motor_K2);"],
            ["Grøn lampe: kører en af vejene", "[XIC(Motor_K1),XIC(Motor_K2)]OTE(Lamp_Run);"]],
    hints: ["Start motoren frem, og hold øje med rung 1, mens du trykker S2 Bak. Hvad forhindrer K2 i at trække?", "Spærringen skal være i begge rungs. Rung 1 mangler XIO(Motor_K1)."],
    forklaring: "Bak-rungen manglede spærringen XIO(Motor_K1), så K2 kunne trække, mens K1 var trukket. To kontaktorer på samme tid kortslutter to faser, og så slår motorværnet fra. I et rigtigt anlæg laves spærringen også med hjælpekontakter i kontaktorerne." });
  fejlfind("7-2", "2-3", { titel: "Fejlfinding: ingen advarsel før start",
    historie: "Hornet skal tude i 3 sekunder, før motoren starter. Men nu starter motoren med det samme, og hornet siger ingenting. Find fejlen.",
    start: [["Start-ordre med selvhold på en intern bit", "[XIC(Start_PB),XIC(Startet)]XIC(Stop_PB)XIC(Motor_OL)OTE(Startet);"],
            ["Advarselstid 3 s", "XIC(Startet)TOF(T_Advarsel,3000,0);"],
            ["Horn, mens timeren tæller", "XIC(Startet)XIO(T_Advarsel.DN)OTE(Horn);"],
            ["Motoren starter, når tiden er gået", "XIC(T_Advarsel.DN)OTE(Motor_K1);"]],
    hints: ["Se på timeren i Controller Tags, mens du trykker Start. Hvornår bliver DN 1?", "En TOF har DN = 1, så snart rungen er sand. Det er en TON, der venter."],
    forklaring: "Timeren var en TOF (frafaldsforsinket). Dens DN bliver 1 med det samme, rungen bliver sand, og forsinkelsen kommer først, når rungen bliver falsk. Til en forsinket start skal man bruge en TON (tiltrækningsforsinket)." });
  fejlfind("7-3", "2-6", { titel: "Fejlfinding: tælleren står stille",
    historie: "Båndet skal stoppe efter 5 kasser, men det kører bare videre, og tælleren i Controller Tags står altid på 0. Find fejlen.",
    start: [["Båndet: selvhold, stoppes når pallen er fuld", "[XIC(Start_PB),XIC(Motor_K1)]XIC(Stop_PB)XIC(Motor_OL)XIO(C_Kasser.DN)OTE(Motor_K1);"],
            ["Tæl kasser ved fotocellen", "XIC(Box_Eye)CTU(C_Kasser,5,0);"],
            ["Gul lampe: pallen er fuld", "XIC(C_Kasser.DN)OTE(Lamp_Info);"],
            ["Reset nulstiller tælleren", "XIO(Reset_PB)RES(C_Kasser);"]],
    hints: ["Tælleren tæller faktisk, men noget nulstiller den i det samme scan. Se på den sidste rung.", "Reset-knappen er NO. XIO(Reset_PB) er sand, når knappen IKKE er trykket."],
    forklaring: "RES-rungen brugte XIO(Reset_PB), så tælleren blev nulstillet i hvert eneste scan, hvor Reset ikke var trykket. Med XIC(Reset_PB) nulstilles den kun, mens knappen holdes inde." });
  fejlfind("7-5", "5-2", { titel: "Fejlfinding: hvilet er for kort",
    historie: "Væsken skal hvile i 4 sekunder, før tanken tømmes, men afløbet åbner næsten med det samme. Find fejlen i SFC'en.",
    start: "STEP Klar INITIAL\nTRAN Klar -> Fyld: Start_PB\nSTEP Fyld\n  N: Pump_P1 := 1;\nTRAN Fyld -> Hvil: Level_LT > 80.0\nSTEP Hvil\n  N: Lamp_Info := 1;\nTRAN Hvil -> Toem: Hvil.T >= 400\nSTEP Toem\n  N: Valve_V2 := 1;\nTRAN Toem -> Klar: Level_LT < 5.0",
    hints: ["Se på trinnet Hvil, mens anlægget kører. Hvor længe er det aktivt?", ".T tæller i millisekunder. 4 sekunder er 4000."],
    forklaring: "Transitionen ventede 400 ms i stedet for 4000 ms. Tider i Logix er næsten altid i millisekunder, både i timere (PRE) og i SFC-trin (.T og PRE)." });
  fejlfind("7-6", "6-1", { titel: "Fejlfinding: pumpen stopper aldrig",
    historie: "Efter en ombygning kører pumpen hele tiden, også når sekvensen står i Klar. Sekvensen ser rigtig ud. Find fejlen.",
    start: { Sekvens: "STEP Klar INITIAL\nTRAN Klar -> Fyld: Start_PB\nSTEP Fyld\n  N: Pump_P1 := 1;\nTRAN Fyld -> Klar: Level_LT > 80.0",
             Alarm: [["Overløb: lås alarmen", "XIO(Level_HH)OTL(Overloeb);"],
                     ["Kvittér, når LSHH er OK igen", "XIC(Reset_PB)XIC(Level_HH)OTU(Overloeb);"],
                     ["Hornet starter, når alarmen kommer", "XIO(Level_HH)ONS(HH_Flanke)OTL(Horn);"],
                     ["Reset stopper hornet", "XIC(Reset_PB)OTU(Horn);"],
                     ["Rød lampe", "XIC(Overloeb)OTE(Lamp_Fault);"],
                     ["Spærring: pumpen må kun køre uden alarm", "XIO(Overloeb)OTE(Pump_P1);"]] },
    hints: ["Kig på den sidste rung i programmet Alarm. Hvad gør en OTE, når rungen er sand?", "OTE skriver i hvert scan. Når der ikke er alarm, skriver den 1 til pumpen, og fordi Alarm kører efter Sekvens, vinder den."],
    forklaring: "Spærringen var lavet med OTE. Den sætter pumpen til 1, når der ikke er alarm, og overskriver sekvensen. En spærring i et andet program må kun kunne slukke, fx med XIC(Overloeb)OTU(Pump_P1)." });

  OPGAVER.sort((a, b) => a.niveau - b.niveau || a.id.localeCompare(b.id, "da", { numeric: true }));
  // Opgavens nummer, som brugeren ser det: niveauets visningsnummer og pladsen i niveauet (id'et bruges i links og gemt fremskridt)
  const visNr = o => { const niv = NIVEAUER.find(n => n.n === o.niveau); return `${niv ? niv.vis : o.niveau}.${OPGAVER.filter(x => x.niveau === o.niveau).indexOf(o) + 1}`; };

  function koerTest(opgave, program) {
    const A = ANLAEG[opgave.anlaeg || "motor"], IO = A.io;
    const c = new PLC.Controller(IO);
    for (const [k, v] of Object.entries(A.hvile)) c.saetInd(k, v);
    const res = c.indlaes(program);
    const ud = { ok: false, fejl: res.fejl, advarsler: res.advarsler, trin: [] };
    if (res.fejl.length) return ud;
    if (opgave.krævInstr) {
      const brugt = new Set();
      for (const r of program.rutiner) if (PLC.sprog[r.sprog]) PLC.sprog[r.sprog].ops(r.kilde).forEach(op => brugt.add(op));
      const mangler = opgave.krævInstr.filter(i => !brugt.has(i));
      if (mangler.length) { ud.trin.push({ t: "Programmet bruger " + opgave.krævInstr.join(" og "), ok: false, besked: "Mangler " + mangler.join(" og ") }); return ud; }
    }
    const nc = n => !!(IO.find(s => s.navn === n) || {}).nc;
    for (const trin of opgave.test) {
      if (trin.saet) for (const [k, v] of Object.entries(trin.saet)) c.saetInd(k, v);
      if (trin.puls) {
        c.saetInd(trin.puls, nc(trin.puls) ? 0 : 1); c.koerTid(200);
        c.saetInd(trin.puls, nc(trin.puls) ? 1 : 0);
      }
      c.koerTid(trin.vent != null ? trin.vent : 200);
      let ok = true, besked = "";
      if (trin.forvent) {
        // Analoge værdier (REAL) må afvige lidt
        const lig = (a, b) => Math.abs(a - b) < 0.05;
        const tal = v => Number.isInteger(v) ? v : String(Math.round(v * 100) / 100).replace(".", ",");
        const forkert = Object.entries(trin.forvent).filter(([k, v]) => !lig(c.laesBit(k), v));
        if (forkert.length) { ok = false; besked = forkert.map(([k, v]) => `${k} skulle være ${tal(v)}, men var ${tal(c.laesBit(k))}`).join(". "); }
      }
      if (ok && trin.fn) { const r = trin.fn(c); if (r !== true) { ok = false; besked = typeof r === "string" ? r : "Fejl"; } }
      ud.trin.push({ t: trin.t, ok, besked });
      if (!ok) return ud;
    }
    ud.ok = true;
    return ud;
  }

  PLC.niveauer = { NIVEAUER, OPGAVER, visNr, MOTOR_IO, TANK_IO, KASSE_IO, ANLAEG, HVILE, koerTest };
})(typeof window !== "undefined" ? window : globalThis);
