// ==================== THE FEEL OF A FIGHT (since V124) ====================
// Tried first as a page of its own (Dec 22; spike/feel/README.md). Ilyas's side of a fight, in three parts, each a switch of FEEL's
// for the checks and the watch page; with all of them off the fight is V123's, step for step. The camera, the burst of a blow and
// Flow's chips are in sk_feelui.js.
//   fresh    no flourish twice running: one waits for two other blows, and goes without its own numbers when it does (flourish).
//   moves    every blow its versions: his flourishes, his blows at a man on the floor and his short ones, which had one shape each.
//   kills    a killing blow of his is acted out by both men: by the Flow count, the blow that was picked, a wall, a table, a man's
//            back, his stance. What the blow did is settled before any of it: the hit, its damage, the dice and the balance are the
//            game's own. New for the rules is where the two end up, and that a man kicked into a table breaks it.
// None of it throws the game's dice, and what it remembers is the fight's own.
const FEEL={fresh:true,moves:true,kills:true,force:null,forceVer:null,lastKill:null,lastVer:null,stat:null};
FEEL.zero=()=>{FEEL.stat={links:0,queued:0,cards:0,held:0,kills:0,vers:0};};FEEL.zero();
(function(){
V11.duelStart.push(FEEL.zero);

// ---------- nothing twice running ----------
// A flourish waits for two other blows before it comes again, and one spin counts as another (the Moonwheel, the reap, the
// whirlwind); a blow's plain variant never comes twice running where it has another. The motion's memory is each fighter's own.
const GAP=2,famOf=T=>T&&T.flair?(T.flair==='whirl'?'spin':T.flair):null;
const heldBack=(A,fam)=>FEEL.fresh&&!!fam&&(A._feelBlows||[]).slice(-GAP).includes(fam);
{const f0=flourish;flourish=function(A,D,kind,c){const r=f0.apply(this,arguments);return r&&heldBack(A,famOf(r))?null:r;};}
{const p=planAttack;planAttack=function(A,D,kind,res){const r=p.apply(this,arguments);if(!S.warming){const L=A._feelBlows||(A._feelBlows=[]);L.push(famOf(res&&res.tech)||'plain');if(L.length>6)L.shift();}return r;};}
{const v0=variantWeight;variantWeight=function(A,kind,v,last){return FEEL.fresh&&last&&last.kind===kind&&last.key===v.key?0:v0.apply(this,arguments);};}
V11.duelStart.push(()=>{for(const f of S.F)if(f)f._feelBlows=null;});

// ==================== special kills ====================
// Each is written once, as keys for him, for the man, and for the man's body after he is dead, in seconds as they are seen.
const mix=(p,q,u)=>({x:lerp(p.x,q.x,u),y:lerp(p.y,q.y,u)});
const chest=f=>()=>mix(f.p[PEL],f.p[CHE],.72),belly=f=>()=>mix(f.p[PEL],f.p[CHE],.34),core=f=>()=>mix(f.p[PEL],f.p[CHE],.52),neck=f=>()=>mix(f.p[CHE],f.p[HEAD],.42);
const gore=()=>S.gore!=='off'&&!S.warming;

// ---------- the keys, in short ----------
// his body: x, z where the hips go, c how low (crouch), l the lean, f and b the front and back foot (legs from the hips), th, up
// (off the floor), kick (a point) with kw. An arm: h the weapon hand [forward, down] in arms from the shoulder or a point, w the
// blade's angle, o the other hand the same way, t the head's tilt
const bod=(f,o)=>{const L=f.leg,r={};if(o.x!=null)r.px=o.x;if(o.z!=null)r.pz=o.z;if(o.c!=null)r.crouch=o.c;if(o.l!=null)r.lean=o.l;if(o.f!=null)r.stF=o.f*L;if(o.b!=null)r.stB=o.b*L;
  r.th=o.th!=null?o.th:.3;r.lift=o.up||0;if(o.kick)r.kick=typeof o.kick==='function'?{fn:o.kick}:{pl:[o.kick[0]*L,o.kick[1]*L]};r.kw=o.kick?(o.kw!=null?o.kw:1):0;if(o.lg)r.lg=o.lg;if(o.aim)r.aim=o.aim.map(e=>typeof e==='function'?{p:e,w:1}:e||null);if(o.rot)r.rot=1;return r;};
const hnd=(f,h)=>typeof h==='function'?{fn:h}:{sh:[h[0]*f.arm,h[1]*f.arm]};
const arm=(f,o)=>{const r={};if(o.h)r.hand=hnd(f,o.h);if(o.w!=null)r.wAng=o.w;if(o.o)r.off=hnd(f,o.o);if(o.t!=null)r.tilt=o.t;if(o.ow!=null)r.ow=o.ow;if(o.rot)r.rot=1;return r;};
// (endX: where he stands when it is over; his guard is asked for there, and not where he started from)
const track=(f,L,endX)=>({body:bodyKeys(f,L.filter(k=>k[1]).map(k=>[k[0],k[1]==='now'?'now':'guard',k[1]==='guard'&&endX!=null?{px:endX}:typeof k[1]==='string'?null:bod(f,k[1]),k[3]])),
  arm:armKeys(f,L.filter(k=>k[2]).map(k=>typeof k[2].w==='function'?[k[0],()=>({...f.guardArm(),...arm(f,{...k[2],w:k[2].w()})}),null,k[3]]:[k[0],k[2]==='now'||k[2]==='guard'?k[2]:'guard',typeof k[2]==='string'?null:arm(f,k[2]),k[3]]))});
// the blade laid through a point: the hand goes where that puts it, d along the blade from the grip
const through=(f,pt,d,w)=>({h:()=>{const C=pt();return{x:C.x-f.facing*Math.cos(w)*d,y:C.y-Math.sin(w)*d};},w});
const runIn=(A,x)=>clamp(.1+Math.abs(x-A.station)/640,.17,.42);

// ---------- what happens later ----------
let later=[];const after=(s,fn)=>later.push({t:S.t+s,fn});
V11.step.push(()=>{if(later.length){const L=later;later=[];for(const e of L)if(S.t>=e.t)e.fn();else later.push(e);}
  for(const f of S.F){if(!f._fold)continue;if(S.t>f._fold||!f.dbg.knF){f._fold=0;continue;}
    for(const [i,k] of [[KNF,'knF'],[KNB,'knB']]){const q=f.p[i],t=f.dbg[k],dx=(t.x-q.x)*.2,dy=(t.y-q.y)*.2;q.x+=dx;q.px+=dx;q.y+=dy;q.py+=dy;}
    const P=f.p[PEL],t=f.dbg.pel,dx=(t.x-P.x)*.12,dy=(t.y-P.y)*.12;for(const i of [PEL,CHE,HEAD]){const q=f.p[i];q.x+=dx;q.px+=dx;q.y+=dy;q.py+=dy;}}
  for(const f of S.F)if(f._up&&f.dead){if(S.t<f._up)f.motor=1;else f._up=0;}});
V11.duelStart.push(()=>{later=[];for(const f of S.F)if(f)f._up=f._fold=0;});
// (a man hauled up off the floor onto his knees: his knees are brought round to the front of him, and he is held at the height he is asked for)
const push=(D,vx,vy,part)=>{for(let i=0;i<D.p.length;i++){if(i===TIP)continue;const q=D.p[i],k=part?(part[i]!=null?part[i]:1):1;q.px-=vx*k*DT;q.py-=vy*k*DT;}};
const TOP={[CHE]:1.25,[HEAD]:1.35,[KNF]:.5,[KNB]:.5,[FTF]:.25,[FTB]:.25};
// the dead man goes on acting for up seconds (his keys from the moment he dies), then lets go
function dying(D,up,L,end){D._up=S.t+up;D.motor=1;const k=track(D,[[0,'now','now'],...L]);D.action={t0:S.t,end:up+.1,body:k.body,arm:k.arm};
  after(up,()=>{D.action=null;D.motor=0;D._fold=0;if(end)end();});}
// (bloodless: a fighter who is a machine. Whoever makes one says so on it, and sparks come out of it for blood)
const spray=(D,pt,dir,n,k)=>{if(D.bloodless)sparks(pt,Math.min(9,Math.ceil(n*.5)),'#fff1c9',D.dep);else if(gore())bleed(pt,dir,n,D.dep,k||1);};
const wet=(A,D,n)=>D.bloodless?S.hooks.sound('clang',.8,{A,D}):S.hooks.sound('hit',n||12,{A,D});

// ---------- what is around them ----------
// the wall behind the man within d of him (the stage's own, or a divider that holds: a paper screen does not), as {x: its face, w}
function wallAt(D,fa,d){let b=null;const x=D.station;if(fa>0&&wallSolid()&&S.arena.wall-x<d)b={x:S.arena.wall,w:null};
  for(const w of S.divs){if(!divSolid(w)||w.mat==='paper'||!divBand(w,D.lane,4)||w.d1-w.d0<30)continue;const f=fa>0?divL(w):divR(w),q=(f-x)*fa;if(q>2&&q<d&&(!b||q<(b.x-x)*fa))b={x:f,w};}
  return b;}
// a top he can be put down on within d behind him: the table, or a piece of furniture with a flat top
function slabAt(D,fa,d){const x=D.station;if(tableIntact()&&Math.abs(D.lane-S.table.dep)<TD+8){const b=tableBox(),e=fa>0?b.l:b.r,q=(e-x)*fa;if(q>4&&q<d)return{e,w:b.r-b.l,h:()=>D.gr(e)-tableTopAt(b.cx),dep:S.table.dep,t:true};}
  let b=null;for(const P of S.props||[]){const Q=PROP[P.type];if(P.broken||!Q||!Q.surface||Q.hot||Math.abs(P.dep-D.lane)>P.dz+16)continue;const h=D.gr(P.box.cx)-P.box.t;if(h<34||h>84||P.box.r-P.box.l<44)continue;
    const e=fa>0?P.box.l:P.box.r,q=(e-x)*fa;if(q>4&&q<d&&(!b||q<(b.e-x)*fa))b={e,w:P.box.r-P.box.l,h:()=>D.gr(P.box.cx)-P.box.t,dep:P.dep,P};}
  return b;}
const clearTo=(A,D,x2)=>!S.F.some(o=>o!==A&&o!==D&&!o.dead&&!o.gone&&Math.abs(o.lane-D.lane)<24&&(o.station-D.station)*(x2-o.station)>0);
// a body run into the wall: the shake of it, the mark on it
function wallHit(o,y,hard){const x=o.x;dust(x,y,1.1,hero().dep);sparks({x,y},7,'#e9ddc6',hero().dep-.5);S.shake=Math.max(S.shake,hard?9:6);S.freeze=Math.max(S.freeze,.06);S.hooks.sound('thud',hard?520:360);if(o.w)o.w.wobV+=(x>o.w.x?-1:1)*2.6;}
// two hands on the grip
const grip=A=>()=>{const h=A.p[HAF],t=A.p[TIP],L=Math.hypot(t.x-h.x,t.y-h.y)||1;return{x:h.x-(t.x-h.x)/L*7,y:h.y-(t.y-h.y)/L*7};};

// ---------- the kills ----------
// (fa: the way from him to the man. x: where the man stands. All of them end with him on his feet and free to go on)
const KILLS={
  // x2: a beat first
  open:{n:'Opened up',say:'his weapon beaten aside, then the cut',tier:1,as:'slash',by:['overhead','thrust'],plan(A,D,fa,x){
    const T=runIn(A,x-fa*66),T1=T+.1,T2=T1+.2,Tk=T2+.1,z=D.lane-4,wp=()=>mix(D.p[HAF],D.p[TIP],.45);
    return{Tk,Tfree:Tk+.2,Tend:Tk+.52,C:chest(D),
      a:[[0,'now','now'],[T,{x:x-fa*70,z,c:.86,l:0,f:.3,b:-.34},{h:[.12,-.72],w:-1.7,o:[.3,-.1],t:0},eOut],[T1,{x:x-fa*62,z,c:.78,l:.24,f:.42,b:-.4},{...through(A,wp,34,.42),o:[-.1,.2],t:.05},eIn],
        [T1+.07,{x:x-fa*60,z,c:.72,l:.26,f:.42,b:-.4},{h:[.42,.55],w:1.25,o:[-.1,.1]},eOut],[T2,{x:x-fa*56,z,c:.7,l:.2,f:.42,b:-.4},{h:[.02,.5],w:1.75,o:[.2,.1],t:.05}],
        [Tk,{x:x-fa*45,z,c:.84,l:.12,f:.46,b:-.4},{...through(A,chest(D),40,-.35),o:[-.2,.2],t:0},eIn],[Tk+.13,{x:x-fa*48,z,c:.94,l:-.06,f:.46,b:-.4},{h:[.3,-.92],w:-1.75,o:[-.3,.3],t:-.1},eOut],[Tk+.52,'guard','guard']],
      d:[[0,'now','now'],[T,{c:.86,l:.06},{h:[.62,-.1],w:-.35}],[T1,{c:.86,l:.06},{h:[.62,-.05],w:-.3}],[T1+.09,{x:x+fa*5,c:.84,l:-.16},{h:[-.05,.72],w:2.3,o:[.5,-.35],t:-.15},eOut],[Tk+.2,{x:x+fa*6,c:.86,l:-.2},{h:[-.1,.7],w:2.3,o:[.5,-.4],t:-.2}]],
      ev:[[T1,()=>{const q=wp();sparks(q,16,'#fff3cf',D.dep);flash(q,20,'#cfeaff',D.dep);S.hooks.sound('clang',1);S.freeze=Math.max(S.freeze,.045);}],[Tk-.05,()=>S.hooks.sound('swoosh',1.2,{A})]],
      dead(){const c=chest(D)();spray(D,c,fa,24,1.2);D.motor=.1;push(D,fa*210,-190,TOP);D.vdep+=D.lane>90?-70:70;}};}},
  two:{n:'Two cuts',say:'across, then down',tier:1,as:'overhead',by:['slash','sweep'],plan(A,D,fa,x){
    const T=runIn(A,x-fa*78),T1=T+.1,T2=T1+.22,Tk=T2+.11,z=D.lane-4;
    return{Tk,Tfree:Tk+.24,Tend:Tk+.56,C:neck(D),
      a:[[0,'now','now'],[T,{x:x-fa*85,z,c:.72,l:.22,f:.34,b:-.36},{h:[-.2,.45],w:2.3,o:[.3,.1],t:0},eOut],[T1,{x:x-fa*73,z,c:.8,l:.2,f:.44,b:-.4},{...through(A,belly(D),40,.05),o:[-.2,.1]},eIn],
        [T1+.1,{x:x-fa*71,z,c:.88,l:.02,f:.44,b:-.4},{h:[.4,-.8],w:-1.35,o:[-.2,.2]},eOut],[T2,{x:x-fa*70,z,c:.92,l:-.1,f:.44,b:-.4},{h:[-.05,-.95],w:-2.4,o:[.35,-.2],t:-.05}],
        [Tk,{x:x-fa*65,z,c:.74,l:.34,f:.5,b:-.42},{...through(A,neck(D),42,.55),o:[-.25,.15],t:.1},eIn],[Tk+.12,{x:x-fa*64,z,c:.66,l:.42,f:.5,b:-.42},{h:[.35,.75],w:1.5,o:[-.3,.05],t:.1},eOut],[Tk+.3,{x:x-fa*64,z,c:.68,l:.36,f:.5,b:-.42},{h:[.2,.7],w:1.8,o:[-.2,.1]}],[Tk+.56,'guard','guard']],
      d:[[0,'now','now'],[T1,'guard','guard'],[T1+.08,{x:x+fa*4,c:.8,l:.42},{h:[.35,.5],w:.7,o:[.14,.5],t:.3},eOut],[T2,{x:x+fa*5,c:.76,l:.46},{h:[.35,.55],w:.8,o:[.12,.5],t:.25}],[Tk+.2,{x:x+fa*5,c:.76,l:.4},{h:[.35,.55],w:.9,o:[.12,.5],t:.1}]],
      ev:[[T1-.04,()=>S.hooks.sound('swoosh',1.1,{A})],[T1,()=>{const c=belly(D)();spray(D,c,fa,10,.8);sparks(c,5,'#ffe3b0',D.dep);wet(A,D);S.freeze=Math.max(S.freeze,.05);}],[Tk-.05,()=>S.hooks.sound('swoosh',1.3,{A})]],
      dead(){const c=neck(D)();spray(D,c,-fa,22,1);if(gore())D.fountain={t0:S.t,until:S.t+.7,from:'neck',ang:Math.atan2(-.5,D.facing),spread:.5};
        dying(D,.3,[[.26,{x:x+fa*5,c:.5,l:.36,f:.1,b:-.44},{h:[.3,.7],w:1.2,o:[.2,.6],t:.5},eIn]],()=>{push(D,-fa*30,40,TOP);D.vdep+=D.lane>90?-60:60;});}};}},
  // x3: special kills
  boot:{n:'Kicked off the blade',say:'the point in, and a boot to take it out',tier:2,as:'thrust',by:['thrust','sweep'],plan(A,D,fa,x){
    const T=runIn(A,x-fa*84),Tk=T+.12,Th=Tk+.24,Tb=Th+.22,z=D.lane+5;
    const X=()=>{const c=belly(D)();return{x:c.x-fa*5,y:c.y};};
    return{Tk,Tfree:Tb+.2,Tend:Tb+.56,C:chest(D),
      a:[[0,'now','now'],[T,{x:x-fa*84,z,c:.76,l:.02,f:.34,b:-.36},{h:[-.35,.12],w:-.02,o:[.55,-.05],t:0},eOut],[Tk,{x:x-fa*70,z,c:.74,l:.28,f:.5,b:-.5},{...through(A,chest(D),32,-.04),o:[-.2,.3],t:.05},eIn],
        [Tk+.12,{x:x-fa*64,z,c:.78,l:.22,f:.46,b:-.46},{...through(A,chest(D),28,-.05),o:()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y+3}),t:.1},eOut],[Th,{x:x-fa*62,z,c:.82,l:.16,f:.4,b:-.4},{...through(A,chest(D),27,-.05),o:()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y+3}),t:.1}],
        [Tb-.12,{x:x-fa*64,z,c:.88,l:-.06,b:-.2,th:.95,kick:[.42,-.02]},{...through(A,chest(D),27,-.05),o:[.3,-.1],t:.05},sstep],[Tb-.02,{x:x-fa*64,z,c:.9,l:-.14,b:-.2,th:.95,kick:X},{...through(A,chest(D),28,-.05),o:[.1,-.1],t:.05},eOut],[Tb+.09,{x:x-fa*62,z,c:.94,l:-.26,b:-.22,th:.95,kick:[1.04,-.1]},{h:[.0,-.1],w:-.15,o:[-.4,.1],t:.1},eOut],
        [Tb+.2,{x:x-fa*62,z,c:.9,l:-.1,b:-.24,th:.95,kick:[.7,.3]},{h:[.2,.2],w:.5,o:[-.3,.2],t:.05}],[Tb+.36,{x:x-fa*60,z,c:.8,l:.12},{h:[.5,.5],w:.85,o:[-.2,.2]},eOut],[Tb+.56,'guard','guard']],
      d:[[0,'now','now'],[Tk,'guard','guard'],[Tk+.2,'guard','guard']],
      ev:[[Tk-.05,()=>S.hooks.sound('swoosh',1,{A})],[Tb,()=>{S.hooks.sound('thud',420);S.shake=Math.max(S.shake,7);S.freeze=Math.max(S.freeze,.05);const c=chest(D)();dust(c.x,c.y+10,.5,D.dep);}]],
      dead(){const c=chest(D)();spray(D,{x:c.x+fa*14,y:c.y},fa,18,1.1);const on=()=>{const h=A.p[HAF],t=A.p[TIP];return mix(h,t,.2);};
        dying(D,Tb-Tk,[[.1,{x:x+fa*3,c:.84,l:.34},{h:on,w:1.2,o:on,t:.35},eOut],[Tb-Tk,{x:x+fa*2,c:.78,l:.3},{h:on,w:1.3,o:on,t:.1}]],
          ()=>{const p=chest(D)();spray(D,p,-fa,14,.9);push(D,fa*430,-150,{[CHE]:1.05,[HEAD]:.8,[HAF]:.6,[HAB]:.6,[KNF]:.8,[KNB]:.8,[FTF]:.55,[FTB]:.55});crash(D,fa);});}};}},
  knees:{n:'On his knees',say:'the leg first, then down on him',tier:2,as:'overhead',by:['overhead','sweep'],plan(A,D,fa,x){
    const T=runIn(A,x-fa*88),T1=T+.12,T2=T1+.36,Tk=T2+.2,z=D.lane-4,shin=()=>mix(D.p[KNF],D.p[FTF],.35),two=()=>{const h=A.p[HAF],t=A.p[TIP],L=Math.hypot(t.x-h.x,t.y-h.y)||1;return{x:h.x-(t.x-h.x)/L*7,y:h.y-(t.y-h.y)/L*7};};
    return{Tk,Tfree:Tk+.32,Tend:Tk+.72,C:neck(D),
      a:[[0,'now','now'],[T,{x:x-fa*90,z,c:.7,l:.24,f:.34,b:-.36},{h:[-.2,.5],w:2.4,o:[.35,.1],t:0},eOut],[T1,{x:x-fa*80,z,c:.58,l:.4,f:.54,b:-.44},{...through(A,shin,46,.38),o:[-.3,-.05],t:-.15},eIn],
        [T1+.1,{x:x-fa*76,z,c:.62,l:.34,f:.5,b:-.42},{h:[.75,.1],w:-.5,o:[-.3,.1],t:-.1},eOut],[T2,{x:x-fa*62,z,c:.97,l:-.16,f:.34,b:-.3},{h:[.02,-1],w:-2.15,o:two,t:.12}],[Tk-.1,{x:x-fa*62,z,c:.98,l:-.2,f:.34,b:-.3},{h:[-.04,-1],w:-2.35,o:two,t:.14}],
        [Tk,{x:x-fa*58,z,c:.72,l:.42,f:.42,b:-.36},{...through(A,neck(D),42,.5),o:two,t:.1},eIn],[Tk+.1,{x:x-fa*58,z,c:.58,l:.52,f:.44,b:-.38},{h:[.45,.8],w:1.15,o:two,t:.05},eOut],[Tk+.32,{x:x-fa*58,z,c:.6,l:.48,f:.44,b:-.38},{h:[.42,.8],w:1.2,o:two}],[Tk+.72,'guard','guard']],
      d:[[0,'now','now'],[T1,'guard','guard'],[T1+.07,{x,c:.76,l:.22,f:.14,b:-.36,th:.1},{h:[.45,.3],w:.4,o:[.4,.2],t:.2},eOut],[T1+.24,{x,c:.47,l:.12,f:.02,b:-.5,th:.1},{h:[.3,.6],w:.5,o:[.3,.62],t:.35},eIn],
        [T2,{x,c:.46,l:.04,f:.02,b:-.5,th:.1},{h:[.26,.6],w:.5,o:[.26,.7],t:-.35}],[Tk+.2,{x,c:.46,l:.1,f:.02,b:-.5,th:.1},{h:[.26,.6],w:.5,o:[.26,.7],t:-.2}]],
      ev:[[T1-.04,()=>S.hooks.sound('swoosh',1,{A})],[T1,()=>{const c=shin();spray(D,c,fa,10,.7);sparks(c,6,'#ffe3b0',D.dep);wet(A,D);S.freeze=Math.max(S.freeze,.05);}],[T1+.22,()=>{const q=D.p[KNF];dust(q.x,D.gr(q.x),.8,D.dep);S.hooks.sound('thud',220);}],[Tk-.06,()=>S.hooks.sound('swoosh',1.6,{A})]],
      dead(){const g=gore(),up=g?.42:.22;if(g)sever(D,fa,true);dying(D,up,[[.1,{x,c:.44,l:.16},{h:[.2,.8],w:1.3,o:[.2,.76],t:.2}],[up,{x,c:.43,l:.3},{h:[.24,.8],w:1.4,o:[.24,.76],t:.4}]],()=>{push(D,-fa*(g?70:20),0,TOP);if(!g)D.vdep+=D.lane>90?-80:80;});}};}},
  behind:{n:'Through the back',say:'round him, and through from the back',tier:2,as:'thrust',by:['thrust','slash'],room:60,plan(A,D,fa,x){
    const T=runIn(A,x-fa*54),T1=T+.24,Tk=T1+.2,To=Tk+.36,z=D.lane+5,sd=D.lane-30>=DEP_MIN?-1:1,zs=D.lane+sd*24,sh=()=>({x:D.p[CHE].x+fa*3,y:D.p[CHE].y-3});
    return{Tk,Tfree:To+.16,Tend:To+.5,C:core(D),face:-1,endX:x+fa*66,
      a:[[0,'now','now'],[T,{x:x-fa*52,z:zs,c:.74,l:.3,f:.34,b:-.36,th:.2},{h:[-.1,.45],w:1.9,o:[.3,.1],t:.05},eOut],[T1-.08,{x:x+fa*14,z:zs,c:.68,l:.2,f:.3,b:-.3,th:.2},{h:[.05,.42],w:1.2,o:[.2,.2],t:0},null],[T1,{x:x+fa*64,z,c:.76,l:.02,f:.3,b:-.34,th:.2},{h:[-.35,.2],w:.05,o:[.6,-.15],t:0},eOut],
        [Tk-.09,{x:x+fa*68,z,c:.74,l:.02,f:.34,b:-.36},{h:[-.42,.16],w:0,o:sh,t:0}],[Tk,{x:x+fa*62,z,c:.74,l:.18,f:.42,b:-.42},{...through(A,core(D),30,-.06),o:sh,t:.08},eIn],[To-.06,{x:x+fa*60,z,c:.78,l:.14,f:.4,b:-.4},{...through(A,core(D),26,-.08),o:sh,t:.12}],
        [To+.08,{x:x+fa*64,z,c:.82,l:-.04,f:.36,b:-.38},{h:[-.2,.1],w:-.05,o:[.95,-.05],t:.05},eOut],[To+.24,{x:x+fa*66,z,c:.84,l:.02},{h:[.45,.5],w:.8,o:[.2,.2],t:.05}],[To+.5,'guard','guard']],
      d:[[0,'now','now'],[T-.02,{c:.84,l:-.04},{h:[.1,-.6],w:-1.7,o:[.3,-.1]}],[T1-.06,{x:x-fa*4,c:.78,l:.3,f:.44,b:-.36},{h:[.75,.15],w:.35,o:[-.1,.2],t:.1},eIn],[Tk+.1,{x:x-fa*3,c:.86,l:.1},{h:[.6,.2],w:.3,o:[.1,.2],t:-.05}]],
      ev:[[T-.02,()=>S.hooks.sound('swoosh',1.2,{A:D})],[T+.09,()=>{A.facing=-fa;}],[T1,()=>dust(A.p[FTF].x,A.gr(A.p[FTF].x),.7,A.dep)],[Tk-.05,()=>S.hooks.sound('swoosh',.9,{A})],[To,()=>S.hooks.sound('thud',160)]],
      dead(){const c=core(D)();spray(D,{x:c.x-fa*14,y:c.y},-fa,20,1.1);
        dying(D,To-Tk+.24,[[.09,{x:x-fa*2,c:.94,l:-.2,f:.2,b:-.3},{h:[.62,-.42],w:-.9,o:[.55,-.5],t:-.5},eOut],[To-Tk,{x:x-fa*2,c:.88,l:-.12},{h:[.4,.1],w:.6,o:[.2,.12],t:-.3}],[To-Tk+.24,{x:x-fa*12,c:.5,l:.22},{h:[.26,.3],w:1.3,o:[.2,.3],t:.3},eIn]],()=>push(D,-fa*70,20,TOP));
        after(To-Tk+.02,()=>spray(D,chest(D)(),fa,10,.8));}};}},
  own:{n:'His own blade',say:'his own weapon turned on him',tier:2,as:'thrust',by:['slash','overhead'],fits:D=>!!D.wp.edge&&!D.wp.off&&D.wp.len>=14&&D.wp.len<=62&&!D.beast,plan(A,D,fa,x){
    const T=runIn(A,x-fa*66),T1=T+.07,T2=T1+.2,T3=T2+.2,Tk=T3+.1,To=Tk+.34,z=D.lane-5,wr=()=>({x:D.p[HAF].x,y:D.p[HAF].y}),L=D.wp.len,da=D.arm,far=clamp((L+8)/da,.5,.98);
    const g=clamp(da*.46+36,50,62);
    return{Tk,Tfree:To+.18,Tend:To+.52,C:chest(D),
      a:[[0,'now','now'],[T,{x:x-fa*70,z,c:.82,l:.1,f:.32,b:-.36},{h:[-.2,.55],w:1.5,o:[.55,-.55],t:-.05},eOut],[T1,{x:x-fa*(g+6),z,c:.86,l:.08,f:.38,b:-.38},{h:[-.25,.6],w:1.6,o:wr,t:-.1},eOut],[T2,{x:x-fa*(g+6),z,c:.84,l:.1,f:.38,b:-.38},{h:[-.25,.6],w:1.6,o:wr,t:-.05}],
        [T3,{x:x-fa*(g+4),z,c:.78,l:.1,f:.42,b:-.42},{h:[-.25,.6],w:1.6,o:wr,t:0}],[Tk,{x:x-fa*(g-4),z,c:.78,l:.28,f:.48,b:-.46},{h:[-.3,.6],w:1.7,o:wr,t:.1},eIn],[To-.05,{x:x-fa*(g-6),z,c:.8,l:.26,f:.46,b:-.44},{h:[-.3,.6],w:1.7,o:wr,t:.1}],
        [To+.09,{x:x-fa*(g+6),z,c:.86,l:.02,f:.36,b:-.38},{h:[-.2,.55],w:1.5,o:[1,-.05],t:.05},eOut],[To+.52,'guard','guard']],
      d:[[0,'now','now'],[T-.03,{c:.9,l:-.12},{h:[-.05,-.8],w:-2.2,o:[.35,-.1],t:-.05},eOut],[T1,{x:x-fa*2,c:.86,l:.06,f:.4},{h:[.55,-.62],w:-1.15,o:[-.1,.2],t:.05},eIn],[T2,{x:x-fa*2,c:.84,l:.02,f:.4},{h:[.5,-.62],w:-1.35,o:[-.05,.1],t:-.05}],
        [T3,{x:x,c:.84,l:-.14},{h:[far,-.05],w:-2.75,o:[.3,-.1],t:-.25}],[Tk,{x:x+fa*2,c:.82,l:-.02},{h:[.34,.36],w:-3.1,o:[.36,.3],t:-.1},eIn],[Tk+.1,{x:x+fa*2,c:.82,l:.05},{h:[.34,.36],w:-3.1,o:[.36,.3],t:.1}]],
      ev:[[T-.02,()=>S.hooks.sound('swoosh',1.2,{A:D})],[T1,()=>{const q=wr();sparks(q,5,'#fff3cf',D.dep);S.hooks.sound('thud',260);S.freeze=Math.max(S.freeze,.06);}],[To,()=>S.hooks.sound('thud',200)]],
      dead(){const c=chest(D)();spray(D,{x:c.x+fa*12,y:c.y},fa,16,1);keepIn(D);const g2=()=>{const it=D._in;if(it&&it.h)return{x:it.h.x,y:it.h.y};const q=chest(D)();return{x:q.x-fa*14,y:q.y};};
        dying(D,To-Tk,[[.1,{x:x+fa*2,c:.8,l:.26},{h:g2,w:1,o:g2,t:.4},eOut],[To-Tk,{x:x+fa*3,c:.76,l:.2},{h:g2,w:1,o:g2,t:-.05}]],()=>push(D,fa*170,-40,TOP));}};}},
  // x5: signature moves
  pass:{n:'Cut in passing',say:'gone by before he falls',tier:3,as:'slash',by:['slash','sweep'],room:96,plan(A,D,fa,x){
    const T=runIn(A,x-fa*70),T1=T+.07,Tp=T1+.15,Tk=Tp+.44,z=D.lane-9;
    return{Tk,Tfree:Tk+.26,Tend:Tk+.62,C:belly(D),endX:x+fa*92,
      a:[[0,'now','now'],[T,{x:x-fa*74,z,c:.68,l:.4,f:.36,b:-.42,th:.2},{h:[-.5,.3],w:2.85,o:[.4,.05],t:-.15},eOut],[T1,{x:x-fa*40,z,c:.68,l:.36,f:.5,b:-.44,th:.2},{...through(A,belly(D),30,.12),o:[-.2,.2],t:-.15},null],
        [Tp,{x:x+fa*88,z,c:.62,l:.36,f:.62,b:-.6,th:.2},{h:[.86,-.1],w:-.18,o:[-.5,.2],t:-.2},eOut],[Tk-.06,{x:x+fa*92,z,c:.62,l:.34,f:.6,b:-.58,th:.5},{h:[.86,-.06],w:-.14,o:[-.5,.24],t:-.18}],
        [Tk+.1,{x:x+fa*92,z,c:.84,l:.04,f:.42,b:-.4,th:.5},{h:[.55,.42],w:.9,o:[-.15,.35],t:.1},eOut],[Tk+.36,{x:x+fa*92,z,c:.86,l:.02,f:.36,b:-.36},{h:[.5,.45],w:.95,o:[-.1,.36],t:.12}],[Tk+.62,'guard','guard']],
      d:[[0,'now','now'],[T,{c:.86,l:.06},{h:[.2,-.55],w:-1.5,o:[.3,-.1]}],[T1+.03,{x,c:.86,l:.1},{h:[.3,-.5],w:-1.3,o:[.3,-.1],t:.05}],[T1+.11,{x:x+fa*3,c:.94,l:-.06},{h:[.45,-.2],w:-.6,o:[.3,.1],t:-.12},eOut],[Tk+.1,{x:x+fa*3,c:.94,l:-.04},{h:[.45,0],w:-.2,o:[.28,.2],t:-.1}]],
      ev:[[T-.02,()=>{A.flair={until:S.t+.3,ghost:true,next:0,from:S.t};}],[T1-.02,()=>S.hooks.sound('swoosh',1.4,{A})],[T1+.03,()=>{const c=belly(D)();streak(c,fa,D.dep);S.freeze=Math.max(S.freeze,.05);}],[Tp,()=>dust(A.p[FTF].x,A.gr(A.p[FTF].x),1,A.dep)]],
      dead(){const c=belly(D)();spray(D,c,-fa,20,1.1);spray(D,c,fa,14,1);
        dying(D,.5,[[.12,{x:x+fa*2,c:.86,l:.3},{h:[.22,.5],w:1,o:[.16,.46],t:.35},eOut],[.36,{x:x+fa*1,c:.48,l:.2,f:.02,b:-.5},{h:[.24,.6],w:1.3,o:[.16,.48],t:.4},eIn],[.5,{x,c:.46,l:.36},{h:[.24,.6],w:1.4,o:[.16,.5],t:.5}]],()=>push(D,-fa*60,10,TOP));}};}},
  over:{n:'Over his shoulder',say:'over the top of him, and back',tier:3,as:'thrust',by:['overhead','thrust'],room:74,plan(A,D,fa,x){
    const T=runIn(A,x-fa*54),T1=T+.1,T2=T1+.17,T3=T2+.18,Tk=T3+.17,To=Tk+.32,z=D.lane+5,H=D.leg+D.body.torso,up=Math.max(44,H-A.leg*.42),sh=()=>({x:D.p[CHE].x,y:D.p[CHE].y-5});
    return{Tk,Tfree:To+.14,Tend:To+.5,C:core(D),endX:x+fa*64,
      a:[[0,'now','now'],[T,{x:x-fa*56,z,c:.66,l:.34,f:.34,b:-.36,th:.3},{h:[.05,.35],w:1.7,o:[.6,-.4],t:-.1},eOut],[T1,{x:x-fa*32,z,c:.84,l:.4,up:up*.55,th:.95},{h:[-.1,.3],w:2,o:sh,t:.05},eOut],[T2,{x:x+fa*2,z,c:.86,l:.3,up,th:.95},{h:[-.1,.1],w:2.4,o:sh,t:.15},sstep],
        [T3,{x:x+fa*58,z,c:.64,l:.32,f:.36,b:-.34,th:.95},{h:[.3,.3],w:2.6,o:[.4,-.1],t:.05},eIn],[T3+.07,{x:x+fa*60,z,c:.62,l:.34,f:.38,b:-.34,th:.5},{h:[.32,.28],w:3,o:[.5,-.1],t:.05}],
        [Tk,{x:x+fa*56,z,c:.62,l:.2,f:.4,b:-.38,th:.5},{h:()=>{const C=core(D)();return{x:C.x+fa*28,y:C.y+6};},w:Math.PI+.2,o:[.6,-.2],t:.1},eIn],[To-.05,{x:x+fa*56,z,c:.63,l:.18,f:.4,b:-.38,th:.5},{h:()=>{const C=core(D)();return{x:C.x+fa*27,y:C.y+6};},w:Math.PI+.2,o:[.6,-.2],t:.12}],
        [To+.09,{x:x+fa*64,z,c:.78,l:.12,f:.38,b:-.36,th:.4},{h:[.35,.3],w:2.9,o:[.4,.05],t:.05},eOut],[To+.26,{x:x+fa*64,z,c:.84,l:.04},{h:[.5,.45],w:.95,o:[.1,.3],t:.05}],[To+.5,'guard','guard']],
      d:[[0,'now','now'],[T,{c:.84,l:.06},{h:[.5,-.1],w:-.4,o:[.3,.1]}],[T1+.03,{x,c:.76,l:.16},{h:[.5,.1],w:.1,o:[.2,.2],t:.2},eOut],[T2,{x,c:.72,l:.2},{h:[.4,.2],w:.2,o:[.2,.2],t:.3}],[T3,{x:x-fa*3,c:.84,l:.02},{h:[.4,-.1],w:-.5,o:[.3,.1],t:-.2}],[Tk+.1,{x:x-fa*3,c:.86,l:.02},{h:[.4,-.1],w:-.5,o:[.3,.1],t:-.1}]],
      ev:[[T1,()=>{S.hooks.sound('vault',1);A.flair={until:S.t+.34,ghost:true,next:0,from:S.t};}],[T3,()=>{dust(A.p[FTF].x,A.gr(A.p[FTF].x),1.1,A.dep);S.hooks.sound('thud',200);}],[Tk-.05,()=>S.hooks.sound('swoosh',1,{A})]],
      dead(){const c=core(D)();spray(D,{x:c.x-fa*14,y:c.y},-fa,20,1.1);
        dying(D,To-Tk+.22,[[.09,{x:x-fa*5,c:.94,l:-.16,f:.2,b:-.3},{h:[.62,-.42],w:-.9,o:[.55,-.5],t:-.5},eOut],[To-Tk,{x:x-fa*4,c:.88,l:-.08},{h:[.4,.1],w:.6,o:[.2,.12],t:-.3}],[To-Tk+.22,{x:x-fa*10,c:.5,l:.24},{h:[.26,.3],w:1.3,o:[.2,.3],t:.3},eIn]],()=>push(D,-fa*70,20,TOP));
        after(To-Tk,()=>spray(D,chest(D)(),fa,10,.8));}};}},
  throw:{n:'Thrown and pinned',say:'over the hip to the floor, and the point after him',fits:D=>D.beast!=='lizard',tier:3,as:'thrust',by:['sweep','overhead'],back:124,plan(A,D,fa,x){
    const T=runIn(A,x-fa*40),T1=T+.1,T2=T1+.17,air=.4,T3=T2+air,T4=T3+.17,Tk=T4+.13,z=D.lane-3,ax=x-fa*30,land=ax-fa*96,col=()=>({x:D.p[CHE].x-fa*2,y:D.p[CHE].y+2});
    const two=()=>{const h=A.p[HAF],t=A.p[TIP],L=Math.hypot(t.x-h.x,t.y-h.y)||1;return{x:h.x-(t.x-h.x)/L*7,y:h.y-(t.y-h.y)/L*7};};
    const heart=()=>{const c=chest(D)();return{x:c.x,y:c.y};};
    return{Tk,Tfree:Tk+.34,Tend:Tk+.74,C:heart,face:-1,endX:ax,
      a:[[0,'now','now'],[T,{x:x-fa*46,z,c:.78,l:.24,f:.34,b:-.36},{h:[-.1,.5],w:1.7,o:[.7,-.1],t:0},eOut],[T1,{x:x-fa*38,z,c:.76,l:.2,f:.36,b:-.36},{h:[-.1,.5],w:1.7,o:col,t:.05},eOut],[T2,{x:ax,z,c:.6,l:.5,f:.4,b:-.34,th:.4},{h:[-.05,.5],w:1.7,o:col,t:.2},sstep],
        [T2+.17,{x:ax,z,c:.84,l:.12,f:.34,b:-.34,th:.4},{h:[-.1,.5],w:1.6,o:col,t:.1},eOut],[T3,{x:ax,z,c:.74,l:.44,f:.36,b:-.34,th:.4},{h:[-.1,.45],w:1.5,o:[.75,.45],t:.15},eIn],
        [T4,{x:ax-fa*12,z,c:.93,l:.04,f:.36,b:-.34,th:.4},{h:[.42,-.74],w:1.5,o:two,t:.25},eOut],[Tk,{x:ax-fa*24,z,c:.58,l:.46,f:.46,b:-.36,th:.4},{...through(A,heart,44,1.45),o:two,t:.1},eIn],[Tk+.24,{x:ax-fa*24,z,c:.58,l:.46,f:.46,b:-.36,th:.4},{...through(A,heart,44,1.45),o:two,t:.1}],
        [Tk+.42,{x:ax-fa*8,z,c:.84,l:.1},{h:[.35,-.1],w:1.2,o:[.1,.1],t:.1},eOut],[Tk+.74,'guard','guard']],
      d:[[0,'now','now'],[T1,{c:.84,l:.04},{h:[.4,.1],w:-.2,o:[.3,.1]}],[T2,{x:x-fa*10,c:.8,l:.4,th:.6},{h:[.5,.5],w:.8,o:[.6,.2],t:.3}],[T2+.1,{x:x-fa*12,c:.8,l:.5,th:.9},{h:[.5,.5],w:.8,o:[.6,.2],t:.3}]],
      ev:[[T1,()=>S.hooks.sound('thud',140)],[T2,()=>{const r=S.game.ex&&S.game.ex.rate||1;D._thrown=true;startCarry(A,D,{x:land,how:'over'},air*r);D.carry.spin*=-1.3;D.carry.apex.x=ax-fa*2;D.carry.apex.y-=16;S.hooks.sound('swoosh',1.4,{A});}],[T2+.13,()=>{A.facing=-fa;}],
        [T3,()=>{D.carry=null;for(const q of D.p){q.px=q.x-(q.x-q.px)*.25;q.py=q.y-(q.y-q.py)*.2;}const gx=D.p[PEL].x,g=D.gr(gx);dust(gx,g,1.6,D.dep);ring(gx,D.dep,80,'#ffd9a8');S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.07);S.hooks.sound('thud',440);}],[Tk-.06,()=>S.hooks.sound('swoosh',1,{A})]],
      dead(){lay(D);const c=heart();if(gore()){bleed(c,-fa,14,D.dep,.8);bleed(c,fa,10,D.dep,.8);}for(const i of [HEAD,HAF,HAB,KNF,KNB]){D.p[i].py+=150*DT;}after(.26,()=>spray(D,heart(),fa,8,.6));}};}},
  // a man already on the floor, from x2 on
  down:{n:'Held down',say:'a hand to hold him, and the point',tier:1,down:true,as:'thrust',by:['thrust','overhead','slash','sweep'],plan(A,D,fa){
    const x=D.p[CHE].x,T=runIn(A,x-fa*52),T1=T+.15,T2=T1+.16,Tk=T2+.12,To=Tk+.26,z=D.dep-3,on=()=>{const c=core(D)();return{x:c.x-fa*3,y:c.y-D.body.torsoW*.6-3};};
    const two=()=>{const h=A.p[HAF],t=A.p[TIP],L=Math.hypot(t.x-h.x,t.y-h.y)||1;return{x:h.x-(t.x-h.x)/L*7,y:h.y-(t.y-h.y)/L*7};};
    return{Tk,Tfree:To+.18,Tend:To+.5,C:chest(D),
      a:[[0,'now','now'],[T,{x:x-fa*50,z,c:.84,l:.14,f:.3,b:-.3},{h:[.1,-.2],w:1.1,o:[.3,.1],t:.1},eOut],[T1,{x:x-fa*40,z,c:.93,l:.02,b:-.16,th:.95,kick:on},{h:[.3,-.5],w:1.4,o:two,t:.25},eOut],[T2,{x:x-fa*40,z,c:.95,l:-.06,b:-.16,th:.95,kick:on},{h:[.3,-.86],w:1.5,o:two,t:.35},eOut],
        [Tk,{x:x-fa*36,z,c:.78,l:.46,b:-.2,th:.95,kick:on},{...through(A,chest(D),46,1.42),o:two,t:.2},eIn],[To-.04,{x:x-fa*36,z,c:.78,l:.46,b:-.2,th:.95,kick:on},{...through(A,chest(D),46,1.42),o:two,t:.2}],
        [To+.12,{x:x-fa*42,z,c:.9,l:.06,b:-.2,th:.95,kick:on,kw:.7},{h:[.4,-.2],w:1,o:[.05,.1],t:.1},eOut],[To+.5,'guard','guard']],
      d:[[0,'now','now'],[Tk,'now','now']],
      ev:[[T1-.02,()=>{S.hooks.sound('thud',240);const c=chest(D)();dust(c.x,D.gr(c.x),.6,D.dep);for(const i of [CHE,PEL])D.p[i].py-=60*DT;for(const i of [KNF,KNB,HEAD])D.p[i].py+=90*DT;}],[Tk-.05,()=>S.hooks.sound('swoosh',1,{A})]],
      dead(){lay(D);const c=chest(D)();if(gore()){bleed(c,-fa,14,D.dep,.8);bleed(c,fa,10,D.dep,.8);}for(const i of [HEAD,HAF,HAB,KNF,KNB])D.p[i].py+=170*DT;after(.24,()=>spray(D,chest(D)(),fa,8,.6));}};}},
  haul:{n:'Hauled up',say:'up off the floor to meet it',fits:D=>D.beast!=='lizard',tier:2,down:true,as:'thrust',by:['thrust','sweep','slash'],plan(A,D,fa){
    const x=D.p[CHE].x,px=D.p[PEL].x,s=Math.sign((x-px)*-fa)||1,T=runIn(A,x-fa*56),T1=T+.13,T2=T1+.3,Tk=T2+.2,To=Tk+.3,z=D.dep+4,col=()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y});
    return{Tk,Tfree:To+.16,Tend:To+.5,C:core(D),
      a:[[0,'now','now'],[T,{x:x-fa*56,z,c:.7,l:.3,f:.32,b:-.34},{h:[-.2,.4],w:1.4,o:[.6,.3],t:.15},eOut],[T1,{x:x-fa*46,z,c:.5,l:.62,f:.36,b:-.36,th:.5},{h:[-.3,.3],w:1.2,o:col,t:.1},eOut],[T1+.04,{x:x-fa*46,z,c:.5,l:.6,f:.36,b:-.36,th:.5},{h:[-.3,.3],w:1.1,o:col,t:.1}],
        [T2,{x:x-fa*60,z,c:.84,l:.04,f:.3,b:-.36},{h:[-.42,.3],w:.35,o:col,t:.2},sstep],[Tk-.1,{x:x-fa*62,z,c:.82,l:.02,f:.3,b:-.38},{h:[-.48,.28],w:.3,o:col,t:.22}],[Tk,{x:x-fa*56,z,c:.7,l:.24,f:.44,b:-.44},{...through(A,core(D),30,.24),o:col,t:.2},eIn],
        [To-.03,{x:x-fa*55,z,c:.72,l:.22,f:.42,b:-.42},{...through(A,core(D),28,.24),o:col,t:.25}],[To+.1,{x:x-fa*62,z,c:.84,l:-.04,f:.34,b:-.38},{h:[-.2,.2],w:.2,o:[.8,.2],t:.1},eOut],[To+.26,{x:x-fa*62,z,c:.86,l:.02},{h:[.5,.45],w:.95,o:[.1,.3],t:.05}],[To+.5,'guard','guard']],
      d:[[0,{x:px,c:.2,l:1.25*s,f:.3,b:-.3,th:.95},{h:[.3,.4],w:1,o:[.2,.4],t:0}],[T1+.02,{x:px,c:.2,l:1.25*s,f:.3,b:-.3,th:.95},{h:[.3,.4],w:1,o:[.2,.4],t:0}],[T2,{x,c:.54,l:-.02,f:.02,b:-.5,th:.14},{h:[.22,.5],w:.35,o:[.6,.02],t:-.3},sstep],[Tk+.1,{x,c:.54,l:-.04,f:.02,b:-.5,th:.14},{h:[.22,.5],w:.35,o:[.6,.02],t:-.35}]],
      ev:[[T1,()=>{D.downed=false;D.knockUntil=0;D.wasDown=false;D.motor=.75;D._fold=S.t+.95;D.station=clampSt(D,x);D.facing=-fa;S.hooks.sound('thud',150);}],[T1+.1,()=>{D.motor=1;}],[Tk-.05,()=>S.hooks.sound('swoosh',.9,{A})]],
      dead(){const c=core(D)();spray(D,{x:c.x+fa*14,y:c.y},fa,18,1);
        dying(D,To-Tk+.02,[[.09,{x,c:.54,l:.2,f:.02,b:-.5,th:.95},{h:[.5,.12],w:1.1,o:[.55,.06],t:.35},eOut],[To-Tk+.02,{x,c:.52,l:.12,f:.02,b:-.5,th:.95},{h:[.3,.4],w:1.2,o:[.3,.3],t:-.2}]],()=>push(D,fa*150,-20,TOP));}};}},
  glance:{n:'Without a look back',say:'the point behind him, his eyes on the next',tier:3,down:true,as:'thrust',by:['slash','overhead','thrust'],room:58,plan(A,D,fa){
    const x=D.p[CHE].x,T=clamp(.12+Math.abs(x+fa*30-A.station)/520,.24,.5),T1=T+.12,Tk=T1+.12,To=Tk+.3,z=D.dep-10,ho=()=>{const c=chest(D)();return{x:c.x+fa*19,y:c.y-42};};
    return{Tk,Tfree:To+.12,Tend:To+.46,C:chest(D),endX:x+fa*52,
      a:[[0,'now','now'],[T,{x:x+fa*36,z,c:.9,l:.06,f:.3,b:-.3,th:.22},{h:[.25,.1],w:1.5,o:[.1,.4],t:.05},sstep],[T1,{x:x+fa*46,z,c:.93,l:.02,f:.28,b:-.3},{h:[-.05,-.12],w:2,o:[.12,.42],t:0},eOut],[Tk,{x:x+fa*46,z,c:.74,l:.08,f:.34,b:-.34},{h:ho,w:1.99,o:[.3,.3],t:-.05},eIn],
        [To-.03,{x:x+fa*46,z,c:.75,l:.06,f:.34,b:-.34},{h:ho,w:1.99,o:[.3,.3],t:-.05}],[To+.12,{x:x+fa*52,z,c:.9,l:.02,f:.28,b:-.3},{h:[.35,.2],w:1.5,o:[.1,.4],t:0},eOut],[To+.46,'guard','guard']],
      d:[[0,'now','now'],[Tk,'now','now']],
      ev:[[Tk-.05,()=>S.hooks.sound('swoosh',1,{A})]],
      dead(){lay(D);const c=chest(D)();if(gore()){bleed(c,-fa,16,D.dep,.9);bleed(c,fa,8,D.dep,.7);}for(const i of [HEAD,HAF,HAB,KNF,KNB])D.p[i].py+=170*DT;after(.28,()=>spray(D,chest(D)(),-fa,8,.6));}};}},
  // the wall behind him
  wall:{n:'Nailed to the wall',say:'through him and into the wall',ctx:'wall',as:'thrust',by:['thrust','overhead'],fits:(D,A,fa)=>D.beast!=='lizard'&&!!wallAt(D,fa,200),plan(A,D,fa,x){
    const o=wallAt(D,fa,200),xw=o.x-fa*19,d=Math.max(0,(xw-x)*fa),T=runIn(A,x-fa*78),T1=T+.11,Tk=T1+.1+d/560,To=Tk+.46,z=D.lane+5,sh=()=>({x:D.p[CHE].x-fa*3,y:D.p[CHE].y-2});
    return{Tk,Tfree:To+.2,Tend:To+.52,C:chest(D),endX:xw-fa*72,
      a:[[0,'now','now'],[T,{x:x-fa*80,z,c:.76,l:.04,f:.34,b:-.36,th:.2},{h:[-.35,.12],w:-.02,o:[.5,-.05],t:0},eOut],[T1,{x:x-fa*70,z,c:.72,l:.32,f:.5,b:-.46,th:.2},{...through(A,core(D),30,-.05),o:sh,t:.1},eIn],
        [Tk-.02,{x:xw-fa*68,z,c:.72,l:.36,f:.42,b:-.5,th:.24},{...through(A,core(D),30,-.05),o:sh,t:.12},null],[Tk+.14,{x:xw-fa*64,z,c:.74,l:.3,f:.42,b:-.48},{...through(A,core(D),28,-.05),o:sh,t:.18},eOut],[To-.04,{x:xw-fa*64,z,c:.78,l:.26,f:.4,b:-.46},{...through(A,core(D),28,-.05),o:sh,t:.2}],
        [To+.1,{x:xw-fa*70,z,c:.86,l:-.1,f:.34,b:-.38},{h:[-.18,.05],w:-.05,o:[.9,-.1],t:.05},eOut],[To+.28,{x:xw-fa*72,z,c:.86,l:0},{h:[.45,.5],w:.85,o:[.1,.25],t:.1}],[To+.52,'guard','guard']],
      d:[[0,'now','now'],[T1,'guard','guard'],[T1+.07,{x:x+fa*4,c:.84,l:.24,th:.2},{h:[.2,.6],w:1.1,o:()=>({x:A.p[HAF].x+fa*10,y:A.p[HAF].y}),t:.3},eOut],[Tk-.02,{x:xw-fa*2,c:.84,l:-.08,f:.36,b:-.1,th:.2},{h:[.1,.7],w:1.4,o:()=>({x:A.p[HAF].x+fa*10,y:A.p[HAF].y}),t:-.1},null],[Tk+.1,{x:xw,c:.86,l:-.12},{h:[.1,.72],w:1.45,o:[.3,.2],t:-.3}]],
      ev:[[T1-.05,()=>S.hooks.sound('swoosh',1,{A})],[T1,()=>{const c=core(D)();spray(D,{x:c.x+fa*12,y:c.y},fa,12,.9);wet(A,D);S.freeze=Math.max(S.freeze,.05);}],[Tk-.015,()=>wallHit(o,D.p[CHE].y,true)]],
      dead(){const c=core(D)();spray(D,{x:o.x-fa*3,y:c.y-4},-fa,16,.8);
        dying(D,To-Tk+.34,[[.08,{x:xw,c:.93,l:-.1,f:.3,b:-.04,th:.95},{h:[.2,.62],w:1.3,o:[.44,-.3],t:-.4},eOut],[To-Tk,{x:xw,c:.88,l:-.02,f:.3,b:-.04,th:.95},{h:[.12,.75],w:1.2,o:[.16,.6],t:.45}],[To-Tk+.34,{x:xw-fa*2,c:.3,l:-.04,f:.62,b:.4,th:.95},{h:[.1,.7],w:1.3,o:[.14,.6],t:.5},eIn]],()=>push(D,-fa*10,0,TOP));
        after(To-Tk,()=>spray(D,core(D)(),-fa,10,.8));}};}},
  smash:{n:'Into the wall',say:'his head to the wall, then the cut',ctx:'wall',as:'slash',by:['slash','sweep'],fits:(D,A,fa)=>D.beast!=='lizard'&&!!wallAt(D,fa,150),plan(A,D,fa,x){
    const o=wallAt(D,fa,150),xw=o.x-fa*30,d=Math.max(0,(xw-x)*fa),T=runIn(A,x-fa*56),T1=T+.09,T2=T1+.12+d/560,T3=T2+.24,Tk=T3+.11,z=D.lane-4,face=()=>({x:D.p[HEAD].x-fa*7,y:D.p[HEAD].y+1});
    return{Tk,Tfree:Tk+.24,Tend:Tk+.6,C:neck(D),endX:xw-fa*60,
      a:[[0,'now','now'],[T,{x:x-fa*58,z,c:.8,l:.14,f:.34,b:-.36,th:.2},{h:[-.3,.4],w:2,o:[.3,-.4],t:0},eOut],[T1,{x:x-fa*48,z,c:.82,l:.22,f:.42,b:-.4,th:.2},{h:[-.35,.42],w:2.1,o:face,t:.05},eOut],[T2,{x:xw-fa*46,z,c:.76,l:.42,f:.5,b:-.46,th:.24},{h:[-.4,.4],w:2.2,o:face,t:.1},eIn],
        [T2+.08,{x:xw-fa*46,z,c:.78,l:.38,f:.48,b:-.44},{h:[-.4,.35],w:2.2,o:face,t:.1}],[T3,{x:xw-fa*62,z,c:.84,l:.02,f:.4,b:-.4},{h:[-.2,-.42],w:-2.7,o:[.75,-.2],t:0},eOut],[Tk,{x:xw-fa*56,z,c:.8,l:.18,f:.46,b:-.42},{...through(A,neck(D),42,-.1),o:[-.1,.2],t:.05},eIn],
        [Tk+.12,{x:xw-fa*56,z,c:.76,l:.24,f:.46,b:-.42},{h:[.3,.3],w:1.1,o:[-.25,.2],t:.08},eOut],[Tk+.3,{x:xw-fa*58,z,c:.8,l:.14},{h:[.3,.42],w:1.1,o:[-.1,.25],t:.1}],[Tk+.6,'guard','guard']],
      d:[[0,'now','now'],[T1,{x,c:.86,l:-.06,th:.2},{h:[.4,.4],w:.6,o:[.4,-.2],t:-.1}],[T2,{x:xw,c:.84,l:-.3,f:.44,b:-.12,th:.24},{h:[.2,.55],w:1.1,o:[.5,-.4],t:-.4},eIn],[T2+.06,{x:xw,c:.82,l:-.2,f:.4,b:-.1},{h:[.35,.3],w:.6,o:[.3,.4],t:-.1}],[T3,{x:xw,c:.72,l:-.08,f:.4,b:-.08},{h:[.2,.7],w:1.2,o:[.2,.6],t:.3}],[Tk+.1,{x:xw,c:.7,l:-.08,f:.4,b:-.08},{h:[.2,.7],w:1.2,o:[.2,.6],t:.25}]],
      ev:[[T1,()=>S.hooks.sound('thud',160)],[T2-.01,()=>{const h=D.p[HEAD];wallHit({x:o.x-fa*2,w:o.w},h.y,false);spray(D,h,-fa,6,.6);}],[Tk-.05,()=>S.hooks.sound('swoosh',1.3,{A})]],
      dead(){const c=neck(D)();spray(D,c,-fa,18,1);if(gore())D.fountain={t0:S.t,until:S.t+.7,from:'neck',ang:Math.atan2(-.5,-fa),spread:.5};
        dying(D,.52,[[.1,{x:xw,c:.7,l:-.1,f:.4,b:-.06,th:.95},{h:[.14,-.06],w:1.2,o:[.14,-.04],t:-.4},eOut],[.48,{x:xw-fa*2,c:.3,l:0,f:.62,b:.42,th:.95},{h:[.12,.6],w:1.3,o:[.14,.5],t:.5},eIn]],()=>push(D,-fa*8,0,TOP));}};}},
  // the table (or anything with a flat top) behind him
  table:{n:'Laid on the table',say:'on his back on the table, and the point down',ctx:'table',as:'thrust',by:['overhead','thrust'],fits:(D,A,fa)=>D.beast!=='lizard'&&!!slabAt(D,fa,170),plan(A,D,fa,x){
    const o=slabAt(D,fa,170),xe=o.e-fa*7,d=Math.max(0,(xe-x)*fa),T=runIn(A,x-fa*50),T1=T+.1,T2=T1+.16+d/540,T3=T2+.24,Tk=T3+.12,To=Tk+.34,z=D.lane-3,cy=clamp((o.h()+D.body.torsoW*.4)/D.leg,.5,.98),hd=()=>({x:lerp(D.p[CHE].x,D.p[HEAD].x,.3)-fa*4,y:D.p[CHE].y-7});
    return{Tk,Tfree:To+.18,Tend:To+.5,C:chest(D),endX:xe-fa*52,
      a:[[0,'now','now'],[T,{x:x-fa*54,z,c:.8,l:.16,f:.34,b:-.36,th:.2},{h:[-.2,.45],w:1.7,o:[.65,-.1],t:0},eOut],[T1,{x:x-fa*44,z,c:.82,l:.2,f:.42,b:-.4,th:.2},{h:[-.25,.45],w:1.8,o:hd,t:.05},eOut],[T2,{x:xe-fa*28,z,c:.78,l:.5,f:.42,b:-.46,th:.24},{h:[-.25,.4],w:1.8,o:hd,t:.15},eIn],
        [T3,{x:xe-fa*24,z,c:.95,l:.2,f:.36,b:-.42},{h:[.42,-.82],w:1.35,o:hd,t:.3},eOut],[Tk,{x:xe-fa*18,z,c:.86,l:.5,f:.36,b:-.44},{...through(A,chest(D),42,1.32),o:hd,t:.2},eIn],[To-.04,{x:xe-fa*18,z,c:.86,l:.5,f:.36,b:-.44},{...through(A,chest(D),41,1.32),o:hd,t:.22}],
        [To+.12,{x:xe-fa*40,z,c:.9,l:.04,f:.34,b:-.38},{h:[.35,-.1],w:.9,o:[.4,.1],t:.05},eOut],[To+.5,'guard','guard']],
      d:[[0,'now','now'],[T1,{x,c:.86,l:0,th:.2},{h:[.4,.1],w:-.2,o:[.3,.1]}],[T1+.08,{x:x+fa*3,c:.86,l:-.14,th:.2},{h:[.5,.1],w:.2,o:()=>({x:A.p[HAB].x,y:A.p[HAB].y+3}),t:-.2},eOut],[T2,{x:xe,c:cy,up:3,l:-1.2,f:.5,b:.24,th:.4},{h:[.3,-.6],w:-2.4,o:[.5,-.3],t:-.2},eIn],[T3,{x:xe,c:cy,up:3,l:-1.28,f:.5,b:.24,th:.6},{h:[.2,-.7],w:-2.7,o:()=>({x:A.p[HAB].x,y:A.p[HAB].y+3}),t:.1}],[Tk+.1,{x:xe,c:cy,up:3,l:-1.3,f:.5,b:.24,th:.6},{h:[.2,-.7],w:-2.7,o:[.4,-.3],t:.1}]],
      ev:[[T1,()=>S.hooks.sound('thud',150)],[T2-.01,()=>{const c=D.p[CHE];dust(c.x,c.y+6,1,D.dep);S.shake=Math.max(S.shake,7);S.freeze=Math.max(S.freeze,.05);S.hooks.sound('thud',430);D.station=xe+fa*40;if(o.t)for(const q of S.table.props||[])q.py+=(120+Math.abs(q.x*7%60))*DT;}],[Tk-.05,()=>S.hooks.sound('swoosh',1,{A})],[Tk+.005,()=>S.hooks.sound('thud',260)]],
      dead(){const c=chest(D)();if(gore()){bleed(c,-fa,14,D.dep,.8);bleed(c,fa,14,D.dep,.8);}
        dying(D,To-Tk+.06,[[.08,{x:xe,c:cy+.03,up:3,l:-1.18,f:.56,b:.3,th:.95},{h:[.6,-.5],w:-1.2,o:[.55,-.55],t:.4},eOut],[To-Tk,{x:xe,c:cy,up:3,l:-1.36,f:.5,b:.24,th:.95},{h:[.1,-.8],w:-2.2,o:[.1,-.7],t:-.1}]],()=>push(D,0,0,TOP));}};}},
  edge:{n:'Face down on the table',say:'his face to the table, and the point down',ctx:'table',as:'thrust',by:['sweep','slash'],fits:(D,A,fa)=>D.beast!=='lizard'&&!!slabAt(D,fa,150),plan(A,D,fa,x){
    const o=slabAt(D,fa,150),xe=o.e-fa*16,d=Math.max(0,(xe-x)*fa),T=runIn(A,x-fa*46),T1=T+.1,T2=T1+.26+d/560,T3=T2+.2,Tk=T3+.12,To=Tk+.32,z=D.lane-3,cy=clamp((o.h()+D.body.torsoW*.4+4)/D.leg,.5,.98),nk=()=>({x:lerp(D.p[CHE].x,D.p[HEAD].x,.55)-fa*2,y:lerp(D.p[CHE].y,D.p[HEAD].y,.55)-5});
    return{Tk,Tfree:To+.18,Tend:To+.5,C:chest(D),endX:xe-fa*54,face:0,
      a:[[0,'now','now'],[T,{x:x-fa*52,z,c:.8,l:.14,f:.34,b:-.36,th:.2},{h:[-.2,.45],w:1.7,o:[.7,-.15],t:0},eOut],[T1,{x:x-fa*42,z,c:.82,l:.12,f:.4,b:-.4,th:.2},{h:[-.25,.45],w:1.8,o:nk,t:.05},eOut],[T2-.12,{x:lerp(x,xe,.6)-fa*40,z,c:.86,l:.06,f:.36,b:-.4,th:.24},{h:[-.3,.4],w:1.9,o:nk,t:.05}],[T2,{x:xe-fa*22,z,c:.76,l:.56,f:.42,b:-.46,th:.24},{h:[-.3,.35],w:1.9,o:nk,t:.15},eIn],
        [T3,{x:xe-fa*20,z,c:.95,l:.22,f:.36,b:-.42},{h:[.42,-.84],w:1.4,o:nk,t:.3},eOut],[Tk,{x:xe-fa*14,z,c:.86,l:.5,f:.36,b:-.44},{...through(A,chest(D),42,1.38),o:nk,t:.2},eIn],[To-.04,{x:xe-fa*14,z,c:.86,l:.5,f:.36,b:-.44},{...through(A,chest(D),41,1.38),o:nk,t:.22}],
        [To+.12,{x:xe-fa*40,z,c:.9,l:.04,f:.34,b:-.38},{h:[.35,-.1],w:.9,o:[.4,.1],t:.05},eOut],[To+.5,'guard','guard']],
      d:[[0,'now','now'],[T1,{x,c:.86,l:.04,th:.2},{h:[.4,.1],w:-.2,o:[.3,.1]}],[T2-.12,{x:lerp(x,xe,.6),c:.86,l:.1,th:.24},{h:[.35,.2],w:.2,o:[.4,0],t:.1}],[T2,{x:xe,c:cy,up:3,l:1.4,f:-.1,b:-.46,th:.5},{h:[.55,-.35],w:-.5,o:[.6,-.2],t:.1},eIn],[T3,{x:xe,c:cy,up:3,l:1.44,f:-.1,b:-.46,th:.6},{h:[.6,-.3],w:-.3,o:[.6,-.3],t:-.3}],[Tk+.1,{x:xe,c:cy,up:3,l:1.44,f:-.1,b:-.46,th:.6},{h:[.6,-.3],w:-.3,o:[.6,-.3],t:-.2}]],
      ev:[[T1+.02,()=>{D.facing=fa;S.hooks.sound('thud',130);}],[T2-.01,()=>{const h=D.p[HEAD];dust(h.x,h.y+8,1,D.dep);spray(D,h,fa,5,.5);S.shake=Math.max(S.shake,7);S.freeze=Math.max(S.freeze,.05);S.hooks.sound('thud',430);D.station=xe+fa*40;if(o.t)for(const q of S.table.props||[])q.py+=(120+Math.abs(q.x*7%60))*DT;}],[Tk-.05,()=>S.hooks.sound('swoosh',1,{A})],[Tk+.005,()=>S.hooks.sound('thud',260)]],
      dead(){const c=chest(D)();if(gore()){bleed(c,-fa,14,D.dep,.8);bleed(c,fa,14,D.dep,.8);}
        dying(D,To-Tk+.06,[[.07,{x:xe,c:cy+.02,up:3,l:1.3,f:-.1,b:-.46,th:.95},{h:[.7,-.6],w:-.8,o:[.7,-.55],t:-.5},eOut],[To-Tk,{x:xe,c:cy,up:3,l:1.46,f:-.1,b:-.46,th:.95},{h:[.5,.1],w:.6,o:[.5,.2],t:.1}]],()=>push(D,0,0,TOP));}};}},
  // his back
  throat:{n:'Before he could turn',say:'a hand on him from behind, and one cut',ctx:'back',back2:true,as:'slash',by:['slash','sweep'],plan(A,D,fa,x){
    const T=runIn(A,x-fa*30),T1=T+.1,T2=T1+.2,Tk=T2+.14,To=Tk+.3,z=D.lane-4,brow=()=>({x:D.p[HEAD].x+fa*7,y:D.p[HEAD].y-3}),nk=neck(D);
    return{Tk,Tfree:To+.16,Tend:To+.5,C:neck(D),endX:x-fa*50,
      a:[[0,'now','now'],[T,{x:x-fa*46,z,c:.76,l:.24,f:.34,b:-.36,th:.2},{h:[-.1,-.1],w:-.5,o:[.7,-.4],t:.05},eOut],[T1,{x:x-fa*36,z,c:.86,l:.1,f:.36,b:-.34,th:.2},{...through(A,nk,8,-.1),o:brow,t:0},eOut],[T2,{x:x-fa*36,z,c:.9,l:-.02,f:.36,b:-.34},{...through(A,nk,6,-.16),o:brow,t:-.05}],
        [Tk,{x:x-fa*37,z,c:.9,l:-.06,f:.36,b:-.36},{...through(A,nk,26,-.14),o:brow,t:0},eIn],[Tk+.1,{x:x-fa*40,z,c:.88,l:-.1,f:.36,b:-.36},{...through(A,nk,50,-.05),o:brow,t:.05},eOut],[To,{x:x-fa*42,z,c:.86,l:-.02,f:.34,b:-.36},{h:[-.2,.35],w:.5,o:()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y}),t:.1}],[To+.16,{x:x-fa*50,z,c:.86,l:.02},{h:[.3,.5],w:.95,o:[.3,.2],t:.1}],[To+.5,'guard','guard']],
      d:[[0,'now','now'],[T1,{x,c:.88,l:-.06},{h:[.5,.1],w:-.2,o:[.3,.1],t:-.2}],[T2,{x:x-fa*2,c:.9,l:-.22,f:.3,b:-.3},{h:[.4,.3],w:.5,o:()=>({x:A.p[HAB].x+fa*2,y:A.p[HAB].y+6}),t:-.5},eOut],[Tk+.1,{x:x-fa*2,c:.9,l:-.24,f:.3,b:-.3},{h:[.35,.4],w:.8,o:()=>({x:A.p[HAB].x+fa*2,y:A.p[HAB].y+6}),t:-.55}]],
      ev:[[T1,()=>S.hooks.sound('thud',110)],[Tk-.1,()=>S.hooks.sound('swoosh',.7,{A})]],
      dead(){const c=neck(D)();spray(D,c,fa,22,1);if(gore())D.fountain={t0:S.t,until:S.t+.9,from:'neck',ang:Math.atan2(-.35,fa),spread:.45};
        dying(D,To-Tk+.3,[[.1,{x:x-fa*2,c:.9,l:-.2,f:.3,b:-.3},{h:[.2,-.1],w:.6,o:[.16,-.14],t:-.5},eOut],[To-Tk,{x:x-fa*2,c:.84,l:-.08},{h:[.14,-.12],w:.9,o:[.14,-.12],t:-.1}],[To-Tk+.28,{x:x+fa*8,c:.48,l:.22,f:.02,b:-.5},{h:[.18,.1],w:1.2,o:[.16,.05],t:.4},eIn]],()=>push(D,fa*60,20,TOP));}};}},
  spine:{n:'Dropped from behind',say:'his leg taken from behind, then the point down',ctx:'back',back2:true,as:'overhead',by:['overhead','thrust'],fits:D=>D.beast!=='lizard',plan(A,D,fa,x){
    const T=runIn(A,x-fa*62),T1=T+.13,T2=T1+.3,Tk=T2+.13,To=Tk+.32,z=D.lane-3,ham=()=>mix(D.p[KNF],D.p[KNB],.5),two=grip(A),nk=()=>{const n=neck(D)();return{x:n.x-fa*2,y:n.y+8};};
    return{Tk,Tfree:To+.2,Tend:To+.52,C:nk,endX:x-fa*52,
      a:[[0,'now','now'],[T,{x:x-fa*62,z,c:.86,l:-.02,b:-.2,th:.95,kick:[.2,.35]},{h:[.05,-.3],w:-1.3,o:[.2,.1],t:0},eOut],[T1,{x:x-fa*56,z,c:.88,l:-.16,b:-.2,th:.95,kick:ham},{h:[.05,-.35],w:-1.4,o:[-.2,.1],t:0},eIn],[T1+.12,{x:x-fa*52,z,c:.88,l:.02,b:-.24,th:.95,kick:[.4,.7],kw:.6},{h:[.15,-.6],w:-.6,o:[.3,-.3],t:.1}],
        [T2,{x:x-fa*46,z,c:.97,l:.06,f:.26,b:-.32,th:.3},{h:[.52,-.86],w:1.45,o:two,t:.3},eOut],[Tk,{x:x-fa*44,z,c:.82,l:.34,f:.26,b:-.34},{...through(A,nk,30,1.5),o:two,t:.2},eIn],[To-.04,{x:x-fa*44,z,c:.82,l:.34,f:.26,b:-.34},{...through(A,nk,29,1.5),o:two,t:.22}],
        [To+.12,{x:x-fa*50,z,c:.92,l:-.02,f:.3,b:-.36},{h:[.4,-.5],w:.6,o:[.3,.1],t:.1},eOut],[To+.3,{x:x-fa*52,z,c:.86,l:.02},{h:[.45,.45],w:.95,o:[.1,.3],t:.05}],[To+.52,'guard','guard']],
      d:[[0,'now','now'],[T1,'guard','guard'],[T1+.07,{x:x+fa*2,c:.7,l:-.12,f:.2,b:-.3,th:.1},{h:[.5,-.3],w:-.5,o:[.4,-.4],t:-.3},eOut],[T1+.24,{x:x+fa*2,c:.47,l:.06,f:.02,b:-.5,th:.1},{h:[.3,.5],w:.5,o:[.3,.5],t:.1},eIn],[Tk+.1,{x:x+fa*2,c:.46,l:.02,f:.02,b:-.5,th:.1},{h:[.26,.55],w:.5,o:[.26,.6],t:-.1}]],
      ev:[[T1,()=>{const c=ham();dust(c.x,c.y,.6,D.dep);S.hooks.sound('thud',280);S.freeze=Math.max(S.freeze,.05);S.shake=Math.max(S.shake,4);}],[T1+.22,()=>{const q=D.p[KNF];dust(q.x,D.gr(q.x),.8,D.dep);S.hooks.sound('thud',220);}],[Tk-.05,()=>S.hooks.sound('swoosh',1.1,{A})]],
      dead(){const c=nk();spray(D,c,fa,16,.9);if(gore())D.fountain={t0:S.t,until:S.t+.5,from:'neck',ang:Math.atan2(-1,fa*.2),spread:.4};
        dying(D,To-Tk+.05,[[.08,{x:x+fa*2,c:.45,l:-.06,f:.02,b:-.5},{h:[.55,-.1],w:.2,o:[.5,-.1],t:-.5},eOut],[To-Tk,{x:x+fa*2,c:.45,l:.08,f:.02,b:-.5},{h:[.3,.55],w:.6,o:[.26,.6],t:.3}]],()=>push(D,fa*90,0,TOP));}};}},
  // his stance: Unbound, with the chain out
  reel:{n:'Reeled in',say:'the chain round him, pulled on to the point',ctx:'unbound',as:'thrust',by:['slash','thrust','sweep'],lash:true,plan(A,D,fa,x){
    const ax=A.station,gap=Math.abs(x-ax),z=D.lane+4,Ta=.24,Tb=.38,Ty=Tb+.14,Tr=Ty+.3,Tk=Tr+.1,To=Tk+.34,nk=neck(D),xe=ax+fa*96,
      aim=()=>{const c=A.p[CHE],n=nk();return Math.atan2(n.y-c.y,fa*(n.x-c.x));},out=k=>()=>{const c=A.p[CHE],t=aim();return{x:c.x+fa*Math.cos(t)*A.arm*k,y:c.y+Math.sin(t)*A.arm*k};},line=()=>{const h=A.p[HAF],n=nk();return Math.atan2(n.y-h.y,fa*(n.x-h.x));};
    return{Tk,Tfree:To+.16,Tend:To+.52,C:chest(D),endX:ax,rigid:Tr-.03,lash:{a:Ta,b:Tb,c:Ty,d:Tr-.02,L:Math.max(A.wp.len+10,gap-A.arm*.86)},
      a:[[0,'now','now'],[Ta-.04,{x:ax-fa*4,z,c:.82,l:-.1,f:.32,b:-.36},{h:[-.24,-.5],w:-2.7,o:[.4,0],t:-.05},eOut],[Tb,{x:ax+fa*6,z,c:.78,l:.24,f:.48,b:-.4},{h:out(.92),w:line,o:[-.2,.2],t:.05},eIn],[Ty,{x:ax+fa*4,z,c:.78,l:.18,f:.48,b:-.4},{h:out(.9),w:line,o:[.3,.05],t:.05}],
        [Ty+.17,{x:ax-fa*10,z,c:.72,l:-.26,f:.42,b:-.44},{h:out(.36),w:line,o:out(.62),t:.05},eOut],[Tr,{x:ax-fa*8,z,c:.76,l:-.04,f:.4,b:-.42},{h:[-.3,.14],w:0,o:[.5,-.05],t:.05}],[Tk,{x:ax+fa*8,z,c:.74,l:.26,f:.48,b:-.46},{...through(A,chest(D),28,-.04),o:()=>({x:D.p[CHE].x-fa*3,y:D.p[CHE].y-3}),t:.1},eIn],
        [To-.04,{x:ax+fa*8,z,c:.78,l:.2,f:.44,b:-.44},{...through(A,chest(D),26,-.05),o:()=>({x:D.p[CHE].x-fa*3,y:D.p[CHE].y-3}),t:.12}],[To+.12,{x:ax-fa*4,z,c:.86,l:-.06,f:.36,b:-.4},{h:[-.1,.1],w:-.1,o:[.95,-.05],t:.05},eOut],[To+.28,{x:ax,z,c:.86,l:0},{h:[.45,.45],w:.9,o:[.1,.25],t:.05}],[To+.52,'guard','guard']],
      d:[[0,'now','now'],[Tb,'guard','guard'],[Tb+.06,{x:x-fa*3,c:.84,l:.18},{h:[.12,-.18],w:-.8,o:[.1,-.16],t:.2},eOut],[Ty,{x:x-fa*2,c:.86,l:-.06},{h:[.12,-.2],w:-.8,o:[.1,-.18],t:-.2}],[Tr-.04,{x:xe+fa*2,c:.82,l:.34,f:.2,b:-.5,th:.24},{h:[.2,.3],w:.8,o:[.2,-.12],t:.2},null],[Tk+.1,{x:xe-fa*2,c:.84,l:.02,f:.3,b:-.4},{h:[.2,.5],w:1,o:[.3,.1],t:0}]],
      ev:[[Ta,()=>S.hooks.sound('unroll',.6,{s:'arc_lash'})],[Tb,()=>{const n=nk();flash(n,16,'#e6fffb',D.dep);sparks(n,8,'#8ff5e8',D.dep);S.hooks.sound('whipcrack',.8);S.freeze=Math.max(S.freeze,.05);}],[Ty+.02,()=>{S.hooks.sound('reel',.9);dust(D.p[FTF].x,D.gr(D.p[FTF].x),1,D.dep);}],[Tr-.02,()=>{S.hooks.sound('lock',.7);A.relockT=S.t;}]],
      dead(){const c=chest(D)();spray(D,{x:c.x+fa*14,y:c.y},fa,20,1.1);
        dying(D,To-Tk+.02,[[.09,{x:xe-fa*2,c:.86,l:.2},{h:()=>({x:A.p[HAF].x+fa*12,y:A.p[HAF].y}),w:1,o:()=>({x:A.p[HAF].x+fa*12,y:A.p[HAF].y}),t:.4},eOut],[To-Tk+.02,{x:xe+fa*2,c:.76,l:.22},{h:[.3,.3],w:1.2,o:[.3,.25],t:.2}]],()=>{spray(D,chest(D)(),-fa,10,.8);push(D,fa*170,-30,TOP);});}};}},
  crack:{n:'From across the room',say:'the end of the chain, from out of his reach',ctx:'unbound',as:'slash',by:['overhead','slash'],lash:true,plan(A,D,fa,x){
    const ax=A.station,gap=Math.abs(x-ax),z=D.lane+4,T0=.12,T1=T0+.34,Ta=T1+.02,Tk=Ta+.15,nk=neck(D),line=()=>{const h=A.p[HAF],n=nk();return Math.atan2(n.y-h.y,fa*(n.x-h.x));},
      ring=(u,t)=>[t,{x:ax,z,c:.84,l:-.04+.1*Math.sin(TAU*u),f:.34,b:-.36},{h:[-.02+Math.sin(TAU*u)*.26,-.94-Math.cos(TAU*u)*.14],w:-1.6-TAU*u*2,o:[.35,.05],t:-.05},q=>q];
    return{Tk,Tfree:Tk+.3,Tend:Tk+.7,C:nk,endX:ax,lash:{a:Ta,b:Tk,c:Tk+.05,d:Tk+.36,L:Math.max(A.wp.len+10,gap-A.arm*.8)},
      a:[[0,'now','now'],...[0,.125,.25,.375,.5,.625,.75,.875,1].map(u=>ring(u,T0+u*(T1-T0))),[T1+.001,{x:ax,z,c:.84,l:-.08,f:.34,b:-.36},{h:[-.02,-1.02],w:-1.6,o:[.35,.05],t:-.05}],
        [Tk,{x:ax+fa*10,z,c:.76,l:.26,f:.5,b:-.42},{h:()=>{const c=A.p[CHE],n=nk(),t=Math.atan2(n.y-c.y,fa*(n.x-c.x));return{x:c.x+fa*Math.cos(t)*A.arm*.92,y:c.y+Math.sin(t)*A.arm*.92};},w:line,o:[-.3,.2],t:.08},eIn],[Tk+.14,{x:ax+fa*10,z,c:.74,l:.3,f:.5,b:-.42},{h:[.75,.3],w:.55,o:[-.35,.2],t:.1},eOut],[Tk+.4,{x:ax+fa*2,z,c:.84,l:.02},{h:[.4,.4],w:.8,o:[0,.3],t:.05}],[Tk+.7,'guard','guard']],
      d:[[0,'now','now'],[T1,{c:.84,l:-.06},{h:[.5,-.2],w:-.7,o:[.35,-.1],t:-.1}],[Tk+.1,{c:.84,l:-.1},{h:[.5,-.3],w:-.8,o:[.35,-.2],t:-.1}]],
      ev:[[T0+.04,()=>S.hooks.sound('swoosh',.8,{A})],[T0+.2,()=>S.hooks.sound('swoosh',1,{A})],[Ta,()=>S.hooks.sound('unroll',.6,{s:'arc_lash'})],[Tk,()=>{const n=nk();flash(n,24,'#e6fffb',D.dep);sparks(n,10,'#8ff5e8',D.dep);S.hooks.sound('whipcrack',1);}],[Tk+.05,()=>S.hooks.sound('reel',.8)]],
      dead(){const g=gore();if(g)sever(D,fa,true);else spray(D,nk(),fa,8,.6);dying(D,.62,[[.1,{x:x+fa*2,c:.88,l:-.06},{h:[.4,.2],w:.4,o:[.3,.2],t:-.2},eOut],[.34,{x:x+fa*2,c:.84,l:0},{h:[.14,.7],w:1.2,o:[.14,.6],t:.1}],[.6,{x:x-fa*2,c:.48,l:.14,f:.02,b:-.5},{h:[.16,.7],w:1.3,o:[.14,.6],t:.3},eIn]],()=>push(D,-fa*55,0,TOP));}};}},
  // ... and Close, inside his reach
  hilt:{n:'Hilt, then the point',say:'the hilt to the jaw, then the point',ctx:'close',as:'thrust',by:['slash','overhead'],plan(A,D,fa,x){
    const T=runIn(A,x-fa*50),T1=T+.09,T2=T1+.19,Tk=T2+.12,To=Tk+.36,z=D.lane-4,jaw=()=>({x:D.p[HEAD].x-fa*11,y:D.p[HEAD].y+7}),nape=()=>({x:lerp(D.p[CHE].x,D.p[HEAD].x,.6)+fa*7,y:lerp(D.p[CHE].y,D.p[HEAD].y,.6)}),rib=()=>mix(D.p[PEL],D.p[CHE],.42);
    return{Tk,Tfree:To+.18,Tend:To+.5,C:rib,endX:x-fa*58,
      a:[[0,'now','now'],[T,{x:x-fa*62,z,c:.76,l:.1,f:.34,b:-.36},{h:[-.05,.4],w:-2.2,o:[.35,-.1],t:0},eOut],[T1,{x:x-fa*56,z,c:.92,l:.08,f:.42,b:-.36},{h:jaw,w:-2.35,o:[.2,.1],t:-.05},eIn],[T1+.06,{x:x-fa*56,z,c:.92,l:.08,f:.42,b:-.36},{h:jaw,w:-2.45,o:[.4,-.1],t:-.05}],
        [T2,{x:x-fa*52,z,c:.7,l:.1,f:.4,b:-.4},{h:[-.32,.42],w:-.75,o:nape,t:.05},eOut],[Tk,{x:x-fa*46,z,c:.86,l:.14,f:.42,b:-.42},{...through(A,rib,20,-.95),o:nape,t:.05},eIn],[Tk+.13,{x:x-fa*45,z,c:.94,l:.08,f:.4,b:-.38},{...through(A,rib,17,-1.02),o:nape,t:.05},eOut],[To-.04,{x:x-fa*45,z,c:.92,l:.08,f:.4,b:-.38},{...through(A,rib,17,-1.02),o:nape,t:.1}],
        [To+.1,{x:x-fa*50,z,c:.84,l:-.02,f:.36,b:-.4},{h:[-.05,.35],w:-.2,o:[.85,-.05],t:.05},eOut],[To+.28,{x:x-fa*56,z,c:.86,l:0},{h:[.45,.45],w:.9,o:[.1,.3],t:.05}],[To+.5,'guard','guard']],
      d:[[0,'now','now'],[T1,'guard','guard'],[T1+.06,{x:x+fa*6,c:.9,l:-.28,f:.3,b:-.3},{h:[.3,.4],w:.9,o:[.4,-.4],t:-.7},eOut],[T2,{x:x+fa*2,c:.8,l:.24,f:.3,b:-.36},{h:[.2,.6],w:1.4,o:[.3,.2],t:.35}],[Tk+.1,{x:x+fa*2,c:.82,l:.26,f:.3,b:-.36},{h:[.2,.6],w:1.4,o:[.3,.2],t:.3}]],
      ev:[[T1,()=>{const c=jaw();sparks(c,7,'#fff3cf',D.dep);flash(c,18,'#ffffff',D.dep);spray(D,c,fa,5,.6);S.hooks.sound('thud',330);S.freeze=Math.max(S.freeze,.07);S.shake=Math.max(S.shake,5);}],[Tk-.05,()=>S.hooks.sound('swoosh',.8,{A})]],
      dead(){const c=rib();spray(D,{x:c.x+fa*8,y:c.y-22},fa,16,1);
        dying(D,To-Tk+.2,[[.1,{x:x+fa*2,c:.97,l:.1,f:.2,b:-.24},{h:[.3,.5],w:1.2,o:()=>({x:A.p[CHE].x+fa*8,y:A.p[CHE].y-6}),t:-.4},eOut],[To-Tk,{x:x+fa*2,c:.9,l:.2,f:.2,b:-.26},{h:[.16,.6],w:1.1,o:()=>({x:A.p[CHE].x+fa*8,y:A.p[CHE].y-6}),t:.5}],[To-Tk+.18,{x:x+fa*6,c:.55,l:.2,f:.04,b:-.46},{h:[.2,.6],w:1.3,o:[.2,.4],t:.4},eIn]],()=>push(D,fa*60,0,TOP));}};}},
  three:{n:'Three, quick',say:'low, middle and high',ctx:'close',as:'thrust',by:['thrust','sweep'],plan(A,D,fa,x){
    const T=runIn(A,x-fa*56),T1=T+.09,g=.16,T2=T1+g,Tk=T2+g+.03,To=Tk+.24,z=D.lane+4,sh=()=>({x:D.p[CHE].x+fa*3,y:D.p[CHE].y-6}),lo=belly(D),hi=chest(D),md=core(D);
    const back=(t,k)=>[t,{x:x-fa*(62-k),z,c:.8,l:.06,f:.42,b:-.42},{h:[-.42,.24],w:-.04,o:sh,t:.05},eOut],stab=(t,p,w,k)=>[t,{x:x-fa*(56-k),z,c:.76,l:.2,f:.46,b:-.44},{...through(A,p,32,w),o:sh,t:.08},eIn];
    return{Tk,Tfree:To+.2,Tend:To+.52,C:hi,endX:x-fa*56,
      a:[[0,'now','now'],[T,{x:x-fa*70,z,c:.8,l:.06,f:.34,b:-.36},{h:[-.4,.24],w:0,o:[.7,-.15],t:0},eOut],stab(T1,lo,.1,0),back(T1+.08,2),stab(T2,md,-.02,4),back(T2+.09,5),stab(Tk,hi,-.14,8),
        [To-.03,{x:x-fa*48,z,c:.8,l:.18,f:.44,b:-.42},{...through(A,hi,26,-.14),o:sh,t:.1}],[To+.1,{x:x-fa*50,z,c:.84,l:.06,f:.42,b:-.42},{h:[-.2,.1],w:-.1,o:[1,-.1],t:.05},eOut],[To+.28,{x:x-fa*56,z,c:.86,l:0},{h:[.45,.45],w:.9,o:[.1,.3],t:.05}],[To+.52,'guard','guard']],
      d:[[0,'now','now'],[T1,'guard','guard'],[T1+.06,{x:x+fa*4,c:.82,l:.3},{h:[.2,.6],w:1.4,o:[.2,.4],t:.3},eOut],[T2,{x:x+fa*3,c:.84,l:.2},{h:[.2,.6],w:1.4,o:[.2,.4],t:.2}],[T2+.06,{x:x+fa*7,c:.8,l:.34},{h:[.2,.62],w:1.4,o:[.16,.4],t:.35},eOut],[Tk,{x:x+fa*6,c:.84,l:.16},{h:[.2,.62],w:1.4,o:[.16,.4],t:.1}],[Tk+.1,{x:x+fa*7,c:.86,l:.1},{h:[.2,.62],w:1.4,o:[.16,.4],t:0}]],
      ev:[[T1,()=>{const c=lo();spray(D,c,-fa,8,.7);wet(A,D);S.freeze=Math.max(S.freeze,.03);}],[T2,()=>{const c=md();spray(D,c,-fa,9,.8);wet(A,D);S.freeze=Math.max(S.freeze,.03);}],[Tk-.05,()=>S.hooks.sound('swoosh',.9,{A})],[To,()=>S.hooks.sound('thud',200)]],
      dead(){const c=hi();spray(D,{x:c.x+fa*14,y:c.y},fa,16,1);spray(D,c,-fa,8,.7);
        dying(D,To-Tk+.04,[[.08,{x:x+fa*9,c:.92,l:-.06,f:.26,b:-.3},{h:[.3,.5],w:1.2,o:[.4,-.1],t:-.35},eOut],[To-Tk,{x:x+fa*9,c:.84,l:.06},{h:[.2,.6],w:1,o:[.2,.5],t:.2}]],()=>push(D,fa*230,-40,TOP));}};}},
};
const KEYS=Object.keys(KILLS);

