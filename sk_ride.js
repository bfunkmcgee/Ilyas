// ===== THE RIDE BETWEEN =====
// From the Avenue's fight to the Tower Road's as one chase, with the pack leader at the head of it (asked for, 24 December 2026: before, Ilyas
// rode out of the one picture and into the other). On the Avenue the pack leader cannot be killed: cut down to nothing, or left alone with his
// men down, he breaks off (leadBreaks) and runs. The Avenue's outro: he throws up a flare and goes, Ilyas after him. The Tower Road's stage opens
// under the viaduct (S.hwy.phase 'dive', envx/env_viaduct.js): both of them coming at the camera, the leader past it, a lorry across the road
// behind him and Ilyas laying his bike down to go under it. Then the ramp, the flare over the garage, the leader's men coming off its deck and one
// of them going over Ilyas and through the parapet; and at its foot the leader beside the truck, calling for its drums. He is one of the riders
// of the fight that follows.
// Everything here moves in the game's own world; the page draws it (sk_rideui.js).

// ---------- the pack leader ----------
function leadOf(){return S.F.find(f=>f.leads)||null;}
function leadFloor(D){return!!D&&D.leads&&!D.dead&&S.arenaKey==='chase'&&!!S.story;}
// he has had enough: out of the fight (nobody's target, no turn of his own) and riding, his hands on the bars
function leadBreaks(L){if(L.broke)return;L.broke=S.t;L.hp=Math.max(1,L.hp);L.npc=true;L.camSkip=true;L.intent=null;L.guarding=false;L.counter=false;
  if(!S.warming){popup(L,'Breaks off','#ffb347',null,24);logNote(L,'Breaks off and runs');}}
{const k=kill;kill=function(D,dir){if(leadFloor(D)){D.hp=1;leadBreaks(D);return;}const r=k.apply(this,arguments);
  // the last of his men down, and he is alone
  if(S.arenaKey==='chase'&&S.story&&D.team===1&&!D.npc){const F=foes();if(F.length===1&&F[0].leads)leadBreaks(F[0]);}
  return r;};}
// he keeps his seat, whatever hits him there; and no finishing blow has anything to finish
{const kd=knockDown;knockDown=function(D){if(leadFloor(D)&&D.mount){D.posture='off';D.motor=Math.min(D.motor,.45);return;}return kd.apply(this,arguments);};}
{const fi=finisherImpact;finisherImpact=function(ex,A,D){if(D&&D.leads&&D.broke&&!D.dead)return;return fi.apply(this,arguments);};}
// broken off with the fight still on, he rides out of it up the road ahead; the Avenue's outro finds him there
V11.step.push(()=>{if(S.arenaKey!=='chase'||!S.story||S.story.step!=='fight')return;const L=leadOf();if(!L||!L.broke||!L.mount||S.t<L.broke+.5)return;
  if(!foes().length)return;const B=L.mount;L.rideFight=false;L.facing=B.fa;B.ctl='script';B.carry=1;B.vx=Math.min(620,B.vx+900*DT);if(B.x>1240){B.vx=0;}});

// ---------- the flare ----------
// A road flare struck in his fist (held) and thrown up: it climbs, slows and hangs, red, coming down slowly. The page draws it and its light.
S.flare=null;V11.duelStart.push(()=>{S.flare=null;S.dive=null;});
V11.step.push(()=>{const q=S.flare;if(!q)return;if(q.held){const p=q.held.p[HAB];q.x=p.x;q.y=p.y-6;q.dep=q.held.dep;q.vx=q.vy=0;return;}
  q.vy=Math.min(q.fall||26,q.vy+(q.vy<0?1050:60)*DT);q.x+=q.vx*DT;q.y+=q.vy*DT;q.vx*=1-DT*.8;});
// his arm up with it, off the bars (u 0 to 1), as he rides
function flareArm(f,u){const B=f.mount,g=barGrip(B,1),c=f.p[CHE],a=f.arm,up={x:c.x+f.facing*a*.16,y:c.y-a*.94};f.offBar=false;
  return{hand:{w:barGrip(B,0)},wAng:1.2,off:{w:{x:lerp(g.x,up.x,u),y:lerp(g.y,up.y,u)}},tilt:.05-.1*u};}

