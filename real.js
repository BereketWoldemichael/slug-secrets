/* Slug Secrets: the real thing about each ambition, researched one by one. Loads with the dream pages and with "a day in their life".
   Lines: d example day, r the honest part, w ways in, t try it today, l learn free, o people to know, c things to enter, f first money, m common mistakes, q question|answer|link.
   Days are examples written for this app, not a real person's diary. Pay is the U.S. median for 2025 from the Bureau of Labor Statistics handbook, read January 1, 2027. Update it every September.
   LINKS: key|name|address|what it's for. Every address answered on January 1, 2027. Run through them again each quarter. */
(() => {
  const G = `
@artist
d|Afternoon: answer messages and book next month. Evening: two hours on one verse. Friday: soundcheck at 6, play at 9, sell shirts until midnight. Most weeks also have a day job in them.
r|Most working musicians earn from several things at once: shows, lessons, sessions, merch, and a job. Streaming alone rarely pays rent.
w|Release on your own and build a local crowd; play in other people’s bands and get hired for shows; write or produce for others until your own songs carry you
t|Book a library studio for two hours. Record one verse and one hook, bounce it, and play it for someone who won’t just be nice.
l|musictheory coursera
o|ascap recordingacademy musicares
c|npr
f|Play one paid set: a birthday, a café, a campus event. Agree on the price in writing before you show up.
m|Saving up for gear before finishing songs. Paying for playlist placement or fake streams, which can get your music pulled.
@producer
d|Morning: organize sounds and clean up yesterday’s mix. Afternoon: a three-hour session with a singer who’s running late. Night: make two rough beats and pick one to finish.
r|You’ll make a lot of beats nobody uses. The people who last are the ones artists like being in a room with.
w|Work with artists around you until one grows; take an assistant job at a studio; make music for games, ads and video
t|Take a song you love and rebuild its first 30 seconds by ear. You’ll hear every choice they made.
l|ableton musictheory
o|recordingacademy aes
f|Mix or produce one song for a local artist at a flat price, with two rounds of changes included.
m|Collecting plug-ins. Sending 40 beats at once instead of three that fit the person.
q|Do I need expensive gear?|No. Headphones you know well, a laptop and one program will take you a long way. The library studios cover the rest for free.|r/aps
q|How do I get artists to work with me?|Go to their shows first. Then send one beat made for them, with a line about why.|crew/producers
q|Who owns the song?|Whoever wrote and recorded it, unless you signed something else. Write down the split the same day, even in a text, so nobody argues later.|
q|Should I lease beats online?|It can bring in a little money and some contacts. Read the license you’re using, because it decides what both of you can do with the song.|first1000
@dj
d|Tuesday: dig for new music and tag it. Thursday: a practice set at home. Saturday: load in at 7, play 10 to 1, drive home with your ears ringing.
r|It’s late nights and a lot of weddings. Reading a room matters more than fancy transitions.
w|House parties and campus events; a radio show; weddings and private events, which pay best early on
t|Pick ten songs and put them in an order that builds. Play it for friends and watch when they look up.
l|musictheory
f|DJ a friend’s event for a small fee and ask for two photos and a sentence you can use.
m|Playing for other DJs instead of the people dancing. Skipping earplugs.
q|How do I learn with no decks?|Free software on a laptop teaches you beatmatching and song structure. Borrow or rent before you buy.|
q|How do I get a first gig here?|Student groups need music all year. Offer one hour at a smaller event and show up early.|explore/clubs
q|Can I do it on the radio?|Yes. KZSC trains people with no experience, and a weekly show makes you learn a lot of music.|r/kzsc
q|What do I charge?|Ask how long, how many people, and who brings speakers. Price the whole night including travel and setup, and write it down.|first1000
@audio
d|Load in at noon, wire the stage, line check at 4, soundcheck at 5, show at 8, pack the truck at midnight. In a studio it’s quieter: editing vocals for six hours.
r|Live sound is physical and the hours are strange. Studio jobs are few, so most people mix live, film, podcasts and installs.
w|Local sound companies and venues, starting as a stagehand; a studio or post house as an assistant; theater and campus events
t|Record the same sentence in a hallway, a closet and outside. Listen back and write down what the room did.
l|aes coursera
o|aes iatse
f|Run sound for a student show, or clean up audio for someone’s podcast at a fixed price per episode.
m|Mixing too loud for too long. Protect your hearing now, because it doesn’t come back.
q|Live or studio?|Try both this quarter. Live is fast and social. Studio is slow and quiet. People usually know within a few shifts.|
q|Where can I practice here?|The library studios for recording, KZSC for broadcast, and Theater Arts productions for live sound.|r/aps
q|What should I learn first?|Microphones, gain and signal flow. If you can trace a cable problem calmly, you’ll get called back.|
q|Is there a union?|Yes, IATSE covers many stage and film sound jobs. Ask the local how new people get on a list.|
@composer
d|Morning: write, before anyone emails. Afternoon: fix the clarinet part that turned out to be unplayable. Evening: a rehearsal where you hear it for the first time.
r|Concert music pays slowly. Film, games and teaching pay most composers’ bills.
w|Score student films and games and build credits; write for school, church and community groups; graduate study if you want to teach
t|Write 16 bars for two friends who play, have them read it, and fix what they stumbled on.
l|musictheory imslp coursera
o|ascap scl
f|Score a student film or game for a small flat fee and a credit, and keep the rights to your music if you can.
m|Writing for a full orchestra nobody will play. Write for the four people you know.
q|Do I need to read music?|For concert music, yes. For games and film it helps a lot, even if you build everything in software.|
q|How do I meet filmmakers and game people?|Slug48 and the games classes are full of people who need music by Sunday night.|r/slug48
q|Where can I get players?|Ask in ensembles at the Music Center. Bring clean parts and snacks, and keep the first reading short.|
q|What goes in a portfolio?|Three pieces that sound different from each other, under five minutes total, with your best one first.|proof
@musicbiz
d|Morning: emails with two venues. Lunch: argue about a contract date. Afternoon: check the numbers on a release. Night: stand at the back of a show and watch who leaves early.
r|Entry jobs pay little and a lot of them are in Los Angeles, New York and Nashville. Being the person who answers email gets you far.
w|Promote local shows; manage one friend’s band properly; intern at a label, venue, publisher or agency
t|Pick one local artist and write their next 60 days on one page: release, two shows, who to email.
l|coursera
o|ascap recordingacademy musicares
f|Take a small cut for booking and running one night, agreed before the show, or a flat fee for someone’s release plan.
m|Signing friends to contracts you copied from the internet. Get a music lawyer to read anything that lasts more than one show.
q|Do I need a business degree?|No. Knowing how royalties, splits and tickets work matters more. You can learn that for free in a month.|
q|How do I get in without living in LA?|Put on shows here. One sold-out small room in Santa Cruz is a better story than a cold application.|
q|What does a manager do?|Everything the artist shouldn’t be doing at midnight: booking, schedule, money, hard conversations. The pay is usually a share of income, so you earn when they earn.|
q|How do I get radio experience?|KZSC has staff roles in music, promotion and production, and it’s student powered.|r/kzsc
@theater
d|Morning: an audition in a room with 30 people who look like you. Afternoon: a shift. Evening: rehearsal until 10. On a show week, eight performances.
r|You’ll hear no most of the time, and it usually isn’t about you. Almost every actor has another job.
w|Student and community shows, then regional theaters; a training program or graduate acting degree; teaching, stage management or design, which hire more steadily
t|Learn a one-minute monologue tonight and film it once tomorrow. Watch it with the sound off.
l|backstage
o|actorsequity backstage
f|Paid student films, children’s theater, or simulated-patient work, where you act out symptoms for medical students.
m|Paying for auditions that promise a part or a talent agency. Real agents take a share after you’re paid.
q|Do I have to be a theater major?|No. Auditions for many shows are open. Check with Theater Arts at the start of each quarter.|
q|How do I get over nerves?|Do it badly in front of five people this week. Nerves shrink with repeats, and they rarely go all the way.|
q|What about backstage work?|It’s a real career with steadier hours. Stage managers and technicians are always needed on student shows.|dream/events
q|Do I need to move to New York or LA?|Later, maybe. First build credits and a good tape here, where it’s cheaper to fail.|
@dancer
d|Class at 10. Lunch, ice, stretch. Rehearsal 1 to 6. Teach kids at 6:30. Some weeks, a show.
r|Bodies get hurt, and careers on stage are often short. Many dancers teach, choreograph or train others early.
w|Audition for companies and commercial work; build crews and make video; teach while you choreograph
t|Take one class in a style you’ve never done. Stand in the second row.
l|r:gx r:tix
o|dancemag actorsequity
f|Teach a beginner class for a student group or studio and charge per class.
m|Training through pain. Skipping strength work and sleep.
q|I started late. Is it over?|Ballet companies start young, so that door is hard. Hip-hop, contemporary, commercial work and choreography have people who began in college.|
q|Where can I dance here?|Student teams hold tryouts most falls, and Theater Arts has dance classes and shows. Group exercise classes are free and low pressure.|r/gx
q|How do I get hired?|Film. Short clips, full body in frame, one style per clip, your name on it.|proof
q|What if I get hurt?|Stop and get it looked at. Ask Student Health where to start.|help
@comedian
d|Day job until 5. Write for an hour. Two open mics, five minutes each, then a drive home replaying the joke that died.
r|You need years of short sets, mostly unpaid, before anyone books you. That’s normal for everybody.
w|Stand-up through open mics; improv and sketch groups; writing for shows, podcasts or video
t|Write down three things that annoyed you today. Turn one into a 30-second story and tell it to a friend.
l|r:movies r:spl
f|Host a campus event or trivia night. Hosts get paid before headliners do.
m|Explaining the joke. Doing ten new minutes each time instead of fixing the same five.
q|How do I write a first set?|Tell a true story, cut everything before it gets interesting, then find the line that got the laugh and end there.|
q|Where do I perform?|Open mics on campus and downtown. Go once just to watch and learn how sign-up works.|week
q|What if I bomb?|You will. Record it, listen once, fix one thing, go back within a week.|
q|Is there a path that isn’t stand-up?|Plenty of comedy people write, produce, host and edit. Improv also makes you better at interviews.|dream/host
@screen
d|Call time 6 a.m. Two hours in hair and makeup, then wait. Do the same 20 seconds nine times. Home by 8 p.m., and a self-tape due at midnight.
r|Work comes in bursts. Union health coverage depends on how much you earn, so the gaps matter.
w|Student and independent films for footage; commercials and background work; theater first, then camera
t|Film the same short scene twice: once as if you’re on stage, once as if the camera is a foot away.
l|backstage
o|sagaftra backstage
f|Background work or a paid student film. Ask about pay, hours and food before you say yes.
m|Paying an agent up front. Uploading a long reel when they’ll watch 20 seconds.
q|How do I get footage with no credits?|Student filmmakers need actors every quarter. Ask for a copy of your scenes before you agree.|crew/film
q|What is a self-tape?|An audition you film at home. Plain wall, light on your face, clear sound, and read it with a real person.|
q|When do I join the union?|When you qualify and the work near you needs it. Joining too early can close off the small films that build your reel.|
q|What’s a scam look like?|They want money for photos, classes or a listing before you’ve worked. Real agents earn a share of what you earn.|first1000
@voice
d|Warm up. Record six auditions in a closet full of blankets. Edit breaths. Book one of them, maybe, next week.
r|Synthetic voices are taking some of the small jobs. Character, acting and live work hold up better.
w|Audiobooks, training videos and local ads from home; games and animation through acting training and an agent; singing, sessions and teaching
t|Read one page aloud three ways: to a child, to a judge, to someone you’re mad at. Record all three.
l|backstage
o|sagaftra nats
f|Record a voiceover for a student film or a local business at a fixed price for a fixed length.
m|Signing away your voice for AI training because the line was small. Read that part twice.
q|Do I need a studio?|A quiet closet and one decent mic work at home. For anything important, use the library’s studios.|r/aps
q|How do I look after my voice?|Water, sleep, and stop when it hurts. If you’re hoarse for more than two weeks, see a doctor.|help
q|How do I make a demo?|Sixty seconds, five different reads, best one first, no music louder than you.|
q|Can I make a living singing?|Some people do through a mix of sessions, weddings, lessons and shows. Lessons are usually the steady part.|dream/artist
@filmmaker
d|Before sunrise: load the van. Ten hours getting four pages of script. Lunch standing up. Back at the edit by Monday, wishing you’d shot one more angle.
r|Directors often spend years as assistants, editors or camera crew. Your first paid jobs will likely be weddings, events or ads.
w|Make shorts and send them to festivals; work up through a crew; make branded and nonprofit videos while you write
t|Shoot a one-minute film with no talking. One person wants something and can’t get it.
l|nofilmschool blackmagic
o|nofilmschool sundance
c|sundance r:slug48
f|Film an event or a small business video. Price it by the finished video and count how many rounds of changes are included.
m|Spending on a camera and nothing on sound. People forgive a soft picture and leave over bad audio.
@dp
d|Scout the room, draw where the sun will be at 3, light the first shot, move everything, light the next one. Then carry it all back downstairs.
r|It’s heavy gear and long days, and most jobs come from people who liked working with you last time.
w|Camera assistant to operator to cinematographer; rental house jobs, where you learn gear; your own shorts and music videos
t|Light one face with one lamp from five directions. Photograph each one.
l|blackmagic nofilmschool
o|theasc iatse
f|Be the camera person for a student music video or a local wedding shooter who needs a second.
m|Chasing camera specs. Light, lenses and where you stand change the picture more.
q|What camera should I learn on?|Whatever the library will lend you this week. Learn exposure, focus and white balance on it, and you can walk up to any camera.|r/dsc-cam
q|How do I build a reel?|Sixty to ninety seconds of your best shots, nothing you have to apologize for.|proof
q|How do I get on real sets?|Start as a production assistant or camera assistant. Be early, label things, and stay off your phone.|
q|Which classes?|Look at Film and Digital Media production classes, and ask what they’ll let non-majors take.|major
@editor
d|Watch everything once without touching it. Pick the best takes. Build a rough cut by 4. Spend the evening making a pause two frames shorter.
r|You’ll sit alone for hours and get notes from six people who disagree. Short online video pays the most beginners now.
w|Edit for creators and small companies; assistant editor at a post house; student films into festivals
t|Take any two-minute clip of your friends talking and cut it to 30 seconds without losing the point.
l|blackmagic adobelearn
o|ace iatse
f|Offer one creator or club three short clips from a long video for a flat price.
m|Adding effects to hide a slow cut. Editing without a backup of the files.
q|Which program should I learn?|Premiere, because you get Adobe through UCSC, or DaVinci Resolve, which has a strong free version. The thinking carries over.|r/adobe
q|How do I get fast?|Learn 15 keyboard shortcuts this week and stop using the mouse for them.|
q|What do I show people?|Before and after. Put the raw minute beside your 20 seconds.|proof
q|Will AI take this?|It’s already doing rough cuts and captions. Taste, story and working with a nervous director are harder to replace, so build those.|
@screenwriter
d|Three pages before breakfast, most of them bad. Afternoon job. Evening: read someone else’s script and give notes as kindly as you can.
r|Almost nobody sells a first script. People get hired off samples, often as an assistant first.
w|Write samples and enter fellowships; work as an assistant on shows; write and make your own shorts
t|Read one real script of a film you know. Then write two pages where two people want different things and nobody says so.
l|scriptslug nofilmschool
o|wga blcklst
c|nicholl
f|Write for student films, games, or a local business video. Get paid on delivery of a draft and not “if it gets made.”
m|Entering 20 contests with a first draft. Paying for coverage again and again instead of rewriting.
q|What program do I use?|Any screenwriting program that handles the format, and some are free. Nobody cares which one if the page looks right.|
q|How long is a script?|A feature is often 90 to 110 pages, a short is under 15. One page is roughly a minute.|
q|Do I have to move to LA?|For TV writing it helps a lot, later. You can write the samples that get you there from your dorm.|
q|How do I find readers?|Trade scripts with two people in a film or writing class. Be specific and be kind, and they’ll do the same for you.|crew/film
@photographer
d|Shoot for two hours, edit for five. Email three people who owe you money. Update the website you’ve been avoiding.
r|There aren’t many full-time jobs. Most photographers work for themselves, and weddings, portraits and businesses pay more than art.
w|Events and portraits, then weddings; photojournalism through campus and local papers; product and brand work
t|Take 50 photos within one block. Keep one. Say out loud why that one.
l|adobelearn
o|nppa asmp
f|Graduation portraits in May and June. Set a price for a set time and a set number of edited photos.
m|Giving away all rights for “exposure.” Posting photos of strangers in hard moments.
q|Do I need a good camera?|Not to start. Borrow one free from the library and learn light with it.|r/dsc-cam
q|How do I price it?|Add up shooting, editing, travel and the taxes you’ll owe. Then decide the price for the whole job and say what’s included.|first1000
q|How do I get published?|Campus papers need photographers every week. That’s deadlines, captions and real assignments.|explore/clubs
q|Do I need permission to photograph people?|In public, usually not for news or art. For ads and anything commercial, get a signed release.|
@creator
d|Morning: answer comments for 20 minutes, then stop. Film four videos in one shirt. Edit two. Post one and go outside.
r|Income swings a lot month to month, and a platform can change overnight. Few people make a full living from it, so build a skill under it.
w|Post on one narrow topic until people know you for it; make videos for brands, which doesn’t need followers; use it to sell your own thing
t|Make one 30-second video that teaches something you know. Post it, and look at the second people left.
l|hubspot adobelearn
o|ftc
f|Make three sample videos for products you already own, then pitch small brands a flat price per video.
m|Hiding that something was paid for. The FTC expects a clear label.
q|What should I make videos about?|Something you could talk about for 50 posts. Narrow is good: dorm cooking on one burner beats “lifestyle.”|
q|How do I get paid with no followers?|Brands buy videos to use in their own ads. They’re hiring your filming and not your audience.|first1000
q|How often should I post?|As often as you can keep up for three months without hating it.|
q|What if people are mean?|Block early, don’t argue, and keep your dorm, schedule and family out of the frame.|talk
@host
d|Prep for three hours to talk for one. Read the guest’s book. Cut your questions from 20 to six. Edit it yourself that night.
r|Radio jobs are shrinking and podcasts mostly don’t pay. Hosts who also produce, edit and sell get hired.
w|College radio to local stations; your own podcast around one subject; live events, sports and streaming
t|Interview someone in your dorm for ten minutes. Ask only questions you don’t know the answer to.
l|nprtraining
o|nprtraining
f|Host a campus event, or edit someone else’s podcast for a fixed price per episode.
m|Talking over people. Starting a daily show you can’t keep up.
q|How do I get on air here?|KZSC trains students with no experience. Tour, volunteer hours, the intro course, then you pitch a show.|r/kzsc
q|I hate my voice. Is that a problem?|Nearly everyone does at first. Slow down, smile a little, and listen to three of your own tapes.|
q|What makes an interview good?|Curiosity and silence. Count to three after they finish. The best part often comes then.|
q|What goes on a demo?|Two minutes: a cold open, a live moment, a piece of an interview. Skip the music bed.|proof
@artistv
d|Studio from 9 to 1. Lunch. Two hours of email, photographing work, and a grant form. Back to the same corner of the painting.
r|Many artists teach, do commercial work, or keep a job. Sales are uneven for a long time.
w|Show in student, café and community spaces, then apply to residencies; public murals and commissions; illustration and design
t|Draw the same object ten times in ten minutes. The ninth one is usually the honest one.
l|drawabox
o|collegeart nea
c|cac
f|Sell small prints or take one commission with half paid up front.
m|Waiting for inspiration. Pricing so low that finishing it makes you resentful.
q|Do I need to be an art major?|No. Ask Art about classes open to others, and use the college studios, which are cheap.|r/pottery
q|How do I get a show?|Start with student galleries, cafés and First Friday downtown. Bring good photos of five finished pieces.|
q|How do I price my work?|Materials plus hours plus a bit, then check what artists at your stage charge nearby. Keep it consistent.|first1000
q|What’s an artist statement?|Two plain sentences on what you make and why. If your grandmother wouldn’t follow it, cut it.|
@animator
d|Morning: notes on yesterday’s shot. All day: three seconds of a character picking up a cup. End of day: the director says the cup should be heavier.
r|Studio jobs come in waves with layoffs between them. Games, motion design and teaching spread the risk.
w|A short reel into studios; motion graphics for companies; game animation through student games
t|Animate a bouncing ball in 24 drawings. Then make it look sad.
l|blender drawabox
o|animguild asifa
c|r:slug48
f|Make a ten-second animated logo or title for a student film or a club.
m|A three-minute reel. Thirty seconds of your best work wins.
q|2D or 3D?|Learn the basics of timing and weight in either one. Blender is free for both, so you can try 3D tonight without paying.|
q|Can I do this from UCSC?|Yes. Look at Art, Film and the game design classes, then team up with game students who need animation.|dream/gamedev
q|What do studios look for?|Clean movement and acting in a few short shots. They can teach you their software.|
q|How do I get feedback?|Post works in progress and ask one question: “Does the weight feel right?”|crew
@graphic
d|Two hours on one headline. A call where someone asks to make the logo bigger. Five versions, one good. Send the files named properly.
r|Jobs are tighter than they were, partly because of AI tools. Designers who can write, code a little or run a project do better.
w|In-house at a company or nonprofit; a studio; freelance with two or three steady clients
t|Redesign one ugly flyer on a campus board. Same words, one font, one color.
l|adobelearn figma
o|aiga
f|A poster or logo for a student group or café, flat price, two rounds of changes.
m|Making it pretty before you know what it’s supposed to get someone to do.
q|Do I need an art degree?|No. A portfolio of six real projects matters more. Say what the problem was and what changed.|proof
q|How do I get real projects?|Campus groups need posters constantly. Campus offices hire student designers too, so check Handshake for “design assistant.”|r/jobs
q|What do I learn first?|Type, spacing and contrast. Then the software.|
q|How do I handle bad feedback?|Ask “what isn’t working for you?” until you get a reason and not a solution.|
@ux
d|Watch three people fail to find a button. Redraw the screen. Argue for it in a meeting. Watch three more people, who find it.
r|Entry jobs have become hard to get since 2022. Showing research and some code helps you stand out.
w|Internships at tech companies; design for campus and nonprofit projects; move over from psychology, graphic design or coding
t|Ask one person to use the dining menu site while thinking aloud. Don’t help. Write down where they stop.
l|figma nng googlecerts
o|ixda nng
f|Test a local shop’s website with five people and sell them a two-page report.
m|Pretty screens with no story about who it was for.
q|What major is best for it?|Cognitive science, psychology, design, computer science and art all work. Your projects matter more than the name.|major
q|What goes in a portfolio?|Three projects. For each: the problem, what you saw people do, what you changed, what happened.|proof
q|Do I need to code?|You don’t have to. Knowing enough HTML and CSS to talk with engineers makes you easier to hire.|learn
q|How do I find users to test with?|Five classmates is enough for a first round. Most big problems show up that fast.|
@architect
d|Redraw the stairs because the code changed. A call with an engineer. A site visit in a hard hat. Model until 7.
r|It takes a professional degree, logged hours and exams before you can call yourself an architect. Plan on most of a decade.
w|A bachelor’s here, then a three-year master’s in architecture; transfer into a five-year program; related work like construction, planning or set design
t|Measure your room and draw it to scale on paper. Then move one wall and see what breaks.
l|sketchup mitocw
o|ncarb aia naab
f|Drafting or 3D models for a contractor or interior designer, paid by the drawing.
m|Picking a graduate program that isn’t accredited. Check the NAAB list first.
q|UCSC has no architecture major. Now what?|Plenty of people study something else first. A master’s for non-majors usually runs about three years.|gradschool
q|What do I need to apply?|A portfolio of creative work, letters and a statement. It doesn’t have to be buildings. Drawings, sculpture, photos and furniture count.|letters
q|What should I take here?|Drawing, art history, physics, calculus, environmental studies. Ask each program you like for its list.|major
q|How do I know I’d like it?|Spend a day at a local office. Email three and ask for an hour.|network
@fashion
d|Morning: pin a toile on a form. Noon: a fabric rep who doesn’t have the green. Afternoon: fix the sleeve, again. Night: photograph it before the light goes.
r|It’s a small field centered on New York and Los Angeles, and many starting jobs pay poorly. Technical skills like patternmaking hire more steadily.
w|Sell your own small line; assistant roles at a brand; costume for theater and film
t|Take apart one old shirt and lay the pieces flat. That’s a pattern.
l|adobelearn
o|cfda
f|Hemming and repairs. People pay for it every week, and it makes you good at sewing.
m|Ordering 200 pieces before ten people have bought one.
q|Where can I sew here?|Ask Theater Arts about the costume shop and check the makerspaces. A used machine costs less than one textbook.|r/slugworks
q|Do I need fashion school?|It helps for pattern work and contacts. A portfolio of three good looks can get you an assistant job without it.|proof
q|How do I get into costume design?|Student shows need help with costumes every quarter. It’s the fastest way to see your work on a body under lights.|dream/theater
q|How do I sell something safely?|Small preorder, real photos, clear sizes, and a date you can keep.|first1000
@stylist
d|Pull 30 looks from three stores, steam them, pin them, return 24 tomorrow. Spend the shoot on your knees fixing a hem.
r|You’ll assist for free or close to it early on, and you’re responsible for clothes that aren’t yours. Keep every receipt.
w|Assist a working stylist; style student shoots and music videos; personal styling and retail
t|Style one friend three ways from their own closet. Photograph each in the same spot.
l|r:movies adobelearn
o|cfda
f|A closet session: two hours, a fixed price, ten outfits photographed.
m|Buying clothes for a shoot with your own money and no written agreement.
q|How do I build a book?|Trade with a photographer, a model and a makeup artist. Everyone gets photos and nobody pays.|crew
q|Where do I get clothes?|Borrow from small designers and thrift shops. Offer credit and bring everything back clean.|
q|Do I need to live in LA?|For celebrity and editorial work, mostly yes. For brands, weddings and personal styling, no.|
q|What do I learn first?|Fit, steaming, pinning and returns. Taste matters after people trust you with the clothes.|
@model
d|Three castings across town, two minutes each. One job next week. Home to answer messages and check who’s real.
r|It’s one of the smallest jobs there is, and scams are common. Nobody honest charges you to be signed.
w|Local brands, student designers and photographers; an agency, which earns a share after you work; fitness, hands, hair and commercial work
t|Have a friend take ten plain photos by a window: face, side, full length, no filter. Those are called digitals.
l|r:photo
o|modelalliance
f|A paid shoot for a local shop, with the use of the photos written down.
m|Paying for a portfolio package. Going alone to a shoot with someone you can’t look up.
q|How do I check if an agency is real?|Look up its models, call the office number on its site, and bring someone to the meeting. If they ask for money first, leave.|first1000
q|What if I don’t look like a model?|Most paid work is regular people for regular brands. Height matters for runway and not much else.|
q|What should be in writing?|Date, hours, pay, where the photos can be used and for how long.|
q|How do I stay safe?|Tell someone where you are, meet in public first, and keep the right to stop at any moment.|help
@beauty
d|Six clients, back to back, on your feet. Sanitize, sweep, restock. Post two photos before dinner.
r|To cut hair or do skin care for pay in California you need a license, which takes set school hours and an exam.
w|Cosmetology, barber or esthetician school, then a chair; makeup for weddings, film and theater; your own product line, later
t|Do one friend’s makeup for daylight and for stage. Photograph both in the same light.
l|r:movies
o|barbercosmo
f|Makeup for a formal, a show or graduation photos. Ask what the state lets you do without a license first.
m|Skipping the patch test. Working on skin you should have sent to a doctor.
q|Should I leave college for this?|You don’t have to choose today. Some people finish the degree and go to beauty school part time. Work out both costs on paper.|comeback
q|What can I do without a license?|Rules change and differ by service. Check the California Board of Barbering and Cosmetology before you charge anyone.|
q|How do I get practice?|Theater and student film need makeup people every quarter.|crew/film
q|How do I keep clients?|Be on time, listen, take a photo, and message them six weeks later.|
@brand
d|Pack 14 orders. Answer someone whose hoodie is late. Sketch for 20 minutes. Check if you made money this week.
r|The usual way a small brand dies is money stuck in boxes of unsold shirts.
w|Small drops with preorders; markets and pop-ups; printing for other people, which pays while you build yours
t|Make one design and show it to ten strangers. Ask if they’d pay, and what they’d pay.
l|sba hubspot adobelearn
o|sba score
f|Presell 15 shirts, then print 15.
m|Using someone else’s logo or character. Ordering a big run because the price per shirt looked better.
q|How do I print without a shop?|A beginner screen kit works on a kitchen floor. Or use a local printer for small runs and keep the files.|build
q|Do I need an LLC?|Not to test an idea. In California you generally need a seller’s permit to sell goods, so look that up before your first market.|first1000
q|How do I name it?|Say it out loud, search it, and check the federal trademark database before you print it.|
q|How do I get people to care?|Show who it’s for and why it exists. Film yourself making it.|
@bball
d|Lift at 7. Class. Film at 2, practice 3 to 6, ice, homework on a bus. Add travel every other weekend.
r|Very few college players ever play professionally, and that’s true at every level. Play seriously and build the second plan now.
w|College team, club or intramurals; semi-pro and overseas leagues; stay in the game through coaching, training or media
t|Film one full run and watch only your feet.
l|r:gym
o|ncaa
f|Run a Saturday skills hour for kids. Check the insurance and the background check first.
m|Posting dunks and hiding the defense. Coaches look for the boring stuff.
@hoops
d|Shoot for 30 minutes before the regulars come. Play two games. Stretch for ten.
r|You’ll plateau. It usually takes a few months of one drill before anyone notices.
w|Open gym; intramurals; a small group with a coach
t|Make 50 form shots from close range before you take a single three.
l|r:gym
f|Referee intramurals. You get paid and you learn the game from the inside.
m|Only playing games and never practicing. Ankles you didn’t warm up.
q|Where do I find a run?|The gym at the same time three days in a row. By the third day someone will ask you to play.|r/gym
q|What do I fix first?|Shooting form if you can’t shoot, conditioning if you can. Nobody can guard anyone when they’re tired.|
q|How do I play with better people?|Defend hard, pass early, and don’t argue calls. People invite that player back.|
q|Is there a team I can join?|Ask about intramurals and sport clubs at the start of the quarter, when they fill.|explore/clubs
@swe
d|Stand-up at 9:30. Two hours reading code someone wrote in 2019. Fix a four-line bug. Review a teammate’s work. One hour of meetings that could’ve been a message.
r|Entry hiring is tighter than it was, and AI tools write a lot of first drafts. People who can test, explain and finish still get hired.
w|Internship to full time; open source or a project people use; IT or QA first and move over
t|Build a page that does one useful thing for you by tonight. Ugly is fine.
l|cs50 fcc odin mitocw
o|acm
c|gsoc devpost
f|Fix a club’s or shop’s website at a fixed price, with a list of what’s included.
m|Following tutorials for a year. Pasting code you can’t explain in an interview.
@aiml
d|Most of the morning: find out why 4% of the rows are blank. Afternoon: one chart that changes someone’s mind. End of day: admit the model got worse.
r|Many “AI” jobs want a master’s or real engineering skill. Data analyst is the more common first door.
w|Analyst roles with SQL; software engineering on data systems; graduate study and research
t|Download one public data set about Santa Cruz and answer one question with one chart.
l|kaggle fastai cs50 mitocw
o|acm
c|kaggle
f|Clean up and chart a small nonprofit’s spreadsheet for a flat price.
m|Showing only the model that worked. Say where it fails.
q|Do I need a PhD?|Only for research jobs at big labs. Most data and ML engineering jobs want a degree, strong code and projects.|major
q|Is the math as bad as people say?|You need linear algebra, probability and some calculus. You don’t need to love proofs. Start with the class that scares you least.|learn/data
q|My project is the same as everyone’s. Now what?|Use data about something you actually know, like surf, sneakers or bus times. Then write where your model gets it wrong.|build/research
q|How do I get into a lab here?|Read one professor’s newest paper, then ask one question about it. Offer a few hours a week.|cheat/research
@doctor
d|As a resident: rounds at 6, twelve patients, a family meeting, notes until 8. As a pre-med: lab, a two-hour shift at a clinic, and organic chemistry flashcards on the bus.
r|It’s four years of medical school plus at least three of residency, often with large debt. Most people who start as pre-med choose something else, and many are happier for it.
w|MD or DO after any major; PA or nurse practitioner, which take less time; public health or research
t|Ask to follow one clinician for a morning. Write down what they did that wasn’t medicine.
l|khan crashcourse
o|aamc aacom
f|Scribe, EMT or medical assistant work. It pays, and it counts as time with patients.
m|Joining ten clubs. One place for two years tells them more.
@lawyer
d|Read 60 pages. Write two. Call a client who’s scared. Argue for 11 minutes about a date. Write down what you did in six-minute blocks.
r|Law school usually costs a lot and pay splits in two: some jobs pay very well, and public interest pays much less.
w|Any major, then the LSAT or GRE and three years of school; paralegal first to see if you like it; policy or compliance without a law degree
t|Sit in the back of a county courtroom for a morning. It’s open to the public.
l|lawhub khan
o|lsac aba
f|Work at a law office front desk or as a paralegal assistant.
m|Going because you’re not sure what else to do.
q|What should I major in?|Anything you’ll get good grades in and can write about. There’s no required major.|major
q|When do I take the LSAT?|Many people take it the spring or summer before they apply. Practice for months, not weeks. Free practice comes first.|masters
q|How do I know I’d like it before I pay for it?|Work at a law office front desk, watch a day of court, and talk to two lawyers who do different kinds of work.|network
q|How do people pay for law school?|Scholarships from the school matter most, so apply early and to more than one. Ask each school what its graduates earn and owe.|money/pay
@startup
d|Six customer calls, and two were helpful. Fix the thing that broke. Do the books badly. Pitch someone who says “keep me posted,” which means no.
r|Most new companies don’t make it, and founders often earn nothing for a long time. Learn on a small one first.
w|Sell a service, then turn it into a product; join an early company and watch; student competitions and grants
t|Ask five people to describe the last time they had the problem you want to solve. Don’t mention your idea.
l|ycss sba coursera
o|ycss score sba
c|hult
f|Do it by hand for one customer and charge them.
m|Building for six months without a single user.
@free
d|Sunday, 20 minutes: look at last week’s spending, move $10 to savings, pay one bill. That’s most of it.
r|It’s slow and a bit dull, and some of it depends on things you don’t control, like family and rent.
w|Earn more with a skill; spend less on the two biggest things, housing and food; keep debt small and understood
t|Look up what you actually owe and the interest rate on it. Write both on one piece of paper.
l|khan cfpb moneysmart
o|cfpb irs
f|Sell something you don’t use, this week.
m|Buying crypto or a course before you have one month of rent saved.
q|What order do I do things in?|A small cushion first, then high-interest debt, then more savings, then investing.|money
q|How do I build credit?|One card, one small bill on it, paid in full each month. Don’t carry a balance to “help” your score. It doesn’t.|money
q|Do I have to file taxes?|It depends on how much you earned and how. Free tax help exists, including VITA sites.|first1000
q|I send money home. How do I save too?|Pick a number for each, even $10, and move it on payday before anything else.|talk
@world
d|Move chairs. Write a grant paragraph. Drive someone to an appointment. Sit through a board meeting. Say thank you 15 times.
r|Pay is modest and burnout is real. The best people last because they take breaks and share the work.
w|Direct service such as AmeriCorps; policy and government; funding and running programs
t|Show up for one shift somewhere that already exists, and ask the person in charge what they can never get done.
l|coursera grantspace
o|idealist americorps peacecorps
c|truman
f|Paid community fellowships and work-study jobs at nonprofits.
m|Starting a new group before asking who’s been doing it for 20 years.
q|How do I pick a cause?|Pick the one you already get angry about. Then find the people nearby who’ve been at it longest.|explore/clubs
q|Can I make a living at this?|Yes, with skills organizations pay for: grants, data, accounting, languages, running projects.|gameplan
q|What about going abroad?|Do a year here first. Then look at Peace Corps or a fellowship, where someone else has checked the program.|dream/abroad
q|How do I not burn out?|Set hours and keep one day off. Tell someone when it gets heavy.|talk
@teacher
d|At school by 7:30. Five classes, 150 names. Lunch in six minutes. A kid finally gets fractions. Grade until 5.
r|The first year is hard for nearly everyone. Pay varies a lot by district and there are real shortages in math, science and special education.
w|A credential program after your degree; an intern credential, where you teach while you finish; tutoring, subbing or teaching abroad first
t|Explain one idea from class to someone in two minutes, then have them explain it back.
l|khan ctc coursera
o|ctc cateach
f|Tutor. Campus tutoring jobs pay and train you.
m|Talking for the whole lesson.
q|What do I need to teach in California?|A bachelor’s, a credential program, and state requirements. The state’s teacher career site lists them, and some financial help.|gradschool
q|Can I try it while I’m here?|Yes. Look at CalTeach for math and science, Education classes, and after-school programs.|major
q|What if I’m shy?|Plenty of good teachers are. You get used to one class at a time, and routines help.|dream/confident
q|How do I get letters?|Tutor the same class for two quarters and the professor will have something to write.|letters
@therapist
d|Five sessions of 50 minutes. Notes after each. Lunch alone on purpose. One call with a supervisor about the hard one.
r|You need a master’s and then thousands of supervised hours before you practice on your own. It’s years of modest pay first.
w|Marriage and family therapist or clinical counselor; clinical social worker; psychologist, which takes a doctorate
t|Have one conversation today where you only ask and repeat back. Don’t fix anything.
l|crashcourse coursera
o|bbs apa nasw
f|Paid peer educator, residential counselor or crisis line jobs. Ask how they train and supervise you.
m|Becoming everyone’s therapist at home.
q|Which degree should I get?|LMFT and LPCC are two to three year master’s degrees. An MSW also opens hospitals and agencies. A PhD or PsyD is for testing, research and teaching.|gradschool
q|Do I have to major in psychology?|No, though many programs want a few psychology classes. Check three programs before you plan around it.|major
q|How do I get experience?|Peer programs, crisis lines, after-school jobs, shelters. Steady hours matter.|explore/clubs
q|What if my own stuff comes up?|It will. Good programs expect it, and lots of therapists see one themselves.|talk
@gamedev
d|Play yesterday’s build and hate it. Cut a feature you love. Fix a door that opens the wrong way. Watch a stranger get stuck and say nothing.
r|Studios have had many layoffs, and crunch still happens. Skills that also work outside games make you safer.
w|A small finished game and a portfolio; QA or tools work into a studio; make your own and release it
t|Change one rule in a board game you own and play it with two people.
l|unity godot gmtk blender
o|igda gdc
c|ggj itch
f|Sell a tiny game, an asset pack or a tool online, or do contract work on someone’s game.
m|An open-world game as your first project.
q|Do I have to code?|Somebody does. Artists, writers, sound people and designers all work on games, and you can find a partner here.|crew
q|Which engine?|Unity or Godot are both fine to start, and both have free versions. Pick one and stay for a whole project.|learn
q|How do I show my work here?|The UCSC Games Showcase, usually in spring, and game jams all year.|r/gamelab
q|What’s in a good portfolio?|Three small things people can play in a browser, with one line on what you did.|proof
@writer
d|Write 800 words before looking at the news. Cut 300 after lunch. Pitch two editors. Do the job that pays.
r|Most authors don’t live on books alone. Steady pay comes from editing, marketing, grants, tech writing and teaching.
w|Publish small and often; write for a company or nonprofit; an agent and a book, usually years in
t|Describe the last argument you had without saying who was right.
l|owl coursera
o|authorsguild pw
c|pw
f|Edit a grant or a website for a local nonprofit, priced per page.
m|Talking about the book. Paying to be published.
@scientist
d|Check if the cells are alive. Redo Tuesday’s experiment. Read two papers, understand one. Explain your graph to people who poke holes in it kindly.
r|Most experiments fail. A PhD takes five years or more, and professor jobs are few, so most scientists work in industry or government.
w|Lab technician after a bachelor’s; PhD, which is usually paid in the sciences; science jobs in policy, writing, teaching or data
t|Read one paper from a UCSC lab. Only the figures. Write one question.
l|mitocw coursera khan
o|nsfreu aaas
c|nsfreu goldwater pathways
f|A paid lab assistant job or a summer research program with a stipend.
m|Waiting for good grades before asking a lab.
q|How do I get into a lab with no experience?|Email three professors a short note that mentions one thing from a paper. Say your hours. Follow up in a week.|say/research
q|Do I get paid?|Sometimes. Others give credit. Ask plainly before you start, because unpaid hours cost some people more than others.|r/stemdiv
q|What if I break something?|You will. Say so right away. Labs care about honesty much more than one beaker.|
q|Do I have to get a PhD?|No. Plenty of lab, biotech and agency jobs hire with a bachelor’s. Work a year or two before you decide.|gradschool
@engineer
d|Measure the part that doesn’t fit. Redraw it. Call the shop. Test it until it breaks, then write down how.
r|It’s heavy math for two years before it gets fun. Some jobs want an ABET-accredited degree and a license later.
w|Internship to full time; technician work while you study; a master’s in the specialty you like
t|Take something broken apart and write down what each piece was for.
l|mitocw fusion arduino khan
o|nsbe shpe swe_org ieee
c|nasa
f|3D print, solder or repair things for people on campus at a set price.
m|Designing forever in CAD without cutting anything.
q|Which kind of engineering does UCSC have?|Check the Baskin Engineering list: computer, electrical, robotics, biomolecular and more. If you want civil or mechanical, ask an adviser about transfer or a related master’s.|major
q|Where can I build things?|Slugworks and the DSI makerspace. Do the training in week two before it fills.|r/slugworks
q|How do I get on a project team?|Show up to two build nights and do the boring job well.|explore/clubs
q|What if I’m failing calculus?|A lot of engineers did. Get tutoring this week and talk to your adviser before the drop deadline.|dream/gpa
@finance
d|In at 7 for the market open. Update a model. Explain a drop to someone who’s upset. Read until 6. In banking, it’s closer to midnight.
r|The famous banks recruit a year or more ahead and mostly from certain schools. Corporate finance, accounting and local banks are wider doors.
w|Corporate finance analyst; banking or investing through early recruiting; credit unions, accounting, then move
t|Read one page of one company’s annual report and find how it makes money.
l|investopedia sec khan damodaran
o|cfa seo
c|cfa
f|Do bookkeeping for a student group or small shop.
m|Trading with rent money. Calling a lucky month skill.
q|Do I need a finance major?|No. Economics, math and business economics all work. Learn accounting and spreadsheets on your own.|major
q|When do I apply?|Very early. Big bank internships can open more than a year ahead, so check in your first and second year.|ahead
q|How do I get in without connections?|Diversity and early-insight programs, UCSC alumni, and a good one-page stock pitch.|network
q|What license do I need?|Some jobs sponsor you for securities exams after they hire you. You don’t need to buy those now.|
@leader
d|Breakfast with a group that’s mad at you. Two hours on one paragraph. A vote you lose by one. Return 12 calls.
r|It’s public, it’s slow, and the pay at local level is often small or nothing. You need a job that bends.
w|Staff or intern for an elected official; student government to local boards; organizing around one issue
t|Go to one city council meeting, in person or online, and stay for public comment.
l|khan coursera
o|runforsomething caladvocates
c|truman r:ucdc caladvocates
f|Paid campaign, legislative or student government positions.
m|Having opinions on everything and a plan for nothing.
q|Do I have to be a politics major?|No. Know one subject very well. People remember the person who understands housing or water.|major
q|How do I get to D.C. or Sacramento?|UCDC and UC’s Sacramento program let you intern while you earn credit, and aid can apply.|r/ucdc
q|How do I get better at speaking?|Two minutes of public comment, written down, this month.|dream/confident
q|What if I lose?|Most people in office lost something first. Thank the people who helped and ask what they’d do differently.|comeback
@chef
d|In at 1. Chop until 4. Family meal. Doors at 5:30. Burn your arm, keep moving. Scrub down at 11.
r|Hours are nights, weekends and holidays, and starting pay is low. Small food businesses run on thin margins.
w|Dishwasher to prep to line; culinary school, if the debt makes sense; catering, pop-ups, food trucks or cottage food
t|Cook the same egg five times and change one thing each time.
l|servsafe
o|worldchefs
f|Cook one dinner for eight and charge for ingredients plus your time. Look up the cottage food rules before you sell packaged food.
m|Opening a place before working in one.
q|Do I need culinary school?|No. Lots of chefs learned on the line. If you go, compare the cost to a year of paid kitchen work.|
q|How do I get hired with no experience?|Walk in between 2 and 4 on a weekday. Ask for a trial shift. Wear closed shoes.|r/jobs
q|Can I cook in the dorms?|Shared kitchens exist, and rules differ by building. Start with one pan and ask your RA.|
q|Can I sell food from home?|California allows some low-risk foods from home kitchens with a county permit. Ask the county health office first.|first1000
@intern
d|Monday: make one list of ten places. Tuesday and Wednesday: two good applications. Thursday: message one person. Friday: update the list and stop thinking about it.
r|Most applications get silence. A 5% reply rate is ordinary, so don’t read it as a grade on you.
w|Handshake and company sites; people you’ve met; professors, labs and campus offices
t|Send one application today that you’ve actually fixed for that job.
l|googlecerts cs50
o|handshake ssascholars
c|ssascholars mlt nsfreu
f|A paid campus job in the office closest to your field.
m|Sending 100 identical resumes. Waiting until spring.
q|When do I start?|Big companies open in late summer and fall for the next summer. Smaller ones and nonprofits hire in winter and spring.|radar
q|What if I have no experience?|Class projects, clubs, jobs and taking care of family all show something. Write what you did and what changed.|proof
q|Should I take an unpaid one?|Only if you can afford it and you’re learning. Ask about credit, travel money and a summer grant first.|money/finder
q|How do I follow up?|One short message after a week, one more after two. Then move on.|say
@job
d|One hour each morning: two applications, one message, one note on what you learned. Then go outside.
r|Looking can take three to six months. Many first jobs aren’t the dream one.
w|Turn an internship or campus job into full time; people who can refer you; contract or temp work that gets you in
t|Ask one person with a job you want how they got the one before it.
l|googlecerts onet
o|handshake onet caljobs
f|Temp or contract work while you look.
m|Only applying online. Saying yes before you’ve seen the offer in writing.
q|When should I start?|The fall before you graduate for big companies. Two to three months ahead for most others.|radar
q|How do I negotiate?|“Thank you. Based on what I’m seeing for this role, could you do ___?” Then wait.|say
q|What do I need on the first day?|ID papers, a bank account, and your offer letter. Ask about health insurance start dates.|life/after
q|What if I graduate with nothing lined up?|You’re in big company. Get steady income first and keep looking an hour a day.|comeback
@grad
d|Morning in the lab or archive. Teach a section at 2. Read until dinner. Wonder if you’re smart enough, like everyone else in the room.
r|Master’s degrees often cost money. Research PhDs usually pay you, modestly. It can be lonely.
w|PhD straight after UCSC; work two years first; a master’s to change direction
t|Find three professors whose work you’d read for fun. Write one sentence on each.
l|owl coursera
o|nsfgrfp cgs
c|nsfgrfp fulbright
f|Paid research or tutoring, which also gets you letters.
m|Borrowing for a PhD. Applying to ten schools for the name.
q|Do I need research experience?|For a PhD, nearly always. Two quarters with one person is a good start.|say/research
q|Who writes my letters?|Professors who’ve seen your work. Ask two months ahead and hand them everything.|letters
q|How do I pay for applications?|Ask every program for a fee waiver. Many say yes.|gradschool
q|What if my GPA is under 3.0?|Some programs have a cutoff and some look at the trend. Email and ask before you pay.|comeback
@transfer
d|Tuesday: check which units move. Wednesday: email an adviser there. Thursday: keep up with the classes you’re in, because those grades count.
r|You can lose units, time and friends. UC to UC takes an application like everyone else’s.
w|Apply to another UC or CSU; a private school with its own rules; change major or take a leave instead
t|Write the three reasons you want to leave. Circle any that would follow you.
l|assist
o|assist
f|A job you can keep through a move, like tutoring online.
m|Stopping work in your classes once you decide.
q|When’s the deadline?|UC fall applications are usually due at the end of November, with a few changes year to year. Check the UC site.|radar
q|Will my units count?|ASSIST covers community college classes. For UC to UC, ask the new campus in writing.|first/adviser
q|Will my aid move with me?|Federal aid can, but you have to add the new school to your FAFSA. Grants from UCSC don’t follow you.|r/fafsa
q|What if I’m only lonely?|That’s a real reason to be unhappy. Try two things here first, so you know.|belong
@gpa
d|Twenty minutes after each class: close the notes and write what you remember. Sunday: one practice test, timed.
r|Raising a GPA gets slower the more units you have. Aim for the next class and not the average.
w|Change how you study; change the load; repeat a class you didn’t pass
t|Pick your worst topic, do five problems cold, and bring the two you missed to office hours.
l|khan learning mitocw
f|Once you’re good at a class, tutor it. It pays and it locks it in.
m|Rereading and highlighting. It feels like studying and does little.
q|What works best?|Testing yourself, spread over days. Painful and short beats comfortable and long.|getahead
q|Should I drop it?|See an adviser before the deadline. Ask how it changes your aid and your units.|money/dates
q|How do I use office hours?|Bring one problem you tried and say where you got stuck.|first/office-hours
q|I read and nothing sticks.|That can be sleep, stress, or something like ADHD. You can ask about support without a diagnosis.|help
@major
d|Sit in on a class at 10. Coffee with a senior at noon. Write down which hour went fast.
r|Your major matters a lot for a few jobs, like engineering and nursing, and less than you think for the rest.
w|Keep the one you have and add skills; switch before the unit cap hurts; two majors or a minor if it still fits
t|Open the catalog and circle five classes you’d take for free.
l|onet coursera
o|onet
f|A campus job in a department you’re curious about.
m|Picking for your parents, or only against them.
q|What if I pick wrong?|Lots of people change. The cost is mostly time, so check requirements before you switch.|major
q|How do I tell my family?|Show them where people with that major work, with numbers. Worry is usually about money.|say
q|Is it too late to change?|Ask an adviser for two plans on paper: one that changes and one that stays.|first/adviser
q|What if I like everything?|Pick the one with the most doors you’d walk through, and keep the others as classes and clubs.|dream
@friends
d|Say hi to the same person in the same seat. Go to the thing for 40 minutes. Text them one line that night.
r|It takes longer than anyone admits. First year, most people think everyone else already has friends.
w|Be a regular somewhere; do a project together; invite people to small things
t|Ask one person in class if they want to study Thursday at 4.
l|r:gx
f|Campus jobs are one of the easiest ways to meet people, and you get paid.
m|Waiting to be invited. Going once.
q|What do I say?|“Have you been here before?” is enough. Then ask one thing about the answer.|say
q|I commute. How do I meet anyone?|Pick one day to stay late every week, same place, same time.|friends
q|What if they say no?|They’re usually busy. Ask once more, then try someone else.|
q|I’m lonely and it’s getting heavy.|Tell someone today. It’s common and you don’t have to fix it alone.|talk
@healthy
d|Bed at the same time. Walk to class. Three gym days. Eat something before noon.
r|You’ll miss weeks. Starting again is the skill.
w|Classes, which are easy to walk into; a simple plan you do alone; a team, where people notice if you’re gone
t|Put on shoes and walk for ten minutes after you read this.
l|r:gx r:gym
f|Lifeguard, gym desk or fitness instructor jobs on campus.
m|Starting with six days a week. Copying a stranger’s plan.
q|I’ve never been to the gym. What do I do?|Go at a quiet hour and ask the desk to show you around. Three machines, three sets, leave.|r/gym
q|What’s free?|Many group classes and the trails out your door.|r/gx
q|How do I eat well with no money?|CalFresh, the pantries, and a short list of meals you repeat.|r/calfresh
q|What if food or exercise is taking over my head?|Please talk to someone at Student Health or CAPS. They hear this a lot and they won’t judge you.|help
@abroad
d|Get lost on the way to class. Order lunch wrong. Understand one joke. Call home at a strange hour.
r|The first three weeks can be lonely. It can cost the same as a quarter here, or much more, depending on where.
w|UCEAP programs, which count as UC credit; faculty-led and summer programs; a job, teaching or fellowship after you graduate
t|Pick one city. Look up its rent, one class you’d take and the application date.
l|languagetransfer statedept
o|uceap gilman fulbright
c|gilman fulbright bluebook
f|Ask about working while abroad before you plan on it. Many student visas limit it.
m|Going where all your friends go and only meeting them.
q|How do I pay?|Your UC aid usually goes with you to UCEAP. Add Gilman if you have a Pell Grant.|r/gilman
q|Will I graduate late?|Not if you plan the classes first. Bring two options to your adviser.|first/adviser
q|I can’t speak the language.|Lots of programs teach in English. Learn 50 words before you land anyway.|learn
q|I’ve never left the country.|Start with the passport, since it can take weeks. Then the health and safety page for that place.|search/passport grant
@early
d|Sunday: check the one-page plan. Once a quarter: see an adviser. Once a year: look at summer.
r|You might give up a quarter abroad, a second major, or sleep. Finishing a quarter early saves real money and nobody will ask why you took four years.
w|AP and community college units; summer classes; heavier quarters only when your grades are steady
t|Pull your progress report and count what’s left.
l|assist
o|assist
f|The rent and fees you don’t pay for one less quarter.
m|Taking 22 units and failing one class.
q|How many units can I take?|There’s a limit before you need permission. Ask your college before you enroll.|first/adviser
q|Do community college classes count?|Many do. Check ASSIST and get it confirmed in writing first.|first/adviser
q|Does summer aid exist?|Sometimes, and it’s different from the year. Ask Financial Aid early in spring.|r/fafsa
q|Is it worth it?|If money’s tight, often yes. If you still need an internship summer, maybe not.|ahead
@lost
d|Try one thing for an hour. Write one line about it. Do that again next week.
r|Most people are guessing. The ones who look sure change their minds too.
w|Try small things quickly; talk to people whose days you’d want; get steady work and give it time
t|List five things you did this year that made time go fast. Circle the two you’d do again tomorrow.
l|onet coursera learning
o|onet
f|Any steady part-time job. It gives you people, money and a reason to leave the room.
m|Trying to think your way to an answer with no new information.
q|How do I pick?|You don’t need a life. You need a next three months. Pick the thing you’d regret not trying.|possible
q|What if I’m behind?|Behind who? People start over at 25, 30, 45. You’ve got time to try something on.|comeback
q|What if nothing interests me?|That can be tiredness or something heavier, like depression. It’s worth saying out loud to someone.|talk
q|Who can I talk to about it?|Career coaches are free and see this every day. So are people one year ahead of you.|r/careertools
@journalist
d|Two calls before 9. A meeting that runs long. Write it in 50 minutes. An editor cuts your favorite line. Fix a name you almost got wrong.
r|Newspaper jobs keep shrinking and starting pay is low. Reporters who can also do audio, data or video have more doors.
w|Campus and local papers, then internships; a beat you know better than anyone; radio, podcasts and newsletters
t|Go to one public meeting and write four sentences: what happened, who’s affected, who disagrees, what’s next.
l|nprtraining poynter owl
o|spj nahj nabj aaja
f|Freelance a local story. Ask the rate and the deadline before you write.
m|Getting the quote right and the name wrong.
q|Do I need a journalism degree?|No. You need clips. Campus outlets will give you an assignment this week.|explore/clubs
q|How do I find stories?|Ask a custodian, a bus driver and a professor what changed this year.|
q|How do I get someone to talk to me?|Say who you are, what it’s for, and how long it takes. Be okay with no.|say
q|What about my safety?|Tell your editor where you are, and never go alone to something tense.|help
@coach
d|Plan at lunch. Practice at 4. Talk to the kid who didn’t play. Email one parent. Watch film until your eyes hurt.
r|College jobs mean moving often and weekends gone. Youth and high school coaching usually sits beside another job.
w|Assistant at a school or club; student manager on a college team; teaching plus coaching
t|Run one 15-minute drill for three friends. See who stops listening and when.
l|nfhs
o|nfhs nabc
f|Youth leagues hire every season. Expect a background check and first-aid training.
m|Yelling the answer. Talking longer than they can stand still.
q|I didn’t play in college. Can I coach?|Yes. Plenty didn’t. Start as a volunteer assistant and take the notes nobody wants to take.|
q|How do I get on a college staff?|Ask about student manager or video jobs. Be there every day for a season.|r/jobs
q|What certifications do I need?|First aid, CPR, and whatever your league or state asks. High schools list it for you.|
q|Which classes help?|Psychology, education, anatomy if you can get it, and writing.|major
@sportsbiz
d|Tickets didn’t scan, so you’re at the gate. Sponsor lunch. Game at 7. Sweep up at 10 with the boss, who started the same way.
r|Lots of people want in, so entry pay is low and games are on nights and weekends.
w|Game-day and ticket sales jobs; analytics with real projects; media, marketing or law, then sports
t|Go to a game and watch everything except the game.
l|kaggle googlecerts coursera
o|ncaa
c|kaggle
f|Work game nights, for the Warriors downtown or on campus, if they’re hiring.
m|Saying “I love sports” in the interview. Say what you can do.
q|How do I get a foot in?|Sell tickets or work events. It’s the door most people used.|r/jobs
q|What about analytics?|Learn SQL and Python, pick one question about one sport, and publish the answer.|dream/aiml
q|Where do I get experience here?|OPERS runs athletics and intramurals with student staff. Ask in week one.|r/jobs
q|Do I need a sports management degree?|No. Sales, statistics, writing and video get hired from any major.|major
@referee
d|Two youth games Saturday morning, one adult league at night. Someone’s dad has opinions. You sleep fine.
r|You’ll get yelled at. Most officials do it part time next to another job.
w|Intramurals, then youth and high school through a local association; college and pro camps later
t|Watch five minutes of a game and only watch the referee’s feet.
l|nfhs
o|naso nfhs
f|Campus intramurals pay students to officiate and teach you the rules.
m|Explaining every call. Hustle and be in position.
q|How do I start?|Ask OPERS about intramural official jobs, then look up the local association for your sport.|r/jobs
q|What do I need to buy?|A whistle, a shirt and shoes you can run in. Borrow first.|
q|How do I handle angry people?|Short answer, calm voice, walk away. You have the whistle.|
q|Can it be a career?|For a few, yes, through camps and years of games. For most it’s a good second income.|
@trainer
d|Client at 6 a.m., another at 7, gap until noon, four more after work. Write programs in the gap.
r|Your day splits around other people’s jobs. Income depends on keeping clients, not finding them.
w|Certification and a gym floor job; group classes; a degree toward physical therapy or strength coaching
t|Teach a friend one squat using three words.
l|r:gx khan
o|nsca ace_fit acsm
f|Campus fitness jobs, or one friend at a fair price for eight sessions.
m|Training everyone the way you train yourself. Giving diet plans you’re not licensed to give.
q|Which certification?|Look for one accredited by NCCA. ACE, NSCA, ACSM and NASM are well known. Compare the cost and the exam.|
q|Can I do it on campus?|Ask at the gym about instructor training and student jobs.|r/gx
q|Do I need insurance?|If you train people on your own, yes. Ask the gym what theirs covers.|first1000
q|How do I get clients?|Remember names, show up early, and get one person a real result.|proof
@esports
d|Scrims from 2 to 8. An hour of film on the last loss. Sleep late. If you’re staff: bracket, sound check, one angry captain.
r|Pro careers are short and rare. Most jobs are in events, production, marketing and coaching.
w|College team to amateur leagues; run tournaments; casting, video or team operations
t|Record one match and write down three decisions you’d change. Skip the mechanics.
l|r:gamelab
o|nace
f|Run a campus tournament with a small entry fee and a clear prize. Check the game’s license rules.
m|Ten hours a day and a falling GPA, with no video or event work to show.
q|Is there a team here?|Ask the esports and gaming groups at the start of the quarter. The activities office has the current list.|explore/clubs
q|How do I get into casting?|Cast your friends’ matches, cut 60 seconds of your best call, and send it to small tournaments.|dream/host
q|Can I get a scholarship?|Some schools offer them for esports. I couldn’t find one at UCSC, so ask the team.|money/finder
q|What skills carry over?|Live production, editing, event planning and community management all get hired outside games.|dream/events
@pm
d|Nine meetings, two useful. Say no to a good idea. Write one clear page so six people can stop guessing. Learn the launch moved.
r|Few people get this as a first job. Most come from engineering, design, support or operations.
w|Associate product manager programs, which are competitive; another role at the company first; launch your own small thing
t|Pick an app you use. Write what you’d remove and who would be upset.
l|googlecerts coursera nng
o|pmi
f|Run a club’s website, event or launch from start to finish and write it up.
m|Being the ideas person. The job is deciding and following through.
q|Do I need to code?|It helps to understand how software gets built. One project in code is enough to start.|dream/swe
q|What do interviews ask?|How you’d improve something, how you’d measure it, and a time people disagreed.|r/careertools
q|What should I major in?|Anything that teaches you to write, count and talk to people.|major
q|How do I get experience?|Lead a class project like a product. Talk to users, set a date, ship it.|build
@cyber
d|Check alerts. Most are nothing. One is someone logging in from two countries. Write it up so a tired person can follow it.
r|“Entry level” often still asks for experience. Help desk, IT and network jobs are common first steps.
w|IT support, then security; software engineering with a security focus; government programs that pay for school in return for service
t|Turn on two-factor for every account you own and read one real breach report.
l|picoctf hackthebox cs50 tryhackme
o|owasp sans
c|picoctf cybercorps nccdc
f|Help a small business set up backups, passwords and two-factor. Get written permission before touching anything.
m|Testing a system you don’t own. That can be a crime, even if you meant well.
q|How do I practice legally?|Capture the flag games and practice labs are built for it.|learn
q|Which certification?|Security+ is a common first one. Do practice labs first, and buy it only if jobs you want ask for it.|
q|Does UCSC have classes?|Look at Computer Science and Engineering for security and networks, and check what’s needed first.|major
q|Will a mistake in my past stop me?|Some jobs need a clearance or background check. Be honest, because lying is usually the bigger problem.|
@astronaut
d|Engineer: two weeks on a bracket the size of your hand. Scientist: a proposal for six hours on a telescope. Astronaut: mostly meetings and training.
r|NASA picks a few people from thousands every few years. Space work has far more jobs on the ground.
w|Engineering at a space company or NASA center; astronomy or planetary science with a PhD; pilot or military test paths
t|Go outside on a clear night and find the space station with NASA’s spotting site.
l|nasa_learn mitocw khan
o|nasa aas
c|nasa nsfreu
f|Observatory or planetarium jobs and physics tutoring.
m|Only applying to NASA. Many employers in space require U.S. citizenship or a green card, so check early.
q|What does UCSC have for this?|Astronomy and physics are strong here, and UC runs Lick Observatory from this campus.|explore/clubs
q|What does NASA ask for?|For astronauts: U.S. citizenship, a master’s in a STEM field or a few equals, and work or flight hours. Read the current notice.|
q|How do I get a NASA internship?|They post by term on their internship site. U.S. citizenship is usually required.|radar
q|I’m not an engineer.|Space hires writers, lawyers, accountants, artists and doctors too.|major
@pilot
d|Up at 4. Check weather and fuel. Three short flights. Sleep in a hotel near a highway.
r|Training can cost as much as a degree, and medical rules can end a career. Get the medical exam before you spend real money.
w|Civilian flight school and building hours as an instructor; the military, which pays for training; airline cadet programs
t|Book one discovery flight. They let you hold the controls.
l|faa
o|faa aopa obap wai
c|aopa
f|Airport ramp or front desk work, which sometimes comes with cheaper flying.
m|Paying a flight school the whole price up front.
q|What do I need to fly for an airline?|In the U.S., an airline transport certificate, which usually takes 1,500 hours. Some degree and military routes allow fewer.|
q|What about my eyes or a health condition?|Glasses are usually fine. Ask an aviation medical examiner before you apply for the certificate.|
q|Does my major matter?|Not much. Airlines look at hours, record and your medical.|major
q|How do people pay?|Scholarships, instructing while you build hours, the military, and loans. Compare them carefully.|money/finder
@nurse
d|Twelve hours on your feet. Four patients. Two IVs, one scared son, one joke that helped. Chart everything.
r|UCSC has no nursing degree, so there’s a second step. Shifts include nights and holidays.
w|An accelerated bachelor’s or entry-level master’s after UCSC; a community college nursing program; transfer to a nursing school
t|Ask a nurse what their last shift was really like.
l|khan crashcourse
o|rnboard nsna ncsbn
c|hrsa
f|Nursing assistant or medical assistant work. Short training, steady shifts.
m|Taking science classes without checking which ones nursing schools accept and how recent they have to be.
q|What do I take here?|Anatomy, physiology, microbiology, chemistry and statistics are common. Check three nursing schools’ lists.|major
q|How long does it take after UCSC?|Accelerated programs are often 12 to 24 months. Then the NCLEX exam and a state license.|gradschool
q|How do I know I can handle it?|Work as a nursing assistant for a few months. You’ll know.|r/jobs
q|How do I pay?|Look at HRSA’s nurse programs, which trade help with school for work in places that need nurses.|money/finder
@healthpro
d|Pharmacist: 200 prescriptions and one that could’ve hurt someone. Dentist: nine mouths. Dietitian: one person who finally ate breakfast.
r|Each one has its own school, test and license, and some carry heavy debt.
w|Dental, pharmacy or optometry school; a master’s for dietetics or PA; shorter programs like hygiene, imaging or lab tech
t|Pick two of these jobs and shadow each for a morning.
l|khan onet
o|explorehealth adea aacp paea
c|hrsa
f|Pharmacy technician, dental assistant or front desk jobs.
m|Choosing by salary without looking at the cost of school.
q|How do I choose between them?|Compare years, cost, and what you’d do at 10 a.m. on a Tuesday.|possible
q|Do I need the same classes as pre-med?|Mostly, with differences. Make one table from three programs’ websites.|major
q|How do I find someone to shadow?|Your own dentist or pharmacist is the easiest yes.|network
q|My science grades are rough.|Look at the trend, retake what matters, and ask programs directly.|comeback
@rehab
d|A 70-year-old climbs four steps and cries. A runner won’t rest. Write notes. Do it again at 2.
r|Physical therapy is a three-year doctorate. Assistants finish in about two years and earn less.
w|DPT, or a master’s or doctorate in occupational therapy; PT or OT assistant; athletic training
t|Ask a clinic if you can observe for two hours.
l|khan crashcourse
o|apta aota nata
f|Rehab aide jobs at a clinic or hospital.
m|Counting hours from only one kind of clinic.
q|PT or OT?|PT is mostly movement and strength. OT is getting people back to dressing, cooking and working.|
q|How many hours do I need?|It varies a lot by program. Track every one with a date and a signature.|gradschool
q|Which major?|Biology, psychology, or anything with anatomy, physiology, physics and statistics.|major
q|Is the debt worth it?|Put the program’s cost next to what local clinics pay, and look for public schools.|money
@firstresp
d|A quiet morning washing the truck. A fall, a fire alarm, a real one at 3 a.m. Then breakfast with people you trust.
r|The nights and the calls stay with you. Departments test for fitness and check your background.
w|EMT class, then an ambulance; fire academy; wildland fire seasons in summer
t|Take a free hands-only CPR class this month.
l|cprx fema
o|nremt calfire
c|calfire
f|EMT work, campus community service officer jobs, or event medical.
m|Chasing the adrenaline and skipping the gym and the sleep.
q|How do I become an EMT?|A course of a few months, often at a community college, then the national exam and a county card.|r/jobs
q|Do I need a degree?|Usually not to start. It helps for promotion.|major
q|How do I get fit enough?|Look up the candidate physical test and train for that, especially stairs with weight.|r/gym
q|How do people cope?|Good crews talk. Use the counseling they offer, early.|talk
@pubhealth
d|A spreadsheet of who got sick. A call to a school. A flyer that has to work in three languages. Nobody notices when it goes well.
r|Money comes and goes with politics. Many better-paid jobs want a master’s.
w|County health or nonprofit work after a bachelor’s; a master’s in public health; data, policy or nursing into the field
t|Read your county’s latest health report and find the one number that bothers you.
l|cdc coursera khan
o|apha cdc
c|cdc
f|Paid health educator jobs, including campus peer health programs.
m|Telling people what to do before asking why they don’t.
q|Do I need an MPH?|Not to start. Work a year or two, then decide, and look for an employer who helps pay.|gradschool
q|What should I study?|Global and community health, biology, statistics, sociology or Spanish all fit.|major
q|How do I get experience here?|Peer health education on campus and county programs take students.|explore/clubs
q|What skill gets me hired?|Being able to clean data and explain it to a neighbor.|learn
@medres
d|Feed cells, label tubes, run a gel, get a blurry answer. Lab meeting: someone asks the question you hoped they wouldn’t.
r|Grants decide a lot. New treatments take a decade or more, and most ideas fail along the way.
w|Research associate at a biotech or UCSC lab; PhD or MD/PhD; clinical research coordinator
t|Look up one clinical trial in Santa Clara County and read who it’s for.
l|mitocw coursera khan
o|aaas nih
c|pathways nsfreu
f|A paid summer research program.
m|Keeping a messy notebook. If it isn’t written down, it didn’t happen.
q|Which labs here do this?|Biomolecular Engineering, Molecular Biology, and the Genomics Institute. Pick one paper and write to that person.|say/research
q|PhD or MD?|PhD if the question is what you love, MD if it’s the person. Both exists and takes about eight years.|gradschool
q|Can I work right after UCSC?|Yes. The Bay Area has many biotech jobs for people with lab skills and a bachelor’s.|gameplan
q|What skills matter?|Pipetting well, some R or Python, and writing clearly.|learn
@ocean
d|Low tide is at 5:40 a.m., so you are too. Count snails in a square for four hours. Enter it. Smell like kelp in lecture.
r|There are more people who love whales than jobs with whales. Data, permits and kelp are where the hiring is.
w|Field tech and seasonal jobs; a master’s for agency work; teaching, aquariums and policy
t|Go to Natural Bridges at low tide and count how many kinds of animals you see in ten minutes. Don’t pick them up.
l|noaa qgis coursera
o|noaa aza mbari
c|hollings nsfreu
f|Paid docent, aquarium or field assistant work.
m|Turning your back on the waves. Skipping statistics.
@wild
d|Hike in at dawn. Check 20 traps, 18 empty. Band a small angry bird. Write down the wind.
r|Seasonal jobs are short, remote and pay little, and people stack several before a permanent one.
w|Seasonal tech to permanent agency jobs; a master’s; parks, land trusts and consulting
t|Sit still outside for 20 minutes and list every bird you hear. Use the free Merlin app.
l|inaturalist qgis merlin
o|usajobs tws sca
c|sca
f|A paid conservation corps season.
m|Only wanting big animals. Plants, insects and maps have more work.
q|How do I get a first season?|Apply in winter for summer. Ask about housing, because the site may be far from anything.|radar
q|What do I learn here?|Ecology, statistics, GIS, and one group of living things you can name on sight.|major
q|Where do I start near campus?|The Natural Reserves and the Arboretum take students.|r/arb
q|Do I need my own gear?|Boots and a rain shell. Ask what they lend before you buy.|r/rec
@farmer
d|Harvest at 6 before it’s hot. Wash, pack, deliver. Fix the irrigation. Do the books at the kitchen table.
r|Land in California costs a lot, and many small farms need a second income.
w|Apprentice on a farm; manage someone else’s land; food policy, research or distribution
t|Visit the UCSC Farm and ask one person what’s in season and what’s failing.
l|casfs uc_anr
o|casfs calfarmlink usda
c|usda
f|Farm stand, market or landscape work.
m|Buying land before working three seasons.
q|Can I learn this here?|Yes. The campus farm is one of the best known of its kind, with classes and volunteer days.|hidden/farm
q|How do people get land?|Leasing, incubator farms, and matching programs for new farmers.|
q|What should I study?|Agroecology, environmental studies, soil and bookkeeping.|major
q|How does it make money?|Direct sales pay more per pound than wholesale. Flowers, greens and a loyal list help.|first1000
@social
d|Three home visits. Two hours on hold with an agency. One kid who slept in a bed last night because of it.
r|Caseloads are heavy and the pay doesn’t match. Good supervision is what keeps people in it.
w|Case manager with a bachelor’s; a master’s in social work and a license; policy or nonprofit leadership
t|Volunteer one shift at a shelter or food bank and learn three names.
l|coursera crashcourse
o|nasw cswe
c|hrsa
f|Case aide, youth counselor or group home jobs.
m|Promising things you can’t control.
q|Do I need an MSW?|To be a licensed clinician, yes. For many helping jobs, no.|gradschool
q|UCSC has no social work major.|Psychology, sociology and community studies all lead there. Community Studies has a field placement.|major
q|Can I get help paying?|Some programs pay people who agree to work in child welfare or mental health. Ask each school.|money/finder
q|How do I not carry it home?|A supervisor, a friend and one thing that’s only yours.|talk
@professor
d|Teach 90 people at 9:20. Office hours with four. Two hours writing. A committee about parking.
r|Permanent jobs are scarce in most fields. Many PhDs teach part time without security, or leave for other good work.
w|PhD, then postdocs or visiting jobs; community college teaching with a master’s; research outside universities
t|Ask a grad student what they’d tell themselves before they started.
l|owl coursera
o|aaup cgs
c|nsfgrfp
f|Tutoring and grading jobs.
m|Going into debt for a humanities PhD.
q|How do I find out if I’d like it?|Do a senior thesis. If month four still interests you, that’s a sign.|major
q|Who do I talk to?|Your section leaders. They’re honest and recent.|first/office-hours
q|Community college or university?|Community college is mostly teaching and often needs a master’s. Universities expect research.|gradschool
q|I’d be the first in my family.|Ask about McNair and similar programs. They exist for exactly this.|belong/firstgen
@diplomat
d|Read cables. Meet someone who won’t say what they mean. Write half a page that will be read by someone with two minutes.
r|The Foreign Service test is hard and hiring stops and starts with budgets. You move every few years.
w|Foreign Service exam; aid groups and UN agencies, often after a master’s; think tanks, trade or journalism abroad
t|Read the same event in newspapers from two countries.
l|statedept languagetransfer coursera
o|statedept un_careers peacecorps
c|pickering boren fulbright cls
f|Paid translation, research or international student office jobs.
m|Learning about countries without learning a language.
q|What should I major in?|Anything, with a region and a language you know well.|major
q|How do I get started here?|Model UN, the language programs, and a quarter abroad.|explore/clubs
q|Do I have to be a citizen?|For the Foreign Service, yes. The UN and nonprofits hire widely.|
q|Is there money to train for it?|Yes. Pickering, Rangel, Boren and Critical Language scholarships pay for school or language in return for service or study.|money/finder
@detective
d|Four hours of paperwork, one door knock, two days in court waiting. The break comes from a receipt.
r|Federal agencies check everything: money, drugs, friends, truthfulness. Local detectives start on patrol.
w|Police patrol to detective; federal agencies after a few years of work; analyst, forensic accountant or lab jobs without a badge
t|Write down everything you remember about the last stranger you spoke to. Then check how wrong you were.
l|coursera khan
o|fbijobs usajobs acfe
c|fbijobs
f|Campus safety, loss prevention or records jobs.
m|Trying drugs or lying about it. Agencies care about both.
q|Do I need criminal justice?|No. Agencies like accounting, computer science, languages, law and science.|major
q|What about crime labs?|That’s chemistry and biology. Look for lab technician jobs and check what your state asks for.|dream/scientist
q|How old do I have to be?|The FBI usually hires agents from 23 to 36. Local departments start at 21 or a bit younger.|
q|Can I intern?|Yes, and they open early because the background check takes months.|radar
@military
d|Up at 5:30. Exercise, clean, train, wait, train. As a new officer, you’re 22 and in charge of 30 people.
r|It’s a contract, usually years long, and you go where you’re sent. Talk to people who loved it and people who left.
w|ROTC while in college; officer training after you graduate; enlist, active or reserve
t|Call someone who served and ask what they wish they’d asked the recruiter.
l|khan
o|todaysmil rotc
c|rotc
f|ROTC scholarships pay for school with a service commitment. Read how long.
m|Signing for a job that isn’t written in the contract.
q|Does UCSC have ROTC?|Students have joined through nearby campuses. I couldn’t confirm this year’s setup, so ask the program directly.|
q|Officer or enlisted?|With a degree you can apply to be an officer, which means more pay and responsibility.|
q|What if I have a medical condition?|It may or may not matter. Be truthful, and get answers in writing.|
q|How does it pay for school?|ROTC, the GI Bill, tuition help and loan repayment all have different terms. Compare them on paper.|money/finder
@acct
d|Ask for the missing receipt again. Match two numbers that should’ve matched in March. In busy season, do that until 9.
r|January through April is long. The CPA takes extra units and four exams.
w|Public accounting firm to CPA; a company’s finance team; tax or bookkeeping for yourself
t|Track one week of your own money in a table and make it balance to the cent.
l|khan irs investopedia
o|aicpa calcpa acfe
f|Bookkeeping for a student group or small shop.
m|Guessing when you don’t know. Ask, and write down who told you.
q|Can I do it from UCSC?|Yes. Business Management Economics has accounting classes. Check them against the state’s CPA rules.|major
q|What does a CPA take?|Rules are changing in several states, including California. Read the state board’s page before you plan units.|gradschool
q|How do firms hire?|Big firms recruit in early fall, a year ahead. Go to the first career fair.|radar
q|How do I get experience now?|VITA trains volunteers to do taxes for free for people who need it. It’s real work with real clients.|explore/clubs
@biz
d|Forty slides, cut to eight. A client who already decided. An hour in a spreadsheet that answers the actual question.
r|Consulting travel and hours are heavy, and the top firms take few people. Most business jobs look much calmer.
w|Analyst at any company; consulting through early recruiting; run operations for something small
t|Pick a café with a long line and write why it’s slow and what you’d change.
l|googlecerts coursera khan
c|hult
f|Do one useful project for a local shop: prices, schedule or inventory.
m|Jargon. If you can’t say it to your aunt, you don’t know it yet.
q|What is business, really?|Someone has a problem, someone fixes it, and the money has to add up. Pick which part you like.|gameplan
q|What do I learn first?|Spreadsheets, one page of clear writing, and asking good questions.|learn
q|Do I need an MBA?|Not now. People usually go after several years of work, and employers sometimes pay.|gradschool
q|How do case interviews work?|They give you a messy problem and watch you think out loud. Practice ten with a friend.|r/careertools
@marketer
d|Look at yesterday’s numbers. Rewrite one sentence nine times. Argue for the plain version. Launch. Check again.
r|Everyone thinks they can do your job. Numbers and examples are how you win the argument.
w|Run social or email for something small; agency jobs; growth or content at a company
t|Find an ad that worked on you and write down why in two sentences.
l|hubspot googlecerts adobelearn
o|ama
f|Run one month of posts for a local shop at a flat price.
m|Counting likes. Count sign-ups, sales or people who showed up.
q|What do I need to show?|One campaign you ran, what you tried, and the number that changed.|proof
q|Which skill is worth most?|Clear writing, then reading data. Design and video help.|learn
q|Where do I practice?|Student groups need people at events every week. Fill a room and you’ve done marketing.|explore/clubs
q|Is it just social media?|No. There’s email, search, events, research, pricing and packaging.|gameplan
@realtor
d|Show four houses. Write one offer. Sit in an empty open house for three hours. Answer a text at 10 p.m.
r|You’re paid when a deal closes, and many people leave in the first couple of years. Save several months of expenses first.
w|License and a brokerage; property management, which pays steadily; lending, appraisal or development
t|Go to one open house and ask the agent how long it took to sell their first.
l|dre khan
o|dre nar
f|Leasing agent or property assistant jobs.
m|Paying for seminars about getting rich with no money down.
q|How do I get licensed in California?|Be 18, take the required classes, pass the state exam and a background check. The state’s Department of Real Estate lists the steps.|
q|Can I do it during school?|You can, but clients want you on weekends and evenings. Leasing jobs fit classes better.|r/jobs
q|How do people buy their first place?|Steady income, savings, decent credit, and often a first-time buyer program. Most take years.|dream/free
q|What major helps?|Business economics, or anything that makes you good with people and contracts.|major
@events
d|Load in at 7. The chairs are wrong. The speaker’s late. 300 people have a great time and never find out.
r|You work when other people celebrate. The job is 90% email and lists.
w|Campus and nonprofit events; hotels, venues and weddings; concerts and festivals through stage crew
t|Plan a dinner for six with a schedule that goes down to 15 minutes.
l|googlecerts
o|mpi iatse
f|Day-of helper for a wedding or conference planner.
m|No rain plan. No written contract.
q|How do I get experience here?|Every college and student group runs events, and campus event offices hire students.|r/jobs
q|What do I need to learn?|Budgets, contracts, insurance and staying calm in a headset.|
q|Do I need a degree in it?|No. Three events you ran, with photos, budget and what went wrong, is a good portfolio.|proof
q|How do I get into concerts?|Start as crew. Ask the Quarry, the Catalyst and local sound companies about event staff.|dream/musicbiz
@travel
d|Guide: 14 people, one is always late. Flight crew: three cities and no memory of two. Travel writer: a laptop and bad hotel internet.
r|Work that travels is still work, and it’s hard on friendships. Most travel writing pays little now.
w|Flight crew, cruise, hostel or tour jobs; remote work with a skill; teaching English or a working holiday visa
t|Be a tourist in Santa Cruz for a day with $10 and the bus.
l|languagetransfer statedept
o|peacecorps bunac interexchange
c|gilman fulbright
f|Lead trips for Adventure Recreation, or guide tours in town.
m|Going with no savings. Working on the wrong visa.
q|How do I afford it as a student?|A quarter abroad with aid is the cheapest long trip you’ll ever get.|dream/abroad
q|What jobs let me move around?|Flight crew, seasonal park and ski jobs, tour leading, nursing, and software if the company allows it.|gameplan
q|How do I become a guide?|First aid, patience, and knowing a place well. Adventure Rec trains student leaders.|r/rec
q|Is it lonely?|Sometimes. Stay longer in fewer places and call home on a schedule.|talk
@lang
d|Court at 8:30, where you can’t add a word. Hospital at 1, where you can’t cry. Translate a contract tonight at your own desk.
r|Machine translation has taken a lot of simple work. Medical, legal and live interpreting still need people, and need certification.
w|Medical or court interpreter; translation in a subject you know; teaching, diplomacy or tech
t|Translate a song you love for someone who doesn’t speak the language, then explain what you couldn’t carry over.
l|languagetransfer coursera
o|ata cchi rid
c|cls boren
f|Paid campus or community interpreting, once you’ve had some training.
m|Interpreting for family at the hospital and thinking that’s the same job.
q|I grew up bilingual. Is that enough?|It’s a big head start. You still learn terms, ethics and memory skills.|learn
q|How do I get certified?|Medical interpreters have national exams. California courts have their own. Start with a 40-hour course.|
q|What about sign language?|Interpreting takes years of study with Deaf teachers and usually certification.|
q|How do I learn a language fast?|Twenty minutes a day, one hour a week talking to a person, and a reason to care.|learn
@museum
d|Check the humidity. Write 75 words about a pot that someone’s life went into. Move a crate very slowly.
r|Loved jobs, low pay, and many want a master’s. Grants decide a lot.
w|Visitor services and education; collections and archives; exhibits design and fundraising
t|Go to the Museum of Art and History downtown and rewrite one label so a ten-year-old would care.
l|getty coursera
o|aam saa
c|getty_intern
f|Front desk, docent or archive assistant work. The campus library has student jobs.
m|Only wanting to be a curator. Registrars, educators and designers get hired more.
q|What can I touch here?|Special Collections, the Grateful Dead Archive, and the campus galleries.|hidden
q|Do I need a master’s?|For archives and curating, usually. Work in a museum first to see if you want it.|gradschool
q|What should I study?|History, art history, anthropology, science, or a language. Add databases or design.|major
q|How do I get in?|Volunteer for a dull job, like labels or data entry, and do it perfectly.|r/jobs
@trades
d|Start at 7. Crawl under a house. Fix it so nobody thinks about it again. Home by 4 with sore knees.
r|It’s hard on your body, and apprenticeships have waiting lists. You earn while you learn and finish with no tuition debt.
w|Union or state-approved apprenticeship; a helper job; a trade program at a community college
t|Fix one thing in your room instead of replacing it.
l|mitocw
o|dir_app ibew iatse
f|Furniture assembly, painting or yard work. Larger jobs in California need a contractor’s license.
m|Skipping the safety glasses.
q|I’m already in college. Is that wasted?|No. Managing crews, estimating and running your own shop all use it.|comeback
q|How do I get an apprenticeship?|Check the state’s apprenticeship site, take the math test seriously, and get a driver’s license.|
q|Where can I try tools here?|Slugworks and the theater scene shop.|r/slugworks
q|Which trade?|Spend a day with two different ones. Ask what hurts at 50.|network
@faith
d|A hospital visit, a budget meeting, a teenager with a question you can’t answer, a funeral, a potluck.
r|Most communities are small and many leaders have another job. People bring you the worst days of their lives.
w|Ordination through your own tradition; chaplaincy in hospitals, the military or prisons; nonprofit and youth work
t|Visit a service that isn’t yours, respectfully, and ask one question after.
l|coursera
o|ats apc
f|Youth group, music or community outreach jobs.
m|Trying to be everyone’s answer.
q|How do I find my community here?|Campus has groups for many faiths. The activities office keeps the list.|explore/clubs
q|Do I need seminary?|It depends on your tradition. Ask the leader you trust most how they did it.|gradschool
q|What is a chaplain?|Someone trained to sit with people of any belief or none. Hospitals usually want a master’s and supervised training.|
q|I’m doubting.|That happens to people who take it seriously. Find someone who won’t rush you.|talk
@parent
d|Up at 5:50 because someone’s thirsty. Pack two lunches. Work. Read the same book four times. Sit on the kitchen floor at 9 and laugh.
r|It costs more time and money than you think, and it isn’t only up to you when it happens.
w|Work that bends; people who help; learning about children before you have them
t|Babysit for one evening with no screen.
l|cdc khan
o|zerotothree
f|Babysitting or childcare center work. Centers ask for a health check and background check.
m|Waiting to be perfect. Kids need steady more than perfect.
q|I’m a student parent now.|There’s family housing, childcare and people who do this every day here.|belong
q|How do I learn to be a better parent than mine were?|Classes on child development help, and so does talking it through with someone.|talk
q|Which jobs leave time?|Ask about flexible hours and leave before you accept. Public jobs often have clear rules.|dream/free
q|What should I save for first?|An emergency cushion and health insurance. Then the rest.|money
@confident
d|Say one thing in section. Keep the phone away at lunch. Write down one thing you handled.
r|It comes after doing the scary thing, and hardly ever before.
w|Small brave things, often; getting good at something; people who are kind to you
t|Order your food by phone instead of the app. Yes, really.
l|toastmasters
o|toastmasters
f|A front desk or tour guide job. You talk to 40 strangers a day and get paid.
m|Comparing your inside to everyone’s outside.
q|My voice shakes when I speak.|Slow down, hold something, and say the first sentence from memory. It settles after about a minute.|say
q|Where do I practice?|Section, a club meeting, an open mic. Pick the one that scares you least and go twice.|explore/clubs
q|How do I stop overthinking?|Give yourself one rule, like “I talk in the first ten minutes.” Then you don’t have to decide.|
q|What if it’s more than shyness?|If fear keeps you home, that has a name and good help exists.|talk
`;
  const L = `
aaas|AAAS|https://www.aaas.org/|Science careers, news and fellowships
aacom|AACOM|https://www.aacom.org/|How osteopathic (DO) schools work
aacp|Pharmacy schools (AACP)|https://www.aacp.org/|Programs and what they ask for
aaja|Asian American Journalists Association|https://www.aaja.org/|Mentors, training, scholarships
aam|American Alliance of Museums|https://www.aam-us.org/|Jobs and how museums work
aamc|AAMC|https://www.aamc.org/|Official medical school and MCAT info
aas|American Astronomical Society|https://aas.org/|Careers and student membership
aaup|AAUP|https://www.aaup.org/|The real numbers on faculty jobs
aba|American Bar Association|https://www.americanbar.org/|Accredited law schools and what to study
ableton|Learning Music|https://learningmusic.ableton.com/|Make a beat in your browser, no login
ace|American Cinema Editors|https://americancinemaeditors.org/|Internship for new editors
ace_fit|ACE Fitness|https://www.acefitness.org/|A well-known trainer certification
acfe|Certified Fraud Examiners|https://www.acfe.com/|Fraud and money-crime careers
acm|ACM|https://www.acm.org/|Student chapters and contests for computing
acsm|ACSM|https://acsm.org/|Exercise science and certifications
actorsequity|Actors’ Equity|https://www.actorsequity.org/|The stage actors’ union
adea|Dental education (ADEA)|https://www.adea.org/|Applying to dental and hygiene programs
adobelearn|Adobe Learn|https://www.adobe.com/learn|Short lessons for the apps you already get
aes|Audio Engineering Society|https://aes.org/|Student sections, talks and contests
aia|American Institute of Architects|https://www.aia.org/|Careers and student groups
aicpa|AICPA|https://www.aicpa-cima.com/|CPA exam and student resources
aiga|AIGA|https://www.aiga.org/|Design jobs, chapters and reviews
ama|American Marketing Association|https://www.ama.org/|Student chapters and free reading
americorps|AmeriCorps|https://www.americorps.gov/|Paid service with money for school after
animguild|Animation Guild|https://animationguild.org/|The union, with pay rates posted
aopa|AOPA|https://www.aopa.org/|Learning to fly and flight scholarships
aota|American Occupational Therapy Association|https://www.aota.org/|What OTs do and where to study
apa|American Psychological Association|https://www.apa.org/|Careers and graduate study in psychology
apc|Professional Chaplains|https://www.apchaplains.org/|How chaplains get certified
apha|American Public Health Association|https://www.apha.org/|Jobs and student membership
apta|American Physical Therapy Association|https://www.apta.org/|Becoming a PT or PT assistant
arduino|Arduino docs|https://docs.arduino.cc/|Free projects for small electronics
ascap|ASCAP|https://www.ascap.com/|Collects money when your songs are played
asifa|ASIFA-Hollywood|https://www.asifa-hollywood.org/|Animation events and student programs
asmp|ASMP|https://www.asmp.org/|Pricing and contracts for photographers
assist|ASSIST|https://assist.org/|See which classes transfer
ata|American Translators Association|https://www.atanet.org/|Certification and finding work
ats|Association of Theological Schools|https://www.ats.edu/|Accredited seminaries
authorsguild|Authors Guild|https://authorsguild.org/|Contracts and rights, in plain language
aza|Zoos and Aquariums (AZA)|https://www.aza.org/|Job and internship board
backstage|Backstage|https://www.backstage.com/|Casting calls and free acting articles
barbercosmo|California Board of Barbering and Cosmetology|https://www.barbercosmo.ca.gov/|What needs a license here
bbs|California Board of Behavioral Sciences|https://www.bbs.ca.gov/|Therapist license steps and hours
blackmagic|DaVinci Resolve training|https://www.blackmagicdesign.com/|Free editing and color lessons, under Training
blcklst|The Black List|https://blcklst.com/|Where scripts get read, some of it paid
blender|Blender|https://www.blender.org/|Free 3D and 2D animation software
bluebook|Blakemore Foundation|https://www.blakemorefoundation.org/|Advanced Asian language study
boren|Boren Awards|https://www.borenawards.org/|Money for language study, with service after
bunac|BUNAC|https://www.bunac.org/|Work abroad programs
cac|California Arts Council|https://arts.ca.gov/|State grants for artists and groups
caladvocates|Capital Fellows|https://www.csus.edu/|A paid year inside California government. Search for Capital Fellows
calcpa|CalCPA|https://www.calcpa.org/|California accounting students and scholarships
calfarmlink|California FarmLink|https://www.californiafarmlink.org/|Land and loans for new farmers
calfire|CAL FIRE|https://www.fire.ca.gov/|Seasonal firefighter jobs
caljobs|CalJOBS|https://www.caljobs.ca.gov/|The state’s free job board
casfs|UCSC Center for Agroecology|https://agroecology.ucsc.edu/|The campus farm’s classes and jobs
cateach|TEACH California|https://www.teachcalifornia.org/|How to get a teaching credential
cchi|Healthcare Interpreter Certification|https://cchicertification.org/|National medical interpreter exam
cdc|CDC|https://www.cdc.gov/|Health facts, and training programs for students
cfa|CFA Institute|https://www.cfainstitute.org/|Investing ethics, exams and a student contest
cfda|CFDA|https://cfda.com/|American fashion jobs and scholarships
cfpb|Consumer Financial Protection Bureau|https://www.consumerfinance.gov/|Plain answers on credit, loans and scams
cgs|Council of Graduate Schools|https://cgsnet.org/|Your rights when accepting an offer
cls|Critical Language Scholarship|https://clscholarship.org/|A free summer learning a language abroad
collegeart|College Art Association|https://www.collegeart.org/|Jobs and residencies for artists
coursera|Coursera|https://www.coursera.org/|Many classes are free to watch. Certificates cost money
cprx|American Heart Association CPR|https://cpr.heart.org/|Find a class near you
crashcourse|Crash Course|https://thecrashcourse.com/|Short free videos on nearly every subject
cs50|CS50|https://cs50.harvard.edu/x/|Harvard’s free intro to computer science
cswe|Council on Social Work Education|https://www.cswe.org/|Accredited social work programs
ctc|California teacher credentials|https://www.ctc.ca.gov/|The official rules
cybercorps|CyberCorps Scholarship for Service|https://sfs.opm.gov/|School paid for in return for government work
damodaran|Aswath Damodaran’s classes|https://pages.stern.nyu.edu/~adamodar/|A full valuation course, free
dancemag|Dance Magazine|https://dancemagazine.com/|Auditions and honest career advice
devpost|Devpost|https://devpost.com/|Hackathons you can enter, many online
dir_app|California apprenticeships|https://www.dir.ca.gov/das/|The state’s list of real programs
drawabox|Drawabox|https://drawabox.com/|Free drawing exercises that work
dre|California Department of Real Estate|https://www.dre.ca.gov/|License steps and how to check an agent
explorehealth|Explore Health Careers|https://explorehealthcareers.org/|Compare health jobs side by side
faa|FAA|https://www.faa.gov/|Free pilot handbooks and medical rules
fastai|fast.ai|https://www.fast.ai/|Free, practical machine learning course
fbijobs|FBI Jobs|https://fbijobs.gov/|Internships and what they check
fcc|freeCodeCamp|https://www.freecodecamp.org/|Learn to code free, start to finish
fema|FEMA independent study|https://training.fema.gov/is/|Free short emergency courses
figma|Figma Learn|https://help.figma.com/|Free lessons for interface design
ftc|FTC disclosure rules|https://www.ftc.gov/|When you have to say it’s an ad. Search for influencers
fulbright|Fulbright|https://us.fulbrightonline.org/|A paid year abroad after you graduate
fusion|Autodesk for students|https://www.autodesk.com/|Free design software while you’re in school. Look under Education
gdc|Game Developers Conference|https://gdconf.com/|Talks, and a free video vault
getty|Getty|https://www.getty.edu/|Free art history and conservation videos
getty_intern|Getty Marrow internships|https://www.getty.edu/|Paid museum internships in Southern California. Search for Marrow
ggj|Global Game Jam|https://globalgamejam.org/|Make a game in a weekend, each January
gilman|Gilman Scholarship|https://www.gilmanscholarship.org/|Up to $5,000 abroad if you have Pell
gmtk|Game Maker’s Toolkit|https://gamemakerstoolkit.com/|Why good games work, in short videos
godot|Godot|https://godotengine.org/|Free game engine, no royalties
goldwater|Goldwater Scholarship|https://goldwaterscholarship.gov/|For sophomores and juniors going into research
googlecerts|Grow with Google|https://grow.google/|Job certificates. Some parts cost money
grantspace|Candid Learning|https://learning.candid.org/|Free grant writing classes
gsoc|Google Summer of Code|https://summerofcode.withgoogle.com/|Paid open source work from home
hackthebox|Hack The Box|https://www.hackthebox.com/|Legal hacking practice, with a free tier
handshake|Handshake|https://joinhandshake.com/|Use your UCSC login for campus and outside jobs
hollings|NOAA Hollings Scholarship|https://www.noaa.gov/office-education/hollings-scholarship|School money plus a paid NOAA summer
hrsa|HRSA scholarships and loan repayment|https://bhw.hrsa.gov/|Help with school for work where it’s needed
hubspot|HubSpot Academy|https://academy.hubspot.com/|Free marketing classes and certificates
hult|Hult Prize|https://www.hultprize.org/|Student startup contest for social good
iatse|IATSE|https://iatse.net/|The union behind stage and film crews
ibew|IBEW|https://www.ibew.org/|Electricians’ union and apprenticeships
idealist|Idealist|https://www.idealist.org/|Nonprofit jobs and internships
ieee|IEEE|https://www.ieee.org/|Electrical and computer engineering groups
igda|IGDA|https://igda.org/|Game developer chapters and mentors
imslp|IMSLP|https://imslp.org/|Free sheet music for thousands of pieces
inaturalist|iNaturalist|https://www.inaturalist.org/|Learn what you’re looking at outside
interexchange|InterExchange|https://www.interexchange.org/|Work and teach abroad programs
investopedia|Investopedia|https://www.investopedia.com/|Money words, explained
irs|IRS|https://www.irs.gov/|Official tax rules and free filing
itch|itch.io jams|https://itch.io/jams|Game jams every week of the year
ixda|Interaction Design Foundation|https://www.interaction-design.org/|Free articles. Courses cost money
kaggle|Kaggle Learn|https://www.kaggle.com/learn|Free short data classes and contests
khan|Khan Academy|https://www.khanacademy.org/|Free math, science, money and more
languagetransfer|Language Transfer|https://www.languagetransfer.org/|Free audio courses that really work
lawhub|LSAC LawHub|https://lawhub.lsac.org/|Free official LSAT practice
learning|Learning Scientists|https://www.learningscientists.org/|How to study, from people who research it
lsac|LSAC|https://www.lsac.org/|Applying to law school and fee waivers
mbari|MBARI|https://www.mbari.org/|Paid ocean summer internships in Moss Landing
merlin|Merlin Bird ID|https://www.merlinbirds.org/|Names a bird from its song, free
mitocw|MIT OpenCourseWare|https://ocw.mit.edu/|Real MIT classes, free
mlt|MLT|https://mlt.org/|Coaching that leads to internships
modelalliance|Model Alliance|https://www.modelalliance.org/|Your rights, and help if something’s wrong
moneysmart|FDIC Money Smart|https://www.fdic.gov/|Free money lessons. Search for Money Smart
mpi|Meeting Professionals International|https://www.mpi.org/|Student membership for event people
musicares|MusiCares|https://www.grammy.com/|Help for music people in a hard spot. Search the site for MusiCares
musictheory|musictheory.net|https://www.musictheory.net/|Free lessons, from notes to chords
naab|NAAB|https://www.naab.org/|Accredited architecture programs
nabc|Basketball Coaches Association|https://nabc.com/|Coaching jobs and clinics
nabj|National Association of Black Journalists|https://nabjonline.org/|Mentors, internships, scholarships
nace|College esports (NACE)|https://nacesports.org/|College leagues and schools
nahj|National Association of Hispanic Journalists|https://nahj.org/|Training and scholarships
nar|National Association of Realtors|https://www.nar.realtor/|How the business works
nasa|NASA internships|https://intern.nasa.gov/|Paid internships, posted by term
nasa_learn|Spot the Station|https://spotthestation.nasa.gov/|When the space station flies over you
naso|Sports officials (NASO)|https://www.naso.org/|How to start refereeing
nasw|National Association of Social Workers|https://www.socialworkers.org/|Careers and licenses
nata|Athletic trainers (NATA)|https://www.nata.org/|Becoming an athletic trainer
nats|Singing teachers (NATS)|https://www.nats.org/|Find a teacher, enter student auditions
ncaa|NCAA|https://www.ncaa.org/|Rules, and real odds of going pro
ncarb|NCARB|https://www.ncarb.org/|Every step to an architect’s license
nccdc|Collegiate Cyber Defense Competition|https://www.nationalccdc.org/|College teams defend a network
ncsbn|NCSBN|https://www.ncsbn.org/|The NCLEX and nursing licenses
nea|National Endowment for the Arts|https://www.arts.gov/|Grants and research on artists’ lives
nfhs|NFHS Learn|https://nfhslearn.com/|Coaching courses, many free
nicholl|Academy Nicholl Fellowships|https://www.oscars.org/|The best-known script competition. Search for Nicholl
nih|NIH training|https://www.training.nih.gov/|Paid summer and after-college research
nng|Nielsen Norman Group|https://www.nngroup.com/articles/|Free articles on how people use screens
noaa|NOAA|https://www.noaa.gov/|Ocean jobs, data and student programs
nofilmschool|No Film School|https://nofilmschool.com/|Free how-to articles on making films
nppa|Press photographers (NPPA)|https://nppa.org/|Ethics, rights and student contests
npr|NPR Tiny Desk Contest|https://www.npr.org/|Send in one video. Free to enter. Search for Tiny Desk Contest
nprtraining|NPR Training|https://www.npr.org/sections/npr-training|Free audio and reporting lessons
nremt|National Registry of EMTs|https://www.nremt.org/|The EMT exam
nsbe|NSBE|https://nsbe.org/|Black engineers: jobs, convention, chapters
nsca|NSCA|https://www.nsca.com/|Strength coach certification
nsfgrfp|NSF Graduate Research Fellowship|https://www.nsfgrfp.org/|Three years of graduate school paid
nsfreu|NSF summer research (REU)|https://www.nsf.gov/|Paid summer research all over the country. Search for REU sites
nsna|National Student Nurses’ Association|https://www.nsna.org/|Scholarships and advice
obap|Organization of Black Aerospace Professionals|https://obap.org/|Flight scholarships and mentors
odin|The Odin Project|https://www.theodinproject.com/|A free path to building websites
onet|O*NET My Next Move|https://www.mynextmove.org/|Look up any job, or take the interest quiz
owasp|OWASP|https://owasp.org/|Free security guides and local meetups
owl|Purdue OWL|https://owl.purdue.edu/|Writing and citation help
paea|PA programs (PAEA)|https://paeaonline.org/|Becoming a physician assistant
pathways|Amgen Scholars|https://amgenscholars.com/|Paid summer science research
peacecorps|Peace Corps|https://www.peacecorps.gov/|Two years abroad, living costs covered
pickering|Pickering Fellowship|https://pickeringfellowship.org/|Graduate school paid, then the Foreign Service
picoctf|CyLab Security Academy|https://picoctf.org/|Carnegie Mellon’s free hacking practice. It used to be called picoCTF
pmi|Project Management Institute|https://www.pmi.org/|What project managers do, and student rates
poynter|Poynter|https://www.poynter.org/|Reporting lessons, some free
pw|Poets & Writers|https://www.pw.org/|Contests, magazines and grants, all listed
qgis|QGIS|https://qgis.org/|Free mapping software
recordingacademy|GRAMMY U|https://www.grammy.com/|Student membership with mentors. Search the site for GRAMMY U
rid|Registry of Interpreters for the Deaf|https://rid.org/|Becoming a sign language interpreter
rnboard|California Board of Registered Nursing|https://www.rn.ca.gov/|Approved schools and license steps
rotc|Army ROTC|https://www.goarmy.com/|Scholarships and what you sign up for
runforsomething|Partnership for Public Service|https://ourpublicservice.org/|Nonpartisan. Government internships and fellowships
saa|Society of American Archivists|https://www2.archivists.org/|Careers in archives
sagaftra|SAG-AFTRA|https://www.sagaftra.org/|The screen and voice actors’ union
sans|SANS Cyber Aces|https://www.sans.org/|Security training. Some free, most costly
sba|Small Business Administration|https://www.sba.gov/|Plans, licenses and loans, explained
sca|Student Conservation Association|https://thesca.org/|Paid conservation seasons
scl|Society of Composers & Lyricists|https://thescl.com/|For film, TV and game music
score|SCORE|https://www.score.org/|A free mentor who’s run a business
scriptslug|Script Slug|https://www.scriptslug.com/|Real scripts to read free
sec|SEC EDGAR|https://www.sec.gov/|Every public company’s real reports. Look for EDGAR
seo|SEO Career|https://career.seo-usa.org/|Internship training for underserved students
servsafe|ServSafe|https://www.servsafe.com/|The food handler card kitchens ask for
shpe|SHPE|https://shpe.org/|Hispanic engineers: jobs, convention, chapters
sketchup|SketchUp Free|https://www.sketchup.com/|3D modeling in your browser
spj|Society of Professional Journalists|https://www.spj.org/|Ethics code and student awards
ssascholars|Student job search help|https://www.careeronestop.org/|Free tools from the U.S. Labor Department
statedept|State Department careers|https://careers.state.gov/|Exams, internships and fellowships
sundance|Sundance Collab|https://collab.sundance.org/|Talks and classes, some free
swe_org|Society of Women Engineers|https://swe.org/|Jobs, scholarships and chapters
theasc|American Society of Cinematographers|https://theasc.com/|How real scenes were lit
toastmasters|Toastmasters|https://www.toastmasters.org/|Cheap weekly speaking practice
todaysmil|Today’s Military|https://www.todaysmilitary.com/|All branches, side by side
truman|Truman Scholarship|https://www.truman.gov/|For juniors headed to public service
tryhackme|TryHackMe|https://tryhackme.com/|Guided security labs, with a free tier
tws|The Wildlife Society|https://wildlife.org/|Job board and student chapters
uc_anr|UC Agriculture and Natural Resources|https://ucanr.edu/|Free guides for growing in California
uceap|UCEAP|https://uceap.universityofcalifornia.edu/|UC’s own study abroad
un_careers|UN Careers|https://careers.un.org/|Internships and jobs at the UN
unity|Unity Learn|https://learn.unity.com/|Free game-making courses
usajobs|USAJOBS|https://www.usajobs.gov/|Every federal job, including student ones
usda|USDA new farmers|https://www.farmers.gov/|Loans and help for new farmers
wai|Women in Aviation|https://www.wai.org/|Flight scholarships
wga|Writers Guild of America West|https://www.wga.org/|Writers’ pay, rights and programs
worldchefs|American Culinary Federation|https://www.acfchefs.org/|Certification and apprenticeships
ycss|Startup School|https://www.startupschool.org/|Free startup course from Y Combinator
zerotothree|Zero to Three|https://www.zerotothree.org/|How babies and toddlers grow
`;
  const PAY = `
artist entertainment-and-sports/musicians-and-singers|Musicians and singers|$47.80 an hour|No degree|0% (little or no change)
filmmaker entertainment-and-sports/producers-and-directors|Producers and directors|$90,360|Bachelor’s|4%
bball entertainment-and-sports/athletes-and-sports-competitors|Athletes|$66,710|No degree|6%
swe computer-and-information-technology/software-developers|Software developers|$134,040|Bachelor’s|10%
aiml math/data-scientists|Data scientists|$120,230|Bachelor’s|35%
doctor healthcare/physicians-and-surgeons|Physicians and surgeons|$275,930|Doctoral or professional|4%
lawyer legal/lawyers|Lawyers|$159,670|Doctoral or professional|5%
world management/social-and-community-service-managers|Social and community service managers|$80,390|Bachelor’s|7%
teacher education-training-and-library/high-school-teachers|High school teachers|$72,040|Bachelor’s|0% (little or no change)
therapist community-and-social-service/marriage-and-family-therapists|Marriage and family therapists|$66,940|Master’s|14%
artistv arts-and-design/craft-and-fine-artists|Craft and fine artists|$55,290|Varies|-1%
writer media-and-communication/writers-and-authors|Writers and authors|$76,910|Bachelor’s|0% (little or no change)
scientist life-physical-and-social-science/biochemists-and-biophysicists|Biochemists and biophysicists|$127,410|Doctoral|12%
engineer architecture-and-engineering/mechanical-engineers|Mechanical engineers|$104,110|Bachelor’s|11%
finance business-and-financial/financial-analysts|Financial analysts|$103,570|Bachelor’s|7%
chef food-preparation-and-serving/chefs-and-head-cooks|Chefs and head cooks|$62,470|High school|7%
fashion arts-and-design/fashion-designers|Fashion designers|$80,960|Bachelor’s|0% (little or no change)
screen entertainment-and-sports/actors|Actors|$29.05 an hour|Some college|0% (little or no change)
theater entertainment-and-sports/actors|Actors|$29.05 an hour|Some college|0% (little or no change)
composer entertainment-and-sports/music-directors-and-composers|Music directors and composers|$73,710|Bachelor’s|1%
dancer entertainment-and-sports/dancers-and-choreographers|Dancers and choreographers|$25.40 an hour|Varies|2%
editor media-and-communication/film-and-video-editors-and-camera-operators|Film and video editors and camera operators|$75,100|Bachelor’s|3%
dp media-and-communication/film-and-video-editors-and-camera-operators|Film and video editors and camera operators|$75,100|Bachelor’s|3%
photographer media-and-communication/photographers|Photographers|$44,660|High school|-1%
beauty personal-care-and-service/barbers-hairstylists-and-cosmetologists|Barbers, hairstylists and cosmetologists|$35,880|Trade certificate|7%
model sales/models|Models|$48,470|No degree|-2%
animator arts-and-design/multimedia-artists-and-animators|Special effects artists and animators|$102,030|Bachelor’s|0% (little or no change)
graphic arts-and-design/graphic-designers|Graphic designers|$62,960|Bachelor’s|-2%
ux computer-and-information-technology/web-developers|Web developers and digital designers|$99,520|Bachelor’s|5%
architect architecture-and-engineering/architects|Architects|$99,280|Bachelor’s|4%
host media-and-communication/announcers|Announcers and DJs|$22.50 an hour|Varies|-3%
dj media-and-communication/announcers|Announcers and DJs|$22.50 an hour|Varies|-3%
journalist media-and-communication/reporters-correspondents-and-broadcast-news-analysts|News analysts, reporters and journalists|$62,200|Bachelor’s|-6%
coach entertainment-and-sports/coaches-and-scouts|Coaches and scouts|$47,320|Bachelor’s|6%
referee entertainment-and-sports/umpires-referees-and-other-sports-officials|Umpires and referees|$40,710|High school|5%
trainer personal-care-and-service/fitness-trainers-and-instructors|Fitness trainers and instructors|$47,160|High school|7%
pm business-and-financial/project-management-specialists|Project management specialists|$102,320|Bachelor’s|7%
cyber computer-and-information-technology/information-security-analysts|Information security analysts|$129,180|Bachelor’s|21%
astronaut life-physical-and-social-science/physicists-and-astronomers|Physicists and astronomers|$166,880|Doctoral|7%
pilot transportation-and-material-moving/airline-and-commercial-pilots|Airline and commercial pilots|$210,020|Varies|7%
nurse healthcare/registered-nurses|Registered nurses|$97,550|Bachelor’s|6%
healthpro healthcare/dental-hygienists|Dental hygienists, one of several jobs here|$98,100|Associate’s|8%
rehab healthcare/physical-therapists|Physical therapists|$102,760|Doctoral or professional|12%
firstresp protective-service/firefighters|Firefighters|$59,280|Trade certificate|4%
pubhealth life-physical-and-social-science/epidemiologists|Epidemiologists|$87,220|Master’s|19%
medres life-physical-and-social-science/medical-scientists|Medical scientists|$103,410|Doctoral or professional|13%
ocean life-physical-and-social-science/zoologists-and-wildlife-biologists|Zoologists and wildlife biologists|$76,780|Bachelor’s|4%
wild life-physical-and-social-science/conservation-scientists|Conservation scientists and foresters|$73,920|Bachelor’s|4%
farmer management/farmers-ranchers-and-other-agricultural-managers|Farmers, ranchers and managers|$89,900|High school|-3%
social community-and-social-service/social-workers|Social workers|$61,780|Varies|6%
professor education-training-and-library/postsecondary-teachers|College teachers|$85,330|Varies|7%
diplomat life-physical-and-social-science/political-scientists|Political scientists, the closest match|$142,080|Master’s|-2%
detective protective-service/police-and-detectives|Police and detectives|$77,310|Varies|3%
acct business-and-financial/accountants-and-auditors|Accountants and auditors|$83,680|Bachelor’s|5%
biz business-and-financial/management-analysts|Management analysts|$101,860|Bachelor’s|10%
marketer management/advertising-promotions-and-marketing-managers|Marketing managers, usually after years of work|$165,780|Bachelor’s|6%
realtor sales/real-estate-brokers-and-sales-agents|Real estate brokers and agents|$57,400|High school|2%
events business-and-financial/meeting-convention-and-event-planners|Event planners|$61,160|Bachelor’s|6%
travel transportation-and-material-moving/flight-attendants|Flight attendants, one of several jobs here|$63,580|High school|9%
lang media-and-communication/interpreters-and-translators|Interpreters and translators|$60,170|Bachelor’s|2%
museum education-training-and-library/curators-museum-technicians-and-conservators|Archivists, curators and museum workers|$60,330|Varies|4%
trades construction-and-extraction/electricians|Electricians, one of several trades|$63,190|High school|9%
`;
  const links = Object.fromEntries(L.trim().split('\n').map(l => { const [k, n, u, d] = l.split('|'); return [k, { k, n, u, d }]; }));
  const pay = Object.fromEntries(PAY.trim().split('\n').map(l => { const i = l.indexOf(' '), [s, n, m, e, g] = l.slice(i + 1).split('|'); return [l.slice(0, i), { u: 'https://www.bls.gov/ooh/' + s + '.htm', n, m, e, g }]; }));
  const by = Object.fromEntries(G.trim().split(/^@/m).filter(Boolean).map(b => { const [id, ...ls] = b.trim().split('\n'), g = { id, q: [] }; ls.forEach(x => { const k = x[0], v = x.slice(2); if (k === 'q') { const [a, c, u] = v.split('|'); g.q.push([a, c, u || '']); } else if ('loc'.includes(k)) g[k] = v.split(' ').filter(Boolean); else if (k === 'w') g.w = v.split('; '); else g[k] = v; }); return [id, g]; }));
  // clubs picked by hand from the directory. Where nothing fits, the page says so
  const clubs = Object.fromEntries(`
artist|The Slug Collective|Mariachi Eterno|Taza Tal|Cloud 9 A Cappella
producer|The Slug Collective|Slug Rhythm Game Enthusiasts
dj|The Slug Collective|Slug Rhythm Game Enthusiasts
audio|The Slug Collective|Student Cable Television|SlugSpeak
composer|The Slug Collective|Mariachi Eterno|Game Design & Art Collaborations
musicbiz|The Slug Collective|Alpha Kappa Psi|Women in Business
filmmaker|Film Production Coalition|EyeCandy Film Journal|Student Cable Television|The Watch Party
dp|Film Production Coalition|Shutterslug|Student Cable Television
editor|Film Production Coalition|Student Cable Television|EyeCandy Film Journal
animator|Slug Anime & Manga Association|Game Design & Art Collaborations|Fruitcake Magazine|Film Production Coalition
photographer|Shutterslug|EyeCandy Film Journal|City on a Hill Press
screenwriter|Film Production Coalition|The Watch Party|Slug Book Club|Chinquapin Literary Magazine
creator|Student Cable Television|Shutterslug|Communication Club|Film Production Coalition
world|Game Design & Art Collaborations|Cosplay Club|Tabletop Games Association|Fruitcake Magazine
voice|SlugSpeak|Cloud 9 A Cappella|Acquire A Cappella|Taza Tal
screen|Film Production Coalition|On The Spot|SlugSpeak|Human Force Five
comedian|On The Spot|Comedy Joust|Human Force Five|Fishrap Live!
dancer|Dance Club|Haluan Hip Hop Dance Troupe|JK Family Kazoku Gajok|Apna Virsa|Grupo Folklórico Los Mejicas|Sabrosura Latin Dance Troupe
theater|On The Spot|Comedy Joust|Slugs in Fishnets|Human Force Five
model|Shutterslug|Han Chinese Traditional Clothing|Fiber Arts Club
stylist|Fiber Arts Club|Pupcycled at UCSC|Han Chinese Traditional Clothing|Cosplay Club
beauty|Society of Cosmetic Chemists|Cosplay Club
brand|Fiber Arts Club|Pupcycled at UCSC|Women in Business|Society of Cosmetic Chemists
artistv|Crafty Slugs|Chinquapin Literary Magazine|D'ART History|Fruitcake Magazine|Art from the Heart
graphic|Game Design & Art Collaborations|Fruitcake Magazine|Chinquapin Literary Magazine|TEDx @ UC Santa Cruz
ux|Google Developer Group UCSC|Cognitive Science Student Association|Game Design & Art Collaborations
architect|Sustainable Architecture Club
writer|Chinquapin Literary Magazine|Matchbox Magazine|Slug Book Club|Fishrap Live!|City on a Hill Press
journalist|City on a Hill Press|Fishrap Live!|Leviathan|Student Cable Television
host|Student Cable Television|Communication Club|SlugSpeak|TEDx @ UC Santa Cruz
fashion|Fiber Arts Club|Pupcycled at UCSC|Han Chinese Traditional Clothing|Cosplay Club
swe|Google Developer Group UCSC|ACM-W|Not-So-Slow-Slugs|Game Design & Art Collaborations|National Society of Black Engineers
aiml|Students for Responsible AI|Google Developer Group UCSC|Cognitive Science Student Association|Quantum Computing
cyber|Google Developer Group UCSC|ACM-W|Not-So-Slow-Slugs
gamedev|Game Design & Art Collaborations|Slug Gaming|Santa Cruz Fighting Game Community|Tabletop Games Association
pm|Google Developer Group UCSC|Alpha Kappa Psi|Delta Sigma Pi|Gesher Group Consulting
engineer|National Society of Black Engineers|Society of Asian Scientists and Engineers|Sustainable Architecture Club|Google Developer Group UCSC
astronaut|Society of Physics Students|A Counter Space|Society of Asian Scientists and Engineers|National Society of Black Engineers
scientist|Society of Physics Students|ASM Slugs|Society of Asian Scientists and Engineers|Asili|ACE Pre-PhD Club
medres|Undergraduate Neuroscience Club|ASM Slugs|Friends of Medicine|Student Doctor Alliance
ocean|Asili|Student Environmental Center|Campus Sustainability Council
wild|Pre-Veterinary Club|Student Environmental Center|CALPIRG|Asili
farmer|Campus Sustainability Council|Student Environmental Center|Education for Sustainable Living Program|Botanical Medicine & Phytotherapy Club
doctor|American Medical Student Association|Student Doctor Alliance|Pre-Med Advisory Program|Emergency Medical Slugs|MEDLIFE|SOMOS Latinx en Medicina
nurse|Emergency Medical Slugs|American Red Cross Association (ARCA)|MEDLIFE|Kappa Gamma Delta|CMDA
healthpro|Aspiring Physician Assistant's Association|Pre-Optometry Society|Pre-Pharmacy Student Association|Pre-Dental Society|Queer Meds|Operation Smile
therapist|Soluna at UCSC|Undergraduate Neuroscience Club|Applied Psychology & Social Sciences|MENt to Talk|Cognitive Science Student Association
rehab|American Medical Student Association|Friends of Medicine|Women's Wellness Club
firstresp|Emergency Medical Slugs|American Red Cross Association (ARCA)|End Overdose at UCSC
pubhealth|Youth Health Focus|American Red Cross Association (ARCA)|UAEM at UCSC|End Overdose at UCSC|Project Rishi
trainer|Women's Wellness Club|Dance Club
coach|Circle K International|Sprout Up
sportsbiz|Alpha Kappa Psi|Delta Sigma Pi|Communication Club
esports|Slug Gaming|Santa Cruz Fighting Game Community|Slug Rhythm Game Enthusiasts|Yu-Gi-Oh @ UCSC
lawyer|Legalese Club|Mock Trial at UCSC|Moot Court at UCSC|Phi Alpha Delta|Women and Allies in Law|Association of Muslims in Politics and Law
detective|Mock Trial at UCSC|Phi Alpha Delta|Bioethics Club
diplomat|SlugMUN|Glocal Strategy Politics
leader|Alpha Phi Omega|Student Organization Leadership Council|TEDx @ UC Santa Cruz|SlugMUN|The Advocacy Collective
social|Alpha Phi Omega|Circle K International|Youth Health Focus|The Advocacy Collective
teacher|Sprout Up|Student Initiated Outreach|Kuya Ate Mentorship Program|Youth Health Focus
professor|ACE Pre-PhD Club|Society of Physics Students|Cognitive Science Student Association|Historical Society|AWM Applied Math Chapter
startup|Alpha Kappa Psi|Delta Sigma Pi|Women in Business|Gesher Group Consulting|180 Degrees Consulting
finance|Investment Banking Academy|Slug Fund Investment Group|Business Economics Academia|Women in Business
acct|Business Economics Academia|Alpha Kappa Psi|Delta Sigma Pi|Women in Business
biz|Alpha Kappa Psi|Delta Sigma Pi|Women in Business|Business Economics Academia
marketer|Alpha Kappa Psi|Delta Sigma Pi|Women in Business|Student Cable Television
realtor|Alpha Kappa Psi|Delta Sigma Pi|Business Economics Academia
events|TEDx @ UC Santa Cruz|The Slug Collective|Alpha Phi Omega|Student Organization Leadership Council
travel|SlugMUN|Japanese Student Association|Korean American Student Association|South American Student Association
chef|Campus Sustainability Council|Student Environmental Center|Education for Sustainable Living Program
lang|Banana Wugs Linguistics Club|Slavic Student Association|Japanese Student Association|Korean American Student Association|South American Student Association
museum|D'ART History|Historical Society|Crafty Slugs
trades|Sustainable Architecture Club|Pupcycled at UCSC
faith|Jewish Student Union|Muslim Student Association|Sikh Student Association|Newman Catholic Club|Christians on Campus|Bhakti Yoga Club
parent|Sprout Up|Circle K International
confident|Communication Club|SlugMUN|Mock Trial at UCSC|TEDx @ UC Santa Cruz
friends|Alpha Phi Omega|Crafty Slugs|Tabletop Games Association|Slug Book Club|The Watch Party|Dance Club
healthy|Dance Club|Slug'n Boots|Women's Wellness Club|Soluna at UCSC
grad|ACE Pre-PhD Club|Society of Asian Scientists and Engineers|Cognitive Science Student Association|Kuya Ate Mentorship Program
abroad|SlugMUN|Glocal Strategy Politics|Japanese Student Association
free|World System Builder
`.trim().split('\n').map(l => { const [k, ...v] = l.split('|'); return [k, v]; }));
  window.SS_REAL = { by, links, pay, clubs };
})();
