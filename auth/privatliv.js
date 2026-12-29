/* Maskinenoter: besked om privatlivspolitikken.
   Hentes af auth/vagt.js, når man er logget ind. Har man ikke set den nyeste version
   (user_metadata.privatliv), vises en lille bjælke nederst. "OK" gemmer version og tidspunkt
   på profilen, så bjælken ikke kommer igen. Ny version af politikken: ret VERSION her og i login.html. */
(function () {
  "use strict";
  var VERSION = "2026-12-16";
  var a = window.mnAuth;
  if (!a || !a.bruger) return;
  var md = a.bruger.user_metadata || {};
  if (md.privatliv === VERSION) return;
  try { if (localStorage.getItem("mn-privatliv") === VERSION) return; } catch (e) {}

  var rod = (document.currentScript && document.currentScript.src || "").replace(/auth\/privatliv\.js(\?.*)?$/, "");
  var ny = !md.privatliv;
  var b = document.createElement("div");
  b.id = "mn-privat";
  b.setAttribute("role", "region");
  b.setAttribute("aria-label", "Privatlivspolitik");
  b.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:640px;margin:0 auto;" +
    "background:#122130;color:#eef2f6;border:1px solid #23354a;border-radius:14px;padding:.9rem 1rem;" +
    "box-shadow:0 10px 30px rgba(0,0,0,.45);font:15px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,Roboto,Arial,sans-serif;" +
    "display:flex;gap:.8rem;align-items:center;flex-wrap:wrap";
  b.innerHTML =
    '<p style="margin:0;flex:1 1 260px">' + (ny ? "Vi har lavet en privatlivspolitik" : "Vi har opdateret privatlivspolitikken") +
    ', så du kan se hvilke oplysninger der gemmes om dig, og hvordan du selv kan hente eller slette dem.</p>' +
    '<span style="display:flex;gap:.5rem">' +
    '<a href="' + rod + 'privatliv.html" style="color:#eef2f6;border:1px solid #23354a;border-radius:10px;padding:.5rem .8rem;text-decoration:none">Læs den</a>' +
    '<button type="button" style="font:inherit;font-weight:650;background:#f08a35;color:#0a131c;border:0;border-radius:10px;padding:.5rem 1rem;cursor:pointer">OK</button>' +
    "</span>";
  b.querySelector("button").onclick = function () {
    try { localStorage.setItem("mn-privatliv", VERSION); } catch (e) {}
    b.remove();
    a.klient.auth.updateUser({ data: { privatliv: VERSION, privatliv_tid: new Date().toISOString() } }).catch(function () {});
  };
  (document.body ? Promise.resolve() : new Promise(function (ok) { document.addEventListener("DOMContentLoaded", ok); }))
    .then(function () { document.body.appendChild(b); });
})();
