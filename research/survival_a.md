# survival_a — verification notes (checked 2026-12-26)

27 situations in survival_a.json (Food 8, Health 7, Money 1, Medication 5, Mental health 6). All sources are ucsc.edu, county .gov/.org official, or the provider's own site.

## Cantú Center "24/7 pantry" — what official pages actually say
- CONFIRMED with nuance. queer.ucsc.edu/about-us/services.html: the **Outdoor Food and Personal Care Pantry**, "just outside the Cantú Center's main entrance," is "open around the clock, every day of the year" and "remains stocked throughout the year, including breaks, holidays, and summer." No eligibility stated for the outdoor pantry.
- The **indoor** Cantú Food Pantry & Kitchen is "open to all UCSC students" but available only "during regular Cantú Center hours" — those hours are not published on the page.
- news.ucsc.edu (Feb 2026) says Cantú is "one of the few food resources on the campus accessible 24 hours a day," located behind Merrill and Crown next to KZSC; phone (831) 459-2468.
- Stock is not guaranteed; the app should say "may be stocked."

## Could not verify / gaps
- Hours not published: Cantú building/indoor pantry, Terry Freitas Commons (Instagram only), Ethnic Resource Center pantry, Women's Center pantry, Family Student Housing pantry, SHOP Narcan pick-up hours, UCSC Pharmacy hours (page widget shows "Loading…"), individual Student Health Center department hours (only "lobby opens 8:15 a.m., Thu 9:30 a.m.; closed weekends/holidays"), Financial Aid office hours, Title IX office hours/location, Let's Talk times (CAPS Calendar only), CMCT/Monarch/211 cost.
- Basic Needs off-campus page lists **211 Bay Area** (211bayarea.org), but 211 Bay Area's own page does not list Santa Cruz County. We used **211 Santa Cruz County** (211santacruzcounty.org: dial 211 or 831-713-4111; text ZIP to 211211). Its hours and cost aren't stated.
- "Slug Support grocery help": not a named program. Dean of Students "Getting Started" says students can get meal swipes or a grocery gift card up to twice per academic year; gift cards via the crisis line (831) 459-7003 (Mon–Fri 11–5). Basic Needs on-campus page says swipes "up to twice a year."
- Basic Needs contact page shows basicneeds@ucsc.edu but its mailto link reads "basicnds@ucsc.edu" — likely a typo; email not used in the JSON.
- CruzCare: confirmed as a $135/quarter option for students who waived UC SHIP, covering acute illness/injury visits, some in-house labs and all in-house X-rays at the SHC. Not covered: chronic care, phone/Zoom visits, prescriptions/OTC, immunizations, physicals, off-campus care.
- Non-SHIP SHC cost: fee page (revised 10-9-2025) lists same-day office visits at $132.68–$513.76 without SHIP; $0 with CruzCare. Phone/Zoom $78.75–$183.75 without SHIP.
- Nurse advice line confirmed: (831) 459-2591, 24/7 incl. evenings, weekends, holidays. Cost not stated (cost left null).
- Pharmacy: prescriptions only for UC SHIP; OTC open to all; EC available without prescription (price not listed). Naloxone is NOT mentioned on the pharmacy page; it IS in the 24/7 health kiosks (Quarry Plaza, Cowell SHC entrance; McHenry lobby during library hours) and free via SHOP (page states both "one kit per person" and "limit of 2").
- After-hours pharmacies: UCSC's after-hours page lists Safeway Mission St, Westside, CVS and Soquel Ave Walgreens phone numbers only, with no hours. No 24-hour pharmacy confirmed.
- Off-campus free meals: the only official schedule found (county HPHP Community Meal Schedule PDF) is dated 7/1/2017, so specific meal sites were NOT included; app routes to 211 and Second Harvest (food line 831-662-0991, hours not stated; Food Locator Map).
- CalFresh expedited (3-day) benefits: could not confirm on an official CDSS/county page fetched; not claimed.
- County clinics: phone numbers per site not published; used the HSA main line (831) 454-4100. Sliding fee terms not readable. MediCruz requires residency, income 139–160% FPL and referral.
- Dental: no UCSC page on emergency dental for non-SHIP students. Dientes serves Medi-Cal/uninsured; closed Dec 24–Jan 3 (patients of record: call/text 831-203-7075). Campus Optometry "temporarily closed," reopening anticipated 2027. No official low-cost vision option for uninsured students found.
- Sexual assault forensic exam location not confirmed; Basic Needs health page lists Monarch (888) 900-4232 for "sexual assault forensic exams." CARE page doesn't mention exams. CARE closures listed only through Nov 2026; assumed closed on campus closures per page.
- Walnut Avenue hotline (866) 269-2559: hours not stated (not claimed 24/7).
- CMCT is "closed during UCSC campus closures"; whether Dec 24–Jan 3 counts is not stated explicitly.
- CARE office's expanded name not taken from an official page; JSON uses "CARE (UCSC confidential advocacy office)".

## Break closures (winter 2026–27)
- Student Health Center, CAPS (office), Slug Support/Dean of Students: closed Dec 24, 2026–Jan 3, 2027. CAPS 24/7 line and nurse line stay open.
- Pantries closed for winter break; reopen: Cowell Coffee Shop Thu Jan 7, Produce Pop-Up Fri Jan 8, Redwood Free Market Mon Jan 11 (2027).
- Let's Talk pauses during holidays, breaks and finals week.
