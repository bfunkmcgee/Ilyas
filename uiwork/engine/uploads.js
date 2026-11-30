// What the page sends to the GPU each frame, and how much of it is the same picture again.
// usage: node uiwork/engine/uploads.js <page.html> [frames]     (env SCN: the states, comma apart; OUT: a file for the JSON)
// A state is a place and a moment, as the look review names them (lab:<ground>, <stage>:<moment>), or 'title' (the page as it
// opens); '@wait' after it holds the fight at the player's turn (the game waiting for a tap) before the frames are counted.
// The page is opened as it is published (Phaser's view, the sheets, the lamps), with the fake clock and the checks' dice. Every
// upload of a canvas as a texture (Phaser's TextureSource.update) is counted by its texture's name, with its size, and the
// canvas's pixels are read back and hashed: an upload whose pixels are those of the upload before it under the same name is "the
// same again". A sheet that is the same again in a state could be left on the GPU there, if the page can know it without reading
// the pixels (reading them back costs more than sending them).
// Slow under a software GL (about a second a frame): 40 frames a state by default.
const {chromium}=require('playwright');const fs=require('fs');
const L=require('../look/places.js');
const PAGE=require('path').resolve(process.argv[2]||'ragdoll-skirmish-lab.html'),N=+(process.argv[3]||40);
const SCN=(process.env.SCN||'title,lab:street,lab:street@wait,dining:f5,dining:f5@wait,office:f4@wait,yard1:t12,toll:f4@wait').split(',');
(async()=>{const b=await chromium.launch({executablePath:L.chromiumPath(),args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const all={};
  for(const sc of SCN){
    const p=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
    await p.addInitScript(()=>{window.__rafs=[];window.requestAnimationFrame=cb=>{window.__rafs.push(cb);return window.__rafs.length;};});
    await p.goto('file://'+PAGE+'?lab&layers=1',{waitUntil:'load'});await p.waitForTimeout(1200);
    await p.evaluate(L.pageSetup);
    await p.evaluate(()=>{
      // (every frame callback while drawing, the game's own alone on the fast-forward: Phaser's frame is a second long here)
      window.step=k=>{for(let i=0;i<k;i++){window.__now+=16.7;const Q=window.__rafs;window.__rafs=[];const fast=window.render!==window.R0;
        for(const f of Q){if(fast&&f.name!=='frame'){window.__rafs.push(f);continue;}try{f(window.__now);}catch(e){window.__err=String(e&&e.stack||e).slice(0,300);}}}};});
    const [where,wait]=sc.split('@'),[kind,arg]=where.split(':');
    if(kind==='title')await p.evaluate(()=>{drawing(false);step(240);drawing(true);step(4);});
    else{await p.evaluate(()=>{try{storyMenu(false);document.body.classList.remove('story');}catch(e){}});
      if(kind==='lab')await p.evaluate(g=>{S.arenaKey=g;S.backroom=false;S.deep=false;S.introOn=false;S.cfg.n=2;S.cfg.crew=false;S.cfg.ally.on=true;S.auto=true;S.allyAuto=true;S.F=[];rosterBuild();restart();
        drawing(false);let n=0,t0=null;while(n<9000){step(1);n++;if(S.game.phase==='exchange'&&S.game.ex){if(t0==null)t0=S.t;if(S.t>t0+2)break;}}drawing(true);step(4);},arg);
      else{await p.evaluate(L.stageStart,[kind,false]);await p.evaluate(m=>{const k=m[0],T=+m.slice(1),key=window.__key;let n=0,tf=null;
        const inFight=()=>S.story&&S.story.step==='fight'&&(S.game.phase==='input'||S.game.phase==='exchange');
        while(S.story&&S.story.key===key&&n<12000){if(k==='f'){if(tf==null&&inFight())tf=S.t;if(tf!=null&&S.t>=tf+T)break;}else if(S.t>=window.__t0+T)break;step(1);n++;}drawing(true);step(4);},arg);}
      if(wait)await p.evaluate(()=>{drawing(false);S.auto=false;S.allyAuto=false;S.storyAuto=false;let n=0;while(n<6000&&!(S.game.phase==='input'&&!S.game.ex&&!S.opening)){step(1);n++;}step(360);drawing(true);step(4);});}
    const r=await p.evaluate(N=>{const U={},FR=[];let cur=null;
      const hash=c=>{try{const g=c.getContext('2d');if(!g)return null;const d=new Uint32Array(g.getImageData(0,0,c.width,c.height).data.buffer);let h=2166136261|0,k=0x9E3779B1|0;
        for(let i=0;i<d.length;i++){h=Math.imul(h^d[i],16777619);k=Math.imul(k+d[i]|0,0x85EBCA6B)^(k>>>13);}return(h>>>0).toString(36)+'.'+(k>>>0).toString(36);}catch(e){return null;}};
      const TS=Phaser.Textures.TextureSource.prototype,u=TS.update;
      TS.update=function(){const c=this.source||this.image,T=this.texture,data=!!(T&&T.dataSource&&T.dataSource.indexOf(this)>=0),key=(T&&T.key||'?')+(data?' (normals)':'');
        const e=U[key]||(U[key]={n:0,same:0,w:c&&c.width,h:c&&c.height,last:null}),h=c&&c.getContext?hash(c):null;
        e.n++;if(h!=null&&h===e.last){e.same++;if(cur)cur.same++;}e.last=h;if(cur){cur.n++;cur.px+=(c&&c.width||0)*(c&&c.height||0);}return u.apply(this,arguments);};
      // (the two masks of the soft focus: a mask that is clear all over shows nothing of its blurred copy of the plate)
      const clear=c=>{try{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=4)if(d[i])return 0;return 1;}catch(e){return 0;}},MK=[0,0];
      for(let i=0;i<N;i++){cur={n:0,same:0,px:0};step(1);FR.push(cur);if(window.LayerTest&&LayerTest.sheets){const SH=LayerTest.sheets();MK[0]+=clear(SH.mask1);MK[1]+=clear(SH.mask2);}}
      TS.update=u;for(const k in U)delete U[k].last;
      const info=window.LayerTest&&LayerTest.info?LayerTest.info():null;
      return{U,masksClear:MK,frames:FR.length,ups:FR.reduce((a,f)=>a+f.n,0),px:FR.reduce((a,f)=>a+f.px,0),still:FR.filter(f=>f.n&&f.same===f.n).length,phase:S.game&&S.game.phase,env:typeof envKey==='function'?envKey():null,
        live:info&&info.live,why:info&&info.why,focus:info&&info.focus,parallax:info&&info.parallax,ground:info&&info.ground,err:window.__err||null};},N);
    r.errs=errs.slice(0,3);all[sc]=r;
    console.log('\n'+sc+'  ('+(r.env||'')+', '+r.phase+(r.live?'':', the sheets off: '+r.why)+(r.focus?', focus':'')+(r.parallax?', far bands':'')+(r.ground?', lit ground':'')+')  '
      +(r.ups/r.frames).toFixed(1)+' uploads a frame, '+(r.px/r.frames/1e6).toFixed(2)+' MP; every upload the same again in '+r.still+' of '+r.frames+' frames'+(r.err?'  ERR '+r.err:'')+(errs.length?'  page errors '+errs.length:''));
    if(r.focus)console.log('  the light blur\'s mask clear in '+r.masksClear[0]+' frames, the heavy blur\'s in '+r.masksClear[1]);
    for(const k of Object.keys(r.U).sort()){const e=r.U[k];console.log('  '+k.padEnd(20)+String(e.w+'x'+e.h).padEnd(10)+String(e.n).padStart(4)+' sent, '+String(e.same).padStart(4)+' the same again');}
    await p.context().close();}
  if(process.env.OUT)fs.writeFileSync(process.env.OUT,JSON.stringify(all));
  await b.close();})();
