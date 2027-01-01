"""Builds the scenario list: who, what they want, where they start, on what, and when."""
import json,sys
from goals import G
DAY='2027-01-12T10:30:00-08:00';EVE='2027-01-12T20:40:00-08:00';LATE='2027-01-12T23:30:00-08:00';WKND='2027-01-16T14:00:00-08:00';BREAK='2026-12-28T15:00:00-08:00';FIN='2027-03-17T21:00:00-07:00';SUM='2027-07-13T11:00:00-07:00';SPR='2027-04-06T10:00:00-07:00'
WHO={'food':'student with $10 left','perks':'first-gen student','class':'first-year who doesn’t know the acronyms','dates':'laptop planner','plan':'transfer','jobs':'student between shifts','park':'commuter','bus':'commuter','night':'student after offices close','access':'student who needs a step-free route','study':'student in a hurry','campus':'first-year','fun':'student looking for something to do','people':'student who feels alone','health':'stressed student','housing':'renter','money':'first-gen student','recover':'student who guesses wrong'}
AT={'food':EVE,'park':EVE,'night':LATE,'health':WKND,'fun':EVE,'study':EVE}
C=[]
def add(kind,dev,area,goal,**k): C.append(dict(id=len(C)+1,kind=kind,dev=dev,area=area,goal=goal,who=k.pop('who',WHO.get(area,'student')),at=k.pop('at',AT.get(area,DAY)),**k))
for gid,area,top,land,qs in G:
    for q in qs:
        hold=q.endswith('~');q=q.rstrip('~');q,_,own=q.partition('|');own=own.rstrip('~')
        for dev in('phone','desk'): add('search',dev,area,gid,q=q,top=own or top,land=land,hold=hold)
# --- links a friend sent. Must explain itself: a title, what it costs or when/who, a source or next step, and a way to look for something else
R='dsc-cam laptop metro lss gym rec adobe closet reserves cuip resume careertools urdb waitlist econlab trips gx photo seymour arb tix slugstart kzsc writing pnp fafsa gx movies svc starrs aps slugworks pottery'.split()
for i,r in enumerate(dict.fromkeys(R)): 
    for dev in('phone','desk'): add('link',dev,'shared link','open a friend’s link to '+r,start='#r/'+r,who='student who got a link',need='Official page|Apply|Open',fact=r'free|\$|fee|cost|included|paid|hour|day|student')
P={'food':'pantr','parking':'permit|TAPS','map':'building','money/perks':'Free','money/jobs':'Handshake','money/finder':'Scholarship','money/dates':'Winter|Spring','admin/grades':'W','spots':'Quiet','friends':'alone|people','week':'week','hidden':'spot|place','hidden/sunset':'Meadow','explore/classes':'class','explore/clubs':'club','sos/parking-ticket':'21 days','sos/failing-a-class-midquarter':'professor|instructor','sos/lost-keys':'key','first/office-hours':'office hours','passport':'adventure','gap':'time','missing':'year','c/free':'free','c/freshman':'first','open':'open','explore/buy':'borrow','money/pay':'aid|grant','map/print':'Printers','map/door':'Accessible','map/bus':'Bus','rules':'policy','tool/final':'final','journey':'year','explore/colleges':'college'}
for h,n in P.items():
    for dev in('phone','desk'): add('link',dev,'shared link','open a friend’s link to '+h,start='#'+h,who='student who got a link',need='.',fact=n)
for h in ['r/doesnotexist','sos/old-guide','hidden/gone','c/oldlist','first/nope','admin/old','explore/oldpage','zzz','map/nope','r/']:
    for dev in('phone','desk'): add('oldlink',dev,'shared link','open a link that no longer exists: '+h,start='#'+h,who='student with an old bookmark',fact=r'moved|isn.t here|can.t find|no longer|gone|couldn.t find|old link')
