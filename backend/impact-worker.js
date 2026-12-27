/* Slug Secrets anonymous impact counter: a Cloudflare Worker with one KV namespace (binding: IMPACT).
   NOT DEPLOYED. See docs/IMPACT.md for setup.

   What it accepts (POST /report): { o: outcome, w: "2027-W03", r: resourceId | null, s: dollars rounded to $10 (0-5000) }
   What it never receives: names, emails, IP-based IDs, free text, search terms, or the resource for sensitive services
   (the app sends r: null for health, food, housing and emergency resources).
   What it stores: running totals only. No individual reports are kept, so there is nothing personal to leak.
   What it shows (GET /stats): totals, with any count under MIN removed. */
const OUTCOMES = ['help', 'tutoring', 'food', 'funding', 'joined', 'borrowed', 'saved', 'fun'];
const MIN = 20;
const cors = origin => ({ 'access-control-allow-origin': origin, 'access-control-allow-methods': 'GET,POST', 'access-control-allow-headers': 'content-type', 'cache-control': 'no-store' });
export default {
  async fetch(req, env) {
    const origin = env.ALLOWED_ORIGIN || '*';
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(origin) });
    if (req.method === 'POST' && url.pathname === '/report') {
      let b; try { b = await req.json(); } catch { return new Response('bad json', { status: 400, headers: cors(origin) }); }
      if (!OUTCOMES.includes(b.o) || !/^\d{4}-W\d{2}$/.test(b.w || '')) return new Response('bad report', { status: 400, headers: cors(origin) });
      const r = typeof b.r === 'string' && /^[a-z0-9-]{1,40}$/.test(b.r) ? b.r : null;
      const s = Math.max(0, Math.min(5000, Math.round((+b.s || 0) / 10) * 10));
      const t = JSON.parse((await env.IMPACT.get('totals')) || '{"total":0,"outcomes":{},"byResource":{},"saved":0}');
      t.total++; t.outcomes[b.o] = (t.outcomes[b.o] || 0) + 1; if (r) t.byResource[r] = (t.byResource[r] || 0) + 1; t.saved += s;
      await env.IMPACT.put('totals', JSON.stringify(t)); // last-write-wins is fine for rough community totals
      return new Response('ok', { headers: cors(origin) });
    }
    if (req.method === 'GET' && url.pathname === '/stats') {
      const t = JSON.parse((await env.IMPACT.get('totals')) || '{"total":0,"outcomes":{},"byResource":{},"saved":0}');
      const keep = o => Object.fromEntries(Object.entries(o).filter(([, n]) => n >= MIN));
      return Response.json({ total: t.total >= MIN ? t.total : 0, outcomes: keep(t.outcomes), byResource: keep(t.byResource), saved: t.total >= MIN ? t.saved : 0 }, { headers: cors(origin) });
    }
    return new Response('not found', { status: 404, headers: cors(origin) });
  }
};
