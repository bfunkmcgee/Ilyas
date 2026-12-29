// ===== THE RIDE BETWEEN =====
// Since V129. From the Avenue's fight to the Tower Road's as one chase, with the pack leader at the head of it (asked for: before, Ilyas
// rode out of the one picture and into the other). On the Avenue the pack leader cannot be killed: cut down to nothing, or left alone with his
// men down, he breaks off (leadBreaks) and runs. The Avenue's outro: he throws up a flare and goes, Ilyas after him. The Tower Road's stage opens
// under the viaduct (S.hwy.phase 'dive', envx/env_viaduct.js): both of them coming at the camera, the leader past it, a lorry across the road
// behind him and Ilyas laying his bike down to go under it. Then the ramp, the flare over the garage, the leader's men coming off its deck and one
// of them going over Ilyas and through the parapet; and at its foot the leader beside the truck, calling for its drums. He is one of the riders
// of the fight that follows.
// Everything here moves in the game's own world; the page draws it (sk_rideui.js).

// ---------- how it moves ----------
// A smooth way through keyed places [[t, v], ...]: one curve through all of them, with no jump in its pace nor in how its pace changes
// (it starts at pace m0 and ends at m1). d(t) is its pace, a(t) how that changes.
function spline(P,m0=0,m1=0){const n=P.length,h=[],c=[],d=[],M=new Array(n).fill(0);for(let i=0;i<n-1;i++)h[i]=P[i+1][0]-P[i][0];
  const s=i=>(P[i+1][1]-P[i][1])/h[i],row=[];for(let i=0;i<n;i++)row[i]=i===0?[0,2*h[0],h[0],6*(s(0)-m0)]:i===n-1?[h[n-2],2*h[n-2],0,6*(m1-s(n-2))]:[h[i-1],2*(h[i-1]+h[i]),h[i],6*(s(i)-s(i-1))];
  for(let i=0;i<n;i++){const w=row[i][1]-(i?row[i][0]*c[i-1]:0);c[i]=row[i][2]/w;d[i]=(row[i][3]-(i?row[i][0]*d[i-1]:0))/w;}
  for(let i=n-1;i>=0;i--)M[i]=d[i]-(i<n-1?c[i]*M[i+1]:0);
  const f=t=>{if(t<=P[0][0])return P[0][1]+m0*(t-P[0][0]);if(t>=P[n-1][0])return P[n-1][1]+m1*(t-P[n-1][0]);let i=0;while(t>P[i+1][0])i++;const a=P[i+1][0]-t,b=t-P[i][0],H=h[i];
    return(M[i]*a*a*a+M[i+1]*b*b*b)/(6*H)+(P[i][1]/H-M[i]*H/6)*a+(P[i+1][1]/H-M[i+1]*H/6)*b;};
  f.d=t=>(f(t+.004)-f(t-.004))/.008;f.a=t=>(f(t+.01)-2*f(t)+f(t-.01))/.0001;return f;}
// Slow time that comes on and goes off smoothly: down to k of the clock over a seconds, held for h, and back over b (real seconds; the
// page's clock reads it, slowRate in sk_ui.js, where S.slowT is all or nothing)
S.slowR=null;function slowEase(k,a,h,b){S.slowR={k,a,h,b,t:0};}
V11.duelStart.push(()=>{S.slowR=null;});
// A bike leans into its turn: r (radians, + to its rider's left) come to over tau seconds; a knock (B.wob) shakes it, bars and all, and dies out
function tiltTo(B,r,tau){const w=B.wob,u=w?S.t-w.t0:0;let k=0,s=0;if(w){k=w.a*Math.exp(-w.d*u)*Math.sin(w.f*u);s=w.a*.8*Math.exp(-w.d*u)*Math.sin(w.f*u+1.3);if(u>2.4/w.d*1.6)B.wob=null;}
  B.leanV=(B.leanV||0)+(r-(B.leanV||0))*(1-Math.exp(-DT/(tau||.13)));B.vroll=B.leanV+k;B.steer=clamp((r-B.leanV)*.5,-.12,.12)+s;}
