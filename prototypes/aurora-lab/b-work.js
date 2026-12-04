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

const WORK=[
  // Liminal carries its whole case study, laid out to scan: every section of the page is here,
  // each led by something to look at (screens, photos, results grids, the style tile).
  {id:'liminal',name:'Liminal',icon:'liminal/liminal-logo.svg',page:['Case study','projects/liminal.html'],
    kicker:'Student Team Project',title:'Liminal',tagline:'your space to breathe, reflect, and grow',
    hero:['liminal/mockup-trio.jpg','Three lavender phones on a pastel set, showing the Sublab, Home and Journal screens'],
    meta:[['Year','2025'],['Duration','10 Weeks'],['Team','3 people'],['My Roles','UI Design, UX Research, Visual Design']],
    // The 30-second top (J approved 2026-12-03, after Figma's early-career panels: a reviewer gives a
    // project about 30 seconds). Each line is taken from this room's own copy (Problem Space, Overview,
    // My contribution, Round 2 and Reflection); the four main rooms have one, shown under the opening.
    glance:[['Problem','Many young adults want real connection, but anxiety and depression make reaching out feel impossible.'],
      ['Who it’s for','People with anxiety and depression who feel stuck, caught in overthinking and pulling away from others.'],
      ['My role','A team of 3 did the research, wireframes and both rounds of testing together. The final redesign is mine.'],
      ['Result','Creating a track was the hardest task in both rounds, so the final onboarding teaches SubLab step by step.']],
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
        stats:[['23','Survey questions'],['32','Survey responses'],['3','Question types'],['7','Interviews']],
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
      // flow: a phone playing it tapped through, a flow per clip, under the section's heading, then the
      // final design's screens as before. No line under the title (J). The clips are the coded app,
      // prototypes/liminal-app, recorded by scratchpad rec/rec.mjs; the buttons are the flow names used
      // below, and the only words typed are the Figma's own.)
      {nav:'Final Delivery',cls:'work-section--roomy',parts:[
        {kind:'text',eyebrow:'Final Delivery',title:'Introducing Liminal'},
        {kind:'reel',device:'phone',dir:'assets/video/liminal-app/',eyebrow:'Liminal app',title:'Working prototype',poster:'liminal/app-flow/onboarding.webp',
          clips:[['onboarding','Onboarding','Onboarding in the Liminal app: the splash, Log in, then Create new, and the eight welcome pages: Welcome to Liminal, making a habit, finding your way around, the Sublab, the tutorial, the Sublab’s two choices, Start Meditation, and That’s it for now. Get started opens Home.','liminal/app-flow/onboarding.webp'],
            ['sublab','SubLab','Making a subliminal in the Liminal app: Create New Subliminal, then the tutorial. Alpha as the frequency base, the title Pathway to Success, and Gentle Rainfall as the background sound. Final touch, with Convert to ultrasound on, then Generate. It joins the Library, plays, and opens in the full player.','liminal/app-flow/sublab.webp'],
            ['meditation','Meditation','A solo session in the Liminal app: Solo, with Pathway to Success, Gentle Rainfall, Alpha, affirmations below threshold and a timer. Begin session opens the player. Repeat goes off and the track moves to its last seconds. Finished: That’s one minute.','liminal/app-flow/meditation.webp'],
            ['journal','Journal','The Journal in the Liminal app: today’s mood set to Good, Thursday’s diary entry, then Statistics, with an 8 day streak, the mood over the week and the most frequent moods.','liminal/app-flow/journal.webp'],
            ['community','Profile & Community','Posting in the Liminal app: from a new profile to Community, then a new post, “Lately, I’ve been recording affirmations in my own voice and wow, the impact is different.”, with the affirmation I am enough, just as I am. It tops the feed and shows on the profile.','liminal/app-flow/community.webp']]},
        {kind:'flows',dir:'liminal/screens/',
        items:[
          ['Onboarding','Onboarding introduces the home screen and habit setup, then focuses on SubLab, the feature testers found most confusing, with a step-by-step tutorial.',
            [['onboarding-welcome','Welcome'],['onboarding-habits','Habits'],['onboarding-sublab','SubLab'],['onboarding-tutorial','Tutorial']]],
          ['SubLab','Pick a frequency base (Delta to Gamma), write or record your affirmations, choose a background sound, and let the Composer mix your voice in quietly underneath.',
            [['sublab-frequencies','Frequencies'],['sublab-composer','Composer'],['sublab-background-sound','Background sound'],['sublab-confirm','Final touch']]],
          ['Meditation','Choose guided, to follow a voice, or solo, to build your own session from sound, a base frequency, affirmations and a timer.',
            [['meditation','Guided or solo'],['meditation-solo','Solo setup'],['meditation-player','Now playing'],['meditation-finished','Session complete']]],
          ['Journal','Pick habits from templates, log your mood, see your streaks and progress, and write your daily diary.',
            [['habit-templates','Habit templates'],['journal-mood','Mood'],['habit-statistics','Statistics'],['journal-write','Diary']]],
          ['Profile & Community','See your streaks and achievements, post your own affirmations or save others’, and search posts by topic.',
            [['profile','Profile'],['community','Community'],['community-post','New post'],['community-search','Search']]]]}]},
      {nav:'Reflection',kind:'reflect',title:'Reflection',
        pull:['The biggest lesson for me','when a feature is unfamiliar, the design has to explain it, not just display it.'],
        body:'Testing early showed us where people got lost. In both rounds, creating a track in SubLab was the hardest task. The redesign helped: 2 of 6 people finished it with no trouble in round 2, against none of 5 in round 1. But it was still the weakest task, and that remaining confusion shaped the final onboarding, which now walks people through SubLab step by step.'},
    ]},
  {id:'soundcloud',name:'SoundCloud',icon:'soundcloud/thumb.jpg',page:['Case study','projects/soundcloud.html'],
    kicker:'Student Team Project, UX Research',title:'SoundCloud',tagline:'Spotify habits don’t work on SoundCloud',
    hero:['soundcloud/cover.jpg','Four phones showing our SoundCloud redesign: the full player with back, pause and next buttons, an artist page, Saved songs, and an ad playing in the mini player'],
    meta:[['Year','2026'],['Duration','10 Weeks'],['Team','3 people'],['My Roles','UX Research, Prototyping']],
    // (the 30-second top, from the Overview, the Challenge, My contribution and Impact)
    glance:[['Problem','Spotify users who try SoundCloud get stuck on things they do without thinking: skipping a song, saving one, getting past an ad.'],
      ['Who it’s for','Spotify users opening SoundCloud for the first time.'],
      ['My role','I designed and coded the prototype we tested in both unmoderated rounds, and moderated 2 of our 5 sessions.'],
      ['Result','Waiting out an ad: 5 of 5 got stuck on the real app, 0 of 4 with our redesign.']],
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
      {nav:'Approach',kind:'steps',eyebrow:'Research Approach',title:'Find the problems, then test the fixes',
        lead:'Each method answered a different question. The heuristic review told us where to look, the moderated sessions showed us why people got stuck, and two unmoderated rounds told us whether our fixes worked with no one there to help.',
        steps:[['Heuristic evaluation','We reviewed the real app against usability heuristics: no skip buttons on the full player, two unskippable ads before the first song, artist links hidden behind “Show more.”'],
          ['Moderated usability tests','We watched people skip, save, find their saved music and get past an ad, and asked them why they did what they did.'],
          ['Unmoderated test, Round 1','Our first redesign, tested on UserTesting with no moderator, to see if the fixes worked without help.'],
          ['Unmoderated test, Round 2','The same tasks and success criteria as Round 1, so we could tell whether our changes made things better.']]},
      {nav:'Findings',kind:'compare',eyebrow:'Key Findings',title:'Four habits SoundCloud breaks',items:[
        ['Skip isn’t where Spotify users look for it',[{src:'soundcloud/screens/real-player.jpg',alt:'The SoundCloud app player: song title, cover art and waveform, with no skip or pause buttons.',tag:'SoundCloud app',tone:'bad',rings:[[0.03,0.732,0.94,0.036,'pill']],label:'No skip buttons'},{src:'soundcloud/screens/player.jpg',alt:'Our redesigned player: back, pause and next buttons under the waveform, and one Save button at the top.',tag:'Our redesign',tone:'good',rings:[[0.16,0.724,0.68,0.094,'pill']],label:'Back, pause and next row',lens:{cx:0.5,cy:0.771,z:1.35,mw:100,mh:38,my:0.771}}],'4 of 5 looked at the bottom for skip. With a back, pause and next row: 3/5 → 5/5 → 4/4 changed songs on their own.'],
        ['The heart saves, but it looks like a like',[{src:'soundcloud/screens/real-player.jpg',alt:'The SoundCloud app player after tapping the heart: the heart in the bottom bar and a small Saved to Library pop-up above it.',tag:'SoundCloud app',tone:'bad',rings:[[0.334,0.832,0.333,0.057,'pill'],[0.078,0.899,0.192,0.044,'pill']],label:'Heart + quick pop‑up'},{src:'soundcloud/screens/round1-heart-and-save.jpg',alt:'Round 1 prototype: a Saved button at the top and the heart still in the bottom bar.',tag:'Round 1',tone:'bad',rings:[[0.042,0.186,0.272,0.054,'pill'],[0.062,0.92,0.204,0.041,'pill']],label:'Save added, heart kept'},{src:'soundcloud/screens/player.jpg',alt:'Round 2 prototype: one Save button at the top and no heart in the bottom bar.',tag:'Round 2',tone:'good',rings:[[0.043,0.186,0.248,0.055,'pill']],label:'One Save button',lens:{cx:0.167,cy:0.2135,z:2.4,mw:62,mh:62,my:0.2135,round:true}}],'4 of 5 weren’t sure the heart saved. Round 1 kept the heart and confused 3 of 5; with one Save button, 0 of 4.'],
        ['An ad freezes the whole app',[{src:'soundcloud/screens/real-ad.jpg',alt:'The SoundCloud app during an ad: the ad fills the screen, with a countdown and the song that plays after it at the bottom.',tag:'SoundCloud app',tone:'bad',rings:[[0.853,0.889,0.119,0.057,'pill']],label:'Wait out the countdown'},{src:'soundcloud/screens/ad-mini-player.jpg',alt:'Our redesign: the Home screen stays usable while an ad plays in the mini player, which says what is playing next.',tag:'Our redesign',tone:'good',rings:[[0.016,0.808,0.968,0.089,'pill']],label:'The ad moves to the mini player',lens:{cx:0.35,cy:0.8525,z:1.4,mw:104,mh:40,my:0.8525}}],'5 of 5 had to wait out an ad. With the ad in the mini player, 0 of 4 got stuck.'],
        ['Artist pages are hard to reach',[{src:'soundcloud/screens/player.jpg',alt:'Our Round 2 player: the artist’s name, Kairo, sits under the song title as plain text.',tag:'Round 2 player',tone:'bad',rings:[[0.043,0.124,0.121,0.025,'pill']],label:'Name looks like plain text',lens:{cx:0.18,cy:0.123,z:2.2,mw:70,mh:32,my:0.1365,side:'left'}},{src:'soundcloud/screens/artist.jpg',alt:'Our artist page for Kairo: profile, Follow button, an About section with hometown and bio, and links to Instagram, TikTok and YouTube.',tag:'Our artist page',tone:'good',rings:[[0.025,0.514,0.96,0.25,'box']],label:'About section with links'}],'Our About section worked for everyone who reached it. Getting there didn’t: 3 of 5 went straight to the artist in Round 1, 1 of 4 in Round 2.']]},
      {nav:'Impact',kind:'stats',eyebrow:'Impact',title:'Same tasks, far fewer people stuck',
        stats:[['2/5 → 0/4','couldn’t change songs on their own'],['4/5 → 0/4','weren’t sure their song had saved'],['5/5 → 0/4','got stuck waiting out an ad']],
        body:'The real app compared with our final redesign. These are small groups, so we treat them as strong signals, not final proof.'},
      {nav:'Final Delivery',kind:'screens',eyebrow:'Final Delivery',title:'The redesign we tested',shots:[
        ['soundcloud/screens/player.jpg','Player'],['soundcloud/screens/saved-songs.jpg','Saved songs'],['soundcloud/screens/ad-mini-player.jpg','Ad in the mini player'],['soundcloud/screens/artist.jpg','Artist page']]},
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
    // (the 30-second top, from the Problem, the Personas cells, My contribution and Validation)
    glance:[['Problem','It’s not that there isn’t enough food. It’s that people can’t reach it.'],
      ['Who it’s for','Neighbors who donate or sell, and neighbors who receive or buy.'],
      ['My role','UI/Visual Design Lead on a team of 6. I designed the Cubby kiosk, from lo-fi sketches to the final hi-fi kiosk.'],
      ['Result','Finding a review went from 2 of 10 to 9 of 10, and the SUS score from 83 to 90.75.']],
    sections:[
      {nav:'Overview',kind:'intro',title:'Overview',
        lead:'Cubby is a community-sharing app and neighborhood locker system designed to make giving food and everyday items accessible, easy, and safe.',
        how:['Share it in the app or at the kiosk','Drop it off at the hub','A neighbor picks it up'],
        team:['Team Cubby',[['Rachel','Project Lead, UI + Visual Design'],['Grant','UX/Interaction Design Lead'],['J (me)','UI/Visual Design Lead',true],
          ['Kayla','Branding/Promotion Lead, Data Analyst'],['Ruth','Contents Lead, Physical Prototype Lead'],['Janya','User Research Lead, Physical Prototype Lead']]],
        list:['My contribution',['Led UI and visual design, and led the visuals of our check-in decks with Rachel.',
          'Designed the Cubby kiosk, from my lo-fi sketches to the mid-fi locker screens to the final hi-fi kiosk.',
          'Presented the Cubby hub in our final pitch.','Made the ecosystem map with Grant, and interviewed participants with him.']],
        image:['cubby/look/app.webp','Three phones showing the Cubby app: browsing items, a pickup code and an order, on a green background']},
      // (trimmed 2026-11-27, J: "too much information", and the screens too small to see. Cut: the
      // market gaps, the research cards and hesitations, both personas and their journeys, the card
      // sort and both sitemaps, the moving strips of screens, the hub's side views, the worldwide
      // food-sharing numbers and the lookbook. Nothing kept was reworded; the one new line is the
      // research lead, made of the survey and interview counts the room already had. 2026-11-28:
      // the lo-fi strip is back, after J's sketches, and the kiosk and app are players; see below.)
      {nav:'Problem',parts:[
        {kind:'statcards',eyebrow:'The Problem',title:'It’s not that there isn’t enough food. It’s that people can’t reach it.',
          stats:[['1 in 7','households in America experienced food insecurity in 2024'],['60 million tons','of food waste is generated by the U.S. every year'],['130 billion meals','worth of food, thrown away',1]],
          caption:'Food Research & Action Center, 2026; Recycle Track Systems, 2026'},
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
      {nav:'Personas',parts:[
        {kind:'cells',eyebrow:'Personas + Journeys',title:'Who we are designing for',cells:[['Contributors','Those who donate or sell'],['Patrons','Those who receive or buy'],['Online','Via the Cubby app'],['In-person','At the cubby hub']]},
        {kind:'persona',photo:['cubby/personas/denise.webp','Persona photo for Denise: a smiling woman with grey curly hair checking her phone on a sofa'],
          tag:'Persona 1: Online contributor → In-person patron',name:'Denise Hills',facts:'Age 58, office manager, home cubby: Goodfortune Market',
          bio:'Denise loves baking and lists her extra items on Cubby, some for free and some for a price. When it comes to community sharing apps, she wants a quick item drop-off process and no scheduling meetups with strangers at her home. While dropping off an item at the Cubby hub, she takes a look at the free pantry, but isn’t sure she’s allowed to take anything or if the food is really safe.',
          quote:'“I think the combination of convenience and you know helping people is important for me.”',
          needs:[['Unsure when she will get paid','Clear payment + pickup confirmation'],['Nervous about scheduling meetups with strangers','Quick drop-off, no meetups'],
            ['Hesitant to take food from the pantry','Reassurance that she can use the free pantry','Visible food safety info']],
          journey:[['Item sold','Neutral, optimistic','“I’d rather not have a stranger come to my house. A locker handoff sounds safer.”','Scheduling item drop-off meetups, potentially at her home','Cubby hub system provides a neutral drop-off or pick-up location'],
            ['Cubby arrival','Hopeful, lost','“I hope the Cubby is easy to find and close to parking.”','Concern over how accessible the Cubbies are to her','Cubby hub locations chosen based on community accessibility'],
            ['Item drop-off','Anxious, unsure','“I dropped off the item...but how will I know when the buyer gets it?”','Worried the item could be taken or go bad before the buyer arrives','Confirmation notification sent to sellers after an item is picked up'],
            ['Browsing donations','Curious','“I could really use that. Is this meant for me, or only people in need?”','Feels as though free items are only for people in need','Show food safety guidelines. Show community impact to normalize taking donations'],
            ['Pantry pick-up','Satisfied, excited, motivated','“This will be perfect for dinner tonight. I’ll bring something next time.”',null,'Personal impact screen on the Cubby hub kiosk and app to incentivize her to sell or donate again']]},
        {kind:'persona',key:1,photo:['cubby/personas/elena.webp','Persona photo for Elena: a smiling woman in a kitchen holding two bowls of fresh vegetables'],
          tag:'Persona 2: In-person contributor → Online patron',name:'Elena Witt',facts:'Age 34, elementary school teacher, home cubby: Elm St Library',
          bio:'Elena hates wasting food and thinks neighbors should share more. She drops off her extra groceries at the Cubby on her way home. While there she learns neighbors can sell things through Cubby too, so she makes an account. She wants to save money without meeting strangers, like on Marketplace.',
          quote:'“I would need more information on how secure the lockers are and how I know for sure I am going to get my item.”',
          needs:[['Complicated drop-off process','Quick drop-off on her way home'],['Can’t tell if a seller is trustworthy','Reviews for sellers and items'],['Worried the item won’t be as pictured','Accurate item images and descriptions']],
          journey:[['Cubby arrival','Content, interested','“Oh, there’s a spot nearby where I can quickly drop off extra food.”','Inaccessible or inconvenient location makes donating difficult','Place Cubbies in accessible or high-traffic spots'],
            ['Donation drop-off','Relieved, happy','“That was so easy. I’m glad all that food won’t go to waste.”','Complicated drop-off process','Guided drop-off process on a few short screens'],
            ['App exploration','Curious','“Wait, I can buy things online here too? What else is in these lockers?”','Has to create an account before browsing items','Concise and engaging onboarding. Show impact to inspire interaction with the app'],
            ['Item bought','Hesitant, interested','“I hope this item matches the photo, and that the seller is trustworthy.”','Can’t verify if the seller is trustworthy and if the item will be as described','Visible seller ratings and reviews. Require a photo of the item at drop-off'],
            ['Item pick-up','Delighted','“Worth the wait. I’ll check back to see what else shows up.”','Has to wait for item to be dropped-off','Suggest similar items nearby to keep people engaged while they wait']]}]},
      {nav:'Sitemap',parts:[
        {kind:'statcards',eyebrow:'Card Sort + Sitemap',title:'Building the foundation',lead:'A closed card sort on the Cubby sitemap, run twice, with the tabs revised between rounds.',
          stats:[['30','feature cards',1],['5','navigation bar tabs + “I’m not sure”',1],['12','participants in total, 6 per round, different participants each round',1]]},
        {kind:'changes',labels:['What we found','What we changed'],items:[
          ['Browsing needed its own tab','Cards under Explore doubled from 21 to 47','Added an Explore tab'],
          ['People were split on how to sort items for sale vs donated items','“Add” sounded like selling only, so donations scattered','List screen holds both free and priced items'],
          ['Pay & report felt lost','These kept drifting to Explore or “not sure”','Pay & report moved to item and cubby screens'],
          ['Account settings in Profile','Profile became a catch-all, about 11 of 30 cards','Profile stays as the account hub']]},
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
            note:[['On every screen:','Help, Door didn’t open, New here?, Still there?'],['Shared screen:','Pickups, drop-offs and check-ins use one Enter code screen.']]}]}]},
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
              ['cubby/sketch/drop-5-kiosk-opens.webp','Kiosk sketch: 05 is open, place your sourdough inside and close the door','Cubby opens (drop off)',undefined,1]]]]},
        {kind:'strips',sub:1,title:'Mid-fidelity wireframes',strips:[
          ['App',[['cubby/mid/m-onb-welcome.webp','Mid-fidelity wireframe: Welcome','Welcome'],['cubby/mid/m-onb-how.webp','Mid-fidelity wireframe: How Cubby works','How Cubby works'],
            ['cubby/mid/m-onb-phone.webp','Mid-fidelity wireframe: Phone number','Phone number'],['cubby/mid/m-onb-home.webp','Mid-fidelity wireframe: Pick your home Cubby','Pick your home Cubby'],
            ['cubby/mid/m-onb-in.webp','Mid-fidelity wireframe: You’re in','You’re in'],['cubby/mid/m-explore.webp','Mid-fidelity wireframe: Explore','Explore'],
            ['cubby/mid/m-search.webp','Mid-fidelity wireframe: Search tapped','Search tapped'],['cubby/mid/m-results.webp','Mid-fidelity wireframe: Results','Results'],
            ['cubby/mid/m-filters.webp','Mid-fidelity wireframe: Filters','Filters'],['cubby/mid/m-bag.webp','Mid-fidelity wireframe: Shopping bag','Shopping bag'],
            ['cubby/mid/m-pickup.webp','Mid-fidelity wireframe: Pickup details','Pickup details'],['cubby/mid/m-neighbor.webp','Mid-fidelity wireframe: a neighbor’s profile, with their listings','Neighbor profile'],
            ['cubby/mid/m-listing.webp','Mid-fidelity wireframe: Listing detail','Listing detail'],['cubby/mid/m-reviews.webp','Mid-fidelity wireframe: All reviews','All reviews'],
            ['cubby/mid/m-report.webp','Mid-fidelity wireframe: Report sheet','Report sheet'],['cubby/mid/m-review.webp','Mid-fidelity wireframe: Leave a review','Leave a review']]],
          ['Kiosk',[['cubby/mid/k-idle.webp','Mid-fidelity kiosk wireframe: Idle screen','Idle screen'],['cubby/mid/k-home.webp','Mid-fidelity kiosk wireframe: Locker home','Locker home'],
            ['cubby/mid/k-details.webp','Mid-fidelity kiosk wireframe: Add item details','Add item details'],['cubby/mid/k-opens-drop.webp','Mid-fidelity kiosk wireframe: Cubby opens for a drop off','Cubby opens (drop off)'],
            ['cubby/mid/k-thanks.webp','Mid-fidelity kiosk wireframe: Thanks, neighbor','Thanks, neighbor'],['cubby/mid/k-browse.webp','Mid-fidelity kiosk wireframe: Browse donations','Browse donations'],
            ['cubby/mid/k-say-thanks.webp','Mid-fidelity kiosk wireframe: Say thanks','Say thanks'],['cubby/mid/k-code.webp','Mid-fidelity kiosk wireframe: Enter code','Enter code'],
            ['cubby/mid/k-photo-proof.webp','Mid-fidelity kiosk wireframe: Photo proof','Photo proof'],['cubby/mid/k-check.webp','Mid-fidelity kiosk wireframe: Cubbies to check','Cubbies to check'],
            ['cubby/mid/k-log.webp','Mid-fidelity kiosk wireframe: Log temp and photo','Log temp and photo'],['cubby/mid/k-help.webp','Mid-fidelity kiosk wireframe: Help','Help'],
            ['cubby/mid/k-door.webp','Mid-fidelity kiosk wireframe: Door didn’t open','Door didn’t open'],['cubby/mid/k-new-here.webp','Mid-fidelity kiosk wireframe: New here?','New here?']],1]]}]},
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
        {kind:'tested',sub:1,title:'How we tested',lead:'The same test in both rounds: Round 1 on the first hi-fi prototype, Round 2 on the second.',
          facts:CUBBY_FACTS,
          photos:[['cubby/testing/phone.webp','A participant trying the Cubby prototype on a phone at a kitchen counter'],['cubby/testing/laptop.webp','A participant trying the Cubby prototype on a laptop']],
          boards:[['cubby/testing/round1-strip.webp','The team’s FigJam notes from the 10 Round 1 sessions, a notes table and an SUS and NPS sheet for each participant, shown too small to read','Round 1, 10 sessions','cubby/testing/round1.webp']]},
        {kind:'findings',sub:1,title:'First hi-fi iteration',lead:'Round 1 prototype, the version we tested.',
          items:[['Checkout felt confusing','Reserve, message and checkout used mismatched status labels, and people didn’t know why they had to message the seller.',['cubby/app/r1-basket.webp','Round 1 basket: a bag of apples marked Accepted, with Message and Checkout buttons side by side']],
            ['Posting was hidden','The community board’s add button sat inside the prompts, so people couldn’t tell where to post.',['cubby/app/r1-board.webp','Round 1 community board: this week’s prompt and the latest posts, with no button to add your own']],
            ['Free and donated got mixed up','Free sales and donations blurred together, which caused confusion at kiosk drop-off.',['cubby/app/r1-list.webp','Round 1 List an item: photos, a name, then Free or Sell it chips halfway down the form']]]}]},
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
        {kind:'findings',sub:1,title:'Second hi-fi iteration',lead:'Round 2 prototype, after testing.',
          items:[['Checkout is clear when messaging the seller is not required','Participants correctly named the pickup code, Cubby, and steps.',['cubby/app/basket.webp','Round 2 basket: Blueberry muffins with a Check out button, and Chat to make an offer under it']],
            ['The community board’s add action is easier to find','Most participants reached Add yours from the Home card or the board without searching, and one said it was easier than before.',['cubby/app/board.webp','Round 2 community board: this week’s prompt, Share your favorite fall recipe, with an Add yours button']],
            ['Reviews are easy to reach from the listing preview, seller rating, seller name, or basket','Nine of ten found the review without difficulty.',['cubby/app/listing.webp','Round 2 listing for Blueberry muffins: Expires by Fri, Nov 6, and the seller row, whose rating opens the reviews']]]},
        // The deck's Round 1 and Round 2 numbers for the tasks it measured, then SUS and NPS (slide 95).
        {kind:'results',sub:1,title:'Validation',
          rows:[['Find something for sale near you','8 of 10 found it easily','10 of 10 found it easily'],
            ['Find a review','2 of 10 found it easily','9 of 10 found it easily'],
            ['List or donate an item','3 of 10 mixed up Free and Sell','10 of 10 listed it easily'],
            ['Explore community board and post a recipe','4 of 10 posted easily','9 of 10 posted easily']]},
        {kind:'statcards',cols:2,stats:[['83 → 90.75','SUS score, Round 1 vs Round 2',1],['60 → 80','NPS score, Round 1 vs Round 2',1]]}]},
      {nav:'Impact',parts:[
        {kind:'statcards',cols:2,eyebrow:'Social Impact',title:'Our goal: a 10-Cubby pilot',lead:'10 neighborhoods, 1 Cubby each.',
          stats:[['about 15 t','of food saved a year (projected), about what an average UK community fridge saves in a year',1],['about 67 t','of CO₂ avoided a year (projected)',1]],
          caption:'Projected: 10 Cubbies × about 4 kg of food a day × 365 ≈ 14.6 t a year. Carbon uses EPA WARM v16: 4.59 kg CO₂e per kg of food. UK average: 10,438 t across 700+ fridges, just under 15 t each (Hubbub, 2024).'}]},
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
      {nav:'Next & Reflection',parts:[
        {kind:'grid',numbered:true,eyebrow:'Next Steps',title:'What’s next for Cubby?',items:[['Make it work','Vibe code the app and test it with physical Cubbies'],['Expand the network','Partner with local food banks, markets, bakeries and volunteers'],['Scale','Open Cubby locations across the country']]},
        // J asked for the reflection to be written for them (2026-11-26). Drafted only from what this
        // case study shows: J's kiosk, the Free and Sell mix-up and its Round 2 numbers. J to check it.
        {kind:'text',sub:1,title:'Reflection',body:[
          'I designed the Cubby kiosk from my first lo-fi sketches to the final hi-fi screens, and kept it to four big choices, with no account needed and the same help on every screen.',
          'Testing showed how much one choice can matter. In Round 1, free items and donations blurred together, which caused confusion at kiosk drop-off, and 3 of 10 testers mixed up Free and Sell. Once Give or sell became the first question, all 10 listed easily.',
          'The biggest lesson for me: an app, a hub and a kiosk only feel like one product when every choice means the same thing in all three.']}]},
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
        groups:[['Interviews',['Devices are often used as a babysitter','TV is the most used device','Technology is essential in 2025','Chores done in a short amount of time']],
          ['Observation Studies',['Fewer features than YouTube','Most videos are reviewed by AI','Minimal parental controls','Large variety of content']],
          ['Cultural Probe',['Screens are used while doing chores','Location affects screen use','Less screen time away from family','Screens are used to occupy children']]]},
      {nav:'User Testing',kind:'grid',eyebrow:'User Testing',title:'User Testing Results',
        lead:'We tested our mid-fidelity wireframes with six users to check the navigation and main user flow.',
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
    // (the 30-second top, from the Overview and the tagline)
    glance:[['Problem','A rider can only spare this 4-inch screen a glance.'],
      ['Who it’s for','Riders of the Harley-Davidson Sportster S.'],
      ['My role','I defined the states, guard rules and overlay priorities, then used AI coding tools to build them into a working prototype.'],
      ['Result','The final build passed 88 of 90 manual checks.']],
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
      {nav:'System Logic',kind:'grid',eyebrow:'System Logic Under The Surface',title:'The hard part was what the screen had to remember.',
        lead:'Once the prototype became interactive, I had to define the invisible rules behind the interface. These were the concepts that made the project more like an embedded HMI than a normal website.',
        items:[['State','A state is where the system currently is, like Home, Navigation, Media, Vehicle, Settings, or Settings Locked.'],
          ['Transition','A transition is the move from one state to another, such as pressing Page to move from Home to Navigation.'],
          ['Trigger','A trigger is what causes the system to change, like a button press, a low-fuel event, or an incoming call.'],
          ['Guard rule','A guard rule decides whether a change is allowed, like blocking Settings while the motorcycle is moving.'],
          ['Overlay','An overlay interrupts the normal screen when something important happens, such as Low Fuel or Incoming Call.'],
          ['Edge case','An edge case is the situation that breaks the simple version of the design, like receiving a call while another prompt is active.']]},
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
            body:['For the first iteration, I gave Claude all of my motorcycle dashboard logic documents and asked it to create a prototype. My main mistake was making the prompt too general and expecting the AI to understand the full system at once. Claude understood some of the logic, but the visual design was weak. The result felt more like a logic test than a realistic Harley-Davidson dashboard prototype.'],
            worked:['The prototype started to follow the system logic from my documents.','Claude understood some of the dashboard structure.','The process showed me that detailed documentation matters.','It gave me a starting point for testing embedded UI logic.'],
            didnt:['The prompt was too broad and not specific enough.','Claude made assumptions instead of asking questions.','The visual design did not look close to the actual dashboard.','I treated the AI like it could solve the whole project at once.'],
            takeaway:'Prompting is part of the design process. I should have asked Claude to plan first, break the project into smaller parts, and ask me questions before making decisions.'},
          {label:'Iteration 2 / Claude Opus 4.7',title:'Trying to improve the visual design',
            body:['For the second iteration, I tried to make the dashboard look closer to the real Harley-Davidson Sportster S display. At first, I continued from the previous Claude chat, but the chat had become too long, so Claude started losing context and using tokens quickly. I then started a fresh chat with Opus and worked more step by step. The result improved and felt more like a circular motorcycle dashboard, but it still did not fully match the reference.'],
            shots:[['framer/Ci0Uc7sCcrFZINOPD9y9HeSC6Yc-1024.webp','Cleaned-up reference image','Cleaned reference image used later to guide the final Codex build.'],
              ['framer/pEu8rqpmeXya9DLouL8Lz93Z2w-1024.webp','A further iteration 2 screen',''],['framer/ScuZrwHb0pwG4dgiTMexiCRY1IA-1024.webp','A further reference image','']],
            worked:['Starting a fresh chat improved the results.','Breaking the work into smaller steps helped Claude perform better.','The dashboard became more circular and more motorcycle-like.','The logic still worked fairly well because the original documents were detailed.','I learned how important model choice is for complex design tasks.'],
            didnt:['Continuing the old chat caused context and token problems.','Claude struggled to replicate the dashboard accurately from reference images.','The bottom curved notch was especially difficult to recreate.','Some visual fixes broke other parts of the design.','Token limits slowed the process and made experimentation harder.'],
            takeaway:'AI is not always good at visual precision, especially when the design depends on specific shapes, spacing, and proportions. A fresh chat, a clear plan, and smaller prompts produced better results than one long overloaded conversation.'},
          {label:'Iteration 3 / Codex GPT-5.5',title:'Building the strongest prototype',
            body:['For the third and final iteration, I switched from Claude to Codex, which made the process smoother and gave me more room to experiment. This time, I started with a clearer process. Before adding all the logic, I focused on replicating the home screen as closely as possible.',
              'The first result was better than earlier versions, but it still needed refinement. I realized my reference image was a low-quality YouTube screenshot, so I used Gemini to clean it up and remove the background. After giving Codex the improved reference, the design became much closer.',
              'A method that helped a lot was drawing on screenshots to mark problem areas. When I did not know how to describe a shape, I asked AI what to call it, then used that wording to write more specific prompts.'],
            shots:[['framer/58ioPSq9GfaPyLCCr3XzftgSJw-1024.webp','Iteration 3 home page','Iteration 3: Home page']],
            worked:['Codex handled the project more smoothly than Claude.','It was better at recreating the dashboard from reference images.','Token limits were less disruptive.','Starting with the home screen helped control the design.','Using a cleaned-up reference image improved the visual result.','Screenshot markup helped me explain specific design problems more clearly.'],
            didnt:['The bottom curved notch still required many prompts to fix.','Adding the same visual system to every page caused layout issues.','Some shapes overlapped when new design elements were added.','A few logic items still did not work perfectly.','Bottom information icons like fuel, time, and other indicators needed more polish.','When I tried to add too many visual details, parts of the design broke.'],
            takeaway:'Codex gave me the strongest result, but it still required constant direction. The biggest improvement came from combining clear system documents, better reference images, smaller tasks, and visual markup.'}]},
      {nav:'Final Prototype',kind:'prototype',eyebrow:'Final Prototype',title:'Stage 29 tested the full system, not only one screen',
        lead:'The final prototype included multiple sections, locked states, and prompt overlays. These screenshots show the kinds of states I checked during manual testing.',
        sim:['Try the logic','Press Page to step through the five sections, then switch between Riding and Parked to see the guard rule lock or unlock Settings. Raise Low Fuel or Incoming Call to interrupt the screen with an overlay, or raise both to find an edge case.'],
        states:['The states I checked',[[HMI_SHOT.home,'Home','Stage 29 prototype, Home state'],[HMI_SHOT.navigation,'Navigation','Stage 29 prototype, Navigation state'],
          [HMI_SHOT.media,'Media','Stage 29 prototype, Media state'],[HMI_SHOT.vehicle,'Vehicle','Stage 29 prototype, Vehicle state'],
          [HMI_SHOT.locked,'Settings locked','Stage 29 prototype, Settings locked state'],[HMI_SHOT.lowfuel,'Low Fuel overlay','Stage 29 prototype, Low Fuel overlay state'],
          [HMI_SHOT.call,'Incoming Call overlay','Stage 29 prototype, Incoming Call overlay state']]]},
      {nav:'Measured',kind:'score',eyebrow:'How I Measured The Prototype',title:'AI checklist plus manual testing.',
        lead:'To measure the prototype, I used two types of testing: an AI-assisted checklist and my own manual review. The checklist helped me evaluate structure and logic, while manual testing helped me catch visual and interaction problems that were easier to notice by actually using the prototype.',
        methods:[['AI checklist testing','The checklist turned the prototype into measurable criteria instead of relying only on opinion. It helped me check expected logic, states, guard rules, overlays, and page structure.'],
          ['Manual testing','Manual testing helped me evaluate the prototype like a designer. I could see when shapes overlapped, when the hierarchy felt off, or when something technically worked but did not feel polished.'],
          ['What I learned from both','The checklist was best for structure and logic. Manual testing was best for visual quality, interaction feel, and whether the design matched my intention.']],
        score:['FINAL MANUAL SCORE','88 / 90','97.78% passed on the Stage 29 manual checklist.'],parts:[['Appearance','20 / 21'],['Manual logic','68 / 69'],['Failed','2'],['Untestable','0']]},
      {nav:'Why It Was Harder',kind:'harder',eyebrow:'Why Vibe Coding Was Harder Here',title:'Visual similarity was not enough',
        body:['AI tools perform well with common requests like “build me an app” or “make a landing page.” There are millions of those examples in their training data. An embedded motorcycle dashboard is not one of those things.',
          'Claude, Codex, or Figma Make could draw a screen that looked close. What they struggled with was the logic underneath the screen: the rules that decide what should happen when the rider presses the Page button while a Low Fuel warning is active, the vehicle is moving, and the headset is disconnected.',
          'Figma can hide that complexity, because static screens never have to answer “what happens next.” HTML has to. That forced me to think like an engineer as much as a designer.'],
        img:['framer/D8lnO25Pv5egG1p5e3wVPiQpt2M-1024.webp','Photo of the real Harley-Davidson dashboard','Actual Sportster S reference image used to judge shape, hierarchy, and visual accuracy.'],
        pull:['The realization','Visual similarity was not enough. The prototype also needed correct logic, and that is where AI needed the most direction from me.']},
      {nav:'Reflection',kind:'text',eyebrow:'Final Reflection',title:'This project changed how I think about UX screens',
        lead:'This project helped me see that UX design is not only about screens. It is also about the logic underneath the screens.',
        body:['Working with AI pushed me closer to how designers and engineers communicate, because I had to describe states, triggers, guard rules, overlays, and edge cases instead of only describing how the UI should look.',
          'I also learned that creative ownership matters more when AI is involved. AI helped me build faster, but I still had to decide what counted as good, what counted as unsafe, what needed to be tested, and what failures should stay visible in the final story.']},
    ]},
  {id:'finra',name:'FINRA x SCADpro',icon:'framer/j90JLu2USyq46GRLYCzX1TgsCc-1024.webp',page:['Summary','projects/finra-scadpro.html'],
    kicker:'Sponsored student team project, NDA summary',title:'FINRA x SCADpro',
    hero:['framer/j90JLu2USyq46GRLYCzX1TgsCc-1024.webp','FINRA x SCADpro'],
    meta:[['When','Jan–Mar 2026'],['Team','22 people'],['Role','UX Designer']],
    sections:[
      {nav:'Overview',kind:'text',title:'Overview',note:['This project is under NDA, so this page shows no screens or confidential details.','It covers what I can share. I’m glad to walk through my role and process in an interview.'],
        body:['SCADpro is SCAD’s design studio, where student teams take on briefs from partner organizations. For FINRA, a 22-person multidisciplinary team spent January to March 2026 exploring a unified login and dashboard for FINRA’s logged-in systems.']},
      {nav:'The Brief',kind:'text',eyebrow:'The Brief',title:'One way in, for very different people',body:[
        'FINRA’s logged-in systems serve broker-dealer staff, investors and other regulators, each with their own tasks and their own level of access, across more than one platform. The question was what a more unified experience could look like within real-world constraints: one login and dashboard, with clearer role-based flows, that helps each person find their way, finish their task, and see only what their role permits.']},
      {nav:'My Role',kind:'text',eyebrow:'My Role',title:'UX Designer on a 22-person team',
        list:['My contribution',['Worked on research and early design concepts for clearer, role-based flows, so each kind of user could get into FINRA’s logged-in systems and move between them.',
          'Researched AI and chatbot use cases, and turned the findings into data-backed recommendations.','Co-created the team’s process book and handoff documentation.']]},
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
const stage=phones=>`<div class="scx-stage${phones.length>2?' scx-stage--3':''}">${phones.map(p=>{
  const good=p.tone==='good', L=p.lens;
  const lens=L?`<span class="scx-lens${L.round?' scx-lens--round':''}${L.side==='left'?' scx-lens--left':''}${good?'':' scx-lens--bad'}" style="--cx:${L.cx};--cy:${L.cy};--z:${L.z};--mh:${L.mh};--my:${L.my}" aria-hidden="true">${img(p.src,'')}</span>`:'';
  return `<figure class="scx-ph${good?' scx-ph--good':''}${L?(L.side==='left'?' scx-ph--lens-left':' scx-ph--lens'):''}"${L?` style="--mw:${L.mw}"`:''}><span class="scx-tag">${esc(p.tag)}</span><span class="scx-frame">${img(p.src,p.alt)}${p.rings.map(r=>ring(r,good)).join('')}${lens}</span><figcaption class="scx-label">${esc(p.label)}</figcaption></figure>`;
}).join('')}</div>`;

// A testing round's sessions board with its caption; an optional fourth value is the version phones get
// (Cubby's boards: one row of ten sessions across the column, the board's own two rows on a phone).
const boardHTML=([src,alt,cap,narrow],i)=>`<figure class="ice room-unit" style="--d:${i}">${narrow?`<picture><source media="(max-width:760px)" srcset="${IMG}${narrow}">${img(src,alt)}</picture>`:img(src,alt)}<figcaption>${esc(cap)}</figcaption></figure>`;

// One section of a case study, by kind.
const SECTION={
  text:s=>`${s.note?`<div class="work-note ice">${s.note.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`:''}${head(s)}${(s.body||[]).map(t=>`<p>${esc(t)}</p>`).join('')}${s.list?list(s.list):''}`,
  pair:s=>`${s.quote?`<p class="work-quote"><span>${esc(s.quote[0])}</span>${esc(s.quote[1])}</p>`:''}<div class="work-pair">${s.cards.map(([label,text],i)=>`<div class="work-card ice room-unit" style="--d:${i}"><p class="work-tag${i?' work-tag--warm':''}">${esc(label)}</p><p>${esc(text)}</p></div>`).join('')}</div>`,
  stats:s=>`${head(s)}<dl class="work-stats">${s.stats.map(([n,l])=>`<div><dt>${esc(n)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>${s.body?`<p>${esc(s.body)}</p>`:''}${s.list?list(s.list):''}`,
  features:s=>`${head(s)}<div class="work-features">${s.items.map(([name,src,text,how],i)=>`<div class="work-card ice room-unit" style="--d:${i}">${img(src,'','work-feature-art')}<h4>${esc(name)}</h4><p>${esc(text)}</p>${how?`<p class="work-feature-how"><span>How it works</span>${esc(how)}</p>`:''}</div>`).join('')}</div>${s.quote?quoteHTML(s.quote):''}`,
  groups:s=>`${head(s)}<div class="work-groups">${s.groups.map(([title,items],i)=>`<div class="work-card ice room-unit" style="--d:${i}"><h4>${esc(title)}</h4><p class="work-tag">Key Insights</p><ul>${items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}</div>`,
  grid:s=>`${head(s)}<div class="work-grid${s.numbered?' work-grid--numbered':''}">${s.items.map(([name,text],i)=>`<div class="work-card ice room-unit" style="--d:${i%3}">${s.numbered?`<p class="work-num">${String(i+1).padStart(2,'0')}</p>`:''}<h4>${esc(name)}</h4><p>${esc(text)}</p></div>`).join('')}</div>`,
  steps:s=>`${head(s)}<ol class="work-steps-row">${s.steps.map(([name,text],i)=>`<li class="room-unit" style="--d:${i}"><span class="work-step-dot" aria-hidden="true">${i+1}</span>${name?`<h4>${esc(name)}</h4>`:''}<p>${esc(text)}</p></li>`).join('')}</ol>${s.loop?`<p class="work-steps-loop room-unit"><svg class="room-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>${esc(s.loop)}</p>`:''}`,
  // Findings as before/after phones (assets/sc-findings.css): the problem ringed in coral, our change
  // ringed in mint and shown larger in a lens beside the phone.
  compare:s=>`${head(s)}<ol class="work-compare">${s.items.map(([name,phones,text],i)=>`<li class="room-unit" style="--d:${i%2}"><p class="work-num">${String(i+1).padStart(2,'0')}</p><h4>${esc(name)}</h4>${stage(phones)}<p>${esc(text)}</p></li>`).join('')}</ol>`,
  screens:s=>`${head(s)}<div class="work-shots${s.wide?' work-shots--wide':''}">${s.shots.map(([src,label,alt],i)=>`<figure class="room-unit" style="--d:${i%4}">${img(src,alt||`${label} screen`,'ice')}<figcaption>${esc(label)}</figcaption></figure>`).join('')}</div>`,
  figure:s=>`${head(s)}<p>${esc(s.body)}</p><figure class="work-figure ice room-unit">${img(s.img[0],s.img[1])}</figure>`,
  score:s=>`${head(s)}${s.methods?`<div class="work-grid work-score__methods">${s.methods.map(([name,text],i)=>`<div class="work-card ice room-unit" style="--d:${i}"><h4>${esc(name)}</h4><p>${esc(text)}</p></div>`).join('')}</div>`:''}<div class="work-score ice room-unit"><p class="work-tag">${esc(s.score[0])}</p><p class="work-score__big">${esc(s.score[1])}</p>${bar(s.score[1])}<p>${esc(s.score[2])}</p><dl>${s.parts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd>${bar(v)}</div>`).join('')}</dl></div>`,
  // The opening, scannable: the one-line pitch, who did what, then the product on its set.
  overview:s=>`${head(s)}${(s.body||[]).map(t=>`<p>${esc(t)}</p>`).join('')}${s.list?list(s.list):''}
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
  // drifting past in order.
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
      ${it.body.map(t=>`<p class="work-iter__p">${esc(t)}</p>`).join('')}
      ${it.shots?`<div class="work-iter__shots">${it.shots.map(sh=>frame(sh)).join('')}</div>`:''}
      <div class="work-verdicts">${list('yes','What worked',it.worked)}${list('no','What did not work',it.didnt)}</div>
      <p class="work-keyline"><span>Key takeaway</span>${esc(it.takeaway)}</p>
    </li>`).join('')}</ol>`;
  },
  // The final build: the simulator from its case study, right here (b-sim.js: the page's own
  // markup and logic, state machine included), then the states I checked drifting past.
  prototype:s=>`${head(s)}<h4 class="work-subhead">${esc(s.sim[0])}</h4><p class="work-block__sub">${esc(s.sim[1])}</p>
    <div class="work-sim room-unit">${SIM_HTML}</div>
    <div class="work-block"><h4 class="work-subhead">${esc(s.states[0])}</h4>
      ${ticker(s.states[0],'',s.states[1].length,(k,clone)=>`<figure>${img(s.states[1][k][0],clone?'':s.states[1][k][2])}<figcaption>${esc(s.states[1][k][1])}</figcaption></figure>`,' work-ticker--states')}</div>`,
  // Why it was hard, beside the real dashboard, and what it came down to.
  harder:s=>`${head(s)}<div class="work-harder"><div class="work-harder__copy">${s.body.map(t=>`<p>${esc(t)}</p>`).join('')}</div>
    <figure class="work-harder__fig ice room-unit">${img(s.img[0],s.img[1])}<figcaption>${esc(s.img[2])}</figcaption></figure></div>
    <p class="work-lesson room-unit"><span>${esc(s.pull[0])}</span> ${esc(s.pull[1])}</p>`,
  // ---- Blocks for the fuller case studies (Cubby); a section can stack several with `parts`. ----
  // The opening: the pitch, how it works, the team, my part, and the product on its set.
  intro:s=>`${head(s)}${(s.body||[]).map(t=>`<p>${esc(t)}</p>`).join('')}
    ${s.how?`<ol class="work-how">${s.how.map((t,i)=>`<li class="ice room-unit" style="--d:${i}"><span>${num(i)}</span>${esc(t)}</li>`).join('')}</ol>`:''}
    ${s.team?`<h4 class="work-label">${esc(s.team[0])}</h4><ul class="work-team">${s.team[1].map(([n,r,me],i)=>`<li class="ice room-unit${me?' is-me':''}" style="--d:${i%3}"><b>${esc(n)}</b>${esc(r)}</li>`).join('')}</ul>`:''}
    ${s.list?list(s.list):''}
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
  // A persona, what worries them beside what they need ([concern, need, more needs]), then their
  // journey stage by stage: how it feels, what they think, the pain point and the solution
  // ([stage, feeling, thought, pain, fix]; no pain point shows the deck's "Additional feature").
  persona:s=>`<article class="work-persona room-unit">${img(s.photo[0],s.photo[1])}<div><p class="work-tag">${esc(s.tag)}</p><h4>${esc(s.name)}</h4>
      <p class="work-persona__facts">${esc(s.facts)}</p><p class="work-persona__bio">${esc(s.bio)}</p><blockquote>${esc(s.quote)}</blockquote></div></article>
    ${s.needs?`<div class="work-concerns room-unit" role="table" aria-label="${esc(s.name)}’s concerns and needs"><div role="row"><p class="work-tag" role="columnheader">Concerns</p><p class="work-tag work-tag--warm" role="columnheader">Needs</p></div>
      ${s.needs.map(([c,...n])=>`<div role="row"><p class="work-concerns__c" role="cell">${esc(c)}</p><p class="work-concerns__n" role="cell">${n.map(t=>`<span>${esc(t)}</span>`).join('')}</p></div>`).join('')}</div>`:''}
    <ol class="work-journey" aria-label="${esc(s.name)}’s journey">${s.journey.map(([st,feel,thought,pain,fix],i)=>`<li class="ice room-unit" style="--d:${i}"><p class="work-journey__n">Stage ${i+1}</p>
      <p class="work-journey__stage">${esc(st)}</p><p class="work-journey__feel">${esc(feel)}</p><p class="work-journey__thought">${esc(thought)}</p><p class="work-journey__pain${pain?'':' is-none'}">${esc(pain||'Additional feature')}</p><p class="work-journey__fix">${esc(fix)}</p></li>`).join('')}</ol>
    ${s.key?`<p class="work-legend work-legend--journey" aria-hidden="true"><span class="is-pain">Pain point</span><span class="is-fix">Solution</span></p>`:''}`,
  // What a study found, and what changed because of it.
  changes:s=>`${head(s)}<ol class="work-changes">${s.items.map(([found,detail,changed],i)=>`<li class="ice room-unit" style="--d:${i%2}"><span class="work-changes__n">${num(i)}</span>
    <div><p class="work-tag">${esc(s.labels[0])}</p><p class="work-changes__h">${esc(found)}</p>${detail?`<p>${esc(detail)}</p>`:''}</div>
    <div class="work-changes__fix"><p class="work-tag work-tag--warm">${esc(s.labels[1])}</p><p class="work-changes__h">${esc(changed)}</p></div></li>`).join('')}</ol>`,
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
      <span class="work-others__art">${img(p.hero[0],'')}</span>
      <span class="work-others__copy"><span><span class="work-eyebrow">${esc(p.kicker)}</span><b>${esc(p.name)}</b></span>${arrow}</span></a></li>`; }).join('')}</ul>
  </article>`;
}

function caseHTML(w) {
  if (w.group) return groupHTML(w);
  const nextW=byWork[NEXT[(NEXT.indexOf(w.id)+1)%NEXT.length]];
  return `<article class="work-case" data-id="${w.id}" aria-labelledby="work-title-${w.id}" hidden>
    <header class="work-hero">
      <figure class="work-hero__art ice room-unit">${img(w.hero[0],w.hero[1],'','')}</figure>
      <div class="work-hero__copy room-unit" style="--d:1">
        ${w.kicker?`<p class="work-eyebrow">${esc(w.kicker)}</p>`:''}
        <h2 id="work-title-${w.id}" tabindex="-1">${esc(w.title)}</h2>
        ${w.tagline?`<p class="work-tagline">${esc(w.tagline)}</p>`:''}
        <dl class="work-meta">${w.meta.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </div>
    </header>
    ${w.glance?`<dl class="work-glance ice room-unit" style="--d:2">${w.glance.map(([k,v],i)=>`<div><dt class="work-tag${i===w.glance.length-1?' work-tag--warm':''}">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`:''}
    ${w.sections.map((s,j)=>`<section class="work-section work-section--${s.kind||'parts'}${s.cls?` ${s.cls}`:''} room-unit" data-nav="${esc(s.nav)}" id="work-${w.id}-${j}">${!s.kind&&s.parts?s.parts.map(p=>`<div class="work-part work-part--${p.kind}">${SECTION[p.kind](p)}</div>`).join(''):SECTION[s.kind](s)}</section>`).join('')}
    <footer class="work-end room-unit">
      ${w.page?`<a class="work-cta" href="${ROOT}${w.page[1]}">${esc(w.page[0])}${arrow}</a>`:''}
      <a class="work-next ice" href="#/work/${nextW.id}"><span><span class="work-eyebrow">Next project</span><b>${esc(nextW.name)}</b></span>${img(nextW.icon,'')}</a>
    </footer>
  </article>`;
}

// The playground's tile in the dock: the crawler itself, painted small.
function crawlerThumb() {
  const c=document.createElement('canvas'); c.width=c.height=112;
  const x=c.getContext('2d'); x.fillStyle='#0E1A22'; x.fillRect(0,0,112,112); paintCrawler(x,112,112);
  return c.toDataURL();
}

export function workRoom({reduced,home,travel}) {
  const root=document.documentElement;
  const narrow=matchMedia('(max-width: 760px)');
  const room=document.createElement('div');
  room.className='work-room'; room.id='work-room'; room.hidden=true; room.inert=true;
  room.innerHTML=`
    <div class="work-room__field shore">
      <div class="work-scroll" tabindex="-1">${WORK.map(caseHTML).join('')}</div>
      <nav class="work-steps" aria-label="Sections"><ol></ol><span class="work-steps__bar" aria-hidden="true"><span></span></span></nav>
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
        fl.buttons.forEach((b,j)=>{ const on=i===f&&j===k; b.classList.toggle('is-on',on); b.toggleAttribute('aria-current',on); });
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
  // The testing clips (Cubby): each plays, muted and looping, while it's on screen and the page is
  // showing. Under reduced motion they keep their first frame and get controls instead.
  const recs=[...room.querySelectorAll('video[data-rec]')];
  const playRec=v=>{ if (reduced.matches) { v.controls=true; v.pause(); return; } if (v.dataset.seen&&!document.hidden) v.play().catch(()=>{}); else v.pause(); };
  const recsSeen=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{ target.dataset.seen=isIntersecting?'1':''; playRec(target); }),{root:scroller,threshold:.4});
  recs.forEach(v=>recsSeen.observe(v));
  document.addEventListener('visibilitychange',()=>recs.forEach(playRec));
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
  function buildSteps() {
    sections=[...cases[current].querySelectorAll('[data-nav]')];
    stepsList.parentElement.hidden=!sections.length;   // (a page with no sections, like Other projects, has no list)
    stepsList.innerHTML=''; stepButtons=sections.map(section=>{
      const li=document.createElement('li'), b=document.createElement('button');
      b.type='button'; b.textContent=section.dataset.nav;
      b.addEventListener('click',()=>scroller.scrollTo({top:section.offsetTop-24,behavior:reduced.matches?'auto':'smooth'}));
      li.append(b); stepsList.append(li); return b;
    });
  }
  function progress() {
    const max=Math.max(1,scroller.scrollHeight-scroller.clientHeight);
    room.style.setProperty('--work-p',(scroller.scrollTop/max).toFixed(4));
    const line=scroller.scrollTop+scroller.clientHeight*.35;
    let lit=-1; sections.forEach((s,i)=>{ if (s.offsetTop<=line) lit=i; });
    if (scroller.scrollTop>=max-4) lit=sections.length-1;
    stepButtons.forEach((b,i)=>{ b.classList.toggle('is-current',i===lit); b.toggleAttribute('aria-current',i===lit); });
  }
  scroller.addEventListener('scroll',progress,{passive:true});

  // Show one project. Switching between projects fades the old column out and the new one up.
  function select(id,swap) {
    const prev=current; current=id;
    // (the group's tile stays lit on its projects' pages)
    const lit=DOCK.includes(id)?id:WORK.find(w=>w.group?.includes(id))?.id;
    tiles.forEach(t=>t.toggleAttribute('aria-current',t.dataset.id===lit));
    const show=()=>{
      Object.values(cases).forEach(el=>{ el.hidden=el.dataset.id!==id; el.classList.remove('is-leaving'); });
      scroller.scrollTop=0; buildSteps(); progress(); watch(); loadFonts(cases[id]);
    };
    if (swap && prev && prev!==id && !reduced.matches) {
      cases[prev].classList.add('is-leaving');
      timers.push(setTimeout(()=>{ show(); cases[id].querySelector('h2').focus({preventScroll:true}); },170));
    } else show();
  }

  return {
    root:room,
    // How far the view pans: everything but the dock's strip of lake (on phones, all of it; the
    // dock becomes a bar along the bottom).
    fit() {
      const dock=narrow.matches?0:104;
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
