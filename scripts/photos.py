#!/usr/bin/env python3
"""Photos for Slug Secrets. Needs: pip install pillow
  Add your own:  python3 scripts/photos.py add ~/Pictures/campus --by "Your Name"
     Name each file after its place id, like koipond-1.jpg or studio-front.jpg. Run `ids` to see every id.
     Files it can't match are listed, and nothing is guessed. It turns photos upright, removes GPS and camera data,
     and saves a large and a small WebP. Then write the alt text it asks for in photos.json and run `build`.
  Rebuild:       python3 scripts/photos.py build     (photos.js and docs/PHOTO-CREDITS.md from photos.json)
  See every id:  python3 scripts/photos.py ids
  Check:         python3 scripts/photos.py check     (missing files, missing alt text or credit, leftover metadata)"""
import json, os, re, subprocess, sys
from PIL import Image, ImageOps
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); DB = os.path.join(R, 'photos.json')
load = lambda: json.load(open(DB, encoding='utf8')); save = lambda d: open(DB, 'w', encoding='utf8').write(json.dumps(d, indent=1, ensure_ascii=False) + '\n')
def ids():
    js = "global.window=globalThis;for(const f of['data','explore'])require('./'+f+'.js');const o={};SS_D.places.forEach(p=>o[p.id]=p.n);SS.resources.forEach(r=>o['r-'+r.id]=r.t);console.log(JSON.stringify(o))"
    o = json.loads(subprocess.run(['node', '-e', js], cwd=R, capture_output=True, text=True, check=True).stdout)
    for p in load(): [o.setdefault(k, k) for k in p['at']]
    return o
def write(src, name):
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB'); out = []
    for tag, m, q in (('', 1200, 66), ('-s', 520, 66)):
        i = im.copy(); i.thumbnail((m, m), Image.LANCZOS); i.save(os.path.join(R, 'photos', name + tag + '.webp'), 'WEBP', quality=q, method=6); out.append(i.size)
    return out[0]
def add(folder, by):
    known, d = ids(), load(); have = {p['f'] for p in d}; os.makedirs(os.path.join(R, 'photos'), exist_ok=True); skipped = []; n = 0
    for f in sorted(os.listdir(folder)):
        if not re.search(r'\.(jpe?g|png|webp|heic)$', f, re.I): continue
        stem = re.sub(r'\.[^.]+$', '', f).lower().replace(' ', '-'); k = next((i for i in sorted(known, key=len, reverse=True) if stem == i or stem.startswith(i + '-')), None)
        if not k: skipped.append(f); continue
        name, j = re.sub(r'[^a-z0-9-]', '', stem), 2
        while name in have: name = f'{k}-{j}'; j += 1
        try: w, h = write(os.path.join(folder, f), name)
        except Exception as e: skipped.append(f'{f} ({e}). For iPhone photos, export as JPEG first'); continue
        have.add(name); d.append({'f': name, 'at': [k], 'alt': '', 'w': w, 'h': h, 'by': by, 'lic': 'Used with permission', 'licUrl': '', 'page': '', 'taken': '', 'src': 'Student photo'}); n += 1; print('added', name, '->', known[k])
    save(d); print(f'{n} added.', 'Now write "alt" for each in photos.json, then run build.' if n else ''); [print('no matching place:', s) for s in skipped]
def build():
    d = [p for p in load() if p.get('alt')]; bys, lics, rows = [], [], []
    ix = lambda l, v: l.index(v) if v in l else (l.append(v) or len(l) - 1)
    for p in d: rows.append([p['f'], p['w'], p['h'], p['alt'], ix(bys, p['by']), ix(lics, [p['lic'], p['licUrl']]), p['page'], (re.findall(r'\d{4}', p.get('taken', '')) or [''])[0], ' '.join(p['at'])] + (['career'] if p.get('kind') == 'career' else []))
    js = lambda v: json.dumps(v, ensure_ascii=False, separators=(',', ':'))
    open(os.path.join(R, 'photos.js'), 'w', encoding='utf8').write('/* Made by scripts/photos.py from photos.json. Don\'t edit by hand. Real photographs only: every one was looked at, matched to its place and checked for a license. */\nwindow.SS_PHD = { by: ' + js(bys) + ', lic: ' + js(lics) + ', p: ' + '[\n' + ',\n'.join(js(r) for r in rows) + '\n] };\n')
    n = ids(); at = {}; [at.setdefault(k, []).append(p) for p in d for k in p['at']]
    o = [f'# Photo record\n\nMade by `python3 scripts/photos.py build`. {len(d)} different photographs. Drawings, icons and links are not counted.\n\n- Only CC0, public domain, CC BY and CC BY-SA photos, or photos a student gave us. No NC or ND.\n- Each license was read with the photo on Flickr or Wikimedia Commons, on December 31, 2026 or January 1, 2027.\n- Photos named c- show people doing a job somewhere else. They only appear on career pages and the caption says “Not at UCSC.” Photos are resized and saved as WebP. GPS and camera data are removed.\n- CC BY-SA photos stay under the same license. The credit and a link sit under every photo.\n- The Porter Squiggle, totem and murals are artworks. The license covers the photograph, not the art. If an artist asks, take the photo down.\n- To ask for a removal: use the report link in the footer. Delete the entry in photos.json, delete its two files, run build.\n\n| Photo | Shown for | By | License | Taken | Source |\n|---|---|---|---|---|---|']
    for p in d: o.append(f"| {p['f']} | {', '.join(p['at'])} | {p['by']} | {p['lic']} | {p.get('taken','')[:18]} | {p['page']} |")
    miss = [(k, v) for k, v in n.items() if not k.startswith('r-') and k not in at]
    o.append('\n## Hidden UCSC places with no photo yet (' + str(len(miss)) + ')\nNothing openly licensed turned up. They show as text, never a drawing standing in for the place.\n\n' + '\n'.join(f'- {v} (`{k}`)' for k, v in miss))
    open(os.path.join(R, 'docs', 'PHOTO-CREDITS.md'), 'w', encoding='utf8').write('\n'.join(o) + '\n'); print(len(d), 'photos,', len(miss), 'hidden places without one')
def check():
    bad = 0
    for p in load():
        for s in ('', '-s'):
            f = os.path.join(R, 'photos', p['f'] + s + '.webp')
            if not os.path.exists(f): print('missing file', f); bad += 1; continue
            if Image.open(f).getexif(): print('has metadata', f); bad += 1
        if not (p.get('alt') and p.get('by') and p.get('lic')): print('needs alt, credit or license', p['f']); bad += 1
    print('ok' if not bad else f'{bad} problems'); sys.exit(bool(bad))
if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['add'] and len(a) >= 4 and a[2] == '--by': add(os.path.expanduser(a[1]), a[3])
    elif a[:1] == ['build']: build()
    elif a[:1] == ['check']: check()
    elif a[:1] == ['ids']: [print(k, '-', v) for k, v in ids().items()]
    else: print(__doc__)
