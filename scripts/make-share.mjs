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
console.log(pages.length, 'share pages');
