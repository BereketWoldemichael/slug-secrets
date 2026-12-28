# Usage counts (optional, off)

Nothing is sent unless `analytics.provider` is set **and** `analytics.approved` is `true` in `config.js`. The rules are in `beta.js` and tested in `tests/beta.test.mjs`.

| Question | What is counted |
|---|---|
| Unique visitors | The provider's own daily visitor count |
| Returning visitors | `visit-new` or `visit-returning`, from a yes/no kept on the device. No ID |
| Most-used features | `feature-food`, `feature-map`, and so on |
| Popular resources | `resource-<id>` |
| Official link clicks | `official-link-<id>` |
| Sharing | `shared`. Never what was shared |
| Welcome | `welcome-finished` or `welcome-skipped`. Never the answers |
| Confusing pages | `left-quickly-<id>`: a tool someone opened and left within 5 seconds |
| Overlooked features | Features in `features.js` with a low or missing `feature-<id>` count |
| Failed searches | `search-no-results`. A number only, never the words |

**Never counted:** search words, anything typed, help pages, survival guides, Help a Friend, health or need-based resources, My UCSC, My Day, class pages, the quiz, message templates.
**Always respected:** Do Not Track, Global Privacy Control, and the "Don't count me" box in About.
**Know this first:** like any website, the counting service sees the visitor's IP address when a count arrives. GoatCounter says it doesn't store it. In GoatCounter's settings, turn off location, language, screen size and individual pageviews. "Returning" resets if someone clears their browser.

To turn on: make a free account at goatcounter.com, then set `analytics: { approved: true, provider: 'goatcounter', code: 'yourcode', domain: '' }` and update PRIVACY.md.
