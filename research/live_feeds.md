# Live at UCSC — feed research (checked 2026-12-27)

Method: this sandbox cannot reach ucsc.edu / weather.gov directly (proxy blocks), so pages were read with a web-fetch tool (which honors robots.txt and cannot show HTTP response headers). GitHub repos were cloned and grepped. CORS values are therefore "unknown" unless documented by the provider. Recommendation everywhere CORS is unknown: fetch in a scheduled GitHub Action and commit JSON (same-origin for GitHub Pages).

## 1. Gym occupancy (Campus Recreation)
- goslugs.com facility-hours page (https://goslugs.com/sports/2026/7/30/facility-hours-2627) has a "Live Occupancy View" button -> https://campusrec.ucsc.edu/FacilityOccupancy (Innosoft Fusion page; HTML, not JSON). Also points to the GoSlugs app.
- campusrec.ucsc.edu robots.txt DISALLOWS automated access (fetch tool refused with robots_disallowed for both /FacilityOccupancy and /robots.txt).
- recreation.ucsc.edu/ now 302 -> goslugs.com.
- Open-source precedent: Jeeevii/SlugRush (last commit 2025-07-06) scrapes an HTML occupancy page (div#<facility id> > p.occupancy-count > strong) every 30 min; URL kept in env var FO_URL. Scraping, not an API.
- Waitz: prapooskur/SlugMenu (2026-10-22) calls https://waitz.io/live/ucsc and /compare/ucsc; on 2026-12-27 waitz.io/live/ucsc returned {"data":[]} (no locations; may be winter break or discontinued). Waitz historically covered UCSC dining halls, not the gym; no published terms for third-party use.
- VERDICT: link-only. Show "Live gym occupancy (official)" linking to campusrec.ucsc.edu/FacilityOccupancy. Do not scrape (robots disallow, no API).

## 2. Library hours (LibCal) — FEASIBLE
- Host: https://calendar.library.ucsc.edu (ucsc.libcal.com 302s here). Hours page: https://calendar.library.ucsc.edu/hours. library.ucsc.edu/hours -> guides.library.ucsc.edu/libraryhours.
- No iid needed for these public endpoints:
  - Today: https://calendar.library.ucsc.edu/api_hours_today.php?lid=0&format=json  (all locations)
  - Grid: https://calendar.library.ucsc.edu/api_hours_grid.php?lid=724&weeks=2&format=json
- Location ids (lid): 724 McHenry Library; 5612 S&E Library (category "department", parent_lid 724; hours status "not-set" on every date checked); 26803 S&E Library Public Service Desk (has hours, e.g. 7:30am–5pm weekdays week of Jan 4 2027); 863 Digital Scholarship Commons; 22071 Audio Production Studio (child of 863); 866 Special Collections & Archives; 25629 DSC Equipment Desk; 19933 Digital Scholarship Innovation Studio.
- Grid response shape: {"loc_724": {lid, name, category, desc, url, contact, lat, long, color, fn, weeks:[{Sunday:{date, times:{status:"open|closed|not-set|text|24hours", hours:[{from,to}], currently_open}, rendered}, Monday:{...}, ...}]}, "loc_5612": {..., parent_lid}}. (Standard LibCal shape; keys confirmed via fetch, inner names per LibCal convention.)
- Today endpoint shape: {"locations":[{lid, name, category, url, contact, parent_lid?, date, times:{status, hours:[{from,to}], currently_open}, rendered}]}.
- Observed 2026-12-27: McHenry closed Dec 27–Jan 3; Jan 4–7 7:30am–11:30pm, Fri Jan 8 7:30am–8pm, Sat Jan 9 12pm–8pm; Jan 18 closed (MLK Day).
- Use S&E Public Service Desk (26803) for S&E display, since 5612 has no hours set.
- CORS: unknown (not visible). LibCal hours endpoints accept a `callback=` JSONP parameter (used by LibCal's own widgets) — untested here. Prefer Action: fetch daily (hours change rarely) + commit hours.json; page computes open/closed client-side from from/to.
- Terms: LibCal widgets/API are published by the library for embedding; no reuse terms stated on the hours page.

## 3. Study room availability (LibCal Spaces) — LINK-ONLY
- Public booking page: https://calendar.library.ucsc.edu/spaces (McHenry lid=16577; S&E listed without visible lid). Viewing grid appears public; booking needs UCSC SSO (CAS) per IvanKuria/ucsc-library-auto-booker (2026-02-23), which uses Playwright to log in.
- Grid data comes from internal AJAX (spaces/availability/grid, POST) — undocumented, not an API. The documented LibCal API 1.1 (/api/1.1/space/...) needs OAuth client_id/secret issued by the library -> key.
- VERDICT: link-only ("See open rooms" -> calendar.library.ucsc.edu/spaces?lid=16577).

## 4. Buses
### UCSC campus shuttles (TAPS loop / Upper Campus / Night)
- https://transportation.ucsc.edu/buses-shuttles/campus-shuttles/ : live tracking only in the **flexigo** app, login with UCSC email, "Circulator Services". No public feed or API. Schedules are page text + PNG maps (no PDF, no GTFS).
- Break notes on that page (fetched copy 2026-12-24): Loop runs Mon–Fri only; Campus Transit does not run Sat Dec 19 2026 – Sat Jan 2 2027; Upper Campus suspended Dec 12 2026 – Jan 3 2027; Night Upper Campus resumes 4:30pm Sun Jan 3 2027.
- SlugLoop/SlugLoop (last commit 2026-08-15, live at slugloop.tech): student-built; reprogrammed campus GPS hardware -> their own Firestore. Not an official or public API; do not depend on it.
- VERDICT: link-only (TAPS page + flexigo). Optionally hand-maintained schedule text with a verified date.
### Santa Cruz METRO — FEASIBLE
- Developer page: https://developer.scmetro.org/ . License: CC BY 4.0 + SCMTD Developer License Agreement (non-exclusive, revocable right to use/reproduce/redistribute; "as is"; may change/stop anytime; no SCMTD trademarks). Attribution required.
- GTFS static: https://developer.scmetro.org/gtfs.zip (no key).
- GTFS-realtime (protobuf, no key — fetch returned binary, no auth error): https://rt.scmetro.org/gtfsrt/trips , /gtfsrt/vehicles , /gtfsrt/alerts . Used keyless by ljquirog/scmtd-realtime (2024-10-07) and pronei/slug-mcp (2026-12-15).
- BusTime API (JSON predictions): https://rt.scmetro.org/bustime/api/v3/getpredictions?key=... — needs developer account + key (rt.scmetro.org/dev-account). A key in a static page would be exposed -> only usable via Action secret, and an hourly Action is useless for arrivals.
- What a static site can realistically show: scheduled departures from UCSC stops (Action weekly: download gtfs.zip, extract stop_times for campus stops -> small JSON; page shows "next scheduled" times, labeled "scheduled, not live"), plus METRO service alerts (Action hourly from gtfsrt/alerts, decode with gtfs-realtime-bindings). Live arrivals: link to https://cruzmetro.com/map/ (used by SlugLoop/anonymaew) or rt.scmetro.org BusTime. CORS on rt.scmetro.org unknown; protobuf decoding in-browser possible but not recommended.

## 5. Campus events — FEASIBLE
- events.ucsc.edu = WordPress + The Events Calendar (Tribe).
- iCal: webcal://events.ucsc.edu/?post_type=tribe_events&ical=1&eventDisplay=list and export https://events.ucsc.edu/events/list/?shortcode=c5c08445&ical=1 . BUT robots.txt disallows list/month/day views and several query-string patterns; the fetch tool was refused (robots_disallowed) for the ical URL. Treat the iCal as a subscribe link for humans, not for automated pulls.
- Better: Tribe REST API (not disallowed by robots; fetched OK): https://events.ucsc.edu/wp-json/tribe/events/v1/events?per_page=50&start_date=2026-12-27 . Shape: {events:[{id,title,description,url,start_date,end_date,timezone,venue{venue,address,...},categories[{name}],tags,cost,image{url,sizes},organizer,website}], total, total_pages, rest_url, next_rest_url}. On 2026-12-27: total 774 events. Categories: https://events.ucsc.edu/wp-json/tribe/events/v1/categories . Used by pronei/slug-mcp.
- CORS: unknown (WordPress core REST normally sends Access-Control-Allow-Origin for GET; not header-verified here). Recommend Action every 3–6 h -> events.json (next 14 days), so the page never depends on CORS.
- robots.txt asks AI/data bots for 15 s crawl delay; an Action making 1–3 requests per run is well within that.

## 6. Campus alerts — PARTIAL
- emergency.ucsc.edu -> oem.ucsc.edu: no feed. CruzAlert (Everbridge, opt-in, https://oem.ucsc.edu/notification-systems/cruzalert/) and county CruzAware (cruzaware.org) deliver by SMS/email/app only — no public feed.
- status.ucsc.edu -> https://www.ucsc.edu/status/ ("Campus Status"; currently "This page will be updated if UC Santa Cruz is experiencing any significant disruptions."; last modified Oct 22 2026). WordPress REST works: https://www.ucsc.edu/wp-json/wp/v2/pages?slug=status&_fields=id,modified_gmt,link,title,content (id 2654, modified_gmt 2026-10-22T19:37:15). robots.txt allows /wp-json/ (15 s crawl-delay for AI/data bots).
- Plan: Action hourly reads modified_gmt + stripped text; if modified in last 7 days show "Campus Status updated <date> — read it" banner linking to the official page (never rewrite/summarize the emergency text). Else show nothing (or a quiet link). Add METRO gtfsrt/alerts and NWS alerts (https://api.weather.gov/alerts/active?zone=CAZ529) as separate, labeled sources.
- ITS outages: https://its.ucsc.edu/news/outage-updates.html (link only; not checked for feed).

## 7. Weather (NWS) — FEASIBLE
- Docs: https://www.weather.gov/documentation/services-web-api and https://weather-gov.github.io/api/general-faqs : free, "free to use for any purpose", no key now; User-Agent identifying the app (+ contact) required; rate limit not public but "generous"; don't cache-bust; max 4 decimal places in coordinates; re-check /points periodically because grid/office can change.
- Points URL: https://api.weather.gov/points/36.9916,-122.0583 (fetch tool blocked by api.weather.gov robots, so the exact grid could not be confirmed here). forecast.weather.gov for that point: WFO MTR, zone CAZ529, "2 Miles NW Santa Cruz CA", elev 561 ft.
- Reference (verified from pronei/slug-mcp fixture, downtown Santa Cruz 36.9741,-122.0308): gridpoints/MTR/91,67 -> https://api.weather.gov/gridpoints/MTR/91,67/forecast and .../forecast/hourly. Campus is ~3 km NW so its gridpoint is probably adjacent (not verified) — the Action must call /points first and follow properties.forecast / forecastHourly rather than hard-coding.
- Forecast shape: properties.periods[{number,name,startTime,endTime,isDaytime,temperature,temperatureUnit,probabilityOfPrecipitation{value},windSpeed,windDirection,icon,shortForecast,detailedForecast}], properties.updated / generatedAt.
- CORS: unknown here (api.weather.gov is widely called from browsers; not header-verified). Browsers cannot set User-Agent, so Action (hourly, with UA "SlugSecrets/1.0 (github.com/<repo>)") is the clean path.

## 8. Campus jobs — LINK-ONLY
- careers.ucsc.edu "Handshake for On Campus Employment": Handshake is "the sole platform to search for on-campus student jobs" (https://ucsc.joinhandshake.com/job-search/, login required; filter "On Campus Student Employment"). No RSS/public feed found. Work-study: https://careers.ucsc.edu/student/jobs-internships/student-employment/work-study.html .
- VERDICT: link-only. Do not scrape Handshake (login).

## 9. Dining (bonus — overlaps other workstreams)
- Menus: FoodPro site https://nutrition.sa.ucsc.edu/ (HTML only). Locations/locationNum: 40 JRL & College Nine; 05 Cowell & Stevenson; 20 Crown & Merrill; 25 Porter & Kresge; 30 Rachel Carson & Oakes; 21 Banana Joe's; 23 Oakes Cafe; 46 Global Village Cafe; 24 Owl's Nest Cafe; 45 UCen Coffee Bar; 26 Stevenson Coffee House; 22 Perk Coffee Bar; 50 Porter Market; 47 Merrill Market.
- Menu URL pattern (from slug-mcp, SlugMenu, HungrySlugs): https://nutrition.sa.ucsc.edu/shortmenu.aspx?sName=UC+Santa+Cruz+Dining&locationNum=40&locationName=John+R.+Lewis+%26+College+Nine+Dining+Hall&naFlag=1 (&dtdate=MM/DD/YYYY). Needs empty cookies WebInaCartLocation=; WebInaCartDates=; WebInaCartMeals=; WebInaCartRecipes=; WebInaCartQtys= or returns 500; intermittent 200-with-ASP.NET-error bodies. Site disclaimer: "menus may change without notice".
- nutrition.sa.ucsc.edu robots.txt could not be read by the fetch tool (client_error) — verify before automating. Feasible as a daily Action HTML scrape (1 request per hall per day) if robots allows; label "posted menu, may change".
- Hours: https://dining.ucsc.edu/locations-hours/ loads hours by JS (WordPress plugin; SlugMenu uses dining.wordpress.ucsc.edu/wp-admin/admin-ajax.php?action=mb-bhipro-fetch-shortcode&code=mbhi_hours&options=location%3D%22...). Winter Break special hours Dec 11 2026 – Jan 3 2027. Waitz (waitz.io/live/ucsc) returned empty data on 2026-12-27.

## 10. Open-source UCSC projects (last commit)
| Repo | Last commit | Endpoints used |
|---|---|---|
| pronei/slug-mcp | 2026-12-15 | campusrec FacilityOccupancy (HTML), calendar.library.ucsc.edu spaces (HTML lid 16577/16578), nutrition.sa.ucsc.edu shortmenu/longmenu, events.ucsc.edu/wp-json/tribe/events/v1/events, rt.scmetro.org/gtfsrt/*, BusTime v2, api.weather.gov |
| prapooskur/SlugMenu | 2026-10-22 | nutrition shortmenu, waitz.io/live/ucsc, dining admin-ajax hours |
| dinwun450/ucsc-dining-halls-menu-coco-app | 2026-12-13 | nutrition.sa.ucsc.edu |
| systemsoftware/ucsc-menu | 2026-07-10 | nutrition.sa.ucsc.edu |
| ucsc-app/ucsc.app | 2026-07-08 | news.ucsc.edu/wp-json/wp/v2/posts, pisa class search, menus |
| SlugLoop/SlugLoop | 2026-08-15 | own GPS hardware -> Firestore; links cruzmetro.com/map |
| ThoughtVessel/ucsc-bus-tracker | 2025-09-02 | rt.scmetro.org/bustime/api/v3 (key) |
| Jeeevii/SlugRush | 2025-07-06 | gym occupancy HTML scrape (URL in env FO_URL) |
| zphrs/ucsc_menu | 2025-01-21 | nutrition shortmenu; graphql.ucsc.menu |
| ljquirog/scmtd-realtime | 2024-10-07 | rt.scmetro.org/gtfsrt/trips (no key) |
| HungrySlugs/webapp | 2024-06-06 | nutrition shortmenu |
| anonymaew/slug | 2023-10-10 | nutrition location.aspx, BusTime v3, cruzmetro.com/map |
| IvanKuria/ucsc-library-auto-booker | 2026-02-23 | LibCal spaces via SSO login + Playwright (do not copy) |

## Summary for implementation
- Action (fetch -> commit JSON): library hours (daily), events (3–6 h), weather (hourly), METRO GTFS static (weekly) + GTFS-rt alerts (hourly), campus status page modified date (hourly), dining menus (daily, only if robots permits).
- Link-only: gym occupancy, study rooms, campus shuttles live, METRO live arrivals, jobs, CruzAlert.
- Every widget: show "Updated <time>" from the Action's fetch timestamp; if older than 2× its schedule or fetch failed, hide data and show the official link.
