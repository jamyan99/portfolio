// The About room, on the frozen lake's north shore (b-rooms.js pans the view up to it). An About
// photo lies in the snow at the lake's corner as the way in; the room is a strip of panels lying in
// the snow, with the lake's top edge left in view below as the dock. The wheel moves sideways
// through the panels, which settle in as they arrive, and the journey's line melts its way from
// year to year. Its words come from the site's About page (about.html) and J's résumé, laid out the
// way J asked on 2026-11-23: the journey one beat per year; Experience; basketball kept to its
// story; music on a cassette deck and movies on a VHS shelf. Whatever J hasn't sent yet (photos,
// stories, songs, movies) waits in a TODO box.
const ROOT=new URL('../../',import.meta.url).href; // the site root, from this file (the lake is index.html)
const ROUTE='#/about';
const arrow='<svg class="room-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
const next='<svg class="room-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
// The deck's keys.
const KEY={
  prev:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 6v12L3 12zm10 0v12l-8-6z"/></svg>',
  play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>',
  stop:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>',
  next:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6v12l8-6zm10 0v12l8-6z"/></svg>',
};

const FACTS=[['Studying','B.F.A. UX Design, SCAD'],['Graduating','June 2027'],['Looking for','New-grad product design roles'],['Based in','Savannah, GA, open to relocating']];
// The journey, one beat per year (J's outline; the projects have their own rooms; 2020 and 2027 left
// out at J's request, 2026-11-24). Each year is a post of J's photos, in the order J named the files,
// in assets/img/about/journey/: swipe through and each photo's caption takes over. The captions are
// J's, or written in J's voice where J said "etc."; the first photo carries the year's own words.
// pos (CSS object-position) moves a photo's crop.
const pic=(name,alt,text={todo:'Caption: J to write'})=>({src:`about/${name}.webp`,alt,...text});
const JOURNEY=[
  {year:'Before',events:[{when:'Growing up',slides:[
    pic('journey/before-1','Jamiyan with arms spread wide on a hilltop above a river valley and green mountains in Mongolia',{title:'Ulaanbaatar, Mongolia',body:'Where I grew up.'}),
    pic('journey/before-2','Jamiyan standing on green grass beside a still lake under heavy clouds in Mongolia',{title:'Seeing the beautiful nature of Mongolia'}),
    pic('journey/before-3','Jamiyan and two younger brothers in the Mongolian countryside, holding a baby goat',{title:'Me and my two brothers'})]}]},
  {year:'2021',events:[{slides:[
    pic('journey/2021-1','Jamiyan and a group of friends outside Chinggis Khaan International Airport',{title:'Came to the US',body:'Leaving my home country for a new chapter.'}),
    pic('journey/2021-2','A German Shepherd resting on a bed',{title:'Meet my new roommate'}),
    pic('journey/2021-3','A German Shepherd peeking over the back of a leather couch',{title:'Roommate on lookout duty'}),
    pic('journey/2021-4','Jamiyan holding a snowboard on a snowy slope',{title:'First time snowboarding'}),
    pic('journey/2021-5','Jamiyan and two friends in front of a house covered in Christmas lights',{title:'High school friends reunion in the US'}),
    pic('journey/2021-6','Jamiyan and a German Shepherd on a paddleboard on a mountain lake',{title:'First time paddleboarding, with my roommate'}),
    pic('journey/2021-7','A German Shepherd curled up asleep on a carpet',{title:'Roommate, fast asleep'}),
    pic('journey/2021-8','A German Shepherd panting on a forest trail with mountains behind',{title:'Traveling with my roommate'})]}]},
  {year:'2024',badge:'Dean’s List',events:[{slides:[
    pic('journey/2024-1','A tall SCAD sign above a parking lot under a blue sky',{title:'Transferred to SCAD',body:'I’m pursuing User Experience Design at the Savannah College of Art and Design.'}),
    pic('journey/2024-2','A giant globe sculpture split into two halves beside a riverside walkway in Savannah',{title:'Exploring Savannah’s historic monuments'}),
    pic('journey/2024-3','An old cannon behind an iron fence next to a historical marker',{title:'History around every corner'}),
    pic('journey/2024-4','A cobblestone street lined with old brick buildings in downtown Savannah',{title:'Exploring the historic buildings downtown'}),
    pic('journey/2024-5','The glass-roofed main hall of the Savannah airport, decorated with red Christmas ornaments',{title:'The lively Savannah airport'})]}]},
  {year:'2025',badge:'Dean’s List',events:[{slides:[
    pic('journey/2025-1','Linkin Park performing under a huge floating screen, seen from the crowd in Chicago',{title:'Linkin Park',body:'Saw my favorite band live in Chicago.',pos:'50% 62%'}),
    pic('journey/2025-2','A giant screen above the stage showing the band’s DJ at the decks',{title:'Mr. Hahn doing his thing',pos:'50% 28%'}),
    pic('journey/2025-3','Two Linkin Park singers at their microphones in stage smoke, a guitarist playing below',{title:'Sick pics'}),
    pic('journey/2025-4','Jamiyan taking a selfie with a red Christmas stocking in a hall full of tables',{title:'Pack the Stockings',body:'I volunteered, filling stockings with candy for kids at Christmas.'}),
    pic('journey/2025-5','Jamiyan standing beside a Pack the Stockings sign on a lawn',{title:'Proud to give back'})]}]},
  {year:'2026',badge:'Dean’s List',events:[{slides:[
    pic('journey/2026-9','The brick storefront of Amante Pizza & Pasta, with posters in the windows',{title:'Freelance marketing designer',body:'Posters, menus and Reels for Amante Pizza & Pasta in Kirkland, WA.'}),
    pic('journey/2026-10','The counter inside Amante Pizza & Pasta under its red and yellow signs',{title:'Inside Amante Pizza & Pasta'}),
    pic('journey/2026-1','Jamiyan standing in an exhibition hall at UNCCD COP17 in Ulaanbaatar',{title:'UNCCD COP17, Ulaanbaatar',body:'I worked at one of the biggest conventions in Mongolia.'}),
    pic('journey/2026-2','Jamiyan on a road between the venue tents at COP17',{title:'Walking the venue grounds'}),
    pic('journey/2026-3','A COP17 pavilion with banners reading “For every child, clean water”',{title:'Inside the pavilions'}),
    pic('journey/2026-4','Crowds at the entrance to UNCCD COP17',{title:'Delegates from around the world arriving'}),
    pic('journey/2026-5','An office at COP17 with desks, computers and the COP17 Ulaanbaatar 2026 logo',{title:'Our office at the venue'}),
    pic('journey/2026-6','A packed plenary hall at COP17, with speakers on stage and large screens',{title:'A packed plenary hall'}),
    pic('journey/2026-7','Jamiyan and a teammate holding the Cubby poster in front of a screen showing the app',{title:'Presenting Cubby at SCAD'}),
    pic('journey/2026-8','Team Cubby with their poster in front of a screen showing Cubby',{title:'Team Cubby'})]}]},
];
// Basketball's photos, beside its story (J moved them there from the journey). Each is cropped square
// around its subject (assets/img/about/basketball); the wide selfie sits whole on a blurred copy.
const HOOPS={slides:[
  pic('basketball/1','Jamiyan dribbling a basketball on an outdoor court',{title:'Getting shots up'}),
  pic('basketball/2','Jamiyan rising for a jump shot on an outdoor court',{title:'Working on my jumper'}),
  pic('basketball/3','A school basketball team posing with their medals in a gym in Mongolia',{title:'My school team in Mongolia'}),
  pic('basketball/4','Jamiyan and two friends taking a selfie, one holding up a sneaker',{title:'Still playing basketball at SCAD'}),
  pic('basketball/5','An intramural basketball team celebrating with a trophy in a gym',{title:'Finally won the intramural championship at SCAD'})]};
