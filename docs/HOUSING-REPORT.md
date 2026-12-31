# Housing Center: what was checked

Read December 31, 2026. Code: `housing.js`. Page: `#housing`.

- Rent table: 9 rows, asking prices from UCSC Community Rentals, July to September 2026. Recheck every quarter. Whole places are divided by people, and the page says that.
- Areas: 10, with UCSC's own miles. No safety ranking and no rent by area, because UCSC doesn't publish one.
- No listings are copied. Every link opens the real site.
- Budget, names and checklists stay on the device. It never asks for bank or ID documents.

| Link | Group | Where it goes |
|---|---|---|
| Places4Students | Start here | https://communityrentals.ucsc.edu/during/search-rentals/ |
| Craigslist rooms | Then widen it | https://sfbay.craigslist.org/search/scz/roo |
| Craigslist sublets | Then widen it | https://sfbay.craigslist.org/search/scz/sub |
| Craigslist apartments | Then widen it | https://sfbay.craigslist.org/search/scz/apa |
| Zillow | Then widen it | https://www.zillow.com/santa-cruz-ca/rentals/ |
| Apartments.com | Then widen it | https://www.apartments.com/santa-cruz-ca/ |
| PadMapper | Then widen it | https://www.padmapper.com/apartments/santa-cruz-ca |
| Facebook groups | Then widen it | https://www.facebook.com/search/groups/?q=UCSC%20housing |
| Uloop at UCSC | Then widen it | https://ucsc.uloop.com/housing |
| Property managers near you | Go direct | https://www.google.com/maps/search/property+management+Santa+Cruz+CA |
| Apartment buildings | Go direct | https://www.google.com/maps/search/apartments+Santa+Cruz+CA |
| UCSC housing | Lower-cost and backup | https://housing.ucsc.edu/ |
| Housing Authority of Santa Cruz County | Lower-cost and backup | https://hacosantacruz.org/ |
| Slug Support | Lower-cost and backup | #r/slugsupport |

## Not certain
- Opened in a browser on December 31 and working: UCSC's rental search, Craigslist (with the budget filter), Uloop, PadMapper, Zillow, the Housing Authority. Apartments.com loaded blank for me and the Facebook search needs a login, so those two are unchecked. HotPads refused the page and was left out.
- Listing sites change their addresses. Open each one by hand every quarter.
- Bus notes by area are general. Check Metro for the current route.
- Deposit rules are a summary of California law with a link to the courts' guide. A tenant lawyer hasn't reviewed the page.
- Nobody has used it yet to find a place. That's the test that matters.

## Housing map (v29)

`housemap.js`, page `#housing/map`. 20 apartment communities, not 20 open apartments. The page says to call and ask.

| Community | Area | Drive to campus | Rent |
|---|---|---|---|
| The Hilltop | Westside | 2.9 mi, 9 min | 2 bed $4,445 (read 2026-12-29) |
| Pacific Shores | Westside | 3.5 mi, 10 min | 1 bed $2,778 to $3,842; 2 bed $3,425 to $4,748 (read 2026-12-31) |
| Cypress Point | Downtown | 3.4 mi, 9 min | Not listed. Shown as "Ask" |
| 1010 Pacific | Downtown | 3.7 mi, 9 min | studio $2,995; 1 bed $1,938 to $2,984; 2 bed $3,595 to $4,929 (read 2026-12-31) |
| Anton Pacific | Downtown | 3.8 mi, 9 min | studio $2,996 to $3,845; 1 bed $3,190 to $4,893; 2 bed $4,739 to $6,525 (read 2026-12-31) |
| Oceanview | Westside | 3.9 mi, 10 min | Not listed. Shown as "Ask" |
| Capitola Townhomes | Live Oak | 5.4 mi, 13 min | Not listed. Shown as "Ask" |
| The Landing at Capitola | Live Oak | 6.7 mi, 16 min | 2 bed $3,409 to $3,419 (read 2026-12-31) |
| Breakwater Apartments | Live Oak | 6.8 mi, 16 min | Not listed. Shown as "Ask" |
| Harbor Walk at Swan Lake | Live Oak | 6.9 mi, 16 min | Not listed. Shown as "Ask" |
| Emerald Bay Apartments | Live Oak | 7 mi, 14 min | Not listed. Shown as "Ask" |
| Baytree Apartments | Scotts Valley | 8.1 mi, 15 min | Not listed. Shown as "Ask" |
| Scotts Valley Apartments | Scotts Valley | 8.3 mi, 15 min | Not listed. Shown as "Ask" |
| Casa Capitola | Capitola | 8.3 mi, 15 min | Not listed. Shown as "Ask" |
| Rosedale Apartments | Capitola | 8.5 mi, 16 min | Not listed. Shown as "Ask" |
| Capitola Terrace | Capitola | 8.5 mi, 16 min | Not listed. Shown as "Ask" |
| Acorn Court | Scotts Valley | 8.6 mi, 16 min | Not listed. Shown as "Ask" |
| Capitola Gardens | Capitola | 8.8 mi, 16 min | Not listed. Shown as "Ask" |
| Capitola Venetian Apartments | Capitola | 9.2 mi, 17 min | Not listed. Shown as "Ask" |
| Aptos Apartments | Aptos | 12.7 mi, 20 min | Not listed. Shown as "Ask" |

### Live, dated or estimated
| What you see | What it is |
|---|---|
| Rent | Dated. An asking price read by hand on the community's site or its listing. It says the day and disappears after 45 days |
| Whether a unit is open | Never shown. There's no free, legal live feed |
| Rent per person | Math on that rent, split by your group |
| Miles and drive time | Estimated by OSRM with no traffic, parking not counted |
| Nearest stop | From OpenStreetMap. Routes and times come from the Metro and Google links, not from us |
| Pins | OpenStreetMap |
| Monthly cost calculator | Your own numbers |
| Rent averages by type | UCSC Community Rentals, July to September 2026 |

### Why there's no live feed
- Places4Students needs a CruzID. We don't sign in for people or copy it.
- Zillow, Apartments.com and HotPads have no free feed for a site like this, and copying listings breaks their rules.
- Craigslist's own search takes the budget and bedrooms, so Slug Secrets opens it with those filled in.
- A live feed would need a partner: UCSC Community Rentals, or a property manager who agrees to send updates.

### Not checked
- Pet and parking rules appear only where the community lists them.
- No photos of buildings. They belong to the owners. The page links to their galleries and tours.
- Map tiles come from OpenStreetMap's free server. They don't load in the private preview.
