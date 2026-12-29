/* Emnetræk i Forbrændingsmotoranlæg. Data: data.json (emner, svar), modeller.js (tegninger), fig/ (oplæggets figurer). */
{
const { MODELLER, FIG, SPMFIG, NAVNE } = window.TRAEK;
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const bland = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const medAuth = fn => window.mnAuth ? fn(window.mnAuth) : document.addEventListener("mn-auth", e => fn(e.detail), { once: true });
let EMNER = [], FIGSTR = {};

/* ---------- det, der huskes: i browseren og på profilen (tabellen studiedata, nøgle "mn-emnetraek-forb") ----------
   vurd: spørgsmål -> ok/usikker · model: tegning -> r/f · trukket: emne -> [antal, tid] · nu: det emne, man er i gang med */
const NOEGLE = "mn-emnetraek-forb";
const tomG = () => ({ t: 0, vurd: {}, model: {}, trukket: {}, karakter: {}, minut: 10, nu: null });
let G = tomG(), bruger = null, dbTimer = null, dbKlar = false;
const laesLs = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const skrivLs = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
G = Object.assign(tomG(), laesLs(NOEGLE, {}));
function gem() {
  G.t = Date.now(); skrivLs(NOEGLE, G);
  clearTimeout(dbTimer); if (dbKlar) dbTimer = setTimeout(() => bruger.klient.from("studiedata").upsert({ bruger_id: bruger.bruger.id, noegle: "emnetraek-forb", data: G, opdateret: new Date().toISOString() }, { onConflict: "bruger_id,noegle" }).then(() => {}, () => {}), 1200);
}
function forbindDb() {
  medAuth(async a => {
    bruger = a;
    try {
      const r = await a.klient.from("studiedata").select("data").eq("noegle", "emnetraek-forb").maybeSingle();
      if (r.error) return;
      dbKlar = true;
      const d = r.data && r.data.data;
      if (d && d.t > G.t) {
        const midt = !$("v-emne").hidden || !$("v-censor").hidden, nu = G.nu;
        G = Object.assign(tomG(), d); if (midt) G.nu = nu;
        if (G.nu && !emne(G.nu.nr)) G.nu = null;
        skrivLs(NOEGLE, G); $("nEmne").hidden = !G.nu; tegnBord(); if (!$("v-overblik").hidden) tegnOverblik();
      } else if (G.t) gem();
    } catch (e) {}
  });
}

let beskedTimer;
function besked(t) { $("besked").textContent = t; $("besked").hidden = false; clearTimeout(beskedTimer); beskedTimer = setTimeout(() => $("besked").hidden = true, 3800); }

/* ---------- oplæsning ---------- */
const O = window.mnOplaes; let taler = null, koe = [], lydTil = O ? O.slaaetTil() : false;
function stilLyd() { koe = []; if (O) O.stop(); saetTaler(null); }
function saetTaler(k) { if (taler && taler.isConnected) taler.textContent = taler.dataset.tekst; taler = k; if (k) k.textContent = "Stop"; }
function stykker(t, maks) { const u = []; let b = ""; t.split(/(?<=[^\d\s][.!?:])\s+/).forEach(s => { if ((b + s).length > maks && b) { u.push(b.trim()); b = ""; } b += s + " "; }); if (b.trim()) u.push(b.trim()); return u; }
// Lange svar læses op i flere stykker, for oplæsningen tager højst 2500 tegn ad gangen
function laesOp(html, knap) {
  if (knap && taler === knap) return stilLyd();
  stilLyd(); if (!O) return;
  const d = new DOMParser().parseFromString("<body>" + html, "text/html").body;
  d.querySelectorAll("tr, li, p, pre, h3").forEach(x => x.append(". ")); d.querySelectorAll("td, th").forEach(x => x.append(", "));
  const t = O.tekstFraHtml(d.innerHTML).replace(/([.:!?,])(\s*[.,])+/g, "$1").trim();
  saetTaler(knap || null); koe = stykker(t, 1800); O.laes(koe.shift() || "");
}
if (O) O.paaTilstand(s => { if (s === "slut" && koe.length) O.laes(koe.shift()); else if (s === "slut" || s === "fejl") saetTaler(null); });
function tegnLyd() { $("lydKnap").setAttribute("aria-pressed", lydTil); $("lydKnap").textContent = "Læs op: " + (lydTil ? "til" : "fra"); }
$("lydKnap").hidden = !O;
$("lydKnap").onclick = () => { lydTil = !lydTil; O.saet(lydTil); tegnLyd(); if (!lydTil) stilLyd(); else besked("Nye spørgsmål bliver læst højt."); };
tegnLyd();

/* ---------- sider ---------- */
function vis(v) {
  if (v === "emne" && !G.nu) v = "traek";
  ["traek", "emne", "overblik", "censor"].forEach(x => $("v-" + x).hidden = x !== v);
  $("nEmne").hidden = !G.nu;
  document.querySelectorAll("nav button").forEach(b => b.dataset.gaa === (v === "censor" ? "emne" : v) ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  if (v === "traek") tegnBord(); if (v === "overblik") tegnOverblik(); if (v === "emne") tegnEmne();
  stilLyd(); scrollTo(0, 0);
}
document.querySelector("nav").onclick = e => { const b = e.target.closest("button"); if (b) vis(b.dataset.gaa); };

/* ---------- trækket ---------- */
const emne = nr => EMNER.find(e => e.nr === String(nr));
const modellerFor = nr => MODELLER.filter(m => m.nr === nr);
const emneModeller = e => MODELLER.filter(m => m.nr.split(".")[0] === e.nr);
function stat(e) {
  const v = e.spm.map(s => G.vurd[s.nr]), m = emneModeller(e);
  return { ok: v.filter(x => x === "ok").length, usikre: v.filter(x => x === "usikker").length, fejl: m.filter(x => G.model[x.id] === "f").length, n: v.length, trukket: (G.trukket[e.nr] || [0])[0] };
}
function vaegt(e) {
  const s = stat(e), sidst = Object.entries(G.trukket).sort((a, b) => b[1][1] - a[1][1]).slice(0, 5).map(x => x[0]);
  let w = 1 + 1.5 * s.usikre + s.fejl + (s.trukket ? 0 : 1);
  if (s.ok === s.n && !s.fejl) w = .35;
  return sidst[0] === e.nr ? 0 : sidst.includes(e.nr) ? w * .3 : w;
}
function traekEmne() {
  const w = EMNER.map(vaegt); let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < w.length; i++) { r -= w[i]; if (r < 0) return EMNER[i]; }
  return EMNER.find((e, i) => w[i] > 0);
}
const BAGSIDE = `<svg viewBox="0 0 50 70" aria-hidden="true"><rect x="3.5" y="3.5" width="43" height="63" rx="3" fill="#d9691c"/><rect x="6" y="6" width="38" height="58" rx="2" fill="none" stroke="#f5ead9" stroke-width=".8"/><g fill="none" stroke="#f5ead9" stroke-width="1.7" stroke-linejoin="round"><path d="M16 30V13h18v17"/><path d="M18 19h14v9H18zM18 22h14M25 28l5 17"/><circle cx="25" cy="49" r="9"/><circle cx="30" cy="45" r="1.4" fill="#f5ead9"/></g></svg>`;
function tegnBord() {
  $("bord").innerHTML = Array.from({ length: 30 }, (_, i) => `<button type="button" class="kort" style="--r:${((i * 37) % 9 - 4) * .8}deg" aria-label="Kort ${i + 1} med bagsiden op">${BAGSIDE}</button>`).join("");
  $("tid").innerHTML = [0, 5, 10, 15, 20].map(m => `<button type="button" data-m="${m}" aria-pressed="${G.minut === m}">${m ? m + " min" : "Intet ur"}</button>`).join("");
  const s = EMNER.map(stat), set = s.filter(x => x.trukket).length, usikre = s.reduce((a, x) => a + x.usikre, 0);
  $("bordInfo").textContent = set ? `Du har haft ${set} af 30 emner. ` + (usikre ? `${usikre} spørgsmål er markeret som usikre, og de emner trækkes oftere.` : "Marker spørgsmål som usikre, så trækkes de emner oftere.") : "Emner, du er usikker på, bliver trukket oftere.";
}
$("tid").onclick = e => { const b = e.target.closest("button"); if (b) { G.minut = +b.dataset.m; gem(); tegnBord(); } };
$("bord").onclick = e => {
  if (!e.target.closest(".kort") || !EMNER.length) return;
  const m = traekEmne(), l = $("kortlag");
  l.innerHTML = `<div class="trukket"><div class="vend"><span>Du har trukket emne</span><b>${m.nr}</b><strong lang="da">${esc(m.titel)}</strong><span>${m.spm.length} spørgsmål</span></div><div class="raekke"><button type="button" class="knap" id="start">${G.minut ? `Start med ${G.minut} min` : "Start"}</button><button type="button" class="knap let" id="tilbage">Læg tilbage</button></div></div>`;
  l.hidden = false; $("start").focus();
  if (lydTil) laesOp(`Du har trukket emne ${m.nr}, ${esc(m.titel)}`);
  $("start").onclick = () => { l.hidden = true; startEmne(m.nr, true); };
  $("tilbage").onclick = () => { l.hidden = true; stilLyd(); };
};
function startEmne(nr, trukket) {
  if (trukket) { const t = G.trukket[nr] || [0, 0]; G.trukket[nr] = [t[0] + 1, Date.now()]; }
  G.nu = { nr: String(nr), vist: 1, slut: trukket && G.minut ? Date.now() + G.minut * 60000 : 0 };
  UI = {}; P = null; skrivLs(PROEVE, null); gem(); vis("emne"); startUr();
  if (lydTil) laesOp(emne(nr).spm[0].q);
}
let urTimer;
function startUr() {
  clearInterval(urTimer); const u = $("ur"); if (!G.nu || !G.nu.slut) { u.hidden = true; return; }
  const tik = () => {
    const s = Math.ceil((G.nu.slut - Date.now()) / 1000);
    u.hidden = false; u.classList.toggle("lav", s <= 60); u.textContent = s > 0 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "Tiden er gået";
    if (s <= 0) { clearInterval(urTimer); if (s > -3) besked("Forberedelsestiden er gået. Svar højt nu."); }
  };
  tik(); if (G.nu.slut > Date.now()) urTimer = setInterval(tik, 500);
}
$("ur").onclick = () => { if (G.nu) { G.nu.slut = 0; gem(); } startUr(); };

/* ---------- emnet ---------- */
let UI = {};   // spørgsmålets åbne svar, blandede valg osv. for det aktuelle emne
const ui = k => UI[k] || (UI[k] = {});
function tegnEmne() {
  const e = emne(G.nu.nr);
  $("v-emne").innerHTML = `<p class="emnenr">Emne ${e.nr}</p><h1>${esc(e.titel)}</h1><div class="trin" id="trin"></div><div id="spm"></div><div id="videre"></div>`;
  for (let i = 0; i < G.nu.vist; i++) tilfoej(e, i, false);
  tegnTrin();
}
function tegnTrin() {
  const e = emne(G.nu.nr);
  $("trin").innerHTML = e.spm.map((s, i) => `<button type="button" data-i="${i}" class="${G.vurd[s.nr] || ""}" ${i < G.nu.vist ? "" : "disabled"} aria-label="Spørgsmål ${s.nr}">${i + 1}</button>`).join("");
  $("trin").onclick = v => { const b = v.target.closest("button"); if (b) $("s" + b.dataset.i).scrollIntoView({ behavior: "smooth" }); };
  const flere = G.nu.vist < e.spm.length;
  $("videre").innerHTML = flere ? `<div class="raekke videre"><button type="button" class="knap" id="naeste">Næste spørgsmål (${G.nu.vist + 1} af ${e.spm.length})</button><button type="button" class="knap let" id="alle">Vis alle</button></div>`
    : `<div class="slut"><h2>Det var alle spørgsmål i emnet</h2><p>Censor kan nu prøve dig i emnet. Du fremlægger, får ${OPF} opfølgende spørgsmål og en karakter. Censor kan ikke se dine tegninger, så forklar dem med ord.</p><div class="raekke"><button type="button" class="knap" id="tilCensor">Gå til censor</button><button type="button" class="knap let" id="nytEmne">Træk et nyt emne</button></div></div>`;
  if (flere) {
    $("naeste").onclick = () => { const i = G.nu.vist++; gem(); tilfoej(e, i, true); tegnTrin(); $("s" + i).scrollIntoView({ behavior: "smooth" }); if (lydTil) laesOp(e.spm[i].q); };
    $("alle").onclick = () => { while (G.nu.vist < e.spm.length) tilfoej(e, G.nu.vist++, true); gem(); tegnTrin(); };
  } else { $("tilCensor").onclick = aabnCensor; $("nytEmne").onclick = () => vis("traek"); }
}
const figKnap = f => `<button type="button" data-fig="${f}"><img src="fig/${f}.jpg" alt="${esc(FIG[f])}" loading="lazy"><span>${esc(FIG[f])}</span></button>`;
function tilfoej(e, i, ny) {
  const s = e.spm[i], u = ui(s.nr), a = document.createElement("article"); a.className = "sp" + (ny ? " ny" : ""); a.id = "s" + i;
  const spil = NAVNE[s.nr], figs = (SPMFIG[s.nr] || "").split(" ").filter(f => f && !(spil && spil.fig === f));
  a.innerHTML = `<div class="nr"><span>Spørgsmål ${s.nr}</span><button type="button" class="lyt" data-tekst="Læs op">Læs op</button></div><p class="q">${s.q}</p>
    ${figs.length ? `<div class="figs">${figs.map(figKnap).join("")}</div>` : ""}<div class="spil"></div><div class="modeller"></div>
    <div class="raekke videre"><button type="button" class="knap let visSvar" aria-expanded="false">Vis svar</button></div>
    <div class="svar" hidden><button type="button" class="lyt" data-tekst="Læs svaret op">Læs svaret op</button>${s.a}<p><b>Hvor sikker var du?</b></p><div class="raekke vurder"><button type="button" class="ok">Sikker</button><button type="button" class="usikker">Usikker</button></div></div>`;
  $("spm").append(a);
  a.querySelector(".nr .lyt").onclick = v => laesOp(s.q, v.currentTarget);
  a.querySelector(".svar .lyt").onclick = v => laesOp(s.a, v.currentTarget);
  const svar = a.querySelector(".svar"), vk = a.querySelector(".visSvar");
  const saetSvar = () => { svar.hidden = !u.svar; vk.textContent = u.svar ? "Skjul svar" : "Vis svar"; vk.setAttribute("aria-expanded", !!u.svar); };
  vk.onclick = () => { u.svar = !u.svar; saetSvar(); }; saetSvar();
  const vb = a.querySelectorAll(".vurder button"), saetV = () => vb.forEach(b => b.setAttribute("aria-pressed", G.vurd[s.nr] === b.className));
  vb.forEach(b => b.onclick = () => { if (G.vurd[s.nr] === b.className) delete G.vurd[s.nr]; else G.vurd[s.nr] = b.className; gem(); saetV(); tegnTrin(); }); saetV();
  if (spil) navnespil(a.querySelector(".spil"), "Sæt navne på figuren", `<div class="plade"><img src="fig/${spil.fig}.jpg" alt="${esc(FIG[spil.fig])} uden navne"></div>`, spil.felter, spil.fig);
  modellerFor(s.nr).forEach(m => { const b = document.createElement("div"); b.className = "boks"; a.querySelector(".modeller").append(b); modelboks(b, m); });
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-fig]"); if (!b) return;
  const l = $("figlag"), f = b.dataset.fig; l.className = "lag"; l.hidden = false;
  l.innerHTML = `<img src="fig/${f}.jpg" alt="${esc(FIG[f])}"><button type="button" class="knap let zoom">Zoom</button><button type="button" class="knap luk">Luk</button>`;
  l.querySelector(".luk").focus(); l.querySelector(".zoom").onclick = () => l.classList.toggle("stor");
});
$("figlag").onclick = e => { if (!e.target.closest(".zoom") && !e.target.closest("img")) $("figlag").hidden = true; };
document.addEventListener("keydown", e => { if (e.key === "Escape") { $("figlag").hidden = true; if (!$("kortlag").hidden) $("tilbage").click(); } });

