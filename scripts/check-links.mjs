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
const UA = 'SlugSecretsLinkCheck/1.0 (student-made; checks links weekly)';
async function check(u) {
  for (const method of ['HEAD', 'GET']) {
    try { const r = await fetch(u, { method, redirect: 'follow', headers: { 'user-agent': UA }, signal: AbortSignal.timeout(15000) }); if (r.ok) return null; if (method === 'GET') return String(r.status); }
    catch (err) { if (method === 'GET') return err.name === 'TimeoutError' ? 'timeout' : 'network error'; }
  }
}
let prev = null; try { prev = JSON.parse(readFileSync('data/link-report.json', 'utf8')); } catch {}
const prevBad = new Set((prev?.bad || []).map(b => b.url));
const bad = [];
for (const [u, where] of urls) { const s = await check(u); if (s) bad.push({ url: u, status: s, where: where.join(', ') }); await new Promise(r => setTimeout(r, 300)); }
const persistent = bad.filter(b => prevBad.has(b.url));
mkdirSync('data', { recursive: true });
writeFileSync('data/link-report.json', JSON.stringify({ checked: new Date().toISOString().slice(0, 10), total: urls.size, bad, persistent }, null, 1));
console.log(`Checked ${urls.size} links. ${bad.length} failed this run, ${persistent.length} failed twice in a row.`);
if (persistent.length) { console.log(persistent.map(b => `${b.status}  ${b.url}\n      used by: ${b.where}`).join('\n')); process.exitCode = 1; }
