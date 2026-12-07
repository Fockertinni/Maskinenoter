/* Maskinenoter: admin sletter en brugerprofil (studerende eller underviser).
   Bruges af admin.html og admin-undervisning.html:
     mnSletBruger(klient, { id, navn, email }, function () { ... hent listen igen ... });
   1. Viser en bekræftelse med hvad der slettes. Admin skal skrive brugerens e-mail.
   2. Sletter brugerens filer i Storage-mappen 'undervisning' (<bruger-id>/...).
   3. Kalder admin_slet_bruger, som sletter login, profil og alt tilhørende.
   Kræver supabase/migrationer/2026-12-07-slet-brugere.sql. */
(function () {
  "use strict";
  var BUCKET = "undervisning";
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  var stil = document.createElement("style");
  stil.textContent =
    "dialog.mn-slet{background:#122130;color:#eef2f6;border:1px solid #6a2c26;border-radius:14px;padding:1.3rem 1.4rem;max-width:min(92vw,460px);font:16px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,Roboto,Arial,sans-serif}" +
    "dialog.mn-slet::backdrop{background:rgba(0,0,0,.6)}" +
    "dialog.mn-slet h2{margin:0 0 .6rem;font-size:1.15rem}" +
    "dialog.mn-slet ul{margin:.4rem 0 .9rem;padding-left:1.2rem;color:#9aa7b4}" +
    "dialog.mn-slet label{display:block;font-size:.9rem;color:#9aa7b4;margin-bottom:.3rem}" +
    "dialog.mn-slet input{font:inherit;width:100%;color:#eef2f6;background:#0a131c;border:1px solid #23354a;border-radius:9px;padding:.45rem .7rem}" +
    "dialog.mn-slet .knapper{display:flex;gap:.6rem;justify-content:flex-end;margin-top:1rem}" +
    "dialog.mn-slet button{font:inherit;background:none;border:1px solid #23354a;color:#eef2f6;border-radius:9px;padding:.45rem .9rem;cursor:pointer}" +
    "dialog.mn-slet button.slet{border-color:#6a2c26;color:#ff8a7a}" +
    "dialog.mn-slet button:disabled{opacity:.45;cursor:default}" +
    "dialog.mn-slet .besked{color:#ff8a7a;font-size:.9rem;min-height:1.2em;margin-top:.6rem}";
  document.head.appendChild(stil);

  // Alle filer i brugerens mappe (Storage lister højst 1000 ad gangen)
  function alleFiler(k, id) {
    var stier = [];
    function side(fra) {
      return k.storage.from(BUCKET).list(id, { limit: 1000, offset: fra }).then(function (r) {
        if (r.error) throw r.error;
        r.data.forEach(function (f) { if (f.id) stier.push(id + "/" + f.name); });
        return r.data.length === 1000 ? side(fra + 1000) : stier;
      });
    }
    return side(0);
  }

  function sletFiler(k, stier) {
    if (!stier.length) return Promise.resolve();
    return k.storage.from(BUCKET).remove(stier.slice(0, 100)).then(function (r) {
      if (r.error) throw r.error;
      return sletFiler(k, stier.slice(100));
    });
  }

  window.mnSletBruger = function (k, b, færdig) {
    var d = document.createElement("dialog");
    d.className = "mn-slet";
    var kode = (b.email || "slet").trim().toLowerCase();
    d.innerHTML =
      "<h2>Slet " + esc(b.navn || b.email || "brugeren") + "?</h2>" +
      "<p>Profilen og login slettes for altid. Det kan ikke fortrydes.</p>" +
      '<ul data-indhold><li>Henter hvad brugeren har lavet …</li></ul>' +
      '<label for="mn-slet-kode">Skriv <b>' + esc(kode) + "</b> for at bekræfte</label>" +
      '<input id="mn-slet-kode" autocomplete="off" spellcheck="false">' +
      '<div class="besked" data-besked></div>' +
      '<div class="knapper"><button type="button" data-annuller>Annuller</button><button type="button" class="slet" data-slet disabled>Slet profil</button></div>';
    document.body.appendChild(d);
    var $ = function (s) { return d.querySelector(s); };
    var knap = $("[data-slet]"), felt = $("input"), besked = function (t) { $("[data-besked]").textContent = t; };
    var luk = function () { d.close(); d.remove(); };
    $("[data-annuller]").onclick = luk;
    d.addEventListener("cancel", function () { d.remove(); });
    felt.oninput = function () { knap.disabled = felt.value.trim().toLowerCase() !== kode; };

    var filer = null;
    Promise.all([
      k.rpc("admin_bruger_indhold", { bruger: b.id }),
      alleFiler(k, b.id).catch(function () { return []; })
    ]).then(function (x) {
      var r = x[0]; filer = x[1];
      if (r.error) {
        $("[data-indhold]").innerHTML = "<li>Kunne ikke hente oversigten.</li>";
        return besked(/admin_bruger_indhold|function/.test(r.error.message)
          ? "Kør først supabase/migrationer/2026-12-07-slet-brugere.sql i Supabase." : "Fejl: " + r.error.message);
      }
      var i = r.data && r.data[0];
      if (!i) { $("[data-indhold]").innerHTML = "<li>Profilen findes ikke længere.</li>"; return; }
      if (i.er_admin) { knap.hidden = true; besked("Brugeren er admin og kan ikke slettes herfra."); }
      var linjer = [
        i.underviser ? "Underviser (" + esc(i.underviser) + ")" : "Studerende",
        i.kommentarer + " kommentarer (og svar på dem)",
        i.forslag + " forslag",
        i.dokumenter + " dokumenter" + (filer.length ? " og " + filer.length + " filer i Storage" : ""),
        i.visninger + " sidevisninger, quizsvar og botforbrug"
      ];
      $("[data-indhold]").innerHTML = linjer.map(function (l) { return "<li>" + l + "</li>"; }).join("");
    });

    knap.onclick = function () {
      knap.disabled = true; felt.disabled = true; besked("Sletter …");
      (filer ? Promise.resolve(filer) : alleFiler(k, b.id))
        .then(function (stier) { return sletFiler(k, stier); })
        .then(function () { return k.rpc("admin_slet_bruger", { bruger: b.id }); })
        .then(function (r) {
          if (r.error) throw r.error;
          luk();
          if (færdig) færdig();
        })
        .catch(function (e) { besked("Fejl: " + (e && e.message || e)); felt.disabled = false; knap.disabled = false; });
    };
    d.showModal();
    felt.focus();
  };
})();
