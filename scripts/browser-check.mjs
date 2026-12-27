// Opens the real site in Safari's engine (WebKit) and Firefox. Run: npm i --no-save playwright@1 && npx playwright install --with-deps webkit firefox
import { webkit, firefox, devices } from 'playwright';
const U = process.env.SITE || 'https://bereketwoldemichael.github.io/slug-secrets/', bad = [], wait = ms => new Promise(r => setTimeout(r, ms));
for (const [name, eng, opt] of [['iPhone (WebKit)', webkit, devices['iPhone 13']], ['iPad (WebKit)', webkit, devices['iPad Mini']], ['Mac Safari (WebKit)', webkit, { viewport: { width: 1280, height: 800 }, colorScheme: 'dark' }], ['Firefox', firefox, { viewport: { width: 1280, height: 800 } }]]) {
  const b = await eng.launch(), c = await b.newContext(opt), p = await c.newPage(), errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto(U, { waitUntil: 'load' }); await wait(2500);
  await p.fill('#hq', 'im hungry and everything is closed'); await p.press('#hq', 'Enter'); await wait(500);
  if (!/pantry/i.test(await p.locator('.best').first().innerText().catch(() => ''))) bad.push(name + ': search answer missing');
  for (const r of ['home', 'all', 'day', 'near/water', 'missing', 'friend/money', 'explore/secrets', 'explore/buy', 'money/perks', 'plan', 'help', 'sos/car-towed', 'food', 'map', 'parking', 'me', 'r/laptop']) {
    await p.evaluate(x => { location.hash = x; }, r); await wait(/map|parking/.test(r) ? 3000 : 500);
    const v = await p.evaluate(() => { const v = [...document.querySelectorAll('.view:not([hidden])')]; return [v.length, v[0]?.innerText.trim().length || 0, document.documentElement.scrollWidth > innerWidth + 1]; });
    if (v[0] !== 1 || v[1] < 60 || v[2]) bad.push(`${name}: #${r} ${JSON.stringify(v)}`);
  }
  if (errs.length) bad.push(name + ': ' + errs.slice(0, 3).join(' ; ')); await b.close();
}
console.log(bad.length ? `::error title=Safari and Firefox check::${bad.join(' | ').slice(0, 900)}` : '::notice title=Safari and Firefox check::iPhone, iPad, Mac Safari engine and Firefox all passed'); process.exit(bad.length ? 1 : 0);
