/* Maskinenoter: service worker, så siden kan installeres som app og læses offline.
   Altid nettet først (så man aldrig ser gamle noter, når man er online), og den gemte kopi, hvis der ikke er net.
   Kun filer fra maskinenoter.dk gemmes. Login og data hos Supabase går udenom. */
var CACHE = "mn-sider";
var KERNE = [
  "./", "index.html", "hav.css", "mobil.css", "manifest.webmanifest",
  "profil.html", "auth/vagt.js", "auth/config.js", "auth/supabase.js",
  "studie/studie.js", "studie/studie.css", "studie/oplaes.js", "studie/mine.html", "studie/oev.html", "studie/mock.html", "studie/emnetraek/index.html", "studie/kort.html", "studie/formelsamling.html",
  "studie/data/fag.json", "studie/ikon/192.png",
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(KERNE.map(function (u) { return c.add(new Request(u, { cache: "reload" })).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener("fetch", function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(function (svar) {
      if (svar.ok && svar.type === "basic") {
        var kopi = svar.clone();
        caches.open(CACHE).then(function (c) { c.put(req, kopi); });
      }
      return svar;
    }).catch(function () {
      return caches.open(CACHE).then(function (c) {
        return c.match(req).then(function (m) {
          if (m) return m;
          // ?vis=noter og lignende: samme fil, bare en anden fane
          return c.match(req, { ignoreSearch: true }).then(function (m2) {
            if (m2) return m2;
            if (req.mode === "navigate") return c.match("index.html").then(function (i) { return i || new Response("Du er offline, og siden er ikke gemt endnu.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }); });
            return new Response("", { status: 504 });
          });
        });
      });
    })
  );
});
