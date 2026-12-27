# Community impact ("It helped")

Every resource card has an **It helped** button. A student picks what happened (found tutoring, got food, got funding, joined something, borrowed gear, saved money, and so on) and can add roughly how much they saved.

## What works today, with no backend

- Reports are saved **only on the student's device** (localStorage `ss_impact`, plus `ss_savings` for dollar amounts).
- They feed the student's own Wallet ("Savings you reported") and Wrapped.
- The community panel says plainly that community totals aren't turned on yet. **No numbers are shown, and none are ever made up.**

## Turning on anonymous community totals (not done yet)

1. Create a free Cloudflare account. Copy `backend/wrangler.toml.example` to `backend/wrangler.toml`.
2. Run `npx wrangler kv namespace create IMPACT`, paste the id into `wrangler.toml`, and set `ALLOWED_ORIGIN` to your site's address.
3. From `backend/`, run `npx wrangler deploy`. You'll get a URL like `https://slug-secrets-impact.<you>.workers.dev`.
4. Put that URL in `config.js` as `impactUrl`.
5. Optional, but recommended before announcing it widely: add a Cloudflare rate-limiting rule on `/report` (for example, 10 requests per minute per visitor) so nobody can inflate the numbers.

## Privacy design

| Sent | Never sent |
|---|---|
| The outcome (e.g. "found tutoring") | Name, email, CruzID, student ID |
| The ISO week (e.g. 2027-W03) | Anything the student typed |
| The resource id, **except** for health, food, housing and emergency resources (sent as `null`) | Searches |
| Dollars saved, rounded to $10 and capped at $5,000 | Device IDs or cookies (the request uses `credentials: 'omit'`) |

- The worker keeps **running totals only**. Individual reports aren't stored.
- `/stats` hides any count below 20, and the app hides anything below `impactMinCount` (never below 10). Small numbers can identify people, so they never appear.
- Only one report per resource is sent from a device (the first time a student marks it).
- To delete all data, delete the KV namespace.

## What it can honestly say

"N students reported that this helped" means N anonymous button taps. It isn't proof of outcomes, isn't unique people across devices, and can't be audited. Say exactly that if anyone asks, for example a university office.
