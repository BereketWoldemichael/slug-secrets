// Runs every live feed. Each feed keeps its last good file if a run fails.
// data/live/status.json records successes/failures; the workflow opens ONE issue only if a feed has failed for 2+ days.
import { load, save } from './common.mjs';
const FEEDS = { weather: () => import('./weather.mjs'), library: () => import('./library.mjs'), events: () => import('./events.mjs'), alerts: () => import('./alerts.mjs'), dining: () => import('./dining.mjs'), parking: () => import('./parking.mjs'), calendar: () => import('./calendar.mjs') };
const only = process.argv.slice(2); const st = load('status') || { feeds: {} }; const now = new Date().toISOString();
for (const [name, mod] of Object.entries(FEEDS)) {
  if (only.length && !only.includes(name)) continue;
  const f = st.feeds[name] || {};
  try { await (await mod()).run(); st.feeds[name] = { ...f, ok: true, lastSuccess: now, error: null }; console.log('ok', name); }
  catch (e) { st.feeds[name] = { ...f, ok: false, lastFailure: now, error: String(e.message).slice(0, 200) }; console.warn('FAILED', name, e.message); }
}
save('status', { feeds: st.feeds });
const broken = Object.entries(st.feeds).filter(([, f]) => !f.ok && (!f.lastSuccess || Date.now() - Date.parse(f.lastSuccess) > 2 * 864e5));
if (broken.length) { console.log('NEEDS ATTENTION: ' + broken.map(([n, f]) => `${n} (${f.error})`).join('; ')); process.exitCode = 1; }
