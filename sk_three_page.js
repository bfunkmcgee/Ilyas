// The 3D figures (spike/three, since V128) on the page as it is published: who has one, that they change nothing in the game, and
// what happens when they cannot be had.
//   1. The prologue's fights, the Field to the office, played on auto: nobody on the stage is painted, nothing fails, and the figures of
//      those who have gone are let go.
//   1a. Act I, the Pit (V146): every scene of it the same way; each of its people seen, and Ilyas in everything the gear has; the arm he has is
//      his left whichever way he faces; those who only sit or stand about are set down again, not drawn again; the crate in Tamm's arms.
//   1c. Steeliea (V150), who is in no scene yet: drawn in 3D, the silver half of her left ear where it should be.
//   1e. Tuiolet (V152), in no scene yet either: drawn in 3D, her face round, her hair violet, one eye green and the other red.
//   1d. Her knife (V151, spike/three/thighrig.js): on her right thigh, drawn from it and put back, her hand on it and the blade inside its sheath all the way.
//   1f. How she fights (V153, docs/how/steeliea.md): a knife in either hand, and the thorn wire drawn in 3D from her to him while it is out, and only then.
//   1g. The guests at the ball: no two alike, and all of them drawn in one picture.
//   1h. The groove band: the five on the lift once it is up, no joint of theirs jumping as they play, the drummer's stick down on the beat.
//   1i. Ilyas as he was gone over (V157): his head the size that was picked, his hair no fuller than that and clear of his brow, each lock from its own root and at rest as he stands (V158); his arc-blade in 3D in his
//      hand and out of it, ending in a point.
//   1b. The ride from the Avenue to the Tower Road (since V129, sk_ride.js), played through and skipped: the pack leader cannot be killed on
//      the one and leads the riders on the other; Ilyas goes under the lorry with room over him, leans over the bars through the bend, and
//      nothing of the ride is left when the fight starts. And the helicopter goes with the man in white.
//   2. Four fights from the same seeds, 3D and painted: the same, to the joint.
//   2b. The fall (V130), the train and the checkpoint's machines (V131), in 3D and painted: every picture filmed is drawn, what happens is the same;
//      he walks on his soles where he is filmed walking; the carrier and the police cars are solid.
//   2c. The opening's ride (V132) and the lobby (V133), the same way, and skipped: his wheels turn, his hair streams back (V158); he draws the coat across him as a cape; the
//      office's glass where a second city window was.
//   2d. The window cleaners' platform and the shot on the roof (V134), the same way; and where a film hands over to a fight or to another film, the last
//      picture of the one beside the first of the other.
//   2g. The jump at the checkpoint (V148), the same way, and skipped from each of its shots: time runs slow in the air and is as it was after; the city behind
//      him is solid as the last shot begins and the page's own flat picture before it ends.
//   2h. The Tower Road's bend and the leap off the garage (V154), the same way, and skipped from each of its shots: time all but stands as the lens goes round
//      the blast, and the fight that follows is the same one filmed or painted, some seconds into it.
//   2i. After Qadir (V155), the same way, and skipped from each of its shots: his head stays on his neck, his feet reach the ground, Qadir's mouth is open and the flower
//      all of it inside it, and he goes in at the door with his back to us.
//   2f. The filmed scenes in their photographed surfaces (V144, spike/three/photo.js): with the pictures read each is another picture than the drawn one, and
//      what happens in it is the same. (The other parts play a film in one breath, in which no picture can load: they hold the drawn one.)
//   2e. What the cinematic review found in the prologue's side-on scenes (V137): the black under a title card and the light the ramp is cut on; a cut
//      between stages has its camera or its shot from its first picture; the block stays between them; the kick puts both of them out past the sill,
//      whole; the goblin hangs from his hand.
//   3. The row in the Options panel: off, everyone is painted; on, 3D again; kept for the next visit.
//   4. The graphics card taken away and given back: painted meanwhile, then 3D. No WebGL at all: painted, the page goes on.
// The pictures come from Chromium's software WebGL, so nothing here is timed.
// usage: node sk_three_page.js [figures|ride|films]    (needs ragdoll-skirmish-lab.html from build.py). Ends with "errors 0 []".
//        Three suites of test.py (since 28 Dec 2026), so that GitHub can give each a machine: `films` (filmpage) is what is filmed, 2b to
//        2d; `ride` (ridepage) is 1b; `figures` (threepage) all the rest. None named: all of it, one part after the other.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const PAGE='file://'+path.join(__dirname,process.env.PAGE||'ragdoll-skirmish-lab.html');
const GL=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];
const SETS={films:['the fall','the train','the opening','the lobby','the platform','the shot on the roof','the bend and the leap','the jump at the checkpoint','before Qadir','after Qadir','the films in pictures','the place after a film'],ride:['the ride between']},SET=process.argv[2];
if(SET&&SET!=='figures'&&!SETS[SET]){console.log('FAIL no such set of parts: '+SET+' (figures, ride or films)');process.exit(1);}
const mine=name=>!SET||(SETS[SET]?SETS[SET].includes(name):!Object.values(SETS).flat().includes(name));
(async()=>{const exe=process.env.SK_CHROMIUM||(fs.existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined),errs=[],rep=[],done=[],T0=Date.now();
  const expect=(label,cond,info)=>{rep.push((cond?'ok   ':'FAIL ')+label+(process.env.SK_TIMING?' ['+((Date.now()-T0)/1000).toFixed(0)+'s]':'')+(info?'  '+info:''));if(!cond)errs.push(label+(info?' ('+info+')':''));};
  const J=o=>JSON.stringify(o),part=async(name,fn)=>{if(!mine(name))return;done.push(name);try{await fn();}catch(e){expect(name+': the steps ran to their end',false,String(e&&e.message||e).split('\n')[0].slice(0,240));}};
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

  await part('who is in no scene yet',async()=>{const{p,c,pe}=await open();
    // (Steeliea, V150: in no scene of the game, so she stands in Odile's place in the kitchen, looked at from either side)
    const r=await p.evaluate(()=>{scene('kitchen',41);step(300,20);THREED.fell={};const F=S.F.find(f=>f.name==='Odile');if(!F)return{none:S.F.map(f=>f.name)};F.name='Steeliea';step(20,10);const n0=THREED.n,out=[];
      for(const fa of [1,-1]){F.facing=fa;step(2,1);const f=THREED.figOf(F),tip=f&&f.onHead,head=f&&f.head;if(!tip){out.push(null);continue;}
        const g=tip.geometry.attributes.position,q=[0,0,0];for(let i=0;i<g.count;i++){q[0]+=g.getX(i)/g.count;q[1]+=g.getY(i)/g.count;q[2]+=g.getZ(i)/g.count;}
        out.push({kit:f.K.name,left:q[2]<-4,with:tip.matrix.elements.every((v,i)=>Math.abs(v-head.matrix.elements[i])<1e-6),seen:tip.visible!==false});}
      return{out,drawn:THREED.n-n0,fell:Object.keys(THREED.fell),err:THREED.err};});
    expect('Steeliea is drawn in 3D, the silver of her ear on the left side of her head and going with it, whichever way she faces',!!r.out&&r.out.every(o=>o&&o.kit==='Steeliea'&&o.left&&o.with&&o.seen)&&r.drawn>0&&!r.fell.length&&!r.err&&!pe.length,J([r,pe.slice(0,3)]));
    await c.close();});

  await part('Tuiolet, in no scene yet either',async()=>{const{p,c,pe}=await open();
    // (V152: in Odile's place, as Steeliea is, and Steeliea after her to be set beside. low: how broad a face is at the mouth, of its broadest; hair: its colour, as
    // it is dyed; eyes: the iris under each pupil, in the picture drawn on her face, her right one first)
    const r=await p.evaluate(()=>{scene('kitchen',43);step(300,20);THREED.fell={};const F=S.F.find(f=>f.name==='Odile');if(!F)return{none:S.F.map(f=>f.name)};const out={},n0=THREED.n;
      for(const who of ['Tuiolet','Steeliea']){F.name=who;step(20,10);const f=THREED.figOf(F);if(!f||!f.head){out[who]=null;continue;}
        const g=f.head.geometry.attributes,P=g.position,I=g.idem,at=y=>{let w=0;for(let i=0;i<P.count;i++)if(I.getX(i)===14&&P.getX(i)>-1&&Math.abs(P.getY(i)-y)<.35)w=Math.max(w,Math.abs(P.getZ(i)));return w;};let all=0;for(let y=-6;y<4;y+=.5)all=Math.max(all,at(y));
        const H=f.hair.geometry.attributes.color,h=[0,0,0];for(let i=0;i<H.count;i++)for(let j=0;j<3;j++)h[j]+=H.array[i*3+j]/H.count;
        const im=f.head.material.uniforms.map.value.image,eye=z=>Array.from(im.getContext('2d').getImageData(Math.round((z/12.4+.5)*im.width),Math.round((6.5+.08)/15.5*im.height),1,1).data).slice(0,3);
        out[who]={kit:f.K.name,low:+(at(-5)/all).toFixed(3),hair:h.map(v=>+v.toFixed(3)),eyes:[eye(3.05),eye(-3.15)],seen:f.head.visible!==false};}
      return{...out,drawn:THREED.n-n0,fell:Object.keys(THREED.fell),err:THREED.err};}),T=r.Tuiolet,Q=r.Steeliea;
    expect('Tuiolet is drawn in 3D, and nothing fails in it',!!T&&T.kit==='Tuiolet'&&T.seen&&r.drawn>0&&!r.fell.length&&!r.err&&!pe.length,J([r,pe.slice(0,3)]));
    expect('her face is round and nobody else\'s: at the mouth as broad as .84 of its broadest, and more so than Steeliea\'s',!!T&&!!Q&&T.low>.84&&T.low>Q.low+.04,J([T&&T.low,Q&&Q.low]));
    expect('her hair is violet, and her eyes one of each: green on her right, red on her left',!!T&&T.hair[2]>T.hair[0]*1.3&&T.hair[0]>T.hair[1]*1.3&&T.eyes[0][1]>T.eyes[0][0]&&T.eyes[1][0]>T.eyes[1][1]*1.5,J(T&&[T.hair,T.eyes]));
    await c.close();});

  await part('the knife on her thigh',async()=>{const{p,c,pe}=await open();
    // (Non Cado, V151: a fight begun, in which she draws it, facing either way; then, the fight held, put back and drawn again as a scene has her do it. Each step is
    // looked at in the sheath's own frame: how much of the blade is through the side of it, and how far her fist is from the handle while it is on its way)
    const r=await p.evaluate(()=>{const NC=ArmsLook.NONCADO,T=[...NC.sheath,...NC.tail],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sub=(a,b)=>a.map((v,i)=>v-b[i]),at=(m,i)=>[0,1,2].map(j=>m.matrix.elements[i*4+j]),
        off=(P,A,B)=>{const d=sub(B,A),v=sub(P,A),t=Math.max(0,Math.min(1,dot(v,d)/dot(d,d)));return Math.hypot(...v.map((q,i)=>q-d[i]*t));};
      const begin=()=>{if(S.story)storyQuit();document.body.classList.remove('story');Object.assign(S.cfg.foes[0],{seed:7391,weapon:'dagger',skill:5,temper:'plain'});S.cfg.n=1;S.cfg.crew=false;S.cfg.ally.on=false;S.backroom=S.deep=false;S.introOn=true;S.auto=true;S.arenaKey='restaurant';S.F=[];rosterBuild();S.F[1].name='Steeliea';restart();return S.F[1];};
      const watch=F=>{const W={n:0,through:-9,fist:0,out:0,leg:0,other:99,words:99,in:false,hand:false,look(){step(1,1);const f=THREED.figOf(F),R=f&&f.thigh;if(!R){W.none=true;return;}const a=at(R.sheath,3),x=at(R.sheath,0),y=at(R.sheath,1),z=at(R.sheath,2),m=a.map((v,i)=>v+x[i]*9),J=f.j3;
          W.leg=Math.max(W.leg,off(m,J.hip[0],J.K[0]));W.other=Math.min(W.other,off(m,J.hip[1],J.K[1]));W.in=R.knife.visible;W.hand=!R.knife.visible&&!!f.other;if(!W.in)return;
          const X=at(R.knife,0),Y=at(R.knife,1),Z=at(R.knife,2),o=at(R.knife,3),e=-dot(sub(o,a),x)-NC.seat[0];W.out=Math.max(W.out,e);W.words=Math.min(W.words,-dot(Z,sub(a,J.hip[0])));
          for(const b of NC.blade)for(const s of [b[1],b[2]]){const v=sub(o.map((q,i)=>q+X[i]*b[0]+Y[i]*s),a),u=dot(v,x);if(u<.3)continue;const q=NC.row(T,Math.min(u,23.3)),h=dot(v,y);W.through=Math.max(W.through,q[1]-h,h-q[2],Math.abs(dot(v,z))-q[3]);}
          if(e>.25){W.n++;W.fist=Math.max(W.fist,Math.hypot(...sub(f.hand,o.map((q,i)=>q-X[i]*NC.hold))));}}};return W;},say=W=>({n:W.n,through:+W.through.toFixed(2),fist:+W.fist.toFixed(2),out:+W.out.toFixed(1),leg:+W.leg.toFixed(1),other:+W.other.toFixed(1),words:+W.words.toFixed(1),in:W.in,hand:W.hand,none:W.none});
      const out={};let F=begin();{const W=watch(F);W.look();out.waits=W.in;for(let i=0;i<70&&!W.hand;i++)W.look();out.fight=say(W);out.des=F.wdes;out.name=F.wp.name;out.faces=F.facing;}
      cutStart('hold',(function*(){for(;;)yield;})());F.action=null;F.sheath=null;F.facing=1;F.build();step(60);
      for(const way of [false,true]){const W=watch(F),g=thighAct(F,way);for(let i=0;i<140&&!g.next().done;i++)W.look();step(20);W.look();out[way?'drawn':'back']=say(W);}
      const m0=THREED.count().memory.geometries;out.err=THREED.err;out.shapes=m0;return out;});
    const ok=w=>w&&!w.none&&w.n>=4&&w.out>12&&w.through<.2&&w.fist<2.2&&w.leg<9&&w.other>w.leg+3&&w.words>0;
    expect('Steeliea carries Non Cado in its sheath on the outside of her right thigh, the words Non Cado outward',r.des==='crew:noncado'&&r.name==='Non Cado'&&r.waits&&[r.fight,r.back,r.drawn].every(w=>w&&w.leg<9&&w.other>w.leg+3&&w.words>0),J(r));
    expect('she draws it as a fight begins, and in a scene puts it back and draws it again: her fist on the handle all the way, and no part of the blade through the side of its sheath',ok(r.fight)&&r.fight.hand&&ok(r.back)&&r.back.in&&ok(r.drawn)&&r.drawn.hand&&!r.err&&!pe.length,J([r,pe.slice(0,3)]));
    await c.close();});

  await part('the wire and both knives',async()=>{const{p,c,pe}=await open();
    const r=await p.evaluate(()=>{if(S.story)storyQuit();document.body.classList.remove('story');Object.assign(S.cfg.foes[0],{seed:7201,weapon:'sword',skill:3,temper:'plain'});Object.assign(S.cfg.ally,{seed:7391,weapon:'dagger',skill:5});S.cfg.n=1;S.cfg.crew=false;S.cfg.ally.on=true;S.backroom=S.deep=false;S.introOn=false;S.auto=S.storyAuto=false;S.tableOn=S.divOn=false;S.arenaKey='street';S.F=[];rosterBuild();S.F.find(f=>f.ally).name='Steeliea';restart();
      const I=hero(),A=S.F.find(f=>f.ally),D=S.F.find(f=>f.team===1),at=(f,x,z,fa)=>{f.station=x;f.lane=f.dep=f.stepDep=z;f.vdep=0;f.facing=fa;f.build();};for(const f of[A,D]){f.maxHp=f.hp=999;f.foot=footMaxOf(f);}I.ready=1e6;at(I,40,20,1);at(A,200,100,1);at(D,350,100,-1);A.tgt=D.idx;D.tgt=A.idx;step(30,1);
      THREED.fell={};const W=THREED.wires,n0=W.n||0,out={left:!!THREED.figOf(A).leftIn,before:n0,on:0,with:0,without:0};HUNT.force={in:'',mid:'',cut:'windup',ans:'snag',out:'slink'};const g=S.game;g.phase='input';g.active=A.idx;g.aiAt=null;A.ready=0;command(A.idx,'slash');
      for(let i=0;i<260&&(i<4||g.phase==='exchange');i++){const n=W.n||0;step(1,1);const d=(W.n||0)-n;if(A.thorn&&A.thorn.D){out.on++;out.with+=d?1:0;}else out.without+=d;}HUNT.force=null;return{...out,parts:HUNT.log&&HUNT.log.beats,err:THREED.err||HUNT.err||null,fell:Object.keys(THREED.fell)};});
    expect('Steeliea has a knife in either hand, and the thorn wire is drawn in 3D while it is out and at no other time',r.left&&!r.before&&r.on>15&&r.with>=r.on*.8&&!r.without&&!r.err&&!r.fell.length&&!pe.length,J([r,pe.slice(0,3)]));await c.close();});

  await part('the guests at the ball',async()=>{const{p,c,pe}=await open();
    // (his word, 30 December 2026: "each one is unique". The band and the two at the door are not guests. In the room, filmed from above, with all of them in it: the pictures they
    // wear have to load, which wants the page left alone between frames)
    const r=await p.evaluate(()=>{scene('ball',41);step(4,4);S.auto=S.storyAuto=false;const B=THREED.reel.ball;B.shots.x_all=()=>({p:[450,330,560],t:[450,0,-90],fov:74,who:'KL',shake:0,all:true});S.cut=null;S.fade=0;S.ball.people='mingle';S.ball.lookK=0;
      cutStart('test:all',(function*(){letter(0);ufilm('x_all',600);for(;;)yield*wait(60);})(),{});step(2,2);const L=DRESS.made.map(d=>({id:d[0],r:d[1],on:d[2],hair:d[2].match(/h:\w+/)[0],face:d[3],mask:d[4]})),two=f=>{const m={},o=[];for(const l of L){const k=l.r+f(l);if(m[k])o.push(m[k]+' '+l.id);m[k]=l.id;}return o;};
      const by={},staff=[];for(const e of crowdScene(S.t).list){const w=e.who;if(w.fit==null){staff.push(w.id);continue;}(by[w.r+w.fit]=by[w.r+w.fit]||[]).push(w.id);}
      return{made:L.length,on:two(l=>l.on),mask:two(l=>l.mask),head:two(l=>l.face+l.hair),worn:Object.values(by).filter(v=>v.length>1),guests:Object.keys(by).length,staff:staff.length,seen:L.filter(l=>!Object.values(by).some(v=>v.includes(l.id))).map(l=>l.id)};});
    expect('nobody at the ball wears what somebody else wears, none of those made up shares a mask, or both a face and a hairstyle, and each of them is in the room',r.made>=101&&r.guests>=137&&!r.on.length&&!r.mask.length&&!r.head.length&&!r.worn.length&&!r.seen.length&&r.staff<=12,J(r));
    let ready=false;for(let i=0;i<150&&!ready;i++){ready=await p.evaluate(()=>{step(1,1);return THREED.reel.ball.dressed();});if(!ready)await p.waitForTimeout(200);}
    const q=await p.evaluate(()=>{const n0=THREED.reel.ball.n;step(3,1);const B=THREED.reel.ball;return{who:B.who,drawn:B.n-n0,shot:B.shot,err:THREED.err||null,fell:Object.keys(THREED.fell)};});
    expect('all of them are made and drawn in one filmed picture, and nothing fails in it',ready&&q.shot==='x_all'&&q.drawn>0&&q.who>=120&&!q.err&&!pe.length,J([ready,q,pe.slice(0,3)]));await c.close();});

  await part('the groove band on the lift',async()=>{const{p,c,pe}=await open();
    // (his word, 31 December 2026: "All looks great to me!") The five desert elves: where they stand once the lift is up, that each has clothes and a pose of his own, and how they play. A
    // hit that is there from one frame to the next is seen as a jump (the first sketch's rhythm guitarist's head went down 14 cm in one), and a stick that is not down on the beat as a miss
    const r=await p.evaluate(()=>{scene('ball',41);step(4,4);S.auto=S.storyAuto=false;S.cut=null;S.fade=0;const B=S.ball;B.people='mingle';B.lift=1;const five={drums:'bdrum',bass:'bbass',gtr1:'blead',gtr2:'brhy',decks:'bdj'},L=BALL.lift,sc=crowdScene(S.t),on=sc.list.filter(e=>five[e.who.id]);
      B.lift=0;const none=crowdScene(S.t).list.filter(e=>five[e.who.id]).length;B.lift=1;
      const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),jump={},bad=[],at={};for(const e of on){const k=five[e.who.id],H=DANCE.HOUSE[e.who.r];let was=null,most=[0,''];
        for(let i=0;i<60*20;i++){const b=i/60*1.9,q=crowdPose(k,H,i/60,0,Math.max(.001,b)),J=DANCE.joints(q),v={rightHand:q.H[0],leftHand:q.H[1],rightElbow:J.E[0],leftElbow:J.E[1],rightKnee:J.K[0],leftKnee:J.K[1],head:q.head};for(const n in v){if(!v[n].every(Number.isFinite))bad.push(k+' '+n);if(was){const d=D(v[n],was[n]);if(d>most[0])most=[+d.toFixed(2),n+' at beat '+b.toFixed(2)];}}was=v;}jump[k]=most;}
      const H=DANCE.HOUSE.m,y=(b,i)=>+crowdPose('bdrum',H,1,0,b).H[i][1].toFixed(2);at.hat=[8,8.5,9,9.5,10,10.5].map(b=>y(b,0));at.drum=[9,11,13].map(b=>y(b,1));at.ready=[y(0,0),y(0,1)];at.up=[y(8.3,0),y(10.4,1)];
      return{n:on.length,none,worn:new Set(on.map(e=>e.who.r+e.who.fit)).size,pose:on.every(e=>e.who.pose===five[e.who.id]),in:on.every(e=>e.x>L.x0&&e.x<L.x1&&-e.z>L.d0&&-e.z<L.d1&&Math.abs(e.y-L.up)<.01),bare:on.every(e=>!e.who.mask),skin:on.every(e=>e.who.look.skin==='#3b2d3d'),bad,jump,at};});
    expect('the five of the groove band are on the lift once it is up and not before, each with clothes and a pose of his own, no masks, and Ilyas\'s skin',r.n===5&&!r.none&&r.worn===5&&r.pose&&r.in&&r.bare&&r.skin,J(r));
    expect('nothing of them jumps between two frames as they play: a hand, elbow, knee or head goes no more than six units',!r.bad.length&&Object.values(r.jump).every(m=>m[0]>0&&m[0]<6),J([r.bad.slice(0,4),r.jump]));
    expect('the drummer\'s stick is on the hat at every eighth and on the drum on two and four, where they are when he is ready, and lifted between',r.at.hat.every(v=>Math.abs(v-r.at.ready[0])<.1)&&r.at.drum.every(v=>Math.abs(v-r.at.ready[1])<.1)&&r.at.up[0]>r.at.ready[0]+3&&r.at.up[1]>r.at.ready[1]+3,J(r.at));
    await p.evaluate(()=>{const B=THREED.reel.ball;B.shots.x_five=()=>({p:[1120,154,-26],t:[1118,100,-345],fov:58,who:'',shake:0});cutStart('test:five',(function*(){letter(0);ufilm('x_five',600);for(;;)yield*wait(60);})(),{});step(2,2);});
    let ready=false;for(let i=0;i<150&&!ready;i++){ready=await p.evaluate(()=>{step(1,1);return THREED.reel.ball.dressed();});if(!ready)await p.waitForTimeout(200);}
    const q=await p.evaluate(()=>{const n0=THREED.reel.ball.n;step(3,1);const B=THREED.reel.ball;return{drawn:B.n-n0,shot:B.shot,err:THREED.err||null,fell:Object.keys(THREED.fell)};});
    expect('they are made and drawn, playing, in a filmed picture, and nothing fails in it',ready&&q.shot==='x_five'&&q.drawn>0&&!q.err&&!pe.length,J([ready,q,pe.slice(0,3)]));await c.close();});

  await part('the security office and the Aria Duet',async()=>{const{p,c,pe}=await open();
    // (his word, 31 December 2026: "slide operated so the slides of the handguns should go back when fired"; and the rule that no weapon is painted: in the case too they are the 3D ones)
    let pics=false;for(let i=0;i<150&&!pics;i++){pics=await p.evaluate(()=>{EnvLook.picsAsk('service');return EnvLook.picsReady('service');});if(!pics)await p.waitForTimeout(100);}
    const r=await p.evaluate(()=>{const A=EnvLook.pic('service'),out={has:A?Object.keys(A.im).sort().join():''},T3=THREED,pi=T3.pistol;let n=0,bad=0;T3.pistol=function(...a){const k=pi.apply(this,a);n++;if(!k)bad++;return k;};
      scene('wing',41);for(let i=0;i<1500&&!(S.ex&&S.ex.on&&!S.cut);i++){if(S.cut&&S.cut.skip)cutSkip();step(2,0);}S.auto=S.storyAuto=false;const K=hero(),W=S.wing;W.inside=true;putAt(K,WING.at.case[0],WING.at.case[1],1);S.cam=null;step(40,2);exRun(S.ex.spots.find(s=>s.id==='case'));step(120,20);out.shut=[W.case,W.guns,n];
      for(let i=0;i<900&&S.cut;i++)step(1,30);n=0;step(20,1);out.open=[W.case,W.guns,n,!!K.holsters,!!S.story.flags.pistols];out.bad=bad;T3.pistol=pi;return out;});
    expect('the case has the pair in it as they are in his hands, in 3D, till he takes them',/case,charge,cover,desk,hall,office/.test(r.has)&&r.shut[0]===0&&r.shut[1]&&r.shut[2]>=2&&!r.bad&&r.open[0]===1&&!r.open[1]&&!r.open[2]&&r.open[3]&&r.open[4],J([pics,r]));
    const q=await p.evaluate(()=>{THREED.fell={};scene('order',41);for(let i=0;i<6000&&!(S.story.step==='fight'&&!S.cut&&S.game.phase==='input'&&S.game.active===0);i++){if(S.say)S.say.adv=true;step(1,0);}S.auto=S.storyAuto=false;const K=hero(),back=()=>{const f=THREED.figOf(K),R=f&&f.other,g=m=>m&&m.userData.gun?-Math.min(...m.userData.gun.map(o=>o.matrix.elements[12])):-1;let L=null;if(f)for(const[it,m]of f.lent)if(it!==R&&m.userData.gun)L=m;return[g(f&&f.lent.get(R)),g(L)];};
      step(4,1);const out={still:back(),max:[0,0],first:null,t:[],jam:0};K.duetAt=null;K.duetN=0;command(0,'double');for(let i=0;i<400&&S.game.phase==='exchange';i++){step(1,1);const b=back();for(const k of[0,1]){if(b[k]>.5&&out.first==null)out.first=k;out.max[k]=Math.max(out.max[k],b[k]);}}
      step(40,1);out.t=(K.duetAt||[]).slice();out.home=back();out.err=THREED.err||null;out.fell=Object.keys(THREED.fell);return out;});
    expect('a double tap: his left goes first and then his right, the slide of each runs back as it fires and is home again after, and nobody in the hallway is painted',q.first===1&&q.t.length===2&&q.t[1]<q.t[0]&&q.max.every(v=>v>3.5&&v<4.6)&&q.still.every(v=>Math.abs(v)<.01)&&q.home.every(v=>Math.abs(v)<.01)&&!q.err&&!q.fell.length&&!pe.length,J([q,pe.slice(0,3)]));await c.close();});

  await part('Ilyas, gone over',async()=>{const{p,c,pe}=await open();
    // (all of it in his head's own measure, chin to crown: how that goes into his trunk, how broad his hair stands, how far over the crown, how much brow is under it. The hair as it was before he had it trimmed: 1.46, .62, .36; his head before: .478)
    const r=await p.evaluate(()=>{if(S.story)storyQuit();document.body.classList.remove('story');Object.assign(S.cfg.hero,{weapon:'elven',skill:5});S.cfg.n=1;S.cfg.crew=false;S.cfg.ally.on=false;S.backroom=S.deep=false;S.introOn=false;S.auto=S.storyAuto=false;S.tableOn=S.divOn=false;S.arenaKey='street';S.F=[];rosterBuild();restart();
      THREED.fell={};step(30,10);const F=S.F[0],f=THREED.figOf(F);if(!f||!f.head)return{none:1};const at=m=>m.geometry.attributes.position,P=at(f.head),Q=at(f.hair),e=f.head.matrix.elements,k=Math.hypot(e[4],e[5],e[6]);let crown=-99,chin=99,hx=0,top=-99,low=99;
      for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=Math.abs(P.getZ(i));if(z<5.5&&y>crown)crown=y;if(x>3&&z<2.2&&y<chin)chin=y;}
      for(let i=0;i<Q.count;i++){const x=Q.getX(i),y=Q.getY(i),z=Q.getZ(i);hx=Math.max(hx,Math.abs(z));top=Math.max(top,y);if(x>4&&z<-.4&&z>-2.5)low=Math.min(low,y);}
      const T=f.hair.geometry.attributes.hroot;let own=0,held=0;for(let i=0;i<T.count;i++)T.getW(i)>0?own++:held++;const L=crown-chin,out={locks:own,held,lean:+Math.hypot(...f.blown.b).toFixed(2),kit:f.K.name,head:+(L*k/F.body.torso).toFixed(3),broad:+(2*hx/L).toFixed(3),over:+((top-crown)/L).toFixed(3),brow:+((crown-low)/L).toFixed(3)};
      // the painter of the arc-blade: how often it is asked while the blade is in his hand, on the floor, and on the floor with the figures off
      let n=0;const arc=ArmsLook.arc;ArmsLook.arc=function(){n++;return arc.apply(this,arguments);};const count=fn=>{const a=n;fn();return n-a;};
      try{const B=f.blade&&f.blade.mesh&&at(f.blade.mesh);out.points=B?B.count:0;out.hand=count(()=>step(12,2));const it=dropWeapon(F,1,true);it.b.px=it.b.x-4;out.key=it.key;step(90,30);out.floor=count(()=>step(12,2));THREED.on=false;out.off=count(()=>step(12,2));}finally{THREED.on=true;ArmsLook.arc=arc;}
      return{...out,err:THREED.err,fell:Object.keys(THREED.fell)};});
    expect('Ilyas\'s head is the size that was picked for him',r.kit==='Ilyas'&&r.head>.43&&r.head<.46,J([r.kit,r.head]));
    expect('his hair is no fuller than that head carries, and starts clear of his brow',r.broad<1.3&&r.over<.6&&r.brow<.33,J([r.broad,r.over,r.brow]));
    expect('his locks hang each from its own root over a sheet that stays on his skull, and are at rest when he stands',r.locks>4000&&r.held>1000&&r.lean<1,J([r.locks,r.held,r.lean]));
    expect('his arc-blade is the model in his hand and on the floor, and the painting only when the figures are off',r.key==='elven'&&r.points>500&&!r.hand&&!r.floor&&r.off>0&&!r.err&&!pe.length,J([r,pe.slice(0,3)]));await c.close();});

  await part('the Pit',async()=>{const{p,c,pe}=await open();const R=[];
    for(const [key,n] of [['roof1',500],['kitchen1',900],['backroom',900],['lostprop',900],['yard1',1100],['list',900],['yardroam',500],['lane1',700],['stairsup',900],['shelfstair',500],['shelf',900],['stairsdown',400],['toll',1900],['tamm',1700],['night',900],['sh1',1100],['sh6',800]]){
      R.push(await p.evaluate(([key,n])=>{THREED.fell={};const n0=THREED.n;scene(key,41);let over=0,crate=0;const who=new Set();
        for(let i=0;i<n/25&&S.story&&S.story.key===key;i++){step(25,25);const m=THREED.count();over=Math.max(over,m.live-S.F.length);for(const f of S.F)if(THREED.figOf(f))who.add(f.pitCast||f.name);if(S.act1&&S.act1.crate&&S.act1.crate.held)crate++;}
        const m=THREED.count();return{key,drawn:THREED.n-n0,fell:Object.keys(THREED.fell),who:[...who],err:THREED.err,over,crate,spare:m.spare,shapes:m.memory?m.memory.geometries:0};},[key,n]));}
    expect('in every scene of Act I everyone is drawn in 3D, and nobody on the stage is painted',R.every(r=>r.drawn>8&&!r.fell.length),R.map(r=>r.key+' '+r.drawn+(r.fell.length?' painted: '+r.fell:'')).join(', '));
    const seen=new Set(R.flatMap(r=>r.who)),miss=await p.evaluate(()=>Object.keys(ACT1_CAST));
    expect('each of the Pit\'s people has been seen, and Tamm with the crate in her arms',miss.every(w=>seen.has(w))&&R.some(r=>r.crate),J(miss.filter(w=>!seen.has(w))));
    expect('nothing failed in the drawing there, and the figures of those who have gone are let go',R.every(r=>!r.err&&r.over<=2&&r.spare<=6&&r.shapes<420)&&!pe.length,J([R.filter(r=>r.err||r.over>2||r.spare>6||r.shapes>=420).map(r=>[r.key,r.err,r.over,r.spare,r.shapes]),pe.slice(0,3)]));
    // (his things one at a time, on the canvas the gear screen draws him on; and which side of him the arm is, both ways round)
    const g=await p.evaluate(()=>{scene('lostprop',41);step(900,0);THREED.fell={};const cv=document.createElement('canvas');cv.style.cssText='position:fixed;left:0;top:0;width:300px;height:260px';document.body.appendChild(cv);const px=()=>{const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let h=0;for(let i=0;i<d.length;i+=16)h=(h*31+d[i]+d[i+1]*3+d[i+2]*7)|0;return h;};
      const base=gearDefault();a1FigDraw(cv,kitWear(base));const h0=px(),same=[];for(const id in GEAR){const s=GEAR[id].slot;if(base[s]===id)continue;const n0=THREED.n;a1FigDraw(cv,kitWear({...base,coat:s==='body'||s==='belt'?'nocoat':base.coat,[s]:id}));if(px()===h0||THREED.n===n0)same.push(id);}
      cv.remove();const fell=Object.keys(THREED.fell),side=[];scene('list',41);step(420,0);const K=hero();for(const fa of [1,-1]){K.facing=fa;K.build();render();const f=THREED.figOf(K);side.push(Math.sign(f.W(f.j3.S[0])[2]-f.W(f.j3.S[1])[2])*Math.sign(Math.cos(f.a)));}return{same,fell,side,err:THREED.err};});
    expect('everything the gear has is on him in 3D, and is seen',!g.same.length&&!g.fell.length&&!g.err,J(g));
    expect('the arm he has is his left: away from the viewer as he faces right, toward him as he faces left',g.side.every(v=>v===-1),J(g.side));
    const q=await p.evaluate(()=>{scene('stairsdown',41);step(150,30);step(30,1);const n0=THREED.n,F=S.F.filter(f=>f.npc&&f.pitCast);step(40,1);return{people:F.length,drawn:THREED.n-n0,all:40*(F.length+1)};});
    expect('the beggars, who only sit there, are drawn again no more than one time in three',q.people>=6&&q.drawn<40+(q.all-40)*.34,J(q));
    await c.close();});

  await part('the ride between',async()=>{const{p,c,pe}=await open();
    const r=await p.evaluate(()=>{scene('chase',41);let g=0;const L0=()=>S.F.find(f=>f.leads);while(S.story.key==='chase'&&S.story.step!=='outro'&&g++<9000)step(1,0);
      const L=L0(),o={outro:S.story.step==='outro',alive:!!L&&!L.dead&&L.hp>=1,broke:!!(L&&L.broke),under:0,top:0,tuck:0,cuts:0,drawn:0};g=0;const n0=THREED.n;
      while(!(S.story.key==='highway'&&S.story.step==='fight')&&g++<3200){step(1,12);const K=hero(),B=K.mount,q=S.dive&&S.dive.lorry;if(!B)continue;
        // (as high as the bars stand, leaned over, while any of the lorry's width is over him: 90 each way of its middle)
        if(q&&Math.abs(q.z-DIVE.K.z(S.dive.t))<90){const a=Math.abs(B.vroll||0);o.under++;o.top=Math.max(o.top,88*Math.cos(a)+30*Math.sin(a));}
        if(S.story.sky!=null)o.tuck=Math.max(o.tuck,K.rideLean||0);}
      const R=S.F[1];Object.assign(o,{drawn:THREED.n-n0,fight:S.story.step==='fight',leads:!!R.leads&&!R.dead&&!R.npc&&!!R.mount,first:R.name,left:[S.dive,S.slowR,V11.rideCam,hero().rideArm,hero().rideLean].filter(v=>v!=null).length,err:THREED.err});return o;});
    expect('the pack leader cannot be killed on the Avenue: he breaks off, and is the first of the riders on the Tower Road',r.outro&&r.alive&&r.broke&&r.fight&&r.leads&&r.first==='Pack leader',J(r));
    expect('Ilyas goes under the lorry flat, with room over him: its underside stands at 72 and nothing of the bike over 50 while it is above him',r.under>8&&r.top>0&&r.top<50,J([r.under,+r.top.toFixed(1)]));
    expect('he leans over the bars through the bend; the ride leaves nothing of itself on them for the fight',r.tuck>.8&&!r.left&&!r.err&&!pe.length,J([+r.tuck.toFixed(2),r.left,r.err,pe.slice(0,2)]));
    const s=await p.evaluate(()=>[0,90,200,330,520,700,900,1100,1180,1240,1330,1420].map(n=>{scene('highway',41);step(n+1,40);const was=S.dive?'under':UFILM.view?UFILM.view.name:S.hwy&&S.hwy.phase;if(S.cut&&S.story.step!=='fight')cutSkip();step(3,1);const K=hero();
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
        const out=[];for(const [key,sd] of [['kitchen',7],['deep',11],['lobby',5],['toll',3]]){let a=sd;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;S.storyAuto=true;S.auto=true;storyBegin(key,{auto:true});
          for(let i=0;i<6;i++){step(260);out.push(key+' '+S.t.toFixed(3)+' '+mark());}}return{out,n:three?THREED.n:0,err:three?THREED.err:null};},three);await p.context().close();return out;};
    const A=await run(true),B=await run(false);let k=A.out.findIndex((r,i)=>r!==B.out[i]);
    expect('the Kitchen, the Deep Station, the lobby and the toll from the same seeds go the same way in 3D and painted, to a hundredth of a unit at every joint',k<0&&A.out.length===24&&A.n>100&&!A.err,k<0?A.n+' figures drawn':J([k,A.out[k].slice(0,160),B.out[k].slice(0,160)]));});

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

  // (a film that hands over, 'home', the platform's 'in', the roof's 'over': the picture's middle, small, at the film's last and at the next that is not
  // its own, and how far apart the two are, of 255; and how far that next one is from where the last shot began, which is what a plain cut would read, 20
  // to 45. The deep station reads the most, 18: the fight's own lens is already on its way)
  const JOIN=()=>{const c=document.createElement('canvas');c.width=24;c.height=16;const x=c.getContext('2d',{willReadFrequently:true});let last=null,first=null;window.__joins=[];
    const take=()=>{x.drawImage(cv,cv.width*.06,cv.height*.24,cv.width*.88,cv.height*.46,0,0,24,16);return x.getImageData(0,0,24,16).data;},far=(a,q)=>{let d=0;for(let i=0;i<a.length;i++)if(i%4<3)d+=Math.abs(a[i]-q[i]);return +(d/a.length*4/3).toFixed(1);};
    window.joinFirst=()=>{first=take();};window.joinLast=()=>{last=take();};window.joinNext=name=>{const q=take();__joins.push([name,last?far(last,q):-1,first?far(first,q):-1]);first=last=null;};};
  const joined=(L,n)=>L.length===n&&L.every(([k,d,cut])=>d>=0&&d<22&&d<cut*.65);
  // (the train filmed in the round, spike/three/reel.js, and how he walks in it, walk.js: from the platform to the lobby on auto, in 3D and painted.
  // The numbers are his soles' in the shot down the flatcar's deck: over the deck, and how far a foot that lies flat moves from one picture to the next)
  await part('the train',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      await p.evaluate(JOIN);await p.evaluate(()=>{S.soundOn=false;let a=7,now=1e7,n=0,last=null,at='',ending=false;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;
        const T=window.THREED,R=render,o=window.__o={asked:[],drawn:{},marks:[],low:9,high:-9,slide:0,feet:0};if(T)T.reel.st.auto=false;let was=[null,null];
        const soles=()=>{const G=T.reel.st.at,h=G&&G.R.him;if(!h)return;let least=9;h.f.shoe.forEach((m,i)=>{m.updateWorldMatrix(true,false);const P=m.geometry.attributes.position,v=m.position.clone();let lo=1e9,toe=-1e9,heel=1e9,ty=9,hy=9;const V=[];for(let k=0;k<P.count;k++){v.fromBufferAttribute(P,k).applyMatrix4(m.matrixWorld);V.push([v.x,v.y]);lo=Math.min(lo,v.y);toe=Math.max(toe,v.x);heel=Math.min(heel,v.x);}
          // (the under side of it at either end, whatever stands over that: a boot is as far back at its top as at its heel)
          for(const[x,y]of V){if(x<heel+2)hy=Math.min(hy,y);if(x>toe-3)ty=Math.min(ty,y);}
          o.low=Math.min(o.low,lo);least=Math.min(least,lo);const flat=hy<.4&&ty<.4?heel:null;if(flat!=null&&was[i]!=null){o.slide=Math.max(o.slide,Math.abs(flat-was[i]));o.feet++;}was[i]=flat;});o.high=Math.max(o.high,least);};
        S.storyAuto=true;S.auto=true;storyBegin('platform',{auto:true});
        window.run=k=>{try{while(k-->0&&n<16000&&S.story&&S.story.key!=='lobby'&&!S.story.ended){n++;now+=1000/60;const v=UFILM.view&&UFILM.view.name,cut=v!==last;last=v;if(v&&cut)o.asked.push(v);const deck=T&&v==='deck',end=T&&v==='home'&&S.t-UFILM.view.t0>UFILM.view.dur-.05,next=ending&&!v;ending=!!end||ending&&!!v;if(!deck)was=[null,null];
            render=T&&cut&&v||end||next||deck&&n%2===0||n%300===0?()=>{R();if(cut&&v==='home')joinFirst();if(end&&UFILM.view)joinLast();if(next)joinNext(S.story.key);if(T&&v&&(v==='home'?T.reel.home:T.reel.st).shot===v)o.drawn[v]=1;if(deck&&UFILM.view&&UFILM.view.name==='deck')soles();}:()=>{};const f=window.__raf;window.__raf=null;f(now);
            {const t=S.story.train,G=T&&T.reel.st.at;o.decks=o.decks||{};if(t&&t.cars&&!o.decks[S.story.key]&&(!T||v&&T.reel.st.shot===v&&G&&G.tr))o.decks[S.story.key]=[Math.round(trainDeck(t,0).x1-trainDeck(t,t.cars-1).x0),t.cars,T?G.tr.cars.length:t.cars];if(S.story.key==='line')o.deck=Math.round(914-LINE_REAR);}
            const w=S.story.key+'/'+S.story.step;if(w!==at){at=w;o.marks.push(w+' '+S.t.toFixed(3)+' '+S.F.map(f=>f.name+':'+f.hp+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|'));}}}finally{render=R;}return n<16000&&S.story&&S.story.key!=='lobby'&&!S.story.ended;};});
      while(await p.evaluate(()=>run(600)));const out=await p.evaluate(three=>Object.assign(__o,{end:S.story.key,joins:__joins,err:three?THREED.err:null}),three);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),missed=A.asked.filter(k=>!A.drawn[k]),k=A.marks.findIndex((m,i)=>m!==B.marks[i]);
    expect('the train in the round: every picture its three places ask for is drawn, from the lift\'s doors to the lift going up',A.end==='lobby'&&A.asked.length>30&&!missed.length&&!A.err&&!A.pe.length&&A.asked.slice(0,4).join(' ')==='doors blast reveal deck'&&A.asked.slice(-2).join(' ')==='rise up',J([A.asked.join(' '),missed,A.err,A.pe]));
    expect('and it is only filmed: painted, everyone is where he was to a hundredth of a unit as each part of each place begins',k<0&&A.marks.length===B.marks.length&&A.marks.length>6&&!B.pe.length,k<0?A.marks.length+' of them':J([A.marks[k].slice(0,120),(B.marks[k]||'').slice(0,120)]));
    expect('her deck is as long standing at either station as it is on the line, in the round and painted',[A,B].every(q=>q.deck>800&&['platform','deep'].every(k=>q.decks[k]&&Math.abs(q.decks[k][0]-q.deck)<40&&q.decks[k][1]===q.decks[k][2])),J([A.deck,A.decks,B.decks]));
    // (as many of them as were filmed: the trolley comes in the fight on auto or it does not)
    expect('the line\'s film and the deep station\'s end on the picture the fight begins with',joined(A.joins,A.asked.filter(k=>k==='home').length)&&['line','deep'].every(k=>A.joins.some(j=>j[0]===k)),J(A.joins));
    expect('he walks down the flatcar on his soles: never a unit into the deck nor both feet off it, and a foot that lies flat stays where it is',A.feet>20&&A.low>-1&&A.high<.8&&A.slide<.3,J({low:+A.low.toFixed(2),high:+A.high.toFixed(2),slide:+A.slide.toFixed(2),feet:A.feet}));});

  // (the opening, filmed as a ride: spike/three/dusk.js. The wheels' numbers are how far round the front one goes from one picture to the next at sixty
  // a second, forward: the eye can follow it, and slower while time is held over the crest)
  await part('the opening',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      const out=await p.evaluate(three=>{S.soundOn=false;let a=7,now=1e7,n=0,last=null,at='',was=null;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;
        const T=window.THREED,R=render,o={asked:[],drawn:{},marks:[],said:{},turn:{side:[],crest:[]},hair:[],high:0,skips:{}},W=()=>T.reel.dusk.at.R.him,frame=draw=>{now+=1000/60;render=draw?R:()=>{};const f=window.__raf;window.__raf=null;f(now);};if(T)T.reel.dusk.auto=false;
        const go=()=>{storyMenu(false);S.storyAuto=true;S.auto=true;storyBegin('sundown',{auto:true});};
        try{go();while(n<6000&&S.story&&!(S.story.key==='field'&&S.story.step==='fight')){n++;const v=UFILM.view&&UFILM.view.name,cut=v!==last,u=v?S.t-UFILM.view.t0:0,near=T&&(v==='side'&&u>1&&u<1.08||v==='crest'&&u>1&&u<1.08);last=v;if(v&&cut)o.asked.push(v);if(!near)was=null;const word=S.story.key==='sundown'&&S.say&&!o.said[S.say.text]&&S.t-S.say.t0>1.9;
            frame(T&&cut&&v||near||word||n%400===0);if(T&&v&&T.reel.dusk.shot===v)o.drawn[v]=1;if(word){const e=document.getElementById('stSay'),r=e.getBoundingClientRect();o.said[S.say.text]=!e.hidden&&r.height>20&&r.bottom<=innerHeight+1&&document.getElementById('stLine').textContent.length>8;}
            if(near){const m=W().f.bike.wf.matrix.elements,q=Math.atan2(m[1],m[0]);if(was!=null)o.turn[v].push(+Math.atan2(Math.sin(was-q),Math.cos(was-q)).toFixed(3));was=q;if(v==='side')o.hair=W().f.blown.b.map(x=>+x.toFixed(2));if(v==='crest')o.high=Math.max(o.high,W().s.p.y-T.reel.dusk.road(W().s.p.x));}
            const w=S.story.key+'/'+S.story.step;if(w!==at){at=w;o.marks.push(w+' '+S.t.toFixed(3)+' '+S.F.map(f=>f.name+':'+f.hp+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|'));}}
          if(three)for(const k of ['sun','face','city']){go();let i=0;while(i++<4000&&!(UFILM.view&&UFILM.view.name===k&&S.t-UFILM.view.t0>1.7))frame(0);S.cut.skipNow=true;for(let j=0;j<6;j++)frame(j===5);const K=hero();o.skips[k]=S.story.key==='field'&&!K.mount&&K.rideLean===undefined&&!K.rideArm&&K.headTurn===undefined&&!UFILM.view&&!S.story.sand&&!S.say;}}
        finally{render=R;}return Object.assign(o,{err:T?T.err:null});},three);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),missed=A.asked.filter(k=>!A.drawn[k]),k=A.marks.findIndex((m,i)=>m!==B.marks[i]),t=A.turn,ok=(L,a,z)=>L.length>1&&L.every(v=>v>a&&v<z);
    expect('the opening in the round: every shot of the ride is drawn, from the sun to the city',A.asked.join(' ')==='sun by side wheel air face crest city'&&!missed.length&&!A.err&&!A.pe.length,J([A.asked.join(' '),missed,A.err,A.pe]));
    // (his hair's lean, life.js: along his front, along his crown, to his right; 1 is half over)
    expect('his hair streams back off his brow in the wind of the ride',A.hair.length===3&&A.hair[0]<-.6&&A.hair[1]>-.2&&Math.abs(A.hair[2])<.8,J(A.hair));
    expect('his wheels turn as he rides, forward and slow enough to be seen to, and slower over the crest, both off the ground',ok(t.side,.12,.40)&&ok(t.crest,.02,.12)&&A.high>30,J([t,+A.high.toFixed(0)]));
    expect('his three lines are on the screen as he says them',Object.keys(A.said).length===3&&Object.values(A.said).every(Boolean),J(A.said));
    expect('skipped from the sun, from his face or from the city, the field begins with him on foot and nothing of the ride left on him',Object.values(A.skips).length===3&&Object.values(A.skips).every(Boolean),J(A.skips));
    expect('and it is only filmed: painted, everyone is where he was to a hundredth of a unit as the first fight begins',k<0&&A.marks.length===B.marks.length&&A.marks.length>=3&&!B.pe.length,k<0?A.marks.length+' of them':J([A.marks[k].slice(0,120),(B.marks[k]||'').slice(0,120)]));});

  // (the lobby, filmed: spike/three/volley.js, the coat cape.js. Where his hand is as he draws the coat across him is said from his head: before him, up, out to his right)
  await part('the lobby',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      await p.evaluate(JOIN);const out=await p.evaluate(three=>{S.soundOn=false;let a=7,now=1e7,n=0,last=null,at='',ending=false;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;
        const T=window.THREED,R=render,C=T&&T.reel.coat,o={asked:[],drawn:{},marks:[],hand:[],skips:{}},frame=draw=>{now+=1000/60;render=draw?R:()=>{};const f=window.__raf;window.__raf=null;f(now);};if(C)C.auto=false;
        const go=()=>{storyMenu(false);S.storyAuto=true;S.auto=true;storyBegin('lobby',{auto:true});};
        try{go();while(n<6000&&!(S.story.key==='lobby'&&S.story.step==='fight')){n++;const v=UFILM.view&&UFILM.view.name,cut=v!==last;last=v;if(v&&cut)o.asked.push(v);const his=T&&(v==='take'||v==='sweep'||v==='veil'),end=T&&v==='home'&&S.t-UFILM.view.t0>UFILM.view.dur-.05,next=ending&&!v;ending=!!end||ending&&!!v;
            frame(T&&cut&&v||end||next||his&&n%2===0||n%400===0);if(cut&&v==='home')joinFirst();if(end&&UFILM.view)joinLast();if(next)joinNext('lobby');if(T&&v&&(v==='home'?T.reel.home:C).shot===v)o.drawn[v]=1;
            if(his&&n%2===0&&C.shot===v&&C.at.R.him.f.capeTop){const h=C.at.R.him,f=h.f,q=h.at(f.j3.H[0]),g=f.cape.g,E=h.eyes.map(e=>e.p),top=f.capeTop,N=(g.R-1)*g.C;let hem=0,over=99;for(let c=0;c<g.C;c++)hem+=g.get(g.R-1,c)[1]/g.C;const M=f.root.matrix.elements[13];
              for(const e of E)for(const w of top)if(w[0]+f.root.matrix.elements[12]>e.x&&Math.abs(w[2]+f.root.matrix.elements[14]-e.z)<3)over=Math.min(over,e.y-w[1]-M);
              o.hand.push([v,S.t,q.x-h.head.x,q.y-h.head.y,q.z-h.head.z,hem+M,over]);}
            const w=S.story.key+'/'+S.story.step+'/'+(S.cut?S.cut.name:'');if(w!==at){at=w;o.marks.push(w+' '+S.t.toFixed(3)+' '+S.F.map(f=>f.name+':'+f.hp+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|'));}}
          if(three)for(const k of ['guns','sweep','dark','throw']){go();let i=0;while(i++<4000&&!(UFILM.view&&UFILM.view.name===k&&S.t-UFILM.view.t0>.3))frame(0);S.cut.skipNow=true;for(let j=0;j<6;j++)frame(j===5);const K=hero();o.skips[k]=S.story.step==='fight'&&K.coatOff&&!K.coatShield&&!(K.action&&K.action.end>9)&&!K.offstage&&!UFILM.view&&!(S.slowT>.06)&&!T.cape&&S.F.slice(2,5).every(f=>f.weaponKey==='baton');}
          // (the painted room: the glass each side of his doors)
          const c=document.createElement('canvas');c.width=1000;c.height=420;const x=c.getContext('2d',{willReadFrequently:true});EnvLook.S.lobby.paint(x);const A=EnvLook.S.lobby.wins().a,tint=(x0,x1,y0,y1)=>{const d=x.getImageData(x0,y0,x1-x0,y1-y0).data;let r=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];b+=d[i+2];}return +(r/b).toFixed(2);};o.glass=[tint(Math.round(A.x0),Math.round(A.x1),Math.round(A.y0),Math.round(A.y0+(A.y1-A.y0)*.6)),tint(750,892,66,226)];}
        finally{render=R;}return Object.assign(o,{joins:__joins,err:T?T.err:null});},three);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),missed=A.asked.filter(k=>!A.drawn[k]),k=A.marks.findIndex((m,i)=>m!==B.marks[i]);
    const H=A.hand,far=H.filter(h=>h[3]>5&&Math.hypot(h[2],h[4])>40),up=Math.max(...H.map(h=>h[5])),z=H[H.length-1]||[],step=Math.max(...H.slice(1).map((h,i)=>Math.hypot(h[2]-H[i][2],h[3]-H[i][3],h[4]-H[i][4])));
    expect('the lobby in the round: every shot is drawn, from the lift to his last line',A.asked.join(' ')==='cage boots guns eyes take sweep veil slug bite storm stand brass dark rags dry hush throw bare falls sable bill home'&&!missed.length&&!A.err&&!A.pe.length,J([A.asked.join(' '),missed,A.err,A.pe]));
    expect('and it ends on the picture the fight begins with',joined(A.joins,1),J(A.joins));
    expect('he draws the coat across him as a cape is drawn: from his hip, out to the side and over his head, the cloth up off the floor with it, and in front of his face, his eyes over the edge of it, the hem down again; his hand never jumps',
      H.length>60&&H[0][3]<-50&&far.length>1&&up>75&&z[2]>12&&Math.abs(z[3])<14&&Math.abs(z[4])<12&&z[5]<35&&z[6]>0&&z[6]<20&&step<20,J({n:H.length,from:H[0]&&+H[0][3].toFixed(0),far:far.length,up:+up.toFixed(0),to:z.slice(2).map(v=>+v.toFixed(1)),step:+step.toFixed(1)}));
    expect('skipped from the guns, from the sweep, from behind the coat or as he throws it, the fight begins with the coat off, the guns down and nothing of the scene left',Object.values(A.skips).length===4&&Object.values(A.skips).every(Boolean),J(A.skips));
    expect('and it is only filmed: painted, everyone is where he was to a hundredth of a unit as the fight begins',k<0&&A.marks.length===B.marks.length&&A.marks.length>=2&&!B.pe.length,k<0?A.marks.length+' of them':J([A.marks[k].slice(0,120),(B.marks[k]||'').slice(0,120)]));
    expect('in the painted room the night city is in the window by the lift alone, and past the brass doors is the lit glass of his office',A.glass[0]<.9&&A.glass[1]>1.5,J(A.glass));
  });

  await part('what the review found',async()=>{const{p,c,pe}=await open();
    const r=await p.evaluate(()=>{const o={},u=document.createElement('canvas');u.width=52;u.height=90;const x=u.getContext('2d',{willReadFrequently:true}),bright=()=>{x.drawImage(cv,0,0,52,90);const d=x.getImageData(0,0,52,90).data;let m=0;for(let i=0;i<d.length;i+=4)m+=d[i]+d[i+1]+d[i+2];return Math.round(m/(d.length*.75));};
      // the card: black as it comes, the place dim behind it, the place
      o.card=['chase','office'].map(k=>{scene(k,41);const b=[];step(2,1);b.push(bright());step(100,99);step(1,1);b.push(bright());step(80,79);step(1,1);b.push(bright());return b;});
      // the ramp: how bright the picture is as the ride under the viaduct ends, and half a second on
      scene('highway',41);let g=0;while(S.dive&&S.dive.t<DIVE.dur-.02&&g++<900||!S.dive&&g++<5)step(1,0);step(1,1);o.ramp=[bright()];step(40,39);step(1,1);o.ramp.push(bright());
      // the cuts between stages with no card: where the picture is, the moment the stage is up
      o.cuts=['shaft','lanternup','shaftfire','platform','gondola','officeback'].map(k=>{scene(k,41);const C=S.camCut;return k+':'+(UFILM.view?'film':C&&!C.k?'cut':'none');});
      const till=(f,n)=>{let g=0;while(!f()&&g++<n)step(1,0);return f();},cut=k=>()=>!!S.cut&&S.cut.name.includes(k);
      // the cleaver: how far the block goes, where the hand is on it while it is held, and that they stand either side of it
      scene('kitchen',41);till(()=>S.story.step==='fight',3000);S.story.turns=9;o.cleaver={on:till(cut('cleaver'),9000),slid:0,off:0,wrong:0,n:0};
      {const B0=tableBox(),K=hero(),O=S.F.find(f=>f.name==='Orrin'),t0=S.t;while(cut('cleaver')()&&S.blockAt&&o.cleaver.n<900){const B=tableBox(),h=K.p[HAF].x,q=o.cleaver;q.n++;q.slid=Math.max(q.slid,Math.abs(B.l-B0.l),Math.abs(B.r-B0.r));
          if((K.p[PEL].x-B.cx)*(O.p[PEL].x-B.cx)>=0)q.wrong++;if(S.t-t0>.8&&S.cleaver&&S.cleaver.state==='hand'&&S.say&&(h<B.l||h>B.r))q.off++;step(1,0);}}
      // the kick: what of Kade is past the pane's edge once he is seen only through the glass; how low they are as the scene leaves the office
      scene('office',41);till(()=>S.story.step==='fight',4000);S.story.oTurns=9;S.F.find(f=>f.name==='Kade').hp*=.8;o.kick={on:till(cut('kick'),9000),cutOff:0,low:[]};
      {const K=hero(),Kd=S.F.find(f=>f.name==='Kade'),x0=OFFICE_GLASS.x0-4,sill=GB-OFFICE_GLASS.sill;let last=null,g=0;while(S.story.key==='office'&&g++<900){if(Kd.clipRect&&Kd.dep<OFFICE_GLASS.d+20)o.kick.cutOff=Math.max(o.kick.cutOff,x0-Math.min(Kd.p[PEL].x,Kd.p[CHE].x,Kd.p[HEAD].x));last=[K.p[HEAD].y-sill,Kd.p[HEAD].y-sill,K.hidden,Kd.hidden];step(1,0);}o.kick.low=last;o.kick.to=S.story.key;o.kick.after=[K.hanging,Kd.hanging].map(Boolean);}
      // the goblin: how far the back of its neck is from his hand while he has it, and that it is let go
      scene('line',41);till(()=>S.story.step==='fight',4000);S.story.lineTurns=9;o.goblin={on:till(cut('trolley'),9000),n:0,far:0};
      {const K=hero();let g=0;while(cut('trolley')()&&g++<1500){const G=S.story.trolleyG;if(G&&G.pin){const h=K.p[HAB],a=G.p[CHE],b=G.p[HEAD],m={x:a.x+(b.x-a.x)*.3,y:a.y+(b.y-a.y)*.3};o.goblin.n++;if(o.goblin.n>4)o.goblin.far=Math.max(o.goblin.far,Math.hypot(h.x-m.x,h.y-m.y));}step(1,0);}o.goblin.gone=S.story.trolleyG&&S.story.trolleyG.dead&&!S.story.trolleyG.pin;}
      storyQuit();return o;});
    expect('a chapter opens black, its place comes up dim behind the title, and then it is lit',r.card.every(b=>b[0]<=2&&b[1]>b[0]&&b[2]>b[1]*2),J(r.card));
    expect('the ride under the viaduct is cut on his lamp: the picture white with it, and the ramp under the night after',r.ramp[0]>150&&r.ramp[1]<90,J(r.ramp));
    expect('a stage that is cut to has its camera, or its filmed shot, before anything of it is drawn',r.cuts.every(k=>!/none/.test(k)),J(r.cuts));
    expect('at the cleaver the block stands still between the two of them, his hand held down on it',r.cleaver.on&&r.cleaver.n>120&&r.cleaver.slid<1.5&&!r.cleaver.off&&!r.cleaver.wrong,J(r.cleaver));
    expect('the kick puts the two of them out through the pane whole, and down out of sight past the sill',r.kick.on&&r.kick.cutOff<12&&r.kick.to==='gondola'&&r.kick.low.every((v,i)=>i<2?v>0:v===true)&&!r.kick.after.some(Boolean),J(r.kick));
    expect('the goblin goes up by the back of its neck in his hand, and from his hand onto the cart',r.goblin.on&&r.goblin.n>30&&r.goblin.far<12&&r.goblin.gone,J(r.goblin));
    expect('and the page has no error',!pe.length,J(pe.slice(0,3)));await c.close();});

  // (the window cleaners' platform, filmed: spike/three/hang.js, hoist.js, tower.js; the held bodies hold.js and weight.js, the rope cable.js, the braid
  // braid.js, the room he swings back into page.js. Kade's braid is said from his chest, along the way he faces: behind him is less than nothing; Ilyas's
  // arms by how near one comes to the other as he climbs)
  await part('the platform',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      await p.evaluate(JOIN);const out=await p.evaluate(three=>{S.soundOn=false;let a=7,now=1e7,n=0,last=null,at='',fin=0,hurt=false,ending=false;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;
        const T=window.THREED,R=render,C=T&&T.reel.hang,o={asked:[],drawn:{},marks:[],braid:[],arms:[],skips:{}},frame=draw=>{now+=1000/60;render=draw?R:()=>{};const f=window.__raf;window.__raf=null;f(now);};if(C)C.auto=false;
        const sub=(p,q)=>p.map((v,i)=>v-q[i]),dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2],gap=(p,q,r,s)=>{let m=1e9;for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){const d=[0,1,2].map(k=>p[k]+(q[k]-p[k])*i/8-r[k]-(s[k]-r[k])*j/8);m=Math.min(m,Math.hypot(...d));}return m;};
        const go=()=>{storyMenu(false);S.storyAuto=true;S.auto=true;hurt=false;storyBegin('gondola',{auto:true});},hit=()=>{if(!hurt&&S.story.key==='gondola'&&S.story.step==='fight'){hurt=true;S.story.gTurns=3;S.F[1].hp=Math.ceil(S.F[1].maxHp*.3);}},on=()=>['gondola','officeback'].includes(S.story.key)&&!S.story.ended;
        try{go();while(n<14000&&on()&&!(S.story.key==='officeback'&&S.finale&&S.finale.t0!=null&&fin++>40)){n++;hit();const v=UFILM.view&&UFILM.view.name,cut=v!==last;last=v;if(v&&cut)o.asked.push(v);const kd=T&&['low','crawl','both','groan','cut'].includes(v),up=T&&(v==='rope'||v==='floors'),end=T&&v==='in'&&S.t-UFILM.view.t0>UFILM.view.dur-.05,next=ending&&!v;ending=!!end||ending&&!!v;
            frame(T&&cut&&v||end||next||(kd||up)&&n%4===0||n%400===0);if(cut&&v==='in')joinFirst();if(end&&UFILM.view)joinLast();if(next)joinNext('officeback');if(T&&v&&C.shot===v)o.drawn[v]=1;
            if(kd&&n%4===0&&C.R.k&&C.R.K){const f=C.R.k.f,x=f.braid.x,K=C.R.K;for(let i=4;i<10;i++)o.braid.push(+dot(sub([x[i*3],x[i*3+1],x[i*3+2]],K.C),K.f).toFixed(1));}
            if(up&&n%4===0&&C.R.i){const j=C.R.i.f.j3,A=j.E[0],B=j.H[0],D=j.E[1],E=j.H[1];o.arms.push(+Math.min(gap(A,B,D,E),gap(j.S[0],A,D,E),gap(A,B,j.S[1],D)).toFixed(1));}
            const w=S.story.key+'/'+(S.cut?S.cut.name:S.story.step);if(w!==at){at=w;o.marks.push(w+' '+S.t.toFixed(3)+' '+S.F.map(f=>f.name+':'+Math.round(f.hp)+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|'));}}
          if(three)for(const k of ['gone','crawl','heel','rope','in']){go();let i=0;while(i++<9000&&on()&&!(UFILM.view&&UFILM.view.name===k&&S.t-UFILM.view.t0>.2)){hit();frame(0);}if(!S.cut||!S.cut.skip){o.skips[k]='no skip in '+(S.cut&&S.cut.name);continue;}for(let j=0;j<900&&on()&&!(S.story.key==='officeback'&&(!S.cut||!S.cut.skip||S.cut.name!=='officeback:intro'));j++){if(S.cut&&S.cut.skip)S.cut.skipNow=true;frame(0);}for(let j=0;j<3;j++)frame(j===2);const K=hero(),Kd=S.F.find(f=>f.name==='Kade');o.skips[k]=S.story.key==='officeback'&&!Kd&&!K.pin&&!K.hanging&&!K.hidden&&!K.offstage&&!K.clipRect&&K.station===668&&!(S.slowT>.06)&&!UFILM.view||[S.story.key,!!Kd,!!K.pin,!!K.hanging,!!K.hidden,!!K.offstage,!!K.clipRect,K.station,S.slowT,UFILM.view&&UFILM.view.name,S.cut&&S.cut.name].join();}}
        finally{render=R;}return Object.assign(o,{joins:__joins,end:S.story.key,err:T?T.err:null});},three);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),missed=A.asked.filter(k=>!A.drawn[k]),k=A.marks.findIndex((m,i)=>m!==B.marks[i]);
    expect('the platform in the round: every shot is drawn, from the wire that parts to the boards of the office',A.asked.join(' ')==='wire look gone run hand swing over low crawl both groan cut grip slip eyes heel let fall alone haul rope floors drop out in'&&!missed.length&&!A.err&&!A.pe.length,J([A.asked.join(' '),missed,A.err,A.pe]));
    expect('Kade\'s braid stays down his back all the way up',A.braid.length>60&&Math.max(...A.braid)<0,J([A.braid.length,Math.max(...A.braid)]));
    expect('Ilyas\'s arms never pass through each other as he climbs the rope',A.arms.length>20&&Math.min(...A.arms)>4.5,J([A.arms.length,Math.min(...A.arms)]));
    expect('he comes down in Hallowell\'s office as the page has it: the film ends on the picture the scene goes on with',joined(A.joins,1),J(A.joins));
    expect('skipped from any part of it, and the climb after it, he stands in the office with nothing of it left on him',Object.values(A.skips).length===5&&Object.values(A.skips).every(v=>v===true),J(A.skips));
    expect('and it is only filmed: painted, everyone is where he was to a hundredth of a unit as each part begins',k<0&&A.marks.length===B.marks.length&&A.marks.length>4&&!B.pe.length,k<0?A.marks.length+' of them':J([A.marks[k].slice(0,160),(B.marks[k]||'').slice(0,160)]));});

  // (the shot on the roof, filmed: spike/three/roof.js, which hands him to the fall, film.js. The burn it leaves is K.burn: cuts.js puts it on him)
  await part('the shot on the roof',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      await p.evaluate(JOIN);const out=await p.evaluate(three=>{S.soundOn=false;let a=7,now=1e7,n=0,last=null,at='',word=null,over=false;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;
        const T=window.THREED,R=render,C=T&&T.reel.roof,o={asked:[],drawn:{},marks:[],talk:0,said:null,burn:[],hot:{}},frame=draw=>{now+=1000/60;render=draw?R:()=>{};const f=window.__raf;window.__raf=null;f(now);};if(C)C.auto=T.film.st.auto=false;
        // (how much of the picture is the burn's own light: violet, and bright)
        const c=document.createElement('canvas');c.width=103;c.height=178;const x=c.getContext('2d',{willReadFrequently:true}),violet=()=>{x.drawImage(cv,0,0,103,178);const d=x.getImageData(0,0,103,178).data;let k=0;for(let i=0;i<d.length;i+=4)if(d[i+2]>150&&d[i]>90&&d[i+1]<d[i]*.88&&d[i+1]<d[i+2]*.72)k++;return k;};
        const mark=w=>o.marks.push(w+' '+S.t.toFixed(3)+' '+S.F.map(f=>f.name+':'+Math.round(f.hp)+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|'));
        try{storyMenu(false);S.storyAuto=true;S.auto=true;storyBegin('roof',{auto:true});while(n<9000&&!(S.story.key==='fall'&&FallCut.V.view&&FallCut.V.view.name==='hand'&&S.t-FallCut.V.view.t0>.8)){n++;const roof=S.story.key==='roof',V=roof?UFILM.view:FallCut.V.view,v=V&&V.name,cut=v!==last;last=v;if(v&&cut&&roof){o.asked.push(v);mark(v);}
            const say=S.say&&/never ours/.test(S.say.text)&&S.t-S.say.t0,said=say>1.7&&!o.said,end=T&&v==='over'&&S.t-V.t0>V.dur-.05,first=T&&v==='lip'&&over,burn=T&&(v==='burn'||v==='hand')&&!o.hot[v]&&S.t-V.t0>.7;
            if(!roof&&at!=='fall'){at='fall';mark('fall');}
            frame(T&&cut&&v||end||first||burn||said||say&&n%6===0||n%400===0);if(cut&&v==='over')joinFirst();if(end){joinLast();over=true;}if(first){over=false;joinNext('lip');}if(T&&v&&roof&&C.shot===v)o.drawn[v]=1;if(burn)o.hot[v]=violet();if(T&&say&&roof)o.talk=Math.max(o.talk,C.at&&C.at.talk||0);
            if(said){const e=document.getElementById('stSay'),r=e.getBoundingClientRect();o.said=!e.hidden&&r.height>20&&r.bottom<=innerHeight+1&&/never ours/.test(document.getElementById('stLine').textContent);}
            const K=hero();if(!!K.burn!==(word===true)){word=!!K.burn;o.burn.push(v+' '+(roof?'roof':'fall'));}}}
        finally{render=R;}return Object.assign(o,{joins:__joins,drain:hero().drain,err:T?T.err:null});},three);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),missed=A.asked.filter(k=>!A.drawn[k]),k=A.marks.findIndex((m,i)=>m!==B.marks[i]);
    expect('the shot on the roof in the round: every picture is drawn, up to the man in white and over the edge',A.asked.join(' ')==='near bore round hit burn back over'&&!missed.length&&!A.err&&!A.pe.length,J([A.asked.join(' '),missed,A.err,A.pe]));
    expect('his line is on the screen as he says it, and his mouth moves with it',A.said===true&&B.said===true&&A.talk>.5,J([A.said,B.said,+A.talk.toFixed(2)]));
    expect('the round leaves a burn in Ilyas\'s breast that glows: from the hit, close to, and still as he falls past the windows',A.burn.join()==='hit roof'&&A.hot.burn>120&&A.hot.hand>12&&A.drain===1,J([A.burn,A.hot,A.drain]));
    expect('and the fall takes him up where the roof lets him go',joined(A.joins,1),J(A.joins));
    expect('and it is only filmed: painted, everyone is where he was to a hundredth of a unit as each picture and the fall begin',k<0&&A.marks.length===B.marks.length&&A.marks.length===8&&!B.pe.length,k<0?A.marks.length+' of them':J([A.marks[k].slice(0,160),(B.marks[k]||'').slice(0,160)]));});

  // (the filmed scenes in photographed surfaces, docs/how/picture-places.md: one shot of each, with its pictures read and with them kept off. Their
  // pictures load between two frames, so the frames are waited for here)
  await part('the films in pictures',async()=>{const SH=[['sundown','side',['land','west']],['platform','reveal',['solid']],['lobby','guns',['hall']],['gondola','swing',['solid','night','gondola']],['roof','hit',['solid','night']],['fall','slab',['solid','night']],['roadblock','home',['roadblock','solid']]];
    const run=async pics=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[],gl=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));p.on('console',m=>{const t=m.text();if(/shader error|webglprogram/i.test(t))gl.push(t.slice(0,200));});
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      const out=await p.evaluate(async([SH,pics])=>{S.soundOn=false;let a=7,now=1e7;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;const T=THREED,R=render,o={},V=()=>UFILM.view||(S.arenaKey==='fall'?FallCut.V.view:null);
        EnvLook.picsOff(!pics);T.reel.dusk.auto=T.film.st.auto=false;const c=document.createElement('canvas');c.width=32;c.height=40;const x=c.getContext('2d',{willReadFrequently:true});
        const frame=draw=>{now+=1000/60;render=draw?R:()=>{};const f=window.__raf;window.__raf=null;try{f(now);}finally{render=R;}};
        for(const [stage,shot,arts] of SH){storyMenu(false);S.storyAuto=S.auto=true;S.rng=Math.random=(k=>()=>{k=(k*1103515245+12345)&0x7fffffff;return k/0x7fffffff;})(7);storyBegin(stage,{auto:true});let n=0,t0=null;
          while(n++<9000&&S.story.key===stage){frame(false);const v=V();if(!v||v.name!==shot){t0=null;continue;}if(t0===null)t0=S.t;if(S.t-t0>.12)break;}
          if(!V()||V().name!==shot){o[stage]={shot:V()&&V().name};continue;}
          const at=S.t.toFixed(3)+' '+S.F.map(f=>f.name+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|');let ready=!pics;
          if(pics)for(let i=0;i<200&&!ready;i++){ready=arts.every(k=>{EnvLook.picsAsk(k);return EnvLook.picsReady(k);});if(!ready)await new Promise(q=>setTimeout(q,50));}
          // (put on the card a tile a picture)
          for(let i=0;i<20;i++)R();x.drawImage(cv,cv.width*.06,cv.height*.16,cv.width*.88,cv.height*.6,0,0,32,40);o[stage]={shot,at,ready,px:[...x.getImageData(0,0,32,40).data].filter((_,i)=>i%4<3)};}
        return Object.assign({o},{err:T.err});},[SH,pics]);await p.context().close();return Object.assign(out,{pe,gl});};
    const A=await run(true),B=await run(false),far={},same=[];for(const [k,shot] of SH){const a=A.o[k],q=B.o[k];if(!a||!q||!a.px||!q.px){far[k]=-1;continue;}let d=0;for(let i=0;i<a.px.length;i++)d+=Math.abs(a.px[i]-q.px[i]);far[k]=+(d/a.px.length).toFixed(1);if(a.at===q.at)same.push(k);}
    expect('each filmed scene is made of its pictures once they are read: another picture than the drawn one, and nothing fails in the drawing of either',SH.every(([k])=>A.o[k]&&A.o[k].ready&&far[k]>5)&&!A.err&&!B.err&&!A.pe.length&&!B.pe.length&&!A.gl.length&&!B.gl.length,J([far,A.err,B.err,A.pe,B.pe,A.gl.slice(0,1),B.gl.slice(0,1)]));
    expect('and what happens in it is the same with them and without',same.length===SH.length,J(SH.map(q=>q[0]).filter(k=>!same.includes(k))));});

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

  // (the jump at the checkpoint, filmed: spike/three/ram.js, its street block.js and town.js. deep: how solid the city behind him is as the last shot begins, half way
  // and as it ends (1: all of it, 0: the page's own picture); the last picture of the film beside the page's first is taken before the page comes up through it (UFILM.view.sit); slow: the slowest time ran in the air)
  await part('the jump at the checkpoint',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      await p.evaluate(JOIN);const out=await p.evaluate(three=>{S.soundOn=false;let a=7,now=1e7,n=0,last=null,at='',last0=null,mid=false;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;
        const T=window.THREED,R=render,C=T&&T.reel.ram,o={asked:[],drawn:{},marks:[],deep:[],covers:[],skips:{},slow:1},frame=draw=>{now+=1000/60;render=draw?R:()=>{};const f=window.__raf;window.__raf=null;f(now);};if(C)C.auto=false;
        const go=()=>{storyMenu(false);S.storyAuto=true;S.auto=true;storyBegin('roadblock',{auto:true});};
        try{go();while(n<6000&&!(S.story.key==='roadblock'&&S.story.step==='fight')){n++;const v=UFILM.view&&UFILM.view.name,cut=v!==last,w0=v==='home'?S.t-UFILM.view.t0:0,u=v?w0/UFILM.view.dur:0;last=v;if(v&&cut)o.asked.push(v);if(S.slowR)o.slow=Math.min(o.slow,S.slowR.now||1);
            const end=T&&v==='home'&&w0>UFILM.view.dur-UFILM.view.sit-.06&&w0<UFILM.view.dur-UFILM.view.sit-.02,half=T&&v==='home'&&u>.4&&!mid,next=T&&last0==='home'&&!v;last0=v;if(half)mid=true;const sit=T&&v==='home'&&w0>UFILM.view.dur-.30&&w0<UFILM.view.dur-.26;
            frame(T&&cut&&v||end||half||sit||next||n%400===0);if(half||sit)o.covers.push(UnderFilm.covers());if(cut&&v==='home')joinFirst();if(end&&UFILM.view)joinLast();if(next)joinNext('roadblock');if(T&&v&&C.shot===v)o.drawn[v]=1;if(T&&v==='home'&&(cut||half||end)&&UFILM.view)o.deep.push(+(1-C.flat).toFixed(3));
            const w=S.story.key+'/'+S.story.step+'/'+(S.cut?S.cut.name:'');if(w!==at){at=w;o.marks.push(w+' '+S.t.toFixed(3)+' '+S.F.map(f=>f.name+':'+f.hp+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|'));}}
          o.after=[!S.slowR,S.story.ram==null,!hero().mount,hero().weaponKey];
          for(const k of ['post','run','rise','ghost','aim','round','tank','blast','down','home']){go();let i=0;while(i++<4000&&!(UFILM.view&&UFILM.view.name===k&&S.t-UFILM.view.t0>.02))frame(0);S.cut.skipNow=true;let j=0;while(j++<20&&S.story.step!=='fight')frame(0);frame(1);const K=hero(),A=S.story.apc,G=S.story.gunner;
            o.skips[k]=S.story.step==='fight'&&!UFILM.view&&!S.slowR&&S.story.ram==null&&!K.mount&&K.rideLean===undefined&&K.weaponKey==='rifle'&&!K.offstage&&Math.abs(K.p[0].x-203)<6&&A.wreck===1&&!A.tilt&&S.fires.length===2&&G.dead;}}
        finally{render=R;}return Object.assign(o,{joins:__joins,err:T?T.err:null});},three);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),missed=A.asked.filter(k=>!A.drawn[k]),k=A.marks.findIndex((m,i)=>m!==B.marks[i]),all=q=>Object.values(q.skips).length===10&&Object.values(q.skips).every(Boolean);
    expect('the jump at the checkpoint in the round: every shot is drawn, from the gun on the carrier to the way back out',A.asked.join(' ')==='post run rise ghost aim round tank blast down home'&&!missed.length&&!A.err&&!A.pe.length,J([A.asked.join(' '),missed,A.err,A.pe]));
    expect('and it ends on the picture the fight begins with, the city solid behind him as that shot begins and flat before it ends; the page may move under the last of it, not before',joined(A.joins,1)&&A.covers.length>1&&A.covers[0]===true&&A.covers[A.covers.length-1]===false&&A.deep.length>=3&&A.deep[0]>.9&&A.deep[1]>.05&&A.deep[1]<.9&&A.deep[A.deep.length-1]===0,J([A.joins,A.deep,A.covers]));
    expect('time runs slow while he is in the air, and as it was once he is down and on foot with the rifle',A.slow<.12&&A.after.slice(0,3).every(Boolean)&&A.after[3]==='rifle',J([A.slow,A.after]));
    expect('skipped from any of its ten shots, filmed or painted, the fight begins as it would have: the carrier a wreck and alight, its gunner dead, nothing of the ride left on him',all(A)&&all(B),J([A.skips,B.skips]));
    expect('and it is only filmed: painted, everyone is where he was to a hundredth of a unit as the fight begins',k<0&&A.marks.length===B.marks.length&&A.marks.length>=2&&!B.pe.length,k<0?A.marks.length+' of them':J([A.marks[k].slice(0,120),(B.marks[k]||'').slice(0,120)]));});

  // (the Tower Road's bend, the leap off the garage and the way round the blast into the fight, filmed: spike/three/leap.js, its place skyway.js and oldtown.js. deep: how far
  // what is behind the straight stands off the page's own wall, as the last shot begins, on its way and as it ends (1: where it would be, 0: on it). The painted
  // run goes down the ramp there was before. The rules' dice are asked through simRand here, as the game asks them: the ride has dice of its own, SimDice.sub; fought: where everyone is a second, two and so on into the fight)
  await part('the bend and the leap',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      await p.evaluate(JOIN);const out=await p.evaluate(three=>{S.soundOn=false;let a=7,now=1e7,n=0,last=null,at='',last0=null,mid=false,tf=null;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=simRand;S.seed=null;
        const T=window.THREED,R=render,C=T&&T.reel.leap,o={asked:[],drawn:{},marks:[],fought:[],deep:[],skips:{},off:[],slow:1,quick:1,lean:0,tuck:0},frame=draw=>{now+=1000/60;render=draw?R:()=>{};const f=window.__raf;window.__raf=null;f(now);};if(C)C.auto=false;
        // (the last of them as the film has him: how far each hand is from its grip, how far his hips are off the seat, and whether both his hands are over his head)
        const thrown=()=>{const x=C.at&&C.at.R.cast.find(q=>q.lone);if(!x)return;const far=(v,q)=>Math.round(v.distanceTo(x.on(q)));o.off.push([far(x.hand[0],[32,87,21]),far(x.hand[1],[32,87,-21]),far(x.pel,[-14,73,0]),x.hand.every(h=>h.y>x.head.y+6)]);};
        const go=()=>{storyMenu(false);S.storyAuto=true;S.auto=true;storyBegin('highway',{auto:true});},where=()=>S.t.toFixed(3)+' '+S.F.map(f=>f.name+':'+f.hp+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|');
        // (on the game's step, not the page's frame: a frame is two of them, and which two hangs on how slow the time ran before; as the fight
        // begins the frame is ended there, acc, so that what the page does once a frame falls on the same step in both)
        let on=true;V11.step.push(()=>{if(!on||!S.story)return;const w=S.story.key+'/'+S.story.step;if(w!==at){at=w;o.marks.push(w+' '+where());if(S.story.step==='fight'){tf=S.t;acc=DT;}}if(tf!=null&&o.fought.length<8&&S.t>=tf+1+o.fought.length)o.fought.push(where());});
        try{go();while(n<9000&&S.story.key==='highway'&&o.fought.length<8){n++;const v=UFILM.view&&UFILM.view.name,cut=v!==last,w0=v==='home'?S.t-UFILM.view.t0:0,u=v?w0/UFILM.view.dur:0;last=v;if(v&&cut)o.asked.push(v);if(S.slowR&&S.story.step!=='fight'){o.slow=Math.min(o.slow,S.slowR.now||1);o.quick=Math.max(o.quick,S.slowR.now||1);}
            const end=T&&v==='home'&&w0>UFILM.view.dur-UFILM.view.sit-.06&&w0<UFILM.view.dur-UFILM.view.sit-.02,half=T&&v==='home'&&u>.2&&!mid,next=T&&last0==='home'&&!v;last0=v;if(half)mid=true;
            const his=T&&v==='stray'&&n%12===0;frame(T&&v&&(cut||his||v==='round'&&n%20===0)||end||half||next||n%400===0);if(his&&UFILM.view&&UFILM.view.name==='stray')thrown();if(cut&&v==='home')joinFirst();if(end&&UFILM.view)joinLast();if(next)joinNext('highway');if(T&&v&&C.shot)o.drawn[C.shot]=1;if(T&&v==='home'&&(cut||half||end)&&UFILM.view)o.deep.push(+(1-C.flat).toFixed(3));
            const K=hero();if(S.hwy&&S.hwy.phase==='ramp'&&K.mount)o.lean=Math.max(o.lean,Math.abs(K.mount.vroll||0));o.tuck=Math.max(o.tuck,K.rideLean||0);
            if(tf!=null&&!o.after)o.after=[!S.slowR,S.story.sky==null,SimDice.sub===null,!UFILM.view,K.rideLean===undefined,!K.rideArm];}
          on=false;for(const k of three?['high','sweep','lean','climb','stray','round','home']:['home']){go();let i=0;while(i++<5000&&!(UFILM.view&&UFILM.view.name===k&&S.t-UFILM.view.t0>.02))frame(0);S.cut.skipNow=true;let j=0;while(j++<60&&S.story.step!=='fight')frame(0);frame(1);const K=hero(),M=S.F.filter(f=>f.team===1&&!f.npc),X=S.story.stray;
            o.skips[k]=S.story.step==='fight'&&!UFILM.view&&!S.slowR&&S.story.sky==null&&SimDice.sub===null&&!S.flare&&K.rideLean===undefined&&K.mount.dep===96&&[K,...M].every(f=>f.mount&&!f.hidden&&!f.offstage&&f.mount.vk===1&&!f.mount.vyaw&&Math.abs(f.mount.vroll||0)<.01)&&M.every(f=>Math.abs(f.mount.x-f.homeX-SEAT_DX)<1)&&X.hidden&&X.mount.hide;}}
        finally{render=R;}return Object.assign(o,{joins:__joins,err:T?T.err:null});},three);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),shots='high sweep lean climb stray round home',missed=shots.split(' ').filter(k=>!A.drawn[k]),k=A.marks.findIndex((m,i)=>m!==B.marks[i]),q=A.fought.findIndex((m,i)=>m!==B.fought[i]),all=(L,m)=>Object.values(L.skips).length===m&&Object.values(L.skips).every(Boolean);
    expect('the bend and the leap in the round: every shot is drawn, from out over the old town to the way round the blast and back to the page',A.asked.join(' ')===shots&&!missed.length&&!A.err&&!A.pe.length,J([A.asked.join(' '),missed,A.err,A.pe]));
    expect('it ends on the picture the fight begins with, what is behind the road standing off as that shot begins and on the page\'s own wall before it ends',joined(A.joins,1)&&A.deep.length>=3&&A.deep[0]>.9&&A.deep[1]>.05&&A.deep[1]<.95&&A.deep[A.deep.length-1]<.001,J([A.joins,A.deep]));
    const f=A.off,h=f[0]||[],z=f[f.length-1]||[];expect('the last of them is thrown off his bike before the wall: both hands on the bars at first, one gone and then the other, his hips well off the seat, and never both his hands up over his head',f.length>=6&&h[0]<12&&h[1]<12&&z[0]>30&&z[1]>30&&z[2]>60&&f.some(q=>q[0]<14&&q[1]>25)&&f.every(q=>!q[3]),J(f));
    expect('time all but stands while the lens goes round the blast, and nothing of the ride is left on him, on the clock or on the dice as the fight begins',A.slow<.05&&A.tuck>.8&&A.after&&A.after.every(Boolean)&&B.after&&B.after.every(Boolean),J([A.slow,A.tuck,A.after,B.after]));
    expect('without the 3D the painted ramp: the bikes lean on it and he lies over the bars, and what is left of the time goes by quickly',B.lean>.1&&B.tuck>.8&&B.quick>3&&!B.pe.length,J([+B.lean.toFixed(2),+B.tuck.toFixed(2),B.quick,B.pe]));
    expect('skipped from any of its seven shots, and painted, the fight begins as it would have: everyone on the road, upright and in his place',all(A,7)&&all(B,1),J([A.skips,B.skips]));
    expect('and it is one fight that follows, filmed or painted: everyone where he was to a hundredth of a unit as it begins and eight seconds into it',k<0&&A.marks.length===B.marks.length&&A.marks.length>=2&&q<0&&A.fought.length===8&&B.fought.length===8,k<0?q<0?A.marks.length+' and '+A.fought.length+' of them':J(['fight',q,(A.fought[q]||'').slice(0,160),(B.fought[q]||'').slice(0,160)]):J([A.marks[k].slice(0,160),(B.marks[k]||'').slice(0,160)]));});

  // (after the fight on Lamplight Street: spike/three/carry.js, lamplight.js, alive.js. head: how far the middle of his head is from the top of his breastbone, at every
  // look; foot: how much further his hips are, at the most, from a boot that is on the ground than his leg is long; mouth: how far the flower's middle is in behind Qadir's lips, and how far to
  // a side of the middle of his mouth, once it is let go of; back: which way his front is as he goes in, 1 straight away from the lens)
  await part('after Qadir',async()=>{const SH='kneel lift cross faces lay straight coat mouth petals word away blast in'.split(' ');
    const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      const out=await p.evaluate(([three,SH])=>{S.soundOn=false;let a=7,now=1e7,n=0,last=null;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;
        const T=window.THREED,R=render,C=T&&T.reel.carry,o={asked:[],drawn:{},head:[9e9,0],foot:-99,back:[],skips:{},said:[]},frame=draw=>{now+=1000/60;render=draw?R:()=>{};const f=window.__raf;window.__raf=null;f(now);};if(C)C.auto=false;
        // (to where Qadir goes down: the fight itself is the prologue's part to play)
        const go=()=>{storyMenu(false);S.storyAuto=S.auto=true;S.rng=Math.random=(k=>()=>{k=(k*1103515245+12345)&0x7fffffff;return k/0x7fffffff;})(7);storyBegin('vargo',{auto:true});let i=0;while(i++<9000&&S.story.step!=='fight'){if(S.cut&&S.cut.skip)S.cut.skipNow=true;frame(0);}const V=S.F[1];V.hp=0;kill(V,1);storyCleared();};
        const over=()=>{const K=hero();return[S.story.key,S.bistro,S.story.flags.grenade,S.story.flags.blown,K.grenade,!!K.hidden,!!K.offstage,K.coatOpen||0,UFILM.view,S.story.carry??null,!!K.nadePin].join();};
        const D=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z);
        try{go();while(n++<9000&&S.story.key==='vargo'){const v=UFILM.view&&UFILM.view.name,cut=v!==last,k=n%20===0;last=v;if(v&&cut)o.asked.push(v);frame(T&&(cut||k)&&v);if(S.say&&o.said[o.said.length-1]!==S.say.text)o.said.push(S.say.text);
            if(T&&v&&(cut||k)&&C.shot===v){o.drawn[v]=1;const A=C.at,h=D(A.k.head,A.k.chest);o.head=[Math.min(o.head[0],h),Math.max(o.head[1],h)];o.foot=Math.max(o.foot,C.reach);if(v==='in'){const f=A.k.front;o.back.push(+(-f[2]/Math.hypot(f[0],f[2])).toFixed(2));}if(v==='word')o.mouth=C.flower().map(x=>+x.toFixed(2));}}
          o.end=over();
          for(const k of SH){go();let i=0;while(i++<6000&&!(UFILM.view&&UFILM.view.name===k&&S.t-UFILM.view.t0>.1))frame(0);if(S.cut)S.cut.skipNow=true;let j=0;while(j++<20&&S.story.key==='vargo')frame(0);frame(1);o.skips[k]=over();}}
        finally{render=R;}return Object.assign(o,{err:T?T.err:null});},[three,SH]);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),missed=SH.filter(k=>!A.drawn[k]),same=q=>SH.every(k=>q.skips[k]===A.end);
    expect('after Qadir, in the round: every shot is drawn, from the knee beside him to the door',A.asked.join(' ')===SH.join(' ')&&!missed.length&&!A.err&&!A.pe.length,J([A.asked.join(' '),missed,A.err,A.pe]));
    expect('his head is on his neck at every look, and his boots on the ground are in reach of his hips',A.head[0]>11.5&&A.head[1]<15.5&&A.foot<2.5&&A.foot>-20,J([A.head,A.foot]));
    expect('Qadir\'s mouth is open and all of the flower is in it: behind his lips, and between them',!!A.mouth&&A.mouth[0]>.5&&A.mouth[1]>1&&A.mouth[2]<.6,J(A.mouth));
    expect('he says his line, and goes in at the door with his back to us',A.said.some(t=>/Go home, Qadir/.test(t))&&A.back.length>3&&A.back.every(v=>v>.9),J([A.said,A.back]));
    expect('skipped from any of its shots, filmed or painted, the night goes on as if it had been seen: the front blown in, the grenade gone, his coat shut',same(A)&&same(B)&&A.end===B.end&&/^dining,/.test(A.end)&&!B.pe.length,J([A.end,B.end,A.skips,B.skips,B.pe]));});

  // (the talk before that fight: spike/three/talk.js, with the Lantern's front solid, lantern.js. TALK: what is said, word for word as he approved it (Veil_lore LN63). head: how far the
  // middle of each one's head is from the top of his breastbone; solid: the front that stands behind them, 1 for the solid one)
  await part('before Qadir',async()=>{const SH='door host guest lamb never finish up cup ask yes good walk last square'.split(' '),
      TALK=['Ilyas. I set your table. I hoped you’d come to eat.','What did you make?','Lamb. The way they do it at home.','You never get it right.','No. But you always finish it.','We drank from the same cup, Qadir.','Thirty years, and the family never once filled mine. Hallowell did.','Did you bring one?','Yes.','Good. Then I’ve nothing to worry about.','Last orders, old friend.'];
    const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      const out=await p.evaluate(([three,SH])=>{S.soundOn=false;let now=1e7,n=0,last=null;const T=window.THREED,R=render,C=T&&T.reel.talk,o={asked:[],drawn:{},solid:[],head:[9e9,0],skips:{},said:[]},frame=draw=>{now+=1000/60;render=draw?R:()=>{};const f=window.__raf;window.__raf=null;f(now);};if(C)C.auto=false;
        const go=()=>{storyMenu(false);S.storyAuto=S.auto=true;S.seed=null;S.rng=Math.random=(k=>()=>{k=(k*1103515245+12345)&0x7fffffff;return k/0x7fffffff;})(7);storyBegin('vargo',{auto:true});};
        const over=()=>[S.story.key,S.story.step,UFILM.view,S.story.talk??null,!!S.cut,...S.F.slice(0,2).map(f=>[f.name,f.hp,Math.round(f.station),Math.round(f.lane),f.facing,!!f.offstage,f.zMax??null].join(':'))].join();
        const D=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z);
        try{go();while(n++<9000&&S.story.step!=='fight'){const v=UFILM.view&&UFILM.view.name,cut=v!==last,k=n%20===0;last=v;if(v&&cut)o.asked.push(v);frame(T&&(cut||k)&&v);if(S.say&&o.said[o.said.length-1]!==S.say.text)o.said.push(S.say.text);
            if(T&&v&&(cut||k)&&C.shot===v){o.drawn[v]=1;const A=C.at;o.solid.push(+A.solid);for(const x of[A.k,A.q]){const h=D(x.head,x.chest);o.head=[Math.min(o.head[0],h),Math.max(o.head[1],h)];}}}
          o.end=over();
          for(const k of SH){go();let i=0;while(i++<6000&&!(UFILM.view&&UFILM.view.name===k&&S.t-UFILM.view.t0>.1))frame(0);if(S.cut)S.cut.skipNow=true;let j=0;while(j++<40&&S.story.step!=='fight')frame(0);frame(1);o.skips[k]=over();}}
        finally{render=R;}return Object.assign(o,{err:T?T.err:null});},[three,SH]);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),missed=SH.filter(k=>!A.drawn[k]),same=q=>SH.every(k=>q.skips[k]===A.end);
    expect('the talk before Qadir\'s fight, in the round: every shot is drawn, from the door to the two of them squared up',A.asked.join(' ')===SH.join(' ')&&!missed.length&&!A.err&&!A.pe.length,J([A.asked.join(' '),missed,A.err,A.pe]));
    expect('its eleven lines are said as they were approved, filmed or painted',J(A.said)===J(TALK)&&J(B.said)===J(TALK),J([A.said,B.said]));
    expect('the Lantern stands solid behind them in every shot, and each man\'s head is on his neck',A.solid.length>40&&A.solid.every(Boolean)&&A.head[0]>11.5&&A.head[1]<17,J([A.solid.length,A.solid.indexOf(0),A.head]));
    expect('skipped from any of its shots, filmed or painted, the fight begins as if it had been seen: both men in their places, face to face',same(A)&&same(B)&&A.end===B.end&&/^vargo,fight/.test(A.end)&&!B.pe.length,J([A.end,B.end,A.skips,B.skips,B.pe]));});

  // (the checkpoint's machines, spike/three/checkpoint.js: the carrier where the game has it, and the police cars in the page's still layer. Its picture is
  // counted where the page draws it: under the title card, and once the jump is filmed, the part before this one)
  await part('the checkpoint',async()=>{const run=async three=>{const p=await(await b.newContext({viewport:{width:412,height:714}})).newPage(),pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,200)));
      await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.__raf=f;return 1;};});
      await p.goto('file://'+path.join(__dirname,'test_page.html'));await p.waitForTimeout(300);if(three)await p.addScriptTag({path:path.join(__dirname,'spike','three','out','three.js')});
      const out=await p.evaluate(three=>{S.soundOn=false;let a=7,now=1e7,painted=0,manned=0,flown=0,cars=0;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;S.seed=null;const T=window.THREED,R=render,al=ApcLook.draw,C=EnvLook.S.roadblock.cars,cp=C.paint,cl=C.live,marks=[],took={};
        ApcLook.draw=function(){painted++;return al.apply(this,arguments);};if(cp)C.paint=function(){const r=cp.apply(this,arguments);if(r)cars++;return r;};S.storyAuto=true;S.auto=true;storyBegin('roadblock',{auto:true});const n0=()=>T?T.carrier.n:0;let n1=0,n2=0;
        try{for(let i=1;i<=1500;i++){now+=1000/60;const want=i%(i>40&&i<=140||i>820&&i<=1100?10:three?30:60)===0;render=want?R:()=>{};const f=window.__raf;window.__raf=null;f(now);const A=(S.veh||[]).find(v=>v.kind==='apc');if(T&&want&&A){const h=THREED.figOf&&S.story.gunner&&THREED.figOf(S.story.gunner);if(!A.wreck&&h)manned++;}if(i===40)n1=n0();if(i===140)took.still=n0()-n1;if(i===820){n2=n0();took.film=!!UFILM.view;}if(i===1500)took.wreck=n0()-n2;if(i%250===0)marks.push(S.t.toFixed(3)+' '+S.F.map(f=>f.name+':'+f.hp+':'+f.p.map(j=>Math.round(j.x*100)+','+Math.round(j.y*100)).join(' ')).join('|'));}}
        finally{render=R;ApcLook.draw=al;if(cp)C.paint=cp;}return{painted,manned,cars,took,marks,key:EnvLook.S.roadblock.key(),err:T?T.err:null};},three);await p.context().close();return Object.assign(out,{pe});};
    const A=await run(true),B=await run(false),k=A.marks.findIndex((m,i)=>m!==B.marks[i]);
    expect('the checkpoint\'s carrier and its police cars are solid: neither is painted, its gunner is drawn in his hatch, and without the 3D the painted ones stand there',!A.painted&&A.cars>0&&A.manned>5&&A.key==='3'&&B.painted>30&&!B.cars&&B.key===''&&!A.err&&!A.pe.length&&!B.pe.length,J([A.painted,A.cars,A.manned,B.painted,A.err,A.pe,B.pe]));
    expect('the carrier\'s picture is kept while it stands: taken again a few times at most under the title card and in the fight beside its wreck',A.took.still<=4&&A.took.wreck<=24&&!A.took.film,J(A.took));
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
  // (a part renamed would drop out of its set without a word)
  if(SETS[SET])expect('every part of the set was run',SETS[SET].every(n=>done.includes(n)),J(SETS[SET].filter(n=>!done.includes(n))));
  console.log(rep.join('\n'));console.log('errors',errs.length,JSON.stringify(errs));process.exit(errs.length?1:0);})();
