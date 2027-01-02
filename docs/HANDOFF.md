# Taking over Slug Secrets

The newest record of what is done and what is not: `docs/V37-PROGRESS.md`.

For whoever looks after this next. You need basic JavaScript and a GitHub account. No server, no database, no bills.

## The five-minute picture

- The site is plain files. GitHub Pages serves them free. Pushing to `main` runs the tests, and only a passing version goes live.
- Robots (GitHub Actions) refresh live data, check links, watch official pages, and check on each other.
- When a person is needed, a GitHub issue opens. No issue means nothing to do.
- `status.html` on the live site shows everything in one place.

## Transfer ownership

1. **Before you graduate, pick two people.** A CS club, EOP or a college office outlasts one student.
2. GitHub → repository → Settings → Collaborators. Add them as admins. Work together for one quarter.
3. Make a free GitHub **organization** (for example `slug-secrets`). Settings → General → Transfer ownership → the organization. GitHub redirects the old repository address, but **the website address changes** to `https://ORG.github.io/slug-secrets/`.
4. Right away: change `siteUrl` and `repoUrl` in `config.js`, run `node scripts/make-qr.mjs`, and push.
5. Leave a small page at the old address that forwards people. In the old account make a repository named `slug-secrets` with one `index.html`:
   `<meta http-equiv="refresh" content="0;url=https://ORG.github.io/slug-secrets/">`
   What students saved lives in their browser under the old address, so tell them to use My UCSC → Settings → Copy a backup first.
6. New private feedback form in the new owner's Google account: [FEEDBACK.md](FEEDBACK.md).
7. Test it: Actions → "Watchdog" → Run workflow. It should end green.

A custom domain (about $15 a year) avoids step 5 forever. Buy it in the organization's name, not a student's.

**Personal things this project depends on today:** one GitHub account, and later one Google Form. Nothing else. There are no passwords or keys in the code.

## Once a year (August, about 2 hours)

- [ ] Open `status.html`. Fix anything red.
- [ ] Open the [academic calendar](https://registrar.ucsc.edu/calendars-resources/academic-calendar/). Quarter dates are built in through spring 2031, and add/drop dates fill themselves in. Check that `status.html` lists this year's quarters as official.
- [ ] `guides.js`: update meal plan prices, UC SHIP cost and `until`. Dates in `admin`.
- [ ] `care.js`, `guides.js`, `explore.js`: call or open the page for every **emergency** entry first: CAPS, CARE, Slug Support, campus police, Safe Ride.
- [ ] `kit.js`: open each opportunity. Fix amounts and dates, then change `checked`.
- [ ] Re-check anything `status.html` lists as older than 180 days. Only change a `checked` date after you've really read the page.
- [ ] `npm test`, then push.

**When 2030 comes:** add a few rows to `TERMS` in `cal.js` from the Registrar's "Key Dates & Future Calendars" page. One line per quarter.

## Every February and August, for money and rooms
- [ ] `mentor.js`: new room prices from the housing rates page go in `ON`. Change `checked` too. Old prices are worse than none.
- [ ] `data.js`: entries with `nw` (the weekly finds). Delete what ended. Never move a date forward a year without reading the page.
- [ ] `housing.js`: `RENT` from UCSC Community Rentals.

## Your first week
1. Read this page and `V35-AUDIT.md`. 2. Run `npm ci && npm test`. 3. Change one sentence in `mentor.js`, run the tests, push, and watch it go live. 4. Use the "Roll back" action once so you know it works. 5. Sit with one student using `#test`.

## Checking a fact

1. Open the official page, not a search result or an AI summary.
2. If the page doesn't say it, don't write it. Say "check before you go" instead.
3. Two official pages disagree? Use the newer one and add a `note`.
4. Phone numbers for emergencies: call them.
5. Update `checked`. Never bulk-edit those dates.

## If something breaks

| What you see | Do this |
|---|---|
| The site is broken after a change | Actions → **Roll back to a working version** → Run workflow. Leave the box as it is. |
| "Slug Secrets needs a look" issue | It says what to do. It closes itself. |
| A feed is down | Nothing urgent. Students see the official link instead. Fix `scripts/live/<name>.mjs` when you can, or remove it from `run.mjs`. |
| The site broke after an update | It goes back by itself if the live check fails. By hand: `docs/DEPLOY.md`, "Going back". |
| Tests fail and nothing deploys | The last good version stays up. Read the failing test's name. It describes the rule that broke. |
| Someone says a crisis number is wrong | Fix this today. Search the code for the number, since it's in several files. |

## Rules that don't change

No tracking. No accounts. Never record searches. Never invent hours, numbers, reviews or people. Emergencies come first in search (`call911` in `features.js`, tested in `tests/bro.test.mjs`). Don't suggest UCSC endorses this.
