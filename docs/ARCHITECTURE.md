# Architecture

## Why no framework

Students open this on a phone between classes on campus Wi-Fi. A static site with no build step loads fast, costs nothing to host, has no server to break or secure, and any CS student can read and contribute to it. If it outgrows this, the data layer (`data.js`) and logic layer (`lib.js`) move into any framework unchanged.

## Layers

| File | Role | Depends on |
| --- | --- | --- |
| `data.js` | All content as one object, `window.SS` | nothing |
| `lib.js` | Pure functions: GPA, final grade, rent split, budget, hours status, iCalendar parser, free-food detection. UMD: runs in the browser (`window.SSLib`) and in Node (`require`) | nothing |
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
| `ss_theme`, `ss_roadYear`, `ss_roadStem` | display settings |

Every read and write is wrapped in try/catch, so the site still works where storage is blocked. Tool inputs (GPA, budget, rent) are never written anywhere.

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
