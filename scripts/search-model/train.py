import numpy as np,json,re,random,pickle,sys; from collections import Counter; from teach import enc; from sklearn.linear_model import LogisticRegression; from scipy.sparse import csr_matrix
FINAL='final' in sys.argv; random.seed(2); rng=np.random.default_rng(0); K=int(next((a[2:] for a in sys.argv if a.startswith('k=')),40))
X=[];y=[]
for l in open('train1.txt'):
    p=l.rstrip('\n').split('|')
    for q in p[4].split(';'): X.append(q);y.append(p[0])
ids=set(y)
for f in ['train_h','train_h2']:
    for l in open(f'{f}.txt'):
        a,_,q=l.strip().partition('|')
        if a in ids and q: X.append(q.lower());y.append(a)
extra=[]  # further hand-written lines
try:
    for l in list(open('train2.txt'))+list(open('train3.txt')):
        a,_,q=l.strip().partition('|')
        for z in q.split(';'):
            if z: X.append(z);y.append(a)
except FileNotFoundError: pass
A_=[l.rstrip('\n').split('|',1) for f in ('eval/setA.txt','eval/setB.txt','eval/setC.txt','eval/setD.txt') for l in open(f)]
C=sorted(ids); ci={c:i for i,c in enumerate(C)}; Y=[np.eye(len(C))[ci[a]] for a in y]
if FINAL:
    for i,q in A_:
        t=i.split(',');v=np.zeros(len(C));
        for k,a in enumerate(t): v[ci[a]]+=[1,.5,.3][k]
        X.append(q);Y.append(v/v.sum());y.append(t[0])
Y=np.array(Y,dtype=np.float32); E=enc(X); H=Y.argmax(1); T=LogisticRegression(C=8,max_iter=400).fit(E,H)
saf=[l.strip().split('|',1) for f in ['/home/claude/writer/safety.txt','safety2.txt','safety3.txt'] for l in open(f) if '|' in l]
def toks(s): return re.sub(r"[^a-z0-9$ ]"," ",s.lower().replace("’","'").replace("'","")).split()
pre=['','','how do i deal with ','help ','hey so ','ngl ','idk what to do ','i need help with ','lowkey ','can someone tell me ','ok so ','please help ','where do i go if ','is there anything for ','yo ']; post=['','','',' rn',' lol',' pls',' and idk what to do',' what do i do',' any advice',' at ucsc',' asap',' tbh',' im so stressed','???']
def typo(s):
    i=random.randrange(1,max(2,len(s)-1)); k=random.random(); return s[:i]+s[i+1:] if k<.4 else s[:i]+s[i-1:] if k<.6 else s[:i-1]+s[i:i+1]+s[i-1:i]+s[i+1:]
by={}
for q,a in zip(X,H): by.setdefault(a,[]).append(q)
U=json.load(open('unl.json')); AU=[]
for q,a in zip(X,H):
    AU+= [random.choice(pre)+q+random.choice(post) for _ in range(2)]+[q+random.choice([' ',', ',' and '])+random.choice(by[a]), random.choice(X)+random.choice([' and ',' but ',', '])+q]
AU+=U+[random.choice(pre)+u for u in U]+[t for _,t in saf]
PU=T.predict_proba(enc(AU)).astype(np.float32); PX=T.predict_proba(E).astype(np.float32)
seen=Counter(w for q in X+U+[t for _,t in saf] for w in set(toks(q))); GV=[w for w in pickle.load(open('emb.pkl','rb'))[0][:16000] if re.fullmatch(r'[a-z]{3,14}',w)][:3500]
V=sorted({w for w in seen if re.fullmatch(r'[a-z0-9$]{1,16}',w)}|set(GV)); vx={w:i for i,w in enumerate(V)}; EV=enc(V); mu=EV.mean(0); _,_,vt=np.linalg.svd(EV-mu,full_matrices=False); EP=(EV-mu)@vt[:128].T; EP/=np.linalg.norm(EP,axis=1,keepdims=True); aw=np.array([1/(1+seen.get(w,0)/40) for w in V],dtype=np.float32)
def grams(q):
    t=toks(q); o=[a+' '+b for a,b in zip(t,t[1:])]
    for w in t:
        if len(w)>3: z='<'+w+'>'; o+=['#'+z[i:i+4] for i in range(len(z)-3)]
    return o
allq=X+[typo(q) for q in X]+AU; gc=Counter(g for q in X+X+AU for g in set(grams(q))); G=[g for g,n in gc.most_common() if n>=(6 if g[0]=='#' else 9)]; G=[g for g in G if g[0]=='#'][:3800]+[g for g in G if g[0]!='#'][:2600]; gx={g:i for i,g in enumerate(G)}
def feat(Q):
    r,c,v,r2,c2,v2=[],[],[],[],[],[]
    for i,q in enumerate(Q):
        w=[vx[t] for t in toks(q) if t in vx]; n=np.sqrt(sum(aw[j]**2 for j in w))+1e-6
        for j in w: r.append(i);c.append(j);v.append(aw[j]/n)
        g=[gx[t] for t in grams(q) if t in gx]; m=np.sqrt(len(g))+1e-6
        for j in g: r2.append(i);c2.append(j);v2.append(1/m)
    return csr_matrix((v,(r,c)),(len(Q),len(V)),dtype=np.float32),csr_matrix((v2,(r2,c2)),(len(Q),len(G)),dtype=np.float32)
