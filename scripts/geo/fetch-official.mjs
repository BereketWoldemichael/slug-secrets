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
      const lm = await (await get(`${base}/${l.id}?f=json`)).json().catch(() => ({})); const edited = lm.editingInfo?.dataLastEditDate || lm.editingInfo?.lastEditDate || null;
      const file = `${name}_${l.id}.json`.replace(/[^\w.-]/g, '_');
      const n = (gj.features || []).length; if (n && JSON.stringify(gj).length < 4e6) writeFileSync(new URL(file, DIR), JSON.stringify(gj));
      index.push({ name, layer: l.id, title: l.name, n, edited: edited ? new Date(edited).toISOString().slice(0, 10) : null, desc: String(lm.description || '').replace(/<[^>]+>/g, ' ').slice(0, 200), file, url: `${base}/${l.id}`, fields: Object.keys(gj.features?.[0]?.properties || {}) }); await sleep(500);
    }
  } catch (e) { index.push({ name, url: base, error: e.message }); }
}
try { // UCSC's own "water bottle fill stations" map (Healthy Beverage Initiative)
  const kml = await (await get('https://www.google.com/maps/d/kml?mid=1Xj_84B_hyo4GKS-BHx3yivlZM9U_ToI&forcekml=1')).text();
  const un = t => (t || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const pts = [...kml.matchAll(/<Placemark>([\s\S]*?)<\/Placemark>/g)].map(m => { const c = (m[1].match(/<coordinates>\s*([-\d.]+),([-\d.]+)/) || []); return { name: un((m[1].match(/<name>([\s\S]*?)<\/name>/) || [])[1]), desc: un((m[1].match(/<description>([\s\S]*?)<\/description>/) || [])[1]).slice(0, 300), lat: +c[2], lon: +c[1] }; }).filter(p => p.lat);
  if (pts.length) writeFileSync(new URL('water-stations.json', DIR), JSON.stringify(pts, null, 1)); index.push({ name: 'water-stations', n: pts.length });
} catch (e) { index.push({ name: 'water-stations', error: e.message }); }
// Pages that list places in words (reviewed by hand before anything reaches the map)
const pages = {};
for (const u of ['https://studentsuccess.ucsc.edu/community/spaces/', 'https://its.ucsc.edu/services/printing/', 'https://its.ucsc.edu/computer-labs/printing/where-to-print.html', 'https://guides.library.ucsc.edu/printing-and-computing/printing', 'https://drc.ucsc.edu/', 'https://maps.ucsc.edu/']) {
  try { const h = await (await get(u)).text(); pages[u] = { links: [...h.matchAll(/<a[^>]+href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/g)].map(m => [m[2].replace(/<[^>]+>/g, '').trim().slice(0, 80), m[1]]).filter(x => /map|access|sheet|docs\.google|print|lab|space|lounge/i.test(x.join(' '))), text: h.replace(/<(script|style|nav|header|footer)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 9000) }; } catch (e) { pages[u] = { error: e.message }; }
  const sheet = (pages[u].links || []).map(x => x[1]).find(x => /docs\.google\.com\/spreadsheets\/d\/([\w-]+)/.test(x));
  if (sheet) try { pages[u].sheet = (await (await get(`https://docs.google.com/spreadsheets/d/${sheet.match(/\/d\/([\w-]+)/)[1]}/export?format=csv`)).text()).slice(0, 40000); pages[u].sheetUrl = sheet; } catch (e) { pages[u].sheetError = e.message; }
}
writeFileSync(new URL('pages.json', DIR), JSON.stringify(pages, null, 1));
writeFileSync(new URL('index.json', DIR), JSON.stringify({ fetched: new Date().toISOString(), found: [...found], log, index }, null, 1));
console.log(index.map(i => `${i.name}/${i.layer ?? ''} ${i.n ?? i.error}`).join('\n'));
