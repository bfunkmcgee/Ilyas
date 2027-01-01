// ===== UNDER THE CITY ON THE PAGE START (since V105) =====
// What the scenes of sk_under.js leave in the world, drawn where the painters do not: the goblin at the brakes (a drawn goblin: the
// game poses it, the page draws it as the fight's own are drawn, at its depth, in front of the car's near side; the trolley's crew are
// drawn by the tunnel's painter, behind the car's tail), the trolley's stolen lamp and the car's tail lamp as lights, and the scenes'
// own sounds. Nothing here writes what the game reads (the drawfree suite).

// ---------- the drawn goblins ----------
function underCrew(){const out=[];if(S.arenaKey!=='tunnel')return out;const B=S.brakeCut;if(B&&B.g&&!B.g.hidden)out.push(B.g);return out;}
// (and in the deep station, the wreck's pieces thrown out in front of the engine: the station painter's wreckItem, by its depth)
{const ei=envItems;envItems=function(items){ei(items);for(const g of underCrew())items.push({d:g.dep,underGob:g});
  if(S.arenaKey==='station'&&S.wreck&&!S.classicLook&&typeof EnvLook!=='undefined'&&EnvLook.S.station&&EnvLook.S.station.wreckItem){const it=EnvLook.S.station.wreckItem();items.push({d:it.d,underDraw:it});}};}
{const de=drawEnvItem;drawEnvItem=function(it){
  if(it.underDraw){ctx.save();try{it.underDraw.draw(ctx);}catch(e){}ctx.restore();return true;}
  if(!it.underGob)return de(it);const g=it.underGob;ctx.save();ctx.translate(g.dep*PSX,-g.dep*PSY);try{drawFighter(g);}catch(e){}ctx.restore();return true;};}

// ---------- their light ----------
V11UI.init.push(()=>{if(typeof FXL==='undefined'||!FXL.lights)return;
  FXL.lights.push(add=>{if(S.arenaKey!=='tunnel')return;
    // the stolen crystal swinging from the trolley's frame, a sick green-cyan
    const T=S.trolley;if(T&&T.state!=='gone'){const xf=trolleyXf(T),B=trolleyBeam(T),p=xf(B.pv.x+6,B.pv.y-10);add(p.x,p.y,TROLLEY.dep,'#9cf5c8',.9*T.lamp,260);}
    // the car's red tail lamp, over the line behind it
    add(LINE_REAR+4,GB-16,4,'#ff3a2a',.5,200);});});

// ---------- their sounds ----------
// the trolley's beam squealing on its pivot and its wheels clanking at the rail joints; a timber of the trestle going; the water taking
// it; the hollow of the cistern; the brake cable parting; the crash at the end of the line (with the recordings it can borrow)
V11UI.init.push(()=>{const snd=S.hooks.sound;
  const held=(D,type,f0,f1,q,vol,att,rel,delay)=>{const a=AC,t0=a.currentTime+(delay||0),s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=noiseBuf;s.loop=true;fl.type=type;fl.Q.value=q;
    fl.frequency.setValueAtTime(f0,t0);fl.frequency.exponentialRampToValueAtTime(f1,t0+D);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+D*att);
    g.gain.setValueAtTime(vol,t0+D*(1-rel));g.gain.exponentialRampToValueAtTime(.0001,t0+D);s.connect(fl);fl.connect(g);g.connect(master);s.start(t0);s.stop(t0+D+.05);};
  const later=(ms,fn)=>setTimeout(()=>{try{fn();}catch(e){}},ms);
  const OWN=new Set(['trolley','trolley_crash','timber','splash','cistern','cable_snap','hose','crash_train','rail_fast']);
  S.hooks.sound=(k,v,c)=>{
    if(!OWN.has(k)){snd(k,v,c);return;}
    // (a moment a recording carries goes back up through the whole hook, so the recordings hear it: sk_sfxui.js)
    const rec=S.hooks.sound;
    if(k==='trolley_crash'){rec('clang',1.2,{s:'pit_steel'});rec('plaster',1.2,{s:'pit_wood_break',delay:.06});rec('rattle',.9,{s:'debris_rattle',delay:.2});return;}
    if(k==='crash_train'){rec('crit',30,{s:'bike_into_apc'});rec('clang',1.6,{s:'pit_steel',delay:.05});rec('plaster',1.4,{s:'pit_wood_break',delay:.12});return;}
    if(k==='timber'&&uiRand()<.5){rec('plaster',v,{s:'pit_wood_break',g:.7});return;}
    if(!S.soundOn||typeof AC==='undefined'||!AC||AC.state!=='running')return;
    try{
      if(k==='trolley'){for(let i=0;i<14;i++){later(i*230,()=>{tone(.09,'triangle',1700+uiRand()*140,1180,.05);});if(i%2===0)later(i*230+90,()=>{nz(.05,'bandpass',900,600,3,.22);tone(.06,'square',220,160,.04);});}}
      else if(k==='timber'){nz(.09,'bandpass',1400,500,1.4,.4*v);later(30,()=>nz(.16,'lowpass',600,140,.8,.3*v));}
      else if(k==='splash'){held(1.1,'lowpass',1800,300,.6,.32*v,.08,.7);later(40,()=>held(.7,'bandpass',3200,1600,1.2,.12*v,.1,.6));}
      else if(k==='cistern'){tone(1.8,'sine',62,48,.25);held(3.2,'bandpass',420,260,3,.08,.3,.6);for(let i=0;i<4;i++)later(500+i*640+uiRand()*200,()=>tone(.12,'sine',1900+uiRand()*500,1500,.05));}
      else if(k==='cable_snap'){tone(.5,'sawtooth',520,70,.18);nz(.12,'highpass',3000,1800,1,.3);later(60,()=>tone(.32,'triangle',260,90,.1));}
      // (the air going out of the cut hose: a shriek that falls away)
      else if(k==='hose'){held(1.3,'highpass',6200,2400,.9,.3,.04,.75);held(1.1,'bandpass',2800,1500,4,.1,.05,.7);}
      else if(k==='rail_fast'){held(2.4,'bandpass',300,900,.9,.2,.6,.2);}
    }catch(e){}};});
