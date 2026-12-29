// ===== TWO WITH ONE BLOW (docs/open-sketches.md) =====
// "I guess one thing to add would be double kills". The game had them, in the Whirlwind and the Sweeping crescent, and these rules do not throw
// those: what was left of them (kills.js) cut one man and let the other go. The rule here: a blow of his that kills a man goes on, and takes a second
// one who is near enough to it, has not got his guard up, and would be killed by the same blow (carry: how much of it is left for him). The button says
// "Kills both" when it would. Nothing else is done to the second man: he falls or he is not touched.
(function(){
'use strict';
const DU=window.DUEL,CH=window.CHOREO;if(!DU||!CH||!CH.B||!CH.kit.felled)return;
const DB=window.DOUBLE={on:true,carry:1,used:{}};
// who that is, if anybody. ahead: past the man or at his side; behind: at Ilyas's back once he is up to the man (not with the point)
DU.double=(A,D,k,dmg)=>{if(!DB.on||!CH.on||!DU.live()||A!==hero()||!D||D.downed||D.clinch||D.beast||!ATTACKS.includes(k)||(DU.stays(k)&&DU.whipOK(A,D)))return null;
  const fa=Math.sign(D.station-A.station)||A.facing,x0=D.station-fa*70;let best=null,bd=1e9;
  for(const E of S.F){if(!E||E===D||E===A||E.team===A.team||E.dead||E.downed||E.clinch||E.npc||E.beast||E.gone||E.walkIn||E.hp>dmg*DB.carry||DU.state(E)==='guard')continue;
    const r=(E.station-D.station)*fa,z=Math.abs(E.lane-D.lane),ahead=k==='thrust'?r>16&&r<128&&z<40:r>-30&&r<108&&z<66,behind=k!=='thrust'&&(E.station-x0)*fa<-24&&Math.abs(E.station-x0)<160&&z<70;if(!ahead&&!behind)continue;
    if(tableBetween(D,E)||S.divs.length&&divBetween(D,E))continue;const d=Math.abs(r)+z;if(d<bd){bd=d;best=E;}}
  return best;};
const {mix,chest,through,push,TOP,dying,spray,after,streak}=FEEL.kit,{act,trail,felled}=CH.kit,B=CH.B,body=E=>()=>mix(E.p[PEL],E.p[CHE],.86),grip=A=>()=>({x:A.p[HAF].x-A.facing*7,y:A.p[HAF].y+4});
// ---------- the point, through the one and into the other ----------
B.spitted={k:'spitted',slot:'end',n:'Through the two of them',as:'thrust',both:'only',for:{thrust:6,slash:-9,overhead:-9,sweep:-9},can:c=>c.both&&c.cmd==='thrust',want:()=>[6,'they are standing in a line'],do(c){const{A,D,fa,z}=c,E=c.both,dx=c.dx,e0=E.station,far=Math.max(6,Math.abs(e0-dx)-26),x2=dx+fa*far,p=c.pace,run=clamp(far/430,.05,.26),sh=()=>({x:D.p[CHE].x-fa*4,y:D.p[CHE].y+2}),Tk=.2,T2=Tk+.03+run,To=T2+.3,q2=chest(E);
  c.me(.1,{x:dx-fa*78,z,c:.74,l:.02,f:.34,b:-.42,th:.3},{h:[-.42,.1],w:-.02,o:[.55,-.05],t:0},eOut);c.him(.12,{x:dx,c:.8,l:-.02},{h:[.4,-.2],w:-.6,o:[.3,-.1],t:0});c.at(.11,()=>S.hooks.sound('swoosh',1.2,{A}));
  c.Tk=c.t+Tk*p;c.C=chest(D);c.me(Tk-.02,{x:dx-fa*60,z,c:.7,l:.34,f:.56,b:-.52,th:.24},{...through(A,chest(D),30,-.03),o:sh,t:.08},eIn);c.at(Tk+.01,()=>{trail(A,run+.12);dust(A.p[FTB].x,A.gr(A.p[FTB].x),1.1,A.dep);});
  // he goes on with it, the man on the blade, until the other one is on it too
  c.other(T2-.1,{x:e0-fa*2,c:.8,l:.02},{h:[.42,-.24],w:-.7,o:[.34,-.1],t:0},eOut);
  c.me(T2,{x:x2-fa*56,z:lerp(z,E.lane-4,.5),c:.7,l:.46,f:.6,b:-.56,th:.24},{...through(A,chest(D),24,-.03),o:sh,t:.1},null);c.me(To-.04,{x:x2-fa*54,z:lerp(z,E.lane-4,.5),c:.72,l:.36,f:.54,b:-.5},{...through(A,chest(D),23,-.03),o:sh,t:.14});
  c.me(To+.09,{x:x2-fa*74,z,c:.86,l:-.12,f:.34,b:-.42,th:.3},{h:[-.24,.04],w:-.05,o:[.9,-.1],t:.05},eOut);c.me(To+.34,{x:x2-fa*76,z,c:.8,l:.04,f:.4,b:-.42},{h:[.42,.36],w:.9,o:[-.2,.1],t:.05},sstep);c.go(To+.3);
  c.T2=c.t-(To+.3)*p+T2*p;c.C2=q2;c.dir2=fa;const hold=(To-T2)*p,on=()=>mix(A.p[HAF],A.p[TIP],.2);
  c.dead=()=>{const q=chest(D)();spray(D,{x:q.x+fa*14,y:q.y},fa,20,1.1);dying(D,(To-Tk)*p,[[.06,{x:dx+fa*8,c:.82,l:.26,f:.3,b:-.3,th:.24},{h:on,w:1.2,o:on,t:.3},eOut],[(T2-Tk)*p,{x:x2,c:.8,l:-.04,f:.36,b:-.2,th:.24},{h:on,w:1.3,o:on,t:-.2},null],[(To-Tk)*p,{x:x2,c:.76,l:.1},{h:on,w:1.3,o:on,t:.24}]],()=>{spray(D,chest(D)(),-fa,12,.9);push(D,-fa*40,10,TOP);});};
  c.dead2=()=>{const q=q2();spray(E,{x:q.x+fa*12,y:q.y},fa,18,1);S.shake=Math.max(S.shake,7);const at=()=>({x:E.p[CHE].x-fa*6,y:E.p[CHE].y+4});dying(E,hold+.06,[[.08,{x:e0+fa*7,c:.82,l:.3,f:.34,b:-.4,th:.3},{h:[.5,.3],w:.9,o:at,t:.32},eOut],[hold,{x:e0+fa*8,c:.72,l:.16},{h:[.36,.6],w:1.3,o:at,t:.24}]],()=>push(E,fa*120,-10,TOP));};}};
// ---------- down through the one, and up through the other ----------
B.twodown={k:'twodown',slot:'end',n:'One down, one up',as:'overhead',both:'only',for:{overhead:6,slash:-9,thrust:-9,sweep:-9},can:c=>c.both&&c.cmd==='overhead',want:()=>[6,'the blade is not done when he is'],do(c){const{A,D,fa,z}=c,E=c.both,dx=c.dx,e0=E.station,p=c.pace,two=grip(A),back=(e0-(dx-fa*70))*fa<-24,sh=()=>{const q=mix(D.p[CHE],D.p[HEAD],.14);return{x:q.x-fa*2,y:q.y};},pt=body(E),ze=lerp(z,E.lane-4,.5),Tk=.25,T2=back?.52:.46;
  c.me(.14,{x:dx-fa*70,z,c:.96,l:-.16,f:.34,b:-.32,th:.3},{h:[-.06,-1],w:-2.4,o:two,t:.12},eOut);c.him(.15,{x:dx,c:.8,l:-.06},{h:[.36,-.5],w:-.3,o:[.36,-.45],t:-.12},eOut);c.at(.15,()=>S.hooks.sound('swoosh',1.8,{A}));
  c.Tk=c.t+Tk*p;c.C=sh;c.me(Tk-.02,{x:dx-fa*58,z,c:.7,l:.36,f:.48,b:-.42},{...through(A,sh,44,.5),o:two,t:.1},eIn);c.at(Tk+.01,()=>{S.shake=Math.max(S.shake,6);trail(A,.4);});
  c.other(T2-.12,{x:e0,c:.8,l:.02},{h:[.42,-.3],w:-.8,o:[.34,-.12],t:0},eOut);
  if(back){const x2=e0+fa*62;c.me(Tk+.07,{x:dx-fa*54,z,c:.6,l:.4,f:.5,b:-.44,th:.2},{h:[.44,.7],w:1.4,o:[.2,.3],t:.05},eOut);c.at(Tk+.08,()=>{A.facing=-fa;S.hooks.sound('swoosh',1.8,{A});});
    c.me(T2-.09,{x:lerp(dx-fa*54,x2,.55),z:ze,c:.62,l:.1,f:.44,b:-.46,th:.3},{h:[-.34,.44],w:2.7,o:[.42,.05],t:-.05},null);c.fa=-fa;c.me(T2-.01,{x:x2,z:ze,c:.84,l:.12,f:.52,b:-.44},{...through(A,pt,46,-.5),o:[-.36,.25],t:0},eIn);c.me(T2+.12,{x:x2-fa*2,z:ze,c:.96,l:-.12,f:.44,b:-.42},{h:[.2,-.96],w:-1.8,o:[-.36,.36],t:-.12},eOut);c.me(T2+.4,{x:x2,z:ze,c:.94,l:-.08,f:.44,b:-.42},{h:[.18,-.94],w:-1.85,o:[-.3,.38],t:-.08});}
  else{const x2=dx-fa*52+fa*clamp((e0-dx)*fa+52-82,0,64);c.me(Tk+.08,{x:dx-fa*52,z,c:.56,l:.42,f:.54,b:-.46,th:.2},{h:[.42,.74],w:1.7,o:[.2,.35],t:.05},eOut);c.at(Tk+.09,()=>S.hooks.sound('swoosh',1.8,{A}));
    c.me(T2-.01,{x:x2,z:ze,c:.82,l:.14,f:.56,b:-.48},{...through(A,pt,52,-.5),o:[-.36,.25],t:0},eIn);c.me(T2+.12,{x:x2+fa*4,z:ze,c:.96,l:-.1,f:.48,b:-.44},{h:[.22,-.96],w:-1.8,o:[-.36,.36],t:-.12},eOut);c.me(T2+.4,{x:x2+fa*4,z:ze,c:.94,l:-.06,f:.48,b:-.44},{h:[.2,-.94],w:-1.85,o:[-.3,.38],t:-.08});}
  c.T2=c.t+T2*p;c.go(T2+.36);c.at(-.36+.01,()=>streak(pt(),back?-fa:fa,E.dep));
  c.dead=()=>{spray(D,sh(),fa,20,1.1);dying(D,.36*p,[[.09,{x:dx+fa*2,c:.6,l:.26,f:.36,b:-.44},{h:[.36,.5],w:1.2,o:[.3,.3],t:.3},eOut],[.36*p,{x:dx-fa*4,c:.42,l:.36,f:.2,b:-.54},{h:[.3,.6],w:1.3,o:[.26,.5],t:.3},eIn]],()=>push(D,-fa*70,40,TOP));};
  felled(c,E,pt,back?-fa:fa,true);}};
DU.least.spitted=DU.least.twodown=1;
})();
