# Will this survive without its maker?

## Every feature, by how much care it needs

| Kind | Features |
|---|---|
| **Evergreen** (works for years) | Calculators (GPA, raise my GPA, final, rent, budget, paycheck), walking times, My Day, College Journey, trackers, Adventure Passport, history, dictionary, copy-ready messages, first-time guides, If I were you, search |
| **Updates itself** | Quarter dates and deadlines (through spring 2031), menus, library hours, weather, events, alerts, parking rule changes, link checks, expiring offers |
| **A person looks sometimes** | Resources, perks, funding, opportunities, survival guides, rights, hours, Slug Points prices, campus map, parking rates |
| **Needs constant moderation: off** | Class Discord links, student advice, student stories |
| **Too costly to run alone: kept out** | Slug Pickup (accounts, safety reports, moderation). Stays in a separate preview, switched off. |

## What was simulated

The site was opened with the clock set ahead, live data left stale, and nobody updating it.

| Time | What happens |
|---|---|
| 6 months | Fine. Labels appear on facts older than 180 days. Passed dates remove themselves. |
| 1 year | Quarter dates are right. Drop dates say "approx." unless the Registrar feed filled them in. Meal prices say they're last year's. |
| 13 months | A notice appears on Home and What's Open: nobody has re-checked this in a while, trust the official page. |
| 2 years | Same. Some links will have moved. They're listed on `status.html`. |
| 5 years | After spring 2031 the calendar runs out. Deadline answers send students to the academic calendar. Calculators, guides and crisis numbers still work, but unverified numbers are the biggest risk. |

**Broken before this work, fixed now:** from October 2027 the site would have said "campus is on break" during a quarter, "Safe Ride may not be running" while it was, and "Build my Fall 2027" forever.

The test suite also passes with the clock set to July 2027, January 2028 and November 2031, so an old test can't quietly block the robots from deploying.

## Cost

$0 a year. GitHub Pages and Actions are free for public repositories. Map pictures come from OpenStreetMap's free servers, which are for light use. If thousands of students open the map, switch `tileUrl` in `config.js` to a provider with a free tier.

## Time

About 6 to 10 hours a year: 2 hours each August, 1 to 2 hours of re-checking twice a year, and 5 to 15 minutes when an issue opens. This is an estimate, not a measurement.
