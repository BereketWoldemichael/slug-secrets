/* Slug Secrets: real photographs. The list is photos.js, made by scripts/photos.py from photos.json.
   Small files load first and only when they come near the screen. The large one loads when it's needed. No photo means no picture, never a stand-in. */
window.SSPhoto = (() => {
  const d = window.SS_PHD || { by: [], lic: [], p: [] }, esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const all = d.p.map(([f, w, h, alt, b, l, page, yr, at, kind]) => ({ f, w, h, alt, kind, by: d.by[b], lic: d.lic[l][0], licUrl: d.lic[l][1], page, yr, at: at.split(' ') })), by = {}, byF = {};
  all.forEach(p => { byF[p.f] = p; p.at.forEach(k => (by[k] = by[k] || []).push(p)); });
  const list = k => by[k] || [], has = k => !!by[k], sm = p => `photos/${p.f}-s.webp`, lg = p => `photos/${p.f}.webp`;
  const img = (p, sizes = '(min-width:900px) 420px, 92vw', o = {}) => `<img src="${sm(p)}" srcset="${sm(p)} ${Math.round(p.w > p.h ? 520 : 520 * p.w / p.h)}w, ${lg(p)} ${p.w}w" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${o.plain ? '' : esc(p.alt)}" loading="${o.eager ? 'eager' : 'lazy'}" decoding="async">`;
  const credit = p => `Photo: ${p.page ? `<a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.by)}</a>` : esc(p.by)}${p.yr ? ', ' + p.yr : ''}. ${p.licUrl ? `<a href="${esc(p.licUrl)}" target="_blank" rel="noopener">${esc(p.lic)}</a>` : esc(p.lic)}`;
  // one picture that isn't a link, for the top of a page
  const cap = (p, c) => `<figcaption>${c ? `<b>${esc(p.alt)}.</b> ` : ''}${credit(p)}</figcaption>`;
  const one = (k, i = 0, c) => { const p = list(k)[i]; return p ? `<figure class="shot"><button type="button" class="shotb" data-ph="${p.f}" data-phk="${esc(k)}" aria-label="See this photo larger: ${esc(p.alt)}">${img(p, '(min-width:900px) 900px, 100vw')}</button>${cap(p, c)}</figure>` : ''; };
  // a row you can swipe
  const gallery = (k, max = 9, c) => { const l = list(k).slice(0, max); if (l.length < 2) return one(k, 0, c); return `<div class="gal" tabindex="0" role="group" aria-label="${l.length} photos. Swipe or scroll sideways">${l.map(p => `<figure class="shot"><button type="button" class="shotb" data-ph="${p.f}" data-phk="${esc(k)}" aria-label="See this photo larger: ${esc(p.alt)}">${img(p, '(min-width:900px) 620px, 86vw')}</button>${cap(p, c)}</figure>`).join('')}</div>`; };
  const thumb = k => { const p = list(k)[0]; return p ? `<span class="pthumb">${img(p, '120px', { plain: 1 })}</span>` : ''; };
  const place = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  const street = (y, x) => `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${y},${x}`; // Google's own link format. Free, no key
  /* full screen */
  let L = [], i = 0, back = null;
  const show = n => { i = (n + L.length) % L.length; const p = L[i], b = document.getElementById('lbx'); b.querySelector('.lbi').innerHTML = `<img src="${lg(p)}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}">`; b.querySelector('.lbc').innerHTML = `<p>${esc(p.alt)}.</p><p class="small">${credit(p)}${L.length > 1 ? ` · ${i + 1} of ${L.length}` : ''}</p>`; b.querySelectorAll('.lbn').forEach(x => { x.hidden = L.length < 2; }); };
  const open = (f, k) => { L = k && by[k] ? by[k] : [byF[f]]; back = document.activeElement; let b = document.getElementById('lbx'); if (!b) { b = document.createElement('dialog'); b.id = 'lbx'; b.setAttribute('aria-label', 'Photo'); b.innerHTML = '<button type="button" class="lbx" aria-label="Close">Close</button><button type="button" class="lbn" data-d="-1" aria-label="Previous photo">‹</button><div class="lbi"></div><button type="button" class="lbn" data-d="1" aria-label="Next photo">›</button><div class="lbc"></div>'; document.body.appendChild(b); let sx = 0;
    b.addEventListener('click', e => { const n = e.target.closest('.lbn'); if (n) return show(i + +n.dataset.d); if (e.target.closest('.lbx') || e.target === b) b.close(); }); b.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); }); b.addEventListener('close', () => back && back.focus && back.focus());
    b.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true }); b.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); }, { passive: true }); }
    show(Math.max(0, L.findIndex(p => p.f === f))); if (b.showModal) b.showModal(); };
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-ph]'); if (b) { e.preventDefault(); open(b.dataset.ph, b.dataset.phk); } });
  // a photo that won't load leaves a plain line, not a broken picture
  document.addEventListener('error', e => { const t = e.target; if (!t || t.tagName !== 'IMG' || !/photos\//.test(t.currentSrc || t.src)) return; const f = t.closest('.shot,.pcard2,.pthumb,.tile,.hmcard'); if (f) f.classList.add('nophoto'); t.remove(); }, true);
  return { all, list, has, img, one, gallery, thumb, credit, street, place, byF, open };
})();

/* Shared by every map: pins that would overlap become one bubble with a count. Tap it to zoom in. Already as close as it goes? You get the list. */
window.SSCluster = (L, map, o = {}) => {
  const gap = o.gap || 34; let items = [], on = [];
  const wipe = () => { on.forEach(m => m.remove()); on = []; };
  const draw = () => { if (!map._loaded) return map.whenReady(draw); wipe(); const z = map.getZoom(), g = []; items.forEach(it => { const p = map.project([it.y, it.x], z), hit = !it.solo && z < 19 && g.find(c => !c.solo && Math.abs(c.p.x - p.x) < (o.gapX || gap) && Math.abs(c.p.y - p.y) < gap); hit ? hit.l.push(it) : g.push({ p, l: [it], solo: it.solo }); });
    g.forEach(c => { if (c.l.length === 1) { const it = c.l[0]; it.m.addTo(map); on.push(it.m); return; } const y = c.l.reduce((s, i) => s + i.y, 0) / c.l.length, x = c.l.reduce((s, i) => s + i.x, 0) / c.l.length, t = o.label ? o.label(c.l) : c.l.length, say = `${c.l.length} places here: ${c.l.slice(0, 4).map(i => i.n).join(', ')}${c.l.length > 4 ? ' and more' : ''}. Zoom in`;
      const m = L.marker([y, x], { title: say, alt: say, keyboard: true, zIndexOffset: 400, icon: L.divIcon({ className: 'clus' + (o.cls ? ' ' + o.cls : ''), html: `<span>${t}</span>`, iconSize: o.size || [40, 40], iconAnchor: (o.size || [40, 40]).map(v => v / 2) }) }).addTo(map); on.push(m);
      m.on('click', () => { const b = L.latLngBounds(c.l.map(i => [i.y, i.x])), same = map.project(b.getNorthEast(), 19).distanceTo(map.project(b.getSouthWest(), 19)) < gap; if (same || z >= 18) return o.pick ? o.pick(c.l) : map.setView([y, x], 19); map.fitBounds(b, { padding: [60, 60], maxZoom: 19 }); if (map.getZoom() <= z) map.setView([y, x], z + 2); }); }); if (o.after) o.after(z); };
  map.on('zoomend', draw); return { set(l) { items = l; draw(); }, off() { map.off('zoomend', draw); wipe(); } };
};
