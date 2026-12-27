# Class Connect — official UCSC course data sources
Researched 2026-12-26. Current catalog = 2026–27 UCSC General Catalog (SmartCatalogIQ) at catalog.ucsc.edu.

Files in this folder:
- subjects.json — 87 subjects from https://catalog.ucsc.edu/en/current/general-catalog/courses/ (valid JSON)
- courses.json — 249 seed courses (valid JSON), fields: code, title, dept, credits, ge[], desc (own summary ≤25 words), url, checked
- raw/courses_raw.txt — the pipe-delimited source rows courses.json was built from

## How the data was gathered (read this)
- This sandbox's proxy blocks catalog.ucsc.edu and pisa.ucsc.edu for curl, so pages were read with a web-fetch tool that returns
  extracted text, not raw HTML/JSON. Codes, titles, credits and GE were read from each subject page in the current catalog.
- Spot-checked against individual course pages: CSE 20 (5, MF), MATH 19A (5, MF), PSYC 1 (5, PE-H), CSE 142 (5, C1), LING 101 (5, MF) — all matched.
- Treat GE codes as "very likely right"; the GitHub Action should overwrite them from the live pages.
- Left out on purpose: ENVS 100 / ENVS 100L (credits read back looked swapped: 3 and 5); courses not in 2026–27 catalog:
  CHEM 1A/1B/1C (general chem is now CHEM 3A/3B/3C), BIOL 21A, AM 15A/15B, PSYC 60/65/75/101/140, ECON 11A/11B, WRIT 20/27/63,
  HIS 1/2/30, POLI 65/80/104, ART 10G–10K/20A–20C/80A, MUSC 1A/4, PHYS 1/101A, ANTH 4, EART 65 (now EART 66), BIOE 20L/80/110.
- Oddities that ARE in the catalog: CSE 142 lists GE "C1"; WRIT 2 lists "C"; PHYS 5N is titled "Introduction to Physics Laboratory III".

## 1. Catalog URL patterns
- Subject list page: https://catalog.ucsc.edu/en/current/general-catalog/courses/
- Subject page (all courses, with title, description, credits, GE): https://catalog.ucsc.edu/en/current/general-catalog/courses/<subject-slug>/
  e.g. https://catalog.ucsc.edu/en/current/general-catalog/courses/cse-computer-science-and-engineering/
- Course page: https://catalog.ucsc.edu/en/current/general-catalog/courses/<subject-slug>/<lower-division|upper-division|graduate>/<code lowercased, space→hyphen>
  Level folder: number < 100 → lower-division; 100–199 → upper-division; 200+ → graduate.
- Three verified examples (all load, 2026–27 catalog):
  - https://catalog.ucsc.edu/en/current/general-catalog/courses/cse-computer-science-and-engineering/lower-division/cse-20
  - https://catalog.ucsc.edu/en/current/general-catalog/courses/math-mathematics/lower-division/math-19a
  - https://catalog.ucsc.edu/en/current/general-catalog/courses/psyc-psychology/lower-division/psyc-1
- Course page contents: heading "<CODE> <Title>", description paragraph, "Requirements" (Prerequisite(s)), "Credits", "General Education Code".
  It does NOT show quarters offered or instructors.
- Older/future catalogs: replace "current" with e.g. "2025-2026"; a "27-28 Catalog Draft" also exists (/2027-2028-DRAFT-Only/27-28-Catalog-Draft).

## 2. SmartCatalog JSON endpoints (seen in page source)
Base: https://catalog.ucsc.edu/Institutions/University-of-California-Santa-Cruz/json/
- catalogs.json → JSON array of {"id" (UUID), "title", "url"}.
  Current: {"title":"2026-2027 UCSC General Catalog","url":"/current/General-Catalog","id":"D56383D3-4B83-4E80-9AE7-03BC644ACE3A"}.
- current/General-Catalog.json (~786 KB) → navigation tree only. Every node: {"Path","Name","Children":[...]} (Children only on branches).
  Root Path "/current/General-Catalog". Top-level children include Welcome…, Introducing UC Santa Cruz, Academic Programs,
  Academic Units, Courses.
  - Subject node: Path "/current/General-Catalog/Courses/CSE-Computer-Science-and-Engineering", Name "CSE-Computer Science and Engineering"
    (Name = "<CODE>-<Subject name>").
  - Its children: ".../Lower-Division", ".../Upper-Division", ".../Graduate" (Name "Lower-Division" etc.).
  - Course node: Path ".../CSE-Computer-Science-and-Engineering/Lower-Division/CSE-20", Name "CSE 20".
  - Page URL from a Path: "https://catalog.ucsc.edu/en" + Path.lower().
  - The tree has NO title, credits, description or GE. Get those from the subject page (one request per subject, ~87 requests)
    or each course page.
