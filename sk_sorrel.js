// ===== SORREL WALK START =====
// How Corisande Sorrel goes: a way over the floor and down the stair, planned as footfalls before she sets out. Every foot comes down in one place and stays there till it is lifted;
// where the rest of her is follows from her two feet. All of it is worked out from the time alone (sorrelAt), so it is the same skipped, paused or filmed. What she wears comes after
// her by itself (Drape, spike/three/sorrel_cloth.js), which is drawing only.
// She is old, upright and in no hurry, and everybody makes room: small steps, her head level, her hands open and low as they are when she stands.
const SORREL_GAIT={step:36,beat:.74,stairBeat:.98,swing:.70,wide:3.9,h:.988};
// o: way [[x,d],...] corners of her way (rounded off), t0 when she starts, turn where she looks first and last (else along the way)
function sorrelWay(o){
  const G=Object.assign({},SORREL_GAIT,o),W=o.way.map(([x,d])=>[x,-d]),pts=[],R=o.round??70;
  // the corners rounded: a curve from so far before each to so far after it
  pts.push(W[0]);for(let i=1;i<W.length-1;i++){const a=W[i-1],b=W[i],c=W[i+1],la=Math.hypot(b[0]-a[0],b[1]-a[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),r=Math.min(R,la*.45,lc*.45),p=[b[0]+(a[0]-b[0])/la*r,b[1]+(a[1]-b[1])/la*r],q=[b[0]+(c[0]-b[0])/lc*r,b[1]+(c[1]-b[1])/lc*r];
    for(let k=0;k<=12;k++){const t=k/12,u=1-t;pts.push([u*u*p[0]+2*u*t*b[0]+t*t*q[0],u*u*p[1]+2*u*t*b[1]+t*t*q[1]]);}}pts.push(W[W.length-1]);
  const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const all=L[L.length-1];
  const on=s=>{let i=1;while(i<L.length-1&&L[i]<s)i++;const a=pts[i-1],b=pts[i],n=L[i]-L[i-1]||1,t=(s-L[i-1])/n;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];};
  const dir=s=>{const a=on(clamp(s-9,0,all-.1)),b=on(clamp(s+9,.1,all));return Math.atan2(b[1]-a[1],b[0]-a[0]);};
  // the ground under her way: where it goes up or down by a stair's step, each tread takes one foot, in the middle of it
  const gr=s=>{const p=on(clamp(s,0,all));return ballH(p[0],-p[1]);},ED=[];{let y=gr(0);for(let s=1;s<all;s+=1){const v=gr(s);if(Math.abs(v-y)>4)ED.push(s-.5);y=v;}}
  const legs=[];if(ED.length){legs.push([0,ED[0]]);for(let i=1;i<ED.length;i++)legs.push([ED[i-1],ED[i],1]);legs.push([ED[ED.length-1],all]);}else legs.push([0,all]);
  // the footfalls along it: [where, how long it takes]. She stands with her left foot a little before her right, and ends so (either: a man may end on either)
  const F=[];let last=6,n=0;legs.forEach((g,i)=>{const end=i===legs.length-1;if(g[2]){const m=(g[0]+g[1])/2;F.push([m,G.stairBeat]);last=m;n++;return;}
    // (up to the edge before a stair: her last foot stands near it)
    const to=end?all-2:g[1]-11,len=to-last;let k=Math.max(1,Math.round(len/G.step));if(end&&!o.either&&(n+k)%2===0)k=len/(k+1)>G.step*.8||k<2?k+1:k-1;for(let j=1;j<=k;j++){F.push([last+len*j/k,j===1&&n?(G.beat+G.stairBeat)/2:G.beat]);}n+=k;last=to;});
  F.push([all+6,G.beat*.86]);
  const P=[{s:-2,at:-1e9,up:-1e9},{s:6,at:-1e9,up:-1e9}],plants=[[P[0]],[P[1]]];let t=.30;F.forEach(([s,b],j)=>{t+=b;plants[j%2].push({s,at:t,up:t-b*G.swing,b});});
  for(const i of[0,1])for(const p of plants[i]){const s=clamp(p.s,0,all),q=on(s),a=dir(s),e=p.s-s,side=i?-1:1;p.a=a+(i?-.05:.09);p.x=q[0]+Math.cos(a)*e-Math.sin(a)*side*G.wide;p.z=q[1]+Math.sin(a)*e+Math.cos(a)*side*G.wide;p.y=gr(s);}
  return{G,on,dir,gr,all,plants,t0:o.t0||0,end:t+1.1,id:++sorrelWays};}
