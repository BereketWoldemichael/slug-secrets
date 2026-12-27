# Slug Secrets v6 content written for the app (advice, templates, checklists).
# Nothing here states a UCSC fact that isn't already verified in build_data.py or the research JSON.

# ---------------- What Do I Say? ----------------
# Placeholders in [Brackets] become fill-in fields in the app.
TEMPLATES = [
 dict(id='research', cat='Professors', t='Ask a professor about research',
  when='You read about their work (on their faculty page or a paper) and want to help in their lab or group. Best early in a quarter, not during finals.',
  tips=['Mention one specific thing about their work. That is what makes it feel real.', 'Keep it under 150 words. Attach your resume and an unofficial transcript if you have them.', 'No reply in a week? One short follow-up is normal.'],
  subject='Undergraduate interested in your research on [topic]',
  body='''Hi Professor [Last name],

My name is [Your name], and I'm a [year] studying [major] at UCSC. I read about your work on [specific project or paper], and I was especially interested in [one thing you found interesting].

I'd love to learn whether you have room for an undergraduate in your group, for credit or as a volunteer to start. I've taken [relevant class] and I'm comfortable with [skill], and I'm ready to learn whatever the project needs.

I've attached my resume. Would you have 15 minutes to talk during office hours or another time that works for you?

Thank you,
[Your name]
[Your @ucsc.edu email]'''),
 dict(id='rec', cat='Professors', t='Ask for a letter of recommendation',
  when='For a scholarship, internship, research program or grad school. Ask at least 3 to 4 weeks before the deadline, and ask someone who knows your work.',
  tips=['Ask, don’t assume. "Do you feel you know my work well enough" gives them an easy, polite way out.', 'Send everything in one email: deadline, link, resume, and what you’d like them to highlight.', 'Thank them afterward and tell them how it turned out. Professors genuinely like hearing it.'],
  subject='Letter of recommendation for [program] (due [date])',
  body='''Hi Professor [Last name],

I hope your quarter is going well. I took your [course] in [quarter], where I [something you did, like a project you were proud of].

I'm applying to [program or position], and I was wondering if you'd feel comfortable writing me a letter of recommendation. The deadline is [date], and the letter is submitted through [how it's submitted].

If it would help, I'm happy to send my resume, my statement, and a few points about the work I did in your class. And if the timing doesn't work, I completely understand.

Thank you for considering it,
[Your name]'''),
 dict(id='extension', cat='Professors', t='Ask for an extension',
  when='Before the deadline, not after. Use it when something real happened (illness, family emergency, work, a crisis). You don’t have to share private details.',
  tips=['Ask early and offer a specific new date.', 'You can say "a personal/medical situation" without explaining more.', 'If it’s affecting more than one class, the DRC or Slug Support can help you talk to all your instructors at once.'],
  subject='Extension request for [assignment] in [course]',
  body='''Hi Professor [Last name],

I'm in your [course] ([section, if any]). I'm dealing with [a personal / medical / family situation] this week, and I don't think I can turn in [assignment] by [due date] with the quality I want.

Would it be possible to have an extension until [proposed date]? I'm keeping up with the rest of the class and I'll stay on track after that.

Thank you for understanding,
[Your name]'''),
 dict(id='struggling', cat='Professors', t='Tell a professor or TA you’re struggling',
  when='When you’re falling behind but the quarter isn’t over. The earlier, the more options you have.',
  tips=['Bring a specific question to office hours, even a small one.', 'Ask what score you’d need on the rest of the class. It turns panic into a plan.', 'Pair this with tutoring at LSS the same week.'],
  subject='Help catching up in [course]',
  body='''Hi [Professor / TA name],

I'm in [course] and I've been having a hard time with [topic or part of the class]. I got [grade or score] on [assignment/exam], and I want to turn it around.

Could I come to office hours to go over [specific thing]? I'd also appreciate any advice on how to study for the rest of the class.

Thank you,
[Your name]'''),
 dict(id='finaid', cat='Financial aid', t='Contact Financial Aid about your package',
  when='Your aid is late, smaller than expected, or your family’s situation changed (job loss, divorce, medical costs). Changes can sometimes be reconsidered.',
  tips=['Include your student ID number, never your SSN.', 'Use your @ucsc.edu email so they can find your account.', 'Keep a copy of every document you send.'],
  subject='Question about my financial aid ([Student ID])',
  body='''Hello Financial Aid team,

My name is [Your name] and my student ID is [Student ID]. I'm writing because [my aid hasn't been disbursed yet / my package changed / my family's income changed this year because of ___].

Could you let me know [what I need to submit / whether I can request a review of my aid / when I can expect my disbursement]? I'm happy to send any documents that would help.

Thank you,
[Your name]
[Phone number]'''),
 dict(id='advisor', cat='Classes', t='Ask an advisor about a deadline you missed',
  when='You missed an add/drop or grading-option deadline, or something happened mid-quarter. Petitions exist for this.',
  tips=['Say what happened and when, in two sentences.', 'Ask what your options are. You don’t need to know the right form name.', 'Save the reply. You may need to attach it to a petition.'],
  subject='Missed deadline for [course]: what are my options?',
  body='''Hi [Advisor name],

I'm a [year], [major] student. I missed the deadline to [drop / switch to Pass/No Pass / add] [course] because [brief reason].

What are my options at this point, and is there a petition I should submit? I'd like to fix this before it affects my record or my financial aid.

Thank you,
[Your name] ([Student ID])'''),
 dict(id='alumni', cat='Networking', t='Message a UCSC alum on LinkedIn',
  when='You want to learn how someone got into a company or field. Ask for advice, not a job. That is what gets replies.',
  tips=['LinkedIn connection notes are short. This one fits.', 'Lead with UCSC. Shared school is the strongest reason for a stranger to say yes.', 'If they reply, come with three good questions and keep it to the time you asked for.'],
  subject='',
  body='''Hi [First name]! I'm a [year] at UCSC studying [major], and I saw you went from Santa Cruz to [company/role]. I'm trying to learn more about [field]. Would you be open to a 15-minute chat sometime in the next few weeks? Totally understand if you're busy. Go Slugs!'''),
 dict(id='mentor', cat='Networking', t='Ask someone to be a mentor',
  when='After you’ve already talked once or twice and it went well. Mentorship grows from a real conversation, not a cold ask.',
  tips=['Make it small and specific: a check-in once a quarter.', 'Tell them what you did with their last piece of advice.', 'It’s okay if they say no. Thank them anyway.'],
  subject='Thank you, and a small ask',
  body='''Hi [Name],

Thank you again for talking with me about [topic]. I took your advice and [what you did], and it really helped.

I'm working toward [goal], and I'd value your perspective as I go. Would you be open to a short check-in once a quarter? I'll come with specific questions and keep it brief.

Either way, I really appreciate your help.
[Your name]'''),
 dict(id='club', cat='Getting involved', t='DM a club to ask how to join',
  when='Any time, even mid-quarter. Most clubs post on Instagram and reply to DMs.',
  tips=['You don’t need experience for most clubs. Ask anyway.', 'Going alone is normal. Lots of people show up solo to the first meeting.', 'Go three times before deciding. That’s usually when it clicks.'],
  subject='',
  body='''Hi! I'm a [year] at UCSC and I'm interested in joining [club name]. Do you have a meeting or event coming up that new people can come to? I don't have much experience with [activity] yet, so let me know if there's anything I should know first. Thanks!'''),
 dict(id='recruiter', cat='Career', t='Introduce yourself to a recruiter (career fair)',
  when='At the career fair or an info session. Say it out loud in about 30 seconds, then ask a real question.',
  tips=['Practice it out loud twice. That’s enough.', 'Ask: "What do your strongest interns have in common?"', 'Ask for their name or card so you can follow up the same day.'],
  subject='',
  body='''Hi, I'm [Your name]. I'm a [year] at UCSC studying [major]. I'm interested in [type of role] because [one reason], and recently I [project, class, or job you're proud of]. I saw that [company] is [something specific you looked up]. What does a strong candidate for your [internship/role] usually look like?'''),
 dict(id='recruiterfollow', cat='Career', t='Follow up with a recruiter after meeting',
  when='Within 24 hours of the career fair or info session.',
  tips=['Mention one detail from your conversation so they remember you.', 'Attach your resume and the role you’re applying to.', 'Keep it to five sentences.'],
  subject='Great meeting you at [event]',
  body='''Hi [Recruiter name],

It was great meeting you at [event] today. I enjoyed hearing about [something they told you].

I just applied for the [role] position ([job ID if any]), and I've attached my resume. I'd love to be considered, and I'm happy to share anything else that would help.

Thank you for your time,
[Your name]
[LinkedIn URL]'''),
 dict(id='thankyou', cat='Career', t='Thank-you note after an interview',
  when='Within 24 hours of any interview, even if it felt rough.',
  tips=['Send one to each person who interviewed you, if you have their emails.', 'Mention one moment from the conversation.', 'Short is better.'],
  subject='Thank you, [role] interview',
  body='''Hi [Interviewer name],

Thank you for taking the time to talk with me today about the [role] position. I really enjoyed learning about [something specific], and it made me even more excited about the team.

Please let me know if there's anything else I can share. I look forward to hearing from you.

Best,
[Your name]'''),
 dict(id='nofollow', cat='Career', t='Follow up when you haven’t heard back',
  when='About a week after the date they said they’d reply, or two weeks if they gave no date.',
  tips=['One follow-up is professional. Three is too many.', 'Keep applying elsewhere while you wait.'],
  subject='Following up: [role] application',
  body='''Hi [Name],

I hope you're doing well. I wanted to follow up on my interview for the [role] position on [date]. I'm still very interested, and I'd appreciate any update on the timeline when you have one.

Thank you again,
[Your name]'''),
 dict(id='campusjob', cat='Career', t='Ask about a campus job',
  when='You saw a Handshake posting or want to work at a specific office. Short and direct works.',
  tips=['Apply on Handshake first, then send this.', 'Say your availability in hours per week.'],
  subject='Interest in the [position] position',
  body='''Hello [Name or Hiring team],

I'm a [year] at UCSC and I just applied for the [position] role on Handshake. I'm available about [number] hours a week, including [days/times], and I've [relevant experience, like customer service or a class].

I'd be glad to answer any questions or come in to talk. Thank you for considering me.

Best,
[Your name]'''),
]

