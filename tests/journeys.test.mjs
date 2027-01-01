// Walks every journey in journeys.cjs through the real app: home page, search, the button they'd tap, the page they land on.
import { mean } from './mean.mjs';
import test from 'node:test'; import assert from 'node:assert/strict'; import { createRequire } from 'node:module'; import { readFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const req = createRequire(import.meta.url), { JSDOM, VirtualConsole, ResourceLoader } = req('jsdom'), J = req('./journeys.cjs'); const P = f => fileURLToPath(new URL('../' + f, import.meta.url));
test('realistic student journeys end where they should', { timeout: 120000 }, async () => {
  const errs = [], vc = new VirtualConsole(); vc.on('jsdomError', e => { if (!/scrollTo|Not impl/.test(e.message)) errs.push(e.message); });
  class Ld extends ResourceLoader { fetch(u, o) { return u.startsWith('file:') ? super.fetch(u, o) : Promise.resolve(Buffer.from('')); } }
  const d = await JSDOM.fromFile(P('index.html'), { runScripts: 'dangerously', resources: new Ld(), virtualConsole: vc, pretendToBeVisual: true, beforeParse(w) { w.matchMedia = () => ({ matches: false, addEventListener() {} }); w.fetch = u => /walk\.json/.test(u) ? Promise.resolve({ ok: true, json: async () => JSON.parse(readFileSync(P('walk.json'), 'utf8')) }) : Promise.reject(new Error('offline')); w.scrollTo = () => {}; } });
  const w = d.window, $ = s => w.document.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms)), go = h => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); }; await wait(500); await mean(w);
  const fails = []; let n = 0;
  for (const [who, list] of Object.entries(J)) for (const [q, best, tap, must] of list) {
    n++; const bad = m => fails.push(`${who}: "${q}" ${m}`);
    go('#home'); await wait(3); $('#hq').value = q; $('#homeSearch').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); await wait(12);
    const b = $('.best'); if (!b) { bad('found nothing'); continue; } const text = (b.querySelector('h2')?.textContent || '') + ' ' + b.textContent; if (!best.test(text)) { bad('answered "' + b.querySelector('h2')?.textContent + '"'); continue; }
    if (tap === 'crisis' || tap === 'crisisok') { if (!$('.crisis a[href^="tel:"], .best a[href^="tel:"]')) bad('showed no number to call'); if (tap === 'crisis' && !$('.crisis a[href^="tel:988"]')) bad('did not show 988 first'); continue; }
    if (typeof tap !== 'number') continue; const a = b.querySelectorAll('.row a')[tap]; if (!a) { bad('had no button to tap'); continue; } const href = a.getAttribute('href'); if (!href.startsWith('#')) { if (must) bad('left the app'); continue; }
    if (/^#(map|parking)/.test(href)) continue; go(href); await wait(12); for (let n = 0; n < 60 && /^Loading|^$/.test(($('.view:not([hidden])') || { textContent: '' }).textContent.trim()); n++) await wait(50); const v = $('#onboard').hidden ? $('.view:not([hidden])') : $('#onboard'); if (!v || v.textContent.trim().length < 80) bad('landed on an empty page: ' + href); else if (must && !must.test(v.textContent)) bad(`landed on ${href} without ${must}`); $('#onboard').hidden = true;
  }
  w.close(); console.log(`${n - fails.length} of ${n} journeys worked`); assert.ok(n >= 100); assert.deepEqual(errs, []); assert.deepEqual(fails, []);
});
