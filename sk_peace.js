// ===== PEACEMAKER START =====
// How the Peacemaker comes to the ball (his script, "The prologue, line by line": the stair). The dance has just ended and the light is still red. The great door opens; the band stops in the
// middle of a bar; she comes out alone and down the stair, the light turning from red to gold ahead of her, a step at a time; and the room turns to her as it reaches them. Some bow and are up
// again, more of them only incline their heads, and some look (his word, 1 January 2027: it was overdone when all of them went down). She lifts a hand to the band, and the ball goes on. Nobody
// says her name. S.ball.court has all of it: when the door begins, her way (sk_sorrel.js), when each of her steps comes down, and where everybody stands. The rest is worked out from that and
// the time alone. The pictures of it are spike/three/peace.js's.
const PEACE='Peacemaker';PLATE[PEACE]='#dcb67c';
BALLSAYS.peace={call:[LEADER,'Honored guests. The Peacemaker.'],up:[PEACE,'Up, up. You\u2019ll ruin your knees.']};
// hush: when the band stops, after the door begins; come: when she sets out, from hall, and where she stops; rings: how far down and out the gold has gone at each of her twelve steps
// (courtM: 124 is the edge of the landing, 364 the foot of the stair); on: how long it takes to get there
const COURT={hush:2.30,come:5.0,hall:812,stop:130,edge:124,rings:[0,184,224,264,304,344,480,640,860,1120,1460,1950,3400],on:[.42,.66]};
const courtMix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),courtRnd=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v);},courtTurn=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
// how far a place is from the great door as the light goes: down the landing and the stair, a tread at a time, out over the floor, along the walls and up them (the same in hall.js, DAWN)
function courtM(x,y,d){const S0=BALL.stair,a=Math.abs(x-S0.x),v=a<230&&d>S0.foot&&d<S0.top&&y<215?BALL.land.d1-S0.top+20*Math.floor((S0.top-d)/20)+10:Math.max(0,BALL.land.d1-d);return v+.8*Math.max(0,a-215)+.6*Math.max(0,y-300);}
// how far it has come; and how red it still is somewhere, 1 to 0
function courtFront(t=S.t){const C=S.ball&&S.ball.court;if(!C||C.gold)return 1e5;const L=COURT.rings;let f=lerp(-140,COURT.edge,sstep((t-C.t-3.4)/(C.step[0]-C.t-3.4)));for(let k=1;k<=12;k++)f+=(L[k]-(k>1?L[k-1]:COURT.edge))*sstep((t-C.step[k]+.12)/COURT.on[k<6?0:1]);return f;}
const courtSoft=f=>f<350?10:60;
function courtRed(x,y,d,t=S.t){const f=courtFront(t),w=courtSoft(f);return 1-sstep((f-courtM(x,y,d)+w)/(2*w));}
// when it gets to a place
function courtWhen(C,m){const L=COURT.rings;for(let k=1;k<=12;k++)if(L[k]>=m){const p=k>1?L[k-1]:COURT.edge;return m<COURT.edge?C.out:C.step[k]-.12+COURT.on[k<6?0:1]*(.15+.7*clamp((m-p)/(L[k]-p),0,1));}return C.step[12]+.6;}

