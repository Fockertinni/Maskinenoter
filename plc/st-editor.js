/* Maskinenoter PLC-simulator: Structured Text-editor.
   Et tekstfelt oven på en farvet kopi (syntaksfarver), linjenumre med fejlmarkering og en live-kolonne,
   der viser værdierne af de tags, hver linje bruger, mens controlleren kører (som en watch-liste).
   Samme grænseflade som LadderEditor og FbdEditor, så app.js kan skifte mellem dem. */
(function (root) {
  "use strict";
  const PLC = root.PLC;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const SKABELON = {
    IF: "IF ¤ THEN\n  \nEND_IF;",
    ELSIF: "ELSIF ¤ THEN\n  ",
    ELSE: "ELSE\n  ¤",
    CASE: "CASE ¤ OF\n  0:\n    \n  10:\n    \nEND_CASE;",
    FOR: "FOR i := 1 TO 10 DO\n  ¤\nEND_FOR;",
    WHILE: "WHILE ¤ DO\n  \nEND_WHILE;",
    TONR: "T1.PRE := 3000;\nT1.TimerEnable := ¤;\nTONR(T1);",
    TOFR: "T2.PRE := 3000;\nT2.TimerEnable := ¤;\nTOFR(T2);",
    RTOR: "T3.PRE := 3000;\nT3.TimerEnable := ¤;\nT3.Reset := 0;\nRTOR(T3);",
    CTUD: "C1.PRE := 10;\nC1.CUEnable := ¤;\nC1.Reset := 0;\nCTUD(C1);",
    OSRI: "OS1.InputBit := ¤;\nOSRI(OS1);",
    ":=": " := ¤;",
    "//": "// ¤",
  };

  class StEditor {
    constructor(o) {
      this.el = o.el; this.props = o.props; this.tags = o.tags; this.onAendring = o.onAendring;
      this.kilde = { tekst: "" };
      this.fejl = [];
      this.fortryd = []; this.gentag = [];
      this.valgt = { type: "ingen" };
      this.el.innerHTML = `<div class="st-ed">
        <div class="st-gutter" aria-hidden="true"></div>
        <div class="st-omr"><pre class="st-hl" aria-hidden="true"></pre><textarea class="st-tekst" spellcheck="false" autocomplete="off" autocapitalize="off" wrap="off" aria-label="Structured Text"></textarea></div>
        <div class="st-live" aria-hidden="true"></div></div>`;
      this.ta = this.el.querySelector("textarea");
      this.hl = this.el.querySelector(".st-hl");
      this.gutter = this.el.querySelector(".st-gutter");
      this.liveEl = this.el.querySelector(".st-live");
      this.sidstGemt = 0;
      this.ta.addEventListener("input", () => this.input());
      this.ta.addEventListener("keydown", e => { if (this.tast(e)) e.preventDefault(); e.stopPropagation(); });
      this.tik = 0;
    }
    saet(kilde) {
      this.kilde = { tekst: (kilde && kilde.tekst) || "" };
      this.fortryd = []; this.gentag = [];
      this.tegn();
    }
    gem() { this.fortryd.push(this.kilde.tekst); if (this.fortryd.length > 200) this.fortryd.shift(); this.gentag = []; }
    aendret() { this.onAendring(this.kilde); this.tegn(); }
    input() {
      const nu = Date.now(), ny = this.ta.value, gl = this.kilde.tekst;
      // Et fortryd-punkt pr. "ord": efter en pause eller ved linjeskift
      if (nu - this.sidstGemt > 900 || /\n/.test(ny.slice(this.ta.selectionStart - 1, this.ta.selectionStart))) { this.fortryd.push(gl); this.gentag = []; }
      this.sidstGemt = nu;
      this.kilde = { tekst: ny };
      this.tegnHl();
      clearTimeout(this.vent);
      this.vent = setTimeout(() => this.onAendring(this.kilde), 250);
    }
    fortrydEn() { if (!this.fortryd.length) return; this.gentag.push(this.kilde.tekst); this.kilde = { tekst: this.fortryd.pop() }; this.aendret(); }
    gentagEn() { if (!this.gentag.length) return; this.fortryd.push(this.kilde.tekst); this.kilde = { tekst: this.gentag.pop() }; this.aendret(); }

    tast(e) {
      if (e.target !== this.ta) return false;
      const ctrl = e.ctrlKey || e.metaKey;
      if (ctrl && e.key.toLowerCase() === "z" && !e.shiftKey) { this.fortrydEn(); return true; }
      if (ctrl && (e.key.toLowerCase() === "y" || (e.key.toLowerCase() === "z" && e.shiftKey))) { this.gentagEn(); return true; }
      if (e.key === "Tab" && !e.shiftKey && !ctrl && !e.altKey) { this.skriv("  "); return true; }
      if (e.key === "Enter" && !ctrl && !e.altKey) {
        let v = this.ta.value, p = this.ta.selectionStart;
        let ls = v.lastIndexOf("\n", p - 1) + 1;
        let linje = v.slice(ls, p);
        // ELSIF, ELSE, END_IF osv. rykkes ind på linje med den sætning, de hører til
        if (/^\s*(ELSIF|ELSE|END_\w+|UNTIL)\b/i.test(linje)) {
          const før = v.slice(0, Math.max(0, ls - 1)).split("\n").reverse().find(x => x.trim());
          const fi = før ? /^\s*/.exec(før)[0].length : 0, ci = /^\s*/.exec(linje)[0].length;
          if (ci >= 2 && fi >= ci) {
            this.ta.setRangeText("", ls, ls + 2, "preserve");
            this.ta.selectionStart = this.ta.selectionEnd = p - 2;
            v = this.ta.value; p -= 2; linje = v.slice(ls, p);
          }
        }
        let ind = /^\s*/.exec(linje)[0];
        if (/^\s*(IF|ELSIF|ELSE|CASE|FOR|WHILE|REPEAT)\b/i.test(linje) && !/END_\w+\s*;?\s*$/i.test(linje) || /^\s*-?\d+(\.\.\d+)?(\s*,\s*-?\d+)*\s*:\s*(\/\/.*)?$/.test(linje)) ind += "  ";
        this.skriv("\n" + ind);
        return true;
      }
      return false;
    }
    // Indsæt tekst ved markøren (kan fortrydes)
    skriv(t, markør) {
      const ta = this.ta, a = ta.selectionStart, b = ta.selectionEnd;
      this.fortryd.push(this.kilde.tekst); this.gentag = []; this.sidstGemt = Date.now();
      ta.setRangeText(t, a, b, "end");
      if (markør != null) ta.selectionStart = ta.selectionEnd = a + markør;
      this.kilde = { tekst: ta.value };
      this.tegnHl();
      clearTimeout(this.vent);
      this.vent = setTimeout(() => this.onAendring(this.kilde), 150);
    }
    indsaet(op) {
      let s = SKABELON[op];
      if (!s) return;
      const ta = this.ta, v = ta.value, p = ta.selectionStart;
      const linjeStart = v.lastIndexOf("\n", p - 1) + 1;
      const ind = /^\s*/.exec(v.slice(linjeStart, p))[0];
      const tom = !v.slice(linjeStart, v.indexOf("\n", p) < 0 ? v.length : v.indexOf("\n", p)).trim();
      if (op !== ":=" && op !== "//") {
        s = s.replace(/\n/g, "\n" + ind);
        if (!tom) { ta.selectionStart = ta.selectionEnd = v.indexOf("\n", p) < 0 ? v.length : v.indexOf("\n", p); s = "\n" + ind + s; }
      }
      const m = s.indexOf("¤");
      ta.focus();
      this.skriv(s.replace("¤", ""), m);
    }

    /* ---------- Tegning ---------- */
    tegn() {
      if (this.ta.value !== this.kilde.tekst) {
        const p = this.ta.selectionStart;
        this.ta.value = this.kilde.tekst;
        try { this.ta.selectionStart = this.ta.selectionEnd = Math.min(p, this.ta.value.length); } catch (e) {}
      }
      if (this.props && !this.el.hidden) this.props.innerHTML = `<div class="st-tip">Skriv dit program i ST herunder. Nye navn oprettes som tags, og typen gættes ud fra brugen (fx bliver <code>SP := 60.0;</code> en REAL). Værdierne til højre viser live, hvad tagsene i hver linje er.</div>`;
      this.tegnHl();
    }
    tegnHl() {
      const t = this.kilde.tekst;
      const tk = PLC.st.lex(t);
      let html = "", sidst = 0;
      for (const x of tk) {
        if (x.t === "eof") break;
        html += esc(t.slice(sidst, x.pos));
        const raa = esc(t.slice(x.pos, x.slut));
        const st = String(x.v).toUpperCase();
        const kl = x.t === "kom" ? "k-kom" : x.t === "kw" ? (["AND", "OR", "XOR", "NOT", "MOD"].includes(x.v) ? "k-op" : ["TRUE", "FALSE"].includes(x.v) ? "k-tal" : "k-kw")
          : x.t === "tal" ? "k-tal" : x.t === "id" ? (PLC.st.KALD.includes(st) || PLC.st.FUNKTIONER[st] ? "k-fb" : "k-tag") : x.t === "ukendt" ? "k-fejl" : "";
        html += kl ? `<span class="${kl}">${raa}</span>` : raa;
        sidst = x.slut;
      }
      html += esc(t.slice(sidst)) + "\n";
      const linjer = t.split("\n");
      const fejlL = new Map();
      for (const f of this.fejl || []) if (f.linje) fejlL.set(f.linje, (fejlL.has(f.linje) ? fejlL.get(f.linje) + "\n" : "") + f.tekst);
      // Fejllinjer får en rød baggrund i den farvede kopi
      const dele = html.split("\n");
      this.hl.innerHTML = dele.map((d, i) => fejlL.has(i + 1) ? `<span class="st-fejllinje">${d || " "}</span>` : d).join("\n");
      this.gutter.innerHTML = linjer.map((_, i) => fejlL.has(i + 1) ? `<span class="fejl" title="${esc(fejlL.get(i + 1))}">${i + 1}</span>` : `<span>${i + 1}</span>`).join("");
      // Tags pr. linje til live-kolonnen
      this.linjeTags = linjer.map(() => []);
      tk.forEach((x, i) => {
        if (x.t !== "id") return;
        const n = tk[i + 1];
        if (n && n.v === "(") return;
        const l = this.linjeTags[x.linje - 1];
        if (l && l.length < 3 && !l.includes(x.v)) l.push(x.v);
      });
      this.ta.style.height = "0px";
      const h = Math.max(this.ta.scrollHeight, linjer.length * 20 + 16, 260);
      this.ta.style.height = h + "px";
      this.ta.style.width = "0px";
      this.ta.style.width = Math.max(this.ta.scrollWidth, this.el.querySelector(".st-omr").clientWidth) + "px";
      this.live(true);
    }
    live(nu) {
      if (!nu && ++this.tik % 6) return;
      const tags = this.tags();
      const vis = navn => {
        const r = tags.ref(navn);
        if (r.fejl) return "";
        let v = tags.laes(r);
        if (typeof v === "object") return "";
        const bool = r.type === "BOOL";
        const txt = bool ? String(v) : r.type === "REAL" ? (Math.round(v * 100) / 100).toString().replace(".", ",") : String(v);
        return `<span class="lv${bool && v ? " til" : ""}"><i>${esc(navn)}</i>${txt}</span>`;
      };
      const h = (this.linjeTags || []).map(l => `<div>${l.map(vis).join("")}</div>`).join("");
      if (h !== this.sidstLive) { this.liveEl.innerHTML = h; this.sidstLive = h; }
    }
  }

  PLC.StEditor = StEditor;
})(window);
