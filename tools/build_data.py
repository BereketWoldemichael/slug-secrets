import json
d=json.load(open('/home/claude/ss2/extracted.json'))
S=d['S']
byid={s['id']:s for s in S}

# ---- cost / access type
T={
'free':'dsc-cam aps practice slugworks dsi adobe sw lil laptop print spaces bike closet photo resume alum cowell rfm writing movies starrs pogonip freefun reserves drc rentals legal arb yogaheal tix kzsc spl loop saferide crowd lime younger empire events careertools pantries nocost gamelab vr slug48 letstalk slugcents tax fireside slugstart urdb oscce',
'fees':'lss metro seymour caps health gym gx ship',
'discount':'farm downtown upick sw2 popup',
'cost':'rec kayak boating pottery zipcar lick bridges trips surf wo home pe',
'need':'calfresh slugsupport eop laptopfix swipes emhouse abroad faadvance',
'competitive':'stemdiv ucdc projfund alumschol citris nhfq stranding rainbow niebanck foley hitchcock reyna gilman blum',
'paid':'econlab cuip jobs research',
'save':'ebill calpirg ucgpc fafsa',
'rule':'waitlist pnp repeat petition crossuc wnp teach svc',
}
for t,ids in T.items():
    for i in ids.split():
        if i in byid: byid[i]['$']=t

# ---- new verified resources
NEW=[
dict(id='niebanck',c='Career',t='$2,500 prize for environmental or urban planning work',d='Rachel Carson College’s Niebanck Founder’s Prize is open to any UCSC undergrad, any college or major, for theses, internships, field projects or research on the urban and built environment.',h='A faculty member, staff member or mentor has to nominate you, so ask one early. Nominations due March 15, 2027.',u='https://rachelcarson.ucsc.edu/academics/student-projects-funding/index',w=[],k=[]),
dict(id='foley',c='Career',t='$1,500–$2,500 to study or research abroad',d='Porter College’s Foley-Mendelssohn Travel Scholarship is open to all UCSC students, not just Porter.',h='See the colleges awards page for this year’s deadline.',u='https://colleges.ucsc.edu/advising-academics/student-awards-scholarships-grants/',w=[],k=[]),
dict(id='hitchcock',c='Career',t='Money for poetry projects (Hitchcock Fund)',d='Porter’s Hitchcock Modern Poetry Fund gives out about $20,000 a year in total, and it’s open to all UCSC students with a faculty sponsor.',h='Find a faculty sponsor first, then check the colleges awards page.',u='https://colleges.ucsc.edu/advising-academics/student-awards-scholarships-grants/',w=['creator'],k=[]),
dict(id='reyna',c='Career',t='Reyna Grande Scholarship for Latinx culture projects',d='Kresge offers this scholarship with one award open to any UCSC student.',h='Deadlines come in fall, winter and spring. See the colleges awards page.',u='https://colleges.ucsc.edu/advising-academics/student-awards-scholarships-grants/',w=['firstgen'],k=[]),
dict(id='gilman',c='Career',t='Up to $5,000 to study abroad if you get a Pell Grant',d='The Gilman Scholarship gives up to $5,000 to Pell-eligible U.S. citizens studying abroad. Global Learning lists it with dozens of other study-abroad awards.',h='Open the Global Learning scholarships list and stack awards.',u='https://globallearning.ucsc.edu/?p=2590',w=['firstgen','budget'],k=[]),
dict(id='blum',c='Career',t='Up to $2,000 for summer research on poverty',d='The Blum Scholar Grant funds summer (June–September) community-based research on poverty, social enterprise or participatory governance.',h='See the Global Learning scholarships list for the deadline.',u='https://globallearning.ucsc.edu/?p=2590',w=[],k=[]),
dict(id='fafsa',c='Food & money',t='Most UCSC scholarships come automatically from one form',d='UCSC gives out more than $26 million a year in scholarships, and most of it is awarded automatically from your FAFSA or California Dream Act application.',h='File by March 2 every year, even if you think you won’t qualify.',u='https://financialaid.ucsc.edu/',w=['budget','firstgen'],k=[],top=1),
dict(id='faadvance',c='Food & money',t='Financial aid late? Get an emergency advance',d='If your financial aid is delayed, the Emergency Advance program can cover you until it arrives. You need to be registered this quarter with enough pending aid to cover the advance.',h='Fill out the Financial Aid Emergency Advance application.',u='https://financialaid.ucsc.edu/types-of-aid/loans/ucsc-financial-aid-emergency-advance-program.html',w=['budget'],k=[1]),
dict(id='oscce',c='Health',t='Free help with roommate or friend conflicts',d='The Office of Student Conduct and Conflict Education offers conflict coaching, workshops and facilitated restorative conversations to help you work through conflict.',h='Contact the office from its conflict education page.',u='https://studentconduct.ucsc.edu/?p=227',w=['frosh'],k=[3]),
]
for n in NEW:
    S.insert(len(S)-3,n)
    byid[n['id']]=n
for t,ids in T.items():
    for i in ids.split():
        if i in byid: byid[i]['$']=t

missing=[s['id'] for s in S if '$' not in s]
print('no type:',missing)

# ---- money metadata: amt, kind, who, when
M={
'cuip':('Up to $5,500','Paid internship','Undergrads','Jan–Feb'),
'stemdiv':('Summer stipend','Paid research','STEM students','Feb 12'),
'ucdc':('$1,000 stipend','Program stipend','Unpaid DC interns','Varies'),
'projfund':('Up to $500','Project grant','All undergrads','Each quarter'),
'alumschol':('$3,000','Scholarship','Current students','See page'),
'citris':('$200–$5,000','Project grant','All students','Fall (projects)'),
'econlab':('Varies per session','Paid experiments','All students','Ongoing'),
'jobs':('Hourly pay','Campus jobs','All students','Ongoing'),
'research':('Pay or credit','Paid research','Engineering students','Ongoing'),
'niebanck':('$2,500','Prize','All undergrads (nominated)','Mar 15'),
'foley':('$1,500–$2,500','Travel scholarship','All students','See page'),
'hitchcock':('Share of ~$20,000/yr','Creative grant','All students (faculty sponsor)','See page'),
'reyna':('Scholarship','Scholarship','All students (1 award)','Fall/Winter/Spring'),
'gilman':('Up to $5,000','Study abroad','Pell-eligible U.S. citizens','See page'),
'blum':('Up to $2,000','Summer research','All students','See page'),
'fafsa':('$26M+ pool','Scholarships','Everyone who files','Mar 2'),
'slugsupport':('Need-based','Emergency grant','Students in crisis','Anytime'),
'faadvance':('Advance on aid','Emergency advance','Students with pending aid','Anytime'),
'calfresh':('Monthly grocery money','Food benefit','Eligible students','Anytime'),
'abroad':('Your aid applies','Study abroad','Aid recipients','See page'),
'eop':('Vouchers and support','Support program','EOP students','See page'),
'stranding':('Internship','Research internship','Students','Varies'),
'slug48':('Prizes','Competition','All undergrads','April'),
}
for i,(a,k,w,when) in M.items():
    byid[i]['m']={'amt':a,'kind':k,'who':w,'when':when}

