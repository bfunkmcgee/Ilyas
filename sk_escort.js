// ===== ESCORT START =====
// What the Peacemaker does at the ball once she is in the room (his script, "The prologue, line by line": the two lords, the arm, the walk). It goes on from sk_peace.js in the same scene.
// Two old lords quarrel, and the one throws his glove at the other's feet. She stops beside each of them and says something of the other that is true and that he can use, and nothing of
// peace; by the time she is past them the glove has been picked up (his words, 1 January 2027: less cheesy, a glimpse of how she moves people, and to each of them what serves his own ends).
// A guard stops Ilyas, whose hand is on its way to his blade
// when hers comes down over it. She takes him away from the guard on her arm, a little way, and they stand and talk: she has never seen the desert, and he has (his words, 1 January 2027: it
// would be odd of her to walk him to the door). Then she goes back to her guests, and the player has him again and crosses to the service door by himself; she is seen behind him with people
// round her. S.ball.court has all of it, as it had the entrance, and S.ball.round has her and those about her afterwards. The pictures are spike/three/escort.js's.
Object.assign(BALLSAYS.peace,{grain:[PEACE,'Half his barges are standing empty. How is your grain keeping?'],vote:[PEACE,'Your boy goes before the Council in spring. He has a vote, you know.'],mask:['Guard','I don\u2019t know this mask, sir.'],you:[PEACE,'There you are.'],
  eat:[PEACE,'When did you last eat?'],dinner:[HERO_NAME,'Somebody asked me to dinner tonight. I couldn\u2019t...'],stay:[PEACE,'...stay. I know, dear.'],
  seen:[PEACE,'You\u2019ve seen it, haven\u2019t you? The desert.'],life:[HERO_NAME,'Most of my life.'],like:[PEACE,'I never have. What is it like?'],cold:[HERO_NAME,'Cold, at night. Nobody ever tells you that.'],never:[PEACE,'No. Nobody ever did.'],
  fair:[HERO_NAME,'It\u2019s beautiful, too. Everything alive out there had to earn it.'],flower:[HERO_NAME,'There\u2019s a flower that grows at the lip of old wells. Nowhere else.'],mother:[PEACE,'My mother would have liked that.'],
  there:[PEACE,'There. Nobody will trouble you now.']});
PLATE.Guard='#aab4c8';
// lords: who they are; lordAt: where each of them stands, and lordTo where he goes to meet the other; rowAt: where they stand when they quarrel; glove: where it falls; beside: where she stops by each.
// him, her: how deep each of the two walks; from, to: where the walk begins and ends. talk: where they stand and talk; round: where she is when he has gone, and who comes to her (pairs of the dance)
const ESC={lords:['m8','m12'],lordAt:[[550,58],[392,32]],lordTo:[[514,46],[443,44]],rowAt:[[508,47],[452,45]],glove:[490,1.4,-27],beside:[[505,91],[439,62]],him:98,her:45,lead:7,from:206,to:-178,guard:[37,27],talk:{him:[-186,84],her:[-143,86],off:[-122,86]},round:{at:[-22,72]},step:38,beat:.72};

// ---------- a man who walks ----------
// (the same footfalls as hers, sk_sorrel.js, on another body, without a skirt to go under)
function manWay(way,t0,o){return sorrelWay(Object.assign({way,t0,step:44,beat:.60,stairBeat:.9,wide:5.4,h:1,either:true,B:DANCE.HOUSE.m},o));}
function manAt(W,t0,T=t0){const t=t0-W.t0,G=W.G,h=G.h,B=G.B,[s,y]=sorrelMid(W,t),[s1]=sorrelMid(W,t+.05),v=(s1-s)/.05,go=clamp(v/46,0,1.1),yaw=lerp(W.dir(clamp(s,0,W.all)),W.dir(clamp(s+14,0,W.all)),.5),p=W.on(clamp(s,0,W.all)),e=s-clamp(s,0,W.all),X=p[0]+Math.cos(yaw)*e,Z=p[1]+Math.sin(yaw)*e,c=Math.cos(yaw),n=Math.sin(yaw),h0=3.06*B.sz+B.heel,ft=[0,1].map(i=>sorrelFoot(W,i,t)),
    bear=tt=>{let o=0;for(let j=0;j<=8;j++){const q=tt+.30*(j/8-.5),a=sorrelFoot(W,0,q),b=sorrelFoot(W,1,q);o+=(b.on?0:1)-(a.on?0:1);}return o/9;},w=bear(t),w2=bear(t-.12),fx=ft.map(f=>{const dx=f.x-X,dz=f.z-Z;return[(dx*c+dz*n)/h,(-dx*n+dz*c)/h];}),open=Math.abs(fx[0][0]-fx[1][0]),ahead=clamp((fx[0][0]-fx[1][0])/40,-1,1),A=[],toe=[];
  ft.forEach((f,i)=>{let da=f.a-yaw;da=Math.atan2(Math.sin(da),Math.cos(da));const cp=Math.cos(f.pitch),sp=Math.sin(f.pitch),fw=(1-cp)*SORREL_BALL,ca=Math.cos(da),sa=Math.sin(da);A.push([fx[i][0]+ca*fw,(f.y-y)/h+h0+f.lift+Math.max(0,sp)*SORREL_BALL,fx[i][1]+sa*fw]);toe.push([ca*cp,-sp,sa*cp]);});
  const br=Math.sin(T*1.5+1),L0=(B.th+B.sh)*.985,want=h0+L0-(.8+.3*br*(1-Math.min(1,go))+go*(1.1+1.5*(open/40)**2)),most=(sorrelHips(W,t)-y)/h,u0=clamp(.5+.5*(most-want)/3.2,0,1),hipY=lerp(most,want,u0)-3.2*u0*(1-u0);
  const q=standPose(B,{px:-.5*go,drop:h0+L0-hipY,lean:.02+.03*go,pz:1.7*w*go,ts:-.09*ahead*go,A,toe,R:[4-9*ahead*go,8.5,-46+1.5*Math.abs(ahead)*go],L:[4+9*ahead*go,8.5,-46+1.5*Math.abs(ahead)*go]});void w2;
  q.th=.10*ahead*go;q.K=ft.map((f,i)=>{let da=f.a-yaw;da=Math.atan2(Math.sin(da),Math.cos(da));return[Math.cos(da),0,Math.sin(da)+(i?-.08:.08)];});courtHands(q,HANDS_OF.side[0],HANDS_OF.side[1]);return{x:X,z:Z,y,yaw,h,v,q};}

// (from one way of standing to another, or to walking off: round in two small steps, each foot lifted from where it was and set down where it is to be, and nothing slid. u: 0 as he stood, 1 as he is to be)
function escOff(g0,g1,u){if(u<=0)return g0;if(u>=1)return g1;const e=sstep(u),q=courtBlend(g0.q,g1.q,e),g=Object.assign({},g1,{x:lerp(g0.x,g1.x,e),z:lerp(g0.z,g1.z,e),yaw:courtTurn(g0.yaw,g1.yaw,e),q}),far=Math.min(1,Math.abs(Math.atan2(Math.sin(g1.yaw-g0.yaw),Math.cos(g1.yaw-g0.yaw)))/2);
  const turn=(v,a)=>{const c=Math.cos(a),n=Math.sin(a);return[v[0]*c-v[2]*n,v[1],v[0]*n+v[2]*c];};
  q.A=q.A.map((p,i)=>{const k=clamp(u*1.85-i*.85,0,1),a=escLoc(g,courtMix(escOut(g0,g0.q.A[i]),escOut(g1,g1.q.A[i]),sstep(k)));a[1]+=(1.2+3*far)*Math.sin(Math.PI*k);return a;});
  q.toe=q.toe.map((p,i)=>DANCE.nrm(courtMix(turn(g0.q.toe[i],g0.yaw-g.yaw),turn(g1.q.toe[i],g1.yaw-g.yaw),sstep(clamp(u*1.85-i*.85,0,1)))));if(g1.q.one||g0.q.one)q.one=g1.q.one||g0.q.one;return g;}

