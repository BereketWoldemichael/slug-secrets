// Makes one tiny page per guide so a shared link shows its own title and description in Messages, Instagram, Discord and Slack.
// Runs during deploy (see deploy.yml) and is not committed. Each page just opens the app at the right place. All stay noindex.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const root = new URL('../', import.meta.url), rd = f => readFileSync(new URL(f, root), 'utf8');
const w = {}; for (const f of ['data.js', 'guides.js', 'care.js', 'explore.js']) new Function('window', rd(f))(w);
new Function('window', rd('mentor.js'))(w);
const SITE = (/siteUrl: '([^']+)'/.exec(rd('config.js')) || [])[1].replace(/\/$/, ''), V = JSON.parse(rd('package.json')).version;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), cut = s => { s = String(s || ''); return s.length > 180 ? s.slice(0, 177).replace(/\s+\S*$/, '') + '…' : s; };
const pages = [...w.SS.resources.map(r => ['r', r.id, r.t, r.d]), ...w.SS.survival.map(s => ['sos', s.id, s.t, 'What to do first, who to call and what to say. ' + s.now[0]]), ...w.SS_C.friend.map(f => ['friend', f.id, 'Help a friend: ' + f.t, f.hi]), ...w.SSMentor.P.map(p => ['do', p.id, p.t, p.say]), ...w.SS.collections.map(c => ['c', c.id, c.t || c.name, c.blurb || c.d || 'A list from Slug Secrets.']), ...w.SS_D.places.map(p => ['hidden', p.id, p.n, p.d]), ...w.SS_D.passport.map(p => ['passport', p.id, 'Adventure Passport: ' + p.t, p.d])];
for (const [k, id, t, d] of pages) {
  mkdirSync(new URL(`s/${k}/`, root), { recursive: true }); const to = `../../#${k}/${id}`;
  writeFileSync(new URL(`s/${k}/${id}.html`, root), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, nofollow, noarchive"><title>${esc(t)} · Slug Secrets</title><meta name="description" content="${esc(cut(d))}"><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(cut(d))}"><meta property="og:site_name" content="Slug Secrets"><meta property="og:type" content="article"><meta property="og:image" content="${SITE}/icons/og.jpg?v=${V}"><meta property="og:url" content="${SITE}/s/${k}/${id}.html"><meta name="twitter:card" content="summary_large_image"><script>location.replace(${JSON.stringify(to)})</script><noscript><meta http-equiv="refresh" content="0;url=${esc(to)}"></noscript></head><body><p><a href="${esc(to)}">Open “${esc(t)}” on Slug Secrets</a></p></body></html>\n`);
}
// The quick first look: index.html reads one of these small files when someone opens a link straight to a page
for (const f of ['photos.js', 'dreamlex.js', 'dream.js']) new Function('window', rd(f))(w);
const PH = w.SS_PHD.p, face = k => { const p = PH.find(x => x[8].split(' ').includes(k)); return p ? [p[0], p[1], p[2]] : 0; }, byF = f => { const p = PH.find(x => x[0] === f); return p ? [p[0], p[1], p[2]] : 0; };
const look = (k, id, o) => { mkdirSync(new URL(`s/${k}/`, root), { recursive: true }); writeFileSync(new URL(`s/${k}/${id}.json`, root), JSON.stringify(o)); };
for (const s of w.SS.survival) look('sos', s.id, { t: s.t, d: s.urgent ? 'First, in this order:' : 'What to do first:', do: s.now.slice(0, 3) });
for (const p of w.SS_D.places) look('hidden', p.id, { t: p.n, d: p.d, p: face(p.id), top: 1 });
const views = /FIL = \[\['views', 'Best views', ids\('([^']+)'\)/.exec(rd('discover.js'))[1].split(' ');
look('hidden', 'index', { t: 'Hidden UCSC', d: 'See the place before you walk there.', ps: w.SS_D.places.filter(p => views.includes(p.id)).map(p => face(p.id)).filter(Boolean) });
// the main pages. tests/v39 checks these words against the real pages
export const HUBS = { explore: ['There’s more here than anyone told you', 'Pick whatever sounds good.'], money: ['Money', 'Spend less, get paid, and find help when it’s tight.'], help: ['Help', 'Whatever it is, you’re not the first. Let’s fix it.'], opps: ['Opportunity Finder', 'Money, research and programs you can really get. You don’t need to be top of your class.'], housing: ['Find somewhere to live', 'Tell me what you can pay. I’ll show what that gets you and open the searches for you.'], me: ['My UCSC', ''], open: ['What’s open right now', 'From each place’s published hours.'], why: ['Why I built this', 'I’m a first-generation Ethiopian American college student, and I know how overwhelming this can be.'], feedback: ['Tell me what to fix', 'Short and honest is perfect. You don’t have to give your name.'] };
for (const [k, [t, d]] of Object.entries(HUBS)) look(k, 'index', k === 'help' ? { t, d, do: ['In danger? Call 911.', 'CAPS, day or night: 831-459-2628', 'Call or text 988, any hour'] } : { t, d });
const DR = w.SS_DR.D, hero = Object.fromEntries([...rd('dream.js').matchAll(/HERO = \{([^}]*)\}/g)].flatMap(m => [...m[1].matchAll(/'?([\w-]+)'?: '([^']+)'/g)].map(x => [x[1], x[2]])));
for (const d of DR) look('dream', d.id, { t: d.n, d: d.say, p: byF(hero[d.id] || '') || face('d-' + d.id) || byF(d.ph || ''), top: 1 });
console.log(pages.length, 'share pages and', DR.length, 'dream looks');
