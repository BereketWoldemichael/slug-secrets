/* Slug Secrets: campus map and parking pages. Loaded only when someone opens #map or #parking.
   Points come from geo.js (UCSC's public map layers). Your location is used in this browser only: never saved, never sent to us. */
(function () {
  'use strict';
  const G = window.SS_GEO, P = window.SSPark, L2 = window.SSLib, CFG = window.SS_CONFIG || {};
  let A = null; // helpers from app.js: esc, ic, go, openSheet, toast, store, placeOpen, openMenu, showResource, slug
  const esc = s => A.esc(s), ic = n => A.ic(n), $ = id => window.document ? document.getElementById(id) : null;
  const CATS = {
    food: ['Food', '#c2410c', 'bowl'], pantry: ['Free food', '#15803d', 'food'], study: ['Study', '#1d4ed8', 'cap'], class: ['Classrooms', '#4338ca', 'pen'], water: ['Water refill', '#0369a1', 'drop'],
    wc: ['All-gender restrooms', '#7c3aed', 'door'], bus: ['Bus and shuttle', '#0f766e', 'bus'], print: ['Printers', '#475569', 'copy'], micro: ['Microwaves', '#9a3412', 'clock'], rec: ['Gym and rec', '#b45309', 'run'],
    college: ['Colleges', '#003c6c', 'house'], office: ['Student offices', '#334155', 'brief'], health: ['Health', '#be123c', 'buoy'], phone: ['Emergency phones', '#dc2626', 'phone'], aed: ['AEDs', '#991b1b', 'plus'],
    make: ['Studios and makerspaces', '#a21caf', 'music'], hidden: ['Hidden spots', '#166534', 'tree'], door: ['Accessible entrances', '#1e40af', 'door'], lact: ['Lactation rooms', '#9d174d', 'user'], spot: ['Good to know', '#0b5d4a', 'pin']
  };
  const ORDER = ['food', 'pantry', 'bus', ...Object.keys(CATS).filter(c => !['food', 'pantry', 'bus', 'spot'].includes(c))], GLYPH = { drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>', bus: '<rect x="5" y="4" width="14" height="14" rx="3"/><path d="M5 12h14M8 21v-3M16 21v-3"/>', door: '<path d="M6 21V4h12v17M3 21h18"/><circle cx="14.5" cy="12.5" r=".8"/>', plus: '<path d="M12 5v14M5 12h14"/>', car: '<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16"/><circle cx="8" cy="16.5" r="1.6"/><circle cx="16" cy="16.5" r="1.6"/>' };
  const icon = n => GLYPH[n] ? `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${GLYPH[n]}</svg>` : ic(n);
  const CENTER = [36.9965, -122.0597], CAMPUS = { y: 36.9965, x: -122.0597 };
  const slugOf = P.slugOf;
  const walkMin = m => Math.max(1, Math.round(m * 1.3 / 80)); // straight line + 30%, at an easy pace. Hills not counted.
  const distTxt = m => m < 5000 ? `about ${walkMin(m)} min walk` : `${(m / 1609.34).toFixed(1)} miles away`;
  const gdir = (p, mode) => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(p.y ? `${p.y},${p.x}` : p.q) + '&travelmode=' + (mode || 'walking');
  const adir = (p, f) => 'https://maps.apple.com/?daddr=' + encodeURIComponent(p.y ? `${p.y},${p.x}` : p.q) + '&dirflg=' + (f || 'w');
  const S = { cats: ['food', 'study', 'college'], q: '', open: false, routes: false, me: null, from: null, focus: null, dr: null, view: false };
  let here = null, feed;
  /* "Where can I make it happen": real pins from UCSC's data, picked by name for each dream. b = buildings, p = places, w = why go */
  const DR = {
    artist: ['make music', /Audio Production|practice rooms|KZSC|Digital Scholarship/, [['Music Center', 'Recitals, practice rooms and musicians'], ['Theater Arts M Media Theater', 'Shows and big-screen events'], ['Kresge College Town Hall', 'Concerts and dances happen here']], ['Quarry Amphitheater', 'hidden/quarry']],
    filmmaker: ['make films', /Digital Scholarship|Audio Production/, [['Digital Arts Research Center', 'Film and digital media classes, labs and shows'], ['Theater Arts M Media Theater', 'Screenings'], ['Theater Arts A Main Stage', 'Actors, crews and free shows']]],
    artistv: ['make art', /laser|Digital Scholarship/, [['Elena Baskin Building G', 'Art studios. Look around the whole Baskin arts area'], ['Digital Arts Research Center', 'Exhibits and new media'], ['Hahn Art Facility', 'Art studios']]],
    theater: ['get on stage', /practice rooms/, [['Theater Arts A Main Stage', 'Auditions are open to any major'], ['Theater Arts H 2nd Stage', 'Smaller shows'], ['Theater Barn', 'Student-run shows'], ['Theater Arts F Ticket Office', 'Free student tickets']]],
    swe: ['become an engineer', /laser|Career Center|Digital Scholarship/, [['Jack Baskin Engineering Building', 'Labs, advising and professors'], ['Engineering Building 2', 'CSE offices and office hours'], ['Jack Baskin Engineering Auditorium', 'Talks and company events']]],
    aiml: 'swe', gamedev: ['make games', /Video Game Lab|laser|Digital Scholarship/, [['Engineering Building 2', 'Game design faculty and labs'], ['Digital Arts Research Center', 'Art and games shows']]],
    engineer: ['build things', /laser|Career Center/, [['Jack Baskin Engineering Building', 'Labs and advising'], ['Physical Sciences Building', 'Physics and chemistry labs'], ['Engineering Building 2', 'Robotics and faculty offices']]],
    startup: ['start something', /laser|Digital Scholarship|Career Center/, [['Engineering Building 2', 'Technical people to build with']]],
    producer: 'artist', dj: 'artist', audio: 'artist', composer: 'artist', musicbiz: 'artist', dp: 'filmmaker', editor: 'filmmaker', animator: 'filmmaker', photographer: 'filmmaker', graphic: 'artistv', screen: 'theater', voice: ['use my voice', /Audio Production|KZSC|Digital Scholarship/, [['Theater Arts A Main Stage', 'Acting classes and auditions']]], dancer: 'theater', comedian: 'theater', cyber: 'swe', ux: 'swe', trades: 'engineer', astronaut: 'engineer', brand: 'startup', coach: 'bball', sportsbiz: 'bball', trainer: 'bball', nurse: 'doctor', healthpro: 'doctor', pubhealth: 'doctor', medres: 'scientist',
    ocean: ['work on the ocean', /Science & Engineering Library/, [['Earth & Marine Sciences', 'Ocean science offices, labs and advising'], ['Biomedical Sciences', 'Biology research']]], wild: 'ocean', farmer: 'ocean', screenwriter: 'writer', journalist: 'writer', host: 'voice', creator: 'filmmaker', museum: 'artistv', professor: 'writer', social: 'world', diplomat: 'world', acct: 'job', biz: 'job', marketer: 'job',
    bball: ['train and play', /Basketball|Field|Fitness|Tennis|Disc Golf/, []], healthy: 'bball', hoops: 'bball',
    doctor: ['get into health care', /Career Center|Health Center|Science & Engineering Library/, [['Thimann Laboratories', 'Biology and chemistry labs'], ['Sinsheimer Laboratories', 'Research labs that take undergrads'], ['Biomedical Sciences', 'Biomedical research']]],
    scientist: ['do research', /Science & Engineering Library/, [['Sinsheimer Laboratories', 'Molecular biology labs'], ['Physical Sciences Building', 'Chemistry and physics'], ['Earth & Marine Sciences', 'Oceans, climate and geology'], ['Biomedical Sciences', 'Biomedical research'], ['Thimann Laboratories', 'Teaching labs']]],
    writer: ['write and publish', /McHenry Library|KZSC|Special Collections/, [['Humanities Building 1', 'Literature faculty and readings']]],
    free: ['save and earn money', /pantry|Redwood Free|free food|Produce|Financial Aid|Career Center/, []],
    world: ['help people', /Women|Resource Center|CARE|Global/, [['Social Sciences 2', 'Community research and field study offices']]],
    lawyer: ['get into law', /McHenry Library|Career Center/, [['Social Sciences 1', 'Politics and legal studies talks']]],
    gpa: ['get better grades', /Learning Support|Library|Disability Resource|MAS|Testing/, []], friends: ['find my people', /Resource Center|Center \(|Lounge|Video Game|Queer|Coffee/, []],
    job: ['find work', /Career Center|ID Card/, []], intern: 'job', finance: 'job', leader: 'world', therapist: ['work with people', /CAPS|Career Center|CARE/, [['Social Sciences 2', 'Psychology faculty and labs']]]
  };
  const drOf = id => typeof DR[id] === 'string' ? DR[DR[id]] : DR[id];
  function dreamPlaces(ids) { const out = []; ids.forEach(id => { const d = drOf(id); if (!d) return; const add = p => { if (p && p.y && !out.some(o => o.n === p.n)) out.push(p); }; G.places.filter(p => !['wc', 'aed', 'phone', 'door', 'water', 'print', 'lact', 'micro', 'college', 'bus'].includes(p.c) && d[1].test(p.n)).forEach(add); d[2].forEach(([n, w]) => { const b = G.buildings.find(x => x[0] === n); if (b) add({ c: 'spot', n: b[0], d: w, y: b[2], x: b[3], s: 'maps' }); }); }); return out; }
  window.SS_MAPDR = { DR, dreamPlaces, has: id => !!drOf(id) };

  /* ---------- Leaflet, loaded on demand ---------- */
  let leafletP = null;
  function leaflet() {
    if (window.L && window.L.map) return Promise.resolve(window.L);
    return leafletP || (leafletP = new Promise((ok, no) => {
      const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'vendor/leaflet/leaflet.css'; document.head.appendChild(c);
      const s = document.createElement('script'); s.src = 'vendor/leaflet/leaflet.js'; s.onload = () => window.L && window.L.map ? ok(window.L) : no(new Error('map library')); s.onerror = () => { leafletP = null; no(new Error('map library')); }; document.head.appendChild(s);
    }));
  }
  async function makeMap(box, zoom) {
    const L = await leaflet(); if (!box.isConnected) throw new Error('left page');
    const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const m = L.map(box, { center: CENTER, zoom: zoom || 15, minZoom: 11, maxZoom: 19, zoomAnimation: !still, fadeAnimation: !still, preferCanvas: true, scrollWheelZoom: true });
    m.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
    const t = L.tileLayer(CFG.tileUrl || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: CFG.tileCredit || '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors · Places: UC Santa Cruz public map data' });
    let bad = 0, good = 0; t.on('tileload', () => { good++; const n = box.parentNode && box.parentNode.querySelector('.tilefail'); if (n) n.remove(); });
    t.on('tileerror', () => { if (++bad === 3 && !good && box.parentNode && !box.parentNode.querySelector('.tilefail')) { const n = document.createElement('p'); n.className = 'tilefail'; n.textContent = 'The background map didn’t load, but the pins and the list still work.'; box.parentNode.appendChild(n); } });
    t.addTo(m); setTimeout(() => m.invalidateSize(), 60); return m;
  }
  const pinIcon = (L, c, big) => L.divIcon({ className: 'mpin' + (big ? ' big' : ''), html: `<span style="--c:${CATS[c][1]}">${icon(CATS[c][2])}</span>`, iconSize: [32, 32], iconAnchor: [16, 16] });
  function showMe(L, m) { if (!here) return; if (m._me) m._me.remove(); m._me = L.circleMarker([here.y, here.x], { radius: 8, color: '#fff', weight: 3, fillColor: '#2563eb', fillOpacity: 1, interactive: false }).addTo(m); }
  function locate(done) {
    if (!navigator.geolocation) { A.toast('This browser can’t share a location. Pick a building instead.'); return done(false); }
    A.toast('Finding you…');
    navigator.geolocation.getCurrentPosition(p => { here = { y: p.coords.latitude, x: p.coords.longitude, n: 'you' }; done(true); }, () => { A.toast('Location is off or blocked. You can pick a building to measure from instead.'); done(false); }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
  }
  const F = P.finder(G, CATS), index = F.index, find = F.find;
  const origin = () => S.from || here;
  const sortNear = list => { const o = origin(); if (!o) return list; return list.map(p => ({ ...p, _d: p.y ? P.dist(o, p) : Infinity })).sort((a, b) => a._d - b._d); };

  /* ---------- place details ---------- */
  function placeSheet(p) {
    const src = G.src[p.s] || G.src.maps, o = origin(), st = A.placeOpen(p); const c = p.c ? CATS[p.c] : null;
    const lots = p.y ? `<button type="button" class="btn ghost small" data-pk="${p.y},${p.x},${esc(p.n)}">${icon('car')} Parking near here</button>` : '';
    const body = A.openSheet(`<p class="mut">${c ? esc(c[0]) : esc(p.t || 'Building')}${o && p.y ? ' · ' + distTxt(P.dist(o, p)) + (o === here ? ' from you' : ' from ' + esc(o.n)) + ' (rough estimate)' : ''}</p>
      ${(k => k ? A.photo(k) : '')(p.r && A.hasPhoto('r-' + p.r) ? 'r-' + p.r : p.c === 'college' ? 'c-' + ((/nine/i.test(p.n) && 'nine') || (/lewis/i.test(p.n) && 'lewis') || (/carson/i.test(p.n) && 'carson') || p.n.toLowerCase().split(' ')[0]) : /mchenry library$/i.test(p.n) ? 's-mchenry' : /^science & eng/i.test(p.n) ? 's-scieng' : '')}
      ${st ? `<p><span class="tag ${st.open ? 't-free' : 't-cost'}">${esc(st.label)}</span></p>` : ''}${p.closed ? '<p><span class="tag t-stale">Temporarily closed</span></p>' : ''}
      ${p.d ? `<p>${esc(p.d)}</p>` : ''}${p.al ? `<p class="small mut">Also called: ${esc(p.al)}</p>` : ''}
      <div class="row"><a class="btn small gold" href="${esc(gdir(p))}" target="_blank" rel="noopener">Walk there (Google) ${ic('ext')}</a><a class="btn ghost small" href="${esc(adir(p))}" target="_blank" rel="noopener">Apple Maps ${ic('ext')}</a></div>
      <div class="row">${p.m ? `<button type="button" class="btn ghost small" data-menu="${esc(p.m)}">Menu and hours</button>` : ''}${p.r ? `<button type="button" class="btn ghost small" data-res="${esc(p.r)}">How to use it</button>` : ''}${p.to ? `<button type="button" class="btn ghost small" data-sheetgo="${esc(p.to)}">Details and backups</button>` : ''}${p.u ? `<a class="btn ghost small" href="${esc(p.u)}" target="_blank" rel="noopener">${esc(window.SS_S.go(p.u))} ${ic('ext')}</a>` : ''}${lots}</div>
      <p class="small mut">Source: <a href="${esc(src[1])}" target="_blank" rel="noopener">${esc(src[0])}</a>, pulled ${esc(A.fmtDate(G.built))}. ${p.c === 'phone' || p.c === 'aed' ? 'In an emergency, call 911 first. ' : ''}Things move, so trust what you see there.</p>`, p.n);
    body.addEventListener('click', e => { const r = e.target.closest('[data-res]'), t = e.target.closest('[data-sheetgo]'), k = e.target.closest('[data-pk]'); if (r) A.showResource(r.dataset.res); if (t) { A.closeSheet(); A.go(t.dataset.sheetgo); } if (k) { const [y, x, ...n] = k.dataset.pk.split(','); Q.near = { y: +y, x: +x, n: n.join(',') }; A.closeSheet(); A.go('parking'); } });
  }

  /* ---------- map page ---------- */
  let clus = null, map = null, layer = null, access = null, accessLayer = null, drawn = [];
  function shown() {
    let list = S.dr ? dreamPlaces(S.dr) : G.places.filter(p => S.cats.includes(p.c)); let hidden = 0; if (S.view && map) { const b = map.getBounds(); list = list.filter(p => p.y && b.contains([p.y, p.x])); }
    if (S.open) { const n = list.length; list = list.filter(p => { const o = A.placeOpen(p); return o && o.open; }); hidden = n - list.length; }
    return { list: sortNear(list), hidden };
  }
  function renderMap(el, sub, sub2, sub3) {
    S.dr = null; S.view = false; const mine = A.store.get('dreams', []).filter(i => drOf(i)); if (sub === 'for') { S.dr = sub2 && sub2 !== 'me' ? [sub2] : mine; S.focus = null; if (!here) S.from = null; if (!S.dr.length || !S.dr.some(i => drOf(i))) S.dr = null; }
    if (sub === 'for') { /* set above */ } else if (sub === 'at' && sub2) { const e = F.bySlug(sub2); S.focus = e || null; if (e && !e.lot) S.from = here ? null : { y: e.y, x: e.x, n: e.n }; }
    else if (sub) { const c = sub.split(',').filter(x => CATS[x]); if (c.length) { S.cats = c; S.focus = null; if (!here) S.from = null; } if (sub2 === 'near' && sub3) { const e = F.bySlug(sub3); if (e) { S.from = { y: e.y, x: e.x, n: e.n }; S.focus = e; } } }
    el.innerHTML = `<div class="pagehead maphead"><h1>Campus map</h1><p class="mut">${S.dr ? `Places on campus to ${S.dr.map(i => esc(drOf(i)[0])).filter((x, i, l) => l.indexOf(x) === i).join(' and ')}.` : 'Find a building, water, food or a restroom. Tap a pin for walking directions.'}</p></div>
    <form class="paybox small mapsearch" id="mpForm" role="search" autocomplete="off"><label class="sr" for="mpq">Search the campus map</label><input class="field" id="mpq" type="search" placeholder="Building or room, like E2" autocomplete="off" aria-controls="mpHits"><button class="btn gold" type="submit">Find</button></form>
    <div id="mpHits" class="mphits" aria-live="polite"></div>
    ${S.dr ? '<p class="mlinks"><a href="#map">Back to the full map</a><a href="#dream">My plan</a></p>' : `<p class="mlinks mapmine">${mine.length ? '<a href="#map/for/me">Show me where I can make it happen</a>' : '<a href="#dream">Make this map mine</a>'}</p>`}
    <div${S.dr ? ' hidden' : ''} class="chips mapchips" role="group" aria-label="Show on the map">${ORDER.map(c => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${S.cats.includes(c)}"><i style="background:${CATS[c][1]}"></i>${esc(CATS[c][0])}</button>`).join('')}</div>
    <div class="mapwrap" id="mpWrap"><div class="mapbox" id="mpBox" role="application" aria-label="Interactive campus map. The same places are in the list below."></div><button type="button" class="btn small ghost mapfull" id="mpFull" aria-pressed="false">Full screen</button><button type="button" class="mapme" id="mpMe2" aria-label="Show where I am">${ic('pin')}</button></div>
    <div class="row maptools"><button type="button" class="btn small gold" id="mpMe">${ic('pin')} What’s closest to me</button><button type="button" class="btn ghost small" id="mpOpen" aria-pressed="${S.open}">Open now</button><button type="button" class="btn ghost small" id="mpView" aria-pressed="false">Only what’s on screen</button><button type="button" class="btn ghost small" id="mpAcc" aria-pressed="${S.routes}">Accessible routes</button><a class="btn ghost small" href="#parking">${icon('car')} Parking</a></div>
    <p class="small mut" id="mpNote"></p>
    <section class="sec"><div class="sechead"><h2 id="mpListH">List</h2></div><div class="panel wlist" id="mpList"></div></section>
    <details class="panel mapabout"><summary>What this map does and doesn’t know</summary><p>Every pin comes from UCSC’s own public map data or an official list, pulled ${esc(A.fmtDate(G.built))}. Nothing was placed by guess.</p><ul><li><b>Microwaves:</b> UCSC publishes only two student lounges with one, and one is closed for now. Know another? <button type="button" class="linkbtn" id="mpTip">Tell us</button>.</li><li><b>Restrooms:</b> these are UCSC’s listed all-gender restrooms. There’s no public list of every restroom, but most academic buildings have them.</li><li><b>Printers:</b> the libraries and STARRS. ITS computer labs print too, but their list needs a UCSC login.</li><li><b>Walk times</b> are rough and don’t count hills.</li><li><b>Your location</b> stays in this browser. The background map comes from OpenStreetMap, which sees which map area you load, like any website you visit.</li></ul></details>`;
    const draw = () => {
      const { list, hidden } = shown(); const o = origin(); const names = S.dr ? ['Go here'] : S.cats.map(c => CATS[c][0]);
      $('mpListH').textContent = names.length > 3 ? list.length + ' places' : names.join(', ') || 'List';
      const max = o ? 40 : 60;
      $('mpList').innerHTML = (S.focus ? rowOf({ ...S.focus, d: S.focus.al ? 'Also called: ' + S.focus.al : '' }, 'f') : '') + (list.length ? list.slice(0, max).map((p, i) => rowOf(p, i)).join('') : S.focus ? '' : `<p class="mut">${S.open ? 'Nothing here is confirmed open right now. Turn off “Open now” to see everything.' : 'Pick something above to see it on the map.'}</p>`) + (list.length > max ? `<p class="mut small">Showing ${max} of ${list.length}. ${o ? '' : 'Tap “What’s closest to me” to sort by distance.'}</p>` : '');
      $('mpNote').textContent = [S.open ? `Open now only counts places with confirmed hours. ${hidden} hidden.` : '', o ? `Sorted by distance from ${o === here ? 'you' : o.n}.` : ''].filter(Boolean).join(' ');
      drawn = list; paint();
    };
    const rowOf = (p, i) => { const c = CATS[p.c]; const st = p.c ? A.placeOpen(p) : null; return `<button type="button" class="wrow" data-pl="${i}"><span class="mdot" style="--c:${c ? c[1] : 'var(--navy)'}">${icon(c ? c[2] : p.lot ? 'car' : 'house')}</span><span class="hmain"><b>${esc(p.n)}</b><small>${[p._d < Infinity && p._d != null ? distTxt(p._d) : '', st ? st.label : '', p.closed ? 'Temporarily closed' : '', p.d].filter(Boolean).map(esc).join(' · ')}</small></span>${ic('chevron')}</button>`; };
    const openRow = i => { const p = i === 'f' ? S.focus : drawn[+i]; if (!p) return; if (p.lot) return A.go('parking/lot/' + p.lot); if (map && p.y) map.setView([p.y, p.x], Math.max(map.getZoom(), 17)); placeSheet(p.p || p); };
    const paint = async () => {
      const L = window.L; if (!map || !L) return; if (layer) layer.remove(); layer = L.layerGroup().addTo(map);
      if (!clus || clus.map !== map) { const c = window.SSCluster(L, map, { gap: 34, pick: l => { const i = drawn.indexOf(l[0].p); $('mpList').querySelector(`[data-pl="${i}"]`)?.focus(); }, after: z => { const box = map.getContainer(); box.classList.toggle('named', z >= 17); } }); clus = { map, set: c.set }; }
      clus.set(drawn.map((p, i) => { if (!p.y) return null; const m = L.marker([p.y, p.x], { icon: pinIcon(L, p.c), title: p.n, alt: p.n + ', ' + CATS[p.c][0], keyboard: true }); m.on('click', () => openRow(i)); m.bindTooltip(p.n, { permanent: true, direction: 'bottom', offset: [0, 12], className: 'pname' }); return { m, y: p.y, x: p.x, n: p.n, p }; }).filter(Boolean));
      if (S.focus) { const f = L.marker([S.focus.y, S.focus.x], { icon: L.divIcon({ className: 'mpin focus', html: `<span>${ic('pin')}</span>`, iconSize: [44, 44], iconAnchor: [22, 40] }), title: S.focus.n, alt: S.focus.n, zIndexOffset: 1000 }); f.on('click', () => openRow('f')); f.bindTooltip(S.focus.n, { permanent: true, direction: 'top', offset: [0, -38] }); layer.addLayer(f); }
      showMe(L, map);
      if (accessLayer) { accessLayer.remove(); accessLayer = null; }
      if (S.routes) { try { access = access || await (await fetch('access.json')).json(); accessLayer = L.polyline(access.routes, { color: '#1d4ed8', weight: 4, opacity: .75, interactive: false }).addTo(map); } catch (e) { A.toast('Accessible routes didn’t load. Use UCSC’s Accessibility Map.'); } }
    };
    const frame = () => { if (!map) return; if (!sub && !S.focus && !here && !S.from) return map.fitBounds([[36.9775, -122.0665], [37.0025, -122.0505]], { padding: [8, 8] }); const o = here || S.from, near = drawn.filter(p => p.y).slice(0, o ? 6 : 200).map(p => [p.y, p.x]); if (S.focus) return map.setView([S.focus.y, S.focus.x], 17); if (o) near.push([o.y, o.x]); if (near.length > 1) map.fitBounds(near, { padding: [36, 36], maxZoom: 17 }); };
    const hits = q => { const r = find(q, 7); $('mpHits').innerHTML = q.trim().length < 2 ? '' : r.length ? `<div class="panel wlist">${r.map((e, i) => `<button type="button" class="wrow" data-hit="${i}"><span class="hmain"><b>${esc(e.n)}</b><small>${esc(e.t)}${e.al && !e.p ? ' · ' + esc(e.al.slice(0, 70)) : e.p && e.p.d ? ' · ' + esc(e.p.d) : ''}</small></span>${ic('chevron')}</button>`).join('')}</div>` : `<p class="mut small">No building matches “${esc(q)}”. <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q + ' UC Santa Cruz')}" target="_blank" rel="noopener">Try Google Maps</a>, or <a href="https://maps.ucsc.edu/" target="_blank" rel="noopener">UCSC’s map</a>.</p>`; return r; };
    let last = [];
    const pick = e => { if (!e) return; if (e.lot) return A.go('parking/lot/' + e.lot); $('mpq').value = ''; $('mpHits').innerHTML = ''; S.focus = e; if (!here) S.from = { y: e.y, x: e.x, n: e.n }; draw(); frame(); placeSheet(e.p || e); };
    $('mpq').addEventListener('input', () => { last = hits($('mpq').value); });
    $('mpForm').onsubmit = e => { e.preventDefault(); last = hits($('mpq').value); if (last.length) pick(last[0]); };
    $('mpHits').onclick = e => { const b = e.target.closest('[data-hit]'); if (b) pick(last[+b.dataset.hit]); };
    el.querySelector('.mapchips').onclick = e => { const b = e.target.closest('[data-cat]'); if (!b) return; const c = b.dataset.cat; S.cats = S.cats.includes(c) ? S.cats.filter(x => x !== c) : [...S.cats, c]; b.setAttribute('aria-pressed', S.cats.includes(c)); draw(); };
    $('mpMe2').onclick = () => $('mpMe').click(); $('mpView').onclick = e => { S.view = !S.view; e.currentTarget.setAttribute('aria-pressed', S.view); draw(); };
    $('mpOpen').onclick = e => { S.open = !S.open; e.currentTarget.setAttribute('aria-pressed', S.open); draw(); };
    $('mpAcc').onclick = e => { S.routes = !S.routes; e.currentTarget.setAttribute('aria-pressed', S.routes); if (S.routes && !S.cats.includes('door')) { S.cats = [...S.cats, 'door']; el.querySelector('[data-cat=door]').setAttribute('aria-pressed', 'true'); } draw(); if (S.routes) A.toast('Blue lines are routes UCSC marks as accessible'); };
    $('mpMe').onclick = () => locate(ok => { if (!ok || !$('mpList')) return; S.from = null; S.focus = null; if (P.dist(here, CAMPUS) > 6000) A.toast('You look off campus. Distances are from where you are.'); draw(); frame(); });
    $('mpList').onclick = e => { const b = e.target.closest('[data-pl]'); if (b) openRow(b.dataset.pl); };
    $('mpTip').onclick = () => { if (CFG.repoUrl) window.open(CFG.repoUrl + '/issues/new?template=report-outdated.yml', '_blank', 'noopener'); };
    fullscreen($('mpWrap'), $('mpFull'), () => map);
    drawn = []; map = null; layer = null; accessLayer = null; draw();
    makeMap($('mpBox')).then(m => { map = m; frame(); paint(); m.on('moveend', () => { if (S.view && $('mpList')) { const { list } = shown(); if (list.length !== drawn.length || list.some((p, i) => p.n !== (drawn[i] || {}).n)) { drawn = list; draw(); } } }); }).catch(() => { if ($('mpBox')) $('mpBox').innerHTML = '<p class="mapfail">The interactive map couldn’t load. The list below has the same places, with directions.</p>'; });
    const cur = el.querySelector('.mapchips [aria-pressed=true]'); if (cur && sub && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  function fullscreen(wrap, btn, getMap) {
    const set = on => { wrap.classList.toggle('full', on); document.body.classList.toggle('mapopen', on); btn.setAttribute('aria-pressed', on); btn.textContent = on ? 'Close map' : 'Full screen'; const m = getMap(); if (m) setTimeout(() => m.invalidateSize(), 50); };
    btn.onclick = () => set(!wrap.classList.contains('full'));
    wrap.addEventListener('keydown', e => { if (e.key === 'Escape' && wrap.classList.contains('full')) { set(false); btn.focus(); } });
  }
  addEventListener('hashchange', () => document.body.classList.remove('mapopen'));

  /* ---------- parking ---------- */
  const TAPS = { map: 'https://transportation.ucsc.edu/parking/campus-parking-map/', rules: 'https://transportation.ucsc.edu/parking/parking-permits/', regs: 'https://transportation.ucsc.edu/parking-enforcement/parking-regulations/', ada: 'https://transportation.ucsc.edu/parking/disabled-and-medical-parking/', visitor: 'https://transportation.ucsc.edu/parking/parking-permits/visitor-guest-parking/', events: 'https://transportation.ucsc.edu/parking/special-events/' };
  const PERMITS = { '': 'No permit', A: 'A permit', C: 'C permit (close-in)', R: 'R permit (remote)', N: 'N permit (after 3:30pm)', NC: 'NC permit (after 4:30pm)', MC: 'Motorcycle permit', RMC: 'Remote motorcycle permit' };
  const PRE = [['now', 'Right now'], ['evening', 'This evening'], ['overnight', 'Overnight'], ['sat', 'Saturday'], ['sun', 'Sunday'], ['weekend', 'All weekend'], ['custom', 'Pick times']];
  const ST = { free: ['Free', 'No permit or payment needed', '#15803d', 'F'], mine: ['Your permit', 'Covered by the permit you picked', '#0f766e', 'P'], paid: ['Pay', 'Mobile pay available', '#946200', '$'], no: ['Restricted', 'Needs a permit, or not allowed', '#b91c1c', '✕'], unk: ['Unconfirmed', 'We couldn’t confirm it, so check the sign', '#6b7280', '?'] };
  const Q = { mode: 'now', permit: null, who: 'ucsc', near: null, pay: false, ada: false, start: null, end: null, tab: 'find', lot: '104' };
  let health = { level: 'unseen', lots: new Set(), rules: [] }, LOTS = G.lots;
  const now = () => L2.laNow();
  const dtl = t => `${t.date}T${String(Math.floor(t.min / 60)).padStart(2, '0')}:${String(t.min % 60).padStart(2, '0')}`;
  const undt = v => { const m = /^(\d{4}-\d\d-\d\d)T(\d\d):(\d\d)/.exec(v || ''); return m ? { date: m[1], min: +m[2] * 60 + +m[3] } : null; };
  async function loadFeed() { if (feed === undefined) { try { const r = await fetch('data/live/parking.json', { cache: 'no-cache' }); feed = r.ok ? await r.json() : null; } catch (e) { feed = null; } } health = P.health(G.reviewed, feed, now().date); LOTS = P.applyHealth(G.lots, health); }
  function healthHTML() {
    const d = A.fmtDate(G.reviewed.date);
    if (health.level === 'off') return `<p class="note warnnote"><b>Parking advice is paused.</b> Our copy of the TAPS rules is too old to trust. Use the <a href="${TAPS.map}" target="_blank" rel="noopener">official parking map</a>.</p>`;
    if (health.level === 'changed') { const n = [...health.lots]; return `<p class="note warnnote"><b>TAPS changed something since ${esc(d)}.</b> ${health.rules.includes('free') ? 'Its free-parking rules were edited, so free suggestions are paused until someone re-checks them.' : n.length ? `Lot${n.length > 1 ? 's' : ''} ${esc(n.slice(0, 8).join(', '))} ${n.length > 1 ? 'are' : 'is'} marked unconfirmed until re-checked.` : health.zones ? 'Its mobile pay list changed, so pay options are hidden until re-checked.' : 'Prices or wording may differ, so confirm in the app.'} <a href="${TAPS.map}" target="_blank" rel="noopener">Official map</a></p>`; }
    return `<p class="small mut">TAPS rules reviewed ${esc(d)}.${health.seen ? ` Last compared with TAPS ${esc(A.fmtDate(health.seen))}: ${health.level === 'stale' ? 'that’s a while ago, so double-check.' : 'no changes.'}` : ' Couldn’t check for newer changes just now.'}</p>`;
  }
  const SIGNS = `<p class="note signs"><b>The sign at the lot always wins.</b> This shows what TAPS publishes, not a promise you won’t be cited. It can’t see open spaces, events or attendants, and reserved, accessible, medical, loading and timed spaces are enforced around the clock.</p>`;
  const opts = () => ({ permit: Q.permit || '', who: Q.who });
  const span = () => { if (Q.mode === 'custom' && Q.start && Q.end) return [Q.start, Q.end]; return P.preset(Q.mode === 'custom' ? 'now' : Q.mode, now()); };
  const endTxt = (l, a, r) => { const n = P.nextChange(l, a, opts()); if (!n) return ''; if (!n.good) return `OK until ${P.fmtWhen(n.at)}${holNote(l, a, n)}`; return r.status === 'no' || r.status === 'paid' ? `Free from ${P.fmtWhen(n.at)}` : ''; };
  // Say so when "OK until" leans on the UC holiday rule
  function holNote(l, a, n) { return P.segments(l, a, n.at, opts()).some(s => s.code === 'holiday') ? ' (counting UC holidays)' : ''; }
  function results() {
    const [a, b] = span(); let list = LOTS.map(l => ({ l, r: P.check(l, a, b, opts()) }));
    if (Q.pay) list = list.filter(x => x.l.z && !x.l.hold); if (Q.ada) list = list.filter(x => x.l.ada > 0 && !x.l.only);
    const o = Q.near || here; list.forEach(x => { x.d = o ? P.dist(o, x.l) : null; });
    // Big general lots first when we don't know where you're headed; otherwise nearest first
    list.sort((x, y) => o ? x.d - y.d : (y.l.ps || 0) - (x.l.ps || 0)); return { a, b, list };
  }
  function renderParking(el, sub, sub2, sub3) {
    Q.permit = Q.permit == null ? A.store.get('pk_permit', '') : Q.permit; if (!PERMITS[Q.permit]) Q.permit = '';
    if (PRE.some(p => p[0] === sub)) { Q.mode = sub; Q.tab = 'find'; } if (sub === 'visitor') { Q.who = 'visitor'; Q.permit = ''; Q.tab = 'find'; if (PRE.some(p => p[0] === sub2)) Q.mode = sub2; if (/^near-/.test(sub2 || '')) { const e = F.bySlug(sub2.slice(5)); if (e) Q.near = { y: e.y, x: e.x, n: e.n }; } } if (sub === 'pay') { Q.pay = true; Q.tab = 'find'; } if (sub === 'accessible') { Q.ada = true; Q.tab = 'find'; }
    if (sub === 'near' && sub2) { const e = F.bySlug(sub2); if (e) Q.near = { y: e.y, x: e.x, n: e.n }; if (PRE.some(p => p[0] === sub3)) Q.mode = sub3; Q.tab = 'find'; }
    if (sub === 'move') { Q.tab = 'move'; if (sub2) Q.lot = sub2; } if (sub === 'rules') Q.tab = 'rules'; if (!sub || sub === 'find' || sub === 'lot') Q.tab = 'find';
    el.innerHTML = `<div class="pagehead maphead"><h1>Where can I park?</h1><p class="mut">Every UCSC lot, checked against TAPS’ posted hours for the time you pick.</p></div>
      <div class="seg" role="group" aria-label="Parking sections">${[['find', 'Find parking'], ['move', 'Do I need to move my car?'], ['rules', 'Rules and prices']].map(([k, t]) => `<button type="button" data-pt="${k}" aria-pressed="${Q.tab === k}">${t}</button>`).join('')}</div><div id="pkBody"></div>`;
    el.querySelector('.seg').onclick = e => { const b = e.target.closest('[data-pt]'); if (b) A.go(b.dataset.pt === 'find' ? 'parking' : 'parking/' + b.dataset.pt); };
    const draw = () => { if (!$('pkBody')) return; Q.tab === 'move' ? moveTab() : Q.tab === 'rules' ? rulesTab() : findTab(); if (sub === 'lot' && sub2) { const l = LOTS.find(x => x.id === sub2.toUpperCase()); if (l) lotSheet(l); } };
    if (feed === undefined) { $('pkBody').innerHTML = '<p class="mut">Checking the latest TAPS data…</p>'; loadFeed().then(draw); } else { loadFeed(); draw(); }
  }
  const lotList = () => LOTS.map(l => `<option value="${esc(l.id)}"${l.id === Q.lot ? ' selected' : ''}>Lot ${esc(l.id)}: ${esc(l.n)}</option>`).join('');
  const buildList = () => `<datalist id="pkB">${[...new Set(G.places.filter(p => p.c === 'college').map(p => p.n).concat(G.buildings.map(b => b[0])))].map(n => `<option value="${esc(n)}">`).join('')}</datalist>`;
  let pmap = null, players = null;
  function findTab() {
    const [a0, b0] = span(); pmap = null; players = null;
    $('pkBody').innerHTML = `<div class="chips pkchips" role="group" aria-label="When">${PRE.map(([k, t]) => `<button type="button" class="chip" data-pre="${k}" aria-pressed="${Q.mode === k}">${t}</button>`).join('')}</div>
      <div class="panel pkform"><div class="pkgrid" id="pkTimes"${Q.mode === 'custom' ? '' : ' hidden'}><label>Arriving<input class="field" type="datetime-local" id="pkA" value="${dtl(a0)}"></label><label>Leaving<input class="field" type="datetime-local" id="pkZ" value="${dtl(b0)}"></label></div>
        <div class="pkgrid"><label>Near a college or building<input class="field" id="pkNear" list="pkB" placeholder="Anywhere on campus" value="${esc(Q.near ? Q.near.n : '')}" autocomplete="off"></label>${buildList()}
        <label>What I have<select class="field" id="pkPermit">${Object.entries(PERMITS).map(([k, t]) => `<option value="${k}"${k === Q.permit ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
        <label>Paying as<select class="field" id="pkWho"><option value="ucsc"${Q.who === 'ucsc' ? ' selected' : ''}>UCSC student or employee</option><option value="visitor"${Q.who === 'visitor' ? ' selected' : ''}>Visitor or parent</option></select></label></div>
        <div class="row"><button type="button" class="btn ghost small" id="pkMe">${ic('pin')} Near me</button><button type="button" class="btn ghost small" id="pkPay" aria-pressed="${Q.pay}">Mobile pay lots</button><button type="button" class="btn ghost small" id="pkAda" aria-pressed="${Q.ada}">Accessible spaces</button></div></div>
      <div id="pkSum" aria-live="polite"></div>
      <div class="mapwrap" id="pkWrap"><div class="mapbox" id="pkBox" role="application" aria-label="Parking map. The same lots are in the list below."></div><button type="button" class="btn small ghost mapfull" id="pkFull" aria-pressed="false">Full screen</button></div>
      <ul class="pklegend">${Object.entries(ST).filter(([k]) => k !== 'mine' || Q.permit).map(([, s]) => `<li><i style="background:${s[2]}">${s[3]}</i><span><b>${s[0]}</b> ${s[1]}</span></li>`).join('')}</ul>
      ${SIGNS}<div id="pkList"></div>${healthHTML()}`;
    const draw = fit => {
      const { a, b, list } = results(); const by = k => list.filter(x => x.r.status === k); const hol = P.holiday(a.date) || P.holiday(b.date);
      const free = by('free'), mine = by('mine'), paid = by('paid'), no = by('no'), unk = by('unk'); const o = Q.near || here;
      $('pkSum').innerHTML = `<p class="pksum"><b>${esc(P.fmtWhen(a))}</b> to <b>${esc(P.fmtWhen(b))}</b><br>${free.length ? `<b>${free.length} lots</b> where TAPS doesn’t require a permit or payment` : 'No lots are free for this whole time'}${mine.length ? `, ${mine.length} covered by your permit` : ''}${paid.length ? `, ${paid.length} with mobile pay` : ''}.</p>${hol ? `<p class="note">${esc(hol)}: TAPS says permits generally aren’t required on main campus, except in 24-hour lots, reserved spaces and when event attendants are present. Check the sign.</p>` : ''}${Q.mode === 'overnight' ? '<p class="note">TAPS posts “No parking 12am–6am” at some coastal lots. Its pages don’t give a separate overnight rule for main campus, so this uses each lot’s posted hours. Sleeping in a vehicle isn’t allowed. Unsure? Call TAPS: <a href="tel:+18314594543">831-459-4543</a>.</p>' : ''}${Q.ada ? `<p class="note">Since July 1, 2026, a DMV placard alone isn’t enough: accessible spaces also need a UCSC permit or a mobile payment while the lot is enforced. <a href="${TAPS.ada}" target="_blank" rel="noopener">TAPS rules</a></p>` : ''}`;
      const row = x => { const s = ST[x.r.status], l = x.l; return `<button type="button" class="wrow" data-lot="${esc(l.id)}"><span class="lotno" style="--c:${s[2]}">${esc(l.id)}</span><span class="hmain"><b>${esc(l.n)}</b><small>${[x.d != null ? distTxt(x.d) : '', x.r.status === 'paid' ? `about $${x.r.pay.cost.toFixed(2)}${l.z.hrs && !l.z.daily ? `, ${P.hrsText(l.z.hrs)} limit` : ''}` : '', x.r.status === 'no' || x.r.status === 'unk' ? x.r.why : endTxt(l, a, x.r), Q.ada ? l.ada + ' accessible spaces' : x.r.status === 'free' && !['A', 'N', 'R', 'C', 'NC'].some(k => l.p.includes(k)) ? 'mobile-pay spaces only' : ''].filter(Boolean).map(esc).join(' · ')}</small></span>${ic('chevron')}</button>`; };
      const grp = (t, arr, open, max) => arr.length ? open ? `<section class="sec"><div class="sechead"><h2>${t}</h2></div><div class="panel wlist">${arr.slice(0, max).map(row).join('')}${arr.length > max ? `<details class="pkmore"><summary>${arr.length - max} more</summary>${arr.slice(max).map(row).join('')}</details>` : ''}</div></section>` : `<details class="panel pkfold"><summary>${t} (${arr.length})</summary><div class="wlist">${arr.map(row).join('')}</div></details>` : '';
      $('pkList').innerHTML = grp('Covered by your permit', mine, true, 6) + grp(o ? `Free near ${esc(o === here ? 'you' : o.n)}` : 'Free', free, true, 6) + grp('Pay with your phone', paid, true, 5) + (!free.length && !mine.length && !paid.length ? `<div class="panel"><p><b>Nothing fits this whole time.</b> Try a shorter stay or a different day, or ride in: Metro buses are free with your student ID.</p><div class="row"><button type="button" class="btn small gold" data-to="r/metro">Ride the bus free</button><a class="btn ghost small" href="${TAPS.visitor}" target="_blank" rel="noopener">Buy a day permit ${ic('ext')}</a></div></div>` : '') + grp('Unconfirmed', unk) + grp('Restricted for this time', no);
      paintLots(list, fit);
    };
    const redo = () => { const f = Q.mode === 'custom'; $('pkTimes').hidden = !f; if (f) { Q.start = undt($('pkA').value) || Q.start; Q.end = undt($('pkZ').value) || Q.end; } draw(); };
    $('pkBody').querySelector('.pkchips').onclick = e => { const b = e.target.closest('[data-pre]'); if (!b) return; if (b.dataset.pre === 'custom') { const [a, z] = span(); $('pkA').value = dtl(a); $('pkZ').value = dtl(z); } Q.mode = b.dataset.pre; $('pkBody').querySelectorAll('[data-pre]').forEach(x => x.setAttribute('aria-pressed', x === b)); redo(); };
    $('pkA').onchange = $('pkZ').onchange = redo;
    $('pkPermit').onchange = e => { Q.permit = e.target.value; A.store.set('pk_permit', Q.permit); findTab(); }; $('pkWho').onchange = e => { Q.who = e.target.value; draw(); };
    $('pkNear').onchange = e => { const v = e.target.value.trim(); const h = v && find(v, 1)[0]; Q.near = h ? { y: h.y, x: h.x, n: h.n } : null; if (v && !h) A.toast('I don’t know that building. Try its full name.'); if (h) e.target.value = h.n; draw(true); };
    $('pkMe').onclick = () => locate(ok => { if (ok && $('pkNear')) { Q.near = null; $('pkNear').value = ''; draw(true); } });
    $('pkPay').onclick = e => { Q.pay = !Q.pay; e.currentTarget.setAttribute('aria-pressed', Q.pay); draw(); }; $('pkAda').onclick = e => { Q.ada = !Q.ada; e.currentTarget.setAttribute('aria-pressed', Q.ada); draw(); };
    $('pkList').onclick = e => { const b = e.target.closest('[data-lot]'); if (b) lotSheet(LOTS.find(l => l.id === b.dataset.lot)); };
    fullscreen($('pkWrap'), $('pkFull'), () => pmap); draw();
    const cur = $('pkBody').querySelector('[data-pre][aria-pressed=true]'); if (cur && cur.offsetLeft > 200) cur.parentNode.scrollLeft = cur.offsetLeft - 80;
    makeMap($('pkBox')).then(m => { pmap = m; draw(true); }).catch(() => { if ($('pkBox')) $('pkBox').innerHTML = `<p class="mapfail">The interactive map couldn’t load. The list below has every lot.</p>`; });
  }
  function paintLots(list, fit) {
    const L = window.L; if (!pmap || !L) return; if (players) players.remove(); players = L.layerGroup().addTo(pmap);
    list.forEach(({ l, r }) => { const s = ST[r.status]; const open = () => lotSheet(l); L.polygon(l.g, { color: s[2], weight: 2, fillColor: s[2], fillOpacity: .45 }).on('click', open).addTo(players); if (r.status !== 'no' || pmap.getZoom() >= 16) L.marker([l.y, l.x], { icon: L.divIcon({ className: 'lpin', html: `<span style="--c:${s[2]}">${esc(l.id)}<em>${s[3]}</em></span>`, iconSize: [46, 26], iconAnchor: [23, 13] }), title: `Lot ${l.id}, ${s[0]}`, alt: `Lot ${l.id} ${l.n}: ${s[0]}`, keyboard: true }).on('click', open).addTo(players); });
    const o = Q.near || here; if (Q.near) L.marker([Q.near.y, Q.near.x], { icon: L.divIcon({ className: 'mpin focus', html: `<span>${ic('pin')}</span>`, iconSize: [44, 44], iconAnchor: [22, 40] }), alt: Q.near.n, title: Q.near.n }).addTo(players); showMe(L, pmap);
    if (fit && o) { const n = list.filter(x => x.r.status === 'free' || x.r.status === 'paid' || x.r.status === 'mine').slice(0, 4).map(x => [x.l.y, x.l.x]); pmap.fitBounds([[o.y, o.x], ...n], { padding: [40, 40], maxZoom: 17 }); } else if (fit) pmap.fitBounds([[36.977, -122.0695], [37.0038, -122.0495]], { padding: [4, 4] });
    if (!pmap._thin) { pmap._thin = 1; pmap.on('zoomend', thin); } thin();
  }
  // two lots on top of each other? Show one until you zoom in. The shape and the list still open both
  function thin() { if (!players || !pmap) return; const up = []; players.eachLayer(m => { const e = m.getElement && m.getElement(); if (!e || !m.getLatLng || !e.classList.contains('lpin')) return; const a = pmap.latLngToLayerPoint(m.getLatLng()), hit = up.some(b => Math.abs(a.x - b.x) < 48 && Math.abs(a.y - b.y) < 28); e.style.display = hit ? 'none' : ''; if (!hit) up.push(a); }); }
  const hoursText = l => l.h24 ? 'Every day, 24 hours' : `${l.days === 'all' ? 'Every day' : 'Monday to Friday'}, ${P.fmtT(l.o)} to ${P.fmtT(l.c)}`;
  function lotSheet(l) {
    const t = now(), o = opts(), n = P.at(l, t.date, t.min, o), key = n.s === 'permit' ? 'no' : n.s, s = ST[key], nx = P.nextChange(l, t, o); const out = l.h24 ? null : l.days === 'mf';
    const wk = l.hold || l.only ? '' : l.h24 ? 'Permit or payment required on weekends too' : l.days === 'mf' ? 'Not enforced on weekends, so no permit needed in regular spaces' : `Enforced on weekends ${P.fmtT(l.o)}–${P.fmtT(l.c)}, so a permit or payment is needed then`;
    const ev = l.hold || l.only ? '' : l.h24 ? 'Required all evening' : `No permit needed after ${P.fmtT(l.c)}`;
    const on = l.np ? 'No parking midnight to 6am' : l.h24 ? 'Permit required all night' : l.only ? '' : `Posted hours end at ${P.fmtT(l.c)} and restart at ${P.fmtT(l.o)}${l.days === 'mf' ? ' on weekdays' : ''}. TAPS doesn’t publish a separate overnight rule for this lot, so check the sign`;
    const z = l.z; const pay = z ? [l.pm && z.hrs ? `${l.pm === l.ps ? 'In all permit spaces' : l.pm + ' marked space' + (l.pm > 1 ? 's' : '')}: ${z.daily ? 'hourly or all day' : P.hrsText(z.hrs) + ' limit'}` : '', z.flat ? 'Flat rate in regular spaces after 4:30pm weekdays and on weekends' : ''].filter(Boolean).join('. ') + `. Zone name in the AMP Park app: Lot ${l.id}${z.dis ? '. TAPS lists two different time limits, so this uses the shorter one' : ''}` : l.zc ? 'TAPS changed its mobile pay list, so check the AMP Park app' : 'None listed';
    const F = [['Right now', `<span class="tag" style="background:${s[2]};color:#fff">${esc(s[0])}</span> ${esc(n.why || '')}`], nx ? [nx.good ? 'Opens up' : 'Restrictions begin again', esc(P.fmtWhen(nx.at) + (nx.good ? '' : holNote(l, t, nx)))] : null, ['Enforced', esc(l.only ? 'See the sign' : hoursText(l))], ['Permits accepted', esc(l.acc)], wk ? ['Weekends', esc(wk)] : null, ev ? ['Evenings', esc(ev)] : null, on ? ['Overnight', esc(on)] : null, ['Mobile pay', esc(pay)], ['Spaces', esc([l.ps ? l.ps + ' permit' : '', l.pm && l.pm !== l.ps ? l.pm + ' mobile pay' : '', l.ada ? l.ada + ' accessible' : '', l.med ? l.med + ' medical' : ''].filter(Boolean).join(', ') || 'Not listed') + '. This isn’t live availability'], l.note ? ['TAPS note', esc(l.note)] : null, l.near.length ? ['Nearby', esc(l.near.join(', '))] : null].filter(Boolean);
    const body = A.openSheet(`<dl class="lotfacts">${F.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
      <div class="row"><a class="btn small gold" href="${esc(gdir(l, 'driving'))}" target="_blank" rel="noopener">Drive there (Google) ${ic('ext')}</a><a class="btn ghost small" href="${esc(adir(l, 'd'))}" target="_blank" rel="noopener">Apple Maps ${ic('ext')}</a><button type="button" class="btn ghost small" id="lsMove">Do I need to move my car?</button></div>
      ${SIGNS}<p class="small mut">Source: <a href="${TAPS.map}" target="_blank" rel="noopener">TAPS campus parking map</a>. Last verified ${esc(A.fmtDate(G.reviewed.date))}.</p>`, `Lot ${l.id}: ${l.n}`);
    body.querySelector('#lsMove').onclick = () => { Q.lot = l.id; A.closeSheet(); A.go('parking/move/' + l.id); };
  }
  const esc2 = s => String(s).replace(/([,;\\])/g, '\\$1');
  function reminder(l, base, abs, what) {
    const at = P.dateOf(base, abs - 30), z = P.dateOf(base, abs), f = t => t.date.replace(/-/g, '') + 'T' + dtl(t).slice(11).replace(':', '') + '00'; const title = `Move my car (Lot ${l.id})`, details = `${what} at ${P.fmtT(z.min)}. Check the sign at the lot. From Slug Secrets, not an official UCSC notice.`;
    const g = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&dates=' + f(at) + '/' + f(z) + '&ctz=America/Los_Angeles&details=' + encodeURIComponent(details);
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Slug Secrets//Parking//EN', 'BEGIN:VEVENT', 'UID:park-' + l.id + '-' + f(z) + '@slug-secrets', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d+/g, ''), 'DTSTART;TZID=America/Los_Angeles:' + f(at), 'DTEND;TZID=America/Los_Angeles:' + f(z), 'SUMMARY:' + esc2(title), 'DESCRIPTION:' + esc2(details), 'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc2(title), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    return `<div class="row"><a class="btn small gold" href="${esc(g)}" target="_blank" rel="noopener">Remind me (Google Calendar) ${ic('ext')}</a><a class="btn ghost small" download="move-my-car.ics" href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}">Apple or Outlook (.ics)</a></div><p class="small mut">The reminder is set for 30 minutes before.</p>`;
  }
  function moveTab() {
    const t = now(); if (!Q.mA) { Q.mA = t; Q.mZ = P.dateOf(t.date, t.min + 180); }
    $('pkBody').innerHTML = `<div class="panel pkform"><div class="pkgrid"><label>Where I parked<select class="field" id="mvLot">${lotList()}</select></label><label>What I have<select class="field" id="mvPermit">${Object.entries(PERMITS).map(([k, x]) => `<option value="${k}"${k === Q.permit ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></label><label>Parked at<input class="field" type="datetime-local" id="mvA" value="${dtl(Q.mA)}"></label><label>Leaving at<input class="field" type="datetime-local" id="mvZ" value="${dtl(Q.mZ)}"></label></div></div><div id="mvOut" aria-live="polite"></div>${SIGNS}${healthHTML()}`;
    const run = () => {
      Q.lot = $('mvLot').value; Q.permit = $('mvPermit').value; A.store.set('pk_permit', Q.permit); Q.mA = undt($('mvA').value) || Q.mA; Q.mZ = undt($('mvZ').value) || Q.mZ;
      const l = LOTS.find(x => x.id === Q.lot), a = Q.mA, z = Q.mZ, r = P.check(l, a, z, opts()), W = x => P.fmtWhen(P.dateOf(a.date, x)); let head, body = '', cls = r.status;
      const okBefore = r.problem && r.problem.from > a.min;
      if (!r.segs.length) { head = 'Check your times'; body = '<p>The leaving time needs to be after you park.</p>'; cls = 'unk'; }
      else if (r.status === 'free' || r.status === 'mine') { const nx = P.nextChange(l, a, opts()); head = 'You’re OK for the whole stay'; body = `<p>${r.status === 'mine' ? 'Your permit covers this lot for the enforced part of your stay.' : 'TAPS’ posted hours don’t require a permit or payment in regular spaces for this time.'}${nx && !nx.good ? ` Restrictions begin again <b>${esc(P.fmtWhen(nx.at))}</b>${holNote(l, a, nx)}.` : ''}</p>${nx && !nx.good ? reminder(l, a.date, nx.abs, 'Restrictions begin again') : ''}`; }
      else if (r.status === 'paid') { const f = r.paidFrom; const later = f.from > a.min; head = later ? `Pay or move by ${W(f.from)}` : 'You need to pay with your phone'; body = `<p>Use the AMP Park app, zone “Lot ${esc(l.id)}”. About <b>$${r.pay.cost.toFixed(2)}</b> for the enforced part of this stay as a ${Q.who === 'visitor' ? 'visitor' : 'UCSC student or employee'}. Pay only covers mobile-pay spaces${l.z.flat ? ' (and regular spaces during flat-rate hours)' : ''}, so check where you’re parked.</p>${later ? reminder(l, a.date, f.from, 'Payment starts') : ''}`; }
      else if (r.status === 'no') { const lim = r.problem.code === 'limit'; head = okBefore && !lim ? `Move your car by ${W(r.problem.from)}` : lim ? 'This stay is too long for mobile pay here' : 'Don’t park here for this stay'; const pre = r.segs.find(x => x.s === 'paid' && x.from < r.problem.from); body = `<p>${okBefore && !lim && r.problem.s === 'permit' ? 'A UCSC permit is required from then on' : esc(r.why)}.</p>${okBefore && !lim && pre ? `<p><b>Before then you also need to pay</b> with the AMP Park app, ${esc(W(pre.from))} to ${esc(W(pre.to))}.</p>` : ''}${okBefore && !lim ? reminder(l, a.date, r.problem.from, 'Restrictions begin') : ''}`; }
      else { head = 'We can’t confirm this one'; body = `<p>${esc(r.why)}. Check the sign, or call TAPS at <a href="tel:+18314594543">831-459-4543</a>.</p>`; }
      const alt = r.status === 'free' || r.status === 'mine' || !r.segs.length ? [] : LOTS.filter(x => x.id !== l.id).map(x => ({ l: x, r: P.check(x, a, z, opts()), d: P.dist(l, x) })).filter(x => x.r.status === 'free' || x.r.status === 'mine').sort((x, y) => x.d - y.d).slice(0, 3);
      const N = { free: 'No permit needed', mine: 'Your permit covers it', paid: 'Pay with your phone', permit: 'Permit required', no: 'Not allowed', unk: 'Unconfirmed' }, C = { free: 'free', mine: 'mine', paid: 'paid', permit: 'no', no: 'no', unk: 'unk' };
      $('mvOut').innerHTML = `<div class="panel mvres" style="--c:${ST[cls][2]}"><h2>${esc(head)}</h2>${body}${r.segs.length ? `<ol class="mvline">${r.segs.map(s => `<li style="--c:${ST[C[s.s]][2]}"><b>${esc(N[s.s])}</b><span>${esc(W(s.from))} to ${esc(W(s.to))}</span></li>`).join('')}</ol>` : ''}</div>
        ${alt.length ? `<section class="sec"><div class="sechead"><h2>Closest lots that work the whole time</h2></div><div class="panel wlist">${alt.map(x => `<button type="button" class="wrow" data-lot="${esc(x.l.id)}"><span class="lotno" style="--c:${ST[x.r.status][2]}">${esc(x.l.id)}</span><span class="hmain"><b>${esc(x.l.n)}</b><small>${distTxt(x.d)} from Lot ${esc(l.id)}</small></span>${ic('chevron')}</button>`).join('')}</div></section>` : ''}`;
    };
    ['mvLot', 'mvPermit', 'mvA', 'mvZ'].forEach(i => { $(i).onchange = run; }); $('mvOut').onclick = e => { const b = e.target.closest('[data-lot]'); if (b) lotSheet(LOTS.find(l => l.id === b.dataset.lot)); }; run();
  }
  function rulesTab() {
    const R = P.RATES, m = x => '$' + x.toFixed(2); const link = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
    $('pkBody').innerHTML = `${SIGNS}
      <div class="panel"><h2>When you don’t need a permit</h2><ul><li><b>After 5pm on weekdays, and all weekend:</b> East Remote (104), West Remote (127), Carriage House (115), Campus Facilities (116), Granary (118) and Cardiff House (151).</li><li><b>After 8:30pm on weekdays, and all weekend:</b> most other lots, including Core West (112) and North Perimeter (150).</li><li><b>Still required on weekends:</b> Arts (126), Cowell/Stevenson (107–110), Crown/Merrill Apartments (152–156), College Nine and John R. Lewis (164–167), East Field House (103A), Kresge (143, 145, 147) and Porter (124, 125).</li><li><b>UC holidays:</b> generally not required on main campus, except in 24-hour lots, reserved spaces and when event attendants are present.</li></ul><p class="small mut">${link(TAPS.rules, 'TAPS: When can I park for free?')}</p></div>
      <div class="panel"><h2>What it costs</h2><div class="tablewrap"><table class="ptable"><thead><tr><th>Mobile pay (AMP Park app)</th><th>Hour</th><th>Day</th><th>Evening or weekend flat</th></tr></thead><tbody><tr><th>UCSC student or employee</th><td>${m(R.ucsc.h)}</td><td>${m(R.ucsc.d)}</td><td>${m(R.ucsc.f)}</td></tr><tr><th>Visitor</th><td>${m(R.visitor.h)}</td><td>${m(R.visitor.d)}</td><td>${m(R.visitor.f)}</td></tr></tbody></table></div><p>Plus ${m(R.fee)} per session. Students get the lower price only when signed in to AMP Park with a UCSC email. Day and flat rates work only in some zones. TAPS moved from ParkMobile to AMP Park, though some signs and pages still say ParkMobile.</p><p><b>Parents and visitors:</b> a day permit is $24.20 and a night permit (after 4:30pm) is $12.10, good in lots that accept A permits. The first one means a trip to the TAPS Sales Office, weekdays 7am–5pm, so mobile pay is easier on weekends. ${link(TAPS.visitor, 'Visitor parking')}</p></div>
      <div class="panel"><h2>Good to know</h2><ul><li><b>Living on campus in your first or second year?</b> Most residential frosh and sophomores can’t get a parking permit. ${link('https://transportation.ucsc.edu/parking/parking-permits/undergraduate-parking/', 'Who can get one')}</li><li><b>Accessible spaces</b> need a UCSC permit or mobile payment as well as a DMV placard. Another TAPS page describes an older visitor exception, so confirm before relying on it. ${link(TAPS.ada, 'Current rules')}</li><li><b>Events:</b> attendants can charge or close a lot, usually $24 on weekdays before 4:30pm and $12 on evenings and weekends. ${link(TAPS.events, 'Event parking')}</li><li><b>A permit isn’t a space.</b> The remote lots are the biggest, and the campus shuttle stops there.</li><li><b>Full rules:</b> ${link(TAPS.regs, 'Parking regulations')} · TAPS <a href="tel:+18314594543">831-459-4543</a></li></ul></div>${healthHTML()}`;
  }
  window.SSMap = { init(api) { A = api; }, renderMap, renderParking, _state: { S, Q } };
})();
