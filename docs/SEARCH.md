# How search understands people

1. **Danger first.** Written rules, plus a small model that reads for danger. If either one is worried, CAPS, 988 and 911 go on top. If it only sounds heavy, the numbers go on top and the normal answer stays under them.
2. **Written answers.** About 300 rules for specific things.
3. **Meaning.** `mean.js` is a small table (about 510 KB compressed, loaded the first time someone uses search). It sorts a sentence into one of 128 needs. If it's sure and the rules disagree, it wins. If it's not sure, it adds “Or did you mean”.

It runs on the phone. Nothing typed is sent anywhere or saved.

## Scores
Each set was written by a separate AI writer that never saw the site, sealed, and scored once. Then it became practice. **No real student wrote these**, so expect real use to be different, probably lower.

| Set | v33 | New search, first time it saw them |
|---|---|---|
| B, 250 questions | 55% | 88% |
| **C, 300 questions, after one more round** | **64%** | **91%. 94% counting “Or did you mean”** |
| B danger messages, 30 | 14 caught | 29 caught |
| **C danger messages, 50** | **22 caught** | **48 caught** |
| C normal messages that got a crisis screen, 50 | 7 | 7 |

### V35
| Set, scored once | v34 | v35 |
|---|---|---|
| D, 300 questions, after the first round of changes | 270 (90%) | 273 (91%) |
| **E, 300 questions, after the second round** | **273 (91%)** | **276 (92%). 284 (95%) counting “Or did you mean”** |
| D, 60 danger messages | 57 caught | 60 caught |
| **E, 60 danger messages** | **56 caught** | **58 caught** |
| E, 60 normal messages that got the crisis screen | 4 | 2 |

After E was scored, a few rules were fixed from its misses, so its score now means nothing. What we learned: on new questions, the model is right 99% of the time when it's 60% sure or more, so it now beats the older written rules sooner. Most misses left are long, indirect messages.

After that, the misses were added to the practice examples, so A, B, C and the danger set now score 99 to 100%. That number says nothing about new questions. The goal was 95% and it isn't there yet.

An answer counts as right when one of its first links belongs to a need the writer listed.

## Make it better
Real questions beat invented ones. When students send “Not what you meant?” notes, add a line to `scripts/search-model/train3.txt` (`need|question;question`), then, in that folder: `python3 corpus.py && python3 train.py k=32 final && python3 export.py`. Needs numpy, scikit-learn, onnxruntime, tokenizers, and two free downloads named at the top of `teach.py` and in `corpus.py`. Before you ship: `node --test tests/v34.test.mjs`. Never ship if a danger phrase is missed.

Get a new sealed set before you claim a new score.

Credits: the teacher is all-MiniLM-L6-v2 (Apache 2.0). The word list comes from wink-embeddings-sg-100d (MIT). Neither is shipped.