# ---------------- The Unwritten Rules (advice half; official half comes from policies.json) ----------------
# area, text, link (resource id, #route, or '')
ADVICE_RULES = [
 ('Academics','Read the syllabus for the drop-the-lowest-score and late-work rules in week 1. It changes how you plan the whole quarter.',''),
 ('Academics','Go to office hours before the first midterm, even with a tiny question. It’s much easier to ask for help later when they already know your face.',''),
 ('Academics','If you’re retaking a class, sign up for tutoring before week 2, not after the first exam.','lss'),
 ('Academics','A W on your transcript is not the end of the world. Failing a class you could have dropped is usually worse.','wnp'),
 ('Enrollment','Have backup classes ready before your enrollment appointment. The class you want will fill, so know your plan B and C.','waitlist'),
 ('Enrollment','Keep going to the class you’re waitlisted for. Students drop in the first week, and instructors notice who keeps showing up.','waitlist'),
 ('Friendships','Your floor and your classes won’t automatically become your people. Pick one thing you go to every week.','#people'),
 ('Friendships','Saying "want to grab food after this?" feels awkward for about three seconds. Almost everyone is waiting for someone else to say it.',''),
 ('Friendships','Feeling lonely in fall quarter is normal. It usually gets better, and Let’s Talk is there if it isn’t.','letstalk'),
 ('Internships','Your first "experience" can be a campus job, a research spot, a class project or a club role. Put all of it on your resume.','resume'),
 ('Internships','Apply early. Many summer internships open in fall and close before spring.','careertools'),
 ('Internships','No reply doesn’t mean no. Apply widely and follow up once.',''),
 ('Housing','Start looking for next year’s housing earlier than feels necessary. Good places go fast in Santa Cruz.','rentals'),
 ('Housing','Read your lease before signing. Free legal advice is available if a landlord problem comes up.','legal'),
 ('Housing','If you’re about to lose your place, ask for help before it happens. There are emergency options.','emhouse'),
 ('Networking','Networking is just asking people how they got where they are. Start with UCSC alumni.','alum'),
 ('Networking','Follow up within a day with one specific detail. That’s what makes people remember you.',''),
 ('Financial aid','Check your financial aid portal and student email every week in summer and fall. Missing a document can hold up your aid.','fafsa'),
 ('Financial aid','If your family’s income changed, tell Financial Aid. Your package can sometimes be reconsidered.','faadvance'),
 ('Financial aid','Free money first, loans last. Grants and scholarships don’t need to be paid back.','#pay'),
 ('Campus jobs','Campus jobs work around class schedules in a way most off-campus jobs don’t. Turn on Handshake alerts.','jobs'),
 ('Campus jobs','Library, dining and rec jobs fill early in fall. Apply before the quarter starts if you can.','jobs'),
 ('Making the most','You’re already paying for the gym, the bus, tutoring and counseling through your fees. Use them.','metro'),
 ('Making the most','Say yes to one thing a quarter that scares you a little: a trip, a show, an open mic.','trips'),
 ('Making the most','Your student email unlocks real software and discounts. Most of it ends when you graduate, so use it now.','#perks'),
]
RULE_AREAS = ['Academics','Enrollment','Financial aid','Friendships','Internships','Networking','Housing','Campus jobs','Making the most']
WISH_AREA = {'Money':'Financial aid','Classes':'Academics','People':'Friendships','Career':'Internships','Campus':'Making the most'}

