// ===== DANCE START =====
// The masked ball's dances (docs/briefs/ballroom.md, scene 4) and the steps they are made of; the fight that ends the ball uses the same
// steps again (scene 11). Where anybody who dances is at a moment follows from the beat alone: danceAt(D, b) is the two partners' bodies at
// beat b, in the round, worked out from nothing but the dance and b. So a dance is the same with the sound off, after a pause, drawn or not
// drawn, and a foot comes down on its beat because the beat is where its step ends. Nothing here is drawn and nothing here is random.
//
// A BEAT MAP says when each beat of a track is: {id, meter, bpm, src, beats: [seconds from the track's start, one a beat], down: [which of
// them begin a bar], marks: {name: beat}}. The click track's are made here (clickMap); a song's will come out of its analysis in the same form.
// A MOVE is so many beats of what the two of them do (DANCE_STEPS below: bounce, rock, prowl, glance, roll, hits, twirl, dip; for the waltz honours, box,
// natural, promenade, sway, under). A DANCE is moves one after another (danceNew). Its two roles are m, who leads, and w.
//
// The couple has a frame of its own: a middle on the floor and the way from him to her (its angle, 0 along x, a quarter turn toward the viewer).
//   go    [[beat, along, across, turn]]        where the middle goes in the move, from where the move found it. A turn to the left is less than 0
//   at    [[beat, along, across, yaw]]         where each of them is from the middle, and how far each is turned from facing the other
//   hip   [[beat, drop, lean, side, hips, shoulders]]  how far his knees let him down, his lean forward and to his right, the turn of his hips and
//                                              of his shoulders to his left (radians)
//   rise  [[beat, how far up on the balls of his feet]]
//   feet  [[beat, 'R' or 'L', {a, l, yaw, how}]]   what comes down when. Where it comes down is under him, as he will stand while it bears him, so many units
//                                              further along (a) and across (l) of the way he faces; how: heel, ball, flat, tap (no weight on it)
//   R, L  [[beat, where, ...]]                 what each hand is at (HOLD below), eased from one to the next
//   look  [[beat, what]]                       what he looks at (LOOK)
//   join, join2 [[beat, along, across, height]]    where the hands they join are
//   bounce [units, beats late]                 down on the beat and up between, so far
// A track runs on from the last key of the move before it, so a move says only what changes. Lengths are the game's units, heights from the floor; the room is
// x along the wall, y up, z toward the viewer (the game's depth is -z), as it is filmed.
const DANCE=(()=>{
  // ---------- small vectors ----------
  const UP=[0,1,0],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
    cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(a[0],a[1],a[2]),nrm=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l,a[2]/l];},
    mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
  const madd=(a,...r)=>{const o=a.slice();for(let i=0;i<r.length;i+=2){o[0]+=r[i][0]*r[i+1];o[1]+=r[i][1]*r[i+1];o[2]+=r[i][2]*r[i+1];}return o;};
  // two bones from S to H, the joint between them toward pole
  function bend(S0,H,a,b,pole){let d=sub(H,S0),L=len(d);const m=(a+b)*.998;if(L>m){d=[d[0]*m/L,d[1]*m/L,d[2]*m/L];L=m;H=add(S0,d);}L=Math.max(L,Math.abs(a-b)+.5);
    const u=nrm(d),x=(L*L+a*a-b*b)/(2*L),y=Math.sqrt(Math.max(0,a*a-x*x));let p=madd(pole,u,-dot(pole,u));p=len(p)<1e-3?[0,-1,0]:nrm(p);return[madd(S0,u,x,p,y),H];}

  // ---------- the beat ----------
  function clickMap(id,meter,bars,bpm=96,o={}){const n=bars*meter,s=60/bpm;return{id,meter,bpm,src:null,beats:Array.from({length:n+1},(_,i)=>i*s),down:Array.from({length:bars+1},(_,i)=>i*meter),marks:o.marks||{}};}
  // when beat b is, and which beat it is at t seconds in (before the first and after the last at the pace of the nearest two)
  function timeOf(M,b){const B=M.beats,n=B.length-1,i=clamp(Math.floor(b),0,n-1);return B[i]+(B[i+1]-B[i])*(b-i);}
  function beatOf(M,t){const B=M.beats,n=B.length-1;let lo=0,hi=n-1;while(lo<hi){const m=(lo+hi+1)>>1;if(B[m]<=t)lo=m;else hi=m-1;}return lo+(t-B[lo])/(B[lo+1]-B[lo]);}

  // ---------- tracks ----------
  // the value of a track at b: through every key, never past one on the way to the next (a cubic whose slopes are held in: Fritsch and Carlson), so
  // what is to be somewhere on a beat is there on it
  function slopes(K){const n=K.length,m=K[0].length-1,T=K.map(()=>new Array(m).fill(0));for(let c=0;c<m;c++){const d=[];for(let i=0;i<n-1;i++)d.push((K[i+1][c+1]-K[i][c+1])/Math.max(1e-6,K[i+1][0]-K[i][0]));
      for(let i=1;i<n-1;i++)T[i][c]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);}
    return T;}
  function at(K,b){if(!K._s)Object.defineProperty(K,'_s',{value:slopes(K)});const n=K.length;if(b<=K[0][0])return K[0].slice(1);if(b>=K[n-1][0])return K[n-1].slice(1);
    let lo=0,hi=n-2;while(lo<hi){const m=(lo+hi+1)>>1;if(K[m][0]<=b)lo=m;else hi=m-1;}const A=K[lo],B=K[lo+1],h=B[0]-A[0],u=(b-A[0])/h,u2=u*u,u3=u2*u,T=K._s,out=[];
    for(let c=1;c<A.length;c++)out.push((2*u3-3*u2+1)*A[c]+(u3-2*u2+u)*h*T[lo][c-1]+(-2*u3+3*u2)*B[c]+(u3-u2)*h*T[lo+1][c-1]);return out;}
  // the two keys of a track of names either side of b, and how far from the one to the other
  function pair(K,b){const n=K.length;if(b<=K[0][0])return[K[0],K[0],0];if(b>=K[n-1][0])return[K[n-1],K[n-1],0];let i=0;while(i<n-2&&K[i+1][0]<=b)i++;return[K[i],K[i+1],sstep((b-K[i][0])/Math.max(1e-6,K[i+1][0]-K[i][0]))];}

  // ---------- the bodies ----------
  // what a dance needs of a man's body: his bones, his size, how high his heels are
  function bodyOf(f,heel=0){const b=f.body,sz=b.h*(.93+.07*b.bulk);return{th:b.th,sh:b.sh,torso:b.torso,neck:b.neck,ua:b.ua,fa:b.fa,sz,heel:heel*sz};}
  // the ball's own people, the leading and the following: everyone in the crowd is one of the two, larger or smaller
  const HOUSE={m:{th:38,sh:41,torso:51,neck:15.8,ua:30,fa:25.5,sz:1.05,heel:0},w:{th:38,sh:39.5,torso:49,neck:15.2,ua:29,fa:24.5,sz:1.0,heel:5.5}};

  // ---------- a foot ----------
  // a shoe is tipped (f: toe down) about its heel or its ball; tip is where the ankle goes, forward and up, h its height when flat
  const HL=-3.8,BL=10.4,tip=(f,k,h)=>{const p=f<0?HL:BL,c=Math.cos(f),s=Math.sin(f);return[k*(p-(p*c-3*s)),k*p*s+h*c];};
  const PITCH={heel:-.28,ball:.34,flat:.03,tap:.42};
  function keyed(T,u){let i=0;while(i<T.length-2&&u>T[i+1][0])i++;const[a,p]=T[i],[b,q]=T[i+1];return lerp(p,q,sstep((u-a)/(b-a)));}

  // ---------- making a dance ----------
  const LAT=5.6,wrap=d=>Math.atan2(Math.sin(d),Math.cos(d));
  const START={go:[[0,0,0,0]],at:{m:[[0,-40,0,0]],w:[[0,40,0,0]]},hip:[[0,2,0,0,0,0]],rise:[[0,0]],R:[[0,'side']],L:[[0,'side']],look:[[0,'you']],join:[[0,0,-30,92]],join2:[[0,0,14,92]],sway:[[0,1]],bounce:[[0,0,0]]};
  // seq: [[move, {as it differs}], ...] or move names; o: {m, w: their bodies, own: what one of them does otherwise, by his role: {m: {box: {...}}}, x, z, turn: where it
  // begins, travel: how much of the way a move goes is gone (a full floor: less than 1)}
  function danceNew(seq,o={}){const D={beats:0,moves:[],go:[],x:o.x||0,z:o.z||0,turn:o.turn||0,m:{body:o.m||HOUSE.m},w:{body:o.w||HOUSE.w},join:START.join.slice(),join2:START.join2.slice()};
    let fr=[0,0,0];D.go.push([0,0,0,0]);for(const r of['m','w'])Object.assign(D[r],{role:r,at:START.at[r].slice(),hip:START.hip.slice(),rise:START.rise.slice(),R:START.R.slice(),L:START.L.slice(),look:START.look.slice(),sway:START.sway.slice(),bounce:START.bounce.slice(),feet:[]});
    const put=(K,list,b0)=>{if(!list)return;for(const k of list){const q=[b0+k[0],...k.slice(1)];while(K.length&&K[K.length-1][0]>=q[0]-1e-6)K.pop();K.push(q);}};
    seq.forEach((s,n)=>{const[name,also]=Array.isArray(s)?s:[s,null],Mv=DANCE_STEPS[name];if(!Mv)throw new Error('no such step: '+name);const b0=D.beats,key=name+(also&&also.tag||'');D.moves.push({name,b0,n:Mv.beats});
      // (the middle's way is said from where the move found it: turned into the room's)
      const c=Math.cos(fr[2]),q=Math.sin(fr[2]),kv=o.travel??1,G=(also&&also.go||Mv.go||[[0,0,0,0]]).map(k=>[k[0],k[1]*kv,k[2]*kv,k[3]]);put(D.go,G.map(k=>[k[0],fr[0]+k[1]*c-k[2]*q,fr[1]+k[1]*q+k[2]*c,fr[2]+k[3]]),b0);const e=G[G.length-1];fr=[fr[0]+e[1]*c-e[2]*q,fr[1]+e[1]*q+e[2]*c,fr[2]+e[3]];
      put(D.join,Mv.join,b0);put(D.join2,Mv.join2,b0);
      for(const r of['m','w']){const own=o.own&&o.own[r]&&(o.own[r][key]||o.own[r][name+'#'+n])||null,T=own?Object.assign({},Mv[r],own):Mv[r];for(const k of['at','hip','rise','R','L','look','sway','bounce'])put(D[r][k],T[k]||(k==='bounce'&&Mv.bounce?[[0,...Mv.bounce]]:null),b0);
        for(const f of T.feet||[])D[r].feet.push({b:b0+f[0],foot:f[1],o:f[2]||{}});}
      D.beats+=Mv.beats;});
    for(const r of['m','w'])steps(D,r);return D;}
  // the couple's middle, and one of them on it, at b: x, z, the way he faces
  function middle(D,b){const[x,z,a]=at(D.go,b),c=Math.cos(D.turn),s=Math.sin(D.turn);return[D.x+x*c-z*s,D.z+x*s+z*c,D.turn+a];}
  function home(D,r,b){const[x,z,a]=middle(D,b),[al,ac,y]=at(D[r].at,b),c=Math.cos(a),s=Math.sin(a);return[x+al*c-ac*s,z+al*s+ac*c,a+(r==='w'?Math.PI:0)+y];}
  // where and when each foot is down: it leaves the floor in time for its next step, and comes down under where he will be as he stands on it
  function steps(D,r){const F=D[r].feet.sort((a,b)=>a.b-b.b),k=1.02*D[r].body.sz,own=['R','L'].map((ft,i)=>{const s=i?-1:1,h=home(D,r,0),L=[{b:-9,x:h[0]-Math.sin(h[2])*s*LAT*k,z:h[1]+Math.cos(h[2])*s*LAT*k,a:h[2]+s*.14,how:'flat',tap:false}];for(const f of F)if(f.foot===ft)L.push(Object.assign({b:f.b},f.o,{how:f.o.how||'flat',tap:f.o.how==='tap'}));return L;});
    own.forEach((L,i)=>{const s=i?-1:1,O=own[1-i];for(let j=0;j<L.length;j++){const q=L[j],nx=L[j+1];if(nx){let last=-9;for(const e of O)if(e.b<nx.b-1e-6)last=Math.max(last,e.b);const gap=nx.b-Math.max(q.b,last);q.up=Math.max(q.b+.18,nx.b-clamp((nx.swing||gap*.86),.22,1.1));}else q.up=1e9;
        if(j){const m=q.mid!=null?q.b+q.mid:q.tap?q.b:Math.min(q.b+.55,(q.b+Math.min(q.up,q.b+1.4))/2),h=home(D,r,m),f=[Math.cos(h[2]),Math.sin(h[2])],a=q.a||0,l=(q.l||0)+s*LAT*k;q.x=h[0]+f[0]*a-f[1]*l;q.z=h[1]+f[1]*a+f[0]*l;q.a=h[2]+(q.yaw??s*.13);}}});
    D[r].own=own;}
  // a foot of his at b: its ankle, the way it points, whether it bears him, how far from doing so
  function foot(D,r,i,b,rise,hips){const L=D[r].own[i],B=D[r].body,k=1.02*B.sz,h0=3*k+B.heel;let lo=0,hi=L.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(L[m].b<=b)lo=m;else hi=m-1;}const q=L[lo],nx=L[lo+1];let x,z,a,f,y,w=1;
    if(!nx||b<q.up){a=q.a;const d=(hips[0]-q.x)*Math.cos(a)+(hips[1]-q.z)*Math.sin(a),e=PITCH[q.how],land=q.b<-5?0:e*(1-sstep((b-q.b)/(q.how==='heel'?.20:.34))),roll=.62*sstep((d/(B.th+B.sh)-.06)/.42),up=q.how==='tap'?e:Math.max(roll,rise);
      f=q.how==='tap'?e:land<-.004?land:Math.max(up,land*(1-sstep((b-q.b)/.5)));const t=tip(f,k,h0);x=q.x+Math.cos(a)*t[0];z=q.z+Math.sin(a)*t[0];y=t[1];w=q.tap?.12:sstep((b-q.b)/.22);if(q.b<-5)w=1;}
    else{const u=clamp((b-q.up)/(nx.b-q.up),0,1),e=sstep(u),f0=foot(D,r,i,q.up-1e-4,at(D[r].rise,q.up)[0],home(D,r,q.up)),f1=PITCH[nx.how],t=tip(f1,k,h0),x1=nx.x+Math.cos(nx.a)*t[0],z1=nx.z+Math.sin(nx.a)*t[0],far=Math.hypot(x1-f0.x,z1-f0.z),fwd=((nx.x-f0.x)*Math.cos(nx.a)+(nx.z-f0.z)*Math.sin(nx.a))>8;
      x=lerp(f0.x,x1,e);z=lerp(f0.z,z1,e);a=f0.a+wrap(nx.a-f0.a)*e;f=keyed(fwd?[[0,f0.f],[.25,Math.max(.5,f0.f)],[.7,.08],[1,f1]]:[[0,f0.f],[.3,Math.max(.40,f0.f)],[1,Math.max(f1,.02)]],u);
      y=lerp(f0.y,t[1],e)+(nx.lift??Math.min(7,2.9+far*.07))*k*Math.sin(Math.PI*u);const low=k*Math.max(11.4*Math.sin(f)-3+h0/k*Math.cos(f),0)*0;y=Math.max(y,low);w=0;}
    return{x,y,z,a,f,w};}

  // ---------- what a hand is at ----------
  // Me: his own body; Yo: the other's; s: 1 his right hand, -1 his left; Q: the couple (its middle, its joined hands)
  const HOLD={
    side:(Me,Yo,s)=>madd(Me.sh[s>0?0:1],UP,-(Me.B.ua+Me.B.fa)*.93,Me.f,3.5,Me.r,s*3.4),
    hip:(Me,Yo,s)=>madd(Me.P,Me.u,8,Me.r,s*16.5,Me.f,1.5),
    skirt:(Me,Yo,s)=>madd(Me.P,UP,-17,Me.r,s*25,Me.f,5),
    waist:(Me,Yo,s)=>madd(Me.P,Me.u,21,Me.f,12.5,Me.r,s*2),          // across his own waist: a bow
    behind:(Me,Yo,s)=>madd(Me.P,Me.u,11,Me.f,-12,Me.r,s*4),
    back:(Me,Yo)=>madd(Yo.C,Yo.u,-17,Yo.fs,-9.5,Yo.rs,-5.5),         // her shoulder blade
    small:(Me,Yo)=>madd(Yo.P,Yo.u,17,Yo.f,-10.5,Yo.r,-3),            // the small of her back
    arm:(Me,Yo)=>madd(Yo.C,Yo.u,-9,Yo.rs,15.5,Yo.fs,3),              // his upper arm
    neck:(Me,Yo)=>madd(Yo.C,Yo.u,5,Yo.fs,-5,Yo.rs,4),
    hers:(Me,Yo,s)=>madd(Yo.P,Yo.u,11,Yo.r,s*11.5,Yo.f,3),           // her waist, on his own right or left: he is behind her
    over:(Me,Yo,s)=>madd(Me.P,Me.u,13,Me.r,s*13.5,Me.f,5),           // on his hand there
    join:(Me,Yo,s,Q)=>Q.join,join2:(Me,Yo,s,Q)=>Q.join2,
    // so far before him, out to that hand's side and up, from the top of his chest
    own:(Me,Yo,s,Q,k)=>madd(Me.C,Me.fs,k[2],Me.rs,s*k[3],Me.u,k[4]),
    room:(Me,Yo,s,Q,k)=>[Q.x+k[2]*Q.c-k[3]*Q.s,k[4],Q.z+k[2]*Q.s+k[3]*Q.c]};
  const LOOK={you:(Me,Yo)=>Yo.head,feet:(Me,Yo)=>madd([Me.P[0],0,Me.P[2]],Me.f,20),dagger:(Me,Yo)=>madd(Yo.P,Yo.r,11,UP,-24,Yo.f,2),whip:(Me,Yo)=>madd(Yo.P,Yo.r,15,UP,-3,Yo.f,2),hands:(Me,Yo,Q)=>Q.join,
    ahead:Me=>madd(Me.head,Me.f,90),low:Me=>madd(Me.head,Me.f,60,UP,-34),up:Me=>madd(Me.head,Me.f,50,UP,46),right:Me=>madd(Me.head,Me.f,40,Me.r,60),left:Me=>madd(Me.head,Me.f,40,Me.r,-60),mouth:(Me,Yo)=>madd(Yo.head,UP,-5)};

  // ---------- the two of them at a beat ----------
  function trunk(D,r,b){const me=D[r],B=me.body,h=home(D,r,b),[drop,lean,side,th,ts]=at(me.hip,b),rise=at(me.rise,b)[0],[amp,late]=at(me.bounce,b),sw=at(me.sway,b)[0],f=[Math.cos(h[2]),0,Math.sin(h[2])],rt=[-f[2],0,f[0]],k=1.02*B.sz,L=B.th+B.sh,h0=3*k+B.heel;
    const E=[0,1].map(i=>foot(D,r,i,b,rise,h)),wR=E[0].w,wL=E[1].w,over=(wR-wL)/Math.max(.25,wR+wL)*3.2*sw*B.sz,P=[h[0]+rt[0]*over,0,h[1]+rt[2]*over],bn=amp*(.5+.5*Math.cos(TAU*(b-late)));
    // as high as he means to stand, and never higher than the legs that bear him let him
    const bear=E.filter(e=>e.w>.05),stand=Math.min(...(bear.length?bear:E).map(e=>e.y))+L*.985;let y=stand-drop-bn;E.forEach((e,i)=>{const s=i?-1:1,q=(P[0]+rt[0]*s*LAT*k-e.x)**2+(P[2]+rt[2]*s*LAT*k-e.z)**2,top=e.y+1+Math.sqrt(Math.max(L*L*.12,(L*.992)**2-q));if(top<y)y=lerp(y,top,Math.min(1,e.w*1.6));});P[1]=y;
    const u=nrm(madd(UP,f,Math.tan(clamp(lean,-1.42,1.42)),rt,Math.tan(clamp(side,-1.2,1.2)))),C=madd(P,u,B.torso),fs=madd([0,0,0],f,Math.cos(ts),rt,-Math.sin(ts)),rs=madd([0,0,0],rt,Math.cos(ts),f,Math.sin(ts)),head=madd(C,u,B.neck);
    return{B,P,C,u,f,r:rt,fs,rs,head,th,ts,yaw:h[2],feet:E,sh:[1,-1].map(s=>madd(C,u,-4.2*B.sz,rs,s*12.4*B.sz)),lean,side,h0};}
  function hands(Me,Yo,Q,K,b){return['R','L'].map((h,i)=>{const s=i?-1:1,[A,B,u]=pair(K[h],b),put=k=>HOLD[k[1]](Me,Yo,s,Q,k);let p=put(A);if(u>0){p=mix(p,put(B),u);if(A[1]!==B[1]&&A[1]!=='own')p=madd(p,Me.fs,4*Math.sin(Math.PI*u));}
    const S0=Me.sh[i],d=sub(p,S0),l=len(d),m=(Me.B.ua+Me.B.fa)*.985;return l>m?madd(S0,d,m/l):p;});}
  // b: the beat; from: where in the room the couple is to begin, if not where the dance has it. Each of the two: P his hips, C the top of his chest, f the way he
  // faces, H his hands (right, left), A his ankles, toe the way each foot points, K the way his knees go, head, look where he looks, th and ts the turn of his hips and
  // his shoulders, on what his hands are closed on (the other's hand, or nothing)
  function danceAt(D,b){const[x,z,a]=middle(D,b),Q={x,z,a,c:Math.cos(a),s:Math.sin(a)},spot=K=>{const[al,ac,h]=at(K,b);return[x+al*Q.c-ac*Q.s,h,z+al*Q.s+ac*Q.c];};Q.join=spot(D.join);Q.join2=spot(D.join2);const T={m:trunk(D,'m',b),w:trunk(D,'w',b)},out={b,mid:[x,0,z],turn:a,join:Q.join};
    for(const r of['m','w']){const Me=T[r],Yo=T[r==='m'?'w':'m'],K=D[r],H=hands(Me,Yo,Q,K,b),[A,B,u]=pair(K.look,b),lk=mix((LOOK[A[1]]||LOOK.ahead)(Me,Yo,Q),(LOOK[B[1]]||LOOK.ahead)(Me,Yo,Q),u),held=['R','L'].map(h=>{const[p,q,v]=pair(K[h],b);return/^join/.test(v<.5?p[1]:q[1]);});
      out[r]={P:Me.P,C:Me.C,u:Me.u,f:Me.f,r:Me.r,head:Me.head,yaw:Me.yaw,H,A:Me.feet.map(e=>[e.x,e.y,e.z]),toe:Me.feet.map(e=>[Math.cos(e.a)*Math.cos(e.f),-Math.sin(e.f),Math.sin(e.a)*Math.cos(e.f)]),K:Me.feet.map((e,i)=>nrm(madd([Math.cos(e.a),0,Math.sin(e.a)],Me.r,(i?-1:1)*.10))),look:lk,th:Me.th,ts:Me.ts,held,sh:Me.sh,weight:Me.feet.map(e=>e.w),B:Me.B};}
    return out;}
  // the rest of a body's joints (for the side-on picture and for the crowd): his hips' and shoulders' ends, his elbows and knees
  function joints(q){const B=q.B,k=B.sz,hip=[1,-1].map(s=>madd(q.P,q.u,-1.2,q.r,s*5.4*k)),K=[0,1].map(i=>bend(hip[i],q.A[i],B.th,B.sh,q.K[i])[0]),E=[0,1].map(i=>{const s=i?-1:1,d=nrm(sub(q.H[i],q.sh[i])),hi=Math.max(0,d[1]),fw=dot(d,q.f),pole=q.pole&&q.pole[i]||nrm(madd([0,0,0],UP,-.9+.5*hi,q.r,s*(.55+.5*hi),q.f,-.25-.35*Math.max(0,fw)*0));return bend(q.sh[i],q.H[i],B.ua,B.fa,pole)[0];});return{hip,K,E};}

  return{UP,add,sub,dot,cross,len,nrm,mix,madd,bend,clickMap,timeOf,beatOf,bodyOf,HOUSE,danceNew,danceAt,joints,home,middle,at,pair,HOLD,LOOK};})();

