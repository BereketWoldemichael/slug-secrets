// Shared helpers for the "Live at UCSC" sync. Runs on GitHub Actions only. Never logs in, never bypasses access controls.
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
export const UA = 'SlugSecretsLive/1.0 (+https://github.com/BereketWoldemichael/slug-secrets; student-made, a few requests per run)';
export const sleep = ms => new Promise(r => setTimeout(r, ms));
export async function get(url, opts = {}) {
  const r = await fetch(url, { ...opts, headers: { 'user-agent': UA, accept: opts.accept || '*/*', ...(opts.headers || {}) }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`${r.status} from ${url}`);
  return r;
}
const OUT = new URL('../../data/live/', import.meta.url);
export function save(name, obj) { mkdirSync(OUT, { recursive: true }); writeFileSync(new URL(name + '.json', OUT), JSON.stringify({ updated: new Date().toISOString(), ...obj }, null, 1)); }
export function load(name) { try { return JSON.parse(readFileSync(new URL(name + '.json', OUT), 'utf8')); } catch { return null; } }
export const laDate = (d = new Date(), plus = 0) => { const x = new Date(d.getTime() + plus * 864e5); return x.toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' }); };
