/* Offline support.
   Pages: network first, so an update shows up right away; the saved copy is only for offline.
   Files: cache first, and every one carries ?v=VERSION so old and new files never mix.
   Live data (data/*.json): network only, so nothing old is shown as live. */
const V = '12.0.0', VERSION = 'ss-v' + V;
const CODE = ['styles.css', 'app.js', 'lib.js', 'parking.js', 'map.js', 'geo.js', 'data.js', 'features.js', 'guides.js', 'walk.js', 'walk.json', 'more.js', 'scene.js', 'config.js'];
const STATIC = ['./', 'index.html', 'access.json', 'vendor/leaflet/leaflet.js', 'vendor/leaflet/leaflet.css', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon.svg', ...CODE.map(f => f + '?v=' + V)];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(STATIC.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/data/')) { e.respondWith(fetch(e.request).catch(() => new Response('null', { status: 503 }))); return; }
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(h => h || caches.match('index.html')))); return; }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); } return res; }).catch(() => caches.match(e.request, { ignoreSearch: true }))));
});
