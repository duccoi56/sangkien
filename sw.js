/**
 * KBN-M1 Unified Offline iOS PWA Service Worker (v17)
 * - Stale-While-Revalidate for local HTML/JS/manifest (instant startup, background refresh, 100% offline).
 * - Cache-First for immutable versioned CDN libraries (Chart.js 4.4.1, Three.js 0.146.0) & icons.
 */
const CACHE_NAME = 'kbn-m1-unified-pwa-v17';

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

  const url = new URL(req.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isNavOrLocalCode =
    isSameOrigin && (
      req.mode === 'navigate' ||
      (req.headers.get('accept') || '').includes('text/html') ||
      url.pathname.endsWith('.js') ||
      url.pathname.endsWith('/manifest.json')
    );

  if (isNavOrLocalCode) {
    // Stale-While-Revalidate: instant response from cache + background update
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req, { ignoreSearch: true });
        const networkPromise = fetch(req, { cache: 'no-cache' }).then((res) => {
          if (res && res.ok) {
            cache.put(req, res.clone()).catch(() => {});
          }
          return res;
        }).catch(() => null);

        if (cached) {
          event.waitUntil(networkPromise);
          return cached;
        }
        const netRes = await networkPromise;
        if (netRes) return netRes;
        if (req.mode === 'navigate') {
          const fallback = await cache.match('./index.html');
          if (fallback) return fallback;
        }
        return new Response('', { status: 503, statusText: 'Offline' });
      })
    );
    return;
  }

  // Cache-First for immutable CDN assets & local images/icons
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