// a thin bright line where a cut went by too fast to see
function streak(c,fa,d){sparks(c,6,'#fff6dc',d);flash(c,26,'#ffffff',d);}
// the man kicked off the blade goes into what is behind him
function crash(D,fa){const x=D.p[PEL].x,tb=tableIntact()&&tableInPath(D,fa,110);
  if(tb){const T=S.table;T.state='breaking';T.breakBy=S.t+clamp(Math.abs(tb.stop-x)/430,.05,.24);T.breakDir=fa;T.breakFrom=D;return;}
  let best=null,bd=120;for(const P of S.props||[]){if(P.broken||PROP[P.type].solid||Math.abs(P.dep-D.dep)>P.dz+20)continue;const d=(P.box.cx-x)*fa;if(d>12&&d<bd){bd=d;best=P;}}
  if(best)after(clamp((bd-16)/430,.03,.24),()=>{if(!best.broken){breakProp(best,fa,720);S.shake=Math.max(S.shake,5);}});}
// a weapon let go of on the floor stays there (its point was in the ground, and it sprang up)
function lay(D){const it=[...S.items].reverse().find(q=>q.owner===D.idx&&!q.stuck);if(it)for(const q of [it.a,it.b]){q.y=Math.min(q.y,D.gr(q.x)-q.r-1);q.px=q.x;q.py=q.y;}}
// his own weapon, let go of as he died, stays where it went in
function keepIn(D){const it=[...S.items].reverse().find(q=>q.owner===D.idx&&!q.stuck);if(!it)return;const wp=WEAPONS[it.key],L=Math.hypot(it.b.x-it.a.x,it.b.y-it.a.y)||1,ux=(it.b.x-it.a.x)/L,uy=(it.b.y-it.a.y)/L,h={x:it.a.x+ux*wp.butt,y:it.a.y+uy*wp.butt};
  const P0=D.p[PEL],C0=D.p[CHE],k=.72,X={x:lerp(P0.x,C0.x,k),y:lerp(P0.y,C0.y,k)};
  it.dep=D.dep-.01;it.stuck={f:D.idx,k,rel:Math.atan2(uy,ux)-Math.atan2(C0.y-P0.y,C0.x-P0.x),s:clamp((X.x-h.x)*ux+(X.y-h.y)*uy,4,wp.len-4),fixed:false};it.h=h;D._in=it;}

