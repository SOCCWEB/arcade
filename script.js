const laptopIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2.5" width="10" height="8" rx="1.1"></rect><path d="M1.7 12.5h12.6l-.8 1H2.5z"></path></svg>';
const mobileIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4.4" y="1.5" width="7.2" height="13" rx="1.4"></rect><path d="M6.8 3.3h2.4M7.3 12.6h1.4"></path></svg>';
const RECENT_UPDATE_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
const JUST_DROPPED_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
const games = [
  // Set addedAt only when a game is first added. Update updatedAt when its code changes.
  {number:1,title:'Endless Skater',featured:true,creator:'KC',laptop:true,mobile:true,art:'🛹',color:'#a9d94d',href:'games/endless-skater.html',updatedAt:'2026-11-10'},
  {number:2,title:'Potato Wars',featured:true,creator:'OP',laptop:true,mobile:true,art:'🥔',color:'#e79a51',href:'games/potato-wars.html',updatedAt:'2026-10-26'},
  {number:3,title:'MineWorld',creator:'LC',laptop:true,mobile:true,art:'⛏️',color:'#4ea66e',href:'games/mine-world.html',updatedAt:'2026-10-28'},
  {number:4,title:"Crabby's Ocean Quest",creator:'MH',laptop:true,mobile:true,art:'🦀',color:'#38afc1',href:'games/crabbys-ocean-quest.html',updatedAt:'2026-10-28'},
  {number:5,title:'Donut Mania',creator:'EF',laptop:true,mobile:true,art:'🍩',color:'#df78b6',href:'games/donut-mania.html',updatedAt:'2026-10-26'},
  {number:6,title:'Bunny Hops',featured:true,creator:'AL',laptop:true,mobile:true,art:'🐰',color:'#91c958',href:'games/bunny-hops.html',updatedAt:'2026-10-26'},
  {number:7,title:'Stickgirl Candy Adventure',creator:'MH',laptop:true,mobile:false,art:'🍭',color:'#ae75dc',href:'games/stickgirl-candy-adventure.html',updatedAt:'2026-10-28'},
  {number:8,title:'Astro Explorer',featured:true,creator:'CM',laptop:true,mobile:true,art:'🪐',color:'#587ad3',href:'games/astro-explorer.html',updatedAt:'2026-10-28'},
  {number:9,title:'FortMorning',creator:'AC',laptop:true,mobile:false,art:'🪓',color:'#72a936',href:'games/fortmorning.html',updatedAt:'2026-10-28'},
  {number:10,title:'Pineapple Head',creator:'ML',laptop:true,mobile:true,art:'🍍',color:'#e5b83e',href:'games/pineapple-head.html',updatedAt:'2026-11-10'},
  {number:11,title:'La Festa Simulator',featured:true,featuredOrder:1,creator:'JP',laptop:true,mobile:true,art:'🍕',color:'#ca5946',href:'games/la-festa-simulator.html',updatedAt:'2026-10-31'},
  {number:12,title:'Bobby Game',creator:'CB',laptop:true,mobile:false,art:'⛏️',color:'#56a6b5',href:'games/bobby-game.html',updatedAt:'2026-11-08'},
  {number:13,title:'BasketBall Showdown',creator:'MS',laptop:true,mobile:false,art:'🏀',color:'#5680c5',href:'games/basketball-showdown.html',updatedAt:'2026-10-29'},
  {number:14,title:"Ari's Soccer World 3D",creator:'',laptop:true,mobile:true,art:'⚽',color:'#49b66b',href:'games/aris-soccer-world-3d.html',addedAt:'2026-12-07'},
  {number:15,title:'Dragon Kingdom',creator:'',laptop:true,mobile:true,art:'🐉',color:'#d95b5b',href:'games/dragon-kingdom.html',addedAt:'2026-12-07'},
  {number:16,title:'Gymnastics Fame!',creator:'',laptop:true,mobile:true,art:'🤸‍♀️',color:'#e06db0',href:'games/gymnastics-fame.html',addedAt:'2026-12-07'},
  {number:17,title:'Laser Eyes Craft',creator:'',laptop:true,mobile:true,art:'⚡',color:'#4b9be0',href:'games/laser-eyes-craft.html',addedAt:'2026-12-07'},
  {number:18,title:'Pitch Juke 3D',creator:'',laptop:true,mobile:true,art:'🥅',color:'#38a89d',href:'games/pitch-juke-3d.html',addedAt:'2026-12-07'},
  {number:19,title:'Shopping Spree!',creator:'',laptop:true,mobile:true,art:'🛍️',color:'#f0a34a',href:'games/shopping-spree.html',addedAt:'2026-12-07'},
  {number:20,title:'Stick World Adventure',creator:'',laptop:true,mobile:true,art:'🗺️',color:'#70b85a',href:'games/stick-world-adventure.html',addedAt:'2026-12-07',updatedAt:'2026-12-10'},
  {number:21,title:'Stickman Action Fight',creator:'',laptop:true,mobile:true,art:'⚔️',color:'#8d6be8',href:'games/stickman-action-fight.html',addedAt:'2026-12-07'},
  {number:22,title:'Sister Fun Day',creator:'',laptop:true,mobile:true,art:'💖',color:'#ec6fa6',href:'games/sister-fun-day.html',addedAt:'2026-12-07',updatedAt:'2026-12-21'},
  {number:23,title:'Skyline Flow 2088',creator:'Mr. Chris',laptop:true,mobile:false,art:'🏙️',color:'#ff6b2b',href:'games/skyline-flow-2088.html',addedAt:'2026-12-07'},
  {number:24,title:'Balloon Splash!',creator:'',laptop:true,mobile:true,art:'🎈',color:'#38bdf8',href:'games/balloon-splash.html',addedAt:'2026-12-18'},
  {number:25,title:'Blob Jump 3D',creator:'',laptop:true,mobile:true,art:'🫧',color:'#2dd4bf',href:'games/blob-jump-3d.html',addedAt:'2026-12-18'},
  {number:26,title:'Parkour Jump 3D',creator:'',laptop:true,mobile:false,art:'🤖',color:'#64748b',href:'games/parkour-jump-3d.html',addedAt:'2026-12-18'},
  {number:27,title:'Snow Paradise 3D',creator:'',laptop:true,mobile:true,art:'🏂',color:'#60a5fa',href:'games/snow-paradise-3d.html',addedAt:'2026-12-18'},
  {number:28,title:'Space Simulator',creator:'',laptop:true,mobile:true,art:'🚀',color:'#6366f1',href:'games/space-simulator.html',addedAt:'2026-12-18'},
  {number:29,title:'Steal Christmas 3D',creator:'',laptop:true,mobile:true,art:'🎄',color:'#dc4c4c',href:'games/steal-christmas-3d-maze-game.html',addedAt:'2026-12-18'},
  {number:30,title:'Summer Time Splash!',creator:'',laptop:true,mobile:true,art:'💦',color:'#fb923c',href:'games/summer-time-splash.html',addedAt:'2026-12-18'},
  {number:31,title:'SOCC Clicker',creator:'SOCC',laptop:true,mobile:true,art:'🏫',color:'#16a34a',href:'games/socc-clicker.html',addedAt:'2026-12-21'},
  ...Array.from({length:14},(_,i)=>({number:i+32,title:`Game slot ${String(i+32).padStart(2,'0')}`,creator:'SOCC Creator',laptop:true,mobile:true}))
];
const newest = [
  {number:31,icon:'🏫',title:'SOCC Clicker',art:'🏫',color:'#16a34a',href:'games/socc-clicker.html'},
  {number:24,icon:'🎈',title:'Balloon Splash!',art:'🎈',color:'#38bdf8',href:'games/balloon-splash.html'},
  {number:25,icon:'🫧',title:'Blob Jump 3D',art:'🫧',color:'#2dd4bf',href:'games/blob-jump-3d.html'},
  {number:26,icon:'🤖',title:'Parkour Jump 3D',art:'🤖',color:'#64748b',href:'games/parkour-jump-3d.html'},
  {number:27,icon:'🏂',title:'Snow Paradise 3D',art:'🏂',color:'#60a5fa',href:'games/snow-paradise-3d.html'},
  {number:28,icon:'🚀',title:'Space Simulator',art:'🚀',color:'#6366f1',href:'games/space-simulator.html'},
  {number:29,icon:'🎄',title:'Steal Christmas 3D',art:'🎄',color:'#dc4c4c',href:'games/steal-christmas-3d-maze-game.html'},
  {number:30,icon:'💦',title:'Summer Time Splash!',art:'💦',color:'#fb923c',href:'games/summer-time-splash.html'},
  {number:23,icon:'🏙️',title:'Skyline Flow 2088',art:'🏙️',color:'#ff6b2b',href:'games/skyline-flow-2088.html'},
  {number:22,icon:'💖',title:'Sister Fun Day',art:'💖',color:'#ec6fa6',href:'games/sister-fun-day.html'},
  {number:14,icon:'⚽',title:"Ari's Soccer World 3D",art:'⚽',color:'#49b66b',href:'games/aris-soccer-world-3d.html'},
  {number:15,icon:'🐉',title:'Dragon Kingdom',art:'🐉',color:'#d95b5b',href:'games/dragon-kingdom.html'}
];
const gameGrid=document.querySelector('#games-grid');
const filter=document.querySelector('#support-filter');
function gameRecord(game){
  return game?.href?games.find(item=>item.href===game.href)||game:game;
}
function isRecentlyUpdated(game){
  const source=gameRecord(game);
  const updatedAt=Date.parse(source?.updatedAt||'');
  const age=Date.now()-updatedAt;
  return !isJustDropped(game)&&Number.isFinite(updatedAt)&&age>=-86400000&&age<RECENT_UPDATE_WINDOW_MS;
}
function isJustDropped(game){
  const addedAt=Date.parse(gameRecord(game)?.addedAt||'');
  const age=Date.now()-addedAt;
  return Number.isFinite(addedAt)&&age>=-86400000&&age<JUST_DROPPED_WINDOW_MS;
}
function recentlyUpdatedBadge(game){
  return isRecentlyUpdated(game)?'<span class="recent-update-badge" aria-label="Recently updated">✦ RECENTLY UPDATED!</span>':'';
}
function justDroppedBadge(game){
  return isJustDropped(game)?'<span class="new-tag just-dropped-tag" aria-label="Just dropped">✦ JUST DROPPED</span>':'';
}
function renderGames(){
  const value=filter.value;
  gameGrid.innerHTML=games.filter(g=>value==='all'||g[value]).map(g=>{
    const supportedDevices=[g.laptop?'laptop':'',g.mobile?'mobile':''].filter(Boolean).join(' and ');
    const deviceIcons=`${g.laptop?`<span class="support-icon" title="Laptop supported">${laptopIcon}</span>`:''}${g.mobile?`<span class="support-icon" title="Mobile supported">${mobileIcon}</span>`:''}`;
    const creatorHtml=g.creator?`<span class="creator"><span class="creator-dot">✦</span>${g.creator}</span>`:'<span class="creator"></span>';
    const card=`<div class="game-thumb" style="--game-art-color:${g.color||'#302b59'}"><span class="slot-number">SLOT ${String(g.number).padStart(2,'0')}</span>${justDroppedBadge(g)}${recentlyUpdatedBadge(g)}<span class="thumb-placeholder ${g.href?'game-art-playable':''}" aria-hidden="true">${g.href?g.art:'＋'}</span></div><div class="game-info"><div class="game-title-row"><span class="game-title">${g.title}</span><span class="support-icons" aria-label="Supported on ${supportedDevices}">${deviceIcons}</span></div><div class="game-byline">${creatorHtml}<span>${g.href?'PLAY ▶':'♡ 0'}</span></div></div>`;
    return g.href?`<div class="game-card-shell"><a class="game-card game-card-link" href="${g.href}" aria-label="Play ${g.title}${g.creator?` by ${g.creator}`:''}${isRecentlyUpdated(g)?', recently updated':''}">${card}</a>${gameDownloadMenu(g)}</div>`:`<article class="game-card" aria-label="${g.title} placeholder">${card}</article>`;
  }).join('');
}
filter.addEventListener('change',renderGames);renderGames();
function gameDownloadMenu(game){
  if(!game?.href)return '';
  const filename=game.href.split('/').pop();
  return `<details class="game-actions"><summary aria-label="More options for ${game.title}" title="More options">•••</summary><div class="game-actions-menu"><a href="${game.href}" download="${filename}">↓ Download game</a></div></details>`;
}
const featuredGames=games.filter(game=>game.featured).sort((a,b)=>(a.featuredOrder||Infinity)-(b.featuredOrder||Infinity)).map(game=>({number:game.number,icon:game.art,title:game.title,art:game.art,color:game.color,href:game.href,addedAt:game.addedAt,updatedAt:game.updatedAt}));
function setupCarousel(items,trackId,previousId,nextId,counterId,tag,badge){
  const carouselTrack=document.querySelector(`#${trackId}`);
  const windowEl=carouselTrack.closest('.carousel-window');
  const counter=document.querySelector(`#${counterId}`);
  function renderItems(){
    carouselTrack.innerHTML=items.map(game=>{
      const cardTag=tag==='JUST DROPPED'?justDroppedBadge(game):tag?`<span class="new-tag">${tag}</span>`:'';
      const metaBadge=badge?`<span>${badge}</span>`:'';
      const contents=`<div class="new-art" style="--game-art-color:${game.color||'#7564f5'}">${cardTag}${recentlyUpdatedBadge(game)}<span class="mini-icon" aria-hidden="true">${game.icon}</span></div><div class="new-meta"><h3>${game.title}</h3>${metaBadge}</div>`;
      return game.href?`<article class="new-card">${`<a class="new-card-link" href="${game.href}" aria-label="Play ${game.title}${isRecentlyUpdated(game)?', recently updated':''}">${contents}</a>`}${gameDownloadMenu(game)}</article>`:`<article class="new-card">${contents}</article>`;
    }).join('');
  }
  renderItems();
  let current=0;
  let dragPointer=null;
  let dragStartX=0;
  let dragStartTranslate=0;
  let dragStep=0;
  let maxIndex=0;
  let dragMoved=false;
  let suppressClick=false;
  function metrics(){
    const card=carouselTrack.querySelector('.new-card');
    if(!card)return null;
    const gap=parseFloat(getComputedStyle(carouselTrack).gap)||0;
    const step=card.getBoundingClientRect().width+gap;
    const max=Math.max(0,items.length-Math.floor(windowEl.clientWidth/step));
    return {step,max};
  }
  function showPosition(index){
    const size=metrics();
    if(!size)return;
    current=Math.max(0,Math.min(size.max,index));
    carouselTrack.style.transform=`translateX(${-current*size.step}px)`;
    counter.textContent=String(current+1).padStart(2,'0');
  }
  function move(direction){
    const size=metrics();
    if(!size)return;
    showPosition((current+direction+size.max+1)%(size.max+1));
  }
  document.querySelector(`#${nextId}`).addEventListener('click',()=>move(1));
  document.querySelector(`#${previousId}`).addEventListener('click',()=>move(-1));
  windowEl.style.touchAction='pan-y';
  let wheelRemainder=0;
  let wheelResetTimer;
  windowEl.addEventListener('wheel',event=>{
    // Horizontal two-finger trackpad swipes move the carousel without hijacking page scroll.
    const horizontalDelta=event.deltaMode===1?event.deltaX*16:event.deltaX;
    if(Math.abs(horizontalDelta)<1)return;
    event.preventDefault();
    wheelRemainder+=horizontalDelta;
    const threshold=42;
    while(Math.abs(wheelRemainder)>=threshold){
      const direction=wheelRemainder>0?1:-1;
      move(direction);
      wheelRemainder-=direction*threshold;
    }
    clearTimeout(wheelResetTimer);
    wheelResetTimer=setTimeout(()=>{wheelRemainder=0},140);
  },{passive:false});
  windowEl.addEventListener('pointerdown',event=>{
    if((event.pointerType==='mouse'&&event.button!==0)||event.target.closest('.carousel-controls,.game-actions'))return;
    const size=metrics();
    if(!size||size.max===0)return;
    dragPointer=event.pointerId;
    dragStartX=event.clientX;
    dragStep=size.step;
    maxIndex=size.max;
    dragStartTranslate=-current*dragStep;
    dragMoved=false;
  });
  windowEl.addEventListener('pointermove',event=>{
    if(event.pointerId!==dragPointer)return;
    const delta=event.clientX-dragStartX;
    if(!dragMoved&&Math.abs(delta)>5){
      dragMoved=true;
      windowEl.classList.add('is-dragging');
      windowEl.setPointerCapture(event.pointerId);
    }
    if(dragMoved){
      const translate=Math.max(-maxIndex*dragStep,Math.min(0,dragStartTranslate+delta));
      carouselTrack.style.transform=`translateX(${translate}px)`;
    }
  });
  function finishDrag(event){
    if(event.pointerId!==dragPointer)return;
    if(dragMoved){
      const delta=event.clientX-dragStartX;
      const translate=Math.max(-maxIndex*dragStep,Math.min(0,dragStartTranslate+delta));
      showPosition(Math.round(-translate/dragStep));
      suppressClick=true;
      window.setTimeout(()=>{suppressClick=false},400);
    }
    dragPointer=null;
    windowEl.classList.remove('is-dragging');
  }
  windowEl.addEventListener('pointerup',finishDrag);
  windowEl.addEventListener('pointercancel',finishDrag);
  windowEl.addEventListener('click',event=>{
    if(!suppressClick)return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick=false;
  },true);
  return ()=>{current=0;carouselTrack.style.transform='translateX(0)';counter.textContent='01';renderItems()};
}
const resetNewestCarousel=setupCarousel(newest,'carousel-track','previous','next','slide-current','JUST DROPPED','');
const resetFeaturedCarousel=setupCarousel(featuredGames,'featured-track','featured-previous','featured-next','featured-slide-current','FEATURED','PLAYER PICK ✦');
let resizeTimer;
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{resetNewestCarousel();resetFeaturedCarousel()},100)});