// ---------- hands ----------
// a place in the room in somebody's own terms, and back; and his hand put there, as near as his arm goes
const escLoc=(g,p)=>{const c=Math.cos(g.yaw),s=Math.sin(g.yaw),h=g.h||1,a=(p[0]-g.x)/h,b=(p[2]-g.z)/h;return[a*c+b*s,(p[1]-(g.y||0))/h,-a*s+b*c];};
const escOut=(g,p)=>{const c=Math.cos(g.yaw),s=Math.sin(g.yaw),h=g.h||1;return[g.x+(p[0]*c-p[2]*s)*h,(g.y||0)+p[1]*h,g.z+(p[0]*s+p[2]*c)*h];};
function escArm(q,i,p,k=1){const d=DANCE.sub(p,q.sh[i]),l=DANCE.len(d),m=(q.B.ua+q.B.fa)*.985,to=l>m?DANCE.madd(q.sh[i],d,m/l):p;q.H[i]=courtMix(q.H[i],to,k);return q;}
const escChest=(q,v)=>{const f=[Math.cos(q.ts||0),0,-Math.sin(q.ts||0)],r=[Math.sin(q.ts||0),0,Math.cos(q.ts||0)];return DANCE.madd(q.C,f,v[0],r,v[1],q.u,v[2]);};
// (looking at a place in the room: dn, how far he looks at the floor instead)
function escLook(g,at,k=1,dn=0){const q=g.q,v=DANCE.nrm(DANCE.sub(escLoc(g,at),q.head)),f=DANCE.nrm(courtMix([1,0,0],[Math.max(.2,v[0]),v[1],v[2]],k));q.look=DANCE.madd(q.head,DANCE.nrm(courtMix(f,[.50,-.86,0],dn)),60);return g;}

// (from looking at one place to looking at another: his eyes go round from the one to the other. Halfway between two places may be in his own head)
function escLook2(g,a,b,e,k=1,dn=0){escLook(g,a,k,dn);if(e<=0)return g;const l=g.q.look;escLook(g,b,k,dn);g.q.look=DANCE.madd(g.q.head,DANCE.nrm(courtMix(DANCE.sub(l,g.q.head),DANCE.sub(g.q.look,g.q.head),e)),60);return g;}

// ---------- the room ----------
// The state the entrance ends in, kept and gone on from: what is his of it (C.at, who is where; when they got up) is read through. One begun without it is as if it had been
function escortNew(part){const B=S.ball;let C0=B.court;if(!C0){C0=B.court=courtNew(S.t-70);C0.call=C0.hush+1;C0.say=C0.out-.55;C0.bow=C0.step[8];C0.late=C0.step[10];C0.play=C0.step[12]+3;}
  while(C0.from)C0=C0.from;const C=Object.assign(Object.create(C0),{from:C0,gold:true,part,scene:escortScene,t1:S.t,her:null,him:null,men:[],gone:new Set(ESC.lords),bow:null});B.court=C;B.lookK=0;B.people='court';
  if(!B.dance)duetDance('groove');B.tapped=B.dance;B.dance.pose=escortPair;B.dance.t0=S.t-1e4;
  const K=hero(),L=B.lady,Tu=B.star;for(const[f,q]of[[K,t=>C.him(t)],[L,t=>courtLady(C,t)],[Tu,t=>courtStar(C,t)]])f.pin=()=>{if(S.ball&&S.ball.court===C)danceBody(f,q(S.t));return null;};
  C.him=t=>courtHim(C,t);return C;}
const escortPair=(D,b,t)=>{const C=S.ball.court,m=C.him(t),w=courtLady(C,t);return{m,w,mid:[m.P[0],0,m.P[2]],turn:0};};
// Those who line her way across the floor: whoever danced on the left of it, and those who stood there; the ones along the wall stay as they are. near: where each is now
const escLords=(C,t0)=>{C.lord={say:[t0-20,t0-16],turn:t0-12,way:[]};return ESC.lords.map((id,i)=>({who:escGuest(id),at:t=>lordBody(C,i,t)}));};
function escortLine(C){const P0=C.from.at,near=new Map(),pick=[];P0.forEach(P=>{if(P.who.pair!=null&&!C.gone.has(P.who.id)&&P.x<345&&P.d>-60)pick.push(P);});P0.forEach(P=>{if(pick.length<25&&P.who.pair!=null&&!C.gone.has(P.who.id)&&!pick.includes(P)&&P.d<-60&&P.d>-360)pick.push(P);});
  pick.forEach((P,i)=>{const r=courtRnd(i+300);near.set(P.who.id,{x:150-i*49+14*(r-.5),d:(i%2?-74:-30)-8*courtRnd(i+340)});});C.near=near;C.line=pick.map(P=>P.who.id);}
// one of them: where he stands and what he does. They talk, two and two; each turns to her as she comes by, bows or inclines his head (or only looks), and goes back to his talk
function escortBody(C,P,t,i,g){const n=C.near?C.line.indexOf(P.who.id):-1,N=n>=0?C.near.get(P.who.id):null,x=N?N.x:P.x,d=N?N.d:P.d,y=N?0:P.y,G=P.who,B=DANCE.HOUSE[G.r],s=g.x-x,by=clamp(1-(Math.abs(d+g.z)-150)/60,0,1),on=C.part==='walk'||C.part==='talk'?1:0,
    turn=sstep((270+60*P.j-s)/130)*(1-sstep((-s-80-70*P.j)/150)),k=on*by*sstep((190+40*P.j-s)/110)*(1-sstep((-s-20-70*P.j)/130)),way=i%3===0?2:i%3===1?1:P.way?1:0,kb=way===2?k:0,kn=way===1?k:0;
  const at=clamp(g.x,x-170,x+170),yaw1=Math.atan2(d+g.z,at-x),mate=N?(n%2?-.35:Math.PI+.35):P.yaw0,yaw=N?courtTurn(mate,yaw1,on?turn:1):P.pose?P.yaw0+clamp(Math.atan2(Math.sin(yaw1-P.yaw0),Math.cos(yaw1-P.yaw0)),-.55,.55)*(on?turn:1):courtTurn(P.yaw0,yaw1,on?turn*by:1);let q;
  if(P.pose&&!N){q=crowdPose(P.pose,B,t,i,0);if(k>0)q=courtLean(q,.32*kb+.15*kn,2.4*kb+kn);}else{q=courtStand(B,G.r,t,i,{k:kb,talk:(N||P.talk?.85:0)*(1-turn),deep:.52+.14*P.j,v:P.v,fun:0});if(kn>0)q=courtLean(q,.19*kn,1.1*kn);}
  const e={x,y,z:-d,yaw,h:1,q};if(!P.pose||N||k<.05)escLook(e,[g.x,g.y+140,g.z],N||P.talk?turn:1,kb*1.05+kn*.5);return e;}