// a rider put in his saddle at once, his hands on the bars, as though he had been there all along (for a cut to him)
function seated(f){const B=f.mount;f.station=B.x+B.fa*SEAT_DX;f.motor=1;f.build();for(let n=0;n<150;n++){controlAndForces(f);integrate(f);for(let i=0;i<8;i++)solve(f);}for(const q of f.p){q.px=q.x;q.py=q.y;}}
function wobble(B,a,f,d){B.wob={t0:S.t,a,f,d};}
// how far it leans for how fast it turns (yaw a second), and level again
function turnLean(B,yaw,tau){const y0=B.yaw0,q=y0==null?0:clamp((yaw-y0)/DT,-3,3);B.yaw0=yaw;tiltTo(B,-clamp(q*.26,-.42,.42),tau);}
function tiltOff(B){B.vroll=B.leanV=B.steer=0;B.yaw0=null;B.wob=null;B.bounce=null;}
// A bike down off a jump: its springs bottom out and it comes up again, less each time; he is pushed down over the tank and comes back up
function landed(B,k){B.bounce={t0:S.t,k};const f=B.rider;if(f)for(const i of [HEAD,CHE,ELF,ELB,HAF,HAB])f.p[i].py-=(i===HEAD?250:i===CHE?210:120)*k*DT;}
const bounceAir=B=>{const q=B.bounce;if(!q)return 0;const u=S.t-q.t0;if(u>.7){B.bounce=null;return 0;}return 9*q.k*Math.exp(-5*u)*Math.abs(Math.sin(11*u));};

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
V11.step.push(()=>{if(S.arenaKey!=='chase'||!S.story)return;const L=leadOf();
  // (the fight over, he is back in his saddle with his hands on the bars by the time the picture cuts to him)
  if(S.story.step==='outro'&&L&&L.mount&&!L.rideArm&&L.rideFight!==false){L.rideFight=false;L.facing=L.mount.fa;L.action=null;L.guarding=false;L.look=null;L.motor=1;}
  if(S.story.step!=='fight')return;if(!L||!L.broke||!L.mount||S.t<L.broke+.5)return;
  if(!foes().length)return;const B=L.mount;L.rideFight=false;L.facing=B.fa;B.ctl='script';B.carry=1;B.vx=Math.min(620,B.vx+900*DT);if(B.x>1240){B.vx=0;}});

// ---------- the flare ----------
// A road flare struck in his fist (held) and thrown up: it climbs, slows and hangs, red, coming down slowly. The page draws it and its light.
S.flare=null;V11.duelStart.push(()=>{S.flare=null;S.dive=null;});
V11.step.push(()=>{const q=S.flare;if(!q)return;if(q.held){const p=q.held.p[HAB];q.x=p.x;q.y=p.y-6;q.dep=q.held.dep;q.vx=q.vy=0;return;}
  q.vy=Math.min(q.fall||26,q.vy+(q.vy<0?1050:60)*DT);q.x+=q.vx*DT;q.y+=q.vy*DT;q.vx*=1-DT*.8;});
// his arm up with it, off the bars (u: how far off them), as he rides: th, how far forward of straight up it points, r, how far it reaches
function flareArm(f,q){const B=f.mount,g=barGrip(B,1),c=f.p[CHE],a=f.arm*q.r,up={x:c.x+f.facing*a*Math.sin(q.th),y:c.y-a*Math.cos(q.th)};f.offBar=false;
  return{hand:{w:barGrip(B,0)},wAng:1.2,off:{w:{x:lerp(g.x,up.x,q.u),y:lerp(g.y,up.y,q.u)-10*Math.sin(Math.PI*q.u)*(q.u<1?1:0)}},tilt:.05-.1*q.u};}
// (struck and up; held there, moving a little with the road; back behind his head; thrown, his arm going on after it; and down to the bars)
const FLARE={u:spline([[0,0],[.10,.18],[.30,1],[1.52,1],[1.62,1],[1.86,.35],[2.02,0]]),th:spline([[0,.9],[.30,.10],[.6,.16],[1.0,.08],[1.18,.12],[1.36,-.62],[1.50,.42],[1.66,.9],[2.02,1.1]]),r:spline([[0,.8],[.30,.95],[1.18,.94],[1.36,.74],[1.50,1],[2.02,.8]]),
  lean:spline([[0,.48],[.3,.26],[1.15,.24],[1.36,.10],[1.52,.58],[1.8,.66],[2.1,.74]]),off:1.47};