let gameIsLaunching=false;
function resetLaunchState(){
  gameIsLaunching=false;
  document.body.classList.remove('is-leaving-for-game');
  document.querySelector('.site-header')?.classList.remove('is-loading-game');
  const screen=document.querySelector('#launch-screen');
  screen?.classList.remove('is-visible','has-screen-tile');
  screen?.setAttribute('aria-hidden','true');
  screen?.querySelectorAll('.game-launch-screen-tile').forEach(tile=>tile.remove());
  document.querySelectorAll('.game-launch-tile').forEach(el=>el.remove());
  document.querySelectorAll('.is-launching-source').forEach(el=>el.classList.remove('is-launching-source'));
}
// Safari and other browsers may restore this page from the back/forward cache
// after a game. Clear the outgoing transition so the home screen is visible.
window.addEventListener('pageshow',resetLaunchState);
document.addEventListener('click',event=>{
  if(event.target.closest('.game-actions'))return;
  document.querySelectorAll('.game-actions[open]').forEach(menu=>{menu.open=false});
});
function launchGame(game,sourceCard){
  if(gameIsLaunching||!game?.href)return;
  gameIsLaunching=true;
  const header=document.querySelector('.site-header');
  const thumb=sourceCard?.querySelector('.game-thumb, .new-art');
  const screen=document.querySelector('#launch-screen');
  const title=document.querySelector('#launch-preview-title');
  const icon=document.querySelector('#launch-preview-icon');
  let tileOnScreen;
  title.textContent=game.title.toUpperCase();
  icon.textContent=game.art||'🎮';

  let tileInSlot;
  if(thumb){
    thumb.classList.add('is-launching-source');
    tileInSlot=thumb.cloneNode(true);
    tileInSlot.classList.add('game-launch-tile');
    thumb.append(tileInSlot);
    requestAnimationFrame(()=>tileInSlot.classList.add('is-sliding-up'));
  }

  // First slide the tile upward inside its own clipped thumbnail slot.
  window.setTimeout(()=>{
    tileInSlot?.remove();
    thumb?.classList.remove('is-launching-source');
    window.scrollTo({top:0,behavior:'smooth'});
  },540);

  // Bring the same full-color tile into the center of the marquee, then
  // expand it to fill the cabinet's game screen before changing pages.
  window.setTimeout(()=>{
    tileOnScreen=thumb?.cloneNode(true);
    if(tileOnScreen){
      tileOnScreen.classList.add('game-launch-screen-tile');
      screen.append(tileOnScreen);
      screen.classList.add('has-screen-tile');
    }
    header.classList.add('is-loading-game');
    screen.classList.add('is-visible');
    screen.setAttribute('aria-hidden','false');
    requestAnimationFrame(()=>tileOnScreen?.classList.add('is-filling-screen'));
  },1050);

  window.setTimeout(()=>{
    tileOnScreen?.remove();
    screen.classList.remove('has-screen-tile');
    document.body.classList.add('is-leaving-for-game');
    window.setTimeout(()=>window.location.assign(game.href),360);
  },2190);
}

