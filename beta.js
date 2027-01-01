/* Slug Secrets: private feedback and optional usage counts. Both stay invisible and silent until config.js is filled in.
   The rules live here so they are easy to read and test (tests/beta.test.mjs). */
window.SSBeta = (() => {
  const KINDS = [['Report a bug', 'Something broke or looks wrong'], ['Incorrect information', 'A fact, date, price or link is off'], ['Suggest a resource', 'Something students should know about'], ['Suggest a feature', 'Something the app should do'], ['Something I couldn’t find', 'I looked and it wasn’t here'], ['General feedback', 'Anything else'], ['Quick check-in', 'Five short questions, about a minute']];
  /* ---------- feedback ---------- */
  // Connected only with a real Google Form address and the field that holds the kind of feedback. Anything else counts as not connected.
  const connected = c => !!(c && /^https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]{20,}\/viewform$/.test(c.url || '') && /^entry\.\d+$/.test(c.kindField || ''));
  const PRIVATE = /^(help|sos|lost|friend|search|me|ifi|ifme|foryou|timeline|savings|graduating|share|test|use|missing|next|start|qualify|weekplan|letters|comeback|crew|transfer|behind|getahead|gradschool|money|housing|dream|say|tool|day|do|afford|class|c\/broke|first\/|plan)/; // pages that could hint at someone's situation or schedule
  const pageName = hash => { const h = String(hash || '').replace(/^#/, '') || 'home'; return PRIVATE.test(h) ? 'not included, to protect your privacy' : h.slice(0, 80); };
  const link = (c, kind, hash, version) => { const q = new URLSearchParams({ usp: 'pp_url', [c.kindField]: kind }); if (/^entry\.\d+$/.test(c.pageField || '')) q.set(c.pageField, `${pageName(hash)} (v${version})`); return c.url + '?' + q; };

  /* ---------- usage counts ---------- */
  // Sends nothing unless a provider is set AND approved is true. Never sends searches, typed text, ids for people, or anything on the pages below.
  const SENSITIVE_CATS = ['Health'], ok = /^[a-z0-9-]{1,40}$/;
  const make = ({ cfg, store, nav, features, resources, send }) => {
    const on = () => !!(cfg && cfg.provider && cfg.approved === true) && !store.get('noana', 0) && nav.doNotTrack !== '1' && nav.globalPrivacyControl !== true;
    const count = (name, title) => { if (on()) send(name, title || name); };
    const safeF = Object.fromEntries(features.filter(f => !f.s && !f.c.some(c => ['sos', 'health'].includes(c)) && !PRIVATE.test(f.go)).map(f => [f.go, f.id]));
    const hush = new Set(features.filter(f => f.s || f.c.some(c => ['sos', 'health'].includes(c))).map(f => f.go));
    const safeR = id => { if (hush.has('r/' + id)) return false; const r = resources[id]; return !!r && ok.test(id) && r.$ !== 'need' && !SENSITIVE_CATS.includes(r.c); };
    let first = true, last = null, now = () => Date.now();
    return {
      on,
      page(hash) { // one per page: the feature or resource, or nothing at all
        if (!on()) return; const h = String(hash || '').replace(/^#/, '') || 'home';
        if (last && !h.startsWith('r/') && now() - last[1] < 5000) count('left-quickly-' + last[0]); last = null; // opened a tool and left within 5 seconds: a hint that a name or page is confusing
        if (first) { first = false; const seen = store.get('seen', 0); count(seen ? 'visit-returning' : 'visit-new'); if (!seen) store.set('seen', 1); }
        if (h === 'home') return count('page-home'); const r = /^r\/([\w-]+)$/.exec(h); if (r) return safeR(r[1]) ? count('resource-' + r[1]) : undefined;
        if (safeF[h]) { count('feature-' + safeF[h]); last = [safeF[h], now()]; }
      },
      out(id) { if (safeR(id)) count('official-link-' + id); },
      welcome(what) { if (/^welcome-(finished|skipped)$/.test(what)) count(what); }, // only that it happened, never the answers
      shared() { count('shared'); },        // that something was shared, never what
      searchMiss() { count('search-no-results'); } // how many, never the words
    };
  };
  return { KINDS, connected, link, pageName, make };
})();