# ---- deadlines (ISO), approx flags
DL=[
('2027-01-04','Winter quarter classes start','Have your waitlists set and your bus pass ready.','https://admissions.ucsc.edu/apply/dates-and-deadlines.html',0,None),
('2027-01-13','Waitlists stop running','After this you need a permission number from the instructor.','https://registrar.ucsc.edu/calendars-resources/academic-calendar/',0,'waitlist'),
('2027-01-25','Last day to add, drop or swap a class','After this, adding needs a permission number and dropping leaves a W.','https://registrar.ucsc.edu/calendars-resources/academic-calendar/',0,None),
('2027-02-24','Spring enrollment appointments begin','Check your exact time in MyUCSC under Enrollment Dates. Prep week is Feb 17–23.','https://registrar.ucsc.edu/calendars-resources/academic-calendar/',0,None),
('2027-03-12','Spring UC SHIP waiver deadline','Only if you are newly covered by other insurance. An approved fall or winter waiver already covers the year.','https://health.ucsc.edu/billing-insurance/uc-ship/premiums-dates/',0,'ship'),
('2027-03-23','Spring housing and registration fees due','Set aid and payments up before this day.','https://registrar.ucsc.edu/calendars-resources/academic-calendar/',0,None),
('2027-04-16','Spring: last day to add, drop or swap a class','After this, dropping leaves a W.','https://registrar.ucsc.edu/calendars-resources/academic-calendar/',0,None),
('2027-01-15','CUIP paid internships post on Handshake','Up to $5,500. Applications run January–February.','https://careers.ucsc.edu/intern/cuip',1,'cuip'),
('2027-01-27','STEM Career & Internship Fair (late January)','In 2026 it was Jan 28 at Stevenson Event Center. Register on Handshake.','https://careers.ucsc.edu/',1,None),
('2027-02-16','Last day to drop with a W','No approval needed through this day. After that, the non-punitive NP option in weeks 7–9.','https://registrar.ucsc.edu/calendars-resources/academic-calendar/',0,'wnp'),
('2027-02-12','Paid summer research application due (MARC, UC LEADS, CAMP)','One application for STEM Diversity programs. Letters due a week later.','https://stemdiv.ucsc.edu/research-opportunities/summer-research-funding/',0,'stemdiv'),
('2027-03-02','FAFSA / CA Dream Act priority deadline','Most of UCSC’s scholarship money is awarded automatically from this.','https://financialaid.ucsc.edu/',0,'fafsa'),
('2027-03-05','Last day to switch to Pass/No Pass (week 9)','Up to 25% of your UCSC credits can be P/NP.','https://registrar.ucsc.edu/calendars-resources/academic-calendar/',0,'pnp'),
('2027-03-15','Niebanck Founder’s Prize ($2,500) nominations due','A faculty or staff member nominates you, so ask early.','https://rachelcarson.ucsc.edu/academics/student-projects-funding/index',0,'niebanck'),
('2027-03-15','Summer sailing class signup opens','Community Boating Center. Student membership is $69 a quarter.','https://goslugs.com/sports/2026/2/4/about-us',0,'boating'),
('2027-03-29','Spring quarter classes start','Follows the UC calendar. Confirm on the registrar site.','https://registrar.ucsc.edu/',1,None),
('2027-04-23','Slug48 film competition (late April)','Free and open to all undergrads. In 2026 it started Friday, April 24.','https://slug48.ucsc.edu/',1,'slug48'),
('2027-04-24','Spring U-Pick starts at the UCSC Farm','Saturdays 9am–noon. Students with ID get 25% off.','https://events.ucsc.edu/?p=10014972',0,'upick'),
('2027-05-07','Spring: last day to drop with a W (week 6)','Same rule as every quarter.','https://registrar.ucsc.edu/calendars-resources/academic-calendar/',0,'wnp'),
('2027-05-28','Spring: last day for Pass/No Pass (week 9)','Same rule as every quarter.','https://registrar.ucsc.edu/calendars-resources/academic-calendar/',0,'pnp'),
('2027-06-10','Lick Observatory summer night tickets go on sale','In 2026 they went on sale June 10 and sold out. About $75.','https://www.lickobservatory.org/events',1,'lick'),
]
DL=[dict(d=a,t=b,x=c,u=u,a=ap,id=i) for a,b,c,u,ap,i in DL]

BUCKET=[
('Create','Record a song or podcast in the McHenry studio','aps',None),('Create','Host a show on KZSC radio','kzsc',None),('Create','Make something with a 3D printer or laser cutter','slugworks',None),('Create','Make a film for Slug48','slug48','Spring'),('Create','Try VR in the VizLab','vr',None),('Create','Throw something on the wheel at a pottery co-op','pottery',None),
('Outdoors','Learn to surf','surf',None),('Outdoors','Go sailing out of Santa Cruz Harbor','boating',None),('Outdoors','Go on an Adventure Rec trip','trips',None),('Outdoors','See the monarchs at Natural Bridges','bridges','Oct–Feb'),('Outdoors','Pick strawberries at the campus farm','upick','Spring–summer'),('Outdoors','Walk the whole Arboretum','arb',None),('Outdoors','Explore the old lime kilns','lime',None),('Outdoors','Look through a telescope at Lick Observatory','lick','Summer'),
('Campus life','See a free UCSC theater or dance show','tix',None),('Campus life','Visit all ten residential colleges','#colleges',None),('Campus life','Join a club','#clubs',None),('Campus life','Play retro games at the library game lab','gamelab',None),('Campus life','Visit the Seymour Marine Discovery Center','seymour',None),('Campus life','Use your free Metro pass to explore the county','metro',None),('Campus life','Go to a Slug Start event','slugstart','Fall'),
('Growth','Take a class totally outside your major','#classes',None),('Growth','Go to office hours just to talk',None,None),('Growth','Apply for a research position','urdb',None),('Growth','Get a free LinkedIn headshot','photo',None),('Growth','Get paid in an econ experiment','econlab',None),('Growth','Apply for project or event funding','projfund',None),('Growth','File your FAFSA or Dream Act on time','fafsa','By Mar 2'),
('Give back','Tell a friend about a secret they didn’t know',None,None),('Give back','Volunteer or help run a campus event','#clubs',None),
]
BUCKET=[dict(cat=a,t=b,id=c,season=s) for a,b,c,s in BUCKET]

CLASSES=[
dict(t='Natural History Field Quarter',code='ENVS 107A–D',cr='15–20 credits',when='Spring (apply in fall)',who='Open to all majors; ENVS majors need ENVS 100/100L',d='Camp and learn outdoors at UC Natural Reserves across California all spring. Scholarships for accepted students.',u='https://norriscenter.ucsc.edu/get-involved/natural-history-classes/natural-history-field-quarter.html'),
dict(t='Teach your own seminar',code='192 Directed Student Teaching',cr='5 credits',when='Propose the quarter before',who='Upper-division standing + a faculty supervisor',d='Design and teach a lower-division seminar under a professor’s supervision. Offered in many departments.',u='https://catalog.ucsc.edu/en/current/general-catalog/courses/cowl-cowell-college/upper-division/cowl-192'),
dict(t='Take a class taught by a student',code='Courses numbered 42',cr='Varies',when='Check the class schedule',who='Open; Pass/No Pass only',d='Student-Directed Seminars are taught by fellow students under faculty supervision. They are graded Pass/No Pass only.',u='https://catalog.ucsc.edu/en/2025-2026/general-catalog/undergraduate-information/undergraduate-academic-program/evaluating-academic-performance'),
dict(t='Sailing, scuba, kayaking and surfing PE',code='PHYE',cr='Noncredit',when='Fall, winter, spring',who='All students; take as many as you want',d='Learn ocean skills on Monterey Bay. PE classes don’t count toward graduation, but they’re on your record.',u='https://recreation.ucsc.edu/boating/kayak/pe.html'),
dict(t='Ecology field quarter ("Supercourse")',code='BIOE 151A–D',cr='19 credits',when='By application, about two quarters ahead',who='Mainly EEB majors; check requirements',d='A full quarter of field research at UC Natural Reserves, plus lectures on campus.',u='https://eeb.ucsc.edu/academics/undergrad/field-experience/field-experience-quarters.html'),
dict(t='Letterpress printing and bookbinding',code='COWL 70A/B/C',cr='See catalog',when='Winter and spring',who='See catalog',d='Learn hand-operated letterpress printing at the Cowell Press, running since 1969.',u='https://cowell.ucsc.edu/academics/cw-related-programs/cowell-press/index.html'),
dict(t='Field study for internships or your own project',code='MERR 90F',cr='2 or 5 credits',when='Fall and winter',who='Contact openup@ucsc.edu',d='Earn credit for an internship or a self-designed project through Merrill College.',u='https://merrill.ucsc.edu/academics/student_opportunities/index.html'),
dict(t='Play in a gamelan, mariachi or jazz ensemble',code='MUSC ensembles',cr='For credit',when='Audition schedule each quarter',who='Some need auditions',d='About 22 for-credit ensembles, including two gamelans, mariachi, West African drumming, jazz, orchestra and choir.',u='https://music.ucsc.edu/ensembles'),
dict(t='Rainbow Theater',code='THEA 56R',cr='See catalog',when='Spring (after fall auditions)',who='By audition',d='Theater by and about students of color. Accepted students take the spring course.',u='https://aarcc.ucsc.edu/get-involved/arts-and-enrichment.html'),
dict(t='Take a class at another UC',code='Simultaneous enrollment',cr='Varies',when='Fall, winter, spring',who='Talk to your adviser first',d='Enroll in a course at another UC campus without extra fees.',u='https://catalog.ucsc.edu/en/current/general-catalog/undergraduate-information/undergraduate-academic-program/field-and-exchange-programs/cross-campus-or-simultaneous-enrollment-with-other-university-of-california-campuses'),
]

