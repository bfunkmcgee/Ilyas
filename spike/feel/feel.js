// ===== THE FIGHT FEEL TEST (Dec 22; spike/feel/README.md). Not part of the game's build. =====
// Asked for: the camera brought in on the men fighting, the flash of a blow kept off the man it lands on, Flow that is not stopped
// by its card, and no flourish twice running. Four parts, each with its switch; with a part off the game plays as it does.
// Nothing here throws the game's dice. One part touches the rules: a flourish that is held back is the plain blow instead, and
// goes without the flourish's own numbers (flourish, sk_core.js).
(function(){
'use strict';
const FEEL=window.FEEL={cam:true,flash:true,flow:true,fresh:true,moves:true,kills:true,next:null,stat:{links:0,queued:0,cards:0,held:0,kills:0}};
const KEYS=['cam','flash','flow','fresh','moves','kills'];
try{const o=JSON.parse(localStorage.getItem('sk_feel')||'null');if(o)for(const k of KEYS)if(typeof o[k]==='boolean')FEEL[k]=o[k];}catch(e){/* no storage: as it opens */}
const keep=()=>{try{localStorage.setItem('sk_feel',JSON.stringify(Object.fromEntries(KEYS.map(k=>[k,FEEL[k]]))));}catch(e){/* not kept */}};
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
// (put in the draw list a step behind the man, so what stands farther off is under it and he is over it)
{const ei=envItems;envItems=function(items){const r=ei.apply(this,arguments);if(FEEL.flash)for(const e of S.flashes)if(e.age<e.life)items.push({d:e.d+4,feel:e});return r;};}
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
const goesOn=(ex,f)=>{if(FEEL.flow&&mine(f)&&ex.openFor===f&&ex.openAt!=null){S.slowT=Math.min(S.slowT,.18);ex.openAt+=LEAD;}};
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
V11.duelStart.push(()=>{FEEL.next=null;FEEL.stat={links:0,queued:0,cards:0,held:0,kills:0};});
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

// ---------- 4. nothing twice running ----------
// A flourish waits for two other blows before it comes again, and one spin counts as another (the Moonwheel, the reap, the
// whirlwind); a blow's plain variant never comes twice running where it has another. The motion's memory is each fighter's own.
const GAP=2,famOf=T=>T&&T.flair?(T.flair==='whirl'?'spin':T.flair):null;
const heldBack=(A,fam)=>FEEL.fresh&&!!fam&&(A._feelBlows||[]).slice(-GAP).includes(fam);
{const f0=flourish;flourish=function(A,D,kind,c){const r=f0.apply(this,arguments);return r&&heldBack(A,famOf(r))?null:r;};}
{const p=planAttack;planAttack=function(A,D,kind,res){const r=p.apply(this,arguments);if(!S.warming){const L=A._feelBlows||(A._feelBlows=[]);L.push(famOf(res&&res.tech)||'plain');if(L.length>6)L.shift();}return r;};}
{const v0=variantWeight;variantWeight=function(A,kind,v,last){return FEEL.fresh&&last&&last.kind===kind&&last.key===v.key?0:v0.apply(this,arguments);};}
V11.duelStart.push(()=>{for(const f of S.F)if(f)f._feelBlows=null;});

// ---------- the page ----------
// (its headings and its line of counts have names of their own: the Phaser view puts its rows ahead of the panel's first .fw-h)
// the row's look, and the test's switches at the head of the Options panel (its button says Test here); New / Old beside it turns
// all four at once
const css=`
#feelNext{position:absolute;z-index:5;left:10px;right:10px;bottom:max(12px,env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:auto repeat(4,minmax(0,1fr));align-items:stretch;
  background:rgba(12,9,16,.86);border:1px solid rgba(226,182,90,.5);border-radius:2px;touch-action:manipulation;-webkit-user-select:none;user-select:none}
#feelNext[hidden]{display:none}
#feelNext span{align-self:center;padding:0 8px 0 10px;font:700 11px/1 "Barlow Semi Condensed","Arial Narrow",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#b9ae94}
#feelNext button{appearance:none;margin:0;min-height:52px;padding:0 2px;background:none;border:0;border-left:1px solid rgba(226,182,90,.22);border-radius:0;color:#f3ead6;font:700 15px/1 "Barlow Semi Condensed","Arial Narrow",sans-serif;cursor:pointer}
#feelNext button[aria-pressed="true"]{background:linear-gradient(180deg,rgba(233,196,110,.34),rgba(233,196,110,.12));color:#ffe9b0;box-shadow:inset 0 -2px 0 #e2b65a}
#feelReel{position:absolute;z-index:6;left:10px;right:10px;bottom:max(12px,env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:1fr auto auto auto;align-items:stretch;background:rgba(12,9,16,.9);border:1px solid rgba(226,182,90,.5);border-radius:2px;touch-action:manipulation}
#feelReel[hidden]{display:none}
#feelReel span{align-self:center;padding:0 10px;font:700 15px/1.15 "Barlow Semi Condensed","Arial Narrow",sans-serif;color:#f3ead6}
#feelReel small{display:block;font-weight:600;font-size:12px;color:#b9ae94}
#feelReel button{appearance:none;margin:0;min-width:66px;min-height:52px;padding:0 10px;background:none;border:0;border-left:1px solid rgba(226,182,90,.22);color:#ffe9b0;font:700 15px/1 "Barlow Semi Condensed","Arial Narrow",sans-serif;cursor:pointer}
body.feel-reel #commands,body.feel-reel #feelNext{visibility:hidden}
.feel-k{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.feel-h{margin:12px 0 6px;font:700 11px/1 "Barlow Semi Condensed","Arial Narrow",sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#8f866f}
#feelBtn{left:calc(max(10px,env(safe-area-inset-left,0px)) + 66px)}
#feelBtn[aria-pressed="true"]{background:#e2b65a;color:#17130c}
`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));
const PARTS=[['cam','Closer camera','In on the two fighting, wide on your turn (upright phone)'],['flash','Clear impacts','The burst goes behind the man you hit'],
  ['flow','Flow without the stop','Chips that play through, and a Next row to pick ahead'],['fresh','Nothing twice running','A flourish waits for two other blows'],
  ['moves','Every blow its versions','Three or four ways for each flourish, and for blows that had one'],['kills','Special kills','By the Flow, a wall, a table, a turned back, your stance, or the last man standing']];
