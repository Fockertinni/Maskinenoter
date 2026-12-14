/* Maskinenoter PLC-simulator: Function Block Diagram (FBD) i Studio 5000-stil.
   Kilde: { blokke: [{ id: "BAND_01", op: "BAND", ind: { In1: "Start_PB", In2: "BOR_01.Out" }, par: { PRE: "3000" } }],
            udgange: [{ tag: "Motor_K1", kilde: "BAND_01.Out" }] }
   En indgang er et tag (IREF), en anden bloks udgang (ledning), eller et tal. Udgangene (OREF) skriver til et tag.
   Blokkene udføres i dataflow-rækkefølge: en blok kører efter de blokke, den får ledninger fra.
   Tekstform (bruges til løsningsforslag):
     BAND_01 := BAND(In1 := Stop_PB, In2 := Motor_OL);
     Motor_K1 := BAND_01.Out; */
(function (root) {
  "use strict";
  const PLC = root.PLC, BL = PLC.BLOKKE;

  const erTal = s => /^-?\d+(\.\d+)?$/.test(String(s).trim());
  const basis = s => String(s || "").split(".")[0].toLowerCase();

  function tilTekst(k) {
    const l = [];
    for (const b of k.blokke || []) {
      const d = BL[b.op];
      const a = [...d.ind.map(p => [p, (b.ind || {})[p]]), ...d.par.map(p => [p, (b.par || {})[p]])].filter(([, v]) => v !== undefined && v !== "");
      l.push(`${b.id} := ${b.op}(${a.map(([p, v]) => `${p} := ${v}`).join(", ")});`);
    }
    for (const u of k.udgange || []) l.push(`${u.tag || "?"} := ${u.kilde || "?"};`);
    return l.join("\n");
  }
  function fraTekst(t) {
    const k = { blokke: [], udgange: [] };
    String(t || "").split(/\n|;/).map(x => x.trim()).filter(Boolean).forEach((linje, n) => {
      let m = /^([A-Za-z_]\w*)\s*:=\s*([A-Za-z]+)\s*\((.*)\)$/.exec(linje);
      if (m && BL[m[2].toUpperCase()]) {
        const op = m[2].toUpperCase(), d = BL[op], b = { id: m[1], op, ind: {}, par: {} };
        for (const del of m[3].split(",").map(x => x.trim()).filter(Boolean)) {
          const mm = /^(\w+)\s*:=\s*(.+)$/.exec(del);
          if (!mm) throw new Error(`Linje ${n + 1}: forstår ikke "${del}"`);
          const p = [...d.ind, ...d.par].find(x => x.toLowerCase() === mm[1].toLowerCase());
          if (!p) throw new Error(`Linje ${n + 1}: ${op} har ingen indgang ${mm[1]}`);
          (d.par.includes(p) ? b.par : b.ind)[p] = mm[2].trim();
        }
        k.blokke.push(b);
        return;
      }
      m = /^([\w:.]+)\s*:=\s*([\w:.]+)$/.exec(linje);
      if (m) { k.udgange.push({ tag: m[1], kilde: m[2] }); return; }
      throw new Error(`Linje ${n + 1}: forstår ikke "${linje}"`);
    });
    return k;
  }

  // Rækkefølge: blokke der fodrer andre blokke kommer først. Ved en løkke (feedback) bruges sidste scans værdi.
  function raekkefoelge(blokke) {
    const ids = new Map(blokke.map(b => [b.id.toLowerCase(), b]));
    const ud = [], besøgt = new Set(), igang = new Set();
    const besøg = b => {
      const k = b.id.toLowerCase();
      if (besøgt.has(k) || igang.has(k)) return;
      igang.add(k);
      for (const v of Object.values(b.ind || {})) { const f = ids.get(basis(v)); if (f && f !== b) besøg(f); }
      igang.delete(k); besøgt.add(k); ud.push(b);
    };
    blokke.forEach(besøg);
    return ud;
  }

  function kompiler(kilde, ctx) {
    const fejl = [], advarsler = [], tags = ctx.tags;
    const k = kilde || {};
    const blokke = k.blokke || [], udgange = k.udgange || [];
    const læser = (v, hvor, type) => {
      v = String(v == null ? "" : v).trim();
      if (!v) return null;
      if (erTal(v)) { const n = +v; return () => n; }
      const r = tags.ref(v);
      if (r.fejl) { fejl.push({ blok: hvor, tekst: `${hvor}: ${r.fejl}` }); return null; }
      if (type === "BOOL" && r.type !== "BOOL") { fejl.push({ blok: hvor, tekst: `${hvor}: ${v} er ${r.type}, men indgangen skal have en BOOL` }); return null; }
      return () => tags.laes(r);
    };
    const kørsel = [];
    for (const b of raekkefoelge(blokke)) {
      const d = BL[b.op];
      if (!d) { fejl.push({ blok: b.id, tekst: `Ukendt blok ${b.op}` }); continue; }
      const t = tags.find(b.id);
      if (!t || t.type !== d.type) { fejl.push({ blok: b.id, tekst: `${b.id} skal være et tag af typen ${d.type}` }); continue; }
      const ind = d.ind.map(p => [p, læser((b.ind || {})[p], `${b.id}.${p}`, "BOOL")]);
      const par = d.par.map(p => {
        const v = (b.par || {})[p];
        if (v == null || v === "") { fejl.push({ blok: b.id, tekst: `${b.id} mangler ${p}` }); return [p, null]; }
        return [p, læser(v, `${b.id}.${p}`, "DINT")];
      });
      kørsel.push(c => {
        const v = t.v;
        for (const [p, f] of ind) v[p] = f ? (f() ? 1 : 0) : d.tom;
        for (const [p, f] of par) if (f) v[p] = f();
        d.koer(v, c.dt);
      });
    }
    const skrevet = new Map();
    udgange.forEach((u, i) => {
      const hvor = `Udgang ${u.tag || i + 1}`;
      if (!u.tag) { fejl.push({ blok: "oref" + i, tekst: "En udgang (OREF) mangler et tag" }); return; }
      const r = tags.ref(u.tag);
      if (r.fejl) { fejl.push({ blok: "oref" + i, tekst: `${hvor}: ${r.fejl}` }); return; }
      if (r.type !== "BOOL") { fejl.push({ blok: "oref" + i, tekst: `${hvor}: ${u.tag} er ${r.type}. En udgang skal skrive til en BOOL` }); return; }
      if (r.tag.retning === "ind" && !r.medlem) { fejl.push({ blok: "oref" + i, tekst: `${hvor}: ${r.tag.navn} er en indgang og kan ikke skrives` }); return; }
      if (!u.kilde) { fejl.push({ blok: "oref" + i, tekst: `${hvor} er ikke forbundet til noget` }); return; }
      const f = læser(u.kilde, hvor, "BOOL");
      if (!f) return;
      const n = r.tag.navn + (r.medlem ? "." + r.medlem : "");
      if (skrevet.has(n)) advarsler.push({ blok: "oref" + i, tekst: `${n} skrives af flere udgange. Kun den sidste vinder` });
      skrevet.set(n, 1);
      kørsel.push(() => tags.skriv(r, f() ? 1 : 0));
    });
    if (!blokke.length && !udgange.length) advarsler.push({ tekst: "Diagrammet er tomt" });
    return { fejl, advarsler, koer: c => { for (const f of kørsel) f(c); } };
  }

  function nyeTags(kilde, findes) {
    const ud = new Map();
    const læg = (navn, type) => { if (PLC.gyldigtNavn(navn) && !findes(navn) && !ud.has(navn.toLowerCase())) ud.set(navn.toLowerCase(), { navn, type }); };
    for (const b of (kilde && kilde.blokke) || []) if (BL[b.op]) læg(b.id, BL[b.op].type);
    const ids = new Set(((kilde && kilde.blokke) || []).map(b => b.id.toLowerCase()));
    const ref = v => { v = String(v || "").trim(); if (!v || erTal(v) || v.includes(".") || ids.has(v.toLowerCase())) return; læg(v, "BOOL"); };
    for (const b of (kilde && kilde.blokke) || []) Object.values(b.ind || {}).forEach(ref);
    for (const u of (kilde && kilde.udgange) || []) { ref(u.tag); ref(u.kilde); }
    return [...ud.values()];
  }
  // Kør fn på alle tag-referencer (bruges til omdøbning og til at finde brugte tags)
  function mapRefs(kilde, fn) {
    const m = v => (v == null || v === "" || erTal(v)) ? v : fn(String(v));
    for (const b of (kilde && kilde.blokke) || []) {
      b.id = fn(b.id);
      for (const p of Object.keys(b.ind || {})) b.ind[p] = m(b.ind[p]);
      for (const p of Object.keys(b.par || {})) b.par[p] = m(b.par[p]);
    }
    for (const u of (kilde && kilde.udgange) || []) { u.tag = m(u.tag); u.kilde = m(u.kilde); }
  }
  const ops = kilde => ((kilde && kilde.blokke) || []).map(b => b.op);
  const tom = () => ({ blokke: [], udgange: [] });

  PLC.sprog.fbd = { kompiler, nyeTags, mapRefs, ops, tom, navn: "Function Block" };
  PLC.fbd = { tilTekst, fraTekst, raekkefoelge };
})(typeof window !== "undefined" ? window : globalThis);