// ---------- who is where ----------
// The dancers where the dance left them, but for those who stood in her way; those round Tuiolet back against the wall. tb: when he goes down, th: when he turns to look. Those on our side of
// the floor go down in handfuls (cls), so that all of them together are no more bodies than one picture has room for.
function courtNew(t){const X=BALL.stair.x,W=sorrelWay({way:[[X,COURT.hall],[X,COURT.stop]],t0:t+COURT.come}),A=[...W.plants[0],...W.plants[1]].filter(p=>p.at>-1e8).sort((a,b)=>a.at-b.at),C={t,W,hush:t+COURT.hush,out:0,step:[],play:null,call:null,say:null,late:null,at:[],who:null};
  C.out=W.t0+A.find(p=>-p.z<BALL.land.d1-6).at;for(let k=1;k<=12;k++)C.step[k]=W.t0+A.find(p=>p.y<=BALL.land.h-15*k+2).at;C.step[0]=C.step[1]-W.G.stairBeat;
  const Dn=crowdDance('waltz'),aim=(x,d,ax,ad)=>Math.atan2(d-ad,ax-x),first={};
  const add=(G,x,d,yaw,o={})=>{const n=C.at.length,j=courtRnd(n),m=courtM(x,0,d),y=o.y!=null?o.y:ballH(x,d),yaw1=o.yaw1!=null?o.yaw1:aim(x,d,X,300);
    const P=Object.assign({who:G,x,d,y,yaw0:yaw,yaw1,pose:null,j,deep:.48+.18*courtRnd(n+90),v:n%3,way:(r=>r<.24+.34*clamp(1-(m-300)/800,0,1)?2:r<.84?1:0)(courtRnd(n+130)),hold:.5+.8*courtRnd(n+170),cls:null,th:C.hush+.30+.9*courtRnd(n+40),tb:courtWhen(C,m)+.32*j-.05,dur:(G.r==='m'?.82:1.0)+.25*courtRnd(n+7)},o);
    if(P.cls!=null){const F=first[P.cls];if(F)for(const k of['j','deep','v','way','hold','th','tb','dur'])P[k]=F[k];else first[P.cls]=P;}C.at.push(P);return P;};
  for(const G of GUESTS){
    if(G.pair!=null){const c=COUPLES[G.pair],h=DANCE.home(Dn,G.r,0),i=G.pair-12;let x=c[0]+h[0],d=c[1]-h[1];if(Math.abs(c[0]-X)<104)x=c[0]===X?X+(G.r==='m'?-1:1)*(96+14*courtRnd(G.pair)):X+Math.sign(c[0]-X)*Math.max(Math.abs(x-X),104);
      const row=i<0?-1:i<11?0:i<21?1:2,col=row<0?0:row===0?i:row===1?i-11:i-21;add(G,x,d,h[2],{talk:1,cls:row<0?null:G.r+row+Math.floor(col/3)});continue;}
    let x,d,yaw;if(G.at){[x,d]=G.at;yaw=G.turn;}else{const q=GROUPS[G.group],s=G.side;x=q[0]+s*25;d=q[1]+(s?0:20)+(G.r==='w'?3:0);yaw=s?(s<0?0:Math.PI)+(s<0?.35:-.35):Math.PI/2;}
    // (those with a train behind them turn only as far as it lets them)
    const y1=aim(x,d,X,300),o={talk:G.group||G.talks?1:0};if(G.pose){o.pose=G.pose;o.yaw1=yaw+clamp(Math.atan2(Math.sin(y1-yaw),Math.cos(y1-yaw)),-.55,.55);}if(G.talks)o.cls='f'+G.r+(x>400?1:0);add(G,x,d,yaw,o);}
  const BACK={exec1:[318,494],exec2:[300,446],exec3:[592,446],exec4:[578,494],watch1:[246,424],watch2:[654,424]};
  for(const G of STAFF){const B=BACK[G.id];if(B){const side=B[0]<X?0:Math.PI,g=G.part==='guard';add(G,B[0],B[1],side,{pose:G.pose||null,way:g?1:2,yaw1:aim(B[0],B[1],X,B[1]-30),tb:C.out+(g?.15:.5)+.5*courtRnd(B[0]),dur:g?.95:1.1,talk:0});continue;}
    add(G,G.at[0],G.at[1],G.turn,{yaw1:aim(G.at[0],G.at[1],X,470),part:G.part,lead:G.id==='leader',th:C.hush+(G.id==='leader'?-.55:.25+.5*courtRnd(G.at[0]))});}
  return C;}

