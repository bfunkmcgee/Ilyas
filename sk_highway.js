// ===== THE TOWER ROAD (since V101) =====
// After the Avenue's riders go down, the road takes him out of the old city onto the Tower Road, the raised highway to the tower
// district (asked for in V101). It is the Avenue's second half: a stage of its own with no card, part of the Avenue's chapter
// (STAGES: 'highway', part 'chase', so the chapters do not list it and the banner and the saves give the Avenue's name).
// The ramp: he comes down off the interchange on a ramp that bends toward the camera, far and small at its top, close and whole at
// its foot, and the picture turns with it: the bikes on the ramp are drawn smaller with their distance and turned the way they head,
// their fronts to the camera as they come at it (B.vk, B.vyaw: the page reads them; since V102). The Avenue's pack leader is ahead of
// him on it (since V129: sk_ride.js, with what comes before the ramp), and three more of Hallowell's riders come off the top deck of a
// parking garage beside it, through its rail and across onto the ramp behind him. At the foot the ramp
// joins the highway and the road straightens out: he rides west now, to the left of the picture, the road going by under the riders
// the other way (S.scrollV under 0). Ahead of them a truck: in its open bed a man heaves fuel drums off a stack and throws them down
// the road at him, between the turns of the fight (a scene of its own), and each goes up where it rolls to. Two of the riders down,
// the family's helicopter comes in over the road with the man in white in its door at a Veskar beam-lance: its first shot
// cuts down the riders left, its sight rests on Kael while its cells come back, and its second goes up the truck through its drums.
// The family wants the job done, not the man doing it stopped. The road is clear, and on he goes to the checkpoint.
// Everything here moves in the game's own world: the ramp is a curve on the floor (where its middle runs in the picture), the bikes
// go along it, the jumpers' bikes fly (B.air: their height over the line they fly along), the drums are thrown (S.drums), the blasts
// are the story's own (boom). The page draws them (sk_highwayui.js, envx/env_highway.js, envx/veh_truck.js).
storyArena('highway',{label:'Highway',name:'The Tower Road',ground:()=>GB,wall:null,far:236,scroll:true,minX:130,maxX:790});
const HWY_V=1050;                 // the road's speed past the riders, units a second: the avenue's, heading west
// The ramp's middle in the picture (x, and y as drawn on the floor's line): down from the interchange high on the right, toward the
// camera, and round at its foot into the highway's lanes heading west. A point of it is turned into the floor's x and depth
// (hwyFloor), so whatever is on it is drawn where it is and sorted by its distance. Its foot is in the middle of the highway's two far
// lanes (depth 171, y 341.75, heading west: since V110, asked for, its two lanes run on as the highway's third and fourth, the
// highway east of it two lanes behind a barrier with the drop beyond, envx/env_highway.js; from V107 its foot was on the lane line
// at 114 and its lanes the second and third, so its outer edge swept on across the highway's lanes east of it; before that 104)
const RAMP=[[820,-40],[905,220],[905,341.75],[610,341.75]];
// where on it Kael starts: just short of its top, under the flyover (its fascia hides him; since V111, asked for: he started on the
// ramp's top in front of the flyover and was drawn across its face, as though riding over it)
const HWY_S0=-.004;
function hwyBez(s){const u=1-s,a=u*u*u,b=3*u*u*s,c=3*u*s*s,d=s*s*s,P=RAMP;
  return{X:a*P[0][0]+b*P[1][0]+c*P[2][0]+d*P[3][0],Y:a*P[0][1]+b*P[1][1]+c*P[2][1]+d*P[3][1],
    tx:3*u*u*(P[1][0]-P[0][0])+6*u*s*(P[2][0]-P[1][0])+3*s*s*(P[3][0]-P[2][0]),ty:3*u*u*(P[1][1]-P[0][1])+6*u*s*(P[2][1]-P[1][1])+3*s*s*(P[3][1]-P[2][1])};}
// the size a thing is drawn at for its distance: whole on the highway's own lanes (out to its median, depth 236), down to a third far
// up the ramp
const HWY_FAR=236;
function hwyK(dep){return clamp(1-(dep-HWY_FAR)/540,.34,1);}
// a point of the ramp on the floor: s along it, off across it (+ to the rider's right as he comes down it), the across shrunk with the
// distance; and which way the ramp heads there, as the looks turn a figure (yaw: 0 his profile heading west, the way the riders face,
// -π/2 his front to the camera, -π heading east)
function hwyFloor(s,off){const P=hwyBez(s),L=Math.hypot(P.tx,P.ty)||1,nx=-P.ty/L,ny=P.tx/L,k0=hwyK((GB-P.Y)/PSY),X=P.X+nx*off*k0,Y=P.Y+ny*off*k0*.62,dep=(GB-Y)/PSY;
  return{x:X-dep*PSX,dep,k:hwyK(dep),yaw:hwyYaw(P.tx+P.ty*PSX/PSY,-P.ty/PSY),s,off};}
// the yaw of a heading on the floor: dx across it (+ east) and dd in depth (+ away from the camera)
function hwyYaw(dx,dd){return Math.atan2(-dx,-dd)-Math.PI/2;}
// The parking garage on the far side of the ramp: its top deck's edge, as far off as the ramp's top (y in the picture), and each of
// the three riders on it (four until V129): the picture's x where he goes through its rail, when (seconds into the ride down), where on the ramp he
// comes down (s along it, off across it), and how far down it he has come when Kael reaches its foot
const GARAGE={y:70,run:.5,back:34,jump:[[632,1.1,.10,20,.80],[688,1.5,.16,-20,.72],[584,1.9,.06,4,.62]]};
GARAGE.dep=(GB-GARAGE.y)/PSY;
// which of those each rider takes (the leader, none): the one whose place in the fight is ahead of Kael jumps first and so is furthest
// down the ramp when he reaches its foot, the two who fall in behind him last
const JUMP_OF=[null,1,2,0];
const hwyJump=f=>GARAGE.jump[JUMP_OF[f.idx-1]];
// the truck: where it settles ahead of the riders (its tail's x, in the far lane) and how high its bed stands
const TRUCK={x:400,dep:200,bed:70,len:430};
// the helicopter's place over the road while the man in white works (its x, its height, its depth: beyond the median)
const HWY_HELI={x:700,y:86,dep:262};

// ---------- the ramp's bikes ----------
// Driven along the ramp a bike goes where the ramp puts it (vehStep moves it at B.vx and carries its rider: B.carry), at the road's
// pace (B.spd, for the engine's note); the page draws it at its distance and its heading (vk, vyaw).
// (where on the ramp it is, and how fast its depth goes: the merge carries each bike on from there at its own pace)
function hwyAim(B,F){B.vx=(F.x-B.x)/DT;B.vz=(F.dep-B.dep)/DT;B.dep=F.dep;B.vk=F.k;B.vyaw=F.yaw;B.fa=-1;B.spd=HWY_V;B.carry=1;B.ctl='script';B.rampS=F.s;B.rampOff=F.off;turnLean(B,F.yaw,.16);
  const f=B.rider;if(f){f.dep=f.stepDep=B.dep;f.facing=-1;}}
function* hwyRide(B,s0,s1,dur,off,ease){const t0=S.t,E=ease||lin;
  while(true){const u=clamp((S.t+DT-t0)/dur,0,1);hwyAim(B,hwyFloor(lerp(s0,s1,E(u)),typeof off==='function'?off(u):off));if(u>=1)break;yield;}}
