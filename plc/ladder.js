/* Maskinenoter PLC-simulator: Ladder (LD) i Studio 5000-stil.
   Datamodel: en rutine er { rungs: [{ kommentar, el: [...] }] }, hvor el er en serie af elementer:
     instruktion:  { op: "XIC", a: ["Start_PB"] }
     gren (BST):   { op: "BR", ben: [[...], [...]] }
   Rungs kan skrives og læses som Logix "neutral text", fx  [XIC(Start_PB),XIC(Motor_K1)]XIC(Stop_PB)OTE(Motor_K1);
   Rungnumre tælles fra 0 som i Studio 5000. */
(function (root) {
  "use strict";
  const PLC = root.PLC;

  // type "ind" = betingelse (input), "ud" = udgangsinstruktion. boks = tegnes som kasse.
  const INSTR = {
    XIC: { navn: "Examine If Closed", dansk: "Sand når bitten er 1", type: "ind", args: [{ n: "Tag", t: "BOOL" }] },
    XIO: { navn: "Examine If Open", dansk: "Sand når bitten er 0", type: "ind", args: [{ n: "Tag", t: "BOOL" }] },
    ONS: { navn: "One Shot", dansk: "Sand i ét scan, når rungen går fra falsk til sand. Storage-bitten husker sidste scan", type: "ind", args: [{ n: "Storage bit", t: "BOOL", skriv: true }] },
    OTE: { navn: "Output Energize", dansk: "Bitten følger rungen: 1 når rungen er sand, 0 når den er falsk", type: "ud", args: [{ n: "Tag", t: "BOOL", skriv: true }] },
    OTL: { navn: "Output Latch", dansk: "Sætter bitten til 1, når rungen er sand. Den bliver 1, til en OTU nulstiller den", type: "ud", args: [{ n: "Tag", t: "BOOL", skriv: true }] },
    OTU: { navn: "Output Unlatch", dansk: "Nulstiller bitten til 0, når rungen er sand", type: "ud", args: [{ n: "Tag", t: "BOOL", skriv: true }] },
    TON: { navn: "Timer On Delay", dansk: "Tæller tid, mens rungen er sand. DN bliver 1, når ACC når PRE. Nulstilles når rungen er falsk", type: "ud", boks: true,
           args: [{ n: "Timer", t: "TIMER" }, { n: "Preset", t: "tal" }, { n: "Accum", t: "tal" }], bits: ["EN", "DN"] },
    TOF: { navn: "Timer Off Delay", dansk: "DN er 1, mens rungen er sand, og bliver ved i PRE ms efter rungen er gået falsk", type: "ud", boks: true,
           args: [{ n: "Timer", t: "TIMER" }, { n: "Preset", t: "tal" }, { n: "Accum", t: "tal" }], bits: ["EN", "DN"] },
    RTO: { navn: "Retentive Timer On", dansk: "Som TON, men husker ACC når rungen går falsk. Nulstilles kun med RES", type: "ud", boks: true,
           args: [{ n: "Timer", t: "TIMER" }, { n: "Preset", t: "tal" }, { n: "Accum", t: "tal" }], bits: ["EN", "DN"] },
    CTU: { navn: "Count Up", dansk: "Lægger 1 til ACC, hver gang rungen går fra falsk til sand. DN er 1 når ACC ≥ PRE", type: "ud", boks: true,
           args: [{ n: "Counter", t: "COUNTER" }, { n: "Preset", t: "tal" }, { n: "Accum", t: "tal" }], bits: ["CU", "DN"] },
    CTD: { navn: "Count Down", dansk: "Trækker 1 fra ACC, hver gang rungen går fra falsk til sand. DN er 1 når ACC ≥ PRE", type: "ud", boks: true,
           args: [{ n: "Counter", t: "COUNTER" }, { n: "Preset", t: "tal" }, { n: "Accum", t: "tal" }], bits: ["CD", "DN"] },
    RES: { navn: "Reset", dansk: "Nulstiller en timer eller tæller (ACC og statusbits), når rungen er sand", type: "ud", args: [{ n: "Struktur", t: "TIMER|COUNTER" }] },
  };

  const erUd = el => el.op === "BR" ? el.ben.length > 0 && el.ben.every(b => b.length > 0 && b.every(erUd)) : !!(INSTR[el.op] && INSTR[el.op].type === "ud");
  // En serie "slutter med en udgang", hvis sidste element er en udgang, eller en gren hvor alle ben gør det
  function slutterMedUd(serie) {
    const s = serie[serie.length - 1];
    if (!s) return false;
    if (s.op === "BR") return s.ben.length > 0 && s.ben.every(slutterMedUd);
    return INSTR[s.op] && INSTR[s.op].type === "ud";
  }

  /* ---------------- Neutral text ---------------- */
  function tilTekst(serie) {
    return serie.map(el => el.op === "BR" ? "[" + el.ben.map(tilTekst).join(",") + "]"
      : el.op + "(" + el.a.map(x => (x === "" || x == null) ? "?" : x).join(",") + ")").join("");
  }
  function rungTekst(rung) { return tilTekst(rung.el) + ";"; }

  function fraTekst(str) {
    let i = 0;
    const s = String(str || "");
    const fejl = m => { throw new Error(m + " (ved tegn " + (i + 1) + ")"); };
    const mel = () => { while (i < s.length && /\s/.test(s[i])) i++; };
    function serie(stop) {
      const ud = [];
      for (;;) {
        mel();
        if (i >= s.length || stop.includes(s[i]) || s[i] === ";") return ud;
        if (s[i] === "[") {
          i++;
          const ben = [serie([",", "]"])];
          mel();
          while (s[i] === ",") { i++; ben.push(serie([",", "]"])); mel(); }
          if (s[i] !== "]") fejl("Mangler ] for at lukke grenen");
          i++;
          ud.push({ op: "BR", ben });
          continue;
        }
        const m = /^[A-Za-z]+/.exec(s.slice(i));
        if (!m) fejl(`Uventet tegn "${s[i]}"`);
        const op = m[0].toUpperCase();
        i += m[0].length;
        if (!INSTR[op]) fejl(`Ukendt instruktion ${m[0]}`);
        mel();
        if (s[i] !== "(") fejl(`Mangler ( efter ${op}`);
        const slut = s.indexOf(")", i);
        if (slut < 0) fejl(`Mangler ) efter ${op}`);
        const a = s.slice(i + 1, slut).split(",").map(x => x.trim()).map(x => x === "?" ? "" : x);
        i = slut + 1;
        const n = INSTR[op].args.length;
        if (a.length > n) fejl(`${op} skal have ${n} operand${n > 1 ? "er" : ""}`);
        while (a.length < n) a.push(INSTR[op].args[a.length].t === "tal" ? "0" : "");
        ud.push({ op, a });
      }
    }
    const el = serie([]);
    mel();
    if (s[i] === ";") { i++; mel(); }
    if (i < s.length) fejl(s[i] === "]" ? "Der er en ] for meget" : s[i] === "," ? "Komma uden for en gren" : `Uventet tegn "${s[i]}"`);
    return el;
  }

  /* ---------------- Verificering og kompilering ---------------- */
  function kompiler(kilde, ctx) {
    const fejl = [], advarsler = [], tags = ctx.tags;
    const rungs = (kilde && kilde.rungs) || [];
    const fns = [];

    function instr(el, rung) {
      const d = INSTR[el.op];
      const noop = (c, ind) => ind;
      if (!d) { fejl.push({ rung, tekst: `Ukendt instruktion ${el.op}` }); return noop; }
      const refs = [];
      let ok = true;
      d.args.forEach((arg, k) => {
        const v = (el.a[k] == null ? "" : String(el.a[k])).trim();
        if (arg.t === "tal") {
          if (!/^-?\d+$/.test(v)) { fejl.push({ rung, tekst: `${el.op}: ${arg.n} skal være et helt tal` }); ok = false; }
          else if (k === 1 && +v < 0) { fejl.push({ rung, tekst: `${el.op}: ${arg.n} må ikke være negativ` }); ok = false; }
          refs.push(+v);
          return;
        }
        if (!v) { fejl.push({ rung, tekst: `${el.op} mangler et tag (${arg.n})` }); ok = false; refs.push(null); return; }
        const r = tags.ref(v);
        if (r.fejl) { fejl.push({ rung, tekst: `${el.op}: ${r.fejl}` }); ok = false; refs.push(null); return; }
        if (arg.t === "BOOL" && r.type !== "BOOL") {
          fejl.push({ rung, tekst: `${el.op}(${v}): skal pege på en BOOL, men ${v} er ${r.type}${r.type === "TIMER" || r.type === "COUNTER" ? ". Brug fx " + r.tag.navn + ".DN" : ""}` }); ok = false;
        } else if (arg.t !== "BOOL" && (r.medlem || !arg.t.split("|").includes(r.type))) {
          fejl.push({ rung, tekst: `${el.op}: ${arg.n} skal være et tag af typen ${arg.t.replace("|", " eller ")}, men ${v} er ${r.type}` }); ok = false;
        } else if (arg.skriv && r.tag.retning === "ind" && !r.medlem) {
          fejl.push({ rung, tekst: `${el.op}(${v}): ${r.tag.navn} er en indgang (${r.tag.adresse}). Programmet kan ikke skrive til en indgang` }); ok = false;
        }
        refs.push(r);
      });
      if (!ok) return noop;
      const r = refs[0];
      if (el.op === "OTE") {
        const k = r.tag.navn + (r.medlem ? "." + r.medlem : "");
        if (!ctx.skrevet.has(k)) ctx.skrevet.set(k, []);
        ctx.skrevet.get(k).push({ rung });
      }
      const L = () => tags.laes(r), S = v => tags.skriv(r, v);
      switch (el.op) {
        case "XIC": return (c, ind) => ind && L() === 1;
        case "XIO": return (c, ind) => ind && L() !== 1;
        case "OTE": return (c, ind) => { S(ind ? 1 : 0); return ind; };
        case "OTL": return (c, ind) => { if (ind) S(1); return ind; };
        case "OTU": return (c, ind) => { if (ind) S(0); return ind; };
        case "ONS": return (c, ind) => {
          if (!ind) { S(0); return false; }
          if (L() === 1) return false;
          S(1); return true;
        };
      }
      const t = () => r.tag.v;
      const pre = refs[1];
      // Preset fra instruktionen lægges i tagget, når programmet indlæses (som ved download i Studio 5000)
      if (d.boks) t().PRE = pre;
      switch (el.op) {
        case "TON": return (c, ind) => {
          const v = t();
          if (ind) {
            v.EN = 1;
            if (!v.DN) { v.ACC += c.dt; if (v.ACC >= v.PRE) { v.ACC = v.PRE; v.DN = 1; } }
            v.TT = v.DN ? 0 : 1;
          } else { v.EN = 0; v.TT = 0; v.DN = 0; v.ACC = 0; }
          return ind;
        };
        case "TOF": return (c, ind) => {
          const v = t();
          if (ind) { v.EN = 1; v.TT = 0; v.DN = 1; v.ACC = 0; }
          else {
            v.EN = 0;
            if (v.DN) { v.ACC += c.dt; v.TT = 1; if (v.ACC >= v.PRE) { v.ACC = v.PRE; v.DN = 0; v.TT = 0; } }
            else v.TT = 0;
          }
          return ind;
        };
        case "RTO": return (c, ind) => {
          const v = t();
          if (ind) {
            v.EN = 1;
            if (v.ACC < v.PRE) v.ACC = Math.min(v.PRE, v.ACC + c.dt);
            if (v.ACC >= v.PRE) v.DN = 1;
            v.TT = v.DN ? 0 : 1;
          } else { v.EN = 0; v.TT = 0; if (v.ACC >= v.PRE) v.DN = 1; }
          return ind;
        };
        case "CTU": return (c, ind) => {
          const v = t();
          if (ind && !v.CU) { if (v.ACC >= 2147483647) { v.ACC = -2147483648; v.OV = 1; } else v.ACC++; }
          v.CU = ind ? 1 : 0;
          v.DN = v.ACC >= v.PRE ? 1 : 0;
          return ind;
        };
        case "CTD": return (c, ind) => {
          const v = t();
          if (ind && !v.CD) { if (v.ACC <= -2147483648) { v.ACC = 2147483647; v.UN = 1; } else v.ACC--; }
          v.CD = ind ? 1 : 0;
          v.DN = v.ACC >= v.PRE ? 1 : 0;
          return ind;
        };
        case "RES": return (c, ind) => {
          if (ind) { const v = t(); for (const k of Object.keys(v)) if (k !== "PRE") v[k] = 0; }
          return ind;
        };
      }
      return noop;
    }
    function serie(liste, rung) {
      const f = liste.map(el => el.op === "BR" ? gren(el, rung) : instr(el, rung));
      return (c, ind) => { for (const g of f) ind = g(c, ind); return ind; };
    }
    function gren(el, rung) {
      if (el.ben.length < 2) advarsler.push({ rung, tekst: "En gren med kun ét ben gør ingenting. Tilføj et ben mere eller fjern grenen" });
      const ben = el.ben.map(b => serie(b, rung));
      // Alle ben udføres (også udgangene i dem), og grenen er sand, hvis bare ét ben er sandt
      return (c, ind) => { let ud = false; for (const b of ben) ud = b(c, ind) || ud; return ud; };
    }

    rungs.forEach((rung, n) => {
      if (!rung.el || !rung.el.length) { advarsler.push({ rung: n, tekst: "Tom rung. Den gør ingenting" }); return; }
      if (!slutterMedUd(rung.el)) fejl.push({ rung: n, tekst: "Rungen skal slutte med en udgangsinstruktion (fx OTE, OTL, OTU, TON eller CTU)" });
      fns.push(serie(rung.el, n));
    });
    return { fejl, advarsler, koer: c => { for (const f of fns) f(c, true); } };
  }

  // Alle instruktioner i en rutine (bruges af testcases til krav som "skal bruge ONS")
  function alleInstr(kilde) {
    const ud = [];
    const gaa = s => s.forEach(el => el.op === "BR" ? el.ben.forEach(gaa) : ud.push(el));
    ((kilde && kilde.rungs) || []).forEach(r => gaa(r.el || []));
    return ud;
  }

  // Find tags, som rutinen bruger, men som ikke findes endnu, og gæt typen ud fra instruktionen.
  // findes(navn) -> true hvis tagget (eller basis-tagget i "T1.DN") allerede findes.
  function nyeTags(kilde, findes) {
    const ud = new Map();
    const medlem = new Map();
    for (const el of alleInstr(kilde)) {
      const d = INSTR[el.op];
      if (!d) continue;
      d.args.forEach((arg, k) => {
        const v = String(el.a[k] || "").trim();
        if (!v || arg.t === "tal") return;
        if (arg.t === "BOOL" && v.includes(".")) {   // fx T1.DN: basis-tagget skal være en TIMER eller COUNTER
          const [b, m] = [v.slice(0, v.lastIndexOf(".")), v.slice(v.lastIndexOf(".") + 1).toUpperCase()];
          if (PLC.gyldigtNavn(b)) medlem.set(b.toLowerCase(), { navn: b, type: ["CU", "CD", "OV", "UN"].includes(m) ? "COUNTER" : m === "TT" || m === "EN" ? "TIMER" : null });
          return;
        }
        if (!PLC.gyldigtNavn(v) || findes(v)) return;
        const type = arg.t === "TIMER|COUNTER" ? null : arg.t;
        const før = ud.get(v.toLowerCase());
        if (!før || (!før.type && type)) ud.set(v.toLowerCase(), { navn: v, type });
      });
    }
    for (const [k, m] of medlem) if (!findes(m.navn)) {
      const før = ud.get(k);
      if (!før) ud.set(k, { navn: m.navn, type: m.type });
      else if (!før.type) før.type = m.type;
    }
    return [...ud.values()].map(t => ({ navn: t.navn, type: t.type || "TIMER" }));
  }

  function mapRefs(kilde, fn) {
    for (const el of alleInstr(kilde)) {
      const d = INSTR[el.op];
      el.a = el.a.map((a, k) => (d && d.args[k] && d.args[k].t === "tal") || !a ? a : fn(String(a)));
    }
  }
  const ops = kilde => alleInstr(kilde).map(i => i.op);
  const tom = () => ({ rungs: [{ kommentar: "", el: [] }] });
  PLC.sprog.ladder = { kompiler, nyeTags, mapRefs, ops, tom, navn: "Ladder" };
  PLC.ladder = { INSTR, erUd, slutterMedUd, tilTekst, rungTekst, fraTekst, alleInstr, nyeTags };
})(typeof window !== "undefined" ? window : globalThis);
