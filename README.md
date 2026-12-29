# Slug Secrets

> **Private testing beta.** Not officially launched. Pages carry `noindex, nofollow`. Remove those tags from `index.html` and `status.html` at launch.

**Everything I wish someone told me when I got here. No gatekeeping. Just Slugs helping Slugs.**

**Taking this over?** Start with [docs/HANDOFF.md](docs/HANDOFF.md). **Wondering if it can run by itself?** [docs/SUSTAINABILITY.md](docs/SUSTAINABILITY.md).

Slug Secrets is a student-made guide to everything UC Santa Cruz offers that students miss: free equipment, money and deadlines, clubs, hidden classes, help when things go wrong, and a plan for your quarter. It was built by Bereket Woldemichael, a first-generation UCSC computer science student, as the guide he wishes someone had handed him on day one.

It is independent and not affiliated with or endorsed by UC Santa Cruz.

## What it does

You type what's going on in your own words. It answers with the one thing to do first, right for today's date and time, and links to the official page. Emergencies always come first.

| Section | What's in it |
| --- | --- |
| **Home** | One search, eight shortcuts, three picks for today, live campus info |
| **Explore** | Hidden UCSC, events, clubs, 249 class pages, study spots, map, every resource |
| **Money** | Opportunity Finder, jobs, scholarships, perks, "before you buy", deadlines |
| **My UCSC** | My Day, College Journey, Cheat Sheet, calculators, saved items. All on your device |
| **Help** | Crisis lines, 99 step-by-step guides, your rights, helping a friend |

Every page has its own link. The full list is in [docs/FEATURES.md](docs/FEATURES.md).

## Principles

- **Never fabricate.** No fake events, counts, reviews or live data. Every resource links to its source. Estimates are labeled "approx."
- **Private by default.** No accounts, analytics, ads or tracking. Personal data stays in the browser's localStorage. Searches are never recorded. Numbers typed into tools are never saved.
- **Honest about hours.** "Usually open" comes from published regular hours plus known break closures, and every row links to the official page.

## Run it locally

No build step. Any static server works.

```bash
npm install        # only needed for tests (installs jsdom)
npm start          # serves on http://localhost:8080
npm test           # every test, about 2 minutes
```

## Deploy

GitHub Pages, free, no server. See [docs/DEPLOY.md](docs/DEPLOY.md). After deploying, put your public address and repo address in `config.js` to turn on share links, offline support, the events feed and the "Suggest a secret" / "Report outdated" buttons.

## Finding things

`features.js` is the one list of features. It builds the Everything page, search, related links and shortcuts. See the full audit in [docs/FEATURES.md](docs/FEATURES.md) and data credits in [docs/THIRD-PARTY.md](docs/THIRD-PARTY.md).

## Project layout

```
index.html            page shell, navigation, footer credit
styles.css            design system (navy, gold, redwood; light and dark)
app.js                all views and interactions
lib.js                pure logic (GPA, rent split, hours, events parser); shared with tests and scripts
data.js               every resource, club, deadline, class, college, help guide, hours entry
config.js             public settings (site URL, repo URL). No secrets.
sw.js, manifest.webmanifest, icons/   installable phone app and offline support
scripts/              validate-data, check-links (weekly), fetch-events (optional)
tests/                node --test suites
.github/              CI, weekly link check, events refresh, issue forms
docs/                 architecture, deploy, maintenance, data guide
```

## What's inside

- **Class Connect:** class pages with official info, free help, moderated class groups and student advice
- **I want to get into…:** 20 roadmaps from zero, each with a 30-day plan
- **My UCSC:** a private dashboard for classes, goals, deadlines and saved stuff
- **What your @ucsc.edu unlocks:** verified student perks with a private wallet
- **Can UCSC pay for this?:** need-based search over grants, aid, loaners and scholarships
- **What do I say?:** copy-ready messages for professors, financial aid, alumni and recruiters
- **The Unwritten Rules:** official policy vs advice, clearly marked
- **Before you graduate:** checklists by year and for transfers
- **A Plan B on every resource:** who to contact, what to ask, what else to try
- Plus Before You Buy, I Feel Lost, If I Were You, Put Me On, collections with story cards, clubs, tools and Wrapped

## Mission

> You shouldn't have to know the right people to know what's available to you.


> I built Slug Secrets because I believe every student deserves the opportunity to make the most of their college experience, regardless of where they come from or what they're going through. As a first-generation college student, I know how much of college you end up figuring out on your own. I wanted to create something that makes that journey a little easier for the next person.
>
> Bereket Woldemichael

**Learn the secrets. Share the knowledge. Help the next Slug.**

## Launching

See [docs/LAUNCH.md](docs/LAUNCH.md) for the audit, deploy, QR codes and optional services. Nothing is published until you do it.

## Credits

- Map and parking data: UC Santa Cruz's public map layers, TAPS, the ADA Compliance Office and the Healthy Beverage Initiative. Not endorsed by UCSC.
- Map background © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Interactive map: [Leaflet](https://leafletjs.com) (BSD-2-Clause, license in `vendor/leaflet`).

Built by **Bereket Woldemichael**. Club list from UCSC's official student organization directory. Student-built apps are credited to their makers in the app.

There's no license file yet. Pick one before accepting outside contributions (MIT is common for student projects).
