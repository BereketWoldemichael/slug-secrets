# V38: what was asked, what's done, what isn't

Start here if you're continuing this work. Before this: `V37-PROGRESS.md`. Rollback: branch `before-v38` and the `last-good` tag.

## The slug
- One drawing, in `app.js` (`SL_BODY`, `SL_STALK`, `SL_MAG`). The class names are its joints. Every slug in the app is this drawing. `styles.css` blinks the small ones a few times and stops.
- `slug.js` moves the one on Home. The body is bent by one function (`D`), the eyes hang on springs, and every action is a short list of steps in `A`. Crawling is a real slug step: the head reaches while the tail holds, then they swap, so it never slides.
- It decides what to do every few seconds. It doesn't act while someone types in the search box or reads its bubble. It stops when it's off screen, when the tab is hidden, and after two and a half quiet minutes.
- Sleeps 11 pm to 7 am Santa Cruz time. Umbrella when the National Weather Service data says rain. First visit of a session: it waves.
- `thing()` picks what it says, in rotation, from `BR.HAVE`, live opportunities, `D.wish`, places, facts, deadlines and the weekly advice. It writes nothing of its own except the short opener. It won't repeat until it has said everything. After midnight it also offers someone to talk to.
- Hold still: `ss_still`, the button in its bubble, or Settings. Reduced motion and data saver do the same without asking.

## The hill
`scene.js`. What moves is in `.air` and `.sc-sway`, moved only by transform and opacity. Night has a faint glow in the water instead of fireflies, because fireflies that light up don't live here and glowing plankton does show up in Monterey Bay.

## Slug Post
`stamps.js`: 42 drawings for 51 places. The Squiggle stamp is a slug bent into an S, not a picture of the sculpture. Nothing copies an artwork, a logo or the Grateful Dead's art. Stamps are kept in `ss_pass`, same as before, so old progress carried over. Hidden slugs: `EGGS` in `slug.js`, hints in `EGGH` in `app.js`.

## Shorter pages (phone, 390 px wide)
| Page | V37 | V38 |
|---|---|---|
| Home | 6,060 | 4,060 |
| Hidden UCSC | 14,350 | 3,950 |
| Software engineer | 9,530 | 3,240 |
| Nurse | 8,000 | 3,040 |
| Cheat code | 6,340 | 4,390 |
| UCSC experience | 5,130 | 3,200 |
| Explore | 5,150 | 4,805 |

Nothing was deleted. Home's four lists became one with three tabs. Dream sections fold, and the links at the top open the right one.

## Photos
No new ones. Commons was searched again for all 22 places. Openverse limited the requests and gave nothing. Flickr wasn't searched again, because about 987 UCSC results were looked through for V37. All 22 show a labeled drawing.

## Career links
The 19 that never answered a script were opened in Chrome. 16 loaded. Audio Engineering Society, Merlin and SEO Career moved and were updated. picoCTF became CyLab Security Academy in 2026. Today's Military didn't load in Chrome but did from another checker.

## Mistakes worth remembering
- Nested CSS broke the page checker and would have broken older iPhones. Write it flat.
- An SVG shape animated inside a drawing makes the browser redraw the whole drawing every frame. Put anything that moves in its own small layer.
- The first browser call without a tab number uses BK's own open tab. Make a new tab first.

- The first release attempt was stopped by GitHub, as it should be: Slug sat on top of the search suggestions, and the Safari and Firefox check expected seven tour stops where there are now eight. `npm run preflight` never ran that check, so nothing here caught it. It does now, in Chrome.

## Checked
- The same 1,792 simulated situations: 1,764 passed first time, 28 failed from 14 questions. Two came from V37 taking "Between classes" and "Start something new" off Explore; both are back. Two were my search changes ("cse 120 is kicking my ass" got "I don't have a page on that"); fixed. Now 1,770. The 22 left come from 11 questions that get a reasonable answer the old answer key doesn't list. The key wasn't changed.
- 150 new situations, written before looking at any answers: 122 passed first time, 141 after fixes. A real bug turned up: broken glasses led to the toothache page.
- Only the failures were rerun after the fixes, not all 1,942.
- Simulated students are not students.
- Animation cost on Home, phone slowed 4 times: 60 frames a second, longest gap 17 to 33 ms, about 0.3 s of work per second while it moves and 0.02 s when it holds still.
- Accessibility: 68 views of 17 pages (phone, dark phone, small phone, desktop), with Slug's bubble open on Home: 0 problems from axe.
- Load on a slowed phone connection, V37 then V38: Home 1.33 s and 1.36 s, a dream opened from a link 5.96 s and 5.97 s, Hidden UCSC opened from a link 8.53 s and 8.61 s. First Home visit 955 KB and 972 KB. Three runs each.
- Released as commit e372f31, run 53266346353, every job green. `build.json` read from outside GitHub said the same commit.

## Still open
- The 22 places still need real photos. Hidden UCSC is slow to open straight from a link on a bad connection.
- No student has used Slug yet. Whether it's charming or annoying is a question for them.