// Experience, then Education beneath it, from J's résumé: one line each for who, the role, and
// where and when (J kept it compact on 2026-11-24). Each has its logo (J, 2026-12-23: [file in
// assets/img/about/logos, the color of the tile behind it]), or its initials where there's none.
const EXPERIENCE=[
  {mark:'COP',logo:['cop17.png','#F7F5EF'],org:'UNCCD COP17',role:'Support Staff (Contract)',where:'Ulaanbaatar, Mongolia',when:'Aug 2026'},
  {mark:'A',logo:['amante.png','#FFF8CA'],org:'Amante Pizza & Pasta',role:'Freelance Marketing Designer',where:'Kirkland, WA',when:'2026'},
  {mark:'F',logo:['finra.webp','#02093A'],org:'FINRA x SCADpro',role:'UX Designer',where:'Savannah, GA',when:'Jan – Mar 2026'},
];
const SCHOOL=[
  {mark:'SCAD',logo:['scad.webp','#14171C'],org:'Savannah College of Art and Design',role:'B.F.A. in User Experience Design',where:'Savannah, GA',when:'Sep 2024 – June 2027',
    body:'Achievement Honor Scholarship (2024), Dean’s List (2024, 2025, 2026)'},
];
// Music: J's songs, in J's order (5–8; reordered by J 2026-11-25, In the End first), each a tape on
// the rack with the song on its spine; the first is in the deck. Each plays from its spotify link,
// and Spotify's own player is the label on the cassette in the deck (J, 2026-11-25; it sat under
// the rack). The site never hosts song files (they're copyrighted recordings and the site is
// public); a tape with no link plays tape hiss.
const TAPES=[
  {song:'In the End',artist:'Linkin Park',spotify:'https://open.spotify.com/track/60a0Rd6pjrkxjPbaKzXjfq'},
  {song:'Thank You!!',artist:'Home Made Kazoku',spotify:'https://open.spotify.com/track/2IFXEb8MgeW5PhUSR6bQK9'},
  {song:'Meet Me Halfway',artist:'Black Eyed Peas',spotify:'https://open.spotify.com/track/3F9ByoUqu31xU0I3G5xfVg'},
  {song:'Hamgiin Saihan n',artist:'Opozit',spotify:'https://open.spotify.com/track/6FPBsrSyuM98d2cLyV9TwH'},
  {song:'бодлын гүнээс',artist:'mxrningstar',spotify:'https://open.spotify.com/track/2I0tA3lgXUApfFRBud4SOj'},
];
// Movies (4–6) on the VHS shelf: title, year, cover:['about/movies/<file>.webp','<alt text>'] and
// why, J's line about it. J's top five, in J's order, with the posters J sent (2026-11-25; cut to
// the sleeve's 3:4, wide enough for Rush Hour's two leads). No lines for now (J had the TODO boxes
// taken off); a why shows under the title if one is added.
const MOVIES=[
  {title:'Fight Club',year:1999,cover:['about/movies/fight-club.webp','Fight Club poster']},
  {title:'Kung Fu Hustle',year:2004,cover:['about/movies/kung-fu-hustle.webp','Kung Fu Hustle poster']},
  {title:'Oldboy',year:2003,cover:['about/movies/oldboy.webp','Oldboy poster']},
  {title:'Rush Hour',year:1998,cover:['about/movies/rush-hour.webp','Rush Hour poster']},
  {title:'Cars',year:2006,cover:['about/movies/cars.webp','Cars poster']},
];
// Cassette shells in the see-through colours of 90s tapes, each with its label's stripe; and the
// stripes on the VHS labels.
const SHELLS=[['rgba(226,238,250,.5)','#FF8A4C'],['rgba(30,36,48,.82)','#7FB7FF'],['rgba(214,66,66,.68)','#FFD166'],['rgba(66,136,232,.66)','#F3F2EE'],
  ['rgba(246,200,66,.7)','#E94B4B'],['rgba(104,210,166,.6)','#3D5AFE'],['rgba(170,116,232,.62)','#9EF0D6'],['rgba(250,144,186,.62)','#2E3B5B']];
const BANDS=['#E94B4B','#FFD166','#7FB7FF','#9EF0D6','#FF8A4C','#C9A7FF'];
// The hand the labels are written in (loaded when the room first opens).
const HAND='https://fonts.googleapis.com/css2?family=Caveat:wght@600&display=swap';

