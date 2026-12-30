// ===== STEELIEA'S STYLE: THE GROVE HUNT (a sketch; on the published page, not in test_page.html) =====
// Asked for, 29 December 2026: "moving low like a tiger, an acrobatic style where she lunges and somersaults forward for strikes, hunting like a predator".
// And then: the low stance taken further, and "her heels as weapons as well". With a hand on the floor her legs are free, so they are her second weapon: the heels
// of her shoes are steel (silver.js, violet.js: pump), and she hooks, pins and stabs with them off her hands.
// She fights off the floor: hips low, her back level, the free hand by the ground, the knife turned down behind the wrist. Nothing of hers is a
// swing from where she stands. She goes under a man, over him or through his legs, and what she cuts she cuts on the way by; when it is over she is
// behind him, on top of him, or gone.
//   the way in    the creep, two bounds on hands and feet, a dive under his swing
//   the opening   a rake at the thigh, the tendon behind the knee; a heel over her own head, a heel round his ankle, a heel through his foot
//   the strike    over once and down with the point (Overhead), the pounce (Thrust), two rakes going by (Slash), up from the floor (Sweep); with her heels, over
//                 her head into him, both of them from under him, and round off one hand at a man on his knee
//   with both     (her second knife, 29 December 2026, "work that into her move set") the left one is the forepaw: it goes in first, holds on, keeps his blade down. Up him blade over blade,
//                 over him twice round with a blade out of either end of the ball, both of them across the neck of a man on his knee
//   the wire      ("Add the thorn wire to her as a weapon", 30 December 2026) a barbed line with a hook, on a reel at her left wrist (thornwire.js), so that both hands keep their knives. It does not cut:
//                 it goes round a part of him, and then it is pulled. His ankle, both of them, his sword arm (and she comes down it to him), his neck as she goes over him, all of him; or the blade he blocks with
//   the way out   a back handspring, a roll through and round, or she stays where she is, on what she has killed
// Her own too: how she takes a step, gets out of the way of a blow, stops one with a heel, and takes one (at the end of the file).
// The dice, the damage, a fall, a kill: the game's, settled before any of it is drawn, as with every sequence (docs/how/combat-sequences.md).
// Her body turns right over: `rot` and `lg` on a pose (sk_core.js), and f.prowl, which has her drawn from her pose while she is upside down.
(function(){
'use strict';
const CH=window.CHOREO;if(!CH||!CH.big||!CH.big.stage)return;
const {sheet,read,act,clash,blade,aside}=CH.big,{mix,chest,belly,core,neck,gore,track,through,after,push,TOP,dying,spray,wet}=FEEL.kit;
const HU=window.HUNT={on:true,log:null,force:null,how:null,last:[]};
const NAME='Steeliea',hunts=f=>!!f&&HU.on&&f.name===NAME&&f.weaponKey==='dagger'&&!f.stow&&!f.dead;
const TAU2=Math.PI*2;

// ---------- how she stands ----------
// (hips low, the back level, her head up and still; the knife back along her forearm; the other hand by the floor)
const LOW={hx:.20,hy:-.10,w:2.76,gw:-.1,off:[.36,.93],crouch:.42,lean:1.20,sf:.44,sb:-.78,tilt:-1.06};
HU.LOW=LOW;
// (whoever has hold of a man with her legs, and the man: f.hung is set for both, so that they are drawn from their poses together, motion.js. Taken hold of herself, she stands as anybody would)
const holds=f=>{const q=f&&f.clinch;return!!q&&q.a===f&&hunts(f)&&!f.downed&&!!q.b&&!q.b.beast&&!q.b.downed&&!q.b.dead;},heldIn=f=>{const q=f&&f.clinch;return!!q&&q.b===f&&holds(q.a);};HU.holds=holds;
// (she draws them standing, where her hands are at her thigh, and goes down into it as the blades come away; and stands up again to put them back. up: how much she is standing)
const up=f=>{const q=f.hilt;if(!q||!(S.t<q[3]+.14))return 0;const e=u=>sstep(clamp(u,0,1));return f.sheath&&f.sheath.back?e((S.t-q[0])/Math.max(.05,q[1]-q[0])):S.t<q[2]?1:1-e((S.t-q[2])/(q[3]+.14-q[2]));};
let plain=false;const asAnyone=fn=>{plain=true;try{return fn();}finally{plain=false;}};
{const sg=styleGuard;styleGuard=function(f){return hunts(f)&&!plain&&!f.downed&&!f.clinch?LOW:sg(f);};}
{const gb=Fighter.prototype.guardBody,ga=Fighter.prototype.guardArm;
  // (she is never quite still: her weight goes from one hand to the other, slowly, and her head does not move with it)
  Fighter.prototype.guardBody=function(){const r=gb.call(this);if(this.clinch&&!this.downed)return holds(this)?{...r,...hangB(this,this.clinch.b)}:heldIn(this)?{...r,...underB(this,this.clinch)}:r;if(!hunts(this)||this.downed)return r;const u=up(this),was=u>0?asAnyone(()=>gb.call(this)):null;if(u>=1)return was;const s=Math.sin(S.t*1.35+this.idx);r.crouch+=.022*Math.sin(S.t*2.7+this.idx);r.px+=this.facing*s*3.2;r.lean+=.035*s;r.stF=LOW.sf*this.leg;r.stB=LOW.sb*this.leg;return was?{...r,...blendBody(this,was,r,1-u)}:r;};
  Fighter.prototype.guardArm=function(){const r=ga.call(this);if(this.clinch&&!this.downed)return holds(this)?{...r,...hangA(this,this.clinch.b)}:heldIn(this)?{...r,...underA(this,this.clinch)}:r;if(!hunts(this)||this.downed)return r;const u=up(this),was=u>0?asAnyone(()=>ga.call(this)):null;if(u>=1)return was;const s=Math.sin(S.t*1.35+this.idx);r.tilt=LOW.tilt-.035*s;if(r.off&&r.off.sh)r.off={sh:[r.off.sh[0]+s*4,r.off.sh[1]-Math.max(0,s)*5]};r.ow=-.06+.10*Math.max(0,s);r.owk=1;return was?blendArm(this,was,r,1-u):r;};}   // (the second knife lies along the floor in front of her, its point at him)
// (tossed: a man she has in her legs goes over with her, and is drawn from his pose as she is until he is on the floor)
V11.step.push(()=>{for(const f of S.F)if(f){f.hung=holds(f)||heldIn(f);f.prowl=!f.downed&&(hunts(f)&&!Object.prototype.hasOwnProperty.call(f,'guardBody')||f.hung||f.tossed>S.t&&!f.dead);}});V11.duelStart.push(()=>{for(const f of S.F)if(f)f.tossed=0;});
// (her body keeps up with what it is asked for: turning over, a body that follows a tenth of a second late is upside down in the wrong place)
V11.step.push(()=>{for(const f of S.F)if(f&&f.prowl&&f.action)f.agile=1.75;});

// ---------- the page her sequences are written on ----------
// a place in her own frame (forward, down, from the chest, in arms) wherever she is turned: l is how far over she is
const own=(l,a,d)=>[a*Math.cos(l)-d*Math.sin(l),a*Math.sin(l)+d*Math.cos(l)];
const lerpN=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u));
const keys=(K,u)=>{if(u<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(u<=K[i][0])return lerpN(K[i-1][1],K[i][1],(u-K[i-1][0])/(K[i][0]-K[i-1][0]));return K[K.length-1][1];};
// the hips h over the floor, off it
const high=(c,h)=>{const L=c.A.leg,k=clamp((h-8)/L,.05,.5);return{c:k,up:Math.max(3,h-k*L)};};
// her legs: thrown out behind her, drawn up, reaching for the floor
const LEG={off:[-.10,.94,-.34,.86],long:[-.05,.95,-.16,.92],ball:[.40,.26,.34,.34],reach:[.46,.62,.12,.74],split:[.62,.55,-.45,.72]};
// Through the air: the middle of her goes along a curve from (x0,h0) to (x1,h1), `top` at its highest, while she turns from l0 to l1 about it. legs and arms are lists of [when, place] in her own
// frame. (knife: [forward, down, the blade's angle], free: [forward, down], nod: her head against her spine)
function fly(c,at,T,o){const{A}=c,fa=c.fa,d=A.body.torso*.45,n=Math.max(5,Math.round(T/.03)),s=A.body.torso/54,k=Math.max(0,o.top-(o.h0+o.h1)/2);
  for(let i=1;i<=n;i++){const u=i/n,v=o.turn?o.turn(u):u,l=lerp(o.l0,o.l1,v),x=lerp(o.x0,o.x1,o.go?o.go(u):u),h=lerp(o.h0,o.h1,u)+4*k*u*(1-u),q=keys(o.knife,u),e=keys(o.free,u);
    c.me(at+T*u,{x:x-fa*Math.sin(l)*d,z:o.z0==null?c.z:lerp(o.z0,o.z1,u),...high(c,Math.max(9,h*s-Math.cos(l)*d)),l,lg:keys(o.legs,u),f:.4,b:-.4,rot:1},{h:own(l,q[0],q[1]),w:q[2]+l,o:own(l,e[0],e[1]),...(o.claw?{ow:keys(o.claw,u)[0]+l}:{}),t:keys(o.nod||[[0,[0]],[1,[0]]],u)[0],rot:1},null);}}
const slowMid=u=>u-Math.sin(TAU2*u)*.055,quickMid=u=>u-Math.sin(TAU2*u)*.10;
// (the knife in her left hand, taken through a place: the hand short of it by as much as is out of her fist to the middle of the blade)
const left=(A,pt,d,a)=>()=>{const q=pt();return{x:q.x-A.facing*Math.cos(a)*d,y:q.y-Math.sin(a)*d};};
// (and turned the way it goes: FEEL.kit.through, for the other hand. a: from the way she faces, down over 0)
const claw=(A,pt,d,a)=>({o:left(A,pt,d,a),ow:a});
const floorAt=(A,dx)=>()=>({x:A.p[CHE].x+A.facing*dx,y:A.gr(A.p[CHE].x+A.facing*dx)-3});
const puff=(c,t,k,who)=>c.at(t,()=>{const A=who||c.A;for(const i of[FTF,FTB])dust(A.p[i].x,A.gr(A.p[i].x),k||1,A.dep);});
const rush=(c,t,v)=>c.at(t,()=>S.hooks.sound('swoosh',v||1.2,{A:c.A})),ghost=(c,t,d)=>c.at(t,()=>{c.A.flair={until:S.t+d,ghost:true,next:0,from:S.t};});
const cutAt=(c,t,pt,n)=>c.at(t,()=>{const q=pt();spray(c.D,q,c.fa,n||9,.7);sparks(q,5,'#ffe3b0',c.D.dep);wet(c.A,c.D);S.freeze=Math.max(S.freeze,.045);});

// ---------- her heels ----------
// a pose off her feet: her hips at x, h over the floor, l how far over; F, B her front and back foot, each [forward, down] in legs from the hips as the room has it, or a place it is sent to
const dirL=(l,x,y)=>[x*Math.cos(l)+y*Math.sin(l),y*Math.cos(l)-x*Math.sin(l)];
const hiOf=(f,h)=>{const L=f.leg,k=clamp((h-8)/L,.05,.5);return{c:k,up:Math.max(3,h-k*L)};};
const poseOf=(f,z,x,h,l,F,B,o)=>({x,z,...hiOf(f,h),l,rot:1,lg:[F,B].flatMap(q=>dirL(l,...(typeof q==='function'?q.d||[.05,.8]:q))),aim:[F,B].map(q=>typeof q==='function'?q:null),...o}),pose=(c,x,h,l,F,B,o)=>poseOf(c.A,c.z,x,h,l,F,B,o);
// (the way the leg points before it is there)
const to=(fn,x,y)=>{fn.d=[x,y];return fn;};
const palm=(A,x)=>()=>({x,y:A.gr(x)-1}),sole=(A,x)=>()=>({x,y:A.gr(x)-4});
// a foot sent so that its heel is `deep` into pt
const heel=(A,pt,deep=3)=>()=>{const q=pt(),h=A.p[PEL],dx=q.x-h.x,dy=q.y-h.y,m=Math.hypot(dx,dy)||1,k=10-deep;return{x:q.x-dx/m*k,y:q.y-dy/m*k};};
// With her back to him, half way round a turn, she is drawn the other way about: a place in the room, where it falls in her own pose then
const round=(A,fn)=>()=>{const q=fn();return{x:A.p[PEL].x+A.p[CHE].x-q.x,y:q.y};};
// (the same with her back to him: her hips are where her chest is, turned about)
const heel2=(A,pt,deep=3)=>()=>{const q=pt(),h={x:A.p[CHE].x,y:A.p[PEL].y},dx=q.x-h.x,dy=q.y-h.y,m=Math.hypot(dx,dy)||1,k=10-deep;return{x:q.x-dx/m*k,y:q.y-dy/m*k};};
// (the heel put out and drawn in again: what draws her turns the foot up for it, figure.js)
const heelOut=(A,k)=>{const H=A.heels||(A.heels=[null,null]);H[k]={on:S.t,off:0};},heelIn=(A,k)=>{const H=A.heels;if(H&&H[k]&&!H[k].off)H[k].off=S.t;};
const spur=(c,k,t0,t1)=>{const A=c.A;c.at(t0,()=>heelOut(A,k));c.at(t1,()=>heelIn(A,k));};
V11.step.push(()=>{for(const f of S.F)if(f&&f.heels&&!f.action){heelIn(f,0);heelIn(f,1);}});V11.duelStart.push(()=>{for(const f of S.F)if(f)f.heels=null;});
const bite=(c,t,pt,n,v)=>c.at(t,()=>{const q=pt(),D=c.D;spray(D,q,c.fa,n||10,.8);sparks(q,4,'#eef3f9',D.dep);S.shake=Math.max(S.shake,6);S.freeze=Math.max(S.freeze,.055);S.hooks.sound('thud',v||400);});
// (the point of the left one, along the stone)
const drag=(c,t0,t1)=>{for(let t=t0;t<=t1+1e-6;t+=.04)c.at(t,()=>{const A=c.A,q=A.p[HAB],x=q.x+A.facing*20;sparks({x,y:A.gr(x)-2},3,'#ffe3b0',A.dep);});};
const scrape=(c,t,k,back)=>c.at(t,()=>{const A=c.A,f=A.p[k?FTB:FTF].x,x=back?A.p[PEL].x+A.p[CHE].x-f:f;sparks({x,y:A.gr(x)-2},5,'#ffe3b0',A.dep);});
// round on her hands: half a turn from a to b, her back to him till e, and the rest of it by g
const turnOn=(c,a,b,e,g,his)=>{const A=c.A,T=g-a,yaw=u=>{const t=u*T+a;return t<b?Math.PI*sstep((t-a)/(b-a)):t<e?Math.PI:Math.PI*(1+sstep(Math.min(1,(t-e)/(g-e))));};c.at(a,()=>{const x=his&&S.game.ex,q=x&&x.rate||1;A.spin={t0:S.t,t1:S.t+T/q,_r:1,yaw};});};   // (his: in his exchange, which goes at his pace)

// ---------- her legs round a man ----------
// (asked for, 29 December 2026: "moves where she uses her legs to wrap around grapple and take down enemies")
// a place in the room, h over the floor: where a foot of hers is hooked
const hk=(A,x,h)=>()=>({x,y:A.gr(x)-h});
// a man held by the neck: where his neck is, h over the floor, and how far over he is, in his own frame; his legs, [forward, down] as he faces
const NECK=8,byNeck=(c,nx,nh,l,F,B)=>{const D=c.D,T=D.body.torso+NECK;return poseOf(D,c.dz,nx-(c.hf||D.facing)*Math.sin(l)*T,Math.max(13,nh-Math.cos(l)*T),l,F,B);};
// the middle of his back then, for her feet to be crossed behind
const backOf=(c,nx,nh,l,d)=>{const f=c.hf||c.D.facing,k=d==null?26:d;return hk(c.A,nx-f*Math.sin(l)*k-f*Math.cos(l)*13,Math.max(4,nh-Math.cos(l)*k+Math.sin(l)*13));};
const toss=(c,t0,t1)=>c.at(t0,()=>{c.D.tossed=S.t+t1-t0;}),lie={h:[.1,-.8],w:-2.2,o:[.3,-.8],t:.2,rot:1},fling={h:[.35,-.85],w:-1.6,o:[.5,-.75],t:.1,rot:1};
// the same place in the room for one who faces the other way
const mirB=b=>b&&typeof b==='object'?{...b,...(b.l!=null?{l:-b.l}:{}),...(b.lg?{lg:[-b.lg[0],b.lg[1],-b.lg[2],b.lg[3]]}:{}),...(b.b!=null?{f:-b.b}:{}),...(b.f!=null?{b:-b.f}:{})}:b,mirH=h=>Array.isArray(h)?[-h[0],h[1]]:h;
const mirA=a=>a&&typeof a==='object'?{...a,...(a.h?{h:mirH(a.h)}:{}),...(a.o?{o:mirH(a.o)}:{}),...(a.w!=null?{w:Math.PI-a.w}:{}),...(a.ow!=null?{ow:Math.PI-a.ow}:{}),...(a.t!=null?{t:-a.t}:{})}:a;
// half way over she is as much one way round as the other: from there on she faces the way she is going, and comes up looking at him
const about=(c,t,T)=>{const A=c.A;c.at(t,()=>{const x=S.game.ex,q=c.his&&x&&x.rate||1;A.facing=-A.facing;A.spin={t0:S.t,t1:S.t+(T||.13)/q,_r:1,yaw:u=>Math.PI*(1-sstep(u))};});};
// on his shoulders, her legs round his neck, facing him: dx, where he stands
const upOn=(c,t,dx)=>{const{A,fa}=c;c.me(t,pose(c,dx-fa*13,131,.10,to(hk(A,dx+fa*19,104),.5,.4),to(hk(A,dx+fa*21,100),.5,.45)),{h:[.24,-.62],w:-1.0,o:[.46,-.40],ow:-.8,t:.25,rot:1},eOut);};
// And over backward with him (rev: he is behind her, and she goes over forward): her hands to the floor, and he comes up off his feet and over the top of her, and down on his back past her. n: how far from where he stood his neck comes down. .41 s of it
function swing(c,t,dx,n,rev){const{A,fa}=c,me=rev?(at,b,a,e)=>c.me(at,mirB(b),mirA(a),e):c.me,X=u=>dx-fa*u,N=[[26,110,.64],[43,85,1.62],[lerp(56,58,n/104),64,2.72],[lerp(62,82,n/104),46,3.86],[n,15,4.70]],hook=i=>{const q=N[i];return[to(backOf(c,X(q[0]),q[1],q[2],24),.3,-.6),to(backOf(c,X(q[0]),q[1],q[2],30),.3,-.6)];};toss(c,t,t+.46);
  if(!rev)c.me(t+.10,pose(c,X(26),117,-1.0,...hook(0)),{h:own(-1.0,.10,-1),w:-1.9,o:own(-1.0,.24,-.95),ow:-1.6,t:-.4,rot:1},eIn);c.him(t+.10,{x:X(-7),z:c.dz,c:.74,l:.64,f:.34,b:-.52,rot:1},{h:[.45,-.2],w:-.6,o:[.42,-.35],t:.3,rot:1},eIn);
  me(t+.18,pose(c,X(41),88,-1.98,...hook(1)),{h:palm(A,X(97)),w:3.2,ow:-.05,o:palm(A,X(84)),t:-.5,rot:1},null);c.him(t+.18,byNeck(c,X(N[1][0]),N[1][1],N[1][2],[-.38,.80],[-.72,.55]),fling,null);
  me(t+.26,pose(c,X(52),70,-2.86,...hook(2)),{h:palm(A,X(84)),w:3.2,ow:-.05,o:palm(A,X(70)),t:-.3,rot:1},null);c.him(t+.26,byNeck(c,X(N[2][0]),N[2][1],N[2][2],[-.10,-.85],[.25,-.72]),fling,null);
  me(t+.29,pose(c,X(54),66,-Math.PI,...hook(2)),{h:palm(A,X(80)),w:3.2,ow:-.05,o:palm(A,X(68)),t:0,rot:1},null);if(!rev)about(c,t+.29);
  c.me(t+.293,pose(c,X(54),66,Math.PI,[.20,-.80],[.34,-.72]),{h:palm(A,X(80)),w:.1,ow:.05,o:palm(A,X(68)),t:0,rot:1},null);c.him(t+.34,byNeck(c,X(N[3][0]),N[3][1],N[3][2],[.62,-.50],[.36,-.72]),fling,null);
  c.me(t+.35,pose(c,X(56),55,3.86,[.72,-.30],[.60,-.50]),{h:own(3.86,.2,-.9),w:.6,o:own(3.86,.35,-.85),t:.5,rot:1},null);c.him(t+.41,byNeck(c,X(n),15,4.70,[.88,.10],[.80,.16]),lie,null);
  c.at(t+.41,()=>{const q=c.D.p[CHE];dust(q.x,c.D.gr(q.x),1.5,c.D.dep);dust(c.D.p[PEL].x,c.D.gr(q.x),1.2,c.D.dep);S.hooks.sound('thud',520);S.shake=Math.max(S.shake,10);});rush(c,t+.14,1.6);rush(c,t+.26,1.4);
  // and up on her feet at his head
  c.me(t+.43,pose(c,X(Math.min(60,n-34)),32,4.85,[.55,.10],[.40,.30]),{h:[-.25,.35],w:2.6,o:[-.40,.40],t:.4,rot:1},null);c.me(t+.51,pose(c,X(n-46),29,5.85,sole(A,X(n-26)),sole(A,X(n-50))),{h:[.30,.10],w:2.4,o:[.55,.35],ow:.2,t:0,rot:1},null);c.me(t+.60,{x:X(n-50),z:c.z,...COIL,f:.36,rot:1},{h:[-.20,-.10],w:2.5,o:[.44,.72],ow:.1,t:-1.0,rot:1},eOut);return X(n+c.D.body.torso+NECK);}
// off the floor, on to her feet, over her shoulder, away from him: from flat on her back at x. .34 s of it
function kipBack(c,t,x){const{A,fa}=c;c.me(t+.09,pose(c,x-fa*14,46,-2.55,[.10,-.85],[.24,-.74]),{h:palm(A,x-fa*70),w:3.2,ow:-.05,o:palm(A,x-fa*58),t:-.2,rot:1},null);c.me(t+.18,pose(c,x-fa*44,52,-3.75,[-.62,-.45],[-.44,-.62]),{h:palm(A,x-fa*66),w:3.2,ow:-.05,o:palm(A,x-fa*54),t:0,rot:1},null);
  c.me(t+.26,pose(c,x-fa*68,38,-4.75,[-.30,.40],[-.55,.38]),{h:[.2,.5],w:2.8,o:[.35,.55],ow:.1,t:-.7,rot:1},null);c.me(t+.34,{x:x-fa*74,z:c.z,...COIL,rot:1},{...DRAWN,rot:1},eOut);puff(c,t+.30,1.1);}
// on his back with nothing broken: he sits up, gets a knee under him, and is up (facing: which way he looks once he is)
const getsUp=(c,X,face)=>{const D=c.D,f=D.facing;D.tossed=S.t+.62;act(D,[[.18,poseOf(D,c.dz,X,14,-1.50,[.78,.20],[.55,.34]),lie],[.40,poseOf(D,c.dz,X+f*4,20,-.72,[.62,.22],[.30,.26]),{h:[.2,.5],w:.6,o:[-.55,.62],t:.35,rot:1},eOut],[.64,{x:X+f*10,c:.42,l:.46,f:.40,b:-.46,th:.3,rot:1},{h:[.40,.45],w:.8,o:[.24,.60],t:.2,rot:1},sstep],[.90,{x:X+f*8,c:.66,l:.24,f:.38,b:-.44,rot:1},{h:[.40,.30],w:.5,o:[.2,.3],t:.1,rot:1},sstep],[1.22,'guard','guard']],1.24);if(face)after(.80,()=>{if(!D.dead&&!D.downed)D.facing=face;});};
const stays=(c,X)=>{const D=c.D;act(D,[[.10,poseOf(D,c.dz,X,13,-1.52,[.84,.14],[.76,.18]),lie]],.18,true);};

// ---------- how she holds herself between one thing and the next ----------
const CROUCH={c:.38,l:1.16,f:.42,b:-.70,th:.25},KNIFE={h:[.20,-.08],w:2.76,o:[.38,.90],ow:-.06,t:-1.02};
const COIL={c:.33,l:1.30,f:.30,b:-.66,th:.25},DRAWN={h:[-.36,-.02],w:2.45,o:[.58,.70],ow:.12,t:-1.14};
const GUARDS={c:.84,l:.04,f:.36,b:-.36},HISB={h:[.5,-.12],w:-.75,o:[.28,.04],t:0},DOWNB={h:[.5,.22],w:.35,o:[.32,.05],t:.2};
const at=(c,d,o)=>({x:c.dx-c.fa*d,z:c.z,...o});
const top=D=>()=>{const q=mix(D.p[CHE],D.p[HEAD],.18);return{x:q.x-D.facing*2,y:q.y};},ribs=D=>()=>mix(D.p[PEL],D.p[CHE],.62),thigh=D=>()=>mix(D.p[PEL],D.p[KNF],.66),ham=D=>()=>{const q=mix(D.p[KNF],D.p[PEL],.12);return{x:q.x+D.facing*-3,y:q.y};},jaw=D=>()=>({x:D.p[HEAD].x+D.facing*4,y:D.p[HEAD].y+8}),near=D=>()=>{const q=mix(D.p[CHE],D.p[HEAD],.04);return{x:q.x+D.facing*7,y:q.y+3};},collar=D=>()=>{const q=mix(D.p[CHE],D.p[HEAD],.16);return{x:q.x+D.facing*5,y:q.y};},instep=D=>()=>({x:D.p[FTF].x+D.facing*4,y:D.gr(D.p[FTF].x)-1}),ankle=D=>()=>({x:D.p[FTF].x-D.facing*3,y:D.p[FTF].y-9});
// the way a roll along the floor carries her: how high the middle of her is, by how far over she is
const ROLL=[[.9,[46]],[1.6,[47]],[2.4,[45]],[3.14,[43]],[3.9,[34]],[4.7,[16]],[5.5,[25]],[6.28,[33]],[7.2,[46]]];
function roll(c,t0,T,o){const{A}=c,fa=o.fa||c.fa,d=A.body.torso*.45,n=Math.round(T/.028),s=A.body.torso/54,l0=o.l0==null?1.2:o.l0,l1=o.l1==null?TAU2+1.05:o.l1;
  for(let i=1;i<=n;i++){const u=i/n,l=lerp(l0,l1,u),x=lerp(o.x0,o.x1,u),h=keys(ROLL,l)[0]+(o.dive?o.dive*Math.max(0,Math.sin(Math.PI*clamp(u/.30,0,1))):0),k=keys([[0,[.85,.20,.2,.62,.35]],[.3,[.5,.5,1.4,.62,.30]],[.5,[.2,.45,2.4,.45,.45]],[.8,[.25,.3,2.7,.5,.4]],[1,[.20,-.05,2.0,.45,.75]]],u);
    c.me(t0+T*u,{x:x-fa*Math.sin(l)*d,z:o.z0==null?c.z:lerp(o.z0,o.z1,u),...high(c,Math.max(9,h*s-Math.cos(l)*d)),l,lg:keys([[0,LEG.off],[.28,[.1,.8,-.1,.85]],[.5,[.42,.38,.36,.42]],[.82,[.5,.28,.4,.36]],[1,[.42,.5,-.05,.62]]],u),f:.4,b:-.5,rot:1},{h:own(l,k[0],k[1]),w:k[2]+l,o:own(l,k[3],k[4]),t:keys([[0,[-.3]],[.3,[.9]],[.62,[.9]],[1,[-.8]]],u)[0],rot:1},null);}}
// a key of hers on the floor: her weight on her feet
const lo=(c,t,d,b,h,e)=>c.me(t,{x:c.dx-c.fa*d,z:c.z,...CROUCH,rot:1,...b},{...KNIFE,rot:1,...h},e===undefined?eOut:e);

// room behind her for d
function room(c,d){const x=(c.up?c.dx-c.fa*40:c.ax)-c.fa*d;return x>50&&x<W-50&&!S.F.some(o=>o!==c.A&&o!==c.D&&!o.dead&&!o.gone&&Math.abs(o.lane-c.z)<34&&Math.abs(o.station-x)<54);}
// over backward, off her hands, and down on them again facing him
function over(c,T,d){const{A}=c,fa=c.fa,x0=c.ax,x1=clamp(x0-fa*d,50,W-50),air=!!c.up,h0=air?100:52;puff(c,.01,air?.1:1.1);ghost(c,0,T);c.at(.02,()=>S.hooks.sound('vault',.8));
  fly(c,0,T,{x0:x0-fa*(air?-14:-20),h0,x1:x1+fa*22,h1:48,top:air?116:84,l0:air?.10:.7,l1:-TAU2+1.05,turn:slowMid,legs:[[0,air?[.74,.40,.62,.46]:[.2,.86,-.2,.9]],[.30,LEG.ball],[.62,[.30,.60,.10,.70]],[1,[.44,.62,-.30,.72]]],knife:[[0,[.2,-.6,1.6]],[.3,[.3,-.2,2.2]],[1,[-.1,.0,2.5]]],free:[[0,[.3,-.9]],[.45,[.1,-1]],[.7,[.3,-.5]],[1,[.56,.50]]],nod:[[0,[-.5]],[.4,[-.7]],[1,[-.9]]]});
  puff(c,T,1.2);c.me(T+.10,{x:x1-fa*6,z:c.z,c:.34,l:1.18,f:.44,b:-.80,rot:1},{h:[-.1,-.05],w:2.6,o:[.42,.86],t:-1.04,rot:1},eOut);for(const t of[T+.03,T+.08])c.at(t,()=>{const q=A.p[HAB];dust(q.x,A.gr(q.x),.8,A.dep);});c.go(T+.12);c.up=c.on=false;c.near=false;}

// down on her hands and her hips up over them, one leg after the other; the first one comes on over and its heel goes into pt. Returns when it lands
function scorpion(c,t0,pt,o){const{A,fa}=c,dx=c.dx,H=(w,t)=>({h:palm(A,dx-fa*60),w,ow:-.05,o:palm(A,dx-fa*44),t,rot:1}),Tk=t0+.27;
  lo(c,t0,Math.max(c.near?104:122,Math.min(150,(dx-c.ax)*fa)),COIL,DRAWN);puff(c,t0+.01,1.1);ghost(c,t0+.01,.32);rush(c,t0+.13,1.4);c.at(t0+.02,()=>S.hooks.sound('vault',.8));spur(c,0,t0+.10,Tk+.16);
  c.me(t0+.09,pose(c,dx-fa*108,58,1.74,[-.72,.10],sole(A,dx-fa*158)),H(3.2,-.6),null);c.at(t0+.09,()=>{const q=A.p[HAB];dust(q.x,A.gr(q.x),.8,A.dep);});
  c.me(t0+.18,pose(c,dx-fa*92,89,2.20,[-.42,-.88],[-.90,.12]),H(3.3,-.7),null);c.me(Tk,pose(c,dx-fa*83,93,2.36,to(heel(A,pt,o.deep||3),.60,-.76),[-.80,-.46]),H(3.35,-.8),eIn);
  c.me(Tk+.12,pose(c,dx-fa*81,84,2.40,to(heel(A,pt,o.deep||3),.60,-.70),[-.70,-.60]),H(3.35,-.8),eOut);
  c.me(Tk+.23,pose(c,dx-fa*96,66,1.92,[-.62,-.55],[-.80,.25]),H(3.2,-.7),null);c.me(Tk+.35,at(c,98,{...COIL,c:.35,rot:1}),{...DRAWN,rot:1},eOut);puff(c,Tk+.34,1);return Tk;}

// is there floor behind her for a man to be thrown on to, d from where he stands
function roomFor(c,d){const x=c.dx-c.fa*d;return x>40&&x<W-40&&!(S.divs.length&&divOnSeg(c.dx,c.dz,x,c.dz))&&!S.F.some(o=>o!==c.A&&o!==c.D&&!o.dead&&!o.gone&&Math.abs(o.lane-c.dz)<38&&(o.station-c.dx)*-c.fa>10&&(o.station-c.dx)*-c.fa<d+30);}

// ---------- the thorn wire ----------
// thrown from her left wrist at a part of him (thornwire.js has them: ankle, ankles, wrist, neck, trunk, blade), n times round it; pulled tight; let go of, when it comes in by itself
const cast=(c,t,on,o)=>{o=o||{};const fly=o.fly||.11,A=c.A,D=c.D;c.at(t,()=>{A.thorn={D,on,t0:S.t,fly,n:o.n||2.3,hand:o.hand||0,open:0,arc:o.arc,tight:0,off:0,back:.20};S.hooks.sound('swoosh',2.1,{A});});if(!o.quiet)c.at(t+fly,()=>{const q=D.p[o.at==null?FTF:o.at];sparks({x:q.x,y:q.y-6},5,'#dfe7f2',D.dep);S.hooks.sound('clang',.35);});};
const pull=(c,t,pt,n)=>c.at(t,()=>{const w=c.A.thorn;if(!w)return;w.tight=S.t;S.hooks.sound('clang',.6);S.shake=Math.max(S.shake,5);if(pt){const q=pt();sparks(q,5,'#eef3f9',c.D.dep);spray(c.D,q,-c.fa,n||5,.6);}});
const loose=(c,t)=>c.at(t,()=>{const w=c.A.thorn;if(w&&!w.off){w.off=S.t;S.hooks.sound('swoosh',2.4,{A:c.A});}});
// (it is never left out: what she was doing is over, or she is on the floor, or he is gone)
V11.step.push(()=>{for(const f of S.F){if(f&&f.hush>S.t&&S.trails[f.idx])S.trails[f.idx].length=0;const w=f&&f.thorn;if(!w)continue;if(!w.off&&(!f.action||S.t-f.action.t0>f.action.end||f.dead||f.downed||w.D.gone))w.off=S.t;if(w.off&&S.t>w.off+w.back)f.thorn=null;}});V11.duelStart.push(()=>{for(const f of S.F)if(f)f.thorn=null;});
// her arm back, and the flick of it: from d off him
const wind=(c,t,d)=>{c.me(t,at(c,d,{...COIL,c:.37,l:.98,f:.40,b:-.62,rot:1}),{...KNIFE,h:[.10,.10],w:2.5,o:[-.66,-.16],ow:2.9,t:-.88,rot:1},eOut);},flick=(c,t,d,low)=>c.me(t,at(c,d-9,{c:.41,l:low?1.02:.80,f:.66,b:-.70,rot:1}),{...KNIFE,h:[-.20,.05],w:2.6,o:low?[.92,.42]:[.96,-.16],ow:low?2.3:2.9,t:low?-.95:-.70,rot:1},eIn);
const shin=D=>()=>mix(D.p[FTF],D.p[KNF],.2),throat=D=>()=>mix(D.p[CHE],D.p[HEAD],.42);
// all her weight back on the end of it
const haulAt=(c,t,d,o)=>c.me(t,at(c,d,{c:.42,l:.14,f:.74,b:-.42,rot:1,...o}),{h:[-.16,-.02],w:2.3,o:[-.24,.16],ow:2.7,t:-.05,rot:1},eIn);
// on his back at X, drawn along the stone by his feet to X2, and what he does about it
const FLAT=[[.96,.10],[.98,.17]],along=(c,X,X2)=>{const D=c.D;for(let i=0;i<5;i++)after(.05+i*.045,()=>{for(const k of[PEL,CHE])dust(D.p[k].x,D.gr(D.p[k].x),.9,D.dep);});return[[.05,poseOf(D,c.dz,X,14,-1.50,...FLAT),lie],[.27,poseOf(D,c.dz,X2,14,-1.48,...FLAT),lie,sstep]];};
const hauled=(c,X,X2)=>{const D=c.D,f=D.facing;if(c.kd){act(D,along(c,X,X2),.30,true);return;}D.tossed=S.t+.86;act(D,[...along(c,X,X2),[.44,poseOf(D,c.dz,X2,14,-1.48,[.76,.22],[.55,.34]),lie],[.66,poseOf(D,c.dz,X2+f*4,20,-.72,[.62,.22],[.30,.26]),{h:[.2,.5],w:.6,o:[-.55,.62],t:.35,rot:1},eOut],[.90,{x:X2+f*10,c:.42,l:.46,f:.40,b:-.46,th:.3,rot:1},{h:[.40,.45],w:.8,o:[.24,.60],t:.2,rot:1},sstep],[1.28,'guard','guard',sstep]],1.30);};

// slot: where it stands in a sequence. can, want: as phrase.js has them. for: by command
const B={
  // ---------- the way in ----------
  creep:{slot:'in',n:'Creeps',want:m=>[(m.gap>150?1.1:-2)+(m.alone?.3:0),'he has not decided what she is yet'],do(c){const{A,fa}=c,g=(c.dx-c.ax)*fa,x1=Math.max(134,Math.min(g,168)),far=g-x1;
    c.me(.20,{x:c.ax+fa*far*.42,z:c.z-7,c:.36,l:1.26,f:.62,b:-.50,th:.2,rot:1},{h:[.02,-.20],w:2.6,o:[.72,.58],t:-1.12,rot:1},sstep);c.me(.42,{x:c.ax+fa*far*.9,z:c.z-3,c:.33,l:1.30,f:.30,b:-.80,th:.2,rot:1},{h:[-.10,-.12],w:2.55,o:[.40,.84],t:-1.16,rot:1},sstep);
    c.him(.24,{x:c.dx,...GUARDS},HISB);c.him(.46,{x:c.dx,c:.80,l:.12,f:.40,b:-.38},DOWNB,sstep);
    // she stops. Her hips go from side to side, once and again
    for(const[t,k]of[[.50,-1],[.57,1],[.64,-1]])c.me(t,{x:c.dx-fa*(x1+3+k*2.5),z:c.z+k*1.5,...COIL,l:1.30+k*.03,rot:1},{...DRAWN,rot:1},sstep);for(const t of[.52,.60])scrape(c,t,1);drag(c,.24,.40);c.go(.66);}},   // (and the steel of her back heel marks the stone)
  bounds:{slot:'in',n:'Two bounds',want:m=>[(m.gap>118?1.2:-1.4),'the short way there, on hands and feet'],do(c){const{A,fa}=c,x0=c.ax,x1=c.dx-fa*112,n=clamp(Math.round((x1-x0)*fa/62),1,4);lo(c,.06,(c.dx-x0)*fa+4,COIL,DRAWN);
    let t=.06;for(let i=0;i<n;i++){const a=lerp(x0,x1,i/n),b=lerp(x0,x1,(i+1)/n),z=c.z+(i%2?-10:12)*(i===n-1?0:1);const T0=t;ghost(c,T0,.2);puff(c,T0+.01,.9);rush(c,T0+.02,.9);
      c.me(t+.065,{x:lerp(a,b,.45),z,...high(c,41),l:1.40,lg:LEG.long,rot:1},{h:[.70,.10],w:2.5,o:[.86,.30],t:-1.2,rot:1},null);c.me(t+.115,{x:lerp(a,b,.80),z,...high(c,40),l:1.66,lg:[.20,.74,.05,.80],rot:1},{h:[.35,.45],w:2.9,o:[.30,.90],t:-1.3,rot:1},null);
      c.at(t+.115,()=>{const q=A.p[HAB];dust(q.x,A.gr(q.x),.7,A.dep);S.hooks.sound('thud',60);});drag(c,t+.115,t+.16);c.me(t+.17,{x:b,z,...high(c,30),l:1.30,lg:[.52,.40,.40,.44],rot:1},{h:[.1,.1],w:2.7,o:[.10,.86],t:-1.1,rot:1},null);c.me(t+.205,{x:b+fa*3,z,...COIL,rot:1},{...DRAWN,o:[.45,.8],rot:1},eOut);t+=.205;}
    c.him(t*.55,{x:c.dx,...GUARDS},HISB);c.him(t,{x:c.dx+fa*4,c:.80,l:.02,f:.40,b:-.38},DOWNB,eOut);c.go(t);}},
  dive:{slot:'in',n:'Under his swing',for:{sweep:1.4,slash:.1,overhead:-.3,thrust:-.2},can:c=>c.D.wp.len>24,want:m=>[(m.gap>92?.6:.2),'he swings where a man would be standing'],do(c){const{A,D,fa}=c,dx=c.dx;
    c.him(.14,{x:dx,c:.86,l:-.12,f:.30,b:-.38},{h:[-.22,-.55],w:-2.6,o:[.42,-.1],t:0},eOut);lo(c,.12,Math.max(96,(dx-c.ax)*fa-10),COIL,DRAWN);rush({...c,A:D,at:c.at},.22,1.5);
    c.him(.34,{x:dx-fa*10,c:.78,l:.24,f:.48,b:-.42},{h:[.84,-.28],w:-.1,o:[-.35,.1],t:.05},eIn);ghost(c,.14,.3);puff(c,.13,1);
    roll(c,.12,.40,{x0:dx-fa*Math.max(96,(dx-c.ax)*fa-10)+fa*20,x1:dx-fa*92,dive:15});c.at(.30,()=>{const q=A.p[HAB];dust(q.x,A.gr(q.x),.9,A.dep);S.hooks.sound('thud',90);});
    c.him(.52,{x:dx-fa*12,c:.76,l:.36,f:.50,b:-.42},{h:[.40,.48],w:1.35,o:[-.38,.1],t:.2},eOut);lo(c,.55,96,{c:.38,l:.96,f:.46,b:-.56},{h:[-.1,.2],w:2.6,o:[.42,.55],t:-.9});c.go(.55);c.off=true;c.near=true;}},
  // ---------- the opening ----------
  rake:{slot:'mid',n:'A rake at the thigh',for:{slash:1.2,thrust:.2,overhead:.2},can:c=>!c.low,want:m=>[.6,'his guard is up where she is not'],do(c){const{A,D,fa}=c,dx=c.dx,th=thigh(D);
    lo(c,.09,112,{c:.34,l:1.18,f:.40,b:-.72},{h:[-.42,.10],w:2.3,o:[.50,.76],t:-1.05});rush(c,.11,1.5);c.me(.18,at(c,84,{c:.34,l:1.06,f:.66,b:-.78,rot:1}),{...through(A,th,20,.30),o:[.10,.96],t:-.92,rot:1},eIn);cutAt(c,.18,th);
    c.him(.12,{x:dx,c:.80,l:.10,f:.40,b:-.38},DOWNB);c.him(.32,{x:dx+fa*4,c:.70,l:.42,f:.14,b:-.44,th:.2},{h:[.48,.28],w:.6,o:[.30,.66],t:.3},eOut);c.me(.245,at(c,76,{z:c.z-10,c:.35,l:1.04,f:.56,b:-.72,rot:1}),{h:[.62,.40],w:.8,...claw(A,()=>mix(D.p[PEL],D.p[KNF],.30),13,-.15),t:-.95,rot:1},eIn);cutAt(c,.245,()=>mix(D.p[PEL],D.p[KNF],.30),7);c.me(.30,at(c,74,{z:c.z-12,c:.34,l:1.10,f:.50,b:-.70,rot:1}),{h:[.62,.44],w:.9,o:[.30,.86],t:-1.0,rot:1},eOut);lo(c,.36,88,{z:c.z-8,c:.38,l:1.08},{h:[-.05,.2],w:2.5});c.go(.36);c.off=true;c.near=true;}},
  tendon:{slot:'mid',n:'Past his leg, and the tendon',for:{sweep:2.4,slash:.2},can:c=>!c.low&&c.D.beast!=='lizard'&&CH.kit.beyond(c,70),want:m=>[.6,'there is nothing behind his knee but him'],do(c){const{A,D,fa}=c,dx=c.dx,k=ham(D),z0=c.z,zn=c.z-16;
    // flat, by him, under the whole of his guard; the blade is behind her and goes by last
    lo(c,.08,c.near?66:104,COIL,{...DRAWN,h:[-.3,.2]});ghost(c,.08,.34);puff(c,.09,1);rush(c,.12,1.2);
    c.me(.17,{x:dx-fa*34,z:zn,...high(c,24),l:1.50,lg:LEG.long,rot:1},{h:[-.55,.18],w:2.9,...claw(A,()=>mix(D.p[KNF],D.p[FTF],.30),13,.05),t:-1.0,rot:1},null);cutAt(c,.175,()=>mix(D.p[KNF],D.p[FTF],.30),7);c.me(.25,{x:dx+fa*16,z:zn,...high(c,19),l:1.56,lg:LEG.long,rot:1},{h:()=>{const q=k();return{x:q.x-fa*2,y:q.y+3};},w:2.95,o:[.60,.50],ow:.3,t:-.9,rot:1},null);cutAt(c,.25,k,12);
    c.at(.25,()=>{S.shake=Math.max(S.shake,4);});c.him(.18,{x:dx,c:.80,l:.12,f:.38,b:-.38},DOWNB);
    // and round on her hand, to have him in front of her again
    c.me(.33,{x:dx+fa*50,z:lerp(zn,z0,.5),...high(c,24),l:1.40,lg:[.35,.55,.2,.62],rot:1},{h:[.35,-.3],w:-.6,o:[.30,.86],t:-.7,rot:1},null);c.at(.335,()=>{A.facing=-fa;});c.at(.36,()=>{puff({...c,at:(t,f)=>f()},0,1.1);});
    c.me(.42,{x:dx+fa*56,z:z0,c:.36,l:1.05,f:.48,b:-.72,th:.25,rot:1},{h:[-.2,-.05],w:2.5,o:[.44,.84],t:-.95,rot:1},eOut);
    c.him(.40,{x:dx-fa*3,c:.44,l:.18,f:.34,b:-.50,th:.2},{h:[.45,.35],w:.7,o:[.30,.50],t:.1},eIn);c.at(.39,()=>{dust(D.p[KNB].x,D.gr(D.p[KNB].x),1.1,D.dep);S.hooks.sound('thud',220);});c.him(.52,{x:dx-fa*3,c:.42,l:.26,f:.34,b:-.52,th:.2},{h:[.45,.45],w:.9,o:[.20,.62],t:.2});
    c.go(.46);c.off=c.low=c.behind=c.near=true;c.fa=-fa;}},
  // (on her hands, her back to him, and the heel comes over her own head like a scorpion's sting)
  sting:{slot:'mid',n:'A heel, over her own head',for:{overhead:1.7,slash:.5,thrust:.3},can:c=>!c.low,want:m=>[.7,'he is watching her hands'],do(c){const{D,fa}=c,dx=c.dx,Tk=scorpion(c,.08,collar(D),{deep:1});
    c.him(.16,{x:dx,...GUARDS},DOWNB);c.him(Tk-.02,{x:dx+fa*2,c:.84,l:-.06,f:.38,b:-.38},{h:[.46,.10],w:.2,o:[.36,-.2],t:-.15},eOut);bite(c,Tk,collar(D),9,440);
    // it stays in him, and brings him down with it
    c.him(Tk+.10,{x:dx-fa*3,c:.68,l:.30,f:.36,b:-.44},{h:[.44,.40],w:.8,o:[.30,.30],t:.35},eOut);c.him(Tk+.22,{x:dx-fa*3,c:.46,l:.36,f:.34,b:-.50,th:.2},{h:[.42,.48],w:.9,o:[.24,.50],t:.3},eIn);c.at(Tk+.21,()=>{dust(D.p[KNB].x,D.gr(D.p[KNB].x),1.1,D.dep);S.hooks.sound('thud',240);});c.go(Tk+.36);c.off=c.near=c.low=true;}},
  hook:{slot:'mid',n:'A heel round his ankle',for:{sweep:2.3,slash:.5,overhead:.2},can:c=>!c.low&&c.D.beast!=='lizard',want:()=>[.6,'all of him is standing on it'],do(c){const{A,D,fa}=c,dx=c.dx,k=ankle(D);
    lo(c,.07,c.near?98:108,{...COIL,c:.34},{h:[-.1,.3],w:2.9,o:[.42,.86],t:-1.0});turnOn(c,.07,.23,.38,.53);rush(c,.10,1.3);puff(c,.08,.9);ghost(c,.07,.24);spur(c,1,.12,.40);
    // down on both hands and round with her back to him, the leg out along the floor and past him, and the heel comes home
    const P=(x,h,l,F,B)=>pose(c,x,h,l,F,B),H={h:round(A,palm(A,dx-fa*150)),w:3.2,ow:-.05,o:round(A,palm(A,dx-fa*138)),t:-.5,rot:1},near=round(A,sole(A,dx-fa*92));
    c.me(.15,P(dx-fa*112,38,1.62,sole(A,dx-fa*108),[-.86,.34]),{h:[.45,.62],w:3.2,o:[.30,.70],t:-.7,rot:1},null);c.me(.23,P(dx-fa*137,40,1.72,near,to(round(A,()=>({x:dx-fa*12,y:A.gr(dx)-12})),-.90,.36)),H,eOut);
    c.him(.22,{x:dx,c:.82,l:.08,f:.38,b:-.38},DOWNB);bite(c,.27,k,8,300);c.me(.35,P(dx-fa*141,38,1.74,near,to(round(A,()=>({x:dx-fa*50,y:A.gr(dx)-10})),-.60,.36)),H,eIn);for(const t of[.29,.33])scrape(c,t,1,true);
    c.him(.36,{x:dx-fa*2,c:.50,l:-.10,f:.72,b:-.34,th:.2},{h:[.50,-.2],w:-.3,o:[.44,-.3],t:-.2},eIn);c.at(.37,()=>{dust(D.p[KNB].x,D.gr(D.p[KNB].x),1.2,D.dep);S.hooks.sound('thud',260);S.shake=Math.max(S.shake,5);});c.him(.48,{x:dx-fa*2,c:.44,l:.24,f:.44,b:-.48,th:.2},{h:[.45,.38],w:.7,o:[.26,.56],t:.2},eOut);
    c.me(.45,P(dx-fa*114,34,1.55,[.20,.44],[-.50,.44]),{h:[.42,.60],w:3.0,o:[.34,.74],t:-.8,rot:1},null);c.me(.53,at(c,96,{...COIL,c:.36,rot:1}),{...DRAWN,rot:1},eOut);c.go(.53);c.low=c.near=c.off=true;}},
  nail:{slot:'mid',n:'A heel through his foot',for:{thrust:1.3,slash:.7,sweep:.5},can:c=>!c.low&&c.D.beast!=='lizard',want:(m,c)=>[c.near?1.1:.5,'he can not step back from her now'],do(c){const{A,D,fa}=c,dx=c.dx,k=instep(D);
    lo(c,.07,c.near?88:104,COIL,DRAWN);rush(c,.10,.9);spur(c,0,.12,.42);c.me(.17,pose(c,dx-fa*78,60,.62,[.52,.06],sole(A,dx-fa*108)),{h:[-.34,-.10],w:2.3,o:[.50,.42],t:-.5,rot:1},eOut);c.him(.16,{x:dx,...GUARDS},HISB);
    c.me(.245,pose(c,dx-fa*70,50,.86,heel(A,k,6),sole(A,dx-fa*108)),{h:[-.40,.05],w:2.2,...claw(A,()=>D.p[HAF],14,-.35),t:-.75,rot:1},eIn);bite(c,.245,k,10,520);c.at(.25,()=>{S.shake=Math.max(S.shake,8);dust(k().x,D.gr(k().x),1.1,D.dep);});
    c.him(.25,{x:dx,c:.80,l:.06,f:.38,b:-.38},DOWNB);c.him(.35,{x:dx-fa*4,c:.70,l:.50,f:.38,b:-.42},{h:[.46,.42],w:.7,o:[.40,.55],t:.55},eOut);c.me(.36,pose(c,dx-fa*70,44,1.0,heel(A,k,6),sole(A,dx-fa*108)),{h:[-.44,.20],w:1.9,...claw(A,()=>D.p[HAF],14,-.05),t:-.9,rot:1},eOut);c.go(.37);c.off=c.near=c.pin=true;}},

  // (in under him feet first, both legs round the one he is standing on, and she turns over)
  snare:{slot:'mid',n:'Both her legs round one of his',for:{sweep:1.6,overhead:.9,thrust:.3},can:c=>!c.low&&!c.D.beast,want:()=>[.6,'he has two, and he is standing on one'],do(c){const{A,D,fa}=c,dx=c.dx;
    lo(c,.07,c.near?104:120,COIL,DRAWN);puff(c,.08,1.1);ghost(c,.08,.3);rush(c,.10,1.3);c.me(.16,pose(c,dx-fa*82,34,-.72,[.84,.10],[.80,.36]),{h:[.30,-.35],w:-.9,ow:-.05,o:palm(A,dx-fa*136),t:.35,rot:1},null);scrape(c,.15,1);
    c.me(.23,pose(c,dx-fa*60,28,-1.12,to(hk(A,dx-fa*4,40),.8,-.1),to(hk(A,dx-fa*16,17),.7,.3)),{h:[.32,-.40],w:-1.0,ow:-.05,o:palm(A,dx-fa*122),t:.5,rot:1},eOut);c.him(.22,{x:dx,...GUARDS},DOWNB);c.at(.235,()=>{S.hooks.sound('thud',220);S.shake=Math.max(S.shake,4);});
    // she turns, and his leg goes with her
    c.me(.35,pose(c,dx-fa*68,25,-1.20,to(hk(A,dx-fa*34,22),.7,.2),to(hk(A,dx-fa*46,9),.6,.4)),{h:[.10,-.60],w:-1.4,ow:-.05,o:palm(A,dx-fa*130),t:.45,rot:1},eIn);c.him(.32,{x:dx-fa*3,c:.66,l:.30,f:.66,b:-.36},{h:[.50,-.15],w:-.2,o:[.50,-.30],t:.1},eIn);
    c.him(.44,{x:dx-fa*6,c:.42,l:.74,f:.42,b:-.62,th:.2},{h:[.55,.45],w:.5,o:()=>({x:D.p[CHE].x+D.facing*26,y:D.gr(D.p[CHE].x)-4}),t:-.15},eIn);c.at(.44,()=>{for(const i of[KNB,HAB])dust(D.p[i].x,D.gr(D.p[i].x),1.1,D.dep);S.hooks.sound('thud',320);S.shake=Math.max(S.shake,7);});
    c.me(.46,pose(c,dx-fa*78,28,-.45,[.50,.20],[.20,.34]),{h:[-.1,.1],w:1.8,o:[-.40,.70],t:.1,rot:1},null);c.me(.57,at(c,96,{...COIL,x:dx-fa*96,c:.35,rot:1}),{...DRAWN,rot:1},eOut);c.stay(.57);c.go(.57);c.dx=dx-fa*2;c.low=c.near=c.off=true;}},
  // (what two of them are for: the left takes his blade and keeps it, and the right goes in where it was)
  trap:{slot:'mid',n:'One keeps his blade, one opens his arm',for:{thrust:1.1,slash:.9,overhead:.5},can:c=>!c.low&&!c.off&&c.D.wp.len>24,want:m=>[.6,'he has one, and she has two'],do(c){const{A,D,fa}=c,dx=c.dx,bl=blade(D,.46),arm=()=>mix(D.p[ELF],D.p[HAF],.25);
    lo(c,.07,c.near?96:110,COIL,DRAWN);rush(c,.10,1.2);puff(c,.09,.8);c.him(.12,{x:dx,...GUARDS},{h:[.52,-.05],w:-.35,o:[.28,.04],t:0});
    c.me(.17,at(c,88,{c:.46,l:.74,f:.52,b:-.62,rot:1}),{h:[-.40,-.10],w:2.0,...claw(A,bl,14,-1.05),t:-.5,rot:1},eIn);c.at(.17,()=>{clash(bl(),D);S.hooks.sound('clang',.7);});
    // down with it, to the floor
    c.him(.28,{x:dx-fa*3,c:.76,l:.26,f:.42,b:-.42},{h:[.52,.50],w:.75,o:[.22,.10],t:.25},eOut);c.me(.28,at(c,80,{c:.40,l:.92,f:.58,b:-.62,rot:1}),{h:[-.30,-.30],w:1.7,...claw(A,bl,13,-.20),t:-.65,rot:1},eOut);
    c.me(.35,at(c,72,{c:.42,l:.88,f:.66,b:-.64,rot:1}),{...through(A,arm,18,-.25),...claw(A,bl,13,.05),t:-.6,rot:1},eIn);cutAt(c,.35,arm,11);c.him(.34,{x:dx-fa*3,c:.76,l:.28,f:.42,b:-.42},{h:[.52,.52],w:.80,o:[.22,.10],t:.25});
    c.him(.46,{x:dx+fa*2,c:.76,l:-.06,f:.40,b:-.40},{h:[.30,.46],w:1.25,o:[.34,.16],t:-.15},eOut);c.me(.45,at(c,80,{...COIL,c:.36,rot:1}),{...DRAWN,rot:1},eOut);c.go(.45);c.off=c.near=true;}},

  // ---------- the strike (one of these to a sequence; the rules' answer lands with it) ----------
  // An Overhead: once right over, and the point comes down with all of her behind it
  somer:{slot:'cut',n:'Once over, and down',as:'overhead',for:{overhead:3},can:c=>!c.behind,want:()=>[.8,'nobody guards the sky'],do(c){const{A,D,fa}=c,dx=c.dx,pt=top(D),pt2=near(D),g=Math.max(c.near?104:128,Math.min(168,(dx-c.ax)*fa));
    lo(c,c.near?.12:.08,g+6,COIL,DRAWN);const t0=c.near?.12:.08,T=.40;puff(c,t0+.02,1.2);ghost(c,t0+.02,.44);rush(c,t0+.05,1);c.at(t0+.01,()=>S.hooks.sound('vault',1));
    fly(c,t0,T,{x0:dx-fa*(g-34),h0:52,x1:dx-fa*56,h1:88,top:140,l0:1.0,l1:TAU2+.18,turn:quickMid,legs:[[0,LEG.off],[.22,LEG.ball],[.68,LEG.ball],[1,[.34,.72,.05,.80]]],
      knife:[[0,[.5,-.6,1.2]],[.25,[.26,.28,2.5]],[.62,[.20,.10,2.4]],[.86,[.02,-.92,1.0]],[1,[.10,-.98,1.05]]],free:[[0,[.6,-.7]],[.25,[.50,.45]],[.66,[.50,.45]],[.86,[.24,-.86]],[1,[.30,-.90]]],claw:[[0,[.7]],[.25,[2.1]],[.66,[2.1]],[.86,[.95]],[1,[.90]]],nod:[[0,[-.5]],[.25,[.8]],[.66,[.8]],[1,[.1]]]});
    c.at(t0+.17,()=>{if(!reduceMotion)S.slowT=Math.max(S.slowT,.13);});c.him(t0+.10,{x:dx,...GUARDS},DOWNB);c.him(t0+.30,{x:dx+fa*3,c:.86,l:-.22,f:.42,b:-.34},{h:[.40,-.40],w:-1.0,o:[.36,-.46],t:-.40},eOut);
    const Tk=t0+T+.055;c.me(Tk,at(c,60,{c:.62,l:.72,f:.44,b:-.42,rot:1}),{...through(A,pt,20,1.30),...claw(A,pt2,17,1.10),t:-.4,rot:1},eIn);c.Tk=c.t+Tk;c.C=pt;c.at(Tk+.02,()=>spray(D,pt2(),-fa,8,.8));c.him(Tk,{x:dx+fa*3,c:.82,l:-.12,f:.42,b:-.36},{h:[.40,-.36],w:-1.0,o:[.36,-.46],t:-.34});
    c.at(Tk+.005,()=>{S.shake=Math.max(S.shake,9);S.freeze=Math.max(S.freeze,.07);S.hooks.sound('thud',440);for(const i of[FTF,FTB])dust(D.p[i].x,D.gr(D.p[i].x),1,D.dep);});
    // her weight takes the pair of them down
    const X=dx+fa*8;c.me(Tk+.15,{x:X-fa*56,z:c.z,c:.40,l:.80,f:.42,b:-.52,rot:1},{...through(A,pt,16,1.42),...claw(A,pt2,15,1.20),t:-.5,rot:1},eOut);c.me(Tk+.30,{x:X-fa*56,z:c.z,c:.38,l:.84,f:.42,b:-.52,rot:1},{...through(A,pt,16,1.42),...claw(A,pt2,15,1.20),t:-.55,rot:1});c.go(Tk+.30);c.near=c.low=true;c.on=true;
    c.Dend=X;c.live=()=>{act(D,[[.12,{x:X-fa*2,c:.48,l:-.04,f:.34,b:-.48,th:.2},{h:[.36,.30],w:.9,o:[.30,-.45],t:-.25},eOut],[.34,{x:X-fa*2,c:.44,l:.06,f:.34,b:-.50,th:.2},{h:[.34,.44],w:1.1,o:[.26,-.42],t:-.1}],[.62,{x:X+fa*2,c:.60,l:.22,f:.36,b:-.44},{h:[.34,.40],w:1,o:[.14,.10],t:.3},sstep],[1.05,'guard','guard']],c.kd?.5:1.06,c.kd);};
    c.dead=()=>{const q=pt();spray(D,q,fa,20,1.1);dying(D,.62,[[.12,{x:X-fa*2,c:.46,l:-.06,f:.34,b:-.48,th:.2},{h:[.30,.40],w:1.1,o:[.30,-.5],t:-.35},eOut],[.36,{x:X-fa*2,c:.42,l:0,f:.32,b:-.50,th:.2},{h:[.20,.55],w:1.3,o:[.24,-.30],t:-.2}],[.62,{x:X,c:.40,l:.1,f:.30,b:-.50,th:.2},{h:[.16,.62],w:1.4,o:[.16,.3],t:.4}]],()=>push(D,fa*150,-10,TOP));if(gore())D.fountain={t0:S.t+.28,until:S.t+.75,from:'neck',ang:Math.atan2(-.8,-fa*.4),spread:.4};};}},
  // a Thrust: she leaves the floor flat, both hands in front of her, and he goes over backward under her
  pounce:{slot:'cut',n:'The pounce',as:'thrust',for:{thrust:3,slash:.4},can:c=>!c.behind,want:()=>[.9,'he has stopped moving, and that is what she was waiting for'],do(c){const{A,D,fa}=c,dx=c.dx,pt=()=>{const q=mix(D.p[PEL],D.p[CHE],.78);return{x:q.x+D.facing*4,y:q.y};},hook=near(D),g=Math.max(c.near?96:120,Math.min(164,(dx-c.ax)*fa)),t0=c.near?.12:.10,T=.24;
    lo(c,t0,g+7,{...COIL,c:.29},DRAWN);puff(c,t0+.01,1.3);ghost(c,t0+.01,.3);rush(c,t0+.02,1.2);c.at(t0,()=>S.hooks.sound('vault',1));
    fly(c,t0,T,{x0:dx-fa*(g-40),h0:52,x1:dx-fa*50,h1:104,top:106,l0:1.18,l1:.62,legs:[[0,LEG.off],[.45,LEG.long],[1,[.62,.42,.46,.50]]],knife:[[0,[-.2,-.6,1.9]],[.6,[-.1,-.9,1.6]],[1,[.2,-.80,1.35]]],free:[[0,[.4,-.8]],[.6,[.2,-.98]],[1,[.7,-.55]]],claw:[[0,[-.6]],[.6,[-.2]],[1,[.35]]],nod:[[0,[-.8]],[1,[-.2]]]});cutAt(c,t0+T+.01,hook,8);
    c.him(t0+.04,{x:dx,...GUARDS},DOWNB);c.him(t0+.18,{x:dx+fa*3,c:.80,l:-.16,f:.42,b:-.36},{h:[.46,-.20],w:-.9,o:[.42,-.35],t:-.2},eOut);
    if(c.wound){const Tk=t0+T+.035;c.Tk=c.t+Tk;c.C=pt;c.me(Tk,{x:dx-fa*54,z:c.z,...high(c,78),l:.56,lg:[.66,.36,.50,.46],rot:1},{...through(A,pt,20,.85),...claw(A,hook,17,.75),t:-.2,rot:1},eIn);c.him(Tk,{x:dx+fa*3,c:.80,l:-.14,f:.42,b:-.36},{h:[.46,-.2],w:-.9,o:[.42,-.35],t:-.2});
      c.at(Tk,()=>{S.shake=Math.max(S.shake,9);S.freeze=Math.max(S.freeze,.07);S.hooks.sound('thud',480);});const X=clampSt(D,dx+fa*(c.kd?22:40));
      c.me(Tk+.10,{x:dx-fa*34,z:c.z,...high(c,72),l:.50,lg:[.66,.30,.52,.40],rot:1},{...through(A,pt,16,1.0),...claw(A,hook,15,.90),t:-.25,rot:1});c.go(Tk+.11);c.on=c.up=true;c.Dend=X;
      c.live=()=>act(D,[[.10,{x:lerp(dx,X,.55),c:.78,l:-.42,f:.46,b:-.10,th:.4},{h:[.36,-.6],w:-1.5,o:[.5,-.5],t:-.4},eOut],[.24,{x:X-fa*4,c:.66,l:-.36,f:.50,b:-.26,th:.4},{h:[.40,-.2],w:-.9,o:[.5,-.4],t:-.3},eOut],[.48,{x:X,c:.68,l:.18,f:.40,b:-.44},{h:[.38,.3],w:.7,o:[.14,.20],t:.25},eOut],[.95,'guard','guard']],c.kd?.26:.96,c.kd);return;}
    // carried over on to his back, and she is on him when he gets there
    const L=t0+T+.02,X=dx+fa*20,hook2=()=>({x:D.p[CHE].x+fa*7,y:D.p[CHE].y-3});c.at(L,()=>{const q=chest(D)();flash(q,20,'#fff1c9',D.dep);S.hooks.sound('thud',460);S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.06);});
    c.him(L,{x:dx+fa*3,c:.80,l:-.16,f:.42,b:-.36},{h:[.46,-.20],w:-.9,o:[.42,-.35],t:-.2});c.him(L+.12,{x:dx+fa*14,c:.56,up:4,l:-.80,lg:[.30,.80,.12,.84]},{h:[.3,-.8],w:-1.8,o:[.5,-.8],t:.1},null);c.him(L+.21,{x:X,c:.12,up:3,l:-1.46,lg:[.34,.72,.20,.80]},{h:[-.1,-.9],w:-2.6,o:[.4,-.8],t:.25},eIn);
    c.me(L+.10,{x:dx-fa*24,z:c.z,...high(c,76),l:.72,lg:[.66,.24,.52,.32],rot:1},{h:[-.1,-.85],w:1.2,...claw(A,hook,16,.9),t:-.3,rot:1},null);c.me(L+.21,{x:X-fa*6,z:c.z,...high(c,38),l:.92,lg:[.50,.22,.40,.28],rot:1},{h:[-.05,-.85],w:1.3,...claw(A,hook2,14,1.25),t:-.5,rot:1},eIn);
    c.at(L+.21,()=>{const q=D.p[CHE];dust(q.x,D.gr(q.x),1.4,D.dep);dust(D.p[PEL].x,D.gr(D.p[PEL].x),1.1,D.dep);S.hooks.sound('thud',520);S.shake=Math.max(S.shake,9);});
    const heart=()=>({x:D.p[CHE].x-fa*8,y:D.p[CHE].y-3}),on2={x:X-fa*4,z:c.z,c:.36,f:.46,b:-.34,th:.5,rot:1};c.stay(L+.21);c.stay(L+.50);
    c.me(L+.36,{...on2,l:.70},{h:[.02,-1.0],w:1.35,...claw(A,hook2,14,1.35),t:-.35,rot:1},eOut);c.me(L+.46,{...on2,l:1.12},{...through(A,heart,22,1.45),...claw(A,hook2,14,1.35),t:-.7,rot:1},eIn);c.Tk=c.t+L+.46;c.C=heart;c.at(L+.46,()=>{S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.08);wet(A,D,16);});
    c.me(L+.66,{...on2,l:1.14},{...through(A,heart,22,1.45),...claw(A,hook2,14,1.35),t:-.75,rot:1});c.go(L+.66);c.on=c.laid=true;c.near=true;c.dead=()=>{const q=heart();spray(D,q,fa,20,1);D.action=null;D.motor=.2;after(.12,()=>{D.motor=0;});};}},
  // a Slash: across him on the way by, and the floor takes her on
  by:{slot:'cut',n:'Across him, going by',as:'slash',for:{slash:3},can:c=>!c.behind&&CH.kit.beyond(c,136),want:()=>[.9,'she does not stop at him, she goes through where he is'],do(c){const{A,D,fa}=c,dx=c.dx,pt=ribs(D),zn=c.z-15,t0=.09;
    lo(c,t0,c.near?100:Math.max(112,Math.min(150,(dx-c.ax)*fa)),COIL,{...DRAWN,h:[-.44,.05],w:2.2});ghost(c,t0,.5);puff(c,t0+.01,1.2);rush(c,t0+.03,1.7);
    const Tk=t0+.12;c.me(Tk,{x:dx-fa*48,z:zn,c:.50,l:.98,f:.74,b:-.66,rot:1},{...through(A,pt,20,-.12),o:[-.30,.46],t:-.75,rot:1},eIn);c.Tk=c.t+Tk+.005;c.C=pt;c.him(Tk,{x:dx,c:.82,l:.02,f:.38,b:-.38},{h:[.44,-.10],w:-.6,o:[.30,-.05],t:.1});
    c.me(Tk+.045,{x:dx-fa*16,z:zn,...high(c,49),l:1.12,lg:LEG.off,rot:1},{h:[.60,.20],w:.5,...claw(A,thigh(D),12,.1),t:-.7,rot:1},null);cutAt(c,Tk+.05,thigh(D),9);
    c.me(Tk+.07,{x:dx+fa*6,z:zn,...high(c,48),l:1.24,lg:LEG.off,rot:1},{h:[.50,.40],w:.9,o:[.50,.70],t:-.6,rot:1},null);
    roll(c,Tk+.07,.34,{x0:dx+fa*28,x1:dx+fa*122,z0:zn,z1:c.dz,l0:1.24,l1:TAU2+.75});const e=Tk+.41;c.at(e-.02,()=>{A.facing=-fa;});c.me(e+.09,{x:dx+fa*132,z:c.dz,c:.35,l:1.12,f:.46,b:-.80,rot:1},{h:[-.24,-.05],w:2.5,o:[.46,.80],t:-1.0,rot:1},eOut);
    // (her hand down to stop her, and the mark it leaves)
    for(const t of[e+.02,e+.06,e+.11])c.at(t,()=>{const q=A.p[HAB];dust(q.x,A.gr(q.x),.8,A.dep);});c.me(e+.20,{x:dx+fa*138,z:c.dz,c:.34,l:1.16,f:.44,b:-.84,rot:1},{h:[-.24,-.05],w:2.5,o:[.44,.84],t:-1.02,rot:1},eOut);c.go(e+.20);c.fa=-fa;c.behind=c.far=c.gone=true;c.cross=true;
    c.Dend=dx+fa*2;c.live=()=>act(D,[[.12,{x:dx+fa*2,c:.78,l:.30,f:.30,b:-.36,th:.3},{h:[.42,.26],w:.6,o:[.10,.42],t:.3},eOut],[.40,{x:dx+fa*2,c:.72,l:.40,f:.28,b:-.38,th:.3},{h:[.36,.40],w:.9,o:[.08,.44],t:.35}],[.85,'guard','guard']],c.kd?.42:.86,c.kd);
    c.dead=()=>{const q=pt();spray(D,q,fa,22,1.1);dying(D,.74,[[.12,{x:dx+fa*2,c:.82,l:.24},{h:[.30,.40],w:.9,o:[.12,.42],t:.3},eOut],[.42,{x:dx+fa*2,c:.80,l:.26},{h:[.24,.55],w:1.2,o:[.10,.44],t:.35}],[.72,{x:dx,c:.46,l:.36,f:.10,b:-.5},{h:[.2,.62],w:1.4,o:[.10,.46],t:.5},eIn]],()=>push(D,-fa*40,-10,TOP));};}},
  // a Sweep, from inside his guard: all of her straight up off the floor, the point first
  risen:{slot:'cut',n:'Up from the floor',as:'thrust',for:{sweep:2.6,thrust:.6},can:c=>!c.behind&&!!c.near,want:(m,c)=>[1.2+(c.pin?1.6:0),'she is under his guard, and he is looking over it'],do(c){const{A,D,fa}=c,dx=c.dx,pt=jaw(D);
    lo(c,.09,c.pin?74:88,{c:.27,l:1.0,f:.40,b:-.46},{h:[-.22,.30],w:1.2,o:[.30,.60],ow:-.3,t:-.8});rush(c,.10,1.5);puff(c,.11,1.2);ghost(c,.1,.24);c.me(.15,{x:dx-fa*(c.pin?56:60),z:c.z,...high(c,62),l:.52,lg:[.26,.72,-.28,.80],rot:1},{h:[-.10,.35],w:-.6,...claw(A,belly(D),15,-.45),t:-.5,rot:1},eIn);cutAt(c,.15,belly(D),9);
    c.me(.20,{x:dx-fa*44,z:c.z,...high(c,96),l:.02,lg:[.10,.94,-.18,.92],rot:1},{...through(A,pt,20,-1.38),...claw(A,belly(D),17,-.55),t:-.25,rot:1},eIn);c.Tk=c.t+.20;c.C=pt;c.him(.195,{x:dx,c:.80,l:.10,f:.38,b:-.38},DOWNB);c.at(.205,()=>{S.shake=Math.max(S.shake,7);S.freeze=Math.max(S.freeze,.07);S.hooks.sound('thud',400);});
    c.me(.34,{x:dx-fa*42,z:c.z,...high(c,104),l:-.12,lg:[.34,.66,-.10,.86],rot:1},{h:[.34,-1.0],w:-1.5,o:[.35,.1],t:-.35,rot:1},eOut);c.me(.52,{x:dx-fa*64,z:c.z,c:.40,l:.92,f:.44,b:-.58,rot:1},{h:[.1,-.1],w:2.6,o:[.44,.70],t:-.85,rot:1},eIn);puff(c,.51,1);c.go(.54);c.low=true;
    const X=dx+fa*20;c.Dend=X;c.live=()=>act(D,[[.10,{x:dx+fa*5,c:.94,l:-.40,f:.40,b:-.28,th:.3},{h:[.36,-.7],w:-1.8,o:[.44,-.6],t:-.6},eOut],[.30,{x:X,c:.78,l:-.30,f:.46,b:-.34},{h:[.40,-.1],w:-.7,o:[.20,-.45],t:-.4},eOut],[.60,{x:X,c:.76,l:.10,f:.40,b:-.42},{h:[.40,.2],w:.4,o:[.16,-.35],t:.2},sstep],[1,'guard','guard']],c.kd?.3:1.02,c.kd);
    c.dead=()=>{const q=pt();spray(D,q,-fa,22,1.1);if(gore())D.fountain={t0:S.t+.1,until:S.t+.7,from:'neck',ang:-1.4,spread:.5};dying(D,.40,[[.10,{x:dx+fa*4,c:.98,l:-.30,f:.34,b:-.26,th:.5},{h:[.3,-.6],w:-1.9,o:[.4,-.6],t:-.6},eOut],[.38,{x:dx+fa*8,c:.90,l:-.40,f:.34,b:-.30,th:.5},{h:[.2,.3],w:-.5,o:[.3,.3],t:-.7}]],()=>push(D,fa*190,-20,TOP));};}},
  // a Thrust: up him, blade over blade, as a leopard goes up a tree; and at the top of him there is his neck
  climb:{slot:'cut',n:'Up him, blade over blade',as:'thrust',for:{thrust:2.5,overhead:.9,slash:.5},can:c=>!c.behind&&!c.low,want:()=>[.9,'he is the tallest thing here'],do(c){const{A,D,fa}=c,dx=c.dx,th=thigh(D),rb=ribs(D),sh=near(D),pt=top(D),g=Math.max(c.near?98:112,Math.min(140,(dx-c.ax)*fa)),foot=to(heel(A,()=>({x:D.p[PEL].x-fa*3,y:D.p[PEL].y+12}),5),.55,.5),hung=[-.18,.86],P=(x,h,l,F,B)=>pose(c,dx-fa*x,h,l,F,B);
    lo(c,.08,g,{...COIL,c:.29},DRAWN);puff(c,.09,1.2);ghost(c,.09,.4);rush(c,.10,1.1);c.at(.08,()=>S.hooks.sound('vault',.8));c.him(.10,{x:dx,...GUARDS},DOWNB);
    const bit=(t,q,n,v)=>{cutAt(c,t,q,n);c.at(t,()=>{S.hooks.sound('thud',v);S.shake=Math.max(S.shake,5);});};
    c.me(.17,P(70,58,.62,[.42,.62],[-.40,.80]),{h:[-.30,-.45],w:1.2,...claw(A,th,17,.30),t:-.45,rot:1},eIn);bit(.17,th,9,320);c.him(.17,{x:dx,c:.80,l:.10,f:.42,b:-.40},DOWNB);
    c.me(.27,P(58,80,.36,foot,hung),{...through(A,rb,18,.35),...claw(A,th,15,.75),t:-.35,rot:1},eIn);bit(.27,rb,9,360);c.him(.27,{x:dx+fa*2,c:.78,l:.24,f:.44,b:-.42},{h:[.44,.40],w:.8,o:[.30,.30],t:.2},eOut);spur(c,0,.20,.62);
    c.me(.37,P(50,99,.30,foot,hung),{...through(A,rb,15,.95),...claw(A,sh,17,.45),t:-.3,rot:1},eIn);bit(.37,sh,9,400);c.him(.37,{x:dx+fa*3,c:.76,l:.02,f:.46,b:-.42},{h:[.40,.44],w:.95,o:[.30,-.10],t:-.1},eOut);
    c.me(.43,P(46,108,.20,foot,hung),{h:[.08,-.98],w:1.0,...claw(A,sh,15,.75),t:-.2,rot:1},eOut);const Tk=.50;c.me(Tk,P(46,108,.52,foot,[-.30,.80]),{...through(A,pt,20,1.20),...claw(A,sh,15,.80),t:-.4,rot:1},eIn);c.Tk=c.t+Tk;c.C=pt;
    c.him(Tk,{x:dx+fa*4,c:.74,l:-.08,f:.48,b:-.42},{h:[.36,.46],w:1.05,o:[.34,-.30],t:-.25});c.at(Tk+.005,()=>{S.shake=Math.max(S.shake,9);S.freeze=Math.max(S.freeze,.075);S.hooks.sound('thud',460);});
    c.me(Tk+.11,P(44,102,.56,foot,[-.30,.80]),{...through(A,pt,17,1.28),...claw(A,sh,14,.85),t:-.45,rot:1},eOut);c.go(Tk+.11);c.on=c.up=true;const X=clampSt(D,dx+fa*(c.kd?20:34));c.Dend=X;
    c.live=()=>act(D,[[.10,{x:dx+fa*6,c:.72,l:-.06,f:.48,b:-.42},{h:[.34,.48],w:1.1,o:[.34,-.36],t:-.3}],[.26,{x:X-fa*4,c:.66,l:-.28,f:.50,b:-.30,th:.3},{h:[.40,-.1],w:-.6,o:[.40,-.45],t:-.4},eOut],[.52,{x:X,c:.62,l:.36,f:.40,b:-.46},{h:[.38,.42],w:.8,o:[.06,.16],t:.3},eOut],[1.02,'guard','guard']],c.kd?.28:1.04,c.kd);
    // (dead, he goes down with her on him)
    if(c.kill){c.me(.16,P(42,84,.62,foot,[-.24,.72]),{...through(A,pt,16,1.30),...claw(A,sh,14,.9),t:-.5,rot:1},null);c.me(.34,P(40,56,.86,[.30,.40],[-.22,.52]),{...through(A,pt,16,1.32),...claw(A,sh,14,1.0),t:-.7,rot:1},eIn);puff(c,.34,1.2);c.me(.46,P(52,40,1.0,[.34,.36],[-.30,.40]),{h:[-.05,-.30],w:2.2,o:[.50,.40],ow:.4,t:-.9,rot:1},eOut);c.go(.46);c.up=false;c.near=true;}
    c.dead=()=>{const q=pt();spray(D,q,fa,22,1.1);if(gore())D.fountain={t0:S.t+.42,until:S.t+.95,from:'neck',ang:Math.atan2(-.8,-fa*.4),spread:.5};dying(D,.46,[[.12,{x:dx+fa*5,c:.68,l:-.10,f:.48,b:-.42},{h:[.24,.55],w:1.2,o:[.24,-.2],t:-.35}],[.32,{x:dx+fa*6,c:.44,l:-.14,f:.36,b:-.48,th:.3},{h:[.16,.62],w:1.3,o:[.16,.2],t:-.4},eIn],[.46,{x:dx+fa*8,c:.42,l:-.24,f:.36,b:-.46,th:.3},{h:[.12,.64],w:1.35,o:[.12,.4],t:-.5}]],()=>push(D,fa*150,-10,TOP));};}},
  // a Slash or an Overhead: over him in a ball, twice round, with a blade out of either end of it
  saw:{slot:'cut',n:'Over him, twice round',as:'slash',for:{slash:2.3,overhead:2},can:c=>!c.behind&&!c.low&&CH.kit.beyond(c,140),want:()=>[.9,'there is no side of him she is not on'],do(c){const{A,D,fa}=c,dx=c.dx,face=()=>({x:D.p[HEAD].x+D.facing*7,y:D.p[HEAD].y+3}),front=()=>{const q=mix(D.p[PEL],D.p[CHE],.7);return{x:q.x+D.facing*6,y:q.y};},back=()=>{const q=mix(D.p[PEL],D.p[CHE],.8);return{x:q.x-D.facing*6,y:q.y};},g=Math.max(c.near?104:122,Math.min(158,(dx-c.ax)*fa)),t0=.09,T=.46;
    lo(c,t0,g+6,{...COIL,c:.29},DRAWN);puff(c,t0+.01,1.4);ghost(c,t0+.01,T);rush(c,t0+.05,1.2);rush(c,t0+.20,1.6);rush(c,t0+.32,1.4);c.at(t0+.01,()=>S.hooks.sound('vault',1.1));
    const BALL={r:[.34,-.86,-1.30],l:[.20,.92]};
    fly(c,t0,T,{x0:dx-fa*(g-34),h0:54,x1:dx+fa*86,h1:50,top:168,l0:1.05,l1:TAU2*2+1.05,z0:c.z,z1:c.dz,go:u=>u<.30?u*.92:.276+(u-.30)*1.034,legs:[[0,LEG.off],[.14,LEG.ball],[.84,LEG.ball],[1,[.42,.60,-.20,.72]]],knife:[[0,[.4,-.7,.4]],[.14,BALL.r],[.84,BALL.r],[1,[-.1,-.1,2.3]]],free:[[0,[.5,-.7]],[.14,BALL.l],[.84,BALL.l],[1,[.50,.50]]],claw:[[0,[-.3]],[.14,[1.45]],[.84,[1.45]],[1,[.4]]],nod:[[0,[-.4]],[.14,[.9]],[.84,[.9]],[1,[-.6]]]});
    cutAt(c,t0+T*.30,front,9);c.at(t0+T*.36,()=>{if(!reduceMotion)S.slowT=Math.max(S.slowT,.14);});const Tk=t0+T*.46;c.Tk=c.t+Tk;c.C=face;cutAt(c,t0+T*.66,back,10);
    c.him(t0+.08,{x:dx,...GUARDS},DOWNB);c.him(t0+T*.30,{x:dx+fa*2,c:.84,l:-.10,f:.42,b:-.36},{h:[.42,-.42],w:-.9,o:[.36,-.40],t:-.3},eOut);c.him(Tk,{x:dx+fa*3,c:.82,l:-.16,f:.42,b:-.36},{h:[.42,-.42],w:-1,o:[.36,-.44],t:-.45});c.at(Tk+.005,()=>{S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.06);});
    const e=t0+T;c.at(e-.01,()=>{A.facing=-fa;});c.me(e+.09,{x:dx+fa*122,z:c.dz,c:.33,l:1.16,f:.48,b:-.82,rot:1},{h:[-.26,-.05],w:2.5,o:[.50,.80],ow:.05,t:-1.05,rot:1},eOut);puff(c,e+.01,1.3);for(const t of[e+.02,e+.06,e+.11])scrape(c,t,1);drag(c,e+.03,e+.12);
    c.me(e+.20,{x:dx+fa*128,z:c.dz,c:.34,l:1.16,f:.44,b:-.84,rot:1},{h:[-.24,-.05],w:2.5,o:[.46,.84],ow:-.02,t:-1.02,rot:1},eOut);c.go(e+.20);c.fa=-fa;c.behind=c.far=c.gone=true;c.cross=true;
    c.Dend=dx+fa*2;c.live=()=>act(D,[[.10,{x:dx+fa*3,c:.80,l:-.30,f:.44,b:-.30,th:.3},{h:[.34,-.5],w:-1.4,o:[.34,-.6],t:-.6},eOut],[.24,{x:dx-fa*4,c:.74,l:.34,f:.46,b:-.36,th:.3},{h:[.42,.36],w:.7,o:[.24,-.2],t:.35},eOut],[.52,{x:dx,c:.70,l:.40,f:.38,b:-.42},{h:[.36,.44],w:.9,o:[.10,-.1],t:.4}],[.98,'guard','guard']],c.kd?.40:1,c.kd);
    c.dead=()=>{const q=face();spray(D,q,-fa,24,1.2);if(gore())D.fountain={t0:S.t+.22,until:S.t+.8,from:'neck',ang:-1.5,spread:.7};dying(D,.80,[[.10,{x:dx+fa*3,c:.82,l:-.28,f:.44,b:-.32},{h:[.30,-.4],w:-1.4,o:[.30,-.6],t:-.6},eOut],[.24,{x:dx-fa*2,c:.78,l:.20,f:.44,b:-.36},{h:[.28,.45],w:1,o:[.16,.2],t:.3},eOut],[.60,{x:dx-fa*2,c:.76,l:.14,f:.42,b:-.36},{h:[.20,.58],w:1.2,o:[.12,.4],t:.2}],[.80,{x:dx,c:.44,l:.20,f:.36,b:-.48,th:.3},{h:[.16,.62],w:1.3,o:[.12,.5],t:.4},eIn]],()=>push(D,-fa*60,-10,TOP));};}},
  // ---------- the strikes that are her legs ----------
  // an Overhead or a Thrust: on to his shoulders, her legs round his neck, and over backward: he goes over the top of her
  rana:{slot:'cut',n:'Her legs round his neck, and over',as:'overhead',for:{overhead:1.9,thrust:1.3,slash:.3},can:c=>!c.behind&&!c.low&&!c.D.beast&&roomFor(c,230),want:(m,c)=>[.8+(c.kd||c.kill?1.3:0),'his balance is up where his head is'],do(c){const{A,D,fa}=c,dx=c.dx,g=Math.max(c.near?104:120,Math.min(152,(dx-c.ax)*fa));
    lo(c,.08,g,{...COIL,c:.29},DRAWN);puff(c,.09,1.3);ghost(c,.09,.4);rush(c,.11,1.1);c.at(.08,()=>S.hooks.sound('vault',1));c.me(.17,pose(c,dx-fa*56,100,.46,[.70,-.05],[.42,.46]),{h:[.30,-.70],w:-1.1,o:[.56,-.50],ow:-.6,t:-.35,rot:1},null);upOn(c,.25,dx);
    c.him(.14,{x:dx,...GUARDS},DOWNB);c.him(.24,{x:dx,c:.84,l:-.04,f:.38,b:-.38},{h:[.40,-.30],w:-.8,o:[.36,-.40],t:-.25},eOut);c.him(.31,{x:dx+fa*4,c:.70,l:-.12,f:.48,b:-.40},{h:[.36,-.42],w:-1.1,o:[.24,-.62],t:.1},eOut);c.at(.255,()=>{S.hooks.sound('thud',260);S.shake=Math.max(S.shake,5);if(!reduceMotion)S.slowT=Math.max(S.slowT,.13);});
    const X=swing(c,.31,dx,104),L=.72;c.fa=-fa;c.dx=X;c.cross=true;c.near=true;c.Dend=X;
    if(!c.kill){c.Tk=c.t+L;c.C=()=>({x:D.p[CHE].x,y:D.p[CHE].y-4});c.go(.31+.60);c.me(.20,{x:c.ax+c.fa*-46,z:c.z,...COIL,f:.52,rot:1},{...DRAWN,o:[.62,.74],rot:1},eOut);for(const t of[.08,.15])scrape(c,t,1);c.go(.20);c.far=c.laid=true;c.live=()=>c.kd?stays(c,X):getsUp(c,X,fa);return;}
    // she is at his head when he has stopped moving, and there are the two of them
    const nk=()=>({x:D.p[HEAD].x-fa*9,y:D.p[HEAD].y+1}),h=dx-fa*52;c.stay(L);c.stay(1.13);c.me(1.00,{x:h,z:c.z,c:.40,l:.94,f:.40,b:-.58,rot:1},{h:[.30,-.72],w:.9,o:[.46,-.62],ow:1.0,t:-.6,rot:1},eOut);
    c.me(1.10,{x:h,z:c.z,c:.34,l:1.26,f:.42,b:-.60,rot:1},{...through(A,nk,18,1.20),...claw(A,()=>({x:nk().x-fa*7,y:nk().y}),15,1.30),t:-.8,rot:1},eIn);c.Tk=c.t+1.10;c.C=nk;c.at(1.10,()=>{S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.08);wet(A,D,16);});c.at(.31,()=>{D.tossed=S.t+.86;});
    c.me(1.32,{x:h,z:c.z,c:.34,l:1.26,f:.42,b:-.60,rot:1},{...through(A,nk,18,1.22),...claw(A,()=>({x:nk().x-fa*7,y:nk().y}),15,1.32),t:-.85,rot:1});c.go(1.32);
    c.dead=()=>{const q=nk();spray(D,q,-fa,20,1);D.action=null;D.motor=.2;after(.12,()=>{D.motor=0;});};}},
  // a Slash or a Thrust: up on him the same way, and she stays there; both points go down behind his collar bones
  python:{slot:'cut',n:'Her legs round his neck, and both points down',as:'overhead',for:{overhead:1.7,slash:1.3,thrust:1.2},can:c=>!c.behind&&!c.low&&!c.D.beast,want:(m,c)=>[.8+(c.kill?.5:0),'he can not reach her there, and he can not see'],do(c){const{A,D,fa}=c,dx=c.dx,pt=()=>{const q=mix(D.p[CHE],D.p[HEAD],.06);return{x:q.x-fa*5,y:q.y};},p2=()=>{const q=mix(D.p[CHE],D.p[HEAD],.06);return{x:q.x+fa*6,y:q.y};},g=Math.max(c.near?104:120,Math.min(152,(dx-c.ax)*fa)),ft=[to(hk(A,dx+fa*19,102),.5,.4),to(hk(A,dx+fa*22,97),.5,.45)];
    lo(c,.08,g,{...COIL,c:.29},DRAWN);puff(c,.09,1.3);ghost(c,.09,.34);rush(c,.11,1.1);c.at(.08,()=>S.hooks.sound('vault',1));c.me(.17,pose(c,dx-fa*56,100,.46,[.70,-.05],[.42,.46]),{h:[.30,-.70],w:-1.1,o:[.56,-.50],ow:-.6,t:-.35,rot:1},null);upOn(c,.25,dx);
    c.him(.14,{x:dx,...GUARDS},DOWNB);c.him(.24,{x:dx,c:.84,l:-.04,f:.38,b:-.38},{h:[.40,-.30],w:-.8,o:[.36,-.40],t:-.25},eOut);c.him(.34,{x:dx+fa*5,c:.70,l:-.06,f:.50,b:-.44},{h:[.36,-.30],w:-1.3,o:[.20,-.66],t:.1},eOut);c.at(.255,()=>{S.hooks.sound('thud',260);S.shake=Math.max(S.shake,5);});
    c.me(.36,pose(c,dx-fa*11,130,.02,...ft),{h:[.16,-.98],w:1.2,o:[.34,-.92],ow:1.2,t:.1,rot:1},eOut);const Tk=.45;c.me(Tk,pose(c,dx-fa*11,127,.40,...ft),{...through(A,pt,21,1.42),...claw(A,p2,17,1.50),t:-.35,rot:1},eIn);c.Tk=c.t+Tk;c.C=pt;c.at(Tk+.005,()=>{S.shake=Math.max(S.shake,9);S.freeze=Math.max(S.freeze,.08);S.hooks.sound('thud',470);});c.at(Tk+.01,()=>spray(D,p2(),fa,9,.8));
    c.him(Tk,{x:dx+fa*5,c:.68,l:-.02,f:.50,b:-.46},{h:[.34,-.1],w:-1,o:[.20,-.66],t:.2});
    if(!c.kill){c.me(Tk+.12,pose(c,dx-fa*12,126,.36,...ft),{...through(A,pt,18,1.45),...claw(A,p2,15,1.52),t:-.35,rot:1},eOut);c.go(Tk+.12);c.ax=dx-fa*26;c.on=c.up=true;const X=clampSt(D,dx+fa*(c.kd?18:30));c.Dend=X;
      c.live=()=>act(D,[[.12,{x:dx+fa*6,c:.64,l:.06,f:.50,b:-.48},{h:[.34,.3],w:.6,o:[.20,-.60],t:.3}],[.28,{x:X-fa*6,c:.60,l:-.30,f:.52,b:-.30,th:.3},{h:[.40,-.1],w:-.6,o:[.36,-.45],t:-.3},eOut],[.54,{x:X,c:.62,l:.34,f:.40,b:-.46},{h:[.38,.42],w:.8,o:[.06,.10],t:.35},eOut],[1.04,'guard','guard']],c.kd?.3:1.06,c.kd);return;}
    // he goes to his knees under her, and she steps off him
    const K=(x,h)=>[to(hk(A,x+fa*19,h),.5,.45),to(hk(A,x+fa*22,h-5),.5,.5)];c.me(Tk+.14,pose(c,dx-fa*10,121,.42,...ft),{...through(A,pt,18,1.45),...claw(A,p2,15,1.52),t:-.4,rot:1},eOut);c.me(Tk+.34,pose(c,dx-fa*8,97,.46,...K(dx,72)),{...through(A,pt,18,1.45),...claw(A,p2,15,1.52),t:-.45,rot:1},eIn);
    c.me(Tk+.50,pose(c,dx-fa*30,84,.30,[.50,.30],[.10,.62]),{h:[.30,-.40],w:.2,o:[.42,-.2],ow:-.3,t:-.2,rot:1},eOut);c.me(Tk+.64,{x:dx-fa*70,z:c.z,...COIL,c:.30,rot:1},{h:[-.20,-.05],w:2.5,o:[.46,.82],ow:-.02,t:-1.0,rot:1},eIn);puff(c,Tk+.63,1.2);c.go(Tk+.66);c.near=true;
    c.dead=()=>{const q=pt();spray(D,q,fa,16,1);if(gore())D.fountain={t0:S.t+.44,until:S.t+1,from:'neck',ang:-1.5,spread:.5};dying(D,.80,[[.14,{x:dx+fa*4,c:.60,l:0,f:.46,b:-.46},{h:[.26,.4],w:1,o:[.16,-.4],t:.2}],[.34,{x:dx,c:.43,l:.02,f:.36,b:-.48,th:.3},{h:[.18,.60],w:1.3,o:[.12,.1],t:.1},eIn],[.56,{x:dx,c:.42,l:-.04,f:.36,b:-.48,th:.3},{h:[.14,.64],w:1.35,o:[.10,.46],t:-.2}],[.80,{x:dx,c:.42,l:.10,f:.36,b:-.48,th:.3},{h:[.12,.66],w:1.35,o:[.10,.52],t:.4}]],()=>push(D,-fa*70,0,TOP));};}},
  // a Sweep: in feet first, one leg across the front of him and one behind his knees, and they close
  scissor:{slot:'cut',n:'Scissored, and down',as:'sweep',for:{sweep:2.6,slash:.5,thrust:.4},can:c=>!c.behind&&!c.low&&!c.D.beast,want:(m,c)=>[.9+(c.kd||c.kill?1.1:0),'one goes one way and one goes the other'],do(c){const{A,D,fa}=c,dx=c.dx;
    lo(c,.08,c.near?104:122,COIL,DRAWN);puff(c,.09,1.2);ghost(c,.09,.32);rush(c,.11,1.4);c.at(.08,()=>S.hooks.sound('vault',.7));c.me(.17,pose(c,dx-fa*74,40,-.70,[.86,-.12],[.80,.30]),{h:[.34,-.30],w:-.8,ow:-.05,o:palm(A,dx-fa*128),t:.3,rot:1},null);
    c.me(.24,pose(c,dx-fa*46,37,-1.14,to(hk(A,dx+fa*15,78),.72,-.48),to(hk(A,dx+fa*14,27),.8,.1)),{h:[.34,-.36],w:-.9,ow:-.05,o:palm(A,dx-fa*110),t:.5,rot:1},eOut);c.him(.14,{x:dx,...GUARDS},DOWNB);c.him(.24,{x:dx,c:.80,l:.12,f:.38,b:-.38},{h:[.46,.05],w:.1,o:[.36,-.1],t:.1},eOut);c.at(.245,()=>{S.hooks.sound('thud',260);S.shake=Math.max(S.shake,5);});
    c.me(.31,pose(c,dx-fa*46,36,-1.16,to(hk(A,dx+fa*18,76),.72,-.48),to(hk(A,dx+fa*9,26),.8,.1)),{h:[.30,-.45],w:-1.0,ow:-.05,o:palm(A,dx-fa*110),t:.5,rot:1});
    // closed
    const X=dx+fa*24,Ld=.48;toss(c,.31,.31+.24);c.me(.40,pose(c,dx-fa*42,33,-1.20,to(hk(A,dx+fa*38,60),.8,-.3),to(hk(A,dx-fa*10,24),.5,.1)),{h:[.20,-.60],w:-1.2,ow:-.05,o:palm(A,dx-fa*108),t:.45,rot:1},eIn);c.him(.39,poseOf(D,c.dz,dx+fa*8,50,-.66,[.62,.55],[.34,.70]),fling,eIn);
    c.me(Ld,pose(c,dx-fa*36,24,-1.24,to(hk(A,dx+fa*42,24),.95,.0),to(hk(A,dx-fa*2,12),.6,.2)),{h:[.05,-.75],w:-1.4,ow:-.05,o:palm(A,dx-fa*100),t:.4,rot:1},eIn);c.him(Ld,poseOf(D,c.dz,X,14,-1.50,[.80,.16],[.62,.26]),lie,eIn);c.at(Ld,()=>{const q=D.p[CHE];dust(q.x,D.gr(q.x),1.5,D.dep);dust(D.p[PEL].x,D.gr(q.x),1.1,D.dep);S.hooks.sound('thud',520);S.shake=Math.max(S.shake,10);S.freeze=Math.max(S.freeze,.05);});
    c.dx=X;c.Dend=X;if(!c.kill){c.Tk=c.t+Ld;c.C=()=>({x:D.p[CHE].x,y:D.p[CHE].y-4});c.me(Ld+.12,pose(c,dx-fa*38,20,-1.26,[.80,.05],[.55,.22]),{h:[.05,-.70],w:-1.3,ow:-.05,o:palm(A,dx-fa*100),t:.4,rot:1},eOut);kipBack(c,Ld+.12,dx-fa*38);c.go(Ld+.46);c.far=c.laid=true;c.live=()=>c.kd?stays(c,X):getsUp(c,X,0);return;}
    // and she comes up along him, on her knees either side of him
    c.stay(Ld);c.stay(Ld+.36);c.at(Ld-.01,()=>{D.tossed=S.t+.5;});const ht=()=>({x:D.p[CHE].x-fa*8,y:D.p[CHE].y-3}),h2=()=>({x:D.p[CHE].x+fa*7,y:D.p[CHE].y-3}),on={x:dx+fa*28,z:c.z,...high(c,40),lg:[.46,.24,-.34,.36],rot:1};
    c.me(Ld+.14,pose(c,dx-fa*2,40,-.20,[.50,.20],[.20,.40]),{h:[.05,-.80],w:-.6,o:[.20,-.60],ow:-.4,t:.1,rot:1},null);c.me(Ld+.25,{...on,l:.62},{h:[.10,-.98],w:1.2,o:[.30,-.92],ow:1.2,t:-.3,rot:1},eOut);c.me(Ld+.34,{...on,l:1.10},{...through(A,ht,21,1.42),...claw(A,h2,16,1.42),t:-.7,rot:1},eIn);c.Tk=c.t+Ld+.34;c.C=ht;c.at(Ld+.34,()=>{S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.08);wet(A,D,16);});
    c.me(Ld+.54,{...on,l:1.14},{...through(A,ht,21,1.44),...claw(A,h2,16,1.44),t:-.75,rot:1});c.go(Ld+.54);c.on=c.laid=true;c.near=true;c.dead=()=>{const q=ht();spray(D,q,fa,20,1);D.action=null;D.motor=.2;after(.12,()=>{D.motor=0;});};}},
  // from behind a man on one knee: her legs round his waist, down on her back with him, and both of them across his throat
  boa:{slot:'cut',n:'Down on her back with him',as:'slash',can:c=>!!c.behind&&!c.far&&!!c.low&&!!c.kill&&!c.D.beast,want:()=>[6.3,'there is nothing he can do about what is behind him'],do(c){const{A,D}=c,fa=c.fa,dx=c.dx,th=()=>{const q=neck(D)();return{x:q.x+fa*3,y:q.y};};
    c.me(.12,pose(c,dx-fa*38,66,.40,[.62,.10],[.30,.52]),{h:[.20,-.60],w:-.4,o:[.45,-.55],ow:.2,t:-.3,rot:1},eOut);puff(c,.03,1);rush(c,.06,1);c.him(.10,{x:dx,c:.43,l:.04,f:.34,b:-.50,th:.2},{h:[.40,.40],w:.8,o:[.2,.4],t:.1});
    c.me(.20,pose(c,dx-fa*17,60,.20,to(hk(A,dx+fa*24,44),.8,.2),to(hk(A,dx+fa*22,37),.8,.3)),{...through(A,th,14,.36),...claw(A,th,13,-.30),t:-.15,rot:1},eOut);c.at(.205,()=>{S.hooks.sound('thud',260);S.shake=Math.max(S.shake,5);});c.him(.22,{x:dx,c:.42,l:-.10,f:.36,b:-.50,th:.2},{h:[.34,.1],w:.2,o:[.10,-.30],t:-.25},eOut);
    c.me(.28,pose(c,dx-fa*18,58,.12,to(hk(A,dx+fa*24,43),.8,.2),to(hk(A,dx+fa*22,36),.8,.3)),{...through(A,th,13,.38),...claw(A,th,12,-.32),t:-.1,rot:1});toss(c,.28,.62);
    c.me(.38,pose(c,dx-fa*34,38,-.68,to(hk(A,dx+fa*10,52),.8,-.1),to(hk(A,dx+fa*8,44),.8,.0)),{...through(A,th,13,.05),...claw(A,th,12,-.65),t:.1,rot:1},eIn);c.him(.38,poseOf(D,c.dz,dx-fa*12,32,-.72,[.55,.42],[.30,.46]),{h:[.34,-.1],w:-.4,o:[.10,-.34],t:-.2,rot:1},eIn);
    c.me(.46,pose(c,dx-fa*44,13,-1.36,to(hk(A,dx+fa*0,40),.6,-.4),to(hk(A,dx-fa*2,32),.6,-.3)),{...through(A,th,13,-.45),...claw(A,th,12,-1.15),t:.35,rot:1},eIn);c.him(.46,poseOf(D,c.dz,dx-fa*20,24,-1.28,[.50,.24],[.28,.30]),{h:[.34,-.3],w:-.9,o:[.12,-.34],t:-.1,rot:1},eIn);c.at(.46,()=>{for(const x of[dx-fa*50,dx-fa*90])dust(x,A.gr(x),1.4,A.dep);S.hooks.sound('thud',440);S.shake=Math.max(S.shake,8);});
    const Tk=.62;c.me(Tk-.03,pose(c,dx-fa*44,13,-1.38,to(hk(A,dx+fa*0,42),.6,-.4),to(hk(A,dx-fa*2,34),.6,-.3)),{...through(A,th,12,-.45),...claw(A,th,11,-1.15),t:.35,rot:1});c.stay(Tk);c.Tk=c.t+Tk;c.C=th;rush(c,Tk-.02,1.6);c.me(Tk+.06,pose(c,dx-fa*44,13,-1.40,to(hk(A,dx+fa*0,42),.6,-.4),to(hk(A,dx-fa*2,34),.6,-.3)),{h:[.10,-.75],w:-2.0,o:[-.30,.45],ow:-2.6,t:.3,rot:1},eIn);c.at(Tk+.01,()=>{S.shake=Math.max(S.shake,7);S.freeze=Math.max(S.freeze,.08);});
    c.me(Tk+.40,pose(c,dx-fa*44,13,-1.40,to(hk(A,dx+fa*2,40),.6,-.4),to(hk(A,dx-fa*2,32),.6,-.3)),{h:[.05,-.70],w:-2.1,o:[-.30,.45],ow:-2.6,t:.25,rot:1});kipBack(c,Tk+.40,dx-fa*46);c.go(Tk+.76);c.far=true;c.dz=c.z;
    c.dead=()=>{const q=neck(D)();spray(D,q,-fa,18,1);spray(D,q,fa,14,.9);D.tossed=S.t+.5;if(gore())D.fountain={t0:S.t,until:S.t+.6,from:'neck',ang:-1.5,spread:.7};dying(D,.38,[[.14,poseOf(D,c.dz,dx-fa*20,24,-1.30,[.66,.20],[.30,.34]),{h:[.30,-.2],w:-.6,o:[.14,-.3],t:-.4,rot:1}],[.36,poseOf(D,c.dz,dx-fa*18,23,-1.34,[.72,.22],[.52,.30]),{h:[.2,.3],w:.4,o:[.2,.3],t:-.45,rot:1}]],()=>push(D,fa*120,-30));};}},
  // he is on one knee: a blade laid to either side of his neck, crossed; and then they are not
  cross:{slot:'cut',n:'Both, across his neck',as:'slash',for:{slash:1.4,overhead:.7,sweep:.4},can:c=>!!c.low&&!c.behind,want:()=>[5.9,'he is as low as she is, and she has a hand for either side of him'],do(c){const{A,D,fa}=c,dx=c.dx,nk=()=>{const q=neck(D)();return{x:q.x+D.facing*4,y:q.y+(c.kill?0:6)};};
    lo(c,.09,86,{c:.32,l:.96,f:.42,b:-.60},{h:[.10,.30],w:.6,o:[.30,.50],ow:-.2,t:-.8});rush(c,.12,1);
    c.me(.20,at(c,56,{c:.56,l:.60,f:.40,b:-.58,rot:1}),{...through(A,nk,16,-.42),...claw(A,nk,14,.46),t:-.35,rot:1},eOut);c.him(.20,{x:dx-fa*2,c:.44,l:.06,f:.36,b:-.50,th:.2},{h:[.36,.46],w:.9,o:[.24,.40],t:-.25},eOut);c.at(.20,()=>{S.hooks.sound('clang',.4);S.freeze=Math.max(S.freeze,.05);});
    const Tk=.33;c.me(Tk-.02,at(c,55,{c:.56,l:.58,f:.40,b:-.58,rot:1}),{...through(A,nk,14,-.40),...claw(A,nk,12,.44),t:-.3,rot:1});c.Tk=c.t+Tk;c.C=nk;c.him(Tk,{x:dx-fa*2,c:.44,l:.04,f:.36,b:-.50,th:.2},{h:[.36,.46],w:.9,o:[.24,.40],t:-.3});rush(c,Tk-.01,1.8);
    c.me(Tk+.07,at(c,60,{c:.54,l:.50,f:.42,b:-.60,rot:1}),{h:[.42,-.72],w:-1.25,o:[.62,.42],ow:1.05,t:-.15,rot:1},eIn);c.at(Tk+.01,()=>{S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.08);S.hooks.sound('thud',420);});
    c.me(Tk+.22,at(c,62,{c:.52,l:.56,f:.42,b:-.60,rot:1}),{h:[.30,-.80],w:-1.6,o:[.56,.56],ow:1.2,t:-.2,rot:1},eOut);c.me(Tk+.42,at(c,92,{...CROUCH,rot:1}),{...KNIFE,rot:1},sstep);c.go(Tk+.42);c.near=true;
    const X=dx+fa*16;c.Dend=X;c.live=()=>act(D,[[.10,{x:dx+fa*3,c:.46,l:-.26,f:.40,b:-.46,th:.2},{h:[.34,.2],w:.4,o:[.22,-.4],t:-.5},eOut],[.34,{x:dx+fa*8,c:.46,l:.10,f:.38,b:-.48,th:.2},{h:[.34,.50],w:1,o:[.10,-.22],t:.2}],[.70,{x:X,c:.66,l:.16,f:.38,b:-.44},{h:[.38,.40],w:.8,o:[.10,-.16],t:.15},sstep],[1.1,'guard','guard']],c.kd?.3:1.12,c.kd);
    c.dead=()=>{const q=neck(D)();spray(D,q,fa,26,1.2);spray(D,q,-fa,12,.8);if(gore())D.fountain={t0:S.t+.02,until:S.t+.75,from:'neck',ang:-1.55,spread:.8};dying(D,.62,[[.12,{x:dx,c:.44,l:-.12,f:.36,b:-.50,th:.3},{h:[.24,.55],w:1.1,o:[.18,.2],t:-.7},eOut],[.60,{x:dx+fa*1,c:.42,l:-.06,f:.36,b:-.50,th:.3},{h:[.16,.62],w:1.3,o:[.12,.45],t:-.55}]],()=>push(D,fa*90,0,TOP));};}},
  // an Overhead or a Slash: the sting again, and this time it is the blow
  scorp:{slot:'cut',n:'The heel, over her own head',as:'overhead',for:{overhead:2.7,slash:1.2},can:c=>!c.behind&&!c.low&&!c.beats.includes('sting'),want:()=>[.8,'he is watching her hands'],do(c){const{A,D,fa}=c,dx=c.dx,pt=c.kill?jaw(D):collar(D),Tk=scorpion(c,.08,pt,{deep:5});c.Tk=c.t+Tk;c.C=pt;
    c.him(.16,{x:dx,...GUARDS},DOWNB);c.him(Tk-.01,{x:dx+fa*2,c:.84,l:-.08,f:.38,b:-.38},{h:[.46,.10],w:.2,o:[.36,-.2],t:-.2},eOut);c.at(Tk+.005,()=>{S.shake=Math.max(S.shake,9);S.freeze=Math.max(S.freeze,.08);S.hooks.sound('thud',470);});c.go(Tk+.36);c.near=true;const X=dx+fa*12;c.Dend=X;
    c.live=()=>act(D,[[.11,{x:dx-fa*2,c:.72,l:.26,f:.36,b:-.42},{h:[.44,.40],w:.8,o:[.28,.20],t:.4},eOut],[.24,{x:dx,c:.58,l:.34,f:.36,b:-.48,th:.2},{h:[.42,.46],w:.9,o:[.16,-.05],t:.3}],[.52,{x:X,c:.70,l:-.04,f:.42,b:-.40},{h:[.40,.30],w:.7,o:[.14,-.14],t:-.1},eOut],[1,'guard','guard']],c.kd?.34:1.02,c.kd);
    c.dead=()=>{const q=pt();spray(D,q,fa,22,1.1);if(gore())D.fountain={t0:S.t+.14,until:S.t+.7,from:'neck',ang:Math.atan2(-.9,-fa*.3),spread:.5};dying(D,.52,[[.10,{x:dx+fa*2,c:.80,l:-.12,f:.38,b:-.38},{h:[.36,.35],w:.8,o:[.30,-.4],t:-.5},eOut],[.24,{x:dx+fa*2,c:.72,l:-.10,f:.38,b:-.38},{h:[.24,.55],w:1.1,o:[.22,-.35],t:-.55}],[.50,{x:dx+fa*4,c:.50,l:-.26,f:.36,b:-.46,th:.3},{h:[.12,.62],w:1.3,o:[.16,.2],t:-.6},eIn]],()=>push(D,fa*130,-10,TOP));};}},
  // a Thrust or a Sweep: over on to her shoulders in front of him, and both heels go up under his ribs
  both:{slot:'cut',n:'Both heels, from under him',as:'thrust',for:{thrust:2.3,sweep:1.9},can:c=>!c.behind&&!c.low,want:()=>[.8,'he is looking for her where she was'],do(c){const{A,D,fa}=c,dx=c.dx,pt=c.kill?jaw(D):()=>{const q=mix(D.p[PEL],D.p[CHE],.80);return{x:q.x+D.facing*5,y:q.y};},g=Math.max(c.near?104:120,Math.min(152,(dx-c.ax)*fa)),t0=.07;
    lo(c,t0,g,COIL,DRAWN);puff(c,t0+.01,1.1);ghost(c,t0+.01,.3);rush(c,t0+.06,1.1);const H=(x,w,t)=>({h:palm(A,x-fa*10),w,ow:-.05,o:palm(A,x),t,rot:1});
    c.me(t0+.08,pose(c,dx-fa*(g-16),52,1.80,[-.60,.42],[-.78,.44]),H(dx-fa*(g-62),3.2,.3),null);c.me(t0+.15,pose(c,dx-fa*(g-30>92?g-30:92),62,2.70,[-.30,-.42],[-.40,-.36]),H(dx-fa*(g-62),3.2,.9),null);c.at(t0+.15,()=>{dust(A.p[CHE].x,A.gr(A.p[CHE].x),.9,A.dep);S.hooks.sound('thud',110);});
    c.me(t0+.215,pose(c,dx-fa*80,56,3.46,[-.02,-.42],[-.08,-.38]),H(dx-fa*122,3.3,.9),null);spur(c,0,t0+.17,t0+.42);spur(c,1,t0+.17,t0+.42);rush(c,t0+.20,1.7);
    const Tk=t0+.275;c.me(Tk,pose(c,dx-fa*66,53,3.94,to(heel(A,pt,4),.60,-.62),to(heel(A,()=>{const q=pt();return{x:q.x-fa*2,y:q.y+9};},4),.60,-.62)),H(dx-fa*122,3.3,.8),eIn);c.Tk=c.t+Tk;c.C=pt;c.him(.16,{x:dx,...GUARDS},DOWNB);c.him(Tk-.005,{x:dx,c:.80,l:.16,f:.40,b:-.38},{h:[.46,.30],w:.5,o:[.36,.24],t:.25},eOut);
    c.at(Tk+.005,()=>{const q=pt();flash(q,20,'#fff1c9',D.dep);S.shake=Math.max(S.shake,10);S.freeze=Math.max(S.freeze,.085);S.hooks.sound('thud',520);});
    c.me(Tk+.12,pose(c,dx-fa*62,58,3.98,[.72,-.68],[.68,-.70]),H(dx-fa*122,3.3,.8),eOut);
    // and up off her shoulders on to her feet
    c.me(Tk+.24,pose(c,dx-fa*70,26,5.05,[.60,-.10],[.55,.02]),{h:[-.10,.60],w:2.8,o:[-.20,.70],t:.5,rot:1},null);c.me(Tk+.33,pose(c,dx-fa*66,27,5.95,sole(A,dx-fa*42),sole(A,dx-fa*66)),{h:[.40,.10],w:2.4,o:[.60,.30],t:.2,rot:1},null);c.me(Tk+.44,{x:dx-fa*68,z:c.z,...CROUCH,rot:1},{...KNIFE,rot:1},eOut);puff(c,Tk+.34,1);c.go(Tk+.44);c.near=true;
    const X=clampSt(D,dx+fa*(c.kd?24:46));c.Dend=X;c.live=()=>act(D,[[.09,{x:dx+fa*20,c:.86,up:24,l:.42,f:.50,b:.10,th:.4},{h:[.72,-.05],w:-.3,o:[.75,-.1],t:.5},eOut],[.22,{x:X-fa*8,c:.62,l:.26,f:.56,b:-.30,th:.3},{h:[.56,.25],w:.3,o:[.40,.30],t:.3},eIn],[.52,{x:X,c:.62,l:.44,f:.42,b:-.46},{h:[.40,.45],w:.8,o:[.06,.36],t:.35},eOut],[1,'guard','guard']],c.kd?.2:1.02,c.kd);
    c.dead=()=>{const q=pt();spray(D,q,fa,24,1.2);if(gore())D.fountain={t0:S.t+.05,until:S.t+.6,from:'neck',ang:-1.2,spread:.5};dying(D,.24,[[.09,{x:dx+fa*10,c:.96,up:14,l:-.46,f:.38,b:-.16,th:.5},{h:[.3,-.7],w:-1.9,o:[.4,-.7],t:-.9},eOut],[.22,{x:dx+fa*20,c:.92,up:10,l:-.72,f:.42,b:-.10,th:.5},{h:[.2,-.7],w:-2,o:[.3,-.6],t:-.8}]],()=>push(D,fa*260,-70,TOP));};}},
  // he is on one knee: round once on her hand, laid out along the floor, and the heel arrives at the side of his neck
  wheel:{slot:'cut',n:'Round on her hand, and the heel',as:'slash',for:{slash:.8,overhead:.6,sweep:.9},can:c=>!!c.low&&!c.behind,want:()=>[5.7,'he is as low as she is, and she has a leg free'],do(c){const{A,D,fa}=c,dx=c.dx,pt=c.kill?()=>{const q=mix(D.p[CHE],D.p[HEAD],.62);return{x:q.x+D.facing*5,y:q.y};}:collar(D);
    lo(c,.07,102,{...COIL,c:.34},{h:[-.1,.3],w:2.9,o:[.42,.86],t:-1.0});const Tk=.27;turnOn(c,.07,Tk-.01,Tk+.13,Tk+.30);ghost(c,.07,.26);puff(c,.08,.9);rush(c,.13,1.6);spur(c,1,.12,Tk+.16);
    const P=(h,l,B,x)=>pose(c,dx-fa*(x||131),h,l,round(A,sole(A,dx-fa*88)),B),H={h:round(A,palm(A,dx-fa*146)),w:3.2,ow:-.05,o:round(A,palm(A,dx-fa*132)),t:-.6,rot:1};
    c.me(.16,pose(c,dx-fa*112,50,1.70,sole(A,dx-fa*106),[-.90,.10]),{h:[.45,.66],w:3.2,o:[.30,.74],t:-.7,rot:1},null);c.me(Tk,P(63,1.80,to(round(A,heel2(A,pt,5)),-.86,-.36)),H,eIn);c.Tk=c.t+Tk;c.C=pt;
    c.him(Tk-.01,{x:dx-fa*2,c:.44,l:.10,f:.36,b:-.50,th:.2},{h:[.40,.40],w:.8,o:[.30,.30],t:-.05});c.at(Tk+.005,()=>{S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.075);S.hooks.sound('thud',450);});
    c.me(Tk+.13,P(60,1.84,to(round(A,heel2(A,pt,5)),-.86,-.36)),H,eOut);c.me(Tk+.22,pose(c,dx-fa*112,44,1.62,[.16,.50],[-.72,.18]),{h:[.44,.62],w:3.0,o:[.34,.76],t:-.8,rot:1},null);c.me(Tk+.32,at(c,98,{...CROUCH,rot:1}),{...KNIFE,rot:1},eOut);c.go(Tk+.32);c.near=true;
    const X=dx+fa*14;c.Dend=X;c.live=()=>act(D,[[.11,{x:dx+fa*3,c:.44,l:-.34,f:.38,b:-.46,th:.2},{h:[.36,.20],w:.4,o:[.24,-.35],t:-.5},eOut],[.34,{x:dx+fa*8,c:.46,l:.18,f:.38,b:-.48,th:.2},{h:[.36,.50],w:1,o:[.10,-.16],t:.3}],[.68,{x:X,c:.66,l:.20,f:.38,b:-.44},{h:[.38,.40],w:.8,o:[.10,-.10],t:.2},sstep],[1.08,'guard','guard']],c.kd?.3:1.1,c.kd);
    c.dead=()=>{const q=pt();spray(D,q,fa,22,1.1);if(gore())D.fountain={t0:S.t+.16,until:S.t+.7,from:'neck',ang:Math.atan2(-.8,-fa*.5),spread:.5};dying(D,.40,[[.10,{x:dx+fa*3,c:.43,l:-.30,f:.38,b:-.46,th:.3},{h:[.26,.50],w:1.1,o:[.20,.1],t:-.7},eOut],[.38,{x:dx+fa*4,c:.42,l:-.24,f:.38,b:-.46,th:.3},{h:[.16,.62],w:1.3,o:[.14,.40],t:-.6}]],()=>push(D,fa*170,0,TOP));};}},
  // from behind a man on one knee
  nape:{slot:'cut',n:'From behind him',as:'slash',can:c=>!!c.behind&&!c.far,want:()=>[6,'he is still looking where she was'],do(c){const{A,D}=c,fa=c.fa,dx=c.dx,pt=c.wound?()=>{const q=mix(D.p[CHE],D.p[HEAD],.05);return{x:q.x-fa*6,y:q.y+4};}:neck(D),far=()=>({x:D.p[CHE].x+fa*5,y:D.p[CHE].y-1}),throat=()=>{const q=neck(D)();return{x:q.x+fa*3,y:q.y};};
    // up his back: a hand over his face, her knee between his shoulders
    c.me(.13,{x:dx-fa*52,z:c.z,...high(c,72),l:.62,lg:[.42,.50,-.05,.86],rot:1},{h:[.05,-.85],w:1.4,o:[.45,-.75],ow:.9,t:-.3,rot:1},eOut);c.at(.02,()=>S.hooks.sound('swoosh',1,{A}));c.him(.14,{x:dx,c:.42,l:-.10,f:.34,b:-.52,th:.2},{h:[.42,.30],w:.6,o:[.36,-.2],t:-.45},eOut);
    if(c.wound){c.me(.23,{x:dx-fa*50,z:c.z,...high(c,64),l:.80,lg:[.44,.44,-.05,.84],rot:1},{...through(A,pt,19,1.2),...claw(A,far,15,1.05),t:-.4,rot:1},eIn);cutAt(c,.235,far,7);c.Tk=c.t+.23;c.C=pt;c.him(.23,{x:dx,c:.42,l:-.08,f:.34,b:-.52,th:.2},{h:[.42,.30],w:.6,o:[.36,-.2],t:-.45});c.at(.235,()=>{S.shake=Math.max(S.shake,6);S.freeze=Math.max(S.freeze,.06);});c.me(.36,{x:dx-fa*50,z:c.z,...high(c,64),l:.82,lg:[.44,.40,-.05,.80],rot:1},{...through(A,pt,17,1.25),...claw(A,far,14,1.10),t:-.45,rot:1});c.go(.38);c.on=c.up=true;
      const X=dx+fa*24;c.Dend=X;c.live=()=>act(D,[[.12,{x:dx+fa*4,c:.42,l:-.02,f:.34,b:-.52,th:.2},{h:[.40,.4],w:.8,o:[.3,-.3],t:-.4}],[.30,{x:X,c:.44,l:.62,f:.44,b:-.50,th:.2},{h:[.5,.6],w:1,o:()=>({x:D.p[CHE].x+D.facing*28,y:D.gr(D.p[CHE].x)-4}),t:-.1},eOut],[.70,{x:X,c:.64,l:.34,f:.38,b:-.46},{h:[.40,.4],w:.7,o:[.2,.5],t:.1},sstep],[1.1,'guard','guard']],c.kd?.34:1.12,c.kd);return;}
    c.me(.24,{x:dx-fa*48,z:c.z,...high(c,70),l:.52,lg:[.44,.46,-.05,.86],rot:1},{...through(A,throat,15,.42),...claw(A,throat,15,-.38),t:-.2,rot:1},eOut);c.stay(.24);c.Tk=c.t+.34;c.C=pt;c.me(.34,{x:dx-fa*52,z:c.z,...high(c,72),l:.34,lg:[.44,.50,-.08,.88],rot:1},{h:[.10,-.30],w:-.75,o:[.12,.34],ow:.80,t:-.05,rot:1},eIn);c.stay(.34);rush(c,.27,.9);
    c.me(.60,{x:dx-fa*56,z:c.z,c:.58,l:.60,f:.36,b:-.40,rot:1},{h:[-.2,.35],w:1.7,o:()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y-6}),t:-.2,rot:1},eOut);c.me(.86,{x:dx-fa*66,z:c.z,c:.42,l:.96,f:.42,b:-.60,rot:1},{h:[.0,.1],w:2.4,o:[.46,.70],t:-.8,rot:1},sstep);c.go(.86);c.near=true;
    c.dead=()=>{const q=neck(D)();spray(D,q,fa,24,1.1);if(gore())D.fountain={t0:S.t,until:S.t+.6,from:'neck',ang:Math.atan2(-.35,fa),spread:.5};dying(D,.40,[[.12,{x:dx,c:.42,l:-.16,f:.34,b:-.52,th:.2},{h:[.3,.5],w:1.2,o:[.2,-.4],t:-.7},eOut],[.38,{x:dx,c:.40,l:.02,f:.34,b:-.52,th:.2},{h:[.2,.6],w:1.4,o:[.14,-.2],t:-.3}]],()=>push(D,fa*110,0,TOP));};}},
  // he is on one knee in front of her, with nothing left to put in the way
  low:{slot:'cut',n:'And the point, while he is down there',as:'thrust',can:c=>!!c.low&&!c.behind,want:()=>[6,'he is where she fights'],do(c){const{A,D,fa}=c,dx=c.dx,pt=top(D);
    lo(c,.11,92,{c:.30,l:1.02,f:.40,b:-.60},{h:[-.40,-.10],w:1.9,o:[.50,.62],t:-.9});rush(c,.13,1.4);puff(c,.12,1);c.me(.21,at(c,60,{c:.42,l:.86,f:.62,b:-.70,rot:1}),{...through(A,pt,19,.55),...claw(A,()=>({x:D.p[HAF].x,y:D.p[HAF].y-3}),14,.35),t:-.6,rot:1},eIn);cutAt(c,.17,()=>D.p[HAF],5);c.Tk=c.t+.21;c.C=pt;c.stay(.21);c.at(.215,()=>{S.shake=Math.max(S.shake,7);S.freeze=Math.max(S.freeze,.065);S.hooks.sound('thud',360);});
    c.me(.34,at(c,56,{c:.42,l:.90,f:.62,b:-.68,rot:1}),{...through(A,pt,16,.62),...claw(A,()=>({x:D.p[HAF].x,y:D.p[HAF].y-3}),13,.55),t:-.65,rot:1});c.go(.36);c.near=true;const X=dx+fa*12;c.Dend=X;
    c.live=()=>act(D,[[.10,{x:dx+fa*6,c:.48,l:-.26,f:.40,b:-.46,th:.2},{h:[.40,.10],w:.2,o:[.10,-.40],t:-.35},eOut],[.40,{x:X,c:.52,l:.10,f:.40,b:-.48,th:.2},{h:[.40,.40],w:.9,o:[.08,-.36],t:.2}],[.70,{x:X,c:.70,l:.16,f:.38,b:-.42},{h:[.40,.3],w:.7,o:[.12,-.2],t:.2},sstep],[1.1,'guard','guard']],c.kd?.36:1.12,c.kd);
    c.dead=()=>{const q=pt();spray(D,q,fa,20,1);dying(D,.44,[[.12,{x:dx+fa*5,c:.46,l:-.20,f:.38,b:-.46,th:.2},{h:[.3,.4],w:1,o:[.10,-.40],t:-.5},eOut],[.42,{x:dx+fa*8,c:.42,l:-.36,f:.38,b:-.44,th:.2},{h:[.2,.6],w:1.4,o:[.10,-.2],t:-.6}]],()=>push(D,fa*170,-10,TOP));};}},
  // ---------- the thorn wire ----------
  // round his front ankle, and the foot comes out from under him: he is down on the other knee, where she fights
  lasso:{slot:'mid',n:'The wire, round his ankle',for:{sweep:2.4,slash:.8,thrust:.6,overhead:.5},can:c=>!c.low&&c.D.beast!=='lizard'&&roomFor(c,215),want:(m,c)=>[c.near?.1:1.9,'he is watching two knives, and she has a third thing'],do(c){const{D,fa}=c,dx=c.dx,g=clamp((dx-c.ax)*fa,152,194),k=shin(D);
    wind(c,.10,g);cast(c,.135,'ankle',{fly:.11});flick(c,.17,g,true);c.him(.14,{x:dx,...GUARDS},HISB);c.him(.28,{x:dx,c:.80,l:.16,f:.40,b:-.38},DOWNB,eOut);c.me(.33,at(c,g-6,{c:.40,l:.92,f:.68,b:-.66,rot:1}),{...KNIFE,h:[-.20,.0],w:2.5,o:[.84,.36],ow:2.4,t:-.85,rot:1});
    pull(c,.37,k,7);haulAt(c,.45,g+18);puff(c,.40,1.1);c.stay(.36);c.him(.45,{x:dx-fa*4,c:.58,l:-.24,f:.90,b:-.38,th:.2},{h:[.30,-.60],w:-1.3,o:[.20,-.75],t:-.25},eIn);
    c.him(.57,{x:dx-fa*9,c:.42,l:.34,f:.62,b:-.56,th:.2},{h:[.50,.40],w:.8,o:()=>({x:D.p[CHE].x+D.facing*24,y:D.gr(D.p[CHE].x)-4}),t:.1},eIn);c.at(.57,()=>{dust(D.p[KNB].x,D.gr(D.p[KNB].x),1.2,D.dep);S.hooks.sound('thud',280);S.shake=Math.max(S.shake,6);});
    loose(c,.62);c.me(.66,at(c,g+4,{...COIL,rot:1}),{...DRAWN,rot:1},eOut);c.stay(.66);c.go(.66);c.dx=dx-fa*9;c.low=c.off=true;c.near=false;}},
  // round both of them: off his feet on to his back, and along the stone to her
  haul:{slot:'cut',n:'Off his feet, on the end of the wire',as:'sweep',for:{sweep:2.9,slash:.6,thrust:.3},can:c=>!c.behind&&!c.low&&!c.D.beast&&roomFor(c,250),want:(m,c)=>[1.9+(c.kd||c.kill?1:0)-(c.near?1.6:0),'he has two feet, and now they are one'],do(c){const{A,D,fa}=c,dx=c.dx,g=clamp((dx-c.ax)*fa,152,190),X=dx-fa*10,X2=X-fa*48,k=()=>mix(D.p[FTF],D.p[FTB],.5);
    wind(c,.10,g);cast(c,.135,'ankles',{fly:.11,n:3.2});flick(c,.17,g,true);c.him(.14,{x:dx,...GUARDS},HISB);c.him(.26,{x:dx,c:.80,l:.14,f:.40,b:-.36},DOWNB,eOut);c.him(.36,{x:dx,c:.90,l:.10,f:.10,b:-.10},DOWNB,eIn);c.me(.33,at(c,g-6,{c:.40,l:.92,f:.68,b:-.66,rot:1}),{...KNIFE,h:[-.20,.0],w:2.5,o:[.84,.36],ow:2.4,t:-.85,rot:1});
    pull(c,.37,k,7);toss(c,.37,.95);haulAt(c,.47,g+30);puff(c,.40,1.3);rush(c,.38,1.5);c.stay(.37);c.him(.45,poseOf(D,c.dz,dx-fa*4,46,-.92,[.80,.46],[.86,.54]),fling,eIn);c.him(.53,poseOf(D,c.dz,X,14,-1.50,...FLAT),lie,eIn);
    c.at(.53,()=>{const q=D.p[CHE];dust(q.x,D.gr(q.x),1.6,D.dep);dust(D.p[PEL].x,D.gr(q.x),1.2,D.dep);S.hooks.sound('thud',520);S.shake=Math.max(S.shake,10);S.freeze=Math.max(S.freeze,.05);});
    c.me(.60,at(c,g+30,{c:.42,l:.42,f:.66,b:-.52,rot:1}),{h:[-.1,.05],w:2.4,o:[.46,.20],ow:2.6,t:-.3,rot:1},eOut);haulAt(c,.76,g+48,{l:-.02});puff(c,.68,1.1);
    if(!c.kill){c.Tk=c.t+.53;c.C=()=>({x:D.p[CHE].x,y:D.p[CHE].y-4});loose(c,.84);c.me(.96,at(c,g+52,{...COIL,rot:1}),{...DRAWN,rot:1},eOut);c.go(.96);c.dz=c.z;c.dx=c.Dend=X2;c.cross=true;c.far=c.laid=true;c.live=()=>hauled(c,X,X2);return;}
    c.stay(.55);c.him(.77,poseOf(D,c.dz,X2,14,-1.48,...FLAT),lie,sstep);for(let i=0;i<5;i++)c.at(.57+i*.045,()=>{for(const k of[PEL,CHE])dust(D.p[k].x,D.gr(D.p[k].x),.9,D.dep);});c.at(.80,()=>{D.tossed=S.t+.7;});c.stay(1.24);
    // (in it comes, and she with it: on him before he has his breath)
    loose(c,.80);const ht=()=>({x:D.p[CHE].x-fa*8,y:D.p[CHE].y-3}),h2=()=>({x:D.p[CHE].x+fa*7,y:D.p[CHE].y-3}),on={x:X2+fa*4,z:c.z,...high(c,40),lg:[.46,.24,-.34,.36],rot:1};c.me(.86,at(c,g+44,{...COIL,c:.29,rot:1}),{...DRAWN,rot:1},eOut);ghost(c,.86,.26);puff(c,.87,1.3);c.at(.86,()=>S.hooks.sound('vault',1));
    fly(c,.86,.22,{x0:dx-fa*(g+18),h0:52,x1:X2+fa*8,h1:76,top:116,l0:1.18,l1:.66,legs:[[0,LEG.off],[.45,LEG.long],[1,[.56,.32,-.20,.44]]],knife:[[0,[-.2,-.6,1.9]],[.6,[-.05,-.95,1.5]],[1,[.10,-.95,1.3]]],free:[[0,[.4,-.8]],[1,[.34,-.90]]],claw:[[0,[-.4]],[1,[1.2]]],nod:[[0,[-.8]],[1,[-.4]]]});
    c.me(1.15,{...on,l:1.10},{...through(A,ht,21,1.42),...claw(A,h2,16,1.42),t:-.7,rot:1},eIn);c.Tk=c.t+1.15;c.C=ht;c.at(1.15,()=>{S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.08);wet(A,D,16);});c.me(1.36,{...on,l:1.14},{...through(A,ht,21,1.44),...claw(A,h2,16,1.44),t:-.75,rot:1});c.go(1.36);c.dx=c.Dend=X2;c.on=c.laid=true;c.near=true;
    c.dead=()=>{const q=ht();spray(D,q,fa,20,1);D.action=null;D.motor=.2;after(.12,()=>{D.motor=0;});};}},
  // round his sword arm; it takes his guard away and it takes her to him: down the wire, point first
  reelin:{slot:'cut',n:'Down the wire',as:'thrust',for:{thrust:2.7,overhead:1.1,slash:.7},can:c=>!c.behind&&!c.low&&!c.D.beast&&c.D.wp.len>24&&roomFor(c,232),want:(m,c)=>[c.near?.1:2.1,'his guard is on the end of it, and so is she'],do(c){const{A,D,fa}=c,dx=c.dx,g=clamp((dx-c.ax)*fa,186,214),wr=()=>D.p[HAF],pt=()=>{const q=mix(D.p[PEL],D.p[CHE],.80);return{x:q.x+D.facing*4,y:q.y};},hook=near(D),T0=.36,T=.19,Tk=T0+T+.03;
    wind(c,.10,g);cast(c,.135,'wrist',{fly:.11,at:HAF,arc:8});flick(c,.17,g,false);c.him(.12,{x:dx,...GUARDS},HISB);c.him(.26,{x:dx,c:.80,l:-.02,f:.40,b:-.38},{h:[.62,-.34],w:-.8,o:[.28,.0],t:.05},eOut);pull(c,.31,wr,5);
    c.me(.35,at(c,g-2,{...COIL,c:.29,l:1.20,rot:1}),{...DRAWN,o:[.86,-.30],ow:2.8,t:-1.0,rot:1},eOut);c.him(.40,{x:dx-fa*8,c:.74,l:.42,f:.62,b:-.42},{h:[.96,.34],w:.6,o:[-.34,-.20],t:-.05},eIn);puff(c,T0,1.4);ghost(c,T0,.24);rush(c,T0+.01,1.7);c.at(T0,()=>{S.hooks.sound('vault',1.1);if(!reduceMotion)S.slowT=Math.max(S.slowT,.10);});
    fly(c,T0,T,{x0:dx-fa*(g-24),h0:50,x1:dx-fa*58,h1:88,top:78,l0:1.36,l1:1.10,legs:[[0,LEG.off],[.4,LEG.long],[1,[.20,.80,.02,.86]]],knife:[[0,[-.4,-.2,2.2]],[.5,[.1,-.5,1.3]],[1,[.60,-.45,.55]]],free:[[0,[.90,-.20]],[1,[.86,-.30]]],claw:[[0,[2.6]],[.6,[1.6]],[1,[.4]]],nod:[[0,[-1.0]],[1,[-.8]]]});
    c.Tk=c.t+Tk;c.C=pt;c.me(Tk,{x:dx-fa*56,z:c.z,...high(c,76),l:.62,lg:[.66,.36,.50,.46],rot:1},{...through(A,pt,20,.62),...claw(A,hook,17,.70),t:-.25,rot:1},eIn);c.him(Tk,{x:dx-fa*4,c:.78,l:.10,f:.52,b:-.40},{h:[.86,.42],w:.8,o:[-.30,-.30],t:-.1});loose(c,Tk+.02);
    c.at(Tk,()=>{S.shake=Math.max(S.shake,10);S.freeze=Math.max(S.freeze,.075);S.hooks.sound('thud',480);});
    if(!c.kill){const X=clampSt(D,dx+fa*(c.kd?22:42));c.me(Tk+.10,{x:dx-fa*34,z:c.z,...high(c,72),l:.50,lg:[.66,.30,.52,.40],rot:1},{...through(A,pt,16,1.0),...claw(A,hook,15,.90),t:-.25,rot:1});c.go(Tk+.11);c.on=c.up=true;c.Dend=X;
      c.live=()=>act(D,[[.10,{x:lerp(dx,X,.55),c:.78,l:-.42,f:.46,b:-.10,th:.4},{h:[.36,-.6],w:-1.5,o:[.5,-.5],t:-.4},eOut],[.24,{x:X-fa*4,c:.66,l:-.36,f:.50,b:-.26,th:.4},{h:[.40,-.2],w:-.9,o:[.5,-.4],t:-.3},eOut],[.48,{x:X,c:.68,l:.18,f:.40,b:-.44},{h:[.38,.3],w:.7,o:[.14,.20],t:.25},eOut],[.95,'guard','guard']],c.kd?.26:.96,c.kd);return;}
    // (she comes to the floor in front of him with both of them in him, and he comes down after her, on his knees)
    c.me(Tk+.16,at(c,50,{c:.56,l:.60,f:.52,b:-.60,rot:1}),{...through(A,pt,17,.10),...claw(A,hook,15,.10),t:-.3,rot:1},eOut);c.me(Tk+.46,at(c,54,{c:.44,l:.74,f:.52,b:-.66,rot:1}),{...through(A,pt,17,-.45),...claw(A,hook,15,-.55),t:-.8,rot:1},sstep);puff(c,Tk+.48,1.1);c.me(Tk+.66,at(c,134,{...COIL,rot:1}),{h:[-.34,.10],w:2.5,o:[.10,.60],ow:.9,t:-1.0,rot:1},eOut);c.go(Tk+.66);c.near=true;c.far=false;
    c.dead=()=>{const q=pt();spray(D,q,fa,22,1);dying(D,.72,[[.10,{x:dx+fa*2,c:.76,l:-.18,f:.46,b:-.36},{h:[.70,.50],w:1.0,o:[.20,-.60],t:-.4},eOut],[.44,{x:dx,c:.42,l:.10,f:.34,b:-.46,th:.2},{h:[.40,.66],w:1.3,o:[.16,-.10],t:.2},eIn],[.78,{x:dx+fa*4,c:.42,l:-.30,f:.40,b:-.46,th:.2},{h:[.36,.70],w:1.4,o:[.24,.2],t:-.5}]],()=>push(D,fa*70,-10,TOP));};}},
  // over the top of him, and the wire goes round his neck on the way; she lands with her back to him and does not stop
  gallow:{slot:'cut',n:'Over him, and the wire with her',as:'overhead',for:{overhead:2.6,slash:.8},can:c=>!c.behind&&!c.low&&!c.D.beast&&CH.kit.beyond(c,215),want:(m,c)=>[1.7+(c.kd||c.kill?.5:0),'she is going that way, and he is coming with her'],do(c){const{A,D,fa}=c,dx=c.dx,nk=throat(D),g=Math.max(c.near?104:122,Math.min(158,(dx-c.ax)*fa)),t0=.09,T=.42,hi=Math.max(172,A.gr(dx)-D.p[HEAD].y+44),X=dx-fa*6;
    lo(c,t0,g+6,{...COIL,c:.29},DRAWN);puff(c,t0+.01,1.4);ghost(c,t0+.01,T);rush(c,t0+.05,1.2);rush(c,t0+.26,1.5);c.at(t0+.01,()=>S.hooks.sound('vault',1.1));cast(c,t0+T*.30,'neck',{fly:.08,n:2.2,at:CHE,arc:0});
    fly(c,t0,T,{x0:dx-fa*(g-34),h0:54,x1:dx+fa*106,h1:50,top:hi,l0:1.05,l1:TAU2+1.05,z0:c.z,z1:c.dz,turn:quickMid,legs:[[0,LEG.off],[.22,LEG.ball],[.72,LEG.ball],[1,[.42,.60,-.20,.72]]],knife:[[0,[.3,-.7,.6]],[.3,[.2,-.3,2.0]],[1,[-.1,-.1,2.3]]],free:[[0,[.5,-.7]],[.30,[.45,-.85]],[.6,[-.2,-.9]],[1,[-.62,-.35]]],claw:[[0,[-.3]],[.4,[2.6]],[1,[3.0]]],nod:[[0,[-.4]],[.3,[.7]],[.75,[.5]],[1,[-.6]]]});
    c.him(t0+.08,{x:dx,...GUARDS},DOWNB);c.him(t0+T*.40,{x:dx,c:.84,l:-.10,f:.40,b:-.36},{h:[.36,-.46],w:-1.1,o:[.34,-.50],t:-.40},eOut);c.him(t0+T*.75,{x:dx+fa*1,c:.84,l:-.08,f:.42,b:-.34},{h:[.24,-.40],w:-1.5,o:()=>{const q=nk();return{x:q.x-fa*6,y:q.y+2};},t:-.2},eOut);
    const e=t0+T;puff(c,e,1.3);c.me(e+.07,{x:dx+fa*128,z:c.dz,c:.34,l:1.16,f:.60,b:-.64,rot:1},{h:[-.16,.02],w:2.5,o:[-.52,-.44],ow:3.0,t:-.95,rot:1},eOut);pull(c,e+.05,nk,8);toss(c,e+.07,.62);rush(c,e+.08,1.4);
    // her arm over her shoulder and down in front of her, and all of her after it
    c.me(e+.20,{x:dx+fa*160,z:c.dz,c:.33,l:1.34,f:.78,b:-.60,rot:1},{h:[-.10,.05],w:2.6,o:[.66,.50],ow:2.2,t:-1.0,rot:1},eIn);c.him(e+.08,{x:dx+fa*3,c:.80,l:-.46,f:.50,b:-.22},{h:[.20,-.75],w:-1.9,o:()=>{const q=nk();return{x:q.x-fa*6,y:q.y+2};},t:-.5},eIn);
    c.him(e+.17,poseOf(D,c.dz,dx+fa*2,42,-1.02,[.46,.78],[.24,.88]),fling,null);c.him(e+.25,poseOf(D,c.dz,X,14,-1.50,[.80,.22],[.60,.42]),lie,eIn);const L=e+.25;c.at(L,()=>{const q=D.p[CHE];dust(q.x,D.gr(q.x),1.6,D.dep);dust(D.p[PEL].x,D.gr(q.x),1.1,D.dep);S.hooks.sound('thud',540);S.shake=Math.max(S.shake,11);S.freeze=Math.max(S.freeze,.055);});
    c.Tk=c.t+L;c.C=()=>nk();if(c.kill)c.at(L-.02,()=>wet(A,D,10));loose(c,L+.09);c.me(L+.10,{x:dx+fa*168,z:c.dz,c:.33,l:1.34,f:.76,b:-.62,rot:1},{h:[-.10,.05],w:2.6,o:[.60,.60],ow:2.2,t:-1.0,rot:1});c.at(L+.20,()=>{A.facing=-fa;});c.me(L+.34,{x:dx+fa*194,z:c.dz,...COIL,f:.50,rot:1},{...DRAWN,rot:1},eOut);for(const t of[L+.24,L+.30])scrape(c,t,1);c.go(L+.36);
    c.fa=-fa;c.far=c.laid=c.gone=true;c.cross=true;c.Dend=X;c.live=()=>c.kd?stays(c,X):getsUp(c,X,fa);c.dead=()=>{const q=nk();spray(D,q,-fa,18,1);D.action=null;D.motor=.2;after(.10,()=>{D.motor=0;});};}},
  // round and round him on her hands and feet with the wire paid out behind her; then she stops, and he does not
  windup:{slot:'cut',n:'Round him, and round him',as:'slash',for:{slash:2.6,sweep:.5},can:c=>!c.behind&&!c.low&&!c.D.beast&&CH.kit.beyond(c,170)&&laneOK(c.D,c.D.lane+30)&&laneOK(c.D,c.D.lane-30)&&c.m.ed>150,want:(m,c)=>[2.1+(c.kd||c.kill?.5:0),'he can turn to look at her, and that is what does it'],do(c){const{A,D,fa}=c,dx=c.dx,g=clamp((dx-c.ax)*fa,120,160),rb=ribs(D),t0=.20,T=.62,N=20,z0=D.lane,t1=t0+T;
    wind(c,.09,g);cast(c,.11,'trunk',{fly:.09,at:CHE,arc:4,quiet:true,n:2.3,hand:-fa});flick(c,.15,g,false);c.him(.10,{x:dx,...GUARDS},HISB);ghost(c,t0,T);puff(c,t0,1.3);
    for(let i=1;i<=N;i++){const u=i/N,h=u*Math.PI*3,k=i%4,out=lerp(g,74,Math.min(1,u*3.2)),x=dx-fa*Math.cos(h)*(u<.32?out:74),z=clamp(z0-Math.sin(h)*30,DEP_MIN,DEP_MAX);c.me(t0+T*u,{x,z,...high(c,[34,42,38,30][k]),l:1.34,lg:[LEG.long,LEG.off,[.30,.62,.10,.72],[.56,.40,.40,.46]][k],f:.4,b:-.5,rot:1},{h:[[.62,.10],[.30,.50],[.0,.40],[.2,.0]][k],w:2.6,o:()=>{const q=rb(),p=A.p[CHE],m=Math.hypot(q.x-p.x,q.y-p.y)||1;return{x:p.x+(q.x-p.x)/m*46,y:p.y+(q.y-p.y)/m*46};},ow:2.8,t:-1.1,rot:1},null);}
    for(const u of[1/6,.5,5/6])about(c,t0+T*u-.03,.09);for(let t=t0+.05;t<t1;t+=.10){rush(c,t,1.1);puff(c,t,.6);}
    const SH={h:[.12,.60],w:1.5,o:[.10,.58]};c.him(.26,{x:dx,c:.84,l:.04,f:.30,b:-.30},{h:[.40,.10],w:.4,o:[.34,-.1],t:.1},eOut);c.him(.44,{x:dx+fa*1,c:.88,l:.05,f:.14,b:-.14},{...SH,t:.2},eIn);c.him(t1,{x:dx-fa*1,c:.90,l:-.04,f:.08,b:-.08},{...SH,t:-.1});for(const t of[.42,.58,.74])c.at(t,()=>{const q=rb();sparks({x:q.x+(t>.5?8:-8),y:q.y},4,'#eef3f9',D.dep);spray(D,q,t>.5?1:-1,4,.5);S.hooks.sound('clang',.3);});
    // she stops
    const p=t1+.12;c.me(t1+.09,{x:dx+fa*112,z:c.dz,c:.36,l:1.02,f:.60,b:-.66,rot:1},{h:[-.2,.0],w:2.5,o:[.86,-.02],ow:2.8,t:-.8,rot:1},eOut);puff(c,t1+.06,1.3);for(const t of[t1+.02,t1+.06])scrape(c,t,1);pull(c,p,rb,12);c.me(p+.10,{x:dx+fa*138,z:c.dz,c:.42,l:.10,f:.76,b:-.42,rot:1},{h:[-.2,-.05],w:2.3,o:[-.34,.10],ow:2.7,t:.0,rot:1},eIn);rush(c,p,1.8);
    c.at(p,()=>{if(A.thorn)A.thorn.open=S.t;D.hush=S.t+1;D.spin={t0:S.t,t1:S.t+.42,_r:1,bare:1,yaw:u=>TAU2*2*(1-(1-u)*(1-u))};});c.stay(p);c.Tk=c.t+p+.05;c.C=rb;c.at(p+.05,()=>{S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.05);for(let i=0;i<3;i++)after(i*.06,()=>spray(D,rb(),i%2?1:-1,7,1));});
    c.at(p+.27,()=>{const w=A.thorn;if(w)w.off=S.t;});c.me(p+.34,{x:dx+fa*140,z:c.dz,...COIL,f:.50,rot:1},{...DRAWN,rot:1},eOut);c.go(p+.36);c.fa=-fa;c.far=c.gone=true;c.behind=true;c.cross=true;const X=dx+fa*6;c.Dend=X;
    c.live=()=>act(D,[[.16,{x:dx+fa*8,c:.86,l:.02,f:.10,b:-.10},{h:[.70,-.10],w:-.2,o:[-.66,-.10],t:.1},eOut],[.38,{x:X,c:.62,l:-.30,f:.54,b:-.46,th:.3},{h:[.50,-.50],w:-1.0,o:[-.40,-.55],t:-.3},eOut],[.62,{x:X,c:.50,l:.50,f:.46,b:-.52,th:.3},{h:[.44,.50],w:1,o:[.30,.60],t:.4},sstep],[1.08,'guard','guard']],c.kd?.40:1.10,c.kd);
    c.dead=()=>{const q=rb();spray(D,q,fa,24,1.2);dying(D,.62,[[.16,{x:dx+fa*8,c:.88,l:.0,f:.08,b:-.08},{h:[.72,-.20],w:-.4,o:[-.70,-.20],t:-.1},eOut],[.40,{x:X,c:.80,l:-.12,f:.16,b:-.14},{h:[.40,.30],w:.8,o:[-.30,.30],t:-.3},eOut],[.62,{x:X,c:.44,l:.12,f:.30,b:-.44,th:.2},{h:[.20,.62],w:1.4,o:[.10,.60],t:.4},eIn]],()=>push(D,fa*60,-10,TOP));};}},
  // he blocks, and what he has blocked goes round his blade: she has the end of his sword for as long as she likes
  snag:{slot:'ans',n:'The wire, round his blade',can:c=>c.out==='block'&&!c.D.beast&&c.D.wp.len>24&&!c.near&&roomFor(c,215),want:()=>[1.6,'he has put it out in front of him, and it is longer than his arm'],do(c){const{A,D,fa}=c,dx=c.dx,bl=blade(D,.60),g=clamp((dx-c.ax)*fa,150,188),Tk=.25;
    wind(c,.10,g);cast(c,Tk-.11,'blade',{fly:.11,n:2.6,quiet:true,arc:6});flick(c,.18,g,false);c.him(.18,{x:dx,c:.80,l:-.04,f:.40,b:-.38},{h:[.56,-.40],w:-.95,o:[.28,-.02],t:0},eOut);c.Tk=c.t+Tk;c.C=bl;c.at(Tk,()=>{clash(bl(),D,1);S.shake=Math.max(S.shake,5);});c.stay(Tk);
    pull(c,Tk+.09);haulAt(c,Tk+.17,g+16);puff(c,Tk+.12,1.1);c.me(Tk+.32,at(c,g+10,{c:.42,l:.34,f:.74,b:-.46,rot:1}),{h:[-.16,-.02],w:2.3,o:[.20,.10],ow:2.7,t:-.2,rot:1},sstep);haulAt(c,Tk+.42,g+22,{l:.02});
    c.at(Tk+.44,()=>{const q=bl();sparks(q,16,'#fff3cf',D.dep);S.hooks.sound('clang',.9);});loose(c,Tk+.44);c.me(Tk+.60,at(c,g+14,{...COIL,rot:1}),{...DRAWN,rot:1},eOut);c.go(Tk+.60);c.far=true;c.dz=c.z;c.Dend=dx-fa*6;
    c.live=()=>act(D,[[.09,{x:dx,c:.80,l:.02,f:.42,b:-.40},{h:[.64,-.30],w:-.5,o:[.40,-.20],t:.05}],[.18,{x:dx-fa*9,c:.74,l:.40,f:.68,b:-.40},{h:[.98,.12],w:.35,o:[.60,.05],t:-.1},eIn],[.32,{x:dx-fa*4,c:.70,l:-.10,f:.60,b:-.50},{h:[.62,.05],w:.05,o:[.56,.08],t:.1},sstep],[.42,{x:dx-fa*8,c:.72,l:.30,f:.66,b:-.42},{h:[.94,.10],w:.3,o:[.60,.05],t:-.1},eIn],[.56,{x:dx-fa*2,c:.80,l:-.26,f:.36,b:-.50},{h:[.10,-.70],w:-2.0,o:[.40,-.30],t:-.2},eOut],[.96,'guard','guard',sstep]],.98);}},
  // ---------- when it comes to nothing ----------
  off:{slot:'ans',n:'Both feet on him, and off',can:c=>c.out==='block',want:()=>[1,'he has steel in front of him, so she uses it'],do(c){const{A,D,fa}=c,dx=c.dx,bl=blade(D,.38),t0=.10,T=.24,g=Math.max(120,Math.min(160,(dx-c.ax)*fa)),X=dx+fa*26;spur(c,0,t0+T*.55,t0+T+.12);spur(c,1,t0+T*.55,t0+T+.12);
    lo(c,t0,g+6,{...COIL,c:.29},DRAWN);puff(c,t0+.01,1.2);ghost(c,t0+.01,.3);rush(c,t0+.02,1.2);fly(c,t0,T,{x0:dx-fa*(g-40),h0:52,x1:dx-fa*58,h1:98,top:102,l0:1.18,l1:.40,legs:[[0,LEG.off],[.45,LEG.long],[1,[.72,.34,.58,.40]]],knife:[[0,[-.2,-.6,1.9]],[1,[.25,-.75,1.3]]],free:[[0,[.4,-.8]],[1,[.4,-.3]]],nod:[[0,[-.8]],[1,[-.1]]]});
    c.him(t0+.16,{x:dx,c:.78,l:.02,f:.42,b:-.42},{h:[.42,-.48],w:-.35,o:()=>mix(D.p[HAF],D.p[TIP],.75),t:-.1},eOut);const Tk=t0+T+.02;c.Tk=c.t+Tk;c.C=bl;c.him(Tk,{x:dx,c:.76,l:.06,f:.42,b:-.44},{h:[.42,-.48],w:-.32,o:()=>mix(D.p[HAF],D.p[TIP],.75),t:-.1});c.me(Tk,{x:dx-fa*60,z:c.z,...high(c,78),l:.36,lg:[.74,.26,.62,.32],rot:1},{...through(A,bl,20,1.0),o:[.35,-.2],t:-.1,rot:1},eIn);
    c.at(Tk,()=>{clash(bl(),D,1);S.shake=Math.max(S.shake,6);});c.me(Tk+.08,{x:dx-fa*62,z:c.z,...high(c,74),l:.10,lg:[.76,.16,.66,.22],rot:1},{h:[.2,-.2],w:1.6,o:[.3,-.1],t:.1,rot:1},eOut);c.at(Tk+.09,()=>{const q=chest(D)();flash(q,18,'#fff1c9',D.dep);S.hooks.sound('thud',420);S.shake=Math.max(S.shake,7);});c.go(Tk+.09);c.up=true;over(c,.42,130);c.Dend=X;
    c.live=()=>act(D,[[.08,{x:dx+fa*2,c:.76,l:.04,f:.42,b:-.44},{h:[.42,-.42],w:-.4,o:[.42,-.5],t:-.1}],[.22,{x:lerp(dx,X,.7),c:.80,l:-.38,f:.48,b:-.14,th:.4},{h:[.34,-.5],w:-1.4,o:[.5,-.5],t:-.3},eOut],[.46,{x:X,c:.74,l:-.10,f:.46,b:-.40},{h:[.42,-.2],w:-.8,o:[.42,-.3],t:-.1},eOut],[.9,'guard','guard']],.92);}},
  armlock:{slot:'ans',n:'Her legs round his sword arm',can:c=>c.out==='block'&&!c.D.beast&&c.D.wp.len>24,want:()=>[1.1,'he has put it out in front of him for her'],do(c){const{A,D,fa}=c,dx=c.dx,bl=blade(D,.38),wr=()=>({x:D.p[HAF].x,y:D.p[HAF].y}),t0=.10,g=Math.max(118,Math.min(156,(dx-c.ax)*fa));
    lo(c,t0,g,{...COIL,c:.29},DRAWN);puff(c,t0+.01,1.2);ghost(c,t0+.01,.3);rush(c,t0+.02,1.2);c.at(t0,()=>S.hooks.sound('vault',.8));c.me(t0+.12,pose(c,dx-fa*76,92,.40,[.66,.02],[.36,.44]),{h:[.40,-.70],w:-.2,o:[.60,-.40],ow:-.2,t:-.3,rot:1},null);
    c.him(t0+.14,{x:dx,c:.80,l:.02,f:.42,b:-.40},{h:[.60,-.46],w:-.45,o:[.24,.02],t:-.1},eOut);const Tk=t0+.23;c.me(Tk,pose(c,dx-fa*44,116,-.36,to(hk(A,dx+fa*10,124),.9,-.1),to(hk(A,dx+fa*12,96),.9,.25)),{...through(A,bl,18,.4),o:wr,ow:-.4,t:.2,rot:1},eIn);c.Tk=c.t+Tk;c.C=bl;c.at(Tk,()=>{clash(bl(),D,1);S.hooks.sound('thud',300);S.shake=Math.max(S.shake,6);if(!reduceMotion)S.slowT=Math.max(S.slowT,.12);});c.him(Tk,{x:dx,c:.76,l:.10,f:.44,b:-.42},{h:[.66,-.40],w:-.4,o:[.24,.02],t:-.1});
    // all of her weight on the end of his arm
    const grip={h:()=>({x:D.p[HAF].x-fa*5,y:D.p[HAF].y+3}),w:-2.6,o:wr,ow:-2.4,rot:1};c.me(Tk+.10,pose(c,dx-fa*44,102,-1.20,to(hk(A,dx+fa*8,110),.9,-.1),to(hk(A,dx+fa*8,84),.9,.25)),{...grip,t:.4},eOut);c.me(Tk+.26,pose(c,dx-fa*46,54,-1.42,to(hk(A,dx+fa*0,76),.8,-.4),to(hk(A,dx-fa*2,52),.9,.0)),{...grip,t:.45},eIn);c.me(Tk+.34,pose(c,dx-fa*52,18,-1.40,to(hk(A,dx-fa*2,58),.7,-.6),to(hk(A,dx-fa*4,34),.8,-.2)),{...grip,t:.4},eIn);c.at(Tk+.34,()=>{for(const x of[dx-fa*60,dx-fa*100])dust(x,A.gr(x),1.3,A.dep);S.hooks.sound('thud',420);S.shake=Math.max(S.shake,8);});
    c.me(Tk+.48,pose(c,dx-fa*54,17,-1.42,to(hk(A,dx-fa*2,58),.7,-.6),to(hk(A,dx-fa*4,34),.8,-.2)),{...grip,t:.4});kipBack(c,Tk+.48,dx-fa*56);c.go(Tk+.84);c.far=c.laid=true;c.dz=c.z;c.Dend=dx-fa*4;
    c.live=()=>act(D,[[.10,{x:dx-fa*2,c:.72,l:.44,f:.48,b:-.44},{h:[.80,-.10],w:.0,o:[.10,.30],t:-.1},eOut],[.26,{x:dx-fa*5,c:.50,l:.94,f:.46,b:-.52,th:.2},{h:[.86,.36],w:.6,o:[.20,.60],t:-.4},eIn],[.34,{x:dx-fa*6,c:.42,l:1.06,f:.40,b:-.60,th:.2},{h:[.80,.52],w:.7,o:()=>({x:D.p[CHE].x+D.facing*14,y:D.gr(D.p[CHE].x)-4}),t:-.5},eIn],[.56,{x:dx-fa*6,c:.42,l:1.02,f:.40,b:-.60,th:.2},{h:[.80,.52],w:.7,o:()=>({x:D.p[CHE].x+D.facing*14,y:D.gr(D.p[CHE].x)-4}),t:-.45}],[.90,{x:dx-fa*4,c:.60,l:.40,f:.40,b:-.46},{h:[.44,.40],w:.7,o:[.20,.30],t:.05},sstep],[1.24,'guard','guard']],1.26);}},
  past:{slot:'ans',n:'Past him, and round',can:c=>c.out!=='block',want:()=>[.5,'he is not there, and she does not stop to look'],do(c){const{A,D,fa}=c,dx=c.dx,t0=.10,g=Math.max(120,Math.min(160,(dx-c.ax)*fa)),to=aside(c,38),room=CH.kit.beyond(c,150)?132:96,x2=clamp(dx+fa*room,60,W-60);
    lo(c,t0,g+6,{...COIL,c:.29},DRAWN);puff(c,t0+.01,1.2);ghost(c,t0+.01,.5);rush(c,t0+.04,1.8);c.him(t0+.03,{x:dx,...GUARDS},DOWNB);
    fly(c,t0,.22,{x0:dx-fa*(g-40),h0:52,x1:dx-fa*10,h1:76,top:92,l0:1.18,l1:1.5,legs:[[0,LEG.off],[1,LEG.long]],knife:[[0,[-.2,-.6,1.9]],[1,[.55,-.7,.4]]],free:[[0,[.4,-.8]],[1,[.5,-.8]]],nod:[[0,[-.8]],[1,[-.9]]]});c.Tk=c.t+t0+.17;c.C=chest(D);
    c.him(t0+.17,{x:dx+fa*2,z:to,c:.78,l:-.16,f:.30,b:-.38,th:.6},{h:[-.05,-.4],w:-1.9,o:[.46,-.05],t:0},eOut);roll(c,t0+.22,.34,{x0:dx+fa*14,x1:x2-fa*10,l0:1.5,l1:TAU2+.75});const e=t0+.56;c.at(e-.02,()=>{A.facing=-fa;});
    c.me(e+.09,{x:x2,z:c.z,c:.35,l:1.12,f:.46,b:-.80,rot:1},{h:[-.24,-.05],w:2.5,o:[.46,.80],t:-1.0,rot:1},eOut);for(const t of[e+.02,e+.07])c.at(t,()=>{const q=A.p[HAB];dust(q.x,A.gr(q.x),.8,A.dep);});c.go(e+.12);c.fa=-fa;c.cross=true;c.slip=to;c.Dend=dx+fa*2;
    c.live=()=>{act(D,[[.16,{x:dx+fa*2,z:to,c:.82,l:.04,f:.30,b:-.36,th:.6},{h:[-.05,-.6],w:-2.1,o:[.42,0],t:.1},eOut],[.38,{x:dx+fa*2,z:to,c:.82,l:0,f:.36,b:-.36,th:.4},{h:[.3,-.3],w:-.9,o:[.38,0],t:.15}],[.8,'guard','guard']],.82);after(.30,()=>{if(!D.dead)D.facing=fa;});};}},
  // ---------- the way out ----------
  spring:{slot:'out',n:'And away, over backward',can:c=>!c.behind&&!c.laid&&room(c,150),want:(m,c)=>[1+(c.up?1:0),'he can hit what stays where it is'],do(c){over(c,.42,132);}},
  leap:{slot:'out',n:'Off his back, and away',can:c=>!!c.behind&&!!c.up&&room(c,150),want:()=>[2,'he can hit what stays where it is'],do(c){over(c,.42,126);}},
  slink:{slot:'out',n:'Back down, and round him',want:()=>[.6,'it is not over, and she is in no hurry'],do(c){const{A}=c,fa=c.fa,X=clamp(c.far?c.ax:c.dx-fa*128,60,W-60);if(c.far){c.me(.34,{x:X-fa*4,z:c.dz,...CROUCH,rot:1},{...KNIFE,rot:1},sstep);c.go(.34);return;}
    c.me(.16,{x:lerp(c.ax,X,.5),z:c.z-6,c:.36,l:1.20,f:.40,b:-.66,rot:1},{h:[.0,.05],w:2.6,o:[.42,.84],t:-1.0,rot:1},eOut);c.me(.36,{x:X,z:c.z,...CROUCH,rot:1},{...KNIFE,rot:1},sstep);c.go(.38);}},
  // over what she has killed: not moving, but for her head
  perch:{slot:'after',n:'Stays over him',can:c=>!c.far,want:()=>[1,'it is hers'],do(c){const{A,D}=c,fa=c.fa,x=c.ax,z=c.z,B={x,z,c:c.laid?.36:.38,l:c.laid?1.02:1.10,f:.46,b:c.laid?-.34:-.62,th:.6,rot:1},in2=claw(A,()=>({x:D.p[CHE].x+fa*7,y:D.p[CHE].y-3}),14,1.35),L=(a,b)=>c.laid?a:b;c.me(.30,{...B,l:B.l+.04},{h:[.10,.10],w:2.3,...L(in2,{o:[.40,.88],ow:-.05}),t:-1.12,rot:1},eOut);
    // her head comes up, and goes to where the next one is; the knife in her left hand is still in him, and comes out of him last
    c.me(.62,{...B,l:B.l-.10},{h:[.24,-.02],w:2.6,...L(in2,{o:[.40,.88],ow:-.05}),t:-1.20,rot:1},sstep);if(c.laid)c.at(.70,()=>spray(D,{x:D.p[CHE].x+fa*7,y:D.p[CHE].y-3},-fa,6,.5));
    c.me(1.02,{...B,l:B.l-.06},{h:[.20,-.06],w:2.7,...L({o:[.62,.40],ow:-.35},{o:[.40,.88],ow:-.05}),t:-1.12,rot:1},sstep);c.go(1.02);}},
  turnback:{slot:'after',n:'Looks back at him once',can:c=>!!c.far,want:()=>[1,'it is hers'],do(c){const x=c.ax,z=c.dz;c.me(.40,{x,z,c:.36,l:1.10,f:.44,b:-.80,rot:1},{h:[.05,-.02],w:2.6,o:[.42,.88],t:-1.05,rot:1},sstep);c.me(.92,{x,z,...CROUCH,rot:1},{...KNIFE,rot:1},sstep);c.go(.92);}},
};
for(const k in B)B[k].k=k;HU.B=B;
HU.kit={own,keys,high,LEG,fly,roll,over,lo,at,floorAt,puff,rush,ghost,cutAt,slowMid,quickMid,hunts,top,ribs,thigh,ham,jaw,CROUCH,KNIFE,COIL,DRAWN,GUARDS,HISB,DOWNB};

