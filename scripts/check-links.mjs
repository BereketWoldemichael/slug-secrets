// Visits every official link in data.js. Writes data/link-report.json for the status page.
// Only links that fail two runs in a row count as "persistent" and make the run fail (which opens one issue).
// A link that works is NOT treated as fact-checked: content still needs a human re-check (see status.html).
import { loadData } from './load-data.mjs';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const D = loadData();
const urls = new Map();
const add = (u, where) => { if (u && /^https:/.test(u)) urls.set(u, [...(urls.get(u) || []), where]); };
D.resources.forEach(r => add(r.u, r.id)); D.deadlines.forEach(x => add(x.u, 'deadline: ' + x.t));
D.classes.forEach(c => add(c.u, 'class: ' + c.t)); D.colleges.forEach(c => add(c.u, 'college: ' + c.n)); D.hours.forEach(h => add(h.u, 'hours: ' + h.t));
(D.perks || []).forEach(p => add(p.url, 'perk: ' + p.name)); (D.funding || []).forEach(f => add(f.url, 'funding: ' + f.name));
(D.contacts || []).forEach(c => add(c.url, 'contact: ' + c.name)); (D.policies || []).forEach(p => add(p.src, 'policy: ' + p.id));
(D.survival || []).forEach(s => (s.options || []).forEach(o => add(o.url, 'survival: ' + s.id)));
(D.into || []).forEach(i => [...(i.courses || []), ...(i.offices || []), ...(i.gear || []), ...(i.funding || [])].forEach(x => add(x.url, 'into: ' + i.id)));
if (D.jobs) [...(D.jobs.departments || []), ...(D.jobs.career || []), ...(D.jobs.internships || [])].forEach(x => add(x.url, 'jobs: ' + x.name));
const seen = v => { if (typeof v === 'string') { if (/^https:\/\//.test(v) && !urls.has(v)) add(v, 'data.js'); } else if (v && typeof v === 'object') Object.values(v).forEach(seen); };
seen(D);
for (const m of readFileSync('app.js', 'utf8').matchAll(/'(https:\/\/[^'`$\s]+)'/g)) if (!urls.has(m[1]) && !/\.js$|[?&](query|text)=$/.test(m[1])) add(m[1], 'app.js');
const UA = 'SlugSecretsLinkCheck/1.0 (student-made; checks links weekly)';
// Reads the page itself: some sites answer 200 with an error page inside.
export function errorPage(html) {
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || ''; const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || ''; const head = (title + ' ' + h1.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
  if (/Server Error in ['"]|<title>\s*Runtime Error|Fatal error:|There has been a critical error on this website/i.test(html)) return 'shows a server error page';
  if (/page (can.?t|cannot|could not) be found|page not found|not found|\b404\b|no longer (available|exists)|access denied/i.test(head)) return `error page: "${head.slice(0, 80)}"`;
  return null;
}
async function check(u) {
  try {
    const r = await fetch(u, { redirect: 'follow', headers: { 'user-agent': UA, accept: 'text/html,*/*' }, signal: AbortSignal.timeout(20000) });
    if ([401, 403, 405, 429].includes(r.status)) { blocked.push({ url: u, status: r.status }); return null; } // site refuses robots; people may still get in
    if (!r.ok) return String(r.status);
    if (!/html/.test(r.headers.get('content-type') || '')) return null;
    return errorPage(await r.text());
  } catch (err) { return err.name === 'TimeoutError' ? 'timeout' : 'network error' + (err.cause?.code ? ` (${err.cause.code})` : ''); }
}
const blocked = [];
let prev = null; try { prev = JSON.parse(readFileSync('data/link-report.json', 'utf8')); } catch {}
const prevBad = new Set((prev?.bad || []).map(b => b.url));
const bad = [];
for (const [u, where] of urls) { const s = await check(u); if (s) bad.push({ url: u, status: s, where: where.join(', ') }); await new Promise(r => setTimeout(r, 300)); }
const persistent = bad.filter(b => prevBad.has(b.url));
mkdirSync('data', { recursive: true });
writeFileSync('data/link-report.json', JSON.stringify({ checked: new Date().toISOString().slice(0, 10), total: urls.size, bad, persistent, blocked }, null, 1));
console.log(`Checked ${urls.size} links. ${bad.length} failed this run, ${persistent.length} failed twice in a row.`);
if (persistent.length) { console.log(persistent.map(b => `${b.status}  ${b.url}\n      used by: ${b.where}`).join('\n')); process.exitCode = 1; }
