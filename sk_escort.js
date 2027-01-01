// ===== ESCORT START =====
// What the Peacemaker does at the ball once she is in the room (his script, "The prologue, line by line": the two lords, the arm, the walk). It goes on from sk_peace.js in the same scene.
// Two old lords who do not speak stand either side of her way, and she puts one's hand in the other's. A guard stops Ilyas, who was the last to bow; she takes his arm as if she had been
// looking for him all evening. Then the two of them cross the floor to the service door, and the player does the walking: he holds, and they go; he lets go, and they stand. Everybody bows
// to her as she comes by, and nobody looks at him. S.ball.court has all of it, as it had the entrance; the pictures are spike/three/escort.js's, the holding is sk_escortui.js's.
Object.assign(BALLSAYS.peace,{still:[PEACE,'Still?'],better:[PEACE,'There. That\u2019s better.'],mask:['Guard','I don\u2019t know this mask, sir.'],you:[PEACE,'There you are.'],
  eat:[PEACE,'When did you last eat?'],dinner:[HERO_NAME,'Somebody asked me to dinner tonight. I couldn\u2019t...'],stay:[PEACE,'...stay. I know, dear.'],there:[PEACE,'There. Nobody will trouble you now.']});
PLATE.Guard='#aab4c8';
// lords: who they are and which side of her way; near and close: how far from it they stand, and how far when she has them by the hand; d: how deep; clasp: where their hands meet.
// him, her: how deep each of the two walks; from, to: where the walk begins and ends. door: where they stand before it
const ESC={lords:['m8','m12'],near:60,close:40,d:20,stop:37,clasp:[450,87,-17],him:98,her:45,lead:7,from:206,to:-1064,guard:[37,27],door:{him:[-1138,152],her:[-1095,154]},step:38,beat:.72};

// ---------- a man who walks ----------
// (the same footfalls as hers, sk_sorrel.js, on another body, without a skirt to go under)
function manWay(way,t0,o){return sorrelWay(Object.assign({way,t0,step:44,beat:.60,stairBeat:.9,wide:5.4,h:1,B:DANCE.HOUSE.m},o));}
function manAt(W,t0,T=t0){const t=t0-W.t0,G=W.G,h=G.h,B=G.B,[s,y]=sorrelMid(W,t),[s1]=sorrelMid(W,t+.05),v=(s1-s)/.05,go=clamp(v/46,0,1.1),yaw=lerp(W.dir(clamp(s,0,W.all)),W.dir(clamp(s+14,0,W.all)),.5),p=W.on(clamp(s,0,W.all)),e=s-clamp(s,0,W.all),X=p[0]+Math.cos(yaw)*e,Z=p[1]+Math.sin(yaw)*e,c=Math.cos(yaw),n=Math.sin(yaw),h0=3.06*B.sz+B.heel,ft=[0,1].map(i=>sorrelFoot(W,i,t)),
    bear=tt=>{let o=0;for(let j=0;j<=8;j++){const q=tt+.30*(j/8-.5),a=sorrelFoot(W,0,q),b=sorrelFoot(W,1,q);o+=(b.on?0:1)-(a.on?0:1);}return o/9;},w=bear(t),w2=bear(t-.12),fx=ft.map(f=>{const dx=f.x-X,dz=f.z-Z;return[(dx*c+dz*n)/h,(-dx*n+dz*c)/h];}),open=Math.abs(fx[0][0]-fx[1][0]),ahead=clamp((fx[0][0]-fx[1][0])/40,-1,1),A=[],toe=[];
  ft.forEach((f,i)=>{let da=f.a-yaw;da=Math.atan2(Math.sin(da),Math.cos(da));const cp=Math.cos(f.pitch),sp=Math.sin(f.pitch),fw=(1-cp)*SORREL_BALL,ca=Math.cos(da),sa=Math.sin(da);A.push([fx[i][0]+ca*fw,(f.y-y)/h+h0+f.lift+Math.max(0,sp)*SORREL_BALL,fx[i][1]+sa*fw]);toe.push([ca*cp,-sp,sa*cp]);});
  const br=Math.sin(T*1.5+1),L0=(B.th+B.sh)*.985,want=h0+L0-(.8+.3*br*(1-Math.min(1,go))+go*(1.1+1.5*(open/40)**2)),most=(sorrelHips(W,t)-y)/h,u0=clamp(.5+.5*(most-want)/3.2,0,1),hipY=lerp(most,want,u0)-3.2*u0*(1-u0);
  const q=standPose(B,{px:-.5*go,drop:h0+L0-hipY,lean:.02+.03*go,pz:1.7*w*go,ts:-.09*ahead*go,A,toe,R:[4-9*ahead*go,6.5,-46+1.5*Math.abs(ahead)*go],L:[4+9*ahead*go,6.5,-46+1.5*Math.abs(ahead)*go]});void w2;
  q.th=.10*ahead*go;q.K=ft.map((f,i)=>{let da=f.a-yaw;da=Math.atan2(Math.sin(da),Math.cos(da));return[Math.cos(da),0,Math.sin(da)+(i?-.08:.08)];});return{x:X,z:Z,y,yaw,h,v,q};}

