# Slug Pickup (off)

Casual games students can find, post and join. It is **off** on the live site: nothing links to it and its file isn't downloaded. `config.js` → `pickup: { on: false, … }`.

| Mode | What it does |
|---|---|
| `on: false` | Hidden. `#pickup` goes to Meet people |
| `on: true, mode: 'preview'` | The real screens, saved on this device only. No sign-in, nothing sent |
| `on: true, mode: 'live'` | Uses Supabase. Also needs `url`, `key`, **and** `is_open = true` in the database |

## Why Supabase

One free service covers sign-in, a PostgreSQL database and an API, so there is no server to run. Rules live in the database (`pickup-backend/schema.sql`), so a changed web page can't get around them.

| Question | Answer |
|---|---|
| UCSC sign-in | Google sign-in, limited to exactly `@ucsc.edu`, checked at sign-up and again on every action. This proves someone controls a UCSC account. **It can't tell students from staff, faculty or recent alumni.** Only UCSC's own sign-on could, and that needs campus approval |
| Why not emailed codes | Supabase's built-in sender does 2 emails an hour. Real use needs a paid-for domain and a mail service |
| Row-level security | On for all tables with no policies: direct access returns nothing. People act only through named functions |
| Attendance updates | The page refreshes every 30 seconds. Instant updates are possible later, but the free plan allows 200 live connections |
| Duplicate RSVPs, last spot | One row per person per game. Joins wait in line, so the last spot goes to one person |
| Expiry | Finished and canceled games leave the list at once and are deleted, with who went, a day later. Reported games stay 30 days |
| Abuse | 4 new games and 20 joins a day, 2 active games, letters-only names, no free text, no messages, fixed list of places. 3 reports hide a game until a moderator looks. Hosts can be hidden or paused, and deleting an account doesn't end a pause |
| Scale | Free: 50,000 monthly users, 500 MB. This app would use a tiny part |
| Cost | **$0** to pilot. The catch: free projects pause after a week with no activity. **$25/month** for Pro removes that |
| Upkeep | Someone must read reports daily, and check places and hours each quarter |

Prices checked December 28, 2026: https://supabase.com/pricing

## Before turning it on

1. **A moderator who isn't only you**, and a promise of how fast reports get read.
2. **Ask campus rec** (831-459-2531) if they're fine with it, and confirm places, lights and quarter hours.
3. **Ask UCSC ITS** if students may use "Sign in with Google" on this app, and whether campus rules apply.
4. **Privacy page and ground rules** reviewed by someone who knows this area.
5. **A pilot**: basketball only, a few people you know, one or two weeks.

## Turning it on (about 30 minutes, needs your OK first)

1. Make a free project at supabase.com. Run `pickup-backend/schema.sql` in the SQL editor.
2. Authentication → Hooks → Before User Created → `public.pickup_only_ucsc`.
3. Google Cloud → OAuth client, only the email and profile scopes. Paste its ID and secret into Supabase → Auth → Google. **The secret goes only there, never in this repo.** Add the site address as the redirect URL. Turn off email sign-in.
4. Authentication → Rate limits: keep the defaults.
5. `config.js`: `mode: 'live'`, the project URL and the **publishable** key. That key is meant to be public. Never use the `service_role` or secret key.
6. Sign in yourself, then in the SQL editor make yourself a moderator: `update pickup.people set is_mod = true where id = '<your id>';`
7. Open it: `update pickup.settings set is_open = true;` Close it any time with `false`.
8. More sports later: `update pickup.settings set sports = '{basketball,volleyball}';`

## Places

Only spots on an official page. Left out: West Gym and East Lower Field (reservation only), and table tennis (no official public table found). Campus tennis courts are tennis only, so pickleball points to the city's Derby Park.

## Tested, and not

`pickup-backend/test.py` runs 99 checks on a real PostgreSQL 16: who can do what, 20 people racing for one spot, reports, blocks, limits and deletion. `tests/pickup.test.mjs` covers the page. **Not tested:** a real Supabase project, real Google sign-in, and real students.
