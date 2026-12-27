// UCSC Library hours from its public LibCal hours API. McHenry (724) and the Science & Engineering service desk (26803).
import { get, save } from './common.mjs';
const WANT = { 724: 'McHenry Library', 26803: 'Science & Engineering Library' };
export function shape(json) {
  const locs = (json.locations || []).filter(l => WANT[l.lid]).map(l => {
    const t = l.times || {}; let today = l.rendered || null;
    if (!today) today = t.status === 'closed' ? 'Closed' : t.status === '24hours' ? 'Open 24 hours' : (t.hours || []).map(h => `${h.from}–${h.to}`).join(', ') || null;
    return { lid: l.lid, name: WANT[l.lid], today: today || 'Hours not posted', open: !!t.currently_open };
  });
  if (!locs.length) throw new Error('no library locations in response');
  return { source: 'https://library.ucsc.edu/hours', locations: locs };
}
export async function run() { save('library', shape(await (await get('https://calendar.library.ucsc.edu/api_hours_today.php?lid=0&format=json', { accept: 'application/json' })).json())); }