/* ---------- tegn selv, og vælg så mellem tre ---------- */
const SK = "mn-emnetraek-skitser"; let skitser = laesLs(SK, {});
function malStreger(c, streger, w, h) { c.lineCap = c.lineJoin = "round"; streger.forEach(([f, p]) => { c.strokeStyle = f; c.lineWidth = w / 200; c.beginPath(); c.moveTo(p[0] * w / 1000, p[1] * h / 1000); if (p.length === 2) c.lineTo(p[0] * w / 1000 + .1, p[1] * h / 1000); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i] * w / 1000, p[i + 1] * h / 1000); c.stroke(); }); }
function skitseLaerred(id) { const k = document.createElement("canvas"); k.width = 800; k.height = 550; const c = k.getContext("2d"); c.fillStyle = "#122130"; c.fillRect(0, 0, 800, 550); malStreger(c, skitser[id], 800, 550); return k; }
const harSkitse = id => skitser[id] && skitser[id].length;
function modelboks(b, m) {
  const u = ui("m" + m.id); if (!u.trin) u.trin = 1; if (!u.orden) u.orden = bland([0, 1, 2]);
  if (u.trin === 1) {
    b.innerHTML = `<h2>Tegn selv først</h2><p>${esc(m.tegn)}</p><canvas class="tavle" aria-label="Tegnefelt"></canvas>
      <div class="raekke">${["#eef2f6", "#f08a5a", "#5ea2ff"].map((f, i) => `<button type="button" class="farve" style="--f:${f}" data-f="${f}" aria-pressed="${!i}" aria-label="${["Hvid", "Orange", "Blå"][i]} pen"></button>`).join("")}<button type="button" class="knap let fortryd">Fortryd</button><button type="button" class="knap let ryd">Ryd</button></div>
      <div class="raekke"><button type="button" class="knap valgKnap">Vis de tre muligheder</button></div>`;
    tavle(b, m.id); b.querySelector(".valgKnap").onclick = () => { u.trin = 2; modelboks(b, m); b.scrollIntoView({ behavior: "smooth", block: "nearest" }); };
    return;
  }
  const min = harSkitse(m.id) ? `<div class="min"><img alt="Din tegning" src="${skitseLaerred(m.id).toDataURL()}"><span>Din tegning</span></div>` : "";
  if (u.trin === 2) {
    b.innerHTML = `<h2>${esc(m.spm)}</h2><p class="svagt">Kun én er rigtig. Tryk på den, du ville bruge.</p>${min}<div class="valg">${u.orden.map((o, i) => `<button type="button" data-o="${o}" aria-label="Tegning ${"ABC"[i]}"><span class="bogstav">${"ABC"[i]}</span>${m.v[o][0]}</button>`).join("")}</div><div class="raekke"><button type="button" class="knap let igen">Tilbage til tegnefeltet</button></div>`;
    b.querySelector(".valg").onclick = e => { const k = e.target.closest("button"); if (!k) return; u.valgt = +k.dataset.o; u.trin = 3; G.model[m.id] = u.valgt === 0 ? "r" : "f"; gem(); modelboks(b, m); };
    b.querySelector(".igen").onclick = () => { u.trin = 1; modelboks(b, m); };
    return;
  }
  const rigtig = u.valgt === 0;
  b.innerHTML = `<h2>${rigtig ? "Rigtigt valgt" : `Det rigtige er ${"ABC"[u.orden.indexOf(0)]}`}</h2><p class="svagt">${esc(m.spm)}</p>${min}<div class="valg svaret">${u.orden.map((o, i) => `<div class="vist ${o ? "" : "rigtig"} ${o === u.valgt ? "valgt" : ""}"><span class="bogstav">${"ABC"[i]}</span>${m.v[o][0]}<p><span class="dom">${o ? "Forkert" : "Rigtig"}${o === u.valgt ? ", dit valg" : ""}.</span> ${esc(m.v[o][1])}</p></div>`).join("")}</div>
    <div class="raekke"><button type="button" class="knap let igen">Prøv igen</button></div><div class="spil2"></div>`;
  b.querySelector(".igen").onclick = () => { delete UI["m" + m.id]; modelboks(b, m); };
  if (m.navne) {
    const felter = [...new DOMParser().parseFromString(m.v[0][0], "text/html").querySelectorAll(".nb")].map(g => { const [x, y, w, h] = g.dataset.r.split(",").map(Number); return [g.dataset.n, x / 3.2, y / 2.2, (x + w) / 3.2, (y + h) / 2.2]; });
    navnespil(b.querySelector(".spil2"), "Sæt navne på tegningen", `<div class="plade egen">${m.v[0][0]}</div>`, felter);
  }
}
function tavle(b, id) {
  const k = b.querySelector("canvas"), c = k.getContext("2d"); let s = skitser[id] || [], farve = "#eef2f6", nu = null;
  const mal = () => { const r = k.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); if (!r.width) return; if (k.width !== Math.round(r.width * d)) { k.width = Math.round(r.width * d); k.height = Math.round(r.height * d); } c.clearRect(0, 0, k.width, k.height); malStreger(c, s, k.width, k.height); };
  const pkt = e => { const r = k.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1000), Math.round((e.clientY - r.top) / r.height * 1000)]; };
  const husk = () => { skitser[id] = s; skrivLs(SK, skitser); };
  k.onpointerdown = e => { k.setPointerCapture(e.pointerId); nu = [farve, pkt(e)]; s.push(nu); mal(); e.preventDefault(); };
  k.onpointermove = e => { if (!nu) return; (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach(x => { const p = pkt(x), n = nu[1].length; if (Math.hypot(p[0] - nu[1][n - 2], p[1] - nu[1][n - 1]) > 4) nu[1].push(...p); }); mal(); };
  k.onpointerup = k.onpointercancel = () => { if (nu) { nu = null; husk(); } };
  b.querySelectorAll(".farve").forEach(f => f.onclick = () => { farve = f.dataset.f; b.querySelectorAll(".farve").forEach(x => x.setAttribute("aria-pressed", x === f)); });
  b.querySelector(".fortryd").onclick = () => { s.pop(); husk(); mal(); }; b.querySelector(".ryd").onclick = () => { s = []; husk(); mal(); };
  const ro = new ResizeObserver(mal); ro.observe(k);
}

