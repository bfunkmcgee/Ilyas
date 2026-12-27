// The 3D figures (spike/three, since V128) on the page as it is published: who has one, that they change nothing in the game, and
// what happens when they cannot be had.
//   1. The prologue's fights, the Field to the office, played on auto: nobody on the stage is painted, nothing fails, and the figures of
//      those who have gone are let go.
//   1b. The ride from the Avenue to the Tower Road (since V129, sk_ride.js), played through and skipped: the pack leader cannot be killed on
//      the one and leads the riders on the other; Ilyas goes under the lorry with room over him, leans over the bars through the bend, and
//      nothing of the ride is left when the fight starts. And the helicopter goes with the man in white.
//   2. Three fights from the same seeds, 3D and painted: the same, to the joint.
//   2b. The fall (V130), the train and the checkpoint's machines (V131), in 3D and painted: every picture filmed is drawn, what happens is the same;
//      he walks on his soles where he is filmed walking; the carrier and the police cars are solid.
//   2c. The opening's ride (V132) and the lobby (V133), the same way, and skipped: his wheels turn; he draws the coat across him as a cape; the
//      office's glass where a second city window was.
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
    expect('from the Field to the office everyone who fights is drawn in 3D, and nobody on the stage is painted',R.every(r=>r.drawn>10&&!r.fell.length),said);
    expect('each kind has been seen: the named, the road\'s people, the station\'s goblins and Ixet, a guard',['Sable','Qadir','Iyla','Brask','Orrin','Hesk','Odile','Ixet','Kade'].every(w=>R.some(r=>r.who.includes(w)))&&R.some(r=>r.who.some(w=>/^Goblin/.test(w)))&&R.some(r=>r.who.some(w=>/^Guard/.test(w))),J([...new Set(R.flatMap(r=>r.who))]));
    expect('nothing failed in the drawing, and the page has no error',R.every(r=>!r.err)&&!pe.length,J([R.map(r=>r.err).filter(Boolean),pe.slice(0,3)]));
    expect('those who have gone are let go: never more than two figures beyond the men there are, at most six kept, and the card holds under 420 shapes',R.every(r=>r.over<=2&&r.spare<=6&&r.shapes<420),J(R.map(r=>[r.key,r.over,r.spare,r.shapes])));
    await c.close();});

  await part('the ride between',async()=>{const{p,c,pe}=await open();
    const r=await p.evaluate(()=>{scene('chase',41);let g=0;const L0=()=>S.F.find(f=>f.leads);while(S.story.key==='chase'&&S.story.step!=='outro'&&g++<9000)step(1,0);
      const L=L0(),o={outro:S.story.step==='outro',alive:!!L&&!L.dead&&L.hp>=1,broke:!!(L&&L.broke),under:0,top:0,lean:0,tuck:0,cuts:0,drawn:0};g=0;const n0=THREED.n;
      while(!(S.story.key==='highway'&&S.story.step==='fight')&&g++<1600){step(1,12);const K=hero(),B=K.mount,q=S.dive&&S.dive.lorry;if(!B)continue;
        // (as high as the bars stand, leaned over, while any of the lorry's width is over him: 90 each way of its middle)
        if(q&&Math.abs(q.z-DIVE.K.z(S.dive.t))<90){const a=Math.abs(B.vroll||0);o.under++;o.top=Math.max(o.top,88*Math.cos(a)+30*Math.sin(a));}
        if(S.hwy&&S.hwy.phase==='ramp'){o.lean=Math.max(o.lean,Math.abs(B.vroll||0));o.tuck=Math.max(o.tuck,K.rideLean||0);}}
      const R=S.F[1];Object.assign(o,{drawn:THREED.n-n0,fight:S.story.step==='fight',leads:!!R.leads&&!R.dead&&!R.npc&&!!R.mount,first:R.name,left:[S.dive,S.slowR,V11.rideCam,hero().rideArm,hero().rideLean].filter(v=>v!=null).length,err:THREED.err});return o;});
    expect('the pack leader cannot be killed on the Avenue: he breaks off, and is the first of the riders on the Tower Road',r.outro&&r.alive&&r.broke&&r.fight&&r.leads&&r.first==='Pack leader',J(r));
    expect('Ilyas goes under the lorry flat, with room over him: its underside stands at 72 and nothing of the bike over 50 while it is above him',r.under>8&&r.top>0&&r.top<50,J([r.under,+r.top.toFixed(1)]));
    expect('down the ramp the bikes lean and he leans over the bars through the bend; the ride leaves nothing of itself on them for the fight',r.lean>.1&&r.tuck>.8&&!r.left&&!r.err&&!pe.length,J([+r.lean.toFixed(2),+r.tuck.toFixed(2),r.left,r.err,pe.slice(0,2)]));
    const s=await p.evaluate(()=>[0,90,200,330,520,700,770].map(n=>{scene('highway',41);step(n+1,40);const was=S.dive?'under':S.hwy&&S.hwy.phase;if(S.cut&&S.story.step!=='fight')cutSkip();step(3,1);const K=hero();
      return{n,was,ok:S.story.step==='fight'&&S.hwy.phase==='road'&&!S.dive&&!S.flare&&!S.slowR&&!S.loose&&S.F.filter(f=>f.mount&&f.team!==2&&!f.npc).every(f=>f.mount.vk===1&&!f.mount.vyaw&&!f.mount.air&&Math.abs(f.mount.vroll||0)<.01&&!f.hidden)&&K.rideLean==null&&!K.rideArm};}));
    expect('skipped at any moment, everyone is on the road upright and in his place',s.every(q=>q.ok),J(s.filter(q=>!q.ok).length?s:s.map(q=>q.was)));
    const h=await p.evaluate(()=>{scene('highway',41);step(2,1);if(S.cut)cutSkip();step(3,1);S.story.kills=2;let g=0;while(!S.story.heli&&g++<4000)step(2,0);const M=S.story.white;let out=0;g=0;
      while(S.story&&S.story.key==='highway'&&!S.story.heliDone&&g++<2600)step(1,30);
      for(let i=0;i<240;i++){step(1,60);const H=S.story&&S.story.heli;if(!H&&M&&!M.hidden&&!M.gone&&S.story&&S.story.key==='highway')out++;}return{came:!!M,done:!!(S.story&&(S.story.heliDone||S.story.key!=='highway')),hangs:out,err:THREED.err};});
    expect('the family\'s helicopter comes and goes, and the man in white goes with it: he does not hang in the sky after',h.came&&h.done&&!h.hangs&&!h.err&&!pe.length,J([h,pe.slice(0,2)]));
    await c.close();});

  // (on the checks' page with the figures' part put in: the published page's Flow parts keep the browser's own time, so there one seed
  // does not give one fight, painted or not)
  await part('the same fight',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage();
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      const out=await p.evaluate(three=>{S.soundOn=false;let now=performance.now()+1000,n=0;const R=render,step=k=>{for(let i=0;i<k;i++){now+=16.7;render=++n%13===0?R:()=>{};const f=window.__raf;window.__raf=null;try{if(f)f(now);}finally{render=R;}}};
        const mark=()=>S.F.map(f=>f.name+(f.dead?'+':'')+(f.severed?'!':'')+':'+f.hp+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|');
        const out=[];for(const [key,sd] of [['kitchen',7],['deep',11],['lobby',5]]){let a=sd;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;S.storyAuto=true;S.auto=true;storyBegin(key,{auto:true});
          for(let i=0;i<6;i++){step(260);out.push(key+' '+S.t.toFixed(3)+' '+mark());}}return{out,n:three?THREED.n:0,err:three?THREED.err:null};},three);await p.context().close();return out;};
    const A=await run(true),B=await run(false);let k=A.out.findIndex((r,i)=>r!==B.out[i]);
    expect('the Kitchen, the Deep Station and the lobby from the same seeds go the same way in 3D and painted, to a hundredth of a unit at every joint',k<0&&A.out.length===18&&A.n>100&&!A.err,k<0?A.n+' figures drawn':J([k,A.out[k].slice(0,160),B.out[k].slice(0,160)]));});

  // (the fall filmed in the round, spike/three/film.js and blows.js: every picture the cut asks for is there and is drawn, in its order;
  // and what is filmed is what happens. The painted run has the Pit's slow motion taken off it: the cut paces the blows and changes none)
  await part('the fall',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      const out=await p.evaluate(three=>{S.soundOn=false;let a=7,now=performance.now()+1000,n=0,last=null,flat=false;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;if(three)THREED.film.st.auto=false;
        const R=render,asked=[],drawn=new Set(),blows=[],pi=pitImpact,V=FallCut.V;pitImpact=function(f,h){const was=S.pit.impT,r=pi.apply(this,arguments);if(S.pit.impT!==was){const w=pitFromW(h.q.x,h.q.y);blows.push([h.h.it?h.h.it.key:'wall',h.i,S.t.toFixed(3),w.x.toFixed(2),w.y.toFixed(2)].join(' '));}return r;};
        S.storyAuto=true;S.auto=true;storyBegin('fall',{auto:true});const slow=Object.getOwnPropertyDescriptor(S,'slowT');
        try{while(S.story&&!S.story.ended&&n++<9000){if(!three&&!flat&&S.pit.on){flat=true;Object.defineProperty(S,'slowT',{configurable:true,enumerable:true,get:()=>0,set(){}});}
          const v=V.view&&V.view.name,cut=v!==last;if(cut){last=v;if(v)asked.push(v);}now+=1000/60;render=cut||n%40===0?()=>{R();if(three&&V.view&&THREED.film.st.shot===V.view.name)drawn.add(V.view.name);}:()=>{};const f=window.__raf;window.__raf=null;f(now);}}
        finally{render=R;pitImpact=pi;Object.defineProperty(S,'slowT',slow);}
        return{ended:S.story.ended,asked,missed:three?asked.filter(k=>!drawn.has(k)):[],blows,t:S.t.toFixed(3),at:S.F[0].p.map(q=>{const w=pitFromW(q.x,q.y);return Math.round(w.x*100)+','+Math.round(w.y*100);}).join(' '),err:three?THREED.err:FallCut.state.err};},three);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),pit=A.asked.slice(A.asked.indexOf('mouth')).join(' ');
    expect('the fall in the round: every picture the cut asks for is drawn, each blow in the Pit from beside it, at it and after it, to the arm on the spike at the last',A.ended==='fall'&&!A.missed.length&&!A.err&&!A.pe.length&&A.asked.slice(0,3).join(' ')==='lip hand eye'&&pit==='mouth beam beamHit beamOff boards glass tail pipe spout sign signOff slab reach caught face over under land hay up last',J([A.asked.join(' '),A.missed,A.err,A.pe]));
    expect('and it is only filmed: painted, and with the blows not slowed, he strikes the same things with the same limbs at the same steps, and lies where he lay',A.blows.length>12&&A.blows.join('|')===B.blows.join('|')&&A.at===B.at&&!B.err&&!B.pe.length,A.blows.join('|')===B.blows.join('|')?A.blows.length+' blows':J([A.blows.slice(0,4),B.blows.slice(0,4),A.t,B.t]));});

  // (the train filmed in the round, spike/three/reel.js, and how he walks in it, walk.js: from the platform to the lobby on auto, in 3D and painted.
  // The numbers are his soles' in the shot down the flatcar's deck: over the deck, and how far a foot that lies flat moves from one picture to the next)
  await part('the train',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      await p.evaluate(()=>{S.soundOn=false;let a=7,now=1e7,n=0,last=null,at='';Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;
        const T=window.THREED,R=render,o=window.__o={asked:[],drawn:{},marks:[],low:9,high:-9,slide:0,feet:0};if(T)T.reel.st.auto=false;let was=[null,null];
        const soles=()=>{const G=T.reel.st.at,h=G&&G.R.him;if(!h)return;let least=9;h.f.shoe.forEach((m,i)=>{m.updateWorldMatrix(true,false);const P=m.geometry.attributes.position,v=m.position.clone();let lo=1e9,toe=-1e9,heel=1e9,ty=0,hy=0;for(let k=0;k<P.count;k++){v.fromBufferAttribute(P,k).applyMatrix4(m.matrixWorld);lo=Math.min(lo,v.y);if(v.x>toe){toe=v.x;ty=v.y;}if(v.x<heel){heel=v.x;hy=v.y;}}
          o.low=Math.min(o.low,lo);least=Math.min(least,lo);const flat=hy<1.15&&ty<1.3?heel:null;if(flat!=null&&was[i]!=null){o.slide=Math.max(o.slide,Math.abs(flat-was[i]));o.feet++;}was[i]=flat;});o.high=Math.max(o.high,least);};
        S.storyAuto=true;S.auto=true;storyBegin('platform',{auto:true});
        window.run=k=>{try{while(k-->0&&n<16000&&S.story&&S.story.key!=='lobby'&&!S.story.ended){n++;now+=1000/60;const v=UFILM.view&&UFILM.view.name,cut=v!==last;last=v;if(v&&cut)o.asked.push(v);const deck=T&&v==='deck';if(!deck)was=[null,null];
            render=T&&cut&&v||deck&&n%2===0||n%300===0?()=>{R();if(T&&v&&T.reel.st.shot===v)o.drawn[v]=1;if(deck&&UFILM.view&&UFILM.view.name==='deck')soles();}:()=>{};const f=window.__raf;window.__raf=null;f(now);
            const w=S.story.key+'/'+S.story.step;if(w!==at){at=w;o.marks.push(w+' '+S.t.toFixed(3)+' '+S.F.map(f=>f.name+':'+f.hp+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|'));}}}finally{render=R;}return n<16000&&S.story&&S.story.key!=='lobby'&&!S.story.ended;};});
      while(await p.evaluate(()=>run(600)));const out=await p.evaluate(three=>Object.assign(__o,{end:S.story.key,err:three?THREED.err:null}),three);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),missed=A.asked.filter(k=>!A.drawn[k]),k=A.marks.findIndex((m,i)=>m!==B.marks[i]);
    expect('the train in the round: every picture its three places ask for is drawn, from the lift\'s doors to the lift going up',A.end==='lobby'&&A.asked.length>30&&!missed.length&&!A.err&&!A.pe.length&&A.asked.slice(0,4).join(' ')==='doors blast reveal deck'&&A.asked.slice(-2).join(' ')==='rise up',J([A.asked.join(' '),missed,A.err,A.pe]));
    expect('and it is only filmed: painted, everyone is where he was to a hundredth of a unit as each part of each place begins',k<0&&A.marks.length===B.marks.length&&A.marks.length>6&&!B.pe.length,k<0?A.marks.length+' of them':J([A.marks[k].slice(0,120),(B.marks[k]||'').slice(0,120)]));
    expect('he walks down the flatcar on his soles: never a unit into the deck nor both feet off it, and a foot that lies flat stays where it is',A.feet>20&&A.low>-1&&A.high<.8&&A.slide<.3,J({low:+A.low.toFixed(2),high:+A.high.toFixed(2),slide:+A.slide.toFixed(2),feet:A.feet}));});

  // (the opening, filmed as a ride: spike/three/dusk.js. The wheels' numbers are how far round the front one goes from one picture to the next at sixty
  // a second, forward: the eye can follow it, and slower while time is held over the crest)
  await part('the opening',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      const out=await p.evaluate(three=>{S.soundOn=false;let a=7,now=1e7,n=0,last=null,at='',was=null;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;
        const T=window.THREED,R=render,o={asked:[],drawn:{},marks:[],said:{},turn:{side:[],crest:[]},high:0,skips:{}},W=()=>T.reel.dusk.at.R.him,frame=draw=>{now+=1000/60;render=draw?R:()=>{};const f=window.__raf;window.__raf=null;f(now);};if(T)T.reel.dusk.auto=false;
        const go=()=>{storyMenu(false);S.storyAuto=true;S.auto=true;storyBegin('sundown',{auto:true});};
        try{go();while(n<6000&&S.story&&!(S.story.key==='field'&&S.story.step==='fight')){n++;const v=UFILM.view&&UFILM.view.name,cut=v!==last,u=v?S.t-UFILM.view.t0:0,near=T&&(v==='side'&&u>1&&u<1.08||v==='crest'&&u>1&&u<1.08);last=v;if(v&&cut)o.asked.push(v);if(!near)was=null;const word=S.story.key==='sundown'&&S.say&&!o.said[S.say.text]&&S.t-S.say.t0>1.9;
            frame(T&&cut&&v||near||word||n%400===0);if(T&&v&&T.reel.dusk.shot===v)o.drawn[v]=1;if(word){const e=document.getElementById('stSay'),r=e.getBoundingClientRect();o.said[S.say.text]=!e.hidden&&r.height>20&&r.bottom<=innerHeight+1&&document.getElementById('stLine').textContent.length>8;}
            if(near){const m=W().f.bike.wf.matrix.elements,q=Math.atan2(m[1],m[0]);if(was!=null)o.turn[v].push(+Math.atan2(Math.sin(was-q),Math.cos(was-q)).toFixed(3));was=q;if(v==='crest')o.high=Math.max(o.high,W().s.p.y-T.reel.dusk.road(W().s.p.x));}
            const w=S.story.key+'/'+S.story.step;if(w!==at){at=w;o.marks.push(w+' '+S.t.toFixed(3)+' '+S.F.map(f=>f.name+':'+f.hp+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|'));}}
          if(three)for(const k of ['sun','face','city']){go();let i=0;while(i++<4000&&!(UFILM.view&&UFILM.view.name===k&&S.t-UFILM.view.t0>1.7))frame(0);S.cut.skipNow=true;for(let j=0;j<6;j++)frame(j===5);const K=hero();o.skips[k]=S.story.key==='field'&&!K.mount&&K.rideLean===undefined&&!K.rideArm&&K.headTurn===undefined&&!UFILM.view&&!S.story.sand&&!S.say;}}
        finally{render=R;}return Object.assign(o,{err:T?T.err:null});},three);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),missed=A.asked.filter(k=>!A.drawn[k]),k=A.marks.findIndex((m,i)=>m!==B.marks[i]),t=A.turn,ok=(L,a,z)=>L.length>1&&L.every(v=>v>a&&v<z);
    expect('the opening in the round: every shot of the ride is drawn, from the sun to the city',A.asked.join(' ')==='sun by side wheel air face crest city'&&!missed.length&&!A.err&&!A.pe.length,J([A.asked.join(' '),missed,A.err,A.pe]));
    expect('his wheels turn as he rides, forward and slow enough to be seen to, and slower over the crest, both off the ground',ok(t.side,.12,.40)&&ok(t.crest,.02,.12)&&A.high>30,J([t,+A.high.toFixed(0)]));
    expect('his three lines are on the screen as he says them',Object.keys(A.said).length===3&&Object.values(A.said).every(Boolean),J(A.said));
    expect('skipped from the sun, from his face or from the city, the field begins with him on foot and nothing of the ride left on him',Object.values(A.skips).length===3&&Object.values(A.skips).every(Boolean),J(A.skips));
    expect('and it is only filmed: painted, everyone is where he was to a hundredth of a unit as the first fight begins',k<0&&A.marks.length===B.marks.length&&A.marks.length>=3&&!B.pe.length,k<0?A.marks.length+' of them':J([A.marks[k].slice(0,120),(B.marks[k]||'').slice(0,120)]));});

  // (the lobby, filmed: spike/three/volley.js, the coat cape.js. Where his hand is as he draws the coat across him is said from his head: before him, up, out to his right)
  await part('the lobby',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      const out=await p.evaluate(three=>{S.soundOn=false;let a=7,now=1e7,n=0,last=null,at='';Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;
        const T=window.THREED,R=render,C=T&&T.reel.coat,o={asked:[],drawn:{},marks:[],hand:[],skips:{}},frame=draw=>{now+=1000/60;render=draw?R:()=>{};const f=window.__raf;window.__raf=null;f(now);};if(C)C.auto=false;
        const go=()=>{storyMenu(false);S.storyAuto=true;S.auto=true;storyBegin('lobby',{auto:true});};
        try{go();while(n<6000&&!(S.story.key==='lobby'&&S.story.step==='fight')){n++;const v=UFILM.view&&UFILM.view.name,cut=v!==last;last=v;if(v&&cut)o.asked.push(v);const his=T&&(v==='take'||v==='sweep'||v==='veil');
            frame(T&&cut&&v||his&&n%2===0||n%400===0);if(T&&v&&C.shot===v)o.drawn[v]=1;
            if(his&&n%2===0&&C.shot===v&&C.at.R.him.f.capeTop){const h=C.at.R.him,f=h.f,q=h.at(f.j3.H[0]),g=f.cape.g,E=h.eyes.map(e=>e.p),top=f.capeTop,N=(g.R-1)*g.C;let hem=0,over=99;for(let c=0;c<g.C;c++)hem+=g.get(g.R-1,c)[1]/g.C;const M=f.root.matrix.elements[13];
              for(const e of E)for(const w of top)if(w[0]+f.root.matrix.elements[12]>e.x&&Math.abs(w[2]+f.root.matrix.elements[14]-e.z)<3)over=Math.min(over,e.y-w[1]-M);
              o.hand.push([v,S.t,q.x-h.head.x,q.y-h.head.y,q.z-h.head.z,hem+M,over]);}
            const w=S.story.key+'/'+S.story.step+'/'+(S.cut?S.cut.name:'');if(w!==at){at=w;o.marks.push(w+' '+S.t.toFixed(3)+' '+S.F.map(f=>f.name+':'+f.hp+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|'));}}
          if(three)for(const k of ['guns','sweep','dark','throw']){go();let i=0;while(i++<4000&&!(UFILM.view&&UFILM.view.name===k&&S.t-UFILM.view.t0>.3))frame(0);S.cut.skipNow=true;for(let j=0;j<6;j++)frame(j===5);const K=hero();o.skips[k]=S.story.step==='fight'&&K.coatOff&&!K.coatShield&&!(K.action&&K.action.end>9)&&!K.offstage&&!UFILM.view&&!(S.slowT>.06)&&!T.cape&&S.F.slice(2,5).every(f=>f.weaponKey==='baton');}
          // (the painted room: the glass each side of his doors)
          const c=document.createElement('canvas');c.width=1000;c.height=420;const x=c.getContext('2d',{willReadFrequently:true});EnvLook.S.lobby.paint(x);const A=EnvLook.S.lobby.wins().a,tint=(x0,x1,y0,y1)=>{const d=x.getImageData(x0,y0,x1-x0,y1-y0).data;let r=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];b+=d[i+2];}return +(r/b).toFixed(2);};o.glass=[tint(Math.round(A.x0),Math.round(A.x1),Math.round(A.y0),Math.round(A.y0+(A.y1-A.y0)*.6)),tint(750,892,66,226)];}
        finally{render=R;}return Object.assign(o,{err:T?T.err:null});},three);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),missed=A.asked.filter(k=>!A.drawn[k]),k=A.marks.findIndex((m,i)=>m!==B.marks[i]);
    const H=A.hand,far=H.filter(h=>h[3]>5&&Math.hypot(h[2],h[4])>40),up=Math.max(...H.map(h=>h[5])),z=H[H.length-1]||[],step=Math.max(...H.slice(1).map((h,i)=>Math.hypot(h[2]-H[i][2],h[3]-H[i][3],h[4]-H[i][4])));
    expect('the lobby in the round: every shot is drawn, from the lift to his last line',A.asked.join(' ')==='cage boots guns eyes take sweep veil slug bite storm stand brass dark rags dry hush throw bare falls sable bill'&&!missed.length&&!A.err&&!A.pe.length,J([A.asked.join(' '),missed,A.err,A.pe]));
    expect('he draws the coat across him as a cape is drawn: from his hip, out to the side and over his head, the cloth up off the floor with it, and in front of his face, his eyes over the edge of it, the hem down again; his hand never jumps',
      H.length>60&&H[0][3]<-50&&far.length>1&&up>75&&z[2]>12&&Math.abs(z[3])<14&&Math.abs(z[4])<12&&z[5]<35&&z[6]>0&&z[6]<20&&step<20,J({n:H.length,from:H[0]&&+H[0][3].toFixed(0),far:far.length,up:+up.toFixed(0),to:z.slice(2).map(v=>+v.toFixed(1)),step:+step.toFixed(1)}));
    expect('skipped from the guns, from the sweep, from behind the coat or as he throws it, the fight begins with the coat off, the guns down and nothing of the scene left',Object.values(A.skips).length===4&&Object.values(A.skips).every(Boolean),J(A.skips));
    expect('and it is only filmed: painted, everyone is where he was to a hundredth of a unit as the fight begins',k<0&&A.marks.length===B.marks.length&&A.marks.length>=2&&!B.pe.length,k<0?A.marks.length+' of them':J([A.marks[k].slice(0,120),(B.marks[k]||'').slice(0,120)]));
    expect('in the painted room the night city is in the window by the lift alone, and past the brass doors is the lit glass of his office',A.glass[0]<.9&&A.glass[1]>1.5,J(A.glass));
  });

  // (the page as it is played, on its sheets: the rest of this suite runs without them. A film is drawn with the page's own painting inside an
  // empty clip; left on the plate, the place behind the next fight stayed black)
  await part('the place after a film',async()=>{const p=await(await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
    await p.addInitScript(()=>{const real=window.requestAnimationFrame.bind(window);window.__hold=false;window.requestAnimationFrame=f=>{if(window.__hold){(window.__q=window.__q||[]).push(f);return 1;}return real(f);};});
    await p.goto(PAGE);await p.waitForFunction(()=>typeof THREED!=='undefined'&&typeof storyBegin==='function'&&!!window.PHOST&&!!PHOST.game,null,{timeout:120000});await p.waitForTimeout(2500);await p.evaluate(()=>{window.__hold=true;});await p.waitForTimeout(800);
    const out=await p.evaluate(()=>{let now=performance.now()+1e4;const R=render,o={};S.soundOn=false;S.storyAuto=true;S.auto=false;storyMenu(false);
      const go=draw=>{now+=1000/60;render=draw?R:()=>{};const q=window.__q||[];window.__q=[];try{for(const f of q)f(now);}finally{render=R;}};
      for(const [from,to] of [['sundown','field'],['lobby','lobby']]){storyBegin(from);let n=0,seen=0;
        while(n++<9000&&!(S.story.key===to&&S.story.step==='fight')){go(n%5===0);if(UFILM.view){seen++;if(seen%8===7&&S.cut&&S.cut.skip)S.cut.skipNow=true;}}
        for(let i=0;i<8;i++)go(true);const t=PHOST.game.textures,A=t.exists('ly0')?t.get('ly0').getSourceImage():null;let sum=0;
        if(A){const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(A,0,A.height*.3,A.width,A.height*.35,0,0,32,32);const d=g.getImageData(0,0,32,32).data;for(let i=0;i<d.length;i+=4)sum+=(d[i]+d[i+1]+d[i+2])*d[i+3]/255/3/1024;}
        o[to]=[seen,A?+sum.toFixed(1):null];}
      return o;});await p.context().close();
    expect('after a filmed scene the place behind the fight is painted, with the page on its sheets as it is played',Object.values(out).length===2&&Object.values(out).every(([n,l])=>n>0&&l>4)&&!pe.length,J([out,pe]));});

  // (the checkpoint's machines, spike/three/checkpoint.js: the carrier where the game has it, and the police cars in the page's still layer)
  await part('the checkpoint',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      const out=await p.evaluate(three=>{S.soundOn=false;let a=7,now=1e7,painted=0,manned=0,flown=0,cars=0;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;const T=window.THREED,R=render,al=ApcLook.draw,C=EnvLook.S.roadblock.cars,cp=C.paint,cl=C.live,marks=[],took={};
        ApcLook.draw=function(){painted++;return al.apply(this,arguments);};if(cp)C.paint=function(){const r=cp.apply(this,arguments);if(r)cars++;return r;};S.storyAuto=true;S.auto=true;storyBegin('roadblock',{auto:true});const n0=()=>T?T.carrier.n:0;let n1=0,n2=0;
        try{for(let i=1;i<=1500;i++){now+=1000/60;const want=i%(i>130&&i<=270||i>420&&i<=700?10:three?30:60)===0;render=want?R:()=>{};const f=window.__raf;window.__raf=null;f(now);const A=(S.veh||[]).find(v=>v.kind==='apc');if(T&&want&&A){const h=THREED.figOf&&S.story.gunner&&THREED.figOf(S.story.gunner);if(!A.wreck&&h)manned++;}if(i===130)n1=n0();if(i===270)took.still=n0()-n1;if(i===420)n2=n0();if(i===1500)took.wreck=n0()-n2;if(i%250===0)marks.push(S.t.toFixed(3)+' '+S.F.map(f=>f.name+':'+f.hp+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|'));}}
        finally{render=R;ApcLook.draw=al;if(cp)C.paint=cp;}return{painted,manned,cars,took,marks,key:EnvLook.S.roadblock.key(),err:T?T.err:null};},three);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),k=A.marks.findIndex((m,i)=>m!==B.marks[i]);
    expect('the checkpoint\'s carrier and its police cars are solid: neither is painted, its gunner is drawn in his hatch, and without the 3D the painted ones stand there',!A.painted&&A.cars>0&&A.manned>5&&A.key==='3'&&B.painted>30&&!B.cars&&B.key===''&&!A.err&&!A.pe.length&&!B.pe.length,J([A.painted,A.cars,A.manned,B.painted,A.err,A.pe,B.pe]));
    expect('the carrier\'s picture is kept while it stands: taken again a few times at most in two seconds of the ride and in the fight beside its wreck',A.took.still<=4&&A.took.wreck<=24,J(A.took));
    expect('and the blast and the fight after it go the same way painted, to a hundredth of a unit at every joint',k<0&&A.marks.length===6,k<0?'':J([A.marks[k].slice(0,120),B.marks[k].slice(0,120)]));});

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
