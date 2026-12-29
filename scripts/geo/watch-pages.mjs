// Compares the official pages our guides quote with the version a person last reviewed.
// Reads data/research/pages.json (made by fetch-spaces.mjs). First run saves a baseline.
// After re-checking a guide by hand, accept the new versions: node scripts/geo/watch-pages.mjs --accept
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root = new URL('../../', import.meta.url), P = f => new URL(f, root);
const w = { SS: { survival: [] } }; for (const f of ['features.js', 'guides.js', 'care.js', 'explore.js', 'kit.js']) new Function('window', readFileSync(P(f), 'utf8'))(w);
const norm = u => /[?&]p=\d+/.test(u) ? u.replace(/#.*$/, '') : u.replace(/[?#].*$/, '').replace(/\/+$/, ''); const used = new Map();
const walk = (v, where) => { if (typeof v === 'string') { if (/^https:\/\//.test(v)) used.set(norm(v), new Set([...(used.get(norm(v)) || []), where])); } else if (v && typeof v === 'object') Object.values(v).forEach(x => walk(x, v.t || v.n || where)); };
walk(w.SS_G, 'guides'); walk(w.SS_K, 'cheat sheet, opportunities, rights'); walk(w.SS.survival, 'guides');
const pages = JSON.parse(readFileSync(P('data/research/pages.json'), 'utf8')); const now = {};
for (const list of Object.values(pages)) if (Array.isArray(list)) for (const p of list) if (used.has(norm(p.url))) now[norm(p.url)] = createHash('sha256').update(String(p.body).replace(/\s+/g, ' ')).digest('hex').slice(0, 16);
const base = P('data/research/reviewed.json'); const old = existsSync(base) ? JSON.parse(readFileSync(base, 'utf8')) : null;
if (!old || process.argv.includes('--accept')) { writeFileSync(base, JSON.stringify(now, null, 1)); writeFileSync(P('data/research/changed.md'), ''); console.log('Baseline saved for', Object.keys(now).length, 'pages'); process.exit(0); }
for (const u of Object.keys(now)) if (!old[u]) old[u] = now[u]; writeFileSync(base, JSON.stringify(old, null, 1));
const ch = Object.keys(now).filter(u => old[u] !== now[u]);
writeFileSync(P('data/research/changed.md'), ch.length ? `These official pages changed since a person last checked them. Open each one, fix the guide if needed, then run \`node scripts/geo/watch-pages.mjs --accept\`.\n\n${ch.map(u => `- [ ] ${u} (used in: ${[...used.get(u)].slice(0, 4).join(', ')})`).join('\n')}\n` : '');
console.log(`Watching ${Object.keys(now).length} official pages, ${ch.length} changed`);