// ---------- how they go down ----------
// l: a hand on his own chest, leaning so far. A man bows from the hips, a woman sinks behind one foot with her skirts in her hands, a guard goes down on a knee
const onChest=(l,z,up)=>[12/Math.cos(l),z,up-12*Math.tan(l)];
function courtStand(B,r,t,s,o){const br=Math.sin(t*1.5+s*1.7),sw=Math.sin(t*.55+s*2.9),e=Math.sin(t*1.9+s*1.3),k=o.k,g=1-(1-k)*(1-k),z=1.02*B.sz,h0=3.06*B.sz+B.heel,w=o.talk||0,fun=o.fun||0,R0=courtMix([8,1,-39],[17+3*e,9+3*sw,-15+5*Math.max(0,e)],w),L0=courtMix([9,1,-38],s%2?[9,9,-31]:[9,1,-38],w),idle={pz:sw*1.4*(1-k),drop:1+.4*br+fun*1.9*Math.abs(Math.sin(t*(7.4+s%3*.7)+s*2.1)),lean:.02-(.05+.09*(.5+.5*Math.sin(t*1.7+s*2.3)))*fun};
  if(o.kneel){return Object.assign(standPose(B,{drop:lerp(0,38.6,k),lean:.17*k,px:2*k,A:[[lerp(1,19,k),h0,lerp(11,8,k)],[lerp(1,-36,g),h0+7*k+5*Math.sin(Math.PI*k),lerp(-11,-8,k)]],toe:[[.98,0,.18],courtMix([.98,0,-.18],[.72,-.69,-.05],k)],R:courtMix([6,3,-46],[24,5,-33],k),L:courtMix([6,3,-47],[3,8,-44],k)}),{K:[courtMix([1,0,.12],[1,.35,.18],k),courtMix([1,0,-.12],[.62,-.78,-.05],k)]});}
  if(r==='m'){const l=.98*o.deep*k,q=standPose(B,Object.assign(idle,{px:-10*k,drop:idle.drop+3*k,lean:idle.lean+l,A:[[2+3*k,h0,6.2*z],[-2.5-6*k,h0,-6.2*z]],R:courtMix(R0,o.v===2?[3,30,-31]:onChest(l,2,-8),g),L:courtMix(L0,o.v===1?[4,33,-29]:[-7/Math.cos(l),7,-35+7*Math.tan(l)],g)}));return q;}
  const D=27*o.deep;return Object.assign(standPose(B,Object.assign(idle,{drop:idle.drop+D*k,lean:idle.lean+.24*k,A:[[2+8*k,h0,5],[-2.5-19*g,h0+6*k,-4.6]],toe:[[.98,0,.18],courtMix([.98,0,-.18],[.86,-.48,-.12],k)],R:courtMix(R0,[5,30,-50],g),L:courtMix(L0,[5,30,-50],g)})),{K:[[1,0,.12+.25*k],[1,0,-.12-.25*k]]});}