// ---------- hands ----------
// a place in the room in somebody's own terms, and back; and his hand put there, as near as his arm goes
const escLoc=(g,p)=>{const c=Math.cos(g.yaw),s=Math.sin(g.yaw),h=g.h||1,a=(p[0]-g.x)/h,b=(p[2]-g.z)/h;return[a*c+b*s,(p[1]-(g.y||0))/h,-a*s+b*c];};
const escOut=(g,p)=>{const c=Math.cos(g.yaw),s=Math.sin(g.yaw),h=g.h||1;return[g.x+(p[0]*c-p[2]*s)*h,(g.y||0)+p[1]*h,g.z+(p[0]*s+p[2]*c)*h];};
function escArm(q,i,p,k=1){const d=DANCE.sub(p,q.sh[i]),l=DANCE.len(d),m=(q.B.ua+q.B.fa)*.985,to=l>m?DANCE.madd(q.sh[i],d,m/l):p;q.H[i]=courtMix(q.H[i],to,k);return q;}
const escChest=(q,v)=>{const f=[Math.cos(q.ts||0),0,-Math.sin(q.ts||0)],r=[Math.sin(q.ts||0),0,Math.cos(q.ts||0)];return DANCE.madd(q.C,f,v[0],r,v[1],q.u,v[2]);};
// (looking at a place in the room: dn, how far he looks at the floor instead)
function escLook(g,at,k=1,dn=0){const q=g.q,v=DANCE.nrm(DANCE.sub(escLoc(g,at),q.head)),f=DANCE.nrm(courtMix([1,0,0],[Math.max(.2,v[0]),v[1],v[2]],k));q.look=DANCE.madd(q.head,DANCE.nrm(courtMix(f,[.50,-.86,0],dn)),60);return g;}

// ---------- the room ----------
// The state the entrance ends in, kept and gone on from: what is his of it (C.at, who is where; when they got up) is read through. One begun without it is as if it had been
function escortNew(part){const B=S.ball;ESC.x0=BALL.stair.x;let C0=B.court;if(!C0){C0=B.court=courtNew(S.t-70);C0.call=C0.hush+1;C0.bow=C0.step[8];C0.late=C0.step[10];C0.say=C0.step[12]+2.5;C0.up=C0.say+1.25;}
  while(C0.from)C0=C0.from;const C=Object.assign(Object.create(C0),{from:C0,gold:true,part,scene:escortScene,t1:S.t,tau:0,rate:0,want:false,her:null,him:null,men:[],gone:new Set(ESC.lords),bow:null});B.court=C;B.lookK=0;B.people='court';
  if(!B.dance)duetDance('groove');B.tapped=B.dance;B.dance.pose=escortPair;B.dance.t0=S.t-1e4;
  const K=hero(),L=B.lady,Tu=B.star;for(const[f,q]of[[K,t=>C.him(t)],[L,t=>courtLady(C,t)],[Tu,t=>courtStar(C,t)]])f.pin=()=>{if(S.ball&&S.ball.court===C)danceBody(f,q(S.t));return null;};
  C.him=t=>courtHim(C,t);return C;}
const escortPair=(D,b,t)=>{const C=S.ball.court,m=C.him(t),w=courtLady(C,t);return{m,w,mid:[m.P[0],0,m.P[2]],turn:0};};
// Those who line her way across the floor: whoever danced on the left of it, and those who stood there; the ones along the wall stay as they are. near: where each is now
const escLords=(C,t0)=>{C.lord={ask:t0-9,shy:t0-8.5,take:t0-6};return ESC.lords.map((id,i)=>({who:escGuest(id),at:t=>lordBody(C,i,t)}));};
function escortLine(C){const P0=C.from.at,near=new Map(),pick=[];P0.forEach(P=>{if(P.who.pair!=null&&!C.gone.has(P.who.id)&&P.x<345&&P.d>-60)pick.push(P);});P0.forEach(P=>{if(pick.length<25&&P.who.pair!=null&&!C.gone.has(P.who.id)&&!pick.includes(P)&&P.d<-60&&P.d>-360)pick.push(P);});
  pick.forEach((P,i)=>{const r=courtRnd(i+300);near.set(P.who.id,{x:150-i*49+14*(r-.5),d:(i%2?-74:-30)-8*courtRnd(i+340)});});C.near=near;C.line=pick.map(P=>P.who.id);}
