/* Minimal offline-first cache for static assets (Module 3 update)
 * This service worker caches core assets for offline use. When new assets are added
 * (such as world images), bump the CACHE_NAME to ensure the new files are cached.
 */
// Module 6: bump cache to ensure updated JS is picked up offline
const CACHE_NAME = "anime-hub-v7.1";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./GEMINI.md",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  // world images
  "./assets/worlds/naruto.webp",
  "./assets/worlds/onepiece.webp",
  "./assets/worlds/demonslayer.webp",

  // Module 4: product images
  "./assets/products/aot-canvas.webp",
  "./assets/products/aot-fig.webp",
  "./assets/products/aot-journal.webp",
  "./assets/products/aot-key.webp",
  "./assets/products/aot-shadow.webp",
  "./assets/products/ds-fig.webp",
  "./assets/products/ds-frame.webp",
  "./assets/products/ds-pack.webp",
  "./assets/products/ds-scroll.webp",
  "./assets/products/ds-tee.webp",
  "./assets/products/jjk-box.webp",
  "./assets/products/jjk-coin.webp",
  "./assets/products/jjk-fig.webp",
  "./assets/products/jjk-led.webp",
  "./assets/products/jjk-tee.webp",
  "./assets/products/mha-blind.webp",
  "./assets/products/mha-card.webp",
  "./assets/products/mha-fig.webp",
  "./assets/products/mha-hoodie.webp",
  "./assets/products/mha-mat.webp",
  "./assets/products/nar-blind.webp",
  "./assets/products/nar-coin.webp",
  "./assets/products/nar-fig-hero.webp",
  "./assets/products/nar-shadow.webp",
  "./assets/products/nar-tee.webp",
  "./assets/products/op-box.webp",
  "./assets/products/op-canvas.webp",
  "./assets/products/op-fig-lead.webp",
  "./assets/products/op-fig-sup.webp",
  "./assets/products/op-led.webp",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => (k === CACHE_NAME) ? null : caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  // Network-first for navigations, cache-first for others
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put("./index.html", copy));
        return res;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
      return res;
    }))
  );
});