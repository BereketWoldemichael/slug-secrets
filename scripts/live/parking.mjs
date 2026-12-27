// Official TAPS parking lots: the public ArcGIS layer behind https://transportation.ucsc.edu/parking/campus-parking-map/
// plus TAPS' published "Mobile Pay Zones" sheet and the text of the pages that hold the after-hours and holiday rules.
import { createHash } from 'node:crypto';
import { get, save } from './common.mjs';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
const LAYER = 'https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Join_Features_to_Parking_Lots_2_view/FeatureServer/0';
const SHEET = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTDFzLgTRbUO_rKtb1zt9HNlrUbDVO8qvbcfxZ98AcVkOCuYJAaUtCAHC2ojmA1ZJtbHVXGBLTjrnGf/pub?output=csv';
export const RULE_PAGES = ['https://transportation.ucsc.edu/parking/parking-permits/', 'https://transportation.ucsc.edu/parking-enforcement/parking-regulations/', 'https://transportation.ucsc.edu/parking/disabled-and-medical-parking/', 'https://transportation.ucsc.edu/parking/parking-permits/visitor-guest-parking/'];
const DIR = new URL('../../data/geo/', import.meta.url);
const sha = s => createHash('sha256').update(s).digest('hex').slice(0, 12);
// One fingerprint per lot, over the fields that decide who may park there and when (not decoration, not small changes in space counts).
export const lotHash = p => sha(JSON.stringify([p.LOT, p.ENFORCEMENT, p.PERMITS_ACCEPTED, (p.PERMIT_SPACES || 0) > 0, (p.PARKMOBILE || 0) > 0, p.PARKMOBILE_INFORMATION, p.Comments, p.NOTES].map(x => typeof x === 'string' ? x.replace(/\s+/g, ' ').trim() : x ?? null)));
export const zonesHash = z => z ? sha(z.replace(/\s+/g, ' ')) : null;
// Only the paragraphs the app relies on, so a new banner or menu item doesn't raise a false alarm.
export function ruleHashes(pages) {
  const cut = (u, a, b) => { const t = pages[u] || '', i = t.lastIndexOf(a), j = t.indexOf(b, i); return i < 0 || j < 0 ? 'missing' : sha(t.slice(i, j)); };
  const [permits, regs] = RULE_PAGES;
  return { free: cut(permits, 'After 5pm and Weekends', 'UC Parking Reciprocity'), rates: cut(permits, 'Mobile Pay Pricing for Visitors', 'UCSC Mobile Pay Zones'), hours: cut(regs, 'Hours of Parking Enforcement', 'Issuance and Revocation') };
}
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
  const lots = Object.fromEntries(feats.map(f => [f.properties.LOT, lotHash(f.properties)])), rules = ruleHashes(pages), zh = zonesHash(zones);
  // Compare with what a person last reviewed (geo.js). Differences are hidden in the app and raised as one GitHub issue.
  let changed = null;
  try { const g = {}; new Function('window', readFileSync(new URL('../../geo.js', import.meta.url), 'utf8'))(g); const R = g.SS_GEO.reviewed;
    changed = [...new Set([...Object.keys(R.lots), ...Object.keys(lots)])].filter(id => R.lots[id] !== lots[id]).map(id => 'lot ' + id).concat(Object.keys(rules).filter(k => R.rules[k] !== rules[k]).map(k => 'rule text: ' + k), R.zones !== zh ? ['mobile pay zones'] : []); } catch (e) { console.warn('no reviewed data to compare', e.message); }
  save('parking', { lots, rules, zonesHash: zh, changed });
  if (changed?.length) console.log('PARKING REVIEW NEEDED: ' + changed.join(', '));
  console.log(`parking: ${feats.length} features, zones sheet ${zones ? zones.length + ' chars' : 'missing'}`, old && old.lotsHash !== out.lotsHash ? 'LOTS CHANGED' : '');
}
