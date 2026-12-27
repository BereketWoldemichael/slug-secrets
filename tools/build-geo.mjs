// Builds geo.js (map places, parking lots) and access.json (accessible routes) from the official files in data/geo/.
// Run after a person has reviewed the changes: node tools/build-geo.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { lotHash, zonesHash, ruleHashes } from '../scripts/live/parking.mjs';
const root = new URL('../', import.meta.url), J = f => JSON.parse(readFileSync(new URL('data/geo/' + f, root), 'utf8')), O = f => J('official/' + f).features;
const REVIEWED = process.argv[2] || new Date().toISOString().slice(0, 10);
const r5 = n => Math.round(n * 1e5) / 1e5, clean = s => String(s || '').replace(/\s+/g, ' ').trim();
const flat = c => typeof c[0] === 'number' ? [c] : c.flatMap(flat);
const mid = g => { const p = flat(g.coordinates), xs = p.map(q => q[0]), ys = p.map(q => q[1]); return { y: r5((Math.min(...ys) + Math.max(...ys)) / 2), x: r5((Math.min(...xs) + Math.max(...xs)) / 2) }; };
const SRC = { maps: ['UCSC campus map', 'https://maps.ucsc.edu/'], access: ['UCSC Accessibility Map', 'https://ada.ucsc.edu/accessibility-map/'], water: ['UCSC Healthy Beverage Initiative map', 'https://riskservices.ucsc.edu/faculty-staff-health-well-being/wellness-initiatives/healthy-beverage-initiative/'], bn: ['UCSC Basic Needs', 'https://basicneeds.ucsc.edu/food-security/on-campus/'], cantu: ['Cantú Queer Center', 'https://queer.ucsc.edu/about-us/services.html'], print: ['UCSC Library printing guide', 'https://guides.library.ucsc.edu/printing-and-computing/printing'], lounge: ['UCSC Campus Living Rooms', 'https://studentsuccess.ucsc.edu/community/spaces/'], dining: ['UCSC Dining', 'https://dining.ucsc.edu/locations-hours/'] };
// ---------- buildings (searchable by name or nickname) ----------
const EXTRA = { 'Jack Baskin Engineering Building': 'BE, E1, JBE', 'Engineering Building 2': 'E2', 'Science and Engineering Library': 'S&E, S&E Library, SE Library', 'Humanities & Social Sciences Building': 'HSS, Hum 2', 'Humanities Building 1': 'Hum 1', 'Social Sciences 1': 'SS1, Soc Sci 1', 'Social Sciences 2': 'SS2, Soc Sci 2', 'Earth & Marine Sciences': 'EMS, E&MS', 'Cowell Student Health Center': 'SHC, Student Health', 'Hahn Student Services': 'Hahn', 'Bay Tree Bookstore': 'Bay Tree Building, Bay Tree', 'Digital Arts Research Center': 'DARC', 'Academic Resource Center': 'ARC, ARCenter', 'Thimann Laboratories': 'Thimann', 'McHenry Library': 'McHenry', 'Athletics & Recreation Fitness Center': 'gym, OPERS, East Field gym', 'Merrill College Recreation Room': 'Cantú Center, Cantu Queer Center, Lionel Cantú' };
const skip = /Family Student Housing [A-H] |Village Housing|Employee|Garage|Trailer|Storage|Receiving|Shed|Pump|Tank|Kiosk|Greenhouse|Modular|Utility/;
const fac = O('facilities_public_0.json').map(f => ({ p: f.properties, ...mid(f.geometry) })).filter(f => f.p.CITY === 'Santa Cruz' && !+f.p.HIDE);
const bld = {}; fac.forEach(f => { bld[clean(f.p.BUILDINGNAME)] = f; });
const buildings = fac.filter(f => !skip.test(f.p.BUILDINGNAME) && !/Ranch View|Hagar|Laureate|Cardiff Terrace/.test(f.p.REGION || '')).map(f => { const n = clean(f.p.BUILDINGNAME); const al = [...new Set((clean(f.p.ALIAS) + ', ' + (EXTRA[n] || '')).split(',').map(clean).filter(a => a && a !== n && !(n === 'Classroom Unit 1' && a === 'Classroom Unit 2') && !/̩|Housse|Vilalge|Servcies|Colelge|Cronw/.test(a)))]; return [n, al.join(', '), f.y, f.x]; });
const at = n => { const f = bld[n]; if (!f) throw new Error('no such building in the official layer: ' + n); return { y: f.y, x: f.x }; };
// ---------- places ----------
const places = []; const P = (c, n, pos, o = {}) => places.push({ c, n: clean(n), ...(pos || {}), ...o });
O('colleges_0.json').forEach(f => P('college', f.properties.NAME, mid(f.geometry), { u: f.properties.COLLEGEURL || undefined, s: 'maps' }));
O('GA_Classroom_Points_PPDO_0.json').forEach(f => { const p = f.properties, b = clean(p.BUILDING_NAME); P('class', p.Source_Space_Name, mid(f.geometry), { k: [p.AIS_Formatted_Name, b, (/^Classroom Unit (\d)/.exec(p.Source_Space_Name) || []).slice(1).map(n => `CU${n}, CU ${n}`).join('')].map(clean).filter(Boolean).join(', '), d: (/^Classroom Unit/.test(b) ? 'Quarry Plaza' : b), u: p.Classroom_URL || undefined, s: 'maps' }); });
const D = {}; [1, 2, 3].forEach(i => O(`Dining_${i}.json`).forEach(f => { D[f.properties.Name] = mid(f.geometry); }));
for (const [id, name, pos, d] of [
  ['nine-jrl', 'College Nine / John R. Lewis Dining Hall', at('College Nine Dining Hall'), 'Dining hall'], ['cowell-stevenson', 'Cowell / Stevenson Dining Hall', D['Cowell/Stevenson Dining Hall'], 'Dining hall'], ['crown-merrill', 'Crown / Merrill Dining Hall', D['Crown/Merrill Dining Hall'], 'Dining hall'],
  ['porter-kresge', 'Porter / Kresge Dining Hall', at('Porter College Dining Common'), 'Dining hall'], ['rcc-oakes', 'Rachel Carson / Oakes Dining Hall', at('Rachel Carson College Dining Room'), 'Dining hall'],
  ['banana-joes', "Banana Joe's (late night)", D["Banana Joe's Late Night"], 'Late-night café at Crown'], ['oakes-cafe', 'Oakes Cafe', D['Oakes Cafe'], 'Café'], ['global-village', 'Global Village Cafe', D['Global Village Cafe'], 'Café at McHenry Library'], ['owls-nest', "Owl's Nest Cafe", D["Owl's Nest Cafe"], 'Café at Kresge'],
  ['ucen-coffee-bar', 'UCen Coffee Bar', D['Perk Coffee @ University Center'], 'Coffee, University Center'], ['stevenson-coffee', 'Stevenson Coffee House', D['Stevenson Coffee House'], 'Café'], ['perk', 'Perk Coffee Bar: Baskin Engineering', D['Perk Coffee @ Baskin Engineering'], 'Coffee'], ['perk', 'Perk Coffee Bar: Earth & Marine Sciences', D['Perk Coffee @ Earth & Marine Sciences'], 'Coffee'], ['perk', 'Perk Coffee Bar: Physical Sciences', D['Perk Coffee @ Physical Science Building'], 'Coffee'],
  ['porter-market', 'Porter Market', D['Porter Market'], 'Market'], ['merrill-market', 'Merrill Market', D['Merrill Market'], 'Market']]) { if (!pos) throw new Error('no dining point: ' + name); P('food', name, pos, { d, m: id, s: 'dining' }); }