// ---------- which one ----------
// The memory is the fight's own, and so is the leaning each kill gets at its start (from the fight's seed, not from its dice): the
// same seed and the same commands are the same fight still, and two fights do not open on the same kill.
const used=[],lean={};
V11.duelStart.push(()=>{used.length=0;const r=mulberry32((hash32('kills|'+(S.seed==null?0:S.seed))^0x3c6ef372)>>>0);for(const k of KEYS)lean[k]=r()*2.4;});
const tierOf=(n,last)=>n>=5?3:n>=3||last?2:n===2?1:0;
// room for him at x: on the floor, on his side of nothing, and nobody else standing there
function roomAt(A,D,x){if(x<34||x>W-34||Math.abs(clampSt(A,x,D.lane)-x)>3)return false;
  if(S.divs.length&&divOnSeg(D.station,D.lane,x,D.lane))return false;
  return!S.F.some(o=>o!==A&&o!==D&&!o.dead&&!o.gone&&Math.abs(o.lane-D.lane)<26&&Math.abs(o.station-x)<36);}
const plainBlow=T=>!!T&&!!T.fin&&!T.multi&&!T.lash&&!T.backT&&!T.through&&!T.stab&&!T.dirty&&!T.kick&&!T.stop&&!T.snare;
// (Unbound's own blows are the chain's: only the kills made with the chain can come of them)
const chainBlow=T=>!!T&&!!T.fin&&!!T.lash&&T.stance==='unbound'&&!T.multi&&!T.snare&&!T.wrap&&!T.lashDisarm&&!T.stop;
function canKill(A,D,res){const wp=A.wp,T=res&&res.tech;
  return FEEL.kills&&!S.warming&&A===hero()&&(plainBlow(T)||chainBlow(T))&&(res.out==='hit'||res.out==='crit')&&D.hp-res.dmg<=0&&!res.weaponHit&&!D.clinch&&!A.clinch&&!D.carry&&!D.mount&&!A.mount&&!D.perch&&
    wp.edge&&!wp.off&&wp.len>=44&&wp.len<=74&&!A.oneArm&&!A.armOff&&!A.pocketHand&&!tableBetween(A,D)&&!(S.divs.length&&divBetween(A,D));}
