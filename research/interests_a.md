# interests_a — exclusions and caveats (checked 2026-12-26)

Data file: `interests_a.json` (10 interests, validated with `json.load`).

## Left out (could not confirm on an official ucsc.edu page)
- **Hummingbird HPC cluster**: ITS lists only faculty and researchers as eligible, and instructional use is unsupported. Undergraduate access isn't confirmed.
- **Campus AI tools (Gemini, NotebookLM)**: the Feb 2026 licenses were for staff only, and student access was still under Academic Senate consultation (mentioned in the AI notes).
- **Creative Technologies equipment loans**: for declared CT majors only.
- **Music undergraduate scholarships**: the need-based award closed Oct 9, 2026 and gives priority to Music majors/minors, the incoming-student award is closed, and the continuing-student award needs a nomination. No amounts are published.
- **Arts Research Institute grants**: undergraduate eligibility and amounts weren't on the pages I read.
- **SOFA / student-organization funding**: the official page redirected and I didn't verify it.
- **"Student Media" equipment** (mentioned by FDM): I didn't find an official page.
- **CruzHacks, UCSC Startup Club, SCEE, Slugbotics**: these are student-run. They're named only where an official page names them, and none are listed as offices.
- **BME 188A/B (iGEM)**: the catalog page failed to load.
- **goslugs.com pages** (Sport Clubs list, FitLife, Adventure Rec, membership prices): not on ucsc.edu. Facts about these come from catalog.ucsc.edu or recreation.ucsc.edu instead.
- **FitLife/personal training prices, student fitness membership price, PE course fees, Sport Club dues**: not published on ucsc.edu pages.
- **Funding for sports and fitness**: none found, so those arrays are empty.
- **Library Audio Production Studio, DSC equipment, Music practice rooms, FDM/Art checkout, LSS tutoring, Undergraduate Research Database**: no cost is published, so `cost` is `null`. The DSC page says there's "no overdue fee," and that's recorded.

## Caveats to show in the UI
- **Restricted funding**: Arts Dean's Fund (Arts majors), Irwin Project Grants (Art majors), Porter funds (Porter students) and Research Pathways Fellow (nominated student leads). Each restriction is in the item's name.
- **Intramural fees** ($20 per quarter, $54 per year): the recreation.ucsc.edu page has no visible update date.
- **Undergraduate Research contact**: the page shows undergradresearch@ucsc.edu, but its mailto link goes to ur_hnrs@ucsc.edu. The JSON uses the displayed address.
- **SlugTank**: the $1,000 prize figure is from the 2026 event (Feb 20, 2026). The 2027 event isn't confirmed.
- **CIED certificate**: still a pilot (2025-26 and 2026-27).
- **Art photo checkout contact (jackfoto@ucsc.edu)**: the page names a staff member. The JSON keeps only the email.
- **Course access**: "open to all" means the catalog page lists no prerequisite or restriction. Seats and instructor policies can still limit enrollment.
- **Older cached pages**: some were retrieved from stored copies dated Oct–Dec 2026. Recheck deadlines before publishing.
