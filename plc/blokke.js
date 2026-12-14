/* Maskinenoter PLC-simulator: funktionsblokke som i Studio 5000 (FBD og Structured Text).
   Hver blok har en instans-tag af sin egen type (fx TONR_01 af typen FBD_TIMER). Indgangene skrives i
   instansen, blokken udføres, og udgangene ligger klar som medlemmer, fx TONR_01.DN eller BAND_01.Out. */
(function (root) {
  "use strict";
  const PLC = root.PLC;
  const B = "BOOL", D = "DINT";

  // ind: BOOL-indgange (forbindes med ledninger), par: tal-parametre, ud: udgange (vises på højre side)
  const BLOKKE = {
    BAND: { navn: "Boolean AND", dansk: "Out er 1, når alle forbundne indgange er 1", type: "FBD_BOOLEAN_AND", ind: ["In1", "In2", "In3", "In4"], par: [], ud: ["Out"], tom: 1,
            koer: v => { v.Out = v.In1 && v.In2 && v.In3 && v.In4 ? 1 : 0; } },
    BOR:  { navn: "Boolean OR", dansk: "Out er 1, når mindst én indgang er 1", type: "FBD_BOOLEAN_OR", ind: ["In1", "In2", "In3", "In4"], par: [], ud: ["Out"], tom: 0,
            koer: v => { v.Out = v.In1 || v.In2 || v.In3 || v.In4 ? 1 : 0; } },
    BXOR: { navn: "Boolean XOR", dansk: "Out er 1, når præcis én af de to indgange er 1", type: "FBD_BOOLEAN_XOR", ind: ["In1", "In2"], par: [], ud: ["Out"], tom: 0,
            koer: v => { v.Out = (v.In1 ? 1 : 0) ^ (v.In2 ? 1 : 0); } },
    BNOT: { navn: "Boolean NOT", dansk: "Out er det modsatte af In", type: "FBD_BOOLEAN_NOT", ind: ["In"], par: [], ud: ["Out"], tom: 0,
            koer: v => { v.Out = v.In ? 0 : 1; } },
    OSRI: { navn: "One Shot Rising", dansk: "OutputBit er 1 i ét scan, når InputBit går fra 0 til 1", type: "FBD_ONESHOT", ind: ["InputBit"], par: [], ud: ["OutputBit"], tom: 0,
            koer: v => { v.OutputBit = v.InputBit && !v.Storage ? 1 : 0; v.Storage = v.InputBit ? 1 : 0; } },
    OSFI: { navn: "One Shot Falling", dansk: "OutputBit er 1 i ét scan, når InputBit går fra 1 til 0", type: "FBD_ONESHOT", ind: ["InputBit"], par: [], ud: ["OutputBit"], tom: 0,
            koer: v => { v.OutputBit = !v.InputBit && v.Storage ? 1 : 0; v.Storage = v.InputBit ? 1 : 0; } },
    SETD: { navn: "Set Dominant", dansk: "Set sætter Out til 1, Reset nulstiller. Er begge 1, vinder Set", type: "DOMINANT_SET", ind: ["Set", "Reset"], par: [], ud: ["Out"], tom: 0,
            koer: v => { if (v.Set) v.Out = 1; else if (v.Reset) v.Out = 0; } },
    RESD: { navn: "Reset Dominant", dansk: "Set sætter Out til 1, Reset nulstiller. Er begge 1, vinder Reset", type: "DOMINANT_RESET", ind: ["Set", "Reset"], par: [], ud: ["Out"], tom: 0,
            koer: v => { if (v.Reset) v.Out = 0; else if (v.Set) v.Out = 1; } },
    TONR: { navn: "Timer On Delay with Reset", dansk: "Tæller tid, mens TimerEnable er 1. DN bliver 1, når ACC når PRE", type: "FBD_TIMER", ind: ["TimerEnable", "Reset"], par: ["PRE"], ud: ["EN", "TT", "DN", "ACC"], tom: 0,
            koer: (v, dt) => {
              if (v.Reset) { v.ACC = 0; v.EN = v.TT = v.DN = 0; return; }
              if (v.TimerEnable) { v.EN = 1; if (!v.DN) { v.ACC += dt; if (v.ACC >= v.PRE) { v.ACC = v.PRE; v.DN = 1; } } v.TT = v.DN ? 0 : 1; }
              else { v.EN = v.TT = v.DN = 0; v.ACC = 0; }
            } },
    TOFR: { navn: "Timer Off Delay with Reset", dansk: "DN er 1, mens TimerEnable er 1, og PRE ms efter den er gået til 0", type: "FBD_TIMER", ind: ["TimerEnable", "Reset"], par: ["PRE"], ud: ["EN", "TT", "DN", "ACC"], tom: 0,
            koer: (v, dt) => {
              if (v.Reset) { v.ACC = 0; v.EN = v.TT = v.DN = 0; return; }
              if (v.TimerEnable) { v.EN = 1; v.TT = 0; v.DN = 1; v.ACC = 0; }
              else { v.EN = 0; if (v.DN) { v.ACC += dt; v.TT = 1; if (v.ACC >= v.PRE) { v.ACC = v.PRE; v.DN = 0; v.TT = 0; } } else v.TT = 0; }
            } },
    RTOR: { navn: "Retentive Timer On with Reset", dansk: "Som TONR, men husker ACC, når TimerEnable går til 0. Nulstilles med Reset", type: "FBD_TIMER", ind: ["TimerEnable", "Reset"], par: ["PRE"], ud: ["EN", "TT", "DN", "ACC"], tom: 0,
            koer: (v, dt) => {
              if (v.Reset) { v.ACC = 0; v.EN = v.TT = v.DN = 0; return; }
              if (v.TimerEnable) { v.EN = 1; if (v.ACC < v.PRE) v.ACC = Math.min(v.PRE, v.ACC + dt); if (v.ACC >= v.PRE) v.DN = 1; v.TT = v.DN ? 0 : 1; }
              else { v.EN = 0; v.TT = 0; }
            } },
    CTUD: { navn: "Count Up/Down", dansk: "Tæller op på flanken af CUEnable og ned på flanken af CDEnable. DN er 1, når ACC ≥ PRE", type: "FBD_COUNTER", ind: ["CUEnable", "CDEnable", "Reset"], par: ["PRE"], ud: ["DN", "ACC"], tom: 0,
            koer: v => {
              if (v.Reset) { v.ACC = 0; v.CU = v.CD = v.DN = v.OV = v.UN = 0; return; }
              if (v.CUEnable && !v.CU) v.ACC++;
              if (v.CDEnable && !v.CD) v.ACC--;
              v.CU = v.CUEnable ? 1 : 0; v.CD = v.CDEnable ? 1 : 0;
              v.DN = v.ACC >= v.PRE ? 1 : 0;
            } },
  };

  // Datatyperne (medlemmer kan læses/skrives som T.DN osv.). Storage er skjult hukommelse i one-shot.
  const TYPER = {};
  for (const [op, d] of Object.entries(BLOKKE)) {
    const m = TYPER[d.type] = TYPER[d.type] || {};
    for (const p of d.ind) m[p] = B;
    for (const p of d.par) m[p] = D;
    for (const p of d.ud) m[p] = p === "ACC" ? D : B;
  }
  TYPER.FBD_ONESHOT.Storage = B;
  TYPER.FBD_COUNTER.CU = B; TYPER.FBD_COUNTER.CD = B; TYPER.FBD_COUNTER.OV = B; TYPER.FBD_COUNTER.UN = B;
  for (const [t, m] of Object.entries(TYPER)) { PLC.MEDLEMMER[t] = m; if (!PLC.TYPER.includes(t)) PLC.TYPER.push(t); }
  // Udgange pr. type (til lister og autoudfyld)
  const UDGANGE = {};
  for (const d of Object.values(BLOKKE)) UDGANGE[d.type] = d.ud.slice();

  PLC.BLOKKE = BLOKKE;
  PLC.BLOK_UD = UDGANGE;
})(typeof window !== "undefined" ? window : globalThis);
