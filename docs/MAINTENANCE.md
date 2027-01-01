# Maintaining Slug Secrets

**New here?** Read [HANDOFF.md](HANDOFF.md) first. It has the yearly checklist and what to do when something breaks. This page is the detail.

## How much work is this, really?

| What | How often | Time | Who tells you |
|---|---|---|---|
| Glance at `status.html` | Monthly | 2 min | Nobody. It's just there. |
| Work through FRESHNESS.md from the top (`node scripts/register.mjs`) | Monthly | 20–40 min once entries start aging in spring 2027 | `status.html` |
| Update career dates when new rounds open | September and January | 2 hours each | FRESHNESS.md, “Ended” |
| Fix links broken two weeks in a row | When an issue opens | 5–20 min | A GitHub issue (only if needed) |
| Re-check info older than 6 months (open the source, confirm, update `checked`) | About twice a year, in batches | 1–2 hours per batch | Monthly upkeep issue |
| Re-check dining hall hours (they change by quarter) | Each quarter | 10 min | Stale label after 180 days |
| Check yearly deadlines (`YEARLY` in `cal.js`) | Once a year | 15 min | Yearly checklist |
| Delete expired offers and ended class listings | When convenient (they're already hidden) | 5 min | Upkeep issue |
| Moderate class Discords, advice and stories | Only if you turn these on | 15–30 min a week during the quarter | Your private form's sheet |

**Realistic total with moderation off: about 2 to 3 hours a month on average (an estimate, nobody has run it for a year yet). 857 entries each need a look once or twice a year at 1 to 2 minutes each, plus two career sessions.** If you turn on moderated submissions, add 15 to 30 minutes a week during the quarter, or hand that job to a club or campus office.

**What runs by itself:**
- Live data (menus, library hours, weather, events, alerts) refreshes several times a day. One issue opens only if a feed is down 2+ days. See docs/LIVE-DATA.md.
- Search quality is tested on every push (117 real queries).
- Past deadlines and expired offers disappear.
- Ended class listings hide their links.
- The current quarter and week are worked out from the calendar data.
- Anything not re-checked in 180 days shows a "may be out of date" label to students. A link that still works is **not** treated as re-checked; only a person updating `checked` counts.
- Optional feeds (events, class schedule) fail quietly: the app just doesn't show them.

**Passing it on:** before you graduate, add a co-maintainer on GitHub (a club, the next you, or a campus office). Everything they need is in these docs.


Trust is the product. Students stop using a guide the first time it sends them to a closed office or a dead link. Each quarter takes about an hour.

## Every quarter (before week 1)

1. **Quarter dates:** nothing to do until 2031. They come from `cal.js`. The Today banner, week tags, Build My Quarter and countdowns all use them.
2. **Deadlines:** add the new quarter's dates to `deadlines`. Use `a: 1` ("approx.") for anything worked out from a pattern rather than read from an official page.
3. **Hours and closures:** check each entry in `hours` against its linked page. Add break closures to `closed` (for example Slug Support's winter closure, Safe Ride's pause between quarters).
4. **Clubs:** the official directory changes weekly. Refresh `clubs` from getinvolved.ucsc.edu. Drop suspended or dismissed organizations.
5. **Checked date:** update `checked` in `data.js` only after you've actually rechecked the resources.
6. Run `npm test`, then push.

## Every week (automatic)

The **Weekly link check** workflow visits every official link and opens an issue listing the ones that failed. Fix or remove each one. Some university sites block automated checks; open those by hand before deleting anything.

## Suggestions and corrections

They arrive as GitHub issues from the in-app forms.

- Verify against an official source before publishing. If you can't verify it, don't publish it.
- Never publish anything that identifies a private person.
- Close the issue with a note saying what changed.

## Pass It Forward and Student Stories

These sections only ever show what real students submitted and agreed to publish. They start empty on purpose.

**Pass It Forward (advice):**

- Arrives through the public GitHub issue form, or `passItForwardUrl` if you set one.
- Check any facts against an official link.
- Keep the writer's words, editing only for length or typos.
- Add it to `advice` in `data.js` as `{ "t": "...", "by": "Maya", "year": "4th year", "topic": "Career" }`. Use `"Anonymous"` if they asked.

**Student stories:**

- Must come through a **private** form. Set `storiesFormUrl` in `config.js` to, for example, a Google Form with:
  - title
  - story
  - how to credit you (name and year, or anonymous)
  - a required consent checkbox: "I agree to have this published on Slug Secrets."
  - an optional contact email for follow-up questions
- Never route stories through public GitHub issues.
- Only publish with explicit consent. Add `{ "title", "body", "by", "year", "consent": true }`; the tests fail if `consent` isn't `true`.
- Fix typos only. Never rewrite a story to sound better.
- Remove anything that identifies another person.
- If someone asks to take their story down, remove it right away.
- If a submission describes someone in danger, don't publish it. Reach out with CAPS (831-459-2628, 24/7) and 911 for emergencies.

## Class communities (weekly during the quarter)

Follow the moderation workflow in docs/BACKEND-PLAN.md. Never add an invite you didn't get through the form with the owner's permission. Never mark something "official" unless an instructor or department runs it. At the end of each quarter, delete expired listings (`npm run validate` lists them).

## Perks and funding (monthly)

Offers change more than anything else in the app.
- `npm run validate` warns about any perk or funding entry not checked in 120+ days (set `STALE_DAYS` to change this). The monthly GitHub Action opens an issue listing them.
- To re-check one, open its `src`, confirm the price, eligibility and steps, then update `checked` (YYYY-MM-DD). If you can't confirm a term, set `conf: "partial"` and add a `note`. If the offer ended, delete it.
- Time-limited promos (for example, an AI tool that's free if claimed by a date) need a `renew` or `note` with the date, and must be removed once it passes.
- Never add a price, eligibility rule or link you didn't see on the official page.

## Put Me On

Picks rotate weekly by themselves from verified resources, deadlines, the bucket list and Things I Wish I Knew. To feature something specific, add it to `weekly`. It appears in This Week at UCSC and expires on its own.

## Events feed

`scripts/fetch-events.mjs` reads the public iCalendar export of the UCSC events calendar (`https://events.ucsc.edu/events/list/?ical=1`), keeps events in the next 14 days, flags free food from wording like "pizza will be provided," and writes `data/events.json`. The site:

- shows events only while the file is under 3 days old,
- hides each event once it ends,
- links every listing to its official event page.

**Before turning it on:**

1. Read events.ucsc.edu's robots.txt and terms of use. The iCal export is the calendar's subscription feed, but respect any restrictions.
2. Consider emailing UCSC Communications to say what you're doing and ask for permission. It also builds a relationship with the people who run the calendar.
3. Then set the repository variable `EVENTS_ENABLED` to `true`. The job runs every 6 hours in Pacific time and commits only when the file changes.

To change the source, set the `EVENTS_ICS_URL` variable in the workflow environment.

## Privacy rules (don't break these)

- No analytics, trackers or third-party scripts beyond Google Fonts.
- Never log or send searches. That especially covers searches about crisis, health, money or housing.
- Tools (GPA, budget, rent) must not save what people type.

## Parking and the map

- `data/live/parking.json` is refreshed three times a day. If TAPS changes a lot, its rule text or its mobile pay list, the app stops recommending what changed and one issue opens: "Parking rules changed: review needed".
- **To review:** read the lot on the [TAPS map](https://transportation.ucsc.edu/parking/campus-parking-map/) and the [permits page](https://transportation.ucsc.edu/parking/parking-permits/). Pull the latest `data/geo/`, run `node tools/build-geo.mjs YYYY-MM-DD`, then `node --test`. The build stops if the map and the page disagree. Update prices in `parking.js` (`RATES`) and the "Rules and prices" tab in `map.js` if they changed.
- **Every summer:** check the new holiday dates on the Registrar's calendar and update `HOLIDAYS_OK` in `parking.js`. Holidays are checked through August 2031.
- If nothing has been compared for 45 days, parking advice pauses itself.
- `geo.yml` refreshes UCSC's map layers monthly. They reach the site only after `build-geo.mjs` is run.
- Map tiles come from OpenStreetMap's free servers, which are for light use. Before a real launch, set `tileUrl` and `tileCredit` in `config.js` to a provider with a plan.
- **Moved links:** add old and new addresses to `scripts/audit/moves.json`, then rebuild `data.js`.

## Official page watch (v11)

Every Tuesday `geo.yml` pulls UCSC's public pages and `scripts/geo/watch-pages.mjs` compares the ones our guides quote with the version last reviewed. If any changed, one issue titled "Official pages changed" lists them. Fix `guides.js` if needed, then run `node scripts/geo/watch-pages.mjs --accept` and push.

**Each summer:** update `admin` dates, `meals` prices and `until` in `guides.js`. Past dates hide themselves, and the Slug Points page warns students once `until` has passed.

**Every release:** run `python3 tools/stamp.py 13.0.3 .` with the new number, and set the same number in `sw.js` and `package.json`. A test fails if they differ.

## After every deploy

`scripts/live-check.mjs` opens the real site in Chrome at phone, tablet and desktop size and checks the version, beta label, noindex, main pages, map, search and offline copy. If it fails, GitHub emails you.

## About how much work is this?

| When | What | Time |
|---|---|---|
| Never, unless GitHub emails you | Links, live data, expired offers, past dates, deploy checks | 0 min |
| When an issue opens | Fix a link or re-read an official page that changed | 5 to 15 min each |
| Each summer | New academic dates, dining prices, parking rules, commencement info | 1 to 2 hours |
| Twice a year | Re-check guides the status page marks as old | 1 to 2 hours |

Open `status.html` to see what needs you. If the first card is green, nothing does.

## Hidden UCSC, history and the passport (v14)

Everything is in `explore.js`. Each place needs a source (`u`) and a checked date (`ck`). Use `at` for an exact pin and `by` for a building that is only close by. Never guess coordinates, and never add directions to closed or fenced places.

`scripts/check-facts.mjs` runs on the first of each month and saves `data/fact-report.json`:
- **missing** means the page no longer says it. Re-read the page and fix or remove the line.
- **unreadable HTTP 403** means the page turns robots away (news.ucsc.edu and www.ucsc.edu do). Read those yourself once a summer.

## Teaching Ask Slug a new phrase (v15)

Exact patterns live in `features.js` (`A(...)`) and win first. Looser meaning lives in `intent.js`: add a hint and weight to a need. A need wins at 2 points or more. `not` rules words out. Mark anything personal with `s: 1`.
Then run `npm test`. When you add real questions from testers, put them in a new file in `tests/eval` so the old sets stay comparable. `unseen.json` and `unseen2.json` were unseen only on their first run (92.1% and 89.0%).

## Photos and rents (v29)
- Add a photo: `python3 scripts/photos.py add <folder> --by "Name"`, write alt text in `photos.json`, then `build` and `check`.
- Rents in `housemap.js` vanish 45 days after `on`. Read each community's page again and update `rent` and `on`. About 20 minutes.

## Dreams and Get ahead (v31)
- Add a dream: one line in `T` in `dreamlex.js`, one block in `R` in `dream.js`, one line in `CLUE`. `tests/v31.test.mjs` says what's missing.
- Every July: prices and rules at the top of `getahead.js` (`RULE`, `CREDIT`, `MOVES`). Every fall: declaration deadlines in `MOVES`.
- Every release: `NEWS` in `tour.js`, then `node tests/eval/dreams31.mjs all` and `node tests/eval/phrases.mjs tests/eval/safety31.txt`.

## Doing things (v32)

- A rule changed? Edit `BACK` in `move.js` and `CK` at the top. Recheck every August and when a student says it's wrong.
- New opportunity: add it to `opps.js`. `#qualify`, `#next` and Help me start pick it up. If it's for one group, say so in `who`, and `match()` flags it.
- New club: add it to `data.js`. `#crew` finds clubs by name, so check `CREW` if a name doesn't match.
- Grad and transfer rules: `nextschool.js`, every August.