// ---------- choosing, and putting it together ----------
// The one that suits the moment best, and seldom what she did last time. force: what a test asks for ({in, mid, cut, ans, out, after}; '' for none)
// (Her openings, her strikes and her answers: whatever suits the moment nearly as well as the best of them is in it, and of those she takes what she has shown least. So in
// time all of her comes out, and not the few that suit most moments best: "all her created moves, weapons and attack styles brought together", 30 December 2026.)
const styleOf=k=>HU.HEELS.includes(k)?'heels':HU.LEGS.includes(k)?'legs':HU.WIRE.includes(k)?'wire':'knives';HU.styleOf=styleOf;
// (counted within a fight and forgotten at the next, so that a fight is its seed's and nothing that went before it; and each fight has favourites of its own, from the first dice
// thrown in it, or every one would begin with the same: as Ilyas's do, phrase.js)
const NEAR=2.6,FAIR={mid:1,cut:1,ans:1};HU.used=null;V11.duelStart.push(()=>{HU.used=null;HU.last.length=0;});
const tastes=seed=>{const r=mulberry32((seed^0x5bd1e995)>>>0),q={};for(const k in B)q[k]=r()*3;return q;};
function fair(c,slot,rnd,min){const L=[];let best=-1e9;for(const k in B){const Q=B[k];if(Q.slot!==slot||Q.can&&!Q.can(c)||slot==='mid'&&c.beats.some(b=>B[b].slot==='mid'&&styleOf(b)===styleOf(k)))continue;const w=Q.want(c.m,c)[0]+((Q.for||{})[c.cmd]||0);if(w<(min==null?-1e9:min))continue;L.push([Q,w,HU.used[k]||0]);best=Math.max(best,w);}
  let q=null,top=-1e9;const M=L.filter(e=>e[1]>=best-NEAR),least=Math.min(...M.map(e=>e[2]));for(const[Q,w,n]of M){const i=HU.last.lastIndexOf(Q.k),s=(w-best)*.45-Math.min(2.4,(n-least)*.5)-(i<0?0:HU.last.length-i<=5?1.1:.3)+rnd()*.6;if(s>top){top=s;q=Q;}}return q;}
