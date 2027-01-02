// ===== BALL FIGHT START =====
// The masked ball's two fights (docs/briefs/ballroom.md, scenes 8 and 10), on the game's own rules for now: they stand in for the ones that are to come (the dining
// room's, spike/duel, with guns and a partner added). What is here to stay is what they must hold to: the last guard cannot die before the empty guns, nor the last of
// the warriors before the dance; Steeliea fights by herself, goes down but never dies, and the fight is lost only if Ilyas falls; the statues are broken by what is thrown into
// them, him by the warriors or a warrior by the two of them.
// The scenes these belong to, and the stages, are sk_ball.js's.

// ---------- what they carry ----------
// Maben's Aria Duet, a matched pair (one for each hand: spike/three/ariaduet.js, from his two pictures of 31 December; painted, envx/fx_guns.js, they are the Guardian Nine); the blade every one of the
// elite guard wears; and what the two warriors were built round.
Object.assign(WEAPONS,{duet:Object.assign({},WEAPONS.pistol,{key:'duet',name:'Maben Aria Duet',short:'Aria Duet',len:16,dice:[2,6,9],gun:{kind:'pistol',acc:4,range:820,speed:3600}})});
GUARD.duet=Object.assign({},GUARD.pistol);
function armDuet(K){K.setWeapon('duet');K.holsters=true;}
// his two hands take turns, the left one first. duetAt: when the round of either went, the right's and the left's (the kick and the slide of each go by it: spike/three/duo.js).
// (what flies from the left one starts from his left hand)
{const fs=fireShot;fireShot=function(A,D,s){const two=A.weaponKey==='duet'&&s.out!=='jam',i=two?((A.duetN=(A.duetN||0)+1)%2):0;if(two){A.duetAt=A.duetAt||[-9,-9];A.duetAt[i]=S.t;}const n=S.casings.length,r=fs(A,D,s);if(i&&S.casings.length>n){const c=S.casings[S.casings.length-1];c.x=A.p[HAB].x;c.y=A.p[HAB].y-4;}return r;};}

// (one in either hand: the two arms go out side by side, the far one over the near one, and the one that has just fired is the one that kicks)
{const aa=aimArmAt;aimArmAt=function(A,T,rc){const r=aa(A,T,rc);if(A.weaponKey!=='duet'||!A.wp.gun)return r;const a=A.arm,Q=AIM.pistol,o=(A.duetN||0)%2?rc:0,h=o?0:rc;r.hand={sh:[(Q.hx-.03-h*Q.back)*a,(Q.hy+.05-h*.03)*a]};r.off={sh:[(Q.hx+.05-o*Q.back)*a,(Q.hy-.13-o*.04)*a]};return r;};}

// ---------- who may not die yet ----------
// (as Kade may not before his scenes: kadeFloor, sk_gondola.js) How low a man's strength may go for now; 0: as low as it goes
function ballDone(k){const sv=S.story;return!!(sv&&sv.pieces&&sv.pieces[k]);}
function ballFloor(D){const sv=S.story;if(!D||!sv||sv.step!=='fight'||S.cut||D.npc)return 0;
  if(sv.key==='duet'&&D.ally)return 1;if(D.team!==1)return 0;const last=S.F.filter(f=>f.team===1&&!f.dead&&!f.npc).length<=1;
  if(sv.key==='order'&&!ballDone('empty')&&last)return Math.ceil(D.maxHp*.4);
  // (nor by a blow of the blade: it leaves him on his feet and done for, and the scene at the door is the end of him)
  if(sv.key==='order'&&!ballDone('boot')&&last)return 1;
  // (nor is the other of the two put down for good in one blow while he has any strength to speak of, nor before anybody has gone through a statue)
  if(sv.key==='duet'&&!ballDone('same'))return last?Math.ceil(D.maxHp*.2):D.hp>D.maxHp*.3||!(S.ball&&S.ball.down)?Math.ceil(D.maxHp*.12):0;return 0;}
// (a warrior is too big to be all but finished by one blow, a man on his back included)
RULES.add({id:'ball.big',src:'Dozo and Domo',on:'dmg',when:x=>!!(x.D&&/^(Dozo|Domo)$/.test(x.D.name||'')&&x.r&&x.r.dmg>x.D.maxHp*.28),edit:x=>{const m=Math.round(x.D.maxHp*.28),v=m-x.r.dmg;x.r.dmg=m;return['too big to fell at a blow',v];}});
{const hold=(D,r)=>{const fl=ballFloor(D);if(r&&fl&&(r.out==='hit'||r.out==='crit')){if(D.hp-r.dmg<fl){if(r.dmg>=D.hp)r.kd=fl>1;r.dmg=Math.max(0,D.hp-fl);}if(r.tech&&r.tech.fin)r.tech={...r.tech,fin:null};}return r;};
  const ra=resolveAttack;resolveAttack=function(A,D){return hold(D,ra.apply(this,arguments));};const rs=resolveShot;resolveShot=function(A,D){return hold(D,rs.apply(this,arguments));};
  const k=kill;kill=function(D,dir){const fl=ballFloor(D);if(fl&&!D.dead){D.hp=D.team===1?fl===1?1:Math.max(fl,Math.min(D.hp,Math.round(D.hp-D.maxHp*.4))):Math.max(fl,D.hp);if(!D.downed)knockDown(D);return;}return k.apply(this,arguments);};}