function fits(A,D,k,fa){const K=KILLS[k],x=D.station;if(!!K.down!==!!D.downed||(K.fits&&!K.fits(D,A,fa)))return false;
  if(K.ctx==='wall'||K.ctx==='table'){const o=K.ctx==='wall'?wallAt(D,fa,200):slabAt(D,fa,170);if(!o||!clearTo(A,D,K.ctx==='wall'?o.x:o.e))return false;}
  return(!K.room||roomAt(A,D,(K.down?D.p[CHE].x:x)+fa*K.room))&&(!K.back||roomAt(A,D,x-fa*K.back));}
FEEL.book={KILLS,fits};   // (spike/phrase/kills.js ends his sequences with them)
const age=k=>{const i=used.lastIndexOf(k);return i<0?99:used.length-1-i;};
// of these, the one longest unseen, the picked blow's own ahead of the rest
const best=(L,kind)=>{const w=k=>{const b=KILLS[k].by.indexOf(kind);return Math.min(age(k),6)+(b===0?3:b===1?2:0)+(lean[k]||0);};return L.sort((a,b)=>w(b)-w(a))[0]||null;};
function choose(A,D,kind,res){const fa=Math.sign(D.station-A.station)||A.facing,T=res.tech;
  if(FEEL.force)return fits(A,D,FEEL.force,fa)?FEEL.force:null;
  const c=chainSt(),n=(c.live?c.n:0)+1,last=foes().filter(f=>f!==D).length===0,tier=tierOf(n,last),ok=KEYS.filter(k=>fits(A,D,k,fa)),at=x=>ok.filter(k=>KILLS[k].ctx===x);
  // What the moment gives comes first, at any count, his first kill too: the chain in his hand, a man's back, the wall or the table
  // behind him, Close. The same one waits for others to come round.
  if(T.lash)return best(at('unbound').filter(k=>age(k)>1),kind);
  if(res.back&&!D.downed)return best(at('back').filter(k=>age(k)>0),kind);
  if(!D.downed){const L=[...at('wall'),...at('table')].filter(k=>age(k)>2);if(L.length)return best(L,kind);
    if(stanceOf(A)==='close'){const Q=at('close').filter(k=>age(k)>1);if(Q.length)return best(Q,kind);}}
  // then the count's own kills, the ones the picked blow leads to ahead of the rest, and the one longest unseen of those; the count
  // below when none of them fits here
  for(let t=tier;t>0;t--){const L=ok.filter(k=>KILLS[k].tier===t||(D.downed&&KILLS[k].tier<t));if(!L.length)continue;
    const fresh=L.filter(k=>age(k)>0),M=fresh.length?fresh:L;if(!fresh.length&&t>1)continue;return best(M,kind);}
  return null;}

