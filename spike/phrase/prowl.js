// ===== STEELIEA'S STYLE: THE GROVE HUNT (a sketch; on the published page, not in test_page.html) =====
// Asked for, 29 December 2026: "moving low like a tiger, an acrobatic style where she lunges and somersaults forward for strikes, hunting like a predator".
// She fights off the floor: hips low, her back level, the free hand by the ground, the knife turned down behind the wrist. Nothing of hers is a
// swing from where she stands. She goes under a man, over him or through his legs, and what she cuts she cuts on the way by; when it is over she is
// behind him, on top of him, or gone.
//   the way in    the creep, two bounds on hands and feet, a dive under his swing
//   the opening   a rake at the thigh, the tendon behind the knee, a heel that comes over with her
//   the strike    over once and down with the point (Overhead), the pounce (Thrust), two rakes going by (Slash), up from the floor (Sweep)
//   the way out   a back handspring, a roll through and round, or she stays where she is, on what she has killed
// The dice, the damage, a fall, a kill: the game's, settled before any of it is drawn, as with every sequence (docs/how/combat-sequences.md).
// Her body turns right over: `rot` and `lg` on a pose (sk_core.js), and f.prowl, which has her drawn from her pose while she is upside down.
(function(){
'use strict';
const CH=window.CHOREO;if(!CH||!CH.big||!CH.big.stage)return;
const {sheet,read,act,clash,blade,aside}=CH.big,{mix,chest,belly,core,neck,gore,track,through,after,push,TOP,dying,spray,wet}=FEEL.kit;
const HU=window.HUNT={on:true,log:null,force:null,last:[]};
const NAME='Steeliea',hunts=f=>!!f&&HU.on&&f.name===NAME&&f.weaponKey==='dagger'&&!f.stow&&!f.dead;
const TAU2=Math.PI*2;

// ---------- how she stands ----------
// (hips low, the back level, her head up and still; the knife back along her forearm; the other hand by the floor)
const LOW={hx:.20,hy:-.10,w:2.76,gw:-.1,off:[.36,.93],crouch:.42,lean:1.20,sf:.44,sb:-.78,tilt:-1.06};
HU.LOW=LOW;
// (asked for, 29 December 2026: "raise her stance up a little bit", beside the first. Each: how she waits, and how she holds herself once a move is over. Before a leap she
// goes down as low as ever, whichever it is. HU.stand(i) takes one up: 0 the first, 1 raised, 2 higher still)
const HEIGHTS=[{n:'Low',wait:{...LOW},rest:{c:.38,l:1.16,f:.42,b:-.70},hand:{o:[.38,.90],t:-1.02}},
  {n:'Raised',wait:{crouch:.58,lean:.90,sf:.40,sb:-.64,tilt:-.78,off:[.52,.74]},rest:{c:.55,l:.90,f:.40,b:-.62},hand:{o:[.52,.74],t:-.78}},
  {n:'Higher',wait:{crouch:.64,lean:.78,sf:.38,sb:-.58,tilt:-.66,off:[.58,.62]},rest:{c:.61,l:.78,f:.38,b:-.56},hand:{o:[.58,.62],t:-.66}}];
HU.heights=HEIGHTS;HU.stand=i=>{const q=HEIGHTS[i];HU.at=i;Object.assign(LOW,HEIGHTS[0].wait,q.wait);Object.assign(CROUCH,q.rest);Object.assign(KNIFE,q.hand);};
{const sg=styleGuard;styleGuard=function(f){return hunts(f)&&!f.downed?LOW:sg(f);};}
{const gb=Fighter.prototype.guardBody,ga=Fighter.prototype.guardArm;
  // (she is never quite still: her weight goes from one hand to the other, slowly, and her head does not move with it)
  Fighter.prototype.guardBody=function(){const r=gb.call(this);if(!hunts(this)||this.downed)return r;const s=Math.sin(S.t*1.35+this.idx);r.crouch+=.022*Math.sin(S.t*2.7+this.idx);r.px+=this.facing*s*3.2;r.lean+=.035*s;r.stF=LOW.sf*this.leg;r.stB=LOW.sb*this.leg;return r;};
  Fighter.prototype.guardArm=function(){const r=ga.call(this);if(!hunts(this)||this.downed)return r;const s=Math.sin(S.t*1.35+this.idx);r.tilt=LOW.tilt-.035*s;if(r.off&&r.off.sh)r.off={sh:[r.off.sh[0]+s*4,r.off.sh[1]-Math.max(0,s)*5]};return r;};}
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
    c.me(at+T*u,{x:x-fa*Math.sin(l)*d,z:o.z0==null?c.z:lerp(o.z0,o.z1,u),...high(c,Math.max(9,h*s-Math.cos(l)*d)),l,lg:keys(o.legs,u),f:.4,b:-.4,rot:1},{h:own(l,q[0],q[1]),w:q[2]+l,o:own(l,e[0],e[1]),t:keys(o.nod||[[0,[0]],[1,[0]]],u)[0],rot:1},null);}}
const slowMid=u=>u-Math.sin(TAU2*u)*.055,quickMid=u=>u-Math.sin(TAU2*u)*.10;
// (the knife in her left hand, taken through a place: the hand short of it by as much as is out of her fist to the middle of the blade)
const left=(A,pt,d,a)=>()=>{const q=pt();return{x:q.x-A.facing*Math.cos(a)*d,y:q.y-Math.sin(a)*d};};
const floorAt=(A,dx)=>()=>({x:A.p[CHE].x+A.facing*dx,y:A.gr(A.p[CHE].x+A.facing*dx)-3});
const puff=(c,t,k,who)=>c.at(t,()=>{const A=who||c.A;for(const i of[FTF,FTB])dust(A.p[i].x,A.gr(A.p[i].x),k||1,A.dep);});
const rush=(c,t,v)=>c.at(t,()=>S.hooks.sound('swoosh',v||1.2,{A:c.A})),ghost=(c,t,d)=>c.at(t,()=>{c.A.flair={until:S.t+d,ghost:true,next:0,from:S.t};});
const cutAt=(c,t,pt,n)=>c.at(t,()=>{const q=pt();spray(c.D,q,c.fa,n||9,.7);sparks(q,5,'#ffe3b0',c.D.dep);wet(c.A,c.D);S.freeze=Math.max(S.freeze,.045);});


