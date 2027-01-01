// Wait for the page, not for a guess. Waits ms, then until every file the page asked for has arrived and had a moment to draw.
// Fixed pauses were the cause of most "Some jobs were not successful" emails: fine on a fast laptop, too short on a busy GitHub machine.
const t = ms => new Promise(r => setTimeout(r, ms));
export const settle = async (w, ms = 0) => { await t(ms); for (let quiet = 0, i = 0; quiet < 2 && i < 3000 && w.document; i++) { if (w.SSLoads > 0) quiet = 0; else quiet++; await t(10); } };
// until(f): asks again until it's true, or gives up after ms and returns what it got
export const until = async (f, ms = 20000) => { const end = Date.now() + ms; for (;;) { const v = f(); if (v || Date.now() > end) return v; await t(20); } };
