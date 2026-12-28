// For every phone number tied to an official page, opens that page and looks for the same digits. Crisis and safety numbers matter most.
// "not on page" means a person should look: numbers are sometimes in an image, a menu or a different page.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const w = {}; for (const f of ['data.js', 'guides.js', 'care.js', 'explore.js']) new Function('window', readFileSync(f, 'utf8'))(w);
const pairs = new Map(), nums = s => (String(s || '').match(/(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]*\d{3}[ .-]?\d{4}/g) || []).map(x => x.replace(/\D/g, '').slice(-10));
const add = (n, u, who) => { if (/^https:/.test(u || '')) pairs.set(n + ' ' + u, { n, u, who }); };
const walk = v => { if (!v || typeof v !== 'object') return; if (!Array.isArray(v)) { const u = v.url || v.u || v.src, name = v.name || v.t || v.n || v.id; if (u) for (const k of ['phone', 'contact', 'tel', 'p', 'h', 'd', 'hours', 'after']) if (typeof v[k] === 'string') nums(v[k]).forEach(n => add(n, u, name)); } Object.values(v).forEach(walk); };
walk(w.SS); walk(w.SS_G); walk(w.SS_C); walk(w.SS_D);
const cache = new Map(); const get = u => { if (!cache.has(u)) cache.set(u, fetch(u, { redirect: 'follow', headers: { 'user-agent': 'SlugSecretsContactCheck/1.0 (student-made)' }, signal: AbortSignal.timeout(20000) }).then(async r => r.ok ? { t: (await r.text()).replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;|&#8209;|&#8211;/g, ' ') } : { e: r.status }).catch(e => ({ e: e.cause?.code || e.name }))); return cache.get(u); };
const out = [], all = [...pairs.values()]; for (let i = 0; i < all.length; i += 6) out.push(...await Promise.all(all.slice(i, i + 6).map(async p => { const g = await get(p.u); return { ...p, s: g.e ? 'unreadable ' + g.e : g.t.replace(/\D/g, '').includes(p.n.slice(3)) ? 'ok' : 'not on page' }; })));
const byN = {}; out.forEach(o => { (byN[o.n] ||= []).push(o); }); const un = Object.entries(byN).filter(([, l]) => !l.some(x => x.s === 'ok')).map(([n, l]) => ({ n, l: l.map(x => [x.who, x.s, x.u]) }));
mkdirSync('data', { recursive: true }); writeFileSync('data/contact-report.json', JSON.stringify({ at: new Date().toISOString(), numbers: Object.keys(byN).length, confirmed: Object.keys(byN).length - un.length, open: un }, null, 1)); console.log(Object.keys(byN).length, 'numbers,', un.length, 'not confirmed on their page'); process.exit(0);