let sorrelWays=0;
// one foot at a time t: where its ankle is, how far it is turned, its pitch (toes down above nought), how much of her it bears
const SORREL_BALL=10.5;
function sorrelFoot(W,i,t){const L=W.plants[i];let k=0;while(k<L.length-1&&L[k+1].up<=t)k++;const a=L[k],b=L[k+1],go=L[k].at>t,p=go?L[k-1]:a,q=a;
  // (her heel comes up before the foot leaves, over the ball of it; the more, the longer the step to come)
  const pre=b&&!go?sstep((t-(b.up-.30))/.30)*clamp((b.s-a.s)/50,.25,1):0;
  if(!go)return{x:a.x,z:a.z,y:a.y,a:a.a,pitch:.52*pre,lift:0,u:0,s:a.s,on:1,flat:t-a.at};
  const u=clamp((t-a.up)/(a.at-a.up),0,1),far=clamp((q.s-p.s)/50,.25,1),e=u*u*(3-2*u)*.55+u*.45,down=p.y-q.y,x=lerp(p.x,q.x,e),z=lerp(p.z,q.z,e);let y=lerp(p.y,q.y,sstep((u-(down>0?.42:.05))/(down>0?.56:.6)));
  // (over the edge of a tread, down: out first and then down)
  let da=q.a-p.a;da=Math.atan2(Math.sin(da),Math.cos(da));const pitch=lerp(.52*far,down>4?.34:-.20*far,sstep(u/.8))*(u<.86?1:lerp(1,down>4?.0:.35,(u-.86)/.14));
  return{x,z,y,a:p.a+da*sstep(u),pitch,lift:(2.6+1.2*far)*Math.sin(Math.PI*Math.min(1,u*1.05))**1.2*(u<.95?1:.6),u,s:lerp(p.s,q.s,u),on:0,flat:0};}
// her middle: her two feet's, over the time of a step, so that she goes on evenly while they take turns. How far along her way, and how high the ground is under her
function sorrelMid(W,t){const N=14,win=W.G.beat*1.02;let s=0,y=0,k=0;for(let j=0;j<=N;j++){const w=j===0||j===N?.5:1,q=t+win*(j/N-.5);for(const i of[0,1]){const f=sorrelFoot(W,i,q);s+=f.s*w;y+=f.y*w;}k+=2*w;}return[s/k-2,y/k];}
// how high her hips may be at a time for both her feet to be in reach: down a stair she sinks into the knee she stands on before the other foot is there, and does not drop onto it
// (G.B: somebody else's body who goes as she does: sk_escort.js)
function sorrelHips(W,t){if(!W.hips){const B=W.G.B||DANCE.HOUSE.w,h=W.G.h,h0=3.06*B.sz+B.heel-(W.G.B?0:2.6),LG=(B.th+B.sh)*.975,n=Math.ceil((W.end+2)*30),K=7,L=[],at=k=>L[clamp(k,0,n)];for(let k=0;k<=n;k++){const q=k/30-.5,[s]=sorrelMid(W,q);let m=1e9;for(const i of[0,1]){const f=sorrelFoot(W,i,q),d=(f.s-s)/h;m=Math.min(m,f.y+h*(h0+f.lift+Math.max(0,Math.sin(f.pitch))*SORREL_BALL+1.2+Math.sqrt(Math.max(1,LG*LG-d*d-2.2))));}L.push(m);}
    const E=L.map((_,k)=>{let m=1e9;for(let j=-K;j<=K;j++)m=Math.min(m,at(k+j));return m;});W.hips=E.map((_,k)=>{let s=0;for(let j=-K;j<=K;j++)s+=E[clamp(k+j,0,n)];return s/(2*K+1);});}
  const x=clamp((t+.5)*30,0,W.hips.length-1.001),k=Math.floor(x);return lerp(W.hips[k],W.hips[k+1],x-k);}
