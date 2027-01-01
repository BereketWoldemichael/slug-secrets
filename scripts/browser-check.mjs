// Opens the real site in Safari's engine (WebKit) and Firefox. Run: npm i --no-save playwright@1 && npx playwright install --with-deps webkit firefox
import { webkit, firefox, devices } from 'playwright';
const U = process.env.SITE || 'https://bereketwoldemichael.github.io/slug-secrets/', bad = [], wait = ms => new Promise(r => setTimeout(r, ms));
for (const [name, eng, opt] of [['iPhone (WebKit)', webkit, devices['iPhone 13']], ['iPad (WebKit)', webkit, devices['iPad Mini']], ['Mac Safari (WebKit)', webkit, { viewport: { width: 1280, height: 800 }, colorScheme: 'dark' }], ['Firefox', firefox, { viewport: { width: 1280, height: 800 } }]]) {
  const b = await eng.launch(), c = await b.newContext(opt), p = await c.newPage(), errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto(U, { waitUntil: 'load' }); await wait(2500);
  { // a brand new visitor gets no pop-up, can open the welcome from its card, finish it, and keeps their answers after a reload
    const pre = `${name}: welcome`; if (await p.locator('#wlN').isVisible().catch(() => false)) bad.push(pre + ' popped up by itself'); await p.locator('#wlGo').click().catch(() => {}); await wait(300); if (!await p.locator('#wlN').isVisible().catch(() => false)) bad.push(pre + ' did not open'); else {
      await p.locator('[data-who=frosh]').click(); await p.locator('#wlN').click(); await p.locator('[data-want=people]').click(); await p.locator('[data-want=free]').click(); await p.locator('#wlN').click();
      const n = await p.locator('.wl-p a').count(); if (n < 3 || n > 5) bad.push(`${pre} gave ${n} picks`); await p.locator('#wlN').click(); await p.reload({ waitUntil: 'load' }); await wait(2000);
      if (await p.locator('.wl').isVisible().catch(() => false)) bad.push(pre + ' came back'); if (!await p.evaluate(() => { const x = JSON.parse(localStorage.ss_profile || '{}'); return (x.goals || []).includes('people') && (x.goals || []).includes('free'); }) || await p.locator('.pmo a').count() < 3) bad.push(pre + ' answers not kept'); }
  }
  { // the suggestions under the home search must sit on top of everything (a friend found them hidden behind the page, Dec 27 2026). Animations stay on here on purpose.
    await p.locator('#hq').click(); await wait(600);
    const hid = await p.evaluate(() => { const l = document.getElementById('hq-sug'), o = [...(l?.children || [])]; if (!l || l.hidden || !o.length) return 'no suggestions'; let n = 0; for (const e of o) { const r = e.getBoundingClientRect(), y = r.top + r.height / 2; if (y > innerHeight - 90) continue; for (const f of [.05, .5, .95]) if (!l.contains(document.elementFromPoint(r.left + r.width * f, y))) n++; } return n; });
    if (hid) bad.push(`${name}: search suggestions covered (${hid})`); await p.evaluate(() => document.activeElement?.blur());
  }
  { // the guided tour: the bubble stays on screen, the lit thing and the Help tab still take taps, and it doesn't come back
    for (const [tour, stops] of [['quick', 7], ['ahead', 5]]) { // one that stays on Home, one that moves between pages
    const pre = `${name}: ${tour} tour`; await p.evaluate(t => { location.hash = 'tour/' + t; }, tour); await wait(2200);
    for (let i = 0; i < stops; i++) {
      const v = await p.evaluate(() => { const e = document.querySelector('.tr-b'), g = document.querySelector('.tr-ring'); if (!e) return 'closed'; const b = e.getBoundingClientRect(), r = g.getBoundingClientRect(), h = [...document.querySelectorAll('[data-nav=help]')].find(x => x.getClientRects().length).getBoundingClientRect(), at = (x, y) => document.elementFromPoint(x, y);
        return [b.left < 0 || b.top < 0 || b.right > innerWidth + 1 || b.bottom > innerHeight + 1 ? 'bubble off screen' : '', at(r.left + r.width / 2, r.top + Math.min(r.height / 2, 20))?.closest('.tour') ? 'lit part blocked' : '', at(h.left + h.width / 2, h.top + h.height / 2)?.closest('[data-nav=help]') ? '' : 'Help blocked'].filter(Boolean).join(', '); });
      if (v) bad.push(`${pre} step ${i + 1}: ${v}`); if (v === 'closed') break; await p.locator('#trN').click(); await wait(1300); }
    if (await p.locator('.tour').count()) bad.push(pre + ' did not finish'); await p.evaluate(() => { location.hash = 'home'; }); await wait(300); await p.reload({ waitUntil: 'load' }); await wait(1500); if (await p.locator('.tour,#trCard,#trGo').count()) bad.push(pre + ' came back'); }
  }
  await p.fill('#hq', 'im hungry and everything is closed'); await p.press('#hq', 'Enter'); await wait(500);
  if (!/pantry/i.test(await p.locator('.best').first().innerText().catch(() => ''))) bad.push(name + ': search answer missing');
  await p.evaluate(() => { location.hash = 'search/' + encodeURIComponent('im broke and dont know what to do'); }); await p.locator('.best .doplan').first().waitFor({ timeout: 9000 }).catch(() => {}); if (!/Today/.test(await p.locator('.best .doplan').first().innerText().catch(() => ''))) bad.push(name + ': plan missing from the answer');
  for (const r of ['home', 'do', 'do/broke', 'afford', 'all', 'day', 'near/water', 'missing', 'friend/money', 'explore/secrets', 'explore/buy', 'money/perks', 'plan', 'help', 'sos/car-towed', 'food', 'map', 'parking', 'me', 'r/laptop']) {
    await p.evaluate(x => { location.hash = x; }, r); await wait(/map|parking/.test(r) ? 3000 : 500);
    const v = await p.evaluate(() => { const v = [...document.querySelectorAll('.view:not([hidden])')]; return [v.length, v[0]?.innerText.trim().length || 0, document.documentElement.scrollWidth > innerWidth + 1]; });
    if (v[0] !== 1 || v[1] < 60 || v[2]) bad.push(`${name}: #${r} ${JSON.stringify(v)}`);
  }
  if (errs.length) bad.push(name + ': ' + errs.slice(0, 3).join(' ; ')); await b.close();
}
console.log(bad.length ? `::error title=Safari and Firefox check::${bad.join(' | ').slice(0, 900)}` : '::notice title=Safari and Firefox check::iPhone, iPad, Mac Safari engine and Firefox all passed'); process.exit(bad.length ? 1 : 0);
process.exit(0);
