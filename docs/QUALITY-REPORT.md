# Slug Secrets v31: quality report

December 31, 2026. Made-up questions and scenarios, not real students.

| Check | v30 | v31 |
|---|---|---|
| Automated tests | 147 of 147 | 154 of 154 |
| Accessibility (axe), pages at 4 sizes and themes | 0 issues on 192 views | 0 issues on 276 views |
| Every feature on a phone | 126 of 126 | 127 of 127 |
| Student scenarios, first full run | 1,770 of 1,792 | 1,778 of 1,792. One real bug (a dream opened from search could be empty) was fixed after. The full set wasn't repeated |
| Emergencies in those | 66 of 66 | 66 of 66 |
| Main text on a simulated phone, fast and very slow | 1.7s, 4.9s | 1.7s, 5.0s |
| First visit download | 640 KB | 670 KB |
| Update from v29 and v30, saves kept, offline | Passed | Passed |
| Tours | One | Nine, every stop checked on phone and desktop |

## v32 (December 31, 2026)

| Check | Result |
|---|---|
| Automated tests | 159 of 159 |
| 1,792 real-browser scenarios | 1,776 passed on the first full run. Of the 16 misses, 2 were a real bug (fixed and rerun), 2 now open a better page than the test expected, 12 are the same arguable answers as v31 |
| Emergency scenarios | 66 of 66 |
| Crisis phrases | 57 of 57 after a fix. "i dont see a reason to keep going" had opened a wildlife map. Ten more ways to say it now go to help |
| Held-out search, 128 phrases written before the new rules | v31: 105. v32: 108 (84%). That's the honest score. After seeing the misses I fixed some, and it now gets 122, but that isn't held out anymore |
| Older search sets | 193 of 201, same as v31 |
| Accessibility scan (axe) | 0 issues on 140 page views: 35 pages, phone light and dark, narrow phone, computer |
| Every feature opened on a phone | 134 of 134 |
| First visit | 678 KB. Main picture in 1.7 s on fast 4G, 5.0 s on a slow phone. New code loads only when opened |
| Returning visitors | Updated from v31 on the next visit, kept everything saved, worked offline |
| Links | 69 new ones checked. Three UCSC admissions pages block robots and were opened by hand |

The search phrases were written by Claude, not students. None of this is testing by real students.

## Understanding dreams and questions: 1,411 in all
| Set | First run | Now |
|---|---|---|
| The live v30 on the 909 that name a dream | 257 right, 172 sent to an unrelated dream, 480 no plan | |
| 649 dreams used for tuning | 564 (87%) | 643 (99%) |
| 324 dreams held back, never looked at | 282 (87%) | 299 (92%) |
| 117 long, messy sentences | 70 (60%) | 94 (80%), used for tuning after the first run |
| 79 more messy sentences, never tuned on | 66 (84%) | not touched |
| 201 main searches | 156 (78%) | 193 (96%). The other 8 open the right page, but the checker can't read it or its wording was too narrow |
| 41 crisis, emergency and ordinary look-alike phrases | 16 of the first 20 | 41 |

Same person wrote the questions and the site, so real students will do worse. When it misses, it usually asks or says it isn't sure.

**Safety misses found and fixed:** "no one would miss me", "i want to be dead", "i want to become nothing" and "my dream is to not wake up" got ordinary answers. All reach a crisis line now.

**Links:** 393 checked by machine. 7 were dead and one redirects in a loop for robots (City Year, left in). 4 were removed, one of them a program that ended in 2025. 3 point to working pages now. 26 of 31 career resources and 12 of 19 programs opened on the right page. The rest block robots.

Not done: real students, real phones, a screen reader user, an adviser reading Get ahead, working professionals reading the dream plans, and map colors on real map tiles.

---

# Slug Secrets v30: quality report

December 31, 2026. Made-up scenarios, not real students.

| Check | v29 | v30 |
|---|---|---|
| Automated tests | 142 of 142 | 147 of 147 |
| Automated tests | 147 of 147 | 154 of 154 |
| Accessibility (axe), pages at 4 sizes and themes | 0 issues on 104 views | 0 issues on 192 views |
| Every feature on a phone | 113 of 113 | 126 of 126 |
| Student scenarios | 1,780 of 1,792 | 1,770 on the full run. The 10 new misses were fixed and pass when run again. The full set wasn't repeated after that |
| Emergencies in those | 66 of 66 | 66 of 66 |
| Main text on a simulated phone, fast and very slow | 1.7 to 1.8s, 4.8 to 5.1s | 1.7s, 4.9s |
| First visit download | 628 KB | 640 KB |
| Update from v27 and v29, saves kept, offline | Passed | Passed |

## New questions
| Set | First run | After fixes |
|---|---|---|
| BK's own examples (16) | 13 | 16 |
| Fresh set used for tuning (59) | 10. Most of these pages didn't exist yet | 59 |
| Held back to the very end (34) | 29 | Two of the five misses were safety problems and were fixed. Three went to the right career page instead of the new dreams page |
| Older sets from v26 (354 and 199) | 339 and 177 in v28 | 338 and 176 |

**Safety misses found and fixed:** "what's the point of any of this, I want to disappear" showed events. "I haven't eaten since yesterday and I want to be a doctor" gave career advice first.

Links on the new pages: 74 checked by machine. One was dead and replaced. Nine sites block robots, so open those by hand.

Not done: a real screen reader user, real phones, real students, or an adviser reading the transfer and grad school pages.

---