document.addEventListener('click',event=>{
  const link=event.target.closest('.game-card-link, .new-card-link');
  if(!link||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const game=games.find(item=>item.href===link.getAttribute('href'))||newest.find(item=>item.href===link.getAttribute('href'));
  if(!game)return;
  event.preventDefault();
  launchGame(game,link);
});

document.querySelector('#random-game-button').addEventListener('click',event=>{
  event.preventDefault();
  const playable=games.filter(game=>game.href);
  if(!playable.length)return;
  const chosen=playable[Math.floor(Math.random()*playable.length)];
  launchGame(chosen,document.querySelector(`.game-card-link[href="${chosen.href}"]`));
});

const submitDialog=document.querySelector('#submit-dialog');
const submissionForm=document.querySelector('#submission-form');
const preview=document.querySelector('#submission-preview');
const previewIcon=document.querySelector('#preview-icon');
let chosenThumbnailIcon='🕹️';
let chosenThumbnailColor='#a9d94d';
document.querySelector('#open-submit-dialog').addEventListener('click',()=>submitDialog.showModal());
document.querySelector('#close-submit-dialog').addEventListener('click',()=>submitDialog.close());
document.querySelector('#cancel-submit').addEventListener('click',()=>submitDialog.close());
submitDialog.addEventListener('click',event=>{if(event.target===submitDialog)submitDialog.close()});
document.querySelector('#icon-presets').addEventListener('click',event=>{
  const button=event.target.closest('[data-icon]');
  if(!button)return;
  chosenThumbnailIcon=button.dataset.icon;
  previewIcon.textContent=chosenThumbnailIcon;
  document.querySelectorAll('#icon-presets [data-icon]').forEach(item=>{
    const selected=item===button;
    item.classList.toggle('is-selected',selected);
    item.setAttribute('aria-pressed',String(selected));
  });
});
document.querySelector('#color-presets').addEventListener('click',event=>{
  const button=event.target.closest('[data-color]');
  if(!button)return;
  chosenThumbnailColor=button.dataset.color;
  preview.style.background=chosenThumbnailColor;
  document.querySelectorAll('#color-presets [data-color]').forEach(item=>{
    const selected=item===button;
    item.classList.toggle('is-selected',selected);
    item.setAttribute('aria-pressed',String(selected));
  });
});
document.querySelector('#submission-file').addEventListener('change',event=>{
  const file=event.target.files?.[0];
  document.querySelector('#file-prompt').textContent=file?.name||'Choose one HTML file';
  document.querySelector('#file-detail').textContent=file?`${(file.size/1024/1024).toFixed(2)} MB · HTML file selected`:'.html or .htm · Max one file';
});
submissionForm.addEventListener('submit',event=>{
  event.preventDefault();
  const file=document.querySelector('#submission-file').files?.[0];
  const feedback=document.querySelector('#form-feedback');
  if(!file||!(/\.html?$/i).test(file.name)){
    feedback.textContent='Choose one .html or .htm game file to continue.';
    return;
  }
  const name=document.querySelector('#submission-name').value.trim();
  const description=document.querySelector('#submission-description').value.trim();
  const author=document.querySelector('#submission-author').value.trim();
  const body=[
    'Hi SOCC Arcade,',
    '',
    'Please review this game submission:',
    `Game name: ${name}`,
    `Description: ${description}`,
    `Creator: ${author}`,
    `HTML file to attach: ${file.name}`,
    `Thumbnail icon: ${chosenThumbnailIcon}`,
    `Thumbnail backing color: ${chosenThumbnailColor}`,
    '',
    'I have attached the HTML game file to this email.'
  ].join('\n');
  feedback.textContent='Email draft opening. Attach the selected HTML file before sending.';
  window.location.href=`mailto:kids@socclab.org?subject=${encodeURIComponent(`SOCC Arcade game submission: ${name}`)}&body=${encodeURIComponent(body)}`;
});
