// ===== ENV BALLROOM =====
// The Hallowell ballroom (docs/briefs/ballroom.md), side-on. GREY FOR NOW: every wall, step, door, pit and statue at its true size and in its true place, from BALL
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
  if(b>lw&&a<rw){box(c,lw,rw,L.h,L.h+L.arch,L.d1,g(.72));side(c,lw,R.far,L.d1,L.h,L.h+L.arch,g(.6));const D=R.grand,o=S.ball&&S.ball.grand!=null?clamp((S.t-S.ball.grand)/.5,0,1):0;box(c,R.stair.x-D.w/2-12,R.stair.x+D.w/2+12,L.h,L.h+D.h+14,L.d1-1,g(1.1,.5));box(c,R.stair.x-D.w/2,R.stair.x+D.w/2,L.h,L.h+D.h,L.d1-2,o>0?'#0a0908':g(.5,.6));if(o<1){const w=D.w/2*(1-o*.85);box(c,R.stair.x-D.w/2,R.stair.x-D.w/2+w,L.h,L.h+D.h,L.d1-3,g(.55,.7));box(c,R.stair.x+D.w/2-w,R.stair.x+D.w/2,L.h,L.h+D.h,L.d1-3,g(.55,.7));}}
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
function pit(c){const Q=R.pit,L=R.lift,B=S.ball,u=B?B.lift:0,h=lerp(-L.deep,L.up,u*u*(3-2*u));flat(c,Q.x0,Q.x1,Q.d0,Q.d1,0,g(.52));flat(c,L.x0,L.x1,Q.d0+6,Q.d1-6,0,'#0d0c10');
  if(u>.01){c.save();c.beginPath();const a=q(L.x0,GB,Q.d0+6),b=q(L.x1,GB,Q.d0+6);c.rect(a.x-40,-900,b.x-a.x+120,a.y+900);c.clip();flat(c,L.x0+3,L.x1-3,Q.d0+8,Q.d1-8,h,g(.75,.4));
    // what stands on it: the drums, the decks, two stacks of speakers
    box(c,L.x0+8,L.x0+34,h,h+86,Q.d1-14,'#1c1a20');box(c,L.x1-34,L.x1-8,h,h+86,Q.d1-14,'#1c1a20');const o=L.x0-880;for(const[x,r,y]of[[980,13,30],[1006,16,20],[1030,12,32]]){const p=q(x+o,GB-h-y,352);c.fillStyle='#8a8478';c.beginPath();c.arc(p.x,p.y,r,0,Math.PI*2);c.fill();c.strokeStyle='#2a282c';c.lineWidth=2;c.stroke();}box(c,1066+o,1108+o,h+48,h+56,332,'#2a282e');box(c,1070+o,1104+o,h,h+48,333,'#1a191d');c.restore();}
  line(c,[q(Q.x0,GB-Q.rail,Q.d0),q(Q.x1,GB-Q.rail,Q.d0)],g(1.2,.5),4);for(let x=Q.x0;x<=Q.x1;x+=44)line(c,[q(x,GB,Q.d0),q(x,GB-Q.rail,Q.d0)],g(1,.3),2);}
// where the warriors came down
function cracks(c){const B=S.ball;if(!B)return;for(const k of B.cracks){const r=mulberry32(k.i*77+5),u=clamp((S.t-k.t)/.12,0,1),o=q(k.x,GB,k.d);c.strokeStyle='#0f0d10';c.lineWidth=2;for(let i=0;i<11;i++){let a=i/11*Math.PI*2+r()*.4,x=k.x,d=k.d;c.beginPath();c.moveTo(o.x,o.y);for(let j=0;j<4;j++){a+=(r()-.5)*.8;const l=(16+r()*20)*u;x+=Math.cos(a)*l;d+=Math.sin(a)*l;const p=q(x,GB,d);c.lineTo(p.x,p.y);}c.stroke();}flat(c,k.x-26*u,k.x+26*u,k.d-20*u,k.d+20*u,0,'rgba(15,13,16,.55)');}}
// what everyone left behind: masks, glasses, a fan (drawn when the room has been emptied)
function litter(c){const B=S.ball;if(!B||B.people!=='gone')return;const r=mulberry32(991);for(let i=0;i<54;i++){const x=lerp(R.end.l+50,R.end.r-40,r()),d=lerp(20,280,r()),p=q(x,GB,d),k=r();if(Math.abs(x-R.stair.x)<R.stair.w/2+40&&d>150)continue;c.fillStyle=k<.4?'#c9a24a':k<.7?'#b9c0cc':'#7a2f3a';c.beginPath();c.ellipse(p.x,p.y-1,k<.7?7:4,k<.7?3:2.4,r()*2,0,Math.PI*2);c.fill();}}
function live(){const T=ctx.getTransform(),x0=-T.e/T.a-90,x1=(ctx.canvas.width-T.e)/T.a+30;ctx.save();try{floor(ctx,x0,x1);wall(ctx,x0,x1);if(x1>R.pit.x0-20&&x0<R.pit.x1+60)pit(ctx);if(x1>R.stair.x-R.land.w/2-30&&x0<R.stair.x+R.land.w/2+60)stair(ctx);cracks(ctx);litter(ctx);
    if(S.ball&&S.ball.toys&&!(typeof THREED!=='undefined'&&THREED.toys&&THREED.toys(ctx)))toysRough(ctx);
    for(const P of S.props)if(P.type==='statue'&&P.broken)foot(ctx,P.box.cx,BALL.statue.d,true);}finally{ctx.restore();}}
