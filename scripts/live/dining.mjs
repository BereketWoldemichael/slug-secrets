// UCSC dining menus from the public nutrition site (FoodPro). Polite: 1 request/second, today + tomorrow, 2–3 runs a day.
// The site needs a session cookie from its home page, and its TLS chain needs an extra public intermediate certificate
// (the workflow adds it via NODE_EXTRA_CA_CERTS; TLS verification is never turned off).
import { get, save, sleep, laDate } from './common.mjs';
import { readFileSync } from 'node:fs';
const LOCS = JSON.parse(readFileSync(new URL('../../data/dining-locations.json', import.meta.url), 'utf8'));
const clean = s => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
export function parseMenu(html) {
  const meals = []; let cur = null;
  const re = /<div class=['"]?(shortmenumeals|shortmenucats|shortmenurecipes)['"]?[^>]*>([\s\S]*?)<\/div>/g; let m;
  while ((m = re.exec(html))) {
    const text = clean(m[2]);
    if (m[1] === 'shortmenumeals') { cur = { meal: text, items: [], tags: {} }; meals.push(cur); }
    else if (m[1] === 'shortmenurecipes' && cur && text) {
      cur.items.push(text);
      const rowEnd = html.indexOf('</tr>', m.index); const legend = html.slice(m.index, rowEnd > 0 ? rowEnd : m.index + 600);
      const tags = [...legend.matchAll(/LegendImages\/(\w+)\.gif/g)].map(x => x[1]).filter(t => ['vegan', 'veggie', 'halal'].includes(t));
      if (tags.length) cur.tags[text] = tags;
    }
  }
  return meals.filter(x => x.items.length);
}
// The site answers some requests with an ASP.NET error page instead of a menu. Treat that as a failure, never as "no menu".
export const isErrorPage = html => /Server Error in|Runtime Error|<title>\s*(error|404|500)/i.test(html) || !/shortmenutitle|foodpro/i.test(html);
// Every page prints its own date ("Menus for Friday, April 5, 2024"). If it isn't the day we asked for, we don't use it.
export function pageDate(html) { const m = html.match(/Menus for \w+,\s+(\w+ \d{1,2}, \d{4})/); if (!m) return null; const d = new Date(m[1] + ' 12:00 UTC'); return isNaN(d) ? null : d.toISOString().slice(0, 10); }
export function parseNotice(html, year = new Date().getUTCFullYear()) {
  const t = clean(html); const m = t.match(/special hours during ([A-Z][\w ’']+?),?\s+([A-Z][a-z]+ \d{1,2})(?:,? (\d{4}))?\s*(?:[–—-]|to|through)\s*([A-Z][a-z]+ \d{1,2})(?:,? (\d{4}))?/);
  if (!m) return null; const y2 = +(m[5] || m[3] || year), y1 = +(m[3] || y2); const iso = (md, y) => { const d = new Date(`${md}, ${y} 12:00 UTC`); return isNaN(d) ? null : d.toISOString().slice(0, 10); };
  const from = iso(m[2], y1), to = iso(m[4], y2); return from && to && from <= to ? { name: m[1].trim(), from, to } : null;
}
const menuUrl = (l, y, mo, d) => `https://nutrition.sa.ucsc.edu/shortmenu.aspx?sName=UC+Santa+Cruz+Dining&locationNum=${l.locationNum}&locationName=${encodeURIComponent(l.locationName).replace(/%20/g, '+')}&naFlag=1&WeeksMenus=UCSC+-+This+Week%27s+Menus&myaction=read&dtdate=${mo}%2f${d}%2f${y}`;
export async function run() {
  const home = await get('https://nutrition.sa.ucsc.edu/');
  const cookie = (home.headers.getSetCookie ? home.headers.getSetCookie() : [home.headers.get('set-cookie') || '']).map(c => c.split(';')[0]).join('; ');
  const official = new Set([...(await home.text()).matchAll(/locationNum=(\w+)/g)].map(m => m[1]));
  const missing = LOCS.filter(l => !official.has(l.locationNum)).map(l => l.id); if (missing.length) console.warn('No longer on the official list:', missing.join(', '));
  const notice = await get('https://dining.ucsc.edu/locations-hours/').then(r => r.text()).then(h => parseNotice(h)).catch(() => null);
  const days = []; let okPages = 0;
  for (const plus of [0, 1]) {
    const iso = laDate(new Date(), plus); const [y, mo, d] = iso.split('-').map(Number); const locations = [], failed = [];
    for (const l of LOCS) {
      try {
        const html = await (await get(menuUrl(l, y, mo, d), { headers: { cookie: `${cookie}; WebInaCartLocation=${l.locationNum}; WebInaCartDates=; WebInaCartMeals=; WebInaCartQtys=; WebInaCartRecipes=` } })).text();
        if (isErrorPage(html)) throw new Error('menu site returned an error page');
        const pd = pageDate(html); const meals = parseMenu(html);
        if (meals.length && pd !== iso) throw new Error(`page shows ${pd || 'no date'}, not ${iso}`);
        okPages++; if (meals.length) locations.push({ id: l.id, meals });
      } catch (e) { failed.push(l.id); console.warn(iso, l.id, e.message); }
      await sleep(1000);
    }
    days.push({ date: iso, locations, failed });
  }
  if (!okPages) throw new Error('every menu page failed'); // keep the last good file; the app only shows a menu on its own date
  save('dining', { source: 'https://nutrition.sa.ucsc.edu/', notice, missing, days });
  console.log('menus:', days.map(x => `${x.date}: ${x.locations.length} posted, ${x.failed.length} failed`).join(' | '), 'notice:', JSON.stringify(notice));
}
