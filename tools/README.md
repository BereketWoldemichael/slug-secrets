# Data tools

`build_data.py` (with `content.py`) is the script that generated `data.js`. It was written for the original build machine and reads research JSON from a `src/` folder, so paths at the top need adjusting before you run it elsewhere. For everyday edits, change `data.js` directly and run `npm run validate`. See `docs/DATA.md` for the shape of each section.

`research/` holds the notes from the Dec 2026 verification pass, including what was **excluded and why** (expired offers, things that couldn't be confirmed).