// ---------- the end of the Avenue ----------
// He looks back at what is left of his men, strikes the flare and throws it up, and is gone; Ilyas rolls the blade up and goes after him.
function* leadRuns(st){const K=hero(),B=K.mount,L=leadOf(),LB=L&&L.mount;
  K.rideFight=false;K.guarding=false;K.counter=false;K.facing=B.fa;
  if(!LB){yield* act(K,rollUpAction(K,S.t));stowBlade(K);return;}
  L.rideFight=false;L.facing=LB.fa;L.action=null;L.hidden=false;LB.carry=1;let u=0;L.rideArm=f=>flareArm(f,u);
  // a cut to him, close, with Ilyas coming up behind him: he looks back at what is left of his men and strikes the flare
  bikePlace(LB,648,120);LB.fa=1;LB.pitchT=0;bikePlace(B,400-SEAT_DX,96);S.scroll+=700;
  const shot=(x,w,k,band,xn,wn,bandN)=>{camTo(x,w,k);Object.assign(S.camCut,{band,xn,wn,bandN});};
  shot(618,440,0,{top:176,foot:400},668,300,{top:-40,foot:560});S.camCut.snap=true;
  const talk=(function*(){lookAt(L,-1,2.2);yield* wait(.12);S.flare={held:L,x:0,y:0,dep:L.dep,vx:0,vy:0,t0:S.t};S.hooks.sound('bolt_hit',.5);
    const t0=S.t;yield* until(()=>{u=.9*eOut(clamp((S.t-t0)/.22,0,1));return S.t>t0+.22;},.4);
    yield* wait(1.0);
    // up it goes, and the picture opens after it
    const t1=S.t;yield* until(()=>{u=lerp(.9,1,eIn(clamp((S.t-t1)/.12,0,1)));return S.t>t1+.12;},.3);
    S.flare.held=null;S.flare.vy=-1080;S.flare.vx=40;S.flare.up=S.t;S.hooks.sound('swing',1,{s:'swing_light'});shot(560,820,3.4,null,560,500,null);
    const t2=S.t;yield* until(()=>{u=1-sstep(clamp((S.t-t2)/.3,0,1));return u<=0;},.5);L.offBar=undefined;L.rideArm=null;})(),
    say=(function*(){yield* wait(.2);yield* speak('Pack leader','There’s more of us up top, elf.',{dur:1.5});})(),
    roll=(function*(){yield* act(K,rollUpAction(K,S.t));stowBlade(K);})();
  yield* all(rideTo(B,372-SEAT_DX,96,1.7,sstep),rideTo(LB,664,122,1.7,sstep),talk,say,roll);
  // and he opens it up, his front wheel off the road
  L.offBar=undefined;L.rideArm=null;S.hooks.sound('rev',1);LB.pitchT=.22;L.offstage=true;L.rideLean=.8;}
// away up the road, him first
function leadGone(){const L=leadOf(),LB=L&&L.mount;return LB?rideTo(LB,1330,LB.dep,1.05,eIn):(function*(){})();}

// ---------- under the viaduct ----------
// A bike put where it is under the viaduct: X across the road, z off from the camera, how far it lies over (roll, radians), which way it points
// off straight at us (yaw). DV is the painter's own perspective (envx/env_viaduct.js).
const DV={x:450,y:235,h:46,F:300};
function diveAim(B,X,z,o={}){const k=DV.F/Math.max(24,z),px=DV.x+X*k,py=DV.y+DV.h*k,dep=(GB-py)/PSY,x=px-dep*PSX;
  B.vx=(x-B.x)/DT;B.dep=dep;B.vk=k;B.vyaw=-Math.PI/2+(o.yaw||0);B.vroll=o.roll||0;B.fa=-1;B.spd=S.dive.V;B.carry=1;B.ctl='script';
  const f=B.rider;if(f){f.dep=f.stepDep=dep;f.facing=-1;}}
