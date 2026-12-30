// Finds openly licensed photos on Wikimedia Commons, downloads small copies, and writes photos.json plus docs/PHOTO-CREDITS.md.
// Nothing is used unless a person has looked at it: new finds land in photos/review/ with ok:false. Set ok:true in photos.json to show one.
// Run: node scripts/photos.mjs find   (needs network access to commons.wikimedia.org and upload.wikimedia.org)
//      node scripts/photos.mjs get approved.txt   (downloads the photos the owner picked)
//      node scripts/photos.mjs credits   (rebuilds the credit page)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
const root = new URL('../', import.meta.url), FILE = new URL('photos.json', root), db = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : [];
const w = {}; for (const f of ['data.js', 'explore.js']) new Function('window', readFileSync(new URL(f, root), 'utf8'))(w);
const OK = /^(cc0|public domain|pd|cc by(-sa)? \d)/i, UA = { 'user-agent': 'SlugSecretsPhotos/1.0 (student-made, non-commercial; https://github.com/BereketWoldemichael/slug-secrets)' };
export const allowed = m => OK.test(m.LicenseShortName?.value || '') && !/nc|nd/i.test((m.License?.value || '').replace(/^cc-?/i, ''));
const txt = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
async function find() {
  const places = Object.values(w).flatMap(v => v && v.places || []); mkdirSync(new URL('photos/review/', root), { recursive: true });
  for (const p of places) {
    const q = `${p.n} Santa Cruz`, u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=1200&gsrsearch=' + encodeURIComponent(q + ' filetype:bitmap');
    const r = await fetch(u, { headers: UA }); if (!r.ok) throw new Error('Commons answered ' + r.status);
    for (const x of Object.values((await r.json()).query?.pages || {})) { const i = x.imageinfo?.[0], m = i?.extmetadata || {}; if (!i || !allowed(m) || i.width < 900 || db.some(d => d.title === x.title && d.place === p.id)) continue;
      const file = `photos/review/${p.id}-${x.pageid}.jpg`, b = await fetch(i.thumburl, { headers: UA }); if (!b.ok) continue; writeFileSync(new URL(file, root), Buffer.from(await b.arrayBuffer()));
      db.push({ place: p.id, title: x.title, file, by: txt(m.Artist?.value) || 'Unknown', lic: m.LicenseShortName.value, licUrl: m.LicenseUrl?.value || '', page: i.descriptionurl, taken: txt(m.DateTimeOriginal?.value), about: txt(m.ImageDescription?.value).slice(0, 240), w: i.thumbwidth, h: i.thumbheight, alt: '', ok: false }); }
    await new Promise(r => setTimeout(r, 1200)); }
  writeFileSync(FILE, JSON.stringify(db, null, 1)); console.log(`${db.length} candidates. None show on the site until someone looks and sets ok:true with alt text.`);
}
// Downloads the photos the owner approved. approved.txt has one Commons title per line, straight from the picks page
async function get(list) {
  mkdirSync(new URL('photos/', root), { recursive: true }); const want = readFileSync(list, 'utf8').split('\n').map(l => l.trim()).filter(l => /\.(jpe?g|png)$/i.test(l)); let n = 0;
  for (const t of want) { const d = db.find(x => x.title === 'File:' + t); if (!d) { console.log('not in photos.json: ' + t); continue; }
    const r = await fetch('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=1200&titles=' + encodeURIComponent(d.title), { headers: UA }); if (!r.ok) throw new Error('Commons answered ' + r.status);
    const p = Object.values((await r.json()).query.pages)[0], i = p.imageinfo?.[0]; if (!i || !allowed(i.extmetadata || {})) { console.log('gone, or the license changed: ' + t); continue; } // read the license again at download time
    const b = await fetch(i.thumburl, { headers: UA }); if (!b.ok) { console.log('no picture: ' + t); continue; } d.file = `photos/${d.place || 'campus'}-${p.pageid}.jpg`; writeFileSync(new URL(d.file, root), Buffer.from(await b.arrayBuffer())); Object.assign(d, { w: i.thumbwidth, h: i.thumbheight, lic: i.extmetadata.LicenseShortName.value }); n++; await new Promise(r => setTimeout(r, 800)); }
  writeFileSync(FILE, JSON.stringify(db, null, 1)); console.log(`${n} saved. Look at each one, write its alt text in photos.json, set ok:true, then run credits.`);
}
function credits() { const l = db.filter(d => d.ok); writeFileSync(new URL('docs/PHOTO-CREDITS.md', root), `# Photo credits and permissions\n\nPhotos on the site: ${l.length}. Waiting for a look: ${db.length - l.length}.\n\nOnly CC0, public domain, CC BY and CC BY-SA are allowed. Never Instagram, never AI-made pictures of real places, never a logo without the club's yes.\n\n| Place | Photo | By | License | Changes |\n|---|---|---|---|---|\n${l.map(d => `| ${d.place} | [${d.title}](${d.page}) | ${d.by} | [${d.lic}](${d.licUrl}) | Resized |`).join('\n')}\n\n## Waiting for the owner to pick\n\n| Photo | By | License | Taken |\n|---|---|---|---|\n${db.filter(d => !d.ok).map(d => `| [${d.about || d.title}](${d.page}) | ${d.by} | [${d.lic}](${d.licUrl}) | ${d.taken} |`).join('\n')}\n\n## Needs permission first\n\n| What | Where | License status |\n|---|---|---|\n| McHenry Library stacks | https://www.wikipedia.org/wiki/File:McHenry_Library_stacks,_University_of_California_Santa_Cruz.jpg | CC BY-SA 2.0, checked by Commons in 2008. Usable with credit once it can be downloaded |\n| UC Santa Cruz library digital collections | https://digitalcollections.library.ucsc.edu | University holds the rights. Ask speccoll@library.ucsc.edu before using any |\n`); }
if (process.argv[2] === 'find') await find(); if (process.argv[2] === 'get') await get(process.argv[3]); if (process.argv[2]) credits();
