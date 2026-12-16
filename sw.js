const CACHE_NAME = 'kbn-m1-unified-pwa-v13';
const LOCAL_ASSETS = [
  './',
  './index.html',
  './3d.html',
  './data-truth.js',
  './tools-engine.js',
  './data-fmea.js',
  './fmea-engine.js',
  './data-inno.js',
  './inno-engine.js',
  './ux-enhancer.js',
  './manifest.json',
  './vendor/chart.umd.min.js',
  './vendor/three.min.js',
  './vendor/OrbitControls.js',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(LOCAL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const isNavigation = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  const isLocalAppData =
    !req.url.includes('/vendor/') &&
    (req.url.endsWith('.js') || req.url.endsWith('/manifest.json'));

  if (isNavigation || isLocalAppData) {
    event.respondWith(
      fetch(req, { cache: 'no-store' }).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() =>
        caches.match(req).then((cached) => {
          if (cached) return cached;
          return isNavigation ? caches.match('./index.html') : Response.error();
        })
      )
    );
    return;
  }

  // Cache-first for static vendor libraries, icons, and assets
  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => Response.error()))
  );
});
