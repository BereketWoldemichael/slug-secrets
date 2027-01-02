// Writes docs/DREAM-MATRIX.md: every dream, and which researched parts its page really has. --check fails if it's out of date or a required part is missing.
import fs from 'node:fs';
const w = {}, doc = { addEventListener() {} }, rd = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
for (const f of ['dreamlex.js', 'deep.js', 'real.js', 'photos.js', 'photo.js', 'dream.js']) new Function('window', 'document', rd(f))(w, doc);
const R = w.SS_REAL, N = w.SS_DEEP, PH = w.SSPhoto, D = w.SS_DR.D, bad = [];
const GOAL = /^(free|leader|intern|job|grad|transfer|gpa|major|friends|healthy|abroad|early|lost|confident|parent|faith|hoops)$/;
const rows = D.map(d => {
  const g = R.by[d.id] || {}, p = N.P[d.id], q = (g.q || []).length + (N.G[d.id] || []).length, f = w.SS_DR.photo(d.id), ph = PH.byF[f], need = { 'an example day': g.d, 'the honest part': g.r, 'ways in': g.w && g.w.length, 'something to try today': g.t, 'free learning': g.l && g.l.length, 'first money or step': g.f, 'common mistake': g.m, 'a first project': p && p.what, 'four answered questions': q >= 4, 'a photo': ph };
  Object.entries(need).forEach(([k, v]) => { if (!v) bad.push(`${d.id}: ${k}`); });
  const c = R.clubs[d.id] || [], opt = [R.pay[d.id] ? '$' : '', (g.o || []).length ? 'groups' : '', (g.c || []).length ? 'contests' : '', c.length ? 'clubs' : ''].filter(Boolean);
  return `| ${d.n} | ${Object.values(need).every(Boolean) ? 'Yes' : 'No'} | ${q} | ${R.pay[d.id] ? 'BLS' : GOAL.test(d.id) ? 'Not a job' : 'No exact match'} | ${(g.o || []).length} | ${(g.c || []).length} | ${c.length} | ${ph && ph.kind === 'career' ? 'At work' : 'UCSC place'} |`; });
const full = rows.filter(r => / \| Yes \| /.test(r)).length, out = `# Every dream and what its page has

Made by \`node scripts/dream-matrix.mjs\`. ${full} of ${D.length} have all ten required parts: an example day, the honest part, ways in, something to try today, free learning, a first step or first money, a common mistake, a first project, at least four answered questions, and a photo.

What this can't tell you: whether someone who does the job would agree. Nobody has reviewed these pages who works in the field. Example days are written as examples and the page says so.

Pay is the U.S. Bureau of Labor Statistics median for 2025, read January 1, 2027. "No exact match" means BLS doesn't track that job closely enough to be honest about it, so the page gives no number.

| Dream | All ten parts | Questions | Pay | Groups outside UCSC | Contests | Clubs here | Top photo |
|---|---|---|---|---|---|---|---|
${rows.join('\n')}
`;
const F = new URL('../docs/DREAM-MATRIX.md', import.meta.url);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
if (process.argv.includes('--check')) { if (!fs.existsSync(F) || fs.readFileSync(F, 'utf8') !== out) { console.error('docs/DREAM-MATRIX.md is out of date'); process.exit(1); } } else fs.writeFileSync(F, out);
console.log(`${full} of ${D.length}; pay ${Object.keys(R.pay).length}; at-work photo ${rows.filter(r => /At work/.test(r)).length}`);
