// Mode hors ligne : réseau d'abord (pour recevoir les mises à jour), copie locale si pas de connexion.
const VERSION = "6b24ae71b564";
const CACHE = "oefentuin-" + VERSION;
const FILES = ["./", "index.html", "style.css", "sons.js", "app.js", "sons/bonne-reponse.wav", "sons/tasse.wav", "data/lessons.js", "data/cours.js", "data/verbes.js",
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
  // Les fichiers calendrier (rappel/) : le navigateur les charge lui-même. Sur iPhone, Safari ne passe pas à Calendrier
  // un fichier servi par le service worker (écran blanc à la place).
  if (url.pathname.endsWith(".ics")) return;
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
