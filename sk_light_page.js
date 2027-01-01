// The light and the effects (sk_lightui.js) in the real page (Playwright, a fake clock): the setting (Full by default, Lite and Off in the
// menu, kept for the next visit, the vignette following it), the game never touched by them (the same fight to the last joint with the
// effects on or off), each fighter drawn once a frame into his own sprite and set down exactly where he was drawn before, the shadows the
// lamps throw, the reflections on a wet street, a man struck going white, a blow's light on the floor, Lite without sprites, every ground
// and room drawn without an error, Lamplight Street on its pictures and without them, and a device that cannot keep up moved down to Lite on its own (and not when the player chose).
// usage: node sk_light_page.js   (needs test_page.html from build.py; PAGE=... for another build). Ends with "errors 0 []".
// Every check here is about the picture, so this suite draws every frame (the others draw one in eight; see GUIDE.md).
const SK_T0=Date.now();
const {chromium}=require('playwright');
const PAGE=process.env.PAGE||'test_page.html';
(async()=>{
const b=await chromium.launch({executablePath:process.env.SK_CHROMIUM||(require('fs').existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined)}),errs=[],rep=[];
const expect=(label,cond,info)=>{rep.push((cond?'ok   ':'FAIL ')+label+(process.env.SK_TIMING?' ['+((Date.now()-SK_T0)/1000).toFixed(1)+'s]':'')+(info?'  '+info:''));if(!cond)errs.push(label+(info?' ('+info+')':''));};
async function open(w,h,o={}){const ctx=await b.newContext({viewport:{width:w||1300,height:h||860},deviceScaleFactor:1,...o}),p=await ctx.newPage();
  p.on('pageerror',e=>errs.push('page: '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_|net::/.test(m.text()))errs.push('console: '+m.text());});
  await p.addInitScript(e=>{window.requestAnimationFrame=cb=>{window.__raf=cb;return 1;};if(e)window.__drawEvery=e;},+process.env.SK_DRAW_EVERY||0);
  await p.goto('file://'+process.cwd()+'/'+PAGE);await p.waitForTimeout(250);
  await p.evaluate(()=>{S.soundOn=false;window.__now=performance.now()+1000;window.step=(k,o)=>{const ev=(o&&o.every)||window.__drawEvery||1;for(let i=0;i<k;i++){window.__now+=16.7;const f=window.__raf;window.__raf=null;if(!f)continue;if(ev===1||(window.__fc=(window.__fc||0)+1)%ev===0)f(window.__now);else{const R=window.render;window.render=()=>{};try{f(window.__now);}finally{window.render=R;}}}};window.__drawEvery=window.__drawEvery||1;window.drawAll=fn=>{const e=window.__drawEvery;window.__drawEvery=1;try{return fn();}finally{window.__drawEvery=e;}};
    window.seed=s=>{let a=s;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;};
    window.fight=o=>{seed(o.seed||11);const room=['dining','kitchen','lobby','office'].includes(o.arena);S.arenaKey=room?'restaurant':(o.arena||'street');S.backroom=false;S.deep=false;
      S.introOn=false;S.cfg.n=o.n||1;S.cfg.crew=false;S.cfg.ally.on=!!o.ally;S.auto=!!o.auto;S.allyAuto=!!o.auto;S.F=[];rosterBuild();restart();};
    window.put=(f,x,z,fa)=>{f.station=x;f.lane=z;f.dep=z;f.stepDep=z;f.vdep=0;f.facing=fa;f.build();};
    // two men standing still, placed by hand, and the frame settled
    window.pose=(arena,kx,kz,ex,ez)=>{fight({arena});const K=S.F[0],V=S.F[1];put(K,kx,kz,ex>kx?1:-1);put(V,ex,ez,ex>kx?-1:1);
      const g=S.game;g.phase='input';g.active=0;g.aiAt=null;S.opening=null;g.ex=null;step(60);};
    window.px=(x0,y0,w,h)=>Array.from(document.getElementById('cv').getContext('2d').getImageData(x0,y0,w,h).data);
    window.lum=(x0,y0,w,h)=>{const d=px(x0,y0,w,h);let s=0;for(let i=0;i<d.length;i+=4)s+=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];return s/(d.length/4);};
    // where a fighter's feet are on the canvas, and his height there
    window.feet=f=>{const s=cv.width/cam.viewW,L=cam.x-cam.viewW/2,T=camTop(),x=(f.p[FTF].x+f.p[FTB].x)/2;return{x:(prjX(x,f.dep)-L)*s,y:(prjY(f.gr(x),f.dep)-T)*s,h:(f.gr(x)-f.p[HEAD].y)*s,s};};});
  return p;}