// ---------- into the exchange ----------
{const pa=planAttack;planAttack=function(A,D,kind,res,opts){
  const k=canKill(A,D,res)&&!(opts&&opts.res2)?choose(A,D,kind,res):null;if(!k)return pa.apply(this,arguments);
  used.push(k);if(used.length>12)used.shift();
  const K=KILLS[k],fa=Math.sign(D.station-A.station)||A.facing,x=D.station,r=elfRate(A);A.facing=fa;if(!D.downed)D.facing=K.back2?fa:-fa;
  const M=K.plan(A,D,fa,x),lastX=M.a.filter(q=>q[1]&&q[1].x!=null).pop()[1].x,endX=clampSt(A,M.endX!=null?M.endX:lastX,D.lane),a=track(A,M.a,endX),d=track(D,M.d),Tk=M.Tk,far={x:-9999,y:-9999},t0=S.t;
  // (the blow lands on the beat it is written for: the segment it is measured on is nowhere until then)
  const seg=()=>{const ex=S.game.ex,lt=S.t-(ex?ex.t0:t0);if(lt<Tk-.004)return[far,far];const C=M.C();return[C,C];};
  res.tech={...res.tech,name:K.n,knock:.01,fin:{type:'feel',name:K.n,say:K.say,knock:.01,K:M},...(K.lash?{lash:true,whip:false}:{})};
  if(M.lash)A.lash={t0,a:M.lash.a*r,b:M.lash.b*r,c:M.lash.c*r,d:M.lash.d*r,L:M.lash.L,whip:true};
  // (what a knock would have done to him and the furniture is the kill's own to show)
  // (the blow is of the kill's own kind: a Sweep that ends on the point does not throw his legs from under him)
  res.kind=K.as;res.knock=0;for(const q of ['table','wallRes','divRes','propDmg','drive','kd'])if(res[q])res[q]=q==='propDmg'?0:null;
  const ev=M.ev.map(e=>({t:e[0],fn:e[1]}));
  ev.push({t:M.Tfree-.02,fn:()=>{A.station=endX;A.lane=clamp(D.lane,DEP_MIN,DEP_MAX);}});
  const all=[a.body,a.arm,d.body,d.arm];for(const L of all)for(const q of L)q.t*=r;for(const e of ev)e.t*=r;
  const L=A._feelBlows||(A._feelBlows=[]);L.push('kill '+k);if(L.length>6)L.shift();
  FEEL.stat.kills++;FEEL.lastKill=k;
  A.animLast=null;A.spin=null;
  return{att:{t0:S.t,end:M.Tend*r,body:a.body,arm:a.arm,swing:true},react:{t0:S.t,end:M.Tend*r,body:d.body,arm:d.arm,quiet:true},Timp:(Tk)*r,Td:(Tk+.02)*r,Tend:M.Tend*r,strikeX:endX,
    Cfn:M.C,contactSeg:seg,contactVel:()=>({x:fa*300,y:0}),dash:Math.round(Math.abs(x-A.station)),theta:0,events:ev,tWind:Math.max(.05,Tk-.1)*r,vault:k==='over',around:false,slip:null,dir:fa,sec:null,anim:{variant:null,combo:null},feel:k,Tfree:M.Tfree,rigidFrom:K.lash?(M.rigid!=null?M.rigid:99):null};};}
{const fi=finisherImpact;finisherImpact=function(ex,A,D,res,C,fa){const F=res.tech.fin;if(!F||F.type!=='feel')return fi.apply(this,arguments);if(!D.dead)return;
  D.finName=F.name;D.finType='feel';D.finBy=A.name;D.action=null;
  for(const c of S.callouts)if(c.i===A.idx&&c.age<c.life-.12)c.age=c.life-.12;
  S.callouts.push({i:A.idx,text:F.name,age:0,life:1.6,dx:-A.facing*8,big:true});
  S.slowT=Math.max(S.slowT,foes().length?.3:.6);S.freeze=Math.max(S.freeze,.1);if(!S.warming)S.punch={x:prjX(C.x,D.dep),t:0};
  F.K.dead();S.hooks.sound('crit',30,gore()?{s:D.severed?'finish_neck':'finish_through'}:{A,D});S.hooks.fin(ex,{A,D,F});};}
