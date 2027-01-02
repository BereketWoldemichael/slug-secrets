# Test it with real students

Three sizes. Start with the small one.

## The link to send
Text this to five friends:

> hey can you try something for me? takes 5 min and you can't get it wrong, I'm testing the site not you. open this, do the five things, then paste what it gives you back to me. be mean https://bereketwoldemichael.github.io/slug-secrets/#test

It gives them five small tasks, times each one on their own phone, and writes up their notes. Nothing is sent to anyone but you. Put what comes back in one doc. If two people get stuck in the same place, that's the next thing to fix.

## Five minutes, in line for food
Hand them your phone on the home page. Say: "Find something here you didn't know you had." Then be quiet.
Write down: what they tapped first, what they found, and whether they said "wait, really?" Ask: "Who would you send this to?"
Five people is enough to see a pattern.

## Twenty minutes, sitting down

Five to eight people, 20 minutes each, on their own phone. Try for a first-year, a transfer, a commuter, someone outside STEM, and someone who uses larger text or a screen reader. Ask before you take notes. No recording, no names.

Say: "I'm testing the site, not you. Talk out loud. I can't help until the end."

1. "What is this for?" Give them five seconds, then hide the screen.
2. "You have $12 until Friday. Find food."
3. "You want an internship in your field and have no experience. What would you do today?"
4. "You have 15 minutes before class. Find something to do."
5. "Save something, close the site, and find it again."
6. "A friend is having a rough night. Where would you go?"

New in v32. Pick two of these:

7. "You failed a class you need. What would you do first?"
8. "You need a recommendation letter and no professor knows you."
9. "Find something you could apply for, and start it."
10. "Plan next week so it includes one thing you love."

New in v33. Pick one:

11. "Tell it your real situation. Is the plan right?" (What would you do if you were me)
12. "Find a way to make your first $20 with your major."
13. "You know nobody in your field. What do you do this week?"

Write down: finished or not, seconds, first tap, and anything they said twice.
Ask at the end: "What would make you open this again?" and "What felt like too much?"

Fix anything two people trip on. Good enough to launch: everyone finishes 2 and 6, and four of five finish the rest.

## The 10 to 20 student round (use this one before sharing wider)
**Who:** 3 first-years, 3 transfers, 2 commuters, 2 international students, 2 first-gen, 2 outside STEM, 1 who uses large text or a screen reader, 1 who's working a lot of hours. One person can count twice. Ask people you already know first. Nobody needs to tell you why they fit.

**Week 1, five people, in person, 15 minutes each.** Their own phone. Ask before taking notes. No recording, no names.
1. "What is this for?" Five seconds, then hide it.
2. "Type something you actually needed help with this quarter. Keep it to yourself if you want." Did the first answer help? Yes, kind of, no. **This is the most important task.** Search was only tested on made-up questions.
3. "You have $12 until Friday."
4. "You want a paid summer. What would you do tonight?"
5. "Find somewhere on campus you've never been."
6. "Something here is wrong. Tell me." (Do they find **Tell me what to fix**?)

Fix what two people trip on. Then **week 2, five more**, and **week 3, the rest**, with the link and `#test` by text.

**Write down for each task:** did it, seconds, first tap, and their words. For task 2, ask if they'd let you write down the question, without their name. Those go in `scripts/search-model/train3.txt`.

**Stop and fix before continuing if** anyone gets wrong emergency help, a wrong deadline, or a dead phone number.

**Ready to share wider when** 8 of 10 people say their own question got a useful first answer, everyone finishes task 3, and nobody hits a wrong fact.

## Seven days later

Send one message: "Did you open it again? For what? Did it help you actually do anything?" Count only real actions: applied, emailed, went, booked, got an answer. Three of eight doing one real thing is a good first result. Nobody has run this test yet. Browser simulations don't count as students.

## Is it working? Numbers that mean something
| What | Good sign |
|---|---|
| Finds food or help in under 60 seconds | 5 of 5 people |
| Finds something they didn't know | 4 of 5 |
| Opens it again within 7 days without being asked | 3 of 8 |
| Did one real thing (applied, emailed, booked, went) | 3 of 8 |
| Says "too much" | Fewer than 2 of 8 |

Visits and likes don't count. Ask; don't track.