const esc=text=>text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const href=path=>path.startsWith('mailto:')?path:ROOT+path;
const todo=what=>`<b>TODO</b>${what}: J to add`;
const shell=i=>SHELLS[i%SHELLS.length];
const songOf=tape=>{ const m=String(tape.spotify||'').match(/track[/:]([A-Za-z0-9]+)/); return m?`spotify:track:${m[1]}`:''; };
const heard=tape=>tape.artist?`${tape.song} by ${tape.artist}`:tape.song;

const photo=e=>e.photo
  ?`<span class="room-event__photo"><img src="${ROOT}assets/img/${e.photo[0]}" alt="${esc(e.photo[1])}" loading="lazy" decoding="async"></span>`
  :`<span class="room-event__photo room-ph">${todo('Photo')}</span>`;
const xp=e=>`<li class="room-xp__item">
  <span class="room-xp__mark"${e.logo?` style="background:${e.logo[1]}"`:''} aria-hidden="true">${e.logo?`<img src="${ROOT}assets/img/about/logos/${e.logo[0]}" alt="" decoding="async">`:e.mark}</span>
  <div>
    <p class="room-xp__org">${esc(e.org)}</p>
    <p class="room-xp__role">${esc(e.role)}</p>
    <p class="room-xp__meta"><span>${esc(e.where)}</span>${e.when?`<span>${esc(e.when)}</span>`:''}</p>
    ${e.body?`<p class="room-xp__body">${esc(e.body)}</p>`:''}
    ${e.todo?`<p class="room-todo"><b>TODO</b>${esc(e.todo)}</p>`:''}
  </div>
</li>`;
const tape=(t,i)=>`<li><button class="room-tape" type="button" aria-pressed="${i===0}" aria-label="${esc(t.artist?`${t.song}, ${t.artist}`:t.song)}" style="--shell:${shell(i)[0]};--band:${shell(i)[1]}"><span class="room-tape__label">${esc(t.song)}</span></button></li>`;
const vhs=(m,i)=>`<li><button class="room-vhs__tape" type="button" aria-pressed="${i===0}" style="--band:${BANDS[i%BANDS.length]}"><span>${esc(m.title)}</span></button></li>`;
const sleeve=m=>`<span class="room-vhs__cover${m.cover?'':' room-ph'}">${m.cover?`<img src="${ROOT}assets/img/${m.cover[0]}" alt="${esc(m.cover[1])}" decoding="async">`:todo('Cover')}</span>
  <figcaption class="room-vhs__cap"><p class="room-vhs__title">${esc(m.title)}${m.year?` <span>(${m.year})</span>`:''}</p>
  ${m.why?`<p class="room-vhs__why">${esc(m.why)}</p>`:''}</figcaption>`;
// A set of photos swiped through like a post (a journey year, or basketball): each photo brings
// its own caption, shown in the post's .room-post__text. POSTS keeps each post's photos by the
// number its gallery carries (data-post), for journeyPosts to read.
const POSTS=[];
const chev=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'m15 5-7 7 7 7':'m9 5 7 7-7 7'}"/></svg>`;
const caption=s=>`${s.title?`<p class="room-event__title">${esc(s.title)}</p>`:''}${s.body?`<p class="room-event__body">${esc(s.body)}</p>`:''}${s.todo?`<p class="room-todo"><b>TODO</b>${esc(s.todo)}</p>`:''}`;
const gallery=(e,label)=>{
  const n=e.slides.length, id=POSTS.push(e)-1;
  return `<div class="room-gallery" data-post="${id}" role="group" aria-roledescription="carousel" aria-label="Photos: ${esc(label)}">
    <div class="room-gallery__frame">
      <div class="room-event__photo room-gallery__view"><div class="room-gallery__track">${e.slides.map((s,j)=>`<img src="${ROOT}assets/img/${s.src}" alt="${esc(s.alt)}" loading="lazy" decoding="async" draggable="false"${s.pos?` style="object-position:${s.pos}"`:''}${j?' aria-hidden="true"':''}>`).join('')}</div></div>
      ${n>1?`<button class="room-gallery__btn is-prev" type="button" aria-label="Previous photo" hidden>${chev(-1)}</button><button class="room-gallery__btn is-next" type="button" aria-label="Next photo">${chev(1)}</button><span class="room-gallery__count" aria-hidden="true">1/${n}</span>`:''}
    </div>
    ${n>1?`<span class="room-gallery__dots" aria-hidden="true">${e.slides.map((_,j)=>`<i${j?'':' class="is-on"'}></i>`).join('')}</span>`:''}
  </div>`;
};
const event=(e,i,year)=>`<li class="room-event room-unit${e.next?' room-event--next':''}" style="--d:${i}">
  ${e.slides?gallery(e,year):photo(e)}
  <div class="room-event__foot">${e.when?`<p class="room-event__when">${e.when}</p>`:''}<div class="room-event__text room-post__text"${e.slides?.length>1?' aria-live="polite"':''}>${caption(e.slides?.[0]||e)}</div></div>
  ${e.stats?`<ul class="room-event__stats" aria-label="Details">${e.stats.map(s=>`<li>${s}</li>`).join('')}</ul>`:''}
  ${e.link?`<a class="room-link" href="${href(e.link[1])}"><span>${e.link[0]}</span>${next}</a>`:''}
</li>`;