// ---------- the end of the Avenue ----------
// He looks back at what is left of his men, strikes the flare and throws it up, and is gone; Ilyas rolls the blade up and goes after him.
function* leadRuns(st){const K=hero(),B=K.mount,L=leadOf(),LB=L&&L.mount;
  K.rideFight=false;K.guarding=false;K.counter=false;K.facing=B.fa;
  if(!LB){yield* act(K,rollUpAction(K,S.t));stowBlade(K);return;}
  L.rideFight=false;L.facing=LB.fa;L.action=null;L.hidden=false;LB.carry=1;const q={u:0,th:.9,r:.8};L.rideArm=f=>flareArm(f,q);
  // a cut to him, close, with Ilyas coming up behind him: he looks back at what is left of his men and strikes the flare
  bikePlace(LB,648,120);LB.fa=1;LB.pitchT=0;seated(L);bikePlace(B,400-SEAT_DX,96);S.scroll+=700;
  camTo(618,440,0);Object.assign(S.camCut,{band:{top:176,foot:400},xn:664,wn:306,bandN:{top:-40,foot:560},snap:true});
  // (and the shot goes in on him slowly while he holds it up)
  const push=(function*(){const C=S.camCut,t0=S.t;while(S.camCut===C&&S.t-t0<1.45){const e=sstep((S.t-t0)/1.6);C.w=lerp(440,412,e);C.wn=lerp(306,282,e);C.xn=lerp(664,670,e);yield;}})();
  const talk=(function*(){lookAt(L,-1,2.0);yield* wait(.10);const t0=S.t,F=FLARE;S.flare={held:L,x:0,y:0,dep:L.dep,vx:0,vy:0,t0};S.hooks.sound('bolt_hit',.5,{skip:'flare_strike'});S.hooks.sound('flare',.5,{s:'flare_strike'});
    let gone=false;while(true){const t=S.t+DT-t0;q.u=clamp(F.u(t),0,1);q.th=F.th(t);q.r=F.r(t);L.rideLean=F.lean(t);
      // up it goes, and the picture opens after it
      if(t>F.off&&!gone){gone=true;S.flare.held=null;S.flare.vy=-1080;S.flare.vx=70;S.flare.up=S.t;S.hooks.sound('swing',1,{s:'swing_mid'});LB.pitchT=.03;rideShot({x:560,w:900,band:null,xn:596,wn:560,bandN:null},1.35);}
      if(t>=2.02)break;yield;}
    L.offBar=undefined;L.rideArm=null;})(),
    say=(function*(){yield* wait(.2);yield* speak('Pack leader','There’s more of us up top, elf.',{dur:1.5});})(),
    roll=(function*(){yield* act(K,rollUpAction(K,S.t));stowBlade(K);})();
  yield* all(rideTo(B,372-SEAT_DX,96,2.1,sstep),rideTo(LB,668,122,2.1,sstep),talk,say,roll,push);
  // and he opens it up, his front wheel off the road
  S.hooks.sound('rev',1);LB.pitchT=.22;L.offstage=true;L.rideLean=.8;}
// the camera over to a shot (x, w, the band it keeps, and a narrow screen's: xn, wn, bandN) in dur seconds, from still to still
function rideShot(T,dur){const Cf={...S.camCut},t0=S.t;S.camCut={x:Cf.x,w:Cf.w,k:0,xn:Cf.xn,wn:Cf.wn,band:T.band,bandN:T.bandN,from:{band:Cf.band,bandN:Cf.bandN},blend:0};const C=S.camCut;
  V11.rideCam=()=>{if(S.camCut!==C){V11.rideCam=null;return;}const e=sstep(clamp((S.t-t0)/dur,0,1));C.x=lerp(Cf.x,T.x,e);C.w=lerp(Cf.w,T.w,e);C.xn=lerp(Cf.xn??Cf.x,T.xn,e);C.wn=lerp(Cf.wn??Cf.w,T.wn,e);C.blend=e;
    if(e>=1){delete C.from;delete C.blend;V11.rideCam=null;}};}
