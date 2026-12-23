// ===== THE FIGHT FEEL TEST, part 7: watching them (Dec 22; spike/feel/README.md). Not part of the game's build. =====
// Any special kill, or every version of a blow, one after another: a man (or two) set down where it needs him, and the blow asked for.
(function(){
'use strict';
const FEEL=window.FEEL,KILLS=FEEL.KILLS,VERS=FEEL.VERS;
const REEL={L:[],i:0,at:0,on:false,step:0,auto:false,shown:0,man:null,held:null};
const MEN=[{name:'Orrin',seed:7201,weapon:'sword',skill:3,temper:'plain'},{name:'Hesk',seed:7233,weapon:'sword',skill:3,temper:'plain'},{name:'Odile',seed:7261,weapon:'dagger',skill:3,temper:'plain'},{seed:8133,weapon:'boneclub',skill:2,temper:'plain',beast:'goblin'},{seed:8101,weapon:'shiv',skill:2,temper:'plain',beast:'goblin'},{seed:6100,weapon:'glaive',skill:3,temper:'plain',beast:'lizard'}];
const WHEN={wall:'A wall behind him',table:'A table behind him',back:'His back to you',unbound:'Unbound',close:'Close'},FLOWN=[0,2,3,5];
const whenOf=K=>K.ctx?WHEN[K.ctx]:(K.down?'On the floor, ':'')+'Flow ×'+FLOWN[K.tier];
// the list: {t: its name, s: the line under it, kill or ver+k}
const killItems=()=>Object.keys(KILLS).map(k=>({kill:k,t:KILLS[k].n,s:whenOf(KILLS[k])}));
const verItems=f=>Object.entries(VERS).filter(([k,V])=>V.n&&(!f||f===k)).flatMap(([k,V])=>V.L.map(v=>({ver:k,k:v.k,t:V.n,s:v.n})));

// a man moved to a spot whole, feet and all
function put(f,x,z){const g0=S.arena.ground(f.p[PEL].x,f.dep),dx=x-f.p[PEL].x,dy=S.arena.ground(x,z)-g0;for(const q of f.p){q.x+=dx;q.px+=dx;q.y+=dy;q.py+=dy;}for(const s of f.steps){s.active=false;s.plant={x:s.plant.x+dx,y:s.plant.y+dy};}f.station=x;f.lane=f.dep=f.stepDep=z;}
// what each needs around it
function stage(it){const K0=it.kill?KILLS[it.kill]:null,V=it.ver?VERS[it.ver]:null,ctx=K0&&K0.ctx,two=V&&V.two;
  flowStart(0);S.cfg.n=two?2:1;S.cfg.crew=false;S.arenaKey=ctx==='wall'?'wall':'street';S.tableOn=!!(K0&&it.kill==='boot'&&REEL.shown%2===0);
  const who=REEL.man!=null?REEL.man:REEL.shown%3,ms=two?[who,who>2?3:(who+1)%3]:[who];ms.forEach((m,i)=>{const{beast,name,...o}=MEN[m];Object.assign(S.cfg.foes[i],o);});
  S.F=[];rosterBuild();S.F.filter(f=>f.team===1).forEach((f,i)=>{const m=MEN[ms[i]];f.beast=m.beast||null;f.name=m.name||'A '+m.beast;});restart();
  const K=hero(),L=foes(),D=L[0],fa=1;let x=460,gap=K0?190:V.gap,z=92;
  if(ctx==='wall'){x=S.arena.wall-(it.kill==='wall'?150:100);gap=150;}
  if(ctx==='table'){buildTable(560,92);x=tableBox().l-74;gap=140;}
  if(ctx==='unbound'){gap=it.kill==='crack'?205:200;K.stance='unbound';}
  if(ctx==='close'){gap=130;K.stance='close';}
  if(ctx==='back')gap=150;
  put(D,x,z);put(K,x-gap,z);
  for(const f of L){f.hp=f.maxHp=K0?f.maxHp:900;if(K0)f.hp=1;}
  if(two)put(L[1],two==='beside'?x+34:x-gap-64,two==='beside'?z+38:z);
  faceToward(K,D.station);for(const f of L)faceToward(f,K.station);if(ctx==='back')D.facing=fa;
  resolveStations();if(two)put(L[1],two==='beside'?D.station+34:K.station-64,two==='beside'?z+38:z);resyncSides();startTurn(K.idx);if(ctx==='back')D.facing=fa;
  if((K0&&K0.down)||(V&&V.down)){knockDown(D);D.p[CHE].px-=1.2*Math.sign(D.station-K.station);}
  if(V&&V.off)K.posture='off';
  // (the blade is out and locked: the stage skips the drawing of it)
  for(const f of S.F){f.sheath=null;f.arc=null;}}

// ---------- the blow comes as asked ----------
let sure=false;
const watching=()=>REEL.on&&!!REEL.L[REEL.i],ver=()=>watching()?REEL.L[REEL.i].ver||null:null;
{const ra=resolveAttack;resolveAttack=function(A,D,kind,op,T){if(!REEL.on||sure||A!==hero())return ra.apply(this,arguments);sure=true;try{return resolveForced(A,D,kind,op,T||pickTechnique(A,D,kind),'hit');}finally{sure=false;}};}
{const sr=styleRoll;styleRoll=function(A,kind){const v=ver();return v&&A===hero()?(['whirl','spinsweep','leap','fleche'].includes(v)?0:1):sr.apply(this,arguments);};}
// (nothing follows from it here: no Flow, no opening, no man's turn)
{const cf=considerFlow;considerFlow=function(){if(REEL.on)return;return cf.apply(this,arguments);};}
{const co=considerOpening;considerOpening=function(){if(REEL.on)return;return co.apply(this,arguments);};}
{const ho=S.hooks.over;S.hooks.over=function(){if(!REEL.on)return ho.apply(this,arguments);};}

// ---------- the bar under it ----------
let bar=null;
function sync(){const on=REEL.on;document.body.classList.toggle('feel-reel',on);if(!bar){if(!on)return;const host=$('stageWrap')||$('wrap');bar=document.createElement('div');bar.id='feelReel';bar.setAttribute('role','group');bar.setAttribute('aria-label','Watching');
    bar.innerHTML='<span></span><button type="button" data-r="again">Again</button><button type="button" data-r="next">Next</button><button type="button" data-r="close">Back</button>';
    bar.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;ensureAudio();const r=b.dataset.r;if(r==='close'){FEEL.again();return;}
      REEL.auto=false;if(r==='next')REEL.i=(REEL.i+1)%REEL.L.length;play();});host.appendChild(bar);}
  bar.hidden=!on;if(on){const it=REEL.L[REEL.i];bar.firstChild.innerHTML=`${it.t}<small>${REEL.i+1} of ${REEL.L.length}, ${it.s}</small>`;}}
