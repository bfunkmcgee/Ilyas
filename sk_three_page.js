// The 3D figures (spike/three, since V128) on the page as it is published: who has one, that they change nothing in the game, and
// what happens when they cannot be had.
//   1. The prologue's fights, the Field to the office, played on auto: nobody on the stage is painted but where the game has no 3D for him
//      (Ilyas on his bike), nothing fails, and the figures of those who have gone are let go.
//   2. Three fights from the same seeds, 3D and painted: the same, to the joint.
//   3. The row in the Options panel: off, everyone is painted; on, 3D again; kept for the next visit.
//   4. The graphics card taken away and given back: painted meanwhile, then 3D. No WebGL at all: painted, the page goes on.
// The pictures come from Chromium's software WebGL, so nothing here is timed.
// usage: node sk_three_page.js    (needs ragdoll-skirmish-lab.html from build.py). Ends with "errors 0 []".
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const PAGE='file://'+path.join(__dirname,process.env.PAGE||'ragdoll-skirmish-lab.html');
const GL=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];
(async()=>{const exe=process.env.SK_CHROMIUM||(fs.existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined),errs=[],rep=[],T0=Date.now();
  const expect=(label,cond,info)=>{rep.push((cond?'ok   ':'FAIL ')+label+(process.env.SK_TIMING?' ['+((Date.now()-T0)/1000).toFixed(0)+'s]':'')+(info?'  '+info:''));if(!cond)errs.push(label+(info?' ('+info+')':''));};
  const J=o=>JSON.stringify(o),part=async(name,fn)=>{try{await fn();}catch(e){expect(name+': the steps ran to their end',false,String(e&&e.message||e).split('\n')[0].slice(0,240));}};
  let b=await chromium.launch({executablePath:exe,args:GL});
  const open=async(q,ctx)=>{const c=ctx||await b.newContext({viewport:{width:412,height:714},deviceScaleFactor:1}),p=await c.newPage(),pe=[];
    p.on('pageerror',e=>pe.push(e.message.slice(0,200)));p.on('console',m=>{if(m.type()==='error'&&!/ERR_|Failed to load|GL Driver|WebGL|THREE/.test(m.text()))pe.push(m.text().slice(0,200));});
    await p.addInitScript(()=>{window.__q=[];window.requestAnimationFrame=f=>{window.__q.push(f);return window.__q.length;};let t=10000;performance.now=()=>t;
      const go=()=>{t+=1000/60;const q=window.__q;window.__q=[];for(const f of q)f(t);};
      // k frames on, one in `every` of them drawn
      window.step=(k,every)=>{const R=window.render;for(let i=0;i<k;i++){window.render=every&&i%every===0?R:()=>{};try{go();}finally{window.render=R;}}};});
    await p.goto(PAGE+'?host=0&layers=0'+(q||''));await p.waitForFunction(()=>{window.step(1,1);return typeof FLOW==='object'&&!!FLOW.panel&&!!window.LOOK2&&!!document.getElementById('stMenu');},null,{timeout:90000,polling:60});
    await p.evaluate(()=>{S.soundOn=false;
      window.scene=(key,seed)=>{S.seedNext=seed;SimDice.own=true;S.storyAuto=true;S.auto=true;storyGo(key);};});
    return{p,c,pe};};

  await part('the prologue',async()=>{const{p,c,pe}=await open();const R=[];
    for(const [key,n] of [['field',900],['chase',700],['highway',700],['roadblock',900],['vargo',700],['dining',900],['kitchen',900],['line',900],['deep',1500],['lobby',900],['office',800]]){
      R.push(await p.evaluate(([key,n])=>{THREED.fell={};const n0=THREED.n;scene(key,41);let live=0,over=0;const who=new Set();
        for(let i=0;i<n/20&&S.story&&S.story.key===key;i++){step(20,20);const m=THREED.count();live=Math.max(live,m.live);over=Math.max(over,m.live-S.F.length);for(const f of S.F)if(THREED.figOf(f))who.add(f.name);}
        const m=THREED.count();return{key,drawn:THREED.n-n0,fell:Object.keys(THREED.fell),who:[...who],on:S.F.map(f=>f.name),err:THREED.err,over,spare:m.spare,shapes:m.memory?m.memory.geometries:0};},[key,n]));}
    const said=R.map(r=>r.key+' '+r.drawn+(r.fell.length?' painted: '+r.fell:'')).join(', ');
    expect('from the Field to the office everyone who fights is drawn in 3D, and nobody on the stage is painted but Ilyas on his bike',R.every(r=>r.drawn>10&&r.fell.every(w=>w==='Ilyas'&&/chase|highway|roadblock/.test(r.key))),said);
    expect('each kind has been seen: the named, the road\'s people, the station\'s goblins and Ixet, a guard',['Sable','Qadir','Iyla','Brask','Orrin','Hesk','Odile','Ixet','Kade'].every(w=>R.some(r=>r.who.includes(w)))&&R.some(r=>r.who.some(w=>/^Goblin/.test(w)))&&R.some(r=>r.who.some(w=>/^Guard/.test(w))),J([...new Set(R.flatMap(r=>r.who))]));
    expect('nothing failed in the drawing, and the page has no error',R.every(r=>!r.err)&&!pe.length,J([R.map(r=>r.err).filter(Boolean),pe.slice(0,3)]));
    expect('those who have gone are let go: never more than two figures beyond the men there are, at most six kept, and the card holds under 420 shapes',R.every(r=>r.over<=2&&r.spare<=6&&r.shapes<420),J(R.map(r=>[r.key,r.over,r.spare,r.shapes])));
    await c.close();});

  // (on the checks' page with the figures' part put in: the published page's Flow parts keep the browser's own time, so there one seed
  // does not give one fight, painted or not)
  await part('the same fight',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage();
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      const out=await p.evaluate(three=>{S.soundOn=false;let now=performance.now()+1000,n=0;const R=render,step=k=>{for(let i=0;i<k;i++){now+=16.7;render=++n%13===0?R:()=>{};const f=window.__raf;window.__raf=null;try{if(f)f(now);}finally{render=R;}}};
        const mark=()=>S.F.map(f=>f.name+(f.dead?'+':'')+(f.severed?'!':'')+':'+f.hp+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|');
        const out=[];for(const [key,sd] of [['kitchen',7],['deep',11],['lobby',5]]){let a=sd;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.storyAuto=true;S.auto=true;storyBegin(key,{auto:true});
          for(let i=0;i<6;i++){step(260);out.push(key+' '+S.t.toFixed(3)+' '+mark());}}return{out,n:three?THREED.n:0,err:three?THREED.err:null};},three);await p.context().close();return out;};
    const A=await run(true),B=await run(false);let k=A.out.findIndex((r,i)=>r!==B.out[i]);
    expect('the Kitchen, the Deep Station and the lobby from the same seeds go the same way in 3D and painted, to a hundredth of a unit at every joint',k<0&&A.out.length===18&&A.n>100&&!A.err,k<0?A.n+' figures drawn':J([k,A.out[k].slice(0,160),B.out[k].slice(0,160)]));});

  await part('the switch',async()=>{const{p,c,pe}=await open();
    const set=on=>p.evaluate(on=>{flowPanel(true);step(2,1);const r=FLOW.panel.querySelector('input[data-lk="three"]');if(!r)return'no row';if(r.checked!==on)r.click();flowPanel(false);const n0=THREED.n;S.paused=false;step(6,1);return THREED.n-n0;},on);
    await p.evaluate(()=>{scene('kitchen',3);step(900,60);});await p.waitForFunction(()=>{window.step(1,1);return!!FLOW.panel.querySelector('input[data-lk="three"]');},null,{timeout:20000,polling:100});
    const off=await set(false),kept=await p.evaluate(()=>JSON.parse(localStorage.getItem('sk_look2')||'{}').three),on=await set(true);
    expect('the row "3D figures" in Options: off, nobody is drawn in 3D and it is kept; on again, they are',off===0&&kept===false&&on>0&&!pe.length,J({off,kept,on,pe:pe.slice(0,2)}));
    await set(false);await p.close();const{p:p2}=await open('',c);const n=await p2.evaluate(()=>({on:THREED.on,n:(scene('kitchen',3),step(300,30),THREED.n)}));
    expect('on the next visit it is as he left it',n.on===false&&n.n===0,J(n));await c.close();});

  await part('the card taken away',async()=>{const{p,c,pe}=await open();
    const r=await p.evaluate(async()=>{const tick=()=>new Promise(f=>setTimeout(f,120));const X=HTMLCanvasElement.prototype.getContext;const seen=[];HTMLCanvasElement.prototype.getContext=function(k){const g=X.apply(this,arguments);if(k==='webgl2'&&g)seen.push(g);return g;};
      scene('kitchen',3);step(900,60);const g=THREED.gl(),n=()=>{const a=THREED.n;step(4,1);return THREED.n-a;},before=n(),x=g.getExtension('WEBGL_lose_context');x.loseContext();await tick();const lost=THREED.lost,without=n();x.restoreContext();await tick();await tick();return{before,lost,without,back:!THREED.lost,after:n(),err:THREED.err};});
    expect('the graphics card taken from the page and given back: the painting stands in, then the 3D comes back',r.before>0&&r.lost&&r.without===0&&r.back&&r.after>0&&!r.err&&!pe.length,J([r,pe.slice(0,2)]));await c.close();});
  await b.close();

  await part('no WebGL',async()=>{b=await chromium.launch({executablePath:exe});const{p,c,pe}=await open();
    await p.evaluate(()=>{const X=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k){return/^webgl/.test(k)?null:X.apply(this,arguments);};});
    // (the title's own fight may have made one already: a page opened with it refused from the start)
    await p.close();const p2=await c.newPage();p2.on('pageerror',e=>pe.push(e.message.slice(0,200)));
    await p2.addInitScript(()=>{const X=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k){return/^webgl/.test(k)?null:X.apply(this,arguments);};});
    await p2.goto(PAGE);await p2.waitForFunction(()=>typeof S==='object'&&window.THREED&&THREED.err&&S.t>.5,null,{timeout:60000});
    const r=await p2.evaluate(async()=>{S.soundOn=false;S.storyAuto=true;S.auto=true;storyGo('kitchen');const t=S.t;await new Promise(f=>setTimeout(f,2500));return{n:THREED.n,ran:S.t!==t,row:LOOK2.three,err:String(THREED.err).slice(0,60)};});
    expect('a device without WebGL has the painted figures and the page goes on',r.n===0&&r.ran&&!pe.length,J([r,pe.slice(0,2)]));await c.close();});
  await b.close();
  console.log(rep.join('\n'));console.log('errors',errs.length,JSON.stringify(errs));process.exit(errs.length?1:0);})();
