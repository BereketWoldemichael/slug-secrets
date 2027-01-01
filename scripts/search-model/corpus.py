import re,glob,json,random
R='/home/claude/slug-secrets-repo/tests/eval/'; out=set()
for f in glob.glob(R+'*.txt'):
    for l in open(f):
        if l[0]!='#' and '|' in l: out.update(x.strip() for x in l.rstrip('\n').split('|')[-1].split(';'))
def walk(o):
    if isinstance(o,str):
        if 3<len(o)<220 and ' ' in o and not o.startswith('http'): out.add(o)
    elif isinstance(o,dict): [walk(v) for k,v in o.items() if k not in('re','expect','want','go')]
    elif isinstance(o,list): [walk(v) for v in o]
for f in glob.glob(R+'*.json'): walk(json.load(open(f)))
out={x for x in out if 2<len(x)<220}; print(len(out)); json.dump(sorted(out),open('unl.json','w'))
