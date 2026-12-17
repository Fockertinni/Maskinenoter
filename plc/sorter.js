/* Maskinenoter PLC-simulator: sorteringsanlægget (eksamensopgaven 2025, sortering på transportbånd).
   Fødebånd M101 ind på et drejebord med eget transportbånd (Drejebord_Frem / Drejebord_Bak). Drejebordet
   drejer 90° med uret, når Drejebord_Drej er 1, og fjedrer tilbage, når signalet er 0 (Drejebord_Minus /
   Drejebord_Plus melder positionen). Et vision-kamera VC101 genkender emnet og melder tilbage på base tags
   VC101_Sort1-3. Emnerne forlader drejebordet ad én af tre skrånende rullebaner (OF102, OF103, OF104). */
(function (root) {
  "use strict";
  const PLC = root.PLC;

  const KNAPPER = [
    { navn: "Start", kode: "S1", tekst: "Start", farve: "groen" },
    { navn: "Stop",  kode: "S0", tekst: "Stop",  farve: "roed", nc: true },
  ];
  const C = { x: 250, y: 180 }, R = 62;        // drejebordets midte og radius
  const FOED = { x0: 52, x1: C.x - R };        // fødebåndets start og ende (x)
  const UD = [null, [1, 0], [0, -1], [0, 1]];  // retning for rullebane 1 (højre), 2 (op) og 3 (ned)
  const DREJ_TID = 1500;                       // ms for 90°
  const FART = { foed: 30, bord: 30, rulle: 42 };
  const BOKS = 22;
  const FARVE = { 1: "#3d8bfd", 2: "#f59f3a", 3: "#b07cf0" };

  class SorterAnlaeg {
    constructor(el) {
      this.el = el;
      this.io = PLC.niveauer.SORTER_IO;
      this.autoFoed = true;
      this.naeste = "tilfaeldig";
      this.nulstil();
      this.byg();
    }
    nulstil() {
      this.trykket = new Set();
      this.noedstop = false;
      this.vinkel = 0;           // 0-90°
      this.emner = [];           // { sted: "foed"|"bord"|"ud", s, u, d, bane, kat, id }
      this.ud = {};
      this.foedTid = 0;
      this.kamera = { til: false, tid: 0, meldt: false, blitz: 0 };
      this.talt = { 1: 0, 2: 0, 3: 0 }; this.forkert = 0;
      this.koll = 0;
      this.baandPos = { foed: 0, bord: 0 };
      this.nr = 0;
    }
    paaBord() { return this.emner.find(e => e.sted === "bord"); }
    indgange() {
      const b = this.paaBord(), v0 = this.vinkel < 3, v90 = this.vinkel > 87;
      const ved = (bane) => this.emner.some(e => e.sted === "ud" && e.bane === bane && e.d < 14);
      return {
        Start: +this.trykket.has("Start"),
        Stop: this.trykket.has("Stop") ? 0 : 1,
        Noedstop: this.noedstop ? 0 : 1,
        OF101: b && Math.abs(b.u) < 10 ? 1 : 0,
        OF102: (b && v0 && b.u > R - 18) || ved(1) ? 1 : 0,
        OF103: (b && v90 && b.u < -(R - 18)) || ved(2) ? 1 : 0,
        OF104: (b && v90 && b.u > R - 18) || ved(3) ? 1 : 0,
        Drejebord_Minus: v0 ? 1 : 0,
        Drejebord_Plus: v90 ? 1 : 0,
      };
    }
    nytEmne() {
      if (this.emner.some(e => e.sted === "foed" && e.s < 20) || this.emner.filter(e => e.sted === "foed").length >= 3) return;
      const kat = this.naeste === "tilfaeldig" ? 1 + Math.floor(Math.random() * 3) : +this.naeste;
      this.emner.push({ sted: "foed", s: 0, u: 0, d: 0, bane: 0, kat, id: ++this.nr });
    }
    // Vision-kameraet: læser VC101 og melder tilbage på base tags VC101_Sort1-3
    base(c, dt) {
      const til = !!c.laesBit("VC101"), k = this.kamera, b = this.paaBord();
      if (til && !k.til) { k.tid = 0; k.meldt = false; k.blitz = 0.25; }
      if (!til && k.til) for (const n of [1, 2, 3]) c.saetInd("VC101_Sort" + n, 0);
      k.til = til;
      if (til && !k.meldt) {
        k.tid += dt;
        if (k.tid >= 1000 && b && Math.abs(b.u) < 15) { c.saetInd("VC101_Sort" + b.kat, 1); k.meldt = true; }
      }
      k.blitz = Math.max(0, k.blitz - dt / 1000);
    }
    trin(dt, ud) {
      this.ud = ud;
      const s = dt / 1000;
      // Drejebordet: drejer med uret, når Drejebord_Drej er 1, ellers tilbage
      const maal = ud.Drejebord_Drej ? 90 : 0;
      this.vinkel += Math.sign(maal - this.vinkel) * Math.min(Math.abs(maal - this.vinkel), 90 * dt / DREJ_TID);
      const v0 = this.vinkel < 3, v90 = this.vinkel > 87;
      // Drejebordets bånd
      const b = this.paaBord();
      const retning = (ud.Drejebord_Frem ? 1 : 0) - (ud.Drejebord_Bak ? 1 : 0);
      if (retning) this.baandPos.bord += retning * FART.bord * s;
      if (b && retning) {
        b.u += retning * FART.bord * s;
        if (b.u > R) { if (v0) Object.assign(b, { sted: "ud", bane: 1, d: 0 }); else if (v90) Object.assign(b, { sted: "ud", bane: 3, d: 0 }); else b.u = R; }
        else if (b.u < -R) { if (v90) Object.assign(b, { sted: "ud", bane: 2, d: 0 }); else b.u = -R; }
      }
      // Fødebåndet
      this.koll = Math.max(0, this.koll - s);
      if (ud.M101) {
        this.baandPos.foed += FART.foed * s;
        let foran = Infinity;
        for (const e of this.emner.filter(e => e.sted === "foed").sort((a, c) => c.s - a.s)) {
          e.s = Math.min(e.s + FART.foed * s, foran - 19);
          if (e.s >= 100) {
            if (v0 && !this.paaBord()) Object.assign(e, { sted: "bord", u: -R + 2 });
            else { e.s = 100; if (!v0) this.koll = 2; }
          }
          foran = e.sted === "foed" ? e.s : 100 + 19;
        }
      }
      // Rullebanerne: skrå, så emnerne triller selv
      for (const e of this.emner.filter(e => e.sted === "ud")) e.d += FART.rulle * s;
      for (const e of this.emner.filter(e => e.sted === "ud" && e.d > 100)) {
        this.talt[e.bane]++; if (e.bane !== e.kat) this.forkert++;
        this.emner.splice(this.emner.indexOf(e), 1);
      }
      // Fødning: et nyt emne lægges på fødebåndet, når anlægget er i drift
      if (this.autoFoed && ud.H1) { this.foedTid += s; if (this.foedTid > 1.2) { this.nytEmne(); this.foedTid = 0; } }
    }
    xy(e) {
      if (e.sted === "foed") return [FOED.x0 + (FOED.x1 - FOED.x0) * e.s / 100, C.y];
      if (e.sted === "bord") { const a = this.vinkel * Math.PI / 180; return [C.x + e.u * Math.cos(a), C.y + e.u * Math.sin(a)]; }
      const [dx, dy] = UD[e.bane]; return [C.x + dx * (R + e.d), C.y + dy * (R + e.d)];
    }

    /* ---------- Tegning ---------- */
    byg() {
      const knap = k => `<div class="knap-hus"><button type="button" class="tryk ${k.farve}" data-knap="${k.navn}" aria-label="${k.kode} ${k.tekst}"></button>
        <span class="skilt"><b>${k.kode}</b> ${k.tekst}${k.nc ? ' <i>NC</i>' : ""}</span></div>`;
      const dig = r => this.io.filter(s => s.retning === r).map(s => `<span class="led" data-io="${s.navn}" title="${s.adresse} · ${s.navn}"><i></i>${s.adresse.split(".").pop()}</span>`).join("");
      const rulle = (x, y, w, h, lodret) => {
        let l = "";
        for (let i = 6; i < (lodret ? h : w) - 3; i += 9) l += lodret ? `<line x1="${x + 3}" x2="${x + w - 3}" y1="${y + i}" y2="${y + i}" class="sb-rulle"/>` : `<line x1="${x + i}" x2="${x + i}" y1="${y + 3}" y2="${y + h - 3}" class="sb-rulle"/>`;
        return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="kb-krop"/>${l}`;
      };
      const of = (x, y, navn, tx, ty, anker) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" rx="2" class="oeje" data-foeler="${navn}"/><text x="${tx}" y="${ty}" class="mrk lille" text-anchor="${anker || "middle"}">${navn}</text>`;
      const okt = Array.from({ length: 8 }, (_, i) => { const a = (i * 45 + 22.5) * Math.PI / 180, r = R + 10; return `${(C.x + r * Math.cos(a)).toFixed(1)},${(C.y + r * Math.sin(a)).toFixed(1)}`; }).join(" ");
      this.el.innerHTML = `
      <div class="rack">
        <div class="rack-mod cpu"><b>CPU</b><span class="led run" data-run><i></i>RUN</span><span class="led ok"><i></i>OK</span></div>
        <div class="rack-mod"><b>Local:1 · DI</b><div class="leds">${dig("ind")}</div></div>
        <div class="rack-mod"><b>Local:2 · DO</b><div class="leds">${dig("ud")}</div></div>
      </div>
      <div class="panel-front">
        <div class="panel-titel">Betjeningspanel</div>
        <div class="lamper"><div class="lampe-hus"><span class="lampe groen" data-lampe="H1"></span><span class="skilt"><b>H1</b> Driftlampe</span></div>
          ${KNAPPER.map(knap).join("")}
          <div class="knap-hus"><button type="button" class="noedstop" data-noedstop aria-label="Nødstop"><span></span></button>
            <span class="skilt"><b>Nødstop</b> <i data-noedstop-tekst>NC</i></span></div></div>
      </div>
      <div class="baand-hus">
        <svg class="baand sb" viewBox="20 4 440 352" role="img" aria-label="Sorteringsmaskine med fødebånd, drejebord og tre rullebaner">
          ${rulle(FOED.x0 - 12, C.y - 18, FOED.x1 - FOED.x0 + 12, 36)}
          <line x1="${FOED.x0 - 8}" x2="${FOED.x1 - 4}" y1="${C.y}" y2="${C.y}" class="kb-moenster" data-moenster="foed"/>
          <text x="${(FOED.x0 + FOED.x1) / 2}" y="${C.y + 32}" class="mrk" text-anchor="middle">Fødebånd (M101)</text>
          <g transform="translate(66 ${C.y - 38})"><circle r="11" class="kb-motor" data-motor="M101"/><text y="4" class="kb-motor-t" text-anchor="middle">M</text></g>
          ${rulle(C.x + R + 8, C.y - 18, 110, 36)}<text x="${C.x + R + 63}" y="${C.y + 32}" class="mrk" text-anchor="middle">Sortering 1</text>
          ${rulle(C.x - 18, 14, 36, C.y - R - 22, true)}<text x="${C.x + 24}" y="26" class="mrk">Sortering 2</text>
          ${rulle(C.x - 18, C.y + R + 8, 36, 110, true)}<text x="${C.x + 24}" y="${C.y + R + 60}" class="mrk">Sortering 3</text>
          <polygon points="${okt}" class="sb-ramme"/>
          <g data-bord>
            <circle cx="${C.x}" cy="${C.y}" r="${R}" class="sb-bord"/>
            <rect x="${C.x - R}" y="${C.y - 18}" width="${2 * R}" height="36" class="kb-krop"/>
            <line x1="${C.x - R + 4}" x2="${C.x + R - 4}" y1="${C.y}" y2="${C.y}" class="kb-moenster" data-moenster="bord"/>
            <text x="${C.x - 40}" y="${C.y - 22}" class="mrk lille" text-anchor="middle">Bak</text><text x="${C.x + 40}" y="${C.y - 22}" class="mrk lille" text-anchor="middle">Frem →</text>
          </g>
          <path d="M${C.x - 30} ${C.y - R + 8}a${R - 6} ${R - 6} 0 0 1 60 0" class="sb-pil" data-drejpil/>
          ${of(C.x + 26, C.y + 34, "OF101", C.x + 34, C.y + 46, "start")}
          ${of(C.x + R + 12, C.y - 26, "OF102", C.x + R + 22, C.y - 30, "start")}
          ${of(C.x - 30, C.y - R - 12, "OF103", C.x - 40, C.y - R - 10, "end")}
          ${of(C.x - 30, C.y + R + 12, "OF104", C.x - 40, C.y + R + 16, "end")}
          <g transform="translate(${C.x - 104} ${C.y - 78})"><rect x="-14" y="-10" width="28" height="20" rx="4" class="sb-kamera" data-kamera/><circle r="6" class="sb-linse"/></g>
          <text x="${C.x - 104}" y="${C.y - 94}" class="mrk lille" text-anchor="middle">VC101</text>
          <text x="${C.x - 104}" y="${C.y - 56}" class="mrk lille" text-anchor="middle" data-kamera-t></text>
          <circle cx="${C.x}" cy="${C.y}" r="${R + 30}" class="sb-blitz" data-blitz/>
          <text x="${C.x + R + 16}" y="${C.y + R + 6}" class="mrk lille" data-vinkel></text>
          <g data-emner></g>
          <text x="30" y="345" class="mrk" data-talt></text>
        </svg>
        <div class="baand-knapper">
          <label><input type="checkbox" data-auto ${this.autoFoed ? "checked" : ""}> Nye emner automatisk (i drift)</label>
          <label>Næste emne <select data-naeste><option value="tilfaeldig">Tilfældig</option><option value="1">Sortering 1</option><option value="2">Sortering 2</option><option value="3">Sortering 3</option></select></label>
          <button type="button" data-nyt>Læg emne på fødebåndet</button>
          <button type="button" data-ryd>Ryd anlægget</button>
        </div>
      </div>
      <div class="advarsel" data-advarsel hidden></div>`;

      const $ = s => this.el.querySelector(s);
      this.dom = {
        lamper: [...this.el.querySelectorAll("[data-lampe]")], leds: [...this.el.querySelectorAll("[data-io]")], run: $("[data-run]"),
        knapper: [...this.el.querySelectorAll("[data-knap]")], foelere: [...this.el.querySelectorAll("[data-foeler]")],
        motorer: [...this.el.querySelectorAll("[data-motor]")], moenstre: [...this.el.querySelectorAll("[data-moenster]")],
        bord: $("[data-bord]"), pil: $("[data-drejpil]"), kamera: $("[data-kamera]"), kameraT: $("[data-kamera-t]"), blitz: $("[data-blitz]"),
        vinkel: $("[data-vinkel]"), emner: $("[data-emner]"), talt: $("[data-talt]"), advarsel: $("[data-advarsel]"),
        noedstop: $("[data-noedstop]"), noedstopT: $("[data-noedstop-tekst]"),
      };
      for (const b of this.dom.knapper) {
        const navn = b.dataset.knap;
        const ned = e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) {} this.trykket.add(navn); };
        const op = () => this.trykket.delete(navn);
        b.addEventListener("pointerdown", ned);
        b.addEventListener("pointerup", op);
        b.addEventListener("pointercancel", op);
        b.addEventListener("lostpointercapture", op);
        b.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); this.trykket.add(navn); } });
        b.addEventListener("keyup", e => { if (e.key === " " || e.key === "Enter") this.trykket.delete(navn); });
        b.addEventListener("contextmenu", e => e.preventDefault());
      }
      this.dom.noedstop.addEventListener("click", () => { this.noedstop = !this.noedstop; });
      $("[data-auto]").addEventListener("change", e => { this.autoFoed = e.target.checked; });
      $("[data-naeste]").value = this.naeste;
      $("[data-naeste]").addEventListener("change", e => { this.naeste = e.target.value; });
      $("[data-nyt]").addEventListener("click", () => this.nytEmne());
      $("[data-ryd]").addEventListener("click", () => { this.emner = []; this.talt = { 1: 0, 2: 0, 3: 0 }; this.forkert = 0; });
    }
    tegn(c) {
      const ud = this.ud || {}, ind = this.indgange(), d = this.dom;
      for (const l of d.lamper) l.classList.toggle("til", !!ud[l.dataset.lampe]);
      for (const l of d.leds) { const n = l.dataset.io; l.classList.toggle("til", !!(n in ind ? ind[n] : ud[n])); }
      d.run.classList.toggle("til", !!(c && c.koerer));
      for (const b of d.knapper) b.classList.toggle("nede", this.trykket.has(b.dataset.knap));
      d.noedstop.classList.toggle("til", this.noedstop);
      d.noedstopT.textContent = this.noedstop ? "AKTIV" : "NC";
      for (const f of d.foelere) f.classList.toggle("til", !!ind[f.dataset.foeler]);
      for (const m of d.motorer) m.classList.toggle("til", !!ud[m.dataset.motor]);
      d.moenstre.forEach(m => m.style.strokeDashoffset = String(-(this.baandPos[m.dataset.moenster] % 16).toFixed(1)));
      d.bord.setAttribute("transform", `rotate(${this.vinkel.toFixed(1)} ${C.x} ${C.y})`);
      d.pil.classList.toggle("til", !!ud.Drejebord_Drej);
      d.vinkel.textContent = `${Math.round(this.vinkel)}°`;
      d.kamera.classList.toggle("til", this.kamera.til);
      d.blitz.style.opacity = (this.kamera.blitz * 2).toFixed(2);
      const sort = [1, 2, 3].find(n => c && c.laesBit("VC101_Sort" + n));
      d.kameraT.textContent = this.kamera.til ? (sort ? `Sortering ${sort}` : "Genkender ...") : "";
      d.emner.innerHTML = this.emner.map(e => {
        const [x, y] = this.xy(e);
        return `<g transform="translate(${(x - BOKS / 2).toFixed(1)} ${(y - BOKS / 2).toFixed(1)})"><rect width="${BOKS}" height="${BOKS}" rx="4" fill="${FARVE[e.kat]}" class="sb-emne"/><text x="${BOKS / 2}" y="${BOKS / 2 + 4}" class="sb-emne-t" text-anchor="middle">${e.kat}</text></g>`;
      }).join("");
      d.talt.textContent = `Sortering 1: ${this.talt[1]} · 2: ${this.talt[2]} · 3: ${this.talt[3]}` + (this.forkert ? ` · forkert: ${this.forkert}` : "");
      let adv = "";
      if (this.noedstop && (ud.M101 || ud.Drejebord_Drej || ud.Drejebord_Frem || ud.Drejebord_Bak)) adv = "Nødstoppet er aktivt, men anlægget kører stadig. Nødstop skal stoppe alt med det samme.";
      else if (this.koll) adv = "Fødebåndet kører, mens drejebordet er drejet. M101 må kun køre, når Drejebord_Minus er 1.";
      else if (this.forkert) adv = "Et emne er havnet på den forkerte rullebane. Tjek, at hver sortering drejer og kører den rigtige vej.";
      d.advarsel.hidden = !adv;
      d.advarsel.textContent = adv;
    }
  }

  PLC.SorterAnlaeg = SorterAnlaeg;
})(window);