# ---------------- Before You Graduate ----------------
# yr: first, second, third, senior, transfer ; t ; to (resource id / #route / p:perk id)
GRAD = [
 ('first','Learn your enrollment and waitlist rules before your first enrollment appointment','waitlist'),
 ('first','File the FAFSA or Dream Act by March 2, every year','fafsa'),
 ('first','Go to tutoring once, even if you’re doing fine','lss'),
 ('first','Join one club and go three times','#clubs'),
 ('first','Ride the free Metro somewhere new in the county','metro'),
 ('first','Claim the software your student email unlocks','#perks'),
 ('first','Save Safe Ride and CAPS in your phone','saferide'),
 ('second','Make a resume and get it reviewed for free','resume'),
 ('second','Talk to a professor about research','urdb'),
 ('second','Apply for a paid campus internship (CUIP)','cuip'),
 ('second','Find a campus job on Handshake','jobs'),
 ('second','Look at study abroad while you have time to plan for it','abroad'),
 ('third','Do mock interviews before internship season','careertools'),
 ('third','Apply for summer research or a funded program','stemdiv'),
 ('third','Ask two professors who know your work for letters early','#say'),
 ('third','Apply for a project or research grant','projfund'),
 ('senior','Get a free LinkedIn headshot','photo'),
 ('senior','Pick up free interview clothes for job interviews','closet'),
 ('senior','Use career help while it’s easy. It stays free for 2 years after you graduate.','alum'),
 ('senior','Download anything you need from student-only accounts before access ends','#perks'),
 ('senior','Thank the people who helped you, and pass one tip forward','forward'),
 ('transfer','Connect with STARRS in your first week','starrs'),
 ('transfer','Map your remaining requirements with an advisor in your first quarter','#say'),
 ('transfer','Start research or internship searches in your first quarter. Two years go fast.','urdb'),
 ('transfer','Join one club or recurring activity right away','#people'),
 ('transfer','Apply for CUIP or a funded program in your first winter','cuip'),
]
GRAD_YEARS = [('first','First year'),('second','Second year'),('third','Third year'),('senior','Senior year'),('transfer','Transfers')]

