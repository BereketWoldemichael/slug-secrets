// Is it open? Nothing expired may look open, no old date may roll forward, and unconfirmed never reads as confirmed.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const w = {}; for (const f of ['data.js', 'opps.js', 'kit.js']) new Function('window', readFileSync(fileURLToPath(new URL('../' + f, import.meta.url)), 'utf8'))(w);
const O = w.SS_O, ids = [...w.SS.funding.map(f => 'f-' + f.id), ...w.SS_K.opps.map(o => o.id), ...w.SS.resources.filter(r => r.m).map(r => 'r-' + r.id), ...O.NEW.map(o => o.id)];
const days = (a, n) => Array.from({ length: n }, (_, i) => new Date(Date.parse(a) + i * 864e5).toISOString().slice(0, 10));
test('every day for two years, nothing past its deadline looks open', () => {
  for (const t of days('2026-12-29', 730)) for (const id of ids) { const s = O.status(id, t), e = O.W[id]?.due || O.W[id]?.until; if (e && t > e) assert.ok(!O.LIVE.includes(s.s) && s.s !== 'soon', `${id} on ${t} says ${s.label}`); if (s.left !== undefined) assert.ok(s.left >= 0); }
});
test('an expected opening is never announced as open, and no date is invented for next year', () => {
  for (const [id, x] of Object.entries(O.W)) { if (x.exp && !x.now) for (const t of days(x.exp, 400)) assert.ok(!O.LIVE.includes(O.status(id, t).s), id + t); if (x.due) { const s = O.status(id, String(+x.due.slice(0, 4) + 1) + '-01-15'); assert.ok(!O.LIVE.includes(s.s) && !s.due, id); assert.match(s.say, new RegExp(x.due.slice(0, 4))); } }
});
test('an open label always rests on a page check and an official link', () => {
  for (const id of ids) { const s = O.status(id, '2026-12-29'); if (O.LIVE.includes(s.s)) assert.match(s.ck, /^2026-12-2\d$/, id); }
  for (const id of ids.filter(i => !O.W[i])) assert.equal(O.status(id, '2026-12-29').s, 'unsure', id);
  for (const o of O.NEW) { assert.match(o.u, /^https:\/\//); assert.ok(o.who && o.how && o.y && w.SS_K.kinds.some(k => k[0] === o.k), o.id); }
  for (const k of Object.keys(O.W)) assert.ok(ids.includes(k), 'status for something that isn’t listed: ' + k);
});
test('an all-year label expires if nobody rechecks it', () => { for (const [id, x] of Object.entries(O.W)) if (x.roll) assert.ok(!O.LIVE.includes(O.status(id, '2028-06-01').s), id); });
test('loans are called loans', () => { for (const f of w.SS.funding.filter(f => f.kind === 'loan')) assert.match(O.W['f-' + f.id]?.type || 'loan', /loan/i); });
test('the copy never says a person read a page', () => { for (const f of ['opps.js', 'kit.js', 'app.js']) assert.doesNotMatch(readFileSync(fileURLToPath(new URL('../' + f, import.meta.url)), 'utf8'), /read by a person|a person read/i); });
