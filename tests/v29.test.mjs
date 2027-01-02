import { settle } from './settle.mjs'; import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs'; import { JSDOM, VirtualConsole } from 'jsdom'; import { fileURLToPath } from 'node:url';
const U = f => new URL('../' + f, import.meta.url), R = f => readFileSync(U(f), 'utf8'); const db = JSON.parse(R('photos.json'));
const w = { document: { addEventListener() {} } }; for (const f of ['data', 'explore', 'photos', 'photo', 'housemap']) new Function('window', 'document', R(f + '.js'))(w, w.document);
test('every photo is one real file with alt text, a name, an open license and its source', () => {
  assert.ok(db.length >= 140); assert.equal(new Set(db.map(p => p.f)).size, db.length); assert.equal(new Set(db.map(p => p.page || p.f)).size, db.length, 'same photo twice');
  for (const p of db) { assert.ok(p.alt.length > 15 && p.by, p.f); if (p.src !== 'Student photo') { assert.match(p.lic, /^(CC0|Public domain|CC BY(-SA)? \d\.\d)$/, p.f); assert.match(p.page, /^https:\/\/(commons\.wikimedia\.org|www\.flickr\.com)\//, p.f); } for (const s of ['', '-s']) assert.ok(existsSync(U(`photos/${p.f}${s}.webp`)), p.f + s); assert.ok(statSync(U(`photos/${p.f}-s.webp`)).size < 110e3, p.f + ' small file is too big'); }
  assert.equal(readdirSync(U('photos')).length, db.length * 2, 'a photo file nobody credits'); assert.equal(w.SSPhoto.all.length, db.length);
});
test('no two hidden places open with the same picture, and photo keys are real', () => {
  const first = w.SS_D.places.map(p => w.SSPhoto.list(p.id)[0]).filter(Boolean).map(p => p.f); assert.equal(new Set(first).size, first.length); assert.ok(first.length >= 25);
  const ok = new Set([...w.SS_D.places.map(p => p.id), ...w.SS.resources.map(r => 'r-' + r.id)]); for (const p of db) for (const k of p.at) if (k.startsWith('r-')) assert.ok(ok.has(k), k);
});
test('housing: rents are dated, sourced and expire, and nothing invents one', () => {
  const { H, each, fresh, STALE } = w.SS_HM; assert.ok(H.length >= 20 && STALE <= 60); assert.equal(new Set(H.map(h => h.id)).size, H.length);
  for (const h of H) { assert.ok(h.y > 36.85 && h.y < 37.15 && h.x > -122.2 && h.x < -121.7, h.n); assert.ok(h.ad && h.mi > 1 && h.min > 3 && h.stop, h.n); if (h.rent) { assert.match(h.on, /^20\d\d-\d\d-\d\d$/); assert.ok(h.rs && (h.plans || h.ru), h.n); h.rent.forEach(([b, lo, hi]) => assert.ok(lo > 1000 && hi >= lo, h.n + b)); assert.ok(fresh(h, '2027-01-05')); assert.ok(!fresh(h, '2027-06-01')); assert.equal(each(h, 2, 0, '2027-06-01'), null); } else assert.equal(each(h, 2, 0, '2027-01-05'), null); }
  const l = H.find(h => h.id === 'landing'); assert.equal(each(l, 2, 0, '2027-01-05').v, 3409 / 2); assert.equal(each(l, 3, 0, '2027-01-05'), null); assert.equal(each(l, 4, 1, '2027-01-05').v, 3409 / 4);
  assert.doesNotMatch(R('housemap.js').split('window.SSHouseMap')[0], /unsafe|sketchy|dangerous|good schools/i);
});
test('service worker: photos keep their own cache, every script is cached with this version', () => {
  const sw = R('sw.js'), html = R('index.html'), v = /const V = '([^']+)'/.exec(sw)[1]; assert.ok(sw.includes("'ss-photos'") && sw.includes('k !== PHOTOS')); assert.ok(!/photos\/.*webp/.test(sw));
  for (const m of html.matchAll(/<script(?: fetchpriority="low")? src="([\w]+\.js)\?v=([^"]+)"/g)) { assert.equal(m[2], v); assert.ok(sw.includes(`'${m[1]}'`), m[1]); } ['housemap.js', 'housing.js', 'ahead.js'].forEach(f => assert.ok(sw.includes(`'${f}'`)));
});
test('in the page: gallery, filters, saving, a place with no photo, the photo viewer and the housing list', async t => {
  const errs = [], vc = new VirtualConsole(); vc.on('jsdomError', e => { if (!/Not implemented|Could not load/.test(e.message)) errs.push(e.message); });
  const d = await JSDOM.fromFile(fileURLToPath(U('index.html')), { runScripts: 'dangerously', resources: 'usable', virtualConsole: vc, pretendToBeVisual: true, beforeParse(x) { x.matchMedia = () => ({ matches: false }); x.scrollTo = () => {}; x.Element.prototype.scrollIntoView = () => {}; const m = new Map(); Object.defineProperty(x, 'localStorage', { value: { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) } }); } }), x = d.window, $$ = s => [...x.document.querySelectorAll(s)]; t.after(() => x.close()); await new Promise(r => x.addEventListener('load', r));
  const go = async (h, ms = 150) => { x.location.hash = h; await settle(x, ms); };
  assert.ok($$('#v-home img').length >= 6 && $$('#v-home img').length <= 20 /* more photos since v37; only the ones near the screen load */ && $$('#v-home img').every(i => i.getAttribute('loading') === 'lazy'), 'home shows real photos, and each waits until it’s near the screen'); await go('hidden'); assert.equal($$('.pcard2 img').length, 9, 'a short gallery first'); $$('#hdAll')[0].click(); assert.ok($$('.pcard2 img').length >= 25); assert.ok($$('[data-art]').length >= 20, 'places with no photo get a drawing, and say so'); assert.match(x.document.querySelector('.nophs').textContent, /these are drawings/); assert.ok($$('.pcard2 img').every(i => i.getAttribute('loading') === 'lazy' || i.closest('.lead')));
  $$('[data-tg=sunset]')[0].click(); assert.ok($$('.pcard2').length > 5); $$('.pcard2 [data-hs]')[0].click(); assert.equal(JSON.parse(x.localStorage.getItem('ss_hsave')).length, 1);
  await go('hidden/labyrinth'); assert.match(x.document.querySelector('#v-more').textContent, /See actual photos/); assert.equal($$('#v-more img').length <= 3, true);
  await go('hidden/squiggle'); assert.match(x.document.querySelector('.gal').textContent, /CC BY/); $$('.shotb')[0].click(); assert.match(x.document.querySelector('#lbx').textContent, /1 of 4/);
  await go('housing/map', 700); assert.equal($$('.hmli').length, x.SS_HM.H.length); const f = x.document.getElementById('hmF'); f.elements.namedItem('b').value = '1800'; f.dispatchEvent(new x.Event('input', { bubbles: true })); $$('[data-h=landing]')[0].click(); { const g = w.SS_HM.H.find(h => h.id === 'landing'), now = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' }); assert.match(x.document.querySelector('.hmd').textContent, w.SS_HM.fresh(g, now) ? /3,409/ : /Rent: ask them/); } // an old rent hides itself, on purpose
 assert.equal(x.localStorage.getItem('ss_hprefs'), null, 'nothing kept without a yes');
  await go('photos'); assert.match(x.document.querySelector('#v-more').textContent, /isn’t open yet/); assert.deepEqual(errs, []);
});
