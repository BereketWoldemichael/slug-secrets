# What needs a backend (and what doesn't)

Slug Secrets is a static site. No accounts, no server, no database. That's a feature: nothing about any student is stored anywhere but their own browser. This doc lists exactly which v7 features work that way today, which need infrastructure, and a realistic plan for each.

## Works today with no backend

| Feature | How |
|---|---|
| Class Connect search and class pages | Course data ships in `data.js` |
| Approved class communities | Listings are added to `data.js` by a moderator after review (see the moderation workflow below) |
| Archiving | Each listing has an `ends` date (the last day of its quarter). After that, the app hides the join link and shows it under "Past quarters". The validator warns so a moderator can delete it. |
| Hide a listing (personal block) | Stored on the student's device (`ss_hiddenLinks`) |
| Save to My Classes, "I'm taking it" quarter | Device-only (`ss_classes`). Never sent anywhere. |
| I Want to Get Into… roadmaps and 30-day progress | Device-only (`ss_into`) |
| My UCSC dashboard, goals, backup/restore | Device-only. Backup is a copy/paste JSON blob, so the student controls it. |

## Needs infrastructure

### 1. Submissions and reports (start here: no code)
- **Now:** a private Google Form for class communities (`classLinkFormUrl`) and one for reports (`reportFormUrl`). Responses go to a Google Sheet only moderators can see. The GitHub issue forms are a fallback, but they're **public**, so prefer the private forms.
- **Form fields (communities):** course code, quarter, platform, official or student-run, invite link, server/chat name, "I'm the owner/moderator or have their permission" (required), "It has rules against sharing graded work" (required), optional contact email for the moderator *only*.
- **Form fields (reports):** course code, listing name, reason (expired, unsafe/harassment, shares answers/exams, spam, not a class space, other), optional details. No reporter identity required.

### 2. Live professor and quarter search
- A scheduled GitHub Action (`scripts/fetch-classes.mjs`, workflow `classes.yml`, off until `vars.CLASSES_ENABLED == 'true'`) builds `data/classes.json` from the public class search. The app reads it only when `siteUrl` is set.
- Before turning it on: read the class search's terms of use, keep the request rate low (one subject at a time, with pauses), and run it at most daily. If UCSC objects, turn it off. Course pages still work without it.

### 3. Moderation dashboard (later)
When form volume gets too big for a spreadsheet:
- Cloudflare Worker + D1 (SQLite). Tables: `submissions(id, course, term, kind, official, url, name, status, created_at, reviewed_by, reviewed_at)`, `reports(id, listing_id, reason, details, created_at, resolved)`, `moderators(github_login, role)`.
- Moderators sign in with GitHub OAuth (not students). Approving a submission opens a pull request that adds the listing to `data.js`, so every change is reviewed and kept in git history as an audit log.
- Students still never log in.

### 4. Student-to-student features (only with real accounts, and only if the university agrees)
Study-group matching, messaging, or "who else is in this class" would need:
- **Authentication:** UCSC single sign-on requires the university to register the app. Do not collect CruzID passwords.
- **Consent:** opt-in per class, off by default, with a clear explanation and a one-tap way to leave and delete.
- **Privacy:** never show schedules, sections, contact info or full names publicly. Show only first name plus a chosen display name, inside a class's member-only view.
- **Safety:** report, block (hides both ways), rate limits, moderator review, removal for harassment, and a link to the Dean of Students and Title IX processes.
- **Data:** retention limits (delete at the end of each quarter), a data-deletion request flow, and a written privacy policy.

**Recommendation:** don't build #4 until Slug Secrets has an official partner on campus (for example Student Success, LSS or a college) who agrees to co-own the moderation responsibility. Discord already handles chat well. Slug Secrets' job is helping students find the *right, safe* spaces.

## Moderation workflow (works now)

1. A submission arrives in the private form's sheet.
2. A moderator checks:
   - the link opens
   - it's really for that course
   - it's meant for the class
   - it has moderators and rules
   - the submitter confirmed permission
   - "official" is only used when an instructor or department runs it
3. Add a listing to `classLinks` in `data.js`:
   `{ "course": "CSE 20", "term": "Winter 2027", "kind": "discord", "official": false, "name": "CSE 20 Winter 2027", "url": "https://discord.gg/…", "approved": "2027-01-06", "ends": "2027-03-27" }`
4. Run `npm run validate`, then commit.
5. For reports: if a listing is expired, unsafe, sharing answers, or not a class space, delete it the same day. Reply to the reporter only if they left an email.
6. At the end of each quarter, delete expired listings. The validator lists them, and the app already hides their links.
