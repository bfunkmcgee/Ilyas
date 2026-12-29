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
{const sg=styleGuard;styleGuard=function(f){return hunts(f)&&!f.downed?LOW:sg(f);};}
{const gb=Fighter.prototype.guardBody,ga=Fighter.prototype.guardArm;
  // (she is never quite still: her weight goes from one hand to the other, slowly, and her head does not move with it)
  Fighter.prototype.guardBody=function(){const r=gb.call(this);if(!hunts(this)||this.downed)return r;const s=Math.sin(S.t*1.35+this.idx);r.crouch+=.022*Math.sin(S.t*2.7+this.idx);r.px+=this.facing*s*3.2;r.lean+=.035*s;r.stF=LOW.sf*this.leg;r.stB=LOW.sb*this.leg;return r;};
  Fighter.prototype.guardArm=function(){const r=ga.call(this);if(!hunts(this)||this.downed)return r;const s=Math.sin(S.t*1.35+this.idx);r.tilt=LOW.tilt-.035*s;if(r.off&&r.off.sh)r.off={sh:[r.off.sh[0]+s*4,r.off.sh[1]-Math.max(0,s)*5]};r.ow=-.06+.10*Math.max(0,s);r.owk=1;return r;};}   // (the second knife lies along the floor in front of her, its point at him)