// anybody's body bent forward from the hips, whatever he was doing with it (those there is one of each of, who have a stance of their own)
function courtLean(q,l,drop){const c=Math.cos(l),n=Math.sin(l),P=q.P,rot=p=>{const x=p[0]-P[0],y=p[1]-P[1];return[P[0]+x*c+y*n-drop,P[1]-x*n+y*c-drop,p[2]];};const u=[q.u[0]*c+q.u[1]*n,-q.u[0]*n+q.u[1]*c,q.u[2]];return Object.assign({},q,{C:rot(q.C),head:rot(q.head),sh:q.sh.map(rot),H:q.H.map(rot),look:rot(q.look),u,P:[P[0]-drop,P[1]-drop,P[2]]});}
// a body part of the way from one to another
function courtBlend(a,b,k){if(k<=0)return a;if(k>=1)return b;const o=Object.assign({},b);for(const n of['P','C','head','look'])o[n]=courtMix(a[n],b[n],k);o.u=DANCE.nrm(courtMix(a.u,b.u,k));for(const n of['H','A','sh','toe','K'])o[n]=a[n].map((v,i)=>courtMix(v,b[n][i],k));o.ts=lerp(a.ts||0,b.ts||0,k);return o;}
// how far down somebody is, who goes at tb and is up again when she has gone by. way: 2, he bows; 1, he inclines his head; 0, he looks
const courtBow=(C,P,t)=>P.way===0?0:sstep((t-P.tb)/P.dur)*(1-sstep((t-P.tb-P.dur-P.hold)/(P.dur+.25)));
// how far everybody has gone back to the ball, since the band plays again
const courtOn=(C,P,t)=>C.play==null?0:sstep((t-C.play-.5-1.7*P.j)/1.0);
const courtSeen=(C,P,t)=>sstep((t-P.th)/.75)*(1-.85*courtOn(C,P,t));
function courtBody(C,P,t,i,her){const G=P.who,B=DANCE.HOUSE[G.r],a=courtSeen(C,P,t),on=courtOn(C,P,t),k=courtBow(C,P,t),kb=P.way===2?k:0,kn=P.way===1?k:0,yaw=P.lead&&C.call!=null?courtTurn(courtTurn(P.yaw0,P.yaw1,a),1.62,sstep((t-C.call+.30)/.6)):courtTurn(P.yaw0,P.yaw1,a);let q,away=0;
  if(P.pose){q=crowdPose(P.pose,B,t,i,0);if(k>0)q=courtLean(q,.34*kb+.16*kn,2.6*kb+1.0*kn);}
  else{q=courtStand(B,G.r,t,i,{k:kb,talk:P.talk?Math.max(1-sstep((t-P.th)/.75),on):0,deep:P.deep,v:P.v});if(kn>0)q=courtLean(q,.19*kn,1.1*kn);
    // the band: they play, and stop where they are; and he who leads them gives her to the room with one arm. Those who played for the waltz play again when she has asked them to
    if(P.part&&P.part!=='flute'){const D=S.ball.dance,b=D?DANCE.beatOf(D.map,Math.min(t,C.hush)-D.t0):0;q=courtBlend(crowdPose(P.part,B,Math.min(t,C.hush),i,b),q,sstep((t-C.hush-.5-.5*P.j)/.9));if(!G.lift&&C.play!=null&&t>C.play)q=courtBlend(q,crowdPose(P.part,B,t,i,(t-C.play)*1.6),sstep((t-C.play-.1-.4*P.j)/.6));}
    if(P.lead&&C.call!=null){const u=sstep((t-C.call)/.55)*(1-sstep((t-P.tb+.1)/.6));if(u>0){const p=standPose(B,{drop:.6,lean:-.04,ts:-.10,R:[7,51,3+1.0*Math.sin(t*2)],L:[13,3,-31]});q=courtBlend(q,p,u);away=u;}}}
  // where he looks: at her, and at the floor as far as he bows
  if(!P.pose||k<.05){const c=Math.cos(yaw),s=Math.sin(yaw),dx=her.x-P.x,dy=her.y+128-P.y-q.head[1],dz=her.z+P.d,v=DANCE.nrm([dx*c+dz*s,dy,-dx*s+dz*c]),h=Math.max(.15,v[0]),f=courtMix([1,0,0],DANCE.nrm([h,clamp(v[1],-.5,.7),clamp(v[2],-1.1,1.1)]),a*(1-away)),z=DANCE.nrm(courtMix(f,[.46,-.89,0],Math.min(1,kb*1.1+kn*.5)));if(!P.pose)q.look=DANCE.madd(q.head,z,60);}
  return[q,yaw];}
// (her head turned to a place in the room, as far as a neck goes)
function courtHerLook(g,at,k){if(k<=0)return;const q=g.q,c=Math.cos(g.yaw),s=Math.sin(g.yaw),dx=at[0]-g.x,dz=at[2]-g.z,v=DANCE.nrm([dx*c+dz*s,(at[1]-g.y)-q.head[1]*g.h,-dx*s+dz*c]);q.look=courtMix(q.look,DANCE.madd(q.head,DANCE.nrm([Math.max(.30,v[0]),clamp(v[1],-.6,.5),clamp(v[2],-.95,.95)]),60),k);}
// she herself. (say: "up, up", to Tuiolet, whom she is passing: her right hand, that was low and open, comes up twice; play: her left one to the band, once, and they go on)
function courtHer(C,t){const g=sorrelAt(C.W,t),q=g.q,b=(u,c,w)=>Math.exp(-(((u-c)/w)**2));
  if(C.say!=null&&t<C.say+4){const u=t-C.say,h=13*b(u,.42,.20)+15*b(u,1.00,.24),m=sstep((u+.5)/.5)*(1-sstep((u-1.9)/.7));q.H=[[q.H[0][0]+h*.35,q.H[0][1]+h,q.H[0][2]+h*.10],q.H[1]];courtHerLook(g,[364,BALL.land.h+112,-434],m);}
  if(C.play!=null&&t<C.play+6){const u=t-C.play,h=sstep((u+.45)/.45)*(1-sstep((u-.55)/.8)),m=sstep((u+.9)/.5)*(1-sstep((u-1.0)/.7)),L=STAFF[0].at;q.H=[q.H[0],courtMix(q.H[1],[q.C[0]+17,q.C[1]-4+2.5*b(u,.10,.16),q.C[2]-37],h)];courtHerLook(g,[L[0],150,-L[1]],m);courtHerLook(g,[480,128,-46],sstep((u-1.15)/.5));}
  return g;}
