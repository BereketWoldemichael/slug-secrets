// Pulls upcoming events from the official UCSC events calendar feed (iCalendar) and writes data/events.json.
// The site shows these only while the file is fresh (under 3 days old) and hides each event once it ends.
// Before turning this on, read docs/MAINTENANCE.md ("Events feed").
import { writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { parseICS, isFreeFood } = require('../lib.js');
const SOURCE = process.env.EVENTS_ICS_URL || 'https://events.ucsc.edu/events/list/?ical=1';
export function toEvents(ics, now = Date.now(), days = 14) {
  return parseICS(ics).map(e => ({
    uid: e.uid || null, title: e.title, start: e.start.date, end: e.end ? e.end.date : null,
    allDay: !!e.start.allDay, location: e.location || null, url: e.url || null,
    categories: e.categories || [], food: isFreeFood(e)
  })).filter(e => { const s = Date.parse(e.start), en = e.end ? Date.parse(e.end) : s + 2 * 36e5; return en > now && s < now + days * 864e5; })
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const res = await fetch(SOURCE, { headers: { 'user-agent': 'SlugSecretsEvents/1.0 (student-made; reads the public calendar feed a few times a day)' } });
  if (!res.ok) { console.error(`Feed returned ${res.status}; keeping the old file.`); process.exit(1); }
  const events = toEvents(await res.text());
  mkdirSync(new URL('../data/', import.meta.url), { recursive: true });
  writeFileSync(new URL('../data/events.json', import.meta.url), JSON.stringify({ fetchedAt: new Date().toISOString(), source: SOURCE, events }, null, 1));
  console.log(`Saved ${events.length} upcoming events (${events.filter(e => e.food).length} with free food).`);
}