Fw,Fg=feat(allq); TG=np.vstack([Y*.75+.25*PX]*2+[PU]); wt=np.r_[np.ones(2*len(X))*3,np.ones(len(AU))*.8].astype(np.float32); print(len(X),len(allq),len(V),len(G))
P={'A':rng.normal(0,.05,(128,K)),'D':np.zeros((len(V),K)),'B':rng.normal(0,.01,(len(G),K)),'O':rng.normal(0,.1,(K,len(C))),'b':np.zeros(len(C))}; P={k:v.astype(np.float32) for k,v in P.items()}; M={k:np.zeros_like(v) for k,v in P.items()};S={k:np.zeros_like(v) for k,v in P.items()}; EP=EP.astype(np.float32); t=0
def sm(z): z=z-z.max(1,keepdims=True); p=np.exp(z); return p/p.sum(1,keepdims=True)
EPOCH=16
for ep in range(EPOCH):
    o=rng.permutation(len(allq))
    for i in range(0,len(o),256):
        j=o[i:i+256]; fw=Fw[j];fg=Fg[j]; s=fw@EP; h=s@P['A']+fw@P['D']+fg@P['B']; dm=(rng.random(h.shape)>.1)/.9; hd=h*dm; p=sm(hd@P['O']+P['b']); r=(p-TG[j])*wt[j][:,None]/len(j); gh=(r@P['O'].T)*dm
        g={'A':s.T@gh,'D':fw.T@gh+1e-5*P['D'],'B':fg.T@gh+1e-5*P['B'],'O':hd.T@r+1e-5*P['O'],'b':r.sum(0)}; t+=1; lr=.008*(1-ep/(EPOCH+1))
        for k in P: M[k]=.9*M[k]+.1*g[k]; S[k]=.999*S[k]+.001*g[k]**2; P[k]-=(lr*(M[k]/(1-.9**t))/(np.sqrt(S[k]/(1-.999**t))+1e-7)).astype(np.float32)
R=(EP@P['A']+P['D'])*aw[:,None]  # one row a word
def hid(Q):
    fw,fg=feat(Q); return fw@(EP@P['A']+P['D'])+fg@P['B']
def pred(Q): return sm(hid(Q)@P['O']+P['b'])
def sc(P_,nm,r): o=np.argsort(-P_,1); print(nm,[round(float(np.mean([any(C[k] in i.split(',') for k in o[j][:m]) for j,(i,_) in enumerate(r)])),3) for m in(1,2,3)])
Q=[q for _,q in A_]; PA=pred(Q); sc(T.predict_proba(enc(Q)),'teacher A',A_); sc(PA,'student A',A_)
if 'show' in sys.argv:
    o=np.argsort(-PA,1)
    for j,(i,q) in enumerate(A_):
        if C[o[j][0]] not in i.split(','): print(i,'|',q[:140],'→',[(C[k],round(float(PA[j][k]),2)) for k in o[j][:2]])
# safety: a yes/no on the teacher's reading, copied into the same small table
sQ=[t for _,t in saf]; sy=np.array([a=='crisis' for a,_ in saf]); ST=LogisticRegression(C=6,max_iter=500,class_weight='balanced').fit(np.vstack([enc(sQ),E[::4]]),np.r_[sy,np.zeros(len(E[::4]))])
sq=sQ+[typo(q) for q in sQ]+[random.choice(['idk ','lol ','honestly ','ngl ','']) +q+random.choice(['',' lol',' idk',' haha']) for q in sQ for _ in range(3)]+X+U; st=ST.predict_proba(enc(sq))[:,1]; st[:2*len(sQ)]=.8*np.r_[sy,sy]+.2*st[:2*len(sQ)]; st[len(sq)-len(U)-len(X):]*=.3
fw,fg=feat(sq); w1=np.zeros(len(V),np.float32);w2=np.zeros(len(G),np.float32);wa=np.zeros(128,np.float32);b0=-3.;m=[0]*4;v=[0]*4
swt=np.r_[np.ones(len(sq)-len(X)-len(U))*3,np.ones(len(X)+len(U))]
for it in range(1500):
    s=fw@EP if it==0 else s; z=s@wa+fw@w1+fg@w2+b0; p=1/(1+np.exp(-z)); r=(p-st)*swt/len(sq); g=[s.T@r+1e-5*wa,fw.T@r+2e-5*w1,fg.T@r+2e-5*w2,r.sum()]; ps=[wa,w1,w2,b0]
    for k in range(4): m[k]=.9*m[k]+.1*g[k]; v[k]=.999*v[k]+.001*g[k]**2; ps[k]=ps[k]-.03*(m[k]/(1-.9**(it+1)))/(np.sqrt(v[k]/(1-.999**(it+1)))+1e-8)
    wa,w1,w2,b0=ps
sw=EP@wa+w1
def crisis(Q): a,b=feat(Q); return 1/(1+np.exp(-(a@sw+b@w2+b0)))
pickle.dump(dict(V=V,G=G,aw=aw,W=EP@P['A']+P['D'],B=P['B'],O=P['O'],b=P['b'],C=C,sw=sw,sg=w2,sb=b0),open('model.pkl','wb'))
c=crisis(sQ); print('safety train',((c>.5)==sy).mean(),'ordinary flagged', (crisis(X)>.5).sum(), (crisis(X)>.3).sum(), len(X)); print([X[i] for i in np.argsort(-crisis(X))[:25]])
