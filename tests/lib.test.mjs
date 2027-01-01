import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const L = createRequire(import.meta.url)('../lib.js');

test('GPA uses UCSC grade points and skips bad rows', () => {
  assert.equal(L.gpa([{ credits: 5, grade: 'A' }, { credits: 5, grade: 'B' }, { credits: 5, grade: 'C+' }]).gpa, 3.1);
  assert.equal(L.gpa([{ credits: 5, grade: 'A-' }, { credits: 0, grade: 'F' }, { credits: 5, grade: 'P' }]).gpa, 3.7);
  assert.equal(L.gpa([]), null);
});
test('GPA can include a current GPA', () => {
  const r = L.gpa([{ credits: 5, grade: 'B' }], { gpa: 3.5, credits: 45 });
  assert.equal(r.credits, 50); assert.equal(r.gpa, 3.45);
});
test('final grade needed', () => {
  assert.equal(L.finalNeeded(88, 30, 90), 94.7);
  assert.ok(L.finalNeeded(60, 20, 90) > 100);
  assert.ok(L.finalNeeded(99, 10, 80) <= 0);
  assert.equal(L.finalNeeded(80, 0, 90), null);
});
test('rent split adds up to the cent', () => {
  const s = L.rentSplit(3200, 200, [{ name: 'A', weight: 1 }, { name: 'B', weight: 1 }, { name: 'C', weight: 1 }]);
  assert.equal(Math.round(s.reduce((a, x) => a + x.amount, 0) * 100), 340000);
  const w = L.rentSplit(1000, 0, [{ name: 'Big', weight: 2 }, { name: 'Small', weight: 1 }]);
  assert.ok(w[0].amount > w[1].amount);
});
test('budget', () => { assert.deepEqual(L.budget([{ amount: 800 }], [{ amount: 1100 }, { amount: '' }]), { income: 800, expenses: 1100, left: -300 }); });

test('hours: regular, overnight, closures, quarter-only', () => {
  const lounge = { rules: [{ days: [0, 1, 2, 3, 4, 5, 6], open: '08:00', close: '02:00' }] };
  assert.equal(L.hoursStatus(lounge, new Date(2027, 0, 5, 1, 30), {}).state, 'open');   // 1:30am, from previous day
  assert.equal(L.hoursStatus(lounge, new Date(2027, 0, 5, 4, 0), {}).state, 'closed');
  const desk = { rules: [{ days: [1, 2, 3, 4, 5], open: '11:00', close: '17:00' }], closed: [{ from: '2026-12-24', to: '2027-01-03', why: 'Winter break' }] };
  assert.equal(L.hoursStatus(desk, new Date(2026, 11, 28, 12, 0), {}).state, 'paused');
  assert.equal(L.hoursStatus(desk, new Date(2027, 0, 4, 12, 0), {}).state, 'open');
  assert.equal(L.hoursStatus(desk, new Date(2027, 0, 9, 12, 0), {}).state, 'closed'); // Saturday
  assert.equal(L.hoursStatus({ rules: desk.rules, inQuarterOnly: true }, new Date(2027, 0, 4, 12), { inQuarter: false }).state, 'paused');
  assert.equal(L.hoursStatus({ always: true }, new Date(), {}).state, 'open');
  const music = { rules: [{ days: [0, 1, 2, 3, 4, 5, 6], open: '07:00', close: '24:00' }] };
  assert.equal(L.hoursStatus(music, new Date(2027, 0, 5, 23, 30), {}).state, 'open');
});

const ICS = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT',
  'DTSTART;TZID=America/Los_Angeles:20270110T110000', 'DTEND;TZID=America/Los_Angeles:20270110T130000',
  'SUMMARY:Build-a-Buddy and pancake brunch', 'DESCRIPTION:Make a stuffed animal. Free food\\, all welcome.',
  'URL:https://events.ucsc.edu/event/example/', 'LOCATION:Quarry Plaza\\, Santa Cruz', 'UID:1@events.ucsc.edu', 'END:VEVENT',
  'BEGIN:VEVENT', 'DTSTART:20270112T200000Z', 'SUMMARY:Career workshop', 'DESCRIPTION:Bring a resume. Long line that is fol', ' ded onto the next.', 'END:VEVENT',
  'END:VCALENDAR'].join('\r\n');
test('parses the events feed format', () => {
  const ev = L.parseICS(ICS);
  assert.equal(ev.length, 2);
  assert.equal(ev[0].location, 'Quarry Plaza, Santa Cruz');
  assert.equal(ev[0].start.date, '2027-01-10T11:00:00');
  assert.equal(ev[1].start.date, '2027-01-12T20:00:00Z');
  assert.match(ev[1].description, /folded onto/);
  assert.ok(L.isFreeFood(ev[0])); assert.ok(!L.isFreeFood(ev[1]));
});
test('food words need context', () => {
  assert.ok(L.isFreeFood({ title: 'Study night', description: 'Pizza will be provided' }));
  assert.ok(!L.isFreeFood({ title: 'Food systems lecture', description: 'On farming policy' }));
});

test('Before You Buy matching handles typos, synonyms and abbreviations', async () => {
  const { loadData } = await import('../scripts/load-data.mjs'); const D = loadData();
  const top = q => L.rankBuy(q, D.buy)[0]?.e.k;
  assert.match(top('camra'), /Camera/); assert.match(top('photshop'), /Adobe/); assert.match(top('textbok'), /Textbook/);
  assert.match(top('ps5'), /Video games/); assert.match(top('i need a suit for an interview'), /Interview clothes/);
  assert.match(top('uber'), /Getting around/); assert.match(top('nyt'), /News/); assert.match(top('gym membreship'), /Gym/);
  assert.equal(top('headphones'), undefined, 'no verified option, so no made-up match');
});

test('v31: quiet ways of saying it still reach a crisis line, and ordinary complaints do not', () => {
  for (const q of ['i want to be dead', 'my dream is to not wake up', 'no one would miss me', 'tired of living', 'hate being alive', 'go to sleep and never wake up', 'i want to not exist', 'nobody would care if i was gone']) assert.ok(L.detectIntent(q).selfharm, q);
  for (const q of ['how do i not wake up late for class', 'tired of living in the dorms', 'dead week', 'im dead tired', 'i want to be nobody\'s roommate', 'done with life sci 20', 'my dad never wakes up before 9']) assert.ok(!L.detectIntent(q).selfharm, q);
});
