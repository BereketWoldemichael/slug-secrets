// Reads the Registrar's academic calendar and saves official add/drop, W and P/NP dates once they're published.
// The site already knows every quarter through 2030-31 (cal.js). This only fills in what was approximate, and only if every check passes.
// Anything odd is refused, the approximate dates stay on, and the feed shows as failing on status.html.
import { get, save, load } from './common.mjs';
import { readFileSync } from 'node:fs';
const PAGE = 'https://registrar.ucsc.edu/calendars-resources/academic-calendar/';
export function known() { const w = { SSLib: {} }; for (const f of ['data.js', 'cal.js']) new Function('window', readFileSync(new URL('../../' + f, import.meta.url), 'utf8'))(w); return w; }
const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
const clean = h => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&#8211;|&ndash;|–/g, '-').replace(/\s+/g, ' ').trim();
const date = s => { const m = /([A-Z][a-z]{2})[a-z]*\.? (\d{1,2})(?:[^,]*)?,? (20\d\d)/.exec(s); return m && MON[m[1].toLowerCase()] ? `${m[3]}-${String(MON[m[1].toLowerCase()]).padStart(2, '0')}-${m[2].padStart(2, '0')}` : null; };
export function parse(html) {
  const out = {};
  for (const t of html.match(/<table[\s\S]*?<\/table>/gi) || []) {
    const rows = (t.match(/<tr[\s\S]*?<\/tr>/gi) || []).map(r => (r.match(/<t[hd][\s\S]*?<\/t[hd]>/gi) || []).map(clean)); let heads = null;
    for (const r of rows) {
      if (r.filter(c => /^(fall|winter|spring|summer) (quarter )?20\d\d/i.test(c)).length >= 2) { heads = r.map(c => { const m = /^(fall|winter|spring|summer) (?:quarter )?(20\d\d)/i.exec(c); return m ? m[1][0].toUpperCase() + m[1].slice(1).toLowerCase() + ' ' + m[2] : null; }); continue; }
      if (!heads) continue; const n = r[0], k = /^instruction begins/i.test(n) ? 'i' : /^waitlists? ends?/i.test(n) ? 'wl' : /^add\W+drop\W+swap classes ends/i.test(n) ? 'nr' : /^(undergraduate )?withdraw from a class ends/i.test(n) ? 'w' : /^(undergraduate )?no pass from a class ends/i.test(n) ? 'p' : null; if (!k) continue;
      r.forEach((c, i) => { const d = i && heads[i] && date(c); if (d) (out[heads[i]] = out[heads[i]] || {})[k] = out[heads[i]][k] || d; });
    }
  }
  return out;
}
// Trust a date only if it lands within 5 days of where UCSC's own pattern puts it, and the start date matches the one we already have.
export function check(found, cal) {
  const good = {}, odd = []; const near = (a, b) => Math.abs(Date.parse(a) - Date.parse(b)) <= 5 * 864e5;
  for (const t of cal.TERMS) { const f = found[t[0]]; if (!f || !f.nr || !f.w || !f.p) continue; if (f.i && f.i !== t[1]) { odd.push(`${t[0]} starts ${f.i} on the page, ${t[1]} here`); continue; }
    const want = { nr: cal.classDay(t[1], 15), w: cal.classDay(t[1], 30), p: new Date(Date.parse(t[2]) - 7 * 864e5).toISOString().slice(0, 10) }; const bad = ['nr', 'w', 'p'].filter(k => !near(f[k], want[k])); if (bad.length) { odd.push(`${t[0]}: ${bad.map(k => k + ' ' + f[k]).join(', ')}`); continue; } good[t[0]] = { nr: f.nr, w: f.w, p: f.p, ...(f.wl && near(f.wl, cal.classDay(t[1], 8)) ? { wl: f.wl } : {}) }; }
  return { good, odd };
}
export async function run() {
  const found = parse(await (await get(PAGE)).text()); if (!Object.keys(found).length) throw new Error('No calendar table found. The Registrar may have moved or redesigned the page.');
  const { good, odd } = check(found, known().SSCal); if (odd.length) throw new Error('Calendar dates look wrong, so none were changed: ' + odd.join('; ')); if (!Object.keys(good).length) throw new Error('No complete quarter found on the calendar page.');
  save('calendar', { source: PAGE, terms: { ...((load('calendar') || {}).terms || {}), ...good } });
}
