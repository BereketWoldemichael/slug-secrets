/* Slug Secrets v13 content: more survival guides, Help a Friend, more "before you spend" answers.
   Every contact, date and cost comes from the page linked beside it. Loaded after data.js and guides.js. */
(() => {
  const D = window.SS, CK = '2026-12-27';
  const O = (name, what, o = {}) => ({ name, what, cost: null, elig: null, where: null, phone: null, hours: null, after: null, url: null, ...o });
  const ADV = O('Your college advising team', 'Advisers explain deadlines, petitions and your options, and which one costs you least.', { elig: 'Undergraduates, by college', where: 'Varies by college', url: 'https://advising.ucsc.edu/meet-your-advisors/finding-your-advisors/' });
  const SUP = O('Slug Support (Dean of Students)', 'Case managers help you sort out money, housing, food and who to talk to next.', { elig: 'Currently enrolled UCSC students', where: 'Hahn Student Services, Suite 245', phone: '(831) 459-4446', hours: 'Mon–Fri 9 AM–5 PM', url: 'https://deanofstudents.ucsc.edu/slug-support/program/contact.html' });
  const AID = O('Financial Aid emergency aid', 'Emergency grants, advances or loans for urgent, unexpected costs. Funds are limited.', { cost: 'Free to request', elig: 'Students with financial need and proof of the cost', where: '205 Hahn Student Services', hours: 'In person Mon–Fri 1–5 PM', url: 'https://financialaid.ucsc.edu/types-of-aid/emergency-aid/' });
  const LSS = O('Learning Support Services (LSS)', 'Free tutoring, study halls and peer coaching on time and study habits.', { cost: 'Free', elig: 'All UCSC students', where: 'ARC 221', phone: '(831) 459-4333', hours: 'Mon–Fri 8 AM–6 PM', url: 'https://learningsupport.ucsc.edu/about/contact/' });
  const EOP = O('EOP counseling', 'Counseling, mentors and money help made for first-gen and low-income students.', { elig: 'Eligible EOP students', where: '121 Academic Resource Center', phone: '(831) 459-2296', hours: 'Mon–Fri 9 AM–5 PM', url: 'https://belong.ucsc.edu/low-income-first-gen/eop/' });
  const TALK = O('CAPS Let’s Talk', 'A free, confidential chat of about 20 minutes with a counselor. No appointment.', { cost: 'Free', elig: 'UCSC students', where: 'In person or Zoom', phone: '(831) 459-2628', hours: 'During the quarter, not breaks or finals week', url: 'https://caps.ucsc.edu/resources/lets-talk/' });
  const TAPS = 'https://transportation.ucsc.edu/?p=976', OFF = 'https://advising.ucsc.edu/procedures/time-off', MIS = 'https://undergraduate.ucsc.edu/?p=392';
  const S = (id, cat, t, now, options, backup, say, sources, x = {}) => ({ id, cat, t, urgent: false, now, options, backup, say, sources, conf: 'verified', checked: CK, note: null, ...x });

  const survival = [
    S('car-towed', 'Getting around', 'My car got towed or booted', [
      'Towed? Call UCSC Police at 831-459-2231, ext. 1. Have your plate number ready.',
      'Booted? Email or call TAPS before you pay by card. All overdue fines have to be paid before the boot comes off.',
      'Ask what you owe, what to bring, and if a payment plan is possible.'], [
      O('UCSC Police dispatch', 'Tells you where a car towed from campus went and what you need to get it back.', { elig: 'Anyone', phone: '831-459-2231', hours: '24/7 by phone', url: TAPS }),
      O('TAPS Sales Office', 'Boots, unpaid tickets and payment plans. Boots come off Mon–Fri, 7 AM–5 PM, after payment.', { phone: '(831) 459-4543', where: 'TAPS Sales Office', hours: 'In-person payments 7:30 AM–4:30 PM', url: TAPS }), AID],
      'A car booted for 72 hours without payment can be towed, so call today even if you can’t pay all of it yet. If you need the car for work or a medical reason, tell Slug Support (831-459-4446).',
      'Hi, my car was towed from campus. My plate is ___. Can you tell me where it is, what I owe, and what I need to bring to get it back?', [TAPS], { note: 'If you were parked off campus, the city or a private company may have towed it. Look for a phone number on the sign where you parked.' }),
    S('parking-ticket', 'Getting around', 'I got a parking ticket on campus', [
      'Look it up with your citation number at ucsc.aimsparking.com. Don’t pay yet.',
      'Check if it qualifies for the once-a-year reduced fee. You have 72 hours, and contesting it first takes that option away.',
      'Think it’s wrong? Contest it online within 21 days. Take photos of the sign and where you parked.'], [
      O('Invoice Forgiveness Program', 'A reduced fee, once per year (July to June), for some tickets like no permit or an expired one. Pay within 72 hours of getting it.', { cost: 'Reduced fee', url: TAPS }),
      O('Contest a citation', 'Online form. If they say no, you can ask for a hearing.', { elig: 'Within 21 days', phone: '(831) 459-4543', url: 'https://ucsc.aimsparking.com' })],
      'Can’t pay by the due date? Ask TAPS about a payment plan before then. Late tickets add a $35 penalty.',
      'I’d like to contest this citation. I was parked at ___ on ___ and the sign said ___. I’ve attached photos.', [TAPS]),
    S('academic-misconduct', 'Academics', 'I’ve been accused of cheating or plagiarism', [
      'Breathe. An accusation isn’t a decision. You get to see the evidence and be heard at each step.',
      'Read the message twice and write down every date in it. Don’t delete anything.',
      'Save your drafts, version history, notes and messages about the assignment today.',
      'Email the Academic Integrity Office with your questions before your meeting: aio@ucsc.edu.'], [
      O('Academic Integrity Office', 'Explains the process and answers student questions once a report is filed.', { cost: 'Free', elig: 'UCSC students', url: 'https://undergraduate.ucsc.edu/our-units/academic-integrity-office' }),
      O('Office of the Ombuds', 'Confidential, informal help thinking through a conflict and your options.', { cost: 'Free', elig: 'UCSC students', where: 'McHenry Library, 4th floor', phone: '831-459-5856', url: 'https://ombuds.ucsc.edu/' }), ADV, TALK],
      'If it goes to a hearing you can bring a support person, but you have to give notice up to 5 working days before. An appeal is due within 10 working days of the decision, and only if you didn’t admit responsibility at the provost meeting. Ask about that before you say anything final.',
      'Hi, I received a notice about suspected academic misconduct in ___. I’d like to understand the process, see the evidence, and know my deadlines. Could we find a time to talk?', [MIS, 'https://undergraduate.ucsc.edu/our-units/academic-integrity-office'],
      { intro: 'This feels terrifying, and it’s survivable. Tell the truth, be organized and don’t do it alone.', note: 'UCSC’s current policy started in Summer 2026. Older cases follow the older policy. This is general information, not legal advice.' }),
    S('lost-financial-aid', 'Money', 'I lost my financial aid or got a SAP notice', [
      'Find out which rule you missed: a 2.0 UCSC GPA, enough credits each quarter, or total time and units.',
      'Check your To-Do List in MyUCSC for the appeal and its due date.',
      'Write down what happened, what changed, and your plan. Gather proof.',
      'Go to virtual or in-person advising before you submit.'], [
      O('Financial Aid and Scholarship Office', 'Runs the appeal (called SAP). If it’s approved, you follow an academic plan and keep getting aid.', { cost: 'Free', where: '205 Hahn Student Services', hours: 'Virtual Mon–Fri 9 AM–12 PM, in person 1–5 PM', url: 'https://financialaid.ucsc.edu/financial-aid-policies/undergraduate-sap.html' }), ADV, EOP, AID],
      'While you wait, search for scholarships that don’t need SAP, ask about emergency aid, and keep food free with the campus pantries.',
      'Hi, I got a notice that I’m not meeting SAP. I’d like to appeal. Can you tell me which part I missed, what documents help, and when it’s due?', ['https://financialaid.ucsc.edu/financial-aid-policies/undergraduate-sap.html'],
      { intro: 'Losing aid usually isn’t the end of it. There’s an official appeal.', note: 'Full-time students need to pass at least 12 credits a quarter. Check the official page for the current appeal deadline.' }),
    S('surprise-medical-bill', 'Health', 'I got a medical bill I can’t pay', [
      'Don’t pay it yet, and don’t ignore it. Call the number on the bill and ask for an itemized bill.',
      'Ask one question: “Do you have financial assistance or charity care, and how do I apply?”',
      'Have UC SHIP? Ask them if the claim was sent to insurance first.'], [
      O('Dominican Hospital financial assistance', 'Free or discounted care for patients who qualify. You apply with proof of income.', { cost: 'Free to apply', elig: 'Uninsured and underinsured patients who meet income rules', where: '1555 Soquel Drive, Santa Cruz', phone: '831-462-7700', url: 'https://www.commonspirit.org/patient-resources/dignity-health-bay-financial-assistance' }),
      O('UC SHIP insurance help', 'Questions about what your student plan covers.', { elig: 'Students on UC SHIP', phone: '(831) 502-8440', url: 'https://health.ucsc.edu/' }),
      O('Medi-Cal through Santa Cruz County', 'Free or low-cost coverage. Ask if it can help with recent bills.', { cost: 'Free to apply', elig: 'County residents who meet income rules', phone: '1-888-421-8080', url: 'https://santacruzhumanservices.org/EmploymentBenefits/Medi-CalHealthBenefits/WheredoIapply' }), AID],
      'If a California hospital didn’t follow its own assistance rules, the state takes complaints through the Hospital Bill Complaint Program (hcai.ca.gov).',
      'Hi, I’m a student and I can’t afford this bill. Can you send me an itemized bill and your financial assistance application, and pause collections while I apply?', ['https://www.commonspirit.org/patient-resources/dignity-health-bay-financial-assistance', 'https://hcai.ca.gov/affordability/hospital-billing-policies/dominican-hospital/'], { conf: 'partial' }),
    S('missed-deadline', 'Academics', 'I missed an important deadline', [
      'Contact the office in charge today. Late by a day is very different from late by a month.',
      'Say what you missed, why, and what you’re asking for. Keep it to four sentences.',
      'Ask: “Is there a petition or a late process for this?”'], [ADV,
      O('Student petitions (CCI)', 'Late adds, late drops and grade option changes after the deadline go here. File grade option petitions within one quarter of the class.', { url: 'https://senate.ucsc.edu/committees/cci/cci-student-petitions/' }),
      O('Late withdrawal from a class', 'After the week 6 deadline, you can petition your college for a W for medical, trauma or emergency reasons. Documentation is required.', { url: 'https://advising.ucsc.edu/procedures/withdrawclass.html' }), SUP],
      'If it can’t be fixed, ask what the next best date is and put it in your calendar now. My Day and Deadlines will show the ones we track.',
      'Hi, I missed the ___ deadline on ___ because ___. Is there a late option or petition? I can send anything you need today.', ['https://senate.ucsc.edu/committees/cci/cci-student-petitions/', 'https://advising.ucsc.edu/procedures/withdrawclass.html']),
    S('campus-closure', 'Everyday campus life', 'Campus is closed, or there’s a power outage or storm', [
      'Check your UCSC email and ucsc.edu first. Don’t trust a screenshot.',
      'Check Canvas and email for what your professor wants to do about class.',
      'Need to leave where you live? Follow the official alert, take your ID, charger, medicine and water.'], [
      O('CruzAlert', 'Official emergency texts. Add your cell number in CruzID Manager, under Campus Notifications.', { cost: 'Free', elig: 'UCSC students', url: 'https://its.ucsc.edu/services/communication-and-collaboration/campus-notifications-cruzalert-slugsafe' }),
      O('Office of Emergency Management', 'Emergency information and how alerts work. KZSC 88.1 FM also carries updates.', { phone: '831-459-3828', url: 'https://oem.ucsc.edu/?p=435' }),
      O('UCSC Police dispatch', 'Non-emergency help on campus. In danger, call 911.', { phone: '831-459-2231', hours: '24/7 by phone', url: 'https://police.ucsc.edu/quick-start-guides/frequently-asked-questions/' })],
      'Food and libraries may be closed too. The Cantú Center’s outdoor pantry is listed as open all year. Never go near a downed power line.',
      'Hi Professor ___, with the closure today I wanted to check how you’d like us to handle class and the assignment due ___.', ['https://oem.ucsc.edu/?p=435', 'https://its.ucsc.edu/services/communication-and-collaboration/campus-notifications-cruzalert-slugsafe'], { cat2: 'Safety' }),
    S('graduation-costs', 'Money', 'I can’t afford graduation stuff', [
      'Good news first: you don’t need a cap and gown to walk at commencement. UCSC says regalia isn’t required.',
      'Want one? Ask someone who graduated last year, your college, EOP or your club to borrow theirs.',
      'Apply to graduate separately. Walking at commencement doesn’t do it for you.'], [
      O('Commencement checklist', 'What’s required, what’s optional, and the order deadline.', { url: 'https://commencement.ucsc.edu/checklist/index.html' }), EOP, SUP],
      'Skip what you don’t need: rings, frames, printed announcements. Take photos in the redwoods with a friend’s camera, or borrow one from McHenry.',
      'Hey! Do you still have your cap and gown from last year? Could I borrow it for graduation? I’ll take care of it and bring it right back.', ['https://commencement.ucsc.edu/checklist/index.html'], { conf: 'partial', note: 'We didn’t find an official UCSC cap and gown lending program. If you know of one, tell us.' }),
    S('change-major', 'Academics', 'I want to change my major', [
      'Look up the new major’s qualification courses in the UCSC catalog. Which ones do you already have?',
      'Meet an adviser in the new department and ask how your classes count.',
      'Already declared? Submit the change in MyUCSC. Still proposed? Keep taking classes that fit both until you’re ready.'], [
      O('Declaring or changing a major', 'Official steps, plus what to do if you don’t qualify yet.', { url: 'https://advising.ucsc.edu/planning/your-major/changing.html' }), ADV, TALK],
      'Close to your deadline and not qualified yet? File by the deadline anyway. The department can approve it, say no, or set conditions. Ask your college adviser for a backup major you’d actually like.',
      'Hi, I’m a ___ major thinking about switching to ___. Could you look at what I’ve taken and tell me what I’d still need, and if I could finish on time?', ['https://advising.ucsc.edu/planning/your-major/changing.html'],
      { intro: 'Changing your mind isn’t falling behind. It means you learned something.', note: 'Declaration deadlines: February 5, 2027 for winter and April 23, 2027 for spring. First-years declare by their 6th quarter, transfers by their 2nd.' }),
    S('leave-of-absence', 'Academics', 'I need a quarter off (leave of absence)', [
      'Talk to your college adviser and Financial Aid before you file anything.',
      'File the online petition before the first day of class if you can. Then you owe no registration fees for that quarter.',
      'Ask what happens to your housing, health insurance and aid.'], [
      O('Leave of absence', 'Time away with your spot saved. You pick a return date 1 to 6 quarters out.', { cost: '$70 fee', elig: 'At least one quarter done, and making satisfactory progress', url: OFF }),
      O('Withdrawal', 'Leaving without a return date. You can still come back with a Request to Return ($70).', { url: OFF }), ADV,
      O('UC SHIP insurance help', 'Your coverage can change when you leave. Ask before you file.', { phone: '(831) 502-8440', url: 'https://health.ucsc.edu/' })],
      'Already in the middle of the quarter? You can withdraw without proof until the deadline on the calendar. After that you need documented medical or emergency reasons. International students should talk to ISSP first, because it affects your visa.',
      'Hi, I’m thinking about taking ___ quarter off because ___. What happens to my aid, housing and insurance, and what’s the best date to file?', [OFF],
      { intro: 'Taking time off is a real option, and you can come back.' }),
    S('work-and-school', 'Money', 'I’m working so much that school is slipping', [
      'Write down your real week: class, work, sleep. Seeing it helps you decide what gives.',
      'Tell your boss your class schedule and ask for fewer or later shifts for two weeks.',
      'Pick the one class that needs you most and book tutoring for it.'], [LSS, ADV,
      O('On-campus jobs', 'Campus jobs are closer to class, and bosses are used to midterms.', { url: 'https://careers.ucsc.edu/' }),
      O('CalFresh help', 'Grocery money every month can replace a shift. Staff help you apply.', { cost: 'Free to apply', url: 'https://basicneeds.ucsc.edu/food-security/' }), AID],
      'Ask your adviser if a lighter load or the official part-time program makes sense, and ask Financial Aid what it does to your aid before you drop below 12 credits.',
      'Hi ___, my class load is heavy until ___. Could I drop to ___ hours a week for the next two weeks? I want to keep doing good work here.', ['https://learningsupport.ucsc.edu/about/contact/', 'https://financialaid.ucsc.edu/types-of-aid/emergency-aid/'], { intro: 'You’re carrying two full things at once. That’s not a time management problem, it’s a lot.' }),
    S('feeling-behind', 'Belonging', 'I feel behind everyone else', [
      'Pick one thing you feel behind on: grades, friends, internships or money. Just one.',
      'Do the smallest step on it today. One email counts.',
      'Tell one person. An adviser, a friend, or a counselor at Let’s Talk.'], [TALK, ADV,
      O('Career Success', 'No internship yet? Coaches help with that every day, from zero.', { cost: 'Free', phone: '831-459-4420', url: 'https://careers.ucsc.edu/about/contact/' }), LSS],
      'Try “If I were you” here for a short plan, or “What am I missing?” to find things you can still get this quarter.',
      'Hi, I feel behind and I’m not sure where to start. Could we look at where I am and pick one or two things to focus on?', ['https://caps.ucsc.edu/resources/lets-talk/', 'https://careers.ucsc.edu/about/contact/'],
      { intro: 'People post their wins and hide the rest. You’re comparing your whole life to someone’s highlights.' }),
    S('no-family-guidance', 'Belonging', 'Nobody in my family can help me figure out college', [
      'Pick one person to be your go-to: an EOP counselor, your college adviser or a mentor.',
      'Bring your actual confusing thing with you. An email, a bill, a form.',
      'Ask the question you feel silly asking. It’s the one everyone has.'], [EOP,
      O('STARRS', 'Mentors and a home base for transfer, re-entry and resilient scholars.', { phone: '(831) 459-5899', url: 'https://belong.ucsc.edu/diverse-pathways/transfer' }), ADV, SUP],
      'Use Life Admin here for the paperwork and My First Time for what to expect before you walk in somewhere new.',
      'Hi, I’m the first in my family to do this and I don’t know what I don’t know. Could you walk me through what I should be doing this quarter?', ['https://belong.ucsc.edu/low-income-first-gen/eop/'],
      { intro: 'I built this app because I was here too. You’re not behind. Nobody handed you the map.' }),
    S('cut-off-by-family', 'Family & grief', 'My family cut me off or stopped helping', [
      'Make sure tonight is covered: somewhere safe to sleep, food and your phone.',
      'Email or call Slug Support and say it plainly.',
      'Tell Financial Aid your situation changed and ask what review fits.'], [SUP, AID,
      O('Financial Aid and Scholarship Office', 'Ask if your aid can be reviewed because you no longer have family support, and what proof they accept.', { where: '205 Hahn Student Services', hours: 'Virtual Mon–Fri 9 AM–12 PM, in person 1–5 PM', url: 'https://financialaid.ucsc.edu/' }), TALK],
      'Not safe where you are? Call UCSC Police at 831-459-2231 or 911. For a place to stay tonight, open “I have nowhere safe to sleep tonight.”',
      'Hi, my family has stopped supporting me and I’m worried about ___. Can you help me figure out what to do first?', ['https://deanofstudents.ucsc.edu/slug-support/program/contact.html', 'https://financialaid.ucsc.edu/types-of-aid/emergency-aid/'], { conf: 'partial', intro: 'I’m sorry. You shouldn’t have to handle this alone, and here you don’t.' })
  ];

  /* ---------- help a friend ---------- */
  const F = (id, t, hi, i, look, dos, dont, say, share, x = {}) => ({ id, t, hi, i, look, dos, dont, say, share, ...x });
  const friend = [
    F('crisis', 'I’m scared they might hurt themselves', 'Take it seriously, even if you’re not sure.', 'phone', [], ['If they’re in danger right now, call 911 and stay with them.', 'Ask directly: “Are you thinking about suicide?” Asking doesn’t put the idea in their head.', 'Call CAPS with them, or by yourself for advice. It’s 24/7.', 'Tell someone who can help, even if they asked you not to.'], ['Promise to keep it a secret', 'Leave them alone if they have a plan'], ['I’m really glad you told me. I’m staying with you, and we’re going to call someone together.', 'I care about you and I’m worried. Are you thinking about suicide?'], [['Someone to call right now', 'help'], ['Worried about a friend', 'sos/worried-about-a-friend']], { crisis: 1 }),
    F('money', 'They’re out of money or not eating', 'People hide this one. Make it easy to say yes.', 'bowl', ['Skipping meals or saying “I already ate”', 'Turning down plans that cost anything'], ['Invite them along: “I’m going to the pantry, come with me.”', 'Share a meal without making it a thing.', 'Offer to sit with them while they fill out one form.'], ['Ask how they spent it', 'Post about it or tell other friends'], ['I’m stopping by the free pantry after class. Want to come? You don’t have to prove anything.', 'No pressure, but UCSC has emergency meals and money for this. Want me to send it to you?'], [['Free food right now', 'sos/hungry-midnight-dining-closed'], ['Out of food money before aid', 'sos/out-of-food-money-before-aid'], ['Emergency money', 'sos/aid-late-or-surprise-expense'], ['CalFresh', 'sos/apply-for-calfresh']]),
    F('lonely', 'They’re lonely or pulling away', 'You don’t need the perfect words. You need to show up twice.', 'people', ['Not leaving their room much', 'Replies getting shorter'], ['Invite them to something small with a time: “Dinner at 6?”', 'Ask again next week, even if they said no.', 'Go to the first club meeting with them.'], ['Say “just put yourself out there”', 'Take it personally if they cancel'], ['Hey, I’m getting dinner at 6. Come with me? You don’t have to be fun.', 'I’ve missed you. Want to walk and get coffee tomorrow?'], [['Make friends without the awkward part', 'friends'], ['Lonely or homesick', 'sos/lonely-or-homesick'], ['Things to do this week', 'week']]),
    F('school', 'They’re failing or stopped going to class', 'Shame makes people hide. Make the first step tiny.', 'book', ['Not opening Canvas', 'Saying “it’s too late anyway”'], ['Sit next to them while they email the professor.', 'Go to tutoring together.', 'Check the drop dates with them. There’s often still time.'], ['Do the work for them. That can get you both in trouble', 'Lecture them about it'], ['Want to sit together and just open the emails? I’ll stay the whole time.', 'It might not be too late. There are ways to drop or fix this. Let’s look for five minutes.'], [['Failing mid-quarter', 'sos/failing-a-class-midquarter'], ['Free tutoring', 'r/lss'], ['What to say to a professor', 'say']]),
    F('home', 'They have nowhere stable to live', 'Safety first, then paperwork.', 'house', ['Sleeping in a car, the library or on different couches'], ['Ask where they’re sleeping tonight.', 'Call Slug Support with them during the day, or 211 at night.', 'Offer what you can really do, and be clear about how long.'], ['Offer something your lease or housing contract doesn’t allow without checking', 'Tell people where they’re staying'], ['Do you have somewhere safe tonight? We can figure out tomorrow after that.', 'Slug Support helps with exactly this. I’ll go with you.'], [['Nowhere safe to sleep tonight', 'sos/nowhere-to-sleep-tonight'], ['Eviction notice', 'sos/eviction-notice'], ['Between leases', 'sos/gap-between-leases']]),
    F('grief', 'Someone they love died', 'You can’t fix it. You can make the week easier.', 'buoy', [], ['Say the person’s name if you knew it.', 'Do one real thing: bring food, take notes, drive them.', 'Check in again in three weeks, when everyone else has stopped.'], ['Say “everything happens for a reason”', 'Wait for them to ask for help'], ['I’m so sorry about ___. I’m bringing you dinner tonight. You don’t have to talk.', 'Want me to help you write the email to your professors? I can draft it.'], [['A death in the family', 'sos/death-in-family'], ['Getting home for an emergency', 'sos/family-emergency-need-to-get-home']]),
    F('hurt', 'Someone hurt them', 'Believe them, and let them choose what happens next.', 'buoy', [], ['Say “I believe you” and “this isn’t your fault.”', 'Ask what they want to do. Let them lead.', 'Offer to sit with them while they call CARE, UCSC’s confidential advocates.', 'In danger now? Call 911.'], ['Push them to report it', 'Ask why they were there or what they were wearing', 'Confront the person'], ['I believe you. It isn’t your fault. What would help right now?', 'There are confidential advocates on campus. We can call together, or I can just sit here.'], [['After a sexual assault', 'sos/sexual-assault-just-happened'], ['An unsafe relationship or stalking', 'sos/relationship-violence-or-stalking']], { crisis: 1 }),
    F('use', 'I’m worried about their drinking or drug use', 'Talk when they’re sober and you’re calm.', 'flag', [], ['Can’t wake them, or slow breathing? Call 911 now. Stay with them and keep them on their side.', 'Later, say what you saw and that you care. Keep it short.', 'Offer to go with them to talk to someone.'], ['Leave someone passed out alone to “sleep it off”', 'Argue while they’re drunk or high'], ['Last night scared me. I care about you, and I’m not judging you. Can we talk?', 'Want to talk to someone who won’t get you in trouble for asking? I’ll go with you.'], [['Someone might be overdosing', 'sos/someone-may-be-overdosing'], ['Get free Narcan', 'sos/get-free-narcan'], ['Need to talk, not a crisis', 'sos/need-to-talk-not-crisis']], { crisis: 1 })
  ];

  /* ---------- before you spend ----------  p: perk ids, go: [label, route] */
  const buy = [
    { k: 'Music streaming', kw: ['spotify', 'apple music', 'music', 'streaming', 'premium', 'soundcloud'], ids: [], p: ['spotify-student', 'apple-music-student'] },
    { k: 'Shows and movies', kw: ['netflix', 'hulu', 'hbo', 'max', 'disney', 'peacock', 'paramount', 'tv', 'streaming', 'movies', 'shows'], ids: ['movies', 'spl'], p: ['hulu-disney-student', 'peacock-student', 'hbo-max-student', 'paramount-plus-student'] },
    { k: 'AI tools', kw: ['ai', 'chatgpt', 'gemini', 'perplexity', 'claude', 'chatbot'], ids: [], p: ['google-ai-pro-students', 'perplexity-pro-students'] },
    { k: 'Coding tools and domains', kw: ['github', 'copilot', 'domain', 'website', 'hosting', 'jetbrains', 'coding', 'developer', 'server'], ids: [], p: ['github-student-pack', 'github-copilot-student', 'jetbrains-student', 'namecheap-me-domain'] },
    { k: 'Music software', kw: ['ableton', 'fl studio', 'logic', 'splice', 'pro tools', 'daw', 'beats', 'plugins', 'studio'], ids: ['aps'], p: ['ableton-live-edu', 'fl-studio-academic', 'splice-student', 'apple-creator-studio-student'] },
    { k: 'A new laptop, phone or tablet', kw: ['new laptop', 'macbook', 'ipad', 'tablet', 'phone', 'iphone', 'samsung', 'lenovo', 'hp'], ids: ['laptop'], p: ['apple-education-pricing', 'lenovo-student', 'microsoft-store-education', 'samsung-education-offer'], go: [['Can UCSC pay for it?', 'money/pay']] },
    { k: 'Printing', kw: ['printer', 'printing', 'print', 'ink', 'copies', 'scanner'], ids: [], go: [['Printers on the map', 'map/print'], ['Free printing at STARRS', 'r/starrs']] },
    { k: 'Trains, buses and trips home', kw: ['train', 'amtrak', 'flixbus', 'greyhound', 'flight', 'ticket', 'trip', 'travel', 'highway 17'], ids: ['home'], p: ['amtrak-student-15', 'flixbus-student', 'hwy17-hardship-vouchers'], go: [['Get home without a car', 'sos/getting-home-break']] },
    { k: 'Parking', kw: ['parking', 'permit', 'park', 'parking pass', 'garage'], ids: ['metro', 'loop'], go: [['Where can I park free?', 'parking'], ['Got a ticket?', 'sos/parking-ticket']] },
    { k: 'Everyday clothes and shoes', kw: ['clothes', 'shoes', 'nike', 'adidas', 'jeans', 'jacket', 'outfit', 'sneakers'], ids: ['downtown'], p: ['nike-student', 'adidas-student', 'levis-student', 'north-face-student', 'asos-student'] },
    { k: 'Toiletries and period products', kw: ['pads', 'tampons', 'shampoo', 'soap', 'toothpaste', 'deodorant', 'toiletries', 'condoms', 'hygiene'], ids: ['health'], go: [['Free supplies right now', 'sos/need-supplies-now'], ['Free personal care items', 'sos/need-hygiene-personal-care']] },
    { k: 'Medicine and first aid', kw: ['medicine', 'tylenol', 'advil', 'cold medicine', 'bandage', 'first aid', 'narcan', 'plan b', 'prescription'], ids: ['nocost', 'health'], go: [['Need it tonight', 'sos/need-medicine-tonight'], ['Free Narcan', 'sos/get-free-narcan'], ['Prescription without SHIP', 'sos/prescription-without-ship']] },
    { k: 'Bottled water', kw: ['water', 'water bottle', 'bottled water', 'hydro flask'], ids: [], go: [['Refill stations near you', 'near/water']] },
    { k: 'Coffee and snacks', kw: ['coffee', 'snack', 'snacks', 'starbucks', 'boba', 'energy drink'], ids: ['cowell', 'downtown'], go: [['Free pantries', 'map/pantry'], ['Free food this week', 'week']] },
    { k: 'Furniture and dorm stuff', kw: ['furniture', 'desk', 'chair', 'mattress', 'lamp', 'fridge', 'microwave', 'couch', 'dorm'], ids: [], go: [['Cheap or free furniture', 'sos/cheap-furniture'], ['Microwaves on campus', 'map/micro'], ['What dorms already have', 'sos/moving-in']] },
    { k: 'Storage unit', kw: ['storage', 'storage unit', 'boxes', 'moving truck'], ids: [], go: [['Summer storage options', 'sos/summer-storage'], ['Moving out', 'sos/moving-out']] },
    { k: 'Online courses and certificates', kw: ['coursera', 'udemy', 'certificate', 'certification', 'course', 'bootcamp', 'datacamp', 'linkedin learning'], ids: ['spl'], p: ['coursera-for-ucsc', 'ucsc-oreilly', 'datacamp-student', 'microsoft-cert-student', 'comptia-student'] },
    { k: 'Grammarly or an editor', kw: ['grammarly', 'editor', 'essay editing', 'proofread', 'essay'], ids: ['writing'], p: ['grammarly-pro-student', 'ucsc-overleaf-premium'] },
    { k: 'Date night or a gift', kw: ['date', 'gift', 'present', 'birthday', 'anniversary', 'dinner'], ids: ['arb', 'tix', 'freefun'], go: [['Date and weekend ideas', 'week/ideas']] },
    { k: 'Cap and gown', kw: ['cap', 'gown', 'graduation', 'regalia', 'stole'], ids: [], go: [['What you actually need', 'sos/graduation-costs']] },
    { k: 'Private phone or meeting space', kw: ['coworking', 'office', 'zoom room', 'meeting room', 'privacy pod'], ids: ['spaces'], go: [['Private spaces', 'sos/need-private-space']] }
  ];

  if (D) {
    const PB = { 'need-private-space': 'No pod or room free? Check your college’s lounges on spaces.ucsc.edu, or take the call on a walk if it isn’t private.', 'need-supplies-now': 'Kiosk empty? The Cantú Center pantry has free personal care items, and the 24/7 nurse line (831-459-2591) can tell you what’s safe to wait on.', 'missed-enrollment-appointment': 'Class full? Join the waitlist and email the professor today. If it doesn’t open, ask your adviser which other class keeps you on track.' };
    (D.survival || []).forEach(s => { if (!s.backup && PB[s.id]) s.backup = PB[s.id]; });
    const have = new Set((D.survival || []).map(s => s.id)); D.survival = [...(D.survival || []), ...survival.filter(s => !have.has(s.id))];
    // broad words like "studio" belong to the first entry that fits, so new entries go last
    D.buy = [...(D.buy || []), ...buy];
  }
  window.SS_C = { friend, added: survival.map(s => s.id) };
})();