function escortScene(t=S.t){const C=S.ball.court,C0=C.from,rows=[],list=[],keys=new Map(),g=C.her?C.her(t):null,K=C.part==='lords'||C.part==='guard',ring=C.ring&&C.ring(t);
  C0.at.forEach((P,i)=>{const id=P.who.id;if(C.gone.has(id)||ring&&ring.has(id))return;let y=P.y;if(P.who.lift)y=lerp(-BALL.lift.deep,BALL.lift.up,sstep(S.ball.lift));const N=C.near&&C.near.get(id),key=P.cls!=null&&!N?P.cls:null;
    let e=key!=null?keys.get(key):null;if(!e){if(K&&C.lord&&C.lord.row!=null&&key==null&&!P.pose&&P.y===0&&Math.hypot(P.x-480,P.d-46)<250){const b=lordsGawk(C,P,t,i);e={row:rows.push(b.q)-1,yaw:b.yaw};}else if(K&&!N||P.part){const[q,yaw,play]=courtBody(C0,P,t,i,g||{x:BALL.stair.x,y:0,z:-60});e={row:rows.push(q)-1,yaw,play};}else{const b=escortBody(C,P,t,i,g);e={row:rows.push(b.q)-1,yaw:b.yaw,N};}if(key!=null)keys.set(key,e);}
    list.push({who:P.who,x:N?N.x:P.x,y:N?0:y,z:N?-N.d:-P.d,yaw:e.yaw,h:P.who.h,row:e.row,play:courtPlay(P.who,e.play)});});
  for(const m of C.men){const b=m.at(t);rows.push(b.q);list.push({who:m.who,x:b.x,y:b.y||0,z:b.z,yaw:b.yaw,h:b.h,row:rows.length-1,play:'stand'});}
  if(ring)for(const[,b]of ring){rows.push(b.q);list.push({who:b.who,x:b.x,y:0,z:b.z,yaw:b.yaw,h:b.h,row:rows.length-1,play:'stand'});}
  if(g){const C1=C0;C1.who=C1.who||dressed({id:'sorrel',r:'w',h:g.h,mask:0},10,0);rows.push(g.q);list.push({who:C1.who,x:g.x,y:g.y,z:g.z,yaw:g.yaw,h:g.h,row:rows.length-1,play:'stand'});}
  return{rows,list};}
const escGuest=id=>GUESTS.find(G=>G.id===id)||STAFF.find(G=>G.id===id);
// she herself, standing at a place and turned some way (her feet are under her skirt): one way for all of a shot, so that her train lies as it fell
function escStand(C,x,d,yaw,t){const W=C.W0||(C.W0=sorrelWay({way:[[x,d],[x+60,d]],t0:1e6})),g=sorrelAt(W,0,t);return Object.assign(g,{x,z:-d,y:0,yaw,q:Object.assign(g.q,{way:Object.assign(g.q.way,{x,y:0,z:-d,yaw,t})})});}

// ---------- the two lords ----------
// (her hands folded, wherever she is)
const sorrelFoldG=(g,t,k=1)=>{sorrelFold(g.q,k,t);return g;};
// (a way through places, each at its time, without a stop in it)
const escKey=(u,K)=>{let i=0;while(i<K.length-2&&u>K[i+1][0])i++;const[a,p]=K[i],[b,q]=K[i+1];return courtMix(p,q,sstep((u-a)/(b-a)));};
// The quarrel, in seconds from its start: he of the gold coat says it with a finger on the other's chest (jab), and the other has his glove off (off), draws back (cock) and throws it (go); it lies there (land)
const ROW={jab:[.28,.78,1.34],off:1.82,pull:2.12,cock:2.36,go:2.60,land:2.90};
// What is made up, when they have gone to each other (from when the first of them stands there): the glove picked up, held out, and taken
const MEND={down:.05,pick:.92,up:1.12,hold:1.60,reach:2.20,take:2.78,nod:3.25,talk:4.6};
// L: when they quarrel (row), part (part), when she says it to the one and to the other (say), and when they go to each other (turn). Between, each stands with his back half turned on the other
// (and as his body goes about it: what he has his hand on, or throws, is no later than he means)
const LORD_FACE=(L,i,t)=>{const v=L.row!=null?t-L.row:null,u=L.say[i]==null?-9:t-L.say[i],a=L.turn==null?-9:t-lordsMet(L);return v!=null?{id:'lord'+i,kind:'lord',m:i?v>ROW.cock?'furious':v>ROW.off-.5?'angry':'contempt':v>ROW.land-.1?'surprised':'angry',k:.95,mutter:!i&&v<ROW.go-.2||i&&v>ROW.cock&&v<ROW.land+.3}:{id:'lord'+i,kind:'lord',m:a>MEND.take?'warm':a>MEND.hold-.2?i?'surprised':'sad':a>-2?'grim':u>2.3?'doubtful':u>.5?'surprised':'contempt',k:a>MEND.take?.75:.7,slow:.7,mutter:a>MEND.talk+.3};};
const lordBody=(C,i,t)=>{const g=courtFlow(u=>lordBody0(C,i,u),t,{s:i*2,twist:.14});return courtMark(g.q,g,'lord'+i,t,LORD_FACE(C.lord,i,t))&&g;};
function lordBody0(C,i,t){const L=C.lord,s=i?-1:1,B=DANCE.HOUSE.m,G=escGuest(ESC.lords[i]),[x0,d0]=ESC.lordAt[i],br=Math.sin(t*1.4+i*2),h0=3.06*B.sz,z=1.02*B.sz,u=L.say[i]==null?-9:t-L.say[i],ear=sstep((u-.25)/.45)*(1-sstep((u-2.35)/.55)),far=sstep((u-2.45)/.75),on=L.turn==null?-9:t-L.turn,foe=ESC.lordAt[1-i],
    back=Math.PI/2-s*.50,yaw=courtTurn(back,Math.atan2(d0-foe[1],foe[0]-x0),far*.42),q0=(o,R,Lh)=>courtHands(standPose(B,Object.assign({drop:1+.4*br,pz:1.1*Math.sin(t*.6+i*3),A:[[2.4,h0,7.2*z],[-2.8,h0,-7.2*z]],R:[-9.5,5.5,-36],L:[-7.5,5.0,-33]},o)),R===undefined?HANDS_OF.back[0]:R,Lh===undefined?HANDS_OF.back[1]:Lh);
  if(L.row!=null){const[x,d]=ESC.rowAt[i],v=t-L.row,lay=sstep((v-ROW.land+.05)/.22),face=i?0:Math.PI;
    let q;if(!i){const J=ROW.jab.reduce((a,b)=>a+Math.exp(-(((v-b)/.13)**2)),0),up=sstep((v+.45)/.5)*(1-sstep((v-ROW.go+.28)/.45));q=q0({px:2.5*up-3.5*lay,lean:.03+.08*up+.035*J-.09*lay,ts:-.10*up-.05*J,R:courtMix([-9.5,5.5,-36],[1,10,-43],up),L:courtMix([4,8.5,-45],[27+7*J,3,-15+4*J],up)},courtHdMix(HANDS_OF.back[0],courtHd([.16,-.98,.02],[.06,.02,-1],.95),up),courtHdMix(HANDS_OF.side[1],courtHd([.94,.16,.12],[.10,-.80,.50],.22),up));}
    else{const R=escKey(v,[[ROW.off-.45,[3.5,10.5,-44]],[ROW.off,[19,-5,-18]],[ROW.pull,[13,12,-9]],[ROW.cock,[6,21,7]],[ROW.go+.10,[28,10,-31]],[ROW.land+.25,[20,9,-38]],[ROW.land+.9,[3.5,10.5,-44]]]),Lh=escKey(v,[[ROW.off-.45,[3.5,10.5,-44]],[ROW.off,[17,-6,-20]],[ROW.pull,[15,-3,-24]],[ROW.cock,[7,3,-38]],[ROW.go,[3.5,10.5,-44]]]),thr=Math.exp(-(((v-ROW.go-.04)/.16)**2));q=q0({px:-2.2,lean:-.07+.17*thr,ts:.16*thr,R,L:Lh},courtHdMix(courtHd([.55,-.35,-.75],[-.55,-.10,-.80],.75),courtHd([.70,.20,-.30],[.15,-.90,-.30],.85),sstep((v-ROW.pull)/.3)),courtHdMix(HANDS_OF.side[1],courtHd([.45,-.20,.86],[-.60,-.60,.20],.70),sstep((v-ROW.off+.45)/.4)*(1-sstep((v-ROW.cock)/.4))));}
    const g={x,z:-d,y:0,yaw:face,h:G.h,q},o=ESC.rowAt[1-i];const st=escLook(g,courtMix([o[0],150,-o[1]],[ESC.glove[0],20,ESC.glove[2]],i?0:lay*.9));
    // (told to part, each turns his back on the other)
    const off=L.part==null?0:(t-L.part-.16*i)/.62;if(off<=0)return st;const W=L.off[i]||(L.off[i]=manWay([ESC.rowAt[i],ESC.lordAt[i]],L.part+.16*i+.05,{h:G.h,step:34,beat:.52})),w=manAt(W,t);return escOff(st,escLook(w,escOut(w,DANCE.madd(w.q.head,[1,-.10,0],60))),off);}
  let st=null;if(on<1.1+.42*i){const g={x:x0,z:-d0,y:0,yaw,h:G.h,q:q0({lean:-.03+.03*ear,ts:-s*.05*ear})},H=C.her?sorrelAt(C.W,t):g;
    // (out over the room, a little down; then aside to her, not turning to her; and then across to him)
    const out=escOut(g,DANCE.madd(g.q.head,[1,-.06,s*.12],60)),her=[H.x,152,H.z];st=escLook(g,courtMix(courtMix(out,her,ear*.55),[foe[0],146,-foe[1]],far));if(on<.10+.42*i)return st;}
  // (each goes to the other for his own reasons. He of the gold coat goes down for the glove, which an old man of his house does not do, and holds it out; the other lets him wait a moment, and takes it)
  const W=L.way[i]||(L.way[i]=manWay([ESC.lordAt[i],ESC.lordTo[i]],L.turn+.35+.42*i,{h:G.h,step:32,beat:.54})),g=manAt(W,t),a=t-lordsMet(L),M=MEND,o=ESC.lordTo[1-i],V=ESC.glove,nod=sstep((a-M.nod)/.40)*(1-sstep((a-M.nod-.75)/.5)),talk=sstep((a-M.talk)/.8);g.yaw=courtTurn(g.yaw,i?0:Math.PI,sstep((t-W.t0-W.end+.3)/.5));let eye=[o[0],146,-o[1]];
  if(!i){const k=sstep((a-M.down)/.70)*(1-sstep((a-M.up)/.75)),down=sstep((a-M.down-.15)/.6)*(1-sstep((a-M.up)/.45)),give=sstep((a-M.up-.35)/.65)*(1-sstep((a-M.take-.12)/.6));if(k>0)g.q=courtLean(courtBlend(g.q,courtStand(B,'m',t,3,{k,kneel:true}),sstep(k*2.2)),.50*k,0);
    if(down>0)escArm(g.q,1,escLoc(g,[V[0]+4,14,V[2]-1]),down);const c=sstep((a-M.up+.05)/.5)*(1-sstep((a-M.take-.05)/.8));if(c>0)escArm(g.q,1,escLoc(g,[o[0]+45,82,-29]),c);if(give>0)escArm(g.q,1,escLoc(g,[o[0]+47,99,-43]),give);g.q.hd[1]=courtHdMix(courtHdMix(g.q.hd[1],courtHd([.30,-.92,.10],[.10,-.30,.95],.75),down),courtHd([.96,.06,.12],[.05,.92,.38],.55),Math.max(c,give));eye=courtMix(eye,[V[0],6,V[2]],down);}
  else{const d=sstep((a-M.down-.3)/.5)*(1-sstep((a-M.up-.2)/.6)),take=sstep((a-M.reach)/.52)*(1-sstep((a-M.take-.15)/.65));if(take>0){escArm(g.q,0,escLoc(g,[o[0]-43,98,-42]),take);g.q.hd[0]=courtHdMix(g.q.hd[0],courtHd([.95,.05,-.16],[.05,-.85,-.50],.55),take);}eye=courtMix(eye,[V[0],30,V[2]],d);eye=courtMix(eye,[478,96,-42],sstep((a-M.hold-.1)/.4)*(1-sstep((a-M.take-.2)/.4)));}
  if(nod>0)g.q=courtLean(g.q,.20*nod,1.1*nod);if(talk>0)g.q=courtBlend(g.q,courtStand(B,'m',t,3+i*4,{k:0,talk:.8,deep:1,v:0}),talk);escLook(g,eye,1,nod*.7);return st?escOff(st,g,(on-.10-.42*i)/.70):g;}