// off the deck: the run at the rail out of the deck's dark (GARAGE.run seconds), then a leap through it across the gap onto the ramp,
// the front up through the rail and level for the landing
function* hwyLeap(B,J,left){const [X0,,s1,o1]=J,dur=.95,F1=hwyFloor(s1,o1),z0=GARAGE.dep,x0=X0-z0*PSX,up=58,f0=B.rider,
    yRun=hwyYaw(26,-GARAGE.back),yLeap=hwyYaw(F1.x-x0,F1.dep-z0);
  B.hide=false;B.ctl='script';B.spd=HWY_V*.6;B.carry=1;if(f0)f0.hidden=false;S.hooks.sound('rev',.7);
  {const t1=S.t,zb=z0+GARAGE.back;while(true){const u=clamp((S.t+DT-t1)/GARAGE.run,0,1),e=u*u,z=lerp(zb,z0,e);
    B.vx=(lerp(x0-26,x0,e)-B.x)/DT;B.dep=z;B.vk=hwyK(z);B.vyaw=yRun;B.fa=-1;B.pitchT=u>.75?.22:0;if(f0){f0.dep=f0.stepDep=z;f0.facing=-1;}if(u>=1)break;yield;}}
  const r=left?(J[4]-s1)/left:0,Fr=hwyFloor(s1+.01,o1),mx=r?(Fr.x-F1.x)/.01*r:(F1.x-x0)/dur,mz=r?(Fr.dep-F1.dep)/.01*r:(F1.dep-z0)/dur,her=(a,b,m,n,u)=>{const u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*a+(u3-2*u2+u)*dur*m+(3*u2-2*u3)*b+(u3-u2)*dur*n;};
  const t0=S.t;B.spd=HWY_V*.8;if(S.hwy)(S.hwy.broke||(S.hwy.broke=[])).push(X0);
  S.hooks.sound('crash',.45,{s:'debris_rattle'});
  sparks({x:x0-10,y:GB-6},10,'#ffd27a',z0);dust(x0,GB,.7,z0,'rgba(150,140,130,.5)');
  while(true){const u=clamp((S.t+DT-t0)/dur,0,1),z=her(z0,F1.dep,-2*GARAGE.back/GARAGE.run,mz,u);
    B.vx=(her(x0,F1.x,52/GARAGE.run,mx,u)-B.x)/DT;B.dep=z;B.air=up*4*u*(1-u);B.vk=hwyK(z);B.vyaw=u<.3?lerp(yRun,yLeap,sstep(u/.3)):lerp(yLeap,F1.yaw,sstep((u-.3)/.7));B.fa=-1;B.pitchT=u<.3?.24:u<.75?.06:-.03;
    const f=B.rider;if(f){f.dep=f.stepDep=z;f.facing=-1;}
    if(u>=1)break;yield;}
  // down on the ramp: the springs bottom out, sparks off the frame, and on
  B.air=0;B.pitchT=0;B.jolt=1;landed(B,1);wobble(B,.07,17,5);sparks({x:B.x,y:GB-6},12,'#ffd27a',B.dep);dust(B.x,GB,.9,B.dep,'rgba(150,140,130,.5)');
  S.hooks.sound('thud',260,{s:'thud_metal'});}
// every step, after the bikes have moved: a bike in the air rides its height over the floor, and its rider goes up and down with it;
// on the ramp the wheels turn at the road's pace, though the bike only creeps down the picture
V11.step.push(()=>{if(S.arenaKey!=='highway')return;for(const B of S.veh){if(B.kind!=='bike')continue;
  if(B.jolt>0)B.jolt=Math.max(0,B.jolt-DT*3.2);
  // (onto the straight: up out of what is left of its lean)
  if(B.level){tiltTo(B,0,.14);if(Math.abs(B.vroll)<.002&&!B.wob){tiltOff(B);B.level=false;}}
  const gy=S.arena.ground(B.x,B.dep)-(B.air||0)-bounceAir(B),dy=B.gyH==null?0:gy-B.gyH;B.gy=gy;B.gyH=gy;
  if(dy&&B.rider&&B.ctl==='script'){const f=B.rider;for(const q of f.p){q.y+=dy;q.py+=dy;}if(f.scarf)for(const q of f.scarf){q.y+=dy;q.py+=dy;}}
  if(B.ctl==='script'&&B.spd&&!(S.scrollV<0))B.wheel+=B.spd*B.fa*DT/BIKE.R;}});

// ---------- the truck ----------
// A flatbed with a cab, running ahead of the riders at their pace (T.vx: how it moves in the picture), drums stacked in its bed and a
// man among them who throws them. Shot through its drums it goes up: it burns, slews off toward the median and falls away behind.
function truckNew(o){const T=Object.assign({kind:'truck',x:TRUCK.x,dep:TRUCK.dep,fa:-1,gy:GB,bed:TRUCK.bed,drums:9,lamp:1,wreck:0,burn:0,jolt:0,vx:0,vdep:0,wheel:0,roll:0,ctl:'run'},o||{});
  S.veh.push(T);return T;}
// the bed's floor (where the thrower stands) and its ends in the game's x: the tail toward the riders, the cab ahead
function truckBed(T){return{x0:T.x-262,x1:T.x-8,y:T.gy-T.bed};}
// the truck moved along the road, the man in its bed with it
function truckShift(T,dx){T.x+=dx;for(const f of S.F)if(f.onTruck===T&&!f.offTruck){f.station+=dx;for(const q of f.p){q.x+=dx;q.px+=dx;}
    // (and where his feet are set down, or he runs after them)
    for(const s of f.steps||[])for(const q of new Set([s.plant,s.from,s.to]))if(q)q.x+=dx;if(f.lastPelTX!=null)f.lastPelTX+=dx;}}
V11.step.push(()=>{for(let i=S.veh.length-1;i>=0;i--){const T=S.veh[i];if(T.kind!=='truck')continue;
  T.wheel+=(S.scrollV<0?HWY_V:0)*T.fa*DT/26;if(T.jolt>0)T.jolt=Math.max(0,T.jolt-DT*1.6);
  // a wreck: the road takes its speed (it goes away behind, to the right), slewing toward the median as it goes
  if(T.ctl==='wreck'){const u=S.t-T.wreckT;T.vx=Math.min(T.vx+DT*560,860);T.vdep=Math.max(0,50-u*28);T.roll=Math.min(.1,T.roll+DT*.07);}
  if(T.vx)truckShift(T,T.vx*DT);T.dep+=T.vdep*DT;T.gy=S.arena.ground(T.x,T.dep);
  if(T.ctl==='wreck'&&T.x>W+700)S.veh.splice(i,1);}});
// the man in the bed stands on it, wherever the truck goes
{const gr=Fighter.prototype.gr;Fighter.prototype.gr=function(x){const T=this.onTruck;if(T&&!this.offTruck){const B=truckBed(T);if(x>=B.x0-8&&x<=B.x1+8)return B.y;}return gr.call(this,x);};}
// the truck in the picture, sliding to where it runs (the riders closing on it)
function* truckTo(T,x,dur,ease){const x0=T.x,t0=S.t,E=ease||sstep;while(true){const u=clamp((S.t+DT-t0)/dur,0,1);T.vx=(lerp(x0,x,E(u))-T.x)/DT;if(u>=1)break;yield;}T.vx=0;}

// ---------- the drums ----------
// A drum heaved off the stack and thrown down the road: it tumbles through the air, comes down with a bounce, and the road carries it
// back toward the riders as it rolls until it goes up (o.after: how long after it lands). Where that is the game's dice settled as it
// left his hands: on Kael, close by him, or clear. Its blast is the story's own, and what it leaves burning goes by with the road.
const DRUM={r:15,h:38};           // its radius and its length, world units (the page draws the same)
S.drums=[];
V11.duelStart.push(()=>{S.drums=[];});
function throwDrum(M,T,dur,after){const h={x:(M.p[HAF].x+M.p[HAB].x)/2,y:Math.min(M.p[HAF].y,M.p[HAB].y)-6},g=G*.9,vx=(T.x-h.x)/dur,vdep=(T.dep-M.dep)/dur,vy=(T.y-h.y)/dur-.5*g*dur;
  const d={x:h.x,y:h.y,dep:M.dep,vx,vy,vdep,ang:0,spin:-7-simRand()*4,t0:S.t,after,landed:0,goAt:1e9,boom:null,size:.9,bounced:false};S.drums.push(d);return d;}
V11.step.push(()=>{if(!S.drums.length)return;if(S.arenaKey!=='highway'){S.drums=[];return;}const sv=S.scrollV||0;
  for(let i=S.drums.length-1;i>=0;i--){const o=S.drums[i];o.vy+=G*.9*DT;o.x+=o.vx*DT;o.y+=o.vy*DT;o.dep+=o.vdep*DT;o.ang+=o.spin*DT;const g=S.arena.ground(o.x,o.dep)-DRUM.r;
    if(o.y>=g){o.y=g;
      if(!o.landed){o.landed=S.t;o.goAt=S.t+o.after;S.hooks.sound('thud',300,{s:'thud_metal'});dust(o.x,g+DRUM.r,.8,o.dep,'rgba(140,130,120,.5)');}
      if(o.vy>140&&!o.bounced){o.vy*=-.28;o.bounced=true;}else o.vy=0;
      // rolling: it loses its own pace against the road, and the road takes it the way it goes
      o.vx+=(-sv*.82-o.vx)*Math.min(1,DT*3.4);o.vdep*=1-DT*4;o.spin=o.vx/DRUM.r;}
    if(S.t>=o.goAt){S.drums.splice(i,1);o.boom=boom(o.x,o.y-8,o.dep,o.size,'fuel',{spare:S.F.filter(f=>f.mount||f.npc)});
      S.fires.push({x:o.x,y:S.arena.ground(o.x,o.dep),dep:o.dep-2,w:64,h:44,seed:(o.t0*97|0)%997,k:.7,road:true});}}});