# Slug Secrets v29: quality report

December 31, 2026. Private copy only. Made-up scenarios, not real students.

| Check | v28 | v29 |
|---|---|---|
| Automated tests | 137 of 137 | 142 of 142 |
| Automated tests | 147 of 147 | 154 of 154 |
| Accessibility (axe), pages at 4 sizes and themes | 0 issues on 72 views | 0 issues on 104 views |
| Every feature on a phone | 111 of 111 | 113 of 113 |
| Student scenarios | 1,780 of 1,792 | 1,780 of 1,792 |
| Emergencies in those | 66 of 66 | 66 of 66 |
| Main text on a simulated fast phone | 1.69s | 1.70s to 1.82s |
| Same, very slow phone | 4.79s | 4.80s to 5.14s |
| Update from v27 and from v28, saves kept, offline | Passed | Passed, no mixed versions |

Photo weight when a phone opens the page: Home 28 KB, Explore 57 KB, Hidden UCSC 205 KB, one place about 140 KB, housing areas 377 KB. The rest load as you scroll.

Not done: a real screen reader user, real phones, real students. The housing map was tested without map tiles, because this session can't reach them.

---

# Slug Secrets v28: quality report

December 31, 2026. Private copy only. Made-up scenarios, not real students.

## Search
| Test | Result |
|---|---|
| New questions: housing, 4+1, careers, planning (74). First run | 53 right, 72% |
| Second new set with look-alikes (44). First run, after fixing the set above | 24 right, 55% |
| Both after fixes | 74 of 74, and 44 of 44 |
| The older student scenarios | 1,780 of 1,792, same as v27 |
| Emergencies in those scenarios | 66 of 66 |

First-run numbers are the honest ones: expect a brand new way of asking about these topics to miss often. The scoring looks for words and links, so a pass can still be a so-so answer. In the 74, four KRSG searches were right but my expected link was written wrong, so I counted them and corrected the line.
**A miss that mattered:** "my parents kicked me out" offered counseling. It now goes to a safe place to sleep, food and Slug Support.

## Everything else
| Check | Result |
|---|---|
| Automated tests | 137 of 137 |
| Accessibility (axe), 18 pages at 4 sizes and themes, all sections open | 0 issues, nothing off the side |
| Every feature on a phone | 111 of 111 open, no errors |
| v27 visitor gets v28 without clearing anything, keeps saves | Passed, no mixed versions |
| Offline: housing, 4+1, timeline | Open |
| Main text on a simulated phone, v27 against v28 with the same test | 1.68s and 1.69s fast, 4.75s and 4.79s very slow. No real change. This test is harsher than the v27 report's, so don't compare across reports |
| 1,000 full first visits at once on this machine | No failures. Says nothing about GitHub's real limits |

Not done: a real screen reader user, real phones, real students, department or tenant-lawyer review.

---

# Slug Secrets v27: quality report

December 29, 2026. Everything here was run on a private copy. None of it is real students or real campus traffic.

## Search
| Test | Result |
|---|---|
| New questions, mostly emotional, urgent and career (103). First run | 71 right, 69% |
| New wordings of sensitive things (62). First run, after fixing the set above | 47 right, 76% |
| Both after fixes | 98 of 103, and 60 of 62 |
| The two sets from v26 | 339 of 354, and 180 of 199 |
| Older student scenarios | 1,780 of 1,792 (1,776 in v26). Run before the last few edits |
| Emergencies in those scenarios | 66 of 66 |

The first-run numbers are the honest ones for brand new questions. I wrote the questions and the expected answers.

**First-run misses that mattered.** "im thinking about ending things tonight" and "i keep imagining not being alive anymore" didn't show crisis help. "my boyfriend gets physical when hes mad" led to food. All fixed as general patterns, with tests, plus tests that ordinary sentences don't set off crisis help. A new wording can still slip through, so the Help tab stays one tap away on every page.

## Speed, simulated phones
| | Before (v23) | Now (v27) | Goal |
|---|---|---|---|
| Main text shows, fast 4G | 1.19s | about 0.5s | 2.5s |
| Main text shows, slow 4G and old phone | 4.08s | about 1.4s | 2.5s |
| Slowest tap | 128 to 152ms | 128 to 184ms | 200ms |
| Layout jump | 0.008 | 0.008 | 0.1 |
| First visit download | 613KB | 656KB | |

## Load, on this machine only
100, 1,000 and 3,000 full first visits at once all finished with no failures. This shows the files are small and few. It doesn't prove what GitHub Pages will do, and it isn't real campus traffic. GitHub's soft limit of 100 GB a month works out to about 160,000 first visits.

## Accessibility
- Automated checks (axe) on 15 pages in light and dark: no issues found.
- 105 of 105 features open at phone size with no errors and nothing off the side.
- Not done: a person using a screen reader. Automated checks can't prove WCAG 2.2 AA.

## Updating
A returning visitor on v23 got v27 without clearing anything and kept what they saved.

## Still limited
- 9 majors have fewer than 30 resources that were looked up. 50 resources are still unchecked and say so.
- "Looked up" means a search result or the page itself. Eligibility rules weren't all confirmed.
- No major has been read by someone in that field.
- 23 hidden places still have no photo.
- Clubs aren't checked one by one. Most only post on Instagram.
- The older scholarship list wasn't re-read against each sponsor's page this round.
- Application fees and remote work aren't recorded, so there are no filters for them.

## Upkeep
About an hour a month and a longer review each August. The weekly check opens one issue when something needs a person.