// ---------- how she holds herself between one thing and the next ----------
const CROUCH={c:.38,l:1.16,f:.42,b:-.70,th:.25},KNIFE={h:[.20,-.08],w:2.76,o:[.38,.90],t:-1.02};
const COIL={c:.33,l:1.30,f:.30,b:-.66,th:.25},DRAWN={h:[-.36,-.02],w:2.45,o:[.58,.70],t:-1.14};
HU.stand(1);
const GUARDS={c:.84,l:.04,f:.36,b:-.36},HISB={h:[.5,-.12],w:-.75,o:[.28,.04],t:0},DOWNB={h:[.5,.22],w:.35,o:[.32,.05],t:.2};
const at=(c,d,o)=>({x:c.dx-c.fa*d,z:c.z,...o});
const top=D=>()=>{const q=mix(D.p[CHE],D.p[HEAD],.18);return{x:q.x-D.facing*2,y:q.y};},ribs=D=>()=>mix(D.p[PEL],D.p[CHE],.62),thigh=D=>()=>mix(D.p[PEL],D.p[KNF],.66),ham=D=>()=>{const q=mix(D.p[KNF],D.p[PEL],.12);return{x:q.x+D.facing*-3,y:q.y};},jaw=D=>()=>({x:D.p[HEAD].x+D.facing*4,y:D.p[HEAD].y+8});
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