// (when the first of them stands before the other)
const lordsMet=L=>L.turn+.35+(L.way[0]?L.way[0].end:1.3)-.25;
// The glove: where the middle of its cuff is and which way its fingers and its back go; nothing when it is on his hand or put away. In a hand it hangs from it by the cuff
function lordsGlove(C,t){const L=C.lord,V=ESC.glove,LIE=[[.84,0,.54],[0,1,0]];if(!L)return null;const held=(i,k,x)=>{const g=C.men[i].at(t),J=DANCE.joints(g.q),H=g.q.H[k],d=DANCE.nrm(DANCE.sub(H,J.E[k])),p=escOut(g,DANCE.madd(H,d,11));return{p,x:DANCE.nrm(x),y:[0,0,1]};},as=(p,[x,y])=>({p,x,y});
  if(L.row!=null){const u=t-L.row;if(u<ROW.pull-.16)return null;if(u>=ROW.land)return as(V,LIE);const th=sstep((u-ROW.cock)/.2);if(u<ROW.go+.06)return held(1,0,courtMix([.12*Math.sin(u*9),-1,0],[-.5,.9,.1],th));
    const a=held(1,0,[-.5,.9,.1]),k=(u-ROW.go-.06)/(ROW.land-ROW.go-.06),p=courtMix(L.let||(L.let=a.p),V,k);p[1]+=9*Math.sin(Math.PI*k);return{p,x:DANCE.nrm(courtMix([-.5,.9,.1],[.84,0,.54],k)),y:DANCE.nrm(courtMix([0,0,1],[0,1,0],k))};}
  if(L.turn==null)return as(V,LIE);const a=t-lordsMet(L),M=MEND;if(a<M.pick)return as(V,LIE);if(a>M.take+2.2)return null;
  // (it swings as it is lifted, and hangs still)
  const mixed=(A,B,k)=>k>=1?B:{p:courtMix(A.p,B.p,k),x:DANCE.nrm(courtMix(A.x,B.x,k)),y:DANCE.nrm(courtMix(A.y,B.y,k))},sw=(s,w)=>.34*Math.exp(-s*1.9)*Math.sin(s*w),hers=()=>{const g=sstep((a-M.up-.5)/.5);return held(0,1,courtMix([-.08+sw(a-M.pick,7.5),-1,.5*sw(a-M.pick,6.1)],[-.62,-.78,.06],g));};
  if(a<M.take)return mixed(as(V,LIE),hers(),sstep((a-M.pick)/.20));return mixed(hers(),held(1,0,courtMix([.62,-.78,.06],[.04+sw(a-M.take-.4,7),-1,0],sstep((a-M.take)/.6))),sstep((a-M.take)/.24));}
