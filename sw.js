/* Offline support. Static files: cache first. Live data (data/*.json): network first, so the free food radar is never served stale from cache. */
const VERSION = 'ss-v11-beta1';
const STATIC = ['./', 'index.html', 'styles.css', 'app.js', 'lib.js', 'parking.js', 'map.js', 'geo.js', 'access.json', 'vendor/leaflet/leaflet.js', 'vendor/leaflet/leaflet.css', 'data.js', 'features.js', 'guides.js', 'walk.js', 'walk.json', 'more.js', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(STATIC.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/data/')) { e.respondWith(fetch(e.request).catch(() => new Response('null', { status: 503 }))); return; }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => { const copy = res.clone(); if (res.ok) caches.open(VERSION).then(c => c.put(e.request, copy)); return res; })));
});
