// Official TAPS parking lots: the public ArcGIS layer behind https://transportation.ucsc.edu/parking/campus-parking-map/
// plus TAPS' published "Mobile Pay Zones" sheet and the text of the pages that hold the after-hours and holiday rules.
import { createHash } from 'node:crypto';
import { get } from './common.mjs';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
const LAYER = 'https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Join_Features_to_Parking_Lots_2_view/FeatureServer/0';
const SHEET = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTDFzLgTRbUO_rKtb1zt9HNlrUbDVO8qvbcfxZ98AcVkOCuYJAaUtCAHC2ojmA1ZJtbHVXGBLTjrnGf/pub?output=csv';
export const RULE_PAGES = ['https://transportation.ucsc.edu/parking/parking-permits/', 'https://transportation.ucsc.edu/parking-enforcement/parking-regulations/', 'https://transportation.ucsc.edu/parking/disabled-and-medical-parking/', 'https://transportation.ucsc.edu/parking/parking-permits/visitor-guest-parking/'];
const DIR = new URL('../../data/geo/', import.meta.url);
const read = f => { try { return JSON.parse(readFileSync(new URL(f, DIR), 'utf8')); } catch { return null; } };
const text = h => h.replace(/<(script|style|nav|header|footer)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&#8217;|&rsquo;/g, '’').replace(/&#8211;|&ndash;/g, '–').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
export async function run() {
  mkdirSync(DIR, { recursive: true });
  const geo = await (await get(`${LAYER}/query?where=1%3D1&outFields=*&outSR=4326&geometryPrecision=6&f=geojson`)).json();
  if (!geo.features || geo.features.length < 20) throw new Error(`only ${geo.features?.length || 0} parking features`);
  const zones = await get(SHEET).then(r => r.text()).catch(e => (console.warn('zones sheet', e.message), null));
  const pages = {};
  for (const u of RULE_PAGES) { const t = text(await (await get(u)).text()); const i = t.search(/Parking Permits|Parking Regulations|Disabled|Visitor/); pages[u] = t.slice(Math.max(0, i)); }
  const hash = s => createHash('sha256').update(s).digest('hex').slice(0, 16);
  const feats = geo.features.map(f => ({ type: 'Feature', properties: f.properties, geometry: f.geometry })).sort((a, b) => (a.properties.ObjectId || 0) - (b.properties.ObjectId || 0));
  const out = { fetched: new Date().toISOString(), source: 'https://transportation.ucsc.edu/parking/campus-parking-map/', layer: LAYER, lotsHash: hash(JSON.stringify(feats)), zonesHash: zones ? hash(zones) : null, zones, pageHashes: Object.fromEntries(Object.entries(pages).map(([u, t]) => [u, hash(t)])), type: 'FeatureCollection', features: feats };
  const old = read('parking-source.json');
  writeFileSync(new URL('parking-source.json', DIR), JSON.stringify(out));
  writeFileSync(new URL('parking-pages.json', DIR), JSON.stringify(pages, null, 1));
  console.log(`parking: ${feats.length} features, zones sheet ${zones ? zones.length + ' chars' : 'missing'}`, old && old.lotsHash !== out.lotsHash ? 'LOTS CHANGED' : '');
}
