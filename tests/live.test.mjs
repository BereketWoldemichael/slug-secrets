import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseMenu, isErrorPage, pageDate, parseNotice } from '../scripts/live/dining.mjs';
import { shape as weather } from '../scripts/live/weather.mjs';
import { shape as library } from '../scripts/live/library.mjs';
test('dining: parses meals, items and vegan tags from a real menu page', () => {
  const m = parseMenu(readFileSync(new URL('./fixtures/dining_sample.html', import.meta.url), 'utf8'));
  assert.deepEqual(m.map(x => [x.meal, x.items.length]), [['Breakfast', 11], ['Lunch', 24], ['Dinner', 19], ['Late Night', 17]]);
  assert.ok(Object.values(m[1].tags).some(t => t.includes('vegan')));
});
test('dining: a closed day (no meals) parses to nothing, never invented', () => assert.deepEqual(parseMenu('<html><div class="shortmenutitle">Menus for Monday</div></html>'), []));
test('weather: current conditions from NWS hourly', () => {
  const w = weather({ properties: { periods: [{ temperature: 54, temperatureUnit: 'F', shortForecast: 'Patchy Fog' }] } }, { properties: { periods: [{ name: 'Today', detailedForecast: 'Fog then sun.' }] } }, { features: [] });
  assert.equal(w.now.temp, 54); assert.equal(w.now.short, 'Patchy Fog'); assert.deepEqual(w.alerts, []);
});
test('library: today’s hours for McHenry and S&E only', () => {
  const l = library({ locations: [{ lid: 724, name: 'McHenry', rendered: '8am – 8pm', times: { currently_open: true } }, { lid: 26803, name: 'S&E Desk', times: { status: 'closed' } }, { lid: 1, name: 'Other' }] });
  assert.deepEqual(l.locations.map(x => [x.name, x.today]), [['McHenry Library', '8am – 8pm'], ['Science & Engineering Library', 'Closed']]);
});
test('library: an empty response fails loudly instead of showing nothing', () => assert.throws(() => library({ locations: [] })));

test('dining: error pages are failures, not "no menu", and the page date must match', () => {
  assert.ok(isErrorPage("<html><title>Runtime Error</title>Server Error in '/' Application.</html>"));
  const ok = readFileSync(new URL('./fixtures/dining_sample.html', import.meta.url), 'utf8');
  assert.ok(!isErrorPage(ok)); assert.equal(pageDate(ok), '2024-04-05');
});
test('dining: reads the official special-hours notice', () => assert.deepEqual(parseNotice('<p>Dining locations will operate special hours during Winter Break, December 11, 2026 – January 3, 2027.</p>'), { name: 'Winter Break', from: '2026-12-11', to: '2027-01-03' }));
test('no student-facing link uses a session-only menu page', () => {
  for (const f of ['app.js', 'data.js']) assert.doesNotMatch(readFileSync(new URL('../' + f, import.meta.url), 'utf8'), /shortmenu\.aspx|longmenu\.aspx/, f);
});
