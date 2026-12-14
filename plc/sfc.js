/* Maskinenoter PLC-simulator: Sequential Function Chart (SFC) som i Studio 5000.
   Kilde: { trin: [{ id: "Klar", initial: true, pre: 0, actions: [{ q: "N", tekst: "Lamp_Info := 1;" }] }],
            overgange: [{ fra: "Klar", til: "Fyld", bet: "Start_PB AND Stop_PB" }] }
   Hvert trin er et tag af typen SFC_STEP med .X (aktiv), .FS (første scan), .T (ms i trinnet), .PRE, .DN og .Count.
   Actions og transitioner skrives i Structured Text. Kvalifikatorer: N (kører, mens trinnet er aktivt, og BOOL-tags
   nulstilles, når trinnet forlades), P1 (én gang, når trinnet bliver aktivt) og P0 (én gang, når det forlades).
   Har et trin flere transitioner (selektiv gren), vinder den første sande fra venstre.
   Tekstform:
     STEP Klar INITIAL
       N: Lamp_Info := 1;
     TRAN Klar -> Fyld: Start_PB
     STEP Fyld PRE=3000 */
(function (root) {
  "use strict";
  const PLC = root.PLC;
  PLC.MEDLEMMER.SFC_STEP = { X: "BOOL", FS: "BOOL", T: "DINT", PRE: "DINT", DN: "BOOL", Count: "DINT" };
  if (!PLC.TYPER.includes("SFC_STEP")) PLC.TYPER.push("SFC_STEP");
  const Q = ["N", "P1", "P0"];

  /* ---------- Tekstform ---------- */
  function tilTekst(k) {
    const l = [];
    for (const t of k.trin || []) {
      l.push(`STEP ${t.id}${t.initial ? " INITIAL" : ""}${t.pre ? " PRE=" + t.pre : ""}`);
      for (const a of t.actions || []) l.push(`  ${a.q}: ${String(a.tekst || "").replace(/\s*\n\s*/g, " ").trim()}`);
      for (const o of (k.overgange || []).filter(o => o.fra === t.id)) l.push(`TRAN ${o.fra} -> ${o.til}: ${o.bet || ""}`);
    }
    return l.join("\n");
  }
  function fraTekst(tekst) {
    const k = { trin: [], overgange: [] };
    let sidst = null;
    String(tekst || "").split("\n").forEach((raa, n) => {
      const linje = raa.trim();
      if (!linje || linje.startsWith("//")) return;
      let m;
      if ((m = /^STEP\s+(\S+)((?:\s+\S+)*)$/i.exec(linje))) {
        const t = { id: m[1], initial: /\bINITIAL\b/i.test(m[2]), pre: +((/PRE=(\d+)/i.exec(m[2]) || [])[1] || 0), actions: [] };
        k.trin.push(t); sidst = t; return;
      }
      if ((m = /^(N|P1|P0)\s*:\s*(.*)$/i.exec(linje))) {
        if (!sidst) throw new Error(`Linje ${n + 1}: en action skal stå under et STEP`);
        sidst.actions.push({ q: m[1].toUpperCase(), tekst: m[2] }); return;
      }
      if ((m = /^TRAN\s+(\S+)\s*->\s*([^:\s]+)\s*:\s*(.*)$/i.exec(linje))) { k.overgange.push({ fra: m[1], til: m[2], bet: m[3].trim() }); return; }
      throw new Error(`Linje ${n + 1}: forstår ikke "${linje}"`);
    });
    if (k.trin.length && !k.trin.some(t => t.initial)) k.trin[0].initial = true;
    return k;
  }

  /* ---------- Kompilering ---------- */
  function kompiler(kilde, ctx) {
    const fejl = [], advarsler = [], tags = ctx.tags;
    const k = kilde || {}, trin = k.trin || [], over = k.overgange || [];
    if (!trin.length) { advarsler.push({ tekst: "Diagrammet har ingen trin" }); return { fejl, advarsler, koer: () => {} }; }
    const ids = new Map();
    for (const t of trin) {
      if (ids.has(t.id.toLowerCase())) fejl.push({ blok: t.id, tekst: `To trin hedder ${t.id}` });
      ids.set(t.id.toLowerCase(), t);
    }
    const init = trin.filter(t => t.initial);
    if (init.length !== 1) fejl.push({ blok: trin[0].id, tekst: init.length ? "Der må kun være ét initialtrin" : "Diagrammet mangler et initialtrin" });
    const K = trin.map(t => {
      const tag = tags.find(t.id);
      if (!tag || tag.type !== "SFC_STEP") { fejl.push({ blok: t.id, tekst: `${t.id} skal være et tag af typen SFC_STEP` }); return null; }
      const nul = [];   // BOOL-tags, som N-actions skriver (nulstilles, når trinnet forlades)
      const akt = { N: [], P1: [], P0: [] };
      (t.actions || []).forEach((a, i) => {
        const res = PLC.st.kompilerTekst(a.tekst || "", ctx, {
          tomOk: true,
          skrevet: a.q === "N" ? r => { if (r.type === "BOOL" && !nul.includes(r)) nul.push(r); } : null,
        });
        for (const f of res.fejl) fejl.push({ blok: t.id, tekst: `${t.id}, action ${i + 1} (${a.q})${f.linje ? " linje " + f.linje : ""}: ${f.tekst}` });
        for (const f of res.advarsler) advarsler.push({ blok: t.id, tekst: `${t.id}, action ${i + 1}: ${f.tekst}` });
        (akt[a.q] || akt.N).push(res.koer);
      });
      return { t, tag, akt, nul, pre: +t.pre || 0, ud: [] };
    });
    const efterId = new Map(K.filter(Boolean).map(x => [x.t.id.toLowerCase(), x]));
    over.forEach((o, i) => {
      const fra = efterId.get(String(o.fra).toLowerCase()), til = efterId.get(String(o.til).toLowerCase());
      const navn = `Transition ${o.fra} → ${o.til}`;
      if (!fra || !til) { if (!ids.has(String(o.til).toLowerCase())) fejl.push({ blok: "tran" + i, tekst: `${navn}: trinnet ${o.til} findes ikke` }); return; }
      const res = PLC.st.kompilerTekst(o.bet || "", ctx, { udtryk: true });
      for (const f of res.fejl) fejl.push({ blok: "tran" + i, tekst: `${navn}: ${f.tekst}` });
      for (const f of res.advarsler) advarsler.push({ blok: "tran" + i, tekst: `${navn}: ${f.tekst}` });
      fra.ud.push({ f: res.koer, til, i });
    });
    for (const x of K) if (x && !x.ud.length) advarsler.push({ blok: x.t.id, tekst: `${x.t.id} har ingen transition ud. Når sekvensen når hertil, bliver den stående` });
    const nåbar = new Set();
    const gaa = x => { if (!x || nåbar.has(x)) return; nåbar.add(x); x.ud.forEach(u => gaa(u.til)); };
    gaa(K.find(x => x && x.t.initial));
    for (const x of K) if (x && !nåbar.has(x) && init.length === 1) advarsler.push({ blok: x.t.id, tekst: `${x.t.id} kan aldrig blive aktivt. Ingen transition fører dertil` });

    const alle = K.filter(Boolean);
    const aktiver = x => { const v = x.tag.v; v.X = 1; v.FS = 1; v.T = 0; v.DN = 0; v.Count = (v.Count | 0) + 1; };
    const deaktiver = (x, c) => {
      for (const f of x.akt.P0) f(c);
      for (const r of x.nul) tags.skriv(r, 0);
      const v = x.tag.v; v.X = 0; v.FS = 0;
    };
    return {
      fejl, advarsler,
      koer: c => {
        if (!alle.some(x => x.tag.v.X)) { const i = alle.find(x => x.t.initial); if (i) aktiver(i); }
        // 1) Actions i de aktive trin
        for (const x of alle) {
          const v = x.tag.v;
          if (!v.X) continue;
          v.PRE = x.pre;
          if (v.FS) for (const f of x.akt.P1) f(c);
          for (const f of x.akt.N) f(c);
        }
        // 2) Transitioner (kun fra trin, der var aktive i starten af scannet)
        const før = alle.filter(x => x.tag.v.X);
        for (const x of alle) if (x.tag.v.X) { x.tag.v.FS = 0; x.tag.v.T += c.dt; x.tag.v.DN = x.pre > 0 && x.tag.v.T >= x.pre ? 1 : 0; }
        for (const x of før) {
          for (const u of x.ud) {
            if (u.f(c)) { deaktiver(x, c); aktiver(u.til); break; }
          }
        }
      },
    };
  }

  /* ---------- Tags, omdøbning, instruktioner ---------- */
  function nyeTags(kilde, findes, typeAf) {
    const ud = new Map();
    const har = n => findes(n) || ud.has(n.toLowerCase());
    const typ = n => { const x = ud.get(n.toLowerCase()); return x ? x.type : typeAf ? typeAf(n) : null; };
    for (const t of (kilde && kilde.trin) || []) if (PLC.gyldigtNavn(t.id) && !har(t.id)) ud.set(t.id.toLowerCase(), { navn: t.id, type: "SFC_STEP" });
    const prog = [];
    for (const t of (kilde && kilde.trin) || []) for (const a of t.actions || []) { try { prog.push(...PLC.st.parse(a.tekst || "")); } catch (e) {} }
    for (const o of (kilde && kilde.overgange) || []) { try { prog.push(...PLC.st.somProg(PLC.st.parse(o.bet || "", { udtryk: true }))); } catch (e) {} }
    for (const t of PLC.st.gaetTags(prog, har, typ)) if (!ud.has(t.navn.toLowerCase())) ud.set(t.navn.toLowerCase(), t);
    return [...ud.values()];
  }
  function mapRefs(kilde, fn) {
    if (!kilde) return;
    for (const t of kilde.trin || []) {
      t.id = fn(t.id);
      for (const a of t.actions || []) a.tekst = PLC.st.mapTekst(a.tekst || "", fn);
    }
    for (const o of kilde.overgange || []) { o.fra = fn(o.fra); o.til = fn(o.til); o.bet = PLC.st.mapTekst(o.bet || "", fn); }
  }
  function ops(kilde) {
    const ud = ["SFC"];
    for (const t of (kilde && kilde.trin) || []) for (const a of t.actions || []) { ud.push(a.q); ud.push(...PLC.st.opsTekst(a.tekst || "")); }
    return ud;
  }
  const tom = () => ({ trin: [{ id: "Step_000", initial: true, pre: 0, actions: [] }], overgange: [] });

  PLC.sprog.sfc = { kompiler, nyeTags, mapRefs, ops, tom, navn: "Sequential Function Chart" };
  PLC.sfc = { tilTekst, fraTekst, Q };
})(typeof window !== "undefined" ? window : globalThis);
