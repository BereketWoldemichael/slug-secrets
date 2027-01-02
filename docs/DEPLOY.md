# Deploying Slug Secrets (about 20 minutes, free)

## The short version
```
git checkout -b my-change        # never work on main
npm run release                  # checks here, then on GitHub, then main, then the live site
```
Once per computer: `git config core.hooksPath .githooks`. Then pushing code straight to main is refused.
1. Every check on this computer: tests, Chrome, Safari's engine and Firefox if they're installed, accessibility.
2. The same commit goes to the `candidate` branch. "Release check" runs everything again. A failure here never touches the site.
3. main moves to that commit. The deploy sees it already passed, builds, puts it up and opens the live site.
4. Open `build.json` on the live site and compare the commit. Always.

Nothing is public until you do step 3.

1. **Create the repository.** On GitHub, make a new repository (e.g. `slug-secrets`). Upload everything in this folder, or push it with git. Leave `node_modules/` out; `.gitignore` already does this.
2. **Turn on automatic deploys.** Go to Settings → Pages → Build and deployment → Source: **GitHub Actions**. The workflow `.github/workflows/deploy.yml` runs every test and the data validator on each push to `main`, and only publishes if everything passes.
3. **Publish.** Push to `main` (or run the "Test and deploy to GitHub Pages" workflow by hand). Your site appears at `https://<your-username>.github.io/slug-secrets/`.
4. **Fill in `config.js`:**
   - `siteUrl`: the address from step 3 (turns on share links, story-card downloads and offline support)
   - `repoUrl`: the repository URL (turns on "Suggest a secret" and "Report outdated info")
   - Leave the form URLs empty until someone is ready to moderate (see MAINTENANCE.md). Those features stay politely closed until then.
5. **Social previews:** in `index.html`, change the `og:image` and `og:url` values to absolute addresses on your site.
6. **Turn on the weekly link check and monthly upkeep check.** They're already in `.github/workflows/`. In Settings → Actions → General, allow "Read and write permissions" so they can save the link report and open issues.
7. **Get notified only when needed:** on GitHub, click Watch → Custom → Issues. Workflows open **one** issue only when a human is needed (links broken two weeks in a row, the academic calendar running out, expired offers, stale info). Otherwise you hear nothing.
8. **QR codes:** `npm run qr -- https://<your-site>/` for flyers and orientation slides.
9. **Check `status.html`** on your live site. Green means nothing to do.

---

# Every update after that (required, since January 1, 2027)

An update isn't done when it's pushed. It's done when GitHub says so **and** the real site shows that exact commit.

1. Commit. Then `npm run preflight` with Node 24 (`.nvmrc`). It runs GitHub's checks on a clean copy of what you committed.
2. Push to `main`. Watch "Test and deploy to GitHub Pages" until every job is green. A green "deploy" alone isn't enough: wait for `live-check`.
3. Open `https://bereketwoldemichael.github.io/slug-secrets/build.json`. `commit` has to be the commit you pushed.
4. Open the site yourself on a phone. Search something. Open Help.
5. Write in `docs/PROGRESS.md` what you checked and what you couldn't.

## What the workflow does

| Job | What it does | If it fails |
|---|---|---|
| plan | Picks the newest commit on `main`. Every later job uses that one. Stops if the site already shows it. | Nothing is deployed |
| test (3 machines) | Every test, split in three | Nothing is deployed |
| build | Makes `_site` (only files students need), stamps the commit, opens the build in Chrome in 4 sizes with the accessibility check | Nothing is deployed |
| browsers (4) | iPhone, iPad and Mac Safari's engine, and Firefox. Skipped when only data changed | Nothing is deployed |
| deploy | Puts that build online | The old version stays |
| live-check | Opens the real address. Right commit, search, 911 and 988, plans, housing calculator, photos, saved things, offline, noindex, beta label | `restore` goes back to the last good version, and GitHub emails you |

Version numbers: `35.0.235284296` is release 35.0 plus a number made from the code. New code always gets a new number, so phones can't mix old and new files. Data changes keep the number.

## Going back

- **By itself:** if the live check fails twice, the last version that passed comes back.
- **By hand:** Actions → "Roll back to a working version" → Run workflow. About 5 minutes. The older version has to pass the Chrome check first.
- **Practice:** same button, tick "drill". Nothing changes.
- From a computer: `bash scripts/ci/rollback.sh last-good`, then push.
- It can't go back past January 1, 2027, when this setup started.

The story behind this setup, with every cause we found: `docs/CI-REPORT.md`.
