// ===== THEIR ORDINARY BLOWS, AS SHORT SEQUENCES (since V143; with spike/duel/duel.js; on the published page, not in test_page.html) =====
// Each was one swing. Now it has a beginning, which is the man's own, a middle, which is what Ilyas did about it, and an end, which shows how
// it left the man; it is made up on the spot out of those three and the four blows there are. It is kept to about a second, so that the blow he
// spends a turn winding up for (spike/duel/bigblow.js) is still the one that stops the room.
//   the start     by what is in his hands and how far off he is, and never the same one twice running
//     spear   a flick at the eyes; the shaft across his blade; a stamp, and nothing comes; pushed off with the shaft, to have the room
//     dagger  low, one way and then the other; two quick ones, both turned; the blade slapped aside with the empty hand; a skip in
//     club    a swing that misses, and round with it into the next; a clout at the blade; a run with it over his head
//     blade   (a machete) across and back as through the maize; dirt off the flat of it at his eyes; his blade knocked up out of the way
//     axe     (a felling axe) short into the ground and hauled out; its head hooked over his blade and dragged; shoved off with the haft
//   the middle    down on him, across him (or up), straight at him or at his legs, against the parry, the slip, the step back, the counter or the
//                 ward, and whether it works: down, he takes it on the blade and it slides off; across, he is under it; straight, it goes past
//                 him; at the legs, he is over it; and so on (WORKS, FAILS)
//   the end       it came to nothing: the spear is dragged back, the dagger man is on past with a hand to the floor, the club takes its man with it
//                 it landed: she is back at the end of it, he is off again, and it goes on the shoulder
// The dice, the damage, a fall: the game's, settled before any of it is drawn. Where one puts him into something, spike/duel/crash.js has the rest of it.
// A blow that kills him is still the game's own, and so is anything done at arm's length with no weapon in it.
(function(){
'use strict';
const DU=window.DUEL,CH=window.CHOREO;if(!DU||!CH||!CH.big||!CH.big.stage)return;
const {sheet,read,act,clash,blade,aside,stage}=CH.big,{reach,along,both,landed,floorHit,his,fall}=CH.big.kit,{mix,chest,core,through,after,push,spray}=FEEL.kit;
const BL=window.BLOWS={on:true,log:null,lead:null,rise:null,used:{}};
const HAS=CH.big.kit.has,LONG=h=>h==='spear'||h==='axe';
// (a floor there is dirt to be had off)
const DIRT=()=>typeof SFX_FLOOR!=='undefined'&&SFX_FLOOR[S.arenaKey]==='dirt';
const shin=D=>()=>mix(D.p[FTF],D.p[KNF],.42),shoulder=D=>()=>{const q=mix(D.p[CHE],D.p[HEAD],.12);return{x:q.x+D.facing*3,y:q.y};},still=f=>{const q=f();return()=>q;},whoosh=(c,v)=>S.hooks.sound('swoosh',v||1.6,{A:c.A});
// earth thrown from a to b: small dark clods, and no light in them
function clods(a,b,dep,n,t){const v=1/(33*DT*(1-Math.pow(.97,(t||.16)/DT)));for(let i=0;i<n;i++)S.dusts.push({x:a.x+(simRand()-.5)*10,y:a.y-simRand()*6,d:dep+(simRand()-.5)*6,vx:(b.x-a.x+(simRand()-.5)*26)*v*(.7+simRand()*.45),vy:(b.y-a.y+(simRand()-.5)*30)*v*(.75+simRand()*.45),r:1.4+simRand()*2.8,age:0,life:.3+simRand()*.25,c:i%3?'rgba(74,58,42,.95)':'rgba(128,106,78,.9)'});}
const spot=(p,D,n,col)=>{sparks(p,n||9,col||'#fff3cf',D.dep);S.hooks.sound('clang',.55);};
// ---------- the four blows ----------
// b,h: drawn back for it. on: as it lands, w the angle it lands at, pt where on him. gb,gh: gone through with
const K={
  overhead:{b:{c:.92,l:-.2,f:.32,b:-.36,th:.4},h:{h:[-.1,-1],w:-2.45,t:.1},on:{c:.8,l:.34,f:.5,b:-.44},w:.28,pt:shoulder,gb:{c:.62,l:.52,f:.55,b:-.5,th:.2},gh:{h:[.48,.74],w:1.12,t:.05},floor:.5},
  slash:{b:{c:.8,l:-.16,f:.36,b:-.38,th:.3},h:{h:[-.38,-.4],w:-2.55,t:.05},on:{c:.78,l:.24,f:.5,b:-.44},w:-.04,pt:chest,gb:{c:.7,l:.36,f:.55,b:-.46,th:.2},gh:{h:[.6,.42],w:.8,t:.05}},
  rise:{b:{c:.64,l:.12,f:.42,b:-.42,th:.2},h:{h:[-.4,.3],w:2.7,t:-.05},on:{c:.84,l:.1,f:.5,b:-.42},w:-.1,pt:chest,gb:{c:.96,l:-.14,f:.46,b:-.42,th:.4},gh:{h:[.34,-.86],w:-1.4,t:.1}},
  thrust:{b:{c:.74,l:-.12,f:.34,b:-.46,th:.3},h:{h:[-.36,.02],w:-.04,t:0},on:{c:.68,l:.36,f:.68,b:-.6,th:.2},w:.03,pt:chest,tip:true,gb:{c:.66,l:.42,f:.7,b:-.6,th:.2},gh:{h:[.86,.04],w:.08,t:0}},
  sweep:{b:{c:.64,l:.08,f:.42,b:-.44,th:.2},h:{h:[-.42,.2],w:2.75,t:0},on:{c:.5,l:.34,f:.55,b:-.54,th:.2},w:.4,pt:shin,gb:{c:.48,l:.36,f:.56,b:-.56,th:.2},gh:{h:[.72,.46],w:.42,t:-.05}}};
// (an axe is not taken so far back: from there it comes down behind him)
const heavyBack=k=>({...k,h:{...k.h,w:k.h.w*.74}});
const short=k=>({...k,on:{...k.on,l:k.on.l*.7},gb:{...k.gb,l:k.gb.l*.8}});
const at=(c,o,d)=>({x:c.dx-c.fa*(c.R+(d||0)),z:c.z,...o});
const back=(c,T,d)=>c.me(T,at(c,c.k.b,d==null?14:d),{...c.k.h,o:c.two},eOut);
// it lands: the weapon through pt, at angle w
function lands(c,T,pt,w,d){c.at(Math.max(0,T-.08),()=>whoosh(c,c.kind==='overhead'?1.8:1.5));c.me(T,at(c,c.k.on,d||0),{...through(c.A,pt,c.d1,w==null?c.k.w:w),o:c.two,t:.08},eIn);}
const on=(c,T,d,b,h)=>c.me(T,at(c,b||c.k.gb,d==null?-12:d),{...(h||c.k.gh),o:c.two},eOut);

// ---------- how he starts ----------
// go: what makes it the one to pick, by how far off he is (g) and which blow is coming. Each leaves him drawn back for the blow
const L={
  flick:{by:'spear',n:'the point at his eyes',go:(c,g)=>g>c.R+14?2:0,do(c){const{D}=c,eye=still(()=>({x:D.p[HEAD].x-c.fa*13,y:D.p[HEAD].y+2}));c.near(.14,40,{c:.8,l:.02,f:.4,b:-.42},{h:[-.1,-.2],w:-.12});c.at(.12,()=>whoosh(c,1.2));
    c.me(.22,at(c,{c:.76,l:.24,f:.6,b:-.5,th:.2},24),{...through(c.A,eye,c.A.wp.len*.97,-.12),o:c.two,t:0},eIn);c.him(.14,{x:c.dx,c:.8,l:.02},{h:[.36,-.2],w:-.8,o:[.3,-.1],t:0});c.him(.24,{x:c.dx+c.fa*5,c:.82,l:-.26,f:.36,b:-.42},{h:[.3,-.36],w:-1.3,o:[.36,-.3],t:-.24},eOut);back(c,.37);c.go(.37);}},
  rap:{by:'spear',n:'the shaft across his blade',go:(c,g)=>c.kind!=='sweep'?1.8:.6,do(c){const bl=blade(c.D,.6);c.near(.13,16,{c:.82,l:-.04,f:.36,b:-.4},{h:[.1,-.55],w:-1.3});c.him(.16,{x:c.dx,c:.78,l:.02},{h:[.42,-.2],w:-.7,o:[.3,-.1],t:0});c.me(.21,at(c,{c:.74,l:.18,f:.46,b:-.44},10),{...through(c.A,bl,c.A.wp.len*.6,.24),o:c.two,t:.05},eIn);
    c.at(.21,()=>{clash(bl(),c.D);S.shake=Math.max(S.shake,2);});c.him(.3,{x:c.dx+c.fa*2,c:.76,l:.08},{h:[.4,.34],w:.9,o:[.36,-.3],t:.05},eOut);back(c,.36);c.go(.36);}},
  stamp:{by:'spear',n:'a stamp, and nothing comes',go:(c,g)=>g>c.R?1.6+(c.kind==='sweep'?.8:0):.4,do(c){const{A}=c,hi=c.kind==='sweep'||c.kind==='thrust';c.near(.12,30,{c:.86,l:-.1,f:.3,b:-.4,th:.6},{h:hi?[-.05,-.7]:[-.2,.2],w:hi?-2.1:.2});
    c.me(.2,at(c,{c:.78,l:.14,f:.52,b:-.42,th:.2},24),{h:hi?[.12,-.74]:[.1,.24],w:hi?-1.5:.3,o:c.two,t:.1},eIn);c.at(.2,()=>{dust(A.p[FTF].x,A.gr(A.p[FTF].x),1.1,A.dep);S.hooks.sound('thud',150);});c.him(.12,{x:c.dx,c:.78,l:0},{h:[.36,-.2],w:-.8,o:[.3,-.1],t:0});c.him(.25,{x:c.dx,c:.72,l:hi?-.12:.12},{h:hi?[.4,-.56]:[.42,.2],w:hi?-.3:.9,o:[.32,-.3],t:hi?-.14:.12},eOut);back(c,.36);c.go(.36);}},
  room:{by:'spear',n:'pushed off with the shaft, to have the room',go:(c,g)=>g<c.R-14?4:-9,do(c){const{D,fa}=c,X=clampSt(D,c.dx+fa*16),n=HAS(c.A)==='axe'?12:0;c.me(.12,{x:c.dx-fa*(52-n),z:c.z,c:.74,l:.02,f:.36,b:-.44},{h:[.1,-.1],w:-1.5,o:c.two,t:0},eOut);c.me(.19,{x:c.dx-fa*(46-n),z:c.z,c:.76,l:.22,f:.46,b:-.48},{h:()=>{const q=chest(D)();return{x:q.x-fa*10,y:q.y+4};},w:-1.45,o:c.two,t:.05},eIn);
    c.at(.19,()=>{const q=chest(D)();flash(q,16,'#fff1c9',D.dep);S.hooks.sound('thud',240);S.shake=Math.max(S.shake,4);});c.him(.15,{x:c.dx,c:.76,l:.04},{h:[.3,-.2],w:-.9,o:[.3,-.1],t:0});c.him(.31,{x:X,c:.78,l:-.2,f:.42,b:-.44},{h:[.42,-.1],w:-.4,o:[.42,-.2],t:-.15},eOut);const t=n?.5:.38;if(n)c.me(.36,{x:c.dx-fa*62,z:c.z,c:.8,l:.02,f:.4,b:-.42},{h:[.2,-.2],w:-1.5,o:c.two,t:0},null);back(c,t,n?4:14);c.go(t);}},
  weave:{by:'dagger',n:'low, one way and then the other',go:(c,g)=>g>c.R+34?2.2:-1,do(c){const{D,fa}=c;c.near(.13,54,{c:.56,l:.42,f:.5,b:-.5,th:.4},{h:[-.2,.3],w:2.3,o:[.3,.5]},lerp(D.lane,c.zz,.8));c.near(.25,26,{c:.5,l:.5,f:.5,b:-.5,th:.4},{h:[-.3,.2],w:2.5,o:[.45,.3]},c.z);c.him(.13,{x:c.dx,c:.76,l:.06},{h:[.42,.05],w:-.2,o:[.3,0],t:.1});c.him(.25,{x:c.dx+fa*3,c:.72,l:.1},{h:[.4,.12],w:-.05,o:[.3,-.1],t:.12});back(c,.34,8);c.go(.34);}},
  twos:{by:'dagger',n:'two quick ones, both turned',go:(c,g)=>g<c.R+80?2:.8,do(c){const{D,fa}=c,bl=blade(D,.45),jab=(t,y)=>{c.me(t,at(c,{c:.74,l:.26,f:.52,b:-.48},8),{...through(c.A,bl,c.A.wp.len*.8,y),o:c.off,t:.05},eIn);c.at(t,()=>spot(bl(),D));};c.near(.1,16,{c:.72,l:.06,f:.4,b:-.46},{h:[-.1,-.1],w:-.2,o:[.3,-.2]});c.him(.1,{x:c.dx,c:.78,l:0},{h:[.42,-.3],w:-.9,o:[.3,-.1],t:0});
    jab(.17,-.2);c.me(.22,at(c,{c:.72,l:.1,f:.44,b:-.46},14),{h:[.1,.1],w:.1,o:c.off,t:0},eOut);c.him(.19,{x:c.dx+fa*2,c:.77,l:-.02},{h:[.44,-.26],w:-1.2,o:[.3,-.1],t:0},eOut);jab(.29,.3);c.him(.31,{x:c.dx+fa*4,c:.75,l:.04},{h:[.44,.06],w:.1,o:[.3,-.15],t:.06},eOut);back(c,.38,10);c.go(.38);}},
  slap:{by:'dagger',n:'his blade slapped aside',go:(c,g)=>g<c.R+70?1.7:.3,do(c){const{D,fa}=c,bl=blade(D,.5);c.near(.12,16,{c:.76,l:.04,f:.4,b:-.44},{h:[-.36,.1],w:2.6,o:[.2,-.7]});c.him(.13,{x:c.dx,c:.78,l:0},{h:[.44,-.25],w:-.7,o:[.3,-.1],t:0});c.me(.2,at(c,{c:.74,l:.26,f:.5,b:-.46},2),{h:[-.4,.05],w:2.7,o:bl,t:.1},eIn);c.at(.2,()=>spot(bl(),D,6));
    c.him(.3,{x:c.dx+fa*3,c:.76,l:-.04},{h:[.2,.5],w:1.5,o:[.36,-.34],t:-.08},eOut);back(c,.31,4);c.go(.31);}},
  skip:{by:'dagger',n:'a skip in',go:(c,g)=>g>c.R+60?1.9:-2,do(c){const{A,fa}=c;c.near(.1,96,{c:.62,l:.24,f:.4,b:-.44},{h:[-.1,.2],w:.4,o:[.3,.1]});c.at(.1,()=>{S.hooks.sound('vault',.7);dust(A.p[FTB].x,A.gr(A.p[FTB].x),1,A.dep);});c.me(.25,at(c,{c:.76,l:.04,up:20,th:.9,f:.3,b:-.3},22),{h:[-.2,-.5],w:-2,o:[.4,-.4],t:.05},null);c.him(.24,{x:c.dx,c:.72,l:-.08},{h:[.4,-.4],w:-.6,o:[.32,-.3],t:-.1},eOut);back(c,.35,8);c.go(.35);}},
  wild:{by:'club',n:'one that misses, and round with it',go:(c,g)=>g>c.R-4?2.2:-1,do(c){const{A,D,fa}=c;c.near(.13,38,{c:.86,l:-.14,f:.34,b:-.4},{h:[-.36,-.6],w:-2.3,o:[.4,-.3]});c.at(.12,()=>whoosh(c,1.7));c.me(.23,at(c,{c:.76,l:.26,f:.5,b:-.46},26),{h:[.86,-.3],w:.1,o:[-.3,-.2],t:.1},eIn);c.him(.15,{x:c.dx,c:.76,l:.02},{h:[.36,-.2],w:-.9,o:[.3,-.1],t:0});c.him(.24,{x:c.dx+fa*4,c:.8,l:-.24,f:.38,b:-.42},{h:[.26,-.2],w:-1.4,o:[.4,-.2],t:-.22},eOut);
    c.at(.24,()=>{A.spin={t0:S.t,t1:S.t+.17};});c.me(.33,at(c,{c:.74,l:.12,f:.4,b:-.4,th:.3},18),{h:[.1,.3],w:2.2,o:[-.4,-.1],t:0},null);back(c,.42,10);c.go(.42);}},
  clout:{by:'club',n:'a clout at his blade',go:(c,g)=>g<c.R+80?1.9:.8,do(c){const{D,fa}=c,bl=blade(D,.55);c.near(.13,14,{c:.84,l:-.1,f:.36,b:-.4},{h:[-.1,-.7],w:-2.1,o:[.36,-.1]});c.him(.14,{x:c.dx,c:.78,l:0},{h:[.44,-.25],w:-.6,o:[.3,-.1],t:0});c.me(.21,at(c,{c:.76,l:.22,f:.48,b:-.44},6),{...through(c.A,bl,c.A.wp.len*.8,.2),o:[-.2,-.1],t:.08},eIn);c.at(.21,()=>{clash(bl(),D);S.shake=Math.max(S.shake,3);});
    c.him(.32,{x:c.dx+fa*6,c:.74,l:-.08},{h:[.3,.44],w:1.3,o:[.4,-.36],t:-.1},eOut);back(c,.35,8);c.go(.35);}},
  charge:{by:'club',n:'at a run, with it over his head',go:(c,g)=>g>c.R+50?2.1:-2,do(c){const{A,fa}=c,T=clamp((c.g-c.R)/520,.16,.34);c.me(T*.5,{x:lerp(c.ax,c.dx-fa*(c.R+16),.45),z:c.z,c:.74,l:.34,f:.62,b:-.5,th:.4},{h:[-.1,-.9],w:-2.6,o:[.4,-.7],t:.15},null);c.at(T*.5,()=>dust(A.p[FTB].x,A.gr(A.p[FTB].x),1,A.dep));c.him(T,{x:c.dx,c:.74,l:-.06},{h:[.4,-.35],w:-.6,o:[.3,-.3],t:-.1});back(c,T+.08);c.go(T+.08);}},
  mow:{by:'blade',n:'hacked across and back, as he goes through the maize',go:(c,g)=>g>c.R+18?2.3:-1,do(c){const{D,fa}=c;c.near(.12,54,{c:.84,l:-.08,f:.4,b:-.4},{h:[-.2,-.72],w:-2.2,o:[.4,.1]});c.near(.18,46,{c:.82,l:.04,f:.44,b:-.42},{h:[.4,-.6],w:-1,o:[.2,.1]});c.at(.15,()=>whoosh(c,1.4));c.near(.26,36,{c:.72,l:.26,f:.54,b:-.46,th:.3},{h:[.74,.2],w:.55,o:[-.2,.1],t:.1});c.him(.16,{x:c.dx,c:.77,l:0},{h:[.36,-.2],w:-.9,o:[.3,-.1],t:0});c.him(.28,{x:c.dx+fa*5,c:.8,l:-.24,f:.36,b:-.42},{h:[.22,-.26],w:-1.45,o:[.4,-.2],t:-.22},eOut);
    c.near(.33,28,{c:.7,l:.12,f:.4,b:-.48,th:.4},{h:[.2,.5],w:1.7,o:[.4,0],t:.05});c.at(.36,()=>whoosh(c,1.5));c.near(.45,16,{c:.84,l:-.02,f:.46,b:-.42},{h:[.6,-.5],w:-.7,o:[.1,.2],t:0});c.him(.38,{x:c.dx+fa*7,c:.77,l:-.06,f:.4,b:-.44},{h:[.36,-.1],w:-1,o:[.34,-.2],t:-.06});c.him(.47,{x:c.dx+fa*11,c:.8,l:-.2,f:.36,b:-.44},{h:[.26,-.34],w:-1.4,o:[.38,-.24],t:-.2},eOut);back(c,.55,8);c.go(.55);}},
  dirt:{by:'blade',n:'dirt off the flat of it, at his eyes',go:(c,g)=>!DIRT()?-9:g>c.R+4?2:.6,do(c){const{A,D,fa}=c;c.near(.14,34,{c:.6,l:.34,f:.46,b:-.5,th:.2},{h:[.16,.66],w:1.05,o:[.4,.3],t:.15});c.him(.14,{x:c.dx,c:.77,l:.02},{h:[.4,-.2],w:-.8,o:[.3,-.1],t:0});c.me(.23,at(c,{c:.82,l:-.02,f:.44,b:-.42},22),{h:[.72,-.34],w:-.75,o:[-.1,.1],t:0},eOut);
    c.at(.17,()=>{const t=A.p[TIP],gy=A.gr(t.x),h=D.p[HEAD];S.hooks.sound('scuff',1);whoosh(c,1.5);clods({x:t.x,y:gy-4},{x:h.x,y:h.y+2},D.dep,46);after(.03,()=>clods({x:t.x,y:gy-8},{x:h.x,y:h.y+8},D.dep,30));dust(t.x,gy,1.3,A.dep);});
    // an arm over his eyes, and he sees the rest of it late
    c.him(.27,{x:c.dx+fa*5,c:.8,l:-.24,f:.36,b:-.42},{h:[.2,.2],w:.5,o:[.3,-.86],t:-.3},eOut);back(c,.38,10);c.go(.38);c.him(-.02,{x:c.dx+fa*3,c:.76,l:-.08,f:.4,b:-.42},{h:[.3,-.1],w:-.4,o:[.34,-.5],t:-.1});}},
  lift:{by:'blade',n:'his blade knocked up out of the way',go:(c,g)=>g<c.R+70?1.9:.4,do(c){const{D,fa}=c,bl=blade(D,.6);c.near(.12,16,{c:.66,l:.14,f:.44,b:-.46},{h:[.02,.62],w:1.5,o:[.36,0]});c.him(.16,{x:c.dx,c:.77,l:.02},{h:[.46,-.02],w:-.25,o:[.3,-.1],t:0});c.me(.22,at(c,{c:.84,l:.04,f:.46,b:-.42},6),{...through(c.A,bl,c.A.wp.len*.75,-.35),o:[.2,.2],t:0},eIn);c.him(.29,{x:c.dx,c:.77,l:.02},{h:[.46,-.02],w:-.25,o:[.3,-.1],t:0});c.at(.3,()=>{clash(bl(),D);S.shake=Math.max(S.shake,3);});
    c.me(.35,at(c,{c:.9,l:-.06,f:.44,b:-.4},6),{h:[.4,-.8],w:-1.1,o:[.2,.2],t:0},eOut);c.him(.4,{x:c.dx+fa*5,c:.84,l:-.16,f:.38,b:-.42},{h:[.22,-.86],w:-1.9,o:[.42,-.2],t:-.12},eOut);back(c,.46,6);c.go(.46);}},
  haul:{by:'axe',n:'short, into the ground, and hauled out of it',go:(c,g)=>g>c.R+10?2.3:-1,do(c){const{A,D,fa}=c;c.near(.14,48,{c:.94,l:-.18,f:.3,b:-.38,th:.4},{h:[-.1,-.98],w:-2.3,t:.1});c.at(.17,()=>whoosh(c,1.8));c.near(.2,42,{c:.9,l:.08,f:.4,b:-.4},{h:[.36,-.72],w:-.9,t:.05});c.near(.27,36,{c:.7,l:.42,f:.54,b:-.46,th:.2},{h:[.52,.62],w:.8,t:.05},null);c.at(.36,()=>{floorHit(A,.6);const q=A.p[TIP];clods({x:q.x,y:A.gr(q.x)},{x:q.x+fa*16,y:A.gr(q.x)-44},A.dep,14);});c.him(.18,{x:c.dx,c:.77,l:0},{h:[.36,-.2],w:-.9,o:[.3,-.1],t:0});c.him(.29,{x:c.dx+fa*6,c:.8,l:-.22,f:.36,b:-.44,th:.2},{h:[.28,-.3],w:-1.3,o:[.36,-.3],t:-.2},eOut);
    c.near(.42,32,{c:.66,l:.36,f:.54,b:-.46,th:.2},{h:[.5,.64],w:.84,t:-.1});c.near(.49,28,{c:.72,l:.02,f:.52,b:-.46,th:.2},{h:[.4,.5],w:.8,t:-.15});c.at(.47,()=>{const q=A.p[TIP];clods({x:q.x,y:A.gr(q.x)},{x:q.x-fa*20,y:A.gr(q.x)-60},A.dep,16);dust(q.x,A.gr(q.x),1.4,A.dep);S.hooks.sound('scuff',1);});c.near(.55,20,{c:.84,l:-.06,f:.42,b:-.42},{h:[.4,-.3],w:-.8,t:0});back(c,.61,12);c.go(.61);}},
  beard:{by:'axe',n:'the head hooked over his blade, and dragged',go:(c,g)=>g<c.R+80?2.1:.6,do(c){const{D,fa}=c,bl=blade(D,.62);c.near(.14,12,{c:.86,l:.02,f:.38,b:-.42},{h:[.14,-.62],w:-1.2});c.him(.15,{x:c.dx,c:.78,l:0},{h:[.46,-.22],w:-.6,o:[.3,-.1],t:0});c.me(.21,at(c,{c:.78,l:.2,f:.5,b:-.44},8),{...through(c.A,bl,c.A.wp.len*.86,.1),o:c.two,t:.05},eIn);c.at(.245,()=>{clash(bl(),D);S.shake=Math.max(S.shake,3);});
    // down and towards him, with Ilyas on the end of it
    c.me(.34,at(c,{c:.68,l:-.22,f:.44,b:-.54,th:.2},18),{...through(c.A,bl,c.A.wp.len*.86,.36),o:c.two,t:-.05},eOut);c.at(.27,()=>spot(bl(),D,5));c.him(.34,{x:c.dx-fa*10,c:.7,l:.3,f:.54,b:-.42},{h:[.62,.46],w:.75,o:[.2,-.3],t:.2},eOut);back(c,.45,10);c.go(.45);c.him(-.02,{x:c.dx+fa*6,c:.76,l:.1,f:.46,b:-.42},{h:[.48,.3],w:.4,o:[.3,-.2],t:.05});}},
  // (nothing in front of it: he is there, and it comes. Not the first time: most men in a field have one blow in them)
  plain:{n:'straight in',go:c=>c.D.broken||c.D.posture==='off'?3:c.A._bl&&c.A._bl.length?.9:.2,do(c){const{fa}=c,T=clamp(.12+Math.max(0,c.g-c.R)/620,.14,.4);if(T>.22)c.me(T*.5,{x:lerp(c.ax,c.dx-fa*(c.R+14),.5),z:c.z,c:.74,l:.26,f:.56,b:-.5,th:.4},{h:mix2(c.k.h.h),w:c.k.h.w*.7,o:c.two,t:.1},null);c.him(T*.8,{x:c.dx,c:.76,l:.02},{h:[.38,-.2],w:-.8,o:[.3,-.1],t:-.04});back(c,T);c.go(T);}}};
const mix2=h=>[h[0]*.6,h[1]*.7];
L.haft={...L.room,by:'axe',n:'shoved off with the haft'};

// ---------- the middle: what Ilyas does about it ----------
const done=(c,X,Ls,end)=>{c.Dend=X;c.live=()=>act(c.D,[...Ls,[end,'guard','guard']],end+.01);};
// where the blade meets each, where it goes from there with the other on it, and where that leaves the man
const PAR={
  overhead:{s:[{c:.76,l:-.04,f:.4,b:-.42},{h:[.42,-.62],w:-.12,o:1,t:-.12}],u:.5,w:.06,t:[{c:.82,l:-.06,f:.4,b:-.4},{h:[.42,-.42],w:.95,o:1,t:.02}],a:[-8,{c:.62,l:.52,f:.56,b:-.5,th:.2},{h:[.5,.74],w:1.1,t:.08}],fl:.4},
  slash:{s:[{c:.78,l:0,f:.42,b:-.42},{h:[.5,.02],w:-1.35,o:[.25,-.05],t:-.05}],u:.45,w:-.08,t:[{c:.82,l:.14,f:.52,b:-.44},{h:[.78,-.16],w:-1.1,o:[.1,0],t:.05}],a:[18,{c:.86,l:-.22,f:.32,b:-.46,th:.3},{h:[.12,-.72],w:-1.9,t:-.12}]},
  rise:{s:[{c:.7,l:.1,f:.44,b:-.44},{h:[.44,.12],w:.5,o:[.3,.1],t:.08}],u:.5,w:-.12,t:[{c:.74,l:.16,f:.5,b:-.44},{h:[.56,.2],w:.7,o:[.3,.1],t:.1}],a:[4,{c:.6,l:.34,f:.5,b:-.48,th:.2},{h:[.4,.62],w:1.2,t:.12}]},
  thrust:{s:[{c:.76,l:-.06,f:.4,b:-.42},{h:[.36,-.34],w:-1.1,o:[.3,-.1],t:-.06}],u:.5,w:.02,t:[{c:.72,l:.12,f:.46,b:-.44},{h:[.5,.3],w:.6,o:[.3,-.1],t:.1}],a:[-14,{c:.6,l:.5,f:.7,b:-.56,th:.2},{h:[.62,.6],w:.86,t:.12}],fl:.25},
  sweep:{s:[{c:.56,l:.12,f:.42,b:-.48},{h:[.42,.3],w:1.25,o:[.3,-.1],t:.08}],u:.7,w:.36,t:[{c:.76,l:0,f:.42,b:-.42},{h:[.62,-.02],w:.2,o:[.3,-.1],t:0}],a:[10,{c:.7,l:-.12,f:.4,b:-.5,th:.3},{h:[.34,-.3],w:-.9,t:-.12}]}};
const hold=(c,o)=>o===1?his(c.D):o;
// a leg out of the way of it, or both
const hop=(c,t)=>{const{D,fa}=c;c.him(t-.06,{x:c.dx,c:.58,l:.12},{h:[.3,-.1],w:-.9,o:[.3,0],t:.05},eOut);c.him(t+.03,{x:c.dx+fa*3,c:.66,l:.16,f:.34,b:-.24,th:.95,up:36},{h:[.1,-.7],w:-2.1,o:[.5,-.5],t:.1},eOut);c.at(t-.05,()=>{S.hooks.sound('vault',.6);dust(D.p[FTB].x,D.gr(D.p[FTB].x),.8,D.dep);});};
const WORKS={
  parry(c){const{D,fa,dx}=c,P=PAR[c.kind],bl=blade(D,P.u),T=.1;c.n='On the blade, and off it';c.him(.075,{x:dx,...P.s[0]},{...P.s[1],o:hold(c,P.s[1].o)},eOut);lands(c,T,bl,P.w);c.Tk=c.t+T;c.C=bl;c.at(T,()=>{clash(bl(),D,1);S.shake=Math.max(S.shake,4);});
    on(c,T+.15,P.a[0],P.a[1],P.a[2]);if(P.fl)c.at(T+.13,()=>floorHit(c.A,P.fl*.7));c.go(T+.17);
    done(c,dx+fa*4,[[.05,{x:dx+fa*3,...P.s[0]},{...P.s[1],o:hold(c,P.s[1].o)}],[.19,{x:dx+fa*2,...P.t[0]},{...P.t[1],o:hold(c,P.t[1].o)},eOut],[.34,{x:dx+fa*4,c:.82,l:-.04},{h:[.3,-.4],w:-1.3,o:[.3,-.1],t:0},eOut]],.62);},
  slip(c){const{A,D,fa,dx}=c,T=.1;if(c.kind==='sweep'){c.n='Over it';const q=still(shin(D));hop(c,T);lands(c,T,q);c.Tk=c.t+T;c.C=q;on(c,T+.12);c.go(T+.16);done(c,dx+fa*2,[[.1,{x:dx+fa*2,c:.62,l:.18,f:.34,b:-.24,th:.95,up:32},{h:[.05,-.75],w:-2.2,o:[.5,-.5],t:.1}],[.25,{x:dx+fa*2,c:.6,l:.16,f:.44,b:-.42},{h:[.2,-.2],w:-1.5,o:[.4,0],t:.1},eIn],[.36,{x:dx+fa*2,c:.76,l:.02},{h:[.26,-.4],w:-1.6,o:[.3,-.1],t:0},eOut]],.6);return;}
    if(c.kind==='slash'){c.n='Under it';const q=still(()=>({x:dx,y:D.p[HEAD].y+4}));c.him(T-.01,{x:dx-fa*4,c:.4,l:.44,f:.46,b:-.54,th:.2},{h:[-.1,.4],w:2.7,o:[.45,.3],t:.2},eOut);lands(c,T,q,-.1);c.Tk=c.t+T;c.C=q;on(c,T+.13);c.go(T+.16);done(c,dx-fa*2,[[.12,{x:dx-fa*4,c:.4,l:.4,f:.48,b:-.54,th:.2},{h:[-.16,.36],w:2.7,o:[.45,.3],t:.1}],[.34,{x:dx-fa*2,c:.76,l:.06,f:.44,b:-.42},{h:[.05,-.6],w:-2,o:[.4,-.1],t:.05},eOut]],.62);return;}
    // past him: he is not where it goes
    c.n='Past him';const to=aside(c,30),q=still(c.k.pt(D));c.him(T,{x:dx-fa*2,z:lerp(D.lane,to,.75),c:.82,l:-.16,f:.3,b:-.38,th:.4},{h:[.16,-.5],w:-1.9,o:[.36,.2],t:-.1},eOut);lands(c,T,q);c.Tk=c.t+T-.01;c.C=q;on(c,T+.13,-26);if(c.k.floor)c.at(T+.12,()=>floorHit(A,c.k.floor));c.go(T+.18);c.slip=to;c.slipAt=.18;
    done(c,dx-fa*2,[[.14,{x:dx-fa*2,z:to,c:.82,l:-.12,f:.3,b:-.38,th:.4},{h:[.06,-.7],w:-2.1,o:[.36,0],t:.12},eOut],[.34,{x:dx-fa*2,z:to,c:.86,l:0},{h:[.02,-.7],w:-2.1,o:[.36,-.05],t:.16}]],.62);},
  back(c){const{D,fa,dx}=c,T=.115,q=still(c.k.pt(D)),X=clampSt(D,dx+fa*(c.k.tip?46:40));c.n='Short';c.him(.03,{x:dx,c:.7,l:.06},{h:[.36,-.1],w:-.8,o:[.3,0],t:-.1});c.him(T,{x:lerp(dx,X,.8),c:.84,l:-.28,f:.28,b:-.46,th:.4,up:7},{h:[.16,-.3],w:-1.4,o:[.5,-.3],t:-.12},eOut);lands(c,T,q);c.Tk=c.t+T-.01;c.C=q;on(c,T+.13,c.k.tip?6:-6);if(c.k.floor)c.at(T+.12,()=>floorHit(c.A,c.k.floor*.8));c.go(T+.17);
    done(c,X,[[.09,{x:X,c:.66,l:.04,f:.4,b:-.48,th:.2},{h:[.3,-.1],w:-1,o:[.42,-.1],t:0},eOut],[.3,{x:X,c:.76,l:0},{h:[.3,-.3],w:-1.2,o:[.32,-.1],t:0}]],.58);after(.1+c.t,()=>{if(!D.dead)dust(D.p[FTB].x,D.gr(D.p[FTB].x),.8,D.dep);});},
  counter(c){const{A,D,fa,dx}=c,T=.12,low=c.kind==='sweep',Xd=clampSt(D,dx-fa*clamp(c.R-52,4,44)),pt=low?(()=>mix(A.p[HAF],A.p[TIP],.6)):c.kind==='thrust'?(()=>mix(A.p[HAF],A.p[TIP],.25)):(()=>mix(A.p[ELF],A.p[HAF],.4));
    if(low){c.n='Trodden on';c.him(T,{x:dx-fa*6,c:.8,l:-.02,f:.4,b:-.4,th:.3,kick:pt,kw:1},{h:[-.2,-.3],w:-2.6,o:[.4,-.1],t:.15},eOut);}else{c.n=c.kind==='thrust'?'Along the shaft of it':'In under it';c.him(.04,{x:dx,c:.66,l:.16,f:.44,b:-.42},{h:[-.1,.1],w:2.8,o:[.4,-.2]},eOut);c.him(T,{x:Xd,c:.68,l:.28,f:.5,b:-.48,th:.3},{h:[-.36,.15],w:2.75,o:pt,t:.05},eOut);}
    lands(c,T-.005,low?still(shin(D)):still(()=>{const q=c.k.pt(D)();return{x:q.x-fa*6,y:q.y-(c.kind==='thrust'?6:14)};}));c.Tk=c.t+T;c.C=pt;c.at(T,()=>{const q=pt();flash(q,20,'#fff1c9',D.dep);dust(D.p[FTF].x,D.gr(D.p[FTF].x),1,D.dep);S.hooks.sound('thud',280);S.shake=Math.max(S.shake,5);S.freeze=Math.max(S.freeze,.05);});
    // held there, with nothing in front of him
    c.me(T+.12,at(c,{c:low?.5:.86,l:low?.44:.02,f:.44,b:-.46},low?-6:2),low?{h:[.6,.6],w:.6,o:c.two,t:-.2}:{h:c.kind==='thrust'?[.7,-.1]:[.4,-.8],w:c.kind==='thrust'?-.1:-1,o:c.two,t:.15});c.me(T+.26,at(c,{c:.84,l:-.24,f:.32,b:-.5,th:.3},14),{h:[.1,-.5],w:-1.2,o:[.5,-.5],t:.2},eOut);c.go(T+.18);c.quit=true;
    const X=low?dx-fa*6:Xd;done(c,X,low?[[.14,{x:X,c:.78,l:.04,f:.42,b:-.42,th:.3,kick:pt,kw:1},{h:[-.3,-.3],w:-2.7,o:[.4,-.1],t:.1}],[.26,{x:X-fa*4,c:.76,l:.14,f:.5,b:-.44},{h:[-.36,-.2],w:-2.8,o:[.5,-.1],t:.05},eOut]]:[[.12,{x:X,c:.7,l:.28,f:.5,b:-.48,th:.2},{h:[-.36,.15],w:2.75,o:pt,t:.05}],[.26,{x:X-fa*4,c:.78,l:.22,f:.54,b:-.46},{h:[-.38,0],w:2.9,o:[.8,-.3],t:.05},eOut]],.55);},
  ward(c){const{A,D,fa,dx}=c,T=.11,pm=()=>D.p[HAB],y=c.kind==='overhead'?-.66:c.kind==='sweep'?.42:-.18;c.n='On the light';c.him(.085,{x:dx,c:c.kind==='sweep'?.62:.78,l:.08,f:.46,b:-.42},{h:[-.34,.2],w:2.6,o:[.72,y],t:-.05},eOut);lands(c,T,pm,null,8);c.Tk=c.t+T;c.C=pm;
    c.at(T,()=>{const q=pm();sparks(q,18,'#ffe299',D.dep);flash(q,36,'#ffe299',D.dep);S.hooks.sound('clang',1.1);S.shake=Math.max(S.shake,5);S.freeze=Math.max(S.freeze,.06);D.flare=Math.max(D.flare||0,1.1);});c.me(T+.14,at(c,{c:.86,l:-.3,f:.3,b:-.52,th:.4},30),{h:[.05,-.6],w:-1.8,o:[.5,-.5],t:.2},eOut);c.go(T+.18);
    done(c,dx+fa*6,[[.07,{x:dx+fa*5,c:.72,l:.12,f:.48,b:-.46},{h:[-.34,.24],w:2.6,o:[.74,y],t:-.05},eOut],[.28,{x:dx+fa*6,c:.76,l:.08,f:.46,b:-.44},{h:[-.3,.2],w:2.6,o:[.76,y*.9],t:0}]],.6);},
  // he had nothing ready, and it missed him all the same
  none(c){const{D,fa,dx}=c;if(c.kind==='sweep'||c.kind==='slash'){WORKS.slip(c);return;}const T=.11,q=still(()=>({x:dx-fa*4,y:c.k.pt(D)().y}));c.n='By a hair';c.him(T,{x:dx+fa*5,c:.78,l:-.42,f:.36,b:-.46},{h:[.4,.2],w:.3,o:[.6,-.2],t:-.3},eOut);lands(c,T,q,null,4);c.Tk=c.t+T;c.C=q;on(c,T+.13,0);if(c.k.floor)c.at(T+.12,()=>floorHit(c.A,c.k.floor*.8));c.go(T+.17);
    done(c,dx+fa*14,[[.14,{x:dx+fa*8,c:.76,l:-.4,f:.36,b:-.5},{h:[.45,.1],w:.2,o:[.6,-.3],t:-.25}],[.34,{x:dx+fa*14,c:.74,l:.06,f:.42,b:-.44},{h:[.34,-.1],w:-.7,o:[.34,-.1],t:0},eOut]],.64);}};

// what it does to him when it lands: down on the shoulder, turned by it, bent over it, a leg from under him
function took(c,x0,X,z){if(c.slam){const{D,fa}=c;c.live=()=>{if(!D.dead)spray(D,c.C(),fa,9,.8);CH.big.crash(c,c.pre(x0),c.t0,x0);};return;}
  const{D,fa}=c,big=c.out==='crit',pt=c.C;c.Dend=c.kd?x0+fa*12:X;if(z!=null){c.slip=z;c.slipAt=.2;}const Z=z!=null?{z}:{};
  c.live=()=>{if(!D.dead)spray(D,pt(),fa,big?12:7,.8);const hurt=()=>{const q=pt();return{x:q.x-fa*3,y:q.y+3};};
    if(c.kd){if(c.kind==='sweep'){act(D,[[.1,{x:x0-fa*2,c:.7,up:16,l:.7,f:-.5,b:-.8,th:.95},{h:[.5,.1],w:.2,o:[.6,.2],t:.2},eOut],[.24,{x:x0-fa*4,c:.4,up:10,l:1.25,f:-.6,b:-.9,th:.9},{h:[.6,-.1],w:0,o:[.7,-.1],t:-.2}]],.26,true);S.hooks.sound('thud',300);after(.25,()=>push(D,-fa*60,120,{[CHE]:1.2,[HEAD]:1.1}));}else fall(D,fa,x0,big?330:260,.13);return;}
    const E={overhead:[[.09,{x:x0+fa*3,...Z,c:.56,l:.3,f:.36,b:-.46},{h:[.3,.55],w:1.2,o:[.3,.3],t:.32},eOut],[.27,{x:X,...Z,c:.62,l:.02,f:.44,b:-.46},{h:[.34,.4],w:.8,o:hurt,t:-.1},eOut],[.48,{x:X,...Z,c:.7,l:.16,f:.4,b:-.44},{h:[.34,.2],w:.2,o:hurt,t:.12}]],
      slash:[[.09,{x:x0+fa*7,...Z,c:.76,l:-.3,f:.42,b:-.36,th:.4},{h:[.55,.05],w:.3,o:[.55,-.3],t:-.3},eOut],[.27,{x:X,...Z,c:.66,l:.26,f:.36,b:-.5},{h:[.2,.5],w:1.4,o:hurt,t:.25},eOut],[.48,{x:X,...Z,c:.7,l:.18},{h:[.32,.2],w:.3,o:hurt,t:.1}]],
      thrust:[[.08,{x:x0+fa*8,...Z,c:.72,l:.44,f:.34,b:-.52},{h:[.55,.35],w:.8,o:hurt,t:.34},eOut],[.27,{x:X,...Z,c:.64,l:.34,f:.38,b:-.54},{h:[.4,.5],w:1.2,o:hurt,t:.1},eOut],[.48,{x:X,...Z,c:.7,l:.16},{h:[.34,.2],w:.3,o:hurt,t:.05}]],
      sweep:[[.09,{x:x0,...Z,c:.74,l:.26,f:-.1,b:-.3,th:.6,kick:[-.35,.72],kw:.9},{h:[.5,.1],w:.2,o:[.6,-.1],t:.2},eOut],[.24,{x:lerp(x0,X,.6),...Z,c:.66,l:-.16,f:.2,b:-.4,th:.7,up:5},{h:[.6,-.2],w:-.3,o:[.6,-.4],t:-.15},eOut],[.4,{x:X,...Z,c:.54,l:.24,f:.46,b:-.5,th:.2},{h:[.34,.3],w:.7,o:[.3,.6],t:.1},eIn],[.56,{x:X,...Z,c:.66,l:.14},{h:[.34,.1],w:0,o:[.3,.3],t:.05}]]}[c.kind==='rise'?'slash':c.kind];
    act(D,[...E,[.84,'guard','guard']],.85);};}
// it is in: for a cut he goes through with it, for a point he has it out again
const thru=(c,T,d)=>{if(c.slam){SEND[HAS(c.A)](c,T,d);c.quit=true;}else if(c.k.tip){const p=c.C;c.me(T+.07,at(c,c.k.on,d-4),{...through(c.A,p,c.d1*.98,c.k.w+.02),o:c.two,t:.1});c.me(T+.2,at(c,{c:.76,l:.02,f:.44,b:-.44},d+16),{h:[.12,-.02],w:.02,o:c.two,t:0},eOut);c.go(T+.2);}else{on(c,T+.12,d-10);if(c.k.floor)c.at(T+.11,()=>floorHit(c.A,c.k.floor*.6));c.go(T+.16);}};
// what sends him, where it puts him into something: a club does it by itself; she has her point in him and a boot to have it out; the dagger man
// runs him back into it, with the blade in
const SEND={
  club(c,T){c.t0=.05;c.pre=()=>[];on(c,T+.12,-12);c.at(T+.02,()=>whoosh(c,1.9));c.Dend=c.slam.end;c.go(T+.2);END[HAS(c.A)](c);},
  spear(c,T){const{A,D,fa,dx,z}=c,p=c.C;c.t0=.27;c.pre=x=>[[.08,{x:x+fa*4,c:.7,l:.4,f:.34,b:-.5},{h:[.5,.4],w:.9,o:p,t:.34},eOut],[.24,{x:x+fa*4,c:.66,l:.34,f:.34,b:-.5},{h:[.44,.46],w:1.1,o:p,t:.2}]];c.Dend=c.slam.end;
    c.me(T+.12,{x:dx-fa*84,z,c:.78,l:.12,f:.4,b:-.44,th:.3},{...through(A,p,A.wp.len*.8,.1),o:c.two,t:.05},eOut);c.me(T+.2,{x:dx-fa*70,z,c:.86,l:-.1,f:.3,b:-.3,th:.3,kick:[.6,.5],kw:.8},{...through(A,p,A.wp.len*.7,.06),o:c.two,t:.1},eOut);c.me(T+.275,{x:dx-fa*62,z,c:.86,l:-.28,f:.3,b:-.32,th:.3,kick:()=>core(D)(),kw:1},{h:[-.3,-.1],w:-.1,o:c.two,t:.1},eIn);
    c.at(T+.27,()=>{const q=core(D)();flash(q,20,'#fff1c9',D.dep);S.hooks.sound('thud',340);S.shake=Math.max(S.shake,6);S.freeze=Math.max(S.freeze,.05);whoosh(c,1.4);});c.me(T+.4,{x:dx-fa*66,z,c:.88,l:-.2,f:.3,b:-.3,th:.3,kick:[.9,.3],kw:.9},{h:[-.34,-.1],w:-.14,o:c.two,t:.1});c.go(T+.42);END.spear(c);},
  dagger(c,T){const{A,D,fa,dx,z}=c,p=c.C,s=c.slam,zz=s.z-4,x1=s.xc-fa*42,Tf=s.Tf,n=Tf>.16;c.t0=.14;c.ran=true;c.Dend=s.end;
    c.pre=x=>[[.08,{x:x+fa*4,c:.7,l:.3,f:.36,b:-.46},{h:[.5,.2],w:.4,o:()=>A.p[HAF],t:.3},eOut],[.14,{x:x+fa*8,z:s.z,c:.7,l:-.06,f:.52,b:-.1,th:.3},{h:[.6,.1],w:.2,o:()=>A.p[HAF],t:.24}],...(n?[[.14+Tf*.5,{x:lerp(x,s.xc,.55),z:s.z,c:.68,l:-.2,f:.62,b:.1,th:.3},{h:[.64,-.1],w:-.1,o:()=>A.p[HAF],t:.2},null]]:[])];
    // in, a fist in his coat, and run at it
    c.me(T+.09,{x:dx-fa*46,z,c:.7,l:.4,f:.5,b:-.5,th:.3},{h:p,w:.05,o:()=>chest(D)(),t:.1},eOut);c.at(T+.12,()=>{dust(A.p[FTB].x,A.gr(A.p[FTB].x),1.1,A.dep);whoosh(c,1.2);});if(n){c.me(T+.14+Tf*.3,{x:lerp(dx-fa*42,x1,.3),z:zz,c:.66,l:.56,f:.66,b:-.6,th:.5},{h:p,w:.05,o:()=>chest(D)(),t:.12},null);c.me(T+.14+Tf*.65,{x:lerp(dx-fa*42,x1,.68),z:zz,c:.7,l:.56,f:.2,b:-.7,th:.7},{h:p,w:.05,o:()=>chest(D)(),t:.12},null);for(const u of[.3,.7])c.at(T+.14+Tf*u,()=>{dust(D.p[FTF].x,D.gr(D.p[FTF].x),.9,D.dep);});}
    c.me(T+.14+Tf,{x:x1,z:zz,c:.7,l:.5,f:.6,b:-.56,th:.4},{h:p,w:.05,o:()=>chest(D)(),t:.1},eIn);c.me(T+.24+Tf,{x:x1-fa*6,z:zz,c:.74,l:.2,f:.46,b:-.48},{h:[.4,.1],w:.1,o:[.7,-.1],t:.05},eOut);c.go(T+.26+Tf);END.dagger(c);}};
SEND.blade=SEND.axe=SEND.club;   // (the weight of it does it)
const FAILS={
  parry(c){const{D,fa,dx}=c,P=PAR[c.kind],bl=blade(D,P.u),pt=c.k.pt(D),T=.09;c.n='Through his guard';c.him(.075,{x:dx,...P.s[0]},{...P.s[1],o:hold(c,P.s[1].o)},eOut);lands(c,T,bl,P.w,2);c.at(T,()=>{clash(bl(),D);});
    // and the blade is beaten out of its way
    c.him(T+.07,{x:dx+fa*4,c:.72,l:-.06,f:.4,b:-.46},{h:[.1,.5],w:1.6,o:[.4,-.2],t:-.1},eIn);c.me(T+.075,at(c,c.k.on,-6),{...through(c.A,pt,c.d1,c.k.w+.1),o:c.two,t:.1},eIn);c.Tk=c.t+T+.08;c.C=pt;thru(c,T+.08,-6);took(c,dx+fa*4,clampSt(D,dx+fa*c.kn));},
  slip(c){const{D,fa,dx}=c,pt=c.k.pt(D),T=.11,low=c.kind==='sweep',duck=c.kind==='slash',to=low||duck?null:aside(c,16);c.n='Half out of the way';
    if(low)c.him(T,{x:dx,c:.64,l:.1,f:.4,b:-.3,th:.6,up:8},{h:[.3,-.3],w:-1.2,o:[.4,-.2],t:.1},eOut);else if(duck)c.him(T,{x:dx-fa*2,c:.6,l:.3,f:.44,b:-.48},{h:[.1,.2],w:1.8,o:[.4,0],t:.15},eOut);else c.him(T,{x:dx,z:lerp(D.lane,to,.5),c:.8,l:-.1,f:.32,b:-.38,th:.4},{h:[.3,-.3],w:-1.5,o:[.34,.2],t:-.06},eOut);
    lands(c,T,pt);c.Tk=c.t+T+.005;c.C=pt;thru(c,T,0);took(c,dx,clampSt(D,dx+fa*c.kn),to);},
  back(c){const{D,fa,dx}=c,pt=c.k.pt(D),T=.12,X0=clampSt(D,dx+fa*13);c.n='It has the length for him';c.him(.03,{x:dx,c:.7,l:.06},{h:[.36,-.1],w:-.8,o:[.3,0],t:-.1});c.him(T,{x:X0,c:.82,l:-.24,f:.3,b:-.44,th:.4,up:5},{h:[.16,-.3],w:-1.4,o:[.5,-.3],t:-.12},eOut);c.d1=c.A.wp.len*.95;c.at(T-.08,()=>whoosh(c,1.8));c.me(T,at(c,{c:.66,l:.44,f:.7,b:-.6,th:.2},4),{...through(c.A,pt,c.d1,c.k.w),o:c.two,t:.1},eIn);c.Tk=c.t+T+.005;c.C=pt;thru(c,T,0);took(c,X0,clampSt(D,dx+fa*(c.kn+12)));},
  counter(c){const{D,fa,dx}=c,pt=c.k.pt(D),T=.115,X0=clampSt(D,dx-fa*10);c.n='The other one first';c.him(.045,{x:dx,c:.66,l:.16,f:.44,b:-.42},{h:[-.1,.1],w:2.8,o:[.4,-.2]},eOut);c.him(T,{x:X0,c:.72,l:.26,f:.52,b:-.46,th:.3},{h:[-.2,-.3],w:-2.6,o:[.5,-.2],t:.05},eOut);lands(c,T,pt,null,-6);c.Tk=c.t+T+.005;c.C=pt;thru(c,T,-4);took(c,X0,clampSt(D,dx+fa*c.kn));},
  ward(c){const{D,fa,dx}=c,pm=()=>D.p[HAB],pt=c.k.pt(D),T=.1,y=c.kind==='overhead'?-.66:c.kind==='sweep'?.42:-.18;c.n='Through the light';c.him(.08,{x:dx,c:c.kind==='sweep'?.62:.78,l:.08,f:.46,b:-.42},{h:[-.34,.2],w:2.6,o:[.72,y],t:-.05},eOut);lands(c,T,pm,null,6);c.at(T,()=>{const q=pm();sparks(q,16,'#ffe299',D.dep);flash(q,28,'#ffe299',D.dep);S.hooks.sound('glass',.7);D.flare=Math.max(D.flare||0,.9);});
    c.him(T+.08,{x:dx+fa*4,c:.7,l:-.02,f:.42,b:-.46},{h:[-.3,.3],w:2.4,o:[.5,y+.5],t:-.1},eIn);c.me(T+.085,at(c,c.k.on,-6),{...through(c.A,pt,c.d1,c.k.w+.08),o:c.two,t:.1},eIn);c.Tk=c.t+T+.09;c.C=pt;thru(c,T+.09,-6);took(c,dx+fa*4,clampSt(D,dx+fa*c.kn));},
  none(c){const{D,fa,dx}=c,pt=c.k.pt(D),T=.1;c.n='He never got anything to it';c.him(T,{x:dx,c:.76,l:-.04},{h:[.34,.1],w:.2,o:[.34,-.2],t:-.12},eOut);lands(c,T,pt);c.Tk=c.t+T+.005;c.C=pt;thru(c,T,0);took(c,dx,clampSt(D,dx+fa*c.kn));}};

// ---------- how it leaves him ----------
// (d back from where he is, and never nearer to Ilyas than he fights from, less g)
const off=(c,d,g)=>{const x=c.ax-c.fa*d,y=c.Dend-c.fa*(engageGap(c.A,c.D)-g);return clampSt(c.A,c.fa>0?Math.min(x,y):Math.max(x,y),c.z);};
const END={
  spear(c){const{A,fa,z}=c,x=c.ax;if(c.miss){c.me(.14,{x:x-fa*4,z,c:.62,l:.36,f:.54,b:-.56},{h:[.36,.5],w:.95,o:c.two,t:-.15},eOut);c.me(.32,{x:off(c,20,6),z,c:.8,l:.04,f:.4,b:-.44},{h:[.06,.1],w:.2,o:c.two,t:-.1},eOut);c.go(.3);}
    else{c.me(.13,{x:x-fa*8,z,c:.8,l:-.12,f:.34,b:-.46,th:.3},{h:[-.2,-.05],w:-.1,o:c.two,t:.05},eOut);c.me(.3,{x:off(c,24,0),z,c:.82,l:-.04,f:.38,b:-.42},{h:[.02,-.04],w:-.03,o:c.two,t:.04},eOut);c.go(.28);}},
  dagger(c){const{A,D,fa,z}=c,x=c.ax;if(c.miss){c.me(.13,{x:x+fa*8,z,c:.5,l:.62,f:.62,b:-.5,th:.3},{h:[.3,.66],w:1.3,o:()=>({x:A.p[CHE].x+fa*24,y:A.gr(A.p[CHE].x)-5}),t:.15},eOut);c.at(.12,()=>dust(A.p[HAB].x,A.gr(A.p[HAB].x),.7,A.dep));c.me(.34,{x:off(c,18,4),z,c:.68,l:.16,f:.44,b:-.5},{h:[.3,.2],w:.2,o:[.4,.1],t:-.15},eOut);c.go(.31);}
    else{c.me(.1,{x:x-fa*2,z,c:.7,l:.16,f:.46,b:-.46},{h:[-.1,.2],w:.2,o:[.6,-.1],t:.05},eOut);c.at(.1,()=>dust(A.p[FTF].x,A.gr(A.p[FTF].x),.8,A.dep));c.me(.24,{x:off(c,26,6),z,c:.74,l:-.02,up:8,f:.3,b:-.34,th:.6},{h:[.1,.1],w:-.3,o:[.4,-.2],t:0},eOut);c.me(.33,{x:off(c,30,0),z,c:.62,l:.2,f:.44,b:-.46},{h:[.2,.05],w:-.4,o:[.4,-.1],t:.05},eIn);c.go(.3);}},
  // he goes on with it, and it is the ground that stops him; or a flick to have it clean, and it hangs
  blade(c){const{A,fa,z}=c,x=c.ax;if(c.miss){c.me(.13,{x:x+fa*6,z,c:.65,l:.42,f:.58,b:-.48,th:.2},{h:[.36,.7],w:1.15,o:[.2,.5],t:.1},eOut);c.at(.12,()=>dust(A.p[TIP].x,A.gr(A.p[TIP].x),.8,A.dep));c.me(.24,{x:x+fa*2,z,c:.66,l:.2,f:.5,b:-.46},{h:[.34,.6],w:1.2,o:[.3,.3],t:-.2});c.me(.4,{x:off(c,18,4),z,c:.8,l:0,f:.4,b:-.42},{h:[.24,.12],w:-.5,o:[.44,.1],t:-.05},eOut);c.go(.36);}
    else{c.me(.12,{x:x-fa*4,z,c:.8,l:.06,f:.44,b:-.42},{h:[.56,.36],w:.95,o:[.2,.1],t:.05},eIn);c.at(.1,()=>whoosh(c,1));c.me(.32,{x:off(c,20,2),z,c:.86,l:-.06,f:.36,b:-.4},{h:[-.12,.5],w:1.9,o:[.4,0],t:-.05},eOut);c.go(.3);}},
  // it is in the ground, and he has to have it out; or its head goes down, and he has a breath over it
  axe(c){const{A,fa,z}=c,x=c.ax;if(c.miss){c.me(.11,{x:x+fa*2,z,c:.6,l:.46,f:.56,b:-.5,th:.2},{h:[.5,.76],w:1.12,o:c.two,t:.1},eIn);c.at(.1,()=>{if(!c.k.floor)floorHit(A,.4);});c.me(.24,{x:x-fa*4,z,c:.6,l:.14,f:.54,b:-.56,th:.2},{h:[.5,.74],w:1.1,o:c.two,t:-.25});c.at(.25,()=>{const q=A.p[TIP];if(DIRT())clods({x:q.x,y:A.gr(q.x)},{x:q.x-fa*16,y:A.gr(q.x)-50},A.dep,12);dust(q.x,A.gr(q.x),1.1,A.dep);S.hooks.sound('scuff',1);});c.me(.4,{x:off(c,24,4),z,c:.86,l:-.26,f:.3,b:-.5,th:.4},{h:[.2,-.3],w:-1.3,o:c.two,t:-.1},eOut);c.go(.37);}
    else{c.me(.15,{x:x-fa*6,z,c:.78,l:.12,f:.42,b:-.44},{h:[.44,.44],w:1.15,o:c.two,t:.05},eOut);c.me(.34,{x:off(c,18,2),z,c:.88,l:.02,f:.36,b:-.4},{h:[.36,.4],w:1.25,o:c.two,t:.16},eOut);c.go(.31);}},
  club(c){const{A,fa,z}=c,x=c.ax;if(c.miss){c.at(.01,()=>{A.spin={t0:S.t,t1:S.t+.2};});c.me(.12,{x:x+fa*4,z,c:.7,l:.3,f:.5,b:-.4,th:.3},{h:[-.1,.5],w:2.3,o:[.5,.1],t:.1},null);c.me(.22,{x:x-fa*2,z,c:.82,l:-.22,f:.6,b:-.2,th:.4},{h:[-.4,.1],w:2.9,o:[.6,-.4],t:-.2},eOut);c.me(.38,{x:off(c,14,4),z,c:.76,l:.12,f:.36,b:-.5},{h:[.1,.3],w:1.2,o:[.5,-.1],t:.1},eOut);c.go(.33);}
    else{c.me(.16,{x:x-fa*4,z,c:.84,l:.02,f:.42,b:-.42},{h:[.2,.1],w:-.6,o:[.3,.2],t:0},eOut);c.me(.32,{x:off(c,14,4),z,c:.92,l:-.1,f:.36,b:-.38},{h:[.06,-.32],w:-2.35,o:[.1,.5],t:-.08},eOut);c.go(.3);}}};

// ---------- the plan ----------
const BLOW=['overhead','slash','thrust','sweep'];
const able=(A,D,kind,res,opts)=>CH.on&&BL.on&&!(DU.slips&&DU.slips(D,res))&&!S.warming&&DU.live()&&D===hero()&&A.team===1&&!A._duB&&BLOW.includes(kind)&&!A.clinch&&!D.clinch&&!D.downed&&!A.downed&&!A.mount&&!D.mount&&!D.oneArm&&!A.oneArm&&!(opts&&opts.res2)&&!res.weaponHit&&!A.wp.unarmed&&!A.wp.gun&&['hit','crit','block','dodge','fumble'].includes(res.out)&&
  !(landed(res)&&(D.hp-res.dmg<=0||!CH.big.canCrash(res)))&&!tableBetween(A,D)&&!(S.divs.length&&divBetween(A,D));
{const pa=planAttack;planAttack=function(A,D,kind,res,opts){if(!able(A,D,kind,res,opts))return pa.apply(this,arguments);
  const fa=Math.sign(D.station-A.station)||A.facing,dice=animDice(res,'blows'),has=HAS(A),thr=kind==='thrust',R=thr?A.arm*.74+A.wp.len*.9:LONG(has)?reach(A):Math.max(72,reach(A)),x0=D.station-fa*(R+14);
  if(Math.abs(clampSt(A,x0,D.lane)-x0)>8)return pa.apply(this,arguments);   // (no floor for it: his back is to a wall)
  A.facing=fa;D.facing=-fa;const miss=!landed(res),c=sheet(A,D,read(A,D,res),kind);
  let k=kind;if(kind==='slash'&&(BL.rise!=null?BL.rise:dice()<.4))k='rise';
  Object.assign(c,{pace:(has==='axe'?1.1:1)*(CH.brisk?.84:1),kind:k,k:has==='axe'?heavyBack(K[k]):LONG(has)?K[k]:short(K[k]),R,d1:thr?A.wp.len*.95:along(A),two:LONG(has)?both(A):has==='dagger'?[.36,-.2]:[.3,.1],off:[.36,-.2],z:D.lane-4,zz:aside({D,idx:A.idx,dx:D.station},30),kd:!!res.kd&&!miss,wound:!miss,miss,out:res.out,ans:D.react||null,slip:null,fum:res.out==='fumble',K:0,
    kn:clamp(res.knock||18,14,46)});c.ax=A.p[PEL].x;c.g=(c.dx-c.ax)*fa;c.slam=miss?null:CH.big.way(c,res,c.dx,has==='dagger'?470:640);
  // (to within d of where he will strike from)
  c.near=(t,d,b,h,z)=>c.me(t,{x:c.dx-fa*(c.R+Math.min(d,Math.max(14,c.g-c.R))),z:z==null?c.z:z,...b},{o:c.two,t:.05,...h},eOut);
  // how he starts: what fits, and not what he did last
  const M=A._bl||(A._bl=[]);let pick=null,top=-1e9;for(const q in L){const Q=L[q];if(Q.by&&Q.by!==has)continue;const i=M.lastIndexOf(q),w=Q.go(c,c.g)-(i<0?0:i===M.length-1?3:1)+dice()*1.3;if(w>top){top=w;pick=q;}}if(BL.lead&&(!L[BL.lead].by||L[BL.lead].by===has))pick=BL.lead;M.push(pick);if(M.length>3)M.shift();
  L[pick].do(c);const t1=c.t;
  let a=c.ans==='turn'?'slip':c.ans;if(!a||!WORKS[a])a=miss?(res.out==='block'?'parry':'none'):'none';(miss?WORKS:FAILS)[a](c);if(!c.quit)END[has](c);
  // (his weapon is on its way from t1: all the rest of it waits for it)
  CH.big.kit.late(c,t1);
  if(!miss&&!c.slam)res.knock=0;BL.used[pick+' '+k+' '+a+(miss?' ok':' no')]=(BL.used[pick+' '+k+' '+a+(miss?' ok':' no')]||0)+1;
  return stage(A,D,res,c,{Tend:Math.max(c.t+(CH.brisk?.16:.26),c.Tk+(c.slam?c.t0+c.slam.Tf+.8:CH.brisk?.4:.5)),out:CH.brisk?.16:.26,log:{beats:[pick,k+' '+a+(miss?'':' fails')],log:[[L[pick].n,'',0],[c.n,'',+t1.toFixed(2)]]},two:LONG(has),say:Tend=>BL.log={who:A.name,lead:pick,kind:k,ans:a,ok:miss,n:c.n,kd:c.kd,t1,Tk:c.Tk,Tend}});};}
})();