V11.rideCam=null;V11.step.push(()=>{if(V11.rideCam)V11.rideCam();});V11.duelStart.push(()=>{V11.rideCam=null;});
// away up the road, him first
function leadGone(){const L=leadOf(),LB=L&&L.mount;return LB?rideTo(LB,1330,LB.dep,1.05,eIn):(function*(){})();}

// ---------- under the viaduct ----------
// A bike put where it is under the viaduct: X across the road, z off from the camera, how far it lies over (roll, radians), which way it points
// off straight at us (yaw). DV is the painter's own perspective (envx/env_viaduct.js).
const DV={x:450,y:235,h:46,F:300};
function diveAim(B,X,z,o={}){const k=DV.F/Math.max(24,z),px=DV.x+X*k,py=DV.y+DV.h*k,dep=(GB-py)/PSY,x=px-dep*PSX;
  B.vx=(x-B.x)/DT;B.dep=dep;B.vk=k;B.vyaw=-Math.PI/2+(o.yaw||0);B.fa=-1;B.spd=S.dive.V;B.carry=1;B.ctl='script';
  const f=B.rider;if(f){f.dep=f.stepDep=dep;f.facing=-1;}}
// Each of them on his way: he leans for how hard he is turning (a little before it, as a rider does) and his front wheel points where he
// is going; the slide's own lean and turn (lay, out) go over that
function diveRide(B,Q,t,V,lay=0,out=0){const w=1-Math.min(1,Math.abs(lay)*1.4),X=Q.X(t),hd=Q.X.d(t+.03)/Math.max(500,V),ln=clamp(Math.atan(Q.X.a(clamp(t+.07,.08,2.9))/735)*.40,-.36,.36);
  diveAim(B,X,Q.z(t),{yaw:-clamp(hd*2.2,-.3,.3)*w-out});tiltTo(B,ln*w+lay,.05);}
// (t in the game's seconds; the slide plays slow)
const DIVE={dur:3.02,
  // Ilyas: across and over after the leader; the bars over the wrong way, the bike down on its left side and its back wheel out, broadside
  // under the lorry; up again past upright, straight, the front wheel lifting as he opens it up, and into the camera
  K:{z:spline([[0,860],[.7,640],[1.3,474],[1.72,392],[2.05,348],[2.38,306],[2.7,204],[3.02,30]],-330,-640),X:spline([[0,-58],[.45,-100],[1.05,-40],[1.55,-84],[1.95,-74],[2.35,-30],[2.7,-10],[3.02,-4]],-90,0),
    lay:spline([[0,0],[1.32,0],[1.46,-.16],[1.58,.46],[1.70,1.32],[1.82,1.47],[2.02,1.47],[2.20,1.42],[2.38,.52],[2.53,-.17],[2.70,.05],[2.84,0],[3.02,0]]),out:spline([[0,0],[1.38,0],[1.50,-.10],[1.72,.80],[1.88,1.02],[2.14,.94],[2.38,.20],[2.53,-.14],[2.72,.03],[2.86,0],[3.02,0]]),
    lean:spline([[0,.62],[1.3,.74],[1.54,.86],[1.72,.92],[2.2,.90],[2.48,.56],[2.75,.68],[3.02,.74]])},
  // the leader: weaving, a look back, then past the camera
  L:{z:spline([[0,480],[.5,376],[.95,292],[1.35,224],[1.62,134],[1.86,28]],-230,-520),X:spline([[0,74],[.42,40],[.95,98],[1.4,70],[1.86,60]],-120,0)},
  // the lorry: out across the road behind him, its brakes on and its nose going down, and away under the deck as Ilyas goes through under it
  T:{in:1.44,X:spline([[1.44,-960],[1.60,-470],[1.75,-180],[1.90,-88],[2.08,-60],[2.4,-44],[3.02,-34]],3100,10),z:spline([[1.44,216],[1.72,262],[1.92,352],[2.2,540],[2.55,900],[3.02,1600]],40,1700),dip:spline([[1.44,0],[1.80,.020],[2.05,.026],[2.25,-.010],[2.42,.005],[2.6,0]])},
  V:spline([[0,1450],[1.45,1420],[1.85,820],[2.2,700],[2.5,1050],[3.02,1650]]),
  // the picture: in on the slide and out again as he comes up; and it follows him across a little
  cam:{wn:spline([[0,356],[1.3,334],[1.80,300],[2.1,276],[2.5,310],[3.02,344]]),w:spline([[0,800],[1.3,760],[1.8,690],[2.1,640],[2.5,700],[3.02,760]]),x:spline([[0,456],[.6,447],[1.3,458],[1.8,450],[2.15,438],[2.6,448],[3.02,450]]),
    // (on a wide screen the picture's top comes down with him too, to keep the road under him in it)
    top:spline([[0,22],[1.25,30],[1.75,74],[2.1,98],[2.5,58],[3.02,24]])},slow:[1.52,.27,.16,1.45,.42]};
