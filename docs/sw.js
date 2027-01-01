/* Medew Neter — Offline Luxor Hieroglyphs Service Worker */
const CACHE_NAME = 'luxor-pwa-a6cd32f1ac';
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./assets/ArcadeMode-DixB4O7k.js",
  "./assets/DrillSession-D_y63czF.js",
  "./assets/FieldGuide-kEB3uAH-.js",
  "./assets/GoldStarCelebration-D6toq7LA.js",
  "./assets/GoldStarIndex-BVNNhfXd.js",
  "./assets/KarnakRoomsGame-CGjgkXJ9.js",
  "./assets/NamesBySignFinder-DH1RjDmd.js",
  "./assets/SignInspector-7hLexkZY.js",
  "./assets/SrsSession-CqABJ_AN.js",
  "./assets/StatueDecoder-Ctfj4Lsf.js",
  "./assets/UnitOverview-xEqcdbJY.js",
  "./assets/WestBankRoomsGame-DOHgBQxp.js",
  "./assets/data-curriculum-DtHrRoGC.js",
  "./assets/data-inscriptions-BgVtBVdw.js",
  "./assets/data-karnak-CP1wq09g.js",
  "./assets/data-westbank-CF22umSB.js",
  "./assets/index-CQABPlRs.js",
  "./assets/index-LBMbB5ei.css",
  "./assets/noto-hieroglyphs-subset-DFKx3VgG.woff2",
  "./assets/quizEngine-CCYtuM9d.js",
  "./assets/vendor-react-BbWvmpS-.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('luxor-pwa-') && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // HTML navigation: network-first so new deployments appear immediately, offline fallback for tombs
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          return res;
        })
        .catch(() =>
          caches
            .match(req)
            .then((cached) => cached || caches.match('./index.html') || caches.match('./'))
        )
    );
    return;
  }

  // Hashed static chunks, fonts & icons: cache-first with background fill
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      });
    })
  );
});
