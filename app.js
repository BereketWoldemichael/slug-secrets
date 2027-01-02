/* Slug Secrets app. Plain JS, no build step. All personal data stays in localStorage. */
(() => {
'use strict';
const D = window.SS;
const CFG = window.SS_CONFIG || {};
const L = window.SSLib;
const R = D.resources;
{ const now = L.laNow().date; if (now > '2027-01-02') for (const x of [D.resources, D.perks, D.funding, D.survival, D.policies, D.rules, D.hours, window.SS_G, window.SS_C, window.SS_F.answers, window.SS_K]) if (x) window.SSCal.walk(x, now); } // sentences with a date that has passed come out by themselves
const FT = window.SS_F, SG = window.SS_G; // feature registry and v11 guides
const byId = Object.fromEntries(R.map(r => [r.id, r]));
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

/* ---------- storage ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('ss_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ss_' + k, JSON.stringify(v)); } catch (e) {} }
};
const legacy = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
let marks = store.get('marks', null) ?? legacy('slugSecretsMarks') ?? {};
let saved = store.get('saved', null) ?? legacy('slugSecretsSaved') ?? {};
let bucket = store.get('bucket', {});       // title -> 1
let savings = store.get('savings', {});     // id -> dollars (user-entered)
let apps = store.get('apps', {});           // id -> status
const USED = (() => { try { return Object.keys(localStorage).some(k => /^ss_/.test(k)); } catch (e) { return false; } })(); // has this browser used Slug Secrets before?
let profile = store.get('profile', null);
let plans = store.get('plans', {});         // quarter name -> {items, done}
const persist = () => { store.set('marks', marks); store.set('saved', saved); store.set('bucket', bucket); store.set('savings', savings); store.set('apps', apps); store.set('profile', profile); store.set('plans', plans); };

/* ---------- icons (simple line icons) ---------- */
// Lucide icons (ISC license, lucide.dev). See docs/THIRD-PARTY.md
const P = {
  gift: '<path d="M12 7v14"/><path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"/><rect x="3" y="7" width="18" height="4" rx="1"/>',
  camera: '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
  bus: '<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
  printer: '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
  rain: '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"/>',
  drop: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7"/>',
  book: '<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  calendar: '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
  buoy: '<circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/>',
  search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  ext: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  money: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  bowl: '<path d="M11.248 3c.273.1.808.53.747 1.36-.05.83-.938 1.2-.989 2.02-.06.78.333 1.24.727 1.62"/><path d="M16.252 3c.268.1.794.53.745 1.36-.06.83-.923 1.2-.993 2.02-.05.78.338 1.24.725 1.62"/><path d="M19.5 12 22 6"/><path d="M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z"/><path d="M6.252 3c.268.1.794.53.745 1.36-.06.83-.923 1.2-.993 2.02-.05.78.338 1.24.735 1.62"/><path d="M7 21h10"/>',
  coin: '<circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/>',
  brief: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  cap: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  pen: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  music: '<path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"/><circle cx="18" cy="16" r="3"/><circle cx="6" cy="19" r="3"/>',
  tree: '<path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z"/><path d="M12 22v-3"/>',
  run: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"/><path d="M16 17h4"/><path d="M4 13h4"/>',
  food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"/>',
  house: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  people: '<path d="M14 22v-1a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v1"/><path d="M22 16v-1a3 3 0 0 0-3-3h-4"/><circle cx="16" cy="5" r="3"/><circle cx="8" cy="11" r="3"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
  flag: '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  dice: '<rect width="12" height="12" x="2" y="10" rx="2" ry="2"/><path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"/><path d="M6 18h.01"/><path d="M10 14h.01"/><path d="M15 6h.01"/><path d="M18 9h.01"/>',
  calc: '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  heart: '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  mug: '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
  bed: '<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',
  bike: '<path d="M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17"/><circle cx="16" cy="5" r="1" fill="currentColor"/><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>'
};
const ic = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;

/* ---------- labels ---------- */
const TYPES = {
  free: ['Free', 't-free'], fees: ['Already in your fees', 't-fees'], discount: ['Student discount', 't-disc'],
  cost: ['Costs money', 't-cost'], need: ['Need-based', 't-need'], competitive: ['Competitive', 't-comp'],
  paid: ['Pays you', 't-paid'], save: ['Saves you money', 't-save'], rule: ['Rule worth knowing', 't-rule']
};
const CATS = ['All', 'Create', 'Study', 'Software', 'Get around', 'Fitness', 'Explore', 'Career', 'Food & money', 'Save on fees', 'Health'];
const WHO = [['all', 'Any student'], ['frosh', 'Frosh'], ['transfer', 'Transfer'], ['creator', 'Music or video maker'], ['stem', 'CS or STEM'], ['budget', 'Tight budget'], ['firstgen', 'First-gen'], ['commuter', 'Off campus']];
const txt = r => (r.t + ' ' + r.d + ' ' + r.h).toLowerCase();
const GOALS = [
  { k: 'save', t: 'Save money', i: 'coin', f: r => ['Food & money', 'Save on fees', 'Software'].includes(r.c) || ['free', 'fees', 'save', 'discount'].includes(r.$) && r.w.includes('budget') },
  { k: 'fund', t: 'Get funding', i: 'money', f: r => !!r.m && r.$ !== 'need' },
  { k: 'intern', t: 'Get an internship', i: 'brief', f: r => r.c === 'Career' },
  { k: 'grades', t: 'Improve my grades', i: 'cap', f: r => r.c === 'Study' },
  { k: 'create', t: 'Create something', i: 'pen', f: r => r.c === 'Create' },
  { k: 'music', t: 'Make music', i: 'music', f: r => /music|studio|radio|kzsc|record|concert|piano|symphony|ensemble/.test(txt(r)) },
  { k: 'explore', t: 'Explore Santa Cruz', i: 'tree', f: r => r.c === 'Explore' },
  { k: 'active', t: 'Get active', i: 'run', f: r => r.c === 'Fitness' || /surf|sail|hike|backpack|kayak/.test(txt(r)) },
  { k: 'food', t: 'Find free food', i: 'food', f: r => /food|meal|pantry|swipe|produce|grocer|soup|calfresh/.test(txt(r)) && r.c !== 'Career' },
  { k: 'housing', t: 'Find housing', i: 'house', f: r => /housing|rental|landlord|tenant|roommate/.test(txt(r)) },
  { k: 'people', t: 'Meet people', i: 'people', f: r => /club|slug start|audition|theater|volunteer|team|trip|co-op|welcome|events/.test(txt(r)) }
];
const goalBy = Object.fromEntries(GOALS.map(g => [g.k, g]));
/* the welcome uses a few more goals than the old list; these say which old ones they match */
const GOALMAP = { free: ['save', 'food'], job: ['intern'], involved: ['people'], hidden: ['explore', 'fund'], figure: ['grades', 'people'], all: [] };
const oldGoals = () => [...new Set((profile?.goals || []).flatMap(g => goalBy[g] ? [g] : GOALMAP[g] || []))];

/* ---------- quarter clock ---------- */
const Dt = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const days = (a, b) => Math.round((b - a) / 864e5);
const fmt = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
function quarterNow() {
  const t = today();
  for (const q of D.quarters) {
    const st = Dt(q.start), end = addDays(st, 7 * 11 - 2);
    if (t >= st && t <= end) return { q, week: Math.floor(days(st, t) / 7) + 1 };
    if (t < st) return { q, before: true, days: days(t, st) };
  }
  return null;
}
const planQuarter = () => { const n = quarterNow(); return n ? n.q : { ...D.quarters[D.quarters.length - 1], n: 'next quarter' }; };
const wkBucket = w => w <= 2 ? 1 : w <= 5 ? 3 : w <= 8 ? 6 : 9;

/* ---------- toast ---------- */
let toastT;
// Slug pops up behind the message only when you actually did something, not for every tap
const YAY = /^(Nice\.|Logged|Badge|That’s the hard part|Your quarter plan|Counted|First stamp|Stamped|You found|.+: done\.)/;
function toast(msg) { const t = $('toast'), y = YAY.test(msg); t.textContent = msg; t.hidden = false; t.classList.remove('tin'); void t.offsetWidth; t.classList.add('tin'); if (y) cheerSlug(); clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, y ? 2600 : 1900); }
function copy(text, okMsg = 'Copied') { (navigator.clipboard?.writeText(text) || Promise.reject()).then(() => toast(okMsg)).catch(() => toast('Copy didn’t work here. Select and copy the text instead.')); }

/* ---------- profile-based scoring ---------- */
function whoTags() {
  if (!profile) return [];
  const t = [];
  if (['frosh', 'incoming'].includes(profile.year)) t.push('frosh');
  if (profile.year === 'transfer' || profile.flags?.includes('transfer')) t.push('transfer');
  if (['cs', 'sci'].includes(profile.major)) t.push('stem');
  if (profile.goals?.includes('create') || profile.goals?.includes('music') || profile.major === 'arts') t.push('creator');
  if (profile.budget === 'tight' || profile.goals?.some(g => ['save', 'free'].includes(g))) t.push('budget');
  if (profile.flags?.includes('firstgen')) t.push('firstgen');
  if (['off', 'commute'].includes(profile.living)) t.push('commuter');
  return t;
}
function score(r) {
  let s = 0; const tags = whoTags();
  s += r.w.filter(w => tags.includes(w)).length * 2;
  oldGoals().forEach(g => { if (goalBy[g].f(r)) s += 3; });
  if (r.top) s += 1;
  if (profile?.budget === 'tight') { if (['free', 'fees', 'need', 'paid', 'save'].includes(r.$)) s += 1; if (r.$ === 'cost') s -= 3; }
  const n = quarterNow(); if (n && !n.before && r.k.includes(wkBucket(n.week))) s += 1;
  if (n && n.before && r.k.includes(1)) s += 1;
  if (marks[r.id] === 'knew') s -= 10;
  return s;
}
const picks = (n = 6) => R.filter(r => marks[r.id] !== 'knew').map(r => [score(r), r]).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]);

/* ---------- card ---------- */
function typeTag(r) { const t = TYPES[r.$]; return t ? `<span class="tag ${t[1]}">${t[0]}</span>` : ''; }
const RCAT = { Create: 'make', Study: 'classes', Software: 'tools', 'Get around': 'move', Fitness: 'health', Explore: 'hidden', Career: 'career', 'Food & money': 'food', 'Save on fees': 'free', Health: 'health', Housing: 'home', People: 'people', Community: 'people', Transfer: 'people', Money: 'money', Jobs: 'jobs', Academics: 'classes', Research: 'classes', Fun: 'people', Events: 'people' };
const cut1 = d => { const m = /^(.{40,170}?[.!?])\s+(\S.*)$/s.exec(d); return m ? [m[1], m[2]] : [d, '']; };
/* The five things a friend would tell you. Only says what the entry or its official page says; gaps send you to the page, never a guess. */
const FUNDOF = {}; (D.funding || []).forEach(f => f.res && (FUNDOF[f.res] = f));
const ALLOK = { fees: 'Registered students. Your fees already cover it.', free: 'Most students. The official page has the fine print.', save: 'Most students. The official page has the fine print.', need: 'It goes by need. If you’re short, that’s what it’s for. Ask.', competitive: 'You have to apply, and not everyone gets it.', paid: 'You apply like a job.', cost: 'Anyone who signs up and pays the fee.', discount: 'You’ll need to show you’re a student.', rule: 'It’s a campus rule, so it covers everyone it describes.' };
function five(r) {
  const f = FUNDOF[r.id] || {}, m = r.m || {}, pb = (D.planb || {})[r.id] || {}, rows = [], more = cut1(r.d)[1], amt = m.amt || f.amount;
  if (more) rows.push(['Why it matters', `<p>${esc(more)}</p>`]); const fig = String(amt || '').match(/\$[\d,]+/g) || [], told = (short(r) + ' ' + r.t + ' ' + more).replace(/\s+/g, ' '), said = amt && (told.toLowerCase().includes(String(amt).toLowerCase().slice(0, 24)) || (fig.length ? fig.every(x => told.includes(x)) : false)); /* don't say the same number twice */ if (amt && !said) rows.push(['What it’s worth', `<p>${esc(amt)}${/\d$|[a-z]$/i.test(amt) ? '.' : ''}</p>`]);
  rows.push(['Is it for you?', `<p>${esc(m.who || f.elig || ALLOK[r.$] || 'The official page says who can use it.')}${/[.?!]$/.test(m.who || f.elig || ALLOK[r.$] || '.') ? '' : '.'}${(m.when || f.when) ? ` <b>When:</b> ${esc(m.when || f.when)}.` : ''}</p>`]);
  rows.push(['What to do', `<p class="how">${esc(r.h)}</p>`]);
  const alts = (pb.alt || []).filter(i => byId[i]).slice(0, 2); if (pb.ask || alts.length) rows.push(['If it doesn’t work out', `<p>${pb.ask ? `Ask them: “${esc(pb.ask)}” ` : ''}${alts.length ? 'Or try ' + alts.map(i => `<a href="#r/${esc(i)}">${esc(cut1(byId[i].t)[0])}</a>`).join(' or ') + '.' : ''}</p>`]);
  return `<dl class="five">${rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>${r.nv ? '' : `<p class="checked">Checked ${esc(fmtChecked(r.ck || '2026-12-01'))}</p>`}`;
}
function card(r) {
  const n = quarterNow(); const hot = n && !n.before && r.k.includes(wkBucket(n.week));
  const sv = savings[r.id];
  return `<article class="card" id="c-${esc(r.id)}" data-id="${esc(r.id)}">
    <button type="button" class="star" data-act="star" aria-pressed="${!!saved[r.id]}" aria-label="Save ${esc(r.t)}">${ic('star')}</button>
    ${window.SSPhoto.has('r-' + r.id) ? window.SSPhoto.one('r-' + r.id) : ''}<h3>${esc(r.t)}</h3>
    <p>${esc(short(r))}</p>
    <div class="tags">${where(r) ? `<span class="tag at">${ic('pin')}${esc(where(r))}</span>` : ''}${typeTag(r)}${hot ? '<span class="tag t-now">Good this week</span>' : ''}</div>${r.uv ? '<span class="tag t-stale">Some details couldn’t be confirmed. Check the official page.</span>' : staleTag(r.ck || '2026-12-01')}${impactStats?.byResource?.[r.id] >= IMPACT_MIN() ? `<p class="helpedn">${impactStats.byResource[r.id].toLocaleString('en-US')} Slugs said this helped</p>` : ''}
    ${dateNote(r) ? `<p class="dnote${/passed|over/.test(dateNote(r)) ? ' gone' : ''}">${ic('calendar')} ${esc(dateNote(r))}</p>` : ''}<div class="acts"><a class="btn small gold go2" href="${esc(r.u)}" target="_blank" rel="noopener">${esc(actOf(r))} ${ic('ext')}</a>${r.c === 'Health' ? '' : `<a class="btn small ghost" href="#start/r/${esc(r.id)}">Help me start</a>`}
    <details class="fold"${/^#r\//.test(location.hash) ? ' open' : ''}><summary>More details</summary>${five(r)}
    <div class="cfoot">
      <button type="button" class="pill new" data-act="mark" data-v="new" aria-pressed="${marks[r.id] === 'new'}">New to me</button>
      <button type="button" class="pill knew" data-act="mark" data-v="knew" aria-pressed="${marks[r.id] === 'knew'}">Knew it</button>
      <span class="cspacer"></span>
      <button type="button" class="pill${impact[r.id] ? ' on' : ''}" data-act="helped" aria-pressed="${!!impact[r.id]}">${impact[r.id] ? ic('check') + ' Helped' : 'It helped'}</button>
      <button type="button" class="pill" data-act="planb">Plan B</button>
      <button type="button" class="pill icon" data-act="share" aria-label="Share ${esc(r.t)}" title="Share">${ic('share')}</button>
      ${CFG.repoUrl ? `<button type="button" class="pill icon" data-act="report" aria-label="Report outdated info" title="Report outdated info">${ic('flag')}</button>` : ''}
    </div></details></div>
  </article>`;
}
function onCardClick(e) {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const c = b.closest('.card'); if (!c || !c.dataset.id) return; const id = c.dataset.id, r = byId[id];
  const act = b.dataset.act;
  if (act === 'out') { c.querySelectorAll('[data-out]').forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
  if (act === 'planb') { const x = c.querySelector('.planb'); if (x) x.remove(); else c.querySelector('.cfoot').insertAdjacentHTML('afterend', planBox(r)); return; }
  if (act === 'helped') { const x = c.querySelector('.helpbox'); if (x) { x.remove(); return; } c.querySelector('.cfoot').insertAdjacentHTML('afterend', helpBox(r)); return; }
  if (act === 'helpok') { const o = c.querySelector('[data-out][aria-pressed="true"]')?.dataset.out || defaultOutcome(r); const v = Math.round(+c.querySelector('.helpbox input').value); const first = !impact[id]; impact[id] = { o, d: L.ymd(today()) }; if (v > 0) savings[id] = v; persist6(); if (first) sendImpact(r, o, v); c.querySelector('.helpbox').remove(); const hb = c.querySelector('[data-act=helped]'); hb.innerHTML = ic('check') + ' Helped'; hb.classList.add('on', 'pop'); hb.setAttribute('aria-pressed', 'true'); toast('Thank you. That helps the next Slug.'); refreshStats(); return; }
  if (act === 'helpclear') { delete impact[id]; delete savings[id]; persist6(); c.querySelector('.helpbox').remove(); const hb = c.querySelector('[data-act=helped]'); hb.textContent = 'It helped'; hb.classList.remove('on'); hb.setAttribute('aria-pressed', 'false'); return; }
  if (act === 'star') { if (saved[id]) delete saved[id]; else saved[id] = 1; persist(); b.setAttribute('aria-pressed', !!saved[id]); toast(saved[id] ? 'Saved' : 'Removed from saved'); refreshStats(); return; }
  if (act === 'mark') { const v = b.dataset.v; marks[id] = marks[id] === v ? undefined : v; if (!marks[id]) delete marks[id]; persist(); c.querySelectorAll('[data-act=mark]').forEach(x => x.setAttribute('aria-pressed', marks[id] === x.dataset.v)); refreshStats(); return; }
  if (act === 'share') { shareThing(r.t, 'r/' + r.id, `UCSC secret: ${r.t}. ${r.d}`, r.u); return; }
  if (act === 'report') { window.open(issueUrl('report-outdated.yml', 'Outdated: ' + r.t, r.id), '_blank', 'noopener'); return; }
  if (act === 'save$') {
    const f = c.querySelector('.cfoot');
    if (c.querySelector('.savebox')) { c.querySelector('.savebox').remove(); return; }
    const box = document.createElement('div'); box.className = 'savebox';
    box.innerHTML = `<label for="sv-${esc(id)}">What would this have cost you?</label> $<input id="sv-${esc(id)}" type="number" min="0" step="1" inputmode="numeric" value="${savings[id] || ''}"><button type="button" class="btn small" data-act="save$ok">Log it</button>${savings[id] ? '<button type="button" class="linkbtn" data-act="save$clear">Remove</button>' : ''}`;
    f.after(box); box.querySelector('input').focus(); return;
  }
  if (act === 'save$ok') { const v = Math.round(+c.querySelector('.savebox input').value); if (v > 0) { savings[id] = v; persist(); toast(`Logged $${v} saved`); } c.querySelector('.savebox').remove(); c.querySelector('[data-act="save$"]').textContent = savings[id] ? '$' + savings[id] : '$'; refreshStats(); return; }
  if (act === 'save$clear') { delete savings[id]; persist(); c.querySelector('.savebox').remove(); c.querySelector('[data-act="save$"]').textContent = '$'; refreshStats(); }
}
document.addEventListener('click', e => { if (e.target.closest('.card[data-id]')) onCardClick(e); });

function flashCard(id) {
  setTimeout(() => { const el = $('c-' + id); if (el) { el.scrollIntoView?.({ behavior: 'smooth', block: 'center' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1500); } }, 60);
}
function openResource(id) { if (byId[id]) go('r/' + id); }

/* ---------- smart search ---------- */
const INTENTS = [
  { re: /broke|hungry|starv|no food|need food|can'?t afford food|groceries|\beat\b|free food|meal/, title: 'Food help, today', msg: 'No one checks why you need it. Start with these.', ids: ['swipes', 'pantries', 'cowell', 'rfm', 'calfresh', 'popup', 'upick'], act: ['help', 'food', 'See food steps'] },
  { re: /music|beat|rap|record|studio|song|podcast|mix|producer|dj/, title: 'Make music at UCSC', msg: 'A free studio, practice rooms, your own radio show and music clubs.', ids: ['aps', 'practice', 'kzsc', 'tix', 'dsc-cam', 'rainbow'], clubs: 'music' },
  { re: /intern|job|career|resume|recruit|hire|work/, title: 'Get experience and get paid', msg: 'Paid campus internships, research, mock interviews and the career fair.', goal: 'intern', ids: ['cuip', 'jobs', 'careertools', 'resume', 'urdb', 'econlab'] },
  { re: /meet people|friends|lonely|social|community|belong/, title: 'Meet people', msg: 'Clubs are the fastest way in. So are trips and free shows.', goal: 'people', act: ['explore/clubs', null, 'Browse all 196 clubs'] },
  { re: /between classes|two hours|2 hours|free time|bored|kill time|an hour/, title: 'Got a gap between classes?', msg: 'Quick things on campus worth your time.', ids: ['gamelab', 'arb', 'fireside', 'crowd', 'lime', 'spaces', 'movies', 'vr'] },
  { re: /tonight|fun|weekend|date|something to do|night out/, title: 'Something fun to do', msg: 'Free shows, cheap movies, sunsets and stars.', ids: ['tix', 'freefun', 'downtown', 'events', 'bridges', 'lick', 'upick', 'seymour'] },
  { re: /quiet|study spot|place to study|focus|library|study/, title: 'Somewhere to study', msg: 'Book a room, find a late-night lounge, borrow the textbook.', ids: ['spaces', 'fireside', 'reserves', 'print', 'laptop', 'lss'] },
  { re: /business|startup|start a company|founder|entrepreneur|pitch/, title: 'Start something', msg: 'Funding for projects and tech for good, plus career tools.', ids: ['citris', 'projfund', 'careertools', 'slugworks'], clubs: 'business' },
  { re: /student id|for free|free stuff|free with|what'?s free/, title: 'Free with your student ID', msg: 'Your fees already pay for a lot of this.', ids: ['metro', 'gym', 'seymour', 'arb', 'tix', 'adobe', 'nocost', 'downtown'] },
  { re: /sad|stress|anxi|depress|overwhelm|panic|lonely|not okay|mental/, title: 'You don’t have to handle it alone', msg: 'Counseling is free for every registered student. If you are in crisis, call CAPS 24/7 at 831-459-2628.', ids: ['caps', 'letstalk', 'yogaheal', 'nocost'], act: ['help', 'danger', 'Open crisis help'] },
  { re: /money|scholarship|grant|fund|tuition|pay for|financial aid/, title: 'Money you can get', msg: 'Scholarships, grants, paid research and emergency funds in one place.', act: ['money/finder', null, 'Open the Free Money Finder'], goal: 'fund' },
  { re: /housing|rent|landlord|apartment|roommate|evict|place to live|sleep/, title: 'Housing help', msg: 'Listings, free legal advice and emergency housing.', goal: 'housing', act: ['help', 'housing', 'Emergency housing steps'] },
  { re: /fail|grade|gpa|drop|withdraw|behind|exam|tutor/, title: 'Protect your grades', msg: 'Tutoring, drop and Pass/No Pass deadlines, and retakes.', ids: ['lss', 'writing', 'wnp', 'pnp', 'repeat', 'petition'], act: ['help', 'class', 'Falling behind? Steps'] },
  { re: /bus|ride|get home|car|bike|transport|shuttle/, title: 'Getting around', msg: 'Free buses, free shuttles, Safe Ride and ways home at break.', ids: ['metro', 'loop', 'saferide', 'home', 'bike', 'zipcar'] },
  { re: /outdoor|hike|surf|beach|nature|camp|ocean/, title: 'Get outside', msg: 'Trips, surf lessons, sailing and spots most students never find.', ids: ['trips', 'surf', 'boating', 'bridges', 'lime', 'younger', 'arb', 'nhfq'] }
];
function matchIntent(q) { const s = q.toLowerCase(); return INTENTS.find(i => i.re.test(s)); }
const STOP = new Set('i im a an the to and or of for my me need want with at in on is it be can get do some something how what where who you your this that have has free stuff thing things like really just'.split(' '));
function textMatch(q) {
  const words = q.toLowerCase().replace(/[^a-z0-9$ ]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOP.has(w));
  if (!words.length) return [];
  return R.map(r => { const t = (r.t + ' ' + r.d + ' ' + r.h + ' ' + r.c + ' ' + (TYPES[r.$]?.[0] || '')).toLowerCase(); let s = 0; words.forEach(w => { if (r.t.toLowerCase().includes(w)) s += 3; else if (t.includes(w)) s += 1; }); return [s, r]; }).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).map(x => x[1]);
}
const clubMatch = q => { const s = q.toLowerCase(); return D.clubs.filter(c => (c.n + ' ' + c.d + ' ' + c.c).toLowerCase().includes(s)); };

/* ---------- router ---------- */
const NAV = [['home', 'Home', 'home'], ['explore', 'Explore', 'compass'], ['money', 'Money', 'wallet'], ['me', 'My UCSC', 'user'], ['help', 'Help', 'buoy']];
function navHTML() { return NAV.map(([k, t, i]) => `<a href="#${k}" data-nav="${k}" class="${k === 'help' ? 'help' : ''}">${ic(i)}<span>${t}</span></a>`).join(''); }
$('topnav').innerHTML = navHTML(); $('bottomnav').innerHTML = navHTML();
const LEGACY = { '#secrets': 'explore/secrets', '#clubs': 'explore/clubs', '#made': 'explore/apps', '#dates': 'money/dates', '#bucket': 'plan/grad', '#perks': 'money/perks', '#pay': 'money/pay', '#grad': 'plan/grad', '#plan/bucket': 'plan/grad', '#plan/roadmap': 'journey', '#colleges': 'explore/colleges', '#classes': 'explore/classes' };
const LASTOK = /^(dream|into|major|gameplan|getahead|class|c|hidden|early|ahead|masters|opps)$/; // the only pages "where you left off" remembers. Never help, feelings, money trouble or searches
let skipRoute = false, rDepth = 0; // rDepth: how many resource sheets are open over the current page
function go(h) { if (location.hash !== '#' + h) location.hash = '#' + h; else route(); }
/* If a page ever breaks, say so and keep help within reach. The error still gets out, so the tests see it. */
function route() { try { routeNow(); } catch (e) { const v = document.querySelector('.view:not([hidden])'); if (v && !v.innerText?.trim() && !v.textContent.trim()) v.innerHTML = `<div class="panel" style="margin-top:20px"><h1>This page didn’t load</h1><p>That’s on me. The rest still works.</p><div class="row wrapx"><a class="btn gold" href="#home">Home</a><a class="btn ghost" href="#help">Help</a><a class="btn ghost" href="#feedback">Tell me</a></div></div>`; setTimeout(() => { throw e; }); } }
function routeNow() {
  let h = location.hash; { const t = TOUR.route(h); if (t) { try { history.replaceState(null, '', t); } catch (e) {} h = t; } } if (LEGACY[h]) { const n = '#' + LEGACY[h]; try { history.replaceState(null, '', n); } catch (e) {} h = n; }
  const [view0, sub, sub2, sub3] = (h.slice(1) || 'home').split('/');
  const view = view0 === 'today' ? 'home' : view0;
  if (skipRoute) { skipRoute = false; return; }
  if (view === 'r' && byId[sub]) { if (byId[sub].c !== 'Health' && byId[sub].$ !== 'need') { const o = store.get('opened', []); if (!o.includes(sub)) store.set('opened', [...o, sub].slice(-80)); } if (lastHash === null) { NAV.forEach(([k]) => { $('v-' + k).hidden = k !== 'home'; }); renderHome(); } else rDepth++; openSheet(`${window.SSPic && window.SSPic.ID[sub] ? window.SSPic.big(sub) : ''}<div class="grid" style="grid-template-columns:1fr">${card(byId[sub])}</div>${fr().related(sub)}<p class="mut" style="font-size:14px;margin:12px 0 0"><a href="#explore/secrets" id="shExplore">See all ${R.length} secrets</a></p>`, byId[sub].t); return; }
  if (rDepth) { rDepth = 0; const same = (h.slice(1) || 'home') === lastHash; $('onboard').hidden = true; if (same) return; }
  if (view === 'about') { if (lastHash === null) { NAV.forEach(([k]) => { $('v-' + k).hidden = k !== 'home'; }); renderHome(); } openAbout(); chrome('home', h.slice(1)); return; }
  if (view === 'tool') { planTab = 'tools'; if (sub) toolTab = sub; }
  if (view === 'buy') { exState.tab = 'buy'; }
  if (view === 'c') { exState.tab = 'collections'; collOpen = sub || null; }
  if (['wish', 'late', 'forward', 'stories', 'rules', 'say', 'community'].includes(view)) { exState.tab = 'advice'; advTab = view; if (view === 'say') tplOpen = sub || null; }
  if (view === 'ifi' || view === 'plan' && sub === 'ifi') return location.replace('#ifme'); if (view === 'missing') return location.replace('#foryou'); // older names, still shared around
  if (view === 'class') { exState.tab = 'classes'; classOpen = sub || null; }
  if (view === 'into') { exState.tab = 'into'; intoOpen = sub || null; }
  if (view === 'search') { exState.tab = 'search'; exState.sq = decodeURIComponent(sub || ''); }
  if (view === 'food') { exState.tab = 'food'; }
  if (view === 'lost') { lostOpen = sub || null; }
  if (view === 'sos') { survOpen = sub || null; }
  const v = view === 'tool' || view === 'ifi' ? 'plan' : ['buy', 'c', 'wish', 'late', 'forward', 'stories', 'rules', 'say', 'community', 'class', 'into', 'search', 'food'].includes(view) ? 'explore' : view === 'me' || view === 'map' || view === 'parking' ? view : MORE.pages.includes(view) || view === 'pickup' || KIT.pages[view] || DAILY.pages[view] || DISC.pages[view] ? 'more' : view === 'lost' || view === 'sos' ? 'help' : NAV.some(n => n[0] === view) || view === 'plan' ? view : 'home';
  [...new Set([...NAV.map(n => n[0]), 'plan', 'map', 'parking', 'more'])].forEach(k => { $('v-' + k).hidden = k !== v; }); STATS.page(location.hash);
  document.querySelectorAll('[data-nav]').forEach(a => { if (a.dataset.nav === (v === 'plan' || /^(day|passport|missing)/.test(view) ? 'me' : v === 'more' || v === 'map' || v === 'parking' ? 'explore' : v)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (v === 'home') renderHome();
  if (v === 'explore') { if (view === 'explore') exState.tab = sub || 'hub'; if (view === 'explore' && sub === 'collections') collOpen = null; if (view === 'explore' && sub === 'classes') { classOpen = null; } if (view === 'explore' && sub === 'into') intoOpen = null; renderExplore(); }
  if (v === 'money') { moneyTab = sub || 'hub'; renderMoney(); }
  if (view === 'plan' && !sub) return go('me');
  if (v === 'plan') { if (sub && view !== 'tool') planTab = sub; renderPlan(); }
  if (v === 'me') { renderMe(); if (/^(look|progress)$/.test(sub || '')) setTimeout(() => ($('me-' + sub) || $(sub))?.scrollIntoView?.({ block: 'start' }), 60); else window.scrollTo?.(0, 0); }
  if (LASTOK.test(view) && sub) setTimeout(() => { if (location.hash === h) { const t = document.querySelector('.view:not([hidden]) h1')?.textContent.trim(); if (t) store.set('last', { u: h.slice(1), t: t.slice(0, 80) }); } }, 900);
  if (v === 'map' || v === 'parking') openMapView(v, [sub, sub2, sub3].map(x => x ? decodeURIComponent(x) : x));
  if (v === 'help') renderHelp(view === 'lost' ? 'lost' : view === 'sos' ? 'survival' : sub);
  if (v === 'more') { $('v-more').onchange = null; const pg = view === 'pickup' ? pickup : KIT.pages[view] || DAILY.pages[view] || DISC.pages[view]; if (pg) { /* first, so a page can put its own on top */ $('v-more').onclick = e => { const k = e.target.closest('[data-copy]'); if (k) return copy(k.dataset.copy); const o = e.target.closest('[data-open]'); if (o) showResource(o.dataset.open); }; view === 'gameplan' ? pg(sub, sub2) : pg(['start', 'letters'].includes(view) && sub2 ? [sub, sub2, sub3].filter(Boolean).join('/') : sub ? decodeURIComponent(sub) : sub);  } else { MORE.render(view, ...[sub, sub2, sub3].map(x => x ? decodeURIComponent(x) : x)); if (PKON && view === 'friends') $('fro')?.insertAdjacentHTML('beforebegin', `<a class="pkin" href="#pickup">${ART.draw('ball')}<span><b>Slug Pickup</b><small>Basketball and other casual games. Come alone.</small></span>${ic('chevron')}</a>`); } window.scrollTo?.(0, 0); }
  chrome(v, h.slice(1) || 'home');
  if (!sub) window.scrollTo?.(0, 0);
}
/* the quick first look (index.html) steps aside once the real page is drawn */
function whenDrawn(f, n = 0) { const v = document.querySelector('.view:not([hidden])'); if (v && v.querySelector('h1,h2') || n > 120) return f(); setTimeout(() => whenDrawn(f, n + 1), 50); }
addEventListener('hashchange', route);
/* ---------- campus map and parking (map.js, loaded only when opened) ---------- */
let mapLib = null; const VQ = (v => v ? '?v=' + v : '')(document.querySelector('meta[name=app-version]')?.content); // same version for every file, so an update never mixes old and new
function loadScript(src) { return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src + (/\?/.test(src) ? '' : VQ); const end = f => () => { window.SSLoads--; if (window.document) f(); }; window.SSLoads = (window.SSLoads || 0) + 1; s.onload = end(ok); s.onerror = end(() => no(new Error(src))); document.head.appendChild(s); }); } // SSLoads: how many files are still on the way, so checks can wait for them instead of guessing
function placeOpen(p) { // only says open or closed when there is something solid behind it
  if (p.always) return { open: true, label: 'Listed as open 24/7' }; if (p.closed) return { open: false, label: 'Temporarily closed' };
  if (p.lib) { const l = LIVE.library && liveFresh('library') && (LIVE.library.locations || []).find(x => (p.lib === 'mchenry' ? /McHenry/ : /Science/).test(x.name)); if (!l) return null; if (/closed/i.test(l.today || '')) return { open: false, label: 'Closed today' }; const m = String(l.today || '').match(/(\d+)(?::(\d+))?\s*([ap])m?\s*[–-]\s*(\d+)(?::(\d+))?\s*([ap])m?/i); if (!m) return null; const T = (h, n, a) => (+h % 12) * 60 + +(n || 0) + (a.toLowerCase() === 'p' ? 720 : 0); const o = T(m[1], m[2], m[3]); let c = T(m[4], m[5], m[6]); if (c <= o) c += 1440; const n = L.laNow().min; const on = n >= o && n < c; return { open: on, label: (on ? 'Open now, ' : 'Closed now, ') + l.today }; }
  if (p.m) { const l = diningLoc(p.m); if (!diningState().regular) return { open: false, label: 'Special hours or closed for ' + diningState().why }; const t = (l.hours || []).filter(h => h.days.includes(L.laNow().dow)); if (!(l.hours || []).length) return null; const on = t.find(openNow); return on ? { open: true, label: 'Usually open now' } : { open: false, label: 'Usually closed now' }; }
  return null;
}
async function openMapView(v, parts) {
  const el = $('v-' + v);
  if (!window.SSMap) { el.innerHTML = `<div class="loadb" role="status">${slug('slug load-slug', '', 'look')}<p>Unfolding the map…</p></div>`;
    try { await (mapLib = mapLib || loadScript('map.js')); } catch (e) { mapLib = null; el.innerHTML = `<div class="panel" style="margin-top:20px"><h2>This page didn’t load</h2><p>Check your connection and try again, or use the official pages.</p><div class="row"><a class="btn small" href="https://maps.ucsc.edu/" target="_blank" rel="noopener">UCSC map ${ic('ext')}</a><a class="btn ghost small" href="https://transportation.ucsc.edu/parking/campus-parking-map/" target="_blank" rel="noopener">Parking map ${ic('ext')}</a></div></div>`; return; }
    window.SSMap.init({ esc, ic, go, openSheet, closeSheet: closeOnboard, toast, store, placeOpen, showResource, photo: k => window.SSPhoto.one(k), hasPhoto: k => window.SSPhoto.has(k), fmtDate: iso => fmt(Dt(iso)) + ', ' + iso.slice(0, 4) }); }
  if (el.hidden) return; (v === 'map' ? window.SSMap.renderMap : window.SSMap.renderParking)(el, ...parts);
}
setTimeout(() => { loadLive().then(() => { if (!$('v-home').hidden && $('liveBox')) $('liveBox').innerHTML = liveHTML(); }); }, 0);
setTimeout(() => { if (CFG.siteUrl) loadOfferings().then(() => { if (offerings && exState.tab === 'classes' && !$('v-explore').hidden) renderExplore(); }); }, 0);

/* ---------- header tools ---------- */
function setTheme(t) { if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; store.set('theme', t); $('themeBtn').innerHTML = ic(isDark() ? 'sun' : 'moon'); }
const isDark = () => (document.documentElement.dataset.theme || (matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
$('themeBtn').addEventListener('click', () => { setTheme(isDark() ? 'light' : 'dark'); paintSky(); });
setTheme(store.get('theme', null));
$('profileBtn').innerHTML = ic('user');
$('profileBtn').addEventListener('click', () => go('me')); $('profileBtn').setAttribute('aria-label', 'My UCSC'); $('profileBtn').title = 'My UCSC';
$('checkedDate').textContent = D.checked;

/* ---------- HOME ---------- */
function greeting() { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; }
function quarterLine() {
  const n = quarterNow(); if (!n) return 'See the academic calendar for quarter dates';
  if (n.before) return `${n.q.n} starts in ${n.days} day${n.days === 1 ? '' : 's'}`;
  if (n.week > 10) return `Finals week · ${n.q.n}`;
  return `Week ${n.week} of ${n.q.n}`;
}
function upcoming(n = 3) { const t = today(); return D.deadlines.map(e => ({ ...e, date: Dt(e.d) })).filter(e => e.date >= t).sort((a, b) => a.date - b.date).slice(0, n); }
function dayIdea() {
  const pool = R.filter(r => !marks[r.id] && r.$ !== 'need' && r.c !== 'Health');
  if (!pool.length) return null;
  const t = today(); const seed = t.getFullYear() * 400 + t.getMonth() * 32 + t.getDate();
  return pool[seed % pool.length];
}
function statsHTML() {
  const disc = Object.values(marks).filter(v => v === 'new').length;
  const bdone = D.bucket.filter(b => bucket[b.t]).length;
  const totalSaved = Object.values(savings).reduce((a, b) => a + b, 0);
  const tracked = Object.values(apps).filter(Boolean).length;
  return `<div class="stats">
    <div class="stat"><b>${disc}</b><span>secrets new to you, out of ${R.length}</span><div class="bar"><i style="width:${disc / R.length * 100}%"></i></div></div>
    <a class="stat" href="#plan/bucket" style="text-decoration:none;color:inherit"><b>${bdone}/${D.bucket.length}</b><span>bucket list done</span><div class="bar"><i style="width:${bdone / D.bucket.length * 100}%"></i></div></a>
    <div class="stat"><b>$${totalSaved.toLocaleString()}</b><span>saved, from amounts you logged</span></div>
    <a class="stat" href="#money/finder" style="text-decoration:none;color:inherit"><b>${tracked}</b><span>funding applications tracked</span></a>
  </div>`;
}
function refreshStats() { const s = document.querySelector('#v-home .stats'); if (s && !$('v-home').hidden) s.outerHTML = statsHTML(); }
function goalsHTML(active) {
  return `<div class="goals" role="group" aria-label="Goals">${GOALS.map(g => `<button type="button" class="goal" data-goal="${g.k}" aria-pressed="${active === g.k}">${ic(g.i)}${esc(g.t)}</button>`).join('')}<button type="button" class="goal sos" data-goal="sos">${ic('buoy')}Get help now</button></div>`;
}
function onGoal(e) { const b = e.target.closest('[data-goal]'); if (!b) return; if (b.dataset.goal === 'sos') { go('help'); return; } const k = b.dataset.goal; exState = { ...exState, tab: 'secrets', goal: exState.goal === k && !$('v-explore').hidden ? null : k, q: '', cat: 'All' }; go('explore/secrets'); renderExplore(); }
const EXAMPLES = ['I’m broke and need food', 'I want to make music', 'I need an internship', 'I want to meet people', 'I have two hours between classes', 'Something fun tonight', 'Somewhere quiet to study', 'What’s free with my student ID?'];
let events = null; // {fetchedAt, source, events:[...]} from data/events.json, only when deployed with the events job
function upcomingEvents() {
  if (!events || !Array.isArray(events.events)) return [];
  if (Date.now() - Date.parse(events.fetchedAt) > 3 * 864e5) return []; // stale feed: show nothing rather than wrong info
  const now = Date.now();
  return events.events.map(e => { const s = Date.parse(e.start), en = e.end ? Date.parse(e.end) : s + 2 * 36e5; return { ...e, s, en }; })
    .filter(e => !isNaN(e.s) && e.en > now && e.s < now + 7 * 864e5).sort((a, b) => a.s - b.s);
}
const evTime = e => { const d = new Date(e.s); const t = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); const day = days(today(), new Date(d.getFullYear(), d.getMonth(), d.getDate())); return (e.s <= Date.now() ? 'Happening now' : day === 0 ? 'Today ' + t : day === 1 ? 'Tomorrow ' + t : d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) + ' ' + t); };
function inQuarterNow() { const n = quarterNow(); return !!(n && !n.before && n.week <= 10); }
function hoursList() {
  const now = new Date(); const ctx = { inQuarter: inQuarterNow() };
  const order = { open: 0, closed: 1, paused: 2, unknown: 3 };
  return D.hours.map(h => ({ h, st: L.hoursStatus(h, now, ctx) })).sort((a, b) => order[a.st.state] - order[b.st.state]);
}
function hoursRow({ h, st }) {
  const lab = st.state === 'open' ? (st.until ? 'Usually open until ' + L.fmtTime(st.until) : 'Open 24/7') : st.state === 'paused' ? st.why : st.state === 'closed' ? 'Usually closed now' : 'Hours unknown';
  return `<a class="hrow" href="${esc(h.u)}" target="_blank" rel="noopener"><span class="dot ${st.state}" aria-hidden="true"></span><span class="hmain"><b>${esc(h.t)}</b><small>${esc(lab)}${h.note && st.state !== 'paused' ? ' · ' + esc(h.note) : ''}</small></span>${ic('ext')}</a>`;
}
// Every slug in the app is this drawing. The classes are the joints: styles.css blinks them, slug.js moves the one on Home.
const SL_EYE = (x, y) => `<g class="sl-eye" transform="translate(${x} ${y})"><circle r="6" fill="#fff" stroke="#1d2a3a" stroke-width="3"/><g class="sl-pu" transform="translate(1 .5)"><circle r="2.6" fill="#1d2a3a"/><circle cx=".9" cy="-.9" r=".8" fill="#fff"/></g><g class="sl-lid" opacity="0"><circle r="6" fill="#f7c531" stroke="#1d2a3a" stroke-width="3"/><path d="M-3.600 .6q3.600 3 7.200 0" fill="none" stroke="#1d2a3a" stroke-width="2.200" stroke-linecap="round"/></g></g>`;
const SL_STALK = (c, d, x, y) => `<g class="sl-stk ${c}"><path d="${d}" fill="none" stroke="#1d2a3a" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f7c531" stroke-width="3.5" stroke-linecap="round"/>${SL_EYE(x, y)}</g>`;
const SL_MAG = '<g class="sl-mag"><path d="M163 70L173 88" stroke="#1d2a3a" stroke-width="8" stroke-linecap="round"/><path d="M163 70L173 88" stroke="#9a5b33" stroke-width="4.5" stroke-linecap="round"/><circle cx="159" cy="57" r="13" fill="#cfeef5" fill-opacity=".6" stroke="#1d2a3a" stroke-width="3.5"/><path d="M152 51A8 8 0 0 1 160 47" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>';
const SL_BODY = '<path class="sl-body" d="M18 98C10 98 8 90 16 86C30 80 52 82 70 80C84 78 92 70 96 58C100 44 112 34 126 36C140 38 148 50 146 64C144 80 134 92 118 97C100 102 60 100 18 98Z" fill="#f7c531" stroke="#1d2a3a" stroke-width="3" stroke-linejoin="round"/><path class="sl-foot" d="M22 97C60 99 98 100 118 96" fill="none" stroke="#e0a91a" stroke-width="4" stroke-linecap="round"/><ellipse class="sl-spot" cx="48" cy="88" rx="4" ry="2.4" fill="#d99a12"/><ellipse class="sl-spot" cx="66" cy="86" rx="3" ry="2" fill="#d99a12"/><ellipse class="sl-spot" cx="34" cy="91" rx="2.6" ry="1.7" fill="#d99a12"/><path class="sl-mant" d="M98 56C104 46 114 41 124 42C134 43 140 50 140 58" fill="none" stroke="#e0a91a" stroke-width="3" stroke-linecap="round"/><g class="sl-pack"><path d="M82 62C92 62 98 68 99 80" fill="none" stroke="#0b2a47" stroke-width="4" stroke-linecap="round"/><rect x="56" y="58" width="30" height="28" rx="9" fill="#14467a" stroke="#1d2a3a" stroke-width="3"/><rect x="61" y="70" width="20" height="10" rx="4" fill="#0e3760" stroke="#1d2a3a" stroke-width="2"/><path d="M61 64H81" stroke="#f7c531" stroke-width="2.5" stroke-linecap="round"/></g>' + SL_STALK('sl-l', 'M120 40C118 28 114 20 110 14', 109, 12) + SL_STALK('sl-r', 'M132 42C134 30 138 22 142 16', 143, 14) + '<g class="sl-face"><ellipse cx="140" cy="66" rx="4" ry="2.5" fill="#f29b6b" opacity=".7"/><path class="sl-mouth" d="M128 66C131 71 137 71 140 67" fill="none" stroke="#1d2a3a" stroke-width="2.6" stroke-linecap="round"/><ellipse class="sl-oh" opacity="0" cx="134" cy="69" rx="4" ry="5" fill="#7a2f22" stroke="#1d2a3a" stroke-width="2.400"/></g>';
const SLUG_INNER = SL_BODY + SL_MAG;
// The one that lives on Home
const LIVE_SLUG = `<svg viewBox="0 0 180 120" aria-hidden="true" focusable="false"><ellipse class="sl-sh" cx="84" cy="101" rx="70" ry="4" fill="#000" opacity=".22"/><g class="sl-all">${SL_BODY}<g class="sl-prop"></g></g><g class="sl-z" opacity="0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M150 22h10l-10 11h10"/><path d="M166 4h7l-7 8h7"/></g></svg>`;
const SLUG_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"> <defs><clipPath id="c"><rect width="180" height="180" rx="40"/></clipPath></defs> <g clip-path="url(#c)"> <rect width="180" height="180" fill="#0b3a66"/> <circle cx="120" cy="54" r="64" fill="#f7c531" opacity=".13"/> <path d="M0 156 C40 144 70 166 110 154 C140 146 160 152 180 146 V180 H0Z" fill="#1f7a8c" opacity=".45"/> <g transform="translate(-62 22) scale(1.34)"> <!-- body --> <path d="M18 98 C10 98 8 90 16 86 C30 80 52 82 70 80 C84 78 92 70 96 58 C100 44 112 34 126 36 C140 38 148 50 146 64 C144 80 134 92 118 97 C100 102 60 100 18 98 Z" fill="#f7c531" stroke="#1d2a3a" stroke-width="3" stroke-linejoin="round"/> <!-- foot fringe --> <path d="M22 97 C60 99 98 100 118 96" fill="none" stroke="#e0a91a" stroke-width="4" stroke-linecap="round"/> <!-- spots --> <ellipse cx="48" cy="88" rx="4" ry="2.4" fill="#d99a12"/><ellipse cx="66" cy="86" rx="3" ry="2" fill="#d99a12"/><ellipse cx="34" cy="91" rx="2.6" ry="1.7" fill="#d99a12"/> <!-- mantle --> <path d="M98 56 C104 46 114 41 124 42 C134 43 140 50 140 58" fill="none" stroke="#e0a91a" stroke-width="3" stroke-linecap="round"/> <!-- backpack --> <g> <path d="M82 62 C92 62 98 68 99 80" fill="none" stroke="#0b2a47" stroke-width="4" stroke-linecap="round"/> <rect x="56" y="58" width="30" height="28" rx="9" fill="#14467a" stroke="#1d2a3a" stroke-width="3"/> <rect x="61" y="70" width="20" height="10" rx="4" fill="#0e3760" stroke="#1d2a3a" stroke-width="2"/> <path d="M61 64 H81" stroke="#f7c531" stroke-width="2.5" stroke-linecap="round"/> </g> <!-- eyestalks --> <path d="M120 40 C118 28 114 20 110 14" fill="none" stroke="#1d2a3a" stroke-width="7" stroke-linecap="round"/> <path d="M120 40 C118 28 114 20 110 14" fill="none" stroke="#f7c531" stroke-width="3.5" stroke-linecap="round"/> <path d="M132 42 C134 30 138 22 142 16" fill="none" stroke="#1d2a3a" stroke-width="7" stroke-linecap="round"/> <path d="M132 42 C134 30 138 22 142 16" fill="none" stroke="#f7c531" stroke-width="3.5" stroke-linecap="round"/> <circle cx="109" cy="12" r="6" fill="#fff" stroke="#1d2a3a" stroke-width="3"/><circle cx="110.5" cy="12.5" r="2.6" fill="#1d2a3a"/> <circle cx="143" cy="14" r="6" fill="#fff" stroke="#1d2a3a" stroke-width="3"/><circle cx="144" cy="14.5" r="2.6" fill="#1d2a3a"/> <!-- cheek + smile --> <ellipse cx="140" cy="66" rx="4" ry="2.5" fill="#f29b6b" opacity=".7"/> <path d="M128 66 C131 71 137 71 140 67" fill="none" stroke="#1d2a3a" stroke-width="2.6" stroke-linecap="round"/> <!-- magnifying glass --> <g> <line x1="163" y1="70" x2="173" y2="88" stroke="#1d2a3a" stroke-width="8" stroke-linecap="round"/> <line x1="163" y1="70" x2="173" y2="88" stroke="#9a5b33" stroke-width="4.5" stroke-linecap="round"/> <circle cx="159" cy="57" r="13" fill="#cfeef5" fill-opacity=".6" stroke="#1d2a3a" stroke-width="3.5"/> <path d="M152 51 A8 8 0 0 1 160 47" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/> </g> </g> </g></svg>';
/* ---------- mascot ---------- */
// The same slug with a mood: closed eyes at night, a wave of hearts for care pages, and so on. Drawn on top of the original.
const LID = '<path d="M103.500 12a6 6 0 0 1 11 0zM137.500 14a6 6 0 0 1 11 0z" fill="#f7c531" stroke="#1d2a3a" stroke-width="2.4" stroke-linejoin="round"/>';
const MOOD = {
  sleep: '<path d="M103 12a6 6 0 1 1 12 0a6 6 0 1 1-12 0M137 14a6 6 0 1 1 12 0a6 6 0 1 1-12 0" fill="#f7c531" stroke="#1d2a3a" stroke-width="3"/><path d="M105 13q4 3 8 0M139 15q4 3 8 0" fill="none" stroke="#1d2a3a" stroke-width="2.4" stroke-linecap="round"/><g fill="none" stroke="var(--mut,#667)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="md-z"><path d="M64 34h10l-10 11h10"/><path d="M80 14h7l-7 8h7"/></g>',
  care: '<g fill="#e2725b" class="md-h"><path d="M70 42c-7-6-11-9-11-14a6 6 0 0 1 11-3a6 6 0 0 1 11 3c0 5-4 8-11 14z"/><path d="M86 20c-4-3-6-5-6-8a3.500 3.500 0 0 1 6-2a3.500 3.500 0 0 1 6 2c0 3-2 5-6 8z"/></g>',
  look: LID + '<g fill="none" stroke="var(--mut,#667)" stroke-width="4" stroke-linecap="round"><path d="M66 22a8 8 0 1 1 11 8c-3 1-3 3-3 6"/><path d="M74 45v.1"/></g>',
  yay: '<g stroke-width="3.500" stroke-linecap="round" fill="none"><path d="M70 40l-6-8" stroke="#e2725b"/><path d="M82 28l-2-10" stroke="#2f7a56"/><path d="M58 52l-10-3" stroke="#1f7a8c"/><path d="M98 4l-1-3" stroke="#e2725b"/></g><path d="M127 65q7 9 14 1z" fill="#1d2a3a"/>',
  oops: LID + '<path d="M128 70q6-5 12 0" fill="none" stroke="#f7c531" stroke-width="6"/><path d="M128 70q6-4 12 0" fill="none" stroke="#1d2a3a" stroke-width="2.600" stroke-linecap="round"/>'
};
const slug = (cls = 'slug', label = '', mood = '') => `<svg class="${cls}" viewBox="0 0 180 120" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${SLUG_INNER}${MOOD[mood] || ''}</svg>`;
const SCENE = `<svg class="scene" viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <g fill="#1f4f43" opacity=".55">${[[30, 70], [80, 110], [130, 60], [190, 95], [240, 50], [960, 80], [1010, 120], [1070, 60], [1120, 100], [1170, 70]].map(([x, h]) => `<path d="M${x} ${200 - h - 60} l14 26 h-8 l16 26 h-9 l17 26 h-12 v${h - 18} h-12 v-${h - 18} h-12 l17 -26 h-9 l16 -26 h-8 z"/>`).join('')}</g>
  <path d="M0 168 C120 150 220 176 340 162 C470 147 560 170 690 158 C820 146 930 168 1050 156 C1120 150 1170 154 1200 150 V200 H0Z" fill="#1f7a8c" opacity=".55"/>
  <path d="M0 182 C140 170 260 190 400 180 C540 170 660 188 800 178 C940 168 1060 186 1200 176 V200 H0Z" fill="#2a95a8" opacity=".45"/>
</svg>`;

/* ---------- search suggestions ---------- */
function spell(q) { const v = searchDocs()._vocab || (L.searchDocs(searchDocs(), 'food', { limit: 1 }), searchDocs()._vocab); return FT.correct(q, L.editDistance, v); }
const placeFor = t => { if (!FINDER) return null; const x = FINDER.find(t, 1, 4)[0]; return x && x.y ? x : null; };
function findAnswer(q) { const g = window.SSIntent.guess(q), f0 = FT.answer(q), n0 = L.laNow(), b0 = !(PKON && f0 && f0.id === 'pickup') && window.SSBro.find(q, { date: n0.date, min: n0.min }), plain = b0 && (b0.id === 'b-roomie' && f0 && f0.id === 'friendhelp' || /^b-(classhelp|lostcampus)$/.test(b0.id) && f0 && f0.id === 'lostfeel'), hard = b0 && /^b-(touched|eatworry|heavy|use|fraud|parentsick|divorce|lostfriend|rentscam|fellthru|leavedorm|dormcost|aptbroke|lease|mates|homefind|avgrent|fourone|gradclass|toolate|findpath|cmpcar|noconn|bacademy|bm-[a-z]+)$/.test(b0.id) && !(f0 && /^(call911|overdose|friendcrisis|followed|alcohol)$/.test(f0.id)), bro = b0 && (hard || plain || !(f0 && f0.s) && !(g && g.s && g.score >= 3)) ? b0 : null; /* a crisis answer always wins */ if (f0 && f0.id === 'call911') return f0; if (b0 && /^b-x-/.test(b0.id) && !(f0 && /^(overdose|friendcrisis)$/.test(f0.id))) return b0; const tr = TOUR.answer(q); if (tr) return tr; const sg = !(f0 && f0.s) && !(g && g.s) && !(b0 && b0.s) && !CRISIS_RE.test(q) && !L.detectIntent(q).selfharm && FT.sig(q, window.SSLex); if (sg) return sg; const dm = dreamAnswer(q), nx = (x => x && x.id === 'n-drm' && dm ? dm : x)(window.SSBro.next(q)), hot = (f0 && f0.s) || (g && g.s && g.score >= 3) || (b0 && b0.s); if (nx && (nx.id === 'n-homelesshelp' || !hot) && !CRISIS_RE.test(q) && !L.detectIntent(q).selfharm) return nx; const wd = !bro && KIT.word(q); if (wd) return { id: 'word', t: wd[0] + (wd[1] ? ': ' + wd[1] : ''), say: wd[2], a: [[wd[3] ? 'Show me more' : 'UCSC dictionary', wd[3] || 'sheet/words'], ...(wd[3] ? [['UCSC dictionary', 'sheet/words']] : [])], score: 3 }; const ca = (!((f0 && f0.s) || (g && g.s) || (b0 && b0.s)) || (/\b(become|becoming|career|(want|going|trying|how) to be|wanna be|how can i be|can i be an?|(being|into|to be) an? \w+|med(ical)? school|patient (care|experience) hours|shadow (a )?doctors?)\b/i.test(q) && !/hurt|sick|die|dying|dead|kill|suicid|depress|anxi|panic|\bpain|assault|rape|abus|overdos|pills|unsafe|scared|crisis|alone|hopeless|cry|hungry|eaten|starv|homeless|(place|where) to sleep|evict|kicked (me )?out/i.test(q))) && !/\b(hungry|starving|(haven'?t|havent|not) eaten|no food|homeless|(place|where) to sleep|kicked (me )?out|evicted)\b/i.test(q) && window.SSCareer.find(q); if (!hot && dm && !(ca && dm.main && ca.c === dm.main && /intern|job|career|hire|experience|salary|pay|resume|interview|major|degree/i.test(q))) return dm; if (ca) { const c = careerAnswer(ca); if (dm && dm.drm) c.a = [...c.a.slice(0, 1), ['Make it my dream', 'dream/' + dm.drm], ...c.a.slice(1)].slice(0, 4); return c; } return FT.walkAnswer(q, placeFor) || bro || (g && /^i-(breakup|safety|intl|hikeclub|scamlist|keys)$/.test(g.id) ? g : null) || ((a, strong) => a && strong && /^(new|missing|gap|lostfeel|hiddenplaces|date|friends|job|nearme|foodnear|charger|missing)$/.test(a.id) ? g : a)(FT.answer(q), g && g.score >= 3) || g || ownDream(q); } // exact answers first, then our best reading of what they mean
let KNOWN = null; const noClue = q => { if (!KNOWN) KNOWN = new Set((JSON.stringify(searchDocs().map(d => [d.title, d.text, d.kw])) + FT.answers.map(x => x.re.source).join(' ') + [...(window.SSLex ? window.SSLex.D.flatMap(d => [d.n, ...d.w]) : [])].join(' ') + ' ' + FT.sigWords).toLowerCase().split(/[^a-z]+/).filter(w => w.length > 2).map(w => w.slice(0, 5))); const w = L.norm(q).split(' ').filter(x => x.length > 3 && /^[a-z]+$/.test(x)); return w.length > 0 && w.length < 5 && w.filter(x => !KNOWN.has(x.slice(0, 5))).length * 2 >= w.length; };
/* "movie star" or "I want to be a surgeon": the dream they named, never the closest one. Two meanings? Ask. Words for help ("doctor", "therapist") only count when they want to BE one. */
const SOFT = /^(intern|job|grad|transfer|gpa|major|early|friends|confident|healthy|abroad|lost|free|hoops|parent|world)$/, SERVICE = /^(doctor|nurse|healthpro|rehab|therapist|lawyer|social|detective|firstresp|faith|beauty|trades|travel|pubhealth)$/;
function dreamAnswer(q) {
  const X = window.SSLex; if (!X || CRISIS_RE.test(q) || L.detectIntent(q).selfharm || /\b(help me find|where (is|can i|do i)|near me|appointment|sick|hurt|hungry|homeless|scared|for (my|a) class|require(d|ments?) for|minor in|declare)\b/i.test(q)) return null;
  const w = X.wish(q), ex = X.exact(q), one = L.norm(q).split(' ').length <= 2, job = /(er|ers|or|ors|ist|ists|ian|ians|star|stars|actress|athlete|model|dj|chef|pilot|astronaut|ceo|artist|coach|agent|architect|musician|comic|director|analyst|celebrity|engineer|attorney|diplomat|entrepreneur|idol)$/i.test(q.trim()); if (!w && !(ex && job) && !(one && job)) return null;
  const r = X.read(q); if (r.guess || (r.ask && r.ask.soft)) return null; const ids = r.ids.filter(i => !SOFT.test(i)); if (!w && ids.length !== 1 && !r.ask) return null; if (!w && ids[0] && (SERVICE.test(ids[0]) || !ex)) return null; if (/\bwork(ing)? (at|in|for)\b/i.test(q) && ids.length === 1 && /^(startup|chef|beauty|trades|events|brand)$/.test(ids[0]) && !/\b(be|become|dream)\b/i.test(q)) return null;
  if (ids.length === 1 && /\b(mak(e|ing)|do(ing)?|play(ing)?|learn(ing)?|try(ing)?|get(ting)? into) (some |more |my )?(music|songs|art|films?|videos|games?|guitar|piano)\b/i.test(q) && !/\b(be|become|professional\w*|career|living|famous|star|dream|full.?time|sell out|signed)\b/i.test(q)) return null; // doing it for fun is its own answer
  const say = 'dream/' + encodeURIComponent('say=' + q.slice(0, 200));
  if (r.ask && !ids.length) { if (w && !/\b(be|become|becoming|career|dream|famous|work in)\b/i.test(q)) return null; if (!w && !/^(producer|designer|artist|engineer|star|famous|celebrity|superstar|director|performer|entertainer|gamer|analyst|researcher|editor|model|coach)s?$/i.test(L.norm(q))) return null; return { id: 'dm-ask', score: 6, t: r.ask.q, say: 'That word covers a few different lives. Pick the one you mean.', a: r.ask.ids.map(i => [X.name(i), 'dream/' + i]) }; }
  if (!ids.length) return null;
  if (ids.length > 1) return { id: 'dm-many', score: 6, t: 'You can work on all of that', say: `${ids.map(X.name).join(', ')}. I’ll put them in one plan, with what to do this week for each.`, a: [['Make my plan', say], ['Pick from every dream', 'dream']] };
  const d = X.by[ids[0]], g = r.genre === 'rap' ? 'hip-hop ' : ''; return { id: 'dm-' + d.id, drm: d.id, main: d.main, score: 6, t: d.id === 'startup' && !/entrepre|founder|ceo/i.test(q) ? 'Start a business' : d.n, say: `Here’s the plan${g ? ' for a hip-hop artist' : ''}, starting with what you can do today. Any major can do this.`, a: [['Open my plan', r.ids.length > 1 || r.lv || r.genre ? say : 'dream/' + d.id], ...(d.main ? [['Jobs and how people get them', 'gameplan/' + d.main]] : []), ...(d.id === 'startup' ? [['Money and help for it here', 'into/startup']] : []), ['Other dreams', 'dream']] };
}
// not a path we know, but they said they want to be it. Used only when nothing else fits
const ownDream = q => { const X = window.SSLex; if (!X || !/\b(be|become|becoming|dream)\b/i.test(q) || !X.wish(q)) return null; const r = X.read(q); return r.own && !r.guess && !r.ids.length && !/^(ra|ta|tutor|reader|leader|resident|student|roommate|on time|involved|part of)\b/i.test(r.own) ? { id: 'dm-own', score: 2.6, t: r.own.replace(/^./, c => c.toUpperCase()), say: 'I don’t have a ready-made plan for that one, and I won’t pretend I do. Here’s how you’d start it from UCSC.', a: [['Start here', 'dream/' + encodeURIComponent('own:' + r.own)], ['Pick from every dream', 'dream']] } : null; };
async function fillDream(a) { const box = $('drBox'); if (!box) return; try { await Promise.all([window.SS_DR ? 0 : loadScript('dream.js')]); } catch (e) { box.remove(); return; } const b = $('drBox'), d = b && window.SS_DR.by(a.drm); if (!d) return; const s = d.s; b.innerHTML = `<div class="cgsec"><p>${esc(d.say)}</p><h3>Start with these</h3><ol class="cgsteps">${[...(s['!'] || []), ...(s['@'] || []), ...(s['+'] || [])].slice(0, 4).map(([t, u]) => `<li>${esc(t)}${u ? ` <a href="#${esc(u)}">Show me</a>` : ''}</li>`).join('')}</ol></div>`; }
// a career question gets one answer, one first move, and then a plan (loaded after, from gameplan.js)
function careerAnswer(c) {
  if (c.t) return c; const S = window.SSCareer, w = c.w || 'zero', st = S.SIT[w];
  if (!c.c) { const mj = myCareers()[0]; return { id: c.id, score: 6, t: st[0], say: st[1], a: [[mj ? 'Open my plan' : 'Make my plan', mj ? `gameplan/${mj}/${w}` : 'gameplan/any/' + w], ['No internship yet?', 'late'], ['Paid campus internships', 'r/cuip']], cg: { c: mj || '', w, gen: 1 } }; }
  return { id: c.id, score: 6, t: CNAME[c.c] || 'Here’s how people get there', say: c.say, a: [[c.w ? 'Open this plan' : 'Make my plan', `gameplan/${c.c}${c.w ? '/' + c.w : ''}`], ...(HOBBY[c.c] ? [[HOBBY[c.c][0], 'into/' + HOBBY[c.c][1]]] : []), ['Is it for me? See my major', 'major']], cg: { c: c.c, w } };
}
const HOBBY = { music: ['Start making music', 'music'], startup: ['Start a business here', 'startup'], film: ['Start making films', 'film'], game: ['Start making games', 'gamedev'], art: ['Start making art', 'art'], sports: ['Get into sports', 'sports'], write: ['Start writing', 'writing'], swe: ['Start coding', 'swe'], data: ['Start with AI and data', 'ai'], ux: ['Start designing', 'design'] };
const CNAME = { therapy: 'Want to be a therapist?', clinical: 'Getting into health care', law: 'Want to be a lawyer?', finance: 'Getting into banking and finance', sports: 'Working in sports', music: 'Want to be a producer, or work in music?', game: 'Making games for a living', ux: 'Getting into design', data: 'Getting into data and AI', hard: 'Getting into hardware', swe: 'Getting a software internship', acct: 'Getting into accounting', econres: 'Getting into economics research', biz: 'Getting into business', startup: 'Starting something of your own', pubh: 'Getting into public health', biores: 'Getting into biotech and labs', chem: 'Getting a chemistry job', eco: 'Working with animals and nature', env: 'Working on the environment', gov: 'Working in government', social: 'Working for a cause', teach: 'Want to teach?', write: 'Writing for a living', film: 'Getting into film', art: 'Working in art', stage: 'Working in theater', lang: 'Working with languages', phys: 'Getting into physics and space', math: 'Turning math into a job', psych: 'Working in psychology' };
const FIT = { soft: /tech|comput/i, hard: /tech|engineer/i, math: /math|tech|science/i, phys: /science|tech/i, chem: /science|chem|biotech/i, bio: /bio|science|health/i, eco: /marine|environ|ocean|science/i, earth: /environ|ocean|science/i, health: /health|bio/i, econ: /econ/i, psych: /social|psych/i, soc: /social|communit/i, anth: /social/i, pol: /social|public|tribal/i, edu: /science|social|teach/i, hum: /humanit/i, lang: /humanit/i, art: /art/i, film: /film|media/i, game: /art|comput|film/i, stage: /art/i, music: /art/i };
window.SS_FITS = FIT;
const myCareers = () => { const m = store.get('pmaj', ''); return (m && window.SSCareer.MAJ[m]) || []; };
const loadGP = async () => { if (!window.SS_GP || !window.SS_DP) await Promise.all([loadScript('depth.js'), loadScript('gameplan.js')]); return window.SS_GP; };
async function fillCareer(ans) {
  const box = $('cgBox'); if (!box) return; const key = box.dataset.k; let G; try { G = await loadGP(); } catch (e) { box.innerHTML = '<p class="mut">The plan didn’t load. Check your connection and search again.</p>'; return; }
  if (!$('cgBox') || $('cgBox').dataset.k !== key) return;
  const g = ans.cg, c = G.C.find(x => x.id === g.c), P = c && G.build(c, g.w), steps = g.steps || (P ? [...P.today, ...P.week].slice(0, 5) : [['List everything you’ve done in two years: jobs, clubs, classes, family', '#ready'], ['Turn one class project into something you can show', '#ready'], ['Email two offices or labs and offer six steady hours a week', '#say/research'], ['Look at paid campus internships', '#r/cuip'], ['Get your resume read for free', '#r/resume']]);
  const res = (g.res || (c ? [...c.look.slice(0, 4), ...c.join.slice(0, 2)] : ['handshake', 'linkedin', 'idealist', 'reu'])).filter(k => G.R[k]), ext = u => /^https:/.test(u), at = u => ext(u) ? `href="${esc(u)}" target="_blank" rel="noopener"` : `href="${esc(u)}"`;
  const ops = KIT.live().filter(e => !e.o.few && (c ? (x => x.maj && FIT[c.f].test(x.maj))(OP.W[e.o.id] || {}) : e.o.k === (g.kind || 'job') || e.o.k === 'research')).slice(0, 3);
  box.innerHTML = `<div class="cgsec"><h3>${c ? 'Then do this' : 'Step by step'}</h3><ol class="cgsteps">${steps.map(x => `<li>${esc(x[0])}. <a ${at(x[1])}>${ext(x[1]) ? 'Open it' : 'Show me'}</a></li>`).join('')}</ol></div>
    <div class="cgsec"><h3>Open right now</h3>${ops.length ? `<ul class="cgl">${ops.map(e => `<li><a href="#opps/${e.o.k}">${esc(e.o.t)}</a> <small>${e.s.due ? 'Due ' + esc(OP.nice(e.s.due)) : 'Open all year'}</small></li>`).join('')}</ul>` : '<p class="mut">Nothing I’ve checked is open for this today. <a href="#opps">See everything that is</a>.</p>'}</div>
    <div class="cgsec"><h3>Good places outside UCSC</h3><ul class="cgl">${res.map(k => `<li><a href="${esc(G.R[k].u)}" target="_blank" rel="noopener">${esc(G.R[k].n)}</a> <small>${esc(G.R[k].d.split('. ')[0])}</small></li>`).join('')}</ul></div>
    <div class="cgsec"><h3>Talk to a person</h3><ul class="cgl"><li><a href="#r/resume">Career Success</a> <small>Free resume notes and coaching</small></li><li>${esc((x => x[0].toUpperCase() + x.slice(1))(g.ppl || (c ? c.who : 'someone a year or two ahead of you')))}. <a href="#ready/messages">What to say</a></li></ul></div>`;
}
/* recent searches: this device only, off with one tap. Anything about health, safety, money trouble or feelings is never kept */
const PRIVATE = /\b(sick|ill|hurt|pain|die|dead|death|dying|kill|suicid\w*|self.?harm|depress\w*|anxi\w*|panic|sad|lonely|alone|cry\w*|therap\w*|counsel\w*|caps|medic\w*|doctor|clinic|health|hospital|preg\w*|abort\w*|plan b|birth control|condoms?|std|sti|hiv|sex\w*|rape\w*|assault\w*|abus\w*|stalk\w*|harass\w*|drugs?|drunk|drink\w*|alcohol|weed|vap\w*|overdos\w*|naloxone|hungry|starv\w*|broke|debt|homeless|evict\w*|afford|food stamps|calfresh|undocumented|daca|immigra\w*|visa|ice|arrest\w*|police|legal|lawyer|dismiss\w*|probation|failing|disab\w*|accommodation|adhd|autis\w*|eating|trans|gay|lesbian|queer|lgbt\w*|religio\w*|parents?|family|abusive|scared|afraid|unsafe|help me|emergency|911|988)\b/i;
const RQ = { on: () => store.get('rqoff', 0) !== 1, list: () => RQ.on() ? store.get('rq', []) : [], add(q, sens) { q = String(q || '').trim().slice(0, 60); if (!RQ.on() || q.length < 2 || sens || PRIVATE.test(q)) return; const a = findAnswer(q); if (a && a.s) return; store.set('rq', [q, ...store.get('rq', []).filter(x => x.toLowerCase() !== q.toLowerCase())].slice(0, 8)); }, drop: q => store.set('rq', store.get('rq', []).filter(x => x !== q)), clear: () => store.set('rq', []), off: v => { store.set('rqoff', v ? 1 : 0); if (v) RQ.clear(); } };
function suggestions(q) {
  q = spell(q.trim()).q; if (!q) return [...RQ.list().slice(0, 4).map(x => ({ kind: 'Recent', t: x, act: () => runSearch(x) })), ...[...new Set([...WEL.tries(), ...TRY])].filter(x => !RQ.list().includes(x)).slice(0, 6 - Math.min(4, RQ.list().length))].slice(0, 6).map(x => typeof x === 'object' ? x : ({ kind: 'Try', t: x, act: () => runSearch(x) })); if (q.length < 2) return []; const out = [], seen = new Set(); const add = (kind, t, act) => { const k = t.toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push({ kind, t, act }); } };
  if (CODE_RE.test(q)) add('Class', normCode(q), () => go('class/' + codeSlug(q)));
  const a = findAnswer(q); if (a) add('Answer', a.t, () => runSearch(q));
  const n = L.norm(q); TRY.concat(EXAMPLES).filter(x => L.norm(x).includes(n)).slice(0, 2).forEach(x => add('Try asking', x, () => runSearch(x)));
  L.searchDocs(searchDocs(), q, { limit: 14 }).results.forEach(r => { if (out.length < 6) add(TYPELBL[r.doc.type] || '', r.doc.title, () => openDoc({ ...r.doc, doc: r.doc })); });
  add('Search', `See all results for “${q}”`, () => runSearch(q)); return out;
}
function attachSuggest(input, onSubmit) {
  const box = document.createElement('div'); box.className = 'suggest'; box.setAttribute('role', 'listbox'); box.id = input.id + '-sug'; box.hidden = true;
  input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('aria-controls', box.id); input.setAttribute('aria-expanded', 'false');
  input.parentElement.appendChild(box);
  let items = [], idx = -1;
  const draw = () => { box.innerHTML = items.map((s, i) => `<button type="button" role="option" tabindex="-1" id="${box.id}-${i}" aria-selected="${i === idx}" data-i="${i}"><small>${esc(s.kind)}</small><span>${esc(s.t)}</span></button>`).join(''); box.hidden = !items.length; input.setAttribute('aria-expanded', String(!!items.length)); if (idx >= 0) input.setAttribute('aria-activedescendant', `${box.id}-${idx}`); else input.removeAttribute('aria-activedescendant'); };
  let tm; input.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { items = document.activeElement === input ? suggestions(input.value) : []; idx = -1; draw(); }, 90); });
  input.addEventListener('focus', () => { loadMean(); if (!input.value.trim() && input.id === 'hq') { items = suggestions(''); idx = -1; draw(); } });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' && items.length) { idx = (idx + 1) % items.length; draw(); e.preventDefault(); }
    else if (e.key === 'ArrowUp' && items.length) { idx = (idx - 1 + items.length) % items.length; draw(); e.preventDefault(); }
    else if (e.key === 'Enter' && idx >= 0) { e.preventDefault(); const s = items[idx]; items = []; draw(); s.act(); }
    else if (e.key === 'Escape') { items = []; draw(); }
  });
  box.addEventListener('mousedown', e => e.preventDefault());
  box.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const s = items[+b.dataset.i]; items = []; draw(); s.act(); });
  input.addEventListener('blur', () => setTimeout(() => { items = []; draw(); }, 120));
}

/* ---------- home sections ---------- */
const ACTIONS = [
  ['free', 'What’s free?', 'coin'], ['job', 'Find a job', 'brief'], ['food', 'I need food', 'bowl'], ['money', 'Find money', 'money'],
  ['people', 'Meet people', 'people'], ['academic', 'Academic help', 'cap'], ['open', 'What’s open?', 'clock'], ['support', 'I need help now', 'buoy']
];
function doAction(k) {
  if (k === 'free') { exState = { ...exState, tab: 'secrets', q: '', goal: null, cat: 'All', who: 'all', type: 'freeall', saved: false }; go('explore/secrets'); renderExplore(); }
  else if (k === 'job') go('money/jobs');
  else if (k === 'food') { survCat = SURV.some(s => s.cat === 'Food') ? 'Food' : 'All'; survQ = ''; survOpen = null; go('sos'); }
  else if (k === 'people') go('explore/people');
  else if (k === 'money') go('money/pay');
  else if (k === 'open') openOpen();
  else if (k === 'academic') { exState = { ...exState, tab: 'secrets', q: '', goal: 'grades', cat: 'All', type: 'all', saved: false }; go('explore/secrets'); renderExplore(); }
  else if (k === 'support') go('help');
}
function openOpen() {
  const hl = hoursList();
  openSheet(`<p class="mut" style="margin:0 0 10px">Based on each place’s published regular hours and known break closures. Holiday and special hours can differ, so tap through before you go.</p>
  <div class="panel hours" style="box-shadow:none"><div class="hlist">${hl.map(hoursRow).join('')}</div></div>
  <h3 style="font-size:17px;margin:18px 0 8px">Official hours and maps</h3>
  <div class="mini">${[['Library hours', 'https://guides.library.ucsc.edu/libraryhours'], ['Dining halls, cafés and menus', 'https://dining.ucsc.edu/'], ['Book a study room or lounge', 'https://spaces.ucsc.edu/'], ['McHenry study rooms', 'https://guides.library.ucsc.edu/mchenry-library/study-rooms'], ['McHenry floor plans', 'https://guides.library.ucsc.edu/mchenry-library/floor-plans'], ['Campus map and directions', 'https://maps.ucsc.edu/'], ['Campus events', 'https://events.ucsc.edu/']].map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener"><span><b>${t}</b><br><small>${u.replace('https://', '')}</small></span>${ic('ext')}</a>`).join('')}</div>`, 'What’s open?');
}
function didYouKnowPool() { return R.filter(r => ['free', 'fees', 'paid', 'competitive', 'discount'].includes(r.$) && marks[r.id] !== 'knew'); }
let dykOffset = 0;
function dykPick() { const pool = didYouKnowPool(); if (!pool.length) return null; const t = today(); const seed = t.getFullYear() * 400 + t.getMonth() * 32 + t.getDate(); return pool[(seed + dykOffset) % pool.length]; }
function thisWeek() {
  const now = Date.now(), wk = 7 * 864e5, t = today(); const out = [];
  (D.weekly || []).forEach(x => { const s = Date.parse(x.start), e = Date.parse(x.end || x.start); if (e >= now && s <= now + wk) out.push({ kind: 'Featured', t: x.t, sub: x.d, u: x.u }); });
  upcomingEvents().slice(0, 3).forEach(e => out.push({ kind: e.food ? 'Free food' : 'Event', t: e.title, sub: evTime(e) + (e.location ? ' · ' + e.location : ''), u: e.url || 'https://events.ucsc.edu/' }));
  D.deadlines.map(e => ({ ...e, date: Dt(e.d) })).filter(e => e.date >= t && days(t, e.date) <= 14).slice(0, 2).forEach(e => out.push({ kind: 'Deadline', t: e.t, sub: `${fmt(e.date)} · ${days(t, e.date) === 0 ? 'today' : 'in ' + days(t, e.date) + ' days'}${e.a ? ' · approx.' : ''}`, to: 'money/dates' }));
  const n = quarterNow(); const b = n ? (n.before ? 1 : wkBucket(n.week)) : 1;
  R.filter(r => r.k.includes(b) && marks[r.id] !== 'knew').sort((a, b2) => score(b2) - score(a)).slice(0, 2).forEach(r => out.push({ kind: 'Good this week', t: r.t, sub: TYPES[r.$]?.[0] || r.c, id: r.id }));
  const social = [...(t.getMonth() >= 7 && t.getMonth() <= 9 ? ['slugstart'] : []), 'gx', 'tix', 'events', 'trips'].filter(i => byId[i]); const s = byId[social[Math.floor(days(Dt('2026-01-05'), t) / 7) % social.length]];
  if (s) out.push({ kind: 'Meet people', t: s.t, sub: TYPES[s.$]?.[0] || '', id: s.id });
  return out.slice(0, 7);
}
function closingSoon() {
  const t = today();
  return D.deadlines.map(e => ({ ...e, date: Dt(e.d), r: e.id && byId[e.id] })).filter(e => e.date >= t && days(t, e.date) <= 75 && e.r && (e.r.m || ['competitive', 'paid'].includes(e.r.$))).slice(0, 4);
}
const rowHTML = x => { const attrs = x.id ? `data-open="${esc(x.id)}"` : x.to ? `data-to="${esc(x.to)}"` : ''; const tag = x.u ? 'a' : 'button'; return `<${tag} class="wrow" ${x.u ? `href="${esc(x.u)}" target="_blank" rel="noopener"` : 'type="button"'} ${attrs}><span class="wk k-${esc(x.kind.toLowerCase().replace(/[^a-z]+/g, '-'))}">${esc(x.kind)}</span><span class="hmain"><b>${esc(x.t)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</span>${ic(x.u ? 'ext' : 'chevron')}</${tag}>`; };

/* ---------- favorites, recents, back, related (all on this device) ---------- */
const FAV_DEFAULT = ['jobs', 'food', 'map', 'free', 'classes', 'parking', 'housing', 'help'];
const getFavs = () => { const f = (store.get('favs', null) || WEL.favs() || FAV_DEFAULT).filter(id => FT.byId[id]); return f.length ? f : FAV_DEFAULT; };
const FSHORT = { day: 'My Day', near: 'Near me', missing: 'What am I missing?', friend: 'Help a friend', buy: 'Before you spend', free: 'Free stuff', food: 'Food', map: 'Map', parking: 'Parking', jobs: 'Jobs & internships', housing: 'Housing', classes: 'Classes', friends: 'Meet people', help: 'Get help', spots: 'Study spots', walk: 'Can I make it?', bored: 'Between classes', mealplan: 'Slug Points', perks: 'Student perks', admin: 'Life Admin', first: 'First times', pantry: 'Pantries', 'r-cuip': 'CUIP internships', finder: 'Scholarships', hidden: 'Hidden spots', into: 'Get into it', clubs: 'Clubs' };
const mostUsed = () => Object.entries(store.get('uses', {})).filter(([id, n]) => n > 1 && FT.byId[id]).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([id]) => FT.byId[id]);
/* Slug Pickup is off unless config.js turns it on, and 'live' also needs a backend address. When off, nothing links to it and its file is never downloaded. */
const PKC = CFG.pickup || {}, PKON = PKC.on === true && (PKC.mode === 'preview' || (PKC.mode === 'live' && /^https:\/\/[a-z0-9]+\.supabase\.co$/.test(PKC.url || '') && !!PKC.key));
if (PKON) { const f = { id: 'pickup', n: 'Slug Pickup', d: 'Casual games you can join alone', c: ['people', 'health'], i: 'run', go: 'pickup', k: 'pickup basketball soccer volleyball tennis pickleball badminton spikeball frisbee sports game play court run hoop' }; FT.list.push(f); FT.byId.pickup = f; FT.answers.unshift({ id: 'pickup', re: /pick ?-?up (game|basketball|soccer|sport|volleyball|ball|frisbee)|(play|playing|join|find).{0,18}(basketball|soccer|volleyball|pickleball|badminton|spikeball|ultimate|hoop|tennis)/, t: 'Find a pickup game', say: 'Casual games other students posted. You can come alone.', a: [['See games', 'pickup'], ['Campus rec', 'r/gym']], s: 0 }); }
let PKAPP = null; const pickup = async id => { if (!PKON) return go('friends'); if (!PKAPP) { if (!window.SSPickup) { $('v-more').innerHTML = '<p class="mut">Loading…</p>'; await loadScript('pickup.js'); } PKAPP = window.SSPickup({ cfg: PKC, ic, esc, slug, store, go, toast, sheet: openSheet, close: closeOnboard, $, shareThing, L, home: CFG.siteUrl }); } return PKAPP.render(id); };
const ART = window.SSArt; const artFor = u => { const m = /^r\/(.+)$/.exec(u), k = m && byId[m[1]] && RCAT[byId[m[1]].c]; return /^hidden|^passport/.test(u) ? 'sign' : ART.CAT[k] || (ART.ID[(FT.list.find(f => f.go === u) || {}).id]) || ART.of(FT.list.find(f => f.go === u)); };
let navs = 0, lastHash = null;
function featureFor(h) { const c = FT.list.filter(f => h === f.go || h.startsWith(f.go + '/')).sort((a, b) => b.go.length - a.go.length)[0]; if (c) return c; const v = h.split('/')[0]; return FT.byId[{ class: 'classes', into: 'into', tool: 'gpa', lost: 'lost', sos: 'sos', say: 'say', c: 'collections', plan: 'quarter', money: 'finder', explore: 'secrets', first: 'first', map: 'map', parking: 'parking', today: null }[v]] || null; }
function remember(h) { const f = FT.list.find(x => x.go === h); if (!f || f.s || f.c.includes('sos') || f.c.includes('health') || ['about', 'me', 'day', 'friend', 'missing', 'c-broke', 'pantry', 'everyday', 'first', 'finder'].includes(f.id)) return; const u = store.get('uses', {}); u[f.id] = (u[f.id] || 0) + 1; store.set('uses', u); store.set('recent', [f.id, ...store.get('recent', []).filter(x => x !== f.id)].slice(0, 6)); }
// Long rows of topics fold to two lines on phones, with one button for the rest. The chosen one is always visible.
const unfolded = new Set();
function foldChips() {
  if (!matchMedia?.('(max-width:640px)').matches) return;
  document.querySelectorAll('main .chips').forEach(c => { if (c.dataset.fold || c.closest('.quiz,.lk,.leaflet-container,[hidden]') || c.children.length < 9) return; c.dataset.fold = 1;
    const key = (c.getAttribute('aria-label') || c.previousElementSibling?.textContent || '').slice(0, 40), kids = [...c.children]; if (unfolded.has(key)) return;
    const top = kids[0].offsetTop, h = kids[0].offsetHeight + 8; if (!h || h < 20) { delete c.dataset.fold; return; }
    const late = kids.filter(k => k.offsetTop - top >= h * 2 - 4 && k.getAttribute('aria-pressed') !== 'true'); if (late.length < 3) return;
    const hide = [kids.filter(k => k.offsetTop - top < h * 2 - 4).slice(-1)[0], ...late].filter(k => k && k.getAttribute('aria-pressed') !== 'true'); hide.forEach(k => { k.hidden = true; });
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip morechip'; b.textContent = hide.length + ' more'; b.setAttribute('aria-expanded', 'false'); b.onclick = e => { e.stopPropagation(); unfolded.add(key); hide.forEach(k => { k.hidden = false; }); b.remove(); hide[0].focus(); }; c.appendChild(b); });
}
// Long lists start short. "Show more" adds the next batch. Works on any list that opts in by size, so no page can flood someone again.
const MORE_RULES = [['.grid', 6, 12], ['.slist', 6, 12], ['.cards2', 6, 12], ['.colllist', 8, 12], ['#mpList', 6, 20], ['.tline', 8, 30], ['.rules,.blist,.dgrid', 4, 20], ['.dl', 6, 20], ['#v-explore .wlist,#v-money .wlist,#v-parking .wlist', 5, 25], ['.bbgrid,.lostgrid', 8, 24]];
function foldLists() {
  document.querySelectorAll('main .view:not([hidden])').forEach(v => MORE_RULES.forEach(([sel, start, step]) => v.querySelectorAll(sel).forEach(l => {
    if (l.dataset.more || l.closest('details:not([open]),.best,.sheet')) return; const kids = [...l.children]; if (kids.length <= start + 2) return; l.dataset.more = 1; kids.slice(start).forEach(k => k.classList.add('later'));
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost moreb'; const left = () => kids.filter(k => k.classList.contains('later')); const say = () => { b.textContent = `Show more (${left().length} left)`; }; say();
    b.onclick = e => { e.stopPropagation(); const nx = left().slice(0, step); nx.forEach(k => k.classList.remove('later')); left().length ? say() : b.remove(); const f = nx[0]?.matches('a,button') ? nx[0] : nx[0]?.querySelector('a,button,summary'); f?.focus({ preventScroll: true }); }; l.nextElementSibling?.classList?.contains('moreb') && l.nextElementSibling.remove(); l.after(b); })));
}
// a list that redraws itself (typing a filter) starts short again
new (window.MutationObserver || class { observe() {} })(ms => ms.forEach(m => { const l = m.target; if (l.dataset?.more && m.addedNodes.length) { delete l.dataset.more; if (l.nextElementSibling?.classList.contains('moreb')) l.nextElementSibling.remove(); } })).observe($('main'), { childList: true, subtree: true });
let foldT; if (typeof MutationObserver === 'function') new MutationObserver(() => { clearTimeout(foldT); foldT = setTimeout(() => { foldChips(); foldLists(); const v = document.querySelector('.view:not([hidden])'), ph = v && v.id !== 'v-home' && v.querySelector('.pagehead:not(.mehead)'); if (ph && !ph.dataset.dr && (ph.dataset.dr = 1)) dress(/^#search/.test(location.hash) ? { i: 'search', c: ['tools'] } : /^#all/.test(location.hash) ? { i: 'compass', c: ['hidden'] } : featureFor(location.hash.slice(1))); }, 30); }).observe($('main'), { childList: true, subtree: true });
// Tabs: keep the chosen one in view. Page header: one icon in the topic's color.
function dress(f, tries = 0) {
  const v = document.querySelector('.view:not([hidden])'); if (!v || v.id === 'v-home') return;
  v.querySelectorAll('.seg,.chips,.scrollchips,.evcats').forEach(s => { const on = s.querySelector('[aria-pressed=true],[aria-current]'); if (on && s.scrollWidth > s.clientWidth && on.offsetLeft - s.offsetLeft + on.offsetWidth > s.clientWidth - 30) s.scrollLeft = Math.max(0, on.offsetLeft - s.offsetLeft - 24); });
  let lv = 1; v.querySelectorAll('h1,h2,h3,h4').forEach(x => { const n = +x.tagName[1]; if (n > lv + 1) x.setAttribute('aria-level', lv + 1); lv = Math.min(n, lv + 1); });
  const ph = v.querySelector('.pagehead:not(.mehead)'); if (!ph && tries < 12 && /^v-(map|parking)$/.test(v.id)) setTimeout(() => dress(f, tries + 1), 150); 
}
let fbPage = ''; // only the title of an ordinary page, and only until the tab closes
function chrome(v, h) {
  if (!/^(feedback|home|search|help|sos|lost|me|friend|class|day|test|r\/(caps|letstalk|health|slugsupport))/.test(h) && v !== 'help' && v !== 'me') whenDrawn(() => { fbPage = (document.querySelector('.view:not([hidden]) h1') || {}).textContent || ''; }); else if (!/^feedback/.test(h)) fbPage = '';
  if (lastHash !== null && lastHash !== h) navs++; lastHash = h; remember(h); WEL.hush(h); hint1(h);
  const g = $('gbar'), r = $('rel'); if (!g || !r) return; const home = v === 'home'; g.hidden = home; $('gform').hidden = /^search/.test(h); if (!/^search/.test(h)) $('gq').value = '';
  const f = /^search/.test(h) ? { i: 'search', c: ['tools'] } : /^all/.test(h) ? { i: 'compass', c: ['hidden'] } : featureFor(h); dress(f);
  if (home || /^(search|all$|all\/|explore$|money$|me$|me\/|help|sos$|lost)/.test(h)) { r.innerHTML = ''; return; } // hubs already are the list
  const cats = f ? f.c : ['tools']; const seen = new Set([f && f.go, h]); r.innerHTML = '';
  const extra = v === 'help' ? ['r-caps', 'sleep', 'swipes', 'everyday', 'first', 'friends'] : []; const pool = [...extra.map(i => FT.byId[i]), ...cats.flatMap(c => FT.list.filter(x => x.c[0] === c)), ...FT.list.filter(x => cats.some(c => x.c.includes(c)))].filter(x => x && !seen.has(x.go) && seen.add(x.go) && (v === 'help' || !x.s)).slice(0, 3);
  whenDrawn(() => { if (lastHash === h) r.innerHTML = pool.length ? `<p class="relline"><b>While you’re here:</b> ${pool.map(f => `<a href="#${esc(f.go)}">${esc(f.n)}</a>`).join(', ')}. Or <a href="#all">see everything</a>.</p>` : ''; });
}
const unboot = () => { const b = $('boot'); document.documentElement.classList.remove('deep'); if (b) { b.style.display = window.SSLook ? 'block' : ''; whenDrawn(() => b.remove()); } };
function goBack() { if (!$('onboard').hidden) return closeOnboard(); if (navs > 0) { navs = Math.max(0, navs - 2); history.back(); } else go('home'); }
function editFavs() {
  const before = getFavs().slice(), cur = new Set(before), body = openSheet(`<p class="mut">Pick up to eight. Every change saves by itself.</p><div class="favpick">${FT.cats.map(([k, t]) => { const l = FT.list.filter(f => f.c[0] === k); return l.length ? `<fieldset><legend>${esc(t)}</legend>${l.map(f => `<label class="chk"><input type="checkbox" value="${esc(f.id)}"${cur.has(f.id) ? ' checked' : ''}> ${esc(f.n)}</label>`).join('')}</fieldset>` : ''; }).join('')}</div><div class="row stickyrow"><span id="favN" role="status"></span><button type="button" class="btn ghost small" id="favUndo" disabled>Undo changes</button><button type="button" class="btn gold small" id="favSave">Done</button></div>`, 'Choose your shortcuts');
  const boxes = [...body.querySelectorAll('input')], on = () => new Set(boxes.filter(b => b.checked).map(b => b.value));
  const count = said => { const n = on().size; $('favN').textContent = said ? `Saved. ${n} of 8` : n + ' of 8'; boxes.forEach(b => { b.disabled = !b.checked && n >= 8; }); };
  const keep = () => { const o = on(), k = getFavs().filter(i => o.has(i)); store.set('favs', [...k, ...[...o].filter(i => !k.includes(i))]); renderHome(); $('favUndo').disabled = false; count(true); };
  boxes.forEach(b => { b.onchange = () => { if (!on().size) { b.checked = true; count(); $('favN').textContent = 'Keep at least one'; return; } keep(); }; }); count();
  $('favSave').onclick = () => closeOnboard();
  $('favUndo').onclick = () => { store.set('favs', before); boxes.forEach(b => { b.checked = before.includes(b.value); }); renderHome(); count(); $('favN').textContent = 'Put back the way it was'; $('favUndo').disabled = true; $('favSave').focus(); };
}
/* something I didn't know: a random secret, perk, tool or tip the student hasn't marked as known */
let surprised = [];
function surprise() {
  const pool = [...didYouKnowPool().map(r => ({ k: 'r' + r.id, r })), ...PK.filter(p => !perkState[p.id]).map(p => ({ k: 'p' + p.id, p })), ...FT.list.filter(f => !f.s && !['secrets', 'map', 'food', 'help', 'about', 'me'].includes(f.id)).map(f => ({ k: 'f' + f.id, f }))].filter(x => !surprised.includes(x.k));
  if (!pool.length) { surprised = []; return surprise(); } const x = pool[Math.floor(Math.random() * pool.length)]; surprised.push(x.k); if (surprised.length > 60) surprised.shift();
  openSheet(`${x.r ? `<div class="grid one">${card(x.r)}</div>` : x.p ? `<div class="grid one">${perkCard(x.p)}</div>` : `<div class="panel"><h3>${esc(x.f.n)}</h3><p>${esc(x.f.d)}</p><button type="button" class="btn gold small" id="spGo">Open it</button></div>`}<div class="row stickyrow"><button type="button" class="btn gold" id="spNext">${ic('dice')} Show me another</button><a class="btn ghost" href="#all" id="spAll">See everything</a></div>`, 'Did you know?');
  $('spNext').onclick = surprise; $('spAll').onclick = closeOnboard; if ($('spGo')) $('spGo').onclick = () => { closeOnboard(); go(x.f.go); };
}
const TRY = ['I have $10 left until Friday', 'I’m failing two classes', 'I need a job ASAP', 'I don’t have any friends', 'Where can I park overnight?', 'I have two hours between classes'];
/* scenery follows Santa Cruz time in light and dark mode, and My UCSC has a switch */
const skyNow = () => { const pick = store.get('sky', 'auto'); if (pick !== 'auto') return pick; const n = L.laNow(); return window.SSScene.sky(n.min, +n.date.slice(5, 7) - 1); };
const paintSky = () => { const h = document.querySelector('.hero3'); if (h) h.dataset.sky = skyNow(); };
setInterval(paintSky, 5 * 60000);
/* What an older sibling would tell you today: one thing with a clock on it, one thing you already have, one thing worth doing. */
function putOn() {
  const n = L.laNow(), d = Math.floor(Date.parse(n.date) / 864e5), t = today(), open = store.get('opened', []), BR = window.SSBro, live = BR.inTerm(n.date), out = [];
  const due = D.deadlines.map(e => ({ ...e, n: days(t, Dt(e.d)) })).filter(e => e.n >= 0 && e.n <= 10 && (!e.id || !byId[e.id] || WEL.deadlineFits(byId[e.id]))).sort((x, y) => x.n - y.n)[0], inn = k => k === 0 ? 'Today' : k === 1 ? 'Tomorrow' : 'In ' + k + ' days';
  if (live && (n.min >= 1290 || n.min < 240)) out.push(n.min >= 1290 ? ['r/saferide', 'Out late? Don’t walk back alone', 'Free rides across campus until midnight'] : ['sos/unsafe-walking-at-night', 'Still out? Here’s how to get back safe', 'Safe Ride is done for tonight, but you have options']);
  else if (due) out.push([due.id && byId[due.id] ? 'r/' + due.id : 'money/dates', due.t, `${due.a ? 'About ' + inn(due.n).toLowerCase().replace(/^in /, '') + (due.n > 1 ? ' away' : '') : inn(due.n)}. ${cut1(due.x)[0]}`]);
  else if (!live) out.push(['open', 'Campus is on break hours', 'Check what’s open before you go up the hill']);
  else out.push(n.min >= 960 ? ['hoops', 'Need to get out of your room?', 'Free courts, sunsets and things happening this week'] : ['gap', 'Got a gap between classes?', 'Tell me how long and I’ll find something']);
  if (out[0][0] === 'hoops') out[0][0] = 'week';
  const nf = R.filter(r => r.nw && !r.nx && days(Dt(r.nw), t) < 42 && !marks[r.id] && !open.includes('r/' + r.id) && !open.includes(r.id)), nw = nf[weekIndex() % (nf.length || 1)]; if (nw) out.unshift(['r/' + nw.id, nw.t, 'Just added']); // a real new find each week, until they open it
  const H = BR.HAVE.filter(([id]) => byId[id] && marks[id] !== 'knew' && !out.some(o => o[0] === 'r/' + id)), fresh = H.filter(([id]) => !open.includes(id)), Q = fresh.length ? fresh : H, h = Q[d % (Q.length || 1)]; if (h) out.push(['r/' + h[0], h[1], h[2]]);
  const fy = store.get('fyc', null), sx = store.get('fy', {}); if (fy && Date.parse(n.date) - Date.parse(fy.at) < 9 * 864e5) for (const x of fy.l) { if (out.length > 2) break; if (!sx[x.id] && (!x.d || x.d >= n.date) && !out.some(o => o[0] === x.u || o[1] === x.t)) out.push([x.u, x.t, x.w]); }
  if (out.length < 3 && WEL.has()) { const m = WEL.picks(4, d).find(p => !out.some(o => o[0] === p.u)); if (m) out.push([m.u, m.t, m.why]); }
  if (out.length < 3) { const p = DISC.find(WEL.placeTags()); out.push(['hidden/' + p.id, p.n, 'Most people walk right past it']); }
  return out.slice(0, 3);
}
/* One line on Home: the next school date that matters, only when it's close. It leaves by itself. */
const dateHome = () => { const t = today(), e = D.deadlines.filter(x => !x.a).map(x => ({ ...x, n: days(t, Dt(x.d)) })).filter(x => x.n >= 0 && x.n <= 14).sort((a, b) => a.n - b.n)[0]; return e ? `<a class="nextd" href="#money/dates"><b>${e.n === 0 ? 'Today' : e.n === 1 ? 'Tomorrow' : esc(fmt(Dt(e.d)))}</b><span>${esc(e.t)}</span>${ic('chevron')}</a>` : ''; };
let FRONT = null; const fr = () => FRONT = FRONT || window.SSFront({ esc, P: window.SSPhoto, today: todayISO, store });
const HCH = [['broke', 'I’m broke'], ['friends', 'I don’t know anyone'], ['failing', 'I’m failing a class'], ['intern', 'I need an internship'], ['rent', 'I can’t find housing'], ['new', 'I just got here']]; // the situations on Home. All of them: mentor.js
function renderHome() {
  const was = $('hq'), typed = was ? [was.value, document.activeElement === was, was.selectionStart] : null; // someone may already be typing in the first paint
  $('v-home').innerHTML = `
  <section class="hero3" aria-label="Welcome" data-sky="${skyNow()}">
    ${window.SSScene.svg()}
    <div class="h3-in"><h1>Become whoever <span>you want to be.</span></h1>
      <p class="h3-sub">You shouldn’t have to know the right people to make your dreams a reality.</p>
      <form class="search2" id="homeSearch" role="search" autocomplete="off"><label class="sr" for="hq">Ask Slug anything about UCSC</label>
        <div class="sbox">${ic('search')}<input id="hq" type="search" placeholder="Ask me anything about college" autocomplete="off"><button type="submit" class="btn gold" aria-label="Search"><span class="sbt">Search</span>${ic('search')}</button></div></form>
      <button type="button" class="h3-tour" id="trLink" data-tour>${ic('compass')} Take a tour</button></div>
    <button type="button" id="slgBtn" class="slgbtn" aria-label="Ask Slug for something good" aria-expanded="false" aria-controls="slgB">${LIVE_SLUG}</button>
    <div id="slgB" class="slgb" role="group" aria-label="Slug says" hidden></div>
  </section>
  <section class="homeq" aria-label="Start with what’s going on"><nav class="dochips" aria-label="Plans">${HCH.map(([i, t]) => `<a href="#do/${i}">${t}</a>`).join('')}<a href="#do">Something else</a></nav></section>
  <nav class="trail" aria-label="Shortcuts">${getFavs().map(id => FT.byId[id]).map(f => `<a class="sc6${f.id === 'help' ? ' sos' : ''}" href="#${esc(f.go)}">${ART.draw(ART.of(f))}<span>${esc(FSHORT[f.id] || f.n)}</span></a>`).join('')}</nav>
  ${dateHome()}
  ${nextHome()}
  ${fr().features()}
  ${dreamHome()}
  ${happening()}
${finds()}
  <section class="sec hereh" aria-labelledby="hereh"><h2 id="hereh">Having a hard time?</h2><p>You don’t have to explain everything. Tell me a little, or go straight to a person.</p><div class="row wrapx"><a class="btn" href="#talk">I need someone to talk to</a></div></section>
  ${WEL.invite() || TOUR.invite(WEL.isNew())}
  <p class="mlinks"><a class="allbtn" href="#all">See everything in the app</a></p>`;
  if (typed && typed[0]) { $('hq').value = typed[0]; } if (typed && typed[1]) { $('hq').focus({ preventScroll: true }); try { $('hq').setSelectionRange(typed[2], typed[2]); } catch (e) {} }
  $('homeSearch').addEventListener('submit', e => { e.preventDefault(); const q = $('hq').value.trim(); if (!q) return; if (CODE_RE.test(q)) return go('class/' + codeSlug(q)); go('search/' + encodeURIComponent(q)); });
  $('drHome')?.addEventListener('submit', e => { e.preventDefault(); const q = $('drHq').value.trim(); go(q ? 'dream/' + encodeURIComponent('say=' + q) : 'dream'); });
  WEL.wire(); TOUR.wire(); attachSuggest($('hq')); $('v-home').onclick = e => { const fy = e.target.closest('[data-fy]'); if (fy) { const y = window.scrollY; if (fy.dataset.fy === 'off') { store.set('fyoff', 1); toast('Okay. Turn it back on in My UCSC, Settings.'); } else store.set('fyskip', store.get('fyskip', 0) + 1); renderHome(); window.scrollTo(0, y); $('fyh') && $('v-home').querySelector('[data-fy]')?.focus({ preventScroll: true }); return; } const ft = e.target.closest('[data-ft]'); if (ft) { ftab = ft.dataset.ft; $('v-home').querySelectorAll('[data-ft]').forEach(x => x.setAttribute('aria-pressed', x === ft)); $('v-home').querySelectorAll('[data-fp]').forEach(x => { x.hidden = x.dataset.fp !== ftab; }); return; } const t2 = e.target.closest('[data-to]'); if (t2) go(t2.dataset.to); }; if (SLG) SLG.mount();
}

/* Three short lists that used to be four long sections. One at a time */
const FTAB = [['you', 'For you'], ['have', 'Already yours'], ['see', 'Go see']]; let ftab = 'you';
function finds() {
  const P = { you: fr().forYou(i => byId[i] ? byId[i].t : '') + `<ul class="ps-l pmo">${putOn().slice(0, 3).map(([u, t, d]) => `<li><a ${/^https:/.test(u) ? `href="${esc(u)}" target="_blank" rel="noopener"` : `href="#${esc(u)}"`}><b>${esc(t)}</b><small>${esc(d)}</small></a></li>`).join('')}</ul><p class="mlinks"><a href="#foryou">${store.get('fyc', null) ? 'See all' : 'Make it mine'}</a><a href="#early">I wish I knew this earlier</a></p>`, have: fr().have(), see: fr().goSee(g => (window.SS_D.places.find(p => p.id === g) || {}).n || '') };
  return `<section class="sec finds" aria-labelledby="pth"><h2 id="pth">Let me put you on</h2><div class="chips" role="group" aria-label="What kind">${FTAB.map(([k, t]) => `<button type="button" class="chip" data-ft="${k}" aria-pressed="${k === ftab}">${t}</button>`).join('')}</div>${FTAB.map(([k]) => `<div data-fp="${k}"${k === ftab ? '' : ' hidden'}>${P[k]}</div>`).join('')}</section>`;
}
/* The next step for a dream they kept. Shows up first, and only when there is one */
function nextHome() {
  const l = store.get('dreams', []), nx = store.get('drnext', null); if (!l.length || !nx || !nx.t) return '';
  return `<section class="sec dreamh" aria-labelledby="nxh"><h2 id="nxh">Your next move</h2><p class="drt">${esc(nx.t)}</p><p class="mut">For: ${esc(nx.n)}</p><div class="row wrapx">${nx.u ? `<a class="btn gold" href="#${esc(nx.u)}">Do it now</a>` : ''}<a class="btn ${nx.u ? 'ghost' : 'gold'}" href="#dream">See my plan</a></div></section>`;
}
const dreamHome = () => fr().become('<form id="drHome" class="drhf" autocomplete="off"><label class="sr" for="drHq">What do you want to become?</label><input id="drHq" class="field" maxlength="200" placeholder="A surgeon and a DJ"><button class="btn gold">Show me how</button></form>');
/* What's on: the next few real events from UCSC's calendar, next to what's open right now */
function happening() {
  const now = Date.now(), l = (events && events.events || []).filter(e => Date.parse(e.start) > now - 36e5).sort((a, b) => Date.parse(a.start) - Date.parse(b.start)).slice(0, 3);
  return `<section class="sec v38h" aria-labelledby="liveh"><div class="sechead"><h2 id="liveh">What’s happening at UCSC</h2><a href="#week">This week</a></div>${l.length ? `<div class="lay-split"><div><span class="ps-i">${fr().img('quarry-stage', '(min-width:900px) 560px, 92vw')}</span><small class="ps-c">Quarry Amphitheater. Not from these events.</small></div><ul class="ps-l">${l.map(e => `<li><a href="${esc(e.url || '#week')}"${e.url ? ' target="_blank" rel="noopener"' : ''}><b>${esc(e.title)}</b><small>${esc(new Date(e.start).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }))}</small></a></li>`).join('')}</ul></div>` : ''}<div id="liveBox">${liveHTML()}</div></section>`;
}

/* ---------- Before You Buy ---------- */
let buyQ = '';
function openBuy(q) { buyQ = (q || '').trim(); exState.tab = 'buy'; go('explore/buy'); renderExplore(); }
const POPULAR = ['Textbook', 'Laptop', 'Photoshop', 'Spotify', 'Camera', 'Uber', 'Groceries', 'Interview suit'];
function buyCard(r) {
  return `<article class="card buy" id="c-${esc(r.id)}" data-id="${esc(r.id)}">
    <button type="button" class="star" data-act="star" aria-pressed="${!!saved[r.id]}" aria-label="Save ${esc(r.t)}">${ic('star')}</button>
    <div class="tags">${typeTag(r)}</div><h3>${esc(r.t)}</h3><p>${esc(short(r))}</p><p class="how"><b>How to get it:</b> ${esc(r.h)}</p>
    <div class="golink"><a class="go" href="${esc(r.u)}" target="_blank" rel="noopener">${esc(SS1.go(r.u))} ${ic('ext')}</a>${r.nv ? '<span class="checked">Not rechecked this cycle</span>' : `<span class="checked">Checked ${esc(D.checked)}</span>`}</div>
    <div class="cfoot"><button type="button" class="pill icon" data-act="save$" aria-label="Log money you saved" title="Log money saved">${savings[r.id] ? '$' + savings[r.id] : '$'}</button><span class="cspacer"></span><button type="button" class="pill icon" data-act="share" aria-label="Share ${esc(r.t)}">${ic('share')}</button></div>
  </article>`;
}
function renderBuy() {
  const b = $('exBody');
  b.innerHTML = `<div class="buyhead"><div>${slug('slug bh-slug')}</div><div><h2>What are you about to buy?</h2><p class="mut">Type it here first.</p></div></div>
  <form class="row" id="buyForm" role="search" autocomplete="off"><label class="sr" for="buyq">What are you about to buy?</label><input class="field" id="buyq" type="search" placeholder="camera, macbook, photoshop, suit, uber…" value="${esc(buyQ)}" autocomplete="off"><button class="btn gold" type="submit">Check</button></form>
  <div class="bb-chips light">${POPULAR.map(x => `<button type="button" data-pop="${esc(x)}">${esc(x)}</button>`).join('')}</div>
  <div id="buyOut" aria-live="polite"></div>`;
  const draw = () => {
    const out = $('buyOut'); const q = buyQ;
    if (!q) { out.innerHTML = `<div class="sec"><div class="sechead"><h2>Or pick one</h2></div><div class="bbgrid">${D.buy.map(e => `<button type="button" class="bbtile" data-pop="${esc(e.k)}"><b>${esc(e.k)}</b></button>`).join('')}</div></div>`; return; }
    const ranked = L.rankBuy(q, D.buy);
    if (!ranked.length) { out.innerHTML = `<div class="empty2">${slug('slug es-slug')}<p><b>We haven’t verified a free UCSC option for “${esc(q)}” yet.</b><br>Try a different word, or search all secrets.</p><div class="row" style="justify-content:center"><button type="button" class="btn ghost small" data-all="${esc(q)}">Search all secrets</button>${CFG.repoUrl ? `<a class="btn ghost small" href="${esc(issueUrl('suggest-secret.yml', 'Suggest: free ' + q))}" target="_blank" rel="noopener">Know one? Tell us</a>` : ''}</div></div>`; return; }
    const top = ranked.filter(x => x.s >= ranked[0].s - 2).slice(0, 3); const pkSeen = new Set();
    const seen = new Set();
    out.innerHTML = top.map(({ e }) => { const rs = e.ids.filter(i => byId[i] && !seen.has(i) && seen.add(i)).map(i => byId[i]); const ps = (e.p || []).map(i => pkBy[i]).filter(p => p && !pkSeen.has(p.id) && pkSeen.add(p.id)); if (!rs.length && !ps.length && !(e.go || []).length) return ''; return `<div class="sec"><div class="sechead"><h2>${esc(e.k)}</h2></div>${(e.go || []).length ? `<div class="row wrapx buygo">${e.go.map(([t, u], i) => `<a class="btn small ${i || rs.length ? 'ghost' : 'gold'}" href="#${esc(u)}">${esc(t)}</a>`).join('')}</div>` : ''}${rs.length ? `<div class="grid">${rs.map(buyCard).join('')}</div>` : ''}${ps.length ? `<p class="lbl">Student prices</p><div class="panel wlist">${ps.map(p => `<button type="button" class="wrow" data-perk="${esc(p.id)}"><span class="hmain"><b>${esc(p.name)}</b><small>${esc(p.student)}${p.conf === 'partial' ? ' · check the price first' : ''}</small></span>${ic('chevron')}</button>`).join('')}</div>` : ''}</div>`; }).join('')
      + `<p class="mut" style="font-size:13px;margin-top:14px">Costs and rules come from each official page. “Already in your fees” means student fees pay for it. Tap <b>$</b> to log what you saved.</p>`;
  };
  $('buyForm').addEventListener('submit', e => { e.preventDefault(); buyQ = $('buyq').value.trim(); draw(); });
  b.addEventListener('click', e => { const p = e.target.closest('[data-pop]'); if (p) { buyQ = p.dataset.pop; $('buyq').value = buyQ; draw(); } const a = e.target.closest('[data-all]'); if (a) runSearch(a.dataset.all); const pk = e.target.closest('[data-perk]'); if (pk) showPerk(pk.dataset.perk); });
  draw();
}

/* ---------- I Feel Lost ---------- */
function lostStep(s, i) {
  const to = s.to || ''; let link = '';
  if (to.startsWith('tel:')) link = `<a class="btn small" href="${esc(to)}">${ic('phone')} Call</a>`;
  else if (/^https?:/.test(to)) link = `<a class="linkbtn" href="${esc(to)}" target="_blank" rel="noopener">Open ${ic('ext')}</a>`;
  else if (to.startsWith('#people')) link = `<button type="button" class="linkbtn" data-people="${esc(to.split(':')[1] || '')}">Find your people</button>`;
  else if (to === '#classes') link = '<a class="linkbtn" href="#explore/classes">Hidden classes</a>';
  else if (to === '#bucket') link = '<a class="linkbtn" href="#plan/bucket">Bucket list</a>';
  else if (to === '#money') link = '<a class="linkbtn" href="#money/finder">Money Finder</a>';
  else if (to === '#quarter') link = '<a class="linkbtn" href="#plan/quarter">Build my quarter</a>';
  else if (to === '#personalize') link = '<button type="button" class="linkbtn" data-personalize>Personalize</button>';
  else if (byId[to]) link = `<button type="button" class="linkbtn" data-open="${esc(to)}">How</button>`;
  return `<li><span class="num">${i + 1}</span><span class="st">${esc(s.t)}${link ? `<span class="stlink">${link}</span>` : ''}</span></li>`;
}
function lostHTML(id) {
  const x = D.lost.find(l => l.id === id); if (!x) return '';
  return `<div class="lostdetail" id="lostDetail" tabindex="-1">
    <h3>${esc(x.t)}</h3><p class="hi">${esc(x.hi)}</p>
    <h4>Three next steps</h4><ol class="steps">${x.steps.map(lostStep).join('')}</ol>
    <h4>Beginner-friendly ways in</h4><div class="related">${x.opps.filter(i => byId[i]).map(i => `<button type="button" data-open="${esc(i)}">${esc(byId[i].t)}</button>`).join('')}</div>
    <h4>Talk to a real person</h4><div class="related">${x.support.filter(i => byId[i]).map(i => `<button type="button" data-open="${esc(i)}">${esc(byId[i].t)}</button>`).join('')}<a class="call-inline" href="tel:+18314592628">${ic('phone')} CAPS 24/7: 831-459-2628</a></div>
    <p class="mut" style="font-size:13px;margin:12px 0 0">What you pick here isn’t saved or tracked. It only lives on this screen.</p></div>`;
}
let lostOpen = null;

/* ---------- shared helpers ---------- */
function showResource(id) { if (byId[id]) go('r/' + id); }
function linkFor(to, label = 'How') {
  if (!to) return '';
  if (to.startsWith('tel:')) return `<a class="btn small" href="${esc(to)}">${ic('phone')} Call</a>`;
  if (/^https?:/.test(to)) return `<a class="linkbtn" href="${esc(to)}" target="_blank" rel="noopener">Open ${ic('ext')}</a>`;
  if (to.startsWith('#people')) return `<button type="button" class="linkbtn" data-people="${esc(to.split(':')[1] || '')}">Find your people</button>`;
  if (byId[to]) return `<button type="button" class="linkbtn" data-show="${esc(to)}">${esc(label)}</button>`;
  return '';
}
function wireLinks(root) {
  root.onclick = e => {
    const s = e.target.closest('[data-show]'); if (s) { showResource(s.dataset.show); return; }
    const p = e.target.closest('[data-people]'); if (p) { const k = p.dataset.people; if (k) people.sel = new Set([k]); if (!$('onboard').hidden) $('onboard').hidden = true; go('explore/people'); }
  };
}
const buddy = msg => msg ? `<p class="lead">${esc(msg)}</p>` : ''; // the slug shows up where it has something to say, not on every page
const weekIndex = () => Math.floor(days(Dt('2026-01-05'), today()) / 7);

/* ---------- Put Me On (weekly) ---------- */
function putMeOn() {
  const w = weekIndex(); const pick = (arr, k = 0) => arr.length ? arr[(w + k) % arr.length] : null; const out = [];
  const live = KIT.live(), opp = pick(live.filter(e => e.s.s === 'roll' && !/emergency/i.test(e.o.t)));
  if (opp) out.push({ kind: 'Hidden opportunity', t: opp.o.t, sub: opp.o.$ || '', to: 'opps/' + opp.o.k });
  const free = pick(R.filter(r => ['free', 'fees'].includes(r.$) && marks[r.id] !== 'knew' && r.c !== 'Health'), 3);
  if (free) out.push({ kind: 'Free and yours', t: free.t, sub: TYPES[free.$][0], id: free.id });
  const cs = live.filter(e => e.s.due && !e.o.few && e.o.y.includes({ frosh: 'f', soph: 's', junior: 'j', senior: 'n', transfer: 't', grad: 'g' }[(profile || {}).year] || ''))[0];
  if (cs) out.push({ kind: 'Apply soon', t: cs.o.t, sub: `Due ${OP.nice(cs.s.due)}, ${OP.left(cs.s.left)}`, to: 'opps/' + cs.o.k });
  const b = pick(D.bucket.filter(x => !bucket[x.t] && x.id && byId[x.id]), 1);
  if (b) out.push({ kind: 'Try this week', t: b.t, sub: 'From the bucket list', id: b.id });
  const spot = pick(window.SS_D.places.filter(p => p.cat !== 'closed'), 5);
  if (spot) out.push({ kind: 'Place to find', t: spot.n, sub: '', to: 'hidden/' + spot.id });
  const adv = pick(D.wish, 2);
  if (adv) out.push({ kind: 'Big sibling advice', t: adv.t, sub: '', id: byId[adv.to] ? adv.to : null, to: !byId[adv.to] ? 'explore/advice' : null });
  return out;
}

/* ---------- story graphics (1080×1920) ---------- */
function wrapText(ctx, text, maxW) { const words = String(text).split(' '); const lines = []; let line = ''; for (const w of words) { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; } if (line) lines.push(line); return lines; }
function mascotImage() { return new Promise(res => { const img = new Image(); img.onload = () => res(img); img.onerror = () => res(null); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 120" width="900" height="600">${SLUG_INNER}</svg>`); }); }
async function storyPNG({ kicker, title, items, foot }) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext && c.getContext('2d'); if (!x) return null;
  try { await document.fonts?.ready; } catch (e) {}
  x.fillStyle = '#0b3a66'; x.fillRect(0, 0, 1080, 1920);
  const g = x.createRadialGradient(820, 260, 20, 820, 260, 520); g.addColorStop(0, 'rgba(247,197,49,.28)'); g.addColorStop(1, 'rgba(247,197,49,0)'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = 'rgba(31,122,140,.6)'; x.beginPath(); x.moveTo(0, 1700); x.bezierCurveTo(260, 1650, 520, 1760, 760, 1690); x.bezierCurveTo(900, 1650, 1000, 1680, 1080, 1660); x.lineTo(1080, 1920); x.lineTo(0, 1920); x.fill();
  x.fillStyle = 'rgba(42,149,168,.5)'; x.beginPath(); x.moveTo(0, 1790); x.bezierCurveTo(300, 1750, 560, 1820, 820, 1780); x.bezierCurveTo(940, 1762, 1020, 1774, 1080, 1766); x.lineTo(1080, 1920); x.lineTo(0, 1920); x.fill();
  const F = (w, s) => `${w} ${s}px Archivo, Inter, system-ui, sans-serif`;
  x.font = F(700, 34); const kw = x.measureText(kicker).width + 56; x.fillStyle = 'rgba(255,255,255,.14)'; x.beginPath(); x.roundRect ? x.roundRect(80, 150, kw, 64, 32) : x.rect(80, 150, kw, 64); x.fill(); x.fillStyle = '#f7c531'; x.fillText(kicker, 108, 194);
  x.font = F(800, 92); x.fillStyle = '#fff'; let y = 340; for (const l of wrapText(x, title, 920).slice(0, 4)) { x.fillText(l, 80, y); y += 100; }
  y += 30;
  items.slice(0, 6).forEach((it, i) => {
    x.fillStyle = '#f7c531'; x.beginPath(); x.arc(110, y - 14, 30, 0, Math.PI * 2); x.fill(); x.fillStyle = '#1a1400'; x.font = F(800, 32); x.textAlign = 'center'; x.fillText(String(i + 1), 110, y - 2); x.textAlign = 'left';
    x.fillStyle = '#fff'; x.font = F(600, 40); const ls = wrapText(x, it, 820).slice(0, 2); ls.forEach((l, j) => x.fillText(l, 166, y + j * 50)); y += ls.length * 50 + 44;
  });
  const m = await mascotImage(); if (m) x.drawImage(m, 670, 1420, 390, 260);
  x.fillStyle = '#fff'; x.font = F(800, 44); x.fillText('Slug Secrets', 80, 1530); x.font = F(500, 30); x.fillStyle = 'rgba(255,255,255,.85)'; for (const [i, l] of wrapText(x, foot || 'Student-made for UCSC · No gatekeeping', 540).slice(0, 2).entries()) x.fillText(l, 80, 1578 + i * 40);
  try { return c.toDataURL('image/png'); } catch (e) { return null; }
}
async function openStory(opts, shareText, path) {
  const body = openSheet('<p class="mut">Making your story card…</p>', 'Share it');
  const url = await storyPNG({ ...opts, foot: CFG.siteUrl ? CFG.siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'Student-made for UCSC · No gatekeeping' });
  const link = shareUrl(path);
  body.innerHTML = `${url ? `<img class="storyimg" src="${url}" alt="Story card: ${esc(opts.title)}">` : '<p class="mut">This browser can’t draw the image here, but you can still share the link.</p>'}
  <div class="row" style="margin-top:12px">${url && navigator.canShare ? '<button type="button" class="btn gold" id="stShare">Share image</button>' : ''}${url && CFG.siteUrl ? `<a class="btn" href="${url}" download="slug-secrets-${esc(path.replace(/\W+/g, '-'))}.png">Download</a>` : ''}<button type="button" class="btn ghost" id="stCopy">${ic('copy')} Copy ${link ? 'link' : 'text'}</button></div>
  ${url ? '<p class="mut" style="font-size:13px">On your phone, press and hold the image to save it, then post it to your story.</p>' : ''}`;
  $('stCopy').addEventListener('click', () => copy(shareText + (link ? ' ' + link : ''), link ? 'Link copied' : 'Copied'));
  $('stShare')?.addEventListener('click', async () => { try { const blob = await (await fetch(url)).blob(); const file = new File([blob], 'slug-secrets.png', { type: 'image/png' }); if (navigator.canShare({ files: [file] })) await navigator.share({ files: [file], text: shareText + (link ? ' ' + link : '') }); else copy(shareText + (link ? ' ' + link : ''), 'Copied'); } catch (e) {} });
}

/* ---------- Collections ---------- */
function collItems(c) {
  const out = [];
  const add = x => { if (x.startsWith('p:')) { const p = pkBy[x.slice(2)]; if (p) out.push({ k: 'p', id: p.id, t: p.name, sub: (PTYPE[p.type] || [''])[0] + ' · ' + p.student }); } else if (byId[x]) out.push({ k: 'r', id: x, t: byId[x].t, sub: byId[x].c, r: byId[x] }); };
  if (c.ids === '$free') R.filter(r => r.$ === 'free' || r.$ === 'fees').forEach(r => add(r.id));
  else if (c.ids === '$perks') PK.filter(p => ['fees', 'free'].includes(p.type)).sort((a, b) => (PTYPE_ORDER.indexOf(a.type) - PTYPE_ORDER.indexOf(b.type)) || (b.val || 0) - (a.val || 0)).slice(0, 25).forEach(p => add('p:' + p.id));
  else if (c.ids === '$wish') D.wish.forEach(w => out.push({ k: 'w', t: w.t, short: w.t.split('. ')[0].replace(/\.$/, ''), to: w.to, sub: w.cat }));
  else c.ids.forEach(add);
  return out;
}
const collIds = c => collItems(c).filter(x => x.k === 'r').map(x => x.id);
let collOpen = null;
function renderCollections() {
  const b = $('exBody');
  if (collOpen && D.collections.find(c => c.id === collOpen)) {
    const c = D.collections.find(x => x.id === collOpen); const items = collItems(c);
    b.innerHTML = `<button type="button" class="linkbtn" id="collBack">← All collections</button>${fr().cover(c.id)}
    <div class="collhead"><div><h2>${esc(c.t)}</h2><p class="mut">${esc(c.blurb)} ${items.length} picks, all checked.</p></div>
      <div class="row"><button type="button" class="btn gold small" id="collStory">${ic('share')} Story card</button><button type="button" class="btn ghost small" id="collLink">Share link</button>${items.some(x => x.k !== 'w') ? `<button type="button" class="btn ghost small" id="collSave">${ic('star')} Save all</button>` : ''}</div></div>
    <ol class="colllist">${items.map((x, i) => x.k === 'w' ? `<li><div class="wli"><span class="cn">${i + 1}</span><span class="hmain"><b>${esc(x.t)}</b>${x.to ? `<small>${linkTo(x.to)}</small>` : ''}</span></div></li>` : `<li><button type="button" ${x.k === 'p' ? `data-perk="${esc(x.id)}"` : `data-show="${esc(x.id)}"`}><span class="cn">${i + 1}</span><span class="hmain"><b>${esc(x.t)}</b><small>${x.r ? typeTag(x.r) + ' ' : ''}${esc(x.sub)}</small></span>${ic('chevron')}</button></li>`).join('')}</ol>`;
    $('collBack').onclick = () => { collOpen = null; try { history.replaceState(null, '', '#explore/collections'); } catch (e) {} renderCollections(); };
    $('collStory').onclick = () => openStory({ kicker: 'A Slug Secrets guide', title: c.t, items: items.slice(0, 6).map(x => x.short || x.t) }, `${c.t}, from Slug Secrets.`, 'c/' + c.id);
    $('collLink').onclick = () => shareThing(c.t, 'c/' + c.id, `${c.t}: ${c.blurb}`, '');
    if ($('collSave')) $('collSave').onclick = () => { items.forEach(x => { if (x.k === 'r') saved[x.id] = 1; if (x.k === 'p') saved['p:' + x.id] = 1; }); persist(); toast(`Saved all ${items.filter(x => x.k !== 'w').length}`); };
    b.querySelector('.colllist').onclick = e => { const w = e.target.closest('.wli [data-show]'); if (w) { e.stopPropagation(); showResource(w.dataset.show); } };
    return;
  }
  b.innerHTML = fr().collections(D.collections, c => collItems(c).length);
}
document.addEventListener('click', e => { const c = e.target.closest('[data-coll]'); if (c) { collOpen = c.dataset.coll; try { history.replaceState(null, '', '#c/' + collOpen); } catch (err) {} renderCollections(); } });

/* ---------- Advice: wish I knew, not too late, pass it forward, stories ---------- */
let advTab = 'rules', lateArea = 'academic', lateYr = null;
function renderAdvice() {
  const b = $('exBody');
  if (advTab === 'wish') advTab = 'rules'; if (advTab === 'forward' || advTab === 'stories') advTab = 'community';
  const tabs = [['rules', 'Unwritten rules'], ['say', 'What do I say?'], ['late', 'It’s not too late'], ['community', 'From other Slugs']];
  b.innerHTML = `<div class="seg sub" role="group" aria-label="Advice">${tabs.map(([k, t]) => `<button type="button" data-adv="${k}" aria-pressed="${advTab === k}">${t}</button>`).join('')}</div><div id="advBody"></div>`;
  b.querySelector('.seg').onclick = e => { const t = e.target.closest('[data-adv]'); if (t) { advTab = t.dataset.adv; tplOpen = null; renderAdvice(); } };
  const a = $('advBody');
  if (advTab === 'rules') { renderRules(a); return; }
  if (advTab === 'say') { renderSay(a); return; }
  if (false) {
  } else if (advTab === 'late') {
    const yr = lateYr || (['junior', 'senior', 'transfer', 'grad'].includes(profile?.year) ? 'late' : 'early');
    const g = D.late.find(x => x.id === lateArea);
    const steps = g.steps.filter(s => s.yrs === 'all' || s.yrs === yr);
    a.innerHTML = `${buddy('Pick where you feel behind, and we’ll start from there.')}
    <div class="chips wrapchips" role="group" aria-label="Where do you feel behind?">${D.late.map(x => `<button type="button" class="chip" data-area="${x.id}" aria-pressed="${x.id === lateArea}">${esc(x.t)}</button>`).join('')}</div>
    <div class="chips" role="group" aria-label="Year" style="margin-top:8px">${[['early', 'First or second year'], ['late', 'Third year+ or transfer']].map(([k, t]) => `<button type="button" class="chip" data-yr="${k}" aria-pressed="${yr === k}">${t}</button>`).join('')}</div>
    <div class="lostdetail"><h3>${esc(g.t)}</h3><p class="hi">${esc(g.hi)}</p><ol class="steps">${steps.map((s, i) => `<li><span class="num">${i + 1}</span><span class="st">${esc(s.t)}<span class="stlink">${linkFor(s.to)}</span></span></li>`).join('')}</ol>
    <p class="mut" style="font-size:13px;margin:12px 0 0">If it’s more than you can carry right now, Let’s Talk is free and drop-in, and CAPS answers 24/7 at <a href="tel:+18314592628">831-459-2628</a>.</p></div>`;
    a.querySelectorAll('[data-area]').forEach(x => x.onclick = () => { lateArea = x.dataset.area; renderAdvice(); });
    a.querySelectorAll('[data-yr]').forEach(x => x.onclick = () => { lateYr = x.dataset.yr; renderAdvice(); });
  } else if (advTab === 'community') {
    const fwd = (() => {
    const submit = CFG.passItForwardUrl ? `<a class="btn gold" href="${esc(CFG.passItForwardUrl)}" target="_blank" rel="noopener">Pass something forward</a>` : CFG.repoUrl && CFG.communitySubmissions ? `<a class="btn gold" href="${esc(issueUrl('pass-it-forward.yml', 'Advice: '))}" target="_blank" rel="noopener">Pass something forward</a><p class="mut" style="font-size:13px">Submissions are reviewed before anything is published. The form is public on GitHub, so don’t include anything private.</p>` : '<p class="mut">Submissions aren’t open yet. Soon.</p>';
    return `${buddy('Been here a while? Leave the next Slug something you wish you’d known.')}
    <div class="panel"><details class="fold"><summary>How it works</summary><ol class="plain"><li>Share a piece of advice, a lesson, or an opportunity you found too late.</li><li>Bereket reviews it to make sure it’s accurate and kind.</li><li>If it’s approved, it shows up here with your first name and year, or as anonymous if you prefer.</li></ol></details>${submit}</div>
    <div class="sec">${D.advice.length ? `<div class="advlist">${D.advice.map(x => `<blockquote class="adv"><p>${esc(x.t)}</p><footer>${esc(x.by || 'Anonymous')}${x.year ? ', ' + esc(x.year) : ''}${x.topic ? ' · ' + esc(x.topic) : ''}</footer></blockquote>`).join('')}</div>` : `<div class="empty2">${slug('slug es-slug')}<p><b>No advice published yet.</b><br>When students share it and it’s reviewed, it’ll show up here. Be one of the first.</p></div>`}</div>`; })();
    const submit = CFG.storiesFormUrl ? `<a class="btn gold" href="${esc(CFG.storiesFormUrl)}" target="_blank" rel="noopener">Share your story privately</a>` : '<p class="mut">Not open yet. When it is, it’ll be a private form, never a public page.</p>';
    a.innerHTML = fwd + impactHTML() + `<h2 class="browseh">Real student stories</h2>${buddy('How real Slugs got through hard things, shared with their permission.')}
    <div class="panel"><details class="fold"><summary>My promise</summary><ul class="plain"><li>Every story here is real and submitted by the student who lived it.</li><li>Nothing is published without permission, and you choose whether your name is used.</li><li>We fix typos, but we never rewrite a story to sound better.</li></ul></details>${submit}</div>
    <div class="sec">${D.stories.filter(s => s.consent).length ? D.stories.filter(s => s.consent).map(s => `<article class="story"><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p><footer>${esc(s.by || 'Anonymous')}${s.year ? ', ' + esc(s.year) : ''}</footer></article>`).join('') : `<div class="empty2">${slug('slug es-slug')}<p><b>No stories yet.</b><br>The first ones will come from students who choose to share. None of them will ever be made up.</p></div>`}</div>`;
    loadImpactStats().then(st => { if (st && advTab === 'community' && document.querySelector('#advBody .impact')) document.querySelector('#advBody .impact').outerHTML = impactHTML(); });
  }
  wireLinks(a);
}

/* ---------- crisis words, checked everywhere someone types about themselves ---------- */
const CRISIS_RE = /\bsh\b.{0,12}(relaps|again|urge|scar)|relaps\w* (with |on )?(sh|cutting|self)\b|sewer ?slid|\bunaliv\w* (myself|me)\b|\bmy (last|final) (message|text|post|night) (to (anyone|everyone|you all|the world)|ever|alive|on earth)|\bk[my]s\b|ending (things|it) tonight|not being alive|better off without me|better off if i|point (of|in) living|reason to live|cut myself|suicid|kill myself|end my life|self.?harm|hurt myself|don'?t want to (be alive|live)|want to die/i;
const CRISIS_HTML = () => `<div class="crisis sec"><h2>I’m really glad you said something.</h2><p>Please talk to someone right now. You don’t have to have the words figured out.</p><div class="calls"><a class="call" href="tel:+18314592628"><b>${ic('phone')} CAPS 24/7</b><small>831-459-2628 · press 3 after hours</small></a><a class="call" href="tel:988"><b>${ic('phone')} 988</b><small>Call or text, 24/7</small></a><a class="call" href="tel:911"><b>${ic('phone')} 911</b><small>If you’re in danger</small></a></div></div>`;


/* ======================= v6: perks, pay for it, what do I say, rules, graduate, plan B, impact ======================= */
let perkState = store.get('perks', {});   // perk id -> 1 (claimed)
let perkSav = store.get('perksav', {});   // perk id -> dollars the student reported
let impact = store.get('impact', {});     // resource id -> {o, d}
let gradDone = store.get('grad', {});     // checklist key -> 1
const persist6 = () => { store.set('perks', perkState); store.set('perksav', perkSav); store.set('impact', impact); store.set('grad', gradDone); persist(); };
const PK = (D.perks || []).filter(p => !p.expires || p.expires >= L.ymd(today())), FUND = D.funding || [], CONTACTS = D.contacts || [], POLICIES = D.policies || [];
const pkBy = Object.fromEntries(PK.map(p => [p.id, p]));
const contactBy = Object.fromEntries(CONTACTS.map(c => [c.id, c]));
const PTYPE = { fees: ['Included in your fees', 't-fees'], free: ['Free for students', 't-free'], trial: ['Free trial', 't-trial'], discount: ['Student discount', 't-disc'] };
const PTYPE_ORDER = ['fees', 'free', 'trial', 'discount'];
const money$ = n => '$' + Math.round(n).toLocaleString('en-US');
const fmtChecked = s => { const d = Dt(s); return isNaN(d) ? s : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); };
const routeLink = { '#perks': 'money/perks', '#pay': 'money/pay', '#say': 'say', '#rules': 'rules', '#clubs': 'explore/clubs', '#colleges': 'explore/colleges', '#grad': 'plan/grad', 'forward': 'community', '#ifi': 'ifi' };
function linkTo(to, label = 'Show me') {
  if (!to) return '';
  if (to.startsWith('p:') && pkBy[to.slice(2)]) return `<button type="button" class="linkbtn" data-perk="${esc(to.slice(2))}">${esc(label)}</button>`;
  if (routeLink[to]) return `<button type="button" class="linkbtn" data-to="${esc(routeLink[to])}">${esc(label)}</button>`;
  return linkFor(to, label);
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-to]'); if (t && !t.closest('#v-home')) { if (!$('onboard').hidden) closeOnboard(); go(t.dataset.to); return; }
  const p = e.target.closest('[data-perk]'); if (p) { showPerk(p.dataset.perk); return; }
  const s = e.target.closest('.planb [data-show], .colllist [data-show], .altrow [data-show]'); if (s && !s.closest('#advBody')) { e.stopPropagation(); showResource(s.dataset.show); }
});

/* ---------- Perks ---------- */
const perkVal = p => (perkState[p.id] && p.val) ? p.val : 0;
function walletHTML() {
  const claimed = PK.filter(p => perkState[p.id]); const savedN = PK.filter(p => saved['p:' + p.id]).length;
  const est = claimed.reduce((a, p) => a + perkVal(p), 0);
  const rep = Object.values(perkSav).reduce((a, b) => a + (+b || 0), 0) + Object.values(savings).reduce((a, b) => a + (+b || 0), 0);
  return `<section class="wallet" aria-label="Your perks wallet">
    <div class="wtiles"><div><b>${claimed.length}</b><span>claimed</span></div><div><b>${savedN}</b><span>saved for later</span></div><div><b>${Math.max(0, PK.length - claimed.length)}</b><span>left</span></div></div>
    <div class="wmoney"><div><small>Estimated value of what you’ve claimed</small><b>${est ? '~' + money$(est) + '/yr' : '–'}</b><span>From listed regular prices, not money in your pocket.</span></div>
    <div><small>Savings you reported</small><b>${money$(rep)}</b><span>Only what you logged yourself.</span></div></div>
    <p class="mut wnote">Everything here stays on this device. No account needed.</p></section>`;
}
const pname = p => p.name.replace(/ \((?:UCSC|campus)[^)]*(?:licen[sc]ed?|license|account)[^)]*\)/, ''); // who pays for it is already in the line below
function perkCard(p) {
  const t = PTYPE[p.type] || ['Student offer', 't-free']; const cl = !!perkState[p.id];
  return `<article class="pcard${cl ? ' claimed' : ''}" id="pk-${esc(p.id)}" data-pk="${esc(p.id)}">
    <button type="button" class="star" data-pact="star" aria-pressed="${!!saved['p:' + p.id]}" aria-label="Save ${esc(p.name)}">${ic('star')}</button>
    <h3>${esc(pname(p))}</h3><p>${esc(p.what.replace(/\bincl\. /, 'including '))}</p>
    <div class="tags"><span class="tag ${t[1]}">${t[0]}</span><span class="tag">${esc(p.cat)}</span>${cl ? `<span class="tag t-claimed">${ic('check')} Claimed</span>` : ''}</div>
    <div class="price"${!p.normal && /^free$/i.test(p.student) ? ' hidden' : ''}>${p.normal ? `<s aria-label="Regular price">${esc(p.normal)}</s> ` : ''}<b>${esc(p.student)}</b></div>
    <div class="acts"><a class="btn small gold" href="${esc(p.url)}" target="_blank" rel="noopener">Claim it ${ic('ext')}</a>
    <details class="howto fold"><summary>More details</summary><dl class="kv"><dt>Who</dt><dd>${esc(p.elig)}</dd><dt>Verify</dt><dd>${esc(p.verify)}</dd>${p.renew ? `<dt>Ends</dt><dd>${esc(p.renew)}</dd>` : ''}</dl><ol>${(p.steps || []).map(s => `<li>${esc(s)}</li>`).join('')}</ol>${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}
      <div class="pfoot"><button type="button" class="pill" data-pact="claim" aria-pressed="${cl}">${cl ? 'Claimed' : 'I claimed it'}</button>
      <button type="button" class="pill" data-pact="planb">Plan B</button></div>
      <p class="checked">Checked ${esc(fmtChecked(p.checked))}${p.conf === 'partial' ? ' · some terms couldn’t be confirmed' : ''} · <a href="${esc(p.src || p.url)}" target="_blank" rel="noopener">source</a></p></details></div>
    ${staleTag(p.checked)}
  </article>`;
}
function perkPlanB(p) {
  const v = (p.verify || '').toLowerCase(); const alts = PK.filter(x => x.id !== p.id && x.cat === p.cat && ['fees', 'free'].includes(x.type)).slice(0, 3);
  const its = contactBy.its;
  const tip = v.includes('ucsc') ? `Sign in with your CruzID. If access still fails, contact ${its ? `<b>${esc(its.name)}</b>${its.phone ? ` at <a href="tel:${esc(its.phone.replace(/[^\d+]/g, ''))}">${esc(its.phone)}</a>` : ''}${its.url ? ` (<a href="${esc(its.url)}" target="_blank" rel="noopener">site</a>)` : ''}` : 'UCSC ITS'} and say: “I’m a current student and can’t access ${esc(p.name)}. Can you check my account?”`
    : v.includes('github') ? 'If your application is rejected, reapply with proof of current enrollment (for example, your current class schedule from MyUCSC) and make sure your GitHub profile uses your real name.'
    : 'If verification fails, use your @ucsc.edu email and proof of current enrollment, like your class schedule from MyUCSC. Still stuck? Contact the company’s support from the official page.';
  return `<div class="planb"><b>Plan B</b><p>${tip}</p>${alts.length ? `<p class="mut">Free alternatives in ${esc(p.cat)}:</p><div class="altrow">${alts.map(a => `<button type="button" class="pill" data-perk="${esc(a.id)}">${esc(a.name)}</button>`).join('')}</div>` : ''}</div>`;
}
function showPerk(id) { const p = pkBy[id]; if (!p) return; openSheet(`<div class="grid one">${perkCard(p)}</div>`, p.name); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-pact]'); if (!b) return; const c = b.closest('[data-pk]'); const id = c.dataset.pk, p = pkBy[id];
  const act = b.dataset.pact;
  if (act === 'star') { const k = 'p:' + id; if (saved[k]) delete saved[k]; else saved[k] = 1; persist6(); b.setAttribute('aria-pressed', !!saved[k]); toast(saved[k] ? 'Saved' : 'Removed from saved'); refreshWallet(); return; }
  if (act === 'planb') { const x = c.querySelector('.planb'); if (x) x.remove(); else c.querySelector('.pfoot').insertAdjacentHTML('afterend', perkPlanB(p)); return; }
  if (act === 'claim') {
    if (perkState[id]) { delete perkState[id]; delete perkSav[id]; persist6(); c.outerHTML = perkCard(p); refreshWallet(); toast('Marked as not claimed'); return; }
    perkState[id] = 1; persist6(); c.classList.add('claimed', 'pop'); b.setAttribute('aria-pressed', 'true'); b.textContent = 'Claimed';
    c.querySelector('.tags').insertAdjacentHTML('beforeend', `<span class="tag t-claimed">${ic('check')} Claimed</span>`);
    if (!c.querySelector('.savebox')) c.querySelector('.pfoot').insertAdjacentHTML('afterend', `<div class="savebox"><label for="ps-${esc(id)}">Nice. Roughly how much will this save you this year? (optional)</label> $<input id="ps-${esc(id)}" type="number" min="0" step="1" inputmode="numeric"><button type="button" class="btn small" data-pact="sav">Log it</button><button type="button" class="linkbtn" data-pact="nosav">Skip</button></div>`);
    refreshWallet(); return;
  }
  if (act === 'sav') { const v = Math.round(+c.querySelector('.savebox input').value); if (v > 0) { perkSav[id] = v; persist6(); toast('Logged ' + money$(v) + ' saved'); } c.querySelector('.savebox').remove(); refreshWallet(); return; }
  if (act === 'nosav') { c.querySelector('.savebox').remove(); }
});
function refreshWallet() { const w = document.querySelector('.wallet'); if (w) w.outerHTML = walletHTML(); }
let pkState = { q: '', cat: 'All', type: 'all', hide: false, saved: false };
function renderPerks() {
  const b = $('mBody');
  if (!PK.length) { b.innerHTML = `<div class="empty2">${slug('slug es-slug')}<p><b>Perks are being verified.</b><br>Every offer is checked against its official page before it shows up here.</p></div>`; return; }
  const cats = [...new Set(PK.map(p => p.cat))];
  b.innerHTML = `<div class="filters"><div class="row"><label class="sr" for="pkq">Search perks</label><input class="field" id="pkq" type="search" placeholder="Spotify, AI, laptop…" value="${esc(pkState.q)}"></div>
    <div class="chips" role="group" aria-label="Type">${[['all', 'Everything'], ...PTYPE_ORDER.map(k => [k, PTYPE[k][0]])].map(([k, t]) => `<button type="button" class="chip" data-pt="${k}" aria-pressed="${pkState.type === k}">${esc(t)}</button>`).join('')}</div>
    <details class="fold"><summary>More filters</summary><div class="chips scrollchips" role="group" aria-label="Category">${['All', ...cats].map(c => `<button type="button" class="chip" data-pc="${esc(c)}" aria-pressed="${pkState.cat === c}">${esc(c)}</button>`).join('')}</div>
    <div class="row"><label class="chk"><input type="checkbox" id="pkh"${pkState.hide ? ' checked' : ''}> Hide what I’ve claimed</label><label class="chk"><input type="checkbox" id="pks"${pkState.saved ? ' checked' : ''}> Only saved</label></div></details><span class="count" id="pkn"></span></div>
  <div class="grid" id="pkgrid"></div>
  <details class="fold panel sec"><summary>My perks wallet</summary>${walletHTML()}</details>
  <p class="mut small">Offers change. Each card shows when it was last checked and links to its source. Slug Secrets isn’t paid by or affiliated with any company listed.</p>`;
  const draw = () => {
    const toks = pkState.q.toLowerCase().split(/\s+/).filter(w => w.length > 1);
    const L = PK.filter(p => (pkState.cat === 'All' || p.cat === pkState.cat) && (pkState.type === 'all' || p.type === pkState.type) && (!pkState.hide || !perkState[p.id]) && (!pkState.saved || saved['p:' + p.id]) && (!toks.length || toks.every(w => (p.name + ' ' + p.what + ' ' + p.cat + ' ' + (p.kw || '')).toLowerCase().includes(w))))
      .sort((a, c) => PTYPE_ORDER.indexOf(a.type) - PTYPE_ORDER.indexOf(c.type) || (c.val || 0) - (a.val || 0));
    $('pkgrid').innerHTML = L.map(perkCard).join('') || '<p class="empty">Nothing matches. Try “Everything”.</p>';
    $('pkn').textContent = L.length + ' perks';
  };
  $('pkq').oninput = () => { pkState.q = $('pkq').value.trim(); draw(); };
  b.querySelectorAll('[data-pt]').forEach(x => x.onclick = () => { pkState.type = x.dataset.pt; b.querySelectorAll('[data-pt]').forEach(y => y.setAttribute('aria-pressed', y === x)); draw(); });
  b.querySelectorAll('[data-pc]').forEach(x => x.onclick = () => { pkState.cat = x.dataset.pc; b.querySelectorAll('[data-pc]').forEach(y => y.setAttribute('aria-pressed', y === x)); draw(); });
  $('pkh').onchange = () => { pkState.hide = $('pkh').checked; draw(); };
  $('pks').onchange = () => { pkState.saved = $('pks').checked; draw(); };
  draw();
}

/* ---------- Can UCSC pay for this? ---------- */
const NEEDS = [
  ['laptop', 'A laptop', /laptop|computer|macbook|chromebook|ipad|tablet|\btech\b/], ['rent', 'Rent', /\brent\b|housing|landlord|evict|apartment|deposit|place to live/],
  ['food', 'Groceries', /food|grocer|hungry|meal|\beat\b/], ['travel', 'Emergency travel', /travel|flight|plane|ticket home|funeral|go home|family emergency|bus home/],
  ['conference', 'A conference', /conference|present(ing)? (my|at)|symposium|hackathon/], ['clothes', 'Interview clothes', /cloth|suit|outfit|attire|blazer|shoes/],
  ['research', 'Research costs', /research|\blab\b|thesis|fieldwork|supplies/], ['project', 'Starting a project', /project|club|start(ing)? (a|my)|business|startup|film|album|mixtape|art|event/],
  ['abroad', 'Study abroad', /abroad|exchange|uceap|overseas/], ['internship', 'An unpaid internship', /intern/],
  ['tuition', 'Tuition or fees', /tuition|fees|\bbill\b|balance|registration/], ['books', 'Textbooks', /\bbooks?\b|textbook|course material|access code/],
  ['medical', 'Medical or dental', /medical|doctor|dental|dentist|glasses|prescription|hospital|therapy|health/], ['childcare', 'Childcare', /child|\bkids?\b|daycare|parent/],
  ['emergency', 'An emergency', /emergenc|urgent|crisis|stolen|fire|accident|car broke/]
];
const needLabel = Object.fromEntries(NEEDS.map(n => [n[0], n[1]]));
const needsFrom = q => { const s = (q || '').toLowerCase(); return NEEDS.filter(n => n[2].test(s)).map(n => n[0]); };
const NOWKINDS = ['aid', 'free', 'loaner', 'loan'];
const KINDLBL = { grant: 'Grant', scholarship: 'Scholarship', loan: 'Loan (pay back)', loaner: 'Borrow it', aid: 'Help now', stipend: 'Paid stipend', free: 'Free' };
let payQ = '', payNeeds = [];
function openPay(q) { payQ = q || ''; payNeeds = needsFrom(payQ); go('money/pay'); }
const OP = window.SS_O, opSt = id => OP.status(id, L.laNow().date);
const stLine = id => { const s = opSt(id); return `<span class="ost o-${s.s}">${esc(s.label)}${s.left !== undefined ? ' · due ' + (s.left <= 14 ? OP.left(s.left) : OP.nice(s.due)) : ''}</span>`; };
function fundCard(f) {
  const act = f.kind === 'loaner' ? 'Borrow it' : f.kind === 'aid' ? 'Get help' : f.kind === 'loan' ? 'See loan terms' : f.kind === 'free' ? 'Get it' : 'See how to apply';
  return `<article class="pcard fund" data-fund="${esc(f.id)}">${f.amount ? `<div class="amt">${esc(f.amount)}</div>` : ''}<h3>${esc(f.name)}</h3><p>${esc(f.elig)}</p>
    <div class="tags"><span class="tag ${NOWKINDS.includes(f.kind) ? 't-free' : 't-comp'}">${esc(KINDLBL[f.kind] || f.kind)}</span>${NOWKINDS.includes(f.kind) ? '' : stLine('f-' + f.id)}</div>
    ${staleTag(f.checked)}<div class="acts"><a class="btn small gold" href="${esc(f.url)}" target="_blank" rel="noopener">${act} ${ic('ext')}</a>
    <details class="fold"><summary>More details</summary><ol class="fsteps">${(f.how || []).map(s => `<li>${esc(s)}</li>`).join('')}</ol>${f.note ? `<p class="note">${esc(f.note)}</p>` : ''}<p class="checked">Checked ${esc(fmtChecked(f.checked))}${f.conf === 'partial' ? ' · confirm details' : ''}</p></details></div></article>`;
}
function payMatches(needs) {
  const ns = new Set(needs); const f = FUND.filter(x => x.needs.some(n => ns.has(n)));
  const covered = new Set(f.map(x => x.res).filter(Boolean));
  const r = Object.entries(D.resNeeds || {}).filter(([id, n]) => byId[id] && !covered.has(id) && n.some(k => ns.has(k))).map(([id]) => byId[id]);
  return { now: f.filter(x => NOWKINDS.includes(x.kind)), apply: OP.sort(f.filter(x => !NOWKINDS.includes(x.kind)).map(x => ({ ...x, sid: 'f-' + x.id })), L.laNow().date).filter(x => x.s.s !== 'closed').map(x => x.o), res: r };
}
function contactLine(id, ask) {
  const c = contactBy[id]; if (!c) return '';
  const tel = c.phone ? `<a href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${esc(c.phone)}</a>` : '';
  const mail = c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : '';
  return `<li><b>${esc(c.name)}</b>${c.helps ? ` · <span class="mut">${esc(c.helps)}</span>` : ''}<br>${[tel, mail, c.url ? `<a href="${esc(c.contact_url || c.url)}" target="_blank" rel="noopener">Website</a>` : ''].filter(Boolean).join(' · ')}${ask ? `<br><span class="ask">Ask: “${esc(ask)}”</span>` : ''}</li>`;
}
function payHTML() {
  const m = payNeeds.length ? payMatches(payNeeds) : null;
  const total = m ? m.now.length + m.apply.length + m.res.length : 0;
  return `<section class="pay">
    <form class="paybox" id="payForm" role="search" autocomplete="off"><label class="sr" for="payq">What do you need money for?</label><input id="payq" class="field" type="search" placeholder="A laptop, rent, a conference, study abroad…" value="${esc(payQ)}"><button class="btn gold" type="submit">Find help</button></form>
    <div class="chips wrapchips" role="group" aria-label="Common needs">${NEEDS.map(([k, t]) => `<button type="button" class="chip" data-need="${k}" aria-pressed="${payNeeds.includes(k)}">${esc(t)}</button>`).join('')}</div>
    ${payQ && !payNeeds.length ? `<p class="mut">I couldn’t match that to a kind of cost yet. Tap the closest one above.</p>` : ''}
    ${m ? `<div id="payOut">${total ? `<p class="count">${total} option${total === 1 ? '' : 's'} for ${esc(payNeeds.map(n => needLabel[n].toLowerCase()).join(', '))}</p>` : '<p class="mut">No program matches that exactly. The people below can still help.</p>'}
      ${m.now.length || m.res.filter(r => ['need', 'free', 'fees', 'discount'].includes(r.$)).length ? `<h3 class="payh">Help you can get now</h3><div class="grid">${m.now.map(fundCard).join('')}${m.res.filter(r => ['need', 'free', 'fees', 'discount', 'rule', 'save'].includes(r.$)).map(card).join('')}</div>` : ''}
      ${m.apply.length || m.res.filter(r => ['competitive', 'paid', 'cost'].includes(r.$)).length ? `<h3 class="payh">Apply for it</h3><div class="grid">${m.apply.map(fundCard).join('')}${m.res.filter(r => ['competitive', 'paid', 'cost'].includes(r.$)).map(card).join('')}</div>` : ''}
      <div class="panel planb wide"><b>If nothing here fits</b><ul class="plain">${contactLine('finaid', 'I have an unexpected cost for ' + (payNeeds.map(n => needLabel[n].toLowerCase())[0] || 'school') + '. Is there aid I can apply for, or can my cost of attendance be reviewed?')}${contactLine('slugsupport', 'I’m facing a cost I can’t cover right now. What help is available?') || contactLine('dos', 'I’m facing a cost I can’t cover right now. What help is available?')}${contactLine('basicneeds', '')}</ul>
      ${CONTACTS.length ? '' : '<p>Financial Aid and Slug Support (Dean of Students) are the two offices to ask. Dean of Students: <a href="tel:+18314594446">831-459-4446</a>. Urgent food or housing: Basic Needs crisis line, <a href="tel:+18314597003">831-459-7003</a>.</p>'}</div></div>` : ''}</section>`;
}
function wirePay(root) {
  $('payForm').onsubmit = e => { e.preventDefault(); payQ = $('payq').value.trim(); payNeeds = needsFrom(payQ); renderMoney(); };
  root.querySelectorAll('[data-need]').forEach(x => x.onclick = () => { const k = x.dataset.need; payNeeds = payNeeds.includes(k) ? payNeeds.filter(n => n !== k) : [k]; payQ = ''; renderMoney(); $('payOut')?.scrollIntoView?.({ behavior: 'smooth', block: 'start' }); });
}

/* ---------- What Do I Say? ---------- */
let tplOpen = null;
const tplFields = t => [...new Set([...(t.subject + '\n' + t.body).matchAll(/\[([^\]]+)\]/g)].map(m => m[1]))];
function fillTpl(s, vals) { return s.replace(/\[([^\]]+)\]/g, (m, k) => (vals[k] || '').trim() || m); }
function renderSay(a) {
  const T = D.templates || [];
  if (tplOpen && T.find(t => t.id === tplOpen)) {
    const t = T.find(x => x.id === tplOpen); const fields = tplFields(t); const vals = {}; let dirty = false;
    a.innerHTML = `<button type="button" class="linkbtn" id="tplBack">← All messages</button>
    <article class="tpl"><h3>${esc(t.t)}</h3><div class="panel when"><b>When to use it</b><p>${esc(t.when)}</p><ul class="plain">${t.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    ${fields.length ? `<details class="fill" open><summary>Fill in the blanks (optional)</summary><div class="fgrid">${fields.map((f, i) => `<label for="tf${i}">${esc(f[0].toUpperCase() + f.slice(1))}</label><input class="field" id="tf${i}" data-f="${esc(f)}" type="text" autocomplete="off">`).join('')}</div></details>` : ''}
    ${t.subject ? `<label class="lbl" for="tplSub">Subject</label><input class="field" id="tplSub" value="${esc(t.subject)}">` : ''}
    <label class="lbl" for="tplBody">Message <span class="mut">(edit anything)</span></label><textarea id="tplBody" class="field" rows="12">${esc(t.body)}</textarea>
    <div class="row"><button type="button" class="btn gold" id="tplCopy">${ic('copy')} Copy</button>${t.subject ? '<a class="btn ghost" id="tplMail" href="#">Open in email</a>' : ''}<button type="button" class="btn ghost" id="tplReset">Start over</button></div>
    <p class="mut small">Nothing you type here is saved or sent anywhere.</p></article>`;
    const upd = () => { if (!dirty) $('tplBody').value = fillTpl(t.body, vals); if ($('tplSub')) $('tplSub').value = fillTpl(t.subject, vals); };
    a.querySelectorAll('[data-f]').forEach(i => i.oninput = () => { vals[i.dataset.f] = i.value; upd(); });
    $('tplBody').oninput = () => { dirty = true; };
    $('tplBack').onclick = () => { tplOpen = null; renderSay(a); };
    $('tplReset').onclick = () => { renderSay(a); };
    $('tplCopy').onclick = () => copy(($('tplSub') ? 'Subject: ' + $('tplSub').value + '\n\n' : '') + $('tplBody').value, 'Copied. Paste it and make it yours.');
    if ($('tplMail')) $('tplMail').onclick = e => { e.preventDefault(); location.href = 'mailto:?subject=' + encodeURIComponent($('tplSub').value) + '&body=' + encodeURIComponent($('tplBody').value); };
    return;
  }
  const cats = [...new Set(T.map(t => t.cat))];
  a.innerHTML = `${buddy('Not sure how to word it? Pick one, fill in the blanks, and make it sound like you.')}
  ${cats.map(c => `<div class="wishgroup"><h3>${esc(c)}</h3><div class="mini">${T.filter(t => t.cat === c).map(t => `<button type="button" data-tpl="${esc(t.id)}"><span><b>${esc(t.t)}</b><br><small>${esc(t.when.split('. ')[0])}.</small></span>${ic('chevron')}</button>`).join('')}</div></div>`).join('')}`;
  a.querySelectorAll('[data-tpl]').forEach(x => x.onclick = () => { tplOpen = x.dataset.tpl; renderSay(a); a.scrollIntoView?.({ block: 'start' }); });
}

/* ---------- The Unwritten Rules ---------- */
let rulesArea = 'All', rulesKind = 'all';
const POL_AREA = { Enrollment: 'Enrollment', Grades: 'Academics', 'Financial aid': 'Financial aid', Graduation: 'Academics', Housing: 'Housing', Other: 'Academics' };
function allRules() {
  const off = POLICIES.map(p => ({ id: p.id, kind: 'official', area: POL_AREA[p.area] || 'Academics', t: p.rule, src: p.src, checked: p.checked, conf: p.conf, note: p.note }));
  const adv = (D.rules || []).map(r => ({ kind: 'advice', area: r.area, t: r.t, to: r.to }));
  return [...off, ...adv];
}
function renderRules(a) {
  const L = allRules(); const areas = (D.ruleAreas || []).filter(x => L.some(r => r.area === x));
  const show = L.filter(r => (rulesArea === 'All' || r.area === rulesArea) && (rulesKind === 'all' || r.kind === rulesKind));
  a.innerHTML = `${buddy('')}<p><a href="#nobody">What nobody told me about getting hired</a></p>
  <div class="chips scrollchips" role="group" aria-label="Topic">${['All', ...areas].map(x => `<button type="button" class="chip" data-ra="${esc(x)}" aria-pressed="${rulesArea === x}">${esc(x)}</button>`).join('')}</div>
  <div class="chips" role="group" aria-label="Kind" style="margin-top:8px">${[['all', 'Both'], ['official', 'Official policy'], ['advice', 'Advice']].map(([k, t]) => `<button type="button" class="chip" data-rk="${k}" aria-pressed="${rulesKind === k}">${t}</button>`).join('')}</div>
  ${(rulesArea === 'All' ? areas : [rulesArea]).map(ar => { const xs = show.filter(r => r.area === ar); return xs.length ? `<div class="rgroup"><h3>${esc(ar)}</h3><ul class="rules">${xs.map(r => `<li class="rule ${r.kind}">${r.kind === 'official' ? `<p class="rt">${esc(SS1.RULE[r.id] || r.t)}</p><details class="fold"><summary>The full rule</summary><p>${esc(r.t)}</p><p class="rsrc"><a href="${esc(r.src)}" target="_blank" rel="noopener">UCSC’s own page ${ic('ext')}</a> · checked ${esc(fmtChecked(r.checked))}${r.conf === 'partial' ? ' · confirm with an advisor' : ''}</p></details>` : `<p class="rt"><span class="rk">Advice</span> ${esc(r.t)}</p>` + (r.to ? `<p class="rsrc">${linkTo(r.to)}</p>` : '')}</li>`).join('')}</ul></div>` : ''; }).join('')}
  <p class="mut small">Policies can change between catalog years. When a decision matters, confirm it with your college or major advisor.</p>`;
  a.querySelectorAll('[data-ra]').forEach(x => x.onclick = () => { rulesArea = x.dataset.ra; renderRules(a); });
  a.querySelectorAll('[data-rk]').forEach(x => x.onclick = () => { rulesKind = x.dataset.rk; renderRules(a); });
  wireLinks(a);
}

/* ---------- Community impact ---------- */
const OUTCOMES = [['help', 'Got help I needed'], ['tutoring', 'Found tutoring'], ['food', 'Got food'], ['funding', 'Got funding'], ['joined', 'Joined something'], ['borrowed', 'Borrowed gear'], ['saved', 'Saved money'], ['fun', 'Had a good time']];
const SENSITIVE = new Set(['caps', 'letstalk', 'slugsupport', 'emhouse', 'swipes', 'pantries', 'calfresh', 'faadvance', 'laptopfix', 'drc', 'nocost', 'health', 'yogaheal', 'oscce', 'legal', 'rfm', 'cowell', 'eop']);
const isSensitive = r => SENSITIVE.has(r.id) || ['Health', 'Food & money'].includes(r.c);
const defaultOutcome = r => ({ Study: 'tutoring', 'Food & money': 'food', Career: r.m ? 'funding' : 'help', Create: 'borrowed', 'Save on fees': 'saved', Explore: 'fun', Fitness: 'joined' }[r.c] || 'help');
let impactStats = null;
const isoWeek = () => { const d = today(); const j = new Date(d.getFullYear(), 0, 1); return d.getFullYear() + '-W' + String(Math.ceil(((d - j) / 864e5 + j.getDay() + 1) / 7)).padStart(2, '0'); };
function sendImpact(r, o, amt) {
  if (!CFG.impactUrl) return;
  const body = JSON.stringify({ o, w: isoWeek(), r: isSensitive(r) ? null : r.id, s: amt > 0 ? Math.min(5000, Math.round(amt / 10) * 10) : 0 });
  try { fetch(CFG.impactUrl.replace(/\/$/, '') + '/report', { method: 'POST', headers: { 'content-type': 'application/json' }, body, keepalive: true, credentials: 'omit' }).catch(() => {}); } catch (e) {}
}
function loadImpactStats() {
  if (!CFG.impactUrl || impactStats) return Promise.resolve(impactStats);
  return fetch(CFG.impactUrl.replace(/\/$/, '') + '/stats', { credentials: 'omit' }).then(r => r.ok ? r.json() : null).then(j => (impactStats = j)).catch(() => null);
}
const IMPACT_MIN = () => Math.max(10, +CFG.impactMinCount || 20);
function impactHTML() {
  const mine = Object.keys(impact).length;
  const s = impactStats; const min = IMPACT_MIN();
  const rows = s && s.outcomes ? OUTCOMES.filter(([k]) => (s.outcomes[k] || 0) >= min).map(([k, t]) => `<li><b>${(s.outcomes[k]).toLocaleString('en-US')}</b> ${esc(t.toLowerCase())}</li>`) : [];
  return `<div class="panel impact"><h3>Slugs helping Slugs</h3>
    ${rows.length ? `<p class="mut">What students have reported, anonymously. Numbers under ${min} aren’t shown.</p><ul class="istats">${rows.join('')}</ul>` : `<p class="mut">${CFG.impactUrl ? `Community numbers show up here once enough students report. To protect privacy, a number never shows until at least ${min} people are counted.` : 'When something on Slug Secrets helps you, tap “It helped” on it. Right now that stays on your device. Community totals will show here once the anonymous counter is turned on, and never before enough people report.'}</p>`}
    <p class="mine">You’ve marked <b>${mine}</b> thing${mine === 1 ? '' : 's'} as helpful.</p></div>`;
}
function helpBox(r) {
  const cur = impact[r.id]?.o || defaultOutcome(r);
  return `<div class="savebox helpbox"><p><b>Did this help?</b> ${CFG.impactUrl ? 'Saved on your device and counted anonymously. No name, no email, nothing you typed.' : 'Saved only on this device.'}</p>
  <div class="chips wrapchips" role="group" aria-label="What happened">${OUTCOMES.map(([k, t]) => `<button type="button" class="chip" data-act="out" data-out="${k}" aria-pressed="${cur === k}">${esc(t)}</button>`).join('')}</div>
  <label for="sv-${esc(r.id)}">Saved money? About how much</label> $<input id="sv-${esc(r.id)}" type="number" min="0" step="1" inputmode="numeric" value="${savings[r.id] || ''}">
  <div class="row"><button type="button" class="btn small gold" data-act="helpok">Save</button>${impact[r.id] ? '<button type="button" class="linkbtn" data-act="helpclear">Remove</button>' : ''}</div></div>`;
}

/* ---------- Plan B for resources ---------- */
function planBox(r) {
  const pb = (D.planb || {})[r.id] || {}; const c = pb.c ? contactBy[pb.c] : null;
  const alts = (pb.alt || []).filter(i => byId[i]).slice(0, 3);
  const ss = contactBy.slugsupport || contactBy.dos;
  return `<div class="planb"><b>Plan B</b> <span class="mut">if it’s full, closed, or you don’t qualify</span>
    ${c ? `<ul class="plain">${contactLine(c.id, pb.ask)}</ul>` : pb.ask ? `<p class="ask">Ask: “${esc(pb.ask)}” <a href="${esc(r.u)}" target="_blank" rel="noopener">official page</a></p>` : ''}
    ${alts.length ? `<p class="mut">Or try:</p><div class="altrow">${alts.map(i => `<button type="button" class="pill" data-show="${esc(i)}">${esc(byId[i].t)}</button>`).join('')}</div>` : ''}
    <p class="mut small">Not sure who to ask? ${ss ? `<b>${esc(ss.name)}</b>${ss.phone ? ` (<a href="tel:${esc(ss.phone.replace(/[^\d+]/g, ''))}">${esc(ss.phone)}</a>)` : ''}` : 'The Dean of Students Office (<a href="tel:+18314594446">831-459-4446</a>)'} helps with anything getting in the way of school.</p></div>`;
}

/* ---------- Before You Graduate ---------- */
const YRMAP = { incoming: 'first', grad: 'senior', frosh: 'first', soph: 'second', junior: 'third', senior: 'senior', transfer: 'transfer' };
let gradYr = null;
function renderGrad() {
  const G = D.grad || []; const yr = gradYr || YRMAP[profile?.year] || 'first';
  const items = G.map((g, i) => ({ ...g, key: 'g' + i })).filter(g => g.yr === yr);
  const done = items.filter(g => gradDone[g.key]).length;
  const lose = PK.filter(p => p.ends).slice(0, 8);
  $('pBody').innerHTML = `${buddy('')}
  <div class="chips scrollchips" role="group" aria-label="Year">${(D.gradYears || []).map(([k, t]) => `<button type="button" class="chip" data-gy="${k}" aria-pressed="${yr === k}">${esc(t)}</button>`).join('')}</div>
  <div class="panel gradlist"><div class="sechead" style="margin:0"><h2>${esc((D.gradYears || []).find(y => y[0] === yr)?.[1] || '')}</h2><span class="count">${done}/${items.length} done</span></div><div class="bar"><i style="width:${items.length ? done / items.length * 100 : 0}%"></i></div>
    <div class="blist">${items.map(g => `<label class="bi${gradDone[g.key] ? ' done' : ''}"><input type="checkbox" data-g="${g.key}"${gradDone[g.key] ? ' checked' : ''}><div><span>${esc(g.t)}</span><br>${linkTo(g.to, 'How')}</div></label>`).join('')}</div></div>
  ${lose.length ? `<div class="sec"><div class="sechead"><h2>Use it before you lose it</h2><a href="#money/perks">All perks</a></div><p class="mut">These end or change when you graduate.</p>
    <div class="mini">${lose.map(p => `<button type="button" data-perk="${esc(p.id)}"><span><b>${esc(pname(p))}</b><br><small>${esc(p.renew || PTYPE[p.type][0])}</small></span>${perkState[p.id] ? ic('check') : ic('chevron')}</button>`).join('')}</div></div>` : ''}
  <div class="sec"><h2>Experiences</h2><p class="mut">The bucket list. Do these at least once.</p><div id="bucketBody"></div></div>`;
  $('pBody').querySelectorAll('[data-gy]').forEach(x => x.onclick = () => { gradYr = x.dataset.gy; renderGrad(); });
  $('pBody').querySelectorAll('input[data-g]').forEach(c => c.onchange = () => { if (c.checked) gradDone[c.dataset.g] = 1; else delete gradDone[c.dataset.g]; persist6(); c.closest('.bi').classList.toggle('done', c.checked); if (c.checked) c.closest('.bi').classList.add('pop'); const n = items.filter(g => gradDone[g.key]).length; $('pBody').querySelector('.gradlist .count').textContent = `${n}/${items.length} done`; $('pBody').querySelector('.gradlist .bar i').style.width = (n / items.length * 100) + '%'; });
  wireLinks($('pBody').querySelector('.gradlist'));
  renderBucket();
}

/* ---------- Explore: More ---------- */
const MORETABS = [['all', 'Everything', 'Every tool, guide and map on Slug Secrets, by category.'], ['collections', 'Collections', 'Shareable lists: everything free, first 30 days, budget life and more.'], ['map', 'Campus map', 'Buildings, water, restrooms, food, free pantries and accessible routes.'], ['parking', 'Where can I park?', 'Free, paid and permit lots for any time, and when to move your car.'], ['people', 'Find your people', 'Clubs by identity, interest and vibe.'], ['buy', 'Before you spend money', 'Check if UCSC already has it free before you pay.'], ['colleges', 'Colleges', 'What each residential college offers.'], ['apps', 'Made by Slugs', 'Apps and tools built by UCSC students.']];
function renderMore() { $('exBody').innerHTML = `<div class="moregrid">${MORETABS.map(([k, t, d]) => `<a class="morecard" href="#${['map', 'parking', 'all'].includes(k) ? k : 'explore/' + k}"><b>${esc(t)}</b><span>${esc(d)}</span></a>`).join('')}</div>`; }

/* ---------- Search across everything ---------- */
function drawAlso(q) {
  const el = $('also'); if (!el) return; if (!q) { el.innerHTML = ''; return; }
  const words = q.toLowerCase().replace(/[^a-z0-9@. ]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOP.has(w) && !/^(students?|ucsc|college|campus|free|help)$/.test(w));
  const sc = s => { s = s.toLowerCase(); return words.reduce((a, w) => a + (s.includes(w) ? 1 : 0), 0); };
  const top = (arr, f, n) => arr.map(x => [sc(f(x)), x]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]);
  const pk = words.length ? top(PK, p => p.name + ' ' + p.what + ' ' + p.cat + ' ' + (p.kw || ''), 3) : [];
  const nd = needsFrom(q); const tp = words.length ? top(D.templates || [], t => t.t + ' ' + t.cat, 2) : [];
  const rl = words.length ? top(allRules(), r => r.t, 2) : [];
  const rows = [];
  const cs = words.length || CODE_RE.test(q) ? searchCourses(q).slice(0, 3) : []; cs.forEach(c => rows.push(courseRow(c).replace('class="crow"', 'class="wrow crow"')));
  (D.into || []).filter(it => words.some(w => (it.name + ' ' + (it.org_keywords || []).join(' ')).toLowerCase().includes(w))).slice(0, 2).forEach(it => rows.push(`<button type="button" class="wrow" data-into="${esc(it.id)}"><span class="wk k-hidden-opportunity">Get into</span><span class="hmain"><b>${esc(it.name)}</b><small>A roadmap from zero</small></span>${ic('chevron')}</button>`));
  pk.forEach(p => rows.push(`<button type="button" class="wrow" data-perk="${esc(p.id)}"><span class="wk k-free-and-yours">Perk</span><span class="hmain"><b>${esc(p.name)}</b><small>${esc(p.student)}</small></span>${ic('chevron')}</button>`));
  if (nd.length && /pay|afford|money|cost|cover|fund|need|broke|expensive/i.test(q)) rows.push(`<button type="button" class="wrow" data-payq="${esc(q)}"><span class="wk k-apply-soon">Money</span><span class="hmain"><b>Can UCSC pay for ${esc(needLabel[nd[0]].toLowerCase())}?</b><small>Grants, aid and loaners that fit</small></span>${ic('chevron')}</button>`);
  tp.forEach(t => rows.push(`<button type="button" class="wrow" data-to="say/${esc(t.id)}"><span class="wk k-big-sibling-advice">Message</span><span class="hmain"><b>${esc(t.t)}</b><small>Copy-ready template</small></span>${ic('chevron')}</button>`));
  rl.forEach(r => rows.push(`<button type="button" class="wrow" data-to="rules"><span class="wk k-try-this-week">${r.kind === 'official' ? 'Rule' : 'Advice'}</span><span class="hmain"><b>${esc(r.t.length > 90 ? r.t.slice(0, 88) + '…' : r.t)}</b></span>${ic('chevron')}</button>`));
  el.innerHTML = rows.length ? `<div class="panel wlist also"><p class="alsoh">Also on Slug Secrets</p>${rows.join('')}</div>` : '';
  el.querySelectorAll('[data-payq]').forEach(x => x.onclick = () => openPay(x.dataset.payq));
}

/* ---------- Privacy-respecting analytics (off unless configured) ---------- */
let anaReady = false;
function analyticsInit() {
  const a = CFG.analytics || {}; if (!STATS.on() || anaReady) return; anaReady = true;
  try {
    const s = document.createElement('script'); s.async = true;
    if (a.provider === 'goatcounter' && a.code) { s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = `https://${a.code}.goatcounter.com/count`; s.dataset.goatcounterSettings = '{"no_onload":true}'; }
    else if (a.provider === 'plausible' && a.domain) { s.src = 'https://plausible.io/js/script.manual.js'; s.dataset.domain = a.domain; window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); }; }
    else return;
    document.head.appendChild(s);
  } catch (e) {}
}
const FB = window.SSBeta.connected(CFG.feedback);
const STATS = window.SSBeta.make({ cfg: CFG.analytics, store, nav: navigator, features: FT.list, resources: byId, send: (path, title) => { // referrer is blanked so the place someone came from isn't recorded
  const a = CFG.analytics; try { if (a.provider === 'goatcounter') window.goatcounter?.count?.({ path, title, event: true, referrer: '' }); else if (a.provider === 'plausible') window.plausible?.(path); } catch (e) {} } });
document.addEventListener('click', e => { const l = e.target.closest?.('a[target="_blank"]'); if (!l) return; const c = l.closest('[data-id]'), r = /^#r\/([\w-]+)$/.exec(location.hash); if (c) STATS.out(c.dataset.id); else if (r && !/issues\/new|forms/.test(l.href)) STATS.out(r[1]); });


/* ======================= v7: Class Connect, I want to get into…, My UCSC ======================= */
let myClasses = store.get('classes', {});   // "CSE 20" -> {term, added}
let hiddenLinks = store.get('hiddenLinks', {}); // listing url -> 1 (hidden on this device only)
let intoProg = store.get('into', {});       // interestId -> {k: 1}
let goals = store.get('goals', []);         // [{t, done, into?}]
const persist7 = () => { store.set('classes', myClasses); store.set('hiddenLinks', hiddenLinks); store.set('into', intoProg); store.set('goals', goals); };
const COURSES = D.courses || [], SUBJ = Object.fromEntries((D.subjects || []).map(s => [s.code, s]));
const normCode = s => (s || '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim().replace(/^([A-Z]+)\s*(\d)/, '$1 $2');
const courseBy = Object.fromEntries(COURSES.map(c => [normCode(c.code), c]));
const codeSlug = c => normCode(c).replace(/ /g, '-');
const CODE_RE = /^\s*(?!(?:lot|cu|ss|hum)\s*-?\s*\d)([A-Za-z]{2,5})\s*-?\s*(\d{1,3}[A-Za-z]{0,2})\s*$/;
let offerings = null; // live schedule from data/classes.json (optional, made by a GitHub Action)
function loadOfferings() {
  if (offerings !== null || !CFG.siteUrl) return Promise.resolve(offerings);
  offerings = undefined;
  if (typeof fetch !== 'function') return Promise.resolve(offerings = null);
  return fetch('data/classes.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(j => (offerings = j && Array.isArray(j.sections) ? j : null)).catch(() => (offerings = null));
}
const sectionsFor = code => (offerings?.sections || []).filter(s => normCode(s.code) === normCode(code));
const todayISO = () => L.ymd(today());
function linksFor(code) {
  const all = (D.classLinks || []).filter(l => normCode(l.course) === normCode(code) && !hiddenLinks[l.url]);
  const t = todayISO();
  return { live: all.filter(l => !l.ends || l.ends >= t), old: all.filter(l => l.ends && l.ends < t) };
}
const KIND = { discord: 'Discord', groupme: 'GroupMe', whatsapp: 'WhatsApp', study: 'Study group', canvas: 'Canvas/Ed', other: 'Group chat' };

/* ---------- Class Connect ---------- */
let ccQ = '', ccTerm = 'all', classOpen = null;
function searchCourses(q) {
  const s = q.trim().toLowerCase(); if (!s) return [];
  const code = normCode(q); const words = s.split(/\s+/).filter(w => w.length > 1);
  const scored = COURSES.map(c => {
    const hay = (c.code + ' ' + c.title + ' ' + (SUBJ[c.dept]?.name || '') + ' ' + c.dept).toLowerCase();
    let sc = 0; if (normCode(c.code) === code) sc += 100; if (normCode(c.code).startsWith(code) && code.length > 1) sc += 20;
    words.forEach(w => { if (hay.includes(w)) sc += 3; });
    if (offerings) sectionsFor(c.code).forEach(x => { if (words.some(w => (x.instructor || '').toLowerCase().includes(w))) sc += 6; });
    return [sc, c];
  }).filter(x => x[0] > 0 && (!offerings || ccTerm === 'all' || sectionsFor(x[1].code).length)).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  return scored.slice(0, 40);
}
function courseRow(c) {
  const saved = !!myClasses[normCode(c.code)]; const lv = linksFor(c.code).live.length;
  return `<button type="button" class="crow" data-class="${esc(codeSlug(c.code))}"><span class="ccode">${esc(c.code)}</span><span class="hmain"><b>${esc(c.title)}</b><small>${esc(SUBJ[c.dept]?.name || c.dept)}${c.ge?.length ? ' · GE ' + esc(c.ge.join(', ')) : ''}${lv ? ` · ${lv} approved group${lv === 1 ? '' : 's'}` : ''}</small></span>${saved ? `<span class="tag t-claimed">${ic('check')} Mine</span>` : ''}${ic('chevron')}</button>`;
}
function renderClassConnect() {
  const b = $('exBody');
  if (classOpen) return renderClassPage(classOpen);
  const mine = Object.keys(myClasses);
  const res = ccQ ? searchCourses(ccQ) : [];
  const m = ccQ.match(CODE_RE); const exact = m && normCode(ccQ);
  b.innerHTML = `
  <form class="paybox" id="ccForm" role="search" autocomplete="off"><label class="sr" for="ccq">Search classes</label><input id="ccq" class="field" type="search" placeholder="CSE 20, krsg2, calculus…" value="${esc(ccQ)}"><button class="btn gold" type="submit">Search</button></form>
  ${offerings ? `<div class="row"><label for="ccTerm" class="lbl">Quarter</label><select id="ccTerm" class="field"><option value="all">Any quarter</option><option value="${esc(offerings.term)}"${ccTerm !== 'all' ? ' selected' : ''}>${esc(offerings.term)}</option></select></div>` : `<p class="mut small">Try a code, a class name or a department. For professors and times, use MyUCSC Class Search.</p>`}
  ${ccQ ? `<div class="panel wlist clist">${res.map(courseRow).join('') || ''}${exact && !courseBy[exact] ? `<button type="button" class="crow" data-class="${esc(codeSlug(exact))}"><span class="ccode">${esc(exact)}</span><span class="hmain"><b>Open a page for ${esc(exact)}</b><small>Official links, tutoring, textbooks and approved groups</small></span>${ic('chevron')}</button>` : ''}${!res.length && !exact ? '<p class="mut">No match in our course list yet. Try a course code like “CSE 20”, which always opens a page.</p>' : ''}</div>` : ''}
  ${!ccQ && mine.length ? `<div class="sec"><div class="sechead"><h2>My classes</h2><a href="#me">My UCSC</a></div><div class="panel wlist clist">${mine.map(k => courseRow(courseBy[k] || { code: k, title: 'Class page', dept: k.split(' ')[0], ge: [] })).join('')}</div></div>` : ''}
  ${!ccQ && (D.directories || []).length ? `<div class="sec"><h2>Where students already connect</h2><div class="panel wlist">${D.directories.filter(x => !/davis|support\.discord|github\.com/i.test(x.url + x.name)).map(x => `<a class="wrow" href="${esc(x.url)}" target="_blank" rel="noopener"><span class="hmain"><b>${esc((SS1.DIR.find(d => x.name.startsWith(d[0])) || [0, x.name])[1] || x.name)}</b><small>${x.kind === 'official' ? '' : 'Student-run. '}${esc((SS1.DIR.find(d => x.name.startsWith(d[0])) || [0, 0, x.what])[2] || x.what)}</small></span>${ic('ext')}</a>`).join('')}</div></div>` : ''}
  ${!ccQ ? `<div class="sec"><h2>Browse by department</h2><div class="chips wrapchips">${[...new Set(COURSES.map(c => c.dept))].sort().map(d => `<button type="button" class="chip" data-dept="${esc(d)}" title="${esc(SUBJ[d]?.name || d)}">${esc(d)}</button>`).join('')}</div></div>
  <div class="sec"><h2>Classes most students never hear about</h2><div class="grid">${D.classes.map(c => `<article class="card"><div class="tags"><span class="tag t-rule">${esc(c.code)}</span><span class="tag">${esc(c.cr)}</span></div><h3 style="padding-right:0">${esc(c.t)}</h3><p>${esc(c.d)}</p><dl class="kv"><dt>When</dt><dd>${esc(c.when)}</dd><dt>Who</dt><dd>${esc(c.who)}</dd></dl><a class="go" href="${esc(c.u)}" target="_blank" rel="noopener">${esc(SS1.go(c.u))} ${ic('ext')}</a></article>`).join('')}</div></div>` : ''}`;
  $('ccForm').onsubmit = e => { e.preventDefault(); ccQ = $('ccq').value.trim(); const mm = ccQ.match(CODE_RE); if (mm && courseBy[normCode(ccQ)] && searchCourses(ccQ).length === 1) return go('class/' + codeSlug(ccQ)); renderClassConnect(); };
  $('ccTerm') && ($('ccTerm').onchange = () => { ccTerm = $('ccTerm').value; renderClassConnect(); });
  b.querySelectorAll('[data-dept]').forEach(x => x.onclick = () => { ccQ = x.dataset.dept; renderClassConnect(); });
}
document.addEventListener('click', e => { const c = e.target.closest('[data-class]'); if (c) { if (!$('onboard').hidden) closeOnboard(); go('class/' + c.dataset.class); } });
function renderClassPage(slugCode) {
  const b = $('exBody'); const code = normCode(slugCode.replace(/-/g, ' ')); const c = courseBy[code];
  const subj = SUBJ[code.split(' ')[0]]; const mine = myClasses[code]; const { live, old } = linksFor(code);
  const off = live.filter(l => l.official), stu = live.filter(l => !l.official);
  const adv = (D.classAdvice || []).filter(a => normCode(a.course) === code);
  const dept = code.split(' ')[0];
  const SUPBY = { base: ['lss-group-tutoring', 'navigate-study-buddies', 'library-course-reserves', 'uc-library-search', 'library-affordable-oer', 'bookstore-course-materials', 'eop-tap'],
    writing: ['writing-center', 'lss-study-hall'], math: ['math-support', 'lss-study-hall'], baskin: ['baskin-student-resources', 'mesa-tutoring'], sci: ['pbsci-tutoring'], chem: ['chem-learning-center', 'pbsci-tutoring'] };
  const extra = /^(WRIT|LIT|COWL|STEV|CRWN|MERR|PRTR|KRSG|OAKS|CRSN|CLNI|JRLC|HIS|POLI|SOCY|ANTH|FMST|LALS|PHIL)$/.test(dept) ? SUPBY.writing : /^(MATH|AM|STAT)$/.test(dept) ? SUPBY.math : /^(CSE|ECE|BME|CMPM|TIM)$/.test(dept) ? SUPBY.baskin : /^(CHEM|PHYS)$/.test(dept) ? SUPBY.chem : /^(BIOL|BIOE|MCDB|EART|ASTR|OCEA|METX)$/.test(dept) ? SUPBY.sci : ['writing-center'];
  const supAll = D.academicSupport || []; const sup = [...extra, ...SUPBY.base].map(id => supAll.find(x => x.id === id)).filter(Boolean);
  const supRow = s => { const u = s.url; return `<a class="wrow" href="${esc(u)}" target="_blank" rel="noopener"><span class="hmain"><b>${esc((SS1.HELP[s.id] || [s.name])[0])}</b><small>${esc((SS1.HELP[s.id] || [0, s.what || s.how])[1])}</small></span>${ic('ext')}</a>`; };
  const linkCard = l => `<li class="clink${l.official ? ' off' : ''}"><div><span class="tag ${l.official ? 't-fees' : 't-free'}">${l.official ? 'Official' : 'Student-run'}</span> <span class="tag">${esc(KIND[l.kind] || 'Group')}</span> <span class="mut small">${esc(l.term || '')}</span><h4>${esc(l.name || (KIND[l.kind] || 'Group') + ' for ' + code)}</h4>${l.note ? `<p class="mut small">${esc(l.note)}</p>` : ''}</div>
    <div class="row"><a class="btn small gold" href="${esc(l.url)}" target="_blank" rel="noopener nofollow">Join ${ic('ext')}</a><button type="button" class="pill" data-report="${esc(l.url)}">Report</button><button type="button" class="pill" data-hide="${esc(l.url)}">Hide</button></div></li>`;
  b.innerHTML = `<button type="button" class="linkbtn" id="ccBack">← All classes</button>
  <div class="classhead"><div><span class="ccode big">${esc(code)}</span><h2>${esc(c ? c.title : 'Class page')}</h2><p class="mut">${esc(subj?.name || '')}${c?.credits ? ' · ' + c.credits + ' credits' : ''}${c?.ge?.length ? ' · GE ' + esc(c.ge.join(', ')) : ''}</p></div>
    <div class="row"><button type="button" class="btn small ${mine ? '' : 'gold'}" id="ccSave" aria-pressed="${!!mine}">${ic(mine ? 'check' : 'star')} ${mine ? 'In My Classes' : 'Save to My Classes'}</button><button type="button" class="btn ghost small" id="ccShare">${ic('share')} Share</button></div></div>
  ${mine ? `<div class="row small"><label for="ccMyTerm" class="lbl">I’m taking it</label><select id="ccMyTerm" class="field">${['', ...(D.quarters || []).filter(q => addDays(Dt(q.start), 84) >= today()).slice(0, 3).map(q => q.n)].map(t => `<option value="${esc(t)}"${(mine.term || '') === t ? ' selected' : ''}>${t ? esc(t) : 'Not set'}</option>`).join('')}</select><span class="mut">Only saved on this device.</span></div>` : ''}

  <section class="csec"><h3>Official course info</h3>${c?.desc ? `<p>${esc(c.desc)}</p>` : c ? '<p class="mut">The full description is one tap away. Not every class runs every year, so check who’s teaching it.</p>' : SUBJ[dept] ? `<p class="mut">I don’t have this one’s details yet, so I can’t say if it’s real or running. ${esc(SUBJ[dept].name)}’s official class list will.</p>` : '<p class="mut">I don’t know that department code. Check the spelling, or search the catalog.</p>'}
    <div class="row">${c?.url ? `<a class="btn small" href="${esc(c.url)}" target="_blank" rel="noopener">Catalog description ${ic('ext')}</a>` : `<a class="btn small" href="${esc(SUBJ[dept]?.url || 'https://catalog.ucsc.edu/en/current/general-catalog/courses')}" target="_blank" rel="noopener">${SUBJ[dept] ? 'Official class list' : 'Search the catalog'} ${ic('ext')}</a>`}<a class="btn ghost small" href="https://pisa.ucsc.edu/class_search/" target="_blank" rel="noopener">Who’s teaching it and when ${ic('ext')}</a></div>
    ${offerings && sectionsFor(code).length ? `<p class="small"><b>${esc(offerings.term)}:</b> ${sectionsFor(code).map(s => esc(s.instructor || 'Staff')).filter((v, i, a) => a.indexOf(v) === i).join(', ')} <span class="mut">(from the official class search, updated ${esc(offerings.updated || '')})</span></p>` : ''}</section>

  <section class="csec"><h3>Class communities</h3>
    ${off.length ? `<p class="lbl">Official</p><ul class="clinks">${off.map(linkCard).join('')}</ul>` : ''}
    ${stu.length ? `<p class="lbl">Student-run</p><p class="mut small">Run by students, not UCSC, and approved by a Slug Secrets moderator.</p><ul class="clinks">${stu.map(linkCard).join('')}</ul>` : ''}
    ${!live.length ? `<div class="empty2 slim">${slug('slug es-slug')}<p><b>No approved group for ${esc(code)} yet.</b><br>Check Canvas or ask your instructor or TA if there’s an official discussion space. If you run a class server, you can submit it below.</p></div>` : ''}
    <p class="note">Collaboration rules come from your instructor’s syllabus. Don’t post or ask for graded answers, exams or solutions. Under UCSC’s Code of Student Conduct, sharing them can count as misconduct even if you don’t use them yourself. <a href="https://undergraduate.ucsc.edu/our-units/academic-integrity-office/academic-misconduct/" target="_blank" rel="noopener">Academic integrity at UCSC</a></p>
    <div class="row"><button type="button" class="btn small" id="ccSubmit">Submit a Discord or group chat</button></div>
    ${old.length ? `<details class="arch"><summary>Past quarters (${old.length}, archived)</summary><ul class="plain">${old.map(l => `<li>${esc(l.name || KIND[l.kind])} · ${esc(l.term || '')} <span class="mut">(link removed after the quarter ended)</span></li>`).join('')}</ul></details>` : ''}</section>

  <section class="csec"><h3>Free help for this class</h3><div class="panel wlist">${sup.length ? sup.map(supRow).join('') : ''}
    ${!sup.length ? `${byId.lss ? `<button type="button" class="wrow" data-show="lss"><span class="hmain"><b>${esc(byId.lss.t)}</b><small>See if ${esc(code)} has tutoring or study groups this quarter</small></span>${ic('chevron')}</button>` : ''}${byId.writing ? `<button type="button" class="wrow" data-show="writing"><span class="hmain"><b>${esc(byId.writing.t)}</b><small>For any paper in any class</small></span>${ic('chevron')}</button>` : ''}` : ''}
    ${byId.reserves ? `<button type="button" class="wrow" data-show="reserves"><span class="hmain"><b>Textbook: check the library first</b><small>${esc(byId.reserves.t)}</small></span>${ic('chevron')}</button>` : ''}
    <button type="button" class="wrow" data-buyq="textbook"><span class="hmain"><b>Before you buy anything for this class</b><small>Free or included alternatives</small></span>${ic('chevron')}</button></div></section>

  <section class="csec"><h3>Advice from students who took it</h3>
    ${adv.length ? adv.map(a => `<blockquote class="adv"><p>${esc(a.t)}</p><footer>${esc(a.by || 'Anonymous')}${a.term ? ', took it ' + esc(a.term) : ''}</footer></blockquote>`).join('') : `<p class="mut">No advice for ${esc(code)} yet. Every tip here comes from a real student and is reviewed first.</p>`}
    ${CFG.passItForwardUrl || (CFG.repoUrl && CFG.communitySubmissions) ? `<a class="btn ghost small" href="${esc(CFG.passItForwardUrl || issueUrl('pass-it-forward.yml', 'Class advice: ' + code))}" target="_blank" rel="noopener">Leave a tip for the next Slug</a>` : '<p class="mut small">Tips aren’t open yet during the beta.</p>'}</section>
  ${((D.planb || (D.planb = {}))._class = { c: 'advising', ask: 'I’m struggling in ' + code + '. What are my options this quarter?', alt: ['lss', 'writing', 'wnp'] }, planBox({ id: '_class', c: 'Study', u: 'https://advising.ucsc.edu/' }).replace('<b>Plan B</b>', '<b>Stuck in this class?</b>'))}`;
  $('ccBack').onclick = () => { classOpen = null; go('explore/classes'); };
  $('ccSave').onclick = () => { if (myClasses[code]) delete myClasses[code]; else myClasses[code] = { term: '', added: todayISO() }; persist7(); toast(myClasses[code] ? 'Added to My Classes' : 'Removed from My Classes'); renderClassPage(slugCode); };
  $('ccMyTerm') && ($('ccMyTerm').onchange = () => { myClasses[code].term = $('ccMyTerm').value; persist7(); toast('Saved on this device'); });
  $('ccShare').onclick = () => shareThing(code + (c ? ': ' + c.title : ''), 'class/' + codeSlug(code), `${code} on Slug Secrets: tutoring, textbooks and approved class groups.`, c?.url || '');
  $('ccSubmit').onclick = () => openSubmitLink(code);
  b.querySelectorAll('[data-hide]').forEach(x => x.onclick = () => { hiddenLinks[x.dataset.hide] = 1; persist7(); toast('Hidden on this device'); renderClassPage(slugCode); });
  b.querySelectorAll('[data-report]').forEach(x => x.onclick = () => openReport(code, x.dataset.report));
  b.querySelectorAll('[data-buyq]').forEach(x => x.onclick = () => openBuy(x.dataset.buyq));
  wireLinks(b);
}
function openSubmitLink(code) {
  const dest = CFG.classLinkFormUrl ? 'private' : CFG.repoUrl && CFG.communitySubmissions ? 'github' : null;
  const body = openSheet(`<p>Help classmates find each other. Every submission is checked by a moderator before it appears, and it’s removed automatically when the quarter ends.</p>
  <form id="slForm" class="consent"><fieldset><legend class="lbl">Before you submit ${esc(code)}</legend>
    <label class="chk"><input type="checkbox" required> I run this server or chat, or its moderators said it can be listed.</label>
    <label class="chk"><input type="checkbox" required> It’s meant for classmates, and anyone in the class is welcome.</label>
    <label class="chk"><input type="checkbox" required> It has rules against sharing graded work, and someone moderates it.</label>
    <label class="chk"><input type="checkbox" required> I won’t include anyone’s personal info (names, numbers, schedules) in the submission.</label>
    <label class="chk"><input type="checkbox" required> The space follows UCSC’s <a href="https://www.ucsc.edu/principles/" target="_blank" rel="noopener">Principles of Community</a> and the instructor’s collaboration rules.</label></fieldset>
    ${dest === 'github' ? '<p class="note">Heads up: this form is on GitHub, so what you type is public right away, before review. Only submit an invite that’s already meant to be shared with the whole class.</p>' : ''}
    ${dest ? `<button class="btn gold" type="submit">Continue to the form</button>` : '<p class="mut">Submissions aren’t open yet during the beta.</p>'}</form>`, 'Submit a class community');
  $('slForm').onsubmit = e => { e.preventDefault(); window.open(dest === 'private' ? CFG.classLinkFormUrl : issueUrl('class-community.yml', 'Class community: ' + code, code), '_blank', 'noopener'); closeOnboard(); };
  return body;
}
function openReport(code, url) {
  const dest = CFG.reportFormUrl || (CFG.repoUrl ? issueUrl('report-link.yml', 'Report: ' + code, code) : '');
  openSheet(`<p>Thanks for looking out. Reported listings are reviewed and removed if they’re expired, unsafe, spam, or not really a class space.</p>
  <div class="row">${dest ? `<a class="btn gold" href="${esc(dest)}" target="_blank" rel="noopener">Report this listing</a>` : '<p class="mut">Reporting isn’t open yet. For now, you can hide it on your device.</p>'}<button type="button" class="btn ghost" id="rpHide">Hide it for me</button></div>
  <p class="mut small">If someone is in danger, call 911. For harassment or threats, contact UCSC Police at (831) 459-2231 or the Dean of Students at (831) 459-4446.</p>`, 'Report a listing');
  $('rpHide').onclick = () => { hiddenLinks[url] = 1; persist7(); closeOnboard(); toast('Hidden on this device'); renderClassPage(codeSlug(code)); };
}

/* ---------- I want to get into… ---------- */
let intoOpen = null;
function intoClubs(it) { if (it.clubs) return it.clubs.map(n => D.clubs.find(c => c.n === n)).filter(Boolean); const kws = (it.org_keywords || []).map(k => k.toLowerCase()); return D.clubs.filter(c => kws.some(k => (c.n + ' ' + c.d).toLowerCase().includes(k))).slice(0, 8); }
function renderInto() {
  const b = $('exBody'); const I = D.into || [];
  if (intoOpen && I.find(x => x.id === intoOpen)) return renderIntoPage(I.find(x => x.id === intoOpen));
  b.innerHTML = `${buddy('Pick something you’re curious about. You don’t need experience, gear or money.')}
  <div class="intogrid">${I.map(it => { const p = intoProg[it.id] ? Object.keys(intoProg[it.id]).length : 0; return `<button type="button" class="into" data-into="${esc(it.id)}"><b>${esc(it.name)}</b><span>${esc(it.tag || '')}</span>${p ? `<small>${ic('check')} ${p} step${p === 1 ? '' : 's'} done</small>` : ''}</button>`; }).join('')}</div>`;
}
document.addEventListener('click', e => { const t = e.target.closest('[data-into]'); if (t) go('into/' + t.dataset.into); });
function renderIntoPage(it) {
  const b = $('exBody'); const pr = intoProg[it.id] || {}; const clubs = intoClubs(it), gr = (D.grow || {})[it.id];
  const isGoal = goals.some(g => g.into === it.id);
  const resRows = (it.res || []).filter(id => byId[id]).map(id => `<button type="button" class="wrow" data-show="${esc(id)}"><span class="hmain"><b>${esc(byId[id].t)}</b><small>${esc(TYPES[byId[id].$]?.[0] || byId[id].c)}</small></span>${ic('chevron')}</button>`);
  const perkRows = (it.perks || []).filter(id => pkBy[id]).map(id => `<button type="button" class="wrow" data-perk="${esc(id)}"><span class="hmain"><b>${esc(pkBy[id].name)}</b><small>${esc(pkBy[id].student)}</small></span>${ic('chevron')}</button>`);
  const gearRows = (it.gear || []).map(g => `<a class="wrow" href="${esc(g.url)}" target="_blank" rel="noopener"><span class="hmain"><b>${esc(g.name)}</b><small>${esc(g.what)}${g.cost ? ' · ' + esc(g.cost) : ''}</small></span>${ic('ext')}</a>`);
  const fundRows = (it.funding || []).map(f => `<a class="wrow" href="${esc(f.url)}" target="_blank" rel="noopener"><span class="hmain"><b>${esc(f.name)}</b>${f.amount ? `<small>${esc(f.amount)}</small>` : ''}</span>${ic('ext')}</a>`).concat((it.fundRes || []).filter(id => byId[id]).map(id => `<button type="button" class="wrow" data-show="${esc(id)}"><span class="hmain"><b>${esc(byId[id].t)}</b>${byId[id].m ? `<small>${esc(byId[id].m.amt)}</small>` : ''}</span>${ic('chevron')}</button>`));
  b.innerHTML = `<button type="button" class="linkbtn" id="inBack">← Everything you can get into</button>
  <div class="intohead"><div><p class="kick">I want to get into…</p><h2>${esc(it.name)}</h2><p>${esc(it.hi || 'You can start with zero experience and zero dollars. Here’s how.')}</p></div>
    <div class="row"><button type="button" class="btn small ${isGoal ? '' : 'gold'}" id="inGoal">${ic(isGoal ? 'check' : 'star')} ${isGoal ? 'One of my goals' : 'Make it a goal'}</button><button type="button" class="btn ghost small" id="inShare">${ic('share')} Share</button></div></div>
  <section class="csec"><h3>Start with zero experience</h3><ol class="plain num">${(it.start || []).map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>
  ${gearRows.length + resRows.length + perkRows.length ? `<section class="csec"><h3>Free equipment and software</h3><div class="panel wlist">${resRows.join('')}${gearRows.join('')}${perkRows.join('')}</div></section>` : ''}
  ${(it.courses || []).length ? `<section class="csec"><h3>Classes that help</h3><div class="panel wlist clist">${it.courses.map(c => courseBy[normCode(c.code)] ? `<button type="button" class="crow" data-class="${esc(codeSlug(c.code))}"><span class="ccode">${esc(c.code)}</span><span class="hmain"><b>${esc(c.title)}</b><small>${esc(c.why)}${c.access ? ' · ' + esc(c.access) : ''}</small></span>${ic('chevron')}</button>` : `<a class="crow" href="${esc(c.url)}" target="_blank" rel="noopener"><span class="ccode">${esc(c.code)}</span><span class="hmain"><b>${esc(c.title)}</b><small>${esc(c.why)}${c.access ? ' · ' + esc(c.access) : ''}</small></span>${ic('ext')}</a>`).join('')}</div><p class="mut small">Not every class is offered every quarter. Check the class search before planning around one.</p></section>` : ''}
  ${gr ? `<section class="csec"><h3>Who to make it with</h3><p>${esc(gr.w)}</p></section>` : ''}
  ${clubs.length ? `<section class="csec"><h3>Student organizations</h3><div class="mini">${clubs.map(c => (c.i ? `<a href="https://instagram.com/${esc(c.i)}" target="_blank" rel="noopener"><span><b>${esc(c.n)}</b><br><small>${esc(c.d)} · @${esc(c.i)}</small></span>${ic('ext')}</a>` : `<button type="button" data-clubq="${esc(c.n)}"><span><b>${esc(c.n)}</b><br><small>${esc(c.d)}</small></span>${ic('chevron')}</button>`)).join('')}</div><p class="mut small">From the club directory. Message them. Asking how to join is normal.</p></section>` : ''}
  ${(it.offices || []).length ? `<section class="csec"><h3>Who to talk to</h3><ul class="plain">${it.offices.map(o => `<li><b>${esc(o.name)}</b>${o.contact ? ` · ${/@/.test(o.contact) ? `<a href="mailto:${esc(o.contact)}">${esc(o.contact)}</a>` : `<a href="tel:${esc(o.contact.replace(/[^\d+]/g, ''))}">${esc(o.contact)}</a>`}` : ''} · <a href="${esc(o.url)}" target="_blank" rel="noopener">website</a>${o.ask ? `<br><span class="ask">Ask: “${esc(o.ask)}”</span>` : ''}</li>`).join('')}</ul></section>` : ''}
  ${fundRows.length ? `<section class="csec"><h3>Money for it</h3><div class="panel wlist">${fundRows.join('')}</div></section>` : ''}
  ${it.project ? `<section class="csec"><h3>Your first project</h3><div class="panel firstproj"><p>${esc(it.project)}</p></div></section>` : ''}
  ${(it.plan || []).length ? `<section class="csec"><h3>Your 30-day plan</h3><p class="mut small">Check things off as you go. It’s saved on this device.</p>${it.plan.map((w, wi) => `<div class="pweek"><p class="lbl">Week ${wi + 1}</p>${w.map((s, si) => { const k = wi + '.' + si; return `<label class="bi${pr[k] ? ' done' : ''}"><input type="checkbox" data-ip="${k}"${pr[k] ? ' checked' : ''}><div><span>${esc(s)}</span></div></label>`; }).join('')}</div>`).join('')}</section>` : ''}
  ${gr ? `<section class="csec"><h3>If you want it to be more than a hobby</h3><dl class="kv pbroad"><dt>Show your work</dt><dd>${esc(gr.f)}</dd><dt>First money</dt><dd>${esc(gr.m)}</dd><dt>Where it can go</dt><dd>${esc(gr.j)}</dd><dt>Do next</dt><dd>${esc(gr.n)}</dd></dl><p class="mut small">It’s fine if it stays a hobby. Nothing here is a promise of income.</p></section>` : ''}
  ${(ln => ln ? `<section class="csec"><h3>Pick a lane</h3><p class="mut">There’s more than one way in. Each one starts with something small.</p><dl class="kv pbroad lanes">${ln.l.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}.</dd>`).join('')}</dl></section>${(x => x ? `<section class="csec"><h3>Jobs that mix this with something else</h3><div id="mixJobs"><button type="button" class="btn small ghost" id="mixB">Show me combinations</button></div></section>` : '')(true)}<section class="csec"><h3>Mix it with your major</h3><label class="sr" for="mixF">What you study</label><select id="mixF" class="field"><option value="">What do you study?</option>${Object.entries(window.SSCareer.MIX).map(([k, v]) => `<option value="${k}">${esc(v[0])}</option>`).join('')}</select><p id="mixO" role="status"></p></section>` : '')(window.SSCareer.LANES[it.id])}
  ${it.notes ? `<p class="mut small">${esc(it.notes)}</p>` : ''}<p class="mut small">Checked ${esc(fmtChecked(it.checked || '2026-12-26'))}. </p>`;
  $('inBack').onclick = () => { intoOpen = null; go('explore/into'); };
  if ($('mixB')) $('mixB').onclick = async () => { try { await loadGP(); } catch (e) { return toast('That didn’t load. Try again.'); } const l = window.SS_DP.MIX2.filter(x => x[1] === it.id), M = window.SSCareer.MIX, rest = l.length ? l : window.SS_DP.MIX2.filter(x => ({ djing: 'music', podcast: 'music', dance: 'music', stage: 'music', gamedev: 'gaming', ai: 'swe', robotics: 'swe', design: 'art', animation: 'art', photo: 'film', creator: 'film', prehealth: 'fitness', skate: 'sports', surf: 'sports', environment: 'swe', writing: 'gaming', journalism: 'film' })[it.id] === x[1]); $('mixJobs').innerHTML = rest.length ? `<ul class="plain mixl">${rest.map(x => `<li><b>${esc(x[2])}</b> (${esc(M[x[0]][0].toLowerCase())}). ${esc(x[3])}.<br><b>Learn:</b> ${esc(x[4])}. <b>Make:</b> ${esc(x[5][0].toLowerCase() + x[5].slice(1))}. <b>Search:</b> “${esc(x[6])}”</li>`).join('')}</ul>` : '<p>I don’t have a worked example for this one yet. Pick what you study below.</p>'; $('mixJobs').tabIndex = -1; $('mixJobs').focus(); };
  if ($('mixF')) $('mixF').onchange = e => { const x = window.SSCareer.mix(it.id, e.target.value); $('mixO').innerHTML = x ? `<b>${esc(x.s)}</b> First step: ${esc(x.d[0].toLowerCase() + x.d.slice(1))}. <a href="#major">See careers by major</a>` : ''; };
  $('inGoal').onclick = () => { if (isGoal) goals = goals.filter(g => g.into !== it.id); else goals.push({ t: 'Get into ' + it.name.toLowerCase(), into: it.id, done: false }); persist7(); toast(isGoal ? 'Removed from goals' : 'Added to My UCSC goals'); renderIntoPage(it); };
  $('inShare').onclick = () => openStory({ kicker: 'I want to get into…', title: it.name + ' at UCSC', items: (it.start || []).slice(0, 3).concat(it.project ? ['First project: ' + it.project.split('. ')[0]] : []) }, `How to get into ${it.name.toLowerCase()} at UCSC with zero experience, from Slug Secrets.`, 'into/' + it.id);
  b.querySelectorAll('[data-clubq]').forEach(x => x.onclick = () => { exState.cq = x.dataset.clubq; exState.ccat = 'All'; go('explore/clubs'); });
  b.querySelectorAll('[data-ip]').forEach(x => x.onchange = () => { const p = intoProg[it.id] = intoProg[it.id] || {}; if (x.checked) p[x.dataset.ip] = 1; else delete p[x.dataset.ip]; if (!Object.keys(p).length) delete intoProg[it.id]; persist7(); x.closest('.bi').classList.toggle('done', x.checked); if (x.checked) x.closest('.bi').classList.add('pop'); });
  wireLinks(b);
}

/* ---------- My UCSC ---------- */
/* Is this still worth acting on? From the dates we track, in plain words. Never says more than we know. */
function dateNote(r) {
  const n = L.laNow().date, l = D.deadlines.filter(e => e.id === r.id).map(e => e.d).sort(), nx = l.find(d => d >= n), w = (r.m && r.m.when) || '', ms = [...w.matchAll(/Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec/g)].map(x => 'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(x[0]) / 3);
  if (r.id === 'cuip') return window.SSBro.B.find(b => b[0] === 'cuip')[3]({ d: n }).startsWith('This year') ? 'This year’s applications are over. They usually open in January.' : nx ? 'Posts around ' + fmt(Dt(nx)) + '. Applications run Jan to Feb.' : 'Applications run Jan to Feb.';
  if (nx) return (nx === n ? 'Today' : 'Next date: ' + fmt(Dt(nx))); if (l.length) return `The ${fmt(Dt(l[l.length - 1]))} date has passed. Check the official page for the next one.`;
  if (ms.length && Math.max(...ms) < +n.slice(5, 7) - 1) return `Usually ${w}, so it’s probably over for this year. Check the page for next time.`; return ms.length ? 'Usually ' + w : w === 'See page' ? 'Dates change each year, so check the official page.' : '';
}
const YL1 = { frosh: 'f', soph: 's', junior: 'j', senior: 'n', transfer: 't', grad: 'g' };
function renderMe() {
  const el = $('v-me'), t = today(), now = L.laNow().date, pmo = putMeOn(), op = store.get('opps', { s: {}, own: [] }), inD = s => Math.round((Date.parse(s) - Date.parse(now)) / 864e5), when = d => d < 0 ? (d === -1 ? 'yesterday' : -d + ' days ago') : d === 0 ? 'today' : d === 1 ? 'tomorrow' : `in ${d} days`;
  const mine = Object.entries(myClasses), n = quarterNow(), wel = WEL.has(), five = DAILY.five(), cls = DAILY.next(), all = KIT.all(), oname = id => all.find(o => o.id === id);
  const savedR = R.filter(r => saved[r.id]), savedP = PK.filter(p => saved['p:' + p.id]), nSaved = savedR.length + savedP.length;
  const gy = YRMAP[profile?.year] || 'first', gItems = (D.grad || []).map((g, i) => ({ ...g, key: 'g' + i })).filter(g => g.yr === gy), gDone = gItems.filter(g => gradDone[g.key]).length, claimed = PK.filter(p => perkState[p.id]).length;
  // one list of everything with a date on it, whether they typed it, tracked it, saved it or it's on the calendar
  const dates = [], add = (d, t, s, u, o = {}) => { if (d && !dates.some(x => x.t === t)) dates.push({ d, t, s, u, n: inD(d), ...o }); };
  op.own.filter(o => o.f && inD(o.f) >= -3).forEach(o => add(o.f, 'Follow up: ' + o.n, 'You set this reminder', 'opps/mine', { me: 1, ask: 1 })); op.own.filter(o => o.d && (o.s === 'want' || o.s === 'prep') && inD(o.d) >= -7).forEach(o => add(o.d, o.n, 'You added this', 'opps/mine', { me: 1, ask: 1 }));
  Object.entries(op.s).filter(([, v]) => v === 'want' || v === 'prep').forEach(([id]) => { const o = oname(id), st = o && OP.status(id, now); if (st && st.due) add(st.due, o.t, 'You want to apply', 'opps/mine', { me: 1 }); });
  Object.entries(apps).filter(([id, v]) => ['interested', 'applying'].includes(v) && byId[id]).forEach(([id]) => { const st = OP.status('r-' + id, now); if (st.due) add(st.due, short(byId[id]) && byId[id].t, 'You’re tracking this', 'r/' + id, { me: 1 }); });
  store.get('rec', []).filter(x => x.due && ['want', 'asked', 'yes'].includes(x.st) && inD(x.due) >= 0).forEach(x => add(x.due, `Letter from ${x.n}`, x.x || 'You’re tracking this', 'letters/track', { me: 1 })); store.get('gapps', []).filter(x => x.d && !x.s && inD(x.d) >= 0).forEach(x => add(x.d, x.n, 'Grad school application', 'gradschool/track', { me: 1 }));
  D.deadlines.map(e => ({ ...e, date: Dt(e.d) })).filter(e => e.date >= t && (!e.id || !byId[e.id] || !(byId[e.id].m || ['competitive', 'paid'].includes(byId[e.id].$)) || saved[e.id] || apps[e.id] || WEL.deadlineFits(byId[e.id]))).slice(0, 6).forEach(e => add(e.d, e.t, saved[e.id] ? 'You saved this' : e.a ? 'About this day. Check the page' : '', e.u, { me: saved[e.id] ? 1 : 0 }));
  dates.sort((x, y) => x.d.localeCompare(y.d));
  // what needs them today: a class, then anything of theirs due soon, then a campus date in the next few days
  const need = []; if (cls) need.push(cls);
  dates.filter(x => x.me && x.n <= 14 || x.n >= 0 && x.n <= 3).slice(0, 3).forEach(x => need.push({ t: x.n < 0 ? `Did you send ${x.t}?` : x.me ? `${x.t} is due ${when(x.n)}` : `${x.t}, ${when(x.n)}`, s: x.n < 0 ? `It was due ${when(x.n)}. Mark it done or let it go.` : x.n > 6 ? 'Half an hour today makes the last night a lot easier.' : x.me ? 'Start with the part you can finish right now.' : 'On the UCSC calendar.', u: x.u, b: x.n < 0 ? 'Update it' : x.me ? 'Work on it' : 'See details' }));
  const rd = store.get('ready', {}), step = window.SS_K.ready.find(x => !rd[x[0]]), jn = KIT.nextStep();
  if (!need.length) need.push(step ? { t: 'Nothing’s due. Want a head start?', s: `${step[1]}. ${step[2]}`, u: step[3], b: step[4] } : { t: 'Nothing needs you today.', s: 'Go outside. The redwoods are free.', u: 'hidden', b: 'Pick a spot' });
  const h1 = need[0], link = u => /^https:/.test(u) ? `href="${esc(u)}" target="_blank" rel="noopener"` : `href="#${esc(u)}"`;
  const hash = (location.hash.match(/^#me\/(\w+)/) || [])[1];
  const dt = x => { const [y, m, d] = x.d.split('-').map(Number); return `<li><time datetime="${x.d}"><small>${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]}</small><b>${d}</b></time><a ${link(x.u)}><b>${esc(x.t)}</b><small>${esc([when(x.n)[0].toUpperCase() + when(x.n).slice(1), x.s].filter(Boolean).join('. '))}</small></a></li>`; };
  const soonOpen = KIT.soon(21).filter(e => !e.o.few && (!YL1[profile?.year] || e.o.y.includes(YL1[profile.year]))).sort((x, y) => OP.W[x.o.id].open.localeCompare(OP.W[y.o.id].open)).slice(0, 2), fut = dates.filter(x => x.n >= 0);
  // goals, in the three lanes people actually think in, then their own
  const into = goals.map((g, i) => ({ ...g, i })).filter(g => g.into), own = goals.map((g, i) => ({ ...g, i })).filter(g => !g.into), prog = id => { const it = (D.into || []).find(x => x.id === id), p = intoProg[id] || {}, f = it ? it.plan.flatMap((w, wi) => w.map((s, si) => [wi + '.' + si, s])) : []; return { nx: (f.find(([k]) => !p[k]) || [])[1], d: f.filter(([k]) => p[k]).length, n: f.length }; };
  const lane = (k, l, u, b, x = '') => `<div class="mlane"><h3>${k}</h3><p>${l}</p><p class="mlinks"><a href="#${esc(u)}">${esc(b)}</a>${x}</p></div>`;
  const drn = store.get('drnext', null), drc = store.get('dreams', []).length; const goalsB = lane('Career', step ? `Next: ${esc(step[1])}.` : 'All ten steps are done. Nice work.', 'ready', 'Career checklist', `<a href="#major${store.get('pmaj', '') ? '/' + store.get('pmaj', '') : ''}">My major’s playbook</a><a href="#gameplan">Career game plan</a>`) + planRows() +
    lane('Academics', jn ? `Next: ${esc(jn[0])}.` : 'You’re caught up for this year.', 'journey', 'My College Journey', '<a href="#explore/classes">Class help</a>') + (mine.length ? `<div class="wlist mclass">${mine.map(([k]) => { const c = courseBy[k]; return `<button type="button" class="crow" data-class="${esc(codeSlug(k))}"><span class="ccode">${esc(k)}</span><span class="hmain"><b>${esc(c ? c.title : 'Class page')}</b></span>${ic('chevron')}</button>`; }).join('')}</div>` : '') +
    (into.length ? into.map(g => { const p = prog(g.into); return `<div class="mlane"><h3>${esc(g.t)}</h3><p>${p.nx ? `Next: ${esc(p.nx)}. <span class="mut">${p.d} of ${p.n} done.</span>` : 'You finished the plan. What’s next is on the page.'}</p><p class="mlinks"><a href="#into/${esc(g.into)}">Keep going</a><button type="button" class="linkbtn" data-goaldel="${g.i}">Remove</button></p></div>`; }).join('') : lane('Interests', 'Something you’d do even if nobody paid you.', 'explore/into', 'Pick one')) +
    `<div class="mlane"><h3>My own</h3>${own.length ? `<ul class="goals">${own.map(g => `<li><label class="bi${g.done ? ' done' : ''}"><input type="checkbox" data-goal="${g.i}"${g.done ? ' checked' : ''}><div><span>${esc(g.t)}</span></div></label><button type="button" class="iconbtn sm" data-goaldel="${g.i}" aria-label="Remove goal ${esc(g.t)}">${ic('x')}</button></li>`).join('')}</ul>` : ''}<form id="goalForm" class="paybox small"><label class="sr" for="goalIn">New goal</label><input id="goalIn" class="field" maxlength="120" placeholder="Go to office hours every week"><button class="btn small" type="submit">Add</button></form><p class="mlinks"><a href="#goals">Need ideas?</a></p></div>`;
  const ST = window.SS_ST, appl = [...op.own.map(o => [o.n, ST[o.s], 'opps/mine']), ...Object.entries(op.s).map(([id, v]) => [(oname(id) || {}).t, ST[v], 'opps/mine']), ...Object.entries(apps).filter(([id, v]) => v && byId[id]).map(([id, v]) => [byId[id].t, (STATUS.find(s => s[0] === v) || [, v])[1], 'r/' + id])].filter(x => x[0] && x[1]);
  const [stamps, stampN] = DISC.total(), g2 = store.get('goals2', {}), bars = [['Career checklist', window.SS_K.ready.filter(x => rd[x[0]]).length, window.SS_K.ready.length, 'ready'], [(D.gradYears || []).find(y => y[0] === gy)?.[1] || 'This year', gDone, gItems.length, 'plan/grad'], ['Adventure Passport', stamps, stampN, 'passport'], ['Student perks', claimed, PK.length, 'money/perks'], ['Bucket list', D.bucket.filter(x => bucket[x.t]).length, D.bucket.length, 'plan/bucket'], ['Things worth doing once', window.SS_K.goals.filter(x => g2[x[0]]).length, window.SS_K.goals.length, 'goals']], on = bars.filter(x => x[1]), off = bars.filter(x => !x[1]);
  const wins = store.get('wins', []), progB = `${wins.length ? `<p><b>${wins.length} thing${wins.length === 1 ? '' : 's'} you got done.</b> Last one: ${esc(wins[wins.length - 1].t || '')}.</p>` : ''}${appl.length ? `<h3>Applications</h3><ul class="msaved">${appl.slice(0, 5).map(([a, b, u]) => `<li><a href="#${esc(u)}"><b>${esc(a)}</b><small>${esc(b)}</small></a></li>`).join('')}</ul>` : ''}${on.length ? `<h3>Checklists</h3>${on.map(([a, b, c, u]) => `<a class="mbar" href="#${u}"><span>${esc(a)}</span><small>${b} of ${c}</small><i style="--w:${Math.max(4, b / c * 100)}%"></i></a>`).join('')}` : ''}${off.length ? `<p class="mnote">${on.length || appl.length ? 'Not started' : 'Nothing started yet, and that’s fine. Pick one'}: ${off.map(x => `<a href="#${x[3]}">${esc(x[0])}</a>`).join(', ')}.</p>` : ''}`;
  const you = `<section class="mask" id="forMe"><h2>Make this page yours</h2><p>Tell me three things and I’ll pick better. No account.</p><button type="button" class="btn small" id="meWel">Get my picks</button></section>`;
  const hr = Math.floor(L.laNow().min / 60), hi = hr < 5 ? 'Still up?' : hr < 12 ? 'Good morning.' : hr < 17 ? 'Good afternoon.' : 'Good evening.';
  // four places, one at a time: Today, My goals, Saved, My calendar. Settings sit behind their own button. Older links (#me/coming, #me/progress) still land in the right one
  const TAB = { coming: 'calendar', calendar: 'calendar', goals: 'goals', progress: 'goals', saved: 'saved', settings: 'settings', look: 'settings' }, tab = TAB[hash] || 'today', F = fr(), spot = window.SS_D.places.filter(p => window.SSPhoto.has(p.id)), sp = spot[Math.floor(Date.parse(now) / 864e5) % spot.length];
  const last = store.get('last', null), lph = (F.AMB.find(a => drn && a[2] === drn.n) || [])[1] || 'great-view', left = drn && drc ? { t: drn.t.replace(/\.$/, ''), d: 'For: ' + drn.n, u: 'dream', f: lph } : last && last.u ? { t: last.t, d: 'Pick up where you left off.', u: last.u, f: 'mchenry-1' } : step ? { t: step[1], d: step[2], u: 'ready', f: 'mchenry-1', k: 'A good place to start' } : null;
  const dimg = id => { const d = window.SS_DR && window.SS_DR.by(id); return (F.AMB.find(a => a[0] === id) || [])[1] || (d && d.ph); }, chance = (soonOpen[0] && { t: soonOpen[0].o.t, d: `Opens ${OP.nice(OP.W[soonOpen[0].o.id].open)}. ${soonOpen[0].o.who || ''}`, u: 'opps/' + soonOpen[0].o.k }) || (() => { const p = WEL.picks(1, weekIndex())[0]; return p && !/^https/.test(p.u) ? { t: p.t, d: p.why, u: p.u } : null; })();
  const head3 = (t, f, cap, x) => `<article class="ps"><p class="ps-k">${t}</p><a href="#${esc(x.u)}"><span class="ps-i">${F.img(f, '(min-width:900px) 340px, 46vw')}</span>${cap ? `<small class="ps-c">${esc(cap)}</small>` : ''}<h3 class="ps-t">${esc(x.t)}</h3></a><p>${esc(x.d)}</p></article>`;
  const first = fut.slice(0, 3);
  const todayT = `<section class="mnow" id="meToday"><div><p class="mnk">${need.length > 1 || cls ? 'First' : 'Today'}</p><h2>${esc(h1.t)}</h2><p>${esc(h1.s)}</p><a class="btn gold" ${link(h1.u)}>${esc(h1.b)}</a></div>${slug('slug mt-slug')}</section>
    ${need.length > 1 ? `<ul class="malso">${need.slice(1, 3).map(x => `<li><a ${link(x.u)}>${esc(x.t)}</a></li>`).join('')}</ul>` : ''}
    <div class="lay-3 me3">${left ? head3(left.k || 'Where you left off', left.f, left.f === 'mchenry-1' ? 'McHenry Library' : (window.SSPhoto.byF[left.f] || {}).alt || '', left) : ''}${chance ? head3('For you', 'bridge-4', 'The walkway by Kerr Hall', chance) : ''}${head3('Something good today', window.SSPhoto.list(sp.id)[0].f, '', { t: sp.n, d: sp.d.split('. ')[0].replace(/\.$/, '') + '.', u: 'hidden/' + sp.id })}</div>
    ${first.length ? `<section class="sec"><div class="sechead"><h2>Coming up</h2><a href="#me/calendar">My calendar</a></div><ol class="mdates">${first.map(dt).join('')}</ol></section>` : ''}
    <section class="sec malong"><div class="sechead"><h2>Small and useful</h2><a href="#day">Open My Day</a></div><dl>${five.filter(x => !need.some(q => q.t.includes(x.t))).slice(0, 3).map(x => `<div><dt>${x.k}</dt><dd><a ${/^https:/.test(x.u) ? `href="${esc(x.u)}" target="_blank" rel="noopener"` : `href="${esc(x.u)}"`}>${esc(x.t)}</a></dd></div>`).join('')}</dl></section>
    ${wel ? `<section class="sec" id="forMe"><div class="sechead"><h2>Try something new</h2><button type="button" class="linkbtn" id="meWel">Change what you’re into</button></div><p class="mut small">${esc(WEL.summary())}</p><div class="flist one">${WEL.picks(4, weekIndex()).map(p => `<a class="frow" href="#${esc(p.u)}"><span class="hmain"><b>${esc(p.t)}</b><small>${esc(p.why)}</small></span></a>`).join('')}</div></section>` : you}
    <p class="mlinks"><a href="#weekplan">Plan my week</a><a href="#foryou">What am I missing?</a><a href="#early">I wish I knew this earlier</a></p>`;
  const dl = store.get('dreams', []), dname = id => (window.SS_DR && window.SS_DR.by(id) || {}).n || (F.AMB.find(a => a[0] === id) || [])[2] || String(id).replace(/^own:/, '').replace(/^./, c => c.toUpperCase());
  const goalsT = `<section class="sec" aria-labelledby="mgd"><div class="sechead"><h2 id="mgd">What I want to become</h2><a href="#dream">${drc ? 'Add or change' : 'Start here'}</a></div>${drc ? `<div class="lay-tall mdream">${dl.slice(0, 6).map(id => F.story({ f: dimg(id) || 'great-view', t: dname(id), u: 'dream/' + encodeURIComponent(id), s: 'tall' })).join('')}</div>${drn ? `<p class="drt">Next: ${esc(drn.t)}</p>` : ''}` : '<p class="mut">You can have more than one, and none of them is the backup. Say it in your own words and get a plan.</p>'}</section>
    <div class="mlanes">${goalsB}</div><section class="sec" id="me-progress" aria-labelledby="mpr"><h2 id="mpr">How far I’ve come</h2>${progB}</section>
    <p class="mtools"><b>Handy:</b> ${[['sheet', 'Cheat sheet'], ['tool/gpa', 'Calculators'], ['plan/quarter', 'Build my quarter'], ['passport', 'Adventure Passport'], ['plan/grad', 'Before you graduate'], ['journey', 'My College Journey'], ['ifme', 'If you were me'], ['tour', 'Take a tour']].map(([u, x]) => `<a href="#${u}">${x}</a>`).join(', ')}.</p>
    <p class="mlinks"><a href="#timeline">My timeline</a><a href="#getahead">Graduate early</a><a href="#masters">Grad school</a></p>`;
  const KINDS = [['Places and things to do', /Explore|Fitness|Get around/], ['Money', /Food|Save/], ['Programs and career', /Career/], ['Tools and school', /Study|Create|Software/], ['Support', /Health/]];
  const sv = r => `<li class="svi">${F.SP[r.id] ? `<span class="ps-i">${F.img(F.SP[r.id], '96px')}</span>` : ''}<a href="#r/${esc(r.id)}"><b>${esc(r.t)}</b><small>${esc(dateNote(r) || where(r) || r.c)}</small></a></li>`;
  const savedT = `${nSaved || appl.length ? '' : `<section class="sec"><h2>Nothing saved yet</h2><p class="mut">Tap the star on anything and it waits for you here. Some good ones to start with:</p><div class="lay-3">${F.today().map(x => F.story({ f: x[1], cap: x[2], t: x[3], u: x[6] })).join('')}</div></section>`}${appl.length ? `<section class="sec"><div class="sechead"><h2>Applications</h2><a href="#opps/mine">All of them</a></div><ul class="msaved">${appl.slice(0, 8).map(([a, b, u]) => `<li><a href="#${esc(u)}"><b>${esc(a)}</b><small>${esc(b)}</small></a></li>`).join('')}</ul></section>` : ''}${KINDS.map(([t, re]) => { const l = savedR.filter(r => re.test(r.c)); return l.length ? `<section class="sec"><h2>${t}</h2><ul class="msaved svl">${l.map(sv).join('')}</ul></section>` : ''; }).join('')}${savedP.length ? `<section class="sec"><h2>Student perks</h2><ul class="msaved">${savedP.map(p => `<li><button type="button" data-perk="${esc(p.id)}"><b>${esc(p.name)}</b><small>Student perk</small></button></li>`).join('')}</ul></section>` : ''}<p class="mlinks"><a href="#explore/collections">Collections</a><a href="#savings">Money I’ve saved</a><a href="#passport">Adventure Passport</a></p>`;
  const mon = {}; fut.slice(0, 14).forEach(x => (mon[x.d.slice(0, 7)] = mon[x.d.slice(0, 7)] || []).push(x)); const evs = (events && events.events || []).filter(e => Date.parse(e.start) > Date.now() - 36e5).slice(0, 4);
  const calT = `${Object.entries(mon).map(([k, l]) => `<section class="sec"><h2>${new Date(k + '-15T12:00').toLocaleDateString('en-US', { month: 'long' })}</h2><ol class="mdates">${l.map(dt).join('')}</ol></section>`).join('') || '<p class="mut">Nothing on the calendar yet.</p>'}${soonOpen.length ? `<section class="sec"><h2>Opening soon</h2><ul class="msaved">${soonOpen.map(e => `<li><a href="#opps/${e.o.k}"><b>${esc(e.o.t)}</b><small>${esc(OP.nice(OP.W[e.o.id].open))}</small></a></li>`).join('')}</ul></section>` : ''}${evs.length ? `<section class="sec"><div class="sechead"><h2>Events</h2><a href="#week">This week</a></div><ul class="msaved">${evs.map(e => `<li><a href="${esc(e.url)}" target="_blank" rel="noopener"><b>${esc(e.title)}</b><small>${esc(new Date(e.start).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }))}</small></a></li>`).join('')}</ul></section>` : ''}<p class="mlinks"><a href="#opps/mine">Add a deadline</a><a href="#calendar">Opportunity calendar</a><a href="#money/dates">All dates</a></p>`;
  const setT = `<div id="meSet"><section class="sec"><h2>Home shortcuts</h2><p class="mut">Pick the eight you use most.</p><div class="row"><button type="button" class="btn ghost small" id="favEdit">Edit shortcuts</button><button type="button" class="btn ghost small" id="tourGo">Replay the welcome</button><button type="button" class="btn ghost small" data-tour>Take the tour</button></div></section><section class="sec"><h2>Ideas on Home</h2><p class="mut">“For you” picks one thing from dreams and saves you chose. Nothing leaves this phone.</p><button type="button" class="chip" id="fyTog" aria-pressed="${store.get('fyoff', 0) ? 'false' : 'true'}">${store.get('fyoff', 0) ? 'Off' : 'On'}</button></section><section class="sec"><h2>Moving things</h2><p class="mut">Slug, the trees and the fog. If your phone asks for less motion, they’re already still.</p><button type="button" class="chip" id="stTog" aria-pressed="${store.get('still', 0) ? 'false' : 'true'}">${store.get('still', 0) ? 'Off' : 'On'}</button></section><section class="sec" id="look"><h2>Home banner</h2><p class="mut">The scenery follows Santa Cruz time. Or pick your favorite and it stays.</p><div class="chips wrapx" id="skyPick" role="group" aria-label="Home banner scenery">${[['auto', 'Follow the time'], ['dawn', 'Foggy morning'], ['day', 'Daytime'], ['sunset', 'Sunset'], ['night', 'Night']].map(([k, t]) => `<button type="button" class="chip" data-sky2="${k}" aria-pressed="${store.get('sky', 'auto') === k}">${t}</button>`).join('')}</div></section>
  ${installed() ? '' : `<section class="sec"><h2>Put it on your phone</h2><p class="mut">Opens like an app and works offline.</p><button type="button" class="btn small" id="meInst">Show me how</button></section>`}
  <section class="sec"><h2>Recent searches</h2><p class="mut">Kept on this device so you can find things again. Anything about health, safety, money trouble or feelings is never kept.</p><div id="rqBox"></div></section>
  <section class="sec"><h2>Your data</h2><p class="mut">Your goals, classes and progress are stored in this browser only. Clearing your browser data erases them.</p>
    <div class="row"><button type="button" class="btn ghost small" id="meEdit">More about me</button><button type="button" class="btn ghost small" id="meExport">${ic('copy')} Copy a backup</button><button type="button" class="btn ghost small" id="meImport">Restore a backup</button><button type="button" class="btn ghost small danger" id="meClear">Clear everything</button></div></section></div>`+`<details class="fold" id="mePicks"><summary>Weekly Put Me On</summary><p class="mut">A new set every week. Pick one, skip the rest.</p><div class="wlist pmo2">${pmo.map(rowHTML).join('')}</div><button type="button" class="linkbtn" id="pmoShare">${ic('share')} Share</button></details>`;
  const pane = (id, h) => `<div class="mpane" id="me-${id}"${id === tab ? '' : ' hidden'}>${h}</div>`, tl = (id, t, n) => `<a href="#me${id === 'today' ? '' : '/' + id}"${id === tab ? ' aria-current="page"' : ''}>${t}${n ? ` <small>${n}</small>` : ''}</a>`;
  el.innerHTML = `<div class="mhead"><div><h1>My UCSC</h1><p>${hi} ${esc(quarterLine())}.</p></div><a class="iconbtn" href="#me/${tab === 'settings' ? '' : 'settings'}" aria-label="Settings"${tab === 'settings' ? ' aria-current="page"' : ''}>${ic('gear')}</a></div>
  <nav class="metabs" aria-label="My UCSC">${tl('today', 'Today')}${tl('goals', 'My goals', drc || '')}${tl('saved', 'Saved', nSaved || '')}${tl('calendar', 'My calendar')}</nav>
  ${pane('today', todayT)}${pane('goals', goalsT)}${pane('saved', savedT)}${pane('calendar', calT)}${pane('settings', `<h2>Settings</h2>${setT}`)}
  <p class="mut small">Only you can see this page. It lives in this browser.</p>`;
  if (tab === 'goals' && drc && !window.SS_DR) Promise.all([loadScript('dreamlex.js'), loadScript('dream.js')]).then(() => { if (/^#me\/(goals|progress)/.test(location.hash)) renderMe(); }, () => {});
  $('meWel').onclick = () => WEL.start(WEL.has() ? 1 : 0); $('favEdit').onclick = editFavs; const rqDraw = () => { const l = RQ.list(); $('rqBox').innerHTML = `${l.length ? `<ul class="rql">${l.map(q => `<li><a href="#search/${encodeURIComponent(q)}">${esc(q)}</a><button type="button" class="linkbtn" data-rq="${esc(q)}" aria-label="Remove ${esc(q)}">Remove</button></li>`).join('')}</ul>` : `<p class="mut">${RQ.on() ? 'Nothing yet.' : 'Turned off.'}</p>`}<div class="row">${l.length ? '<button type="button" class="btn ghost small" data-rqc>Clear all</button>' : ''}<button type="button" class="btn ghost small" data-rqo>${RQ.on() ? 'Turn off' : 'Turn on'}</button></div>`; }; rqDraw(); $('rqBox').onclick = e => { const t = e.target; if (t.dataset.rq) RQ.drop(t.dataset.rq); else if ('rqc' in t.dataset) RQ.clear(); else if ('rqo' in t.dataset) RQ.off(RQ.on()); else return; rqDraw(); const n = $('rqBox').querySelector('button'); n && n.focus(); }; $('tourGo').onclick = () => WEL.start(0); $('pmoShare').onclick = () => openStory({ kicker: 'Put me on · this week', title: 'What I’d want you to know this week', items: pmo.map(x => x.t) }, 'Put me on: this week’s UCSC finds from Slug Secrets.', 'home');
  el.querySelectorAll('[data-goal]').forEach(x => x.onchange = () => { goals[+x.dataset.goal].done = x.checked; persist7(); x.closest('.bi').classList.toggle('done', x.checked); if (x.checked) { x.closest('.bi').classList.add('pop'); toast('Nice. That counts.'); } });
  el.querySelectorAll('[data-goaldel]').forEach(x => x.onclick = () => { goals.splice(+x.dataset.goaldel, 1); persist7(); renderMe(); });
  $('goalForm').onsubmit = e => { e.preventDefault(); const v = $('goalIn').value.trim(); if (!v) return; goals.push({ t: v.slice(0, 120), done: false }); persist7(); renderMe(); };
  $('stTog').onclick = e => { const off = !store.get('still', 0); if (SLG) SLG.setStill(off); else { store.set('still', off ? 1 : 0); document.documentElement.toggleAttribute('data-still', off); } e.target.setAttribute('aria-pressed', off ? 'false' : 'true'); e.target.textContent = off ? 'Off' : 'On'; };
  $('fyTog').onclick = e => { const off = !store.get('fyoff', 0); store.set('fyoff', off ? 1 : 0); e.target.setAttribute('aria-pressed', off ? 'false' : 'true'); e.target.textContent = off ? 'Off' : 'On'; };
  el.querySelectorAll('[data-sky2]').forEach(b => b.onclick = () => { store.set('sky', b.dataset.sky2); el.querySelectorAll('[data-sky2]').forEach(x => x.setAttribute('aria-pressed', x === b)); toast('Banner updated'); });
  if ($('meInst')) $('meInst').onclick = openInstall;
  $('meEdit').onclick = () => openOnboard();
  $('meExport').onclick = () => { const keys = ['marks', 'saved', 'bucket', 'savings', 'apps', 'profile', 'plans', 'perks', 'perksav', 'impact', 'grad', 'classes', 'hiddenLinks', 'into', 'goals', 'favs', 'sched', 'sky', 'pass', 'ob', 'obx', 'uses', 'opened', 'hints', 'opps', 'journey', 'ready', 'goals2', 'meopen', 'gplan', 'gph', 'pmaj', 'pfield', 'nope', 'gpfit', 'house', 'housecmp', 'housedone', 'eggs', 'still', 'dreams', 'drtime', 'drdone', 'drlv', 'drgen', 'drmoney', 'ga', 'gasv', 'drnext', 'xfer', 'xcost', 'gsp', 'gcost', 'hprefs', 'hfav', 'hsave', 'ahdone', 'ahyr', 'ahlike', 'rqoff', 'stdone', 'stlast', 'qual', 'qno', 'nx', 'wins', 'wk', 'rec', 'recv', 'recp', 'gapps', 'goff', 'fme', 'fy', 'fyc', 'tlp', 'usev', 'got', 'mt', 'grd', 'grw', 'shd', 'nwd', 'last', 'early']; const out = {}; keys.forEach(k => out[k] = store.get(k, null)); copy(JSON.stringify({ slugSecretsBackup: 1, at: todayISO(), data: out }), 'Backup copied. Paste it somewhere safe, like a note to yourself.'); };
  $('meImport').onclick = () => { const body = openSheet(`<p>Paste a backup you copied from My UCSC. It replaces what’s on this device.</p><label class="sr" for="bkIn">Backup</label><textarea id="bkIn" class="field" rows="6"></textarea><div class="row"><button type="button" class="btn gold" id="bkGo">Restore</button></div>`, 'Restore a backup'); $('bkGo').onclick = () => { try { const j = JSON.parse($('bkIn').value); if (!j.slugSecretsBackup || typeof j.data !== 'object') throw 0; Object.entries(j.data).forEach(([k, v]) => { if (v !== null && /^[a-zA-Z]+$/.test(k)) store.set(k, v); }); toast('Restored. Reloading…'); setTimeout(() => location.reload(), 600); } catch (e) { toast('That doesn’t look like a Slug Secrets backup.'); } }; };
  $('meClear').onclick = () => { const body = openSheet(`<p><b>This erases everything Slug Secrets saved on this device:</b> goals, classes, saved items, claimed perks, checklists and preferences. It can’t be undone. Copy a backup first if you want to keep anything.</p><div class="row"><button type="button" class="btn danger" id="clrGo">Erase everything</button><button type="button" class="btn ghost" id="clrNo">Cancel</button></div>`, 'Clear everything?'); $('clrNo').onclick = closeOnboard; $('clrGo').onclick = () => { try { Object.keys(localStorage).filter(k => k.startsWith('ss_')).forEach(k => localStorage.removeItem(k)); } catch (e) {} location.reload(); }; };
  wireLinks(el);
}
function meStrip() {
  const mine = Object.keys(myClasses).length, gl = goals.filter(g => !g.done).length; if (!mine && !gl) return '';
  const next = D.deadlines.map(e => ({ ...e, date: Dt(e.d) })).find(e => e.date >= today());
  return `<a class="mestrip sec" href="#me">${slug('slug ms-slug')}<span class="hmain"><b>My UCSC</b><small>${[mine ? mine + ' class' + (mine === 1 ? '' : 'es') : '', gl ? gl + ' open goal' + (gl === 1 ? '' : 's') : '', next ? 'next: ' + next.t + ' (' + fmt(next.date) + ')' : ''].filter(Boolean).join(' · ')}</small></span>${ic('chevron')}</a>`;
}


/* ======================= v8: Survival Center, Find a Job, freshness ======================= */
const STALE_DAYS = () => Math.max(60, +CFG.staleDays || 180);
const ageDays = s => { const d = Dt(s); return isNaN(d) ? Infinity : days(d, today()); };
const staleTag = s => ageDays(s) > STALE_DAYS() ? `<span class="tag t-stale" title="Offices and programs change. Confirm on the official page.">Last checked ${esc(fmtChecked(s))}: may be out of date</span>` : '';
const telHref = p => 'tel:+1' + String(p).replace(/[^\d]/g, '').replace(/^1(?=\d{10}$)/, '');
const callBtn = (p, label) => p ? `<a class="btn small call1" href="${telHref(p)}">${ic('phone')} ${esc(label || p)}</a>` : '';
const mapsHref = w => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(w + (/santa cruz/i.test(w) ? '' : ', UC Santa Cruz'));
const SURV = (D.survival || []).filter(s => !s.expires || s.expires >= L.ymd(today()));
const SURV_INTRO = {
  'Food': 'Running low on food happens to a lot of students, and using food help is exactly what it’s for. You don’t have to prove anything to start.',
  'Health': 'Feeling sick is hard enough. Here’s where to go, what it might cost, and what to do when offices are closed.',
  'Medication': 'You have options for getting medication, even without insurance or after hours.',
  'Mental health': 'You don’t have to be in crisis to reach out, and you don’t have to figure this out alone.',
  'Money': 'Money emergencies are common in college, and there are people whose whole job is helping with them.',
  'Housing': 'If your housing is shaky, ask for help early. It’s much easier to fix before it becomes an emergency.',
  'Getting around': 'Stuck, stranded or not sure how to get somewhere safely? Start here.',
  'Academics': 'One hard quarter doesn’t define you. There are more options than most students know about.',
  'Family & grief': 'I’m sorry you’re dealing with this. You don’t have to handle school on top of it alone.',
  'Disability': 'Accommodations are for anyone whose condition affects school, including temporary injuries and new diagnoses.',
  'Discrimination & harassment': 'What happened to you matters. You can get support, and you choose whether to report.',
  'Lost items': 'Losing things is stressful, but most of it is fixable. Here’s where to start.',
  'Tech': 'Tech problems feel urgent right before a deadline. Here’s how to get unstuck fast.',
  'Belonging': 'Feeling like you don’t fit yet is more common than it looks. Belonging usually comes from showing up somewhere small, again and again.',
  'International': 'Visa and work rules can be confusing. Go to the official advisors before you make a big decision.',
  'Parenting': 'Being a student parent or caregiver takes a lot. Here’s support built for you.'
};
let survQ = '', survCat = 'All', survOpen = null;
function survOptionHTML(o) {
  const place = o.where && !/^(online|phone|virtual)/i.test(o.where);
  return `<li class="sopt"><div class="sotop"><b>${esc(o.name)}</b>${o.cost ? `<span class="tag ${/^free/i.test(o.cost) ? 't-free' : 't-cost'}">${esc(o.cost)}</span>` : ''}</div>
    ${o.what ? `<p>${esc(o.what)}</p>` : ''}
    <p class="ohrs">${ic('clock')}<span>${o.hours ? esc(o.hours) : 'Hours aren’t posted. Check before you go.'}${o.after ? ` <b>After hours:</b> ${esc(o.after)}` : ''}</span></p>${place ? `<p class="ohrs">${ic('pin')}<span>${esc(o.where)}</span></p>` : ''}${o.elig ? `<p class="ohrs who1">${ic('user')}<span>${esc(o.elig)}</span></p>` : ''}
    <div class="row">${callBtn(o.phone)}${place ? `<a class="btn ghost small" href="${esc(mapsHref(o.where))}" target="_blank" rel="noopener">Get directions ${ic('ext')}</a>` : ''}${o.url ? `<a class="btn ghost small" href="${esc(o.url)}" target="_blank" rel="noopener">${esc(SS1.go(o.url, o.name))} ${ic('ext')}</a>` : ''}</div></li>`;
}
function survDetailHTML(s) {
  return `<article class="survdetail" id="sv-${esc(s.id)}"><button type="button" class="linkbtn" data-survclose>← All situations</button>
    <h2>${esc(s.t)}</h2><p class="hi">${esc(s.intro || SURV_INTRO[s.cat] || '')}</p>
    ${s.urgent ? `<div class="crisis mini"><b>If anyone is in danger right now, call 911.</b> <a class="btn small" href="tel:911">${ic('phone')} 911</a> <a class="btn small" href="tel:988">${ic('phone')} 988</a></div>` : ''}
    <h3>Do this now</h3><ol class="steps">${(s.now || []).map((x, i) => `<li><span class="num">${i + 1}</span><span class="st">${esc(x)}</span></li>`).join('')}</ol>
    ${(s.options || []).length ? `<h3>Your options</h3><ul class="sopts">${s.options.map(survOptionHTML).join('')}</ul>` : ''}
    ${s.backup ? `<div class="panel planb"><b>Plan B</b><p>${esc(s.backup)}</p></div>` : ''}
    ${KIT.bring[s.id] ? `<p class="bring"><b>Good to have with you:</b> ${esc(KIT.bring[s.id].join(', '))}.</p>` : ''}
    ${s.say ? `<div class="panel say"><b>Not sure what to say?</b><p>“${esc(s.say)}”</p><button type="button" class="btn ghost small" data-copysay="${esc(s.say)}">${ic('copy')} Copy</button></div>` : ''}
    ${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}
    <p class="mut small">${staleTag(s.checked) || `Checked ${esc(fmtChecked(s.checked))}${s.conf === 'partial' ? ' · some details couldn’t be confirmed, so check the official page' : ''}`} · Sources: ${(s.sources || []).map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noopener">${i + 1}</a>`).join(', ')}</p></article>`;
}
function survivalHTML() {
  const cats = [...new Set(SURV.map(s => s.cat))];
  const words = survQ.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  const COMMON = ['hungry-midnight-dining-closed', 'failing-a-class-midquarter', 'need-to-talk-not-crisis', 'lost-id-card', 'sick-at-night', 'aid-late-or-surprise-expense', 'roommate-conflict', 'broken-electronics'], rank = s => { const i = survCat === 'All' && !survQ ? COMMON.indexOf(s.id) : -1; return i < 0 ? 99 : i; };
  const L2 = [...SURV].sort((a, b) => rank(a) - rank(b)).filter(s => (survCat === 'All' || s.cat === survCat) && (!words.length || words.some(w => (s.t + ' ' + s.cat + ' ' + (s.now || []).join(' ')).toLowerCase().includes(w))));
  if (!SURV.length) return '';
  return `<section class="surv sec" id="survival"><h2>What’s going on?</h2><p class="mut">Pick one or type it. Nothing here is saved.</p><p class="mlinks"><a href="#comeback">Failed a class, lost aid, no job? Start here</a></p>
    <form id="survForm" class="paybox" role="search" autocomplete="off"><label class="sr" for="survq">What’s going on?</label><input id="survq" class="field" type="search" placeholder="Hungry, sick, lost my ID…" value="${esc(survQ)}"><button class="btn gold" type="submit">Find help</button></form>
    <div class="chips scrollchips" role="group" aria-label="Topics">${['All', ...cats].map(c => `<button type="button" class="chip" data-scat="${esc(c)}" aria-pressed="${survCat === c}">${esc(c)}</button>`).join('')}</div>
    <div id="survOut">${survOpen && SURV.find(s => s.id === survOpen) ? survDetailHTML(SURV.find(s => s.id === survOpen)) : `<div class="panel wlist slist">${L2.map(s => `<button type="button" class="wrow" data-surv="${esc(s.id)}">${s.urgent ? '<span class="wk k-apply-soon">Urgent</span>' : `<span class="wk k-try-this-week">${esc(s.cat)}</span>`}<span class="hmain"><b>${esc(s.t)}</b></span>${ic('chevron')}</button>`).join('') || '<p class="mut">Nothing matched. Try a simpler word, pick a topic, or call the Dean of Students Office at <a href="tel:+18314594446">831-459-4446</a>.</p>'}</div>`}</div></section>`;
}
function wireSurvival(root) {
  const f = root.querySelector('#survForm'); if (!f) return;
  f.onsubmit = e => { e.preventDefault(); survQ = $('survq').value.trim(); survOpen = null; redraw(); };
  root.querySelectorAll('[data-scat]').forEach(x => x.onclick = () => { survCat = x.dataset.scat; survOpen = null; redraw(); });
  function redraw() { $('survival').outerHTML = survivalHTML(); wireSurvival($('v-help')); }
  root.querySelector('#survOut').onclick = e => {
    const s = e.target.closest('[data-surv]'); if (s) { go('sos/' + s.dataset.surv); return; }
    if (e.target.closest('[data-survclose]')) { go('sos'); return; }
    const c = e.target.closest('[data-copysay]'); if (c) copy(c.dataset.copysay, 'Copied');
  };
}

/* ---------- Find a Job ---------- */
function renderJobs() {
  const J = D.jobs || {}; const b = $('mBody'); const hs = J.handshake || {};
  const dep = J.departments || [], car = J.career || [], intern = J.internships || [], rules = J.rules || [];
  b.innerHTML = `${buddy('')}
  <section class="jobhero panel"><h2>Every campus job is on Handshake</h2><p>You already have an account. Sign in with your CruzID, then finish your profile.</p>
    <div class="row"><a class="btn gold" href="${esc(hs.jobSearch || hs.login || 'https://ucsc.joinhandshake.com/login')}" target="_blank" rel="noopener">Search jobs on Handshake ${ic('ext')}</a>${hs.filterUrls?.workStudy ? `<a class="btn ghost" href="${esc(hs.filterUrls.workStudy)}" target="_blank" rel="noopener">Work-study jobs only ${ic('ext')}</a>` : ''}</div>
    ${hs.filters ? `<details class="howto fold"><summary>How to find campus jobs in it</summary><p>${esc(hs.account || '')}</p><p>${esc(hs.filters)}</p></details>` : ''}
    ${hs.alerts ? `<details class="howto fold"><summary>Get new jobs sent to you</summary><p>${esc(hs.alerts)}</p><a class="linkbtn" href="${esc(hs.alertsSrc)}" target="_blank" rel="noopener">Handshake’s instructions ${ic('ext')}</a></details>` : ''}</section>
  ${J.workstudy ? `<section class="csec"><h3>Do you have work-study?</h3><p>It’s aid you earn as a paycheck from a part-time job. Look for it in your aid on MyUCSC and accept it before you apply. No work-study? Apply to the regular campus jobs.</p><details class="fold"><summary>More about work-study</summary><p>${esc(J.workstudy.what)}</p>${J.workstudy.check ? `<p><b>How to check:</b> ${esc(J.workstudy.check)}</p>` : ''}${J.workstudy.difference ? `<p>${esc(J.workstudy.difference)}</p>` : ''}<a class="linkbtn" href="${esc(J.workstudy.url || J.workstudy.whatSrc)}" target="_blank" rel="noopener">Work-study on UCSC’s site ${ic('ext')}</a></details></section>` : ''}
  ${dep.length ? `<section class="csec"><h3>Who hires students</h3><div class="panel wlist">${dep.map(d => `<a class="wrow" href="${esc(d.url)}" target="_blank" rel="noopener"><span class="hmain"><b>${esc(d.name)}</b><small>${esc(d.jobs || d.how || '')}</small></span>${ic('ext')}</a>`).join('')}</div><p class="mut small">Openings change all the time, so each link goes to the department’s own jobs page or to Handshake.</p></section>` : ''}
  <section class="csec"><h3>Get hired</h3><div class="panel wlist">${car.map(c => `<a class="wrow" href="${esc(c.url)}" target="_blank" rel="noopener"><span class="hmain"><b>${esc(c.name)}</b><small>${esc(c.what || '')}</small></span>${ic('ext')}</a>`).join('')}
    <button type="button" class="wrow" data-to="say/campusjob"><span class="hmain"><b>Message template: ask about a campus job</b><small>Copy, fill in, send</small></span>${ic('chevron')}</button>
    <button type="button" class="wrow" data-to="say/thankyou"><span class="hmain"><b>Message template: thank-you after an interview</b><small>Send within 24 hours</small></span>${ic('chevron')}</button></div></section>
  ${intern.length ? `<section class="csec"><h3>Internships and research</h3><div class="panel wlist">${intern.map(c => `<a class="wrow" href="${esc(c.url)}" target="_blank" rel="noopener"><span class="hmain"><b>${esc(c.name)}</b><small>${esc(c.what || '')}</small></span>${ic('ext')}</a>`).join('')}</div></section>` : ''}
  ${rules.length ? `<section class="csec"><details class="fold"><summary>Before your first shift: paperwork, hours and pay</summary><ul class="plain">${rules.map(r => `<li>${esc(r.rule)}${r.src && /^https:/.test(r.src) ? ` <a href="${esc(r.src)}" target="_blank" rel="noopener">source</a>` : ''}</li>`).join('')}</ul></details></section>` : ''}
  <div class="panel planb"><b>Need money this week?</b><p>Campus hiring takes time. While you apply:</p><div class="altrow">${['econlab', 'careertools', 'faadvance', 'slugsupport'].filter(i => byId[i]).map(i => `<button type="button" class="pill" data-show="${esc(i)}">${esc(byId[i].t)}</button>`).join('')}<button type="button" class="pill" data-to="money/pay">Can UCSC pay for this?</button></div></div>
  <p class="mut small">Checked ${esc(fmtChecked(J.checked || '2026-12-26'))}. I link to openings instead of copying them, so what you see there is current.</p>`;
  wireLinks(b);
}

/* ---------- Maintenance-free helpers ---------- */
function liveDeadlines() { const t = today(); return D.deadlines.filter(e => Dt(e.d) >= t); }


/* ======================= v9: one search, Food, Live at UCSC ======================= */
const DINING = D.dining || { locations: [] };
const LIVE = {};          // feed -> json (loaded from data/live/*.json, built by GitHub Actions)
const LIVE_MAX_AGE_H = { weather: 4, library: 30, dining: 26, events: 30, alerts: 2, gym: 1 };
function loadLive() {
  if (typeof fetch !== 'function') return Promise.resolve();
  const feeds = ['weather', 'library', 'dining', 'alerts', 'gym', 'calendar'];
  return Promise.all(feeds.map(f => fetch('data/live/' + f + '.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(j => { if (j && j.updated) LIVE[f] = j; }).catch(() => {}))).then(() => { SEARCH_DOCS = null; if (LIVE.calendar && LIVE.calendar.terms) window.SSCal.apply(LIVE.calendar.terms); });
}
const liveAgeH = j => j ? (Date.now() - Date.parse(j.updated)) / 36e5 : Infinity;
const liveFresh = f => LIVE[f] && liveAgeH(LIVE[f]) <= (LIVE_MAX_AGE_H[f] || 24);
function agoText(iso) { const m = Math.round((Date.now() - Date.parse(iso)) / 6e4); return m < 2 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' hr ago' : Math.round(m / 1440) + ' days ago'; }
const liveStamp = f => LIVE[f] ? `<span class="stamp${liveFresh(f) ? '' : ' old'}">${liveFresh(f) ? 'Updated ' : 'Last updated '}${esc(agoText(LIVE[f].updated))}</span>` : '';

/* ---------- menu helpers ---------- */
const todayStr = () => L.laNow().date; // Santa Cruz date, so a menu is only ever "today’s" on its own day
function menuToday() { const d = LIVE.dining; if (!d || !liveFresh('dining')) return null; return (d.days || []).find(x => x.date === todayStr()) || null; }
function diningLoc(id) { return (DINING.locations || []).find(l => l.id === id) || { id, name: id }; }
function mealHours(locId, meal) { const loc = diningLoc(locId); const dow = L.laNow().dow; const h = (loc.hours || []).find(x => x.meal.toLowerCase() === String(meal).toLowerCase() && x.days.includes(dow)); return h ? h : null; }
function openNow(h) { if (!h) return null; const m = L.laNow().min; const [oh, om] = h.open.split(':').map(Number), [ch, cm] = h.close.split(':').map(Number); return m >= oh * 60 + om && m < ch * 60 + cm; }
const dirLink = loc => loc.map_query ? `<a class="btn ghost small" href="${esc('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(loc.map_query))}" target="_blank" rel="noopener">Directions ${ic('ext')}</a>` : '';

const diningState = () => L.campusState(todayStr(), D.quarters);
const menuFor = id => { const m = menuToday(); return m ? m.locations.find(x => x.id === id && (x.meals || []).length) || null : null; };
function specialHoursNotice() { const n = LIVE.dining && LIVE.dining.notice; return n && todayStr() >= n.from && todayStr() <= n.to ? n : null; }
// Plain-language reason there is no menu. Separates "closed or not posted" from "we couldn't load it".
function menuWhy(id) {
  const st = diningState(), n = specialHoursNotice(), d = LIVE.dining;
  const where = id ? diningLoc(id).name : 'UCSC Dining';
  if (n) return `UCSC Dining is on special hours through ${fmt(Dt(n.to))}, so ${id ? 'this location may be closed' : 'most locations may be closed'} and there’s no menu posted.`;
  if (st.kind === 'holiday') return `Today is ${st.why}. Dining is often closed or on special hours, and there’s no menu posted.`;
  if (st.kind === 'break') return `It’s ${st.why}. Dining is closed or on special hours${st.back ? ` until the quarter starts ${fmt(Dt(st.back))}` : ''}, and there’s no menu posted.`;
  const day = d && (d.days || []).find(x => x.date === todayStr());
  if (d && liveFresh('dining') && day) { const failed = (day.failed || []).includes(id) || (!id && !day.locations.length && (day.failed || []).length); if (!failed) return `${where} hasn’t posted a menu for today.`; }
  return 'I couldn’t load today’s official menu, so I won’t guess what’s being served.';
}
function foodAltHTML() {
  const pantry = (D.survival || []).some(s => s.id === 'hungry-midnight-dining-closed'); const brk = !diningState().regular;
  return `<div class="panel foodalt"><b>Where to get food instead</b><div class="wlist">
    ${pantry ? `<button type="button" class="wrow" data-to="sos/hungry-midnight-dining-closed"><span class="wk k-free-and-yours">Free</span><span class="hmain"><b>Cantú Center outdoor pantry</b><small>Listed as open 24/7, by Merrill and Crown. What’s stocked varies.</small></span>${ic('chevron')}</button>` : ''}
    <button type="button" class="wrow" data-to="sos/${brk ? 'food-during-winter-break' : 'find-campus-food-pantry'}"><span class="wk k-free-and-yours">Free</span><span class="hmain"><b>${brk ? 'Food when campus pantries are on break' : 'Campus pantries and their hours'}</b><small>${brk ? 'Second Harvest Food Bank, 211 and more' : 'Redwood Free Market, Cowell Coffee Shop and more'}</small></span>${ic('chevron')}</button>
    <button type="button" class="wrow" data-to="sos/out-of-food-money-before-aid"><span class="wk k-apply-soon">Help</span><span class="hmain"><b>Out of food money</b><small>Emergency meal swipes and who to call</small></span>${ic('chevron')}</button>
    <a class="wrow" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('food open now near UC Santa Cruz')}" target="_blank" rel="noopener"><span class="wk k-try-this-week">Paid</span><span class="hmain"><b>Food open now near campus</b><small>Opens Google Maps</small></span>${ic('ext')}</a></div></div>`;
}
function openMenu(id) {
  const l = diningLoc(id), m = menuFor(id); const reg = diningState().regular;
  const now = reg ? (l.hours || []).find(h => h.days.includes(L.laNow().dow) && openNow(h)) : null;
  const links = `<div class="row">${l.hours_url ? `<a class="btn ghost small" href="${esc(l.hours_url)}" target="_blank" rel="noopener">Official hours page ${ic('ext')}</a>` : ''}${dirLink(l)}</div>`;
  openSheet(m ? `<p class="mut small">Menu for ${esc(fmt(Dt(todayStr())))}. Items can run out or change. ${liveStamp('dining')}</p>${reg ? '' : `<p class="note">${esc(menuWhy(id).split(',')[0])}. A posted menu doesn’t mean it’s open, so check hours first.</p>`}
      ${m.meals.map(x => `<section class="mealsec"><h3>${esc(x.meal)}${now && now.meal.toLowerCase() === x.meal.toLowerCase() ? ' <span class="tag t-free">Usually serving now</span>' : ''}</h3><ul class="menuitems">${x.items.map(i => `<li>${esc(i)}${((x.tags || {})[i] || []).map(t => ` <span class="mtag">${esc(t === 'veggie' ? 'vegetarian' : t)}</span>`).join('')}</li>`).join('')}</ul></section>`).join('')}
      ${links}<p class="mut small">Allergies? Confirm with dining staff. Diet labels come from UCSC Dining. Source: <a href="${esc(DINING.menuUrl)}" target="_blank" rel="noopener">UCSC menu site</a> (pick your hall there).</p>`
    : `<div class="buddyline">${buddy(menuWhy(id), 'small')}</div>${links}${foodAltHTML()}`, l.name);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-menu]'); if (b) { e.preventDefault(); openMenu(b.dataset.menu); } });

/* ---------- unified search index ---------- */
let SEARCH_DOCS = null;
const GEO = window.SS_GEO || null, PARK = window.SSPark || null, FINDER = GEO && PARK ? PARK.finder(GEO) : null;
const FOODR = new Set(['pantries', 'swipes', 'rfm', 'calfresh', 'cowell', 'popup', 'farm', 'upick', 'slugsupport']);
function searchDocs() {
  if (SEARCH_DOCS) return SEARCH_DOCS;
  const docs = [];
  const A = (o) => docs.push(o);
  // actionable answers
  A({ type: 'action', id: 'food', title: 'Where to eat right now', kw: 'food eat hungry dining hall menu meal breakfast lunch dinner late night cafe ' + L.FOOD_WORDS.filter(w => !/pantry|swipe|grocer|food bank/.test(w)).join(' '), text: 'Dining halls, menus, hours, free food and pantries', food: true, boost: 6, go: 'food' });
  A({ type: 'action', id: 'freefood', title: 'Free food when you’re short on money', kw: 'free food broke hungry pantry pantries groceries cantu swipes swipe meal swipes calfresh food bank', text: 'Pantries including the Cantú Center outdoor pantry, free meal swipes and CalFresh', food: true, money: true, boost: 9, go: 'sos/hungry-midnight-dining-closed' });
  A({ type: 'action', id: 'jobs', title: 'Find a campus job', kw: 'job jobs work hiring handshake work study part time employment paid', text: 'Handshake, work-study and who hires students', job: true, boost: 8, go: 'money/jobs' });
  A({ type: 'action', id: 'perks', title: 'What your @ucsc.edu unlocks', kw: 'free software discount student discount spotify adobe github perks email', text: 'Verified free and discounted perks', boost: 2, go: 'money/perks' });
  A({ type: 'action', id: 'pay', title: 'Can UCSC pay for this?', kw: 'money pay afford grant scholarship emergency funds laptop rent conference', text: 'Grants, aid, loaners and scholarships for a specific cost', money: true, boost: 3, go: 'money/pay' });
  A({ type: 'action', id: 'crisis', title: 'Talk to someone right now', kw: 'crisis suicide suicidal kill myself want to die self harm emergency danger 988 caps counseling panic attack', text: 'CAPS 24/7, 988 and 911', urgent: true, boost: 0, go: 'help' });
  A({ type: 'action', id: 'classes', title: 'Class Connect: find a class', kw: 'class classes course courses catalog professor ge', text: 'Class pages with tutoring, textbooks and class groups', boost: 1, go: 'explore/classes' });
  A({ type: 'action', id: 'people', title: 'Meet people', kw: 'friends lonely meet people clubs community social belong', text: 'Clubs and groups by interest and identity', boost: 2, go: 'explore/people' });
  A({ type: 'action', id: 'open', title: 'What’s open right now', kw: 'open now hours closed tonight late night library hours', text: 'Usually-open hours plus official links', boost: 2, go: 'open' });
  A({ type: 'action', id: 'fun', title: 'Things to do this week', kw: 'things to do fun bored weekend tonight hang out events date ideas', text: 'Events, free fun and ideas for this week', boost: 4, go: 'week' });
  A({ type: 'action', id: 'free', title: 'Everything free at UCSC', kw: 'free stuff free things no cost', text: 'Free, or already paid for by your fees', boost: 3, go: 'c/free' });
  if (GEO) { A({ type: 'action', id: 'map', title: 'Campus map', kw: 'map building buildings find classroom lecture hall directions walk location water restroom bathroom', text: 'Buildings, food, water, restrooms, bus stops and accessible routes', boost: 1, go: 'map' });
    A({ type: 'action', id: 'parking', title: 'Where can I park?', kw: 'parking park car lot permit taps parkmobile free visitor overnight weekend move', text: 'Free, paid and permit lots for any time', boost: 5, go: 'parking' });
    GEO.buildings.forEach(b => A({ type: 'place', id: b[0], title: b[0], kw: b[1], text: 'On the campus map', boost: -4, go: 'map/at/' + PARK.slugOf(b[0]) })); GEO.places.filter(p => p.c === 'class').forEach(p => A({ type: 'place', id: p.n, title: p.n, kw: p.k || '', text: 'Classroom, ' + p.d, boost: -4, go: 'map/at/' + PARK.slugOf(p.n) })); }
  (DINING.locations || []).forEach(l => A({ type: 'dining', id: l.id, title: l.name, kw: 'dining hall food eat menu ' + (l.kw || '') + ' ' + (l.building || ''), text: l.what || '', food: true, boost: 5, loc: l }));
  const mt = menuToday();
  if (mt) mt.locations.forEach(loc => (loc.meals || []).forEach(m => (m.items || []).forEach(it => A({ type: 'menu', id: loc.id + '|' + m.meal + '|' + it, title: it, kw: m.meal + ' ' + diningLoc(loc.id).name + ' ' + ((m.tags || {})[it] || []).join(' ').replace('veggie', 'vegetarian'), text: '', food: true, boost: 14, item: it, loc: loc.id, meal: m.meal }))));
  R.forEach(r => A({ type: 'resource', id: r.id, title: r.t, kw: (r.k || '') + ' ' + r.c, text: r.d, food: FOODR.has(r.id), job: ['jobs', 'cuip', 'econlab'].includes(r.id), money: !!r.m, boost: r.top ? 1 : 0 }));
  (D.survival || []).forEach(s => A({ type: 'situation', id: s.id, title: s.t, kw: s.cat + ' ' + (s.options || []).map(o => o.name).join(' '), text: (s.now || []).join(' '), urgent: !!s.urgent, food: s.cat === 'Food', boost: s.urgent ? 1 : 0 }));
  PK.forEach(p => A({ type: 'perk', id: p.id, title: p.name, kw: p.cat + ' ' + (p.verify || '') + ' student discount', text: p.what }));
  FUND.forEach(f => A({ type: 'funding', id: f.id, title: f.name, kw: f.needs.join(' ') + ' ' + f.kind, text: f.elig, money: true }));
  COURSES.forEach(c => A({ type: 'course', id: c.code, title: c.code + ' ' + c.title, kw: c.dept + ' ' + (SUBJ[c.dept]?.name || ''), text: c.desc || '' }));
  D.clubs.forEach(c => A({ type: 'club', id: c.n, title: c.n, kw: c.c || '', text: c.d || '', club: c }));
  (D.into || []).forEach(i => A({ type: 'into', id: i.id, title: 'Get into ' + i.name.toLowerCase(), kw: (i.org_keywords || []).join(' ') + ' ' + (i.tag || ''), text: i.hi || '' }));
  (D.templates || []).forEach(t => A({ type: 'template', id: t.id, title: t.t, kw: t.cat + ' email message template', text: t.when }));
  ((D.jobs || {}).departments || []).forEach(d => A({ type: 'jobdept', id: d.id, title: d.name + ' jobs', kw: 'job jobs work hiring ' + (d.jobs || ''), text: d.how || '', job: true, url: d.url }));
  (D.lost || []).forEach(l => A({ type: 'lost', id: l.id, title: l.t, kw: 'feel lost help', text: l.hi || '' }));
  docs.push(...MORE.docs(), ...DAILY.docs(), ...DISC.docs(), ...KIT.docs());
  return (SEARCH_DOCS = docs);
}
const TYPELBL = { action: 'Answer', place: 'Map', dining: 'Dining', menu: 'On the menu', resource: 'Secret', situation: 'Help guide', perk: 'Perk', funding: 'Money', course: 'Class', club: 'Club', into: 'Get into', template: 'Message', jobdept: 'Jobs', lost: 'Guide', feature: 'Tool', first: 'First time', spot: 'Study spot', friends: 'Meet people', admin: 'Life Admin', date: 'Date', collection: 'List', story: 'UCSC story' };
const docHref = d => d.go ? '#' + d.go : d.type === 'resource' ? '#r/' + d.id : d.type === 'situation' ? '#sos/' + d.id : d.type === 'course' ? '#class/' + codeSlug(d.id) : ['into', 'lost'].includes(d.type) ? `#${d.type}/${d.id}` : d.type === 'template' ? '#say/' + d.id : d.type === 'funding' && d.doc?.id && byId[d.doc.id] ? '#r/' + d.doc.id : '';
function openDoc(d) {
  if (d.go) return go(d.go); if (d.act === 'open') return openOpen();
  if (d.type === 'resource') return showResource(d.id); if (d.type === 'perk') return showPerk(d.id);
  if (d.type === 'situation') return go('sos/' + d.id); if (d.type === 'course') return go('class/' + codeSlug(d.id));
  if (d.type === 'into') return go('into/' + d.id); if (d.type === 'template') return go('say/' + d.id); if (d.type === 'lost') return go('lost/' + d.id);
  if (d.type === 'funding') { openPay(d.doc?.needs?.[0] || ''); return; }
  if (d.type === 'club') { exState.cq = d.id; exState.ccat = 'All'; return go('explore/clubs'); }
  if ((d.type === 'jobdept' || d.type === 'spot') && d.url) return window.open(d.url, '_blank', 'noopener');
  if (d.type === 'dining') return openMenu(d.id); if (d.type === 'menu') return openMenu(d.loc);
}
/* Several problems in one message: answer each one, most urgent first. A crisis never lands here, it gets the whole screen. */
const NEEDRANK = [/911|safe|sleep|evict|housing|rent|place|room/i, /food|groceries|hungry|money|broke|aid|emergency|pay|bill|afford|cal ?fresh/i, /sick|doctor|health|counsel|caps|night/i, /car|ride|bus|tow|ticket|park|get (home|to)/i, /class|tutor|fail|catch up|drop|grade|exam/i];
const PROBLEM = /can'?t|can’t|\bno\b|\bnot\b|\bout of\b|broke|lost|fail|behind|sick|hungry|lonely|alone|evict|kick|stress|late\b|miss(ed|ing)|hurt|died|depress|anxi|homeless|owe|stuck|tow|stolen|scared|need|tight|overwhelm/;
function manyNeeds(q) {
  const parts = q.toLowerCase().split(/[.,;!?]+|\band\b|\bbut\b|\bplus\b|\balso\b/).map(x => x.replace(/\bim\b|\bi'm\b|\bi’m\b/g, 'i am').trim()).filter(x => x.split(' ').length > 1 || /^(broke|lonely|hungry|sick|homeless|failing|stressed|depressed|anxious)$/.test(x)); if (parts.filter(p => PROBLEM.test(p)).length < 2) return [];
  const out = []; for (const p of parts) { const a = findAnswer(p); if (a && a.id === 'call911') return []; if (a && !out.some(o => o.id === a.id || o.t === a.t || o.a[0][1] === a.a[0][1])) out.push(a); }
  const rank = a => { const i = NEEDRANK.findIndex(r => r.test(a.t)); return i < 0 ? 9 : i; }; return out.length < 2 ? [] : out.sort((a, b) => rank(a) - rank(b)).slice(0, 4);
}
function rowFor(r, i) {
  const d = r.doc; const sub = d.type === 'menu' ? `${diningLoc(d.loc).name} · ${d.meal}${(() => { const h = mealHours(d.loc, d.meal); return h ? ' · ' + L.fmtTime(h.open) + '–' + L.fmtTime(h.close) : ''; })()}` : d.type === 'course' ? (d.text || '').slice(0, 80) : (d.text || '').slice(0, 90);
  const u = docHref(d); return `${u ? `<a class="wrow srow" href="${esc(u)}">` : `<button type="button" class="wrow srow" data-sr="${i}">`}<span class="wk ${d.urgent ? 'k-apply-soon' : d.food ? 'k-free-and-yours' : 'k-try-this-week'}">${esc(TYPELBL[d.type] || d.type)}</span><span class="hmain"><b>${esc(d.title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span>${ic('chevron')}${u ? '</a>' : '</button>'}`;
}
// Ask Slug: the first steps, cost and contact come from the guide or resource the answer points to, never written by hand here
const askRef = ans => { for (const [, u] of ans.a.slice(0, 1)) { const [k, id] = String(u).split('/'); if (k === 'sos' && id) { const s = SURV.find(x => x.id === id); if (s) return { s }; } if (k === 'r' && byId[id]) return { r: byId[id] }; } return {}; };
function askSteps(ans) { const { s, r } = askRef(ans); if (s) return `<ol class="asks">${s.now.slice(0, 3).map(x => `<li>${esc(x)}</li>`).join('')}</ol>`; return r ? `<p class="askhow"><b>How:</b> ${esc(r.h)}</p>` : ''; }
function askFacts(ans) { const { s, r } = askRef(ans); const o = s && (s.options || [])[0]; const f = o ? [['Who can help', o.name], ['Cost', o.cost], ['Who qualifies', o.elig], ['Hours', o.hours], ['Where', o.where]] : r ? [['Cost', TYPES[r.$]?.[0]]] : []; const u = o ? o.url : r ? r.u : null; const l = f.filter(x => x[1]);
  return l.length ? `<dl class="kv askf">${l.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl><p class="mut small">${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(SS1.go(u))}</a>. ` : ''}Checked ${esc(fmtChecked((s && s.checked) || (r && r.ck) || '2026-12-26'))}. Confirm before you go.</p>` : ''; }
let lastResults = [];
/* Reading by meaning (mean.js). It loads the first time someone touches search, runs on this device and sends nothing.
   Exact rules still go first when they agree. When they don't, the meaning wins if it's sure. */
const CRON = .45, SOFT0 = .12, MEANON = .3, MEANSET = .45; let meanWait = null; const loadMean = () => window.SSMean ? Promise.resolve() : meanWait = meanWait || loadScript('mean.js').catch(() => { meanWait = null; });
let mentWait = null, MENT = null; const loadMent = () => window.SSMentor ? Promise.resolve() : mentWait = mentWait || loadScript('mentor.js').catch(() => { mentWait = null; }), ment = () => MENT = MENT || (window.SSMentor && window.SSMentor.make({ esc, store, go, toast, root: () => $('v-more'), profile: () => profile, share: (u, t, d) => shareThing(t, u, d) }));
const HURT_RE = /\b(blood|bleed\w*|unconscious|trapped|crushed|stabbed|shot (me|him|her|at)|drown(ed|ing)? (at|in) the|attacked|threaten\w*|weapon|knife|gun|poison\w*|swallowed|overdos\w*|edibles|faint\w*|collapsed|seizure|burn(ed|t) (my|me|his|her)|hit by|cant (move|feel) my|stalk\w*|following me|broke into)\b/i; const KEEP = /^(b-x-|microwave|keys|i-microwave|i-keys|call911|stranded|friendhelp|commuter|misseddate|n-empire|n-warm|n-k17|n-lostfound|n-titleix|n-reserve|n-mockint|n-k17|n-hotspot|n-radio|n-klap|n-kmov|n-klow|overdose|friendcrisis|followed|alcohol|walk|word|b-word|dm-|n-drm|n-dreamq|tour|b-hoop|b-lastbus|b-ride|b-libhours|b-waitlist|b-drop|b-pnp|b-touched|b-eatworry|b-heavy|b-use|b-rentscam|b-fellthru)/;
function byMeaning(q, ans, others) {
  const m = window.SSMean && window.SSMean.read(q); if (!m || !m.top.length) return null; const [x, y] = m.top, links = (ans ? ans.a.slice(0, 3).map(l => l[1]) : []).concat(others || []);
  const agree = links.some(u => window.SSMean.fits(x.id, u) || (y.p > .15 && window.SSMean.fits(y.id, u))); return { m, x, y, agree, alts: m.top.filter(t => t.id !== x.id && t.p > .1).slice(0, 2) };
}
/* straight answers: the real places and today's hours where we have them, right in the search */
function campusBox(k) {
  const pl = c => (GEO ? GEO.places : []).filter(p => p.c === c), li = l => `<ul class="cbx">${l.map(([t, d, u]) => `<li>${u ? `<a href="${/^http/.test(u) ? esc(u) : '#' + esc(u)}"${/^http/.test(u) ? ' target="_blank" rel="noopener"' : ''}><b>${esc(t)}</b></a>` : `<b>${esc(t)}</b>`}${d ? ` <span>${esc(d)}</span>` : ''}</li>`).join('')}</ul>`, LB = LIVE.library, lib = LB && liveFresh('library') ? (LB.locations || []).slice(0, 2).map(l => [l.name, 'Today: ' + (l.today || 'closed'), LB.source || 'https://library.ucsc.edu/hours']) : [['The libraries', 'Hours change a lot. Check today’s', 'https://library.ucsc.edu/hours']];
  const near = (c, t) => `<div class="row wrapx"><a class="btn small gold" href="#near/${c}">${t}</a><a class="btn small ghost" href="#map/${c}">See them on the map</a></div>`, box = (t, h, n) => `<section class="cbox" aria-label="${esc(t)}"><h3>${esc(t)}</h3>${h}${n ? `<p class="mut small">${esc(n)}</p>` : ''}</section>`;
  if (k === 'open') { const H = hoursList().filter(x => x.st.state === 'open' && !/line|phone/i.test(x.h.t + x.h.where)).slice(0, 6).map(({ h, st }) => [h.t, st.until ? 'usually until ' + L.fmtTime(st.until) : 'listed as 24/7', h.u]), st = diningState(), on = (DINING.locations || []).filter(l => (l.hours || []).some(h => h.days.includes(L.laNow().dow) && openNow(h))).slice(0, 5).map(l => [l.name, 'usually open now', 'food']); return box('Right now', li([...lib, ...(st.regular ? on : [['Dining', 'special hours or closed for ' + st.why, DINING.hoursUrl]]), ...H]), 'Only the library line is today’s posted hours. The rest are usual hours, so check before a long walk.'); }
  if (k === 'micro') return box('Where they are', li(pl('micro').map(p => [p.n, p.d])), 'From UCSC’s own room listings. Lounges can be reserved.');
  if (k === 'print') return box('Closest printers', li(pl('print').slice(0, 5).map(p => [p.n, p.d])) + near('print', 'Nearest to me'), '');
  if (k === 'late') return box('Open late', li([...SG.spots.filter(x => /24/.test(x.h || '')).slice(0, 4).map(x => [x.n, x.h + '. ' + x.d, x.u]), ...SG.spots.filter(x => x.tags.includes('late') && !/24/.test(x.h || '')).slice(0, 2).map(x => [x.n, x.h || x.d, x.u]), ...lib]), 'Posted hours from official pages. Labs can close for classes or breaks, so have a second choice.');
  if (k === 'water') return box('Find the closest', `<p>${pl('water').length} taps and bottle fillers are on the map.</p>` + near('water', 'Nearest to me'), 'It asks for your location once and doesn’t keep it.');
  if (k === 'wc') return box('Find the closest', `<p>The map has the ${pl('wc').length} all-gender restrooms UCSC lists. It doesn’t publish the rest.</p>` + near('wc', 'Nearest to me'), 'It asks for your location once and doesn’t keep it.');
  if (k === 'door') return box('Which building or room?', `<form class="row" id="cbDoor" autocomplete="off"><label class="sr" for="cbD">Building or room</label><input id="cbD" class="field" placeholder="E2 180, Thimann Lecture Hall 3"><button class="btn gold">Show me</button></form>`, `I know ${pl('door').length} accessible entrances from UCSC’s own map. Your room number is in MyUCSC.`);
  if (k === 'park') return box('Before you park', li([['Read the sign at the lot first', 'It wins over any app, including this one'], ['Check your exact time', 'I’ll show which lots need a permit then', 'parking'], ['No permit?', 'Some lots take mobile pay. Put your plate in correctly', 'parking'], ['Got a ticket anyway?', 'You can appeal, and there’s a deadline', 'search/' + encodeURIComponent('parking ticket')]]), 'I can’t promise you won’t get a ticket.');
  return '';
}
function renderSearch(q0) {
  if (!window.SSMean && !renderSearch.skip) { const h = location.hash, go1 = () => { if (location.hash === h && exState.tab === 'search') { renderSearch.skip = true; try { renderSearch(q0); } finally { renderSearch.skip = false; } } }; const pq = window.SSMentor && (window.SSMentor.of(q0, '') || window.SSMentor.kind(q0)); const quick = !!pq || CRISIS_RE.test(q0) && !L.justSaying(q0) || L.detectIntent(q0).selfharm || L.detectIntent(q0).urgent || !!(FT.answer(q0) || {}).s; if (!quick) { let done = false; const fin = () => { if (!done) { done = true; go1(); } }; Promise.all([loadMean(), loadMent()]).then(() => { const late = done; fin(); if (late && (scrollY < 120 || window.SSMean && window.SSMean.read(q0).cr > SOFT0) && $('gsq') && $('gsq').value === q0) go1(); }); setTimeout(fin, 1800); $('exBody').innerHTML = '<p class="mut" role="status">One second…</p>'; return; } Promise.all([loadMean(), loadMent()]).then(() => { if (window.SSMean) go1(); }); }
  const sp = CODE_RE.test(q0) ? { q: q0 } : spell(q0), q = sp.q;
  const b = $('exBody'); const out = L.searchDocs(searchDocs(), /\bbroke\b/i.test(q) && !/laptop|computer|phone|car|bike|heater|sink|door|window|screen|charger|glasses|tooth|bone|arm|leg/i.test(q) ? q.replace(/\bbroke\b/ig, 'money food') : q, { limit: 30 }); const intent = out.intent; const mrd = window.SSMean ? window.SSMean.read(q0) : { cr: 0, top: [] }, fine = L.justSaying(q0), mcr = L.norm(q0).split(' ').length < 3 || fine ? Math.min(mrd.cr, .3) : mrd.cr, /* two words aren't enough to guess danger; the written rules still catch the clear ones */ calm = window.SSMean && intent.selfharm && mcr < .08 && mrd.top[0] && mrd.top[0].p > .5 && !/myself|my life|alive/.test(q0.toLowerCase()), heavy = calm || mcr > CRON && mcr <= .8 && mrd.top[0] && (mrd.top[0].p > .6 || mrd.top[0].p > .3 && /^(sad|lonely|stressed|sleep|behindwork|failing|roommate|counseling|impostor|leavecollege|familyemergency|substance|motivation)$/.test(mrd.top[0].id)); if (!fine && CRISIS_RE.test(q0)) intent.selfharm = true; /* never wait for the model on the plain ones */ if (calm && !CRISIS_RE.test(q0)) intent.selfharm = intent.urgent = false; if (mcr > CRON && !heavy && !CODE_RE.test(q0) && (FT.answer(q) || {}).id !== 'call911') intent.selfharm = true; /* heavy but not clearly danger: the numbers go on top and the real answer stays */ if (intent.selfharm) intent.urgent = true; let results = out.results;
  if (CODE_RE.test(q)) { const ALIAS = { PSYCH: 'PSYC', BIO: 'BIOL', CS: 'CSE', COMPSCI: 'CSE', STATS: 'STAT', PHYSICS: 'PHYS', SOC: 'SOCY', HIST: 'HIS', ECO: 'ECON', CHEMISTRY: 'CHEM' }; let code = normCode(q); const dp = code.split(' '); if (!courseBy[code] && ALIAS[dp[0]]) code = ALIAS[dp[0]] + ' ' + dp[1]; const c = courseBy[code]; results = [{ doc: c ? { type: 'course', id: c.code, title: c.code + ' ' + c.title, text: c.desc || '' } : { type: 'action', id: 'cls', title: 'Open the class page for ' + code, text: 'Official info, free help and class groups', go: 'class/' + codeSlug(code) }, score: 999 }, ...results.filter(r => r.doc.id !== code)]; }
  const pi = FINDER && !intent.urgent && !/^(call911|overdose|friendcrisis|followed)$/.test((FT.answer(q) || {}).id || '') && !CODE_RE.test(q) && !(/\bcourse\b/i.test(q) && !/golf/i.test(q)) ? PARK.placeIntent(q, FINDER) : null; if (pi) results = [{ doc: { type: 'action', id: 'place', ...pi }, score: 998 }, ...results.filter(r => r.doc.go !== pi.go && !(r.doc.id === 'parking' && /^parking/.test(pi.go)))];
  // about someone else? then the answer for helping them comes first, with the crisis numbers still on top
  const other = intent.selfharm && /friend|roommate|someone|somebody|classmate|sister|brother|boyfriend|girlfriend|\b(he|she|they)\b/i.test(q) && /^(overdose|friendcrisis)$/.test((FT.answer(q) || {}).id || ''); if (other) intent.selfharm = false;
  if (intent.selfharm && !(results[0] && results[0].doc.id === 'crisis')) { const cr = searchDocs().find(d => d.id === 'crisis'); results = [{ doc: cr, score: 999 }, ...results.filter(r => r.doc !== cr)]; }
  if (fine) results = results.filter(r => r.doc.id !== 'crisis'); // it was schoolwork or a saying. The quiet 988 line stays
  const wantsClass = /\b(class|classes|course|courses|units|ge|elective|electives|major|prereq\w*|professor)\b/i.test(q); if (!wantsClass && !CODE_RE.test(q0) && results.some(r => r.doc.type !== 'course')) results = results.filter(r => r.doc.type !== 'course'); // someone asking for food doesn't want a class about food
  RQ.add(q0, intent.urgent || intent.selfharm);
  if (intent.selfharm) results = results.filter(r => r.doc.id === 'crisis' || /^(caps|letstalk|mental-health-crisis-now|need-to-talk-not-crisis|struggling-late-at-night)$/.test(r.doc.id)).slice(0, 4); // nothing unrelated under a crisis answer
  let needs = CODE_RE.test(q0) || intent.selfharm || intent.urgent ? [] : manyNeeds(q);
  let clar = needs.length > 1 ? null : !CODE_RE.test(q0) && !intent.selfharm && !intent.urgent ? window.SSIntent.ask(q) : null;
  const ANSWER_FIRST = /^(b-x-|call911|dm-s-|b-print3d|b-crutch|b-headache|b-pticket|injury|fix|interview|laptop|walk|keys|pantryfirst)/;
  const ans1 = CODE_RE.test(q) || intent.selfharm ? null : findAnswer(q), ans0 = fine && ans1 && /^(call911|overdose|friendcrisis)$/.test(ans1.id) ? null : ans1; // A short, exact ask ("adobe", "resume", "burger") goes straight to that thing. A general reading only wins when they described a situation.
  const r0 = results[0] && results[0].doc, qw = L.norm(q).split(' ').filter(x => x.length > 2 && !/^(the|and|for|get|how|where|can|need|want|find|does|have|with|some|any|are|there|campus|ucsc|student|free|borrow|good|near)$/.test(x));
  const direct = ans0 && /^i-(?!date)/.test(ans0.id) && !ans0.s && r0 && !['course', 'place', 'story'].includes(r0.type) && qw.length && qw.length <= 2 && ((['menu', 'dining'].includes(r0.type) && ans0.id === 'i-dish') || (['resource', 'perk', 'feature'].includes(r0.type) && qw.every(x => (' ' + L.norm(r0.title)).includes(' ' + x))));
  let ans = ans0 && !direct && !(pi && !ANSWER_FIRST.test(ans0.id)) && !(!(ans0.score >= 2.5) && !(/^b-ge/.test(ans0.id) && /require|need|left|fulfil|satisf|count/i.test(q)) && results[0] && results[0].doc.type === 'course' && /\b(class(es)? (about|on|in|for)|courses?|ge|units|take a class|easy class(es)?)\b/i.test(q)) ? ans0 : null; if (ans && pi) results = results.slice(1); if (ans && /^(dm|b-x)-/.test(ans.id)) { if (/^dm-/.test(ans.id) || ans.s || needs.length < 2) needs = []; clar = null; }
  let alts = [], unsure = false, blank = false; if (!CODE_RE.test(q) && !intent.selfharm && !(ans && KEEP.test(ans.id) && !(/^b-(rentscam|drop|waitlist|pnp)/.test(ans.id) && mrd.top[0] && mrd.top[0].p > .55))) { const exactF = FT.list.find(f => L.norm(f.n) === L.norm(q0)), one = L.norm(q).split(' ').length === 1, bm = byMeaning(q0, ans, [...(pi ? [pi.go] : []), ...(!ans && direct && results[0] ? [docHref(results[0].doc).slice(1)] : []), ...needs.map(n => n.a[0][1]), ...(clar ? clar.a.map(c => c[1]) : [])]);
    if (bm && !exactF && !(one && (ans || clar || direct))) { const nw = L.norm(q).split(' ').filter(w => w && !/^(a|an|the|i|im|my|me|is|are|do|does|for|to|in|on|of|and|where|how|what|can|get|find|need|want|free|campus|ucsc|closest|near|nearest|with|class|course)$/.test(w)), t0 = results[0] && results[0].doc, hitT = t0 && nw.length && nw.every(w => (' ' + L.norm(t0.title + ' ' + (t0.kw || ''))).includes(' ' + w.slice(0, Math.max(4, w.length - 1)))), keep = nw.length <= 2 && (ans || hitT || pi) || nw.length <= 4 && hitT && !ans || !ans && t0 && t0.type === 'course' && /\b(class|classes|course|courses)\b/i.test(q) && (hitT || nw.length < 3);
      const have = ans || needs.length > 1 || clar || pi || direct, food = results[0] && ['menu', 'dining'].includes(results[0].doc.type) && !ans; if (!bm.agree && !(bm.x.id === 'danger' && (bm.x.p < .5 || /drill|movie|show|game|song|essay|class|history|insurance|playlist|mixtape|music|album|beat\b|outfit|drip|sale|pit\b|major|career/i.test(q))) && !(ans && (/^b-(bm-|bacademy|advisertalk)/.test(ans.id) || ans.id === 'b-classhelp' && /\b(architecture|algebra|physics|calc\w*|stats|chem\w*)\b/i.test(q))) && !(keep && (hitT || nw.length < 2 || bm.x.p < .95)) && !(food && /^(foodnow|dining|mealplan)$/.test(bm.x.id)) && bm.x.p > (!have ? .1 : ans && /^(lostfeel|gap|b-classhelp|b-undecided|i-gap|i-lost)$/.test(ans.id) ? .25 : ans && !/^(b|i|c|n)-/.test(ans.id) ? (n => n < 6 ? .97 : n < 7 ? .86 : .6)(L.norm(q).split(' ').length) : ans && /^n-/.test(ans.id) ? (L.norm(q).split(' ').length < 7 ? .9 : .6) : ans && /^i-/.test(ans.id) && ans.score >= 4 && L.norm(q).split(' ').length < 8 ? .9 : ans && (/^b-/.test(ans.id) || /^i-/.test(ans.id) && ans.score >= 3) ? MEANSET : MEANON)) { needs = []; clar = null; const near = bm.m.top.filter(t => t.p > .05); /* not sure? Ask, instead of a confident wrong answer */ if (bm.x.p < .13) { ans = null; blank = !(results[0] && results[0].score > 60 && hitT); } else if (bm.x.p < .32 && near.length > 1) { ans = null; clar = { t: 'I want to get this right. Which is closest?', a: near.map(t => [window.SSMean.title(t.id), window.SSMean.answer(t.id).a[0][1]]).concat([['None of these', 'help/lost']]) }; } else { ans = window.SSMean.answer(bm.x.id); unsure = bm.x.p < .28; } } if (bm.x.p < .6) alts = bm.alts.filter(t => !(ans && ans.a.slice(0, 1).some(l => window.SSMean.fits(t.id, l[1])))); } }
  // a real plan for the big ones, and a straight answer for campus questions
  const quiet = CODE_RE.test(q) || intent.selfharm || intent.urgent && !heavy, MT = !quiet && window.SSMentor, top1 = MT && mrd.top[0], pl0 = MT && MT.of(q0, ''), plan = MT && (needs.length < 2 || pl0 && pl0.strong && L.norm(q0).split(' ').length < 12) && !(ans && /^(b-x-|call911|stranded|friendhelp|overdose|friendcrisis|followed|alcohol|walk|dm-|b-touched|b-eatworry|b-heavy|b-use)/.test(ans.id)) ? MT.of(q0, top1 && top1.p > .5 ? top1.id : '') : null, where = MT && !(plan && plan.strong) && !(ans && /^dm-s-/.test(ans.id)) ? MT.kind(q0) : '';
  if (plan && plan.strong && !(ans && /^dm-/.test(ans.id))) { needs = []; ans = { id: 'm-' + plan.p.id, t: plan.p.t, say: plan.p.say, a: [['See the whole plan', 'do/' + plan.p.id], ...(ans ? ans.a.filter(x => x[1] !== 'do/' + plan.p.id).slice(0, 2) : [])] }; clar = null; }
  const mild = heavy && plan && plan.strong && mcr < .8 && !/\b(die|dying|dead|death|kill|hurt|harm|disappear|gone|anymore|alive|point|end it|ending|give up|giving up|hopeless|worthless|burden|hate myself|cut)/i.test(q0); // the numbers stay on the page, just quieter
  { const seen = new Set(ans ? ans.a.map(x => x[1]) : []); results = results.filter(r => { const g = r.doc.go || (r.doc.type === 'situation' ? 'sos/' + r.doc.id : r.doc.type === 'resource' ? 'r/' + r.doc.id : r.doc.type + r.doc.id); if (seen.has(g)) return false; seen.add(g); return true; }); }
  if (ans) results = [{ doc: { type: 'action', id: 'ans-' + ans.id, title: ans.t, text: ans.say, go: ans.a[0][1], ans }, score: 1000 }, ...(ans.id === 'walk' ? results.filter(r => ['place', 'feature'].includes(r.doc.type)).slice(0, 5) : results)];
  const exact = !intent.selfharm && FT.list.find(f => L.norm(f.n) === L.norm(q0)); if (exact && !ans) results = [{ doc: { type: 'feature', id: exact.id, title: exact.n, text: exact.d, go: exact.go }, score: 1001 }, ...results.filter(r => r.doc.go !== exact.go)];
  if (ans && results.length > 2) { const mx = Math.max(...results.slice(1).map(r => r.score || 0)); results = [results[0], ...results.slice(1).filter(r => (r.score || 0) >= mx * 0.55).slice(0, 6)]; } // next to a real answer, only show close matches
  // a word I've never seen: say so, and don't dress a guess up as an answer
  const lostq = blank && !intent.urgent && !heavy && !pi && !(plan && plan.strong) && !CODE_RE.test(q) || !intent.urgent && !heavy && !clar && needs.length < 2 && !pi && !(plan && plan.strong) && (unsure || !ans) && !CODE_RE.test(q) && !/\b[a-z]{2,4} ?\d{1,3}[a-z]?\b/i.test(q) && noClue(q); if (lostq) { ans = null; unsure = false; results = results.filter(r => r.score < 1000 && !String(r.doc.id).startsWith('ans-')).slice(0, 3); }
  lastResults = results;
  const top = results[0];
  const sure = !top || top.score >= 900 || CODE_RE.test(q) || (w => { const t = ' ' + L.norm(top.doc.title + ' ' + (top.doc.kw || '')) + ' '; return w.length && w.filter(x => t.includes(x.slice(0, Math.max(4, x.length - 2)))).length >= w.length / 2; })(L.norm(q).split(' ').filter(x => x.length > 3 && !/^(what|where|when|have|need|want|with|this|that|there|from|does|about|help|find|some|really|like|your|can't|cant|dont|know|just|they|going|gonna|please)$/.test(x))); // half the real words must be in the title or keywords
  const foodNoMenu = intent.food && !pi && !ans && !results.some(r => r.doc.type === 'menu');
  const dineRows = foodNoMenu ? (DINING.locations || []).slice(0, 6) : [];
  b.innerHTML = `<form class="paybox" id="gsForm" role="search" autocomplete="off"><label class="sr" for="gsq">Search Slug Secrets</label><input id="gsq" class="field" type="search" value="${esc(q0)}" placeholder="Ask Slug anything"><button class="btn gold" type="submit">Search</button></form>
  ${sp.changed ? `<p class="mut small">Showing results for <b>${esc(q)}</b>.</p>` : ''}
  ${intent.urgent || heavy && !mild ? `<div class="crisis mini"><b>If you might hurt yourself or someone else, or you’re in danger, reach out now.</b> <a class="btn small" href="tel:+18314592628">${ic('phone')} CAPS 24/7</a> <a class="btn small" href="tel:988">${ic('phone')} 988</a> <a class="btn small" href="tel:911">${ic('phone')} 911</a></div>` : ''}
  ${!intent.urgent && !heavy && !(ans && /^(call911|b-x-(fire|breakin|excoming|quake|headhit|drugged|hurtbad|seeing))$/.test(ans.id)) && HURT_RE.test(q0) ? '<p class="softc">If someone’s hurt or in danger, call <a href="tel:911">911</a> first.</p>' : ''}
  ${!intent.urgent && (!heavy || mild) && (fine || mcr > SOFT0) ? '<p class="softc">If this is heavier than it sounds, you can call or text <a href="tel:988">988</a> any hour. You don’t need the right words.</p>' : ''}
  ${unsure ? '<p class="lbl">I’m not sure I got that. This is my best guess.</p>' : ''}${where ? campusBox(where) : ''}
  ${needs.length > 1 ? `<div class="best ans many"><div class="askh">${slug('slug ask-slug', '', 'care')}<span>That’s a lot at once. Take it in this order.</span></div><ol class="needs">${needs.map(n => `<li><h2>${esc(n.t)}</h2><p>${esc(n.say)}</p>${MORE.btns(n.a.slice(0, 1))}</li>`).join('')}</ol><p class="mut">Too much to juggle? Slug Support can help with all of it in one conversation. <a href="#r/slugsupport">Contact Slug Support</a></p></div>` : clar ? `<div class="best ans clar"><div class="askh">${slug('slug ask-slug', '', 'look')}<span>Quick question</span><span class="wk sr">Answer</span></div><h2>${esc(clar.t)}</h2><div class="clarg">${clar.a.map(([t, u]) => `<a class="btn ghost" href="${/^(tel:|https?:)/.test(u) ? esc(u) : '#' + esc(u)}">${esc(t)}</a>`).join('')}</div></div>` : lostq ? `<div class="best ans"><div class="askh">${slug('slug ask-slug', '', 'look')}<span class="wk sr">Answer</span></div><h2>I don’t have a page on that</h2><p>I don’t know that one, so I won’t guess. Say it another way, or ask a person at a library desk.</p>${MORE.btns([['Something to do', 'spin'], ['See everything', 'all']])}</div>` : ans ? `<div class="best ans">${ans.id === 'call911' ? '<span class="wk sr">Answer</span>' : `<div class="askh">${slug('slug ask-slug', '', ans.s ? 'care' : '')}<span>Here’s what I’d do</span><span class="wk sr">Answer</span></div>`}<h2>${esc(ans.t)}</h2><p>${esc(ans.say)}</p>${MORE.btns(ans.a.slice(0, 1).map(([t, u]) => [t, u]))}${plan && !(ans.drm || ans.cg) && ment() ? ment().body(plan.p) : ''}${ans.cg ? `<div id="cgBox" data-k="${esc(ans.id + (ans.cg.w || ''))}" aria-live="polite"><p class="mut">Getting your steps…</p></div>` : ''}${ans.drm ? '<div id="drBox" aria-live="polite"><p class="mut">Getting the plan…</p></div>' : ''}${ans.a.length > 1 ? `<p class="lbl orl">Or try</p>${MORE.btns(ans.a.slice(1, 4).map(([t, u]) => [t, u])).replace(/btn (small )?gold/g, 'btn $1ghost')}` : ''}${alts.length ? `<p class="mut altq">Or did you mean ${alts.map(t => `<a href="#${esc(window.SSMean.answer(t.id).a[0][1])}">${esc(window.SSMean.title(t.id))}</a>`).join(' or ')}?</p>` : ''}${plan && !(ans.drm || ans.cg) ? '' : (st => st ? `<details class="fold anss"${innerWidth >= 900 ? ' open' : ''}><summary>Steps, cost and hours</summary>${st}</details>` : '')(askSteps(ans) + askFacts(ans))}</div>${(plan && plan.strong ? [] : FT.also(q, ans)).slice(0, 1).map(x => `<div class="best ans second"><p class="lbl">You also mentioned</p><h3>${esc(x.t)}</h3><p>${esc(x.say)}</p>${MORE.btns(x.a.slice(0, 2))}</div>`).join('')}` : top ? `<p class="lbl">${sure || where ? 'Best match' : 'I’m not sure I got that. This is the closest I have.'}</p>${docHref(top.doc) ? `<a class="best" href="${esc(docHref(top.doc))}">` : '<div class="best" data-sr="0">'}<span class="wk ${top.doc.food ? 'k-free-and-yours' : 'k-try-this-week'}">${esc(TYPELBL[top.doc.type])}</span><h2>${esc(top.doc.title)}</h2><p>${esc(top.doc.type === 'menu' ? diningLoc(top.doc.loc).name + ' · ' + top.doc.meal + ' · today' : top.doc.text || '')}</p>${docHref(top.doc) ? `<span class="fcta">Open ${ic('chevron')}</span></a>` : `<button type="button" class="fcta" data-sr="0">Open ${ic('chevron')}</button></div>`}` : `<div class="empty2 slim">${slug('slug es-slug', '', q ? 'look' : '')}<p><b>${q ? `I don’t have a page for “${esc(q)}” yet.` : 'What’s going on?'}</b> Try saying it another way, like “I need a job” or “free food”. Or pick one of these:</p></div><div class="panel flist two">${['everyday', 'first', 'sos', 'secrets', 'friends', 'admin'].map(i => MORE.frow(FT.byId[i])).join('')}</div><div class="panel"><p><b>Want a real person?</b> Slug Support can help with almost anything, and will tell you who to ask if they can’t.</p>${MORE.btns([['Slug Support', 'r/slugsupport'], ['See everything', 'all']])}</div>`}
  ${foodNoMenu && !clar ? `<div class="panel note2"><p><b>${menuToday() ? `“${esc(q)}” isn’t on today’s posted menus.` : esc(menuWhy())}</b></p><div class="row"><button type="button" class="btn small gold" data-to="food">Food at UCSC</button><a class="btn ghost small" href="${esc(DINING.hoursUrl)}" target="_blank" rel="noopener">Official hours ${ic('ext')}</a></div></div>${menuToday() ? '' : foodAltHTML()}` : ''}
  ${results.length > 1 ? `${ans || clar ? '' : `<p class="lbl">Other options</p><div class="panel wlist">${results.slice(1, 4).map((r, i) => rowFor(r, i + 1)).join('')}</div>`}${(rest => rest.length ? `<details class="fold more"><summary>Show ${rest.length} more result${rest.length === 1 ? '' : 's'}</summary><div class="panel wlist">${rest.map(([r, i]) => rowFor(r, i)).join('')}</div></details>` : '')(results.map((r, i) => [r, i]).slice(ans || clar ? 1 : 4, 16))}` : ''}`;
  if (!ans && !top && !clar && !intent.urgent) { if (renderSearch.miss !== q) { renderSearch.miss = q; STATS.searchMiss(); } if (FB) b.insertAdjacentHTML('beforeend', '<p class="mut">Think this should be here? <button type="button" class="linkbtn" data-fb="Something I couldn’t find">Tell Bereket</button></p>'); }
  if (ans && ans.cg && !clar && needs.length < 2) fillCareer(ans); if (ans && ans.drm && $('drBox')) fillDream(ans);
  if (!intent.urgent && (ans || top || needs.length)) b.insertAdjacentHTML('beforeend', '<p class="mut small srw">Not what you meant? <button type="button" class="linkbtn" id="srW">Tell me</button></p>'); if ($('srW')) $('srW').onclick = () => badSearch(q0, ans ? ans.t || '' : top ? top.doc.title : '');
  if ($('cbDoor')) $('cbDoor').onsubmit = e => { e.preventDefault(); const v = $('cbD').value.trim(), x = v && placeFor(v); if (x) go('map/at/' + PARK.slugOf(x.n)); else if (v) go('search/' + encodeURIComponent(v)); };
  attachSuggest($('gsq')); $('gsForm').onsubmit = e => { e.preventDefault(); const v = $('gsq').value.trim(); if (v) go('search/' + encodeURIComponent(v)); };
  b.onclick = e => { const x = e.target.closest('[data-sr]'); if (x && lastResults[+x.dataset.sr]) openDoc({ ...lastResults[+x.dataset.sr].doc, doc: lastResults[+x.dataset.sr].doc }); };
}

/* A wrong answer, reported by choice. Nothing is sent from here and the search is left out unless they put it in. */
function badSearch(q, got) { const txt = on => `Slug Secrets search didn’t help.\n${on ? `I typed: ${q}\n` : ''}It showed: ${got || 'nothing useful'}\nI was looking for: `; openSheet(`<p>Write what you were looking for. Your search stays out of it unless you tick the box.</p><label class="gac"><input type="checkbox" id="bsQ"> Include what I typed</label><label class="sr" for="bsT">Message</label><textarea class="field" id="bsT" rows="5">${esc(txt(false))}</textarea><div class="row"><button type="button" class="btn gold" id="bsC">Copy it</button>${FB ? '<button type="button" class="btn ghost" data-fb="Something I couldn’t find">Send feedback</button>' : ''}</div><p class="mut small">${FB ? '' : 'Sending isn’t open yet. Copy it and text it to whoever showed you this. '}Please leave out anything private.</p>`, 'Not what you meant?'); $('bsQ').onchange = e => { const t = $('bsT').value, i = t.indexOf('I was looking for: '); $('bsT').value = txt(e.target.checked) + (i > -1 ? t.slice(i + 19) : ''); }; $('bsC').onclick = () => { copy($('bsT').value, 'Copied. Thank you, this is how it gets better'); }; }

const PICS = { clubs: 'clubs', dining: 'f-bananajoes', pantry: 'cantu' }, pic = k => PICS[k] ? window.SSPhoto.gallery(PICS[k]) : '';
/* ---------- Food page ---------- */
function renderFood() {
  const b = $('exBody'); const mt = menuToday(); const L2 = DINING.locations || []; const st = diningState(); const dow = L.laNow().dow;
  const plain = l => `<div class="wrow dplain"><span class="hmain"><b>${esc(l.name)}</b></span>${l.hours_url ? `<a class="linkbtn" href="${esc(l.hours_url)}" target="_blank" rel="noopener">Hours ${ic('ext')}</a>` : ''}<span class="dgo">${dirLink(l)}</span></div>`;
  const rowLoc = l => { const mealsToday = (l.hours || []).filter(h => h.days.includes(dow)); const on = mealsToday.find(h => openNow(h)); const menu = menuFor(l.id);
    return `<article class="dloc"><div class="sotop"><b>${esc(l.name)}</b>${!st.regular ? '<span class="tag t-stale">Special hours or closed</span>' : mealsToday.length ? `<span class="tag ${on ? 't-free' : 't-cost'}">${on ? 'Usually open now: ' + esc(on.meal) : 'Usually closed now'}</span>` : (l.hours || []).length ? '<span class="tag t-cost">Usually closed today</span>' : '<span class="tag t-cost">Check hours</span>'}</div>
      ${st.regular && mealsToday.length ? `<p class="small mut">Usual hours today: ${mealsToday.map(h => esc(h.meal) + ' ' + L.fmtTime(h.open) + '–' + L.fmtTime(h.close)).join(' · ')}</p>` : ''}
      <div class="row"><button type="button" class="${menu ? 'btn small gold' : 'linkbtn'}" data-menu="${esc(l.id)}">${menu ? 'See today’s menu' : 'Menu'}</button>${l.hours_url ? `<a class="linkbtn" href="${esc(l.hours_url)}" target="_blank" rel="noopener">Hours ${ic('ext')}</a>` : ''}${dirLink(l)}</div></article>`; };
  b.innerHTML = `  <form class="paybox" id="fdForm" role="search" autocomplete="off"><label class="sr" for="fdq">Search food</label><input id="fdq" class="field" type="search" placeholder="Pizza, burger, vegan, breakfast…"><button class="btn gold" type="submit">Find</button></form>
  ${mt && mt.locations.length ? '' : `<p class="note"><b>${esc(menuWhy())}</b> <a href="${esc(DINING.hoursUrl)}" target="_blank" rel="noopener">Check official dining hours</a>.</p>${foodAltHTML()}`}
  ${pic('dining')}
  <section class="csec"><h3>Dining locations ${liveStamp('dining')}</h3>${st.regular ? `<div class="dgrid">${L2.map(rowLoc).join('')}</div>` : `<p class="mut">Special hours or closed for ${esc(st.why)}. Check before you walk over.</p><div class="panel wlist">${L2.map(plain).join('')}</div>`}</section>
  <section class="csec"><h3>Free food</h3>${pic('pantry')}<div class="panel wlist">${['hungry-midnight-dining-closed'].filter(id => (D.survival || []).some(s => s.id === id)).map(id => `<button type="button" class="wrow" data-to="sos/${id}"><span class="wk k-apply-soon">24/7</span><span class="hmain"><b>Hungry and dining is closed?</b><small>Cantú Center outdoor pantry and other options</small></span>${ic('chevron')}</button>`).join('')}${['pantries', 'swipes', 'rfm', 'calfresh', 'popup'].filter(i => byId[i]).map(i => `<button type="button" class="wrow" data-show="${i}"><span class="hmain"><b>${esc(byId[i].t)}</b><small>${esc(short(byId[i]))}</small></span>${ic('chevron')}</button>`).join('')}</div>
    <button type="button" class="linkbtn" data-to="sos">All food help guides →</button></section>`;
  $('fdForm').onsubmit = e => { e.preventDefault(); const v = $('fdq').value.trim(); if (v) go('search/' + encodeURIComponent(v)); };
  b.querySelectorAll('.linkbtn[data-to="sos"]').forEach(x => x.onclick = () => { survCat = 'Food'; survOpen = null; go('sos'); });
  wireLinks(b);
}

/* ---------- Live at UCSC (home) ---------- */
const wIcon = t => /rain|shower|storm|drizzle/i.test(t) ? 'rain' : /cloud|fog|overcast|haze/i.test(t) ? 'cloud' : /night|clear/i.test(t) && (L.laNow().min > 1080 || L.laNow().min < 390) ? 'moon' : 'sun';
function liveHTML() {
  const cards = [];
  const W = LIVE.weather; if (W && liveFresh('weather') && W.now) cards.push(`<a class="lcard" data-c="map" href="${esc(W.source || 'https://forecast.weather.gov/')}" target="_blank" rel="noopener"><small class="lh">${ic(wIcon(W.now.short || ''))} Weather</small><b>${esc(W.now.temp)}°F</b><span>${esc(W.now.short || '')}</span>${liveStamp('weather')}</a>`);
  const Lb = LIVE.library; if (Lb && liveFresh('library') && (Lb.locations || []).length) cards.push(`<a class="lcard" data-c="classes" href="${esc(Lb.source || 'https://library.ucsc.edu/hours')}" target="_blank" rel="noopener"><small class="lh">${ic('book')} Library today</small>${Lb.locations.slice(0, 2).map(l => `<span><b>${esc(l.name.replace(/ Library/, ''))}</b> ${esc(l.today || 'Closed')}</span>`).join('')}${liveStamp('library')}</a>`);
  const mt0 = menuToday(); const mt = mt0 && mt0.locations.length ? mt0 : null; const dReg = diningState().regular; const nOpen = (DINING.locations || []).filter(l => (l.hours || []).some(h => h.days.includes(L.laNow().dow) && openNow(h))).length;
  cards.push(`<button type="button" class="lcard" data-c="food" data-to="food"><small class="lh">${ic('bowl')} Food</small><b>${mt ? 'Today’s menus' : !dReg ? 'Special hours' : (DINING.locations || []).length ? nOpen + ' usually open' : 'Where to eat'}</b><span>${mt ? 'Search any dish' : 'Hours, menus, free food'}</span>${liveStamp('dining')}</button>`);
  const G = LIVE.gym; if (G && liveFresh('gym') && G.locations) cards.push(`<a class="lcard" data-c="health" href="${esc(G.source)}" target="_blank" rel="noopener"><small class="lh">${ic('run')} Gym right now</small>${G.locations.slice(0, 2).map(l => `<span><b>${esc(l.name)}</b> ${esc(l.level)}</span>`).join('')}${liveStamp('gym')}</a>`);
  const tw = thisWeek(); cards.push(`<button type="button" class="lcard" data-c="people" data-to="week"><small class="lh">${ic('calendar')} This week</small><b>${esc((tw[0] && tw[0].t) || 'Things to do')}</b><span>${tw.length > 1 ? '+' + (tw.length - 1) + ' more this week' : 'Free and cheap ideas'}</span>${events && events.fetchedAt ? `<span class="stamp">Events updated ${esc(agoText(events.fetchedAt))}</span>` : ''}</button>`);
  const Al = LIVE.alerts; const alert = Al && liveFresh('alerts') && (Al.items || [])[0];
  const links = [['Gym crowd right now', 'https://campusrec.ucsc.edu/FacilityOccupancy'], ['Book a study room', 'https://calendar.library.ucsc.edu/spaces?lid=16577'], ['Live bus map', 'https://scmtd.com/'], ['Campus shuttles', 'https://transportation.ucsc.edu/buses-shuttles/campus-shuttles/']];
  const n = quarterNow(), lib = Lb && liveFresh('library') && (Lb.locations || [])[0], bits = [
    W && liveFresh('weather') && W.now ? ['day', wIcon(W.now.short || ''), W.now.temp + '°', (W.now.short || 'Weather').split(/ then | and |,/)[0]] : ['day', 'calendar', n && !n.before ? 'Week ' + n.week : 'My Day', n && !n.before ? 'of the quarter' : quarterLine()],
    ['food', 'bowl', mt ? 'Menus are up' : dReg && nOpen ? nOpen + ' places open' : 'Special hours', 'Food'],
    lib ? ['open', 'book', lib.today || 'Closed', 'McHenry today'] : ['open', 'clock', 'What’s open', 'Usual hours'],
    ['week', 'calendar', tw.length ? tw.length + ' thing' + (tw.length === 1 ? '' : 's') : 'Ideas', 'This week']];
  const line = `<div class="lgrid">${bits.map(([u, i, a, b]) => `<a href="#${u}" class="lb">${ic(i)}<b>${esc(a)}</b><small>${esc(b)}</small></a>`).join('')}</div>`;
  const W2 = LIVE.weather; const walert = W2 && liveFresh('weather') && (W2.alerts || [])[0];
  return `${walert ? `<a class="alertbar" href="${esc(W2.source)}" target="_blank" rel="noopener">${ic('info')} <b>Weather alert:</b> ${esc(walert.title)}</a>` : ''}${alert ? `<a class="alertbar" href="${esc(alert.url)}" target="_blank" rel="noopener">${ic('info')} <b>Campus alert:</b> ${esc(alert.title)} <span class="stamp">${esc(agoText(alert.date || Al.updated))}</span></a>` : ''}${line}<details class="fold"><summary>More details</summary><div class="lrow">${cards.join('')}</div><div class="livelinks">${links.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ${ic('ext')}</a>`).join('')}</div></details>`;
}

function runSearch(q) { go('search/' + encodeURIComponent((q || '').trim())); }

/* ---------- EXPLORE ---------- */
const MORE = window.SSMore({ D, G: GEO, F: FT, SG, L, W: window.SSWalk, ic, esc, slug, store, go, toast, openSheet, closeSheet: closeOnboard, byId, gcal, Dt, days, today, fmt, $, copy, finder: FINDER, slugOf: PARK ? PARK.slugOf : x => x, showResource, thisWeek, rowHTML, openBored,
  json: u => typeof fetch !== 'function' ? Promise.reject(new Error(u)) : fetch(u + VQ).then(r => { if (!r.ok) throw new Error(u); return r.json(); }), hoursHTML: () => hoursList().map(hoursRow).join(''), openClub: n => { exState.cq = n; exState.ccat = 'All'; go('explore/clubs'); },
  libHours: k => { const st = placeOpen({ lib: k }); return st && st.label ? st.label : 'Check library.ucsc.edu/hours'; } });
const EGGH = [['squiggle', 'Shaped like me. Red, not yellow.'], ['gpa', 'Somewhere between a 3.9 and a nap.'], ['credits', 'Where the photographers get thanked.'], ['labyrinth', 'You can’t get lost here. I did anyway.'], ['stories', 'With the goat and the trailers.'], ['why', 'At the very beginning of all this.'], ['bus', 'Waiting for the loop like everybody else.'], ['flip', 'Bother the one on Home. A lot. Fast.']];
const DISC = window.SSDiscover({ art: () => loadScript('stamps.js'), eggs: () => { const l = store.get('eggs', []); return EGGH.map(([k, hint]) => ({ k, hint, got: l.includes(k) })); }, leaflet: (...a) => leafletUp(...a), tiles: (...a) => tilesOn(...a), D, G: GEO, E: window.SS_D, L, ic, esc, slug, store, copy, toast, $, byId, fmt, Dt, shareUrl, slugOf: PARK ? PARK.slugOf : x => x, live: k => liveFresh(k) && LIVE[k] && LIVE[k].now ? LIVE[k] : null,
  uid: k => k.replace(/[^a-z0-9]/gi, ''), bucket: () => bucket, setBucket: (k, on) => { if (on) bucket[k] = 1; else delete bucket[k]; persist(); } });
const DAILY = window.SSDaily({ disc: DISC, D, G: GEO, L, W: window.SSWalk, C: window.SS_C, ic, esc, slug, store, go, toast, copy, byId, PK, FUND, Dt, days, today, fmt, $, openSheet, closeSheet: closeOnboard, rooms: MORE.rooms, byRoom: MORE.byRoom, slugOf: PARK ? PARK.slugOf : x => x, placeOpen, shareUrl, evTime, menuToday, opps: () => KIT.live(), quarterLine, ago: agoText,
  json: u => typeof fetch !== 'function' ? Promise.reject(new Error(u)) : fetch(u + VQ).then(r => { if (!r.ok) throw new Error(u); return r.json(); }), live: k => liveFresh(k) && LIVE[k] && (k !== 'weather' || LIVE[k].now) ? LIVE[k] : null, events: upcomingEvents, savedList: () => R.filter(r => saved[r.id]), marks: () => marks, profile: () => profile,
  onClose: f => { sheetClosed = f; }, save: ids => { ids.forEach(i => { saved[i] = 1; }); persist(); }, setProfile: p => { profile = { goals: [], flags: [], ...(profile || {}), ...Object.fromEntries(Object.entries(p).filter(([, v]) => v !== null)) }; persist(); } });
const KIT = window.SSKit({ fieldOf: m => (window.SS_P && (window.SS_P.list.find(x => x.id === m) || {}).f) || store.get('pfield', ''), D, L, ic, esc, slug, store, go, toast, copy, $, btns: MORE.btns, FUND, profile: () => profile, upcoming: n => upcoming(n).map(e => ({ t: e.t, a: e.a, when: fmt(e.date) })),
  road: (y, stem) => [...ROAD[y], ...(stem ? ROAD_STEM[y] : [])].map(([t, id]) => [t, id.startsWith('#clubs') ? 'explore/clubs' : id === '#help' ? 'help' : id === '#classes' ? 'explore/classes' : id === '#bucket' ? 'plan/grad' : id === '#dates' ? 'money/dates' : byId[id] ? 'r/' + id : '']) });
const planRows = () => { const s = store.get('gplan', {}), k = Object.keys(s).slice(0, 3); return k.length ? `<div class="mlane"><h3>My game plan${k.length > 1 ? 's' : ''}</h3>${k.map(x => { const [c, w] = x.split('.'), n = Object.keys(s[x].d || {}).length; return `<a class="mbar" href="#gameplan/${esc(c)}/${esc(w)}"><span>${esc(CNAME[c] || c)}</span><small>${n} done</small></a>${s[x].next ? `<p class="mut">Next: ${esc(s[x].next)}.</p>` : ''}`; }).join('')}</div>` : ''; };
let GPAPP = null; const gpage = async (id, w) => { const h = location.hash; if (!GPAPP) { $('v-more').innerHTML = '<p class="mut">Loading…</p>'; try { await loadGP(); } catch (e) { $('v-more').innerHTML = '<div class="panel"><h1>This page didn’t load</h1><p>Check your connection and try again.</p><a class="btn small ghost" href="#ready">Get career ready</a></div>'; return; } GPAPP = window.SSGame({ root: () => $('v-more'), esc, ic, store, toast, mine: myCareers }); if (location.hash !== h) return; } GPAPP(id ? decodeURIComponent(id) : id, w); };
KIT.pages.gameplan = gpage; KIT.pages.toolbox = () => gpage('box'); KIT.pages.slugs = () => gpage('slugs');
// one map library for the small maps. map.js has its own copy of this and shares window.L
let lfP = null; const leafletUp = () => window.L?.map ? Promise.resolve(window.L) : (lfP = lfP || new Promise((ok, no) => { const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'vendor/leaflet/leaflet.css'; document.head.appendChild(c); const s = document.createElement('script'); s.src = 'vendor/leaflet/leaflet.js'; s.onload = () => ok(window.L); s.onerror = () => { lfP = null; no(new Error('map library')); }; document.head.appendChild(s); }));
const tilesOn = (Lf, m) => { m.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>'); Lf.tileLayer(CFG.tileUrl || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: CFG.tileCredit || '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors' }).on('tileerror', () => { const c = m.getContainer(); if (!c.querySelector('.tileno')) c.insertAdjacentHTML('beforeend', '<p class="tileno">The map background didn’t load. The pins are still in the right place.</p>'); }).on('tileload', () => m.getContainer().querySelector('.tileno')?.remove()).addTo(m); setTimeout(() => m.invalidateSize(), 60); };
let HOAPP = null; const hoPage = async t => { const h = location.hash; if (!window.SSHousing) { $('v-more').innerHTML = '<p class="mut">Loading…</p>'; try { await Promise.all([loadScript('housing.js'), loadScript('housemap.js')]); } catch (e) { return pageFail('housing'); } if (location.hash !== h) return; } HOAPP = HOAPP || window.SSHousing({ root: () => $('v-more'), esc, ic, store, toast, now: todayISO, leaflet: leafletUp, tiles: tilesOn }); HOAPP(t); };
const pageFail = () => { $('v-more').innerHTML = '<div class="panel"><h1>This page didn’t load</h1><p>Check your connection and try again.</p><button type="button" class="btn small" onclick="location.reload()">Try again</button></div>'; };
let AHAPP = null; const ahPage = async (pg, id) => { const h = location.hash; if (!window.SSAhead || !window.SS_P) { $('v-more').innerHTML = '<p class="mut">Loading…</p>'; try { await Promise.all([loadScript('ahead.js'), loadScript('playbooks.js'), loadGP()]); } catch (e) { return pageFail(); } if (location.hash !== h) return; }
  AHAPP = AHAPP || window.SSAhead({ root: () => $('v-more'), esc, ic, store, now: todayISO, nice: OP.nice, profile: () => profile, myMajor: () => store.get('pmaj', ''), live: m => KIT.live().filter(e => { const x = OP.W[e.o.id] || {}; return e.s.due && !e.o.few && (!x.maj || /^any$/i.test(x.maj) || (m && FIT[m.f] && FIT[m.f].test(x.maj))); }).sort((a, b) => a.s.due.localeCompare(b.s.due)) }); AHAPP(pg, id); };
let DRAPP = null, LFAPP = null, NSAPP = null; const later = async (files, run, back) => { const h = location.hash; if (!window.SS_GP || !window.SS_DP || files.some(([, g]) => !window[g])) { $('v-more').innerHTML = '<p class="mut">Loading…</p>'; try { await Promise.all([...files.map(([f]) => loadScript(f)), loadGP()]); } catch (e) { return pageFail(back); } if (location.hash !== h) return; } run(); };
const crisisCard = t => CRISIS_RE.test(t) || L.detectIntent(t).selfharm ? CRISIS_HTML() : '', titleOf = u => (FT.list.find(f => f.go === u) || {}).n || (/^r\//.test(u) && byId[u.slice(2)] ? byId[u.slice(2)].t : '');
const dreamApp = () => DRAPP = DRAPP || window.SSDream({ root: () => $('v-more'), front: fr, esc, ic, store, toast, byId, go, clubs: l => l.map(n => D.clubs.find(c => c.n === n)).filter(Boolean).map(c => ({ k: c.n, p: c.d, u: c.i ? 'https://instagram.com/' + c.i : '#explore/clubs' })), crisis: crisisCard, name: titleOf, gp: id => window.SS_GP.C.find(c => c.id === id),
  into: id => { const it = (D.into || []).find(x => x.id === id); if (!it) return null; return { id, project: it.project, money: ((D.grow || {})[id] || {}).m,  res: (it.res || []).map(i => byId[i]).filter(Boolean).map(r => ({ k: r.t, p: short(r), u: '#r/' + r.id })).concat((it.gear || []).filter(g => !/audio production studio|equipment checkout|practice rooms/i.test(g.name)).map(g => ({ k: g.name, p: g.what.replace(/ \(e\.g\. [^)]*\)/g, '').split(/[;.] /)[0].replace(/[.;]$/, '') + '.' + (/^(free|\$)/i.test(g.cost || '') ? ' ' + g.cost.split(/[;.] /)[0] + '.' : ''), u: g.url }))), courses: (it.courses || []).map(c => ({ k: `${c.code}, ${c.title}`, p: c.why + (c.access ? ` (${c.access})` : ''), u: courseBy[normCode(c.code)] ? '#class/' + codeSlug(c.code) : c.url })), clubs: intoClubs(it).map(c => ({ k: c.n, p: c.d, u: c.i ? 'https://instagram.com/' + c.i : '#explore/clubs' })), who: (it.offices || []).map(o => ({ k: o.name, p: [o.contact, o.ask && `Ask: “${o.ask}”`].filter(Boolean).join('. '), u: o.url })), fund: (it.funding || []).map(f => ({ k: f.name, p: f.amount || '', u: f.url })).concat((it.fundRes || []).map(i => byId[i]).filter(Boolean).map(r => ({ k: r.t, p: r.m ? r.m.amt : '', u: '#r/' + r.id }))), perks: (it.perks || []).map(i => pkBy[i]).filter(Boolean).map(p => ({ k: p.name, p: p.student, u: '#money/perks' })) }; } });
let GAAPP = null; KIT.pages.getahead = id => later([['getahead.js', 'SSGetAhead'], ['ahead.js', 'SSAhead']], () => { GAAPP = GAAPP || window.SSGetAhead({ root: () => $('v-more'), esc, store, toast, copy, now: todayISO, nice: OP.nice, dated: datedAll, myMajor: () => store.get('pmaj', ''), again: () => GAAPP('') }); GAAPP(id); });
['do', 'afford'].forEach(p => { KIT.pages[p] = async id => { const h = location.hash; if (!window.SSMentor) { $('v-more').innerHTML = '<p class="mut">Loading…</p>'; await loadMent(); if (!window.SSMentor) return pageFail(); if (location.hash !== h) return; } p === 'do' ? ment().page(id) : ment().afford(); }; });
/* combos, build, learn, first money, radar, a day, what's possible, something to do, the UCSC experience, letters, scrapbook: sig.js */
let SGAPP = null; const SGP = 'cheat learn first1000 radar try possible spin ucsc older mylife'.split(' '), sgFiles = [['real.js', 'SS_REAL'], ['sig.js', 'SSSig'], ['deep.js', 'SS_DEEP'], ['dreamlex.js', 'SSLex'], ['dream.js', 'SSDream'], ['move.js', 'SSMove']];
const sigApp = () => SGAPP = SGAPP || window.SSSig({ root: () => $('v-more'), esc, store, toast, copy, go, byId, P: window.SSPhoto, F: fr(), D, E: window.SS_D, now: todayISO, nice: OP.nice, W: o => OP.W[o.sid || o.id] || {}, LIVE: OP.LIVE, checked: OP.full(OP.checked), opps: oppAll, crisis: crisisCard, name: titleOf, url: shareUrl, rand: Math.random, dph: id => window.SS_DR.photo(id), cats: window.SS_DR.cats, clubsFor: intoClubs, bucket: () => bucket, setBucket: (k, on) => { if (on) bucket[k] = 1; else delete bucket[k]; persist(); }, old: p => lifePage(p, ''), file: (n, t) => KIT.save(n, t, 'text/plain'), short, ics: (l, n) => KIT.ics(n, l) });
[...SGP, 'build'].forEach(p => { KIT.pages[p] = id => later(sgFiles, () => sigApp()(p, id)); });
KIT.pages.dream = id => later([['deep.js', 'SS_DEEP'], ['real.js', 'SS_REAL'], ['dream.js', 'SSDream']], () => dreamApp().page(id));
/* every date we can stand behind, in one list. Anything marked approximate stays out */
const datedAll = () => [...D.deadlines.filter(e => !e.a).map(e => ({ d: e.d, t: e.t, x: e.x, u: e.u || (e.id ? '#r/' + e.id : ''), k: e.id && /fafsa|ship|niebanck|stemdiv/.test(e.id) || /fees|FAFSA/.test(e.t) ? 'money' : 'school' })), ...KIT.live().filter(e => e.s.due && !e.o.few).map(e => ({ d: e.s.due, t: e.o.t, x: e.o.who, u: '#opps/' + e.o.k, k: 'career' })), ...(store.get('opps', { own: [] }).own || []).flatMap(o => [o.d && { d: o.d, t: o.n, x: 'From your tracker', u: '#opps/mine', k: 'mine' }, o.f && { d: o.f, t: 'Follow up: ' + o.n, x: '', u: '#opps/mine', k: 'mine' }].filter(Boolean)), ...((window.SS_NS || {}).DATES || []).filter(x => x.who || !D.deadlines.some(e => e.d === x.d)).map(x => ({ d: x.d, t: x.t, x: x.x, u: x.u, k: 'transfer' }))].filter((e, i, l) => l.findIndex(z => z.d === e.d && z.t === e.t) === i);
const lifePage = (p, id) => later([['life.js', 'SSLife'], ['nextschool.js', 'SSNextSchool']], () => { LFAPP = LFAPP || window.SSLife({ root: () => $('v-more'), esc, store, toast, copy, now: todayISO, nice: OP.nice, dated: datedAll, ics: KIT.ics }); LFAPP(p, id); }, 'help');
['life', 'stuck', 'network', 'behind', 'earn', 'firstgen', 'proof', 'calendar'].forEach(p => { KIT.pages[p] = id => lifePage(p, id); });
['transfer', 'gradschool'].forEach(p => { KIT.pages[p] = id => later([['nextschool.js', 'SSNextSchool']], () => { NSAPP = NSAPP || window.SSNextSchool({ root: () => $('v-more'), esc, ic, store, toast, copy, now: todayISO, nice: OP.nice }); NSAPP(p, id); }); });
let MVAPP = null, LTAPP = null; // doing things: move.js and letters.js, loaded only when opened
['start', 'qualify', 'comeback', 'crew', 'weekplan', 'next'].forEach(p => { KIT.pages[p] = id => later([['move.js', 'SSMove'], ['letters.js', 'SS_LT'], ['playbooks.js', 'SS_P'], ['programs.js', 'SS_PR']], () => { MVAPP = MVAPP || window.SSMove({ root: () => $('v-more'), esc, store, toast, copy, now: todayISO, nice: OP.nice, full: OP.full, go, byId, clubs: D.clubs, opps: () => OP.sort(KIT.all(), todayISO()).map(e => ({ ...e, w: OP.W[e.o.sid || e.o.id] || {}, live: OP.LIVE.includes(e.s.s) })), majors: () => window.SS_P.list.filter((m, i, l) => l.findIndex(x => x.id === m.id) === i).map(m => ({ id: m.id, n: m.n })), fits: (m, t) => { const f = ((window.SS_P.list.find(x => x.id === m) || {}).f); return !!(f && window.SS_FITS[f] && window.SS_FITS[f].test(t)); } }); MVAPP.page(p, id); }); });
const needMe = [['forme.js', 'SSForMe'], ['move.js', 'SSMove'], ['letters.js', 'SS_LT'], ['playbooks.js', 'SS_P'], ['programs.js', 'SS_PR'], ['majors.js', 'SS_MJ'], ['dreamlex.js', 'SSLex']]; let MEAPP = null; // one student's own pages: forme.js
const majorList = () => window.SS_P.list.filter((m, i, l) => l.findIndex(x => x.id === m.id) === i).map(m => ({ id: m.id, n: m.n })), fieldOfM = m => (window.SS_P.list.find(x => x.id === m) || {}).f || '', fitsM = (m, t) => { const f = fieldOfM(m); return !!(f && window.SS_FITS[f] && window.SS_FITS[f].test(t)); }, oppAll = () => OP.sort(KIT.all(), todayISO()).map(e => ({ ...e, w: OP.W[e.o.sid || e.o.id] || {}, live: OP.LIVE.includes(e.s.s) }));
const forMe = () => MEAPP = MEAPP || window.SSForMe({ root: () => $('v-more'), esc, ic, store, toast, copy, now: todayISO, nice: OP.nice, go, byId, opps: oppAll, majors: majorList, fits: fitsM, fieldOf: fieldOfM, marks: () => marks, crisis: t => CRISIS_RE.test(t) || L.detectIntent(t).selfharm, crisisCard: CRISIS_HTML, saveRes: id => { saved[id] = 1; persist(); }, knew: id => { marks[id] = 'knew'; persist(); }, savings: () => savings, shareUrl: (window.SS_CONFIG || {}).shareUrl || '',
  careerTags: () => { const f = fieldOfM(store.get('pmaj', '')), q = store.get('qual', {}); return new Set(['job', 'home', ...(q.need === 'y' ? ['money'] : []), ...(f === 'edu' ? ['teach', 'grad'] : []), ...(/^(bio|health|chem|phys|math|psych|eco|earth|neuro)$/.test(f) ? ['research', 'grad'] : []), ...(/^(soft|hard)$/.test(f) ? ['code'] : []), ...(f === 'pol' ? ['grad', 'help'] : [])]); }, dated: datedAll, datedFits: (e, v) => { const x = oppAll().find(o => o.o.t === e.t), m = x && window.SS_MV.match(x, v, t => fitsM(v.maj, t)); return !!m && (m.pile === 'match' || m.pile === 'look' && m.fit); } });
['foryou', 'ifme', 'timeline', 'use', 'savings', 'graduating', 'share', 'test'].forEach(p => { KIT.pages[p] = id => later(needMe, () => { forMe().page(p, id); if (p === 'foryou') keepFeed(); }); });
// Home shows the top few without loading all of this again. Kept a week, and a date that passed drops out by itself
const keepFeed = () => { const m = MEAPP.me(); if (!m.yr && !m.maj && !m.int.length && !m.str.length) return store.set('fyc', null); store.set('fyc', { at: todayISO(), l: MEAPP.feed(6).map(x => ({ id: x.id, t: x.t, w: x.why, u: x.u, d: x.d || '' })) }); };
let ELAPP = null; ['early', 'belong', 'talk'].forEach(p => { KIT.pages[p] = id => later([['early.js', 'SSEarly']], () => { ELAPP = ELAPP || window.SSEarly({ root: () => $('v-more'), esc, store, toast, F: fr(), clubs: D.clubs }); ELAPP[p](id); }, 'help'); });
KIT.pages.letters = id => later([['letters.js', 'SSLetters']], () => { LTAPP = LTAPP || window.SSLetters({ root: () => $('v-more'), esc, ic, store, toast, copy, now: todayISO, nice: OP.nice, go }); LTAPP(id); });
KIT.pages.housing = hoPage; KIT.pages.masters = () => ahPage('masters'); KIT.pages.ahead = () => ahPage('ahead'); KIT.pages.path = () => ahPage('path'); KIT.pages.compare = id => ahPage('compare', id);
KIT.pages.why = () => { $('v-more').innerHTML = `<article class="why"><p class="whyk">Made by a Slug</p><h1>Why I built this</h1>
  <p class="whyl">I’m a first-generation Ethiopian American college student, and I know how overwhelming this can be.</p>
  <p>Nobody hands you a map. You figure it out as you go: which office to call, which email actually matters, and what everybody else seems to know already.</p>
  <p>At UC Santa Cruz I kept finding things I wish I’d known about sooner. Free tutoring. Study rooms you can book. A camera you can borrow. They were there the whole time.</p>
  <p>So I started putting them in one place.</p>
  <h2>What I want it to feel like</h2><p>An older sibling who already knows the campus. Somebody who puts you on, saves you money, tells you who to call when it’s bad, and really wants to see you win. And who never makes you feel dumb for asking.</p>
  <h2>Who it’s for</h2><p>Every Slug. Whatever your family makes, wherever you’re from, whatever you’re carrying right now. I want you to make it here.</p>
  <p>If one page saves you a bill, a bad week, or a quarter of feeling lost, it did its job.</p>
  <p class="whys">${slug('slug why-s')}<span><b>Bereket Woldemichael</b><small>Computer Science, UC Santa Cruz</small></span></p>
  <p class="row wrapx"><a class="btn gold" href="#home">Find something good</a><button type="button" class="btn ghost" data-ab>How I check what’s in here</button></p>
  <p class="mut small">Something wrong or missing? <a href="#feedback">Tell me</a> and I’ll fix it. This site is independent. UC Santa Cruz didn’t make it or approve it.</p></article>`; $('v-more').querySelector('[data-ab]').onclick = openAbout; };
/* Feedback. Nothing leaves this page unless the student copies it, shares it or chooses to post it. */
const FBK = [['wrong', 'Something’s wrong', 'What does it say, and what’s actually true?'], ['link', 'A link’s broken', 'Which link, and what happened when you tapped it?'], ['missing', 'I couldn’t find it', 'What were you looking for?'], ['idea', 'Add this', 'What should it do, and who would it help?'], ['spot', 'A hidden spot', 'Where is it, and why is it good? Only places that are open to everyone.'], ['helped', 'This helped me', 'What did you find? It tells me what to do more of.']];
KIT.pages.feedback = k0 => { let k = FBK.some(f => f[0] === k0) ? k0 : 'wrong'; const pg = fbPage || '';
  $('v-more').innerHTML = `<article class="fbk"><div class="pagehead"><h1>Tell me what to fix</h1><p>Short and honest is perfect. You don’t have to give your name.</p></div>
  <div class="chips" role="group" aria-label="What kind?">${FBK.map(f => `<button type="button" class="chip" data-fk="${f[0]}" aria-pressed="${f[0] === k}">${f[1]}</button>`).join('')}</div>
  <label for="fkT" id="fkL" class="fkl"></label><textarea class="field" id="fkT" rows="5" maxlength="1500"></textarea>
  <label class="fkl" for="fkP">Which page? <span class="mut">(optional)</span></label><input class="field" id="fkP" maxlength="120" value="${esc(pg)}">
  <p class="mut small">Leave out names, ID numbers and anything private. Nothing is sent or saved until you choose below.</p><div id="fkW" role="status"></div>
  <div class="row wrapx">${FB ? '<button type="button" class="btn gold" id="fkF">Send it privately</button>' : ''}<button type="button" class="btn ${FB ? 'ghost' : 'gold'}" id="fkC">Copy it</button>${navigator.share ? '<button type="button" class="btn ghost" id="fkS">Share it</button>' : ''}</div>
  ${FB ? '' : '<p class="mut small">Paste it to whoever sent you the link. It gets to Bereket.</p>'}${CFG.repoUrl ? '<p class="mut small">Have a GitHub account? <button type="button" class="linkbtn" id="fkG">Post it there</button>. Anyone can read it.</p>' : ''}
  <p class="mut small">Want to help more? <a href="#test">Try the five-minute test</a>.</p></article>`;
  const T = $('fkT'), txt = () => `Slug Secrets: ${FBK.find(f => f[0] === k)[1]}\n${$('fkP').value.trim() ? 'Page: ' + $('fkP').value.trim() + '\n' : ''}\n${T.value.trim()}`, draw = () => { $('v-more').querySelectorAll('[data-fk]').forEach(b => b.setAttribute('aria-pressed', b.dataset.fk === k)); $('fkL').textContent = FBK.find(f => f[0] === k)[2]; };
  const ok = () => { const v = T.value.trim(), w = $('fkW'); if (v.length < 4) { w.innerHTML = '<p class="fkn">Write a few words first.</p>'; T.focus(); return false; } if (CRISIS_RE.test(v) || L.detectIntent(v).selfharm) { w.innerHTML = '<div class="crisis mini"><b>Please talk to a person right now, not this form.</b> <a class="btn small" href="tel:+18314592628">CAPS 24/7</a> <a class="btn small" href="tel:988">988</a> <a class="btn small" href="tel:911">911</a></div>'; return false; } if (!ok.warned && /\d[\d\s().-]{6,}\d|\S+@\S+\.\S+/.test(v)) { ok.warned = 1; w.innerHTML = '<p class="fkn">That looks like a phone number, ID or email. Take it out if it’s someone’s, then tap again.</p>'; return false; } w.innerHTML = ''; return true; };
  $('v-more').querySelectorAll('[data-fk]').forEach(b => { b.onclick = () => { k = b.dataset.fk; draw(); }; }); draw();
  $('fkC').onclick = () => ok() && copy(txt(), 'Copied. Thank you, this is how it gets better.'); if ($('fkS')) $('fkS').onclick = () => ok() && navigator.share({ text: txt() }).catch(() => {}); if ($('fkF')) $('fkF').onclick = () => openFeedback(FBK.find(f => f[0] === k)[1]);
  if ($('fkG')) $('fkG').onclick = () => ok() && window.open(CFG.repoUrl.replace(/\/$/, '') + '/issues/new?' + new URLSearchParams({ title: FBK.find(f => f[0] === k)[1] + ($('fkP').value.trim() ? ': ' + $('fkP').value.trim() : ''), body: T.value.trim() }), '_blank', 'noopener'); };
KIT.pages.photos = () => { const PH = window.SSPhoto, n = {}; PH.all.forEach(p => { (n[p.by] = n[p.by] || []).push(p); }); $('v-more').innerHTML = `<div class="pagehead"><h1>The photos</h1><p>${PH.all.length} real photos from ${Object.keys(n).length} people who shared them. Thank you. ${PH.all.filter(p => p.kind !== 'career').length} are UCSC and Santa Cruz. The other ${PH.all.filter(p => p.kind === 'career').length} show people at work somewhere else, and say so.</p></div>
  <section class="osec"><h2>Have a better one?</h2><p>I still have no photo inside Special Collections, the yoga room, the Slugworks space and about twenty more spots. You’ll keep the rights and get the credit.</p>${CFG.photoForm ? `<p><a class="btn gold" href="${esc(CFG.photoForm)}" target="_blank" rel="noopener">Send a photo ${ic('ext')}</a></p>` : '<p class="mut">Sending photos isn’t open yet. It’s coming.</p>'}
  <p class="mut small">Only send photos you took. Ask people before you photograph them, and skip anywhere closed or private.</p></section>
  <section class="osec"><h2>Who took them</h2><ul class="plain">${Object.entries(n).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])).map(([b, l]) => `<li><b>${esc(b)}</b>: ${l.map(p => `${p.page ? `<a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.f.replace(/-/g, ' '))}</a>` : esc(p.f.replace(/-/g, ' '))} (${esc(p.lic)})`).join(', ')}</li>`).join('')}</ul><p class="mut small">I resized them and removed location data. Yours and want it taken down? Use Report a mistake at the bottom of the page and it’s gone. Sculptures and murals belong to the artists who made them.</p></section>`; };
KIT.pages.nobody = () => { $('v-more').innerHTML = `<div class="pagehead"><h1>What nobody told me</h1><p>How this really works. Open the one you need.</p></div><section class="osec"><h2>Starting with no connections?</h2><p>Do these in order. Each one makes the next easier.</p><ol class="asks"><li>Go to one professor’s office hours with one question. <a href="#first/office-hours">What to say</a></li><li>Get your resume read for free. <a href="#r/resume">Career Success</a></li><li>Join one club where people do what you want to do. <a href="#explore/clubs">Find it</a></li><li>Message one Slug who graduated. <a href="#ready/messages">Copy a message</a></li><li>Take a paid spot on campus. That’s your first reference. <a href="#r/cuip">Paid internships</a></li><li>Ask for a letter from someone who’s seen you work, a month before you need it. <a href="#letters">How to ask</a></li><li>Go to one conference on someone else’s money. <a href="#money/pay">Who pays</a></li></ol></section><div class="nob">${window.SSCareer.NOBODY.map((n, i) => `<details class="msec"${i ? '' : ' open'}><summary><h2>${esc(n[0])}</h2></summary><div class="mbody"><p>${esc(n[1])}</p><p><b>Do this:</b> ${esc(n[2])}</p><a class="btn small ghost" href="${n[3]}">${esc(n[4])}</a></div></details>`).join('')}</div><p class="relline">Next: ${'<a href="#gameplan">make your game plan</a>'}, or see ${'<a href="#slugs">how other Slugs got there</a>'}.</p>`; };
let PBAPP = null; KIT.pages.major = async id => { const h = location.hash; if (!PBAPP) { if (!window.SSPlaybook || !window.SS_PR || !window.SS_DP || !window.SS_MJ) { $('v-more').innerHTML = '<p class="mut">Loading…</p>'; try { await Promise.all([loadScript('playbooks.js'), loadScript('programs.js'), loadScript('majors.js'), loadGP()]); } catch (e) { $('v-more').innerHTML = '<div class="panel"><h1>This page didn’t load</h1><p>Check your connection and try again.</p><a class="btn small ghost" href="#money/jobs">Find a job</a></div>'; return; } }
  PBAPP = window.SSPlaybook({ GP: window.SS_GP, DP: window.SS_DP, res: byId, root: () => $('v-more'), esc, ic, store, clubs: D.clubs, transfer: () => (profile || {}).year === 'transfer', live: m => KIT.live().filter(e => { const x = OP.W[e.o.id] || {}; return x.maj && !/^any$/i.test(x.maj) && !e.o.few && FIT[m.f].test(x.maj); }) }); if (location.hash !== h) return; }
  PBAPP(id); if (location.hash === h && document.activeElement === document.body) window.scrollTo(0, 0); };
const WEL = window.SSWelcome({ D, FT, E: window.SS_D, G: window.SS_G, L, ic, esc, slug, store, go, $, byId, used: USED, landed: /^#?(home)?$/.test(location.hash), profile: () => profile, setProfile: p => { profile = p; persist(); }, cost: r => TYPES[r.$] ? TYPES[r.$][0] : r.c, knew: id => marks[id] === 'knew', count: n => STATS.welcome(n), close: closeOnboard, sheet: openSheet, onClose: f => { sheetClosed = f; }, offer: () => TOUR.offer(), home: () => { if (!$('v-home').hidden) renderHome(); else if (!$('v-me').hidden) renderMe(); } });
/* ---------- the slug on Home: slug.js, loaded once the page is ready. Everything it says is already somewhere in the app ---------- */
let SLG = null; const slgMount = () => { if (SLG) return; SLG = window.SSSlug({ store, esc, toast, slug, live: k => liveFresh(k) ? LIVE[k] : null, min: () => L.laNow().min, today: todayISO, week: () => L.laNow().date.slice(0, 7) + Math.floor(+L.laNow().date.slice(8) / 7), advice: () => DISC.advice(),
  deadlines: () => D.deadlines.map(e => ({ ...e, in: days(today(), Dt(e.d)) })).filter(e => !e.id || !byId[e.id] || WEL.deadlineFits(byId[e.id])), have: () => window.SSBro.HAVE.filter(([id]) => byId[id] && marks[id] !== 'knew'), places: () => { const sv = store.get('pass', {}); return window.SS_D.places.filter(p => p.cat !== 'Off campus' && !sv['p:' + p.id]).map(p => ({ id: p.id, n: p.n, d: p.d, f: (window.SSPhoto.list(p.id)[0] || {}).f })); },
  facts: () => window.SS_D.facts, tips: () => D.wish.filter(w => !w.to || byId[w.to]), opps: () => OP.sort(KIT.all(), todayISO()).filter(e => OP.LIVE.includes(e.s.s) && e.s.due && days(today(), Dt(e.s.due)) > 2).map(e => ({ id: e.o.id || e.o.sid || e.o.t, k: e.o.k, t: e.o.t, d: [e.s.say || e.s.label || ''].join('') })), img: f => window.SSPhoto.img(window.SSPhoto.byF[f], '160px'),
  egg: k => { const l = store.get('eggs', []); if (l.includes(k)) return; store.set('eggs', [...l, k]); toast(`You found one. ${l.length + 1} of ${SLG.EGGS.length} hiding slugs.`); } }); document.documentElement.toggleAttribute('data-still', !!store.get('still', 0)); SLG.mount(); SLG.hide(); window.SSSlugLive = SLG; };
const cheerSlug = () => { if (SLG) SLG.cheer(); };
window.addEventListener('load', () => { const r = () => loadScript('slug.js').then(slgMount).catch(() => {}); 'requestIdleCallback' in window ? requestIdleCallback(r, { timeout: 2500 }) : setTimeout(r, 600); }); document.addEventListener('click', e => { if (!SLG && e.target.closest('#slgBtn')) loadScript('slug.js').then(() => { slgMount(); if (SLG) $('slgBtn').click(); }).catch(() => {}); });
const SS1 = window.SS_S, short = x => (SS1.of(x.id) || [SS1.first(x.d)[0]])[0], where = x => (SS1.of(x.id) || [])[1] || '', actOf = x => (SS1.of(x.id) || [])[2] || SS1.go(x.u);
const TOUR = window.SSTour({ ic, esc, slug, store, go, toast, $, count: () => FT.list.length, personal: () => WEL.has(), sheet: openSheet, close: closeOnboard, done: () => { if (!$('v-home').hidden) $('trCard')?.remove(); } });
/* one short tip the first time someone opens a bigger tool, then never again. The ones with a how-to live in tour.js */
const HINTS = [[/^explore\/classes$/, 'classes', 'Type a class like CSE 30 to see tutoring, textbooks and study groups in one place.']];
const VIEWS = /^(home|tour|today|explore|money|me|help|map|parking|plan|tool|ifi|buy|c|wish|late|forward|stories|rules|say|community|class|into|search|food|lost|sos|r|about|pickup)$/;
function deadLink(h) { // a shared or saved address that points at nothing now
  const [v, s] = h.split('/'), id = s && decodeURIComponent(s), miss = l => !(l || []).some(x => (x.id || x.k || x[0]) === id); if (!VIEWS.test(v) && !MORE.pages.includes(v) && !KIT.pages[v] && !DAILY.pages[v] && !DISC.pages[v]) return true; if (v === 'rights') return !!id && miss(window.SS_K.rights); if (v === 'opps') return !!id && id !== 'mine' && !window.SS_K.kinds.some(k => k[0] === id); if (v === 'journey') return !!id && !window.SS_K.stages.some(k => k[0] === id); if (v === 'sheet') return !!id && id !== 'words'; if (v === 'r') return !byId[id]; if (!id) return false;
  if (v === 'sos') return miss(SURV); if (v === 'c') return miss(D.collections); if (v === 'first') return miss(SG.first); if (v === 'admin') return miss(SG.admin); if (v === 'hidden') return !/^(map|saved|views|clear|last|music)$/.test(id) && miss(window.SS_D.places) && miss(window.SS_D.tags); if (v === 'into') return miss(D.into);
  if (v === 'money') return !/^(hub|perks|jobs|pay|finder|dates|buy)$/.test(id); if (v === 'explore') return !/^(hub|secrets|classes|clubs|collections|advice|buy|into|food|colleges|search|people|weekly|bucket|apps|more)$/.test(id); if (v === 'map') return !/^(for|at|go|near|now|find|food|pantry|study|class|college|office|make|hidden|wc|bus|micro|water|print|door|phone|aed|lact|lab|park|parking)$/.test(id); return false;
}
/* If nobody has reviewed the data for over a year, say so instead of looking current */
const REVIEWED = Object.values(window.SS_K.checked ? [window.SS_K.checked, SG.checked, ...D.survival.map(s => s.checked)] : []).filter(Boolean).sort().pop();
const unattended = () => (Date.parse(L.laNow().date) - Date.parse(REVIEWED)) / 864e5 > 400;
function hint1(h) {
  const el = $('hint1'); if (!el) return; if (deadLink(h)) { el.innerHTML = `${slug('slug tour-mini', '', 'look')}<p><b>That link moved or isn’t here anymore.</b> Tell me what you were looking for and I’ll find it.</p><a class="btn small gold" href="#search/">Search</a>`; el.hidden = false; return; }
  if (/^(home|open)?$/.test(h) && unattended()) { el.innerHTML = `${slug('slug tour-mini', '', 'look')}<p><b>Nobody has re-checked this guide in a while.</b> The last full check was ${new Date(REVIEWED + 'T12:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}. Prices, hours and phone numbers may have changed, so trust the official page each one links to.</p>`; el.hidden = false; return; }
  if (TOUR.tip(h, el)) return; const x = HINTS.find(([re]) => re.test(h)), seen = store.get('hints', {}); if (!x || seen[x[1]]) { el.hidden = true; el.innerHTML = ''; return; }
  store.set('hints', { ...seen, [x[1]]: 1 }); el.innerHTML = `${slug('slug tour-mini')}<p>${esc(x[2])}</p><button type="button" class="btn small ghost">Got it</button>`; el.hidden = false; el.querySelector('button').onclick = () => { el.hidden = true; };
}
let exState = { tab: 'secrets', q: '', cat: 'All', who: 'all', type: 'all', goal: null, hideKnown: false, saved: false, ccat: 'All', cq: '' };
const EXTABS = [['secrets', 'All secrets'], ['classes', 'Classes'], ['into', 'Get into…'], ['advice', 'Big sibling'], ['clubs', 'Clubs & people'], ['more', 'More']];
const isMore = t => MORETABS.some(m => m[0] === t);
/* ---------- hubs: a short list of clear choices instead of everything at once ---------- */
const hubRow = ([id, t, d]) => { const f = FT.byId[id]; return `<a class="frow" href="#${esc(f.go)}"><span class="fi" data-c="${f.c[0]}">${ic(f.i)}</span><span class="hmain"><b>${esc(t || f.n)}</b><small>${esc(d || f.d)}</small></span>${ic('chevron')}</a>`; };
const TILEPH = { hidden: 'great-view', week: 'fallfest', bored: 'mchenry-2' }; const tile = ([id, t, d]) => { const f = FT.byId[id], p = window.SSPhoto.byF[TILEPH[id]]; return `<a class="tile phtile" href="#${esc(f.go)}">${p ? window.SSPhoto.img(p, '(min-width:760px) 340px, 33vw', { plain: 1 }) : ''}<b>${esc(t || f.n)}</b><small>${esc(d || f.d)}</small></a>`; };
const TILEART = { hidden: 'sign', week: 'cal', bored: 'mug' };
// Each group picks the shape that suits it: pictures for places to go, a warm block for the urgent thing, plain rows for the rest.
const SHAPES = { tiles: r => `<div class="tiles">${r.map(tile).join('')}</div>`, band: r => `<div class="ilist">${r.map(irow).join('')}</div>`, rows: r => `<div class="ilist">${r.slice(0, 4).map(irow).join('')}</div>${r.length > 4 ? `<p class="ialso">Also: ${r.slice(4).map(([id, t]) => `<a href="#${esc(FT.byId[id].go)}">${esc(t)}</a>`).join(', ')}.</p>` : ''}` };
const irow = ([id, t, d]) => { const f = FT.byId[id]; return `<a class="irow" href="#${esc(f.go)}"><b>${esc(t || f.n)}</b><small>${esc(d || f.d)}</small></a>`; };
const hub = (title, sub, groups, extra = '') => `<div class="pagehead"><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>${extra}${groups.map(([t, rows, k = 'rows']) => `<section class="sec hubs is-${k}"><h2>${esc(t)}</h2>${SHAPES[k](rows)}</section>`).join('')}<div class="row"><a class="btn ghost" href="#all">${ic('compass')} See everything</a></div>`;
const upTo = (h, t) => `<p class="crumb"><a href="#${h}">${esc(t)}</a></p>`;
function renderExplore() {
  const el = $('v-explore');
  if (exState.tab === 'hub') { el.innerHTML = fr().explore({ n: D.collections.length, coll: D.collections, count: c => collItems(c).length, pickup: PKON ? [['pickup', 'Slug Pickup', 'Casual games you can join alone']] : [] }); $('surBtn').onclick = surprise; return; }
  const solo = exState.tab === 'search' || exState.tab === 'food', T = exState.tab, open = (T === 'into' && intoOpen) || (T === 'collections' && collOpen) || (T === 'classes' && classOpen);
  const [ht, hd] = { food: ['Food at UCSC', 'What’s open, what’s on the menu, and where to eat free.'], search: ['Ask Slug', ''], secrets: ['All UCSC resources', `${R.length} things worth knowing about. Search, or just scroll.`], classes: ['Class Connect', 'Look up a class to find free tutoring, the book and your classmates.'], into: ['Turn what you love into something', 'For fun, for a living, or both.'], clubs: ['Clubs', `All ${D.clubs.length} student organizations and how to join.`], people: ['Find your people', 'Clubs and communities by interest, identity and vibe.'], buy: ['Before you spend money', 'It might be free, borrowable or cheaper for students.'], collections: ['Collections', 'Short lists for real situations.'], colleges: ['Your college', 'What each college offers.'], apps: ['Made by Slugs', 'Built by UCSC students, for UCSC students.'], more: ['More to explore', ''],
    advice: { rules: ['Unwritten rules', 'What nobody puts in the orientation slides.'], wish: ['Things I wish I knew', 'What I’d tell you on day one.'], say: ['What do I say?', ''], late: ['It’s not too late', 'What you can still do, wherever you are.'], forward: ['Pay it forward', 'Share something that helped you.'], stories: ['Student stories', ''], community: ['Community rules', ''] }[advTab] || ['Big sibling advice', ''] }[T] || ['Explore', ''];
  el.innerHTML = `${open || solo ? '' : upTo('explore', 'Explore')}<div class="pagehead${open ? ' sr' : ''}"><h1>${ht}</h1>${hd ? `<p>${esc(hd)}</p>` : ''}</div>
  <div class="seg hidden-seg" role="group" aria-label="Explore sections">${EXTABS.map(([k, t]) => `<button type="button" data-tab="${k}" aria-pressed="${exState.tab === k || (k === 'more' && isMore(exState.tab)) || (k === 'clubs' && exState.tab === 'people')}">${t}</button>`).join('')}</div>
  <div id="exBody"></div>`;
  el.querySelector('.seg').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (!b) return; go('explore/' + b.dataset.tab); });
  ({ buy: renderBuy, secrets: renderSecrets, collections: renderCollections, advice: renderAdvice, people: renderPeople, clubs: renderClubs, classes: renderClassConnect, into: renderInto, search: () => renderSearch(exState.sq || ''), food: renderFood, colleges: renderColleges, apps: renderApps, more: renderMore }[exState.tab] || renderSecrets)();
}
function renderSecrets() {
  const b = $('exBody');
  b.innerHTML = `<div class="filters">
    <form class="row" id="sf" role="search"><label class="sr" for="sq">Search</label><input class="field" id="sq" type="search" placeholder="Camera, food, music…" value="${esc(exState.q)}"><button class="btn gold" type="submit">${ic('search')}<span>Search</span></button></form>
    <details class="fold"${exState.who !== 'all' || exState.type !== 'all' || exState.hideKnown || exState.saved || exState.cat !== 'All' ? ' open' : ''}><summary>Filters</summary><div class="row"><label class="sr" for="sw">I am</label><select class="field" id="sw">${WHO.map(([v, t]) => `<option value="${v}"${exState.who === v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>
    <label class="sr" for="st">Cost type</label><select class="field" id="st"><option value="all">Any cost</option><option value="freeall"${exState.type === 'freeall' ? ' selected' : ''}>Free or in your fees</option>${Object.entries(TYPES).map(([k, [t]]) => `<option value="${k}"${exState.type === k ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></div>
    <div class="chips" role="group" aria-label="Category">${['Saved', ...CATS].map(c => `<button type="button" class="chip" data-cat="${esc(c)}" aria-pressed="${c === 'Saved' ? exState.saved : !exState.saved && exState.cat === c && !exState.goal && !exState.q}">${c === 'Saved' ? '★ Saved' : esc(c)}</button>`).join('')}</div>
    <div class="row"><label class="chk"><input type="checkbox" id="hk"${exState.hideKnown ? ' checked' : ''}> Hide ones I already know</label><button type="button" class="btn ghost small" id="surprise">Surprise me</button></div></details><span class="count" id="cnt"></span>
  </div>
  <div id="intent"></div><div id="also"></div>
  <div class="grid" id="feed"></div><p class="empty" id="empty" hidden></p>`;
  $('sf').addEventListener('submit', e => { e.preventDefault(); exState.q = $('sq').value.trim(); exState.goal = null; drawFeed(); });
  $('sq').addEventListener('input', () => { exState.q = $('sq').value.trim(); if (!exState.q) drawFeed(); });
  $('sw').addEventListener('change', () => { exState.who = $('sw').value; drawFeed(); });
  $('st').addEventListener('change', () => { exState.type = $('st').value; drawFeed(); });
  $('hk').addEventListener('change', () => { exState.hideKnown = $('hk').checked; drawFeed(); });
  b.querySelector('.chips').addEventListener('click', e => { const c = e.target.closest('[data-cat]'); if (!c) return; if (c.dataset.cat === 'Saved') { exState.saved = !exState.saved; } else { exState.cat = c.dataset.cat; exState.saved = false; } exState.goal = null; exState.q = ''; $('sq').value = ''; b.querySelectorAll('[data-cat]').forEach(x => x.setAttribute('aria-pressed', x.dataset.cat === 'Saved' ? exState.saved : !exState.saved && x.dataset.cat === exState.cat)); drawFeed(); });
  $('surprise').addEventListener('click', () => { const pool = R.filter(r => !marks[r.id]); const pick = (pool.length ? pool : R)[Math.floor(Math.random() * (pool.length || R.length))]; exState = { ...exState, cat: 'All', q: '', goal: null, saved: false, who: 'all', type: 'all', hideKnown: false }; renderSecrets(); flashCard(pick.id); });
  drawFeed();
}
function drawFeed() {
  let list = R, intent = null; const q = exState.q;
  if (q) {
    intent = matchIntent(q);
    const ids = intent?.ids || []; const fromGoal = intent?.goal ? R.filter(goalBy[intent.goal].f) : [];
    const tm = textMatch(q);
    const seen = new Set(); list = [...ids.map(i => byId[i]).filter(Boolean), ...fromGoal, ...(intent ? tm.slice(0, 6) : tm)].filter(r => !seen.has(r.id) && seen.add(r.id));
    if (intent) list = list.slice(0, 24);
  } else if (exState.goal) list = R.filter(goalBy[exState.goal].f);
  else if (exState.saved) list = R.filter(r => saved[r.id]);
  else if (exState.cat !== 'All') list = R.filter(r => r.c === exState.cat);
  if (exState.who !== 'all') list = list.filter(r => r.w.includes(exState.who) || !r.w.length);
  if (exState.type === 'freeall') list = list.filter(r => r.$ === 'free' || r.$ === 'fees'); else if (exState.type !== 'all') list = list.filter(r => r.$ === exState.type);
  if (exState.hideKnown) list = list.filter(r => marks[r.id] !== 'knew');
  // intent / goal banner
  const ib = $('intent');
  if (q) {
    const cm = intent?.clubs ? clubMatch(intent.clubs) : clubMatch(q);
    const acts = [];
    if (intent?.act) acts.push(`<button type="button" class="btn small" data-go="${esc(intent.act[0])}${intent.act[1] ? '/' + esc(intent.act[1]) : ''}">${esc(intent.act[2])}</button>`);
    if (cm.length) acts.push(`<button type="button" class="btn ghost small" data-clubq="${esc(intent?.clubs || q)}">${cm.length} matching club${cm.length === 1 ? '' : 's'}</button>`);
    const bm = L.rankBuy(q, D.buy); if (bm.length && bm[0].s >= 4) acts.unshift(`<button type="button" class="btn gold small" data-buy="${esc(q)}">Before you buy: ${esc(bm[0].e.k)}</button>`);
    acts.push(`<button type="button" class="linkbtn" data-clear>Clear search</button>`);
    ib.innerHTML = `<div class="intent"><b>${esc(intent ? intent.title : 'Results for “' + q + '”')}</b>${intent ? `<p>${esc(intent.msg)}</p>` : ''}<div class="row">${acts.join('')}</div></div>`;
  } else if (exState.goal) {
    const g = goalBy[exState.goal];
    ib.innerHTML = `<div class="intent"><b>${esc(g.t)}</b><div class="row">${exState.goal === 'people' ? '<button type="button" class="btn small" data-go="explore/clubs">Browse all clubs</button>' : ''}${exState.goal === 'fund' ? '<button type="button" class="btn small" data-go="money/finder">Open the Free Money Finder</button>' : ''}<button type="button" class="linkbtn" data-clear>Show everything</button></div></div>`;
  } else if (exState.type === 'freeall') { ib.innerHTML = `<div class="intent"><b>What’s free at UCSC</b><p>Free for students, or already paid for by your student fees.</p><div class="row"><button type="button" class="btn small" data-go="explore/buy">Before you buy something, check here</button><button type="button" class="linkbtn" data-clear>Show everything</button></div></div>`; } else ib.innerHTML = '';
  ib.querySelectorAll('[data-go]').forEach(x => x.addEventListener('click', () => go(x.dataset.go)));
  ib.querySelectorAll('[data-buy]').forEach(x => x.addEventListener('click', () => openBuy(x.dataset.buy)));
  ib.querySelectorAll('[data-clubq]').forEach(x => x.addEventListener('click', () => { exState.cq = x.dataset.clubq; exState.ccat = 'All'; go('explore/clubs'); }));
  ib.querySelector('[data-clear]')?.addEventListener('click', () => { exState.q = ''; exState.goal = null; exState.type = 'all'; $('st').value = 'all'; $('sq').value = ''; drawFeed(); });
  $('feed').innerHTML = list.map(card).join('');
  $('empty').hidden = list.length > 0;
  $('empty').innerHTML = slug('slug es-slug') + '<p>' + (exState.saved ? 'Nothing saved yet. Tap the star on any secret to keep it here.' : 'Nothing matches that yet. Try different words, or check Before you buy.') + '</p>';
  $('cnt').textContent = list.length + (list.length === 1 ? ' secret' : ' secrets');
  drawAlso(q);
}
const clubMark = n => { const w = n.replace(/\(.*?\)|[^A-Za-z0-9 ’']/g, ' ').split(/\s+/).filter(x => x && !/^(the|at|of|and|in|de|ucsc|uc|santa|cruz|a|for|to)$/i.test(x)); return (/^[A-Z]{3,4}$/.test(w[0] || '') ? w[0] : w.slice(0, 2).map(x => x[0]).join('') || n[0]).toUpperCase(); };
// what each kind of club is usually like. General, so it never claims to describe one club
const CLUBWHO = { 'Business & law': ['you like a plan, a pitch or an argument.', 'expect a talk and introductions. Regular clothes are fine unless they say otherwise.'], 'Games & hobbies': ['you want low-pressure hangouts.', 'sit down and ask someone to teach you. People love that question.'], 'STEM & tech': ['you want people to build and study with.', 'most don’t need experience. Ask what they’re working on right now.'], 'Dance, music & stage': ['you want to perform, or just move.', 'some hold auditions and some are open to all. Ask before you go.'], 'Art, media & writing': ['you make things, or want to start.', 'bring one thing you’ve made, or nothing. Both are normal.'], 'Greek life': ['you want a close group with traditions.', 'ask about dues, time and hazing rules before you join. A good chapter answers plainly.'], 'Pre-health': ['you’re thinking about medicine, nursing or care.', 'ask older members how they found their hours.'], 'Service & advocacy': ['you’d rather do something than talk about it.', 'you can help on day one. Ask what they need.'], 'Culture & identity': ['you want a taste of home, or to share one.', 'come as you are. Most welcome friends from outside the culture too, and you can always ask.'], Faith: ['you want community around belief, or you have questions.', 'you can visit once without joining. No one should pressure you.'] };
function renderClubs() {
  const b = $('exBody');
  b.innerHTML = `${pic('clubs')}
  <div class="filters"><div class="row"><label class="sr" for="cq">Search clubs</label><input class="field" id="cq" type="search" placeholder="Dance, pre-med, coding…" value="${esc(exState.cq)}"><span class="count" id="ccnt"></span></div>
  <div class="chips" role="group" aria-label="Club category">${D.clubCats.map(c => `<button type="button" class="chip" data-cc="${esc(c)}" aria-pressed="${exState.ccat === c}">${esc(c)}</button>`).join('')}</div></div>
  <div id="clubWho" class="clubwho"></div><div class="grid" id="clubGrid"></div><p class="mut" style="margin:22px 0 8px">Follow their Instagram, then show up to a meeting. Most post times in weeks 1 to 3, and almost every club is open to everyone. New ones are in <a href="https://getinvolved.ucsc.edu/student-organizations/join" target="_blank" rel="noopener">UCSC’s directory</a>.</p><p class="mut small">The letters are ours, not their logos. I can’t tell from here which clubs are meeting this quarter, so check for a recent post before you go.</p>`;
  const draw = () => { const q = exState.cq.toLowerCase(); const L = D.clubs.filter(c => (exState.ccat === 'All' || c.c === exState.ccat) && (!q || (c.n + ' ' + c.d + ' ' + c.c).toLowerCase().includes(q))); $('clubGrid').innerHTML = L.map(c => `<article class="card club"><div class="clubh"><span class="cmark" data-k="${D.clubCats.indexOf(c.c)}" aria-hidden="true">${esc(clubMark(c.n))}</span><div><h3>${esc(c.n)}</h3><span class="mut small">${esc(c.c)}</span></div></div><p>${esc(c.d)}</p>${c.i ? `<a class="ig" href="https://www.instagram.com/${esc(c.i)}/" target="_blank" rel="noopener">@${esc(c.i)} on Instagram</a>` : '<a class="ig" href="https://getinvolved.ucsc.edu/student-organizations/join" target="_blank" rel="noopener">Look them up in UCSC’s directory</a>'}</article>`).join('') || '<p class="empty">No clubs match that.</p>'; $('ccnt').textContent = L.length + ' clubs'; const w = CLUBWHO[exState.ccat]; $('clubWho').innerHTML = w ? `<p><b>You might like these if</b> ${esc(w[0])}</p><p><b>Your first time:</b> ${esc(w[1])}</p>` : ''; };
  $('cq').addEventListener('input', () => { exState.cq = $('cq').value.trim(); draw(); });
  b.querySelector('.chips').addEventListener('click', e => { const c = e.target.closest('[data-cc]'); if (!c) return; exState.ccat = c.dataset.cc; b.querySelectorAll('[data-cc]').forEach(x => x.setAttribute('aria-pressed', x === c)); draw(); });
  draw();
}
function renderClasses() {
  $('exBody').innerHTML = `<p class="mut" style="margin:6px 0 14px">These don’t run every quarter, so check Class Search before you plan around one.</p>
  <div class="grid">${D.classes.map(c => `<article class="card"><div class="tags"><span class="tag t-rule">${esc(c.code)}</span><span class="tag">${esc(c.cr)}</span></div><h3 style="padding-right:0">${esc(c.t)}</h3><p>${esc(c.d)}</p><dl class="kv"><dt>When</dt><dd>${esc(c.when)}</dd><dt>Who</dt><dd>${esc(c.who)}</dd></dl><a class="go" href="${esc(c.u)}" target="_blank" rel="noopener">${esc(SS1.go(c.u))} ${ic('ext')}</a></article>`).join('')}</div>`;
}
function renderColleges() {
  const mine = profile?.college;
  const list = [...D.colleges].sort((a, b) => (b.n === mine) - (a.n === mine));
  $('exBody').innerHTML = `${pic('homes')}<p class="mut" style="margin:6px 0 14px">A lot of this is open to everyone, not just people who live there. Look for <span class="who open">Any college</span>.</p>
  <div class="mini" style="gap:10px">${list.map(c => `<details class="college panel"${c.n === mine ? ' open' : ''}><summary><h3>${esc(c.n)} <small class="cnt">${c.items.length} perk${c.items.length === 1 ? '' : 's'}</small>${c.n === mine ? ' <span class="tag t-now" style="font-size:12px;vertical-align:middle">Your college</span>' : ''}</h3>${ic('chevron')}</summary>${window.SSPhoto.gallery('c-' + ((/nine/i.test(c.n) && 'nine') || (/lewis/i.test(c.n) && 'lewis') || (/carson/i.test(c.n) && 'carson') || c.n.toLowerCase().split(' ')[0]))}<ul>${c.items.map(i => `<li><span>${esc(i.t)}</span><span class="who${/Any|Open/.test(i.who) ? ' open' : ''}">${esc(i.who)}</span></li>`).join('')}<li><a class="go" href="${esc(c.u)}" target="_blank" rel="noopener">See everything at ${esc(c.n)} ${ic('ext')}</a></li></ul></details>`).join('')}</div>`;
}
function renderApps() {
  $('exBody').innerHTML = `<p class="mut" style="margin:6px 0 14px">These aren’t official. Never type your CruzID password into a student-made app.</p>
  <div class="grid">${D.apps.map(a => `<article class="card"><div class="tags"><span class="tag">${esc(a.k)}</span></div><h3 style="padding-right:0">${esc(a.t)}</h3><p style="font-size:14px">by ${esc(a.by)}</p><p>${esc(a.d)}</p><a class="go" href="${esc(a.u)}" target="_blank" rel="noopener">Get it ${ic('ext')}</a></article>`).join('')}</div>`;
}

/* ---------- MONEY ---------- */
let moneyTab = 'perks'; let mState = { kind: 'All', open: false, q: '' };
const KINDS = ['All', 'Scholarships', 'Grants & prizes', 'Paid work', 'Research', 'Emergency'];
const kindOf = r => { const k = r.m.kind.toLowerCase(); if (/emergency|food|support/.test(k)) return 'Emergency'; if (/research/.test(k)) return 'Research'; if (/paid|job|internship|experiment/.test(k)) return 'Paid work'; if (/grant|prize|competition|creative/.test(k)) return 'Grants & prizes'; return 'Scholarships'; };
const STATUS = [['', 'Not tracking'], ['interested', 'Interested'], ['applying', 'Applying'], ['submitted', 'Submitted'], ['awarded', 'Awarded'], ['no', 'Not this time']];
function gcal(t, d, details) { const ymd = x => x.getFullYear() + String(x.getMonth() + 1).padStart(2, '0') + String(x.getDate()).padStart(2, '0'); return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(t) + '&dates=' + ymd(d) + '/' + ymd(addDays(d, 1)) + '&details=' + encodeURIComponent(details + '\n(From Slug Secrets)'); }
function renderMoney() {
  const el = $('v-money');
  if (moneyTab === 'hub') { el.innerHTML = hub('Money', 'Spend less, get paid, and find help when it’s tight.', [
    ['Tight right now?', [['c-broke', 'Get through this week', 'Free food first, then real help'], ['pay', 'Help paying for something', 'Rent, a laptop, a bill, a conference']], 'band'],
    ['Spend less', [['savings', 'Money on the table', 'What you already pay for, can borrow or can ask for'], ['perks', 'Free with your UCSC email', 'Software, streaming, AI tools'], ['buy', 'Before you spend', 'It might be free or borrowable'], ['housing', 'Find somewhere to live', 'Your budget, real searches, true costs']]],
    ['Get money', [['qualify', 'What do I qualify for?', 'Two taps, sorted by fit'], ['opps', 'Open right now', (l => { const d = l.find(e => e.s.due); return l.length ? `${l.length} scholarships, programs and research spots.${d ? ' Next closes ' + OP.nice(d.s.due) : ''}` : 'Scholarships, programs and research spots'; })(KIT.live())], ['jobs', 'Find a job', 'Campus jobs and how to land one'], ['gameplan', 'Career game plan', 'Tell me where you’re at and I’ll give you steps'], ['major', 'Career playbooks', 'All 75 majors, and where they lead'], ['nobody', 'What nobody told me', 'How getting hired really works'], ['r-cuip', 'Paid internships'], ['finder', 'UCSC scholarships and grants']]],
    ['Don’t miss', [['dates', 'Deadlines', 'The dates people miss, in order']]]]); return; }
  const money = R.filter(r => r.m);
  const tracked = Object.entries(apps).filter(([, v]) => v);
  const find = moneyTab === 'finder';
  const [mh, mp] = { perks: ['Free with your UCSC email', 'Software, streaming, AI tools and student prices.'], jobs: ['Find a job', 'Where campus jobs really get posted, and how to land one.'], finder: ['Free money finder', 'Scholarships, grants and paid work. Track what you apply to. It stays on this device.'], dates: ['Deadlines', 'The dates people miss, in order.'] }[moneyTab] || ['Can UCSC pay for this?', 'Type what you need money for. I’ll show grants, aid and loaners that fit, and who to ask if none do.'];
  el.innerHTML = `${upTo('money', 'Money')}<div class="pagehead"><h1>${mh}</h1><p>${mp}</p></div>
  <div class="seg hidden-seg" role="group" aria-label="Money sections">${[['perks', 'Your perks'], ['jobs', 'Find a job'], ['pay', 'Pay for it'], ['finder', 'Scholarships'], ['dates', 'Deadlines']].map(([k, t]) => `<button type="button" data-mt="${k}" aria-pressed="${moneyTab === k}">${t}</button>`).join('')}</div>
  <div id="mBody"></div>`;
  el.querySelector('.seg').addEventListener('click', e => { const b = e.target.closest('[data-mt]'); if (b) go('money/' + b.dataset.mt); });
  if (moneyTab === 'dates') return renderDates();
  if (moneyTab === 'perks') return renderPerks();
  if (moneyTab === 'jobs') return renderJobs();
  const b = $('mBody');
  b.innerHTML = (find ? '' : payHTML() + `<h2 class="browseh">All scholarships, grants and paid work</h2>`) + `${tracked.length ? `<div class="panel" style="margin-top:14px"><b>Your tracker:</b> ${STATUS.slice(1).map(([k, t]) => { const n = tracked.filter(([, v]) => v === k).length; return n ? `${n} ${t.toLowerCase()}` : ''; }).filter(Boolean).join(' · ')}</div>` : ''}
  <div class="filters"><div class="row"><label class="sr" for="mq">Search funding</label><input class="field" id="mq" type="search" placeholder="Search: abroad, research, poetry, emergency…" value="${esc(mState.q)}"><label class="chk"><input type="checkbox" id="mo"${mState.open ? ' checked' : ''}> Open to all students</label></div>
  <div class="chips" role="group" aria-label="Type">${KINDS.map(k => `<button type="button" class="chip" data-k="${esc(k)}" aria-pressed="${mState.kind === k}">${esc(k)}</button>`).join('')}<button type="button" class="chip" data-k="Tracking" aria-pressed="${mState.kind === 'Tracking'}">Tracking</button></div><span class="count" id="mcnt"></span></div>
  <div id="mAll"><div class="grid" id="mgrid"></div><div id="mlater"></div></div><p><a class="linkbtn" href="#opps">See national programs and research too</a></p>`;
  const draw = () => {
    const q = mState.q.toLowerCase();
    const ORDER = ['Scholarships', 'Grants & prizes', 'Paid work', 'Research', 'Emergency'];
    const L = money.filter(r => (mState.kind === 'All' || (mState.kind === 'Tracking' ? apps[r.id] : kindOf(r) === mState.kind)) && (!mState.open || /^(all|everyone|current students|undergrads)/i.test(r.m.who)) && (!q || (txt(r) + ' ' + r.m.kind + ' ' + r.m.who).toLowerCase().includes(q))).sort((x, y) => ORDER.indexOf(kindOf(x)) - ORDER.indexOf(kindOf(y))), on = r => OP.LIVE.includes(opSt('r-' + r.id).s) || apps[r.id];
    const one = r => `<article class="card money" data-id="${esc(r.id)}">
      <button type="button" class="star" data-act="star" aria-pressed="${!!saved[r.id]}" aria-label="Save ${esc(r.t)}">${ic('star')}</button>
      <div class="amt">${esc(r.m.amt)}</div><h3>${esc(r.t)}</h3><p>${esc(short(r))}</p>
      <div class="tags">${typeTag(r)}${stLine('r-' + r.id)}</div>${opSt('r-' + r.id).say ? `<p class="mut small">${esc(opSt('r-' + r.id).say)}</p>` : ''}
      <div class="acts"><a class="btn small gold go2" href="${esc(r.u)}" target="_blank" rel="noopener">${esc(actOf(r))} ${ic('ext')}</a>
      <details class="fold"><summary>More details</summary><p>${esc(r.d)}</p><dl class="kv"><dt>Who</dt><dd>${esc(r.m.who)}</dd></dl><p class="how">${esc(r.h)}</p></details></div>
      <div class="cfoot"><label class="sr" for="ap-${esc(r.id)}">Application status</label><select class="status${apps[r.id] ? ' on' : ''}" id="ap-${esc(r.id)}" data-app="${esc(r.id)}">${STATUS.map(([k, t]) => `<option value="${k}"${(apps[r.id] || '') === k ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select><span class="checked">${opSt('r-' + r.id).ck ? 'Page last checked ' + esc(OP.full(opSt('r-' + r.id).ck)) : 'Dates not confirmed yet'}</span></div>
    </article>`;
    const now = L.filter(on), later = L.filter(r => !on(r));
    $('mgrid').innerHTML = now.map(one).join('') || (later.length ? '<p class="empty">Nothing here is confirmed open right now. Look below for what’s coming.</p>' : '<p class="empty">Nothing matches. Try “All”.</p>');
    $('mlater').innerHTML = later.length ? `<details class="fold osec"${q || !now.length ? ' open' : ''}><summary>Not open yet, closed, or dates not confirmed (${later.length})</summary><div class="grid">${later.map(one).join('')}</div></details>` : '';
    $('mcnt').textContent = now.length + ' you can use now';
  };
  $('mq').addEventListener('input', () => { mState.q = $('mq').value.trim(); draw(); });
  $('mo').addEventListener('change', () => { mState.open = $('mo').checked; draw(); });
  b.querySelector('.chips').addEventListener('click', e => { const c = e.target.closest('[data-k]'); if (!c) return; mState.kind = c.dataset.k; b.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', x === c)); draw(); });
  $('mAll').addEventListener('change', e => { const s = e.target.closest('[data-app]'); if (!s) return; if (s.value) apps[s.dataset.app] = s.value; else delete apps[s.dataset.app]; persist(); s.classList.toggle('on', !!s.value); toast(s.value ? 'Tracking updated' : 'Stopped tracking'); });
  draw(); if (!find) wirePay(b);
}
let showPast = false;
/* Which date applies to me: one row per thing you might want to do, one column per quarter */
function dateTable() {
  if (!window.SSBro.choices(L.laNow()).terms.length) return '';
  const { terms, day, now } = window.SSBro.choices(L.laNow()), R4 = [['Join a waitlist', 'wl', 'After this, ask the professor for a permission number'], ['Add or swap a class', 'nr', 'After this you need a petition'], ['Drop with nothing on your record', 'nr', 'After this it shows a W'], ['Drop with a W', 'w', 'A W doesn’t touch your GPA'], ['Switch to Pass/No Pass', 'p', 'Check that your major allows it']];
  const cell = d => { const n = Math.round((Date.parse(d) - Date.parse(now)) / 864e5); return `<td${n < 0 ? ' class="gone"' : n <= 14 ? ' class="soon"' : ''}><b>${esc(day(d).replace(/^(\w{3})\w*/, '$1'))}</b><small>${n < 0 ? 'Passed' : n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n + ' days left'}</small></td>`; };
  return `<section class="dtab"><h2>I want to…</h2><div class="dtw"><table><thead><tr><th scope="col"><span class="sr">What you want to do</span></th>${terms.map(t => `<th scope="col">${esc(t.name)}${t.est ? ' <span class="approx">approx.</span>' : ''}</th>`).join('')}</tr></thead><tbody>${R4.map(([t, k, x]) => `<tr><th scope="row">${esc(t)}<small>${esc(x)}</small></th>${terms.map(q => cell(q[k])).join('')}</tr>`).join('')}</tbody></table></div><p class="mut small">From UCSC’s <a href="https://registrar.ucsc.edu/calendars-resources/academic-calendar/" target="_blank" rel="noopener">academic calendar</a>. Dropping below full time can change your aid, so <a href="#admin/grades">read this first</a>.</p></section><h2 class="dth">Everything coming up</h2>`;
}
function renderDates() {
  const t = today();
  const far = addDays(t, 250), L = D.deadlines.map(e => ({ ...e, date: Dt(e.d) })).filter(e => e.date <= far && (showPast ? e.date >= addDays(t, -250) : e.date >= t)).sort((a, b) => a.date - b.date);
  $('mBody').innerHTML = `${dateTable()}<p class="mut" style="margin:12px 0">Missing one of these usually means waiting a year. Dates marked <span class="approx">approx.</span> are worked out from the quarter calendar or last year, so confirm on the linked page.</p>
  <label class="chk"><input type="checkbox" id="sp"${showPast ? ' checked' : ''}> Show past dates</label> <button type="button" class="btn small ghost" id="dlIcs">${ic('calendar')} Add all to my calendar</button>
  <div class="dl" style="margin-top:10px">${L.map(e => { const d = days(t, e.date); const when = d < 0 ? 'Passed' : d === 0 ? 'Today' : d === 1 ? 'Tomorrow' : `In ${d} days`;
    return `<article class="dli${d < 0 ? ' past' : ''}"><div class="dd"><small>${e.date.toLocaleDateString('en-US', { month: 'short' })}</small><b>${e.date.getDate()}</b></div><div><h3>${esc(e.t)}</h3><p>${esc(e.x)}</p><div class="meta"><span class="${d >= 0 && d <= 14 ? 'soon' : ''}">${when}</span>${e.a ? '<span class="approx">approx.</span>' : ''}<a href="${esc(e.u)}" target="_blank" rel="noopener">See the rules</a><a href="${esc(gcal(e.t, e.date, e.x + '\n' + e.u))}" target="_blank" rel="noopener">Add to Google Calendar</a>${e.id && byId[e.id] ? `<button type="button" class="linkbtn" data-open="${esc(e.id)}">Details</button>` : ''}</div></div></article>`; }).join('') || '<p class="empty">No upcoming dates.</p>'}</div>`;
  $('dlIcs').onclick = () => KIT.ics('slug-secrets-deadlines', L.filter(e => e.date >= t));
  $('sp').addEventListener('change', () => { showPast = $('sp').checked; renderDates(); });
  $('mBody').querySelectorAll('[data-open]').forEach(x => x.addEventListener('click', () => openResource(x.dataset.open)));
}

/* ---------- PLAN ---------- */
let planTab = 'quarter';
function renderPlan() {
  const el = $('v-plan');
  const [pt, pd] = { quarter: ['Build my quarter', 'Ten weeks, based on what you want.'], grad: ['Before you graduate', 'A checklist, one year at a time.'], bucket: ['Before you graduate', 'A checklist, one year at a time.'], tools: ['Calculators', 'GPA, finals, rent, budget and countdowns.'], wrapped: ['My Wrapped', 'What you’ve done so far.'] }[planTab] || ['Plan', ''];
  el.innerHTML = `${upTo('me', 'My UCSC')}<div class="pagehead"><h1>${pt}</h1><p>${pd}</p></div>
  <div class="seg hidden-seg" role="group" aria-label="Plan sections"><button type="button" data-pt="quarter" aria-pressed="${planTab === 'quarter'}">Build my quarter</button><button type="button" data-pt="grad" aria-pressed="${planTab === 'grad' || planTab === 'bucket'}">Before you graduate</button><button type="button" data-pt="tools" aria-pressed="${planTab === 'tools'}">Tools</button><button type="button" data-pt="wrapped" aria-pressed="${planTab === 'wrapped'}">My Wrapped</button></div>
  <div id="pBody"></div>`;
  el.querySelector('.seg').addEventListener('click', e => { const b = e.target.closest('[data-pt]'); if (b) go('plan/' + b.dataset.pt); });
  ({ quarter: renderQuarter, bucket: renderGrad, grad: renderGrad, tools: renderTools, wrapped: renderWrapped }[planTab] || renderQuarter)();
}
function buildPlan(opts) {
  const q = planQuarter(); const st = Dt(q.start);
  const cap = { few: 2, some: 3, lots: 4 }[opts.time] || 3;
  const weeks = Array.from({ length: 11 }, (_, i) => ({ w: i + 1, items: [] }));
  const add = (w, it) => { if (w >= 1 && w <= 11) weeks[w - 1].items.push(it); };
  const used = new Set();
  const res = (w, id, why) => { if (!byId[id] || used.has(id)) return; used.add(id); add(w, { id, t: byId[id].t, why }); };
  // academic backbone
  res(1, 'waitlist', 'Classes start this week'); res(1, 'loop', 'Set up flexigo so you never miss a shuttle');
  add(6, { t: 'Decide: keep every class, or drop with a W by the end of this week', id: 'wnp', why: 'Week 6 cutoff' }); used.add('wnp');
  add(9, { t: 'Last chance to switch a class to Pass/No Pass', id: 'pnp', why: 'Week 9 cutoff' }); used.add('pnp');
  res(11, 'saferide', 'Late-night studying? Get home safe'); res(10, 'reserves', 'Borrow textbooks free for finals');
  // real deadlines inside this quarter
  const end = addDays(st, 7 * 11);
  D.deadlines.forEach(e => { const d = Dt(e.d); if (d >= st && d < end && !/classes start|Pass\/No Pass|drop with a W/i.test(e.t)) { add(Math.floor(days(st, d) / 7) + 1, { t: e.t, date: e.d, u: e.u, id: e.id && byId[e.id] ? e.id : null, why: (e.a ? 'Approx. date' : 'Deadline') + ' · ' + fmt(d) }); if (e.id) used.add(e.id); } });
  // goal-based picks
  const goals = opts.goals.length ? opts.goals : ['save', 'people', 'explore'];
  let pool = R.filter(r => goals.some(g => goalBy[g]?.f(r)) && marks[r.id] !== 'knew' && !used.has(r.id) && !(opts.budget === 'tight' && r.$ === 'cost') && r.$ !== 'need');
  pool = pool.map(r => [score(r) + (r.k.length ? 1 : 0), r]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  for (let w = 2; w <= 10 && pool.length; w++) {
    while (weeks[w - 1].items.length < cap && pool.length) {
      const i = pool.findIndex(r => !r.k.length || r.k.includes(wkBucket(w))); const r = pool.splice(i < 0 ? 0 : i, 1)[0];
      res(w, r.id, goals.map(g => goalBy[g]).filter(g => g?.f(r)).map(g => g.t)[0] || 'Fits your goals');
    }
  }
  // one bucket-list experience every other week
  const bl = D.bucket.filter(b => !bucket[b.t] && b.id && byId[b.id] && !used.has(b.id) && !(opts.budget === 'tight' && byId[b.id].$ === 'cost'));
  [3, 5, 7].forEach((w, i) => { const b = bl[i]; if (b) { used.add(b.id); add(w, { t: b.t, id: b.id, why: 'Bucket list' }); } });
  return { q: q.n, start: q.start, opts, weeks, done: {} };
}
function renderQuarter() {
  const q = planQuarter(); const p = plans[q.n];
  const g0 = p?.opts.goals || oldGoals();
  $('pBody').innerHTML = `<div class="panel" style="margin-top:14px"><form class="form" id="qf">
    <div><h2 style="font-size:20px">Build my ${esc(q.n)}</h2><p class="mut" style="margin:4px 0 0">Pick a few goals and get a week-by-week plan with real dates.</p></div>
    <fieldset><legend>What do you want out of this quarter?</legend><div class="chips">${GOALS.map(g => `<button type="button" class="chip" data-qg="${g.k}" aria-pressed="${g0.includes(g.k)}">${esc(g.t)}</button>`).join('')}</div></fieldset>
    <div class="row"><fieldset><legend>Budget</legend><div class="chips">${[['tight', 'Tight'], ['ok', 'Some room']].map(([k, t]) => `<button type="button" class="chip" data-qb="${k}" aria-pressed="${(p?.opts.budget || profile?.budget || 'ok') === k}">${t}</button>`).join('')}</div></fieldset>
    <fieldset><legend>Free time</legend><div class="chips">${[['few', 'A little'], ['some', 'Some'], ['lots', 'Lots']].map(([k, t]) => `<button type="button" class="chip" data-qt="${k}" aria-pressed="${(p?.opts.time || profile?.time || 'some') === k}">${t}</button>`).join('')}</div></fieldset></div>
    <div class="row"><button type="submit" class="btn gold">${p ? 'Rebuild my plan' : 'Build my plan'}</button>${p ? '<span class="mut" style="font-size:14px">Rebuilding keeps nothing you checked off.</span>' : ''}</div>
  </form></div><div id="planOut"></div>`;
  const f = $('qf');
  f.addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; if (c.dataset.qg) c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); else { const grp = c.dataset.qb ? 'qb' : 'qt'; f.querySelectorAll(`[data-${grp}]`).forEach(x => x.setAttribute('aria-pressed', x === c)); } });
  f.addEventListener('submit', e => { e.preventDefault();
    const opts = { goals: [...f.querySelectorAll('[data-qg][aria-pressed=true]')].map(x => x.dataset.qg), budget: f.querySelector('[data-qb][aria-pressed=true]')?.dataset.qb || 'ok', time: f.querySelector('[data-qt][aria-pressed=true]')?.dataset.qt || 'some' };
    plans[q.n] = buildPlan(opts); persist(); drawPlan(); toast('Your quarter plan is ready'); $('planOut').scrollIntoView?.({ behavior: 'smooth' }); });
  drawPlan();
}
function drawPlan() {
  const q = planQuarter(); const p = plans[q.n]; const out = $('planOut'); if (!p) { out.innerHTML = ''; return; }
  const st = Dt(p.start); const n = quarterNow(); const cur = n && !n.before && n.q.n === p.q ? n.week : 0;
  const all = p.weeks.flatMap((w, wi) => w.items.map((it, ii) => wi + '-' + ii)); const dn = all.filter(k => p.done[k]).length;
  out.innerHTML = `<div class="sec"><div class="sechead"><h2>Your ${esc(p.q)} plan</h2><span class="mut" style="font-size:14px">${dn}/${all.length} done</span></div><div class="bar" style="margin:-4px 0 14px"><i style="width:${all.length ? dn / all.length * 100 : 0}%"></i></div>
  <div class="weeks">${p.weeks.map((w, wi) => { if (!w.items.length) return ''; const mon = addDays(st, wi * 7);
    return `<div class="week"${cur === w.w ? ' style="border-color:var(--gold);box-shadow:0 0 0 2px var(--gold) inset"' : ''}><h3>${w.w === 11 ? 'Finals week' : 'Week ' + w.w}${cur === w.w ? ' · now' : ''}<small>${fmt(mon)}</small></h3>${w.items.map((it, ii) => { const k = wi + '-' + ii; const d = it.date ? Dt(it.date) : mon;
      return `<label class="task${p.done[k] ? ' done' : ''}"><input type="checkbox" data-k="${k}"${p.done[k] ? ' checked' : ''}><span class="tt"><span>${esc(it.t)}</span><small>${esc(it.why || '')}</small>${it.id ? `<a href="#explore/secrets" data-open="${esc(it.id)}">How to do it</a> · ` : it.u ? `<a href="${esc(it.u)}" target="_blank" rel="noopener">${esc(SS1.go(it.u))}</a> · ` : ''}<a href="${esc(gcal(it.t, d, (it.id ? byId[it.id].u : it.u || '')))}" target="_blank" rel="noopener">Add to calendar</a></span></label>`; }).join('')}</div>`; }).join('')}</div>
  <div class="row" style="margin-top:14px"><button type="button" class="btn ghost small" id="planCopy">${ic('copy')} Copy my plan</button></div></div>`;
  out.querySelectorAll('input[data-k]').forEach(c => c.addEventListener('change', () => { if (c.checked) p.done[c.dataset.k] = 1; else delete p.done[c.dataset.k]; persist(); drawPlan(); }));
  out.querySelectorAll('[data-open]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openResource(a.dataset.open); }));
  $('planCopy').addEventListener('click', () => copy(`My ${p.q} plan (Slug Secrets)\n` + p.weeks.filter(w => w.items.length).map(w => `${w.w === 11 ? 'Finals' : 'Week ' + w.w}: ` + w.items.map(i => i.t).join('; ')).join('\n'), 'Plan copied'));
}
const ROAD = {
  1: [['Learn the waitlist and Pass/No Pass rules before you need them', 'waitlist'], ['Get your free software and Metro pass set up', 'sw'], ['Join one club in your first three weeks', '#clubs'], ['Go to Slug Start events and meet people', 'slugstart'], ['File your FAFSA or Dream Act by March 2', 'fafsa'], ['Know where to go if things get hard', '#help']],
  2: [['Search the research database and email two professors', 'urdb'], ['Apply for a paid campus internship (CUIP) in January', 'cuip'], ['Practice interviews with Big Interview', 'careertools'], ['Get a free LinkedIn headshot', 'photo'], ['Apply for project funding for something you want to build', 'projfund']],
  3: [['Go to the career fair with a reviewed resume', 'resume'], ['Look at a quarter in D.C. or abroad, and stack scholarships', 'ucdc'], ['Teach your own seminar (192)', 'teach'], ['Try a field quarter or a hidden class', '#classes']],
  4: [['Get your resume reviewed before applications', 'resume'], ['Grab free interview clothes', 'closet'], ['Remember career help stays free 2 years after you graduate', 'alum'], ['Finish your bucket list', '#bucket']]
};
const ROAD_STEM = { 1: [['Make something in the free makerspace', 'slugworks'], ['Join a tech club (Google Developer Group, ACM-W, NSBE, SASE, HPC)', '#clubs:STEM & tech']], 2: [['Apply for paid summer research through STEM Diversity (Feb)', 'stemdiv'], ['Build tech for social good with CITRIS funding', 'citris']], 3: [['Go to the STEM Career & Internship Fair (January)', '#dates']], 4: [] };
const BADGES = [[5, 'Getting started'], [10, 'Insider'], [20, 'Campus expert'], [30, 'Slug legend']];
function renderBucket() {
  const bt = () => $('bucketBody') || $('pBody');
  const n = D.bucket.filter(b => bucket[b.t]).length;
  const cats = [...new Set(D.bucket.map(b => b.cat))];
  bt().innerHTML = `<div class="panel" style="margin-top:14px"><div class="sechead" style="margin:0"><h2>${n}/${D.bucket.length} done</h2><button type="button" class="btn small gold" id="bShare">${ic('copy')} Copy my progress</button></div><div class="bar"><i style="width:${n / D.bucket.length * 100}%"></i></div>
  <div class="badges" style="margin-top:14px">${BADGES.map(([k, t]) => `<span class="bdg${n >= k ? ' on' : ''}">${ic(n >= k ? 'check' : 'star')}${esc(t)} · ${k}</span>`).join('')}</div></div>
  ${cats.map(c => `<div class="bgroup"><h3>${esc(c)}</h3><div class="blist">${D.bucket.filter(b => b.cat === c).map(b => { const link = !b.id ? '' : b.id.startsWith('#') ? `<a href="${b.id === '#clubs' ? '#explore/clubs' : b.id === '#colleges' ? '#explore/colleges' : '#explore/classes'}">Find out how</a>` : `<a href="#explore/secrets" data-open="${esc(b.id)}">How to do it</a>`;
    return `<label class="bi${bucket[b.t] ? ' done' : ''}"><input type="checkbox" data-b="${esc(b.t)}"${bucket[b.t] ? ' checked' : ''}><div><span>${esc(b.t)}</span>${b.season ? `<span class="season">${esc(b.season)}</span>` : ''}<br>${link}</div></label>`; }).join('')}</div></div>`).join('')}`;
  bt().querySelectorAll('input[data-b]').forEach(c => c.addEventListener('change', () => { const before = D.bucket.filter(b => bucket[b.t]).length; if (c.checked) bucket[c.dataset.b] = 1; else delete bucket[c.dataset.b]; persist(); const after = before + (c.checked ? 1 : -1); const hit = BADGES.find(([k]) => k === after && c.checked); renderBucket(); if (hit) toast(`Badge unlocked: ${hit[1]}`); }));
  bt().querySelectorAll('[data-open]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openResource(a.dataset.open); }));
  $('bShare').addEventListener('click', () => { const b = BADGES.filter(([k]) => n >= k).pop(); copy(`My UCSC bucket list: ${n}/${D.bucket.length} done${b ? ' · ' + b[1] : ''}. What’s on yours? (Slug Secrets)`, 'Copied. Share it anywhere.'); });
}

/* ---------- HELP ---------- */
function renderHelp(open) {
  const guide = open === 'survival' && survOpen && SURV.some(s => s.id === survOpen) ? survOpen : null; $('v-help').classList.toggle('guide', !!guide);
  $('v-help').innerHTML = `<div class="pagehead"><h1>Help</h1><p>Whatever it is, you’re not the first. Let’s fix it.</p></div>
  <div class="crisis sec" style="margin-top:18px"><h2>In danger or crisis right now?</h2>
    <div class="calls"><a class="call" href="tel:911"><b>${ic('phone')} 911</b><small>Immediate danger</small></a><a class="call" href="tel:+18314592628"><b>${ic('phone')} CAPS 24/7</b><small>831-459-2628 · after hours press 3</small></a><a class="call" href="tel:988"><b>${ic('phone')} 988</b><small>Call or text, 24/7</small></a><a class="call" href="sms:741741?&body=HOME"><b>Text HOME to 741741</b><small>Crisis Text Line</small></a></div></div>
  ${open === 'lost' ? `<div class="lost sec" id="lost"><div class="lost-head">${slug('slug lost-slug')}<div><h2>Feeling lost? Start here.</h2><p class="mut">Pick what sounds like you. You’ll get three small next steps, easy ways in, and a real person to talk to.</p></div></div>
    <div class="lostgrid" role="group" aria-label="What sounds like you?">${D.lost.map(x => `<button type="button" class="lostbtn" data-lost="${esc(x.id)}" aria-pressed="${lostOpen === x.id}">${esc(x.t)}</button>`).join('')}</div>
    <div id="lostOut">${lostOpen ? lostHTML(lostOpen) : ''}</div></div>` : ''}
  ${survivalHTML()}
  ${guide || open === 'lost' ? '' : `<section class="sec hubs"><h2>Other kinds of help</h2><div class="panel flist">${[['lost', 'I feel lost', 'Three small steps and a real person'], ['friend', 'I’m worried about a friend', 'What to do and what to say'], ['c-broke', 'Money is tight', 'Food first, then real help'], ['rights', 'I need to know my rights', 'Grades, conduct, housing, work'], ['sheet', 'Where do I go for…', 'Direct links for forms, bills and records'], ['first', 'I’ve never done this before', 'What to expect and bring']].map(hubRow).join('')}</div></section>
  <details class="fold panel sec"${D.help.some(h => h.id === open) ? ' open' : ''}><summary>Quick phone guides</summary><div class="sits">${D.help.filter(h => h.id !== 'danger').map(h => `<details class="sit" id="h-${esc(h.id)}"${open === h.id ? ' open' : ''}><summary>${esc(h.t)}${ic('chevron')}</summary><div class="body">
    ${h.lines.map(l => `<div class="callrow"><span>${esc(l.t)}</span><a class="btn small" href="${esc(l.href)}">${ic('phone')}${esc(l.label)}</a></div>`).join('')}
    ${h.steps.length ? `<ol>${h.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
    ${h.ids.length ? `<div><p class="mut" style="margin:0 0 8px;font-size:14px">Details and official links:</p><div class="related">${h.ids.filter(i => byId[i]).map(i => `<button type="button" data-open="${esc(i)}">${esc(byId[i].t)}</button>`).join('')}</div></div>` : ''}
  </div></details>`).join('')}</div></details>`}
  <p class="mut" style="font-size:13px;margin-top:16px">Phone numbers from caps.ucsc.edu, studentsuccess.ucsc.edu and deanofstudents.ucsc.edu, checked ${esc(D.checked)}.${todayISO() <= '2027-01-03' ? ' Slug Support and the health center are closed until January 4. CAPS’ 24/7 line stays open.' : ''}</p>`;
  const vh = $('v-help'); wireSurvival(vh);
  vh.onclick = e => {
    const o = e.target.closest('[data-open]'); if (o) { openResource(o.dataset.open); return; }
    const l = e.target.closest('[data-lost]'); if (l) { lostOpen = lostOpen === l.dataset.lost ? null : l.dataset.lost; vh.querySelectorAll('[data-lost]').forEach(x => x.setAttribute('aria-pressed', x.dataset.lost === lostOpen)); $('lostOut').innerHTML = lostOpen ? lostHTML(lostOpen) : ''; if (lostOpen) { const d = $('lostDetail'); d.scrollIntoView?.({ behavior: 'smooth', block: 'start' }); d.focus({ preventScroll: true }); } return; }
    const pp = e.target.closest('[data-people]'); if (pp) { const k = pp.dataset.people; if (k) people.sel = new Set([k]); go('explore/people'); return; }
    if (e.target.closest('[data-personalize]')) openOnboard();
  };
  if (open === 'survival') { if (guide) { window.scrollTo?.(0, 0); return; } setTimeout(() => $('survival')?.scrollIntoView?.({ behavior: 'smooth', block: 'start' }), 50); return; }
  const target = open === 'lost' ? (lostOpen ? 'lostDetail' : 'lost') : open ? 'h-' + open : null;
  if (target) setTimeout(() => $(target)?.scrollIntoView?.({ behavior: 'smooth', block: 'start' }), 50);
}

/* ---------- ONBOARDING ---------- */
const OB = [
  ['budget', 'Budget', [['tight', 'Tight'], ['ok', 'Some room']]],
  ['living', 'Where do you live?', [['on', 'On campus'], ['off', 'Off campus in Santa Cruz'], ['commute', 'I commute']]],
  ['time', 'Free time each week', [['few', 'A little'], ['some', 'Some'], ['lots', 'Lots']]],
  ['flags', 'Optional: any of these apply? (unlocks programs you may qualify for)', [['firstgen', 'First-gen'], ['eop', 'EOP'], ['pell', 'Pell Grant'], ['transfer', 'Transfer'], ['parent', 'Student parent'], ['intl', 'International']], true]
];
function openOnboard() {
  lastFocus = document.activeElement; const m = $('onboard'); const p = profile || { goals: [], flags: [] };
  m.innerHTML = `<div class="sheet"><button type="button" class="iconbtn x" id="obClose" aria-label="Close">${ic('x')}</button><h2 id="obTitle">More about me</h2><p class="mut">Everything here is optional and stays on this device. No account, nothing sent anywhere.</p>
  <form class="form" id="obForm">${OB.map(([k, t, opts, multi]) => `<fieldset><legend>${esc(t)}</legend><div class="chips">${opts.map(([v, l]) => `<button type="button" class="chip" data-f="${k}" data-v="${esc(v)}" data-multi="${multi ? 1 : 0}" aria-pressed="${multi ? (p[k] || []).includes(v) : p[k] === v}">${esc(l)}</button>`).join('')}</div></fieldset>`).join('')}
  <div class="row"><button type="submit" class="btn gold">Save</button>${profile ? '<button type="button" class="btn ghost" id="obReset">Clear my profile</button>' : '<button type="button" class="btn ghost" id="obSkip">Not now</button>'}</div></form></div>`;
  m.hidden = false; $('obClose').focus();
  const f = $('obForm');
  f.addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; if (c.dataset.multi === '1') c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); else f.querySelectorAll(`[data-f="${c.dataset.f}"]`).forEach(x => x.setAttribute('aria-pressed', x === c && x.getAttribute('aria-pressed') !== 'true')); });
  f.addEventListener('submit', e => { e.preventDefault(); const np = { goals: [], flags: [], ...(profile || {}) }; OB.forEach(([k, , , multi]) => { const on = [...f.querySelectorAll(`[data-f="${k}"][aria-pressed=true]`)].map(x => x.dataset.v); np[k] = multi ? on : (on[0] ?? null); }); profile = np; persist(); closeOnboard(); toast('Saved'); route(); });
  $('obReset')?.addEventListener('click', () => { profile = null; persist(); store.set('ob', { s: 'skip' }); closeOnboard(); toast('Profile cleared'); route(); });
  $('obSkip')?.addEventListener('click', closeOnboard); $('obClose').addEventListener('click', closeOnboard);
  m.onclick = e => { if (e.target === m) closeOnboard(); };
}
let lastFocus = null;
let sheetClosed = null;
function closeOnboard() { $('onboard').hidden = true; { const f = sheetClosed; sheetClosed = null; if (f) setTimeout(f, 0); } if (/^#r\//.test(location.hash)) { if (rDepth) { const n = rDepth; rDepth = 0; skipRoute = true; history.go(-n); } else { try { history.replaceState(null, '', '#home'); lastHash = 'home'; } catch (e) {} } } (lastFocus && document.contains(lastFocus) ? lastFocus : $('profileBtn')).focus?.(); }
function openSheet(html, title) { sheetClosed = null; lastFocus = document.activeElement; const m = $('onboard'); m.innerHTML = `<div class="sheet"><button type="button" class="iconbtn x" id="shClose" aria-label="Close">${ic('x')}</button><h2 id="obTitle">${esc(title || 'Details')}</h2><div id="shBody" style="margin-top:14px">${html}</div></div>`; m.hidden = false; $('shClose').addEventListener('click', closeOnboard); m.onclick = e => { if (e.target === m) closeOnboard(); }; $('shExplore')?.addEventListener('click', closeOnboard); $('shClose').focus(); return $('shBody'); }
addEventListener('keydown', e => { const m = $('onboard'); if (m.hidden) return; if (e.key === 'Escape') return closeOnboard(); if (e.key !== 'Tab') return; // keep the keyboard inside an open sheet
  const l = [...m.querySelectorAll('a[href],button,input,select,textarea,summary')].filter(x => !x.disabled && x.offsetParent), a = document.activeElement; if (!l.length) return; if (e.shiftKey ? a === l[0] || !l.includes(a) && a.id !== 'obTitle' : a === l[l.length - 1] || !m.contains(a)) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); } });

/* ---------- sharing & feedback ---------- */
function shareUrl(path) { return CFG.siteUrl ? CFG.siteUrl.replace(/\/$/, '') + (/^(r|sos|friend|c|hidden|passport|do)\/[\w-]+$/.test(path) ? '/s/' + path + '.html' : '/#' + path) : ''; } // guides get their own link preview (scripts/make-share.mjs)
function shareThing(title, path, text, fallbackUrl) {
  STATS.shared(); const url = shareUrl(path) || fallbackUrl || '';
  if (navigator.share && url) { navigator.share({ title, text, url }).catch(() => {}); return; }
  copy(text + (url ? ' ' + url : ''), 'Link copied. Send it to a friend.');
}
function issueUrl(template, title, resource) {
  const q = new URLSearchParams({ template, title }); if (resource) q.set('resource', resource);
  return CFG.repoUrl.replace(/\/$/, '') + '/issues/new?' + q.toString();
}

/* ---------- I'm bored / date / weekend ---------- */
let bored = { mode: 'now', time: 'mid', budget: 0, with: 'solo', where: 'any', when: (() => { const h = new Date().getHours(); return h >= 7 && h < 17 ? 'day' : 'night'; })() };
const TIME_MAX = { short: 60, mid: 150, long: 600 };
const NOT_PLANS = ['spaces', 'gym', 'gx', 'practice', 'movies', 'fireside', 'aps'];
function boredPool(o) {
  return D.activities.filter(a => byId[a.id] && (o.mode === 'now' || !NOT_PLANS.includes(a.id)) && a.cost <= o.budget && a.modes.includes(o.with) && (o.where === 'any' || a.where === o.where) && (a.when === 'any' || a.when === o.when) && a.mins <= TIME_MAX[o.time]);
}
const shuffle = a => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
function actRow(a, label) {
  const r = byId[a.id]; const cost = ['Free', 'Under $20', 'Costs more'][a.cost]; const dur = a.mins >= 300 ? 'Half day or more' : a.mins >= 120 ? Math.round(a.mins / 60) + ' hours' : a.mins + ' min';
  return `<div class="act">${label ? `<span class="tag t-now">${esc(label)}</span>` : ''}<h3>${esc(r.t)}</h3><p>${esc(short(r))}</p><div class="meta"><span class="tag">${ic('clock')} ${esc(dur)}</span><span class="tag">${esc(cost)}</span><span class="tag">${ic('pin')} ${a.where === 'campus' ? 'On campus' : 'Santa Cruz'}</span></div><div class="row" style="margin-top:8px"><a class="go" href="${esc(r.u)}" target="_blank" rel="noopener">${esc(actOf(r))} ${ic('ext')}</a><button type="button" class="linkbtn" data-open="${esc(r.id)}">More details</button></div></div>`;
}
function openBored(mode) {
  if (mode) bored.mode = mode;
  const body = openSheet('', 'Find something to do');
  const chips = (key, opts) => `<div class="chips">${opts.map(([v, t]) => `<button type="button" class="chip" data-b="${key}" data-v="${v}" aria-pressed="${String(bored[key]) === String(v)}">${esc(t)}</button>`).join('')}</div>`;
  const draw = () => {
    const o = { ...bored }; if (o.mode === 'date') o.with = 'date';
    let out = '';
    if (o.mode === 'now') { const p = shuffle(boredPool(o)).slice(0, 3); out = p.length ? p.map(a => actRow(a)).join('') : '<p class="empty">Nothing fits all of that. Try more time, a bigger budget or “Anywhere”.</p>'; }
    else {
      const day = shuffle(boredPool({ ...o, when: 'day', time: 'long' })), night = shuffle(boredPool({ ...o, when: 'night', time: 'long' }).filter(a => !day.slice(0, 2).includes(a)));
      if (o.mode === 'date') out = (day[0] ? actRow(day[0], 'Daytime') : '') + (night[0] ? actRow(night[0], 'Evening') : '') || '<p class="empty">Try a bigger budget or “Anywhere”.</p>';
      else out = [day[0] && actRow(day[0], 'Saturday'), night[0] && actRow(night[0], 'Saturday night'), day[1] && actRow(day[1], 'Sunday')].filter(Boolean).join('') || '<p class="empty">Try a bigger budget or “Anywhere”.</p>';
    }
    body.innerHTML = `<div class="seg" role="group" aria-label="Mode" style="margin-top:0">${[['now', 'Right now'], ['date', 'Date idea'], ['weekend', 'Weekend']].map(([k, t]) => `<button type="button" data-bm="${k}" aria-pressed="${bored.mode === k}">${t}</button>`).join('')}</div>
    <div class="form" style="gap:12px;margin:12px 0">
      ${bored.mode === 'now' ? `<fieldset><legend>How much time?</legend>${chips('time', [['short', 'Under an hour'], ['mid', '1–2 hours'], ['long', 'Half a day']])}</fieldset><fieldset><legend>Day or night?</legend>${chips('when', [['day', 'Daytime'], ['night', 'Evening']])}</fieldset>` : ''}
      <fieldset><legend>Budget</legend>${chips('budget', [[0, 'Free'], [1, 'Under $20'], [2, 'Any']])}</fieldset>
      ${bored.mode !== 'date' ? `<fieldset><legend>Who’s coming?</legend>${chips('with', [['solo', 'Just me'], ['friends', 'Friends']])}</fieldset>` : ''}
      <fieldset><legend>Where?</legend>${chips('where', [['campus', 'Stay on campus'], ['any', 'Anywhere']])}</fieldset>
    </div>
    <div class="acts">${out}</div>
    <div class="row" style="margin-top:12px"><button type="button" class="btn gold" id="reroll">${ic('dice')} Shuffle</button><span class="mut" style="font-size:13px">Off campus? Your student ID rides every Metro bus free. Check hours and dates before you go.</span></div>`;
  };
  body.addEventListener('click', e => {
    const m = e.target.closest('[data-bm]'); if (m) { bored.mode = m.dataset.bm; draw(); return; }
    const c = e.target.closest('[data-b]'); if (c) { const k = c.dataset.b; bored[k] = k === 'budget' ? +c.dataset.v : c.dataset.v; draw(); return; }
    if (e.target.closest('#reroll')) { draw(); return; }
    const d = e.target.closest('[data-open]'); if (d) { closeOnboard(); openResource(d.dataset.open); }
  });
  draw();
}

/* ---------- Find your people ---------- */
let people = { sel: new Set([['music', 'music'], ['create', 'art'], ['active', 'outdoors']].filter(([g]) => profile?.goals?.includes(g)).map(x => x[1])), shy: false };
function renderPeople() {
  const b = $('exBody');
  const draw = () => {
    const ints = D.interests.filter(i => people.sel.has(i.k));
    const clubs = []; const seen = new Set();
    ints.forEach(i => { const re = i.kw ? new RegExp(i.kw, 'i') : null; D.clubs.forEach(c => { if (!seen.has(c.n) && (i.cats.includes(c.c) || (re && re.test(c.n + ' ' + c.d)))) { seen.add(c.n); clubs.push(c); } }); });
    const social = ['slugstart', 'gx', 'tix', 'trips', 'events', 'kzsc'];
    const ids = [...new Set([...ints.flatMap(i => i.ids), ...social])].filter(i => byId[i]);
    b.innerHTML = `<p class="mut" style="margin:6px 0 12px">Pick what you’re into and I’ll find your clubs and easy ways in.</p>
    <div class="chips wrapchips" role="group" aria-label="Interests">${D.interests.map(i => `<button type="button" class="chip" data-int="${i.k}" aria-pressed="${people.sel.has(i.k)}">${esc(i.t)}</button>`).join('')}</div>
    <label class="chk" style="margin-top:8px"><input type="checkbox" id="shy"${people.shy ? ' checked' : ''}> I’m new and a little nervous about joining things</label>
    ${!ints.length ? '<p class="empty">Pick at least one interest to see your matches.</p>' : `
    ${people.shy ? `<div class="intent" style="margin-top:14px"><b>Easy ways in</b><p>Drop-in classes and big welcome events let you show up without committing. Most clubs post meeting times on Instagram in weeks 1–3, and it’s normal to DM and ask if beginners are welcome. Going to the same thing a few times is how strangers become friends.</p></div>` : ''}
    <div class="sec" style="margin-top:20px"><div class="sechead"><h2>${clubs.length} clubs for you</h2><a href="#explore/clubs">All clubs</a></div>
    <div class="grid">${clubs.slice(0, 9).map(c => `<article class="card club"><div class="tags"><span class="tag">${esc(c.c)}</span></div><h3>${esc(c.n)}</h3><p>${esc(c.d)}</p>${c.i ? `<a class="ig" href="https://www.instagram.com/${esc(c.i)}/" target="_blank" rel="noopener">@${esc(c.i)} on Instagram</a>` : '<span class="mut" style="font-size:14px;margin-top:auto">See the official directory</span>'}</article>`).join('')}</div>
    ${clubs.length > 9 ? `<button type="button" class="btn ghost small" id="moreClubs" style="margin-top:12px">Show all ${clubs.length}</button>` : ''}</div>
    <div class="sec"><div class="sechead"><h2>Ways to meet people</h2></div><div class="mini">${ids.map(i => `<button type="button" data-open="${esc(i)}"><span><b>${esc(byId[i].t)}</b><br><small>${esc(TYPES[byId[i].$]?.[0] || '')}</small></span>${ic('chevron')}</button>`).join('')}</div></div>
    <div class="panel callout sec"><div><h3>Can’t find your people?</h3><p>Start the club yourself. College Project Funding gives up to $500 for student projects and events.</p></div><button type="button" class="btn" data-open="projfund">See how</button></div>`}`;
  };
  b.onclick = e => {
    const c = e.target.closest('[data-int]'); if (c) { const k = c.dataset.int; people.sel.has(k) ? people.sel.delete(k) : people.sel.add(k); draw(); return; }
    if (e.target.closest('#moreClubs')) { const ints = D.interests.filter(i => people.sel.has(i.k)); exState.ccat = ints.length === 1 && ints[0].cats[0] ? ints[0].cats[0] : 'All'; exState.cq = ''; go('explore/clubs'); return; }
    const o = e.target.closest('[data-open]'); if (o) openResource(o.dataset.open);
  };
  b.onchange = e => { if (e.target.id === 'shy') { people.shy = e.target.checked; draw(); } };
  draw();
}

/* ---------- Student tools (nothing typed here is saved) ---------- */
let toolTab = 'gpa';
const TOOLS = [['gpa', 'GPA calculator'], ['goal', 'Raise my GPA'], ['final', 'Final grade'], ['pay', 'Paycheck'], ['rent', 'Rent splitter'], ['budget', 'Budget'], ['count', 'Countdowns']];
function renderTools() {
  const b = $('pBody');
  b.innerHTML = `<div class="seg" role="group" aria-label="Tools">${TOOLS.map(([k, t]) => `<button type="button" data-tt="${k}" aria-pressed="${toolTab === k}">${t}</button>`).join('')}</div><div class="panel" id="toolBox" style="margin-top:8px"></div><p class="mut" style="font-size:13px;margin-top:10px">Numbers you type in these tools stay on this page and aren’t saved anywhere. Results are estimates; your official records are in MyUCSC.</p>`;
  b.querySelector('.seg').addEventListener('click', e => { const t = e.target.closest('[data-tt]'); if (!t) return; toolTab = t.dataset.tt; try { history.replaceState(null, '', '#tool/' + toolTab); } catch (err) {} renderTools(); });
  ({ gpa: toolGPA, goal: toolGoal, pay: toolPay, final: toolFinal, rent: toolRent, budget: toolBudget, count: toolCount }[toolTab] || toolGPA)($('toolBox'));
}
const num = (id, label, val = '', attrs = '') => `<label class="fld"><span>${label}</span><input id="${id}" type="number" inputmode="decimal" value="${val}" ${attrs}></label>`;
function toolGPA(box) {
  const grades = Object.keys(L.GRADE_POINTS);
  const row = i => `<div class="trow" data-row><label class="fld"><span>Credits</span><input type="number" inputmode="numeric" min="0" step="1" value="5" data-cr></label><label class="fld"><span>Grade</span><select data-gr>${grades.map(g => `<option${g === 'A' ? ' selected' : ''}>${g}</option>`).join('')}</select></label><button type="button" class="iconbtn" data-del aria-label="Remove course">${ic('x')}</button></div>`;
  box.innerHTML = `<h2 style="font-size:20px">GPA calculator</h2><p class="mut" style="margin:4px 0 12px">Uses UCSC’s grade points (A- 3.7, B+ 3.3…). Pass/No Pass and W don’t count.</p>
  <div id="rows">${[0, 1, 2].map(row).join('')}</div><button type="button" class="btn ghost small" id="addRow">Add a course</button>
  <details style="margin-top:12px"><summary class="linkbtn">Include my current GPA</summary><div class="trow">${num('pg', 'Current UCSC GPA', '', 'min="0" max="4" step="0.01"')}${num('pc', 'Letter-graded credits so far', '', 'min="0" step="1"')}</div></details>
  <div class="result" id="gpaOut" aria-live="polite"></div>
  <p class="mut" style="font-size:13px">Retaking a C- or lower? For your first 15 repeated credits, only the new grade counts. <button type="button" class="linkbtn" data-open="repeat">How retakes work</button></p>`;
  const calc = () => { const rows = [...box.querySelectorAll('[data-row]')].map(r => ({ credits: r.querySelector('[data-cr]').value, grade: r.querySelector('[data-gr]').value })); const res = L.gpa(rows, { gpa: $('pg').value, credits: $('pc').value }); $('gpaOut').innerHTML = res ? `<b>${res.gpa.toFixed(2)}</b><span>GPA over ${res.credits} credits</span>` : '<span>Add a course to see your GPA.</span>'; };
  box.addEventListener('input', calc); box.addEventListener('change', calc);
  box.addEventListener('click', e => { if (e.target.closest('#addRow')) { $('rows').insertAdjacentHTML('beforeend', row()); calc(); } const d = e.target.closest('[data-del]'); if (d) { d.closest('[data-row]').remove(); calc(); } const o = e.target.closest('[data-open]'); if (o) openResource(o.dataset.open); });
  calc();
}
function toolGoal(box) { // what you'd need to average from here to reach a GPA
  box.innerHTML = `<h2 style="font-size:20px">Raise my GPA</h2><p class="mut" style="margin:4px 0 12px">See what you’d need to average from now on. Use numbers from MyUCSC.</p>
  <div class="trow">${num('gg', 'GPA now', '', 'min="0" max="4" step="0.01"')}${num('gc', 'Graded credits so far', '', 'min="0" step="1"')}${num('gt', 'GPA you want', '', 'min="0" max="4" step="0.01"')}${num('gn', 'Credits left to earn', '45', 'min="1" step="1"')}</div><div class="result" id="ggOut" aria-live="polite"></div><div id="ggHelp"></div>`;
  const calc = () => { const r = L.gpaGoal($('gg').value, $('gc').value, $('gt').value, $('gn').value), o = $('ggOut'); if (!r) { o.innerHTML = '<span>Fill in all four numbers.</span>'; $('ggHelp').innerHTML = ''; return; }
    o.innerHTML = r.need <= 0 ? '<b>You’re already there</b><span>Keep doing what you’re doing.</span>' : r.need > 4 ? `<b>${r.best.toFixed(2)}</b><span>is the highest you could reach with that many credits, even with straight As. Pick a closer goal, or plan more credits.</span>` : `<b>${r.need.toFixed(2)}</b><span>is the average you’d need. That’s about a ${esc(r.letter)}.</span>`;
    $('ggHelp').innerHTML = r.need > 3 ? '<p class="mut">Two things move a GPA fastest: tutoring before the first midterm, and retaking a C- or lower, since the new grade replaces the old one for your first 15 repeated credits.</p><div class="row wrapx"><a class="btn small ghost" href="#r/lss">Free tutoring</a><a class="btn small ghost" href="#r/repeat">How retakes work</a></div>' : ''; };
  box.addEventListener('input', calc); calc();
}
function toolPay(box) {
  box.innerHTML = `<h2 style="font-size:20px">Paycheck estimate</h2><p class="mut" style="margin:4px 0 12px">What a campus job adds up to, and how much time it takes from your week.</p>
  <div class="trow">${num('pw', 'Pay per hour $', '', 'min="0" step="0.25"')}${num('ph', 'Hours a week', '10', 'min="0" step="1"')}${num('pt', 'Taken out for taxes %', '8', 'min="0" max="60" step="1"')}</div><div class="result" id="pOut" aria-live="polite"></div><p class="mut" style="font-size:13px">Taxes depend on your W-4, so 8% is only a starting guess. Many students get some of it back by filing. Have work-study? Stop when you’ve earned your award. <a href="#admin/work">How student pay works</a> · <a href="#r/tax">File taxes free</a></p>`;
  const calc = () => { const r = L.paycheck($('pw').value, $('ph').value, $('pt').value); $('pOut').innerHTML = r ? `<ul class="split"><li><span>Every two weeks</span><b>$${r.two.toLocaleString()}</b></li><li><span>In a 10-week quarter</span><b>$${r.quarter.toLocaleString()}</b></li></ul><span>after taxes, about. ${r.hours > 20 ? 'That’s more than 20 hours a week. It gets hard to keep up with a full load, so talk to an adviser first.' : `With 15 credits, plan on about ${45 + r.hours} hours a week for school and work together.`}</span>` : '<span>Type your hourly pay. It’s on the Handshake posting.</span>'; };
  box.addEventListener('input', calc); calc();
}
function toolFinal(box) {
  box.innerHTML = `<h2 style="font-size:20px">What do I need on the final?</h2><p class="mut" style="margin:4px 0 12px">Use the percentages from your syllabus.</p>
  <div class="trow">${num('fc', 'Current grade %', '88')}${num('fw', 'Final is worth %', '30')}${num('ft', 'Grade you want %', '90')}</div><div class="result" id="fOut" aria-live="polite"></div>`;
  const calc = () => { const n = L.finalNeeded($('fc').value, $('fw').value, $('ft').value); const o = $('fOut');
    if (n == null) { o.innerHTML = '<span>Fill in all three numbers.</span>'; return; }
    o.innerHTML = n <= 0 ? `<b>You’re set</b><span>You’ll reach it even with a 0 on the final.</span>` : n > 100 ? `<b>${n}%</b><span>Over 100%, so it isn’t reachable with this weighting. Ask your instructor about options, and know the Pass/No Pass deadline is week 9. <button type="button" class="linkbtn" data-open="pnp">Pass/No Pass</button></span>` : `<b>${n}%</b><span>needed on the final</span>`; };
  box.addEventListener('input', calc); box.addEventListener('click', e => { const o = e.target.closest('[data-open]'); if (o) openResource(o.dataset.open); }); calc();
}
function toolRent(box) {
  const person = (n, i) => `<div class="trow" data-p><label class="fld"><span>Name</span><input type="text" value="${esc(n)}" data-n></label><label class="fld"><span>Share (room size or 1)</span><input type="number" inputmode="decimal" min="0" step="0.1" value="1" data-w></label><button type="button" class="iconbtn" data-del aria-label="Remove person">${ic('x')}</button></div>`;
  box.innerHTML = `<h2 style="font-size:20px">Rent splitter</h2><p class="mut" style="margin:4px 0 12px">Split rent by room size (bigger room, bigger share) and utilities evenly.</p>
  <div class="trow">${num('rr', 'Monthly rent $', '3200')}${num('ru', 'Utilities and internet $', '200')}</div>
  <div id="ppl">${['You', 'Roommate 1', 'Roommate 2'].map(person).join('')}</div><button type="button" class="btn ghost small" id="addP">Add a roommate</button>
  <div class="result" id="rOut" aria-live="polite"></div><button type="button" class="btn small" id="rCopy">${ic('copy')} Copy the split</button>`;
  let last = [];
  const calc = () => { last = L.rentSplit($('rr').value, $('ru').value, [...box.querySelectorAll('[data-p]')].map(p => ({ name: p.querySelector('[data-n]').value || 'Roommate', weight: p.querySelector('[data-w]').value }))); $('rOut').innerHTML = last.length ? `<ul class="split">${last.map(x => `<li><span>${esc(x.name)}</span><b>$${x.amount.toFixed(2)}</b></li>`).join('')}</ul>` : '<span>Add at least one person.</span>'; };
  box.addEventListener('input', calc);
  box.addEventListener('click', e => { if (e.target.closest('#addP')) { $('ppl').insertAdjacentHTML('beforeend', person('Roommate ' + (box.querySelectorAll('[data-p]').length))); calc(); } const d = e.target.closest('[data-del]'); if (d) { d.closest('[data-p]').remove(); calc(); } if (e.target.closest('#rCopy')) copy('Rent split: ' + last.map(x => `${x.name} $${x.amount.toFixed(2)}`).join(', '), 'Split copied'); });
  calc();
}
function toolBudget(box) {
  const line = (id, l, v) => num(id, l, v, 'min="0" step="1"');
  box.innerHTML = `<h2 style="font-size:20px">Monthly budget</h2><p class="mut" style="margin:4px 0 12px">A quick monthly check. Nothing here is saved.</p>
  <h3 style="font-size:16px">Money in</h3><div class="trow">${line('bi1', 'Job $', '')}${line('bi2', 'Aid or family $', '')}${line('bi3', 'Other $', '')}</div>
  <h3 style="font-size:16px;margin-top:10px">Money out</h3><div class="trow">${line('be1', 'Rent $', '')}${line('be2', 'Food $', '')}${line('be3', 'Phone $', '')}${line('be4', 'Transport $', '')}${line('be5', 'Other $', '')}</div>
  <div class="result" id="bOut" aria-live="polite"></div><div id="bHelp"></div>`;
  const calc = () => { const v = ids => ids.map(i => ({ amount: $(i).value })); const r = L.budget(v(['bi1', 'bi2', 'bi3']), v(['be1', 'be2', 'be3', 'be4', 'be5']));
    $('bOut').innerHTML = r.income || r.expenses ? `<b class="${r.left < 0 ? 'neg' : ''}">${r.left < 0 ? '−' : ''}$${Math.abs(r.left).toLocaleString()}</b><span>${r.left < 0 ? 'short each month' : 'left each month'}</span>` : '<span>Fill in what you have.</span>';
    $('bHelp').innerHTML = r.left < 0 ? `<p style="margin:10px 0 6px"><b>Ways to close the gap:</b></p><div class="related">${['calfresh', 'pantries', 'slugcents', 'jobs', 'faadvance', 'metro'].map(i => `<button type="button" data-open="${i}">${esc(byId[i].t)}</button>`).join('')}</div>` : ''; };
  box.addEventListener('input', calc); box.addEventListener('click', e => { const o = e.target.closest('[data-open]'); if (o) openResource(o.dataset.open); }); calc();
}
function toolCount(box) {
  const t = today(); const n = quarterNow();
  const items = [];
  if (n) { const st = Dt(n.q.start); if (n.before) items.push([`${n.q.n} classes start`, Dt(n.q.start)]); else { items.push([`Last day of ${n.q.n} classes (approx.)`, addDays(st, 7 * 10 - 3)]); items.push([`${n.q.n} finals end (approx.)`, addDays(st, 7 * 11 - 3)]); } }
  upcoming(6).filter(e => !/classes start/i.test(e.t)).slice(0, 5).forEach(e => items.push([e.t + (e.a ? ' (approx.)' : ''), e.date]));
  box.innerHTML = `<h2 style="font-size:20px">Countdowns</h2><p class="mut" style="margin:4px 0 12px">${esc(quarterLine())}</p><div class="counts">${items.map(([l, d]) => { const k = days(t, d); return `<div class="count1"><b>${k}</b><span>day${k === 1 ? '' : 's'} until</span><p>${esc(l)}</p><small>${fmt(d)}</small></div>`; }).join('')}</div>`;
}

/* ---------- Wrapped ---------- */
function renderWrapped() {
  const disc = Object.values(marks).filter(v => v === 'new').length;
  const bdone = D.bucket.filter(b => bucket[b.t]).length; const badge = BADGES.filter(([k]) => bdone >= k).pop();
  const totalSaved = Object.values(savings).reduce((a, b) => a + b, 0);
  const tr = Object.values(apps).filter(Boolean); const sub = tr.filter(v => v === 'submitted' || v === 'awarded').length;
  const sv = Object.keys(saved).length;
  const p = plans[planQuarter().n]; const pdone = p ? Object.keys(p.done).length : 0;
  const empty = !disc && !bdone && !totalSaved && !tr.length && !sv;
  $('pBody').innerHTML = `<div class="wrapped" style="margin-top:14px">${slug('slug w-slug')}
    <small>My UCSC, so far</small><h2>${badge ? esc(badge[1]) : 'Just getting started'}</h2>
    <div class="wgrid">
      <div><b>${disc}</b><span>things I didn’t know UCSC offered</span></div>
      <div><b>${bdone}/${D.bucket.length}</b><span>bucket list done</span></div>
      <div><b>$${totalSaved.toLocaleString()}</b><span>saved (amounts I logged)</span></div>
      <div><b>${tr.length}</b><span>funding applications tracked${sub ? `, ${sub} submitted` : ''}</span></div>
      <div><b>${sv}</b><span>secrets saved</span></div>
      <div><b>${pdone}</b><span>quarter plan steps done</span></div>
    </div><p class="wfoot">Slug Secrets · You paid for college. Get everything out of it.</p></div>
  ${empty ? '<p class="mut" style="margin-top:12px">Your Wrapped fills in as you mark secrets “New to me,” check off your bucket list, log savings and track applications. Every number comes from what you did here.</p>' : ''}
  <div class="row" style="margin-top:14px"><button type="button" class="btn gold" id="wStory">${ic('share')} Story card</button><button type="button" class="btn ghost" id="wShare">Share as text</button></div>`;
  $('wStory')?.addEventListener('click', () => openStory({ kicker: 'My UCSC Wrapped', title: badge ? badge[1] : 'Just getting started', items: [`${disc} things I didn’t know UCSC offered`, `${bdone}/${D.bucket.length} bucket list done`, ...(totalSaved ? [`$${totalSaved.toLocaleString()} saved`] : []), `${tr.length} funding applications tracked`] }, 'My UCSC so far, from Slug Secrets.', 'plan/wrapped'));
  $('wShare').addEventListener('click', () => shareThing('My UCSC Wrapped', 'home', `My UCSC so far: ${disc} things I didn’t know UCSC offered, ${bdone}/${D.bucket.length} bucket list done${totalSaved ? `, $${totalSaved} saved` : ''}. Find yours on Slug Secrets.`, ''));
}

/* ---------- About, privacy, roadmap ---------- */
const CHANGELOG = [['39.0', 'Shared links open on the right page right away, even on slow signal. Search asks when it isn’t sure, knows a lot more, and puts 911 first more often. New winter hours for the gym, pool and library, and a page to tell me what to fix.'], ['38.0', 'Slug woke up. Tap it on Home and it’ll tell you something useful. Your Passport has real stamps now, Home is a third shorter on a phone, and dream pages open folded.'], ['37.0', '302 new real photos. Every one of the 93 dreams has an honest guide now. New: the cheat code, build something, learn anything, a day in their life, the radar, the first $1,000, the UCSC experience and a private scrapbook.'], ['35.0', 'Plans for what’s going on, straight answers about campus, what you can afford, and a Home you can use in about a second.'], 
  ['v31 (December 2026)', 'I understand 93 kinds of dreams now, ask when a word means two things, and skip what you’ve already done. Get ahead is new: when you could graduate, ways to earn credit, and what most people find out too late. You can pick the tour that fits you.'],
  ['v23 (December 2026)', 'Every major has a career playbook now, all 75 of them. The interests page grew from 20 to 34, with how to show your work and make your first money from it. Clubs are easier to browse too.'],
  ['v22 (December 2026)', 'Scholarships and programs now say if they’re open, and I hide the ones you can’t apply for. My Day has five picks for today. There’s also a career checklist with messages you can copy, and a list of small things worth doing before you graduate.'],
  ['v21 (December 2026)', 'You asked for less to read, so I cut it down. Every resource now starts with one plain line, where it is, and a button that says what it does. The full details are one tap away.'],
  ['v20 (December 2026)', 'I can show you around now. An optional tour points at the real buttons and takes under a minute, and the bigger tools have a short how-to the first time you open them. Skip any of it, or replay it from My UCSC.'],
  ['v19 (December 2026)', 'A cheat sheet for every form and office, a dictionary for words nobody explained, an opportunity finder with a tracker, a journey from move-in to graduation, and your rights in plain words. Tell me three problems at once and I’ll put them in order.'],
  ['v18 (December 2026)', 'Straight answers first. Ask in your own words and I’ll tell you the one thing to do, right for today’s date and time. Parking tonight means tonight, saved things say when a date has passed, and old links no longer dead-end.'],
  ['v17 (December 2026)', 'Hand-drawn pictures for every section, lettering inspired by park trail signs, a wooden sign for what’s live, and fewer boxes.'],
  ['v16 (December 2026)', 'A 20-second welcome that asks what you want out of UCSC and picks things for you. It’s optional, needs no account and stays on your device. Change your answers anytime in My UCSC.'],
  ['v15 (December 2026)', 'Much simpler. A calm home page, five clear sections, short lists that open up when you want more, and one main answer when you search. Ask Slug understands slang, typos and vague questions far better, asks when it isn’t sure, and says so when it doesn’t know. Nothing was removed.'],
  ['v14.1 (December 2026)', 'Clearer home page, a private way to send feedback, and a fresh check of phone numbers and campus stories. UC SHIP questions now go to 831-502-8440.'],
  ['v14 (December 2026)', 'Hidden UCSC: over 40 places to find by mood, each with its source. UCSC through the years, who your college is named after, and which campus legends are true. The Adventure Passport, with stamps only you can see. My Day has a daily find. New guides for missing paychecks, burnout, breakups, job offers and what happens to your files after you graduate.'],
  ['v13 (December 2026)', 'Ask Slug: search now answers with your next steps, cost, who qualifies and who to call, and catches when you mention two problems at once. New: My Day, Near me, What am I missing?, and Help a friend. Fourteen new survival guides, like a towed car, a cheating accusation and losing aid. Before you spend now covers 50 kinds of purchases. A simpler Everything page, shared links with previews, and the app updates itself.'],
  ['v12 (December 2026)', 'A new look inspired by Santa Cruz: redwoods, fog and the bay on the home page, changing with the time of day. Warmer light mode, charcoal dark mode, and a quiet color for each topic. Help guides now open straight to the steps, details open over the page you’re on, and scholarships have their own tab.'],
  ['v11 (December 2026)', 'An Everything page, a search bar on every page that understands plain questions and typos, shortcuts you choose, and “Show me something I didn’t know.” New tools: Can I make it to class, study spot finder, Slug Points calculator, between-classes ideas, first-time guides, easier ways to make friends, Life Admin with exact dates, and 17 everyday-problem guides. Fixed: student IDs moved to Hahn 190, and Atrium replaced the GET app.'],
  ['v10 · Dec 2026', 'Campus map (buildings, classrooms, water, restrooms, food, pantries, bus stops, AEDs and accessible routes from UCSC’s own map data), Where can I park? for any time, Do I need to move my car? with reminders, dining menus inside the app with clear break and closure messages, and about 110 moved UCSC links fixed.'],
  ['v9 · Dec 2026', 'A simpler home page, one search for everything, a food page, and live weather, library, dining and event data.'],
  ['v8 · Dec 2026', 'Student Survival Center (59 real situations with steps, tap-to-call numbers, hours, Plan B and what to say), Find a Job hub, a simpler home page with the eight essentials, and automatic upkeep: expired offers and past deadlines hide themselves, and old info is labeled.'],
  ['v7 · Dec 2026', 'Class Connect (249 courses, any course code opens a page with official info, free help, moderated class groups and student advice), I want to get into… (20 roadmaps from zero with a 30-day plan), and My UCSC (classes, goals, deadlines, saved items and perks in one private dashboard).'],
  ['v6 · Dec 2026', 'What your @ucsc.edu unlocks (verified perks plus a private wallet), Can UCSC pay for this?, What do I say? message templates, the Unwritten Rules (official policy vs advice), Before you graduate, a Plan B on every resource, private “It helped” reports, and a simpler home page.'],
  ['v5 · Dec 2026', 'Put Me On (weekly picks), Things I Wish I Knew, It’s Not Too Late, If I Were You, Pass It Forward, Student Stories (moderated, never made up), and shareable collections with story cards.'],
  ['v4 · Dec 2026', 'New look and mascot, a simpler homepage, Before You Buy (find free or borrowable options before you spend money), I Feel Lost (gentle next steps), This Week at UCSC and Opportunities Closing Soon.'],
  ['v3 · Dec 2026', 'Today page with “usually open now,” free food radar (turns on with the events feed), student tools, Find Your People, I’m Bored and date planner, share links, Wrapped, and this About page.'],
  ['v2 · Dec 2026', 'Rebuilt with five sections, personalization, smart search, Free Money Finder, Build My Quarter, roadmaps, hidden classes, college explorer and step-by-step help.'],
  ['v1 · Dec 2026', 'First version: verified secrets, all clubs, deadlines and a bucket list.']
];
const ROADMAP = [['Next', ['Fix whatever testers find confusing', 'New academic dates and dining prices each summer', 'Student suggestions and corrections, reviewed before they go live']], ['Would love to add, if UCSC publishes the data', ['Live seat counts and wall outlets for study spots', 'Who’s teaching each class, updated daily']]];
let installEv = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEv = e; });
const installed = () => !!(matchMedia?.('(display-mode: standalone)').matches || navigator.standalone);
function openInstall() {
  if (installEv) { installEv.prompt(); installEv.userChoice?.finally?.(() => { installEv = null; }); return; }
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  openSheet(`<div class="tourb">${slug('slug tour-slug', '', 'yay')}<p>It opens like an app and still works when the Wi-Fi doesn’t. No app store, no account.</p></div><ol class="asks">${(ios ? ['Open this page in Safari.', 'Tap the Share button.', 'Choose “Add to Home Screen”, then “Add”.'] : ['Open your browser’s menu (the three dots).', 'Choose “Install app” or “Add to Home screen”.', 'Tap “Install”.']).map(x => `<li>${x}</li>`).join('')}</ol>`, 'Put it on your phone');
}
function openAbout() {
  const fb = FB ? `<div class="row" style="margin-top:10px"><button type="button" class="btn small" data-fb>Give feedback</button></div><p class="mut" style="font-size:13px">Private. Only Bereket reads it.</p>` : CFG.repoUrl ? `<div class="row" style="margin-top:10px"><a class="btn small" href="${esc(issueUrl('suggest-secret.yml', 'Suggest: '))}" target="_blank" rel="noopener">Suggest a secret</a><a class="btn ghost small" href="${esc(issueUrl('report-outdated.yml', 'Outdated: '))}" target="_blank" rel="noopener">Report outdated info</a></div><p class="mut" style="font-size:13px">Submissions are public on GitHub and reviewed before anything changes on the site.</p>` : `<p class="mut">Suggestions and corrections open when the site launches publicly. Every submission will be reviewed before anything changes.</p>`;
  openSheet(`<div class="about">
    <p class="mline">You shouldn’t have to know the right people to make your dreams a reality.</p>
    <div class="row tr-ab"><button type="button" class="btn small gold" data-tour>${ic('compass')} Take a tour</button><button type="button" class="btn small ghost" data-tour="new">What’s new</button></div>
    <div class="mission">${slug('slug m-slug')}<div><p>I built this because I kept finding out about good things too late.</p><p class="sig"><a href="#why" data-close>Read why I built it</a></p></div></div>
    <p><b>No gatekeeping. No judgment. Nobody should feel like everyone else knows something they don’t.</b></p>
    <h3>Can you trust it?</h3><p>Everything links to its source and was checked in ${esc(D.checked)}. Dates marked “approx.” are estimates. No fake events, reviews or live data.</p>
    <h3>Your privacy</h3><p>No account${CFG.analytics?.approved && CFG.analytics?.provider ? ', no ads, and only anonymous counts of which tools get used (never searches, help pages or anything you type)' : ', no tracking, no analytics, no ads'}. What you save stays in this browser. Searches are never recorded, including anything about health, money or a crisis.</p>
    ${CFG.analytics?.approved && CFG.analytics?.provider ? `<p><label><input type="checkbox" id="anaOff"${store.get('noana', 0) ? ' checked' : ''}> Don’t count me</label></p>` : ''}
    ${impactHTML()}
    <h3>Help shape it</h3>${fb}
    <p class="small"><a href="status.html" target="_blank" rel="noopener">Site status (for maintainers)</a></p>
    <details class="fold"><summary>Roadmap</summary>${ROADMAP.map(([h, xs]) => `<p style="margin:6px 0 2px"><b>${esc(h)}</b></p><ul>${xs.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</details>
    <h3>What’s new</h3>${CHANGELOG.map(([v, t], i) => `${i === 1 ? '<details class="fold"><summary>Older updates</summary>' : ''}<p><b>${esc(v)}</b><br>${esc(t)}</p>`).join('')}</details>
    <p class="closing">Learn the secrets. Share the knowledge. Help the next Slug.</p>
    <p class="mut" style="font-size:13px">Independent and student-made. Not affiliated with or endorsed by UC Santa Cruz.</p></div>`, 'About Slug Secrets');
}
$('aboutBtn')?.addEventListener('click', openAbout);
/* private feedback: shows up only once config.js points at a real form */
function openFeedback(kind) {
  const page = location.hash, v = document.querySelector('meta[name=app-version]')?.content || ''; const list = kind ? [window.SSBeta.KINDS.find(k => k[0] === kind)] : window.SSBeta.KINDS;
  openSheet(`<p>What’s it about? It opens a short private form. No sign-in, no name needed.</p><div class="panel wlist">${list.map(([t, d]) => `<a class="wrow" href="${esc(window.SSBeta.link(CFG.feedback, t, page, v))}" target="_blank" rel="noopener"><span class="hmain"><b>${esc(t)}</b><small>${esc(d)}</small></span>${ic('ext')}</a>`).join('')}</div><p class="mut small">Only Bereket reads these. Please don’t include private or medical details. If you need help right now, <a href="#help">go here</a>.</p>`, 'Give feedback');
}
if (FB) { $('fbBtn').hidden = false; $('fbFoot').hidden = false; $('ghRep').hidden = true; }
document.addEventListener('click', e => { const b = e.target.closest?.('[data-fb]'); if (b) { e.preventDefault(); openFeedback(b.dataset.fb); } if (e.target.id === 'anaOff') store.set('noana', e.target.checked ? 1 : 0); });

$('aboutBtn') && ($('aboutBtn').innerHTML = ic('info'));

/* ---------- optional live data & offline support (only when deployed) ---------- */
if (CFG.siteUrl && typeof fetch === 'function' && location.protocol !== 'file:') {
  fetch('data/events.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(j => { if (j && j.events) { events = j; if (!$('v-home').hidden) renderHome(); } }).catch(() => {});
}
if (CFG.siteUrl && 'serviceWorker' in navigator && location.href.startsWith(CFG.siteUrl)) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
/* keep everyone on the newest version: check on open, when someone comes back to the tab, and every 10 minutes */
if (CFG.siteUrl && location.href.startsWith(CFG.siteUrl)) {
  const mine = document.querySelector('meta[name=app-version]')?.content; let last = 0, ready = null;
  const busy = () => TOUR.active() || !$('onboard').hidden || [...document.querySelectorAll('main input:not([type=checkbox]):not([type=radio]):not([type=range]),main textarea,#gq')].some(x => x === document.activeElement || (x.value && x.value !== x.defaultValue));
  const apply = () => { let tried = null; try { tried = sessionStorage.ss_upd; if (tried !== ready) sessionStorage.ss_upd = ready; } catch (e) { tried = ready; } if (tried === ready) return; location.reload(); };
  const check = () => { if (document.hidden) return; if (ready) { if (!busy()) apply(); return; } if (Date.now() - last < 60000) return; last = Date.now();
    fetch('index.html?v=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.text() : '').then(t => { const v = (/name="app-version" content="([^"]+)"/.exec(t) || [])[1]; if (!v || v === mine) return; ready = v; if (!busy()) apply(); }).catch(() => {}); };
  setTimeout(check, 2500); navigator.serviceWorker?.addEventListener?.('controllerchange', () => { last = 0; setTimeout(check, 300); }); setInterval(check, 600000); document.addEventListener('visibilitychange', check); addEventListener('pageshow', e => { if (e.persisted) check(); }); addEventListener('hashchange', () => ready && setTimeout(check, 50));
}

$('gback').innerHTML = ic('chevron') + '<span>Back</span>'; $('gback').onclick = goBack; $('gall').innerHTML = ic('compass') + '<span>Everything</span>';
$('gform').onsubmit = e => { e.preventDefault(); const q = $('gq').value.trim(); if (q) CODE_RE.test(q) ? go('class/' + codeSlug(q)) : runSearch(q); }; attachSuggest($('gq'));
addEventListener('keydown', e => { if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '') && $('onboard').hidden) { e.preventDefault(); ($('gbar').hidden ? $('hq') : $('gform').hidden ? $('gsq') : $('gq'))?.focus(); } });
document.querySelector('.foot').insertAdjacentHTML('beforebegin', window.SSScene.ridge());
{ const q = new URLSearchParams(location.search), code = q.get('code'); if (PKON && PKC.mode === 'live' && (code || q.get('error'))) { history.replaceState(null, '', location.pathname + '#pickup'); loadScript('pickup.js').then(() => { const x = window.SSPickup({ cfg: PKC, ic, esc, slug, store, go, toast, sheet: openSheet, close: closeOnboard, $, shareThing, L, home: CFG.siteUrl }); PKAPP = x; return code ? x.land(code) : toast('Sign-in didn’t finish. Use your @ucsc.edu account.'); }).catch(() => toast('Sign-in didn’t work. Use your @ucsc.edu account.')).then(() => go('pickup')); } }
window.SSReady = true; unboot(); setTimeout(loadMent, 1200); // small, and it lets plans and campus answers show without waiting for the big search file
 $('main').classList.remove('opening');
route();
WEL.maybe();
})();
