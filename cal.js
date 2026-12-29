/* Slug Secrets calendar. The one place that knows when quarters start, so the site keeps working when nobody is updating it.
   Rows below are copied from the Registrar's "Key Dates & Future Calendars" page (read Dec 28, 2026), which runs through 2030-31.
   Add/drop, W and P/NP dates are official only for the years in OFFICIAL. Later ones are counted from the pattern every 2026-27 quarter follows
   (waitlists stop on class day 8, add/drop ends on day 15, W ends on day 30, P/NP ends a week before the last Friday) and always show "approx."
   scripts/live/calendar.mjs reads the Registrar every week. When the official dates appear and pass its checks, they replace the approximate ones. */
(() => {
  const REG = 'https://registrar.ucsc.edu/calendars-resources/academic-calendar/', D = window.SS, L = window.SSLib || {};
  // name, instruction begins, instruction ends, finals end
  const TERMS = [
    ['Fall 2026', '2026-09-24', '2026-12-04', '2026-12-11'], ['Winter 2027', '2027-01-04', '2027-03-12', '2027-03-19'], ['Spring 2027', '2027-03-29', '2027-06-04', '2027-06-10'],
    ['Fall 2027', '2027-09-23', '2027-12-03', '2027-12-10'], ['Winter 2028', '2028-01-10', '2028-03-17', '2028-03-24'], ['Spring 2028', '2028-04-03', '2028-06-09', '2028-06-15'],
    ['Fall 2028', '2028-09-28', '2028-12-08', '2028-12-15'], ['Winter 2029', '2029-01-08', '2029-03-16', '2029-03-23'], ['Spring 2029', '2029-04-02', '2029-06-08', '2029-06-14'],
    ['Fall 2029', '2029-09-27', '2029-12-07', '2029-12-14'], ['Winter 2030', '2030-01-07', '2030-03-15', '2030-03-22'], ['Spring 2030', '2030-04-01', '2030-06-07', '2030-06-13'],
    ['Fall 2030', '2030-09-26', '2030-12-06', '2030-12-13'], ['Winter 2031', '2031-01-06', '2031-03-14', '2031-03-21'], ['Spring 2031', '2031-03-31', '2031-06-06', '2031-06-12']];
  const OFFICIAL = { 'Fall 2026': { nr: '2026-10-14', w: '2026-11-04', p: '2026-11-29' }, 'Winter 2027': { wl: '2027-01-13', nr: '2027-01-25', w: '2027-02-16', p: '2027-03-05' }, 'Spring 2027': { wl: '2027-04-07', nr: '2027-04-16', w: '2027-05-07', p: '2027-05-28' } };
  const iso = t => new Date(t).toISOString().slice(0, 10), add = (d, n) => iso(Date.parse(d) + n * 864e5), dow = d => new Date(d + 'T12:00:00Z').getUTCDay();
  const nth = (y, m, w, n) => { let d = `${y}-${m}-01`; while (dow(d) !== w) d = add(d, 1); return add(d, (n - 1) * 7); };
  const off = d => { const y = +d.slice(0, 4), v = `${y}-11-11`, vw = dow(v), th = nth(y, '11', 4, 4); return d === nth(y, '01', 1, 3) || d === nth(y, '02', 1, 3) || d === (vw === 6 ? add(v, -1) : vw === 0 ? add(v, 1) : v) || d === th || d === add(th, 1) || (d.slice(5, 7) === '05' && dow(d) === 1 && add(d, 7).slice(5, 7) === '06'); };
  const classDay = (start, n) => { let d = start; for (let c = 0; ; d = add(d, 1)) { if (dow(d) % 6 && !off(d) && ++c === n) return d; } };
  const build = live => TERMS.map(([n, i, e, f]) => { const o = { ...(OFFICIAL[n] || {}), ...((live && live[n]) || {}) }, est = !(o.nr && o.w && o.p);
    return { n, q: n.split(' ')[0].toLowerCase(), y: +n.slice(-4), i, end: e, fin: f, start: add(i, -(dow(i) - 1)), wl: o.wl || classDay(i, 8), nr: o.nr || classDay(i, 15), w: o.w || classDay(i, 30), p: o.p || add(e, -7), est }; });
  const base = D.deadlines.slice(), MINE = /^(Winter|Spring|Fall) quarter classes start|^Waitlists stop|last day to (add|drop|switch)|last day for Pass/i;
  // once-a-year things: month-day it usually happens, and words that stay true next year
  const YEARLY = [
    ['01-15', 'CUIP paid internships post on Handshake', 'Up to $5,500 in past years. Applications usually run January to February.', 'https://careers.ucsc.edu/jobs/cuip/', 'cuip'],
    ['01-27', 'STEM Career & Internship Fair (late January)', 'Register on Handshake.', 'https://careers.ucsc.edu/events/', null],
    ['02-12', 'Paid summer research application (MARC, UC LEADS, CAMP)', 'Usually due in mid-February. Ask for letters early.', 'https://stemdiv.ucsc.edu/programs/', 'stemdiv'],
    ['03-02', 'FAFSA / CA Dream Act priority deadline', 'Most of UCSC’s scholarship money is awarded automatically from this.', 'https://financialaid.ucsc.edu/', 'fafsa'],
    ['03-15', 'Niebanck Founder’s Prize nominations', 'A faculty or staff member nominates you, so ask early.', 'https://rachelcarson.ucsc.edu/academics/student-projects-funding/index', 'niebanck'],
    ['04-05', 'Deans’ and Chancellor’s undergraduate research awards', '$100 to $2,000 for a finished research or creative project.', 'https://advising.ucsc.edu/support-success/honors-awards/', null],
    ['10-23', 'RA and NA applications open on Handshake', 'They usually close in mid-November, and you must go to one info session.', 'https://housing.ucsc.edu/living/student-employment/', null],
    ['10-25', 'Koret Scholarship closes (late October)', '$3,000 for research with a UCSC mentor. It opens at the start of fall.', 'https://undergradresearch.ucsc.edu/discover-opportunities/koret-scholarship/', null]];
  function apply(live) {
    const T = build(live); D.terms = T; D.quarters.splice(0, D.quarters.length, ...T.map(t => ({ n: t.n, start: t.start })));
    const cap = s => s[0].toUpperCase() + s.slice(1), out = base.filter(d => !(d.d > '2027-06-30'));
    for (const t of T) { const has = re => out.some(d => d.d === re); const row = (d, title, x, id, a) => { if (!has(d) || !out.some(o => o.d === d && MINE.test(o.t))) out.push({ d, t: title, x, u: REG, a: a ? 1 : 0, id: id || null }); };
      if (t.y < 2027 || t.n === 'Winter 2027') continue; const Q = cap(t.q);
      row(t.i, `${Q} quarter classes start`, 'Have your waitlists set and your bus pass ready.', null, 0); row(t.wl, `${Q}: waitlists stop running`, 'After this you need a permission number from the instructor.', 'waitlist', t.est);
      row(t.nr, `${Q}: last day to add, drop or swap a class`, 'After this, dropping leaves a W.', null, t.est); row(t.w, `${Q}: last day to drop with a W`, 'A W doesn’t touch your GPA.', 'wnp', t.est); row(t.p, `${Q}: last day for Pass/No Pass (week 9)`, 'Check that your major allows it for that class.', 'pnp', t.est); }
    for (let y = 2027; y <= 2031; y++) for (const [md, t, x, u, id] of YEARLY) { const d = `${y}-${md}`; if (d > '2027-06-30' || !out.some(o => o.t.slice(0, 9) === t.slice(0, 9) && o.d.slice(0, 4) === String(y))) out.push({ d, t, x, u, a: 1, id }); }
    D.deadlines.splice(0, D.deadlines.length, ...out.sort((a, b) => a.d < b.d ? -1 : 1));
  }
  /* Text that names a full date ("until March 12, 2027") stops being true on its own. After that day, the sentence comes out and the reader is sent to the source. */
  const M = 'January|February|March|April|May|June|July|August|September|October|November|December', MI = 'Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec';
  const DATE = new RegExp(`\\b(${M}|${MI})\\.? (\\d{1,2}),? (20\\d\\d)\\b`, 'g'), mon = m => String('JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(m.slice(0, 3)) / 3 + 1).padStart(2, '0');
  const fresh = (s, today) => { if (!/20[23]\d/.test(s)) return s; let cut = 0; const keep = s.split(/(?<=[.!?]) (?=[A-Z0-9“])/).filter(x => { const ds = [...x.matchAll(DATE)].map(m => `${m[3]}-${mon(m[1])}-${m[2].padStart(2, '0')}`); const last = ds.sort().pop(); if (!last || last < '2026-12-01' || last >= today || /checked|updated|since/i.test(x)) return true; cut = 1; return false; }); return cut ? (keep.join(' ') + ' The dates we had have passed, so check the official page.').trim() : s; };
  const SKIP = /^(u|url|src|sources|checked|ck|d|start|id|expires|go|at|by)$/;
  const walk = (o, today) => { if (Array.isArray(o)) { o.forEach((v, i) => { if (typeof v === 'string') { if (/20[23]\d/.test(v) && v.length > 12) o[i] = fresh(v, today); } else if (v && typeof v === 'object') walk(v, today); }); } else for (const k in o) { const v = o[k]; if (typeof v === 'string') { if (!SKIP.test(k) && /20[23]\d/.test(v)) o[k] = fresh(v, today); } else if (v && typeof v === 'object' && !(v instanceof RegExp) && !SKIP.test(k)) walk(v, today); } };
  const term = d => D.terms.find(t => d <= t.fin), inClass = d => D.terms.some(t => d >= t.i && d <= t.fin);
  apply(); window.SSCal = { apply, fresh, walk, term, inClass, classDay, TERMS, OFFICIAL, REG, last: () => D.terms[D.terms.length - 1].fin };
})();
