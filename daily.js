/* Slug Secrets v13 screens: My Day, Near me, What am I missing, Help a friend. app.js passes its helpers in as X. */
window.SSDaily = X => {
  const { D, G: GEO, L, W, C, ic, esc, slug, store, go, toast, copy, byId, PK, FUND, Dt, days, today, fmt, $ } = X;
  const root = () => $('v-more');
  const head = (t, p) => `<div class="pagehead"><h1>${esc(t)}</h1><p>${esc(p)}</p></div>`;
  const card = (h, x = '') => `<section class="panel ${x}">${h}</section>`;
  const mins = m => m >= 60 ? `${Math.floor(m / 60)} hr${m % 60 ? ' ' + m % 60 + ' min' : ''}` : m + ' min';
  const link = (t, u) => /^https:/.test(u) ? `<a class="btn small ghost" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ${ic('ext')}</a>` : `<a class="btn small ghost" href="#${esc(u)}">${esc(t)}</a>`;

  /* ---------- where you are ---------- */
  let net = null; const loadNet = () => net ? Promise.resolve(net) : X.json('walk.json').then(j => (net = j));
  const place = v => { v = String(v || '').trim(); if (!v || !GEO) return null; const b = GEO.buildings.find(x => x[0].toLowerCase() === v.toLowerCase()); if (b) return { n: b[0], y: b[2], x: b[3] }; const r = X.byRoom(v); return r && r.y ? { n: r.n, y: r.y, x: r.x } : null; };
  const walk = (a, b) => { if (!a || !b || !b.y) return null; const r = net && W.route(net, a, b); return r ? r.mins : W.metres(a.y, a.x, b.y, b.x) * 1.35 / 78; };

  /* ---------- near me ---------- */
  const KINDS = [['food', 'Food', 'bowl', ['food']], ['pantry', 'Free food', 'gift', ['pantry']], ['wc', 'Restroom', 'pin', ['wc']], ['water', 'Water', 'drop', ['water']], ['print', 'Printing', 'print', ['print']], ['study', 'Study', 'book', ['study', 'lounge']], ['micro', 'Microwave', 'bowl', ['micro']], ['bus', 'Bus stop', 'bus', ['bus']], ['parking', 'Parking', 'car', []], ['health', 'Health', 'buoy', ['health']], ['office', 'Student offices', 'people', ['office']], ['door', 'Accessible door', 'pin', ['door']], ['lact', 'Lactation room', 'pin', ['lact']], ['aed', 'AED or blue-light phone', 'phone', ['aed', 'phone']]];
  const MAPK = { food: 'food', pantry: 'pantry', wc: 'wc', water: 'water', print: 'print', study: 'study', micro: 'micro', bus: 'bus', health: 'health', office: 'office', door: 'door', lact: 'lact', aed: 'phone,aed' };
  let here = null, kind = null; // kept in memory only, never stored
  function near(k) {
    kind = KINDS.some(x => x[0] === k) ? k : null;
    const names = GEO ? GEO.buildings.map(b => b[0]).sort() : [];
    root().innerHTML = head('Near me', 'Pick a building or use your location. See what’s close and how long the walk is.') +
      `<form class="panel nearf" id="nrF"><label class="fl" for="nrB">Where are you?<input id="nrB" class="field" list="nrL" placeholder="Like McHenry or Kresge" value="${esc(here && !here.me ? here.n : '')}" autocomplete="off"></label><datalist id="nrL">${names.map(n => `<option value="${esc(n)}">`).join('')}</datalist><button class="btn gold" type="submit">Show what’s close</button><button type="button" class="btn ghost" id="nrMe">${ic('pin')} Use my location</button><p class="mut small" id="nrS" role="status">${here ? 'Showing places near ' + esc(here.n) + '.' : 'Your location is used once, on this device. It isn’t saved or sent anywhere.'}</p></form><div id="nrO"></div>`;
    const status = t => { $('nrS').textContent = t; };
    $('nrF').onsubmit = e => { e.preventDefault(); const v = $('nrB').value; const p = place(v); if (!v.trim()) return $('nrB').focus(); if (!p) { here = null; $('nrO').innerHTML = ''; return status(`I couldn’t find “${v.trim()}”. Try the building name, or pick from the list.`); } here = p; status('Showing places near ' + p.n + '.'); draw(); };
    $('nrMe').onclick = () => { if (!navigator.geolocation) return status('This browser can’t share a location. Pick a building instead.'); status('Finding you…');
      navigator.geolocation.getCurrentPosition(p => { if (!$('nrO')) return; const q = { n: 'you', me: 1, y: p.coords.latitude, x: p.coords.longitude }; if (W.metres(q.y, q.x, 36.9941, -122.0594) > 3500) return status('You look like you’re off campus, and this list only covers campus. Pick a building to look around.'); here = q; status('Showing places near you.' + (p.coords.accuracy > 120 ? ' Your phone’s location is rough right now, so check the map.' : '')); draw(); },
        er => status(er.code === 1 ? 'Location is off, and that’s fine. Pick a building instead.' : 'Couldn’t get your location. Pick a building instead.'), { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }); };
    const list = (key, n) => { const kd = KINDS.find(x => x[0] === key); if (key === 'parking') return GEO.lots.filter(l => l.y).map(l => ({ p: { n: 'Lot ' + l.id + ', ' + l.n, y: l.y, x: l.x, d: 'Check the rules for this time first' }, m: walk(here, l), to: 'parking' })).sort((a, b) => a.m - b.m).slice(0, n);
      const rough = GEO.places.filter(p => kd[3].includes(p.c) && p.y).map(p => ({ p, r: W.metres(here.y, here.x, p.y, p.x) })).sort((a, b) => a.r - b.r).slice(0, n + 4); return rough.map(({ p }) => ({ p, m: walk(here, p), to: p.to || 'map/at/' + X.slugOf(p.n) })).sort((a, b) => a.m - b.m).slice(0, n); };
    const row = ({ p, m, to }) => { const st = X.placeOpen(p); return `<a class="frow" href="#${esc(to)}"><span class="walkm"><b>${Math.max(1, Math.round(m))}</b>min</span><span class="hmain"><b>${esc(p.n.replace(/^AED: /, 'AED, ').replace(/^Emergency phone BlueLightPhone_\d+/, 'Blue-light phone'))}</b><small>${st && st.label ? esc(st.label) + '. ' : ''}${esc(p.d || '')}</small></span>${ic('chevron')}</a>`; };
    function draw() {
      const o = $('nrO'); if (!o) return;
      const chips = `<div class="chips wrapx nearc" role="group" aria-label="What do you need?"><button type="button" class="chip" data-nk="" aria-pressed="${!kind}">Closest of each</button>${KINDS.map(([k2, t]) => `<button type="button" class="chip" data-nk="${k2}" aria-pressed="${kind === k2}">${esc(t)}</button>`).join('')}</div>`;
      if (!here) { o.innerHTML = kind ? `<div class="empty2">${slug('slug es-slug', '', 'look')}<p><b>Tell me where you are first.</b> Then I’ll show the closest ${esc(KINDS.find(x => x[0] === kind)[1].toLowerCase())}.</p></div>` : ''; return; }
      const body = kind ? (() => { const l = list(kind, 8); return `<div class="panel flist one">${l.map(row).join('')}</div><div class="row">${kind === 'parking' ? link('Check parking rules', 'parking') : link('See them on the map', 'map/' + MAPK[kind])}</div>`; })() : `<div class="panel flist">${KINDS.filter(x => !['door', 'lact', 'aed'].includes(x[0])).map(x => { const l = list(x[0], 1)[0]; return l ? `<a class="frow" href="#near/${x[0]}" data-nk="${x[0]}"><span class="walkm"><b>${Math.max(1, Math.round(l.m))}</b>min</span><span class="hmain"><b>${esc(x[1])}</b><small>${esc(l.p.n)}</small></span>${ic('chevron')}</a>` : ''; }).join('')}</div>`;
      o.innerHTML = chips + body + `<p class="mut small">Walking times are estimates. Hours can change on holidays, so tap through before you go.</p>`;
      o.querySelectorAll('[data-nk]').forEach(b => b.onclick = e => { e.preventDefault(); kind = b.dataset.nk || null; draw(); });
    }
    draw(); loadNet().then(() => here && draw()).catch(() => {});
  }

  /* ---------- my day ---------- */
  const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const getS = () => { const s = store.get('sched', []); return Array.isArray(s) ? s : []; };
  const inQ = d => D.quarters.some(q => d >= q.start && d <= L.ymd(new Date(Dt(q.start).getTime() + 10 * 7 * 864e5 - 3 * 864e5)));
  const mm = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  function dayState() { // what is on today, in Santa Cruz time
    const n = L.laNow(), all = getS(), on = inQ(n.date) && !L.ucHoliday(n.date);
    const list = on ? all.filter(c => c.d.includes(n.dow)).sort((a, b) => mm(a.s) - mm(b.s)) : [];
    const cur = list.find(c => mm(c.s) <= n.min && mm(c.e) > n.min), next = list.find(c => mm(c.s) > n.min); return { n, all, on, list, cur, next };
  }
  const soon = (d = 14) => { const t = today(); return D.deadlines.map(e => ({ ...e, date: Dt(e.d) })).filter(e => e.date >= t && days(t, e.date) <= d); };
  const leave = (c, prev, st) => { const b = place(c.p), a = prev && place(prev.p); if (!a || !b) return ''; const m = Math.ceil(walk(a, b) + W.DOORS), at = mm(c.s) - m, gap = mm(c.s) - mm(prev.e); if (gap >= 0 && m > gap) return `<b class="tightw">Too tight.</b> The walk from ${esc(prev.p)} is about ${m} min and you have ${gap}. <a href="#walk/${encodeURIComponent(prev.p)}/${encodeURIComponent(c.p)}/${gap}">See your options</a>`; return `${m} min walk from ${esc(prev.p)}. Leave by ${L.fmtTime(`${String(Math.floor(at / 60)).padStart(2, '0')}:${String(at % 60).padStart(2, '0')}`)}`; };
  function homeCard() { // the one line on the home page
    const st = dayState(), dl = soon(7)[0];
    const [b, s] = !st.all.length ? ['Set up My Day', 'Add your classes once. See what’s next, when to leave and what’s due.'] :
      st.cur ? [`${st.cur.c} until ${L.fmtTime(st.cur.e)}`, st.next ? `Then ${st.next.c} at ${L.fmtTime(st.next.s)}` : 'Then you’re done with class today'] :
      st.next ? [`${st.next.c} at ${L.fmtTime(st.next.s)}`, `${st.next.p ? st.next.p + '. ' : ''}In ${mins(mm(st.next.s) - st.n.min)}`] :
      [st.list.length ? 'Done with class today' : 'No class today', dl ? `Coming up: ${dl.t}` : 'Nice. Go do something fun.'];
    return `<a class="dayline" href="#day"><span class="fi" data-c="classes">${ic('calendar')}</span><span class="hmain"><b>${esc(b)}</b><small>${esc(s)}</small></span><span class="dgo">My Day ${ic('chevron')}</span></a>`;
  }
  const wear = n => { const t = +n.temp, s = n.short || '', wet = /rain|shower|storm|drizzle/i.test(s); return wet ? '. Bring a rain jacket.' : t < 50 ? '. Wear a real jacket.' : t < 63 ? '. Bring a layer, it’s colder under the trees.' : t < 76 ? '. T-shirt now, hoodie for tonight.' : '. Bring water and sunscreen.'; };
  /* five for today: each row walks its own list, so nothing comes back until that whole list has had a turn */
  const POOL = { use: r => ['Study', 'Software', 'Save on fees', 'Get around'].includes(r.c) && r.id !== 'wnp' && r.$ !== 'cost', free: r => ['Food & money', 'Create', 'Health', 'Fitness'].includes(r.c) && ['free', 'fees'].includes(r.$) && !['caps', 'letstalk', 'health', 'nocost', 'oscce', 'drc', 'yogaheal'].includes(r.id), career: r => r.c === 'Career', fun: r => r.c === 'Explore' || (['Create', 'Fitness'].includes(r.c) && !['free', 'fees'].includes(r.$)) };
  const YL = { frosh: 'f', incoming: 'f', soph: 's', junior: 'j', senior: 'n', transfer: 't', grad: 'g' };
  function todayFive(ev) {
    const p = X.profile() || {}, m = X.marks(), n = L.laNow(), k = Math.floor(Date.parse(n.date) / 864e5), say = r => { const s = window.SS_S.of(r.id); return s ? s[0] : window.SS_S.first(r.d)[0]; };
    const turn = (f, step) => { const l = D.resources.filter(r => f(r) && m[r.id] !== 'knew' && !/paused/i.test(r.t)); return l.length ? l[(k * step) % l.length] : null; };
    const row = (lab, r) => r && { k: lab, t: r.t, s: say(r), u: '#r/' + r.id }, y = YL[p.year], ops = X.opps().filter(e => e.s.due && !e.o.few && (!y || e.o.y.includes(y))), out = [row('Useful', turn(POOL.use, 1)), row('Free', turn(POOL.free, 1))];
    const o = ops.length > 1 && k % 2 ? ops[1 + (k >> 1) % (ops.length - 1)] : null; // a real opening one day, a career service the next
    out.push(o ? { k: 'Career', t: o.o.t, s: `${o.o.$ || 'Open now'}. Due ${window.SS_O.nice(o.s.due)}.`, u: '#opps/' + o.o.k } : row('Career', turn(POOL.career, 1)));
    const e = (ev || []).find(x => x.url), sp = window.SS_D.places.filter(q => q.cat !== 'closed'); out.push(e ? { k: 'Fun', t: e.title, s: 'Today. ' + X.evTime(e), u: e.url } : k % 2 && sp.length ? { k: 'Fun', t: sp[(k >> 1) % sp.length].n, s: window.SS_S.first(sp[(k >> 1) % sp.length].d)[0], u: '#hidden/' + sp[(k >> 1) % sp.length].id } : row('Fun', turn(POOL.fun, 1)));
    const near = ops.filter(q => q.s.left <= 21), next = near[0] && near[0].s.left <= 2 ? near[0] : k % 2 ? null : near[(k >> 1) % (near.length || 1)], w = (D.wish || [])[k % ((D.wish || []).length || 1)]; out.push(next ? { k: 'Don’t miss', t: next.o.t, s: `Due ${window.SS_O.nice(next.s.due)}, ${window.SS_O.left(next.s.left)}.`, u: '#opps/' + next.o.k } : w ? { k: 'Don’t miss', t: w.t, s: 'Worth knowing early.', u: X.byId[w.to] ? '#r/' + w.to : '#explore/advice' } : null);
    return out.filter(Boolean);
  }
  function day(edit) {
    const st = dayState(), w = X.live('weather'), ev = X.events().filter(e => new Date(e.s).toDateString() === new Date().toDateString()).slice(0, 3), dl = soon(14).slice(0, 4), menu = X.menuToday(), sv = X.savedList().slice(0, 3), five = todayFive(ev);
    const h = Math.floor(st.n.min / 60), hi = h < 5 ? 'Still up?' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    const nq = D.quarters.find(q => q.start > st.n.date);
    const rows = st.list.map((c, i) => `<li class="${c === st.cur ? 'now' : mm(c.e) <= st.n.min ? 'past' : ''}"><time>${L.fmtTime(c.s)}</time><div><b>${esc(c.c)}</b>${c === st.cur ? '<span class="tag t-now">Now</span>' : c === st.next ? `<span class="tag t-now">In ${mins(mm(c.s) - st.n.min)}</span>` : ''}<small>${c.p ? esc(c.p) + ' · ' : ''}until ${L.fmtTime(c.e)}</small>${i && c.p && st.list[i - 1].p ? `<small>${leave(c, st.list[i - 1], st)}</small>` : ''}</div></li>`).join('');
    root().innerHTML = head('My Day', `${hi}. ${X.quarterLine()}.`) +
      (w ? `<a class="dayw" href="${esc(w.source || 'https://forecast.weather.gov/')}" target="_blank" rel="noopener">${ic('sun')} <b>${esc(w.now.temp)}°F</b> ${esc(w.now.short || '')}${wear(w.now)} <span class="stamp">${esc(X.ago(w.updated))}</span></a>` : '') +
      `<section class="five"><h2>Five for today</h2><div class="wlist">${five.map(x => `<a class="wrow" href="${esc(x.u)}"${/^https:/.test(x.u) ? ' target="_blank" rel="noopener"' : ''}><span class="wk5">${x.k}</span><span class="hmain"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span>${ic(/^https:/.test(x.u) ? 'ext' : 'chevron')}</a>`).join('')}</div></section><div class="daygrid"><section class="panel"><div class="sechead"><h2>Classes</h2>${st.all.length ? '<button type="button" class="linkbtn" id="dyE">Edit</button>' : ''}</div>${!st.all.length ? '<p class="mut">Add your classes once and this shows what’s next and when to leave. It stays on this device.</p><button type="button" class="btn gold small" id="dyE">Add my classes</button>' : rows ? `<ol class="dayl">${rows}</ol>` : `<p><b>No class today.</b> ${!st.on && nq ? `${esc(nq.n)} starts ${fmt(Dt(nq.start))}.` : 'Enjoy it.'}</p>`}</section>
      <section class="panel"><div class="sechead"><h2>Coming up</h2><a href="#money/dates">All dates</a></div>${dl.length ? `<div class="wlist">${dl.map(e => { const d = days(today(), e.date); return `<a class="wrow" href="${esc(e.u)}" target="_blank" rel="noopener"><span class="wk ${d <= 7 ? 'k-apply-soon' : 'k-try-this-week'}">${d === 0 ? 'Today' : d + ' day' + (d === 1 ? '' : 's')}</span><span class="hmain"><b>${esc(e.t)}</b></span>${ic('ext')}</a>`; }).join('')}</div>` : '<p class="mut">No deadlines we track in the next two weeks.</p>'}</section>
      <section class="panel"><div class="sechead"><h2>Food</h2><a href="#food">Hours and menus</a></div><p>${menu && menu.locations.length ? 'Today’s menus are posted. Search any dish.' : 'See what’s open and where to eat for less.'}</p><div class="row">${link('What’s open', 'open')}${link('Free food', 'map/pantry')}</div></section>
      ${!ev.length ? '' : `<section class="panel"><div class="sechead"><h2>Today on campus</h2><a href="#week">This week</a></div><div class="wlist">${ev.map(e => `<a class="wrow" href="${esc(e.url || 'https://events.ucsc.edu/')}" target="_blank" rel="noopener"><span class="hmain"><b>${esc(e.title)}</b><small>${esc(X.evTime(e))}${e.location ? ' · ' + esc(e.location) : ''}</small></span>${ic('ext')}</a>`).join('')}</div></section>`}
      ${sv.length ? `<section class="panel"><div class="sechead"><h2>You saved</h2><a href="#me">All saved</a></div><div class="wlist">${sv.map(r => `<button type="button" class="wrow" data-open="${esc(r.id)}"><span class="hmain"><b>${esc(r.t)}</b></span>${ic('chevron')}</button>`).join('')}</div></section>` : ''}
      ${X.disc.dayCards()}</div>
      <div class="row wrapx dayrow">${ev.length ? '' : link('This week', 'week')}${link('Near me', 'near')}${link('Can I make it to class?', 'walk')}${link('Between classes', 'gap')}</div>`;
    if ($('dyE')) $('dyE').onclick = () => editSched(); if (edit === 'edit') editSched();
  }
  function editSched() {
    const names = (X.rooms || []).map(r => r.n); let list = getS().map(c => ({ ...c }));
    const body = X.openSheet('<div id="scB"></div>', 'My classes'); const save = () => { store.set('sched', list); };
    const draw = () => { $('scB').innerHTML = `${list.length ? `<ul class="schl">${list.map((c, i) => `<li><span class="hmain"><b>${esc(c.c)}</b><small>${c.d.map(x => DOW[x]).join(', ')} · ${L.fmtTime(c.s)}–${L.fmtTime(c.e)}${c.p ? ' · ' + esc(c.p) : ''}</small></span><button type="button" class="iconbtn sm" data-del="${i}" aria-label="Remove ${esc(c.c)}">${ic('x')}</button></li>`).join('')}</ul>` : '<p class="mut">Add each class once. Labs and sections can be their own.</p>'}
      <form id="scF" class="schf"><label class="fl" for="scC">Class<input id="scC" class="field" maxlength="40" placeholder="Like CSE 30" required></label><fieldset><legend>Days</legend><div class="chips wrapx">${[1, 2, 3, 4, 5].map(d => `<button type="button" class="chip" data-d="${d}" aria-pressed="false">${DOW[d]}</button>`).join('')}</div></fieldset><div class="two"><label class="fl" for="scS">Starts<input id="scS" class="field" type="time" required></label><label class="fl" for="scE">Ends<input id="scE" class="field" type="time" required></label></div><label class="fl" for="scP">Room (optional, for walking times)<input id="scP" class="field" list="scR" maxlength="60" placeholder="Like Kresge 3201" autocomplete="off"></label><datalist id="scR">${names.map(n => `<option value="${esc(n)}">`).join('')}</datalist><p class="err" id="scX" role="alert"></p><div class="row"><button class="btn gold" type="submit">Add class</button><button type="button" class="btn ghost" id="scD">Done</button></div></form><p class="mut small">Saved only on this device.</p>`;
      body.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { list.splice(+b.dataset.del, 1); save(); draw(); });
      body.querySelectorAll('[data-d]').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
      $('scF').onsubmit = e => { e.preventDefault(); const d = [...body.querySelectorAll('[data-d][aria-pressed=true]')].map(b => +b.dataset.d), s = $('scS').value, en = $('scE').value, c = $('scC').value.trim(); const er = !c ? 'Add a class name.' : !d.length ? 'Pick at least one day.' : !s || !en ? 'Add a start and end time.' : mm(en) <= mm(s) ? 'The end time needs to be after the start.' : ''; $('scX').textContent = er; if (er) return; list.push({ c, d, s, e: en, p: $('scP').value.trim() }); save(); draw(); toast('Added'); $('scC').focus(); };
      $('scD').onclick = () => X.closeSheet(); };
    draw(); X.onClose(() => { if (/^#day/.test(location.hash)) { day(); $('dyE')?.focus(); } });
  }

  /* ---------- what am I missing? ---------- */
  const Q = [
    ['year', 'What year are you?', [['frosh', 'First year'], ['soph', 'Second year'], ['junior', 'Third year'], ['senior', 'Fourth year+'], ['transfer', 'Transfer'], ['grad', 'Grad student']]],
    ['major', 'What do you study?', [['cs', 'CS or engineering'], ['sci', 'Science or math'], ['soc', 'Social science'], ['hum', 'Humanities'], ['arts', 'Arts, film or music'], ['und', 'Not sure yet']]],
    ['college', 'Which college are you in?', [...D.colleges.map(c => [c.n, c.n]), ['', 'Not sure']]],
    ['living', 'Where do you live?', [['on', 'On campus'], ['off', 'Off campus'], ['commute', 'I commute']]],
    ['want', 'What do you want more of? Pick any.', [['save', 'Money in my pocket'], ['fund', 'Scholarships'], ['intern', 'Internships'], ['meet', 'Friends'], ['grades', 'Better grades'], ['research', 'Research'], ['create', 'Making things'], ['fun', 'Adventures']], 1],
    ['fit', 'Do any of these fit? Totally optional.', [['firstgen', 'First-gen'], ['tight', 'Money is tight'], ['parent', 'Student parent'], ['intl', 'International'], ['drc', 'Disability or injury'], ['newish', 'New here'], ['work', 'I work on campus'], ['alonef', 'Haven’t found my people'], ['athlete', 'Athlete'], ['biz', 'Starting something'], ['leaving', 'Graduating soon']], 1]
  ];
  const WANT = { save: r => ['Food & money', 'Save on fees', 'Software'].includes(r.c), fund: r => !!r.m || ['alumschol', 'foley', 'gilman', 'blum', 'niebanck'].includes(r.id), intern: r => ['cuip', 'careertools', 'resume', 'ucdc', 'closet', 'photo', 'jobs', 'stemdiv'].includes(r.id), meet: r => ['slugstart', 'trips', 'gx', 'tix', 'surf', 'wo', 'kzsc', 'events', 'rainbow'].includes(r.id), grades: r => ['lss', 'writing', 'reserves', 'wnp', 'pnp', 'repeat', 'spaces', 'letstalk'].includes(r.id), research: r => ['urdb', 'research', 'stemdiv', 'citris', 'stranding', 'blum'].includes(r.id), create: r => r.c === 'Create', fun: r => r.c === 'Explore' || r.c === 'Fitness' };
  const WHY = { save: 'You want to keep more money', fund: 'You asked about scholarships', intern: 'You want an internship', meet: 'You want to meet people', grades: 'You want better grades', research: 'You’re curious about research', create: 'You like making things', fun: 'You want more adventure' };
  let qa = null, qi = 0;
  function missing() {
    const p = X.profile() || {}; if (!qa) { qa = { year: p.year || null, major: p.major || null, college: p.college ?? null, living: p.living || null, want: new Set(), fit: new Set() }; qi = 0; }
    if (qi >= Q.length) return result();
    const [k, t, opts, multi] = Q[qi]; const on = v => multi ? qa[k].has(v) : qa[k] === v;
    root().innerHTML = head('What am I missing?', 'Six quick taps. I’ll show you what people like you usually find out too late.') +
      `<section class="panel quiz"><div class="qbar" role="img" aria-label="Question ${qi + 1} of ${Q.length}">${Q.map((_, i) => `<i class="${i <= qi ? 'on' : ''}"></i>`).join('')}</div><h2 id="qT" tabindex="-1">${esc(t)}</h2><div class="chips wrapx qopts" role="group" aria-labelledby="qT">${opts.map(([v, l]) => `<button type="button" class="chip" data-v="${esc(v)}" aria-pressed="${on(v)}">${esc(l)}</button>`).join('')}</div>
      <div class="row">${qi ? '<button type="button" class="btn ghost" id="qB">Back</button>' : ''}<button type="button" class="btn ${multi ? 'gold' : 'ghost'}" id="qN">${multi ? (qi === Q.length - 1 ? 'Show me' : 'Next') : 'Skip'}</button></div>${k === 'fit' ? '<p class="mut small">These answers aren’t saved. They only shape this list.</p>' : ''}</section>`;
    const move = d => { qi += d; missing(); const h = $('qT') || root().querySelector('h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } window.scrollTo?.(0, 0); };
    root().querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const v = b.dataset.v; if (multi) { qa[k].has(v) ? qa[k].delete(v) : qa[k].add(v); b.setAttribute('aria-pressed', qa[k].has(v)); } else { qa[k] = v; move(1); } });
    $('qN').onclick = () => move(1); if ($('qB')) $('qB').onclick = () => move(-1);
  }
  function pick() { // plain scoring, so every suggestion can say why it's there
    const a = qa, marks = X.marks(), tag = new Set(); if (a.year === 'frosh' || a.fit.has('newish')) tag.add('frosh'); if (a.year === 'transfer') tag.add('transfer'); if (['cs', 'sci'].includes(a.major)) tag.add('stem'); if (a.major === 'arts' || a.want.has('create')) tag.add('creator'); if (a.fit.has('tight')) tag.add('budget'); if (a.fit.has('firstgen')) tag.add('firstgen'); if (['off', 'commute'].includes(a.living)) tag.add('commuter');
    const TW = { frosh: 'Good when you’re new', transfer: 'Made for transfers', stem: 'Fits what you study', creator: 'You like making things', budget: 'Costs little or nothing', firstgen: 'Made with first-gen students in mind', commuter: 'Useful when you don’t live on campus' };
    const F = { senior: ['alum', 'resume', 'photo'], junior: ['cuip', 'careertools', 'resume'], intl: ['letstalk'], drc: ['drc'], parent: [] };
    return D.resources.filter(r => marks[r.id] !== 'knew' && !/paused/i.test(r.t)).map(r => { let s = 0, why = ''; a.want.forEach(w => { if (WANT[w](r)) { s += 4; why = why || WHY[w]; } }); r.w.forEach(w => { if (tag.has(w)) { s += 2; why = why || TW[w]; } });
      if ((F[a.year] || []).includes(r.id)) { s += 4; why = 'Worth it before you graduate'; } a.fit.forEach(f => { if ((F[f] || []).includes(r.id)) { s += 6; why = 'You said this might fit'; } }); if (a.fit.has('tight')) { if (r.$ === 'cost') s -= 4; if (r.$ === 'need') s += 2; } if (r.$ === 'competitive' && !a.want.has('fund') && !a.want.has('research')) s -= 2; if (r.id === 'gilman' && a.fit.has('intl')) s -= 9; if (['fafsa', 'calfresh'].includes(r.id) && a.fit.has('intl')) s -= 9; return { r, s, why }; }).filter(x => x.s > 1).sort((x, y) => y.s - x.s);
  }
  function result() {
    const all = pick(), used = new Set(); const take = (f, n) => all.filter(x => !used.has(x.r.id) && f(x.r)).slice(0, n).map(x => (used.add(x.r.id), x));
    // up to two for each thing they asked for, so one answer can't fill the whole list
    const cnt = {}, top = []; [...qa.want].forEach(w => { const x = all.find(y => !used.has(y.r.id) && WANT[w](y.r)); if (x && top.length < 5) { used.add(x.r.id); cnt[w] = 1; top.push({ ...x, why: WHY[w] }); } });
    all.forEach(x => { if (top.length >= 5 || used.has(x.r.id)) return; const w = [...qa.want].find(k => WANT[k](x.r)) || x.why; if ((cnt[w] || 0) >= (qa.want.size > 1 ? 2 : 5)) return; cnt[w] = (cnt[w] || 0) + 1; used.add(x.r.id); top.push(x); });
    const money = take(r => ['Food & money', 'Save on fees', 'Software'].includes(r.c) || r.m, 3), exp = take(r => ['Explore', 'Fitness', 'Create'].includes(r.c), 3), car = take(r => r.c === 'Career', 3);
    const fall = top.length ? top : ['jobs', 'metro', 'gym', 'spaces', 'laptop'].filter(i => byId[i]).map(i => ({ r: byId[i], why: 'Every student gets this' }));
    const row = ({ r, why }) => `<button type="button" class="wrow" data-open="${esc(r.id)}"><span class="hmain"><b>${esc(r.t)}</b><small>${esc(why || '')}</small></span>${ic('chevron')}</button>`;
    const sec = (t, l) => l.length ? `<section class="sec"><h2>${esc(t)}</h2><div class="panel wlist">${l.map(row).join('')}</div></section>` : '';
    const more = [['Find clubs by interest', 'explore/people'], ['Scholarships you can track', 'money/finder'], ...(qa.college ? [[qa.college + ' perks', 'explore/colleges']] : []), ...(qa.fit.has('parent') ? [['Student parent support', 'sos/student-parent-needs-support']] : []), ...(qa.fit.has('intl') ? [['Money and work for international students', 'sos/intl-money-and-work']] : []), ...(qa.want.has('research') ? [['Your first time applying for research', 'first/research']] : []), ...(qa.fit.has('work') ? [['Missing or wrong paycheck', 'sos/paycheck-missing']] : []), ...(qa.fit.has('alonef') ? [['Things you can join alone', 'friends']] : []), ...(qa.fit.has('athlete') ? [['Gym, pool and club sports', 'r/gym']] : []), ...(qa.fit.has('biz') ? [['Start a business', 'into/startup']] : []), ...(qa.fit.has('leaving') || qa.year === 'senior' ? [['Before you graduate', 'plan/grad'], ['Your email and files after graduation', 'sos/losing-ucsc-email']] : []), ...(qa.year === 'grad' ? [['Talk to someone at CAPS', 'r/caps'], ['Campus jobs', 'jobs']] : []), ['Find hidden places on campus', 'hidden'], ...(qa.want.has('create') ? [['Start something new from zero', 'explore/into']] : []), ['Perks from your email', 'money/perks']];
    root().innerHTML = head('Here’s what I’d put you on', 'Start with one. You don’t need to do all of this.') + `<section class="sec"><h2>Do these first</h2><div class="panel wlist pmo">${fall.map(row).join('')}</div></section>` + sec('Money and free stuff', money) + sec('Things to do', exp) + sec('For your future', car) + `<section class="sec"><h2>Keep looking</h2><div class="row wrapx">${more.map(([t, u]) => link(t, u)).join('')}</div></section>
      <div class="row"><button type="button" class="btn gold small" id="msS">${ic('star')} Save my top ${fall.length}</button><button type="button" class="btn ghost small" id="msP">Remember my year, major and college</button><button type="button" class="linkbtn" id="msR">Start over</button></div><p class="mut small">Check each official page to see if you qualify. We only match on what you tapped.</p>`;
    $('msS').onclick = () => { X.save(fall.map(x => x.r.id)); toast('Saved. They’re in My UCSC.'); };
    $('msP').onclick = () => { X.setProfile({ year: qa.year, major: qa.major, college: qa.college, living: qa.living }); toast('Remembered on this device'); };
    $('msR').onclick = () => { qa = null; missing(); };
  }

  /* ---------- help a friend ---------- */
  function friend(id) {
    const f = C.friend.find(x => x.id === id); const li = a => `<ul class="tight">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    if (!f) { root().innerHTML = head('Help a friend', 'You noticed. That already matters. Pick what’s going on.') + `<div class="panel flist">${C.friend.map(x => `<a class="frow" href="#friend/${x.id}"><span class="fi" data-c="${x.crisis ? 'sos' : 'people'}">${ic(x.i)}</span><span class="hmain"><b>${esc(x.t)}</b><small>${esc(x.hi)}</small></span>${ic('chevron')}</a>`).join('')}</div><p class="mut small">What you pick here isn’t saved, counted or added to your recent pages.</p>`; return; }
    const url = u => X.shareUrl(u), msg = `Hey, no pressure at all. I found these and thought of you:\n${f.share.filter(s => s[1] !== 'help').map(([t, u]) => `${t}: ${url(u)}`).join('\n')}`;
    root().innerHTML = `<p class="crumb"><a href="#friend">← Help a friend</a></p>` + head(f.t, f.hi) + (f.crisis ? `<div class="crisis mini"><b>In danger right now? Call 911.</b> <a class="btn small" href="tel:911">${ic('phone')} 911</a> <a class="btn small" href="tel:+18314592628">${ic('phone')} CAPS 24/7</a> <a class="btn small" href="tel:988">${ic('phone')} 988</a></div>` : '') +
      card(`<h2>What helps</h2>${li(f.dos)}`) + card(`<h2>What you can say</h2>${f.say.map(s => `<div class="scr"><p>“${esc(s)}”</p><button type="button" class="iconbtn sm" data-copy="${esc(s)}" aria-label="Copy: ${esc(s.slice(0, 40))}">${ic('copy')}</button></div>`).join('')}`) +
      `<div class="cards2">${f.look.length ? card(`<h2>Signs you might notice</h2>${li(f.look)}`) : ''}${card(`<h2>Try not to</h2>${li(f.dont)}`)}</div>` +
      card(`<h2>Send them this</h2><p class="mut">A short message with links that work without an account.</p><div class="row wrapx">${f.share.map(([t, u]) => link(t, u)).join('')}</div><div class="row"><button type="button" class="btn gold small" data-copy="${esc(msg)}">${ic('copy')} Copy the message</button></div>`) +
      card(`<h2>And you</h2><p>You’re a friend, not their counselor. It’s okay to hand this to someone trained, and it’s okay to be tired. CAPS will talk to you about helping someone else, too.</p><div class="row">${link('Talk to someone yourself', 'r/letstalk')}</div>`);
  }

  return { pages: { near, day, missing, friend }, homeCard, docs: () => C.friend.map(f => ({ type: 'friends', id: 'fr-' + f.id, title: 'Help a friend: ' + f.t.replace(/^I’m /, 'I’m ').toLowerCase(), kw: 'help support my friend roommate', text: f.hi, boost: 0, go: 'friend/' + f.id })) };
};
