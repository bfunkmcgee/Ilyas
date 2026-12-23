// ===== FEEL UI =====
// (loaded after the other features' UI files and ahead of the main UI script; everything that touches the page runs once the UI is up)
// The feel of a fight, the parts that are seen (since V124; the game's part: sk_feel.js):
//   cam      on an upright phone the camera comes in on whoever is in the blow, and is wide again on his turn
//   flash    the burst of a blow is painted behind the man it lands on, and runs on through the hit-stop
//   flow     a Flow link and the free move on a man Broken are chips that play through, and the next blow can be picked ahead
// On in the game's own page (FLOW.game, or the flow test); cam and flow have a row each in the Options panel (FLOW.parts, FLOW.cam and
// FLOW.link). In test_page.html they are off, as Flow's own parts are: the checks there run the game's camera and cards as they were.
Object.assign(FEEL,{cam:false,flash:false,flow:false,next:null});
V11UI.init.push(()=>{
const mine=f=>!!f&&f===hero()&&!isAI(f.idx);

// ---------- 1. the camera ----------
// On an upright phone. His turn shows everyone, as before. From the moment a blow is on its way until his next turn the camera
// keeps whoever is in it: the man who strikes and the man he strikes at, or, while a prompt is up, the one choosing and the one it is
// about (so a link opens out to the next man, then closes again). It moves to an enemy as his turn starts, before he strikes, so
// nobody hits him from outside the picture. With reduced motion it stays as the game has it.
const CAM={closeH:590,pad:60,min:250,card:150,ease:4.5};
const camOn=()=>FEEL.cam&&!reduceMotion&&camPush();
function inIt(){const g=S.game;if(!g||S.camCut)return null;if(S.opening)return[S.opening.f,S.opening.opp];
  if(g.phase==='exchange'&&g.ex&&g.ex.A&&g.ex.D)return[g.ex.A,g.ex.D,g.ex.D2];
  if(g.phase==='input'&&isAI(g.active)){const A=S.F[g.active],D=A&&targetOf(A);return D?[A,D]:null;}
  return null;}
// (entering: the camera's own flag for a man it does not wait for; his only while the camera looks)
const onlyThem=fn=>function(){const w=camOn()?inIt():null,hid=[];if(w)for(const f of S.F)if(!w.includes(f)&&!f.entering){f.entering=true;hid.push(f);}
  try{return fn.apply(this,arguments);}finally{for(const f of hid)f.entering=false;}};
{const w0=camPushW;camPushW=function(fit){return camOn()?clamp(Math.max(fit-CAM.pad,cssW*CAM.closeH/Math.max(1,cssH)),CAM.min,W):w0(fit);};}
// (the cards are chips now: the fighters stand lower, over them; a full card, for a hold, still lifts them once it has been met)
{const c0=camCardH;camCardH=function(){return camOn()&&FEEL.flow?Math.max(HUD.cardH||0,CAM.card):c0();};}
updateCamera=onlyThem(updateCamera);
// the feet ease to their place on the screen, not in the world: a zoom never drops the fighters into the dark under the floor
let yS=null;
{const v0=camVert;camVert=onlyThem(function(rdt){
  if(!camOn()||S.camCut||!S.F.length||!cam.tSet||cam.cut){v0(rdt);yS=null;return;}
  const s=cssW/Math.max(1,cam.viewW),b=camBand(),want=(b.foot-camTarget())*s;
  if(yS==null)yS=(b.foot-cam.T)*(cssW/Math.max(1,FEEL.vw||cam.viewW));
  yS+=(want-yS)*Math.min(1,rdt*(cam.riseT>0?6:CAM.ease));if(cam.riseT>0)cam.riseT-=rdt;cam.T=b.foot-yS/s;});}
// a kill of his: a push of its own, and on the last man standing a harder one that holds
{const h=S.hooks.fin;S.hooks.fin=function(ex,o){const r=h&&h.apply(this,arguments);
  if(FEEL.cam&&!S.warming&&o&&o.A===hero()&&S.punch){const last=!foes().length;S.punch.z=Math.max(S.punch.z||0,last?.22:.12);if(last)S.punch.t=-.35;}
  return r;};}
// the words are drawn in the world's units: held near the size they were as the picture comes closer
{const N0=WORD.name,R0=WORD.res,d=drawWords;drawWords=function(){const k=FEEL.cam?clamp(cam.viewW/420,.62,1):1;
  if(WORD.name!==N0*k){WORD.name=N0*k;WORD.res=R0*k;for(const q of S.popups)q.wt=null;}return d.apply(this,arguments);};}

// ---------- 2. the flash ----------
// The burst of a blow goes behind the men, so the one it lands on stands dark against it; in front there is only the spark where
// the blade meets him and a thin ring. It runs on through the hit-stop (which held it at its brightest) and through slow motion, so
// the held picture is the blow and not the light.
const SHOWN=new WeakMap(),seenAt=new WeakMap();
function shown(e){let p=SHOWN.get(e);if(!p){p={lit:{},spark:{}};SHOWN.set(e,p);}
  Object.assign(p.lit,e,{r:Math.min(e.r*.5,22),age:Math.max(e.age,e.life*.4)});Object.assign(p.spark,e,{r:Math.min(9+e.r*.1,15)});return p;}
const through=(fn,k)=>function(){if(!FEEL.flash||!S.flashes.length)return fn.apply(this,arguments);const real=S.flashes;S.flashes=real.map(e=>shown(e)[k]);
  try{return fn.apply(this,arguments);}finally{S.flashes=real;}};
if(typeof FXL!=='undefined'){FXL.frame=through(FXL.frame,'lit');FXL.fx=through(FXL.fx,'spark');}
function ageFlashes(now){for(const e of S.flashes){let t=seenAt.get(e);if(t==null){t=now-e.age*1000;seenAt.set(e,t);}e.age=Math.max(e.age,Math.min(e.life*.999,(now-t)/1000*.8));}}
const GLOW={};
function glowOf(col){let c=GLOW[col];if(c)return c;c=GLOW[col]=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);
  q.addColorStop(0,col);q.addColorStop(.35,col+'99');q.addColorStop(1,col+'00');g.fillStyle=q;g.fillRect(0,0,128,128);return c;}
const hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#fff1c9';
function paintBurst(e){const u=clamp(e.age/e.life,0,1),a=1-u,q=P(e.x,e.y,e.d),big=e.r>=40,R=e.r*(big?1.9:1.6)*(.7+.5*eOut(u)),col=hex(e.color);
  ctx.save();ctx.globalAlpha=a*(big?.62:.5);ctx.drawImage(glowOf(col),q.x-R,q.y-R,R*2,R*2);
  if(big){const n=10,rot=(Math.round(e.x*7+e.y*13)%100)/100*TAU,l0=e.r*(1+1.9*eOut(u)),w=Math.max(1,e.r*.05);ctx.globalAlpha=a*.75;ctx.fillStyle=col;ctx.beginPath();
    for(let i=0;i<n;i++){const an=rot+i*TAU/n,l=l0*(i%2?.6:1),c=Math.cos(an),s=Math.sin(an);ctx.moveTo(q.x-s*w,q.y+c*w);ctx.lineTo(q.x+c*l,q.y+s*l);ctx.lineTo(q.x+s*w,q.y-c*w);ctx.closePath();}
    ctx.fill();}
  ctx.restore();}
// (put in the draw list a step behind the man, so what stands farther off is under it and he is over it; a blow's flash can have the
// depth of the one who struck, a step nearer than the man it is on)
const behindOf=e=>{let d=e.d;for(const f of S.F)if(!f.gone&&f.dep>d&&f.dep-e.d<16&&Math.abs(f.p[CHE].x-e.x)<50)d=f.dep;return d+4;};
{const ei=envItems;envItems=function(items){const r=ei.apply(this,arguments);if(FEEL.flash)for(const e of S.flashes)if(e.age<e.life)items.push({d:behindOf(e),feel:e});return r;};}
{const de=drawEnvItem;drawEnvItem=function(it){if(it&&it.feel){paintBurst(it.feel);return true;}return de.apply(this,arguments);};}

// ---------- 3. Flow without the stop ----------
// A link and the free move on a man Broken are chips that play through, at half speed and not nearly still, with his own pick taken
// if they are let go. And the next blow can be picked while this one is still in the air: a row of the four blows under the fight,
// from the moment he strikes. Picked ahead, the link goes without any prompt at all. A blow he has not
// the balance for brings the chips up as usual. A kill with another man in reach does not slow time as the last one does.
const BIG=['flow','broken'],FLOWP={dur:1.15,scale:.5},LEAD=.1;
function flowSync(){for(const k of BIG){const i=FLOW.routine.indexOf(k);if(FEEL.flow&&i<0)FLOW.routine.push(k);else if(!FEEL.flow&&i>=0)FLOW.routine.splice(i,1);}}
flowSync();
// (a row of chips goes as chips: the game takes their style off while the picked one still shows, and it swelled into the full card
// for a quarter of a second)
let chips=false;
{const h=S.hooks.opening;S.hooks.opening=function(o){const r=h.apply(this,arguments);
  if(o)chips=!!o.flow;else if(chips&&FEEL.flow)$('opening').classList.add('flowq');
  if(o&&o.f&&mine(o.f)){if(FEEL.flow&&o.flow&&o.source!=='react'&&!o.feelRow&&spots&&performance.now()-spots.at<120)o.feelRow={at:performance.now(),L:spots.L};if(!o.flow)FEEL.stat.cards++;
    if(FEEL.flow&&o.flow&&BIG.includes(o.source)&&!o.feel){o.feel=true;o.flowScale=FLOWP.scale;o.dur=o.left=FLOWP.dur;}}
  return r;};}
// (a special kill opens it when it is done with, sk_feel.js: nothing is added to that)
const goesOn=(ex,f)=>{if(FEEL.flow&&mine(f)&&ex.openFor===f&&ex.openAt!=null){S.slowT=Math.min(S.slowT,.18);if(!(ex.plan&&ex.plan.feel))ex.openAt+=LEAD;}};
{const c=considerFlow;considerFlow=function(ex,f){const r=c.apply(this,arguments);if(ex.openSource==='flow'){goesOn(ex,f);if(mine(f)&&ex.openAt!=null)FEEL.stat.links++;}return r;};}
{const c=considerOpening;considerOpening=function(ex,f,opp,src){const was=ex.openAt,r=c.apply(this,arguments);if(ex.openAt!=null&&ex.openAt!==was&&(src==='broken'||FEEL.next))goesOn(ex,f);return r;};}
// (what he picked ahead is what he does: any of the four blows can follow, where the card for the moment offers three of them; not
// where it offers none, a man only a Glimmer step away: the chips ask then)
{const c=openingChoices;openingChoices=function(o){const r=c.apply(this,arguments);return o&&o.feelPick&&!r.includes(o.feelPick)?[o.feelPick,...r]:r;};}
{const s=startOpening;startOpening=function(ex,f){const k=FEEL.flow&&mine(f)?FEEL.next:null;FEEL.next=null;const r=s.apply(this,arguments),o=S.opening;
  if(k&&o&&o.f===f&&!f.clinch&&o.source!=='clinch'&&openingChoices(o).some(x=>ATTACKS.includes(x))){o.feelPick=k;
    if(openValid(o,k)){resolveOpening(k);$('opening').hidden=true;$('banner').hidden=false;FEEL.stat.queued++;}else{o.feelPick=null;FEEL.stat.held++;}}
  return r;};}
V11.exchangeEnd.push(()=>{FEEL.next=null;});
V11.duelStart.push(()=>{FEEL.next=null;});
// the row: while a blow of his is on its way, and after it lands only if something follows
const NEXT=[['slash','Slash'],['overhead','Overhead'],['thrust','Thrust'],['sweep','Sweep']];
let row=null;
function nextOn(){const g=S.game,ex=g&&g.ex;if(!FEEL.flow||S.opening||S.cut||S.paused||!ex||g.phase!=='exchange'||!mine(ex.A)||!HUD.drop)return false;
  if(!ATTACKS.includes(ex.cmd)&&ex.cmd!=='blink')return false;if(ex.reactPending||!foes().length)return false;
  return ex.impactDone?ex.openAt!=null&&ex.openFor===ex.A:true;}
function pickNext(k){ensureAudio();if(!nextOn())return;FEEL.next=FEEL.next===k?null:k;paintRow();}
function paintRow(){if(!row)return;const on=nextOn();if(row.hidden===on)row.hidden=!on;if(on&&!$('opening').hidden)$('opening').hidden=true;if(on)rowSpots();for(const b of row.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.n===FEEL.next));}
function buildRow(){if(row)return;const host=$('stageWrap')||$('wrap');row=document.createElement('div');row.id='feelNext';row.hidden=true;row.setAttribute('role','group');row.setAttribute('aria-label','Next blow');
  row.innerHTML='<span>Next</span>'+NEXT.map(([k,n])=>`<button type="button" data-n="${k}" aria-pressed="false">${n}</button>`).join('');
  row.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button');if(b){e.preventDefault();pickNext(b.dataset.n);}});
  row.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&e.detail===0)pickNext(b.dataset.n);});
  host.appendChild(row);}
