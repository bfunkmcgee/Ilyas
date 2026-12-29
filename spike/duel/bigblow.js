// ===== THE BIG BLOW, AS A SEQUENCE (since V143; with spike/duel/duel.js; on the published page, not in test_page.html) =====
// The blow a man spends a turn winding up for, and that the player has spent one worrying about. It was one swing, over in under two seconds,
// whatever was done about it. Here it comes in three parts: he gets there and goes right up on his toes with it; it comes down, and what Ilyas
// chose to do about it is what is seen; and then the two of them are somewhere else than they were.
//                what works                                        what does not
//   Parry        he takes it, goes to one knee under it, and       the guard is beaten down with it, and he is booted off the end of it
//                lets it slide off on to the floor
//   Slip         it goes into the floor where he was, and stays    half out of the way of it: it spins him round
//                there, with his foot on it
//   Step back    it falls short; so does the one after it          it has the length for him, and takes him off his feet
//   Counter      in under it, and the arms stopped up there        the other one gets there first
//                (the cut back is the game's own, and a sequence of his follows)
//   Ward         it bursts on the light, and throws the man off    the light holds, and then it goes
// The dice, the damage, a fall, a break: all the game's, settled before any of it is drawn, as with his own sequences (spike/phrase/phrase.js,
// whose page, poses and planning this uses). Where it puts him into something, spike/duel/crash.js has the rest of it. A blow that kills him is still the game's own.
(function(){
'use strict';
const DU=window.DUEL,CH=window.CHOREO;if(!DU||!CH||!CH.big)return;
const {sheet,read,act,clash,blade,aside}=CH.big,{mix,chest,core,track,through,after,push,spray,grip}=FEEL.kit;
const BB=window.BIGBLOW={on:true,log:null,force:null,used:{}};
// from hip to hip as it lands, and how far along the weapon it lands: by what he has in his hands
const reach=A=>Math.max(62,A.arm*.62+A.wp.len*.66),along=A=>A.wp.len*.72,both=A=>A.wp.len>40?grip(A):[.36,-.62],low2=A=>A.wp.len>40?grip(A):[.2,.66];
const landed=r=>r.out==='hit'||r.out==='crit';
const has=A=>{const k=A.wp.base||A.wp.key||A.weaponKey;return k==='axe'?'axe':k==='sword'?'blade':A.wp.len>60?'spear':A.wp.len<40?'dagger':'club';};
// A weapon gets where it is sent a little after, by the weight of it, and the blow lands when it does and not before: from t1, when it is on
// its way, all but that one swing waits for it. (Measured: the weapon was some 45 units from the place as the blow landed there, and an axe
// never got to it; it is 15 now.) add: a blow from higher up has further to come
const LAG={spear:.025,axe:.11,blade:.07,club:.02,dagger:0};
function late(c,t1,add){const lg=LAG[has(c.A)]+(add||0);if(!(lg>0))return;let on=false;for(const q of c.a)if(q[0]>t1+1e-4){if(on)q[0]+=lg;on=true;}for(const q of c.d)if(q[0]>t1+1e-4)q[0]+=lg;for(const q of c.ev)if(q[0]>t1+1e-4)q[0]+=lg;c.t+=lg;c.Tk+=lg;}
// it meets the floor: k how hard
function floorHit(A,k){const q=A.p[TIP],y=A.gr(q.x);sparks({x:q.x,y:y-2},Math.round(10+10*k),'#ffd9a8',A.dep);dust(q.x,y,1.2*k,A.dep);dust(q.x+14,y,.8*k,A.dep);dust(q.x-14,y,.8*k,A.dep);S.hooks.sound('thud',360+140*k);S.shake=Math.max(S.shake,5+4*k);S.freeze=Math.max(S.freeze,.03+.02*k);}
const heavy=(p,D,col,n)=>{sparks(p,n||26,col||'#fff3cf',D.dep);flash(p,34,col||'#cfeaff',D.dep);S.shake=Math.max(S.shake,11);S.freeze=Math.max(S.freeze,.075);};
const sh=D=>()=>{const q=mix(D.p[CHE],D.p[HEAD],.12);return{x:q.x+D.facing*3,y:q.y};};

// ---------- he comes ----------
// a stride to get there, and the last of it up on his toes with the whole of him behind it
function comes(c){const{A,D,fa,z,R,dx}=c,x1=dx-fa*(R+14),T=clamp(.12+Math.max(0,(x1-c.ax)*fa)/540,.14,.5);
  c.at(.02,()=>S.hooks.sound('swoosh',.7,{A}));
  if(T>.2)c.me(T*.55,{x:lerp(c.ax,x1,.5),z,c:.74,l:.26,f:.56,b:-.5,th:.4},{h:[-.2,-.8],w:-2.2,o:c.two,t:.1},eOut);
  c.me(T,{x:x1,z,c:1,l:-.27,f:.3,b:-.34,th:.5,up:4},{h:[-.12,-1.05],w:-2.6,o:c.two,t:.14},eOut);
  c.him(T*.7,{x:dx,c:.76,l:.06,f:.4,b:-.38},{h:[.4,-.1],w:-.7,o:[.3,0],t:-.12});
  c.at(T-.03,()=>{dust(A.p[FTB].x,A.gr(A.p[FTB].x),1.1,A.dep);if(!reduceMotion)S.slowT=Math.max(S.slowT,.18);});c.me(T+.12,{x:x1+fa*3,z,c:1,l:-.3,f:.3,b:-.36,th:.5,up:5},{h:[-.14,-1.06],w:-2.68,o:c.two,t:.16});c.go(T+.13);}

// ---------- what comes of it ----------
const his=D=>()=>mix(D.p[HAF],D.p[TIP],.78);
// the blade up across it, a hand at each end
const roof=(c,t)=>c.him(t,{x:c.dx,c:.74,l:-.04,f:.4,b:-.42},{h:[.42,-.66],w:-.08,o:his(c.D),t:-.14},eOut);
// put on his back by it
function fall(D,fa,dx,v,t0){act(D,[[.08,{x:dx+fa*3,c:.46,l:.3,f:.22,b:-.5,th:.3},{h:[.3,.7],w:1.3,o:[.3,.5],t:.3},eOut],[t0||.2,{x:dx+fa*8,c:.44,l:-.2,f:.3,b:-.4,th:.3},{h:[.3,.3],w:.8,o:[.5,-.3],t:-.2}]],(t0||.2)+.04,true);
  after((t0||.2)+.03,()=>{push(D,fa*v,-40,{[CHE]:1.25,[HEAD]:1.35,[FTF]:.35,[FTB]:.35,[KNF]:.5,[KNB]:.5});});}
const S1={
// --- the parry ---
  knee:{ans:'parry',ok:true,n:'To one knee, and no further',do(c){const{A,D,fa,z,R,d1,dx}=c,bl=blade(D,.42);roof(c,.09);c.Tk=c.t+.12;c.C=bl;
    c.me(.115,{x:dx-fa*R,z,c:.86,l:.3,f:.5,b:-.44},{...through(A,bl,d1,.04),o:c.two,t:.08},eIn);c.at(.12,()=>{clash(bl(),D,1);heavy(bl(),D);for(const i of[FTF,FTB])dust(D.p[i].x,D.gr(D.p[i].x),1.1,D.dep);S.hooks.sound('thud',380);});
    // all his weight on it, and it does not go through
    c.me(.26,{x:dx-fa*(R-6),z,c:.74,l:.44,f:.54,b:-.48},{...through(A,bl,d1,.18),o:c.two,t:.12});c.me(.54,{x:dx-fa*(R-12),z,c:.66,l:.52,f:.54,b:-.5},{...through(A,bl,d1,.27),o:c.two,t:.16});
    for(const t of[.23,.31,.4,.48])c.at(t,()=>{sparks(bl(),6,'#fff3cf',D.dep);S.hooks.sound('clang',.28);S.shake=Math.max(S.shake,3);});
    // and then there is nothing under it to lean on
    c.at(.57,()=>S.hooks.sound('swoosh',1.4,{A}));c.me(.68,{x:dx-fa*(R-30),z,c:.5,l:.74,f:.58,b:-.54,th:.2},{h:[.5,.82],w:1.14,o:c.low,t:.1},eIn);c.at(.67,()=>floorHit(A,.9));c.me(.98,{x:dx-fa*(R-28),z,c:.5,l:.68,f:.58,b:-.54,th:.2},{h:[.46,.8],w:1.16,o:c.low,t:-.3});c.go(.98);
    const to=aside(c,26);c.slip=to;c.slipAt=.45;c.Dend=dx+fa*10;c.live=()=>act(D,[[.06,{x:dx+fa*2,c:.5,l:.06,f:.34,b:-.5,th:.2},{h:[.4,-.62],w:-.04,o:his(D),t:-.16},eOut],[.4,{x:dx+fa*4,c:.42,l:.12,f:.32,b:-.52,th:.2},{h:[.36,-.54],w:.05,o:his(D),t:-.1}],[.55,{x:dx+fa*6,z:to,c:.68,l:-.14,f:.34,b:-.42,th:.4},{h:[.2,-.7],w:1.15,o:[.3,-.1],t:.12},eOut],[.76,{x:dx+fa*10,z:to,c:.88,l:.05,f:.36,b:-.36},{h:[-.02,-.95],w:-2.15,o:[.36,-.1],t:.22},eOut],[1.0,{x:dx+fa*10,z:to,c:.88,l:.03,f:.36,b:-.36},{h:[-.04,-.96],w:-2.2,o:[.36,-.12],t:.24}],[1.25,'guard','guard']],1.26);}},
  broken:{ans:'parry',ok:false,n:'Straight down through his guard',do(c){const{A,D,fa,z,R,d1,dx}=c,bl=blade(D,.4),pt=sh(D);roof(c,.09);
    c.me(.115,{x:dx-fa*R,z,c:.86,l:.3,f:.5,b:-.44},{...through(A,bl,d1,.04),o:c.two,t:.08},eIn);c.at(.12,()=>{clash(bl(),D,1);heavy(bl(),D);});
    c.him(.12,{x:dx,c:.72,l:0,f:.4,b:-.42},{h:[.42,-.62],w:-.04,o:his(D),t:-.14});c.him(.22,{x:dx+fa*2,c:.54,l:.16,f:.36,b:-.48,th:.2},{h:[.34,.1],w:.7,o:[.4,-.1],t:.05},eIn);c.Tk=c.t+.215;c.C=pt;
    c.me(.21,{x:dx-fa*(R-10),z,c:.72,l:.46,f:.54,b:-.48},{...through(A,pt,d1,.46),o:c.two,t:.12},eIn);c.me(.44,{x:dx-fa*(R-10),z,c:.68,l:.5,f:.54,b:-.48},{...through(A,pt,d1,.54),o:c.two,t:.15});
    // and a boot to have it back
    c.me(.56,{x:dx-fa*(R-14),z,c:.82,l:-.1,f:.3,b:-.3,th:.3,kick:[.62,.5],kw:.8},{h:[.4,-.1],w:.6,o:c.two,t:.1},eOut);c.me(.66,{x:dx-fa*(R-20),z,c:.84,l:-.24,f:.3,b:-.3,th:.3,kick:()=>core(D)(),kw:1},{h:[.3,-.3],w:-.2,o:c.two,t:.1},eIn);c.at(.655,()=>{const q=core(D)();flash(q,20,'#fff1c9',D.dep);S.hooks.sound('thud',340);S.shake=Math.max(S.shake,7);S.freeze=Math.max(S.freeze,.05);if(!D.dead)spray(D,pt(),fa,10,.8);});
    c.me(.86,{x:dx-fa*(R-6),z,c:.84,l:.06,f:.44,b:-.36},{h:[.2,-.5],w:-1.7,o:c.two,t:.1},eOut);c.go(.86);
    const X=clampSt(D,dx+fa*54);c.Dend=c.kd?dx+fa*20:X;c.live=()=>{if(c.kd){act(D,[[.08,{x:dx+fa*2,c:.44,l:.34,f:.24,b:-.5,th:.3},{h:[.3,.7],w:1.3,o:[.3,.3],t:.3},eOut],[.43,{x:dx+fa*3,c:.42,l:.3,f:.24,b:-.5,th:.3},{h:[.3,.72],w:1.35,o:[.3,.3],t:.25}]],.46,true);after(.45,()=>push(D,fa*300,-60,{[CHE]:1.25,[HEAD]:1.3,[FTF]:.4,[FTB]:.4}));return;}
      act(D,[[.08,{x:dx+fa*2,c:.44,l:.34,f:.24,b:-.5,th:.3},{h:[.3,.7],w:1.3,o:[.3,.3],t:.3},eOut],[.43,{x:dx+fa*3,c:.42,l:.3,f:.24,b:-.5,th:.3},{h:[.3,.72],w:1.35,o:[.3,.3],t:.25}],[.56,{x:lerp(dx,X,.6),c:.6,l:-.5,f:.5,b:-.3,th:.5,up:5},{h:[.5,.1],w:.2,o:[.6,-.2],t:-.25},eOut],[.78,{x:X,c:.46,l:.3,f:.36,b:-.54,th:.2},{h:[.3,.5],w:.9,o:()=>({x:D.p[CHE].x-fa*16,y:D.gr(D.p[CHE].x)-4}),t:-.1},eOut],[1.02,{x:X,c:.5,l:.24,f:.36,b:-.5,th:.2},{h:[.3,.3],w:.5,o:[.2,.5],t:-.2}],[1.35,'guard','guard']],1.36);};}},
// --- the slip ---
  splits:{ans:'slip',ok:true,n:'Into the floor, and it stays there',do(c){const{A,D,fa,z,R,dx}=c,to=aside(c,34),dg=A.wp.len<=40;
    c.him(.05,{x:dx,c:.76,l:.04},{h:[.4,-.1],w:-.7,o:[.3,0],t:-.12});c.him(.19,{x:dx-fa*2,z:to,c:.84,l:-.18,f:.3,b:-.36,th:.5},{h:[.18,-.55],w:-1.85,o:[.34,.3],t:-.1},eOut);c.Tk=c.t+.165;c.C=chest(D);
    c.at(.06,()=>S.hooks.sound('swoosh',2,{A}));c.me(.19,{x:dx-fa*(R-24),z,c:dg?.42:.52,l:dg?.86:.68,f:.58,b:-.54,th:.2},{h:[.5,.84],w:1.12,o:c.low,t:.05},eIn);c.at(.185,()=>floorHit(A,1.7));
    c.me(.44,{x:dx-fa*(R-24),z,c:dg?.42:.5,l:dg?.82:.64,f:.58,b:-.54,th:.2},{h:[.48,.82],w:1.13,o:c.low,t:-.3});
    // one pull at it, and it does not come; and there is a boot on it
    c.me(.62,{x:dx-fa*(R-14),z,c:.62,l:.26,f:.64,b:-.58,th:.2},{h:[.5,.62],w:1.05,o:c.low,t:.2},eOut);c.at(.6,()=>S.hooks.sound('clang',.25));c.me(.78,{x:dx-fa*(R-22),z,c:.52,l:.54,f:.6,b:-.54,th:.2},{h:[.5,.78],w:1.12,o:c.low,t:-.35});c.me(1.0,{x:dx-fa*(R-12),z,c:.6,l:.22,f:.64,b:-.6,th:.2},{h:[.5,.6],w:1.04,o:c.low,t:-.1},eOut);c.go(1.0);
    const X=dx-fa*2,pin=()=>mix(A.p[HAF],A.p[TIP],dg?.6:.74);c.Dend=X;c.slip=to;c.slipAt=.2;c.live=()=>act(D,[[.16,{x:X,z:to,c:.84,l:-.1,f:.3,b:-.36,th:.5},{h:[.05,-.85],w:-2.1,o:[.36,0],t:.15},eOut],[.34,{x:X,z:to,c:.88,l:-.06,f:.3,b:-.32,th:.3,kick:pin,kw:1},{h:[-.05,-.8],w:-2.3,o:[.4,-.05],t:.25},eOut],[.72,{x:X,z:to,c:.86,l:0,f:.3,b:-.32,th:.3,kick:pin,kw:1},{h:[-.05,-.84],w:-2.3,o:[.4,-.05],t:.3}],[.88,{x:X+fa*6,z:to,c:.82,l:.04,f:.38,b:-.38},{h:[.1,-.6],w:-1.8,o:[.36,0],t:.15},eOut],[1.12,'guard','guard']],1.13);}},
  late:{ans:'slip',ok:false,n:'Half out of the way of it',do(c){const{A,D,fa,z,R,d1,dx}=c,to=aside(c,18),pt=()=>{const q=mix(D.p[CHE],D.p[HEAD],.05);return{x:q.x-D.facing*4,y:q.y};};
    c.him(.05,{x:dx,c:.76,l:.04},{h:[.4,-.1],w:-.7,o:[.3,0],t:-.12});c.him(.155,{x:dx,z:lerp(D.lane,to,.5),c:.82,l:-.06,f:.3,b:-.36,th:.4},{h:[.3,-.3],w:-1.4,o:[.3,.3],t:-.05},eOut);c.Tk=c.t+.15;c.C=pt;
    c.at(.05,()=>S.hooks.sound('swoosh',1.9,{A}));c.me(.145,{x:dx-fa*(R-6),z,c:.78,l:.4,f:.52,b:-.46},{...through(A,pt,d1,.4),o:c.two,t:.1},eIn);c.me(.21,{x:dx-fa*(R-12),z,c:.7,l:.5,f:.54,b:-.48},{...through(A,pt,d1*.95,.6),o:c.two,t:.12});c.at(.16,()=>{S.shake=Math.max(S.shake,10);S.freeze=Math.max(S.freeze,.08);});
    c.me(.36,{x:dx-fa*(R-22),z,c:.54,l:.66,f:.58,b:-.54,th:.2},{h:[.42,.8],w:1.3,o:c.low,t:.05},eOut);c.at(.34,()=>floorHit(A,.8));c.me(.62,{x:dx-fa*(R-20),z,c:.58,l:.54,f:.56,b:-.52,th:.2},{h:[.4,.7],w:1.2,o:c.low,t:-.25});c.me(.9,{x:dx-fa*(R+2),z,c:.84,l:.02,f:.42,b:-.36},{h:[.15,-.5],w:-1.8,o:c.two,t:.1},eOut);c.go(.9);
    const X=clampSt(D,dx+fa*44);c.slip=to;c.slipAt=.2;c.Dend=c.kd?dx+fa*16:X;c.live=()=>{if(!D.dead)spray(D,pt(),fa,12,.9);if(c.kd){fall(D,fa,dx,240,.16);return;}
      D.spin={t0:S.t+.03,t1:S.t+.36};act(D,[[.12,{x:dx+fa*8,z:to,c:.62,l:.5,f:.4,b:-.4,th:.3},{h:[.5,.2],w:.2,o:[-.6,-.1],t:.3},eOut],[.36,{x:lerp(dx,X,.8),z:to,c:.5,l:.6,f:.5,b:-.5,th:.3},{h:[-.3,.5],w:2.3,o:()=>({x:D.p[CHE].x-fa*20,y:D.gr(D.p[CHE].x)-4}),t:.2},eOut],[.66,{x:X,z:to,c:.52,l:.4,f:.4,b:-.52,th:.2},{h:[.1,.55],w:1.5,o:()=>({x:D.p[CHE].x-fa*18,y:D.gr(D.p[CHE].x)-4}),t:-.25}],[.9,{x:X,z:to,c:.74,l:.1,f:.36,b:-.42},{h:[.3,.2],w:.2,o:[.2,.4],t:-.1},sstep],[1.2,'guard','guard']],1.21);};}},
// --- the step back ---
  twice:{ans:'back',ok:true,n:'Twice, and both of them short',do(c){const{A,D,fa,z,R,dx}=c,X1=clampSt(D,dx+fa*32),X2=clampSt(D,dx+fa*70);
    c.him(.05,{x:dx,c:.68,l:.08},{h:[.4,-.1],w:-.7,o:[.3,0],t:-.1});c.him(.17,{x:X1,c:.86,l:-.34,f:.28,b:-.46,th:.4,up:9},{h:[.1,-.35],w:-1.5,o:[.55,-.35],t:-.12},eOut);c.Tk=c.t+.15;c.C=chest(D);
    c.at(.05,()=>S.hooks.sound('swoosh',2,{A}));c.me(.175,{x:dx-fa*(R-12),z,c:.58,l:.58,f:.6,b:-.54,th:.3},{h:[.6,.66],w:.98,o:c.low,t:.05},eIn);c.at(.17,()=>floorHit(A,1));
    // he does not stop for that: up off the floor with it, and after him
    c.me(.33,{x:X1-fa*(R+12),z,c:.56,l:.4,f:.62,b:-.5,th:.4},{h:[.32,.72],w:1.3,o:c.low,t:-.15},eOut);c.at(.34,()=>S.hooks.sound('swoosh',1.8,{A}));c.me(.46,{x:X1-fa*(R-14),z,c:.86,l:.12,f:.62,b:-.5,th:.4},{h:[.86,-.5],w:-.72,o:c.two,t:0},eIn);
    // and it takes him up on to his toes with it, and there is nobody there
    c.me(.62,{x:X1-fa*(R-24),z,c:.98,l:-.14,f:.5,b:-.4,th:.5,up:3},{h:[.12,-1.02],w:-2,o:c.two,t:.15},eOut);c.me(.84,{x:X1-fa*(R-22),z,c:.66,l:.36,f:.6,b:-.4,th:.2},{h:[.5,.2],w:.4,o:c.two,t:-.1},eOut);c.at(.82,()=>dust(A.p[FTF].x,A.gr(A.p[FTF].x),1,A.dep));c.go(.86);
    c.Dend=X2;c.live=()=>act(D,[[.07,{x:X1,c:.68,l:.02,f:.4,b:-.42,th:.2},{h:[.3,-.2],w:-1.1,o:[.4,-.1],t:-.05},eOut],[.19,{x:X1+fa*2,c:.7,l:-.06},{h:[.2,-.2],w:-1.1,o:[.5,-.2],t:-.15}],[.32,{x:lerp(X1,X2,.72),c:.86,l:-.5,f:.24,b:-.52,th:.4,up:7},{h:[-.15,0],w:-1,o:[.6,-.35],t:-.45},eOut],[.5,{x:X2,c:.56,l:.16,f:.44,b:-.52,th:.2},{h:[-.2,.2],w:2.6,o:()=>({x:D.p[CHE].x-fa*18,y:D.gr(D.p[CHE].x)-4}),t:-.2},eOut],[.78,{x:X2,c:.62,l:.2,f:.46,b:-.5,th:.2},{h:[-.25,-.1],w:-2.8,o:[.5,.1],t:-.15}],[1.08,'guard','guard']],1.09);after(.44,()=>{if(!D.dead)dust(D.p[FTB].x,D.gr(D.p[FTB].x),1,D.dep);});}},
  reaches:{ans:'back',ok:false,n:'It has the length for him',do(c){const{A,D,fa,z,R,d1,dx}=c,X1=clampSt(D,dx+fa*20),pt=core(D);
    c.him(.05,{x:dx,c:.68,l:.08},{h:[.4,-.1],w:-.7,o:[.3,0],t:-.1});c.him(.17,{x:X1,c:.86,l:-.3,f:.28,b:-.46,th:.4,up:7},{h:[.1,-.35],w:-1.5,o:[.55,-.35],t:-.12},eOut);c.Tk=c.t+.165;c.C=pt;
    c.at(.05,()=>S.hooks.sound('swoosh',2,{A}));c.me(.16,{x:X1-fa*(R+4),z,c:.64,l:.6,f:.72,b:-.6,th:.3},{...through(A,pt,Math.min(A.wp.len*.93,d1*1.25),.24),o:c.two,t:.1},eIn);c.at(.17,()=>{S.shake=Math.max(S.shake,10);S.freeze=Math.max(S.freeze,.08);});
    c.me(.3,{x:X1-fa*(R-4),z,c:.52,l:.7,f:.7,b:-.6,th:.2},{h:[.5,.78],w:1.05,o:c.low,t:.05},eOut);c.at(.29,()=>floorHit(A,.7));c.me(.6,{x:X1-fa*(R-2),z,c:.56,l:.58,f:.66,b:-.56,th:.2},{h:[.46,.7],w:1.05,o:c.low,t:-.3});c.me(.9,{x:X1-fa*(R+6),z,c:.84,l:.02,f:.42,b:-.36},{h:[.15,-.5],w:-1.8,o:c.two,t:.1},eOut);c.go(.9);
    const X=clampSt(D,dx+fa*86);c.Dend=c.kd?dx+fa*50:X;c.live=()=>{if(!D.dead)spray(D,pt(),fa,12,.9);if(c.kd){D.motor=.05;act(D,[[.12,{x:X1+fa*22,c:.7,l:-.6,f:.5,b:-.1,th:.6,up:9},{h:[.6,-.2],w:-.3,o:[.6,-.3],t:.2},eOut]],.14,true);after(.13,()=>push(D,fa*230,-50,{[CHE]:1.2,[HEAD]:1.2,[FTF]:.8,[FTB]:.8}));return;}
      act(D,[[.16,{x:lerp(X1,X,.55),c:.74,l:-.5,f:.5,b:-.16,th:.6,up:11},{h:[.6,-.1],w:-.2,o:[.6,-.3],t:.2},eOut],[.36,{x:X,c:.44,l:.12,f:.42,b:-.58,th:.2},{h:[.5,.3],w:.6,o:()=>({x:D.p[CHE].x-fa*4,y:D.gr(D.p[CHE].x)-4}),t:-.1},eIn],[.72,{x:X+fa*10,c:.42,l:.3,f:.4,b:-.56,th:.2},{h:[.4,.4],w:.7,o:()=>core(D)(),t:-.3},eOut],[1.0,{x:X+fa*10,c:.62,l:.2,f:.36,b:-.46,th:.2},{h:[.35,.2],w:.2,o:()=>core(D)(),t:-.2},sstep],[1.35,'guard','guard']],1.36);after(.34,()=>{if(!D.dead){dust(D.p[KNB].x,D.gr(D.p[KNB].x),1.3,D.dep);S.hooks.sound('thud',220);}});};}},
// --- the counter ---
  inside:{ans:'counter',ok:true,n:'In under it, before it comes down',do(c){const{A,D,fa,z,R,dx}=c,Xd=clampSt(D,dx-fa*Math.max(8,R-50)),el=()=>mix(A.p[ELF],A.p[HAF],.35);
    c.him(.045,{x:dx,c:.62,l:.2,f:.46,b:-.42},{h:[-.1,.1],w:2.8,o:[.4,-.2]},eOut);c.him(.14,{x:Xd,c:.66,l:.34,f:.5,b:-.48,th:.3},{h:[-.36,.2],w:2.75,o:el,t:.05},eOut);c.Tk=c.t+.14;c.C=el;
    c.me(.135,{x:dx-fa*R,z,c:.88,l:.18,f:.46,b:-.42},{h:[.5,-.8],w:-.7,o:c.two,t:.05},eIn);c.at(.14,()=>{const q=el();flash(q,24,'#fff1c9',D.dep);dust(D.p[FTB].x,D.gr(D.p[FTB].x),1.1,D.dep);S.hooks.sound('thud',330);S.shake=Math.max(S.shake,8);S.freeze=Math.max(S.freeze,.07);});
    // stopped up there, with nothing in front of him
    c.me(.32,{x:dx-fa*(R+2),z,c:.92,l:.06,f:.4,b:-.44},{h:[.42,-.92],w:-1,o:c.two,t:.2});c.me(.44,{x:dx-fa*(R+16),z,c:.94,l:-.3,f:.3,b:-.5,th:.4},{h:[.1,-1.05],w:-1.7,o:[.5,-.8],t:.3},eOut);c.me(.62,{x:dx-fa*(R+26),z,c:.76,l:-.26,f:.48,b:-.42},{h:[0,-.7],w:-2.1,o:[.6,-.3],t:.2},eOut);c.go(.5);
    c.Dend=Xd;c.live=()=>act(D,[[.08,{x:Xd,c:.68,l:.34,f:.5,b:-.48,th:.2},{h:[-.36,.2],w:2.75,o:el,t:.05}],[.18,{x:Xd-fa*2,c:.7,l:.3,f:.52,b:-.48,th:.2},{h:[-.36,.15],w:2.8,o:el,t:0}],[.3,{x:Xd-fa*8,c:.8,l:.3,f:.56,b:-.48,th:.3},{h:[-.4,.05],w:2.9,o:[1,-.4],t:.05},eOut],[.6,{x:Xd-fa*4,c:.78,l:.1,f:.46,b:-.42},{h:[-.3,-.2],w:-2.8,o:[.5,-.1],t:.05}],[.9,'guard','guard']],.91);}},
  first:{ans:'counter',ok:false,n:'The other one gets there first',do(c){const{A,D,fa,z,R,d1,dx}=c,Xd=clampSt(D,dx-fa*14),pt=sh(D);
    c.him(.045,{x:dx,c:.62,l:.2,f:.46,b:-.42},{h:[-.1,.1],w:2.8,o:[.4,-.2]},eOut);c.him(.14,{x:Xd,c:.7,l:.3,f:.52,b:-.46,th:.3},{h:[-.3,.3],w:2.6,o:[.5,-.3],t:.05},eOut);c.Tk=c.t+.135;c.C=pt;
    c.at(.04,()=>S.hooks.sound('swoosh',2,{A}));c.me(.13,{x:Xd-fa*R,z,c:.8,l:.38,f:.5,b:-.46},{...through(A,pt,d1,.36),o:c.two,t:.1},eIn);c.me(.4,{x:Xd-fa*(R-8),z,c:.7,l:.48,f:.52,b:-.48},{...through(A,pt,d1,.52),o:c.two,t:.14});c.at(.14,()=>{heavy(pt(),D,'#fff1c9',10);});
    c.me(.56,{x:Xd-fa*(R-4),z,c:.84,l:-.06,f:.3,b:-.3,th:.3,kick:[.6,.5],kw:.8},{h:[.3,-.2],w:-.3,o:c.two,t:.1},eOut);c.me(.66,{x:Xd-fa*(R-14),z,c:.84,l:-.22,f:.3,b:-.3,th:.3,kick:()=>chest(D)(),kw:1},{h:[.2,-.4],w:-.9,o:c.two,t:.1},eIn);c.at(.655,()=>{const q=chest(D)();flash(q,20,'#fff1c9',D.dep);S.hooks.sound('thud',320);S.shake=Math.max(S.shake,7);S.freeze=Math.max(S.freeze,.05);});c.me(.9,{x:Xd-fa*R,z,c:.86,l:.04,f:.42,b:-.36},{h:[.1,-.6],w:-2,o:c.two,t:.12},eOut);c.go(.9);
    const X=clampSt(D,dx+fa*44);c.Dend=c.kd?dx+fa*14:X;c.live=()=>{if(!D.dead)spray(D,pt(),fa,12,.9);const prop=()=>({x:D.p[CHE].x-fa*22,y:D.gr(D.p[CHE].x)-30});if(c.kd){act(D,[[.1,{x:Xd+fa*2,c:.42,l:.44,f:.24,b:-.5,th:.2},{h:[.45,.5],w:1.5,o:[.2,.5],t:.35},eOut],[.51,{x:Xd+fa*2,c:.4,l:.4,f:.24,b:-.5,th:.2},{h:[.45,.52],w:1.52,o:[.2,.5],t:.3}]],.54,true);after(.53,()=>push(D,fa*320,-60,{[CHE]:1.25,[HEAD]:1.3,[FTF]:.4,[FTB]:.4}));return;}
      act(D,[[.1,{x:Xd+fa*2,c:.42,l:.44,f:.24,b:-.5,th:.2},{h:prop,w:1.5,o:[.2,.5],t:.35},eOut],[.51,{x:Xd+fa*2,c:.4,l:.4,f:.24,b:-.5,th:.2},{h:prop,w:1.52,o:[.2,.5],t:.3}],[.66,{x:lerp(Xd,X,.6),c:.62,l:-.5,f:.5,b:-.3,th:.5,up:4},{h:[.5,.1],w:.3,o:[.6,-.2],t:-.25},eOut],[.88,{x:X,c:.46,l:.3,f:.36,b:-.54,th:.2},{h:[.3,.5],w:.9,o:()=>({x:D.p[CHE].x-fa*16,y:D.gr(D.p[CHE].x)-4}),t:-.15},eOut],[1.14,{x:X,c:.6,l:.2,f:.36,b:-.46,th:.2},{h:[.3,.2],w:.3,o:[.2,.4],t:-.2},sstep],[1.45,'guard','guard']],1.46);};}},
// --- the ward ---
  light:{ans:'ward',ok:true,n:'It breaks on the light',do(c){const{A,D,fa,z,R,d1,dx}=c,pm=()=>D.p[HAB];c.him(.09,{x:dx,c:.76,l:.12,f:.5,b:-.44,th:.2},{h:[-.36,.25],w:2.6,o:[.62,-.74],t:-.12},eOut);c.Tk=c.t+.12;c.C=pm;
    c.at(.02,()=>S.hooks.sound('swoosh',2,{A}));c.me(.115,{x:dx-fa*(R+8),z,c:.86,l:.3,f:.5,b:-.44},{...through(A,pm,d1,.05),o:c.two,t:.08},eIn);c.at(.12,()=>{const q=pm();heavy(q,D,'#ffe299',38);flash(q,64,'#ffe299',D.dep);S.freeze=Math.max(S.freeze,.1);if(!reduceMotion)S.slowT=Math.max(S.slowT,.14);S.hooks.sound('clang',1.4);S.hooks.sound('thud',420);D.flare=Math.max(D.flare||0,1.6);});
    // and it throws him off
    c.me(.21,{x:dx-fa*(R+24),z,c:.98,l:-.44,f:.2,b:-.52,th:.5,up:7},{h:[.02,-1.05],w:-2.4,o:[.6,-.75],t:.3},eOut);c.me(.42,{x:dx-fa*(R+62),z,c:.56,l:-.2,f:.56,b:-.42,th:.2},{h:[-.4,-.2],w:-2.8,o:[.6,.1],t:.2},eOut);c.at(.4,()=>{for(const i of[FTF,FTB])dust(A.p[i].x,A.gr(A.p[i].x),1.2,A.dep);S.hooks.sound('thud',200);});c.me(.72,{x:dx-fa*(R+68),z,c:.52,l:.34,f:.5,b:-.5,th:.2},{h:[.2,.6],w:1.3,o:[.1,.6],t:-.25},eOut);c.go(.74);
    const X=clampSt(D,dx+fa*18);c.Dend=X;c.live=()=>act(D,[[.07,{x:dx+fa*7,c:.62,l:.16,f:.52,b:-.52,th:.2},{h:[-.36,.3],w:2.6,o:[.66,-.68],t:-.12},eOut],[.42,{x:X,c:.68,l:.14,f:.52,b:-.5,th:.2},{h:[-.36,.28],w:2.6,o:[.7,-.62],t:-.08}],[.7,{x:X,c:.86,l:.02,f:.4,b:-.38},{h:[-.1,.35],w:1.9,o:[.62,-.2],t:.05},sstep],[1.02,'guard','guard']],1.03);}},
  shatters:{ans:'ward',ok:false,n:'The light holds, and then it goes',do(c){const{A,D,fa,z,R,d1,dx}=c,pm=()=>D.p[HAB],pt=chest(D);c.him(.09,{x:dx,c:.76,l:.12,f:.5,b:-.44,th:.2},{h:[-.36,.25],w:2.6,o:[.62,-.74],t:-.12},eOut);
    c.at(.02,()=>S.hooks.sound('swoosh',2,{A}));c.me(.115,{x:dx-fa*(R+6),z,c:.86,l:.3,f:.5,b:-.44},{...through(A,pm,d1,.05),o:c.two,t:.08},eIn);c.at(.12,()=>{const q=pm();heavy(q,D,'#ffe299',22);S.hooks.sound('clang',1.2);D.flare=Math.max(D.flare||0,1.4);});
    c.him(.14,{x:dx+fa*3,c:.66,l:.14,f:.5,b:-.48,th:.2},{h:[-.36,.28],w:2.6,o:[.56,-.66],t:-.1});c.him(.31,{x:dx+fa*6,c:.52,l:.16,f:.46,b:-.52,th:.2},{h:[-.34,.34],w:2.6,o:[.44,-.5],t:-.05});c.me(.31,{x:dx-fa*(R-4),z,c:.74,l:.46,f:.54,b:-.5},{...through(A,pm,d1,.2),o:c.two,t:.14});for(const t of[.19,.25])c.at(t,()=>{sparks(pm(),9,'#ffe299',D.dep);S.shake=Math.max(S.shake,4);});
    c.Tk=c.t+.36;c.C=pt;c.at(.33,()=>{const q=pm();sparks(q,34,'#fff1c9',D.dep);flash(q,54,'#ffe299',D.dep);S.hooks.sound('glass',.9);});c.me(.355,{x:dx-fa*(R-14),z,c:.64,l:.58,f:.58,b:-.52},{...through(A,pt,d1,.46),o:c.two,t:.12},eIn);c.at(.365,()=>{S.shake=Math.max(S.shake,11);S.freeze=Math.max(S.freeze,.08);});
    c.me(.52,{x:dx-fa*(R-20),z,c:.54,l:.66,f:.58,b:-.54,th:.2},{h:[.44,.8],w:1.25,o:c.low,t:.05},eOut);c.at(.5,()=>floorHit(A,.7));c.me(.78,{x:dx-fa*(R-18),z,c:.56,l:.56,f:.56,b:-.52,th:.2},{h:[.42,.7],w:1.2,o:c.low,t:-.3});c.me(1.04,{x:dx-fa*(R+2),z,c:.84,l:.02,f:.42,b:-.36},{h:[.15,-.5],w:-1.8,o:c.two,t:.1},eOut);c.go(1.04);
    const X=clampSt(D,dx+fa*72);c.Dend=c.kd?dx+fa*36:X;c.live=()=>{if(!D.dead)spray(D,pt(),fa,12,.9);if(c.kd){fall(D,fa,dx,330,.12);return;}
      act(D,[[.14,{x:lerp(dx,X,.6),c:.72,l:-.54,f:.5,b:-.16,th:.6,up:8},{h:[.5,0],w:.1,o:[.7,-.5],t:.2},eOut],[.34,{x:X,c:.44,l:.16,f:.42,b:-.58,th:.2},{h:[.4,.4],w:.8,o:()=>({x:D.p[CHE].x-fa*10,y:D.gr(D.p[CHE].x)-4}),t:-.05},eIn],[.74,{x:X+fa*8,c:.44,l:.3,f:.4,b:-.56,th:.2},{h:[.35,.45],w:.8,o:[.1,.55],t:-.3},eOut],[1.02,{x:X+fa*8,c:.64,l:.18,f:.36,b:-.46,th:.2},{h:[.32,.2],w:.2,o:[.2,.4],t:-.2},sstep],[1.35,'guard','guard']],1.36);after(.32,()=>{if(!D.dead){dust(D.p[KNB].x,D.gr(D.p[KNB].x),1.2,D.dep);S.hooks.sound('thud',200);}});};}},
};
// where it puts him into something: when he leaves the floor after it lands, from where, and what he does till then
const SENT={
  broken:c=>[.44,c.dx+c.fa*3,[[.08,{x:c.dx+c.fa*2,c:.44,l:.34,f:.24,b:-.5,th:.3},{h:[.3,.7],w:1.3,o:[.3,.3],t:.3},eOut],[.42,{x:c.dx+c.fa*3,c:.42,l:.3,f:.24,b:-.5,th:.3},{h:[.3,.72],w:1.35,o:[.3,.3],t:.25}]]],
  first:c=>[.52,c.dx-c.fa*12,[[.1,{x:c.dx-c.fa*12,c:.42,l:.44,f:.24,b:-.5,th:.2},{h:[.45,.5],w:1.5,o:[.2,.5],t:.35},eOut],[.5,{x:c.dx-c.fa*12,c:.4,l:.4,f:.24,b:-.5,th:.2},{h:[.45,.52],w:1.52,o:[.2,.5],t:.3}]]],
  late:c=>[.1,c.dx,[]],reaches:c=>[.08,c.dx+c.fa*20,[]],shatters:c=>[.08,c.dx+c.fa*6,[]]};
for(const k in S1)S1[k].k=k;BB.S=S1;
// no answer in him (broken, or caught by surprise): what came of it says which it is most like
const LIKE=res=>landed(res)?'late':res.out==='block'?'knee':'splits';
function pick(D,res){if(BB.force)return S1[BB.force];const a=D.react==='turn'?'slip':D.react,ok=!landed(res);for(const k in S1)if(S1[k].ans===a&&S1[k].ok===ok)return S1[k];return S1[LIKE(res)];}

// what a sequence of theirs hands the game (spike/duel/blows.js, their ordinary blows, uses it too). c: the sheet, filled in. o: Tend when it is
// all over, out how long he takes back to his guard, log what was played
CH.big.stage=function(A,D,res,c,o){const r=elfRate(A),fa=c.fa,miss=c.miss,Tk=c.Tk,Tend=o.Tend,endX=c.ax;c.a.push([c.t+o.out,'guard','guard',sstep]);const a=track(A,c.a,endX),d=track(D,c.d),far={x:-9999,y:-9999},t0=S.t;
  const seg=()=>{const ex=S.game.ex,lt=S.t-(ex?ex.t0:t0);if(lt<Tk-.004)return[far,far];const C=c.C();return[C,C];};
  const ev=c.ev.map(e=>({t:e[0],fn:e[1]}));if(c.slam&&c.slam.P)ev.push({t:Tk-.012,fn:()=>{CRASH.held=c.slam.P;}});ev.push({t:Tk-.02,fn:()=>{D.station=clampSt(D,D.p[PEL].x);}});ev.push({t:c.t-.02,fn:()=>{A.station=clampSt(A,endX,D.lane);A.lane=clamp(c.z,DEP_MIN,DEP_MAX);resyncSides();}});
  if(c.fum)ev.push({t:Tk+.05,fn:()=>{spendFoot(A,FOOT_HIT);popup(A,'Fumble','#c9d0f5',null,20);const ex=S.game.ex;if(ex)considerOpening(ex,D,A,'fumble');}});ev.sort((x,y)=>x.t-y.t);
  for(const L of[a.body,a.arm,d.body,d.arm])for(const k of L)k.t*=r;for(const k of ev)k.t*=r;
  A._two=o.two||A.wp.len>60?S.t+(Tend+.2)*r:0;if(o.say)o.say(Tend);CH.log={...o.log,Tk,Tend,m:c.m,wound:!miss,miss,out:c.out,ans:c.ans,kd:c.kd,big:true};A.animLast=null;A.spin=null;
  const live=()=>{if(!c.slam)D.station=clampSt(D,c.Dend);if(c.slip!=null){const to=c.slip;D.laneT=S.t;after(c.slipAt||.3,()=>{if(!D.dead)D.lane=to;});}c.live();};
  return{att:{t0:S.t,end:Tend*r,body:a.body,arm:a.arm,swing:true},react:{t0:S.t,end:Tend*r,body:d.body,arm:d.arm,quiet:true},Timp:Tk*r,Td:(Tk+.02)*r,Tend:Tend*r,strikeX:endX,Cfn:c.C,contactSeg:seg,contactVel:()=>({x:fa*300,y:0}),
    dash:Math.round(Math.abs(D.station-A.station)),theta:0,events:ev,tWind:.1*r,vault:false,around:false,slip:c.slip,dir:fa,sec:null,anim:{variant:null,combo:null},feel:'phrase',miss,live,elf:null,quick:res.out==='dodge'?Tk-.12:null,Tfree:c.t,rigidFrom:null};};
// A spear and an axe are held with both hands. The second one used to trail behind a quick swing, off the haft: it is held to it here, and slides
// along it as the swing needs.
{const so=solve;solve=function(f){so.apply(this,arguments);if(!(f._two>S.t)||f.dead||f.downed||f.severed||!f.wp.off)return;const p=f.p,h=p[HAB],a=p[HAF],t=p[TIP],L=Math.hypot(t.x-a.x,t.y-a.y)||1,ux=(t.x-a.x)/L,uy=(t.y-a.y)/L,s=clamp((h.x-a.x)*ux+(h.y-a.y)*uy,f.wp.off*1.1,-6);
  // (the haft gives as the hand does, each by its weight: pulled one way only, it would carry him off the floor)
  const ex=a.x+ux*s-h.x,ey=a.y+uy*s-h.y,k=.8/(h.im+a.im);h.x+=ex*k*h.im;h.y+=ey*k*h.im;a.x-=ex*k*a.im;a.y-=ey*k*a.im;};}
CH.big.kit={has,late,LAG,reach,along,both,low2,landed,floorHit,heavy,his,fall};
// ---------- the plan ----------
const able=(A,D,res,opts)=>CH.on&&BB.on&&!(DU.slips&&DU.slips(D,res))&&!S.warming&&DU.live()&&D===hero()&&A.team===1&&!!A._duB&&!A.clinch&&!D.clinch&&!D.downed&&!A.mount&&!D.mount&&!D.oneArm&&!(opts&&opts.res2)&&!res.weaponHit&&!A.wp.unarmed&&!A.wp.gun&&['hit','crit','block','dodge','fumble'].includes(res.out)&&
  !(landed(res)&&(D.hp-res.dmg<=0||!CH.big.canCrash(res)))&&!tableBetween(A,D)&&!(S.divs.length&&divBetween(A,D));
{const pa=planAttack;planAttack=function(A,D,kind,res,opts){if(!able(A,D,res,opts))return pa.apply(this,arguments);
  const fa=Math.sign(D.station-A.station)||A.facing;A.facing=fa;D.facing=-fa;const miss=!landed(res),q=pick(D,res),c=sheet(A,D,read(A,D,res),'overhead');
  Object.assign(c,{pace:CH.brisk?.92:1,R:reach(A),d1:along(A),two:both(A),low:low2(A),z:D.lane-4,kd:!!res.kd&&!miss,wound:!miss,miss,out:res.out,ans:D.react||null,slip:null,fum:res.out==='fumble',K:0});c.ax=A.p[PEL].x;
  c.slam=miss?null:CH.big.way(c,res,c.dx);comes(c);const t1=c.t;q.do(c);late(c,t1,.03);if(c.slam){const[t0,x0,pre]=SENT[q.k](c);c.slip=null;c.live=()=>{if(!D.dead)spray(D,c.C(),fa,12,.9);CH.big.crash(c,pre,t0,x0);};}BB.used[q.k]=(BB.used[q.k]||0)+1;
  // (what the blow would have done to where they stand is in the sequence)
  if(!miss&&!c.slam)res.knock=0;
  return CH.big.stage(A,D,res,c,{Tend:Math.max(c.t+(CH.brisk?.26:.36),c.Tk+(CH.brisk?1:1.2)+(c.slam?.35:0)),out:CH.brisk?.26:.36,log:{beats:['comes',q.k],log:[['He comes with all of it','',0],[q.n,'',+t1.toFixed(2)]]},say:Tend=>BB.log={k:q.k,n:q.n,ans:c.ans,out:c.out,kd:c.kd,t1,Tk:c.Tk,Tend}});};}
// while the player makes up his mind (time all but stops, sk_react.js) he is on his way up with it, and not only drawing it back
{const tp=tellPose;tellPose=function(A){const D=DU.live()&&A._duB?hero():null;if(!D||A.mount||A.clinch||A.wp.gun||A.wp.unarmed)return tp.apply(this,arguments);const fa=Math.sign(D.station-A.station)||A.facing,x=A.station+fa*clamp(Math.abs(D.station-A.station)-reach(A)-22,0,40),k=track(A,[[0,'now','now'],[.3,{x,c:.98,l:-.24,f:.34,b:-.36,th:.5,up:2},{h:[-.1,-1.03],w:-2.55,o:both(A),t:.14},eOut]]);
  A.action={t0:S.t,end:.3,body:k.body,arm:k.arm};};}
})();