// a blast on the road falls behind the riders as its fire spends the drum's own pace (slowly at first, then at the road's), and a
// fire on the road goes by with it; a fire on the truck goes where the truck goes
V11.step.push(()=>{if(S.arenaKey!=='highway')return;const dx=S.scrollV<0?-S.scrollV*DT:0;
  for(const b of S.booms)b.x+=dx*clamp((S.t-b.t0-.25)/.9,.12,1);
  for(let i=S.fires.length-1;i>=0;i--){const F=S.fires[i];if(F.truck){F.x+=F.truck.vx*DT;F.dep+=F.truck.vdep*DT;}else if(F.road)F.x+=dx;if(F.x>W+700)S.fires.splice(i,1);}});

// ---------- the lance in the door ----------
// The family's helicopter, its door open and a Sunfall in the doorway (the lore's: Veskar's beam-lance, made against armour, Overdrive, "a
// two-shot conscience": Veil_lore VII.4.3), the man in white upright behind it with one hand on it. It hangs in a gold ring off the door's
// front jamb and is fed from the helicopter's own cells, so each of its two shots drains them: their light sinks, the machine dips, and the
// lance's leaves stand open and glow while it lets its heat out (H.drain, H.heat, 1 to 0). It turns on its pivot in the picture (H.gunAng: its
// heading as drawn, 0 to the right, down positive). hwyGun gives its pivot, muzzle and handle as points of the game's world at its depth (a
// little nearer than him). S.lance is its light: mode 'sight' (a thread that shows where it is laid) or 'fire', and where it ends (to). It was
// a machine gun on a pintle until this; the checkpoint's carrier, the scene after, has one of those.
const HWY_GUN={piv:[47,108],len:104,grip:25,dep:6,rest:2.2};
S.lance=null;V11.duelStart.push(()=>{S.lance=null;});
function hwyGun(H){const L=heliLook(),dz=H.dep-HWY_GUN.dep,pv=L&&L.at?L.at(H,HWY_GUN.piv[0],HWY_GUN.piv[1]):{x:H.x,y:H.gy-H.y-HWY_GUN.piv[1]};
  const a=H.gunAng??HWY_GUN.rest,c=Math.cos(a),s=Math.sin(a),k=(H.recoil||0)*3;
  return{dep:dz,piv:pv,ang:a,muzzle:{x:pv.x+c*(HWY_GUN.len-k),y:pv.y+s*(HWY_GUN.len-k)},grip:{x:pv.x-c*(HWY_GUN.grip+k),y:pv.y-s*(HWY_GUN.grip+k)}};}
// the heading in the picture from the gun's pivot to a point at another depth
function hwyAimAng(H,T){const G0=hwyGun(H);return Math.atan2(prjY(T.y,T.dep)-prjY(G0.piv.y,G0.dep),prjX(T.x,T.dep)-prjX(G0.piv.x,G0.dep));}
V11.step.push(()=>{for(const H of S.veh){if(H.kind!=='heli'||H.gunAng==null)continue;H.gunAng+=((H.gunAngT??H.gunAng)-H.gunAng)*Math.min(1,DT*10);
  if(H.recoil>0)H.recoil=Math.max(0,H.recoil-DT*5);if(H.drain>0)H.drain=Math.max(0,H.drain-DT/LANCE.refill);if(H.heat>0)H.heat=Math.max(0,H.heat-DT/LANCE.cool);}
  // what it has burned into the road goes by with the road, and cools
  const L=S.lance;if(L&&L.scar.length){const dx=S.scrollV<0?-S.scrollV*DT:0;for(const q of L.scar)if(!q.off)q.x+=dx;L.scar=L.scar.filter(q=>S.t-q.t0<LANCE.scar);}});
// how long its cells take to come back, its leaves to cool, and the line it burns to go dark
const LANCE={refill:2.6,cool:3.6,scar:1.1};
function lanceOn(H){return S.lance=S.lance&&S.lance.H===H?S.lance:{H,mode:null,to:null,t0:S.t,scar:[]};}
// laid on a point: the gun swings onto it (at once: it is firing and must point where its light goes)
function lanceLay(H,T,now){const L=lanceOn(H);L.to={x:T.x,y:T.y,dep:T.dep};H.gunAngT=hwyAimAng(H,T);if(now)H.gunAng=H.gunAngT;}
// along a run of points ({x,y,dep,t}, t from 0 to 1) over dur seconds, as its sight or its fire; o.at(u, T) for what it does as it goes by; a
// point marked skip is where its light is out until the next one
function* lanceRun(H,mode,Q,dur,o={}){const L=lanceOn(H),t0=S.t;L.mode=mode;L.t0=S.t;if(mode==='fire'){H.recoil=1;H.drain=1;H.heat=1;S.shake=Math.max(S.shake,6);S.hooks.sound('bolt');}
  while(true){const u=clamp((S.t+DT-t0)/dur,0,1),e=(o.ease||lin)(u);let i=1;while(i<Q.length-1&&Q[i].t<e)i++;const A=Q[i-1],B=Q[i],w=clamp((e-A.t)/((B.t-A.t)||1),0,1),T={x:lerp(A.x,B.x,w),y:lerp(A.y,B.y,w),dep:lerp(A.dep,B.dep,w)};
    lanceLay(H,T,mode==='fire');L.dark=!!A.skip;if(mode==='fire'){H.drain=1;H.heat=1;if(!A.skip){const g=S.arena.ground(T.x,T.dep);if(!o.off)L.scar.push({x:T.x,y:Math.max(T.y,g-2),dep:T.dep,t0:S.t,cut:!!(L.last&&L.last.skip)});
        if(simRand()<.6)sparks({x:T.x,y:T.y},2,simRand()<.5?'#c9fbf3':'#ffd98a',T.dep);}L.last=A;}
    if(o.at)o.at(e,T);if(u>=1)break;yield;}
  if(mode==='fire'){L.mode=null;L.t1=S.t;}}
// the man in white at the lance: upright, one hand on its handle, the other behind his back
function hwyGunArm(M){const H=M.inHeli;if(!H||!H.gunOn)return null;const Gn=hwyGun(H),a=M.arm,toW=p=>({x:prjX(p.x,Gn.dep)-M.dep*PSX,y:prjY(p.y,Gn.dep)+M.dep*PSY});
  return{hand:{w:toW(Gn.grip)},wAng:1.2,off:{sh:[-.34*a,.58*a]},tilt:.04};}

