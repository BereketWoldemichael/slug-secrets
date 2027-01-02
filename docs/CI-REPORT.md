# Why GitHub kept emailing "Some jobs were not successful"

Written January 1, 2027. Covers the last 120 runs before the fix: 10 failed deploys, 5 failed test runs, 1 failed data sync.
No failed run ever replaced a working site with a broken one. A failed `browsers` or `live-check` did happen *after* the site was already updated, though, and that was the real hole.

| What went wrong | How often | Fix |
|---|---|---|
| Every push to every branch ran the public tests, so unfinished work failed in public. Pushes to `main` ran the same tests twice | 5 failures | Tests run once per change: in the deploy for `main`, and on pull requests. `npm run preflight` runs them before a push |
| Tests paused for a fixed time and then looked. GitHub's machines are sometimes slower, so they looked too early | 4 | Tests now wait for the page's own files (`tests/settle.mjs`). Proven on a machine with every core kept busy |
| A late file could still draw after its page was closed | part of the above | `loadScript` in `app.js` ignores files that arrive after the page is gone |
| Safari and Firefox checks ran after the update, with fixed pauses, and some still expected old screens | 5 | They run before the update now, on the finished build, and wait for what they need |
| Two data robots saved at the same moment and hit a merge conflict | 1 | `scripts/ci/push-data.sh` saves only what its run changed and tries again. A test makes two robots collide on purpose |
| The live check looked only at the version number, so a different commit with the same number could pass | 0 seen, possible | `build.json` carries the commit, and the check needs an exact match |
| GitHub used "latest" Node (24), this project was tested on 22 | made failures hard to repeat | `.nvmrc` says 24 everywhere, and preflight refuses anything else |
| The whole repository went online, tests and research notes included | always | Only `_site` goes online |
| "Last good" was saved before Safari and Firefox were checked | always | It's saved only after everything passed, the real site included |

Nothing was turned off: no test removed, no error ignored, and failure emails stay on.


## Proof it works (January 1, 2027)

- Three code updates went live through the new workflow, every job green the first time, in about 3 minutes each. The last good run before the change added up to about 9.
- Broken on purpose, on a local build: wrong commit, missing noindex, and a plans file that crashes. The check failed all three and named the problem.
- Rollback: a practice run, then a real one. The live site went from `364465b` back to the files of `21a1548` and passed its live check, then went forward to V36.
- The live address was also read from outside GitHub and showed the commit that was pushed.
- The timing-sensitive tests passed on a machine with every core kept busy on purpose (one full round, 63 of 63).

## Not proven

- The automatic version of the rollback (live check fails twice, then it goes back by itself) hasn't fired for real. It starts the same rollback that was tested. Making it fire means putting a broken version in front of students.
- Repository settings like branch protection can't be read from here.
- GitHub itself can still have a bad day. A failure from now on should mean something is actually wrong.
