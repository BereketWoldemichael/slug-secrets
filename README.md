# Slug Secrets

> **Private testing beta.** Not officially launched. Pages carry `noindex, nofollow`. Remove those tags from `index.html` and `status.html` at launch.

**Everything I wish someone told me when I got here. No gatekeeping. Just Slugs helping Slugs.**

Slug Secrets is a student-made guide to everything UC Santa Cruz offers that students miss: free equipment, money and deadlines, clubs, hidden classes, help when things go wrong, and a plan for your quarter. It was built by Bereket Woldemichael, a first-generation UCSC computer science student, as the guide he wishes someone had handed him on day one.

It is independent and not affiliated with or endorsed by UC Santa Cruz.

## What it does

Five sections, built for a phone between classes. Meet the mascot: a banana slug with a backpack and a magnifying glass, always looking for something useful.


| Section | What's in it |
| --- | --- |
| **Today** | One search for everything, six shortcuts, Live at UCSC, Put Me On, upcoming deadlines |
| **Explore** | **Class Connect** (249 courses, class pages, moderated class groups), **I want to get into…** (20 roadmaps), 114 verified resources, each with a **Plan B** and **It helped**; 10 shareable **Collections**; **Big sibling** (Unwritten Rules, What Do I Say?, It's Not Too Late, From Other Slugs); Find Your People; all 196 clubs; More (Before You Buy, hidden classes, colleges, Made by Slugs) |
| **Money** | **Find a job** (Handshake, work-study, who hires students), **Your perks** (verified perks plus the private Wallet), **Pay for it** (Can UCSC pay for this? plus every scholarship and grant with a tracker), Deadlines with Google Calendar links |
| **Plan** | If I Were You, Build My Quarter, year-by-year roadmap, **Before You Graduate** (checklists by year, use-it-before-you-lose-it perks, the bucket list), tools (GPA, final grade, rent splitter, budget, countdowns), My Wrapped |
| **Help** | Crisis lines one tap away, the **Student Survival Center** (59 situations), I Feel Lost (nine guided situations), and step-by-step guides for food, housing, money, classes, family emergencies, conflict, violence, health and getting home safely |

Every secret can be shared as a link (`#r/<id>`), and every tool has its own link (`#tool/gpa`).

### Implemented vs. proposed

Everything in the table above works today. These are **proposed** and not built yet: an official dining and library open-hours feed, a campus map, a study spot finder, and moderated submissions that publish automatically. See [ROADMAP.md](ROADMAP.md).

The **free food radar and "happening this week"** are built, but only show when `data/events.json` exists. That file comes from the optional events workflow, which you turn on after reading [docs/MAINTENANCE.md](docs/MAINTENANCE.md#events-feed).

## Principles

- **Never fabricate.** No fake events, counts, reviews or live data. Every resource links to its source. Estimates are labeled "approx."
- **Private by default.** No accounts, analytics, ads or tracking. Personal data stays in the browser's localStorage. Searches are never recorded. Numbers typed into tools are never saved.
- **Honest about hours.** "Usually open" comes from published regular hours plus known break closures, and every row links to the official page.

## Run it locally

No build step. Any static server works.

```bash
npm install        # only needed for tests (installs jsdom)
npm start          # serves on http://localhost:8080
npm test           # 26 test files, including 117 real searches: data checks (incl. consent on stories), tools math, hours, events parser, Before You Buy matching, page smoke test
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