function courtScene(t=S.t){const C=S.ball.court,rows=[],list=[],keys=new Map(),g=courtHer(C,t);
  C.at.forEach((P,i)=>{let y=P.y;if(P.who.lift){if(S.ball.lift<=.01)return;y=lerp(-BALL.lift.deep,BALL.lift.up,sstep(S.ball.lift));}let e=P.cls!=null?keys.get(P.cls):null;if(!e){const[q,yaw]=courtBody(C,P,t,i,g);e={row:rows.push(q)-1,turn:courtSeen(C,P,t)};if(P.lead)e.yaw=yaw;if(P.cls!=null)keys.set(P.cls,e);}
    list.push({who:P.who,x:P.x,y,z:-P.d,yaw:e.yaw!=null?e.yaw:courtTurn(P.yaw0,P.yaw1,e.turn),h:P.who.h,row:e.row,play:'stand'});});
  if(t>=C.W.t0-3){C.who=C.who||dressed({id:'sorrel',r:'w',h:g.h,mask:0},10,0);rows.push(g.q);list.push({who:C.who,x:g.x,y:g.y,z:g.z,yaw:g.yaw,h:g.h,row:rows.length-1,play:'stand'});}
  return{rows,list};}

// ---------- the three who have names ----------
// a body of these terms set down in the room: x along it, y up, d deep, turned by yaw
function courtSet(q,x,y,d,yaw){const c=Math.cos(yaw),s=Math.sin(yaw),v=p=>[p[0]*c-p[2]*s,p[1],p[0]*s+p[2]*c],w=p=>{const r=v(p);return[r[0]+x,r[1]+y,r[2]-d];};return Object.assign({},q,{P:w(q.P),C:w(q.C),head:w(q.head),look:w(q.look),sh:q.sh.map(w),H:q.H.map(w),A:q.A.map(w),K:q.K.map(v),toe:q.toe.map(v),u:v(q.u),f:v([1,0,0]),r:v([0,0,1])});}
// (looking at a place in the room, as far round as a neck goes)
function courtLook(q,x,y,d,yaw,at,k=1,dn=0){const c=Math.cos(yaw),s=Math.sin(yaw),dx=at[0]-x,dz=at[2]+d,v=DANCE.nrm([dx*c+dz*s,at[1]-y-q.head[1],-dx*s+dz*c]),f=DANCE.nrm(courtMix([1,0,0],[Math.max(.2,v[0]),v[1],v[2]],k));q.look=DANCE.madd(q.head,DANCE.nrm(courtMix(f,[.46,-.89,0],dn)),60);return q;}
// Tuiolet stands where she has stood all night; when the door is open she steps aside from before it, and curtsies as the old woman comes by, who has her up again
function courtStar(C,t){const T=S.ball.star,B=C.bt||(C.bt=DANCE.bodyOf(T,7.2)),g=t-C.t,[x0,d0]=TUI_AT,u=sstep((g-4.5)/1.7),x=lerp(x0,364,u),d=lerp(d0,434,u),her=sorrelAt(C.W,t),y=BALL.land.h,h0=3.06*B.sz+B.heel,k=sstep((t-C.out+1.15)/1.15)*(1-sstep((t-(C.say==null?C.out:C.say)-1.05)/1.1)),g2=1-(1-k)*(1-k),br=Math.sin(t*1.5),st=Math.sin(Math.PI*clamp((g-4.5)/1.7,0,1)),ph=(g-4.5)/1.7*Math.PI*2;
  const yaw=courtTurn(courtTurn(-Math.PI/2+.25*Math.sin(t*.5)*(1-u),-Math.PI*.98,st*.75),Math.atan2(d-468,450-x),sstep((g-5.7)/.9));
  const q=standPose(B,{drop:1+.4*br+31*k,lean:.03+.24*k,A:[[2+13*k+15*st*Math.cos(ph),h0+3*st*Math.max(0,Math.sin(ph)),5],[-2.5-25*g2-15*st*Math.cos(ph),h0+7*k+3*st*Math.max(0,-Math.sin(ph)),-4.8]],toe:[[.98,0,.18],courtMix([.98,0,-.18],[.72,-.68,-.1],k)],R:courtMix([8,3,-38],[6,33,-34],g2),L:courtMix([9,3,-37],[6,33,-34],g2)});q.K=[[1,.2*k,.12+.3*k],[1,-.5*k,-.12-.1*k]];
  return courtSet(courtLook(q,x,y,d,yaw,[her.x,her.y+130,her.z],1,sstep(k*1.2)*.9),x,y,d,yaw);}
