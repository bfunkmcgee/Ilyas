// ===== ENV BALLROOM =====
// The Hallowell ballroom (docs/briefs/ballroom.md), side-on, made of pictures (envx/art_ballroom.js; docs/art/ballroom has the model they are of): `pictured`, below. Until they are
// in, and where they cannot be had, it is the grey room this began as: every wall, step, door, pit and statue at its true size and in its true place, from BALL
// (sk_ballroom.js), and nothing of how it is to look. It is 3,400 units long, so none of it is in the still layer: what the camera sees of it is drawn each frame. The
// pictures that replace this keep these measures. Its states: the ball in full light, the red light (S.ball.lookK), the room emptied (look 'dim'), the floor broken where the
// warriors land (cracks), each statue whole or down to its foot (the props of type 'statue').
(()=>{const E=EnvLook,{pp,poly,line,lerp,clamp}=E;const q=pp,R=BALL;
const TONE={full:[150,146,138],dim:[84,84,96]};
// a grey of the room's: k how light, at the look that is up; w how warm
// (red: the light itself turns, so every tone of it does. The page hands its picture on in layers, so there is no laying a colour over the whole of it)
function g(k,w=0){const B=S.ball,d=B&&B.look==='dim',t=d?TONE.dim:TONE.full,r=B?B.lookK:0,c=[t[0]*k+w*18,t[1]*k+w*8,t[2]*k-w*14];if(r>0){const l=(c[0]+c[1]+c[2])/3;c[0]=lerp(c[0],l*1.18+14,r);c[1]=lerp(c[1],l*.20,r);c[2]=lerp(c[2],l*.27,r);}return`rgb(${c.map(v=>Math.round(clamp(v,0,255))).join(',')})`;}
const box=(c,x0,x1,h0,h1,d,col)=>{const a=q(x0,GB-h0,d),b=q(x1,GB-h1,d);c.fillStyle=col;c.fillRect(a.x,b.y,b.x-a.x,a.y-b.y);};
const flat=(c,x0,x1,d0,d1,h,col)=>poly(c,[q(x0,GB-h,d0),q(x1,GB-h,d0),q(x1,GB-h,d1),q(x0,GB-h,d1)],col);
const side=(c,x,d0,d1,h0,h1,col)=>poly(c,[q(x,GB-h0,d0),q(x,GB-h0,d1),q(x,GB-h1,d1),q(x,GB-h1,d0)],col);
function paint(c){c.fillStyle='#0b0a0d';c.fillRect(-1400,-1400,W+2600,GB+2800);}
function floor(c,x0,x1){const y=q(0,GB,-120).y;poly(c,[q(x0-60,GB,-140),q(x1+60,GB,-140),q(x1+60,GB,R.far),q(x0-60,GB,R.far)],g(.62,.25));
  // (a square is a metre: 86 units)
  c.strokeStyle=g(.50,.2);c.lineWidth=1.5;c.beginPath();for(let d=-86;d<=R.far;d+=86){const a=q(x0-60,GB,d),b=q(x1+60,GB,d);c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);}for(let x=Math.floor((x0-160)/86)*86;x<x1+90;x+=86){const a=q(x,GB,-140),b=q(x,GB,R.far);c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);}c.stroke();void y;}