const ev=(p,f,a)=>p.evaluate(f,a);

// ---- the setting
{const p=await open();
  const r=await ev(p,()=>{const seg=document.getElementById('fxSeg');return{q:FXL.q,on:FXL.on(),full:FXL.full(),fx:document.getElementById('wrap').dataset.fx,
    btns:seg?[...seg.querySelectorAll('button')].map(b=>b.textContent+':'+b.getAttribute('aria-pressed')).join(' '):null,inArena:!!document.querySelector('.b-arena #fxSeg'),
    vig:getComputedStyle(document.querySelector('.stage'),'::before').backgroundImage.slice(0,15)};});
  expect('the effects are Full in a new browser, set in the menu\'s Arena panel (Off, Lite, Full), the vignette over the stage',
    r.q==='full'&&r.on&&r.full&&r.fx==='full'&&r.btns==='Off:false Lite:false Full:true'&&r.inArena&&/gradient/.test(r.vig),JSON.stringify(r));
  const r2=await ev(p,()=>{document.querySelector('#fxSeg [data-fx="lite"]').click();const a={q:FXL.q,fx:document.getElementById('wrap').dataset.fx,ls:localStorage.getItem('sk_fx'),user:FXL.user};
    document.querySelector('#fxSeg [data-fx="off"]').click();const vg=getComputedStyle(document.querySelector('.stage'),'::before').backgroundImage;
    return{a,q:FXL.q,on:FXL.on(),vg,pressed:document.querySelector('#fxSeg [data-fx="off"]').getAttribute('aria-pressed')};});
  expect('Lite and Off are chosen from the menu and kept; with Off the effects and the vignette are gone',
    r2.a.q==='lite'&&r2.a.fx==='lite'&&r2.a.ls==='lite'&&r2.a.user&&r2.q==='off'&&!r2.on&&r2.vg==='none'&&r2.pressed==='true',JSON.stringify(r2));
  await p.reload();await p.waitForTimeout(250);
  const r3=await ev(p,()=>({q:FXL.q,fx:document.getElementById('wrap').dataset.fx}));
  expect('the choice is there on the next visit',r3.q==='off'&&r3.fx==='off',JSON.stringify(r3));
  await ev(p,()=>{localStorage.removeItem('sk_fx');});await p.context().close();}

// ---- the game is never touched: the same fight, frame for frame, with the effects on and off
{const st=async q=>{const p=await open();const r=await ev(p,q=>{FXL.set(q);fight({arena:'street',n:2,ally:true,auto:true,seed:7});S.introOn=false;step(1500);
    return{h:S.F.map(f=>[f.hp,Math.round(f.station*100),Math.round(f.dep*100),f.p.map(q=>Math.round(q.x*10)+','+Math.round(q.y*10)).join(';')].join('|')).join('#'),t:S.t.toFixed(4),turn:S.game.turn,log:S.log?S.log.length:0};},q);
    await p.context().close();return r;};
  const a=await st('full'),o=await st('off');
  expect('the same seeded fight, 1500 frames, comes out the same with the effects Full and Off (every joint, hit point and turn)',a.h===o.h&&a.t===o.t&&a.turn===o.turn,JSON.stringify({t:[a.t,o.t],turn:[a.turn,o.turn],same:a.h===o.h}));}