function* dive(){const K=hero(),KB=K.mount,L=leadOf(),LB=L&&L.mount,D=DIVE;
  S.dive={run:0,V:D.V(0),t:0,lorry:null};S.hwy.phase='dive';hwyShot('dive',0);const C=S.camCut;C.snap=true;
  K.hidden=false;KB.hide=false;tiltOff(KB);KB.pitchT=0;if(L){L.hidden=false;LB.hide=false;LB.light=1;L.rideLean=.7;lookAt(L,1,1.2);tiltOff(LB);}
  S.hooks.sound('rev',1);const t0=S.t;let slow=false,horn=false,slid=false,up=false,past=false,skid=false,sheets=false;
  while(true){const t=Math.min(D.dur,S.t+DT-t0),q=S.dive;q.t=t;q.V=D.V(t);q.run+=q.V*DT;
    diveRide(KB,D.K,t,q.V,D.K.lay(Math.min(D.dur,t+.045)),D.K.out(t));K.rideLean=D.K.lean(t);
    if(S.camCut===C){const s=q.V/1450;C.xn=C.x=D.cam.x(t)+(Math.sin(t*23)*.8+Math.sin(t*37+1)*.6)*s;C.wn=D.cam.wn(t);C.w=D.cam.w(t);C.band.top=D.cam.top(t);}
    if(LB){if(t<1.86)diveRide(LB,D.L,t,q.V);else if(!past){past=true;LB.hide=true;L.hidden=true;S.shake=Math.max(S.shake,5);S.hooks.sound('rev',.8);}}
    if(t>D.T.in-.42&&!horn){horn=true;S.hooks.sound('lorryhorn',1);}
    if(t>D.T.in){const T=q.lorry||(q.lorry={X:0,z:0,t:0,dip:0});T.X=D.T.X(t);T.z=D.T.z(t);T.t=t;T.dip=D.T.dip(t);if(!skid){skid=true;S.hooks.sound('brake',1,{s:'lorry_skid'});}}
    // down it goes: the pegs on the road, sparks off them the whole way under
    if(t>1.70&&!slid){slid=true;S.hooks.sound('crash',.8,{skip:'bike_slide'});S.hooks.sound('scrape',1);S.shake=Math.max(S.shake,7);}
    if(t>D.slow[0]&&!slow){slow=true;slowEase(...D.slow.slice(1));}
    if(t>1.70&&t<2.34){const s=KB.vk||1,n=t<2.3?1:simRand()<.5?1:0;for(let i=0;i<n;i++){const l=(simRand()*110-50)*s,v=(150+simRand()*420)*s*.8;
      S.sparks.push({x:KB.x+l,y:GB-(2+simRand()*5)*s,d:KB.dep+1,vx:-v*(.25+simRand()*.75),vy:-(30+simRand()*230)*s,age:0,life:.16+simRand()*.26,color:simRand()<.5?'#ffd27a':simRand()<.4?'#7ff3e3':'#fff3cf'});}}
    if(t>1.98&&!sheets){sheets=true;q.sheet=q.run;S.hooks.sound('paper',.8,{s:'pages_flutter'});}
    if(t>2.38&&!up){up=true;S.hooks.sound('rev',1);KB.pitchT=.16;}
    if(t>=D.dur)break;yield;}
  S.shake=Math.max(S.shake,9);S.hwy.flash={t0:S.t,dur:.42};K.rideLean=undefined;KB.pitchT=KB.pitch=KB.pv=0;tiltOff(KB);if(LB)tiltOff(LB);S.dive=null;}

