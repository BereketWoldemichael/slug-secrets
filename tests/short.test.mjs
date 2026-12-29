// Keeps the site quick to read: one plain line first, a button that says what it does, and nothing important lost.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import vm from 'node:vm';
const at = f => new URL('../' + f, import.meta.url), w = {}; w.window = w; w.document = { addEventListener() {}, documentElement: {} }; vm.createContext(w);
for (const f of ['config', 'lib', 'beta', 'parking', 'data', 'short']) try { vm.runInContext(readFileSync(at(f + '.js'), 'utf8'), w); } catch (e) { /* needs a page */ }
const D = w.SS, T = w.SS_S, words = s => s.trim().split(/\s+/).length;
test('every resource has a short line, a place and its own button', () => {
  for (const r of D.resources) { const s = T.S[r.id]; assert.ok(s, 'no short line: ' + r.id); assert.ok(words(s[0]) <= 26, `${r.id} is ${words(s[0])} words`); assert.ok(s[1] && s[2], r.id); assert.ok(r.d && r.h, r.id + ' keeps its details'); assert.doesNotMatch(s[2], /learn more|official page|click here/i); }
  for (const k in T.S) assert.ok(D.resources.some(r => r.id === k), 'left over: ' + k);
});
test('numbers in a short line match the checked details', () => {
  for (const r of D.resources) { const full = [r.t, r.d, r.h, JSON.stringify(r.m || {})].join(' ').replace(/,/g, ''), said = (T.S[r.id][0] + ' ' + T.S[r.id][1]).replace(/,/g, ''); for (const n of said.match(/\d+(?:\.\d+)?/g) || []) assert.ok(new RegExp('(^|[^\\d])' + n.replace('.', '\\.') + '([^\\d]|$)').test(full), `${r.id}: ${n} is not in the details`); }
});
test('every rule has a plain version, and no page says “Official page” or “Learn more” on a button', () => {
  for (const p of D.policies) assert.ok(T.RULE[p.id] && words(T.RULE[p.id]) <= 22, p.id);
  for (const f of ['app', 'more', 'kit', 'map', 'explore', 'discover', 'daily', 'pickup', 'tour']) assert.doesNotMatch(readFileSync(at(f + '.js'), 'utf8'), />\s*(Official page|Learn more|Click here)\b/, f);
});
test('the writing stays human', () => {
  const all = JSON.stringify([T.S, T.RULE, T.HELP]); assert.doesNotMatch(all, /comprehensive|leverage|seamless|empower|utilize|delve|curated|holistic|enhance|facilitat|—/i);
});
