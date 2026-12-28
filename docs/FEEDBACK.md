# Private feedback

Feedback goes to a Google Form that only you can read. The **Give feedback** button stays hidden until the form is connected, so nobody writes into a void.

1. Open https://script.google.com, make a new project, and paste everything in `tools/make-feedback-form.gs`.
2. Press **Run** and allow it. Google will warn that the app is unverified, because you just made it.
3. Open **Execution log** and copy the `feedback: {...}` line into `config.js`.
4. Deploy, tap **Give feedback** on the site, and send yourself one test.

The form asks for the kind of feedback, what happened, the page, and an optional way to reply. It doesn't collect email addresses or need a sign-in. You get an email for each one.

**Quick check-in** is one of the choices. It asks five optional questions: what were you looking for, did you find it, was anything confusing, what would make you come back, what should I improve.

**What it needs:** only a Google account (use a personal Gmail, since a school account may force sign-in). No server and no cost. Answers live in your Google Drive. The form script hasn't been run yet, so send yourself one test of each path before trusting it.

The site never sends the page name from help, search, My UCSC, My Day or class pages. Delete responses you no longer need at the end of each quarter.
