# V37: what was asked, what's done, what isn't

Start here if you're continuing this work. Rollback: branch `before-v37` and the `last-good` tag.

## Photos
- Before: 142. Now: **444**. New: **302**, all from Flickr and Wikimedia Commons under CC0, public domain, CC BY or CC BY-SA. 137 are people at work outside UCSC (`c-` names, labeled).
- Of the 23 places with no photo: 1 has one now (Dead Central), 12 link to real photos on the owner's page, 10 have neither. Sorted in `PHOTO-CLASSIFICATION.md`; shot list and walk in `PHOTO-ASSIGNMENTS.md`.
- Adding one: `python3 scripts/photos.py add`, `build`, then `node scripts/photo-library.mjs`.
- Each photo has two sizes, width and height set, and loads when it's close to the screen. A photo that fails disappears with its frame.
- Repo growth: `photos/` went from 24 MB to 56 MB. That's about 0.1 MB a photo. GitHub Pages allows 1 GB, so the limit is far off. Nothing costs money.

## Dreams
- All 93 have ten researched parts: see `DREAM-MATRIX.md` (made by a script, checked by a test).
- Text is in `real.js`. Projects and skills are in `deep.js`. Clubs are a hand-picked list at the end of `real.js`.
- Pay: 62 from BLS. 31 have none, either because they're goals and not jobs, or BLS has no honest match.
- Where the links came from: 181 outside sites. 161 answered a request. About 20 didn't answer an automated check and may just block it: aas, aes2, aiga, apha, aza, blender, blcklst, cchicertification, cpr.heart, gdconf, globalgamejam, candid, merlin, owasp, pmi, todaysmilitary, seocareer, socialworkers, picoctf. Open them by hand.
- Not done: nobody who works in any of these fields has read them.

## The ten signature experiences
| Asked | Where | State |
|---|---|---|
| Cheat code, 40+ | `#cheat` | 44 |
| Build something | `#build` | 22 plans, saved on the phone |
| Learn anything, about 27 | `#learn` | 29 |
| Show me what's possible, roulette | `#possible`, `#spin` | Done |
| Find your crew | `#crew` | Goals, clubs, opening lines. **No board where students post.** Design below |
| Opportunity radar | `#radar` | Confirmed dates apart from past patterns |
| A day in their life | `#try` | All 93 |
| First $1,000 | `#first1000` | 14 ways, price helper, private tracker |
| Letters from older Slugs | `#older` | **Closed.** No letters exist, none made up |
| Your life at UCSC | `#mylife` | Private. Download, print, delete |

They live inside Explore. None of them is a new button on the Home sign.

### Before a crew board or letters can open
UCSC sign-in or another real check, a person who reads every post before it shows, a report button with a same-day answer, blocking, no exact location or phone numbers, posts that expire in 30 days, and a named adult or office that owns it. Needs a server and money, so it needs BK's yes.

## Home
Four more photo sections: what you already have, go stand here, for you, and more varied dreams. They change by day. "For you" only uses dreams and saves picked on that phone, says why, and turns off in Settings. Phone height went from about 4,200 to 6,100 pixels.

## Search
Exact asks go to the new pages (`sig` in `features.js`), only after the crisis check. Words the app has never seen get "I don't have a page on that."

## Still open
- 10 places with no photo and no gallery.
- No student has tested any of this. No professional has reviewed the career, money or health text.
- Accessibility is unconfirmed for most hidden places, and the pages say so.
- Black Academy dates still need a UCSC sign-in to confirm.
- Older pages were scanned for stiff words, not re-read line by line.

## Checked before and after going live
- Preflight passed on a clean copy, then all GitHub jobs: three test groups, build, iPhone, iPad and Mac Safari's engine, Firefox, deploy, live check. Run 53250905680. The live `build.json` said commit 80d211c, read from outside GitHub.
- 104 accessibility views of 26 pages (phone, dark phone, small phone, desktop): 0 problems from axe. One page was too wide on a small phone and was fixed.
- A script opened 938 links from the new pages. Six were dead and were fixed.
- Two ceilings in the tests went up on purpose: Home (10 sections, 58 links) and Explore (38 links), because the spec asked for more on both. The reason is written next to each.
- Speed on a slowed-down phone, before and after: Home 1.30 s and 1.31 s. A dream opened straight from a link 5.4 s and 5.9 s. Explore opened straight from a link 6.8 s and 5.4 s. First Home visit 917 KB and 955 KB. Lab numbers, three runs each.
- The 1,792 simulated situations from V36 were **not** rerun.
- The private preview carries the new photos in three packs (small size only). The live site has the real files.
