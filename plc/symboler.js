/* Maskinenoter: symboler til styrestrømsskemaet (tegning.html).
   Hvert symbol tegnes i lokale koordinater: x = 0 er ledningen, y = 0 er øverste tilslutning og y = 58 er nederste.
   Kontakter (indgange) sidder mellem 24 V og en indgang; aktuatorer (udgange) mellem en udgang og 0 V. */
(function () {
  "use strict";
  var H = 58;               // symbolets højde (fra tilslutning til tilslutning)
  var BLAA = "#5B9BD5";     // stregfarve, samme som skinnerne

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // Selve kontakten: øverste streg, kniv og nederste stub. nc = brydekontakt.
  function kontakt(nc) {
    if (nc) return '<path d="M0 0V22H6M0 53L9 19M0 53V' + H + '"/>';
    return '<path d="M0 0V20M-13 28L0 53V' + H + '"/>';
  }
  // Punkt midt på kniven, hvor betjeningen (stiplet streg) rammer
  function knivMidt(nc) { return nc ? { x: 4.3, y: 37 } : { x: -6.5, y: 40.5 }; }
  function stiplet(fra, nc) { var m = knivMidt(nc); return '<path d="M' + fra + ' ' + m.y + 'H' + m.x + '" stroke-dasharray="3 2"/>'; }
  function streg(fra, nc) { var m = knivMidt(nc); return '<path d="M' + fra + ' ' + m.y + 'H' + m.x + '"/>'; }
  function boks(kode, nc) {
    var y = knivMidt(nc).y;
    return '<rect x="-38" y="' + (y - 6) + '" width="17" height="12" fill="#fff"/>' + stiplet(-21, nc) +
      '<text x="-29.5" y="' + (y + 2.6) + '" font-size="7" font-style="italic" text-anchor="middle" fill="#1b1f24" stroke="none">' + esc(kode) + '</text>';
  }

  var SYM = {
    // Håndbetjente afbrydere
    rk:    { navn: "Relækontakt", gruppe: "haand", ind: true, tegn: function (o) { return kontakt(o.nc); } },
    drej:  { navn: "Drejeafbryder", gruppe: "haand", ind: true, tegn: function (o) { var y = knivMidt(o.nc).y; return kontakt(o.nc) + '<path d="M-28 ' + (y + 6) + 'H-24V' + y + 'H-21"/>' + stiplet(-21, o.nc); } },
    afb:   { navn: "Et-polet afbryder", gruppe: "haand", ind: true, tegn: function (o) { var y = knivMidt(o.nc).y; return kontakt(o.nc) + '<path d="M-24 ' + (y - 6) + 'V' + (y + 6) + '"/>' + stiplet(-24, o.nc); } },
    tryk:  { navn: "Impulstryk", gruppe: "haand", ind: true, tegn: function (o) { var y = knivMidt(o.nc).y; return kontakt(o.nc) + '<path d="M-20 ' + (y - 6) + 'H-24V' + (y + 6) + 'H-20"/>' + stiplet(-24, o.nc); } },
    // Tilstedeværelsessensorer
    endestop: { navn: "Endestop", gruppe: "tilst", ind: true, tegn: function (o) {
      return o.nc ? kontakt(true) + '<path d="M7.6 24L1 25L4.8 29"/>' : '<path d="M0 0V20M-13 27L-4 31L-9.5 33.5L0 53V' + H + '"/>'; } },
    naer:  { navn: "Nærhedssensor", gruppe: "tilst", ind: true, tegn: function (o) { var y = knivMidt(o.nc).y; return kontakt(o.nc) + diamant(y) + streg(-16, o.nc); } },
    reed:  { navn: "Reed-kontakt", gruppe: "tilst", ind: true, tegn: function (o) { var y = knivMidt(o.nc).y; return kontakt(o.nc) + diamant(y) + '<path d="M-32 ' + (y - 6) + 'H-34V' + (y + 6) + 'H-32"/>' + streg(-16, o.nc); } },
    // Diverse sensorer
    niveau: { navn: "Niveauføler", gruppe: "div", ind: true, kode: "LS", tegn: function (o) { return kontakt(o.nc) + boks("LS", o.nc); } },
    termo:  { navn: "Termostat", gruppe: "div", ind: true, kode: "TS", tegn: function (o) { return kontakt(o.nc) + boks("TS", o.nc); } },
    presso: { navn: "Pressostat", gruppe: "div", ind: true, kode: "PS", tegn: function (o) { return kontakt(o.nc) + boks("PS", o.nc); } },
    optisk: { navn: "Optisk føler", gruppe: "div", ind: true, kode: "OF", tegn: function (o) { return kontakt(o.nc) + boks("OF", o.nc); } },
    sensor: { navn: "Andet (tekst)", gruppe: "div", ind: true, kode: "??", fri: true, tegn: function (o) { return kontakt(o.nc) + boks(o.kode || "??", o.nc); } },
    // Aktuatorer
    rele:  { navn: "Relæ / kontaktor", gruppe: "akt", ind: false, tegn: function () { return '<path d="M0 0V18M0 34V' + H + '"/><rect x="-13" y="18" width="26" height="16" fill="#fff"/>'; } },
    ventil:{ navn: "Magnetventil", kort: "Ventil", gruppe: "akt", ind: false, tegn: function () { return '<path d="M0 0V18M0 34V' + H + '"/><rect x="-13" y="18" width="26" height="16" fill="#fff"/><path d="M13 20.5L23 31.5M13 31.5L23 20.5M23 20.5V31.5"/>'; } },
    lampe: { navn: "Lampe", gruppe: "akt", ind: false, tegn: function () { return '<path d="M0 0V18M0 40V' + H + '"/><circle cx="0" cy="29" r="11" fill="#fff"/><path d="M-7.8 21.2L7.8 36.8M7.8 21.2L-7.8 36.8"/>'; } },
    aktor: { navn: "Andet (tekst)", gruppe: "akt", ind: false, kode: "??", fri: true, tegn: function (o) {
      return '<path d="M0 0V18M0 34V' + H + '"/><rect x="-14" y="18" width="28" height="16" fill="#fff"/>' +
        '<text x="0" y="28.6" font-size="7" font-style="italic" text-anchor="middle" fill="#1b1f24" stroke="none">' + esc(o.kode || "??") + '</text>'; } },
  };
  function diamant(y) { return '<path d="M-30 ' + y + 'L-23 ' + (y - 7) + 'L-16 ' + y + 'L-23 ' + (y + 7) + 'Z" fill="#fff"/><path d="M-26.5 ' + (y - 3.5) + 'V' + (y + 3.5) + 'M-26.5 ' + y + 'L-22 ' + (y - 3) + 'V' + (y + 3) + 'Z"/>'; }

  var GRUPPER = [
    ["haand", "Håndbetjente afbrydere"],
    ["tilst", "Tilstedeværelsessensorer"],
    ["div", "Diverse sensorer"],
    ["akt", "Aktuatorer (udgange)"],
  ];

  // Et symbol som <g>, flyttet til (x, y) og evt. skaleret
  function tegn(type, o, x, y, sk) {
    var s = SYM[type]; if (!s) return "";
    o = o || {};
    return '<g transform="translate(' + x + ' ' + y + ')' + (sk && sk !== 1 ? ' scale(' + sk + ')' : '') + '" fill="none" stroke="' + BLAA + '" stroke-width="' + (1.3 / (sk || 1)).toFixed(2) + '" stroke-linecap="butt">' + s.tegn(o) + '</g>';
  }
  // Lille ikon til paletten (viewBox centreret om symbolet)
  function ikon(type) {
    return '<svg viewBox="-42 -4 70 66" aria-hidden="true">' + tegn(type, { kode: (SYM[type] || {}).kode }, 0, 0, 1) + '</svg>';
  }

  window.STYR_SYM = { SYM: SYM, GRUPPER: GRUPPER, H: H, BLAA: BLAA, tegn: tegn, ikon: ikon, esc: esc };
})();
