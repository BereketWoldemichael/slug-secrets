# Privacy

Slug Secrets has no accounts, analytics, ads or trackers.

**What's stored, and where:** your optional profile, saved secrets, "new to me" marks, bucket list, logged savings, application statuses and quarter plans. All of it is in your own browser's localStorage. It never leaves your device. Clear your browser data, or use "Clear my profile," to remove it.

**What's never stored:**

- your searches, including anything about health, money, housing or a crisis
- numbers you type into the GPA, final grade, rent or budget tools

**Outside requests:**

- the page loads fonts from Google Fonts
- links you tap go to official sites, which have their own policies
- if the events feed is on, the site loads a file from this same site

If you suggest a secret or report a problem, that goes to a public GitHub issue. Don't include private information.

## Added in v6

- **Perks wallet, claimed perks and reported savings** are stored only in your browser (`ss_perks`, `ss_perksav`).
- **"It helped" reports** are stored only in your browser (`ss_impact`). If the site owner turns on the optional anonymous counter, one report per resource is sent with the outcome, the week, and dollars saved rounded to $10. It never includes your name, email, anything you typed, or which resource for health, food, housing or emergency services. Community numbers under 20 are never shown. See `docs/IMPACT.md`.
- **What Do I Say?** templates: nothing you type into them is saved or sent.
- **Analytics** are off. If turned on later, only top-level section visits are counted. Never searches, help pages, or anything you type. See `docs/ANALYTICS.md`.

## Added in v7

- **My Classes, the quarter you're taking a class, goals, roadmap progress and hidden listings** are stored only in your browser (`ss_classes`, `ss_goals`, `ss_into`, `ss_hiddenLinks`). Nobody else can see your schedule. Slug Secrets has no way to.
- **Backups** are text you copy yourself. Slug Secrets never uploads them.
- **Class community submissions** go through a form reviewed by a moderator. Don't include anyone's personal information. The public GitHub fallback is public immediately, so the private form is preferred.
- **The schedule sync** (if turned on) stores only course, section, title and the instructor name as listed by the public class search. No enrollment, rooms or student data.

## Added in v9

- **Search** runs entirely in your browser. What you type is never saved or sent anywhere, including searches about food, health or money.
- **Live data** is fetched by GitHub on a schedule, not by your device, except for loading the site's own small JSON files.

## Added in v10

- **Your location** is asked for only when you tap "What's closest to me" or "Near me". It's used in your browser to sort the list. It's never saved and never sent to Slug Secrets.
- **Where you parked** and your times stay in the page and are gone when you close it. Only the permit type you pick is remembered, on your device.
- **Map background:** tiles load from OpenStreetMap, which sees your IP address and which map area you view, like any site you visit. Google Maps, Apple Maps and Google Calendar open only when you tap their links.

## Added in v11

- **Shortcuts, recent pages and "where are you"** are saved only in your browser. Recent pages never include help, health, emergency, pantry or money-trouble pages, and you can clear them on the home page.
- **Questions you type** are answered in your browser. They aren't saved or sent.
- **Rooms, Slug Points and times** typed into the new tools aren't saved.

## Added in v12

- **The welcome:** your year, college, major and what you want out of UCSC are saved only in your browser, and are only used to choose what to show first. So are which tips you've seen, which resources you've opened and which tools you use most. Help, health and need-based pages are never included. Clear it all in My UCSC.
- **Banner scenery** you pick is saved only in your browser. The scene uses the time in Santa Cruz, not your location.

## Added in v13

- **My Day:** your class times are saved only in your browser.
- **Near me:** your location is used once, on your device, to sort the list. It is never saved or sent.
- **What am I missing?:** answers aren't saved unless you tap “Remember my year, major and college”. The optional questions about money, disability, parenting or status are never saved.
- **Help a friend:** what you open isn't saved, counted or added to recent pages.

## Added in v14

- **Adventure Passport stamps** (`ss_pass`) stay in your browser. They're included in the backup you copy yourself. Nobody can see them, and shared lists never include them.
- **Walking directions** open Google Maps with the place's location only. We never send yours.

## Added in v14.1

- **Feedback** opens a private Google Form in a new tab. No sign-in or email needed. The page name is filled in so problems can be found, but never for help, search, My UCSC, My Day or class pages.
- **Usage counts are off.** If they are ever turned on, this page and the About page will say so first. See docs/ANALYTICS.md.
