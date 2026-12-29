"""Hands-on walkthroughs. Each student only uses what's on screen: visible words, the search box, back. Usage: walk.py DIR walks.json [ids]"""
import sys,json,http.server,threading,functools,datetime,re
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def do_GET(s):
        try: super().do_GET()
        except (BrokenPipeError,ConnectionResetError): pass
D=sys.argv[1];W=json.load(open(sys.argv[2]));ids=set(sys.argv[3].split(',')) if len(sys.argv)>3 else None
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=D));threading.Thread(target=sv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{sv.server_port}/index.html'
SEEN="""()=>{const h=innerHeight,o=[];if(!document.querySelector('main'))return '(left the site)';const bar=document.querySelector('.tabbar,nav.bottom,.botnav');const w=document.createTreeWalker(document.querySelector('#onboard:not([hidden])')||document.querySelector('main'),4);let n,last=null;while(n=w.nextNode()){const t=n.textContent.trim();if(!t)continue;const e=n.parentElement;if(e.closest('[hidden]')||['SCRIPT','STYLE','OPTION'].includes(e.tagName))continue;const r=document.createRange();r.selectNode(n);const b=r.getBoundingClientRect();if(b.width<2||b.bottom<0||b.top>h-50)continue;const l=e.closest('a,button,summary');const s=l&&l!==last?'['+t:(l?t:t);if(l!==last&&last)o.push('] ');o.push(s+' ');last=l}return o.join('').replace(/\\s+/g,' ')}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in W:
        if ids and str(w['id']) not in ids: continue
        ph=w['dev']=='phone';c=b.new_context(viewport={'width':390,'height':844} if ph else {'width':1366,'height':768},has_touch=ph,is_mobile=ph,service_workers='block',timezone_id='America/Los_Angeles',reduced_motion='reduce')
        g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
        if w.get('at'): g.clock.install(time=datetime.datetime.fromisoformat(w['at']))
        for k,v in (w.get('kept') or {}).items(): g.add_init_script(f"if(!localStorage['{k}'])localStorage['{k}']={json.dumps(v)}")
        g.goto(U+w.get('start',''));g.wait_for_timeout(900);log=[]
        for s in w['steps']:
            a,_,v=s.partition(':')
            try:
                if a=='search':
                    q=[x for x in g.query_selector_all('#hq,#gq,input[type=search]') if x.is_visible()][0];q.fill(v);q.press('Enter')
                elif a=='tap':
                    l=[x for x in g.get_by_text(re.compile(re.escape(v),re.I)).all() if x.is_visible()]
                    if not l:l=[x for x in g.get_by_role('button',name=re.compile(re.escape(v),re.I)).all()+g.get_by_role('link',name=re.compile(re.escape(v),re.I)).all() if x.is_visible()]
                    if not l: log.append('NOT ON SCREEN: '+v);break
                    x=l[0];h=x.evaluate("e=>{const a=e.closest('a');return a?a.getAttribute('href')+(a.target?' (new tab)':''):''}");log.append(f'tap {v} -> {h}')
                    if '(new tab)' in h:break
                    x.click(timeout=3000)
                elif a=='back': g.go_back()
                elif a=='type': k,_,z=v.partition('=');(lambda e:(e.fill(z),e.press('Enter')))([x for x in g.query_selector_all(k) if x.is_visible()][0])
                elif a=='pick': k,_,z=v.partition('=');g.select_option(k,label=z)
                elif a=='scroll': g.evaluate('scrollBy(0,innerHeight*.85)')
                elif a=='shot': g.screenshot(path=f"/home/claude/audit/w{w['id']}.png")
                elif a=='reload': g.reload()
            except Exception as e: log.append('FAILED '+s+' '+str(e)[:60].replace(chr(10),' '));break
            g.wait_for_timeout(450)
        print(f"\n#{w['id']} {w['dev']} | {w['who']} | {w['goal']}\n  {' ; '.join(log)}\n  at {g.evaluate('location.hash')} | {g.evaluate(SEEN)[:w.get('n',620)]}"+(f'\n  ERR {er}' if er else ''));c.close()
