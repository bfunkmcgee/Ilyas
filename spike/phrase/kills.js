// ===== THE GAME'S OWN KILLS, AS THE ENDS OF SEQUENCES (since V143) =====
// "Did stab animations and decapitations go away though?" They had. A sequence that kills ended in one of its own endings, so the special kills of
// V124 (sk_feel.js KILLS: nailed to the wall, kicked off the blade, laid on the table and the point down, over his shoulder, through the back, his
// own blade) were seen no more; and a head came off only at the end of a turn, which the new fight rules hardly ever give him. Here each of those
// kills is an ending like the others, begun from wherever the sequence has got the two of them to, and there are two more ways to lose a head.
// How often one does is the game's own say again (c.head, phrase.js).
// Since the new fight rules went into a second fight: the two kills made from behind, and the two-man cuts, which those rules had switched off.
(function(){
'use strict';
const CH=window.CHOREO,BK=FEEL.book;if(!CH||!CH.B||!BK)return;
const {mix,chest,belly,neck,gore,push,TOP,dying,spray,through,after,streak}=FEEL.kit,{beyond,act,clash,trail,palm}=CH.kit,B=CH.B,N={};
const upr=c=>!c.air&&!c.laid&&!c.down&&!c.behind&&!c.over&&!c.swap&&!c.low;
// (written from where the two of them stand: they are put where the sequence has got them to while it is read, and back again)
function there(c,fn){const{A,D}=c,a=A.station,d=D.station;A.station=c.ax;D.station=c.dx;try{return fn();}finally{A.station=a;D.station=d;}}
// one of them from where the sequence has got to
function play(c,K){const{A,D,fa}=c,M=there(c,()=>K.plan(A,D,fa,c.dx)),t0=c.t,dx=c.dx,free=M.Tfree;
  for(const q of M.a)if(q[0]>0&&q[1]!=='guard'&&q[0]<=free+.12){c.put(c.a,q[0]/c.pace,q[1],q[2],q[3]);if(q[1]&&q[1].x!=null)c.ax=q[1].x;}
  for(const q of M.d)if(q[0]>0)c.put(c.d,q[0]/c.pace,q[1]==='guard'?{x:dx,c:.84,l:0}:q[1],q[2]==='guard'?{h:[.4,-.25],w:-.8,o:[.3,-.1],t:0}:q[2],q[3]);
  for(const e of M.ev)c.at(e[0]/c.pace,e[1]);
  c.Tk=t0+M.Tk;c.C=M.C;c.dead=M.dead;if(M.endX!=null)c.ax=M.endX;c.go((free+.12)/c.pace);}
// (what each is worth on top: the ones that need something the moment seldom has come when it has it, and those any moment will do for wait)
const RARE={edge:1.6,table:1,smash:.6,throw:.8,own:1.1,hilt:.6,two:.8,over:.5,pass:.9,open:.4,behind:-.1,three:-.3,boot:-.3,knees:-.3};
const WHY={wall:'the wall is right behind him',table:'there is a table right behind him',close:'too close for anything longer'};
for(const k in BK.KILLS){const K=BK.KILLS[k];if(K.down||K.lash||K.ctx==='back')continue;const f={slash:-3,overhead:-3,thrust:-3,sweep:-3};K.by.forEach((q,i)=>{f[q]=[2.4,1.7,1.2,1][i]||1;});
  N['k_'+k]={slot:'end',n:K.n,as:K.as,for:f,head:k==='knees',can:c=>upr(c)&&there(c,()=>BK.fits(c.A,c.D,k,c.fa)),want:(m,c)=>[(K.ctx==='close'?.4+(c.close?.8:0):K.ctx?1.7:.8)+(window.DUEL&&DUEL.live()&&RARE[k]||0),WHY[K.ctx]||K.say],
    do:c=>play(c,K)};}
// ---------- the heads ----------
function off(D,fa,t){after(t,()=>{if(gore())sever(D,fa,false);else spray(D,neck(D)(),fa,14,.9);S.hooks.sound('crit',26,{s:'finish_neck'});S.shake=Math.max(S.shake,4);S.freeze=Math.max(S.freeze,.05);});}
// (up on his knees with nothing on his shoulders, and over)
const gone=(D,x,fa,t)=>[[t+.12,{x:x+fa*2,c:.86,l:-.04},{h:[.28,.4],w:.8,o:[.25,.3],t:0},eOut],[t+.34,{x:x+fa*2,c:.78,l:.02},{h:[.18,.64],w:1.2,o:[.18,.6],t:0}],[t+.56,{x:x,c:.46,l:.1,f:.02,b:-.5},{h:[.16,.7],w:1.3,o:[.15,.62],t:.1},eIn]];
N.clean={slot:'end',n:'One clean cut',as:'slash',head:true,for:{slash:1.6,overhead:-1,thrust:-4,sweep:-2},can:upr,want:(m,c)=>[.6-m.hurt*.3,'one is enough, and he does not know it yet'],do(c){const{A,D,fa,z}=c,dx=c.dx;
  c.me(.13,{x:dx-fa*76,z,c:.74,l:.02,f:.34,b:-.44,th:.3},{h:[-.44,-.32],w:-3,o:[.5,-.1],t:0},eOut);c.him(.12,{x:dx,c:.82,l:-.02},{h:[.4,-.05],w:-.3,o:[.32,-.05],t:0});c.go(.16);c.at(.03,()=>S.hooks.sound('swoosh',1.6,{A}));
  c.Tk=c.t+.09*c.pace;c.C=neck(D);c.me(.085,{x:dx-fa*66,z,c:.8,l:.18,f:.5,b:-.46},{...through(A,neck(D),50,-.05),o:[-.42,.1],t:.05},eIn);c.at(.09,()=>streak(neck(D)(),fa,D.dep));
  // and the two of them stand there
  c.me(.2,{x:dx-fa*60,z,c:.7,l:.22,f:.56,b:-.5,th:.2},{h:[.62,.42],w:.72,o:[-.45,.2],t:.1},eOut);c.me(.62,{x:dx-fa*60,z,c:.72,l:.18,f:.55,b:-.5,th:.2},{h:[.58,.46],w:.78,o:[-.4,.24],t:.12});c.go(.7);
  c.dead=()=>{off(D,fa,.4);dying(D,.98,[[.08,{x:dx+fa*2,c:.9,l:-.03},{h:[.36,.1],w:.2,o:[.3,.1],t:-.06},eOut],[.4,{x:dx+fa*2,c:.9,l:0},{h:[.3,.36],w:.7,o:[.26,.3],t:0}],...gone(D,dx,fa,.4)],()=>push(D,-fa*30,20,TOP));};}};
N.passhead={slot:'end',n:'Gone by, with his head',as:'slash',head:true,for:{slash:1.6,overhead:-3,thrust:-3,sweep:-.6},can:c=>upr(c)&&beyond(c,98),want:(m,c)=>[.7+(m.alone?.4:0)-m.hurt*1.4,'by him, and it is done'],do(c){const{A,D,fa,z}=c,dx=c.dx,by=dx+fa*90;
  c.me(.12,{x:dx-fa*62,z:z-7,c:.68,l:.34,f:.36,b:-.46,th:.3},{h:[-.46,-.1],w:2.95,o:[.4,0],t:-.12},eOut);c.him(.13,{x:dx,c:.8,l:0},{h:[.4,-.2],w:-.6,o:[.3,-.1],t:0});c.go(.13);c.at(.02,()=>{S.hooks.sound('swoosh',1.7,{A});A.flair={until:S.t+.3,ghost:true,next:0,from:S.t};});
  c.me(.08,{x:dx-fa*22,z:z-7,c:.82,l:.2,f:.5,b:-.46,th:.3},{...through(A,neck(D),32,-.12),o:[-.3,.1],t:-.1},null);c.at(.085,()=>{const q=neck(D)();streak(q,fa,D.dep);S.freeze=Math.max(S.freeze,.08);});
  c.me(.25,{x:by,z:z-6,c:.58,l:.34,f:.64,b:-.6,th:.2},{h:[.8,-.36],w:-.45,o:[-.5,.2],t:-.15},eOut);c.at(.23,()=>dust(A.p[FTF].x,A.gr(A.p[FTF].x),1.1,A.dep));c.him(.2,{x:dx+fa*3,c:.92,l:-.03,f:.3,b:-.3,th:.4},{h:[.42,.1],w:.2,o:[.28,.1],t:-.04},eOut);
  c.me(.62,{x:by+fa*2,z:z-6,c:.6,l:.3,f:.62,b:-.58,th:.3},{h:[.8,-.3],w:-.4,o:[-.5,.24],t:-.12});c.him(.64,{x:dx+fa*3,c:.92,l:0,f:.3,b:-.3,th:.4},{h:[.36,.34],w:.7,o:[.25,.3],t:0});c.go(.62);c.Tk=c.t+.05;c.C=neck(D);
  c.dead=()=>{off(D,fa,.012);dying(D,.6,gone(D,dx,fa,.02),()=>push(D,fa*40,10,TOP));};}};
// ---------- from behind ----------
// The two that are made at a man's back. Nobody turns his back on him under the new rules, so he turns the man: by the shoulder, and round.
for(const k of['throat','spine']){const K=BK.KILLS[k];N['k_'+k]={slot:'end',n:K.n,as:K.as,for:k==='throat'?{slash:2.2,sweep:1.4,overhead:-3,thrust:-3}:{overhead:2.2,thrust:1.9,slash:-3,sweep:-3},can:c=>upr(c)&&!(c.E&&c.m.eback)&&!c.D.beast&&(!K.fits||K.fits(c.D,c.A,c.fa)),want:(m,c)=>[(k==='throat'?1.5:.5)+(c.atb?5:0)+(c.st==='open'?.5:0)-m.hurt,'a hand on his shoulder, and he is facing the other way'],
  do(c){const{A,D,fa,z}=c,dx=c.dx,sh=()=>{const q=mix(D.p[CHE],D.p[HEAD],.1);return{x:q.x-fa*3,y:q.y+3};};
    // (he is there already: he slipped the blow and came round to it)
    if(c.atb){c.me(.09,{x:dx-fa*50,z,c:.8,l:.12,f:.42,b:-.42},{h:[-.36,.2],w:2.4,o:sh,t:.05},eOut);c.go(.09);play(c,K);return;}
    c.me(.11,{x:dx-fa*52,z,c:.78,l:.2,f:.44,b:-.42},{h:[-.34,.25],w:2.3,o:sh,t:.05},eOut);c.him(.11,{x:dx,c:.8,l:.04},{h:[.38,-.1],w:-.5,o:[.3,0],t:0});c.at(.11,()=>{S.hooks.sound('thud',150);S.shake=Math.max(S.shake,3);});
    c.me(.24,{x:dx-fa*50,z,c:.82,l:-.12,f:.34,b:-.44,th:.2},{h:[-.36,.2],w:2.5,o:[.3,-.05],t:-.05},eOut);c.him(.17,{x:dx-fa*3,c:.78,l:.2,f:.3,b:-.3,th:.4},{h:[.5,.1],w:.2,o:[.4,-.2],t:.2},null);c.at(.18,()=>{D.facing=fa;S.hooks.sound('coat_sweep',1);dust(D.p[FTF].x,D.gr(D.p[FTF].x),.9,D.dep);});
    c.him(.27,{x:dx+fa*5,c:.78,l:.14,f:.42,b:-.4,th:.2},{h:[.45,.15],w:.1,o:[.5,-.25],t:.15},eOut);c.dx=dx+fa*5;c.go(.26);play(c,K);}};}
// ---------- two men with one cut ----------
// The Whirlwind and the Sweeping crescent, which the new rules do not throw as blows of their own. The one he aims at takes it. The other gets his
// weapon in the way, or his feet out of it, and gives ground: the rules do no more to him than that (a Sweep shakes whoever stands near).
const other=(c,near)=>{const E=c.E;return!!E&&!E.dead&&!E.downed&&!E._duW&&!E.clinch&&!E.beast&&near(E);};
const at2=c=>c.E.station,low=c=>c.cmd==='sweep',where=c=>{const D=c.D;return !low(c)&&c.head&&!c.wound?neck(D):low(c)?()=>mix(mix(D.p[FTF],D.p[KNF],.4),mix(D.p[FTB],D.p[KNB],.4),.4):()=>mix(D.p[PEL],D.p[CHE],c.wound?.6:.9);};
// what it does to the first of them
function takes(c,dx){const{D,fa}=c,pt=c.C;if(!c.wound){if(c.head&&!low(c)){c.C=neck(D);c.dead=()=>{off(D,fa,.01);dying(D,.62,gone(D,dx,fa,.03),()=>push(D,fa*60,10,TOP));};return;}c.dead=()=>{spray(D,pt(),fa,22,1.1);dying(D,.4,[[.1,{x:dx+fa*4,c:.8,l:-.2,f:.4,b:-.3,th:.5},{h:[.5,-.3],w:-.8,o:[.5,-.4],t:-.4},eOut],[.26,{x:dx+fa*8,c:.62,l:.2,f:.2,b:-.4},{h:[.2,.6],w:1.2,o:pt,t:.3}],[.4,{x:dx+fa*8,c:.46,l:.1,f:.04,b:-.5},{h:[.16,.7],w:1.3,o:[.15,.6],t:.3},eIn]],()=>push(D,fa*90,10,TOP));};return;}
  c.Dend=dx+fa*Math.max(18,c.K);c.live=()=>{const X=c.Dend,hurt=()=>{const q=pt();return{x:q.x+D.facing*4,y:q.y+2};};act(D,low(c)?[[.1,{x:dx-fa*2,c:.6,l:.5,f:.1,b:-.5,th:.4},{h:[.6,.3],w:.4,o:[.65,.4],t:.1},eOut],[.28,{x:dx,c:.44,l:.46,f:.2,b:-.54,th:.3},{h:[.5,.6],w:.7,o:palm(D),t:0},eIn],[.6,{x:X,c:.72,l:.14,f:.34,b:-.38,th:.3},{h:[.45,.1],w:-.2,o:[.25,.2],t:.05},sstep],[1,'guard','guard']]:
    [[.1,{x:dx+fa*7,c:.82,l:-.18,th:.5},{h:[.5,-.1],w:-.3,o:[.5,-.3],t:-.2},eOut],[.34,{x:dx+fa*12,c:.7,l:.3,f:.38,b:-.44},{h:[.4,.45],w:.8,o:hurt,t:.3},eOut],[.62,{x:X,c:.76,l:.16},{h:[.36,.25],w:.3,o:hurt,t:.1}],[1,'guard','guard']],1.01);};}
// and to the second: s the side of him he is on, away from Ilyas
function spared(c,t,s){const E=c.E,e0=at2(c),hop=low(c);c.other(t-.12,{x:e0,c:.76,l:.04},{h:[.4,-.36],w:-1,o:[.3,-.2],t:0},eOut);
  if(hop)c.other(t+.02,{x:e0+s*8,c:.68,up:34,l:.12,f:.34,b:-.24,th:.95},{h:[.1,-.7],w:-2,o:[.5,-.5],t:.05},eOut);else c.other(t+.02,{x:e0+s*8,c:.8,l:-.34,f:.38,b:-.44,th:.2},{h:[.3,-.5],w:-1.5,o:[.44,-.4],t:-.3},eOut);
  c.at(t,()=>{if(E.dead||E.downed)return;if(hop){dust(E.p[FTB].x,E.gr(E.p[FTB].x),1,E.dep);S.hooks.sound('vault',.6);}else clash(mix(E.p[HAF],E.p[TIP],.5),E);});c.other(t+.18,{x:e0+s*14,c:.7,l:-.06,f:.44,b:-.42},{h:[.34,-.2],w:-.9,o:[.4,-.2],t:-.08},eOut);c.other(t+.34,{x:e0+s*8,c:.8,l:0},{h:[.4,-.25],w:-.9,o:[.3,-.1],t:0});}
// or it takes him as well (the rules say when: spike/duel/double.js). E: the second man, pt where it goes through him, s which way it sends him, up: it
// comes up through him
function felled(c,E,pt,s,up){const p=c.pace,e0=E.station;c.C2=pt;c.dir2=s;c.dead2=()=>{spray(E,pt(),s,22,1.1);S.shake=Math.max(S.shake,6);const w=()=>{const q=pt();return{x:q.x-s*4,y:q.y+3};},f=E.facing===s?-1:1;
  dying(E,.5*p,up?[[.1,{x:e0+s*8,c:.94,l:-.36*f,f:.24,b:-.3,th:.6,up:5},{h:[.42,-.7],w:-1.4,o:[.42,-.7],t:-.4*f},eOut],[.3,{x:e0+s*20,c:.8,l:-.3*f,f:.4,b:-.3},{h:[.3,.1],w:.4,o:w,t:-.3*f}],[.5*p,{x:e0+s*26,c:.5,l:-.1*f,f:.1,b:-.5},{h:[.2,.6],w:1.2,o:w,t:-.1*f},eIn]]:
    [[.1,{x:e0+s*7,c:.8,l:-.24*f,f:.4,b:-.3,th:.5},{h:[.5,-.3],w:-.8,o:[.5,-.4],t:-.36*f},eOut],[.28,{x:e0+s*12,c:.64,l:.2*f,f:.22,b:-.42},{h:[.24,.6],w:1.2,o:w,t:.3*f}],[.5*p,{x:e0+s*12,c:.46,l:.12*f,f:.04,b:-.5},{h:[.18,.7],w:1.3,o:w,t:.3*f},eIn]],()=>push(E,s*(up?170:110),up?-10:10,TOP));};}
function second(c,t,s){const E=c.both;if(!E){spared(c,t,s);return;}const pt=low(c)?()=>mix(mix(E.p[FTF],E.p[KNF],.5),mix(E.p[FTB],E.p[KNB],.5),.4):()=>mix(E.p[PEL],E.p[CHE],.86);
  c.other(t-.1,{x:at2(c),c:.79,l:.02},{h:[.4,-.3],w:-.9,o:[.32,-.15],t:0},eOut);c.T2=c.t+t*c.pace;c.at(t,()=>streak(pt(),s,E.dep));felled(c,E,pt,s);}
// one in front of him, and then round to the one behind
const whirl={n:'One out, round on the next',as:'slash',both:'can',for:{slash:1.2,sweep:1.6,overhead:-4,thrust:-4},can:c=>c.both?!c.wound&&c.m.eback&&(c.cmd==='slash'||c.cmd==='sweep'):upr(c)&&other(c,E=>c.m.eback&&Math.abs(E.station-(c.dx-c.fa*70))<160&&Math.abs(E.lane-c.D.lane)<70),want:(m,c)=>[(tq2(c,'whirl')?4.2:.2)+(c.head&&!low(c)?4.2:0)-m.hurt*.8,'one on each side of him, and one cut'],
  do(c){const{A,E,fa,z}=c,dx=c.dx,L=low(c),ax=dx-fa*70,pt=where(c),e0=at2(c),ze=lerp(z,E.lane-4,.4);c.me(.12,{x:ax-fa*6,z,c:L?.48:.8,l:L?.2:-.02,f:.4,b:-.44},{h:L?[-.4,.46]:[-.44,-.12],w:L?2.7:2.95,o:[.42,-.08],t:-.05},eOut);c.him(.14,{x:dx,c:.79,l:0},{h:[.4,-.2],w:-.6,o:[.3,-.1],t:0});c.at(.02,()=>{if(window.CRASH)CRASH.see={A:c.D,x:at2(c)-fa*26,dep:E.lane,till:S.t+.95};});c.at(.08,()=>{trail(A,.55);S.hooks.sound('swoosh',1.5,{A});});   // (the picture takes in the man at his back)
    c.Tk=c.t+.205*c.pace;c.C=pt;c.me(.195,{x:ax+fa*4,z,c:L?.42:.74,l:L?.4:.22,f:.52,b:-.48},{...through(A,pt,50,L?.12:-.05),o:[-.42,.1],t:0},eIn);
    // on round without stopping, and the whole length of it at the other as he faces him
    const bx=ax-fa*clamp(Math.abs(e0-ax)-104,0,60);c.at(.225,()=>{A.spin={t0:S.t,t1:S.t+.42*c.pace};});c.at(.34,()=>S.hooks.sound('swoosh',1.7,{A}));
    // (in a spin he is drawn whole as he comes round: with the arm out in front of him all the way it is out at the other man at the half of it)
    c.me(.31,{x:lerp(ax,bx,.4),z,c:L?.42:.72,l:.14,f:.44,b:-.46},{h:[.8,L?.5:.02],w:L?.2:-.02,o:[-.4,.15],t:0},null);c.me(.43,{x:bx,z:ze,c:L?.42:.7,l:.26,f:.56,b:-.5},{h:[.95,L?.46:-.03],w:L?.12:-.04,o:[-.5,.1],t:0},null);second(c,.43,-fa);
    c.me(.56,{x:lerp(ax,bx,.6),z:ze,c:L?.56:.76,l:.12,f:.46,b:-.46},{h:[.66,L?.1:-.2],w:-.3,o:[-.3,.2],t:0},null);c.me(.68,{x:ax,z,c:.8,l:.03,f:.38,b:-.42},{h:[.3,-.3],w:-.9,o:[.3,.05],t:0},eOut);c.go(.72);takes(c,dx);}};
// one long one, across the man and the man beside him
const crescent={n:'One out, on to the next',as:'slash',both:'can',for:{slash:1.2,sweep:1.4,overhead:-4,thrust:-4},can:c=>c.both?!c.wound&&!c.m.eback&&(c.cmd==='slash'||c.cmd==='sweep'):upr(c)&&!c.m.slab&&other(c,E=>!c.m.eback&&(E.station-c.dx)*c.fa>-30&&(E.station-c.dx)*c.fa<104&&Math.abs(E.lane-c.D.lane)<66),want:(m,c)=>[(tq2(c,'whirl')?4.2:.2)+(c.head&&!low(c)?4.2:0)-m.hurt*.6,'they are standing close enough together'],
  do(c){const{A,E,fa,z}=c,dx=c.dx,L=low(c),pt=where(c),e0=at2(c),ze=lerp(z,E.lane-4,.5);c.me(.15,{x:dx-fa*98,z,c:L?.52:.86,l:L?.14:-.16,f:.3,b:-.42,th:.3},{h:L?[-.42,.42]:[-.46,-.3],w:L?2.75:3.05,o:[.5,-.12],t:-.1},eOut);c.him(.16,{x:dx,c:.79,l:0},{h:[.4,-.2],w:-.6,o:[.3,-.1],t:0});c.at(.13,()=>{trail(A,.4);S.hooks.sound('swoosh',1.8,{A});});
    c.Tk=c.t+.235*c.pace;c.C=pt;c.me(.225,{x:dx-fa*66,z,c:L?.42:.7,l:L?.4:.26,f:.62,b:-.52,th:.2},{...through(A,pt,50,L?.1:-.02),o:[-.46,.1],t:.05},eIn);c.me(.32,{x:dx-fa*52,z:ze,c:L?.42:.66,l:.36,f:.68,b:-.58,th:.2},{h:[.96,L?.44:-.08],w:L?.1:-.12,o:[-.5,.15],t:0},null);second(c,.32,fa);
    c.me(.42,{x:dx-fa*52,z:ze,c:L?.48:.7,l:.22,f:.66,b:-.56,th:.2},{h:[.3,-.6],w:-2,o:[-.45,.3],t:-.05},eOut);c.me(.62,{x:dx-fa*80,z,c:.8,l:.02,f:.4,b:-.42},{h:[.3,-.3],w:-1.1,o:[.3,.05],t:0},eOut);c.go(.6);takes(c,dx);}};
const tq2=(c,k)=>c.fl===k;
N.whirledk={slot:'end',...whirl};N.crescentk={slot:'end',...crescent};N.whirled={slot:'cut',...whirl};N.crescent={slot:'cut',...crescent};
for(const k in N){N[k].k=k;B[k]=N[k];}
CH.kit.felled=felled;
})();
