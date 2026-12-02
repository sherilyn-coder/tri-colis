/* Tri Colis - fonctionnement 100 % hors ligne : tout est mis en cache a la premiere visite.
   Si vous mettez a jour l'app plus tard, changez le nom du cache ci-dessous (v2 -> v3...)
   pour forcer le telechargement de la nouvelle version sur les telephones. */
const CACHE = "tri-colis-v2";
const ASSETS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icon.svg",
  "icon-180.png",
  "icon-512.png",
  "lib/zxing.min.js",
  "lib/xlsx.full.min.js",
  "lib/tesseract.min.js",
  "lib/worker.min.js",
  "lib/tesseract-core-simd-lstm.wasm.js",
  "lib/tesseract-core-simd-lstm.wasm",
  "lib/tesseract-core-lstm.wasm.js",
  "lib/tesseract-core-lstm.wasm",
  "lang/fra.traineddata.gz"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // Page principale : reseau d'abord (pour recevoir les mises a jour), cache en secours (hors ligne).
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return r;
      }).catch(() => caches.match(e.request).then(h => h || caches.match("index.html")))
    );
    return;
  }
  // Librairies et modele : cache d'abord (ils ne changent jamais).
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
      if (r.ok && new URL(e.request.url).origin === location.origin) {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return r;
    }))
  );
});