// ---- each fighter drawn once a frame, into his own sprite, set down where he was drawn before
{const p=await open();
  const r=await ev(p,()=>{pose('street',360,90,470,90);let n=0;const _k=KaelLook.draw;KaelLook.draw=function(c,F,o){n++;return _k.call(this,c,F,o);};step(20);KaelLook.draw=_k;
    const K=S.F[0],R=FXL.sprite(K),V=FXL.sprite(S.F[1]);
    // the frame with only the sprites (no light on them, no shadows cast, no reflections, no air, and none of the finish over the
    // frame: the camera's pass, since V79 in every place) against the frame without the effects
    Object.assign(FXL.skip,{lit:true,refl:true,cast:true,floor:true,air:true,fx:true});const fin=window.sceneFinish;window.sceneFinish=()=>{};
    try{render();}finally{window.sceneFinish=fin;}const box=[R.x,R.y,R.w,Math.round(R.h*.62)],A=px(...box);
    FXL.set('off');render();const B=px(...box);FXL.set('full');for(const k in FXL.skip)FXL.skip[k]=false;
    let big=0,sum=0;for(let i=0;i<A.length;i+=4){const d=Math.max(Math.abs(A[i]-B[i]),Math.abs(A[i+1]-B[i+1]),Math.abs(A[i+2]-B[i+2]));sum+=d;if(d>24)big++;}
    return{calls:n,sprite:!!R&&!!V,box,mean:+(sum/(A.length/4)).toFixed(3),bigShare:+(big/(A.length/4)).toFixed(4)};});
  expect('each frame draws Kael through his look once, into a sprite of his own (his enemy too)',r.calls===20&&r.sprite,JSON.stringify(r));
  expect('set down from the sprite, his picture is the one drawn straight onto the canvas (all but the edges of his glows)',r.mean<1.2&&r.bigShare<.01,JSON.stringify(r));
  await p.context().close();}

// ---- the shadows the lamps throw, the reflections on the wet street
{const p=await open();
  const r=await ev(p,()=>{pose('dining',300,80,430,62);const V=S.F[1],D=FXL.dbg(),sv=D.sprites.find(s=>s.i===V.idx);const sh=sv&&sv.sh[0],F=feet(V);
    // the middle of the main shadow: halfway up him, laid out along the floor
    const mx=Math.round(F.x+sh.vx*F.h*.4),my=Math.round(F.y+sh.vy*F.h*.4+sh.ay*0),box=[mx-8,my-6,16,12];
    const full=lum(...box);FXL.set('lite');render();const lite=lum(...box);FXL.set('full');render();
    return{casters:D.casters.length,sh,box,full:+full.toFixed(1),lite:+lite.toFixed(1)};});
  expect('in the dining room each lit lamp near a man throws his shadow: the floor where it falls is darker than without it',
    r.casters>=6&&r.sh&&r.sh.a>.2&&r.full<r.lite*.9,JSON.stringify(r));
  // (the knees and hips: further down, the world's foot fades out into the dark under the floor)
  const w=await ev(p,()=>{pose('street',360,110,520,110);const K=S.F[0],F=feet(K),hy=Math.round(F.y+(F.y-(prjY(K.p[PEL].y,K.dep)-camTop())*F.s));
    Object.assign(FXL.skip,{air:true});render();const box=[Math.round(F.x)-30,hy-24,60,40],full=px(...box);FXL.set('lite');render();const lite=px(...box);FXL.set('full');FXL.skip.air=false;
    let d=0;for(let i=0;i<full.length;i++)d+=Math.abs(full[i]-lite[i]);return{box,diff:+(d/full.length).toFixed(2),wet:FXL.dbg().cfg.wet};});
  expect('on the wet street a man\'s reflection hangs from his feet: his hips show as far below the flags as they stand above them',w.wet>=.3&&w.diff>2,JSON.stringify(w));
  await p.context().close();}