// ---------- the ramp ----------
// The leader down it ahead of Ilyas and on along the highway to the truck: s along the ramp from s0 to its foot over d1, then straight on west,
// to x1 in the picture by dur
// (his sword put out behind him as he comes off the bend, its point along the barrier)
function dragArm(f,u){const B=f.mount,g=barGrip(B,0),c=f.p[CHE],a=f.arm,fa=f.facing,j=Math.sin(S.t*47)*1.2;
  return{hand:{w:{x:lerp(g.x,c.x-fa*.80*a,u),y:lerp(g.y,c.y+.22*a,u)-14*Math.sin(Math.PI*u)}},wAng:lerp(1.2,Math.PI+.06+j*.02,sstep(clamp(u*1.3-.15,0,1))),off:{w:barGrip(B,1)},tilt:.05};}
function* leadRamp(LB,s0,d1,x1,dur){const t0=S.t,L=LB.rider,FT=hwyFloor(1,12),px0=FT.x+FT.dep*PSX,D=dur-d1,pace=u=>u*(1.16-.16*u),v0=(px0-(p=>p.x+p.dep*PSX)(hwyFloor(lerp(s0,1,pace(1-.01)),12)))/(.01*d1),v1=-430,q={u:0};LB.hide=false;L.hidden=false;tiltOff(LB);
  while(true){const t=S.t+DT-t0;L.rideLean=lerp(.56,.92,sstep(clamp((t-.5)/1.1,0,1)));if(t<d1){const u=t/d1;hwyAim(LB,hwyFloor(lerp(s0,1,pace(u)),lerp(-4,12,u)));}
    // (off its foot at the pace he came down it, and on faster)
    else{const u=clamp((t-d1)/D,0,1),u2=u*u,u3=u2*u,x=(2*u3-3*u2+1)*px0+(u3-2*u2+u)*D*v0+(3*u2-2*u3)*x1+(u3-u2)*D*v1;hwyAim(LB,{x:x-FT.dep*PSX,dep:FT.dep,k:1,yaw:0,s:1,off:12});LB.onRoad=true;}
    q.u=sstep(clamp((t-d1+1.05)/.5,0,1));if(q.u>0&&!L.rideArm)L.rideArm=f=>dragArm(f,q.u);
    if(t>=dur)break;yield;}}
