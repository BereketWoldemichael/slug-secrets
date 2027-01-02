// The registry in features.js is the only list of features. These checks fail when something is added to the app but not listed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const rd = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const w = {}; for (const f of ['data.js', 'geo.js', 'features.js', 'guides.js', 'care.js', 'explore.js', 'walk.js']) new Function('window', rd(f))(w);
const { list, cats, answers } = w.SS_F, G = w.SS_G, D = w.SS, app = rd('app.js'), more = rd('more.js');
const goes = list.map(f => f.go), has = r => goes.some(g => g === r || g.startsWith(r + '/') || g.startsWith(r + ','));
test('every tool, tab and page in the app is registered', () => {
  const keys = n => [...new RegExp(`const ${n} = \\[(.*)\\];`).exec(app)[1].matchAll(/\['([a-z]+)', '/g)].map(m => m[1]);
  for (const k of keys('TOOLS')) assert.ok(has('tool/' + k), 'tool/' + k);
  for (const k of keys('MORETABS')) if (k !== 'all') assert.ok(has(k) || has('explore/' + k), k);
  for (const k of keys('EXTABS')) if (!['more', 'advice'].includes(k)) assert.ok(has('explore/' + k), 'explore/' + k);
  for (const m of app.matchAll(/data-pt="([a-z]+)"/g)) if (m[1] !== 'tools') assert.ok(has('plan/' + m[1]) || has(m[1]), 'plan/' + m[1]);
  for (const k of /const pages = \{([^}]*)\}/.exec(more)[1].split(',').map(x => x.split(':')[0].trim())) if (k !== 'all') assert.ok(has(k), k);
});
test('registry entries are complete, unique and in known categories', () => {
  assert.equal(new Set(list.map(f => f.id)).size, list.length); const ck = new Set(cats.map(c => c[0]));
  for (const f of list) { assert.ok(f.n && f.d && f.go && f.i, f.id); f.c.forEach(c => assert.ok(ck.has(c), f.id + ' ' + c)); assert.ok(app.includes(`  ${f.i}: `) || new RegExp(`\\b${f.i}: ['\`]`).test(app), 'icon ' + f.i); }
  for (const [k] of cats) assert.ok(list.some(f => f.c.includes(k)), 'empty category ' + k);
});
test('every link inside answers and guides opens something real', () => {
  const S = a => new Set(a.map(x => x.id)); const M = { r: S(D.resources), sos: S(D.survival), say: S(D.templates), into: S(D.into), c: S(D.collections), first: S(G.first), admin: S(G.admin) };
  const all = [...goes, ...answers.flatMap(a => a.a.map(x => x[1])), ...G.first.flatMap(a => a.links.map(x => x[1])), ...G.admin.flatMap(a => a.links.map(x => x[1])), ...G.friends.map(f => f.to).filter(Boolean)];
  for (const r of all) { const [a, b] = r.split('/'); if (M[a] && b && !/^https:|^tel:/.test(r)) assert.ok(M[a].has(b), 'dead route ' + r); }
});
test('newcomer labels always carry the reason, and spots use real buildings', () => {
  const B = new Set(w.SS_GEO.buildings.map(b => b[0])); for (const s of G.spots) { assert.ok(s.at || B.has(s.b), s.n); assert.match(s.u, /^https:/); s.tags.forEach(t => assert.ok(G.spotTags.some(x => x[0] === t) || t === 'book', t)); }
  for (const f of G.friends) assert.ok(f.v === '' || f.v.length > 15, f.t);
  for (const a of G.admin) for (const [d] of a.d) assert.match(d, /^20\d\d-\d\d-\d\d$/);
});
test('walking estimates are sane for every pair of campus classrooms we sample', () => {
  const net = JSON.parse(rd('walk.json')), W = w.SSWalk, C = w.SS_GEO.places.filter(p => p.c === 'class');
  for (let i = 0; i < C.length; i += 6) for (let j = 3; j < C.length; j += 11) { const r = W.route(net, C[i], C[j]); assert.ok(r, C[i].n + ' ' + C[j].n); const line = W.metres(C[i].y, C[i].x, C[j].y, C[j].x); assert.ok(r.mins < 45 && (line < 120 || r.m >= line * 0.95), `${C[i].n} ${C[j].n} ${r.mins}`); const f = W.route(net, C[i], C[j], { noStairs: true }); assert.ok(!f || f.stairs === 0); }
  assert.equal(W.verdict(8, 15).k, 'yes'); assert.equal(W.verdict(11, 15).k, 'tight'); assert.equal(W.verdict(14, 15).k, 'risky'); assert.equal(W.verdict(20, 15).k, 'no');
});
test('no outdated GET app instructions are left', () => { for (const f of ['data.js', 'guides.js', 'care.js', 'explore.js', 'features.js']) assert.doesNotMatch(rd(f), /Use the GET|GET Mobile|open the GET/i); });
test('the site stays unlisted', () => { assert.match(rd('index.html'), /noindex, nofollow/); });
test('every file carries the same version, so updates never mix old and new code', () => {
  const html = rd('index.html'), v = /app-version" content="([^"]+)/.exec(html)[1]; assert.match(rd('sw.js'), new RegExp(`const V = '${v.replaceAll('.', '\\.')}'`)); assert.equal(JSON.parse(rd('package.json')).version, v);
  const s = [...html.matchAll(/<script(?: fetchpriority="low")? src="([a-z]+\.js)([^"]*)"/g)]; assert.ok(s.length >= 10); for (const m of s) { assert.equal(m[2], '?v=' + v, m[1]); assert.ok(rd('sw.js').includes(`'${m[1]}'`), m[1] + ' works offline'); }
});

test('a message with two needs gets both answers', () => { const a = w.SS_F.answer('my laptop broke and i have no money'); assert.equal(a.id, 'laptop'); assert.deepEqual(w.SS_F.also('my laptop broke and i have no money', a).map(x => x.id), ['broke']); });
test('every link in the v13 guides, friend pages and buy list goes somewhere real', () => {
  const ids = new Set(w.SS.resources.map(r => r.id)), sos = new Set(w.SS.survival.map(s => s.id)), pk = new Set(w.SS.perks.map(p => p.id));
  const ok = u => { const [a, b] = u.split('/'); return a === 'sos' ? !b || sos.has(b) : a === 'r' ? ids.has(b) : true; };
  w.SS_C.friend.forEach(f => f.share.forEach(x => assert.ok(ok(x[1]), x[1]))); w.SS.buy.forEach(b => { (b.go || []).forEach(x => assert.ok(ok(x[1]), x[1])); (b.p || []).forEach(p => assert.ok(pk.has(p), p)); b.ids.forEach(i => assert.ok(ids.has(i), i)); });
  assert.equal(sos.size, w.SS.survival.length, 'duplicate survival id'); w.SS.survival.forEach(s => { assert.ok(s.now.length >= 2 && s.options.length && s.sources.length && s.backup, s.id); });
});

test('Hidden UCSC: every place has a source, a checked date, a real pin or an honest note, and no closed or unsafe directions', () => {
  const E = w.SS_D, ids = new Set(E.places.map(p => p.id)), names = new Set([...w.SS_GEO.buildings.map(b => b[0]), ...w.SS_GEO.places.map(p => p.n)]), res = new Set(w.SS.resources.map(r => r.id)), bk = new Set(w.SS.bucket.map(b => b.t));
  assert.ok(E.places.length >= 40); assert.equal(ids.size, E.places.length);
  for (const p of E.places) { assert.match(p.u, /^https:/, p.id); assert.match(p.ck, /^20\d\d-\d\d-\d\d$/); if (p.at || p.by) assert.ok(names.has(p.at || p.by), p.id + ' pin'); if (p.r) assert.ok(res.has(p.r), p.id); p.tags.forEach(t => assert.ok(E.tags.some(x => x[0] === t) || ['rainy0', 'creative'].includes(t), t)); assert.doesNotMatch(p.n, /cave/i); }
  E.tags.forEach(([t]) => assert.ok(E.places.filter(p => p.tags.includes(t)).length >= 4, 'thin mood ' + t));
  [...E.timeline, ...E.facts].forEach(t => { if (t.p) assert.ok(ids.has(t.p), t.t); if (t.k !== 'tip') assert.match(t.u, /^https:/, t.t); }); E.lore.forEach(l => assert.ok(l.tag && l.u, l.t));
  E.passport.forEach(c => c.items.forEach(i => { if (i.startsWith('p:')) assert.ok(ids.has(i.slice(2)), i); if (i.startsWith('b:')) assert.ok(bk.has(i.slice(2)), i); }));
  assert.equal(E.colleges.length, 10);
});