function wall(c,x0,x1){const e=R.end,L=R.land,a=Math.max(x0,e.l),b=Math.min(x1,e.r),lw=R.stair.x-L.w/2,rw=R.stair.x+L.w/2;
  // the long wall, but for the arch over the landing
  if(b>a){for(const[u,v]of[[a,Math.min(b,lw)],[Math.max(a,rw),b]])if(v>u)box(c,u,v,0,R.tall,R.far,g(1));box(c,Math.max(a,lw),Math.min(b,rw),L.h+L.arch,R.tall,R.far,g(1));
    for(let k=Math.ceil((a-14-R.mid)/126),x;(x=R.mid+k*126)<=b+14;k++)if(x>a-14&&x<b+14&&(x<lw-8||x>rw+8)){box(c,x-9,x+9,0,R.tall-40,R.far-1,g(1.12));box(c,x-14,x+14,0,26,R.far-2,g(1.02));}
    box(c,a,b,R.tall-40,R.tall,R.far-2,g(1.2,.4));box(c,a,Math.min(b,lw),84,90,R.far-1.5,g(1.2,.4));box(c,Math.max(a,rw),b,84,90,R.far-1.5,g(1.2,.4));}
  // behind the arch: the landing's own walls and the grand door
  if(b>lw&&a<rw){box(c,lw,rw,L.h,L.h+L.arch,L.d1,g(.72));side(c,lw,R.far,L.d1,L.h,L.h+L.arch,g(.6));const D=R.grand,o=gateAt(S.t).open;box(c,R.stair.x-D.w/2-12,R.stair.x+D.w/2+12,L.h,L.h+D.h+14,L.d1-1,g(1.1,.5));box(c,R.stair.x-D.w/2,R.stair.x+D.w/2,L.h,L.h+D.h,L.d1-2,o>0?'#0a0908':g(.5,.6));if(o<1){const w=D.w/2*(1-o*.85);box(c,R.stair.x-D.w/2,R.stair.x-D.w/2+w,L.h,L.h+D.h,L.d1-3,g(.55,.7));box(c,R.stair.x+D.w/2-w,R.stair.x+D.w/2,L.h,L.h+D.h,L.d1-3,g(.55,.7));}}
  // the two ends: a lower wall nearer to us, a door in each
  for(const[u,v,k]of[[R.x0-80,e.l,'service'],[e.r,R.x1+80,'lobby']]){const m=Math.max(x0-20,u),n=Math.min(x1+20,v);if(n<=m)continue;if(k==='service')side(c,e.l,e.d,R.far,0,R.tall,g(.8));box(c,m,n,0,R.tall,e.d,g(.9));box(c,m,n,e.h,e.h+16,e.d-1,g(1.15,.4));
    const D=R.doors[k],B=S.ball&&S.ball.door,op=B&&(B.v===(k==='service'?1:2))?clamp((S.t-B.t)/.4,0,1):0;box(c,D.x-D.w/2-9,D.x+D.w/2+9,0,D.h+9,e.d-1,k==='lobby'?g(1.15,.5):g(.7));box(c,D.x-D.w/2,D.x+D.w/2,0,D.h,e.d-2,op?'#0b0a0c':k==='lobby'?g(.5,.7):g(.58));if(op<1)box(c,D.x-D.w/2,D.x-D.w/2+D.w*(1-op*.8),0,D.h,e.d-3,k==='lobby'?g(.55,.7):g(.62));}
  // (the ceiling: nothing of it but where it is)
  c.fillStyle='#0b0a0d';const t=q(0,GB-R.tall,R.far).y;c.fillRect(x0-200,t-1200,x1-x0+500,1200);}
function stair(c){const S0=R.stair,tr=(S0.top-S0.foot)/S0.n,L=R.land;flat(c,S0.x-L.w/2,S0.x+L.w/2,L.d0,L.d1,L.h,g(.7,.3));
  for(let k=S0.n;k>=1;k--){const w=S0.w/2+S0.flare*Math.pow(1-(k-1)/S0.n,2),d=S0.foot+(k-1)*tr;flat(c,S0.x-w,S0.x+w,d,d+tr,k*S0.rise,g(.86,.3));box(c,S0.x-w,S0.x+w,(k-1)*S0.rise,k*S0.rise,d,g(.66,.2));side(c,S0.x+w,d,S0.top,(k-1)*S0.rise,k*S0.rise,g(.5));}
  // the banisters, from the newels up
  for(const s of[-1,1]){const x0=S0.x+s*(S0.w/2+S0.flare-4),x1=S0.x+s*(S0.w/2-2),a=q(x0,GB-S0.rise-52,S0.foot+6),b=q(x1,GB-L.h-46,S0.top);line(c,[a,b],g(1.25,.5),5);for(let i=0;i<=8;i++){const u=i/8,x=lerp(x0,x1,u),d=lerp(S0.foot+6,S0.top,u),h=ballH(x-s*8,d);line(c,[q(x,GB-h,d),q(x,GB-lerp(S0.rise+52,L.h+46,u),d)],g(1.05,.3),2);}
    box(c,x0-7,x0+7,0,S0.rise+62,S0.foot-4,g(1.1,.4));const e0=S0.x+s*L.w/2,e1=S0.x+s*S0.w/2;line(c,[q(e0,GB-L.h-46,L.d0),q(e1,GB-L.h-46,L.d0)],g(1.25,.5),4);}}
