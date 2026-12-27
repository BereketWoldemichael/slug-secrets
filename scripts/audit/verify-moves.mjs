// Opens every replacement in moves.json and records its title, so a person can confirm it's the right page.
import { readFileSync, writeFileSync } from 'node:fs';
import { sleep, UA } from '../live/common.mjs';
const m = JSON.parse(readFileSync('scripts/audit/moves.json', 'utf8')), out = {};
for (const to of new Set(Object.values(m))) { try { const r = await fetch('https://' + to, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000) }); const h = await r.text(); out[to] = [r.status, (h.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim().slice(0, 90), r.url === 'https://' + to ? '' : r.url]; } catch (e) { out[to] = ['ERR', e.message]; } await sleep(300); }
writeFileSync('data/link-candidates.json', JSON.stringify(out, null, 1));
