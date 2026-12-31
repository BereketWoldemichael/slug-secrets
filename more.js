/* Slug Secrets v11 screens: Everything, study spots, walking times, Slug Points, between classes, first-time guides,
   friends, life admin, opening hours and this week. app.js passes its helpers in as X. */
window.SSMore = X => {
  const { D, G: GEO, F, SG, L, W, ic, esc, slug, store, go, toast, openSheet, closeSheet, byId, gcal, Dt, days, today, fmt, $ } = X;
  const root = () => $('v-more');
  const card = (h, x = '') => `<section class="panel ${x}">${h}</section>`;
  const isExt = u => /^https:/.test(u), isTel = u => /^(tel|sms):/.test(u);
  const btn = ([t, u], i = 1) => isExt(u) ? `<a class="btn small${i ? ' ghost' : ' gold'}" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ${ic('ext')}</a>` : isTel(u) ? `<a class="btn small${i ? ' ghost' : ' gold'}" href="${esc(u)}">${ic('phone')} ${esc(t)}</a>` : `<a class="btn small${i ? ' ghost' : ' gold'}" href="#${esc(u)}">${esc(t)}</a>`;
  const btns = a => `<div class="row wrapx">${a.map((x, i) => btn(x, i)).join('')}</div>`;
  const head = (t, p, lb) => `<div class="pagehead"><h1>${esc(t)}</h1><p>${lb || esc(p)}</p></div>`;
  const src = (u, t = 'Official source') => `<a class="srcl" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ${ic('ext')}</a>`;
  const frow = f => `<a class="frow" href="#${esc(f.go)}" data-fid="${esc(f.id)}"><span class="fi" data-c="${f.c[0]}">${ic(f.i)}</span><span class="hmain"><b>${esc(f.n)}</b><small>${esc(f.d)}</small></span>${ic('chevron')}</a>`;

  /* ---------- everything ---------- */
  function everything(cat) {
    const S = SG.everyday, el = root(); const known = F.cats.find(c => c[0] === cat);
    if (cat === 'everyday') { el.innerHTML = head('Everyday campus problems', 'Small stuff that can wreck your day. Tap yours and get the next step.') + `<div class="panel flist">${S.map(s => `<a class="frow" href="#sos/${esc(s.id)}"><span class="hmain"><b>${esc(s.t)}</b><small>${esc(s.now[0])}</small></span>${ic('chevron')}</a>`).join('')}</div>`; return; }
    el.innerHTML = head('Everything', '', `All ${F.list.length} parts of Slug Secrets. ${known ? '' : 'Type what you need, or open a topic.'}`) +
      `<label class="sr" for="evq">Filter everything</label><input id="evq" class="field evq" type="search" placeholder="Try “free”, “calculator” or “quiet”" autocomplete="off">
      ${known ? `<p class="crumb2"><a href="#all">← All topics</a></p>` : ''}<div id="evl"></div>`;
    // Every topic shows its three most useful things. Nothing is hidden: one tap opens the rest, and typing searches all of it.
    const draw = q => { const w = L.norm(q || '').split(' ').filter(Boolean); const m = f => w.every(x => L.norm([f.n, f.d, f.k].join(' ')).includes(x)); const all = w.length || known;
      const flat = w.length ? F.list.filter(m) : null;
      const secs = flat ? (flat.length ? `<div class="panel flist evflat">${flat.map(frow).join('')}</div>` : '') : F.cats.filter(c => !known || c[0] === cat).map(([k, t, i]) => { const fs = F.list.filter(f => f.c.includes(k)).sort((a, b) => (a.c[0] !== k) - (b.c[0] !== k)); if (!fs.length) return ''; const cut = all ? fs.length : fs.length > 4 ? 3 : 4; return `<section class="evsec${all ? '' : ' evcard'}" data-c="${k}" id="ev-${k}"><h2><span class="fi">${ic(i)}</span>${esc(t)}</h2><div class="${all ? 'panel flist' : 'evmini'}">${all ? fs.map(frow).join('') : fs.slice(0, cut).map(f => `<a href="#${esc(f.go)}" data-fid="${esc(f.id)}">${esc(f.n)}</a>`).join('') + (fs.length > cut ? `<details><summary>${fs.length - cut} more</summary>${fs.slice(cut).map(f => `<a href="#${esc(f.go)}" data-fid="${esc(f.id)}">${esc(f.n)}</a>`).join('')}</details>` : '')}</div></section>`; }).join('');
      $('evl').className = flat || known ? '' : 'evgrid';
      $('evl').innerHTML = secs || `<div class="empty2">${slug('slug es-slug', '', 'look')}<p><b>Nothing in this list matches “${esc(q)}”.</b> Ask Slug looks through much more: every guide, class, club, perk and menu.</p><button type="button" class="btn gold small" id="evs">Ask Slug about “${esc(q)}”</button></div>`;
      if ($('evs')) $('evs').onclick = () => go('search/' + encodeURIComponent(q)); };
    draw(''); $('evq').oninput = () => draw($('evq').value);
  }

  /* ---------- places people can start from ---------- */
  const B = {}; (GEO ? GEO.buildings : []).forEach(b => { B[b[0]] = { n: b[0], y: b[2], x: b[3] }; });
  const at = (n, c) => (c && GEO.places.find(p => p.c === c && p.n.replace(/ \/ /g, '/').startsWith(n) && p.y)) || B[n] || null;
  const spotPos = s => s._p === undefined ? (s._p = s.nopin ? null : at(s.b, s.at)) : s._p;
  const START = GEO ? [...GEO.places.filter(p => p.c === 'college').map(p => [p.n, p]), ['McHenry Library', B['McHenry Library']], ['Science & Engineering Library', B['Science and Engineering Library']], ['Quarry Plaza / Bay Tree', B['Bay Tree Bookstore']], ['Baskin Engineering', B['Jack Baskin Engineering Building']], ['Fitness Center (gym)', B['Athletics & Recreation Fitness Center']]].filter(x => x[1]) : [];
  let net = null; const loadNet = () => net ? Promise.resolve(net) : X.json('walk.json').then(j => (net = j));
  const walkMin = (a, b) => { if (!net || !a || !b) return null; const r = W.route(net, a, b); return r ? r.mins : null; };
  let from = store.get('from', ''); const fromPos = () => (START.find(s => s[0] === from) || [])[1] || null;
  const fromSel = id => `<label class="fl" for="${id}">Where are you?<select id="${id}" class="field"><option value="">Anywhere on campus</option>${START.map(([n]) => `<option${n === from ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label>`;
  const minTxt = m => m == null ? '' : `about ${Math.max(1, Math.round(m))} min walk`;

  /* ---------- study spots ---------- */
  function spots(tags) {
    const sel = new Set((tags || '').split(',').filter(t => SG.spotTags.some(x => x[0] === t)));
    root().innerHTML = head('Find my perfect study spot', 'Pick what matters. Every feature comes from the official page linked on the card.') + '' +
      `<div class="panel"><div class="chips wrapx" role="group" aria-label="What do you need?">${SG.spotTags.map(([k, t]) => `<button type="button" class="chip" data-st="${k}" aria-pressed="${sel.has(k)}">${esc(t)}</button>`).join('')}</div><div class="fgrid2">${fromSel('spFrom')}</div></div>
      <p class="mut small" id="spn" role="status"></p><div id="spl" class="cards2"></div>
      <details class="panel fold"><summary>What we can’t tell you</summary><p>UCSC doesn’t publish wall outlets, noise levels or live seat counts, so we don’t guess. “Quiet” means the official page calls the room quiet or a bookable study room. “Charging” means power banks to borrow or a solar charging station. For accessible doors and routes, use the <a href="#map/door">accessible entrances map</a>.</p></details>`;
    const draw = () => { const p = fromPos(); let l = SG.spots.filter(s => [...sel].every(t => s.tags.includes(t))).map(s => ({ s, m: walkMin(p, spotPos(s)) })); if (p) l.sort((a, b) => (a.m ?? 999) - (b.m ?? 999));
      $('spn').textContent = l.length ? `${l.length} place${l.length === 1 ? '' : 's'} fit${l.length === 1 ? 's' : ''}.` : '';
      $('spl').innerHTML = l.map(({ s, m }) => { const pos = spotPos(s); const PK = /McHenry/i.test(s.n) && !/studio|yoga|café|cafe/i.test(s.n) ? 's-mchenry' : /Science (&|and) Eng/i.test(s.n) ? 's-scieng' : /computer lab|baskin.*105/i.test(s.n) ? 's-lab' : ''; return card(`${PK ? window.SSPhoto.gallery(PK, 4) : ''}<h2>${esc(s.n)}</h2><p>${esc(s.d)}</p>${s.h ? `<p class="small"><b>Hours:</b> ${esc(s.h)}</p>` : s.lib ? `<p class="small"><b>Today:</b> ${esc(X.libHours(s.lib))}</p>` : ''}<div class="meta">${m != null ? `<span class="tag t-now">${ic('run')} ${minTxt(m)}</span>` : ''}${s.tags.filter(t => t !== 'drop' && t !== 'book').map(t => `<span class="tag">${esc((SG.spotTags.find(x => x[0] === t) || [])[1] || t)}</span>`).join('')}</div><div class="row wrapx"><a class="btn small gold" href="${esc(s.u)}" target="_blank" rel="noopener">${s.tags.includes('book') ? 'Book it' : 'See this space'} ${ic('ext')}</a>${pos ? `<a class="btn small ghost" href="https://www.google.com/maps/dir/?api=1&destination=${pos.y},${pos.x}&travelmode=walking" target="_blank" rel="noopener">Walk there</a>` : ''}</div>`); }).join('') || card(`<p><b>No single place has all of that on its official page.</b> Take one filter off, or start with a library. They cover the most.</p><button type="button" class="btn small gold" id="spclr">Clear filters</button>`);
      if ($('spclr')) $('spclr').onclick = () => { sel.clear(); root().querySelectorAll('[data-st]').forEach(b => b.setAttribute('aria-pressed', 'false')); draw(); }; };
    root().querySelectorAll('[data-st]').forEach(b => b.onclick = () => { const k = b.dataset.st; sel.has(k) ? sel.delete(k) : sel.add(k); b.setAttribute('aria-pressed', sel.has(k)); draw(); });
    $('spFrom').onchange = () => { from = $('spFrom').value; store.set('from', from); draw(); };
    draw(); loadNet().then(() => $('spl') && draw()).catch(() => {});
  }

  /* ---------- can I make it to class? ---------- */
  const ROOMS = GEO ? GEO.places.filter(p => p.c === 'class' && p.y).sort((a, b) => a.n.localeCompare(b.n, 'en', { numeric: true })) : [];
  const byRoom = v => ROOMS.find(p => p.n === v) || (v && X.finder ? (() => { const r = X.finder.find(v, 1, 3)[0]; const e = r && (r.e || r); return e && e.y ? e : null; })() : null);
  function profile(r) { const zs = r.prof.map(p => p[1]), lo = Math.min(...zs), hi = Math.max(...zs), H = Math.max(12, hi - lo), M = r.prof[r.prof.length - 1][0] || 1; const pt = r.prof.map(([d, z]) => `${(d / M * 300).toFixed(1)},${(54 - (z - lo) / H * 44).toFixed(1)}`).join(' '); return `<svg class="prof" viewBox="0 0 300 60" preserveAspectRatio="none" role="img" aria-label="Hill profile: climbs ${r.climb} meters, drops ${r.drop} meters"><polygon points="0,60 ${pt} 300,60"/><polyline points="${pt}"/></svg>`; }
  let wk = { a: '', b: '', gap: 20, flat: false };
  function walk(a, b, gap) {
    if (a) wk.a = a; if (b) wk.b = b; if (+gap) wk.gap = Math.min(180, Math.max(1, +gap));
    const inp = (id, lab, v) => `<label class="fl" for="${id}">${lab}<input id="${id}" class="field" list="rooms" value="${esc(v)}" placeholder="Like Thimann or Kresge 3201" autocomplete="off"></label>`;
    root().innerHTML = head('Can I make it to class?', 'Pick two rooms and how long you have. Hills and stairs are counted.') +
      `<datalist id="rooms">${ROOMS.map(p => `<option value="${esc(p.n)}">`).join('')}</datalist>
      <form class="panel" id="wkf"><div class="fgrid2">${inp('wa', 'Leaving from', wk.a)}${inp('wb', 'Going to', wk.b)}<label class="fl" for="wg">Minutes between classes<input id="wg" class="field" type="number" inputmode="numeric" min="1" max="180" value="${wk.gap}"></label></div>
      <label class="chk"><input type="checkbox" id="wf"${wk.flat ? ' checked' : ''}> Avoid mapped stairs</label><div class="row"><button class="btn gold" type="submit">Check my walk</button></div></form><div id="wko" aria-live="polite"></div>`;
    const run = () => {
      const A = byRoom(wk.a.trim()), Z = byRoom(wk.b.trim()), o = $('wko'); if (!o) return;
      if (!wk.a.trim() || !wk.b.trim()) { o.innerHTML = ''; return; }
      if (!A || !Z) { o.innerHTML = card(`<p><b>I couldn’t find “${esc(!A ? wk.a : wk.b)}”.</b> Try the building name, like “Humanities” or “Baskin”, or pick from the list.</p><a class="btn small ghost" href="#map">Look on the map</a>`, 'note2'); return; }
      o.innerHTML = '<p class="mut">Checking the paths…</p>';
      loadNet().then(() => { const r = W.route(net, A, Z, { noStairs: wk.flat }); if (!$('wko')) return;
        if (!r) { o.innerHTML = card(`<p><b>I don’t have a mapped path between those two.</b> Use Google Maps for this one.</p>${btns([['Walking directions', dir(A, Z)]])}`); return; }
        const v = W.verdict(r.mins, wk.gap), m = Math.round(r.mins); const lo = Math.max(1, Math.floor(r.mins * 0.85)), hi = Math.ceil(r.mins * 1.2); const same = r.m < 60;
        o.innerHTML = card(`<p class="lbl">${esc(A.n)} to ${esc(Z.n)}</p><h2 class="verd v-${v.k}">${same ? 'Same area. You’re fine' : esc(v.t)}</h2><p><b>About ${m} min</b> on foot (${lo}–${hi} depending on your pace), plus ${W.DOORS} min to get out one door and in the next. You have ${wk.gap}.</p>
          <div class="meta"><span class="tag">${(r.m / 1609).toFixed(1)} miles</span><span class="tag">Climb ${Math.round(r.climb * 3.28)} ft</span><span class="tag">Down ${Math.round(r.drop * 3.28)} ft</span><span class="tag">${r.stairs ? r.stairs + ' stretch' + (r.stairs > 1 ? 'es' : '') + ' of stairs' : 'No mapped stairs'}</span></div>${same ? '' : profile(r)}
          ${btns([['Turn-by-turn directions', dir(A, Z)], ...(Z.c === 'class' && Z.u ? [['Room details', Z.u]] : []), ['Accessible routes', 'map/door']])}`) +
          card(`<h2>${v.k === 'yes' ? 'Other ways to get there' : 'If the walk is too tight'}</h2><ul class="tight"><li><b>Campus shuttle.</b> Free, with live tracking in the Flexigo app. Waiting can cancel out the time you save, so check it before you pack up. ${src('https://transportation.ucsc.edu/buses-shuttles/campus-shuttles/', 'Routes')}</li><li><b>Can’t do hills or stairs?</b> The Disability Van Service gives rides between stops on campus once you’re registered. ${src('https://transportation.ucsc.edu/buses-shuttles/dvs/', 'Sign up')}</li>${v.k === 'yes' ? '' : '<li><b>Tell your professor.</b> “I have a class across campus right before yours, so I may be 3 minutes late. I’ll sit near the door.” Most say thank you for telling them.</li><li><b>Next quarter,</b> leave a gap or pick a closer section.</li>'}</ul>`) +
          `<p class="mut small">This is an estimate from mapped paths and public elevation data, not a live or official route. Some paths and stairs may be missing, and “no mapped stairs” doesn’t mean a route is wheelchair accessible. Use the official <a href="#map/door">accessible routes</a> for that. Paths © OpenStreetMap contributors, elevation USGS.</p>`;
      }).catch(() => { o.innerHTML = card(`<p><b>The path data didn’t load.</b> Check your connection, or use Google Maps.</p>${btns([['Walking directions', dir(A, Z)]])}`); });
    };
    $('wkf').onsubmit = e => { e.preventDefault(); wk = { a: $('wa').value, b: $('wb').value, gap: Math.min(180, Math.max(1, +$('wg').value || 20)), flat: $('wf').checked }; if (!wk.a.trim() || !wk.b.trim()) { toast('Pick both places first'); (wk.a.trim() ? $('wb') : $('wa')).focus(); return; } run(); };
    run();
  }
  const dir = (a, b) => `https://www.google.com/maps/dir/?api=1&origin=${a.y},${a.x}&destination=${b.y},${b.x}&travelmode=walking`;

  /* ---------- Slug Points ---------- */
  function mealplan() {
    const M = SG.meals, now = L.laNow().date; const nx = M.ends.find(e => e[1] >= now); let mp = { bal: '', end: nx ? nx[1] : '', goal: 0 };
    root().innerHTML = head('Slug Points calculator', 'Type your balance and see what you can spend each day.') + (now > SG.until ? card(`<p><b>These are 2026–27 prices.</b> A new school year has started, so check the current ones first.</p>${btns([['Current prices', M.entry]])}`, 'note2') : '') +
      `<div class="panel"><div class="fgrid2"><label class="fl" for="mb">Points left<input id="mb" class="field" type="number" inputmode="decimal" min="0" max="20000" placeholder="Like 640"></label><label class="fl" for="me2">Plan ends<input id="me2" class="field" type="date" min="${now}" value="${mp.end}"></label></div>${nx ? `<p class="mut small">We filled in the last day of ${esc(nx[0])}. Your plan may stop on a specific meal that day, so check with Dining.</p>` : ''}
      <label class="fl" for="mg">Meals you want per week: <b id="mgv">10</b><input id="mg" type="range" min="1" max="21" value="10"></label></div><div id="mo" aria-live="polite"></div>` +
      card(`<h2>Where’s my balance?</h2><p>Open <b>Atrium Campus Connect</b> and sign in with your CruzID. It replaced the GET app in August 2026, so old GET instructions won’t work.</p>${btns([['Open Atrium info', M.atrium], ['Plans and prices', M.src], ['Lost your card?', 'sos/lost-id-card']])}`) +
      card(`<h2>Good to know</h2><ul class="tight"><li>Points that come with your plan <b>reset at the end of each quarter</b>. Extra points you buy last until June 15, 2027.</li><li>Paying with Slug Points or Flexi Dollars saves 10% at cafés and markets.</li><li>You can’t switch plans in the middle of a quarter.</li><li>Sick? A friend can bring you a meal with the Buddy Meal program.</li></ul>${src('https://dining.ucsc.edu/plans-pricing/meal-plans/')}`);
    const draw = () => { const bal = +$('mb').value, end = $('me2').value, goal = +$('mg').value; $('mgv').textContent = goal; const o = $('mo');
      if (!$('mb').value) { o.innerHTML = card(`<p><b>Not sure what’s normal?</b> UCSC says Blue (1,452 points) covers about 9 meals a week, Gold (2,037) about 12 and Banana (2,772) about 17.</p>`); return; }
      const d = Math.round((Date.parse(end + 'T12:00:00Z') - Date.parse(now + 'T12:00:00Z')) / 864e5) + 1;
      if (!(bal >= 0) || !end || !(d > 0)) { o.innerHTML = card('<p><b>Check the date.</b> The end date needs to be today or later.</p>'); return; }
      const perDay = bal / d, perWk = bal / (d / 7), avg = (M.prices[1][1] + M.prices[2][1]) / 2, meals = bal / avg, need = goal * avg * (d / 7), short = need - bal;
      o.innerHTML = card(`<div class="wtiles"><div><b>${perDay.toFixed(0)}</b><span>points a day</span></div><div><b>${Math.round(Math.min(perWk, bal))}</b><span>points ${d < 7 ? 'left' : 'a week'}</span></div><div><b>${Math.floor(meals)}</b><span>dining hall meals</span></div></div><p>${d} day${d === 1 ? '' : 's'} left. ${short > 0 ? `<b>${goal} meals a week would run you about ${Math.round(short)} points short.</b> At this balance you can do about ${Math.max(0, Math.floor(meals / (d / 7)))} a week.` : `<b>You’re good for ${goal} meals a week</b>, with about ${Math.round(-short)} points left over.`}</p><p class="mut small">Based on 2026–27 entry prices in Slug Points: ${M.prices.map(([n, p]) => `${n.toLowerCase()} ${p.toFixed(2)}`).join(', ')}. Meals use the average of lunch and dinner. ${src(M.entry, 'Prices')}</p>`) +
        (short > 0 ? card(`<h2>Stretch it</h2><ul class="tight"><li>Get groceries free at a <a href="#map/pantry">campus pantry</a>. No proof needed.</li><li>Lunch costs less than dinner. Make lunch your big meal.</li><li>Eat free at Cowell Coffee Shop on weekdays when it’s open.</li><li><a href="#sos/apply-for-calfresh">See if you can get CalFresh</a>, and ask about <a href="#sos/hungry-midnight-dining-closed">emergency meal swipes</a>.</li></ul>`) : ''); };
    ['mb', 'me2', 'mg'].forEach(i => { $(i).oninput = draw; }); draw();
  }

  /* ---------- between classes ---------- */
  const GOALS = [['do', 'Be productive'], ['save', 'Save money'], ['job', 'Help my career'], ['ppl', 'Meet people'], ['fit', 'Move'], ['see', 'Explore campus'], ['rest', 'Relax'], ['learn', 'Learn something'], ['food', 'Find food'], ['hob', 'Work on a hobby']];
  // small things that need no opening hours: [goal, minutes, what, why, link]
  const TINY = [['do', 5, 'Write tomorrow’s one important thing', 'One, not ten.', 'day'], ['do', 5, 'Check what’s due this week', 'Look now so nothing surprises you.', 'money/dates'], ['do', 15, 'Send the email you’ve been avoiding', 'Copy one and change two words.', 'say'], ['do', 30, 'Book tutoring before you need it', 'It’s free, and spots go early.', 'r/lss'], ['save', 5, 'Check one free thing you’re already paying for', 'Your fees cover more than you’d think.', 'money/perks'], ['save', 15, 'Look for free textbooks and software', 'Check here before you buy.', 'explore/buy'], ['save', 30, 'Start one small scholarship', 'Smaller ones get fewer applicants.', 'money/finder'], ['job', 5, 'Save one job post you like', 'Circle the words it repeats.', 'gameplan'], ['job', 15, 'Fix one resume line', 'What you did, how much, what changed.', 'gameplan/any/resume'], ['job', 15, 'Message one Slug who has the job', 'Two sentences is enough.', 'ready/messages'], ['job', 30, 'Practice two interview answers out loud', 'It feels silly. It works.', 'r/careertools'], ['job', 60, 'Make your game plan', 'Pick a career and a starting point.', 'gameplan'], ['ppl', 5, 'Text someone “want to eat?”', 'They’re probably free too.', 'friends'], ['ppl', 15, 'DM one club and ask when they meet', 'Asking is normal.', 'explore/clubs'], ['ppl', 60, 'Go to one thing this week', 'Same people twice is how it starts.', 'week'], ['fit', 5, 'Take the stairs to a view and back', 'Fresh air counts.', 'hidden'], ['fit', 15, 'Walk a loop through the trees', 'Leave your headphones off for half.', 'map'], ['see', 15, 'Find one place you’ve never been', 'Pick the closest one.', 'hidden'], ['see', 30, 'Get a passport stamp', 'Any new spot works.', 'passport'], ['rest', 5, 'Breathe out longer than you breathe in', 'Ten times. Phone face down.', 'help'], ['rest', 15, 'Sit somewhere quiet outside', 'You’re allowed to do nothing.', 'hidden/quiet'], ['learn', 5, 'Learn one UCSC word', 'So the emails make sense.', 'sheet/words'], ['learn', 15, 'Read one thing nobody told you', 'About getting hired.', 'nobody'], ['learn', 30, 'Read one strange UCSC story', 'There are a lot.', 'history'], ['food', 5, 'Check what’s open right now', 'Before you walk anywhere.', 'food'], ['hob', 5, 'Save one idea for your thing', 'A line, a sketch or a voice memo.', 'explore/into'], ['hob', 30, 'Do week one of something new', 'No gear needed to start.', 'explore/into'], ['hob', 120, 'Borrow a camera or mic and make something', 'Free with your student ID.', 'r/dsc-cam']];
  const CATG = { Fitness: ['fit'], Create: ['hob', 'learn'], Explore: ['see', 'rest'], 'Food & money': ['food', 'see'], Study: ['do', 'rest'], 'Get around': ['see'] }, KG = { Eat: ['food'], 'Free food': ['food', 'save'], 'Study or rest': ['do', 'rest'], 'Off campus': ['see'], 'Quick win': ['do'] };
  let gp = { t: 60, g: '', cost: 0, night: L.laNow().min >= 17 * 60 };
  const APOS = {}; if (GEO) GEO.places.forEach(p => { if (p.r && p.y && !APOS[p.r]) APOS[p.r] = p; }); 
  Object.entries({ gym: 'Athletics & Recreation Fitness Center', gx: 'Athletics & Recreation Fitness Center', spaces: 'McHenry Library', arb: null }).forEach(([k, n]) => { if (n && !APOS[k] && B[n]) APOS[k] = B[n]; });
  function gap(mins) {
    if (+mins) gp.t = Math.min(300, Math.max(5, +mins));
    const T = [[5, '5 min'], [15, '15 min'], [30, '30 min'], [60, '1 hour'], [120, '2 hours'], [240, 'An afternoon']], near = T.reduce((a, b) => Math.abs(b[0] - gp.t) < Math.abs(a[0] - gp.t) ? b : a)[0];
    const chips = (k, o, v) => `<div class="chips wrapx" role="group">${o.map(([x, t]) => `<button type="button" class="chip" data-g="${k}" data-v="${x}" aria-pressed="${String(x) === String(v)}">${esc(t)}</button>`).join('')}</div>`;
    root().innerHTML = head('I have a few minutes', 'Between classes or bored? Tell me how long you have and what you’re in the mood for.') + `<div class="panel"><p class="lbl">Time</p>${chips('t', T, near)}<p class="lbl">I want to</p>${chips('g', [['', 'Anything'], ...GOALS], gp.g)}<details class="fold"><summary>Budget, time of day and where I am</summary><p class="lbl">Budget</p>${chips('cost', [[0, 'Free'], [1, 'Under $20']], gp.cost)}<p class="lbl">When</p>${chips('night', [['', 'Daytime'], ['1', 'Evening']], gp.night ? '1' : '')}<div class="fgrid2">${fromSel('gpFrom')}</div></details></div><div id="gpo"></div>
      <div class="row wrapx"><a class="btn ghost small" href="#week/ideas">${ic('dice')} Date or weekend ideas</a><a class="btn ghost small" href="#open">What’s open now</a><a class="btn ghost small" href="#week">Events this week</a></div>`;
    const draw = () => { const p = fromPos(), out = []; const add = (o, pos) => { const w = p && pos ? walkMin(p, pos) : null; const need = o.need + (w == null ? 0 : 2 * w); if (need <= gp.t) out.push({ ...o, w, need }); };
      add({ k: 'Eat', t: 'Get food', d: 'See what’s open and today’s menus.', need: 25, go: 'food' });
      add({ k: 'Free food', t: 'Grab free groceries or a snack', d: 'The Cantú outdoor pantry is listed as open 24/7. Others keep weekday hours.', need: 15, go: 'map/pantry' }, at('Merrill College Recreation Room'));
      if (gp.t >= 30) SG.spots.filter(s => s.tags.includes('drop') && !s.tags.includes('pc') && !(gp.night && s.tags.includes('out'))).map(s => ({ s, m: walkMin(p, spotPos(s)) })).sort((a, b) => (a.m ?? 50) - (b.m ?? 50)).slice(0, p ? 2 : 1).forEach(({ s }) => add({ k: 'Study or rest', t: s.n, d: s.d, need: 25, u: s.u }, spotPos(s)));
      D.activities.filter(a => byId[a.id] && a.where === 'campus' && a.cost <= gp.cost && (a.when === 'any' || a.when === (gp.night ? 'night' : 'day')) && a.id !== 'spaces').forEach(a => { const r = byId[a.id]; if (/paused/.test(r.t)) return; add({ k: 'Try', t: r.t, d: r.d, need: Math.min(a.mins, a.mins >= 60 ? Math.max(45, a.mins * 0.6) : a.mins), full: a.mins, r: a.id }, APOS[a.id]); });
      if (gp.t >= 150) D.activities.filter(a => byId[a.id] && a.where === 'town' && a.mins <= gp.t - 60 && a.cost <= gp.cost && (a.when === 'any' || a.when === (gp.night ? 'night' : 'day'))).slice(0, 2).forEach(a => add({ k: 'Off campus', t: byId[a.id].t, d: 'Metro is free with your ID. Leave an hour for the bus both ways.', need: a.mins + 60, r: a.id }));
      if (gp.t <= 45) add({ k: 'Quick win', t: 'Do one annoying thing', d: 'Email that professor, book tutoring or check your deadlines.', need: 10, go: 'say' });
      TINY.filter(x => x[1] <= gp.t && x[1] * 6 >= Math.min(gp.t, 60) && (!gp.g || x[0] === gp.g)).filter((x, i, l) => gp.g || l.findIndex(y => y[0] === x[0]) === i).forEach(x => out.push({ k: x[1] + ' min', t: x[2], d: x[3], need: x[1], go: x[4], tiny: x[0] }));
      if (gp.g) out.splice(0, 99, ...out.filter(o => o.tiny === gp.g || (KG[o.k] || []).includes(gp.g) || (o.r && (CATG[byId[o.r].c] || []).includes(gp.g))));
      out.sort((a, b) => (a.k === 'Try') - (b.k === 'Try') || (a.w ?? 15) - (b.w ?? 15));
      $('gpo').innerHTML = !out.length ? '<div class="empty2 slim"><p><b>Nothing I trust fits that.</b> Give it a little more time, or tap Anything.</p></div>' : `<div class="panel wlist">${out.slice(0, 7).map(o => `<${o.u ? `a href="${esc(o.u)}" target="_blank" rel="noopener"` : o.r ? `button type="button" data-show2="${esc(o.r)}"` : `a href="#${esc(o.go)}"`} class="wrow"><span class="wk k-try-this-week">${esc(o.k)}</span><span class="hmain"><b>${esc(o.t)}</b><small>${o.w != null ? minTxt(o.w) + ' each way. ' : ''}${esc(o.tiny ? o.d : o.r && window.SS_S.of(o.r) ? window.SS_S.of(o.r)[0] : window.SS_S.first(o.d)[0])}</small></span>${ic(o.u ? 'ext' : 'chevron')}</${o.r ? 'button' : 'a'}>`).join('')}</div><p class="mut small">Hours change on breaks and holidays. Check the page before you walk over.</p>`;
      root().querySelectorAll('[data-show2]').forEach(b => b.onclick = () => X.showResource(b.dataset.show2)); };
    root().querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const k = b.dataset.g; gp[k] = k === 'night' ? !!b.dataset.v : k === 'g' ? b.dataset.v : +b.dataset.v; root().querySelectorAll(`[data-g="${k}"]`).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    $('gpFrom').onchange = () => { from = $('gpFrom').value; store.set('from', from); draw(); };
    draw(); loadNet().then(() => $('gpo') && draw()).catch(() => {});
  }

  /* ---------- first time ---------- */
  const say = s => `<div class="panel say"><p class="lbl">You can say</p><p>“${esc(s)}”</p><button type="button" class="btn small ghost" data-copy="${esc(s)}">${ic('copy')} Copy</button></div>`;
  function first(id) {
    const g = SG.first.find(x => x.id === id);
    if (!g) { root().innerHTML = head('My first time', 'Everyone has a first time. Here’s what actually happens, so you can walk in ready.') + `<div class="cards2">${SG.first.map(x => `<a class="morecard" href="#first/${x.id}"><b>${esc(x.t)}</b><span>${esc(x.hi)}</span></a>`).join('')}</div>`; return; }
    const li = a => `<ul class="tight">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; const i = SG.first.indexOf(g), nx = SG.first[(i + 1) % SG.first.length];
    root().innerHTML = head(g.t, g.hi) + `<div class="cards2">${card('<h2>What to expect</h2>' + li(g.expect))}${card('<h2>What to bring</h2>' + li(g.bring))}</div>${say(g.say)}${card('<h2>What happens next</h2>' + li(g.after) + btns(g.links))}<p><a href="#first">All first-time guides</a> · Next: <a href="#first/${nx.id}">${esc(nx.t)}</a></p>`;
  }

  /* ---------- friends ---------- */
  function friends(w) {
    let sel = SG.friendWho.some(x => x[0] === w) ? w : '';
    root().innerHTML = head('Make friends without the awkward part', 'Pick one weekly thing and go twice. Seeing the same faces is how it starts.') +
      `<div class="chips wrapx" role="group" aria-label="What fits you?">${SG.friendWho.map(([k, t]) => `<button type="button" class="chip" data-fw="${k}" aria-pressed="${sel === k}">${esc(t)}</button>`).join('')}</div><div id="fro" class="cards2"></div>` +
      card(`<h2>Not sure what to say?</h2>${SG.friendScripts.map(([k, t]) => `<div class="scr"><div><small>${esc(k)}</small><p>“${esc(t)}”</p></div><button type="button" class="iconbtn sm" data-copy="${esc(t)}" aria-label="Copy: ${esc(k)}">${ic('copy')}</button></div>`).join('')}`) +
      card(`<h2>Keep going</h2>${btns([['Find clubs by interest', 'explore/people'], ['Going to a club alone', 'first/club-alone'], ['Lonely or homesick?', 'sos/lonely-or-homesick'], ['This week’s events', 'week']])}`);
    const draw = () => { $('fro').innerHTML = SG.friends.filter(f => !sel || f.w.includes(sel)).map(f => card(`<h2>${esc(f.t)}</h2><p>${esc(f.d)}</p><p class="tags"><span class="tag">${ic('calendar')} ${esc(f.c)}</span></p>${f.v ? `<p class="vnew">${ic('check')} <span>${esc(f.v)}.</span></p>` : ''}<div class="row">${f.to ? `<a class="btn small gold" href="#${esc(f.to)}">See details</a>` : f.club ? `<button type="button" class="btn small gold" data-club="${esc(f.club)}">See the club</button>` : `<a class="btn small gold" href="${esc(f.u)}" target="_blank" rel="noopener">${esc(window.SS_S.go(f.u))} ${ic('ext')}</a>`}</div>`)).join('') + `<p class="mut small">The green note means the group or UCSC says beginners are welcome. The rest may be just as friendly. Times change each quarter.</p>`;
      root().querySelectorAll('[data-club]').forEach(b => b.onclick = () => X.openClub(b.dataset.club)); };
    root().querySelectorAll('[data-fw]').forEach(b => b.onclick = () => { sel = sel === b.dataset.fw ? '' : b.dataset.fw; root().querySelectorAll('[data-fw]').forEach(x => x.setAttribute('aria-pressed', x.dataset.fw === sel)); draw(); }); draw();
  }

  /* ---------- life admin ---------- */
  function admin(id) {
    const now = L.laNow().date; const all = SG.admin.flatMap(a => a.d.map(([d, t]) => ({ d, t, a }))).filter(x => x.d >= now).sort((x, y) => x.d < y.d ? -1 : 1);
    const dl = (x, links) => `<div class="dli"><div class="dd"><small>${Dt(x.d).toLocaleDateString('en-US', { month: 'short' })}</small><b>${Dt(x.d).getDate()}</b></div><div><h3>${esc(x.t)}</h3><div class="meta"><span>${days(today(), Dt(x.d)) === 0 ? 'Today' : 'In ' + days(today(), Dt(x.d)) + ' days'}</span><a href="${esc(gcal(x.t, Dt(x.d), 'Check the official page first: ' + x.a.src))}" target="_blank" rel="noopener">Add to Google Calendar</a>${links ? `<a href="#admin/${x.a.id}">Steps</a>` : ''}</div></div></div>`;
    const one = SG.admin.find(a => a.id === id);
    const body = a => { const up = a.d.filter(([d]) => d >= now).map(([d, t]) => ({ d, t, a })); return `<p>${esc(a.hi)}</p><ol class="tight">${a.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>${up.length ? `<div class="dl">${up.map(x => dl(x)).join('')}</div>` : a.d.length ? '<p class="mut">This year’s dates have passed. Check the official page for new ones.</p>' : ''}${a.note ? `<p class="mut small">${esc(a.note)}</p>` : ''}${btns(a.links)}<p class="small">${src(a.src, 'Where the dates come from')} <span class="mut">Checked ${esc(fmt(Dt(SG.checked)))}</span></p>`; };
    if (one) { root().innerHTML = head(one.t, 'UCSC Life Admin') + card(body(one)) + `<p><a href="#admin">All of Life Admin</a></p>`; return; }
    root().innerHTML = head('UCSC Life Admin', 'The paperwork nobody explains. Dates are from the official 2026–27 calendars.') +
      card(`<h2>Coming up</h2><div class="dl">${all.slice(0, 5).map(x => dl(x, 1)).join('') || '<p class="mut">No dates left on file. Check the <a href="https://registrar.ucsc.edu/calendars-resources/academic-calendar/" target="_blank" rel="noopener">official calendar</a>.</p>'}</div>`) +
      `<div class="cards2">${SG.admin.map(a => { const nx = a.d.find(([d]) => d >= now); return `<a class="morecard" href="#admin/${a.id}"><b>${esc(a.t)}</b><span>${esc(a.hi)}</span>${nx ? `<span class="tag t-now">${esc(fmt(Dt(nx[0])))}: ${esc(nx[1])}</span>` : ''}</a>`; }).join('')}</div>`;
  }

  /* ---------- open now, this week ---------- */
  function open() { root().innerHTML = head('What’s open right now', 'From each place’s published hours. Holidays can be different, so tap through before you go.') + `<div class="panel hours"><div class="hlist">${X.hoursHTML()}</div></div>` + card(`<h2>Closed?</h2>${btns([['Food that’s open', 'food'], ['Free food any time', 'sos/hungry-midnight-dining-closed'], ['Labs open late', 'spots/late'], ['Safe Ride', 'r/saferide']])}`); }
  function week(sub) { const it = X.thisWeek(); root().innerHTML = head('Things to do this week', 'Real events and deadlines, plus a few things worth trying.') + `<div class="panel wlist">${it.map(X.rowHTML).join('') || '<p class="mut">Nothing loaded yet. Try the official calendar below.</p>'}</div>` + `<div class="row wrapx"><button type="button" class="btn gold small" id="wkIdeas">${ic('dice')} Date or weekend ideas</button><a class="btn ghost small" href="#gap">Between classes</a><a class="btn ghost small" href="https://events.ucsc.edu/" target="_blank" rel="noopener">Official events ${ic('ext')}</a></div>`; $('wkIdeas').onclick = () => X.openBored('weekend'); if (sub === 'ideas') X.openBored('weekend'); }

  const pages = { all: everything, spots, walk, mealplan, gap, first, friends, admin, open, week };
  function render(view, a, b, c) { const el = root(); (pages[view] || everything)(a, b, c);
    el.onclick = e => { const k = e.target.closest('[data-copy]'); if (k) { X.copy(k.dataset.copy); return; } const o = e.target.closest('[data-open]'); if (o) X.showResource(o.dataset.open); const t = e.target.closest('[data-to]'); if (t) go(t.dataset.to); }; }

  // extra search entries for the pages above
  const docs = () => [
    ...F.list.map(f => ({ type: 'feature', id: f.id, title: f.n, kw: f.k + ' ' + f.c.map(c => (F.cats.find(x => x[0] === c) || [])[1]).join(' '), text: f.d, boost: 1.5, go: f.go, urgent: f.id === 'help' })),
    ...SG.first.map(f => ({ type: 'first', id: f.id, title: 'First time: ' + f.t.toLowerCase(), kw: f.k + ' first time nervous what to expect', text: f.hi, boost: 1, go: 'first/' + f.id })),
    ...SG.spots.map(s => ({ type: 'spot', id: s.n, title: s.n, kw: 'study spot space lounge ' + s.tags.map(t => (SG.spotTags.find(x => x[0] === t) || [])[1]).join(' '), text: s.d, boost: 0, url: s.u })),
    ...SG.friends.map(f => ({ type: 'friends', id: f.t, title: f.t, kw: 'friends meet people social join', text: f.d, boost: 0, go: 'friends' })),
    ...SG.admin.map(a => ({ type: 'admin', id: a.id, title: a.t, kw: 'deadline paperwork ' + a.d.map(x => x[1]).join(' '), text: a.hi, boost: 1.5, go: 'admin/' + a.id })),
    ...(GEO ? GEO.places.filter(p => ['office', 'micro', 'print', 'make', 'lact', 'rec', 'hidden', 'health', 'study', 'pantry'].includes(p.c)).map(p => ({ type: 'place', id: p.n, title: p.n, kw: (p.k || '') + ' where is find', text: p.d || 'On the campus map', boost: -2, go: 'map/at/' + X.slugOf(p.n) })) : []),
    ...D.deadlines.map(e => ({ type: 'date', id: e.d + e.t, title: e.t, kw: 'deadline date when is due last day', text: fmt(Dt(e.d)) + '. ' + (e.x || ''), boost: 0, go: 'money/dates' })),
    ...(D.collections || []).map(c => ({ type: 'collection', id: c.id, title: c.t || c.name, kw: 'list collection', text: c.d || c.hi || 'Collection', boost: 0, go: 'c/' + c.id }))
  ];
  return { render, pages: Object.keys(pages), docs, frow, btns, rooms: ROOMS, byRoom };
};