// the pit beside the stair, its rail, and the lift that comes up out of it
function pit(c){const Q=R.pit,L=R.lift,B=S.ball,u=B?B.lift:0,h=lerp(-L.deep,L.up,u*u*(3-2*u));box(c,Q.x0,Q.x1,0,Q.h,Q.d0,g(.62));flat(c,Q.x0,Q.x1,Q.d0,Q.d1,Q.h,g(.72));if(u>.01)flat(c,L.x0,L.x1,Q.d0+6,Q.d1-6,Q.h,'#0d0c10');
  if(u>.01){c.save();c.beginPath();const a=q(L.x0,GB,Q.d0+6),b=q(L.x1,GB,Q.d0+6);c.rect(a.x-40,-900,b.x-a.x+120,a.y+900);c.clip();flat(c,L.x0+3,L.x1-3,Q.d0+8,Q.d1-8,h,g(.75,.4));
    // what stands on it: the drums, the decks, two stacks of speakers
    box(c,L.x0+8,L.x0+34,h,h+86,Q.d1-14,'#1c1a20');box(c,L.x1-34,L.x1-8,h,h+86,Q.d1-14,'#1c1a20');const o=L.x0-880;for(const[x,r,y]of[[980,13,30],[1006,16,20],[1030,12,32]]){const p=q(x+o,GB-h-y,352);c.fillStyle='#8a8478';c.beginPath();c.arc(p.x,p.y,r,0,Math.PI*2);c.fill();c.strokeStyle='#2a282c';c.lineWidth=2;c.stroke();}box(c,1066+o,1108+o,h+48,h+56,332,'#2a282e');box(c,1070+o,1104+o,h,h+48,333,'#1a191d');c.restore();}
  line(c,[q(Q.x0,GB-Q.rail,Q.d0),q(Q.x1,GB-Q.rail,Q.d0)],g(1.2,.5),4);for(let x=Q.x0;x<=Q.x1;x+=44)line(c,[q(x,GB,Q.d0),q(x,GB-Q.rail,Q.d0)],g(1,.3),2);}