// ===== SCENE 8: THE EMPTY GUNS =====
// One of them left: both guns come up, both triggers go, and there is nothing in either. They look at them, and throw them away.
setPiece({stage:'order',key:'empty',
  due(sv){const K=hero(),A=foes();return A.length===1&&K.weaponKey==='duet'&&setPieceFree(K,A[0]);},
  *run(sv){const K=hero(),G=foes()[0],T=BALLSAYS.empty,[k0,g0]=WING.at.last,mid=(k0[0]+g0[0])/2;letter(1);sv.emptyG=G;
    for(const f of [K,G]){f.guarding=false;f.counter=false;f.intent=null;}K.facing=1;G.facing=-1;
    // out from behind what they stood behind, both of them, and both guns up all the way
    const up=f=>({t0:S.t,end:30,body:[{t:0,v:f.curBody||f.guardBody()},{t:.3,v:()=>aimBody(f),e:eOut},{t:30,v:()=>aimBody(f)}],arm:[{t:0,v:f.curArm||f.guardArm()},{t:.28,v:()=>aimArmAt(f,aimPoint(f===K?G:K),0),e:eOut},{t:30,v:()=>aimArmAt(f,aimPoint(f===K?G:K),0)}]});
    K.action=up(K);G.action=up(G);wingCam(k0[0]+20,360,3,k0[0]+16,230);yield* all(goTo(K,k0[0],k0[1],120),goTo(G,g0[0],g0[1],230),(function*(){yield* wait(.8);wingCam(g0[0]+70,420,2.4,g0[0]+60,270);yield* wait(.8);wingCam(mid+26,460,2.0,mid+26,290);})());K.facing=1;G.facing=-1;yield* wait(.5);
    // and nothing in either
    S.hooks.sound('click',1);yield* wait(.16);S.hooks.sound('click',1);yield* wait(.45);wingCam(k0[0]+20,300,3,k0[0]+16,200);S.hooks.sound('click',1);yield* wait(.6);
    wingCam(g0[0]-20,300,3,g0[0]-16,200);S.hooks.sound('click',1);yield* wait(.7);
    // away with them
    wingCam(mid+26,480,2.4,mid+26,300);emptyHands(K,1);S.hooks.sound('drop_gun',1,{delay:.3});yield* wait(.35);emptyHands(G,-1);S.hooks.sound('drop_gun',1,{delay:.3});yield* wait(.5);
    yield* says([G.name,T[0][1]]);yield* drawsIt(G);yield* says(T[1]);emptyDone(sv,true);wingCam(mid+40,760,2.2,mid+34,350);yield* wait(.25);yield* wingCoverIn();yield* wait(.3);},
  skip(sv){emptyDone(sv);}});
// the blade he has had on him all along, out of its scabbard, and his other hand up behind him
function* drawsIt(G){const E={...(G.curArm||G.guardArm())};G.setWeapon('sword');const t0=S.t,t1=.34,t2=t1+.08,t3=t2+.30,end=t3+.46,len=G.wp.len-4,gB=()=>G.guardBody(),h=s=>({hand:{fn:()=>hiltAt(G,s)},wAng:scabFrame(G,'sword').ang,off:{sh:[.1*G.arm,.62*G.arm]},tilt:.06});
  G.scab='sword';G.sheath={t0:t0+t1,out:t3-t1};G.stow=true;G.action={t0,end:end+.2,body:[{t:0,v:G.curBody||gB},{t:t1,v:gB,e:sstep},{t:end+.2,v:gB}],arm:[{t:0,v:E},{t:t1,v:()=>h(0),e:sstep},{t:t2,v:()=>h(0)},{t:t3,v:()=>h(len),e:u=>u*u*(3-2*u)},{t:end,v:()=>G.guardArm(),e:eOut},{t:end+.2,v:()=>G.guardArm()}]};
  yield* wait(t1);G.stow=false;S.hooks.sound('shing',.8);yield* wait(end-t1);G.sheath=null;yield* wait(.2);}
// a gun let go of, end over end, off to one side. (his are two)
function emptyHands(f,s){if(!isGun(f))return;f.action=null;const two=f.weaponKey==='duet';if(two){const h=f.p[HAB];S.items.push(Object.assign(itemOf('duet',{x:h.x,y:h.y},{x:h.x+s*14,y:h.y-4},f.dep+8,-s),{left:true}));}dropWeapon(f,-s,false);if(f===hero()){f.holsters=false;S.story.flags.pistols=false;}f.setWeapon('fists');}
function itemOf(key,a,b,dep,dir){const mk=(q,k)=>({x:q.x,y:q.y,px:q.x-dir*(2.2+k)*1,py:q.y+2.6-k*1.6,r:2,im:.5,vx0:0,vy0:0});return{key,a:mk(a,0),b:mk(b,1),len:Math.hypot(b.x-a.x,b.y-a.y),dep:clamp(dep,DEP_MIN,DEP_MAX),stuck:false,owner:null,t0:S.t};}
// (the last of them is the best of them with a blade: he has all his strength for it)
// (keep: the cover is still to go back into the walls, in the scene's own time: wingCoverIn)
function emptyDone(sv,keep){const K=hero(),G=sv.emptyG||foes()[0],[k0,g0]=WING.at.last;ufilm(null);if(!keep)wingCoverGone();putAt(K,k0[0],k0[1],1);if(G&&!G.dead){putAt(G,g0[0],g0[1],-1);G.hp=G.maxHp=Math.max(G.maxHp,34);}emptyHands(K,1);K.holsters=false;S.story.flags.pistols=false;K.stow=false;K.setWeapon('elven');K.action=null;if(G&&!G.dead){emptyHands(G,-1);G.setWeapon('sword');G.action=null;G.guarding=false;}for(const f of [K,G])if(f){f.intent=null;f.lastAct=null;}}

