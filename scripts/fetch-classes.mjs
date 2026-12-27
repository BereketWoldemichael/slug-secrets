// Builds data/classes.json (who teaches what, this quarter) from UCSC's public class search.
// Runs on GitHub Actions only when vars.CLASSES_ENABLED == 'true'. Never logs in. One subject at a time, with pauses.
// Before enabling: read docs/BACKEND-PLAN.md section 2, and consider asking the Registrar for an official feed.
// Field names come from the public search form (documented in research/course_sources.md). Untested against the live site
// from the build machine (its network couldn't reach pisa.ucsc.edu) — run it once by hand and check the output first.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
const UA = 'SlugSecretsBot/1.0 (student-made class directory; contact via the repo issues page)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const QUARTERS = { 0: 'Winter', 2: 'Spring', 4: 'Summer', 8: 'Fall' };
export const termName = code => `${QUARTERS[String(code).slice(-1)]} 20${String(code).slice(1, 3)}`;
export function parseResults(html) {
  // Each section: <a ...>CSE 20 - 01&nbsp;&nbsp;&nbsp;Title</a> ... "Instructor:</i> Name"
  const out = []; const blocks = html.split(/class="panel panel-default row"/).slice(1);
  for (const b of blocks) {
    const head = (b.match(/<a [^>]*>([^<]+)<\/a>/) || [])[1]; if (!head) continue;
    const h = head.replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
    const m = h.match(/^([A-Z]{2,5}) (\d{1,3}[A-Z]{0,2}) - (\w+) (.*)$/); if (!m) continue;
    const instr = (b.match(/Instructor:\s*<\/i>\s*([^<]+)</) || [])[1];
    out.push({ code: `${m[1]} ${m[2]}`, section: m[3], title: m[4].trim(), instructor: instr ? instr.replace(/\s+/g, ' ').trim() : null });
  }
  return out;
}
async function currentTerm() {
  const r = await fetch('https://my.ucsc.edu/PSIGW/RESTListeningConnector/PSFT_CSPRD/SCX_CLASS_TERMS.v1', { headers: { 'user-agent': UA } });
  const j = await r.json(); const t = (j.terms || []).find(x => x.default === 'Y') || j.terms?.[0]; if (!t) throw new Error('no terms');
  return t.code;
}
async function main() {
  const subjects = JSON.parse(readFileSync(new URL('../data/subjects.json', import.meta.url))).map(s => s.code);
  const term = process.env.TERM || await currentTerm(); const sections = [];
  for (const subj of subjects) {
    const body = new URLSearchParams({ action: 'results', 'binds[:term]': term, 'binds[:reg_status]': 'all', 'binds[:subject]': subj, 'binds[:catalog_nbr_op]': '=', 'binds[:catalog_nbr]': '', 'binds[:title]': '', 'binds[:instr_name_op]': '=', 'binds[:instructor]': '', 'binds[:ge]': '', 'binds[:asynch]': 'A', 'binds[:hybrid]': 'H', 'binds[:synch]': 'S', 'binds[:person]': 'P', rec_start: '0', rec_dur: '2000' });
    try {
      const r = await fetch('https://pisa.ucsc.edu/class_search/index.php', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', 'user-agent': UA }, body });
      if (r.ok) sections.push(...parseResults(await r.text()));
    } catch (e) { console.warn(subj, e.message); }
    await sleep(3000);
  }
  if (!sections.length) throw new Error('No sections parsed. The page format may have changed; not overwriting data/classes.json.');
  mkdirSync('data', { recursive: true });
  // Only course, section, title and instructor-as-listed. No enrollment counts, rooms or times are stored.
  writeFileSync('data/classes.json', JSON.stringify({ term: termName(term), termCode: term, updated: new Date().toISOString().slice(0, 10), source: 'https://pisa.ucsc.edu/class_search/', sections }));
  console.log(`Saved ${sections.length} sections for ${termName(term)}`);
}
if (import.meta.url === `file://${process.argv[1]}`) main().catch(e => { console.error(e.message); process.exit(1); });
