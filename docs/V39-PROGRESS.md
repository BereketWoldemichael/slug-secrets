# V39: reliability, search honesty and speed (January 2, 2027)

## Why GitHub kept failing
- **49668a2 was the failed first try at V38**, not a second problem. Slug covered the search suggestions, and the browser check still expected seven tour stops. The deploy stopped, the site stayed on V37, and e372f31 fixed it.
- 339 runs since December 27. Deploys: 105 passed, 15 failed. Tests: 91 passed, 7 failed.
- Causes, most common first: the browser check expected the previous version and was never run before pushing (8). Tests that depended on the date, live data or timing, so robot updates hit them too. Unfinished branch work tested in public (stopped January 1). GitHub Pages itself hiccuping (2).
- The pattern under all of it: **code was tested after it reached main.**

## What changed
- `npm run release` is the only way code gets to main. It runs every check here, pushes the same commit to `candidate`, waits for every GitHub check there, and only then moves main. A pre-push hook stops anything else. Words and data can still go straight in.
- Safari's engine and Firefox now run locally (`scripts/webdriver-page.mjs`). On the bad commit both report "search suggestions covered". On today's code all four pass.
- The browser check reads the number of tour stops from the app. A random test that failed when Slug said "banana" (it was looking for "NaN") is fixed.

- `npm run test:dates` runs every test with the clock set to January 18, February 20, March 24 and June 15. It found a housing test that would have started failing by itself in February. Fixed: the app hides old rents on purpose, and the test now knows that.
- **The same check found a real bug that was already live: from about mid-May the Money page would have gone blank** once no listed deadline was left. Fixed. A test now opens 16 main pages on four future dates, and a page that breaks says so and keeps Help in reach.

## Full test
All 1,942 situations, from scratch, on the finished code: **1,908 passed the first time (98.3%)**. 34 failures were 17 questions. Four were the app's fault and are fixed (shuttle to Science Hill, accessible entrance, rides for disabled students, just transferred here), and a second complete run on the release code gave **1,916 of 1,942 (98.7%)**. The other 13 get a sensible answer the key doesn't list, like "beach without a car" answering with the free bus. **The key was not changed.**

## Speed
Same lab for both: a mid-range phone, 1.6 Mbps, 150 ms delay, CPU slowed 4 times, median of 3. Lab numbers, not real phones.

| Page opened from a link | V38 | V39 | Jump (CLS) |
|---|---|---|---|
| Home | 1.4 s | 1.3 s | 0 to 0 |
| A dream (nurse) | 6.0 s | 2.2 s | 0.183 to 0.001 |
| Hidden UCSC | 9.1 s, 1,642 KB | 3.0 s, 1,216 KB | 0.067 to 0.001 |
| A help guide | 4.7 s | 4.5 s, but its first three steps show at 1.2 s | 0.067 to 0.001 |
| Explore | 5.6 s | 5.2 s, title at 1.2 s | 0.067 to 0.001 |

Buttons still need about 4.4 seconds on that phone, because the app's code is about 690 KB compressed. That's the next speed job.

## Winter 2027, checked at the source January 2
Registrar calendar (all dates match), housing reopening, gym and pool hours with closures, McHenry's January calendar, Safe Ride, campus shuttles, Career Success events. Not posted yet, so not claimed: the winter loop timetable, and library hours after January. The Boating Center's two pages disagree, so its hours say so.

The first try at releasing V39 was stopped by the gate: two GitHub machines hung while downloading Safari's system packages. main and the site didn't change. The download now has a time limit and three tries (`scripts/ci/get-browser.sh`). The checks themselves are never retried.

## Search, honestly
Three sets were written after the code was frozen each time. **No student wrote them.** "Matched" means a right idea appears in the first answer. "Right when read" is a strict hand read.

| Set | Before | After | Right when read |
|---|---|---|---|
| 300 new situations (`tests/unseen/v39.txt`) | 251 matched | not reported: I had read them | 214 (71%) before changes |
| 121 more, less direct (`v39-second.txt`) | 86 matched | 96 on first sight | about 60% |
| 99 more (`v39-third.txt`) | 76 matched | 71 on first sight | about 72%, counting the right choice in "Which is closest?" |

- On the third set the old matcher score is higher because lucky words counted. 22 answers became a question instead of a guess.
- What this means: on familiar questions search is about 98% right. On brand-new, indirect wording, expect **about 7 in 10**. Real students' words are the only way to fix that.
- Danger phrases are caught by category now (fire, break-in, swelling, trapped, water, pills). The three sets had 53 emergency messages and the clear 911 ones now all lead with a person to call. That is not proof of clinical safety.

## Mistakes to remember
- Tuning on one list makes that list look great. Keep a sealed set for every round.
- Letting the model overrule short written answers broke "lost my keys". Short questions keep their rule.
- `/NaN/i` matches "banana".
- Local servers queue six files at a time. A tiny file the page needs first must be asked for in the head.
