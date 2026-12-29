// ===== THE GAME'S OWN KILLS, AS THE ENDS OF SEQUENCES (28 Dec; in the page on the branch claude/combat-phrases only) =====
// "Did stab animations and decapitations go away though?" They had. A sequence that kills ended in one of its own endings, so the special kills of
// V124 (sk_feel.js KILLS: nailed to the wall, kicked off the blade, laid on the table and the point down, over his shoulder, through the back, his
// own blade) were seen no more; and a head came off only at the end of a turn, which the new fight rules hardly ever give him. Here each of those
// kills is an ending like the others, begun from wherever the sequence has got the two of them to, and there are two more ways to lose a head.
// How often one does is the game's own say again (c.head, phrase.js).
(function(){
'use strict';
const CH=window.CHOREO,BK=FEEL.book;if(!CH||!CH.B||!BK)return;
const {mix,chest,belly,neck,gore,push,TOP,dying,spray,through,after,streak}=FEEL.kit,{beyond}=CH.kit,B=CH.B,N={};
const upr=c=>!c.air&&!c.laid&&!c.down&&!c.behind&&!c.over&&!c.swap&&!c.low;
// (written from where the two of them stand: they are put where the sequence has got them to while it is read, and back again)
function there(c,fn){const{A,D}=c,a=A.station,d=D.station;A.station=c.ax;D.station=c.dx;try{return fn();}finally{A.station=a;D.station=d;}}
const WHY={wall:'the wall is right behind him',table:'there is a table right behind him',close:'too close for anything longer'};
for(const k in BK.KILLS){const K=BK.KILLS[k];if(K.down||K.lash||K.ctx==='back')continue;const f={slash:-3,overhead:-3,thrust:-3,sweep:-3};K.by.forEach((q,i)=>{f[q]=[2.4,1.7,1.2,1][i]||1;});
  N['k_'+k]={slot:'end',n:K.n,as:K.as,for:f,head:k==='knees',can:c=>upr(c)&&there(c,()=>BK.fits(c.A,c.D,k,c.fa)),want:(m,c)=>[K.ctx==='close'?.4+(c.close?.8:0):K.ctx?1.7:.8,WHY[K.ctx]||K.say],
    do(c){const{A,D,fa}=c,M=there(c,()=>K.plan(A,D,fa,c.dx)),t0=c.t,dx=c.dx,free=M.Tfree;
      for(const q of M.a)if(q[0]>0&&q[1]!=='guard'&&q[0]<=free+.12){c.put(c.a,q[0]/c.pace,q[1],q[2],q[3]);if(q[1]&&q[1].x!=null)c.ax=q[1].x;}
      for(const q of M.d)if(q[0]>0)c.put(c.d,q[0]/c.pace,q[1]==='guard'?{x:dx,c:.84,l:0}:q[1],q[2]==='guard'?{h:[.4,-.25],w:-.8,o:[.3,-.1],t:0}:q[2],q[3]);
      for(const e of M.ev)c.at(e[0]/c.pace,e[1]);
      c.Tk=t0+M.Tk;c.C=M.C;c.dead=M.dead;if(M.endX!=null)c.ax=M.endX;c.go((free+.12)/c.pace);}};}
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
for(const k in N){N[k].k=k;B[k]=N[k];}
})();