// The Connect cards' pictures (J, 2026-12-23: "decorate the connect cards"), drawn in the room's own
// ice and flame: a letter in an envelope with a warm seal, J's profile card with LinkedIn's mark, and
// the résumé's page. Each lifts a little under the pointer.
const ART={
  email:`<svg viewBox="0 0 120 88" aria-hidden="true">
    <defs><linearGradient id="ca-pocket" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#B4CEE2"/><stop offset="1" stop-color="#7E9DB9"/></linearGradient>
      <linearGradient id="ca-seal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFC4A3"/><stop offset="1" stop-color="#FF7A35"/></linearGradient></defs>
    <path d="M10 38 54 9a11 11 0 0 1 12 0l44 29v38a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="#4C657E"/>
    <g class="is-lift"><rect x="22" y="14" width="76" height="56" rx="5" fill="#F4F8FC"/>
      <path d="M32 26h26" stroke="#FF8A4C" stroke-width="4" stroke-linecap="round"/><path d="M32 36h56M32 44h48" stroke="#B9CAD9" stroke-width="3" stroke-linecap="round"/></g>
    <path d="M10 40 55 66a10 10 0 0 0 10 0l45-26v36a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="url(#ca-pocket)"/>
    <path d="m12 82 34-23M108 82 74 59" stroke="#5F7F9C" stroke-opacity=".55" stroke-width="1.5" fill="none"/>
    <circle cx="60" cy="66" r="10" fill="url(#ca-seal)"/><circle cx="60" cy="66" r="6.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.4"/></svg>`,
  linkedin:`<svg viewBox="0 0 120 88" aria-hidden="true">
    <defs><linearGradient id="ca-sky" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#2F7F78"/><stop offset=".55" stop-color="#4FB58E"/><stop offset="1" stop-color="#6A62B5"/></linearGradient>
      <clipPath id="ca-card"><rect x="12" y="10" width="96" height="70" rx="9"/></clipPath><clipPath id="ca-face"><circle cx="38" cy="37" r="14"/></clipPath></defs>
    <g clip-path="url(#ca-card)"><rect x="12" y="10" width="96" height="70" fill="#F4F8FC"/><rect x="12" y="10" width="96" height="25" fill="url(#ca-sky)"/></g>
    <circle cx="38" cy="37" r="16.5" fill="#F4F8FC"/><image href="${ROOT}assets/img/about-portrait.webp" x="19" y="21" width="38" height="47.5" clip-path="url(#ca-face)"/>
    <path d="M24 62h34" stroke="#5B7188" stroke-width="4" stroke-linecap="round"/><path d="M24 71h24" stroke="#B9CAD9" stroke-width="3" stroke-linecap="round"/>
    <g class="is-lift"><rect x="75" y="45" width="26" height="26" rx="4" fill="#fff"/><path transform="translate(74 44) scale(1.1667)" fill="#0A66C2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></g></svg>`,
  resume:`<svg viewBox="0 0 60 60" aria-hidden="true"><g class="is-lift"><g transform="rotate(-7 30 44)"><rect x="9" y="10" width="42" height="60" rx="4" fill="#F4F8FC"/>
    <circle cx="18" cy="20" r="4" fill="#FF8A4C"/><path d="M26 18h17" stroke="#5B7188" stroke-width="3" stroke-linecap="round"/><path d="M26 24h11M15 33h30M15 40h26M15 47h30M15 54h22" stroke="#B9CAD9" stroke-width="2.4" stroke-linecap="round"/></g></g></svg>`,
};
const art=name=>`<span class="room-card__art room-card__art--${name}" aria-hidden="true">${ART[name]}</span>`;

const ROOM=`
<section class="lake-room__field shore" aria-labelledby="room-title">
  <div class="room-track" tabindex="-1">
    <section class="room-panel room-me" aria-label="Portrait">
      <figure class="room-well room-unit"><span><img src="${ROOT}assets/img/about-portrait.webp" alt="Jamiyan Batnyam" width="1122" height="1402" decoding="async"></span></figure>
    </section>
    <section class="room-panel room-intro">
      <div class="room-unit">
        <p class="room-eyebrow">About</p>
        <h2 id="room-title" tabindex="-1">Designer, teammate, <em>explorer.</em></h2>
      </div>
      <div class="room-unit" style="--d:1">
        <p>I’m a UX / Product Designer from Ulaanbaatar, Mongolia, currently studying at SCAD in Savannah. My work spans wellness, learning, and complex digital experiences.</p>
        <p>I bring visual design, UX, and product thinking together to make experiences clearer. Teamwork, communication, and resilience shape how I approach a problem—and how I keep improving until things work.</p>
      </div>
    </section>
    <section class="room-panel room-connect" aria-labelledby="room-connect">
      <h3 class="room-label room-unit" id="room-connect">Connect</h3>
      <a class="room-card room-card--wide room-unit" style="--d:1" href="${ROOT}Jamiyan_Batnyam_Resume.pdf" target="_blank" rel="noopener"><b>Résumé</b><span>PDF</span>${art('resume')}${arrow}</a>
      <div class="room-cards">
        <a class="room-card room-unit" style="--d:2" href="mailto:jamyanart@gmail.com">${art('email')}<b>Email</b><span>jamyanart@gmail.com</span>${arrow}</a>
        <a class="room-card room-unit" style="--d:3" href="https://www.linkedin.com/in/jbatnyam" target="_blank" rel="noopener">${art('linkedin')}<b>LinkedIn</b><span>in/jbatnyam</span>${arrow}</a>
      </div>
      <h3 class="room-label room-unit" style="--d:4">Quick facts</h3>
      <dl class="room-facts room-unit" style="--d:5">${FACTS.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </section>
    <section class="room-panel room-exp" aria-labelledby="room-experience">
      <h3 class="room-label room-unit" id="room-experience">Experience</h3>
      <ul class="room-xp ice room-unit" style="--d:1">${EXPERIENCE.map(xp).join('')}</ul>
      <h3 class="room-label room-unit" style="--d:2">Education</h3>
      <ul class="room-xp ice room-unit" style="--d:3">${SCHOOL.map(xp).join('')}</ul>
    </section>
    <section class="room-panel room-journey" aria-labelledby="room-journey">
      <div class="room-unit">
        <p class="room-eyebrow">The journey</p>
        <h3 id="room-journey">How I got here<span class="room-dot">.</span></h3>
      </div>
      <ol class="room-years">
        ${JOURNEY.map(y=>`<li class="room-year">
          <div class="room-year__head"><span class="room-mark" aria-hidden="true"></span><h4>${y.year}</h4>${y.badge?`<span class="room-badge">${y.badge}</span>`:''}</div>
          <ol class="room-events${y.events.length>2?' room-events--two':''}">${y.events.map((e,i)=>event(e,i,y.year)).join('')}</ol>
        </li>`).join('')}
      </ol>
    </section>
    <section class="room-panel room-outside" aria-labelledby="room-outside">
      <div class="room-unit">
        <p class="room-eyebrow">Outside design</p>
        <h3 id="room-outside">A love of basketball<span class="room-dot">.</span></h3>
      </div>
      <div class="room-unit" style="--d:1">
        <p>Funny enough, I didn’t enjoy the game much as a kid—until my older cousins kept beating me at it. Determined to improve, I joined a local club with a group of strangers, and over time, I fell in love with the sport.</p>
        <a class="room-link" href="#/playground"><span>Explore the playground</span>${arrow}</a>
      </div>
      <div class="room-shot room-unit" style="--d:2">${gallery(HOOPS,'basketball')}<div class="room-shot__text room-post__text" aria-live="polite">${caption(HOOPS.slides[0])}</div></div>
    </section>
    <section class="room-panel room-music" aria-labelledby="room-music">
      <div class="room-unit room-head--bare">
        <h3 id="room-music">What I listen to<span class="room-dot">.</span></h3>
      </div>
      <div class="room-music__body">
        <div class="room-deck ice room-unit" style="--d:1" role="group" aria-label="Cassette player">
          <div class="room-deck__top" aria-hidden="true"><span>Auto reverse / Side A</span><span class="room-deck__count">000</span></div>
          <div class="room-deck__bay">
            <div class="room-cassette" style="--shell:${shell(0)[0]};--band:${shell(0)[1]}">
              <span class="room-cassette__label"><span class="room-cassette__side" aria-hidden="true">A</span><span class="room-cassette__title"><span class="room-cassette__song">${esc(TAPES[0].song)}</span><span class="room-cassette__artist">${esc(TAPES[0].artist||'')}</span></span></span>
              <div class="room-cassette__card"></div>
              <span class="room-cassette__window" aria-hidden="true"><i class="room-cassette__pack is-l"></i><i class="room-cassette__pack is-r"></i><i class="room-cassette__reel is-l"></i><i class="room-cassette__reel is-r"></i></span>
              <i class="room-cassette__foot" aria-hidden="true"></i>
            </div>
          </div>
          <div class="room-deck__keys">
            <button class="room-key" type="button" data-act="prev" aria-label="Previous tape">${KEY.prev}</button>
            <button class="room-key room-key--play" type="button" data-act="play" aria-label="Play">${KEY.play}</button>
            <button class="room-key" type="button" data-act="stop" aria-label="Stop">${KEY.stop}</button>
            <button class="room-key" type="button" data-act="next" aria-label="Next tape">${KEY.next}</button>
            <span class="room-deck__vu" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
          </div>
          <p class="room-deck__now" aria-live="polite">Stopped</p>
        </div>
        <div class="room-music__side">
          <ol class="room-tapes room-unit" style="--d:2;--n:${TAPES.length}" aria-label="Tapes">${TAPES.map(tape).join('')}</ol>
        </div>
      </div>
    </section>
    <section class="room-panel room-movies" aria-labelledby="room-movies">
      <div class="room-unit room-head--bare">
        <h3 id="room-movies">Movies I like<span class="room-dot">.</span></h3>
      </div>
      <div class="room-vhs room-unit" style="--d:1">
        <ol class="room-vhs__shelf" aria-label="Movies">${MOVIES.map(vhs).join('')}</ol>
        <figure class="room-vhs__sleeve ice">${sleeve(MOVIES[0])}</figure>
      </div>
    </section>
  </div>
</section>
<button class="room-more" type="button" aria-label="More about me"><svg class="room-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></button>
<nav class="lake-room__dock" aria-label="About room">
  <button class="room-back" type="button"><svg class="room-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14"/><path d="m5 12 7 7 7-7"/></svg>Back to the lake</button>
</nav>`;

