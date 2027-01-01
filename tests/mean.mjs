// Search reads mean.js the first time someone searches. Tests load it up front so each search answers right away.
export const mean = w => w.SSMean ? Promise.resolve() : new Promise((ok, no) => { const s = w.document.createElement('script'); s.src = 'mean.js'; s.onload = ok; s.onerror = no; w.document.head.append(s); });
