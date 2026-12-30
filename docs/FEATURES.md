# Feature audit (v27, December 29, 2026)

105 features. Made by opening every one in Chrome at phone size (375 px) and searching for it by name: `python3 scripts/audit/feature_audit.py`.
"Works on mobile" means it loaded, had no script errors and nothing ran off the side of the screen. It was not tested on a physical phone.
"Taps" counts from the home page. Two-tap features go through **See everything**, which lists all of them.

| Feature | Where it lives | Taps | Found by search | Works on mobile | Verified information | Maintenance |
|---|---|---|---|---|---|---|
| My Day | Student tools and calculators (`#day`) | 1 | Yes | Yes | Links to checked pages | Low. Weekly link check |
| Near me | Campus map and places (`#near`) | 2 | Yes | Yes | UCSC map data, OpenStreetMap paths | Weekly refresh |
| What am I missing? | Hidden opportunities (`#missing`) | 2 | Yes | Yes | Built from verified resources | None |
| Help a friend | Friends and community (`#friend`) | 2 | Yes | Yes | Links to verified guides | Low. Weekly link check |
| All secrets | Hidden opportunities (`#explore/secrets`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Everything free | Free stuff and student discounts (`#c/free`) | 1 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| What your @ucsc.edu unlocks | Free stuff and student discounts (`#money/perks`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Monthly look; broken links open an issue |
| Before you spend money | Free stuff and student discounts (`#explore/buy`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Collections | Free stuff and student discounts (`#explore/collections`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Student email benefits | Free stuff and student discounts (`#c/email`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Monthly look; broken links open an issue |
| Your first 30 days | Free stuff and student discounts (`#c/freshman`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Living on almost nothing | Money and financial help (`#c/broke`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Food at UCSC | Food and dining (`#food`) | 1 | Yes | Yes | Live feeds with timestamps, plus published hours | Automatic. Hides itself if a feed is stale |
| Slug Points calculator | Food and dining (`#mealplan`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Yearly. New dates and prices each summer; old dates hide themselves |
| Free food pantries | Food and dining (`#map/pantry`) | 2 | Yes | Yes | UCSC map data, reviewed Dec 27, 2026 | Low. Weekly data pull; a person reviews changes |
| Free meal help tonight | Food and dining (`#sos/hungry-midnight-dining-closed`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Only when the weekly page watch opens an issue |
| Microwaves and lounges | Food and dining (`#map/micro`) | 2 | Yes | Yes | UCSC map data, reviewed Dec 27, 2026 | Low. Weekly data pull; a person reviews changes |
| Free Money Finder | Money and financial help (`#money/finder`) | 2 | Yes | Yes | Each item shows its status and the day its page was checked | Weekly upkeep issue lists what to re-check |
| Can UCSC pay for this? | Money and financial help (`#money/pay`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Dates and deadlines | Money and financial help (`#money/dates`) | 1 | Yes | Yes | Official pages, checked Dec 2026 | Yearly. New dates and prices each summer; old dates hide themselves |
| Find a campus job | Jobs and internships (`#money/jobs`) | 1 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Paid campus internships | Jobs and internships (`#r/cuip`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Find a research spot | Jobs and internships (`#r/urdb`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Class Connect | Academics and classes (`#explore/classes`) | 1 | Yes | Yes | Official pages, checked Dec 2026 | Only if you approve student submissions |
| Find my perfect study spot | Academics and classes (`#spots`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Only when the weekly page watch opens an issue |
| Free tutoring | Academics and classes (`#r/lss`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Rules worth knowing | Academics and classes (`#rules`) | 2 | Yes | Yes | Official rules linked; advice labeled | Low. Weekly link check |
| UCSC Life Admin | Academics and classes (`#admin`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Yearly. New dates and prices each summer; old dates hide themselves |
| Where can I park? | Transportation and parking (`#parking`) | 1 | Yes | Yes | TAPS lot rules, compared daily | Low. Opens an issue if a rule changes |
| When do I move my car? | Transportation and parking (`#parking/move`) | 2 | Yes | Yes | TAPS lot rules, compared daily | Low. Opens an issue if a rule changes |
| Can I make it to class? | Transportation and parking (`#walk`) | 2 | Yes | Yes | Estimate: OpenStreetMap paths, USGS elevation | None |
| Bus stops | Transportation and parking (`#map/bus`) | 2 | Yes | Yes | UCSC map data, reviewed Dec 27, 2026 | Low. Weekly data pull; a person reviews changes |
| Safe Ride | Transportation and parking (`#r/saferide`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Get home for break | Transportation and parking (`#sos/getting-home-break`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Only when the weekly page watch opens an issue |
| Campus map | Campus map and places (`#map`) | 1 | Yes | Yes | UCSC map data, reviewed Dec 27, 2026 | Low. Weekly data pull; a person reviews changes |
| Water refill stations | Campus map and places (`#map/water`) | 2 | Yes | Yes | UCSC map data, reviewed Dec 27, 2026 | Low. Weekly data pull; a person reviews changes |
| All-gender restrooms | Campus map and places (`#map/wc`) | 2 | Yes | Yes | UCSC map data, reviewed Dec 27, 2026 | Low. Weekly data pull; a person reviews changes |
| Printers and computer labs | Campus map and places (`#map/print`) | 2 | Yes | Yes | UCSC map data, reviewed Dec 27, 2026 | Low. Weekly data pull; a person reviews changes |
| Accessible entrances and routes | Campus map and places (`#map/door`) | 2 | Yes | Yes | UCSC map data, reviewed Dec 27, 2026 | Low. Weekly data pull; a person reviews changes |
| Lactation rooms | Campus map and places (`#map/lact`) | 2 | Yes | Yes | UCSC map data, reviewed Dec 27, 2026 | Low. Weekly data pull; a person reviews changes |
| Make friends without the awkward part | Friends and community (`#friends`) | 1 | Yes | Yes | Official pages, checked Dec 2026 | Only when the weekly page watch opens an issue |
| Find your people | Friends and community (`#explore/people`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| All clubs | Friends and community (`#explore/clubs`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Your college’s perks | Friends and community (`#explore/colleges`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Feeling lost? Start here | Health and personal support (`#help/lost`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| I need help | Health and personal support (`#help`) | 1 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Student Survival Center | Emergency help (`#sos`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Only when the weekly page watch opens an issue |
| Free counseling | Health and personal support (`#r/caps`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| My first time | Academics and classes (`#first`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Only when the weekly page watch opens an issue |
| Everyday campus problems | Housing and everyday life (`#all/everyday`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Only when the weekly page watch opens an issue |
| Renting off campus | Housing and everyday life (`#first/renting`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Only when the weekly page watch opens an issue |
| Turn what you love into something | Creativity and hobbies (`#explore/into`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Start making music | Creativity and hobbies (`#into/music`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Start a business | Creativity and hobbies (`#into/startup`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Borrow a camera | Creativity and hobbies (`#r/dsc-cam`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Makerspaces and studios | Creativity and hobbies (`#map/make`) | 2 | Yes | Yes | UCSC map data, reviewed Dec 27, 2026 | Low. Weekly data pull; a person reviews changes |
| Hidden spots | Hidden opportunities (`#map/hidden`) | 2 | Yes | Yes | UCSC map data, reviewed Dec 27, 2026 | Low. Weekly data pull; a person reviews changes |
| Hidden UCSC | Hidden opportunities (`#hidden`) | 2 | Yes | Yes | Campus places and UCSC pages, each with a checked date | Monthly fact check; re-read once a summer |
| UCSC through the years | Hidden opportunities (`#history`) | 2 | Yes | Yes | UCSC archives and news, each linked | Monthly fact check |
| Adventure Passport | Hidden opportunities (`#passport`) | 2 | Yes | Yes | Built from the same places and bucket list | None |
| I have 15 minutes | Student tools and calculators (`#gap`) | 2 | Yes | Yes | Links to checked pages | Low. Weekly link check |
| Bucket list | Hidden opportunities (`#plan/grad`) | 2 | Yes | Yes | Student-made list, links to official pages | None |
| Things to do this week | Friends and community (`#week`) | 1 | Yes | Yes | Live feeds with timestamps, plus published hours | Automatic. Hides itself if a feed is stale |
| Date and weekend ideas | Friends and community (`#week/ideas`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| What’s open right now | Food and dining (`#open`) | 1 | Yes | Yes | Live feeds with timestamps, plus published hours | Automatic. Hides itself if a feed is stale |
| Copy-ready messages | Career and professional growth (`#say`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Resume help and interview clothes | Career and professional growth (`#r/resume`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Interview practice | Career and professional growth (`#r/careertools`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| My College Journey | Career and professional growth (`#journey`) | 2 | Yes | Yes | Official pages, checked Dec 28, 2026 | Yearly look. Dates come from the calendar by themselves |
| UCSC Cheat Sheet | Academics and classes (`#sheet`) | 2 | Yes | Yes | Official pages, checked Dec 28, 2026 | Low. Weekly link check and page watch |
| UCSC dictionary | Academics and classes (`#sheet/words`) | 2 | Yes | Yes | Official pages and plain explanations | Low. Changes when UCSC renames something |
| Career playbooks | Jobs and career (`#major`) | 2 | Yes | Yes | Major list from UCSC's catalog. Advice is general guidance. See `PLAYBOOKS.md` | Check the major list each summer |
| Career game plan | Jobs and internships (`#gameplan`) | 2 | Yes | Yes | 31 careers, nine starting points. General guidance plus programs looked up Dec 29, 2026 | Yearly. Dates hide themselves |
| What nobody told me | Jobs and internships (`#nobody`) | 2 | Yes | Yes | Student-written advice | None |
| CS toolbox | Jobs and internships (`#toolbox/cs`) | 2 | Yes | Yes | CS sites and programs, looked up Dec 29, 2026 | Yearly |
| How other Slugs got there | Jobs and internships (`#slugs`) | 2 | Yes | Yes | Public UCSC stories, linked, no names | Add a few each year |
| Get career ready | Jobs and career (`#ready`) | 2 | Yes | Yes | Student-written messages, links to official pages | Low. Weekly link check |
| Make the most of college | Friends and community (`#goals`) | 2 | Yes | Yes | Student-made list, links inside the app | None |
| Opportunity Finder | Money and financial help (`#opps`) | 2 | Yes | Yes | Each item shows its status and the day its page was checked. Full record in `OPPORTUNITIES.md` | Weekly upkeep issue lists what to re-check |
| Know your rights | Academics and classes (`#rights`) | 2 | Yes | Yes | Official policies, linked; not legal advice | Yearly look, plus the weekly page watch |
| Before you graduate | Career and professional growth (`#plan/grad`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| If I were you | Student tools and calculators (`#ifi`) | 2 | Yes | Yes | No facts to check (your own numbers or choices) | None |
| Build my quarter | Student tools and calculators (`#plan/quarter`) | 2 | Yes | Yes | No facts to check (your own numbers or choices) | None |
| GPA calculator | Student tools and calculators (`#tool/gpa`) | 2 | Yes | Yes | No facts to check (your own numbers or choices) | None |
| Raise my GPA | Student tools and calculators (`#tool/goal`) | 2 | Yes | Yes | No facts to check (your own numbers or choices) | None |
| Paycheck estimate | Student tools and calculators (`#tool/pay`) | 2 | Yes | Yes | No facts to check. Tax rate is a labeled guess | None |
| Final grade calculator | Student tools and calculators (`#tool/final`) | 2 | Yes | Yes | No facts to check (your own numbers or choices) | None |
| Rent splitter | Student tools and calculators (`#tool/rent`) | 2 | Yes | Yes | No facts to check (your own numbers or choices) | None |
| Budget calculator | Student tools and calculators (`#tool/budget`) | 2 | Yes | Yes | No facts to check (your own numbers or choices) | None |
| Countdowns | Student tools and calculators (`#tool/count`) | 2 | Yes | Yes | No facts to check (your own numbers or choices) | None |
| My Wrapped | Student tools and calculators (`#plan/wrapped`) | 2 | Yes | Yes | No facts to check (your own numbers or choices) | None |
| My UCSC | Student tools and calculators (`#me`) | 1 | Yes | Yes | No facts to check (your own numbers or choices) | None |
| Big sibling advice | Hidden opportunities (`#wish`) | 2 | Yes | Yes | Labeled as student advice, separate from official rules | Low. Weekly link check |
| I found out too late | Hidden opportunities (`#late`) | 2 | Yes | Yes | Labeled as student advice, separate from official rules | Low. Weekly link check |
| Student stories | Friends and community (`#stories`) | 2 | Yes | Yes | Labeled as student advice, separate from official rules | Only if you approve student submissions |
| Community rules | Friends and community (`#community`) | 2 | Yes | Yes | Labeled as student advice, separate from official rules | Low. Weekly link check |
| Pay it forward | Friends and community (`#forward`) | 2 | Yes | Yes | Labeled as student advice, separate from official rules | Only if you approve student submissions |
| Made by Slugs | Student tools and calculators (`#explore/apps`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Lost ID, phone or keys | Emergency help (`#sos/lost-id-card`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Only when the weekly page watch opens an issue |
| Somewhere to sleep tonight | Emergency help (`#sos/nowhere-to-sleep-tonight`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Only when the weekly page watch opens an issue |
| Emergency phones and AEDs | Emergency help (`#map/phone,aed`) | 2 | Yes | Yes | UCSC map data, reviewed Dec 27, 2026 | Low. Weekly data pull; a person reviews changes |
| I think I got scammed | Emergency help (`#sos/got-scammed`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Only when the weekly page watch opens an issue |
| Change the banner scenery | Student tools and calculators (`#me/look`) | 2 | Yes | Yes | Works from the clock; no outside data | None |
| About, privacy and what’s new | Student tools and calculators (`#about`) | 2 | Yes | Yes | Official pages, checked Dec 2026 | Low. Weekly link check |
| Take a tour | Student tools and calculators (`#tour`) | 1 | Yes | Yes | Points at the real page | None, unless the home page changes. A test fails if a stop goes missing |


## Adding a feature

Add one line to `list` in `features.js`. Everything, search, suggestions, related links and shortcuts pick it up. `tests/features.test.mjs` fails if a tab, tool or page exists that isn't listed.