# --- no searching: tap what you can see, three taps at most
B=[(['Food'],'pantr','food'),(['Food','Campus pantries'],'pantr','food'),(['Free stuff'],'free','perks'),(['Money','Free with your UCSC email'],'Adobe','perks'),(['Money','Before you spend'],'borrow','perks'),(['Jobs'],'Handshake','jobs'),(['Money','Paid internships'],'CUIP|Chancellor','jobs'),(['Money','Scholarships and grants'],'Scholarship','money'),(['Money','Deadlines'],'Winter','dates'),(['Money','Get through this week'],'food','money'),(['Money','Help paying for something'],'laptop','money'),(['Parking'],'TAPS|permit','park'),(['Parking','Do I need to move my car'],'move','park'),(['Parking','Rules and prices'],r'\$','park'),(['Map'],'building','campus'),(['Map','Accessible routes'],'accessib','access'),(['Map','Bus and shuttle'],'bus','bus'),(['Classes'],'your class','class'),(['Explore','Meet people'],'alone|people','people'),(['Explore','Meet people','I’m shy'],'.','people'),(['Get help'],'CAPS','health'),(['Explore','Hidden UCSC'],'place','fun'),(['Explore','Hidden UCSC','Sunset'],'Meadow','fun'),(['Explore','This week'],'week','fun'),(['Explore','Between classes'],'time','fun'),(['Explore','Clubs'],'club','people'),(['Explore','Your college'],'college','people'),(['Explore','All UCSC resources'],'secrets','perks'),(['Explore','Big sibling advice'],'.','plan'),(['Explore','Start something new'],'music','fun'),(['My UCSC','My goals','Build my quarter'],'week','plan'),(['My UCSC','What am I missing'],'year','plan'),(['My UCSC','My goals','Calculators'],'GPA','class'),(['My UCSC','My calendar','All dates'],'Winter','dates'),(['My UCSC','My Day'],'class','plan'),(['My UCSC','My goals','Adventure Passport'],'.','fun'),(['My UCSC','My goals','Before you graduate'],'gradu','plan'),(['My UCSC','My goals','My College Journey'],'year','plan'),(['See everything'],'.','plan'),(['Food','Cantú'],'pantr|24','food')]
for path,n,a in B:
    for dev in('phone','desk'): add('browse',dev,a,' > '.join(path),path=path,fact=n)
# --- the same question at a different time must give a different, still true, answer
T=[('last day to drop a class','2027-01-24T12:00:00-08:00','January 25',None),('last day to drop a class','2027-01-27T12:00:00-08:00','February 16|with a W','drop with no record is January 25'),('last day to drop a class','2027-02-20T12:00:00-08:00','NP|Pass|passed|withdraw|spring',r'is January 25|is February 16'),('last day to drop a class',SPR,'April|spring','January 25'),('waitlist','2027-01-10T12:00:00-08:00','January 13',None),('waitlist','2027-01-20T12:00:00-08:00','permission|spring','stop January 13'),('waitlist',SPR,'April 7','January 13'),('p/np deadline','2027-03-01T12:00:00-08:00','March 5',None),('p/np deadline','2027-03-10T12:00:00-08:00','spring|May 28',r'winter.s last day is March 5'),
('safe ride','2027-01-12T20:00:00-08:00','7|midnight|now',None),('safe ride','2027-01-13T01:30:00-08:00','dispatch|459-2231|ended|midnight|over',None),('safe ride','2027-01-12T14:00:00-08:00','7',None),('safe ride',BREAK,'break|quarter|resume|not run|may not',None),('library hours',BREAK,'break|closed|holiday|check',None),('food rn',BREAK,'closure|break|pantr|special',None),('food rn','2027-01-13T02:00:00-08:00','closed|pantr|late',None),('food rn',DAY,'open',None),('tutoring',BREAK,'quarter|start|January|begin|sign up',None),('tutoring',FIN,'final|end|now|sign up|tutor',None),('where can i hoop tonight',EVE,'10 ?pm|court',None),('where can i hoop tonight',LATE,'10 ?pm|closed|tomorrow',None),('basketball court',WKND,'court',None),('cuip','2027-01-12T12:00:00-08:00','Handshake|January',None),('cuip','2027-04-15T12:00:00-07:00','closed|over|next|passed|usually|again',None),('fafsa deadline','2027-02-20T12:00:00-08:00','March',None),('fafsa deadline','2027-03-20T12:00:00-07:00','passed|still|late|after|next',None),('im sick',WKND,'459-2591',None),('im sick',LATE,'459-2591',None),('dining hall hours',SUM,'summer|check|hour|usual|session',None),('last bus',LATE,'live|schedule|last|check',None),('last bus',WKND,'weekend|schedule|live|check|last',None)]
for q,at,yes,no in T:
    for dev in('phone','desk'): add('time',dev,'right time',q,q=q,at=at,yes=yes,no=no)
for q,at in [(q,a) for q in('park near baskin tonight','where can i park tonight','free parking right now','overnight parking') for a in('2027-01-12T15:00:00-08:00',EVE,'2027-01-12T21:30:00-08:00','2027-01-13T00:30:00-08:00',WKND)]:
    for dev in('phone','desk'): add('parktime',dev,'park',q,q=q,at=at)
# --- coming back to something saved
for r in ['cuip','fafsa','alumschol','stemdiv','waitlist','urdb','tix','movies','metro','dsc-cam','slugstart','trips']:
    for at in(DAY,'2027-06-20T12:00:00-07:00'):
        for dev in('phone','desk'): add('saved',dev,'come back','reopen saved '+r,rid=r,at=at,who='returning student')
