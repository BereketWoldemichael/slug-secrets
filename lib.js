/* Slug Secrets pure helpers. No DOM. Works in the browser (window.SSLib) and in Node (require). */
(function (root, factory) {
  const lib = factory();
  if (typeof module === 'object' && module.exports) module.exports = lib;
  else root.SSLib = lib;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* UCSC grade points (registrar: A- 3.7, B- 2.7, C+ 2.3 ...). P/NP and W are not in the GPA. */
  const GRADE_POINTS = { 'A+': 4.0, 'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'D-': 0.7, 'F': 0 };

  /** rows: [{credits, grade}], prior: {gpa, credits} optional. Returns {gpa, credits} or null. */
  function gpa(rows, prior) {
    let pts = 0, cr = 0;
    for (const r of rows || []) {
      const c = Number(r.credits);
      if (!(c > 0) || !(r.grade in GRADE_POINTS)) continue;
      pts += GRADE_POINTS[r.grade] * c; cr += c;
    }
    const pg = Number(prior?.gpa), pc = Number(prior?.credits);
    if (pc > 0 && pg >= 0 && pg <= 4) { pts += pg * pc; cr += pc; }
    return cr ? { gpa: Math.round(pts / cr * 1000) / 1000, credits: cr } : null;
  }

  /** Score needed on the final (percent) to reach target, given current percent and final weight percent. */
  function finalNeeded(current, weight, target) {
    const c = Number(current), w = Number(weight) / 100, t = Number(target);
    if (!(w > 0 && w <= 1) || isNaN(c) || isNaN(t)) return null;
    return Math.round(((t - c * (1 - w)) / w) * 10) / 10;
  }

  /** Split rent by weights (e.g. room size) plus shared costs split evenly. Returns cents-accurate shares. */
  function rentSplit(rent, shared, people) {
    const R = Math.round(Number(rent) * 100) || 0, S = Math.round(Number(shared) * 100) || 0;
    const ps = (people || []).filter(p => Number(p.weight) > 0);
    if (!ps.length) return [];
    const tw = ps.reduce((a, p) => a + Number(p.weight), 0);
    let shares = ps.map(p => Math.floor(R * Number(p.weight) / tw) + Math.floor(S / ps.length));
    let left = R + S - shares.reduce((a, b) => a + b, 0);
    for (let i = 0; left > 0; i = (i + 1) % shares.length, left--) shares[i]++;
    return ps.map((p, i) => ({ name: p.name, amount: shares[i] / 100 }));
  }

  /** Monthly budget: incomes and expenses as [{label, amount}]. */
  function budget(incomes, expenses) {
    const sum = a => (a || []).reduce((s, x) => s + (Number(x.amount) || 0), 0);
    const inc = sum(incomes), exp = sum(expenses);
    return { income: inc, expenses: exp, left: Math.round((inc - exp) * 100) / 100 };
  }

  /* ---------- hours ("usually open") ---------- */
  const toMin = s => { const [h, m] = String(s).split(':').map(Number); return h * 60 + (m || 0); };
  const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  /**
   * item: {through?, special:[{d, open, close}], always?, rules:[{days:[0-6], open:'HH:MM', close:'HH:MM'}], closed:[{from,to,why}], inQuarterOnly?}
   * ctx: {inQuarter:boolean}. Returns {state:'open'|'closed'|'paused'|'unknown', why, until}
   */
  function hoursStatus(item, now, ctx) {
    const day = ymd(now);
    if (item.through && day > item.through) return { state: 'unknown' }; // the posted schedule ran out. Never guess past it
    const odd = (item.special || []).find(x => x.d === day); if (odd) { const m = now.getHours() * 60 + now.getMinutes(); return m >= toMin(odd.open) && m < toMin(odd.close) ? { state: 'open', until: odd.close } : { state: 'closed', why: 'Short hours today' }; }
    for (const c of item.closed || []) if (day >= c.from && day <= c.to) return { state: 'paused', why: c.why };
    if (item.inQuarterOnly && ctx && ctx.inQuarter === false) return { state: 'paused', why: 'Runs only during the quarter' };
    if (item.always) return { state: 'open', why: '24/7' };
    const m = now.getHours() * 60 + now.getMinutes(), dow = now.getDay(), yday = (dow + 6) % 7;
    for (const r of item.rules || []) {
      const o = toMin(r.open), c = toMin(r.close);
      if (c > o) { if (r.days.includes(dow) && m >= o && m < c) return { state: 'open', until: r.close }; }
      else { // closes after midnight
        if (r.days.includes(dow) && m >= o) return { state: 'open', until: r.close };
        if (r.days.includes(yday) && m < c) return { state: 'open', until: r.close };
      }
    }
    return item.rules?.length ? { state: 'closed' } : { state: 'unknown' };
  }
  const fmtTime = s => { let [h, m] = s.split(':').map(Number); if (h === 24) h = 0; const ap = h >= 12 ? 'pm' : 'am'; const hh = h % 12 || 12; return m ? `${hh}:${String(m).padStart(2, '0')}${ap}` : `${hh}${ap}`; };

  /* ---------- iCalendar (events feed) ---------- */
  function parseICS(text) {
    const lines = String(text).replace(/\r\n/g, '\n').replace(/\n[ \t]/g, '').split('\n');
    const out = []; let ev = null;
    const unesc = v => v.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1');
    const toDate = (v, params) => {
      const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/.exec(v.trim()); if (!m) return null;
      if (!m[4]) return { date: `${m[1]}-${m[2]}-${m[3]}`, allDay: true };
      const iso = `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}${m[7] ? 'Z' : ''}`;
      return { date: iso, tz: m[7] ? 'UTC' : (params.TZID || null) };
    };
    for (const raw of lines) {
      if (raw === 'BEGIN:VEVENT') { ev = {}; continue; }
      if (raw === 'END:VEVENT') { if (ev && ev.title && ev.start) out.push(ev); ev = null; continue; }
      if (!ev) continue;
      const i = raw.indexOf(':'); if (i < 0) continue;
      const head = raw.slice(0, i), val = raw.slice(i + 1);
      const [name, ...ps] = head.split(';'); const params = Object.fromEntries(ps.map(p => p.split('=')));
      if (name === 'SUMMARY') ev.title = unesc(val);
      else if (name === 'DESCRIPTION') ev.description = unesc(val);
      else if (name === 'LOCATION') ev.location = unesc(val);
      else if (name === 'URL') ev.url = val.trim();
      else if (name === 'UID') ev.uid = val.trim();
      else if (name === 'DTSTART') ev.start = toDate(val, params);
      else if (name === 'DTEND') ev.end = toDate(val, params);
      else if (name === 'CATEGORIES') ev.categories = unesc(val).split(',').map(s => s.trim());
    }
    return out;
  }
  const FOOD_RE = /\bfree (food|lunch|dinner|breakfast|pizza|snacks|boba|coffee|meal)s?\b|\b(food|snacks|refreshments|pizza|lunch|dinner|breakfast) (will be )?(provided|served)\b|\bpancake|\bbrunch\b/i;
  const isFreeFood = ev => FOOD_RE.test((ev.title || '') + ' ' + (ev.description || ''));


  /* ---------- fuzzy matching (typos, synonyms, abbreviations) ---------- */
  const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').replace(/[^a-z0-9&+ ]/g, ' ').replace(/\s+/g, ' ').trim();
  const STOP = new Set('i im a an the to and or of for my me need needs want wanna buy buying purchase get getting cheap cheaper free some new where can is it do does any good best on in at with without should looking look find'.split(' '));
  const tokens = s => norm(s).split(' ').filter(t => t && !STOP.has(t));
  function editDistance(a, b, max = 2) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      let rowMin = Infinity;
      for (let j = 1; j <= b.length; j++) {
        const c = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        rowMin = Math.min(rowMin, d[i][j]);
      }
      if (rowMin > max) return max + 1;
    }
    return d[a.length][b.length];
  }
  const tolerance = n => n <= 3 ? 0 : n <= 5 ? 1 : 2;
  /** Score how well a query matches a list of words/phrases. 0 = no match. */
  function fuzzyScore(query, words) {
    const q = tokens(query); if (!q.length) return 0;
    const W = words.map(norm).filter(Boolean); const joined = ' ' + W.join(' ') + ' ', nq = ' ' + q.join(' ') + ' ';
    let score = 0;
    for (const t of q) {
      let best = 0;
      for (const w of W) {
        if (w === t) { best = 4; break; }
        if (t.length >= 3 && w.startsWith(t)) best = Math.max(best, 3);
        else if (w.length >= 4 && t.startsWith(w)) best = Math.max(best, 3);
        else { const tol = tolerance(Math.min(t.length, w.length)); if (tol && editDistance(t, w, tol) <= tol) best = Math.max(best, 2); }
      }
      score += best;
    }
    if (q.length > 1 && joined.includes(nq)) score += 3;
    return score;
  }
  /** Rank Before You Buy entries for a query. */
  function rankBuy(query, entries) {
    return entries.map(e => ({ e, s: fuzzyScore(query, [...e.kw, ...norm(e.k).split(' ')]) })).filter(x => x.s >= 2).sort((a, b) => b.s - a.s);
  }


  /* ---------- v9 search: intent + synonyms + typo tolerance ---------- */
  const FOOD_WORDS = ['food','eat','eating','hungry','starving','meal','meals','breakfast','brunch','lunch','dinner','late night','snack','snacks','menu','menus','dining','dining hall','cafe','café','coffee','boba','tea','pizza','burger','burgers','hamburger','cheeseburger','fries','chicken','tenders','wings','pasta','spaghetti','noodles','ramen','pho','sushi','rice','tacos','taco','burrito','burritos','quesadilla','salad','sandwich','sandwiches','wrap','soup','curry','stir fry','dumplings','bagel','pancakes','waffles','eggs','omelet','oatmeal','cereal','smoothie','dessert','cookies','ice cream','vegan','vegetarian','halal','kosher','gluten free','gluten-free','dairy free','plant based','plant-based','tofu','fish','beef','pork','turkey','bbq','fruit','groceries','grocery','swipes','pantry','food bank'];
  const COURSE_CUES = /\b(class|classes|course|courses|units?|credits?|ge|major|minor|professor|prof|lecture|catalog|enroll|enrollment|syllabus|quarter|seminar)\b|\b[a-z]{2,5}\s?-?\d{1,3}[a-z]?\b/i;
  const SYN = {
    burger: ['hamburger','cheeseburger','burgers','grill'], pizza: ['pizzas','flatbread'], chicken: ['tenders','wings','poultry'], vegan: ['plant based','plant-based','vegetarian'],
    sushi: ['poke','rolls'], pasta: ['spaghetti','noodles','penne','mac'], breakfast: ['brunch','eggs','pancakes','waffles','bagel'], coffee: ['cafe','café','espresso','latte'],
    gym: ['rec','recreation','fitness','workout','weights','east field house','wellness center'], laptop: ['computer','chromebook','pc','macbook','charger'],
    bus: ['metro','loop','shuttle','transit','ride'], print: ['printing','printer','printers'], therapy: ['counseling','counselor','caps','therapist','mental health'],
    doctor: ['health center','medical','clinic','sick','nurse'], sick: ['ill','fever','flu','covid','doctor'], job: ['jobs','work','hiring','employment','paid','paycheck','handshake'],
    money: ['cash','broke','funds','financial','grant','scholarship'], textbook: ['textbooks','book','books','course materials','reader'], study: ['studying','study room','study rooms','quiet'],
    friends: ['people','lonely','meet','social','community','club','clubs'], free: ['no cost','complimentary','gratis'], housing: ['apartment','rent','dorm','evicted','homeless','place to live'],
    tutoring: ['tutor','tutors','help with class','si','study group'], camera: ['dslr','video camera','gopro','filming'], wifi: ['internet','eduroam','hotspot'],
    weather: ['rain','forecast','temperature','fog'], insurance: ['ship','uninsured','insured','medi-cal','waived'], contraception: ['birth','condoms','plan b','contraceptive'],
    evict: ['eviction','evicted','landlord','lease'], parking: ['car','taps','permit','transportation'], surf: ['surfing','surfboard','waves'], hike: ['hiking','hikes','trail','trails'],
    fun: ['weekend','bored','things to do','tonight','hang out'], pantry: ['pantries','food bank','groceries','free food'], events: ['event','things to do','tonight','this weekend','fun'], hours: ['open','opening','closing','closed','schedule']
  };
  const SYN_INV = {}; for (const [k, v] of Object.entries(SYN)) { SYN_INV[k] = k; v.forEach(x => { SYN_INV[x] = k; }); }
  const STOPS = new Set(['cant','can\'t','can’t','dont','wont','cannot','anything','student','students','campus','someone','something','the','a','an','to','for','and','or','of','in','on','at','is','are','i','me','my','im','i\'m','want','need','get','find','where','can','do','does','how','what','some','any','with','near','today','now','ucsc','please','there','is','it','be','go','have','where\'s','whats','what\'s','who','you','your']);
  const FOOD_SET = new Set(FOOD_WORDS);
  // the quieter ways people say it. When in doubt, show the crisis numbers
  const DARK = /\b(i|just) (just |really )?want (it|it all|everything|all of (it|this)|my life) (all |just )?to (end|be over)\b|\bready for it (all )?to (end|be over)\b|\b(don'?t|dont|can'?t|cant|cannot|do not|no longer) (really |even )?(see|have|find|know|feel|got) (a |any |the |much )?(reason|point) (to|in|of|for) (keep\w* (going|living|on|trying)|go(ing)? on|liv(e|ing)|be(ing)? (here|alive)|wak(e|ing)|anything|any of (this|it)|it)\b|\b(no|any|a|one) reason (to|for) (keep (going|living)|me to (live|be here|stay|keep going)|wak(e|ing) up)|\bwhy (do i |should i |even |bother )(even )?(keep (going|living)|stay alive|be alive|exist|living)\b|\b(don'?t|dont|can'?t|cant) (want to |wanna )?(keep|go on) (living|existing|doing this|like this)( like this)?( anymore)?$|\b(tired|sick) of (being alive|existing|being here anymore)|\bend(ing)? (things|it all|it|everything|my life)\b.{0,20}\b(tonight|today|tomorrow|soon|now|for good|forever)\b|\bthink\w* (about|of) (ending|not (being here|living|waking up))|\bnot (be|being) (alive|here) anymore|\b(everyone|everybody|they|people|world|family|friends).{0,20}better off (without me|if i)|better off without me|\b(point|reason) (of|in|to) (living|being alive|live|stay alive|keep living|life)\b|\bno reason to (live|be here|go on)|\b(cut|burn(ed|ing)?|starv(e|ed|ing)) myself\b(?! (off|a\b|some|shaving|cooking|on\b|out|making|with))|\bwish i (was|were|wasn'?t|weren'?t|had|never|could)( never| not)? (dead|gone|alive|born|woke|been born|die)|\b(said|saying|say) (goodbye|my goodbyes) to (everyone|everybody|my (friends|family|parents))|\bwrote (a|my) (suicide |goodbye )?(note|letter)s?( to| for)? ?(my (family|parents)|everyone|goodbye)?$|\b(to|and) (hurt|kill|harm) myself|\b(won'?t|wont|not going to) be (here|around|alive) (much longer|tomorrow|next)|\b(want|wanna|wish i could) (to )?(just )?(disappear|vanish)\b(?! (from (social|insta|tiktok|the internet|online)|to (the|a|my)\b|into|on (a|vacation)|for (a|an|the|one)\b))|\bpoint (of|in) (any of (this|it)|anything|it all|trying|going on)( anymore)?$|\bpoint (of|in) (any of (this|it)|it all)\b|\b(there'?s|there is|see) no point (anymore|in (anything|going on|trying|being))|\bnothing matters anymore|\b(don'?t|dont) want to (wake up|exist|be here)\b|\bcan'?t go on\b|\b(no ?one|nobody|not (a )?(single )?(one|soul|person)) (would|will|'?d|is going to|gonna) (even )?(miss|notice|care|cry)\b.{0,24}(me|gone|i (die|died|left|disappear))|\b(no ?one|nobody) (would|will|'?d) miss me\b(?! (at|in|on) (the|a|my|our) )|\b(want|wanna|wish|rather|ready|like|dream) (to |i (was|were) |is to )?(just )?be(ing)? (dead|gone forever|nothing|no one|nobody)\b(?!'s| (week|last|first))|\b(would|'?d) rather (be dead|die|not (be here|exist|wake))|\b(become|being|be) (nothing|dead)\b$|(?<!\b(do|how to|she|he|they|dad|mom|roommate|alarm|always) )(?<!how do i )\b(not|never) (wake|waking) up\b(?!.{0,16}(late|early|on time|for (class|work)|before|at \d|to my alarm))|\b(not|never) (have to )?(exist|existing)( anymore)?$|\b(tired|sick|done) (of|with) (living|being alive|life|existing)\b(?! (in|on|at|with|off|here|like|out of|near|next|sci\w*|drawing|insurance))|\b(fall|go to|going to) (asleep|sleep) and (not|never) wake\b|\b(hate|over) (being alive|living|existing)\b(?! (in|on|at|with|off|here|like|out of|near|next|room))|\b(my |this )?last (day|night|message|goodbye) (alive|on earth|ever)\b/i;
  /* Everyday sayings and schoolwork that only sound like danger. Kept narrow on purpose: one word about the person themself (SURE) and this never applies.
     Search still shows a quiet line with 988 under these. Reviewed by nobody yet. docs/CRISIS-REVIEW.md has the whole list for CAPS. */
  const SURE = /\b(kill(ing)? myself|end(ing)? (my life|it all|things)|suicidal|(hurt|cut|harm)(ting|ing)? myself|myself to sleep|no reason to|(want|wanna|wish|ready) (to |i was )?(die|dead)(?! (of|from|laughing|lol|inside|rn lol))|better off|goodbye|pills?|overdosed|took (a|too)|(don'?t|dont|do not) (want|wanna) (to )?(live|exist|be alive|wake up)|not (be )?alive|unalive|kms)\b/i;
  const JUST = /\b(die|dying|dead|died|death|kill\w*|murder\w*) (of|from|laughing|over|at|by) ?(the |this |my |that )?(laugh\w*|embarrass\w*|cringe|bored\w*|boredom|cute\w*|hunger|heat|stress of|second ?hand|awkward\w*|lecture|pun|joke|dehydration|homework)|(die|dying|dead) laughing|\b(paper|essay|article|research|sources?|statistics|stats|presentation|speech|poem|documentary|lecture|citation|book report|thesis|podcast|movie|film|show|game|squad|policy|prevention (club|policy|walk|week|training))\b.{0,50}(suicid\w*|self.?harm|depress\w*|overdos\w*|death|mental health)|(suicid\w*|self.?harm|depress\w*|overdos\w*|death).{0,50}\b(paper|essay|article|sources?|statistics|stats|presentation|documentary|policy|squad|class|course|lecture|movie|training|certif\w*|(for|as) (my |an? )?(ra|ca|ta|job|club|major|lifeguard))\b|without (hurting|killing|damaging) (the|my|a) (wall|door|paint|plant|grass|gpa|back|budget|wallet)|(stop|cancel|end|delete) .{0,16}(subscription|membership|lease|contract|emails?|notifications?|account)|worth it to live (on|off|in|at|near|with)|(around|here|gone|away|in town) (for|during|over) (the )?(spring|winter|summer|fall|thanksgiving) ?(break)?|(around|here|gone|away|in town) (next|this|on) \w+.{0,40}\b(turn (\w+ )?in|assignment|homework|class|lecture|section|quiz|exam|midterm|package|mail|shift|attend)|\b(rather|sooner) die than|dead week|cut my own (hair|bangs|fringe)|suicide prevention (club|week|walk|event|group|training|volunteer\w*)|drowning in (my |the |all this )?(laundry|homework|work|emails?|readings?|debt|assignments?|essays|labs?|notes|dishes|boxes)|shoot\w* (method|hoops|photos?|film|video|guard|a (film|video|scene|movie|short)|pool)|existing on (instant |cup )?(ramen|coffee|snacks|noodles)|(hill|stairs|walk|class|lab|chem\w*|orgo|calc\w*|cse ?\d*|math ?\d*|midterm|final|finals|exam|commute|prof\w*|roommate\w*|parking|waitlist)s? (is |are |was |has |have )?(literally |actually |gonna |going to |trying to |lowkey )*(kill\w*|murder\w*|ending|the death of) me/i;
  const justSaying = q => { q = String(q || '').replace(/[’‘]/g, "'"); return JUST.test(q) && !SURE.test(q.replace(/(want|wanna|going|gonna) (to )?(die|be dead) (of|from|laughing)/gi, '')); };
  function detectIntent(q) { const r = readIntent(q); if ((r.selfharm || r.urgent) && justSaying(q) && !/assault|rape|unsafe|abus|911|breath|unconscious|wake up|knife|gun\b/i.test(q)) r.selfharm = r.urgent = false; return r; }
  function readIntent(q) {
    const s = ' ' + norm(q) + ' ';
    const words = tokens(q);
    const foodHit = FOOD_WORDS.some(w => s.includes(' ' + w + ' ') || (w.length > 4 && words.some(t => t.length > 4 && editDistance(t, w, 1) <= 1)));
    const course = COURSE_CUES.test(q);
    return {
      urgent: /\b(suicid(?!\w* prevention (club|week|walk|event|group|training|volunteer))|kill myself|want to die|end my life|self.?harm|overdos(?!\w* (of|on) (homework|coffee|caffeine|sugar|boba|reading))|assault|rape|danger|unsafe|abuse|911|crisis)\w*/i.test(q),
      selfharm: /\b(have|got|holding|looking at|staring at|counting) (the |my |all (the|my) |a bunch of |enough )?(pills|meds|razor|rope|gun)\b.{0,20}(right here|in (my|front)|ready|next to me|out|now|hand)|\benough pills\b|(say(s|ing)?|said|told me|going to|gonna) .{0,16}\b(do it|end it)\b (tonight|today|now|soon)/i.test(q) && !/homework|essay|assignment|laundry|project|prescription|refill|pharmacy/i.test(q) || /\b(i |i just |just )?cut (myself )?(too|so|really|way too) deep\b(?!.{0,16}(finger|cook|onion|knife slipp|wood|paper))/i.test(q) || /\b(suicid(?!\w* prevention (club|week|walk|event|group|training|volunteer))|kill(ing)? (myself|my self)|(want|wanna|wish|ready) (to |i was |i were )?(die|dead)|better off dead|end (my life|it all)|want to end it|(dont|don't|don’t) (want|wanna) (to )?(be (here|alive)|live|exist|wake up)( anymore)?|self.?harm|(hurt|hurting|cut|cutting|harm|harming) myself(?! (some|a break|off|shaving|cooking|short|on a|at (the )?(gym|work)))|overdos(?!\w* (of|on) (the )?(homework|work|coffee|caffeine|sugar|boba|reading|studying|school|cute|fun)))\w*/i.test(q) || DARK.test(q) && !/\b(with|between) (my(?! (life|self|head))|him|her|them|the|this)\b|game|movie|show|essay|book|song|character/i.test(q),
      food: foodHit && !course, foodCourse: foodHit && course, course,
      job: /\b(job|jobs|work study|work-study|hiring|employment|part.?time|paid position|handshake|internship)s?\b/i.test(q),
      money: /\b(money|broke|afford|pay for|scholarship|grant|fafsa|financial aid|loan|rent|tuition|bill)s?\b/i.test(q),
      help: /\b(sick|hurt|lost|stolen|evict|homeless|harass|discriminat|grief|died|death|anxious|anxiety|depress|lonely|stress)\w*/i.test(q)
    };
  }
  const PHRASES = [[/birth control|plan b\b/g, 'contraception'], [/meal swipes?/g, 'swipes'], [/work[- ]study/g, 'workstudy job'], [/lost and found/g, 'lostfound lost'], [/things to do/g, 'fun']];
  function expandTokens(q) {
    q = String(q).toLowerCase(); PHRASES.forEach(([re, r]) => { q = q.replace(re, r); });
    const base = tokens(q).filter(t => !STOPS.has(t));
    const out = new Set(base);
    base.forEach(t => { if (t.length > 5 && t.endsWith('ing')) { out.add(t.slice(0, -3)); out.add(t.slice(0, -3) + 'e'); } if (t.length > 4 && t.endsWith('ed')) out.add(t.slice(0, -2));
      const k = SYN_INV[t] || SYN_INV[t.replace(/ing$/, '')] || SYN_INV[t.replace(/ing$/, 'e')] || (t.endsWith('s') ? SYN_INV[t.slice(0, -1)] : null); if (k) { out.add(k); (SYN[k] || []).forEach(x => x.split(' ').forEach(y => out.add(y))); } if (t.endsWith('s') && t.length > 3) out.add(t.slice(0, -1)); });
    return { base, all: [...out] };
  }
  // docs: [{type, id, title, kw, text, boost}] ; returns [{doc, score}]
  function searchDocs(docs, q, opts) {
    const intent = detectIntent(q); const { base, all } = expandTokens(q);
    if (!base.length) return { intent, results: [] };
    const phrase = norm(q);
    const res = [];
    if (!docs._vocab) { docs._vocab = new Set(); for (const d of docs) norm(d.title + ' ' + (d.kw || '') + ' ' + (d.text || '')).split(' ').forEach(w => docs._vocab.add(w)); }
    const V = docs._vocab; const fuzzyOK = new Set(base.filter(t => ![t, t.replace(/ing$/, ''), t.replace(/ing$/, 'e'), t.replace(/s$/, ''), t.replace(/ed$/, '')].some(x => V.has(x)) && !all.some(x => x !== t && V.has(x))));
    for (const d of docs) {
      const T = d._t || (d._t = norm(d.title)), K = d._k || (d._k = norm(d.kw || '')), X = d._x || (d._x = norm(d.text || ''));
      const TW = d._tw || (d._tw = T.split(' ')), KW = d._kw || (d._kw = K.split(' '));
      let sc = 0, hits = 0;
      for (const t of all) {
        const isBase = base.includes(t); const w = isBase ? 1 : 0.6;
        let h = 0;
        if (TW.includes(t)) h = 6; else if (KW.includes(t)) h = 4; else if (!isBase) h = t.length > 4 && X.includes(' ' + t + ' ') ? 1.2 : 0; else if (T.includes(t) && t.length > 3) h = 3; else if (isBase && X.includes(' ' + t) && t.length > 2) h = 1.5;
        else if (isBase && fuzzyOK.has(t) && t.length > 4 && (TW.some(x => x.length > 3 && editDistance(x, t, 1) <= 1) || KW.some(x => x.length > 3 && editDistance(x, t, 1) <= 1))) h = 2.5;
        if (h) { sc += h * w; if (isBase) hits++; }
      }
      if (!sc) continue;
      if (T.includes(phrase) && phrase.length > 3) sc += 6;
      sc *= 0.6 + 0.4 * (hits / base.length);
      // intent-aware boosts
      if (intent.food && d.food) sc += 12; if (intent.food && d.type === 'course') sc *= 0.15;
      if (intent.foodCourse && d.type === 'course') sc += 6;
      if (intent.course && d.type === 'course') sc += 5;
      if (intent.urgent && d.urgent) sc += 30;
      if (intent.job && d.job) sc += 10;
      if (intent.money && d.money) sc += 4;
      if (intent.help && d.type === 'situation') sc += 4;
      sc += d.boost || 0;
      res.push({ doc: d, score: Math.round(sc * 10) / 10 });
    }
    res.sort((a, b) => b.score - a.score);
    return { intent, results: res.slice(0, (opts && opts.limit) || 40) };
  }

  /* ---------- v10 campus calendar: Santa Cruz time, UC holidays, breaks ---------- */
  function laNow(d) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d || new Date()).map(x => [x.type, x.value]));
    const date = `${p.year}-${p.month}-${p.day}`; return { date, min: (+p.hour % 24) * 60 + +p.minute, dow: dowOf(date) };
  }
  const dowOf = iso => new Date(iso + 'T12:00:00Z').getUTCDay();
  const addDay = (iso, n) => new Date(Date.parse(iso + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
  // The holidays TAPS lists for campus parking. Fixed dates falling on a weekend are also treated as observed on the nearest weekday.
  function ucHoliday(iso) {
    const [y, m, d] = iso.split('-').map(Number), w = dowOf(iso);
    if ((m === 12 && d >= 24) || (m === 1 && d === 1)) return 'December campus closure';
    if (m === 1 && w === 1 && d >= 15 && d <= 21) return 'Martin Luther King Jr. Day';
    if (m === 2 && w === 1 && d >= 15 && d <= 21) return 'Presidents’ Day';
    if (m === 3 && w === 5 && d >= 25) return 'Farmworkers Day';
    if (m === 5 && w === 1 && d >= 25) return 'Memorial Day';
    if (m === 9 && w === 1 && d <= 7) return 'Labor Day';
    if (m === 11 && w === 4 && d >= 22 && d <= 28) return 'Thanksgiving';
    if (m === 11 && w === 5 && d >= 23 && d <= 29) return 'Day after Thanksgiving';
    for (const [fm, fd, n] of [[6, 19, 'Juneteenth'], [7, 4, 'Independence Day'], [11, 11, 'Veterans Day']]) {
      const f = `${y}-${String(fm).padStart(2, '0')}-${String(fd).padStart(2, '0')}`; if (iso === f) return n;
      const fw = dowOf(f); if ((fw === 6 && iso === addDay(f, -1)) || (fw === 0 && iso === addDay(f, 1))) return n + ' (observed)';
    }
    return null;
  }
  // Is dining on its regular quarter schedule today? quarters: [{n, start}] with Monday starts, 11 weeks including finals.
  function campusState(iso, quarters) {
    const h = ucHoliday(iso); if (h) return { regular: false, kind: 'holiday', why: h };
    for (const q of quarters || []) { if (iso >= q.start && iso <= addDay(q.start, 74)) return { regular: true, kind: 'quarter', why: q.n }; if (iso < q.start) { const n = q.n.split(' ')[0]; return { regular: false, kind: 'break', why: n === 'Winter' ? 'winter break' : n === 'Spring' ? 'spring break' : 'summer', back: q.start }; } }
    return { regular: false, kind: 'unknown', why: 'a break between quarters' };
  }

  /* average needed from here to reach a GPA */
  function gpaGoal(now, credits, want, left) { const [g, c, w, n] = [now, credits, want, left].map(Number); if ([now, credits, want, left].some(v => v === '' || v == null) || [g, c, w, n].some(v => !isFinite(v) || v < 0) || n <= 0 || g > 4 || w > 4) return null; const need = (w * (c + n) - g * c) / n, best = (g * c + 4 * n) / (c + n); const letter = Object.entries(GRADE_POINTS).filter(([k]) => !/F|D|\+$/.test(k) || k === 'B+' || k === 'C+').sort((a, b) => a[1] - b[1]).find(([, p]) => p >= need - 1e-9); return { need: Math.round(need * 100) / 100, best: Math.round(best * 100) / 100, letter: letter ? letter[0] : 'A' }; }
  function paycheck(rate, hours, tax) { const [r, h, t] = [rate, hours, tax].map(Number); if (rate === '' || hours === '' || ![r, h, t].every(isFinite) || r <= 0 || h <= 0 || t < 0 || t > 60) return null; const wk = r * h * (1 - t / 100); return { two: Math.round(wk * 2), quarter: Math.round(wk * 10), hours: h }; }
  return { gpaGoal, paycheck, laNow, dowOf, addDay, ucHoliday, campusState, detectIntent, justSaying, expandTokens, searchDocs, FOOD_WORDS, norm, tokens, editDistance, fuzzyScore, rankBuy, GRADE_POINTS, gpa, finalNeeded, rentSplit, budget, hoursStatus, fmtTime, parseICS, isFreeFood, ymd };
});
