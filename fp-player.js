/* ============================================================
   Floating Audio Player — fp-player.js
   Host this file anywhere (GitHub, jsDelivr, Cloudflare Pages)
   Then load it with ONE script tag in Wix Custom Code.

   BEFORE UPLOADING: replace the audio URL on the line marked ← CHANGE THIS
   ============================================================ */
(function(){
  const AUDIO_SRC = 'https://static.wixstatic.com/mp3/80fa8b_68802aac3c9b4c359ea06dc027a40892.mp3'; // ← CHANGE THIS
  const STORE_KEY = 'fp_state';

  /* ── Inject Google Font ── */
  const gf=document.createElement('link');
  gf.rel='stylesheet';
  gf.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,300&display=swap';
  document.head.appendChild(gf);

  /* ── Inject CSS ── */
  const css=document.createElement('style');
  css.textContent=`
#fp-wrap{position:fixed;bottom:28px;right:28px;z-index:9999;font-family:'Cormorant Garamond',Georgia,serif;animation:fp-enter .7s cubic-bezier(.34,1.56,.64,1) .4s both}
@keyframes fp-enter{from{opacity:0;transform:translateY(20px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}
#fp-pill{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.72);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(180,160,140,.25);border-radius:50px;padding:9px 16px 9px 10px;cursor:pointer;box-shadow:0 8px 32px rgba(90,70,50,.12),0 2px 8px rgba(90,70,50,.08);transition:box-shadow .3s,transform .3s;user-select:none}
#fp-pill:hover{box-shadow:0 12px 40px rgba(90,70,50,.18),0 4px 12px rgba(90,70,50,.12);transform:translateY(-1px)}
#fp-wrap.playing #fp-pill{box-shadow:0 8px 32px rgba(138,106,80,.18),0 2px 8px rgba(138,106,80,.12),0 0 0 1px rgba(201,169,138,.2)}
#fp-vinyl{width:34px;height:34px;border-radius:50%;flex-shrink:0;background:radial-gradient(circle at 50% 50%,#e8dfd4 0%,#e8dfd4 18%,transparent 18%),conic-gradient(#3a2e26 0deg,#5a4a3a 30deg,#3a2e26 60deg,#5a4a3a 90deg,#3a2e26 120deg,#5a4a3a 150deg,#3a2e26 180deg,#5a4a3a 210deg,#3a2e26 240deg,#5a4a3a 270deg,#3a2e26 300deg,#5a4a3a 330deg,#3a2e26 360deg);position:relative;transition:transform .4s}
#fp-vinyl::after{content:'';position:absolute;inset:5px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#f0e8df 0%,#f0e8df 35%,transparent 35%),conic-gradient(#4a3c30 0deg,#6b5a48 20deg,#4a3c30 40deg,#6b5a48 60deg,#4a3c30 80deg,#6b5a48 100deg,#4a3c30 120deg,#6b5a48 140deg,#4a3c30 160deg,#6b5a48 180deg,#4a3c30 200deg,#6b5a48 220deg,#4a3c30 240deg,#6b5a48 260deg,#4a3c30 280deg,#6b5a48 300deg,#4a3c30 320deg,#6b5a48 340deg,#4a3c30 360deg)}
#fp-vinyl.spinning,#fp-big-vinyl.spinning{animation:fp-spin 3s linear infinite}
#fp-big-vinyl.spinning{animation-duration:4s}
@keyframes fp-spin{to{transform:rotate(360deg)}}
#fp-meta{display:flex;flex-direction:column;gap:1px;min-width:0}
#fp-title{font-size:13.5px;color:#3a2e26;letter-spacing:.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:140px}
#fp-artist{font-size:11px;font-style:italic;color:#9a8a7a;letter-spacing:.04em;white-space:nowrap}
#fp-toggle{background:none;border:none;padding:0;cursor:pointer;display:flex;align-items:center;color:#6b5a48;transition:color .2s,transform .15s;flex-shrink:0}
#fp-toggle:hover{color:#3a2e26;transform:scale(1.15)}
#fp-panel{position:absolute;bottom:calc(100% + 12px);right:0;width:260px;background:rgba(255,255,255,.82);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(180,160,140,.22);border-radius:20px;padding:20px;box-shadow:0 20px 60px rgba(90,70,50,.14),0 4px 16px rgba(90,70,50,.08);opacity:0;transform:translateY(12px) scale(.96);pointer-events:none;transition:opacity .35s cubic-bezier(.34,1.56,.64,1),transform .35s cubic-bezier(.34,1.56,.64,1)}
#fp-panel.open{opacity:1;transform:translateY(0) scale(1);pointer-events:all}
#fp-big-vinyl{width:100px;height:100px;border-radius:50%;margin:0 auto 16px;display:block;background:radial-gradient(circle at 50% 50%,#e8dfd4 0%,#e8dfd4 16%,transparent 16%),conic-gradient(#3a2e26 0deg,#5a4a3a 30deg,#3a2e26 60deg,#5a4a3a 90deg,#3a2e26 120deg,#5a4a3a 150deg,#3a2e26 180deg,#5a4a3a 210deg,#3a2e26 240deg,#5a4a3a 270deg,#3a2e26 300deg,#5a4a3a 330deg,#3a2e26 360deg);position:relative;box-shadow:0 8px 28px rgba(90,70,50,.22)}
#fp-big-vinyl::before{content:'';position:absolute;inset:10px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#f2ebe2 0%,#f2ebe2 32%,transparent 32%),conic-gradient(#4a3c30 0deg,#6b5a48 18deg,#4a3c30 36deg,#6b5a48 54deg,#4a3c30 72deg,#6b5a48 90deg,#4a3c30 108deg,#6b5a48 126deg,#4a3c30 144deg,#6b5a48 162deg,#4a3c30 180deg,#6b5a48 198deg,#4a3c30 216deg,#6b5a48 234deg,#4a3c30 252deg,#6b5a48 270deg,#4a3c30 288deg,#6b5a48 306deg,#4a3c30 324deg,#6b5a48 342deg,#4a3c30 360deg)}
#fp-big-vinyl::after{content:'';position:absolute;inset:44px;border-radius:50%;background:#e8dfd4;box-shadow:inset 0 1px 3px rgba(0,0,0,.15)}
#fp-wave{display:flex;align-items:flex-end;justify-content:center;gap:3px;height:20px;margin-bottom:12px}
#fp-wave span{display:block;width:3px;border-radius:2px;background:linear-gradient(to top,#c9a98a,#8a6a50);transform-origin:bottom;animation:fp-wave-bar .9s ease-in-out infinite}
#fp-wave span:nth-child(1){height:6px;animation-delay:0s}
#fp-wave span:nth-child(2){height:14px;animation-delay:.12s}
#fp-wave span:nth-child(3){height:20px;animation-delay:.24s}
#fp-wave span:nth-child(4){height:10px;animation-delay:.06s}
#fp-wave span:nth-child(5){height:17px;animation-delay:.18s}
#fp-wave span:nth-child(6){height:8px;animation-delay:.3s}
#fp-wave span:nth-child(7){height:13px;animation-delay:.09s}
#fp-wave.paused span{animation-play-state:paused}
@keyframes fp-wave-bar{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
#fp-panel-title{font-size:15px;color:#3a2e26;text-align:center;letter-spacing:.04em;margin-bottom:2px}
#fp-panel-artist{font-size:12px;font-style:italic;color:#9a8a7a;text-align:center;letter-spacing:.05em;margin-bottom:14px}
#fp-progress-wrap{height:3px;background:rgba(180,160,140,.25);border-radius:2px;margin-bottom:6px;cursor:pointer;position:relative}
#fp-progress-fill{height:100%;border-radius:2px;background:linear-gradient(to right,#c9a98a,#8a6a50);width:0%;transition:width .3s linear;position:relative}
#fp-progress-fill::after{content:'';position:absolute;right:-4px;top:50%;transform:translateY(-50%);width:10px;height:10px;border-radius:50%;background:#8a6a50;opacity:0;transition:opacity .2s}
#fp-progress-wrap:hover #fp-progress-fill::after{opacity:1}
#fp-times{display:flex;justify-content:space-between;font-size:10px;color:#b0a090;margin-bottom:16px;letter-spacing:.04em}
#fp-controls{display:flex;align-items:center;justify-content:center;gap:20px}
#fp-controls button{background:none;border:none;cursor:pointer;padding:0;display:flex;align-items:center;color:#9a8a7a;transition:color .2s,transform .15s}
#fp-controls button:hover{color:#3a2e26;transform:scale(1.15)}
#fp-play-btn{width:44px;height:44px;border-radius:50%!important;background:linear-gradient(135deg,#c9a98a,#8a6a50)!important;display:flex!important;align-items:center;justify-content:center;color:#fff!important;box-shadow:0 4px 16px rgba(138,106,80,.4);transition:transform .2s,box-shadow .2s!important}
#fp-play-btn:hover{transform:scale(1.08)!important;box-shadow:0 6px 20px rgba(138,106,80,.5)!important}
#fp-vol-wrap{display:flex;align-items:center;gap:8px;margin-top:14px}
#fp-vol-icon{color:#b0a090;flex-shrink:0}
#fp-vol-slider{flex:1;-webkit-appearance:none;appearance:none;height:3px;border-radius:2px;background:rgba(180,160,140,.3);outline:none;cursor:pointer}
#fp-vol-slider::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:12px;border-radius:50%;background:#8a6a50;cursor:pointer}
`;
  document.head.appendChild(css);

  /* ── Inject HTML ── */
  const wrap=document.createElement('div');
  wrap.id='fp-wrap';
  wrap.innerHTML=`
<div id="fp-panel">
  <div id="fp-big-vinyl"></div>
  <div id="fp-wave"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
  <div id="fp-panel-title">Love Story</div>
  <div id="fp-panel-artist">Indila · Piano Cover</div>
  <div id="fp-progress-wrap"><div id="fp-progress-fill"></div></div>
  <div id="fp-times"><span id="fp-cur">0:00</span><span id="fp-dur">—</span></div>
  <div id="fp-controls">
    <button id="fp-restart-btn" aria-label="Restart">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.5"/></svg>
    </button>
    <button id="fp-play-btn" aria-label="Play or Pause">
      <svg id="fp-play-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
      <svg id="fp-pause-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style="display:none"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
    </button>
    <button id="fp-loop-btn" aria-label="Toggle loop">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
    </button>
  </div>
  <div id="fp-vol-wrap">
    <svg id="fp-vol-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
    <input type="range" id="fp-vol-slider" min="0" max="1" step="0.01" value="0.75" aria-label="Volume">
  </div>
</div>
<div id="fp-pill">
  <div id="fp-vinyl"></div>
  <div id="fp-meta">
    <div id="fp-title">Love Story</div>
    <div id="fp-artist">Indila · Piano</div>
  </div>
  <button id="fp-toggle" aria-label="Play or Pause">
    <svg id="fp-t-play" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
    <svg id="fp-t-pause" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="display:none"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
  </button>
</div>
<audio id="fp-audio" loop preload="auto" muted>
  <source src="${AUDIO_SRC}" type="audio/mpeg">
</audio>`;
  document.body.appendChild(wrap);

  /* ── Logic ── */
  const audio=document.getElementById('fp-audio');
  const pill=document.getElementById('fp-pill');
  const panel=document.getElementById('fp-panel');
  const vinyl=document.getElementById('fp-vinyl');
  const bigVinyl=document.getElementById('fp-big-vinyl');
  const wave=document.getElementById('fp-wave');
  const progFill=document.getElementById('fp-progress-fill');
  const progWrap=document.getElementById('fp-progress-wrap');
  const curEl=document.getElementById('fp-cur');
  const durEl=document.getElementById('fp-dur');
  const playBtn=document.getElementById('fp-play-btn');
  const playIco=document.getElementById('fp-play-icon');
  const pauseIco=document.getElementById('fp-pause-icon');
  const tPlay=document.getElementById('fp-t-play');
  const tPause=document.getElementById('fp-t-pause');
  const toggleBtn=document.getElementById('fp-toggle');
  const restartBtn=document.getElementById('fp-restart-btn');
  const loopBtn=document.getElementById('fp-loop-btn');
  const volSlider=document.getElementById('fp-vol-slider');

  let isOpen=false,isLooping=true,saveTimer=null;

  function loadState(){try{return JSON.parse(localStorage.getItem(STORE_KEY))||{};}catch(e){return{};}}
  function saveState(){
    clearTimeout(saveTimer);
    saveTimer=setTimeout(()=>{
      try{localStorage.setItem(STORE_KEY,JSON.stringify({time:audio.currentTime,volume:audio.volume,looping:isLooping,playing:!audio.paused}));}catch(e){}
    },1000);
  }

  const saved=loadState();
  const savedVolume=(saved.volume!==undefined)?saved.volume:0.25;
  const savedLooping=(saved.looping!==undefined)?saved.looping:true;
  const savedTime=(saved.time!==undefined)?saved.time:0;
  const wasPlaying=(saved.playing!==undefined)?saved.playing:true;

  audio.volume=savedVolume;
  audio.loop=savedLooping;
  isLooping=savedLooping;
  volSlider.value=savedVolume;
  loopBtn.style.color=isLooping?'#8a6a50':'#c0b0a0';

  function fmt(s){return`${Math.floor(s/60)}:${Math.floor(s%60).toString().padStart(2,'0')}`;}

  function setPlaying(on){
    [vinyl,bigVinyl].forEach(v=>v.classList.toggle('spinning',on));
    wave.classList.toggle('paused',!on);
    playIco.style.display=on?'none':'block';
    pauseIco.style.display=on?'block':'none';
    tPlay.style.display=on?'none':'block';
    tPause.style.display=on?'block':'none';
    wrap.classList.toggle('playing',on);
  }

  function togglePlay(){audio.paused?audio.play().catch(()=>{}):audio.pause();}

  audio.addEventListener('play',()=>{setPlaying(true);saveState();});
  audio.addEventListener('pause',()=>{setPlaying(false);saveState();});
  audio.addEventListener('loadedmetadata',()=>{
    durEl.textContent=fmt(audio.duration);
    if(savedTime>0&&savedTime<audio.duration-1)audio.currentTime=savedTime;
  });
  audio.addEventListener('timeupdate',()=>{
    if(!audio.duration)return;
    progFill.style.width=(audio.currentTime/audio.duration*100)+'%';
    curEl.textContent=fmt(audio.currentTime);
    saveState();
  });

  progWrap.addEventListener('click',e=>{
    const r=progWrap.getBoundingClientRect();
    audio.currentTime=((e.clientX-r.left)/r.width)*audio.duration;
    clearTimeout(saveTimer);saveState();
  });

  playBtn.addEventListener('click',e=>{e.stopPropagation();togglePlay();});
  toggleBtn.addEventListener('click',e=>{e.stopPropagation();togglePlay();});
  restartBtn.addEventListener('click',e=>{e.stopPropagation();audio.currentTime=0;audio.play().catch(()=>{});saveState();});
  loopBtn.addEventListener('click',e=>{
    e.stopPropagation();isLooping=!isLooping;audio.loop=isLooping;
    loopBtn.style.color=isLooping?'#8a6a50':'#c0b0a0';saveState();
  });
  volSlider.addEventListener('input',()=>{audio.volume=parseFloat(volSlider.value);saveState();});

  pill.addEventListener('click',()=>{isOpen=!isOpen;panel.classList.toggle('open',isOpen);});
  document.addEventListener('click',e=>{if(!wrap.contains(e.target)){isOpen=false;panel.classList.remove('open');}});

  ['pagehide','beforeunload'].forEach(ev=>window.addEventListener(ev,()=>{
    try{localStorage.setItem(STORE_KEY,JSON.stringify({time:audio.currentTime,volume:audio.volume,looping:isLooping,playing:!audio.paused}));}catch(e){}
  }));

  window.addEventListener('load',()=>{
    if(!wasPlaying)return;
    audio.muted=true;
    audio.volume=savedVolume;
    audio.play().then(()=>{audio.muted=false;}).catch(()=>{
      audio.muted=false;
      const unlock=()=>{
        audio.play().catch(()=>{});
        ['click','keydown','touchstart','scroll'].forEach(ev=>document.removeEventListener(ev,unlock));
      };
      ['click','keydown','touchstart','scroll'].forEach(ev=>document.addEventListener(ev,unlock,{once:true}));
    });
  });
})();