// where the warriors came down
function cracks(c){const B=S.ball;if(!B)return;for(const k of B.cracks){const r=mulberry32(k.i*77+5),u=clamp((S.t-k.t)/.12,0,1),o=q(k.x,GB,k.d);c.strokeStyle='#0f0d10';c.lineWidth=2;for(let i=0;i<11;i++){let a=i/11*Math.PI*2+r()*.4,x=k.x,d=k.d;c.beginPath();c.moveTo(o.x,o.y);for(let j=0;j<4;j++){a+=(r()-.5)*.8;const l=(16+r()*20)*u;x+=Math.cos(a)*l;d+=Math.sin(a)*l;const p=q(x,GB,d);c.lineTo(p.x,p.y);}c.stroke();}flat(c,k.x-26*u,k.x+26*u,k.d-20*u,k.d+20*u,0,'rgba(15,13,16,.55)');}}
// what everyone left behind: masks, glasses, a fan (drawn when the room has been emptied)
function litter(c){const B=S.ball;if(!B||B.people!=='gone')return;const r=mulberry32(991);for(let i=0;i<54;i++){const x=lerp(R.end.l+50,R.end.r-40,r()),d=lerp(20,280,r()),p=q(x,GB,d),k=r();if(Math.abs(x-R.stair.x)<R.stair.w/2+40&&d>150)continue;c.fillStyle=k<.4?'#c9a24a':k<.7?'#b9c0cc':'#7a2f3a';c.beginPath();c.ellipse(p.x,p.y-1,k<.7?7:4,k<.7?3:2.4,r()*2,0,Math.PI*2);c.fill();}}
// ---------- the pictures ----------
// The room in full light is one picture in eight pieces (low: the floor and the walls to over a man's head; hi: from there up), without what moves: the rails, the pit's rail before the lift,
// each god whole (god) and broken (gone) with what each does to the floor under it (sh), the chandeliers, the lift, the broken floor, what was left lying. The red light and the emptied
// room are that same picture with a colour laid over it, and what burns lit again over that.
const FLAME=[];{const M=R.mid;for(let k=-3;k<=3;k++)if(k)FLAME.push([M+k*430,R.tall-196,150,120,.5]);for(const s of[-1,1]){FLAME.push([M+s*236,328,500,46,.42],[M+s*146,630,505,38,.34],[M+s*1158,150,366,48,.42],[M+s*1238,150,366,48,.42],[M+s*645,470,512,34,.24]);}FLAME.push([M+719,140,470,30,.34],[M+671,140,470,30,.34],[M+1590,232,204,60,.30],[M-695,186,462,46,.4],[M-640,154,462,30,.3],[M-750,154,462,30,.3]);}
let dot=null,cut=new Map();
function soft(){if(dot)return dot;dot=document.createElement('canvas');dot.width=dot.height=64;const g=dot.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,196,112,1)');r.addColorStop(.18,'rgba(255,160,78,.55)');r.addColorStop(.5,'rgba(255,128,56,.16)');r.addColorStop(1,'rgba(255,110,40,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return dot;}
// the colour the light of the moment lays over the full one, as three parts of 255
function wash(){const B=S.ball,r=B?B.lookK:0,d=B&&B.look==='dim'?1:0,D=[lerp(255,150,d),lerp(255,156,d),lerp(255,186,d)];return[D[0],D[1]*lerp(1,.34,r),D[2]*lerp(1,.34,r)].map(v=>Math.round(v/6)*6);}
const PLAIN=w=>w[0]>248&&w[1]>248&&w[2]>248;
// a piece that is drawn by itself, in that light (kept: a moment has one)
function tint(A,n,w){const im=A.im[n];if(!im||PLAIN(w))return im;const k=n+w.join();let q=cut.get(k);if(!q){if(cut.size>40)cut.clear();q=document.createElement('canvas');q.width=im.width;q.height=im.height;const g=q.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='multiply';g.fillStyle=`rgb(${w})`;g.fillRect(0,0,q.width,q.height);g.globalCompositeOperation='destination-in';g.drawImage(im,0,0);cut.set(k,q);}return q;}
const seen=(q,x0,x1)=>q&&q[0]<x1&&q[0]+q[2]>x0;
function lay(c,A,n,x0,x1,dx=0,dy=0){const q=A.D.at[n],im=A.im[n];if(!im||!seen(q,x0-dx,x1-dx))return;c.drawImage(im,q[0]+dx,q[1]+dy,q[2],q[3]);}
// a leaf of a door, from the picture it is shut in, swung on its edge
function leaf(c,A,x,h,w,H,d,op,side,x0,x1){const X=x+.2*d,Y=GB-h-H-.75*d;if(X>x1||X+w<x0)return;for(const n of['low0','low1','low2','low3','hi0','hi1','hi2','hi3']){const q=A.D.at[n],im=A.im[n],a=Math.max(X,q[0]),b=Math.min(X+w,q[0]+q[2]),e=Math.max(Y,q[1]),f=Math.min(Y+H,q[1]+q[3]);if(b-a<.5||f-e<.5)continue;const k=im.width/q[2],m=im.height/q[3],s=1-.86*op,ax=side>0?X+(a-X)*s:X+w-(X+w-a)*s;c.drawImage(im,(a-q[0])*k,(e-q[1])*m,(b-a)*k,(f-e)*m,ax,e,(b-a)*s,f-e);}}
// the hatch in the band's floor: two halves of its picture, each slid away under the boards on its own side; and what stands on the lift under it, seen through the hole as it comes up
const hole=(o=0)=>{const L=R.lift,h=R.pit.h,P=(x,d)=>[x+.2*d,GB-h-.75*d];return[P(L.x0+o,L.d0),P(L.x0+o,L.d1),P(L.x1-o,L.d1),P(L.x1-o,L.d0)];};
function hatch(c,A,u,x0,x1){const q=A.D.at.hatch,im=A.im.hatch,k=hatchAt(u);if(!im||k>=1||!seen(q,x0,x1))return;const L=R.lift,w=(L.x1-L.x0)/2,H=hole();for(const s of[0,1]){const dx=(s?1:-1)*w*k;c.save();c.beginPath();H.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();c.beginPath();const a=s?w:0;[[H[0][0]+a,H[0][1]+2],[H[1][0]+a,H[1][1]-2],[H[1][0]+a+w,H[1][1]-2],[H[0][0]+a+w,H[0][1]+2]].forEach((p,i)=>i?c.lineTo(p[0]+dx,p[1]):c.moveTo(p[0]+dx,p[1]));c.closePath();c.clip();c.drawImage(im,q[0]+dx,q[1],q[2],q[3]);c.restore();}}
function lift(c,A,n,x0,x1,w){const B=S.ball||{},u=B.lift||0,L=R.lift,q=A.D.at[n];if(u<=.01||!seen(q,x0,x1))return;const h=lerp(-L.deep,L.up,u*u*(3-2*u)),H=hole(),y=H[1][1],im=w?tint(A,n,w):A.im[n];if(!im)return;c.save();c.beginPath();[H[0],H[1],[H[1][0]-300,y],[H[1][0]-300,y-900],[H[2][0]+300,y-900],[H[2][0]+300,y],H[2],H[3]].forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();c.drawImage(im,q[0],q[1]+L.up-h,q[2],q[3]);c.restore();}
// before the players: the drums and the decks (kit), then the rail, the music stands, the harp and the shells (drawn among the people by depth: sk_ballui.js)
function band(n){const A=E.pic&&E.pic('ballroom');if(!A)return;const T=ctx.getTransform(),x0=-T.e/T.a-90,x1=(ctx.canvas.width-T.e)/T.a+30,w=wash();ctx.save();ctx.imageSmoothingQuality='medium';if(n==='kit')lift(ctx,A,'liftk',x0,x1,w);else{const q=A.D.at.pit,im=tint(A,'pit',w);if(im&&seen(q,x0,x1))ctx.drawImage(im,q[0],q[1],q[2],q[3]);}ctx.restore();}
function pictured(A,x0,x1){const c=ctx,B=S.ball||{},w=wash(),t=S.t,top=GB-1250,T=c.getTransform(),y0=-T.f/T.d-20,y1=(c.canvas.height-T.f)/T.d+20;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
  // (past the room's two ends there is nothing: a wide screen sees a little of it)
  if(x0<-1260||x1>2160){c.fillStyle='#0a0706';c.fillRect(x0-10,y0-10,x1-x0+20,y1-y0+20);}
  for(let i=0;i<4;i++){lay(c,A,'low'+i,x0,x1);lay(c,A,'hi'+i,x0,x1);}
  // over the picture's top the coffers go on up into the dark; under its foot the floor goes on toward us
  if(y0<top+1){for(let i=0;i<4;i++){const q=A.D.at['hi'+i],im=A.im['hi'+i];if(seen(q,x0,x1)){const h=150,k=im.height/q[3];for(let n=0,y=top;y>y0&&n<6;n++,y-=h)c.drawImage(im,0,0,im.width,h*k,q[0],y-h+.6,q[2],h+.6);}}const g=c.createLinearGradient(0,top,0,top-420);g.addColorStop(0,'rgba(8,7,9,0)');g.addColorStop(1,'rgba(8,7,9,1)');c.fillStyle=g;c.fillRect(x0,Math.min(y0,top-900),x1-x0,top-Math.min(y0,top-900));}
  const foot=GB+150;if(y1>foot-1)for(let i=0;i<4;i++){const q=A.D.at['low'+i],im=A.im['low'+i];if(!seen(q,x0,x1))continue;const h=140,k=im.height/q[3];c.save();c.translate(0,foot-.6);c.scale(1,-1);c.drawImage(im,0,im.height-h*k,im.width,h*k,q[0],-h,q[2],h);c.restore();}
  // what is broken and what stands: each does something to the floor
  for(const k of B.cracks||[]){const n='crack'+(k.x>R.mid?1:0),u=clamp((t-k.t)/.10,0,1);if(u>0){c.globalAlpha*=u;lay(c,A,n,x0,x1);c.globalAlpha=1;}}
  for(const P of S.props)if(P.type==='statue')lay(c,A,(P.broken?'gonesh':'godsh')+P.ix,x0,x1);
  // the doors
  const D=R.grand,gt=gateAt(t),go=gt.open;if(go>0){beyond(c,R.stair.x-D.w/2,R.stair.x+D.w/2,R.land.h,R.land.h+D.h,R.land.d1);for(const s of[1,-1])leaf(c,A,s>0?R.stair.x-D.w/2:R.stair.x,R.land.h,D.w/2,D.h,R.land.d1,go,s,x0,x1);
    // (the gold of the hall behind it)
    if(gt.lit>.5){const a=q(R.stair.x,GB-R.land.h-150,R.land.d1),z=150;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.62*gt.spill;c.drawImage(soft(),a.x-z,a.y-z*1.2,z*2,z*2.4);c.restore();}}
  for(const[k,v,n]of[['service',1,1],['lobby',2,2]]){const Q=R.doors[k],o=B.door&&B.door.v===v?clamp((t-B.door.t)/.4,0,1):0;if(v===1&&typeof THREED!=='undefined'&&THREED.sdoor){if(o>0&&A.im.pwayL){lay(c,A,'pwayL',x0,x1);c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=.9*o;lay(c,A,'pwayL',x0,x1);c.restore();}if(THREED.sdoor(c,o))continue;}if(o>0){const m=v===1?'pwayL':'pwayR';if(A.im[m])lay(c,A,m,x0,x1);else beyond(c,Q.x-Q.w/2,Q.x+Q.w/2,0,Q.h,Q.d+4,k==='service');for(let i=0;i<n;i++)leaf(c,A,Q.x-Q.w/2+i*Q.w/n,0,Q.w/n,Q.h,Q.d+4,o,i?-1:1,x0,x1);}}
  // the band's lift, up out of the pit, and the rail before it; then the rails of the stairs and the galleries
  hatch(c,A,B.lift||0,x0,x1);lift(c,A,'lift',x0,x1);for(let i=0;i<4;i++)lay(c,A,'rail'+i,x0,x1);
  {const Q=A.D.at.chand;for(let k=-3;k<=3;k++)if(k&&seen(Q,x0-k*430,x1-k*430))lay(c,A,'chand',x0,x1,k*430);}
  // the light that is up; and what burns, over it, each at its own flicker
  if(!PLAIN(w)){c.save();c.globalCompositeOperation='multiply';c.fillStyle=`rgb(${w})`;c.fillRect(x0-10,y0-10,x1-x0+20,y1-y0+20);c.restore();}
  const r=B.lookK||0,dim=B.look==='dim';c.save();c.globalCompositeOperation='lighter';const G=soft();FLAME.forEach(([x,h,d,z,k],i)=>{const X=x+.2*d,Y=GB-h-.75*d;if(X+z<x0||X-z>x1)return;const f=reduceMotion?1:.86+.09*Math.sin(t*6.1+i*2.3)+.05*Math.sin(t*11.3+i*5.1);c.globalAlpha=k*f*(dim?1.15:.22+.5*r)*(1-.35*r);c.drawImage(G,X-z,Y-z,z*2,z*2);});c.restore();
  // what everyone left behind, on the floor
  if(B.people==='gone'){const Q=A.D.at.litter,im=A.im.litter;if(im){const r=mulberry32(991),n=8,s=im.width/n;for(let i=0;i<46;i++){const x=lerp(R.end.l+50,R.end.r-40,r()),d=lerp(16,290,r()),k=Math.floor(r()*n),f=r()<.5?-1:1;if(Math.abs(x-R.stair.x)<R.stair.w/2+40&&d>150)continue;const p=q0(x,d);if(p.x<x0-40||p.x>x1+40)continue;c.save();c.translate(p.x,p.y);c.scale(f*.86,.86);c.drawImage(PLAIN(w)?im:tint(A,'litter',w),k*s,0,s,im.height,-Q[2]/n/2,-Q[3]/2,Q[2]/n,Q[3]);c.restore();}}}
}
const q0=(x,d)=>q(x,GB,d);
// what is seen through an open door: a dim passage, and a lamp at the end of it
function beyond(c,l,r,h0,h1,d,cold){const A=q(l,GB-h0,d),B=q(r,GB-h1,d),w=B.x-A.x,h=A.y-B.y,k=.40,x=A.x+w*.5-w*k*.5,y=B.y+h*.26,a=w*k,b=h*.44;c.fillStyle=cold?'#0a0c0f':'#0f0906';c.fillRect(A.x,B.y,w,h);
  for(const[P,f]of[[[[A.x,B.y],[x,y],[x,y+b],[A.x,A.y]],cold?'#161b20':'#160d08'],[[[B.x,B.y],[x+a,y],[x+a,y+b],[B.x,A.y]],cold?'#1b2127':'#1b110a'],[[[A.x,A.y],[B.x,A.y],[x+a,y+b],[x,y+b]],cold?'#20262c':'#23160d']]){c.fillStyle=f;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill();}
  c.fillStyle=cold?'#39434c':'#3b2413';c.fillRect(x,y,a,b);c.fillStyle=cold?'#12161a':'#1a0f08';c.fillRect(x+a*.3,y+b*.24,a*.4,b*.76);c.save();c.beginPath();c.rect(A.x,B.y,w,h);c.clip();c.globalCompositeOperation='lighter';c.globalAlpha=cold?.10:.34;const z=w*.75;c.drawImage(soft(),x+a*.5-z,y+b*.1-z,z*2,z*2);c.restore();}
