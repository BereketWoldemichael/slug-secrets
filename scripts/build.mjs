// Makes the exact folder that goes live: node scripts/build.mjs [folder]   (default _site)
// - Only files students need. Tests, docs, scripts and server code stay out.
// - Every build gets its own version number, made from the code itself. Same code, same number. New code, new number, so no phone can keep an old file under a new name.
// - build.json says which commit it came from. The checks compare it with the live site.
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync, readdirSync, statSync } from 'node:fs'; import { execFileSync } from 'node:child_process'; import { createHash } from 'node:crypto'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url)), out = join(root, process.argv[2] || '_site'), git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 }).trim();
const SKIP = /^(\.github|tests|docs|scripts|research|backend|pickup-backend|tools)\/|^(\.gitignore|\.nvmrc|package(-lock)?\.json|photos\.json|(README|CHANGELOG|CONTRIBUTING|ROADMAP)\.md)$/;
const files = git('ls-files').split('\n').filter(f => f && !SKIP.test(f) && existsSync(join(root, f)));
const base = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version, h = createHash('sha256'); for (const f of files) if (!/^(data|photos)\//.test(f)) h.update(f).update(readFileSync(join(root, f)));
const code = parseInt(h.digest('hex').slice(0, 7), 16), version = base.replace(/\d+$/, String(code)), commit = process.env.BUILD_SHA || git('rev-parse', 'HEAD');
rmSync(out, { recursive: true, force: true }); for (const f of files) { const t = join(out, f); mkdirSync(dirname(t), { recursive: true }); cpSync(join(root, f), t); }
execFileSync('node', [join(root, 'scripts/make-share.mjs')], { cwd: root }); cpSync(join(root, 's'), join(out, 's'), { recursive: true }); rmSync(join(root, 's'), { recursive: true, force: true });
const stamp = (f, re, to) => { const p = join(out, f), t = readFileSync(p, 'utf8'), n = t.replaceAll(re, to); if (n === t) throw new Error('could not stamp ' + f); writeFileSync(p, n); };
stamp('index.html', `?v=${base}`, `?v=${version}`); stamp('index.html', `name="app-version" content="${base}"`, `name="app-version" content="${version}"`); stamp('sw.js', `const V = '${base}'`, `const V = '${version}'`);
// smaller code, and written so phones from 2020 can read it. Names other files use stay the same
const esb = await import('esbuild'); let was = 0, now = 0;
for (const f of readdirSync(out).filter(f => /\.(js|css)$/.test(f))) { const p = join(out, f), t = readFileSync(p, 'utf8'), r = await esb.transform(t, { loader: f.endsWith('.css') ? 'css' : 'js', minify: true, charset: 'utf8', target: ['safari14', 'chrome87', 'firefox84'], legalComments: 'none' }); was += t.length; now += r.code.length; writeFileSync(p, r.code); }
console.log(`code ${(was / 1e6).toFixed(2)} MB, now ${(now / 1e6).toFixed(2)} MB`);
// everything the page or the offline copy asks for has to be in the folder
const html = readFileSync(join(out, 'index.html'), 'utf8'), sw = readFileSync(join(out, 'sw.js'), 'utf8'), want = [...html.matchAll(/(?:src|href)="([^"#:?]+)(?:\?[^"]*)?"/g)].map(m => m[1]).concat([...sw.matchAll(/'([\w./-]+\.(?:js|css|json|html|svg|png|woff2|webmanifest))'/g)].map(m => m[1])), gone = [...new Set(want)].filter(f => !existsSync(join(out, f)));
if (gone.length) throw new Error('missing from the build: ' + gone.join(', ')); if (!/noindex/.test(html)) throw new Error('noindex is missing');
writeFileSync(join(out, 'build.json'), JSON.stringify({ version, base, commit, built: new Date().toISOString() }) + '\n');
let n = 0, size = 0; (function walk(d) { for (const e of readdirSync(d)) { const p = join(d, e), s = statSync(p); if (s.isDirectory()) walk(p); else { n++; size += s.size; } } })(out); console.log(`${version} from ${commit.slice(0, 7)}: ${n} files, ${(size / 1048576).toFixed(1)} MB in ${process.argv[2] || '_site'}`);
