# Slug Secrets student audit

1,792 scenarios (901 desktop, 891 phone). Ignoring the device, 1,076 are distinct situations.

## Run it
    pip install playwright && playwright install chromium
    python3 cases.py                                   # list the scenarios
    python3 run.py ../../ after.jsonl --jobs 4         # the whole matrix, about 20 minutes
    python3 run.py ../../ urgent.jsonl --kinds urgent  # one type
    python3 report.py before.jsonl after.jsonl out.csv # a table you can read

Each scenario opens a fresh browser at a set campus time, does what the student would do, and checks what's on screen.

- `goals.py` what students want, the words they'd type, and what a useful answer must contain
- `fresh.py` 61 more searches, written after the first round of fixes
- `urgent.py` people hurt right now, plus look-alikes that must not go to 911
- `cases.py` builds the full list. `walk.py` and `walkthroughs/` are the hands-on ones

## Read results carefully
- The students are made up. Passing means the page showed the right thing, not that a real student was helped.
- Checks look for words. A pass can still be a weak answer, so read the main journeys yourself.
- Live data (weather, buses, today's menus, events) was blocked while testing. Saved data was used.
- Some expectations were wrong at first and were corrected. Every correction was applied to the old and new versions alike: the answer card wasn't recognised as a next step, a few pages use different words than expected ("eat for free"), class codes open the class page, and the welcome check read the wrong element.
- `held out` searches were not looked at during the first round of fixes. They were read afterwards, so only their first-run score is a fair test.