function choose(c,slot,rnd,min,as){const F=as!==undefined?as:HU.force&&HU.force[slot];if(F==='')return null;if(F&&B[F])return B[F];if(FAIR[slot])return fair(c,slot,rnd,min);let q=null,top=min==null?-1e9:min;
  for(const k in B){const Q=B[k];if(Q.slot!==slot||Q.can&&!Q.can(c))continue;const w=(Q.want(c.m,c)[0])+((Q.for||{})[c.cmd]||0),i=HU.last.lastIndexOf(k),s=w-(i<0?0:HU.last.length-i<=5?1.1:.45)+rnd()*.9;if(w<(min==null?-1e9:min))continue;if(s>top||!q){top=s;q=Q;}}return q;}
function compose(A,D,res,cmd,how){if(!HU.used)HU.used=tastes(res.seed);const m=read(A,D,res),c=sheet(A,D,m,cmd),rnd=mulberry32((res.seed^0x7a11e5)>>>0);Object.assign(c,{beats:[],log:[],pace:1,wound:how==='wound',miss:how==='miss',kill:how==='kill',out:res.out,ans:D.react||null,kd:!!(how==='wound'&&res.kd),K:clamp(res.knock||0,0,60),slip:null,fum:res.out==='fumble',z:clamp(D.lane-4,DEP_MIN,DEP_MAX)});c.ax=A.p[PEL].x;
  const put=(slot,min,as)=>{const Q=choose(c,slot,rnd,min,as);if(!Q)return null;c.beats.push(Q.k);c.log.push([Q.n,Q.want(m,c)[1],+c.t.toFixed(2)]);Q.do(c);return Q;};
  // (near him already, there is no way in to be shown: she only gathers herself)
  put('in',.5);
  if(c.miss){const q=put('ans');if(!q||c.Tk==null||!c.live)return null;c.end=q;put('out');return c;}
  // (an opening: always for a Sweep, two times in three for a Slash, now and then for the others)
  if(HU.force&&HU.force.mid!=null||cmd==='sweep'&&!c.near||rnd()<({slash:.66,overhead:.4,thrust:.25}[cmd]||.3))put('mid',.7);
  // (and when he dies of it, or it is one of her best, she does not stop at one opening: another way of hers goes in behind the first, a blade and then a heel and then her legs, for as
  // long as he is still on his feet. The last man standing gets three.)
  const F=HU.force&&HU.force.then,last=c.kill&&S.F.filter(f=>f.team===D.team&&!f.dead).length<2,most=F?F.length:HU.force&&HU.force.mid!=null?0:last?2:(c.kill||res.out==='crit')&&rnd()<.75?1:0;
  for(let i=0;i<most&&c.beats.length&&!c.low&&!c.behind;i++)if(!put('mid',.7,F?F[i]:undefined))break;
  const q=put('cut');if(!q||c.Tk==null)return null;c.end=q;if(c.kill){if(!c.dead)return null;put('after');}else{if(!c.live)return null;put('out');}return c;}
