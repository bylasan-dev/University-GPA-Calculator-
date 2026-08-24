// sw.js — Service Worker for repeat-visit reliability on flaky mobile networks.
//
// Strategy: NETWORK-FIRST, falling back to cache only when the network
// request fails or times out. This means:
//   - Every visit with a working connection gets the freshest deployed
//     files (important while this project is still actively updated).
//   - The cache exists purely as a safety net for the exact failure mode
//     this fix targets: the network itself failing/dropping mid-load.
//
// IMPORTANT: bump CACHE_NAME (v1 -> v2 -> v3...) every time you deploy
// changes to any of the precached files below. This automatically
// invalidates the old cache on the next visit (see the 'activate'
// handler) so users don't get stuck on stale files.

const CACHE_NAME = 'gpa-calc-v1';

// All paths are relative — this site is served from a GitHub Pages
// PROJECT page (bylasan-dev.github.io/University-GPA-Calculator-/),
// not the domain root. Absolute paths like "/index.html" would
// incorrectly resolve to the root of bylasan-dev.github.io instead of
// into this project's subfolder.
const PRECACHE_URLS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './assets/logo/logo.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(names =>
      Promise.all(
        names.filter(name => name !== CACHE_NAME).map(name => caches.delete(name))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const { request } = event;

  // Only handle same-origin GET requests for our own app files.
  // Everything else (e.g. the lazily-loaded jsPDF/xlsx/ChartJS/FontAwesome
  // CDN requests from Fixes #1, #2, #4) goes straight to the network,
  // untouched by this service worker.
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) {
    return;
  }

  event.respondWith(
    fetch(request)
      .then(response => {
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, responseClone));
        return response;
      })
      .catch(() => caches.match(request))
  );
});
