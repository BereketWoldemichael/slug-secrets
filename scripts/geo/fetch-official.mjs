// Pulls UCSC's own public map layers (the ArcGIS services behind maps.ucsc.edu) into data/geo/official/. Monthly, a few requests.
import { get, sleep } from '../live/common.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';
const ORG = 'https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services';
const NAMED = ['BusStops', 'Dining', 'colleges', 'recreation', 'facilities_public', 'EmergencyPhones', 'AEDs_read_only', 'GenderInclusiveRestrooms', 'BicycleParking', 'BicycleRepair', 'BCycle_locations', 'buildings_with_lactation_rooms', 'Medical_and_ADA_Spaces_for_Web_Map', 'ucsc_ADAparking', 'water', 'ucsc_evcharginsgtations'];
const DIR = new URL('../../data/geo/official/', import.meta.url); mkdirSync(DIR, { recursive: true });
const found = new Set(); const log = [];
try {
  for (const page of ['https://maps.ucsc.edu/']) {
    const html = await (await get(page)).text();
    const scripts = [...html.matchAll(/<script[^>]+src=["']([^"']+)["']/g)].map(m => new URL(m[1], page).href).filter(u => new URL(u).host === 'maps.ucsc.edu');
    for (const t of [html, ...await Promise.all(scripts.map(u => get(u).then(r => r.text()).catch(() => '')))]) {
      for (const m of t.matchAll(/https:\/\/services\d*\.arcgis\.com\/[^"'`\s)]+?\/(?:Feature|Map)Server(?:\/\d+)?/gi)) found.add(m[0]);
      for (const m of t.matchAll(/portalItem[\s\S]{0,60}?id:\s*["']([0-9a-f]{32})["']/gi)) found.add('item:' + m[1]);
    }
    log.push({ page, scripts });
  }
} catch (e) { log.push({ error: e.message }); }
const layers = new Map(NAMED.map(n => [n, `${ORG}/${n}/FeatureServer`])); for (const u of found) if (u.startsWith('http')) { const n = u.match(/services\/([^/]+)\/(?:Feature|Map)Server(?:\/(\d+))?/i); if (n) layers.set(n[1], u.replace(/\/\d+$/, '')); }
const index = [];
for (const [name, base] of layers) {
  try {
    const meta = await (await get(base + '?f=json')).json(); if (meta.error) throw new Error(meta.error.message);
    for (const l of (meta.layers || []).slice(0, 8)) {
      const gj = await (await get(`${base}/${l.id}/query?where=1%3D1&outFields=*&outSR=4326&geometryPrecision=6&resultRecordCount=2000&f=geojson`)).json();
      const file = `${name}_${l.id}.json`.replace(/[^\w.-]/g, '_');
      const n = (gj.features || []).length; if (n && JSON.stringify(gj).length < 4e6) writeFileSync(new URL(file, DIR), JSON.stringify(gj));
      index.push({ name, layer: l.id, title: l.name, n, file, url: `${base}/${l.id}`, fields: Object.keys(gj.features?.[0]?.properties || {}) }); await sleep(500);
    }
  } catch (e) { index.push({ name, url: base, error: e.message }); }
}
try { // UCSC's own "water bottle fill stations" map (Healthy Beverage Initiative)
  const kml = await (await get('https://www.google.com/maps/d/kml?mid=1Xj_84B_hyo4GKS-BHx3yivlZM9U_ToI&forcekml=1')).text();
  const un = t => (t || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const pts = [...kml.matchAll(/<Placemark>([\s\S]*?)<\/Placemark>/g)].map(m => { const c = (m[1].match(/<coordinates>\s*([-\d.]+),([-\d.]+)/) || []); return { name: un((m[1].match(/<name>([\s\S]*?)<\/name>/) || [])[1]), desc: un((m[1].match(/<description>([\s\S]*?)<\/description>/) || [])[1]).slice(0, 300), lat: +c[2], lon: +c[1] }; }).filter(p => p.lat);
  if (pts.length) writeFileSync(new URL('water-stations.json', DIR), JSON.stringify(pts, null, 1)); index.push({ name: 'water-stations', n: pts.length });
} catch (e) { index.push({ name: 'water-stations', error: e.message }); }
writeFileSync(new URL('index.json', DIR), JSON.stringify({ fetched: new Date().toISOString(), found: [...found], log, index }, null, 1));
console.log(index.map(i => `${i.name}/${i.layer ?? ''} ${i.n ?? i.error}`).join('\n'));