AW='https://colleges.ucsc.edu/advising-academics/student-awards-scholarships-grants/'
COLLEGES=[
dict(n='Cowell',u='https://cowell.ucsc.edu/academics/cowell-project.html',items=[
 ('Student Project Fund, up to $500 for research, creative or event projects','Members'),('Writing and art prizes from $500 to $1,000 (Dizikes Writing Prize, poetry, short story, illustration)','Members'),('Cowell Service Citation, $500, by nomination','Any college'),('Targ Cowell Press Award, $200','Any college'),('Cowell Press letterpress program, winter and spring (COWL 70A/B/C)','See catalog')]),
dict(n='Stevenson',u='https://stevenson.ucsc.edu/academics/scholarships/index.html',items=[
 ('Scholarships from $500 to $3,500, including the Halverson ($3,500/yr, renewable up to 4 years)','Members'),('SPAN paid research apprenticeships with faculty, up to 80 hours in spring','Members'),('Student Project Fund, up to $500','Members'),('Fireside Lounge: open 8am–2am, with a piano','Members')]),
dict(n='Crown',u='https://catalog.ucsc.edu/en/2025-2026/general-catalog/undergraduate-information/the-colleges-and-student-life/the-colleges/crown-college',items=[
 ('Innovation & Entrepreneurship Certificate','See catalog'),('Radio, podcasting, videography and digital theater classes','See catalog'),('CAVEAT: center for the ethics of emerging technology','Open'),('Project funds for class materials','Members')]),
dict(n='Merrill',u='https://merrill.ucsc.edu/academics/student_opportunities/index.html',items=[
 ('Paid Undergraduate Research Mentorship Program for upper-division students','Members'),('MERR 90F field study credit (2 or 5 units)','See page'),('Pottery Co-op, open 24/7, $200/yr','Lottery'),('Student government funds events (meets Thursdays 8pm)','Members')]),
dict(n='Porter',u=AW,items=[
 ('Foley-Mendelssohn Travel Scholarship, $1,500–$2,500 for study or research abroad','Any college'),('Hitchcock Modern Poetry Fund (about $20,000/yr total, faculty sponsor needed)','Any college'),('Undergraduate Fellowships, $200–$500, and paid Research Fellowships','Members'),('The koi pond, the Squiggle sculpture and yearly student murals','Open')]),
dict(n='Kresge',u='https://kresge.ucsc.edu/activities/coops/index.html',items=[
 ('Reyna Grande Scholarship (one award open to any student)','Any college'),('Owl’s Nest café: coffee, smoothies, grab-and-go','Open'),('Kresge Garden Co-op: orchard, herbs and seasonal produce','See page'),('Christenson Scholarship, $1,500 (Kresge and Cowell)','Members')]),
dict(n='Oakes',u=AW,items=[('Atharva Chinchwadkar Scholarship, $1,500','Members'),('Rigoberta Menchú Scholarship through Oakes Senate','Members')]),
dict(n='Rachel Carson',u='https://rachelcarson.ucsc.edu/academics/student-projects-funding/index',items=[('Niebanck Founder’s Prize, $2,500, nominations due Mar 15, 2027','Any college'),('Internship and research funding for sustainability projects','See page')]),
dict(n='College Nine',u=AW,items=[('Project funding and leadership internships (Alternative Spring Break, PRAXIS, Garden Club)','Members'),('Applications usually due week 3 of each quarter','Members')]),
dict(n='John R. Lewis',u=AW,items=[('Project funding and leadership internships, shared with College Nine','Members'),('Terry Freitas Commons food pantry is nearby','Open')]),
]
COLLEGES=[dict(n=c['n'],u=c['u'],items=[dict(t=a,who=b) for a,b in c['items']]) for c in COLLEGES]

HELP=[
dict(id='danger',t='I’m in crisis or not safe right now',lines=[('Call 911 if anyone is in immediate danger.','tel:911','Call 911'),('CAPS crisis counselors, 24/7. After hours, press 3.','tel:+18314592628','Call CAPS'),('988 Suicide & Crisis Lifeline, call or text.','tel:988','Call 988'),('Crisis Text Line: text HOME to 741741.','sms:741741?&body=HOME','Text')],steps=[]),
dict(id='food',t='I don’t have enough food',lines=[('Basic Needs crisis line for urgent food needs, Mon–Fri 11am–5pm','tel:+18314597003','Call')],steps=['Request free emergency meal swipes (up to twice a year).','Walk into any campus pantry. No questions asked.','Apply for CalFresh for monthly grocery money.','Grab free soup and coffee at the Cowell Coffee Shop.'],ids=['swipes','pantries','calfresh','cowell','rfm','popup']),
dict(id='housing',t='I don’t have a safe place to sleep',lines=[('Basic Needs crisis line for urgent housing needs, Mon–Fri 11am–5pm','tel:+18314597003','Call')],steps=['Call the Basic Needs crisis line first. Emergency housing is mostly on campus.','For your next place, use Community Rentals listings.','Landlord trouble? Get free legal advice.'],ids=['emhouse','rentals','legal']),
dict(id='money',t='I have a money emergency',lines=[],steps=['Slug Support’s emergency fund can cover rent, deposits, textbooks, car or laptop repair and medical bills. Fill out the Basic Needs Assessment and upload it.','If your financial aid is late, apply for a Financial Aid Emergency Advance.','EOP students: ask EOP about emergency help.','Book a free session with SlugCents for a money plan.'],ids=['slugsupport','faadvance','laptopfix','eop','slugcents']),
dict(id='class',t='I’m failing or falling behind in a class',lines=[],steps=['Get free tutoring now: LSS tutoring and the writing center.','Through week 6 you can drop with a W, no approval needed. Weeks 7–9, ask about the non-punitive NP if you’re in good standing.','You can switch to Pass/No Pass until week 9.','Talk to your college adviser. If you get a C- or lower, you can retake it later.','Dealing with an injury or illness? The DRC also helps with temporary conditions.'],ids=['lss','writing','wnp','pnp','repeat','drc']),
dict(id='family',t='A family emergency or illness hit during the quarter',lines=[('CAPS, 24/7','tel:+18314592628','Call CAPS')],steps=['Tell your instructors as soon as you can and ask about an Incomplete (I) grade or extensions.','Your college advising office handles late withdrawals for medical or personal reasons, through the end of the following quarter.','Missed a deadline because of it? You can petition.'],ids=['petition','wnp']),
dict(id='conflict',t='I’m in a conflict with a roommate or friend',lines=[],steps=['Get free conflict coaching or a facilitated conversation through the Office of Student Conduct and Conflict Education.','Off campus? Community Rentals has a renters workshop, and you can get free legal advice.'],ids=['oscce','rentals','legal']),
dict(id='violence',t='I experienced sexual or relationship violence',lines=[('CARE advocates: free and confidential','tel:+18315022273','Call CARE'),('Monarch Services: 24/7 bilingual crisis line','tel:+18889004232','Call')],steps=['You decide what happens next. Advocates can explain your options without pressure.'],ids=['yogaheal']),
dict(id='health',t='I’m sick or hurt and not sure what to do',lines=[('24/7 nurse advice line','tel:+18314592591','Call')],steps=['Many health services are free for every registered student, even without insurance.','Your student insurance includes dental cleanings and a $10 eye exam.'],ids=['nocost','ship','health']),
dict(id='ride',t='I need a safe way to get around at night',lines=[],steps=['Book a free Safe Ride, 7pm–midnight, in the flexigo app.','Campus shuttles are free, and flexigo shows where they are live.'],ids=['saferide','loop']),
]
HELP=[dict(id=h['id'],t=h['t'],lines=[dict(t=a,href=b,label=c) for a,b,c in h['lines']],steps=h['steps'],ids=h.get('ids',[])) for h in HELP]