// she by the one of them and by the other: he she speaks to, and across at him she speaks of, as if it were nothing. And when she goes she does not look back
// (her hands are folded before her, and one of them opens a little as she says it)
const lordsHer=(C,t)=>{const L=C.lord,g=courtFlow(u=>lordsHer0(C,u),t,{twist:.13}),u=C.by!=null&&L.say[C.by]!=null?t-L.say[C.by]:-9,a=L.turn!=null?t-lordsMet(L):-9;return courtFace(g.q,g,t,L.row!=null?'sad':C.by!=null?u>2.9?'wry':'warm':a>-1?'wry':'calm',L.row!=null?.35:C.by!=null?u>2.9?.40:.55:a>-1?.45:.5,{slow:.8})&&g;};
function lordsHer0(C,t){const L=C.lord,g=sorrelFoldG(sorrelAt(C.W,t),t),i=C.by;if(L.row!=null){courtHerLook(g,[480,132,-46],sstep((t-L.row+.6)/.6));return g;}if(i==null)return g;const u=t-L.say[i],[ax,ad]=ESC.lordAt[i],[bx,bd]=ESC.lordAt[1-i],
    // (of his barges, across to him, and then of the grain, to this one; of his boy, to this one, and then of the vote, across)
    c=i?sstep((u-1.45)/.45)*(1-sstep((u-2.5)/.5)):sstep((u+.35)/.4)*(1-sstep((u-1.15)/.5)),n=1-c;courtHerLook(g,[ax,152,-ad],n*sstep((u+.5)/.4));courtHerLook(g,[bx,150,-bd],c);
  const h=sstep((u-1.05)/.65)*(1-sstep((u-2.55)/.75)),k=i?0:1,s=k?-1:1;if(h>0){g.q.H[k]=courtMix(g.q.H[k],courtArmTo(g.q,[23,s*11,-23.5+1.1*Math.sin(u*3.1)]),h);g.q.hd[k]=courtHdMix(g.q.hd[k],courtHd([.88,.26,-s*.22],[-.06,.95,-s*.30],.22),h);}return g;}
// (those who stand near: they look, and some have a hand before their mouths)
function lordsGawk(C,P,t,i){const B=DANCE.HOUSE[P.who.r],a=sstep((t-C.lord.row+.5-.5*P.j)/.5),yaw=courtTurn(P.yaw0,Math.atan2(P.d-46,480-P.x),a),q=courtStand(B,P.who.r,t,i,{k:0,talk:0,deep:.5,v:P.v}),e={x:P.x,y:P.y,z:-P.d,yaw,h:1,q};if(P.who.r==='w'&&P.j>.35){escArm(q,0,DANCE.madd(q.head,[11.5,-11,5]),a);q.hd[0]=courtHdMix(q.hd[0],courtHd([-.16,.84,-.52],[-.96,-.18,-.10],.30),a);}return escLook(e,[480,134,-46],a);}
function* escShot(name,dur,...G){const t=S.t+dur;ufilm(name,dur);yield* all(until(()=>S.t>=t-1e-6,dur+1),...G);}
const escSays=(at,line,dur)=>(function*(){yield* wait(at);yield* says(line,{timed:true,dur,gap:0});})();
function* lordsScene(){const T=BALLSAYS.peace,C=escortNew('lords'),[one,two]=ESC.beside,X=BALL.stair.x,L=C.lord={row:S.t+.10,part:null,off:[],let:null,say:[null,null],turn:null,way:[]},C0=C.from;C.her=t=>lordsHer(C,t);C.men=ESC.lords.map((id,i)=>({who:escGuest(id),at:t=>lordBody(C,i,t)}));C.glove=t=>lordsGlove(C,t);
  // the two of them, and she at the foot of the stair who sees it
  ballCam(480,420,0,{xn:480,wn:280,band:[60,440]});C.W=C0.W;yield* escShot('l_row',L.row+ROW.land-S.t,(function*(){for(const u of ROW.jab){yield* until(()=>S.t>=L.row+u,5);S.hooks.sound('cloth',.25);}})());
  S.hooks.ball('glove');L.part=S.t+.62;C.W=sorrelWay({way:[[452,124],[480,94],[514,78]],t0:S.t+1.0});yield* escShot('l_glove',2.7,(function*(){yield* wait(1.3);S.hooks.ball('silk',.3);})());
  // the one
  L.row=null;C.by=0;C.W=sorrelWay({way:[[X,COURT.stop],[494,100],one],t0:S.t-1.35});L.say[0]=S.t+Math.max(.4,C.W.end-1.65);yield* escShot('l_one',L.say[0]-S.t+3.95,escSays(L.say[0]-S.t,T.grain,2.9));
  // and the other, as if it were the same picture
  C.by=1;C.W=sorrelWay({way:[[508,80],[472,67],two],t0:S.t-.75});L.say[1]=S.t+Math.max(.5,C.W.end-1.05);yield* escShot('l_other',L.say[1]-S.t+3.95,escSays(L.say[1]-S.t,T.vote,2.9));
  // she is past them
  C.by=null;L.turn=S.t-.15;C.W=sorrelWay({way:[[446,46],[446,6],[414,-46],[362,-104]],t0:S.t-1.05});yield* escShot('l_past',5.9);}

// ---------- the arm ----------
// A: when the hand comes down on his shoulder (hand), when his own goes for his blade (reach), when she says it (you), when hers comes down over it (arm), when the guard inclines his head (nod)
// (she is on his left and half a pace before him: his arm held out to her, and her right hand over his, with the ring on it. Nearer before her than that her sleeve would hang open to whoever looks)
// (k: how far his arm is out to her; her hand comes to his, whatever it does. Both their hands lie level, his palm down, hers on the back of it)
// (his forearm is bent across before him, or as they talk held out to her, his elbow back by his side, and his own hand is seen)
function escPairHim(C,g,t,k){const q=g.q;if(k<=0)return g;const f=!!C.talk;escArm(q,1,escChest(q,f?[19,-17,-25+.4*Math.sin(t*1.5)]:[18,-7,-25.5+.4*Math.sin(t*1.5)]),k);q.pole=[q.pole?q.pole[0]:[-.25,-.9,.55],courtMix([-.25,-.9,-.55],[-.82,-.50,-.28],k)];q.hd[1]=courtHdMix(q.hd[1],f?courtHd([.97,-.10,.20],[-.10,-.92,.36],.50):courtHd([.80,-.10,.58],[-.28,-.90,.22],.62),k);return g;}
// (her hand lies over his forearm, not over his hand: from the side as they walk, from before him as they talk. s: how far down it, from his elbow to his wrist)
function escPairHer(g,m,k,s){if(k<=0)return g;if(s==null)s=Math.cos(m.yaw-g.yaw)<0?.84:.86;const q=g.q,a=m.yaw-g.yaw,c=Math.cos(a),n=Math.sin(a),to=v=>[v[0]*c-v[2]*n,v[1],v[0]*n+v[2]*c],face=c<0,E=DANCE.joints(m.q).E[1],F=escLoc(g,escOut(m,courtMix(E,m.q.H[1],s))),d=to(DANCE.nrm(face?[-.95,-.08,.28]:[.50,-.20,.84])),p=DANCE.nrm(DANCE.madd([0,-1,0],d,d[1]));
  escArm(q,0,DANCE.madd(F,d,face?-6:-6.4,[0,1,0],5.6),k);q.pole=[courtMix([-.25,-.9,.55],[-.45,-.95,.05],k),q.pole?q.pole[1]:[-.25,-.9,-.55]];q.hd=[courtHdMix(q.hd&&q.hd[0],courtHd(d,p,.34),k),q.hd&&q.hd[1]];return g;}
const armHim=(C,t)=>courtFlow(u=>armHim0(C,u),t,{s:3});
function armHim0(C,t){const A=C.arm,g=manAt(C.WK,t),q=g.q,D=BALL.doors.service,hit=A.hand==null?0:sstep((t-A.hand)/.14)*(1-sstep((t-A.hand-.30)/.75)),held=A.hand==null?0:sstep((t-A.hand)/.25),her=A.you==null?0:sstep((t-A.you-.25)/.5);q.P=q.P.slice();
  for(const n of['C','head'])q[n]=[q[n][0]-1.6*hit,q[n][1]-2.4*hit,q[n][2]];q.sh=q.sh.map((p,i)=>[p[0]-1.6*hit,p[1]-(i?1.8:3.2)*hit,p[2]]);
  // (he looks at the door, then as far round as he can without turning, then at her)
  const H=sorrelAt(C.W,t),back=escOut(g,DANCE.madd(q.head,[.42,-.05,.9],60)),door=[D.x+500,122,-130];escLook(g,courtMix(courtMix(door,back,held*.8),[H.x+4,142,H.z],her));
  // (his left hand sets out across him for the hilt, no haste in it, and stops where she stops it; and then it is an arm held out to a lady)
  const go=A.reach==null?0:sstep((t-A.reach)/.75);if(go>0){escArm(q,1,escChest(q,[16.5,-3.5,-34]),go);q.hd[1]=courtHdMix(q.hd[1],courtHd([.30,-.34,.89],[-.62,-.78,-.09],.35),go);}return escPairHim(C,g,t,A.arm==null?0:sstep((t-A.arm-1.05)/.85));}