// one of them: where he stands and what he does. Down as she comes near him, up again when she has gone by; his eyes are on her, and then on the floor
function escortBody(C,P,t,i,g){const N=C.near&&C.near.get(P.who.id),x=N?N.x:P.x,d=N?N.d:P.d,y=N?0:P.y,G=P.who,B=DANCE.HOUSE[G.r],s=g.x-x,by=clamp(1-(Math.abs(d+g.z)-150)/60,0,1),k=C.part==='walk'||C.part==='door'?by*sstep((215+40*P.j-s)/120)*(1-sstep((-s-70-60*P.j)/150)):0;
  const at=clamp(g.x,x-170,x+170),yaw1=Math.atan2(d+g.z,at-x),yaw=N||!P.pose?yaw1:P.yaw0+clamp(Math.atan2(Math.sin(yaw1-P.yaw0),Math.cos(yaw1-P.yaw0)),-.55,.55);let q;
  if(P.pose&&!N){q=crowdPose(P.pose,B,t,i,0);if(k>0)q=courtLean(q,.46*k,3.5*k);}else q=courtStand(B,G.r,t,i,{k,talk:0,deep:P.deep,v:P.v,kneel:P.kneel,fun:0});
  const e={x,y,z:-d,yaw,h:1,q};if(!P.pose||k<.05)escLook(e,[g.x,g.y+128,g.z],1,Math.min(1,k*1.15));return e;}
function escortScene(t=S.t){const C=S.ball.court,C0=C.from,rows=[],list=[],keys=new Map(),g=C.her?C.her(t):null,K=C.part==='lords'||C.part==='guard',ring=C.ring&&C.ring(t);
  C0.at.forEach((P,i)=>{const id=P.who.id;if(C.gone.has(id)||ring&&ring.has(id))return;let y=P.y;if(P.who.lift)y=lerp(-BALL.lift.deep,BALL.lift.up,sstep(S.ball.lift));const N=C.near&&C.near.get(id),key=P.cls!=null&&!N?P.cls:null;
    let e=key!=null?keys.get(key):null;if(!e){if(K&&!N){const[q,yaw]=courtBody(C0,P,t,i,g||{x:BALL.stair.x,y:0,z:-ESC.stop});e={row:rows.push(q)-1,yaw,own:P.lead};}else{const b=escortBody(C,P,t,i,g);e={row:rows.push(b.q)-1,yaw:b.yaw,N};}if(key!=null)keys.set(key,e);}
    list.push({who:P.who,x:N?N.x:P.x,y:N?0:y,z:N?-N.d:-P.d,yaw:e.yaw,h:P.who.h,row:e.row,play:'stand'});});
  for(const m of C.men){const b=m.at(t);rows.push(b.q);list.push({who:m.who,x:b.x,y:b.y||0,z:b.z,yaw:b.yaw,h:b.h,row:rows.length-1,play:'stand'});}
  if(ring)for(const[,b]of ring){rows.push(b.q);list.push({who:b.who,x:b.x,y:0,z:b.z,yaw:b.yaw,h:b.h,row:rows.length-1,play:'stand'});}
  if(g){const C1=C0;C1.who=C1.who||dressed({id:'sorrel',r:'w',h:g.h,mask:0},10,0);rows.push(g.q);list.push({who:C1.who,x:g.x,y:g.y,z:g.z,yaw:g.yaw,h:g.h,row:rows.length-1,play:'stand'});}
  return{rows,list};}
const escGuest=id=>GUESTS.find(G=>G.id===id)||STAFF.find(G=>G.id===id);
// she herself, standing at a place and turned some way (her feet are under her skirt): one way for all of a shot, so that her train lies as it fell
function escStand(C,x,d,yaw,t){const W=C.W0||(C.W0=sorrelWay({way:[[x,d],[x+60,d]],t0:1e6})),g=sorrelAt(W,0,t);return Object.assign(g,{x,z:-d,y:0,yaw,q:Object.assign(g.q,{way:Object.assign(g.q.way,{x,y:0,z:-d,yaw,t})})});}

