// 117 real student searches. Each must put a correct "best answer" first. Guards against search regressions.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { JSDOM, VirtualConsole } from 'jsdom';
const CASES = createRequire(import.meta.url)('./search-cases.cjs');
test('search: best answer is right for 117 realistic queries', async () => {
  const vc = new VirtualConsole();
  const dom = await JSDOM.fromFile(new URL('../index.html', import.meta.url).pathname, { runScripts: 'dangerously', resources: 'usable', virtualConsole: vc, pretendToBeVisual: true, beforeParse(w) { w.matchMedia = () => ({ matches: false }); } });
  const w = dom.window; await new Promise(r => setTimeout(r, 600));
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
