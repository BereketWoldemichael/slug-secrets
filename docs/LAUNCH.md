# Launch checklist

Nothing has been published. Do each step only when you're ready.

## 1. Audit (done Dec 26, 2026, before launch)

- [x] Automated tests: data checks, tool math, hours, events parser, Before You Buy matching, page tests for every section (`npm test`).
- [x] Data validator: every resource, perk, funding entry, contact, policy, Plan B and link reference checks out (`npm run validate`).
- [x] Mobile (390px) and desktop (1280px) screenshots reviewed for every new section.
- [x] Reduced motion: every animation is off under `prefers-reduced-motion: reduce`.
- [x] Every perk, funding entry and policy has an official source link and a "last checked" date. Entries we couldn't fully confirm are labeled ("some terms couldn't be confirmed" / "confirm details").
- [ ] **Live link check.** This couldn't run in the build environment because it has no general internet access. Run `npm run links` once on your computer, or let the weekly GitHub Action do it after you push.
- [ ] **Read every perk card once yourself.** Some sources were cached copies from Nov–Dec 2026. Offers change often, especially AI-tool promos with end dates.
- [ ] Manual screen-reader pass (VoiceOver on iPhone: home → perks → claim → Plan B).

## 2. Deploy (GitHub Pages, free)

Follow `docs/DEPLOY.md`. Then set `siteUrl` and `repoUrl` in `config.js`.

## 3. Social previews

`icons/og.jpg` is already wired into `index.html`. After deploying, make the `og:image` URL absolute (DEPLOY.md step 4) and test it with a link-preview checker.

## 4. QR codes for orientation, flyers and tabling

```
npm run qr -- https://YOUR-SITE/                 # home page
npm run qr -- https://YOUR-SITE/ money/perks     # straight to "What your @ucsc.edu unlocks"
npm run qr -- https://YOUR-SITE/ c/freshman      # "Your first 30 days" collection
```

Files land in `launch/`, as an SVG for print and a 1200px PNG.

## 5. Optional services

- Anonymous impact counter: `docs/IMPACT.md`
- Page-count analytics: `docs/ANALYTICS.md`
- Private story form and advice moderation: `docs/MAINTENANCE.md`

## 6. Reaching students

Things to ask for, not promises:
- Orientation: ask Slug Start / New Student Programs whether a QR code can go on a slide or handout.
- College offices, EOP, STARRS and Basic Needs: ask whether they'd share it.
- Keep the "independent and student-made" disclaimer. Don't use UCSC logos or imply endorsement unless the university gives written permission.