/* ---------- sæt navne på: træk en brik hen på et felt, eller tryk på brikken og så på feltet ---------- */
function navnespil(b, titel, plade, felter, fig) {
  b.className = "boks navnespil";
  let sat = felter.map(() => null), valgt = null, tjekket = false; const orden = bland(felter.map((_, i) => i));
  b.innerHTML = `<h2>${titel}</h2><p class="svagt">Træk navnene hen på felterne, eller tryk på et navn og derefter på et felt.</p>${plade}<div class="brikker"></div><div class="raekke"><button type="button" class="knap tjek" disabled>Tjek navnene</button><button type="button" class="knap let forfra">Start forfra</button>${fig ? `<button type="button" class="knap let" data-fig="${fig}">Vis figuren med navne</button>` : ""}<span class="res svagt" role="status"></span></div>`;
  const p = b.querySelector(".plade"), br = b.querySelector(".brikker");
  p.insertAdjacentHTML("beforeend", felter.map((f, i) => `<button type="button" class="felt" data-i="${i}" style="left:${f[1]}%;top:${f[2]}%;width:${f[3] - f[1]}%;height:${f[4] - f[2]}%"><i></i><b>${i + 1}</b></button>`).join(""));
  const zoner = [...p.querySelectorAll(".felt")];
  const tegn = () => {
    zoner.forEach((z, i) => { const n = sat[i]; z.className = "felt" + (n == null ? "" : " fyldt") + (tjekket && n != null ? felter[n][0] === felter[i][0] ? " ok" : " nej" : ""); z.firstChild.textContent = n == null ? "" : felter[n][0]; z.setAttribute("aria-label", `Felt ${i + 1}: ${n == null ? "tomt" : felter[n][0]}`); });
    br.innerHTML = orden.map(n => { const f = sat.indexOf(n), d = tjekket && f >= 0 ? felter[n][0] === felter[f][0] ? " ok" : " nej" : ""; return `<button type="button" class="brik${f >= 0 ? " sat" : ""}${d}" data-n="${n}" aria-pressed="${valgt === n}">${f >= 0 ? `${f + 1}. ` : ""}${esc(felter[n][0])}</button>`; }).join("");
    b.querySelector(".tjek").disabled = sat.some(x => x == null);
  };
  const saet = (n, i) => { const fra = sat.indexOf(n); if (fra >= 0) sat[fra] = null; if (i != null) sat[i] = n; valgt = null; tjekket = false; b.querySelector(".res").textContent = ""; tegn(); };
  zoner.forEach((z, i) => z.onclick = () => { if (valgt != null) saet(valgt, i); else if (sat[i] != null) { valgt = sat[i]; tegn(); } });
  const naermest = (x, y) => { let bedst = null, d = 34; zoner.forEach((z, i) => { const r = z.getBoundingClientRect(), a = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)); if (a < d) { d = a; bedst = i; } }); return bedst; };
  br.onpointerdown = e => {
    const k = e.target.closest(".brik"); if (!k || e.button) return; const n = +k.dataset.n, x0 = e.clientX, y0 = e.clientY; let g = null;
    const flyt = v => { if (!g && Math.hypot(v.clientX - x0, v.clientY - y0) > 7) { g = document.createElement("div"); g.className = "brik flyver"; g.style.lineHeight = "44px"; g.textContent = felter[n][0]; document.body.append(g); } if (g) { g.style.left = v.clientX + "px"; g.style.top = v.clientY + "px"; const kant = v.clientY < 110 ? -12 : v.clientY > innerHeight - 50 ? 12 : 0; if (kant) scrollBy(0, kant); } };
    const slip = v => { removeEventListener("pointermove", flyt); removeEventListener("pointerup", slip); removeEventListener("pointercancel", slip); if (g) { g.remove(); if (v.type === "pointerup") { const i = naermest(v.clientX, v.clientY); if (i != null || sat.includes(n)) saet(n, i); } } else if (v.type === "pointerup") { valgt = valgt === n ? null : n; tegn(); } };
    addEventListener("pointermove", flyt); addEventListener("pointerup", slip); addEventListener("pointercancel", slip);
  };
  br.onkeydown = e => { const k = e.target.closest(".brik"); if (k && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); const n = +k.dataset.n; valgt = valgt === n ? null : n; tegn(); (br.querySelector(`[data-n="${n}"]`) || br).focus(); } };
  b.querySelector(".tjek").onclick = () => { tjekket = true; tegn(); const r = sat.filter((n, i) => felter[n][0] === felter[i][0]).length; b.querySelector(".res").textContent = r === felter.length ? "Alle navne sidder rigtigt." : `${r} af ${felter.length} er rigtige. Flyt de røde.`; };
  b.querySelector(".forfra").onclick = () => { sat = felter.map(() => null); valgt = null; tjekket = false; b.querySelector(".res").textContent = ""; tegn(); };
  tegn();
}

