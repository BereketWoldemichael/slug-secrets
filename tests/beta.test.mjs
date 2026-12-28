import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
const rd = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), w = {}; for (const f of ['config.js', 'data.js', 'features.js', 'guides.js', 'care.js', 'beta.js']) new Function('window', rd(f))(w);
const B = w.SSBeta, res = Object.fromEntries(w.SS.resources.map(r => [r.id, r])); const store = (d = {}) => ({ get: (k, x) => k in d ? d[k] : x, set: (k, v) => { d[k] = v; } });
const mk = (cfg, nav = {}, s = store()) => { const sent = []; return { sent, t: B.make({ cfg, store: s, nav, features: w.SS_F.list, resources: res, send: n => sent.push(n) }) }; };
const LIVE = { provider: 'goatcounter', code: 'x', approved: true };
test('analytics ship turned off, and stay off until approved', () => { assert.equal(w.SS_CONFIG.analytics.approved, false); assert.equal(w.SS_CONFIG.analytics.provider, ''); for (const c of [w.SS_CONFIG.analytics, { provider: 'goatcounter', code: 'x' }, undefined]) { const { sent, t } = mk(c); t.page('#home'); t.page('#food'); t.out('gym'); t.shared(); t.searchMiss(); assert.deepEqual(sent, []); } });
test('counts respect opt-out, Do Not Track and Global Privacy Control', () => { for (const [nav, s] of [[{ doNotTrack: '1' }], [{ globalPrivacyControl: true }], [{}, store({ noana: 1 })]]) { const { sent, t } = mk(LIVE, nav, s); t.page('#home'); t.shared(); assert.deepEqual(sent, []); } });
test('nothing about searches, help, health, money trouble or personal pages is ever counted', () => {
  const { sent, t } = mk(LIVE); t.page('#home'); sent.length = 0;
  ['search/i%20am%20broke', 'help', 'sos', 'sos/burnout', 'friend/crisis', 'lost/alone', 'me', 'missing', 'day', 'say/extension', 'class/CSE-20', 'c/broke', 'first/therapy', 'plan/quarter', 'tool/gpa', 'ifi'].forEach(p => t.page('#' + p)); assert.deepEqual(sent, []);
  w.SS.resources.filter(r => r.c === 'Health' || r.$ === 'need').forEach(r => { t.page('#r/' + r.id); t.out(r.id); }); assert.deepEqual(sent, []);
  w.SS_F.list.filter(f => f.s || f.c.includes('sos') || f.c.includes('health')).forEach(f => t.page('#' + f.go)); assert.deepEqual(sent, []); });
test('it can answer the questions it is for', () => { const d = store(), a = mk(LIVE, {}, d); a.t.page('#home'); a.t.page('#food'); a.t.page('#r/dsc-cam'); a.t.out('dsc-cam'); a.t.shared(); a.t.searchMiss(); assert.deepEqual(a.sent, ['visit-new', 'page-home', 'feature-food', 'resource-dsc-cam', 'official-link-dsc-cam', 'shared', 'search-no-results']); const b = mk(LIVE, {}, d); b.t.page('#home'); assert.equal(b.sent[0], 'visit-returning'); });
test('the feedback button exists only when a real form is connected', () => {
  const good = { url: 'https://docs.google.com/forms/d/e/1FAIpQLSabcdefghijklmnopqrstuvwxyz/viewform', kindField: 'entry.1', pageField: 'entry.2' };
  for (const c of [undefined, {}, { url: 'x', kindField: 'entry.1' }, { ...good, kindField: '' }, { ...good, url: 'https://example.com/' }]) assert.equal(B.connected(c), false); assert.equal(B.connected(good), true);
  const c = w.SS_CONFIG.feedback; assert.ok(B.connected(c) || (!c.url && !c.kindField), 'half-connected feedback'); assert.match(rd('index.html'), /id="fbBtn" data-fb hidden/);
  assert.match(decodeURIComponent(B.link(good, 'Report a bug', '#food', '1')), /entry\.1=Report\+a\+bug&entry\.2=food/); for (const p of ['#sos/burnout', '#search/help', '#me']) assert.match(decodeURIComponent(B.link(good, 'x', p, '1')), /not\+included/); });