// ---------- the stage ----------
STAGES.splice(stageIx('chase')+1,0,{key:'highway',num:'',title:'',part:'chase',sub:'',arena:'highway',next:'roadblock',cardDur:0,scrollV:0,
  // (the first is the Avenue's own pack leader, and his men up on the garage)
  foes:[{name:'Pack leader',human:true,ward:'bikers',arms:'street',seed:5103,weapon:'sword',skill:2,temper:'brute',hp:48,color:'#d9774e'},
        {name:'Leaper',human:true,ward:'bikers',arms:'street',seed:5347,weapon:'dagger',skill:2,temper:'rusher',hp:40,color:'#7fa8c8'},
        {name:'Lowrider',human:true,ward:'bikers',arms:'street',seed:5389,weapon:'sword',skill:1,temper:'plain',hp:38,color:'#c86a8a'},
        {name:'Spoke',human:true,ward:'bikers',arms:'street',seed:5431,weapon:'club',skill:1,temper:'rusher',hp:36,color:'#9fb86a'}],
  // heading west: the leader up ahead by the truck, two come up behind him on the right, and one goes by him on the near side
  spawn:[[470,96],[300,134,-1],[668,58,1],[704,140,1],[196,60,-1]],
  setup(st){const K=hero(),sv=S.story;S.hwy={persp:true,phase:'ramp'};S.fade=S.whip?0:1;
    sv.kills=0;sv.heliDone=false;sv.heli=null;sv.turnN=0;sv.drumAt=2;sv.drumN=0;
    // Kael at the top of the ramp, small in the distance, still under the flyover (HWY_S0)
    const KB=bikeNew({x:600,dep:300,fa:-1,holster:'rifle',light:1,run:1});sv.bike=KB;
    K.station=KB.x-SEAT_DX;K.lane=K.dep=K.stepDep=KB.dep;K.facing=-1;K.build();mount(K,KB,0);stowBlade(K);
    {const F=hwyFloor(HWY_S0,-6);bikePlace(KB,F.x,F.dep);KB.vk=F.k;KB.vyaw=F.yaw;}
    // the leader, out ahead of him; and his three still up on the garage's top deck, behind its rail
    {const f=S.F[1],sp=st.spawn[1];f.leads=true;f.homeX=sp[0];f.homeZ=sp[1];const B=bikeNew({x:600,dep:300,fa:-1,style:'street',paint:'red',light:1,run:1});f.station=B.x-SEAT_DX;f.lane=f.dep=f.stepDep=B.dep;f.facing=-1;f.build();mount(f,B,0);f.offstage=true;}
    for(const f of S.F)if(f.team===1&&!f.leads){const J=hwyJump(f),sp=st.spawn[f.idx];f.homeX=sp[0];f.homeZ=sp[1];
      const B=bikeNew({x:J[0]-GARAGE.dep*PSX-26,dep:GARAGE.dep+GARAGE.back,fa:-1,style:'street',paint:f.idx%2?'red':'black',light:1,run:1,hide:true});
      B.vk=hwyK(B.dep);B.vyaw=hwyYaw(26,-GARAGE.back);f.station=B.x-SEAT_DX;f.lane=f.dep=f.stepDep=B.dep;f.facing=-1;f.build();mount(f,B,0);f.offstage=true;f.hidden=true;}
    // one more, who will not land it (an extra: he is not in the fight)
    {const X=storyExtra('Rider',{ward:'bikers',arms:'street',seed:5483,x:STRAY.from[0]-GARAGE.dep*PSX,dep:GARAGE.dep,facing:-1,weapon:'fists',color:'#a0805a'});const B=bikeNew({x:STRAY.from[0]-GARAGE.dep*PSX,dep:GARAGE.dep,fa:-1,style:'street',paint:'red',light:1,run:1,hide:true});
      X.camSkip=true;X.offstage=true;X.hidden=true;X.station=B.x-SEAT_DX;X.lane=X.dep=X.stepDep=B.dep;X.build();mount(X,B,0);sv.stray=X;}
    // the truck on the highway ahead, out of the picture for now, its thrower in the bed among the drums
    const T=truckNew({x:-520});sv.truck=T;const Bd=truckBed(T);
    const M=storyExtra('Drum man',{ward:'bikers',arms:'street',seed:5419,x:Bd.x1-18,dep:T.dep-8,facing:1,weapon:'fists',color:'#a0805a'});
    M.onTruck=T;M.camSkip=true;M.offstage=true;M.zMax=T.dep;standEasy(M);M.station=Bd.x1-18;M.lane=M.dep=M.stepDep=T.dep-8;M.facing=1;M.build();sv.drummer=M;
    // and the man in white, out of sight until the family's helicopter comes for the truck
    const Wm=storyExtra(WHITE,{ward:null,seed:9901,x:W+900,dep:HWY_HELI.dep-2,facing:-1,weapon:'fists',color:'#f2ece0'});
    Wm.hench=false;Wm.camSkip=true;Wm.offstage=true;Wm.hidden=true;Wm.zMax=HWY_HELI.dep+8;standEasy(Wm);Wm.lane=Wm.dep=Wm.stepDep=HWY_HELI.dep-2;Wm.build();
    sv.white=Wm;hwyHands();},
  *intro(st){const K=hero(),KB=K.mount,fs=S.F.filter(f=>f.team===1&&!f.npc),L=leadOf(),men=fs.filter(f=>f!==L),X=S.story.stray;
    letter(1);
    // in under the viaduct after the leader (sk_ride.js), from the Avenue's whip (S.whip, since V111) or from black when the chapter starts here
    {const w=S.whip;if(w)yield* all(dive(),(function*(){const t0=S.t,a0=w.amt,m0=w.mix;while(true){const t=S.t+DT-t0;w.amt=a0*Math.pow(1-clamp(t/.34,0,1),2);w.mix=m0*(1-clamp(t/.16,0,1));if(t>=.34){if(S.whip===w)S.whip=null;return;}yield;}})());
      else yield* all(dive(),(function*(){yield* until(()=>{S.fade=Math.max(0,S.fade-DT*2.6);return S.fade<=0;},.6);})());}
    // the bend and the leap off the garage, as the page can show them: filmed in the round (skyRide; spike/three/leap.js), or painted, down the ramp (paintRide). Either
    // takes as long, on dice of its own, and hwyStand leaves everyone as the other would have: so it is one fight that follows, however it was seen
    SimDice.sub=RIDE_DICE=mulberry32(5101);
    yield* (skyFilms()?skyRide:paintRide)(st,fs,L,men,X);
    hwyStand(st);rideDice();
    // (the last of the film gives way to the page: the straight, and the road's own shot)
    yield* all(filmHome({x:450,w:900,xn:450,wn:520},{sit:SKY.sit},SKY.home),(function*(){yield* wait(.10);S.hooks.sound('rev',1);})());S.story.sky=null;S.slowR=null;
    // the truck ahead: they close on it, and the leader is there first, beating on its side for the drums
    lookAt(K,-1,1.6);yield* all(leadCalls(),truckTo(S.story.truck,TRUCK.x,1.2,eOut),tuckUp(K,.1,.9));},
  introSkip(st){ufilm(null);rideDice();if(S.story)S.story.sky=null;S.dive=null;S.flare=null;if(S.hwy)S.hwy.flash=null;S.slowR=null;V11.rideCam=null;S.loose=null;S.fires=[];for(const f of S.F)if(f.mount){f.mount.level=false;tiltOff(f.mount);if(f.team===1){f.rideArm=null;f.offBar=undefined;f.rideLean=undefined;f.action=null;}}hero().rideLean=undefined;hero().rideArm=null;hwyRoad(st);S.scroll=Math.min(S.scroll,-3000);const T=S.story.truck;if(T){truckShift(T,TRUCK.x-T.x);T.vx=0;}S.fade=0;S.whip=null;},
  *outro(st){const K=hero(),B=K.mount;
    // the helicopter has not come yet (the last of them went down together): it comes now, for the truck
    if(!S.story.heliDone)yield* hwyHeli(true);
    letter(1);hwyShot('road',1);
    K.rideFight=false;K.guarding=false;K.counter=false;K.facing=B.fa;B.ctl='script';B.vx=0;
    yield* act(K,rollUpAction(K,S.t));stowBlade(K);
    // a look up the road after the helicopter going away over the city, and on west toward the tower district
    lookAt(K,-1,1.3);yield* wait(1);
    S.hooks.sound('rev',1);B.pitchT=.16;K.offstage=true;
    yield* rideTo(B,-320,B.dep,1.5,eIn);B.pitchT=0;
    yield* wait(.25);},
  outroSkip(st){}});