// ---------- the steps ----------
// (Times are beats from the move's start. A step on the last beat of a move is the next move's first.)
const DANCE_STEPS={
  // ===== the waltz: a slow one, proper, in three =====
  // he bows, she curtsies, and they take hold of each other
  honours:{beats:6,join:[[0,0,-30,86],[3.6,0,-38,100],[5.6,0,-41,112]],
    m:{at:[[0,-42,0,0],[3.4,-42,0,0],[5.5,-15,-4,0]],hip:[[0,1,0,0,0,0],[.5,1,.05,0,0,0],[1.7,3,.66,0,0,0],[2.5,3,.66,0,0,0],[3.6,1,.02,0,0,0],[5.6,3,-.03,0,0,0]],
      R:[[0,'side'],[1.2,'waist'],[2.7,'waist'],[4.2,'own',26,8,-10],[5.5,'back']],L:[[0,'side'],[1.2,'behind'],[2.7,'behind'],[4.4,'join']],look:[[0,'you'],[1.0,'low'],[2.6,'low'],[3.4,'you']],feet:[[1,'L',{a:-4}],[4,'L',{how:'heel'}],[5,'R',{how:'ball'}]]},
    w:{at:[[0,42,0,0],[3.4,42,0,0],[5.5,15,4,0]],hip:[[0,1,0,0,0,0],[.5,1,0,0,0,0],[1.8,21,.12,0,0,0],[2.4,21,.12,0,0,0],[3.6,1,0,0,0,0],[5.6,3,-.05,0,0,0]],
      R:[[0,'skirt'],[3.0,'skirt'],[4.4,'join']],L:[[0,'skirt'],[3.0,'skirt'],[5.4,'arm']],look:[[0,'you'],[1.2,'low'],[2.3,'low'],[3.2,'you']],feet:[[.6,'R',{a:-17,l:-7,how:'ball',mid:0}],[3.0,'R',{a:0}],[4,'R',{how:'ball'}],[5,'L',{how:'ball'}]]}},
  // two bars: forward, to the side, close; back, to the side, close; a quarter turn to the left in each
  box:{beats:6,go:[[0,0,0,0],[1,20,2,-.30],[2,24,20,-1.15],[2.8,24,22,-1.571],[4,24-2,22+20,-1.571-.30],[5,24-22,22+24,-1.571-1.15],[6,24-22,22+24,-3.1416]],
    m:{at:[[0,-15,-4,0]],hip:[[0,3.5,-.02,0,0,0],[.45,4.6,.02,0,0,.06],[1.35,1.7,-.03,.05,0,0],[2.2,0,-.03,.03,0,0],[3,3.5,-.02,0,0,0],[3.45,4.6,-.05,0,0,-.06],[4.35,1.7,-.03,-.05,0,0],[5.2,0,-.03,-.03,0,0],[6,3.5,-.02,0,0,0]],rise:[[0,0],[.7,0],[1.6,.30],[2.35,.46],[2.95,0],[3.7,0],[4.6,.30],[5.35,.46],[5.95,0]],
      feet:[[0,'L',{how:'heel'}],[1,'R',{how:'ball'}],[2,'L',{how:'ball'}],[3,'R',{how:'ball'}],[4,'L',{how:'ball'}],[5,'R',{how:'ball'}]],look:[[0,'you']]},
    w:{at:[[0,15,4,0]],hip:[[0,3.5,-.05,0,0,0],[.45,4.6,-.08,0,0,.06],[1.35,1.7,-.07,-.05,0,0],[2.2,0,-.07,-.03,0,0],[3,3.5,-.05,0,0,0],[3.45,4.6,-.02,0,0,-.06],[4.35,1.7,-.07,.05,0,0],[5.2,0,-.07,.03,0,0],[6,3.5,-.05,0,0,0]],rise:[[0,0],[.7,0],[1.6,.22],[2.35,.34],[2.95,0],[3.7,0],[4.6,.22],[5.35,.34],[5.95,0]],
      feet:[[0,'R',{how:'ball'}],[1,'L',{how:'ball'}],[2,'R',{how:'ball'}],[3,'L',{how:'heel'}],[4,'R',{how:'ball'}],[5,'L',{how:'ball'}]],look:[[0,'you']]}},
  // two bars of turning to the right down the room, half a turn a bar
  natural:{beats:6,go:[[0,0,0,0],[1,13,-4,.55],[2,21,-6,2.1],[2.9,24,-4,3.1416],[4,33,2,3.7],[5,43,4,5.2],[5.9,46,0,6.2832],[6,46,0,6.2832]],
    m:{at:[[0,-15,-4,0]],hip:[[0,3.5,-.02,0,0,0],[.45,4.6,.02,0,0,-.08],[1.35,1.7,-.03,-.06,0,0],[2.2,0,-.03,-.04,0,0],[3,3.5,-.02,0,0,0],[3.45,4.6,-.05,0,0,.08],[4.35,1.7,-.03,.06,0,0],[5.2,0,-.03,.04,0,0],[6,3.5,-.02,0,0,0]],rise:[[0,0],[.7,0],[1.6,.32],[2.35,.48],[2.95,0],[3.7,0],[4.6,.32],[5.35,.48],[5.95,0]],
      feet:[[0,'L',{how:'heel'}],[1,'R',{how:'ball'}],[2,'L',{how:'ball'}],[3,'R',{how:'ball'}],[4,'L',{how:'ball'}],[5,'R',{how:'ball'}]]},
    w:{at:[[0,15,4,0]],hip:[[0,3.5,-.06,0,0,0],[.45,4.6,-.08,0,0,-.08],[1.35,1.7,-.09,.06,0,0],[2.2,0,-.09,.04,0,0],[3,3.5,-.06,0,0,0],[3.45,4.6,-.04,0,0,.08],[4.35,1.7,-.09,-.06,0,0],[5.2,0,-.09,-.04,0,0],[6,3.5,-.06,0,0,0]],rise:[[0,0],[.7,0],[1.6,.24],[2.35,.36],[2.95,0],[3.7,0],[4.6,.24],[5.35,.36],[5.95,0]],
      feet:[[0,'R',{how:'ball'}],[1,'L',{how:'ball'}],[2,'R',{how:'ball'}],[3,'L',{how:'heel'}],[4,'R',{how:'ball'}],[5,'L',{how:'ball'}]]}},
  // side by side down the room, their joined hands before them, and round to face each other again
  promenade:{beats:6,go:[[0,0,0,0],[1,-6,-14,0],[2,-8,-32,0],[3,-8,-50,0],[4,-6,-66,0],[5,-3,-74,0],[6,0,-76,0]],join:[[0,0,-41,112],[1,2,-44,108],[4,2,-44,108],[5.4,0,-41,112]],
    m:{at:[[0,-15,-4,0],[1.2,-15,-2,-1.02],[4.2,-15,-2,-1.02],[5.6,-15,-4,0]],hip:[[0,3.5,-.02,0,0,0],[1,1.7,-.02,0,0,.12],[2,0.6,-.02,0,0,.12],[3,3.5,0,0,0,.12],[4,1.2,-.02,0,0,.12],[5,0.6,-.02,0,0,0],[6,3.5,-.02,0,0,0]],rise:[[0,0],[1.6,.22],[2.35,.30],[2.95,0],[4.6,.26],[5.35,.42],[5.95,0]],
      feet:[[0,'L',{how:'heel'}],[1,'R',{how:'heel'}],[2,'L',{how:'ball'}],[3,'R',{how:'heel'}],[4,'L',{how:'ball'}],[5,'R',{how:'ball'}]],look:[[0,'you'],[.9,'you'],[1.5,'ahead'],[3.6,'ahead'],[4.4,'you']]},
    w:{at:[[0,15,4,0],[1.2,15,-2,1.02],[4.2,15,-2,1.02],[5.6,15,4,0]],hip:[[0,3.5,-.05,0,0,0],[1,1.7,-.05,0,0,-.12],[2,0.6,-.05,0,0,-.12],[3,3.5,-.03,0,0,-.12],[4,1.2,-.05,0,0,-.12],[5,0.6,-.06,0,0,0],[6,3.5,-.05,0,0,0]],rise:[[0,0],[1.6,.18],[2.35,.24],[2.95,0],[4.6,.2],[5.35,.32],[5.95,0]],
      feet:[[0,'R',{how:'heel'}],[1,'L',{how:'heel'}],[2,'R',{how:'ball'}],[3,'L',{how:'heel'}],[4,'R',{how:'ball'}],[5,'L',{how:'ball'}]],look:[[0,'you'],[.9,'you'],[1.5,'ahead'],[3.6,'ahead'],[4.4,'you']]}},
  // two bars in place: to his left and rise, to his right and rise
  sway:{beats:6,go:[[0,0,0,0],[.9,1,-17,-.10],[2.3,0,-19,-.10],[3.9,1,15,.12],[5.3,0,17,.12],[6,0,14,0]],
    m:{at:[[0,-15,-4,0]],hip:[[0,3.5,-.02,0,0,0],[1,1.7,-.02,-.07,0,-.05],[2,0,-.02,-.09,0,-.08],[3,3.5,-.02,0,0,0],[4,1.7,-.02,.07,0,.05],[5,0,-.02,.09,0,.08],[6,3.5,-.02,0,0,0]],rise:[[0,0],[1.4,.24],[2.35,.34],[2.95,0],[4.4,.24],[5.35,.34],[5.95,0]],
      feet:[[0,'L',{how:'ball',l:-6}],[1,'R',{how:'ball',a:-4}],[2,'L',{how:'ball'}],[3,'R',{how:'ball',l:6}],[4,'L',{how:'ball',a:-4}],[5,'R',{how:'ball'}]],look:[[0,'you']]},
    w:{at:[[0,15,4,0]],hip:[[0,3.5,-.05,0,0,0],[1,1.7,-.06,.07,0,-.05],[2,0,-.07,.10,0,-.08],[3,3.5,-.05,0,0,0],[4,1.7,-.06,-.07,0,.05],[5,0,-.07,-.10,0,.08],[6,3.5,-.05,0,0,0]],rise:[[0,0],[1.4,.2],[2.35,.28],[2.95,0],[4.4,.2],[5.35,.28],[5.95,0]],
      feet:[[0,'R',{how:'ball',l:6}],[1,'L',{how:'ball',a:-4}],[2,'R',{how:'ball'}],[3,'L',{how:'ball',l:-6}],[4,'R',{how:'ball',a:-4}],[5,'L',{how:'ball'}]],look:[[0,'you']]}},
  // she turns once under his hand, and they stand as they began, a step apart and a quarter of the way round
  under:{beats:6,go:[[0,0,0,0],[1,-1,4,.2],[3,-2,10,1.0],[5,0,14,1.571],[6,0,14,1.571]],join:[[0,0,-41,112],[.8,0,-24,150],[1.4,6,-6,166],[3.2,6,-6,166],[4.2,0,-14,120],[5.4,0,-10,98]],
    m:{at:[[0,-15,-4,0],[1.6,-24,-2,0],[4,-28,0,0],[6,-30,0,0]],hip:[[0,3.5,-.02,0,0,0],[1.4,1.2,0,0,0,.22],[3.2,0.6,0,0,0,.22],[4.2,1.2,.05,0,0,0],[5.2,0.6,.10,0,0,0],[6,0.6,.02,0,0,0]],rise:[[0,0],[1.6,.14],[2.8,.1],[3.4,0]],R:[[0,'back'],[.9,'own',20,14,-20],[4.4,'side'],[5.4,'behind']],L:[[0,'join']],feet:[[0,'L',{how:'flat'}],[1,'R',{how:'ball'}],[2,'L',{how:'ball'}],[3,'R',{how:'flat'}],[4,'L',{how:'flat'}]],look:[[0,'you']]},
    w:{at:[[0,15,4,0],[.8,18,2,.4],[1.6,20,0,2.0],[2.6,20,0,4.4],[3.5,24,0,6.0],[4.2,28,0,6.2832],[6,30,0,6.2832]],hip:[[0,3.5,-.05,0,0,0],[1.4,0.6,0,0,0,0],[3.2,0,0,0,0,0],[4.2,2.3,0,0,0,0],[5.0,7,.10,0,0,0],[6,1.2,0,0,0,0]],rise:[[0,0],[.9,.3],[3.2,.36],[3.9,0]],R:[[0,'join']],L:[[0,'arm'],[.8,'own',16,16,-22],[3.6,'own',10,18,-34],[4.6,'skirt']],
      feet:[[0,'R',{how:'ball'}],[1,'L',{how:'ball'}],[2,'R',{how:'ball'}],[2.6,'L',{how:'ball'}],[3.2,'R',{how:'ball'}],[4,'L',{how:'flat'}]],look:[[0,'you'],[1.2,'you'],[1.8,'ahead'],[2.9,'ahead'],[3.4,'you']]}},

  // ===== the groove: the desert's, in four, low and close =====
  // apart, each finding it: the knees first, then the shoulders
  bounce:{beats:8,bounce:[6.5,0],
    m:{at:[[0,-36,0,0],[1,-36,9,0],[2,-36,0,0],[3,-36,-9,0],[4,-36,0,0],[5,-34,9,0],[6,-34,0,0],[7,-34,-9,0],[8,-32,0,0]],hip:[[0,7,.06,0,0,0],[1,8,.08,.09,-.10,.22],[2,7,.08,0,0,0],[3,8,.08,-.09,.10,-.22],[4,7,.08,0,0,0],[5,9,.09,.11,-.12,.28],[6,7,.09,0,0,0],[7,9,.09,-.11,.12,-.28],[8,7,.08,0,0,0]],
      R:[[0,'own',12,13,-36],[1,'own',18,16,-20],[2,'own',12,13,-32],[3,'own',15,12,-26],[4,'own',12,13,-34],[5,'own',19,17,-18],[6,'own',12,13,-32],[7,'own',16,12,-24],[8,'own',14,12,-28]],L:[[0,'own',12,13,-36],[1,'own',15,12,-26],[2,'own',12,13,-32],[3,'own',18,16,-20],[4,'own',12,13,-34],[5,'own',16,12,-24],[6,'own',12,13,-32],[7,'own',19,17,-18],[8,'own',14,12,-28]],
      feet:[[0,'R',{l:5}],[1,'L',{how:'tap',l:3}],[2,'L',{l:-5}],[3,'R',{how:'tap',l:-3}],[4,'R',{l:5}],[5,'L',{how:'tap',l:3}],[6,'L',{l:-5}],[7,'R',{how:'tap',l:-3}]],look:[[0,'you']]},
    w:{at:[[0,36,0,0],[1,36,9,0],[2,36,0,0],[3,36,-9,0],[4,36,0,0],[5,34,9,0],[6,34,0,0],[7,34,-9,0],[8,32,0,0]],hip:[[0,7,.03,0,0,0],[1,8,.02,-.12,.16,-.22],[2,7,.02,0,0,0],[3,8,.02,.12,-.16,.22],[4,7,.02,0,0,0],[5,9,.02,-.14,.18,-.28],[6,7,.02,0,0,0],[7,9,.02,.14,-.18,.28],[8,7,.02,0,0,0]],
      R:[[0,'hip'],[3.4,'hip'],[4.6,'own',10,18,-8],[6,'own',8,20,4],[8,'own',14,12,-28]],L:[[0,'own',8,16,-34],[1,'own',10,18,-22],[3,'own',8,15,-34],[5,'own',10,18,-20],[8,'own',14,12,-28]],
      feet:[[0,'L',{l:-5}],[1,'R',{how:'tap',l:-3}],[2,'R',{l:5}],[3,'L',{how:'tap',l:3}],[4,'L',{l:-5}],[5,'R',{how:'tap',l:-3}],[6,'R',{l:5}],[7,'L',{how:'tap',l:3}]],look:[[0,'you']]}},
  // hand in hand: in to each other and out again
  rock:{beats:8,bounce:[6,0],join:[[0,0,-15,96],[.8,0,-15,98],[2,0,-19,92],[3,0,-15,98],[4,0,-15,100],[6,0,-22,96],[8,0,-16,102]],join2:[[0,0,15,96],[.8,0,15,98],[2,0,19,92],[3,0,15,98],[4,0,15,100],[6,0,22,96],[8,0,16,102]],
    m:{at:[[0,-32,0,0],[1,-19,0,0],[2,-36,0,0],[3,-30,0,0],[4,-19,0,.12],[5,-19,0,-.12],[6,-37,0,0],[7,-30,0,0],[8,-30,0,0]],hip:[[0,8,.06,0,0,0],[1,11,.10,.06,-.14,.10],[2,7,-.05,0,.10,0],[3,8,.05,0,0,0],[4,12,.10,.10,-.16,.12],[5,12,.10,-.10,.16,-.12],[6,7,-.07,0,0,0],[7,8,.05,0,0,0],[8,8,.05,0,0,0]],
      R:[[0,'own',14,12,-28],[.8,'join2']],L:[[0,'own',14,12,-28],[.8,'join']],feet:[[0,'L',{how:'heel'}],[1,'R'],[2,'L',{how:'ball'}],[3,'R'],[4,'L',{how:'heel'}],[5,'R'],[6,'L',{how:'ball'}],[7,'R']],look:[[0,'you']]},
    w:{at:[[0,32,0,0],[1,19,0,0],[2,36,0,0],[3,30,0,0],[4,19,0,.12],[5,19,0,-.12],[6,37,0,0],[7,30,0,0],[8,30,0,0]],hip:[[0,8,.02,0,0,0],[1,11,.03,-.10,.20,-.10],[2,7,-.09,0,-.10,0],[3,8,.02,0,0,0],[4,12,.03,-.14,.22,-.12],[5,12,.03,.14,-.22,.12],[6,7,-.12,0,0,0],[7,8,.02,0,0,0],[8,8,.02,0,0,0]],
      R:[[0,'own',14,12,-28],[.8,'join']],L:[[0,'own',14,12,-28],[.8,'join2']],feet:[[0,'R',{how:'ball'}],[1,'L'],[2,'R',{how:'ball'}],[3,'L'],[4,'R',{how:'ball'}],[5,'L'],[6,'R',{how:'ball'}],[7,'L']],look:[[0,'you']]}},
  // round each other, half way about, an arm's length off and a palm between them
  prowl:{beats:8,bounce:[4.5,0],go:[[0,0,0,0],[2,0,0,.72],[4,0,0,1.55],[6,0,0,2.4],[8,0,0,3.1416]],join:[[0,0,-16,102],[1.2,0,0,112],[6.8,0,0,114],[8,0,-8,104]],
    m:{at:[[0,-30,0,0],[1.4,-31,0,.95],[6.6,-31,0,.95],[8,-26,0,0]],hip:[[0,8,.05,0,0,0],[1,11,.12,.05,-.10,.35],[2,11,.12,-.04,.10,.30],[3,11,.12,.05,-.10,.35],[4,11,.12,-.04,.10,.30],[5,11,.12,.05,-.10,.35],[6,11,.12,-.04,.10,.30],[7,10,.08,.04,0,.15],[8,8,.04,0,0,0]],
      R:[[0,'join2'],[1,'own',8,15,-34],[7,'own',10,14,-34],[8,'own',14,12,-28]],L:[[0,'join'],[8,'join']],feet:[[0,'L',{how:'heel'}],[1,'R',{how:'heel'}],[2,'L',{how:'heel'}],[3,'R',{how:'heel'}],[4,'L',{how:'heel'}],[5,'R',{how:'heel'}],[6,'L',{how:'heel'}],[7,'R']],look:[[0,'you']]},
    w:{at:[[0,30,0,0],[1.4,31,0,.95],[6.6,31,0,.95],[8,26,0,0]],hip:[[0,8,.02,0,0,0],[1,10,.05,-.08,.16,.30],[2,10,.05,.08,-.16,.34],[3,10,.05,-.08,.16,.30],[4,10,.05,.08,-.16,.34],[5,10,.05,-.08,.16,.30],[6,10,.05,.08,-.16,.34],[7,9,.02,-.05,0,.15],[8,8,.01,0,0,0]],
      R:[[0,'join'],[1.2,'hip'],[6.8,'hip'],[8,'join']],L:[[0,'join2'],[1,'join'],[7,'join'],[8,'own',14,12,-28]],feet:[[0,'R',{how:'ball'}],[1,'L',{how:'ball'}],[2,'R',{how:'ball'}],[3,'L',{how:'ball'}],[4,'R',{how:'ball'}],[5,'L',{how:'ball'}],[6,'R',{how:'ball'}],[7,'L']],look:[[0,'you']]}},
  // close, hardly moving: his eyes go down to the knife on her thigh, hers to the blade at his belt, and they meet again
  glance:{beats:8,bounce:[3,0],join:[[0,0,-8,104],[1,0,-20,96],[4,0,-22,92],[8,0,-20,98]],
    m:{at:[[0,-26,0,0],[1,-19,2,0],[2,-19,6,0],[4,-18,-6,0],[6,-18,5,0],[8,-19,0,0]],hip:[[0,8,.04,0,0,0],[1,10,.04,.05,-.08,0],[2,12,.05,.09,-.12,.10],[3,12,.02,.02,0,0],[4,12,.05,-.09,.12,-.10],[5,12,.02,-.02,0,0],[6,13,.05,.08,-.10,.08],[7,11,.0,.02,0,0],[8,9,.03,0,0,0]],
      R:[[0,'own',14,12,-28],[1.2,'small']],L:[[0,'join']],feet:[[0,'L'],[1,'R',{l:3}],[2.98,'L',{how:'ball',l:-3}],[4.98,'R',{how:'ball',l:3}],[7,'L',{how:'ball'}]],look:[[0,'you'],[1.2,'you'],[1.9,'dagger'],[3.5,'dagger'],[4.3,'you'],[8,'you']]},
    w:{at:[[0,26,0,0],[1,19,2,0],[2,19,6,0],[4,18,-6,0],[6,18,5,0],[8,19,0,0]],hip:[[0,8,.01,0,0,0],[1,10,-.02,-.06,.10,0],[2,12,.0,-.12,.18,-.10],[3,12,-.05,-.02,0,0],[4,12,.0,.12,-.18,.10],[5,12,-.05,.02,0,0],[6,13,.0,-.11,.16,-.08],[7,11,-.06,-.02,0,0],[8,9,-.02,0,0,0]],
      R:[[0,'join']],L:[[0,'own',14,12,-28],[1.2,'arm'],[5,'neck'],[7,'arm']],feet:[[0,'R'],[1,'L',{l:-3}],[2.98,'R',{how:'ball',l:3}],[4.98,'L',{how:'ball',l:-3}],[7,'R',{how:'ball'}]],look:[[0,'you'],[3.6,'you'],[4.3,'whip'],[5.9,'whip'],[6.8,'you'],[8,'you']]}},
  // she turns in to him, her back against his chest, and they go down together and up again
  roll:{beats:8,bounce:[3.5,0],join:[[0,0,-20,98],[.8,4,-26,122],[1.6,8,-10,112],[2.4,10,12,96]],
    m:{at:[[0,-19,0,0],[1.5,-14,0,0],[2,-14,6,0],[3,-14,-6,0],[4,-14,6,0],[5,-14,-6,0],[6,-14,5,0],[7,-14,-3,0],[8,-16,0,0]],hip:[[0,9,.03,0,0,0],[1.5,9,.05,0,0,0],[2,12,.09,.08,-.12,0],[3,17,.12,-.08,.12,0],[4,22,.16,.08,-.12,0],[5,20,.12,-.08,.12,0],[6,13,.05,.07,-.10,0],[7,9,.02,-.03,0,0],[8,8,.03,0,0,0]],
      R:[[0,'small'],[1.0,'own',20,14,-26],[1.9,'hers'],[7,'hers'],[8,'own',16,12,-26]],L:[[0,'join'],[1.7,'join'],[2.4,'hers'],[7,'hers'],[8,'join']],feet:[[0,'R'],[1,'L',{l:-4}],[2,'R',{l:5}],[2.98,'L',{l:-4,how:'ball'}],[6,'R',{l:4,how:'ball'}],[7,'L']],look:[[0,'you'],[2,'low'],[5,'low'],[7,'you']]},
    w:{at:[[0,19,0,0],[.7,20,-4,-1.2],[1.5,9,0,-2.9],[2,8,6,-3.1416],[3,8,-6,-3.1416],[4,8,6,-3.1416],[5,8,-6,-3.1416],[6,8,5,-3.1416],[7,9,-3,-3.1416],[8,11,0,-3.1416]],hip:[[0,9,-.02,0,0,0],[1.5,9,0,0,0,0],[2,12,.02,.10,-.16,0],[3,17,.03,-.10,.16,0],[4,22,.05,.10,-.16,0],[5,20,-.02,-.10,.16,0],[6,13,-.08,.09,-.14,0],[7,9,-.03,-.03,0,0],[8,8,0,0,0,0]],
      R:[[0,'join'],[1.5,'join'],[2.5,'over'],[4.5,'own',-2,14,18],[6.2,'own',-3,13,20],[8,'over']],L:[[0,'arm'],[.9,'own',12,12,-24],[2.2,'over'],[8,'over']],feet:[[0,'L',{how:'ball'}],[.75,'R',{how:'ball'}],[1.5,'L',{how:'ball',l:-3}],[2,'R',{l:4}],[2.98,'L',{l:-4,how:'ball'}],[6,'R',{l:4,how:'ball'}],[7,'L']],look:[[0,'you'],[.8,'ahead'],[3,'low'],[5.4,'left'],[7,'ahead']]}},
  // side by side, turned out to the room, to the left of both of them: stamp, and stamp, and the arms with it, everyone on the floor at once
  hits:{beats:8,bounce:[5,0],join:[[0,10,12,96],[1,0,-4,96]],
    m:{at:[[0,-16,0,0],[1,-27,0,-1.571],[2,-27,0,-1.571],[3,-27,-7,-1.571],[4,-27,-7,-1.571],[5,-27,0,-1.571],[6,-27,7,-1.571],[7,-27,0,-1.571],[8,-27,0,-1.2]],hip:[[0,8,.03,0,0,0],[1,14,.12,0,0,0],[2,9,.0,.08,-.12,.35],[3,15,.14,-.05,.10,-.30],[4,9,-.02,0,0,0],[5,14,.12,.07,-.12,.30],[6,16,.16,-.07,.12,-.35],[7,8,-.04,0,0,0],[8,9,.04,0,0,0]],
      R:[[0,'own',16,12,-26],[1,'own',16,-3,-10],[1.8,'own',16,-3,-12],[2,'own',10,40,2],[3,'own',22,6,-30],[4,'own',14,16,10],[4.8,'own',14,16,8],[5,'own',30,8,-14],[6,'own',12,18,-36],[7,'own',12,38,10],[8,'own',18,14,-20]],L:[[0,'join'],[.9,'own',16,-3,-14],[1.8,'own',16,-3,-14],[2,'own',14,10,-24],[3,'own',12,40,0],[4,'own',14,16,10],[4.8,'own',14,16,8],[5,'own',12,14,-34],[6,'own',30,8,-12],[7,'own',12,38,10],[8,'own',18,10,-24]],
      feet:[[0,'R'],[1,'L',{l:-4}],[2,'R',{l:7}],[3,'L',{a:6,l:-3}],[4,'R',{l:5}],[5,'L',{l:-5}],[6,'R',{a:7,l:3}],[7,'L',{l:-5}]],look:[[0,'you'],[1,'ahead'],[6.6,'ahead'],[7.6,'you']]},
    w:{at:[[0,11,0,-3.1416],[1,27,0,-4.712],[2,27,0,-4.712],[3,27,-7,-4.712],[4,27,-7,-4.712],[5,27,0,-4.712],[6,27,7,-4.712],[7,27,0,-4.712],[8,27,0,-4.3]],hip:[[0,8,0,0,0,0],[1,14,.08,0,0,0],[2,9,-.03,.10,-.16,.35],[3,15,.10,-.07,.14,-.30],[4,9,-.05,0,0,0],[5,14,.08,.09,-.16,.30],[6,16,.12,-.09,.16,-.35],[7,8,-.07,0,0,0],[8,9,.02,0,0,0]],
      R:[[0,'over'],[1,'own',15,-3,-10],[1.8,'own',15,-3,-12],[2,'own',10,39,2],[3,'own',21,6,-30],[4,'own',13,16,10],[4.8,'own',13,16,8],[5,'own',29,8,-14],[6,'own',12,18,-36],[7,'own',12,37,10],[8,'own',18,14,-20]],L:[[0,'over'],[.9,'own',15,-3,-14],[1.8,'own',15,-3,-14],[2,'own',14,10,-24],[3,'own',12,39,0],[4,'own',13,16,10],[4.8,'own',13,16,8],[5,'own',12,14,-34],[6,'own',29,8,-12],[7,'own',12,37,10],[8,'own',18,10,-24]],
      feet:[[0,'R'],[1,'L',{l:-4}],[2,'R',{l:6}],[3,'L',{a:6,l:-3}],[4,'R',{l:5}],[5,'L',{l:-5}],[6,'R',{a:7,l:3}],[7,'L',{l:-5}]],look:[[0,'ahead'],[6.6,'ahead'],[7.6,'you']]}},
  // he has her hand, and she goes round under it, twice, out and back
  twirl:{beats:8,bounce:[3.5,0],join:[[0,0,0,100],[.9,2,-8,138],[1.5,10,0,170],[5.2,10,0,170],[6.2,2,-10,128],[7.4,0,-22,106]],
    m:{at:[[0,-27,0,-1.2],[1,-24,0,-.15],[3,-24,-4,.05],[5,-22,0,0],[6.5,-20,0,0],[8,-17,-2,0]],hip:[[0,9,.04,0,0,0],[1,9,.02,0,0,.20],[2,6,-.02,0,0,.26],[4,6,-.02,0,0,.26],[5.4,8,.03,0,0,.12],[7,10,.06,0,0,0],[8,10,.05,0,0,0]],
      R:[[0,'own',18,14,-20],[1.2,'own',12,20,-28],[4.6,'own',20,16,-22],[6.4,'small'],[8,'small']],L:[[0,'own',18,10,-24],[.7,'join']],feet:[[0,'R'],[1,'L',{how:'ball'}],[2.98,'R',{how:'ball'}],[4.98,'L',{how:'heel'}],[6,'R'],[7,'L']],look:[[0,'you']]},
    w:{at:[[0,27,0,-4.3],[.8,25,-2,-3.7],[1.5,22,0,-2.4],[2,22,0,-1.1],[2.5,22,0,.3],[3,22,0,1.7],[3.5,22,0,3.05],[4,22,0,4.3],[4.6,22,0,5.6],[5.3,21,0,6.2832],[6.5,18,1,6.2832],[8,15,2,6.2832]],hip:[[0,9,.02,0,0,0],[1,6,.0,0,0,0],[1.6,2,.0,0,0,.10],[4.6,2,.0,0,0,.10],[5.4,8,.0,0,0,0],[7,10,.0,0,0,0],[8,9,-.03,0,0,0]],rise:[[0,0],[1.2,.22],[4.8,.22],[5.5,0]],
      R:[[0,'own',18,14,-20],[.7,'join']],L:[[0,'own',18,10,-24],[1.4,'own',14,6,-22],[4.6,'own',16,20,-14],[5.8,'own',18,14,-14],[7,'arm'],[8,'neck']],feet:[[0,'L'],[1,'R',{how:'ball'}],[1.5,'L',{how:'ball'}],[2,'R',{how:'ball'}],[2.5,'L',{how:'ball'}],[3,'R',{how:'ball'}],[3.5,'L',{how:'ball'}],[4,'R',{how:'ball'}],[4.5,'L',{how:'ball'}],[5,'R',{how:'ball'}],[6,'L'],[7,'R']],look:[[0,'you'],[1.2,'you'],[1.6,'ahead'],[4.6,'ahead'],[5.2,'you']]}},
  // and down: she lies back over his arm, on the last of it, and they stay there
  dip:{beats:8,join:[[0,0,-22,106],[2,4,-28,110],[3.98,20,-34,98],[8,20,-34,97]],
    m:{at:[[0,-17,-2,0],[1.6,-14,-2,0],[2.6,-12,-2,0],[3.98,2,-3,0],[8,2,-3,0]],hip:[[0,10,.05,0,0,0],[1.6,8,.02,0,0,0],[2.6,12,.14,0,0,0],[3.98,27,.52,0,0,.10],[5,28,.55,0,0,.10],[8,28,.54,0,0,.10]],sway:[[0,1],[2,1],[3.5,0]],bounce:[[0,3.5,0],[1.8,0,0]],
      R:[[0,'small'],[2,'back'],[8,'back']],L:[[0,'join']],feet:[[0,'R'],[1,'L',{how:'ball'}],[2,'R',{a:-6,l:2,mid:0}],[3.98,'L',{a:26,l:-5,mid:0,how:'heel',swing:.95}]],look:[[0,'you']]},
    w:{at:[[0,15,2,0],[1.6,14,2,0],[2.6,15,2,0],[3.98,25,3,0],[8,25,3,0]],hip:[[0,9,-.03,0,0,0],[1.6,8,-.04,0,0,0],[2.6,10,-.30,0,0,0],[3.98,25,-1.10,0,0,0],[5,26,-1.16,0,0,0],[8,26,-1.14,0,0,0]],sway:[[0,1],[2,1],[3.5,0]],bounce:[[0,3.5,0],[1.8,0,0]],
      R:[[0,'join']],L:[[0,'neck'],[8,'neck']],feet:[[0,'L'],[1,'R',{how:'ball'}],[2,'L',{l:-3,mid:0,a:2}],[3.98,'R',{how:'tap',a:34,l:7,mid:0,swing:1.1,lift:16}]],look:[[0,'you']]}},
  // ----- and after: he brings her up, and they step apart; he bows and his eyes stay on her, and she has a hand on her hip for it -----
  rise:{beats:4,join:[[0,20,-34,97],[1.6,2,-34,108],[3,0,-30,96],[4,0,-30,90]],
    m:{at:[[0,2,-3,0],[1.6,-13,-2,0],[2.4,-14,-2,0],[4,-36,0,0]],hip:[[0,28,.54,0,0,.10],[1.0,18,.25,0,0,.05],[1.8,4,-.02,0,0,0],[4,1,0,0,0,0]],sway:[[0,0],[2,1]],
      R:[[0,'back'],[2.0,'back'],[3.2,'side']],L:[[0,'join'],[2.8,'join'],[3.8,'side']],feet:[[1.7,'L',{a:3}],[2.9,'R'],[3.8,'L']],look:[[0,'you']]},
    w:{at:[[0,25,3,0],[1.6,14,2,0],[2.4,14,2,0],[4,36,0,0]],hip:[[0,26,-1.14,0,0,0],[.8,20,-.70,0,0,0],[1.7,6,-.06,0,0,0],[4,1,0,0,0,0]],sway:[[0,0],[2,1]],
      L:[[0,'neck'],[1.8,'neck'],[2.4,'arm'],[3.4,'side']],R:[[0,'join'],[2.8,'join'],[3.8,'hip']],feet:[[1.2,'R',{how:'ball'}],[2.2,'L',{how:'ball'}],[3,'R',{how:'ball'}],[3.9,'L',{how:'ball'}]],look:[[0,'you']]}},
  bow:{beats:4,
    m:{at:[[0,-36,0,0]],hip:[[0,1,0,0,0,0],[1.3,4,.62,.05,0,.22],[2.5,4,.62,.05,0,.22],[4,1,0,0,0,0]],R:[[0,'side'],[1.1,'waist'],[2.6,'waist'],[3.8,'side']],L:[[0,'side'],[1.1,'behind'],[2.7,'behind'],[3.9,'side']],
      feet:[[.9,'L',{a:-12,l:-3,how:'ball',mid:0}],[3.6,'L']],look:[[0,'you']]},
    w:{at:[[0,36,0,0]],hip:[[0,1,0,0,0,0],[1.6,4,.04,-.10,.14,.26],[3.2,4,.04,-.10,.14,.26],[4,2,0,-.04,.05,.10]],R:[[0,'hip']],L:[[0,'side'],[1.8,'skirt'],[3.8,'side']],feet:[[.7,'L',{l:-3,how:'ball'}]],look:[[0,'you']]}}};
// how the two dances go: 16 bars each. (the waltz's honours are its first two bars). CODA: what the couples do when the groove has stopped, two bars on
const CODA=['rise','bow'],WALTZ=['honours','box','natural','box','natural','promenade','sway','under'],GROOVE=['bounce','rock','prowl','glance','roll','hits','twirl','dip'];
// What each of the two tracks says, for the click: at 96 beats a minute 16 bars of three are 30 seconds and 16 bars of four are 40
const BEATS={waltz:DANCE.clickMap('waltz',3,16),turn:DANCE.clickMap('turn',4,4),groove:DANCE.clickMap('groove',4,16)};
// ===== DANCE END =====