ALL=[0,1,2,3,4,5,6]; WK=[1,2,3,4,5]
HOURS=[
 dict(t='CAPS crisis line',where='Phone',always=True,id='caps',u='https://caps.ucsc.edu/counseling/crisis-assistance.html',note='Call 831-459-2628, press 3 after hours'),
 dict(t='Nurse advice line',where='Phone',always=True,id='nocost',u='https://health.ucsc.edu/resources/no-cost/',note='831-459-2591'),
 dict(t='Music Center practice rooms',where='Music Center',rules=[dict(days=ALL,open='07:00',close='24:00')],closed=[dict(**{'from':'2026-12-12','to':'2027-01-03','why':'Shorter hours over break. Check before you go.'})],id='practice',u='https://music.ucsc.edu/'),
 dict(t='Stevenson Fireside Lounge',where='Stevenson College, Room 177',rules=[dict(days=ALL,open='08:00',close='02:00')],id='fireside',u='https://stevenson.ucsc.edu/activities/facilities/fireside-lounge.html',note='Check access rules for your college'),
 dict(t='UCSC Arboretum',where='Arboretum Rd off Empire Grade',rules=[dict(days=ALL,open='09:00',close='17:00')],id='arb',u='https://arboretum.ucsc.edu/visit/admission-and-hours/index.html',note='Free with student ID. Holiday hours may differ'),
 dict(t='UCSC Farm & Chadwick Garden',where='Lower campus, Farm Rd',rules=[dict(days=ALL,open='08:00',close='18:00')],id='farm',u='https://casfs.ucsc.edu/',note='Self-guided. Don’t pick without permission'),
 dict(t='Basic Needs crisis line',where='Phone 831-459-7003',rules=[dict(days=WK,open='11:00',close='17:00')],closed=[dict(**{'from':'2026-12-24','to':'2027-01-03','why':'Closed for winter break (Dec 24–Jan 3)'})],id='slugsupport',u='https://deanofstudents.ucsc.edu/slug-support/getting-started/'),
 dict(t='Safe Ride',where='Book in the flexigo app',rules=[dict(days=ALL,open='19:00',close='24:00')],closed=[dict(**{'from':'2026-12-11','to':'2027-01-03','why':'Paused between quarters'})],id='saferide',u='https://transportation.ucsc.edu/buses-shuttles/safe-ride/'),
 dict(t='KZSC 88.1 FM office',where='Phone 831-459-2811',rules=[dict(days=WK,open='10:00',close='17:00')],id='kzsc',u='https://kzsc.org/volunteer/',note='Break hours may differ'),
 dict(t='Produce Pop-Up farmstand',where='Wed: McHenry Library · Fri: Science & Engineering Library',rules=[dict(days=[3,5],open='11:00',close='15:00')],inQuarterOnly=True,id='popup',u='https://basicneeds.ucsc.edu/food/on-campus-food.html',note='Confirm this quarter’s schedule'),
 dict(t='Community Boating Center',where='Santa Cruz Harbor',rules=[dict(days=[0,6],open='12:00',close='17:00')],id='boating',u='https://goslugs.com/sports/2026/2/4/about-us',note='Members only'),
]
# activity attributes for the "I'm bored" / date / weekend planner
# mins, cost 0 free / 1 under $20 / 2 more, where campus|town, when day|night|any, modes
ACT=[
 ('arb',90,0,'campus','day','solo friends date'),('lime',45,0,'campus','day','solo friends date'),('gamelab',90,0,'campus','any','solo friends'),
 ('vr',90,0,'campus','any','solo friends'),('practice',60,0,'campus','any','solo'),('aps',120,0,'campus','any','solo friends'),
 ('farm',60,0,'campus','day','solo friends date'),('upick',90,1,'campus','day','friends date'),('gym',60,0,'campus','any','solo friends'),
 ('gx',60,0,'campus','any','solo friends'),('fireside',60,0,'campus','night','solo friends'),('tix',150,0,'campus','night','friends date'),
 ('movies',120,0,'campus','night','solo date'),('dsc-cam',180,0,'campus','day','friends'),('bridges',120,0,'town','day','solo friends date'),
 ('seymour',120,0,'town','day','friends date'),('younger',120,0,'town','day','friends date'),('freefun',150,0,'town','night','friends date'),
 ('downtown',120,1,'town','any','friends date'),('pogonip',120,0,'town','day','solo friends date'),('boating',180,2,'town','day','friends date'),
 ('surf',180,2,'town','day','friends'),('lick',300,2,'town','night','date friends'),('metro',240,0,'town','day','solo friends date'),
 ('trips',480,2,'town','day','friends'),('spaces',60,0,'campus','any','solo'),
]
ACT=[dict(id=a,mins=b,cost=c,where=d,when=e,modes=f.split()) for a,b,c,d,e,f in ACT]
INTERESTS=[
 dict(k='music',t='Music',cats=[],kw='\\bmusic|a cappella|choir|mariachi|\\brap\\b|\\bdj\\b|\\bband\\b|gamelan',ids=['aps','practice','kzsc']),
 dict(k='dance',t='Dance',cats=[],kw='\\bdanc|ballroom|hip hop|folklor|k-pop|bhangra|\\braas\\b',ids=['gx']),
 dict(k='games',t='Gaming',cats=['Games & hobbies'],kw='\\bgam(e|es|ing)\\b|chess|pok[eé]mon|anime|tabletop|mahjong|rhythm|yu-gi',ids=['gamelab','vr']),
 dict(k='tech',t='Tech & coding',cats=['STEM & tech'],kw='comput|developer|hack|quantum|\\bai\\b|engineer|high performance',ids=['slugworks','citris','urdb']),
 dict(k='health',t='Pre-health',cats=['Pre-health'],kw='',ids=['urdb']),
 dict(k='biz',t='Business & law',cats=['Business & law'],kw='business|consult|invest|law|finance|pitch',ids=['careertools','projfund']),
 dict(k='art',t='Art, film & writing',cats=['Art, media & writing'],kw='film|photo|art|magazine|writing|comic|craft',ids=['dsc-cam','slug48','pottery']),
 dict(k='outdoors',t='Outdoors',cats=[],kw='outdoor|garden|sustainab|environment|hike|surf',ids=['trips','surf','boating','nhfq']),
 dict(k='culture',t='Culture & identity',cats=['Culture & identity'],kw='',ids=['rainbow']),
 dict(k='faith',t='Faith',cats=['Faith'],kw='',ids=[]),
 dict(k='service',t='Service & activism',cats=['Service & advocacy'],kw='volunteer|service|advoca',ids=['projfund']),
 dict(k='comedy',t='Comedy & theater',cats=[],kw='comedy|\\bimprov\\b|theat|sketch|rocky horror|voice act',ids=['tix','rainbow']),
]

