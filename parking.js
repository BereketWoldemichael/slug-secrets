/* Slug Secrets parking rules. No DOM, no network. Works in the browser (window.SSPark) and in Node (require).
   Rules come from TAPS: each lot's posted enforcement hours and accepted permits (official parking map layer), the Mobile Pay zone sheet,
   and the "When Can I Park for Free?" section of the Parking Permits page. When those disagree or don't say, the answer is "unconfirmed", never "free". */
(function (root, factory) {
  const m = factory(typeof module === 'object' && module.exports ? require('./lib.js') : root.SSLib);
  if (typeof module === 'object' && module.exports) module.exports = m; else root.SSPark = m;
})(typeof self !== 'undefined' ? self : this, function (L) {
  'use strict';
  const DAY = 1440, FLAT = 990 /* 4:30pm */, N_AT = 930 /* 3:30pm */;
  // The UC holidays TAPS lists are only applied for years whose dates were checked on the Registrar's calendar. Other years: normal rules.
  const HOLIDAYS_OK = ['2026-07-01', '2031-08-31'];
  const RATES = { ucsc: { h: 2.75, d: 11, f: 5.5 }, visitor: { h: 5.5, d: 22, f: 11 }, fee: 0.25 };
  const holiday = iso => iso >= HOLIDAYS_OK[0] && iso <= HOLIDAYS_OK[1] ? L.ucHoliday(iso) : null;
  const weekend = iso => [0, 6].includes(L.dowOf(iso));
  const general = lot => lot.ps > 0 && lot.p.some(x => ['A', 'N', 'NC', 'C', 'R'].includes(x));
  const enforced = (lot, iso, m) => lot.h24 || ((lot.days === 'all' || !weekend(iso)) && m >= lot.o && m < lot.c);
  const flatNow = (lot, iso, m) => !!(lot.z && lot.z.flat && m >= 420 && m < 1230 && (weekend(iso) || m >= FLAT));
  const meterNow = (lot, iso, m) => !!(lot.z && lot.pm > 0 && lot.z.hrs && (lot.z.w === '24' || ((lot.z.w === 'all' || !weekend(iso)) && m >= Math.min(lot.z.o, lot.h24 ? DAY : lot.o) && m < lot.z.c)));

  function permitOK(lot, iso, m, permit) {
    const has = x => lot.p.includes(x);
    if (permit === 'A') return has('A') && lot.ps > 0;
    if (permit === 'C') return (has('C') || !!lot.cl) && lot.ps > 0;
    if (permit === 'R') return ['104', '127', '122'].includes(lot.id) || (['101', '146'].includes(lot.id) && !weekend(iso) && m >= 1020);
    if (permit === 'N') return has('N') && m >= N_AT;
    if (permit === 'NC') return has('NC') && m >= FLAT;
    if (permit === 'MC') return has('MC');
    if (permit === 'RMC') return ['104', '127', '118'].includes(lot.id);
    return false;
  }

  /* One moment in one lot. s: 'free' | 'mine' (your permit) | 'paid' | 'permit' | 'no' (not allowed) | 'unk' (not confirmed) */
  function at(lot, iso, m, opt) {
    opt = opt || {};
    if (lot.hold) return { s: 'unk', code: 'hold', why: lot.hold };
    if (lot.np && m >= lot.np[0] && m < lot.np[1]) return { s: 'no', code: 'np', why: 'No parking here from midnight to 6am' };
    if (lot.only) return { s: 'no', code: 'only', why: lot.only };
    const gen = general(lot), pays = lot.pm > 0 && !!lot.z;
    const mine = opt.permit && permitOK(lot, iso, m, opt.permit);
    const hol = holiday(iso), main = lot.id[0] === '1';
    if (!gen && !pays) return mine && enforced(lot, iso, m) ? { s: 'mine', code: 'permit' } : { s: 'permit', code: 'reserved', why: 'Only reserved, accessible, medical or motorcycle spaces here' };
    if (enforced(lot, iso, m)) {
      if (mine) return { s: 'mine', code: 'permit' };
      if (hol && main && !lot.h24) {
        if (lot.days === 'mf' && gen) return { s: 'free', code: 'holiday', why: `${hol}: TAPS says permits generally aren’t required, except in reserved spaces and when event attendants are present` };
        return { s: 'unk', code: 'holiday', why: `TAPS usually lifts permits on ${hol}, but this lot is enforced every day. Check its sign` };
      }
      if (flatNow(lot, iso, m)) return { s: 'paid', code: 'flat' };
      if (meterNow(lot, iso, m)) return { s: 'paid', code: 'meter' };
      return { s: 'permit', code: 'enforced', why: 'A UCSC permit is required at this time' };
    }
    if (gen) return { s: 'free', code: weekend(iso) && lot.days === 'mf' ? 'weekend' : 'after' };
    return { s: 'free', code: 'meteroff', why: 'Only the marked mobile-pay spaces are open to you here' };
  }

  // Walk a stay. start/end are {date:'YYYY-MM-DD', min}. Segment times are minutes since midnight of start.date.
  const absOf = (base, t) => Math.round((Date.parse(t.date + 'T12:00:00Z') - Date.parse(base + 'T12:00:00Z')) / 864e5) * DAY + t.min;
  const dateOf = (base, abs) => ({ date: L.addDay(base, Math.floor(abs / DAY)), min: ((abs % DAY) + DAY) % DAY });
  function segments(lot, start, end, opt) {
    const a0 = start.min, a1 = absOf(start.date, end), out = []; if (!(a1 > a0)) return out;
    const marks = [0, 360, 420, 465, 480, N_AT, FLAT, 1020, 1230]; [lot.o, lot.c, lot.z && lot.z.o, lot.z && lot.z.c].forEach(x => { if (x > 0 && x < DAY) marks.push(x); });
    const pts = new Set([a0]); for (let d = 0; d * DAY < a1; d++) for (const m of marks) { const x = d * DAY + m; if (x > a0 && x < a1) pts.add(x); }
    const P = [...pts].sort((x, y) => x - y);
    P.forEach((p, i) => { const t = dateOf(start.date, p), r = at(lot, t.date, t.min, opt), to = i + 1 < P.length ? P[i + 1] : a1, last = out[out.length - 1];
      if (last && last.s === r.s && last.code === r.code) last.to = to; else out.push({ from: p, to, ...r }); });
    return out;
  }
  // Mobile pay: does the stay fit the posted limit, and roughly what does it cost?
  function payFor(lot, start, segs, who) {
    const R = RATES[who === 'visitor' ? 'visitor' : 'ucsc'], days = {};
    segs.filter(s => s.s === 'paid').forEach(s => { let a = s.from; while (a < s.to) { const d = Math.floor(a / DAY), b = Math.min(s.to, (d + 1) * DAY); const k = days[d] || (days[d] = { m: 0, f: 0 }); if (s.code === 'flat') k.f += b - a; else k.m += b - a; a = b; } });
    let cost = 0, over = false, sessions = 0;
    for (const k of Object.values(days)) {
      if (k.m) { sessions++; const hrs = Math.ceil(k.m / 60); if (lot.z.daily) cost += Math.min(hrs * R.h, R.d); else if (k.m > lot.z.hrs * 60) over = true; else cost += hrs * R.h; }
      if (k.f) { sessions++; cost += R.f; }
    }
    return { cost: Math.round((cost + sessions * RATES.fee) * 100) / 100, over };
  }
  /* The whole stay. status: 'free' | 'mine' | 'paid' | 'no' | 'unk'. problem = first moment the stay stops being OK. */
  function check(lot, start, end, opt) {
    opt = opt || {}; const segs = segments(lot, start, end, opt); if (!segs.length) return { status: 'unk', segs, why: 'Pick a leaving time after you arrive' };
    const bad = segs.find(s => s.s === 'permit' || s.s === 'no'), unk = segs.find(s => s.s === 'unk'), paid = segs.find(s => s.s === 'paid');
    const res = { segs, when: a => dateOf(start.date, a) };
    if (bad) return { ...res, status: 'no', problem: bad, why: bad.why };
    if (unk) return { ...res, status: 'unk', problem: unk, why: unk.why };
    if (paid) { const p = payFor(lot, start, segs, opt.who); if (p.over) return { ...res, status: 'no', problem: { ...paid, code: 'limit' }, pay: p, why: `Mobile pay here has a ${hrsText(lot.z.hrs)} limit, which is shorter than this stay` }; return { ...res, status: 'paid', pay: p, problem: null, paidFrom: paid }; }
    return { ...res, status: segs.some(s => s.s === 'mine') ? 'mine' : 'free', problem: null };
  }
  const hrsText = h => h < 1 ? Math.round(h * 60) + '-minute' : h + '-hour';
  // When does it next stop being free (or covered by your permit)? Looks up to 9 days ahead.
  function nextChange(lot, start, opt) {
    const now = at(lot, start.date, start.min, opt); const good = s => s === 'free' || s === 'mine';
    const segs = segments(lot, start, { date: L.addDay(start.date, 9), min: start.min }, opt); if (!segs.length) return null;
    const s = good(now.s) ? segs.find(x => !good(x.s)) : segs.find(x => good(x.s));
    return s ? { good: !good(now.s), at: dateOf(start.date, s.from), abs: s.from, seg: s } : null;
  }
  /* Is the reviewed data still what TAPS publishes? feed = data/live/parking.json. Changed lots stop being recommended until a person re-checks them. */
  function health(reviewed, feed, todayIso) {
    const age = iso => Math.round((Date.parse(todayIso) - Date.parse(iso)) / 864e5); const base = { lots: new Set(), rules: [], zones: false, seen: null };
    if (!feed || !feed.lots) return { ...base, level: age(reviewed.date) > 45 ? 'off' : 'unseen' };
    const seen = String(feed.updated || '').slice(0, 10); base.seen = seen;
    for (const [id, h] of Object.entries(reviewed.lots)) if (feed.lots[id] !== h) base.lots.add(id);
    for (const [k, h] of Object.entries(reviewed.rules)) if (feed.rules && feed.rules[k] !== h) base.rules.push(k);
    base.zones = feed.zonesHash !== reviewed.zones;
    return { ...base, level: age(seen) > 45 ? 'off' : age(seen) > 14 ? 'stale' : base.lots.size || base.rules.length || base.zones ? 'changed' : 'ok' };
  }
  function applyHealth(lots, h) {
    return lots.map(l => h.level === 'off' ? { ...l, hold: 'Our copy of the TAPS rules is too old to trust. Use the official map' }
      : h.lots.has(l.id) ? { ...l, hold: 'TAPS changed this lot’s listing recently and it hasn’t been re-checked' }
      : h.rules.includes('free') && !l.only ? { ...l, hold: 'TAPS edited its free-parking rules and they haven’t been re-checked' }
      : h.zones && l.z ? { ...l, z: null, pm: 0, zc: true } : l);
  }
  const dist = (a, b) => { const r = Math.PI / 180, x = (b.x - a.x) * r * Math.cos((a.y + b.y) / 2 * r), y = (b.y - a.y) * r; return Math.sqrt(x * x + y * y) * 6371000; };
  const fmtT = m => L.fmtTime(String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'));
  const DN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmtWhen = t => `${DN[L.dowOf(t.date)]}, ${MN[+t.date.slice(5, 7) - 1]} ${+t.date.slice(8)} at ${t.min === 0 ? 'midnight' : fmtT(t.min)}`;
  // Ready-made time ranges, in Santa Cruz time
  function preset(k, now) {
    const next = d => { let x = now.date; while (L.dowOf(x) !== d) x = L.addDay(x, 1); return x; }; const T = (date, min) => ({ date, min });
    const plus = n => dateOf(now.date, now.min + n);
    if (k === 'sat' || k === 'sun') { const d = next(k === 'sat' ? 6 : 0); const live = d === now.date && now.min > 540 && now.min < 1140; return [live ? T(d, now.min) : T(d, 540), T(d, 1200)]; }
    if (k === 'weekend') { const w = L.dowOf(now.date); if (w === 0 && now.min < 1140) return [T(now.date, Math.max(540, now.min)), T(now.date, 1200)]; const d = next(6); return [T(d, d === now.date ? Math.max(540, Math.min(now.min, 1140)) : 540), T(L.addDay(d, 1), 1200)]; }
    if (k === 'evening') return now.min < 300 ? [T(now.date, now.min), T(now.date, 390)] : now.min < 1230 ? [T(now.date, Math.max(1020, now.min)), T(now.date, 1320)] : [T(now.date, now.min), plus(120)]; // tonight always means tonight, even late or after midnight
    if (k === 'overnight') return [T(now.date, Math.max(1260, now.min)), T(L.addDay(now.date, 1), 390)];
    return [T(now.date, now.min), plus(60)];
  }
  /* ---------- finding places by name, nickname or abbreviation ---------- */
  const slugOf = n => L.norm(n).replace(/&/g, 'and').replace(/ /g, '-');
  function finder(G, cats) {
    let I = null; const hide = ['door', 'phone', 'aed', 'water', 'wc', 'lact'];
    const index = () => { if (I) return I; I = G.buildings.map(b => ({ n: b[0], al: b[1], y: b[2], x: b[3], t: 'Building' })).concat(G.places.filter(p => p.y && !hide.includes(p.c)).map(p => ({ n: p.n, al: p.k || '', y: p.y, x: p.x, t: (cats && cats[p.c] && cats[p.c][0]) || 'Place', p })), G.lots.map(l => ({ n: 'Lot ' + l.id + ': ' + l.n, al: 'parking lot ' + l.id, y: l.y, x: l.x, t: 'Parking', lot: l.id }))); I.forEach(e => { e._n = L.norm(e.n); e._a = e.al.split(',').map(L.norm).filter(Boolean); }); return I; };
    const pref = e => e.p && e.p.c === 'college' ? 6 : e.p && e.p.c === 'class' ? 3 : e.t === 'Building' ? 2 : e.lot ? -8 : 0;
    function score(e, s, w) { if (e._n === s) return 100; if (e._a.includes(s)) return 94; if (e._n.startsWith(s)) return 80; if ((' ' + e._n).includes(' ' + s)) return 70; if (e._a.some(a => (' ' + a).includes(' ' + s))) return 60; if (w.length > 1 && w.every(x => (' ' + e._n + ' ' + e._a.join(' ')).includes(' ' + x))) return 50; if (s.length > 4 && e._n.split(' ').some(x => x.length > 4 && L.editDistance(x, s, 1) <= 1)) return 30; return 0; }
    const NICK = { baskin: 'baskin engineering', 'the library': 'mchenry library', 'science hill': 'science and engineering library', 'east field house': 'east field house', opers: 'east field house', 'the gym': 'east field house' };
    function find(q, max, min) { const s0 = L.norm(q), s = NICK[s0] || s0; if (!s) return []; const w = s.split(' '); return index().map(e => [score(e, s, w), e]).filter(x => x[0] >= (min || 1)).map(([v, e]) => [v + pref(e) - e.n.length / 200, e]).sort((a, b) => b[0] - a[0]).slice(0, max || 8).map(x => x[1]); }
    return { index, find, bySlug: g => index().find(e => slugOf(e.n) === g) || find(g.replace(/-/g, ' '), 1)[0] || null };
  }
  /* Turns questions like "free parking near Stevenson" or "closest microwave" into one answer. Returns {title, text, go} or null. */
  function placeIntent(q, F) {
    const s = ' ' + L.norm(q) + ' ', A = (title, text, go) => ({ title, text, go }); const has = re => re.test(s);
    const strip = x => x.replace(/^(the|a|my) /, '').replace(/ (at )?(ucsc|uc santa cruz|campus)$/, '').replace(/ (this|on|for|right|today|tonight|tomorrow|saturday|sunday|weekend|overnight|now|please)\b.*$/, '').trim();
    const nm = s.match(/ (?:near|by|close to|closest to|nearest to|next to|around|at) (?!me |here )(.+?) $/), near = nm && F.find(strip(nm[1]), 1, 50)[0];
    const parky = has(/^ lot \d{3}[ab]? $| parking | parked | (can|could|do|should|to|i|we|they|parents|family|guests?|visitors?|mom|dad) park | park (my|for|near|at|on|over|here|this|in|tonight|overnight|today|free|a) | move my car | parkmobile | amp park /) && !has(/ (state|national|city|theme|skate|dog|amusement) parks? | parks | ticket | citation | appeal | car ?park(ed)? in /);
    if (parky) {
      const lot = s.match(/ lot (\d{3}[ab]?) /); if (has(/ move my car | need to move /)) return A('Do I need to move my car?', 'Enter where you parked and when you’re leaving', 'parking/move' + (lot ? '/' + lot[1].toUpperCase() : ''));
      if (lot) return A('Parking lot ' + lot[1].toUpperCase(), 'Hours, permits, prices and directions', 'parking/lot/' + lot[1].toUpperCase());
      const time = has(/ overnight | all night | sleep /) ? 'overnight' : has(/ saturday /) ? 'sat' : has(/ sunday /) ? 'sun' : has(/ weekends? /) ? 'weekend' : has(/ tonight | evening | after 5 | at night | night /) ? 'evening' : '';
      const tt = { overnight: 'overnight', sat: 'on Saturday', sun: 'on Sunday', weekend: 'this weekend', evening: 'tonight' }[time] || '';
      if (has(/ parents? | family | visitors? | visiting | guests? | mom | dad | friends? /)) return A(`Visitor parking ${near && !near.lot ? 'near ' + near.n : tt}`.trim(), 'Lots that are free or take mobile pay, with visitor prices', 'parking/visitor' + (near && !near.lot ? '/near-' + slugOf(near.n) : time ? '/' + time : ''));
      if (near && !near.lot) return A('Parking near ' + near.n, 'Closest lots, colored by what’s allowed' + (tt ? ' ' + tt : ' right now'), 'parking/near/' + slugOf(near.n) + (time ? '/' + time : ''));
      if (has(/ how much | costs? | prices? | rates? | rules /)) return A('Parking rules and prices', 'When it’s free, what it costs and who can get a permit', 'parking/rules');
      if (has(/ accessible | disabled | disability | handicap(ped)? | ada | placard | wheelchair /)) return A('Accessible parking', 'Lots with accessible spaces and the current placard rule', 'parking/accessible');
      if (has(/ parkmobile | amp park | mobile pay | pay | meters? /)) return A('Parking you can pay for by phone', 'Mobile pay lots, limits and prices', 'parking/pay');
      return A(time ? `Where can I park ${tt}?` : has(/ free /) ? 'Where can I park for free?' : 'Where can I park?', 'Every UCSC lot, checked against TAPS’ posted hours', 'parking' + (time ? '/' + time : '/now'));
    }
    const close = has(/ (closest|nearest|near|nearby|where|wheres|find|around here) /), M = (re, cat, title, text) => has(re) ? A(title, text, 'map/' + cat + (near && !near.lot ? '/near/' + slugOf(near.n) : '')) : null;
    const m = M(/ microwaves? | heat up my (food|lunch) /, 'micro', 'Microwaves on campus', 'The student lounges UCSC lists with a microwave') || M(/ water (bottle|refill|fountains?|stations?|fill) | (re)?fill (up )?(my |a )?(water )?bottles? | hydration stations? | drinking (water|fountains?) /, 'water', 'Water refill stations', 'Bottle fillers and fountains from UCSC’s official map')
      || M(/ (rest|bath)rooms? | toilets? /, 'wc', 'Restrooms on the map', 'UCSC’s listed all-gender restrooms') || M(/ aeds? | defibrillators? /, 'aed', 'AED locations', 'Call 911 first') || M(/ blue light | emergency phones? /, 'phone', 'Emergency phones', 'Blue-light phones on campus. Call 911 from your own phone if you can') || M(/ lactation | pumping | nursing room /, 'lact', 'Lactation rooms', 'Rooms UCSC lists, with how to get in') || M(/ (accessible|wheelchair) (entrances?|routes?|doors?|paths?|map) /, 'door', 'Accessible entrances and routes', 'From UCSC’s Accessibility Map')
      || (close && (M(/ water /, 'water', 'Water refill stations', 'Bottle fillers and fountains from UCSC’s official map') || M(/ free food | pantry | pantries | groceries /, 'pantry', 'Closest free food', 'Pantries and free food on the map') || M(/ print(ers?|ing)? /, 'print', 'Printers on the map', 'Library and STARRS printers') || M(/ bus stops? | shuttle stops? | bus | shuttle /, 'bus', 'Bus and shuttle stops', 'Metro and campus shuttle stops') || M(/ (closest|nearest) .*(coffee|cafe|dining|food|eat) /, 'food', 'Closest food', 'Dining halls, cafés and markets') || M(/ (closest|nearest) .*(library|study) /, 'study', 'Closest place to study', 'Libraries and lounges') || M(/ (closest|nearest) .*(gym|court) /, 'rec', 'Gym and courts', 'On the campus map')));
    if (m) return m; if (has(/ (campus|ucsc) map | map of (campus|ucsc) /) || s === ' map ') return A('Campus map', 'Buildings, food, water, restrooms and more', 'map');
    const dir = s.match(/ (?:how (?:do i|to|can i) (?:get|walk|go) to|directions? (?:to|for)|where (?:is|are)|wheres|walk to|navigate to|take me to|way to|get to) (.+?) $/); const t = dir && !/^my /.test(dir[1]) && strip(dir[1]); const hit = t && t.length > 1 && F.find(t, 1, t.length < 5 ? 90 : 60)[0];
    if (hit) return hit.lot ? A(hit.n, 'Hours, permits and directions', 'parking/lot/' + hit.lot) : A('Get to ' + hit.n, 'See it on the map with walking directions', 'map/at/' + slugOf(hit.n));
    const bare = s.trim(), ex = F.index().find(e => !e.lot && (e._n === bare || (e.t === 'Building' && e.al.split(',').some(a => { a = a.trim(); return L.norm(a) === bare && (/\d/.test(a) || /^[A-Z&+]{2,5}$/.test(a)); }))));
    return ex && ex.p && ex.p.r ? null : ex ? A(ex.n, 'See it on the map with walking directions', 'map/at/' + slugOf(ex.n)) : null;
  }
  return { slugOf, finder, placeIntent, RATES, HOLIDAYS_OK, holiday, weekend, at, segments, check, nextChange, health, applyHealth, dist, fmtT, fmtWhen, hrsText, preset, dateOf, absOf, enforced };
});
