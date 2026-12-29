/* Slug Secrets: the welcome, and everything it personalizes. Optional, no account, saved only in this browser ('profile' and 'ob').
   Preferences only change what comes first. Nothing is ever hidden because of them. */
window.SSWelcome = X => {
  const { D, FT, E, L, ic, esc, slug, store, go, $, byId } = X;
  const WHO = [['incoming', 'Incoming student'], ['frosh', 'First-year'], ['soph', 'Second-year'], ['junior', 'Third-year'], ['senior', 'Fourth-year or beyond'], ['transfer', 'Transfer student'], ['grad', 'Graduate student'], ['exploring', 'Just exploring']];
  const MAJORS = [['cs', 'CS or engineering'], ['sci', 'Science or math'], ['soc', 'Social science'], ['hum', 'Humanities'], ['arts', 'Arts, film or music'], ['und', 'Not sure yet']];
  // key, label, because..., places to start (best first), home shortcut, things to try asking
  const WANTS = [
    ['save', 'Save money', 'You want to save money', ['money/perks', 'explore/buy', 'r/metro', 'r/reserves', 'r/gym', 'r/closet'], 'perks', ['Is Photoshop free for students?', 'Cheapest way to get textbooks']],
    ['free', 'Discover free stuff', 'You like free stuff', ['c/free', 'r/metro', 'r/tix', 'r/dsc-cam', 'r/seymour', 'r/arb', 'r/photo'], 'free', ['What’s free with my student ID?', 'Free food today']],
    ['people', 'Make friends', 'You want to meet people', ['friends', 'explore/people', 'r/trips', 'week', 'r/kzsc'], 'friends', ['I want to make friends but I’m shy', 'What’s happening this weekend?']],
    ['job', 'Find a job', 'You’re looking for a job', ['money/jobs', 'say/campusjob', 'r/cuip', 'r/careertools', 'sos/first-campus-job-setup'], 'jobs', ['I need a job ASAP', 'Jobs with no experience']],
    ['intern', 'Land an internship', 'You want an internship', ['r/cuip', 'r/resume', 'r/careertools', 'r/urdb', 'r/closet'], 'r-cuip', ['How do I find an internship?', 'Can someone look at my resume?']],
    ['grades', 'Improve my grades', 'You want better grades', ['r/lss', 'spots', 'first/office-hours', 'r/writing', 'tool/final', 'r/pnp'], 'spots', ['I’m failing two classes', 'Quiet place to study']],
    ['explore', 'Explore campus', 'You want to explore', ['hidden', 'r/arb', 'hidden/sunset', 'passport', 'r/pogonip', 'r/farm'], 'hidden', ['Where can I watch the sunset?', 'Secret spots on campus']],
    ['fund', 'Find scholarships', 'You’re looking for scholarships', ['money/finder', 'r/alumschol', 'money/pay', 'admin/scholarships', 'r/fafsa'], 'finder', ['Scholarships I can apply to now', 'Can UCSC pay for my laptop?']],
    ['involved', 'Get involved', 'You want to get involved', ['explore/clubs', 'first/club-alone', 'week', 'r/kzsc', 'r/svc'], 'clubs', ['What clubs are there?', 'How do I join a club alone?']],
    ['active', 'Stay active', 'You want to stay active', ['r/gym', 'r/gx', 'r/trips', 'r/surf', 'first/gym', 'r/crowd'], null, ['How busy is the gym?', 'Yoga classes']],
    ['create', 'Explore creative interests', 'You like making things', ['r/aps', 'r/dsc-cam', 'r/slugworks', 'explore/into', 'into/music', 'r/pottery'], 'into', ['I want to make music', 'Where can I borrow a camera?']],
    ['hidden', 'Discover hidden opportunities', 'You asked for hidden opportunities', ['missing', 'r/econlab', 'r/movies', 'hidden/deadcentral', 'money/pay', 'r/urdb'], 'missing', ['What am I missing out on at UCSC?', 'What do I get with my UCSC email?']],
    ['figure', 'Figure out college life', 'You’re figuring out college', ['c/freshman', 'first', 'wish', 'first/office-hours', 'explore/advice', 'missing'], 'first', ['I don’t know where to start', 'How do office hours work?']],
    ['all', 'Everything', 'You said everything', ['missing', 'money/perks', 'hidden', 'friends', 'c/free', 'week'], null, []]
  ];
  const by = Object.fromEntries(WANTS.map(w => [w[0], w])), OLD = { music: 'create', food: 'free', housing: 'figure' };
  const YEAR = { incoming: [['c/freshman', 'For your first month']], frosh: [['c/freshman', 'For your first year']], transfer: [['r/starrs', 'Made for transfer students']], junior: [['journey', 'For your third year']], senior: [['plan/grad', 'Before you graduate']], grad: [['money/perks', 'Grad students get these too']], exploring: [['hidden', 'A good first look']] };
  const wants = () => { const g = (X.profile()?.goals || []).map(k => OLD[k] || k).filter(k => by[k]); return [...new Set(g)]; };
  const has = () => !!X.profile() && (wants().length > 0 || !!X.profile().year);
  const day = () => Math.floor(Date.parse(L.laNow().date) / 864e5);
  const info = u => { const r = /^r\/(.+)$/.exec(u), h = /^hidden\/(.+)$/.exec(u), f = FT.list.find(f => f.go === u); if (r) { const x = byId[r[1]]; return x && [x.t, X.cost(x)]; } if (f) return [f.n, f.d]; if (h) { const p = E.places.find(p => p.id === h[1]), t = E.tags.find(t => t[0] === h[1]); return p ? [p.n, 'Hidden UCSC'] : t ? [t[1] + ' spots on campus', 'Hidden UCSC'] : null; }
    const [a, b] = u.split('/'); const l = { first: X.G.first, admin: X.G.admin, sos: D.survival, say: D.templates, into: D.into }[a], x = l && l.find(x => x.id === b); return x ? [a === 'say' ? 'What to say: ' + (x.t || x.title || x.name) : a === 'into' ? 'Get into ' + String(x.t || x.title || x.name || b).toLowerCase() : x.t || x.title || x.name, a === 'first' ? 'What to expect' : 'A short guide'] : null; };
  // n picks: one per interest first, so nobody gets five versions of the same thing. shift moves the list along each day or week.
  function picks(n, shift = 0) {
    const p = X.profile() || {}, w = wants(), use = w.length ? (w.length === 1 && w[0] === 'all' ? ['hidden', 'save', 'people', 'explore', 'free'] : w.filter(k => k !== 'all')) : ['hidden', 'free', 'people']; const out = [], seen = new Set();
    const add = (u, why) => { const r = /^r\/(.+)$/.exec(u); if (seen.has(u) || (r && X.knew(r[1]))) return false; const i = info(u); if (!i) return false; seen.add(u); out.push({ u, t: i[0], d: i[1], why }); return true; };
    if (!shift && YEAR[p.year]) add(...YEAR[p.year][0]);
    for (let round = 0; round < 6 && out.length < n; round++) for (let j = 0; j < use.length && out.length < n; j++) { const k = use[(j + shift) % use.length], l = by[k][3]; for (let t = 0; t < l.length; t++) if (add(l[(round + t + shift) % l.length], by[k][2])) break; }
    return out;
  }
  function favs() { // eight shortcuts: up to four from interests, then the essentials. Help is always there.
    const w = wants(); if (!w.length) return null; const mine = [...new Set(w.map(k => by[k][4]).filter(Boolean))].slice(0, 4), base = ['food', 'map', 'free', 'classes', 'parking', 'jobs', 'friends']; const l = [...new Set([...mine, ...base])].filter(i => FT.byId[i]).slice(0, 7); return [...l, 'help'];
  }
  const tries = () => { const q = wants().flatMap(k => by[k][5].slice(0, 1)).concat(wants().flatMap(k => by[k][5].slice(1))); return [...new Set(q)].slice(0, 4); };
  const deadlineFits = r => { const w = wants(); if (!w.length || w.includes('all')) return true; return (w.includes('fund') && !!r.m) || ((w.includes('intern') || w.includes('job')) && r.c === 'Career') || (w.includes('hidden') || w.includes('create')); };
  const placeTags = () => { const w = wants(), t = []; if (w.includes('create')) t.push('art', 'music'); if (w.includes('grades')) t.push('study', 'quiet'); if (w.includes('people')) t.push('friends'); if (w.includes('explore')) t.push('nature', 'sunset', 'history'); if (w.includes('active')) t.push('nature'); return t; };

  /* ---------- the four screens ---------- */
  let step = 0, d = null, after = true;
  const save = (state) => { store.set('ob', { s: state, at: L.laNow().date }); };
  function start(from = 0) { after = true; const p = X.profile() || {}; d = { year: p.year || null, college: p.college ?? '', major: p.major || '', goals: new Set(wants()) }; step = from; draw(); }
  function skip() { if (!store.get('ob', null)) save('skip'); X.count('welcome-skipped'); X.close(); X.home(); }
  function commit() { const goals = [...d.goals]; X.setProfile({ ...(X.profile() || {}), year: d.year, college: d.college || null, major: d.major || null, goals, flags: X.profile()?.flags || [] }); save('done'); X.count('welcome-finished'); }
  function draw(moved) {
    const chip = (k, v, l, on) => `<button type="button" class="chip" data-${k}="${esc(v)}" aria-pressed="${on}">${esc(l)}</button>`;
    const dots = `<div class="tdots" role="img" aria-label="Step ${step + 1} of 4">${[0, 1, 2, 3].map(i => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>`;
    const S = [
      ['Welcome to Slug Secrets!', `<div class="wl-hi">${slug('slug wl-slug', '', 'yay')}</div><p class="wl-lead">Everything I wish someone told me when I first got to UCSC. Discover free resources, find opportunities, meet people and make the most of your college experience.</p><p><b>No gatekeeping. Just Slugs helping Slugs.</b></p>`, `<button type="button" class="btn gold big" id="wlN">Let’s get started</button><button type="button" class="btn ghost" id="wlS">Skip for now</button><p class="mut small wl-help">Need help right now? <a href="#help" id="wlH">Go straight to Help</a></p>`],
      ['Tell us about yourself', `<p class="wl-q"><b>What best describes you?</b></p><div class="chips wrapx wl-g" role="group" aria-label="What best describes you?">${WHO.map(([v, l]) => chip('who', v, l, d.year === v)).join('')}</div><details class="fold"${d.college || d.major ? ' open' : ''}><summary>Add my college or major (optional)</summary><div class="two"><label class="fl" for="wlC">College<select id="wlC" class="field"><option value="">Skip</option>${D.colleges.map(c => `<option${d.college === c.n ? ' selected' : ''}>${esc(c.n)}</option>`).join('')}</select></label><label class="fl" for="wlM">Major<select id="wlM" class="field"><option value="">Skip</option>${MAJORS.map(([v, l]) => `<option value="${v}"${d.major === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label></div></details>`, `<button type="button" class="btn gold" id="wlN">Next</button><button type="button" class="btn ghost" id="wlB">Back</button>`],
      ['What do you want to get out of UCSC?', `<p class="mut">Pick as many as you want.</p><div class="chips wrapx wl-g" role="group" aria-label="What do you want to get out of UCSC?">${WANTS.map(w => chip('want', w[0], w[1], d.goals.has(w[0]))).join('')}</div>`, `<button type="button" class="btn gold" id="wlN">Show me</button><button type="button" class="btn ghost" id="wlB">Back</button>`],
      ['You’re all set!', '', `<button type="button" class="btn gold" id="wlN">Take me home</button><button type="button" class="linkbtn" id="wlB">Change my answers</button>`]
    ][step];
    let body = S[1]; if (step === 3) body = `<p>Start with one of these. I’ve got you.</p><div class="panel flist one wl-p">${picks(5).map(p => `<a class="frow" href="#${esc(p.u)}" data-pick><span class="hmain"><b>${esc(p.t)}</b><small>${esc(p.why)}</small></span>${ic('chevron')}</a>`).join('')}</div><p class="mut small">Your answers stay on this device. Change them anytime in My UCSC.</p>`;
    const box = X.sheet(`<div class="wl" data-step="${step}">${body}<div class="wl-f">${S[2]}</div>${dots}</div>`, S[0]);
    const h = $('obTitle'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
    X.onClose(() => { if (!store.get('ob', null)) { save('skip'); X.count('welcome-skipped'); } X.home(); if (after) X.offer?.(); });
    box.querySelectorAll('[data-who]').forEach(b => b.onclick = () => { d.year = d.year === b.dataset.who ? null : b.dataset.who; box.querySelectorAll('[data-who]').forEach(x => x.setAttribute('aria-pressed', x.dataset.who === d.year)); });
    box.querySelectorAll('[data-want]').forEach(b => b.onclick = () => { const k = b.dataset.want; d.goals.has(k) ? d.goals.delete(k) : d.goals.add(k); b.setAttribute('aria-pressed', d.goals.has(k)); });
    if ($('wlC')) { $('wlC').onchange = e => { d.college = e.target.value; }; $('wlM').onchange = e => { d.major = e.target.value; }; }
    $('wlN').onclick = () => { if (step === 2) commit(); if (step === 3) { X.close(); return go('home'); } step++; draw(1); };
    if ($('wlB')) $('wlB').onclick = () => { step = step === 3 ? 1 : step - 1; draw(1); };
    if ($('wlS')) $('wlS').onclick = skip; if ($('wlH')) $('wlH').onclick = () => { after = false; if (!store.get('ob', null)) save('skip'); X.close(); };
    box.querySelectorAll('[data-pick]').forEach(a => a.onclick = e => { e.preventDefault(); after = false; const u = a.getAttribute('href').slice(1); X.close(); go(u); });
  }
  /* Opens by itself once, only for someone brand new, only on the home page, and never after they came for help or started typing. */
  let quiet = false;
  const hush = h => { if (/^#?(help|sos|friend|lost|search)/.test(h || '')) quiet = true; };
  const isNew = () => !store.get('ob', null) && !X.profile() && !X.used;
  function maybe() { if (quiet || !X.landed || !isNew()) return; setTimeout(() => { const typing = document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName); if (quiet || typing || !isNew() || !/^#?(home)?$/.test(location.hash) || !$('onboard').hidden || document.querySelector('.crisis')) return; start(); }, 700); }
  // people who used the app before the welcome existed get a small card instead of a pop-up
  const invite = () => !has() && !store.get('obx', 0) && (store.get('ob', null) || X.used || !X.landed) ? `<div class="tourcard" id="wlCard">${slug('slug tour-mini')}<p><b>Make it yours.</b> Three quick taps and I’ll pick things for you.</p><button type="button" class="btn small gold" id="wlGo">Start</button><button type="button" class="iconbtn sm" id="wlNo" aria-label="Hide this">${ic('x')}</button></div>` : '';
  const wire = () => { if ($('wlGo')) { $('wlGo').onclick = () => start(1); $('wlNo').onclick = () => { store.set('obx', 1); $('wlCard').remove(); }; } };
  const summary = () => { const p = X.profile(); if (!has()) return ''; return [(WHO.find(w => w[0] === p.year) || [])[1], p.college, ...wants().map(k => by[k][1])].filter(Boolean).join(', '); };
  return { WHO, WANTS, isNew, start, maybe, hush, invite, wire, picks, favs, tries, has, wants, summary, deadlineFits, placeTags, day, info };
};
