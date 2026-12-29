// ===== THE SLIP, AND OVER THE TOP OF A MAN (docs/open-sketches.md) =====
// "I really liked the slip movement of the previous version and how he would vault over foes at certain points". Before there were sequences
// every blow that missed him was got out of in a way of its own (sk_elf.js: over the man with a hand on his shoulder, off the point in a turn,
// over a sweep, or aside with his afterimages after him), about once a fight for the big ones. The men's own sequences (blows.js, bigblow.js)
// took their place, and the Slip was a button only when it happened to be the surest. So it is a button always, and what it does is the
// game's own again, with a use of its own: where there is floor for it he ends at the man's back, and cuts from there.
(function(){
'use strict';
const DU=window.DUEL,CH=window.CHOREO;if(!DU||!CH||!CH.B||typeof elfEvade!=='function')return;
const SL=window.SLIP={on:true,used:{},last:[],force:null};
// a blow he is out of the way of by slipping it, or by nothing but being quick: the sequences leave it to the game
DU.slips=(D,res)=>SL.on&&CH.on&&DU.live()&&D===hero()&&!!res&&res.out==='dodge'&&(D.react==='slip'||!D.react)&&!D.downed&&!D.clinch&&!D.mount;
V11.duelStart.push(()=>{SL.last=[];});
// (is there floor at his back? sx: where he strikes from)
SL.room=(A,D,sx)=>!A.beast&&!A.clinch&&!A.downed&&!tableBetween(A,D)&&!(S.divs.length&&divBetween(A,D))&&Math.abs(sx-D.station)<170&&vaultSpot(A,D,sx);
// (a slip that works is a slip: the dice can call it stopped on the blade as well, which is the parry's to do)
RULES.add({id:'duel.slip.clean',src:'New rules',on:'dmg',label:'he is not there',when:x=>SL.on&&DU.live()&&x.D===hero()&&x.D.react==='slip'&&x.r.out==='block',edit:x=>{x.r.out='dodge';x.r.guardBreak=false;return['he is not there',0];}});
let got=null;
// over him more often than round him, and never the same one three times running
{const es=evadeStyle;evadeStyle=function(ex){const b=es.apply(this,arguments),A=ex.A,D=ex.D,P=ex.plan;got=null;if(!b||!DU.slips(D,ex.res))return b;
  // (a sweep he leaps; now and then he goes on up, and over the man too)
  if(b.style==='leap'&&((ex.res.seed>>>9)%100>=45||!SL.room(A,D,P.strikeX)))return b;
  const v=SL.room(A,D,P.strikeX);if(!v)return b.style==='vault'?{style:'blur'}:b;
  const u=((ex.res.seed>>>7)%1000)/1000,L=SL.last.slice(-2);let k=u<.64?'vault':'round';if(L.length===2&&L[0]===k&&L[1]===k)k=k==='vault'?'round':'vault';if(SL.force)k=SL.force;SL.last.push(k);SL.used[k]=(SL.used[k]||0)+1;
  return got={style:k,...v};};}
// round him: low past his shoulder on the side there is room, a full turn, and up at his back
{const ee=elfEvade;elfEvade=function(ex){got=null;const q=ee.apply(this,arguments),st=got;got=null;if(!st||st.style!=='round')return q;
  const A=ex.A,D=ex.D,P=ex.plan,Ti=P.Timp,{land,dir}=st,sx=P.strikeX,b0={...(D.curBody||D.guardBody())},a0={...(D.curArm||D.guardArm())},ev=[],z0=D.lane,sides=[z0+46,z0-46].filter(z=>laneOK(D,z)),to=sides.length?sides[(ex.res.seed>>>5)%sides.length]:z0;
  const T0=Math.max(.03,Ti-.16),Tm=Ti+.1,Tl=Ti+.3,Te=Tl+.3;
  const body=bodyKeys(D,[[0,b0],[T0,'spinSet',{px:D.station,pz:z0,crouch:.66,lean:.24},eOut],[Ti,'spinOff',{px:lerp(D.station,sx,.42),pz:to,crouch:.6,lean:.3},eOut],[Tm,'spinOff',{px:lerp(sx,land,.12),pz:to,crouch:.6,lean:.22},null],[Tl,'spinOff',{px:land,pz:z0,crouch:.7,lean:.04},eOut],[Te,'guard',{px:land,pz:z0},sstep]]);
  const arm=armKeys(D,[[0,a0],[Ti,'spinOff',eOut],[Tl,'spinOff'],[Te,'guard',sstep]]);D.spin={t0:S.t+T0,t1:S.t+Tl};D.blur=S.t+Tl+.2;D.flare=Math.max(D.flare||0,.9);
  ev.push({t:Ti,fn:()=>{popup(D,'Round him','#ffe299',null,20,-34);S.hooks.sound('vault',.7);if(!S.warming)S.slowT=Math.max(S.slowT,.22);}},
    {t:Ti+.01,fn:()=>{const e=S.game.ex;if(e&&e.openAt!=null&&e.openFor===D)e.openAt=Math.max(e.openAt,S.t+(Tl-Ti-.01)/(e.rate||1)+.02);}},
    {t:Tm,fn:()=>{if(D.dead||D.downed)return;D.facing=-dir;D.station=land;resyncSides();}},
    {t:Tl,fn:()=>{if(D.dead)return;D.station=clampSt(D,land);D.facing=Math.sign(A.station-D.station)||-dir;resyncSides();resolveStations();dust(D.p[FTF].x,D.gr(D.p[FTF].x),.9,D.dep);}});
  let act={t0:S.t,end:Te,body,arm,quiet:true};if(P.combo)act=comboReact(D,A,P.combo,act,true);D.action=act;
  if(P.react){const rev=new Set(P.react.evs||[]);P.events=P.events.filter(e=>!rev.has(e));}
  P.react=act;P.events.push(...ev);P.slip=null;if(ex.perf)ex.perf.slip=null;ex.evade={style:'round',D};return q;};}

// ---------- his own way over a man ----------
// The same thing on the attack: a hand on his shoulder, over the top, and across the back of him as he comes down. It is a way for a Slash or an
// Overhead to go when there is Flow in it, when the man has his guard up in front of him or is on his way in, and there is floor behind him.
const {mix,through,push,TOP,dying,spray,streak}=FEEL.kit,{act,trail}=CH.kit,B=CH.B;
function there(c,fn){const{A,D}=c,a=A.station,d=D.station;A.station=c.ax;D.station=c.dx;try{return fn();}finally{A.station=a;D.station=d;}}
const spot=c=>there(c,()=>{const v=vaultSpot(c.D,c.A,c.dx);return v&&v.dir===c.fa?v:null;});
const can=c=>CH.brisk&&!!DU.live()&&c.A===hero()&&!c.air&&!c.laid&&!c.down&&!c.behind&&!c.over&&!c.swap&&!c.low&&!c.kd&&!c.atb&&!c.loose&&!c.D.beast&&(c.dx-c.ax)*c.fa>30&&!!spot(c);
const want=(m,c)=>[1+.6*Math.min(2,DU.spent)+(c.st==='guard'?1.3:c.st==='coming'?1:c.st==='open'?.4:0)-m.hurt*1.6-m.shaky*.6,c.st==='guard'?'his guard is all in front of him':'there is floor behind him, and nobody on it'];
function go(c,kill){const{A,D,z}=c,fa=c.fa,dx=c.dx,v=spot(c),land=v.land,L=Math.max(46,(heightOf(D)+10-A.leg*.41)*.86),sh=()=>({x:D.p[CHE].x,y:D.p[CHE].y-6}),up=b=>({z:c.dz,th:.95,...b}),over=c.cmd==='overhead',tip=c.cmd==='thrust',x1=dx+fa*Math.min(62,Math.abs(land-dx)),pt=()=>{const q=mix(D.p[PEL],D.p[CHE],.84);return{x:q.x+fa*3,y:q.y};};
  c.me(.08,{x:dx-fa*60,z,c:.64,l:.36,f:.44,b:-.42,th:.3},{h:[.1,-.3],w:-1.8,o:[.5,-.25],t:.1},eOut);c.at(.09,()=>{S.hooks.sound('vault',1);trail(A,.5);dust(A.p[FTB].x,A.gr(A.p[FTB].x),1.1,A.dep);});
  c.me(.2,up({x:lerp(dx-fa*60,dx,.6),c:.8,up:L*.62,l:.46}),{h:[.12,-.42],w:-1.9,o:sh,t:.15},eOut);c.him(.19,{x:dx,c:.72,l:.2,f:.42,b:-.34},{h:[.46,.24],w:.6,o:[.3,.14],t:.22},eOut);
  c.me(.3,up({x:dx,c:.72,up:L,l:.04}),{h:[.1,-.5],w:-2.1,o:sh,t:-.1},sstep);c.at(.29,()=>{A.facing=-fa;const q=D.p[CHE];if(!S.warming){S.punch={x:prjX(q.x,D.dep),t:0,z:.16};S.slowT=Math.max(S.slowT,.26);}});
  c.me(.41,up({x:lerp(dx,land,.64),c:.78,up:L*.58,l:-.14}),over?{h:[-.06,-.96],w:-2.4,o:[.3,-.6],t:0}:tip?{h:[-.3,-.24],w:.1,o:[.5,-.3],t:0}:{h:[-.36,-.36],w:-2.6,o:[.42,-.3],t:0},null);c.him(.42,{x:dx-fa*2,c:.8,l:.06,f:.4,b:-.36},{h:[.4,-.1],w:-.4,o:[.32,0],t:.05},eOut);
  c.me(.53,{x:land,z:c.dz,c:.6,l:.22,f:.44,b:-.46,th:.4},over?{h:[-.1,-.98],w:-2.45,o:[.3,-.5],t:.05}:tip?{h:[-.42,.02],w:-.04,o:[.55,-.08],t:0}:{h:[-.4,-.34],w:-2.6,o:[.42,-.1],t:.05},eIn);c.at(.53,()=>{dust(A.p[FTF].x,A.gr(A.p[FTF].x),1.1,A.dep);S.hooks.sound('thud',170);});
  c.fa=-fa;c.at(.57,()=>S.hooks.sound('swoosh',1.6,{A}));c.Tk=c.t+.67*c.pace;c.C=pt;
  c.me(.65,{x:x1,z:c.dz,c:.76,l:.3,f:.52,b:-.46,th:.2},{...through(A,pt,tip?36:46,over?.5:tip?-.05:.06),o:[-.3,.1],t:.05},eIn);c.at(.67,()=>streak(pt(),-fa,D.dep));
  c.me(.8,{x:x1+fa*2,z:c.dz,c:.64,l:.38,f:.56,b:-.5,th:.2},over?{h:[.44,.74],w:1.2,o:[-.3,.1],t:.05}:tip?{h:[-.12,.04],w:.02,o:[.5,-.05],t:.05}:{h:[.62,.4],w:.8,o:[-.42,.1],t:.05},eOut);c.go(kill?.9:.86);
  if(kill)c.dead=()=>{spray(D,pt(),-fa,20,1.1);dying(D,.46*c.pace,[[.1,{x:dx-fa*8,c:.86,l:-.34,f:.24,b:-.44,th:.5},{h:[.42,-.6],w:-1.2,o:[.42,-.6],t:-.35},eOut],[.3,{x:dx-fa*16,c:.74,l:-.16,f:.44,b:-.3},{h:[.4,.2],w:.6,o:[.42,.1],t:-.1}],[.46,{x:dx-fa*24,c:.5,l:.3,f:.2,b:-.52},{h:[.36,.5],w:1.1,o:[.4,.5],t:.2},eIn]],()=>push(D,-fa*150,20,TOP));};
  else{const p=c.pace;c.Dend=dx-fa*28;c.live=()=>{if(!D.dead)spray(D,pt(),-fa,10,.9);after(.46*p,()=>{if(!D.dead&&!D.downed)D.facing=fa;});act(D,[[.09,{x:dx-fa*9,c:.84,l:-.32,f:.24,b:-.44,th:.5},{h:[.44,-.55],w:-1.1,o:[.44,-.55],t:-.32},eOut],[.3*p,{x:dx-fa*28,c:.62,l:.4,f:.56,b:-.3,th:.3},{h:[.46,.5],w:1,o:[.42,.44],t:.28},eOut],[.6*p,{x:dx-fa*28,c:.74,l:.1,f:.4,b:-.42},{h:[.34,.1],w:-.2,o:[.32,.05],t:.05},sstep],[.86,'guard','guard']],.87);};}}
const after=FEEL.kit.after,SAY='Over him, and across the back',TIP='Over him, and into his back',FOR={slash:1.7,overhead:2.3,thrust:-9,sweep:-9},FORT={slash:-9,overhead:-9,thrust:2.2,sweep:-9};
B.overcut={k:'overcut',slot:'cut',n:SAY,as:'slash',for:FOR,can,want,do:c=>go(c,false)};
B.overkill={k:'overkill',slot:'end',n:SAY,as:'slash',for:FOR,can,want,do:c=>go(c,true)};
B.overtip={k:'overtip',slot:'cut',n:TIP,as:'thrust',for:FORT,can,want,do:c=>go(c,false)};
B.overpin={k:'overpin',slot:'end',n:TIP,as:'thrust',for:FORT,can,want,do:c=>go(c,true)};
for(const k of['overcut','overkill','overtip','overpin'])DU.least[k]=3;
SL.spot=spot;
})();
