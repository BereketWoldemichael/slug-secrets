# Dining menus & hours — technical research (2026-12-27)

Verdict: **FEASIBLE** for menus via a scheduled GitHub Action (scrape → JSON → commit). Hours: regular schedules are static text (hand-curated JSON, re-verified each quarter); live/special hours load via an undocumented WordPress plugin endpoint (optional, unverified).

Context: the sandbox shell proxy blocks `nutrition.sa.ucsc.edu` (403), and WebFetch of `shortmenu.aspx` returned SERVER_ERROR (consistent with the cookie requirement below). Live HTML for today could not be captured. HTML structure comes from real page samples committed in open-source scrapers (see §4), and the current location list comes from a WebFetch of the index page (stored copy 2026-12-26).

## 1. Official menu source (FoodPro, Aurora Information Systems)

- Index: `https://nutrition.sa.ucsc.edu/`. Title is "UCSC - This Week's Menus". Footer credits foodpro.com. Contact: Dining Nutrition Specialist (mailto on page).
- Day menu (one page shows every meal for one location and date):
  `https://nutrition.sa.ucsc.edu/shortmenu.aspx?sName=UC+Santa+Cruz+Dining&locationNum=40&locationName=John+R.+Lewis+%26+College+Nine+Dining+Hall&naFlag=1&WeeksMenus=UCSC+-+This+Week%27s+Menus&myaction=read&dtdate=01%2F05%2F2027`
- Meal detail with nutrition links: `longmenu.aspx?sName=…&locationNum=40&locationName=…&naFlag=1&WeeksMenus=UCSC+-+This+Week%27s+Menus&dtdate=4%2f5%2f2024&mealName=Breakfast|Lunch|Dinner|Late+Night`
- Nutrition label: `label.aspx` (linked from longmenu). This is not needed for search.
- Parameters:
  - `locationNum` is the key. It is a 2-digit string, so keep the leading zero ("05").
  - `locationName` is display text only. Its value changed between 2024 ("College Nine/John R. Lewis Dining Hall") and 2026 ("John R. Lewis & College Nine Dining Hall"), so don't rely on it.
  - `naFlag=1`.
  - `dtdate` is `M/D/YYYY` (URL-encoded `%2f`). Zero-padded `MM/DD/YYYY` also works in the scrapers.
  - `myaction=read` and `WeeksMenus` are added by the date dropdown.
  - Without `dtdate`, the page shows today's menu.
