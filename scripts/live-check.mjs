// Opens the real site in Chrome after a deploy and fails if something is off.
// Run: npm i --no-save playwright-core@1 && node scripts/live-check.mjs
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
const URL_ = process.env.SITE || 'https://bereketwoldemichael.github.io/slug-secrets/';
const want = JSON.parse(readFileSync('package.json', 'utf8')).version;
const bad = [], info = [], wait = ms => new Promise(r => setTimeout(r, ms));
for (let i = 0; i < 12; i++) { // Pages can take a minute to show the new copy
  const t = await fetch(URL_ + '?t=' + Date.now(), { cache: 'no-store' }).then(r => r.text()).catch(() => '');
  if (t.includes('app.js?v=' + want)) break;
  if (i === 11) bad.push('live site is not on ' + want); await wait(15000);
}
for (const u of ['s/sos/car-towed.html', 's/r/laptop.html', '404.html', 'icons/og.jpg']) { const r = await fetch(URL_ + u, { cache: 'no-store' }).catch(() => null); if (!r || !r.ok) bad.push(u + ' ' + (r ? r.status : 'failed')); else if (u.startsWith('s/')) { const t = await r.text(); if (!/og:title/.test(t) || !/noindex/.test(t)) bad.push(u + ' has no preview or noindex'); } }
const b = await chromium.launch({ channel: 'chrome' });
for (const [name, width, height, colorScheme] of [['phone', 390, 844, 'light'], ['phone dark', 390, 844, 'dark'], ['tablet', 820, 1180, 'light'], ['desktop', 1366, 900, 'dark']]) {
  const c = await b.newContext({ viewport: { width, height }, colorScheme }), p = await c.newPage(), errs = []; let offline = false; await p.addInitScript(() => { try { if (!localStorage.ss_ob) localStorage.ss_ob = '{"s":"skip"}'; } catch (e) { } }); // the welcome has its own check in browser-check.mjs. // classes.json and gym.json are optional and off by default
  p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(URL_) && !/data\/(classes|live\/gym)\.json/.test(r.url()) && !offline) errs.push(r.status() + ' ' + r.url()); });
  await p.goto(URL_, { waitUntil: 'load' }); await wait(2500);
  const h = await p.evaluate(() => ({ robots: document.querySelector('meta[name=robots]')?.content || '', beta: [...document.querySelectorAll('header.top *')].some(e => /beta/i.test(getComputedStyle(e, '::after').content + getComputedStyle(e, '::before').content)) && /private testing beta/i.test(document.querySelector('.betanote')?.innerText || ''), sky: document.querySelector('[data-sky]')?.dataset.sky || '', live: [...document.querySelectorAll('.lgrid .lb')].map(e => e.innerText.replace(/\s+/g, ' ').slice(0, 60)), over: document.documentElement.scrollWidth > innerWidth + 1 }));
  if (!h.robots.includes('noindex')) bad.push(name + ': noindex missing'); if (!h.beta) bad.push(name + ': beta label missing'); if (!h.sky) bad.push(name + ': scenery missing'); if (h.over) bad.push(name + ': sideways scroll');
  if (name === 'phone') info.push('scenery ' + h.sky, ...h.live);
  for (const r of ['all', 'explore/secrets', 'money/finder', 'plan', 'sos', 'parking', 'map', 'walk', 'me/look', 'day', 'near/water', 'missing', 'friend/money', 'explore/buy', 'sheet', 'sheet/words', 'opps', 'journey', 'rights', 'search/' + encodeURIComponent('im hungry and everything is closed')]) {
    await p.evaluate(x => { location.hash = x; }, r); await wait(r === 'map' || r === 'parking' ? 2500 : 400);
    const v = await p.evaluate(() => { const v = [...document.querySelectorAll('.view:not([hidden])')]; return [v.length, v[0]?.innerText.trim().length || 0, document.documentElement.scrollWidth > innerWidth + 1]; });
    if (v[0] !== 1 || v[1] < 60 || v[2]) bad.push(`${name}: #${r} ${JSON.stringify(v)}`);
  }
  await p.evaluate(() => { location.hash = 'search/' + encodeURIComponent('my friend cant breathe'); }); await wait(600); // the one answer that can never break
  if (!/Call 911/.test(await p.evaluate(() => document.querySelector('#exBody .best')?.innerText || '')) ) bad.push(name + ': 911 is not the first answer in an emergency');
  await p.evaluate(() => { location.hash = 'tour'; }); await wait(900); if (!await p.evaluate(() => { const h = document.getElementById('trH'); if (!h) return false; h.click(); return true; })) bad.push(name + ': no way to Help from the tour list'); await wait(400); if (!/^#help/.test(await p.evaluate(() => location.hash))) bad.push(name + ': tour list did not go to Help');
  await p.evaluate(() => { location.hash = 'tour/quick'; }); await wait(1500); // the tour opens, never covers Help, and Help still works from inside it
  const tr = await p.evaluate(() => { const h = [...document.querySelectorAll('[data-nav=help]')].find(x => x.getClientRects().length), r = h.getBoundingClientRect(); return [!!document.querySelector('.tr-b'), !!document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('[data-nav=help]')]; });
  if (!tr[0]) bad.push(name + ': tour did not open'); if (!tr[1]) bad.push(name + ': tour covers Help'); await p.keyboard.press('Escape'); await wait(200); if (await p.locator('.tour').count()) bad.push(name + ': tour did not close');
  { const q = await c.newPage(); await q.addInitScript(() => { window.requestAnimationFrame = () => 0; }); await q.goto(URL_ + '#tour/quick', { waitUntil: 'load' }); await wait(1500); // the same with drawing paused, like a background tab
    if (!await q.evaluate(() => { const r = [...document.querySelectorAll('[data-nav=help]')].find(x => x.getClientRects().length).getBoundingClientRect(); return document.querySelector('.tr-b') && !!document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('[data-nav=help]'); })) bad.push(name + ': paused tour covers Help'); await q.close(); }
  if (name === 'phone') { // coming back later, with no signal
    await p.evaluate(() => Promise.race([navigator.serviceWorker.ready, new Promise(r => setTimeout(r, 15000))]).then(() => 1)); await wait(1500);
    offline = true; await c.setOffline(true); await p.goto(URL_).catch(() => {}); await wait(1000);
    const off = await p.evaluate(() => document.querySelector('.view:not([hidden])')?.innerText.length || 0).catch(() => 0);
    info.push('offline ' + (off > 200 ? 'works' : 'FAILED')); if (off <= 200) bad.push('offline copy did not open');
  }
  if (errs.length) bad.push(name + ': ' + errs.slice(0, 3).join(' ; '));
  await c.close();
}
await b.close();
console.log(`::notice title=Live site ${want}::${info.join(' | ')}`);
if (bad.length) { console.log(`::error title=Live site check::${bad.join(' | ')}`); process.exit(1); }
process.exit(0); // don't wait on open connections
