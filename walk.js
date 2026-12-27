/* Slug Secrets: walking time estimates on campus. Pure functions, no network.
   Network: OpenStreetMap contributors (ODbL), prepared by Joshua Bugarin's MIT-licensed ucsc-campus-router-v2.
   Elevation: USGS 3DEP. Edge kinds: 0 path, 1 stairs, 2 road, 3 bridge. */
window.SSWalk = (() => {
  const R = 6371008.8, rad = d => d * Math.PI / 180;
  function metres(aLat, aLon, bLat, bLon) { const dl = rad(bLat - aLat), dn = rad(bLon - aLon); const h = Math.sin(dl / 2) ** 2 + Math.cos(rad(aLat)) * Math.cos(rad(bLat)) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.min(1, Math.sqrt(h))); }
  // Tobler's hiking function, capped because 10 m elevation data is noisy over short steps. Stairs are slower.
  function secs(len, dz, stairs) { const s = Math.max(-0.35, Math.min(0.35, len > 4 ? dz / len : 0)); const v = 1.667 * Math.exp(-3.5 * Math.abs(s + 0.05)); return len / (stairs ? Math.min(v, 0.7) : v); }
  function build(f) {
    if (f._g) return f._g; const n = f.y.length, adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < f.e.length; i += 4) { const [a, b, l, k] = [f.e[i], f.e[i + 1], f.e[i + 2], f.e[i + 3]]; adj[a].push([b, l, k]); adj[b].push([a, l, k]); }
    return (f._g = { n, adj, lat: f.y.map(v => v / 1e5), lon: f.x.map(v => v / 1e5), z: f.z });
  }
  const near = (g, p, k) => { const out = []; for (let i = 0; i < g.n; i++) { const d = metres(p.y, p.x, g.lat[i], g.lon[i]); if (d < 260) out.push([d, i]); } return out.sort((a, b) => a[0] - b[0]).slice(0, k); };
  // from/to: {y, x}. Returns null when either end is too far from any mapped path.
  function route(file, from, to, opts) {
    const g = build(file), noStairs = !!(opts && opts.noStairs); const S = near(g, from, 6), T = near(g, to, 6); if (!S.length || !T.length) return null;
    const time = new Float64Array(g.n).fill(Infinity), prev = new Int32Array(g.n).fill(-1), done = new Uint8Array(g.n), heap = [];
    const up = (t, i) => { heap.push([t, i]); let c = heap.length - 1; while (c > 0) { const p = (c - 1) >> 1; if (heap[p][0] <= heap[c][0]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; c = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let p = 0; for (;;) { let c = 2 * p + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[p][0] <= heap[c][0]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; p = c; } } return top; };
    const conn = d => d * 1.3 / 1.2; // straight line from a building's centre to the path, padded
    S.forEach(([d, i]) => { const t = conn(d); if (t < time[i]) { time[i] = t; up(t, i); } });
    while (heap.length) { const [t, u] = pop(); if (done[u]) continue; done[u] = 1; for (const [v, l, k] of g.adj[u]) { if (noStairs && k === 1) continue; const nt = t + secs(l, g.z[v] - g.z[u], k === 1); if (nt < time[v]) { time[v] = nt; prev[v] = u; up(nt, v); } } }
    let best = -1, bt = Infinity; T.forEach(([d, i]) => { const t = time[i] + conn(d); if (t < bt) { bt = t; best = i; } }); if (best < 0 || bt === Infinity) return null;
    const path = []; for (let i = best; i >= 0; i = prev[i]) path.push(i); path.reverse();
    let len = 0, climb = 0, drop = 0, stairs = 0, base = g.z[path[0]]; const prof = [[0, base]];
    len += (S.find(s => s[1] === path[0]) || [0])[0]; const tail = (T.find(s => s[1] === best) || [0])[0];
    for (let i = 1; i < path.length; i++) { const e = g.adj[path[i - 1]].filter(x => x[0] === path[i] && !(noStairs && x[2] === 1)).sort((a, b) => a[1] - b[1])[0]; len += e[1]; if (e[2] === 1) stairs++; const z = g.z[path[i]]; if (Math.abs(z - base) >= 2) { if (z > base) climb += z - base; else drop += base - z; base = z; } prof.push([len, z]); }
    len += tail;
    return { mins: bt / 60, m: Math.round(len), climb: Math.round(climb), drop: Math.round(drop), stairs, prof, path: path.map(i => [g.lat[i], g.lon[i]]) };
  }
  // gap = minutes between classes. Adds time to get out of one room and into the next.
  const DOORS = 3;
  function verdict(mins, gap) { const need = mins + DOORS; if (need <= gap - 3) return { k: 'yes', t: 'Yes, with time to spare' }; if (need <= gap) return { k: 'tight', t: 'Yes, but leave right away' }; if (mins <= gap) return { k: 'risky', t: 'Very tight. Plan to walk fast' }; return { k: 'no', t: 'Probably not on foot at a normal pace' }; }
  return { route, verdict, metres, DOORS };
})();
