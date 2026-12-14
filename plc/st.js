/* Maskinenoter PLC-simulator: Structured Text (ST) som i Studio 5000.
   Kilde: { tekst: "..." }. Teksten læses (lexer), bygges til et syntakstræ (parser), typetjekkes og
   kompileres til funktioner, der kører på controllerens tags ligesom ladder og FBD.
   Understøtter: :=, IF/ELSIF/ELSE, CASE (også intervaller 1..5), FOR, WHILE, REPEAT, EXIT,
   AND/&, OR, XOR, NOT, MOD, **, sammenligninger, ABS/SQRT/TRN og funktionsblokkene
   TONR, TOFR, RTOR, CTUD, OSRI, OSFI, SETD og RESD (kaldes som i Logix: TONR(T1);). */
(function (root) {
  "use strict";
  const PLC = root.PLC;

  const NOEGLEORD = new Set(["IF", "THEN", "ELSIF", "ELSE", "END_IF", "CASE", "OF", "END_CASE", "FOR", "TO", "BY", "DO", "END_FOR",
    "WHILE", "END_WHILE", "REPEAT", "UNTIL", "END_REPEAT", "EXIT", "AND", "OR", "XOR", "NOT", "MOD", "TRUE", "FALSE", "RETURN"]);
  const FUNKTIONER = { ABS: 1, SQRT: 1, TRN: 1 };
  const KALD = ["TONR", "TOFR", "RTOR", "CTUD", "OSRI", "OSFI", "SETD", "RESD"];
  const MAKS_LOEKKE = 20000;   // watchdog: så mange gennemløb af en løkke pr. scan

  /* ---------------- Lexer ---------------- */
  function lex(src) {
    src = String(src || "");
    const ud = [];
    let i = 0, linje = 1;
    const re = (r) => { r.lastIndex = i; const m = r.exec(src); return m ? m[0] : null; };
    const ID = /[A-Za-z_][A-Za-z0-9_]*(?::\d+:[A-Za-z]+)?(?:\.[A-Za-z0-9_]+)*/y, TAL = /\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/y;
    while (i < src.length) {
      const c = src[i];
      if (c === "\n") { linje++; i++; continue; }
      if (/\s/.test(c)) { i++; continue; }
      let m;
      if (src.startsWith("//", i)) { const s = i; while (i < src.length && src[i] !== "\n") i++; ud.push({ t: "kom", v: src.slice(s, i), pos: s, slut: i, linje }); continue; }
      if (src.startsWith("(*", i) || src.startsWith("/*", i)) {
        const luk = src[i] === "(" ? "*)" : "*/", s = i, l0 = linje;
        let e = src.indexOf(luk, i + 2); e = e < 0 ? src.length : e + 2;
        for (let k = i; k < e; k++) if (src[k] === "\n") linje++;
        i = e; ud.push({ t: "kom", v: src.slice(s, e), pos: s, slut: e, linje: l0 }); continue;
      }
      if ((m = re(TAL))) { ud.push({ t: "tal", v: m, pos: i, slut: i + m.length, linje }); i += m.length; continue; }
      if ((m = re(ID))) {
        const st = m.toUpperCase();
        ud.push({ t: NOEGLEORD.has(st) && !m.includes(".") ? "kw" : "id", v: NOEGLEORD.has(st) ? st : m, raa: m, pos: i, slut: i + m.length, linje });
        i += m.length; continue;
      }
      const to = src.substr(i, 2);
      if ([":=", "<=", ">=", "<>", "..", "**"].includes(to)) { ud.push({ t: "op", v: to, pos: i, slut: i + 2, linje }); i += 2; continue; }
      if ("=<>+-*/(),;:&[]".includes(c)) { ud.push({ t: "op", v: c, pos: i, slut: i + 1, linje }); i++; continue; }
      ud.push({ t: "ukendt", v: c, pos: i, slut: i + 1, linje }); i++;
    }
    ud.push({ t: "eof", v: "", pos: src.length, slut: src.length, linje });
    return ud;
  }

  /* ---------------- Parser ---------------- */
  class Fejl extends Error { constructor(tekst, linje) { super(tekst); this.linje = linje; } }
  const vis = tk => tk.t === "eof" ? "slutningen af programmet" : `"${tk.raa || tk.v}"`;

  function parse(src, o) {
    const tk = lex(src).filter(x => x.t !== "kom");
    let p = 0;
    const se = () => tk[p], naeste = () => tk[p++];
    const er = (v, t) => { const x = tk[p]; return x.v === v && (t ? x.t === t : x.t === "op" || x.t === "kw"); };
    const tag = v => { if (er(v)) { p++; return true; } return false; };
    const kraev = (v, hvad) => {
      if (er(v)) return naeste();
      const x = se();
      if (v === ";") throw new Fejl(`Mangler ; efter linjen. Fandt ${vis(x)}`, tk[Math.max(0, p - 1)].linje);
      throw new Fejl(`Forventede ${v}${hvad ? " " + hvad : ""}, men fandt ${vis(x)}`, x.linje);
    };
    for (const x of tk) if (x.t === "ukendt") throw new Fejl(`Ukendt tegn "${x.v}"`, x.linje);

    function blok(slut) {
      const ud = [];
      while (!slut.some(s => er(s))) {
        if (se().t === "eof") throw new Fejl(`Mangler ${slut[slut.length - 1]}`, se().linje);
        ud.push(saetning());
      }
      return ud;
    }
    function saetning() {
      const x = se();
      if (tag(";")) return { k: "tom", linje: x.linje };
      if (x.t === "kw") {
        if (x.v === "IF") {
          p++;
          const grene = [];
          let bet = udtryk(); kraev("THEN", "efter betingelsen i IF");
          grene.push({ bet, krop: blok(["ELSIF", "ELSE", "END_IF"]) });
          let ellers = null;
          while (true) {
            if (tag("ELSIF")) { bet = udtryk(); kraev("THEN", "efter betingelsen i ELSIF"); grene.push({ bet, krop: blok(["ELSIF", "ELSE", "END_IF"]) }); continue; }
            if (tag("ELSE")) { ellers = blok(["END_IF"]); }
            kraev("END_IF"); kraev(";");
            return { k: "if", grene, ellers, linje: x.linje };
          }
        }
        if (x.v === "CASE") {
          p++;
          const v = udtryk(); kraev("OF", "efter CASE-udtrykket");
          const valg = [];
          let ellers = null;
          while (!er("END_CASE")) {
            if (tag("ELSE")) { ellers = blok(["END_CASE"]); break; }
            if (se().t === "eof") throw new Fejl("Mangler END_CASE", se().linje);
            const labels = [];
            do {
              const a = konst();
              const b = tag("..") ? konst() : a;
              labels.push([a, b]);
            } while (tag(","));
            kraev(":", "efter CASE-værdien");
            const krop = [];
            // Kroppen slutter ved næste "tal:" / "tal..tal:", ELSE eller END_CASE
            while (!er("END_CASE") && !er("ELSE") && !erLabel()) {
              if (se().t === "eof") throw new Fejl("Mangler END_CASE", se().linje);
              krop.push(saetning());
            }
            valg.push({ labels, krop, linje: x.linje });
          }
          kraev("END_CASE"); kraev(";");
          return { k: "case", v, valg, ellers, linje: x.linje };
        }
        if (x.v === "FOR") {
          p++;
          const var_ = se();
          if (var_.t !== "id") throw new Fejl("FOR skal have en tæller, fx FOR i := 1 TO 10 DO", var_.linje);
          p++;
          kraev(":=", "efter tælleren i FOR");
          const fra = udtryk(); kraev("TO", "i FOR");
          const til = udtryk();
          const trin = tag("BY") ? udtryk() : null;
          kraev("DO", "i FOR");
          const krop = blok(["END_FOR"]); kraev("END_FOR"); kraev(";");
          return { k: "for", var: { k: "ref", navn: var_.v, linje: var_.linje }, fra, til, trin, krop, linje: x.linje };
        }
        if (x.v === "WHILE") {
          p++;
          const bet = udtryk(); kraev("DO", "efter betingelsen i WHILE");
          const krop = blok(["END_WHILE"]); kraev("END_WHILE"); kraev(";");
          return { k: "while", bet, krop, linje: x.linje };
        }
        if (x.v === "REPEAT") {
          p++;
          const krop = blok(["UNTIL"]); kraev("UNTIL");
          const bet = udtryk(); kraev("END_REPEAT"); kraev(";");
          return { k: "repeat", bet, krop, linje: x.linje };
        }
        if (x.v === "EXIT") { p++; kraev(";"); return { k: "exit", linje: x.linje }; }
        if (x.v === "RETURN") { p++; kraev(";"); return { k: "retur", linje: x.linje }; }
        throw new Fejl(`${x.v} kan ikke stå her`, x.linje);
      }
      if (x.t === "id") {
        p++;
        if (er("(")) {
          const op = x.v.toUpperCase();
          if (!KALD.includes(op)) throw new Fejl(FUNKTIONER[op] ? `${op} giver en værdi og skal bruges i et udtryk, fx X := ${op}(Y);` : `Ukendt instruktion ${x.v}. I ST kan du kalde ${KALD.join(", ")}`, x.linje);
          p++;
          const a = se();
          if (a.t !== "id") throw new Fejl(`${op} skal have et tag som argument, fx ${op}(${op === "CTUD" ? "C1" : op.startsWith("OS") ? "OS1" : "T1"});`, a.linje);
          p++;
          kraev(")", `efter argumentet til ${op}`); kraev(";");
          return { k: "kald", op, arg: { k: "ref", navn: a.v, linje: a.linje }, linje: x.linje };
        }
        if (er("=")) throw new Fejl(`Brug := for at give ${x.v} en værdi. = sammenligner kun`, x.linje);
        kraev(":=", `efter ${x.v}`);
        const u = udtryk();
        kraev(";");
        return { k: "tildel", maal: { k: "ref", navn: x.v, linje: x.linje }, u, linje: x.linje };
      }
      if (x.t === "tal") throw new Fejl(`En linje kan ikke starte med tallet ${x.v}`, x.linje);
      throw new Fejl(`Forstår ikke ${vis(x)}`, x.linje);
    }
    function erLabel() {
      let q = p;
      if (tk[q].v === "-") q++;
      if (tk[q].t !== "tal") return false;
      q++;
      while (tk[q].v === "," || tk[q].v === ".." || tk[q].t === "tal" || tk[q].v === "-") q++;
      return tk[q].v === ":" && tk[q].t === "op";
    }
    function konst() {
      const neg = tag("-");
      const x = naeste();
      if (x.t !== "tal" || x.v.includes(".")) throw new Fejl(`CASE-værdier skal være hele tal. Fandt ${vis(x)}`, x.linje);
      return neg ? -x.v : +x.v;
    }
    // Præcedens (lav til høj): OR, XOR, AND/&, = <>, < > <= >=, + -, * / MOD, **, NOT/-, primær
    const NIV = [["OR"], ["XOR"], ["AND", "&"], ["=", "<>"], ["<", ">", "<=", ">="], ["+", "-"], ["*", "/", "MOD"]];
    function udtryk(n = 0) {
      if (n === NIV.length) return potens();
      let a = udtryk(n + 1);
      while (NIV[n].some(o => er(o))) {
        const o = naeste();
        const b = udtryk(n + 1);
        a = { k: "bin", op: o.v === "&" ? "AND" : o.v, a, b, linje: o.linje };
      }
      return a;
    }
    function potens() {
      const a = unaer();
      if (er("**")) { const o = naeste(); return { k: "bin", op: "**", a, b: potens(), linje: o.linje }; }
      return a;
    }
    function unaer() {
      const x = se();
      if (tag("NOT")) return { k: "un", op: "NOT", a: unaer(), linje: x.linje };
      if (tag("-")) return { k: "un", op: "-", a: unaer(), linje: x.linje };
      if (tag("+")) return unaer();
      return primaer();
    }
    function primaer() {
      const x = naeste();
      if (x.t === "tal") return { k: "tal", v: +x.v, typ: /[.eE]/.test(x.v) ? "REAL" : "DINT", linje: x.linje };
      if (x.t === "kw" && (x.v === "TRUE" || x.v === "FALSE")) return { k: "tal", v: x.v === "TRUE" ? 1 : 0, typ: "BOOL", linje: x.linje };
      if (x.v === "(" && x.t === "op") { const u = udtryk(); kraev(")"); return u; }
      if (x.t === "id") {
        if (er("(")) {
          const f = x.v.toUpperCase();
          if (!FUNKTIONER[f]) throw new Fejl(KALD.includes(f) ? `${f} er en instruktion og skal stå på sin egen linje: ${f}(${f === "CTUD" ? "C1" : "T1"});` : `Ukendt funktion ${x.v}. Du kan bruge ABS, SQRT og TRN`, x.linje);
          p++;
          const a = udtryk(); kraev(")", `efter argumentet til ${f}`);
          return { k: "fn", f, a, linje: x.linje };
        }
        return { k: "ref", navn: x.v, linje: x.linje };
      }
      if (x.t === "eof") throw new Fejl("Udtrykket slutter for tidligt", x.linje);
      throw new Fejl(`Forventede en værdi eller et tag, men fandt ${vis(x)}`, x.linje);
    }

    // Kun et udtryk (bruges til transitioner i SFC)
    if (o && o.udtryk) {
      if (se().t === "eof") throw new Fejl("Mangler en betingelse", se().linje);
      const e = udtryk();
      if (se().t !== "eof") throw new Fejl(se().v === ";" ? "En betingelse skal ikke slutte med ;" : `Forstår ikke ${vis(se())} i betingelsen`, se().linje);
      return e;
    }
    const prog = [];
    while (se().t !== "eof") {
      const x = se();
      if (x.t === "kw" && ["END_IF", "END_CASE", "END_FOR", "END_WHILE", "END_REPEAT", "ELSE", "ELSIF", "UNTIL", "THEN"].includes(x.v))
        throw new Fejl(`${x.v} uden matchende start`, x.linje);
      prog.push(saetning());
    }
    return prog;
  }

  /* ---------------- Gå gennem træet ---------------- */
  function hvert(prog, fn) {
    const u = e => { if (!e) return; fn(e); if (e.a) u(e.a); if (e.b) u(e.b); };
    const s = l => { for (const x of l || []) {
      fn(x);
      if (x.k === "tildel") { fn(x.maal); u(x.u); }
      else if (x.k === "if") { for (const g of x.grene) { u(g.bet); s(g.krop); } s(x.ellers); }
      else if (x.k === "case") { u(x.v); for (const v of x.valg) s(v.krop); s(x.ellers); }
      else if (x.k === "for") { fn(x.var); u(x.fra); u(x.til); u(x.trin); s(x.krop); }
      else if (x.k === "while" || x.k === "repeat") { u(x.bet); s(x.krop); }
      else if (x.k === "kald") fn(x.arg);
    } };
    s(prog);
  }

  /* ---------------- Kompilering ---------------- */
  const NUM = t => t === "DINT" || t === "REAL";
  const tilType = (typ, v) => typ === "BOOL" ? (v ? 1 : 0) : typ === "DINT" ? (Number.isFinite(v) ? (Math.round(v) | 0) : 0) : +v;

  function kompilerTekst(tekst, ctx, o = {}) {
    const fejl = [], advarsler = [], tags = ctx.tags;
    let prog;
    try { prog = parse(tekst, o); }
    catch (e) { if (!(e instanceof Fejl)) throw e; fejl.push({ linje: e.linje, tekst: e.message }); return { fejl, advarsler, koer: () => {} }; }

    const F = (linje, tekst) => { fejl.push({ linje, tekst }); };
    function ref(r, skriv) {
      const x = tags.ref(r.navn);
      if (x.fejl) { F(r.linje, x.fejl); return null; }
      if (PLC.MEDLEMMER[x.type]) { F(r.linje, `${r.navn} er en ${x.type}. Brug et medlem, fx ${r.navn}.${Object.keys(PLC.MEDLEMMER[x.type]).includes("DN") ? "DN" : Object.keys(PLC.MEDLEMMER[x.type])[0]}`); return null; }
      if (skriv && x.tag.retning === "ind" && !x.medlem) { F(r.linje, `${x.tag.navn} er en indgang og kan ikke skrives`); return null; }
      return x;
    }
    // Udtryk -> { typ, f }
    function u(e) {
      if (e.k === "tal") { const v = e.v; return { typ: e.typ, f: () => v }; }
      if (e.k === "ref") { const r = ref(e); if (!r) return { typ: "BOOL", f: () => 0 }; return { typ: r.type, f: () => tags.laes(r) }; }
      if (e.k === "fn") {
        const a = u(e.a);
        if (!NUM(a.typ)) F(e.linje, `${e.f} skal have et tal`);
        const g = a.f;
        if (e.f === "ABS") return { typ: a.typ, f: () => Math.abs(g()) };
        if (e.f === "SQRT") return { typ: "REAL", f: () => { const v = g(); return v < 0 ? 0 : Math.sqrt(v); } };
        return { typ: "DINT", f: () => Math.trunc(g()) };
      }
      if (e.k === "un") {
        const a = u(e.a), g = a.f;
        if (e.op === "NOT") {
          if (a.typ === "REAL") F(e.linje, "NOT virker ikke på en REAL");
          return a.typ === "BOOL" ? { typ: "BOOL", f: () => g() ? 0 : 1 } : { typ: "DINT", f: () => ~g() };
        }
        if (a.typ === "BOOL") F(e.linje, "Minus virker ikke på en BOOL");
        return { typ: a.typ, f: () => -g() };
      }
      const a = u(e.a), b = u(e.b), fa = a.f, fb = b.f, op = e.op;
      if (op === "AND" || op === "OR" || op === "XOR") {
        if (a.typ === "BOOL" && b.typ === "BOOL") {
          if (op === "AND") return { typ: "BOOL", f: () => fa() && fb() ? 1 : 0 };
          if (op === "OR") return { typ: "BOOL", f: () => fa() || fb() ? 1 : 0 };
          return { typ: "BOOL", f: () => (fa() ? 1 : 0) ^ (fb() ? 1 : 0) };
        }
        if (a.typ === "REAL" || b.typ === "REAL") F(e.linje, `${op} virker på BOOL. Brug en sammenligning, fx Niveau > 50.0`);
        else if (a.typ !== b.typ) F(e.linje, `${op} mellem en BOOL og en DINT. Brug en sammenligning, fx X > 0`);
        return { typ: "DINT", f: op === "AND" ? () => fa() & fb() : op === "OR" ? () => fa() | fb() : () => fa() ^ fb() };
      }
      if (["=", "<>", "<", ">", "<=", ">="].includes(op)) {
        if ((a.typ === "BOOL") !== (b.typ === "BOOL") && !(e.b.k === "tal" && e.b.typ !== "REAL" && (e.b.v === 0 || e.b.v === 1)))
          F(e.linje, `Sammenligner en BOOL med et tal`);
        const ff = { "=": (x, y) => x === y, "<>": (x, y) => x !== y, "<": (x, y) => x < y, ">": (x, y) => x > y, "<=": (x, y) => x <= y, ">=": (x, y) => x >= y }[op];
        if ((op === "=" || op === "<>") && (a.typ === "REAL" || b.typ === "REAL"))
          advarsler.push({ linje: e.linje, tekst: `${op} på en REAL er sjældent sand, fordi analoge værdier næsten aldrig rammer præcis. Brug hellere < eller >` });
        return { typ: "BOOL", f: () => ff(fa(), fb()) ? 1 : 0 };
      }
      // Aritmetik
      if (a.typ === "BOOL" || b.typ === "BOOL") F(e.linje, `${op === "MOD" ? "MOD" : "Regning"} på en BOOL. Brug DINT eller REAL`);
      const real = a.typ === "REAL" || b.typ === "REAL";
      const typ = real ? "REAL" : "DINT";
      if (op === "+") return { typ, f: () => fa() + fb() };
      if (op === "-") return { typ, f: () => fa() - fb() };
      if (op === "*") return { typ, f: real ? () => fa() * fb() : () => Math.imul(fa(), fb()) };
      if (op === "/") return { typ, f: real ? () => { const y = fb(); return y === 0 ? 0 : fa() / y; } : () => { const y = fb(); return y === 0 ? 0 : Math.trunc(fa() / y); } };
      if (op === "MOD") { if (real) F(e.linje, "MOD virker kun på hele tal (DINT)"); return { typ: "DINT", f: () => { const y = fb(); return y === 0 ? 0 : fa() % y; } }; }
      if (op === "**") return { typ: "REAL", f: () => Math.pow(fa(), fb()) };
      F(e.linje, "Ukendt operator " + op);
      return { typ: "BOOL", f: () => 0 };
    }
    const bet = (e, hvor) => {
      const x = u(e);
      if (x.typ !== "BOOL") F(e.linje, `Betingelsen i ${hvor} skal være sand/falsk (BOOL). Skriv fx ${x.typ === "REAL" ? "Niveau > 50.0" : "X > 0"}`);
      return x.f;
    };
    const AFBRYD = { exit: 1 }, RETUR = { retur: 1 };
    function s(liste) {
      const fs = [];
      for (const x of liste || []) {
        if (x.k === "tom") continue;
        if (x.k === "tildel") {
          const r = ref(x.maal, true), v = u(x.u);
          if (!r) continue;
          const bit01 = x.u.k === "tal" && x.u.typ === "DINT" && (x.u.v === 0 || x.u.v === 1);
          if (r.type === "BOOL" && v.typ !== "BOOL" && !bit01) F(x.linje, `${x.maal.navn} er en BOOL, men får en ${v.typ}. Brug en sammenligning, fx ${x.maal.navn} := X > 0;`);
          const g = v.f, typ = r.type;
          if (typ === "DINT" && v.typ === "REAL") advarsler.push({ linje: x.linje, tekst: `${x.maal.navn} er DINT, så REAL-værdien rundes til et helt tal` });
          fs.push(() => tags.skriv(r, tilType(typ, g())));
          if (o.skrevet) o.skrevet(r, x.linje);
          continue;
        }
        if (x.k === "if") {
          const g = x.grene.map(gr => [bet(gr.bet, "IF"), s(gr.krop)]), e = x.ellers ? s(x.ellers) : null;
          fs.push(c => { for (const [b, k] of g) if (b()) return k(c); if (e) return e(c); });
          continue;
        }
        if (x.k === "case") {
          const v = u(x.v);
          if (v.typ !== "DINT") F(x.linje, `CASE skal bruge en DINT (et helt tal), fx et trin-nummer. ${x.v.navn || "Udtrykket"} er ${v.typ}`);
          const set = new Set();
          const valg = x.valg.map(vv => {
            for (const [a, b] of vv.labels) for (let n = a; n <= b && n - a < 1000; n++) {
              if (set.has(n)) advarsler.push({ linje: vv.linje, tekst: `Værdien ${n} står flere gange i CASE. Kun den første bruges` });
              set.add(n);
            }
            return [vv.labels, s(vv.krop)];
          });
          const e = x.ellers ? s(x.ellers) : null, g = v.f;
          fs.push(c => { const n = g(); for (const [l, k] of valg) for (const [a, b] of l) if (n >= a && n <= b) return k(c); if (e) return e(c); });
          continue;
        }
        if (x.k === "for") {
          const r = ref(x.var, true);
          if (r && r.type !== "DINT") F(x.linje, `Tælleren i FOR skal være en DINT`);
          const fra = u(x.fra).f, til = u(x.til).f, trin = x.trin ? u(x.trin).f : () => 1, k = s(x.krop);
          if (!r) continue;
          fs.push(c => {
            const t = til(), st = trin() || 1;
            let n = 0;
            for (tags.skriv(r, fra() | 0); st > 0 ? tags.laes(r) <= t : tags.laes(r) >= t; tags.skriv(r, (tags.laes(r) + st) | 0)) {
              if (++n > MAKS_LOEKKE) throw new Error(`Watchdog: FOR-løkken i linje ${x.linje} blev ved for længe`);
              const res = k(c);
              if (res === AFBRYD) break;
              if (res === RETUR) return res;
            }
          });
          continue;
        }
        if (x.k === "while" || x.k === "repeat") {
          const b = bet(x.bet, x.k === "while" ? "WHILE" : "UNTIL"), k = s(x.krop), w = x.k === "while";
          fs.push(c => {
            let n = 0;
            if (w) { while (b()) { if (++n > MAKS_LOEKKE) throw new Error(`Watchdog: WHILE-løkken i linje ${x.linje} stopper aldrig. Husk at ændre betingelsen inde i løkken`); const r = k(c); if (r === AFBRYD) break; if (r === RETUR) return r; } }
            else { do { if (++n > MAKS_LOEKKE) throw new Error(`Watchdog: REPEAT-løkken i linje ${x.linje} stopper aldrig`); const r = k(c); if (r === AFBRYD) break; if (r === RETUR) return r; } while (!b()); }
          });
          continue;
        }
        if (x.k === "exit") { fs.push(() => AFBRYD); continue; }
        if (x.k === "retur") { fs.push(() => RETUR); continue; }
        if (x.k === "kald") {
          const d = PLC.BLOKKE[x.op], t = tags.find(x.arg.navn);
          if (!t) { F(x.linje, `Tagget "${x.arg.navn}" findes ikke. Opret det som ${d.type}`); continue; }
          if (t.type !== d.type) { F(x.linje, `${x.op} skal have et tag af typen ${d.type}, men ${t.navn} er ${t.type}`); continue; }
          fs.push(c => { d.koer(t.v, c.dt); });
          continue;
        }
      }
      return c => { for (const f of fs) { const r = f(c); if (r) return r; } };
    }
    if (o.udtryk) { const f = bet(prog, "transitionen"); return { fejl, advarsler, koer: () => f(), prog }; }
    const koer = s(prog);
    if (!prog.some(x => x.k !== "tom") && !o.tomOk) advarsler.push({ tekst: "Rutinen er tom" });
    return { fejl, advarsler, koer: c => { koer(c); }, prog };
  }

  function kompiler(kilde, ctx) {
    return kompilerTekst((kilde && kilde.tekst) || "", ctx);
  }

  /* ---------------- Nye tags (typen gættes ud fra brugen) ---------------- */
  function nyeTags(kilde, findes, typeAf) {
    let prog;
    try { prog = parse((kilde && kilde.tekst) || ""); } catch (e) { return []; }
    return gaetTags(prog, findes, typeAf);
  }
  function gaetTags(prog, findes, typeAf) {
    typeAf = typeAf || (() => null);
    const ud = new Map();
    const basis = n => n.split(".")[0];
    const ny = n => PLC.gyldigtNavn(n) && !findes(n);
    const læg = (n, type) => { if (ny(n) && !ud.has(n.toLowerCase())) ud.set(n.toLowerCase(), { navn: n, type }); };
    const typ = n => { const k = ud.get(n.toLowerCase()); return k ? k.type : typeAf(n); };
    // 1) Funktionsblokke: TONR(T1) => T1 er FBD_TIMER
    hvert(prog, x => { if (x.k === "kald") læg(x.arg.navn, PLC.BLOKKE[x.op].type); });
    hvert(prog, x => { if (x.k === "for") læg(x.var.navn, "DINT"); });
    // 2) Udtrykstyper med ukendte tags som "joker"
    function t(e) {
      if (!e) return null;
      if (e.k === "tal") return e.typ;
      if (e.k === "ref") return e.navn.includes(".") ? memType(e.navn) : typ(e.navn);
      if (e.k === "fn") return e.f === "SQRT" ? "REAL" : e.f === "TRN" ? "DINT" : t(e.a);
      if (e.k === "un") return e.op === "NOT" ? (t(e.a) === "DINT" ? "DINT" : "BOOL") : t(e.a);
      const a = t(e.a), b = t(e.b);
      if (["AND", "OR", "XOR"].includes(e.op)) { bind(e.a, "BOOL"); bind(e.b, "BOOL"); return "BOOL"; }
      if (["=", "<>", "<", ">", "<=", ">="].includes(e.op)) { if (a && !b) bind(e.b, a); if (b && !a) bind(e.a, b); if (!a && !b && e.op !== "=" && e.op !== "<>") { bind(e.a, "REAL"); bind(e.b, "REAL"); } return "BOOL"; }
      const k = a === "REAL" || b === "REAL" ? "REAL" : a || b || "DINT";
      if (!a) bind(e.a, k); if (!b) bind(e.b, k);
      return k;
    }
    function memType(n) {
      const b = typ(basis(n));
      const m = b && PLC.MEDLEMMER[b];
      if (!m) return null;
      const k = Object.keys(m).find(x => x.toUpperCase() === n.split(".").pop().toUpperCase());
      return k ? m[k] : null;
    }
    function bind(e, type) { if (e && e.k === "ref" && !e.navn.includes(".") && !typ(e.navn) && ny(e.navn)) læg(e.navn, type); }
    for (let runde = 0; runde < 3; runde++) {
      hvert(prog, x => {
        if (x.k === "tildel") {
          let v = t(x.u);
          if (x.u.k === "tal" && x.u.typ === "DINT" && (x.u.v === 0 || x.u.v === 1)) v = "BOOL";
          if (!x.maal.navn.includes(".")) {
            const m = typ(x.maal.navn);
            if (!m && v && runde > 0) læg(x.maal.navn, v);
            else if (m && !v) bind(x.u, m);
          }
        }
        else if (x.k === "if") { for (const g of x.grene) { t(g.bet); bind(g.bet, "BOOL"); } }
        else if (x.k === "while" || x.k === "repeat") { t(x.bet); bind(x.bet, "BOOL"); }
        else if (x.k === "case") { t(x.v); bind(x.v, "DINT"); }
      });
    }
    // 3) Resten (kun læst, ingen spor) bliver BOOL, ligesom i ladder
    hvert(prog, x => { if (x.k === "ref" && !x.navn.includes(".")) læg(x.navn, "BOOL"); });
    return [...ud.values()];
  }

  /* ---------------- Omdøbning, instruktioner ---------------- */
  function mapTekst(tekst, fn) {
    const tk = lex(tekst);
    let ud = "", sidst = 0;
    for (let i = 0; i < tk.length; i++) {
      const x = tk[i];
      if (x.t !== "id") continue;
      const naeste = tk[i + 1];
      const st = x.v.toUpperCase();
      if (naeste && naeste.v === "(" && (FUNKTIONER[st] || KALD.includes(st))) continue;
      const ny = fn(x.v);
      if (ny !== x.v) { ud += tekst.slice(sidst, x.pos) + ny; sidst = x.slut; }
    }
    return ud + tekst.slice(sidst);
  }
  function mapRefs(kilde, fn) { if (kilde) kilde.tekst = mapTekst(kilde.tekst || "", fn); }
  function opsTekst(tekst) {
    const tk = lex(tekst), ud = [];
    tk.forEach((x, i) => {
      if (x.t === "kw" && ["IF", "ELSIF", "CASE", "FOR", "WHILE", "REPEAT"].includes(x.v)) ud.push(x.v);
      if (x.t === "id" && tk[i + 1] && tk[i + 1].v === "(") ud.push(x.v.toUpperCase());
    });
    return ud;
  }
  const ops = kilde => opsTekst((kilde && kilde.tekst) || "");
  const tom = () => ({ tekst: "" });

  PLC.sprog.st = { kompiler, nyeTags, mapRefs, ops, tom, navn: "Structured Text" };
  // Typegæt for et udtryk (transition): pak det ind i en IF
  const somProg = (e) => [{ k: "if", grene: [{ bet: e, krop: [] }], ellers: null, linje: e.linje }];
  PLC.st = { somProg, lex, parse, kompilerTekst, mapTekst, opsTekst, gaetTags, NOEGLEORD, FUNKTIONER, KALD };
})(typeof window !== "undefined" ? window : globalThis);
