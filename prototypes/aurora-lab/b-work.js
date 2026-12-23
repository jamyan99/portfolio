// The project rooms, on the frozen lake's east shore (b-rooms.js pans the view across to them),
// after kiabai.me's work rooms. The lake slides away to the left until only its right edge is
// left, as a dock with a tile for every room; the case study reads down a column in the snow,
// with its sections listed beside it. Choosing another project in the dock swaps the column
// without moving the view. Every word here is copied from that project's case-study page (Liminal,
// the dashboard and Cubby carry all of their pages, laid out to scan; the others a few sentences picked
// out of each); the
// full page is one click away at the end.
import { paintCrawler } from '../crawler/crawler.js';
import { SIM_HTML, initSim } from './b-sim.js';

const ROOT=new URL('../../',import.meta.url).href; // the site root, from this file (the lake is index.html)
const IMG=ROOT+'assets/img/';
const arrow='<svg class="room-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';

// Liminal's two rounds of testing, as the case-study page records them: one string per participant,
// one letter per task (S successful, C confusion, U unsuccessful), and the wireframes each round tested.
const LIM_ROUND1=['CCSSCC','CSCCCS','UCCSCS','USSCUC','USUUCC'];
const LIM_ROUND2=['USCSSS','CCSSSS','USSSSS','CSSSSS','SSCSSS','SSCSSS'];
const taskOf=(grid,t)=>grid.map(p=>p[t]).join('');
const LIM_WIRES_LOW=['bmybAtoXJjEn6Kw66vUHCZKw','AM7vQPEfMEzefjsaUK96JhhUYw','nvUcOeGRRitKtS5N0gJyiLdKqQ','dHcZVhLPoScpMKl1bQ68Rcygm2g','3nVRocDKuVzvcdW64iG4pVml09A','RJ41cjyZOe34JYlfCDxUtaDjyw',
  'j3VnQVsgsSvnlZAmPdlRITxe4ok','sr088R3rIeND5ab6ae7GB4RRI','dAm286i0Mp0use6ppx51pwGVrk','BLVK8SHF6xKGLn0pU7MgKFOQ4','63x1Wmr6gml27d4JSp6T73uTjaw'];
const LIM_WIRES_MID=['tvJEHsWpIy28glFKNjbIOKsY','DEbsPBp7POgZIHmw0Ma8o5clYM','8gGAFyRRiELPmd1YwiR07v8FY','aheiJmy4Fa7xHB9U7Sn8ozrY','DCYFlRbiXxQ0WabOBSpXkd3e1A',
  'PlZEfIOkvlfDCNaYF01nf3tFcA','QmeNmAUySR0fV7Xu4llYVGuMzs','ft8PYyYuEWs7tmCIlKBah8zH0','SbMxZtORe5fy1gxZsmj4iTMum6s','VuSA61wpGv56xcLOdn4J4AT8'];

// The dashboard's Stage 29 screens (the simulator on its case-study page uses the same ones).
const HMI_SHOT=Object.fromEntries(Object.entries({home:'FA93dZWX2qzBLxaxiBtOEZEhS4',navigation:'v7w46X3zvLmSbXIkf7olDMDJ9ZI',media:'0xyovrNo0JXYCMg7gqkwvpLJkxw',
  vehicle:'YsxhpexWaHX4O6D4DRppW5bKik',locked:'Ax1azBDK0017Gsw5LHANDDfM7w',lowfuel:'bmkRzhiyMa233e0QFomXPp6yCkw',call:'Ch4MS7jPQoCOVy160kMcF7n6LHQ'})
  .map(([k,id])=>[k,`framer/${id}-1024.webp`]));
// How Cubby's usability sessions ran, the same in both rounds (the team's moderator guides for Round 1
// and Round 2, FigJam User Testing page, sections 1777:2090 and 2116:7509).
const CUBBY_FACTS=[['Method','Moderated usability test of the Figma prototype'],['Each session','15 minutes, thinking out loud, with a moderator and a note-taker'],
  ['Tasks','7 in the app and 3 at the kiosk, capped at 2 minutes each'],['After each session','SUS and NPS questions']];
// The SoundCloud prototype J coded, one clip per finding: id, the finding's "Our redesign" label, what
// the clip shows, and its cover. (Recorded 2026-12-09 from the README's task links on
// jamyan99.github.io/soundcloud-prototype with the prototype's own motion, tapped through in headless
// Chrome, scratchpad story/rec-sc2.mjs. The first takes used ?capture, which turns every animation and
// transition off, so they read as still screens.) The reel in Final Delivery plays them in turn, and in
// each Key Finding the redesign phone plays its clip in place of its picture (J, 2026-12-09).
const SC_PROTO_DIR='assets/video/soundcloud-proto/';
const SC_PROTO=[['skip','Back, pause and next row','The redesigned SoundCloud player: tap the mini player to open Headlines by Drake, tap next to skip to NOKIA, then back to return to Headlines.','soundcloud/proto/skip.webp'],
  ['save','One Save button','Night Drive by Kairo in the redesigned player: tap Save, it turns into an orange Saved, and Saved to your Library appears with View.','soundcloud/proto/save.webp'],
  ['ad','The ad moves to the mini player','An ad for Brightside Coffee plays in the mini player with its countdown while Search, Library and Home all still open.','soundcloud/proto/ad.webp'],
  ['artist','About section with links','From the player, tap Kairo’s name to open the artist page, then scroll to the About section and its Instagram, TikTok and YouTube links.','soundcloud/proto/artist.webp']];
const scClip=i=>({src:SC_PROTO_DIR+SC_PROTO[i][0]+'.mp4',poster:SC_PROTO[i][3],alt:SC_PROTO[i][2]});

