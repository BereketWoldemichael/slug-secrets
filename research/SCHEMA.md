# Situation schema (save as JSON array)
{
 "id": "kebab-id", "cat": one of Food | Health | Medication | Mental health | Money | Housing | Getting around | Academics | Family & grief | Disability | Discrimination & harassment | Lost items | Tech | Belonging | International | Parenting,
 "t": "Student-voice title, e.g. 'I'm hungry and the dining halls are closed'",
 "urgent": true|false (true only if it can involve immediate safety/health risk),
 "now": ["2-4 immediate steps, plain language, max 20 words each"],
 "options": [ { "name": "official program/office", "what": "≤20 words", "cost": "Free | exact published cost | 'Varies: …' | null if not published",
     "elig": "who can use it, ≤20 words", "where": "building/address or 'Online'/'Phone'", "phone": "as published or null",
     "hours": "as published, or null", "after": "after-hours alternative if published, else null", "url": "official https page" } ],  (1-4 options, free first)
 "backup": "≤30 words: what to do if the options are closed/full/don't fit",
 "say": "≤35 words: a first sentence the student can say/write when they call or email",
 "sources": ["official urls used"], "checked": "2026-12-26",
 "conf": "verified" | "partial", "note": "optional caveat ≤25 words (e.g. hours change during breaks)"
}
Rules: official sources only (ucsc.edu, county/state .gov, the provider's own site). Never invent a phone number, hours, cost or eligibility. If hours aren't published, use null and say "check before you go" in note. Never promise food/treatment/aid is guaranteed; say what the program offers. Save early, update as you go; validate with python json.load.