// ---------- the two lords ----------
// L: when she asks (ask), when they look at the floor (shy), when she has them by the hand (take), when the one hand is in the other (join). Till they are asked each of them looks out
// of the room past the other
function lordBody(C,i,t){const L=C.lord,s=i?1:-1,B=DANCE.HOUSE.m,G=escGuest(ESC.lords[i]),shy=L.shy==null?0:sstep((t-L.shy-.12*i)/.55),tk=L.take!=null&&t>=L.take-1e-6?1:0,u=tk?t-L.take:0,join=sstep((u-.45)/1.05)*tk,eye=sstep((u-1.75-.25*i)/.5)*tk,br=Math.sin(t*1.4+i*2),h0=3.06*B.sz,z=1.02*B.sz;
  const x=ESC.x0+s*(tk?ESC.close:ESC.near),d=ESC.d+(i?2:0),yaw=tk?(i?Math.PI-.22:.22):courtTurn(i?.52:Math.PI-.52,i?Math.PI-.85:.85,shy*.9),
    q=standPose(B,{drop:1+.4*br+1.4*shy*(1-tk),lean:-.03+.10*shy*(1-.6*tk)+.05*join,ts:(i?-.1:.1)*join,A:[[2.4,h0,7.2*z],[-2.8,h0,-7.2*z]],R:courtMix([-7,4,-36],[13,3,-40],shy),L:courtMix([-7,-3,-34],[13,3.5,-39],shy)}),g={x,z:-d,y:0,yaw,h:G.h,q};
  // (his hand, from his side to the middle of the way between them)
  if(tk){const rest=escOut(g,q.H[0]),c=ESC.clasp,to=[c[0]+s*3.2,c[1]+(i?-.8:.8),c[2]+(i?-1.2:1.2)],p=courtMix(rest,to,join);p[1]+=6*Math.sin(Math.PI*join);p[1]+=1.1*Math.sin(u*7)*Math.max(0,1-Math.abs(u-2.4)/.6);escArm(q,0,escLoc(g,p));}
  const her=[ESC.x0,128,-ESC.stop],out=escOut(g,DANCE.madd(q.head,[1,.10,0],60)),foe=[ESC.x0-s*ESC.close,136,-ESC.d],glance=L.ask==null?0:sstep((t-L.ask-.15)/.25)*(1-shy);
  escLook(g,courtMix(courtMix(out,her,glance),foe,eye),1,clamp(shy-eye,0,1)*.92);return g;}
const lordHand=(C,i,t)=>{const g=lordBody(C,i,t);return escOut(g,g.q.H[0]);};
function lordsHer(C,t){const L=C.lord,g=sorrelAt(C.W,t),q=g.q,u=L.take!=null?t-L.take:-1;if(L.ask!=null){const a=sstep((t-L.ask+.2)/.5),n=Math.sin(Math.max(0,t-L.ask)*2.0);q.look=courtMix(q.look,DANCE.madd(q.head,DANCE.nrm([1,-.10,.62*n]),60),a*(u<0?1:0)+(u<0?0:0));}
  if(u>=0){const k=sstep((u+.35)/.6)*(1-sstep((u-2.75)/.7)),pat=2.2*Math.abs(Math.sin(Math.max(0,u-1.9)*5.2))*(u>1.9&&u<2.7?1:0);for(const i of[0,1]){const j=i?1:0,p=lordHand(C,j,t),s=j?1:-1,on=sstep((u-1.35)/.4),off=courtMix([s*-1.5,4.2,-3.4],j?[2,-5.0,-2.4]:[-1.5,5.4+pat,-2.6],on);escArm(q,i,escLoc(g,[p[0]+off[0],p[1]+off[1],p[2]+off[2]]),k);}
    const a=sstep((u-1.6)/.4),side=Math.sin((u-1.6)*1.7)*.5;q.look=DANCE.madd(q.head,DANCE.nrm(courtMix([.62,-.78,0],[1,-.10,side],a)),60);q.P=q.P.slice();}
  return g;}
function* escShot(name,dur,...G){const t=S.t+dur;ufilm(name,dur);yield* all(until(()=>S.t>=t-1e-6,dur+1),...G);}
const escSays=(at,line,dur)=>(function*(){yield* wait(at);yield* says(line,{timed:true,dur,gap:0});})();
function* lordsScene(){const T=BALLSAYS.peace,C=escortNew('lords'),snd=(k,v)=>S.hooks.ball(k,v);C.lord={ask:null,shy:null,take:null};C.W=sorrelWay({way:[[ESC.x0,COURT.stop],[ESC.x0,ESC.stop]],t0:S.t-.1});C.her=t=>lordsHer(C,t);C.men=ESC.lords.map((id,i)=>({who:escGuest(id),at:t=>lordBody(C,i,t)}));
  letter(1);ballCam(450,420,0,{xn:450,wn:280,band:[60,440]});yield* escShot('l_two',Math.max(3.0,C.W.end-.25));
  C.lord.ask=S.t+.35;yield* escShot('l_still',2.0,escSays(.35,T.still,1.5));
  C.lord.shy=S.t+.15;yield* escShot('l_boys',2.0);
  C.lord.take=S.t-.02;yield* escShot('l_hands',2.4,(function*(){yield* wait(1.35);snd('silk',.25);})());
  yield* escShot('l_better',3.1,escSays(.1,T.better,2.3));}

