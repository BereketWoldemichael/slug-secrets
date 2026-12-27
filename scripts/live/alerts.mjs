// Campus status page (UCSC's WordPress REST) + Santa Cruz METRO service alerts (keyless GTFS-realtime).
// We never paraphrase emergency text: we show that the official page changed, with a link. Real emergencies go through CruzAlert.
import { get, save } from './common.mjs';
export async function campusStatus(now = Date.now()) {
  const pages = await (await get('https://www.ucsc.edu/wp-json/wp/v2/pages?slug=status&_fields=id,modified_gmt,link,title', { accept: 'application/json' })).json();
  const p = pages[0]; if (!p) return [];
  const mod = Date.parse(p.modified_gmt + 'Z');
  return now - mod < 7 * 864e5 ? [{ kind: 'campus', title: 'The official campus status page was updated', url: p.link, date: new Date(mod).toISOString() }] : [];
}
export async function metroAlerts() {
  let bindings; try { bindings = (await import('gtfs-realtime-bindings')).default; } catch { return []; }
  const buf = Buffer.from(await (await get('https://rt.scmetro.org/gtfsrt/alerts')).arrayBuffer());
  const feed = bindings.transit_realtime.FeedMessage.decode(buf);
  const UCSC = new Set(['10', '15', '16', '18', '19', '20', '20D', '22']);
  return feed.entity.filter(e => e.alert && (e.alert.informedEntity || []).some(ie => UCSC.has(String(ie.routeId)))).slice(0, 5).map(e => {
    const t = e.alert.headerText?.translation?.[0]?.text || 'METRO service alert';
    return { kind: 'metro', title: 'METRO: ' + t, url: 'https://www.scmetro.org/', date: new Date().toISOString() };
  });
}
export async function run() {
  const items = [...await campusStatus().catch(() => []), ...await metroAlerts().catch(() => [])];
  save('alerts', { source: 'https://www.ucsc.edu/status/', items });
}