// The cassette deck. A tape from the rack goes in, the keys clunk, the reels turn, the counter runs
// and the tape winds from one reel onto the other. A tape with a Spotify link plays in Spotify's
// own player, which is the label on the cassette: it's made as the deck comes near (Spotify's
// iFrame API), and until it has loaded (or if it can't load) the cassette wears a handwritten paper
// label instead. The deck's keys drive the player, and the deck follows it (its own buttons too).
// The key sounds and the tape hiss are made here with Web Audio; nothing sounds until a key or a
// tape is pressed.
function cassetteDeck(panel,reduced) {
  const deck=panel.querySelector('.room-deck'), cassette=deck.querySelector('.room-cassette');
  const labelSong=deck.querySelector('.room-cassette__song'), labelArtist=deck.querySelector('.room-cassette__artist');
  const count=deck.querySelector('.room-deck__count');
  const now=deck.querySelector('.room-deck__now'), playKey=deck.querySelector('[data-act="play"]');
  const slot=cassette.querySelector('.room-cassette__card'), tapes=[...panel.querySelectorAll('.room-tape')];
  let cur=0, playing=false, seconds=0, progress=0, last=0, raf=0, swap=0, quiet=0;
  let ac=null, noise=null, hiss=null, spotify=null, loading=null, loaded='', ready=false, wantPlay=false, carded=false;

  function audio() {
    if (!ac) {
      const Ctx=window.AudioContext||window.webkitAudioContext;
      if (!Ctx) return null;
      ac=new Ctx();
      noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);
      const d=noise.getChannelData(0); for (let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    }
    if (ac.state==='suspended') ac.resume();
    return ac;
  }
  // A key going down: a low thump and a short click.
  function clunk() {
    const a=audio(); if (!a) return;
    const t=a.currentTime, o=a.createOscillator(), g=a.createGain();
    o.type='triangle'; o.frequency.setValueAtTime(150,t); o.frequency.exponentialRampToValueAtTime(48,t+.08);
    g.gain.setValueAtTime(.2,t); g.gain.exponentialRampToValueAtTime(.001,t+.1);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t+.12);
    const n=a.createBufferSource(), f=a.createBiquadFilter(), h=a.createGain();
    n.buffer=noise; f.type='bandpass'; f.frequency.value=2400; f.Q.value=1.4;
    h.gain.setValueAtTime(.22,t); h.gain.exponentialRampToValueAtTime(.001,t+.04);
    n.connect(f).connect(h).connect(a.destination); n.start(t,Math.random(),.05);
  }
  // Tape hiss: on a loop for a tape with no song yet; under a song, only its first moments.
  function hissOn(fade) {
    hissOff();
    const a=audio(); if (!a) return;
    const t=a.currentTime, n=a.createBufferSource(), hp=a.createBiquadFilter(), lp=a.createBiquadFilter(), g=a.createGain();
    n.buffer=noise; n.loop=true; hp.type='highpass'; hp.frequency.value=2800; lp.type='lowpass'; lp.frequency.value=9000;
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.022,t+.15);
    n.connect(hp).connect(lp).connect(g).connect(a.destination); n.start(t);
    if (fade) { g.gain.linearRampToValueAtTime(0,t+fade); n.stop(t+fade+.1); }
    hiss={n,g};
  }
  function hissOff() {
    if (!hiss) return;
    const {n,g}=hiss; hiss=null;
    try { const t=ac.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0,t,.04); n.stop(t+.25); } catch {}
  }

  // What the deck shows: the counter, and how much tape is on each reel.
  function paint() {
    count.textContent=String(Math.floor(seconds*1.6)%1000).padStart(3,'0');
    cassette.style.setProperty('--pl',(1-progress).toFixed(3));
    cassette.style.setProperty('--pr',progress.toFixed(3));
  }
  function show(on) {
    playing=on;
    deck.classList.toggle('is-playing',on);
    playKey.innerHTML=on?KEY.pause:KEY.play;
    playKey.setAttribute('aria-label',on?'Pause':'Play');
    now.textContent=on?`Playing: ${heard(TAPES[cur])}`:seconds>0?`Paused: ${heard(TAPES[cur])}`:'Stopped';
    cancelAnimationFrame(raf); last=0;
    if (on) raf=requestAnimationFrame(tick);
  }
  // With no song the tape runs on its own, 90 seconds a side; a song's player reports its own time.
  function tick(time) {
    const dt=last?Math.min((time-last)/1000,.1):0; last=time;
    if (!songOf(TAPES[cur])) { seconds+=dt; progress=(seconds%90)/90; paint(); }
    raf=requestAnimationFrame(tick);
  }
  // A tape from the rack goes in (the old one drops out of sight first).
  function insert(i) {
    cur=(i+TAPES.length)%TAPES.length; seconds=0; progress=0; paint();
    tapes.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===cur)));
    cue();
    clearTimeout(swap);
    cassette.classList.add('is-swapping');
    swap=setTimeout(()=>{
      const [s,b]=shell(cur);
      cassette.style.setProperty('--shell',s); cassette.style.setProperty('--band',b);
      labelSong.textContent=TAPES[cur].song; labelArtist.textContent=TAPES[cur].artist||'';
      label();
      cassette.classList.remove('is-swapping');
    },reduced.matches?0:170);
  }
  // Spotify's player is the label once it has loaded, on a tape with a song; it shows the tape that's in.
  function label() { cassette.classList.toggle('has-card',carded && !!songOf(TAPES[cur])); }
  function cue() {
    const song=songOf(TAPES[cur]);
    if (!spotify || !song || song===loaded) return;
    loaded=song; ready=false; spotify.loadUri(song);
  }
  function play() {
    const song=songOf(TAPES[cur]);
    show(true);
    hissOn(song?2.2:0);
    if (!song) { spotify?.pause(); return; }
    quiet=performance.now()+2500;   // (the player's reports from before it starts aren't a pause)
    wantPlay=true;
    player().then(c=>{
      if (!playing || !wantPlay) return;
      cue();
      if (ready) { wantPlay=false; c.play(); return; }
      setTimeout(()=>{ if (wantPlay && playing) { wantPlay=false; c.play(); } },1800);   // (if no ready comes)
    }).catch(()=>{ now.textContent='Spotify’s player didn’t load'; });
  }
  function pause() { wantPlay=false; show(false); hissOff(); spotify?.pause(); }
  function stop() { pause(); seconds=0; progress=0; paint(); now.textContent='Stopped'; spotify?.seek(0); }

  // Spotify's player, made as the deck comes near (or when a song is played, if that's sooner).
  function player() {
    if (loading) return loading;
    loading=new Promise((resolve,reject)=>{
      const el=document.createElement('div');
      slot.replaceChildren(el);
      loaded=songOf(TAPES[cur])||songOf(TAPES.find(songOf));
      window.onSpotifyIframeApiReady=api=>api.createController(el,{uri:loaded,width:'100%',height:80},c=>{
        spotify=c;
        c.addListener('ready',()=>{
          ready=true;
          if (!carded) { carded=true; label(); }
          if (wantPlay && playing) { wantPlay=false; c.play(); }
        });
        c.addListener('playback_update',e=>follow(e.data));
        cue();
        resolve(c);
      });
      const s=document.createElement('script');
      s.src='https://open.spotify.com/embed/iframe-api/v1'; s.async=true;
      s.onerror=()=>{ loading=null; reject(new Error('Spotify')); };
      document.head.append(s);
    });
    return loading;
  }
  // The deck follows what Spotify's player is really doing; at the end of a song it goes on to the
  // next tape (the deck's auto reverse).
  function follow(d) {
    if (!d || !songOf(TAPES[cur])) return;
    if (d.duration>0) { seconds=d.position/1000; progress=Math.min(1,d.position/d.duration); paint(); }
    if (d.isPaused && playing && d.duration>0 && d.position>=d.duration-600) { insert(cur+1); play(); return; }
    if (d.isBuffering || performance.now()<quiet) return;
    if (d.isPaused===playing) { show(!d.isPaused); if (!playing) hissOff(); }
  }

  deck.querySelector('.room-deck__keys').addEventListener('click',event=>{
    const key=event.target.closest('.room-key'); if (!key) return;
    clunk(); key.classList.add('is-down'); setTimeout(()=>key.classList.remove('is-down'),110);
    const act=key.dataset.act;
    if (act==='play') { if (playing) pause(); else play(); }
    else if (act==='stop') stop();
    else { insert(cur+(act==='next'?1:-1)); if (playing) play(); }
  });
  tapes.forEach((b,i)=>b.addEventListener('click',()=>{ clunk(); insert(i); play(); }));
  paint();
  // (the player is made a little before the deck scrolls into view, so the cassette has its label)
  if (TAPES.some(songOf)) {
    const near=new IntersectionObserver(entries=>{
      if (!entries.some(e=>e.isIntersecting)) return;
      near.disconnect(); player().catch(()=>{});
    },{root:panel.closest('.room-track'),rootMargin:'400px'});
    near.observe(deck);
  }
  return {stop:()=>{ if (playing || seconds>0) stop(); }};
}