// ---------- the arm ----------
// A: when the hand comes down on his shoulder (hand), when she says it (you), when she has his arm (arm), when the guard is on his knee (kneel)
// (she is on his left and half a pace before him: his arm held out to her, and her right hand over his, with the ring on it. Nearer before her than that her sleeve would hang open to whoever looks)
function escPairHim(C,g,t,k){const q=g.q;if(k<=0)return g;escArm(q,1,escChest(q,[14,-20.5,-25+.5*Math.sin(t*1.5)]),k);return g;}
function escPairHer(g,m,k){if(k<=0)return g;const h=escOut(m,m.q.H[1]);escArm(g.q,0,escLoc(g,[h[0]+2.5,h[1]+6.0,h[2]+6.0]),k);return g;}
function armHim(C,t){const A=C.arm,g=manAt(C.WK,t),q=g.q,D=BALL.doors.service,hit=A.hand==null?0:sstep((t-A.hand)/.12)*(1-sstep((t-A.hand-.35)/.5)),held=A.hand==null?0:sstep((t-A.hand)/.25),her=A.you==null?0:sstep((t-A.you-.25)/.5);q.P=q.P.slice();
  for(const n of['C','head'])q[n]=[q[n][0]-1.6*hit,q[n][1]-2.4*hit,q[n][2]];q.sh=q.sh.map((p,i)=>[p[0]-1.6*hit,p[1]-(i?1.8:3.2)*hit,p[2]]);
  // (he looks at the door, then as far round as he can without turning, then at her)
  const H=sorrelAt(C.W,t),back=escOut(g,DANCE.madd(q.head,[.42,-.05,.9],60)),door=[D.x+500,122,-130];escLook(g,courtMix(courtMix(door,back,held*.8),[H.x+4,132,H.z],her));
  return escPairHim(C,g,t,A.arm==null?0:sstep((t-A.arm+.15)/.7));}
function armHer(C,t){const g=sorrelAt(C.W,t),A=C.arm,k=A.arm==null?0:sstep((t-A.arm)/.85);if(k>0){const m=C.man(t);escPairHer(g,m,k);}const m=C.man(t);if(A.you!=null){const a=sstep((t-A.you+.3)/.5)*(1-sstep((t-A.you-3.2)/.8));const v=DANCE.nrm(DANCE.sub(escLoc(g,[m.x,148,m.z]),g.q.head));g.q.look=courtMix(g.q.look,DANCE.madd(g.q.head,DANCE.nrm([Math.max(.45,v[0]),v[1],clamp(v[2],-1,1)]),60),a);}return g;}
// (the broad one of her two bodyguards, on the body he is made on; and it is the steel hand)
function guardBody(C,t){const A=C.arm,g=manAt(C.WG,t),off=A.you==null?0:sstep((t-A.you-.35)/.45),k=A.kneel==null?0:sstep((t-A.kneel)/1.05),on=A.hand==null?0:sstep((t-A.hand+.42)/.40)*(1-off),m=C.man(t),s=escOut(m,m.q.sh[0]);
  if(k>0){const p=courtStand(C.WG.G.B,'m',t,5,{k,kneel:true});g.q=courtBlend(g.q,p,Math.min(1,k*3));}
  if(on>0)escArm(g.q,0,escLoc(g,[s[0]+11,s[1]+3.5+9*Math.sin(Math.PI*on)*(1-off),s[2]-8]),on);const H=C.her?C.her(t):g;escLook(g,courtMix([m.x,150,m.z],[H.x,132,H.z],off),1,k*.95);g.q.one='broad';return g;}