/* ---------- overblik ---------- */
let svagest = false;
function tegnOverblik() {
  const s = EMNER.map(e => ({ e, s: stat(e) })), sum = k => s.reduce((a, x) => a + x.s[k], 0), alle = sum("n");
  if (svagest) s.sort((a, b) => (b.s.usikre * 1.5 + b.s.fejl - b.s.ok * .2) - (a.s.usikre * 1.5 + a.s.fejl - a.s.ok * .2));
  $("v-overblik").innerHTML = `<h1>Overblik over de 30 emner</h1><div class="tal"><div><b>${s.filter(x => x.s.trukket).length}/30</b><span>emner trukket</span></div><div><b>${sum("ok")}</b><span>spørgsmål sikker</span></div><div><b>${sum("usikre")}</b><span>spørgsmål usikker</span></div><div><b>${alle - sum("ok") - sum("usikre")}</b><span>ikke vurderet</span></div></div>
    <div class="seg" style="width:max-content;max-width:100%"><button type="button" aria-pressed="${!svagest}">I rækkefølge</button><button type="button" aria-pressed="${svagest}">Svageste først</button></div>
    <div class="liste">${s.map(({ e, s: x }) => `<button type="button" data-nr="${e.nr}"><span class="n">${e.nr}</span><span class="t">${esc(e.titel)}</span><span class="felter">${e.spm.map(q => `<i class="${G.vurd[q.nr] || ""}"></i>`).join("")}</span><small>${[x.trukket ? `trukket ${x.trukket} ${x.trukket === 1 ? "gang" : "gange"}` : "ikke trukket", x.ok ? `${x.ok} sikker` : "", x.usikre ? `${x.usikre} usikker` : "", x.fejl ? "forkert model valgt sidst" : "", G.karakter[e.nr] ? "censor: " + esc(G.karakter[e.nr]) : ""].filter(Boolean).join(" · ")}</small></button>`).join("")}</div>
    <p class="svagt">Tryk på et emne for at åbne det uden ur.</p>`;
  $("v-overblik").querySelector(".seg").onclick = e => { const b = e.target.closest("button"); if (b) { svagest = !b.previousElementSibling ? false : true; tegnOverblik(); } };
  $("v-overblik").querySelector(".liste").onclick = e => { const b = e.target.closest("[data-nr]"); if (b) startEmne(b.dataset.nr, false); };
}

