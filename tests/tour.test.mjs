// The guided tour: who gets asked, who doesn't, finding it by search, and never getting in the way of help.
import { settle } from './settle.mjs'; import test from 'node:test'; import assert from 'node:assert/strict'; import { fileURLToPath } from 'node:url';
import { JSDOM, VirtualConsole } from 'jsdom';
const file = fileURLToPath(new URL('../index.html', import.meta.url)), wait = ms => new Promise(r => setTimeout(r, ms));
const visit = async (kept, hash = '') => {
  const errs = [], vc = new VirtualConsole(); vc.on('jsdomError', e => { if (!/Not implemented|Could not load/.test(e.message)) errs.push(e.message); });
  const ls = { getItem: k => kept[k] ?? null, setItem: (k, v) => { kept[k] = String(v); }, removeItem: k => { delete kept[k]; } };
  const store = new Proxy(ls, { get: (t, k) => t[k] ?? kept[k], ownKeys: () => Object.keys(kept), getOwnPropertyDescriptor: (t, k) => k in kept ? { enumerable: true, configurable: true, value: kept[k] } : undefined });
  const dom = await JSDOM.fromFile(file, { url: 'file://' + file + hash, runScripts: 'dangerously', resources: 'usable', virtualConsole: vc, pretendToBeVisual: true, beforeParse(w) { w.matchMedia = () => ({ matches: false, addEventListener() {} }); w.scrollTo = () => {}; w.scrollBy = () => {}; Object.defineProperty(w, 'localStorage', { value: store }); } });
  const w = dom.window, d = w.document; await new Promise(r => d.readyState === 'complete' ? r() : w.addEventListener('load', r)); await settle(w, 1000);
  return { w, d, errs, $: s => d.querySelector(s), tap: s => { const e = d.querySelector(s); assert.ok(e, 'missing ' + s); e.click(); }, go: async h => { w.location.hash = h; await settle(w, 150); }, end() { assert.deepEqual(errs, []); w.close(); } };
};
const gone = async v => { for (let i = 0; i < 20 && (v.$('.tour') || v.$('.tr-chip')); i++) await wait(50); await wait(300); assert.ok(!v.$('.tour') && !v.$('.tr-chip'), 'and it stays gone'); }; // slow machines need a moment to let go
const run = (name, f) => test(name, { timeout: 60000 }, f), OLD = { ss_ob: '{"s":"done"}', ss_saved: '{"metro":1}', ss_favs: '["map","food"]', ss_profile: '{"year":"junior","goals":["job"],"flags":[]}' };

