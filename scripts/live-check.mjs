// Opens a build in Chrome and fails if something a student depends on is off. The same check runs twice:
//   before anything goes live, on the finished build served locally (SITE=http://127.0.0.1:4173/slug-secrets/)
//   after it goes live, on the real address, and it must be the exact commit we just sent (EXPECT_SHA)
// Run: npm run check:site. CHROME_PATH points at a browser if Google Chrome isn't installed.
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
const URL_ = process.env.SITE || 'https://bereketwoldemichael.github.io/slug-secrets/';
const SHA = process.env.EXPECT_SHA || '', bad = [], info = [], wait = ms => new Promise(r => setTimeout(r, ms)), live = /github\.io/.test(URL_);
let now = {}; for (let i = 0; i < 40; i++) { // Pages can take a few minutes to show the new copy everywhere
  now = await fetch(URL_ + 'build.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.json() : {}).catch(() => ({})); if (now.commit && (!SHA || now.commit === SHA)) break; if (i === 39) bad.push(`the site shows commit ${String(now.commit).slice(0, 7)}, not ${SHA.slice(0, 7)}`); await wait(live ? 9000 : 500); }
const want = now.version || '?', idx = await fetch(URL_ + '?t=' + Date.now(), { cache: 'no-store' }).then(r => r.text()).catch(() => ''), sw = await fetch(URL_ + 'sw.js?t=' + Date.now(), { cache: 'no-store' }).then(r => r.text()).catch(() => '');
if (!idx.includes('app.js?v=' + want) || !new RegExp(`['"]${want.replace(/\./g, '\\.')}['"]`).test(sw)) bad.push('page, offline copy and build.json are not the same version');
const AXE = ['home', 'me', 'help', 'explore', 'do/broke', 'afford', 'dream', 'food', 'parking', 'getahead', 'search/' + encodeURIComponent('im broke and dont know what to do'), 'hidden/arboretum'];
// until(f): asks again until it's true, so a slow machine is slow and not wrong
const until = async (f, ms = 15000) => { const end = Date.now() + ms; for (;;) { const v = await f().catch(() => null); if (v) return v; if (Date.now() > end) return null; await wait(120); } };
for (const u of ['s/sos/car-towed.html', 's/r/laptop.html', '404.html', 'icons/og.jpg']) { const r = await fetch(URL_ + u, { cache: 'no-store' }).catch(() => null); if (!r || !r.ok) bad.push(u + ' ' + (r ? r.status : 'failed')); else if (u.startsWith('s/')) { const t = await r.text(); if (!/og:title/.test(t) || !/noindex/.test(t)) bad.push(u + ' has no preview or noindex'); } }
const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
for (const [name, width, height, colorScheme] of [['phone', 390, 844, 'light'], ['phone dark', 390, 844, 'dark'], ['tablet', 820, 1180, 'light'], ['desktop', 1366, 900, 'dark']]) {
  const c = await b.newContext({ viewport: { width, height }, colorScheme }), p = await c.newPage(), errs = []; let offline = false; await p.addInitScript(() => { try { if (!localStorage.ss_ob) localStorage.ss_ob = '{"s":"skip"}'; } catch (e) { } }); // the welcome has its own check in browser-check.mjs. // classes.json and gym.json are optional and off by default
  p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(URL_) && !/data\/(classes|live\/gym)\.json/.test(r.url()) && !offline) errs.push(r.status() + ' ' + r.url()); });
  await p.goto(URL_, { waitUntil: 'load' }); await until(() => p.evaluate(() => window.SSReady && document.querySelector('.lgrid')));
  const h = await p.evaluate(() => ({ robots: document.querySelector('meta[name=robots]')?.content || '', beta: [...document.querySelectorAll('header.top *')].some(e => /beta/i.test(getComputedStyle(e, '::after').content + getComputedStyle(e, '::before').content)) && /private testing beta/i.test(document.querySelector('.betanote')?.innerText || ''), sky: document.querySelector('[data-sky]')?.dataset.sky || '', live: [...document.querySelectorAll('.lgrid .lb')].map(e => e.innerText.replace(/\s+/g, ' ').slice(0, 60)), over: document.documentElement.scrollWidth > innerWidth + 1 }));
  if (!h.robots.includes('noindex')) bad.push(name + ': noindex missing'); if (!h.beta) bad.push(name + ': beta label missing'); if (!h.sky) bad.push(name + ': scenery missing'); if (h.over) bad.push(name + ': sideways scroll');
  if (name === 'phone') info.push('scenery ' + h.sky, ...h.live);
  for (const r of ['all', 'explore/secrets', 'money/finder', 'plan', 'sos', 'parking', 'map', 'walk', 'me/look', 'day', 'near/water', 'missing', 'friend/money', 'explore/buy', 'sheet', 'sheet/words', 'opps', 'journey', 'rights', 'search/' + encodeURIComponent('im hungry and everything is closed')]) {
    await p.evaluate(x => { location.hash = x; }, r); const look = () => p.evaluate(() => { const v = [...document.querySelectorAll('.view:not([hidden])')]; return [v.length, v[0]?.innerText.trim().length || 0, document.documentElement.scrollWidth > innerWidth + 1]; });
    if (!await until(async () => { const v = await look(); return v[0] === 1 && v[1] >= 60 && !v[2]; })) bad.push(`${name}: #${r} ${JSON.stringify(await look())}`);
  }
  await p.evaluate(() => { location.hash = 'search/' + encodeURIComponent('my friend cant breathe'); }); // the one answer that can never break
  if (!await until(() => p.evaluate(() => /Call 911/.test(document.querySelector('#exBody .best')?.innerText || '')))) bad.push(name + ': 911 is not the first answer in an emergency');
  await p.evaluate(() => { location.hash = 'tour'; }); if (!await until(() => p.evaluate(() => { const h = document.getElementById('trH'); if (!h) return false; h.click(); return true; }))) bad.push(name + ': no way to Help from the tour list'); if (!await until(() => p.evaluate(() => /^#help/.test(location.hash)))) bad.push(name + ': tour list did not go to Help');
  await p.evaluate(() => { location.hash = 'tour/quick'; }); await until(() => p.evaluate(() => document.querySelector('.tr-b'))); // the tour opens, never covers Help, and Help still works from inside it
  const tr = await p.evaluate(() => { const h = [...document.querySelectorAll('[data-nav=help]')].find(x => x.getClientRects().length), r = h.getBoundingClientRect(); return [!!document.querySelector('.tr-b'), !!document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('[data-nav=help]')]; });
  if (!tr[0]) bad.push(name + ': tour did not open'); if (!tr[1]) bad.push(name + ': tour covers Help'); await p.keyboard.press('Escape'); if (!await until(async () => !await p.locator('.tour').count())) bad.push(name + ': tour did not close');
  { const q = await c.newPage(); await q.addInitScript(() => { window.requestAnimationFrame = () => 0; }); await q.goto(URL_ + '#tour/quick', { waitUntil: 'load' }); await until(() => q.evaluate(() => document.querySelector('.tr-b'))); // the same with drawing paused, like a background tab
    if (!await q.evaluate(() => { const r = [...document.querySelectorAll('[data-nav=help]')].find(x => x.getClientRects().length).getBoundingClientRect(); return document.querySelector('.tr-b') && !!document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('[data-nav=help]'); })) bad.push(name + ': paused tour covers Help'); await q.close(); }
  if (name === 'phone') { // the things students come for, one by one
    const say = async (q, re, why) => { await p.evaluate(x => { location.hash = 'search/' + encodeURIComponent(x); }, q); if (!await until(() => p.evaluate(([s, f]) => new RegExp(s, f).test(document.querySelector('#exBody')?.innerText || ''), [re.source, re.flags]))) bad.push('search: ' + why); };
    { const f = await b.newContext({ viewport: { width, height } }), q = await f.newPage(); await q.goto(URL_ + '#search/' + encodeURIComponent('i wanna kms'), { waitUntil: 'load' }); if (!await until(() => q.evaluate(() => { const t = document.querySelector('#exBody'); return t && /988/.test(t.innerText) && t.querySelector('a[href="tel:+18314592628"]'); }))) bad.push('crisis help missing on a first visit'); await f.close(); }
    { const f = await b.newContext({ viewport: { width, height } }), q = await f.newPage(); await q.goto(URL_, { waitUntil: 'load' }); await until(() => q.evaluate(() => window.SSReady)); await wait(1200); if (await q.evaluate(() => !document.getElementById('onboard').hidden)) bad.push('something pops up on a first visit'); await f.close(); }
    await say('im broke and dont know what to do', /Today[\s\S]*groceries/i, 'no plan for “im broke”'); await say('where can i print', /McHenry Library printers/, 'no printers'); await say('what dining halls are open', /din|eat|food/i, 'no food answer');
    await p.evaluate(() => { location.hash = 'afford'; }); if (!await until(() => p.evaluate(() => /The Village/.test(document.querySelector('#afOut')?.innerText || '')))) bad.push('the housing calculator is empty');
    await p.evaluate(() => { location.hash = 'help'; }); if (!await until(() => p.evaluate(() => ['tel:911', 'tel:988', 'tel:+18314592628'].every(h => document.querySelector(`#v-help a[href="${h}"]`))))) bad.push('Help is missing a crisis number');
    await p.evaluate(() => { location.hash = 'hidden/arboretum'; }); if (!await until(() => p.evaluate(() => [...document.querySelectorAll('.view:not([hidden]) img[src*="photos/"]')].some(i => i.complete && i.naturalWidth > 100)))) bad.push('photos do not load');
    await p.evaluate(() => { localStorage.ss_saved = '{"metro":1}'; }); await p.reload({ waitUntil: 'load' }); await until(() => p.evaluate(() => window.SSReady)); if (await p.evaluate(() => JSON.parse(localStorage.ss_saved || '{}').metro) !== 1) bad.push('saved things did not survive a reload');
    if (!await p.evaluate(() => /Not affiliated with or endorsed by UC Santa Cruz/.test(document.querySelector('.foot')?.innerText || ''))) bad.push('the independent disclaimer is missing');
    const out = []; p.on('request', r => { const h = new globalThis.URL(r.url()).host; if (!r.url().startsWith(URL_) && !/^(fonts\.(googleapis|gstatic)\.com)$/.test(h)) out.push(h); }); await p.evaluate(() => { location.hash = 'search/' + encodeURIComponent('i feel so alone'); }); await wait(1500); if (out.length) bad.push('a search contacted ' + [...new Set(out)].join(', ')); // nothing typed leaves the phone
  }
  if (!live) { // accessibility, before anything goes live: every page below, in this size and color
    await p.addScriptTag({ path: new globalThis.URL('../node_modules/axe-core/axe.min.js', import.meta.url).pathname });
    for (const r of AXE) { await p.evaluate(x => { location.hash = x; }, r); await until(() => p.evaluate(() => !(window.SSLoads > 0) && (document.querySelector('.view:not([hidden])')?.innerText.length || 0) > 60)); await wait(400);
      const v = await p.evaluate(() => window.axe.run(document, { resultTypes: ['violations'], runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }).then(x => x.violations.map(y => `${y.id} (${y.nodes[0].target})`))); if (v.length) bad.push(`${name} #${r}: ${v.join(', ').slice(0, 200)}`); }
  }
  if (name === 'phone') { // coming back later, with no signal
    await p.evaluate(() => Promise.race([navigator.serviceWorker.ready, new Promise(r => setTimeout(r, 15000))]).then(() => 1)); await wait(1500);
    await p.evaluate(() => { location.hash = 'home'; }); offline = true; await c.setOffline(true); await p.goto(URL_).catch(() => {});
    const off = await until(async () => { const n = await p.evaluate(() => document.querySelector('.view:not([hidden])')?.innerText.length || 0); return n > 200 && n; }) || 0;
    info.push('offline ' + (off > 200 ? 'works' : 'FAILED')); if (off <= 200) bad.push('offline copy did not open');
  }
  if (errs.length) bad.push(name + ': ' + errs.slice(0, 3).join(' ; '));
  await c.close();
}
await b.close();
console.log(`::notice title=${live ? 'Live site' : 'Build'} ${want} (${String(now.commit).slice(0, 7)})::${info.join(' | ')}`);
if (bad.length) { console.log(`::error title=Site check::${bad.join(' | ')}`); process.exit(1); }
process.exit(0); // don't wait on open connections