// ===== THE LAST OF THEM, THROUGH THE DOOR =====
// (his, 1 January 2027: once he is beaten, he is kicked through the door, back into the ballroom.) He is done for where the last blow left him: the rapier goes out of his hand, and he
// gives ground till there is a door at his back. Ilyas puts his own blade away first. The foot goes in, the door goes with him, and the picture goes through after him: what
// comes out on the other side is the next stage's to show (bootIn, sk_ball.js).
// (askew: how far each of them is turned out of his profile, for the door is in the back wall: sk_ui.js)
const BOOT={g:[817,184],k:[759,117],a:.96};
function askew(f,b,dur){f.askew={a:askewAt(f),b,t0:S.t,dur:dur||.3};}
function gives(f,L,end){const k=FEEL.kit.track(f,[[0,'now','now'],...L]);f.action={t0:S.t,end,body:k.body,arm:k.arm};}
setPiece({stage:'order',key:'boot',
  due(sv){const K=hero(),A=foes(),G=A[0];return A.length===1&&ballDone('empty')&&G.hp<=1&&!K.downed&&!K.dead&&!K.clinch&&!G.clinch;},
  *run(sv){const K=hero(),G=foes()[0],W0=S.wing,s=Math.sign(G.p[PEL].x-K.p[PEL].x)||1;letter(1);sv.bootG=G;
    for(const f of[K,G]){f.guarding=f.counter=false;f.intent=null;f.action=null;f.broken=0;}K.facing=s;G.facing=-s;const was=G.downed;if(was)standUp(G);G.motor=1;
    // where the last blow left him: bent over it, and the rapier out of his hand
    const x0=clamp(G.station,WING.at.fight[0]-60,WING.door.x-30),b=s*-1,own=()=>{const p=G.p[PEL],q=G.p[CHE];return{x:lerp(p.x,q.x,.4)+b*6,y:lerp(p.y,q.y,.4)};};wingCam(x0+G.dep*.2+b*16,420,3,x0+G.dep*.2+b*10,236);if(was)S.camCut.snap=true;
    gives(G,[[was?.55:.22,{x:x0+s*4,c:was?.44:.70,l:.44,f:.3,b:-.42,th:.3},{h:[.3,.62],w:1.2,o:own,t:.35},eOut],[was?.95:.55,{x:x0+s*16,c:.76,l:.30,f:.34,b:-.44,th:.3},{h:[.22,.72],w:1.35,o:own,t:.30},sstep],[1.5,{x:x0+s*40,c:.80,l:.16,f:.36,b:-.40,th:.3},{h:[.04,.80],w:1.5,o:own,t:.12},sstep]],2.4);
    yield* wait(was?.95:.55);dropWeapon(G,s,false);G.setWeapon('fists');S.hooks.sound('drop_gun',.9,{delay:.28});yield* wait(.75);
    // and there is a door at his back
    const[gx,gz]=BOOT.g,[kx,kz]=BOOT.k;K.action=G.action=null;putAt(K,kx-196,kz-20,1);putAt(G,gx-30,gz-40,-1);G.facing=-1;K.build();G.build();for(const t of S.trails)if(t)t.length=0;G.askew={a:-.35,b:-.35,t0:S.t,dur:.1};wingCam(gx+18,430,0,gx+12,236);S.camCut.snap=true;
    const back=(c,l,t,w)=>[{x:gx,z:gz,c,l,f:.34,b:-.26,th:.3},{h:[.12,.84],w:w||1.4,o:own,t}];
    gives(G,[[.02,{x:gx-26,z:gz-36,c:.78,l:.24,f:.36,b:-.42,th:.3},{h:[.1,.8],w:1.4,o:own,t:.25}],[.62,...back(.78,-.02,.0),eIn],[.74,...back(.66,-.16,-.22),eOut],[1.25,...back(.58,.26,.46),sstep],[1.9,...back(.60,.22,.42),sstep],[2.5,...back(.58,.26,.48),sstep],[2.9,...back(.66,.10,-.12),sstep],[6,...back(.66,.10,-.12)]],8);askew(G,-BOOT.a,.6);
    yield* all((function*(){yield* wait(.62);S.hooks.sound('thud',260);S.shake=Math.max(S.shake,3);})(),act(K,rollUpAction(K,S.t)),(function*(){yield* wait(.45);yield* goTo(K,kx,kz,124,{direct:true});})());stowBlade(K);standEasy(K);K.facing=1;askew(K,BOOT.a,.34);yield* wait(.36);
    yield* says(BALLSAYS.boot[0],{timed:true,dur:1.0});
    // the foot, and the door with it
    standEasy(K,false);const go=S.t,hit=.40;gives(K,[[.20,{x:kx-4,z:kz,c:.82,l:-.04,f:.2,b:-.2,th:.3,kick:[.46,.30],kw:1},{h:[-.20,.52],w:1.4,o:[.34,.30],t:.06},eOut],[.30,{x:kx-6,z:kz,c:.86,l:-.10,f:.2,b:-.2,th:.3,kick:[.42,.16],kw:1},{h:[-.34,.44],w:1.4,o:[.44,.16],t:.04},sstep],[hit,{x:kx+8,z:kz+2,c:.90,l:-.34,f:.2,b:-.2,th:.3,kick:[.97,-.20],kw:1},{h:[-.56,.30],w:1.4,o:[.10,.60],t:.18},eIn],[.72,{x:kx+10,z:kz+2,c:.88,l:-.30,f:.2,b:-.2,th:.3,kick:[.97,-.16],kw:1},{h:[-.52,.34],w:1.4,o:[.14,.58],t:.16}]],1.2);
    wingCam(gx+10,380,1.6,gx+6,212);yield* until(()=>S.t>=go+hit-.005,1);
    const p=G.p[CHE];S.hooks.sound('thud',700);S.hooks.sound('crack',1);S.hooks.sound('boom',.5);S.shake=Math.max(S.shake,13);S.freeze=Math.max(S.freeze||0,.07);flash({x:p.x-8,y:p.y+24},20,'#fff1c9',G.dep);
    gives(G,[[.05,{x:gx+2,z:gz+16,c:.66,l:.42,f:.55,b:.28,th:.2,up:8},{h:[.62,.20],w:.3,o:[.66,.34],t:.40},null],[.20,{x:gx+9,z:gz+84,c:.56,l:.72,f:.92,b:.70,th:.2,up:26},{h:[.90,.06],w:0,o:[.86,.22],t:.6},null]],.6);
    const t1=S.t;W0.dr=null;W0.swing=-1;yield* until(()=>{W0.door=clamp((S.t-t1)/.07,0,1);return S.t>=t1+.20;},.6);bootDone(sv);},
  skip(sv){bootDone(sv);}});
