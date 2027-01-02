/* Slug Secrets: the slug itself. One original drawing, rigged by hand: the body is a soft shape that stretches and squeezes, the eyes sit on springs,
   and everything it does is built from those two things. It only moves while you can see it, it never covers anything, and it holds still if you ask. */
window.SSSlug = X => {
  const { store, esc } = X, $ = id => document.getElementById(id), PI = Math.PI, sin = Math.sin, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, f = n => Math.round(n * 10) / 10;
  const still = () => { if (!window.requestAnimationFrame) return true; try { return matchMedia('(prefers-reduced-motion: reduce)').matches || !!store.get('still', 0) || !!(navigator.connection && navigator.connection.saveData); } catch (e) { return true; } };
  /* ---------- the rig ---------- */
  const BODY = 'M18 98C10 98 8 90 16 86C30 80 52 82 70 80C84 78 92 70 96 58C100 44 112 34 126 36C140 38 148 50 146 64C144 80 134 92 118 97C100 102 60 100 18 98Z', FOOT = 'M22 97C60 99 98 100 118 96', MANT = 'M98 56C104 46 114 41 124 42C134 43 140 50 140 58', SPOTS = [[48, 88], [66, 86], [34, 91]];
  const warp = (d, D) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => { const p = D(+x, +y); return f(p[0]) + ' ' + f(p[1]); });
  function rig(btn) {
    const svg = btn.querySelector('svg'), q = s => svg.querySelector(s), el = { all: q('.sl-all'), body: q('.sl-body'), foot: q('.sl-foot'), mant: q('.sl-mant'), spots: svg.querySelectorAll('.sl-spot'), pack: q('.sl-pack'), face: q('.sl-face'), sl: svg.querySelectorAll('.sl-l path'), sr: svg.querySelectorAll('.sl-r path'), el: q('.sl-l .sl-eye'), er: q('.sl-r .sl-eye'), prop: q('.sl-prop'), mouth: q('.sl-mouth') };
    const s = { x: 0, dir: 1, flip: 1, S: 1, lift: 0, hop: 0, rot: 0, lean: 0, breathe: 1, blink: 0, shut: 0, look: [0, 0], wave: 0, beat: 0, droop: 0, tail: 0, t: 0, prop: '', smile: 0 };
    const tip = [{ x: 109, y: 12, vx: 0, vy: 0, r: [-11, -28] }, { x: 143, y: 14, vx: 0, vy: 0, r: [11, -28] }], own = [[120, 40], [132, 42]];
    const D = (x, y) => { // where any point of the drawing goes right now
      const u = clamp((x - 14) / 132, 0, 1), H = Math.pow(s.S, -.55) * (1 + s.breathe * .018 * sin(s.t * 1.7)), h = u > .55 ? (u - .55) / .45 : 0;
      return [14 + (x - 14) * s.S + h * h * s.lean * 9 + s.tail, 98 - (98 - y) * lerp(H, 1 + (H - 1) * .5, h) - h * h * s.lift * 10 + 1.1 * sin(u * 9 - s.t * 7) * s.ripple * (y < 92 ? 1 : 0) + h * s.droop * 7]; };
    s.ripple = 0;
    function draw(dt) {
      s.t += dt; el.body.setAttribute('d', warp(BODY, D)); el.foot.setAttribute('d', warp(FOOT, D)); el.mant.setAttribute('d', warp(MANT, D));
      SPOTS.forEach((p, i) => { const c = D(p[0], p[1]); el.spots[i].setAttribute('cx', f(c[0])); el.spots[i].setAttribute('cy', f(c[1])); });
      const a = D(56, 86), b = D(86, 80), c = D(71, 86); el.pack.setAttribute('transform', `translate(${f(c[0] - 71)} ${f(c[1] - 86)}) rotate(${f((Math.atan2(b[1] - a[1], b[0] - a[0]) + .197) * 57.3 * .7)} 71 86)`);
      const m = D(134, 66); el.face.setAttribute('transform', `translate(${f(m[0] - 134)} ${f(m[1] - 66)})`);
      tip.forEach((p, i) => { // the eyes hang on springs, so they lag a beat behind the head
        const o = D(own[i][0], own[i][1]), w = i ? s.wave : s.wave * .15, an = sin(s.t * (i ? 1.13 : .9) + i * 2) * .05 + s.look[0] * .16 + (i ? sin(s.t * 11) * .62 * w + .25 * w : 0) + s.droop * (i ? .75 : -.6) + s.beat * sin(s.t * 7.4) * .12, L = 1 - s.droop * .3, rx = (p.r[0] * Math.cos(an) - p.r[1] * sin(an)) * L, ry = (p.r[0] * sin(an) + p.r[1] * Math.cos(an)) * L - s.look[1] * -2;
        const tx = o[0] + rx, ty = o[1] + ry, k = 150, d = 13, n = Math.max(1, Math.ceil(dt / .012)), h = dt / n; for (let j = 0; j < n; j++) { p.vx += ((tx - p.x) * k - p.vx * d) * h; p.vy += ((ty - p.y) * k - p.vy * d) * h; p.x += p.vx * h; p.y += p.vy * h; }
        const d2 = `M${f(o[0])} ${f(o[1])}Q${f(o[0] + rx * .3 + (i ? 1 : -1))} ${f(o[1] + ry * .62)} ${f(p.x)} ${f(p.y)}`; (i ? el.sr : el.sl).forEach(z => z.setAttribute('d', d2));
        const e = i ? el.er : el.el; e.setAttribute('transform', `translate(${f(p.x)} ${f(p.y)}) scale(1 ${f(Math.max(.12, 1 - s.blink))})`); e.querySelector('.sl-pu').setAttribute('transform', `translate(${f(clamp(s.look[0], -1, 1) * 2.4 + .8)} ${f(clamp(s.look[1], -1, 1) * 2.2 + .4)})`); });
      svg.classList.toggle('shut', s.shut > .5);
      const top = D(104, 50); if (s.prop) el.prop.setAttribute('transform', s.prop === 'phones' ? `translate(${f(D(122, 60)[0] - 122)} ${f(D(122, 60)[1] - 60 + s.beat * Math.abs(sin(s.t * 7.4)) * -1.6)})` : `translate(${f(top[0] - 104)} ${f(top[1] - 50)}) rotate(${f(sin(s.t * 1.3) * 2.5)} 104 60) translate(104 62) scale(.7) translate(-104 -62)`);
      el.all.setAttribute('transform', `translate(90 ${f(98 - s.hop)}) scale(${f(s.flip * 100) / 100} 1) rotate(${f(s.rot)}) translate(-90 -98)`);
      btn.style.transform = `translate3d(${f(s.x)}px,0,0)`;
    }
    return { s, draw, svg };
  }
  const PROPS = {
    phones: '<path d="M106 50C106 26 138 26 141 50" fill="none" stroke="#1d2a3a" stroke-width="7" stroke-linecap="round"/><path d="M106 50C106 26 138 26 141 50" fill="none" stroke="#c8553d" stroke-width="3.6" stroke-linecap="round"/><rect x="99" y="46" width="14" height="22" rx="7" fill="#c8553d" stroke="#1d2a3a" stroke-width="3"/><rect x="102" y="50" width="4" height="13" rx="2" fill="#f2a18f"/>',
    umbrella: '<path d="M104 62V-8" stroke="#1d2a3a" stroke-width="5" stroke-linecap="round"/><path d="M48 2C52 -34 84 -50 104 -50C124 -50 156 -34 160 2C151 -6 140 -6 132 2C124 -6 112 -6 104 2C96 -6 84 -6 76 2C68 -6 57 -6 48 2Z" fill="#1f7a8c" stroke="#1d2a3a" stroke-width="3.4" stroke-linejoin="round"/><path d="M104 2C96 -6 84 -6 76 2C78 -24 92 -46 104 -50C116 -46 130 -24 132 2C124 -6 112 -6 104 2Z" fill="#f7c531" stroke="#1d2a3a" stroke-width="2.6" stroke-linejoin="round"/><path d="M104 -50V-56" stroke="#1d2a3a" stroke-width="4" stroke-linecap="round"/>'
  };
  const setProp = (r, p) => { if (r.s.prop === p) return; r.s.prop = p; const g = r.svg.querySelector('.sl-prop'); g.innerHTML = PROPS[p] || ''; g.removeAttribute('transform'); if (p) { g.classList.remove('in'); void g.getBoundingClientRect(); g.classList.add('in'); } };

  /* ---------- the one on Home ---------- */
  let hi = 0, R = null, btn = null, raf = 0, last = 0, seen = false, queue = [], cur = null, nextAt = 0, awakeT = 0, taps = 0, tapT = 0, io = null, ptr = null, bw = 98, moved = 0, slow = 0;
  const W = () => { const w = X.live('weather'), t = w && w.now && w.now.short || ''; return /rain|shower|drizzle|storm/i.test(t) ? 'rain' : /fog|haze|mist/i.test(t) ? 'fog' : ''; };
  const sleepy = () => { const m = X.min(); return (m >= 1380 || m < 420) && performance.now() > awakeT; };
  const range = () => { const h = btn.parentElement; return Math.max(0, h.clientWidth - btn.offsetWidth - (h.clientWidth > 640 ? 40 : 20)) * (h.clientWidth > 640 ? .42 : 1); };
  const home = () => btn.offsetLeft; // css puts it where it lives; x is how far it wandered from there
  const act = (ms, fn, end) => ({ ms, t: 0, fn, end });
  const go = a => { queue.push(...a); };
  const A = {
    blink: () => [act(170, (p, s) => { s.blink = sin(p * PI); }, s => { s.blink = 0; })],
    look: (x, y = 0, ms = 900) => [act(260, (p, s) => { s.look = [lerp(s.look[0], x, p), lerp(s.look[1], y, p)]; }), act(ms, () => {}), act(300, (p, s) => { s.look = [lerp(s.look[0], 0, p), lerp(s.look[1], 0, p)]; })],
    wave: () => [act(200, (p, s) => { s.wave = p; s.lift = ease(p); }), act(1100, (p, s) => { s.wave = 1; s.smile = 1; }), act(300, (p, s) => { s.wave = 1 - p; s.lift = 1 - ease(p); })],
    turn: d => [act(300, (p, s) => { const from = -d; s.flip = Math.abs(lerp(1, -1, ease(p))) < .16 ? .16 * (p < .5 ? from : d) : lerp(from, d, ease(p)); s.S = 1 - .12 * sin(p * PI); }, s => { s.flip = s.dir = d; s.S = 1; })],
    // One honest slug step: the head reaches while the tail holds, then the tail catches up while the head holds. Nothing slides.
    step: (d, px, ms) => [act(ms, (p, s) => { const a = .165, k = px / (132 * 2 * a), E = p < .5; s.S = lerp(1 - a, 1 + a, E ? ease(p * 2) : 1 - ease(p * 2 - 1)); s.ripple = 1; s.lean = E ? sin(p * 2 * PI) * .5 : 0; s.lift = E ? 0 : sin((p - .5) * 2 * PI) * .45; const unit = bw / 180, len = 132 * s.S * unit, L0 = 132 * (1 - a) * unit, L1 = 132 * (1 + a) * unit; const tail = E ? 0 : L1 - len; s.tail = 0; s.x = s.x0 + d * (tail); if (d < 0) s.x = s.x0 - tail; }, s => { s.x0 = s.x; s.ripple = 0; s.lean = s.lift = 0; })],
    crawl: to => { const out = [], unit = bw / 180, per = 132 * .33 * unit, d = to > R.s.x ? 1 : -1, n = clamp(Math.round(Math.abs(to - R.s.x) / per), 1, 9); if (R.s.dir !== d) out.push(...A.turn(d)); out.push(act(220, (p, s) => { s.S = lerp(1, .87, ease(p)); }, s => { s.x0 = s.x; })); for (let i = 0; i < n; i++) out.push(...A.step(d, per, 1050)); out.push(act(260, (p, s) => { s.S = lerp(.87, 1, ease(p)); })); return out; },
    hop: () => [act(150, (p, s) => { s.S = 1 + .12 * ease(p); s.lift = 0; }), act(420, (p, s) => { s.hop = sin(p * PI) * 20; s.S = 1.12 - .26 * sin(p * PI); s.wave = .6; }), act(260, (p, s) => { s.S = 1 + .1 * sin(p * PI); s.hop = 0; s.wave = .6 * (1 - p); })],
    flipover: () => [act(160, (p, s) => { s.S = 1 + .14 * ease(p); }), act(720, (p, s) => { s.hop = sin(p * PI) * 44; s.rot = -360 * ease(p); s.S = .9; }, s => { s.rot = 0; }), act(300, (p, s) => { s.S = 1 + .12 * sin(p * PI); s.hop = 0; })],
    yawn: () => [act(700, (p, s) => { s.S = 1 + .15 * ease(p); s.lift = ease(p); s.blink = ease(p) * .8; R.svg.classList.add('yawn'); }), act(500, () => {}), act(500, (p, s) => { s.S = 1.15 - .15 * ease(p); s.lift = 1 - ease(p); s.blink = .8 * (1 - p); }, s => { R.svg.classList.remove('yawn'); s.blink = 0; })],
    nod: () => [act(3600, (p, s) => { s.beat = Math.min(1, p * 8, (1 - p) * 8); s.lift = s.beat * (.35 + .35 * Math.abs(sin(s.t * 7.4))); }, s => { s.beat = s.lift = 0; })],
    doze: () => [act(900, (p, s) => { s.droop = ease(p); s.blink = ease(p); }, s => { s.shut = 1; s.blink = 0; s.droop = 1; R.svg.classList.add('zz'); })],
    wake: () => [act(60, (p, s) => { s.shut = 0; s.blink = 1; R.svg.classList.remove('zz'); }), act(520, (p, s) => { s.droop = 1 - ease(p); s.blink = 1 - p; s.S = 1 + .1 * sin(p * PI); }, s => { s.droop = s.blink = 0; s.S = 1; })]
  };
  function decide(now) { // once in a while, never while someone is typing or reading what it said
    const s = R.s, r = Math.random(), rain = W() === 'rain';
    if (sleepy()) { if (!s.shut) { setProp(R, ''); go(A.doze()); } nextAt = now + 6000; return; }
    if (s.shut) { go(A.wake()); nextAt = now + 2500; return; }
    if (rain) setProp(R, 'umbrella'); else if (s.prop === 'umbrella') setProp(R, '');
    if (document.activeElement && document.activeElement.id === 'hq' || !$('slgB').hidden || document.querySelector('.tour')) { go(A.blink()); nextAt = now + 4000; return; }
    if (r < .42) go(A.blink()); else if (r < .62) go([...A.look(r < .52 ? 1 : -1, r < .57 ? -.5 : .4), ...A.blink()]); else if (r < .84 || moved < 1) { const m = range(), to = s.x > m * .5 ? Math.random() * m * .35 : m * (.55 + Math.random() * .45); moved++; go([...A.look(to > s.x ? 1 : -1, 0, 300), ...A.crawl(to)]); } else if (r < .93 && !rain) { setProp(R, 'phones'); go([...A.nod(), ...A.blink(), act(1500, () => {}, () => setProp(R, ''))]); } else go(A.yawn());
    nextAt = now + 3200 + Math.random() * 6500;
  }
  function tick(now) {
    raf = 0; if (!btn || !btn.isConnected || !seen || document.hidden) return; const dt = Math.min(.08, (now - last) / 1000 || .016);
    if (!cur && !queue.length && now - last < 62 && !ptr) { raf = requestAnimationFrame(tick); return; } // resting: half speed
    last = now; if (!cur && queue.length) cur = queue.shift();
    if (cur) { cur.t += dt * 1000; const p = Math.min(1, cur.t / cur.ms); cur.fn(p, R.s); if (p >= 1) { if (cur.end) cur.end(R.s); cur = null; } } else if (now > nextAt) decide(now);
    if (ptr && !cur) { const b = btn.getBoundingClientRect(), dx = (ptr[0] - b.left - b.width * .7) / 160 * R.s.dir, dy = (ptr[1] - b.top) / 160; R.s.look = [lerp(R.s.look[0], clamp(dx, -1, 1), .12), lerp(R.s.look[1], clamp(dy, -1, 1), .12)]; }
    R.draw(dt); if (!still() && now - slow < 150000) raf = requestAnimationFrame(tick);
  }
  const wake = () => { slow = performance.now(); if (!raf && btn && seen && !still()) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  function mount() {
    const b = $('slgBtn'); if (!b) { btn = null; return; } if (b === btn) return; btn = b; bw = b.offsetWidth || 98; R = rig(b); queue = []; cur = null; seen = true; R.s.x0 = 0; slow = performance.now(); nextAt = performance.now() + 1800;
    const hero = b.parentElement; hero.dataset.wx = W(); b.onclick = tap;
    if (still()) { if (W() === 'rain') setProp(R, 'umbrella'); if (sleepy()) { R.s.shut = 1; R.s.droop = 1; R.svg.classList.add('zz'); } for (let i = 0; i < 40; i++) R.draw(.03); return; }
    if (sleepy()) { R.s.shut = R.s.droop = 1; R.svg.classList.add('zz'); } else if (!hi) { hi = 1; go([...A.look(1, -.3, 200), ...A.wave(), ...A.blink()]); }
    if (io) io.disconnect(); if (window.IntersectionObserver) { io = new IntersectionObserver(l => { seen = l[0].isIntersecting; hero.classList.toggle('rest', !seen); if (seen) wake(); }); io.observe(hero); }
    hero.onpointermove = e => { if (e.pointerType === 'mouse') { ptr = [e.clientX, e.clientY]; wake(); } }; hero.onpointerleave = () => { ptr = null; }; wake();
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); }); window.addEventListener('scroll', () => { if (seen) wake(); }, { passive: true });

  /* ---------- what it says. Everything here comes from pages already in the app ---------- */
  const pick = l => l[Math.floor(Math.random() * l.length)], mem = () => store.get('slgs', []);
  const OPEN = {
    res: ['Nobody told me this one either.', 'You’re already paying for this.', 'I’d use this if I had hands.', 'This one’s yours. Go get it.', 'People graduate without finding this.'],
    opp: ['This is open right now.', 'Somebody’s getting this. Might as well be you.', 'I read the whole page so you don’t have to.'],
    fact: ['Zero practical use. I love it.', 'Tell this to someone in line.', 'I was here for some of this. Slowly.', 'This one’s true. I checked.'],
    place: ['Go stand here once.', 'I’ve been crawling to this one since September.', 'Take the long way today.', 'Go see it before you graduate.'],
    tip: ['Learned this the slow way.', 'If I had a little sibling, I’d say this.', 'Small thing. Saves a headache.'],
    due: ['I’m slow. You can’t be.', 'Put this in your phone right now. I’ll wait.'],
    week: ['About this week.', 'Here’s what usually helps right about now.']
  };
  function thing() {
    const was = mem(), fresh = l => l.filter(x => x && !was.includes(x.k)), T = X.today(), n = store.get('slgn', 0), due = fresh(X.deadlines().filter(e => e.in >= 0 && e.in <= 7).map(e => ({ kind: 'due', k: 'd' + e.t, t: e.t, d: (e.in === 0 ? 'That’s today. ' : e.in === 1 ? 'That’s tomorrow. ' : `That’s in ${e.in} days. `) + e.x, a: [e.id ? 'r/' + e.id : 'money/dates', 'Show me'] })));
    const P = { week: () => fresh([{ kind: 'week', k: 'w' + X.week(), t: X.advice(), d: '', a: ['next', 'What should I do next?'] }]),
      res: () => fresh(X.have().map(h => ({ kind: 'res', k: 'r' + h[0], t: h[1], d: h[2] + '.', a: ['r/' + h[0], 'How to get it'] }))),
      place: () => fresh(X.places().map(p => ({ kind: 'place', k: 'p' + p.id, t: p.n, d: p.d.split(/(?<=\.) /)[0], a: ['hidden/' + p.id, 'How to get there'], f: p.f }))),
      fact: () => fresh(X.facts().map(q => ({ kind: 'fact', k: 'f' + q.t.slice(0, 24), t: q.t, d: '', a: [q.p ? 'hidden/' + q.p : 'history', q.p ? 'See where' : 'More UCSC stories'] }))),
      tip: () => fresh(X.tips().map(q => ({ kind: 'tip', k: 't' + q.t.slice(0, 24), t: q.t, d: '', a: q.to ? ['r/' + q.to, 'Show me'] : ['all', 'See everything'] }))),
      opp: () => fresh(X.opps().map(o => ({ kind: 'opp', k: 'o' + o.id, t: o.t, d: o.d, a: ['opps/' + o.k, 'Show me'] }))) };
    const order = ['week', 'res', 'fact', 'place', 'tip', 'opp', 'res', 'place', 'fact', 'tip']; if (due.length && n % 3 === 0) return due[0];
    for (let i = 0; i < order.length; i++) { const l = P[order[(n + i) % order.length]](); if (l.length) return pick(l); } store.set('slgs', []); return pick(P.res()) || pick(P.fact()); // heard them all: start over
  }
  const LBL = { res: 'You already have this', opp: 'Open now', fact: 'Did you know?', place: 'Go stand here', tip: 'From someone who’s been here', due: 'Coming up', week: 'This week' };
  function say(x, first) {
    const B = $('slgB'), late = X.min() < 300; store.set('slgs', [...mem(), x.k].slice(-120)); store.set('slgn', store.get('slgn', 0) + 1);
    B.innerHTML = `<div class="slgt" aria-live="polite"><p class="slgk">${esc(LBL[x.kind])}</p>${x.f ? `<span class="slgp">${X.img(x.f)}</span>` : ''}<p class="slgo">${esc(first || pick(OPEN[x.kind]))}</p><p class="slgm">${esc(x.t)}</p>${x.d ? `<p class="slgd">${esc(x.d)}</p>` : ''}</div><div class="row wrapx"><a class="btn small gold" href="#${esc(x.a[0])}">${esc(x.a[1])}</a><button type="button" class="btn small ghost" data-sl="more">Another one</button></div>${late ? '<p class="slgd">Can’t sleep because something’s wrong? <a href="#talk">Talk to someone</a>.</p>' : ''}<p class="slgf"><button type="button" class="linkbtn" data-sl="still">${store.get('still', 0) ? 'You can move again' : 'Hold still, please'}</button><button type="button" class="linkbtn" data-sl="shut">Close</button></p>`;
    const open = B.hidden; B.hidden = false; btn.setAttribute('aria-expanded', 'true'); if (open) { B.classList.remove('in'); void B.offsetWidth; B.classList.add('in'); } else { B.classList.remove('nu'); void B.offsetWidth; B.classList.add('nu'); } place();
  }
  const place = () => { const B = $('slgB'), b = btn.getBoundingClientRect(), p = B.getBoundingClientRect(); B.style.setProperty('--tip', clamp(b.left + b.width * .6 - p.left, 24, p.width - 24) + 'px'); };
  const shut = focus => { const B = $('slgB'); if (!B || B.hidden) return; B.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (focus) btn.focus({ preventScroll: true }); };
  function setStill(v) { store.set('still', v ? 1 : 0); document.documentElement.toggleAttribute('data-still', !!v); if (v) { cancelAnimationFrame(raf); raf = 0; queue = []; cur = null; } else wake(); }
  function tap() {
    const now = performance.now(); taps = now - tapT < 900 ? taps + 1 : 1; tapT = now; const B = $('slgB');
    if (taps === 5 && !still()) { queue = []; go(A.flipover()); wake(); X.egg('flip'); return; }
    if (!B.hidden) return taps > 1 ? 0 : shut();
    let first = ''; if (R.s.shut) { awakeT = now + 180000; if (still()) { R.s.shut = R.s.droop = 0; R.svg.classList.remove('zz'); R.draw(.5); } first = pick(['Mm? I’m up. I’m up.', 'You’re up late. Me too, now.', 'Five more minutes. Okay, fine.']); }
    if (!still()) { queue = []; go([...(R.s.shut ? A.wake() : []), ...(Math.random() < .5 ? A.hop() : A.wave()), ...A.blink()]); wake(); }
    say(thing(), first);
  }
  document.addEventListener('click', e => { const t = e.target.closest('[data-sl]'); if (t) { if (t.dataset.sl === 'more') { if (!still() && R) { queue = []; go([...A.look(pick([-1, 1]), -.5, 120), ...A.blink()]); wake(); } say(thing()); const m = $('slgB').querySelector('[data-sl=more]'); if (m) m.focus({ preventScroll: true }); } else if (t.dataset.sl === 'still') { setStill(!store.get('still', 0)); X.toast(store.get('still', 0) ? 'Okay. I’ll hold still.' : 'Stretching first.'); shut(1); } else shut(1); return; } if (btn && !e.target.closest('#slgB') && !btn.contains(e.target)) shut(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(1); });

  /* ---------- little ones hiding around the app. Finding them goes in the Passport ---------- */
  const EGGS = [['squiggle', /^hidden\/squiggle$/, 62], ['gpa', /^tool\/gpa$/, 20], ['credits', /^photos$/, 78], ['labyrinth', /^hidden\/labyrinth$/, 40], ['stories', /^history/, 30], ['why', /^why$/, 70], ['bus', /^(r\/metro|parking)/, 55], ['flip', null, 0]]; // hints: EGGH in app.js
  const found = () => store.get('eggs', []);
  function hide() {
    document.querySelectorAll('.egg').forEach(x => x.remove()); const h = location.hash.slice(1), e = EGGS.find(x => x[1] && x[1].test(h)); if (!e || found().includes(e[0])) return; const r = document.querySelector('.ridge'); if (!r) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'egg'; b.style.left = e[2] + '%'; b.setAttribute('aria-label', 'Something’s hiding in the trees'); b.innerHTML = X.slug('slug egg-s'); b.onclick = () => { X.egg(e[0]); b.classList.add('got'); setTimeout(() => b.remove(), 700); }; const w = r.parentElement.classList.contains('ridgew') ? r.parentElement : (() => { const d = document.createElement('div'); d.className = 'ridgew'; r.replaceWith(d); d.append(r); return d; })(); w.prepend(b);
  }
  window.addEventListener('hashchange', () => { shut(); setTimeout(hide, 300); });
  /* ---------- a small cheer, from behind whatever just said "done" ---------- */
  function cheer() { const t = $('toast'); if (!t) return; t.querySelectorAll('.tslug').forEach(x => x.remove()); t.insertAdjacentHTML('afterbegin', `<span class="tslug" aria-hidden="true">${X.slug('slug', '', 'yay')}</span>`); if (btn && seen && !still() && !R.s.shut) { queue = []; go(A.hop()); wake(); } }
  return { mount, hide, cheer, setStill, still, EGGS, found, say: () => say(thing()), A, _: () => ({ R, go, wake }) };
};
