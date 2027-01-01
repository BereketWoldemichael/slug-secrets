# Checklist and where to pick up

**V36 (January 1, 2027): see `docs/V36-PROGRESS.md`. Every update follows `docs/DEPLOY.md`, "Every update after that".**

Updated January 1, 2027. Live: v35.0.0. BK's standing rule (Dec 31): finished, tested updates go straight to the regular link so friends see them. Still a private beta: no announcing, no search engines. Roll back to `before-v35`. Start here.

## v35: Answers, not directions
Details: `V35-AUDIT.md`. Plans, campus answers and prices: `mentor.js`. First paint: run `node scripts/make-shell.mjs` after any change to the top of Home. Launch: `LAUNCH-KIT.md`. Measuring: `OUTCOMES.md`. For CAPS: `CRISIS-REVIEW.md` .
Lessons: a rule like `(?! (a|my))` also blocks "and", so end it with `\\b`. Test danger words with the model switched off. A pop-up on the first visit costs more than it gives.
## v34: Better, not bigger
Details: `docs/V34-AUDIT.md` and `docs/SEARCH.md`. Search by meaning (`mean.js`), danger reading, seven money finds, five-answer cards, a weekly find, `#test` for friends, tests that can't hang.

## v33: One engine
Details and open items: `docs/V33-AUDIT.md`.

| Part of the request | Status | Where |
|---|---|---|
| Audit, 34 weaknesses, ten ideas | Complete | `docs/V33-AUDIT.md` |
| Every major on its own | 75 written. Nobody in any field has reviewed them | `majors.js`, `docs/COVERAGE.md` |
| You might be missing out, If you were me, timeline, use my major, savings, graduating | Complete | `forme.js` |
| No connections | 15 steps | `life.js` `NET` |
| Alumni stories | 2 added. Most majors still have none | `gameplan.js` `PATHS` |
| Housing | UC's own-room estimate added. Compare, checklists and manual entry were already there | `housing.js` |
| 23 photos | Still open. Nobody contacted | `docs/PHOTO-PERMISSIONS.md` |
| Contributions | Draft page live, sending off | `#share`, `docs/MODERATION.md` |
| Freshness register | Complete | `scripts/register.mjs`, `status.html`, `docs/FRESHNESS.md` |
| Search | Unseen questions 72% to 75%. Crisis phrases 64 of 64 | `tests/eval/fresh33.txt` was scored once before its misses were fixed |
| Seven blocked links | Still open. Needs a real browser | |
| Older guides | Scanned all, rewrote the weak lines | |
| Real students | None yet | `docs/USABILITY-TEST.md` |

## v32: From finding it to doing it
| Part of the request | Status | Where |
|---|---|---|
| Audit, 35 weaknesses ranked | Complete | `docs/V32-AUDIT.md` |
| Help me start | Complete | `move.js` `START`, `KNOWN`. `#start/r/id`, `#start/o/id`, `#start/club/handle` |
| What do I qualify for, radar | Complete | `match()` in `move.js`. Reads dates from `opps.js` only |
| My next move | Complete | `pool()` in `move.js` |
| A week that fits, calendar file | Complete. Reminders are whatever your calendar does | `week()` |
| When it goes wrong | 16 plans, read from official pages. Not reviewed by staff | `BACK`, `docs/REVIEW.md` |
| Find my people | 12 goals, real clubs only | `CREW` |
| Letters | Complete | `letters.js` |
| Grad tracker, offers, by year, four new program types | Complete. Program types are general | `nextschool.js` |
| Transfer, in and out | Complete. Other UCs' extended dates not confirmed | `here()`, `askp()` |
| Unwritten rules, after college | 16 new guides | `life.js` |
| Real journeys | Six, from UCSC stories | `PATHS` in `gameplan.js` |
| Playbooks and dreams | Not rewritten. Counts in the coverage report | |
| Older pages | Life, Class Connect, Explore, Money, Help, My UCSC changed. The rest looked at, not redone | |
| Map light and dark on real tiles | Checked December 31 in Chrome. Dark made brighter | |
| Blocked links | 5 of 12 opened by hand. Left: LinkedIn Jobs, AES, Cambridge Music Technology, ProZ, Wildlife Society, Climatebase, California Life Sciences | |
| 23 photos, rental data | Still open | |
| Feedback and public submissions | Built, off | `docs/FEEDBACK.md` |

