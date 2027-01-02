/* Slug Secrets banner scenery: original artwork drawn in code. Redwoods, meadow, fog and Monterey Bay.
   Colors come from CSS variables, so the same drawing works for dawn, day, sunset and night. */
window.SSScene = (() => {
  const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647, f = n => +n.toFixed(1);
  // One redwood: narrow, tall, with drooping uneven boughs and a slightly broken top.
  function tree(x, base, h, w, seed) {
    const r = rnd(seed * 7919 + 17), n = Math.max(6, Math.round(h / 13)), L = [], Rr = [];
    for (let i = 0; i < n; i++) { const t = (i + 0.6) / n, y = base - h + t * h * 0.86; const half = w * (0.1 + 0.9 * Math.pow(t, 0.8)) * (t > 0.86 ? 0.84 : 1); const a = half * (0.72 + r() * 0.42), b = half * (0.72 + r() * 0.42), dy = h / n; L.push([x - a, y + dy * (0.45 + r() * 0.3)], [x - a * 0.52, y + dy * 0.36]); Rr.push([x + b, y + dy * (0.45 + r() * 0.3)], [x + b * 0.52, y + dy * 0.36]); }
    const tw = Math.max(1, w * 0.11), yb = base - h * 0.1; let d = `M${f(x)} ${f(base - h)}`;
    L.forEach(p => { d += `L${f(p[0])} ${f(p[1])}`; }); d += `L${f(x - tw)} ${f(yb)}L${f(x - tw * 1.5)} ${f(base + 4)}L${f(x + tw * 1.5)} ${f(base + 4)}L${f(x + tw)} ${f(yb)}`; Rr.reverse().forEach((p, i, a) => { const q = a[i % 2 ? i - 1 : i + 1] || p; d += `L${f(q[0])} ${f(q[1])}`; });
    return d + 'Z';
  }
  const grove = a => a.map((t, i) => tree(...t, i + a.length * 3 + Math.round(t[0]))).join('');
  const far = grove([[560, 214, 34, 7], [574, 214, 46, 8], [590, 215, 38, 8], [608, 215, 52, 9], [626, 216, 40, 8], [640, 216, 30, 7], [1006, 214, 66, 11], [1024, 214, 84, 13], [1046, 215, 72, 12], [1066, 215, 96, 14], [1090, 216, 80, 13], [1112, 216, 104, 15], [1136, 216, 88, 14], [1160, 216, 108, 15], [1186, 216, 92, 14]]);
  const mid = grove([[1034, 240, 118, 17], [1060, 242, 150, 20], [1092, 244, 128, 18], [1124, 246, 176, 22], [1156, 248, 146, 20], [1188, 250, 190, 24]]);
  const near = grove([[1078, 272, 196, 26], [1136, 280, 238, 31], [1186, 286, 262, 34]]);
  const fern = (x, y, s) => [-62, -38, -14, 12, 36, 60].map(a => { const r = a * Math.PI / 180, ex = x + Math.sin(r) * s, ey = y - Math.cos(r) * s * 0.8; return `M${f(x)} ${f(y)}Q${f(x + Math.sin(r) * s * 0.45)} ${f(y - s * 0.72)} ${f(ex)} ${f(ey)}`; }).join('');
  const star = rnd(4242), stars = Array.from({ length: 44 }, () => [f(star() * 1190 + 5), f(star() * 150 + 6), f(0.5 + star() * 0.9), star() > 0.78]);
  const poppies = [[842, 286], [853, 291], [866, 284], [1004, 288], [1016, 283], [790, 290], [742, 287], [1030, 291], [700, 292]];
  // Everything that drifts lives in its own small layer, so the browser can slide it without redrawing the hill.
  const cloud = '<svg viewBox="0 0 120 34"><path d="M8 30C1 30 1 20 10 20C11 11 23 8 30 13C36 2 56 1 62 12C72 5 86 9 87 19C98 15 116 20 113 30Z" fill="#fff"/></svg>', bird = '<svg viewBox="0 0 20 10"><path d="M10 7Q6 1 1 3"/><path d="M10 7Q14 1 19 3"/></svg>';
  const deer = '<svg viewBox="0 0 44 36"><g fill="currentColor"><path d="M8 16C14 12 24 13 30 14C32 16 32 21 30 22L29 34H27L26 23C21 24 16 24 13 22L12 34H10L9 23C7 21 6 18 8 16Z"/></g></svg><svg class="dh" viewBox="0 0 44 36"><g fill="currentColor"><path d="M28 15L33 5L33 1L35 4L37 1L36.500 5L41 8L40 10L36 10L32 19Z"/></g></svg>';
  const AIR = `<div class="air" aria-hidden="true"><i class="cl c1">${cloud}</i><i class="cl c2">${cloud}</i><i class="gls"></i><i class="bio"></i><i class="bds">${bird}${bird}${bird}</i><i class="fg f1"></i><i class="fg f2"></i><i class="der">${deer}</i><i class="lf l1"></i><i class="lf l2"></i><i class="sst"></i><i class="rn"></i></div>`;
  function svg() {
    return `<svg class="scn" viewBox="0 0 1200 300" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="scSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--k1)"/><stop offset=".42" style="stop-color:var(--k2)"/><stop offset=".72" style="stop-color:var(--k3)"/></linearGradient>
    <radialGradient id="scGlow"><stop offset="0" style="stop-color:var(--glow)" stop-opacity=".85"/><stop offset=".35" style="stop-color:var(--glow)" stop-opacity=".28"/><stop offset="1" style="stop-color:var(--glow)" stop-opacity="0"/></radialGradient>
    <linearGradient id="scSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sea1)"/><stop offset="1" style="stop-color:var(--sea2)"/></linearGradient>
    <linearGradient id="scMead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--m2)"/><stop offset="1" style="stop-color:var(--m3)"/></linearGradient>
  </defs>
  <rect width="1200" height="300" fill="url(#scSky)"/>
  <g class="sc-stars" fill="#fff">${stars.map(([x, y, r, tw]) => `<circle cx="${x}" cy="${y}" r="${r}"${tw ? ' class="tw0"' : ''}/>`).join('')}</g>
  <circle cx="936" cy="0" r="150" fill="url(#scGlow)" class="sc-glow"/><g class="sc-orb"><circle cx="936" cy="0" r="17" fill="var(--orb)"/><circle class="sc-crater" cx="942" cy="-5" r="14.5" fill="var(--k2)"/></g>
  <path d="M0 197C60 190 120 186 200 188C300 178 380 184 470 187C560 179 650 186 720 188C780 182 840 186 900 191C980 193 1100 194 1200 194V212H0Z" fill="var(--far)"/>
  <rect y="194" width="1200" height="44" fill="url(#scSea)"/>
  <g stroke="var(--glint)" stroke-linecap="round" stroke-width="1.4" opacity=".7"><path d="M910 200h52M918 205h36M902 210h30M944 211h24M922 216h28M700 204h24M770 210h30M640 212h18M520 206h26"/></g>
  <path d="M470 214C540 206 600 211 660 214C730 218 790 226 830 233H470Z" fill="var(--t1)"/>
  <path d="${far}" fill="var(--t1)"/>
  <path d="M960 226C1010 210 1100 208 1200 210V250H960Z" fill="var(--t1)"/>
  <path d="M0 236C120 218 260 214 400 226C540 238 660 244 780 236C900 228 1040 226 1200 232V300H0Z" fill="var(--m1)"/>
  <path d="${mid}" fill="var(--t2)"/>
  <path d="M0 262C160 244 320 250 480 260C640 270 760 262 880 256C1000 250 1100 256 1200 264V300H0Z" fill="url(#scMead)"/>
  <path d="M60 262C170 252 300 256 430 266M560 272C660 276 760 270 850 263" fill="none" stroke="var(--m1)" stroke-width="2" opacity=".5"/>
</svg><svg class="scn sc-sway" viewBox="0 0 1200 300" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
  <path d="${near}" fill="var(--t3)"/>
  <path d="M1078 252v22M1136 256v26M1186 260v30" stroke="var(--bark)" stroke-width="7"/><path d="M1076 254v18M1133.500 258v22M1183.500 262v26" stroke="var(--bark2)" stroke-width="1.6"/><path d="M1060 228v14M1092 232v12M1124 230v16M1156 234v14" stroke="var(--bark)" stroke-width="4" opacity=".55"/></svg><svg class="scn" viewBox="0 0 1200 300" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
  <path d="M0 286C200 276 420 282 640 284C820 286 960 278 1200 282V300H0Z" fill="var(--m4)"/>
  <path d="${fern(1052, 291, 20)}${fern(1106, 295, 24)}${fern(1164, 296, 26)}${fern(820, 296, 15)}" fill="none" stroke="var(--fern)" stroke-width="2.2" stroke-linecap="round"/>
  <g fill="var(--poppy)">${poppies.map(([x, y]) => `<path d="M${x - 3} ${y - 4}q3 5 6 0q-1-2-3 0q-2-2-3 0z"/>`).join('')}</g><path d="${poppies.map(([x, y]) => `M${x} ${y - 1}v7`).join('')}" stroke="var(--fern)" stroke-width="1.1"/></svg>${AIR}`;
  }
  // A quiet tree line for the footer
  const ridge = () => { const r = rnd(99), a = [], b = []; for (let x = -10; x < 1220; x += 17 + r() * 15) a.push([x, 60, 18 + r() * 28, 6 + r() * 3]); for (let x = 0; x < 1220; x += 24 + r() * 34) b.push([x, 62, 16 + r() * 40, 7 + r() * 4]); return `<svg class="ridge" viewBox="0 0 1200 60" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="${grove(a)}" fill="var(--rg1)"/><path d="${grove(b)}" fill="var(--rg2)"/></svg>`; };
  // Santa Cruz clock, close enough by month for scenery (not for telling anyone when the sun sets)
  function sky(min, month) { const rise = [440, 415, 440, 400, 365, 350, 360, 385, 410, 435, 400, 425][month], set = [1030, 1065, 1155, 1180, 1205, 1230, 1230, 1200, 1155, 1110, 1015, 1010][month]; return min < rise - 35 || min > set + 45 ? 'night' : min < rise + 75 ? 'dawn' : min > set - 75 ? 'sunset' : 'day'; }
  return { svg, ridge, sky };
})();