- current/General-Catalog-local.json — referenced in page source, but it returned a client error when fetched; don't rely on it.
- Search: https://searchproxy.smartcatalogiq.com/search (site search proxy; not documented).

### Suggested GitHub Action flow (catalog)
1. GET General-Catalog.json → walk Children of the "Courses" node → subjects (code/name from Name, split at first "-") and course nodes (code from Name).
2. For each subject, GET the subject page HTML (en + Path.lower()) and parse each course block: heading "<CODE> <Title>",
   description, "Credits" value, "General Education Code" value. (HTML class names were not visible through the fetch tool; inspect once in a browser.)
3. Rate-limit (≥1 s between requests, run weekly), set a descriptive User-Agent, store `checked` date, diff against the previous run.

## 3. Live class schedule — pisa.ucsc.edu class search
- Page: https://pisa.ucsc.edu/class_search/ — public, no login needed to search (the form and results load without signing in).
- Search request: POST https://pisa.ucsc.edu/class_search/index.php, form-encoded (application/x-www-form-urlencoded).
  Field names (from open-source scrapers, e.g. prapooskur/SlugCourses backend/scraper.py; also used by zllovesuki/ucsc, SlugScheduler):
  - action=results
  - binds[:term]=<term code, e.g. 2270>
  - binds[:reg_status]=all  (the form also has "Open Classes"; its value was not confirmed — check once in browser dev tools)
  - binds[:subject]=CSE  ("" = all subjects)
  - binds[:catalog_nbr_op]= "=" (is exactly; the form also offers contains, <=, >=) and binds[:catalog_nbr]=20
  - binds[:title]=<keyword>
  - binds[:instr_name_op]= "=" (exactly; also contains / begins with) and binds[:instructor]=<last name>
  - binds[:ge]=<GE code, e.g. MF>
  - binds[:crse_units_op], binds[:crse_units_from], binds[:crse_units_to], binds[:crse_units_exact]
  - binds[:day], binds[:times], binds[:acad_career]
  - binds[:asynch]=A, binds[:hybrid]=H, binds[:synch]=S, binds[:person]=P  (instruction modes; all on by default)
  - rec_start=0, rec_dur=<page size; SlugCourses uses 2000 to get everything in one response>
- Results: HTML. Each section is a ".panel.panel-default.row" block: first <a> = "CSE 20 - 01  Title" plus link to the class detail page,
  ".col-xs-6" cells hold class number, instructor, location, day/time, enrolled/capacity; status text in "h2 .sr-only".
- Term list (official JSON, public): GET https://my.ucsc.edu/PSIGW/RESTListeningConnector/PSFT_CSPRD/SCX_CLASS_TERMS.v1
  → {"terms":[{"code","description","default"}]}. On 2026-12-26 it returned:
  2270 2027 Winter Quarter (default Y), 2268 2026 Fall, 2264 2026 Summer, 2262 2026 Spring, 2260 2026 Winter, 2258 2025 Fall,
  2254 2025 Summer, 2252 2025 Spring.
- Term code rule (fits every code above): "2" + last two digits of year + quarter digit, where Winter=0, Spring=2, Summer=4, Fall=8.
  - Winter 2027 = 2270 (confirmed live)
  - Spring 2027 = 2272 (worked out from the rule; not in the terms list yet — read SCX_CLASS_TERMS instead of hard-coding)
  - Summer 2027 = 2274, Fall 2027 = 2278 (worked out from the rule)
- Class detail JSON (used by SlugCourses): GET https://my.ucsc.edu/PSIGW/RESTListeningConnector/PSFT_CSPRD/SCX_CLASS_DETAIL.v1/<term>/<class_nbr>
  (fields seen in that code: primary_section, notes). Not tested here.
- Instructor data: only per-section names in class search / class detail (e.g. "Smith,J."). No official public instructor directory feed found.
  Don't build public instructor profiles or ratings; show the name only as listed for that section.
- Rules on automated access: pisa.ucsc.edu/robots.txt could not be retrieved (client error); no terms-of-use notice on the search page.
  UC/UCSC computing-use policies still apply. Recommendation: GitHub Action runs at most daily/weekly, one subject at a time with
  delays, caches results, sends a clear User-Agent with a contact address, and never logs in or touches MyUCSC student pages.
  Consider emailing the Registrar for permission or an official feed before launch.

## Data rules for the app
- Course facts (code/title/credits/GE/description link) come only from the catalog; schedule facts (term, instructor, times) only from pisa.
- Show "checked" dates and link out to the official page for every course.
- Schedule data is per-quarter: archive it when the term ends.