// Flow goes on when the kill is done with, not in the middle of it
{const cf=considerFlow;considerFlow=function(ex,f){const r=cf.apply(this,arguments),P=ex&&ex.plan;if(P&&P.feel&&ex.openAt!=null&&ex.openFor===f)ex.openAt=Math.max(ex.openAt,ex.t0+P.Tfree);return r;};}

// ==================== every blow its versions ====================
// The game has a set of variants for a cut, a thrust, an overhead and a sweep (ATTACK.variant), and six blows of Ilyas's in ten never
// reach them: his flourishes, his blows at a man on the floor, his recovering and short cuts each have a shape of their own that is
// always the same one. Here each of those gets the variants that suit it and new versions of its own, three or four to a flourish. The one longest
// unseen comes next, so none comes twice running. The timing, the contact, the dice and the balance are the blow's own: a version
// is laid over the plan's keys (as the stances' moves are, sk_stnmotion.js), and the blow still lands on its beat.
const var0=(k,n)=>ATTACK.variant[k].find(v=>v.key===n),as=(key,v,o)=>({...v,...o,key});
const cut=n=>var0('slash',n),thr=n=>var0('thrust',n),ovr=n=>var0('overhead',n),swp=n=>var0('sweep',n);

// ---------- laying a version over the plan ----------
function layer(A,D,P){
  const B=P.att.body,R=P.att.arm,arm=A.arm,L=A.leg,fa=P.dir||A.facing,KA=attackTable(A).tilt,Ti=P.Timp,Td=P.Td;
  const wk=R.filter(k=>k.t<Ti-1e-6&&k.v&&typeof k.v!=='function'&&k.v.tilt===KA.wind).pop(),wb=B.filter(k=>k.t<Ti-1e-6).pop(),Tw=wk?wk.t:wb?wb.t:Math.max(0,Ti-.16);
  const sp=A.spin&&A.spin.t0>=S.t-1e-6?{a:A.spin.t0-S.t,b:A.spin.t1-S.t}:null;
  const val=k=>typeof k.v==='function'?k.v():k.v,bodyAt=t=>sample(B,t,(a,b,u)=>blendBody(A,a,b,u)),near=(K,t)=>K.find(k=>Math.abs(k.t-t)<1e-6);
  // body changes: c crouch, l lean, f and b the feet, up off the floor, th, kick, dx added to where he is
  const bod=(v,o)=>{const r={...v};if(o.c!=null)r.crouch=o.c;if(o.l!=null)r.lean=o.l;if(o.dc)r.crouch+=o.dc;if(o.dl)r.lean+=o.dl;if(o.f!=null)r.stF=o.f*L;if(o.b!=null)r.stB=o.b*L;if(o.up!=null)r.lift=o.up;if(o.th!=null)r.th=o.th;if(o.dx)r.px+=fa*o.dx;
    if(o.kick){r.kick=typeof o.kick==='function'?{fn:o.kick}:{pl:[o.kick[0]*L,o.kick[1]*L]};r.kw=o.kw!=null?o.kw:1;}else if(o.kw!=null)r.kw=o.kw;return r;};
  const hnd=(v,o)=>{const r={...v};if(o.h)r.hand=typeof o.h==='function'?{fn:o.h}:{sh:[o.h[0]*arm,o.h[1]*arm]};if(o.w!=null)r.wAng=o.w;if(o.o)r.off=typeof o.o==='function'?{fn:o.o}:{sh:[o.o[0]*arm,o.o[1]*arm]};if(o.t!=null)r.tilt=o.t;return r;};
  const sort=K=>K.sort((a,b)=>a.t-b.t);
  // t0: where the blow's own motion starts, past any lead that he parries first
  const t0=P.combo&&P.combo.span||0;
  const c={A,D,P,B,R,Ti,Td,Tw,sp,fa,arm,L,t0,
    // change the body's key at t (or put one there)
    body(t,o,e){const k=near(B,t);if(k){const v=k.v;k.v=typeof v==='function'?()=>bod(v(),o):bod(v,o);if(e)k.e=e;}else{const v=bodyAt(t);B.push({t,v:bod(v,o),e:e||sstep});sort(B);}},
    all(t0,t1,o){for(const k of B)if(k.t>t0-1e-6&&k.t<t1+1e-6){const v=k.v;k.v=typeof v==='function'?()=>bod(v(),o):bod(v,o);}},
    hand(t,o,e){const k=near(R,t);if(k){const v=k.v;k.v=typeof v==='function'?()=>hnd(v(),o):hnd(v,o);if(e)k.e=e;}else{const v=wk?wk.v:val(R[0]);R.push({t,v:hnd(v,{o:[.3,.1],...o}),e:e||eOut});sort(R);}},
    hands(t0,t1,o){for(const k of R)if(k.t>t0-1e-6&&k.t<t1+1e-6){const v=k.v;k.v=typeof v==='function'?()=>hnd(v(),o):hnd(v,o);}},
    cut(t0,t1){for(let i=R.length-1;i>=0;i--)if(R[i].t>t0+1e-6&&R[i].t<t1-1e-6)R.splice(i,1);},
    // the blade wheeled round once in the hand, from t0 to t1, about a point [forward, down] from the shoulder, the hand on a circle of R arms
    mill(t0,t1,cx,cy,rad,w0,n){n=n||1;const N=8*n;c.cut(t0,t1);for(let i=0;i<=N;i++){const u=i/N,a=TAU*u*n;R.push({t:t0+(t1-t0)*u,v:hnd(wk.v,{h:[cx+Math.sin(a)*rad,cy-Math.cos(a)*rad*.7],w:w0-a,o:[.3,.16],t:0}),e:i?(q=>q):eOut});}
      R.push({t:t1+1e-4,v:hnd(wk.v,{h:[cx,cy-rad*.7],w:w0,o:[.3,.16],t:0})});sort(R);},
    noSpin(){A.spin=null;},
    spin(t0,t1){A.spin={t0:S.t+t0,t1:S.t+t1};},
    // a hop: off the floor from t0, up h at the top, down at t1
    hop(t0,tp,t1,h,o){c.body(t0,{up:0,th:.95,dc:-.1,...(o&&o.g||{})});c.body(tp,{up:h,th:.95,...(o&&o.t||{})},eOut);c.body(t1,{up:0,th:.95,...(o&&o.l||{})},eIn);for(const k of B)if(k.t>t0&&k.t<t1&&k.t!==tp&&typeof k.v!=='function'&&!k.v.lift){const u=k.t<tp?(k.t-t0)/(tp-t0):(t1-k.t)/(t1-tp);k.v={...k.v,lift:h*Math.sin(Math.PI/2*clamp(u,0,1)),th:.95};}
      c.at(t1,()=>{const x=A.p[FTF].x;dust(x,A.gr(x),1,A.dep);S.hooks.sound('thud',200);S.shake=Math.max(S.shake,3);});},
    ghost(t0){A.flair={until:S.t+Ti+.12,ghost:true,next:0,from:S.t+t0};},
    at(t,fn){P.events.push({t,fn});},
    // the blow's follow-through held for d before he comes back to his guard, with body changes o and hand changes h on it
    stay(d,o,h){const end=P.Tend-.05,kb=B.find(k=>k.t>Td+1e-6),kr=R.find(k=>k.t>Td+1e-6);if(!kb||!kr||kb.t>end)return Td;const tf=kb.t,t1=Math.min(tf+d,end-.1);
      for(const K of [B,R])for(const k of K)if(k.t>tf+.02&&k.t<t1+.12&&k.t<end)k.t=Math.min(end,t1+.12);
      const v=kb.v,w=kr.v;kb.v=typeof v==='function'?()=>bod(v(),o||{}):bod(v,o||{});kr.v=typeof w==='function'?()=>hnd(w(),h||{}):hnd(w,h||{});
      B.push({t:t1,v:kb.v,e:sstep});R.push({t:t1,v:kr.v,e:sstep});sort(B);sort(R);return tf;},
    // down on the back knee as it lands, and there until it is done
    kneel(l){const o={c:.46,l,f:.24,b:-.56};c.body(Ti,o);c.body(Td,o);c.stay(.26,o);c.at(Ti,()=>{const x=A.p[KNB].x;dust(x,A.gr(x),.8,A.dep);});},
    floor(){return()=>({x:A.p[PEL].x+fa*A.leg*.3,y:A.gr(A.p[PEL].x+fa*A.leg*.3)-3});},
    drag(t0,t1){for(let t=t0;t<t1;t+=.045)c.at(t,()=>{const q=A.p[FTB];dust(q.x,A.gr(q.x),.5,A.dep);});}};
  return c;}

