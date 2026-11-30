// Which drawings read a painter's scratch point after the frame it was made in (FramePts, sk_figui.js).
// usage: node uiwork/engine/stale.js <page.html> [frames]     (env SCN: the moments, comma apart, as uiwork/engine/ab.js takes them)
// The page is opened plain with ?vpoison=2, where every point knows its frame and where it was made, and each moment is played
// drawn for so many frames; what FramePts.stale gathered is printed: how often, where the late read was, where the point was made.
// Nothing printed for a moment is the answer wanted. A point read late is one that was kept: its maker should have used
// FramePts.keep(x,y) or run inside FramePts.kept(fn). A point with something hung on it (anything but x, y and h set on it) is
// listed too: that stays on it when it is handed out again, so such a point is made as an object of its own.
const {chromium}=require('playwright');const path=require('path');
const L=require(path.join(__dirname,'..','look','places.js'));
const PAGE=path.resolve(process.argv[2]||'ragdoll-skirmish-lab.html'),N=+(process.argv[3]||40);
// (env VIEW and DPR: the screen and its pixels a point; 412x714 at 2 is the look review's phone, where the painters draw their finest)
const [VW,VH]=(process.env.VIEW||'390x844').split('x').map(Number),PR=+(process.env.DPR||1);
const SCN=(process.env.SCN||'lab:street,lab:field,dining:f5,office:f4,lobby:f4,yard1:t12,sh1:f4,toll:f4,gondola:f3,highway:f4,roof:t16,deep:f4').split(',');
(async()=>{const b=await chromium.launch({executablePath:L.chromiumPath()});let bad=0;
  for(const sc of SCN){const [kind,arg]=sc.split(':');
    const p=await (await b.newContext({viewport:{width:VW,height:VH},deviceScaleFactor:PR,isMobile:VW<900,hasTouch:VW<900})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
    await p.addInitScript(()=>{window.requestAnimationFrame=cb=>{if(cb.name==='frame')window.__raf=cb;return 1;};});
    await p.goto('file://'+PAGE+'?lab&host=0&layers=0&lamps=0&motion=0&vpoison=2'+(process.env.Q||''));await p.waitForTimeout(900);
    await p.evaluate(L.pageSetup);await p.evaluate(()=>{try{storyMenu(false);document.body.classList.remove('story');}catch(e){}});
    // (the fast-forward is not drawn, so nothing is gathered on the way; the moment's own frames are)
    if(kind==='lab')await p.evaluate(g=>{S.arenaKey=g;S.backroom=false;S.deep=false;S.introOn=false;S.cfg.n=2;S.cfg.crew=false;S.cfg.ally.on=true;S.auto=true;S.allyAuto=true;S.F=[];rosterBuild();restart();
      drawing(false);let n=0,t0=null;while(n<9000){step(1);n++;if(S.game.phase==='exchange'&&S.game.ex){if(t0==null)t0=S.t;if(S.t>t0+2)break;}}drawing(true);},arg);
    else{await p.evaluate(L.stageStart,[kind,false]);await p.evaluate(m=>{const k=m[0],T=+m.slice(1),key=window.__key;let n=0,tf=null;
      const inFight=()=>S.story&&S.story.step==='fight'&&(S.game.phase==='input'||S.game.phase==='exchange');
      while(S.story&&S.story.key===key&&n<12000){if(k==='f'){if(tf==null&&inFight())tf=S.t;if(tf!=null&&S.t>=tf+T)break;}else if(S.t>=window.__t0+T)break;step(1);n++;}drawing(true);},arg);}
    const r=await p.evaluate(N=>{step(N);return{on:!!FramePts.poison,peak:FramePts.peak,stale:Object.entries(FramePts.stale||{}).sort((a,c)=>c[1].n-a[1].n),hung:Object.entries(FramePts.hung||{}).sort((a,c)=>c[1].n-a[1].n),err:window.__err||null};},N);
    console.log(sc.padEnd(14)+(r.on?'':'  (the page has no tracked points) ')+' '+r.peak+' points in its fullest frame, '+(r.stale.length?r.stale.length+' places read one late':'none read late')+', '+(r.hung.length?r.hung.length+' places hang something on one':'nothing hung on one')+(errs.length?'  page errors: '+errs[0]:'')+(r.err?'  '+r.err:''));
    for(const [k,e] of r.hung.slice(0,+(process.env.TOP||8))){bad++;console.log('   '+String(e.n).padStart(6)+'  '+k.slice(0,300)+(e.made?'\n           made: '+e.made.slice(0,300):''));}
    for(const [k,e] of r.stale.slice(0,+(process.env.TOP||8))){bad++;console.log('   '+String(e.n).padStart(6)+'  read: '+k.slice(0,300)+(e.made?'\n           made: '+e.made.slice(0,300):''));}
    await p.context().close();}
  await b.close();process.exit(bad?1:0);})();