// the two big chandeliers, where they cannot be had in the round: the chain, a hoop with its candles, the dark thing in the middle of it
function toysRough(c){const B=S.ball;for(const T of R.toys){const y=R.toy.y,a=q(T.x,GB-R.tall,T.d),b=q(T.x,GB-y,T.d);line(c,[a,{x:b.x,y:b.y-96}],'#77705f',2.5);c.strokeStyle='#c39a45';c.lineWidth=3;c.beginPath();c.ellipse(b.x,b.y-90,30,6,0,0,Math.PI*2);c.stroke();if(B.wake!=null)continue;c.fillStyle='#1d212b';c.beginPath();c.moveTo(b.x-9,b.y-90);c.lineTo(b.x+9,b.y-90);c.lineTo(b.x+22,b.y-6);c.lineTo(b.x+30,b.y+34);c.lineTo(b.x+13,b.y+74);c.lineTo(b.x,b.y+98);c.lineTo(b.x-13,b.y+74);c.lineTo(b.x-30,b.y+34);c.lineTo(b.x-22,b.y-6);c.fill();c.beginPath();c.ellipse(b.x,b.y+14,R.toy.r-8,20,0,0,Math.PI*2);c.stroke();for(let k=0;k<8;k++){const t=(k+.5)/8*Math.PI*2,x=b.x+Math.cos(t)*(R.toy.r-8),h=b.y+14-Math.sin(t)*20;c.fillStyle='#c9c1d6';c.fillRect(x-1.5,h-16,3,14);c.fillStyle='#c79bff';c.beginPath();c.ellipse(x,h-22,2.6,6,0,0,Math.PI*2);c.fill();}}}
// a statue: its foot, and a figure on it that is only its height and its outline. Broken, the foot and the ankles
function foot(c,x,d,down){const s=R.statue;box(c,x-s.r,x+s.r,0,s.foot,d-s.r*.6,g(.95));flat(c,x-s.r,x+s.r,d-s.r*.6,d+s.r*.6,s.foot,g(1.15));if(down){const a=q(x-7,GB-s.foot,d),b=q(x+8,GB-s.foot,d);c.fillStyle=g(1.2);for(const[p,h]of[[a,22],[b,34]]){c.beginPath();c.moveTo(p.x-6,p.y);c.lineTo(p.x+6,p.y);c.lineTo(p.x+4,p.y-h);c.lineTo(p.x-3,p.y-h+7);c.fill();}}}
function prop(P){if(P.type!=='statue')return false;const c=ctx,x=P.box.cx,d=BALL.statue.d,s=R.statue;foot(c,x,d,false);const o=q(x,GB-s.foot,d),H=s.h,i=P.ix;c.save();c.translate(o.x,o.y);c.fillStyle=g(1.22);c.beginPath();c.moveTo(-17,0);c.bezierCurveTo(-24,-H*.3,-13,-H*.45,-17,-H*.72);c.quadraticCurveTo(-13,-H*.82,-5,-H*.83);c.lineTo(5,-H*.83);c.quadraticCurveTo(13,-H*.82,17,-H*.72);c.bezierCurveTo(13,-H*.45,24,-H*.3,17,0);c.fill();c.beginPath();c.ellipse(0,-H*.91,9,12,0,0,Math.PI*2);c.fill();
  // (what each has that the others have not: a finger to the lips, coils, an open hand, a lamp)
  c.strokeStyle=g(1.05);c.lineWidth=7;c.lineCap='round';c.beginPath();if(i===0){c.moveTo(15,-H*.70);c.lineTo(20,-H*.58);c.lineTo(5,-H*.88);}else if(i===1){for(let k=0;k<4;k++){c.moveTo(-20,-20-k*30);c.quadraticCurveTo(0,-6-k*30,20,-26-k*30);}}else if(i===2){c.moveTo(-15,-H*.70);c.lineTo(-34,-H*.62);c.moveTo(15,-H*.70);c.lineTo(34,-H*.62);}else{c.moveTo(15,-H*.70);c.lineTo(28,-H*.80);c.lineTo(27,-H*.98);}c.stroke();if(i===3){c.fillStyle='#e8c47a';c.beginPath();c.arc(27,-H*1.02,8,0,Math.PI*2);c.fill();}c.restore();return true;}
function light(f){const B=S.ball,r=B&&B.lookK>.5;return{light:{x:f.p[0].x+90,y:GB-420},col:r?'#ff6a5a':B&&B.look==='dim'?'#b8c4e0':'#ffe2b0'};}
E.S.ballroom={paint,live,light,prop,ground:.36,set:null};
if(E.dress)E.dress('ballroom',{none:true,keepSet:true});
})();
// ===== ENV BALLROOM END =====