STAGES[stageIx('chase')].next='highway';
// ---------- the bend and the leap, filmed in the round ----------
// Asked for on 31 December 2026: "make the curved highway road 3d as well as the parking ramp the riders jump off from and use a cinematic camera to show Ilyas coming
// around the curve and then follow the riders as they ramp from the parking garage onto the roadway". The shots (UFILM's, spike/three/leap.js), each with when it comes and
// how long it is, in seconds of the game's from S.story.sky; over: when in `climb` the first of the three goes off the ramp's end; dodge: when in `stray` the last of
// them is over Ilyas's head; home: the last shot, out onto the straight and back to the page's view, sit of it the page coming up through it.
const SKY={shots:[['high',0,2.2],['sweep',2.2,2.65],['lean',4.85,1.55],['climb',6.4,4.40],['stray',10.8,1.117],['round',11.917,.06]],end:11.977,over:1.45,dodge:.70,home:1.24,sit:.45};
// (round: he is into the wall, and time all but stops while the lens goes round them; swap: when, in seconds as they are lived, it is through the fire and on the straight. The
// rest of it is S.slowR's (sk_ride.js): it takes over from the slow time he went over Ilyas's head in, so it starts part of the way down)
const ROUND={k:.02,a:.30,h:1.95,b:2.4,t:.177,swap:2.05};
const skyFilms=()=>typeof THREED!=='undefined'&&!!THREED.reel&&THREED.on&&!THREED.err&&!THREED.lost&&!S.classicLook;
function* skyRide(st,fs,L,men,X){const K=hero();
  // everyone is in his saddle where the fight will have him; the film works out where on the bend and the garage he is
  hwyRoad(st);S.scroll=Math.min(S.scroll||0,-3000);for(const f of [K,...fs])if(f.mount){seated(f);f.mount.light=1;}
  if(X&&X.mount){bikePlace(X.mount,W+500,120);X.mount.fa=-1;seated(X);X.mount.light=1;}
  const F0=S.flare;S.flare={held:null,x:0,y:-400,dep:440,vx:0,vy:0,fall:0,t0:S.t,sky:true};void F0;
  const t0=S.story.sky=S.t,at=a=>until(()=>S.t>=t0+a-1e-4,a+.5),shot=n=>SKY.shots.find(s=>s[0]===n)[1];
  const reel=(function*(){for(const [n,a,d] of SKY.shots){yield* at(a);ufilm(n,d);}yield* at(SKY.end);})();
  // how each of them sits: Ilyas down over the tank for the bend, the men low up the ramp, off their seats in the air and driven down into them as they land
  const lean=(function*(){while(S.t<t0+SKY.end){const a=S.t-t0,c=a-shot('climb')-SKY.over;tuck(K,a<shot('stray')?.90:lerp(.90,.98,sstep(clamp((a-shot('stray')-SKY.dodge+.3)/.2,0,1))));if(L)L.rideLean=lerp(.18,.8,sstep(clamp((a-shot('lean')+.2)/.4,0,1)));
      men.forEach((f,i)=>{const t=c-[0,.23,.50][i];f.rideLean=t<0?lerp(.62,.80,sstep(clamp(t+1,0,1))):lerp(lerp(.80,.30,sstep(clamp(t/.4,0,1))),lerp(.86,.60,sstep(clamp((t-1.95)/.5,0,1))),sstep(clamp((t-1.62)/.2,0,1)));});yield;}
    for(const f of men)f.rideLean=undefined;if(L)L.rideLean=undefined;})();
  const fly=(function*(){if(!X||!X.mount)return;const B=X.mount;yield* at(shot('stray'));let g=0;
    X.rideArm=f=>{const a=f.arm,A=barGrip(B,0),C=barGrip(B,1),c=f.p[CHE],w=Math.sin(S.t*17)*.16,h={x:c.x-f.facing*.30*a,y:c.y-(.84+w*.4)*a},o={x:c.x+f.facing*(.46+w)*a,y:c.y-(.70-w*.5)*a};f.offBar=g>0?false:undefined;
      return{hand:{w:{x:lerp(A.x,h.x,g),y:lerp(A.y,h.y,g)}},wAng:1.2,off:{w:{x:lerp(C.x,o.x,g),y:lerp(C.y,o.y,g)}},tilt:.05-.35*g};};
    while(S.t<t0+SKY.end){g=sstep(clamp((S.t-t0-shot('stray')-SKY.dodge+.22)/.22,0,1));X.rideLean=lerp(.60,-.10,g);yield;}X.rideArm=null;X.hidden=true;B.hide=true;})();
  // slow time over the gap, and again as the last of them goes over Ilyas's head
  const slow=(function*(){yield* at(shot('climb')+SKY.over+.66);slowEase(.30,.20,1.15,.40);yield* at(shot('stray')+SKY.dodge-.20);slowEase(.38,.10,9,.30);yield* at(shot('round'));if(reduceMotion)S.slowR=null;else S.slowR={...ROUND,t0:ROUND.t,round:true};})();
  const heard=(function*(){const H=S.hooks.sound;H('rev',.8);yield* at(shot('sweep')+PASSBY);H('rev',1);yield* at(shot('lean')+.75);H('rev',.7);yield* at(shot('climb')+.1);H('rev',1);
    yield* at(shot('climb')+SKY.over);H('crash',.8,{s:'debris_rattle'});H('rev',.9);S.shake=Math.max(S.shake,4);for(const [i,d] of [0,.23,.50].entries()){yield* at(shot('climb')+SKY.over+d+1.70);H('thud',260,{s:'thud_metal'});if(i===2)S.shake=Math.max(S.shake,6);}
    yield* at(shot('stray')+SKY.dodge-.3);H('rev',1);yield* at(shot('stray')+SKY.dodge+.36);H('crash',1,{s:'bike_into_apc'});S.shake=Math.max(S.shake,10);})();
  yield* all(reel,lean,fly,slow,heard);}
const PASSBY=1.9;
// the same without the 3D: the painted ramp (since V101), out from under the flyover and down it with his three coming off the garage behind him, and onto the highway. It
// is over in half the time the film takes, so the rest of it is road, gone by at three times the pace
function* paintRide(st,fs,L,men,X){const K=hero(),KB=K.mount,t0=S.t;
  // and out from under it at the top of the ramp, the flare he threw up still over the garage
  S.hwy.phase='ramp';{const F=hwyFloor(HWY_S0,-6);bikePlace(KB,F.x,F.dep);KB.vk=F.k;KB.vyaw=F.yaw;}
  S.flare={held:null,x:676-440*PSX,y:GB-1000+440*PSY-30,dep:440,vx:-6,vy:20,fall:20,t0:S.t-3,sky:true};S.flare.y=440*PSY-52;
  hwyShot('top',0);S.camCut.snap=true;
  S.hooks.sound('rev',.8);
  // down the ramp toward the camera, out from under the flyover, the lanes streaming under him; the picture comes down with him
  const ride=hwyRide(KB,HWY_S0,1,4.4,u=>-6+4*u,u=>u*u*(1.55-.55*u));
  const cam=(function*(){const T=HWY_SHOTS.top,M=HWY_SHOTS.mid;yield* wait(1.25);
    yield* hwyGlide('mid',0,1.15,{x:e=>lerp(T.x,hwyRideX(M.x,0),e),xn:e=>lerp(T.n.x,hwyRideX(M.n.x,1),e)});
    yield* hwyGlide('foot',0,2.0+DT,{x:()=>hwyRideX(M.x,0),xn:()=>hwyRideX(M.n.x,1)});})();
  // his three come off the garage's top deck one after another, through its rail and across onto the ramp behind him, and ride on
  // down it at an even pace (they slowed to a stop on it as he reached its foot until V110)
  const jumps=men.map(f=>(function*(){const j=JUMP_OF[f.idx-1],J=GARAGE.jump[j];yield* wait(J[1]-GARAGE.run);
    yield* hwyLeap(f.mount,J,4.4-J[1]-.95);
    yield* hwyRide(f.mount,J[2],J[4],4.4-J[1]-.95,u=>lerp(J[3],[18,-14,22][j],u),lin);})());
  // (and he goes down over the tank for the bend)
  const duck=tuckDown(K,4.4);
  yield* all(ride,cam,...jumps,...(L&&L.mount?[leadRamp(L.mount,.13,2.7,20,4.4)]:[]),...(X?[strayLeap(X)]:[]),duck);
  // the ramp's foot: onto the highway's far lanes, the camera taking up the road's pace with them and gliding to the road's framing as it does (all of it one move since V110)
  yield* hwyMerge(st,fs);S.flare=null;
  const left=t0+SKY.end-S.t,q={k:3.4,a:.5,b:.6,t:0};q.h=Math.max(0,(left-(q.a+q.b)*(1+(q.k-1)/2))/q.k);S.slowR=q;const l0=K.rideLean??.48,t1=S.t;
  yield* until(()=>{tuck(K,lerp(l0,.98,sstep(clamp((S.t-t1)/1.2,0,1))));return S.t>=t0+SKY.end-1e-4;},left+.5);S.slowR=null;}
// everyone where the fight will have him and as he sits there, whatever brought him: the road under them, the ramp, the flare and the last of them behind
function hwyStand(st){const K=hero(),X=S.story.stray,all=[K,...S.F.filter(f=>f.team===1&&!f.npc)].filter(f=>f.mount);S.flare=null;S.loose=null;hwyRoad(st);S.scroll=-9000;
  for(const f of all){const B=f.mount;tiltOff(B);B.pitchT=B.pitch=B.pv=0;B.light=1;f.rideArm=null;f.offBar=undefined;f.rideLean=undefined;f.action=null;}
  tuck(K,.98);for(const f of all)seated(f);if(X){X.rideArm=null;X.offBar=undefined;X.rideLean=undefined;X.hidden=true;const B=X.mount;if(B){tiltOff(B);B.pitchT=B.pitch=B.pv=0;B.air=0;B.vk=1;B.vyaw=0;B.fa=-1;B.hide=true;bikePlace(B,W+500,120);seated(X);}}}
// (the dice lent to the ride, SimDice.sub: given back as it ends, is skipped or is left)
let RIDE_DICE=null;function rideDice(){if(RIDE_DICE&&SimDice.sub===RIDE_DICE)SimDice.sub=null;RIDE_DICE=null;}V11.duelStart.push(rideDice);
// a new fight's ground: whatever the last stage left of the highway is not this one's
V11.duelStart.push(()=>{S.hwy=null;});
// the fight's start sets every fighter's own guard: the two who are not in it keep theirs (the man in the bed standing among his drums,
// the man in white at his lance)
function hwyHands(){const sv=S.story;if(!sv||sv.key!=='highway')return;
  if(sv.drummer&&!sv.drummer.dead)standEasy(sv.drummer);
  // (the fight's start puts everyone inside the stage's edges, f.offstage off: held there, the man in white was left hanging in the sky as his
  // helicopter flew off out of the picture)
  const M=sv.white;if(M&&!M.dead){M.offstage=true;standEasy(M);M.guardArm=()=>hwyGunArm(M)||easyArm(M);M.guardBody=()=>{const b=easyBody(M);return M.inHeli&&M.inHeli.gunOn?{...b,crouch:.985,lean:.03}:b;};}}
{const sf=storyFight;storyFight=function(l){sf(l);hwyHands();};}

