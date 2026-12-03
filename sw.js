// Hält die App-Hülle offline bereit. Spruch, Stimme und Video kommen immer frisch von Google.
const CACHE = 'morgenspruch-v6';
const DATEIEN = ['./', 'index.html', 'manifest.webmanifest', 'hintergrund.jpg', 'maskottchen.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // Google-Anfragen nie zwischenspeichern
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(r => { const kopie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, kopie)); return r; })
      .catch(() => caches.match(e.request))
  );
});