// ---------- the versions ----------
// n: what it is, for the list; v: the variant it goes by (its windup, its line, its follow-through: the blow's own where it has none);
// o: what is laid over the plan
const plain={n:'As it was'};
const VERS={
  // the Moonwheel: a cut out of a full turn
  whirl:{n:'Moonwheel',kind:'slash',gap:120,L:[
    {k:'wheel',n:'Level turn'},
    {k:'under',sp:true,n:'Up from the floor',v:()=>as('under',cut('rise')),o(c){const s=c.sp;c.cut(s.a,c.Tw);c.hand(s.a+.03,{h:[-.24,.5],w:2.45,o:[.45,-.05],t:.05});c.hand(s.b,{h:[-.28,.52],w:2.5,o:[.45,-.05],t:.05});c.all(s.a,s.b,{c:.58,l:.24});c.body(c.Tw,{c:.58,l:.22});c.body(c.Ti,{c:.92,l:-.02});c.body(c.Td,{c:.97,l:-.08});}},
    {k:'air',sp:true,n:'In the air',v:()=>as('air',cut('diag')),o(c){const s=c.sp;c.spin(s.a,c.Tw+.02);c.body(s.a,{c:.62,l:.2});c.hop(s.a+.02,lerp(s.a,c.Tw,.55),c.Ti,46,{t:{c:.94,l:.02,f:.14,b:-.16},l:{c:.6,l:.38,f:.5,b:-.42}});c.body(c.Td,{c:.6,l:.4});c.ghost(s.a);}},
    {k:'mill',sp:true,n:'The blade wheels, not the man',v:()=>as('mill',cut('draw')),o(c){const s=c.sp;c.noSpin();c.all(s.a-.05,s.b,{c:.86,l:.12,th:.22,f:.32,b:-.32});c.mill(Math.max(c.t0+.02,s.a-.04),s.b,.34,-.34,.2,-.9);c.ghost(s.a);}}]},
  // the Crescent reap: a low cut out of a low turn
  spinsweep:{n:'Crescent reap',kind:'sweep',gap:120,L:[
    {k:'reap',n:'Low turn'},
    {k:'hand',sp:true,n:'A hand on the floor',v:()=>as('hand',swp('drop')),o(c){const s=c.sp;c.all(s.a,s.b,{c:.46,l:.34,f:.5,b:-.3});c.hands(s.a,c.Tw,{o:c.floor()});c.body(c.Tw,{c:.46,l:.32,f:.56});c.hand(c.Ti,{o:c.floor()});c.body(c.Ti,{c:.44,l:.4,f:.7,b:-.3});c.body(c.Td,{c:.44,l:.42,f:.7,b:-.3});c.at(s.a+.06,()=>{const x=c.A.p[PEL].x;dust(x,c.A.gr(x),1.1,c.A.dep);});}},
    {k:'drop',sp:true,n:'Down out of the air',v:()=>as('drop',swp('drop')),o(c){const s=c.sp;c.spin(s.a,s.b);c.hop(s.a,lerp(s.a,s.b,.5),c.Tw,40,{t:{c:.94,l:.06,f:.12,b:-.16},l:{c:.44,l:.26}});c.body(c.Ti,{c:.42,l:.42,th:.95});c.ghost(s.a);}},
    {k:'slide',sp:true,n:'Slid in under, and hooked',v:()=>as('slide',swp('hook')),o(c){const s=c.sp;c.noSpin();c.cut(c.t0+.02,c.Tw);c.all(s.a-.05,s.b,{c:.54,l:.3,f:.62,b:-.5});c.hand(lerp(c.t0,s.b,.5),{h:[-.4,.42],w:2.85,o:[.55,.05],t:-.05});c.hand(s.b,{h:[-.42,.46],w:2.9,o:[.55,.1],t:-.05});c.body(c.Tw,{c:.54,l:.28,f:.62,b:-.5});c.drag(s.a,c.Td);c.ghost(s.a);}}]},
  // the Sweeping crescent: one cut through two men
  cleave:{n:'Sweeping crescent',kind:'slash',gap:130,two:'beside',L:[
    {k:'down',n:'High to low'},
    {k:'level',n:'Level, on a long step',v:()=>as('level',cut('flat')),o(c){c.body(c.Tw,{l:-.14,c:.8});c.body(c.Ti,{f:.62,b:-.5,c:.72});}},
    {k:'rise',n:'Rising',v:()=>as('rise',cut('rise')),o(c){c.body(c.Tw,{c:.66,l:.18});c.body(c.Ti,{dc:.08});}},
    {k:'over',n:'And the blade wheeled round after',v:()=>as('over',cut('draw')),o(c){const a=c.Td+.12,b=Math.min(a+.36,c.P.Tend-.08);c.mill(a,b,.12,-.6,.24,.1);c.body(a+.04,{c:.8,l:-.04});c.body(b,{c:.86,l:-.08});}}]},
  // Falling moon: a leaping overhead
  leap:{n:'Falling moon',kind:'overhead',gap:230,L:[
    {k:'hang',n:'Hung in the air'},
    {k:'turn',n:'Turning in the air',v:()=>as('turn',ovr('slant')),o(c){const T=c.B.filter(k=>k.v.lift>9).pop(),tp=T?T.t:c.Ti*.6;c.spin(tp*.42,Math.max(tp+.04,c.Ti-.1));c.cut(.02,c.Tw);c.hand(tp*.62,{h:[.16,-.12],w:-1.3,o:[.2,0],t:0});c.hand(tp,{h:[.06,-.4],w:-2,o:[.2,.05],t:0});if(T)c.body(tp,{l:.04,f:.12,b:-.14});}},
    {k:'long',n:'Long and flat, the blade behind him',v:()=>as('long',ovr('vert')),o(c){for(const k of c.B)if(k.v.lift)k.v={...k.v,lift:k.v.lift*.45};const T=c.B.filter(k=>k.v.lift>4).pop(),tp=T?T.t:c.Ti*.6;c.cut(.02,c.Tw);c.hand(tp*.6,{h:[-.36,-.1],w:-3.5,o:[.6,-.05],t:-.1});if(T)c.body(tp,{l:.5,f:.5,b:-.6});c.body(c.Ti,{l:.44,c:.62,f:.62,b:-.46});}},
    {k:'bow',n:'Bent back like a bow',v:()=>as('bow',ovr('vert')),o(c){const T=c.B.filter(k=>k.v.lift>9).pop(),tp=T?T.t:c.Ti*.6,y={h:[-.3,-.7],w:-4.1,o:[.62,-.62],t:-.15};c.cut(tp*.4,c.Tw);c.body(tp,{l:-.62,c:.98});c.hand(tp*.7,y);c.hand(lerp(tp,c.Ti,.45),{...y,w:-4.3});c.body(lerp(tp,c.Ti,.45),{l:-.58});c.body(c.Ti,{l:.6,c:.56,f:.6,b:-.5});c.body(c.Td,{l:.66,c:.5});}}]},
  // the Silver dart: a running lunge
  fleche:{n:'Silver dart',kind:'thrust',gap:200,L:[
    {k:'dart',n:'Straight in'},
    {k:'cork',n:'Turned on the run',v:()=>as('cork',thr('line')),o(c){c.spin(c.Tw*.22,Math.max(c.Tw*.22+.2,c.Tw-.02));c.hand(c.Tw*.55,{h:[.08,-.02],w:-.7,o:[.25,.05],t:0});}},
    {k:'under',n:'In under his guard',v:()=>as('under',thr('low')),o(c){c.body(c.Tw*.55,{c:.6,l:.46,f:.5,b:-.5});c.hand(c.Tw*.55,{h:[-.36,.36],w:.2,o:[.5,-.05],t:-.15});c.body(c.Tw,{c:.58,l:.3});c.body(c.Ti,{c:.58,l:.46,f:.7,b:-.54});}},
    {k:'over',n:'Over the top',v:()=>as('over',thr('high')),o(c){c.hop(c.Tw*.4,lerp(c.Tw*.4,c.Ti,.5),c.Ti,38,{t:{c:.92,l:.2,f:.34,b:-.44},l:{c:.66,l:.36,f:.62,b:-.46}});c.ghost(c.Tw*.4);}}]},
  // the Whirlwind: the man in front, then round to the one behind
  whirlwind:{n:'Whirlwind',kind:'slash',gap:60,two:'behind',L:[
    {k:'level',n:'Level all the way round'},
    {k:'low',sp:true,n:'High, then low',v:()=>as('low',cut('flat')),o(c){const s=c.sp;c.hands(s.a,s.b,{h:[.62,.3],w:.35,o:[-.1,.1]});c.all(s.a+.02,s.b,{c:.58,l:.22});}},
    {k:'air',sp:true,n:'Off the floor for the second',v:()=>as('air',cut('draw')),o(c){const s=c.sp;c.hop(s.a,lerp(s.a,s.b,.4),s.b,36,{t:{c:.92,l:.06,f:.16,b:-.18},l:{c:.62,l:.2}});}}]},
  // ---- a man on the floor ----
  chopdown:{n:'Chop down',kind:'overhead',gap:90,down:true,L:[
    {k:'chop',n:'Standing over him'},
    {k:'knee',n:'Down on a knee',v:()=>as('knee',ovr('vert')),o(c){c.kneel(.64);}},
    {k:'hop',n:'With his weight off the floor',v:()=>as('hop',ovr('vert')),o(c){c.body(c.Tw,{up:26,c:.92,l:-.06,th:.95},eOut);c.body(c.Ti,{up:0,c:.58,l:.6,th:.95});c.at(c.Ti,()=>{const x=c.A.p[FTF].x;dust(x,c.A.gr(x),1.2,c.A.dep);S.shake=Math.max(S.shake,5);});}},
    {k:'mill',n:'Wheeled round first',v:()=>as('mill',ovr('slant')),o(c){c.mill(Math.max(.02,c.Tw-.28),c.Tw-.02,.12,-.66,.24,-1.4);}}]},
  pin:{n:'Stab down',kind:'thrust',gap:90,down:true,L:[
    {k:'pin',n:'Two hands on the hilt'},
    {k:'knee',n:'Down on a knee',v:()=>as('knee',thr('line')),o(c){c.kneel(.52);}},
    {k:'turn',n:'Out of a turn',v:()=>as('turn',thr('line')),o(c){c.spin(.03,Math.max(.24,c.Tw));c.body(c.Tw,{c:.9,l:0});c.ghost(.02);}},
    {k:'foot',n:'A foot on him, and the blade drawn out',v:()=>as('foot',thr('line')),o(c){const on=()=>{const q=c.P.Cfn();return{x:q.x-c.fa*13,y:q.y-7};},t=c.stay(.26,{c:.9,l:-.1,b:-.2,th:.95,kick:on},{h:[-.1,.1],w:-.05,o:[.5,-.25]});c.body((c.Td+t)/2,{c:.82,l:.3,b:-.24,th:.95,kick:on});c.at(t,()=>S.hooks.sound('thud',160));}}]},
  lowcut:{n:'Low cut',kind:'slash',gap:90,down:true,L:[
    {k:'low',n:'Down and across'},
    {k:'draw',n:'Drawn back through him',v:()=>as('draw',cut('draw')),o(c){c.body(c.Ti,{l:.62});c.body(c.Td,{l:.46});}},
    {k:'back',n:'Back across him',v:()=>as('back',cut('rise')),o(c){c.body(c.Tw,{c:.62,l:.4});}},
    {k:'knee',n:'Down on a knee',v:()=>as('knee',cut('flat')),o(c){c.kneel(.52);}}]},
  stomp:{n:'Stomp',kind:'sweep',gap:70,down:true,L:[
    {k:'stomp',n:'Standing'},
    {k:'jump',n:'With both knees up',o(c){c.body(c.Tw,{up:30,c:.92,l:.04,th:.95},eOut);c.body(c.Ti,{up:0,c:.74,th:.95});c.at(c.Ti,()=>{S.shake=Math.max(S.shake,6);});}}]},
  // ---- off balance, short of room, at a haft ----
  recover:{n:'Recovering cut',kind:'slash',gap:60,off:true,L:[
    {k:'short',n:'Short, downward'},{k:'snap',n:'Off the wrist',v:()=>as('snap',cut('snap'))},{k:'level',n:'Level',v:()=>as('level',cut('flat'))},{k:'rise',n:'Rising',v:()=>as('rise',cut('rise'))}]},
  haftcut:{kind:'slash',L:[{k:'cut'},{k:'level',v:()=>({key:'level',windup:'flat',follow:'flat',end:'mid'})},{k:'snap',v:()=>({key:'snap',windup:'snap',follow:'snap',end:'mid'})}]},
  shortarc:{kind:'slash',L:[{k:'arc'},{k:'snap',v:()=>as('snap',cut('snap'))},{k:'draw',v:()=>as('draw',cut('draw'))},{k:'rise',v:()=>as('rise',cut('rise'))}]},
  chokedover:{kind:'overhead',L:[{k:'over'},{k:'slant',v:()=>as('slant',ovr('slant'))}]},
  rising:{kind:'slash',L:[{k:'rising'},{k:'snap',v:()=>({key:'snap',windup:'rising',follow:'flat',end:'mid'})}]},
  descending:{kind:'slash',L:[{k:'fall'},{k:'draw',v:()=>({key:'draw',follow:'draw',end:'mid'})},{k:'level',v:()=>({key:'level',windup:'flat',follow:'flat',end:'mid'})}]},
  passing:{kind:'thrust',L:[{k:'line'},{k:'low',v:()=>as('low',thr('low'))},{k:'high',v:()=>as('high',thr('high'))}]},
};
FEEL.VERS=VERS;