// ---------- the camera ----------
// the scene's shots: where the camera looks and how wide, and the band of the picture it keeps between the bars; on a narrow screen
// (n) its own, an upright phone having the height to keep the ramp's whole bend in view at once
const HWY_SHOTS={dive:{x:450,w:760,band:{top:20,foot:440},n:{x:450,w:330,top:-150,foot:540}},
  top:{x:650,w:900,band:{top:-104,foot:296},n:{x:752,w:440,top:-100,foot:470}},
  mid:{x:690,w:890,band:{top:32,foot:432},n:{x:768,w:330,top:-20,foot:440}},
  // (in close on the leader as he calls for the drums)
  call:{x:360,w:680,band:{top:150,foot:460},n:{x:372,w:360,top:40,foot:520}},
  foot:{x:560,w:900,band:{top:96,foot:496},n:{x:600,w:460,top:40,foot:520}},
  road:{x:450,w:900,band:null,n:{x:450,w:520}},
  drum:{x:420,w:820,band:null,n:{x:400,w:440,top:150,foot:500}},
  heli:{x:560,w:900,band:{top:-80,foot:320},n:{x:560,w:620,top:-150,foot:470}},
  guns:{x:520,w:900,band:{top:-2,foot:398},n:{x:505,w:650,top:-120,foot:485}}};
function hwyShot(k,rate,o){const C=HWY_SHOTS[k],x=o&&o.x!=null?o.x:C.x;camTo(x,C.w,rate);const c=S.camCut;if(C.band)c.band={...C.band};
  c.xn=o&&o.xn!=null?o.xn:C.n.x;c.wn=C.n.w;if(C.n.top!=null)c.bandN={top:C.n.top,foot:C.n.foot};}
// A glide from the shot the camera is on to another (k) over dur seconds: where it looks, how wide and how fast it follows going
// across from the one to the other (a rate of 0 snaps to it all the way), and the picture's band tilting with them (C.from, C.blend:
// sk_pitui.js); the camera follows the shot as it moves, as it follows any (since V110: the ramp's shots each cut to their band, the
// picture lurching down after the bikes). Where (x, xn) may be given as functions of how far it has come (e, and u before its easing),
// for a glide that rides with someone.
// Down the ramp the camera holds where the shot has it until Kael comes out of the bend, then rides with him, its centre a little
// ahead of him (off, - is west of him, the way he goes; offN on a narrow screen), going over from the one to the other smoothly (the
// nearer of the two, rounded over r); x is where the shot holds, n the narrow screen's, q his place in the picture (if not given, where
// this step takes him: his ride has set his pace for it). The shots that use it snap to it (their rate 0), its own smoothness the camera's.
const HWY_RIDE={off:-50,offN:-10,r:70};
function hwyRideX(x,n,q){const B=hero()&&hero().mount;if(q==null)q=B?B.x+(B.vx||0)*DT+B.dep*PSX:x;const b=q+(n?HWY_RIDE.offN:HWY_RIDE.off);return(x+b-Math.hypot(x-b,HWY_RIDE.r))/2;}
function* hwyGlide(k,rate,dur,o){const Cf=S.camCut?{...S.camCut}:null;hwyShot(k,rate);const Cm=S.camCut,T={x:Cm.x,w:Cm.w,xn:Cm.xn,wn:Cm.wn},t0=S.t;
  if(!Cf)return;Cm.from={band:Cf.band,bandN:Cf.bandN};const k0=Cf.k;
  while(S.camCut===Cm){const u=clamp((S.t+DT-t0)/dur,0,1),e=sstep(u);
    Cm.x=o&&o.x?o.x(e,u):lerp(Cf.x,T.x,e);Cm.xn=o&&o.xn?o.xn(e,u):lerp(Cf.xn??Cf.x,T.xn,e);Cm.w=lerp(Cf.w,T.w,e);Cm.wn=lerp(Cf.wn??Cf.w,T.wn,e);
    Cm.k=k0&&rate?lerp(k0,rate,e):rate;Cm.blend=e;if(u>=1){delete Cm.from;delete Cm.blend;return;}yield;}}
// ---------- the ramp's foot ----------
// One move off the ramp onto the road (since V110, asked for: the bikes came almost to a stop at its foot before the road took up its
// pace, those still on the bend cut straight across it to their places, and the camera turned to the road's framing only after).
// As Kael comes off the ramp's foot the camera starts to ride with him: his own pace goes up from what he comes off the bend at to the
// highway's (wK), while in the picture he comes on to his place in the fight without a check (his x easing from his pace off the bend
// to still, over T1), and the road's pace in the picture (S.scrollV) is what is left of his own over that: it comes up from nothing,
// with him. The ramp goes away behind with the road (S.scroll), and the others ride on down the rest of it as it goes and along the
// lanes to theirs: each one's way is down the ramp from where it is to its foot, then an S along the lanes to the place in the world
// that will be its place in the picture once the road is at its pace (that place less the road gone by meanwhile, offD); how far
// along it each is goes as a cubic in time from its own pace at the start to the road's at the end. The camera: the foot's shot
// glides into the road's over the same time (hwyGlide), riding with Kael as it goes, so that he comes to his place in the picture as
// it comes to its own, not across it and back.
const HWY_MERGE=1.55;
function* hwyMerge(st,fs){const K=hero(),KB=K.mount,D=HWY_MERGE,V=HWY_V,t0=S.t,S0=S.scroll||0;S.hwy.phase='merge';
  // Kael: from where he comes off the foot to his place, his pace in the picture going from his own to nothing
  const kx0=KB.x,kz0=KB.dep,kx1=st.spawn[0][0]+SEAT_DX,kz1=st.spawn[0][1],v0=Math.max(80,-(KB.vx||0)),dx=kx1-kx0;
  let p=2,T1=dx<-2?-dx*(p+1)/v0:.5;
  if(T1>D-.2){T1=D-.2;p=clamp(v0*T1/-dx-1,.6,2);}else if(T1<.5)T1=.5;
  const xK=t=>{const u=clamp(t/T1,0,1);return kx0+dx*(1-Math.pow(1-u,p+1));},
    vxK=t=>{const u=clamp(t/T1,0,1);return u>=1?0:dx*(p+1)/T1*Math.pow(1-u,p);},
    wK=t=>v0+(V-v0)*sstep(clamp(t/D,0,1)),cAt=t=>t>=D?V:Math.max(0,wK(t)+vxK(t)),zK=t=>lerp(kz0,kz1,sstep(clamp(t/D,0,1)));
  // (how far the road goes by over the merge, frame by frame as the step takes it)
  let offD=0;for(let t=DT;t<D+DT*.5;t+=DT)offD+=cAt(Math.min(t,D))*DT;
  // the camera: the road's shot glides in riding with him (his place in the picture, kp), its way off him going over from the foot's
  // to the road's as he comes to his place (by how far he has come, so that it stops as he does), and what is left of its holding
  // back from riding with him round the bend (dev) let go of over the glide
  const kp=t=>xK(t)+zK(t)*PSX,kp0=kp(0),kpE=kp(D),Rd=HWY_SHOTS.road,M=HWY_SHOTS.mid,O=HWY_RIDE,span=kp0-kpE,gone=(q,e)=>span>10?sstep(clamp((kp0-q)/span,0,1)):e;
  const camX=(x,n,x1,e,u)=>{const q=kp(u*D),o=n?O.offN:O.off,dev=q+o-hwyRideX(x,n,q);return q+lerp(o,x1-kpE,gone(q,e))-dev*(1-e);};
  const cg=hwyGlide('road',0,D,{x:(e,u)=>camX(M.x,0,Rd.x,e,u),xn:(e,u)=>camX(M.n.x,1,Rd.n.x,e,u)});
  // the others: down the rest of the ramp, then the S along the lanes; the lengths along it
  const R=fs.map(f=>{const B=f.mount,x1=f.homeX+SEAT_DX,z1=f.homeZ,s0=B.rampS??1,o=B.rampOff??0,pts=B.onRoad?[{x:B.x,z:B.dep,k:1,yaw:0}]:[];
    const n1=Math.max(1,Math.ceil((1-s0)*40));if(!B.onRoad)for(let i=0;i<=n1;i++){const F=hwyFloor(lerp(s0,1,i/n1),o);pts.push({x:F.x,z:F.dep,k:F.k,yaw:F.yaw});}
    const A=pts[pts.length-1],xt=x1-offD,h=Math.max(20,(A.x-xt)/3);
    for(let i=1;i<=30;i++){const u=i/30,v=1-u,b0=v*v*v,b1=3*v*v*u,b2=3*v*u*u,b3=u*u*u;
      pts.push({x:b0*A.x+b1*(A.x-h)+b2*(xt+h)+b3*xt,z:(b0+b1)*A.z+(b2+b3)*z1,k:1,yaw:null});}
    let L=0;pts[0].l=0;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];L+=Math.hypot(b.x-a.x,b.z-a.z);b.l=L;if(b.yaw==null)b.yaw=hwyYaw(b.x-a.x,b.z-a.z);}
    return{B,pts,L,v0:Math.hypot(B.vx||0,B.vz||0),x1,z1,lMax:0};});
  const lAt=(r,t)=>{const u=clamp(t/D,0,1),u2=u*u,u3=u2*u;return(u3-2*u2+u)*D*r.v0+(-2*u3+3*u2)*r.L+(u3-u2)*D*V;},
    at=(r,l)=>{const P=r.pts;let i=1;while(i<P.length-1&&P[i].l<l)i++;const a=P[i-1],b=P[i],w=clamp((l-a.l)/((b.l-a.l)||1),0,1);
      return{x:lerp(a.x,b.x,w),z:lerp(a.z,b.z,w),k:lerp(a.k,b.k,w),yaw:lerp(a.yaw??b.yaw,b.yaw,w)};};
  const put=(B,x,z,k,yaw)=>{B.vx=(x-B.x)/DT;B.dep=z;B.vk=k;B.vyaw=yaw;B.spd=V;B.fa=-1;B.carry=1;B.ctl='script';turnLean(B,yaw,.18);const f=B.rider;if(f){f.dep=f.stepDep=z;}};
  while(true){const t=S.t+DT-t0,u=clamp(t/D,0,1),c=cAt(Math.min(t,D));S.scrollV=-c;cg.next();
    // (how far the road will have gone by once this step has taken it)
    const off=S0-(S.scroll+S.scrollV*DT);
    if(u>=1)put(KB,kx1,kz1,1,0);else put(KB,xK(t),zK(t),1,hwyYaw(vxK(t)-c,(zK(t+DT)-zK(t))/DT));
    for(const r of R){if(u>=1){put(r.B,r.x1,r.z1,1,0);continue;}r.lMax=Math.max(r.lMax,lAt(r,t));const P=at(r,r.lMax);put(r.B,P.x+off,P.z,P.k,P.yaw);}
    if(u>=1)break;yield;}
  hwyRoad(st);}