run('new visitor: offered once after the welcome, eight stops, then never again', async () => {
  const kept = {}, v = await visit(kept); assert.equal(v.$('#trCard'), null, 'no second invitation behind the welcome'); v.tap('#wlGo'); v.tap('#wlB'); v.tap('#wlS'); await wait(500);
  assert.match(v.$('#onboard').textContent, /Hey, welcome to Slug Secrets\. Think of me as that older Slug who wants to put you on/); assert.equal(v.$('#trGo').textContent, 'Show me around'); assert.equal(v.$('#trNo').textContent, 'I’ll explore myself'); v.tap('#trGo'); await wait(50);
  const seen = []; for (let i = 0; i < 8; i++) { seen.push(v.$('#trT').textContent); assert.ok(v.$('#trP').textContent.split(' ').length <= 18, 'short: ' + seen.at(-1)); assert.equal(v.$('#trB').hidden, i === 0); assert.equal(v.$('#trN').textContent, i === 7 ? 'Finish' : 'Next'); assert.equal(v.$('#trD').getAttribute('aria-label'), `Step ${i + 1} of 8`); v.tap('#trN'); }
  assert.deepEqual(seen, ['Ask Slug', 'This is Slug', 'Say the dream out loud', 'Your shortcuts', 'Let me put you on', 'My UCSC', 'Help', 'See everything']); assert.equal(v.$('.tour'), null); assert.equal(JSON.parse(kept.ss_tour).s, 'done'); v.end();
  const b = await visit(kept); await wait(500); assert.ok(!b.$('.tour') && !b.$('#trCard') && b.$('#onboard').hidden); assert.ok(b.$('#trLink'), 'still findable'); b.end();
});
run('someone already here gets one card, once, and keeps everything', async () => {
  const kept = { ...OLD }, v = await visit(kept); assert.ok(v.$('#onboard').hidden, 'no pop-up'); assert.ok(v.$('#trCard')); await v.go('#money'); await v.go('#home'); assert.ok(v.$('#trCard'), 'stays for this visit'); v.tap('#trHide'); assert.equal(v.$('#trCard'), null); v.end();
  const b = await visit(kept); assert.equal(b.$('#trCard'), null); for (const k in OLD) assert.deepEqual(JSON.parse(kept[k]), JSON.parse(OLD[k]), k); b.end();
});
run('help always wins: no offer on the way to help, and the tour lets go', async () => {
  const v = await visit({}); v.tap('#wlGo'); v.tap('#wlB'); v.tap('#wlH'); await wait(600); assert.ok(v.$('#onboard').hidden && !v.$('.tour')); v.end();
  const b = await visit({ ...OLD }, '#tour/quick'); assert.ok(b.$('.tour')); await b.go('#help'); await gone(b); assert.ok(!b.$('.tour') && !b.$('.tr-chip')); await b.go('#tour/quick'); await wait(100); await b.go('#search/my%20friend%20cant%20breathe'); assert.match(b.$('.best').textContent, /Call 911/); await gone(b); assert.ok(!b.$('.tour') && !b.$('.tr-chip'));
  for (const ms of [0, 60, 130, 190]) { b.w.location.hash = '#tour/quick'; await wait(ms); b.w.location.hash = '#help'; await wait(500); assert.ok(!b.$('.tour') && !b.$('.tr-chip') && !b.$('#trGo'), 'never lands on top of help, ' + ms); } b.end();
});
run('looking around mid-tour leaves a way back, and Escape always ends it', async () => {
  const v = await visit({ ...OLD }, '#tour/quick'); v.tap('#trN'); await v.go('#money'); assert.match(v.$('.tr-chip').textContent, /Back to the tour \(3 of 8\)/); v.tap('.tr-chip .btn'); await wait(250); assert.equal(v.$('#trT').textContent, 'Say the dream out loud');
  v.d.dispatchEvent(new v.w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); assert.equal(v.$('.tour'), null); v.end();
});
run('search finds it, typos too, and never by mistake', async () => {
  const v = await visit({ ...OLD }); const T = v.w.SSTour({ store: { get: () => null } });
  for (const q of ['onboarding', 'tutorial', 'how to use', 'show me around', 'getting started', 'onbording', 'tutoral', 'totorial', 'geting started', 'show me arond', 'walkthru', 'how do i use this app', 'Tutorial?']) assert.equal(T.asked(q), 'main', q);
  assert.equal(T.asked('how do i use the map'), 'map'); assert.equal(T.asked('how does the parking finder work'), 'parking');
  for (const q of ['tutoring', 'tutor', 'tutering', 'campus tour', 'how to die', 'how to sue', 'how to use narcan', 'show me how to use an epipen', 'how to use a condom', 'i want to die', 'getting started with research', 'help', 'four']) assert.equal(T.asked(q), null, q);
  await v.go('#search/tutoral'); assert.match(v.$('.best').textContent, /Let me show you around/); await v.go('#all'); assert.ok(v.$('#v-more a[href="#tour"]')); await v.go('#me'); assert.ok(v.$('#v-me a[href="#tour"]')); v.tap('#aboutBtn'); assert.ok(v.$('#onboard [data-tour]')); v.end();
});
run('pick a tour, leave it, pick it back up, and what’s new shows once', async () => {
  const kept = { ...OLD, ss_tour: '{"s":"skip"}' }, v = await visit(kept, '#tour'); assert.match(v.$('#onboard').textContent, /Where should I take you/); assert.equal(v.d.querySelectorAll('.trl [data-tr]').length, 9); for (const t of ['30-second', 'Show me everything', 'Get ahead', 'career', 'Save money', 'Explore', 'dreams', 'hard time']) assert.match(v.$('.trl').textContent, new RegExp(t));
  v.tap('#trH'); await wait(150); assert.equal(v.w.location.hash, '#help'); assert.ok(v.$('#onboard').hidden); await v.go('#tour'); await wait(200);
  v.tap('[data-tr=ahead]'); await wait(900); assert.equal(v.w.location.hash, '#getahead'); v.tap('#trN'); await wait(600); assert.equal(v.w.location.hash, '#getahead/plan'); v.tap('#trS'); assert.equal(v.$('.tour'), null); await v.go('#tour'); await wait(200); assert.match(v.$('#trR').textContent, /Get ahead in school, stop 2/); v.tap('#trR'); await wait(700); assert.equal(v.$('#trT').textContent, 'When could I graduate?'); v.end();
  const b = await visit({ ...OLD, ss_tour: '{"s":"done"}' }); assert.match(b.$('#trCard').textContent, /learned some new things/); b.end(); const c = await visit({ ...OLD, ss_tour: '{"s":"done"}', ss_news: '"35"' }); assert.equal(c.$('#trCard'), null); c.end();
});
run('every stop points at something real, and each how-to is offered once', async () => {
  const kept = { ...OLD, ss_tour: '{"s":"skip"}' }, v = await visit(kept), T = v.w.SSTour({ store: { get: () => null } }); for (const [s, t] of T.MAIN) assert.ok(v.$(s), t);
  for (const [k, m] of Object.entries(T.MINI)) { await v.go('#' + m[0]); if (k === 'map' || k === 'parking') continue; assert.ok(v.$('.tr-tipb'), k); for (const [s, t] of m[3]) assert.ok(v.$(s), k + ': ' + t); await v.go('#help'); await v.go('#' + m[0]); assert.ok(v.$('#hint1').hidden, k + ' asked twice'); }
  v.end();
});
