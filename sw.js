// Gør siden brugbar uden net. Siden hentes altid frisk, når der er forbindelse, så satserne er de nyeste.
const LAGER = "lommeraadgiver-1";
const FILER = ["./", "ikon.png", "ikon-192.png", "manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(LAGER).then(c => c.addAll(FILER)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("lommeraadgiver-") && x !== LAGER).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.pathname.endsWith(".mp4")) return;
  const skrift = u.hostname.endsWith("gstatic.com") || u.hostname.endsWith("googleapis.com");
  if (u.origin !== location.origin && !skrift) return;
  const gem = svar => { if (svar.ok || svar.type === "opaque") { const k = svar.clone(); caches.open(LAGER).then(c => c.put(r.mode === "navigate" ? "./" : r, k)); } return svar; };
  if (skrift) e.respondWith(caches.match(r).then(x => x || fetch(r).then(gem)));
  else e.respondWith(fetch(r).then(gem).catch(() => caches.match(r.mode === "navigate" ? "./" : r)));
});
