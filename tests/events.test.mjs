import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toEvents } from '../scripts/live/events.mjs';
const ev = (id, s, e, title, desc = '') => ({ id, title, description: desc, utc_start_date: s, utc_end_date: e, url: 'https://events.ucsc.edu/x', venue: { venue: 'Quarry Plaza' } });
test('events: drops ended and far-future events, flags free food', () => {
  const now = Date.parse('2027-01-10T12:00:00Z');
  const out = toEvents({ events: [ev(1, '2027-01-10 10:00:00', '2027-01-10 11:00:00', 'Ended'), ev(2, '2027-01-10 11:30:00', '2027-01-10 14:00:00', 'Free pizza night'), ev(3, '2027-03-01 10:00:00', '2027-03-01 11:00:00', 'Too far')] }, now);
  assert.deepEqual(out.map(e => e.title), ['Free pizza night']);
  assert.equal(out[0].food, true); assert.equal(out[0].location, 'Quarry Plaza');
});