function* armScene(){const T=BALLSAYS.peace,C=escortNew('guard'),K=hero(),t0=S.t,x1=ESC.from,G=STAFF.find(g=>g.id==='watch1');escortLine(C);C.gone=new Set([G.id]);
  // (her two lords stay by each other where she left them)
  const two=escLords(C,t0);C.arm={hand:null,you:null,arm:null,kneel:null};
  C.WK=manWay([[x1+118,ESC.him+4],[x1,ESC.him]],t0-.5,{B:DANCE.bodyOf(K)});C.WG=manWay([[x1+ESC.guard[0]+190,ESC.him+ESC.guard[1]+6],[x1+ESC.guard[0],ESC.him+ESC.guard[1]]],t0-.35,{h:G.h,step:50,beat:.54,B:crowdPose('broad',DANCE.HOUSE.m,0,0,-1).B});C.W=sorrelWay({way:[[x1+232,ESC.stop-2],[x1+112,ESC.her-6],[x1-ESC.lead,ESC.her]],t0:t0+1.55,step:ESC.step,beat:.70});
  C.man=t=>armHim(C,t);C.him=t=>{const g=C.man(t);return courtSet(g.q,g.x,0,-g.z,g.yaw);};C.her=t=>armHer(C,t);C.men=[{who:G,at:t=>guardBody(C,t)},...two];
  ballCam(x1,420,0,{xn:x1,wn:280,band:[60,440]});const stop=Math.max(C.WK.end-.5,C.WG.end-.3);C.arm.hand=t0+stop+.05;
  yield* escShot('a_go',stop-.55);
  yield* escShot('a_hand',3.3,(function*(){yield* until(()=>S.t>=C.arm.hand,3);S.hooks.sound('thud',50);})(),escSays(1.0,T.mask,2.1));
  const near=C.W.t0+C.W.end;C.arm.you=Math.max(S.t+.15,near-1.35);C.arm.arm=Math.max(C.arm.you+.75,near-.35);
  yield* escShot('a_you',C.arm.arm+1.15-S.t,(function*(){yield* until(()=>S.t>=C.arm.you,6);yield* says(T.you,{timed:true,dur:1.9,gap:0});})(),(function*(){yield* until(()=>S.t>=C.arm.arm,8);S.hooks.ball('silk',.35);})());
  yield* escShot('a_ring',2.0);
  C.arm.kneel=S.t+.15;yield* escShot('a_kneel',2.1,(function*(){yield* wait(.5);S.hooks.ball('silk',.3);})());S.ball.met=true;}

// ---------- the walk ----------
// The player's. The two of them have a time of their own (C.tau), which goes on while he holds and, when he lets go, as far as the next moment both her feet are down (C.rests).
// walk: how fast it goes, 0 to 1
function escWalk(){const C=escortNew('walk'),K=hero();escortLine(C);C.men=escLords(C,S.t);const o={step:ESC.step,beat:ESC.beat};C.WK=manWay([[ESC.from,ESC.him],[ESC.to,ESC.him]],0,Object.assign({B:DANCE.bodyOf(K)},o));C.W=sorrelWay(Object.assign({way:[[ESC.from-ESC.lead,ESC.her],[ESC.to-ESC.lead,ESC.her]],t0:0},o));
  C.rests=[0,...C.W.plants[0],...C.W.plants[1]].filter(p=>p.at>-1e8).map(p=>p.at+.15*ESC.beat).sort((a,b)=>a-b);C.tau=0;C.rate=0;C.held=0;
  C.man=t=>{const g=manAt(C.WK,C.tau,t);escLook(g,[g.x-400,118,g.z],1);if(C.turn){const H=sorrelAt(C.W,C.tau,t),u=C.turn(t);escLook(g,courtMix([g.x-400,118,g.z],[H.x,128,H.z],u),1);}return escPairHim(C,g,t,1);};C.him=t=>{const g=C.man(t);return courtSet(g.q,g.x,0,-g.z,g.yaw);};
  C.her=t=>{const g=sorrelAt(C.W,C.tau,t);if(C.say1){const m=C.man(t),v=DANCE.nrm(DANCE.sub(escLoc(g,[m.x,148,m.z]),g.q.head)),u=C.say1(t);g.q.look=courtMix(g.q.look,DANCE.madd(g.q.head,DANCE.nrm([.55,v[1]*.8,Math.max(-1,Math.min(1,v[2]))]),60),u);}return escPairHer(g,C.man(t),1);};return C;}
const escWant=C=>!!(S.auto||S.storyAuto||C.want);
// (one step of the game's)
function escStep(C){const end=C.W.end-.25;if(C.tau>=end)return true;let to=1;if(!escWant(C)){const r=C.rests.find(v=>v>=C.tau-1e-6);if(r==null)to=1;else{const left=r-C.tau;if(left<1e-4)to=0;else to=clamp(left/.16,.22,1);if(left<=C.rate*DT+1e-4){C.tau=r;C.rate=0;return false;}}}else C.held+=DT;
  C.rate+=clamp(to-C.rate,-DT/.16,DT/.45);C.tau=Math.min(end,C.tau+C.rate*DT);return C.tau>=end;}
