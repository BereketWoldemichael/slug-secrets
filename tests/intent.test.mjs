// Understanding: safety first, then everyday phrasing. The big evaluation sets live in tests/eval.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
const rd = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), w = {}; for (const f of ['data.js', 'features.js', 'guides.js', 'care.js', 'explore.js', 'intent.js', 'lib.js']) new Function('window', rd(f))(w);
const L = w.SSLib || w.SS_L || w.L, I = w.SSIntent;
test('every need opens pages that exist', () => { const ids = { r: w.SS.resources, sos: w.SS.survival, first: w.SS_G.first, admin: w.SS_G.admin, say: w.SS.templates, c: w.SS.collections, hidden: [...w.SS_D.places, ...w.SS_D.tags.map(t => ({ id: t[0] }))] }, go = new Set(w.SS_F.list.map(f => f.go));
  for (const [t, u] of [...I.all().flatMap(x => x.a), ...I.ASK.flatMap(x => x[2])]) { const [a, b] = u.split('/'); if (ids[a] && b) assert.ok(ids[a].some(x => x.id === b), u); else assert.ok(go.has(u) || /^(tel:|near\/|spots\/)/.test(u), t + ' ' + u); } });
test('people in danger get the safety answer', () => { for (const q of ['my boyfriend hit me', 'my ex keeps following me', 'someone is stalking me', 'i was assaulted']) assert.equal(I.guess(q)?.id, 'i-safety', q); });
test('sensitive needs are marked so nothing is remembered', () => { for (const id of ['i-safety', 'i-talk', 'i-burnout', 'i-breakup', 'i-sick', 'i-sleep', 'i-drc']) assert.equal(I.all().find(x => x.id === id).s, 1, id); });
test('one-word questions ask back, and a plain cry for help never does', () => { assert.ok(I.ask('food')); assert.ok(I.ask('housing')); assert.equal(I.ask('help'), null); assert.equal(I.ask('i want to die'), null); });
