// Visits every official link in data.js. Writes data/link-report.json for the status page. 
// Only links that fail two runs in a row count as "persistent" and make the run fail (which opens one issue).
// A link that works is NOT treated as fact-checked: content still needs a human re-check (see status.html).
import { loadData } from './load-data.mjs';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const D = loadData();
const urls = new Map();
const add = (u, where) => { if (u && /^https:/.test(u) && !/[{}\s]/.test(u)) urls.set(u, [...(urls.get(u) || []), where]); };
D.resources.forEach(r => add(r.u, r.id)); D.deadlines.forEach(x => add(x.u, 'deadline: ' + x.t));
D.classes.forEach(c => add(c.u, 'class: ' + c.t)); D.colleges.forEach(c => add(c.u, 'college: ' + c.n)); D.hours.forEach(h => add(h.u, 'hours: ' + h.t));
(D.perks || []).forEach(p => add(p.url, 'perk: ' + p.name)); (D.funding || []).forEach(f => add(f.url, 'funding: ' + f.name));
(D.contacts || []).forEach(c => add(c.url, 'contact: ' + c.name)); (D.policies || []).forEach(p => add(p.src, 'policy: ' + p.id));
(D.survival || []).forEach(s => (s.options || []).forEach(o => add(o.url, 'survival: ' + s.id)));
(D.into || []).forEach(i => [...(i.courses || []), ...(i.offices || []), ...(i.gear || []), ...(i.funding || [])].forEach(x => add(x.url, 'into: ' + i.id)));
if (D.jobs) [...(D.jobs.departments || []), ...(D.jobs.career || []), ...(D.jobs.internships || [])].forEach(x => add(x.url, 'jobs: ' + x.name));
const seen = v => { if (typeof v === 'string') { if (/^https:\/\//.test(v) && !urls.has(v)) add(v, 'data.js'); } else if (v && typeof v === 'object') Object.values(v).forEach(seen); };
seen(D);
{ const w = { SS: { survival: [] } }; for (const f of ['features.js', 'intent.js', 'guides.js', 'care.js', 'explore.js', 'opps.js', 'kit.js']) new Function('window', readFileSync(f, 'utf8'))(w); seen(w.SS_G); seen(w.SS_K); seen(w.SS_O.NEW); seen(w.SS_O.W); { const q = {}; new Function('window', readFileSync('playbooks.js', 'utf8'))(q); seen(q.SS_P.LK); for (const f of ['depth.js', 'gameplan.js']) new Function('window', readFileSync(f, 'utf8'))(q); q.SS_DP.LABS.forEach(l => add(l.u, 'lab: ' + l.n)); q.SS_DP.NEW.forEach(n => add(n[2], n[1])); Object.values(q.SS_GP.R).forEach(r => add(r.u, 'game plan: ' + r.n)); q.SS_GP.SLUGS.forEach(s => add(s[3], 'alumni story')); q.SS_P.list.forEach(m => seen(m.cat)); } seen(w.SS_D); seen(w.SS.survival); w.SS_F.answers.forEach(a => a.a.forEach(x => { if (/^https:/.test(x[1])) add(x[1], 'answer: ' + a.id); })); }
for (const m of (readFileSync('app.js', 'utf8') + readFileSync('more.js', 'utf8') + readFileSync('bro.js', 'utf8') + readFileSync('discover.js', 'utf8')).matchAll(/'(https:\/\/[^'`$\s]+)'/g)) if (!urls.has(m[1]) && !/\.js$|[?&](query|text)=$/.test(m[1])) add(m[1], 'app.js');
{ const w = {}; w.window = w; const take = (v, n) => { if (typeof v === 'string') (v.match(/https:\/\/[^\s'"`,]+/g) || []).forEach(u => add(u, n)); else if (v && typeof v === 'object') Object.values(v).forEach(x => take(x, n)); }; for (const f of ['nextschool', 'life', 'housemap', 'move', 'majors']) { new Function('window', 'document', readFileSync(f + '.js', 'utf8'))(w, {}); } take(w.SS_NS, 'new: next school'); take(w.SS_LF, 'new: life'); take(w.SS_MV, 'new: comeback'); take(w.SS_MJ, 'new: majors'); { const src = readFileSync('nextschool.js', 'utf8'); ['UCSCT', 'TAG', 'SCR'].forEach(k => take((src.match(new RegExp(k + " = '([^']+)'")) || [])[1], 'new: comeback')); } take((w.SS_HM || {}).H, 'new: housing map'); for (const f of ['opps', 'programs', 'dreamlex', 'dream', 'getahead']) new Function('window', 'document', readFileSync(f + '.js', 'utf8'))(w, {}); take(w.SS_GA, 'new: get ahead'); take((w.SS_PR || {}).all, 'program'); }
const ONLY = process.env.LINKS_ONLY; if (ONLY) for (const [u, w] of urls) if (!w.some(x => ONLY.split('|').some(o => x.includes(o)))) urls.delete(u); // a quick look at one part. Doesn't touch the saved report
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
    const r = await fetch(u, { redirect: 'follow', headers: { 'user-agent': UA, accept: 'text/html,*/*' }, signal: AbortSignal.timeout(12000) });
    if ([401, 403, 405, 429].includes(r.status)) { blocked.push({ url: u, status: r.status }); return null; } // site refuses robots; people may still get in
    if (!r.ok) return String(r.status);
    if (!/html/.test(r.headers.get('content-type') || '')) return null;
    const t = await r.text(); if (process.env.LINKS_ONLY) console.log('OPENED', u, '|', ((t.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').replace(/\s+/g, ' ').trim().slice(0, 90)); return errorPage(t);
  } catch (err) { unreachable.set(u, err.name === 'TimeoutError' ? 'timeout' : 'network error' + (err.cause?.code ? ` (${err.cause.code})` : '')); return null; } // may just be the site refusing this robot, so it is not counted as broken
}
const blocked = [], unreachable = new Map(), hostFails = {};
let prev = null; try { prev = JSON.parse(readFileSync('data/link-report.json', 'utf8')); } catch {}
const prevBad = new Set((prev?.bad || []).map(b => b.url));
const bad = [];
const wait = ms => new Promise(r => setTimeout(r, ms));
// Interleave hosts so no single campus site gets a burst, and stop asking a host after 4 failed connections in a row.
const byHost = {}; for (const e of urls) (byHost[new URL(e[0]).host] ||= []).push(e);
const queue = []; for (let i = 0; Object.values(byHost).some(l => i < l.length); i++) for (const l of Object.values(byHost)) if (i < l.length) queue.push(l[i]);
async function pass(list) { for (const [u, where] of list) { const h = new URL(u).host; if ((hostFails[h] || 0) >= 4) { unreachable.set(u, 'site stopped answering this robot'); continue; } unreachable.delete(u); const s = await check(u); hostFails[h] = unreachable.has(u) ? (hostFails[h] || 0) + 1 : 0; if (s) bad.push({ url: u, status: s, where: where.join(', ') }); await wait(400); } }
await pass(queue);
if (unreachable.size) { await wait(60000); for (const h in hostFails) hostFails[h] = 0; await pass(queue.filter(([u]) => unreachable.has(u))); }
const persistent = bad.filter(b => prevBad.has(b.url));
mkdirSync('data', { recursive: true });
if (ONLY) for (const b of [...bad, ...blocked, ...[...unreachable].map(([url, status]) => ({ url, status }))]) console.log(b.status, b.url);
if (!ONLY) writeFileSync('data/link-report.json', JSON.stringify({ checked: new Date().toISOString().slice(0, 10), total: urls.size, bad, persistent, blocked, unreachable: [...unreachable].map(([url, status]) => ({ url, status, where: urls.get(url).join(', ') })) }, null, 1));
console.log(`Checked ${urls.size} links. ${bad.length} failed this run, ${persistent.length} failed twice in a row.`);
if (persistent.length) { console.log(persistent.map(b => `${b.status}  ${b.url}\n      used by: ${b.where}`).join('\n')); process.exitCode = 1; }
