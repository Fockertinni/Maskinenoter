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
  const ANLAEG = {
    motor: { io: MOTOR_IO, hvile: { Stop_PB: 1, Motor_OL: 1 }, navn: "Motoranlæg", under: "transportbånd med M1" },
    tank:  { io: TANK_IO, hvile: { Stop_PB: 1, Level_HH: 1, Level_LT: 20, Temp_TT: 20 }, navn: "Tankanlæg", under: "niveau og temperatur med analoge signaler" },
  };

  /* ---------- Niveauer ---------- */
  const NIVEAUER = [
    { n: 1, navn: "Ladder basis", kort: "Kontakter, spoler, AND, OR og selvhold", klar: true,
      intro: "Her lærer du de første ladder-instruktioner: XIC, XIO og OTE. Du bygger AND og OR med serie og grene, og til sidst den klassiske start/stop med selvhold og gensidig spærring." },
    { n: 2, navn: "Ladder videre", kort: "Latch, one-shot, timere og tællere", klar: true,
      intro: "Nu kommer hukommelsen ind: OTL og OTU, flanker med ONS, timerne TON, TOF og RTO og tællerne CTU med RES. Det er de byggeklodser, næsten alle eksamensopgaver bruger." },
    { n: 3, navn: "Function Block (FBD)", kort: "Samme logik i funktionsblokke", klar: true,
      intro: "De samme opgaver som i ladder, men nu i funktionsblokke. Blokkene udføres i dataflow-rækkefølge, og ledningerne viser, hvor signalet går hen. IREF er et tag, der læses ind, og OREF er et tag, der skrives ud." },
    { n: 4, navn: "Structured Text (ST)", kort: "IF, CASE, variabler og analoge værdier", klar: true,
      intro: "Nu skriver du programmet som tekst. Et nyt anlæg venter: en tank med pumpe, afløb, varmelegeme og analoge signaler for niveau og temperatur. Husk: i ST beholder et tag sin værdi, indtil du giver det en ny. Det er ikke som OTE, der skrives i hvert scan." },
    { n: 5, navn: "Sequential Function Chart (SFC)", kort: "Trin, transitioner og actions i ST", klar: true,
      intro: "En sekvens tegnet som trin og transitioner. Kun de aktive trin kører deres actions, og en transition flytter sekvensen videre, når betingelsen er sand. Actions og betingelser skrives i ST, ligesom i Studio 5000. En N-action slukker sine BOOL-udgange igen, når trinnet forlades." },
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
  
    /* ================= NIVEAU 4: Structured Text på tankanlægget ================= */
    { id: "4-1", niveau: 4, sprog: "st", anlaeg: "tank", titel: "Dine første linjer ST",
      historie: "Velkommen til tankanlægget. Den grønne lampe H1 skal lyse, når nøglekontakten S5 står på Auto, og den gule H3 skal lyse, når den IKKE gør.",
      krav: ["Lamp_Run er 1, når Auto_SW er 1", "Lamp_Info er 1, når Auto_SW er 0"],
      io: ["Auto_SW", "Lamp_Run", "Lamp_Info"],
      hints: ["En linje i ST hedder en tildeling: Tag := udtryk; Husk semikolon til sidst.",
              "Lamp_Run := Auto_SW; giver lampen samme værdi som kontakten. Til den gule bruger du NOT."],
      loesning: "Lamp_Run := Auto_SW;\nLamp_Info := NOT Auto_SW;",
      forklaring: "Hver linje udføres i hvert scan, oppefra og ned. Lamp_Run får kontaktens værdi, og NOT vender den om til Lamp_Info. Det svarer til en rung med XIC og en med XIO.",
      test: [
        { t: "Auto fra: H3 lyser, H1 er slukket", saet: { Auto_SW: 0 }, forvent: { Lamp_Run: 0, Lamp_Info: 1 } },
        { t: "Auto til: H1 lyser, H3 er slukket", saet: { Auto_SW: 1 }, forvent: { Lamp_Run: 1, Lamp_Info: 0 } },
        { t: "Auto fra igen", saet: { Auto_SW: 0 }, forvent: { Lamp_Run: 0, Lamp_Info: 1 } },
      ] },
    { id: "4-2", niveau: 4, sprog: "st", anlaeg: "tank", titel: "Start/stop af pumpen med selvhold",
      historie: "Fødepumpen P1 skal startes med et kort tryk på S1 Start og stoppes med S0 Stop (NC). Den grønne lampe H1 viser, at pumpen kører. Skriv selvholdet som én linje med AND og OR.",
      krav: ["Et kort tryk på Start_PB starter Pump_P1, og den bliver ved med at køre", "Stop_PB (NC, 0 når trykket) stopper pumpen", "Lamp_Run følger Pump_P1"],
      io: ["Stop_PB", "Start_PB", "Pump_P1", "Lamp_Run"],
      hints: ["Den samme logik som rungen [XIC(Start_PB),XIC(Pump_P1)]XIC(Stop_PB)OTE(Pump_P1);",
              "Parenteser bestemmer rækkefølgen: AND binder stærkere end OR. Pump_P1 := (Start_PB OR Pump_P1) AND Stop_PB;"],
      loesning: "// Selvhold: Start ELLER pumpen kører allerede, OG stop er ikke trykket\nPump_P1 := (Start_PB OR Pump_P1) AND Stop_PB;\nLamp_Run := Pump_P1;",
      forklaring: "Uden parentesen ville AND blive regnet først, og så ville Start kunne starte pumpen, selvom Stop holdes inde. I ST er det parenteserne, der gør det samme som en gren i ladder.",
      test: [
        { t: "Pumpen står stille fra start", vent: 100, forvent: { Pump_P1: 0, Lamp_Run: 0 } },
        { t: "Kort tryk på S1: pumpen starter og bliver ved", puls: "Start_PB", vent: 300, forvent: { Pump_P1: 1, Lamp_Run: 1 } },
        { t: "Tryk på S0: pumpen stopper", puls: "Stop_PB", vent: 200, forvent: { Pump_P1: 0, Lamp_Run: 0 } },
        { t: "Hold Stop inde og tryk Start: pumpen må ikke starte", saet: { Stop_PB: 0, Start_PB: 1 }, vent: 200, forvent: { Pump_P1: 0 } },
        { t: "Slip begge", saet: { Stop_PB: 1, Start_PB: 0 }, vent: 200, forvent: { Pump_P1: 0 } },
      ] },
    { id: "4-3", niveau: 4, sprog: "st", anlaeg: "tank", titel: "IF og ELSIF: niveauvisning",
      historie: "Lamperne skal vise niveauet fra niveautransmitteren LT1 (Level_LT, 0-100 %). Under 20 % lyser den gule H3 (lavt). Over 90 % lyser den røde H2 (højt). Ellers lyser den grønne H1. Der må kun lyse én lampe ad gangen.",
      krav: ["Level_LT < 20: kun Lamp_Info", "Level_LT > 90: kun Lamp_Fault", "Ellers: kun Lamp_Run"],
      io: ["Level_LT", "Lamp_Run", "Lamp_Fault", "Lamp_Info"],
      hints: ["IF Level_LT < 20.0 THEN ... ELSIF Level_LT > 90.0 THEN ... ELSE ... END_IF;",
              "Et tag beholder sin værdi i ST. Sæt derfor alle tre lamper i hver gren, ellers bliver en gammel lampe ved med at lyse."],
      loesning: "IF Level_LT < 20.0 THEN\n  Lamp_Info := 1;\n  Lamp_Run := 0;\n  Lamp_Fault := 0;\nELSIF Level_LT > 90.0 THEN\n  Lamp_Info := 0;\n  Lamp_Run := 0;\n  Lamp_Fault := 1;\nELSE\n  Lamp_Info := 0;\n  Lamp_Run := 1;\n  Lamp_Fault := 0;\nEND_IF;",
      forklaring: "Kun én gren i en IF udføres. Fordi tags beholder deres værdi, skal hver gren sætte alle lamper. Man kan også slukke alle tre før IF og så kun tænde den rigtige inde i IF.",
      test: [
        { t: "Niveau 10 %: kun H3", saet: { Level_LT: 10 }, forvent: { Lamp_Info: 1, Lamp_Run: 0, Lamp_Fault: 0 } },
        { t: "Niveau 50 %: kun H1", saet: { Level_LT: 50 }, forvent: { Lamp_Info: 0, Lamp_Run: 1, Lamp_Fault: 0 } },
        { t: "Niveau 95 %: kun H2", saet: { Level_LT: 95 }, forvent: { Lamp_Info: 0, Lamp_Run: 0, Lamp_Fault: 1 } },
        { t: "Niveau 19,5 %: kun H3", saet: { Level_LT: 19.5 }, forvent: { Lamp_Info: 1, Lamp_Run: 0, Lamp_Fault: 0 } },
        { t: "Niveau 90 % (grænsen): kun H1", saet: { Level_LT: 90 }, forvent: { Lamp_Info: 0, Lamp_Run: 1, Lamp_Fault: 0 } },
      ] },
    { id: "4-4", niveau: 4, sprog: "st", anlaeg: "tank", titel: "Hysterese: fyld tanken automatisk",
      historie: "Når S5 står på Auto, skal tanken holde sig selv fyldt. Pumpen P1 starter, når niveauet kommer under 30 %, og stopper først igen over 80 %. Mellem de to grænser bliver pumpen ved med det, den gjorde. Uden Auto står pumpen stille.",
      krav: ["Auto og Level_LT < 30: Pump_P1 starter", "Level_LT > 80: Pump_P1 stopper", "Mellem 30 og 80 ændres pumpen ikke (hysterese)", "Auto_SW = 0: pumpen står stille"],
      io: ["Auto_SW", "Level_LT", "Pump_P1"],
      hints: ["Det er netop, fordi et tag beholder sin værdi i ST, at hysterese er nem: du sætter kun pumpen ved grænserne.",
              "IF Level_LT < 30.0 THEN Pump_P1 := 1; ELSIF Level_LT > 80.0 THEN Pump_P1 := 0; END_IF; Tænk så på, hvordan Auto skal stoppe den."],
      loesning: "IF NOT Auto_SW THEN\n  Pump_P1 := 0;\nELSIF Level_LT < 30.0 THEN\n  Pump_P1 := 1;\nELSIF Level_LT > 80.0 THEN\n  Pump_P1 := 0;\nEND_IF;\n// Mellem 30 og 80 sker der ingenting, så pumpen beholder sin tilstand",
      forklaring: "Hysterese giver to grænser, så pumpen ikke klaprer til og fra, når niveauet ligger lige ved én grænse. Det er det samme princip som en termostat.",
      test: [
        { t: "Auto fra, niveau 20 %: pumpen står stille", saet: { Auto_SW: 0, Level_LT: 20 }, forvent: { Pump_P1: 0 } },
        { t: "Auto til, niveau 50 %: pumpen står stadig stille", saet: { Auto_SW: 1, Level_LT: 50 }, forvent: { Pump_P1: 0 } },
        { t: "Niveau falder til 25 %: pumpen starter", saet: { Level_LT: 25 }, forvent: { Pump_P1: 1 } },
        { t: "Niveau stiger til 60 %: pumpen kører videre", saet: { Level_LT: 60 }, forvent: { Pump_P1: 1 } },
        { t: "Niveau 85 %: pumpen stopper", saet: { Level_LT: 85 }, forvent: { Pump_P1: 0 } },
        { t: "Niveau falder til 50 %: pumpen bliver stoppet", saet: { Level_LT: 50 }, forvent: { Pump_P1: 0 } },
        { t: "Niveau 25 %, men Auto slås fra: pumpen står stille", saet: { Level_LT: 25, Auto_SW: 0 }, forvent: { Pump_P1: 0 } },
      ] },
    { id: "4-5", niveau: 4, sprog: "st", anlaeg: "tank", titel: "Timer i ST: advarsel før start",
      historie: "Før pumpen starter, skal hornet tude i 3 sekunder som advarsel. Et kort tryk på S1 Start starter advarslen. Efter 3 s stopper hornet, og pumpen P1 starter. S0 Stop stopper både advarsel og pumpe med det samme.",
      krav: ["Tryk på Start_PB: Horn er 1 i 3 s, pumpen står stille", "Efter 3 s: Horn 0 og Pump_P1 1", "Stop_PB stopper alt", "Brug en TONR (FBD_TIMER) kaldt fra ST"],
      io: ["Stop_PB", "Start_PB", "Horn", "Pump_P1"],
      krævInstr: ["TONR"],
      hints: ["I ST sætter du timerens indgange som medlemmer og kalder den bagefter: T_Advar.PRE := 3000; T_Advar.TimerEnable := ...; TONR(T_Advar);",
              "Brug et internt tag, fx Advarsel, der sættes af Start og nulstilles af Stop og når timeren er færdig. Hornet er Advarsel, og pumpen sættes, når T_Advar.DN bliver 1."],
      loesning: "IF Start_PB AND NOT Pump_P1 THEN\n  Advarsel := 1;\nEND_IF;\nIF NOT Stop_PB THEN\n  Advarsel := 0;\n  Pump_P1 := 0;\nEND_IF;\n\nT_Advar.PRE := 3000;\nT_Advar.TimerEnable := Advarsel;\nTONR(T_Advar);\n\nIF T_Advar.DN THEN\n  Pump_P1 := 1;\n  Advarsel := 0;\nEND_IF;\nHorn := Advarsel;",
      forklaring: "TONR er den samme timer som i FBD. I ST skriver du indgangene (TimerEnable, PRE), kalder blokken med TONR(...) og læser udgangene (DN, ACC) bagefter. Tagget T_Advar oprettes automatisk som FBD_TIMER.",
      test: [
        { t: "Kort tryk på S1: hornet tuder, pumpen venter", puls: "Start_PB", vent: 500, forvent: { Horn: 1, Pump_P1: 0 } },
        { t: "Efter 2 s: stadig horn", vent: 1500, forvent: { Horn: 1, Pump_P1: 0 } },
        { t: "Efter godt 3 s: hornet stopper, pumpen kører", vent: 1000, forvent: { Horn: 0, Pump_P1: 1 } },
        { t: "Tryk på S0: pumpen stopper", puls: "Stop_PB", vent: 200, forvent: { Horn: 0, Pump_P1: 0 } },
        { t: "Start igen og stop under advarslen", puls: "Start_PB", vent: 1000, forvent: { Horn: 1 } },
        { t: "Stop: hornet stopper, og pumpen starter ikke", puls: "Stop_PB", vent: 3500, forvent: { Horn: 0, Pump_P1: 0 } },
      ] },
    { id: "4-6", niveau: 4, sprog: "st", anlaeg: "tank", titel: "CASE: fyld, varm og tøm",
      historie: "Nu en hel batch med en tilstandsmaskine i et DINT-tag, Trin. Trin 0 Klar: et tryk på Start går til trin 10. Trin 10 Fyld: pumpen kører, til niveauet er over 80 %. Trin 20 Varm: varmelegemet E1 er tændt, til temperaturen er over 60 °C. Trin 30 Tøm: afløbsventilen V2 er åben, til niveauet er under 5 %. Så tilbage til 0. Stop går altid til trin 0. Den grønne lampe lyser, når batchen kører.",
      krav: ["Trin 0: alt slukket. Start_PB går til trin 10", "Trin 10: Pump_P1 til, indtil Level_LT > 80", "Trin 20: Heater_E1 til, indtil Temp_TT > 60", "Trin 30: Valve_V2 til, indtil Level_LT < 5, så trin 0", "Stop_PB går til trin 0 og slukker alt", "Lamp_Run lyser i trin 10, 20 og 30", "Brug CASE"],
      io: ["Stop_PB", "Start_PB", "Level_LT", "Temp_TT", "Pump_P1", "Heater_E1", "Valve_V2", "Lamp_Run"],
      krævInstr: ["CASE"],
      hints: ["Skriv udgangene direkte ud fra trinnet, efter CASE: Pump_P1 := Trin = 10; Så kan de aldrig hænge fast.",
              "CASE Trin OF 0: IF Start_PB THEN Trin := 10; END_IF; 10: IF Level_LT > 80.0 THEN Trin := 20; END_IF; ... END_CASE;"],
      loesning: "IF NOT Stop_PB THEN\n  Trin := 0;\nEND_IF;\n\nCASE Trin OF\n  0:  // Klar\n    IF Start_PB AND Stop_PB THEN Trin := 10; END_IF;\n  10: // Fyld\n    IF Level_LT > 80.0 THEN Trin := 20; END_IF;\n  20: // Varm\n    IF Temp_TT > 60.0 THEN Trin := 30; END_IF;\n  30: // Tøm\n    IF Level_LT < 5.0 THEN Trin := 0; END_IF;\nELSE\n  Trin := 0;\nEND_CASE;\n\n// Udgangene ud fra trinnet\nPump_P1 := Trin = 10;\nHeater_E1 := Trin = 20;\nValve_V2 := Trin = 30;\nLamp_Run := Trin <> 0;",
      forklaring: "Et trin-tag og CASE er den klassiske måde at lave en sekvens i ST på. Ved at skrive udgangene ud fra trinnet til sidst er der kun ét sted, hver udgang sættes. Det er præcis den idé, SFC bygger på i næste niveau.",
      test: [
        { t: "Klar: alt er slukket", saet: { Level_LT: 2, Temp_TT: 20 }, forvent: { Pump_P1: 0, Heater_E1: 0, Valve_V2: 0, Lamp_Run: 0 } },
        { t: "Tryk Start: pumpen fylder", puls: "Start_PB", forvent: { Pump_P1: 1, Heater_E1: 0, Valve_V2: 0, Lamp_Run: 1 } },
        { t: "Niveau 50 %: fylder stadig", saet: { Level_LT: 50 }, forvent: { Pump_P1: 1 } },
        { t: "Niveau 82 %: pumpen stopper, varmen tænder", saet: { Level_LT: 82 }, forvent: { Pump_P1: 0, Heater_E1: 1 } },
        { t: "Temperatur 62 °C: varmen slukker, afløbet åbner", saet: { Temp_TT: 62 }, forvent: { Heater_E1: 0, Valve_V2: 1, Lamp_Run: 1 } },
        { t: "Niveau 3 %: afløbet lukker, tilbage til Klar", saet: { Level_LT: 3 }, forvent: { Valve_V2: 0, Lamp_Run: 0, Pump_P1: 0 } },
        { t: "Ny batch, og Stop midt i fyldningen", puls: "Start_PB", forvent: { Pump_P1: 1 } },
        { t: "Stop: alt slukker", puls: "Stop_PB", forvent: { Pump_P1: 0, Heater_E1: 0, Valve_V2: 0, Lamp_Run: 0 } },
      ] },
    { id: "4-7", niveau: 4, sprog: "st", anlaeg: "tank", titel: "Analog udgang: P-regulering af niveauet",
      historie: "Reguleringsventilen FCV1 (Valve_FCV, 0-100 %) på tilløbet skal holde niveauet på 60 %. Brug en P-regulator: ventilen åbner Kp = 5 gange afvigelsen (60 minus niveauet). Udgangen må aldrig komme under 0 eller over 100 %. Uden Auto er ventilen lukket. Prøv bagefter i anlægget med forskelligt forbrug, og se at niveauet ikke helt når 60 %.",
      krav: ["Valve_FCV := 5 * (60 - Level_LT), når Auto_SW er 1", "Begrænset til 0-100 %", "Auto_SW = 0: Valve_FCV = 0"],
      io: ["Auto_SW", "Level_LT", "Valve_FCV"],
      hints: ["Regn med REAL: skriv 60.0 og 5.0, så bliver tagget oprettet som REAL.",
              "Beregn først Valve_FCV := 5.0 * (60.0 - Level_LT); og begræns den bagefter med to IF'er."],
      loesning: "IF Auto_SW THEN\n  Valve_FCV := 5.0 * (60.0 - Level_LT);\n  IF Valve_FCV > 100.0 THEN Valve_FCV := 100.0; END_IF;\n  IF Valve_FCV < 0.0 THEN Valve_FCV := 0.0; END_IF;\nELSE\n  Valve_FCV := 0.0;\nEND_IF;",
      forklaring: "En P-regulator giver et signal, der er proportionalt med afvigelsen. Når der er et forbrug, skal ventilen stå lidt åben, og det kræver en afvigelse. Derfor ender niveauet lidt under 60 %. Det kaldes den stationære afvigelse, og det er den, et I-led i en PI-regulator fjerner.",
      test: [
        { t: "Auto fra: ventilen er lukket", saet: { Auto_SW: 0, Level_LT: 30 }, forvent: { Valve_FCV: 0 } },
        { t: "Auto, niveau 50 %: ventilen 50 % åben", saet: { Auto_SW: 1, Level_LT: 50 }, forvent: { Valve_FCV: 50 } },
        { t: "Niveau 56 %: ventilen 20 % åben", saet: { Level_LT: 56 }, forvent: { Valve_FCV: 20 } },
        { t: "Niveau 20 %: begrænset til 100 %", saet: { Level_LT: 20 }, forvent: { Valve_FCV: 100 } },
        { t: "Niveau 70 %: begrænset til 0 %", saet: { Level_LT: 70 }, forvent: { Valve_FCV: 0 } },
        { t: "Niveau 59,5 %: ventilen 2,5 % åben", saet: { Level_LT: 59.5 }, forvent: { Valve_FCV: 2.5 } },
      ] },
    { id: "4-8", niveau: 4, sprog: "st", anlaeg: "tank", titel: "Temperaturalarm med forsinkelse og kvittering",
      historie: "Hvis temperaturen er over 80 °C i mere end 2 sekunder, skal der komme en alarm. Alarmen tænder den røde lampe H2 og hornet, og varmelegemet E1 må ikke være tændt. S3 Reset stopper hornet med det samme. Lampen og alarmen bliver, til der er trykket Reset OG temperaturen er under 80 °C igen. Ellers styres E1 af S1 Start (tænd) og S0 Stop (sluk).",
      krav: ["Temp_TT > 80 i over 2 s: Alarm (Lamp_Fault og Horn), og Heater_E1 slukkes", "Korte spidser under 2 s giver ingen alarm", "Reset_PB stopper Horn", "Lamp_Fault slukker først, når temperaturen er under 80 og der er trykket Reset", "Start_PB tænder Heater_E1, Stop_PB slukker den"],
      io: ["Stop_PB", "Start_PB", "Reset_PB", "Temp_TT", "Heater_E1", "Lamp_Fault", "Horn"],
      krævInstr: ["TONR"],
      hints: ["Lav forsinkelsen med en TONR, hvis TimerEnable er Temp_TT > 80.0. Når den er DN, sættes et tag Alarm og et tag Horn.",
              "Reset nulstiller Horn med det samme, men Alarm kun hvis Temp_TT <= 80.0. Til sidst: Lamp_Fault := Alarm; og IF Alarm THEN Heater_E1 := 0; END_IF;"],
      loesning: "// Varmelegemet\nIF Start_PB AND NOT Alarm THEN Heater_E1 := 1; END_IF;\nIF NOT Stop_PB THEN Heater_E1 := 0; END_IF;\n\n// Forsinket alarm\nT_Alarm.PRE := 2000;\nT_Alarm.TimerEnable := Temp_TT > 80.0;\nTONR(T_Alarm);\nIF T_Alarm.DN AND NOT Alarm THEN\n  Alarm := 1;\n  Horn := 1;\nEND_IF;\n\n// Kvittering\nIF Reset_PB THEN\n  Horn := 0;\n  IF Temp_TT <= 80.0 THEN Alarm := 0; END_IF;\nEND_IF;\n\nLamp_Fault := Alarm;\nIF Alarm THEN Heater_E1 := 0; END_IF;",
      forklaring: "Forsinkelsen filtrerer korte spidser fra, så alarmen ikke kommer for hver lille svingning. Alarmen er låst (latched), så operatøren skal se og kvittere den, og hornet kan stilles, selvom fejlen stadig er der. Det er sådan, de fleste alarmer på et skib virker.",
      test: [
        { t: "Tryk Start: varmen tænder", puls: "Start_PB", forvent: { Heater_E1: 1, Lamp_Fault: 0, Horn: 0 } },
        { t: "Kort spids til 85 °C i 1 s: ingen alarm", saet: { Temp_TT: 85 }, vent: 1000, forvent: { Lamp_Fault: 0, Horn: 0 } },
        { t: "Tilbage til 70 °C", saet: { Temp_TT: 70 }, vent: 300, forvent: { Lamp_Fault: 0, Heater_E1: 1 } },
        { t: "85 °C i 2,5 s: alarm, horn, og varmen slukker", saet: { Temp_TT: 85 }, vent: 2500, forvent: { Lamp_Fault: 1, Horn: 1, Heater_E1: 0 } },
        { t: "Reset mens det stadig er varmt: hornet stopper, alarmen bliver", puls: "Reset_PB", forvent: { Horn: 0, Lamp_Fault: 1 } },
        { t: "Start kan ikke tænde varmen under alarm", puls: "Start_PB", forvent: { Heater_E1: 0 } },
        { t: "Temperaturen falder til 60 °C: alarmen er der stadig", saet: { Temp_TT: 60 }, vent: 300, forvent: { Lamp_Fault: 1 } },
        { t: "Reset nu: alarmen forsvinder", puls: "Reset_PB", forvent: { Lamp_Fault: 0, Horn: 0 } },
        { t: "Start virker igen", puls: "Start_PB", forvent: { Heater_E1: 1 } },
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
      historie: "Den samme batch som CASE-opgaven i niveau 4, men nu som SFC: Klar → Start → Fyld (P1, til over 80 %) → Varm (E1, til over 60 °C) → Tøm (V2, til under 5 %) → Klar. Den grønne lampe H1 skal lyse i alle tre arbejdstrin.",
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
  OPGAVER.sort((a, b) => a.niveau - b.niveau);   // FBD-opgaverne lægges til til sidst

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

  PLC.niveauer = { NIVEAUER, OPGAVER, MOTOR_IO, TANK_IO, ANLAEG, HVILE, koerTest };
})(typeof window !== "undefined" ? window : globalThis);