# ---- Before You Buy: what people search for -> verified UCSC alternatives (resource ids only; no invented prices)
BUY=[
 dict(k='Camera or video gear',kw='camera cameras dslr mirrorless camcorder gopro go pro 360 video vlog tripod lens lenses green screen film filming photography photo gear lighting',ids=['dsc-cam']),
 dict(k='Microphone or audio recorder',kw='mic mics microphone microphones audio recorder zoom recorder podcast mic voice recorder',ids=['dsc-cam','aps']),
 dict(k='Recording studio time',kw='studio recording studio vocal booth record music record song podcast studio voiceover booth',ids=['aps','practice','kzsc']),
 dict(k='Laptop or charger',kw='laptop laptops computer pc mac macbook chromebook charger power bank portable charger',ids=['laptop','laptopfix']),
 dict(k='VR headset',kw='vr virtual reality headset oculus quest vive',ids=['vr']),
 dict(k='Video games or a console',kw='video games game console xbox playstation ps5 switch nintendo wii gaming',ids=['gamelab']),
 dict(k='Textbooks',kw='textbook textbooks book books course reader reader ebook e-book',ids=['reserves','spl','eop']),
 dict(k='Printing',kw='print printing printer prints copies copy',ids=['print']),
 dict(k='Adobe apps (Photoshop, Premiere…)',kw='adobe photoshop premiere premiere pro illustrator after effects lightroom acrobat indesign creative cloud ps pr ai',ids=['adobe']),
 dict(k='Office, MATLAB and engineering software',kw='microsoft office word excel powerpoint 365 matlab autocad autodesk fusion maya arcgis jmp software',ids=['sw']),
 dict(k='Canva, SPSS, Mathematica and more',kw='canva spss mathematica maple sas prism graphpad biorender filemaker stats software statistics',ids=['sw2']),
 dict(k='3D printing or laser cutting',kw='3d printer 3d printing laser cutter laser cutting cnc makerspace prototype',ids=['slugworks','dsi']),
 dict(k='Groceries and meals',kw='food groceries grocery meal meals lunch dinner snacks eat eating hungry restaurant takeout doordash',ids=['pantries','rfm','cowell','calfresh','swipes','popup','upick']),
 dict(k='Interview clothes',kw='suit suits blazer interview clothes business casual professional clothes dress shoes tie outfit',ids=['closet']),
 dict(k='Headshots',kw='headshot headshots linkedin photo professional photo portrait photographer',ids=['photo']),
 dict(k='Tutoring',kw='tutor tutoring tutors chegg help with class homework help study help writing help essay',ids=['lss','writing']),
 dict(k='Getting around',kw='bus uber lyft rideshare ride car taxi transport transportation commute shuttle',ids=['metro','loop','saferide','zipcar','home']),
 dict(k='Bike gear and repairs',kw='bike bicycle helmet bike light bike repair tune up tune-up',ids=['bike']),
 dict(k='Legal help',kw='lawyer attorney legal advice lease landlord tenant eviction deposit',ids=['legal','rentals']),
 dict(k='Gym or fitness classes',kw='gym membership gym fitness yoga zumba kickboxing workout pilates pool swim classfitness',ids=['gym','gx','yogaheal']),
 dict(k='Surf, camping or outdoor gear',kw='surfboard surf board wetsuit tent camping gear sleeping bag kayak paddle board outdoor gear',ids=['rec','kayak','surf','trips']),
 dict(k='Therapy or counseling',kw='therapy therapist counseling counselor mental health psychologist talk to someone',ids=['caps','letstalk']),
 dict(k='Doctor, dentist or glasses',kw='doctor clinic dentist dental cleaning glasses contacts eye exam optometrist vaccine flu shot sti test hiv test',ids=['nocost','ship','health']),
 dict(k='News and streaming',kw='new york times nyt economist news subscription streaming movies netflix kanopy hoopla documentaries',ids=['spl','movies']),
 dict(k='Tax filing',kw='tax taxes turbotax tax prep tax return h&r block',ids=['tax']),
 dict(k='Museums, shows and things to do',kw='museum aquarium tickets concert show theater movie ticket date night activities',ids=['seymour','arb','tix','downtown','freefun']),
 dict(k='Practice room or instrument space',kw='piano practice room keyboard drum instrument rehearsal space',ids=['practice']),
 dict(k='Study room',kw='study room quiet room group study room reserve a room meeting room',ids=['spaces','fireside']),
 dict(k='Pottery or a studio space',kw='pottery ceramics clay kiln wheel art studio',ids=['pottery']),
 dict(k='Interview practice or career coaching',kw='career coach resume review interview prep mock interview resume writer',ids=['careertools','resume']),
]
for b in BUY: b['kw']=b['kw'].split()
# ---- I Feel Lost: gentle, practical next steps. Every link is a verified resource or official office.
LOST=[
 dict(id='friends',t='I haven’t made friends yet',hi='That’s more common than it looks, especially in your first quarters. Friendships here usually start with showing up to the same thing more than once.',
  steps=['Pick one club that sounds fun and DM them on Instagram this week.|#people','Try something drop-in, like a free Group Exercise class or a free theater show.|gx','Go back to the same thing three times. That’s when strangers start feeling like friends.|'],
  opps=['slugstart','tix','trips','kzsc'],support=['letstalk']),
 dict(id='behind',t='I feel behind everyone else',hi='Most people feel this, and most of what you see from others is the highlight reel. Beginners are welcome in almost everything here.',
  steps=['Get free tutoring for the one class that worries you most.|lss','Search the research database. Many spots ask for curiosity, not experience.|urdb','Talk to your college adviser about a plan that fits you.|https://advising.ucsc.edu/'],
  opps=['careertools','projfund','econlab'],support=['letstalk','starrs']),
 dict(id='major',t='I don’t know what to do with my major',hi='You don’t need it figured out. Trying things is how people figure it out.',
  steps=['Book free career coaching or try the Focus 2 career quiz with Career Success.|careertools','Take one class completely outside your major.|#classes','Ask a professor in office hours how they got into their field.|'],
  opps=['urdb','cuip','teach'],support=['resume']),
 dict(id='money',t='I’m struggling financially',hi='Asking for help with money is normal here. These programs exist because a lot of students need them.',
  steps=['Call the Basic Needs crisis line about urgent food or housing needs (Mon–Fri 11–5).|tel:+18314597003','Apply for CalFresh for monthly grocery money.|calfresh','Use the free food pantries today. No one asks why.|pantries'],
  opps=['faadvance','fafsa','jobs','slugcents'],support=['slugsupport','eop']),
 dict(id='overwhelmed',t='I’m overwhelmed with school',hi='Feeling underwater doesn’t mean you’re failing. It usually means you need fewer things at once and someone in your corner.',
  steps=['Talk to a counselor for free, today. Let’s Talk is drop-in.|letstalk','Know your options: drop with a W through week 6, or switch to Pass/No Pass through week 9.|wnp','Get tutoring for the hardest class so it stops taking all your time.|lss'],
  opps=['drc','reserves','spaces'],support=['caps','letstalk']),
 dict(id='homesick',t='I’m homesick',hi='Missing home means you have people worth missing. It usually eases as this place starts to feel like yours.',
  steps=['Talk it through with a counselor. It’s free and confidential.|letstalk','Find a cultural or community group that feels familiar.|#people:culture','Plan a cheap trip home over break.|home'],
  opps=['slugstart','events','freefun'],support=['caps']),
 dict(id='reinvent',t='I want to reinvent myself',hi='College is one of the easiest times to become someone new. Nobody here has you in a box.',
  steps=['Pick three things from the bucket list you’d never have done before.|#bucket','Audition for a show or pitch your own radio show.|kzsc','Take a surf, sailing or scuba PE class just for you.|pe'],
  opps=['nhfq','slug48','pottery','trips'],support=['letstalk']),
 dict(id='likeme',t='I want to find people like me',hi='They’re here. With almost 200 clubs, there’s a group for your culture, your faith, your hobbies and your field.',
  steps=['Use Find Your People to match your interests to clubs.|#people','Browse culture and identity groups.|#people:culture','If you’re a transfer, connect with STARRS.|starrs'],
  opps=['eop','rainbow','slugstart'],support=['letstalk']),
 dict(id='missing',t='I don’t know what opportunities I’m missing',hi='That’s exactly why this site exists. Start with what fits you.',
  steps=['Personalize Slug Secrets in 30 seconds to get picks for you.|#personalize','Check the Free Money Finder for funding you qualify for.|#money','Build a 10-week plan for this quarter.|#quarter'],
  opps=['cuip','adobe','metro','econlab'],support=['resume']),
]
for x in LOST:
    x['steps']=[dict(zip(('t','to'),st.split('|',1))) for st in x['steps']]
# ---- This Week: hand-curated entries (title, details, link, ISO start, ISO end). Expired ones hide automatically.
WEEKLY=[]