function armHer(C,t){const A=C.arm,g=courtFlow(u=>{const g=sorrelFoldG(sorrelAt(C.W,u),u);if(A.you!=null){const m=manAt(C.WK,u),a=sstep((u-A.you+.3)/.6)*(1-sstep((u-A.you-3.2)/.9)),G=A.nod==null?0:sstep((u-A.nod+.25)/.5)*(1-sstep((u-A.nod-1.0)/.6)),W=C.men[0]&&escGuard(C,u),look=(p,k)=>{const v=DANCE.nrm(DANCE.sub(escLoc(g,p),g.q.head));g.q.look=courtMix(g.q.look,DANCE.madd(g.q.head,DANCE.nrm([Math.max(.45,v[0]),v[1],clamp(v[2],-1,1)]),60),k);};look([m.x,144,m.z],a);if(G>0&&W)look([W.x,176,W.z],G*.8);}return g;},t,{twist:.13}),k=A.arm==null?0:sstep((t-A.arm)/.70);escPairHer(g,C.man(t),k,A.arm==null?.86:lerp(.97,.86,sstep((t-A.arm-1.05)/.85)));return courtFace(g.q,g,t,'warm',A.you!=null?.7:.45,{slow:.6})&&g;}
// (where he stands, without what he does)
const escGuard=(C,t)=>manAt(C.WG,t);
// (the broad one of her two bodyguards, on the body he is made on; and it is the steel hand)
// (his steel hand comes down on the shoulder before him from behind, and lies on it, the fingers over the front; when she has said it he lets go, and that hand goes to his side)
function guardBody(C,t){const A=C.arm,lets=t=>A.you==null?0:sstep((t-A.you-.40)/.60),g=courtFlow(u=>{const g=escGuard(C,u),q=g.q,k=A.nod==null?0:sstep((u-A.nod)/.80),off=lets(u),m=manAt(C.WK,u),H=C.her&&sorrelAt(C.W,u),w=Math.min(1,g.v/30);courtHands(q,HANDS_OF.side[0],HANDS_OF.side[1]);
    // (the other one hangs, a little out from a coat as wide as his)
    q.H=q.H.map((h,i)=>courtMix(courtArmTo(q,[6,(i?-1:1)*22,-47]),h,w*.5));if(k>0)g.q=courtLean(q,.25*k,1.5*k);g.q.one='broad';return escLook(g,courtMix([m.x,146,m.z],[H.x,142,H.z],off),1,k*.55);},t,{s:5,twist:.10}),
    on=A.hand==null?0:sstep((t-A.hand+.50)/.48)*(1-lets(t)),q=g.q;if(on>0){const m=C.man(t),s=escOut(m,m.q.sh[0]),a=m.yaw-g.yaw,c=Math.cos(a),n=Math.sin(a),to=v=>[v[0]*c-v[2]*n,v[1],v[0]*n+v[2]*c],f=to(DANCE.nrm([.93,-.30,-.20])),p=to(DANCE.nrm([-.28,-.95,.06])),lift=7*Math.sin(Math.PI*clamp(on,0,1))**1.3,w=DANCE.madd(escLoc(g,DANCE.madd(s,[0,1,0],3.0+lift)),f,-8.4,to([0,0,1]),3.6);
    escArm(q,0,w,on);q.hd[0]=courtHdMix(q.hd[0],courtHd(f,p,.10+.42*sstep((t-A.hand+.10)/.25)),on);}
  return courtMark(q,g,'guard',t,{id:'guard',name:'Guard',m:A.nod!=null&&t>A.nod-.2?'calm':A.you!=null&&t>A.you+.3?'surprised':'wary',k:A.you!=null&&t<A.you+1.6&&t>A.you+.3?.7:.6,slow:.35})&&g;}
function* armScene(){const T=BALLSAYS.peace,C=escortNew('guard'),K=hero(),t0=S.t,x1=ESC.from,G=STAFF.find(g=>g.id==='watch1');escortLine(C);C.gone=new Set([G.id]);
  // (her two lords stay by each other where she left them)
  const two=escLords(C,t0);C.arm={hand:null,reach:null,you:null,arm:null,nod:null};
  C.WK=manWay([[x1+118,ESC.him+4],[x1,ESC.him]],t0-.5,{B:DANCE.bodyOf(K)});C.WG=manWay([[x1+ESC.guard[0]+190,ESC.him+ESC.guard[1]+6],[x1+ESC.guard[0],ESC.him+ESC.guard[1]]],t0-.35,{h:G.h,step:50,beat:.54,B:crowdPose('broad',DANCE.HOUSE.m,0,0,-1).B});C.W=sorrelWay({way:[[x1+148,-34],[x1+74,16],[x1-ESC.lead,ESC.her]],t0:t0+3.6,step:ESC.step,beat:.70});
  C.man=t=>armHim(C,t);C.him=t=>{const g=C.man(t);return courtSet(g.q,g.x,0,-g.z,g.yaw);};C.her=t=>armHer(C,t);C.men=[{who:G,at:t=>guardBody(C,t)},...two];
  ballCam(x1,420,0,{xn:x1,wn:280,band:[60,440]});const stop=Math.max(C.WK.end-.5,C.WG.end-.3);C.arm.hand=t0+stop+.05;C.arm.reach=C.arm.hand+1.9;
  yield* escShot('a_go',stop-.55);
  yield* escShot('a_hand',3.3,(function*(){yield* until(()=>S.t>=C.arm.hand,3);S.hooks.sound('thud',50);})(),escSays(1.0,T.mask,2.1));
  const near=C.W.t0+C.W.end;C.arm.you=Math.max(S.t+.15,near-1.35);
  yield* escShot('a_you',Math.max(near+.30,C.arm.you+1.75)-S.t,(function*(){yield* until(()=>S.t>=C.arm.you,6);yield* says(T.you,{timed:true,dur:1.7,gap:0});})());
  C.arm.arm=S.t+.20;yield* escShot('a_ring',2.5,(function*(){yield* wait(.45);S.hooks.ball('silk',.3);})());
  C.arm.nod=S.t+.10;yield* escShot('a_nod',1.6);}

