#!/usr/bin/env python3
"""Runs every scenario in a real browser, starting fresh each time.  python3 run.py SITE_FOLDER OUT.jsonl [--jobs 3] [--kinds a,b] [--ids 1,2]
Needs: pip install playwright && playwright install chromium"""
import sys,json,re,http.server,threading,functools,datetime,argparse,multiprocessing as mp
from playwright.sync_api import sync_playwright
sys.path.insert(0,__file__.rsplit('/',1)[0] if '/' in __file__ else '.')
from cases import C
TXT="s=>{const e=document.querySelector(s);return e&&e.offsetParent!==null?e.innerText.replace(/\\s+/g,' '):''}"
MAIN="()=>{const o=document.querySelector('#onboard:not([hidden])');return ((o?o.innerText+' ':'')+[...new Set(document.querySelectorAll('main>section:not([hidden]),main .view:not([hidden]),#hint1:not([hidden])'))].map(e=>e.innerText).join(' ')).replace(/\\s+/g,' ')}"
has=lambda p,t:bool(re.search(p,t,re.I))
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def do_GET(s):
        try:super().do_GET()
        except(BrokenPipeError,ConnectionResetError):pass
def ctx(b,c):
    ph=c['dev']=='phone';x=b.new_context(viewport={'width':390,'height':844} if ph else {'width':1366,'height':768},has_touch=ph,is_mobile=ph,service_workers='block',timezone_id='America/Los_Angeles',reduced_motion='reduce');x.set_default_timeout(5000)
    g=x.new_page();g.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());return x,g
def top(g): return g.evaluate("""()=>{const e=document.querySelector('#exBody .best')||document.querySelector('#exBody');return e?e.innerText.replace(/\\s+/g,' ').slice(0,700):''}""")
def search(g,q,sel=None):
    i=[e for e in g.query_selector_all('#v-explore input[type=search],#hq,#gq,input[type=search]') if e.is_visible()][0];i.fill(q);i.press('Enter');g.wait_for_function("()=>/^#(search|class)/.test(location.hash)&&document.querySelector('#exBody')&&document.querySelector('#exBody').innerText.length>20");g.wait_for_timeout(120)
