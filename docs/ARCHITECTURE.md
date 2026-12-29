# Architecture

## Why no framework

Students open this on a phone between classes on campus Wi-Fi. A static site with no build step loads fast, costs nothing to host, has no server to break or secure, and any CS student can read and contribute to it. If it outgrows this, the data layer (`data.js`) and logic layer (`lib.js`) move into any framework unchanged.

## Layers

| File | Role | Depends on |
| --- | --- | --- |
| `data.js` | All content as one object, `window.SS` | nothing |
| `lib.js` | Pure functions: GPA, final grade, rent split, budget, hours status, iCalendar parser, free-food detection. UMD: runs in the browser (`window.SSLib`) and in Node (`require`) | nothing |
| `cal.js` | Quarter dates through 2031, deadlines, and removing sentences whose date has passed | `data.js` |
| `bro.js` | First answers in a big-sibling voice, aware of date and time | `cal.js` |
| `features.js`, `intent.js` | Feature list, exact answers (911 first), looser meaning | nothing |
| `short.js` | The first thing people read: one line, a place and a button label for every resource, plus plain versions of rules and class help. **Change a fact in `data.js`? Change it here too.** `tests/short.test.mjs` checks the numbers agree | `data.js` |
| `tour.js` | The guided tour and the short how-tos. Steps are one line each: what to point at, a title, a sentence. Tests in `tests/tour.test.mjs`, and in Safari and Firefox after each deploy | `welcome.js`, `app.js` |
| `guides.js`, `care.js`, `explore.js`, `kit.js` | More content: everyday guides, survival guides, places, and the cheat sheet, opportunities, journey and rights | `data.js` |
| `more.js`, `daily.js`, `discover.js`, `map.js`, `parking.js` | Screens. `map.js` loads only when opened | the above |
| `config.js` | Public settings: `siteUrl`, `repoUrl` | nothing |
| `app.js` | Views, routing, state, rendering | the three above |
| `sw.js` | Offline cache: static files cache-first, `data/*.json` network-first | registered only when `siteUrl` matches the page |

## Routing

Hash-based, so it works on GitHub Pages with no server rules:

- `#home`, `#explore/<tab>`, `#money/<tab>`, `#plan/<tab>`, `#help/<situation>`
- `#r/<resourceId>` opens a single secret in a sheet (share links)
- `#tool/<gpa|final|rent|budget|count>` opens a tool

Old links (`#secrets`, `#clubs`, `#dates`, `#bucket` …) redirect.

## State

Everything personal lives in `localStorage` under `ss_*` keys:

| Key | Holds |
| --- | --- |
| `ss_marks` | resource id → "new" or "knew" |
| `ss_saved` | starred resources |
| `ss_bucket` | completed bucket items, by title |
| `ss_savings` | amounts the student logged themselves |
| `ss_apps` | funding application status |
| `ss_profile` | optional onboarding answers |
| `ss_plans` | quarter plans and checkmarks |
| `ss_opps`, `ss_journey` | opportunity tracker and journey checkmarks |
| `ss_theme`, `ss_roadYear`, `ss_roadStem` | display settings |

Every read and write is wrapped in try/catch, so the site still works where storage is blocked. Tool inputs (GPA, budget, rent) are never written anywhere.

## How a search is answered

1. `call911`: someone hurt right now. Nothing can come before it.
2. Crisis and safety answers.
3. Several problems at once: each answered, most urgent first.
4. `bro.js`, then exact answers in `features.js`, then `intent.js`.
5. Plain matching across everything. If the match is weak, the page says so.

To measure it: `node tests/eval/run3.mjs`. A set is only a fair test the first time it runs, so write a new one instead of tuning to an old one.

## Personalization

`score()` in `app.js` ranks resources by:

- matching "who" tags (frosh, transfer, STEM, creator, budget, first-gen, commuter, taken from the profile),
- chosen goals,
- the current quarter week,
- the budget preference.

It subtracts for things the student marked "Knew it". The ranking is transparent and deterministic; there's no tracking behind it.

## Hours

`hoursStatus(item, now, {inQuarter})` returns:

- `open` (with closing time),
- `closed`,
- `paused` (a dated closure, or quarter-only outside the quarter),
- `unknown`.

It handles hours past midnight. The UI always says "usually open," and links to the official page.

## Events

`scripts/fetch-events.mjs` runs on GitHub Actions and writes `data/events.json`. The client fetches it if present, ignores it if older than 3 days, and filters out ended events on every render. Nothing is shown without a source link.

## Tests

`npm test` runs Node's built-in test runner:

- **data.test.mjs:** schema, cross-references, counts, crisis numbers present
- **lib.test.mjs:** GPA, final grade, rent, budget, hours edge cases, iCalendar parsing, food detection
- **events.test.mjs:** expiry and window filtering
- **ui.test.mjs:** boots the real page in jsdom and opens every section and a share link

## Accessibility

- Semantic landmarks and a skip link.
- Visible focus rings, 44px tap targets, `aria-pressed` on toggles, `aria-live` on results.
- Reduced-motion support and light/dark themes.
- Every action is reachable by keyboard.
