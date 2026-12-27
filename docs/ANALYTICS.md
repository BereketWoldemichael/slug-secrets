# Analytics (optional, off by default)

Slug Secrets works without any analytics. If you want to know whether people actually use it (useful for showing impact to the university), turn on one of these privacy-friendly, cookie-free options in `config.js`.

| Option | Cost | Setup |
|---|---|---|
| **GoatCounter** (recommended) | Free for non-commercial use | Sign up at goatcounter.com, pick a code, set `analytics: { provider: 'goatcounter', code: 'yourcode' }` |
| **Plausible** | Paid | Add your site, set `analytics: { provider: 'plausible', domain: 'your.site' }` |

## What gets counted

- Only the **top-level section** a visitor opens: `/home`, `/explore`, `/money`, `/plan`, or `/other`.
- **Never**: the Help section, search terms, anything typed, which resources someone opened, profile choices, or the If I Were You / I Feel Lost pages.
- No cookies, no cross-site tracking, no personal data.

If you turn analytics on, the About page's privacy text updates automatically. Also update `PRIVACY.md`.