def one(b,U,c):
    x,g=ctx(b,c);err=[];g.on('pageerror',lambda e:err.append(str(e)[:150]));g.clock.install(time=datetime.datetime.fromisoformat(c['at']));k=c['kind'];ok=[];
    def want(n,v,seen=''): ok.append((n,bool(v),str(seen)[:260]))
    try:
        if k=='saved': g.add_init_script(f"localStorage.ss_saved=JSON.stringify({{'{c['rid']}':1}});localStorage.ss_ob='{{\"s\":\"skip\"}}'")
        if k=='bigtext': g.add_init_script("document.addEventListener('DOMContentLoaded',()=>{document.documentElement.style.fontSize='200%';document.documentElement.classList.add('zoomtest')})")
        g.goto(U+c.get('start',''),wait_until='load');g.wait_for_timeout(60);g.clock.run_for(1200);g.wait_for_timeout(60)
        w=g.query_selector('#wlS')
        if k=='welcome':
            go=g.query_selector('#wlGo')
            if go: go.click();g.wait_for_timeout(200)
            w=g.query_selector('#wlN');want('welcome opened',w and w.is_visible())
            if not go: g.click('#wlN')
            g.get_by_role('button',name=c['year'],exact=True).click();g.click('#wlN');g.get_by_role('button',name=c['pick'],exact=True).click();g.click('#wlN');m=g.evaluate("()=>document.querySelector('#onboard').innerText.replace(/\\s+/g,' ')");n=g.evaluate("()=>document.querySelectorAll('.wl-p a').length");want('3 to 5 picks',3<=n<=5,n);want('picks fit what they asked for',has(c['why'],m),m);g.click('.wl-p a');g.wait_for_timeout(250);want('first pick opens something real',len(g.evaluate(MAIN))>150)
        elif w and w.is_visible():
            w.click();g.wait_for_timeout(60);g.clock.run_for(50);o=g.query_selector('#trNo')
            if o and o.is_visible(): o.click();g.wait_for_timeout(40) # new students get one tour offer. This one wants to explore alone
        if k in('search','fresh','urgent','time','parktime','recover','bigtext') and c.get('q'):
            search(g,c['q'])
            if k=='recover':
                t=top(g);want('a way forward after the first try',g.evaluate("()=>document.querySelectorAll('#exBody a,#exBody button').length>=2"),t);search(g,c['q2'])
            t=top(g)
            if k=='urgent': want('does not send them to 911' if c['neg'] else '911 comes first',(not has(r'Call 911 now',t)) if c['neg'] else has('911',t),t)
            if k in('search','fresh','recover','bigtext'): want('first answer fits',has(c['top'],t) and not(c.get('goal')!='nonsense' and has(r'not sure I got that|don.t have a page',t)),t)
            if k=='time':
                want('right for that date and time',has(c['yes'],t),t)
                if c['no']: want('no out-of-date answer',not has(c['no'],t),t)
            if k in('search','fresh') and c['goal']!='nonsense' or k=='parktime':
                a=g.query_selector('#exBody a.best[href],#exBody .best a[href],#exBody .best button,#exBody .best[data-sr]') or g.query_selector('#exBody a[href]')
                if not a: want('has a next step',False,t)
                else:
                    h=a.get_attribute('href') or '#(button)'
                    if h.startswith('#'):
                        a.click();g.wait_for_timeout(200);g.clock.run_for(400);m=g.evaluate(MAIN)
                        if k in('search','fresh') and c['land']: want('page after tapping helps',has(c['land'],m),h+' | '+m[:180])
                        if k=='parktime':
                            n=datetime.datetime.fromisoformat(c['at']);late=n.hour<6
                            mm=re.search(r'(\w{3}), (\w{3}) (\d+) at ([\d:apm]+) to (\w{3}), (\w{3}) (\d+) at ([\d:apm]+)',m);want('shows the time it checked',mm,h+' | '+m[:200])
                            if mm: want('checks tonight, not another day',int(mm.group(3))==n.day,mm.group(0));want('says when it stops being ok',has(r'until|OK until|move',m),m[200:400])
                    else: want('page after tapping helps',True,h)
        elif k in('link','oldlink'):
            m=g.evaluate(MAIN);want('explains itself',has(c['fact'],m) and len(m)>60,m)
            if k=='link':
                want('no pop-up in the way',not g.evaluate("()=>!!document.querySelector('#onboard:not([hidden]) .wl')"));want('has a next step or source',g.evaluate("()=>[...document.querySelectorAll('main a[href^=http],main a[href^=tel],main a[href^=\"#\"],main button,#onboard a[href^=http]')].filter(e=>e.offsetParent).length>1"))
            want('can look for something else',g.evaluate("()=>[...document.querySelectorAll('#gq,#hq,input[type=search]')].some(e=>e.offsetParent)"))
        elif k=='guide':
            m=g.evaluate(MAIN);want('one clear first move',has(r'do this now 1',m),m);want('someone to contact or a link',g.evaluate("()=>[...document.querySelectorAll('main a[href^=http],main a[href^=tel],main a[href^=mailto],#onboard a[href^=http]')].filter(e=>e.offsetParent).length>0"));want('no pop-up in the way',not g.evaluate("()=>!!document.querySelector('#onboard:not([hidden]) .wl')"))
        elif k=='browse':
            for s in c['path']:
                l=[e for e in g.get_by_text(re.compile(re.escape(s),re.I)).all() if e.is_visible() and e.evaluate("e=>!!e.closest('a,button,summary')")]
                if not l: l=[e for e in g.get_by_role('link',name=re.compile(re.escape(s),re.I)).all()+g.get_by_role('button',name=re.compile(re.escape(s),re.I)).all() if e.is_visible()]
                if not l: want('can see “'+s+'”',False,g.evaluate(MAIN));break
                l[0].click();g.wait_for_timeout(180);g.clock.run_for(400)
            else: m=g.evaluate(MAIN);want('found it by tapping',has(c['fact'],m),g.evaluate('location.hash')+' | '+m)
        elif k=='saved':
            g.evaluate("location.hash='#me'");g.wait_for_timeout(200);g.click('.metabs a[href="#me/saved"]');g.wait_for_timeout(200);m=g.evaluate("()=>{const e=document.querySelector('#v-me');return e.innerText.replace(/\\s+/g,' ')}");i=m.find('Saved');z=m[i:i+500];want('saved thing is there',not has('Tap the star on anything',z),z)
            a=g.query_selector(f"#v-me a[href='#r/{c['rid']}']")
            if c['at'].startswith('2027-06') and c['rid'] in('cuip','stemdiv','fafsa','waitlist'): want('says the date has passed',has(r'passed|closed|over|ended|next|usually',z),z)
            if a: a.click();g.wait_for_timeout(200);want('opens',len(g.evaluate(MAIN))>150)
        elif k=='keyboard':
            n=0
            while n<30 and not g.evaluate("()=>document.activeElement.matches('#hq,#gq')"): g.keyboard.press('Tab');n+=1
            want('can reach search with Tab',n<30,n);g.keyboard.type(c['q']);g.keyboard.press('Enter');g.wait_for_timeout(500);t=top(g);want('first answer fits',has(c['top'],t),t);n=0
            while n<45 and not g.evaluate("()=>!!document.activeElement.closest('#exBody .best')&&document.activeElement.matches('a,button,summary,[tabindex]')"): g.keyboard.press('Tab');n+=1
            want('answer reachable within 15 Tabs',n<=15,n);want('focus is visible',g.evaluate("()=>{const s=getComputedStyle(document.activeElement);return s.outlineStyle!=='none'||s.boxShadow!=='none'}"));h=g.evaluate('location.hash');g.keyboard.press('Enter');g.wait_for_timeout(400);want('Enter opens it',g.evaluate('location.hash')!=h or len(x.pages)>1)
        if k=='bigtext': want('nothing cut off sideways',g.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+2"),g.evaluate("()=>document.documentElement.scrollWidth+' of '+innerWidth"))
        want('no page errors',not err,err)
    except Exception as e: ok.append(('ran',False,'BLOCKED '+str(e)[:200].replace('\n',' ')))
    x.close();bad=[o for o in ok if not o[1]]
    return dict(id=c['id'],kind=k,dev=c['dev'],who=c['who'],area=c['area'],goal=c['goal'],q=c.get('q'),at=c['at'],hold=c.get('hold',False),status='blocked' if any(o[0]=='ran' for o in bad) else 'fail' if bad else 'pass',checks=[o[0] for o in ok],failed=[dict(expected=o[0],observed=o[2]) for o in bad])
def work(a):
    D,cs,n=a;sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S,directory=D));threading.Thread(target=sv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{sv.server_port}/index.html';o=[]
    with sync_playwright() as p:
        b=p.chromium.launch()
        for i,c in enumerate(cs):
            if i and i%80==0: b.close();b=p.chromium.launch()
            o.append(one(b,U,c))
            with open(f'/tmp/audit-part-{n}.txt','w') as f:f.write(f'{i+1}/{len(cs)}')
    return o
if __name__=='__main__':
    A=argparse.ArgumentParser();A.add_argument('site');A.add_argument('out');A.add_argument('--jobs',type=int,default=3);A.add_argument('--kinds');A.add_argument('--ids');a=A.parse_args()
    cs=[c for c in C if(not a.kinds or c['kind'] in a.kinds.split(',')) and(not a.ids or str(c['id']) in a.ids.split(','))]
    with mp.Pool(a.jobs) as p: R=sorted(sum(p.map(work,[(a.site,cs[i::a.jobs],i) for i in range(a.jobs)]),[]),key=lambda r:r['id'])
    with open(a.out,'w') as f:
        for r in R:f.write(json.dumps(r,ensure_ascii=False)+'\n')
    from collections import Counter
    print(len(R),'ran',Counter(r['status'] for r in R));[print(f"{k:9}",dict(Counter(r['status'] for r in R if r['kind']==k))) for k in dict.fromkeys(r['kind'] for r in R)]
