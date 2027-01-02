/* Offline support.
   Pages: network first, so an update shows up right away; the saved copy is only for offline.
   Files: cache first, and every one carries ?v=VERSION so old and new files never mix.
   Live data (data/*.json): network only, so nothing old is shown as live. */
const V = '38.0.0', VERSION = 'ss-v' + V;
const CODE = ['slug.js', 'stamps.js', 'mentor.js', 'front.js', 'early.js', 'deep.js', 'majors.js', 'forme.js', 'move.js', 'letters.js', 'styles.css', 'app.js', 'lib.js', 'beta.js', 'parking.js', 'map.js', 'geo.js', 'data.js', 'features.js', 'intent.js', 'guides.js', 'care.js', 'explore.js', 'walk.js', 'walk.json', 'more.js', 'daily.js', 'discover.js', 'welcome.js', 'tour.js', 'short.js', 'art.js', 'cal.js', 'passions.js', 'playbooks.js', 'career.js', 'gameplan.js', 'depth.js', 'programs.js', 'photos.js', 'photo.js', 'housemap.js', 'dreamlex.js', 'getahead.js', 'dream.js', 'real.js', 'sig.js', 'life.js', 'nextschool.js', 'opps.js', 'kit.js', 'bro.js', 'scene.js', 'config.js', 'catalog.js', 'housing.js', 'ahead.js'];
const STATIC = ['./', 'index.html', 'access.json', 'vendor/leaflet/leaflet.js', 'vendor/leaflet/leaflet.css', 'manifest.webmanifest', 'fonts/national-park.woff2', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon.svg', ...CODE.map(f => f + '?v=' + V)];
const PHOTOS = 'ss-photos', KEEP = 60; // photos you've seen, newest 60. Their names never change, so they outlive an update
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(STATIC.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
// Versions before 12.0.1 can't refresh themselves (and v8 to v11.0.0 open their saved copy first), so reload those pages once.
// From 12.0.1 on, the page checks for updates itself and waits if someone is typing.
const cantUpdateSelf = k => { const m = /^ss-v(\d+)\.(\d+)\.(\d+)$/.exec(k); return /^ss-v/.test(k) && (!m || +m[1] < 12 || (+m[1] === 12 && +m[2] === 0 && +m[3] === 0)); };
self.addEventListener('activate', e => { e.waitUntil((async () => {
  const old = (await caches.keys()).filter(k => k !== VERSION && k !== PHOTOS); const stuck = old.some(cantUpdateSelf);
  await Promise.all(old.map(k => caches.delete(k))); await self.clients.claim();
  if (stuck) for (const c of await self.clients.matchAll({ type: 'window' })) { try { c.navigate(c.url).catch(() => {}); } catch (x) {} } // not awaited: the reload waits for this worker
})()); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/data/')) { e.respondWith(fetch(e.request).catch(() => new Response('null', { status: 503 }))); return; }
  if (url.pathname.includes('/photos/')) { e.respondWith(caches.open(PHOTOS).then(async c => { const hit = await c.match(e.request); if (hit) return hit; const r = await fetch(e.request); if (r.ok) { c.put(e.request, r.clone()).then(async () => { const k = await c.keys(); if (k.length > KEEP) await Promise.all(k.slice(0, k.length - KEEP).map(x => c.delete(x))); }).catch(() => {}); } return r; })); return; }
  if (e.request.mode === 'navigate' && /\/s\/\w+\/[\w-]+\.html$/.test(url.pathname)) { const [, k, id] = /\/s\/(\w+)\/([\w-]+)\.html$/.exec(url.pathname); e.respondWith(Promise.resolve(Response.redirect(self.registration.scope + '#' + k + '/' + id))); return; } // shared links open instantly, even offline
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(h => h || caches.match('index.html')))); return; }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); } return res; }).catch(() => caches.match(e.request, { ignoreSearch: true }))));
});
