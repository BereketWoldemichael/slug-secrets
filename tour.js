/* Slug Secrets: the guided tour, and the short how-tos on bigger pages. Always optional.
   It points at the real page: the bright spot is a real hole, so whatever is inside still works, and the Help tab stays lit and tappable the whole time.
   Saved in this browser only: 'tour' (seen, skip or done) and 'mini' (which how-tos were already offered). Adding a step? Add one line below. */
window.SSTour = X => {
  const { ic, esc, slug, store, go, toast, $, count } = X;
  const nav = k => `#bottomnav [data-nav=${k}],#topnav [data-nav=${k}]`;
  // a stop: what to light up, a title, a short line, and the page it's on (home unless it says). If the thing isn't on the page, the tour moves on
  const pg = '#v-more .pagehead', TOURS = {
    quick: ['The 30-second tour', 'The few things you’ll use every week', [
      ['#homeSearch', 'Ask Slug', 'Ask anything about UCSC in your own words. Typos are fine.'],
      ['#slgBtn', 'This is Slug', 'Tap it whenever you’ve got a minute. It always knows something you don’t.'],
      ['#v-home .dreamh', 'Say the dream out loud', 'Any dream, any major. I’ll show you how to start it here.'],
      ['#v-home .trail', 'Your shortcuts', 'Your everyday stuff, one tap away. You can swap these in My UCSC.'],
      ['#v-home .finds', 'Let me put you on', () => X.personal() ? 'Good finds based on what you told me you want.' : 'Good finds to start with. Tell me your interests and these become yours.'],
      [nav('me'), 'My UCSC', 'What needs you today, your goals and everything you saved. Only on this device.'],
      [nav('help'), 'Help', 'When something goes wrong, start here. In an emergency, call 911.'],
      ['#v-home .allbtn', 'See everything', () => `All ${count()} features in one organized list. Come back whenever you’re curious.`]]],
    dream: ['Help me go after my dreams', 'Pick more than one. We’ll make them fit together', [
      [pg, 'What do you want to become?', 'Say it like you’d say it to a friend. I’ll ask if I’m not sure what you mean.', 'dream'], ['#v-more .drtiles,#v-more .drcat', 'Keep more than one', 'Keep up to eight. Each one gets its own road, and I’ll show where they meet.', 'dream'], ['#v-more .nextmove', 'Always three next moves', 'Check one off and the next one shows up.', 'dream/artist'], ['#v-more .drseg', 'One stage at a time', 'Today, this month, before you graduate and after.', 'dream/artist'], ['#mpForm', 'Where it happens', 'The map can show the studios, labs and stages for your dream.', 'map/for/artist']]],
    ahead: ['Get ahead in school', 'Graduate earlier, earn credit, skip the surprises', [
      ['#v-more .nextmove', 'What I’d do this week', 'Three things, based on your year.', 'getahead'], ['#gaF', 'When could I graduate?', 'Put in what’s left and compare six ways to finish.', 'getahead/plan'], ['#v-more .msec', 'Ways to earn credit', 'Community college, UC Online, exams, research and more.', 'getahead/credit'], ['#gaS', 'What it really saves', 'Sometimes thousands. Sometimes nothing. Use your own numbers.', 'getahead/save'], [pg, 'Find out before everyone else', 'The things most people learn in senior year.', 'getahead/early']]],
    career: ['Prepare for a career', 'Playbooks, real deadlines and how to get hired', [
      [pg, 'Career playbooks', 'Every major has one: skills, places to look, and what to do first.', 'gameplan'], ['.kform', 'What’s open right now', 'Internships, research and programs with dates I’ve checked.', 'opps'], [pg, 'No experience yet?', 'How to build something worth showing from nothing.', 'proof'], [pg, 'Not hearing back?', 'Find out which part is stuck and fix that one.', 'stuck'], [pg, 'Know nobody?', 'Most people start there. Here’s what to send.', 'network']]],
    money: ['Save money', 'Free things, grants and what not to buy', [
      ['#buyForm', 'Check before you buy', 'Type what you’re about to buy. UCSC might lend it or give it to you.', 'explore/buy'], ['#v-money h1,#v-money h2', 'Money you can apply for', 'Answer a few questions and see what fits.', 'money/finder'], ['#v-money h1,#v-money h2', 'Student discounts', 'Software, music, transit and more.', 'money/perks'], [pg, 'Ways to make money', 'Campus jobs, paid research and first clients.', 'earn'], ['#gaS', 'The biggest bill', 'See what finishing a quarter early would change.', 'getahead/save']]],
    explore: ['Explore UCSC', 'Places, people and things to do', [
      ['#exBody,#v-explore h1', 'Explore', 'Places, clubs, classes and things worth trying.', 'explore'], ['#mpForm', 'The map', 'Find a building, food, a quiet spot or the nearest bus.', 'map'], [pg, 'Places people walk past', 'Real photos and how to get there.', 'hidden'], [pg, 'This week', 'What’s happening, mostly free.', 'week'], [pg, 'Find your people', 'Ways to meet people that aren’t weird.', 'friends']]],
    struggle: ['I’m having a hard time', 'Slow, short, and no fixing you', [
      [nav('help'), 'Help is always lit up', 'Every number you might need is one tap away. In an emergency, call 911.'], ['#homeSearch', 'Say it how it is', 'Type “I’m failing chem” or “I can’t pay rent.” Nobody sees it but you.'], [pg, 'Behind in class?', 'There’s almost always more you can do than it feels like.', 'behind'], [pg, 'One office for all of it', 'Slug Support can help with money, housing and the hard stuff in one talk.', 'r/slugsupport']]],
    doing: ['Help me actually do it', 'From “I should” to done', [
      ['#v-more .nextmove', 'One thing', 'Do it, save it or skip it. No streaks, no guilt.', 'next'], ['#v-more .drfit', 'What fits you', 'Answer what you want and I’ll sort what’s out there.', 'qualify'], ['#v-more .nextmove', 'Step by step', 'Anything here can walk you through it. Check things off and come back whenever.', 'start/r/aps'], ['#v-more .msec', 'A week that fits', 'The thing you love goes on the calendar too.', 'weekplan'], [pg, 'When it goes wrong', 'What to do first, who to call and what to say.', 'comeback']]],
    new: ['What’s new', 'The short version', [
      ['#hq', 'Ask it like you’d text a friend', 'Messy, misspelled, half a story. It gets you now.', 'home'], [pg, 'Straight answers', 'Ask what’s open, where to print, or where to study late. The answer’s right there.', 'search/' + encodeURIComponent('where can i study late')], [pg, 'A plan, not a pep talk', 'What to do today, this week, and if it doesn’t work.', 'do/broke'], [pg, 'What can I afford?', 'Put in a number. See campus and off campus side by side.', 'afford']]]
  };
  TOURS.all = ['Show me everything', 'The whole place, one stop each. About two minutes', [
    ...TOURS.quick[2].slice(0, 4), ['#v-home [aria-labelledby=liveh]', 'Live at UCSC', 'Weather, dining, library hours and events, all at a glance.'], TOURS.dream[2][2], TOURS.ahead[2][0], TOURS.ahead[2][1], TOURS.career[2][0], TOURS.career[2][1], TOURS.explore[2][0], TOURS.explore[2][1], TOURS.money[2][0], TOURS.money[2][1], [nav('me'), 'My UCSC', 'Your goals, dates and saved things. Only on this device.'], TOURS.quick[2][5], TOURS.quick[2][6]]];
  const ORDER = ['quick', 'all', 'ahead', 'career', 'money', 'explore', 'dream', 'doing', 'struggle'], MAIN = TOURS.quick[2], NEWS = '35';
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
      ['#meToday', 'Today', 'The one thing worth doing first. Classes and deadlines you add show up here.'], ['.metabs a[href="#me/saved"]', 'Your saved things', 'Tap the star on anything and it waits for you here.'], ['.mhead .iconbtn', 'Make it look like you', 'Change your home shortcuts, pick a banner or back up your stuff.']]]
  };
  const st = () => store.get('tour', null), save = (s, k, i) => store.set('tour', { s, at: new Date().toISOString().slice(0, 10), ...(k && i ? { k, i } : {}) });
  const HELPISH = /^#?(help|sos|friend|lost)/, root = h => (h || '').replace(/^#/, '').split('/')[0] || 'home';
  const calm = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const shown = s => { const l = [...document.querySelectorAll(s)]; return l.find(e => e.getClientRects().length) || l[0] || null; };

  let on = null, el = null, back = null; // on: { steps, i, mini, page, cur, t0, moved, miss }
  function build() {
    el = document.createElement('div'); el.className = 'tour'; el.id = 'tour'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', on.mini ? 'How this works' : 'Guided tour'); el.setAttribute('aria-describedby', 'trText');
    el.innerHTML = `<div class="tr-dim" aria-hidden="true"></div><div class="tr-ring" aria-hidden="true"></div><div class="tr-b"><div class="tr-top">${slug('slug tr-slug', '', 'yay')}<div id="trText" aria-live="polite"><b id="trT"></b><p id="trP"></p></div></div>
      <div class="tr-f"><button type="button" class="linkbtn" id="trS">Skip</button><span class="tr-dots" role="img" id="trD"></span><span class="tr-n" id="trC" aria-hidden="true"></span><button type="button" class="btn ghost small" id="trB">Back</button><button type="button" class="btn gold small" id="trN">Next</button></div></div>`;
    document.body.appendChild(el); $('trS').onclick = () => end('skip'); $('trB').onclick = () => step(on.i - 1, -1); $('trN').onclick = () => step(on.i + 1, 1);
  }
  function begin(steps, i, mini, page, kind) {
    end(null, true); back = document.activeElement; on = { steps, i: 0, mini, page, home: page, kind, cur: null }; build(); step(i, 1); $('trN').focus({ preventScroll: true }); paint(); requestAnimationFrame(frame);
  }
  function step(i, dir) {
    if (!on) return; if (i >= on.steps.length) return end('done'); if (i < 0) return;
    on.i = i; on.dir = dir; on.t0 = Date.now(); on.moved = 0; on.wait = false;
    const [, t, p, u] = on.steps[i], n = on.steps.length, last = i === n - 1, want = on.mini ? '' : u || on.home; if (want && (location.hash.slice(1) || 'home') !== want) { on.page = root(want); on.cur = null; go(want); }
    $('trT').textContent = t; $('trP').textContent = typeof p === 'function' ? p() : p; $('trN').textContent = last ? 'Finish' : 'Next';
    if (!i && document.activeElement === $('trB')) $('trN').focus({ preventScroll: true }); $('trB').hidden = !i; $('trS').style.visibility = last ? 'hidden' : '';
    $('trC').textContent = n > 9 ? `${i + 1} of ${n}` : ''; $('trD').hidden = n > 9; $('trD').setAttribute('aria-label', `Step ${i + 1} of ${n}`); $('trD').innerHTML = on.steps.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'was' : ''}"></i>`).join('');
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
    how === 'done' ? save('done') : save('skip', o.kind, o.i); X.done(how); refocus(); if (how === 'done') { window.scrollTo?.({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); toast('That’s the tour. There are more in My UCSC.'); }
  }
  function refocus() { const b = back; back = null; if (b && b !== document.body && document.contains(b) && b.getClientRects().length) return b.focus({ preventScroll: true }); const h = document.querySelector('.view:not([hidden]) h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }

  /* They tapped something in the spotlight and went there. Good. Leave a small way back, but never on a help page. */
  let chip = null;
  const unchip = () => { chip?.el.remove(); chip = null; };
  const urgent = () => HELPISH.test(location.hash.slice(1)) || [...document.querySelectorAll('.view:not([hidden]) .crisis,.view:not([hidden]) a[href="tel:911"],.view:not([hidden]) a[href^="tel:988"]')].length > 0;
  function moved() {
    if (on) { if (root(location.hash) === on.page) return; const o = on; end(null, true); if (o.mini) return; const next = o.i + 1; save('skip', o.kind, Math.min(next, o.steps.length - 1)); if (urgent()) return; if (next >= o.steps.length) { save('done'); return; }
      const d = document.createElement('div'); d.className = 'tr-chip'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Tour paused'); d.innerHTML = `<button type="button" class="btn gold small">Back to the tour (${next + 1} of ${o.steps.length})</button><button type="button" class="iconbtn sm" aria-label="End the tour">${ic('x')}</button>`; document.body.appendChild(d); const mo = new MutationObserver(() => { if (!chip || chip.el !== d) return mo.disconnect(); if (urgent()) { mo.disconnect(); unchip(); } }); mo.observe(document.querySelector('main'), { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] }); chip = { el: d, n: 0 }; if (urgent()) unchip(); // search answers can arrive a moment later, and help always wins
     
      d.children[0].onclick = () => start(next, o.kind); d.children[1].onclick = unchip; return; }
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

  function start(i = 0, k = 'quick') { const t = TOURS[k] || TOURS.quick, u = t[2][i][3] || 'home', here = (location.hash.slice(1) || 'home') === u; if (!here) go(u); setTimeout(() => { if (!urgent() && (here || (location.hash.slice(1) || 'home') === u)) begin(t[2], i, false, 'home', k); }, here ? 0 : 80); } // they may have gone for help in the meantime
  /* pick a tour, or pick up where you left off. Opens from Home, My UCSC, About, See everything and search */
  function choose() {
    const s = st(), left = s && s.k && TOURS[s.k] && s.i > 0 && s.i < TOURS[s.k][2].length ? s : null;
    X.sheet(`<div class="trw"><p>Short ones you can leave anytime. Need help right now? <button type="button" class="linkbtn" id="trH">Go straight to Help</button></p>${left ? `<button type="button" class="btn gold" id="trR">Keep going: ${esc(TOURS[left.k][0])}, stop ${left.i + 1}</button>` : ''}<div class="trl">${ORDER.map(k => `<button type="button" data-tr="${k}"><b>${esc(TOURS[k][0])}</b><small>${esc(TOURS[k][1])}</small></button>`).join('')}</div><p class="mlinks"><button type="button" class="linkbtn" data-tr="new">What’s new</button><a href="#me/settings">Personalize instead</a></p></div>`, 'Where should I take you?');
    $('trH').onclick = () => { X.close(); go('help'); }; const go1 = (i, k) => { X.close(); start(i, k); }; if ($('trR')) $('trR').onclick = () => go1(left.i, left.k); document.querySelectorAll('[data-tr]').forEach(b => { b.onclick = () => go1(0, b.dataset.tr); }); (document.querySelector('#trR,[data-tr]')).focus({ preventScroll: true });
  }
  function mini(id) { const m = MINI[id]; if (!m) return; begin(m[3], 0, true, root(m[0])); }
  /* asked once, right after the welcome is finished or skipped */
  function offer() {
    { if (st() || on || /* right away, so it never lands under a tap */ root(location.hash) !== 'home' || !$('onboard').hidden || urgent() || typingAny()) return; save('seen'); inv = false;
      X.sheet(`<div class="trw"><div class="wl-hi">${slug('slug wl-slug', '', 'yay')}</div><p>Hey, welcome to Slug Secrets. Think of me as that older Slug who wants to put you on to everything you wish someone told you sooner.</p><div class="row wrapx"><button type="button" class="btn gold big" id="trGo">Show me around</button><button type="button" class="btn ghost" id="trNo">I’ll explore myself</button></div><p class="mut small">Thirty seconds. Stop whenever you want. <button type="button" class="linkbtn" id="trMore">Pick a different tour</button></p></div>`, 'Want a quick tour?');
      $('trGo').onclick = () => { X.close(); start(); }; $('trNo').onclick = () => { save('skip'); X.close(); }; $('trMore').onclick = () => choose(); $('trGo').focus({ preventScroll: true }); }
  }
  const typingAny = () => /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '');
  /* people who were here before this version get one small card, on one visit. New people don't: it's all new to them */
  let inv = null;
  const invite = brandNew => { if (inv === null) { inv = !brandNew && store.get('news', '') !== NEWS; store.set('news', NEWS); if (inv && !st()) save('seen'); } return inv ? `<div class="tourcard tr-inv" id="trCard">${slug('slug tour-mini', '', 'yay')}<p><b>I learned some new things.</b> Tell me what’s going on and I’ll give you a plan for today, this week and this quarter.</p><button type="button" class="btn small gold" data-tour="new">Show me</button><button type="button" class="iconbtn sm" id="trHide" aria-label="Hide this">${ic('x')}</button></div>` : ''; };
  const wire = () => { if ($('trHide')) $('trHide').onclick = () => { inv = false; $('trCard').remove(); $('trLink')?.focus(); }; };
  document.addEventListener('click', e => { const tb = e.target.closest?.('[data-tour]'); if (!tb) return; e.preventDefault(); if (inv) { inv = false; $('trCard')?.remove(); } if (!$('onboard').hidden) X.close(); tb.dataset.tour ? start(0, tb.dataset.tour) : choose(); });
  /* the tip on a bigger page, the first time it opens */
  function tip(h, box) {
    const hit = Object.entries(MINI).find(([, m]) => m[1].test(h)), seen = store.get('mini', {}); if (!hit || on || chip || seen[hit[0]]) return false; store.set('mini', { ...seen, [hit[0]]: 1 });
    box.innerHTML = `${slug('slug tour-mini')}<p>${esc(hit[1][2])}</p><span class="tr-tipb"><button type="button" class="btn small gold">Show me how</button><button type="button" class="btn small ghost">Got it</button></span>`; box.hidden = false; const [a, b] = box.querySelectorAll('button'); a.onclick = () => { box.hidden = true; mini(hit[0]); }; b.onclick = () => { box.hidden = true; }; return true;
  }
  /* #tour and #tour/parking open it from a link, from search and from See everything. Returns the page to show underneath. */
  function route(h) { const m = /^#tour(?:\/([a-z]+))?$/.exec(h); if (!m) return null; const k = MINI[m[1]] ? m[1] : null, t = TOURS[m[1]] ? m[1] : null; const to = '#' + (k ? MINI[k][0] : t ? TOURS[t][2][0][3] || 'home' : 'home'); setTimeout(() => { if (urgent() || ![to, h].includes(location.hash || '#home')) return; k ? mini(k) : t ? start(0, t) : choose(); }, 120); return '#' + (k ? MINI[k][0] : t ? TOURS[t][2][0][3] || 'home' : 'home'); }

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
  const answer = q => { const k = asked(q); if (!k) return null; return k === 'main' ? { id: 'tour', t: 'Let me show you around', say: 'Thirty seconds, or pick one that fits what you need. You can stop anytime.', a: [['Show me around', 'tour/quick'], ['Pick a tour', 'tour'], ['What’s new', 'tour/new'], ['See everything', 'all']], score: 9 } : { id: 'tour', t: 'Here’s how it works', say: MINI[k][2], a: [['Show me how', 'tour/' + k]], score: 9 }; };
  return { MAIN, MINI, TOURS, ORDER, choose, start, mini, offer, invite, wire, tip, route, answer, asked, active: () => !!on };
};