// on the straight: everyone where the fight starts, the ramp behind them, the road at the highway's speed
function hwyRoad(st){const K=hero(),fs=S.F.filter(f=>f.team===1&&!f.npc);S.hwy.phase='road';S.hwy.persp=false;S.scrollV=-HWY_V;
  const put=(f,x,z)=>{const B=f.mount;if(!B)return;B.hide=false;B.air=0;B.vk=1;B.vyaw=0;B.yaw0=null;B.level=true;B.onRoad=false;B.fa=-1;B.carry=0;B.spd=0;bikePlace(B,x,z);f.hidden=false;f.offstage=false;f.look=null;f.facing=-1;};
  put(K,st.spawn[0][0]+SEAT_DX,st.spawn[0][1]);for(const f of fs)put(f,f.homeX+SEAT_DX,f.homeZ);}

// ---------- between the turns: the drums, and the helicopter ----------
// A turn of the fight starts only when the road allows it: when a drum is due (every few turns, by the dice) the man in the truck
// throws it first, a scene of its own; once two of the riders are down the helicopter comes in first. Each scene ends where the turn
// would have started, and the turn goes to whoever's it is then.
{const stt=startTurn;startTurn=function(i){const sv=S.story;
  if(!sv||sv.key!=='highway'||sv.step!=='fight'||S.cut||!S.F[0]||S.F[0].dead||!foes().length){stt(i);return;}
  sv.turnN=(sv.turnN||0)+1;
  const back=()=>{if(!S.story||S.story.step!=='fight')return;if(hero().dead){endFight(false);return;}if(!foes().length){storyCleared();return;}letter(0);camFree();stt(nextActor());};
  if(!sv.heliDone&&sv.kills>=2){cutStart('highway:heli',hwyHeli(false),{then:back});return;}
  const T=sv.truck,M=sv.drummer;
  if(sv.turnN>=sv.drumAt&&T&&T.ctl==='run'&&T.drums>0&&M&&!M.dead){sv.drumAt=sv.turnN+3+(S.rng()<.5?1:0);cutStart('highway:drum',hwyDrum(),{then:back});return;}
  stt(i);};}
// a rider down on the highway counts toward the helicopter's coming
V11.kill.push(D=>{const sv=S.story;if(sv&&sv.key==='highway'&&D.team===1&&!D.npc)sv.kills=(sv.kills||0)+1;});
// A drum: the man in the bed heaves one off the stack onto his shoulder, swings it back and throws it down the road at Kael; it comes
// down ahead of him and the road brings it to him or past him. Where it goes up the dice said as it left his hands: on him (a heavy
// blow), close by (a lighter one) or clear (nothing). He keeps his seat; the other riders are left out of its blast.
function* hwyDrum(){const sv=S.story,K=hero(),KB=K.mount,T=sv.truck,M=sv.drummer,a=M.arm;sv.drumN=(sv.drumN||0)+1;
  hwyShot('drum',2.6,{x:clamp((M.station+K.station)/2+20,300,560),xn:clamp((M.station+K.station)/2,260,600)});
  T.drums=Math.max(0,T.drums-1);M.hold='drum';M.facing=1;
  const low={hand:{sh:[.36*a,.66*a]},wAng:1.4,off:{sh:[.16*a,.7*a]},tilt:.15},up={hand:{sh:[.1*a,-.4*a]},wAng:1.1,off:{sh:[-.14*a,-.36*a]},tilt:.05},
    back={hand:{sh:[-.24*a,-.5*a]},wAng:.9,off:{sh:[-.4*a,-.38*a]},tilt:-.1},out={hand:{sh:[.6*a,-.18*a]},wAng:.2,off:{sh:[.5*a,-.04*a]},tilt:.15};
  M.action={t0:S.t,end:1.25,body:[{t:0,v:()=>({...easyBody(M),crouch:.8,lean:.42})},{t:.32,v:()=>({...easyBody(M),crouch:.95,lean:-.05}),e:eOut},{t:.64,v:()=>({...easyBody(M),crouch:.92,lean:-.22})},
      {t:.84,v:()=>({...easyBody(M),crouch:.86,lean:.4}),e:eIn},{t:1.25,v:()=>easyBody(M),e:sstep}],
    arm:[{t:0,v:low},{t:.32,v:up,e:eOut},{t:.64,v:back,e:sstep},{t:.82,v:out,e:eIn},{t:1.25,v:()=>easyArm(M),e:sstep}]};
  S.hooks.sound('thud',160,{s:'thud_metal'});
  yield* wait(.82);
  // where it goes up: on him, close by, or clear (the game's dice), and so where it is thrown to come down
  const r=S.rng(),hit=r<.36,near=!hit&&r<.66,dmg=hit?12+Math.floor(S.rng()*9):near?5+Math.floor(S.rng()*5):0;
  const side=S.rng()<.5?-1:1,at=hit?KB.x-6:near?KB.x+side*(70+S.rng()*30):KB.x+(side<0?-230:250),dz=hit?0:(S.rng()-.5)*50;
  const tgt={x:at-82,y:S.arena.ground(KB.x,KB.dep)-DRUM.r,dep:clamp(KB.dep+dz,DEP_MIN,DEP_MAX)};
  const d=throwDrum(M,tgt,.62,.3);M.hold=null;S.hooks.sound('swing',2.4,{s:'swing_heavy'});
  yield* until(()=>!S.drums.includes(d),2.4);
  if(S.drums.includes(d)){d.goAt=S.t;yield;}
  // the blast on him: he keeps his seat, and it costs him what the dice said
  if(dmg){K.hp=Math.max(0,K.hp-dmg);popup(K,String(dmg),'#ffffff',hit?'Caught in the blast':'Scorched',26);logNote(K,hit?'Caught in the blast':'Scorched by the blast','−'+dmg);
    K.posture='off';K.motor=Math.min(K.motor,hit?.4:.7);if(K.hp<=0)kill(K,1);}
  else{popup(K,'Clear','#9fd6ff','The drum goes up wide',20);logNote(K,'Clear of the drum');}
  S.hooks.status();
  yield* wait(.75);camFree();}