// ---------- filmed in the round ----------
// While a shot is up (UFILM, sk_story.js) and the page has its 3D (spike/three/reel.js), the page's own drawing runs inside an empty clip, as
// it does under the fall's (sk_fallcutui.js), and the shot's picture is put down in its place, under the story's bars and words.
const UnderFilm=(()=>{let CLIP=null;
  // (alone: the cradle's scene is over and its climb about to begin, with a breath between them that is no scene's)
  const up=()=>!!UFILM.view&&(!!S.cut||UFILM.view.name==='alone')&&['sundown','highway','roadblock','vargo','platform','line','deep','lobby','gondola','officeback','roof','ball','duet'].includes(S.story&&S.story.key)&&typeof THREED!=='undefined'&&!!THREED.reel&&THREED.on&&!THREED.err&&!THREED.lost&&!S.classicLook;
  // (the clip is taken off the canvas it was put on: under the sheets, spike/layers/layers.js, a frame starts on one and ends on another)
  function unclip(){if(!CLIP)return;const c=CLIP;CLIP=null;c.restore();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';}
  // (a film that ends on the page's own view gives way to the page itself: over the last of it, `sit` seconds, the page is drawn as ever and what is
  // left of the film is laid over it, thinner and thinner)
  let MIX=0,LAID=null;const sitting=()=>{const V=UFILM.view;return V&&V.sit?clamp((S.t-DT+Math.min(acc,DT)-(V.t0+V.dur-V.sit)+DT)/(V.sit-.05),0,1):0;};
  function laid(){const w=cv.width,h=cv.height,y0=Math.floor(h*.105*(typeof ST_LB==='number'?clamp(ST_LB,0,1):1)),k=sstep(MIX);if(!LAID)LAID=document.createElement('canvas');if(LAID.width!==w||LAID.height!==h){LAID.width=w;LAID.height=h;}const c=LAID.getContext('2d'),was=ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);
    let at=null;ctx=c;try{at=THREED.reel(c,UFILM.view,{w,y0,vh:h-2*y0});c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';if(at&&typeof EnvLook!=='undefined'&&EnvLook.finish)EnvLook.finish(Object.assign({glow:at.glow,streak:at.glow*.6,streakCol:at.col||'#8fe0d8',edges:0},at.finish));}finally{ctx=was;}
    if(!at)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1-k;ctx.globalCompositeOperation='source-over';ctx.drawImage(LAID,0,0);ctx.restore();}
  V11UI.screen.unshift(()=>{if(MIX>0){if(MIX<1&&up())laid();return;}const on=CLIP;unclip();if(!on||!up())return;THREED.reel.now=false;ctx.save();ctx.setTransform(1,0,0,1,0,0);
    try{const w=cv.width,h=cv.height,y0=Math.floor(h*.105*(typeof ST_LB==='number'?clamp(ST_LB,0,1):1)),at=THREED.reel(ctx,UFILM.view,{w,y0,vh:h-2*y0});ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
      if(at&&typeof EnvLook!=='undefined'&&EnvLook.finish)EnvLook.finish(Object.assign({glow:at.glow,streak:at.glow*.6,streakCol:at.col||'#8fe0d8',edges:0},at.finish));}finally{ctx.restore();}});
  // (the ride at sundown is mostly sky, and the lobby is black stone: the view's own dark corners, spike/phaser/host.js, are drawn back while
  // either is up)
  const corners=on=>{if(typeof PHOST!=='undefined'&&PHOST)PHOST.corners=typeof on==='number'?on:on?.2:1;};   /* global PHOST */
  const r0=render;render=function(){const film=up();corners(film&&S.arenaKey==='roof'?THREED.reel.corners():film&&S.arenaKey==='highway'&&S.slowR&&S.slowR.round?lerp(.2,1,sstep(clamp((S.slowR.t-S.slowR.t0-S.slowR.swap-.5)/1.1,0,1))):film&&UFILM.view.name!=='home'&&(S.arenaKey==='outskirts'||S.room==='lobby'||S.arenaKey==='gondola'||S.arenaKey==='roadblock'||S.arenaKey==='highway'||S.arenaKey==='street'));   // (home: the page's own view of the place)
   MIX=film?sitting():0;if(!film||MIX>0)return r0();   // eslint-disable-line no-global-assign
    CLIP=ctx;ctx.save();ctx.beginPath();ctx.rect(0,0,0,0);ctx.clip();THREED.reel.now=true;try{r0();}finally{THREED.reel.now=false;unclip();}};
  // (a film that hands over to a fight, 'home': the fight's panels come up out of nothing over the picture it ends on, sk_css_hud.css)
  let home=-1e9;V11UI.tick.push(()=>{const wr=typeof document!=='undefined'&&document.getElementById('wrap');if(!wr||!wr.dataset)return;if(UFILM.view&&UFILM.view.name==='home')home=S.t;
    const on=S.t>=home&&S.t-home<1.5;if(on!==(wr.dataset.home==='1')){if(on)wr.dataset.home='1';else delete wr.dataset.home;}});
  // (covers: is the film all there is to see? not once the page is coming up through it: what moves in the page's pictures, envx/env_motion.js, moves by then)
  return{up,covers:()=>up()&&!(MIX>0)};})();
// ===== UNDER THE CITY ON THE PAGE END =====
