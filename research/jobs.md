# Find a Job — research notes (checked 2026-12-26)

Only public pages were read. No Handshake logged-in pages were opened. careers/financialaid hosts are blocked from the shell, so pages were read through WebFetch, and some came from cached copies dated Oct–Dec 2026.

## Exclusions (by design)
- No job openings, pay rates, hiring status, job IDs or application dates. The Housing RA page lists specific Handshake job IDs and 2026–27 dates; these were left out. Link the page.
- No specific minimum wage. No official UCSC page found that publishes a student rate. The UC Fair Wage FAQ doesn't mention students.
- CUIP scholarship dollar amount left out of jobs.json. The page says "up to $5,500", so add it only if you want to show it.

## Caveats / confidence
- **careers.ucsc.edu was redesigned.** New paths are /jobs/, /toolkit/ and /events/. Older /student/... pages still load but may be stale. The LAEP URL is old-style and undated, so recheck it.
- **Handshake filter URLs:** only the work-study postings URL (app.joinhandshake.com/...job.work_study=true) and the events URLs are published by UCSC. No official on-campus or part-time parameter exists. Don't invent one: show filter names as text and link /job-search/.
- **Work-study details conflict.** The current onboarding page says aid pays 75%. An undated employer FAQ (financialaid.ucsc.edu/federal-work-study/work-study-faq.html) says 60/40 and a 15 hrs/week academic-year limit (40 during breaks). Because it looks outdated, the 15-hour limit is NOT in rules. The <20 hrs/week guidance is from a 2020 Career Success PDF.
- **Recreation:** recreation.ucsc.edu/aquatics/employment.html is an older page (lifeguards). opers.ucsc.edu redirects to goslugs.com, which has no student employment page. Treat this as low confidence.
- **TAPS:** taps.ucsc.edu/about/careers and transportation.ucsc.edu/about-taps/careers list staff driver jobs only. Safe Ride is "staffed by student operators" (saferide page), but no hiring page was found.
- **Library:** no student-specific page. The library guide says student jobs go on Handshake.
- **Career Success peer team:** careers.ucsc.edu/about/join-student-peers.html uses the retired ER System (ER #5352), so it is not linked. The current team page lists a Student Employment Coordinator.
- **Bay Tree Store:** no jobs page found on slugstore.ucsc.edu. The entry points to Handshake.
- **Writing Center:** Writing Mentors must be graduate students.
- **LSS:** the current page lists Group Tutor, Peer Success Coach and Student Office Assistant. SI Leader isn't listed (old lss.ucsc.edu pages mention SI).
- **Arboretum:** the education page describes a year-round student worker program but gives no apply steps.
- Not verified, possible additions: Summer Session jobs (summer.ucsc.edu/about/work.html), Catering (catering.ucsc.edu/student-employment/), college-specific job pages (e.g., collegeten.ucsc.edu/cocurricular/jobs/new-jobs.html).

## Handshake integration
- Terms of service (joinhandshake.com/tos): Handshake "does not permit third parties to bulk collect student data, employer data, job descriptions". Its terms prohibit "collecting content through crawling, scraping, or caching of user profiles without our express consent". No restriction on linking was found.
- The EDU API (support article 31061076506391) is beta, read-only and institution-scoped. Access comes through Handshake Support, the developer portal and a relationship manager. It is not available to student developers.
- Recommendation: deep-link only (login, /job-search/, the work-study URL, events URLs, /appointments). Add the saved-search/alert how-to from Handshake support article 218693388.
