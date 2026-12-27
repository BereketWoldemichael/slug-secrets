# Editing the data

All content lives in `data.js` as `window.SS = {...}`. After any edit, run `npm test`. The validator catches missing fields, bad links, unknown ids and duplicate entries.

## A resource

```js
{
  "id": "econlab",                 // unique, lowercase, used in share links: #r/econlab
  "c": "Career",                   // Create | Study | Software | Get around | Fitness | Explore | Career | Food & money | Save on fees | Health
  "t": "Get paid to play decision-making games",          // title: what the student gets
  "d": "The LEEPS economics lab pays students to ...",    // 1–2 plain sentences
  "h": "Register at econlab.ucsc.edu ...",                // how to actually do it
  "u": "https://econlab.ucsc.edu/",                       // official source (https only)
  "$": "paid",                     // free | fees | discount | cost | need | competitive | paid | save | rule
  "w": ["budget"],                 // who it's especially for: frosh transfer creator stem budget firstgen commuter
  "k": [],                         // quarter weeks it matters: 1, 3, 6, 9
  "top": 1,                        // optional: show to new visitors
  "nv": 1,                         // optional: not re-verified this cycle (hides the "Checked" badge)
  "m": { "amt": "Varies", "kind": "Paid experiments", "who": "All students", "when": "Ongoing" }  // optional: appears in Money Finder
}
```

**Cost types, honestly applied:**

- **free:** no cost to any student
- **fees:** paid for by student fees
- **discount:** cheaper with a student ID
- **cost:** costs money (say how much in `d`)
- **need:** based on financial need
- **competitive:** you apply and might not get it
- **paid:** pays you
- **save:** saves you money
- **rule:** a policy worth knowing

## Other collections

| Key | What | Notes |
| --- | --- | --- |
| `deadlines` | `{d:'YYYY-MM-DD', t, x, u, a, id}` | `a:1` marks "approx." |
| `hours` | `{t, where, rules:[{days:[0-6], open:'HH:MM', close:'HH:MM'}], closed:[{from,to,why}], always, inQuarterOnly, id, u, note}` | Sunday = 0; close `'02:00'` after open means past midnight |
| `activities` | `{id, mins, cost:0/1/2, where:'campus'|'town', when:'day'|'night'|'any', modes:['solo','friends','date']}` | feeds the I'm Bored planner |
| `interests` | `{k, t, cats:[club categories], kw:'regex', ids:[resource ids]}` | feeds Find Your People |
| `bucket` | `{cat, t, id, season}` | `id` can be a resource id or `#clubs` / `#colleges` / `#classes` |
| `classes`, `colleges`, `help`, `clubs`, `apps`, `quarters` | | see existing entries for the pattern |

## Before You Buy (`buy`)

```js
{ "k": "Camera or video gear", "kw": ["camera", "dslr", "gopro", "tripod", ...], "ids": ["dsc-cam"] }
```

`kw` is what students might type, including slang, brands and abbreviations. Matching already tolerates typos, so don't add misspellings. `ids` must point to verified resources; the cost, eligibility and steps shown come from those resources, so prices are never invented. If UCSC has no verified option, leave the item out: the app then says so honestly.

## I Feel Lost (`lost`)

Each situation has:

- a warm one-line `hi`
- exactly three `steps`, written as `"text|link"`, where the link is a resource id, `#people[:interest]`, `#classes`, `#bucket`, `#money`, `#quarter`, `#personalize`, `tel:…` or an https link
- `opps`: beginner-friendly resources
- `support`: resources for talking to a real person

Selections are never saved or tracked.

## This Week (`weekly`)

Hand-curated entries for the homepage: `{ "t", "d", "u", "start", "end" }` with ISO dates. They hide automatically after `end`, and only show within 7 days of `start`. The section also pulls deadlines in the next 14 days, events (when the feed is on), and resources tagged for the current quarter week.

## Writing style

Short sentences, plain words, second person ("you"). Lead with what the student gets. Never claim something is free unless the source says so.

## v6 data

| Key | What it is | Shape |
|---|---|---|
| `perks` | What your @ucsc.edu unlocks | `{id, name, cat, what, normal, student, type: fees/free/trial/discount, verify, elig, steps[], url, renew, src, checked, conf: verified/partial, note, val, ends}`. `val` is an estimated yearly value worked out from listed prices only (null when it can't be). `ends` means it depends on being a student. |
| `funding` | Can UCSC pay for this? | `{id, name, needs[], kind, amount, elig, how[], when, url, src, checked, conf, note, res}`. `needs` uses: laptop, rent, food, travel, conference, clothes, research, project, abroad, internship, tuition, books, medical, childcare, emergency. |
| `resNeeds` | Existing resources tagged with the same needs | `{resourceId: [needs]}` |
| `contacts` | Offices for Plan B | `{id, name, helps, phone, email, contact_url, url, checked}` |
| `policies` | Official half of the Unwritten Rules | `{id, area, rule, src, checked, conf, note}` |
| `rules` | Advice half of the Unwritten Rules | `{area, t, to}` |
| `planb` | Plan B for every resource | `{resourceId: {c: contactId, ask, alt: [resourceIds]}}` |
| `templates` | What Do I Say? | `{id, cat, t, when, tips[], subject, body}`. `[Placeholders]` become fill-in fields. |
| `grad`, `gradYears` | Before You Graduate checklist | `{yr, t, to}` |

Link targets (`to`) can be a resource id, `p:<perkId>`, `tel:`, an `https:` link, or one of `#perks #pay #say #rules #clubs #colleges #grad #people forward`.

## v7 data

| Key | What it is |
|---|---|
| `courses` | `{code, title, dept, credits, ge[], desc, url, checked}`, from the 2026–27 catalog. Any code not listed still gets a page. |
| `subjects` | `{code, name, url}`, all 87 catalog subjects (also in `data/subjects.json` for the schedule sync) |
| `classLinks` | Moderated class communities: `{course, term, kind: discord/groupme/whatsapp/study/canvas/other, official: true/false, name, url, approved, ends, note}`. Starts empty. See docs/BACKEND-PLAN.md for the review steps. |
| `classAdvice` | Moderated tips: `{course, t, by, term}`. Starts empty. |
| `academicSupport` | Help sources shown on class pages, matched by department |
| `directories` | Places students already connect. Pages about them, never invite links. |
| `into` | Get Into roadmaps. Advice lives in `tools/interest_content.py`; courses, offices, gear and funding come from research with official URLs. |
| `data/classes.json` | Optional, made by the schedule sync: `{term, termCode, updated, source, sections: [{code, section, title, instructor}]}` |
