// Looks after the robots. Runs weekly on GitHub Actions, needs no accounts beyond this repository.
//  1. Turns any schedule back on that GitHub switched off for inactivity.
//  2. Checks that the live site answers, is the same version as the code, and still has 911 and CAPS in search.
//  3. Checks that every scheduled job has succeeded recently.
//  4. Writes data/health.json (shown on status.html) and a short summary for one GitHub issue.
// It never edits facts. A person does that.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const REPO = process.env.GITHUB_REPOSITORY, TOKEN = process.env.GH_TOKEN, P = f => new URL('../' + f, import.meta.url), DAY = 864e5;
const api = (path, method = 'GET') => fetch(`https://api.github.com/repos/${REPO}/${path}`, { method, headers: { authorization: `Bearer ${TOKEN}`, accept: 'application/vnd.github+json' } });
const json = f => { try { return JSON.parse(readFileSync(P(f), 'utf8')); } catch { return null; } };
// how many days a job may go without a success before someone should look
export const LIMIT = { 'live.yml': 4, 'links.yml': 16, 'geo.yml': 16, 'facts.yml': 40, 'stale.yml': 40 };
export function judge({ jobs, site, version, links, live, now = Date.now() }) {
  const fix = [], fine = [];
  if (!site.ok) fix.push(`The website didn't load (${site.why}). Open Actions, run "Test and deploy to GitHub Pages". Still broken? Run "Roll back".`);
  else if (site.version !== version) fix.push(`The website shows ${site.version}, the code says ${version}. Run "Test and deploy to GitHub Pages".`); else fine.push(`Website is up, version ${version}`);
  if (site.ok && !site.crisis) fix.push('The live site is missing its 911 or CAPS numbers. Roll back now.');
  for (const [f, days] of Object.entries(LIMIT)) { const j = jobs[f]; if (!j) continue; const from = j.lastSuccess || j.born, age = from ? (now - Date.parse(from)) / DAY : Infinity; // a new job gets its full time before anyone worries
    if (age > days) fix.push(`${j.name} hasn't worked for ${isFinite(age) ? Math.round(age) + ' days' : 'as long as I can see'}. Open Actions to see why. The site hides that data until it works again.`); else fine.push(j.name); }
  if (links?.persistent?.length) fix.push(`${links.persistent.length} links have been broken for two weeks or more. See status.html for the list.`);
  for (const [n, f] of Object.entries(live?.feeds || {})) if (!f.ok && (!f.lastSuccess || now - Date.parse(f.lastSuccess) > 7 * DAY)) fix.push(`The ${n} feed has been down for over a week (${f.error}). Students see the official link instead.`);
  return { ok: !fix.length, fix, fine };
}
async function main() {
  const jobs = {}, woke = [], list = (await (await api('actions/workflows?per_page=50')).json()).workflows || [];
  for (const w of list) { const f = w.path.split('/').pop(); if (w.state === 'disabled_inactivity') { const r = await api(`actions/workflows/${w.id}/enable`, 'PUT'); if (r.ok) woke.push(w.name); } if (LIMIT[f]) { const r = await (await api(`actions/workflows/${w.id}/runs?status=success&per_page=1`)).json(); jobs[f] = { name: w.name, born: w.created_at, lastSuccess: r.workflow_runs?.[0]?.updated_at || null }; } }
  const w = {}; new Function('window', readFileSync(P('config.js'), 'utf8'))(w); const url = w.SS_CONFIG.siteUrl.replace(/\/?$/, '/'); let site = { ok: false, why: 'no answer' };
  // Don't judge the site while a new version is on its way out.
  for (let i = 0; i < 20; i++) { const d = await (await api('actions/workflows/deploy.yml/runs?per_page=5')).json(); if (!(d.workflow_runs || []).some(r => r.status !== 'completed')) break; await new Promise(r => setTimeout(r, 30000)); }
  try { const r = await fetch(url + '?check=' + Date.now(), { signal: AbortSignal.timeout(30000) }), t = await r.text(), fx = await (await fetch(url + 'features.js?check=' + Date.now())).text(); site = { ok: r.ok, why: 'HTTP ' + r.status, version: (await fetch(url + 'build.json?check=' + Date.now()).then(x => x.json()).catch(() => ({}))).base, crisis: /tel:911/.test(fx) && /8314592628/.test(fx) }; } catch (e) { site.why = e.message; }
  const res = judge({ jobs, site, version: json('package.json').version, links: json('data/link-report.json'), live: json('data/live/status.json') });
  const old = json('data/health.json'), next = { checked: new Date().toISOString().slice(0, 10), ok: res.ok, fix: res.fix, fine: res.fine, woke };
  // Save when something changed, or once a month so GitHub sees the repository is alive and keeps the schedules on.
  if (!old || JSON.stringify([old.ok, old.fix]) !== JSON.stringify([next.ok, next.fix]) || (Date.now() - Date.parse(old.checked)) / DAY > 25) writeFileSync(P('data/health.json'), JSON.stringify(next, null, 1));
  writeFileSync(P('health.md'), res.ok ? '' : `Slug Secrets checked itself and found ${res.fix.length === 1 ? 'one thing' : res.fix.length + ' things'} for a person:\n\n${res.fix.map(x => '- [ ] ' + x).join('\n')}\n\nThis issue updates itself every week and closes when everything is fine. How to fix each one: docs/MAINTENANCE.md.\n`);
  console.log(res.ok ? 'All good' : res.fix.join('\n'), woke.length ? '\nTurned back on: ' + woke.join(', ') : '');
}
if (process.env.GITHUB_ACTIONS) await main();