// ---- a man struck is lit for a moment from where the blow landed (his chest here: no flash of the game's), the light falling away
// across him so his feet keep their dark (since V82: he was filled white); a blow's light falls on the floor and on the men by it
{const p=await open();
  const r=await ev(p,()=>{pose('street',360,90,470,90);const V=S.F[1],R0=FXL.sprite(V);const box=()=>{const R=FXL.sprite(V);return[R.x+Math.round(R.w*.3),R.y+Math.round(R.h*.2),Math.round(R.w*.4),Math.round(R.h*.4)];};
    const foot=()=>{const q=feet(V);return[Math.round(q.x)-10,Math.round(q.y)-16,20,12];};
    render();const b0=lum(...box()),k0=lum(...foot());V.hp-=12;render();const b1=lum(...box()),k1=lum(...foot());const f1=FXL.sprite(V)?1:0;
    // and after it, back to himself
    step(30);const b2=lum(...box());
    // a flash of the game's at the floor between them
    const F=feet(V),gx=(S.F[0].p[CHE].x+V.p[CHE].x)/2,fy=V.gr(gx);
    const fl0=lum(Math.round(F.x)-120,Math.round(F.y)-6,100,14);S.flashes.push({x:gx,y:fy-60,d:90,r:48,color:'#fff1c9',age:0,life:.24});render();
    const lights=FXL.dbg().lights,fl1=lum(Math.round(F.x)-120,Math.round(F.y)-6,100,14);S.flashes.length=0;
    return{b0:+b0.toFixed(1),b1:+b1.toFixed(1),b2:+b2.toFixed(1),k0:+k0.toFixed(1),k1:+k1.toFixed(1),f1,lights,fl0:+fl0.toFixed(1),fl1:+fl1.toFixed(1)};});
  expect('struck (his hit points drop), a man is lit for an instant from where the blow landed, his feet keeping their dark, and then is himself again',
    r.b1>r.b0+18&&r.k1-r.k0<(r.b1-r.b0)*.5&&Math.abs(r.b2-r.b0)<6,JSON.stringify(r));
  expect('the flash of a blow is a light: it throws a pool on the floor round it',r.lights>=1&&r.fl1>r.fl0+4,JSON.stringify(r));
  await p.context().close();}

// ---- Lite: no sprites; every ground and room draws without an error in each setting
{const p=await open();
  const r=await ev(p,()=>{const out={};for(const q of ['lite','full','off']){FXL.set(q);
      for(const a of ['street','field','hill','ledge','wall','dining']){fight({arena:a,n:2,ally:true,auto:true,seed:5});step(90);out[q+':'+a]=S.F.filter(f=>FXL.sprite(f)).length;}}
    return out;});
  expect('Lite and Off draw no sprites; Full draws one for each man on the ground (every ground and room drawn in all three)',
    Object.entries(r).every(([k,n])=>k.startsWith('full')?n>=3:n===0),JSON.stringify(r));
  await p.context().close();}

// ---- the Avenue's street is its rendered pictures (spike/avenue), the painted one where they are not wanted or cannot be read, and the
// ---- same ride on either
{const st=async(q,bad)=>{const p=await open(412,714);if(bad)await p.addInitScript(()=>{let v;Object.defineProperty(window,'AVENUE_PICS',{get:()=>v,set:x=>{x.img.mid='data:image/webp;base64,AAAA';v=x;}});});
    if(q||bad){await p.goto('file://'+process.cwd()+'/'+PAGE+q);await p.waitForTimeout(250);}
    const r=await ev(p,async()=>{await AVENUE.loading;S.soundOn=false;let n=window.__now||performance.now()+1000;performance.now=()=>n;let a=7;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seedNext=41;SimDice.own=true;S.storyAuto=true;S.auto=true;storyGo('chase');
      const R=window.render;for(let i=0;i<1200;i++){n+=16.7;const f=window.__raf;window.__raf=null;window.render=i%60===59?R:()=>{};if(f)f(n);window.render=R;}
      return{key:EnvLook.S.chase.key(),err:AVENUE.err,ready:AVENUE.ready,step:S.story.step,t:S.t.toFixed(3),h:S.F.map(f=>[f.hp,Math.round(f.station*100),f.p.map(q=>Math.round(q.x*10)+','+Math.round(q.y*10)).join(';')].join('|')).join('#')};});
    await p.context().close();return r;};
  const a=await st(''),o=await st('?street=painted'),x=await st('',true),say=r=>JSON.stringify({key:r.key,ready:r.ready,err:r.err,step:r.step,t:r.t});
  expect('the Avenue is drawn from its rendered pictures once they are read; ?street=painted keeps to the painted street, and so does a page one of whose pictures cannot be read',
    a.key==='rendered'&&a.ready&&!a.err&&o.key===''&&x.key===''&&!x.ready&&/mid/.test(x.err||''),[a,o,x].map(say).join(' '));
  expect('the same ride, frame for frame, on the rendered street and the painted one (every joint and hit point)',a.h===o.h&&a.t===o.t&&a.h===x.h&&a.step==='fight',[a,o,x].map(say).join(' '));}

