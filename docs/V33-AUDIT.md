# V33 audit: what was weak, and what happened

Looked at as 15 different students: first-year, transfer, commuter, working 25 hours, parent, international, undocumented, disabled, first-gen, undecided, arts, science, behind on grades, about to graduate, and someone who never opens apps like this. **These are imagined walks through the real site, not real students.** Nobody has tested v33 yet except software.

## Weaknesses, worst first

| # | What was weak | Who it hurt | Now |
|---|---|---|---|
| 1 | "I don't know what to do with my life anymore, I want it to end" opened a career page | Anyone in danger | Fixed. Opens crisis lines. The word "with my" was switching the check off |
| 2 | Usage counts (off today) could have included pages about savings, transfers or starting over if turned on later | Everyone | Fixed. Those pages can never be counted |
| 2b | The tour could open on top of emergency help if someone tapped both within half a second | Anyone in a hurry | Fixed and tested on a slowed-down machine |
| 2c | A stuck test run on GitHub could hold up every update for hours. One had been stuck almost two hours | Everyone | Fixed. 12-minute limit |
| 3 | Three separate "what should I do" pages that disagreed | First-year, undecided | One: "What would you do if you were me?" Old links still work |
| 4 | "What am I missing?" was a quiz with the same answers for most people | Everyone | One feed, a reason on each line, never repeats after you answer |
| 5 | Career advice came by field, so 75 majors shared about 18 versions | Arts, humanities, combined majors | Every major has its own titles, first dollar, projects and start from nothing |
| 6 | "Get experience" with no way to get the first one | First-gen | Fixed, per major |
| 7 | Networking advice assumed you had someone to ask | First-gen, transfer | 15 steps, in order, with messages |
| 8 | No plan for what ends when you graduate | Seniors | Twelve months before through the first year after |
| 9 | No view across years | Transfer, part-time, behind | Timeline with five paths |
| 10 | Savings were estimates | Everyone | Only money you say you really saved is counted |
| 11 | Nothing said plainly which entries need attention | Whoever runs this | One list of 857 entries on `status.html` and in FRESHNESS.md |
| 12 | Old information was recommended as strongly as new | Everyone | It drops in the feed after 180 days and again after 270 |
| 13 | Search misses had nowhere to go | Everyone | "Not what you meant?" writes a note. The search stays out unless you add it |
| 14 | Academic notice and disqualification had no plan | Behind on grades | Added from the official rules |
| 15 | Feed reasons didn't match some links (a shuttle described as volunteering) | Everyone | Fixed six. Caught by reading all of them |
| 16 | Home didn't answer "what might I be missing?" | New visitors | Third question on Home |
| 17 | Explore led with two pages that did nearly the same thing | Everyone | Merged into "If you were me" |
| 18 | UC's rent estimate for your own room was missing | Renters | Added next to UCSC's listing averages |
| 19 | Cosigner, uneven rooms, cheap rooms: search gave food or jobs | Renters | Fixed |
| 20 | "My roommates and I don't click" gave only conflict help | Lonely students | Sends you to people first |
| 21 | Google files after graduation: the site had the old rule | Seniors | Fixed |
| 22 | Advice submissions had no written rules for checking | Future maintainers | MODERATION.md, and a second form that's ready but off |
| 23 | A dead Humanities link | Humanities | Fixed |
| 24 | Jargon in case-manager answers | First-gen | Plain words |
| 25 | On small phones the slug sat on a link in My UCSC | Everyone | Fixed |
| 26 | Nobody in any field has reviewed the career pages | Every major | **Open. Needs people** |
| 27 | 23 hidden places have no photo | Everyone | **Open. Needs you with a phone, or permission** |
| 28 | 26 sources can't be opened by a robot | Everyone | **Open. Marked on the site. Needs a person once** |
| 29 | Deadlines for the next round aren't out for many programs | Applicants | **Open on purpose. No guessed dates** |
| 30 | No real student has been timed using it | Everyone | **Open. Test kit ready** |
| 31 | Most majors have no alumni story | Arts, sciences | **Open. Two added. Only public UC stories are used** |
| 32 | Search understands rules, not meaning. About 1 in 4 unseen questions still miss | People who phrase things their own way | **Open. 75% on unseen questions, up from 72%** |
| 33 | Nobody from CAPS, the DRC, Financial Aid or Housing has read the serious pages | Students in hard spots | **Open. Ask before a wide launch** |
| 34 | No way to hear back from students | You | **Open. Forms are ready, off until you connect them** |

## Where I'd push back on the plan
- **More features won't fix the biggest risk.** There are 139 now and no real student has been watched using any of them.
- **A bigger list isn't a better career page.** Majors already have 40+ resources. What they lack is one person from the field saying what's wrong.
- **Student submissions before somebody agrees to read them would make this worse,** not better.

## Ten ideas that came from evidence, and what was built
1. First-gen students do fewer internships and less networking → steps that start from zero contacts. **Built**
2. Many don't know career help exists → it shows up in the feed with a reason. **Built**
3. Most surveyed students had no internship → what to do instead, per major. **Built**
4. Graduates' biggest regrets are connections and experience, not grades → the timeline puts people before polish. **Built**
5. Housing is guaranteed only at the start → the search calendar begins five months early. **Built earlier, kept**
6. Things end quietly after graduation → a list with the dates. **Built**
7. Knowing isn't doing → every feed item opens a first step, not a page about it. **Built**
8. People hide that they're struggling → softer phrases reach help, and nothing is saved. **Built and tested on 64 phrases**
9. Advice assumes free time → the plan changes at 18+ hours of work. **Built**
10. Trust breaks on one wrong fact → old entries sink and say so. **Built**

Sources are in RESEARCH-V32.md and the v33 report.

## Hosting, honestly
- Measured in a test browser: a first visit downloads about 680 KB and shows its main content in 1.8 seconds on fast 4G, 5.1 on a slow connection.
- GitHub Pages has a soft limit of 100 GB a month. On paper that's roughly 140,000 first visits. **That's arithmetic, not a test.**
- No load test was run on the live site. It's plain files on GitHub's network, so the first thing to fail would be the monthly limit, not speed.
- No accounts, no database, no cost.

## Ready for more students?
For about 10 to 30 people you invite: yes. For the whole campus: not yet. First do the five-minute test with five people, get one reader each from CAPS or Slug Support, Financial Aid and Career Success, and connect the feedback form.