function live(){const T=ctx.getTransform(),x0=-T.e/T.a-90,x1=(ctx.canvas.width-T.e)/T.a+30;ctx.save();try{const A=E.pic&&E.pic('ballroom');if(A){pictured(A,x0,x1);if(S.ball&&S.ball.toys&&!(typeof THREED!=='undefined'&&THREED.toys&&THREED.toys(ctx)))toysRough(ctx);for(const P of S.props)if(P.type==='statue'&&P.broken)god(A,P);return;}floor(ctx,x0,x1);wall(ctx,x0,x1);if(x1>R.pit.x0-20&&x0<R.pit.x1+60)pit(ctx);if(x1>R.stair.x-R.land.w/2-30&&x0<R.stair.x+R.land.w/2+60)stair(ctx);cracks(ctx);litter(ctx);
    if(S.ball&&S.ball.toys&&!(typeof THREED!=='undefined'&&THREED.toys&&THREED.toys(ctx)))toysRough(ctx);
    for(const P of S.props)if(P.type==='statue'&&P.broken)foot(ctx,P.box.cx,BALL.statue.d,true);}finally{ctx.restore();}}
// the two big chandeliers, where they cannot be had in the round: the chain, a hoop with its candles, the dark thing in the middle of it
function toysRough(c){const B=S.ball;for(const T of R.toys){const y=R.toy.y,a=q(T.x,GB-R.tall,T.d),b=q(T.x,GB-y,T.d);line(c,[a,{x:b.x,y:b.y-96}],'#77705f',2.5);c.strokeStyle='#c39a45';c.lineWidth=3;c.beginPath();c.ellipse(b.x,b.y-90,30,6,0,0,Math.PI*2);c.stroke();if(B.wake!=null)continue;c.fillStyle='#1d212b';c.beginPath();c.moveTo(b.x-9,b.y-90);c.lineTo(b.x+9,b.y-90);c.lineTo(b.x+22,b.y-6);c.lineTo(b.x+30,b.y+34);c.lineTo(b.x+13,b.y+74);c.lineTo(b.x,b.y+98);c.lineTo(b.x-13,b.y+74);c.lineTo(b.x-30,b.y+34);c.lineTo(b.x-22,b.y-6);c.fill();c.beginPath();c.ellipse(b.x,b.y+14,R.toy.r-8,20,0,0,Math.PI*2);c.stroke();for(let k=0;k<8;k++){const t=(k+.5)/8*Math.PI*2,x=b.x+Math.cos(t)*(R.toy.r-8),h=b.y+14-Math.sin(t)*20;c.fillStyle='#c9c1d6';c.fillRect(x-1.5,h-16,3,14);c.fillStyle='#c79bff';c.beginPath();c.ellipse(x,h-22,2.6,6,0,0,Math.PI*2);c.fill();}}}
// a statue: its foot, and a figure on it that is only its height and its outline. Broken, the foot and the ankles
function foot(c,x,d,down){const s=R.statue;box(c,x-s.r,x+s.r,0,s.foot,d-s.r*.6,g(.95));flat(c,x-s.r,x+s.r,d-s.r*.6,d+s.r*.6,s.foot,g(1.15));if(down){const a=q(x-7,GB-s.foot,d),b=q(x+8,GB-s.foot,d);c.fillStyle=g(1.2);for(const[p,h]of[[a,22],[b,34]]){c.beginPath();c.moveTo(p.x-6,p.y);c.lineTo(p.x+6,p.y);c.lineTo(p.x+4,p.y-h);c.lineTo(p.x-3,p.y-h+7);c.fill();}}}
// one of the four, on his drum: whole, or what is left of him
function god(A,P){const n=(P.broken?'gone':'god')+P.ix,q=A.D.at[n],im=tint(A,n,wash());if(!im||!q)return false;ctx.save();ctx.imageSmoothingQuality='medium';ctx.drawImage(im,q[0],q[1],q[2],q[3]);ctx.restore();return true;}
function prop(P){if(P.type!=='statue')return false;{const A=E.pic&&E.pic('ballroom');if(A)return god(A,P);}const c=ctx,x=P.box.cx,d=BALL.statue.d,s=R.statue;foot(c,x,d,false);const o=q(x,GB-s.foot,d),H=s.h,i=P.ix;c.save();c.translate(o.x,o.y);c.fillStyle=g(1.22);c.beginPath();c.moveTo(-17,0);c.bezierCurveTo(-24,-H*.3,-13,-H*.45,-17,-H*.72);c.quadraticCurveTo(-13,-H*.82,-5,-H*.83);c.lineTo(5,-H*.83);c.quadraticCurveTo(13,-H*.82,17,-H*.72);c.bezierCurveTo(13,-H*.45,24,-H*.3,17,0);c.fill();c.beginPath();c.ellipse(0,-H*.91,9,12,0,0,Math.PI*2);c.fill();
  // (what each has that the others have not: a finger to the lips, coils, an open hand, a lamp)
  c.strokeStyle=g(1.05);c.lineWidth=7;c.lineCap='round';c.beginPath();if(i===0){c.moveTo(15,-H*.70);c.lineTo(20,-H*.58);c.lineTo(5,-H*.88);}else if(i===1){for(let k=0;k<4;k++){c.moveTo(-20,-20-k*30);c.quadraticCurveTo(0,-6-k*30,20,-26-k*30);}}else if(i===2){c.moveTo(-15,-H*.70);c.lineTo(-34,-H*.62);c.moveTo(15,-H*.70);c.lineTo(34,-H*.62);}else{c.moveTo(15,-H*.70);c.lineTo(28,-H*.80);c.lineTo(27,-H*.98);}c.stroke();if(i===3){c.fillStyle='#e8c47a';c.beginPath();c.arc(27,-H*1.02,8,0,Math.PI*2);c.fill();}c.restore();return true;}
function light(f){const B=S.ball,r=B&&B.lookK>.5;return{light:{x:f.p[0].x+90,y:GB-420},col:r?'#ff6a5a':B&&B.look==='dim'?'#b8c4e0':'#ffe2b0'};}
// (the pictures have their light in them already: hardly any bloom over it, and the dark of the edges kept off the picture's own)
const FIN={glow:.10,edges:.34,edgeCol:'#080504'};
E.S.ballroom={paint,live,light,prop,band,ground:.36,set:null,noLift:()=>!!(E.pic&&E.pic('ballroom')),finish:()=>E.pic&&E.pic('ballroom')?FIN:null};
if(E.dress)E.dress('ballroom',{none:true,keepSet:true});
})();
// ===== ENV BALLROOM END =====