// The journey's photo posts: the arrows, a swipe (touch) or a drag (mouse) move through a year's
// photos, the count and dots follow, and each photo's caption replaces the last. The photo either
// side of the one in view is fetched once the post is touched, hovered or focused, so the next one
// is ready before it slides in (they all wait, lazily, until then).
function journeyPosts(root) {
  root.querySelectorAll('.room-gallery').forEach(g=>{
    const e=POSTS[g.dataset.post], n=e.slides.length;
    if (n<2) return;
    const view=g.querySelector('.room-gallery__view'), strip=g.querySelector('.room-gallery__track'), imgs=[...strip.children];
    const prev=g.querySelector('.is-prev'), next=g.querySelector('.is-next'), count=g.querySelector('.room-gallery__count');
    const dots=[...g.querySelectorAll('.room-gallery__dots i')], text=g.parentElement.querySelector('.room-post__text');
    let i=0, drag=null;
    const ready=()=>imgs.forEach((im,j)=>{ if (Math.abs(j-i)<=1) im.loading='eager'; });
    function go(to) {
      const was=i;
      i=Math.max(0,Math.min(n-1,to));
      strip.style.translate=''; strip.style.setProperty('--i',i);
      prev.hidden=i===0; next.hidden=i===n-1;
      count.textContent=`${i+1}/${n}`;
      dots.forEach((d,j)=>d.classList.toggle('is-on',j===i));
      imgs.forEach((im,j)=>im.toggleAttribute('aria-hidden',j!==i));
      ready();
      if (i!==was) text.innerHTML=caption(e.slides[i]);
      // (an end arrow vanishes when you reach it; keep the keyboard on the post)
      if (document.activeElement?.hidden) (i===0?next:prev).focus({preventScroll:true});
    }
    prev.addEventListener('click',()=>go(i-1));
    next.addEventListener('click',()=>go(i+1));
    g.addEventListener('pointerenter',ready);
    g.addEventListener('focusin',ready);
    g.addEventListener('keydown',ev=>{
      if (ev.key!=='ArrowLeft' && ev.key!=='ArrowRight') return;
      ev.preventDefault(); ev.stopPropagation();   // (the room's own arrow-key scrolling waits)
      go(i+(ev.key==='ArrowRight'?1:-1));
    });
    view.addEventListener('pointerdown',ev=>{ if (ev.button!==0) return; ready(); drag={x:ev.clientX,y:ev.clientY,id:ev.pointerId,on:false}; });
    view.addEventListener('pointermove',ev=>{
      if (!drag || ev.pointerId!==drag.id) return;
      const dx=ev.clientX-drag.x, dy=ev.clientY-drag.y;
      if (!drag.on) {
        if (Math.abs(dx)>8 && Math.abs(dx)>Math.abs(dy)) { drag.on=true; view.setPointerCapture(ev.pointerId); g.classList.add('is-dragging'); }
        else { if (Math.abs(dy)>8) drag=null; return; }   // (scrolling the page, not the photos)
      }
      const give=(i===0 && dx>0) || (i===n-1 && dx<0) ? .3 : 1;   // (a little resistance past the ends)
      const zoom=view.getBoundingClientRect().width/view.offsetWidth||1;   // (the strip scales up on tall windows)
      strip.style.translate=`calc(${-i*100}% + ${dx*give/zoom}px) 0`;
    });
    const end=ev=>{
      if (!drag) return;
      const moved=drag.on, dx=ev.clientX-drag.x; drag=null;
      g.classList.remove('is-dragging');
      if (moved) go(i+(dx<-40?1:dx>40?-1:0));
    };
    view.addEventListener('pointerup',end);
    view.addEventListener('pointercancel',()=>{ drag=null; g.classList.remove('is-dragging'); go(i); });
  });
}

