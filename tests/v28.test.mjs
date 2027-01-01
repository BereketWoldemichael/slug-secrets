import { settle } from './settle.mjs'; import { mean } from './mean.mjs';
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { JSDOM, VirtualConsole } from 'jsdom'; import { fileURLToPath } from 'node:url';
const R = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
globalThis.window = globalThis; globalThis.document ??= { addEventListener() {} };
for (const f of ['data', 'passions', 'catalog', 'playbooks', 'gameplan', 'depth', 'ahead', 'housing']) (0, eval)(R(f + '.js'));
const A = globalThis.SS_AH, H = globalThis.SS_HO, P = globalThis.SS_P, D = globalThis.SS_DP.D;
test('every 4+1 path has an official page, a GPA line, a window in order and real major ids', () => {
  assert.equal(A.M.length, 19); const ids = new Set(P.list.map(m => m.id));
  for (const p of A.M) { assert.match(p.u, /^https:\/\/(catalog|ocean)\.ucsc\.edu\//, p.id); assert.ok(p.gpa && p.now.length && p.senior, p.id); assert.ok(A.n4(p.from) <= A.n4(p.by), p.id); p.maj.forEach(m => assert.ok(ids.has(m), p.id + ' ' + m)); }
  assert.doesNotMatch(R('ahead.js'), /you(’re| are) eligible|you qualify|you will get in/i);
});
test('timing moves with the year and the date', () => {
  const cse = A.M.find(p => p.id === 'cse'), st = (y, d) => A.status(cse, A.stage(y, d));
  assert.equal(st(1, '2026-10-01'), 'early'); assert.equal(st(3, '2026-12-31'), 'open'); assert.equal(st(3, '2027-05-01'), 'last'); assert.equal(st(4, '2027-01-10'), 'late');
  assert.deepEqual(A.stage(3, '2026-12-31'), [3, 2]); assert.deepEqual(A.stage(3, '2026-12-05'), [3, 1]);
});
test('the career finder covers every career, and the timeline never states an exact deadline as fact for a future year', () => {
  for (const c of globalThis.SS_GP.C) { assert.ok(A.TAG[c.id], c.id); assert.ok(D[c.id], c.id); }
  A.T.forEach(x => assert.doesNotMatch(x.t + x.why, /20(27|28|29)/, x.t));
});
test('housing: numbers in range, no safety ranking, no invented listings, every link is https', () => {
  H.RENT.forEach(r => assert.ok(r[2] <= r[4] && r[4] <= r[3], r[0])); H.AREAS.forEach(a => assert.ok(a[1] > 0 && a[1] < 30, a[0]));
  assert.doesNotMatch(H.AREAS.flat().join(' '), /\bsafe(r|st)?\b|dangerous|crime|sketchy|bad area|good area/i);
  for (const [, l] of H.LINKS({ b: 1200, n: 2, room: '', car: 0, when: '' })) l.forEach(x => assert.match(x[1], /^(https:|#)/, x[0]));
});
test('college classes: KRSG 2 is here, no duplicates, every one has an official link', () => {
  const c = globalThis.SS.courses; assert.equal(new Set(c.map(x => x.code)).size, c.length); const k = c.find(x => x.code === 'KRSG 2'); assert.equal(k.title, 'The Power of Filmmaking'); assert.equal(k.credits, 3);
  assert.ok(globalThis.SS_CAT.added > 200); c.filter(x => x.checked === '2026-12-31').forEach(x => assert.match(x.url, /^https:\/\/catalog\.ucsc\.edu\/en\/current\/general-catalog\/courses\/[\w-]+\/(lower|upper)-division\/[a-z]{4}-\d+[a-z]*$/, x.code));
});
test('in the page: recent searches skip private things, shortcuts save themselves and undo, new pages render', async t => {
  const errs = [], vc = new VirtualConsole(); vc.on('jsdomError', e => { if (!/Not implemented|Could not load/.test(e.message)) errs.push(e.message); });
  const d = await JSDOM.fromFile(fileURLToPath(new URL('../index.html', import.meta.url)), { runScripts: 'dangerously', resources: 'usable', virtualConsole: vc, pretendToBeVisual: true, beforeParse(x) { x.matchMedia = () => ({ matches: false }); x.scrollTo = () => {}; const m = new Map(); Object.defineProperty(x, 'localStorage', { value: { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k), clear: () => m.clear() } }); } }), w = d.window, ls = k => JSON.parse(w.localStorage.getItem(k) || 'null'); t.after(() => w.close()); await new Promise(r => w.addEventListener('load', r));
  const go = async (h, t = 60) => { w.location.hash = h; await settle(w, t); }, rq = () => ls('ss_rq') || [];
  await mean(w); for (const q of ['camera rental', 'i feel so alone', 'plan b', 'im hungry and broke', 'someone touched me', 'i want to die', 'i got evicted', 'krsg2']) await go('search/' + encodeURIComponent(q));
  assert.deepEqual(rq(), ['krsg2', 'camera rental']);
  await go('me/settings', 120); const off = w.document.querySelector('[data-rqo]'); assert.ok(off); off.click(); assert.deepEqual(rq(), []); await go('search/yoga'); assert.deepEqual(rq(), []);
  await go('home'); await go('me/settings', 120); w.document.getElementById('favEdit').click(); const b = [...w.document.querySelectorAll('.favpick input')], on = b.find(x => x.checked); on.click(); assert.ok(!ls('ss_favs').includes(on.value)); w.document.getElementById('favUndo').click(); assert.ok(ls('ss_favs').includes(on.value));
  for (const [h, re] of [['housing', /Find somewhere to live/], ['housing/cost', /What it really costs/], ['masters', /one more year/], ['ahead', /too late/], ['path', /Find your path/], ['compare/swe,data', /Data and AI/], ['class/krsg-2', /Power of Filmmaking/], ['major/cs-bs', /Common mistake/]]) { await go(h, 700); assert.match(w.document.querySelector('.view:not([hidden])').textContent, re, h); }
  assert.deepEqual(errs, []);
});
