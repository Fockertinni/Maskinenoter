/* Maskinenoter PLC-simulator: den fælles PLC-motor.
   Én controller med tag-database, I/O-billede og scan-cyklus. Sprogene (ladder nu, senere FBD, ST og SFC)
   registrerer sig i PLC.sprog og kompileres til funktioner, der alle kører på de samme tags.
   Konventionerne følger Studio 5000 / Logix: tags i stedet for faste adresser, TIMER- og COUNTER-strukturer
   med .PRE/.ACC/.EN/.TT/.DN og .CU/.CD/.DN, og I/O som alias-tags på Local:x:I/O.Data.n. */
(function (root) {
  "use strict";

  // Datatyper. Strukturer (TIMER, COUNTER og funktionsblokkenes typer) har medlemmer, fx T1.DN.
  // Funktionsblokkene (FBD_TIMER osv.) lægges til af blokke.js, så FBD og ST kan dele dem.
  const TYPER = ["BOOL", "DINT", "REAL", "TIMER", "COUNTER"];
  const MEDLEMMER = {
    TIMER:   { PRE: "DINT", ACC: "DINT", EN: "BOOL", TT: "BOOL", DN: "BOOL" },
    COUNTER: { PRE: "DINT", ACC: "DINT", CU: "BOOL", CD: "BOOL", DN: "BOOL", OV: "BOOL", UN: "BOOL" },
  };
  function startVaerdi(type) {
    const m = MEDLEMMER[type];
    if (!m) return 0;
    const v = {};
    for (const k of Object.keys(m)) v[k] = 0;
    return v;
  }
  // Logix-regler for tagnavne: bogstav eller _ først, kun bogstaver/tal/_, højst 40 tegn, ikke __ eller _ til sidst
  function gyldigtNavn(n) {
    return typeof n === "string" && /^[A-Za-z_][A-Za-z0-9_]{0,39}$/.test(n) && !/__/.test(n) && !/_$/.test(n);
  }

  /* ---------------- Tags ---------------- */
  class Tags {
    constructor() { this.map = new Map(); this.adr = new Map(); }
    opret(navn, type, o = {}) {
      if (!TYPER.includes(type)) throw new Error("Ukendt datatype " + type);
      const t = { navn, type, v: startVaerdi(type), adresse: o.adresse || null, retning: o.retning || null,
                  beskrivelse: o.beskrivelse || "", fast: !!o.fast };
      this.map.set(navn.toLowerCase(), t);
      if (t.adresse) this.adr.set(t.adresse.toLowerCase(), t);
      return t;
    }
    // Nyt navn til et tag (I/O-tags beholder adressen, så anlægget stadig er koblet til)
    omdoeb(t, ny) {
      if (!t || !gyldigtNavn(ny)) return false;
      const findes = this.map.get(ny.toLowerCase());
      if (findes && findes !== t) return false;
      this.map.delete(t.navn.toLowerCase());
      t.navn = ny;
      this.map.set(ny.toLowerCase(), t);
      return true;
    }
    slet(navn) {
      const t = this.find(navn);
      if (!t || t.fast) return false;
      this.map.delete(t.navn.toLowerCase());
      return true;
    }
    find(navn) {
      if (!navn) return null;
      const k = String(navn).toLowerCase();
      return this.map.get(k) || this.adr.get(k) || null;
    }
    liste() { return [...this.map.values()]; }
    nulstil() { for (const t of this.map.values()) if (t.retning !== "ind") t.v = startVaerdi(t.type); }
    // Slå en reference op, fx "Start_PB", "Local:1:I.Data.0", "T1.DN" eller "C1.ACC".
    ref(sti) {
      sti = String(sti || "").trim();
      if (!sti || sti === "?") return { fejl: "Mangler tag" };
      const hel = this.find(sti);
      if (hel) return { tag: hel, medlem: null, type: hel.type };
      const p = sti.lastIndexOf(".");
      if (p > 0) {
        const basis = this.find(sti.slice(0, p)), mm = sti.slice(p + 1).toUpperCase();
        if (basis) {
          const ms = MEDLEMMER[basis.type] || {};
          const m = Object.keys(ms).find(k => k.toUpperCase() === mm);
          if (!m) return { fejl: `${basis.navn} er ${basis.type} og har ikke medlemmet .${sti.slice(p + 1)}` };
          return { tag: basis, medlem: m, type: ms[m] };
        }
      }
      return { fejl: `Tagget "${sti}" findes ikke`, ukendt: true };
    }
    laes(r) { return r.medlem ? r.tag.v[r.medlem] : r.tag.v; }
    skriv(r, v) { if (r.medlem) r.tag.v[r.medlem] = v; else r.tag.v = v; }
  }

  /* ---------------- Controller ----------------
     io: [{ navn, adresse, retning: "ind"|"ud", tekst }]
     program: { tags: [{navn,type,beskrivelse}], rutiner: [{ navn, sprog, kilde }] } */
  class Controller {
    constructor(io) {
      this.io = io || [];
      this.tags = new Tags();
      for (const s of this.io) this.tags.opret(s.navn, s.type || "BOOL", { adresse: s.adresse, retning: s.retning, beskrivelse: s.tekst, fast: true });
      // Anlæg og testcases kender I/O ved standardnavnet (fx Start_PB). Det slås op via adressen,
      // så det virker, selvom brugeren har omdøbt tagget.
      this.kanon = new Map(this.io.map(s => [s.navn.toLowerCase(), s.adresse]));
      this.rutiner = [];
      this.tid = 0;
      this.scans = 0;
      this.koerer = true;   // Run / Program
      this.fejl = [];
      this.advarsler = [];
    }
    // Sæt brugerens tags (de faste I/O-tags røres ikke). Eksisterende værdier bevares, hvis typen er den samme.
    ioTag(navn) { const a = this.kanon.get(String(navn).toLowerCase()); return a ? this.tags.find(a) : null; }
    // alias: { "Local:1:I.Data.1": "S1_Start" } = brugerens egne navne til I/O
    saetAlias(alias) {
      for (const s of this.io) {
        const t = this.tags.find(s.adresse), ønsket = (alias && alias[s.adresse]) || s.navn;
        if (t.navn !== ønsket && !this.tags.omdoeb(t, ønsket)) this.tags.omdoeb(t, s.navn);
      }
    }
    saetTags(liste) {
      const ny = new Set();
      for (const d of liste || []) {
        if (!gyldigtNavn(d.navn) || !TYPER.includes(d.type)) continue;
        ny.add(d.navn.toLowerCase());
        const t = this.tags.find(d.navn);
        if (t && t.fast) continue;
        if (t && t.type === d.type) { t.navn = d.navn; t.beskrivelse = d.beskrivelse || ""; continue; }
        if (t) this.tags.slet(t.navn);
        this.tags.opret(d.navn, d.type, { beskrivelse: d.beskrivelse });
      }
      for (const t of this.tags.liste()) if (!t.fast && !ny.has(t.navn.toLowerCase())) this.tags.slet(t.navn);
    }
    // Verificér og kompilér alle rutiner. Returnerer { fejl, advarsler }. Ved fejl kører de gamle rutiner ikke videre.
    indlaes(program) {
      this.saetAlias(program.alias);
      this.saetTags(program.tags);
      const fejl = [], adv = [], kompileret = [];
      const ctx = { tags: this.tags, skrevet: new Map() };
      for (const r of program.rutiner || []) {
        const sprog = PLC.sprog[r.sprog];
        if (!sprog) { fejl.push({ rutine: r.navn, tekst: "Ukendt sprog " + r.sprog }); continue; }
        const res = sprog.kompiler(r.kilde, ctx);
        for (const f of res.fejl) fejl.push(Object.assign({ rutine: r.navn }, f));
        for (const a of res.advarsler) adv.push(Object.assign({ rutine: r.navn }, a));
        kompileret.push({ navn: r.navn, sprog: r.sprog, koer: res.koer });
      }
      // Samme bit skrevet af OTE flere steder (Logix: "Duplicate destructive bit reference")
      for (const [navn, steder] of ctx.skrevet) if (steder.length > 1)
        adv.push({ rutine: steder[0].rutine || "MainRoutine", rung: steder[1].rung,
                   tekst: `${navn} skrives med OTE i flere rungs (${steder.map(s => s.rung).join(" og ")}). Kun den sidste vinder. Brug én rung pr. udgang.` });
      this.fejl = fejl; this.advarsler = adv;
      // Som online-redigering i Studio 5000: en ændring med fejl hentes ikke ned, og den sidste fejlfri version kører videre
      if (!fejl.length) this.rutiner = kompileret;
      return { fejl, advarsler: adv };
    }
    // Sætter en indgang. Et internt BOOL-tag (base tag) kan også sættes udefra, fx et vision-kamera, der melder tilbage.
    saetInd(navn, v) { const t = this.ioTag(navn) || this.tags.find(navn); if (t && (t.retning === "ind" || (!t.retning && !t.adresse && t.type === "BOOL"))) t.v = t.type === "BOOL" ? (v ? 1 : 0) : +v || 0; }
    laesBit(navn) { const io = this.ioTag(navn); if (io) return io.v; const r = this.tags.ref(navn); return r.fejl ? 0 : this.tags.laes(r); }
    // Én scan: læs input-billedet (sat udefra), kør alle rutiner i rækkefølge, udgangene ligger klar i tags.
    scan(dt) {
      this.tid += dt;
      if (!this.koerer) {
        for (const t of this.tags.liste()) if (t.retning === "ud") t.v = 0;   // Program-mode: udgange slukket
        return;
      }
      this.scans++;
      const ctx = { tags: this.tags, dt, tid: this.tid };
      // En løkke, der aldrig stopper, giver en "major fault" som i Logix: controlleren går i Faulted, og udgangene slukker
      try { for (const r of this.rutiner) r.koer(ctx); }
      catch (e) { this.fault = e.message; this.koerer = false; }
    }
    // Kør tiden frem i faste skridt (bruges af testcases)
    koerTid(ms, skridt = 10) { for (let t = 0; t < ms; t += skridt) this.scan(Math.min(skridt, ms - t)); }
    udgange() { const u = {}; for (const s of this.io) if (s.retning === "ud") u[s.navn] = this.tags.find(s.adresse).v; return u; }
    ioListe() { return this.io; }
    nulstil() { this.tags.nulstil(); this.tid = 0; this.scans = 0; this.fault = null; }
  }

  const PLC = root.PLC = root.PLC || {};
  PLC.sprog = PLC.sprog || {};
  PLC.Tags = Tags;
  PLC.Controller = Controller;
  PLC.TYPER = TYPER;
  PLC.MEDLEMMER = MEDLEMMER;
  PLC.gyldigtNavn = gyldigtNavn;
})(typeof window !== "undefined" ? window : globalThis);