// Every journey card the same size (J, 2026-11-24): each card's words (its label and the caption)
// sit in a foot as tall as the tallest caption any card can show, measured with each photo's caption
// in place, so no card is taller than another and none changes height as its photos are swiped.
// It measures only while the room is showing, and again when the window or the fonts change.
function evenCards(list) {
  if (!list.getClientRects().length) return;
  list.style.removeProperty('--foot-h');
  let tallest=0;
  list.querySelectorAll('.room-event').forEach(card=>{
    const foot=card.querySelector('.room-event__foot'), text=card.querySelector('.room-post__text'), g=card.querySelector('.room-gallery');
    if (!foot) return;
    const keep=text.innerHTML, live=text.getAttribute('aria-live');
    text.removeAttribute('aria-live');   // (trying each caption out isn't news)
    for (const s of g?POSTS[g.dataset.post].slides:[null]) { if (s) text.innerHTML=caption(s); tallest=Math.max(tallest,foot.offsetHeight); }
    text.innerHTML=keep;
    if (live) text.setAttribute('aria-live',live);
  });
  list.style.setProperty('--foot-h',`${Math.ceil(tallest)}px`);
}

// The VHS shelf: pull a tape out and its sleeve shows the cover, the title and J's line.
function vhsShelf(panel,reduced) {
  const spines=[...panel.querySelectorAll('.room-vhs__tape')], sleeveEl=panel.querySelector('.room-vhs__sleeve');
  let swap=0;
  spines.forEach((b,i)=>b.addEventListener('click',()=>{
    if (b.getAttribute('aria-pressed')==='true') return;
    spines.forEach((s,j)=>s.setAttribute('aria-pressed',String(j===i)));
    clearTimeout(swap); sleeveEl.classList.add('is-swapping');
    swap=setTimeout(()=>{ sleeveEl.innerHTML=sleeve(MOVIES[i]); sleeveEl.classList.remove('is-swapping'); },reduced.matches?0:140);
  }));
}