// keyed values along the dive: [[t, v, ease], ...]
function keyAt(Q,t){let i=1;while(i<Q.length-1&&t>Q[i][0])i++;const a=Q[i-1],b=Q[i],u=clamp((t-a[0])/((b[0]-a[0])||1),0,1);return lerp(a[1],b[1],(b[2]||sstep)(u));}
// (t in the game's seconds; the slide plays slow: DIVE.slow)
const DIVE={dur:3.02,
  // Ilyas: off, across, over; he comes up on the leader, lays it down, goes under and is up again and into the camera
  K:{z:[[0,860],[1.4,430,eOut],[1.95,345],[2.35,310,lin],[3.02,30,eIn]],X:[[0,-70],[.6,-96],[1.3,-40],[1.72,-64],[2.3,-30],[3.02,-4]],roll:[[0,.10],[.45,-.20],[1.0,.16],[1.6,.0],[1.8,1.24,eOut],[2.24,1.20],[2.52,-.10],[2.75,0]],lean:[[0,.62],[1.5,.7],[1.76,1.12],[2.3,1.05],[2.6,.6]]},
  // the leader: weaving, a look back, then past the camera
  L:{z:[[0,480],[.9,290],[1.35,235,lin],[1.86,28,eIn]],X:[[0,78],[.5,40],[1.0,92],[1.4,70],[1.86,60]],roll:[[0,-.12],[.4,.22],[.85,-.2],[1.3,.05],[1.86,0]]},
  // the lorry: out across the road behind him, and away under the deck as Ilyas goes through under it
  T:{in:1.48,X:[[1.48,-900],[2.05,-24,eOut],[2.6,70]],z:[[1.48,215],[1.72,240],[2.06,366,lin],[2.5,800,lin],[3.02,1500,lin]]},
  V:[[0,1450],[1.6,1400],[1.85,760],[2.2,680],[2.7,1500]],slow:[1.74,1.65]};
function* dive(){const K=hero(),KB=K.mount,L=leadOf(),LB=L&&L.mount,D=DIVE;
  S.dive={run:0,V:D.V[0][1],t:0,lorry:null};S.hwy.phase='dive';hwyShot('dive',0);S.camCut.snap=true;
  K.hidden=false;KB.hide=false;if(L){L.hidden=false;LB.hide=false;LB.light=1;L.rideLean=.7;lookAt(L,1,1.2);}
  S.hooks.sound('rev',1);const t0=S.t;let slow=false,horn=false,slid=false,up=false,past=false;
  while(true){const t=Math.min(D.dur,S.t+DT-t0),q=S.dive;q.t=t;q.V=keyAt(D.V,t);q.run+=q.V*DT;
    diveAim(KB,keyAt(D.K.X,t),keyAt(D.K.z,t),{roll:keyAt(D.K.roll,t)});K.rideLean=keyAt(D.K.lean,t);
    if(LB){if(t<1.86)diveAim(LB,keyAt(D.L.X,t),keyAt(D.L.z,t),{roll:keyAt(D.L.roll,t)});else if(!past){past=true;LB.hide=true;L.hidden=true;S.shake=Math.max(S.shake,5);}}
    if(t>D.T.in-.34&&!horn){horn=true;S.hooks.sound('horn',1,{s:'brake'});}
    if(t>D.T.in){q.lorry={X:keyAt(D.T.X,t),z:keyAt(D.T.z,t),t};}
    // down it goes: the pegs on the road, sparks off them the whole way under
    if(t>1.72&&!slid){slid=true;S.hooks.sound('crash',.8,{s:'debris_rattle'});S.shake=Math.max(S.shake,8);}
    if(t>D.slow[0]&&!slow){slow=true;S.slowT=Math.max(S.slowT,D.slow[1]);}
    if(t>1.76&&t<2.34){const s=KB.vk||1;sparks({x:KB.x-(4+simRand()*66)*s,y:GB-3},1,simRand()<.55?'#ffd27a':'#fff3cf',KB.dep);}
    if(t>2.36&&!up){up=true;S.hooks.sound('rev',1);KB.pitchT=0;}
    if(t>=D.dur)break;yield;}
  S.shake=Math.max(S.shake,9);S.hwy.flash={t0:S.t,dur:.42};K.rideLean=undefined;KB.vroll=0;if(LB)LB.vroll=0;S.dive=null;}

// ---------- the ramp ----------
// The leader down it ahead of Ilyas and on along the highway to the truck: s along the ramp from s0 to its foot over d1, then straight on west,
// to x1 in the picture by dur
function* leadRamp(LB,s0,d1,x1,dur){const t0=S.t,FT=hwyFloor(1,12),px0=FT.x+FT.dep*PSX,v=(px0-x1)/(dur-d1);LB.hide=false;LB.rider.hidden=false;
  while(true){const t=S.t+DT-t0;if(t<d1){const u=t/d1;hwyAim(LB,hwyFloor(lerp(s0,1,u*(1.16-.16*u)),lerp(-4,12,u)));}
    else{const x=Math.max(x1,px0-v*(t-d1)*1.0);hwyAim(LB,{x:x-FT.dep*PSX,dep:FT.dep,k:1,yaw:0,s:1,off:12});LB.onRoad=true;}
    if(t>=dur)break;yield;}}