// ---------- the little way they go ----------
// (so long that her last words of it are said as they stop)
function* escCross(){const T=BALLSAYS.peace,C=escortNew('walk'),K=hero(),t0=S.t,o={step:ESC.step,beat:ESC.beat};escortLine(C);C.men=escLords(C,t0);
  C.WK=manWay([[ESC.from,ESC.him],[ESC.to,ESC.him]],t0,Object.assign({B:DANCE.bodyOf(K)},o));C.W=sorrelWay(Object.assign({way:[[ESC.from-ESC.lead,ESC.her],[ESC.to-ESC.lead,ESC.her]],t0},o));
  const turn=(a,b)=>t=>sstep((t-t0-a)/.5)*(1-sstep((t-t0-b)/.6)),hers=[turn(.3,2.9),turn(6.2,99)],his=turn(6.8,99);
  C.man=t=>courtFlow(t=>{const g=manAt(C.WK,t),H=sorrelAt(C.W,t),d=sstep((t-t0-3.5)/.6)*(1-sstep((t-t0-5.6)/.8));escLook(g,courtMix(courtMix([g.x-400,124,g.z],[g.x-150,62,g.z-40],d*.7),[H.x-6,144,H.z],his(t)),1);return escPairHim(C,g,t,1);},t,{s:3});C.him=t=>{const g=C.man(t);return courtSet(g.q,g.x,0,-g.z,g.yaw);};
  C.her=t=>{const g=courtFlow(t=>{const g=sorrelFoldG(sorrelAt(C.W,t),t),m=manAt(C.WK,t);courtHerLook(g,[m.x-14,143,m.z],Math.max(hers[0](t),hers[1](t)));return g;},t,{twist:.14});escPairHer(g,C.man(t),1);return courtFace(g.q,g,t,t-t0>6.3?'sad':'warm',t-t0>6.3?.45:.5,{slow:.8})&&g;};
  ballCam(20,620,0,{xn:20,wn:380,band:[-20,470]});yield* escShot('s_walk',9.0,escSays(.5,T.eat,2.1),escSays(3.1,T.dinner,3.2),escSays(6.65,T.stay,2.2));}

// ---------- what they say to each other ----------
// They stand face to face, and his arm is still held out under her hand. arm: when she looks at the gilt in it; far: when he looks at what he is speaking of; off: when she looks away; eye: when he sees the flower on her coat;
// let: when she lets go of him; mask: when she puts his mask straight, an arm's length from him (any nearer, her hand could only come up beside her own face); back: when she has gone to her guests; turn: when he has done looking after her
const escWhen=(t,a,b,u=.45,v=.5)=>a==null||t<a?0:sstep((t-a)/u)*(b==null?1:1-sstep((t-b)/v));
const talkHim=(C,t)=>courtFlow(u=>talkHim0(C,u),t,{s:3,pin:[false,false]});
function talkHim0(C,t){const Q=C.talk,[x,d]=ESC.talk.him,B=Q.B,h0=3.06*B.sz,br=Math.sin(t*1.45+1),low=escWhen(t,Q.mask,Q.mask==null?null:Q.mask+1.9,.7,.7),go=escWhen(t,Q.turn,null,1.25),st=Math.sin(Math.PI*clamp(go,0,1)),sh=Math.sin(t*.42+.6),
    // (what he says with his free hand: little, and low. say: when each of it is)
    say=Math.max(0,...[Q.life,Q.cold,Q.fair,Q.flower].map(a=>a==null?0:sstep((t-a-.1)/.7)*(1-sstep((t-a-1.9)/.9)))),
    q=standPose(B,{drop:1+.4*br+.8*low+1.2*st,pz:1.5*sh*(1-st),lean:.01+.05*low,ts:.03*sh,A:[[2.5-5*st,h0+2.6*st*Math.max(0,Math.sin(go*Math.PI*2)),6.4],[-2.5+5*st,h0+2.6*st*Math.max(0,-Math.sin(go*Math.PI*2)),-6.4]],R:courtMix([3.5,9.5,-45.5],[18,10.5,-29+1.5*Math.sin(t*2.3)],say),L:[3.5,9.5,-45.5]}),g={x,z:-d,y:0,yaw:courtTurn(.06,-2.75,go),h:1,q};
  courtHands(q,courtHdMix(HANDS_OF.side[0],courtHd([.86,.02,-.34],[-.05,.72,-.60],.30),say),HANDS_OF.side[1]);
  // (the desert is a long way off, and not in this room)
  const H=[ESC.talk.her[0]-4,143,-ESC.talk.her[1]],W=Q.back!=null?sorrelAt(C.W,t):null,at=W?[W.x,140,W.z]:H,door=[BALL.doors.service.x,124,-176];escLook2(g,courtMix(courtMix(at,[ESC.talk.her[0]-12,124,-ESC.talk.her[1]+6],escWhen(t,Q.eye,null,.5)),[x+60,112,-d+74],escWhen(t,Q.far,Q.far==null?null:Q.far+2.6,.8,.9)),door,escWhen(t,Q.turn,null,1.1));
  return escPairHim(C,g,t,1-escWhen(t,Q.let,null,.9));}
// (what is in her face while she listens; and how she stands when she has let go of him)
function talkHer(C,t){const Q=C.talk;if(Q.back!=null)return roundHer(C,t);const[x,d]=Q.mask==null?ESC.talk.her:ESC.talk.off,u=t-(Q.mask??0),k=escWhen(t,Q.mask,Q.mask==null?null:Q.mask+1.60,.85,.75),tug=.9*Math.sin(u*4.2)*sstep((u-.8)/.25)*(1-sstep((u-1.35)/.3)),
    g=courtFlow(t=>{const g=sorrelFoldG(escStand(C,x,d,Math.PI-.06,t),t),m=talkHim0(C,t),hd=escOut(m,m.q.head),hand=escOut(m,m.q.H[1]);courtHerLook(g,[hd[0],hd[1]+3.5,hd[2]],1);courtHerLook(g,[hand[0]-6,hand[1]+4,hand[2]],escWhen(t,Q.arm,Q.arm==null?null:Q.arm+1.3,.5,.7));courtHerLook(g,[x-34,118,-d+46],escWhen(t,Q.off,Q.off==null?null:Q.off+2.3,.9,.9));return g;},t,{twist:.10}),m=C.man(t),q=g.q,hd=escOut(m,m.q.head);
  escPairHer(g,m,1-escWhen(t,Q.let,null,.55));
  // (her fingers come to the lower edge of his mask, from the side, and set it)
  if(k>0){const a=-g.yaw,c=Math.cos(a),s=Math.sin(a),to=v=>[v[0]*c-v[2]*s,v[1],v[0]*s+v[2]*c],f=to(DANCE.nrm([-.86,.44,.25])),p=to(DANCE.nrm([-.12,.20,.97])),e=escLoc(g,[hd[0]+5.2,hd[1]-3.0+1.1*tug,hd[2]-9.4]);escArm(q,0,DANCE.madd(e,f,-15.5,[0,-1,0],5*Math.sin(Math.PI*k)**2*(u<1?1:.6)),k);q.pole=[courtMix([-.25,-.9,.55],[-.25,-1,.45],k),[-.25,-.9,-.55]];q.hd[0]=courtHdMix(q.hd[0],courtHd(f,p,.22),k);}
  const L=S.say&&S.say.text,F=Q.mask!=null?['warm',.75]:Q.off!=null&&t<Q.off+2.8?['sad',.6]:Q.far!=null&&t<Q.far+4?['sad',.35]:Q.eye!=null?['calm',.5]:['warm',.5];void L;return courtFace(q,g,t,F[0],F[1],{slow:.9})&&g;}
// She among them afterwards: an ear for the one and then the other, her hands folded, and one of them out now and then to whoever it is
function roundHer(C,t){const end=C.W.t0+C.W.end,g=courtFlow(t=>{const a=t-end,g=sorrelFoldG(sorrelAt(C.W,t),t,sstep((t-C.W.t0-.2)/1.1)),q=g.q;if(a<=-1.2){courtHerLook(g,[ESC.round.at[0]+70,140,-ESC.round.at[1]-10],.5*sstep((t-C.W.t0-.8)/1));return g;}const w=a*.62,n=Math.sin(w)+.45*Math.sin(w*1.7+1);q.look=courtMix(q.look,DANCE.madd(q.head,DANCE.nrm([1,-.03,-.35+.60*n]),60),sstep((a+1.2)/1.6));
    for(const[k,v]of[[0,Math.sin(a*.7-1.2)],[1,Math.sin(a*.7+1.9)]]){const e=sstep((v-.25)/.6)*sstep(a/.8),s=k?-1:1;if(e>0){q.H[k]=courtMix(q.H[k],courtArmTo(q,[22,s*13,-22]),e);q.hd[k]=courtHdMix(q.hd[k],courtHd([.86,.24,s*.30],[-.06,.95,-s*.25],.22),e);}}return g;},t,{twist:.14});return courtFace(g.q,g,t,'warm',.7)&&g;}