export function aboutRoom({hero,reduced,home,travel}) {
  const root=document.documentElement;
  const sideways=matchMedia('(min-width: 761px) and (min-height: 560px)');

  // The way in: the About photo, lying in the snow at the lake's corner.
  const tile=document.createElement('a');
  tile.className='lake-about'; tile.href=ROUTE; tile.setAttribute('aria-label','About');
  tile.innerHTML=`<span class="lake-about__photo"><img src="${ROOT}assets/img/about-portrait.webp" alt="" width="1122" height="1402" decoding="async"></span><span class="lake-about__label" aria-hidden="true">About</span>`;
  hero.append(tile);

  const room=document.createElement('div');
  room.className='lake-room'; room.id='about-room';
  room.innerHTML=ROOM; room.hidden=true; room.inert=true;
  document.body.append(room);
  const track=room.querySelector('.room-track');
  let timers=[], hand=false;
  const deck=cassetteDeck(room.querySelector('.room-music'),reduced);
  vhsShelf(room.querySelector('.room-movies'),reduced);
  journeyPosts(room);
  // (the dock had a line of stops, one per panel, that filled as you moved along; J had it removed
  // on 2026-11-23, so the dock holds just the way back)

  // Panels and cards settle in (rise and fade) the first time they come into view.
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
  }),{root:track,threshold:.12});
  const watch=()=>track.querySelectorAll('.room-unit:not(.is-in)').forEach(el=>io.observe(el));

  // Sideways scrolling: the wheel's up/down becomes left/right, eased toward where it's headed,
  // so a notched mouse wheel glides instead of jumping. Trackpad swipes and keys use the browser's
  // own scrolling, and the eased target follows them.
  let target=0, raf=0, last=0;
  const max=()=>track.scrollWidth-track.clientWidth;
  function step(time) {
    const dt=last?Math.min((time-last)/1000,.05):1/60; last=time;
    const x=track.scrollLeft, d=target-x;
    if (Math.abs(d)<.5) { track.scrollLeft=target; raf=0; last=0; return; }
    track.scrollLeft=x+d*(1-Math.exp(-dt*9)); raf=requestAnimationFrame(step);
  }
  const go=x=>{ target=Math.max(0,Math.min(max(),x)); if (reduced.matches) { track.scrollLeft=target; return; } if (!raf) raf=requestAnimationFrame(step); };
  track.addEventListener('wheel',event=>{
    if (!sideways.matches || event.ctrlKey || Math.abs(event.deltaX)>Math.abs(event.deltaY)) return;
    event.preventDefault();
    const unit=event.deltaMode===1?32:event.deltaMode===2?track.clientWidth:1;
    go((raf?target:track.scrollLeft)+event.deltaY*unit);
  },{passive:false});
  track.addEventListener('scroll',()=>{ if (!raf) target=track.scrollLeft; progress(); },{passive:true});
  track.addEventListener('keydown',event=>{
    if (!sideways.matches || event.altKey || event.ctrlKey || event.metaKey) return;
    const page=track.clientWidth*.8, from=raf?target:track.scrollLeft;
    const to={ArrowRight:from+120,ArrowDown:from+120,ArrowLeft:from-120,ArrowUp:from-120,PageDown:from+page,PageUp:from-page,' ':from+(event.shiftKey?-page:page),Home:0,End:max()}[event.key];
    if (to===undefined || event.target.closest('a,button')&&event.key===' ') return;
    event.preventDefault(); go(to);
  });

  // The room carries on to the right, which only a cut-off panel used to say: an arrow at the edge
  // goes on by most of a screen, and at the far end turns round to go back to the start.
  const more=room.querySelector('.room-more');
  const atEnd=()=>track.scrollLeft>=max()-24;
  more.addEventListener('click',()=>go(atEnd()?0:(raf?target:track.scrollLeft)+track.clientWidth*.7));

  // Where you are along the journey: a warm line melts its way from year to year, and each year's
  // mark thaws and glows when it arrives.
  const journey=track.querySelector('.room-years'), years=[...journey.children];
  function progress() {
    const vertical=!sideways.matches, end=!vertical&&atEnd();
    more.classList.toggle('is-back',end); more.setAttribute('aria-label',end?'Back to the start':'More about me');
    const view=track.getBoundingClientRect(), from=r=>vertical?r.top:r.left, length=r=>vertical?r.height:r.width;
    const read=from(view)+length(view)*.8, line=journey.getBoundingClientRect();
    journey.style.setProperty('--line',Math.max(0,Math.min(1,(read-from(line))/length(line))).toFixed(4));
    years.forEach(year=>year.classList.toggle('is-lit',from(year.getBoundingClientRect())+16<=read));
  }

  room.querySelector('.room-back').addEventListener('click',home);
  // The strip of lake left in view below the shore is the way back too: a click anywhere on it
  // (J, 2026-11-25), not only on the button.
  room.querySelector('.lake-room__dock').addEventListener('click',event=>{ if (!event.target.closest('.room-back')) home(); });
  sideways.addEventListener('change',()=>{ track.scrollLeft=track.scrollTop=target=0; progress(); });
  document.fonts?.ready.then(()=>{ if (!room.hidden) evenCards(journey); });

  return {
    root:room,
    // How far the view pans: everything but the dock's strip of lake (on phones, short enough
    // that the copy at the lake's top stays out of it).
    fit() {
      const dock=sideways.matches?132:70;
      root.style.setProperty('--lake-dock',dock+'px');
      const pan=innerHeight-dock;
      root.style.setProperty('--lake-pan',pan+'px');
      // On tall windows the whole strip scales up to fill the shore: its panels stop growing at 722px
      // (the portrait at its full 650px, and the padding), which left big screens empty below them.
      // Never so far that the portrait and the intro (1120px with their gaps) don't fit side by side.
      const zoom=sideways.matches?Math.max(1,Math.min(pan/722,innerWidth/1120)):1;
      track.style.zoom=zoom; track.style.setProperty('--lake-pan',pan/zoom+'px');
      if (!room.hidden) { evenCards(journey); target=Math.min(target,max()); progress(); }
    },
    show(route,quick) {
      timers.forEach(clearTimeout);
      room.hidden=false; room.inert=false;
      if (!hand) { hand=true; const font=document.createElement('link'); font.rel='stylesheet'; font.href=HAND; document.head.append(font); }
      evenCards(journey);
      track.scrollLeft=track.scrollTop=0; target=0; progress();
      timers=[setTimeout(watch,quick?0:travel*.45)];
    },
    arrived() { watch(); track.querySelector('#room-title').focus({preventScroll:true}); },
    hide() { deck.stop(); timers.forEach(clearTimeout); room.inert=true; },
    park() { if (room.inert) room.hidden=true; },
    returnFocus() { tile.focus({preventScroll:true}); },
  };
}
