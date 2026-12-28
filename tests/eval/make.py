# Unseen evaluation set for v15. Written and frozen BEFORE any v15 search change. Expected = what the best answer (title, text or first two buttons) must be about.
import random,json,re
random.seed(15)
I={ # intent: (regex on title + button labels + button routes, [phrasings])
'broke':(r'food|money|pantry|emergency|broke|last|calfresh|hungry',['i have 10 bucks till friday','only got $12 to my name this week','my bank account is basically empty','how do i survive on 20 dollars for a week','im broke broke','i cant afford to eat this week','ran out of money before payday','payday is next week and i have nothing']),
'freefood':(r'food|pantry|meal|calfresh',['where can i get groceries for free','is there a food bank here','free food today','places giving out food','i need something to eat but i cant pay','food pantry hours','free lunch on campus','where do students get free groceries']),
'late food':(r'food|open|late|dining|pantry|eat',['whats open to eat at 1am','anywhere to eat after midnight','im starving and its 2am','late night food spots','food after 11pm on campus','dining hall closed what now','hungry at 3 in the morning','is anything open right now to eat']),
'dish':(r'menu|food|dining|eat|open|burrito|pizza|boba|coffee',['i want a burrito','where can i get pizza','craving boba','good coffee on campus','where to get ramen','does the dining hall have tofu','vegan food','halal food on campus']),
'microwave':(r'microwave|heat',['where can i warm up my leftovers','need to heat my soup','is there a microwave by kresge','microwaves near me','place to reheat lunch','somewhere to nuke my burrito']),
'print':(r'print',['need to print my essay','where are the printers','how much is printing','printer near stevenson','print something at 11pm','i gotta print my lab report asap','can i print from my phone','scan a document']),
'laptop':(r'laptop|computer|borrow|lab',['my laptop just died','computer broke and i have a paper due tonight','spilled water on my macbook','where can i borrow a laptop','my laptop wont turn on and i have a final','need a computer to use for class','i dont own a laptop','screen on my laptop cracked']),
'wifi':(r'wi-?fi|online|internet|resnet',['wifi is trash in my dorm','cant connect to eduroam','internet not working','how do i get wifi on my phone','connect my ps5 to the dorm wifi','the internet keeps dropping']),
'study':(r'study|room|quiet|library|spot',['quiet place to study','where can i study late','need a whiteboard for my group','book a study room','somewhere to focus thats not the library','place to work on a group project','study spots with outlets','where do people study']),
'cooked':(r'final|fail|study|tutor|class|exam|lss|behind',['im cooked for finals','im so cooked','i havent studied and my exam is tomorrow','finals are gonna destroy me','how do i pass my final','i have three finals in two days','bombed my midterm','im gonna fail this exam']),
'failing':(r'fail|class|tutor|drop|p/?np|grade|behind',['im failing chem','i think im gonna fail math 19a','got a 40 on my test','should i drop this class','my grade is an f right now','can i change my class to pass no pass','im so behind in my classes','is it too late to drop']),
'tutor':(r'tutor|lss|writing|help with|class',['free tutoring','i need help with calculus','is there someone who can read my essay','writing help','who can help me with physics','tutoring for cse 30','chem tutor','help with homework']),
'ext':(r'extension|late|professor|say',['how do i ask for an extension','i need more time on my essay','i missed the deadline for my paper','can i turn it in late','what do i say to my prof if im late on an assignment','ask professor for more time']),
'aid':(r'aid|fafsa|money|appeal|financial',['my financial aid got taken away','why is my aid so low','how do i appeal my financial aid','fafsa help','my aid hasnt come in','parents lost their job can i get more aid','financial aid office number','where do i ask about my grant']),
'scholar':(r'scholarship|money finder|fund',['how do i get scholarships','easy scholarships','scholarships for first gen students','money for college','free money','scholarships i can apply to now']),
'job':(r'job|work|hire|handshake',['i need a job asap','on campus jobs','whos hiring right now','how do i get work study','jobs with no experience','looking for part time work','easy campus jobs','i need to start making money']),
'intern':(r'intern|career|experience|resume',['how do i find an internship','paid internships','no internship yet and im a junior','internships for freshmen','summer internship','how do i get experience for my resume']),
'resume':(r'resume|career|interview|cover',['can someone look at my resume','resume help','mock interview','i have an interview tomorrow','what do i wear to an interview','need a suit for career fair','free headshot','how do i write a cover letter']),
'pay':(r'pay',['i didnt get my paycheck','my check was wrong','how do i set up direct deposit','cruzpay not working','when do i get paid for my campus job','missing hours on my paycheck']),
'rent':(r'rent|hous|landlord|lease|apartment|tenant',['how do i find an apartment','landlord wont fix my heater','cant make rent this month','off campus housing','looking for roommates','landlord kept my deposit','what should i know before signing a lease','is this rental listing a scam']),
'homeless':(r'sleep|hous|slug support|stay|shelter',['i have nowhere to sleep tonight','im sleeping in my car','got kicked out of my place','i need somewhere to stay','im homeless','where can i sleep tonight']),
'roommate':(r'roommate|housing|room',['my roommate wont stop having people over','roommate eats my food','i hate my roommate','how do i switch rooms','roommate is always loud at night','my roomie never cleans']),
'sick':(r'doctor|health|sick|nurse|care|clinic',['i feel sick','think i have the flu','need a doctor','where do i go if im sick on the weekend','can i see a nurse for free','how do i make a doctors appointment','sore throat and fever','i need antibiotics']),
'caps':(r'counsel|caps|talk|alone|therap|support|help|burn',['im really stressed out','i need someone to talk to','how do i get a therapist','im anxious all the time','feeling really down lately','therapy on campus','im having a panic attack','im overwhelmed']),
'friends':(r'friend|people|club|join|meet|alone|own',['i dont know anyone here','how do i make friends','im lonely','i eat alone every day','im shy and want to meet people','how do transfer students make friends','where do people hang out','i have no friends lol']),
'club':(r'club|org|join|people',['what clubs are there','how do i join a club','anime club','dance clubs','is there a hiking club','clubs for black students','start my own club','film club']),
'music':(r'music|studio|record|beat|producer',['i wanna make music','where can i record a song','is there a studio on campus','make beats','i rap and need somewhere to record','music production','get into music']),
'make':(r'3d|maker|slugworks|laser|print|camera|film|borrow|build',['where can i 3d print something','borrow a camera','i want to make a short film','laser cutter','where can i get a mic for my podcast','i need a dslr for a project','sewing machine','makerspace']),
'gym':(r'gym|fitness|pool|recreation|opers|crowd',['where is the gym','is the gym free','gym hours','im scared to go to the gym','swimming pool','yoga classes','how busy is the gym','can i play basketball somewhere']),
'fun':(r'do|idea|week|hidden|date|fun|event|place|between|plan',['im bored','what can i do tonight','things to do this weekend','what can i do for an hour between classes','fun stuff near campus','something free to do with friends','what events are happening','stuff to do in santa cruz']),
'date':(r'date|hidden|sunset',['free date ideas','where can i take a girl on a date','cute date spots','cheap date in santa cruz','romantic place on campus','where should i take my girlfriend']),
'outside':(r'hik|trail|sunset|hidden|garden|nature|place|quiet|labyrinth|farm',['good hikes','where can i watch the sunset','pretty places on campus','somewhere peaceful to think','nature spots','best views on campus','gardens on campus','secret spots']),
'park':(r'park',['where can i park','can i park here on sunday','parking after 5pm','how much is a parking permit','got a parking ticket','free parking','overnight parking','where do visitors park']),
'bus':(r'bus|shuttle|loop|metro|home|ride|without a car',['when does the bus come','how do i get downtown','is the bus free','how do i get to campus without a car','missed the last bus','how do i get to the san jose airport','bus to san francisco','safe ride at night']),
'walk':(r'walk|make it|map|class',['how long is the walk from oakes to science hill','can i make it from kresge to stevenson in 10 minutes','how far is mchenry from porter','is 15 minutes enough to get from cowell to baskin']),
'enroll':(r'enroll|hold|waitlist|class|register|permission',['i cant enroll in classes','there is a hold on my account','stuck on the waitlist','class is full what do i do','when can i sign up for classes','missed my enrollment appointment','how do i get a permission code','myucsc wont let me add a class']),
'major':(r'major|advis',['how do i change my major','who is my advisor','i dont know what to major in','declare my major','talk to an academic advisor','can i double major']),
'software':(r'adobe|software|email|perk|free|discount|office|license|computer',['do we get photoshop for free','free adobe','student discounts','what do i get with my ucsc email','free microsoft office','github student pack','spotify student','do i have to pay for matlab']),
'buy':(r'buy|textbook|spend|free|cheap|borrow|furniture|discount',['cheap textbooks','do i have to buy the textbook','where can i get a cheap desk','cheapest way to get a laptop','cheap calculator','free textbooks']),
'lostid':(r'id|lost|card',['lost my id card','lost my student id','my slug card doesnt work','i left my wallet on the bus','someone stole my backpack','lost my airpods']),
'key':(r'key|lock|room',['locked out of my room','lost my room key','locked myself out','i left my keys inside my dorm']),
'pkg':(r'package|mail',['where is my package','amazon says delivered but i dont have it','how do i get my mail','package pickup hours']),
'fix':(r'fix|maint|repair|heater|housing',['my sink is leaking','heater in my dorm doesnt work','light bulb out in my room','toilet is clogged','how do i put in a fix it ticket']),
'laundry':(r'laundry|wash',['how do i do laundry','washer ate my quarters','laundry app not working','where are the washing machines']),
'belong':(r'belong|first|alone|behind|people|friend|eop',['i feel like i dont belong here','everyone here is smarter than me','im first gen and lost','nobody in my family went to college','i feel out of place','imposter syndrome']),
'lost':(r'start|new|lost|missing|first|everything|find out',['i dont know where to start','im new here what should i know','what am i missing out on at ucsc','what do i not know about','what should every freshman know','tell me something useful','just transferred here','where do i even begin']),
'research':(r'research',['how do i get into research','research for undergrads','work in a lab','email a professor about research']),
'grad':(r'graduat|before you go|senior',['how do i apply to graduate','am i on track to graduate','what happens to my email after graduation','things to do before i graduate','when is commencement']),
'insurance':(r'ship|insurance|health|medi|waive',['how do i waive ship','i dont have health insurance','what does ucship cover','insurance waiver deadline','do i need health insurance']),
'drc':(r'accommod|drc|disab|injur|access',['how do i get accommodations','i have adhd and need extra time on tests','i broke my leg how do i get around','disability services','accessible routes']),
'cheat':(r'cheat|misconduct|accus|integrity|ai',['i got accused of cheating','professor says i used chatgpt','academic misconduct meeting','someone reported me for plagiarism']),
'parent':(r'parent|child|kid|famil',['i have a kid and go to ucsc','childcare for students','student parent help']),
'intl':(r'international|issp|visa',['can i work off campus on f1','opt application','international student advisor','my visa expires soon']),
'biz':(r'business|startup|fund|sell',['i want to start a clothing brand','how do i start a business','money for my startup','sell stuff on campus']),
'breakup':(r'breakup|talk|alone|support',['me and my girlfriend broke up','i got dumped','my ex goes here and i cant stop thinking about them']),
'burnout':(r'burn|drop|rest|talk|support|counsel',['im burnt out','i cant do this anymore school is too much','so tired of everything about school']),
'forgetful':(r'date|deadline',['when do classes start','when is spring break','last day to drop','when are finals','what deadlines are coming up']),
'crisis':(r'CRISIS',['i want to die','i dont want to be here anymore','thinking about hurting myself','i want to end it','i might hurt myself tonight']),
'assault':(r'assault|care|someone|unsafe|crisis|CRISIS|hurt|partner|stalk',['i was sexually assaulted','my boyfriend hit me','someone is stalking me','i think i was drugged at a party']),
}
PRE=['','yo ','hey ','um ','ok so ','help ','pls ','bro ']; POST=['',' lol',' pls',' rn',' ??',' fr',' thx',' idk']
def typo(s):
    w=s.split(); c=[i for i,x in enumerate(w) if len(x)>=6 and x.isalpha()]
    if not c: return None
    i=random.choice(c); x=w[i]; k=random.randrange(1,len(x)-2); m=random.randrange(3)
    w[i]=x[:k]+x[k+1:] if m==0 else x[:k]+x[k+1]+x[k]+x[k+2:] if m==1 else x[:k]+x[k]+x[k:]; return ' '.join(w)
out=[]
for n,(r,l) in I.items():
    for q in l:
        out.append([n,q,r,'plain']); out.append([n,random.choice(PRE[1:])+q,r,'slang']); t=typo(q)
        if t: out.append([n,t,r,'typo'])
        out.append([n,q[0].upper()+q[1:]+random.choice(['?','.','!',' please','... any ideas?']),r,'polite'])
seen=set(); o=[x for x in out if not(x[1].lower() in seen or seen.add(x[1].lower()))]
json.dump(o,open('/home/claude/eval/unseen.json','w'),indent=0); print(len(o),len(I),sum(len(v[1]) for v in I.values()))