// Steeliea, by the post at the foot of the stair: her head goes down for a moment, her hand to her heart, and nothing else of her
function courtLady(C,t){const L=S.ball.lady,B=C.bl||(C.bl=DANCE.bodyOf(L,LADY_HEEL)),h0=3.06*B.sz+B.heel,her=sorrelAt(C.W,t),br=Math.sin(t*1.4),first=t<C.t,[x,d,yaw]=first?[484,96,Math.PI]:[664,130,Math.atan2(130-270,450-664)],k=first||C.bow==null?0:sstep((t-C.bow)/.8)*(1-sstep((t-C.bow-1.9)/.9));
  const q=standPose(B,{drop:1+.35*br+1.2*k,lean:.02+.17*k,A:[[3,h0,4.6],[-4,h0,-5.4]],R:courtMix([7,4,-39],[12.5,-1.5,-19],sstep(k*1.2)),L:[7,4,-39]});return courtSet(courtLook(q,x,0,d,yaw,first?[414,142,-96]:[her.x,her.y+130,her.z],1,k*.62),x,0,d,yaw);}
// Ilyas has eyes for the service door, and is the last of them all to see her; and when the band plays he has eyes for the door again
function courtHim(C,t){const K=hero(),B=C.bk||(C.bk=DANCE.bodyOf(K)),h0=3.06*B.sz,her=sorrelAt(C.W,t),br=Math.sin(t*1.45+1),first=t<C.t,l0=C.late==null?1e9:C.late,a=sstep((t-l0)/.42),turn=sstep((t-l0-.30)/.75)*(1-(C.play==null?0:sstep((t-C.play-1.3)/.9))),[x,d]=first?[416,96]:[226,98],yaw=first?0:courtTurn(2.72,4.55,turn),k=sstep((t-l0-.72)/.55)*(1-sstep((t-l0-1.9)/.8)),l=.27*k,g=1-(1-k)*(1-k);
  const q=standPose(B,{px:-8*k,drop:1+.4*br+3*k,lean:.02+l,A:[[2+3*k,h0,6.4],[-2.5-5*k,h0,-6.4]],R:courtMix([8,2,-40],onChest(l,2,-8),g),L:courtMix([8,2,-40],[-7/Math.cos(l),7,-35+7*Math.tan(l)],g)}),D=BALL.doors.service,at=first?[484,140,-96]:courtMix([D.x+500,120,-D.d+40],[her.x,her.y+120,her.z],Math.min(a,turn*1.4));return courtSet(courtLook(q,x,0,d,yaw,at,1,sstep(k*1.3)*.9),x,0,d,yaw);}
const courtPair=(D,b,t)=>{const C=S.ball.court,m=courtHim(C,t),w=courtLady(C,t);return{m,w,mid:[BALL.at.dance[0],0,-BALL.at.dance[1]],turn:0};};