HU.compose=compose;

// ---------- handing it to the game (as phrase.js does for Ilyas) ----------
const HEELS=['sting','hook','nail','scorp','both','wheel'];HU.HEELS=HEELS;HU.TWO=['trap','climb','saw','cross'];HU.LEGS=['snare','rana','python','scissor','boa','armlock'];HU.WIRE=['lasso','haul','reelin','gallow','windup','snag'];
const KINDS=['slash','thrust','overhead','sweep'],OUTS=['hit','crit','block','dodge','fumble'];
const able=(A,D,kind,res,opts)=>HU.on&&CH.on&&hunts(A)&&!S.warming&&!!D&&!D.dead&&!D.downed&&!A.downed&&KINDS.includes(kind)&&OUTS.includes(res.out)&&!A.clinch&&!D.clinch&&!A.mount&&!D.mount&&!A.oneArm&&!(opts&&opts.res2)&&!res.weaponHit&&!res.drive&&!res.wallRes&&!res.divRes&&!res.table&&D.beast!=='lizard'&&!tableBetween(A,D)&&!(S.divs.length&&divBetween(A,D));
// A man already on the floor: the blow is the game's own (he lies as the game has him, and it lands when the game says), and how she gets there is hers. She comes
// down on him out of the air, and is off him again before he can take hold of her
const prey=(A,D,kind,opts)=>HU.on&&hunts(A)&&!S.warming&&!!D&&D.downed&&!D.dead&&KINDS.includes(kind)&&!A.downed&&!A.clinch&&!A.mount&&!(opts&&opts.res2);
function fallOn(A,D,res,P){const Ti=P.Timp,fa=Math.sign(D.p[CHE].x-A.station)||A.facing,m={hurt:0},c=sheet(A,D,{...m,fa,E:null},'thrust'),X0=D.p[CHE].x,on={x:X0-fa*22,z:c.z,...high(c,42),lg:[.50,.22,.40,.28],rot:1},pt=()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y-2}),k=Math.max(1,Ti/.5),t0=Ti-.44*k;
  c.pace=1;c.fa=fa;c.ax=A.station;A.facing=fa;let heelOn=false;const g=Math.max(96,Math.min(150,Math.abs(X0-A.station)));c.me(Math.max(.02,t0),{x:X0-fa*g,z:c.z,...COIL,rot:1},{...DRAWN,rot:1},eOut);const n0=c.a.length;
  fly(c,Math.max(.02,t0),.28*k,{x0:X0-fa*(g-36),h0:52,x1:X0-fa*4,h1:74,top:108,l0:1.18,l1:.70,legs:[[0,LEG.off],[.45,LEG.long],[1,[.56,.32,.44,.38]]],knife:[[0,[-.2,-.6,1.9]],[.6,[-.05,-.95,1.5]],[1,[.10,-.92,1.3]]],free:[[0,[.4,-.8]],[1,[.62,-.1]]],nod:[[0,[-.8]],[1,[-.4]]]});
  if(HU.how?HU.how==='heels':res.seed>>>3&1){const hx=()=>{const q=mix(D.p[CHE],D.p[HEAD],.10);return{x:q.x-fa*2,y:q.y-3};};heelOn=true;c.a.length=n0;spur(c,0,Ti-.20*k,Ti+.24);spur(c,1,Ti-.20*k,Ti+.24);
    fly(c,Math.max(.02,t0),.36*k,{x0:X0-fa*(g-36),h0:52,x1:X0-fa*14,h1:112,top:126,l0:1.18,l1:TAU2+.10,turn:quickMid,legs:[[0,LEG.off],[.3,LEG.ball],[.7,LEG.ball],[1,[.18,.62,.10,.64]]],knife:[[0,[-.2,-.6,1.9]],[.4,[.25,.3,2.5]],[1,[-.30,-.35,2.2]]],free:[[0,[.4,-.8]],[.4,[.45,.45]],[1,[.5,-.4]]],nod:[[0,[-.6]],[.4,[.8]],[1,[.4]]]});
    c.me(Ti,pose(c,X0-fa*14,76,.16,to(heel(A,hx,6),.1,.7),to(heel(A,()=>{const q=hx();return{x:q.x-fa*12,y:q.y+1};},6),-.02,.7)),{h:[-.36,-.30],w:2.2,o:[.55,-.2],t:.35,rot:1},eIn);
    c.me(Ti+.12,pose(c,X0-fa*18,42,.98,to(heel(A,hx,6),.1,.5),to(heel(A,()=>{const q=hx();return{x:q.x-fa*12,y:q.y+1};},6),-.02,.5)),{h:[-.1,-.2],w:2.5,o:[.44,.66],t:-.7,rot:1},eOut);c.me(Ti+.22,pose(c,X0-fa*18,44,1.02,to(heel(A,hx,6),.1,.5),to(heel(A,()=>{const q=hx();return{x:q.x-fa*12,y:q.y+1};},6),-.02,.5)),{h:[-.1,-.2],w:2.5,o:[.44,.66],t:-.8,rot:1});
    bite(c,Ti,hx,10,540);}
  else{c.me(Ti-.07*k,{...on,l:.72},{h:[.05,-.98],w:1.35,o:()=>({x:D.p[CHE].x-fa*2,y:D.p[CHE].y-8}),t:-.4,rot:1},eIn);c.me(Ti,{...on,...high(c,36),l:1.10},{...through(A,pt,21,1.42),...claw(A,()=>({x:D.p[CHE].x+fa*8,y:D.p[CHE].y-2}),17,1.30),t:-.7,rot:1},eIn);c.me(Ti+.20,{...on,...high(c,36),l:1.12},{...through(A,pt,21,1.42),...claw(A,()=>({x:D.p[CHE].x+fa*8,y:D.p[CHE].y-2}),17,1.30),t:-.75,rot:1});}
  c.go(Ti+.22);c.dx=X0;c.up=true;const stay=D.hp-res.dmg<=0&&(res.out==='hit'||res.out==='crit');if(stay){c.laid=true;c.near=true;c.ax=X0-fa*22;B.perch.do(c);}else{c.dx=X0+fa*18;if(room(c,140))over(c,.42,124);else{c.up=false;B.slink.do(c);}}
  const end=c.t+.34;c.a.push([end,'guard','guard',sstep]);const a=track(A,c.a,clampStage(c.ax));P.att={t0:S.t,end,body:a.body,arm:a.arm,swing:true};P.Tend=Math.max(P.Tend,end);P.strikeX=clampStage(c.ax);for(const q of c.ev)P.events.push({t:q[0],fn:q[1]});
  P.events.push({t:c.t-.02,fn:()=>{A.station=clampStage(c.ax);A.lane=clamp(c.z,DEP_MIN,DEP_MAX);resyncSides();}});P.events.sort((x,y)=>x.t-y.t);HU.log={beats:[heelOn?'preyheel':'prey'],log:[[heelOn?'Both heels, down on him where he lies':'Down on him where he lies','he is on the floor, and that is her country',0]],how:'prey',Tk:Ti,t:c.t};return P;}
{const pa=planAttack;planAttack=function(A,D,kind,res,opts){
  if(prey(A,D,kind,opts)){const P=pa.apply(this,arguments);return P&&P.att&&P.Timp>.24?fallOn(A,D,res,P):P;}
  if(!able(A,D,kind,res,opts))return pa.apply(this,arguments);
  const landed=res.out==='hit'||res.out==='crit',how=!landed?'miss':D.hp-res.dmg<=0?'kill':'wound',f0=[A.facing,D.facing],fa=Math.sign(D.station-A.station)||A.facing;A.facing=fa;D.facing=-fa;const c=compose(A,D,res,kind,how);if(!c){A.facing=f0[0];D.facing=f0[1];return pa.apply(this,arguments);}
  for(const k of c.beats)HU.used[k]=(HU.used[k]||0)+1;HU.last.push(...c.beats);if(HU.last.length>14)HU.last.splice(0,HU.last.length-14);HU.log={beats:c.beats,log:c.log,how,cmd:kind,Tk:c.Tk,t:c.t};
  const dep0=c.z;c.z=dep0;
  if(how!=='kill'){if(landed)res.knock=0;const P=CH.big.stage(A,D,res,c,{Tend:Math.max(c.t+.36,c.Tk+.9),out:.34,log:{beats:c.beats,log:c.log}});
    // (her station and his are where the sequence has left them, on whichever side that is)
    P.events.push({t:(c.t-.015)*elfRate(A),fn:()=>{A.station=clampStage(c.ax);if(!D.dead&&!D.downed&&!D.action)D.facing=Math.sign(A.station-D.station)||D.facing;}});P.events.sort((x,y)=>x.t-y.t);const lv=P.live;P.live=()=>{lv();if(c.cross)D.station=clampStage(c.Dend);};return P;}
  // a kill: the end of it is hers, and the game lets the body go where she leaves it
  const r=elfRate(A),Tk=c.Tk,Tend=c.t+.34,endX=clampStage(c.ax),t0=S.t,far={x:-9999,y:-9999};c.a.push([Tend,'guard','guard',sstep]);const a=track(A,c.a,endX),d=track(D,c.d),M={C:c.C,dead:c.dead};
  const seg=()=>{const ex=S.game.ex,lt=S.t-(ex?ex.t0:t0);if(lt<Tk-.004)return[far,far];const C=M.C();return[C,C];};
  res.tech={...res.tech,name:c.end.n,knock:.01,lash:false,fin:{type:'feel',name:c.end.n,say:c.log.map(q=>q[0]).join(', '),knock:.01,K:M}};res.kind=c.end.as||'slash';res.knock=0;for(const q of['propDmg','kd'])if(res[q])res[q]=q==='propDmg'?0:null;
  const ev=c.ev.map(q=>({t:q[0],fn:q[1]}));ev.push({t:c.t-.02,fn:()=>{A.station=endX;A.lane=clamp(c.z,DEP_MIN,DEP_MAX);}});ev.sort((x,y)=>x.t-y.t);for(const L of[a.body,a.arm,d.body,d.arm])for(const q of L)q.t*=r;for(const q of ev)q.t*=r;
  CH.log={beats:c.beats,log:c.log,Tk,Tend,m:c.m};A.animLast=null;A.spin=null;FEEL.stat.kills++;FEEL.lastKill='hunt';
  return{att:{t0:S.t,end:Tend*r,body:a.body,arm:a.arm,swing:true},react:{t0:S.t,end:Tend*r,body:d.body,arm:d.arm,quiet:true},Timp:Tk*r,Td:(Tk+.02)*r,Tend:Tend*r,strikeX:endX,Cfn:M.C,contactSeg:seg,contactVel:()=>({x:fa*300,y:0}),
    dash:Math.round(Math.abs(D.station-A.station)),theta:0,events:ev,tWind:.1*r,vault:false,around:false,slip:null,dir:fa,sec:null,anim:{variant:null,combo:null},feel:'phrase',Tfree:c.t,rigidFrom:null};};}