// he is gone from here; which of the five he was goes on with the night, for the man on the ballroom's floor is the same one
function bootDone(sv){const K=hero(),G=sv.bootG||foes()[0];ufilm(null);wingCoverGone();if(G&&!G.dead){S.story.flags.booted=Math.max(1,'ABCDE'.indexOf((G.name||'').slice(-1))+1);G.askew=null;sceneKill(G,1);G.gone=true;G.hidden=true;}K.askew=null;K.action=null;stowBlade(K);standEasy(K);if(S.wing){S.wing.dr=null;S.wing.door=1;}S.fade=1;}

// ===== SCENE 10: TWO AGAINST TWO =====
// ---------- the warriors ----------
// The one with the long blade is 2.1 metres and as broad again as a man, the one with the glaive taller and lean: the body the game gives anyone by those names (over, aside: how far
// past his joints his drawing goes, his horns and his candles; bloodless: what Steeliea and Ilyas do to him in their own sequences rings and throws sparks, sk_feel.js)
{const hb=S.hooks.body;S.hooks.body=(f,b)=>{if(f&&/^(Dozo|Domo)$/.test(f.name||'')){const tall=f.name==='Domo';rebuild(b,tall?224:212,tall?1.2:1.34);f.over=88;f.aside=88;f.bloodless=true;return b;}return hb?hb(f,b):b;};}
// (what they carry is theirs alone, and made with them: spike/three/chaperone.js)
const isToy=f=>!!f&&/^(Dozo|Domo)$/.test(f.name||''),isElite=f=>!!f&&f.team===1&&/^Elite guard/.test(f.name||'');
Object.assign(ARMS_NAME,{'crew:toyblade':'Long blade','crew:toyglaive':'Glaive','crew:rapier':'Rapier'});
{const af=S.hooks.arms;S.hooks.arms=(f,k)=>isToy(f)&&(k==='sword'||k==='axe')?k==='sword'?'crew:toyblade':'crew:toyglaive':isElite(f)&&k==='sword'?'crew:rapier':af(f,k);}
// (each of the elite guard has the blade on him from the start, whatever is in his hands)
{const it=initFighter;initFighter=function(f){const r=it.apply(this,arguments);if(isElite(f)){f.scab='sword';f.scabDes='crew:rapier';}return r;};}
// They are machines: nothing of what a cut does to a man happens to them. Sparks come out of them, more as they go, and what they lie in is nothing.
// (near: whose body a place is on)
function toyAt(C){let best=null,bd=60;for(const f of S.F){if(f.gone||f.hidden)continue;for(const i of[CHE,PEL,HEAD]){const d=Math.hypot(f.p[i].x-C.x,f.p[i].y-C.y);if(d<bd){bd=d;best=f;}}}return isToy(best)?best:null;}
const dry=(D,fn)=>{if(!isToy(D))return fn();const g=S.gore;S.gore='off';try{return fn();}finally{S.gore=g;}};
{const bl=bleed;bleed=function(C,dir,n,dep,force){const f=S.gore==='off'||S.warming?null:toyAt(C);if(!f)return bl.apply(this,arguments);sparks({x:C.x,y:C.y},Math.min(12,3+Math.round(n*.4)),'#cfa8ff',dep);};
  const wf=woundFx;woundFx=function(A,D,res,C,fa,zone){if(isToy(D)&&!S.warming){sparks({x:C.x,y:C.y},Math.round(clamp(res.dmg*.45,5,16)),'#cfa8ff',D.dep);sparks({x:C.x,y:C.y},5,'#fff1c9',D.dep);}return dry(D,()=>wf.call(this,A,D,res,C,fa,zone));};
  const k=kill;kill=function(D,dir){return dry(D,()=>k.call(this,D,dir));};
  const ds=dripStep;dripStep=function(f){if(!isToy(f))return ds(f);if(f.dead||S.warming||f.hidden||f.offstage||f.hp>f.maxHp*.5)return;f.dripT-=DT;if(f.dripT>0)return;f.dripT=.5+simRand()*1.4*(f.hp/f.maxHp*2);const i=[CHE,PEL,HAF,KNF][Math.floor(simRand()*4)];sparks({x:f.p[i].x,y:f.p[i].y},3+Math.floor(simRand()*4),'#cfa8ff',f.dep);};}