// ---- Lamplight Street is his pictures (envx/art_street.js), the painted one where one of them cannot be read; the same fight on either;
// ---- and the Lantern's windows hold no blaze after the grenade, only once the house goes up (his word, 28 December 2026)
{const st=async bad=>{const p=await open(1300,860);
    // (the dice and the clock fixed from before the page opens: what it threw as it loaded told in a fight a minute on. The page asks for the
    // pictures a second after it opens, or as the street is first painted: held back, and one of them spoilt)
    await p.addInitScript(bad=>{let q=5;Math.random=()=>{q=(q*1103515245+12345)&0x7fffffff;return q/0x7fffffff;};Date.now=()=>1.7e12;const T=window.setTimeout;if(bad)window.setTimeout=(f,ms,...o)=>T(f,ms===1000?9e5:ms,...o);},!!bad);
    await p.goto('file://'+process.cwd()+'/'+PAGE);
    if(bad){await ev(p,()=>{EnvLook.ART.street.src.burnt='data:image/webp;base64,AAAA';EnvLook.S.street.key();});await p.waitForTimeout(3000);}
    else await p.waitForFunction(()=>EnvLook.S.street.burns(),null,{timeout:30000,polling:100}).catch(()=>{});
    const r=await ev(p,bad=>{S.soundOn=false;let n=1e6;performance.now=()=>n;let a=7;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seedNext=41;SimDice.own=true;S.storyAuto=true;S.auto=true;storyGo('vargo');
      const R=window.render,go=k=>{for(let i=0;i<k;i++){n+=16.7;const f=window.__raf;window.__raf=null;window.render=i%60===59||i>k-3?R:()=>{};if(f)f(n);window.render=R;}};for(let i=0;i<100&&S.story.step!=='fight';i++)go(60);go(900);
      const out={key:EnvLook.S.street.key(),step:S.story.step,t:S.t.toFixed(3),h:S.F.map(f=>[f.hp,Math.round(f.station*100),f.p.map(q=>Math.round(q.x*10)+','+Math.round(q.y*10)).join(';')].join('|')).join('#')};
      // how much of the two windows is flame (bright, and orange or yellow), in hundredths: as the house stands, after the grenade, on fire
      const fire=()=>{const s=cv.width/cam.viewW,L=cam.x-cam.viewW/2,T=camTop(),g=cv.getContext('2d');let hot=0,all=0;for(const o of bistroOpenings().filter(o=>o.kind==='win')){const x=Math.round((prjX(o.x,o.dep)-o.w*.45-L)*s),y=Math.round((prjY(o.y,o.dep)-62-T)*s),w=Math.round(o.w*.9*s),h=Math.round(58*s);
          const d=g.getImageData(x,y,w,h).data;for(let i=0;i<d.length;i+=4){all++;if(d[i]>205&&d[i+1]>105&&d[i+2]<150)hot++;}}return +(100*hot/all).toFixed(1);};
      if(bad)return out;
      storyQuit();storyMenu(false);S.auto=false;S.arenaKey='street';S.F=[];rosterBuild();restart();go(60);out.whole=fire();S.bistro='blown';S.bistroBlast=S.t-9;go(20);out.blown=fire();out.bkey=EnvLook.S.street.key();S.lanternUp={t0:S.t-3,go:S.t-3};go(20);out.up=fire();return out;},!!bad);
    await p.context().close();return r;};
  const a=await st(),x=await st(true),say=r=>JSON.stringify({...r,h:undefined});
  expect('Lamplight Street is drawn from its pictures once they are read; where one of them cannot be, it stays the painted street',a.key==='street:art:intact'&&x.key==='street:intact',say(a)+' '+say(x));
  expect('the same fight on Lamplight Street, frame for frame, on the pictures and on the painted street (every joint and hit point)',a.h===x.h&&a.t===x.t&&a.step==='fight',say(a)+' '+say(x));
  expect('after the grenade the Lantern\'s windows hold no blaze (as little bright flame as with its lamps lit); once the house goes up they are full of it',a.bkey==='street:art:blown'&&a.blown<=a.whole+4&&a.up>15&&a.up>a.blown+12,say(a));}