# --- first search goes wrong, then they try again from the results page
for bad,good,top in [('asdf','free food','food|pantr'),('thing for photos','camera','camera'),('teacher help','tutor','tutor'),('money pls','emergency money','emergency'),('the blue bus','metro bus','bus|metro'),('comp eng','cse 120','tutor|cse 120'),('ball','basketball court','court|basketball'),('hw','help with homework','tutor'),('doc','im sick','health|sick|nurse'),('chem','chem tutor','tutor'),('rent','find an apartment','hous|rent'),('sad','i need someone to talk to','caps|talk'),('id','lost my id card','lost'),('dsc','borrow a camera','camera'),('oops','last day to drop','drop')]:
    for dev in('phone','desk'): add('recover',dev,'recover',f'{bad} then {good}',q=bad,q2=good,top=top,who='student who guesses wrong')
# --- keyboard only, and big text
for q,top in [('free food','food'),('tutoring','tutor'),('safe ride','safe ride'),('parking','park'),('wheelchair access','access'),('internship','intern'),('last day to drop','drop'),('im sick','health|sick'),('basketball court','court|basketball'),('adobe','adobe')]:
    add('keyboard','desk','access','keyboard only: '+q,q=q,top=top,who='desktop keyboard user')
    for dev in('phone','desk'): add('bigtext',dev,'access','200% text: '+q,q=q,top=top,who='student using larger text')
for h in ['','#food','#parking','#money/perks','#money/dates','#explore/classes','#help','#me','#week','#hidden','#r/dsc-cam','#spots']:
    for dev in('phone','desk'): add('bigtext',dev,'access','200% text on '+(h or 'home'),start=h,who='student using larger text')
# --- every guide, resource and place, opened straight from a shared link (devices alternate)
import os;I=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'ids.json')));dv=lambda i:('phone','desk')[i%2]
for i,(k,t) in enumerate(I['sos']): add('guide',dv(i),'help guides',t or k,start='#sos/'+k,who='stressed student',at=[DAY,LATE,WKND][i%3])
for i,(k,t) in enumerate([x for x in I['r'] if x[0] not in R]): add('link',dv(i),'shared link','open a friend’s link to '+k,start='#r/'+k,who='student who got a link',need='.',fact=r'free|\$|fee|cost|included|paid|hour|day|student')
for i,(k,t) in enumerate(I['places']): add('link',dv(i),'shared link','open a friend’s link to '+t,start='#hidden/'+k,who='student who got a link',need='.',fact=r'free|open|hour|walk|bus|get there|closed')
# --- the welcome: every kind of student with every goal
YR=['Incoming student','First-year','Second-year','Third-year','Fourth-year or beyond','Transfer student','Graduate student','Just exploring'];GL=[('Save money','save money'),('Discover free stuff','free'),('Make friends','people'),('Find a job','job'),('Land an internship','internship'),('Improve my grades','grades'),('Explore campus','explore'),('Find scholarships','scholarship'),('Get involved','involved'),('Stay active','active'),('Explore creative interests','making'),('Discover hidden opportunities','hidden'),('Figure out college life','college'),('Everything','.')]
for i,y in enumerate(YR):
    for j,(gl,why) in enumerate(GL): add('welcome',dv(i+j),'first visit',f'{y}, wants: {gl}',who=y,year=y,pick=gl,why=why)
# --- parking near different places at different times
for i,b in enumerate(['mchenry','kresge','porter','east field house','merrill','science hill','oakes','cowell','crown','music center','rachel carson','quarry plaza']):
    for j,a in enumerate(['2027-01-12T11:00:00-08:00','2027-01-12T18:30:00-08:00','2027-01-13T00:30:00-08:00',WKND]): add('parktime',dv(i+j),'park',f'parking near {b}',q=f'parking near {b}'+(' tonight' if j==1 else ''),at=a,day=True)
# --- searches written after the last fix and run once, to see how it does on wording nobody tuned for
from fresh import F
for gid,area,top,land,_ in G:
    if gid in F:
        for dev in('phone','desk'): add('fresh',dev,area,gid,q=F[gid],top=top,land=land,hold=True)
# --- someone is hurt right now, plus look-alikes that must not be sent to 911
from urgent import U,NOT
for n,l in((0,U),(1,NOT)):
    for q in l:
        for dev in('phone','desk'): add('urgent',dev,'emergency','not an emergency' if n else 'get help now',q=q,at=LATE,neg=bool(n))
if __name__=='__main__':
    from collections import Counter
    print(len(C),Counter(c['kind'] for c in C),Counter(c['dev'] for c in C),'distinct ignoring device:',len({json.dumps({k:v for k,v in c.items() if k not in('id','dev')},sort_keys=True) for c in C}))