// ---------- his blow ----------
// Out of its way from where she is: flat, with it going over her (a Slash, a Thrust); over backward off her hands, and her heels go past his face as they leave (a
// Thrust, a Sweep, with room behind her); straight up off all fours, over it (a Sweep); round on one hand to the side of it (an Overhead, or a Slip). The game has settled that it
// misses, and the lane or the ground it gives her.
const sheetOf=(A,fa)=>{const L=[[0,'now','now']],ev=[],c={A,D:null,fa,z:A.lane,dz:A.lane,t:0,ax:A.station,dx:A.station,a:L,ev,me:(t,b,a,e)=>L.push([t,b,a,e]),at:(t,fn)=>ev.push({t,fn}),go(t){this.t=t;}};return c;};
const says=(c,t,w)=>c.at(t,()=>popup(c.A,w,'#ffe299',null,20,-34));
function evade(D,A,kind,res,Ti,R){const fa=D.facing,x0=D.station,u=((res.seed>>>3)%1000)/1000,c=sheetOf(D,fa),to2=R.slip!=null?R.slip:null,back=roomBehind(D),want=HU.how;let end;c.D=A;
  if(to2!=null&&(!want||want==='round')){const z0=D.lane,T0=Math.max(.02,Ti-.20),Te=Ti+.42;turnOn(c,T0,Ti-.02,Ti+.04,Ti+.24,true);ghost(c,T0,.36);puff(c,T0+.01,.9);
    c.me(T0,{x:x0,z:z0,...COIL,rot:1},{...DRAWN,rot:1},eOut);const P=(x,z,h,l,F,B)=>({...pose(c,x,h,l,F,B),z});
    c.me(Ti,P(x0-fa*8,lerp(z0,to2,.7),44,1.58,[.10,.52],[-.86,.10]),{h:[.42,.58],w:3.1,o:[.32,.74],t:-.7,rot:1},null);c.me(Ti+.16,P(x0-fa*10,to2,40,1.52,[.12,.46],[-.72,.34]),{h:[.36,.50],w:3.0,o:[.34,.80],t:-.8,rot:1},null);c.me(Ti+.28,{x:x0,z:to2,...COIL,rot:1},{...DRAWN,rot:1},eOut);
    c.a.push([Te,'guard','guard',sstep]);says(c,Ti,'Round it');c.at(Ti-.05,()=>S.hooks.sound('swoosh',.9,{A:D}));c.at(Ti+.3,()=>{D.lane=to2;});end=Te;
    const k=track(D,c.a,x0);return{t0:S.t,end,body:k.body,arm:k.arm,slip:to2,evs:c.ev};}
  if((kind==='thrust'||kind==='sweep')&&back>96&&(want?want==='over':u<.62)){const d=clamp(back-20,70,104),T0=Math.max(.02,Ti-.13);c.me(T0,{x:x0,z:c.z,...COIL,rot:1},{...DRAWN,rot:1},eOut);puff(c,T0+.01,1);ghost(c,T0,.4);c.at(T0,()=>S.hooks.sound('vault',.8));spur(c,0,T0+.04,T0+.26);
    fly(c,T0,.36,{x0:x0+fa*18,h0:46,x1:x0-fa*(d-20),h1:46,top:84,l0:1.0,l1:-TAU2+1.10,turn:slowMid,legs:[[0,[.3,.7,-.1,.8]],[.18,[.90,.10,.62,.46]],[.42,[.70,-.10,.55,.30]],[.68,[.30,.60,.10,.70]],[1,[.44,.62,-.30,.72]]],knife:[[0,[.2,-.6,1.6]],[.3,[.3,-.2,2.2]],[1,[-.1,.0,2.5]]],free:[[0,[.3,-.9]],[.45,[.1,-1]],[.7,[.3,-.5]],[1,[.56,.50]]],nod:[[0,[-.5]],[.4,[-.7]],[1,[-.9]]]});
    puff(c,T0+.36,1);c.me(T0+.46,{x:x0-fa*d,z:c.z,...COIL,rot:1},{...DRAWN,rot:1},eOut);const g=clampSt(D,x0-fa*d*.55);end=T0+.80;c.a.push([end,'guard','guard',sstep]);says(c,Ti,'Over backward');c.at(T0+.44,()=>{D.station=g;});
    const k=track(D,c.a,g);return{t0:S.t,end,body:k.body,arm:k.arm,slip:null,evs:c.ev};}
  if(want?want==='leap':kind==='sweep'){const T0=Math.max(.02,Ti-.17),Tl=Ti+.24;c.me(T0,{x:x0,z:c.z,...COIL,c:.28,rot:1},{...DRAWN,rot:1},eOut);puff(c,T0+.01,1.1);ghost(c,T0,.3);c.at(T0,()=>S.hooks.sound('vault',.7));
    c.me(Ti-.02,pose(c,x0-fa*14,112,1.02,[.20,.22],[-.10,.26]),{h:[-.15,-.45],w:2.2,o:[.72,.20],t:-.7,rot:1},eOut);c.me(Ti+.09,pose(c,x0-fa*24,106,1.18,[.16,.24],[-.20,.28]),{h:[-.1,-.35],w:2.3,o:[.62,.50],t:-.9,rot:1},null);c.me(Tl,{x:x0-fa*26,z:c.z,...COIL,c:.29,rot:1},{...DRAWN,rot:1},eIn);puff(c,Tl,1.1);
    end=Tl+.34;c.a.push([end,'guard','guard',sstep]);says(c,Ti,'Over it');const k=track(D,c.a,x0);return{t0:S.t,end,body:k.body,arm:k.arm,slip:null,evs:c.ev};}
  // flat, her chest on the floor and both legs out behind her, and back out from under it as it comes down
  const T0=Math.max(.02,Ti-.13);c.me(T0,{x:x0,z:c.z,...COIL,rot:1},{...DRAWN,rot:1},eOut);const b=clamp(back-10,0,46),F={...pose(c,x0-fa*b,19,1.50,[-.93,.08],[-.96,.13])};c.me(Ti-.02,F,{h:[.34,.14],w:3.1,o:[.86,.12],t:-.9,rot:1},eOut);c.me(Ti+.12,{...F,x:x0-fa*(b+4)},{h:[.34,.14],w:3.1,o:[.86,.12],t:-1.0,rot:1});
  for(const i of[HAB,FTB])c.at(Ti-.02,()=>dust(D.p[i].x,D.gr(D.p[i].x),.9,D.dep));says(c,Ti,'Under it');end=Ti+.46;c.a.push([end,'guard','guard',sstep]);const k=track(D,c.a,x0);return{t0:S.t,end,body:k.body,arm:k.arm,slip:null,evs:c.ev};}
