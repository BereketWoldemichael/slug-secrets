// Opens a build in Safari's engine (WebKit) and Firefox, before it goes live. ONLY=iPhone runs one of them, so they can run side by side.
// Run: npx playwright-core install --with-deps webkit firefox, then npm run build, npm run serve, SITE=http://127.0.0.1:4173/slug-secrets/ node scripts/browser-check.mjs
import * as PW from 'playwright-core'; import { localEngine } from './webdriver-page.mjs';
const { chromium, devices } = PW, webkit = process.env.LOCAL_WEBKIT ? localEngine('webkit') : PW.webkit, firefox = process.env.LOCAL_FIREFOX ? localEngine('firefox') : PW.firefox;
const U = process.env.SITE || 'https://bereketwoldemichael.github.io/slug-secrets/', bad = [], wait = ms => new Promise(r => setTimeout(r, ms));
const until = async (f, ms = 15000) => { const end = Date.now() + ms; for (;;) { const v = await f().catch(() => null); if (v) return v; if (Date.now() > end) return null; await wait(120); } };
let ran = 0;
for (const [name, eng, opt] of [['iPhone (WebKit)', webkit, devices['iPhone 13']], ['iPad (WebKit)', webkit, devices['iPad Mini']], ['Mac Safari (WebKit)', webkit, { viewport: { width: 1280, height: 800 }, colorScheme: 'dark' }], ['Firefox', firefox, { viewport: { width: 1280, height: 800 } }], ['Chrome phone', chromium, devices['Pixel 7']], ['Chrome laptop', chromium, { viewport: { width: 1280, height: 800 } }]]) { if (process.env.ONLY ? !name.startsWith(process.env.ONLY) : eng === chromium) continue; // ONLY=Chrome is what preflight runs, because Safari's engine can't be installed everywhere
  ran++; const calm = async ms => { await wait(ms); await until(() => p.evaluate(() => window.SSReady && !(window.SSLoads > 0))); await wait(100); }; // wait for the page's files, not for a guess
  const b = await eng.launch(eng === chromium && process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}), c = await b.newContext(opt), p = await c.newPage(), errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto(U, { waitUntil: 'load' }); await calm(2500);
  { // a brand new visitor gets no pop-up, can open the welcome from its card, finish it, and keeps their answers after a reload
    const pre = `${name}: welcome`; if (await p.locator('#wlN').isVisible().catch(() => false)) bad.push(pre + ' popped up by itself'); await p.locator('#wlGo').click().catch(() => {}); await calm(300); if (!await p.locator('#wlN').isVisible().catch(() => false)) bad.push(pre + ' did not open'); else {
      await p.locator('[data-who=frosh]').click(); await p.locator('#wlN').click(); await p.locator('[data-want=people]').click(); await p.locator('[data-want=free]').click(); await p.locator('#wlN').click();
      const n = await p.locator('.wl-p a').count(); if (n < 3 || n > 5) bad.push(`${pre} gave ${n} picks`); await p.locator('#wlN').click(); await p.reload({ waitUntil: 'load' }); await calm(2000);
      if (await p.locator('.wl').isVisible().catch(() => false)) bad.push(pre + ' came back'); if (!await p.evaluate(() => { const x = JSON.parse(localStorage.ss_profile || '{}'); return (x.goals || []).includes('people') && (x.goals || []).includes('free'); }) || await p.locator('.pmo a').count() < 3) bad.push(pre + ' answers not kept'); }
  }
  { // the suggestions under the home search must sit on top of everything (a friend found them hidden behind the page, Dec 27 2026). Animations stay on here on purpose.
    await p.locator('#hq').click(); await calm(600);
    const hid = await p.evaluate(() => { const l = document.getElementById('hq-sug'), o = [...(l?.children || [])]; if (!l || l.hidden || !o.length) return 'no suggestions'; let n = 0; for (const e of o) { const r = e.getBoundingClientRect(), y = r.top + r.height / 2; if (y > innerHeight - 90) continue; for (const f of [.05, .5, .95]) if (!l.contains(document.elementFromPoint(r.left + r.width * f, y))) n++; } return n; });
    if (hid) bad.push(`${name}: search suggestions covered (${hid})`); await p.evaluate(() => document.activeElement?.blur());
  }
  { // the guided tour: the bubble stays on screen, the lit thing and the Help tab still take taps, and it doesn't come back
    for (const tour of ['quick', 'ahead']) { // one that stays on Home, one that moves between pages
    const pre = `${name}: ${tour} tour`; await p.evaluate(t => { location.hash = 'tour/' + t; }, tour); await calm(2200);
    const stops = await p.evaluate(() => +(/ of (\d+)/.exec(document.getElementById('trD')?.getAttribute('aria-label') || '') || [])[1] || 0); if (stops < 4) bad.push(`${pre} has ${stops} stops`); // the page says how many, so a new stop can't make this check wrong
    for (let i = 0; i < stops; i++) {
      const v = await p.evaluate(() => { const e = document.querySelector('.tr-b'), g = document.querySelector('.tr-ring'); if (!e) return 'closed'; const b = e.getBoundingClientRect(), r = g.getBoundingClientRect(), h = [...document.querySelectorAll('[data-nav=help]')].find(x => x.getClientRects().length).getBoundingClientRect(), at = (x, y) => document.elementFromPoint(x, y);
        return [b.left < 0 || b.top < 0 || b.right > innerWidth + 1 || b.bottom > innerHeight + 1 ? 'bubble off screen' : '', at(r.left + r.width / 2, r.top + Math.min(r.height / 2, 20))?.closest('.tour') ? 'lit part blocked' : '', at(h.left + h.width / 2, h.top + h.height / 2)?.closest('[data-nav=help]') ? '' : 'Help blocked'].filter(Boolean).join(', '); });
      if (v) bad.push(`${pre} step ${i + 1}: ${v}`); if (v === 'closed') break; await p.locator('#trN').click(); await calm(1300); }
    if (await p.locator('.tour').count()) bad.push(pre + ' did not finish'); await p.evaluate(() => { location.hash = 'home'; }); await calm(300); await p.reload({ waitUntil: 'load' }); await calm(1500); if (await p.locator('.tour,#trCard,#trGo').count()) bad.push(pre + ' came back'); }
  }
  { // Slug: a tap opens what it says, nothing it says sits on the search box, and it closes again
    await p.evaluate(() => { location.hash = 'home'; scrollTo(0, 0); }); await calm(500); await until(() => p.evaluate(() => !!window.SSSlugLive)); await p.locator('#slgBtn').click({ timeout: 8000 }).catch(() => bad.push(name + ': Slug can’t be tapped')); await calm(400);
    const v = await p.evaluate(() => { const B = document.getElementById('slgB'), r = B.getBoundingClientRect(), h = document.getElementById('hq').getBoundingClientRect(); return [B.hidden ? 'said nothing' : '', r.top < h.bottom ? 'covers the search box' : '', r.left < 0 || r.right > innerWidth + 1 ? 'off screen' : ''].filter(Boolean).join(', '); }); if (v) bad.push(`${name}: Slug ${v}`); await p.keyboard.press('Escape'); if (!await p.evaluate(() => document.getElementById('slgB').hidden)) bad.push(name + ': Slug won’t close'); }
  await p.fill('#hq', 'im hungry and everything is closed'); await p.press('#hq', 'Enter'); await calm(500);
  if (!await until(async () => /pantry/i.test(await p.locator('.best').first().innerText()))) bad.push(name + ': search answer missing');
  await p.evaluate(() => { location.hash = 'search/' + encodeURIComponent('im broke and dont know what to do'); }); await p.locator('.best .doplan').first().waitFor({ timeout: 9000 }).catch(() => {}); if (!/Today/.test(await p.locator('.best .doplan').first().innerText().catch(() => ''))) bad.push(name + ': plan missing from the answer');
  for (const r of ['home', 'do', 'do/broke', 'afford', 'all', 'day', 'near/water', 'missing', 'friend/money', 'explore/secrets', 'explore/buy', 'money/perks', 'plan', 'help', 'sos/car-towed', 'food', 'map', 'parking', 'me', 'r/laptop']) {
    await p.evaluate(x => { location.hash = x; }, r); const look = () => p.evaluate(() => { const v = [...document.querySelectorAll('.view:not([hidden])')]; return [v.length, v[0]?.innerText.trim().length || 0, document.documentElement.scrollWidth > innerWidth + 1]; });
    await calm(200); if (!await until(async () => { const v = await look(); return v[0] === 1 && v[1] >= 60 && !v[2]; })) bad.push(`${name}: #${r} ${JSON.stringify(await look())}`);
  }
  if (errs.length) bad.push(name + ': ' + errs.slice(0, 3).join(' ; ')); await b.close();
}
if (!ran) bad.push('no browser called ' + process.env.ONLY);
console.log(bad.length ? `::error title=Safari and Firefox check::${bad.join(' | ').slice(0, 900)}` : '::notice title=Safari and Firefox check::' + (process.env.ONLY || 'iPhone, iPad, Mac Safari engine and Firefox') + ' passed'); process.exit(bad.length ? 1 : 0);
