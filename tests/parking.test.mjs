// The parking rules engine, checked against what TAPS publishes. If one of these fails after new data, stop and re-read the TAPS page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const P = createRequire(import.meta.url)('../parking.js');
const w = {}; new Function('window', readFileSync(new URL('../geo.js', import.meta.url), 'utf8'))(w); const G = w.SS_GEO;
const lot = id => G.lots.find(l => l.id === id), T = (date, h, m = 0) => ({ date, min: h * 60 + m });
const c = (id, a, b, o) => P.check(lot(id), a, b, o);
const WED = '2027-01-13', THU = '2027-01-14', FRI = '2027-01-15', SAT = '2027-01-16', SUN = '2027-01-17', MLK = '2027-01-18';
test('weekday daytime: no lot is ever green without a permit', () => { for (const l of G.lots) for (const h of [8, 9, 12, 15, 16.5]) assert.notEqual(P.at(l, WED, h * 60).s, 'free', `lot ${l.id} at ${h}`); });
test('lots at the base of campus and the remotes open up after 5pm', () => { for (const id of ['104', '127', '115', '116', '118', '151']) { assert.equal(P.at(lot(id), WED, 1019).s === 'free', false, id); assert.equal(P.at(lot(id), WED, 1020).s, 'free', id); } });
test('most other lots open up after 8:30pm, not before', () => { for (const id of ['112', '150A', '150B', '111A', '119', '161']) { assert.notEqual(P.at(lot(id), WED, 1229).s, 'free'); assert.equal(P.at(lot(id), WED, 1230).s, 'free'); } });
test('weekends: remotes are free, the lots TAPS names still need a permit', () => {
  for (const id of ['104', '127', '112', '150A']) assert.equal(c(id, T(SAT, 9), T(SUN, 20)).status, 'free', id);
  for (const id of ['126', '107', '108', '109', '110', '152', '153', '154', '155', '156', '164', '165', '166', '167', '103A', '143', '145', '147', '124', '125']) for (const d of [SAT, SUN]) assert.notEqual(P.at(lot(id), d, 720).s, 'free', `lot ${id}`);
});
test('24-hour lots are never free, at any hour, on any day', () => { for (const l of G.lots.filter(l => l.h24)) for (const d of [WED, SAT, '2026-12-25']) for (let m = 0; m < 1440; m += 30) assert.notEqual(P.at(l, d, m).s, 'free', `lot ${l.id} ${d} ${m}`); });
test('reserved, accessible or medical-only lots are never recommended', () => { for (const id of ['106', '113', '120B', '141', '142', '144', '117A', '103B', '202', '207', '137', '157', '147']) for (const d of [WED, SAT]) for (const m of [180, 720, 1300]) assert.notEqual(P.at(lot(id), d, m).s, 'free', id); });
test('lots under construction are unconfirmed', () => { for (const id of ['102', '302']) assert.equal(P.at(lot(id), SAT, 720).s, 'unk'); });
test('no overnight parking in lots signed “No parking 12am–6am”', () => { for (const id of ['203', '204', '206', '207']) { assert.equal(P.at(lot(id), SAT, 60).s, 'no'); assert.equal(c(id, T(SAT, 21), T(SUN, 8)).status, 'no'); } });
test('a stay that runs into enforcement fails, and says when', () => {
  const r = c('104', T(SUN, 18), T(MLK, 9)); assert.equal(r.status, 'free', 'MLK Day is a listed holiday');
  const q = c('104', T(WED, 18), T(THU, 9)); assert.equal(q.status, 'paid'); assert.equal(q.paidFrom.from, 1440 + 420);
  const n = c('127', T(WED, 18), T(THU, 9)); assert.equal(n.status, 'no'); assert.deepEqual(P.dateOf(WED, n.problem.from), T(THU, 7));
});
test('holidays: weekday lots relax, every-day lots are unconfirmed, 24-hour lots don’t change, other campuses don’t change', () => {
  assert.equal(P.at(lot('112'), MLK, 720).code, 'holiday'); assert.equal(P.at(lot('126'), MLK, 720).s, 'unk'); assert.equal(P.at(lot('140'), MLK, 720).s, 'permit'); assert.notEqual(P.at(lot('205'), MLK, 720).s, 'free');
  assert.equal(P.holiday('2032-01-19'), null, 'holiday rules are not guessed for unchecked years');
});
test('mobile pay: prices, limits and flat rate', () => {
  assert.deepEqual(c('111A', T(WED, 9), T(WED, 11), { who: 'ucsc' }).pay, { cost: 5.75, over: false }); assert.equal(c('111A', T(WED, 8), T(WED, 17), { who: 'visitor' }).pay.cost, 22.25, 'daily cap');
  assert.equal(c('125', T(WED, 9), T(WED, 12)).status, 'no', 'over the 2-hour limit'); assert.equal(c('107', T(SAT, 10), T(SAT, 20), { who: 'visitor' }).pay.cost, 11.25, 'weekend flat rate');
  assert.equal(P.at(lot('107'), WED, 980).s, 'permit'); assert.equal(P.at(lot('107'), WED, 990).s, 'paid');
});
test('permits only count where and when they are valid', () => {
  const at = (id, m, permit, d = WED) => P.at(lot(id), d, m, { permit }).s;
  assert.equal(at('112', 600, 'A'), 'mine'); assert.equal(at('112', 929, 'N'), 'permit'); assert.equal(at('112', 930, 'N'), 'mine'); assert.equal(at('112', 960, 'NC'), 'permit'); assert.equal(at('112', 990, 'NC'), 'mine');
  assert.equal(at('104', 600, 'R'), 'mine'); assert.equal(at('112', 600, 'R'), 'permit'); assert.equal(at('101', 1020, 'R'), 'mine'); assert.equal(at('150B', 600, 'C'), 'mine'); assert.equal(at('166', 600, 'R'), 'permit');
});
test('next restriction is found', () => { const n = P.nextChange(lot('112'), T(SAT, 12)); assert.deepEqual(n.at, T('2027-01-19', 7), 'after the MLK holiday'); assert.equal(n.good, false); });
test('changed or old data stops recommendations', () => {
  const ok = { updated: '2026-12-28T00:00:00Z', lots: G.reviewed.lots, rules: G.reviewed.rules, zonesHash: G.reviewed.zones };
  assert.equal(P.health(G.reviewed, ok, '2026-12-28').level, 'ok');
  const h = P.health(G.reviewed, { ...ok, lots: { ...ok.lots, 104: 'x' } }, '2026-12-28'); assert.equal(h.level, 'changed'); assert.equal(P.at(P.applyHealth([lot('104')], h)[0], SAT, 720).s, 'unk');
  const r = P.health(G.reviewed, { ...ok, rules: { ...ok.rules, free: 'x' } }, '2026-12-28'); assert.ok(P.applyHealth(G.lots, r).every(l => P.at(l, SAT, 720).s !== 'free'));
  assert.ok(P.applyHealth(G.lots, P.health(G.reviewed, ok, '2027-03-01')).every(l => P.at(l, SAT, 720).s === 'unk')); assert.equal(P.health(G.reviewed, null, '2027-03-01').level, 'off');
});
test('map data: every pin is on UCSC land, sourced, and nothing has a made-up point', () => {
  for (const p of G.places) { assert.ok(G.src[p.s], p.n + ' has a source'); if (p.y) assert.ok(p.y > 36.94 && p.y < 37.02 && p.x > -122.08 && p.x < -122.04, p.n); else assert.ok(p.q, p.n + ' has no pin, so it needs a search phrase'); }
  assert.equal(G.places.filter(p => p.c === 'college').length, 10); assert.equal(G.lots.length, 86);
});