// Stopped with a heel: back on one hand, the other foot under her, and the steel of her shoe is where his blade arrives
const stopAt=(D,c,C,o)=>{const fa=D.facing,x0=D.station,x=clamp((C.x-x0)*fa,20,110),px=x0+fa*Math.min(4,x-66)-fa*(o||0);return{...pose(c,px,27,-1.04,to(heel(D,()=>({x:C.x-fa*(o||0),y:C.y}),0),.8,-.3),sole(D,px-fa*20)),z:D.lane};};
function heelStop(D,A,kind,Ti,Cfn){const fa=D.facing,x0=D.station,c=sheetOf(D,fa),T0=Math.max(.02,Ti-.17),C=Cfn(),P=o=>stopAt(D,c,C,o);c.D=A;
  c.me(T0,{x:x0,z:c.z,c:.40,l:.70,f:.36,b:-.50,rot:1},{h:[-.1,.0],w:2.4,o:[.05,.92],t:-.5,rot:1},eOut);c.me(Ti-.01,P(0),{h:[.20,-.34],w:-1.2,ow:-.05,o:palm(D,x0-fa*66),t:.5,rot:1},eOut);c.me(Ti+.16,P(9),{h:[.16,-.30],w:-1.1,ow:-.05,o:palm(D,x0-fa*72),t:.55,rot:1},eOut);
  c.me(Ti+.30,{x:x0-fa*6,z:c.z,c:.38,l:.80,f:.42,b:-.56,rot:1},{h:[-.1,.05],w:2.5,o:[.30,.88],t:-.6,rot:1},sstep);const end=Ti+.52;c.a.push([end,'guard','guard',sstep]);spur(c,0,T0+.04,Ti+.24);
  c.at(Ti,()=>{const q=Cfn();sparks(q,9,'#eef3f9',D.dep);S.hooks.sound('clang',.9);popup(D,'With her heel','#ffe299',null,20,-34);});const k=track(D,c.a,x0);return{t0:S.t,end,body:k.body,arm:k.arm,slip:null,evs:c.ev};}