# ---- Things I wish I knew freshman year (advice; every factual line links to a verified resource)
WISH=[
 ('Money','Your fees already pay for a lot. The bus, tutoring, the gym and counseling are yours to use, so use them.','metro'),
 ('Money','Adobe Creative Cloud is free while you’re a student. Don’t pay for Photoshop.','adobe'),
 ('Money','File the FAFSA or Dream Act by March 2 every year. Most UCSC scholarship money comes from it automatically.','fafsa'),
 ('Money','Check the library’s course reserves before you buy a textbook. It might be sitting there for free.','reserves'),
 ('Money','Pay your bill by bank transfer instead of a card and skip the extra fee.','ebill'),
 ('Classes','Go to office hours early, before you need help. Professors can only write strong letters for students they actually know.',''),
 ('Classes','Learn the waitlist rules before enrollment opens. Swapping and permission numbers change everything.','waitlist'),
 ('Classes','You can drop with a W through week 6 and switch to Pass/No Pass through week 9. Know that before week 5.','wnp'),
 ('Classes','Tutoring isn’t for people who are failing. It’s for people who want the class to take less of their life.','lss'),
 ('People','Most clubs post meeting times on Instagram in the first few weeks. DMing them is normal.','#people'),
 ('People','Go to the same thing three times. That’s usually when strangers turn into friends.',''),
 ('People','Drop-in Group Exercise classes are an easy way to see the same faces every week.','gx'),
 ('Career','Every campus job is posted on Handshake. Turn on alerts and apply early.','jobs'),
 ('Career','Research spots often want curiosity, not experience. Email the professors whose work you like.','urdb'),
 ('Career','CUIP pays up to $5,500 for a campus internship, and applications open in January.','cuip'),
 ('Career','Get a free headshot and free interview clothes before the career fair, not the night before.','photo'),
 ('Campus','Book a study room on spaces.ucsc.edu instead of wandering around looking for a seat.','spaces'),
 ('Campus','You can borrow cameras, mics and even VR headsets for free.','dsc-cam'),
 ('Campus','Counseling is free and Let’s Talk is drop-in. You don’t have to be in crisis to go.','letstalk'),
 ('Campus','Safe Ride will get you home at night for free. Save it in your phone now.','saferide'),
]
WISH=[dict(cat=a,t=b,to=c) for a,b,c in WISH]
# ---- It's not too late: recovery guides. years: all | early (1st-2nd year) | late (3rd year+, transfers)
LATE=[
 dict(id='academic',t='Academically',hi='Behind in classes isn’t a verdict on you. Most of it is fixable with the right deadline and a little help.',steps=[
  ('Get tutoring for the class that’s hurting most, this week.','lss','all'),
  ('Know your options before the deadlines: drop with a W through week 6, or switch to Pass/No Pass through week 9.','wnp','all'),
  ('Got a C- or lower? You can retake it, and for your first 15 repeated credits only the new grade counts.','repeat','all'),
  ('If something’s affecting how you learn, even temporarily, ask the DRC about accommodations.','drc','all'),
  ('Missed a deadline for a real reason? You can petition.','petition','late'),
  ('Sit down with your college adviser and map out what’s left. It’s usually less than it feels like.','https://advising.ucsc.edu/','late')]),
 dict(id='social',t='Socially',hi='Plenty of people find their people in their third or fourth year. It’s not a race, and you didn’t miss your window.',steps=[
  ('Pick an interest and find a club for it. Joining late is completely normal.','#people','all'),
  ('Try a drop-in Group Exercise class. Same time, same faces, every week.','gx','all'),
  ('Join something built around a shared project: a radio show, a film, a production.','kzsc','late'),
  ('Free theater and dance shows are an easy, low-pressure night out.','tix','all'),
  ('If loneliness feels heavy, talk to someone. Let’s Talk is free and drop-in.','letstalk','all')]),
 dict(id='financial',t='Financially',hi='Money stress is one of the most common things students deal with here, and there’s real help for it.',steps=[
  ('Call the Basic Needs crisis line about urgent food or housing needs (Mon–Fri 11–5).','tel:+18314597003','all'),
  ('Apply for CalFresh for monthly grocery money.','calfresh','all'),
  ('File the FAFSA or Dream Act by March 2, even if you missed it before.','fafsa','all'),
  ('Financial aid late? Ask for an emergency advance.','faadvance','all'),
  ('Find a campus job on Handshake.','jobs','all'),
  ('Book a free money session with SlugCents to make a plan.','slugcents','all')]),
 dict(id='career',t='Professionally',hi='No internship yet is normal. Most students start with one small, real thing, and that’s what gets the next one.',steps=[
  ('Search the research database and email two professors.','urdb','early'),
  ('Get a campus job or a paid experiment to start building something real.','jobs','early'),
  ('Apply for CUIP in January. It pays up to $5,500.','cuip','all'),
  ('Get your resume reviewed, then go to the career fair.','resume','late'),
  ('Practice interviews for free with Big Interview.','careertools','all'),
  ('Graduating soon? Career help stays free for 2 years after you graduate.','alum','late'),
  ('Look at a quarter in D.C. or study abroad, and stack scholarships.','ucdc','late')]),
]
for g in LATE: g['steps']=[dict(t=a,to=b,yrs=c) for a,b,c in g['steps']]
# ---- Collections
COLL=[
 dict(id='freshman',t='10 things every freshman should know',blurb='The list I’d hand a younger sibling on move-in day.',ids=['waitlist','metro','adobe','lss','spaces','wnp','letstalk','fafsa','reserves','saferide']),
 dict(id='free',t='Everything free at UCSC',blurb='Free, or already paid for by your student fees.',ids='$free'),
 dict(id='broke',t='The broke student’s survival guide',blurb='Food, money and ways to stop paying for things you don’t have to.',ids=['pantries','swipes','calfresh','cowell','slugsupport','faadvance','fafsa','jobs','econlab','ebill','calpirg','ucgpc','metro','reserves','spl','slugcents']),
 dict(id='friends',t='How to make friends at UCSC',blurb='Low-pressure ways to keep showing up until it clicks.',ids=['gx','tix','trips','kzsc','rainbow','events','slugstart','projfund']),
 dict(id='nocar',t='Things to do without a car',blurb='Your student ID rides every Metro bus for free.',ids=['metro','loop','bike','bridges','seymour','downtown','freefun','arb','lime','pogonip','younger','saferide','home']),
 dict(id='music',t='Everything you need to make music',blurb='A studio, practice rooms, gear and your own radio show.',ids=['aps','practice','kzsc','dsc-cam','adobe','p:fl-studio-academic','p:ableton-live-edu','tix','projfund']),
 dict(id='internship',t='The ultimate UCSC internship guide',blurb='Paid, real experience, starting from zero.',ids=['jobs','cuip','urdb','stemdiv','econlab','careertools','resume','photo','closet','citris','ucdc','alum']),
 dict(id='graduate',t='Things to do before you graduate',blurb='So you leave with stories, not regrets.',ids=['tix','kzsc','surf','boating','trips','bridges','lick','upick','nhfq','teach','slug48','pottery']),
]
# ---- Moderated community content. Add entries ONLY after review and with the writer's permission.
ADVICE=[]   # {t, by, year, topic}
STORIES=[]  # {title, body, by, year, consent: true}

QUARTERS=[dict(n='Fall 2026',start='2026-09-21'),dict(n='Winter 2027',start='2027-01-04'),dict(n='Spring 2027',start='2027-03-29'),dict(n='Fall 2027',start='2027-09-20')]



import os, re
# ---------- v9 accuracy audit (2026-12-27): apply verified corrections ----------
_AD = '/home/claude/research_notes/Slug Secrets v9 live data and audit/'
AUD = []
for _f in ['audit_part1.json', 'audit_part2.json']:
    if os.path.exists(_AD + _f): AUD += json.load(open(_AD + _f))
REMOVED = set()
for x in AUD:
    rid, st = x['id'], x['status']
    if rid.startswith('hours:'):
        h = next((h for h in HOURS if h['t'] == rid[6:]), None)
        if not h: continue
        h['ck'] = x.get('checked')
        if rid == 'hours:Basic Needs crisis line': h['closed'] = []   # break closure wasn't on the official page
        elif rid == 'hours:Music Center practice rooms': h['rules'] = []; h['closed'] = []; h['note'] = 'Hours aren’t published. Music students get priority. Check with the Music Department before you go.'
        elif rid == 'hours:Safe Ride': h['closed'] = [dict(c, to='2027-01-02', why='Winter break hiatus Dec 11, 2026–Jan 2, 2027. Runs only when classes are in session.') for c in h.get('closed', [])] or h.get('closed', [])
        elif rid == 'hours:CAPS crisis line': h['where'] = re.sub(r'\s*[·,-]?\s*after hours,? press 3', '', h['where'], flags=re.I)
        if st == 'update' and x.get('desc') and rid not in ('hours:Basic Needs crisis line',): h['note'] = x['desc']
        continue
    r = next((r for r in S if r['id'] == rid), None)
    if not r: continue
    if st == 'remove': REMOVED.add(rid); continue
    if st == 'update':
        if x.get('title'): r['t'] = x['title']
        if x.get('desc'): r['d'] = x['desc']
        if x.get('how'): r['h'] = x['how']
        if x.get('url'): r['u'] = x['url']
    if st == 'unverifiable': r['uv'] = 1
    r['ck'] = x.get('checked') or '2026-12-27'
S = [r for r in S if r['id'] not in REMOVED]
_ids = {r['id'] for r in S}
for b in BUY: b['ids'] = [i for i in b['ids'] if i in _ids]
BUY = [b for b in BUY if b['ids']]
for l in LOST: l['opps'] = [i for i in l['opps'] if i in _ids]; l['support'] = [i for i in l['support'] if i in _ids]
for h in HELP: h['ids'] = [i for i in h['ids'] if i in _ids]
for it in INTERESTS: it['ids'] = [i for i in it['ids'] if i in _ids]
ACT = [a for a in ACT if a.get('id') not in REMOVED]
BUCKET = [b for b in BUCKET if b.get('id') not in REMOVED]
for d_ in DL:
    if d_.get('id') and d_['id'] not in _ids: d_['id'] = None
for h in HOURS:
    if h.get('id') and h['id'] not in _ids: h['id'] = None