V11.step.push(()=>{for(const f of S.F)if(f)f.prowl=hunts(f)&&!f.downed&&!Object.prototype.hasOwnProperty.call(f,'guardBody');});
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
const pose=(c,x,h,l,F,B,o)=>({x,z:c.z,...high(c,h),l,rot:1,lg:[F,B].flatMap(q=>dirL(l,...(typeof q==='function'?q.d||[.05,.8]:q))),aim:[F,B].map(q=>typeof q==='function'?q:null),...o});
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
  // ---------- when it comes to nothing ----------
  off:{slot:'ans',n:'Both feet on him, and off',can:c=>c.out==='block',want:()=>[1,'he has steel in front of him, so she uses it'],do(c){const{A,D,fa}=c,dx=c.dx,bl=blade(D,.38),t0=.10,T=.24,g=Math.max(120,Math.min(160,(dx-c.ax)*fa)),X=dx+fa*26;spur(c,0,t0+T*.55,t0+T+.12);spur(c,1,t0+T*.55,t0+T+.12);
    lo(c,t0,g+6,{...COIL,c:.29},DRAWN);puff(c,t0+.01,1.2);ghost(c,t0+.01,.3);rush(c,t0+.02,1.2);fly(c,t0,T,{x0:dx-fa*(g-40),h0:52,x1:dx-fa*58,h1:98,top:102,l0:1.18,l1:.40,legs:[[0,LEG.off],[.45,LEG.long],[1,[.72,.34,.58,.40]]],knife:[[0,[-.2,-.6,1.9]],[1,[.25,-.75,1.3]]],free:[[0,[.4,-.8]],[1,[.4,-.3]]],nod:[[0,[-.8]],[1,[-.1]]]});
    c.him(t0+.16,{x:dx,c:.78,l:.02,f:.42,b:-.42},{h:[.42,-.48],w:-.35,o:()=>mix(D.p[HAF],D.p[TIP],.75),t:-.1},eOut);const Tk=t0+T+.02;c.Tk=c.t+Tk;c.C=bl;c.him(Tk,{x:dx,c:.76,l:.06,f:.42,b:-.44},{h:[.42,-.48],w:-.32,o:()=>mix(D.p[HAF],D.p[TIP],.75),t:-.1});c.me(Tk,{x:dx-fa*60,z:c.z,...high(c,78),l:.36,lg:[.74,.26,.62,.32],rot:1},{...through(A,bl,20,1.0),o:[.35,-.2],t:-.1,rot:1},eIn);
    c.at(Tk,()=>{clash(bl(),D,1);S.shake=Math.max(S.shake,6);});c.me(Tk+.08,{x:dx-fa*62,z:c.z,...high(c,74),l:.10,lg:[.76,.16,.66,.22],rot:1},{h:[.2,-.2],w:1.6,o:[.3,-.1],t:.1,rot:1},eOut);c.at(Tk+.09,()=>{const q=chest(D)();flash(q,18,'#fff1c9',D.dep);S.hooks.sound('thud',420);S.shake=Math.max(S.shake,7);});c.go(Tk+.09);c.up=true;over(c,.42,130);c.Dend=X;
    c.live=()=>act(D,[[.08,{x:dx+fa*2,c:.76,l:.04,f:.42,b:-.44},{h:[.42,-.42],w:-.4,o:[.42,-.5],t:-.1}],[.22,{x:lerp(dx,X,.7),c:.80,l:-.38,f:.48,b:-.14,th:.4},{h:[.34,-.5],w:-1.4,o:[.5,-.5],t:-.3},eOut],[.46,{x:X,c:.74,l:-.10,f:.46,b:-.40},{h:[.42,-.2],w:-.8,o:[.42,-.3],t:-.1},eOut],[.9,'guard','guard']],.92);}},
  past:{slot:'ans',n:'Past him, and round',want:()=>[.5,'he is not there, and she does not stop to look'],do(c){const{A,D,fa}=c,dx=c.dx,t0=.10,g=Math.max(120,Math.min(160,(dx-c.ax)*fa)),to=aside(c,38),room=CH.kit.beyond(c,150)?132:96,x2=clamp(dx+fa*room,60,W-60);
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
function choose(c,slot,rnd,min){const F=HU.force&&HU.force[slot];if(F==='')return null;if(F&&B[F])return B[F];let q=null,top=min==null?-1e9:min;
  for(const k in B){const Q=B[k];if(Q.slot!==slot||Q.can&&!Q.can(c))continue;const w=(Q.want(c.m,c)[0])+((Q.for||{})[c.cmd]||0),i=HU.last.lastIndexOf(k),s=w-(i<0?0:HU.last.length-i<=5?1.1:.45)+rnd()*.9;if(w<(min==null?-1e9:min))continue;if(s>top||!q){top=s;q=Q;}}return q;}
function compose(A,D,res,cmd,how){const m=read(A,D,res),c=sheet(A,D,m,cmd),rnd=mulberry32((res.seed^0x7a11e5)>>>0);Object.assign(c,{beats:[],log:[],pace:1,wound:how==='wound',miss:how==='miss',kill:how==='kill',out:res.out,ans:D.react||null,kd:!!(how==='wound'&&res.kd),K:clamp(res.knock||0,0,60),slip:null,fum:res.out==='fumble',z:clamp(D.lane-4,DEP_MIN,DEP_MAX)});c.ax=A.p[PEL].x;
  const put=(slot,min)=>{const Q=choose(c,slot,rnd,min);if(!Q)return null;c.beats.push(Q.k);c.log.push([Q.n,Q.want(m,c)[1],+c.t.toFixed(2)]);Q.do(c);return Q;};
  // (near him already, there is no way in to be shown: she only gathers herself)
  put('in',.5);
  if(c.miss){const q=put('ans');if(!q||c.Tk==null||!c.live)return null;c.end=q;put('out');return c;}
  // (an opening: always for a Sweep, two times in three for a Slash, now and then for the others)
  if(HU.force&&HU.force.mid!=null||cmd==='sweep'&&!c.near||rnd()<({slash:.66,overhead:.4,thrust:.25}[cmd]||.3))put('mid',.7);
  const q=put('cut');if(!q||c.Tk==null)return null;c.end=q;if(c.kill){if(!c.dead)return null;put('after');}else{if(!c.live)return null;put('out');}return c;}
HU.compose=compose;

// ---------- handing it to the game (as phrase.js does for Ilyas) ----------
const HEELS=['sting','hook','nail','scorp','both','wheel'];HU.HEELS=HEELS;HU.TWO=['trap','climb','saw','cross'];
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
  HU.last.push(...c.beats);if(HU.last.length>14)HU.last.splice(0,HU.last.length-14);HU.log={beats:c.beats,log:c.log,how,cmd:kind,Tk:c.Tk,t:c.t};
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
  if(want?want==='leap':kind==='sweep'){const T0=Math.max(.02,Ti-.13),Tl=Ti+.17;c.me(T0,{x:x0,z:c.z,...COIL,c:.28,rot:1},{...DRAWN,rot:1},eOut);puff(c,T0+.01,1.1);ghost(c,T0,.3);c.at(T0,()=>S.hooks.sound('vault',.7));
    c.me(Ti,pose(c,x0-fa*4,76,1.10,[.16,.30],[-.26,.34]),{h:[-.15,-.45],w:2.2,o:[.72,.20],t:-.7,rot:1},eOut);c.me(Ti+.07,pose(c,x0-fa*8,74,1.24,[.10,.32],[-.34,.36]),{h:[-.1,-.35],w:2.3,o:[.62,.50],t:-.9,rot:1},null);c.me(Tl,{x:x0-fa*10,z:c.z,...COIL,c:.29,rot:1},{...DRAWN,rot:1},eIn);puff(c,Tl,1.1);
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