const WORK=[
  // Liminal carries its whole case study, laid out to scan: every section of the page is here,
  // each led by something to look at (screens, photos, results grids, the style tile).
  {id:'liminal',name:'Liminal',icon:'liminal/liminal-logo.svg',page:['Case study','projects/liminal.html'],
    kicker:'Student Team Project',title:'Liminal',tagline:'Your space to breathe, reflect, and grow',
    hero:['liminal/mockup-trio.jpg','Three lavender phones on a pastel set, showing the Sublab, Home and Journal screens'],
    meta:[['Year','2025'],['Duration','10 Weeks'],['Team','3 people'],['My Roles','UI Design, UX Research, Visual Design']],
    // (No 30-second top since J, 2026-12-10: "remove the entire summary boxes", as on Cubby. My contribution opens the room.)
    sections:[
      {nav:'Overview',kind:'overview',title:'Overview',
        lead:'Liminal is a wellness app for people with anxiety and depression who feel stuck, caught in overthinking and pulling away from others.',
        body:['It offers four tools to help shift those patterns. SubLab lets you make personal affirmation tracks, Meditation offers guided and solo sessions, the Journal tracks habits and mood, and Community is a place to share support.',
          'The name means an in-between space. The app is meant to be a bridge that helps people work through their anxiety and depression.'],
        // (J, 2026-11-26: a My contribution list like the other projects', instead of the Together
        // and Mine cards; both lines kept, the team's first, as on ContentPlus)
        list:['My contribution',['All three of us shaped Liminal together, from the research and features to the wireframes and both rounds of testing. No one person decided the whole thing.',
          'The final redesign is mine. The screens under Introducing Liminal and the style guide are from it.']],
        gallery:[['liminal/mockup-duo.jpg','Two floating phones showing the Meditate screen and Now playing'],['liminal/mockup-flatlay.jpg','Three phones lying among pastel pebbles, showing Statistics, Community and Profile']]},
      {nav:'Problem',kind:'problem',eyebrow:'Discovery',title:'Problem Space',
        statement:'Many young adults want real connection, but anxiety and depression make reaching out feel impossible. So they escape into digital distractions, which leaves them more isolated than before.',
        art:['liminal/mood-1-very-low.png','The “very low” face from Liminal’s mood scale'],
        note:'Anxiety and depression have become a deeper, more complex crisis since the pandemic.'},
      {nav:'Research',kind:'research',eyebrow:'Research',title:'Understanding The Problem',
        lead:'We surveyed and interviewed young adults to learn how anxiety and depression affect their daily habits, their relationships, and how they look for relief.',
        stats:[['32','Survey responses'],['7','Interviews']],
        board:['liminal/research-board.webp','Part of our research summary board: rows of pink sticky notes','189','Data points','Collected from the survey and the interviews'],
        insights:['Interviews','Key Insights',[
          ['liminal/insight-1-anxiety.jpg','A purple figure holding a mug under a small cloud, in front of a calendar of clouds','Anxiety is constant, so people treat it as normal'],
          ['liminal/insight-2-connection.jpg','A blue figure peeking through a doorway at chat bubbles with smiling faces','People crave connection, then pull away from it'],
          ['liminal/insight-3-relationships.jpg','Two figures sitting apart under a rain cloud, with a heart between them','Stress slowly wears relationships down'],
          ['liminal/insight-4-reflection.jpg','A green figure in an armchair looking at a phone, with a book on the table beside it','People need reflection, but rarely make time for it']]]},
      {nav:'Solution',kind:'features',eyebrow:'Solution and Ideation',title:'The Proposal',
        lead:'A self-help app for people with anxiety and depression that helps them break out of overthinking and start acting again. Based on what we heard in the survey and interviews, we chose four tools.',
        items:[
          ['SubLab','liminal/hero-sublab.png','Make your own affirmation track: your affirmations, mixed quietly under music or ambient sound.','Type or record your affirmations and pick a background sound. The Composer mixes them in quietly underneath. Play the track while you work, meditate or wind down.'],
          ['Meditation','liminal/hero-meditation-orb.png','Guided or solo sessions that mix prompts, ambient sound and silence to help you settle your thoughts.','Choose guided (follow a voice) or solo (just sound), set the mood, and end with a moment to notice how you feel.'],
          ['Journal','liminal/nav-journal.png','A place to notice your patterns: what you think, which feelings repeat, and how your story changes over time.','Pick an entry type, set an intention, go deeper, then close the entry.'],
          ['Community','liminal/hero-community.png','A space to share affirmations and reflections, and support each other.','Post an affirmation or reflection, respond to others, post privately or anonymously, and filter by topic.']],
        quote:['It’s not often an immediate effect. Rather, it’s like watering a plant.','Huma Malak, psychotherapist','Some sleep studies suggest the brain still responds to simple, repeated sounds during sleep, but the evidence for learning this way is limited.']},
      {nav:'Low-Fi Test',kind:'round',eyebrow:'Round 1',title:'Low-Fi Wireframes',
        wires:['Low-fidelity wireframe screen',LIM_WIRES_LOW.map(k=>`framer/${k}-1024.webp`)],
        test:['User Testing Low-Fi','Low-fidelity, 5 participants'],
        photos:[1,2,3,4].map(i=>[`liminal/testing/round1-${i}.jpg`,`From the first round of testing sessions (photo ${i} of 4)`]),
        score:['30%','9 of 30 attempts with no trouble'],
        tasks:['Create a subliminal track','Start a solo meditation','Pick an audiobook in Self Mastery','Check the calendar on the home screen','Copy an affirmation in Community','Post your own affirmation'],
        grid:LIM_ROUND1,
        takeaway:'Testing showed real usability problems.',
        body:'Creating a track was the hardest: 3 of 5 people couldn’t finish it and the other 2 got confused. Navigation, Community and the audiobook section felt overwhelming and needed clearer guidance. So we redesigned the visuals and interface to make each step clearer, especially creating a track in SubLab.'},
      {nav:'Mid-Fi Test',kind:'round',eyebrow:'Round 2',title:'Mid-Fi Wireframes',
        wires:['Mid-fidelity wireframe screen',LIM_WIRES_MID.map(k=>`framer/${k}-1024.webp`)],
        test:['User Testing Mid-Fi','Mid-fidelity, 6 participants'],
        photos:[1,2,3,4].map(i=>[`liminal/testing/round2-${i}.jpg`,`From the second round of testing sessions (photo ${i} of 4)`]),
        score:['78%','28 of 36 attempts with no trouble'],
        tasks:['Create a subliminal track','Pick a habit, add a goal and check it off','Start a solo meditation','Journal: pick two habits, track your mood, view statistics','View your profile and achievements','Choose a community topic, browse, search and post'],
        grid:LIM_ROUND2,
        takeaway:'Most tasks went smoothly.',
        body:'Creating a track was still the weak spot (2 of 6 couldn’t finish it and 2 got confused), which is why the final onboarding teaches SubLab step by step.'},
      {nav:'Test Results',kind:'versus',eyebrow:'Test Results',title:'The same two tasks, in both rounds',
        a:['30%','round 1, 3 of 10 attempts'],b:['42%','round 2, 5 of 12 attempts'],
        cols:['Round 1','Round 2'],
        rows:[['Create a subliminal track',taskOf(LIM_ROUND1,0),taskOf(LIM_ROUND2,0)],['Start a solo meditation',taskOf(LIM_ROUND1,1),taskOf(LIM_ROUND2,2)]],
        body:'Finished with no trouble, on the two tasks tested in both rounds. Creating a track went from 0 of 5 to 2 of 6; starting a solo meditation stayed about the same (3 of 5, then 3 of 6). Round 2 otherwise used a revised task list, so its overall 78% isn’t directly comparable with round 1’s overall 30%.'},
      {nav:'Style Guide',kind:'style',title:'Style Guide',
        canvas:'#F5F3FA',ink:'#241B4A',accent:'#6256BA',family:'Figtree',
        art:[['liminal/hero-sublab.png','SubLab'],['liminal/hero-meditation-orb.png','Meditation orb'],['liminal/hero-mandala.png','Mandala'],['liminal/hero-community.png','Community']],
        colors:[['Lavender',[['Canvas','#F5F3FA'],['Accent soft','#E5DDFC'],['Lavender','#CEBCFC'],['Accent','#6256BA'],['Accent strong','#4A3F94']]],
          ['Supporting',[['Sky soft','#D2E9FC'],['Sky','#3D92D6'],['Mint soft','#CDF3E5'],['Mint','#32A37B'],['Ink','#241B4A']]]],
        type:[['Figtree Bold','Display and headings','Breathe out','display'],['Figtree Regular','Everything you read','A quiet place to put the noise down.','body']],
        icons:['Icons','Navigation, and the mood scale used for check-ins',
          [['liminal/nav-home.png','Home'],['liminal/nav-sublab.png','SubLab'],['liminal/nav-meditation.png','Meditate'],['liminal/nav-journal.png','Journal'],['liminal/nav-library.png','Library'],['liminal/nav-community.png','Community'],['liminal/nav-profile.png','Profile']],
          [['liminal/mood-1-very-low.png','Mood: very low'],['liminal/mood-2-low.png','Mood: low'],['liminal/mood-3-neutral.png','Mood: neutral'],['liminal/mood-4-good.png','Mood: good'],['liminal/mood-5-great.png','Mood: great']]]},
      // (J, 2026-12-04: the working coded app goes in the final delivery, the way Cubby shows its App
      // flow: a phone playing it tapped through, a flow per clip, under the section's heading. No line
      // under the title (J). The clips are the coded app, prototypes/liminal-app, recorded by scratchpad
      // rec/rec.mjs; the buttons are the final design's flow names, and the only words typed are the
      // Figma's own. The final design's screens, four per flow with a line each, followed the reel until
      // 2026-12-10, when J asked to "remove the final delivery of screens from liminal", as on SoundCloud.)
      {nav:'Final Delivery',cls:'work-section--roomy',parts:[
        {kind:'text',eyebrow:'Final Delivery',title:'Introducing Liminal'},
        {kind:'reel',device:'phone',dir:'assets/video/liminal-app/',eyebrow:'Liminal app',title:'Working prototype',poster:'liminal/app-flow/onboarding.webp',
          clips:[['onboarding','Onboarding','Onboarding in the Liminal app: the splash, Log in, then Create new, and the eight welcome pages: Welcome to Liminal, making a habit, finding your way around, the Sublab, the tutorial, the Sublab’s two choices, Start Meditation, and That’s it for now. Get started opens Home.','liminal/app-flow/onboarding.webp'],
            ['sublab','SubLab','Making a subliminal in the Liminal app: Create New Subliminal, then the tutorial. Alpha as the frequency base, the title Pathway to Success, and Gentle Rainfall as the background sound. Final touch, with Convert to ultrasound on, then Generate. It joins the Library, plays, and opens in the full player.','liminal/app-flow/sublab.webp'],
            ['meditation','Meditation','A solo session in the Liminal app: Solo, with Pathway to Success, Gentle Rainfall, Alpha, affirmations below threshold and a timer. Begin session opens the player. Repeat goes off and the track moves to its last seconds. Finished: That’s one minute.','liminal/app-flow/meditation.webp'],
            ['journal','Journal','The Journal in the Liminal app: today’s mood set to Good, Thursday’s diary entry, then Statistics, with an 8 day streak, the mood over the week and the most frequent moods.','liminal/app-flow/journal.webp'],
            ['community','Profile & Community','Posting in the Liminal app: from a new profile to Community, then a new post, “Lately, I’ve been recording affirmations in my own voice and wow, the impact is different.”, with the affirmation I am enough, just as I am. It tops the feed and shows on the profile.','liminal/app-flow/community.webp']]}]},
      {nav:'Reflection',kind:'reflect',title:'Reflection',
        pull:['The biggest lesson for me','when a feature is unfamiliar, the design has to explain it, not just display it.'],
        body:'Testing early showed us where people got lost. In both rounds, creating a track in SubLab was the hardest task. The redesign helped: 2 of 6 people finished it with no trouble in round 2, against none of 5 in round 1. But it was still the weakest task, and that remaining confusion shaped the final onboarding, which now walks people through SubLab step by step.'},
    ]},
  {id:'soundcloud',name:'SoundCloud',icon:'soundcloud/thumb.jpg',page:['Case study','projects/soundcloud.html'],
    kicker:'Student Team Project, UX Research',title:'SoundCloud',tagline:'Spotify habits don’t work on SoundCloud',
    hero:['soundcloud/cover.jpg','Four phones showing our SoundCloud redesign: the full player with back, pause and next buttons, an artist page, Saved songs, and an ad playing in the mini player'],
    meta:[['Year','2026'],['Duration','10 Weeks'],['Team','3 people'],['My Roles','UX Research, Prototyping']],
    // (No 30-second top since J, 2026-12-10: "remove the entire summary boxes", as on Cubby. My contribution opens the room.)
    sections:[
      {nav:'Overview',kind:'text',title:'Overview',body:[
        'Spotify users who try SoundCloud get stuck on things they do without thinking: skipping a song, saving one, getting past an ad. Over 10 weeks, our team of three tested SoundCloud with 14 Spotify users, redesigned the moments that broke, and tested the redesign twice.',
        'We worked as SoundCloud’s design team and finished with a recommendation to its product and engineering team: what to change first, and why.'],
        list:['My contribution',['I designed and coded the interactive prototype we tested in both unmoderated rounds, then rebuilt it in the week between rounds based on what Round 1 showed.',
          'I moderated 2 of our 5 sessions on the real SoundCloud app (P3 and P5).',
          'The three of us planned the study, analyzed every session in a shared rainbow sheet, and wrote the recommendations together.']]},
      {nav:'Challenge',kind:'pair',quote:['Our hypothesis','Spotify users struggle wherever SoundCloud breaks a habit Spotify taught them.'],cards:[
        ['The Challenge','SoundCloud has music you can’t get on Spotify: new artists and songs that only live there. But a Spotify user opening it for the first time brings years of habits with them.'],
        ['The Brief','Our brief was to find out how well SoundCloud serves these new users, and what it should change first.']]},
      // (J, 2026-12-09: "more info for usability testing with visuals, all the 4 stages need visuals". Each stage
      // keeps its line and gains the team's own evidence, with no new claims. The dates and groups, the recruiting
      // lines and the rainbow sheet are projects/soundcloud.html's. The review is the Assignment 2 deck's "The
      // Usability Risk" (uU1WJWFZylEC5WTzcJkxHd, slide 3:3): its four step names and its screenshots, cut to
      // assets/img/soundcloud/research/ with a delivery app's notice in the status bar and an account number
      // covered (scratchpad research/img-proc.mjs), ringed where the team marked them (slide 3:4); the sentences
      // and severities are the final deck's A7. The session dates and lengths are its A3 (participants as P1 to
      // P5, never names), the Round 1 script its A8, the changes for Round 2 its A9, the results its A10 and
      // the closing note its "Round 1 → Round 2" slide (jaKK3cTyDzprTqR50iafhc). The review's line lost its
      // list after the colon, now shown as the four steps.)
      {nav:'Approach',kind:'stages',eyebrow:'Research Approach',title:'Find the problems, then test the fixes',
        lead:'Each method answered a different question. The heuristic review told us where to look, the moderated sessions showed us why people got stuck, and two unmoderated rounds told us whether our fixes worked with no one there to help.',
        recruit:'Everyone we tested is a regular Spotify user who had used SoundCloud little or never. We recruited the moderated participants on YikYak and Instagram and screened the unmoderated ones on UserTesting.',
        stages:[
          {name:'Heuristic evaluation',when:'Sep',who:'Real app',text:'We reviewed the real app against usability heuristics.',
            audit:[['Open the app','3 upgrade prompts on Home, then 2 unskippable ads before the first song.',2,'soundcloud/research/heur-home.webp','The SoundCloud app’s Home screen: a Listen Ad-Free button at the top, a large Music without interruptions card offering 7 days free, and an Upgrade tab, each ringed',[[0.122,0.08,0.34,0.045,'pill'],[0.04,0.205,0.92,0.24],[0.862,0.903,0.128,0.072]]],
              ['Play a song','The full player has no pause or skip buttons. You tap the art or swipe.',3,'soundcloud/research/heur-player.webp','The SoundCloud app’s full player for Superman by Eminem: cover art and a waveform, with no pause or skip buttons where the ring sits',[[0.03,0.735,0.94,0.04,'pill']]],
              ['Visit an artist','Social links are hidden behind “Show more.”',2,'soundcloud/research/heur-artist.webp','Travis Scott’s artist page in the SoundCloud app, with a small Show more link ringed under the bio',[[0.016,0.432,0.205,0.031,'pill']]],
              ['Come back later','Saved music sits below 9 text menus and an ad.',3,'soundcloud/research/heur-library.webp','The SoundCloud app’s Library: nine text menus from Your likes to Your uploads, then an ad, both ringed, with Recently played below',[[0.02,0.145,0.96,0.475],[0.03,0.637,0.94,0.078]]]]},
          {name:'Moderated usability tests',when:'Oct 9–17',who:'5 Spotify users, real app',text:'We watched people skip, save, find their saved music and get past an ad, and asked them why they did what they did.',
            sheet:{people:[['P1','Oct 9','24 min'],['P2','Oct 15','16 min'],['P3','Oct 16','14 min',1],['P4','Oct 17','12 min'],['P5','Oct 17','13 min',1]],
              rows:[['Looked for controls at the bottom','11110'],['Said the controls felt unfamiliar','10111'],['Weren’t confident saving the song','11011'],['Found their saved playlist without help','11111'],
                ['Went straight to Library for the saved song','11111'],['Had to stop and wait out an ad','11111'],['Said Home felt busy','10011',1],['Couldn’t find skip on the first try','00110',1]],
              cap:'Each column is one person, and a colored square means they did it. Rows with 4 or more people became findings. I moderated P3 and P5.',
              note:'Finding saved music was easy for everyone, so the one part of our hypothesis that didn’t hold was the Library.'}},
          {name:'Unmoderated test, Round 1',when:'Nov 3',who:'5 users, our prototype',text:'Our first redesign, tested on UserTesting with no moderator, to see if the fixes worked without help.',
            script:{scenario:'You usually listen on Spotify, but your friends keep sending you songs that are only on SoundCloud. So you just downloaded the app. Use it the way you normally would. Please think out loud the whole time.',
              of:5,tasks:[['You’re walking to class and Headlines by Drake is playing, but you’re not feeling it. Get a different song going, then change your mind and get Headlines playing again.',4,'4.6'],
                ['A song called Night Drive by Kairo just came on and you love it. Make sure it’s easy to find the next time you open the app.',5,'4.6'],
                ['You want to know more about whoever made Night Drive. Find out where they’re from, then find somewhere outside SoundCloud where you can keep up with them.',5,'4.8'],
                ['It’s the next day. You want to hear that Kairo song from yesterday again. Get it playing.',5,'4.8'],
                ['You just got to the gym and an ad comes on. Get your workout music pulled up so it’s ready the moment the ad ends.',4,'3.6']],
              note:'After each task, testers rated how easy it was, from 1 to 5. No task used the words skip, save, like or back, so we could see where people looked on their own.'}},
          {name:'Unmoderated test, Round 2',when:'Nov 10–11',who:'4 users, revised prototype',text:'The same tasks and success criteria as Round 1, so we could tell whether our changes made things better.',
            changes:[['Heart removed, one Save','Having both confused 3 of 5'],['Song tapped in an ad plays next','Only 2 of 5 were sure what played next'],['Fixed the “up next” bug','Up next showed Headlines, not the song they picked'],['Volume fix after the pilot','3 testers had no sound in Round 1']],
            results:[['Change songs',[4,5,'4.6'],[4,4,'5.0']],['Save a song',[5,5,'4.6'],[4,4,'5.0']],['Find the artist',[5,5,'4.8'],[4,4,'4.75']],['Find the saved song',[5,5,'4.8'],[4,4,'5.0']],['Music ready after an ad',[4,5,'3.6'],[3,4,'4.75']]],
            note:'Small rounds of 5 and 4 people. One Round 2 session was replaced because its audio was unusable.'}]},
      {nav:'Findings',kind:'compare',eyebrow:'Key Findings',title:'Four habits SoundCloud breaks',items:[
        ['Skip isn’t where Spotify users look for it',[{src:'soundcloud/screens/real-player.jpg',alt:'The SoundCloud app player: song title, cover art and waveform, with no skip or pause buttons.',tag:'SoundCloud app',tone:'bad',rings:[[0.03,0.732,0.94,0.036,'pill']],label:'No skip buttons'},{src:'soundcloud/screens/player.jpg',alt:'Our redesigned player: back, pause and next buttons under the waveform, and one Save button at the top.',tag:'Our redesign',tone:'good',rings:[[0.16,0.724,0.68,0.094,'pill']],label:'Back, pause and next row',lens:{cx:0.5,cy:0.771,z:1.35,mw:100,mh:38,my:0.771},clip:scClip(0)}],'4 of 5 looked at the bottom for skip. With a back, pause and next row: 3/5 → 5/5 → 4/4 changed songs on their own.'],
        ['The heart saves, but it looks like a like',[{src:'soundcloud/screens/real-player.jpg',alt:'The SoundCloud app player after tapping the heart: the heart in the bottom bar and a small Saved to Library pop-up above it.',tag:'SoundCloud app',tone:'bad',rings:[[0.334,0.832,0.333,0.057,'pill'],[0.078,0.899,0.192,0.044,'pill']],label:'Heart + quick pop‑up'},{src:'soundcloud/screens/round1-heart-and-save.jpg',alt:'Round 1 prototype: a Saved button at the top and the heart still in the bottom bar.',tag:'Round 1',tone:'bad',rings:[[0.042,0.186,0.272,0.054,'pill'],[0.062,0.92,0.204,0.041,'pill']],label:'Save added, heart kept'},{src:'soundcloud/screens/player.jpg',alt:'Round 2 prototype: one Save button at the top and no heart in the bottom bar.',tag:'Round 2',tone:'good',rings:[[0.043,0.186,0.248,0.055,'pill']],label:'One Save button',lens:{cx:0.167,cy:0.2135,z:2.4,mw:62,mh:62,my:0.2135,round:true},clip:scClip(1)}],'4 of 5 weren’t sure the heart saved. Round 1 kept the heart and confused 3 of 5; with one Save button, 0 of 4.'],
        ['An ad freezes the whole app',[{src:'soundcloud/screens/real-ad.jpg',alt:'The SoundCloud app during an ad: the ad fills the screen, with a countdown and the song that plays after it at the bottom.',tag:'SoundCloud app',tone:'bad',rings:[[0.853,0.889,0.119,0.057,'pill']],label:'Wait out the countdown'},{src:'soundcloud/screens/ad-mini-player.jpg',alt:'Our redesign: the Home screen stays usable while an ad plays in the mini player, which says what is playing next.',tag:'Our redesign',tone:'good',rings:[[0.016,0.808,0.968,0.089,'pill']],label:'The ad moves to the mini player',lens:{cx:0.35,cy:0.8525,z:1.4,mw:104,mh:40,my:0.8525},clip:scClip(2)}],'5 of 5 had to wait out an ad. With the ad in the mini player, 0 of 4 got stuck.'],
        ['Artist pages are hard to reach',[{src:'soundcloud/screens/player.jpg',alt:'Our Round 2 player: the artist’s name, Kairo, sits under the song title as plain text.',tag:'Round 2 player',tone:'bad',rings:[[0.043,0.124,0.121,0.025,'pill']],label:'Name looks like plain text',lens:{cx:0.18,cy:0.123,z:2.2,mw:70,mh:32,my:0.1365,side:'left'}},{src:'soundcloud/screens/artist.jpg',alt:'Our artist page for Kairo: profile, Follow button, an About section with hometown and bio, and links to Instagram, TikTok and YouTube.',tag:'Our artist page',tone:'good',rings:[[0.025,0.514,0.96,0.25,'box']],label:'About section with links',clip:scClip(3)}],'Our About section worked for everyone who reached it. Getting there didn’t: 3 of 5 went straight to the artist in Round 1, 1 of 4 in Round 2.']]},
      {nav:'Impact',kind:'stats',eyebrow:'Impact',title:'Same tasks, far fewer people stuck',
        stats:[['2/5 → 0/4','couldn’t change songs on their own'],['4/5 → 0/4','weren’t sure their song had saved'],['5/5 → 0/4','got stuck waiting out an ad']],
        body:'The real app compared with our final redesign. These are small groups, so we treat them as strong signals, not final proof.'},
      // (2026-12-07, J: "start fixing them". The panel said motion shows the work better than still
      // screens, so the prototype J coded plays here, one clip per finding: the README's task links on
      // jamyan99.github.io/soundcloud-prototype, tapped through in headless Chrome with the prototype's
      // own motion (scratchpad story/rec-sc2.mjs; see SC_PROTO). The labels are the findings' own
      // "Our redesign" tags.)
      // (2026-12-10, J: the four still screens under the reel went, since the prototype video already shows them.)
      {nav:'Final Delivery',cls:'work-section--roomy',parts:[
        {kind:'text',eyebrow:'Final Delivery',title:'The redesign we tested'},
        {kind:'reel',device:'phone',dir:SC_PROTO_DIR,eyebrow:'Coded prototype',title:'The prototype I coded',poster:'soundcloud/proto/skip.webp',clips:SC_PROTO}]},
      {nav:'Reflection',kind:'text',title:'Reflection',body:[
        'Easy wasn’t enough. By Round 2, all 4 testers called our redesign easy, but their interest in switching from Spotify averaged 5 on a scale of 1 to 11, mostly because of price and their music library.',
        'The biggest lesson for me: a fix isn’t done until people can use it without help. The Save button only worked once we took the heart away.']},
    ]},
  // Cubby carries its whole case study too, every word from the team's final deck, hub board and
  // Prototypes file. No `page`: this room is the case study, and projects/cubby.html is an older
  // version with TODO boxes, kept off the live site (2026-12-01).
  {id:'cubby',name:'Cubby',icon:'cubby/thumb.webp',
    kicker:'Student Team Project',title:'Cubby',tagline:'Nourish your community, one neighbor at a time.',
    hero:['cubby/hub/hero-wide.webp','The Cubby hub outside an apartment building: dark green lockers, a kiosk screen, open pantry shelves of food and a glass-door fridge'],
    meta:[['Year','2026'],['Duration','10 Weeks'],['Team','6 people'],['My Role','UI/Visual Design Lead']],
    // (no 30-second top here since J, 2026-12-07: "it's kind of repetitive")
    sections:[
      // (J, 2026-12-07: My contribution first, above the overview, with no team list or app picture.)
      {nav:'Overview',kind:'intro',title:'Overview',
        list:['My contribution',['Led UI and visual design, and led the visuals of our check-in decks with Rachel.',
          'Designed the Cubby kiosk, from my lo-fi sketches to the mid-fi locker screens to the final hi-fi kiosk.',
          'Presented the Cubby hub in our final pitch.','Made the ecosystem map with Grant, and interviewed participants with him.']],
        lead:'Cubby is a community-sharing app and neighborhood locker system designed to make giving food and everyday items accessible, easy, and safe.',
        how:['Share it in the app or at the kiosk','Drop it off at the hub','A neighbor picks it up']},
      // (trimmed 2026-11-27, J: "too much information", and the screens too small to see. Cut: the
      // market gaps, the research cards and hesitations, both personas and their journeys, the card
      // sort and both sitemaps, the moving strips of screens, the hub's side views, the worldwide
      // food-sharing numbers and the lookbook. Nothing kept was reworded; the one new line is the
      // research lead, made of the survey and interview counts the room already had. 2026-11-28:
      // the lo-fi strip is back, after J's sketches, and the kiosk and app are players; see below.)
      {nav:'Problem',parts:[
        {kind:'statcards',eyebrow:'The Problem',title:'It’s not that there isn’t enough food. It’s that people can’t reach it.',
          stats:[['1 in 7','households in America experienced food insecurity in 2024'],['60 million tons','of food waste is generated by the U.S. every year'],['130 billion meals','worth of food, thrown away',1]],
          caption:'Food Research & Action Center (2026) and Recycle Track Systems (2026)'},
        // (J, 2026-11-30: the 72 survey responses and 11 interviews were too small to notice; now big, over
        // the team's FigJam boards of the survey answers and the affinity map, zoomed out so no answer reads.)
        {kind:'voices',sub:1,title:'We asked neighbors what they needed.',stats:[['72','survey responses'],['11','interviews']],
          proof:[['cubby/research/survey-points.webp','The team’s FigJam board of survey answers: hundreds of sticky notes in columns, with 72 Responses and 514 data points written beside them','Survey data points'],
            ['cubby/research/affinity.webp','The team’s FigJam affinity map of the survey and interview notes, grouped under themes such as Food Trust, Convenience and Stranger Anxiety, with 72 Responses, 11 Interviews, 17 Themes and 719 data points written beside them','Surveys and interviews, affinitized']],
          needs:[['Reachable','Neighbors need something close by and judgment-free.'],['Effortless','Neighbors need sharing to feel effortless.'],['Trusted','Neighbors need to know it’s safe to use.']]},
        {kind:'hmw',hmw:['How might we','Create a way for neighbors to share goods without feeling awkward or uneasy so less goes to waste and fewer go hungry.'],
          cards:[['Social impact','Less waste, neighbors helping neighbors'],['What users told us','Easy, trusted, safe, accessible']]}]},
      // (J, 2026-12-02: "put our sitemap development like testing and finished sitemap and user persona
      // and journeys" back in, approved as proposed. Every word is the final deck's: the archetypes
      // (slides 37-38), the personas with their concerns and needs (41, 54), the journeys (43-66: the
      // thoughts from the journey maps, the rest from the stage slides), the card sort (69-71) and the
      // finished app and kiosk sitemaps (72, 78), rebuilt as text. The journeys leave out the deck's
      // touchpoint row, since the stage names say what happens.)
      // (J, 2026-12-07: "just the persona and the struggles". The archetype cells went, and each bio is cut
      // to two sentences of its own words. Later that day: the struggles beside the needs, lined up, in
      // the deck's style, and under them the deck's own journey map (slides 43 and 56, nodes 258:1481
      // and 99:510, exported 2x and cut to the map; the "-large" copies are the same cut from a 4x
      // export, for the zoom view). The struggles are the deck's concerns (slides 41 and 54); Denise's
      // last one answers two of her needs.)
      {nav:'Personas',parts:[
        {kind:'persona',eyebrow:'Personas',title:'Who we are designing for',
          photo:['cubby/personas/denise.webp','Persona photo for Denise: a smiling woman with grey curly hair checking her phone on a sofa'],
          tag:'Online contributor → In-person patron',name:'Denise Hills',facts:'Age 58, office manager, home cubby at Goodfortune Market',
          bio:'Denise loves baking and lists her extra items on Cubby, some for free and some for a price. While dropping one off at the Cubby hub, she takes a look at the free pantry.',
          quote:'“I think the combination of convenience and you know helping people is important for me.”',
          needs:[['Unsure when she will get paid','Clear payment + pickup confirmation'],['Nervous about scheduling meetups with strangers','Quick drop-off, no meetups'],
            ['Hesitant to take food from the pantry','Reassurance that she can use the free pantry','Visible food safety info']],
          map:['cubby/personas/journey-denise.webp','Denise’s journey map from the team’s deck, in five stages, Item Sold, Cubby Arrival, Item Drop-Off, Browsing Donations and Pantry Pick-Up, with her touchpoints, emotions, thoughts, pain points and the features that answer them','cubby/personas/journey-denise-large.webp']},
        {kind:'persona',photo:['cubby/personas/elena.webp','Persona photo for Elena: a smiling woman in a kitchen holding two bowls of fresh vegetables'],
          tag:'In-person contributor → Online patron',name:'Elena Witt',facts:'Age 34, elementary school teacher, home cubby at Elm St Library',
          bio:'Elena hates wasting food and drops off her extra groceries at the Cubby on her way home. There she learns neighbors sell things through Cubby too, so she makes an account.',
          quote:'“I would need more information on how secure the lockers are and how I know for sure I am going to get my item.”',
          needs:[['Complicated drop-off process','Quick drop-off on her way home'],['Can’t tell if a seller is trustworthy','Reviews for sellers and items'],['Worried the item won’t be as pictured','Accurate item images and descriptions']],
          map:['cubby/personas/journey-elena.webp','Elena’s journey map from the team’s deck, in five stages, Cubby Arrival, Donation Drop-Off, App Exploration, Item Bought and Item Pick-Up, with her touchpoints, emotions, thoughts, pain points and the opportunities they open','cubby/personas/journey-elena-large.webp']}]},
      {nav:'Sitemap',parts:[
        {kind:'statcards',eyebrow:'Card Sort + Sitemap',title:'Building the foundation',lead:'A closed card sort on the Cubby sitemap, run twice, with the tabs revised between rounds.',
          stats:[['30','feature cards',1],['5','navigation bar tabs + “I’m not sure”',1],['12','participants in total, 6 per round, different participants each round',1]]},
        // (J, 2026-12-07: make the four the same shape, a short finding, why, then what we did, under the
        // deck's lime labels in place of the dotted ones. The labels are the deck's, slides 70 and 71.)
        {kind:'changes',labels:['What We Found','What We Changed'],items:[
          ['Browsing needed its own tab','Cards under Explore doubled from 21 to 47','Added an Explore tab'],
          ['Donations scattered across tabs','“Add” sounded like selling only','Put free and priced items on one List screen'],
          ['Pay & report felt lost','Those cards kept drifting to Explore or “not sure”','Moved Pay & report to the item and cubby screens'],
          ['Profile became a catch-all','About 11 of 30 cards ended up there','Kept Profile as the account hub']]},
        {kind:'sitemaps',sub:1,title:'Finished sitemaps',maps:[
          {label:'Cubby App',root:'Cubby App',branches:[
            ['Home',[['Shopping basket',['Pickup instructions','Report an issue']],['My cubby hub location',['Report an issue']],'Local cubby hub inventory',['Cubby hub updates',[],'Being cleaned or serviced'],['Community board',['Interact with a thread','Recipe card'],'Message threads, local events, recipes']]],
            ['Explore',[['My cubby hub location',['Choose new location']],['Basket',['Current item requests']],['Search bar',['Filters']],'Free or for sale toggle','Item cards']],
            ['List',['New listing']],
            ['Messages',[['Conversations',['Item requests','Pickup instructions','Leave a review','Report an issue']]]],
            ['Profile',[['Edit profile',['Change role','Change name','Change location']],'Your impact (food saved)','Reviews and rating',['Your listings',['Item cards']]]]]},
          {label:'Cubby Kiosk',root:'Cubby Kiosk',legend:['Screen','Step / state'],branches:[
            ['Donate an item',[['Add item details',['All cubbies are full',['Item is expired',[],'donation is blocked'],['Confirm item details',[],'cubby opens'],'Thanks for your impact!']]]],
            ['Browse fridge + pantry',[['How it works',[],'steps'],['Browse donations',['Select item',['Confirm pickup',[],'pantry / fridge opens'],'Bon appétit, neighbor!']]]],
            ['Pick up an order',[['Enter code',[['Pickup complete',[],'cubby locks'],['Report a concern',[],'or rate your Cubby']]]]],
            ['Drop off a sale item',['Enter drop-off code',['Photo proof + upload',[],'cubby opens']]],
            ['Volunteer check-in',['Enter code','Cubbies to check',['Cubby opens',[],'volunteer'],'Log temp and photo']],
            ['Report a problem',[['Report form',[],'cubby mode']]]],
            note:[['On every screen','Help, Door didn’t open, New here?, Still there?'],['Shared screen','Pickups, drop-offs and check-ins use one Enter code screen.']]}]}]},
      // (J, 2026-11-30: "lo-fi sketches", not "my lo-fi sketches", and all of them, the app's apart from
      // the kiosk's; the team's lo-fi screens were all different, so the mid-fi screens replace them.
      // The sketches are J's section of the Prototypes file's Lo Fi page, captioned with their frame
      // names and the labels on J's arrows; the mid-fi screens are from the Mids page.)
      {nav:'Design',parts:[
        {kind:'text',eyebrow:'Wireframes',title:'Concept Development'},
        {kind:'sketches',sub:1,noChip:1,eyebrow:'Lo-fi sketches',title:'Every flow mapped out',lead:'From finding an item to getting it out of a cubby, plus how the app hands off to the kiosk.',
          flows:[['App flow',[
              ['cubby/sketch/onb-01-welcome.webp','Onboarding sketch: Welcome','Welcome'],
              ['cubby/sketch/onb-02-how.webp','Onboarding sketch: How it works, in three steps','How it works',''],
              ['cubby/sketch/onb-03-pick.webp','Onboarding sketch: Pick what to do first','Pick what to do first',''],
              ['cubby/sketch/onb-04-find.webp','Onboarding sketch: Find your nearest Cubby on a map','Find your nearest Cubby',''],
              ['cubby/sketch/onb-05-signup.webp','Onboarding sketch: Sign up with a phone number','Sign up',''],
              ['cubby/sketch/onb-06-code.webp','Onboarding sketch: Enter the code','Enter the code',''],
              ['cubby/sketch/onb-07-rules.webp','Onboarding sketch: House rules','House rules',''],
              ['cubby/sketch/onb-08-alerts.webp','Onboarding sketch: Turn on alerts','Turn on alerts',''],
              ['cubby/sketch/onb-09-home.webp','Onboarding sketch: Home, with a Start here checklist','Home, “Start here”',''],
              ['cubby/sketch/onb-10-tip.webp','Onboarding sketch: a one-time tip the first time you open Sell','First-time Sell tip',''],
              ['cubby/sketch/onb-04b-zip.webp','Onboarding sketch: enter a zip code instead','Zip code instead'],
              ['cubby/sketch/onb-05b-browse.webp','Onboarding sketch: browse first, sign up later','Browse first, sign up later'],
              ['cubby/sketch/onb-06b-resend.webp','Onboarding sketch: resend the code','Resend the code'],
              ['cubby/sketch/onb-08b-later.webp','Onboarding sketch: ask about alerts again later','Ask about alerts again'],
              ['cubby/sketch/drop-1-home.webp','Sketch: Near you, with Have extra food or things? and a Donate an item button above free and for-sale items nearby','Home'],
              ['cubby/sketch/drop-2-details.webp','Sketch: Donate an item, with a photo, what it is, a best-by date, allergens and Keep it cold?','Add details','donate'],
              ['cubby/sketch/drop-3-ready.webp','Sketch: Ready to drop off, with the nearest cubby with space and how drop off works','Ready to drop off','next'],
              ['cubby/sketch/drop-4-open.webp','Sketch: You’re at Elm St Library Cubby, with an Open a cubby button','Open a cubby','walks over'],
              ['cubby/sketch/drop-6-live.webp','Sketch: Thanks, neighbor! It’s live, with View listing and Done','It’s live','closes door'],
              ['cubby/sketch/pick-1-near.webp','Sketch: Near you, with a search box, filters and free and for-sale items nearby','Near you'],
              ['cubby/sketch/pick-2-details.webp','Sketch: Sourdough loaf, free, first come, first served, with when it was dropped off and a Get directions button','Item details','tap'],
              ['cubby/sketch/pick-2b-taken.webp','Sketch: Already taken, for when someone else got the item first','Already taken','already taken'],
              ['cubby/sketch/pick-7-thanks.webp','Sketch: Say thanks in the app, with quick replies and a note for the neighbor who shared it','Say thanks'],
              ['cubby/sketch/pick-8-received.webp','Sketch: the sharer’s Inbox: Your sourdough loaf was picked up, with the thank-you note','Thanks received','']]],
            ['Kiosk flow',[
              ['cubby/sketch/pick-3-kiosk-home.webp','Kiosk sketch: Hi, neighbor! with four choices: Donate an item, View donations, Drop off sale and Pick up order','Locker home',undefined,1],
              ['cubby/sketch/pick-4-kiosk-browse.webp','Kiosk sketch: Free right now, a list of items with a Take it button on each','Browse donations','view donations',1],
              ['cubby/sketch/pick-5-kiosk-opens.webp','Kiosk sketch: 05 is open, take your sourdough and close the door','Cubby opens','take it',1],
              ['cubby/sketch/pick-6-kiosk-thanks.webp','Kiosk sketch: Picked up! Enjoy, neighbor, with three ways to say thanks','Say thanks','closes door',1],
              ['cubby/sketch/drop-5-kiosk-opens.webp','Kiosk sketch: 05 is open, place your sourdough inside and close the door','Cubby opens (drop off)',undefined,1]]]]}]},
        // (The mid-fi app and kiosk strips that followed went at J's request, 2026-12-07.)
      // (J, 2026-12-01: "introduce our branding, like the brand color, typography, like design system",
      // before the testing, so the jump from the gray mid-fi to the green hi-fi screens is explained.
      // Every name, value and line is the team's: the style guide frames on the Prototypes file's Visual
      // Design System page (775:709 to 778:781), its Logos and Graphics frames, and the gray styles'
      // names. Fat Frank Heavy is an Adobe font, so its specimen is a picture of the guide's own sample;
      // the components are cut from the guide's boards.)
      {nav:'Branding',parts:[
        {kind:'style',eyebrow:'Branding',title:'Cubby Visual Style Guide',lead:'The Cubby palette. Mostly Eggshell, with Evergreen for action, Oatmeal for warmth and Lime as the accent.',
          cls:'work-style--cubby',canvas:'#FEFBF2',ink:'#2A2523',accent:'#14603A',family:'Nunito Sans',iconCard:1,
          marks:[['Logo',[['cubby/brand/wordmark.webp','The Cubby logo: Cubby in heavy black letters beside a lime green locker door','Wordmark',56],
              ['cubby/brand/logomark.webp','The Cubby logomark: a lime green locker door with a dark green dot for its handle','Logomark',56]]],
            ['Graphics',[['cubby/brand/oats.webp','Oats, the Cubby mascot: a round, pale yellow bird','Oats',116],['cubby/brand/clipboard.webp','A clipboard with a checklist','Clipboard',74],
              ['cubby/brand/thermometer.webp','A thermometer','Thermometer',88],['cubby/brand/timer.webp','A pink timer','Timer',89],
              ['cubby/brand/envelope.webp','A yellow envelope','Envelope',85],['cubby/brand/spray.webp','A purple spray bottle','Spray bottle',82]]]],
          colors:[['Brand colors',[['Evergreen','#14603A','Primary actions, headers'],['Lime','#B9DE55','Highlights, tags, selected'],['Eggshell','#FEFBF2','Backgrounds'],
              ['Oatmeal','#F2E8D3','Cards and tiles'],['Black','#2A2523','Text'],['Tomato','#C0392B','Errors, alerts, urgent']],1],
            ['Category colors',[['Yellow','#FCCF36','Food'],['Orange','#F97814','Household & tools'],['Pink','#FEB2D2','Clothing & kids'],['Lilac','#B1AAFE','Books & media'],['Mint','#77D6B0','Plants & other']]],
            ['Grays',[['Gray 80','#55514F','Secondary text'],['Gray 60','#7F7C7B','Placeholder'],['Gray 40','#AAA8A7','Input border'],['Gray 20','#D4D3D3','Disabled, borders'],['Gray 10','#EAE9E9','Dividers']]]],
          type:[['Fat Frank Heavy','Titles and headlines',['cubby/brand/fatfrank.webp','Share what you have, set in Fat Frank Heavy',535],'display'],['Nunito Sans','Everything else','Neighbors sharing food and goods.','body']],
          icons:['Icons','Lucide, 24 px grid, 2 px rounded stroke. Birdhouse is custom, for Home.',
            ['birdhouse','search','plus','message','user','basket','map-pin','clock','gift','heart'].map(n=>[`cubby/brand/icon-${n}.webp`,`${n} icon`])],
          comps:['Components',[
            [['Buttons',[['cubby/brand/btn-primary.webp','Primary button: Continue, white on Evergreen',338],['cubby/brand/btn-secondary.webp','Secondary button: Continue, outlined in Evergreen',338],
              ['cubby/brand/btn-destructive.webp','Destructive button: Continue, white on Tomato',338],['cubby/brand/btn-link.webp','Link: Browse first, sign up later',217]]]],
            [['Filter chip',[['cubby/brand/chip-all.webp','Filter chip, selected: All',68],['cubby/brand/chip-free.webp','Filter chip: Free',78],['cubby/brand/chip-forsale.webp','Filter chip: For sale',104]]],
              ['Category chip',[['cubby/brand/cat-food.webp','Category chip: Food',75],['cubby/brand/cat-household.webp','Category chip: Household & tools',177],['cubby/brand/cat-clothing.webp','Category chip: Clothing & kids',152],
                ['cubby/brand/cat-books.webp','Category chip: Books & media',150],['cubby/brand/cat-plants.webp','Category chip: Plants & other',146]]],
              ['Status badge',[['cubby/brand/badge-ready.webp','Status badge: Ready',76],['cubby/brand/badge-checked.webp','Status badge: Checked today',132],['cubby/brand/badge-attention.webp','Status badge: Needs attention',140]]]],
            [['Item card',[['cubby/brand/item-card.webp','Item card: Sourdough loaf, Cubby 12, ready after 5 pm, with a Food chip',370]]],
              ['Bottom tab bar',[['cubby/brand/tabbar.webp','Bottom tab bar: Home, Explore, List, Messages and Profile, with Home active',382]]]]]]}]},
      // (J, 2026-12-01: "the user testing should be separate": Round 1 first, then the refined version
      // and its test. So each round is a section of its own, laid out the same way: how we tested, with
      // photos and that round's FigJam board, then what the round found. Round 2 ends with the result.)
      {nav:'Round 1 Test',parts:[
        {kind:'text',eyebrow:'User Testing',title:'Round 1 testing',lead:'10 users tested.'},
        // (J, 2026-12-01: "put what kind of testing we did in round 1 and round 2 and show them some
        // visuals". From the team's moderator guides for both rounds (FigJam User Testing page, sections
        // 1777:2090 and 2116:7509), their session boards (ROUND 1 1858:4016 and ROUND 2 2066:4264, 10
        // sessions each with an SUS and NPS sheet per participant) and the photos on the deck's User
        // Testing slide (234:30). The boards are exported small, so no name in them reads. Both photos
        // are Round 1 sessions: they're on its board. Each board's two rows of five sessions are laid
        // side by side in the -strip copy, so a round fits across the column; phones get the board.)
        {kind:'tested',sub:1,title:'How we tested',lead:'The same test in both rounds, on the first hi-fi prototype and then the second.',
          facts:CUBBY_FACTS,
          photos:[['cubby/testing/phone.webp','A participant trying the Cubby prototype on a phone at a kitchen counter'],['cubby/testing/laptop.webp','A participant trying the Cubby prototype on a laptop']],
          boards:[['cubby/testing/round1-strip.webp','The team’s FigJam notes from the 10 Round 1 sessions, a notes table and an SUS and NPS sheet for each participant, shown too small to read','Round 1, 10 sessions','cubby/testing/round1.webp']]},
        // (J, 2026-12-07: simpler text on both rounds' cards, one short line under each finding.)
        {kind:'findings',sub:1,title:'First hi-fi iteration',
          items:[['Checkout felt confusing','People didn’t know why they had to message the seller.',['cubby/app/r1-basket.webp','Round 1 basket: a bag of apples marked Accepted, with Message and Checkout buttons side by side']],
            ['Posting was hidden','The add button sat inside the board’s prompts.',['cubby/app/r1-board.webp','Round 1 community board: this week’s prompt and the latest posts, with no button to add your own']],
            ['Free and donated got mixed up','That caused confusion at kiosk drop-off.',['cubby/app/r1-list.webp','Round 1 List an item: photos, a name, then Free or Sell it chips halfway down the form']]]}]},
      // (J, 2026-12-01, later: Round 2 laid out like Round 1, without the recordings of the coded app: how
      // we tested with photos from the Round 2 sessions, what the round found, then the result. The
      // photos are P01 and P05 on the team's ROUND 2 board (neither shows a face; P01 is cropped below
      // the TV). The three cards are the deck's Round 2 Insights (slide 94), each with the detail the
      // team's Round 2 Insights board (FigJam 2252:6397) gives for it, beside the Round 2 screen.)
      {nav:'Round 2 Test',parts:[
        {kind:'text',eyebrow:'User Testing',title:'Round 2 testing',lead:'10 users tested.'},
        {kind:'tested',sub:1,title:'How we tested',
          facts:CUBBY_FACTS,
          photos:[['cubby/testing/r2-couch.webp','A participant on a couch trying the Cubby prototype on a phone, seen from behind'],['cubby/testing/r2-table.webp','A participant trying the Cubby prototype on a phone lying on a table']],
          boards:[['cubby/testing/round2-strip.webp','The team’s FigJam notes from the 10 Round 2 sessions, a notes table and an SUS and NPS sheet for each participant, shown too small to read','Round 2, 10 sessions','cubby/testing/round2.webp']]},
        {kind:'findings',sub:1,title:'Second hi-fi iteration',
          items:[['Checkout is clear','Messaging the seller became optional, and people knew their pickup code, Cubby and steps.',['cubby/app/basket.webp','Round 2 basket: Blueberry muffins with a Check out button, and Chat to make an offer under it']],
            ['Posting is easier to find','Most people reached Add yours without searching.',['cubby/app/board.webp','Round 2 community board: this week’s prompt, Share your favorite fall recipe, with an Add yours button']],
            ['Reviews are easy to reach','They open from the listing, the seller or the basket.',['cubby/app/listing.webp','Round 2 listing for Blueberry muffins: Expires by Fri, Nov 6, and the seller row, whose rating opens the reviews']]]},
        // The deck's Round 1 and Round 2 numbers for the tasks it measured, then SUS and NPS (slide 95).
        {kind:'results',sub:1,title:'Validation',
          rows:[['Find something for sale near you','8 of 10 found it easily','10 of 10 found it easily'],
            ['Find a review','2 of 10 found it easily','9 of 10 found it easily'],
            ['List or donate an item','3 of 10 mixed up Free and Sell','10 of 10 listed it easily'],
            ['Explore community board and post a recipe','4 of 10 posted easily','9 of 10 posted easily']]},
        // (J, 2026-12-07: say what each score is. These are the scales' standard ranges.)
        {kind:'statcards',cols:2,stats:[['83 → 90.75','How easy it was to use. System Usability Scale (SUS) score out of 100, Round 1 vs Round 2',1],
          ['60 → 80','How likely people were to recommend it. Net Promoter Score (NPS) from −100 to 100, Round 1 vs Round 2',1]]}]},
      // (J, 2026-12-01: the final iteration belongs in the deliverables: "put final deliverables and then
      // show the high fidelity, like the flow of the app, and then introduce the Cubby hub, and then the
      // Cubby kiosk flow". The coded app that played here before is gone: "we don't need to show it".)
      {nav:'Deliverables',cls:'work-section--roomy',parts:[
        {kind:'text',title:'Final deliverables'},
        // The final (Round 2) app prototype tapped through like the kiosk, a flow per clip: its Figma
        // frames with the prototype's own tap targets (scratchpad cubby/avid/avid.mjs). The buttons are
        // the prototype's own section names; the lead is the app's welcome screen.
        {kind:'reel',device:'phone',dir:'assets/video/cubby-app-flow/',eyebrow:'Cubby app',title:'App flow',lead:'Leave it in a Cubby locker nearby. Neighbors pick it up with a code. No meetups.',
          clips:[['onboarding','Onboarding','Onboarding in the Cubby app: Share extra food and things with your neighbors, Get started. How Cubby works. Make your Cubby account. Where should we text your codes? Enter the 4-digit code. Pick your home Cubby. Get your codes and alerts. Hey neighbor!','cubby/app-flow/onboarding.webp'],
            ['explore','Explore','Explore in the Cubby app: search food and items near you, tap Muffins, then Blueberry muffins, $3, at Goodfortune Market.','cubby/app-flow/home.webp'],
            ['basket','Basket and checkout','Basket and checkout in the Cubby app: Add to basket ($3). Check out. Check your order, Place order. Paid! Your muffins are ready to pick up, with the pickup code.','cubby/app-flow/basket.webp'],
            ['list','List an item','List an item in the Cubby app: Are you giving it away or selling it? Give it away. What are you sharing? Where will you drop it off? Your muffins are listed, Get drop-off code. Drop it off at Goodfortune Market, Done.','cubby/app-flow/home.webp'],
            ['board','Community board','Community board in the Cubby app: Seasonal recipe swap, Add yours. Share your fall recipe: Spiced pear oatmeal bake, Post to board. Thanks, Jordan! View my post.','cubby/app-flow/home.webp'],
            ['volunteer','Volunteer Hub','Volunteer Hub in the Cubby app: Volunteer hub, Browse all open tasks. Open tasks, Claim. Added to your hub, today. Safety check, Mark done.','cubby/app-flow/volunteer.webp']]},
        {kind:'hub',eyebrow:'Cubby Hub',title:'Meet the Cubby hub',lead:'A neighborhood locker that makes sharing food easy.',
          // (J, 2026-11-30: show the hub all the way around, the views switching every few seconds)
          views:[['cubby/hub/front.webp','Front','The front of the Cubby hub: lockers on the left, the kiosk screen in the middle, then open pantry shelves and a glass-door fridge full of food'],
            ['cubby/hub/side-right.webp','Right side','The right side of the Cubby hub: a tall green panel with a vent at the bottom and a light and camera under the canopy'],
            ['cubby/hub/side-back.webp','Back','The back of the Cubby hub: plain green panels with a dark service door and a vent'],
            ['cubby/hub/side-left.webp','Left side','The left side of the Cubby hub: a tall green panel with a vent at the bottom and a light and camera under the canopy'],
            ['cubby/hub/side-top.webp','Top','The top of the Cubby hub: solar panels across the canopy']],
          parts:[['Lockers','Pick up with a code'],['Kiosk','Guides every step'],['Pantry','Free food to take'],['Fridge','Fresh food, checked daily']]},
        // (J, 2026-11-30: not the testing rows, "just show cubby kiosk flow": one big kiosk screen playing
        // the Round 2 prototype tapped through, every flow in turn, starting with donating. The clips are
        // the Figma frames with the prototype's own tap targets, timers and dissolves, made by
        // scratchpad cubby/kvid/kvid.mjs; the buttons use the kiosk's own words.)
        {kind:'reel',device:'kiosk',dir:'assets/video/cubby-kiosk/',eyebrow:'Cubby kiosk',title:'Kiosk flow',lead:'Pick up, drop off, donate, or take something free. No account needed.',poster:'cubby/kiosk/home-big.webp',
          clips:[['donate','Donate an item','Donate an item on the kiosk: What are you leaving? Food. Put it in the Pantry or Fridge, then Done. Thanks, neighbor!'],
            ['take','View donations','View donations on the kiosk: Free right now, Take it on the kids’ books. Cubby 05 is open. Picked up! Enjoy, neighbor.'],
            ['order','Pick up order','Pick up order on the kiosk: Enter your code, then Enter. Cubby 07 is open. Picked up!'],
            ['sale','Drop off sale','Drop off sale on the kiosk: Enter your code, then Enter. Cubby 07 is open. Dropped off!'],
            ['volunteer','Volunteer check-in','Volunteer check-in on the kiosk: Enter your code. Daily check, 3 stops: Check the Pantry and Fridge, Next, Log this check, Save and update the list, then Finish check. Check done!'],
            ['help','Help','Help on the kiosk: How can we help? A cubby didn’t open. Cubby 05 didn’t open, Report a problem. Report a problem, Send report. Report sent.']]},
        // The team's vision video (J sent it 2026-11-26: 2:08, 1080p, captions in the picture). Its
        // cover is the frame at 19.5 s, the Cubby on its street with the kiosk on screen.
        {kind:'video',sub:1,title:'Vision video',src:'assets/video/cubby-vision.mp4',poster:'cubby/vision-poster.webp',label:'Cubby vision video, about 2 minutes, with captions'},
        {kind:'pictures',cls:'work-pictures--poster',images:[['cubby/look/poster.webp','The Cubby poster: the logo, Nourish your community, one neighbor at a time, phones showing the app and the hub'],['cubby/look/post-2x3.webp','A poster: Your block’s new cubby, with the hub and phones showing the app']]},
        // (J, 2026-11-30: the green poster cropped to the white one's 2:3 so they line up, both filling the
        // column, then one wide poster; the other four and the "Also delivered" line went)
        {kind:'pictures',cls:'work-pictures--look',images:[['cubby/look/share.webp','A wide poster: Cubby helps neighbors share extra food and goods through lockers on their block, with two phones and Oats the bird']]}]},
      // (J, 2026-12-07: the social impact moved here from its own section after Round 2, in place of the
      // three next-step cards; "Make it work" went, since the app is already built, and Expand the
      // network and Scale stay under it.)
      {nav:'Next & Reflection',parts:[
        {kind:'statcards',cols:2,eyebrow:'Next Steps',title:'What’s next for Cubby?',lead:'Our goal is a 10-Cubby pilot, 1 Cubby in each of 10 neighborhoods.',
          stats:[['about 15 t','of food saved a year (projected), about what an average UK community fridge saves in a year',1],['about 67 t','of CO₂ avoided a year (projected)',1]],
          caption:'Projected from 10 Cubbies × about 4 kg of food a day × 365 ≈ 14.6 t a year. Carbon uses EPA WARM v16, 4.59 kg CO₂e per kg of food. The UK average is 10,438 t across 700+ fridges, just under 15 t each (Hubbub, 2024).'},
        {kind:'grid',items:[['Expand the network','Partner with local food banks, markets, bakeries and volunteers'],['Scale','Open Cubby locations across the country']]},
        // J asked for the reflection to be written for them (2026-11-26), and on 2026-12-07 for what J
        // learned and what was hard, with no testing in it. Drafted only from what this case study
        // shows (three places for one service, a walk-up kiosk with no account). J to check it.
        {kind:'text',sub:1,title:'Reflection',body:[
          'The hardest part was making one service work across an app, a locker hub and a kiosk. A choice like giving something away had to look and work the same in all three. The kiosk was hard in its own way. People walk up with no account and little time, so every screen had to make sense at a glance.',
          'I learned that an app, a hub and a kiosk only feel like one product when every choice means the same thing in all three. I also learned to design for the moment. At the kiosk, that meant four big choices and the same help on every screen.']}]},
    ]},
  {id:'content-plus',name:'ContentPlus',icon:'content-plus/thumb.jpg',page:['Case study','projects/content-plus.html'],
    kicker:'Student Team Project',title:'ContentPlus',
    hero:['content-plus/cover.jpg','ContentPlus 2.0 on a phone and a tablet standing on a yellow plinth, both showing the kids’ home screen'],
    meta:[['Year','2025'],['Duration','10 Weeks'],['Team','3 people'],['My Roles','UI Design, UX Research, Visual Design']],
    sections:[
      {nav:'Overview',kind:'text',title:'Overview',body:[
        'Parents use technology to babysit their kids while doing chores and activities. Because educational content doesn\'t capture their children\'s attention, parents often feel guilty about giving their children screen time. ContentPlus is a platform with vetted educational videos, games, and activities that children want to play with. It includes key features like parental controls, a connection to your child\'s schoolwork, and a secure way for them to play with friends. It\'s the ideal solution for guilt-free screen time.'],
        list:['My contribution',['The original project was a team of three: we did the research, sketches, wireframes and user testing together.','ContentPlus 2.0 is my own redesign. The screens under Introducing ContentPlus and the style guide are from it.']]},
      {nav:'Discovery',kind:'pair',quote:['Our Strategy','How might we make children\'s TV interactive and educational?'],cards:[
        ['Problem Space','Screen time, specifically YouTube, is a significant part of modern life. But excessive screen time comes with consequences.'],
        ['The Proposal','An educational app that keeps kids engaged through a variety of media, including videos, games, and interactive activities']]},
      {nav:'Research',kind:'groups',eyebrow:'Research',title:'Understanding The Problem',
        lead:'We sent out cultural probe kits, conducted observational studies, and held interviews with parents, grandparents, and aunts to better understand children’s screen time usage and how parents use technology in their daily lives.',
        // (J, 2026-12-09: research parts need visuals. Each method shows its artifact from projects/content-plus.html,
        // with that page's descriptions, and User Testing shows the eight mid-fi wireframes the page says were tested.)
        groups:[['Interviews',['Devices are often used as a babysitter','TV is the most used device','Technology is essential in 2025','Chores done in a short amount of time'],
            ['framer/NPmkTqUkdrFoIcOA00GHnXlNio-1024.webp','framer/NPmkTqUkdrFoIcOA00GHnXlNio-2048.webp',2103,1677,'Affinity map of sticky notes from our interviews']],
          ['Observation Studies',['Fewer features than YouTube','Most videos are reviewed by AI','Minimal parental controls','Large variety of content'],
            ['framer/yUNlA9bYCRJjSe9W91Z6aCMk4M-1024.webp','framer/yUNlA9bYCRJjSe9W91Z6aCMk4M-2048.webp',2103,1578,'Screenshot of a kids’ video app studied during observation']],
          ['Cultural Probe',['Screens are used while doing chores','Location affects screen use','Less screen time away from family','Screens are used to occupy children'],
            ['framer/YFgkL9Vy5xw5QrgspUtnRzvwL18-1024.webp','framer/YFgkL9Vy5xw5QrgspUtnRzvwL18-2048.webp',965,772,'Completed cultural probe question sheets']]]},
      {nav:'User Testing',kind:'grid',eyebrow:'User Testing',title:'User Testing Results',
        lead:'We tested our mid-fidelity wireframes with six users to check the navigation and main user flow.',
        tested:['Mid-Fi Wireframes',[['framer/khYwdFaq47M8CCTW6Tcc9wK6E-1024.webp','',473,1024,'Mid-fidelity wireframe of the menu, with Account, Parents, Preferences and Settings'],
          ['framer/QIV51TzNfCR2E3j24v3GtalFw-1024.webp','',473,1024,'Mid-fidelity wireframe of the account page, with Profile, Interests and School'],
          ['framer/yIy4xohvlXQYXLjly5STOUiJzJY-1024.webp','',473,1024,'Mid-fidelity wireframe of the social page, with three friends and Play with Friends, Send Notification and Add Friends'],
          ['framer/aLPnh2lYNhqZYHCOL3fGnM2Qrg-1024.webp','',473,1024,'Mid-fidelity wireframe of the login form'],
          ['framer/5UGc61dgAJLecbNs1VPx8RllwKg-1024.webp','',473,1024,'Mid-fidelity wireframe of the home screen, with Suggested, Favorites and Continue Watching rows'],
          ['framer/Z18XtyEPg59mxfb67dAjFmnFqXg-1024.webp','',473,1024,'Mid-fidelity wireframe of a video page, How T. Rex’s Hunt by Krazy Koala'],
          ['framer/gWPIyI0pcRoOrgy2za3ANHxXO0-1024.webp','',473,1024,'Mid-fidelity wireframe of search, with recent searches above the keyboard'],
          ['framer/LPjiwJFqc1av1dajXGwD9J9nHI-1024.webp','',473,1024,'Mid-fidelity wireframe of a class page, with Teacher Recommendations and Classmates are Watching']]],
        items:[['Content','Expanding video, activity, and game options'],['Onboarding Experience','Providing a smooth introduction for new users'],['Navigation','Ensuring consistent and easy navigation'],
          ['Parental Controls','Offering clear and detailed options for parents'],['Profile Section','Simplifying the profile with an active status']]},
      {nav:'Final Delivery',kind:'screens',eyebrow:'Final Delivery',title:'Introducing ContentPlus',shots:[
        ['content-plus/screens/onboarding-welcome.jpg','Welcome'],['content-plus/screens/onboarding-home-or-school.jpg','Home or school'],['content-plus/screens/videos-home.jpg','Home'],
        ['content-plus/screens/videos-playing.jpg','Playing'],['content-plus/screens/coplay-game.jpg','Play'],['content-plus/screens/parental-menu.jpg','Menu']]},
      {nav:'Device',kind:'figure',title:'ContentPlus Device',body:'We also proposed a dedicated ContentPlus device that runs only our app.',
        img:['content-plus/device-front.jpg','The ContentPlus device: a tablet in a chunky yellow case showing the kids\' home screen, with Koko peeking over the top']},
      {nav:'Reflection',kind:'text',title:'Reflection',body:[
        'Testing our mid-fidelity wireframes with six users helped us identify issues and improve the design early, before we moved to the final visuals. The feedback centered on five areas: expanding video, activity, and game options; a smooth introduction for new users; clear and detailed options for parents; consistent and easy navigation; and a simpler profile with an active status. That early round of testing gave us a strong foundation for the final design.']},
    ]},
  // The dashboard carries its whole case study too, laid out to scan (the interactive simulator
  // stays on the page; the room links to it).
  {id:'hmi',name:'Motorcycle Dashboard HMI',icon:'framer/3WinJVulNQwWIQ1isblfTQpUG5k-1024.webp',page:['Case study','projects/vibe-coding.html'],
    title:'Designing an Embedded Motorcycle Dashboard',
    tagline:'Glanceable hierarchy, riding guard rules and alert priority for a 4-inch Harley-Davidson Sportster S display, prototyped in code with AI',
    hero:['framer/3WinJVulNQwWIQ1isblfTQpUG5k-2048.webp','The prototype dashboard: a round instrument cluster reading 0 MPH'],
    meta:[['Role','UX Designer / AI-assisted prototyper'],['Tools','Claude, Codex, ChatGPT'],['Focus','Embedded UI, state machines, interaction logic']],
    // (No 30-second top since J, 2026-12-10: "remove the entire summary boxes", as on Cubby.)
    sections:[
      {nav:'Overview',kind:'decisions',title:'Overview',
        lead:'A rider can only spare this 4-inch screen a glance, so the project came down to three design decisions:',
        items:[['what the rider must be able to read at a glance',HMI_SHOT.home,'Stage 29 prototype, Home state','Home'],
          ['what the bike should refuse to do while it’s moving (Settings locks while riding)',HMI_SHOT.locked,'Stage 29 prototype, Settings locked state','Settings locked'],
          ['which alert wins when two arrive at once, like a low-fuel warning during an incoming call',HMI_SHOT.lowfuel,'Stage 29 prototype, Low Fuel overlay state','Low Fuel overlay']],
        body:['I defined those states, guard rules and overlay priorities, then used AI coding tools to build them into a working HTML, CSS and JavaScript prototype, and tested the builds against a written checklist instead of trusting how they looked. The final build passed 88 of 90 manual checks.']},
      {nav:'Project Challenge',kind:'grid',numbered:true,eyebrow:'Project Challenge',title:'This was not a normal app screen',
        lead:'The prototype was a 4-inch digital motorcycle dashboard. That meant I had to think about rider attention, physical controls, safety rules, and what should happen when several system events happen at once.',
        items:[['Glanceable by design','The rider cannot look away for long, so the dashboard needed clear hierarchy and fast recognition.'],
          ['Physical controls','The UI had to work through motorcycle controls like Page, Home, Trip, and D-pad input instead of touch.'],
          ['Riding guard rules','Some features, especially Settings and Diagnostics, needed to lock or change behavior while riding.'],
          ['Priority overlays','Low fuel, incoming calls, and prompts needed interruption rules so the rider always sees the highest-priority event.'],
          ['Small screen, big system','The interface only had five main sections, but the logic underneath included states, triggers, guards, overlays, and edge cases.']]},
      {nav:'My Process',kind:'steps',eyebrow:'My Process',title:'Analyze → document → build → test → repeat',
        lead:'I treated vibe coding as a learning loop, not a shortcut. Each prompt became a design decision, and each failure told me what I had not explained clearly enough yet.',
        steps:[['Analyze','I studied the dashboard structure, rider context, and safety constraints.'],['Document','I mapped sections, controls, states, overlays, and guard rules.'],
          ['Build','I used AI to create working HTML, CSS, and JavaScript prototypes.'],['Test','I tested the output with checklist criteria instead of trusting the visual result.'],
          ['Repeat','I updated prompts and prototype logic based on what failed.']],
        loop:'back to analyze'},
      {nav:'Iterations',kind:'iterations',eyebrow:'Iteration Process',title:'From prompting to system thinking.',
        lead:'At the beginning of this project, I thought the hardest part would be building the dashboard interface. After three iterations, I realized the bigger challenge was learning how to communicate system logic clearly enough for AI to build it without guessing.',
        body:'Each iteration taught me something different. The first showed me the limits of a generic prompt. The second helped me understand the cost of long chats, token limits, and visual replication problems. The final iteration with Codex gave me the strongest result, but it also proved that AI still needs detailed guidance, testing, and human decision-making.',
        compare:['How close each iteration got','Same frame, same scale',[
          ['Iteration 1','framer/pKgCeeavTuVpLTJjlRHfO5AE5G8-1024.webp','Iteration 1 prototype screen','Iteration 1: useful for testing logic direction, but not visually close enough.'],
          ['Iteration 2','framer/0pqKxf2epsZH2GHxF4iR9RE2BHk-1024.webp','Iteration 2 prototype screen','Iteration 2: closer circular structure, but the lower notch and proportions still needed work.'],
          ['Iteration 3','framer/5yVjq5M5txb6Pkw3o458a6mjI-1024.webp','Iteration 3 home page','Iteration 3: Home page'],
          ['Real Sportster S','framer/D8lnO25Pv5egG1p5e3wVPiQpt2M-1024.webp','Photo of the real Harley-Davidson dashboard','Actual Sportster S reference image used to judge shape, hierarchy, and visual accuracy.']]],
        items:[
          {label:'Iteration 1 / Claude Sonnet 4.6',title:'Starting with the logic',
            takeaway:'Prompting is part of the design process. I should have asked Claude to plan first, break the project into smaller parts, and ask me questions before making decisions.'},
          {label:'Iteration 2 / Claude Opus 4.7',title:'Trying to improve the visual design',
            takeaway:'AI is not always good at visual precision, especially when the design depends on specific shapes, spacing, and proportions. A fresh chat, a clear plan, and smaller prompts produced better results than one long overloaded conversation.'},
          {label:'Iteration 3 / Codex GPT-5.5',title:'Building the strongest prototype',
            takeaway:'Codex gave me the strongest result, but it still required constant direction. The biggest improvement came from combining clear system documents, better reference images, smaller tasks, and visual markup.'}]},
      {nav:'Measured',kind:'score',eyebrow:'How I Measured The Prototype',title:'AI checklist plus manual testing.',
        lead:'To measure the prototype, I used two types of testing: an AI-assisted checklist and my own manual review. The checklist helped me evaluate structure and logic, while manual testing helped me catch visual and interaction problems that were easier to notice by actually using the prototype.',
        methods:[['AI checklist testing','The checklist turned the prototype into measurable criteria instead of relying only on opinion. It helped me check expected logic, states, guard rules, overlays, and page structure.'],
          ['Manual testing','Manual testing helped me evaluate the prototype like a designer. I could see when shapes overlapped, when the hierarchy felt off, or when something technically worked but did not feel polished.'],
          ['What I learned from both','The checklist was best for structure and logic. Manual testing was best for visual quality, interaction feel, and whether the design matched my intention.']],
        score:['FINAL MANUAL SCORE','88 / 90','97.78% passed on the Stage 29 manual checklist.'],parts:[['Appearance','20 / 21'],['Manual logic','68 / 69'],['Failed','2'],['Untestable','0']]},
      // (2026-12-07, J: "put the final prototype under final manual score". It had come right after the
      // three decisions; now the score says how it did and the simulator lets you try it. Its old title
      // and lead, "Stage 29 tested the full system…", went at J's request, so "Try the logic" leads.)
      // (2026-12-10, J: "remove the states I checked with the screens". The simulator steps through the same states.)
      {nav:'Final Prototype',kind:'prototype',eyebrow:'Final Prototype',title:'Try the logic',
        lead:'Press Page to step through the five sections, then switch between Riding and Parked to see the guard rule lock or unlock Settings. Raise Low Fuel or Incoming Call to interrupt the screen with an overlay, or raise both to find an edge case.'},
      // (2026-12-07, J: "Why vibe coding was harder" and "The realization" said what the reflection said,
      // so the three are one, cut down to J's own points. The Sportster photo they had is in Iterations.)
      {nav:'Reflection',kind:'text',eyebrow:'Final Reflection',title:'Visual similarity was not enough',
        body:['AI tools are good at common requests like an app or a landing page, and an embedded motorcycle dashboard is not one of those. Claude, Codex and Figma Make could draw a screen that looked close. What they struggled with was the logic underneath, like what should happen when the rider presses Page during a Low Fuel warning while the bike is moving.',
          'That changed how I think about UX screens. Static screens never have to answer what happens next, but code does. I had to think like an engineer as much as a designer and describe states, guard rules and overlays, not only how the UI looks. AI helped me build faster, but I still decided what counted as good, what was unsafe and what needed testing.']},
    ]},
  {id:'finra',name:'FINRA x SCADpro',icon:'framer/j90JLu2USyq46GRLYCzX1TgsCc-1024.webp',page:['Summary','projects/finra-scadpro.html'],
    kicker:'Sponsored student team project, NDA summary',title:'FINRA x SCADpro',
    hero:['framer/j90JLu2USyq46GRLYCzX1TgsCc-1024.webp','FINRA x SCADpro'],
    meta:[['When','Jan–Mar 2026'],['Team','22 people'],['Role','UX Designer']],
    sections:[
      // (J, 2026-12-10: My contribution first, above the overview, as on Cubby. It had its own My Role section,
      // "UX Designer on a 22-person team", which held only this list; the top still says UX Designer and 22 people.)
      {nav:'Overview',kind:'text',title:'Overview',note:['This project is under NDA, so this page shows no screens or confidential details.','It covers what I can share. I’m glad to walk through my role and process in an interview.'],
        list:['My contribution',['Worked on research and early design concepts for clearer, role-based flows, so each kind of user could get into FINRA’s logged-in systems and move between them.',
          'Researched AI and chatbot use cases, and turned the findings into data-backed recommendations.','Co-created the team’s process book and handoff documentation.']],
        body:['SCADpro is SCAD’s design studio, where student teams take on briefs from partner organizations. For FINRA, a 22-person multidisciplinary team spent January to March 2026 exploring a unified login and dashboard for FINRA’s logged-in systems.']},
      {nav:'The Brief',kind:'text',eyebrow:'The Brief',title:'One way in, for very different people',body:[
        'FINRA’s logged-in systems serve broker-dealer staff, investors and other regulators, each with their own tasks and their own level of access, across more than one platform. The question was what a more unified experience could look like within real-world constraints: one login and dashboard, with clearer role-based flows, that helps each person find their way, finish their task, and see only what their role permits.']},
      {nav:'Process',kind:'steps',eyebrow:'Process',title:'Research first, then concepts',
        lead:'The work moved from research into early design exploration, and closed with handoff documentation for FINRA.',
        steps:[[null,'Research, including AI and chatbot use cases.'],[null,'Recommendations grounded in that research.'],[null,'Design concepts for a unified, permission-based login and dashboard.'],[null,'A process book and handoff documentation.']]},
      {nav:'Outcome',kind:'text',eyebrow:'Outcome',title:'What FINRA received',body:[
        'FINRA received the team’s design concepts and research-backed recommendations, with a process book and handoff documentation.']},
      // J's photos from the project (2026-11-26; no screens in them but the title), laid out like
      // the Moments section of a teammate's FINRA page J pointed to: J's portrait tall on the left,
      // three more stacked beside it. The third value keeps each one's faces in its wide frame.
      {nav:'Moments',kind:'pictures',title:'Moments from the project',cls:'work-pictures--moments',images:[
        ['finra/jamiyan.webp','Jamiyan in a FINRA x SCADpro T-shirt in front of the FINRA x SCADpro screen'],
        ['finra/team-all.webp','The FINRA x SCADpro team together in front of a screen showing FINRA x SCADpro','50% 94%'],
        ['finra/team.webp','Jamiyan, far right, with five others from the project in front of the FINRA x SCADpro screen','50% 30%'],
        ['finra/security.webp','Jamiyan, right, and a teammate posing as security guards, in sunglasses and Security badges, at the glass doors of a room set up with rows of chairs','50% 20%']]},
    ]},
  // Other projects (J, 2026-11-26): the lake keeps four projects, and ContentPlus and FINRA lie
  // together on it as one stack that opens this page of both (J's name for the group).
  {id:'other',name:'Other projects',icon:'lake/other-icon.webp',title:'Other projects',group:['content-plus','finra']},
];
export const WORK_IDS=WORK.map(w=>w.id);
const byWork=Object.fromEntries(WORK.map(w=>[w.id,w]));
// The dock: the four projects, then the group. "Next project" goes through every case study (the
// group's two after the four) and comes back round. Newest first since 2026-12-03 (it was Liminal,
// SoundCloud, Cubby, the dashboard), the same order as the lake's grid.
const DOCK=['cubby','soundcloud','hmi','liminal','other'];
const NEXT=['cubby','soundcloud','hmi','liminal','content-plus','finra'];