const FIGHTS=[['kitchen','The Kitchen','Orrin, Hesk and Odile'],['dining','The Dining Room','Brask, Iyla and a waiter'],['vargo','Lamplight Street','Qadir, one on one'],['field','The Field','Three field hands: short, good for Flow'],
  ['deep','The Deep Station','Ixet and two goblins'],[2,'Goblin pack','A runt, a skulker and a brute, in the street']];
let sec=null,btn=null,at='kitchen',skip=false,booted=false;
function fill(){if(sec){sec.querySelectorAll('input[data-fl]').forEach(c=>{c.checked=FEEL[c.dataset.fl];});sec.querySelectorAll('button[data-ff]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ff===String(at))));
    const s=FEEL.stat,e=sec.querySelector('[data-fs]');e.textContent=`This fight: ${s.links} Flow link${s.links===1?'':'s'}, ${s.queued} blow${s.queued===1?'':'s'} picked ahead, ${s.kills||0} special kill${s.kills===1?'':'s'}, ${s.cards} full card${s.cards===1?'':'s'}.`;}
  if(btn){const all=KEYS.every(k=>FEEL[k]),none=KEYS.every(k=>!FEEL[k]);btn.textContent=all?'New':none?'Old':'Mixed';btn.setAttribute('aria-pressed',String(all));btn.setAttribute('aria-label',all?'All six changes on. Tap to play as the game is now':'Tap to turn all six changes on');}}
function apply(){flowSync();if(!FEEL.flow)FEEL.next=null;if(!FEEL.cam)yS=null;keep();fill();paintRow();}
function start(k){if(FEEL.reelOff)FEEL.reelOff(true);at=k;if(typeof k==='number'){flowStart(k);return;}
  if(S.story)storyQuit();storyMenu(false);S.auto=false;skip=true;storyGo(k);fill();}
FEEL.start=start;FEEL.again=()=>start(at);FEEL.apply=apply;
// (a test page keeps no night: its fights are started the way a chapter is picked, and Continue would point into one)
if(typeof saveWrite==='function')saveWrite=function(){return false;};
function build(){if(sec||!FLOW.panel||!FLOW.btn)return;
  FLOW.btn.textContent='Test';FLOW.btn.setAttribute('aria-label','Test options');
  btn=Object.assign(document.createElement('button'),{type:'button',id:'feelBtn',className:'fw-btn'});FLOW.btn.after(btn);
  btn.addEventListener('click',()=>{ensureAudio();const to=!KEYS.every(k=>FEEL[k]);for(const k of KEYS)FEEL[k]=to;apply();});
  const host=FLOW.panel.querySelector('.fw-in');sec=document.createElement('div');
  sec.innerHTML='<p class="fw-k">Fight feel test</p><p class="fw-t">Six changes to try. Switch one off to feel the game as it is now.</p><div class="fw-parts">'+
    PARTS.map(([k,n,d])=>`<label class="fw-part"><input type="checkbox" data-fl="${k}"><span><b>${n}</b><small>${d}</small></span></label>`).join('')+'</div><button type="button" class="fw-go" data-fc style="width:100%;margin-top:8px">Back to the fight</button><p class="feel-h">Watch</p><div class="feel-k"><button type="button" class="fw-go" data-fk="kills">All '+Object.keys(FEEL.KILLS).length+' special kills</button><button type="button" class="fw-go" data-fk="moves">All '+FEEL.items.ver().length+' versions</button></div><p class="feel-h">Special kills</p><div class="fw-ros feel-k">'+
    FEEL.items.kill().map(q=>`<button type="button" data-fk="${q.kill}"><b>${q.t}</b><small>${q.s}</small></button>`).join('')+'</div><p class="feel-h">Blows</p><div class="fw-ros feel-k">'+
    Object.entries(FEEL.VERS).filter(([k,V])=>V.n).map(([k,V])=>`<button type="button" data-fk="${k}"><b>${V.n}</b><small>${V.L.length} versions</small></button>`).join('')+'</div><p class="feel-h">Fight</p><div class="fw-ros">'+
    FIGHTS.map(([k,n,d])=>`<button type="button" data-ff="${k}"><b>${n}</b><small>${d}</small></button>`).join('')+'</div><p class="fw-t" data-fs style="margin-top:10px"></p>';
  host.insertBefore(sec,host.firstChild);
  sec.addEventListener('change',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.fl;if(!k)return;e.stopPropagation();FEEL[k]=!!e.target.checked;apply();});
  sec.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-fc]')){e.stopPropagation();if(FEEL.reelOff)FEEL.reelOff();flowPanel(false);return;}
    const w=e.target.closest&&e.target.closest('button[data-fk]');if(w){e.stopPropagation();ensureAudio();flowPanel(false);FEEL.watch(w.dataset.fk);return;}
    const b=e.target.closest&&e.target.closest('button[data-ff]');if(!b)return;e.stopPropagation();ensureAudio();const f=FIGHTS.find(x=>String(x[0])===b.dataset.ff);flowPanel(false);start(f[0]);});
  {const pf=flowPanelFill;flowPanelFill=function(){pf.apply(this,arguments);fill();};}
  fill();}
V11UI.tick.push(()=>{const now=performance.now();if(FEEL.flash&&!S.paused)ageFlashes(now);FEEL.vw=cam.viewW;
  build();buildRow();paintRow();
  // the page opens on its fight, once the title is up to put away
  if(!booted&&typeof ST_UI!=='undefined'&&ST_UI.menu&&!ST_UI.menu.hidden){booted=true;start(at);}
  if(skip&&S.story){if(S.story.step==='fight')skip=false;else if(S.cut&&S.cut.skip)cutSkip();}});
})();