Lessons: search stored copies can be old. UCSC's transfer page had changed since the search engine's copy (computer science is allowed in TAG now, with extra rules, and the deadline moved to January 10). Open the real page before writing a rule. Two rules in `bro.js` that start with "be a" stole dream searches, so run `tests/eval/search31.txt` after adding any.

## v31: Dreams as said, and Get ahead
| Part of the requests | Status | Where |
|---|---|---|
| Dream search, look-alike careers, questions, unknown dreams | Complete. Scores in `QUALITY-REPORT.md` | `dreamlex.js` (words, questions, clue list), `dream.js` (plans) |
| Plans by experience, time, money, several at once | Complete | `dream.js` `stage()`, `week()`, `MEET` |
| Plans checked by people who do the job | Not done. General guidance | 58 plans are new |
| Real examples of careers | 33 dreams have UCSC people. The rest have none, on purpose | `SLUGS` in `dream.js` |
| Get ahead | Complete, first version | `getahead.js`. Rules read Dec 31. Recheck every July |
| Tours, What's new | Complete | `TOURS` and `NEWS` in `tour.js`. New release: change `NEWS` and the `new` tour |
| Headline option B | Done | `renderHome` |
| Interests without classes | 12 of 14 fixed. Fashion and skate have none in the catalog list | end of `catalog.js` |
| Career resources | Link-checked, see `ATTENTION.md` | `scripts/check-links.mjs`, run with `only=game plan` |
| Map colors on real map tiles | Not checked. Needs a browser with internet | |
| 23 places without photos | Still none | `docs/PHOTO-PERMISSIONS.md` |
| Older guides, rental data | Not changed this round | |

Lessons: never type an official address from memory, two registrar links were wrong. A fresh set of questions finds what the tuned one can't. Test crisis phrases every release (`tests/eval/safety31.txt`). The link check can only run one at a time, so join filters with `|`.