// ---------- Steeliea ----------
// She is on his side and nobody's to command (isAI). She has more behind her than he has, and gets some of it back each time she is put down.
const LADY_HP=220;
// (the body she has at the dance: the cast's own heights are only for the other side, castBody, and beside him she was 204 cm and slighter)
{const hb=S.hooks.body;S.hooks.body=(f,b)=>f&&f.ally&&f.name===LADY_KEY&&typeof ELVES!=='undefined'&&ELVES[LADY_KEY]?rebuild(b,ELVES[LADY_KEY].cm,ELVES[LADY_KEY].bulk):hb?hb(f,b):b;}
function ladyJoins(x,z){const f=new Fighter(S.F.length,0,LADY_KEY,PLATE[LADY]);Object.assign(f,{seed:LADY_SEED,weaponKey:'dagger',skill:5,ally:true});f.scfg={seed:LADY_SEED,weapon:'dagger',skill:5,temper:'plain'};S.F.push(f);S.trails.push([]);
  const was=S.cfg.ally.weapon;S.cfg.ally.weapon='dagger';try{initFighter(f,[x,z],[[x,z],[620,96,1]]);}finally{S.cfg.ally.weapon=was;}f.maxHp=f.hp=LADY_HP;f.zMax=BALL.far-8;f.lane=f.dep=f.stepDep=z;f.tgt=1;standEasy(f);f.stow=true;f.build();return f;}
{const ia=isAI;isAI=function(i){const f=S.F[i];return f&&f.ally&&S.story&&S.story.key==='duet'?true:ia(i);};}
// on her feet again before anybody has to come for her: her turn begins with it, and it costs her nothing
V11.turnStart.push(i=>{const sv=S.story;if(!sv||sv.key!=='duet'||sv.step!=='fight')return;const L=S.F.find(f=>f.ally);if(!L||L.dead)return;if(L.downed&&!(L.knockUntil>S.t)){standUp(L);L.hp=Math.min(L.maxHp,L.hp+Math.round(L.maxHp*.12));L.foot=Math.max(L.foot,FOOT_RISE);S.hooks.status();}});

// ---------- the statues ----------
Object.assign(PROP,{statue:{name:'statue',brk:1e9,dz:BALL.statue.r-1,fr:.95,land:6}});
Object.assign(PRICE,{statue:9000});Object.assign(PRICE_NAME,{statue:'statue'});BILL_ORDER.push('statue');
Object.assign(PROP_SHAPE,{statue(P,x,g){P.fixed=true;const r=BALL.statue.r,h=BALL.statue.foot+BALL.statue.h,m=Infinity;P.pts=[mkPt(x-r*.7,g-h,m,4),mkPt(x+r*.7,g-h,m,4),mkPt(x-r,g-2,m,3),mkPt(x+r,g-2,m,3)];P.segs=[[0,1,4],[0,2,4],[1,3,4],[2,3,4]];}});
Object.assign(PROP_BREAK,{statue(P,piece,dir,c,cy,D){const g=P.box.b,f=BALL.statue.foot,at=(x,y)=>({x:c+x,y:g-y,px:c+x,py:g-y}),A='#b98455',B='#8f5f38';
  piece(at(-9,f+150),at(11,f+206),17,A);piece(at(-12,f+92),at(10,f+146),20,B);piece(at(-26,f+124),at(-10,f+172),9,A);piece(at(12,f+116),at(28,f+170),9,B);piece(at(-13,f+30),at(-6,f+90),14,A);piece(at(6,f+26),at(12,f+88),14,B);piece(at(-6,f+208),at(8,f+226),13,A);
  for(let i=0;i<34;i++)shard('stone',c+(simRand()-.5)*30,g-f-20-simRand()*180,D,dir,1.5);for(let i=0;i<7;i++)dust(c+(simRand()-.5)*40,g-20-i*26,1.9,D,'#d8d2c4');}});
