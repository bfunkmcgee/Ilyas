// The feel of a fight as it is seen (sk_feelui.js, since V124), at a phone held upright: the camera close on the two in a blow and wide
// on his turn, the burst of a blow behind the man it lands on, Flow as chips that play through with the next blow picked ahead, the
// two rows in the Options panel, a special kill's name and line. In test_page.html, which has none of Flow's parts, the camera, the
// burst and the cards are as they were.
// usage: node sk_feel_page.js
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process');
const PAGE=path.join(__dirname,process.env.PAGE||'test_page.html'),TEST=path.join(os.tmpdir(),'sk-feel-test-'+process.pid+'.html');
cp.execFileSync('python3',[path.join(__dirname,'tools','flow_test.py'),TEST,PAGE]);
(async()=>{const b=await chromium.launch({executablePath:process.env.SK_CHROMIUM||(fs.existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined)}),errs=[],rep=[];
  const expect=(label,cond,info)=>{rep.push((cond?'ok   ':'FAIL ')+label+(info?'  '+info:''));if(!cond)errs.push(label+(info?' ('+info+')':''));},J=o=>JSON.stringify(o);
  const open=async file=>{const p=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true})).newPage();
    p.on('pageerror',e=>errs.push('page: '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_|net::/.test(m.text()))errs.push('console: '+m.text());});
    await p.addInitScript(()=>{window.requestAnimationFrame=cb=>{window.__raf=cb;return 1;};try{localStorage.removeItem('sk_flow');}catch(e){/* none */}});
    await p.goto('file://'+file);await p.waitForTimeout(400);
    await p.evaluate(()=>{S.soundOn=false;let a=13;Math.random=()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff;};S.rng=Math.random;
      window.__now=performance.now()+1000;performance.now=()=>window.__now;const R=window.render;
      window.step=(k,draw)=>{for(let i=0;i<k;i++){window.__now+=16.7;window.render=draw?R:()=>{};const f=window.__raf;window.__raf=null;if(f)f(window.__now);}window.render=R;};
      // three men in the street and his turn; the blow that is asked for hits
      window.lab=(hp,o={})=>{const l=document.getElementById('stLab');if(l&&!document.getElementById('stMenu').hidden)l.click();S.auto=false;S.arenaKey='street';S.tableOn=false;S.divOn=false;S.cfg.n=3;S.cfg.crew=false;S.cfg.ally.on=false;S.cfg.hero.weapon='elven';
        S.cfg.foes.forEach((f,i)=>Object.assign(f,{seed:7201+i*30,weapon:'sword',skill:2,temper:'plain'}));S.F=[];rosterBuild();restart();step(30);
        const K=hero();foes().forEach((f,i)=>{f.hp=f.maxHp=hp;f.ready=1e9;const x=430+i*90;const dx=x-f.p[PEL].x;for(const q of f.p){q.x+=dx;q.px+=dx;}for(const s of f.steps){s.active=false;s.plant={x:s.plant.x+dx,y:s.plant.y};}f.station=x;f.lane=f.dep=f.stepDep=92;});
        resyncSides();startTurn(K.idx);setTgt(K,foes()[0].idx);K.hp=K.maxHp;step(o.wait||90);return S.game.phase;};
      const ra=resolveAttack;resolveAttack=function(A,D,k,op,T){if(A!==hero()||window.__in)return ra.apply(this,arguments);window.__in=true;try{return resolveForced(A,D,k,op,T||pickTechnique(A,D,k),'hit');}finally{window.__in=false;}};
      window.cast=()=>({v:Math.round(cam.viewW),L:cam.x-cam.viewW/2,R:cam.x+cam.viewW/2});});
    return p;};

  let p=await open(TEST),r;
  r=await p.evaluate(()=>({on:[FEEL.cam,FEEL.flash,FEEL.flow],rows:['cam','link'].map(k=>!!FLOW.panel.querySelector('input[data-k="'+k+'"]'))}));
  expect('on where Flow\'s parts are on, with a row each for the camera and Flow in the panel',r.on.every(Boolean)&&r.rows.every(Boolean),J(r));

  // the camera
  const camRun=()=>p.evaluate(()=>{lab(900);const w0=cast(),K=hero(),D=foes()[0];command(K.idx,'slash');const ex=S.game.ex;let min=1e9,both=true,n=0;while(S.game.ex===ex&&n++<400){step(1);const c=cast();min=Math.min(min,c.v);if(ex.impactDone)both=both&&[K,D].every(f=>f.p[PEL].x>c.L&&f.p[PEL].x<c.R);}
    for(const f of foes())f.ready=1e9;startTurn(K.idx);step(150);return{turn:w0.v,blow:min,both,after:cast().v};});
  r=await camRun();
  expect('the camera comes in on the two in the blow and is wide again on his turn',r.blow<r.turn*.72&&r.both&&r.after>r.turn*.9,J(r));
  const near=r;
  // the burst
  r=await p.evaluate(()=>{lab(900);const K=hero(),D=foes()[0];command(K.idx,'overhead');let got=null,n=0;while(!got&&n++<300){step(1);if(S.flashes.length){const L=[];envItems(L);const q=L.filter(i=>i.feel);got={n:q.length,of:S.flashes.length,behind:q.every(i=>i.d>i.feel.d),man:q.every(i=>i.d>D.dep),at:q.map(i=>[i.d,D.dep,K.dep])};}}step(4,true);return got;});
  expect('the burst of a blow is in the draw list behind the man it lands on',!!r&&r.n>=1&&r.n===r.of&&r.behind&&r.man,J(r));

  // Flow: picked ahead
  r=await p.evaluate(()=>{lab(1);FEEL.zero();const K=hero(),D=foes()[0],row=()=>document.getElementById('feelNext'),was=row().hidden;command(K.idx,'slash');const ex=S.game.ex;step(6);const up=!row().hidden,b=row().querySelector('button[data-n="thrust"]');
    b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));const on=b.getAttribute('aria-pressed');let asked=false,n=0;while(n++<600&&S.game.ex===ex){step(1);if(S.opening)asked=true;}
    const nx=S.game.ex;return{was,up,on,asked,dead:D.dead,cmd:nx&&nx.cmd,fin:D.finType,name:D.finName,queued:FEEL.stat.queued,links:FEEL.stat.links};});
  expect('the row of blows is up while his own is on its way; one picked there follows as the Flow link, with nothing asked',r.was&&r.up&&r.on==='true'&&!r.asked&&r.dead&&r.cmd==='thrust'&&r.queued===1,J(r));
  // and not picked
  r=await p.evaluate(()=>{lab(1);const K=hero();command(K.idx,'slash');let n=0;while(n++<600&&!S.opening)step(1);const o=S.opening;if(!o)return null;step(2);const el=document.getElementById('opening');
    const out={src:o.source,flow:!!o.flow,scale:openScale(o),chips:el.classList.contains('flowq'),row:document.getElementById('feelNext').hidden,n:openingChoices(o).length};resolveOpening('hold');step(30);return out;});
  expect('not picked, the link is a row of chips at half speed, not the card',!!r&&r.src==='flow'&&r.flow&&r.scale===.5&&r.chips&&r.row,J(r));
  // a special kill: its name said, its line in the log
  r=await p.evaluate(()=>{lab(1);FEEL.force='boot';const K=hero(),D=foes()[0];command(K.idx,'thrust');let said=null,n=0;while(n++<500&&!D.dead)step(1);said=S.callouts.map(c=>c.text);step(4,true);FEEL.force=null;const L=[...document.querySelectorAll('.lg-fin')].map(e=>e.textContent);return{dead:D.dead,said,log:L[0]||L[L.length-1]||null,has:L.some(t=>t.includes(FEEL.KILLS.boot.n)&&t.includes(FEEL.KILLS.boot.say))};});
  expect('a special kill has its name over it and its line in the log',r.dead&&r.said.includes('Kicked off the blade')&&r.has,J(r));

  // the switches
  await p.evaluate(()=>{flowPanel(true);for(const k of ['cam','link'])FLOW.panel.querySelector('input[data-k="'+k+'"]').click();flowPanel(false);});
  r=await camRun();const q=await p.evaluate(()=>{const kept=JSON.parse(localStorage.getItem('sk_flow')||'{}');lab(1);const K=hero();command(K.idx,'slash');step(6);const row=document.getElementById('feelNext').hidden;let n=0;while(n++<600&&!S.opening)step(1);const o=S.opening;return{on:[FEEL.cam,FEEL.flow],kept:[kept.cam,kept.link],row,src:o&&o.source,flow:o&&!!o.flow};});
  expect('switched off in the panel they are off, and stay off: the camera as it was, the full card for a link, no row',r.blow>near.blow*1.15&&q.on.every(x=>x===false)&&q.kept.every(x=>x===false)&&q.row&&q.src==='flow'&&!q.flow,J({cam:r,...q}));
  await p.close();

  // the page without Flow's parts
  p=await open(PAGE);r=await camRun();const t=await p.evaluate(()=>{lab(900);command(hero().idx,'slash');let any=0,n=0;while(n++<200){step(1);const L=[];envItems(L);any+=L.filter(i=>i.feel).length;}return{on:[FEEL.cam,FEEL.flash,FEEL.flow],burst:any,row:!!document.getElementById('feelNext')};});
  expect('without Flow\'s parts none of it is there',t.on.every(x=>!x)&&t.burst===0&&!t.row&&r.blow>near.blow*1.15,J({cam:r,...t}));await p.close();

  console.log(rep.join('\n'));try{fs.unlinkSync(TEST);}catch(e){/* gone already */}
  if(errs.length){console.log('\nFAILED '+errs.length+':\n'+errs.join('\n'));await b.close();process.exit(1);}
  console.log('\nfeel page: all '+rep.length+' checks pass');await b.close();})();