// A tap can come just as the chips take the row's place, with other blows under the finger: for a moment after they do, a tap is
// taken for the blow the row had there.
const SLIP=240;let spots=null,slipped=null;
function rowSpots(){spots=nextOn()?{at:performance.now(),L:[...row.querySelectorAll('button')].map(b=>{const r=b.getBoundingClientRect();return{k:b.dataset.n,l:r.left,r:r.right};})}:spots;}
{const op=$('opening');
  op.addEventListener('pointerdown',e=>{slipped=null;const o=S.opening,q=o&&o.feelRow;if(!q||performance.now()-q.at>SLIP)return;const t=q.L.find(x=>e.clientX>=x.l&&e.clientX<x.r);slipped=t?t.k:null;},true);
  op.addEventListener('click',e=>{const k=slipped,o=S.opening;slipped=null;if(!k||!o||!mine(o.f)||!openingChoices(o).some(x=>ATTACKS.includes(x)))return;
    o.feelPick=k;if(!openValid(o,k)){o.feelPick=null;return;}e.stopPropagation();e.preventDefault();resolveOpening(k);$('opening').hidden=true;$('banner').hidden=false;FEEL.stat.queued++;},true);}
// (keys 1 to 4, as they pick the blows on his turn)
document.addEventListener('keydown',e=>{if(typingIn(e.target)||e.ctrlKey||e.metaKey||e.altKey||!nextOn())return;const n=+e.key;if(n>=1&&n<=4)pickNext(['slash','overhead','thrust','sweep'][n-1]);});

// (the chain is loose for the kills made with it, and locks again where one of them ends on the point)
{const wr=whipRigid;whipRigid=function(f){const ex=S.game&&S.game.ex,P=ex&&ex.A===f&&ex.plan;return P&&P.rigidFrom!=null?S.t-ex.t0>=P.rigidFrom:wr.apply(this,arguments);};}
// the switches as the Options panel has them, put into play
FEEL.apply=()=>{flowSync();if(!FEEL.flow)FEEL.next=null;if(!FEEL.cam)yS=null;paintRow();};
FEEL.sync=()=>{FEEL.cam=flowIs('cam');FEEL.flow=flowIs('link');FEEL.flash=FLOW.on;FEEL.apply();};
FEEL.sync();
V11UI.tick.push(()=>{if(FEEL.flash&&!S.paused)ageFlashes(performance.now());FEEL.vw=cam.viewW;if(FEEL.flow)buildRow();paintRow();});
});
// ===== FEEL UI END =====
