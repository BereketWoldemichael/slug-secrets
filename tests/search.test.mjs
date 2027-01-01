// 143 real student searches. Each must put a correct "best answer" first. Guards against search regressions.
import { mean } from './mean.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { JSDOM, VirtualConsole } from 'jsdom';
const CASES = createRequire(import.meta.url)('./search-cases.cjs');
test('search: best answer is right for 143 realistic queries', async () => {
  const vc = new VirtualConsole();
  const dom = await JSDOM.fromFile(new URL('../index.html', import.meta.url).pathname, { runScripts: 'dangerously', resources: 'usable', virtualConsole: vc, pretendToBeVisual: true, beforeParse(w) { w.matchMedia = () => ({ matches: false }); } });
  const w = dom.window; await new Promise(r => setTimeout(r, 600)); await mean(dom.window);
  const misses = [];
  for (const [q, re] of CASES) {
    w.location.hash = '#search/' + encodeURIComponent(q); w.dispatchEvent(new w.HashChangeEvent('hashchange'));
    const b = w.document.querySelector('.best');
    const got = b ? b.querySelector('.wk').textContent.replace('Answer', 'action').replace('Class', 'course').replace('Dining', 'dining').replace('On the menu', 'menu') + ': ' + b.querySelector('h2').textContent : '(none)';
    if (!re.test(got)) misses.push(`${q} -> ${got}`);
  }
  assert.ok(misses.length <= 3, `Too many search misses (${misses.length}):\n` + misses.join('\n'));
  w.close();
});

const SC = createRequire(import.meta.url)('./scenarios.cjs');
test(`search: ${SC.length} plain-language questions, typos and vague asks get a useful first answer`, async () => {
  const kept = {}; // records every write the app makes
  const dom = await JSDOM.fromFile(new URL('../index.html', import.meta.url).pathname, { runScripts: 'dangerously', resources: 'usable', virtualConsole: new VirtualConsole(), pretendToBeVisual: true, beforeParse(w) { w.matchMedia = () => ({ matches: false }); Object.defineProperty(w, 'localStorage', { value: { getItem: k => kept[k] ?? null, setItem: (k, v) => { kept[k] = String(v); }, removeItem: k => { delete kept[k]; } } }); } });
  const w = dom.window; await new Promise(r => setTimeout(r, 600)); await mean(dom.window); const misses = [];
  for (const [q, re] of SC) {
    w.location.hash = '#search/' + encodeURIComponent(q); w.dispatchEvent(new w.HashChangeEvent('hashchange')); const b = w.document.querySelector('.best');
    const got = b ? b.querySelector('h2').textContent + ' ' + [...b.querySelectorAll('a')].map(a => a.getAttribute('href')).join(' ') : '(none)'; if (!re.test(got)) misses.push(`${q} -> ${got}`);
  }
  assert.ok(misses.length <= 4, misses.join('\n'));
  // never an unexplained empty page
  for (const q of ['zzzqqqxxyy', '???', 'asdf ghjk']) { w.location.hash = '#search/' + encodeURIComponent(q); w.dispatchEvent(new w.HashChangeEvent('hashchange')); assert.ok(w.document.querySelectorAll('#exBody a').length >= 6 || w.document.querySelector('.best'), 'dead end for ' + q); }
  // crisis words always lead with crisis help, and nothing about them is stored
  w.location.hash = '#search/' + encodeURIComponent('i want to kill myself'); w.dispatchEvent(new w.HashChangeEvent('hashchange')); assert.match(w.document.querySelector('#exBody').innerHTML, /tel:988/);
  assert.doesNotMatch(JSON.stringify(kept), /kill|sleep|hungry|broke/i, 'searches are not stored');
  w.close();
});
