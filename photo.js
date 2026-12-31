/* Slug Secrets: real photographs. The list is photos.js, made by scripts/photos.py from photos.json.
   Small files load first and only when they come near the screen. The large one loads when it's needed. No photo means no picture, never a stand-in. */
window.SSPhoto = (() => {
  const d = window.SS_PHD || { by: [], lic: [], p: [] }, esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const all = d.p.map(([f, w, h, alt, b, l, page, yr, at]) => ({ f, w, h, alt, by: d.by[b], lic: d.lic[l][0], licUrl: d.lic[l][1], page, yr, at: at.split(' ') })), by = {}, byF = {};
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
