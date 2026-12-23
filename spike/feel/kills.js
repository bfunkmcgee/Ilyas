// ===== THE FIGHT FEEL TEST, part 5: special kills (Dec 22; spike/feel/README.md). Not part of the game's build. =====
// A killing blow of his in Flow is acted out by both men. Which one it is comes from the count of the run (x2 a lead-in and the
// cut, x3 a special kill, x5 a signature), from the blow that was picked, and from the room there is; the last man standing gets a
// special kill at the least. What the blow did is settled before any of this: the hit, its damage, the dice and the balance are the
// game's own. What is new for the rules is only where the two end up, and that a man kicked into a table breaks it.
// Each is written once, as keys for him, for the man, and for the man's body after he is dead, in seconds as they are seen.
(function(){
'use strict';
const FEEL=window.FEEL,mix=(p,q,u)=>({x:lerp(p.x,q.x,u),y:lerp(p.y,q.y,u)});
const chest=f=>()=>mix(f.p[PEL],f.p[CHE],.72),belly=f=>()=>mix(f.p[PEL],f.p[CHE],.34),core=f=>()=>mix(f.p[PEL],f.p[CHE],.52),neck=f=>()=>mix(f.p[CHE],f.p[HEAD],.42);
const gore=()=>S.gore!=='off'&&!S.warming;

// ---------- the keys, in short ----------
// his body: x, z where the hips go, c how low (crouch), l the lean, f and b the front and back foot (legs from the hips), th, up
// (off the floor), kick (a point) with kw. An arm: h the weapon hand [forward, down] in arms from the shoulder or a point, w the
// blade's angle, o the other hand the same way, t the head's tilt
const bod=(f,o)=>{const L=f.leg,r={};if(o.x!=null)r.px=o.x;if(o.z!=null)r.pz=o.z;if(o.c!=null)r.crouch=o.c;if(o.l!=null)r.lean=o.l;if(o.f!=null)r.stF=o.f*L;if(o.b!=null)r.stB=o.b*L;
  r.th=o.th!=null?o.th:.3;r.lift=o.up||0;if(o.kick)r.kick=typeof o.kick==='function'?{fn:o.kick}:{pl:[o.kick[0]*L,o.kick[1]*L]};r.kw=o.kick?(o.kw!=null?o.kw:1):0;return r;};
const hnd=(f,h)=>typeof h==='function'?{fn:h}:{sh:[h[0]*f.arm,h[1]*f.arm]};
const arm=(f,o)=>{const r={};if(o.h)r.hand=hnd(f,o.h);if(o.w!=null)r.wAng=o.w;if(o.o)r.off=hnd(f,o.o);if(o.t!=null)r.tilt=o.t;return r;};
// (endX: where he stands when it is over; his guard is asked for there, and not where he started from)
const track=(f,L,endX)=>({body:bodyKeys(f,L.filter(k=>k[1]).map(k=>[k[0],k[1]==='now'?'now':'guard',k[1]==='guard'&&endX!=null?{px:endX}:typeof k[1]==='string'?null:bod(f,k[1]),k[3]])),
  arm:armKeys(f,L.filter(k=>k[2]).map(k=>[k[0],k[2]==='now'||k[2]==='guard'?k[2]:'guard',typeof k[2]==='string'?null:arm(f,k[2]),k[3]]))});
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
const spray=(D,pt,dir,n,k)=>{if(gore())bleed(pt,dir,n,D.dep,k||1);};
const wet=(A,D,n)=>S.hooks.sound('hit',n||12,{A,D});

// ---------- the kills ----------
// (fa: the way from him to the man. x: where the man stands. All of them end with him on his feet and free to go on)
const KILLS={
  // x2: a beat first
  open:{n:'Opened up',tier:1,as:'slash',by:['overhead','thrust'],plan(A,D,fa,x){
    const T=runIn(A,x-fa*66),T1=T+.1,T2=T1+.2,Tk=T2+.1,z=D.lane-4,wp=()=>mix(D.p[HAF],D.p[TIP],.45);
    return{Tk,Tfree:Tk+.2,Tend:Tk+.52,C:chest(D),
      a:[[0,'now','now'],[T,{x:x-fa*70,z,c:.86,l:0,f:.3,b:-.34},{h:[.12,-.72],w:-1.7,o:[.3,-.1],t:0},eOut],[T1,{x:x-fa*62,z,c:.78,l:.24,f:.42,b:-.4},{...through(A,wp,34,.42),o:[-.1,.2],t:.05},eIn],
        [T1+.07,{x:x-fa*60,z,c:.72,l:.26,f:.42,b:-.4},{h:[.42,.55],w:1.25,o:[-.1,.1]},eOut],[T2,{x:x-fa*56,z,c:.7,l:.2,f:.42,b:-.4},{h:[.02,.5],w:1.75,o:[.2,.1],t:.05}],
        [Tk,{x:x-fa*45,z,c:.84,l:.12,f:.46,b:-.4},{...through(A,chest(D),40,-.35),o:[-.2,.2],t:0},eIn],[Tk+.13,{x:x-fa*48,z,c:.94,l:-.06,f:.46,b:-.4},{h:[.3,-.92],w:-1.75,o:[-.3,.3],t:-.1},eOut],[Tk+.52,'guard','guard']],
      d:[[0,'now','now'],[T,{c:.86,l:.06},{h:[.62,-.1],w:-.35}],[T1,{c:.86,l:.06},{h:[.62,-.05],w:-.3}],[T1+.09,{x:x+fa*5,c:.84,l:-.16},{h:[-.05,.72],w:2.3,o:[.5,-.35],t:-.15},eOut],[Tk+.2,{x:x+fa*6,c:.86,l:-.2},{h:[-.1,.7],w:2.3,o:[.5,-.4],t:-.2}]],
      ev:[[T1,()=>{const q=wp();sparks(q,16,'#fff3cf',D.dep);flash(q,20,'#cfeaff',D.dep);S.hooks.sound('clang',1);S.freeze=Math.max(S.freeze,.045);}],[Tk-.05,()=>S.hooks.sound('swoosh',1.2,{A})]],
      dead(){const c=chest(D)();spray(D,c,fa,24,1.2);D.motor=.1;push(D,fa*210,-190,TOP);D.vdep+=D.lane>90?-70:70;}};}},
  two:{n:'Two cuts',tier:1,as:'overhead',by:['slash','sweep'],plan(A,D,fa,x){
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
  boot:{n:'Kicked off the blade',tier:2,as:'thrust',by:['thrust','sweep'],plan(A,D,fa,x){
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
  knees:{n:'On his knees',tier:2,as:'overhead',by:['overhead','sweep'],plan(A,D,fa,x){
    const T=runIn(A,x-fa*88),T1=T+.12,T2=T1+.36,Tk=T2+.2,z=D.lane-4,shin=()=>mix(D.p[KNF],D.p[FTF],.35),two=()=>{const h=A.p[HAF],t=A.p[TIP],L=Math.hypot(t.x-h.x,t.y-h.y)||1;return{x:h.x-(t.x-h.x)/L*7,y:h.y-(t.y-h.y)/L*7};};
    return{Tk,Tfree:Tk+.32,Tend:Tk+.72,C:neck(D),
      a:[[0,'now','now'],[T,{x:x-fa*90,z,c:.7,l:.24,f:.34,b:-.36},{h:[-.2,.5],w:2.4,o:[.35,.1],t:0},eOut],[T1,{x:x-fa*80,z,c:.58,l:.4,f:.54,b:-.44},{...through(A,shin,46,.38),o:[-.3,-.05],t:-.15},eIn],
        [T1+.1,{x:x-fa*76,z,c:.62,l:.34,f:.5,b:-.42},{h:[.75,.1],w:-.5,o:[-.3,.1],t:-.1},eOut],[T2,{x:x-fa*62,z,c:.97,l:-.16,f:.34,b:-.3},{h:[.02,-1],w:-2.15,o:two,t:.12}],[Tk-.1,{x:x-fa*62,z,c:.98,l:-.2,f:.34,b:-.3},{h:[-.04,-1],w:-2.35,o:two,t:.14}],
        [Tk,{x:x-fa*58,z,c:.72,l:.42,f:.42,b:-.36},{...through(A,neck(D),42,.5),o:two,t:.1},eIn],[Tk+.1,{x:x-fa*58,z,c:.58,l:.52,f:.44,b:-.38},{h:[.45,.8],w:1.15,o:two,t:.05},eOut],[Tk+.32,{x:x-fa*58,z,c:.6,l:.48,f:.44,b:-.38},{h:[.42,.8],w:1.2,o:two}],[Tk+.72,'guard','guard']],
      d:[[0,'now','now'],[T1,'guard','guard'],[T1+.07,{x,c:.76,l:.22,f:.14,b:-.36,th:.1},{h:[.45,.3],w:.4,o:[.4,.2],t:.2},eOut],[T1+.24,{x,c:.47,l:.12,f:.02,b:-.5,th:.1},{h:[.3,.6],w:.5,o:[.3,.62],t:.35},eIn],
        [T2,{x,c:.46,l:.04,f:.02,b:-.5,th:.1},{h:[.26,.6],w:.5,o:[.26,.7],t:-.35}],[Tk+.2,{x,c:.46,l:.1,f:.02,b:-.5,th:.1},{h:[.26,.6],w:.5,o:[.26,.7],t:-.2}]],
      ev:[[T1-.04,()=>S.hooks.sound('swoosh',1,{A})],[T1,()=>{const c=shin();spray(D,c,fa,10,.7);sparks(c,6,'#ffe3b0',D.dep);wet(A,D);S.freeze=Math.max(S.freeze,.05);}],[T1+.22,()=>{const q=D.p[KNF];dust(q.x,D.gr(q.x),.8,D.dep);S.hooks.sound('thud',220);}],[Tk-.06,()=>S.hooks.sound('swoosh',1.6,{A})]],
      dead(){const g=gore(),up=g?.42:.22;if(g)sever(D,fa,true);dying(D,up,[[.1,{x,c:.44,l:.16},{h:[.2,.8],w:1.3,o:[.2,.76],t:.2}],[up,{x,c:.43,l:.3},{h:[.24,.8],w:1.4,o:[.24,.76],t:.4}]],()=>{push(D,-fa*(g?70:20),0,TOP);if(!g)D.vdep+=D.lane>90?-80:80;});}};}},
  behind:{n:'Through the back',tier:2,as:'thrust',by:['thrust','slash'],room:60,plan(A,D,fa,x){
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
  own:{n:'His own blade',tier:2,as:'thrust',by:['slash','overhead'],fits:D=>!!D.wp.edge&&!D.wp.off&&D.wp.len>=14&&D.wp.len<=62&&!D.beast,plan(A,D,fa,x){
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
  pass:{n:'Cut in passing',tier:3,as:'slash',by:['slash','sweep'],room:96,plan(A,D,fa,x){
    const T=runIn(A,x-fa*70),T1=T+.07,Tp=T1+.15,Tk=Tp+.44,z=D.lane-9;
    return{Tk,Tfree:Tk+.26,Tend:Tk+.62,C:belly(D),endX:x+fa*92,
      a:[[0,'now','now'],[T,{x:x-fa*74,z,c:.68,l:.4,f:.36,b:-.42,th:.2},{h:[-.5,.3],w:2.85,o:[.4,.05],t:-.15},eOut],[T1,{x:x-fa*40,z,c:.68,l:.36,f:.5,b:-.44,th:.2},{...through(A,belly(D),30,.12),o:[-.2,.2],t:-.15},null],
        [Tp,{x:x+fa*88,z,c:.62,l:.36,f:.62,b:-.6,th:.2},{h:[.86,-.1],w:-.18,o:[-.5,.2],t:-.2},eOut],[Tk-.06,{x:x+fa*92,z,c:.62,l:.34,f:.6,b:-.58,th:.5},{h:[.86,-.06],w:-.14,o:[-.5,.24],t:-.18}],
        [Tk+.1,{x:x+fa*92,z,c:.84,l:.04,f:.42,b:-.4,th:.5},{h:[.55,.42],w:.9,o:[-.15,.35],t:.1},eOut],[Tk+.36,{x:x+fa*92,z,c:.86,l:.02,f:.36,b:-.36},{h:[.5,.45],w:.95,o:[-.1,.36],t:.12}],[Tk+.62,'guard','guard']],
      d:[[0,'now','now'],[T,{c:.86,l:.06},{h:[.2,-.55],w:-1.5,o:[.3,-.1]}],[T1+.03,{x,c:.86,l:.1},{h:[.3,-.5],w:-1.3,o:[.3,-.1],t:.05}],[T1+.11,{x:x+fa*3,c:.94,l:-.06},{h:[.45,-.2],w:-.6,o:[.3,.1],t:-.12},eOut],[Tk+.1,{x:x+fa*3,c:.94,l:-.04},{h:[.45,0],w:-.2,o:[.28,.2],t:-.1}]],
      ev:[[T-.02,()=>{A.flair={until:S.t+.3,ghost:true,next:0,from:S.t};}],[T1-.02,()=>S.hooks.sound('swoosh',1.4,{A})],[T1+.03,()=>{const c=belly(D)();streak(c,fa,D.dep);S.freeze=Math.max(S.freeze,.05);}],[Tp,()=>dust(A.p[FTF].x,A.gr(A.p[FTF].x),1,A.dep)]],
      dead(){const c=belly(D)();spray(D,c,-fa,20,1.1);spray(D,c,fa,14,1);
        dying(D,.5,[[.12,{x:x+fa*2,c:.86,l:.3},{h:[.22,.5],w:1,o:[.16,.46],t:.35},eOut],[.36,{x:x+fa*1,c:.48,l:.2,f:.02,b:-.5},{h:[.24,.6],w:1.3,o:[.16,.48],t:.4},eIn],[.5,{x,c:.46,l:.36},{h:[.24,.6],w:1.4,o:[.16,.5],t:.5}]],()=>push(D,-fa*60,10,TOP));}};}},
  over:{n:'Over his shoulder',tier:3,as:'thrust',by:['overhead','thrust'],room:74,plan(A,D,fa,x){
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
  throw:{n:'Thrown and pinned',fits:D=>D.beast!=='lizard',tier:3,as:'thrust',by:['sweep','overhead'],back:124,plan(A,D,fa,x){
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
  down:{n:'Held down',tier:1,down:true,as:'thrust',by:['thrust','overhead','slash','sweep'],plan(A,D,fa){
    const x=D.p[CHE].x,T=runIn(A,x-fa*52),T1=T+.15,T2=T1+.16,Tk=T2+.12,To=Tk+.26,z=D.dep-3,on=()=>{const c=core(D)();return{x:c.x-fa*3,y:c.y-D.body.torsoW*.6-3};};
    const two=()=>{const h=A.p[HAF],t=A.p[TIP],L=Math.hypot(t.x-h.x,t.y-h.y)||1;return{x:h.x-(t.x-h.x)/L*7,y:h.y-(t.y-h.y)/L*7};};
    return{Tk,Tfree:To+.18,Tend:To+.5,C:chest(D),
      a:[[0,'now','now'],[T,{x:x-fa*50,z,c:.84,l:.14,f:.3,b:-.3},{h:[.1,-.2],w:1.1,o:[.3,.1],t:.1},eOut],[T1,{x:x-fa*40,z,c:.93,l:.02,b:-.16,th:.95,kick:on},{h:[.3,-.5],w:1.4,o:two,t:.25},eOut],[T2,{x:x-fa*40,z,c:.95,l:-.06,b:-.16,th:.95,kick:on},{h:[.3,-.86],w:1.5,o:two,t:.35},eOut],
        [Tk,{x:x-fa*36,z,c:.78,l:.46,b:-.2,th:.95,kick:on},{...through(A,chest(D),46,1.42),o:two,t:.2},eIn],[To-.04,{x:x-fa*36,z,c:.78,l:.46,b:-.2,th:.95,kick:on},{...through(A,chest(D),46,1.42),o:two,t:.2}],
        [To+.12,{x:x-fa*42,z,c:.9,l:.06,b:-.2,th:.95,kick:on,kw:.7},{h:[.4,-.2],w:1,o:[.05,.1],t:.1},eOut],[To+.5,'guard','guard']],
      d:[[0,'now','now'],[Tk,'now','now']],
      ev:[[T1-.02,()=>{S.hooks.sound('thud',240);const c=chest(D)();dust(c.x,D.gr(c.x),.6,D.dep);for(const i of [CHE,PEL])D.p[i].py-=60*DT;for(const i of [KNF,KNB,HEAD])D.p[i].py+=90*DT;}],[Tk-.05,()=>S.hooks.sound('swoosh',1,{A})]],
      dead(){lay(D);const c=chest(D)();if(gore()){bleed(c,-fa,14,D.dep,.8);bleed(c,fa,10,D.dep,.8);}for(const i of [HEAD,HAF,HAB,KNF,KNB])D.p[i].py+=170*DT;after(.24,()=>spray(D,chest(D)(),fa,8,.6));}};}},
  haul:{n:'Hauled up',fits:D=>D.beast!=='lizard',tier:2,down:true,as:'thrust',by:['thrust','sweep','slash'],plan(A,D,fa){
    const x=D.p[CHE].x,px=D.p[PEL].x,s=Math.sign((x-px)*-fa)||1,T=runIn(A,x-fa*56),T1=T+.13,T2=T1+.3,Tk=T2+.2,To=Tk+.3,z=D.dep+4,col=()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y});
    return{Tk,Tfree:To+.16,Tend:To+.5,C:core(D),
      a:[[0,'now','now'],[T,{x:x-fa*56,z,c:.7,l:.3,f:.32,b:-.34},{h:[-.2,.4],w:1.4,o:[.6,.3],t:.15},eOut],[T1,{x:x-fa*46,z,c:.5,l:.62,f:.36,b:-.36,th:.5},{h:[-.3,.3],w:1.2,o:col,t:.1},eOut],[T1+.04,{x:x-fa*46,z,c:.5,l:.6,f:.36,b:-.36,th:.5},{h:[-.3,.3],w:1.1,o:col,t:.1}],
        [T2,{x:x-fa*60,z,c:.84,l:.04,f:.3,b:-.36},{h:[-.42,.3],w:.35,o:col,t:.2},sstep],[Tk-.1,{x:x-fa*62,z,c:.82,l:.02,f:.3,b:-.38},{h:[-.48,.28],w:.3,o:col,t:.22}],[Tk,{x:x-fa*56,z,c:.7,l:.24,f:.44,b:-.44},{...through(A,core(D),30,.24),o:col,t:.2},eIn],
        [To-.03,{x:x-fa*55,z,c:.72,l:.22,f:.42,b:-.42},{...through(A,core(D),28,.24),o:col,t:.25}],[To+.1,{x:x-fa*62,z,c:.84,l:-.04,f:.34,b:-.38},{h:[-.2,.2],w:.2,o:[.8,.2],t:.1},eOut],[To+.26,{x:x-fa*62,z,c:.86,l:.02},{h:[.5,.45],w:.95,o:[.1,.3],t:.05}],[To+.5,'guard','guard']],
      d:[[0,{x:px,c:.2,l:1.25*s,f:.3,b:-.3,th:.95},{h:[.3,.4],w:1,o:[.2,.4],t:0}],[T1+.02,{x:px,c:.2,l:1.25*s,f:.3,b:-.3,th:.95},{h:[.3,.4],w:1,o:[.2,.4],t:0}],[T2,{x,c:.54,l:-.02,f:.02,b:-.5,th:.14},{h:[.22,.5],w:.35,o:[.6,.02],t:-.3},sstep],[Tk+.1,{x,c:.54,l:-.04,f:.02,b:-.5,th:.14},{h:[.22,.5],w:.35,o:[.6,.02],t:-.35}]],
      ev:[[T1,()=>{D.downed=false;D.knockUntil=0;D.wasDown=false;D.motor=.75;D._fold=S.t+.95;D.station=clampSt(D,x);D.facing=-fa;S.hooks.sound('thud',150);}],[T1+.1,()=>{D.motor=1;}],[Tk-.05,()=>S.hooks.sound('swoosh',.9,{A})]],
      dead(){const c=core(D)();spray(D,{x:c.x+fa*14,y:c.y},fa,18,1);
        dying(D,To-Tk+.02,[[.09,{x,c:.54,l:.2,f:.02,b:-.5,th:.95},{h:[.5,.12],w:1.1,o:[.55,.06],t:.35},eOut],[To-Tk+.02,{x,c:.52,l:.12,f:.02,b:-.5,th:.95},{h:[.3,.4],w:1.2,o:[.3,.3],t:-.2}]],()=>push(D,fa*150,-20,TOP));}};}},
  glance:{n:'Without a look back',tier:3,down:true,as:'thrust',by:['slash','overhead','thrust'],room:58,plan(A,D,fa){
    const x=D.p[CHE].x,T=clamp(.12+Math.abs(x+fa*30-A.station)/520,.24,.5),T1=T+.12,Tk=T1+.12,To=Tk+.3,z=D.dep-10,ho=()=>{const c=chest(D)();return{x:c.x+fa*19,y:c.y-42};};
    return{Tk,Tfree:To+.12,Tend:To+.46,C:chest(D),endX:x+fa*52,
      a:[[0,'now','now'],[T,{x:x+fa*36,z,c:.9,l:.06,f:.3,b:-.3,th:.22},{h:[.25,.1],w:1.5,o:[.1,.4],t:.05},sstep],[T1,{x:x+fa*46,z,c:.93,l:.02,f:.28,b:-.3},{h:[-.05,-.12],w:2,o:[.12,.42],t:0},eOut],[Tk,{x:x+fa*46,z,c:.74,l:.08,f:.34,b:-.34},{h:ho,w:1.99,o:[.3,.3],t:-.05},eIn],
        [To-.03,{x:x+fa*46,z,c:.75,l:.06,f:.34,b:-.34},{h:ho,w:1.99,o:[.3,.3],t:-.05}],[To+.12,{x:x+fa*52,z,c:.9,l:.02,f:.28,b:-.3},{h:[.35,.2],w:1.5,o:[.1,.4],t:0},eOut],[To+.46,'guard','guard']],
      d:[[0,'now','now'],[Tk,'now','now']],
      ev:[[Tk-.05,()=>S.hooks.sound('swoosh',1,{A})]],
      dead(){lay(D);const c=chest(D)();if(gore()){bleed(c,-fa,16,D.dep,.9);bleed(c,fa,8,D.dep,.7);}for(const i of [HEAD,HAF,HAB,KNF,KNB])D.p[i].py+=170*DT;after(.28,()=>spray(D,chest(D)(),-fa,8,.6));}};}},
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
const used=[];
const tierOf=(n,last)=>n>=5?3:n>=3||last?2:n===2?1:0;
// room for him at x: on the floor, on his side of nothing, and nobody else standing there
function roomAt(A,D,x){if(x<34||x>W-34||Math.abs(clampSt(A,x,D.lane)-x)>3)return false;
  if(S.divs.length&&divOnSeg(D.station,D.lane,x,D.lane))return false;
  return!S.F.some(o=>o!==A&&o!==D&&!o.dead&&!o.gone&&Math.abs(o.lane-D.lane)<26&&Math.abs(o.station-x)<36);}
const plainBlow=T=>!!T&&!!T.fin&&!T.multi&&!T.lash&&!T.backT&&!T.through&&!T.stab&&!T.dirty&&!T.kick&&!T.stop&&!T.snare;
function canKill(A,D,res){const wp=A.wp;
  return FEEL.kills&&!S.warming&&A===hero()&&plainBlow(res&&res.tech)&&(res.out==='hit'||res.out==='crit')&&D.hp-res.dmg<=0&&!res.weaponHit&&!D.clinch&&!A.clinch&&!D.carry&&!D.mount&&!A.mount&&!D.perch&&
    wp.edge&&!wp.off&&wp.len>=44&&wp.len<=74&&!A.oneArm&&!A.armOff&&!A.pocketHand&&!tableBetween(A,D)&&!(S.divs.length&&divBetween(A,D));}
function fits(A,D,k,fa){const K=KILLS[k],x=D.station;if(!!K.down!==!!D.downed||(K.fits&&!K.fits(D)))return false;
  return(!K.room||roomAt(A,D,(K.down?D.p[CHE].x:x)+fa*K.room))&&(!K.back||roomAt(A,D,x-fa*K.back));}
function choose(A,D,kind,res){
  if(FEEL.force)return fits(A,D,FEEL.force,Math.sign(D.station-A.station)||A.facing)?FEEL.force:null;
  const c=chainSt(),n=(c.live?c.n:0)+1,last=foes().filter(f=>f!==D).length===0,tier=tierOf(n,last),fa=Math.sign(D.station-A.station)||A.facing;if(!tier)return null;
  const ok=KEYS.filter(k=>fits(A,D,k,fa));
  // this count's own kills first, the ones the picked blow leads to ahead of the rest, and the one longest unseen of those; the
  // count below when none of them fits here
  for(let t=tier;t>0;t--){const L=ok.filter(k=>KILLS[k].tier===t||(D.downed&&KILLS[k].tier<t));if(!L.length)continue;
    const age=k=>{const i=used.lastIndexOf(k);return i<0?99:used.length-1-i;},fresh=L.filter(k=>age(k)>0),M=fresh.length?fresh:L;
    if(!fresh.length&&t>1)continue;
    const w=k=>{const b=KILLS[k].by.indexOf(kind);return Math.min(age(k),6)+(b===0?3:b===1?2:0);};
    return M.sort((a,b)=>w(b)-w(a))[0];}
  return null;}

// ---------- into the exchange ----------
{const pa=planAttack;planAttack=function(A,D,kind,res,opts){
  const k=canKill(A,D,res)&&!(opts&&opts.res2)?choose(A,D,kind,res):null;if(!k)return pa.apply(this,arguments);
  used.push(k);if(used.length>12)used.shift();
  const K=KILLS[k],fa=Math.sign(D.station-A.station)||A.facing,x=D.station,r=elfRate(A);A.facing=fa;if(!D.downed)D.facing=-fa;
  const M=K.plan(A,D,fa,x),lastX=M.a.filter(q=>q[1]&&q[1].x!=null).pop()[1].x,endX=clampSt(A,M.endX!=null?M.endX:lastX,D.lane),a=track(A,M.a,endX),d=track(D,M.d),Tk=M.Tk,far={x:-9999,y:-9999},t0=S.t;
  // (the blow lands on the beat it is written for: the segment it is measured on is nowhere until then)
  const seg=()=>{const ex=S.game.ex,lt=S.t-(ex?ex.t0:t0);if(lt<Tk-.004)return[far,far];const C=M.C();return[C,C];};
  res.tech={...res.tech,name:K.n,knock:.01,fin:{type:'feel',name:K.n,knock:.01,K:M}};
  // (what a knock would have done to him and the furniture is the kill's own to show)
  // (the blow is of the kill's own kind: a Sweep that ends on the point does not throw his legs from under him)
  res.kind=K.as;res.knock=0;for(const q of ['table','wallRes','divRes','propDmg','drive','kd'])if(res[q])res[q]=q==='propDmg'?0:null;
  const ev=M.ev.map(e=>({t:e[0],fn:e[1]}));
  ev.push({t:M.Tfree-.02,fn:()=>{A.station=endX;A.lane=clamp(D.lane,DEP_MIN,DEP_MAX);}});
  const all=[a.body,a.arm,d.body,d.arm];for(const L of all)for(const q of L)q.t*=r;for(const e of ev)e.t*=r;
  const L=A._feelBlows||(A._feelBlows=[]);L.push('kill '+k);if(L.length>6)L.shift();
  if(FEEL.stat)FEEL.stat.kills=(FEEL.stat.kills||0)+1;FEEL.lastKill=k;
  A.animLast=null;A.spin=null;
  return{att:{t0:S.t,end:M.Tend*r,body:a.body,arm:a.arm,swing:true},react:{t0:S.t,end:M.Tend*r,body:d.body,arm:d.arm,quiet:true},Timp:(Tk)*r,Td:(Tk+.02)*r,Tend:M.Tend*r,strikeX:endX,
    Cfn:M.C,contactSeg:seg,contactVel:()=>({x:fa*300,y:0}),dash:Math.round(Math.abs(x-A.station)),theta:0,events:ev,tWind:Math.max(.05,Tk-.1)*r,vault:k==='over',around:false,slip:null,dir:fa,sec:null,anim:{variant:null,combo:null},feel:k,Tfree:M.Tfree};};}
{const fi=finisherImpact;finisherImpact=function(ex,A,D,res,C,fa){const F=res.tech.fin;if(!F||F.type!=='feel')return fi.apply(this,arguments);if(!D.dead)return;
  D.finName=F.name;D.finType='feel';D.finBy=A.name;D.action=null;
  for(const c of S.callouts)if(c.i===A.idx&&c.age<c.life-.12)c.age=c.life-.12;
  S.callouts.push({i:A.idx,text:F.name,age:0,life:1.6,dx:-A.facing*8,big:true});
  S.slowT=Math.max(S.slowT,foes().length?.3:.6);S.freeze=Math.max(S.freeze,.1);if(!S.warming)S.punch={x:prjX(C.x,D.dep),t:0};
  F.K.dead();S.hooks.sound('crit',30,gore()?{s:D.severed?'finish_neck':'finish_through'}:{A,D});S.hooks.fin(ex,{A,D,F});};}
// Flow goes on when the kill is done with, not in the middle of it
{const cf=considerFlow;considerFlow=function(ex,f){const r=cf.apply(this,arguments),P=ex&&ex.plan;if(P&&P.feel&&ex.openAt!=null&&ex.openFor===f)ex.openAt=Math.max(ex.openAt,ex.t0+P.Tfree);return r;};}

// ---------- to see them ----------
// Orrin, Hesk and Odile by turns in the empty street, and the kill asked for, one after another (their looks go by their names)
const REEL={L:[],i:0,at:0,on:false,step:0,auto:false,shown:0,man:null};
let sure=false;
{const ra=resolveAttack;resolveAttack=function(A,D,kind,op,T){if(!REEL.on||sure||A!==hero())return ra.apply(this,arguments);sure=true;try{return resolveForced(A,D,kind,op,T||pickTechnique(A,D,kind),'hit');}finally{sure=false;}};}
const MEN=[{name:'Orrin',seed:7201,weapon:'sword',skill:3,temper:'plain'},{name:'Hesk',seed:7233,weapon:'sword',skill:3,temper:'plain'},{name:'Odile',seed:7261,weapon:'dagger',skill:3,temper:'plain'},{seed:8133,weapon:'boneclub',skill:2,temper:'plain',beast:'goblin'},{seed:8101,weapon:'shiv',skill:2,temper:'plain',beast:'goblin'},{seed:6100,weapon:'glaive',skill:3,temper:'plain',beast:'lizard'}];
function stage(k){flowStart(0);S.cfg.n=1;S.cfg.crew=false;S.tableOn=k==='boot'&&REEL.shown%2===0;const m=MEN[REEL.man!=null?REEL.man:REEL.shown%3],{beast,name,...o}=m;Object.assign(S.cfg.foes[0],o);S.F=[];rosterBuild();for(const f of S.F)if(f.team===1){f.beast=beast||null;f.name=name||'A '+beast;}restart();
  const K=hero(),D=foes()[0];D.hp=1;K.station=D.station-190;K.lane=D.lane=92;K.dep=D.dep=92;resolveStations();startTurn(K.idx);if(KILLS[k].down){knockDown(D);D.p[CHE].px-=1.2*Math.sign(D.station-K.station);}}
// (a bar under it: which one it is, and the same again, the next one, or back to the fight)
let bar=null;
function barSync(){const on=REEL.on;document.body.classList.toggle('feel-reel',on);if(!bar){if(!on)return;const host=$('stageWrap')||$('wrap');bar=document.createElement('div');bar.id='feelReel';bar.setAttribute('role','group');bar.setAttribute('aria-label','Special kills');
    bar.innerHTML='<span></span><button type="button" data-r="again">Again</button><button type="button" data-r="next">Next</button><button type="button" data-r="close">Back</button>';
    bar.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;ensureAudio();const r=b.dataset.r;if(r==='close'){FEEL.again();return;}
      REEL.auto=false;if(r==='next')REEL.i++;REEL.i=(REEL.i+REEL.L.length)%REEL.L.length;play();});host.appendChild(bar);}
  bar.hidden=!on;if(on){const k=REEL.L[Math.max(0,REEL.i)],K=KILLS[k];bar.firstChild.innerHTML=K?`${K.n}<small>${REEL.i+1} of ${REEL.L.length}, Flow ×${[0,2,3,5][K.tier]}</small>`:'';}}
function play(){REEL.shown++;FEEL.force=REEL.L[REEL.i];stage(FEEL.force);REEL.step=1;REEL.at=performance.now()+900;barSync();}
// all of them, one after another, or from the one asked for, which waits to be told
function reel(L){const one=L&&L.length===1?L[0]:null;REEL.L=KEYS.slice();REEL.i=one?KEYS.indexOf(one):0;REEL.auto=!one;REEL.on=true;REEL.shown=0;play();}
FEEL.reel=reel;FEEL.reelOff=quiet=>{const was=REEL.on;REEL.on=false;FEEL.force=null;barSync();if(was&&!quiet)FEEL.again();};FEEL.REEL=REEL;FEEL.KILLS=KILLS;FEEL.used=used;
{const ho=S.hooks.over;S.hooks.over=function(){if(!REEL.on)return ho.apply(this,arguments);};}
V11UI.tick.push(()=>{if(!REEL.on||S.paused)return;const now=performance.now();
  if(REEL.step===1&&now>=REEL.at&&S.game.phase==='input'){const K=hero(),D=foes()[0],was=FEEL.kills;if(!D)return;FEEL.kills=true;command(K.idx,KILLS[FEEL.force].by[0]);FEEL.kills=was;REEL.step=2;REEL.at=now+3600;}
  else if(REEL.step===2&&now>=REEL.at){REEL.step=3;if(REEL.auto&&REEL.i<REEL.L.length-1){REEL.i++;play();}else REEL.auto=false;}});
})();