function hold(){if(REEL.held)return;REEL.held={fresh:FEEL.fresh,kills:FEEL.kills,moves:FEEL.moves};REEL.anim=S.animForce;S.animForce={combo:[]};}   // (no lead before the blow that is shown)
function letGo(){FEEL.force=FEEL.forceVer=null;if(REEL.held){Object.assign(FEEL,REEL.held);REEL.held=null;S.animForce=REEL.anim||null;}}
function play(){const it=REEL.L[REEL.i];REEL.shown++;hold();FEEL.fresh=false;FEEL.kills=!!it.kill;FEEL.moves=!!it.ver;FEEL.force=it.kill||null;FEEL.forceVer=it.k||null;stage(it);REEL.step=1;REEL.at=performance.now()+800;sync();}
// L: the list to play; i: where to start; auto: on through all of them, or each one waits to be told
function reel(L,i,auto){REEL.L=L;REEL.i=i||0;REEL.auto=!!auto;REEL.on=true;REEL.shown=0;play();}
// what the panel's buttons ask for: 'kills', 'moves', a kill's key, or a blow's
FEEL.watch=what=>{if(what==='kills')return reel(killItems(),0,true);if(what==='moves')return reel(verItems(),0,true);
  if(KILLS[what]){const L=killItems();return reel(L,L.findIndex(q=>q.kill===what),false);}if(VERS[what])return reel(verItems(what),0,true);};
FEEL.reelOff=quiet=>{const was=REEL.on;REEL.on=false;letGo();sync();if(was&&!quiet)FEEL.again();};FEEL.REEL=REEL;FEEL.items={kill:killItems,ver:verItems};
V11UI.tick.push(()=>{if(!REEL.on||S.paused)return;const now=performance.now(),it=REEL.L[REEL.i];for(const f of foes())f.ready=1e9;
  if(REEL.step===1&&now>=REEL.at&&S.game.phase==='input'){const K=hero(),D=foes()[0];if(!D)return;setTgt(K,D.idx);command(K.idx,it.kill?KILLS[it.kill].by[0]:VERS[it.ver].kind);REEL.step=2;REEL.at=now+(it.kill?3300:2300);}
  else if(REEL.step===2&&now>=REEL.at){REEL.step=3;if(REEL.auto&&REEL.i<REEL.L.length-1){REEL.i++;play();}else REEL.auto=false;}});
})();