// the four of them set up in the room: the ones already down stay down
function statuesUp(){const B=S.ball;BALL.statues.forEach((s,i)=>{const P=addProp('statue',s.x,BALL.statue.d,1,{ix:i});P.name=s.name;if(B&&B.down&&B.down[i])P.broken=true;});}
function statueNear(x,dir,far){let best=null,bd=1e9;for(const P of S.props){if(P.type!=='statue'||P.broken)continue;const d=(P.box.cx-x)*dir;if(d<(far?-20:10)||d>330)continue;if(d<bd){bd=d;best=P;}}return best;}
function statueBreak(P,dir,by){if(!P||P.broken)return;breakProp(P,dir,900);const B=S.ball;if(B){(B.down||(B.down={}))[P.ix]=S.t;}S.shake=Math.max(S.shake,16);S.freeze=Math.max(S.freeze,.07);S.slowT=Math.max(S.slowT,.7);S.hooks.sound('boom',.8);if(!S.warming)S.punch={x:prjX(P.box.cx,P.dep),t:0};S.hooks.ball('statue',P.ix);void by;}

// ---------- somebody thrown into one ----------
// A body carried to the statue along an arc of its own, turning over; the statue goes, and he falls where it stood. (S.ball.fly: {D, P, by, t0, T, ...}. The body is put where the
// arc has it after each of the world's steps, as a scene's is: f.pin)
function throwInto(D,P,by,o={}){const T=o.T||.40,dir=Math.sign(P.box.cx-D.p[PEL].x)||1,p0=D.p[PEL],x0=p0.x,y0=p0.y,d0=D.dep,x1=P.box.cx-dir*15,y1=S.arena.ground(P.box.cx,P.dep)-(o.high||104),d1=P.dep-13,B0=D.p.map(q=>[q.x-x0,q.y-y0]),t0=S.t,spin=dir*(o.spin||2.2);
  D.action=null;D.guarding=D.counter=false;D.motor=Math.min(D.motor,.08);D.zMax=BALL.statue.d;D.knockUntil=S.t+T+.9;const F=S.ball.fly={D,P,by,t0,T};
  D.pin=()=>{const u=clamp((S.t-t0)/T,0,1),x=lerp(x0,x1,u),y=lerp(y0,y1,u)-52*Math.sin(Math.PI*u),a=spin*sstep(u),c=Math.cos(a),s=Math.sin(a);D.p.forEach((q,i)=>{const[bx,by2]=B0[i];q.x=q.px=x+bx*c-by2*s;q.y=q.py=Math.min(y+bx*s+by2*c,D.gr(x)-3);});D.dep=lerp(d0,d1,u);D.vdep=0;D.station=x;
    if(u>=1){D.pin=null;S.ball.fly=null;statueBreak(P,dir,by);D.p.forEach(q=>{q.px=q.x+dir*1.2;q.py=q.y-.4;});if(o.dmg&&!D.dead){const fl=ballFloor(D);D.hp=Math.max(fl,D.hp-o.dmg);popup(D,String(o.dmg),'#ffd36b','Through the statue',30);if(D.hp<=0){D.finName='Through the statue';D.finBy=by?by.name:'';kill(D,dir);}}if(!D.dead&&!D.downed)knockDown(D);S.hooks.status();}
    return null;};void F;return T;}
// ---------- him, by them ----------
// A blow of a warrior's that would put him on his back, or a hard one with a statue behind him, sends him through it instead.
{const ra=resolveAttack;resolveAttack=function(A,D){const r=ra.apply(this,arguments),sv=S.story;if(r&&sv&&sv.key==='duet'&&sv.step==='fight'&&A.team===1&&D===hero()&&(r.out==='hit'||r.out==='crit')){const dir=Math.sign(D.station-A.station)||A.facing,P=statueNear(D.station,dir);
    if(P&&(r.kd||r.out==='crit'||r.dmg>=16)){r.thrown=P;r.kd=true;}}return r;};}
