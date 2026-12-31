/**
 * KBN-M1 Unified Offline iOS PWA Service Worker (v16)
 * - Fixed CRITICAL CDN version mismatch so Chart.js (4.4.1) & Three.js (0.146.0) work 100% offline.
 * - Network-First with cache: 'no-store' for HTML/JS; safe offline fallback (HTML only for navigations).
 */
const CACHE_NAME = 'kbn-m1-unified-pwa-v16';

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
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon.svg'
];

// Exact CDN versions loaded by index.html (Chart.js 4.4.1) and 3d.html (Three.js 0.146.0)
const CDN_ASSETS = [
  'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js',
  'https://cdn.jsdelivr.net/npm/three@0.146.0/build/three.min.js',
  'https://cdn.jsdelivr.net/npm/three@0.146.0/examples/js/controls/OrbitControls.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(LOCAL_ASSETS);
      await Promise.allSettled(CDN_ASSETS.map((url) => cache.add(url)));
    }).then(() => self.skipWaiting())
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

  const url = req.url || '';
  const isNavOrLocalCode =
    req.mode === 'navigate' ||
    (req.headers.get('accept') || '').includes('text/html') ||
    (url.endsWith('.js') && !url.includes('cdn.jsdelivr.net')) ||
    url.endsWith('/manifest.json');

  if (isNavOrLocalCode) {
    event.respondWith(
      fetch(req, { cache: 'no-store' }).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then((c) => c || (req.mode === 'navigate' ? caches.match('./index.html') : new Response('', { status: 503, statusText: 'Offline' }))))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => new Response('', { status: 503, statusText: 'Offline' }));
    })
  );
});
