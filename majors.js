/* Slug Secrets: what's different about each major. Loads only with the playbooks.
   K = outside groups, contests, fellowships and free training that the older lists didn't have. ck 1 = its page opened on the right site during the January 2027 link check, or was read by hand. That proves the page exists, not that a program is open.
   M = one entry per major, written one at a time. Job titles, first-dollar ideas and projects are general guidance, not UCSC placement data, and no one in the field has reviewed them yet. */
(() => {
  // key ~ name ~ link ~ what it is ~ who ~ cost ~ kind (group, money, program, contest, event, jobs, learn) ~ when (usual season, never a deadline)
  const K = Object.fromEntries(`
brooke~Brooke Owens Fellowship~https://www.brookeowensfellowship.org/~A paid summer job in aerospace with two mentors~Women and gender minorities in college~Free, paid~program~Opens in fall
patti~Patti Grace Smith Fellowship~https://www.pattigracesmithfellowship.org/~A paid first internship in aerospace, mentors and a cash grant~Black undergrads, often with no aerospace experience~Free, paid~program~Opens in fall
isak~Matthew Isakowitz Fellowship~https://www.matthewisakowitzfellowship.org/~A paid summer at a space company and a mentor who runs something~Juniors, seniors and grad students who love commercial space~Free, paid~program~Opens in fall
nasa~NASA internships~https://www.nasa.gov/learning-resources/internship-programs/~Paid, three sessions a year, and not only for engineers~U.S. citizens with a 3.0~Free, paid~program~Each session closes months early
gem~National GEM Consortium~https://www.gemfellowship.org/~Pays for a master’s or Ph.D. in STEM and gives you a paid internship~Students from underrepresented groups, seniors and up~Free~money~Due in fall
smart~SMART Scholarship~https://www.smartscholarship.org/smart~Full tuition and pay, then you work for the Defense Department~U.S. citizens and some allies in STEM~Free, with a work commitment~money~Opens August, due around December
aises~AISES~https://www.aises.org/~Scholarships, internships and a big conference~Native students in STEM~Student membership~group~
ostem~Out in Science, Technology, Engineering, and Mathematics~https://ostem.org/~Community, scholarships and a conference~LGBTQ+ students in STEM~Free to join~group~Conference in fall
sase~SASE~https://www.saseconnect.org/~Career fair, conference and local chapters~Asian heritage students in science and engineering~Free or low cost~group~Conference in fall
gmis~Great Minds in STEM~https://www.greatmindsinstem.org/~Scholarships and a career fair built for Hispanic students~STEM students, all backgrounds welcome~Free to apply~money~
tapia~Tapia Conference~https://tapiaconference.cmd-it.org/~A computing conference that pays for many students to come~Any computing student~Scholarships cover travel for many~event~Scholarships open in winter or spring
outreachy~Outreachy~https://www.outreachy.org/~Paid, remote, three months on open source. Coding isn’t the only kind of work~People who face bias in tech. Students can apply for some rounds~Free, paid~program~Two rounds a year
gsoc~Google Summer of Code~https://summerofcode.withgoogle.com/~Get paid to work on open source with a mentor~Anyone 18 or older who’s new to open source~Free, paid~program~Apply in spring
ncl~National Cyber League~https://nationalcyberleague.org/~A hacking competition that gives you a report employers understand~Any U.S. student~Entry fee~contest~Fall and spring
pico~picoCTF~https://picoctf.org/~Learn security by solving puzzles~Anyone~Free~learn~Practice all year
sfs~CyberCorps Scholarship for Service~https://sfs.opm.gov/~Tuition and pay, then a government security job~U.S. citizens and residents at a school that takes part. Check if UCSC does~Free, with a work commitment~money~
aoc~Advent of Code~https://adventofcode.com/~A small coding puzzle every day in December. Old years stay open~Anyone~Free~contest~December
tiny~Tiny Tapeout~https://tinytapeout.com/~Design a real chip and have it made~Anyone. Beginners welcome~Free to design, you pay to get the chip~learn~A few rounds a year
nand~Nand to Tetris~https://www.nand2tetris.org/~Build a computer from logic gates up~Anyone who wonders how it works~Free~learn~
hack~Hackaday.io~https://hackaday.io/~See how people build things, and post yours~Anyone~Free~group~
rsub~RoboSub~https://robosub.org/~Student teams build underwater robots~College teams~Team pays~contest~Summer
semi~SEMI Foundation~https://www.semi.org/en/workforce-development~Jobs and training in chips~Students curious about chips~Free~learn~
apswip~APS conferences for undergraduate women and gender minorities~https://www.aps.org/initiatives/inclusion/gender-inclusive/cu2mip~A January weekend with lodging and food mostly covered~Undergrads in physics~Low cost~event~Apply in fall, held in January
nsbp~National Society of Black Physicists~https://nsbp.org/~Mentors, jobs and a yearly conference~Physics and astronomy students~Student membership~group~Conference in fall
spie~SPIE~https://spie.org/education/students~Optics scholarships, student chapters and jobs~Anyone into light, lasers and imaging~Student membership~money~
aip~AIP career resources~https://ww2.aip.org/statistics~What physics majors really do after college, by the numbers~Physics and astronomy students~Free~learn~
reuphy~NSF summer research list~https://www.nsf.gov/funding/initiatives/reu/search~Every paid summer research site, by subject~Mostly U.S. citizens and residents~Free, paid~program~Most close January to March
abrcms~ABRCMS~https://abrcms.org/~Present your research and meet grad programs. Travel awards help~Undergrads in biology and related fields~Travel awards~event~Apply in late summer, held in November
igem~iGEM~https://igem.org/~Teams engineer biology to solve something~Student teams~Team pays~contest~Year long
nobcche~NOBCChE~https://www.nobcche.org/~Conference, mentors and jobs in chemistry~Black chemists and engineers, students welcome~Student membership~group~Conference in fall
acssch~ACS Scholars~https://www.acs.org/education/acs-scholars.html~Renewable money and a mentor for chemistry~Students from underrepresented groups with a 3.0~Free~money~Due around March 1
ift~Institute of Food Technologists~https://www.ift.org/community/students~Scholarships and product contests in food science~Students curious about how food gets made~Student membership~group~
astc~Association of Zoos and Aquariums jobs~https://www.aza.org/jobs~Internships and keeper jobs across the country~Animal and education people~Free~jobs~
rwfm~Texas A&M wildlife job board~https://jobs.rwfm.tamu.edu/~The list field biologists actually check. Paid technician jobs~Anyone. Not only Texas~Free~jobs~Busiest January to April
sca~Student Conservation Association~https://thesca.org/~Paid-ish seasons outside with housing~18 and up, no experience needed~Free, living stipend~program~All year
seeds~ESA SEEDS~https://esa.org/seeds/~Field trips, mentors and travel money in ecology~Undergrads from underrepresented groups~Free~program~
aquac~Monterey Bay Aquarium jobs and internships~https://www.montereybayaquarium.org/about-us/jobs-volunteering~Paid and volunteer roles an hour away~Anyone~Free~jobs~
edjoin~EDJOIN~https://www.edjoin.org/~Where California schools post almost every job, including aides and after-school~Anyone~Free~jobs~Spring is busiest
noyce~Robert Noyce Teacher Scholarship~https://www.nsfnoyce.org/~Money for STEM majors who’ll teach where teachers are needed~STEM majors. Ask Cal Teach if UCSC has spots~Free, with a teaching commitment~money~
peace~Peace Corps~https://www.peacecorps.gov/~Two years abroad, living costs paid, language training~U.S. citizens, 18 and up~Free~program~All year
coro~Coro Fellows~https://corofellowship.org/~Nine months learning how a city works from the inside~Recent grads~Stipend~program~Due in winter
rangel~Rangel programs~https://rangelprogram.org/~A paid summer in Washington, and money for grad school to become a diplomat~U.S. citizens. Strong need and underrepresented groups encouraged~Free, paid~program~Due fall and winter
pickering~Pickering Fellowship~https://pickeringfellowship.org/~Two years of grad school paid, then a foreign service job~U.S. citizens, seniors and up, 3.2~Free, with a work commitment~money~Due in fall
girlsinv~Girls Who Invest~https://www.girlswhoinvest.org/~Free training, then a paid internship in investing. No finance needed~Women and non-binary sophomores and juniors~Free, paid~program~Opens in summer
seo~SEO Career~https://www.seo-usa.org/career/~Training, mentors and paid internships in finance, tech and consulting~Black, Hispanic, Native American and other undergrads~Free, paid~program~Opens in summer
cfarc~CFA Institute Research Challenge~https://www.cfainstitute.org/societies/challenge~Student teams judge a real company~Teams from one university~Free~contest~Fall to spring
fedch~Fed Challenge~https://www.federalreserve.gov/conferences/college-fed-challenge.htm~Teams explain what the Federal Reserve should do~Undergrad teams~Free~contest~Fall
ncur~National Conference on Undergraduate Research~https://www.cur.org/events-services/ncur-2027/~Present anything, any major~Undergrads~Ask your department to pay~event~Spring
kcactf~Kennedy Center American College Theater Festival~https://kcactf.org/~Regional festivals for student actors, designers, writers and stage managers~College theater people~Festival fee~event~January and February
offstage~OffStageJobs~https://www.offstagejobs.com/~Backstage, technical and front-of-house work~Anyone~Free to look~jobs~Spring for summer
soundg~SoundGirls~https://soundgirls.org/~Jobs, scholarships and how-tos in live and studio sound~Anyone in audio, made by and for women~Free~group~
gameaud~GameSoundCon~https://www.gamesoundcon.com/~How music and sound in games works~Composers and audio people~Some student rates~event~Fall
dg~Graphic Artists Guild~https://graphicartistsguild.org/~What to charge and what a contract should say~Artists and designers~Free articles~learn~
creativec~Creative Capital opportunities~https://creative-capital.org/opportunities/~Grants, residencies and open calls, every month~Artists of every kind~Free~jobs~Monthly
nea~California Arts Council opportunities~https://arts.ca.gov/grants/~State money and jobs for artists~California artists and groups~Free~money~
aamj~American Alliance of Museums JobHQ~https://aam-us-jobs.careerwebsite.com/~Museum jobs and internships~Anyone~Free~jobs~
slaj~Society of American Archivists~https://www2.archivists.org/~Student chapters, mentors and jobs with old papers~History, literature and library people~Student membership~group~
efa~Editorial Freelancers Association~https://www.the-efa.org/rates/~What editors and writers really charge~Writers and editors~Free chart~learn~
clio~Mellon and humanities summer list at Pathways~https://pathwaystoscience.org/~Find funded summers by school, major and who you are~Mostly STEM, some social science~Free~program~
atacomp~Translators without Borders~https://translatorswithoutborders.org/~Translate for aid groups and build a track record~People fluent in two languages~Free, volunteer~program~All year
aaas~American Association for Applied Linguistics~https://www.aaal.org/~Careers in language teaching, testing and policy~Language people~Student membership~group~
ncta~Interpreter training, CHIA~https://www.chiaonline.org/~California healthcare interpreters: standards, events and jobs~Bilingual students~Student membership~group~
score~SCORE mentors~https://www.score.org/~A free mentor who has run a business~Anyone with an idea~Free~learn~All year
sbdc~Santa Cruz Small Business Development Center~https://www.santacruzsbdc.org/~Free one-on-one help starting something, in this county~Anyone here~Free~learn~All year
vita~IRS free tax training~https://www.irs.gov/individuals/irs-tax-volunteers~Learn to do taxes for real people, with a certification~Anyone~Free~learn~Sign up in fall
ctl~Crisis Text Line volunteer~https://www.crisistextline.org/volunteer/~Trained, supervised experience helping people by text~18 and up~Free~program~All year
amsa~Medical scribe and clinical jobs, explained~https://students-residents.aamc.org/aspiring-docs-fact-sheets/scribe~What scribes do and how to get hired~Pre-health students~Free~learn~
emt~California EMT information~https://emsa.ca.gov/emt/~How to become an EMT here. Many pre-health students do it~18 and up~Course costs money~learn~
casp~California Coast Commission grants and volunteering~https://www.coastal.ca.gov/publiced/pendx.html~Coast cleanups, grants and education work~Anyone~Free~program~
aeg~Association of Environmental and Engineering Geologists~https://www.aegweb.org/students~Student chapters and scholarships in the jobs geologists get~Geology students~Student membership~group~
awra~American Water Resources Association~https://www.awra.org/~People who work on water, with a student rate~Water and environmental students~Student membership~group~
esri~Esri free training~https://www.esri.com/training/~Learn to make maps employers ask for. UCSC has licenses~Anyone~Free courses~learn~
code4~Julia Evans’ zines and free posts~https://jvns.ca/~Plain explanations of the computer things nobody explains~Anyone in tech~Free posts~learn~
asana~American Statistical Association DataFest~https://ww2.amstat.org/education/datafest/~A weekend with a big messy data set~Undergrads, any major~Free~contest~Spring
sport~Society for American Baseball Research students~https://sabr.org/~Student contests and a diamond dollars case competition~People who love numbers and baseball~Student membership~contest~
philout~Philosophy outreach, Ethics Bowl~https://www.appe-ethics.org/about-ethics-bowl/~Teams argue real ethical cases, kindly~Undergrad teams~Team fee~contest~Fall and winter
modeljs~Hillel Immersive and Jewish student grants~https://www.hillel.org/~Trips, grants and paid campus roles~Jewish students and friends~Free~program~
`.trim().split('\n').map(l => { const [id, n, u, d, who, c, k, w] = l.split('~'); return [id, { id, n, u, d, who, c, k, w, ck: 0 }]; }));
  window.SS_MJ = { K };
})();
