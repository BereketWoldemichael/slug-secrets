# Audit part 2 — notes (checked 2026-12-27)

Scope: 57 entries in resources_part2.json + 11 entries in hours_current.json → audit_part2.json (68 rows: 11 ok, 56 update, 1 unverifiable, 0 remove).
Method: Bash had no network access to these hosts (the proxy blocked them), so I read every page with WebFetch. Some WebFetch answers come from cached copies; their retrieval dates are noted where given.

## High-priority fixes (wrong or misleading now)
- **jobs**: the app says work-study jobs "often post before fall". The official page says they are NOT posted in summer and open by the start of fall.
- **vr**: both HTC Vive kits are "temporarily unavailable" and VizLab reservations show "temporarily unavailable". The old VizLab guide is hidden. Consider hiding this card.
- **gamelab**: the old guide (guides.library.ucsc.edu/videogames) no longer has game info. The catalog says 2,000+ games and 30 consoles (the app says 1,000+ and 40). I couldn't confirm the 2-week take-home loans or station keys.
- **fafsa**: no official page says "most scholarships are automatic from FAFSA". The catalog says students are automatically considered (based on the UC application, or on GPA and need for continuing students).
- **nocost/health**: the immunizations page doesn't confirm free flu/COVID shots, so I removed that claim.
- **home**: the San Jose airport shuttle pilot ran only on Dec 11 and Dec 14, 2026. Both dates have passed.
- **citris**: the official minimums ($500 and $200) weren't found. The tech-project deadline (Nov 15, 2026) has passed.
- **projfund**: the only deadline listed is Nov 6, 2026, which has passed. "Once a quarter" is not stated.
- **cuip**: it's a scholarship of up to $5,500 that depends on room in your aid package, not wages.
- **lick**: the page says Lick is part of UC Observatories (not "UCSC runs it"). The telescopes are portable, not historic.
- **ucdc**: the $1,000 is UCDC's SUIP scholarship (ucdc.edu), not stated on the UCSC page. I dropped the Gilman mention.
- **stranding**: the CAMINO listing is for summer 2025 (past). A spring training is required.
- **empire**: the source doesn't mention CNR internships or Welcome Week hikes.
- **bridges**: tide pool tours run March–July only.
- **zipcar**: the fee waiver was a fall-2025 promo through Nov 15, 2025 (news.ucsc.edu/2025/09/fall-2025-transportation-update/). The TAPS page lists rates from $10.50/hr.

## Hours file
- CAPS: "press 3 after hours" isn't on the official page. The line is 24/7.
- Safe Ride: the hiatus is Dec 11, 2026–**Jan 2**, 2027. The app has Jan 3.
- Basic Needs line: the Dec 24–Jan 3 closure isn't on the official page.
- Music practice rooms: there's no official source for 7am–midnight. The FAQ only covers priority and sign-ups → unverifiable.
- Arboretum: the page's closure list is stale (2024: Dec 24–Jan 2). The 2026 closures aren't posted.
- Farm: casfs.ucsc.edu is blocked/redirects. The current site is agroecology.ucsc.edu. Hours 8am–6pm confirmed.
- Boating: not strictly members-only (guests allowed for a fee).

## Couldn't read
- campusrec.ucsc.edu/FacilityOccupancy (robots-disallowed for automated fetch). The link itself is confirmed on the hours page.
- The goslugs facility-hours page shows "Loading schedule…" (JS-rendered), so I couldn't verify its hours text.

## Suggested aging flags
Recheck dated items each quarter: home (airport pilot), citris, projfund, slug48, upick, stranding, younger (summer dates), lick (2026 prices), cuip (Jan–Feb 2027), niebanck (Mar 15, 2027), fafsa (Mar 2, 2027), popup/saferide/loop (break schedules).