# ---------------- Plan B ----------------
# Default per category: (contact id, what to ask)
PLANB_CAT = {
 'Create': ('library','Is this available another day, and can I get on a waitlist or reserve it?'),
 'Software': ('its','I’m a current student and I can’t get access to this. Can you check my account?'),
 'Study': ('lss','I need help with [class or problem]. What else can I use this quarter?'),
 'Get around': ('taps','Is there another way to get to [place] at [time]?'),
 'Career': ('career','Can you help me find something similar that I qualify for right now?'),
 'Food & money': ('basicneeds','I’m short on [food / money] this week. What can I get today?'),
 'Save on fees': ('finaid','Can you help me understand this charge and whether I can lower it?'),
 'Explore': (None,''),
 'Fitness': ('rec','Is there another class, time or option that fits my schedule?'),
 'Health': ('health','This didn’t work out for me. What else can I use?'),
}
PLANB_ID = {
 'wnp':('advising','I missed the drop deadline. What are my options and is there a petition?'),
 'pnp':('advising','I missed the Pass/No Pass deadline. Can I still petition?'),
 'repeat':('advising','Can I repeat this class, and how will it affect my GPA and aid?'),
 'petition':('registrar','Which petition do I need for [situation], and what documentation helps?'),
 'waitlist':('advising','The class I need is full. Is there another section or a class that fills the same requirement?'),
 'crossuc':('registrar','How do I take a class at another UC through cross-campus enrollment?'),
 'teach':('advising','Who approves a student-led course in my department?'),
 'fafsa':('finaid','I missed or had trouble with the FAFSA or Dream Act. What can I still do this year?'),
 'faadvance':('finaid','My aid is late. Can I get an emergency advance, and what do I need?'),
 'abroad':('global','Which programs fit my major, and how much of my aid travels with me?'),
 'foley':('global','Are there other scholarships for my program or destination?'),
 'gilman':('global','I don’t qualify for Gilman. What other study abroad funding is there?'),
 'slugsupport':('dos','I have an emergency expense. What help is available right now?'),
 'laptopfix':('dos','My laptop broke and I can’t afford a repair. What are my options?'),
 'swipes':('basicneeds','I’m out of food money. Where can I eat today?'),
 'emhouse':('dos','I’m about to lose my housing. What can I do tonight and this week?'),
 'eop':('eop','Am I eligible for EOP, and what support can I get this quarter?'),
 'starrs':('starrs','I’m a transfer student. What should I do first this quarter?'),
 'drc':('drc','I think I need accommodations. What documentation do I need to start?'),
 'caps':('caps','I’d like to talk to someone. What’s the soonest option?'),
 'letstalk':('caps','I’d like to talk to someone. What’s the soonest option?'),
 'legal':('dos','I have a landlord problem. Where can I get free advice?'),
 'rentals':('housing','I need housing for next quarter. What options are open to students?'),
 'oscce':('dos','I’m having a conflict with a roommate. Who can help us talk it through?'),
 'research':('ugr','How do I find a research position that fits my major and experience?'),
 'urdb':('ugr','How do I find a research position that fits my major and experience?'),
 'stemdiv':('ugr','Are there other paid summer research programs I qualify for?'),
 'stranding':('ugr','Are there other research opportunities like this I can apply for?'),
 'projfund':('sua','My project didn’t get funded. Are there other campus funds for it?'),
 'citris':('career','Are there other funds for tech or social-impact projects?'),
 'ebill':('finaid','Can you help me understand my bill and payment options?'),
 'calpirg':('finaid','How do I opt out of this fee?'),
 'ucgpc':('finaid','How do I opt out of this fee?'),
 'tix':(None,''), 'kzsc':(None,''),
}