- Date range: a `<form name="datecombo"><select name="example">` offers about 8 days. Each `<option value="shortmenu.aspx?…&dtdate=4%2f5%2f2024">` is a GET link. This is not an ASP.NET postback, and the menu pages have no `__VIEWSTATE`. There is a `search.aspx` POST form, which we don't need.
- **Cookies / session:** the scraper dinwun450 (commit 2026-12-13) notes: "The menu page returns HTTP 500 without the session cookie set by the home page." Fix: use a `requests.Session()` and GET `https://nutrition.sa.ucsc.edu/` first. Other scrapers (ucsc.app, SlugMenu, zphrs) also send these cookies: `WebInaCartLocation=<locationNum>; WebInaCartDates=; WebInaCartMeals=; WebInaCartQtys=; WebInaCartRecipes=`. Do both.
- **TLS:** the server omits the intermediate certificate "InCommon ECC OV SSL CA 3", so Linux clients fail with CERTIFICATE_VERIFY_FAILED. Bundle that public intermediate (http://crt.sectigo.com/InCommonECCOVSSLCA3.crt) and add it to the certifi trust store. **Do not** use `verify=False`. (zphrs uses `danger_accept_invalid_certs`; avoid that.)
- **When closed / no menu:** the page still returns 200 with the header and date dropdown but no `div.shortmenumeals`. The SlugMenu app shows "No data available" in that case (I could not see the exact FoodPro wording live). Rule: **zero `shortmenumeals` means no published menu**. Never infer that a location is open. Also note that a menu can be published for a day when the hall is closed, so always cross-check against hours.

### Locations (index page, stored copy 2026-12-26)
| locationNum | locationName (URL) | type |
|---|---|---|
| 40 | John R. Lewis & College Nine Dining Hall | hall |
| 05 | Cowell & Stevenson Dining Hall | hall |
| 20 | Crown & Merrill Dining Hall | hall |
| 25 | Porter & Kresge Dining Hall | hall |
| 30 | Rachel Carson & Oakes Dining Hall | hall |
| 21 | Banana Joe's | café (late night) |
| 23 | Oakes Cafe | café |
| 46 | Global Village Cafe | café |
| 24 | Owl's Nest Cafe | café |
| 45 | UCen Coffee Bar | café |
| 26 | Stevenson Coffee House | café |
| 22 | Perk Coffee Bar | café (3 sites) |
| 50 | Porter Market | market |
| 47 | Merrill Market | market |

Slug Stop (51) appeared in the 2024 index but is gone now. It is "Closed due to construction until further notice". UCen Bistro is temporarily closed. Build the location list dynamically each run from the index `a[href^="shortmenu.aspx"]` and keep `dining_locations.json` as the fallback.

### HTML structure (observed in sample `raw/dining_shortmenu_sample_2024-04-05_from_zphrs.html`)
- `div.shortmenutitle` holds the date, e.g. "Menus for Friday, April 5, 2024".
- `div.shortmenumeals` holds the meal name: "Breakfast", "Lunch", "Dinner", "Late Night". Weekends may show "Brunch".
- `div.shortmenucats > span` holds the category, e.g. "-- Entrees --", "-- Soups --", "-- Grill --", "-- Pizza --". Strip the dashes.
- `div.shortmenurecipes > span` holds the item name. It has `&nbsp;` and internal newlines, so collapse whitespace.
- Diet and allergen icons are `<img src="LegendImages/{code}.gif">` in sibling `<td>`s of the recipe's `<tr>`. Codes seen: vegan, veggie, halal, gluten, milk, eggs, soy, beef, pork, sesame, nuts, alcohol. Others in scrapers: fish, shellfish, treenut, wheat.
  - Caveat: confirm the meaning of `gluten` against the official legend before showing it. The sample tags Black Bean Soup as `gluten`.
  - Showing "vegan" or "vegetarian" from the icons is safe.
- `div.shortmenuprices` appears only on cafés and markets (e.g. "$1.00"). Dining halls have none. SlugMenu uses this to tell the two apart.
- Elements appear in document order: meal → cats → recipes. Walk them linearly. I tested this on the sample and got Breakfast 11, Lunch 24, Dinner 19, and Late Night 17 items.

## 2. Terms / robots
- `https://nutrition.sa.ucsc.edu/robots.txt`: the fetch failed (client error), so the server most likely has no robots.txt. I found no terms of use or API terms on the index page.
- The data is published publicly for students, and at least 10 student projects scrape it. Be polite:
  - 1 request per second
  - a descriptive User-Agent with the repo URL
  - 2–3 runs per day × 14 locations × at most 2 dates ≈ 85 requests per day
- Link to the official page on every item ("Official menu").

## 3. Hours (dining.ucsc.edu, WordPress)
- Overview: https://dining.ucsc.edu/locations-hours/ . Special hours: https://dining.ucsc.edu/locations-hours/#special-hours
- Per-location pages: `/locations-hours/{nine-jrl|cowell-stevenson|crown-merrill|porter-kresge|rcc-oakes|banana-joes|global-village|oakes-cafe|stevenson-coffee|ucen-cafe|owls-nest|ucen-bistro|perk-baskin|perk-earth-marine|perk-physical-sciences|merrill-market|porter-market|slug-stop}/`
- **Break notice (current):** "Dining locations will operate special hours during Winter Break, December 11, 2026 – January 3, 2027." The actual special hours load by JavaScript ("Loading…"), so I could not see them. Fall Break (Nov 25–29, 2026) was announced the same way, as a banner on every location page.
- **Regular serving schedule** (static text on each hall page; the page says it "may not reflect special circumstances or real time updates"). Footnote on Continuous Dining: "May include grill items, pizza or salad bar."

| Hall | Mon–Fri | Sat | Sun | Late Night 8–10PM |
|---|---|---|---|---|
| Nine/JRL | Breakfast 8–11, Continuous 11–11:30, Lunch 11:30–2, Continuous 2–5, Dinner 5–8 | Brunch 9–2, Continuous 2–5, Dinner 5–8 | same as Sat | Tue–Sat |
| Cowell/Stevenson | same as Nine/JRL | same | same | Sun–Thu |
| Rachel Carson/Oakes | same as Nine/JRL | same | same | Sun–Thu |
| Crown/Merrill | Breakfast **7**–11, Continuous 11–11:30, Lunch 11:30–2, Continuous 2–5, Dinner 5–8 | closed | closed | none |
| Porter/Kresge | Breakfast **7**–11, Continuous 11–11:30, Lunch 11:30–2, Continuous 2–5, Dinner 5–**7** | closed | closed | none |

- Sources and ages:
  - WebFetch stored copies: nine-jrl 2026-11-29, cowell-stevenson 2026-11-15, porter-kresge 2026-11-05, rcc-oakes 2026-09-30. crown-merrill was a fresh fetch.
  - The weekend closures for Crown/Merrill and Porter/Kresge are confirmed by the dinwun450 repo (labelled "Fall 2026").
  - Store a `verified` date and re-check each quarter.
  - I did not collect café or market hours.
- **Machine-readable hours (undocumented, optional):**
  - `https://dining.ucsc.edu/wp-json/bhi/v1/open/{location}` is a GET route in WordPress namespace `bhi/v1`. It looks like an "is it open now" endpoint. Its response was **not verified** because the fetch service hit its rate limit twice.
  - The SlugMenu app gets café hours HTML from `https://dining.wordpress.ucsc.edu/wp-admin/admin-ajax.php?action=mb-bhipro-fetch-shortcode&code=mbhi_hours&options=location="<Name>" …` (the MB Business Hours Indicator Pro plugin). This is likely what fills the "Loading…" blocks.
  - Treat both as best-effort. If they fail, fall back to the static schedule and the link.

## 4. Open-source scrapers (GitHub, checked 2026-12-27)
| Repo | Last commit | Approach |
|---|---|---|
| dinwun450/ucsc-dining-halls-menu-coco-app | 2026-12-13 | Python requests+BS4. Warm-up session GET, bundled intermediate CA, `find_all(div, class_=[shortmenumeals, shortmenucats, shortmenurecipes])` linear walk, legend codes from row imgs, dates from dropdown regex `dtdate=(\d{1,2})%2f(\d{1,2})%2f(\d{4})`. **Best reference.** |
| prapooskur/SlugMenu | 2026-10-22 | Kotlin/Ktor + Jsoup. Sets WebInaCart* cookies, selects `div.shortmenucats, div.shortmenurecipes, div.shortmenuprices`. Hours from dining site / admin-ajax. |
| ucsc-app/ucsc.app | 2026-07-08 | Python httpx+BS4. Cookies, positional CSS selectors (brittle), caches to `cache/menus.json`. |
| systemsoftware/ucsc-menu | 2026-07-10 | menu app (not inspected) |
| zphrs/ucsc_menu | 2025-01-21 | Rust scraper + GraphQL. Includes **real HTML samples** (copied to raw/). |
| camillaSvaltameri/ucsc-dh-menu-scraper | 2025-02-24 | Python, food search |
| ch4xm/Abyss | 2024-10-21 | Discord bot (TS) |

## 5. Recommendation — GitHub Action (yes, feasible)
- Schedule: cron `17 13,18,23 * * *` UTC (≈5–6am, 10–11am, 3–4pm Pacific). Add `workflow_dispatch`.
- Fetch today and tomorrow (Pacific date) for all locations. Write:
  - `data/menus/latest.json`
  - `data/menus/YYYY-MM-DD.json`
- Commit only if the content changed. Delete files older than 7 days.
- Output schema:
  `{"generated_at":ISO,"source":"https://nutrition.sa.ucsc.edu/","dates":{"2027-01-05":[{"location_id","locationNum","name","date","meal","category","items":[{"name","tags":[…]}],"official_url"}]},"errors":[…]}`
- Failure handling:
  - Per-location try/except. On error, keep the previous file and append to `errors`.
  - If **all** locations fail twice in a row, open a GitHub issue using the built-in `GITHUB_TOKEN`; no secrets are needed.
  - Frontend:
    - If `generated_at` is older than 18h, show "Menu may be outdated" plus the official link.
    - If there are no items for today, say "No menu posted for today (winter break special hours)" and link to the hours page. Don't show unrelated results.
- Search: food query → match `items[].name` (synonyms: burger→"burger|cheeseburger|patty"; pizza; vegan→tag `vegan`). Then show location, meal, date, and serving window from the hours table. Compute open/closed in the browser in America/Los_Angeles, plus a Maps link from `map_query` and the official menu link.

Parsing pseudocode (tested on the sample):
```python
s = requests.Session(); s.verify = CA_BUNDLE_WITH_INCOMMON_INTERMEDIATE
s.headers["User-Agent"] = "SlugSecretsMenuBot/1.0 (+https://github.com/<repo>)"
s.get("https://nutrition.sa.ucsc.edu/")                       # session cookie
locs = [parse_qs(a["href"]) for a in index.select('a[href^="shortmenu.aspx"]')] or FALLBACK_JSON
for loc in locs:
  for d in [today, tomorrow]:
    s.cookies.set("WebInaCartLocation", loc.num)
    html = s.get(MENU, params={sName, locationNum, locationName, naFlag:1,
                 WeeksMenus:"UCSC - This Week's Menus", myaction:"read",
                 dtdate:f"{d.month}/{d.day}/{d.year}"}).text; sleep(1)
    soup = BeautifulSoup(html, "html.parser"); meal = cat = None
    for div in soup.find_all("div", class_=["shortmenumeals","shortmenucats","shortmenurecipes"]):
      t = " ".join(div.get_text(" ").replace("\xa0"," ").split())
      if "shortmenumeals" in div["class"]: meal = t
      elif "shortmenucats" in div["class"]: cat = t.strip("- ").strip()
      elif meal and t:
        tags = re.findall(r"LegendImages/(\w+)\.gif", str(div.find_parent("tr")))
        add(loc, d, meal, cat, t, tags)
    # sanity: shortmenutitle date must equal d, else discard (guards against server returning default day)
```

## Raw files
- `raw/dining_shortmenu_sample_2024-04-05_from_zphrs.html`: full shortmenu page for loc 40 (the comment in the file says loc 50, but the content and links are loc 40).
- `raw/dining_locations_index_sample_from_zphrs.html`: 2024 index (includes Slug Stop 51).
- `raw/dining_label_item_sample_from_zphrs.html`: nutrition label sample.
- I could not capture a live Dec 2026 sample from this sandbox. The first Action run should save one.
