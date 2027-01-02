// Smoke test of the real page in a simulated browser. Skips if jsdom isn't installed.
import { settle } from './settle.mjs'; import { mean } from './mean.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
let JSDOM; try { ({ JSDOM } = await import('jsdom')); } catch { }
test('page boots and the five sections render', { skip: !JSDOM && 'jsdom not installed' }, async () => {
  const errors = [];
  const { VirtualConsole, ResourceLoader } = await import('jsdom');
  class Local extends ResourceLoader { fetch(url, o) { return url.startsWith('file:') ? super.fetch(url, o) : Promise.resolve(Buffer.from('')); } }
  const vc = new VirtualConsole(); vc.on('jsdomError', e => { if (!/scrollTo|replaceState|Not implemented/.test(e.message)) errors.push(e.message); });
  const dom = await JSDOM.fromFile(fileURLToPath(new URL('../index.html', import.meta.url)), { runScripts: 'dangerously', resources: new Local(), virtualConsole: vc, pretendToBeVisual: true, beforeParse(w) { w.matchMedia = () => ({ matches: false }); } });
  await new Promise(r => dom.window.addEventListener('load', r));
  await new Promise(r => setTimeout(r, 100));
  const w = dom.window, $ = s => w.document.querySelector(s), $$ = s => w.document.querySelectorAll(s);
  try {
  const go = h => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
  assert.ok($$('.sc6').length === 8 && $$('.pmo li').length === 3 && $$('.lgrid .lb').length === 4 && $('#liveBox') && $('.allbtn[href="#all"]'), 'Home: one search, eight shortcuts, Live at UCSC, three things to discover, See everything');
  // since V36 Home is photo-led: each section does one job, and there's a ceiling so it can't grow back into a directory
  assert.ok($$('#v-home section').length <= 10 && [...$$('#v-home a, #v-home button')].filter(x => !x.closest('details') && x.tabIndex >= 0).length <= 58, 'Home stays simple') /* v37 added three photo sections on purpose: what you already have, one place to stand, one idea for you. Photos that repeat a link aren't counted */;
  assert.equal($('.hero3 .h3-sub').textContent, 'You shouldn’t have to know the right people to make your dreams a reality.'); assert.equal($('.h3-hint'), null, 'one line under the title, not two');
  assert.deepEqual([...$$('#bottomnav a')].map(a => a.textContent.trim()), ['Home', 'Explore', 'Money', 'My UCSC', 'Help']);
  // Explore is where the v37 pages live, in six small groups, so Home didn't need ten new buttons
  for (const h of ['#explore', '#money']) { go(h); const v = $('.view:not([hidden])'); assert.ok(v.querySelectorAll('.irow,.tile,.ps,.ps-l li').length >= 7 && [...v.querySelectorAll('a,button')].filter(x => x.tabIndex >= 0).length <= (h === '#explore' ? 38 : 26), h + ' is a short hub ' + v.querySelectorAll('a,button').length); }
  await mean(w); go('#search/i%20have%20%2410%20until%20friday'); assert.match($('.best h2').textContent, /money last/i); assert.equal($$('.best .btn.gold').length, 1, 'one main next step'); assert.ok(!$('.fold.more')?.open, 'extra results stay folded');
  go('#search/food'); assert.match($('.best h2').textContent, /What kind of food/); go('#home');
  assert.match($('.hero3 h1').textContent, /^Become whoever you want to be/); go('#search/burger'); assert.ok(/eat|dining|menu/i.test($('.best h2').textContent), 'burger finds food, not courses'); go('#home');
  assert.deepEqual([...$$('.sc6')].map(b => b.getAttribute('href')), ['#money/jobs', '#food', '#map', '#c/free', '#explore/classes', '#parking', '#housing', '#help'], 'the eight essential shortcuts');
  go('#buy'); $('#buyq').value = 'camra'; $('#buyForm').dispatchEvent(new w.Event('submit', { cancelable: true }));
  assert.ok($$('#buyOut .card').length > 0, 'Before You Buy finds a camera from a typo');
  go('#me'); assert.ok([5, 6].includes($$('.pmo2 .wrow').length), 'Weekly Put Me On has six picks, or five when nothing is due');
  go('#wish'); assert.ok($$('.rule.advice').length >= 20 && $$('.rule.official').length > 0, 'Unwritten rules show official policy and advice');
  go('#money/perks'); assert.ok($$('.pcard').length >= 50, 'perks render'); $('.pcard [data-pact=claim]').click(); assert.match($('.wallet').textContent, /1\s*claimed/, 'claiming updates the wallet');
  go('#money/pay'); w.document.querySelector('[data-need=laptop]').click(); assert.ok($$('#payOut .pcard, #payOut .card').length > 0, 'Can UCSC pay for this? finds laptop help'); assert.ok($('#payOut .planb'), 'pay results end with who to ask');
  go('#say/rec'); assert.ok($('#tplBody') && /recommendation/i.test($('.tpl h3').textContent), 'message template opens');
  go('#explore/secrets'); const c = $('#feed .card'); c.querySelector('[data-act=planb]').click(); assert.ok(c.querySelector('.planb'), 'every resource has a Plan B');
  go('#plan/grad'); assert.ok($$('[data-g]').length >= 5, 'Before you graduate checklist');
  go('#class/CSE-20'); assert.match($('.classhead').textContent, /CSE 20/, 'class pages open for any course code'); $('#ccSave').click();
  assert.ok(/No approved group/.test($('#exBody').textContent) || $$('.clink').length > 0, 'no invented communities');
  go('#into/music'); assert.ok($$('.pweek').length === 4, 'Get Into roadmap with a 30-day plan'); $('#inGoal').click();
  go('#money/jobs'); assert.match($('#mBody').textContent, /Handshake/, 'Find a job hub');
  go('#help'); assert.ok($('a[href="tel:911"]') && $('a[href="tel:+18314592628"]'), 'crisis lines are one tap away');
  if (w.SS.survival.length) { assert.ok($$('#survOut [data-surv]').length >= 50, 'Survival Center lists 50+ situations'); $('#survOut [data-surv]').click(); await settle(w, 60); /* guides open through the address bar */ assert.ok($('.survdetail h3'), 'a situation opens with steps'); }
  go('#me'); assert.match($('#v-me').textContent, /CSE 20/, 'My UCSC shows saved classes'); assert.match($('#v-me').textContent, /music/i, 'My UCSC shows goals');
  go('#c/broke'); assert.ok($$('.colllist li').length > 5, 'collection deep link');
  go('#ifi'); await settle(w, 900); assert.equal(w.location.hash, '#ifme', 'old link still works'); const say = t => { $('#ifT').value = t; $('#ifF').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); }; say('junior, money is tight and I have no internship');
  assert.match($('#ifO').textContent, /Cover this month[\s\S]*internship|first real experience/i, 'If you were me builds a plan');
  say('i want to die');
  assert.match($('#ifO').textContent, /CAPS 24\/7/, 'crisis words surface crisis lines');
  go('#stories'); assert.ok($('#advBody .empty2') && $('#advBody .impact'), 'no fake stories or community numbers');
  go('#lost/money'); assert.ok($('#lostDetail') && $$('#lostDetail .steps li').length === 3, 'I Feel Lost shows three steps');
  for (const [h, sel] of [['#explore/secrets', '#feed .card'], ['#explore/clubs', '#clubGrid .card'], ['#money/pay', '#mgrid .card'], ['#plan/bucket', '.bi'], ['#plan/tools', '#gpaOut'], ['#help', '.sit']]) { go(h); assert.ok($$(sel).length > 0, h); }
  go('#r/econlab'); assert.equal($('#shBody .card')?.dataset.id, 'econlab', 'share link opens the secret');
  const wait = async (f, n = 60) => { while (!f() && n--) await new Promise(r => setTimeout(r, 25)); return f(); };
  go('#map/water'); assert.ok(await wait(() => $$('#mpList .wrow').length > 20), 'map lists water stations even without the interactive map'); assert.ok($$('.mapchips .chip').length >= 15, 'map categories');
  go('#map/at/classroom-unit-2'); assert.ok(await wait(() => /Classroom Unit 2/.test($('#mpList')?.textContent || '')), 'a room opens on the map');
  $('[data-pl=f]').click(); assert.match($('#shBody').innerHTML, /google\.com\/maps\/dir[^"]*travelmode=walking/, 'walking directions'); assert.match($('#shBody').innerHTML, /maps\.apple\.com/); $('#shClose').click();
  go('#parking/sat'); assert.ok(await wait(() => $$('#pkList [data-lot]').length > 80), 'every lot is listed'); assert.match($('#v-parking').textContent, /sign at the lot always wins/i);
  go('#parking/move/127'); assert.ok(await wait(() => $('#mvLot'))); $('#mvPermit').value = ''; $('#mvA').value = '2027-01-13T18:00'; $('#mvZ').value = '2027-01-14T09:00'; $('#mvZ').onchange();
  // Once our reviewed TAPS rules age out, the app must say it can't confirm instead of giving a time. The exact math is covered with fixed dates in parking.test.mjs.
  if (/can’t confirm/.test($('#mvOut').textContent)) assert.match($('#mvOut').textContent, /too old to trust|official/i); else { assert.match($('#mvOut').textContent, /Move your car by Thu, Jan 14 at 7am/); assert.match($('#mvOut').innerHTML, /calendar\.google\.com[^"]*20270114T063000/, 'reminder 30 minutes before'); assert.match($('#mvOut').innerHTML, /text\/calendar/); }
  assert.deepEqual(errors, []);
  } finally { w.close(); }
});
