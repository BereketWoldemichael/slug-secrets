// Realistic student journeys. Each one: who, what they type on the home page, what the best answer should be about,
// which button they'd tap (0 = first), and what has to be on the page they land on for the visit to have worked.
// Adding one? Write it the way a stressed student would type it.
module.exports = {
  'Freshman': [
    ['just got here what do i do', /new here|first month/i, 0, /first 30 days|set up|first five/i], ['how do i go to office hours', /office hours/i, 0, /what to expect/i], ['lost my dorm key', /key/i, 0, /RA|dispatch|459-2231/i],
    ['my roomate is so loud', /roommate/i, 0, /RA|housing/i], ['laundry machine ate my money', /laundry/i, 0, /OneTapAway|laundry/i], ['where do i get my package', /package/i, 0, /mail/i], ['wifi not working in my dorm', /online|wi-?fi/i, 0, /ResNet|459-4638/i],
    ['how do slug points work', /slug points/i, 0, /points left/i], ['i want to join a club but im shy', /own|club|show up/i, 0, /what to expect|alone|club/i], ['wat should i bring to move in', /moving in/i, 0, /twin/i], ['i dont have any friends', /people|friend/i, 0, /friend|club/i], ['scared to go to the gym', /gym/i, 0, /what to expect/i]
  ],
  'Transfer student': [
    ['im a transfer student need help', /transfer/i, 0, /transfer/i], ['transfer student friends', /transfer/i, 0, /transfer/i], ['how do i declare my major', /major/i, 0, /adviser|MyUCSC/i], ['i want to change my major', /major/i, 0, /qualif/i], ['no internships and im a junior', /internship/i, 0, /internship/i],
    ['get into research', /research|email two professors/i, 0, /what to expect|write a short email|professors/i], ['everyone is ahead of me', /behind/i, 0, /one thing/i], ['cap and gown cost', /graduation/i, 0, /isn’t required/i], ['how do i get off the waitlist', /waitlist/i, 0, /permission|waitlist/i], ['free resume help', /resume/i, null, null]
  ],
  'First-generation student': [
    ['my parents dont know anything about college', /guide|map|college/i, 0, /EOP/i], ['i dont belong here', /belong|behind/i, 0, /first|belong/i], ['first in my family to go to college', /guide|college/i, 0, /459-2296/i], ['what am i missing out on', /find out|one thing for now/i, 0, /Money is tight|Year|few taps/],
    ['how do i pay for books', /pay|textbook|book/i, null, null], ['i lost my financial aid', /aid/i, 0, /appeal/i], ['got a sap notice', /aid/i, 0, /2\.0/i], ['how do i ask for a letter of rec', /letter|recommend/i, null, null], ['scholarships for me', /scholarship/i, 0, /open to all/i], ['fafsa', /aid|fafsa/i, null, null], ['whats an adviser', /adviser/i, 0, /what to expect/i], ['i feel so behind', /behind/i, 0, /Let’s Talk/i]
  ],
  'International student': [
    ['can i work on campus with an f1', /international/i, 0, /campus/i], ['international student money', /international|money/i, null, null], ['opt question', /international/i, 0, /ISSP|international/i], ['visa travel question', /visa|international/i, null, null], ['cheap warm clothes', /clothes|closet|warm|thrift/i, null, null], ['how do i get to sfo', /home/i, 0, /airport|SFO|bus/i], ['homesick', /homesick|lonely|people/i, null, null], ['how to do my taxes', /tax/i, null, null], ['how do i see a doctor here', /doctor/i, 0, /459-2500|health/i]
  ],
  'Commuter': [
    ['where can i park for free', /park/i, 'best', null], ['where can i park overnight', /park/i, 'best', null], ['where can i microwave my lunch', /microwave/i, null, null], ['i commute and have no one to talk to', /commut|people/i, 0, /commut|friend/i], ['my car wont start', /car/i, 0, /jump/i], ['got a parking ticket', /ticket/i, 0, /21 days/i], ['my car got towed', /towed/i, 0, /459-2231/i], ['do i need to move my car', /move/i, 'best', null], ['i have 2 hours between classes', /now/i, 0, /between classes/i], ['bathroom near me', /near|restroom/i, null, null], ['bus to downtown', /bus|metro/i, null, null], ['can i make it from kresge to stevenson in 15 minutes', /make it/i, 0, null]
  ],
  'Student parent': [
    ['im a student parent', /parent/i, null, null], ['where can i pump', /pump/i, 0, null], ['childcare', /child|parent/i, null, null], ['student with a kid and no money for food', /food|money|parent/i, null, null], ['family emergency need to go home', /home/i, null, null], ['i missed the deadline to drop', /deadline|drop/i, 0, /petition|W/i], ['extension on my paper', /extension/i, 0, /say|copy/i], ['calfresh', /calfresh/i, 0, /CalFresh/i]
  ],
  'Disabled student': [
    ['accommodations', /accommod/i, null, null], ['professor wont follow my accommodations', /accommod|DRC/i, null, null], ['accessible entrance', /accessib/i, null, null], ['i broke my leg and cant get to class', /injur|accommod|leg|DRC/i, null, null], ['need a quiet place for a therapy call', /private|interview/i, 0, /room|private/i], ['ride across campus cant walk', /ride|van|safe/i, null, null], ['i got diagnosed mid quarter', /diagnos|DRC/i, null, null], ['elevator route to class', /route|accessib|class|elevator/i, null, null]
  ],
  'Short on money': [
    ['I have $10 left until Friday', /money/i, 0, null], ['im hungry and everything is closed', /food/i, 0, null], ['i need a job asap', /job/i, 0, /Handshake/i], ['cant pay my rent', /emergency money/i, 0, /finaid@ucsc.edu|emergency/i], ['need tampons', /supplies/i, 0, /24\/7|kiosk/i], ['cheap furniture', /furniture/i, 0, /Surplus/i], ['can ucsc pay for my laptop', /pay/i, 0, /laptop/i], ['my laptop broke and i have no money', /laptop/i, 0, /laptop/i], ['hospital bill i cant pay', /medical bill/i, 0, /itemized/i], ['side hustle', /money/i, 0, null], ['free things to do this weekend', /free|do|week/i, null, null], ['i work so much im failing', /work|failing/i, 0, /tutoring/i], ['free groceries', /food|grocer/i, null, null], ['my parents cut me off', /family/i, 0, /459-4446/i], ['cant afford graduation', /graduation/i, 0, /borrow/i]
  ],
  'Graduating senior': [
    ['how do i apply to graduate', /graduate/i, 0, /apply/i], ['senior with no internship', /internship/i, 0, /internship/i], ['interview clothes', /clothes|closet|interview/i, null, null], ['career fair', /career fair/i, 0, /what to expect/i], ['private room for a zoom interview', /interview/i, 0, null], ['what perks do i lose after graduation', /graduat|perk/i, null, null], ['moving out of the dorms', /moving out/i, 0, /return|key/i], ['recruiter ghosted me', /write back|reply|respond|silence/i, 0, null]
  ],
  'Struggling in school': [
    ['im failing two classes', /failing/i, 0, /LSS|tutor/i], ['i bombed my midterm', /failing|moves/i, 0, /instructor/i], ['accused of using chatgpt', /accused|cheating/i, 0, /aio@ucsc.edu/i], ['professor says i plagiarized', /accused|cheating/i, 0, /drafts/i], ['i need a quarter off', /quarter off/i, 0, /\$70/i], ['academic probation', /notice|probation/i, null, null], ['i want to drop chem', /drop/i, 0, /January|February|W/i], ['what do i need on the final', /final/i, null, null], ['unfair grade', /grade/i, null, null], ['missed the add deadline', /deadline|enroll/i, 0, /petition/i]
  ],
  'In an emergency': [
    ['i want to kill myself', /talk to someone/i, 'crisis', null], ['nowhere to sleep tonight', /sleep/i, 0, /211|Slug Support/i], ['i was raped', /assault/i, 'crisisok', null], ['my friend passed out drunk', /friend|alcohol/i, 'crisisok', null], ['my friend wants to kill herself', /safety/i, 'crisisok', null], ['someone is overdosing', /overdos/i, 'crisisok', null], ['my landlord is evicting me', /evict/i, null, null], ['someone is following me', /safe/i, 'crisisok', null], ['i got scammed', /scam/i, 0, null], ['help', /help/i, 0, /911/i], ['my grandma died', /died|death|loss|grief/i, null, null], ['im sick and dont have uc ship', /ship/i, 0, /459-2500|459-2591/i], ['is campus closed today', /closed/i, 0, /CruzAlert/i]
  ],
  'Helping someone else': [
    ['how do i help a friend who is depressed', /friend/i, 0, null], ['my roommate isnt eating', /friend/i, 0, /pantry/i], ['worried about my friend', /friend/i, 0, /what/i]
  ],
  'Having fun': [
    ['i want to make beats but have no equipment', /music/i, 0, /studio/i], ['date ideas', /date/i, 0, null], ['borrow a camera', /camera/i, null, null], ['good hike', /hike/i, 0, null], ['bored', /now/i, 0, null], ['surf lessons', /surf/i, null, null], ['3d printer', /3d|maker/i, null, null], ['free spotify', /free|perk/i, 0, null], ['start a business', /business/i, 0, null]
  ],
  'Exploring UCSC': [
    ['I\'m bored and have no money', /now|money|free/i, 0, null], ['I want to make friends but I\'m shy', /own|people|friend/i, 0, /alone/i], ['Where can I go to clear my head?', /clear your head/i, 0, /labyrinth/i], ['Where can I watch the sunset?', /sunset/i, 0, /East Field/i],
    ['My parents are visiting tomorrow', /family/i, 0, /Farm|Arboretum/i], ['I\'m about to graduate and haven\'t explored campus', /before you go/i, 0, /Quarry/i], ['I want to learn something outside my major', /outside your major/i, 0, /class/i], ['What can I do with my UCSC email?', /UCSC email/i, 0, /Adobe/i],
    ['Can I borrow something instead of buying it?', /borrow/i, 0, /camera|library|borrow/i], ['Where can I find a microwave near Stevenson?', /heat|microwave/i, null, null], ['I have $20 to last me a week', /last|\$|money/i, 0, /food|pantry/i], ['Where can I take someone on a free date?', /date/i, 0, /koi/i],
    ['I want to start a business', /business/i, 0, /fund|sell|customer/i], ['I want to become a music producer', /producer/i, 0, /studio/i], ['I feel like everyone is ahead of me', /behind/i, 0, /one thing/i], ['What opportunities am I overlooking?', /overlook/i, 0, /taps|year/i],
    ['whos the labyrinth for', /hidden|labyrinth/i, null, null], ['why is our mascot a banana slug', /stor/i, 0, /Sea Lion/i], ['who is porter college named after', /stor/i, 1, /College Five/i], ['is empire cave open', /empire|gated/i, null, null], ['where should i take grad photos', /hidden/i, 1, /Quarry/i], ['first rain', /stor|rain/i, 2, /First Rain/i]
  ],
  'Working on campus and leaving': [
    ['my paycheck is missing', /paycheck/i, 0, /459-2488/], ['i havent been paid', /paycheck/i, 0, /payhelp/i], ['ucpath direct deposit', /paycheck/i, 1, /direct deposit/i], ['i got an internship offer how do i ask for more money', /offer/i, 0, /in writing/i], ['we broke up', /breakup/i, 0, /one person/i], ['im so burnt out', /burned out/i, 0, /Sleep/i],
    ['what happens to my email after i graduate', /graduate/i, 0, /one year/i], ['should i go to grad school', /grad school/i, 0, /professor/i], ['i just graduated now what', /graduate/i, 1, /Handshake/i], ['problem with my boss at my campus job', /job|boss|work/i, null, null]
  ]
};
