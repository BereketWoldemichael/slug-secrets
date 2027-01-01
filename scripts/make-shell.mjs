// Draws the top of Home into index.html, so a slow phone shows a page you can use before the scripts arrive.
// Run it after changing the top of Home or the bottom bar: node scripts/make-shell.mjs. tests/v35.test.mjs fails if it's out of date.
import { JSDOM, VirtualConsole } from 'jsdom'; import { readFileSync, writeFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const F = fileURLToPath(new URL('../index.html', import.meta.url));
const d = await JSDOM.fromFile(F, { runScripts: 'dangerously', resources: 'usable', virtualConsole: new VirtualConsole(), pretendToBeVisual: true, beforeParse(w) { w.matchMedia = () => ({ matches: false }); } });
await new Promise(r => d.window.addEventListener('load', r)); await new Promise(r => setTimeout(r, 400));
const D = d.window.document, h = D.getElementById('v-home'), pick = s => h.querySelector(s), hero = pick('.hero3'); hero.dataset.sky = 'day';
hero.querySelector('.h3-in').insertAdjacentHTML('beforeend', '<noscript><p class="h3-sub">Slug Secrets needs JavaScript. If you need help right now: call 911 in an emergency, CAPS any time at 831-459-2628, or 988.</p></noscript>');
hero.querySelectorAll('svg.scene3,svg[class*=scene]').forEach(x => x.remove()); // the drawing comes with the scripts
const go = pick('.short6'), out = hero.outerHTML + pick('.homeq').outerHTML + go.previousElementSibling.outerHTML + go.outerHTML, nav = D.getElementById('bottomnav').innerHTML;
const one = s => s.replace(/\s*\n\s*/g, ' '), src = readFileSync(F, 'utf8');
const next = src.replace(/<!--shell-->[\s\S]*?<!--\/shell-->/, () => '<!--shell-->' + one(out) + '<!--/shell-->').replace(/<!--bnav-->[\s\S]*?<!--\/bnav-->/, () => '<!--bnav-->' + one(nav) + '<!--/bnav-->');
if (process.argv.includes('--check')) { if (next !== src) { console.error('index.html is out of date. Run node scripts/make-shell.mjs'); process.exit(1); } } else writeFileSync(F, next);
console.log('shell', (out.length / 1024).toFixed(1) + ' KB'); process.exit(0);
