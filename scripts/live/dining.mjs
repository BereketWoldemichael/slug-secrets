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
export async function run() {
  const home = await get('https://nutrition.sa.ucsc.edu/');
  const cookie = (home.headers.getSetCookie ? home.headers.getSetCookie() : [home.headers.get('set-cookie') || '']).map(c => c.split(';')[0]).join('; ');
  const days = [];
  for (const plus of [0, 1]) {
    const iso = laDate(new Date(), plus); const [y, mo, d] = iso.split('-').map(Number); const locations = [];
    for (const l of LOCS) {
      const url = `https://nutrition.sa.ucsc.edu/shortmenu.aspx?sName=UC+Santa+Cruz+Dining&locationNum=${l.locationNum}&naFlag=1&WeeksMenus=UCSC+-+This+Week%27s+Menus&myaction=read&dtdate=${mo}%2f${d}%2f${y}`;
      try {
        const html = await (await get(url, { headers: { cookie: `${cookie}; WebInaCartLocation=${l.locationNum}; WebInaCartDates=; WebInaCartMeals=; WebInaCartQtys=; WebInaCartRecipes=` } })).text();
        const meals = parseMenu(html); if (meals.length) locations.push({ id: l.id, meals });
      } catch (e) { console.warn(l.id, e.message); }
      await sleep(1000);
    }
    days.push({ date: iso, locations });
  }
  if (!days.some(d => d.locations.length)) { save('dining', { source: 'https://nutrition.sa.ucsc.edu/', days: [], note: 'No menus posted (often during breaks).' }); return; }
  save('dining', { source: 'https://nutrition.sa.ucsc.edu/', days });
}
