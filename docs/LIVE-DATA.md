# Live at UCSC: what's connected, and why

Researched Dec 27, 2026. Everything runs on GitHub's free scheduled Actions (`.github/workflows/live.yml`), so there's no server, no keys and no cost. Each feed writes a small JSON file only when it succeeds. If a source is down, the site keeps the last good copy and labels its age (or shows the official link instead). GitHub opens **one** issue only if a feed stays down for 2+ days. `status.html` shows each feed's state.

| Feed | Status | Source | How often | Notes |
|---|---|---|---|---|
| Dining menus (items, meal periods) | **Implemented** | nutrition.sa.ucsc.edu (FoodPro), public pages | 3× a day, today + tomorrow, 1 request/sec | Needs a session cookie from the home page. The site omits a public intermediate TLS certificate, so the workflow adds it (verification stays on). A day with no menu shows "no menu posted", never a guess. No robots.txt or terms found. |
| Dining hours | **Static, verified** | dining.ucsc.edu hall pages | Re-check each quarter | Break hours load by script, so the app labels breaks "special hours" and links to the official page instead of guessing. |
| Library hours | **Implemented** | LibCal public API `calendar.library.ucsc.edu/api_hours_today.php?lid=0&format=json` | Every 3 hours | McHenry (lid 724) and the Science & Engineering desk (lid 26803). |
| Weather + NWS alerts | **Implemented** | api.weather.gov (free, no key, User-Agent required) | Every 3 hours | Points lookup at 36.9916, −122.0583. Alerts for zone CAZ529. |
| Campus events | **Implemented** (replaces iCal) | events.ucsc.edu WordPress REST `/wp-json/tribe/events/v1/events` | 3× a day | robots.txt disallows the iCal export, so the old iCal job was removed. Free-food events are flagged. |
| Campus alerts | **Implemented** (limited) | ucsc.edu status page (WordPress REST) + Santa Cruz METRO GTFS-realtime alerts (keyless) | Every 3 hours | Shows "the official status page was updated" with a link, never a paraphrase of emergency text. CruzAlert itself is opt-in SMS/email with no public feed. |
| Gym occupancy | **Link only** | campusrec.ucsc.edu/FacilityOccupancy | — | robots.txt blocks automated fetching, and there's no public API. |
| Study rooms | **Link only** | LibCal Spaces booking page | — | The availability API needs OAuth credentials from the library. |
| Campus shuttles | **Link only** | TAPS page; live tracking is in a login-only app | — | No public feed. |
| METRO live arrivals | **Link only** | cruzmetro.com map | — | The live-arrivals API needs a key. Service alerts are included above. |
| METRO schedules (GTFS) | **Feasible, not built yet** | developer.scmetro.org/gtfs.zip | Weekly | Could show next *scheduled* departures for campus stops. Left out to keep v9 focused. Easy follow-up. |
| Campus jobs | **Link only** | Handshake | — | Handshake's terms ban scraping. Its EDU API is for schools only. |

**Not verified from the build machine:** the build environment can't reach these sites, so each fetcher is tested against real saved responses (the dining page) or documented response shapes (the others). The first run on GitHub confirms them. If one fails, the site falls back gracefully and `status.html` shows why.

**Ways to get more official data:** ask UCSC Library for a read-only LibCal Spaces API client (study rooms), Campus Rec for permission to read the occupancy page, and Dining for a menu feed. Each would replace scraping with an official source.
