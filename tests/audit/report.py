#!/usr/bin/env python3
"""report.py BEFORE.jsonl[,MORE.jsonl] AFTER.jsonl OUT.csv  →  one row per scenario: expected, observed, device, before and after."""
import sys,json,csv
from cases import C
R=lambda p:{r['id']:r for f in p.split(',') for r in map(json.loads,open(f))}
b,a=R(sys.argv[1]),R(sys.argv[2]);case={c['id']:c for c in C}
with open(sys.argv[3],'w',newline='') as f:
    w=csv.writer(f);w.writerow(['id','type','device','simulated student','goal','typed or opened','campus time','checks (expected)','before','before: what failed and what was seen','after','after: what failed and what was seen','held out while fixing'])
    j=lambda r:' | '.join(x['expected']+' → '+x['observed'] for x in r['failed']) if r else ''
    for i,c in case.items():
        x,y=b.get(i),a.get(i);w.writerow([i,c['kind'],'desktop' if c['dev']=='desk' else 'phone',c['who'],c['goal'],c.get('q') or c.get('start',''),c['at'],'; '.join((y or x)['checks']),x and x['status'],j(x),y and y['status'],j(y),'yes' if c.get('hold') else ''])
