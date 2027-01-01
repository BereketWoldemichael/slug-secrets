# V36: what was asked, what's done, what isn't

Rollback point: branch `before-v36` and the `last-good` tag. Pipeline story: `docs/CI-REPORT.md`.

## Design: three directions, one picked
Rendered at 390 and 1280 px for Home, My UCSC and Explore, with the same content in each.
- **A. Field guide** (picked). Photo first, place name under it, then plain words. Big National Park type, no boxes. Readable in any light because words never sit on a photo. Risk: long on phones, so the second and third story sit side by side.
- **B. Trail signs.** Brown wooden signs and a dotted trail. Most UCSC of the three, and heavy and dark when everything is a sign. Kept in one place: the shortcuts on Home.
- **C. Window.** Dark, full-bleed photos with words on top, sideways shelves. Looks like a streaming app, hides the third story off screen, and the words are hard to read on bright photos.

Rules now in use: a photo shows the place in its caption. Never words on a photo. No two sections in a row with the same layout. One gold button per section. 16 px smallest body text, 13 px only for captions.

## Done
Home, My UCSC, Collections, Explore, dreams, #early, #belong, #talk, transfer/before, related resources (19 of them), photo library (`docs/PHOTO-LIBRARY.md`), pipeline.

## Not done, and why
- **No new photos this round.** 142 photos were already here; most weren't being shown. New ones have to come through BK's Mac (this workspace can't reach photo sites) and it was offline. 23 places still have none: labyrinth, deadcentral, speccoll, sesnon, smithgallery, kiebert, moat, takefive, chadwick, haybarn, relearning, wagstaff, holmes, pagesmith, stevlib, baobab, reflection, yogaroom, studio, gamelabp, slugworksp, discgolf, ias.
- Ambition photos are UCSC places where you'd do that thing. No photos of people at work in each career yet.
- "Straight answers" exist for artist, software engineer, filmmaker, doctor, entrepreneur, marine biologist, writer and athlete. The other 85 have a project, skills and a plan.
- Language: everything new and the pages above were rewritten. Older pages were not re-read line by line.
- No student has tested any of it.

## Facts added, read January 1, 2027
- Six resource centers, emails, what they do, open to all students: belong.ucsc.edu/resource-centers/
- AARCC address, hours, phone, AIRC and El Centro phones: UCSC catalog, resource center pages. AARCC mentorship and Black Shop: aarcc.ucsc.edu
- Black Academy: news and housing pages. 2023 dates were September 16 to 20, June 30 deadline. This year's page needs a UCSC sign-in. **Not confirmed.**
- Undocumented Student Services, military-connected support: belong.ucsc.edu/diverse-pathways/. International: issp.ucsc.edu/about/
- No active Ethiopian, Eritrean or African student group confirmed. African Student Union listed in 2019–20.
- UC to UC transfer: UC campus transfer pages. UCEAP needs a UCSC step and a UCEAP step.
- General career advice in `deep.js` is craft advice, not sourced facts, and says nothing about UCSC that isn't in data.js.

## Checked
- 199 automated tests, on GitHub's Node version, on a clean copy. Chrome, iPhone, iPad and Mac Safari's engine, and Firefox before going live. 88 accessibility views (phone, small phone, desktop, dark), 0 problems found by axe.
- 1,792 simulated student situations. First run: 1,590 passed, 42 failed, 160 couldn't run. The 160 were the script still opening the old pop-up and the old My UCSC; it now takes the new steps. Two searches and the tool links were fixed in the app. Rerunning the 202 leaves 25 failures from 12 questions: 1,767 of 1,792. Nothing in the danger group failed. Two of the 12 are nonsense words (zorbing, quidditch robes) that should say "I don't know" and don't. The other ten get a reasonable answer that the old answer key doesn't list.
- Rollback: one practice run, then a real one on the live site (364465b back to 21a1548), then forward again.
- Simulated browsers are not students.