// ---- a device that cannot keep up goes down to Lite on its own, unless the player has chosen
{const p=await open();
  const r=await ev(p,()=>{const T=window.SK_TEST;window.SK_TEST=0;FXL.set('full');
    for(let i=0;i<120;i++)FXL.done(6,17);const fast=FXL.q;for(let i=0;i<120;i++)FXL.done(15,34);const slow=FXL.q,note=!document.getElementById('fxNote').hidden;
    FXL.set('full',true);for(let i=0;i<240;i++)FXL.done(15,34);const chosen=FXL.q;window.SK_TEST=T;localStorage.removeItem('sk_fx');return{fast,slow,note,chosen};});
  expect('frames at sixty a second keep Full; slow frames that take long to draw move it to Lite (with a note in the menu); a choice made in the menu stays',
    r.fast==='full'&&r.slow==='lite'&&r.note&&r.chosen==='full',JSON.stringify(r));
  await p.context().close();}

// ---- a place made of pictures (V138, docs/how/picture-places.md): the dining room is drawn in code until its pictures are in, then from
// them, and everything that stands in it has its picture
{const p=await open();
  const r=await ev(p,async()=>{const D=EnvLook.S.dining,A=EnvLook.ART.dining,first=D.key();pose('dining',300,80,430,62);const up0=D.upTile;
    for(let i=0;i<200&&!/:art/.test(D.key());i++)await new Promise(q=>setTimeout(q,50));
    step(3);const k0=D.key(),L=S.lamps.find(l=>l.lit);L.lit=false;const k1=D.key();L.lit=true;
    const want=new Set(['chairl','lantern','lanternd','chain','dtable','dtabler','dtablel','dtableb',...S.props.map(q=>q.type),...S.wares.map(w=>'w_'+w.kind)]);
    for(const w of S.divs){const n={paper:'d_paper_',glass:'d_glass_',booth:'d_booth_'}[w.mat];if(n)want.add(n+'0');}
    return{first,k0,out:k1!==k0,code:up0>0,pics:D.upTile===0,miss:[...want].filter(n=>!A.at[n]),n:want.size,src:Object.keys(A.src).length};});
  expect('the dining room is drawn in code until its pictures are in, and from them after; a lantern going out paints it again; every thing in it has its picture',
    !/:art/.test(r.first)&&/:art/.test(r.k0)&&r.out&&r.code&&r.pics&&!r.miss.length&&r.n>12,JSON.stringify(r));
  await p.context().close();}