// ---------- the scene ----------
// Shot by shot, against when the door began (till, in seconds from then). The band plays on under the first of it, from the top of its tune
function* courtShot(name,till,...G){const C=S.ball.court;ufilm(name,Math.max(.2,till-(S.t-C.t)));yield* all(until(()=>S.t>=C.t+till,30),...G);}
function* peaceScene(){const B=S.ball,K=hero(),L=B.lady,Tu=B.star,T=BALLSAYS.peace,at=(s,f)=>(function*(){yield* until(()=>S.t>=s,40);f();})(),snd=(k,v)=>S.hooks.ball(k,v);
  letter(1);B.people='court';B.lookK=1;B.lift=1;const C=B.court=courtNew(S.t+2.75),r=s=>s-C.t;B.gate={t:C.t};duetDance('groove');B.tapped=B.dance;B.dance.pose=courtPair;snd('music','groove');
  for(const[f,q]of[[K,courtHim],[L,courtLady],[Tu,courtStar]])f.pin=()=>{if(S.ball&&S.ball.court===C)danceBody(f,q(C,S.t));return null;};
  ballCam(484,360,2,{xn:484,wn:240,band:[90,430]});ufilm('p_grin',2.75);yield* all(until(()=>S.t>=C.t,4),says(BALLSAYS.part,{timed:true,dur:2.3}));
  // the lock; and who is nearest to it hears it
  ballCam(450,420,1.6,{xn:450,wn:260,band:[-160,320]});
  yield* courtShot('c_lock',1.75,at(C.t+GREAT.turn[0]-.05,()=>snd('lock')),at(C.t+GREAT.draw[0]-.05,()=>snd('rays')));
  yield* courtShot('c_band',3.25,at(C.hush,()=>{snd('music',null);snd('hush');}),at(C.t+GREAT.give[0]+.1,()=>snd('give')));
  yield* courtShot('c_door',6.7,at(C.t+3.3,()=>snd('swing')));
  C.call=S.t+.15;{const P=C.at.find(p=>p.lead);P.tb=C.call+2.9;P.dur=1.0;}
  yield* courtShot('c_says',9.75,(function*(){yield* wait(.45);yield* says(T.call,{timed:true,dur:2.6});})());
  ballCam(450,520,1.2,{xn:450,wn:320,band:[-160,320]});
  C.say=C.out-.55;yield* courtShot('c_star',r(C.step[0])-.15,at(C.out-.1,()=>snd('silk',.5)),(function*(){yield* until(()=>S.t>=C.say,9);yield* says(T.up,{timed:true,dur:2.2,gap:0});})());
  yield* courtShot('c_stair',r(C.step[4])+.15);
  ballCam(450,900,1.2,{xn:450,wn:430,band:[-160,480]});
  yield* courtShot('c_wave',r(C.step[8])+.30,...[5,7].map(k=>at(C.step[k]+.1,()=>snd('silk',.25+.08*(k-5)))));
  C.bow=S.t+.25;yield* courtShot('c_lady',r(C.step[10])+.20,at(C.step[9]+.1,()=>snd('silk',.35)));
  C.late=S.t+.70;yield* courtShot('c_late',r(C.step[12])+1.15,at(C.step[11]+.1,()=>snd('silk',.4)));
  // she lifts a hand to the band, and the ball goes on
  // (and then something nearer has her eye)
  C.play=S.t+1.05;yield* courtShot('c_play',r(S.t)+3.1,at(C.play+.10,()=>snd('music','waltz')));}
// after it
function peaceDone(){const B=S.ball,K=hero(),L=B.lady,Tu=B.star;ufilm(null);S.hooks.ball('music',null);B.court=null;B.gate=null;B.dance=null;B.lookK=0;B.people='after';B.t0=S.t-20;for(const f of[K,L,Tu])f.pin=null;settleDance(K,L,Tu);putAt(L,BALL.at.her[0],BALL.at.her[1],-1);putAt(Tu,TUI_AT[0],TUI_AT[1],1);putAt(K,BALL.at.part[0],BALL.at.part[1],-1);}
// ===== PEACEMAKER END =====
