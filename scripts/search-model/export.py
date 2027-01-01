import pickle,numpy as np,base64,json,gzip
m=pickle.load(open('model.pkl','rb')); rows=np.vstack([np.c_[m['W']*m['aw'][:,None]*0+m['W']],m['B']]); s=np.abs(rows).max(0)/127; q=np.round(rows/s).clip(-127,127).astype(np.int8)
sw=np.r_[m['sw'],m['sg']]; ss=np.abs(sw).max()/127; sq=np.round(sw/ss).astype(np.int8)
aw=np.round(m['aw']*255).clip(1,255).astype(np.uint8); O=m['O']; f=lambda a:[round(float(x),3) for x in np.ravel(a)]
T=[l.rstrip('\n').split('|') for l in open('train1.txt')]; TP={l.split('~')[0]:l.rstrip('\n').split('~') for l in open('topics.txt')}
SH={p[0]:p[1] for p in (l.rstrip('\n').split('|') for l in open('short.txt'))}
A={p[0]:[p[1],p[2],[x.split(':',1) for x in p[3].split(';')],TP[p[0]][2],SH[p[0]]] for p in T}
d=dict(C=m['C'],K=int(q.shape[1]),s=[round(float(x),6) for x in s],O=f(O),b=f(m['b']),ss=round(float(ss),6),sb=round(float(m['sb']),3))
js='/* Slug Secrets: what a question means. Made offline by docs/SEARCH.md, runs on the device, sends nothing. Loaded the first time someone searches. */\nwindow.SS_MEAN='+json.dumps(d,separators=(',',':'))[:-1]+',V:"'+' '.join(m['V'])+'",G:"'+'|'.join(m['G'])+'",A:'+json.dumps(A,ensure_ascii=False,separators=(',',':'))+',q:"'+base64.b64encode(q.tobytes()).decode()+'",w:"'+base64.b64encode(aw.tobytes()).decode()+'",z:"'+base64.b64encode(sq.tobytes()).decode()+'"};\n'+open('runtime.js').read()
open('../../mean.js','w').write(js); print(len(js)//1024,'KB',len(gzip.compress(js.encode()))//1024,'KB gz', q.shape)
