/* Maskinenoter PLC-simulator: kasseanlægget (eksamensopgaven 2024, kasse-flow gennem maskinen).
   Tre transportbånd Q100, Q101 og Q102 med motorerne M100-M102, to skubbecylindere M200 og M201
   (5/2-ventiler K200 og K201 med fjeder retur, endestopfølere B200_1/B200_2 og B201_1/B201_2),
   nærhedsfølerne B100-B103, en kasserejser ved position A og fyldning med en melpose ved position B. */
(function (root) {
  "use strict";
  const PLC = root.PLC;

  const KNAPPER = [
    { navn: "Stop",  kode: "S0", tekst: "Stop",  farve: "roed", nc: true },
    { navn: "Start", kode: "S1", tekst: "Start", farve: "groen" },
  ];
  // Båndene. Hvert bånd har sin egen position (0-100 % af båndet), og xy() giver kassens midtpunkt i tegningen.
  const B = [
    { navn: "Q100", motor: "M100", fart: 22, afstand: 12, xy: p => [215 + 2.3 * p, 78] },
    { navn: "Q101", motor: "M101", fart: 20, afstand: 9,  xy: p => [427 - 3.1 * p, 148] },
    { navn: "Q102", motor: "M102", fart: 18, afstand: 26, xy: p => [148, 218 + 0.55 * p] },
  ];
  const SLAG = 70;            // cylindrenes slaglængde i tegningen (px)
  const CYL_TID = 700;        // ms for et helt slag
  const KASSE = 26;

  class KasseAnlaeg {
    constructor(el) {
      this.el = el;
      this.io = PLC.niveauer.KASSE_IO;
      this.autoFoed = true;
      this.nulstil();
      this.byg();
    }
    nulstil() {
      this.trykket = new Set();
      this.kasser = [];           // { b: 0|1|2, p, dy, fyld, id }
      this.cyl = [0, 0];          // M200, M201: 0 = hjemme, 1 = fremme
      this.baandPos = [0, 0, 0];  // til båndets mønster
      this.ud = {};
      this.foedTid = 0;
      this.endestop = 0;
      this.leveret = 0; this.tomme = 0;
      this.nr = 0;
    }
    foelere() {
      const paa = (b, fra, til) => this.kasser.some(k => k.b === b && k.dy < 20 && k.p >= fra && k.p <= til);
      return {
        B100: paa(0, 0, 12), B101: paa(0, 88, 100), B102: paa(1, 88, 100), B103: paa(2, 140, 152),
      };
    }
    indgange() {
      const f = this.foelere();
      return {
        Start: +this.trykket.has("Start"),
        Stop: this.trykket.has("Stop") ? 0 : 1,
        B100: +f.B100, B101: +f.B101, B102: +f.B102, B103: +f.B103,
        B200_1: this.cyl[0] <= 0.02 ? 1 : 0, B200_2: this.cyl[0] >= 0.98 ? 1 : 0,
        B201_1: this.cyl[1] <= 0.02 ? 1 : 0, B201_2: this.cyl[1] >= 0.98 ? 1 : 0,
      };
    }
    nyKasse() {
      if (this.kasser.some(k => k.b === 0 && k.p < B[0].afstand + 2)) return;
      this.kasser.push({ b: 0, p: 0, dy: 0, fyld: 0, id: ++this.nr });
    }
    trin(dt, ud) {
      this.ud = ud;
      const s = dt / 1000;
      // Cylindrene: 5/2-ventil med fjeder retur. Signal 1 = frem, 0 = retur.
      ["K200", "K201"].forEach((v, i) => {
        const maal = ud[v] ? 1 : 0;
        this.cyl[i] += Math.sign(maal - this.cyl[i]) * Math.min(Math.abs(maal - this.cyl[i]), dt / CYL_TID);
      });
      // Båndene flytter de kasser, der ligger på dem (og ikke er skubbet halvt af)
      B.forEach((b, i) => {
        if (!ud[b.motor]) return;
        this.baandPos[i] += b.fart * s;
        const paa = this.kasser.filter(k => k.b === i && k.dy < 8).sort((a, c) => c.p - a.p);
        let foran = Infinity;
        for (const k of paa) {
          const maks = i === 2 ? Infinity : 100;
          k.p = Math.min(k.p + b.fart * s, maks, foran - b.afstand);
          foran = k.p;
        }
      });
      // Fyldning ved position B: kassen står stille for enden af Q100
      for (const k of this.kasser) if (k.b === 0 && k.p >= 85 && k.dy === 0 && !ud.M100) k.fyld = Math.min(1, k.fyld + s / 5);
      // Cylindrene skubber kassen for enden af båndet over på næste bånd
      [[0, 0, 1], [1, 1, 2]].forEach(([c, fra, til]) => {
        for (const k of this.kasser) {
          if (k.b !== fra || k.p < 80) continue;
          k.dy = Math.max(k.dy, this.cyl[c] * SLAG);
          if (k.dy >= SLAG * 0.9) {
            const [x] = B[fra].xy(k.p);
            k.b = til; k.dy = 0;
            k.p = til === 1 ? Math.max(0, (427 - x) / 3.1) : 0;
          }
        }
      });
      // Kassen kører af enden af Q102
      for (const k of this.kasser.filter(k => k.b === 2 && k.p > 152)) {
        if (k.fyld >= 1) this.leveret++; else this.tomme++;
        this.kasser.splice(this.kasser.indexOf(k), 1);
      }
      // Kasserejseren lægger en ny kasse ved A, når anlægget er i drift, og Q100 er tomt
      if (this.autoFoed && ud.Drift && !this.kasser.some(k => k.b === 0)) {
        this.foedTid += s;
        if (this.foedTid > 1) { this.nyKasse(); this.foedTid = 0; }
      } else this.foedTid = 0;
      if (ud.M100 && this.kasser.some(k => k.b === 0 && k.p >= 100)) this.endestop += s; else this.endestop = Math.max(0, this.endestop - s);
    }

    /* ---------- Tegning ---------- */
    byg() {
      const knap = k => `<div class="knap-hus"><button type="button" class="tryk ${k.farve}" data-knap="${k.navn}" aria-label="${k.kode} ${k.tekst}"></button>
        <span class="skilt"><b>${k.kode}</b> ${k.tekst}${k.nc ? ' <i>NC</i>' : ""}</span></div>`;
      const dig = r => this.io.filter(s => s.retning === r).map(s => `<span class="led" data-io="${s.navn}" title="${s.adresse} · ${s.navn}"><i></i>${s.adresse.split(".").pop()}</span>`).join("");
      const baand = (x, y, w, h, navn, lodret) => `
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="kb-krop"/>
        <line ${lodret ? `x1="${x + w / 2}" x2="${x + w / 2}" y1="${y + 4}" y2="${y + h - 4}"` : `x1="${x + 4}" x2="${x + w - 4}" y1="${y + h / 2}" y2="${y + h / 2}"`} class="kb-moenster" data-moenster="${navn}"/>
        <text ${lodret ? `x="${x - 8}" y="${y + 60}" text-anchor="end"` : `x="${x + w / 2}" y="${y + h + 13}" text-anchor="middle"`} class="mrk">${navn}</text>`;
      const motor = (x, y, navn) => `<g transform="translate(${x} ${y})"><circle r="11" class="kb-motor" data-motor="${navn}"/><text y="4" class="kb-motor-t" text-anchor="middle">M</text></g><text x="${x}" y="${y + 24}" class="mrk lille" text-anchor="middle">${navn}</text>`;
      const foeler = (x, y, navn, tx, ty, anker) => `<circle cx="${x}" cy="${y}" r="6" class="oeje" data-foeler="${navn}"/><text x="${tx}" y="${ty}" class="mrk lille" text-anchor="${anker || "middle"}">${navn}</text>`;
      const cylinder = (x, y, navn, ventil, i) => `
        <rect x="${x - 9}" y="${y}" width="18" height="40" rx="2" class="kb-cyl"/>
        <rect x="${x - 3}" y="${y + 40}" width="6" height="16" class="kb-stang" data-stang="${i}"/>
        <rect x="${x - 13}" y="${y + 56}" width="26" height="5" rx="1" class="kb-stang" data-plade="${i}"/>
        <circle cx="${x - 16}" cy="${y + 6}" r="4" class="oeje" data-foeler="${navn}_1"/><text x="${x - 23}" y="${y + 9}" class="mrk lille" text-anchor="end">${navn.replace("M", "B")}.1</text>
        <circle cx="${x - 16}" cy="${y + 34}" r="4" class="oeje" data-foeler="${navn}_2"/><text x="${x - 23}" y="${y + 37}" class="mrk lille" text-anchor="end">${navn.replace("M", "B")}.2</text>
        ${i === 0 ? `<text x="${x + 14}" y="${y + 14}" class="mrk">-${navn}</text><text x="${x + 14}" y="${y + 27}" class="mrk lille" data-ventil-t="${ventil}">${ventil} 0</text>`
          : `<text x="${x - 12}" y="${y + 50}" class="mrk lille" text-anchor="end">-${navn} · <tspan data-ventil-t="${ventil}">${ventil} 0</tspan></text>`}`;
      this.el.innerHTML = `
      <div class="rack">
        <div class="rack-mod cpu"><b>CPU</b><span class="led run" data-run><i></i>RUN</span><span class="led ok"><i></i>OK</span></div>
        <div class="rack-mod"><b>Local:1 · DI</b><div class="leds">${dig("ind")}</div></div>
        <div class="rack-mod"><b>Local:2 · DO</b><div class="leds">${dig("ud")}</div></div>
      </div>
      <div class="panel-front">
        <div class="panel-titel">Betjeningspanel</div>
        <div class="lamper"><div class="lampe-hus"><span class="lampe groen" data-lampe="Drift"></span><span class="skilt"><b>H1</b> Drift</span></div>
          ${KNAPPER.map(knap).join("")}</div>
      </div>
      <div class="baand-hus">
        <svg class="baand kb" viewBox="56 0 444 330" role="img" aria-label="Kasseanlæg med tre transportbånd og to skubbecylindere">
          <!-- Kasserejser ved position A -->
          <rect x="170" y="58" width="28" height="40" rx="3" class="kb-rejser"><title>Kasserejser</title></rect>
          <text x="215" y="50" class="mrk" text-anchor="middle">A · kasserejser</text>
          ${baand(200, 60, 260, 36, "Q100")}
          ${baand(90, 130, 370, 36, "Q101")}
          ${baand(128, 194, 40, 114, "Q102", true)}
          ${motor(474, 78, "M100")}${motor(474, 148, "M101")}${motor(192, 214, "M102")}
          ${foeler(215, 104, "B100", 215, 118)}
          ${foeler(438, 104, "B101", 438, 120)}
          ${foeler(132, 174, "B102", 120, 188, "end")}
          ${foeler(178, 297, "B103", 188, 300, "start")}
          <text x="460" y="120" class="mrk">B</text>
          <text x="120" y="318" class="mrk" text-anchor="end">C</text>
          ${cylinder(427, 4, "M200", "K200", 0)}
          ${cylinder(148, 74, "M201", "K201", 1)}
          <g data-kasser></g>
          <text x="492" y="322" text-anchor="end" class="mrk" data-leveret></text>
        </svg>
        <div class="baand-knapper">
          <label><input type="checkbox" data-auto ${this.autoFoed ? "checked" : ""}> Kasserejser automatisk (i Drift)</label>
          <button type="button" data-ny-kasse>Læg kasse ved A</button>
          <button type="button" data-ryd>Ryd båndene</button>
        </div>
      </div>
      <div class="advarsel" data-advarsel hidden></div>`;

      const $ = s => this.el.querySelector(s);
      this.dom = {
        lamper: [...this.el.querySelectorAll("[data-lampe]")], leds: [...this.el.querySelectorAll("[data-io]")], run: $("[data-run]"),
        knapper: [...this.el.querySelectorAll("[data-knap]")], foelere: [...this.el.querySelectorAll("[data-foeler]")],
        motorer: [...this.el.querySelectorAll("[data-motor]")], moenstre: [...this.el.querySelectorAll("[data-moenster]")],
        stang: [...this.el.querySelectorAll("[data-stang]")], plade: [...this.el.querySelectorAll("[data-plade]")],
        ventilT: [...this.el.querySelectorAll("[data-ventil-t]")], kasser: $("[data-kasser]"), leveret: $("[data-leveret]"), advarsel: $("[data-advarsel]"),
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
      $("[data-auto]").addEventListener("change", e => { this.autoFoed = e.target.checked; });
      $("[data-ny-kasse]").addEventListener("click", () => this.nyKasse());
      $("[data-ryd]").addEventListener("click", () => { this.kasser = []; this.leveret = 0; this.tomme = 0; });
    }
    tegn(c) {
      const ud = this.ud || {}, ind = this.indgange(), d = this.dom;
      for (const l of d.lamper) l.classList.toggle("til", !!ud[l.dataset.lampe]);
      for (const l of d.leds) { const n = l.dataset.io; l.classList.toggle("til", !!(n in ind ? ind[n] : ud[n])); }
      d.run.classList.toggle("til", !!(c && c.koerer));
      for (const b of d.knapper) b.classList.toggle("nede", this.trykket.has(b.dataset.knap));
      for (const f of d.foelere) { const n = f.dataset.foeler.replace("M", "B"); f.classList.toggle("til", !!ind[n]); }
      for (const m of d.motorer) m.classList.toggle("til", !!ud[m.dataset.motor]);
      d.moenstre.forEach((m, i) => m.style.strokeDashoffset = String(-(this.baandPos[i] * [2.3, -3.1, 0.55][i]).toFixed(1) % 16));
      this.cyl.forEach((v, i) => {
        const y0 = i === 0 ? 4 : 74;
        d.stang[i].setAttribute("height", (16 + v * SLAG).toFixed(1));
        d.plade[i].setAttribute("y", (y0 + 56 + v * SLAG).toFixed(1));
        d.ventilT[i].textContent = (i === 0 ? "K200 " : "K201 ") + (ud[i === 0 ? "K200" : "K201"] ? 1 : 0);
      });
      d.kasser.innerHTML = this.kasser.map(k => {
        const [x, y] = B[k.b].xy(k.p), yy = y + k.dy, h = KASSE * 0.7 * k.fyld;
        return `<g transform="translate(${(x - KASSE / 2).toFixed(1)} ${(yy - KASSE / 2).toFixed(1)})"><rect width="${KASSE}" height="${KASSE}" rx="2" class="kasse"/>
          ${k.fyld > 0 ? `<rect x="5" y="${(KASSE - 4 - h).toFixed(1)}" width="${KASSE - 10}" height="${h.toFixed(1)}" rx="3" class="kb-pose"/>` : ""}</g>`;
      }).join("");
      d.leveret.textContent = `Fyldte kasser ved C: ${this.leveret}` + (this.tomme ? ` · tomme: ${this.tomme}` : "");
      let adv = "";
      if (this.endestop > 1.5) adv = "Q100 kører, men kassen står mod endestoppet ved B. Båndet skal stoppe, når B101 melder kassen.";
      else if (this.tomme) adv = "En kasse er kørt af båndet ved C uden at være fyldt. Kassen skal stå stille i 5 s ved B, før den skubbes over.";
      d.advarsel.hidden = !adv;
      d.advarsel.textContent = adv;
    }
  }

  PLC.KasseAnlaeg = KasseAnlaeg;
})(window);