const escAlong=C=>clamp(C.tau/C.W.end,0,1);
function* escTalk(C){const T=BALLSAYS.peace,turn=(a,b)=>t=>sstep((t-a)/.5)*(1-sstep((t-b)/.6));yield* until(()=>C.tau>3.1,1e5);C.say1=turn(S.t-.2,S.t+2.6);yield* says(T.eat,{timed:true,dur:2.2,gap:0});yield* until(()=>C.tau>6.2,1e5);C.turn=turn(S.t+.3,S.t+4.4);yield* says(T.dinner,{timed:true,dur:3.3,gap:0});C.say1=turn(S.t-.3,S.t+2.6);yield* says(T.stay,{timed:true,dur:2.4,gap:0});}
function* escCross(){const C=escWalk();letter(1);C.ask=true;ballCam(-430,900,0,{xn:-430,wn:430,band:[-60,480]});ufilm('s_walk',240);let said=0;
  // (silk, as those nearest go down)
  const silk=()=>{if(C.rate>.2&&C.tau-said>1.15){said=C.tau;S.hooks.ball('silk',.20+.10*courtRnd(Math.floor(C.tau)));}};yield* all((function*(){while(!escStep(C)){silk();yield;}})(),escTalk(C));C.ask=false;}

// ---------- at the door ----------
function doorHim(C,t){if(C.go!=null&&t>=C.go)return manAt(C.WD,t);const M=C.mask,[x,d]=ESC.door.him,B=C.WD.G.B,h0=3.06*B.sz,br=Math.sin(t*1.45+1),low=sstep((t-M)/.6)*(1-sstep((t-M-2.7)/.5)),q=standPose(B,{drop:1+.4*br+.8*low,lean:.01+.07*low,A:[[2.5,h0,6.4],[-2.5,h0,-6.4]],R:[6,3,-43],L:[6,3,-43]}),g={x,z:-d,y:0,yaw:0,h:1,q};return escLook(g,[ESC.door.her[0],132,-ESC.door.her[1]],1);}
function doorHer(C,t){const[x,d]=ESC.door.her;if(C.back!=null&&t>=C.back-.01){const u=sstep((t-C.back-.35)/1.5),g=escStand(C,x+4,d-8,courtTurn(-Math.PI/2-.55,.42,u),t),q=g.q;
      // (one and then another: a hand out to each)
      const a=Math.max(0,t-C.back-1.5),n=Math.sin(a*1.1);q.look=DANCE.madd(q.head,DANCE.nrm([1,-.05,.7*n*sstep(a)]),60);const r=sstep((a-.5)/.6)*(1-sstep((a-1.7)/.6)),l=sstep((a-1.9)/.6)*(1-sstep((a-3.2)/.6));escArm(q,0,escChest(q,[15,27,-20]),r);escArm(q,1,escChest(q,[15,-27,-20]),l);return g;}
  const g=escStand(C,x,d,C.go!=null&&t>=C.go-.01?-Math.PI/2-.55:Math.PI,t),q=g.q;if(C.go!=null&&t>=C.go-.01){return escLook(g,[BALL.doors.service.x,126,-230],1);}
  const M=C.mask,k=sstep((t-M)/.75)*(1-sstep((t-M-2.35)/.6)),m=C.man(t),hd=escOut(m,m.q.head),tug=.9*Math.sin((t-M)*4.2)*sstep((t-M-.8)/.2)*(1-sstep((t-M-1.7)/.3));// (with the hand the ring is on, the far one: the near one's sleeve would hang before his face)
  escArm(q,0,escLoc(g,[hd[0]+19.5,hd[1]-2.2+tug,hd[2]-5.5-.5*tug]),k);return escLook(g,[hd[0],hd[1]+9,hd[2]],1);}
// Those who close round her when he has gone: each from where he stood to a place of his own about her, and a way left open between them to where she is seen from
function escortRing(C){const wall=C.from.at.filter(p=>!C.near.has(p.who.id)&&p.y===0&&p.x<-930&&p.d>90&&!p.who.lift).slice(0,6),W=new Map(wall.map(p=>[p.who.id,p])),P=[...wall.map(p=>p.who.id),...C.line.slice(-(13-wall.length))],[hx,hd]=ESC.door.her,A=P.map((id,i)=>{const G=escGuest(id),a=(s=>s<.78?s-.62:s+.10)(i/(P.length-1)*2.28),r=66+(i%2)*36+6*courtRnd(i),x1=hx+4+Math.cos(a)*r,z1=Math.max(-182,-(hd-8)+Math.sin(a)*r),N=C.near.get(id)||W.get(id),b=a+.5*(courtRnd(i+9)-.5),x0=W.has(id)||i>8?N.x:hx+Math.cos(b)*(r+150+60*courtRnd(i+3)),z0=W.has(id)||i>8?-N.d:-(hd-8)+Math.sin(b)*(r+150+60*courtRnd(i+3));return{G,x0,z0:Math.max(z0,-186),x1,z1,far:Math.hypot(x1-x0,z1-z0),t:.15+.75*courtRnd(i+21)};});
  return t=>{const M=new Map();A.forEach((Q,i)=>{const B=DANCE.HOUSE[Q.G.r],u=clamp((t-C.back-Q.t)/(Q.far/62),0,1),e=u<1?sstep(u)*.35+u*.65:1,x=lerp(Q.x0,Q.x1,e),z=lerp(Q.z0,Q.z1,e),go=u>0&&u<1,w=sstep((u)/.06)*(1-sstep((u-.90)/.10)),yw=Math.atan2(Q.z1-Q.z0,Q.x1-Q.x0),yh=Math.atan2(-(hd-8)-z,hx+4-x),q=courtBlend(courtStand(B,Q.G.r,t,i,{k:.16*(1-sstep((t-C.back-3)/1)),talk:.9*sstep((u-.85)/.15),deep:1,v:0,fun:.4}),crowdPose('walk',B,t,i,e*Q.far),w),g={who:Q.G,x,z,y:0,yaw:courtTurn(yh,yw,w),h:Q.G.h,q};void go;escLook(g,[hx+4,130,-(hd-8)],1);M.set(Q.G.id,g);});return M;};}
