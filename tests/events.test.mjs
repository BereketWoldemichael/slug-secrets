import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toEvents } from '../scripts/fetch-events.mjs';
const ics = s => ['BEGIN:VCALENDAR', ...s.flatMap(([a, b, t]) => ['BEGIN:VEVENT', `DTSTART:${a}`, `DTEND:${b}`, `SUMMARY:${t}`, 'END:VEVENT']), 'END:VCALENDAR'].join('\n');
test('drops ended and far-future events, flags food', () => {
  const now = Date.parse('2027-01-10T12:00:00Z');
  const out = toEvents(ics([['20270110T100000Z', '20270110T110000Z', 'Ended'], ['20270110T113000Z', '20270110T140000Z', 'Free pizza night'], ['20270301T100000Z', '20270301T110000Z', 'Too far']]), now);
  assert.deepEqual(out.map(e => e.title), ['Free pizza night']);
  assert.equal(out[0].food, true);
});
