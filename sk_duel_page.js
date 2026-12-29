// The fighting since V143 (docs/how/combat-sequences.md), on the page as it is published: Ilyas's blows as sequences (spike/phrase), and the
// dining room's rules, its panel and the men's own sequences (spike/duel).
//   1. The panel: the four commands and the row under them in the dining room, by touch on a phone; the game's own dock in any other fight, and
//      in the dining room with the switch off. No number of these rules reaches a fight that is not under them.
//   2. Every ordinary blow of the three men (four blows, the five answers and none, working and not): a sequence, it takes off him what the rules
//      said and no more, and it leaves a man whose blow came to nothing open.
//   3. The big blow the same way, by the five answers; what kills him is the game's own.
//   4. What he is driven into: the table, the paper screen, the glass, the booth wall, a chair. It breaks when he gets to it, not before, and only when
//      the rules said so; he ends on the side they said, dazed.
//   5. The endings that kill: each of the game's own special kills and each way to lose a head; with the blood off, nobody loses one. How often one
//      does is the game's own chance (sk_fin.js).
//   6. Whole fights: they end, nobody leaves the stage, and the same seed is the same fight, drawn or not.
// usage: node sk_duel_page.js    (needs ragdoll-skirmish-lab.html from build.py). Ends with "errors 0 []".
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const PAGE='file://'+path.join(__dirname,process.env.PAGE||'ragdoll-skirmish-lab.html');
(async()=>{const exe=process.env.SK_CHROMIUM||(fs.existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined),errs=[],rep=[],T0=Date.now();
  const expect=(label,cond,info)=>{rep.push((cond?'ok   ':'FAIL ')+label+(process.env.SK_TIMING?' ['+((Date.now()-T0)/1000).toFixed(0)+'s]':'')+(info?'  '+info:''));if(!cond)errs.push(label+(info?' ('+info+')':''));};
  const J=o=>JSON.stringify(o),part=async(name,fn)=>{try{await fn();}catch(e){expect(name+': the steps ran to their end',false,String(e&&e.message||e).split('\n').slice(0,2).join(' ').slice(0,300));}};
  const b=await chromium.launch({executablePath:exe});
  const open=async o=>{const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:!!(o&&o.touch),hasTouch:!!(o&&o.touch)}),p=await c.newPage(),pe=[];
    p.on('pageerror',e=>pe.push(e.message.slice(0,200)));p.on('console',m=>{if(m.type()==='error'&&!/ERR_|Failed to load|GL Driver|WebGL/.test(m.text()))pe.push(m.text().slice(0,200));});
    await p.addInitScript(()=>{window.__q=[];window.requestAnimationFrame=f=>{window.__q.push(f);return window.__q.length;};let t=10000;performance.now=()=>t;
      const go=()=>{t+=1000/60;const q=window.__q;window.__q=[];for(const f of q)f(t);};
      window.step=(k,every)=>{const R=window.render;for(let i=0;i<k;i++){window.render=every&&i%every===0?R:()=>{};try{go();}finally{window.render=R;}}};});
    await p.goto(PAGE+'?host=0&layers=0&three=0');await p.waitForFunction(()=>{window.step(1,1);return typeof FLOW==='object'&&!!FLOW.panel&&!!window.LOOK2&&!!document.getElementById('stMenu');},null,{timeout:90000,polling:60});
    await p.evaluate(()=>{S.soundOn=false;
      // a fight from its seed, up to its first choice
      window.fight=(key,sd,auto)=>{SimDice.own=false;Math.random=mulberry32(sd*977+5);S.rng=Math.random;S.storyAuto=true;S.auto=!!auto;storyGo(key);step(30,0);if(S.cut)cutSkip();let g=0;while(S.game.phase==='cut'&&g++<900)step(1,0);if(!auto){g=0;while(!(S.game.phase==='input'&&S.game.active===0)&&g++<1500)step(1,0);}};
      // a man stood where he is wanted, body and all
      window.put=(f,x,z)=>{f.station=x;f.lane=f.dep=z;const dx=x-f.p[PEL].x;for(const q of f.p){q.x+=dx;q.px+=dx;}f.dsd={};};
      // what the dice say is asked for: thrown again until it is so
      {const ra=resolveAttack;resolveAttack=function(A,D,k){let r=ra.apply(this,arguments);const W=window.WANT;if(W&&W.A===A&&!W.done){const g0=S.rng,sk=A.skill;if(W.skill)A.skill=W.skill;for(let i=0;i<4000&&!W.ok(r);i++){S.rng=mulberry32(i*7919+13);if(W.aim)A.driveSel=i%2?W.aim(A,D):null;r=ra.apply(this,arguments);}S.rng=g0;A.skill=sk;W.done=true;W.got=W.ok(r);W.r=r;}return r;};}
      {const ar=aiReact;aiReact=function(D){const k=ar.apply(this,arguments);return D===hero()&&window.ANS!==undefined?ANS:k;};}window.stopHitFor=()=>false;});
    return{p,c,pe};};

  await part('the panel',async()=>{const{p,c,pe}=await open({touch:true});
    const see=()=>p.evaluate(()=>{step(4,2);const w=document.getElementById('wrap'),d=document.getElementById('duDock'),vis=e=>!!e&&e.getClientRects().length>0;return{on:w.hasAttribute('data-duel'),dock:vis(d),cmds:d?[...d.querySelectorAll('.du-c')].filter(vis).map(e=>e.querySelector('b').firstChild.textContent.trim()):[],row:d?[...d.querySelectorAll('.du-row button')].filter(vis).map(e=>e.firstChild.textContent.trim()):[],old:[...document.querySelectorAll('#commands>:not(#duDock)')].some(vis),wide:document.documentElement.scrollWidth<=innerWidth+1};});
    await p.evaluate(()=>fight('dining',3,false));const s=await see();
    expect('the dining room has one panel: the four commands, Hold and Flow under them, and none of the tabs',s.on&&s.dock&&J(s.cmds)===J(['Slash','Overhead','Thrust','Sweep'].filter(x=>s.cmds.includes(x)))&&s.cmds.length===4&&s.row[0]==='Hold'&&s.row[1]==='Flow'&&!s.old&&s.wide,J(s));
    const at=await p.evaluate(()=>{const e=document.querySelector('#duDock .du-c:not([disabled])').getBoundingClientRect();return[e.left+e.width/2,e.top+e.height/2];});await p.touchscreen.tap(at[0],at[1]);
    const t=await p.evaluate(()=>{let g=0;while(!(S.game.ex&&S.game.ex.plan)&&g++<400)step(1,0);const ex=S.game.ex;return{A:ex&&ex.A&&ex.A.idx,seq:!!(ex&&ex.plan&&ex.plan.feel==='phrase'),beats:CHOREO.log&&CHOREO.log.beats};});
    expect('a tap on a command makes the blow, and it is a sequence',t.A===0&&t.seq&&t.beats.length>=2,J(t));
    // the switch off, and another fight
    const off=await p.evaluate(()=>{DUEL.want=false;fight('dining',3,false);step(4,2);const r={live:DUEL.live(),on:document.getElementById('wrap').hasAttribute('data-duel'),hp:foes().map(f=>f.maxHp),k:DUEL.N.foe.hp};DUEL.want=true;fight('dining',3,false);r.hpNew=foes().map(f=>f.maxHp);return r;});
    expect('with the switch off the dining room is the game’s own again, the men’s health with it',!off.live&&!off.on&&off.hpNew.every((h,i)=>h===Math.round(off.hp[i]*off.k)),J(off));
    const others=await p.evaluate(()=>{const out=[];for(const k of['street','lobby','office'].filter(k=>STAGES.some(q=>q.key===k))){fight(k,3,true);let n=0,rules=new Set(),blows=0,last=null;while(n++<1500&&S.story.key===k&&S.story.step==='fight'&&foes().length&&!hero().dead){step(1,0);const r=S.game.ex&&S.game.ex.res;if(r&&r!==last){last=r;blows++;for(const q of r.rules||[])if(/^duel\./.test(q.id||q))rules.add(q.id||q);}}out.push([k,DUEL.live(),blows,[...rules].length]);}return out;});
    expect('no other fight is under these rules, and none of their numbers reaches one',others.length>0&&others.every(o=>!o[1]&&o[2]>0&&o[3]===0),J(others));
    expect('nothing thrown on a phone',!pe.length,J(pe.slice(0,3)));await c.close();});

  // a blow of a man at Ilyas, and what came of it
  const theirs=(p,L)=>p.evaluate(L=>{const out=[];
    for(const q of L){fight('dining',7,false);const K=hero(),A=foes().find(f=>f.name===q.who);let j=0;for(const f of foes())if(f!==A)put(f,1060-60*j++,40);K.maxHp=K.hp=400;
      put(K,430,110);put(A,430+(A.wp.len>60?130:100),110);K.facing=1;A.facing=-1;setTarget(A.idx);A.tgt=K.idx;A._duW=q.big?1:0;A._duB=0;A._du=null;A.intent=null;step(24,0);
      window.ANS=q.ans;window.WANT={A,skill:q.hit?5:0,ok:r=>(q.hit?r.out==='hit'||r.out==='crit':q.ans==='parry'||q.ans==='counter'?r.out==='block':r.out==='dodge'||r.out==='block')&&!r.table&&!r.divRes&&!r.wallRes&&!r.propDmg&&!(r.drive)};
      S.auto=true;const h0=K.hp,g=S.game;g.active=A.idx;g.phase='input';g.aiAt=null;const ok=command(A.idx,q.kind);let n=0,seq=null,low=h0,x=[1e9,-1e9],W=window.WANT,ex0=null;
      // (the one exchange: a man who has hurt him may have a second blow at him, and that is another)
      while(n++<420&&(g.ex||n<4)){step(1,0);const ex=g.ex;if(!ex0)ex0=ex;else if(ex!==ex0)break;if(ex&&ex.A===A&&ex.plan&&seq==null){seq=ex.plan.feel==='phrase'?(q.big?BIGBLOW.log&&BIGBLOW.log.k:BLOWS.log&&BLOWS.log.n):'the game’s own';}low=Math.min(low,K.hp);x[0]=Math.min(x[0],K.p[PEL].x,A.p[PEL].x);x[1]=Math.max(x[1],K.p[PEL].x,A.p[PEL].x);if(![K.p[PEL].x,K.p[HEAD].y,A.p[HEAD].y].every(Number.isFinite))x=[NaN,NaN];}
      out.push({...q,ok,got:W.got,seq,took:h0-low,dmg:q.hit&&W.r?W.r.dmg:0,open:A.dead?null:DUEL.state(A)==='open'||A._du==='open'||A.downed,x:x.map(v=>Math.round(v))});window.WANT=null;window.ANS=undefined;}
    return out;},L);
  await part('their blows',async()=>{const{p,c,pe}=await open(),L=[];for(const who of['Iyla','Brask','Waiter'])for(const kind of['overhead','slash','thrust','sweep'])for(const ans of['parry','slip','back','counter','ward',null])for(const hit of[false,true])L.push({who,kind,ans,hit});
    const R=await theirs(p,L),can=R.filter(r=>r.ok&&r.got),bad=f=>R.filter(r=>r.ok&&r.got&&f(r)).map(r=>[r.who,r.kind,r.ans,r.hit?'lands':'fails',r.seq,r.took,r.dmg,r.x.join('-')].join(' '));
    expect('nearly every blow could be had as it was asked for',can.length>=L.length*.8,can.length+' of '+L.length);
    let q=bad(r=>r.seq===null||r.seq==='the game’s own');expect('every one of them is a sequence',!q.length,q.length+' '+J(q.slice(0,4)));
    q=bad(r=>r.took!==r.dmg);expect('it takes from him what the rules said and no more',!q.length,q.length+' '+J(q.slice(0,4)));
    q=bad(r=>!r.hit&&r.ans!=='counter'&&!r.open);expect('a man whose blow came to nothing is open',!q.length,q.length+' '+J(q.slice(0,4)));
    q=bad(r=>!(r.x[0]>60&&r.x[1]<1080));expect('nobody is thrown off the stage by it',!q.length,q.length+' '+J(q.slice(0,4)));
    const kinds=new Set(can.map(r=>r.seq));expect('and there is more than one thing to see',kinds.size>=10,kinds.size+' '+J([...kinds].slice(0,14)));
    expect('nothing thrown by their blows',!pe.length,J(pe.slice(0,3)));await c.close();});
  await part('the big blow',async()=>{const{p,c,pe}=await open(),L=[];for(const who of['Iyla','Brask','Waiter'])for(const ans of['parry','slip','back','counter','ward'])for(const hit of[false,true])L.push({who,kind:'overhead',ans,hit,big:true});
    const R=await theirs(p,L),can=R.filter(r=>r.ok&&r.got),S2=new Set(can.map(r=>r.seq));const q=can.filter(r=>!r.seq||r.seq==='the game’s own'||r.took!==r.dmg).map(r=>[r.who,r.ans,r.hit,r.seq,r.took,r.dmg].join(' '));
    expect('the big blow is a sequence by each answer, working and not: ten in all',can.length>=L.length*.8&&!q.length&&S2.size===10,can.length+' of '+L.length+' '+J([...S2])+' '+J(q.slice(0,4)));
    expect('nothing thrown by the big blow',!pe.length,J(pe.slice(0,3)));await c.close();});

  await part('what he is driven into',async()=>{const{p,c,pe}=await open();const L=[];for(const big of[false,true])for(const[what,how]of[['table','slam'],['table','break'],['paper','breach'],['glass','slam'],['glass','breach'],['plaster','slam'],['plaster','breach'],['chair','slam']])for(const who of big?['Iyla']:['Iyla','Brask','Waiter'])L.push({what,how,big,who});
    const R=await p.evaluate(L=>{const out=[];for(const q of L){fight('dining',11,false);const K=hero(),A=foes().find(f=>f.name===q.who),right=q.what==='glass'||q.what==='plaster';let o=null,P=null;
        if(q.what==='table'){const t=tableBox();o={l:t.l,r:t.r,z:S.table.dep};}else if(q.what==='chair'){P=S.props.find(P=>P.type==='chair'&&!P.broken);}else{const w=S.divs.find(w=>w.mat===q.what);if(q.how==='breach')w.hp=1;o={l:divL(w),r:divR(w),z:q.what==='plaster'?145:q.what==='paper'?122:clamp((w.d0+w.d1)/2,40,130)};}
        let j=0;for(const f of foes())if(f!==A)put(f,right?90+70*j++:1050-70*j++,60);const g=A.wp.len>60?125:95,x=P?440:right?o.l-50:o.r+44,z=P?110:o.z;put(K,x,z);put(A,x+(right?-g:g),z);K.facing=right?-1:1;A.facing=-K.facing;setTarget(A.idx);step(24,0);
        if(P){for(const f of S.props)if(f!==P&&Math.abs(f.box.cx-400)<140&&Math.abs(f.dep-110)<60)for(const v of f.pts){v.x+=f.box.cx<400?-200:260;v.px=v.x;}const dx=x-44-P.box.cx;for(const v of P.pts){v.x+=dx;v.px+=dx;}P.dep=108;step(3,0);}
        K.maxHp=K.hp=400;A._duW=q.big?1:0;A._duB=0;A.intent=null;window.ANS=q.big?'slip':null;CRASH.log=null;
        const mine=v=>q.what==='table'?v.kind==='table':q.what==='chair'?v.kind==='prop'&&v.ref===P:v.kind==='div'&&v.ref.mat===q.what;
        window.WANT={A,skill:4,aim:(A,D)=>{const v=driveOptions(A,D).find(mine);return v?v.id:null;},ok:r=>(r.out==='hit'||r.out==='crit')&&(q.what==='table'?r.table===q.how:q.what==='chair'?!!r.propDmg&&r.drive.ref===P:r.divRes===q.how&&r.div.mat===q.what)};
        S.auto=true;const G=S.game;G.active=A.idx;G.phase='input';G.aiAt=null;command(A.idx,q.big?'overhead':'slash');const W=window.WANT;let n=0,hitAt=null,brokeAt=null,ex0=null,h0=K.hp;const whole=()=>q.what==='table'?S.table.state!=='broken':P?!P.broken:W.r&&W.r.div?W.r.div.state!=='broken':true;
        while(n++<520&&(G.ex||n<4)){step(1,0);if(!ex0)ex0=G.ex;else if(G.ex!==ex0)break;if(hitAt==null&&K.hp<h0)hitAt=n;if(brokeAt==null&&!whole())brokeAt=n;}
        const r=W.r,log=CRASH.log,far=r&&r.div?Math.sign(K.station-r.div.x):0;out.push({...q,got:W.got,log,took:h0-K.hp>=(r?r.dmg:0),should:q.how==='breach'||q.how==='break'||q.what==='chair',broke:!whole(),early:brokeAt!=null&&hitAt!=null&&brokeAt<=hitAt+1,daze:!!K.daze||K.dead,side:r&&r.div?(q.how==='breach'?far===(right?1:-1):far===(right?-1:1)):true,left:!!(CRASH.held||CRASH.wait)});window.WANT=null;window.ANS=undefined;}
      return out;},L);
    const got=R.filter(r=>r.got),bad=f=>got.filter(f).map(r=>[r.who,r.what,r.how,r.big?'big':'',J(r.log)].join(' ')),kinds=new Set(got.map(r=>r.what+' '+r.how));
    expect('each thing he can be driven into was had, by an ordinary blow or the big one',kinds.size===8,[...kinds].join(', '));
    let q=bad(r=>!r.log);expect('each is a sequence',!q.length,J(q.slice(0,4)));
    q=bad(r=>r.broke!==r.should);expect('it breaks if the rules said so and not if they did not',!q.length,J(q.slice(0,4)));
    q=bad(r=>r.early);expect('and it breaks when he gets to it, not when he is hit',!q.length,J(q.slice(0,4)));
    q=bad(r=>!r.side||!r.took||r.left);expect('he is on the side of it the rules said, and has paid for it',!q.length,J(q.slice(0,4)));
    expect('nothing thrown by any of it',!pe.length,J(pe.slice(0,3)));await c.close();});

  await part('the endings that kill',async()=>{const{p,c,pe}=await open();
    const R=await p.evaluate(()=>{const B=CHOREO.B,out=[];const ends=Object.keys(B).filter(k=>/^k_/.test(k)||['clean','passhead','headoff','through','close','throat','skewer'].includes(k));
      const kill=(k,gore)=>{fight('dining',13,false);S.gore=gore;const K=hero(),D=foes().find(f=>f.name==='Brask'),Q=B[k],w=Q.want,cmd=Object.entries(Q.for||{slash:1}).sort((a,b)=>b[1]-a[1])[0][0];let j=0;for(const f of foes())if(f!==D){put(f,k==='skewer'?620:1050-60*j,k==='skewer'&&!j?110:40);j++;}
        let x=430,z=110,fa=1;if(/k_wall|k_smash/.test(k)){x=divL(S.divs[1])-95-112;z=70;}if(/k_table|k_edge/.test(k)){const t=tableBox();fa=-1;x=t.r+95+112;z=S.table.dep;}put(K,x,z);put(D,x+fa*112,z);K.facing=fa;D.facing=-fa;setTarget(D.idx);D.hp=4;D._du='open';D._duW=0;step(20,0);
        Q.want=()=>[90,'asked for'];window.WANT={A:K,ok:r=>r.out==='hit'||r.out==='crit'};S.auto=true;const G=S.game;G.active=0;G.phase='input';G.aiAt=null;const ok=command(0,cmd);let n=0,beats=null;while(n++<600&&(G.ex||n<4)&&!(D.dead&&n>400)){step(1,0);if(G.ex&&G.ex.A===K&&G.ex.plan&&!beats)beats=G.ex.plan.feel==='phrase'?CHOREO.log.beats.slice():['the game’s own'];if(D.dead&&!G.ex)break;}step(30,0);Q.want=w;window.WANT=null;return{k,cmd,ok,beats,had:!!beats&&beats.includes(k),dead:D.dead,off:!!D.severed,head:!!Q.head};};
      for(const k of ends)out.push(kill(k,'red'));const bare=['headoff','clean','passhead','k_knees'].map(k=>kill(k,'off'));S.gore='red';
      // how often: the sequences he would make of two hundred killing blows
      const share={};fight('dining',13,false);const K=hero(),D=foes().find(f=>f.name==='Brask');put(K,430,110);put(D,542,110);for(const f of foes())if(f!==D)put(f,1050,40);const t0=S.game.turnNo;for(const cmd of['slash','overhead','thrust']){let h=0;for(let i=0;i<150;i++){S.game.turnNo=1000+i;const c=CHOREO.compose(K,D,{seed:i*7331+cmd.length,out:'hit',dmg:99,kind:cmd,tech:{key:'std'}},cmd);if(c&&c.end&&c.end.head)h++;}share[cmd]=h/150;}S.game.turnNo=t0;return{out,bare,share};});
    const own=R.out.filter(r=>/^k_/.test(r.k)),had=R.out.filter(r=>r.had);
    expect('the game’s own special kills end his sequences: most of them had when asked for, each kills',own.filter(r=>r.had).length>=own.length*.7&&R.out.every(r=>r.dead),had.length+' of '+R.out.length+'; not had: '+R.out.filter(r=>!r.had).map(r=>r.k+' ('+(r.beats||[]).join('>')+')').join(', '));
    const q=had.filter(r=>r.off!==r.head).map(r=>r.k);expect('a head comes off where it should and nowhere else',!q.length&&had.filter(r=>r.head).length>=3,J(q));
    expect('with the blood off nobody loses one',R.bare.every(r=>r.dead&&!r.off),J(R.bare.map(r=>[r.k,r.off])));
    expect('how often is the game’s own chance: about three killing slashes in five, some of the blows from above, none on the point',R.share.slash>.45&&R.share.slash<.75&&R.share.overhead>.15&&R.share.overhead<.6&&R.share.thrust===0,J(R.share));
    expect('nothing thrown by the endings',!pe.length,J(pe.slice(0,3)));await c.close();});

  await part('whole fights',async()=>{const play=async(sd,ev,pol)=>{const{p,c,pe}=await open();const r=await p.evaluate(([sd,ev,pol])=>{DUEL.pol=pol;SimDice.own=false;Math.random=mulberry32(sd*977+5);S.rng=Math.random;S.storyAuto=true;S.auto=true;storyGo('dining');step(30,ev);if(S.cut)cutSkip();let g=0;while(S.game.phase==='cut'&&g++<900)step(1,ev);
        const L=[];let last=null,n=0,his=0,seq=0,out=0,longest=0,ex0=null,t0=0;while(n++<9000&&S.story.key==='dining'&&S.story.step==='fight'&&foes().length&&!hero().dead){step(1,ev);const ex=S.game.ex;if(ex!==ex0){if(ex0)longest=Math.max(longest,S.t-t0);ex0=ex;t0=S.t;}if(ex&&ex.plan&&ex.plan!==last){last=ex.plan;if(ATTACKS.includes(ex.cmd)){his++;if(ex.plan.feel==='phrase')seq++;}L.push([ex.A.name,ex.cmd,ex.res&&ex.res.out,ex.res&&ex.res.dmg,S.t.toFixed(2)].join(' '));}
          for(const f of S.F)if(!f.gone&&!f.entering&&!f.offstage&&!f.dead&&!(f.p[PEL].x>-40&&f.p[PEL].x<W+40&&f.p[PEL].y>-200&&f.p[PEL].y<H+60))out++;}
        return{L,n,his,seq,out,longest:+longest.toFixed(1),hp:hero().hp};},[sd,ev,pol]);await c.close();return{...r,pe};};
      const R=[];for(const sd of[5,6,8,9])R.push(await play(sd,0,sd%2?'plan':'rand'));
      expect('they end, with nobody off the stage and nothing thrown',R.every(r=>r.n<9000&&!r.out&&!r.pe.length),J(R.map(r=>[r.n,r.out,r.pe.slice(0,1)])));
      const his=R.reduce((x,r)=>x+r.his,0),seq=R.reduce((x,r)=>x+r.seq,0);expect('more than three blows in four of theirs and his are sequences, and none goes on past nine seconds',seq>=his*.75&&R.every(r=>r.longest<9),seq+' of '+his+', the longest '+Math.max(...R.map(r=>r.longest)));
      const again=await play(5,0,'plan'),drawn=await play(5,4,'plan');expect('the same seed is the same fight, drawn or not',J(again.L)===J(R[0].L)&&J(drawn.L)===J(R[0].L),R[0].L.length+' blows');});
  await b.close();console.log(rep.join('\n'));console.log('errors '+errs.length+' '+J(errs.slice(0,8)));process.exit(errs.length?1:0);})();
