import threading,http.server,os,sys,json,time
from playwright.sync_api import sync_playwright
D=sys.argv[1]; MODE=sys.argv[2]; OUT=sys.argv[3]
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=D,**k)
    def log_message(self,*a): pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),H); s.daemon_threads=True; P=s.server_address[1]; threading.Thread(target=s.serve_forever,daemon=True).start()
U=f'http://127.0.0.1:{P}/index.html'; axe=open('/tmp/lh/node_modules/axe-core/axe.min.js').read(); log=open(OUT,'w')
def w(*a): print(*a,file=log,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def new(vw,vh,dark=0):
        c=b.new_context(viewport={'width':vw,'height':vh},color_scheme='dark' if dark else 'light',reduced_motion='reduce'); g=c.new_page(); g.er=[]; g.on('pageerror',lambda e:g.er.append(str(e)[:180])); c.on('page',lambda q:q.close() if q!=g else None)
        g.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort()); g.goto(U); g.wait_for_timeout(900); return g
    g=new(390,844); R=g.evaluate("[...new Set([...SS_F.list.map(f=>f.go),...SS_G.first.map(f=>'first/'+f.id),...SS_G.admin.map(f=>'admin/'+f.id),...SS.survival.map(f=>'sos/'+f.id),...SS.into.map(f=>'into/'+f.id),...SS.collections.map(f=>'c/'+f.id),...SS.templates.map(f=>'say/'+f.id),...SS.lost.map(f=>'lost/'+f.id),...SS_F.cats.map(f=>'all/'+f[0]),'class/CSE-20','class/ZZZ-1','search/food','search/zzqq','explore','money','plan','plan/bucket','explore/more','parking/now','parking/rules','parking/pay','parking/visitor/sat','me','day','near/water','near/parking','missing',...SS_C.friend.map(f=>'friend/'+f.id),'search/I%20have%20%2410%20left%20until%20Friday','search/my%20laptop%20broke%20and%20i%20have%20no%20money','search/car%20towed','explore/buy','me/look'])]"); w('routes',len(R))
    def go(g,r): g.evaluate("r=>{document.getElementById('onboard').hidden=true;location.hash='home';}",r); g.wait_for_timeout(15); g.evaluate("r=>{location.hash=r}",r); g.wait_for_timeout(420 if r.startswith(('map','parking')) else 90)
    if MODE=='layout':
        for vw,vh in((320,640),(390,844),(820,1180),(1366,900)):
            g=new(vw,vh); n=0
            for r in R:
                e=len(g.er); go(g,r)
                x=g.evaluate("""()=>{const o=document.getElementById('onboard'),v=!o.hidden?o:document.querySelector('.view:not([hidden])'),W=innerWidth,out=[];if(document.documentElement.scrollWidth>W+1)out.push('page overflows '+document.documentElement.scrollWidth);
                 v.querySelectorAll('button,a,select,input,h1,h2,h3,p,b').forEach(e=>{if(!e.offsetParent||e.closest('.tryrow,.chips,.seg,.recent,.evcats,.scrollchips,.leaflet-container,.sr,.livelinks,table'))return;const q=e.getBoundingClientRect();if(q.width&&(q.right>W+2||q.left<-2))out.push('off '+(e.className||e.tagName)+' '+e.textContent.slice(0,30));
                 if(e.matches('button,select,a.btn')&&q.height<32&&q.width>0&&!e.closest('p,li,.meta,.sechead')&&!e.matches('.linkbtn,.sr'))out.push('small '+Math.round(q.height)+' '+(e.className)+' '+e.textContent.slice(0,20));
                 if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible'&&e.matches('button,h1,h2,h3')&&getComputedStyle(e).webkitLineClamp==='none')out.push('clipped '+e.textContent.slice(0,30))});
                 if(v.textContent.trim().length<60)out.push('nearly empty'); if(/undefined|\\[object|NaN\\b/.test(v.innerText))out.push('bad text '+v.innerText.match(/.{0,25}(undefined|\\[object|NaN).{0,15}/)[0]); if(!v.querySelector('h1,h2'))out.push('no heading');return [...new Set(out)].slice(0,4)}""")
                if x or len(g.er)>e: n+=1; w(vw,r,x,g.er[e:])
            w(vw,'pages with problems',n)
    if MODE=='axe':
        seen={}
        for dark in(0,1):
            g=new(390,844,dark); g.evaluate(axe)
            for r in R:
                if r.startswith(('sos/','into/','class/','say/')) and r not in('sos/lost-keys','sos/lost-id-card','into/music','class/CSE-20','say/research','sos/nowhere-to-sleep-tonight'): continue
                go(g,r); g.wait_for_timeout(60)
                for v in g.evaluate("()=>axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']}).then(r=>r.violations.map(v=>[v.id,v.impact,v.nodes.length,v.nodes[0].target.join(' ').slice(0,90),(v.nodes[0].any[0]||{}).message||'']))"):
                    k=(dark,v[0],v[3]); seen.setdefault(k,[0,r,v]); seen[k][0]+=1
        for k,v in sorted(seen.items(),key=lambda z:-z[1][0]): w('dark' if k[0] else 'light',v[0],v[1],v[2])
    if MODE=='click':
        g=new(390,844); tot=0; T=time.time()
        RR=[r for r in R if not(r.startswith(('sos/','say/','into/')) and R.index(r)%6)]
        for r in RR:
            go(g,r); n=g.evaluate("()=>{const o=document.getElementById('onboard');const v=!o.hidden?o:document.querySelector('.view:not([hidden])');window.__b=[...v.querySelectorAll('button:not([disabled]),summary,select,input[type=checkbox],a[href^=\"#\"]')].filter(e=>e.offsetParent);const seen={};return window.__b.map((e,i)=>[i,(e.className||e.tagName)+'|'+Object.keys(e.dataset).join()]).filter(([i,k])=>(seen[k]=(seen[k]||0)+1)<=4).map(x=>x[0])}")
            for i in n:
                e=len(g.er); go(g,r)
                lab=g.evaluate("i=>{const o=document.getElementById('onboard');const v=!o.hidden?o:document.querySelector('.view:not([hidden])');const e=[...v.querySelectorAll('button:not([disabled]),summary,select,input[type=checkbox],a[href^=\"#\"]')].filter(e=>e.offsetParent)[i];if(!e)return null;const l=(e.getAttribute('aria-label')||e.textContent).trim().slice(0,40);if(/Erase everything|Restore$/.test(l))return null;const before=document.body.innerHTML.length+location.hash;try{if(e.tagName==='SELECT'){e.selectedIndex=e.options.length-1;e.dispatchEvent(new Event('change',{bubbles:true}))}else e.click()}catch(x){return 'THROW '+l+' '+x.message}window.__h=before;return l}",i)
                if lab is None: continue
                g.wait_for_timeout(25); tot+=1; q=g.evaluate("()=>{const v=!document.getElementById('onboard').hidden?document.getElementById('onboard'):document.querySelector('.view:not([hidden])');return [document.querySelectorAll('.view:not([hidden])').length,v?v.textContent.trim().length:0,location.hash]}")
                if len(g.er)>e or lab.startswith('THROW') or q[0]!=1 or q[1]<40: w('PROBLEM',r,'|',lab,'|',q,g.er[e:])
            if time.time()-T>1500: w('time limit at',r); break
        w('clicked',tot,'on',len(RR),'pages; errors',len(g.er))
    b.close()
w('DONE'); os._exit(0)
