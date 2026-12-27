/* Slug Secrets pure helpers. No DOM. Works in the browser (window.SSLib) and in Node (require). */
(function (root, factory) {
  const lib = factory();
  if (typeof module === 'object' && module.exports) module.exports = lib;
  else root.SSLib = lib;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* UCSC grade points (registrar: A- 3.7, B- 2.7, C+ 2.3 ...). P/NP and W are not in the GPA. */
  const GRADE_POINTS = { 'A+': 4.0, 'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'D-': 0.7, 'F': 0 };

  /** rows: [{credits, grade}], prior: {gpa, credits} optional. Returns {gpa, credits} or null. */
  function gpa(rows, prior) {
    let pts = 0, cr = 0;
    for (const r of rows || []) {
      const c = Number(r.credits);
      if (!(c > 0) || !(r.grade in GRADE_POINTS)) continue;
      pts += GRADE_POINTS[r.grade] * c; cr += c;
    }
    const pg = Number(prior?.gpa), pc = Number(prior?.credits);
    if (pc > 0 && pg >= 0 && pg <= 4) { pts += pg * pc; cr += pc; }
    return cr ? { gpa: Math.round(pts / cr * 1000) / 1000, credits: cr } : null;
  }

  /** Score needed on the final (percent) to reach target, given current percent and final weight percent. */
  function finalNeeded(current, weight, target) {
    const c = Number(current), w = Number(weight) / 100, t = Number(target);
    if (!(w > 0 && w <= 1) || isNaN(c) || isNaN(t)) return null;
    return Math.round(((t - c * (1 - w)) / w) * 10) / 10;
  }

  /** Split rent by weights (e.g. room size) plus shared costs split evenly. Returns cents-accurate shares. */
  function rentSplit(rent, shared, people) {
    const R = Math.round(Number(rent) * 100) || 0, S = Math.round(Number(shared) * 100) || 0;
    const ps = (people || []).filter(p => Number(p.weight) > 0);
    if (!ps.length) return [];
    const tw = ps.reduce((a, p) => a + Number(p.weight), 0);
    let shares = ps.map(p => Math.floor(R * Number(p.weight) / tw) + Math.floor(S / ps.length));
    let left = R + S - shares.reduce((a, b) => a + b, 0);
    for (let i = 0; left > 0; i = (i + 1) % shares.length, left--) shares[i]++;
    return ps.map((p, i) => ({ name: p.name, amount: shares[i] / 100 }));
  }

  /** Monthly budget: incomes and expenses as [{label, amount}]. */
  function budget(incomes, expenses) {
    const sum = a => (a || []).reduce((s, x) => s + (Number(x.amount) || 0), 0);
    const inc = sum(incomes), exp = sum(expenses);
    return { income: inc, expenses: exp, left: Math.round((inc - exp) * 100) / 100 };
  }

  /* ---------- hours ("usually open") ---------- */
  const toMin = s => { const [h, m] = String(s).split(':').map(Number); return h * 60 + (m || 0); };
  const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  /**
   * item: {always?, rules:[{days:[0-6], open:'HH:MM', close:'HH:MM'}], closed:[{from,to,why}], inQuarterOnly?}
   * ctx: {inQuarter:boolean}. Returns {state:'open'|'closed'|'paused'|'unknown', why, until}
   */
  function hoursStatus(item, now, ctx) {
    const day = ymd(now);
    for (const c of item.closed || []) if (day >= c.from && day <= c.to) return { state: 'paused', why: c.why };
    if (item.inQuarterOnly && ctx && ctx.inQuarter === false) return { state: 'paused', why: 'Runs only during the quarter' };
    if (item.always) return { state: 'open', why: '24/7' };
    const m = now.getHours() * 60 + now.getMinutes(), dow = now.getDay(), yday = (dow + 6) % 7;
    for (const r of item.rules || []) {
      const o = toMin(r.open), c = toMin(r.close);
      if (c > o) { if (r.days.includes(dow) && m >= o && m < c) return { state: 'open', until: r.close }; }
      else { // closes after midnight
        if (r.days.includes(dow) && m >= o) return { state: 'open', until: r.close };
        if (r.days.includes(yday) && m < c) return { state: 'open', until: r.close };
      }
    }
    return item.rules?.length ? { state: 'closed' } : { state: 'unknown' };
  }
  const fmtTime = s => { let [h, m] = s.split(':').map(Number); if (h === 24) h = 0; const ap = h >= 12 ? 'pm' : 'am'; const hh = h % 12 || 12; return m ? `${hh}:${String(m).padStart(2, '0')}${ap}` : `${hh}${ap}`; };

  /* ---------- iCalendar (events feed) ---------- */
  function parseICS(text) {
    const lines = String(text).replace(/\r\n/g, '\n').replace(/\n[ \t]/g, '').split('\n');
    const out = []; let ev = null;
    const unesc = v => v.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1');
    const toDate = (v, params) => {
      const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/.exec(v.trim()); if (!m) return null;
      if (!m[4]) return { date: `${m[1]}-${m[2]}-${m[3]}`, allDay: true };
      const iso = `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}${m[7] ? 'Z' : ''}`;
      return { date: iso, tz: m[7] ? 'UTC' : (params.TZID || null) };
    };
    for (const raw of lines) {
      if (raw === 'BEGIN:VEVENT') { ev = {}; continue; }
      if (raw === 'END:VEVENT') { if (ev && ev.title && ev.start) out.push(ev); ev = null; continue; }
      if (!ev) continue;
      const i = raw.indexOf(':'); if (i < 0) continue;
      const head = raw.slice(0, i), val = raw.slice(i + 1);
      const [name, ...ps] = head.split(';'); const params = Object.fromEntries(ps.map(p => p.split('=')));
      if (name === 'SUMMARY') ev.title = unesc(val);
      else if (name === 'DESCRIPTION') ev.description = unesc(val);
      else if (name === 'LOCATION') ev.location = unesc(val);
      else if (name === 'URL') ev.url = val.trim();
      else if (name === 'UID') ev.uid = val.trim();
      else if (name === 'DTSTART') ev.start = toDate(val, params);
      else if (name === 'DTEND') ev.end = toDate(val, params);
      else if (name === 'CATEGORIES') ev.categories = unesc(val).split(',').map(s => s.trim());
    }
    return out;
  }
  const FOOD_RE = /\bfree (food|lunch|dinner|breakfast|pizza|snacks|boba|coffee|meal)s?\b|\b(food|snacks|refreshments|pizza|lunch|dinner|breakfast) (will be )?(provided|served)\b|\bpancake|\bbrunch\b/i;
  const isFreeFood = ev => FOOD_RE.test((ev.title || '') + ' ' + (ev.description || ''));


  /* ---------- fuzzy matching (typos, synonyms, abbreviations) ---------- */
  const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').replace(/[^a-z0-9&+ ]/g, ' ').replace(/\s+/g, ' ').trim();
  const STOP = new Set('i im a an the to and or of for my me need needs want wanna buy buying purchase get getting cheap cheaper free some new where can is it do does any good best on in at with without should looking look find'.split(' '));
  const tokens = s => norm(s).split(' ').filter(t => t && !STOP.has(t));
  function editDistance(a, b, max = 2) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      let rowMin = Infinity;
      for (let j = 1; j <= b.length; j++) {
        const c = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        rowMin = Math.min(rowMin, d[i][j]);
      }
      if (rowMin > max) return max + 1;
    }
    return d[a.length][b.length];
  }
  const tolerance = n => n <= 3 ? 0 : n <= 5 ? 1 : 2;
  /** Score how well a query matches a list of words/phrases. 0 = no match. */
  function fuzzyScore(query, words) {
    const q = tokens(query); if (!q.length) return 0;
    const W = words.map(norm).filter(Boolean); const joined = ' ' + W.join(' ') + ' ', nq = ' ' + q.join(' ') + ' ';
    let score = 0;
    for (const t of q) {
      let best = 0;
      for (const w of W) {
        if (w === t) { best = 4; break; }
        if (t.length >= 3 && w.startsWith(t)) best = Math.max(best, 3);
        else if (w.length >= 4 && t.startsWith(w)) best = Math.max(best, 3);
        else { const tol = tolerance(Math.min(t.length, w.length)); if (tol && editDistance(t, w, tol) <= tol) best = Math.max(best, 2); }
      }
      score += best;
    }
    if (q.length > 1 && joined.includes(nq)) score += 3;
    return score;
  }
  /** Rank Before You Buy entries for a query. */
  function rankBuy(query, entries) {
    return entries.map(e => ({ e, s: fuzzyScore(query, [...e.kw, ...norm(e.k).split(' ')]) })).filter(x => x.s >= 2).sort((a, b) => b.s - a.s);
  }

  return { norm, tokens, editDistance, fuzzyScore, rankBuy, GRADE_POINTS, gpa, finalNeeded, rentSplit, budget, hoursStatus, fmtTime, parseICS, isFreeFood, ymd };
});