V11.step.push(()=>{const ex=S.game&&S.game.ex,r=ex&&ex.res,B=S.ball;if(!B||!r||!r.thrown||r.thrownDone||B.fly||!ex.D||ex.D.dead||!ex.D.downed)return;r.thrownDone=true;if(!r.thrown.broken){throwInto(ex.D,r.thrown,ex.A,{T:.42});S.hooks.log({type:'ball',A:ex.A,D:ex.D,st:r.thrown});ex.dur=Math.max(ex.dur||0,S.t-ex.t0+1.5);S.callouts.push({i:ex.D.idx,text:'Thrown',age:0,life:1.2,dx:0,big:true});}});
// And one of them picks him up on purpose and does it (Hurl: his plan says so over his head, as any does): when there is a whole statue near enough, no more than three times in the
// fight, and never the last of Ilyas's strength. A guard may slip it. (S.story.hurls: how many so far)
ACTIONS.hurl={name:'Hurl',cost:115};
function hurlInfo(A){const sv=S.story,K=hero();if(!sv||sv.key!=='duet'||sv.step!=='fight'||!A||A.team!==1||A.npc||A.dead||A.downed||A.clinch||K.dead||K.downed||K.clinch||S.ball.fly||(sv.hurls||0)>=3||S.game.turnNo-(sv.hurlAt??-9)<4)return null;
  if(Math.abs(K.station-A.station)>280)return null;const s=Math.sign(K.station-A.station)||A.facing,st=statueNear(K.station,s,true)||statueNear(K.station,-s,true);return st?{D:K,st,s,dir:Math.sign(st.box.cx-K.station)||s}:null;}
{const cm=command;command=function(i,cmd,opts){if(cmd!=='hurl')return cm(i,cmd,opts);const g=S.game;if(g.phase!=='input'||g.active!==i||S.opening)return false;const A=S.F[i],I=hurlInfo(A);if(!I)return cm(i,'wait',opts);const{D,st,s,dir}=I,sv=S.story,a=A.arm,slip=S.rng()<(D.guarding?.5:.2);sv.hurls=(sv.hurls||0)+1;sv.hurlAt=g.turnNo;
  g.phase='exchange';g.aiAt=null;if(!(opts&&opts.prepaid))A.ready+=actionCost(A,cmd);const ex={A,D,t0:S.t,cmd,perf:{},depth:0,dazedAtStart:false};g.ex=ex;A.covering=null;A.counter=A.guarding=false;A.intent=null;A.lastAct=cmd;beginAction(A,cmd);
  const z=D.lane,xa=clampSt(A,D.station-s*42,z);A.station=xa;A.lane=clamp(z-3,DEP_MIN,DEP_MAX);A.facing=s;
  A.action={t0:S.t,end:2.0,body:bodyKeys(A,[[0,'now'],[.42,'guard',{px:xa,pz:A.lane,lean:.34},sstep],[.62,'guard',{crouch:.62,lean:.48},eOut],[.92,'guard',{crouch:1.0,lean:-.12},eIn],[1.08,'guard',{crouch:.86,lean:.5*(dir===s?1:-.4)},eIn],[2.0,'guard',sstep]]),
    arm:[{t:0,v:A.curArm||A.guardArm()},{t:.42,v:{hand:{sh:[.86*a,.10*a]},wAng:.2,off:{sh:[.88*a,.16*a]},tilt:.05},e:eOut},{t:.62,v:{hand:{sh:[.62*a,.30*a]},wAng:.2,off:{sh:[.64*a,.34*a]},tilt:.1},e:sstep},{t:.92,v:{hand:{sh:[.30*a,-.80*a]},wAng:-.6,off:{sh:[.34*a,-.78*a]},tilt:-.2},e:eIn},{t:1.08,v:{hand:{sh:[(dir===s?.95:-.6)*a,-.1*a]},wAng:.3,off:{sh:[(dir===s?.95:-.6)*a,0]},tilt:.1},e:eIn},{t:2.0,v:()=>A.guardArm(),e:sstep}]};
  S.hooks.sound('swoosh',.8);const events=[{t:.44,fn:()=>{if(slip){ex.res.out='miss';S.callouts.push({i:D.idx,text:'Slips it',age:0,life:1.1,dx:0,big:false});D.station=clampSt(D,D.station+s*46);return;}D.action=null;D.guarding=D.counter=false;D.motor=Math.min(D.motor,.25);S.hooks.sound('thud',200);}},
    {t:1.0,fn:()=>{if(slip)return;S.hooks.sound('swoosh',2.4);const dmg=Math.min(11+Math.floor(S.rng()*8),Math.max(0,Math.round(D.hp-D.maxHp*.12)));S.callouts.push({i:D.idx,text:'Thrown',age:0,life:1.2,dx:0,big:true});throwInto(D,st,A,{T:.46,dmg,spin:2.5,high:112});S.hooks.log({type:'ball',A,D,st});}}];
  ex.res={out:'hit',dmg:0,tech:{name:'Hurl'},kind:'hurl',thrownDone:true};ex.plan={att:A.action,events,Tend:2.6,Cfn:()=>({x:D.p[CHE].x,y:D.p[CHE].y}),strikeX:xa,dash:0};ex.dur=slip?1.7:2.6;S.hooks.status();return true;};}
{const ac=aiChoice;aiChoice=function(i){const A=S.F[i];if(A&&hurlInfo(A)&&S.rng()<(S.story.hurls?.6:.95))return'hurl';return ac(i);};}
// (nobody has to help her up, and it is not offered: she is up again by herself)
{const hi=helpInfo;helpInfo=function(A){const sv=S.story;return sv&&sv.key==='duet'?null:hi(A);};}
// ---------- one of them, by the two of you ----------
// The team throw: offered when she is on the same man, near him, and one of the statues is standing behind him or beside him. She takes his legs, he takes the rest.
ACTIONS.teamthrow={name:'Team throw',cost:105};
function teamThrowInfo(A){const sv=S.story;if(!sv||sv.key!=='duet'||!A||A!==hero()||A.dead||A.downed||A.clinch)return null;const P=partnerOf(A),D=targetOf(A);if(!P||P.downed||P.clinch||!D||D.dead||D.downed||D.clinch)return null;
  if(Math.abs(P.station-D.station)>280||Math.abs(A.station-D.station)>300)return null;const dir=Math.sign(D.station-A.station)||A.facing,st=statueNear(D.station,dir,true)||statueNear(D.station,-dir,true);return st?{D,P,st,dir:Math.sign(st.box.cx-D.station)||dir}:null;}