// One that comes down on her: caught where the two blades cross, over her head, and thrown off to one side
function crossStop(D,A,Ti,Cfn){const fa=D.facing,x0=D.station,c=sheetOf(D,fa),T0=Math.max(.02,Ti-.16),C=Cfn(),P=(l,cr,o)=>({x:x0-fa*(34+(o||0)),z:c.z,c:cr,l,f:.50,b:-.66,th:.25,rot:1}),at2=(x,y)=>()=>({x:C.x+fa*x,y:C.y+y}),pt=at2(0,-8),dn=at2(-8,6);c.D=A;   // (where the game has his blade arrive, and she is back from there, her arms out to it)
  c.me(T0,{x:x0-fa*14,z:c.z,...COIL,rot:1},{h:[.10,.05],w:-.3,o:[.40,.20],ow:-.6,t:-.8,rot:1},eOut);c.me(Ti-.01,P(.70,.40),{...through(D,pt,15,-.55),...claw(D,pt,14,-1.45),t:-.45,rot:1},eIn);c.me(Ti+.12,P(.84,.34,6),{...through(D,dn,14,-.40),...claw(D,dn,13,-1.30),t:-.55,rot:1},eOut);
  c.me(Ti+.26,P(.92,.38,-14),{h:[.62,.10],w:.35,o:[-.05,.10],ow:-2.4,t:-.6,rot:1},eOut);const end=Ti+.56;c.a.push([end,'guard','guard',sstep]);c.at(Ti,()=>{sparks(pt(),12,'#eef3f9',D.dep);S.hooks.sound('clang',1);popup(D,'Between the two','#ffe299',null,20,-34);});c.at(Ti+.19,()=>S.hooks.sound('swoosh',1.2,{A:D}));
  const k=track(D,c.a,x0);return{t0:S.t,end,body:k.body,arm:k.arm,slip:null,evs:c.ev};}
// Too late for it: she has started back from it, no higher than she was, when it lands (hitReaction has her from there)
function caught(D,Ti){const f=D.facing,x=D.station,c=sheetOf(D,f);c.me(Math.max(.03,Ti-.10),{x,z:c.z,...COIL,rot:1},{...DRAWN,rot:1},eOut);c.me(Ti,{x:x-f*8,z:c.z,c:.38,l:.98,f:.50,b:-.66,rot:1},{h:[-.05,-.15],w:2.4,o:[.60,.50],t:-.6,rot:1},eOut);
  const end=Ti+.2;c.a.push([end,'guard','guard']);const k=track(D,c.a,x);return{t0:S.t,end,body:k.body,arm:k.arm,slip:null,evs:[]};}
// (the first blows of a combination, each met with the heel from where she is, and then whatever she does about the last of them: comboReact, sk_anim.js)
{const cr=comboReact;comboReact=function(D,A,P,R,snap){if(!hunts(D)||!P||!R||!P.hits||!P.hits.length||D.dead||D.downed)return cr.apply(this,arguments);const x0=D.station,fa=D.facing,c=sheetOf(D,fa);let t=0;
  for(const h of P.hits){const Ts=Math.max(t+.03,h.IL-.16);if(Ts<h.IL-.04)c.me(Ts,{x:x0,z:c.z,...COIL,rot:1},{...DRAWN,rot:1},eOut);
    if(h.beat)c.me(h.IL+.08,{x:x0-fa*5,z:c.z,...COIL,c:.30,rot:1},{h:[.30,.40],w:1.9,o:[.40,.86],t:-.9,rot:1},eOut);
    else{const H={h:[.20,-.34],w:-1.2,ow:-.05,o:palm(D,x0-fa*66),t:.5,rot:1};c.me(h.IL-.005,stopAt(D,c,h.B,0),H,eOut);c.me(h.IL+.07,stopAt(D,c,h.B,7),H,eOut);spur(c,0,Math.max(.01,h.IL-.12),h.IL+.12);}t=h.IL+.10;}
  const k=track(D,c.a,null),keep=q=>q.t>t+.05;return{...R,body:[...k.body,...R.body.filter(keep)],arm:[...k.arm,...R.arm.filter(keep)],evs:[...(R.evs||[]),...c.ev],end:Math.max(R.end||0,t+.24)};};}
{const pr=planReaction;planReaction=function(D,A,kind,res,Timp,Cfn,theta,rnd,snap,faO){const R=pr.apply(this,arguments);if(!hunts(D)||S.warming||D.downed||D.clinch||D.mount||!R||!A||faO!=null&&Math.sign(faO)===D.facing)return R;
  try{if(res.out==='dodge')return evade(D,A,kind,res,Timp,R);if(res.out==='block'&&!D.counter&&D.react!=='turn')return(HU.how?HU.how==='cross':kind==='overhead'||kind==='slash'&&(res.seed>>>4&3)===0)?crossStop(D,A,Timp,Cfn):heelStop(D,A,kind,Timp,Cfn);if(res.out==='hit'||res.out==='crit')return caught(D,Timp);}catch(e){HU.err=String(e&&e.stack||e);}return R;};}
// (an elf's own dodges are for the others: hers are above)
{const ee=elfEvade;elfEvade=function(ex){if(ex&&hunts(ex.D))return;return ee.apply(this,arguments);};}
// A blow that lands: knocked back along the floor on all fours, her hand dragging; a big one turns her once over backward, and she lands as she stood
{const hr=hitReaction;hitReaction=function(D,zone,fa,res){if(!hunts(D)||D.dead||D.downed||res.kd||!D.curBody)return hr.apply(this,arguments);const st=D.station,big=res.out==='crit'||res.dmg>=18,c=sheetOf(D,D.facing),f=D.facing,b=Math.sign(fa)===f?-1:1;c.z=D.lane;
  if(big&&b>0&&roomBehind(D)>60){c.me(.07,pose(c,st-f*4,46,.30,[.30,.50],[-.30,.60]),{h:[.2,-.5],w:1.4,o:[.5,-.4],t:.6,rot:1},eOut);fly(c,.07,.34,{x0:st-f*4,h0:58,x1:st-f*30,h1:44,top:76,l0:.30,l1:-TAU2+1.12,turn:slowMid,legs:[[0,[.40,.62,.10,.70]],[.3,LEG.ball],[.7,[.30,.60,.10,.70]],[1,[.44,.62,-.30,.72]]],knife:[[0,[.2,-.6,1.6]],[1,[-.1,.0,2.5]]],free:[[0,[.4,-.8]],[1,[.56,.50]]],nod:[[0,[.7]],[.5,[.3]],[1,[-.9]]]});
    c.me(.52,{x:st-f*30,z:c.z,...COIL,c:.30,rot:1},{...DRAWN,rot:1},eOut);puff(c,.42,1.2);for(const t of[.44,.50,.56])c.at(t,()=>dust(D.p[HAB].x,D.gr(D.p[HAB].x),.8,D.dep));c.a.push([1.0,'guard','guard',sstep]);}
  else{const head=zone==='head';c.me(.07,{x:st-f*b*8,z:c.z,c:.40,l:head?.62:.94,f:.50,b:-.62,th:.25,rot:1},{h:[.0,-.2],w:2.2,o:[.52,.30],t:head?.75:.35,rot:1},eOut);c.me(.24,{x:st-f*b*20,z:c.z,c:.33,l:1.16,f:.62,b:-.60,th:.25,rot:1},{h:[-.05,.1],w:2.6,o:[.56,.80],t:-.2,rot:1},eOut);
    for(const t of[.12,.18,.24])c.at(t,()=>dust(D.p[HAB].x,D.gr(D.p[HAB].x),.8,D.dep));c.a.push([.72,'guard','guard',sstep]);}
  const k=track(D,c.a,st),t0=S.t;D.action={t0,end:c.a[c.a.length-1][0],body:k.body,arm:k.arm,quiet:true};for(const q of c.ev)after(q.t,()=>{if(!D.dead&&!D.downed)q.fn();});};}

// ---------- her Grab ----------
// (asked for with her legs, 29 December 2026.) She does not take hold of a man's collar: she is up on him with her legs round his waist, or on his back with both blades at
// his throat. The roll, what a grab, a dirty blow or a throw costs and does, and where he comes down are the game's; how it is done is hers. A goblin or a lizard is grabbed
// the game's way, and so is a man thrown at a wall, a table or the furniture.
const nape=D=>()=>{const q=mix(D.p[CHE],D.p[HEAD],.30);return{x:q.x-D.facing*7,y:q.y};},gullet=D=>()=>{const q=neck(D)();return{x:q.x+D.facing*4,y:q.y};};
const waist=(D,fa,a,d)=>()=>({x:D.p[PEL].x+fa*a,y:D.p[PEL].y+d});
// how she hangs on him, wherever he is: o.x nearer or farther, o.h higher, o.l how far over, o.F and o.B her feet if they are not crossed behind him
function hang(A,D,o){o=o||{};const fa=A.facing,q=D.p[PEL],s=Math.sin(S.t*1.7+A.idx);return{...poseOf(A,D.lane-4,q.x-fa*(23+(o.x||0)),A.gr(q.x)-q.y+15+(o.h||0)+1.2*s,(o.l==null?D.facing===fa?-.08:-.19:o.l)+.03*s,o.F||to(waist(D,fa,19,-3),.6,.1),o.B||to(waist(D,fa,22,5),.6,.2)),f:.4,b:-.4};}
const hangB=(A,D,o)=>({top:.96,...FEEL.kit.bod(A,hang(A,D,o))});
// (the point under his chin; and however near he comes, her hand stays in front of her)
const hangA=(A,D,o)=>{const back=D.facing===A.facing,th=gullet(D);return{owk:1,...FEEL.kit.arm(A,{...(back?{...through(A,th,15,.38),...claw(A,th,13,-.32),t:.05}:{h:()=>{const q=th(),x=A.p[CHE].x,d=(q.x-x)*A.facing-17;return{x:x+A.facing*Math.max(12,d),y:q.y+12};},w:-.62,o:nape(D),ow:1.9,t:.20}),rot:1,...o})};};
// and how he stands under her: leaning away from the weight of her, a foot back, and a hand to whatever of her he can get at
const underB=(f,q)=>{const s=Math.sin(S.t*1.7+q.a.idx),k=q.behind;return{crouch:.73+.012*s,lean:(k?.20:-.15)+.03*s,stF:(k?.54:.38)*f.leg,stB:(k?-.36:-.54)*f.leg,th:.3};};
const underA=(f,q)=>({off:{fn:()=>q.behind?mix(q.a.p[ELF],q.a.p[HAF],.55):mix(q.a.p[PEL],q.a.p[KNF],.55)},tilt:q.behind?-.2:-.05});
// (the game's note of the pose she is in says nothing of her being off the floor: what she does next starts from where she is)
const asIs=A=>{const a=A.action,t=a?S.t-a.t0:0;return{...(a&&t<=a.end?sample(a.body,t,(p,q,u)=>blendBody(A,p,q,u)):A.guardBody())};};
{const ba=beginAction;beginAction=function(A){const q=holds(A)&&!S.warming?asIs(A):null,r=ba.apply(this,arguments);if(q)A.curBody=q;return r;};}
{const cs=clinchSolve;clinchSolve=function(){const L=S.clinches;if(!L.some(q=>q.a.hung))return cs();S.clinches=L.filter(q=>!q.a.hung);try{cs();}finally{S.clinches=L;}};}
const page=(A,D,fa,w)=>sheet(A,D,{fa,hurt:0,E:null},w),timed=(L,r)=>L.map(q=>({...q,t:q.t*r}));
// the keys of a page, made into what the game plays (r: an elf's plan is pressed into less time after it is made, sk_elf.js; these are written as they are seen)
const played=(f,L,endX,r,o)=>{const k=track(f,L,endX);return{t0:S.t,end:L[L.length-1][0]*r,body:timed(k.body,r),arm:timed(k.arm,r),...o};};
const tell=e=>{HU.err=String(e&&e.stack||e);};

function leapOn(A,D,gr,P){const r=elfRate(A),ok=!!gr.ok,fa=Math.sign(D.station-A.station)||A.facing,x0=A.station,gap=(D.station-x0)*fa,c=page(A,D,fa,'grab'),Tc=.29+Math.max(0,gap-120)/520,dx=c.dx,hx=dx-fa*23,grab=P.events[0].fn,back=!!gr.behind;A.facing=fa;
  c.me(.09,{x:x0,z:c.z,...COIL,c:.28,rot:1},{...DRAWN,rot:1},eOut);puff(c,.10,1.2);ghost(c,.10,.26);rush(c,.12,1.1);c.at(.10,()=>S.hooks.sound('vault',.9));
  c.me(lerp(.09,Tc,.58),pose(c,lerp(x0,hx,.60),90,.34,[.66,-.04],[.44,.40]),{h:[.05,-.80],w:-.2,o:[.62,-.45],ow:-.5,t:-.3,rot:1},null);let end;
  if(ok){end=Tc+.44;c.him(Tc-.03,{x:dx,...GUARDS,...(back?{}:{l:-.04})},back?DOWNB:HISB,eOut);c.him(Tc+.09,{x:dx+fa*5,c:.64,l:back?.36:-.32,f:back?.62:.36,b:back?-.34:-.62,th:.3},{h:back?[.46,-.1]:[.30,-.35],w:back?-.2:-1.1,o:back?[.4,-.4]:[.42,-.35],t:back?-.3:.2},eOut);c.d.push([end,'guard','guard',sstep]);
    c.at(Tc-.004,()=>{A.station=clampSt(A,D.station-fa*clinchGap(A,D));});c.at(Tc,()=>{S.shake=Math.max(S.shake,6);dust(D.p[FTB].x,D.gr(D.p[FTB].x),1,D.dep);S.hooks.sound('thud',260);});}
  else{end=Tc+.66;c.me(Tc,pose(c,hx-fa*16,80,-.10,[.62,.06],[.48,.26]),{h:[.30,-.70],w:-.8,o:[.62,-.30],ow:-.4,t:.1,rot:1},null);c.me(Tc+.11,pose(c,hx-fa*40,50,-.62,[.72,.20],[.52,.44]),{h:[.30,-.60],w:-1,o:[-.40,.40],ow:2.6,t:.3,rot:1},null);
    c.me(Tc+.22,{x:x0,z:c.z,c:.32,l:.70,f:.46,b:-.56,rot:1},{h:[-.2,-.1],w:2.4,o:[.30,.86],t:-.4,rot:1},eIn);puff(c,Tc+.21,1.2);c.a.push([end,'guard','guard',sstep]);
    c.him(Tc-.05,{x:dx,c:.78,l:-.12,f:.40,b:-.46},{h:[.26,-.2],w:-1,o:[.30,-.25],t:-.1},eOut);c.him(Tc+.07,{x:dx,c:.76,l:.26,f:.50,b:-.44},{h:[.64,-.18],w:-1.2,o:[.78,-.10],t:.1},eIn);c.d.push([Tc+.50,'guard','guard',sstep]);}
  const att=ok?{body:null}:played(A,c.a,null,r);
  if(ok){const k=track(A,c.a,null),w=(t,o,e)=>{k.body.push({t,v:()=>hangB(A,D,o),e});k.arm.push({t,v:()=>hangA(A,D),e});};w(Tc,{h:6,l:.16},eIn);w(Tc+.12,{h:-3,l:-.20},eOut);w(end,null,sstep);Object.assign(att,{t0:S.t,end:end*r,body:timed(k.body,r),arm:timed(k.arm,r)});}
  return{...P,att,react:played(D,c.d,null,r),Tend:(end+.06)*r,strikeX:hx,events:[{t:Tc*r,fn:grab},...c.ev.map(q=>({t:q[0]*r,fn:q[1]}))].sort((x,y)=>x.t-y.t)};}
{const pg=planGrab;planGrab=function(A,D,gr){const P=pg.apply(this,arguments);if(S.warming||!hunts(A)||!D||D.beast||D.mount||!P||!P.att||!P.events||!P.events.length||gr&&gr.toll)return P;try{return leapOn(A,D,gr,P);}catch(e){tell(e);return P;}};}