// ---------- which one ----------
let cur=null,seen={};
V11.duelStart.push(()=>{seen={};});
const FAM={slash:1,overhead:1,thrust:1,sweep:1};
function pick(A,T,kind,res){const V=VERS[T.key];if(!V||V.kind!==kind)return null;
  if(FEEL.forceVer)return V.L.find(v=>v.k===FEEL.forceVer)||null;
  // the one longest unseen, and of two as old the animation's own dice
  const M=seen[T.key]||(seen[T.key]=[]),r=animDice(res,'version'),age=v=>{const i=M.lastIndexOf(v.k);return i<0?99:M.length-1-i;},top=Math.max(...V.L.map(age)),L=V.L.filter(v=>age(v)===top);
  const v=L[Math.floor(r()*L.length)];M.push(v.k);if(M.length>8)M.shift();return v;}
{const bv=blowVariant;blowVariant=function(A,D,kind,T,res){
  if(!FEEL.moves||S.warming||A!==hero()||!T||!FAM[kind]||!VERS[T.key]||T.lash||T.whip||!(A.wp&&A.wp.edge)||A.wp.off||stnGroup(A,T))return bv.apply(this,arguments);
  const v=pick(A,T,kind,res);if(!v)return bv.apply(this,arguments);cur={A,res,v,key:T.key};return v.v?v.v():null;};}
{const pa=planAttack;planAttack=function(A,D,kind,res,opts){cur=null;const P=pa.apply(this,arguments),c=cur;cur=null;
  if(!c||c.res!==res||!P||!P.att||P.feel)return P;
  // (sp: a version made round the blow's own spin, which a plan can come without)
  if(c.v.o&&(!P.combo||A.spin&&A.spin.t0>=S.t-1e-6)){const q=layer(A,D,P);if(q.sp||!c.v.sp)c.v.o(q);}
  if(P.anim&&!P.anim.variant)P.anim.variant=c.v.k;FEEL.stat.vers++;FEEL.lastVer=c.key+':'+c.v.k;
  return P;};}

FEEL.KILLS=KILLS;FEEL.used=used;
// (the short keys and the helpers the kills are written in, for his sequences: spike/phrase)
FEEL.kit={mix,chest,belly,core,neck,gore,bod,arm,track,through,runIn,after,push,TOP,dying,spray,wet,wallAt,slabAt,wallHit,streak,crash,lay,grip,resolveBlow:canKill};
})();