// Ilyas through the bend: down over the tank with his chin up, lower the harder it turns, and up off it again on the straight (t: seconds into
// the ride down; up: into the road's own pace)
const TUCK=spline([[0,.54],[1.2,.64],[2.2,.80],[3.1,.90],[4.4,.88]]);
function tuck(K,l){const w=clamp((l-.48)/.42,0,1);K.rideLean=l;K.rideArm=w>.01?f=>{const A=rideArm(f);A.tilt=lerp(.05,-.40,w);return A;}:null;}
function* tuckDown(K,dur){const t0=S.t;while(true){const t=S.t+DT-t0;tuck(K,TUCK(t));if(t>=dur)return;yield;}}
function* tuckUp(K,at,dur){yield* wait(at);const t0=S.t,l=K.rideLean??.48;while(true){const u=clamp((S.t+DT-t0)/dur,0,1);tuck(K,lerp(l,.48,sstep(u)));if(u>=1)break;yield;}K.rideLean=undefined;K.rideArm=null;}
// (sparks off its point while it is there)
V11.step.push(()=>{if(S.arenaKey!=='highway')return;const L=leadOf();if(!L||!L.rideArm||!L.mount||L.hidden)return;const T=L.p[TIP],H=L.p[HAF];if((T.x-H.x)*L.facing<-40&&S.t-(L.dragT??-9)>1.05){L.dragT=S.t;S.hooks.sound('sword_drag',1);}if((T.x-H.x)*L.facing<-40)for(let n=simRand()<.8?1:0;n>0;n--)S.sparks.push({x:T.x+1,y:T.y+(simRand()-.5)*3,d:L.dep+2,vx:160+simRand()*420-(S.scrollV||0)*.35,vy:-150+simRand()*260,age:0,life:.16+simRand()*.28,color:simRand()<.6?'#ffd27a':'#fff3cf'});});
// one of his men who has misjudged it: off the deck, over Ilyas's head and through the ramp's far parapet
const STRAY={from:[742,70],to:[908,258],X:spline([[0,742],[.34,806],[.64,862],[1,908]],210,130),Y:spline([[0,70],[.34,126],[.64,196],[1,258]],150,190),at:1.80,dur:1.10,up:108,slow:[.30,.14,.72,.34]};
function* strayLeap(X){const B=X.mount,Q=STRAY,at=u=>[Q.X(u),Q.Y(u)];
  yield* wait(Q.at);B.hide=false;X.hidden=false;B.spd=HWY_V;B.carry=1;tiltOff(B);(S.hwy.broke||(S.hwy.broke=[])).push(Q.from[0]);S.hooks.sound('crash',.5,{s:'rail_burst'});S.hooks.sound('rev',.9);
  // (he sees where he is going to come down, and lets go of it)
  let g=0;X.rideArm=f=>{const a=f.arm,A=barGrip(B,0),C=barGrip(B,1),c=f.p[CHE],w=Math.sin(S.t*17)*.16,h={x:c.x-f.facing*.30*a,y:c.y-(.84+w*.4)*a},o={x:c.x+f.facing*(.46+w)*a,y:c.y-(.70-w*.5)*a};f.offBar=g>0?false:undefined;
    return{hand:{w:{x:lerp(A.x,h.x,g),y:lerp(A.y,h.y,g)}},wAng:1.2,off:{w:{x:lerp(C.x,o.x,g),y:lerp(C.y,o.y,g)}},tilt:.05-.35*g};};
  const t0=S.t;let slow=false;while(true){const u=clamp((S.t+DT-t0)/Q.dur,0,1),[px,py]=at(u),dep=(GB-py)/PSY,x=px-dep*PSX,[qx,qy]=at(Math.min(1,u+.03));
    g=sstep(clamp((u-.36)/.2,0,1));X.rideLean=lerp(.48,-.16,g);
    B.vx=(x-B.x)/DT;B.dep=dep;B.vk=hwyK(dep);B.vyaw=u<.97?hwyYaw((qx-px)+(qy-py)*PSX/PSY,-(qy-py)/PSY):B.vyaw;tiltTo(B,-.62*sstep(clamp((u-.30)/.7,0,1)),.06);B.fa=-1;B.air=Q.up*4*u*(1-u)+12*u;B.pitchT=.18;X.dep=X.stepDep=dep;X.facing=-1;
    if(u>.36&&!slow){slow=true;slowEase(...Q.slow);}
    if(u>=1)break;yield;}
  // through it, and up
  B.hide=true;X.hidden=true;B.air=0;const dep=B.dep,x=B.x,K=hero(),KB=K&&K.mount;boom(x+10,GB-20,dep,1.5,'fuel',{spare:S.F.slice()});sparks({x,y:GB-14},16,'#ffd27a',dep);dust(x,GB,1.2,dep,'rgba(170,160,150,.6)');S.hooks.sound('bike_into_apc',1);
  S.shake=Math.max(S.shake,12);S.fires.push({x:x+6,y:GB-10,dep:dep-1,w:70,h:62,seed:77,k:.9,road:true});
  // (the blast takes Ilyas side on and his bike shakes under him; and a wheel comes out of the fire and goes on down the road after them)
  if(KB){wobble(KB,.20,15,2.6);for(const i of [HEAD,CHE])K.p[i].px+=90*DT;}
  {const f={x:x-6,y:GB-30,dep:dep-9,w:34,h:46,seed:91,k:1};S.fires.push(f);S.loose={x:x-6,dep:dep-8,y:30,vx:-330,vdep:-330,vy:250,w:-420,ang:0,t0:S.t,fire:1,f};}}
