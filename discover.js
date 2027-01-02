/* Slug Secrets v14 screens: Hidden UCSC, UCSC through the years, Adventure Passport, plus today's find and Slug's weekly advice for My Day.
   Progress lives in this browser only: 'pass' (stamps) and 'bucket' (the older bucket list, kept). */
window.SSDiscover = X => {
  const { D, G: GEO, E, L, ic, esc, slug, store, copy, toast, $, byId } = X;
  const root = () => $('v-more');
  const byP = Object.fromEntries(E.places.map(p => [p.id, p]));
  const head = (t, p) => `<div class="pagehead"><h1>${esc(t)}</h1><p>${esc(p)}</p></div>`;
  const src = (u, t = 'Source') => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ${ic('ext')}</a>` : '';
  const KIND = { official: 'From UCSC or a public agency', reported: 'From news or a public reference', tip: 'Student tip', lore: 'Campus folklore' };
  const CAT = { 'Quiet': ['tree', 'hidden'], 'Art and exhibits': ['star', 'make'], 'Views and sunsets': ['sun', 'food'], 'Gardens and nature': ['tree', 'free'], 'Hidden study spots': ['book', 'classes'], 'Music and making': ['music', 'make'], 'UCSC stories': ['flag', 'home'], 'Off campus': ['bus', 'map'] };
  const pin = p => { if (p.y) return { y: p.y, x: p.x, n: p.n }; const n = p.at || p.by; if (!n || !GEO) return null; const b = GEO.buildings.find(b => b[0] === n); if (b) return { y: b[2], x: b[3], n }; const q = GEO.places.find(q => q.n === n && q.y); return q ? { y: q.y, x: q.x, n } : null; };
  const dist = (a, b) => { const r = Math.PI / 180, dy = (b.y - a.y) * r, dx = (b.x - a.x) * r * Math.cos(a.y * r); return Math.hypot(dx, dy) * 6371000; };
  const near = p => { const a = pin(p); if (!a) return []; return E.places.filter(q => q.id !== p.id).map(q => ({ q, b: pin(q) })).filter(x => x.b).map(x => ({ q: x.q, m: dist(a, x.b) })).filter(x => x.m < 700).sort((x, y) => x.m - y.m).slice(0, 3); };

  /* ---------- stamps ---------- */
  const pass = () => { const s = store.get('pass', {}); return s && typeof s === 'object' && !Array.isArray(s) ? s : {}; };
  const isC = c => 'c:' + c;
  const done = k => { if (k === 'c:all') return E.colleges.every(c => done(isC(c.n))); if (k.startsWith('b:')) return !!X.bucket()[k.slice(2)]; return !!pass()[k]; };
  const set = (k, on) => { if (k === 'c:all') return; if (k.startsWith('b:')) return X.setBucket(k.slice(2), on); const s = pass(); if (on) s[k] = L.ymd(new Date()); else delete s[k]; store.set('pass', s); };
  const label = k => k === 'c:all' ? 'Visit all ten colleges' : k.startsWith('p:') ? byP[k.slice(2)].n : k.startsWith('c:') || k.startsWith('b:') ? k.slice(2) : k;
  const count = c => c.items.filter(done).length;
  const full = () => E.passport.filter(c => count(c) === c.items.length);
  const sday = k => { const v = pass()[k]; return typeof v === 'string' && /^\d{4}-/.test(v) ? X.fmt(X.Dt(v)).replace(/, \d{4}$/, '').toUpperCase() : ''; };
  const total = () => { const all = new Set(E.passport.flatMap(c => c.items)); return [[...all].filter(done).length, all.size]; };

  /* ---------- Hidden UCSC ---------- */
  const PH = window.SSPhoto, is = (...t) => p => t.some(x => p.tags.includes(x)), ids = l => p => l.split(' ').includes(p.id);
  const FIL = [['views', 'Best views', ids('greatmeadow cowellview portermeadow squiggle westcliff eastfield kiebert wilder farm pogonipp wharf seabright')], ['sunset', 'Sunset', is('sunset')], ['quiet', 'Quiet', is('quiet')], ['clear', 'Clear my head', p => p.tags.includes('alone') && (p.tags.includes('quiet') || p.tags.includes('nature'))], ['study', 'Hidden study spots', is('study')], ['date', 'Date ideas', is('date')], ['photos', 'Photo spots', is('photos')], ['nature', 'Nature', is('nature')], ['art', 'Art and culture', is('art', 'history')], ['music', 'Music and making', is('music', 'creative')], ['rainy', 'Rainy day', is('rainy')], ['family', 'Family visiting', is('family')], ['free', 'Free', p => /^free/i.test(p.cost)], ['last', 'Before you graduate', ids('greatmeadow squiggle quarry arboretum farm deadcentral moat porterart uppercampus labyrinth westcliff henrycowell kzscplace sesnon chadwick koipond')], ['friends', 'With friends', is('friends')], ['alone', 'On my own', is('alone')], ['history', 'History', is('history')]];
  const savedP = () => store.get('hsave', []), saveP = id => { const s = savedP(), on = !s.includes(id); store.set('hsave', on ? [...s, id] : s.filter(x => x !== id)); return on; };
  const heart = id => { const on = savedP().includes(id); return `<button type="button" class="hrt" data-hs="${id}" aria-pressed="${on}" aria-label="Save this place">${ic('heart')}</button>`; };
  let tag = null, view = 'gallery', hmap = null, more = 0; const ST = () => window.SSStamps, withArt = again => { if (ST()) return; const h = location.hash; X.art().then(() => { if (location.hash === h) again(); }).catch(() => {}); };
  const pcard = (p, big) => { const f = PH.list(p.id)[0]; return `<article class="pcard2${big ? ' lead' : ''}"><a href="#hidden/${p.id}">${PH.img(f, big ? '(min-width:900px) 1100px, 100vw' : '(min-width:1000px) 350px, (min-width:640px) 46vw, 64vw', { eager: big })}<h2>${esc(p.n)}</h2><p>${esc(first(p.d))}</p><small>${esc(p.cost)}${p.cat === 'Off campus' ? ' · Off campus' : ''}${done('p:' + p.id) ? ' · You’ve been' : ''}</small></a>${heart(p.id)}</article>`; };
  function hidden(id) {
    if (hmap) { hmap.remove(); hmap = null; }
    if (id && byP[id]) return one(byP[id]);
    if (id === 'map') { view = 'map'; id = null; } else if (id === 'saved') tag = 'saved'; else if (id && FIL.some(t => t[0] === id)) tag = id; else if (!id) tag = null;
    draw(); }
  function draw() {
    if (hmap) { hmap.remove(); hmap = null; }
    const F = FIL.find(f => f[0] === tag), ok = tag === 'saved' ? p => savedP().includes(p.id) : F ? F[2] : () => true, list = E.places.filter(ok), ph = list.filter(p => PH.has(p.id)), no = list.filter(p => !PH.has(p.id));
    withArt(() => { root().querySelectorAll('[data-art]').forEach(x => { x.innerHTML = ST().art(x.dataset.art); }); });
    const vw = ph.filter(FIL[0][2]), lead = !tag && vw.length ? vw[doy() % vw.length] : null, rest = lead ? ph.filter(p => p.id !== lead.id) : ph, cut = !tag && !more && rest.length > 10 ? 8 : rest.length;
    root().innerHTML = `<div class="pagehead hh"><h1>Hidden UCSC</h1><p>See the place before you walk there.</p></div>
      <div class="hbar"><div class="chips hfil" role="group" aria-label="What are you looking for?"><button type="button" class="chip" data-tg="" aria-pressed="${!tag}">Everything</button>${savedP().length ? `<button type="button" class="chip" data-tg="saved" aria-pressed="${tag === 'saved'}">Saved</button>` : ''}${FIL.slice(0, 14).map(([k, t]) => `<button type="button" class="chip" data-tg="${k}" aria-pressed="${tag === k}">${esc(t)}</button>`).join('')}</div>
      <div class="vtog" role="group" aria-label="View"><button type="button" data-vw="gallery" aria-pressed="${view === 'gallery'}">Gallery</button><button type="button" data-vw="map" aria-pressed="${view === 'map'}">Map</button></div></div>
      <p class="sr" role="status">${list.length} places</p>
      ${view === 'map' ? '<div id="hmap" class="bigmap" role="region" aria-label="Map of hidden places"></div><div id="hmc" aria-live="polite"><p class="mut">Tap a pin to see it.</p></div>' : `${lead ? pcard(lead, 1) : ''}<div class="pgrid2">${rest.slice(0, cut).map(p => pcard(p)).join('')}</div>${cut < rest.length ? `<p><button type="button" class="btn ghost" id="hdAll">Show all ${list.length} places</button></p>` : ''}${!list.length ? '<p>Nothing saved yet. Tap the heart on a place.</p>' : ''}
      ${no.length && (cut === rest.length) ? `<section class="nophs"><h2>${ph.length ? 'More places to find' : 'Places to find'}</h2><p class="mut small">I don’t have photos of these yet, so these are drawings.</p><ul>${no.map(p => `<li><a href="#hidden/${p.id}"><i class="arti" data-art="${p.id}">${ST() ? ST().art(p.id) : ''}</i><b>${esc(p.n)}</b><span>${esc(first(p.d))}</span></a></li>`).join('')}</ul></section>` : ''}`}
      <p class="mlinks"><a href="#passport">Adventure Passport</a><a href="#history">UCSC stories</a><a href="#map/hidden">Campus map</a></p>
      <p class="mut small">Stay on trails, leave plants and animals alone, and skip anything locked or fenced.</p>`;
    root().querySelectorAll('[data-tg]').forEach(b => b.onclick = () => { tag = b.dataset.tg || null; draw(); root().querySelector(`[data-tg="${tag || ''}"]`)?.focus(); });
    root().querySelectorAll('[data-vw]').forEach(b => b.onclick = () => { view = b.dataset.vw; draw(); root().querySelector(`[data-vw="${view}"]`)?.focus(); });
    if ($('hdAll')) $('hdAll').onclick = () => { more = 1; draw(); const l = root().querySelectorAll('.pgrid2 .pcard2 a')[8]; if (l) l.focus({ preventScroll: true }); };
    hearts(); if (view === 'map') pins(list);
  }
  const hearts = () => root().querySelectorAll('[data-hs]').forEach(b => b.onclick = e => { e.preventDefault(); const on = saveP(b.dataset.hs); b.setAttribute('aria-pressed', on); toast(on ? 'Saved' : 'Removed'); });
  async function pins(list) {
    const box = $('hmap'); let L; try { L = await X.leaflet(); } catch (e) { box.innerHTML = '<p class="mut">The map didn’t load. The gallery still works.</p>'; return; } if (!box.isConnected) return;
    hmap = L.map(box, { scrollWheelZoom: false }); X.tiles(L, hmap); const b = [], sel = p => { $('hmc').innerHTML = PH.has(p.id) ? pcard(p) : `<a class="nomap" href="#hidden/${p.id}"><b>${esc(p.n)}</b><span>${esc(first(p.d))}</span></a>`; hearts(); };
    const pn = [];
    list.forEach(p => { const a = pin(p); if (!a) return; b.push([a.y, a.x]); const f = PH.list(p.id)[0]; const mk = L.marker([a.y, a.x], { title: p.n, alt: p.n, keyboard: true, icon: L.divIcon({ className: 'phpin' + (f ? '' : ' txt'), html: f ? `<img src="photos/${f.f}-s.webp" alt="" width="44" height="44">` : ic('pin'), iconSize: [46, 46], iconAnchor: [23, 23] }) }).on('click', () => sel(p)); pn.push({ m: mk, y: a.y, x: a.x, n: p.n }); }); window.SSCluster(L, hmap, { gap: 40 }).set(pn);
    b.length ? hmap.fitBounds(b.filter(p => tag === 'saved' || p[0] > 36.975) .length ? b.filter(p => tag === 'saved' || p[0] > 36.975) : b, { padding: [24, 24], maxZoom: 16 }) : hmap.setView([36.9916, -122.0583], 14);
    const miss = list.filter(p => !pin(p)); if (miss.length) $('hmc').insertAdjacentHTML('afterend', `<p class="mut small">Not on this map, because I don’t have a checked pin: ${miss.map(p => `<a href="#hidden/${p.id}">${esc(p.n)}</a>`).join(', ')}.</p>`);
  }
  const first = d => { const m = d.match(/^.*?[.?!](?=\s|$)/); return m && m[0].length > 24 ? m[0] : d; };
  function one(p) {
    const a = pin(p), dt = (k, v) => v ? `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>` : '', key = 'p:' + p.id, nb = near(p), st = E.timeline.filter(t => t.p === p.id).slice(0, 2), off = p.cat === 'Off campus';
    const dir = a ? `https://www.google.com/maps/dir/?api=1&destination=${a.y},${a.x}${off ? '' : '&travelmode=walking'}` : PH.place(p.n + ' Santa Cruz');
    const old = PH.list(p.id).map(f => +f.yr).filter(Boolean), age = old.length && Math.max(...old) < 2019 ? `These photos are from ${Math.min(...old) === Math.max(...old) ? old[0] : Math.min(...old) + ' to ' + Math.max(...old)}, so it may look a little different now.` : '';
    root().innerHTML = `<p class="crumb"><a href="#hidden">Hidden UCSC</a></p><div class="pagehead hh"><h1>${esc(p.n)}</h1><p>${esc(p.d)}</p></div>
      ${PH.gallery(p.id, 9, 1)}
      ${PH.has(p.id) ? '' : `<figure class="artf" data-art="${p.id}">${ST() ? ST().art(p.id) : ''}</figure><p class="mut small artc">This is a drawing of what it’s for, not what it looks like.</p><p class="nopn">${p.ph ? `I don’t have my own photo of this yet. <a href="${esc(p.ph[0])}" target="_blank" rel="noopener">See actual photos</a> on ${esc(p.ph[1])}.` : p.u ? `I don’t have a photo of this yet, and I couldn’t find a real one to send you to. <a href="${esc(p.u)}" target="_blank" rel="noopener">UCSC’s page about it</a>` : ''}</p>`}
      <div class="row wrapx"><a class="btn gold" href="${esc(dir)}" target="_blank" rel="noopener">${a ? (off ? 'Directions' : 'Walk there') : 'Find it'} ${ic('ext')}</a><button type="button" class="btn ghost" data-hs="${p.id}" aria-pressed="${savedP().includes(p.id)}">${ic('heart')} Save</button><button type="button" class="btn ghost" id="hdX">${ic('share')} Share</button><button type="button" class="btn ghost" id="hdS" aria-pressed="${done(key)}">${done(key) ? 'I’ve been here' : 'Mark as visited'}</button></div>${done(key) ? `<a class="stgot" href="#passport" aria-label="Your stamp for ${esc(p.n)}. Open your Passport">${ST() ? ST().stamp(p.id, '', 1, sday(key)) : ''}</a>` : ''}
      <dl class="facts plain2">${dt('Go when', p.best)}${dt('Cost', p.cost)}${dt('Hours', p.h)}${dt('Getting in', p.acc)}${dt('Good to know', p.rule)}${dt('Backstory', p.hist)}</dl>
      <p class="mlinks">${a && (p.at || p.by) ? `<a href="#map/at/${X.slugOf(p.at || p.by)}">See it on the map</a>` : ''}${a && !p.by ? `<a href="${PH.street(a.y, a.x)}" target="_blank" rel="noopener">Look around in Street View</a>` : ''}${p.r && byId[p.r] ? `<button type="button" class="linkbtn" data-open="${esc(p.r)}">How it works</button>` : ''}${p.to ? `<a href="#${esc(p.to)}">See all ten</a>` : ''}</p>
      <p class="mut small">${p.by ? `The pin is ${esc(p.by)}, which is close by. ` : !a ? 'I don’t have a checked map pin for this one. ' : ''}${p.acc ? '' : 'I haven’t confirmed step-free access. The <a href="https://drc.ucsc.edu/" target="_blank" rel="noopener">DRC</a> can help you plan a route. '}${age} ${KIND[p.k || 'official']}. Checked ${esc(X.fmt(X.Dt(p.ck)))}. ${src(p.u)}</p>
      ${st.length ? `<section class="sec"><h2>What happened here</h2>${st.map(t => `<p><b>${esc(t.y)}.</b> ${esc(t.d)}</p>`).join('')}<a href="#history">More UCSC stories</a></section>` : ''}
      ${nb.length ? `<section class="sec"><h2>While you’re there</h2><div class="nbs">${nb.map(({ q, m }) => `<a href="#hidden/${q.id}">${PH.thumb(q.id)}<span><b>${esc(q.n)}</b><small>About ${Math.max(1, Math.round(m * 1.35 / 78))} min walk</small></span></a>`).join('')}</div></section>` : ''}`;
    withArt(() => one(p)); $('hdS').addEventListener('click', () => { const on = !done(key); set(key, on); one(p); $('hdS').focus(); if (on) { const g = root().querySelector('.stgot'); if (g) g.classList.add('thunk'); cheer(); } });
    $('hdX').addEventListener('click', () => { const u = X.shareUrl('hidden/' + p.id); if (navigator.share) navigator.share({ title: p.n, text: p.d, url: u }).catch(() => {}); else copy(`${p.n}: ${p.d} ${u}`); }); hearts();
  }
  const cheer = () => { const t = total()[0]; const f = full().slice(-1)[0]; toast(t === 1 ? 'First stamp. Slug is proud of you.' : 'Stamped.' + (f && count(f) === f.items.length && t % 5 === 0 ? ` ${t} so far.` : '')); };

  /* ---------- history ---------- */
  let era = null;
  function history(k) {
    if (k === 'names') return names(); if (k === 'legends') return legends();
    const eras = [...new Set(E.timeline.map(t => t.era))], list = E.timeline.filter(t => !era || t.era === era), q = E.facts[doy() % E.facts.length];
    const seg = tabs('');
    root().innerHTML = head('UCSC through the years', 'How a ranch with 652 students turned into this place.') + seg + `<section class="panel dyk"><span class="kick">Did you know?</span><p><b id="dkT">${esc(q.t)}</b></p><p class="row"><span id="dkS">${src(q.u)}</span><button type="button" class="linkbtn" id="dkN">Another one</button></p></section>
      <div class="chips wrapx" role="group" aria-label="Pick a time">${['', ...eras].map(e => `<button type="button" class="chip" data-er="${esc(e)}" aria-pressed="${(era || '') === e}">${esc(e || 'All')}</button>`).join('')}</div>
      <ol class="tline">${list.map(t => `<li><time>${esc(t.y)}</time><div><h2>${esc(t.t)}</h2><p>${esc(t.d)}</p><p class="small">${t.p ? `<a href="#hidden/${t.p}">Go see it</a>` : ''}${src(t.u)}</p></div></li>`).join('')}</ol>
      <p class="mut small">Short versions of long stories. The history of the Amah Mutsun is best learned from the <a href="https://amahmutsun.org/" target="_blank" rel="noopener">Amah Mutsun Tribal Band</a>.</p>`;
    let i = doy(); $('dkN').addEventListener('click', () => { const f = E.facts[++i % E.facts.length]; $('dkT').textContent = f.t; $('dkS').innerHTML = src(f.u); });
    root().querySelectorAll('[data-er]').forEach(b => b.addEventListener('click', () => { era = b.dataset.er || null; history(); [...root().querySelectorAll('[data-er]')].find(x => x.dataset.er === (era || ''))?.focus(); }));
  }
  const tabs = k => `<nav class="chips wrapx" aria-label="UCSC stories">${[['', 'Timeline'], ['names', 'Who your college is named after'], ['legends', 'Legends']].map(([u, t]) => `<a class="chip" href="#history${u ? '/' + u : ''}"${u === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
  function names() { root().innerHTML = head('Who your college is named after', 'You’ve been writing it on forms all year.') + tabs('names') + `<div class="panel">${E.colleges.map(c => `<div class="nm"><h2>${esc(c.n)} <span class="mut">${esc(c.y)}</span></h2><p>${esc(c.d)} ${src(c.u)}</p></div>`).join('')}</div>`; }
  function legends() { root().innerHTML = head('Campus legends', 'Stories students pass down. We say which parts hold up.') + tabs('legends') + `<div class="panel">${E.lore.map(l => `<div class="nm"><h2>${esc(l.t)}</h2><p><span class="tag">${esc(l.tag)}</span></p><p>${esc(l.d)} ${src(l.u)}</p></div>`).join('')}</div>`; }

  /* ---------- passport ---------- */
  const RANK = [[0, 'New Slug'], [1, 'Curious Slug'], [8, 'Wandering Slug'], [20, 'Trail Slug'], [35, 'Campus Legend'], [50, 'Honorary Redwood']];
  let allSt = 0, allCo = 0;
  function passport(id) {
    const c = E.passport.find(c => c.id === id); if (c) return coll(c);
    const [n, m] = total(), rk = RANK.filter(r => n >= r[0]).pop()[1], sorted = [...E.passport].sort((a, b) => (count(b) > 0 && count(b) < b.items.length) - (count(a) > 0 && count(a) < a.items.length));
    const FIRST = ['squiggle', 'greatmeadow', 'bridgeswalk', 'deadcentral', 'quarry', 'arboretum', 'eastfield', 'stevlib'], got = E.places.filter(p => done('p:' + p.id)), show = allSt ? [...FIRST.map(i => byP[i]), ...E.places.filter(p => !FIRST.includes(p.id))] : [...new Set([...FIRST.map(i => byP[i]), ...got])], SN = { greatmeadow: 'The Great Meadow', bridgeswalk: 'Kresge bridges', deadcentral: 'Grateful Dead Archive', quarry: 'The Quarry', stevlib: 'Stevenson' }, eg = X.eggs();
    withArt(() => passport());
    root().innerHTML = head('Adventure Passport', 'Go somewhere, tap its stamp. Only you can see this.') +
      `<p class="passn"><b>${esc(rk)}.</b> ${got.length ? `${got.length} place${got.length === 1 ? '' : 's'} stamped, out of ${E.places.length}.` : 'Tap any place you’ve already been. You probably have a few.'}</p>
      <ul class="stpg">${show.map(p => { const k = 'p:' + p.id, on = done(k), nm = SN[p.id] || p.n; return `<li><button type="button" data-st="${p.id}" aria-pressed="${on}" aria-label="${esc(nm)}${on ? ', stamped' : ''}">${ST() ? ST().stamp(p.id, esc(nm), on, sday(k)) : `<span class="stp"><b>${esc(nm)}</b></span>`}</button><a href="#hidden/${p.id}">About it<span class="sr">: ${esc(p.n)}</span></a></li>`; }).join('')}</ul>
      ${allSt ? '' : `<p><button type="button" class="btn ghost" id="stAll">See all ${E.places.length} stamps</button></p>`}
      <section class="sec"><h2>Collections</h2><p class="mut">Small lists with a theme. Finish one if you feel like it.</p><div class="passg">${(allCo ? sorted : sorted.slice(0, 4)).map(c => `<a class="passc" href="#passport/${c.id}"><span class="fi" data-c="hidden">${ic(c.i)}</span><b>${esc(c.t)}</b><small>${esc(c.d)}</small><span class="bar" role="img" aria-label="${count(c)} of ${c.items.length} done"><i style="width:${count(c) / c.items.length * 100}%"></i></span></a>`).join('')}</div>${allCo ? '' : `<p><button type="button" class="linkbtn" id="coAll">All ${sorted.length} collections</button></p>`}</section>
      <section class="sec"><h2>Slugs in hiding</h2><p>${eg.filter(e => e.got).length} of ${eg.length} found. Little ones are hiding in the trees at the bottom of some pages.</p><details class="fold"><summary>Hints</summary><ul class="plain">${eg.map(e => `<li>${e.got ? '<b>Found.</b> ' : ''}${esc(e.hint)}</li>`).join('')}</ul></details></section>
      <div class="row wrapx"><a class="btn small ghost" href="#plan/bucket">Full bucket list</a><a class="btn small ghost" href="#hidden">Hidden UCSC</a>${n ? '<button type="button" class="linkbtn" id="psC">Copy my progress</button><button type="button" class="linkbtn" id="psR">Clear my stamps</button>' : ''}</div><p class="mut small">The stamps are drawings, not pictures of the real thing. Saved on this device. Back it up in <a href="#me">My UCSC</a>.</p>`;
    root().querySelectorAll('[data-st]').forEach(b => b.onclick = () => { const k = 'p:' + b.dataset.st, on = !done(k), y = window.scrollY; set(k, on); passport(); window.scrollTo(0, y); const q = root().querySelector(`[data-st="${b.dataset.st}"]`); if (q) { q.focus({ preventScroll: true }); if (on) { q.classList.add('thunk'); cheer(); } else toast('Took it back.'); } });
    if ($('stAll')) $('stAll').onclick = () => { allSt = 1; passport(); root().querySelectorAll('[data-st]')[8]?.focus({ preventScroll: true }); }; if ($('coAll')) $('coAll').onclick = () => { allCo = 1; passport(); root().querySelectorAll('.passc')[4]?.focus({ preventScroll: true }); };
    if ($('psC')) $('psC').onclick = () => copy(`My UCSC Adventure Passport: ${n} stamps, ${rk}. ${X.shareUrl('passport')}`, 'Copied');
    if ($('psR')) $('psR').onclick = e => { if (e.target.dataset.sure) { store.set('pass', {}); passport(); toast('Stamps cleared. Your bucket list is still there.'); } else { e.target.dataset.sure = 1; e.target.textContent = 'Tap again to clear'; } };
  }
  function coll(c) {
    const n = count(c), all = n === c.items.length;
    root().innerHTML = `<p class="crumb"><a href="#passport">Adventure Passport</a></p>${head(c.t, c.d)}
      ${all ? `<div class="panel passtop">${slug('slug ph-s', '', 'yay')}<p><b>You finished this one.</b> Slug gave you a stamp and a very slow high five.</p></div>` : ''}
      <div class="panel plist">${c.items.map((k, i) => { const place = k.startsWith('p:') && byP[k.slice(2)], bk = k.startsWith('b:') && D.bucket.find(b => b.t === k.slice(2)); const url = k === 'c:all' ? 'passport/colleges' : place ? 'hidden/' + place.id : k.startsWith('c:') ? 'history/names' : ''; const how = url ? `<a href="#${url}">${k === 'c:all' ? 'See the ten' : place ? 'About this place' : 'Its story'}</a>` : bk && bk.id && !bk.id.startsWith('#') ? `<button type="button" class="linkbtn" data-open="${esc(bk.id)}">How to do it</button>` : ''; const u = X.uid(k);
        return `<div class="pi"><input type="checkbox" id="pi${u}" data-k="${esc(k)}"${done(k) ? ' checked' : ''}${k === 'c:all' ? ' disabled' : ''}><div><label for="pi${u}">${esc(label(k))}</label>${how}</div></div>`; }).join('')}</div>
      <div class="row"><button type="button" class="btn small ghost" id="pcS">${ic('copy')} Send this list to a friend</button></div><p class="mut small">Free to skip anything. Shared lists never include your check marks.</p>`;
    root().querySelectorAll('[data-k]').forEach(b => b.addEventListener('change', () => { set(b.dataset.k, b.checked); const id = b.id, was = b.checked; coll(c); $(id)?.focus(); if (was) count(c) === c.items.length ? toast(`${c.t}: done. New stamp.`) : cheer(); }));
    $('pcS').onclick = () => copy(`Want to do these with me? ${c.t} at UCSC:\n${c.items.map(k => '• ' + label(k)).join('\n')}\n${X.shareUrl('passport/' + c.id)}`, 'Copied. Send it to someone.');
  }

  /* ---------- today's find and weekly advice, both from the date so everyone sees the same one ---------- */
  const doy = () => { const [y, m, d] = L.laNow().date.split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 864e5); };
  const find = (tags = []) => { const wet = /rain|shower|storm/i.test(X.live('weather')?.now?.short || ''), l = E.places.filter(p => p.cat !== 'Off campus' && (!wet || p.tags.includes('rainy'))), m = l.filter(p => p.tags.some(t => tags.includes(t))), u = m.length > 3 ? m : l; return u[doy() % u.length]; };
  const ADV = { // what usually helps in that part of the quarter
    break: ['Rest first. Then look at your class list and change anything that scares you for no good reason.', 'Go home, sleep, eat something someone else cooked. Email can wait.'],
    1: ['Say hi to one person in every class this week. Everyone wants somebody to go first.'], 2: ['Find out where your professors hold office hours. Just find out. That’s this week’s whole job.'], 3: ['Midterms sneak up. Book tutoring now, while there’s still room.'], 4: ['If one class feels heavy, tell someone this week. Week four is early. Week nine isn’t.'], 5: ['Halfway. Do something outside that isn’t walking to class.'], 6: ['Look at next quarter’s classes before your enrollment time shows up.'], 7: ['Skip one thing that doesn’t matter so you can sleep. I support you.'], 8: ['Start the final project badly. A bad start still counts as a start.'], 9: ['Ask your group who’s doing what. In writing. You’ll thank me.'], 10: ['You’ve gotten through every finals week so far. Eat before you study.']
  };
  const advice = () => { const d = L.laNow().date, q = D.quarters.find(q => d >= q.start && (X.Dt(d) - X.Dt(q.start)) / 864e5 < 80), w = q && Math.min(10, Math.floor((X.Dt(d) - X.Dt(q.start)) / 6048e5) + 1), l = ADV[w || 'break']; return l[Math.floor(doy() / 7) % l.length]; };
  const dayCards = () => { const q = E.facts[doy() % E.facts.length]; return `<section class="panel"><span class="kick">Did you know?</span><p>${esc(q.t)}</p><div class="row"><a href="#history">More UCSC stories</a></div></section><section class="panel advc">${slug('slug adv-s', '', 'look')}<div><span class="kick">Slug says</span><p>${esc(advice())}</p></div></section>`; };

  const docs = () => [...E.places.map(p => ({ type: 'place', id: 'hid-' + p.id, title: p.n, kw: [p.cat, ...p.tags.map(t => (E.tags.find(x => x[0] === t) || ['', ''])[1])].join(' '), text: p.d, boost: 2, go: 'hidden/' + p.id })), ...E.timeline.filter(t => t.k !== 'tip').map((t, i) => ({ type: 'story', id: 'his-' + i, title: `${t.t} (${t.y})`, kw: 'history story ucsc', text: t.d, boost: -2, go: 'history' })), ...E.colleges.map(c => ({ type: 'story', id: 'nam-' + c.n, title: 'Who ' + c.n + ' is named after', kw: 'named after history name', text: c.d, boost: -3, go: 'history/names' })), ...E.lore.map((l, i) => ({ type: 'story', id: 'lor-' + i, title: l.t, kw: 'legend tradition folklore myth', text: l.d, boost: -1, go: 'history/legends' })), ...E.passport.map(c => ({ type: 'story', id: 'pas-' + c.id, title: 'Passport: ' + c.t, kw: 'adventure bucket list', text: c.d, boost: -3, go: 'passport/' + c.id }))];
  return { pages: { hidden, history, passport }, dayCards, docs, find, total, advice };
};
