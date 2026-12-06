const CACHE_NAME = 'rj-sovereign-arcade-v5';
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  // Network-first for HTML and JSON so updates & new covers always show immediately
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