// ---- the prologue's other places made of pictures (V144, envx/env_pics.js): each is drawn in code until its pictures are in, and from them
// after; and where one of them cannot be read it stays the drawn place
{const PL=['crops','viaduct','highway','roadblock','kitchen','shaft','station','tunnel','lobby','office','gondola','roof'],get=async bad=>{const p=await open();
    const r=await ev(p,async([PL,bad])=>{const o={},is=k=>/^pics/.test(EnvLook.S[k].key());if(bad)EnvLook.ART[bad].src[Object.keys(EnvLook.ART[bad].src)[0]]='data:image/webp;base64,AAAA';for(const k of PL)o[k]=[is(k)];
      for(const k of PL)EnvLook.picsAsk(k);for(let i=0;i<200&&!PL.every(k=>k===bad||EnvLook.picsReady(k));i++)await new Promise(q=>setTimeout(q,50));
      for(const k of PL)o[k].push(is(k),Object.keys(EnvLook.ART[k].src).length);EnvLook.picsOff(true);o.off=PL.some(is);EnvLook.picsOff(false);return o;},[PL,bad]);await p.context().close();return r;};
  const a=await get(null),x=await get('kitchen');
  expect('each of the prologue\'s other places is drawn in code until its pictures are in, and from them after',PL.every(k=>!a[k][0]&&a[k][1]&&a[k][2]>0)&&!a.off,JSON.stringify(a));
  expect('and one whose picture cannot be read stays the drawn place, and the others do not',!x.kitchen[1]&&PL.every(k=>k==='kitchen'||x[k][1]),JSON.stringify(x));}