// slot: where it stands in a sequence. can, want: as phrase.js has them. for: by command
const B={
  // ---------- the way in ----------
  creep:{slot:'in',n:'Creeps',want:m=>[(m.gap>150?1.1:-2)+(m.alone?.3:0),'he has not decided what she is yet'],do(c){const{A,fa}=c,g=(c.dx-c.ax)*fa,x1=Math.max(134,Math.min(g,168)),far=g-x1;
    c.me(.20,{x:c.ax+fa*far*.42,z:c.z-7,c:.36,l:1.26,f:.62,b:-.50,th:.2,rot:1},{h:[.02,-.20],w:2.6,o:[.72,.58],t:-1.12,rot:1},sstep);c.me(.42,{x:c.ax+fa*far*.9,z:c.z-3,c:.33,l:1.30,f:.30,b:-.80,th:.2,rot:1},{h:[-.10,-.12],w:2.55,o:[.40,.84],t:-1.16,rot:1},sstep);
    c.him(.24,{x:c.dx,...GUARDS},HISB);c.him(.46,{x:c.dx,c:.80,l:.12,f:.40,b:-.38},DOWNB,sstep);
    // she stops. Her hips go from side to side, once and again
    for(const[t,k]of[[.50,-1],[.57,1],[.64,-1]])c.me(t,{x:c.dx-fa*(x1+3+k*2.5),z:c.z+k*1.5,...COIL,l:1.30+k*.03,rot:1},{...DRAWN,rot:1},sstep);c.go(.66);}},
  bounds:{slot:'in',n:'Two bounds',want:m=>[(m.gap>118?1.2:-1.4),'the short way there, on hands and feet'],do(c){const{A,fa}=c,x0=c.ax,x1=c.dx-fa*112,n=clamp(Math.round((x1-x0)*fa/62),1,4);lo(c,.06,(c.dx-x0)*fa+4,COIL,DRAWN);
    let t=.06;for(let i=0;i<n;i++){const a=lerp(x0,x1,i/n),b=lerp(x0,x1,(i+1)/n),z=c.z+(i%2?-10:12)*(i===n-1?0:1);const T0=t;ghost(c,T0,.2);puff(c,T0+.01,.9);rush(c,T0+.02,.9);
      c.me(t+.065,{x:lerp(a,b,.45),z,...high(c,41),l:1.40,lg:LEG.long,rot:1},{h:[.70,.10],w:2.5,o:[.86,.30],t:-1.2,rot:1},null);c.me(t+.115,{x:lerp(a,b,.80),z,...high(c,40),l:1.66,lg:[.20,.74,.05,.80],rot:1},{h:[.35,.45],w:2.9,o:[.30,.90],t:-1.3,rot:1},null);
      c.at(t+.115,()=>{const q=A.p[HAB];dust(q.x,A.gr(q.x),.7,A.dep);S.hooks.sound('thud',60);});c.me(t+.17,{x:b,z,...high(c,30),l:1.30,lg:[.52,.40,.40,.44],rot:1},{h:[.1,.1],w:2.7,o:[.10,.86],t:-1.1,rot:1},null);c.me(t+.205,{x:b+fa*3,z,...COIL,rot:1},{...DRAWN,o:[.45,.8],rot:1},eOut);t+=.205;}
    c.him(t*.55,{x:c.dx,...GUARDS},HISB);c.him(t,{x:c.dx+fa*4,c:.80,l:.02,f:.40,b:-.38},DOWNB,eOut);c.go(t);}},
  dive:{slot:'in',n:'Under his swing',for:{sweep:1.4,slash:.1,overhead:-.3,thrust:-.2},can:c=>c.D.wp.len>24,want:m=>[(m.gap>92?.6:.2),'he swings where a man would be standing'],do(c){const{A,D,fa}=c,dx=c.dx;
    c.him(.14,{x:dx,c:.86,l:-.12,f:.30,b:-.38},{h:[-.22,-.55],w:-2.6,o:[.42,-.1],t:0},eOut);lo(c,.12,Math.max(96,(dx-c.ax)*fa-10),COIL,DRAWN);rush({...c,A:D,at:c.at},.22,1.5);
    c.him(.34,{x:dx-fa*10,c:.78,l:.24,f:.48,b:-.42},{h:[.84,-.28],w:-.1,o:[-.35,.1],t:.05},eIn);ghost(c,.14,.3);puff(c,.13,1);
    roll(c,.12,.40,{x0:dx-fa*Math.max(96,(dx-c.ax)*fa-10)+fa*20,x1:dx-fa*92,dive:15});c.at(.30,()=>{const q=A.p[HAB];dust(q.x,A.gr(q.x),.9,A.dep);S.hooks.sound('thud',90);});
    c.him(.52,{x:dx-fa*12,c:.76,l:.36,f:.50,b:-.42},{h:[.40,.48],w:1.35,o:[-.38,.1],t:.2},eOut);lo(c,.55,96,{c:.38,l:.96,f:.46,b:-.56},{h:[-.1,.2],w:2.6,o:[.42,.55],t:-.9});c.go(.55);c.off=true;c.near=true;}},
  // ---------- the opening ----------
  rake:{slot:'mid',n:'A rake at the thigh',for:{slash:1.2,thrust:.2,overhead:.2},can:c=>!c.low,want:m=>[.6,'his guard is up where she is not'],do(c){const{A,D,fa}=c,dx=c.dx,th=thigh(D);
    lo(c,.09,112,{c:.34,l:1.18,f:.40,b:-.72},{h:[-.42,.10],w:2.3,o:[.50,.76],t:-1.05});rush(c,.11,1.5);c.me(.18,at(c,84,{c:.34,l:1.06,f:.66,b:-.78,rot:1}),{...through(A,th,20,.30),o:[.10,.96],t:-.92,rot:1},eIn);cutAt(c,.18,th);
    c.him(.12,{x:dx,c:.80,l:.10,f:.40,b:-.38},DOWNB);c.him(.32,{x:dx+fa*4,c:.70,l:.42,f:.14,b:-.44,th:.2},{h:[.48,.28],w:.6,o:[.30,.66],t:.3},eOut);c.me(.245,at(c,76,{z:c.z-10,c:.35,l:1.04,f:.56,b:-.72,rot:1}),{h:[.62,.40],w:.8,o:left(A,()=>mix(D.p[PEL],D.p[KNF],.30),13,-.15),t:-.95,rot:1},eIn);cutAt(c,.245,()=>mix(D.p[PEL],D.p[KNF],.30),7);c.me(.30,at(c,74,{z:c.z-12,c:.34,l:1.10,f:.50,b:-.70,rot:1}),{h:[.62,.44],w:.9,o:[.30,.86],t:-1.0,rot:1},eOut);lo(c,.36,88,{z:c.z-8,c:.38,l:1.08},{h:[-.05,.2],w:2.5});c.go(.36);c.off=true;c.near=true;}},
  tendon:{slot:'mid',n:'Past his leg, and the tendon',for:{sweep:2.4,slash:.2},can:c=>!c.low&&c.D.beast!=='lizard'&&CH.kit.beyond(c,70),want:m=>[.6,'there is nothing behind his knee but him'],do(c){const{A,D,fa}=c,dx=c.dx,k=ham(D),z0=c.z,zn=c.z-16;
    // flat, by him, under the whole of his guard; the blade is behind her and goes by last
    lo(c,.08,c.near?66:104,COIL,{...DRAWN,h:[-.3,.2]});ghost(c,.08,.34);puff(c,.09,1);rush(c,.12,1.2);
    c.me(.17,{x:dx-fa*34,z:zn,...high(c,24),l:1.50,lg:LEG.long,rot:1},{h:[-.55,.18],w:2.9,o:[.80,.10],t:-1.0,rot:1},null);c.me(.25,{x:dx+fa*16,z:zn,...high(c,19),l:1.56,lg:LEG.long,rot:1},{h:()=>{const q=k();return{x:q.x-fa*2,y:q.y+3};},w:2.95,o:[.60,.50],t:-.9,rot:1},null);cutAt(c,.25,k,12);
    c.at(.25,()=>{S.shake=Math.max(S.shake,4);});c.him(.18,{x:dx,c:.80,l:.12,f:.38,b:-.38},DOWNB);
    // and round on her hand, to have him in front of her again
    c.me(.33,{x:dx+fa*50,z:lerp(zn,z0,.5),...high(c,24),l:1.40,lg:[.35,.55,.2,.62],rot:1},{h:[.35,-.3],w:-.6,o:[.30,.86],t:-.7,rot:1},null);c.at(.335,()=>{A.facing=-fa;});c.at(.36,()=>{puff({...c,at:(t,f)=>f()},0,1.1);});
    c.me(.42,{x:dx+fa*56,z:z0,c:.36,l:1.05,f:.48,b:-.72,th:.25,rot:1},{h:[-.2,-.05],w:2.5,o:[.44,.84],t:-.95,rot:1},eOut);
    c.him(.40,{x:dx-fa*3,c:.44,l:.18,f:.34,b:-.50,th:.2},{h:[.45,.35],w:.7,o:[.30,.50],t:.1},eIn);c.at(.39,()=>{dust(D.p[KNB].x,D.gr(D.p[KNB].x),1.1,D.dep);S.hooks.sound('thud',220);});c.him(.52,{x:dx-fa*3,c:.42,l:.26,f:.34,b:-.52,th:.2},{h:[.45,.45],w:.9,o:[.20,.62],t:.2});
    c.go(.46);c.off=c.low=c.behind=c.near=true;c.fa=-fa;}},
  heel:{slot:'mid',n:'Over, heel first',for:{overhead:1.6,slash:.3},can:c=>!c.low&&!c.near,want:m=>[.6,'his guard is up; she comes down on it'],do(c){const{A,D,fa}=c,dx=c.dx,sh=top(D),x0=dx-fa*118;
    lo(c,.08,124,COIL,DRAWN);puff(c,.10,1.1);ghost(c,.1,.4);rush(c,.14,1.1);c.at(.09,()=>S.hooks.sound('vault',1));
    fly(c,.08,.40,{x0:x0+fa*14,h0:44,x1:dx-fa*62,h1:78,top:104,l0:1.0,l1:TAU2-1.02,turn:quickMid,legs:[[0,LEG.off],[.25,LEG.ball],[.66,LEG.ball],[.86,[.30,.92,.42,.40]],[1,[.26,.95,.40,.36]]],knife:[[0,[.5,-.5,1.2]],[.3,[.25,.3,2.6]],[1,[-.1,.2,2.6]]],free:[[0,[.7,-.6]],[.3,[.45,.45]],[.75,[.45,.45]],[1,[-.4,.1]]],nod:[[0,[-.4]],[.3,[.7]],[.7,[.7]],[1,[.5]]]});
    c.him(.22,{x:dx,c:.84,l:-.08,f:.38,b:-.38},{h:[.42,-.66],w:-.15,o:()=>mix(D.p[HAF],D.p[TIP],.75),t:-.2},eOut);c.him(.47,{x:dx,c:.80,l:-.04,f:.38,b:-.38},{h:[.42,-.66],w:-.12,o:()=>mix(D.p[HAF],D.p[TIP],.75),t:-.25});
    c.at(.475,()=>{const q=A.p[FTF];flash(q,20,'#fff1c9',D.dep);clash(q,D);S.hooks.sound('thud',420);S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.06);});c.him(.58,{x:dx+fa*4,c:.48,l:.30,f:.30,b:-.50,th:.2},{h:[.40,.40],w:.7,o:[.35,.40],t:.4},eIn);
    c.me(.58,at(c,76,{c:.36,l:.70,f:.46,b:-.50,rot:1}),{h:[-.15,.1],w:2.6,o:[.5,.75],t:-.5,rot:1},eIn);puff(c,.58,1.1);c.go(.60);c.off=c.near=c.low=true;}},

  // ---------- the strike (one of these to a sequence; the rules' answer lands with it) ----------
  // An Overhead: once right over, and the point comes down with all of her behind it
  somer:{slot:'cut',n:'Once over, and down',as:'overhead',for:{overhead:3},can:c=>!c.behind,want:()=>[.8,'nobody guards the sky'],do(c){const{A,D,fa}=c,dx=c.dx,pt=top(D),g=Math.max(c.near?104:128,Math.min(168,(dx-c.ax)*fa));
    lo(c,c.near?.12:.08,g+6,COIL,DRAWN);const t0=c.near?.12:.08,T=.40;puff(c,t0+.02,1.2);ghost(c,t0+.02,.44);rush(c,t0+.05,1);c.at(t0+.01,()=>S.hooks.sound('vault',1));
    fly(c,t0,T,{x0:dx-fa*(g-34),h0:52,x1:dx-fa*56,h1:88,top:140,l0:1.0,l1:TAU2+.18,turn:quickMid,legs:[[0,LEG.off],[.22,LEG.ball],[.68,LEG.ball],[1,[.34,.72,.05,.80]]],
      knife:[[0,[.5,-.6,1.2]],[.25,[.26,.28,2.5]],[.62,[.20,.10,2.4]],[.86,[.02,-.92,1.0]],[1,[.10,-.98,1.05]]],free:[[0,[.6,-.7]],[.25,[.50,.45]],[.66,[.50,.45]],[1,[.62,-.35]]],nod:[[0,[-.5]],[.25,[.8]],[.66,[.8]],[1,[.1]]]});
    c.at(t0+.17,()=>{if(!reduceMotion)S.slowT=Math.max(S.slowT,.13);});c.him(t0+.10,{x:dx,...GUARDS},DOWNB);c.him(t0+.30,{x:dx+fa*3,c:.86,l:-.22,f:.42,b:-.34},{h:[.40,-.40],w:-1.0,o:[.36,-.46],t:-.40},eOut);
    const Tk=t0+T+.055;c.me(Tk,at(c,60,{c:.62,l:.72,f:.44,b:-.42,rot:1}),{...through(A,pt,20,1.30),o:()=>({x:D.p[CHE].x-fa*6,y:D.p[CHE].y+4}),t:-.4,rot:1},eIn);c.Tk=c.t+Tk;c.C=pt;c.him(Tk,{x:dx+fa*3,c:.82,l:-.12,f:.42,b:-.36},{h:[.40,-.36],w:-1.0,o:[.36,-.46],t:-.34});
    c.at(Tk+.005,()=>{S.shake=Math.max(S.shake,9);S.freeze=Math.max(S.freeze,.07);S.hooks.sound('thud',440);for(const i of[FTF,FTB])dust(D.p[i].x,D.gr(D.p[i].x),1,D.dep);});
    // her weight takes the pair of them down
    const X=dx+fa*8;c.me(Tk+.15,{x:X-fa*56,z:c.z,c:.40,l:.80,f:.42,b:-.52,rot:1},{...through(A,pt,16,1.42),o:()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y+8}),t:-.5,rot:1},eOut);c.me(Tk+.30,{x:X-fa*56,z:c.z,c:.38,l:.84,f:.42,b:-.52,rot:1},{...through(A,pt,16,1.42),o:()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y+8}),t:-.55,rot:1});c.go(Tk+.30);c.near=c.low=true;c.on=true;
    c.Dend=X;c.live=()=>{act(D,[[.12,{x:X-fa*2,c:.48,l:-.04,f:.34,b:-.48,th:.2},{h:[.36,.30],w:.9,o:[.30,-.45],t:-.25},eOut],[.34,{x:X-fa*2,c:.44,l:.06,f:.34,b:-.50,th:.2},{h:[.34,.44],w:1.1,o:[.26,-.42],t:-.1}],[.62,{x:X+fa*2,c:.60,l:.22,f:.36,b:-.44},{h:[.34,.40],w:1,o:[.14,.10],t:.3},sstep],[1.05,'guard','guard']],c.kd?.5:1.06,c.kd);};
    c.dead=()=>{const q=pt();spray(D,q,fa,20,1.1);dying(D,.62,[[.12,{x:X-fa*2,c:.46,l:-.06,f:.34,b:-.48,th:.2},{h:[.30,.40],w:1.1,o:[.30,-.5],t:-.35},eOut],[.36,{x:X-fa*2,c:.42,l:0,f:.32,b:-.50,th:.2},{h:[.20,.55],w:1.3,o:[.24,-.30],t:-.2}],[.62,{x:X,c:.40,l:.1,f:.30,b:-.50,th:.2},{h:[.16,.62],w:1.4,o:[.16,.3],t:.4}]],()=>push(D,fa*150,-10,TOP));if(gore())D.fountain={t0:S.t+.28,until:S.t+.75,from:'neck',ang:Math.atan2(-.8,-fa*.4),spread:.4};};}},
  // a Thrust: she leaves the floor flat, both hands in front of her, and he goes over backward under her
  pounce:{slot:'cut',n:'The pounce',as:'thrust',for:{thrust:3,slash:.4},can:c=>!c.behind,want:()=>[.9,'he has stopped moving, and that is what she was waiting for'],do(c){const{A,D,fa}=c,dx=c.dx,pt=()=>{const q=mix(D.p[PEL],D.p[CHE],.78);return{x:q.x+D.facing*4,y:q.y};},g=Math.max(c.near?96:120,Math.min(164,(dx-c.ax)*fa)),t0=c.near?.12:.10,T=.24;
    lo(c,t0,g+7,{...COIL,c:.29},DRAWN);puff(c,t0+.01,1.3);ghost(c,t0+.01,.3);rush(c,t0+.02,1.2);c.at(t0,()=>S.hooks.sound('vault',1));
    fly(c,t0,T,{x0:dx-fa*(g-40),h0:52,x1:dx-fa*50,h1:104,top:106,l0:1.18,l1:.62,legs:[[0,LEG.off],[.45,LEG.long],[1,[.62,.42,.46,.50]]],knife:[[0,[-.2,-.6,1.9]],[.6,[-.1,-.9,1.6]],[1,[.2,-.80,1.35]]],free:[[0,[.4,-.8]],[.6,[.2,-.98]],[1,[.7,-.55]]],nod:[[0,[-.8]],[1,[-.2]]]});
    c.him(t0+.04,{x:dx,...GUARDS},DOWNB);c.him(t0+.18,{x:dx+fa*3,c:.80,l:-.16,f:.42,b:-.36},{h:[.46,-.20],w:-.9,o:[.42,-.35],t:-.2},eOut);
    if(c.wound){const Tk=t0+T+.035;c.Tk=c.t+Tk;c.C=pt;c.me(Tk,{x:dx-fa*54,z:c.z,...high(c,78),l:.56,lg:[.66,.36,.50,.46],rot:1},{...through(A,pt,20,.85),o:()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y-4}),t:-.2,rot:1},eIn);c.him(Tk,{x:dx+fa*3,c:.80,l:-.14,f:.42,b:-.36},{h:[.46,-.2],w:-.9,o:[.42,-.35],t:-.2});
      c.at(Tk,()=>{S.shake=Math.max(S.shake,9);S.freeze=Math.max(S.freeze,.07);S.hooks.sound('thud',480);});const X=clampSt(D,dx+fa*(c.kd?22:40));
      c.me(Tk+.10,{x:dx-fa*34,z:c.z,...high(c,72),l:.50,lg:[.66,.30,.52,.40],rot:1},{...through(A,pt,16,1.0),o:()=>({x:D.p[CHE].x,y:D.p[CHE].y-6}),t:-.25,rot:1});c.go(Tk+.11);c.on=c.up=true;c.Dend=X;
      c.live=()=>act(D,[[.10,{x:lerp(dx,X,.55),c:.78,l:-.42,f:.46,b:-.10,th:.4},{h:[.36,-.6],w:-1.5,o:[.5,-.5],t:-.4},eOut],[.24,{x:X-fa*4,c:.66,l:-.36,f:.50,b:-.26,th:.4},{h:[.40,-.2],w:-.9,o:[.5,-.4],t:-.3},eOut],[.48,{x:X,c:.68,l:.18,f:.40,b:-.44},{h:[.38,.3],w:.7,o:[.14,.20],t:.25},eOut],[.95,'guard','guard']],c.kd?.26:.96,c.kd);return;}
    // carried over on to his back, and she is on him when he gets there
    const L=t0+T+.02,X=dx+fa*20;c.at(L,()=>{const q=chest(D)();flash(q,20,'#fff1c9',D.dep);S.hooks.sound('thud',460);S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.06);});
    c.him(L,{x:dx+fa*3,c:.80,l:-.16,f:.42,b:-.36},{h:[.46,-.20],w:-.9,o:[.42,-.35],t:-.2});c.him(L+.12,{x:dx+fa*14,c:.56,up:4,l:-.80,lg:[.30,.80,.12,.84]},{h:[.3,-.8],w:-1.8,o:[.5,-.8],t:.1},null);c.him(L+.21,{x:X,c:.12,up:3,l:-1.46,lg:[.34,.72,.20,.80]},{h:[-.1,-.9],w:-2.6,o:[.4,-.8],t:.25},eIn);
    c.me(L+.10,{x:dx-fa*24,z:c.z,...high(c,76),l:.72,lg:[.66,.24,.52,.32],rot:1},{h:[-.1,-.85],w:1.2,o:()=>({x:D.p[CHE].x,y:D.p[CHE].y-6}),t:-.3,rot:1},null);c.me(L+.21,{x:X-fa*6,z:c.z,...high(c,38),l:.92,lg:[.50,.22,.40,.28],rot:1},{h:[-.05,-.85],w:1.3,o:()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y-8}),t:-.5,rot:1},eIn);
    c.at(L+.21,()=>{const q=D.p[CHE];dust(q.x,D.gr(q.x),1.4,D.dep);dust(D.p[PEL].x,D.gr(D.p[PEL].x),1.1,D.dep);S.hooks.sound('thud',520);S.shake=Math.max(S.shake,9);});
    const heart=()=>({x:D.p[CHE].x-fa*8,y:D.p[CHE].y-3}),on2={x:X-fa*4,z:c.z,c:.36,f:.46,b:-.34,th:.5,rot:1};c.stay(L+.21);c.stay(L+.50);
    c.me(L+.36,{...on2,l:.70},{h:[.02,-1.0],w:1.35,o:()=>({x:D.p[CHE].x-fa*2,y:D.p[CHE].y-9}),t:-.35,rot:1},eOut);c.me(L+.46,{...on2,l:1.12},{...through(A,heart,22,1.45),o:()=>({x:D.p[CHE].x+fa*4,y:D.p[CHE].y-9}),t:-.7,rot:1},eIn);c.Tk=c.t+L+.46;c.C=heart;c.at(L+.46,()=>{S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.08);wet(A,D,16);});
    c.me(L+.66,{...on2,l:1.14},{...through(A,heart,22,1.45),o:()=>({x:D.p[CHE].x+fa*4,y:D.p[CHE].y-9}),t:-.75,rot:1});c.go(L+.66);c.on=c.laid=true;c.near=true;c.dead=()=>{const q=heart();spray(D,q,fa,20,1);D.action=null;D.motor=.2;after(.12,()=>{D.motor=0;});};}},
  // a Slash: across him on the way by, and the floor takes her on
  by:{slot:'cut',n:'Across him, going by',as:'slash',for:{slash:3},can:c=>!c.behind&&CH.kit.beyond(c,136),want:()=>[.9,'she does not stop at him, she goes through where he is'],do(c){const{A,D,fa}=c,dx=c.dx,pt=ribs(D),zn=c.z-15,t0=.09;
    lo(c,t0,c.near?100:Math.max(112,Math.min(150,(dx-c.ax)*fa)),COIL,{...DRAWN,h:[-.44,.05],w:2.2});ghost(c,t0,.5);puff(c,t0+.01,1.2);rush(c,t0+.03,1.7);
    const Tk=t0+.12;c.me(Tk,{x:dx-fa*48,z:zn,c:.50,l:.98,f:.74,b:-.66,rot:1},{...through(A,pt,20,-.12),o:[-.30,.46],t:-.75,rot:1},eIn);c.Tk=c.t+Tk+.005;c.C=pt;c.him(Tk,{x:dx,c:.82,l:.02,f:.38,b:-.38},{h:[.44,-.10],w:-.6,o:[.30,-.05],t:.1});
    c.me(Tk+.045,{x:dx-fa*16,z:zn,...high(c,49),l:1.12,lg:LEG.off,rot:1},{h:[.60,.20],w:.5,o:left(A,thigh(D),12,.1),t:-.7,rot:1},null);cutAt(c,Tk+.05,thigh(D),9);
    c.me(Tk+.07,{x:dx+fa*6,z:zn,...high(c,48),l:1.24,lg:LEG.off,rot:1},{h:[.50,.40],w:.9,o:[.50,.70],t:-.6,rot:1},null);
    roll(c,Tk+.07,.34,{x0:dx+fa*28,x1:dx+fa*122,z0:zn,z1:c.dz,l0:1.24,l1:TAU2+.75});const e=Tk+.41;c.at(e-.02,()=>{A.facing=-fa;});c.me(e+.09,{x:dx+fa*132,z:c.dz,c:.35,l:1.12,f:.46,b:-.80,rot:1},{h:[-.24,-.05],w:2.5,o:[.46,.80],t:-1.0,rot:1},eOut);
    // (her hand down to stop her, and the mark it leaves)
    for(const t of[e+.02,e+.06,e+.11])c.at(t,()=>{const q=A.p[HAB];dust(q.x,A.gr(q.x),.8,A.dep);});c.me(e+.20,{x:dx+fa*138,z:c.dz,c:.34,l:1.16,f:.44,b:-.84,rot:1},{h:[-.24,-.05],w:2.5,o:[.44,.84],t:-1.02,rot:1},eOut);c.go(e+.20);c.fa=-fa;c.behind=c.far=c.gone=true;c.cross=true;
    c.Dend=dx+fa*2;c.live=()=>act(D,[[.12,{x:dx+fa*2,c:.78,l:.30,f:.30,b:-.36,th:.3},{h:[.42,.26],w:.6,o:[.10,.42],t:.3},eOut],[.40,{x:dx+fa*2,c:.72,l:.40,f:.28,b:-.38,th:.3},{h:[.36,.40],w:.9,o:[.08,.44],t:.35}],[.85,'guard','guard']],c.kd?.42:.86,c.kd);
    c.dead=()=>{const q=pt();spray(D,q,fa,22,1.1);dying(D,.74,[[.12,{x:dx+fa*2,c:.82,l:.24},{h:[.30,.40],w:.9,o:[.12,.42],t:.3},eOut],[.42,{x:dx+fa*2,c:.80,l:.26},{h:[.24,.55],w:1.2,o:[.10,.44],t:.35}],[.72,{x:dx,c:.46,l:.36,f:.10,b:-.5},{h:[.2,.62],w:1.4,o:[.10,.46],t:.5},eIn]],()=>push(D,-fa*40,-10,TOP));};}},
  // a Sweep, from inside his guard: all of her straight up off the floor, the point first
  risen:{slot:'cut',n:'Up from the floor',as:'thrust',for:{sweep:2.6,thrust:.6},can:c=>!c.behind&&!!c.near,want:()=>[1.2,'she is under his guard, and he is looking over it'],do(c){const{A,D,fa}=c,dx=c.dx,pt=jaw(D);
    lo(c,.09,88,{c:.27,l:1.0,f:.40,b:-.46},{h:[-.22,.30],w:1.2,o:[.46,.70],t:-.8});rush(c,.10,1.5);puff(c,.11,1.2);ghost(c,.1,.24);
    c.me(.20,{x:dx-fa*44,z:c.z,...high(c,96),l:.02,lg:[.10,.94,-.18,.92],rot:1},{...through(A,pt,20,-1.38),o:[.42,.05],t:-.25,rot:1},eIn);c.Tk=c.t+.20;c.C=pt;c.him(.195,{x:dx,c:.80,l:.10,f:.38,b:-.38},DOWNB);c.at(.205,()=>{S.shake=Math.max(S.shake,7);S.freeze=Math.max(S.freeze,.07);S.hooks.sound('thud',400);});
    c.me(.34,{x:dx-fa*42,z:c.z,...high(c,104),l:-.12,lg:[.34,.66,-.10,.86],rot:1},{h:[.34,-1.0],w:-1.5,o:[.35,.1],t:-.35,rot:1},eOut);c.me(.52,{x:dx-fa*64,z:c.z,c:.40,l:.92,f:.44,b:-.58,rot:1},{h:[.1,-.1],w:2.6,o:[.44,.70],t:-.85,rot:1},eIn);puff(c,.51,1);c.go(.54);c.low=true;
    const X=dx+fa*20;c.Dend=X;c.live=()=>act(D,[[.10,{x:dx+fa*5,c:.94,l:-.40,f:.40,b:-.28,th:.3},{h:[.36,-.7],w:-1.8,o:[.44,-.6],t:-.6},eOut],[.30,{x:X,c:.78,l:-.30,f:.46,b:-.34},{h:[.40,-.1],w:-.7,o:[.20,-.45],t:-.4},eOut],[.60,{x:X,c:.76,l:.10,f:.40,b:-.42},{h:[.40,.2],w:.4,o:[.16,-.35],t:.2},sstep],[1,'guard','guard']],c.kd?.3:1.02,c.kd);
    c.dead=()=>{const q=pt();spray(D,q,-fa,22,1.1);if(gore())D.fountain={t0:S.t+.1,until:S.t+.7,from:'neck',ang:-1.4,spread:.5};dying(D,.40,[[.10,{x:dx+fa*4,c:.98,l:-.30,f:.34,b:-.26,th:.5},{h:[.3,-.6],w:-1.9,o:[.4,-.6],t:-.6},eOut],[.38,{x:dx+fa*8,c:.90,l:-.40,f:.34,b:-.30,th:.5},{h:[.2,.3],w:-.5,o:[.3,.3],t:-.7}]],()=>push(D,fa*190,-20,TOP));};}},
  // from behind a man on one knee
  nape:{slot:'cut',n:'From behind him',as:'slash',can:c=>!!c.behind&&!c.far,want:()=>[6,'he is still looking where she was'],do(c){const{A,D}=c,fa=c.fa,dx=c.dx,pt=c.wound?()=>{const q=mix(D.p[CHE],D.p[HEAD],.05);return{x:q.x-fa*6,y:q.y+4};}:neck(D),brow=()=>({x:D.p[HEAD].x+fa*5,y:D.p[HEAD].y-3});
    // up his back: a hand over his face, her knee between his shoulders
    c.me(.13,{x:dx-fa*52,z:c.z,...high(c,72),l:.62,lg:[.42,.50,-.05,.86],rot:1},{h:[.05,-.85],w:1.4,o:brow,t:-.3,rot:1},eOut);c.at(.02,()=>S.hooks.sound('swoosh',1,{A}));c.him(.14,{x:dx,c:.42,l:-.10,f:.34,b:-.52,th:.2},{h:[.42,.30],w:.6,o:[.36,-.2],t:-.45},eOut);
    if(c.wound){c.me(.23,{x:dx-fa*50,z:c.z,...high(c,64),l:.80,lg:[.44,.44,-.05,.84],rot:1},{...through(A,pt,19,1.2),o:brow,t:-.4,rot:1},eIn);c.Tk=c.t+.23;c.C=pt;c.him(.23,{x:dx,c:.42,l:-.08,f:.34,b:-.52,th:.2},{h:[.42,.30],w:.6,o:[.36,-.2],t:-.45});c.at(.235,()=>{S.shake=Math.max(S.shake,6);S.freeze=Math.max(S.freeze,.06);});c.me(.36,{x:dx-fa*50,z:c.z,...high(c,64),l:.82,lg:[.44,.40,-.05,.80],rot:1},{...through(A,pt,17,1.25),o:brow,t:-.45,rot:1});c.go(.38);c.on=c.up=true;
      const X=dx+fa*24;c.Dend=X;c.live=()=>act(D,[[.12,{x:dx+fa*4,c:.42,l:-.02,f:.34,b:-.52,th:.2},{h:[.40,.4],w:.8,o:[.3,-.3],t:-.4}],[.30,{x:X,c:.44,l:.62,f:.44,b:-.50,th:.2},{h:[.5,.6],w:1,o:()=>({x:D.p[CHE].x+D.facing*28,y:D.gr(D.p[CHE].x)-4}),t:-.1},eOut],[.70,{x:X,c:.64,l:.34,f:.38,b:-.46},{h:[.40,.4],w:.7,o:[.2,.5],t:.1},sstep],[1.1,'guard','guard']],c.kd?.34:1.12,c.kd);return;}
    c.me(.24,{x:dx-fa*48,z:c.z,...high(c,70),l:.52,lg:[.44,.46,-.05,.86],rot:1},{...through(A,pt,13,.35),o:brow,t:-.2,rot:1},eOut);c.stay(.24);c.Tk=c.t+.34;c.C=pt;c.me(.34,{x:dx-fa*52,z:c.z,...high(c,72),l:.34,lg:[.44,.50,-.08,.88],rot:1},{h:[.24,-.02],w:-.5,o:brow,t:-.05,rot:1},eIn);c.stay(.34);rush(c,.27,.9);
    c.me(.60,{x:dx-fa*56,z:c.z,c:.58,l:.60,f:.36,b:-.40,rot:1},{h:[-.2,.35],w:1.7,o:()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y-6}),t:-.2,rot:1},eOut);c.me(.86,{x:dx-fa*66,z:c.z,c:.42,l:.96,f:.42,b:-.60,rot:1},{h:[.0,.1],w:2.4,o:[.46,.70],t:-.8,rot:1},sstep);c.go(.86);c.near=true;
    c.dead=()=>{const q=neck(D)();spray(D,q,fa,24,1.1);if(gore())D.fountain={t0:S.t,until:S.t+.6,from:'neck',ang:Math.atan2(-.35,fa),spread:.5};dying(D,.40,[[.12,{x:dx,c:.42,l:-.16,f:.34,b:-.52,th:.2},{h:[.3,.5],w:1.2,o:[.2,-.4],t:-.7},eOut],[.38,{x:dx,c:.40,l:.02,f:.34,b:-.52,th:.2},{h:[.2,.6],w:1.4,o:[.14,-.2],t:-.3}]],()=>push(D,fa*110,0,TOP));};}},
  // he is on one knee in front of her, with nothing left to put in the way
  low:{slot:'cut',n:'And the point, while he is down there',as:'thrust',can:c=>!!c.low&&!c.behind,want:()=>[6,'he is where she fights'],do(c){const{A,D,fa}=c,dx=c.dx,pt=top(D);
    lo(c,.11,92,{c:.30,l:1.02,f:.40,b:-.60},{h:[-.40,-.10],w:1.9,o:[.50,.62],t:-.9});rush(c,.13,1.4);puff(c,.12,1);c.me(.21,at(c,60,{c:.42,l:.86,f:.62,b:-.70,rot:1}),{...through(A,pt,19,.55),o:()=>({x:D.p[HAF].x-fa*3,y:D.p[HAF].y-4}),t:-.6,rot:1},eIn);c.Tk=c.t+.21;c.C=pt;c.stay(.21);c.at(.215,()=>{S.shake=Math.max(S.shake,7);S.freeze=Math.max(S.freeze,.065);S.hooks.sound('thud',360);});
    c.me(.34,at(c,56,{c:.42,l:.90,f:.62,b:-.68,rot:1}),{...through(A,pt,16,.62),o:()=>({x:D.p[HAF].x-fa*3,y:D.p[HAF].y-4}),t:-.65,rot:1});c.go(.36);c.near=true;const X=dx+fa*12;c.Dend=X;
    c.live=()=>act(D,[[.10,{x:dx+fa*6,c:.48,l:-.26,f:.40,b:-.46,th:.2},{h:[.40,.10],w:.2,o:[.10,-.40],t:-.35},eOut],[.40,{x:X,c:.52,l:.10,f:.40,b:-.48,th:.2},{h:[.40,.40],w:.9,o:[.08,-.36],t:.2}],[.70,{x:X,c:.70,l:.16,f:.38,b:-.42},{h:[.40,.3],w:.7,o:[.12,-.2],t:.2},sstep],[1.1,'guard','guard']],c.kd?.36:1.12,c.kd);
    c.dead=()=>{const q=pt();spray(D,q,fa,20,1);dying(D,.44,[[.12,{x:dx+fa*5,c:.46,l:-.20,f:.38,b:-.46,th:.2},{h:[.3,.4],w:1,o:[.10,-.40],t:-.5},eOut],[.42,{x:dx+fa*8,c:.42,l:-.36,f:.38,b:-.44,th:.2},{h:[.2,.6],w:1.4,o:[.10,-.2],t:-.6}]],()=>push(D,fa*170,-10,TOP));};}},
  // ---------- when it comes to nothing ----------
  off:{slot:'ans',n:'Both feet on him, and off',can:c=>c.out==='block',want:()=>[1,'he has steel in front of him, so she uses it'],do(c){const{A,D,fa}=c,dx=c.dx,bl=blade(D,.38),t0=.10,T=.24,g=Math.max(120,Math.min(160,(dx-c.ax)*fa)),X=dx+fa*26;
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
  perch:{slot:'after',n:'Stays over him',can:c=>!c.far,want:()=>[1,'it is hers'],do(c){const{A}=c,fa=c.fa,x=c.ax,z=c.z,B={x,z,c:c.laid?.36:.38,l:c.laid?1.02:1.10,f:.46,b:c.laid?-.34:-.62,th:.6,rot:1};c.me(.30,{...B,l:B.l+.04},{h:[.10,.10],w:2.3,o:c.laid?()=>({x:A.p[CHE].x+A.facing*14,y:A.gr(A.p[CHE].x)-16}):[.40,.88],t:-1.12,rot:1},eOut);
    // her head comes up, and goes to where the next one is
    c.me(.62,{...B,l:B.l-.10},{h:[.24,-.02],w:2.6,o:c.laid?()=>({x:A.p[CHE].x+A.facing*14,y:A.gr(A.p[CHE].x)-16}):[.40,.88],t:-1.20,rot:1},sstep);c.me(1.02,{...B,l:B.l-.06},{h:[.20,-.06],w:2.7,o:c.laid?()=>({x:A.p[CHE].x+A.facing*14,y:A.gr(A.p[CHE].x)-16}):[.40,.88],t:-1.12,rot:1},sstep);c.go(1.02);}},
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
const KINDS=['slash','thrust','overhead','sweep'],OUTS=['hit','crit','block','dodge','fumble'];
const able=(A,D,kind,res,opts)=>HU.on&&CH.on&&hunts(A)&&!S.warming&&!!D&&!D.dead&&!D.downed&&!A.downed&&KINDS.includes(kind)&&OUTS.includes(res.out)&&!A.clinch&&!D.clinch&&!A.mount&&!D.mount&&!A.oneArm&&!(opts&&opts.res2)&&!res.weaponHit&&!res.drive&&!res.wallRes&&!res.divRes&&!res.table&&D.beast!=='lizard'&&!tableBetween(A,D)&&!(S.divs.length&&divBetween(A,D));
// A man already on the floor: the blow is the game's own (he lies as the game has him, and it lands when the game says), and how she gets there is hers. She comes
// down on him out of the air, and is off him again before he can take hold of her
const prey=(A,D,kind,opts)=>HU.on&&hunts(A)&&!S.warming&&!!D&&D.downed&&!D.dead&&KINDS.includes(kind)&&!A.downed&&!A.clinch&&!A.mount&&!(opts&&opts.res2);
function fallOn(A,D,res,P){const Ti=P.Timp,fa=Math.sign(D.p[CHE].x-A.station)||A.facing,m={hurt:0},c=sheet(A,D,{...m,fa,E:null},'thrust'),X0=D.p[CHE].x,on={x:X0-fa*22,z:c.z,...high(c,42),lg:[.50,.22,.40,.28],rot:1},pt=()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y-2}),k=Math.max(1,Ti/.5),t0=Ti-.44*k;
  c.pace=1;c.fa=fa;c.ax=A.station;A.facing=fa;const g=Math.max(96,Math.min(150,Math.abs(X0-A.station)));c.me(Math.max(.02,t0),{x:X0-fa*g,z:c.z,...COIL,rot:1},{...DRAWN,rot:1},eOut);
  fly(c,Math.max(.02,t0),.28*k,{x0:X0-fa*(g-36),h0:52,x1:X0-fa*4,h1:74,top:108,l0:1.18,l1:.70,legs:[[0,LEG.off],[.45,LEG.long],[1,[.56,.32,.44,.38]]],knife:[[0,[-.2,-.6,1.9]],[.6,[-.05,-.95,1.5]],[1,[.10,-.92,1.3]]],free:[[0,[.4,-.8]],[1,[.62,-.1]]],nod:[[0,[-.8]],[1,[-.4]]]});
  c.me(Ti-.07*k,{...on,l:.72},{h:[.05,-.98],w:1.35,o:()=>({x:D.p[CHE].x-fa*2,y:D.p[CHE].y-8}),t:-.4,rot:1},eIn);c.me(Ti,{...on,...high(c,36),l:1.10},{...through(A,pt,21,1.42),o:()=>({x:D.p[CHE].x-fa*2,y:D.p[CHE].y-8}),t:-.7,rot:1},eIn);c.me(Ti+.20,{...on,...high(c,36),l:1.12},{...through(A,pt,21,1.42),o:()=>({x:D.p[CHE].x-fa*2,y:D.p[CHE].y-8}),t:-.75,rot:1});
  c.go(Ti+.22);c.dx=X0;c.up=true;const stay=D.hp-res.dmg<=0&&(res.out==='hit'||res.out==='crit');if(stay){c.laid=true;c.near=true;c.ax=X0-fa*22;B.perch.do(c);}else{c.dx=X0+fa*18;if(room(c,140))over(c,.42,124);else{c.up=false;B.slink.do(c);}}
  const end=c.t+.34;c.a.push([end,'guard','guard',sstep]);const a=track(A,c.a,clampStage(c.ax));P.att={t0:S.t,end,body:a.body,arm:a.arm,swing:true};P.Tend=Math.max(P.Tend,end);P.strikeX=clampStage(c.ax);for(const q of c.ev)P.events.push({t:q[0],fn:q[1]});
  P.events.push({t:c.t-.02,fn:()=>{A.station=clampStage(c.ax);A.lane=clamp(c.z,DEP_MIN,DEP_MAX);resyncSides();}});P.events.sort((x,y)=>x.t-y.t);HU.log={beats:['prey'],log:[['Down on him where he lies','he is on the floor, and that is her country',0]],how:'prey',Tk:Ti,t:c.t};return P;}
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
})();