// one of his men who has misjudged it: off the deck, over Ilyas's head and through the ramp's far parapet
const STRAY={from:[742,70],over:[866,206],to:[908,258],at:1.86,dur:1.06,mid:.62,up:104,slow:.95};
function* strayLeap(X){const B=X.mount,Q=STRAY,at=u=>{const m=Q.mid,a=u<m?[Q.from,Q.over,u/m]:[Q.over,Q.to,(u-m)/(1-m)];return[lerp(a[0][0],a[1][0],a[2]),lerp(a[0][1],a[1][1],a[2])];};
  yield* wait(Q.at);B.hide=false;X.hidden=false;B.spd=HWY_V;B.carry=1;(S.hwy.broke||(S.hwy.broke=[])).push(Q.from[0]);S.hooks.sound('crash',.5,{s:'debris_rattle'});S.hooks.sound('rev',.9);
  const t0=S.t;let slow=false;while(true){const u=clamp((S.t+DT-t0)/Q.dur,0,1),[px,py]=at(u),dep=(GB-py)/PSY,x=px-dep*PSX,[qx,qy]=at(Math.min(1,u+.03));
    B.vx=(x-B.x)/DT;B.dep=dep;B.vk=hwyK(dep);B.vyaw=hwyYaw((qx-px)+(qy-py)*PSX/PSY,-(qy-py)/PSY);B.vroll=lerp(0,-.5,sstep(clamp((u-.35)/.6,0,1)));B.fa=-1;B.air=Q.up*4*u*(1-u)*(u>.5?.94+.06*(1-u)*2:1)+10*u;B.pitchT=.16;X.dep=X.stepDep=dep;X.facing=-1;
    if(u>.42&&!slow){slow=true;S.slowT=Math.max(S.slowT,Q.slow);}
    if(u>=1)break;yield;}
  // through it, and up
  B.hide=true;X.hidden=true;B.air=0;const dep=B.dep,x=B.x;boom(x+10,GB-20,dep,1.5,'fuel',{spare:S.F.slice()});sparks({x,y:GB-14},16,'#ffd27a',dep);dust(x,GB,1.2,dep,'rgba(170,160,150,.6)');S.hooks.sound('bike_into_apc',1);
  S.shake=Math.max(S.shake,12);S.fires.push({x:x+6,y:GB-10,dep:dep-1,w:70,h:62,seed:77,k:.9,road:true});}

// ---------- the truck ----------
// He rides up along its bed and beats on its side with the flat of his sword, and calls for the drums
function* leadCalls(){const L=leadOf(),B=L&&L.mount,T=S.story.truck,M=S.story.drummer;if(!B||L.dead||!T)return;const a=L.arm;hwyShot('call',3.2);
  const up={hand:{sh:[.1*a,-.9*a]},wAng:-1.9,off:{sh:[.3*a,.5*a]},tilt:-.05},hit={hand:{sh:[.62*a,-.42*a]},wAng:-.35,off:{sh:[.3*a,.5*a]},tilt:.05},g=()=>rideArm(L);
  L.action={t0:S.t,end:1.2,body:[{t:0,v:()=>L.guardBody()}],arm:[{t:0,v:g},{t:.2,v:up,e:eOut},{t:.32,v:hit,e:eIn},{t:.52,v:up,e:eOut},{t:.64,v:hit,e:eIn},{t:.8,v:hit},{t:1.2,v:g,e:sstep}]};
  const clang=()=>{const q=L.p[TIP];sparks({x:q.x,y:q.y},7,'#ffd27a',L.dep+6);S.hooks.sound('thud',300,{s:'thud_metal'});};
  yield* all((function*(){yield* wait(.32);clang();yield* wait(.32);clang();if(M)lookAt(M,1,1.6);})(),(function*(){yield* wait(.2);yield* speak('Pack leader','Give him the drums!',{dur:1.2,gap:.05});})());}
// ===== THE RIDE BETWEEN END =====
