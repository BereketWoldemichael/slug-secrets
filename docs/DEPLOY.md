# Deploying Slug Secrets (about 20 minutes, free)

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
