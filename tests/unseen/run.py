#!/usr/bin/env python3
"""Types situations the search has never seen into the real app on a phone screen.  python3 run.py SITE QUESTIONS.txt OUT.jsonl [--at 2027-01-06T10:30]
A match only means a right idea was in the first answer. Read every answer before believing the number."""
import urllib.parse as u,sys,json,re,functools,threading,http.server,datetime,collections,multiprocessing as mp
from playwright.sync_api import sync_playwright
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
def work(a):
    site,rows=a;sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S,directory=site));threading.Thread(target=sv.serve_forever,daemon=True).start();o=[]
    with sync_playwright() as p:
        b=p.chromium.launch();x=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,service_workers='block',timezone_id='America/Los_Angeles',reduced_motion='reduce')
        for n,g,q,want in rows:
            pg=x.new_page();err=[];pg.on('pageerror',lambda e:err.append(str(e)[:120]));pg.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg.clock.install(time=datetime.datetime.fromisoformat(AT))
            pg.add_init_script("localStorage.clear();localStorage.ss_ob='{\"s\":\"skip\"}'")
            pg.goto(f'http://127.0.0.1:{sv.server_port}/index.html#search/'+u.quote(q));pg.clock.run_for(1500);pg.wait_for_timeout(150)
            t,h=pg.evaluate("()=>{const e=document.querySelector('#exBody .best')||document.querySelector('#exBody');const z=s=>s.replace(/\\s+/g,' ').trim();return [z(e?e.innerText:'').slice(0,900),[...document.querySelectorAll('#exBody a')].slice(0,4).map(a=>z(a.innerText).slice(0,60)+' > '+a.getAttribute('href'))]}")
            lost=bool(re.search(r'not sure I got that|don.t have a page',t));o.append(dict(n=n,group=g,q=q,ok=bool(re.search(want,t,re.I)) and not(lost and 'have a page' not in want) and not err,lost=lost,top=t,links=h,err=err));pg.close()
    return o
AT='2027-01-06T10:30'
if __name__=='__main__':
    if '--at' in sys.argv: AT=sys.argv[sys.argv.index('--at')+1]
    R=[l.rstrip('\n').split('|',2) for l in open(sys.argv[2]) if l.strip() and l[0]!='#'];R=[(i+1,*r) for i,r in enumerate(R)]
    with mp.Pool(4) as p: O=sorted(sum(p.map(work,[(sys.argv[1],R[i::4]) for i in range(4)]),[]),key=lambda r:r['n'])
    open(sys.argv[3],'w').write('\n'.join(json.dumps(r,ensure_ascii=False) for r in O)+'\n');print(len(O),'asked',sum(r['ok'] for r in O),'matched',sum(r['lost'] for r in O),'got lost')
    for g in dict.fromkeys(r['group'] for r in O): z=[r for r in O if r['group']==g];print(g,sum(r['ok'] for r in z),'/',len(z))
