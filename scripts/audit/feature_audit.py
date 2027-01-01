import json,os,threading,http.server
from playwright.sync_api import sync_playwright
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')) # run: python3 scripts/audit/feature_audit.py (needs playwright)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8124),H); threading.Thread(target=srv.serve_forever,daemon=True).start()
U='http://127.0.0.1:8124/index.html'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-sandbox']); c=b.new_context(viewport={'width':375,'height':760},has_touch=True,is_mobile=True)
    pg=c.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:160])); pg.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg.goto(U); pg.wait_for_timeout(900); pg.add_script_tag(url='mean.js'); pg.wait_for_timeout(500)
    L=pg.evaluate("SS_F.list"); cats=dict((a,b) for a,b,_ in pg.evaluate("SS_F.cats")); home=pg.evaluate("[...document.querySelectorAll('#v-home a[href^=\"#\"], .bnav a')].map(a=>a.getAttribute('href').slice(1))")
    out=[]
    for f in L:
        pg.goto(U+'#home'); pg.wait_for_timeout(60); e0=len(errs)
        pg.evaluate("h=>location.hash=h",f['go']); pg.wait_for_timeout(260 if not f['go'].startswith(('map','parking')) else 900)
        r=pg.evaluate("""()=>{const o=document.getElementById('onboard'),v=!o.hidden?o:document.querySelector('.view:not([hidden])');const w=document.documentElement.clientWidth;const sc='.tryrow,.chips,.seg,.recent,.evcats,.scrollchips,.leaflet-container,.lcards,.scroller,table,.radar,.livelinks';const small=[...v.querySelectorAll('button,a.btn,select,input:not([type=checkbox]):not([type=radio])')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<28).length;return{len:v.textContent.trim().length,over:document.documentElement.scrollWidth>w+1,small,back:!document.getElementById('gbar').hidden||!o.hidden||!document.getElementById('v-home').hidden}}""")
        pg.evaluate("()=>{const o=document.getElementById('onboard');o.hidden=true}")
        pg.evaluate("q=>location.hash='search/'+encodeURIComponent(q)",f['n']); pg.wait_for_timeout(90)
        found=pg.evaluate("""([n,g])=>{const t=[...document.querySelectorAll('.best h2,.srow b')].slice(0,6).map(e=>e.textContent);const h=[...document.querySelectorAll('.best a')].map(a=>a.getAttribute('href'));return t.includes(n)||h.includes('#'+g)}""",[f['n'],f['go']])
        out.append(dict(id=f['id'],n=f['n'],go=f['go'],c=[cats[x] for x in f['c']],taps=1 if f['go'] in home else 2,found=found,ok=r['len']>60 and not r['over'] and len(errs)==e0,**r))
    json.dump(out,open('/tmp/audit.json','w'))
    print('features',len(out),'mobile ok',sum(x['ok'] for x in out),'found',sum(x['found'] for x in out),'errs',errs[:5])
    for x in out:
        if not x['ok'] or not x['found'] or x['small'] or not x['back']: print(x['id'],x['go'],'ok',x['ok'],'len',x['len'],'over',x['over'],'found',x['found'],'small',x['small'],'back',x['back'])
    b.close()
# writes docs/FEATURES.md, so the list can't fall behind again
import datetime
head=f"""# Feature audit ({datetime.date.today():%B %-d, %Y})

{len(out)} features. Made by opening every one in Chrome at phone size (375 px) and searching for it by name: `python3 scripts/audit/feature_audit.py`.
"Works on a phone screen" means it loaded, had no script errors and nothing ran off the side. It was not tested on a physical phone.
"Taps" counts from the home page. Two-tap features go through **See everything**. How fresh the facts behind each one are is in FRESHNESS.md.

| Feature | Where it lives | Taps | Found by search | Works on a phone screen |
|---|---|---|---|---|
"""
rows=''.join(f"| {x['n']} | {x['c'][0]} (`#{x['go']}`) | {x['taps']} | {'Yes' if x['found'] else 'No'} | {'Yes' if x['ok'] else 'No'} |\n" for x in out)
open('docs/FEATURES.md','w').write(head+rows+"\n## Adding a feature\n\nAdd one line to `list` in `features.js`. Everything, search, suggestions, related links and shortcuts pick it up. `tests/features.test.mjs` fails if a tab, tool or page exists that isn't listed.\n")