// The helicopter: in low over the road from behind them, its door coming open on the man in white and his lance. Its first shot is one stroke
// along the road through the riders still up; its light goes out as it comes to Kael and on again past him. Then the wait while its cells
// come back, its sight laid on Kael's chest: he says what he knows. The sight goes off him to the truck, and the second shot runs along its
// bed through the drums. last: the riders are all down already, and it comes for the truck alone.
function* hwyHeli(last){const sv=S.story,K=hero(),T=sv.truck,M=sv.white,D0=sv.drummer;sv.heliDone=true;
  letter(1);hwyShot('heli',1.4);
  const H=heliNew({x:W+760,y:200,xT:W+760,yT:200,dep:HWY_HELI.dep,fa:-1,lamp:1,spin:1,door:0});sv.heli=H;H.gunAng=HWY_GUN.rest;H.gunAngT=HWY_GUN.rest;H.drain=0;H.heat=0;
  M.inHeli=H;M.offstage=true;M.station=heliDoor(H).x;M.lane=M.dep=M.stepDep=H.dep-2;M.build();M.heliAt=null;
  S.hooks.sound('heli',1);
  // in over them from behind, low; Kael looks back and up at it
  H.xT=HWY_HELI.x;H.yT=HWY_HELI.y;
  // (and rides on to where the lance can be laid on him from the door, ahead of it, clear of whoever is left)
  const KB=K.mount,free=x=>!S.F.some(f=>f!==K&&f.team===1&&!f.npc&&!f.dead&&f.mount&&Math.abs(f.mount.x-SEAT_DX-x)<120&&Math.abs(f.dep-96)<34),kx1=[470,420,520,370].find(free)??470;
  const ride=KB?rideTo(KB,kx1+SEAT_DX,96,2.6,sstep):null,on=function*(g){let a=true;while(a){a=!g.next().done;if(ride)ride.next();if(a)yield;}};
  yield* wait(.5);lookAt(K,1,2.4);
  yield* on(until(()=>Math.abs(H.x-HWY_HELI.x)<60,2.2));
  // the door slides back: the man in white, one hand on the lance
  M.hidden=false;H.gunOn=true;S.hooks.sound('heli_door',1);
  yield* on(until(()=>{H.door=Math.min(1,H.door+DT*1.8);return H.door>=1;},1));
  if(ride)for(let i=0;i<200&&!ride.next().done;i++)yield;
  hwyShot('guns',1.6);
  const chest=()=>({x:K.p[CHE].x,y:K.p[CHE].y+4,dep:K.dep}),road=(x,d)=>({x,y:S.arena.ground(x,d)-2,dep:d});
  // the first: one stroke, over the riders still up, from the nearest it to the farthest
  const up=S.F.filter(f=>f.team===1&&!f.npc&&!f.dead&&f.mount).sort((a,b)=>prjX(b.p[CHE].x,b.dep)-prjX(a.p[CHE].x,a.dep));
  if(up.length){const Q=[],f0=up[0],z0=f0.dep,g=f=>S.arena.ground(f.p[CHE].x,f.dep);Q.push(road(f0.p[CHE].x+120,z0));
    const kx=prjX(K.p[CHE].x,K.dep),put=q=>Q.push(q);
    up.forEach((f,i)=>{const x=f.p[CHE].x,d=f.dep;if(i){const q=Q[Q.length-1],a=prjX(q.x,q.dep),b=prjX(x+34,d);if(a>kx&&b<kx){const e=u=>lerp(q.x,x+34,u);const u0=clamp((a-kx-58)/(a-b),0,1),u1=clamp((a-kx+58)/(a-b),0,1),zz=u=>lerp(q.dep,d,u);put({...road(e(u0),zz(u0)),skip:1});put(road(e(u1),zz(u1)));}}
      put(road(x+34,d));put({x,y:g(f)-62,dep:d,f});put(road(x-34,d));});
    {const f=up[up.length-1];put(road(f.p[CHE].x-110,f.dep));}
    let L=0;const l=Q.map((q,i)=>i?L+=Math.hypot(q.x-Q[i-1].x,(q.y-Q[i-1].y)*1.2,(q.dep-Q[i-1].dep)*.6)*(Q[i-1].skip?.35:1):0);Q.forEach((q,i)=>q.t=l[i]/L);
    // (the thread first, down on the road behind them)
    yield* lanceRun(H,'sight',[{...road(Q[0].x+190,z0-10),t:0},{...Q[0],t:1}],.5,{ease:eOut});
    yield* lanceRun(H,'fire',Q,.42+.2*up.length,{at:e=>{for(const q of Q)if(q.f&&!q.hit&&e>=q.t){q.hit=1;const f=q.f;sparks({x:f.p[CHE].x,y:f.p[CHE].y},16,'#c9fbf3',f.dep);S.hooks.sound('bolt_hit');
      if(!f.dead){f.hp=0;kill(f,-1);logNote(f,'Cut down from the helicopter');}}}});
    H.yT=HWY_HELI.y-20;yield* wait(.4);H.yT=HWY_HELI.y;}
  // the cells come back, the note of it climbing, and its sight comes along the road and up onto him
  S.hooks.sound('charge');
  yield* lanceRun(H,'sight',[{...road(K.p[CHE].x+210,K.dep),t:0},{...road(K.p[CHE].x+46,K.dep),t:.62},{...chest(),t:1}],.85,{ease:sstep});
  // Kael knows the helicopter, and not the man at its lance (since V107, asked for; its words since V108)
  lookAt(K,1,3.6);let said=false;
  yield* all((function*(){yield* speak(HERO_NAME,'The family’s helicopter. I know every face they keep. Not his.',{dur:3.2});said=true;})(),(function*(){while(!said){lanceLay(H,chest());yield;}})());
  // then off him, and up the road to the truck
  if(T&&T.ctl==='run'){const tb=truckBed(T),bed=(u,k)=>({x:lerp(tb.x1+16,tb.x0+44,u),y:tb.y-k,dep:T.dep-4}),c0=chest();
    yield* lanceRun(H,'sight',[{...c0,t:0},{...bed(.62,30),t:.55},{...bed(0,30),t:1}],.55,{ease:sstep});yield* wait(.12);
    // the second: along its bed, cab to tail, and the drums go up behind it
    let n=0;const go=[.3,.62];
    yield* lanceRun(H,'fire',[{...bed(0,34),t:0},{...bed(.5,24),t:.5},{...bed(1,32),t:1}],.5,{off:1,at:(e,q)=>{while(n<go.length&&e>=go[n]){n++;sparks({x:q.x+30,y:q.y},14,'#ffd98a',T.dep-5);S.hooks.sound('bullet_metal',.7);}}});
    const c={x:(tb.x0+tb.x1)/2,y:tb.y-26};boom(c.x,c.y,T.dep-6,2,'fuel',{spare:S.F.slice()});
    yield* wait(.16);boom(tb.x0-80,c.y+12,T.dep-4,1.3,'fuel',{spare:S.F.slice()});
    T.ctl='wreck';T.wreckT=S.t;T.burn=1;T.wreck=1;T.lamp=0;T.jolt=1;T.drums=0;
    S.fires.push({x:tb.x0+90,y:tb.y,dep:T.dep-3,w:170,h:120,seed:41,k:1,truck:T},{x:tb.x0-110,y:tb.y-20,dep:T.dep-2,w:120,h:90,seed:57,k:.9,truck:T});
    // the man in the bed thrown off it, back and up over the tail
    if(D0&&!D0.dead){D0.offTruck=true;D0.crashed=true;D0.offstage=true;D0.hp=0;kill(D0,1);for(const q of D0.p){q.px-=(170+40*simRand())*DT;q.py+=(300+60*simRand())*DT;}}
    S.shake=Math.max(S.shake,14);}
  if(S.lance)S.lance.mode=null;H.gunAngT=HWY_GUN.rest;
  yield* wait(.9);
  // two shots, and it is done: it lifts away ahead of them over the city
  H.gunOn=false;H.xT=-760;H.yT=430;S.hooks.sound('heli',.6);
  yield* wait(.8);
  if(!last)camFree();}
// the helicopter gone from the picture: the man in its door with it
V11.step.push(()=>{if(S.arenaKey!=='highway')return;const sv=S.story;if(!sv||!sv.heli)return;const H=sv.heli;
  if(H.x<-700&&S.veh.includes(H)){S.veh.splice(S.veh.indexOf(H),1);if(sv.white){sv.white.hidden=true;sv.white.inHeli=null;}}});
// ===== THE TOWER ROAD END =====
