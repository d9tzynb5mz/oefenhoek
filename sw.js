// Mode hors ligne : réseau d'abord (pour recevoir les mises à jour), copie locale si pas de connexion.
const VERSION = "78c64e025fe3";
const CACHE = "oefentuin-" + VERSION;
const FILES = ["./", "index.html", "style.css", "sons.js", "app.js", "sons/bonne-reponse.wav", "sons/tasse.wav", "sons/examen-erreur.wav", "sons/examen-coeur-1.wav", "sons/examen-coeur-2.wav", "sons/examen-derniere.wav", "data/lessons.js", "data/cours.js", "data/verbes.js",
  "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => /^oefen(hoek|tuin)-/.test(k) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Polices Google : copie locale d'abord, elles ne changent pas
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      c.put(req, res.clone());
      return res;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const res = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error("lent")), 4000))]);
      if (res.ok) c.put(req, res.clone());
      return res;
    } catch {
      return (await c.match(req, { ignoreSearch: true })) || (req.mode === "navigate" && await c.match("index.html")) || Response.error();
    }
  })());
});