// ---- what moves in those pictures (V147, envx/env_motion.js, docs/how/living-places.md): still where no graphics card draws it (here), so
// the check asks for it; then every place that has a map moves from one moment to the next, what stands in it does not, less motion and
// the effects Off hold it still, and the game is the same with it and without
{const go=async(o,force)=>{const p=await open(412,892,o);const r=await ev(p,async force=>{const wait=async f=>{for(let i=0;i<300&&!f();i++)await new Promise(q=>setTimeout(q,50));return f();};
    const out={on:0,maps:0,n:Object.keys(EnvLook.ART.motion.src).length,at:{}},cn=document.createElement('canvas');cn.width=640;cn.height=480;const g=cn.getContext('2d',{willReadFrequently:true}),old=ctx,t0=S.t;
    // a place's layer and what moves over it, drawn alone at a moment, half a pixel a unit
    const shot=(k,t)=>{S.t=t;ctx=g;try{g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,640,480);g.setTransform(.5,0,0,.5,75,45);const L=sceneLayer(k);g.drawImage(L.cv,RC.x0,RC.y0,RC.w,L.lh);EnvLook.motion(k,L);}finally{ctx=old;S.t=t0;}return g.getImageData(0,0,640,480).data;};
    const diff=(a,b,x0,y0,x1,y1)=>{let n=0,s=0;for(let y=Math.round((y0+90)/2);y<(y1+90)/2;y++)for(let x=Math.round((x0+150)/2);x<(x1+150)/2;x++){const i=(y*640+x)*4;s+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);n++;}return+(s/n/3).toFixed(2);};
    // (where it moves, then where it stands: the corn and the farmhouse; the road and the shutters behind it; the wet street and the pawn shop's sign; the
    // tank and the kitchen door; the pans and the red door; the puddles and the tiles between the arches; the clock's light in the marble and the bench;
    // the water and the books; the cloud and the crown's foot)
    const PL=[['crops',[-100,150,300,250],[455,185,560,200]],['roadblock',[-150,335,150,395],[40,226,140,260]],['street',[60,400,440,540],[800,140,900,155]],['dining',[620,80,830,260],[490,215,545,285]],['kitchen',[245,35,380,66],[120,170,180,270]],
      ['station',[240,352,560,440],[380,190,620,280]],['lobby',[420,430,480,510],[-100,262,80,284]],['office',[860,235,950,252],[335,60,440,220]],['roof',[-140,-60,90,150],[210,215,400,240]]];
    if(force)EnvLook.moving('force');for(const [k] of PL)EnvLook.picsAsk&&EnvLook.ART[k]&&k!=='street'&&k!=='dining'&&EnvLook.picsAsk(k);
    if(force)await wait(()=>EnvLook.motionAsk()===out.n);out.maps=force?EnvLook.motionAsk():0;
    for(const [k,m,s] of PL){await wait(()=>/^pics|:art/.test(EnvLook.S[k].key()));const a=shot(k,20),b=shot(k,21.3);out.at[k]=[diff(a,b,...m),diff(a,b,...s)];}
    // (on Lite the moving parts are drawn smaller and laid down larger. The roof's sky goes on up in a picture of its own, moved after the
    // roof itself: no line where it starts, as one was from what the first had left beside the second. How far a row there is from its still self)
    {const t1=S.t;FXL.set('lite');const I=await new Promise(q=>{const i=new Image();i.onload=()=>q(i);i.src=EnvLook.ART.roof.src.top;}),draw=v=>{S.t=20.6;ctx=g;try{g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,640,480);g.setTransform(.589,0,0,.589,60,300);
        if(v){const L=sceneLayer('roof');EnvLook.motion('roof',L);}g.fillRect(-300,-600,1600,1400);g.drawImage(I,0,0,I.width,2,-150,-1400,1280,1009);g.drawImage(I,-150,-392,1280,340);if(v)EnvLook.motionTop(I);}finally{ctx=old;S.t=t1;}
        const d=g.getImageData(0,62,640,11).data,row=[];for(let y=0;y<11;y++){let q=0;for(let x=0;x<640*4;x++)if(x%4<3)q+=d[y*2560+x];row.push(q/1920);}return row;},m=draw(true),n=draw(false);out.line=+Math.max(...m.map((v,i)=>Math.abs(v-n[i]))).toFixed(2);FXL.set('full');}
    // (a film gives its place back still, and the movement comes up out of that: the road as the film goes, a moment on, and two seconds on)
    if(force){const up=UnderFilm.covers,o1=S.t;UnderFilm.covers=()=>true;step(3);const at=S.t;UnderFilm.covers=up;EnvLook.moving(false);const s0=shot('roadblock',at);EnvLook.moving('force');out.film=[.02,.3,2].map(u=>diff(shot('roadblock',at+u),s0,-150,335,150,395));S.t=o1;}
    out.on=EnvLook.moving();FXL.set('off');out.off=EnvLook.moving();FXL.set('full');return out;},force);await p.context().close();return r;};
  const a=await go({},true),x=await go({},false),y=await go({reducedMotion:'reduce'},true),K=Object.keys(a.at);
  expect('each of the nine still places moves in its pictures where it should, and what stands in it stands; the roof\'s sky has no line across it; after a film the movement comes up from nothing',a.on&&a.maps===a.n&&K.length===9&&K.every(k=>a.at[k][0]>.8&&a.at[k][1]<.25)&&a.line<2&&a.film[0]<.4&&a.film[1]<a.film[2]*.5&&a.film[2]>1,JSON.stringify(a));
  expect('they are still with no graphics card to draw them, with less motion asked for, and with the effects Off',!x.on&&!y.on&&!a.off&&K.every(k=>x.at[k][0]===0&&y.at[k][0]===0),JSON.stringify([x,y]));
  const run=async v=>{const p=await open(412,892);const r=await ev(p,async v=>{EnvLook.moving(v);if(v)EnvLook.motionAsk();EnvLook.picsAsk('kitchen');for(let i=0;i<200&&!(EnvLook.picsReady('kitchen')&&(!v||EnvLook.motionAsk()));i++)await new Promise(q=>setTimeout(q,50));
      S.t=100;S.seed=null;fight({arena:'kitchen',n:2,auto:true,seed:19});S.seed=null;step(420,{every:4});return{on:EnvLook.moving(),t:S.t.toFixed(3),turn:S.game.turn,at:S.F.map(q=>q.p.map(z=>z.x.toFixed(3)+','+z.y.toFixed(3)).join(' ')+' '+q.hp).join('|')};},v);await p.context().close();return r;},m=await run('force'),n=await run(false);
  expect('and a fight is the same to the last joint with it and without',m.on&&!n.on&&m.at===n.at&&m.t===n.t,JSON.stringify([m.on,n.on,m.t,n.t,m.turn,n.turn,m.at===n.at]));}

for(const l of rep)console.log(l);
console.log('errors',errs.length,JSON.stringify(errs));
await b.close();})();