// How often: one turn in five that she could (his ruling, 29 December 2026; anybody else, 7 in 100). Only what she picks: her chance of it, and what it costs her, are the game's.
// The turn's choice is made first, since it is what settles which man she is at. Where the game's own seven would have her grab and hers does not, she is asked again
HU.grabs=.20;
{const ac=aiChoice;aiChoice=function(i){const A=S.F[i];let c=ac.apply(this,arguments);if(!HU.grabs||!hunts(A)||A.downed||A.clinch)return c;const D=targetOf(A);if(!D||D.beast||!cmdValid(A,D,'grab'))return c;
  if(S.rng()<HU.grabs)return'grab';for(let n=0;c==='grab'&&n<8;n++)c=ac.apply(this,arguments);return c==='grab'?'slash':c;};}
// (against him, what she means to do is settled ahead and shown, and kept: a man who comes within her reach after that is a chance she has not weighed. She weighs it then, once, and what is shown changes with it)
{const ei=ensureIntents;ensureIntents=function(){const r=ei.apply(this,arguments);if(HU.grabs)for(const A of foes()){const it=A.intent;if(!it||!hunts(A)||A.downed||A.clinch)continue;const D=targetOf(A),can=!!D&&!D.beast&&cmdValid(A,D,'grab');
  if(can&&it.near===false&&it.cmd!=='grab'&&S.rng()<HU.grabs)Object.assign(it,{cmd:'grab',changed:true,gap:Math.abs(A.station-D.station),dz:A.lane-D.lane});it.near=can;}return r;};}

// Let go of (he has twisted out of it, or somebody has pulled her off him), or he has died under her: over backward off him
{const ec=endClinch;endClinch=function(f){const q=f&&f.clinch,A=q&&q.a,on=!!q&&!!A.hung&&hunts(A)&&!S.warming&&!A.downed&&!(A.action&&S.t-A.action.t0<=A.action.end),b=on?asIs(A):null,r=ec.apply(this,arguments);if(on)try{A.curBody=b;const D=q.b,fa=A.facing,c=page(A,D,fa,'off');c.ax=D.p[PEL].x-fa*23;c.up=true;c.z=A.lane;over(c,.34,clamp((c.ax-A.station)*fa+16,40,110));
  c.a.push([c.t+.20,'guard','guard',sstep]);A.action=played(A,c.a,null,1,{quiet:true});for(const e of c.ev)after(e[0],()=>{if(!A.dead&&!A.downed)e[1]();});}catch(e){tell(e);}return r;};}

// The throws. Held by the waist or from behind, he goes over the top of her with her legs round his neck; or she rides him down where he stands. Held from behind herself, she
// goes down on her hands and has him by the neck with her heels
const CALLED={hip:'By the neck',slam:'Ridden down',shoulder:'Heels round his neck'};
function legThrow(A,D,tr,info,P,back){const r=elfRate(A),fa=Math.sign(D.station-A.station)||A.facing,dx=D.p[PEL].x,X=info.x,c=page(A,D,fa,'throw');let T0,Tl,endX;c.dx=dx;if(!back&&D.facing===fa){const him=c.him;c.hf=-fa;c.him=(t,b,a,e)=>him(t,mirB(b),mirA(a),e);}
  if(!tr.ok){const ax=A.station;c.me(.13,pose(c,dx-fa*21,96,-.10,to(waist(D,fa,18,-18),.6,.2),to(waist(D,fa,21,-10),.6,.3)),{h:[.10,-.80],w:-.6,o:nape(D),ow:1.6,t:0,rot:1},eOut);c.me(.27,pose(c,dx-fa*32,86,-.95,to(waist(D,fa,18,-14),.8,-.3),to(waist(D,fa,20,-6),.8,-.2)),{h:own(-.95,.1,-1),w:-1.8,o:own(-.95,.25,-.95),ow:-1.6,t:-.3,rot:1},eIn);
    c.him(.13,{x:dx,c:.70,l:-.16,f:.42,b:-.54},{h:[.3,.1],w:.6,o:[.34,-.1],t:-.1},eOut);c.him(.27,{x:dx+fa*4,c:.62,l:-.30,f:.52,b:-.60},{h:[.44,-.1],w:-.6,o:[.46,-.1],t:.1},eOut);c.him(.40,{x:dx,c:.74,l:.24,f:.50,b:-.44},{h:[.66,.02],w:-.6,o:[.80,.05],t:.1},eOut);c.d.push([.80,'guard','guard',sstep]);
    c.me(.43,pose(c,ax-fa*2,20,-1.18,[.74,.10],[.50,.34]),{h:[.10,-.60],w:-1.2,ow:-.05,o:palm(A,ax-fa*66),t:.4,rot:1},eIn);c.at(.43,()=>{dust(A.p[CHE].x,A.gr(A.p[CHE].x),1.3,A.dep);S.hooks.sound('thud',300);S.shake=Math.max(S.shake,5);});c.me(.62,{x:ax-fa*2,z:c.z,c:.30,l:.10,f:.46,b:-.30,rot:1},{h:[.10,-.10],w:2.2,o:[-.30,.70],t:-.1,rot:1},eOut);c.me(.80,{x:ax,z:c.z,...COIL,rot:1},{...DRAWN,rot:1},sstep);c.a.push([1.02,'guard','guard',sstep]);
    D.action=played(D,c.d,null,r,{quiet:true});return{...P,att:played(A,c.a,null,r),Tend:1.08*r,events:[{t:.30*r,fn:P.events[0].fn},...c.ev.map(q=>({t:q[0]*r,fn:q[1]}))].sort((x,y)=>x.t-y.t)};}
  const n=(dx-X)*fa-D.body.torso-NECK;
  if(back){const ax=A.station,H=t=>({h:palm(A,dx-fa*97),w:-.05,ow:-.05,o:palm(A,dx-fa*83),t,rot:1}),nk=(u,h)=>[to(hk(A,dx+fa*u,h),-.6,-.5),to(hk(A,dx+fa*(u+3),h-6),-.6,-.4)];T0=.20;Tl=T0+.41;puff(c,.02,.8);rush(c,.10,1.2);ghost(c,.08,.5);spur(c,0,.06,.60);spur(c,1,.06,.60);
    c.me(.10,pose(c,ax,64,1.46,sole(A,ax+fa*14),sole(A,ax+fa*2)),H(-.4),eIn);c.at(.10,()=>{const q=A.p[HAB];dust(q.x,A.gr(q.x),.8,A.dep);});c.me(.20,pose(c,dx-fa*48,90,2.02,...nk(9,116)),H(-.3),eOut);c.me(.28,pose(c,dx-fa*46,90,2.02,...nk(-10,112)),H(-.3),null);
    c.him(.10,{x:dx,c:.76,l:.16,f:.42,b:-.42},{h:[.42,.12],w:.6,o:[.46,.10],t:.1},eOut);c.him(.20,{x:dx,c:.74,l:.10,f:.44,b:-.44},{h:[.36,-.30],w:-.8,o:[.34,-.40],t:.1},eOut);c.at(.20,()=>{S.hooks.sound('thud',260);S.shake=Math.max(S.shake,5);});swing(c,T0,dx,n,true);}
  else if(info.how!=='slam'){T0=.23;Tl=T0+.41;puff(c,.01,.1);rush(c,.04,1);ghost(c,.02,.6);c.me(.10,pose(c,dx-fa*21,104,.18,to(hk(A,dx+fa*18,88),.6,.2),to(hk(A,dx+fa*20,82),.6,.3)),{h:[.10,-.85],w:-.9,o:()=>({x:D.p[HEAD].x,y:D.p[HEAD].y-8}),ow:.4,t:.1,rot:1},null);upOn(c,.18,dx);
    c.him(.10,{x:dx,c:.72,l:-.12,f:.42,b:-.50},{h:[.34,-.1],w:-.6,o:[.34,-.30],t:-.2},eOut);c.him(.23,{x:dx+fa*4,c:.70,l:-.12,f:.48,b:-.40},{h:[.36,-.42],w:-1.1,o:[.24,-.62],t:.1},eOut);swing(c,T0,dx,n);}
  else{T0=.13;Tl=.36;const m=lerp(dx,X,.5),gl=k=>()=>({x:X+fa*(D.body.torso+NECK+4+k),y:A.gr(X)-3}),on=(h,l)=>({x:X+fa*15,z:c.z,...high(c,h),l,lg:[.50,.22,-.26,.34],f:.4,b:-.4,rot:1});rush(c,.10,1.4);ghost(c,.10,.3);toss(c,T0,.40);
    c.me(.12,pose(c,dx-fa*17,88,.24,to(waist(D,fa,18,-8),.6,.2),to(waist(D,fa,21,0),.6,.3)),{h:[.0,-.98],w:.5,o:[.30,-.90],ow:.7,t:-.2,rot:1},eOut);c.him(.12,{x:dx+fa*3,c:.68,l:-.26,f:.46,b:-.50},{h:[.38,-.3],w:-.9,o:[.40,-.4],t:.1},eOut);
    c.me(.25,pose(c,m+fa*2,70,.34,[.48,.34],[.02,.50]),{h:[.05,-1],w:.8,o:[.30,-.95],ow:.9,t:-.3,rot:1},null);c.him(.25,poseOf(D,c.dz,m,42,-.84,[.72,.40],[.46,.62]),fling,null);c.me(Tl,on(44,.62),{h:[.10,-.98],w:1.1,o:[.34,-.90],ow:1.2,t:-.4,rot:1},eIn);c.him(Tl,poseOf(D,c.dz,X,14,-1.50,[.80,.16],[.62,.26]),lie,eIn);
    // (on him, and a blade into the floor to either side of his neck)
    c.me(Tl+.10,on(37,1.10),{...through(A,gl(-10),19,1.40),...claw(A,gl(11),15,1.50),t:-.75,rot:1},eIn);c.at(Tl+.10,()=>{for(const k of[-10,11]){const q=gl(k)();sparks(q,7,'#ffe3b0',D.dep-3);}S.hooks.sound('clang',.6);S.shake=Math.max(S.shake,5);});c.me(Tl+.34,on(37,1.12),{...through(A,gl(-10),19,1.42),...claw(A,gl(11),15,1.52),t:-.85,rot:1});
    c.go(Tl+.36);c.ax=X+fa*15;c.dx=X;c.up=false;over(c,.42,158);c.go(.02);endX=clampSt(A,c.ax,D.lane);}
  if(info.how!=='slam'){endX=clampSt(A,X+fa*142,D.lane);c.me(Tl+.36,{x:endX,z:c.z,...COIL,f:.52,rot:1},{...DRAWN,o:[.62,.74],rot:1},eOut);for(const t of[.24,.30])scrape(c,Tl+t,1);c.go(Tl+.38);}
  const end=c.t+.24;c.a.push([end,'guard','guard',sstep]);c.stay(Tl+.08-c.t);const land=P.events[1].fn,call=S.callouts[S.callouts.length-1];if(call&&call.i===A.idx&&CALLED[info.how])call.text=CALLED[info.how];let up=false;
  const ev=[{t:T0,fn:()=>{if(D.dead||D.downed)return;up=true;endClinch(A);D.guarding=D.counter=false;D.tossed=S.t+Tl-T0+.12;}},
    {t:Tl,fn:()=>{if(!up||D.dead||D.downed)return;D.tossed=0;D._act=0;D.action=null;D.downed=true;D.knockUntil=Infinity;D.motor=.02;D.wasDown=true;D.posture='off';D.station=X;D.lane=A.lane;D.carry=null;land();}},
    {t:end-.04,fn:()=>{A.station=endX;resyncSides();}},...c.ev.map(q=>({t:q[0],fn:q[1]}))];
  D.action=played(D,c.d.filter(q=>q[0]<=Tl+.081),null,r,{quiet:true});return{...P,att:played(A,c.a,endX,r),Tend:(end+.04)*r,events:timed(ev,r).sort((x,y)=>x.t-y.t)};}
{const pt=planThrow;planThrow=function(A,D,tr,info){const P=pt.apply(this,arguments);if(S.warming||!hunts(A)||!D||D.beast||!A.clinch||!P||!P.att||!info)return P;const back=!holds(A);
  if(back&&!(tr.ok&&info.how==='shoulder'&&heldBy(A)===D)||tr.ok&&info.hazard&&info.hazard.kind!=='body'&&info.hazard.kind!=='curb')return P;try{return legThrow(A,D,tr,info,P,back);}catch(e){tell(e);return P;}};}

// What she does to him while she has him: her forehead, a heel brought round into the back of him (or, from behind him, the front), the butt of the knife. The dice are the game's
{const dt=dirtyTech;dirtyTech=function(A,D,kind){const T=dt.apply(this,arguments);if(!T||!holds(A))return T;const b=A.clinch.behind;
  if(kind==='knee')Object.assign(T,b?{name:'Heel to the gut',why:'She is on his back. One heel comes away from the other and goes in at the front of him.'}:{name:'Heel to the kidneys',why:'Her legs are round him. One heel comes away from the other and goes in at the small of his back.'});
  else if(kind==='elbow')Object.assign(T,{name:'Pommel',why:'The butt of the knife comes down on the side of his head.'});else if(kind==='headbutt')T.why='She has him by the waist and the back of the neck, and her forehead does the work.';return T;};}
{const pd=planDirty;planDirty=function(A,D,kind,res){const P=pd.apply(this,arguments);if(S.warming||!holds(A)||!P||!P.att||P.Timp==null)return P;const fa=A.facing,Tw=P.tWind,Ti=P.Timp,Td=P.Td,b=[{t:0,v:A.curBody}],a=[{t:0,v:A.curArm||A.guardArm()}],k=(t,o,h,e)=>{b.push({t,v:()=>hangB(A,D,o),e});a.push({t,v:()=>hangA(A,D,h),e});},C=P.Cfn,ev=[...P.events],hitAt=(i,j)=>{P.contactSeg=()=>[A.p[i],A.p[j]];const q=A.p[j];P.contactVel=()=>({x:(q.x-q.px)/DT,y:(q.y-q.py)/DT});};
  if(kind==='headbutt'){const low={h:[.30,.30],w:.9};k(Tw,{l:-.46,x:3,h:3},{...low,t:-.25},eOut);k(Ti,{l:.66,x:-7,h:1},{...low,t:.42},eIn);k(Td,{l:.62,x:-6,h:1},{...low,t:.40});}
  else if(kind==='knee'){const pt=()=>{const q=mix(D.p[PEL],D.p[CHE],.22);return{x:q.x+fa*9,y:q.y};};P.Cfn=pt;hitAt(KNF,FTF);const miss=res.out!=='hit'&&res.out!=='crit',go=heel(A,miss?()=>{const q=pt();return{x:q.x+fa*9,y:q.y+8};}:pt,4);k(Tw,{l:-.16,F:to(waist(D,fa,52,-30),.9,-.3)},null,eOut);k(Ti,{l:.02,F:to(go,.7,-.1)},null,eIn);k(Td,{l:.02,F:to(go,.7,-.1)},null);ev.push({t:Tw*.4,fn:()=>heelOut(A,0)},{t:Td+.22,fn:()=>heelIn(A,0)});}
  else{const at=()=>{const q=C();return{x:q.x-fa*4,y:q.y-5};};hitAt(HAF,HAF);k(Tw,{l:-.18,h:3},{h:[-.05,-1.0],w:-1.9,t:.0},eOut);k(Ti,{l:.36,x:-3},{h:at,w:-2.3,t:.3},eIn);k(Td,{l:.36,x:-3},{h:at,w:-2.2,t:.3});}
  const Tr=Td+.30;for(const L of[b,a])L.push({t:Tr,v:L===b?()=>A.guardBody():()=>A.guardArm(),e:sstep});ev.sort((x,y)=>x.t-y.t);P.events=ev;P.att={t0:S.t,end:Tr+.02,body:b,arm:a};P.Tend=Math.max(P.Tend,Tr+.06);return P;};}

// Hit while she has him, he goes away from her and not through her: his head back or his back arched; held from behind, forward over her hands
{const hr=hitReaction;hitReaction=function(D,zone,fa,res){if(!heldIn(D)||!D.hung||D.dead||D.downed||!res||res.kd||S.warming)return hr.apply(this,arguments);const x=D.station,k=D.clinch.behind,b=k?1:-1,head=zone==='head',S0={x,f:k?.54:.38,b:k?-.36:-.54,th:.3},L=[[0,'now','now'],
  [.07,{...S0,c:.74,l:b*(head?.34:.44)},{h:head?[.30,-.05]:[.05,-.35],w:head?-.4:-1.9,o:head?()=>({x:D.p[HEAD].x+D.facing*4,y:D.p[HEAD].y+4}):[-.25,.20],t:b*(head?.70:.35)},eOut],[.24,{...S0,c:.66,l:b*(head?.30:.38)},{h:[.20,.10],w:.2,o:head?()=>({x:D.p[HEAD].x+D.facing*4,y:D.p[HEAD].y+4}):[-.20,.30],t:b*.45},eOut],[.66,'guard','guard',sstep]];
  D.action=played(D,L,null,1,{quiet:true});};}

// A Push, from there: both feet flat on his chest, and off him over backward
// And when she is the one who is held: her heel goes through his foot, and she is not where his arms are. Straight down out of them to the floor, and away along it: back from him,
// or, if he is behind her, over once and round to look at him. When it fails the heel finds stone, and he has her still.
{const pb=planBreak;planBreak=function(A,D,br){const P=pb.apply(this,arguments);if(S.warming||!hunts(A)||A.downed||!D||D.beast||heldBy(A)!==D||!P||!P.att||!P.events||!P.events.length)return P;try{
  const r=elfRate(A),Tc=P.events[0].t/r,dD=Math.sign(D.station-A.station)||-A.facing,back=dD!==A.facing,fa=A.facing,c=page(A,D,fa,'break'),x0=A.station,ft=()=>D.p[Math.abs(D.p[FTF].x-x0)<Math.abs(D.p[FTB].x-x0)?FTF:FTB],k=()=>{const q=ft();return{x:q.x-dD*2,y:q.y-6};},miss=()=>{const q=ft();return{x:q.x-dD*13,y:D.gr(q.x)-3};},to2=heel(A,br.ok?k:miss,6),i=back?1:0,legs=(f,b)=>i?[b,f]:[f,b],Ts=Tc*.62;
  c.me(Tc*.30,pose(c,x0,74,back?.34:-.16,...legs([back?-.62:.62,-.02],sole(A,x0-dD*14))),{h:[.16,-.52],w:-1.1,o:[.34,-.30],ow:-.6,t:back?-.4:.3,rot:1},eOut);spur(c,i,.02,Tc+.18);
  c.me(Ts,pose(c,x0,66,back?.30:.34,...legs(to2,sole(A,x0-dD*20))),{h:[.24,-.30],w:-.6,o:[.40,-.05],ow:.2,t:back?.5:-.35,rot:1},eIn);c.at(Ts,()=>{const q=br.ok?k():miss();S.shake=Math.max(S.shake,br.ok?7:3);sparks(q,br.ok?3:8,'#eef3f9',D.dep);dust(q.x,A.gr(q.x),1,A.dep);if(br.ok)spray(D,q,-dD,4,.35);S.hooks.sound(br.ok?'hit':'clang',.8);});
  let end;if(br.ok){const x1=clampSt(A,x0-dD*26),x2=clampSt(A,x1-dD*18);c.him(Ts-.02,{x:c.dx,...GUARDS},HISB);c.him(Ts+.07,{x:c.dx+dD*3,c:.74,l:.46,f:.40,b:-.40},{h:[.44,.10],w:.3,o:[.50,.06],t:.55},eOut);c.him(Ts+.34,{x:c.dx+dD*6,c:.80,l:.12,f:.30,b:-.44},{h:[.36,-.1],w:-.4,o:[.36,.0],t:.2},sstep);c.d.push([Tc+.62,'guard','guard',sstep]);
    if(!back){c.me(Tc,{...pose(c,x0-dD*6,24,1.42,[.10,.44],[-.86,.10])},{h:[.10,.30],w:2.8,o:[.62,.30],t:-.9,rot:1},eIn);puff(c,Tc,1.1);c.me(Tc+.14,{x:x1,z:c.z,c:.30,l:1.20,f:.56,b:-.74,rot:1},{h:[-.05,.05],w:2.6,o:[.58,.80],t:-1.0,rot:1},eOut);for(const t of[Tc+.04,Tc+.09,Tc+.14])c.at(t,()=>{const q=A.p[HAB];dust(q.x,A.gr(q.x),.8,A.dep);});}
    else{c.me(Tc-.01,pose(c,x0+fa*8,26,1.70,[.30,.34],[-.20,.42]),{h:[.20,.40],w:2.4,o:[.40,.60],t:-1.2,rot:1},eIn);puff(c,Tc,1);c.me(Tc+.15,{...pose(c,x1,40,1.30,[.12,.50],[-.84,.12])},{h:[.30,.52],w:2.9,o:[.40,.74],t:-.8,rot:1},eOut);for(const t of[Tc+.08,Tc+.15])c.at(t,()=>{const q=A.p[HAB];dust(q.x,A.gr(q.x),.8,A.dep);});}
    c.me(Tc+.30,{x:x2,z:c.z,...COIL,rot:1},{...DRAWN,rot:1},sstep);end=Tc+.58;c.a.push([end,'guard','guard',sstep]);}
  else{c.me(Tc,pose(c,x0,62,back?.50:.10,...legs(to2,sole(A,x0-dD*18))),{h:[.30,-.16],w:-.4,o:[.44,.04],ow:.4,t:.3,rot:1},eOut);end=Tc+.40;c.a.push([end,'guard','guard',sstep]);}
  P.att=played(A,c.a,null,r);P.Tend=Math.max(P.Tend,(end+.08)*r);if(br.ok){const d=played(D,c.d,null,r);c.at(.001,()=>{if(!D.dead&&!D.downed)D.action={...d,quiet:true};});}
  P.events=[...P.events,...c.ev.map(q=>({t:q[0]*r,fn:q[1]}))].sort((x,y)=>x.t-y.t);HU.log={beats:['breakfree'],log:[],how:br.ok?'free':'held'};}catch(e){tell(e);}return P;};}
{const pp=planPush;planPush=function(A,D){const on=!S.warming&&holds(A),R=pp.apply(this,arguments),P=on&&R&&R.plan;if(!P||!P.att||!P.events||P.events.length<2)return R;try{const r=elfRate(A),Tk=Math.max(.16,P.events[1].t/r),fa=A.facing,c=page(A,D,fa,'push'),dx=D.p[PEL].x,ch=(k,d)=>()=>{const q=mix(D.p[PEL],D.p[CHE],k);return{x:q.x-fa*d,y:q.y};};
  c.me(Tk*.55,pose(c,dx-fa*32,88,-.30,to(ch(.75,8),.5,.0),to(ch(.55,8),.5,.1)),{h:[.10,-.60],w:-.8,o:[.50,-.30],ow:-.5,t:.1,rot:1},eOut);c.me(Tk,pose(c,dx-fa*66,96,-.60,to(ch(.75,6),.9,-.1),to(ch(.55,6),.9,.0)),{h:own(-.6,.2,-.9),w:-1.4,o:own(-.6,.4,-.8),ow:-1.2,t:-.2,rot:1},eIn);spur(c,0,Tk*.4,Tk+.12);spur(c,1,Tk*.4,Tk+.12);
  c.go(Tk+.02);c.ax=dx-fa*68;c.up=true;over(c,.40,54);const xe=clampSt(A,c.ax),te=c.t-.03;c.a.push([c.t+.24,'guard','guard',sstep]);c.at(te,()=>{if(!A.clinch&&!A.dead&&!A.downed)A.station=xe;});P.att=played(A,c.a,xe,r);P.Tend=Math.max(P.Tend,(c.t+.28)*r);P.events=[...P.events,...c.ev.map(q=>({t:q[0]*r,fn:q[1]}))].sort((x,y)=>x.t-y.t);}catch(e){tell(e);}return R;};}

// ---------- a step of hers ----------
// in on hands and feet, a bound to every sixty or so; out over backward if there is far to go, or low and backward with her eyes on him
{const ed=elfDash;elfDash=function(A,x0,z0,ex){if(!hunts(A)||S.warming||A.downed||A.clinch||A.mount)return ed.apply(this,arguments);const x1=A.station,z1=A.lane,d=Math.hypot(x1-x0,(z1-z0)*.8);if(d<30)return;const fa=A.facing,fwd=(x1-x0)*fa>0,c=sheetOf(A,fa);c.z=z0;let end;
  c.me(.07,{x:x0,z:z0,...COIL,rot:1},{...DRAWN,rot:1},eOut);
  if(fwd){const n=clamp(Math.round(d/62),1,4),T=.20;let t=.07;for(let i=0;i<n;i++){const a=lerp(x0,x1,i/n),b=lerp(x0,x1,(i+1)/n),za=lerp(z0,z1,i/n),zb=lerp(z0,z1,(i+1)/n),Q=(u,h,l,lg)=>({x:lerp(a,b,u),z:lerp(za,zb,u),...high(c,h),l,lg,rot:1});ghost(c,t,.2);puff(c,t+.01,.9);
      c.me(t+T*.32,Q(.45,41,1.40,LEG.long),{h:[.70,.10],w:2.5,o:[.86,.30],t:-1.2,rot:1},null);c.me(t+T*.56,Q(.80,40,1.66,[.20,.74,.05,.80]),{h:[.35,.45],w:2.9,o:[.30,.90],t:-1.3,rot:1},null);c.at(t+T*.56,()=>{const q=A.p[HAB];dust(q.x,A.gr(q.x),.7,A.dep);S.hooks.sound('thud',50);});
      c.me(t+T*.82,Q(1,30,1.30,[.52,.40,.40,.44]),{h:[.1,.1],w:2.7,o:[.10,.86],t:-1.1,rot:1},null);c.me(t+T,{x:b,z:zb,...COIL,rot:1},{...DRAWN,o:[.45,.8],rot:1},eOut);t+=T;}end=t+.22;}
  else if(d>88){ghost(c,.07,.42);puff(c,.08,1.1);c.at(.08,()=>S.hooks.sound('vault',.7));fly(c,.07,.42,{x0:x0+fa*18,h0:50,x1:x1+fa*22,h1:47,top:82,l0:1.0,l1:-TAU2+1.05,z0,z1,turn:slowMid,legs:[[0,[.2,.86,-.2,.9]],[.30,LEG.ball],[.62,[.30,.60,.10,.70]],[1,[.44,.62,-.30,.72]]],knife:[[0,[.2,-.6,1.6]],[.3,[.3,-.2,2.2]],[1,[-.1,.0,2.5]]],free:[[0,[.3,-.9]],[.45,[.1,-1]],[.7,[.3,-.5]],[1,[.56,.50]]],nod:[[0,[-.5]],[.4,[-.7]],[1,[-.9]]]});
    puff(c,.49,1.1);c.me(.60,{x:x1,z:z1,...COIL,rot:1},{...DRAWN,rot:1},eOut);end=.86;}
  else{puff(c,.08,.8);c.me(.17,pose(c,lerp(x0,x1,.55),32,1.34,[.62,.40],[-.40,.42]),{h:[-.1,-.1],w:2.6,o:[.74,.60],t:-1.1,rot:1},eOut);c.me(.30,{x:x1,z:z1,...COIL,f:.52,b:-.62,rot:1},{...DRAWN,o:[.62,.74],rot:1},eOut);for(const t of[.20,.26])scrape(c,t,1);end=.56;}
  c.a.push([end,'guard','guard',sstep]);const k=track(A,c.a,x1);A.action={t0:ex?ex.t0:S.t,end,body:k.body,arm:k.arm,quiet:true};for(const q of c.ev)after(q.t,()=>{if(!A.dead&&!A.downed)q.fn();});};}
})();