# ======================= v6 data =======================
# LinkedIn Learning: student access could not be confirmed in Dec 2026 (ITS student notice ran through 2021-22). Removed.
S = [r for r in S if r['id'] != 'lil']
import re, os, sys
sys.path.insert(0, '/home/claude/ss2')
from content import TEMPLATES, ADVICE_RULES, RULE_AREAS, WISH_AREA, GRAD, GRAD_YEARS, PLANB_CAT, PLANB_ID
SRC = '/home/claude/ss2/src/'
def J(n):
    p = SRC + n + '.json'
    return json.load(open(p)) if os.path.exists(p) else []
def money(x):
    m = re.search(r'\$\s?([\d,]+(?:\.\d+)?)', x or '')
    return float(m.group(1).replace(',', '')) if m else None
def per_year(x):
    v = money(x)
    if v is None: return None
    if re.search(r'/\s?mo|per month|a month|monthly', x): return v * 12
    return v
def trial_months(x):
    m = re.search(r'(\d+)\s*months?', x or '');
    if m: return int(m.group(1))
    if re.search(r'1 year|one year|12 months|a year', x or ''): return 12
    return None
def perk_val(p):
    n, st, t = p.get('normal') or '', p.get('student') or '', p['type']
    if re.search(r'^free|ride|seat', n, re.I) and 'seat' not in n: return None
    if t in ('fees', 'free'):
        if re.match(r'free', st, re.I) and per_year(n): return round(per_year(n))
        if 'credit' in st.lower() and money(st): return round(per_year(st))
        return None
    if t == 'trial':
        mo = trial_months(st); nv = money(n)
        if mo and nv and re.search(r'/\s?mo', n): return round(nv * mo)
        if 'credit' in st.lower() and money(st): return round(per_year(st))
        return None
    if t == 'discount' and money(n) and money(st):
        a, b = per_year(n), per_year(st)
        if a and b and a > b and (('/mo' in n) == ('/mo' in st)): return round(a - b)
    return None
PERKS, seen = [], set()
for f in ['ucsc_licenses', 'dev_ai_cloud', 'creative_media_news', 'shopping_travel_career']:
    for p in J(f):
        if p['id'] in seen or p['id'] == 'prime-young-adults' or not p.get('student') or not p.get('url') or not p.get('steps'): continue
        if p['type'] not in ('fees', 'free', 'trial', 'discount'): continue
        seen.add(p['id'])
        p['val'] = perk_val(p)
        p['ends'] = bool(p['type'] in ('fees', 'free') or re.search(r'graduat|no longer|enroll|student status', p.get('renew') or '', re.I))
        PERKS.append({k: p.get(k) for k in ['id','name','cat','what','normal','student','type','verify','elig','steps','url','renew','src','checked','conf','note','val','ends']})
CONTACTS = J('contacts'); CIDS = {c['id'] for c in CONTACTS}
POLICIES = [p for p in J('policies') if p.get('rule') and p.get('src')]
RURL = {}
for r in S: RURL[r['u'].rstrip('/').lower()] = r['id']
FUNDING = []
for f in J('funding'):
    if not f.get('name') or not f.get('url') or not f.get('needs'): continue
    f['res'] = RURL.get(f['url'].rstrip('/').lower())
    FUNDING.append(f)
RES_NEEDS = {'slugsupport':['emergency','rent','travel','medical'],'laptopfix':['laptop'],'laptop':['laptop'],'faadvance':['rent','emergency','tuition','books','food'],
 'calfresh':['food'],'pantries':['food'],'swipes':['food'],'cowell':['food'],'rfm':['food'],'popup':['food'],'farm':['food'],'closet':['clothes'],'reserves':['books'],'eop':['books'],
 'emhouse':['rent','emergency'],'rentals':['rent'],'legal':['rent'],'abroad':['abroad'],'foley':['abroad'],'gilman':['abroad'],'cuip':['internship'],'ucdc':['internship'],
 'projfund':['project','conference'],'citris':['project'],'hitchcock':['project'],'reyna':['project'],'niebanck':['research','project'],'blum':['research'],'stemdiv':['research','internship'],
 'research':['research'],'urdb':['research'],'nocost':['medical'],'ship':['medical'],'health':['medical'],'fafsa':['tuition'],'alumschol':['tuition'],'ebill':['tuition'],
 'jobs':['rent','food','tuition'],'econlab':['food','rent'],'home':['travel'],'dsc-cam':['project'],'aps':['project'],'slugworks':['project','research']}
RES_NEEDS = {k: v for k, v in RES_NEEDS.items() if any(r['id'] == k for r in S)}
# Plan B per resource
PLANB = {}
GROUP = lambda r: 'rule' if r['$'] in ('rule',) else 'other'
for r in S:
    c, ask = PLANB_ID.get(r['id'], PLANB_CAT.get(r['c'], (None, '')))
    alts = [x['id'] for x in S if x['id'] != r['id'] and x['c'] == r['c'] and GROUP(x) == GROUP(r) and x['$'] in ('free','fees','need','discount','rule','save')][:3]
    PLANB[r['id']] = dict(c=c if c in CIDS else None, ask=ask, alt=alts)
RULES = [dict(area=a, t=t, to=to) for a, t, to in ADVICE_RULES] + [dict(area=WISH_AREA[w['cat']], t=w['t'], to=w['to']) for w in WISH]
GRADL = [dict(yr=y, t=t, to=to) for y, t, to in GRAD]
# Collections v6 (spec list + two extras)
COLL = [
 dict(id='free', t='Everything free at UCSC', blurb='Free, or already paid for by your student fees.', ids='$free'),
 dict(id='wish', t='Things I wish I knew freshman year', blurb='If you only read one list, read this one.', ids='$wish'),
 dict(id='broke', t='How to survive UCSC on a budget', blurb='Food, money and ways to stop paying for things you don’t have to.', ids=['pantries','swipes','calfresh','cowell','slugsupport','faadvance','fafsa','jobs','econlab','ebill','calpirg','ucgpc','metro','reserves','spl','slugcents']),
 dict(id='internship', t='How to get an internship with no experience', blurb='Start from zero. Leave with real, paid experience.', ids=['careertools','resume','jobs','cuip','urdb','econlab','stemdiv','photo','closet','citris','ucdc','alum']),
 dict(id='freshman', t='Your first 30 days at UCSC', blurb='The list I’d hand a younger sibling on move-in day.', ids=['waitlist','metro','loop','saferide','spaces','lss','letstalk','gx','events','reserves','adobe','fafsa']),
 dict(id='email', t='Everything your student email unlocks', blurb='Software, AI tools, streaming and discounts, checked against official pages.', ids='$perks'),
 dict(id='friends', t='How to make friends when you know nobody', blurb='Low-pressure ways to keep showing up until it clicks.', ids=['gx','tix','trips','kzsc','rainbow','events','slugstart','projfund']),
 dict(id='graduate', t='Things to do before graduating', blurb='So you leave with stories, not regrets.', ids=['tix','kzsc','surf','boating','trips','bridges','lick','upick','nhfq','teach','slug48','pottery']),
 dict(id='nocar', t='Things to do without a car', blurb='Your student ID rides every Metro bus for free.', ids=['metro','loop','bike','bridges','seymour','downtown','freefun','arb','lime','pogonip','younger','saferide','home']),
 dict(id='music', t='Everything you need to make music', blurb='A studio, practice rooms, gear and your own radio show.', ids=['aps','practice','kzsc','dsc-cam','adobe','p:fl-studio-academic','p:ableton-live-edu','tix','projfund']),
]


# ======================= v7 data =======================
from interest_content import INTERESTS as INTO_CONTENT
V7 = '/home/claude/ss2/src7/'
def J7(n):
    p = V7 + n + '.json'
    return json.load(open(p)) if os.path.exists(p) else []
SUBJECTS = J7('subjects')
COURSES, cseen = [], set()
for c in J7('courses'):
    code = re.sub(r'\s+', ' ', (c.get('code') or '').strip().upper())
    if not re.match(r'^[A-Z]{2,5} \d{1,3}[A-Z]{0,2}$', code) or code in cseen or not c.get('title') or not str(c.get('url','')).startswith('https://'): continue
    cseen.add(code); c['code'] = code; c['dept'] = c.get('dept') or code.split(' ')[0]
    COURSES.append({k: c.get(k) for k in ['code','title','dept','credits','ge','desc','url','checked']})
