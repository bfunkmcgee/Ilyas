// ===== THE NEW FIGHT RULES AT THE MASKED BALL (a sketch; with spike/duel/duel.js; on the published page, not in test_page.html) =====
// The dining room's rules (duel.js) know one man with the arc-blade. What the ball's two fights add to them (docs/briefs/ballroom.md, scenes 8 and 10):
//   The gunfight. A pistol in each hand, and four commands of a gunman's, on the same terms: each is good at one thing and pays for it in time or balance.
//                   damage      speed      balance   what else
//     Double tap    fair        quick      1         nothing: a man behind cover mostly has the cover take it
//     Aimed shot    a lot       slow       0         over the top of the cover. He stands still for it
//     Pin down      little      middling   2         puts a man's head down: he loses time, and the shot he was taking aim for does not come
//     Close in      the most    slow       3         he runs in, over what is in the way, and it is done at arm's length: cover is no use. It leaves him out there
//     Cover         none        quick      gives 2   behind the nearest cover, if there is any. A shot somebody has taken aim for mostly goes into it
//   The men:  behind cover, in the open, reloading (every third or fourth shot, and for that turn he can do nothing), or taking aim: a turn of it, and the shot after
//   it is twice as hard. One roll a command, and one number: how many rounds are seen to go is the picture's.
//   The team fight. The rules are the same; what is over each machine's head says also which of the two it means to hit, and what one of them does to Steeliea
//   and misses leaves it open to him.
// Every number is in N.gun.
(function(){
'use strict';
const DU=window.DUEL,CH=window.CHOREO;if(!DU||!CH||!CH.big)return;const N=DU.N,{track,chest,mix,after}=FEEL.kit;
DU.GUN=['double','aimed','pin','rush'];
SHOT.pin={name:'Pin down',acc:0,mult:1,cost:105,aim:.2,why:'Round after round at where he is: he keeps his head down.'};
SHOT.rush={name:'Close in',acc:0,mult:1,cost:125,aim:.2,why:'In to him, over what is in the way.'};
for(const k of['pin','rush'])ACTIONS[k]={name:SHOT[k].name,cost:SHOT[k].cost};
N.gun={m:{guard:{double:[-8,.75],aimed:[-3,1.45],pin:[-1,.4],rush:[1,1.9]},
    open:{double:[1,1.25],aimed:[2,1.9],pin:[0,.5],rush:[1,2]},
    wind:{double:[-1,1],aimed:[0,1.6],pin:[2,.45],rush:[-2,1.9]},
    set:{double:[-2,1],aimed:[-2,1.55],pin:[0,.45],rush:[-1,1.9]}},
  foot:{double:1,aimed:0,pin:2,rush:3},cost:{double:80,aimed:125,pin:100,rush:120},
  reach:430,pin:45,cover:18,big:{dmg:1.9,hit:3,chance:.34,gap:3},hide:{def:3,big:7},mag:[3,4,3,4,3],exposed:5};
const live=()=>DU.live(),gunner=DU.gunner,G=f=>live()&&isGun(f)&&f.team===1,land=r=>!!r&&(r.out==='hit'||r.out==='crit'),low=(A,k)=>!gunner(A)&&!!SHOT[k];
DU.gunName=k=>k==='guard'?'Cover':SHOT[k].name;
DU.gunWord=(f,s)=>s==='guard'?'In cover':s==='open'?f._duR<=0?'Reloading':'Open':s==='wind'?'Taking aim':s==='down'?'Down':'Set';

// ---------- what each button is ----------
{const sa=slotAction;slotAction=function(A,D,slot){if(gunner(A)&&!A.downed&&!A.clinch){const m={slash:'double',thrust:'aimed',sweep:'pin',overhead:'rush',wait:'guard'};if(slot in m)return m[slot];}return sa.apply(this,arguments);};}
cmdDef('New rules',['pin','rush'],(A,D,cmd)=>gunner(A)&&!A.downed&&!A.clinch&&!!D&&!D.dead&&!D.downed&&!D.walkIn&&isGun(D)&&(cmd==='pin'||Math.abs(D.station-A.station)<=N.gun.reach));
const his=x=>gunner(x.A)&&DU.GUN.includes(x.cmd);
RULES.add({id:'duel.gun.foot',src:'New rules',on:'foot',label:'what it takes out of him',when:his,set:x=>-N.gun.foot[x.cmd]});
RULES.add({id:'duel.gun.tempo',src:'New rules',on:'tempo',label:'how long it takes',when:x=>gunner(x.f)&&DU.GUN.includes(x.cmd),set:x=>N.gun.cost[x.cmd]});
RULES.add({id:'duel.gun.cover.foot',src:'New rules',on:'foot',label:'he has his breath back',when:x=>gunner(x.A)&&x.cmd==='guard',set:()=>N.hold.foot});

// ---------- the numbers ----------
const SAY={guard:{double:'he is behind something',aimed:'what shows over it',pin:'at the cover',rush:'round the cover'},open:{double:'he is reloading',aimed:'he is reloading',pin:'he is reloading',rush:'he is reloading'},
  wind:{double:'he is standing still',aimed:'he is standing still',pin:'he is standing still',rush:'past the barrel'},set:{double:'he is up',aimed:'he is up',pin:'he is up',rush:'in to him'}};
const at=x=>gunner(x.A)&&x.D.team===1&&!!N.gun.foot.hasOwnProperty(x.kind)&&!x.D.downed;
RULES.add({id:'duel.gun.match',src:'New rules',on:'shot',to:'hit',when:at,mod:x=>{const s=DU.state(x.D),m=N.gun.m[s];return m&&SAY[s]?[SAY[s][x.kind],m[x.kind][0]]:null;}});
// (the cover is in the table already: the game's own count for it is put out, and so is what a shot of each kind is worth by itself)
RULES.add({id:'duel.gun.one',src:'New rules',on:'shot',to:'def',when:x=>at(x)&&!!x.D.guarding,edit:x=>{const c=x.c,d0=c.def;c.defMods=c.defMods.map(m=>m[0]==='cover'||m[0]==='behind the barrier'?[m[0],0,m[2]]:m);c.def=10+sumMods(c.defMods);return c.def!==d0?['the cover, counted once',c.def-d0]:null;}});
RULES.add({id:'duel.gun.flow',src:'New rules',on:'shot',to:'hit',label:'Flow put into it',when:x=>at(x)&&spent(x.A)>0,v:x=>N.flow.hit*spent(x.A)});
RULES.add({id:'duel.gun.foe',src:'New rules',on:'shot',to:'hit',label:'he means it',when:x=>live()&&x.A.team===1&&x.D===hero(),v:x=>DU.room().hit+(x.A._duB?N.gun.big.hit:0)});
RULES.add({id:'duel.gun.hide',src:'New rules',on:'shot',to:'def',label:'he is behind it',when:x=>live()&&x.D===hero()&&gunner(x.D)&&x.D.guarding&&!!coverFrom(x.D,x.A),v:x=>x.A._duB?N.gun.hide.big:N.gun.hide.def});
let look=null;const spent=A=>look!=null?look:S.game&&S.game.ex&&S.game.ex.A===A?DU.spent:0;
const multOf=(D,k,n)=>{const m=N.gun.m[DU.state(D)];return(m?m[k][1]:1)*(1+N.flow.dmg*n);};
// how hard: his by the table, theirs by the room. (It goes in before the dice, so that what holds the last of them on his feet still holds: ballFloor, sk_ballfight.js)
{const rs=resolveShot;resolveShot=function(A,D,kind,i){if(!live()||!SHOT[kind])return rs.apply(this,arguments);const mine=gunner(A)&&DU.GUN.includes(kind),K=SHOT[kind],was=K.mult;
  K.mult=mine?multOf(D,kind,spent(A)):A.team===1&&D===hero()?was*DU.room().dmg*(A._duB?N.gun.big.dmg/was:1):was;let r;try{r=rs.apply(this,arguments);}finally{K.mult=was;}if(mine&&r.out==='jam')r.out='miss';return r;};}
const avg=A=>{const[n,s,b]=A.wp.dice;return n*(s+1)/2+b;};
DU.gunOdds=(A,D,k,n)=>{const w=look;look=n;try{const s=DU.state(D),h=shotChance(A,D,k),dmg=avg(A)*(D.downed?1:multOf(D,k,n)),kill=dmg*.9>=D.hp;
  return{gun:true,T:{},h,dmg,s,kill,may:dmg*1.2>=D.hp,down:false,brk:false,pin:k==='pin'&&!kill,stop:k==='pin'||k==='rush',delay:k==='pin'?N.gun.pin:k==='rush'?30:s==='guard'?0:N.gun.cover,cost:actionCost(A,k),foot:N.gun.foot[k],more:k==='rush'&&!kill?-N.gun.exposed*2:k==='rush'?-N.gun.exposed:k==='pin'?2:0};}finally{look=w;}};
DU.gunThreat=f=>{const K=hero(),it=f.intent,k=f._duW?'aimed':it&&SHOT[it.cmd]?it.cmd:null;if(!k){const p=f._duP;return{k:null,up:p==='load'?'reloads next':p?'takes aim next':null,nm:it&&it.cmd==='guard'?'takes cover':null,dmg:0,exp:0};}
  const d=avg(f)*(f._duW?N.gun.big.dmg:SHOT[k].mult)*DU.room().dmg*(f.hench?CREW.dmg:1)*(k==='double'?1.5:1);return{k,nm:k==='double'?'two shots':k==='aimed'?'aimed shot':'shoots',dmg:d,exp:d*(f._duW?.9:coverFrom(K,f)?.45:.6)};};

// ---------- where there is cover ----------
function spot(K){const L=foes().filter(isGun);if(!L.length||!S.divs)return null;const mx=L.reduce((a,f)=>a+f.station,0)/L.length;let best=null,bs=1e9;
  for(const w of S.divs){if(w.mat!=='concrete'||!divSolid(w))continue;const dir=Math.sign(mx-w.x)||1,x=w.x-dir*(w.t/2+32),z=clamp(K.lane,w.d0+10,w.d1-10),d=Math.abs(x-K.station)+.7*Math.abs(z-K.lane);if(d>330||L.some(f=>Math.abs(f.station-x)<60&&Math.abs(f.lane-z)<40))continue;
    const open=L.filter(f=>(f.station-w.x)*dir<0).length;if(d+open*120<bs){bs=d+open*120;best={w,x,z,dir,d};}}return best;}
const inCover=K=>foes().some(f=>isGun(f)&&!!coverFrom(K,f));
DU.coverWord=K=>inCover(K)?'stays behind it':spot(K)?'gets behind it':'none near';

// ---------- what they do ----------
// A man with a rifle shows what he is about to do, and does it: shoots, two at once, gets down, takes aim (and then nothing stops the shot but being shot at),
// or has to reload.
{const gc=gunChoice;gunChoice=function(A,D){if(!G(A)||D!==hero())return gc.apply(this,arguments);const r=S.rng,ok=c=>cmdValid(A,D,c),now=S.game.turnNo;if(A._duR==null)A._duR=N.gun.mag[A.idx%5];
  if(A._duW)return'aimed';if(A._duR<=0){A._duP='load';return'wait';}
  if(Math.abs(A.station-D.station)<130&&r()<.4&&ok('withdraw'))return'withdraw';
  const shotAt=SHOT[A.lastAct];if(!A.guarding&&coverFrom(A,D)&&ok('guard')&&r()<(A.hp<A.maxHp*.6?.5:shotAt?.3:.12))return'guard';
  if((A._duN==null||now-A._duN>=N.gun.big.gap)&&!S.F.some(o=>o!==A&&(o._duW||o._duP==='aim')&&!o.dead)&&r()<N.gun.big.chance){A._duN=now;A._duP='aim';return'wait';}
  return ok('double')&&A._duR>1&&r()<.3?'double':ok('shoot')?'shoot':'wait';};}
DU.gunWait=(f,go)=>{f.guarding=false;f.intent=null;if(go==='load'){f._duR=N.gun.mag[(f.idx+S.game.turnNo)%5];DU.put(f,'open');f._duR0=S.game.turnNo;f._duL8=true;say(f,'Reloading');S.hooks.sound('click',1);f.action=loading(f);}
  else{f._duW=1;f._du=null;DU.stat.wind++;say(f,'Takes aim');S.hooks.sound('click',.5);}};
const say=(f,t)=>S.callouts.push({i:f.idx,text:t,age:0,life:1.2,dx:0,dy:-22});
DU.gunWord=(f,s)=>s==='guard'?'In cover':s==='open'?'Reloading':s==='wind'?'Taking aim':s==='down'?'Down':'Set';
// (the stock under his arm, the muzzle up, and his other hand down to his belt and back)
function loading(f){const g={h:[.26,.30],w:-.75,t:.22},k=track(f,[[0,'now','now'],[.22,{c:.84,l:.16,f:.24,b:-.34},{...g,o:[.3,.1]},eOut],[.46,{c:.82,l:.2,f:.24,b:-.34},{...g,o:[-.02,.72],t:.3},sstep],[.74,{c:.84,l:.16,f:.24,b:-.34},{...g,o:[.42,-.06]},sstep],[.86,{c:.84,l:.14,f:.24,b:-.34},{...g,o:[.42,-.10]}],[1.2,'guard','guard',sstep]]);return{t0:S.t,end:1.2,body:k.body,arm:k.arm};}
// (his rounds are counted as they go; and the shot he took aim for is the one that is twice as hard)
{const cm=command;command=function(i,c){const f=S.F[i],g=G(f)&&SHOT[c];if(g){f._duB=f._duW&&c==='aimed'?1:0;if(f._duR==null)f._duR=N.gun.mag[f.idx%5];f._duR-=c==='double'?2:1;}const q=cm.apply(this,arguments);if(g&&q!==false&&f._duB){f._duW=0;S.game.ex&&(S.game.ex.duBig=f);}return q;};}
V11.duelStart.push(()=>{for(const f of S.F)if(f){f._duR=null;f._duP=false;}});

// ---------- what a shot does to a man ----------
{const sh=shotHit;shotHit=function(A,D,s,fa){const on=live(),dn=!!D.downed,q=sh.apply(this,arguments);if(!on)return q;
  if(gunner(A)&&D.team===1){if(D.dead){DU.earn();return q;}if(D.downed){if(!dn){if(D._duW){DU.stat.stopped++;DU.unwind(D,true);}DU.put(D,null);D.ready+=N.fall;DU.earn();}return q;}
    if(s.kind==='rush'){if(D._duW){DU.stat.stopped++;DU.unwind(D,true);DU.earn();}D.ready+=30;}
    else if(s.kind!=='pin'&&isGun(D)&&!D._duW&&!D.guarding){D.ready+=N.gun.cover;D.guarding=true;D.intent=null;}}
  return q;};}
{const sl=shotLands;shotLands=function(A,D,s,last){const big=live()&&A.team===1&&!!A._duB,q=sl.apply(this,arguments);
  if(live()&&gunner(A)&&s.kind==='pin'&&!D.dead&&!D.downed){if(land(s)){D.ready+=N.gun.pin;if(D._duW){DU.stat.stopped++;DU.unwind(D,true);DU.earn();}D.intent=null;D.guarding=true;if(D._du==='open')D._du=null;popup(D,'Pinned','#cfe0ff',null,20,-26);}}
  if(big&&D===hero()){A._duB=0;if(!land(s)){DU.earn();}}return q;};}

// ===== HOW IT IS SEEN =====
// Each command is a short sequence, one of several ways (never the same one twice running), made up from his seed: two arms, and a body that does not stop. What it comes to is
// settled before any of it is drawn, as with the blade.
const GF=window.GUNFU={log:null,last:{},force:null};
// both guns on a place, the one that has just gone kicking
const aim=(A,T)=>rc=>()=>aimArmAt(A,T(),rc);
// one round of his: which hand, where to. The one that counts is the exchange's own (res), and the rest are only seen
function pop(c,t,hand,res){const{A,D}=c;c.at(t,()=>{A.duetN=hand?0:1;if(res){c.D.action=c.keep?c.D.action:null;fireShot(A,D,res);return;}const hit=land(c.res)&&!c.pin,s={out:hit?'hit':'miss',zone:'body',seed:(c.res.seed+Math.round(t*997))|0};fireShot(A,D,s);S.hooks.sound('shot','pistol');
    if(!hit&&s.into==='cover')coverStruck(s);else if(hit&&!S.warming)S.impacts.push({x:s.to.x,y:s.to.y,dep:D.dep,t0:S.t,kind:'flesh',ang:0});});}
function lands(c,t){c.at(t,()=>shotLands(c.A,c.D,c.res,true));}
// arms on him, and a kick for each time in L
function shots(c,t0,L,T){const g=aim(c.A,T||(()=>aimPoint(c.D)));c.gun(t0,g(0),eOut);for(const t of L){c.gun(t,g(0));c.gun(t+.03,g(1),eOut);c.gun(t+.1,g(0),sstep);}}
const step=(c,d)=>clampSt(c.A,c.A.station+c.fa*d,c.A.lane);
const W={
  double:{
    pair:{n:'one and then the other',do(c){const x=step(c,8);c.me(.13,{x,c:.82,l:.10,f:.40,b:-.42,th:.3},eOut);shots(c,.13,[.18,.31]);pop(c,.18,1);pop(c,.31,0,c.res);lands(c,.33);c.me(.5,{x,c:.84,l:.06,f:.40,b:-.42});c.end=.86;}},
    turn:{n:'round on his heel',do(c){const{A}=c,x=step(c,20);c.me(.08,{x:step(c,6),c:.78,l:.14,f:.34,b:-.38,th:.4},eOut);c.gun(.1,{h:[.1,-.1],w:-.9,o:[.22,-.02],t:0},eOut);c.at(.06,()=>{A.spin={t0:S.t,t1:S.t+.24};A.flair={until:S.t+.3,ghost:true,next:0,from:S.t};S.hooks.sound('swoosh',1.1,{A});});c.me(.3,{x,c:.66,l:.16,f:.52,b:-.5,th:.3},eOut);shots(c,.3,[.35,.47]);pop(c,.35,0);pop(c,.47,1,c.res);lands(c,.49);c.me(.68,{x,c:.68,l:.10,f:.52,b:-.5});c.end=1.02;}},
    knee:{n:'down on a knee',do(c){const x=step(c,14);c.at(.16,()=>{dust(c.A.p[KNB].x,c.A.gr(c.A.p[KNB].x),.9,c.A.dep);S.hooks.sound('thud',120);});c.me(.17,{x,c:.46,l:.10,f:.50,b:-.44,th:.2},eIn);shots(c,.16,[.22,.35]);pop(c,.22,1);pop(c,.35,0,c.res);lands(c,.37);c.me(.6,{x,c:.47,l:.06,f:.50,b:-.44,th:.2});c.end=.98;}}},
  aimed:{
    long:{n:'side on, one arm',do(c){const{A,D}=c,g=rc=>()=>{const q=aimArmAt(A,aimPoint(D),rc);return{...q,off:{sh:[-.10*A.arm,.34*A.arm]},tilt:-.02};};c.me(.2,{x:A.station,c:.95,l:-.07,f:.26,b:-.30,th:.2},sstep);c.gun(.3,g(0),eOut);c.at(.34,()=>{if(!reduceMotion)S.slowT=Math.max(S.slowT,.16);});c.gun(.58,g(0));c.gun(.61,g(1.25),eOut);c.gun(.78,g(0),sstep);pop(c,.58,0,c.res);lands(c,.60);c.me(.7,{x:A.station-c.fa*3,c:.94,l:-.12,f:.26,b:-.30,th:.2},eOut);c.me(.95,{x:A.station,c:.95,l:-.05,f:.26,b:-.30});c.end=1.25;}},
    both:{n:'both on the one place',do(c){const{A}=c;c.me(.24,{x:A.station,c:.76,l:.16,f:.46,b:-.50,th:.2},sstep);const g=aim(A,()=>aimPoint(c.D));c.gun(.28,g(0),eOut);c.at(.32,()=>{if(!reduceMotion)S.slowT=Math.max(S.slowT,.14);});c.gun(.56,g(0));c.gun(.59,g(1.2),eOut);c.gun(.74,g(0),sstep);pop(c,.56,1);pop(c,.575,0,c.res);lands(c,.595);c.me(.66,{x:A.station-c.fa*5,c:.78,l:.02,f:.46,b:-.50},eOut);c.me(.9,{x:A.station,c:.78,l:.12,f:.46,b:-.50});c.end=1.2;}}},
  pin:{
    walk:{n:'walks at him, hand after hand',do(c){const{A}=c,T=[.2,.29,.38,.47,.56,.65,.74],x0=A.station;c.pin=true;c.me(.16,{x:step(c,6),c:.86,l:.10,f:.34,b:-.30,th:.3},eOut);for(let i=0;i<3;i++){const x=step(c,16+i*13);c.me(.36+i*.19,{x,c:.85,l:.12,f:i%2?.40:.10,b:i%2?-.38:-.12,th:.5},sstep);}shots(c,.16,T);T.forEach((t,i)=>pop(c,t,i%2,i===3?c.res:null));lands(c,.5);c.end=1.15;}},
    low:{n:'from one side to the other',do(c){const T=[.2,.28,.36,.44,.52,.60,.68],{A,D}=c;c.pin=true;c.me(.16,{x:step(c,4),c:.70,l:.16,f:.52,b:-.52,th:.2},eOut);c.me(.7,{x:step(c,10),c:.66,l:.10,f:.54,b:-.52,th:.2},sstep);const s0=()=>{const q=aimPoint(D),u=clamp((S.t-c.T0-.2)/.5,0,1);return{x:q.x,y:q.y-14+28*Math.abs(Math.sin(u*Math.PI))};};shots(c,.16,T,s0);T.forEach((t,i)=>pop(c,t,(i+1)%2,i===3?c.res:null));lands(c,.47);c.end=1.1;}}},
  rush:{
    slide:{n:'in under it on his knees',do(c){const{A,D,fa}=c,X=c.X,t=c.run(X-fa*112);c.me(t+.10,{x:X-fa*64,z:c.z,c:.40,l:-.34,f:.78,b:-.30,th:.2},null);c.at(t+.02,()=>{S.hooks.sound('vault',.8);for(const k of[0,.05,.1,.15])after(k,()=>dust(A.p[FTF].x,A.gr(A.p[FTF].x),1.1,A.dep));});c.me(t+.22,{x:X,z:c.z,c:.42,l:-.20,f:.70,b:-.34,th:.2},eOut);
      shots(c,t+.14,[t+.2,t+.32,t+.44],chest(D));pop(c,t+.2,1);pop(c,t+.32,0);pop(c,t+.44,1,c.res);lands(c,t+.455);c.me(t+.56,{x:X,z:c.z,c:.46,l:-.10,f:.64,b:-.38,th:.2});c.me(t+.84,{x:X,z:c.z,c:.84,l:.06,f:.36,b:-.36},sstep);c.end=t+1.1;}},
    barrel:{n:'the barrel put aside',do(c){const{A,D,fa}=c,X=c.X,t=c.run(X-fa*40),bar=()=>mix(D.p[HAF],D.p[TIP],.55);c.me(t+.1,{x:X,z:c.z,c:.78,l:.20,f:.46,b:-.42,th:.3},eOut);c.gun(t+.1,{h:[.24,.18],w:-.1,o:bar,t:.05},eOut);c.at(t+.1,()=>{const q=bar();sparks(q,7,'#fff3cf',D.dep);S.hooks.sound('clang',.5);D.action=null;c.knock();});
      const g=rc=>()=>({...aimArmAt(A,chest(D)(),rc),hand:{sh:[(.34-rc*.1)*A.arm,(.12)*A.arm]},off:{sh:[.62*A.arm,-.42*A.arm]}});c.gun(t+.16,g(0));for(const u of[.18,.30]){c.gun(t+u,g(0));c.gun(t+u+.03,g(1),eOut);c.gun(t+u+.1,g(0),sstep);}pop(c,t+.18,0);pop(c,t+.30,0);
      const h=rc=>()=>aimArmAt(A,{x:D.p[HEAD].x,y:D.p[HEAD].y+3},rc);c.gun(t+.46,h(0),eOut);c.gun(t+.5,h(0));c.gun(t+.53,h(1),eOut);c.gun(t+.66,h(0),sstep);c.keep=true;pop(c,t+.5,1,c.res);lands(c,t+.515);c.me(t+.5,{x:X+fa*2,z:c.z,c:.84,l:.10,f:.46,b:-.40,th:.2},sstep);c.end=t+1.0;}}}};
GF.W=W;
// (he goes over what anybody else is stopped by)
{const cs=clampSt;clampSt=function(f,x,d){return f&&f.vaults?clampStage(x):cs.apply(this,arguments);};}V11.duelStart.push(()=>{for(const f of S.F)if(f)f.vaults=false;});
// he runs there: as many strides as it is, and over whatever stands in the way
function run(c,x1){const{A,fa}=c,x0=A.station,L=Math.max(0,(x1-x0)*fa),T=clamp(L/640,.12,.56),n=Math.max(1,Math.round(T/.13)),over=(S.divs||[]).filter(w=>divSolid(w)&&(w.x-x0)*fa>0&&(x1-w.x)*fa>-60&&divBand(w,lerp(A.lane,c.z,clamp((w.x-x0)/(x1-x0||1),0,1)),8));
  for(let i=1;i<=n;i++){const u=i/n,x=lerp(x0,x1,u),w=over.find(w=>Math.abs(w.x-x)<L/n*.75+14);c.me(T*u,w?{x,z:lerp(A.lane,c.z,u),c:.56,l:.30,f:.50,b:-.30,th:.95,up:64}:{x,z:lerp(A.lane,c.z,u),c:.70,l:.44,f:i%2?.58:-.10,b:i%2?-.46:.02,th:.6},null);if(w)c.at(T*(u-.6/n),()=>{S.hooks.sound('vault',1);dust(A.p[FTB].x,A.gr(A.p[FTB].x),1,A.dep);});else c.at(T*u,()=>dust(A.p[FTF].x,A.gr(A.p[FTF].x),.7,A.dep));}
  c.gun(T*.4,{h:[.10,.30],w:.5,o:[.16,.12],t:-.1},eOut);c.gun(T*.95,{h:[.20,.10],w:.15,o:[.26,.02],t:-.05},sstep);c.at(.02,()=>{A.flair={until:S.t+T,ghost:true,next:0,from:S.t};S.hooks.sound('swoosh',1.3,{A});});return T;}
function write(A,D,kind,res){const fa=Math.sign(D.station-A.station)||A.facing,B=[[0,'now','now']],M=[{t:0,v:A.curArm||A.guardArm()}],ev=[],c={A,D,res,fa,T0:S.t,z:A.lane,end:1,me:(t,b,e)=>B.push([t,{z:c.z,...b},null,e]),at:(t,fn)=>ev.push({t,fn}),
    gun:(t,v,e)=>{const k=typeof v==='function'?v:track(A,[[0,null,v]]).arm[0].v;M.push({t,v:k,...(e?{e}:{})});}};
  c.knock=()=>{if(D.dead||D.downed||!D.wp.gun)return;const k=track(D,[[0,'now','now'],[.07,{c:.84,l:-.18,f:.34,b:-.40},{h:[.34,-.30],w:-1.25,t:-.2},eOut],[.5,{c:.82,l:-.2,f:.34,b:-.42},{h:[.32,-.26],w:-1.2,t:-.2}],[.9,'guard','guard',sstep]]);D.action={t0:S.t,end:.9,body:k.body,arm:k.arm};};
  A.facing=fa;if(kind==='rush'){c.z=clamp(D.lane-6,DEP_MIN,DEP_MAX);c.X=clampStage(D.station-fa*64);
    // (where the man has his cover hard up against him there is no room past it: he comes up to it, and it is done over the top)
    for(const w of S.divs||[])if(divSolid(w)&&divBand(w,c.z,8)&&(D.station-w.x)*fa>0&&(c.X-w.x)*fa<w.t/2+24)c.X=w.x-fa*(w.t/2+26);
    if((c.X-A.station)*fa<0)c.X=A.station;c.run=x=>{const T=run(c,x);c.at(T+.28,()=>{A.vaults=false;});return T;};A.vaults=true;}
  const pick=Object.keys(W[kind]),L=pick.filter(k=>k!==GF.last[kind]&&(k!=='slide'||Math.abs(D.station-A.station)>170)),q=GF.force&&W[kind][GF.force]?GF.force:(L.length?L:pick)[Math.abs(res.seed)%(L.length||pick.length)];GF.last[kind]=q;W[kind][q].do(c);GF.log={kind,q,n:W[kind][q].n,out:res.out};
  const x1=B[B.length-1][1].x;B.push([c.end,'guard',null,sstep]);M.push({t:c.end,v:()=>A.guardArm(),e:sstep});M.sort((a,b)=>a.t-b.t);B.sort((a,b)=>a[0]-b[0]);
  // (where he stands goes with him)
  if(kind==='rush')ev.push({t:c.end-.02,fn:()=>{A.vaults=false;}});
  ev.push({t:kind==='rush'?.02:.1,fn:()=>{A.station=clampSt(A,x1,c.z);A.lane=clamp(c.z,DEP_MIN,DEP_MAX);resyncSides();}});ev.sort((a,b)=>a.t-b.t);
  return{att:{t0:S.t,end:c.end,body:track(A,B,x1).body,arm:M},events:ev,Tend:c.end+.06};}
{const ls=launchShot;launchShot=function(A,D,kind,ex){if(!gunner(A)||!DU.GUN.includes(kind))return ls.apply(this,arguments);const r=resolveShot(A,D,kind,0);ex.res=r;ex.shots=[r];const p=write(A,D,kind,r);A.action=p.att;ex.plan=p;ex.dur=p.Tend;};}
// the two that are new to the game go the way of a shot
{const cm=command;command=function(i,cmd,opts){const A=S.F[i];if(cmd!=='pin'&&cmd!=='rush')return cm.apply(this,arguments);GUN_KINDS.push(cmd);try{return cm.apply(this,arguments);}finally{GUN_KINDS.pop();}};}
// into cover: a run at it, and down behind it
{const cm=command;command=function(i,cmd){const A=S.F[i],go=cmd==='guard'&&gunner(A)&&!A.downed&&!inCover(A)?spot(A):null,q=cm.apply(this,arguments);if(!go||q===false)return q;
  const fa=Math.sign(go.x-A.station)||A.facing,x0=A.station,z0=A.lane,T=clamp(go.d/560,.16,.5),B=[[0,'now','now']];for(let k=1;k<=2;k++)B.push([T*k/2*.8,{x:lerp(x0,go.x,k*.4),z:lerp(z0,go.z,k*.4),c:.66,l:.42*(fa===go.dir?1:-1),f:k%2?.55:-.1,b:k%2?-.45:.05,th:.6},{h:[.1,.3],w:.5,o:[.16,.12],t:-.1},null]);
  B.push([T,{x:go.x,z:go.z,c:.44,l:.1,f:.62,b:-.4,th:.2},{h:[.16,.1],w:-.9,o:[.24,.04],t:.1},eOut],[T+.3,'guard','guard',sstep]);A.station=clampSt(A,go.x,go.z);A.lane=go.z;A.facing=go.dir;const k=track(A,B,A.station);A.action={t0:S.t,end:T+.3,body:k.body,arm:k.arm};S.game.ex.dur=T+.34;after(T*.85,()=>{S.hooks.sound('vault',.6);dust(A.p[FTF].x,A.gr(A.p[FTF].x),1,A.dep);});return q;};}

// ===== THE LAST OF THEM, AND THE TWO MACHINES =====
// the last guard has the blade they all wear, and is the best of them with it: under these rules a man of his old strength was one blow
N.last={hp:92};
{const ed=emptyDone;emptyDone=function(sv){const q=ed.apply(this,arguments),L=sv.emptyG||foes()[0];if(live()&&L&&!L.dead){L.hp=L.maxHp=N.last.hp;L._duW=L._duB=0;L._duP=false;L._du=L._duS=null;L.skill=4;L.temper='plain';L.intent=null;}return q;};}
// (a machine keeps to the one it has wound up for; and no blow of theirs or his is past what one blow may do to them: ball.big, sk_ballfight.js, which goes before the new rules' own)
{const rf=retargetFoe;retargetFoe=function(A){const T=S.F[A.tgt];if(live()&&(A._duW||A._duP)&&T&&!T.dead)return;return rf.apply(this,arguments);};}
// (what she follows up with is hers, and made up there and then: no window over the fight for it)
{const so=startOpening;startOpening=function(ex,f){const q=so.apply(this,arguments),o=S.opening;if(live()&&o&&o.f.ally&&isAI(o.f.idx))resolveOpening(aiOpening(o)||'hold');return q;};}
RULES.add({id:'duel.ball.big',src:'Dozo and Domo',on:'dmg',when:x=>live()&&isToy(x.D)&&x.r.dmg>x.D.maxHp*.2,edit:x=>{const m=Math.round(x.D.maxHp*.2),v=m-x.r.dmg;x.r.dmg=m;if(x.D.hp>m&&x.r.tech&&x.r.tech.fin)x.r.tech={...x.r.tech,fin:null};return['too big to fell at a blow',v];}});
})();
// ===== THE NEW FIGHT RULES AT THE BALL, END =====
