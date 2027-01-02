// ===== THE NEW FIGHT RULES AT THE MASKED BALL (a sketch; with spike/duel/duel.js; on the published page, not in test_page.html) =====
// The dining room's rules (duel.js) know one man with the arc-blade. What the ball's two fights add to them (docs/briefs/ballroom.md, scenes 8 and 10):
//   The gunfight. A pistol in each hand, and four commands of a gunman's, on the same terms: each is good at one thing and pays for it in time or balance.
//                   damage      speed      balance   what else
//     Double tap    fair        quick      1         nothing: a man behind cover mostly has the cover take it
//     Aimed shot    a lot       slow       0         over the top of the cover. He stands still for it
//     Pin down      little      middling   2         puts a man's head down: he loses time, and the shot he was taking aim for does not come
//     Close in      the most    slow       3         he runs in, over what is in the way, and it is done at arm's length: cover is no use. It leaves him out there
//     Cover         none        quick      gives 2   behind the nearest cover, if there is any. A shot somebody has taken aim for mostly goes into it
//   And three that are there only when they can be had, on the gold strip:
//     Split fire    a gun on each of two men: a double tap for both, a little wilder
//     Dive          to the next cover through the air, shooting on the way: he lands behind it
//     Clear the hall  a round for every one of them, one after the other. It takes all his Flow, and there has to be some
//   The men:  behind cover, in the open, reloading (every third or fourth shot, and for that turn he can do nothing), or taking aim: a turn of it, and the shot after
//   it is twice as hard. One roll a command, and one number: how many rounds are seen to go is the picture's.
//   The team fight. The rules are the same; what is over each machine's head says also which of the two it means to hit, and what one of them does to Steeliea
//   and misses leaves it open to him.
// Every number is in N.gun.
(function(){
'use strict';
const DU=window.DUEL,CH=window.CHOREO;if(!DU||!CH||!CH.big)return;const N=DU.N,{track,chest,mix,after}=FEEL.kit;
DU.GUN=['double','aimed','pin','rush'];DU.GUNX=['split','dive','storm'];const KIND=[...DU.GUN,...DU.GUNX];
SHOT.pin={name:'Pin down',acc:0,mult:1,cost:105,aim:.2,why:'Round after round at where he is: he keeps his head down.'};
SHOT.rush={name:'Close in',acc:0,mult:1,cost:125,aim:.2,why:'In to him, over what is in the way.'};
SHOT.split={name:'Split fire',acc:0,mult:1,cost:110,aim:.2,why:'A gun on each of two men.'};
SHOT.dive={name:'Dive',acc:0,mult:1,cost:105,aim:.2,why:'Through the air to the next cover, shooting.'};
SHOT.storm={name:'Clear the hall',acc:0,mult:1,cost:135,aim:.2,why:'A round for every one of them.'};
for(const k of['pin','rush',...DU.GUNX])ACTIONS[k]={name:SHOT[k].name,cost:SHOT[k].cost};
N.gun={m:{guard:{double:[-8,.75],aimed:[-3,1.45],pin:[-1,.4],rush:[1,1.9],split:[-9,.75],dive:[-7,.75],storm:[-6,.7]},
    open:{double:[1,1.25],aimed:[2,1.9],pin:[0,.5],rush:[1,2],split:[0,1.15],dive:[0,1.1],storm:[1,1]},
    wind:{double:[-1,1],aimed:[0,1.6],pin:[2,.45],rush:[-2,1.9],split:[-2,.95],dive:[-2,.95],storm:[0,.8]},
    set:{double:[-2,1],aimed:[-2,1.55],pin:[0,.45],rush:[-1,1.9],split:[-3,.95],dive:[-3,.95],storm:[-1,.8]}},
  foot:{double:1,aimed:0,pin:2,rush:3,split:2,dive:2,storm:3},cost:{double:80,aimed:125,pin:100,rush:120,split:110,dive:110,storm:135},
  reach:430,pin:45,cover:18,big:{dmg:1.9,hit:3,chance:.34,gap:3},hide:{def:3,big:7},mag:[3,4,3,4,3],exposed:5};
const live=()=>DU.live(),gunner=DU.gunner,G=f=>live()&&isGun(f)&&f.team===1,land=r=>!!r&&(r.out==='hit'||r.out==='crit'),low=(A,k)=>!gunner(A)&&!!SHOT[k];
DU.gunName=k=>k==='guard'?'Cover':SHOT[k].name;
DU.gunWord=(f,s)=>s==='guard'?'In cover':s==='open'?f._duR<=0?'Reloading':'Open':s==='wind'?'Taking aim':s==='down'?'Down':'Set';

// ---------- what each button is ----------
{const sa=slotAction;slotAction=function(A,D,slot){if(gunner(A)&&!A.downed&&!A.clinch){const m={slash:'double',thrust:'aimed',sweep:'pin',overhead:'rush',wait:'guard'};if(slot in m)return m[slot];if(DU.GUNX.includes(slot))return slot;}return sa.apply(this,arguments);};}
cmdDef('New rules',['pin','rush'],(A,D,cmd)=>gunner(A)&&!A.downed&&!A.clinch&&!!D&&!D.dead&&!D.downed&&!D.walkIn&&isGun(D)&&(cmd==='pin'||Math.abs(D.station-A.station)<=N.gun.reach));
cmdDef('New rules',DU.GUNX,(A,D,cmd)=>{if(!gunner(A)||A.downed||A.clinch||!D||D.dead||D.downed||!isGun(D))return false;return cmd==='split'?!!second(A,D):cmd==='dive'?!!spot(A,true):(DU.flow()>=1||storming)&&all().length>=2;});let storming=false;   // (his Flow is paid as the command is given)
// who the other gun is for: the nearest of the others, and one who is not behind anything before one who is
const all=()=>foes().filter(f=>isGun(f)&&!f.downed&&!f.walkIn);
function second(A,D){let b=null,bs=1e9;for(const f of all()){if(f===D)continue;const d=Math.abs(f.station-A.station)+(f.guarding?300:0)-(f._duW?250:0);if(d<bs){bs=d;b=f;}}return b;}
const his=x=>gunner(x.A)&&KIND.includes(x.cmd);
RULES.add({id:'duel.gun.foot',src:'New rules',on:'foot',label:'what it takes out of him',when:his,set:x=>-N.gun.foot[x.cmd]});
RULES.add({id:'duel.gun.tempo',src:'New rules',on:'tempo',label:'how long it takes',when:x=>gunner(x.f)&&KIND.includes(x.cmd),set:x=>N.gun.cost[x.cmd]});
RULES.add({id:'duel.gun.cover.foot',src:'New rules',on:'foot',label:'he has his breath back',when:x=>gunner(x.A)&&x.cmd==='guard',set:()=>N.hold.foot});

// ---------- the numbers ----------
const SAY={guard:{double:'he is behind something',aimed:'what shows over it',pin:'at the cover',rush:'round the cover'},open:{double:'he is reloading',aimed:'he is reloading',pin:'he is reloading',rush:'he is reloading'},
  wind:{double:'he is standing still',aimed:'he is standing still',pin:'he is standing still',rush:'past the barrel'},set:{double:'he is up',aimed:'he is up',pin:'he is up',rush:'in to him'}};
for(const s in SAY)Object.assign(SAY[s],{split:SAY[s].double,dive:SAY[s].double,storm:SAY[s].double});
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
{const rs=resolveShot;resolveShot=function(A,D,kind,i){if(!live()||!SHOT[kind])return rs.apply(this,arguments);const mine=gunner(A)&&KIND.includes(kind),K=SHOT[kind],was=K.mult;
  K.mult=mine?multOf(D,kind,spent(A)):A.team===1&&D===hero()?was*DU.room().dmg*(A._duB?N.gun.big.dmg/was:1):was;let r;try{r=rs.apply(this,arguments);}finally{K.mult=was;}if(mine&&r.out==='jam')r.out='miss';return r;};}
const avg=A=>{const[n,s,b]=A.wp.dice;return n*(s+1)/2+b;};
DU.gunOdds=(A,D,k,n)=>{const w=look;look=n;try{const s=DU.state(D),h=shotChance(A,D,k),dmg=avg(A)*(D.downed?1:multOf(D,k,n)),kill=dmg*.9>=D.hp;
  return{gun:true,T:{},h,dmg,s,kill,may:dmg*1.2>=D.hp,down:false,brk:false,pin:k==='pin'&&!kill,stop:k==='pin'||k==='rush',delay:k==='pin'?N.gun.pin:k==='rush'?30:s==='guard'?0:N.gun.cover,cost:actionCost(A,k),foot:N.gun.foot[k],more:k==='rush'&&!kill?-N.gun.exposed*2:k==='rush'?-N.gun.exposed:k==='pin'?2:0};}finally{look=w;}};
DU.gunThreat=f=>{const K=hero(),it=f.intent,k=f._duW?'aimed':it&&SHOT[it.cmd]?it.cmd:null;if(!k){const p=f._duP;return{k:null,up:p==='load'?'reloads next':p?'takes aim next':null,nm:it&&it.cmd==='guard'?'takes cover':null,dmg:0,exp:0};}
  const d=avg(f)*(f._duW?N.gun.big.dmg:SHOT[k].mult)*DU.room().dmg*(f.hench?CREW.dmg:1)*(k==='double'?1.5:1);return{k,nm:k==='double'?'two shots':k==='aimed'?'aimed shot':'shoots',dmg:d,exp:d*(f._duW?.9:coverFrom(K,f)?.45:.6)};};

// ---------- where there is cover ----------
function spot(K,far){const L=foes().filter(isGun);if(!L.length||!S.divs)return null;const mx=L.reduce((a,f)=>a+f.station,0)/L.length;let best=null,bs=1e9;
  for(const w of S.divs){if(w.mat!=='concrete'||!divSolid(w))continue;const dir=Math.sign(mx-w.x)||1,x=w.x-dir*(w.t/2+32),z=clamp(K.lane,w.d0+10,w.d1-10),d=Math.abs(x-K.station)+.7*Math.abs(z-K.lane);if(d>330||far&&d<56||L.some(f=>Math.abs(f.station-x)<60&&Math.abs(f.lane-z)<40))continue;
    const open=L.filter(f=>(f.station-w.x)*dir<0).length;if(d+open*120<bs){bs=d+open*120;best={w,x,z,dir,d};}}return best;}
const inCover=K=>foes().some(f=>isGun(f)&&!!coverFrom(K,f));
DU.coverWord=K=>inCover(K)?'stays behind it':spot(K)?'gets behind it':'none near';

const pc=x=>Math.round(x*20)*5+'%',ini=f=>f.name.slice(-1);
DU.specials=K=>{const D=targetOf(K),L=[];if(!D)return L;if(cmdValid(K,D,'split')){const E=second(K,D);L.push({k:'split',n:'Split fire',w:ini(D)+' '+pc(DU.gunOdds(K,D,'split',0).h)+', '+ini(E)+' '+pc(DU.gunOdds(K,E,'split',0).h)});}
  if(cmdValid(K,D,'dive'))L.push({k:'dive',n:'Dive',w:pc(DU.gunOdds(K,D,'dive',0).h)+', into cover'});
  if(cmdValid(K,D,'storm')){const n=DU.flow(),A=all();L.push({k:'storm',n:'Clear the hall',w:'all '+A.length+', '+Math.round(DU.gunOdds(K,D,'storm',n).dmg)+' each'});}return L;};
// (and what he thinks of them when he fights by himself)
DU.more4=(K,L)=>{const D0=getTgt(K),J=DU.J;for(const D of all()){setTgt(K,D.idx);if(cmdValid(K,D,'split')){const E=second(K,D);L.push({D,k:'split',n:0,v:DU.worth(K,D,'split',0)+gain(K,E,'split',0)});}if(cmdValid(K,D,'dive'))L.push({D,k:'dive',n:0,v:DU.worth(K,D,'dive',0)+5+(foes().some(f=>f._duW)?8:0)});
    if(cmdValid(K,D,'storm')){const n=DU.flow();let v=DU.worth(K,D,'storm',n);for(const E of all())if(E!==D)v+=gain(K,E,'storm',n);L.push({D,k:'storm',n:0,v});}}if(D0!=null&&S.F[D0])setTgt(K,D0);function gain(K,E,k,n){const o=DU.gunOdds(K,E,k,n);return o.h*(Math.min(o.dmg,E.hp)*J.deal+(o.kill?J.kill:0));}};
// (how he stands with them: one low and ready, the other up by his cheek)
{const ga=Fighter.prototype.guardArm;Fighter.prototype.guardArm=function(){const g=ga.call(this);if(this.weaponKey!=='duet'||this.downed||this.dead||!g||!g.off||g.off==='grip'||S.cut&&!this.action&&!DU.live())return g;const a=this.arm,s=Math.sin(S.t*1.7)*.012;return this.guarding?{...g,hand:{sh:[.20*a,-.16*a]},wAng:-1.15,off:{sh:[.10*a,-.24*a]},ow:-1.4}:{...g,hand:{sh:[.50*a,(.16+s)*a]},wAng:.10,off:{sh:[.20*a,(-.24-s)*a]},ow:-1.28};};}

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
// (each round goes from the hand that fires it, and the way that hand points)
{const gm=gunMuzzle;gunMuzzle=function(f){if(f.weaponKey!=='duet'||!f.fromLeft)return gm(f);const h=f.p[HAB],q=f.curArm||{},a=q.ow!=null?lerp(q.wAng,q.ow,q.owk??1):q.wAng||0,fa=f.facing,L=f.wp.len;return{x:h.x+fa*Math.cos(a)*L,y:h.y+Math.sin(a)*L,ang:Math.atan2(Math.sin(a),fa*Math.cos(a))};};}
function pop(c,t,hand,res,who){const{A}=c,D=who||c.D;c.shotT=Math.max(c.shotT||0,t);c.at(t,()=>{A.fromLeft=!!hand;try{popNow(c,t,hand,res,D);}finally{A.fromLeft=false;}});}
// (so many, so near him: the flash of each lights him, and does not wash him out)
const soft=()=>{const m=S.muzzles[S.muzzles.length-1];if(m&&m.t0===S.t)m.soft=.34;};
function popNow(c,t,hand,res,D){const{A}=c,was=c.resOf?c.resOf(D):c.res;{A.duetN=hand?0:1;if(res){D.action=c.keep?D.action:null;fireShot(A,D,res);soft();return;}const hit=land(was)&&!c.pin,s={out:hit?'hit':'miss',zone:'body',seed:(was.seed+Math.round(t*997))|0};fireShot(A,D,s);soft();
    if(!hit&&s.into==='cover')coverStruck(s);else if(hit&&!S.warming)S.impacts.push({x:s.to.x,y:s.to.y,dep:D.dep,t0:S.t,kind:'flesh',ang:0});}}
function lands(c,t,who,res,last){c.at(t,()=>shotLands(c.A,who||c.D,res||c.res,last!==false));}
// arms on him, and a kick for each time in L
function shots(c,t0,L,T){const g=aim(c.A,T||(()=>aimPoint(c.D)));c.gun(t0,g(0),eOut);for(const t of L){c.gun(t,g(0));c.gun(t+.03,g(1),eOut);c.gun(t+.1,g(0),sstep);}}
// ---------- two arms, each with its own mind ----------
// a hand laid on a place from the shoulder, and the way it points, wherever that is: in front of him or behind. r: how far out the arm is, up: how much higher it is held than the line
const lay=(A,T,r,up)=>{const C=A.p[CHE],fa=A.facing,a=Math.atan2(T.y-C.y,(T.x-C.x)*fa),k=(r??.9)*A.arm;return{a,sh:[Math.cos(a)*k,Math.sin(a)*k-(up||0)*A.arm]};};
const on=D=>()=>aimPoint(D);
// (the lane somebody stands in is seen as a height: a hand for the far one is held a little over the hand for the near one)
const off2=(A,D)=>clamp((D.lane-A.lane)*.0016,-.16,.16);
// right: [place, kick, reach], left the same. null: where o says it is
const two=(A,R,Lf,o)=>()=>{const q=o||{},a=A.arm,g={tilt:q.t??.04,rot:1},one=(Q,pose,w,up)=>{if(Q){const p=lay(A,Q[0](),(Q[2]??.9)-(Q[1]||0)*.10,up);return[p.sh,p.a+(Q[3]||0)-(w?(Q[1]||0)*.3:0)];}return[[pose[0]*a,pose[1]*a],pose[2]];},r=one(R,q.r,true,0),l=one(Lf,q.l,false,.13);g.hand={sh:r[0]};g.wAng=r[1];g.off={sh:l[0]};g.ow=l[1];return g;};
// through the air: the middle of him along a curve, turning from l0 to l1. legs: [when, [front foot, back foot]] in his own frame
const mixN=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u)),keyed=(K,u)=>{if(u<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(u<=K[i][0])return mixN(K[i-1][1],K[i][1],(u-K[i-1][0])/(K[i][0]-K[i-1][0]));return K[K.length-1][1];};
function air(c,t0,T,o){const{A,fa}=c,d=A.body.torso*.45,n=Math.max(5,Math.round(T/.03)),k=Math.max(0,o.top-(o.h0+o.h1)/2);for(let i=1;i<=n;i++){const u=i/n,l=lerp(o.l0,o.l1,o.turn?o.turn(u):u),x=lerp(o.x0,o.x1,u),h=lerp(o.h0,o.h1,u)+4*k*u*(1-u),L=A.leg,hp=Math.max(9,h-Math.cos(l)*d),cr=clamp((hp-8)/L,.05,.5);
    c.me(t0+T*u,{x:x-fa*Math.sin(l)*d,z:lerp(o.z0??c.z,o.z1??c.z,u),c:cr,up:Math.max(3,hp-cr*L),l,lg:keyed(o.legs,u),f:.4,b:-.4,rot:1},null);}c.air(t0,T+.04);}
const fastIn=u=>Math.min(1,u*1.9),twirl=(c,t,hand,T,n)=>c.at(t,()=>{const q=c.A.twirl||(c.A.twirl=[null,null]);q[hand]={t0:S.t,t1:S.t+T,n};S.hooks.sound('swoosh',.5,{A:c.A});});
// a kick in each of two arms: L is [when, hand, whose], for arms(rR, rL, targets so far)
function fires(c,L,pose){let p=null;for(const[t,h,D]of L){const q=pose(D,h);if(p!==D||1)c.gun(t-.012,q(0,0));c.gun(t+.025,q(h?0:1,h?1:0),eOut);c.gun(t+.09,q(0,0),sstep);p=D;}}
const step=(c,d)=>clampSt(c.A,c.A.station+c.fa*d,c.A.lane);
const W={
  double:{
    cross:{n:'crossed, and both at once',do(c){const{A,D}=c,x=step(c,10),X0={r:[.06,-.20,-1.35],l:[.16,-.24,-1.5],t:.12},q=(a,b)=>two(A,[on(D),a,.80],[on(D),b,.78]);c.me(.1,{x:step(c,2),c:.90,l:-.06,f:.22,b:-.30,th:.3},eOut);c.gun(.11,two(A,null,null,X0),eOut);c.me(.22,{x,c:.78,l:.14,f:.46,b:-.44,th:.3},eOut);c.gun(.21,q(0,0),eOut);for(const t of[.24,.40]){c.gun(t,q(0,0));c.gun(t+.03,q(1,1),eOut);c.gun(t+.11,q(0,0),sstep);}pop(c,.24,1);pop(c,.255,0);pop(c,.40,1);pop(c,.415,0,c.res);lands(c,.43);
      c.gun(.66,two(A,null,null,{r:[.30,-.62,-1.5],l:[-.22,-.50,-1.7],t:-.1}),eOut);c.me(.64,{x,c:.88,l:-.10,f:.40,b:-.40},eOut);c.end=.98;}},
    away:{n:'not looking, under his own arm',do(c){const{A,D,fa}=c,x=A.station,rest={r:[.26,.22,.5],t:.10};c.me(.14,{x:x+fa*4,c:.90,l:.02,f:.26,b:-.24,th:.3},eOut);c.at(.05,()=>{A.facing=-fa;S.hooks.sound('swoosh',.9,{A});});const q=(u)=>()=>{const p=lay(A,aimPoint(D),1),a=A.arm;return{hand:{sh:[.30*a,-.10*a]},wAng:-1.1,off:{sh:[(-.30+u*.05)*a,.16*a]},ow:p.a,tilt:.16,rot:1};};c.gun(.16,q(0),eOut);for(const t of[.22,.36]){c.gun(t,q(0));c.gun(t+.03,q(1),eOut);c.gun(t+.1,q(0),sstep);}pop(c,.22,1);pop(c,.36,1,c.res);lands(c,.38);c.me(.56,{x:x+fa*4,c:.91,l:.0,f:.26,b:-.24});c.gun(.58,q(0));c.at(.62,()=>{A.facing=fa;});c.end=1.0;}},
    fall:{n:'flat on his back, and up again',do(c){const{A,D,fa}=c,x=A.station,q=(a,b)=>two(A,[on(D),a,.92],[on(D),b,.88],{t:.35}),UP=[-.04,.62,.02,.46],G=.22;air(c,0,G,{x0:x,x1:x-fa*26,h0:96,h1:20,top:84,l0:0,l1:-1.42,legs:[[0,[.1,.95,-.1,.95]],[.5,[.5,.75,.1,.8]],[1,UP]]});c.at(G,()=>{S.hooks.sound('thud',190);S.shake=Math.max(S.shake,3);for(const k of[CHE,PEL])dust(A.p[k].x,A.gr(A.p[k].x),1,A.dep);});
      const lie=t=>c.me(t,{x:x-fa*26+fa*Math.sin(1.42)*A.body.torso*.45,c:.06,up:5,l:-1.42,lg:UP,rot:1,f:.4,b:-.4});lie(.5);c.air(G,.6);c.gun(.14,q(0,0),eOut);fires(c,[[.24,1],[.34,0],[.44,1]],()=>(a,b)=>q(a,b));pop(c,.24,1);pop(c,.34,0);pop(c,.44,1,c.res);lands(c,.455);
      // and up off his shoulders, feet first
      air(c,.52,.14,{x0:x-fa*26,x1:x-fa*36,h0:20,h1:30,top:26,l0:-1.42,l1:-2.15,legs:[[0,UP],[1,[.42,.44,.5,.34]]]});air(c,.66,.26,{x0:x-fa*36,x1:x,h0:30,h1:74,top:78,l0:-2.15,l1:.12,legs:[[0,[.42,.44,.5,.34]],[.5,[.25,.95,.1,.95]],[1,[.16,.70,-.14,.72]]]});c.at(.66,()=>S.hooks.sound('vault',.8));c.gun(.6,two(A,null,null,{r:[.3,-.5,-1.3],l:[.2,-.5,-1.5]}),eOut);c.gun(.9,two(A,null,null,{r:[.5,.1,.1],l:[.4,-.05,-.4]}),sstep);c.at(.92,()=>dust(A.p[FTF].x,A.gr(A.p[FTF].x),1,A.dep));c.me(.98,{x,c:.66,l:.14,f:.36,b:-.34},eOut);c.end=1.24;}},
    pair:{n:'one and then the other',do(c){const x=step(c,8);c.me(.13,{x,c:.82,l:.10,f:.40,b:-.42,th:.3},eOut);shots(c,.13,[.18,.31]);pop(c,.18,1);pop(c,.31,0,c.res);lands(c,.33);c.me(.5,{x,c:.84,l:.06,f:.40,b:-.42});c.end=.86;}},
    turn:{n:'round on his heel',do(c){const{A}=c,x=step(c,20);c.me(.08,{x:step(c,6),c:.78,l:.14,f:.34,b:-.38,th:.4},eOut);c.gun(.1,{h:[.1,-.1],w:-.9,o:[.22,-.02],t:0},eOut);c.at(.06,()=>{A.spin={t0:S.t,t1:S.t+.24};A.flair={until:S.t+.3,ghost:true,next:0,from:S.t};S.hooks.sound('swoosh',1.1,{A});});c.me(.3,{x,c:.66,l:.16,f:.52,b:-.5,th:.3},eOut);shots(c,.3,[.35,.47]);pop(c,.35,0);pop(c,.47,1,c.res);lands(c,.49);c.me(.68,{x,c:.68,l:.10,f:.52,b:-.5});c.end=1.02;}},
    knee:{n:'down on a knee',do(c){const x=step(c,14);c.at(.16,()=>{dust(c.A.p[KNB].x,c.A.gr(c.A.p[KNB].x),.9,c.A.dep);S.hooks.sound('thud',120);});c.me(.17,{x,c:.46,l:.10,f:.50,b:-.44,th:.2},eIn);shots(c,.16,[.22,.35]);pop(c,.22,1);pop(c,.35,0,c.res);lands(c,.37);c.me(.6,{x,c:.47,l:.06,f:.50,b:-.44,th:.2});c.end=.98;}}},
  aimed:{
    spun:{n:'round his finger, and level',do(c){const{A,D}=c,x=A.station,rest={r:[.30,.16,-.1],l:[.02,.66,1.3],t:.05},q=rc=>two(A,[on(D),rc,.97],null,{l:[-.06,.62,1.25],t:-.03});c.me(.2,{x,c:.94,l:-.05,f:.24,b:-.28,th:.2},sstep);c.gun(.12,two(A,null,null,rest),eOut);twirl(c,.06,0,.34,2);c.gun(.40,two(A,null,null,rest));c.gun(.5,q(0),eOut);c.at(.5,()=>{if(!reduceMotion)S.slowT=Math.max(S.slowT,.14);});c.gun(.66,q(0));c.gun(.69,q(1.3),eOut);c.gun(.86,q(0),sstep);pop(c,.66,0,c.res);lands(c,.68);c.me(.72,{x:x-c.fa*3,c:.93,l:-.11,f:.24,b:-.28,th:.2},eOut);c.me(1.0,{x,c:.94,l:-.05,f:.24,b:-.28});c.end=1.3;}},
    rest:{n:'over his other arm',do(c){const{A,D}=c,x=A.station,q=rc=>two(A,[on(D),rc,.84],null,{l:[.44,-.02,-1.25],t:.10});c.me(.2,{x,c:.66,l:.12,f:.50,b:-.52,th:.2},sstep);c.gun(.14,two(A,null,null,{r:[.1,-.3,-1.2],l:[.44,.02,-1.2],t:.05}),eOut);c.gun(.3,q(0),eOut);c.at(.34,()=>{if(!reduceMotion)S.slowT=Math.max(S.slowT,.14);});c.gun(.56,q(0));c.gun(.59,q(1.1),eOut);c.gun(.74,q(0),sstep);pop(c,.56,0,c.res);lands(c,.58);c.me(.64,{x:x-c.fa*4,c:.67,l:.04,f:.50,b:-.52},eOut);c.me(.9,{x,c:.66,l:.10,f:.50,b:-.52});c.end=1.2;}},
    long:{n:'side on, one arm',do(c){const{A,D}=c,g=rc=>()=>{const q=aimArmAt(A,aimPoint(D),rc);return{...q,off:{sh:[-.10*A.arm,.34*A.arm]},tilt:-.02};};c.me(.2,{x:A.station,c:.95,l:-.07,f:.26,b:-.30,th:.2},sstep);c.gun(.3,g(0),eOut);c.at(.34,()=>{if(!reduceMotion)S.slowT=Math.max(S.slowT,.16);});c.gun(.58,g(0));c.gun(.61,g(1.25),eOut);c.gun(.78,g(0),sstep);pop(c,.58,0,c.res);lands(c,.60);c.me(.7,{x:A.station-c.fa*3,c:.94,l:-.12,f:.26,b:-.30,th:.2},eOut);c.me(.95,{x:A.station,c:.95,l:-.05,f:.26,b:-.30});c.end=1.25;}},
    both:{n:'both on the one place',do(c){const{A}=c;c.me(.24,{x:A.station,c:.76,l:.16,f:.46,b:-.50,th:.2},sstep);const g=aim(A,()=>aimPoint(c.D));c.gun(.28,g(0),eOut);c.at(.32,()=>{if(!reduceMotion)S.slowT=Math.max(S.slowT,.14);});c.gun(.56,g(0));c.gun(.59,g(1.2),eOut);c.gun(.74,g(0),sstep);pop(c,.56,1);pop(c,.575,0,c.res);lands(c,.595);c.me(.66,{x:A.station-c.fa*5,c:.78,l:.02,f:.46,b:-.50},eOut);c.me(.9,{x:A.station,c:.78,l:.12,f:.46,b:-.50});c.end=1.2;}}},
  pin:{
    fan:{n:'two fans, opened and shut',do(c){const{A,D}=c,T=[.2,.27,.34,.41,.48,.55,.62,.69,.76];c.pin=true;const x0=A.station;c.me(.16,{x:step(c,4),c:.84,l:.04,f:.36,b:-.36,th:.3},eOut);c.me(.5,{x:step(c,12),c:.74,l:.12,f:.46,b:-.46,th:.3},sstep);c.me(.8,{x:step(c,14),c:.82,l:.0,f:.46,b:-.46,th:.3},sstep);const w=()=>Math.sin(clamp((S.t-c.T0-.2)/.56,0,1)*Math.PI*2)*.24,q=(a,b)=>()=>two(A,[on(D),a,.92,w()],[on(D),b,.88,-w()])();c.gun(.16,q(0,0),eOut);fires(c,T.map((t,i)=>[t,i%2]),()=>q);T.forEach((t,i)=>pop(c,t,i%2,i===4?c.res:null));lands(c,.5);c.gun(1.0,two(A,null,null,{r:[.34,-.35,-1.3],l:[.2,-.4,-1.5],t:-.05}),eOut);c.end=1.25;void x0;}},
    walk:{n:'walks at him, hand after hand',do(c){const{A}=c,T=[.2,.29,.38,.47,.56,.65,.74],x0=A.station;c.pin=true;c.me(.16,{x:step(c,6),c:.86,l:.10,f:.34,b:-.30,th:.3},eOut);for(let i=0;i<3;i++){const x=step(c,16+i*13);c.me(.36+i*.19,{x,c:.85,l:.12,f:i%2?.40:.10,b:i%2?-.38:-.12,th:.5},sstep);}shots(c,.16,T);T.forEach((t,i)=>pop(c,t,i%2,i===3?c.res:null));lands(c,.5);c.end=1.15;}},
    low:{n:'from one side to the other',do(c){const T=[.2,.28,.36,.44,.52,.60,.68],{A,D}=c;c.pin=true;c.me(.16,{x:step(c,4),c:.70,l:.16,f:.52,b:-.52,th:.2},eOut);c.me(.7,{x:step(c,10),c:.66,l:.10,f:.54,b:-.52,th:.2},sstep);const s0=()=>{const q=aimPoint(D),u=clamp((S.t-c.T0-.2)/.5,0,1);return{x:q.x,y:q.y-14+28*Math.abs(Math.sin(u*Math.PI))};};shots(c,.16,T,s0);T.forEach((t,i)=>pop(c,t,(i+1)%2,i===3?c.res:null));lands(c,.47);c.end=1.1;}}},
  rush:{
    leap:{n:'down on him out of the air',do(c){const{A,D,fa}=c,X=c.X,x0=A.station,go=Math.abs(X-x0)>250,t=go?c.run(X-fa*190):.10,xs=go?X-fa*190:x0,T=.46,q=(a,b)=>two(A,[on(D),a,.94],[on(D),b,.9],{t:.3});if(!go){c.me(.1,{x:x0,c:.5,l:.3,f:.3,b:-.3,th:.9},eOut);}c.at(t+.01,()=>{S.hooks.sound('vault',1.1);dust(A.p[FTB].x,A.gr(A.p[FTB].x),1.3,A.dep);});
      air(c,t,T,{x0:xs,x1:X,z0:go?c.z:A.lane,z1:c.z,h0:70,h1:62,top:176,l0:.3,l1:.05,turn:u=>Math.sin(u*Math.PI)*-1.1+u,legs:[[0,[.2,.9,-.3,.9]],[.35,[.55,.45,-.35,.75]],[.7,[.60,.50,-.25,.70]],[1,[.34,.62,-.26,.66]]]});c.at(t+.14,()=>{if(!reduceMotion)S.slowT=Math.max(S.slowT,.34);});c.gun(t+.1,q(0,0),eOut);fires(c,[[t+.17,1],[t+.26,0],[t+.35,1]],()=>q);pop(c,t+.17,1);pop(c,t+.26,0);pop(c,t+.35,1,c.res);lands(c,t+.36);
      c.at(t+T,()=>{for(const k of[FTF,FTB])dust(A.p[k].x,A.gr(A.p[k].x),1.2,A.dep);S.hooks.sound('thud',200);S.shake=Math.max(S.shake,4);});c.me(t+T+.07,{x:X,z:c.z,c:.42,l:.28,f:.46,b:-.44,th:.2},eOut);c.gun(t+T+.08,two(A,null,null,{r:[.42,.36,.4],l:[-.42,-.10,-2.4],t:.1}),eOut);c.me(t+T+.3,{x:X,z:c.z,c:.44,l:.24,f:.46,b:-.44,th:.2});c.end=t+T+.62;}},
    slide:{n:'in under it on his knees',do(c){const{A,D,fa}=c,X=c.X,t=c.run(X-fa*112);c.me(t+.10,{x:X-fa*64,z:c.z,c:.40,l:-.34,f:.78,b:-.30,th:.2},null);c.at(t+.02,()=>{S.hooks.sound('vault',.8);for(const k of[0,.05,.1,.15])after(k,()=>dust(A.p[FTF].x,A.gr(A.p[FTF].x),1.1,A.dep));});c.me(t+.22,{x:X,z:c.z,c:.42,l:-.20,f:.70,b:-.34,th:.2},eOut);
      shots(c,t+.14,[t+.2,t+.32,t+.44],chest(D));pop(c,t+.2,1);pop(c,t+.32,0);pop(c,t+.44,1,c.res);lands(c,t+.455);c.me(t+.56,{x:X,z:c.z,c:.46,l:-.10,f:.64,b:-.38,th:.2});c.me(t+.84,{x:X,z:c.z,c:.84,l:.06,f:.36,b:-.36},sstep);c.end=t+1.1;}},
    barrel:{n:'the barrel put aside',do(c){const{A,D,fa}=c,X=c.X,t=c.run(X-fa*40),bar=()=>mix(D.p[HAF],D.p[TIP],.55);c.me(t+.1,{x:X,z:c.z,c:.78,l:.20,f:.46,b:-.42,th:.3},eOut);c.gun(t+.1,{h:[.24,.18],w:-.1,o:bar,t:.05},eOut);c.at(t+.1,()=>{const q=bar();sparks(q,7,'#fff3cf',D.dep);S.hooks.sound('clang',.5);D.action=null;c.knock();});
      const g=rc=>()=>({...aimArmAt(A,chest(D)(),rc),hand:{sh:[(.34-rc*.1)*A.arm,(.12)*A.arm]},off:{sh:[.62*A.arm,-.42*A.arm]}});c.gun(t+.16,g(0));for(const u of[.18,.30]){c.gun(t+u,g(0));c.gun(t+u+.03,g(1),eOut);c.gun(t+u+.1,g(0),sstep);}pop(c,t+.18,0);pop(c,t+.30,0);
      const h=rc=>()=>aimArmAt(A,{x:D.p[HEAD].x,y:D.p[HEAD].y+3},rc);c.gun(t+.46,h(0),eOut);c.gun(t+.5,h(0));c.gun(t+.53,h(1),eOut);c.gun(t+.66,h(0),sstep);c.keep=true;pop(c,t+.5,1,c.res);lands(c,t+.515);c.me(t+.5,{x:X+fa*2,z:c.z,c:.84,l:.10,f:.46,b:-.40,th:.2},sstep);c.end=t+1.0;}}}};
// ---------- the three on the strip ----------
W.split={wide:{n:'a gun on each',do(c){const{A,D}=c,E=c.E,x=A.station,q=(a,b)=>()=>{const g=two(A,[on(D),a,.94,-off2(A,D)*.6],[on(E),b,.94,-off2(A,E)*.6],{t:0})();return g;},back=(E.station-A.station)*c.fa<0;c.me(.12,{x,c:.88,l:.0,f:.16,b:-.18,th:.3},eOut);c.gun(.12,two(A,null,null,{r:[.06,-.22,-1.4],l:[.14,-.26,-1.5],t:.14}),eOut);c.me(.26,{x,c:.76,l:back?0:.06,f:.48,b:-.50,th:.3},eOut);c.gun(.26,q(0,0),eOut);const L=[[.30,0],[.37,1],[.48,0],[.55,1]];fires(c,L,()=>q);pop(c,.30,0,null,D);pop(c,.37,1,null,E);pop(c,.48,0,c.res,D);lands(c,.495,D,c.res,false);pop(c,.55,1,c.res2,E);lands(c,.565,E,c.res2,true);
    c.gun(.84,q(0,0));c.gun(1.04,two(A,null,null,{r:[.10,-.20,-1.4],l:[.18,-.24,-1.5],t:.10}),eOut);c.me(.84,{x,c:.77,l:0,f:.48,b:-.50});c.end=1.32;}}};
W.dive={dive:{n:'through the air to the next cover',do(c){const{A,D,fa}=c,s=c.spot,x0=A.station,dir=Math.sign(s.x-x0)||fa,on1=dir===fa,X=s.x,over=(S.divs||[]).some(w=>divSolid(w)&&(w.x-x0)*(X-w.x)>0&&divBand(w,lerp(A.lane,s.z,.5),30)),T=clamp(Math.abs(X-x0)/430,.42,.62),land=on1?1.38:-1.40,q=(a,b)=>two(A,[on(D),a,.95],[on(D),b,.90],{t:on1?-.5:.4}),t0=.12;
    c.me(.1,{x:x0-dir*4,c:.58,l:.30*(on1?1:-1),f:.34,b:-.36,th:.9},eOut);c.gun(.1,two(A,null,null,{r:[.2,.1,-.2],l:[.26,0,-.3]}),eOut);c.at(t0,()=>{S.hooks.sound('vault',1.1);dust(A.p[FTB].x,A.gr(A.p[FTB].x),1.3,A.dep);if(!reduceMotion)S.slowT=Math.max(S.slowT,.5);});
    air(c,t0,T,{x0,x1:lerp(x0,X,.80),z0:A.lane,z1:lerp(A.lane,s.z,.85),h0:76,h1:22,top:over?150:112,l0:.30*(on1?1:-1),l1:land,turn:fastIn,legs:on1?[[0,[.1,.95,-.3,.9]],[.3,[-.02,.98,-.28,.86]],[1,[.10,.90,-.24,.82]]]:[[0,[.1,.95,-.2,.95]],[.3,[-.20,.88,-.34,.80]],[.75,[-.16,.90,-.30,.84]],[1,[.10,.86,.02,.90]]]});
    c.gun(t0+.07,q(0,0),eOut);const L=[.30,.46,.62,.78].map((u,i)=>[t0+T*u,i%2]);fires(c,L,()=>q);L.forEach(([t,h],i)=>pop(c,t,h,i===3?c.res:null));lands(c,t0+T*.78+.015);
    // down, along the floor, and round into it
    const t1=t0+T;c.at(t1,()=>{S.hooks.sound('thud',230);S.shake=Math.max(S.shake,4);for(const k of[CHE,PEL])dust(A.p[k].x,A.gr(A.p[k].x),1.3,A.dep);});const R=.34,l1=on1?Math.PI*2+.10:-Math.PI*2+.10;air(c,t1,R,{x0:lerp(x0,X,.80),x1:X,z0:lerp(A.lane,s.z,.85),z1:s.z,h0:22,h1:46,top:30,l0:land,l1,legs:[[0,on1?[.10,.90,-.24,.82]:[.10,.86,.02,.90]],[.35,[.40,.42,.34,.46]],[.75,[.44,.34,.36,.40]],[1,[.34,.44,-.14,.50]]]});c.gun(t1+.08,()=>{const l=(A.curBody&&A.curBody.lean)||0,a=A.arm,o=(x,y)=>[(x*Math.cos(l)-y*Math.sin(l))*a,(x*Math.sin(l)+y*Math.cos(l))*a];return{hand:{sh:o(.30,.22)},wAng:-.6+l,off:{sh:o(.26,.10)},ow:-.9+l,tilt:.5,rot:1};},eOut);c.gun(t1+R*.9,()=>{const l=(A.curBody&&A.curBody.lean)||0,a=A.arm,o=(x,y)=>[(x*Math.cos(l)-y*Math.sin(l))*a,(x*Math.sin(l)+y*Math.cos(l))*a];return{hand:{sh:o(.30,.22)},wAng:-.6+l,off:{sh:o(.26,.10)},ow:-.9+l,tilt:.4,rot:1};});
    c.hide=true;c.end=t1+R+.24;}}};
// one pose to each of them, and none the same: the arm that fires is out, and the other is somewhere worth looking at
const KATA=[(A,D)=>({b:{c:.92,l:-.16,f:.26,b:-.34,th:.3},h:0,q:(a,b)=>two(A,[on(D),a,.98],null,{l:[.10,-.34,-1.45],t:-.06})}),
  (A,D)=>({b:{c:.58,l:.20,f:.62,b:-.58,th:.2},h:1,q:(a,b)=>two(A,null,[on(D),b,.98],{r:[-.30,-.66,-1.9],t:.08})}),
  (A,D)=>({b:{c:.84,l:.10,f:.14,b:-.20,th:.3},h:0,turn:true,q:(a,b)=>two(A,[on(D),a,.84],null,{l:[.50,-.44,-.9],t:.05})}),
  (A,D)=>({b:{c:.48,l:-.22,f:.60,b:-.40,th:.2},h:1,q:(a,b)=>two(A,[on(D),a,.86],[on(D),b,.94],{t:.06})}),
  (A,D)=>({b:{c:.94,l:-.30,f:.30,b:-.30,th:.3},h:0,q:(a,b)=>two(A,[on(D),a,.96],[on(D),b,.92],{t:.1})})];
W.storm={kata:{n:'one for each of them',do(c){const{A}=c,x=A.station;c.me(.16,{x,c:.94,l:-.04,f:.18,b:-.18,th:.3},eOut);c.gun(.14,two(A,null,null,{r:[.08,-.20,-1.4],l:[.16,-.24,-1.5],t:.2}),eOut);twirl(c,.02,0,.24,1);twirl(c,.02,1,.24,1);let t=.34;c.at(.3,()=>{if(!reduceMotion)S.slowT=Math.max(S.slowT,.2);});
    c.L.forEach(([D,res],i)=>{const P=KATA[(i+c.seed)%KATA.length](A,D),end=i===c.L.length-1;if(P.turn)c.at(t-.17,()=>{A.spin={t0:S.t,t1:S.t+.15};S.hooks.sound('swoosh',1,{A});});c.me(t-.02,{x:x+c.fa*(i%2?10:0),...P.b},eOut);c.gun(t-.03,P.q(0,0),eOut);for(const u of[0,.08]){c.gun(t+u,P.q(0,0));c.gun(t+u+.025,P.q(1,1),eOut);}c.gun(t+.15,P.q(0,0),sstep);pop(c,t,P.h,null,D);pop(c,t+.08,P.h,res,D);lands(c,t+.092,D,res,end);c.me(t+.16,{x:x+c.fa*(i%2?10:0),...P.b});t+=i<c.L.length-1&&KATA[(i+1+c.seed)%KATA.length]===KATA[2]?.36:.30;});
    c.gun(t+.06,two(A,null,null,{r:[.08,-.20,-1.4],l:[.16,-.24,-1.5],t:.12}),eOut);c.me(t+.06,{x,c:.92,l:-.04,f:.20,b:-.20,th:.3},eOut);c.gun(t+.30,two(A,null,null,{r:[.08,-.20,-1.4],l:[.16,-.24,-1.5],t:.12}));c.me(t+.30,{x,c:.92,l:-.04,f:.20,b:-.20});c.end=t+.6;}}};
GF.W=W;
// (he goes over what anybody else is stopped by)
{const cs=clampSt;clampSt=function(f,x,d){return f&&f.vaults?clampStage(x):cs.apply(this,arguments);};}V11.duelStart.push(()=>{for(const f of S.F)if(f)f.vaults=false;});
{const dc=divCollideQ;divCollideQ=function(f){return f&&f.vaults?undefined:dc.apply(this,arguments);};}
// he runs there: as many strides as it is, and over whatever stands in the way
function run(c,x1){const{A,fa}=c,x0=A.station,L=Math.max(0,(x1-x0)*fa),T=clamp(L/640,.12,.56),n=Math.max(1,Math.round(T/.13)),over=(S.divs||[]).filter(w=>divSolid(w)&&(w.x-x0)*fa>0&&(x1-w.x)*fa>-60&&divBand(w,lerp(A.lane,c.z,clamp((w.x-x0)/(x1-x0||1),0,1)),8));
  for(let i=1;i<=n;i++){const u=i/n,x=lerp(x0,x1,u),w=over.find(w=>Math.abs(w.x-x)<L/n*.75+14);c.me(T*u,w?{x,z:lerp(A.lane,c.z,u),c:.56,l:.30,f:.50,b:-.30,th:.95,up:64}:{x,z:lerp(A.lane,c.z,u),c:.70,l:.44,f:i%2?.58:-.10,b:i%2?-.46:.02,th:.6},null);if(w)c.at(T*(u-.6/n),()=>{S.hooks.sound('vault',1);dust(A.p[FTB].x,A.gr(A.p[FTB].x),1,A.dep);});else c.at(T*u,()=>dust(A.p[FTF].x,A.gr(A.p[FTF].x),.7,A.dep));}
  c.gun(T*.4,{h:[.10,.30],w:.5,o:[.16,.12],t:-.1},eOut);c.gun(T*.95,{h:[.20,.10],w:.15,o:[.26,.02],t:-.05},sstep);c.at(.02,()=>{A.flair={until:S.t+T,ghost:true,next:0,from:S.t};S.hooks.sound('swoosh',1.3,{A});});return T;}
const roomBack=(A,fa)=>{const x=A.station-fa*50;return x>70&&x<W1-70&&!S.F.some(o=>o!==A&&!o.dead&&!o.gone&&!o.npc&&Math.abs(o.lane-A.lane)<40&&Math.abs(o.station-x)<60);};const W1=900;
function write(A,D,kind,res,ex2){const fa=Math.sign(D.station-A.station)||A.facing,B=[[0,'now','now']],M=[{t:0,v:A.curArm||A.guardArm()}],ev=[],c={A,D,res,fa,T0:S.t,z:A.lane,end:1,me:(t,b,e)=>B.push([t,{z:c.z,...b},null,e]),at:(t,fn)=>ev.push({t,fn}),
    gun:(t,v,e)=>{const k=typeof v==='function'?v:track(A,[[0,null,v]]).arm[0].v;M.push({t,v:k,...(e?{e}:{})});}};
  Object.assign(c,ex2||{});c.seed=Math.abs(res.seed);c.air=(t,T)=>c.at(t,()=>{A.tossed=Math.max(A.tossed||0,S.t+T);A.ghostT=S.t+T;});
  c.knock=()=>{if(D.dead||D.downed||!D.wp.gun)return;const k=track(D,[[0,'now','now'],[.07,{c:.84,l:-.18,f:.34,b:-.40},{h:[.34,-.30],w:-1.25,t:-.2},eOut],[.5,{c:.82,l:-.2,f:.34,b:-.42},{h:[.32,-.26],w:-1.2,t:-.2}],[.9,'guard','guard',sstep]]);D.action={t0:S.t,end:.9,body:k.body,arm:k.arm};};
  A.facing=fa;if(kind==='rush'){c.z=clamp(D.lane-6,DEP_MIN,DEP_MAX);c.X=clampStage(D.station-fa*64);
    // (where the man has his cover hard up against him there is no room past it: he comes up to it, and it is done over the top)
    for(const w of S.divs||[])if(divSolid(w)&&divBand(w,c.z,8)&&(D.station-w.x)*fa>0&&(c.X-w.x)*fa<w.t/2+24)c.X=w.x-fa*(w.t/2+26);
    if((c.X-A.station)*fa<0)c.X=A.station;c.run=x=>{const T=run(c,x);c.at(T+.28,()=>{A.vaults=false;});return T;};A.vaults=true;}
  const pick=Object.keys(W[kind]),L=pick.filter(k=>k!==GF.last[kind]&&(k!=='slide'||Math.abs(D.station-A.station)>170)&&(k!=='fall'||roomBack(A,fa))),q=GF.force&&W[kind][GF.force]?GF.force:(L.length?L:pick)[Math.abs(res.seed)%(L.length||pick.length)];GF.last[kind]=q;W[kind][q].do(c);GF.log={kind,q,n:W[kind][q].n,out:res.out};
  // (when somebody has gone down by it: each of them once round his finger, and down)
  if(kind!=='storm'&&kind!=='dive'&&land(res)&&res.dmg>=D.hp&&Math.abs(res.seed)%2){twirl(c,c.end-.06,0,.3,1);twirl(c,c.end-.02,1,.3,1);}
  const x1=B[B.length-1][1].x;B.push([c.end,'guard',null,sstep]);M.push({t:c.end,v:()=>A.guardArm(),e:sstep});M.sort((a,b)=>a.t-b.t);B.sort((a,b)=>a[0]-b[0]);
  // (where he stands goes with him)
  if(kind==='rush')ev.push({t:c.end-.02,fn:()=>{A.vaults=false;}});
  const X1=kind==='dive'?c.spot.x:x1,Z1=kind==='dive'?c.spot.z:c.z;if(kind==='dive'||kind==='rush')A.vaults=true;if(kind==='dive')ev.push({t:c.end-.02,fn:()=>{A.vaults=false;A.guarding=true;A.facing=c.spot.dir;}});
  // (the picture: on him while he shoots, over with the last round to whoever it is for, and back)
  {const T=c.shotT||.3,near=kind==='rush',L=kind==='dive'?[[.02,[A],350,30]]:kind==='storm'?[[.02,[A],320,40],[T+.09,null]]:near?[[c.X!==A.station&&Math.abs(c.X-A.station)>120?.12:.02,[A,D],350,0]]:kind==='split'?[[.02,[A],300,56],[T+.05,[D,c.E],380,0],[T+.58,null]]:[[.02,[A],kind==='pin'?320:290,58],[T+.07,[D],330,-20],[T+(res.dmg>=D.hp?.68:.48),null]];
    for(const[t,who,w,off]of L)ev.push({t,fn:()=>{S.gunCam=who?{who,w,off:off*fa}:null;}});ev.push({t:c.end-.04,fn:()=>{S.gunCam=null;}});}
  ev.push({t:kind==='rush'||kind==='dive'?.02:.1,fn:()=>{A.station=clampSt(A,X1,Z1);A.lane=clamp(Z1,DEP_MIN,DEP_MAX);resyncSides();}});ev.sort((a,b)=>a.t-b.t);
  return{att:{t0:S.t,end:c.end,body:track(A,B,X1).body,arm:M},events:ev,Tend:c.end+.06};}
{const ls=launchShot;launchShot=function(A,D,kind,ex){if(!gunner(A)||!KIND.includes(kind))return ls.apply(this,arguments);let more=null;const shot=E=>resolveShot(A,E,kind,0);if(kind==='dive')more={spot:spot(A,true)};
  const r=shot(D);ex.res=r;ex.shots=[r];if(kind==='split'){const E=second(A,D),r2=shot(E);ex.shots=[r,r2];more={E,res2:r2,resOf:f=>f===E?r2:r};}
  else if(kind==='storm'){const L=[[D,r],...all().filter(f=>f!==D).sort((a,b)=>Math.abs(a.station-A.station)-Math.abs(b.station-A.station)).map(f=>[f,shot(f)])];ex.shots=L.map(q=>q[1]);more={L,resOf:f=>(L.find(q=>q[0]===f)||L[0])[1]};}
  const p=write(A,D,kind,r,more);A.action=p.att;ex.plan=p;ex.dur=p.Tend;};}
// the two that are new to the game go the way of a shot
{const cm=command;command=function(i,cmd,opts){const A=S.F[i];if(cmd!=='pin'&&cmd!=='rush'&&!DU.GUNX.includes(cmd))return cm.apply(this,arguments);if(cmd==='storm'){if(DU.flow()<1)return false;DU.spend=DU.flow();storming=true;}GUN_KINDS.push(cmd);try{return cm.apply(this,arguments);}finally{GUN_KINDS.pop();storming=false;}};}
// into cover: a run at it, and down behind it
{const cm=command;command=function(i,cmd){const A=S.F[i],go=cmd==='guard'&&gunner(A)&&!A.downed&&!inCover(A)?spot(A):null,q=cm.apply(this,arguments);if(!go||q===false)return q;
  const fa=Math.sign(go.x-A.station)||A.facing,x0=A.station,z0=A.lane,T=clamp(go.d/560,.16,.5),B=[[0,'now','now']];for(let k=1;k<=2;k++)B.push([T*k/2*.8,{x:lerp(x0,go.x,k*.4),z:lerp(z0,go.z,k*.4),c:.66,l:.42*(fa===go.dir?1:-1),f:k%2?.55:-.1,b:k%2?-.45:.05,th:.6},{h:[.1,.3],w:.5,o:[.16,.12],t:-.1},null]);
  B.push([T,{x:go.x,z:go.z,c:.44,l:.1,f:.62,b:-.4,th:.2},{h:[.16,.1],w:-.9,o:[.24,.04],t:.1},eOut],[T+.3,'guard','guard',sstep]);A.station=clampSt(A,go.x,go.z);A.lane=go.z;A.facing=go.dir;const k=track(A,B,A.station);A.action={t0:S.t,end:T+.3,body:k.body,arm:k.arm};S.game.ex.dur=T+.34;after(T*.85,()=>{S.hooks.sound('vault',.6);dust(A.p[FTF].x,A.gr(A.p[FTF].x),1,A.dep);});return q;};}

// ---------- the picture while he does it ----------
// (an upright phone only, and not where motion is to be kept down: there the fight's own framing stands)
S.gunCam=null;V11.duelStart.push(()=>{S.gunCam=null;});
if(typeof updateCamera==='function'&&typeof cam==='object'){const gc=()=>{const q=S.gunCam;return q&&!S.cut&&!S.camCut&&!reduceMotion&&camNarrow()&&q.who.every(f=>f&&f.p)?q:null;};
  {const uc=updateCamera;updateCamera=function(rdt){const q=gc();if(!q)return uc.apply(this,arguments);let lo=1e9,hi=-1e9;for(const f of q.who){const x=prjX(f.p[PEL].x,f.dep);lo=Math.min(lo,x);hi=Math.max(hi,x);}const k=Math.min(1,rdt*11),w=S.arena.wide||[0,W0],tw=Math.max(q.w,hi-lo+190);cam.viewW+=(tw-cam.viewW)*k;const h=cam.viewW/2;cam.x+=(clamp((lo+hi)/2+q.off,w[0]+h,w[1]-h)-cam.x)*k;};}
  {const cb=camBand;camBand=function(){const q=gc();if(!q)return cb.apply(this,arguments);let foot=-1e9,top=1e9;for(const f of q.who){const y=prjY(f.gr(f.p[PEL].x),f.dep);foot=Math.max(foot,y+22);top=Math.min(top,y-140);}return{top,foot};};}}
const W0=900;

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