/* ---------- censor ---------- */
// Censor er Maskinmester-botten (samme tilstand som studie/mock.html): den finder selv emnet og modelsvaret i noterne ud fra nr
const PROEVE = "mn-emnetraek-proeve", OPF = 4; let P = null;   // P: { nr, h: [{rolle, tekst}], dom }
function kald(p, trin) {
  const a = window.mnAuth; if (!a || !a.klient) return Promise.reject(new Error("Du skal være logget ind for at bruge censor."));
  return a.klient.functions.invoke("maskinmester-botten", { body: { tilstand: "censor", trin, fag: "forb", nr: p.nr, historik: p.h } }).then(async r => {
    if (!r.error && r.data) return r.data;
    const c = r.error && r.error.context, d = c && typeof c.json === "function" ? await c.json().catch(() => null) : null;
    throw new Error((d && d.fejl) || (navigator.onLine ? "Censor kunne ikke svare lige nu. Prøv igen om lidt." : "Ingen forbindelse. Tjek dit net."));
  });
}
const Genkend = window.SpeechRecognition || window.webkitSpeechRecognition; let gk = null;
function stopTale() { const g = gk; gk = null; if (g) try { g.stop(); } catch (e) {} const k = $("cTal"); if (k) k.textContent = "Tal"; }
function startTale() {
  stilLyd(); const g = new Genkend(), felt = $("cSvar"), foer = felt.value.trim(); let fast = "";
  g.lang = "da-DK"; g.continuous = g.interimResults = true;
  g.onresult = e => { let midl = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript.trim(); if (e.results[i].isFinal) fast += " " + t; else midl += " " + t; } felt.value = (foer + fast + midl).trim(); felt.oninput(); };
  g.onerror = e => { if (/not-allowed/.test(e.error) && $("cInfo")) $("cInfo").textContent = "Browseren må ikke bruge mikrofonen. Giv adgang, eller skriv dit svar."; };
  g.onend = () => { if (gk === g) stopTale(); };
  gk = g; $("cTal").textContent = "Stop"; try { g.start(); } catch (e) { stopTale(); }
}
function aabnCensor() { if (!P) P = laesLs(PROEVE, null); if (!P || P.nr !== G.nu.nr) P = { nr: G.nu.nr, h: [], dom: null }; vis("censor"); tegnCensor(); }
function tegnCensor() {
  skrivLs(PROEVE, P);
  const e = emne(P.nr), v = $("v-censor"), sk = emneModeller(e).filter(m => harSkitse(m.id)), figs = [...new Set(e.spm.flatMap(s => (SPMFIG[s.nr] || "").split(" ").filter(Boolean)))];
  const spurgt = P.h.filter(x => x.rolle === "bot").length, udkast = laesLs("mn-emnetraek-udkast", {});
  v.innerHTML = `<p class="emnenr">Censor · emne ${e.nr}</p><h1>${esc(e.titel)}</h1>
    <details ${P.h.length ? "" : "open"}><summary>Underspørgsmål</summary><ol>${e.spm.map(s => `<li>${s.q}</li>`).join("")}</ol></details>
    ${figs.length || sk.length ? `<details><summary>Figurer${sk.length ? " og dine tegninger" : ""}</summary><div class="figs">${sk.map(m => `<div class="min"><img alt="Din tegning til ${m.nr}" src="${skitseLaerred(m.id).toDataURL()}"><span>Din tegning til ${m.nr}</span></div>`).join("")}${figs.map(figKnap).join("")}</div></details>` : ""}
    <div class="log" aria-live="polite"></div><div id="cBund"></div>`;
  const log = v.querySelector(".log");
  const boble = (rolle, t) => { const d = document.createElement("div"); d.className = "b" + (rolle === "bruger" ? " mig" : ""); const n = document.createElement("b"), x = document.createElement("span"); n.textContent = rolle === "bruger" ? "Dig" : "Censor"; x.textContent = t; d.append(n, x); log.append(d); return x; };
  boble("bot", `Velkommen til. Du har trukket emne ${e.nr}, ${e.titel}. Du må gerne starte med at fremlægge.`);
  P.h.forEach(x => boble(x.rolle, x.tekst));
  const bund = $("cBund");
  if (P.dom) return tegnDom(bund, e);
  bund.innerHTML = `<label for="cSvar">${P.h.length ? "Dit svar" : "Din fremlæggelse"}</label><textarea id="cSvar" maxlength="8000" placeholder="${Genkend ? "Skriv, eller tryk på Tal, og sig det højt" : "Skriv det, du ville sige"}"></textarea>
    <div class="raekke" style="margin-top:10px"><button type="button" class="knap" id="cSend">Send svar</button>${Genkend ? '<button type="button" class="knap let" id="cTal">Tal</button>' : ""}<button type="button" class="knap let" id="cDom" ${P.h.length ? "" : "disabled"}>Afslut og få karakter</button><button type="button" class="knap let" id="cTilbage">Tilbage til emnet</button></div><p class="svagt" id="cInfo">${spurgt ? `Opfølgende spørgsmål ${Math.min(spurgt, OPF)} af ${OPF}.` : "Censor kender emnet og modelsvaret, men kan ikke se dine tegninger."}</p>`;
  const felt = $("cSvar"), info = $("cInfo"); felt.value = udkast[P.nr] || "";
  felt.oninput = () => skrivLs("mn-emnetraek-udkast", { [P.nr]: felt.value });
  $("cTilbage").onclick = () => { stopTale(); vis("emne"); };
  if (Genkend) $("cTal").onclick = () => gk ? stopTale() : startTale();
  const laas = l => bund.querySelectorAll("button, textarea").forEach(x => x.disabled = l);
  const denne = P;
  $("cSend").onclick = async () => {
    stopTale();
    const t = felt.value.trim(); if (!t) { info.textContent = "Skriv eller sig dit svar først."; return; }
    P.h.push({ rolle: "bruger", tekst: t }); boble("bruger", t); felt.value = ""; laas(true);
    if (P.h.filter(x => x.rolle === "bot").length >= OPF) { skrivLs("mn-emnetraek-udkast", {}); return doem(); }
    const x = boble("bot", "Tænker …"); x.scrollIntoView({ block: "center", behavior: "smooth" });
    try {
      const r = await kald(denne, "samtale"); if (!r.svar) throw new Error("Censor kunne ikke svare. Prøv igen.");
      denne.h.push({ rolle: "bot", tekst: r.svar }); skrivLs(PROEVE, denne); skrivLs("mn-emnetraek-udkast", {});
      if (P !== denne || $("v-censor").hidden) return;
      tegnCensor(); $("cSvar").scrollIntoView({ block: "center" }); if (lydTil) laesOp(esc(r.svar));
    } catch (f) { denne.h.pop(); if (P !== denne || $("v-censor").hidden) return; tegnCensor(); $("cSvar").value = t; $("cInfo").textContent = f.message; }
  };
  $("cDom").onclick = () => { stopTale(); const t = felt.value.trim(); if (t) { P.h.push({ rolle: "bruger", tekst: t }); boble("bruger", t); skrivLs("mn-emnetraek-udkast", {}); } laas(true); doem(); };
  async function doem() {
    const x = boble("bot", "Voterer …"); x.scrollIntoView({ block: "center" });
    try {
      const { bedoemmelse: d } = await kald(denne, "bedoem"); if (!d) throw new Error("Censor kunne ikke give karakter. Prøv igen.");
      const kar = String(d.karakter); denne.dom = { karakter: ["12", "10", "7", "4", "02", "00", "-3"].includes(kar) ? kar : kar === "2" ? "02" : kar === "0" ? "00" : "?", begrundelse: String(d.begrundelse || ""), godt: [].concat(d.godt || []).map(String), mangler: [].concat(d.mangler || []).map(String), tip: String(d.tip || "") };
      G.karakter[denne.nr] = denne.dom.karakter; gem(); if (P === denne && !$("v-censor").hidden) tegnCensor();
    } catch (f) { if (P !== denne || $("v-censor").hidden) return; tegnCensor(); $("cInfo").textContent = f.message; }
  }
}
function tegnDom(b, e) {
  const d = P.dom, l = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  b.innerHTML = `<div class="sp"><p class="karakter">${esc(d.karakter)}</p><p>${esc(d.begrundelse)}</p><h3>Det gjorde du godt</h3>${l(d.godt)}<h3>Det manglede</h3>${l(d.mangler)}<h3>Til næste gang</h3><p>${esc(d.tip)}</p><p class="svagt">Karakteren er et bud fra Maskinmester-botten og kan tage fejl.</p><div class="raekke"><button type="button" class="knap" id="dNy">Træk et nyt emne</button><button type="button" class="knap let" id="dIgen">Prøv emnet igen</button><button type="button" class="knap let" id="dEmne">Tilbage til emnet</button></div></div>`;
  $("dNy").onclick = () => vis("traek"); $("dEmne").onclick = () => vis("emne"); $("dIgen").onclick = () => { P = { nr: e.nr, h: [], dom: null }; tegnCensor(); };
  b.scrollIntoView({ block: "start" });
}

/* ---------- start ---------- */
tegnBord();
fetch("data.json").then(r => r.json()).then(d => { EMNER = d.emner; FIGSTR = d.fig; tegnBord(); forbindDb(); if (G.nu && emne(G.nu.nr)) { startUr(); vis("emne"); } else { G.nu = null; vis("traek"); } })
  .catch(() => { $("bordInfo").textContent = "Emnerne kunne ikke hentes. Genindlæs siden."; });
}