// Where she is at a time: {x, z, y, yaw, h, q}: her place, and her body in its own terms (standPose, sk_ballroom.js)
// (T: the time she breathes by, where her way has a time of its own)
function sorrelAt(W,t0,T=t0){const t=t0-W.t0,G=W.G,h=G.h;
  const mid=t=>sorrelMid(W,t);
  const[s,y]=mid(t),[s1]=mid(t+.05),v=(s1-s)/.05,go=clamp(v/38,0,1.1),yaw=lerp(W.dir(clamp(s,0,W.all)),W.dir(clamp(s+14,0,W.all)),.5),p=W.on(clamp(s,0,W.all)),e=s-clamp(s,0,W.all),X=p[0]+Math.cos(yaw)*e,Z=p[1]+Math.sin(yaw)*e,c=Math.cos(yaw),n=Math.sin(yaw);
  const ft=[0,1].map(i=>sorrelFoot(W,i,t)),B=Object.assign({},DANCE.HOUSE.w,{heel:DANCE.HOUSE.w.heel-2.6}),h0=3.06*B.sz+B.heel,
    // which foot bears her, from -1 (her left) to 1 (her right), as it changes over: her hips go to that side, and the other one sinks a little
    bear=tt=>{let o=0,k=0;for(let j=0;j<=8;j++){const q=tt+.30*(j/8-.5),a=sorrelFoot(W,0,q),b=sorrelFoot(W,1,q);o+=(b.on?0:1)-(a.on?0:1);k++;}return o/k;},w=bear(t),w1=bear(t-.10),w2=bear(t-.18),
    // (how far apart her feet are: she is lowest when they are furthest)
    fx=ft.map(f=>{const dx=f.x-X,dz=f.z-Z;return[(dx*c+dz*n)/h,(-dx*n+dz*c)/h];}),open=Math.abs(fx[0][0]-fx[1][0]),ahead=clamp((fx[0][0]-fx[1][0])/36,-1,1);
  const A=[],toe=[];ft.forEach((f,i)=>{let da=f.a-yaw;da=Math.atan2(Math.sin(da),Math.cos(da));const cp=Math.cos(f.pitch),sp=Math.sin(f.pitch),up=Math.max(0,sp)*SORREL_BALL,fw=(1-cp)*SORREL_BALL,ca=Math.cos(da),sa=Math.sin(da);A.push([fx[i][0]+ca*fw,(f.y-y)/h+h0+f.lift+up,fx[i][1]+sa*fw]);toe.push([ca*cp,-sp,sa*cp]);});
  const br=Math.sin(T*1.5),sw=Math.sin(T*.55),st=1-Math.min(1,go),dn=clamp((gr0(W,s-20)-gr0(W,s+20))/22,-1,1.4);
  // her hands are out and open, a little nearer to her than when she stands, and go with her step, each with the other foot, late and little
  const a1=w2*2.6*go,a2=-w2*2.6*go,near=1.2*Math.min(1,go);
  const px=-.6*go*(1-dn),L0=(B.th+B.sh)*.985,want=h0+L0-(.6+.3*br*st+go*(1.3+1.55*(open/36)**2)+1.2*Math.max(0,dn)),most=(sorrelHips(W,t)-y)/h,u0=clamp(.5+.5*(most-want)/3.2,0,1),hipY=lerp(most,want,u0)-3.2*u0*(1-u0);
  const q=standPose(B,{px,drop:h0+L0-hipY,lean:.022*go-.012*dn,pz:2.3*w*go+.3*sw*st,side:.014*w1*go+.004*sw*st,ts:-.075*ahead*go+.012*sw*st,A,toe,
    R:[12.5-1.6*go+a1,34.5-near+.4*Math.sin(T*.9)*st,-42.0-.8*go+.5*Math.abs(w2)*go],L:[12.0-1.6*go+a2,35.5-near-.4*Math.sin(T*.9)*st,-42.0-.8*go+.5*Math.abs(w2)*go]});
  q.th=.09*ahead*go;q.one='sorrel';q.tilt=(-.018*w1)*go+.02;q.K=ft.map((f,i)=>{let da=f.a-yaw;da=Math.atan2(Math.sin(da),Math.cos(da));return[Math.cos(da),0,Math.sin(da)+(i?-.06:.10)];});
  // she looks where she is going, over the heads near her, and round a corner before she is in it; on the stair a little down
  let lk=W.dir(clamp(s+58*go,0,W.all))-yaw;lk=Math.atan2(Math.sin(lk),Math.cos(lk));q.look=DANCE.madd(q.head,[Math.cos(lk),-.035-.16*Math.max(0,dn),Math.sin(lk)+.03*sw],60);
  return{x:X,z:Z,y,yaw,h,v,q:Object.assign(q,{way:{x:X,y,z:Z,yaw,h,t:T,id:W.id,floor:sorrelCloth}})};}
// the ground as heavy cloth finds it: on a stair it lies from edge to edge and not down into the corners
function sorrelCloth(x,z){const S0=BALL.stair,d=-z,y=ballH(x,d),tr=(S0.top-S0.foot)/S0.n;if(d<S0.foot-14||d>S0.top||Math.abs(x-S0.x)>S0.w/2+S0.flare)return y;return Math.max(y,d<S0.foot?S0.rise*(1-(S0.foot-d)/14):Math.min(BALL.land.h,S0.rise*((d-S0.foot)/tr+1)))+1.4;}
const gr0=(W,s)=>W.gr(clamp(s,0,W.all));
// ===== SORREL WALK END =====