// A wheel off the wreck, alight: it bounds down onto the road and runs on beside them, slower than they are, until it is left behind (w: its
// own pace along the road; the picture's comes off it as the road takes up its pace, S.scrollV)
S.loose=null;V11.duelStart.push(()=>{S.loose=null;});
V11.step.push(()=>{const q=S.loose;if(!q)return;q.vy-=760*DT;q.y+=q.vy*DT;if(q.y<0){q.y=0;q.vy=Math.abs(q.vy)>50?Math.abs(q.vy)*.52:0;}
  q.vx+=(q.w-q.vx)*(1-Math.exp(-DT/.5));q.vdep+=((q.dep>70?-120:0)-q.vdep)*(1-Math.exp(-DT/.4));q.dep=Math.max(52,q.dep+q.vdep*DT);const g=q.vx-(S.scrollV||0);q.x+=g*DT;q.w*=1-DT*.10;q.ang+=q.vx*DT/21;q.fire=Math.max(0,q.fire-DT*.16);
  // (the flames on it go where it goes)
  if(q.f){q.f.x=q.x+7;q.f.y=GB-q.y-10;q.f.dep=q.dep-.5;q.f.k=q.fire;}
  if(prjX(q.x,q.dep)>W+260||prjX(q.x,q.dep)<-260||S.t-q.t0>7){if(q.f)S.fires=S.fires.filter(f=>f!==q.f);S.loose=null;}});

// ---------- the truck ----------
// He rides up along its bed and beats on its side with the flat of his sword, and calls for the drums
function* leadCalls(){const L=leadOf(),B=L&&L.mount,T=S.story.truck,M=S.story.drummer;if(!B||L.dead||!T)return;const a=L.arm;L.rideArm=null;L.rideLean=undefined;rideShot(shotOf('call'),.75);
  const up={hand:{sh:[.1*a,-.9*a]},wAng:-1.9,off:{sh:[.3*a,.5*a]},tilt:-.05},hit={hand:{sh:[.62*a,-.42*a]},wAng:-.35,off:{sh:[.3*a,.5*a]},tilt:.05},g=()=>rideArm(L);
  L.action={t0:S.t,end:1.1,body:[{t:0,v:()=>L.guardBody()}],arm:[{t:0,v:g},{t:.24,v:up,e:sstep},{t:.36,v:hit,e:eIn},{t:.42,v:hit},{t:.60,v:up,e:sstep},{t:.72,v:hit,e:eIn},{t:.80,v:hit},{t:1.1,v:g,e:sstep}]};
  const clang=()=>{const q=L.p[TIP];sparks({x:q.x,y:q.y},9,'#ffd27a',L.dep+6);S.hooks.sound('thud',300,{s:'truck_bang'});S.shake=Math.max(S.shake,2.4);T.jolt=Math.max(T.jolt||0,.5);
    // (the man among the drums feels it through his boots)
    if(M&&!M.dead)for(const i of [HEAD,CHE])M.p[i].px+=70*DT;};
  yield* all((function*(){yield* wait(.36);clang();yield* wait(.36);clang();if(M)lookAt(M,1,1.8);
    // round in his saddle, and his sword down the road at Ilyas
    yield* wait(.16);const P={hand:{sh:[.93*a,-.06*a]},wAng:-.06,off:{sh:[.1*a,.5*a]},tilt:-.04},P2={hand:{sh:[.99*a,-.10*a]},wAng:-.10,off:{sh:[.1*a,.5*a]},tilt:-.06},W0={hand:{sh:[.30*a,-.62*a]},wAng:-1.25,off:{sh:[.1*a,.5*a]},tilt:0};
    L.facing=-B.fa;L.action={t0:S.t,end:1.7,body:[{t:0,v:()=>L.guardBody()}],arm:[{t:0,v:W0,e:sstep},{t:.20,v:W0},{t:.38,v:P2,e:eOut},{t:.55,v:P,e:sstep},{t:1.7,v:P}]};
    yield* wait(.62);rideShot({x:452,w:900,band:null,xn:455,wn:660,bandN:null},.9);yield* wait(.78);})(),(function*(){yield* wait(.80);yield* speak('Pack leader','Give him the drums!',{dur:1.1,gap:0});})());}
// one of the scene's shots (HWY_SHOTS) as rideShot takes it
function shotOf(k){const C=HWY_SHOTS[k];return{x:C.x,w:C.w,band:C.band?{...C.band}:null,xn:C.n.x,wn:C.n.w,bandN:C.n.top!=null?{top:C.n.top,foot:C.n.foot}:null};}
// ===== THE RIDE BETWEEN END =====