COURSES.sort(key=lambda c: (c['dept'], int(re.match(r'\d+', c['code'].split(' ')[1]).group()), c['code']))
ACAD = [a for a in J7('academic_support') if a.get('name') and str(a.get('url','')).startswith('https://')]
DIRS = [d for d in J7('directories') if d.get('name') and str(d.get('url','')).startswith('https://') and not re.search(r'discord\.(gg|com/invite)|groupme\.com/join|chat\.whatsapp', d['url'])]
RES7 = J7('interests_a') + J7('interests_b')
def find_res(m, name):
    for r in RES7:
        if m in (r.get('name','') + ' ' + r.get('id','')).lower(): return r
    return {}
INTS = []
for it in INTO_CONTENT:
    r = find_res(it['match'], it['name'])
    x = {k: v for k, v in it.items() if k != 'match'}
    x['courses'] = [c for c in r.get('courses', []) if c.get('code') and str(c.get('url','')).startswith('https://')]
    x['offices'] = [o for o in r.get('offices', []) if o.get('name') and str(o.get('url','')).startswith('https://')]
    x['gear'] = [g for g in r.get('gear', []) if g.get('name') and str(g.get('url','')).startswith('https://')]
    x['funding'] = [f for f in r.get('funding', []) if f.get('name') and str(f.get('url','')).startswith('https://')]
    x['org_keywords'] = r.get('org_keywords') or [it['match']]
    x['notes'] = r.get('notes') or ''
    x['checked'] = r.get('checked') or '2026-12-26'
    x['res'] = [i for i in x['res'] if any(s_['id'] == i for s_ in S)]
    x['fundRes'] = [i for i in x['fundRes'] if any(s_['id'] == i for s_ in S)]
    x['perks'] = [i for i in x['perks'] if any(p['id'] == i for p in PERKS)]
    INTS.append(x)
CLASS_LINKS = []   # moderated: {course, term, kind, official, name, url, approved, ends, note}
CLASS_ADVICE = []  # moderated: {course, t, by, term}


# ======================= v8 data =======================
EXPIRES = {'google-ai-pro-students': '2026-12-31'}  # offers with a published redeem-by date; hidden automatically afterwards
for p in PERKS:
    if p['id'] in EXPIRES: p['expires'] = EXPIRES[p['id']]
V8 = '/home/claude/ss2/src8/'
def J8(n, d=None):
    p = V8 + n + '.json'
    return json.load(open(p)) if os.path.exists(p) else (d if d is not None else [])
SURV, sseen = [], set()
for s_ in J8('survival_a') + J8('survival_b'):
    if not s_.get('id') or s_['id'] in sseen or not s_.get('t') or not s_.get('now'): continue
    sseen.add(s_['id'])
    s_['options'] = [o for o in s_.get('options', []) if o.get('name') and (not o.get('url') or str(o['url']).startswith('https://'))]
    SURV.append(s_)
JOBS = J8('jobs', {})


# ======================= v9 data: dining =======================
_dl = json.load(open('/home/claude/research_notes/Slug Secrets v9 live data and audit/dining_locations.json'))
WK = [1,2,3,4,5]; SATSUN = [6,0]; ALLD = [0,1,2,3,4,5,6]
def H(days, meal, o, c): return dict(days=days, meal=meal, open=o, close=c)
STD = [H(WK,'Breakfast','08:00','11:00'), H(WK,'Continuous dining','11:00','11:30'), H(WK,'Lunch','11:30','14:00'), H(WK,'Continuous dining','14:00','17:00'), H(WK,'Dinner','17:00','20:00'),
       H(SATSUN,'Brunch','09:00','14:00'), H(SATSUN,'Continuous dining','14:00','17:00'), H(SATSUN,'Dinner','17:00','20:00')]
HALL_HOURS = {
 'nine-jrl': STD + [H([2,3,4,5,6],'Late Night','20:00','22:00')],
 'cowell-stevenson': STD + [H([0,1,2,3,4],'Late Night','20:00','22:00')],
 'rcc-oakes': STD + [H([0,1,2,3,4],'Late Night','20:00','22:00')],
 'crown-merrill': [H(WK,'Breakfast','07:00','11:00'), H(WK,'Continuous dining','11:00','11:30'), H(WK,'Lunch','11:30','14:00'), H(WK,'Continuous dining','14:00','17:00'), H(WK,'Dinner','17:00','20:00')],
 'porter-kresge': [H(WK,'Breakfast','07:00','11:00'), H(WK,'Continuous dining','11:00','11:30'), H(WK,'Lunch','11:30','14:00'), H(WK,'Continuous dining','14:00','17:00'), H(WK,'Dinner','17:00','19:00')],
}
KWS = {'nine-jrl':'college nine john r lewis jrl c9 c10', 'cowell-stevenson':'cowell stevenson', 'crown-merrill':'crown merrill', 'porter-kresge':'porter kresge', 'rcc-oakes':'rachel carson oakes rcc',
       'banana-joes':'late night crown snack', 'oakes-cafe':'oakes cafe coffee', 'global-village':'mchenry library cafe coffee', 'owls-nest':'kresge cafe coffee', 'ucen-coffee-bar':'quarry plaza coffee', 'stevenson-coffee':'coffee', 'perk':'coffee baskin science', 'porter-market':'market snacks groceries', 'merrill-market':'market snacks groceries'}
DINING = dict(menuUrl='https://nutrition.sa.ucsc.edu/', hoursUrl='https://dining.ucsc.edu/locations-hours/', checked='2026-12-27',
  note='Usual quarter hours from each hall’s official page. They may not reflect breaks or special circumstances.',
  locations=[dict(id=l['id'], name=l['name'], type=l.get('type'), locationNum=l['locationNum'], map_query=l['map_query'], hours_url=l['hours_url'],
    kw=KWS.get(l['id'],''), hours=HALL_HOURS.get(l['id'], []), what=('Dining hall: all-you-care-to-eat' if l.get('type')=='dining_hall' else 'Café or market')) for l in _dl])

data=dict(dining=DINING,survival=SURV,jobs=JOBS,courses=COURSES,subjects=SUBJECTS,academicSupport=ACAD,directories=DIRS,into=INTS,classLinks=CLASS_LINKS,classAdvice=CLASS_ADVICE,wish=WISH,late=LATE,collections=COLL,perks=PERKS,funding=FUNDING,contacts=CONTACTS,policies=POLICIES,resNeeds=RES_NEEDS,planb=PLANB,templates=TEMPLATES,rules=RULES,ruleAreas=RULE_AREAS,grad=GRADL,gradYears=GRAD_YEARS,advice=ADVICE,stories=STORIES,buy=BUY,lost=LOST,weekly=WEEKLY,hours=HOURS,activities=ACT,interests=INTERESTS,resources=S,clubs=d['CLUBS'],clubCats=d['CCATS'],apps=d['APPS'],deadlines=DL,bucket=BUCKET,classes=CLASSES,colleges=COLLEGES,help=HELP,quarters=QUARTERS,checked='December 2026')
# UCSC moved many pages: swap every dead address for its checked replacement (scripts/audit/moves.json)
_mv={'https://'+k:'https://'+v for k,v in json.load(open(next(p for p in (os.path.join(os.path.dirname(os.path.abspath(__file__)),x) for x in ('../scripts/audit/moves.json','../slug-secrets-repo/scripts/audit/moves.json')) if os.path.exists(p)))).items()}
def _swap(v):
    if isinstance(v,str): return _mv.get(v,_mv.get(v.rstrip('/'),v)) if v.startswith('https://') else v
    if isinstance(v,list): return [_swap(x) for x in v]
    if isinstance(v,dict): return {k:_swap(x) for k,x in v.items()}
    return v
data=_swap(data)
data['directories']=[x for x in data['directories'] if 'ethanent' not in x.get('url','')]  # project deleted from GitHub
js='/* Slug Secrets data. Every entry links to its source. Checked '+data['checked']+'. */\nwindow.SS='+json.dumps(data,ensure_ascii=False,indent=1).replace('<','\\u003c')+';\n'
open('/home/claude/ss2/data.js','w').write(js)
print(len(S),'resources',len([s for s in S if 'm' in s]),'money',len(PERKS),'perks',len(FUNDING),'funding',len(CONTACTS),'contacts',len(POLICIES),'policies',len(COURSES),'courses',len(SUBJECTS),'subjects',len(INTS),'interests',sum(len(x['courses']) for x in INTS),'int-courses',len(ACAD),'acad',len(DIRS),'dirs',len(SURV),'survival',len(JOBS.get('departments',[])) if JOBS else 0,'job-depts')