// Free food: names from Basic Needs / Cantú Center pages, pinned only to a building in the official layer
P('pantry', 'Cantú Center outdoor pantry', at('Merrill College Recreation Room'), { d: 'Self-serve, listed as open 24/7 all year. Just outside the main entrance', always: 1, to: 'sos/hungry-midnight-dining-closed', s: 'cantu' });
P('pantry', 'Redwood Free Market', at('Rachel Carson College Cafe Building'), { d: 'Free groceries at the Rachel Carson College Café', r: 'rfm', s: 'bn' });
P('pantry', 'Cowell Coffee Shop (free food)', at('Cowell College Commons'), { d: 'Free coffee, soup and baked goods for students', r: 'cowell', s: 'bn' });
P('pantry', 'Terry Freitas Commons pantry', { ...mid(O('GenderInclusiveRestrooms_0.json').find(f => /Terry Freitas/.test(f.properties.Name)).geometry) }, { d: 'Pantry at John R. Lewis College. Check the page for hours', r: 'pantries', s: 'bn' });
P('pantry', 'Women’s Center pantry', at("Cardiff House Women's Center"), { d: 'Cardiff House, near the main entrance. Check the page for hours', r: 'pantries', s: 'bn' });
P('pantry', 'Family Student Housing pantry', at('Family Student Housing Common Building'), { d: 'Check the page for who it serves and hours', r: 'pantries', s: 'bn' });
P('pantry', 'Produce Pop-Up: McHenry Library', at('McHenry Library'), { d: 'Low- or no-cost produce, Wednesdays 11am–3pm during the quarter', r: 'popup', s: 'bn' });
P('pantry', 'Produce Pop-Up: Science & Engineering Library', at('Science and Engineering Library'), { d: 'Low- or no-cost produce, Fridays 11am–3pm during the quarter', r: 'popup', s: 'bn' });
// Study
P('study', 'McHenry Library', at('McHenry Library'), { d: 'Study floors, bookable rooms, laptop kiosk', lib: 'mchenry', r: 'spaces', s: 'maps' }); P('study', 'Science & Engineering Library', at('Science and Engineering Library'), { d: 'Study floors, bookable rooms, game lab', lib: 'se', r: 'spaces', s: 'maps' });
P('study', 'STARRS Commuter Lounge', at('Bay Tree Bookstore'), { d: 'Second floor of Bay Tree. Listed Mon–Fri 9am–5pm, with free printing', s: 'lounge' });
P('study', 'Merrill Academic Success (MAS)', at('Merrill College Academic Building'), { d: 'Merrill Academic 105, public, no reservation. Listed Mon–Fri 8am–midnight, Sat–Sun 9am–5pm', s: 'lounge' });
P('study', 'Yoga Room, McHenry Library', at('McHenry Library'), { d: 'Ground floor, quiet space, no reservation. Listed 9am–8pm', s: 'lounge' });
P('study', 'Reflection Center (Bay Tree 106)', at('Bay Tree Bookstore'), { d: 'Quiet reflection, meditation or prayer. Listed daily 6am–9pm', s: 'lounge' });
P('study', 'Fireside Lounge, Stevenson', at('Stevenson College Academic Building'), { d: 'Room 177, with a piano. Listed 8am–2am; check current access', r: 'fireside', s: 'maps' });
P('study', 'Video Game Lab', at('Science and Engineering Library'), { d: 'Inside the Science & Engineering Library', r: 'gamelab', s: 'maps' });
// Microwaves: only the lounges whose official page lists one
P('micro', 'Leonardo Commuter Lounge', null, { d: 'Kitchen with a microwave, laundry and restrooms. Listed Mon–Fri 8am–10pm. On Leonardo Lane by the North Perimeter lot (150). UCSC’s data has no exact point, so there is no pin', k: 'microwave kitchen heat up lunch', q: 'Leonardo Commuter Lounge, Leonardo Lane, UC Santa Cruz', s: 'lounge' });
P('micro', 'Cowell Commuter Lounge', at('Cowell College Apartment Building 3'), { d: 'Has a microwave, but UCSC lists it as temporarily closed. Check in winter quarter', closed: 1, k: 'microwave', s: 'lounge' });
// Printers
P('print', 'McHenry Library printers', at('McHenry Library'), { d: 'Wēpa kiosks: 2nd floor InfoCommons (north and south) and ground floor DSC', k: 'print printer wepa copy scan', s: 'print' });
P('print', 'Science & Engineering Library printers', at('Science and Engineering Library'), { d: 'Wēpa kiosk on the main floor by the computers', k: 'print printer wepa', s: 'print' });
P('print', 'STARRS free printing', at('Bay Tree Bookstore'), { d: 'Free printing in the STARRS lounge, 2nd floor of Bay Tree. Listed Mon–Fri 9am–5pm', k: 'free print printer', s: 'lounge' });
// Gym and outdoors
O('recreation_1.json').forEach(f => { const n = clean(f.properties.Name), trail = /Trail/.test(n); if (!trail) P('rec', n, mid(f.geometry), { s: 'maps' }); else P('hidden', n.replace('Trail Head', 'trailhead'), mid(f.geometry), { d: 'Start of an upper-campus trail', s: 'maps' }); });
P('rec', 'Fitness Center and pool (Slug Rec)', at('Athletics & Recreation Fitness Center'), { d: 'Free with student ID when enrolled in at least one unit', k: 'gym workout weights swim pool opers wellness', r: 'gym', s: 'maps' });
// Bus stops
O('BusStops_0.json').filter(f => f.properties.NAME).forEach(f => P('bus', f.properties.NAME, mid(f.geometry), { d: f.properties.STOPTYPE === 'Campus Shuttle' ? 'Campus shuttle' : 'Santa Cruz Metro' + (f.properties.stopId ? ', stop ' + f.properties.stopId : ''), s: 'maps' }));
// Water: only existing stations (UCSC's map also holds proposals, vending machines and off-campus offices)
const inBox = p => p.lat > 36.945 && p.lat < 37.01 && p.lon > -122.075 && p.lon < -122.045;
const bad = /propos|\badd\b|replace|\bsign\b|signage|a-f(old|rame)|vending|perk|market|remov/i, wet = /gooseneck|fill|fountain|station|water/i;
J('official/water-stations.json').filter(p => inBox(p) && !bad.test(p.name) && wet.test(p.name)).forEach(p => { const full = /fill|sensor|station/i.test(p.name), goose = /gooseneck/i.test(p.name); P('water', p.name.replace(/\.$/, ''), { y: r5(p.lat), x: r5(p.lon) }, { d: full ? 'Bottle filler' : goose ? 'Gooseneck tap, fits a bottle' : 'Drinking fountain', f: full ? 2 : goose ? 1 : 0, s: 'water' }); });
// Restrooms
O('GenderInclusiveRestrooms_0.json').forEach(f => { const m = mid(f.geometry); if (m.y > 36.945) P('wc', f.properties.Name.replace(/\t/g, ' '), m, { d: clean(f.properties.PopupInfo) || 'All-gender restroom', s: 'maps' }); });
// Health and safety
P('health', 'Student Health Center', at('Cowell Student Health Center'), { d: 'Nurse line 24/7: 831-459-2591', k: 'doctor nurse sick clinic pharmacy caps counseling', r: 'health', s: 'maps' });
P('health', 'Counseling (CAPS)', at('Cowell Student Health Center Addition'), { d: 'Upstairs at the Health Center, east wing. Crisis line 24/7: 831-459-2628', k: 'therapy counselor', r: 'caps', s: 'maps' });
P('health', 'UCSC Police', at('Emergency Response Center'), { d: 'Emergencies: call 911', s: 'maps' });
O('EmergencyPhones_0.json').forEach(f => P('phone', 'Emergency phone' + (f.properties.light_id ? ' ' + f.properties.light_id : ''), mid(f.geometry), { d: 'Blue-light phone. If you can, call 911 from your own phone first', s: 'maps' }));
O('AEDs_read_only_0.json').forEach(f => { const p = f.properties; if (!f.geometry || !p.BUILDING_NAME || /Beeping/.test(p.STATUS || '') || /Not Accessible to the Public/i.test(p.NOTES || '')) return; const m = mid(f.geometry); if (m.y < 36.94 || m.y > 37.01 || /[\u0000]/.test(p.BUILDING_NAME)) return; const note = clean(p.NOTES).replace(/[.,(]?\s*\(?alarm (is )?not function\w*\)?/i, '').replace(/,\s*$/, ''); P('aed', 'AED: ' + clean(p.BUILDING_NAME), m, { d: [/^\d/.test(p.FLOOR_NUM || '') && +p.FLOOR_NUM < 9 ? 'Floor ' + clean(p.FLOOR_NUM) : clean(p.FLOOR_NUM), /^\d+$/.test(p.OFFICE_NUM || '') ? 'by room ' + p.OFFICE_NUM : clean(p.OFFICE_NUM), note].filter(Boolean).join('. '), s: 'maps' }); });
// Make things
for (const [n, b, r, d] of [['Audio Production Studio', 'McHenry Library', 'aps', 'McHenry 0384. Podcasts, vocals, basic music recording'], ['Digital Scholarship Commons', 'McHenry Library', 'dsc-cam', 'Ground floor. Cameras, mics and gear to borrow'], ['DSI: laser cutters and 3D printers', 'Science and Engineering Library', 'dsi', 'Lower level'], ['Music Center practice rooms', 'Music Center', 'practice', 'Open to non-majors when space allows'], ['KZSC radio station', 'Student Music East-KZSC Radio Station', 'kzsc', 'Volunteer or get your own show'], ['Merrill Pottery Co-op', 'Merrill College', 'pottery', '']]) if (bld[b]) P('make', n, at(b), { d, r, s: 'maps' });
// Hidden spots
for (const [n, b, r, d] of [['UCSC Farm', 'Farm Louise Cain Gatehouse', 'upick', 'Gatehouse entrance'], ['Hay Barn', 'Hay Barn', 'lime', 'Restored barn in the historic lime works area'], ['Cook House and lime works', 'Cook House', 'lime', '19th-century lime district by the main entrance'], ['Arboretum', 'Arboretum Gift Shop', 'arb', 'Free for UCSC students'], ['Seymour Marine Center', 'Long Marine Lab Seymour Center', 'seymour', 'Coastal campus. Free for UCSC students'], ['Merrill (Chadwick) Garden', 'Merrill Garden House', null, 'Student garden with a chalet'], ['Page Smith Library, Cowell', 'Cowell College Library', null, 'Small college library']]) if (bld[b]) P('hidden', n, at(b), { d, r: r || undefined, s: 'maps' });
const qa = J('official/water-stations.json').find(p => /Quarry Amphitheater Bottle/.test(p.name)); if (qa) P('hidden', 'Quarry Amphitheater', { y: r5(qa.lat), x: r5(qa.lon) }, { d: 'Outdoor theater, open to everyone in daylight when no event is booked', s: 'lounge' });
P('hidden', 'Porter koi pond', { y: 36.99422, x: -122.06504 }, { d: 'By Porter Academic. Point from UCSC’s water station map', s: 'water' });
// Student offices
O('Student_Support_0.json').forEach(f => { const p = f.properties; if (/CAPS|Health Center|Police|Outreach/.test(p.RESOURCE)) return; P('office', p.RESOURCE, mid(f.geometry), { d: [clean(p.BUILDING), /^[\w ,-]{2,}$/.test(clean(p.ROOM)) && clean(p.ROOM) !== '-' ? 'room ' + clean(p.ROOM).replace(/^Office - /, '') : ''].filter(Boolean).join(', '), u: /^https:/.test(p.URL || '') ? p.URL : undefined, s: 'maps' }); });
O('buildings_with_lactation_rooms_16.json').forEach(f => { const t = String(f.properties.LACTATIONDESCRIPTION || '').split(/\n|\s{2,}/).map(clean).filter(Boolean); if (!t.length || /CLOSED|Library Staff Only/i.test(t.join(' '))) return; P('lact', 'Lactation room: ' + t[0], mid(f.geometry), { d: t.slice(1).join('. '), s: 'maps' }); });
// Accessible doors (marked accessible by UCSC) and routes
O('ada_2_Doors.json').forEach(f => { const p = f.properties; if (p.Accessible !== 'Yes' || !p.BUILDING_NAME) return; P('door', clean(p.BUILDING_NAME).replace(/^\d+-/, ''), mid(f.geometry), { d: p.POWERED_DOOR === 'TRUE' ? 'Accessible entrance, powered door' : 'Accessible entrance', f: p.POWERED_DOOR === 'TRUE' ? 1 : 0, s: 'access' }); });
const routes = O('ada_1_Accessible_Routes.json').flatMap(f => (f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates).map(l => l.map(c => [r5(c[1]), r5(c[0])]).filter((c, i, a) => !i || c[0] !== a[i - 1][0] || c[1] !== a[i - 1][1]))).filter(l => l.length > 1);
// ---------- parking lots ----------
const src = J('parking-source.json'), pages = J('parking-pages.json');
const csv = []; { let row = [], cell = '', q = false; for (const ch of src.zones + '\n') { if (ch === '"') q = !q; else if (ch === ',' && !q) { row.push(cell); cell = ''; } else if (ch === '\n' && !q) { row.push(cell); csv.push(row.map(clean)); row = []; cell = ''; } else cell += ch; } }
const tm = s => { const m = /(\d+):(\d+)\s*([ap])?/.exec(s); return (+m[1] % 12) * 60 + +m[2] + (m[3] === 'p' ? 720 : 0); };
const Z = {}; csv.slice(1).forEach(([name, daily, hr, flatRate, hours]) => { const ids = name.split(/[:(]/)[0].match(/\d{3}[AB]?/g) || []; for (const id of ids) { const z = Z[id] || (Z[id] = {}); if (daily === 'TRUE') z.daily = 1; if (flatRate === 'TRUE') z.flat = 1; const h = /([\d.]+)\s*(hour|minute)/.exec(hr); if (h) { z.hrs = h[2] === 'minute' ? h[1] / 60 : +h[1]; const t = hours.match(/([\d:]+[ap]?)\s*-+\s*([\d:]+[ap])/); if (/24 hours/.test(hours)) z.w = '24'; else { z.w = /Daily/.test(hours) ? 'all' : 'mf'; z.o = tm(t[1]); z.c = tm(t[2]); } } } });
const HOLD = { 102: 'UCSC lists this lot as under construction', 302: 'UCSC lists this lot as under construction' };
const ONLY = { '117A': 'Authorized vehicles only', '103B': 'Authorized vehicles and accessible spaces only', 202: 'Long Marine Lab staff only', 207: 'For coastal visitors only (3-hour limit), not for UCSC parking', 137: 'Reserved, accessible and 10-minute spaces only', 157: 'Reserved for Graduate Student Housing residents' };
const NAMES = { 110: 'Stevenson College (110)', 107: 'Cowell / Stevenson', 164: 'John R. Lewis College (164)', 165: 'John R. Lewis College (165)', 163: 'Cowell Provost' };
const simp = (ring, eps) => { const d = (p, a, b) => { const k = Math.cos(37 * Math.PI / 180), X = q => q[0] * k, L2 = (X(b) - X(a)) ** 2 + (b[1] - a[1]) ** 2; const t = L2 ? Math.max(0, Math.min(1, ((X(p) - X(a)) * (X(b) - X(a)) + (p[1] - a[1]) * (b[1] - a[1])) / L2)) : 0; return Math.hypot(X(p) - X(a) - t * (X(b) - X(a)), p[1] - a[1] - t * (b[1] - a[1])); }; const go = a => { if (a.length < 3) return a; let m = 0, k = 0; for (let i = 1; i < a.length - 1; i++) { const v = d(a[i], a[0], a[a.length - 1]); if (v > m) { m = v; k = i; } } return m > eps ? [...go(a.slice(0, k + 1)).slice(0, -1), ...go(a.slice(k))] : [a[0], a[a.length - 1]]; }; const h = Math.floor(ring.length / 2); return [...go(ring.slice(0, h + 1)).slice(0, -1), ...go(ring.slice(h))]; };
const lots = src.features.map(f => {
  const p = f.properties, id = String(p.LOT), acc = clean(p.PERMITS_ACCEPTED), e = p.ENFORCEMENT, l = { id, n: clean(p.NAME).replace(/110$/, ''), ...mid(f.geometry) };
  if (NAMES[id]) l.n = NAMES[id];
  l.g = (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).map(poly => simp(poly[0], 0.00002).map(c => [r5(c[1]), r5(c[0])]));
  if (/24 hours/.test(e)) l.h24 = 1; else { const t = /(Daily|Mon-Fri), ([\d:]+[ap]m)-([\d:]+[ap]m)/.exec(e); l.days = t[1] === 'Daily' ? 'all' : 'mf'; l.o = tm(t[2]); l.c = tm(t[3]); }
  const parts = acc.replace(/R Permits after 5:00 p\.m\. only/i, '').split(',').map(clean).filter(Boolean); l.acc = acc; l.p = [];
  for (const x of parts) { const m = /^(A|N|NC|MC|RMC|R|C)( \(limited\))?$/.exec(x); if (m) l.p.push(m[1]); const c = /^C ?(\d[\dA-B-]*)$/.exec(x); if (c) l.cl = c[1]; }
  l.ps = p.PERMIT_SPACES || 0; l.pm = /Mobile Pay \(closed\)/i.test(acc) ? 0 : p.PARKMOBILE || 0; l.ada = p.ADA || 0; l.med = p.MEDICAL || 0;
  if (Z[id] && !/Mobile Pay \(closed\)/i.test(acc)) { l.z = { ...Z[id] }; const lay = /([\d.]+)\s*(Hour|Minute)/i.exec(p.PARKMOBILE_INFORMATION || ''); if (lay && l.z.hrs) { const v = /min/i.test(lay[2]) ? lay[1] / 60 : +lay[1]; if (v !== l.z.hrs) { l.z.hrs = Math.min(v, l.z.hrs); l.z.dis = 1; } } if (!l.pm && !l.ps) delete l.z; }
  if (['201', '206'].includes(id) && l.z) l.pm = l.ps; // TAPS: mobile pay works in all permit spaces here
  if (/No Parking 12am-6am/i.test(p.NOTES || '')) l.np = [0, 360]; if (HOLD[id]) l.hold = HOLD[id]; if (ONLY[id]) l.only = ONLY[id];
  const note = clean(p.NOTES).replace(/^None$/, ''); if (note) l.note = note;
  l.near = fac.filter(b => !skip.test(b.p.BUILDINGNAME) && !/Housing [A-H] /.test(b.p.BUILDINGNAME)).map(b => [Math.hypot((b.x - l.x) * 0.8, b.y - l.y), clean(b.p.BUILDINGNAME)]).sort((a, b) => a[0] - b[0]).slice(0, 4).filter(b => b[0] < 0.0025).map(b => b[1]);
  return l;
}).sort((a, b) => a.id.localeCompare(b.id));
// Cross-check the layer against the words on the Parking Permits page. A mismatch stops the build.
const need = { weekend: ['126', '107', '108', '109', '110', '152', '153', '154', '155', '156', '164', '165', '166', '167', '103A', '143', '145', '147', '124', '125'], after5: ['104', '127', '115', '116', '118', '151'] };
const byId = Object.fromEntries(lots.map(l => [l.id, l]));
for (const id of need.weekend) if (!(byId[id].h24 || byId[id].days === 'all')) throw new Error(`Lot ${id}: page says weekend permits, map says ${byId[id].days}`);
for (const id of need.after5) if (byId[id].h24 || byId[id].days !== 'mf' || byId[id].c !== 1020) throw new Error(`Lot ${id}: page says free after 5pm, map disagrees`);
for (const l of lots) if (!l.h24 && l.days === 'all' && !need.weekend.includes(l.id) && l.ps && l.p.includes('A')) console.warn('check: weekend enforcement not on the permits page for lot', l.id);
const geo = { built: REVIEWED, src: SRC, reviewed: { date: REVIEWED, lots: Object.fromEntries(src.features.map(f => [f.properties.LOT, lotHash(f.properties)])), zones: zonesHash(src.zones), rules: ruleHashes(pages) }, buildings, places, lots };
if (Object.values(geo.reviewed.rules).includes('missing')) throw new Error('a TAPS rule section was not found: ' + JSON.stringify(geo.reviewed.rules));
writeFileSync(new URL('geo.js', root), '/* Generated by tools/build-geo.mjs from UCSC’s public map layers and TAPS pages. Don’t edit by hand. */\nwindow.SS_GEO=' + JSON.stringify(geo) + ';\n');
writeFileSync(new URL('access.json', root), JSON.stringify({ source: SRC.access, routes }));
const n = {}; places.forEach(p => { n[p.c] = (n[p.c] || 0) + 1; }); console.log(buildings.length + ' buildings', n, lots.length + ' lots', routes.length + ' accessible route lines');