// Those who come to her: the four of the line who stood ahead of her, each round by the front of her to a place of his own (who, by way of, how far from her), so that nobody crosses before her, stands on her train, or stands between her and us
const HERROUND=[['w1',null,[54,46]],['m1',[72,8],[74,2]],['w0',[110,40],[66,-36]],['m0',[150,120],[24,-70]]];
function roundOf(C){const[hx,hd]=ESC.round.at,A=HERROUND.map(([id,by,to],i)=>{const G=escGuest(id),P=C.from.at.find(p=>p.who.id===id),N=C.near.get(id)||P,B=DANCE.HOUSE[G.r],x1=hx+to[0],d1=hd-to[1],way=[[N.x,N.d],[x1,d1]];if(by&&i>1)way.splice(1,0,by);return{G,P,B,i,x1,d1,W:manWay(way,C.W.t0+.30+[.45,.25,.1,0][i],{h:G.h,step:G.r==='w'?36:42,beat:.56,B,wide:G.r==='w'?3.6:5.0})};});
  const one=(Q,t)=>{const end=Q.W.t0+Q.W.end,to=Math.atan2(-hd+Q.d1,hx-Q.x1),w=(t-end+.95)/1.0,at=w>0&&escLook({x:Q.x1,z:-Q.d1,y:0,yaw:to,h:Q.G.h,q:courtStand(Q.B,Q.G.r,t,Q.i,{k:0,talk:.8*sstep((t-end-.3)/1)*(.5+.5*Math.sin(t*.5+Q.i*2)),deep:.5,v:Q.i%3,fun:.25})},[hx,142,-hd],1);if(w>=1)return at;
    const g=escLook(manAt(Q.W,t),[hx,142,-hd],sstep((t-Q.W.t0)/.8));if(w>0)return escOff(g,at,w);const u=(t-Q.W.t0+.10)/.62;if(u>=1)return g;const H=sorrelAt(C.W,t),s=escortBody(C,Q.P,t,C.from.at.indexOf(Q.P),H);s.h=Q.G.h;return escOff(s,g,u);};
  return t=>{const M=new Map();A.forEach(Q=>{const late=t<Q.W.t0+Q.W.end+1.4,g=late?courtFlow(u=>one(Q,u),t,{s:Q.i}):one(Q,t);g.who=Q.G;courtMark(g.q,g,'round'+Q.i,t);M.set(Q.G.id,g);});return M;};}
// (she and they, over the ball as it goes on: sk_ballroom.js's crowdScene has them in place of what they were doing. Till the stage is over)
function roundSet(C){const at=C.ring,who=dressed({id:'sorrel',r:'w',h:sorrelAt(C.W,S.t).h,mask:0},10,0);S.ball.round=(t,Sc)=>{const M=at(t),put=(g,w)=>{Sc.rows.push(g.q);Sc.list.push({who:w,x:g.x,y:g.y||0,z:g.z,yaw:g.yaw,h:g.h,row:Sc.rows.length-1,play:'stand'});};Sc.list=Sc.list.filter(e=>!M.has(e.who.id));for(const[,g]of M)put(g,g.who);put(roundHer(C,t),who);return Sc;};}
function roundGo(C,t0){C.W=sorrelWay({way:[[ESC.talk.off[0]+6,ESC.talk.off[1]],[-86,80],ESC.round.at],t0,step:ESC.step,beat:ESC.beat});C.ring=roundOf(C);}
function* talkScene(){const T=BALLSAYS.peace,K=hero(),C=escortNew('talk'),Q=C.talk={B:DANCE.bodyOf(K),arm:null,far:null,off:null,eye:null,let:null,mask:null,back:null,turn:null,life:null,cold:null,fair:null,flower:null};escortLine(C);C.men=escLords(C,S.t);
  C.man=t=>talkHim(C,t);C.him=t=>{const g=C.man(t);return courtSet(g.q,g.x,0,-g.z,g.yaw);};C.her=t=>talkHer(C,t);ballCam(-110,420,0,{xn:-118,wn:280,band:[70,450]});
  // her hand on his arm, and the gilt in it
  Q.arm=S.t-.1;yield* escShot('t_arm',2.9,escSays(.35,T.seen,2.5));
  Q.life=S.t+.25;yield* escShot('t_him',1.9,escSays(.25,T.life,1.6));
  yield* escShot('t_her',3.0,escSays(.2,T.like,2.6));
  // (he does not answer at once)
  Q.far=S.t+.15;Q.cold=S.t+1.0;yield* escShot('t_cold',4.3,escSays(1.0,T.cold,3.0));
  Q.off=S.t+.15;yield* escShot('t_never',3.5,escSays(.75,T.never,2.3));
  // and what there is out there that is worth it: one of them is on her own coat, over her heart, and he is looking at it. She has it from her mother and does not know it (Veil_lore, LN59), and he does not say
  Q.eye=S.t+3.3;Q.fair=S.t+.45;yield* escShot('t_fair',4.3,escSays(.45,T.fair,3.5));
  yield* escShot('t_flower',4.0,escSays(.3,T.flower,3.4));
  Q.eye=null;yield* escShot('t_mother',3.3,escSays(.6,T.mother,2.3));
  Q.let=S.t+.05;Q.mask=S.t+.15;yield* escShot('t_mask',2.5,(function*(){yield* wait(.4);S.hooks.ball('silk',.2);})());
  yield* escShot('t_there',2.7,escSays(.1,T.there,2.4));
  // she goes, and he is by himself
  Q.back=S.t;C.W0=null;roundGo(C,S.t-.35);Q.turn=S.t+3.3;yield* escShot('t_go',4.9,(function*(){yield* wait(.5);S.hooks.ball('silk',.3);})());}

// ---------- how it hangs together ----------
// The entrance, the lords, the arm and the talk are one scene, and go on from the dance without a cut; passed over or seen, it leaves him where they talked, and her with her guests
function escortClear(){const B=S.ball,K=hero(),L=B.lady,Tu=B.star;ufilm(null);S.hooks.ball('music',null);B.court=B.gate=B.dance=null;B.lookK=0;B.lift=1;B.people='after';B.t0=S.t-20;for(const f of[K,L,Tu])f.pin=null;settleDance(K,L,Tu);}
function escortDone(){const B=S.ball,K=hero();let C=B.court;if(!C||!C.ring){C=escortNew('talk');escortLine(C);roundGo(C,S.t-30);}roundSet(C);escortClear();B.met=true;S.slowT=0;putAt(B.lady,BALL.at.her[0],BALL.at.her[1],-1);putAt(B.star,TUI_AT[0],TUI_AT[1],1);putAt(K,ESC.talk.him[0],ESC.talk.him[1],-1);}
function* peaceWhole(){if(S.cut)S.cut.skip=()=>{escortDone();letter(0);};yield* peaceScene();yield* lordsScene();yield* armScene();yield* escCross();yield* talkScene();escortDone();const x=ESC.talk.him[0];yield* filmHome({x:x-60,w:780,xn:x-20,wn:430,x0:BALL.x0-60},{u:[-.42,-.2],high:88,off:210});letter(0);}
// (the dance passed over, her scene begins all the same)
V11.step.push(()=>{const B=S.ball;if(!B||!B.danced||B.met||S.cut||S.warming||!exOn()||!S.story||S.story.key!=='ball')return;exHalt(hero());cutStart('exit:peace',peaceWhole(),{skip:()=>{escortDone();letter(0);},then:()=>{if(exOn()){S.game.phase='explore';exGoalCheck();}}});});
// ===== ESCORT END =====
