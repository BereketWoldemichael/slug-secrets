/* Slug Secrets: the guided tour, and the short how-tos on bigger pages. Always optional.
   It points at the real page: the bright spot is a real hole, so whatever is inside still works, and the Help tab stays lit and tappable the whole time.
   Saved in this browser only: 'tour' (seen, skip or done) and 'mini' (which how-tos were already offered). Adding a step? Add one line below. */
window.SSTour = X => {
  const { ic, esc, slug, store, go, toast, $, count } = X;
  const nav = k => `#bottomnav [data-nav=${k}],#topnav [data-nav=${k}]`;
  const MAIN = [
    ['#homeSearch', 'Ask Slug', 'Ask anything about UCSC in your own words. Typos are fine.'],
    ['#v-home .short6', 'Your shortcuts', 'Your everyday stuff, one tap away. You can swap these in My UCSC.'],
    ['#v-home .puton', 'Picked for you', () => X.personal() ? 'Good finds based on what you told me you want.' : 'Good finds to start with. Tell me your interests and these become yours.'],
    ['#v-home [aria-labelledby=liveh]', 'Live at UCSC', 'Weather, dining, library hours and events, all at a glance.'],
    [nav('explore'), 'Explore', 'Find places, people, clubs and something new to try.'],
    [nav('money'), 'Money', 'Scholarships, free stuff, student discounts and help with costs.'],
    [nav('me'), 'My UCSC', 'What needs you today, your goals and everything you saved. Only on this device.'],
    [nav('help'), 'Help', 'When something goes wrong, start here. In an emergency, call 911.'],
    ['#v-home .allbtn', 'See everything', () => `All ${count()} features in one organized list. Come back whenever you’re curious.`]
  ];
  // id, page it belongs to, the one-line tip, then the steps
  const MINI = {
    parking: ['parking', /^parking$/, 'Pick your permit and time, and I’ll show where you can legally park. The posted sign always wins.', [
      ['.pkchips', 'When?', 'Pick when you’re parking. Rules change by day and hour.'], ['.pkform .pkgrid', 'Where, and with what?', 'Add where you’re headed and your permit, or leave it on No permit.'], ['#pkWrap', 'Read the map', 'Tap a lot to see its rules. The sign at the lot always wins.']]],
    map: ['map', /^map$/, 'Tap Food, Study or any other button to choose which pins show.', [
      ['#mpForm', 'Find a place', 'Type a building or a room, like “Soc Sci 2”.'], ['.mapchips', 'Pick what shows', 'Turn on food, buses, study spots and more.'], ['.maptools', 'Close by', 'See what’s nearest, what’s open and accessible routes.']]],
    opps: ['opps', /^opps$/, 'Scholarships, research, jobs and programs in one list. You can track the ones you want.', [
      ['.kform', 'Make it about you', 'Pick your year, or search a word like “travel”.'], ['#v-more .chips', 'Pick a type', 'Money, research, jobs, study away. Your tracker is in here too.'], ['#kol .kopp', 'Open one', 'See who can get it and how to apply. Set a status to track it.']]],
    passport: ['passport', /^passport$/, 'Do something small, then check it off. It’s just for you.', [
      ['.passg', 'Pick an adventure', 'Open one that sounds fun and check off what you’ve done.'], ['.passtop', 'Watch it grow', 'Your stamps add up here. Nobody else can see them.']]],
    day: ['day', /^day$/, 'Add your classes once. Then this page shows your day, your walks and where to eat.', [
      ['#dyE', 'Add your classes', 'Do this once. It stays on this device.'], ['.daygrid', 'Then just check in', 'Classes, deadlines, food and one good find, every day.']]],
    tools: ['tool/gpa', /^tool(\/|$)|^plan\/tools$/, 'Quick answers for grades, rent and paychecks. Nothing you type is saved.', [
      ['#pBody .seg', 'Pick a calculator', 'Grades, paychecks, rent, budget or countdowns.'], ['#toolBox', 'Type your numbers', 'The answer updates as you go. Nothing here is saved.']]],
    me: ['me', /^me$/, 'This page is yours. It starts with what needs you today.', [
      ['#meToday', 'Today', 'The one thing worth doing first. Classes and deadlines you add show up here.'], ['#me-saved summary', 'Your saved things', 'Tap the star on anything and it waits for you here.'], ['#me-settings summary', 'Make it look like you', 'Change your home shortcuts, pick a banner or back up your stuff.']]]
  };
  const st = () => store.get('tour', null), save = s => store.set('tour', { s, at: new Date().toISOString().slice(0, 10) });
  const HELPISH = /^#?(help|sos|friend|lost)/, root = h => (h || '').replace(/^#/, '').split('/')[0] || 'home';
  const calm = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const shown = s => { const l = [...document.querySelectorAll(s)]; return l.find(e => e.getClientRects().length) || l[0] || null; };

  let on = null, el = null, back = null; // on: { steps, i, mini, page, cur, t0, moved, miss }
  function build() {
    el = document.createElement('div'); el.className = 'tour'; el.id = 'tour'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', on.mini ? 'How this works' : 'Guided tour'); el.setAttribute('aria-describedby', 'trText');
    el.innerHTML = `<div class="tr-dim" aria-hidden="true"></div><div class="tr-ring" aria-hidden="true"></div><div class="tr-b"><div class="tr-top">${slug('slug tr-slug', '', 'yay')}<div id="trText" aria-live="polite"><b id="trT"></b><p id="trP"></p></div></div>
      <div class="tr-f"><button type="button" class="linkbtn" id="trS">Skip</button><span class="tr-dots" role="img" id="trD"></span><button type="button" class="btn ghost small" id="trB">Back</button><button type="button" class="btn gold small" id="trN">Next</button></div></div>`;
    document.body.appendChild(el); $('trS').onclick = () => end('skip'); $('trB').onclick = () => step(on.i - 1, -1); $('trN').onclick = () => step(on.i + 1, 1);
  }
  function begin(steps, i, mini, page) {
    end(null, true); back = document.activeElement; on = { steps, i: 0, mini, page, cur: null }; build(); step(i, 1); $('trN').focus({ preventScroll: true }); paint(); requestAnimationFrame(frame);
  }
  function step(i, dir) {
    if (!on) return; if (i >= on.steps.length) return end('done'); if (i < 0) return;
    on.i = i; on.dir = dir; on.t0 = Date.now(); on.moved = 0; on.wait = false;
    const [, t, p] = on.steps[i], n = on.steps.length, last = i === n - 1;
    $('trT').textContent = t; $('trP').textContent = typeof p === 'function' ? p() : p; $('trN').textContent = last ? 'Finish' : 'Next';
    if (!i && document.activeElement === $('trB')) $('trN').focus({ preventScroll: true }); $('trB').hidden = !i; $('trS').style.visibility = last ? 'hidden' : '';
    $('trD').setAttribute('aria-label', `Step ${i + 1} of ${n}`); $('trD').innerHTML = on.steps.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'was' : ''}"></i>`).join('');
    bring();
  }
  const band = () => { const g = $('gbar'), t = (g && !g.hidden && g.getClientRects().length ? g : document.querySelector('.top')).getBoundingClientRect().bottom, b = $('bottomnav'), bt = b.getClientRects().length ? b.getBoundingClientRect().top : innerHeight; return [Math.max(0, t), bt]; };
  const fixed = t => !!t.closest('#bottomnav,#topnav');
  function bring() { // scroll so the thing and the bubble both fit
    const t = shown(on.steps[on.i][0]); if (!t || fixed(t)) return; const [a, b] = band(), r = t.getBoundingClientRect(), bh = el.querySelector('.tr-b').offsetHeight, room = b - a, need = Math.min(r.height, room - bh - 36) + bh + 30;
    const want = a + Math.max(12, (room - need) / 2); if (Math.abs(r.top - want) > 6) try { window.scrollBy({ top: r.top - want, behavior: calm() || (last && Date.now() - last > 250) || !last && on.i ? 'auto' : 'smooth' }); } catch (e) { /* old browser: the page just stays where it is */ }
  }
  const rr = (x, y, w, h, q) => `M${x + q} ${y}H${x + w - q}A${q} ${q} 0 0 1 ${x + w} ${y + q}V${y + h - q}A${q} ${q} 0 0 1 ${x + w - q} ${y + h}H${x + q}A${q} ${q} 0 0 1 ${x} ${y + h - q}V${y + q}A${q} ${q} 0 0 1 ${x + q} ${y}Z`;
  const typing = () => { const a = document.activeElement; return a && !el.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName); };
  let last = 0; // when the browser last drew a frame for us
  function frame() { if (!on) return; requestAnimationFrame(frame); last = Date.now(); paint(); }
  setInterval(() => { if (on && Date.now() - last > 250) paint(); }, 200); // a paused or very slow page still gets the opening for Help
  function paint() {
    if (!on || !el) return;
    const away = !$('onboard').hidden || typing(); if (el.hidden !== away) { el.hidden = away; on.cur = null; if (!away && !el.contains(document.activeElement)) $('trN').focus({ preventScroll: true }); } if (away) return;
    const t = shown(on.steps[on.i][0]), age = Date.now() - on.t0;
    if (!t || !t.getClientRects().length) { el.classList.add('tr-wait'); if (age > 4000) step(on.i + (on.dir < 0 && on.i ? -1 : 1), on.dir); return; } // still loading, or not on this screen
    el.classList.remove('tr-wait');
    const vw = document.documentElement.clientWidth, vh = innerHeight, [a, b] = band(), bub = el.querySelector('.tr-b'), bw = bub.offsetWidth, bh = bub.offsetHeight, q = t.getBoundingClientRect(), fx = fixed(t), pad = fx ? 0 : 7;
    if (!fx && !on.moved && age > 700) { on.moved = 1; if (q.top < a - 8 || q.top > b - 90) bring(); } // the page moved while loading
    let x = Math.max(4, q.left - pad), y = q.top - pad, w = Math.min(vw - 4, q.right + pad) - x, h = q.height + pad * 2;
    if (!fx) { const y2 = Math.min(b - 6, y + h); y = Math.max(a + 4, y); h = Math.max(24, Math.min(y2 - y, Math.max(40, b - a - bh - 34))); }
    let by = y + h + 14, up = false; if (by + bh > (fx ? vh : b) - 4) { by = y - bh - 14; up = true; } if (by < 4 || by + bh > vh - 4 || (!fx && (q.bottom < a || q.top > b))) { by = b - bh - 8; up = null; } // scrolled away: the bubble waits at the bottom, always in reach
    const cx = x + w / 2, bx = Math.max(10, Math.min(vw - bw - 10, cx - bw / 2)), to = [x, y, w, h, bx, by], c = on.cur, k = !c || calm() || Date.now() - last > 250 ? 1 : .24;
    const now = c ? c.map((v, i) => Math.abs(to[i] - v) < .6 ? to[i] : v + (to[i] - v) * k) : to, key = now.join() + vw + vh + up; if (on.key === key && c) return; on.key = key; on.cur = now;
    const [X1, Y1, W1, H1, BX, BY] = now, rad = Math.min(14, W1 / 2, H1 / 2), hp = shown('#bottomnav .help,#topnav .help'), hr = hp && hp.getBoundingClientRect(), over = !hr || !hr.width || !(hr.right <= X1 + 2 || hr.left >= X1 + W1 - 2 || hr.bottom < Y1 || hr.top > Y1 + H1);
    const path = `path(evenodd,"M0 0H${vw + 20}V${vh + 200}H0Z${rr(X1, Y1, W1, H1, rad)}${over ? '' : rr(hr.left, hr.top, hr.width, hr.height, 10)}")`, dim = el.querySelector('.tr-dim'), ring = el.querySelector('.tr-ring');
    dim.style.clipPath = path; dim.style.pointerEvents = dim.style.clipPath ? 'auto' : 'none'; /* no opening, no blocking */ ring.style.cssText = `transform:translate(${X1}px,${Y1}px);width:${W1}px;height:${H1}px;border-radius:${rad}px`;
    bub.style.transform = `translate(${BX}px,${BY}px)`; bub.dataset.up = up === null ? 'none' : up ? 'down' : 'up'; bub.style.setProperty('--ax', Math.max(22, Math.min(bw - 22, X1 + W1 / 2 - BX)) + 'px');
  }
  function end(how, quiet) {
    unchip(); if (!on) return; const o = on; on = null; el.remove(); el = null; if (o.mini || quiet) { if (!quiet) refocus(); return; }
    save(how || 'skip'); X.done(how); refocus(); if (how === 'done') { window.scrollTo?.({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); toast('That’s the tour. It’s in My UCSC if you want it again.'); }
  }
  function refocus() { const b = back; back = null; if (b && b !== document.body && document.contains(b) && b.getClientRects().length) return b.focus({ preventScroll: true }); const h = document.querySelector('.view:not([hidden]) h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }

  /* They tapped something in the spotlight and went there. Good. Leave a small way back, but never on a help page. */
  let chip = null;
  const unchip = () => { chip?.el.remove(); chip = null; };
  const urgent = () => HELPISH.test(location.hash.slice(1)) || [...document.querySelectorAll('.view:not([hidden]) .crisis,.view:not([hidden]) a[href="tel:911"],.view:not([hidden]) a[href^="tel:988"]')].length > 0;
  function moved() {
    if (on) { if (root(location.hash) === on.page) return; const o = on; end(null, true); if (o.mini) return; save('skip'); if (urgent()) return; const next = o.i + 1; if (next >= MAIN.length) { save('done'); return; }
      const d = document.createElement('div'); d.className = 'tr-chip'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Tour paused'); d.innerHTML = `<button type="button" class="btn gold small">Back to the tour (${next + 1} of ${MAIN.length})</button><button type="button" class="iconbtn sm" aria-label="End the tour">${ic('x')}</button>`; document.body.appendChild(d); chip = { el: d, n: 0 };
      d.children[0].onclick = () => start(next); d.children[1].onclick = unchip; return; }
    if (chip && (urgent() || ++chip.n > 3)) unchip(); // looked around on their own, so let them
  }
  addEventListener('hashchange', () => setTimeout(moved, 0));
  document.addEventListener('keydown', e => {
    if (!on || el.hidden) return; const k = e.key;
    if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); return end('skip'); }
    if (typing()) return; if (k === 'ArrowRight') { e.preventDefault(); return step(on.i + 1, 1); } if (k === 'ArrowLeft') { e.preventDefault(); return step(on.i - 1, -1); }
    if (k !== 'Tab') return; const f = 'a[href],button,input,select,textarea,summary', can = x => !x.hidden && !x.disabled && x.getClientRects().length && x.style.visibility !== 'hidden', t = shown(on.steps[on.i][0]); // Tab goes around the bubble and the thing it points at
    const l = [...el.querySelectorAll('button'), ...(t ? (t.matches(f) ? [t] : [...t.querySelectorAll(f)]) : [])].filter(can); if (!l.length) return; const at = l.indexOf(document.activeElement); e.preventDefault(); l[(at + (e.shiftKey ? -1 : 1) + l.length) % l.length].focus({ preventScroll: true });
  }, true);

  function start(i = 0) { const home = root(location.hash) === 'home'; if (!home) go('home'); setTimeout(() => begin(MAIN, i, false, 'home'), home ? 0 : 80); }
  function mini(id) { const m = MINI[id]; if (!m) return; begin(m[3], 0, true, root(m[0])); }
  /* asked once, right after the welcome is finished or skipped */
  function offer() {
    { if (st() || on || /* right away, so it never lands under a tap */ root(location.hash) !== 'home' || !$('onboard').hidden || urgent() || typingAny()) return; save('seen'); inv = false;
      X.sheet(`<div class="trw"><div class="wl-hi">${slug('slug wl-slug', '', 'yay')}</div><p>Hey, welcome to Slug Secrets! Let me show you around. There’s a lot here that most students don’t even know exists.</p><div class="row"><button type="button" class="btn gold big" id="trGo">Show me around</button><button type="button" class="btn ghost" id="trNo">I’ll explore myself</button></div><p class="mut small">Under a minute. Stop whenever you want.</p></div>`, 'Want a quick tour?');
      $('trGo').onclick = () => { X.close(); start(); }; $('trNo').onclick = () => { save('skip'); X.close(); }; $('trGo').focus({ preventScroll: true }); }
  }
  const typingAny = () => /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '');
  /* people who were here before the tour existed get one small card, on one visit */
  let inv = null;
  const invite = brandNew => { if (inv === null) { inv = !st() && !brandNew; if (inv) save('seen'); } return inv ? `<div class="tourcard tr-inv" id="trCard">${slug('slug tour-mini', '', 'yay')}<p><b>New: I can show you around.</b> See where everything is in under a minute.</p><button type="button" class="btn small gold" data-tour>Show me</button><button type="button" class="iconbtn sm" id="trHide" aria-label="Hide this">${ic('x')}</button></div>` : ''; };
  const wire = () => { if ($('trHide')) $('trHide').onclick = () => { inv = false; save('skip'); $('trCard').remove(); $('trLink')?.focus(); }; };
  document.addEventListener('click', e => { if (!e.target.closest?.('[data-tour]')) return; e.preventDefault(); if (inv) { inv = false; $('trCard')?.remove(); } if (!$('onboard').hidden) X.close(); start(); });
  /* the tip on a bigger page, the first time it opens */
  function tip(h, box) {
    const hit = Object.entries(MINI).find(([, m]) => m[1].test(h)), seen = store.get('mini', {}); if (!hit || on || chip || seen[hit[0]]) return false; store.set('mini', { ...seen, [hit[0]]: 1 });
    box.innerHTML = `${slug('slug tour-mini')}<p>${esc(hit[1][2])}</p><span class="tr-tipb"><button type="button" class="btn small gold">Show me how</button><button type="button" class="btn small ghost">Got it</button></span>`; box.hidden = false; const [a, b] = box.querySelectorAll('button'); a.onclick = () => { box.hidden = true; mini(hit[0]); }; b.onclick = () => { box.hidden = true; }; return true;
  }
  /* #tour and #tour/parking open it from a link, from search and from See everything. Returns the page to show underneath. */
  function route(h) { const m = /^#tour(?:\/([a-z]+))?$/.exec(h); if (!m) return null; const k = MINI[m[1]] ? m[1] : null; setTimeout(() => k ? mini(k) : start(), 120); return '#' + (k ? MINI[k][0] : 'home'); }

  /* ---------- finding it by search, typos included ---------- */
  const SAY = ['onboarding', 'onboard', 'tutorial', 'walkthrough', 'walk through', 'walkthru', 'tours', 'getting started', 'get started', 'show me around', 'how to use', 'guided tour', 'take a tour', 'take the tour', 'site tour', 'website tour', 'app tour', 'tour', 'quick tour', 'how does this work', 'how this works', 'how do i use this', 'how to use this', 'how to use slug secrets', 'how to use this app', 'how to use the app', 'how to use this website', 'how to use the website', 'how it works', 'instructions', 'user guide', 'walk me through', 'give me a tour', 'tour guide'];
  const NOT = ['tutoring', 'tutor', 'tutors', 'tour bus', 'campus tour', 'hour', 'four', 'your', 'court', 'instructor', 'instructors', 'boarding', 'construction'];
  const dist = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
  function asked(q) {
    let s = String(q || '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(); if (!s || s.length > 60) return null;
    const m = /^(?:how (?:do|can|to) (?:i |you )?use|how does|tutorial for|help with using) (?:the |this |my )?(parking finder|parking map|campus map|map|opportunity finder|adventure passport|passport|my day|calculators?|gpa calculator|my ucsc|personalization)(?: work)?$/.exec(s); if (m) { const w = m[1]; return /park/.test(w) ? 'parking' : /map/.test(w) ? 'map' : /opp/.test(w) ? 'opps' : /pass/.test(w) ? 'passport' : /day/.test(w) ? 'day' : /calc/.test(w) ? 'tools' : 'me'; }
    s = s.replace(/^(?:can you |could you |please |pls |i want (?:a|the|to see the) |is there an? |start (?:the |a )?|open (?:the )?|show me (?:the |a )(?=tut|onb|walk|tour))/, '').replace(/ (?:please|pls|again|for (?:the |this )?(?:app|site|website|slug secrets))$/, ''); if (SAY.includes(s)) return 'main'; if (NOT.includes(s)) return null;
    if (/^how (?:do|can|to|does|should) (?:i |you |we )?(?:use|navigate|work) (?:this|teh|the|slug secrets)(?: (?:app|site|website|web site|thing|page|slug secrets))?$/.test(s)) return 'main'; // “how…” is never guessed at: one letter off can be a very different question
    if (s.length < 6) return null; const lim = s.length < 8 ? 1 : 2, best = l => Math.min(...l.map(x => Math.abs(x.length - s.length) > lim ? 9 : dist(s, x))), d = best(SAY.filter(x => x.length > 5 && !/^how/.test(x))); return d <= lim && d < best(NOT) ? 'main' : null;
  }
  const answer = q => { const k = asked(q); if (!k) return null; return k === 'main' ? { id: 'tour', t: 'Let me show you around', say: 'A quick tour of where everything is. Under a minute, and you can stop anytime.', a: [['Show me around', 'tour'], ['See everything', 'all']], score: 9 } : { id: 'tour', t: 'Here’s how it works', say: MINI[k][2], a: [['Show me how', 'tour/' + k]], score: 9 }; };
  return { MAIN, MINI, start, mini, offer, invite, wire, tip, route, answer, asked, active: () => !!on };
};
