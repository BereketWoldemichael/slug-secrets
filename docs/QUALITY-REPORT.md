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
- No photos on the site yet. 65 are waiting for a yes.
- Clubs aren't checked one by one. Most only post on Instagram.
- The older scholarship list wasn't re-read against each sponsor's page this round.
- Application fees and remote work aren't recorded, so there are no filters for them.

## Upkeep
About an hour a month and a longer review each August. The weekly check opens one issue when something needs a person.
