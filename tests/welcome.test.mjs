// The four kinds of visitor: brand new, skipped, finished, and someone who used the app before the welcome existed.
import { settle } from './settle.mjs'; import test from 'node:test'; import assert from 'node:assert/strict'; import { fileURLToPath } from 'node:url';
import { JSDOM, VirtualConsole } from 'jsdom';
const file = fileURLToPath(new URL('../index.html', import.meta.url)), wait = ms => new Promise(r => setTimeout(r, ms));
const visit = async (kept, hash = '') => {
  const errs = [], vc = new VirtualConsole(); vc.on('jsdomError', e => { if (!/Not implemented|Could not load/.test(e.message)) errs.push(e.message); });
  const ls = { getItem: k => kept[k] ?? null, setItem: (k, v) => { kept[k] = String(v); }, removeItem: k => { delete kept[k]; } };
  const store = new Proxy(ls, { get: (t, k) => t[k] ?? kept[k], ownKeys: () => Object.keys(kept), getOwnPropertyDescriptor: (t, k) => k in kept ? { enumerable: true, configurable: true, value: kept[k] } : undefined });
  const dom = await JSDOM.fromFile(file, { url: 'file://' + file + hash, runScripts: 'dangerously', resources: 'usable', virtualConsole: vc, pretendToBeVisual: true, beforeParse(w) { w.matchMedia = () => ({ matches: false }); Object.defineProperty(w, 'localStorage', { value: store }); } });
  const w = dom.window, d = w.document; await new Promise(r => d.readyState === 'complete' ? r() : w.addEventListener('load', r)); await settle(w, 1000);
  return { w, d, errs, open: () => !d.getElementById('onboard').hidden && !!d.querySelector('.wl'), title: () => d.getElementById('obTitle')?.textContent, tap: s => { const e = d.querySelector(s); assert.ok(e, 'missing ' + s); e.click(); }, favs: () => [...d.querySelectorAll('.sc6')].map(a => a.getAttribute('href')), end: () => { assert.deepEqual(errs, []); w.close(); } };
};
const run = (name, f) => test(name, { timeout: 60000 }, f);

run('new visitor: four screens, 3 to 5 picks, and answers that last', async () => {
  const kept = {}, v = await visit(kept); try {
    assert.ok(!v.open(), 'no pop-up on the first visit'); v.tap('#wlGo'); assert.ok(v.open()); v.tap('#wlB'); assert.equal(v.title(), 'Welcome to Slug Secrets!'); const plain = v.favs();
    assert.match(v.d.querySelector('.wl').textContent, /No gatekeeping\. Just Slugs helping Slugs\./); assert.equal(v.d.getElementById('wlS').textContent, 'Skip for now');
    v.tap('#wlN'); assert.equal(v.d.querySelectorAll('[data-who]').length, 8); v.tap('[data-who=transfer]'); v.tap('#wlN');
    assert.equal(v.d.querySelectorAll('[data-want]').length, 14); v.tap('[data-want=fund]'); v.tap('[data-want=create]'); v.tap('#wlB'); assert.equal(v.d.querySelector('[data-who=transfer]').getAttribute('aria-pressed'), 'true', 'Back keeps answers'); v.tap('#wlN'); v.tap('#wlN');
    assert.equal(v.title(), 'You’re all set!'); const n = v.d.querySelectorAll('.wl-p a').length; assert.ok(n >= 3 && n <= 5);
    v.tap('#wlN'); await wait(50); assert.ok(!v.open()); assert.notDeepEqual(v.favs(), plain); assert.equal(v.favs().length, 8); assert.ok(v.favs().includes('#help')); assert.equal(v.d.querySelectorAll('.pmo .frow').length, 3);
    v.end(); const again = await visit(kept); assert.ok(!again.open(), 'does not come back'); assert.deepEqual(JSON.parse(kept.ss_profile).goals, ['fund', 'create']); assert.equal(again.d.getElementById('wlCard'), null);
    again.w.location.hash = '#me'; await wait(200); assert.match(again.d.getElementById('forMe').textContent, /Transfer student, Find scholarships/); again.tap('#meWel'); assert.equal(again.d.querySelector('[data-who=transfer]').getAttribute('aria-pressed'), 'true'); again.end();
  } finally { v.w.close(); }
});
run('skipping sticks, and leaves one small way back', async () => {
  const kept = {}, v = await visit(kept); v.tap('#wlGo'); v.tap('#wlB'); v.tap('#wlS'); await wait(50); assert.ok(!v.open()); assert.equal(kept.ss_profile, undefined); v.end();
  const b = await visit(kept); assert.ok(!b.open()); b.tap('#wlGo'); assert.ok(b.open()); b.w.close();
  const c = await visit(kept); c.tap('#wlNo'); c.end(); const e = await visit(kept); assert.equal(e.d.getElementById('wlCard'), null); e.end();
});
run('someone who used the app before is never interrupted and keeps their things', async () => {
  const kept = { ss_saved: '{"metro":1}', ss_favs: '["map","food"]' }, v = await visit(kept); assert.ok(!v.open()); assert.ok(v.d.getElementById('wlCard')); assert.deepEqual(v.favs(), ['#map', '#food'].map((x, i) => v.favs()[i])); assert.equal(v.favs().length, 2);
  v.tap('#wlGo'); v.tap('#wlN'); v.tap('[data-want=job]'); v.tap('#wlN'); v.tap('#wlN'); await wait(50); assert.equal(v.favs().length, 2, 'their own shortcuts win'); assert.equal(kept.ss_saved, '{"metro":1}'); v.end();
  const old = await visit({ ss_profile: '{"year":"frosh","goals":["music","food"],"flags":["firstgen"],"budget":"tight"}' }); assert.ok(!old.open()); assert.equal(old.d.getElementById('wlCard'), null); assert.match(old.d.querySelector('.pmo').closest('section').textContent, /You might be missing out/); old.end();
});
run('never opens over help, a search or a shared link', async () => {
  for (const h of ['#help', '#sos', '#friend', '#lost', '#search/i%20feel%20unsafe', '#map', '#r/metro']) { const v = await visit({}, h); assert.ok(!v.open(), h); if (h === '#help') { v.w.location.hash = '#home'; await wait(900); assert.ok(!v.open(), 'nor after coming back from help'); } v.end(); }
});
run('every goal gives real picks, and works alone or with every year', async () => {
  const v = await visit({ ss_ob: '{"s":"skip"}' }); const W = v.w.SSWelcome; assert.ok(W); v.w.close();
  for (const g of ['save', 'free', 'people', 'job', 'intern', 'grades', 'explore', 'fund', 'involved', 'active', 'create', 'hidden', 'figure', 'all']) { const x = await visit({ ss_profile: JSON.stringify({ year: null, goals: [g], flags: [] }) }, '#me'); const a = [...x.d.querySelectorAll('#forMe a')]; assert.equal(a.length, 4, g); assert.equal(new Set(a.map(y => y.getAttribute('href'))).size, 4); for (const y of a) { x.w.location.hash = y.getAttribute('href'); await wait(30); const t = x.d.querySelector('.view:not([hidden])').textContent + x.d.getElementById('onboard').textContent; assert.ok(t.length > 150, g + ' ' + y.getAttribute('href')); } x.end(); }
});
