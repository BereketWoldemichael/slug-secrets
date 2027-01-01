// Builds docs/COVERAGE.md from the data itself, so the report can't claim more than the site has. Run: node scripts/coverage.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const w = {}; for (const f of ['data.js', 'passions.js', 'opps.js', 'kit.js', 'career.js', 'playbooks.js', 'depth.js', 'gameplan.js', 'programs.js', 'majors.js']) new Function('window', 'globalThis', readFileSync(new URL('../' + f, import.meta.url), 'utf8'))(w, w);
const G = w.SS_GP, P = w.SS_P, A = w.SSCareer;
const key = u => String(u).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '').toLowerCase();
// one resource counts once per major, however many lists it is on. Clubs, stories and advice are not counted as resources.
const cov = P.list.map(m => { const cs = A.MAJ[m.id].map(i => G.C.find(c => c.id === i)), f = P.F[m.f], seen = new Map(), add = (u, n, ck, kind) => { const k = key(u), o = seen.get(k); if (!o) seen.set(k, { n, ck: !!ck, kind }); else if (ck) o.ck = true; };
  cs.forEach(c => ['look', 'join', 'test', 'talk'].forEach(t => c[t].forEach(k => add(G.R[k].u, G.R[k].n, G.R[k].ck, { look: 'jobs', join: 'programs', test: 'prep', talk: 'prep' }[t]))));
  f.org.forEach(k => add(P.LK[k][1], P.LK[k][0], P.LK[k][3], 'programs')); f.learn.forEach(k => add(P.LK[k][1], P.LK[k][0], P.LK[k][3], 'prep')); f.uc.forEach(k => add(P.LK[k][1], P.LK[k][0], P.LK[k][3], 'ucsc'));
  w.SS_DP.LABS.filter(l => l.m.includes(m.id)).forEach(l => add('lab:' + l.n, l.n, 1, 'ucsc')); w.SS_DP.NEW.filter(n => n[0] === m.f).forEach(n => add(n[2], n[1], 1, 'programs')); w.SS_PR.forMajor(m.id, m.f).forEach(p => add(p.u, p.n, p.ck, 'programs')); w.SS_MJ.M[m.id].keys.forEach(k => { const p = w.SS_MJ.K[k]; add(p.u, p.n, p.ck, 'programs'); });
  const all = [...seen.values()], n = k => all.filter(x => x.kind === k).length, ck = all.filter(x => x.ck).length, dated = w.SS_PR.forMajor(m.id, m.f).filter(p => p.due && !w.SS_PR.past(p)).length, st = G.SLUGS.filter(s => s[1].split(',').includes(m.id)).length;
  return { m, cs, all, ck, n, dated, st, clubs: f.clubs.length, miss: ['a check by someone in the field', st ? '' : 'an alumni story', ck < all.length / 2 ? 'checking the rest of its links' : ''].filter(Boolean) }; }).sort((a, b) => a.ck - b.ck);
const row = c => `| ${c.m.n} (${c.m.deg}) | ${c.all.length} | ${c.ck} | ${c.n('programs')} | ${c.n('jobs')} | ${c.n('prep')} | ${c.n('ucsc')} | ${c.dated} | ${c.clubs} | ${c.st || 'none'} | ${c.cs.map(x => x.n).join('; ')} | ${c.miss.join(', ')} |`;
const PRL = w.SS_PR.all, un30 = cov.filter(c => c.ck < 30).length;
const R = Object.values(G.R), out = `# Career coverage, major by major

Made by \`node scripts/coverage.mjs\` from the site's own data. Research date: ${G.checked}.

**No major is marked complete.** Every one still needs a check by someone who works in the field. "Checked" means search results or the program's page were looked at on the research date. It does not mean every rule was confirmed.

- Majors: ${P.list.length}. Every one has at least ${Math.min(...cov.map(c => c.all.length))} different resources. The most is ${Math.max(...cov.map(c => c.all.length))}.
- **Looked up on the research date: at least ${Math.min(...cov.map(c => c.ck))} per major. ${75 - un30} majors have 30 or more looked up. ${un30} don't yet.** The rest of each count is known groups and job boards that nobody has re-checked this year. The site says that next to them.
- Shared career resources: ${Object.values(G.R).length} (${Object.values(G.R).filter(r => r.ck).length} looked up). Field and major programs: ${PRL.length} (${PRL.filter(p => p.ck).length} looked up, ${PRL.filter(p => p.due).length} with a date that expires by itself).
- A resource on two lists counts once. Clubs, advice, stories and search tips aren't counted.
- Same for every major: recruiting pattern, resume before-and-after, notes for transfer, first-gen, low-income and international students. The patterns are general guidance with no source per major.
- Written for each major on its own (v33): first job titles, who hires, a first dollar, a small business, a problem worth solving, two projects that mix in something else, and a start from nothing. These are ideas, not promises, and nobody in the field has reviewed them.
- Extra programs students usually hear about from a friend: ${Object.keys(w.SS_MJ.K).length} (${Object.values(w.SS_MJ.K).filter(k => k.ck).length} pages opened by the link robot).
- **Least served right now:** ${cov.slice(0, 10).map(x => x.m.n).join(', ')}.
- Certification prices are in words only. No exact fee has been confirmed, so none is shown.
- Alumni stories: ${G.SLUGS.length}, from public UCSC pages, no names used.

Sorted with the thinnest first, by how many were looked up.

| Major | Different resources | Looked up | Programs, money, groups | Job sites | Prep tools and lessons | At UCSC | With a date now | Clubs | Alumni stories | Careers | Still missing |
|---|---|---|---|---|---|---|---|---|---|---|---|
${cov.map(row).join('\n')}

## Programs by field

| Name | Status shown | Last good day | Looked up | Link |
|---|---|---|---|---|
${PRL.map(p => `| ${p.n} | ${p.s} | ${p.due || ''} | ${p.ck ? 'yes' : 'no'} | ${p.u} |`).join('\n')}

## Shared resources

| Name | Status shown | Checked | Link |
|---|---|---|---|
${R.map(r => `| ${r.n} | ${r.s} | ${r.ck ? G.checked : 'no'} | ${r.u} |`).join('\n')}
`; writeFileSync(new URL('../docs/COVERAGE.md', import.meta.url), out); console.log(`${P.list.length} majors, ${R.length} resources, ${R.filter(r => r.ck).length} checked`);
