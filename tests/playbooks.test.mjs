// Every major has its own playbook, every interest has a next step, and nothing promises money.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const w = {}; for (const f of ['data.js', 'passions.js', 'explore.js', 'kit.js', 'playbooks.js']) new Function('window', readFileSync(fileURLToPath(new URL('../' + f, import.meta.url)), 'utf8'))(w); const P = w.SS_P, D = w.SS;
test('75 majors, each written on its own', () => {
  assert.equal(P.list.length, 75); assert.equal(new Set(P.list.map(m => m.id)).size, 75); assert.deepEqual(P.list.map(m => [m.id, m.n, m.deg]), w.SS_K.majors);
  for (const k of ['common', 'rare', 'tools', 'project', 'late', 'mistake']) { const s = P.list.map(m => m[k]); assert.ok(s.every(Boolean), k); assert.equal(new Set(s).size, 75, 'two majors share the same ' + k); }
  for (const m of P.list) assert.match(m.cat, /^https:\/\/catalog\.ucsc\.edu\/en\/current\//);
});
test('every field points at real links, clubs and pages', () => {
  const clubs = new Set(D.clubs.map(c => c.n)), R = new Set(D.resources.map(r => r.id)), I = new Set(D.into.map(r => r.id));
  for (const [k, f] of Object.entries(P.F)) { assert.ok(P.list.some(m => m.f === k), k); for (const l of [...f.uc, ...f.org, ...f.learn]) assert.match(P.LK[l][1], /^https:\/\//, l); for (const c of f.clubs) assert.ok(clubs.has(c), c); assert.equal(f.four.length, 4); assert.equal(f.two.length, 4); assert.notDeepEqual(f.four, f.two); for (const [, u] of f.go) { const [a, b] = u.split('/'); if (a === 'r') assert.ok(R.has(b), u); if (a === 'into') assert.ok(I.has(b), u); } }
});
test('every interest has a start, a month of steps and a next step, with no promises', () => {
  for (const i of D.into) { const g = D.grow[i.id]; assert.ok(g && g.w && g.f && g.m && g.j && g.n, i.id); assert.ok(i.start.length >= 3 && i.plan.length === 4, i.id); assert.doesNotMatch(Object.values(g).join(' '), /guarantee|get rich|easy money|\$\d{3,}/i, i.id); }
});
