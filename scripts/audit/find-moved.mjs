// For every broken link in data/link-report.json, look in that site's own sitemap for where the page moved. Suggestions only: a person picks.
import { readFileSync, writeFileSync } from 'node:fs';
import { get, sleep } from '../live/common.mjs';
const bad = JSON.parse(readFileSync('data/link-report.json', 'utf8')).bad.map(b => b.url).filter(u => URL.canParse(u) && !/[{}]/.test(u));
const ALIAS = { 'taps.ucsc.edu': 'transportation.ucsc.edu' }; const maps = {}, out = {};
const locs = x => [...x.matchAll(/<loc>\s*(?:<!\[CDATA\[)?\s*([^<\]\s]+)/g)].map(m => m[1].replace(/&amp;/g, '&'));
async function pages(host) {
  if (maps[host]) return maps[host]; const all = new Set();
  for (const root of [`https://${host}/sitemap.xml`, `https://${host}/wp-sitemap.xml`, `https://${host}/sitemap_index.xml`]) { try { let l = locs(await (await get(root)).text()); const subs = l.filter(u => /\.xml/.test(u) && !/(post-|news|events?|author|category|tag|attachment|users)/i.test(u)).slice(0, 15); l.filter(u => !/\.xml/.test(u)).forEach(u => all.add(u)); for (const s of subs) { try { locs(await (await get(s)).text()).forEach(u => /\.xml/.test(u) || all.add(u)); } catch {} await sleep(250); } if (all.size) break; } catch {} await sleep(250); }
  try { const h = await (await get(`https://${host}/`)).text(); for (const m of h.matchAll(/href=["']([^"'#?]+)["']/g)) { try { const u = new URL(m[1], `https://${host}/`); if (u.host === host && !/\.(css|js|png|jpg|svg|ico|xml|json)$|wp-|feed/.test(u.pathname)) all.add(u.href); } catch {} } } catch (e) { out['home ' + host] = e.message; }
  return (maps[host] = [...all]);
}
const tok = u => decodeURIComponent(new URL(u).pathname).toLowerCase().replace(/index|\.html?|\.php/g, ' ').split(/[^a-z0-9]+/).filter(t => t.length > 2);
for (const u of bad) {
  const url = new URL(u); const host = ALIAS[url.host] || url.host;
  if (host === 'catalog.ucsc.edu') { const dep = u.split('/').slice(0, 8).join('/'); if (!(dep in out)) { try { const h = await (await get(dep)).text(); out[dep] = [...new Set([...h.matchAll(/href=["']([^"']*\/courses\/[^"']+)["']/g)].map(m => m[1]))].slice(0, 260); } catch (e) { out[dep] = e.message; } await sleep(300); } continue; }
  if (!/ucsc\.edu$/.test(host)) continue;
  const T = tok(u), P = await pages(host); const last = T.slice(-3);
  out[u] = { n: P.length, top: P.map(p => { const t = tok(p); return [T.filter(x => t.some(y => y === x || (x.length > 4 && (y.startsWith(x.slice(0, 5)))))).length + last.filter(x => t.includes(x)).length - t.length * .05, p]; }).filter(x => x[0] > .3).sort((a, b) => b[0] - a[0]).slice(0, 7).map(x => x[1]) };
}
writeFileSync('data/link-candidates.json', JSON.stringify({ out, sites: Object.fromEntries(Object.entries(maps).map(([h, l]) => [h, l.slice(0, 260)])) }, null, 1));
