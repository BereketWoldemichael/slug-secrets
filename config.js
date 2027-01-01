/* Site settings. No secrets belong here: this file is public.
   siteUrl: the public address once deployed, e.g. "https://bereketwoldemichael.github.io/slug-secrets/".
            Turns on share links (#r/<id>), story-card downloads and offline support.
   repoUrl: the GitHub repository. Turns on "Suggest a secret", "Report outdated info" and Pass It Forward via GitHub issue forms.
   passItForwardUrl: optional form for advice submissions (otherwise the GitHub issue form is used when repoUrl is set).
   storiesFormUrl: a PRIVATE form (e.g. Google Forms) for personal student stories. Stories never go to public GitHub issues.
   impactUrl: optional anonymous "it helped" counter (see docs/IMPACT.md). Empty = reports stay on each student's device.
   impactMinCount: community numbers smaller than this are never shown (minimum 10, default 20).
   classLinkFormUrl: a PRIVATE form for class Discord/group-chat submissions (moderated before listing). Preferred over GitHub.
   reportFormUrl: a form for reporting expired, unsafe or spam listings (otherwise the GitHub issue form when repoUrl is set).
   communitySubmissions: false, // true = allow public GitHub issue forms for class groups and advice (only when someone moderates)
  analytics: optional privacy-friendly page counts (see docs/ANALYTICS.md).
              { provider: 'goatcounter', code: 'yourcode' } or { provider: 'plausible', domain: 'your.site' }.
              Only top-level sections are counted. Never searches, help pages or anything typed. */
window.SS_CONFIG = {
  photoForm: '', // a form link opens student photo submissions. See docs/PHOTO-SUBMISSIONS.md
  siteUrl: 'https://bereketwoldemichael.github.io/slug-secrets/',
  repoUrl: 'https://github.com/BereketWoldemichael/slug-secrets',
  passItForwardUrl: '',
  storiesFormUrl: '',
  impactUrl: '',
  classLinkFormUrl: '',
  reportFormUrl: '',
  impactMinCount: 20,
  communitySubmissions: false, // true = allow public GitHub issue forms for class groups and advice (only when someone moderates)
  // Private feedback (docs/FEEDBACK.md). Empty = the feedback button stays hidden.
  shareUrl: '', // the #share form (tools/make-feedback-form.gs, makeShareForm). Empty = drafts stay on the student's device. Read docs/MODERATION.md before turning it on
  feedback: { url: '', kindField: '', pageField: '' },
  // Slug Pickup (docs/PICKUP.md). Off. 'preview' = this device only. 'live' = needs url and key, and the database must be open too.
  pickup: { on: false, mode: 'preview', url: '', key: '' },
  // Usage counts (docs/ANALYTICS.md). Nothing is sent unless provider is set AND approved is true.
  analytics: { approved: false, provider: '', code: '', domain: '' }
};
