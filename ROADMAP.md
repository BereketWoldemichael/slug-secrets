# Roadmap

Rule for everything here: if we can't get reliable information, we don't fake it.

## Live now (v3)

- Today page: plain-language search, quick actions, "usually open now," deadlines, saved items, daily picks
- Free Money Finder with application tracker; deadlines with calendar links
- Build My Quarter, roadmaps, bucket list with badges, student tools, My Wrapped
- Find Your People, I'm Bored, date and weekend planner
- Step-by-step Help with crisis lines
- Share links for every secret and tool; installable phone app (after deploy)

## Built, turns on after deploy

| Feature | What turns it on |
| --- | --- |
| Free food radar and "happening this week" | the events workflow (official events calendar feed). See docs/MAINTENANCE.md |
| Suggest a secret and Report outdated info | GitHub issue forms, once `repoUrl` is set |

## Next

- Ask UCSC Communications for permission to use the events feed, then turn it on
- Launch to orientation leaders, college programs, EOP and club leaders
- Collect corrections and ship fixes weekly

## Exploring (needs research or permission first)

| Idea | Candidate source | Status |
| --- | --- | --- |
| Library and study room hours | The library's LibCal system (calendar.library.ucsc.edu) | Check for a public hours feed and permitted use |
| Dining hall menus and hours | UCSC Dining's published menus | Student apps already show menus; check terms and link to them first |
| Campus resource map | Verified building locations | Start with buildings named in resource entries |
| Study spot finder | spaces.ucsc.edu room details | Only list attributes (outlets, whiteboards, quiet) the source states |
| Live shuttle info | TAPS uses the flexigo app | Link to flexigo; no public feed confirmed |
| Weather-aware "I'm bored" | A free weather API | Optional; works fine without it |