function* doorScene(){const T=BALLSAYS.peace,K=hero(),D=BALL.doors.service,C0=S.ball.court,C=escortNew('door');if(C0&&C0.near){C.near=C0.near;C.line=C0.line;}else escortLine(C);C.men=escLords(C,S.t);C.mask=S.t+.35;C.go=C.back=null;C.WD=manWay([ESC.door.him,[D.x,BALL.end.d+66]],1e6,{B:DANCE.bodyOf(K),step:40,beat:.62});
  C.man=t=>doorHim(C,t);C.him=t=>{const g=C.man(t);return courtSet(g.q,g.x,0,-g.z,g.yaw);};C.her=t=>doorHer(C,t);ballCam(D.x+60,420,0,{xn:D.x+40,wn:280,band:[90,470]});
  yield* escShot('m_both',3.1,(function*(){yield* wait(.5);S.hooks.ball('silk',.2);})());
  yield* escShot('m_her',2.9,escSays(.1,T.there,2.6));
  C.W0=null;C.go=S.t+.15;C.WD.t0=C.go;S.hooks.sound('gate',.5,{take:0});B_door(1);yield* escShot('m_go',C.WD.end+.35,(function*(){yield* until(()=>S.t>=C.go+C.WD.end-.95,9);S.ball.door.shut=S.t;S.hooks.sound('gate',.4,{take:1});})());
  C.W0=null;C.back=S.t;C.ring=escortRing(C);yield* escShot('m_back',3.2);yield* escShot('m_close',4.6,(function*(){yield* wait(.9);S.hooks.ball('laugh');yield* wait(2.3);yield* fadeTo(1,1.3);})());}

// ---------- how it hangs together ----------
// The entrance, the lords and the arm are one scene, and go on from the dance without a cut; a player who passes over it stands at her side and walks. The walk, and the door after it, are
// another, and passed over end with him through the door
function escortClear(){const B=S.ball,K=hero(),L=B.lady,Tu=B.star;ufilm(null);S.hooks.ball('music',null);B.court=B.gate=B.dance=null;B.lookK=0;B.lift=1;B.people='after';B.t0=S.t-20;for(const f of[K,L,Tu])f.pin=null;settleDance(K,L,Tu);}
function escortDone(){const B=S.ball,K=hero();escortClear();B.met=true;S.slowT=0;putAt(B.lady,BALL.at.her[0],BALL.at.her[1],-1);putAt(B.star,TUI_AT[0],TUI_AT[1],1);putAt(K,ESC.from,ESC.him,-1);}
function escortOut(){const B=S.ball,K=hero(),D=BALL.doors.service;escortDone();K.zMax=BALL.end.d+40;putAt(K,D.x,BALL.end.d+18,-1);B.through=B.walked=true;S.fade=1;}
function* escortWalk(){if(S.cut)S.cut.skip=()=>escortOut();letter(1);yield* escCross();yield* doorScene();escortOut();}
function* peaceWhole(){if(S.cut)S.cut.skip=()=>{escortDone();letter(0);};yield* peaceScene();yield* lordsScene();yield* armScene();yield* escortWalk();}
// (whatever of it he passed over, the next begins)
V11.step.push(()=>{const B=S.ball;if(!B||!B.danced||B.through||S.cut||S.warming||!exOn()||!S.story||S.story.key!=='ball')return;exHalt(hero());const then=()=>{if(exOn()){S.game.phase='explore';exGoalCheck();}};cutStart(B.met?'exit:walk':'exit:peace',B.met?escortWalk():peaceWhole(),{skip:()=>{},then});});
// ===== ESCORT END =====