## v30: Success beyond UCSC
Three pillars for every feature: I got you (today), let me put you on (what you're missing), let's make it happen (your future).

| Part of the requests | Status | Where |
|---|---|---|
| Dreams, multiple goals, roadmap, If I were you 2.0 | Complete and verified here | `dream.js`, `#dream`. 35 dreams, 39 pairs that meet |
| Transfer | Complete for UC, Cal State, USC, Stanford. Other schools get general steps | `nextschool.js`, `docs/PATHWAYS.md` |
| Grad school | Complete, first version. Funding dates marked "usually" aren't confirmed for this year | `nextschool.js` |
| Life skills, after graduation, stuck, network, proof, earn, build, first-gen, behind | Complete, first version | `life.js` |
| Calendar | Complete. Only confirmed dates export | `#calendar` |
| Playbooks, major by major | Not redone this round | 31 career resources and 19 programs still need a look. `docs/ATTENTION.md` |
| 34 passion roadmaps | Partly. Dreams pull from them. The pages themselves weren't rewritten | `passions.js` |
| 23 places without photos | Still none. Permission list ready | `docs/PHOTO-PERMISSIONS.md` |
| Maps | Complete | `map.js`, `SSCluster` in `photo.js` |
| New rental data | None found that's free and legal | `docs/HOUSING-REPORT.md` |
| Older guides, page-by-page design | Partly | New pages and Home only |
| Home headline | Waiting for BK to pick A, B or C | |

Lessons: set a page's click handler before it renders, or the second visit loses it. Keep some test questions back until the end: they found two safety misses. Never add a dream link without checking it opens (`tests/v30.test.mjs` does).

## v29: Authentic Campus Experience
| Part of the request | Status | Notes |
|---|---|---|
| 1 Real photos | Partially complete | 142 in place. 23 hidden places have none, listed in `docs/PHOTO-CREDITS.md` |
| 2 Hidden UCSC | Complete and verified | `discover.js`, `photo.js` |
| 3 Photos everywhere | Partially complete | Not on Jobs, Classes, most resources, or individual clubs (no permission) |
| 4 Housing map | Complete, no live availability | `housemap.js`, `docs/HOUSING-REPORT.md` |
| 5 Housing for students | Complete and verified | Search, map, areas, costs, checklists |
| 6 Less generic look | Implemented | Students need to say if it worked |
| 7 Writing | Partially complete | New pages rewritten. Older guides only scanned for stock phrases |
| 8 Student photos | Built, turned off | `docs/PHOTO-SUBMISSIONS.md`, `scripts/photos.py` |
| 9 Speed and reliability | Verified here | `docs/QUALITY-REPORT.md` |

Lessons: read the page title after opening a link, not only that it loads (Seacliff was linked as Seabright). Check a photo's caption, not its search result. Overpass refuses requests from Chrome here.

## v28: The Complete Student Experience
Statuses: Complete and verified / Implemented but unverified / Partially complete / Blocked / Not started. "Verified" means tested here, not by students.

| Part of the request | Status | Notes |
|---|---|---|
| 1 Career playbooks, 30 to 50 resources | Partially complete | 74 of 75 majors have 30 or more looked up. Music B.M. has 29. No major has been read by someone in the field. `docs/COVERAGE.md` |
| 2 Career mentor | Complete and verified | "Make it fit me" in `gameplan.js`: next best move, going well, missing, three priorities, 7, 30 and 90 days, hours, money, place, what's in the way |
| 3 If I were starting over | Implemented but unverified | Before you start, each year, transfer, recent grad, behind, common mistake for each of 22 fields. General guidance |
| 4 4+1 finder and hidden academic options | Complete and verified | 19 paths, `#masters`, `docs/PATHWAYS.md`. Departments haven't reviewed it |
| 5 Housing Center | Implemented but unverified | `#housing`, `docs/HOUSING-REPORT.md`. Built and tested. Outside listing sites need a click-through by hand |
| 6 Visual quality | Partially complete | Quieter Home, Explore, Money, footer, new pages. `docs/DESIGN.md`. Students need to say if it worked |
| 7 Real photos | Blocked | The session can't reach Wikimedia, and BK has to pick from `photos.json`. No club has given logo permission |
| 8 Student feedback | Complete and verified | Recent searches on the device only, KRSG 2 and 208 college classes, shortcuts save themselves with Undo, solid bottom bar |
| 8 Every UCSC class | Partially complete | 11 of 87 subjects were added by hand on top of the 249 from before. Other codes get an honest fallback page |
| 9 Ten signature ideas | Complete and verified | Inside existing pages: `#missing`, `#ahead` (next best move, timeline, before it's too late), `#path`, `#compare`, `#nobody`, passions |
| 10 Ask Slug | Complete and verified | Numbers in `docs/QUALITY-REPORT.md` |
| 11 Safe updates | Complete and verified | v27 to v28 update, saved data and offline tested here |
| 12 Launch | Not started | Only when BK says so |

Next: BK's photo picks, a full class list once catalog.ucsc.edu is allowed, one person from each field to read their playbook, five students through `docs/USABILITY-TEST.md`.

Everything below is history.

| # | Part | Status | Notes |
|---|---|---|---|
| 1 | Mission and older-brother voice | Done in v21, kept in v22 | `CONTRIBUTING.md`, "How it should sound" |
| 2 | Opportunity statuses, no expired items shown as open | **Done** | `opps.js`, `tests/opps.test.mjs`, `docs/OPPORTUNITIES.md` |
| 2 | Confirm the entries marked "Dates not confirmed" | **Part done** | About 40 left. IDs with no line in `opps.js`, or with only `say` |
| 2 | Automatic page reading | **Needs the owner's yes** | Not built. Today: links checked weekly, statuses worked out daily, upkeep issue weekly |
| 3 | Career Playbook for every undergraduate major | **First version done, all 75** | `playbooks.js`, `docs/PLAYBOOKS.md`. Still missing: named labs, resume samples by major, a reader from each field, and opening about half the national links |
| 4 | Networking and Get Career Ready | **Done, first version** | `K.ready`, `K.msgs`, `K.fields` in `kit.js`. More fields can follow the playbooks |
| 5 | Turn Your Passion Into Something | **First version done, 34 interests** | `passions.js`. The 14 new ones have no class list yet |
| 6 | Real photos for Hidden UCSC | **Blocked on photos** | The page can show them. `docs/PHOTO-WISHLIST.md` lists all 41 places |
| 7 | Club profiles | **Part done** | Color marks, what to expect by type, directory link. Not done: checking all 196 one by one for meeting times, fees and recent activity. No way for clubs to send updates until the feedback setup is approved |
| 8 | Five for today, Weekly Put Me On | **Done** | `todayFive` in `daily.js`, `putMeOn` in `app.js` |
| 9 | Make the most of college | **Done** | `K.goals`, `#goals` |
| 10 | Placement | Done for what exists | Playbooks go under Jobs and My UCSC, passions under Explore |
| 11 | Final usability, speed and accessibility pass | Done for v22 pages | Repeat after each part |

## Redesign (v24): waiting for BK's approval, NOT live
The live site is v23. v24 is a private preview. Code is in the working copy; don't run `ship.sh` until he says yes. Roll back to `before-v23` or v23's commit if needed.

| Part | Status |
|---|---|
| My UCSC around Today, Coming up, My goals, Saved, My progress, Settings | Done in preview |
| System fixes: one gold button per page, no icon-row lists, no all-caps labels, aligned edges | Done in preview |
| Explore and Money hubs | Done in preview |
| Page-by-page look at the rest (Food, Map, Parking, Class Connect, Survival Center, calculators) | They get the system fixes. Not individually redesigned |
| Home | Unchanged on purpose |

## v25 preview: Student Success & Career Intelligence (NOT live, same rule as v24)
Everything below is in the working copy and the private preview only. `node scripts/coverage.mjs` rebuilds `docs/COVERAGE.md`, which says what each major still lacks.

| Spec part | Status | Where |
|---|---|---|
| 2 Deeper playbooks, all 75 | **Part done.** Each has careers, job titles, places to look, hiring pattern, no-experience route, resume line, prep, notes for transfer, first-gen, low-income and international students. No major is complete | `playbooks.js`, `career.js` (`MAJ`), `gameplan.js` |
| 3 CS benchmark | **Mostly done.** 40+ resources with cost and status, 5 named labs. Missing: professors, a CS person's check, opening each prep site | `#toolbox/cs` |
| 4 How other Slugs got there | **First version.** 22 public stories, no names, linked. No outcome numbers, only links to UCSC's surveys | `#slugs` |
| 5 Career Game Plan | **Done.** 31 careers x 8 starting points, saved on the device | `#gameplan` |
| 6 Ask Slug careers | **Done, keep testing.** Runs after emergencies and care answers | `SSCareer.find`, `careerAnswer`, `fillCareer` |
| 7 What nobody told me | **Done** | `#nobody` |
| 8 Interests | **Done, first version.** Lanes for all 34 and a mix with 22 fields | `LANES`, `MIX` |
| 9 Visuals | **Part done.** 22 original field drawings, road map, sample resume. Photos and club logos still blocked: no permission or files | `SS_GP.ART` |
| 10 Mobile bar and spacing | **Done** | end of `styles.css` |
| 11 Daily picks | **Done.** Hide a pick, 15-minute task, next plan step, "Just opened" only within 7 days of a posted opening date | `daily.js` |
| 12 Page reader | **Not built.** Stopped by the session's safety check twice. Don't route around it. The owner can add it or change the permission | |

Dates that expire by themselves are in `U` in `gameplan.js`. Update the text and the date together, and only from the program's own page.
Next: open the 55 unchecked resources, then named labs for each field, starting with biology, psychology and economics.

## v26 preview: Ultimate Student Success (NOT live, same rule)
| Spec | Status | Notes |
|---|---|---|
| 2, 3 Equal depth per major | **Part done.** All 75 now have pay ranges (BLS, 2025), daily work, schooling needed, three project levels, combinations. 71 have named labs, centers or funding. The four math majors don't | `depth.js`, `docs/COVERAGE.md` |
| 3 30 to 50 resources each | **Not met for most.** See the count per major in COVERAGE.md. 55 of 97 shared resources still unchecked | |
| 4 CS benchmark | Mostly done, prep sites not opened one by one | |
| 5 If I were starting over | Done as general guidance: four years, transfer, graduating, graduated, behind | `playbooks.js`, `LATE` |
| 6 What can I do with my degree | Done. Remote and government jobs are not split out | |
| 7 Game plan | Done. Nine starting points, "Make it fit me" check, next milestone, no scores | |
| 8 Experience | Done, first version | |
| 9 Networking | Done. A first message per career, plus the older templates | |
| 10 Alumni | Not expanded this round. 22 stories | |
| 11, 12 Interests | 16 worked combinations. Lanes from v25 | `MIX2` |
| 13 Photos | **Blocked.** Commons isn't reachable from this session. `scripts/photos.mjs` is ready: it finds, filters by license, downloads and credits. A person must look before one shows | `docs/PHOTO-CREDITS.md` |
| 14, 15 UI | Each new page checked. Older pages not redesigned one by one | |
| 16 My Day | Already has weather, what to wear, food, events, dates. Picks can be hidden | |
| 17 I have 15 minutes | Done. Six lengths, ten moods | `more.js` |
| 18 Matching | Filters added. No data for application fees or remote, so no filter for those | `kit.js` |
| 19 Tracker | Done. Eight stages, notes, reminders, checklist, calendar | `kit.js` |
| 20 Search | 553 new questions. See `tests/eval/unseen5.txt` and `unseen6.txt` | |
| 21 Verification | **Mostly open** | |
| 22 Upkeep | `scripts/maintain.mjs` writes `docs/ATTENTION.md` | |
| 23 Speed | First screen paints from plain HTML now | |

## v27: finish the outstanding work (LIVE since December 29, 2026)
| Asked for | Status | Notes |
|---|---|---|
| 30 to 50 resources per major | **Mostly done.** All 75 have 35+. 66 have 30+ looked up. Under 30 looked up: Music BM (23), EDJ, Music BA, Robotics, Science Ed, TIM, Theater (27), Film, NDT (28) | `programs.js`, `docs/COVERAGE.md` |
| The 55 unchecked shared resources | 24 opened and fine. 31 left: they timed out, blocked the visit, or weren't tried | `G.R` in `gameplan.js`, last column empty |
| Math majors | Done for outside programs (58 to 70 each). Still no named UCSC math labs | |
| Alumni | 26 stories. 40-odd majors still have none | `SLUGS` |
| Photos | **Waiting on the owner.** 65 candidates in `photos.json`, all ok:false. After he picks: allow commons.wikimedia.org and upload.wikimedia.org, save his list as approved.txt, run `node scripts/photos.mjs get approved.txt`, look at each, write alt text, set ok:true, run `credits` | |
| Drawings | Done, 31. Never draw the Porter Squiggle, Take Five or another real artist's work | `pics.js` |
| Page review | Food, Parking, Map, Clubs, Colleges, Classes, Playbooks, Hidden, Study spots, Help | |
| Search | Set 7: 71 of 103 first run, 98 after. Set 8: 47 of 62 first run, 60 after | `tests/eval/unseen7.txt`, `unseen8.txt` |
| Scholarship dates | Art and design ones added from a scholarship site, not each sponsor's page. The older list was not re-read | |
| Clubs one by one | **Not done.** Most only have Instagram, which we can't read | |
| Filters | No new ones. Fees and remote still aren't recorded | |
| Load | Local copy only: 3,000 full visits at once, no failures | |
| Upkeep | `maintain.mjs` now runs in `stale.yml` | |

## Order for next time
1. The nine majors under 30, then the 31 shared resources left.
2. Dates that change soon: TV Academy (Jan 13), Breakthrough early (Jan 14), SULI (Jan 6), Gilman (opens mid-January), CUIP (January), STEM Diversity (Jan 3), HSF (January).
2. Open the national links marked "Not opened yet" in `PLAYBOOKS.md`.
3. Named labs per field, then resume samples.
4. Photos, once someone takes them. Clubs, a category at a time.
