// Checks data.js for mistakes before anything ships. Run: npm run validate
import { readFileSync } from 'node:fs';
import { loadData } from './load-data.mjs';
export function validate(D) {
  const errs = []; const e = m => errs.push(m);
  const TYPES = ['free', 'fees', 'discount', 'cost', 'need', 'competitive', 'paid', 'save', 'rule'];
  const CATS = ['Create', 'Study', 'Software', 'Get around', 'Fitness', 'Explore', 'Career', 'Food & money', 'Save on fees', 'Health'];
  const ids = new Set();
  for (const r of D.resources) {
    if (ids.has(r.id)) e(`duplicate id ${r.id}`); ids.add(r.id);
    for (const k of ['id', 'c', 't', 'd', 'h', 'u']) if (!r[k] || typeof r[k] !== 'string') e(`${r.id}: missing ${k}`);
    if (!/^https:\/\//.test(r.u)) e(`${r.id}: link must be https`);
    if (!CATS.includes(r.c)) e(`${r.id}: unknown category ${r.c}`);
    if (!TYPES.includes(r.$)) e(`${r.id}: unknown cost type ${r.$}`);
    if (!Array.isArray(r.w) || !Array.isArray(r.k)) e(`${r.id}: w and k must be arrays`);
    if (r.m && !(r.m.amt && r.m.kind && r.m.who && r.m.when)) e(`${r.id}: money info incomplete`);
  }
  for (const x of D.deadlines) { if (!/^\d{4}-\d{2}-\d{2}$/.test(x.d)) e(`deadline date ${x.d}`); if (!/^https:\/\//.test(x.u)) e(`deadline link ${x.t}`); if (x.id && !ids.has(x.id)) e(`deadline links unknown id ${x.id}`); }
  for (const b of D.bucket) if (b.id && !b.id.startsWith('#') && !ids.has(b.id)) e(`bucket item links unknown id ${b.id}`);
  for (const h of D.hours) { if (h.id && !ids.has(h.id)) e(`hours links unknown id ${h.id}`); if (!h.always && !(h.rules || []).length && !h.note) e(`hours ${h.t}: needs rules, always, or a note saying hours aren't published`); for (const r of h.rules || []) if (!/^\d{2}:\d{2}$/.test(r.open) || !/^\d{2}:\d{2}$/.test(r.close)) e(`hours ${h.t}: bad time`); }
  for (const a of D.activities) if (!ids.has(a.id)) e(`activity unknown id ${a.id}`);
  for (const i of D.interests) for (const id of i.ids) if (!ids.has(id)) e(`interest ${i.k} unknown id ${id}`);
  for (const h of D.help) for (const id of h.ids) if (!ids.has(id)) e(`help ${h.id} unknown id ${id}`);
  for (const b of D.buy || []) { if (!b.k || !b.kw?.length) e(`buy entry missing name or keywords`); for (const id of b.ids) if (!ids.has(id)) e(`buy ${b.k}: unknown id ${id}`); }
  for (const l of D.lost || []) { if (l.steps.length !== 3) e(`lost ${l.id}: needs exactly 3 steps`); for (const id of [...l.opps, ...l.support]) if (!ids.has(id)) e(`lost ${l.id}: unknown id ${id}`); for (const s of l.steps) if (s.to && !/^(#|tel:|https:)/.test(s.to) && !ids.has(s.to)) e(`lost ${l.id}: unknown step link ${s.to}`); }
  for (const w of D.weekly || []) { if (!w.t || !w.u || !w.start) e(`weekly entry needs t, u, start`); if (isNaN(Date.parse(w.start)) || (w.end && isNaN(Date.parse(w.end)))) e(`weekly ${w.t}: bad date`); }
  for (const w of D.wish || []) if (w.to && !/^(#|tel:|https:)/.test(w.to) && !ids.has(w.to)) e(`wish: unknown link ${w.to}`);
  for (const g of D.late || []) for (const s of g.steps) { if (!['all', 'early', 'late'].includes(s.yrs)) e(`late ${g.id}: bad yrs`); if (s.to && !/^(#|tel:|https:)/.test(s.to) && !ids.has(s.to)) e(`late ${g.id}: unknown link ${s.to}`); }
  const pids = new Set();
  for (const p of D.perks || []) {
    if (pids.has(p.id)) e(`duplicate perk ${p.id}`); pids.add(p.id);
    for (const k of ['id', 'name', 'cat', 'what', 'student', 'type', 'verify', 'elig', 'url', 'checked']) if (!p[k]) e(`perk ${p.id}: missing ${k}`);
    if (!['fees', 'free', 'trial', 'discount'].includes(p.type)) e(`perk ${p.id}: bad type ${p.type}`);
    if (!Array.isArray(p.steps) || !p.steps.length) e(`perk ${p.id}: needs activation steps`);
    if (!/^https:\/\//.test(p.url)) e(`perk ${p.id}: link must be https`);
    if (!['verified', 'partial'].includes(p.conf)) e(`perk ${p.id}: conf must be verified or partial`);
  }
  for (const f of D.funding || []) { if (!f.name || !/^https:\/\//.test(f.url || '') || !f.needs?.length || !f.kind) e(`funding ${f.id}: needs name, https url, needs and kind`); }
  for (const c of D.contacts || []) if (!c.id || !c.name || !c.url) e(`contact ${c.id}: needs id, name, url`);
  for (const p of D.policies || []) if (!p.rule || !/^https:\/\//.test(p.src || '')) e(`policy ${p.id}: needs rule and an https source`);
  const cids = new Set((D.contacts || []).map(c => c.id));
  for (const [id, pb] of Object.entries(D.planb || {})) { if (!ids.has(id)) e(`planb for unknown resource ${id}`); if (pb.c && !cids.has(pb.c)) e(`planb ${id}: unknown contact ${pb.c}`); for (const a of pb.alt || []) if (!ids.has(a)) e(`planb ${id}: unknown alternative ${a}`); }
  const codes = new Set();
  for (const c of D.courses || []) { if (!/^[A-Z]{2,5} \d{1,3}[A-Z]{0,2}$/.test(c.code)) e(`course code format: ${c.code}`); if (codes.has(c.code)) e(`duplicate course ${c.code}`); codes.add(c.code); if (!c.title || !/^https:\/\//.test(c.url || '')) e(`course ${c.code}: needs title and https url`); }
  const KINDS = ['discord', 'groupme', 'whatsapp', 'study', 'canvas', 'other'];
  for (const l of D.classLinks || []) {
    if (!l.course || !l.term || !KINDS.includes(l.kind) || typeof l.official !== 'boolean' || !/^https:\/\//.test(l.url || '')) e(`classLink ${l.course}: needs course, term, kind, official (true/false) and an https url`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(l.approved || '') || !/^\d{4}-\d{2}-\d{2}$/.test(l.ends || '')) e(`classLink ${l.course}: needs approved and ends dates (YYYY-MM-DD)`);
  }
  for (const a of D.classAdvice || []) if (!a.course || !a.t) e('classAdvice entry needs course and t');
  for (const it of D.into || []) { if (!it.id || !it.name || !it.start?.length || !it.plan?.length) e(`into ${it.id}: needs id, name, start and plan`); for (const c of it.courses || []) if (!/^https:\/\//.test(c.url || '')) e(`into ${it.id}: course ${c.code} needs an https url`); for (const i of it.res || []) if (!ids.has(i)) e(`into ${it.id}: unknown resource ${i}`); }
  for (const t of D.templates || []) if (!t.id || !t.t || !t.when || !t.body) e(`template ${t.id}: needs id, t, when, body`);
  const okLink = to => !to || /^(#|tel:|https:|forward$)/.test(to) || ids.has(to) || (to.startsWith('p:') && pids.has(to.slice(2)));
  for (const r of D.rules || []) if (!okLink(r.to)) e(`rule: unknown link ${r.to}`);
  for (const g of D.grad || []) if (!okLink(g.to)) e(`grad: unknown link ${g.to}`);
  for (const c of D.collections || []) if (Array.isArray(c.ids)) for (const id of c.ids) if (!okLink(id) || id.startsWith('#')) e(`collection ${c.id}: unknown id ${id}`);
  for (const s of D.stories || []) if (s.consent !== true) e(`story "${s.title}": needs consent: true before publishing`);
  for (const x of D.advice || []) if (!x.t) e('advice entry needs text');
  const clubNames = new Set(); for (const c of D.clubs) { if (clubNames.has(c.n)) e(`duplicate club ${c.n}`); clubNames.add(c.n); if (c.i && /[^\w.]/.test(c.i)) e(`club ${c.n}: odd Instagram handle`); }
  return errs;
}
export function staleItems(D, days = 180, now = Date.now()) {
  return [...(D.perks || []), ...(D.funding || []), ...(D.survival || []).map(s => ({ ...s, name: s.t, url: (s.sources || [])[0] }))].filter(x => !x.checked || (now - Date.parse(x.checked)) / 864e5 > days).map(x => `- ${x.name} (${x.checked || 'never'}): ${x.src || x.url}`);
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const D = loadData(); const errs = validate(D);
  if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
  const t0 = new Date().toISOString().slice(0, 10); const ended = (D.classLinks || []).filter(l => l.ends < t0);
  if (ended.length) console.warn(`${ended.length} class listings have ended (the app hides them). Delete them:\n` + ended.map(l => `- ${l.course} ${l.term}: ${l.name || l.kind}`).join('\n'));
  const lastQ = D.quarters[D.quarters.length - 1]; const daysLeft = (Date.parse(lastQ.start) - Date.now()) / 864e5;
  if (daysLeft < 120) console.warn(`Academic calendar runs out soon: last quarter in data.js is ${lastQ.n}. Add next year's quarters and deadlines.`);
  const expired = (D.perks || []).filter(p => p.expires && p.expires < t0); if (expired.length) console.warn(`${expired.length} time-limited perks have expired (hidden automatically). Delete them:\n` + expired.map(p => '- ' + p.name).join('\n'));
  const stale = staleItems(D, +(process.env.STALE_DAYS || 180));
  if (stale.length) console.warn(`${stale.length} perks/funding entries not checked in ${process.env.STALE_DAYS || 180}+ days:\n` + stale.join('\n'));
  { const w = { SS: D }; for (const f of ['opps.js', 'kit.js']) new Function('window', readFileSync(new URL('../' + f, import.meta.url), 'utf8'))(w); // which opportunities need a fresh look at their page
    const day = 864e5, now = Date.now(), due = Object.entries(w.SS_O.W).map(([id, x]) => { const end = x.due || x.until, age = (now - Date.parse(x.ck)) / day, s = w.SS_O.status(id, t0).s;
      return end && end < t0 ? `${id}: ended ${end}. Look for the next round, and only add dates the page states` : x.exp && x.exp < t0 ? `${id}: should have opened around ${x.exp}. Confirm it` : x.mixed ? `${id}: official pages disagree` : w.SS_O.LIVE.includes(s) && age > 45 ? `${id}: labelled open, page not checked in ${Math.round(age)} days` : ''; }).filter(Boolean);
    if (due.length) console.warn(`${due.length} opportunities not checked recently or have ended (students already see the safe label):\n` + due.map(x => '- ' + x).join('\n')); }
  console.log('data.js looks good');
}