const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const cover=(w,alt='')=>img(w.hero[0],alt,`work-cover work-cover--${w.id}`);
const img=(src,alt,cls='',extra='')=>`<img class="${cls}" src="${IMG}${src}" alt="${esc(alt)}" loading="lazy" decoding="async"${extra}>`;
const head=s=>`${s.eyebrow?`<p class="work-eyebrow">${esc(s.eyebrow)}</p>`:''}${s.title?(s.sub?`<h4 class="work-subhead">${esc(s.title)}</h4>`:`<h3>${esc(s.title)}</h3>`):''}${s.lead?`<p class="work-lead">${esc(s.lead)}</p>`:''}`;
const list=([title,items])=>`<h4 class="work-label">${esc(title)}</h4><ol class="work-list">${items.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`;

// Pieces the fuller case studies use: a quote, a scrolling strip of screens, results dots.
const num=i=>String(i+1).padStart(2,'0');
const statsHTML=stats=>`<dl class="work-stats">${stats.map(([n,l])=>`<div><dt>${esc(n)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>`;
const quoteHTML=([q,by,note])=>`<figure class="work-pull ice room-unit"><blockquote>${esc(q)}</blockquote><figcaption>${esc(by)}</figcaption>${note?`<p class="work-pull__note">${esc(note)}</p>`:''}</figure>`;
// A strip of screens drifting sideways forever: the set, then the same set again (hidden from
// screen readers), so sliding by half the track starts it over without a seam. No button (J's
// call): it rests under the pointer, while focused (click, tap or Tab to it) and off screen
// (b-work.css, workRoom).
const ticker=(label,head,n,item,cls='')=>`<div class="work-ticker${cls} room-unit" style="--n:${n}">
  ${head?`<div class="work-ticker__head">${head}</div>`:''}
  <div class="work-ticker__view" role="region" aria-label="${esc(label)}" tabindex="0"><ul class="work-ticker__track">${[false,true].map(clone=>
    Array.from({length:n},(_,k)=>`<li${clone?' aria-hidden="true"':''}>${item(k,clone)}</li>`).join('')).join('')}</ul></div>
</div>`;
// One participant's result on one task: a full dot (no trouble), half (confused), empty (didn't finish).
const RESULT={S:'Successful',C:'Confusion',U:'Unsuccessful'};
const dot=(k,i)=>`<span class="work-dot work-dot--${k}"${i==null?' aria-hidden="true"':` style="--k:${i}"`}>${i==null?'':`<span class="work-sr">${RESULT[k]}</span>`}</span>`;
const legend=()=>`<p class="work-legend">${['S','C','U'].map(k=>`<span>${dot(k)}${RESULT[k]}</span>`).join('')}</p>`;
const okOf=s=>[...s].filter(c=>c==='S').length;
// A bar filled to a score written "x / y" (nothing for a plain number).
const bar=v=>{ const m=/^(\d+)\s*\/\s*(\d+)$/.exec(v); return m?`<span class="work-bar" style="--v:${(m[1]/m[2]).toFixed(4)}" aria-hidden="true"><span></span></span>`:''; };

// A before/after stage of phones (shared with the SoundCloud case-study page).
const ring=([x,y,wd,h,shape],good)=>`<span class="scx-ring${shape==='pill'?' scx-ring--pill':''}${good?' scx-ring--good':''}" style="--x:${x};--y:${y};--w:${wd};--h:${h}" aria-hidden="true"></span>`;
// A phone with a clip (SoundCloud's redesign phones) plays the coded prototype in place of its picture,
// while it's on screen. Its rings mark spots on the picture, so they go; its lens still magnifies the
// picture's change. A click or tap holds the clip, and its button, there for the keyboard, does the same.
const clipScreen=c=>`<video data-rec muted loop playsinline preload="none" poster="${IMG}${c.poster}" aria-label="${esc(c.alt)}"><source src="${ROOT}${c.src}" type="video/mp4"></video><button type="button" class="scx-hold" data-hold aria-label="Pause the clip"><svg class="room-icon" viewBox="0 0 24 24" aria-hidden="true"><path class="is-pause" d="M9 6v12M15 6v12"/><path class="is-play" d="M8 5.5v13l10.5-6.5z"/></svg></button>`;
const stage=phones=>`<div class="scx-stage${phones.length>2?' scx-stage--3':''}">${phones.map(p=>{
  const good=p.tone==='good', L=p.lens, C=p.clip;
  const lens=L?`<span class="scx-lens${L.round?' scx-lens--round':''}${L.side==='left'?' scx-lens--left':''}${good?'':' scx-lens--bad'}" style="--cx:${L.cx};--cy:${L.cy};--z:${L.z};--mh:${L.mh};--my:${L.my}" aria-hidden="true">${img(p.src,'')}</span>`:'';
  return `<figure class="scx-ph${good?' scx-ph--good':''}${C?' scx-ph--clip':''}${L?(L.side==='left'?' scx-ph--lens-left':' scx-ph--lens'):''}"${L?` style="--mw:${L.mw}"`:''}><span class="scx-tag">${esc(p.tag)}</span><span class="scx-frame${C?' scx-frame--clip':''}">${C?clipScreen(C):img(p.src,p.alt)+p.rings.map(r=>ring(r,good)).join('')}${lens}</span><figcaption class="scx-label">${esc(p.label)}</figcaption></figure>`;
}).join('')}</div>`;

// A testing round's sessions board with its caption; an optional fourth value is the version phones get
// (Cubby's boards: one row of ten sessions across the column, the board's own two rows on a phone).
// SoundCloud's research approach (J, 2026-12-09): four stages down a line, each with its own evidence under its
// line. The review: the team's screens, one at a time, each with what the team marked ringed, beside the four
// steps and their severity ([data-audit] turns them). The moderated tests: the rainbow sheet, its squares filling
// in when it comes into view, with each session's date and length. Round 1: the scenario and the five tasks as
// testers read them, with how each went. Round 2: what changed after Round 1, and both rounds' results.
const audit=steps=>`<div class="sc-vis sc-audit room-unit" data-audit>
  <div class="sc-audit__phone"><span class="sc-audit__frame">${steps.map(([,,,src,alt,rings],j)=>`<span class="sc-audit__screen${j?'':' is-on'}"${j?' aria-hidden="true"':''}>${img(src,alt)}${rings.map(r=>ring(r,false)).join('')}</span>`).join('')}</span></div>
  <ol class="sc-audit__steps">${steps.map(([name,text,sev],j)=>`<li><button type="button" class="sc-audit__step" data-step aria-pressed="${j?'false':'true'}"><span class="sc-audit__n" aria-hidden="true">${j+1}</span><span class="sc-audit__t"><b>${esc(name)}</b>${esc(text)}</span><span class="sc-sev" data-sev="${sev}">Severity ${sev}</span><span class="sc-audit__bar" aria-hidden="true"><span></span></span></button></li>`).join('')}</ol></div>`;
const sheet=({people,rows,cap,note})=>`<figure class="sc-vis sc-sheet room-unit"><p class="sc-vis__label">Rainbow sheet</p>
  <div class="sc-sheet__wrap"><table class="sc-sheet__t"><caption class="work-sr">What each of the five moderated participants did. A colored square means that participant did it.</caption>
  <thead><tr><th scope="col"><span class="work-sr">Observation</span></th>${people.map(([p,day,len,me])=>`<th scope="col"${me?' class="is-me"':''}><b>${esc(p)}</b><span>${esc(day)}</span><span>${esc(len)}</span></th>`).join('')}<th scope="col"><span class="work-sr">Count</span></th></tr></thead>
  <tbody>${rows.map(([label,bits,quiet],r)=>`<tr${quiet?' class="is-quiet"':''}><th scope="row">${esc(label)}</th>${[...bits].map((b,c)=>`<td class="sc-sq${b==='1'?` is-on p${c+1}`:''}" style="--k:${r*5+c}"><span class="work-sr">${b==='1'?'Yes':'No'}</span></td>`).join('')}<td class="sc-sheet__n">${[...bits].filter(b=>b==='1').length}/5</td></tr>`).join('')}</tbody></table></div>
  <figcaption>${esc(cap)}</figcaption>${note?`<p class="sc-vis__note">${esc(note)}</p>`:''}</figure>`;
const squares=(n,of,k0,label)=>`<span class="sc-squares" role="img" aria-label="${esc(label)}">${Array.from({length:of},(_,q)=>`<i${q<n?' class="is-on"':''} style="--k:${k0+q}"></i>`).join('')}</span>`;
const script=({scenario,of,tasks,note})=>`<div class="sc-vis sc-script room-unit"><p class="sc-vis__label">Scenario</p><p class="sc-script__scenario">“${esc(scenario)}”</p>
  <div class="sc-script__head"><p class="sc-vis__label">Tasks</p><p class="sc-vis__label" aria-hidden="true">Success and ease</p></div>
  <ol class="sc-script__tasks">${tasks.map(([text,n,ease],j)=>`<li><span class="sc-script__k" aria-hidden="true">${j+1}</span><p class="sc-script__q">“${esc(text)}”</p><p class="sc-res">${squares(n,of,j*of,`${n} of ${of} succeeded`)}<b>${n} of ${of}</b><span>Ease ${esc(ease)}</span></p></li>`).join('')}</ol>
  <p class="sc-vis__note">${esc(note)}</p></div>`;
const rounds=({changes,results,note})=>`<div class="sc-vis sc-rounds room-unit">
  <div class="sc-rounds__changes"><p class="sc-vis__label">Redesign 2, after Round 1</p><ul>${changes.map(([what,why])=>`<li><b>${esc(what)}</b><span>${esc(why)}</span></li>`).join('')}</ul></div>
  <div class="sc-rounds__results"><p class="sc-vis__label">Round 1 → Round 2</p><p class="sc-rounds__key"><span>Round 1</span><span class="is-r2">Round 2</span>Bars show ease, 1 to 5</p>
    <ul class="sc-bars">${results.map(([task,r1,r2],j)=>`<li><p class="sc-bars__task">${esc(task)}</p>${[r1,r2].map(([n,of,ease],q)=>`<p class="sc-bar${q?' sc-bar--r2':''}"><span class="work-sr">Round ${q+1}</span><span class="sc-bar__track" aria-hidden="true"><span class="sc-bar__fill" style="--v:${((+ease-1)/4).toFixed(3)};--k:${j*2+q}"></span></span><span class="sc-bar__val"><b>${esc(ease)}</b> ${n} of ${of}</span></p>`).join('')}</li>`).join('')}</ul></div>
  <p class="sc-vis__note sc-rounds__note">${esc(note)}</p></div>`;
const scStage=(st,i)=>`<li class="sc-stage"><p class="sc-stage__num" aria-hidden="true">${String(i+1).padStart(2,'0')}</p><div class="sc-stage__body">
  <h4>${esc(st.name)}</h4><p class="sc-stage__meta"><span>${esc(st.when)}</span><span>${esc(st.who)}</span></p><p class="sc-stage__text">${esc(st.text)}</p>
  ${st.audit?audit(st.audit):st.sheet?sheet(st.sheet):st.script?script(st.script):st.changes?rounds(st):''}</div></li>`;
// A picture that opens in the room's zoom viewer (see "Journey maps" below): [src, a sharper copy, its width,
// its height, alt]. The viewer's title is the name given here, with no sticker; a chip says it zooms where
// there's room for one. (J, 2026-12-09: research parts need visuals, so ContentPlus shows the artifacts from
// its own case study page.)
const zoomPic=([src,big,w,h,alt],name,cls,chip)=>`<a class="work-pic${cls?' '+cls:''}" href="${IMG}${big||src}" target="_blank" rel="noopener" data-zoom="${esc(name)}" data-zoom-kind="" aria-haspopup="dialog" aria-label="Zoom in on ${esc(alt.charAt(0).toLowerCase()+alt.slice(1))}">${img(src,alt,'',` width="${w}" height="${h}"`)}${chip?`<span class="work-zoomchip" aria-hidden="true"><svg class="room-icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>Zoom in</span>`:''}</a>`;
const boardHTML=([src,alt,cap,narrow],i)=>`<figure class="ice room-unit" style="--d:${i}">${narrow?`<picture><source media="(max-width:760px)" srcset="${IMG}${narrow}">${img(src,alt)}</picture>`:img(src,alt)}<figcaption>${esc(cap)}</figcaption></figure>`;

// One section of a case study, by kind.
const SECTION={
  // (A My contribution list comes first, above the section's title, in every room: J, 2026-12-10, as on Cubby.)
  text:s=>`${s.note?`<div class="work-note ice">${s.note.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`:''}${s.list?list(s.list):''}${head(s)}${(s.body||[]).map(t=>`<p>${esc(t)}</p>`).join('')}`,
  pair:s=>`${s.quote?`<p class="work-quote"><span>${esc(s.quote[0])}</span>${esc(s.quote[1])}</p>`:''}<div class="work-pair">${s.cards.map(([label,text],i)=>`<div class="work-card ice room-unit" style="--d:${i}"><p class="work-tag${i?' work-tag--warm':''}">${esc(label)}</p><p>${esc(text)}</p></div>`).join('')}</div>`,
  stats:s=>`${head(s)}<dl class="work-stats">${s.stats.map(([n,l])=>`<div><dt>${esc(n)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>${s.body?`<p>${esc(s.body)}</p>`:''}${s.list?list(s.list):''}`,
  features:s=>`${head(s)}<div class="work-features">${s.items.map(([name,src,text,how],i)=>`<div class="work-card ice room-unit" style="--d:${i}">${img(src,'','work-feature-art')}<h4>${esc(name)}</h4><p>${esc(text)}</p>${how?`<p class="work-feature-how"><span>How it works</span>${esc(how)}</p>`:''}</div>`).join('')}</div>${s.quote?quoteHTML(s.quote):''}`,
  groups:s=>`${head(s)}<div class="work-groups">${s.groups.map(([title,items,pic],i)=>`<div class="work-card ice room-unit" style="--d:${i}">${pic?zoomPic(pic,title,'work-groups__pic',true):''}<h4>${esc(title)}</h4><p class="work-tag">Key Insights</p><ul>${items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}</div>`,
  grid:s=>`${head(s)}${s.tested?`<figure class="work-wires room-unit"><figcaption class="work-tag work-tag--plain">${esc(s.tested[0])}</figcaption><ul>${s.tested[1].map(p=>`<li>${zoomPic(p,s.tested[0],'',false)}</li>`).join('')}</ul></figure>`:''}<div class="work-grid${s.numbered?' work-grid--numbered':''}">${s.items.map(([name,text],i)=>`<div class="work-card ice room-unit" style="--d:${i%3}">${s.numbered?`<p class="work-num">${String(i+1).padStart(2,'0')}</p>`:''}<h4>${esc(name)}</h4><p>${esc(text)}</p></div>`).join('')}</div>`,
  steps:s=>`${head(s)}<ol class="work-steps-row">${s.steps.map(([name,text],i)=>`<li class="room-unit" style="--d:${i}"><span class="work-step-dot" aria-hidden="true">${i+1}</span>${name?`<h4>${esc(name)}</h4>`:''}<p>${esc(text)}</p></li>`).join('')}</ol>${s.loop?`<p class="work-steps-loop room-unit"><svg class="room-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>${esc(s.loop)}</p>`:''}`,
  stages:s=>`${head(s)}${s.recruit?`<p class="sc-recruit">${esc(s.recruit)}</p>`:''}<ol class="sc-stages">${s.stages.map(scStage).join('')}</ol>`,
  // Findings as before/after phones (assets/sc-findings.css): the problem ringed in coral, our change
  // ringed in mint and shown larger in a lens beside the phone.
  compare:s=>`${head(s)}<ol class="work-compare">${s.items.map(([name,phones,text],i)=>`<li class="room-unit" style="--d:${i%2}"><p class="work-num">${String(i+1).padStart(2,'0')}</p><h4>${esc(name)}</h4>${stage(phones)}<p>${esc(text)}</p></li>`).join('')}</ol>`,
  screens:s=>`${head(s)}<div class="work-shots${s.wide?' work-shots--wide':''}">${s.shots.map(([src,label,alt],i)=>`<figure class="room-unit" style="--d:${i%4}">${img(src,alt||`${label} screen`,'ice')}<figcaption>${esc(label)}</figcaption></figure>`).join('')}</div>`,
  figure:s=>`${head(s)}<p>${esc(s.body)}</p><figure class="work-figure ice room-unit">${img(s.img[0],s.img[1])}</figure>`,
  score:s=>`${head(s)}${s.methods?`<div class="work-grid work-score__methods">${s.methods.map(([name,text],i)=>`<div class="work-card ice room-unit" style="--d:${i}"><h4>${esc(name)}</h4><p>${esc(text)}</p></div>`).join('')}</div>`:''}<div class="work-score ice room-unit"><p class="work-tag">${esc(s.score[0])}</p><p class="work-score__big">${esc(s.score[1])}</p>${bar(s.score[1])}<p>${esc(s.score[2])}</p><dl>${s.parts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd>${bar(v)}</div>`).join('')}</dl></div>`,
  // The opening, scannable: who did what, the one-line pitch, then the product on its set.
  overview:s=>`${s.list?list(s.list):''}${head(s)}${(s.body||[]).map(t=>`<p>${esc(t)}</p>`).join('')}
    <div class="work-gallery">${s.gallery.map(([src,alt],i)=>`<figure class="ice room-unit" style="--d:${i}">${img(src,alt)}</figure>`).join('')}</div>`,
  // The problem as one statement, with the face it feels like.
  problem:s=>`${head(s)}<div class="work-problem ice room-unit"><div><p class="work-problem__text">${esc(s.statement)}</p><p class="work-problem__note">${esc(s.note)}</p></div>${img(s.art[0],s.art[1],'work-problem__art')}</div>`,
  // Research: what we asked, the wall of data it gave us, and the four things it said.
  research:s=>`${head(s)}${statsHTML(s.stats)}
    <figure class="work-board room-unit">${img(s.board[0],s.board[1])}<figcaption><b>${esc(s.board[2])}</b><span class="work-board__label">${esc(s.board[3])}</span><span>${esc(s.board[4])}</span></figcaption></figure>
    <p class="work-eyebrow work-eyebrow--sub">${esc(s.insights[0])}</p><h4 class="work-subhead">${esc(s.insights[1])}</h4>
    <ol class="work-insights">${s.insights[2].map(([src,alt,text],i)=>`<li class="ice room-unit" style="--d:${i}">${img(src,alt)}<p class="work-num">${num(i)}</p><p>${esc(text)}</p></li>`).join('')}</ol>`,
  // A round of testing, in the order it happened, each step on its own: the wireframes, the
  // sessions where people tried them, then how each task went (a row of dots per task, one dot per
  // participant).
  round:s=>{
    const n=s.grid.length;
    const rows=s.tasks.map((task,t)=>{ const cells=s.grid.map(p=>p[t]);
      return `<tr><th scope="row">${esc(task)}</th>${cells.map((c,p)=>`<td>${dot(c,t*n+p)}</td>`).join('')}<td class="work-results__n">${okOf(cells.join(''))}/${n}</td></tr>`; }).join('');
    const [alt,wires]=s.wires;
    return `${head(s)}${ticker(s.title,`<p class="work-ticker__count">${wires.length} screens</p>`,wires.length,(k,clone)=>img(wires[k],clone?'':alt))}
    <div class="work-block">
      <h4 class="work-subhead">${esc(s.test[0])}</h4><p class="work-block__sub">${esc(s.test[1])}</p>
      <div class="work-photos">${s.photos.map(([src,alt],i)=>`<figure class="ice room-unit" style="--d:${i}">${img(src,alt)}</figure>`).join('')}</div>
    </div>
    <div class="work-block">
      <h4 class="work-subhead">Tasks</h4>
      <div class="work-tasks ice room-unit">
        <p class="work-tasks__score"><b>${esc(s.score[0])}</b><span>${esc(s.score[1])}</span></p>
        <table class="work-results"><caption class="work-sr">Each dot is one participant’s result on one task.</caption>
          <thead><tr><th scope="col"><span class="work-sr">Task</span></th>${s.grid.map((_,p)=>`<th scope="col"><span class="work-sr">Participant ${p+1}</span></th>`).join('')}<th scope="col" class="work-results__n"><span class="work-sr">No trouble</span></th></tr></thead>
          <tbody>${rows}</tbody></table>${legend()}
      </div>
      <p class="work-takeaway"><b>${esc(s.takeaway)}</b> ${esc(s.body)}</p>
    </div>`;
  },
  // The same tasks in two rounds, side by side: the totals, then each task's dots.
  versus:s=>{
    const side=str=>`<span class="work-vs__dots">${[...str].sort((a,b)=>'SCU'.indexOf(a)-'SCU'.indexOf(b)).map(k=>dot(k)).join('')}</span><span class="work-vs__n">${okOf(str)} of ${str.length}</span>`;
    return `${head(s)}<div class="work-vs ice room-unit">
      <div class="work-vs__top"><div><p class="work-vs__big">${esc(s.a[0])}</p><p class="work-vs__lbl">${esc(s.a[1])}</p></div><span class="work-vs__arrow" aria-hidden="true">→</span><div><p class="work-vs__big work-vs__big--b">${esc(s.b[0])}</p><p class="work-vs__lbl">${esc(s.b[1])}</p></div></div>
      <table class="work-vs__rows"><thead><tr><th scope="col"><span class="work-sr">Task</span></th>${s.cols.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${s.rows.map(([task,a,b])=>`<tr><th scope="row">${esc(task)}</th><td data-col="${esc(s.cols[0])}">${side(a)}</td><td data-col="${esc(s.cols[1])}">${side(b)}</td></tr>`).join('')}</tbody></table>
      ${legend()}</div><p>${esc(s.body)}</p>`;
  },
  // The style guide as a tile in the product's own colours and type. Cubby's adds, all optional: its
  // logo and graphics, what each colour is for, a group across the whole tile, a typeface shown as a
  // picture when it can't be served ([src, alt, width]), the icons on a card and components on cards.
  style:s=>{
    const letters=s.type.filter(t=>typeof t[2]==='string').map(t=>t[2]).join('');
    const font=s.family?`https://fonts.googleapis.com/css2?family=${encodeURIComponent(s.family)}:wght@400;700&display=swap&text=${encodeURIComponent([...new Set(letters)].join(''))}`:'';
    const sample=(x,size)=>`<p class="work-style__specimen work-style__specimen--${size}"${Array.isArray(x)?` style="--w:${x[2]}px">${img(x[0],x[1])}`:`>${esc(x)}`}</p>`;
    const icons=list=>list.map(([src,alt])=>`<li>${img(src,alt)}</li>`).join('');
    const iconRow=`<ul class="work-style__icons">${icons(s.icons[2])}${s.icons[3]?`<li class="work-style__gap" aria-hidden="true"></li>${icons(s.icons[3])}`:''}</ul>`;
    return `${head(s)}<div class="work-style room-unit${s.cls?` ${s.cls}`:''}" style="--sg-bg:${s.canvas};--sg-ink:${s.ink};--sg-accent:${s.accent};--sg-font:'${s.family}'"${font?` data-font="${esc(font)}"`:''}>
      ${s.art?`<div class="work-style__block"><p class="work-style__label">Illustrations</p><ul class="work-style__art">${s.art.map(([src,name])=>`<li>${img(src,`${name} illustration`)}<b>${esc(name)}</b></li>`).join('')}</ul></div>`:''}
      ${s.marks?`<div class="work-style__block work-style__marks">${s.marks.map(([label,items])=>`<div><p class="work-style__label">${esc(label)}</p><ul>${items.map(([src,alt,name,h])=>`<li>${img(src,alt,'',` style="--h:${h}px"`)}<b>${esc(name)}</b></li>`).join('')}</ul></div>`).join('')}</div>`:''}
      <div class="work-style__block work-style__colors">${s.colors.map(([label,chips,wide])=>`<div${wide?' class="work-style__wide"':''}><p class="work-style__label">${esc(label)}</p><ul class="work-style__chips">${chips.map(([name,hex,use])=>`<li><i style="--c:${hex}"></i><b>${esc(name)}</b>${esc(hex)}${use?`<span>${esc(use)}</span>`:''}</li>`).join('')}</ul></div>`).join('')}</div>
      <div class="work-style__block work-style__type">${s.type.map(([fam,role,x,size])=>`<div><p class="work-style__label">${esc(fam)}</p><p class="work-style__sub">${esc(role)}</p>${sample(x,size)}</div>`).join('')}</div>
      <div class="work-style__block"><p class="work-style__label">${esc(s.icons[0])}</p><p class="work-style__sub">${esc(s.icons[1])}</p>
        ${s.iconCard?`<div class="work-style__card">${iconRow}</div>`:iconRow}</div>
      ${s.comps?`<div class="work-style__block"><p class="work-style__label">${esc(s.comps[0])}</p>
        <div class="work-style__comps">${s.comps[1].map(card=>`<div class="work-style__card">${card.map(([label,items])=>`<div class="work-style__comp"><p>${esc(label)}</p><ul>${items.map(([src,alt,w])=>`<li>${img(src,alt,'',` style="--w:${w}"`)}</li>`).join('')}</ul></div>`).join('')}</div>`).join('')}</div></div>`:''}
    </div>`;
  },
  // The final app, flow by flow: what each one does, then its screens, big enough to read,
  // drifting past in order. (No room uses it since 2026-12-10, when Liminal's final screens went at
  // J's request. Kept, with its CSS, for later.)
  flows:s=>`${head(s)}<div class="work-flows">${s.items.map(([name,text,shots])=>ticker(`${name} screens`,
    `<div class="work-flow__copy"><h4>${esc(name)}</h4><p>${esc(text)}</p></div>`,shots.length,
    (k,clone)=>`<figure>${img(`${s.dir}${shots[k][0]}.jpg`,clone?'':`${name}, step ${k+1}: the ${shots[k][1]} screen`)}<figcaption><span>${num(k)}</span>${esc(shots[k][1])}</figcaption></figure>`,
    ' work-ticker--flow')).join('')}</div>`,
  // The reflection, its lesson first.
  reflect:s=>`${head(s)}<p class="work-lesson room-unit"><span>${esc(s.pull[0])}<span class="work-sr">:</span></span> ${esc(s.pull[1])}</p><p>${esc(s.body)}</p>`,
  // Decisions, each beside the screen it shaped.
  decisions:s=>`${head(s)}<ol class="work-decisions">${s.items.map(([text,src,alt,label],i)=>`<li class="ice room-unit" style="--d:${i}">
    <figure>${img(src,alt)}<figcaption>${esc(label)}</figcaption></figure><div><p class="work-num">${num(i)}</p><p class="work-decisions__text">${esc(text)}</p></div></li>`).join('')}</ol>
    ${(s.body||[]).map(t=>`<p>${esc(t)}</p>`).join('')}`,
  // Tries with AI, side by side against the real thing in the same frame, then each one: what I
  // did, what worked and what didn't, and what I took from it.
  iterations:s=>{
    const [ctitle,cnote,shots]=s.compare;
    const frame=([src,alt,cap],tag)=>`<figure><span class="work-frame">${img(src,alt)}${tag?`<span class="work-frame__tag">${esc(tag)}</span>`:''}</span>${cap?`<figcaption>${esc(cap)}</figcaption>`:''}</figure>`;
    const list=(cls,title,items)=>`<div class="work-verdict work-verdict--${cls}"><p class="work-verdict__h">${esc(title)}</p><ul>${items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`;
    return `${head(s)}${s.body?`<p>${esc(s.body)}</p>`:''}
    <div class="work-block"><h4 class="work-subhead">${esc(ctitle)}</h4><p class="work-block__sub">${esc(cnote)}</p>
      <div class="work-compare-grid">${shots.map(([tag,src,alt,cap],i)=>`<div class="room-unit" style="--d:${i}">${frame([src,alt,cap],tag)}</div>`).join('')}</div></div>
    <ol class="work-iters">${s.items.map((it,i)=>`<li class="work-iter ice room-unit">
      <p class="work-iter__label"><span>${num(i)}</span>${esc(it.label)}</p><h4>${esc(it.title)}</h4>
      ${(it.body||[]).map(t=>`<p class="work-iter__p">${esc(t)}</p>`).join('')}
      ${it.shots?`<div class="work-iter__shots">${it.shots.map(sh=>frame(sh)).join('')}</div>`:''}
      ${it.worked?`<div class="work-verdicts">${list('yes','What worked',it.worked)}${list('no','What did not work',it.didnt)}</div>`:''}
      <p class="work-keyline"><span>Key takeaway</span>${esc(it.takeaway)}</p>
    </li>`).join('')}</ol>`;
  },
  // The final build: the simulator from its case study, right here (b-sim.js: the page's own
  // markup and logic, state machine included), then, when given, a row of states drifting past.
  prototype:s=>`${head(s)}${s.sim?`<h4 class="work-subhead">${esc(s.sim[0])}</h4><p class="work-block__sub">${esc(s.sim[1])}</p>`:''}
    <div class="work-sim room-unit">${SIM_HTML}</div>
    ${s.states?`<div class="work-block"><h4 class="work-subhead">${esc(s.states[0])}</h4>
      ${ticker(s.states[0],'',s.states[1].length,(k,clone)=>`<figure>${img(s.states[1][k][0],clone?'':s.states[1][k][2])}<figcaption>${esc(s.states[1][k][1])}</figcaption></figure>`,' work-ticker--states')}</div>`:''}`,
  // Why it was hard, beside the real dashboard, and what it came down to.
  harder:s=>`${head(s)}<div class="work-harder"><div class="work-harder__copy">${s.body.map(t=>`<p>${esc(t)}</p>`).join('')}</div>
    <figure class="work-harder__fig ice room-unit">${img(s.img[0],s.img[1])}<figcaption>${esc(s.img[2])}</figcaption></figure></div>
    <p class="work-lesson room-unit"><span>${esc(s.pull[0])}</span> ${esc(s.pull[1])}</p>`,
  // ---- Blocks for the fuller case studies (Cubby); a section can stack several with `parts`. ----
  // The opening: the pitch, how it works, the team, my part, and the product on its set.
  // (My contribution comes first since J, 2026-12-07, above the section's title.)
  intro:s=>`${s.list?list(s.list):''}${head(s)}${(s.body||[]).map(t=>`<p>${esc(t)}</p>`).join('')}
    ${s.how?`<ol class="work-how">${s.how.map((t,i)=>`<li class="ice room-unit" style="--d:${i}"><span>${num(i)}</span>${esc(t)}</li>`).join('')}</ol>`:''}
    ${s.team?`<h4 class="work-label">${esc(s.team[0])}</h4><ul class="work-team">${s.team[1].map(([n,r,me],i)=>`<li class="ice room-unit${me?' is-me':''}" style="--d:${i%3}"><b>${esc(n)}</b>${esc(r)}</li>`).join('')}</ul>`:''}
    ${s.image?`<figure class="work-figure ice room-unit">${img(s.image[0],s.image[1])}</figure>`:''}`,
  // Big numbers as cards (the ones marked hot in the warm accent).
  statcards:s=>`${head(s)}<ul class="work-statcards work-statcards--${s.cols||3}">${s.stats.map(([n,l,hot],i)=>`<li class="ice room-unit${hot?' is-hot':''}" style="--d:${i%3}"><b>${esc(n)}</b>${esc(l)}</li>`).join('')}</ul>${s.caption?`<p class="work-caption">${esc(s.caption)}</p>`:''}`,
  // A comparison grid of full, half and empty dots.
  gaps:s=>{
    const name={full:'Yes',half:'Partly',none:'No'}, d=v=>`<i class="work-gap work-gap--${v}" aria-hidden="true"></i><span class="work-sr">${name[v]}</span>`;
    return `${head(s)}<div class="work-gaps ice room-unit"><table><thead><tr><th scope="col"><span class="work-sr">Option</span></th>${s.cols.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${s.rows.map(([n,...v])=>`<tr><th scope="row">${esc(n)}</th>${v.map(x=>`<td>${d(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <p class="work-legend" aria-hidden="true">${['full','half','none'].map(v=>`<span><i class="work-gap work-gap--${v}"></i>${name[v]}</span>`).join('')}</p></div>`;
  },
  // What people told us, what it adds up to, and the question it led to.
  voices:s=>`${head(s)}${s.stats?`<ul class="work-statcards work-statcards--${s.stats.length} work-statcards--big">${s.stats.map(([n,l],i)=>`<li class="ice room-unit is-hot" style="--d:${i}"><b>${esc(n)}</b>${esc(l)}</li>`).join('')}</ul>`:''}
    ${s.proof?`<div class="work-proof">${s.proof.map(([src,alt,cap],i)=>`<figure class="ice room-unit" style="--d:${i}">${img(src,alt)}<figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div>`:''}${s.quotes?`<div class="work-quotes">${s.quotes.map((q,i)=>`<blockquote class="room-unit" style="--d:${i%2}">${esc(q)}</blockquote>`).join('')}</div>`:''}
    ${s.needs?`<ul class="work-needs">${s.needs.map(([l,t],i)=>`<li class="ice room-unit" style="--d:${i}">${l?`<p class="work-tag">${esc(l)}</p>`:''}<p>${esc(t)}</p></li>`).join('')}</ul>`:''}
    ${s.big?`<p class="work-big room-unit">${esc(s.big)}</p>`:''}`,
  // A numbered list as cards.
  numcards:s=>`${head(s)}<ol class="work-numcards">${s.items.map((t,i)=>`<li class="ice room-unit" style="--d:${i%2}"><span>${num(i)}</span>${esc(t)}</li>`).join('')}</ol>`,
  // A how-might-we, and what it balances.
  hmw:s=>`${head(s)}<div class="work-hmw ice room-unit"><p class="work-tag">${esc(s.hmw[0])}</p><p class="work-hmw__q">${esc(s.hmw[1])}</p></div>
    ${s.cards?`<div class="work-pair">${s.cards.map(([l,t],i)=>`<div class="work-card ice room-unit" style="--d:${i}"><p class="work-tag${i?' work-tag--warm':''}">${esc(l)}</p><p>${esc(t)}</p></div>`).join('')}</div>`:''}`,
  // Labelled cells in one tile.
  cells:s=>`${head(s)}<div class="work-cells ice room-unit">${s.cells.map(([l,t])=>`<div><p class="work-tag">${esc(l)}</p><p>${esc(t)}</p></div>`).join('')}</div>`,
  // A persona, laid out like the team's deck (J, 2026-12-07): who they are, then what they struggle with
  // beside what they need, a row each so the two line up ([struggle, need, more needs]) under the
  // deck's lime labels, then the deck's own journey map for them, which opens in the zoom view on a
  // click (a modified click still opens the big copy in a tab).
  // (A journey as stage cards, [stage, feeling, thought, pain, fix], stays possible as `journey`.)
  persona:s=>`${head(s)}<article class="work-persona room-unit">${img(s.photo[0],s.photo[1])}<div class="work-persona__copy"><p class="work-tag work-tag--plain">${esc(s.tag)}</p><h4>${esc(s.name)}</h4>
      <p class="work-persona__facts">${esc(s.facts)}</p><p class="work-persona__bio">${esc(s.bio)}</p><blockquote>${esc(s.quote)}</blockquote></div>
    ${s.needs?`<div class="work-sn" role="table" aria-label="${esc(s.name)}’s struggles and needs"><div class="work-sn__row" role="row"><p role="columnheader"><span class="work-sticker">Struggles</span></p><p role="columnheader"><span class="work-sticker">Needs</span></p></div>
      ${s.needs.map(([c,...n])=>`<div class="work-sn__row" role="row"><p role="cell"><span>${esc(c)}</span></p><p role="cell">${n.map(t=>`<span>${esc(t)}</span>`).join('')}</p></div>`).join('')}</div>`:''}</article>
    ${s.map?`<figure class="work-journeymap room-unit"><figcaption><span class="work-sticker">Journey Map</span></figcaption>
      <div class="work-journeymap__frame ice"><a class="work-journeymap__open" href="${IMG}${s.map[2]||s.map[0]}" target="_blank" rel="noopener" data-zoom="${esc(s.name)}" aria-haspopup="dialog" aria-label="Zoom in on ${esc(s.name)}’s journey map">${img(s.map[0],s.map[1],'',' width="2400" height="1136"')}<span class="work-zoomchip" aria-hidden="true"><svg class="room-icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>Zoom in</span></a></div></figure>`:''}
    ${s.journey?`<ol class="work-journey" aria-label="${esc(s.name)}’s journey">${s.journey.map(([st,feel,thought,pain,fix],i)=>`<li class="ice room-unit" style="--d:${i}"><p class="work-journey__n">Stage ${i+1}</p>
      <p class="work-journey__stage">${esc(st)}</p><p class="work-journey__feel">${esc(feel)}</p><p class="work-journey__thought">${esc(thought)}</p><p class="work-journey__pain${pain?'':' is-none'}">${esc(pain||'Additional feature')}</p><p class="work-journey__fix">${esc(fix)}</p></li>`).join('')}</ol>`:''}
    ${s.key?`<p class="work-legend work-legend--journey" aria-hidden="true"><span class="is-pain">Pain point</span><span class="is-fix">Solution</span></p>`:''}`,
  // What a study found beside what changed because of it, a row each between thin lime rules, under the
  // deck's lime labels (J, 2026-12-07). Phones stack each row, the change after an arrow.
  changes:s=>`${head(s)}<div class="work-changes"><div class="work-changes__head" aria-hidden="true"><span class="work-sticker">${esc(s.labels[0])}</span><span class="work-sticker">${esc(s.labels[1])}</span></div>
    <ol>${s.items.map(([found,detail,changed],i)=>`<li class="room-unit" style="--d:${i%2}"><span class="work-changes__n">${num(i)}</span>
    <div><p class="work-changes__h"><span class="work-sr">${esc(s.labels[0])}, </span>${esc(found)}</p>${detail?`<p>${esc(detail)}</p>`:''}</div>
    <p class="work-changes__fix"><span class="work-changes__arrow" aria-hidden="true">→</span><span><span class="work-sr">${esc(s.labels[1])}, </span>${esc(changed)}</span></p></li>`).join('')}</ol></div>`,
  // A sitemap as a tree: the root, its branches, and what sits under each ([label, children, note]).
  sitemap:s=>{
    const node=n=>Array.isArray(n)?`<li>${esc(n[0])}${n[2]?`<small>${esc(n[2])}</small>`:''}${n[1]&&n[1].length?`<ul>${n[1].map(node).join('')}</ul>`:''}</li>`:`<li>${esc(n)}</li>`;
    return `${head(s)}<div class="work-sitemap ice room-unit">${s.legend?`<p class="work-sitemap__legend"><span class="is-screen">${esc(s.legend[0])}</span><span class="is-step">${esc(s.legend[1])}</span></p>`:''}<p class="work-sitemap__root">${esc(s.root)}</p>
      <ul class="work-sitemap__cols" style="--cols:${s.branches.length}">${s.branches.map(([b,kids])=>`<li><p class="work-sitemap__tab">${esc(b)}</p><ul>${kids.map(node).join('')}</ul></li>`).join('')}</ul>
      ${s.note?`<p class="work-sitemap__note">${s.note.map(([b,t])=>`<b>${esc(b)}</b> ${esc(t)}`).join('<br>')}</p>`:''}</div>`;
  },
  // Several sitemaps, one shown at a time, with a button for each (Cubby's app and kiosk); workRoom
  // switches them.
  sitemaps:s=>`${head(s)}<div class="work-maps" data-maps><div class="work-turn__tabs work-maps__tabs" role="group" aria-label="${esc(s.title)}">${s.maps.map((m,i)=>`<button type="button" aria-pressed="${!i}" data-map="${i}">${esc(m.label)}</button>`).join('')}</div>
    ${s.maps.map((m,i)=>`<div class="work-maps__map" data-map-panel${i?' hidden':''}>${SECTION.sitemap(m)}</div>`).join('')}</div>`,
  // A strip of screens drifting past, with points above it (and a caption under each screen that
  // has one).
  strip:s=>`${head(s)}${s.points?`<ul class="work-points">${s.points.map(([b,t],i)=>`<li class="room-unit" style="--d:${i}"><b>${esc(b)}</b>${esc(t)}</li>`).join('')}</ul>`:''}
    ${ticker(s.label,'',s.shots.length,(k,clone)=>{ const [src,alt,cap]=s.shots[k], pic=img(src,clone?'':alt);
      return cap?`<figure>${pic}<figcaption>${esc(cap)}</figcaption></figure>`:pic; },s.kiosk?' work-ticker--kiosk':' work-ticker--phones')}`,
  // Sketched flows, a drifting strip each, in order: the phone and kiosk sketches at their own
  // sizes, on paper, with the label from each arrow before the screen it leads to.
  sketches:s=>`${head(s)}${s.flows.map(([name,shots])=>ticker(`${name}, sketches`,`<div class="work-flow__copy"><h4>${esc(name)}</h4></div>`,shots.length,(k,clone)=>{
    const [src,alt,cap,go,kiosk]=shots[k];
    return `${go==null?'':`<span class="work-sk__go">${go?`<span>${esc(go)}</span>`:''}<svg viewBox="0 0 44 12" aria-hidden="true"><path d="M1 6h40M36 1.5 41 6l-5 4.5"/></svg></span>`}<figure${kiosk?' class="is-kiosk"':''}>${img(src,clone?'':alt,'',kiosk?' width="700" height="458"':' width="400" height="800"')}<figcaption><span>${num(k)}</span>${esc(cap)}${kiosk&&!s.noChip?'<em>Kiosk</em>':''}</figcaption></figure>`;
  },' work-ticker--sketch')).join('')}`,
  // Round 1 beside Round 2, the change ringed, with what we saw and what we changed under it.
  beforeafter:s=>`${head(s)}<ol class="work-ba">${s.items.map((it,i)=>`<li class="room-unit"><p class="work-num">${num(i)}</p><h4>${esc(it.name)}</h4>
    <div class="work-ba__stage">${stage([{...it.before,tag:'Round 1',tone:'bad'},{...it.after,tag:'Round 2',tone:'good'}])}</div>
    <div class="work-pair work-ba__pair"><div class="work-card ice"><p class="work-tag">What we saw in Round 1</p><ul>${it.saw.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><p class="work-ba__stat"><b>${esc(it.num[0])}</b>${esc(it.num[1])}</p></div>
      <div class="work-card ice is-after"><p class="work-tag work-tag--warm">What we changed in Round 2</p><ul>${it.changed.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><p class="work-ba__stat"><b>${esc(it.num[2])}</b>${esc(it.num[3])}</p></div></div></li>`).join('')}</ol>`,
  // A product shot beside its parts.
  hub:s=>`${head(s)}<div class="work-hub">${s.views?`<figure class="work-turn ice" data-turn><div class="work-turn__stage">${s.views.map(([src,,alt],i)=>img(src,alt,i?'':'is-on')).join('')}</div>
      <div class="work-turn__tabs" role="group" aria-label="Views of the hub">${s.views.map(([,label],i)=>`<button type="button" aria-pressed="${!i}" data-view="${i}">${esc(label)}</button>`).join('')}</div></figure>`:img(s.image[0],s.image[1],'ice')}<ul>${s.parts.map(([b,t],i)=>`<li class="ice room-unit" style="--d:${i}"><b>${esc(b)}</b>${esc(t)}</li>`).join('')}</ul></div>`,
  // A set of pictures.
  // (an image's optional third value is where its frame sits on it, when the frame crops it)
  pictures:s=>`${head(s)}<div class="work-pictures ${s.cls||''}">${s.images.map(([src,alt,pos],i)=>`<figure class="ice room-unit" style="--d:${i%3}">${img(src,alt,'',pos?` style="object-position:${pos}"`:'')}</figure>`).join('')}</div>${s.caption?`<p class="work-caption">${esc(s.caption)}</p>`:''}`,
  // One screen through each fidelity.
  evolve:s=>`${head(s)}<div class="work-evolve">${s.steps.map(([src,alt,tag,cap],i)=>`<figure class="room-unit" style="--d:${i}">${img(src,alt,i?'ice work-kshot':'work-sketch')}<figcaption><span>${esc(tag)}</span>${esc(cap)}</figcaption></figure>`).join('')}</div>`,
  // A spotlight.
  spot:s=>`<div class="work-spot ice room-unit"><p class="work-tag work-tag--warm">${esc(s.tag)}</p><h4>${esc(s.title)}</h4><p class="work-spot__num"><b>${esc(s.num[0])}</b>${esc(s.num[1])}</p>
    <ul>${s.points.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><p class="work-spot__plus">${esc(s.plus)}</p><p class="work-caption">${esc(s.caption)}</p></div>`,
  // A film, played on demand: its cover shows until it's started, and nothing loads before then.
  video:s=>`${head(s)}<figure class="work-video ice room-unit"><video controls playsinline preload="none" poster="${IMG}${s.poster}" aria-label="${esc(s.label)}"><source src="${ROOT}${s.src}" type="video/mp4"></video></figure>`,
  // A working prototype in a phone (the coded Cubby app): the page loads only when the room is open
  // and it comes near the screen, and it opens on its own page too.
  app:s=>`<div class="work-app room-unit">${head(s)}
    <div class="work-app__phone ice"><iframe src="${ROOT}${s.src}?embed" title="${esc(s.label)}" loading="lazy" allow="clipboard-write"></iframe></div>
    <a class="work-app__open" href="${ROOT}${s.src}" target="_blank" rel="noopener">Open the app on its own page${arrow}</a></div>`,
  // Strips of screens with a name over each (Cubby's mid-fi app and kiosk).
  strips:s=>`${head(s)}${s.strips.map(([name,shots,kiosk])=>ticker(`${name}, ${s.title}`,`<div class="work-flow__copy"><h4>${esc(name)}</h4></div>`,shots.length,(k,clone)=>{
    const [src,alt,cap]=shots[k]; return `<figure>${img(src,clone?'':alt)}<figcaption>${esc(cap)}</figcaption></figure>`; },kiosk?' work-ticker--kiosk':' work-ticker--phones')).join('')}`,
  // Findings, each beside the screen where it happened (Cubby's Round 1 testing).
  findings:s=>`${head(s)}<ol class="work-findings">${s.items.map(([name,text,shot],i)=>`<li class="work-card ice room-unit" style="--d:${i%3}">${img(shot[0],shot[1],'work-findings__shot')}<p class="work-num">${num(i)}</p><h4>${esc(name)}</h4><p>${esc(text)}</p></li>`).join('')}</ol>`,
  // Recordings of the coded Cubby app (assets/video/cubby-app), a testing task each, with the deck's
  // Round 1 and Round 2 result for it when given. workRoom plays each one, muted and looping, while
  // it's on screen. (Unused since 2026-12-01: J took them out of Cubby's Round 2.)
  recordings:s=>`${head(s)}<ul class="work-recs">${s.clips.map(([id,name,nums,changed],i)=>`<li class="room-unit" style="--d:${i%3}">
    <div class="work-recs__phone ice"><video data-rec muted loop playsinline preload="none" poster="${IMG}cubby/app/rec-${id}.webp" aria-label="${esc(name)}: a recording of the coded app"><source src="${ROOT}assets/video/cubby-app/${id}.mp4" type="video/mp4"></video></div>
    <h4>${esc(name)}</h4>${nums?`<p class="work-recs__num"><span>Round 1</span>${esc(nums[0])}</p><p class="work-recs__num is-after"><span>Round 2</span>${esc(nums[1])}</p>`:''}${changed?`<ul class="work-recs__changed">${changed.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}</li>`).join('')}</ul>${s.caption?`<p class="work-caption">${esc(s.caption)}</p>`:''}`,
  // One big screen playing a prototype tapped through, a clip per flow, one after another, with a
  // button for each beside it (Cubby's app, in a phone, and its kiosk). workRoom plays it while it's on
  // screen. A clip's optional fourth value is its own cover, for flows that start on different screens.
  reel:s=>`<div class="work-reel work-reel--${s.device} room-unit" data-reel><div class="work-reel__head">${head(s)}</div>
    <div class="work-reel__frame ice"><div class="work-reel__screen">${s.clips.map(([id,,alt,cover],i)=>`<video${i?'':' class="is-on"'} data-clip="${i}" muted playsinline preload="none" poster="${IMG}${cover||s.poster}" aria-label="${esc(alt)}"><source src="${ROOT}${s.dir}${id}.mp4" type="video/mp4"></video>`).join('')}</div>
      <button type="button" class="work-reel__pause" data-pause><svg class="room-icon" viewBox="0 0 24 24" aria-hidden="true"><path class="is-pause" d="M9 6v12M15 6v12"/><path class="is-play" d="M8 5.5v13l10.5-6.5z"/></svg><span>Pause</span></button></div>
    <div class="work-reel__side"><div class="work-reel__chapters" role="group" aria-label="${esc(s.title)}">${s.clips.map(([,label],i)=>`<button type="button" data-clip="${i}" aria-pressed="${!i}"><span class="work-reel__n">${num(i)}</span>${esc(label)}<i class="work-reel__bar" aria-hidden="true"></i></button>`).join('')}</div></div></div>`,
  // How a study was run: what each session was, beside photos from the sessions, then each round's
  // notes, zoomed out so nothing in them reads (Cubby's usability tests).
  tested:s=>`${head(s)}<div class="work-tested">
    <dl class="work-tested__facts ice room-unit">${s.facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    ${s.photos.map(([src,alt],i)=>`<figure class="ice room-unit" style="--d:${i+1}">${img(src,alt)}</figure>`).join('')}</div>
    ${s.boards?`<div class="work-tested__boards">${s.boards.map((b,i)=>boardHTML(b,i)).join('')}</div>`:''}`,
  // Results by task (Cubby's Validation): each task with its Round 1 and Round 2 result, in cards.
  results:s=>`${head(s)}<ul class="work-results">${s.rows.map(([name,a,b],i)=>`<li class="work-card ice room-unit" style="--d:${i%2}"><h4>${esc(name)}</h4>
      <p class="work-recs__num"><span>Round 1</span>${esc(a)}</p><p class="work-recs__num is-after"><span>Round 2</span>${esc(b)}</p></li>`).join('')}</ul>`,
  // Something J will add (a visible placeholder).
  todo:s=>`${head(s)}<div class="work-todo${s.video?' work-todo--video':''} room-unit"><p class="work-todo__label">TODO</p><p>${esc(s.text)}</p></div>`,
  // A flow on one device (J, 2026-11-28): the screen shows each step in turn with the steps listed
  // beside it, or plays the flow's recording when it has one ([name, steps, video]). Several flows
  // get a tab each, and a cover (the kiosk's home screen) shows between rounds. workRoom moves it
  // on only while it's on screen, and lets it rest under the pointer and while focused.
  player:s=>{
    const one=s.flows.length<2, line=(t,p)=>`<span class="work-player__t"><b>${esc(t)}</b>${esc(p)}</span>`;
    const tabs=one?'':`<div class="work-player__tabs" role="tablist" aria-label="${esc(s.title)}">${s.flows.map(([name],i)=>
      `<button type="button" role="tab" id="${s.id}-tab-${i}" aria-controls="${s.id}-flow-${i}" aria-selected="false" tabindex="-1"><span>${num(i)}</span>${esc(name)}</button>`).join('')}</div>`;
    const flows=s.flows.map(([name,steps,video],i)=>`<div class="work-player__flow" id="${s.id}-flow-${i}"${one?'':` role="tabpanel" aria-labelledby="${s.id}-tab-${i}"`}${i?' hidden':''}>
      ${one?`<h4 class="work-subhead">${esc(name)}</h4>`:''}<ol class="work-player__steps">${steps.map(([,,t,p],k)=>video
        ?`<li><div class="work-player__step"><span class="work-player__n">${num(k)}</span>${line(t,p)}</div></li>`
        :`<li><button type="button" class="work-player__step" data-step="${k}"><span class="work-player__n">${num(k)}</span>${line(t,p)}</button></li>`).join('')}</ol></div>`).join('');
    const screens=(s.cover?img(s.cover[0],s.cover[1],'',' data-cover'):'')+s.flows.map(([name,steps,video],i)=>video
      ?`<video data-flow="${i}" muted playsinline preload="none" poster="${IMG}${steps[0][0]}" aria-label="${esc(name)}: a recording of the prototype"><source src="${ROOT}${video}" type="video/mp4"></video>`
      :steps.map(([src,alt],k)=>img(src,alt,'',` data-flow="${i}" data-step="${k}"`)).join('')).join('');
    return `<div class="work-player work-player--${s.device} room-unit" data-player>
      <div class="work-player__copy">${head(s)}${s.strong?`<p class="work-changes__h">${esc(s.strong)}</p>`:''}${(s.body||[]).map(t=>`<p class="work-player__p">${esc(t)}</p>`).join('')}${tabs}</div>
      <div class="work-player__frame ice">${screens}</div>
      <div class="work-player__flows">${flows}</div>
    </div>`;
  },
};

// A page of the projects that lie together on the lake (Other projects): each one's cover, the kind
// of project and its name, opening its own page.
function groupHTML(w) {
  return `<article class="work-case work-case--others" data-id="${w.id}" aria-labelledby="work-title-${w.id}" hidden>
    <header class="work-others__head room-unit"><h2 id="work-title-${w.id}" tabindex="-1">${esc(w.title)}</h2></header>
    <ul class="work-others">${w.group.map((id,k)=>{ const p=byWork[id]; return `<li class="room-unit" style="--d:${k+1}"><a class="work-others__card ice" href="#/work/${p.id}">
      <span class="work-others__art">${cover(p)}</span>
      <span class="work-others__copy"><span><span class="work-eyebrow">${esc(p.kicker)}</span><b>${esc(p.name)}</b></span>${arrow}</span></a></li>`; }).join('')}</ul>
  </article>`;
}

// (`glance`, the 30-second top under the opening: no room has one since J, 2026-12-10, "remove the entire
// summary boxes". The markup and its b-work.css rules stay for a room that asks for one again.)
function caseHTML(w) {
  if (w.group) return groupHTML(w);
  const nextW=byWork[NEXT[(NEXT.indexOf(w.id)+1)%NEXT.length]];
  return `<article class="work-case" data-id="${w.id}" aria-labelledby="work-title-${w.id}" hidden>
    <header class="work-hero">
      <figure class="work-hero__art ice room-unit">${cover(w,w.hero[1])}</figure>
      <div class="work-hero__copy room-unit" style="--d:1">
        ${w.kicker?`<p class="work-eyebrow">${esc(w.kicker)}</p>`:''}
        <h2 id="work-title-${w.id}" tabindex="-1">${esc(w.title)}</h2>
        ${w.tagline?`<p class="work-tagline">${esc(w.tagline)}</p>`:''}
        <dl class="work-meta">${w.meta.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </div>
    </header>
    ${w.glance?`<dl class="work-glance${w.glance.length===3?' work-glance--3':''} ice room-unit" style="--d:2">${w.glance.map(([k,v],i)=>`<div><dt class="work-tag${i===w.glance.length-1?' work-tag--warm':''}">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`:''}
    ${w.sections.map((s,j)=>`<section class="work-section work-section--${s.kind||'parts'}${s.cls?` ${s.cls}`:''} room-unit" data-nav="${esc(s.nav)}" id="work-${w.id}-${j}">${!s.kind&&s.parts?s.parts.map(p=>`<div class="work-part work-part--${p.kind}">${SECTION[p.kind](p)}</div>`).join(''):SECTION[s.kind](s)}</section>`).join('')}
    <footer class="work-end room-unit">
      ${w.page?`<a class="work-cta" href="${ROOT}${w.page[1]}">${esc(w.page[0])}${arrow}</a>`:''}
      <a class="work-next ice" href="#/work/${nextW.id}"><span class="work-next__copy"><span class="work-eyebrow">Next project</span><b>${esc(nextW.name)}</b><span class="work-next__go"><svg class="room-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span></span><span class="work-next__art">${cover(nextW)}</span></a>
    </footer>
  </article>`;
}

// The playground's tile in the dock: the crawler itself, painted small.
function crawlerThumb() {
  const c=document.createElement('canvas'); c.width=c.height=112;
  const x=c.getContext('2d'); x.fillStyle='#0E1A22'; x.fillRect(0,0,112,112); paintCrawler(x,112,112);
  return c.toDataURL();
}

// Marks the one you're on, for screen readers too (an empty aria-current reads as "false").
const mark=(el,on,kind)=>on?el.setAttribute('aria-current',kind):el.removeAttribute('aria-current');

export function workRoom({reduced,home,travel}) {
  const root=document.documentElement;
  const narrow=matchMedia('(max-width: 760px)');
  const room=document.createElement('div');
  room.className='work-room'; room.id='work-room'; room.hidden=true; room.inert=true;
  room.innerHTML=`
    <div class="work-room__field shore">
      <div class="work-scroll" tabindex="-1">${WORK.map(caseHTML).join('')}</div>
      <button class="work-jump" type="button" aria-expanded="false" aria-controls="work-steps"><span class="work-sr">Sections, now at </span><span data-now></span></button>
      <nav class="work-steps" id="work-steps" aria-label="Sections"><ol></ol><span class="work-steps__bar" aria-hidden="true"><span></span></span></nav>
    </div>
    <nav class="work-dock" aria-label="Rooms">
      <button class="work-dock__back" type="button" aria-label="Back to the lake"><svg class="room-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg><span>Lake</span></button>
      <a class="work-tile" href="#/about"><span class="work-tile__art">${img('about-portrait.webp','')}</span><span class="work-tile__name">About</span></a>
      ${DOCK.map(id=>byWork[id]).map(w=>`<a class="work-tile" href="#/work/${w.id}" data-id="${w.id}"><span class="work-tile__art">${img(w.icon,'')}</span><span class="work-tile__name">${esc(w.name)}</span></a>`).join('')}
      <a class="work-tile" href="#/playground/crawler"><span class="work-tile__art"><img src="${crawlerThumb()}" alt=""></span><span class="work-tile__name">Crawler</span></a>
    </nav>`;
  document.body.append(room);
  initSim(); // the dashboard room's simulator, now that its markup is on the page
  const scroller=room.querySelector('.work-scroll');
  const stepsList=room.querySelector('.work-steps ol');
  const cases=Object.fromEntries([...scroller.children].map(el=>[el.dataset.id,el]));
  const tiles=[...room.querySelectorAll('.work-tile[data-id]')];
  room.querySelector('.work-dock__back').addEventListener('click',home);
  // Strips of screens drift only while they're on screen, and fetch their screens just before
  // they arrive (lazy images inside a clipped, moving strip would otherwise pop in late).
  const tickers=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    target.classList.toggle('is-running',isIntersecting);
    if (isIntersecting) target.querySelectorAll('img[loading="lazy"]').forEach(i=>{ i.loading='eager'; });
  }),{root:scroller,rootMargin:'600px 0px'});
  room.querySelectorAll('.work-ticker').forEach(t=>tickers.observe(t));
  // Players (Cubby's kiosk and app): each screen of a flow in turn, or its recording, then the next
  // flow (and the cover between rounds). Like the strips, they move on only while on screen and
  // rest under the pointer and while focused; a tab or a step shows that screen. With reduced
  // motion they wait for a click.
  const DWELL=3400;
  const players=[...room.querySelectorAll('[data-player]')].map(el=>{
    const tabs=[...el.querySelectorAll('[role="tab"]')], panels=[...el.querySelectorAll('.work-player__flow')];
    const frame=el.querySelector('.work-player__frame'), cover=frame.querySelector('[data-cover]');
    const flows=panels.map((panel,i)=>({buttons:[...panel.querySelectorAll('button[data-step]')],
      shots:[...frame.querySelectorAll(`img[data-flow="${i}"]`)],video:frame.querySelector(`video[data-flow="${i}"]`)}));
    const p={el,seen:false,hover:false,focus:false,flow:0,step:cover?-1:0,timer:0};
    const running=()=>p.seen&&!p.hover&&!p.focus&&!reduced.matches&&!document.hidden;
    function show(f,k) {
      p.flow=f; p.step=k;
      tabs.forEach((t,i)=>{ t.setAttribute('aria-selected',String(i===f)); t.tabIndex=i===f?0:-1; });
      panels.forEach((panel,i)=>{ panel.hidden=i!==f; });
      cover?.classList.toggle('is-on',k<0);
      flows.forEach((fl,i)=>{
        fl.shots.forEach((im,j)=>im.classList.toggle('is-on',i===f&&j===k));
        fl.buttons.forEach((b,j)=>{ const on=i===f&&j===k; b.classList.toggle('is-on',on); mark(b,on,'step'); });
        if (fl.video) { const on=i===f&&k>=0; fl.video.classList.toggle('is-on',on); if (!on) { fl.video.pause(); fl.video.currentTime=0; } }
      });
      go();
    }
    function next() {
      const fl=flows[p.flow];
      if (p.step<0) return show(0,0);
      if (!fl.video&&p.step<fl.shots.length-1) return show(p.flow,p.step+1);
      if (p.flow<flows.length-1) return show(p.flow+1,0);
      show(0,cover?-1:0);
    }
    // (Re)start the clock on the screen showing (its step's bar fills as it runs), or the recording.
    function go() {
      clearTimeout(p.timer);
      const on=running(); el.classList.toggle('is-running',on);
      const b=p.step>=0&&flows[p.flow].buttons[p.step];
      if (b) { b.classList.remove('is-on'); void b.offsetWidth; b.classList.add('is-on'); }
      const v=p.step>=0&&flows[p.flow].video;
      if (v) { if (p.seen&&!document.hidden) v.play().catch(()=>{}); else v.pause(); return; }
      if (on) p.timer=setTimeout(next,DWELL);
    }
    p.go=go;
    tabs.forEach((t,i)=>t.addEventListener('click',()=>show(i,0)));
    el.querySelector('[role="tablist"]')?.addEventListener('keydown',e=>{
      const d={ArrowRight:1,ArrowLeft:-1}[e.key]; if (!d) return;
      e.preventDefault(); const i=(p.flow+d+tabs.length)%tabs.length; show(i,0); tabs[i].focus();
    });
    flows.forEach((fl,i)=>{
      fl.buttons.forEach((b,k)=>b.addEventListener('click',()=>show(i,k)));
      // (a recording plays through, then the next flow; under the pointer it starts over instead)
      fl.video?.addEventListener('ended',()=>{ if (running()) next(); else fl.video.play().catch(()=>{}); });
    });
    el.addEventListener('pointerenter',()=>{ p.hover=true; go(); });
    el.addEventListener('pointerleave',()=>{ p.hover=false; go(); });
    el.addEventListener('focusin',()=>{ p.focus=true; go(); });
    el.addEventListener('focusout',e=>{ if (!el.contains(e.relatedTarget)) { p.focus=false; go(); } });
    show(0,cover?-1:0);
    return p;
  });
  const playersSeen=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    const p=players.find(q=>q.el===target); p.seen=isIntersecting; p.go();
  }),{root:scroller,threshold:.35});
  players.forEach(p=>playersSeen.observe(p.el));
  document.addEventListener('visibilitychange',()=>players.forEach(p=>p.go()));
  // The hub's turnaround (Cubby): the next view every 4 s while it's on screen, resting under the
  // pointer and while focused; a button shows that view. Under reduced motion it waits for a click.
  room.querySelectorAll('[data-turn]').forEach(el=>{
    const pics=[...el.querySelectorAll('.work-turn__stage img')], btns=[...el.querySelectorAll('[data-view]')];
    let k=0, timer=0, seen=false, rest=false;
    const show=i=>{ k=(i+pics.length)%pics.length; pics.forEach((p,j)=>p.classList.toggle('is-on',j===k)); btns.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k))); go(); };
    const go=()=>{ clearTimeout(timer); if (seen&&!rest&&!reduced.matches&&!document.hidden) timer=setTimeout(()=>show(k+1),4000); };
    btns.forEach((b,j)=>b.addEventListener('click',()=>show(j)));
    el.addEventListener('pointerenter',()=>{ rest=true; go(); }); el.addEventListener('pointerleave',()=>{ rest=false; go(); });
    el.addEventListener('focusin',()=>{ rest=true; go(); }); el.addEventListener('focusout',e=>{ if (!el.contains(e.relatedTarget)) { rest=false; go(); } });
    new IntersectionObserver(([e])=>{ seen=e.isIntersecting; if (seen) pics.forEach(p=>{ p.loading='eager'; }); go(); },{root:scroller,threshold:.4}).observe(el);
    document.addEventListener('visibilitychange',go);
  });
  // SoundCloud's heuristic review: the next screen every 4.2 s while it's on screen, its step lit with a bar
  // filling, resting under the pointer and while focused; a step shows its screen. Under reduced motion it waits
  // for a click.
  room.querySelectorAll('[data-audit]').forEach(el=>{
    const scr=[...el.querySelectorAll('.sc-audit__screen')], btns=[...el.querySelectorAll('[data-step]')];
    let k=0, timer=0, seen=false, rest=false;
    const go=()=>{ clearTimeout(timer);
      if (seen&&!rest&&!reduced.matches&&!document.hidden) { el.dataset.run='1'; timer=setTimeout(()=>show(k+1),4200); } else delete el.dataset.run; };
    const show=i=>{ k=(i+scr.length)%scr.length;
      scr.forEach((s,j)=>{ s.classList.toggle('is-on',j===k); if (j===k) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden','true'); });
      btns.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)));
      const bar=btns[k].querySelector('.sc-audit__bar span'); bar.style.animation='none'; void bar.offsetWidth; bar.style.animation=''; go(); };
    btns.forEach((b,j)=>b.addEventListener('click',()=>show(j)));
    el.addEventListener('pointerenter',()=>{ rest=true; go(); }); el.addEventListener('pointerleave',()=>{ rest=false; go(); });
    el.addEventListener('focusin',()=>{ rest=true; go(); }); el.addEventListener('focusout',e=>{ if (!el.contains(e.relatedTarget)) { rest=false; go(); } });
    new IntersectionObserver(([e])=>{ seen=e.isIntersecting; if (seen) scr.forEach(s=>{ s.querySelector('img').loading='eager'; }); go(); },{root:scroller,threshold:.4}).observe(el);
    document.addEventListener('visibilitychange',go);
  });
  // Sitemaps with a button each (Cubby's app and kiosk): a button shows its map.
  room.querySelectorAll('[data-maps]').forEach(el=>{
    const btns=[...el.querySelectorAll('[data-map]')], maps=[...el.querySelectorAll('[data-map-panel]')];
    btns.forEach((b,j)=>b.addEventListener('click',()=>{ btns.forEach((x,k)=>x.setAttribute('aria-pressed',String(k===j))); maps.forEach((m,k)=>{ m.hidden=k!==j; }); }));
  });
  // The reels (Cubby's app and kiosk, Liminal's app): while one is on screen its flows play one after another, from
  // the first, each fading in over the last; a button plays that flow, and the one playing fills a bar
  // on its button. Clicking or tapping the screen holds it until it's clicked again or a flow is picked
  // (J, 2026-12-01: no Pause button; the one in the frame shows only when the keyboard reaches it).
  // Under reduced motion nothing plays on its own: the clip shown gets the video's own controls.
  room.querySelectorAll('[data-reel]').forEach(el=>{
    const vids=[...el.querySelectorAll('video[data-clip]')], btns=[...el.querySelectorAll('button[data-clip]')], hold=el.querySelector('[data-pause]');
    let k=0, seen=false, held=false, was=0;
    const sync=()=>{ const v=vids[k];
      if (reduced.matches) { vids.forEach((x,j)=>{ x.controls=j===k; if (j!==k) x.pause(); }); return; }
      if (seen&&!held&&!document.hidden) { v.preload='auto'; v.play().catch(()=>{}); vids[(k+1)%vids.length].preload='auto'; } else v.pause(); };
    const show=i=>{ const prev=vids[k]; k=(i+vids.length)%vids.length; const v=vids[k];
      // (the clip going out stays up under the one coming in until that has faded in)
      if (prev!==v) { prev.classList.add('is-was'); clearTimeout(was); was=setTimeout(()=>vids.forEach((x,j)=>{ if (j!==k) { x.classList.remove('is-was'); x.pause(); } }),520); }
      prev.classList.remove('is-on'); v.classList.add('is-on'); try { v.currentTime=0; } catch (e) {}
      btns.forEach((b,j)=>{ b.setAttribute('aria-pressed',String(j===k)); b.style.setProperty('--p','0'); }); sync(); };
    const label=()=>{ hold.classList.toggle('is-held',held); hold.lastElementChild.textContent=held?'Play':'Pause'; };
    vids.forEach((v,j)=>{
      v.addEventListener('timeupdate',()=>{ if (j===k&&v.duration) btns[j].style.setProperty('--p',String(v.currentTime/v.duration)); });
      v.addEventListener('ended',()=>{ if (j===k&&!reduced.matches) show(k+1); }); });
    btns.forEach((b,j)=>b.addEventListener('click',()=>{ held=false; label(); show(j); }));
    hold.addEventListener('click',()=>{ held=!held; label(); sync(); });
    el.querySelector('.work-reel__screen').addEventListener('click',()=>{ if (reduced.matches) return; held=!held; label(); sync(); });
    hold.hidden=reduced.matches;
    new IntersectionObserver(([e])=>{ seen=e.isIntersecting; sync(); },{root:scroller,threshold:.35}).observe(el);
    document.addEventListener('visibilitychange',sync);
  });
  // The testing clips (Cubby) and the prototype clips in SoundCloud's findings: each plays, muted
  // and looping, while it's on screen and the page is showing. A click or tap on one with a hold button
  // holds it (the button then shows a play sign), and another lets it play again; the button does the
  // same from the keyboard. Under reduced motion they keep their first frame and get controls instead.
  const recs=[...room.querySelectorAll('video[data-rec]')];
  const playRec=v=>{ if (reduced.matches) { v.controls=true; v.pause(); return; } if (v.dataset.seen&&!v.dataset.held&&!document.hidden) v.play().catch(()=>{}); else v.pause(); };
  const recsSeen=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{ target.dataset.seen=isIntersecting?'1':''; playRec(target); }),{root:scroller,threshold:.4});
  recs.forEach(v=>{ recsSeen.observe(v);
    const b=v.parentElement.querySelector('[data-hold]'); if (!b) return;
    b.hidden=reduced.matches;
    const flip=()=>{ const held=!v.dataset.held; v.dataset.held=held?'1':''; b.classList.toggle('is-held',held); b.setAttribute('aria-label',held?'Play the clip':'Pause the clip'); playRec(v); };
    b.addEventListener('click',flip);
    v.addEventListener('click',()=>{ if (!reduced.matches) flip(); }); });
  document.addEventListener('visibilitychange',()=>recs.forEach(playRec));
  // Journey maps (Cubby's personas): a click opens the map over the page, fit to the screen, swapping
  // in the sharper copy its link points at once that has loaded. A click on the map zooms to reading
  // size right where you clicked (another goes back), + and − step, dragging or scrolling looks
  // around, a pinch or Ctrl + wheel zooms, and Esc, × or a click beside the map closes it.
  // (J, 2026-12-07: "right now we can't see anything".)
  {
    const MAX=1.6, STEP=1.4;   // zoom = the map's width over its 2400px reading size
    let dlg=null, view, pic, who, tag, opener=null, bw=2400, bh=1136, k=1, fitK=1, moved=false, drag=null, pinch=null;
    const pts=new Map();
    const icon=d=>`<svg class="room-icon" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    const clamp01=v=>Number.isFinite(v)?Math.min(1,Math.max(0,v)):.5;
    const measure=()=>{
      const cs=getComputedStyle(view);
      fitK=Math.min((view.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight))/bw,
                    (view.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom))/bh);
    };
    // Zoom to nk, keeping the spot under (x, y) (or the middle) where it is; f pins a given spot of the
    // map, as a fraction across and down, under (x, y) instead.
    const zoomTo=(nk,x,y,f)=>{
      const v=view.getBoundingClientRect(), p=pic.getBoundingClientRect();
      if (x==null) { x=v.left+view.clientWidth/2; y=v.top+view.clientHeight/2; }
      const [fx,fy]=f||[clamp01((x-p.left)/p.width),clamp01((y-p.top)/p.height)];
      k=Math.min(MAX,Math.max(fitK,nk));
      pic.style.width=Math.round(bw*k)+'px'; pic.style.height=Math.round(bh*k)+'px';
      view.scrollLeft=pic.offsetLeft+fx*pic.offsetWidth-(x-v.left);
      view.scrollTop=pic.offsetTop+fy*pic.offsetHeight-(y-v.top);
      const zoomed=k>fitK*1.01;
      dlg.classList.toggle('is-zoomed',zoomed);
      dlg.querySelector('[data-z="out"]').setAttribute('aria-disabled',String(!zoomed));
      dlg.querySelector('[data-z="fit"]').setAttribute('aria-disabled',String(!zoomed));
      dlg.querySelector('[data-z="in"]').setAttribute('aria-disabled',String(k>=MAX*.999));
    };
    const build=()=>{
      dlg=document.createElement('dialog'); dlg.className='work-zoom'; dlg.setAttribute('aria-labelledby','work-zoom-title');
      dlg.innerHTML=`<div class="work-zoom__bar"><p class="work-zoom__title" id="work-zoom-title"><span class="work-sticker">Journey Map</span><span></span></p>
        <div class="work-zoom__tools"><button type="button" data-z="out" aria-label="Zoom out">${icon('<path d="M5 12h14"/>')}</button><button type="button" data-z="in" aria-label="Zoom in">${icon('<path d="M12 5v14"/><path d="M5 12h14"/>')}</button><button type="button" data-z="fit" aria-label="Fit to screen">${icon('<path d="M4 9V4h5"/><path d="M15 4h5v5"/><path d="M20 15v5h-5"/><path d="M9 20H4v-5"/>')}</button><button type="button" data-z="close" aria-label="Close">${icon('<path d="M6 6l12 12"/><path d="M18 6 6 18"/>')}</button></div></div>
        <div class="work-zoom__view" tabindex="0"><img alt="" draggable="false"></div>`;
      room.append(dlg);
      view=dlg.querySelector('.work-zoom__view'); pic=view.querySelector('img'); who=dlg.querySelector('.work-zoom__title span:last-child'); tag=dlg.querySelector('.work-sticker');
      dlg.querySelector('.work-zoom__tools').addEventListener('click',e=>{
        const z=e.target.closest('[data-z]')?.dataset.z;
        if (z==='close') dlg.close(); else if (z==='fit') zoomTo(fitK); else if (z) zoomTo(z==='in'?k*STEP:k/STEP);
      });
      // (the lake's own Esc, which leaves the room, and its other handlers stay out of it while it's open)
      ['keydown','pointerdown','dblclick','wheel'].forEach(t=>dlg.addEventListener(t,e=>e.stopPropagation()));
      dlg.addEventListener('keydown',e=>{
        if (e.key==='+'||e.key==='=') { e.preventDefault(); zoomTo(k*STEP); }
        else if (e.key==='-'||e.key==='_') { e.preventDefault(); zoomTo(k/STEP); }
        else if (e.key==='0') { e.preventDefault(); zoomTo(fitK); }
      });
      dlg.addEventListener('close',()=>{ pts.clear(); drag=pinch=null; dlg.classList.remove('is-dragging'); opener?.focus({preventScroll:true}); });
      view.addEventListener('wheel',e=>{ if (!e.ctrlKey&&!e.metaKey) return; e.preventDefault(); zoomTo(k*Math.exp(-e.deltaY*.0025),e.clientX,e.clientY); },{passive:false});
      let g0=1;   // (Safari's trackpad pinch)
      view.addEventListener('gesturestart',e=>{ e.preventDefault(); g0=k; });
      view.addEventListener('gesturechange',e=>{ e.preventDefault(); zoomTo(g0*e.scale,e.clientX,e.clientY); });
      // One pointer drags the map around; two pinch it, the spot between them staying under them.
      view.addEventListener('pointerdown',e=>{
        if (e.pointerType==='mouse'&&e.button!==0) return;
        view.setPointerCapture(e.pointerId); pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
        if (pts.size===1) { drag={x:e.clientX,y:e.clientY,sl:view.scrollLeft,st:view.scrollTop}; moved=false; }
        else if (pts.size===2) {
          const [a,b]=[...pts.values()], p=pic.getBoundingClientRect(), mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
          pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,k,f:[clamp01((mx-p.left)/p.width),clamp01((my-p.top)/p.height)]}; drag=null; moved=true;
        }
      });
      view.addEventListener('pointermove',e=>{
        if (!pts.has(e.pointerId)) return;
        pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
        if (pinch&&pts.size>=2) { const [a,b]=[...pts.values()]; zoomTo(pinch.k*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d,(a.x+b.x)/2,(a.y+b.y)/2,pinch.f); return; }
        if (!drag) return;
        const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
        if (!moved&&Math.hypot(dx,dy)>5) { moved=true; dlg.classList.add('is-dragging'); }
        if (moved) { view.scrollLeft=drag.sl-dx; view.scrollTop=drag.st-dy; }
      });
      const lift=e=>{
        if (!pts.has(e.pointerId)) return;
        pts.delete(e.pointerId); dlg.classList.remove('is-dragging');
        if (pinch&&pts.size<2) { pinch=null; const [a]=[...pts.values()]; drag=a?{x:a.x,y:a.y,sl:view.scrollLeft,st:view.scrollTop}:null; }
        else if (!pts.size) drag=null;
      };
      view.addEventListener('pointerup',lift); view.addEventListener('pointercancel',lift);
      // A click or tap (not the end of a drag): on the map it zooms in there, or back out; beside it, it
      // closes. (The second click of a double-click is let go.)
      view.addEventListener('click',e=>{
        if (moved||e.detail>1) return;
        const p=pic.getBoundingClientRect();
        if (e.clientX<p.left||e.clientX>p.right||e.clientY<p.top||e.clientY>p.bottom) dlg.close();
        else zoomTo(k<.95?1:fitK,e.clientX,e.clientY);
      });
      addEventListener('resize',()=>{ if (!dlg.open) return; const fitted=k<=fitK*1.01; measure(); zoomTo(fitted?fitK:k); });
      addEventListener('hashchange',()=>{ if (dlg.open) dlg.close(); });
    };
    const open=a=>{
      if (!dlg) build();
      opener=a;
      const im=a.querySelector('img');
      bw=+im.getAttribute('width')||im.naturalWidth; bh=+im.getAttribute('height')||im.naturalHeight;
      who.textContent=a.dataset.zoom; tag.textContent=a.dataset.zoomKind??'Journey Map'; tag.hidden=!tag.textContent; pic.alt=im.alt; pic.src=im.currentSrc||im.src;
      if (a.href!==pic.src) { const big=new Image(); big.src=a.href; big.decode().then(()=>{ if (opener===a&&dlg.open) pic.src=big.src; }).catch(()=>{}); }
      dlg.showModal(); measure(); zoomTo(fitK); view.focus({preventScroll:true});
    };
    room.addEventListener('click',e=>{
      const a=e.target.closest('a[data-zoom]');
      if (!a||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;   // (a modified click opens the big copy in a tab)
      e.preventDefault(); open(a);
    });
  }
  // A style tile shows the product's own typeface, fetched (just the letters it needs) the first
  // time its case is opened.
  const fonts=new Set();
  const loadFonts=el=>el.querySelectorAll('[data-font]').forEach(t=>{
    if (fonts.has(t.dataset.font)) return; fonts.add(t.dataset.font);
    const l=document.createElement('link'); l.rel='stylesheet'; l.href=t.dataset.font; document.head.append(l);
  });
  let current=null, timers=[], sections=[], stepButtons=[];

  // Sections settle in (rise and fade) the first time they scroll into view.
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
  }),{root:scroller,threshold:.08});
  const watch=()=>cases[current]?.querySelectorAll('.room-unit:not(.is-in)').forEach(el=>io.observe(el));

  // Beside the column: the case study's sections, the one you're reading lit, with a bar that
  // fills as you go down.
  // To a section. Pictures that load on the way there can push it down, so once the scroll has come
  // to rest it is put right, unless you have started scrolling yourself.
  let trip=null;
  function goTo(section) {
    trip?.abort(); trip=new AbortController();
    const {signal}=trip, off=()=>section.offsetTop-24;
    const move=()=>scroller.scrollTo({top:off(),behavior:reduced.matches?'auto':'smooth'});
    ['wheel','touchstart','keydown'].forEach(t=>room.addEventListener(t,()=>trip?.abort(),{signal,passive:true}));
    let tries=0;
    scroller.addEventListener('scrollend',()=>{ if (tries++<3&&Math.abs(off()-scroller.scrollTop)>8) move(); else trip?.abort(); },{signal});
    move();
  }
  function buildSteps() {
    trip?.abort();
    openSteps(false);
    sections=[...cases[current].querySelectorAll('[data-nav]')];
    steps.hidden=jump.hidden=!sections.length;   // (a page with no sections, like Other projects, has no list)
    stepsList.innerHTML=''; stepButtons=sections.map(section=>{
      const li=document.createElement('li'), b=document.createElement('button');
      b.type='button'; b.textContent=section.dataset.nav;
      b.addEventListener('click',()=>goTo(section));
      li.append(b); stepsList.append(li); return b;
    });
  }
  function progress() {
    const max=Math.max(1,scroller.scrollHeight-scroller.clientHeight);
    room.style.setProperty('--work-p',(scroller.scrollTop/max).toFixed(4));
    const line=scroller.scrollTop+scroller.clientHeight*.35;
    let lit=0; sections.forEach((s,i)=>{ if (s.offsetTop<=line) lit=i; });   // (the opening counts as the first)
    if (scroller.scrollTop>=max-4) lit=sections.length-1;
    stepButtons.forEach((b,i)=>{ b.classList.toggle('is-current',i===lit); mark(b,i===lit,'location'); });
    const past=scroller.scrollTop>scroller.clientHeight*.5;   // the cover has gone by
    jump.classList.toggle('is-shown',past); if (!past) openSteps(false);
    now.textContent=sections[lit]?.dataset.nav||'';
  }
  scroller.addEventListener('scroll',progress,{passive:true});

  // On narrower windows the list has no room beside the column (b-work.css): a button in the corner
  // names the section you're reading and opens the list. Picking a section, Esc, a press anywhere
  // else or moving the focus on closes it.
  const steps=stepsList.parentElement, jump=room.querySelector('.work-jump'), now=jump.querySelector('[data-now]');
  const openSteps=on=>{ steps.classList.toggle('is-open',on); jump.setAttribute('aria-expanded',String(on)); };
  const inSteps=t=>steps.contains(t)||jump.contains(t);
  jump.addEventListener('click',()=>openSteps(!steps.classList.contains('is-open')));
  stepsList.addEventListener('click',e=>{ if (!steps.classList.contains('is-open')||!e.target.closest('button')) return; jump.focus({preventScroll:true}); openSteps(false); });
  room.addEventListener('pointerdown',e=>{ if (!inSteps(e.target)) openSteps(false); });
  steps.addEventListener('focusout',e=>{ if (e.relatedTarget&&!inSteps(e.relatedTarget)) openSteps(false); });
  room.addEventListener('keydown',e=>{   // (Esc closes the list first; only then does it leave the room)
    if (e.key!=='Escape'||!steps.classList.contains('is-open')) return;
    e.preventDefault(); e.stopPropagation(); openSteps(false); jump.focus({preventScroll:true});
  });

  // From a card with a project's cover on it (Next project, Other projects), that picture grows into
  // the cover at the top of the page it opens. Which card was pressed is noted here; the address
  // changes just after, and select() uses it.
  let pressed=null;
  room.addEventListener('click',e=>{
    const a=e.target.closest('.work-next,.work-others__card');
    pressed=a&&!(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)?a.querySelector('.work-cover'):null;
  });
  function morph(id,from,show) {
    const el=cases[id], to=el.querySelector('.work-hero .work-cover');
    const wait=ms=>new Promise(r=>setTimeout(r,ms));
    from.closest('.work-case').classList.add('is-departing');
    to.loading='eager';
    // (the page waits a moment, still in use, for the picture; a slow one just comes in late)
    Promise.race([Promise.all([to.decode().catch(()=>{}),wait(160)]),wait(600)]).then(()=>{
      if (current!==id) return;
      from.style.viewTransitionName='work-cover';
      const trip=document.startViewTransition(()=>{
        from.style.viewTransitionName='';
        el.classList.add('is-morphed'); el.querySelector('.work-hero__art').classList.add('is-in');
        show(); to.style.viewTransitionName='work-cover';
      });
      trip.ready.catch(()=>{});   // (skipped when the tab is hidden: the page is simply there)
      trip.updateCallbackDone.then(()=>el.querySelector('h2').focus({preventScroll:true}));
      trip.finished.finally(()=>{ to.style.viewTransitionName=''; });
    });
  }

  // Show one project. Switching between projects fades the old column out and the new one up.
  function select(id,swap) {
    const prev=current, from=pressed; current=id; pressed=null;
    room.dataset.case=id;   // (lets a project color the room around it, as Cubby does in green)
    // (the group's tile stays lit on its projects' pages)
    const lit=DOCK.includes(id)?id:WORK.find(w=>w.group?.includes(id))?.id;
    tiles.forEach(t=>mark(t,t.dataset.id===lit,'page'));
    const show=()=>{
      Object.values(cases).forEach(el=>{ el.hidden=el.dataset.id!==id; el.classList.remove('is-leaving','is-departing'); if (el.hidden) el.classList.remove('is-morphed'); });
      scroller.scrollTop=0; buildSteps(); progress(); watch(); loadFonts(cases[id]);
    };
    if (swap && from && prev!==id && !reduced.matches && document.startViewTransition) morph(id,from,show);
    else if (swap && prev && prev!==id && !reduced.matches) {
      cases[prev].classList.add('is-leaving');
      timers.push(setTimeout(()=>{ show(); cases[id].querySelector('h2').focus({preventScroll:true}); },170));
    } else show();
  }

  return {
    root:room,
    // How far the view pans: everything but the dock's strip of lake (on phones, all of it; the
    // dock becomes a bar along the bottom).
    fit() {
      // On big windows the room scales up with them, as About does: at its own size (made for
      // 1440 x 860) the column was a third of a large screen, with 11px labels.
      const zoom=narrow.matches?1:Math.min(2,Math.max(1,Math.min(innerWidth/1440,innerHeight/860)));
      const at=scroller.scrollTop/Math.max(1,scroller.scrollHeight);
      [scroller,steps,room.querySelector('.work-dock')].forEach(el=>{ el.style.zoom=zoom; });
      if (!room.hidden) { scroller.scrollTop=at*scroller.scrollHeight; progress(); }
      const dock=narrow.matches?0:Math.round(104*zoom);
      root.style.setProperty('--work-dock',dock+'px');
      root.style.setProperty('--work-pan',(innerWidth-dock)+'px');
    },
    show(route,quick,swap) {
      if (!swap) { timers.forEach(clearTimeout); timers=[]; room.hidden=false; room.inert=false; }
      select(route.id,swap);
      if (!swap) timers.push(setTimeout(watch,quick?0:travel*.45));
    },
    arrived() { watch(); cases[current]?.querySelector('h2').focus({preventScroll:true}); },
    hide() { timers.forEach(clearTimeout); timers=[]; room.inert=true; },
    park() { if (room.inert) room.hidden=true; },
    returnFocus() { document.querySelector(`.under a[href="#/work/${current}"]`)?.focus({preventScroll:true}); },
  };
}
