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
//   7. Steeliea (spike/phrase/prowl.js, V153): every part of her fighting is in her catalog and can be had; each takes off what the rules said and no
//      more; what she does with a man she has hold of, and one who has hold of her; whole fights beside Ilyas and against him, the same from the same
//      seed whatever was fought before; one who is a machine (bloodless) throws sparks for blood; and a fight she is not in is the same with her fighting there or not.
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

  await part('Steeliea',async()=>{const src=await import('file://'+path.join(__dirname,'spike/three/hunt_moves.js')),LIST=src.SECTIONS.flatMap(q=>q[2]).filter(e=>e.cmd);
    const{p,c,pe}=await open();const R=await p.evaluate(LIST=>{const HER='Steeliea',H=window.HUNT,cat=new Set(LIST.map(e=>e.k).filter(Boolean)),missing=Object.keys(H.B).filter(k=>!cat.has(k)),out=[];
      // the two of them on the street, she beside him and one man before her
      const lay=(e,sd)=>{const o=e.o||{};if(S.story)storyQuit();document.body.classList.remove('story');SimDice.own=false;Math.random=mulberry32(sd*977+5);S.rng=Math.random;Object.assign(S.cfg.hero,{weapon:'elven',skill:5});S.cfg.n=1;S.cfg.crew=false;S.cfg.ally.on=true;Object.assign(S.cfg.ally,{seed:7391,weapon:'dagger',skill:5});Object.assign(S.cfg.foes[0],{seed:7201,weapon:'sword',skill:3,temper:'plain'});
        S.backroom=S.deep=false;S.introOn=false;S.auto=S.storyAuto=false;S.tableOn=S.divOn=false;S.arenaKey='street';S.F=[];rosterBuild();S.F.find(f=>f.ally).name=HER;restart();const I=hero(),A=S.F.find(f=>f.ally),D=S.F.find(f=>f.team===1),x=e.x||290;const st=(f,x,z,fa)=>{f.station=x;f.lane=f.dep=f.stepDep=z;f.vdep=0;f.facing=fa;f.build();};
        for(const f of[A,D]){f.maxHp=f.hp=999;f.foot=footMaxOf(f);f.ready=1e6;}I.hidden=I.gone=true;I.ready=1e6;st(I,40,20,1);st(A,x,100,1);st(D,x+e.gap,100,o.back?1:-1);A.stow=false;A.tgt=D.idx;D.tgt=A.idx;if(o.down)knockDown(D);if(o.held){A.facing=o.held==='front'?1:-1;makeClinch(D,A,o.held!=='front');}S.game.phase='cut';S.game.active=-1;S.game.ex=null;S.opening=null;step(o.down?70:24,0);return{A,D};};
      const td=tryDisarm,so=startOpening,ra=resolveAttack,ar=aiReact,rg=resolveGrab,rt=resolveThrow,rb=resolveBreak,ti=throwInfo,co=considerOpening,cf=considerFlow,cg=considerGang;let N=null;tryDisarm=()=>null;startOpening=considerOpening=considerFlow=considerGang=()=>undefined;
      resolveAttack=function(A,D,k,op,T){const w=N&&N.want;if(!w)return ra.apply(this,arguments);let r=null;const g0=S.rng;for(let i=0;i<4000;i++){S.rng=mulberry32(i*7919+13);r=ra.apply(this,arguments);if(r.out===w&&!r.wallRes&&!r.table&&!r.propDmg&&!r.divRes&&!r.drive)break;}S.rng=g0;N.res=r;return r;};
      aiReact=function(D){return N?N.ans:ar.apply(this,arguments);};resolveGrab=function(){const r=rg.apply(this,arguments);if(N){r.ok=N.ok;r.crush=false;}return r;};resolveThrow=function(){const r=rt.apply(this,arguments);if(N){r.ok=N.ok;r.dmg=r.ok?7:0;}return r;};resolveBreak=function(){const r=rb.apply(this,arguments);if(N)r.ok=N.ok;return r;};
      throwInfo=function(A){const D=N&&N.as&&A.clinch&&(A.clinch.a===A?A.clinch.b:A.clinch.a);if(!D)return ti.apply(this,arguments);const d=Math.sign(D.station-A.station)||A.facing;return{how:N.as,x:N.as==='slam'?D.station+d*44:A.station-d*72,hazard:null};};
      const go=(e,A,D,cmd,how)=>{const o=e.o||{},by=o.his?D:A,at=o.his?A:D;if(how==='kill')D.hp=1;N={want:['ok','fail'].includes(how)?null:how==='kill'?'hit':how,ans:e.ans||null,ok:o.ok!==false,as:o.as||null,res:null};H.force=o.his?null:e.seq;H.how=o.dodge||null;H.log=null;const hp=at.hp,g=S.game;by.ready=0;for(const f of[A,D])f.foot=footMaxOf(f);g.phase='input';g.active=by.idx;g.aiAt=null;command(by.idx,cmd);
        let n=0,far=0,plan=null;while(n++<600&&(g.phase==='exchange'||n<4)){step(1,0);if(g.ex&&g.ex.plan)plan=g.ex.plan;for(const f of[A,D]){const q=f.p[PEL];if(!isFinite(q.x)||q.x<-30||q.x>W+30||q.y>H+40||q.y<-260)far++;}}g.phase='cut';g.active=-1;return{n,far,took:hp-at.hp,dmg:N.res?N.res.dmg:null,out:N.res?N.res.out:null,log:H.log&&H.log.beats,dead:D.dead,plan:!!plan};};
      for(const e of LIST){const o=e.o||{},{A,D}=lay(e,7),r=go(e,A,D,e.cmd,e.how);const more=[];for(const k of o.then||[])more.push([k,go({...e,seq:{}},A,D,k,'hit')]);step(20,0);out.push({id:e.id,k:e.k,how:e.how,want:e.seq,cmd:e.cmd,ok:o.ok!==false,...r,more,clinch:!!A.clinch,x:[A.station,D.station].map(Math.round),err:H.err||null});H.err=null;}
      Object.assign(H,{force:null,how:null});N=null;return{missing,out};},LIST);
    const L=R.out,blow=L.filter(r=>r.dmg!=null&&!['kill'].includes(r.how));
    expect('every part of her fighting is in her catalog',!R.missing.length,J(R.missing));
    const had=L.filter(r=>r.k),not=had.filter(r=>!(r.log||[]).includes(r.k));expect('each can be had, and plays when asked for',had.length>=38&&!not.length,had.length+' parts; not had: '+J(not.map(r=>[r.id,r.log])));
    const th=L.filter(r=>r.want&&r.want.then),short=th.filter(r=>r.want.then.some(k=>!(r.log||[]).includes(k)));expect('a second and a third opening go in behind the first when they are asked for',th.length>=4&&!short.length,J(short.map(r=>[r.id,r.log])));
    const off=blow.filter(r=>!['hit','crit'].includes(r.out)?r.took!==0:Math.abs(r.took-r.dmg)>.01);expect('a blow takes off what the rules said and no more, and one that is stopped nothing',blow.length>=30&&!off.length,blow.length+' blows; '+J(off.map(r=>[r.id,r.out,r.dmg,r.took])));
    expect('what kills him kills him',L.filter(r=>r.how==='kill').length>=15&&L.every(r=>r.how!=='kill'||r.dead),J(L.filter(r=>r.how==='kill'&&!r.dead).map(r=>r.id)));
    const g=k=>L.find(r=>r.id===k);expect('her Grab holds him, or is thrown off; what she does there keeps him; a throw or a push lets him go',g('grab').clinch&&g('grabback').clinch&&!g('slipoff').clinch&&g('headbutt').clinch&&g('knee').clinch&&g('elbow').clinch&&!g('push').clinch&&!g('hip').clinch&&!g('slam').clinch&&!g('hipback').clinch&&!g('c7').clinch,J(['grab','grabback','slipoff','headbutt','knee','elbow','push','hip','slam','hipback','c7'].map(k=>[k,g(k).clinch])));
    expect('a man who has hold of her does not keep it',!g('freefront').clinch&&!g('freeback').clinch&&!g('shoulder').clinch&&J(g('freefront').log)==='["breakfree"]',J([g('freefront').clinch,g('freeback').clinch,g('shoulder').clinch,g('freefront').log]));
    const lost=L.filter(r=>r.far||r.n>=600||r.err||r.more.some(m=>m[1].far||m[1].n>=600));expect('nobody leaves the stage, none of it goes on past ten seconds, nothing is caught going wrong',!lost.length,J(lost.map(r=>[r.id,r.far,r.n,r.err&&r.err.slice(0,120)])));
    expect('nothing thrown by any of it',!pe.length,J(pe.slice(0,3)));await c.close();
    // whole fights, and what one leaves for the next
    const w=await open(),F=(o,ev,at)=>(at||w).p.evaluate(([o,ev])=>{const HER='Steeliea';HUNT.on=o.on!==false;if(S.story)storyQuit();document.body.classList.remove('story');SimDice.own=false;Math.random=mulberry32(o.sd*977+5);S.rng=Math.random;const two=o.two,h={seed:7391,weapon:'dagger',skill:5};Object.assign(S.cfg.hero,{weapon:'elven',skill:5});S.cfg.crew=false;S.cfg.n=two?2:1;S.cfg.ally.on=!!two;
        if(two){Object.assign(S.cfg.ally,h);Object.assign(S.cfg.foes[0],{seed:5113,weapon:'axe',skill:3,temper:'brute'});Object.assign(S.cfg.foes[1],{seed:7741,weapon:'spear',skill:3,temper:'plain'});}else Object.assign(S.cfg.foes[0],h,{temper:'plain'});
        S.backroom=S.deep=false;S.introOn=false;S.auto=S.storyAuto=true;S.tableOn=S.divOn=false;S.arenaKey='street';S.seedNext=100+o.sd;S.F=[];rosterBuild();if(o.her!==false)(two?S.F.find(f=>f.ally):S.F[1]).name=HER;restart();
        const L=[],U=new Set();let last=null,n=0,far=0,end=0;while(n++<9000){step(1,ev);const ex=S.game.ex;if(ex&&ex.plan&&ex.plan!==last){last=ex.plan;L.push([ex.A.name,ex.cmd,ex.res&&ex.res.out,ex.res&&ex.res.dmg,ex.A.station|0,S.t.toFixed(2)].join(' '));if(ex.A.name===HER&&HUNT.log)for(const b of HUNT.log.beats)U.add(b);}
          for(const f of S.F)if(!f.dead&&!(f.p[PEL].x>-40&&f.p[PEL].x<W+40&&f.p[PEL].y>-260&&f.p[PEL].y<H+60))far++;if(![0,1].every(t=>S.F.some(f=>f.team===t&&!f.dead))&&++end>60)break;}HUNT.on=true;return{L,n,far,parts:[...U],err:HUNT.err||null};},[o,ev]);
    const A=[];for(const sd of[3,4,5])A.push(await F({sd,two:true},0),await F({sd,two:false},0));const all=new Set(A.flatMap(r=>r.parts));
    expect('whole fights, she beside him and against him: they end, nobody off the stage, nothing thrown',A.every(r=>r.n<9000&&!r.far&&!r.err)&&!w.pe.length,J(A.map(r=>[r.n,r.L.length,r.far,r.err]))+J(w.pe.slice(0,2)));
    const st=k=>[...all].filter(b=>w.style[k].includes(b)).length;
    w.style=await w.p.evaluate(()=>({heels:HUNT.HEELS,legs:HUNT.LEGS,wire:HUNT.WIRE,two:HUNT.TWO}));expect('in six of them she uses her heels, her legs, the wire and both knives, and most of what she has',st('heels')>=3&&st('legs')>=2&&st('wire')>=2&&st('two')>=2&&all.size>=22,all.size+' parts: '+[...all].join(' '));
    // (each in a page of its own: the game's clock runs on from one fight to the next)
    const fresh=async(o,ev)=>{const q=await open();try{return await F(o,ev,q);}finally{await q.c.close();}},drawn=await fresh({sd:3,two:true},4),no=await fresh({sd:4,two:true,her:false},0),nor=await fresh({sd:4,two:true,her:false,on:false},0);
    expect('the same seed is the same fight, drawn or not',J(drawn.L)===J(A[0].L),A[0].L.length+' blows');
    expect('nothing of how she fought goes with her into the next fight',await w.p.evaluate(()=>{const had=!!HUNT.used&&HUNT.last.length>0;restart();return had&&!HUNT.used&&!HUNT.last.length;}));
    const dry=await w.p.evaluate(()=>{const D=S.F[1],q={x:D.p[CHE].x,y:D.p[CHE].y},B0=bleed,so=S.hooks.sound,g=S.gore;let red=0;const say=[];bleed=()=>{red++;};S.hooks.sound=k=>{say.push(k);};S.gore='red';const go=()=>{red=0;say.length=0;FEEL.kit.spray(D,q,1,8,1);FEEL.kit.wet(S.F[0],D);return[red,say.join()];};const man=go();D.bloodless=true;const toy=go();delete D.bloodless;bleed=B0;S.hooks.sound=so;S.gore=g;return{man,toy};});expect('a sequence draws blood from a man, and sparks and a clang from one who is a machine (bloodless)',J(dry)===J({man:[1,'hit'],toy:[0,'clang']}),J(dry));
    // (at the masked ball, beside him against Dozo and Domo: what she strikes there is hers, but for what she leaves to the game against anybody, as a blow too quick to leap on a man who is
    // down; and while her knife is knocked out of her hand, till she has it again, she fights like anyone: those are not counted. Those two are machines. The fight is not the same twice from here, so what is asked is most of it)
    {const q=await open(),r=await q.p.evaluate(()=>{const o={blows:0,hers:0,not:[],parts:[],dry:null,who:[],far:0,err:null};S.seedNext=43;SimDice.own=true;S.auto=S.storyAuto=true;storyGo('duet');for(let i=0;i<9000&&!(S.story.step==='fight'&&!S.cut);i++){if(S.cut&&S.cut.skip)cutSkip();step(1,0);}
      const L=S.F.find(f=>f.ally),V=S.F.filter(f=>f.team===1&&!f.npc);o.who=[L.name,...V.map(f=>f.name)];o.dry=V.map(f=>!!f.bloodless);let was=null,log=HUNT.log;const P=new Set();
      for(let i=0;i<9000&&S.story.step==='fight'&&!S.cut;i++){step(1,0);const ex=S.game.ex;if(ex&&ex.plan&&ex.plan!==was){was=ex.plan;if(ex.A===L&&L.weaponKey==='dagger'&&/^(slash|thrust|overhead|sweep)$/.test(ex.cmd)){o.blows++;if(HUNT.log&&HUNT.log!==log){log=HUNT.log;o.hers++;for(const k of log.beats)P.add(k);}else o.not.push(ex.cmd);}}for(const f of S.F)if(!f.dead&&!f.npc&&!isFinite(f.p[PEL].x+f.p[PEL].y))o.far++;}
      o.parts=[...P];o.err=HUNT.err||null;return o;});
    expect('at the ball she fights Dozo and Domo her own way, and both of them are machines',J(r.who)===J(['Steeliea','Dozo','Domo'])&&r.hers>=2&&r.hers>=r.blows*.6&&r.parts.length>=2&&J(r.dry)==='[true,true]'&&!r.far&&!r.err&&!q.pe.length,J([r,q.pe.slice(0,2)]));await q.c.close();}
    expect('a fight she is not in is the same with her way of fighting there or not',J(no.L)===J(nor.L)&&no.L.length>3,no.L.length+' blows');
    await w.c.close();});
  await b.close();console.log(rep.join('\n'));console.log('errors '+errs.length+' '+J(errs.slice(0,8)));process.exit(errs.length?1:0);})();
