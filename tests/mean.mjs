// Search reads mean.js and mentor.js the first time someone searches. Tests load them up front so each search answers right away.
const add = (w, f, g) => w[g] ? Promise.resolve() : new Promise((ok, no) => { const s = w.document.createElement('script'); s.src = f; s.onload = ok; s.onerror = no; w.document.head.append(s); });
export const mean = async w => { await add(w, 'mean.js', 'SSMean'); await add(w, 'mentor.js', 'SSMentor'); };
