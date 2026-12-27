// UCSC events from the calendar's public REST API (The Events Calendar). robots.txt disallows the iCal export, so we use this instead.
import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync } from 'node:fs';
import { get, laDate } from './common.mjs';
const { isFreeFood } = createRequire(import.meta.url)('../../lib.js');
const strip = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&#8217;|&rsquo;/g, '’').replace(/&amp;/g, '&').replace(/&#\d+;|&\w+;/g, ' ').replace(/\s+/g, ' ').trim();
export function toEvents(json, now = Date.now(), days = 14) {
  return (json.events || []).map(e => {
    const ev = { uid: String(e.id), title: strip(e.title), start: e.utc_start_date ? e.utc_start_date.replace(' ', 'T') + 'Z' : e.start_date, end: e.utc_end_date ? e.utc_end_date.replace(' ', 'T') + 'Z' : null,
      allDay: !!e.all_day, location: e.venue && e.venue.venue ? strip(e.venue.venue) : null, url: e.url || null, categories: (e.categories || []).map(c => c.name) };
    ev.food = isFreeFood({ title: ev.title, description: strip(e.description) }); return ev;
  }).filter(e => { const s = Date.parse(e.start), en = e.end ? Date.parse(e.end) : s + 2 * 36e5; return en > now && s < now + days * 864e5; }).sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
}
export async function run() {
  const url = `https://events.ucsc.edu/wp-json/tribe/events/v1/events?per_page=50&start_date=${laDate()}`;
  const events = toEvents(await (await get(url, { accept: 'application/json' })).json());
  mkdirSync(new URL('../../data/', import.meta.url), { recursive: true });
  writeFileSync(new URL('../../data/events.json', import.meta.url), JSON.stringify({ fetchedAt: new Date().toISOString(), source: 'https://events.ucsc.edu/', events }, null, 1));
}
