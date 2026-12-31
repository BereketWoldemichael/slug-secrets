# Student photo and art submissions (built, turned off)

`#photos` shows the credits and says sending isn't open. It turns on when `photoForm` in `config.js` has a link.

## To open it
1. Make a Google Form (free) with file upload. It needs people to sign in, which cuts spam.
2. Use these questions: your name; how you want to be credited; portfolio link (optional); what it is (campus, hidden place, club, event, artwork, correction, idea); the exact place; date taken; the file; "I took this and I allow Slug Secrets to show it with my credit" (required checkbox); "Anyone you can recognize said yes" (required checkbox); an email in case there's a question.
3. Put the link in `photoForm`. Test it signed out and on a phone.

## Every photo gets looked at
- Is it really that exact place? If you can't tell, don't use it.
- Nobody recognizable without a yes. No kids. Nothing inside a closed, locked or private place.
- Save it named after the place id (`python3 scripts/photos.py ids`), run `add`, write alt text, run `build` and `check`.
- Keep the form answer. It's the permission record.

## Taking one down
Delete its entry in `photos.json` and its two files, run `build`, push. Do it the day someone asks.

Clubs: only use a logo when an officer says yes in writing. Keep that message.
