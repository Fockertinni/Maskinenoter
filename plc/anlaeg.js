/* Maskinenoter PLC-simulator: motoranlægget.
   Betjeningspanel (S0-S5), lamper og horn, tavle (F2 termorelæ, Q1 motorværn, K1/K2) og et transportbånd
   med motor M1, kasser og fotocellen B1. Anlægget læser PLC'ens udgange og giver indgangene tilbage. */
(function (root) {
  "use strict";
  const PLC = root.PLC;

  const KNAPPER = [
    { navn: "Stop_PB",  kode: "S0", tekst: "Stop",      farve: "roed",  nc: true },
    { navn: "Start_PB", kode: "S1", tekst: "Start",     farve: "groen" },
    { navn: "Rev_PB",   kode: "S2", tekst: "Bak",       farve: "sort" },
    { navn: "Reset_PB", kode: "S3", tekst: "Reset",     farve: "blaa" },
    { navn: "Test_PB",  kode: "S4", tekst: "Lampetest", farve: "hvid" },
  ];
  const LAMPER = [
    { navn: "Lamp_Run",   kode: "H1", tekst: "Drift",   farve: "groen" },
    { navn: "Lamp_Fault", kode: "H2", tekst: "Fejl",    farve: "roed" },
    { navn: "Lamp_Info",  kode: "H3", tekst: "Info",    farve: "gul" },
  ];
  const BAAND = { x0: 46, x1: 470, y: 96 }, OEJE_X = 330, KASSE_B = 34;

  class MotorAnlaeg {
    constructor(el) {
      this.el = el;
      this.io = PLC.niveauer.MOTOR_IO;
      this.nulstil();
      this.byg();
    }
    nulstil() {
      this.trykket = new Set();
      this.klar = false;
      this.f2 = false;          // termorelæ udløst
      this.q1 = false;          // motorværn udløst (kortslutning)
      this.fart = 0;            // -1 .. 1
      this.belte = 0;           // båndets position (til mønsteret)
      this.kasser = [];
      this.sidenKasse = 999;
      this.autoKasser = this.autoKasser !== false;
      this.varme = 0;           // sekunder motoren har kørt med udløst termorelæ
      this.ud = {};
      this.leveret = 0;
    }
    indgange() {
      const blok = this.kasser.some(k => k.x <= OEJE_X && k.x + KASSE_B >= OEJE_X);
      return {
        Stop_PB: this.trykket.has("Stop_PB") ? 0 : 1,
        Start_PB: +this.trykket.has("Start_PB"),
        Rev_PB: +this.trykket.has("Rev_PB"),
        Reset_PB: +this.trykket.has("Reset_PB"),
        Test_PB: +this.trykket.has("Test_PB"),
        Klar_SW: this.klar ? 1 : 0,
        Motor_OL: this.f2 ? 0 : 1,
        Box_Eye: blok ? 1 : 0,
      };
    }
    trin(dt, ud) {
      this.ud = ud;
      const s = dt / 1000;
      if (ud.Motor_K1 && ud.Motor_K2 && !this.q1) this.q1 = true;   // to faser kortsluttet: motorværnet slår fra
      const maal = this.q1 ? 0 : ud.Motor_K1 && !ud.Motor_K2 ? 1 : ud.Motor_K2 && !ud.Motor_K1 ? -1 : 0;
      const d = maal - this.fart, max = 2.2 * s;
      this.fart += Math.max(-max, Math.min(max, d));
      if (Math.abs(this.fart) < 0.002 && maal === 0) this.fart = 0;
      const v = this.fart * 80 * s;   // px pr. trin
      this.belte += v;
      for (const k of this.kasser) k.x += v;
      this.kasser = this.kasser.filter(k => {
        if (k.x > BAAND.x1 + 6) { this.leveret++; return false; }
        return k.x + KASSE_B > BAAND.x0 - 10;
      });
      if (this.autoKasser && this.fart > 0.05) {
        this.sidenKasse += v;
        if (this.sidenKasse > 120 && !this.kasser.some(k => k.x < BAAND.x0 + KASSE_B + 8)) { this.kasser.push({ x: BAAND.x0 }); this.sidenKasse = 0; }
      }
      if (this.f2 && Math.abs(this.fart) > 0.2) this.varme += s; else this.varme = Math.max(0, this.varme - s);
    }
    lægKasse() {
      if (!this.kasser.some(k => k.x < BAAND.x0 + KASSE_B + 4)) this.kasser.push({ x: BAAND.x0 });
    }

    /* ---------- Tegning ---------- */
    byg() {
      const knap = k => `<div class="knap-hus"><button type="button" class="tryk ${k.farve}" data-knap="${k.navn}" aria-label="${k.kode} ${k.tekst}"></button>
        <span class="skilt"><b>${k.kode}</b> ${k.tekst}${k.nc ? ' <i>NC</i>' : ""}</span></div>`;
      const lampe = l => `<div class="lampe-hus"><span class="lampe ${l.farve}" data-lampe="${l.navn}"></span><span class="skilt"><b>${l.kode}</b> ${l.tekst}</span></div>`;
      const ioLed = r => this.io.filter(s => s.retning === r).map((s, i) => `<span class="led" data-io="${s.navn}" title="${s.adresse} · ${s.navn}"><i></i>${i}</span>`).join("");
      this.el.innerHTML = `
      <div class="rack">
        <div class="rack-mod cpu"><b>CPU</b><span class="led run" data-run><i></i>RUN</span><span class="led ok"><i></i>OK</span></div>
        <div class="rack-mod"><b>Local:1 · DI</b><div class="leds">${ioLed("ind")}</div></div>
        <div class="rack-mod"><b>Local:2 · DO</b><div class="leds">${ioLed("ud")}</div></div>
      </div>
      <div class="panel-front">
        <div class="panel-titel">Betjeningspanel</div>
        <div class="lamper">${LAMPER.map(lampe).join("")}
          <div class="lampe-hus"><span class="horn" data-lampe="Horn"><svg viewBox="0 0 40 28"><path class="horn-krop" d="M4 10h7l10-7v22l-10-7H4z"/><path class="horn-lyd" d="M26 8q4 6 0 12M30 4q8 10 0 20"/></svg></span><span class="skilt"><b>P1</b> Horn</span></div>
        </div>
        <div class="knapper">${KNAPPER.map(knap).join("")}
          <div class="knap-hus"><button type="button" class="noegle" data-noegle aria-label="S5 Driftklar"><span></span></button>
            <span class="skilt"><b>S5</b> Driftklar <i data-noegle-tekst>Fra</i></span></div>
        </div>
      </div>
      <div class="tavle">
        <div class="tavle-mod" data-mod="F2"><b>F2</b><span>Termorelæ</span><em data-f2-tekst>OK</em>
          <button type="button" data-f2="udloes">Udløs</button><button type="button" data-f2="reset">Reset</button></div>
        <div class="tavle-mod" data-mod="Q1"><b>Q1</b><span>Motorværn</span><em data-q1-tekst>Til</em>
          <button type="button" data-q1="reset">Slå til</button></div>
        <div class="tavle-mod kontaktor" data-mod="K1"><b>K1</b><span>Frem</span><em data-k="Motor_K1">Faldet</em></div>
        <div class="tavle-mod kontaktor" data-mod="K2"><b>K2</b><span>Bak</span><em data-k="Motor_K2">Faldet</em></div>
      </div>
      <div class="baand-hus">
        <svg class="baand" viewBox="0 0 500 170" role="img" aria-label="Transportbånd med motor og fotocelle">
          <defs><pattern id="baand-mønster" width="16" height="10" patternUnits="userSpaceOnUse"><path d="M0 0v10" stroke="#5b6870" stroke-width="2"/></pattern></defs>
          <line x1="${OEJE_X}" x2="${OEJE_X}" y1="24" y2="${BAAND.y + 22}" class="straale" data-straale/>
          <rect x="${OEJE_X - 9}" y="8" width="18" height="18" rx="3" class="oeje" data-oeje/>
          <text x="${OEJE_X + 14}" y="21" class="mrk">B1</text>
          <rect x="${OEJE_X - 7}" y="${BAAND.y + 22}" width="14" height="6" class="reflektor"/>
          <g data-kasser></g>
          <rect x="${BAAND.x0 - 14}" y="${BAAND.y}" width="${BAAND.x1 - BAAND.x0 + 28}" height="16" rx="8" class="baand-krop"/>
          <rect x="${BAAND.x0}" y="${BAAND.y + 1}" width="${BAAND.x1 - BAAND.x0}" height="5" fill="url(#baand-mønster)" data-baand-mønster/>
          <circle cx="${BAAND.x0 - 4}" cy="${BAAND.y + 8}" r="7" class="rulle"/><circle cx="${BAAND.x1 + 4}" cy="${BAAND.y + 8}" r="7" class="rulle"/>
          <line x1="${BAAND.x0 + 20}" x2="${BAAND.x0 + 20}" y1="${BAAND.y + 16}" y2="150" class="ben"/><line x1="${BAAND.x1 - 20}" x2="${BAAND.x1 - 20}" y1="${BAAND.y + 16}" y2="150" class="ben"/>
          <g transform="translate(${BAAND.x0 - 30} 124)">
            <rect x="0" y="0" width="58" height="34" rx="5" class="motor-krop"/>
            <circle cx="70" cy="17" r="13" class="motor-blaeser-hus"/>
            <g data-blaeser transform="translate(70 17)"><path d="M0 -11L3 0L0 11L-3 0Z M-11 0L0 3L11 0L0 -3Z" class="motor-blaeser"/></g>
            <text x="29" y="22" class="motor-tekst">M1</text>
          </g>
          <text x="${BAAND.x1}" y="164" text-anchor="end" class="mrk" data-status></text>
        </svg>
        <div class="baand-knapper">
          <label><input type="checkbox" data-auto ${this.autoKasser ? "checked" : ""}> Kasser kommer af sig selv</label>
          <button type="button" data-kasse>Læg en kasse på</button>
          <span data-leveret></span>
        </div>
      </div>
      <div class="advarsel" data-advarsel hidden></div>`;

      const $ = s => this.el.querySelector(s);
      this.dom = {
        lamper: [...this.el.querySelectorAll("[data-lampe]")],
        leds: [...this.el.querySelectorAll("[data-io]")],
        run: $("[data-run]"), knapper: [...this.el.querySelectorAll("[data-knap]")],
        noegle: $("[data-noegle]"), noegleTekst: $("[data-noegle-tekst]"),
        f2: $("[data-f2-tekst]"), q1: $("[data-q1-tekst]"), modF2: $('[data-mod="F2"]'), modQ1: $('[data-mod="Q1"]'),
        k: [...this.el.querySelectorAll("[data-k]")],
        kasser: $("[data-kasser]"), straale: $("[data-straale]"), oeje: $("[data-oeje]"),
        blaeser: $("[data-blaeser]"), moenster: $("[data-baand-mønster]"), status: $("[data-status]"),
        advarsel: $("[data-advarsel]"), leveret: $("[data-leveret]"),
      };
      // Trykknapper: holdes inde så længe musen/fingeren er nede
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
      this.dom.noegle.addEventListener("click", () => { this.klar = !this.klar; });
      this.el.querySelector('[data-f2="udloes"]').addEventListener("click", () => { this.f2 = true; });
      this.el.querySelector('[data-f2="reset"]').addEventListener("click", () => { this.f2 = false; });
      this.el.querySelector('[data-q1="reset"]').addEventListener("click", () => { this.q1 = false; });
      this.el.querySelector("[data-auto]").addEventListener("change", e => { this.autoKasser = e.target.checked; });
      this.el.querySelector("[data-kasse]").addEventListener("click", () => this.lægKasse());
    }
    tegn(c) {
      const ud = this.ud || {}, ind = this.indgange(), d = this.dom;
      for (const l of d.lamper) l.classList.toggle("til", !!ud[l.dataset.lampe]);
      for (const l of d.leds) { const n = l.dataset.io; l.classList.toggle("til", !!(n in ind ? ind[n] : ud[n])); }
      d.run.classList.toggle("til", !!(c && c.koerer));
      for (const b of d.knapper) b.classList.toggle("nede", this.trykket.has(b.dataset.knap));
      d.noegle.classList.toggle("til", this.klar);
      d.noegleTekst.textContent = this.klar ? "Til" : "Fra";
      d.f2.textContent = this.f2 ? "Udløst" : "OK";
      d.modF2.classList.toggle("fejl", this.f2);
      d.q1.textContent = this.q1 ? "Udløst" : "Til";
      d.modQ1.classList.toggle("fejl", this.q1);
      for (const k of d.k) { const t = !!ud[k.dataset.k]; k.textContent = t ? "Trukket" : "Faldet"; k.parentNode.classList.toggle("til", t); }
      d.kasser.innerHTML = this.kasser.map(k => `<g transform="translate(${k.x.toFixed(1)} ${BAAND.y - 30})"><rect width="${KASSE_B}" height="30" rx="2" class="kasse"/><path d="M0 9h${KASSE_B}M${KASSE_B / 2} 0v9" class="kasse-tape"/></g>`).join("");
      const blok = ind.Box_Eye === 1;
      d.straale.classList.toggle("brudt", blok);
      d.oeje.classList.toggle("til", blok);
      d.straale.setAttribute("y2", blok ? BAAND.y - 30 : BAAND.y + 22);
      d.moenster.setAttribute("x", (BAAND.x0 + ((this.belte % 16) + 16) % 16 - 16).toFixed(1));
      d.moenster.setAttribute("width", BAAND.x1 - BAAND.x0 + 16);
      this.vinkel = ((this.vinkel || 0) + this.fart * 24) % 360;
      d.blaeser.setAttribute("transform", `translate(70 17) rotate(${this.vinkel.toFixed(1)})`);
      d.status.textContent = this.q1 ? "M1 uden strøm (Q1 udløst)" : this.fart > 0.02 ? `M1 kører frem ${Math.round(this.fart * 100)} %` : this.fart < -0.02 ? `M1 kører baglæns ${Math.round(-this.fart * 100)} %` : "M1 står stille";
      d.leveret.textContent = this.leveret ? `${this.leveret} kasse${this.leveret > 1 ? "r" : ""} leveret` : "";
      let adv = "";
      if (this.q1) adv = "Q1 er slået fra: K1 og K2 trak samtidig, og det kortslutter to faser. Ret programmet, og slå Q1 til igen.";
      else if (this.varme > 1) adv = "Motoren kører, selvom termorelæet F2 er udløst. Den bliver overophedet! Programmet skal stoppe motoren, når Motor_OL er 0.";
      d.advarsel.hidden = !adv;
      d.advarsel.textContent = adv;
    }
  }

  PLC.MotorAnlaeg = MotorAnlaeg;
})(window);