cmdDef('Team','teamthrow',A=>!!teamThrowInfo(A));
{const sa=slotAction;slotAction=function(A,D,slot){if(slot==='team'&&!(partnerOf(A)&&helpInfo(A))&&teamThrowInfo(A))return'teamthrow';return sa(A,D,slot);};}
{const cm=command;command=function(i,cmd,opts){if(cmd!=='teamthrow')return cm(i,cmd,opts);const g=S.game;if(g.phase!=='input'||g.active!==i||S.opening)return false;const A=S.F[i],I=teamThrowInfo(A);if(!I)return false;const{D,P,st,dir}=I;
  g.phase='exchange';g.aiAt=null;if(!(opts&&opts.prepaid))A.ready+=actionCost(A,cmd);const ex={A,D,t0:S.t,cmd,perf:{},depth:0,dazedAtStart:false};g.ex=ex;A.covering=null;A.counter=A.guarding=false;A.lastAct=cmd;beginAction(A,cmd);
  const z=D.lane,xa=clampSt(A,D.station-dir*44,z),xp=clampSt(P,D.station-dir*20,z+18),t1=.34,t2=.78,t3=1.0,a=A.arm,q=P.arm;A.station=xa;A.lane=clamp(z-4,DEP_MIN,DEP_MAX);P.station=xp;P.lane=clamp(z+22,DEP_MIN,DEP_MAX);A.facing=P.facing=dir;D.facing=-dir;
  A.action={t0:S.t,end:1.9,body:bodyKeys(A,[[0,'now'],[t1,'guard',{px:xa,pz:A.lane},sstep],[t2,'guard',{crouch:.7,lean:.3},sstep],[t3,'guard',{crouch:.9,lean:.55},eIn],[1.9,'guard',sstep]]),arm:[{t:0,v:A.curArm||A.guardArm()},{t:t1,v:{hand:{sh:[.7*a,.1*a]},wAng:.2,off:{sh:[.72*a,.2*a]},tilt:.05},e:eOut},{t:t2,v:{hand:{sh:[.4*a,.2*a]},wAng:.2,off:{sh:[.42*a,.3*a]},tilt:.05},e:sstep},{t:t3,v:{hand:{sh:[.9*a,-.5*a]},wAng:-.5,off:{sh:[.92*a,-.4*a]},tilt:-.1},e:eIn},{t:1.9,v:()=>A.guardArm(),e:sstep}]};
  P.action={t0:S.t,end:1.9,body:bodyKeys(P,[[0,'now'],[t1,'guard',{px:xp,pz:P.lane},sstep],[t2,'guard',{crouch:.55,lean:.5},sstep],[t3,'guard',{crouch:.92,lean:.2},eIn],[1.9,'guard',sstep]]),arm:[{t:0,v:P.curArm||P.guardArm()},{t:t1,v:{hand:{sh:[.6*q,.5*q]},wAng:1,off:{sh:[.62*q,.55*q]},tilt:.1},e:eOut},{t:t2,v:{hand:{sh:[.5*q,.6*q]},wAng:1,off:{sh:[.52*q,.62*q]},tilt:.1},e:sstep},{t:t3,v:{hand:{sh:[.8*q,-.4*q]},wAng:0,off:{sh:[.8*q,-.3*q]},tilt:-.1},e:eIn},{t:1.9,v:()=>P.guardArm(),e:sstep}]};
  S.callouts.push({i:A.idx,text:'Together',age:0,life:1.2,dx:-dir*18,big:true});S.hooks.sound('swoosh',1);
  const events=[{t:t2,fn:()=>{D.action=null;D.motor=Math.min(D.motor,.2);}},{t:t3-.03,fn:()=>{S.hooks.sound('swoosh',2.4);throwInto(D,st,A,{T:.44,dmg:34+Math.floor(S.rng()*9),spin:2.6,high:118});}}];
  ex.res={out:'hit',dmg:0,tech:{name:'Team throw'},kind:'teamthrow'};ex.plan={att:A.action,events,Tend:2.5,Cfn:()=>({x:D.p[CHE].x,y:D.p[CHE].y}),strikeX:xa,dash:0};ex.dur=2.5;S.hooks.log({type:'ball',A,P,D,st});S.hooks.status();return true;};}
// (on auto he takes it when it is offered, more often than not)
{const ac=aiChoice;aiChoice=function(i){const A=S.F[i];if(A&&A===hero()&&teamThrowInfo(A)&&S.rng()<.55)return'teamthrow';return ac(i);};}
// each of them stays on his own side of the statues once he is up again
V11.turnStart.push(()=>{const sv=S.story;if(!sv||sv.key!=='duet'||sv.step!=='fight')return;for(const f of S.F)if(!f.npc&&!f.dead&&!f.downed)f.zMax=BALL.fight.zMax;});

// ---------- the last of them ----------
// One left, and no more than a third of him: the music, and the same steps (sameSteps, sk_ball.js). It is asked before every turn, so if the other is already that low when the first
// falls, it is at once.
setPiece({stage:'duet',key:'same',
  due(sv){const A=foes(),K=hero(),L=S.F.find(f=>f.ally);return A.length===1&&A[0].hp<=A[0].maxHp/3&&!K.dead&&!K.clinch&&!!L&&!L.dead&&!A[0].clinch;},
  run(sv){return sameSteps(sv);},skip(sv){sameDone(sv);}});
// ===== BALL FIGHT END =====
