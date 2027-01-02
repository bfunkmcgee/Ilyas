// ===== ENV SERVICE =====
// The service wing behind the ballroom, side-on: the hallway from the ballroom's service door, and the security office through a doorway at its left end. Both are made of
// pictures (envx/art_service.js; docs/art/hallway has the model they are of, dressed from his pictures of 31 December 2026: three of the hallway, four of the office, two of the pistols' case):
// `pictured`, below. Until the pictures are in, and where they cannot be had, both are grey: every wall, door, desk and slab of cover at its
// true size and place (WING, sk_ballroom.js). What moves is the game's (S.wing): the mask on the floor, the case's lid, what is still in it and on the desk, how far the cover is out of the walls.
(()=>{const E=EnvLook,{pp,poly,line,lerp,clamp}=E;const q=pp,G=WING;
const g=(k,w=0)=>`rgb(${Math.round(clamp(118*k+w*14,0,255))},${Math.round(clamp(122*k+w*6,0,255))},${Math.round(clamp(130*k-w*12,0,255))})`;
const box=(c,x0,x1,h0,h1,d,col)=>{const a=q(x0,GB-h0,d),b=q(x1,GB-h1,d);c.fillStyle=col;c.fillRect(a.x,b.y,b.x-a.x,a.y-b.y);};
const flat=(c,x0,x1,d0,d1,h,col)=>poly(c,[q(x0,GB-h,d0),q(x1,GB-h,d0),q(x1,GB-h,d1),q(x0,GB-h,d1)],col);
const side=(c,x,d0,d1,h0,h1,col)=>poly(c,[q(x,GB-h0,d0),q(x,GB-h0,d1),q(x,GB-h1,d1),q(x,GB-h1,d0)],col);
function paint(c){c.fillStyle='#08080b';c.fillRect(-1400,-1400,W+2600,GB+2800);}
// (over the ceiling, and past the two ends: the building cut through, its floor beams and the dark between them)
function cut(c){const a=q(G.x0,GB-G.h,G.far),y=a.y;c.fillStyle='#0b0c10';c.fillRect(-1400,-1400,W+2600,y+1400);c.fillStyle='#24262d';c.fillRect(-1400,y-15,W+2600,15);c.fillStyle='#1a1c22';for(let x=-1300;x<2000;x+=172){c.fillRect(x,y-62,15,47);c.fillRect(x-14,y-69,43,8);}c.fillRect(-1400,y-84,W+2600,15);}
function screens(c,t){const Z=G.screens;for(let i=0;i<3;i++){const w=(Z.x1-Z.x0)/3;box(c,Z.x0+i*w+3,Z.x0+(i+1)*w-3,Z.y,Z.y+Z.h,G.far-1,'#1a2a34');box(c,Z.x0+i*w+7,Z.x0+(i+1)*w-7,Z.y+4,Z.y+Z.h-4,G.far-2,`rgba(110,170,190,${(.42+.06*Math.sin(t*2.3+i*2)).toFixed(3)})`);}}
function kase(c,S0,t){const Q=G.case,x0=Q.x-Q.w/2,x1=Q.x+Q.w/2,o=S0.case||0;box(c,x0-4,x1+4,Q.y-4,Q.y+Q.h+4,G.far-1,'#2c2a2c');box(c,x0,x1,Q.y,Q.y+Q.h,G.far-2,'#4a2030');if(S0.guns)for(const s of[-1,1]){const p=q(Q.x+s*20,GB-Q.y-Q.h/2-4,G.far-3);c.fillStyle='#d8c68a';c.fillRect(p.x-14,p.y-4,28,7);c.fillRect(p.x+(s<0?-14:7),p.y,7,16);}
    // (the gilt runs into the lock under his finger)
    if(S0.gilt!=null){const u=clamp((t-S0.gilt)/.9,0,1),p=q(Q.x+Q.w/2-8,GB-Q.y-10,G.far-4);c.fillStyle=`rgba(255,214,110,${(.8*Math.sin(Math.PI*Math.min(1,u*1.1))).toFixed(3)})`;c.beginPath();c.arc(p.x,p.y,5+9*u,0,Math.PI*2);c.fill();}
    c.save();c.globalAlpha=.34;box(c,x0,x1,Q.y+Q.h*o,Q.y+Q.h+Q.h*o,G.far-4,'#dfe8f0');c.restore();line(c,[q(x0,GB-Q.y-Q.h*o,G.far-4),q(x1,GB-Q.y-Q.h*o,G.far-4)],'#c8ccd4',2);}
// ---------- the pictures ----------
// The hallway shut (hall), and what is laid over it: the slots in the wall and the shade on the floor when the cover is out (cover), the door open and the ball's light through it (open). Each
// slab of cover is a picture of its own (slab0 to 3), since people go before it and behind it.
const PIC=()=>E.pic&&E.pic('service'),lay=(c,A,n,dx=0,dy=0)=>{const Q=A.D.at[n];c.drawImage(A.im[n],Q[0]+dx,Q[1]+dy,Q[2],Q[3]);};
// the door's one leaf, from the picture it is shut in, swung away on its hinges at the right
function leaf(c,A,o){const D=G.door,Q=A.D.at.hall,im=A.im.hall,d=G.far-5,X=D.x-D.w/2+.2*d,Y=GB-D.h-.75*d,k=im.width/Q[2],m=im.height/Q[3],w=D.w*(1-.88*o);c.drawImage(im,(X-Q[0])*k,(Y-Q[1])*m,D.w*k,D.h*m,X+D.w-w,Y,w,D.h);c.fillStyle=`rgba(10,8,6,${(.45*o).toFixed(3)})`;c.fillRect(X+D.w-w,Y,w,D.h);}
// Who goes by behind the glass, while there is a ball: pairs of them, out of true, one way and the other
const PAIRS=[[0,12,1,.78],[5.4,17,-1,.55]];
let ghost=null;function shape(){if(ghost)return ghost;ghost=document.createElement('canvas');ghost.width=96;ghost.height=160;const g=ghost.getContext('2d'),b=(x,y,rx,ry,a)=>{g.save();g.translate(x,y);g.scale(rx,ry);const r=g.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,`rgba(44,18,6,${a})`);r.addColorStop(.66,`rgba(44,18,6,${a*.86})`);r.addColorStop(1,'rgba(44,18,6,0)');g.fillStyle=r;g.fillRect(-1,-1,2,2);g.restore();};b(37,22,11,14,.85);b(56,29,10,13,.85);b(34,62,17,38,.8);b(60,68,15,36,.8);b(47,58,17,9,.6);b(62,122,30,50,.75);b(34,122,17,48,.7);return ghost;}
// ---------- the office's own ----------
// The three monitors: their pictures are in the wall's. A brighter band rolls down each, and now and then one of them jumps
const FEED=G.far-9;
function feeds(c,t){if(reduceMotion)return;const Z=G.screens,w=(Z.x1-Z.x0)/3,X=.2*FEED,Y=GB-.75*FEED;c.save();c.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const x=Z.x0+i*w+4.8+X,y=Y-Z.y-Z.h+3.6,ww=w-9.6,hh=Z.h-7.2,u=((t*.17+i*.37)%1)*(hh+18)-18,j=Math.sin(t*1.7+i*2.6)*Math.sin(t*.53+i)>.86;
    const a=Math.max(0,u),b=Math.min(hh,u+18);if(b>a){c.fillStyle='rgba(90,220,215,.075)';c.fillRect(x,y+a,ww,b-a);}c.fillStyle=`rgba(70,200,200,${(j?.10:.018+.014*Math.sin(t*9+i*2)).toFixed(3)})`;c.fillRect(x,y,ww,hh);if(j){c.fillStyle='rgba(170,255,250,.22)';c.fillRect(x,y+hh*((t*3.1+i)%1),ww,1);}
    // (the red light on each is on for a second, off for one)
    if((t+i*.4)%2>1){c.globalCompositeOperation='source-over';c.fillStyle='rgba(6,26,28,.8)';c.beginPath();c.arc(x+ww-5.2,y+5,2.2,0,7);c.fill();c.globalCompositeOperation='lighter';}}c.restore();}
// The case: the wall has its box and its bed; the pistols are the 3D ones, lying on it with their muzzles to each other, and the lid is glass in a brass frame, hinged along its top
const BED=G.far-20,CX=G.case.x+.2*BED,CH=h=>GB-h-.75*BED;
function duetCase(c,S0,t){const Q=G.case,o=clamp(S0.case||0,0,1),top=Q.y+Q.h-5,low=Q.y+9.6,mid=CH((top+low)/2)-3.4,T3=typeof THREED!=='undefined'&&!S.classicLook&&THREED.pistol;
  if(S0.guns)for(const s of[-1,1]){const x=CX+s*20.6;c.save();c.fillStyle='rgba(16,2,2,.26)';for(const[dx,dy,rx,ry]of[[1,1.3,15,3.1],[1,1.7,14.2,2.3],[1,1.9,13.2,1.5],[s*9.4+1.1,6.4,3.6,6.6],[s*9.2+1.1,6.8,2.8,5.8]]){c.beginPath();c.ellipse(x+dx,mid+dy,rx,ry,0,0,Math.PI*2);c.fill();}c.restore();
    if(!T3||!T3(c,x,mid,s<0?0:1,-s,{dir:{x:-s*.25,y:-1},col:'#ffdcae',rk:1},{k:1.16,slide:0,flat:true,turn:0})){c.fillStyle='#8f8a80';c.fillRect(x-14,mid-3,28,5);c.fillStyle='#7a4420';c.fillRect(x+(s<0?-14:7),mid+1,6,12);}}
  // (the gilt runs from his finger into the lock, and round the brass of the lid)
  const u=S0.gilt==null?-1:clamp((t-S0.gilt)/1.1,0,1);
  // the lid, swung up out of the way over the top of it
  const a=o*2.75,P=(x,v)=>[x+.2*(BED-v*Math.sin(a)),GB-(top+1-v*Math.cos(a))-.75*(BED-v*Math.sin(a))],H=top-low+2,x0=Q.x-42,x1=Q.x+42,F=(p,q0,v0,v1)=>{const A=P(p,v0),B=P(q0,v0),C=P(q0,v1),D=P(p,v1);c.beginPath();c.moveTo(...A);c.lineTo(...B);c.lineTo(...C);c.lineTo(...D);c.closePath();};
  c.save();F(x0,x1,0,H);const y0=P(x0,0)[1],y1=P(x0,H)[1],g0=c.createLinearGradient(0,y0,0,y1);g0.addColorStop(0,'rgba(120,190,190,.11)');g0.addColorStop(.5,'rgba(120,180,180,.03)');g0.addColorStop(1,'rgba(120,180,180,.08)');c.fillStyle=g0;c.fill();
  // (the monitors in it, across the room, and one long streak of the lamp)
  c.save();c.clip();c.globalCompositeOperation='lighter';for(const[p,w,v,h,k]of[[-34,17,3,11,.13],[-14,13,2,8,.09],[21,16,4,10,.10]]){F(Q.x+p,Q.x+p+w,v,v+h);c.fillStyle=`rgba(70,190,195,${k})`;c.fill();}const L=P(Q.x+4,0),M0=P(Q.x-12,H);c.fillStyle='rgba(255,230,190,.07)';c.beginPath();c.moveTo(L[0],L[1]);c.lineTo(L[0]+9,L[1]);c.lineTo(M0[0]+9,M0[1]);c.lineTo(M0[0],M0[1]);c.closePath();c.fill();c.restore();
  F(x0,x1,0,H);c.lineJoin='round';c.strokeStyle='rgba(20,12,4,.8)';c.lineWidth=2;c.stroke();c.strokeStyle='#b98a3e';c.lineWidth=1.15;c.stroke();c.strokeStyle='rgba(255,226,160,.55)';c.lineWidth=.4;c.stroke();
  if(u>=0&&u<1){const y=CH(Q.y+5.6),k=Math.sin(Math.PI*Math.min(1,u*1.05)),g1=c.createRadialGradient(CX,y,0,CX,y,10+8*u);c.globalCompositeOperation='lighter';g1.addColorStop(0,`rgba(255,226,140,${(.95*k).toFixed(3)})`);g1.addColorStop(.35,`rgba(255,190,80,${(.5*k).toFixed(3)})`);g1.addColorStop(1,'rgba(255,170,60,0)');c.fillStyle=g1;c.fillRect(CX-20,y-20,40,40);
    if(u>.25){const v=clamp((u-.25)/.6,0,1),W0=(x1-x0)/2,C0=[P(Q.x,H),P(x1,H),P(x1,0),P(Q.x,0)],C1=[P(Q.x,H),P(x0,H),P(x0,0),P(Q.x,0)];c.strokeStyle=`rgba(255,214,120,${(.9*k).toFixed(3)})`;c.lineWidth=1.5;for(const K of[C0,C1]){let left=v*(W0*2+H);c.beginPath();c.moveTo(...K[0]);for(let i=1;i<4&&left>0;i++){const l=i===2?H:W0,m=Math.min(1,left/l);c.lineTo(lerp(K[i-1][0],K[i][0],m),lerp(K[i-1][1],K[i][1],m));left-=l;}c.stroke();}}}
  c.restore();}
const GL={x:722,w:34,h0:54,hs:152,h1:214};
function glass(c,t){const x=GL.x+.2*G.far,y=GB-.75*G.far,busy=S.story&&S.story.key==='wing'||S.wing&&!S.wing.cover&&!S.wing.clear;c.save();c.beginPath();c.moveTo(x-GL.w,y-GL.h0);c.lineTo(x-GL.w,y-GL.hs);c.quadraticCurveTo(x-GL.w+4,y-GL.h1+18,x,y-GL.h1);c.quadraticCurveTo(x+GL.w-4,y-GL.h1+18,x+GL.w,y-GL.hs);c.lineTo(x+GL.w,y-GL.h0);c.closePath();c.clip();
  if(busy){const T=reduceMotion?4:t;for(const[p,n,s,a]of PAIRS){const u=((T+p)%n)/n,X=x+s*(u-.5)*(GL.w*2+70);c.globalAlpha=a;c.drawImage(shape(),X-34,y-GL.h0-101+2.5*Math.sin(T*2.1+p),68,124);}}
  // (its candles)
  c.globalCompositeOperation='lighter';c.globalAlpha=1;const f=reduceMotion?.5:.5+.3*Math.sin(t*5.3)+.2*Math.sin(t*8.9+1);c.fillStyle=`rgba(255,150,50,${(.05*f).toFixed(3)})`;c.fillRect(x-GL.w,y-GL.h1,GL.w*2,GL.h1-GL.h0);c.restore();}
function pictured(c,A){const S0=S.wing||{},t=S.t,T=c.getTransform(),x0=-T.e/T.a-20,x1=(c.canvas.width-T.e)/T.a+20,y0=-T.f/T.d-20,y1=(c.canvas.height-T.f)/T.d+20;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
  c.fillStyle='#08080a';c.fillRect(x0,y0,x1-x0,y1-y0);const Q=A.D.at.hall,foot=Q[1]+Q[3];
  for(const n of['hall','office']){const q=A.D.at[n],im=A.im[n];if(q[0]>x1||q[0]+q[2]<x0)continue;lay(c,A,n);
    // (under its foot the floor goes on toward us: turned over there, and leaned so that the lines on it run on straight)
    if(y1>foot-1){const h=Math.min(q[3]*.3,140),k=im.height/q[3];for(const v of[0,.4/.75]){c.save();c.translate(0,foot-.6);c.transform(1,0,v,-1,0,0);c.drawImage(im,0,im.height-h*k,im.width,h*k,q[0],-h,q[2],h);c.restore();}}}
  const o=clamp(S0.cover||0,0,1),d=clamp(wingDoorAt(S0),0,1);
  // (the slots stand open as soon as the slabs are out of them; the shade under each comes with it, as it stops)
  if(o>0){const q=A.D.at.cover,im=A.im.cover,y=GB-.75*G.far-q[1],k=im.height/q[3],f=clamp((o-.8)/.2,0,1);c.globalAlpha=Math.min(1,o*6);c.drawImage(im,0,0,im.width,y*k,q[0],q[1],q[2],y);if(f>0){c.globalAlpha=f;c.drawImage(im,0,y*k,im.width,im.height-y*k,q[0],q[1]+y,q[2],q[3]-y);}c.globalAlpha=1;}
  
  glass(c,t);if(d>0){c.globalAlpha*=Math.min(1,d*3);lay(c,A,'open');c.globalAlpha=1;}
  // (the door is the ballroom's own, from behind: the same 3D one, spike/three/service.js. Without the 3D it is the one in the picture)
  if(!(typeof THREED!=='undefined'&&THREED.sdoor&&THREED.sdoor(c,d*(S0.swing||-1),'wing'))&&d>0)leaf(c,A,d);
  if(x0<30){lay(c,A,'case');feeds(c,t);duetCase(c,S0,t);}}
function live(){const A=PIC();if(A){ctx.save();try{pictured(ctx,A);}finally{ctx.restore();}return;}const c=ctx,S0=S.wing||{},t=S.t;c.save();cut(c);
  flat(c,G.x0,G.x1+30,-140,G.far,0,g(.6));c.strokeStyle=g(.5);c.lineWidth=1.5;c.beginPath();for(let x=G.x0;x<=G.x1;x+=86){const a=q(x,GB,-140),b=q(x,GB,G.far);c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);}for(const d of[-86,0,86,172]){const a=q(G.x0,GB,d),b=q(G.x1,GB,d);c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);}c.stroke();
  // the office's wall and the hallway's
  box(c,G.x0,G.office.x1,0,G.h,G.far,g(.82,.5));box(c,G.office.x1,G.x1+30,0,G.h,G.far,g(1));box(c,G.office.x1,G.x1+30,0,10,G.far-1,g(.6));box(c,G.office.x1,G.x1+30,92,96,G.far-1,g(1.2));
  for(let x=90;x<G.x1;x+=150){box(c,x-30,x+30,G.h-16,G.h-8,G.far-1,'#e8ecf4');}
  // where the cover comes out: the panels, shut till it does
  for(const[x]of G.cover)box(c,x-17,x+17,0,88,G.far-1,g(.86));
  // the door back to the ballroom
  {const D=G.door,o=S0.door||0;box(c,D.x-D.w/2-7,D.x+D.w/2+7,0,D.h+7,G.far-1,g(.7));box(c,D.x-D.w/2,D.x+D.w/2,0,D.h,G.far-2,o?'#e2c48a':g(.8,.4));if(!o)box(c,D.x-D.w/2+4,D.x+D.w/2-4,D.h-44,D.h-14,G.far-3,'#2a2c32');}
  // the office: its screens, the case on the wall
  screens(c,t);kase(c,S0,t);
  // the wall between the two rooms, seen from its end, open toward us for the way through
  side(c,G.part.x,128,G.far,0,G.h,g(.55));box(c,G.part.x-3,G.part.x+3,0,G.h,128,g(.7));
  c.restore();}
// the desk, before whoever sits at it; the mask where he dropped it
function desk(c){const A=PIC();if(A){c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';lay(c,A,'desk');if(S.wing&&S.wing.charge)lay(c,A,'charge');c.restore();return;}const D=G.desk,S0=S.wing||{},x0=D.x-D.w/2,x1=D.x+D.w/2;box(c,x0,x1,0,D.h,D.d-14,g(.5,.6));flat(c,x0-4,x1+4,D.d-16,D.d+18,D.h,g(.95,.7));
  {const p=q(D.x+20,GB-D.h-1,D.d-2);c.fillStyle='#e8ecf0';c.fillRect(p.x-8,p.y-3,16,8);c.fillStyle='#3a6ea8';c.fillRect(p.x-8,p.y-3,16,2.4);}
  if(S0.charge){const p=q(D.x+46,GB-D.h-2,D.d);c.fillStyle='#23252b';c.fillRect(p.x-12,p.y-12,24,14);c.strokeStyle='#ff9a4a';c.lineWidth=1.6;c.strokeRect(p.x-8,p.y-9,16,8);c.beginPath();c.moveTo(p.x-5,p.y-2);c.lineTo(p.x,p.y-8);c.lineTo(p.x+5,p.y-2);c.stroke();}}
function mask(c,M){const p=q(M[0],GB,M[1]);c.save();c.translate(p.x,p.y-2);c.scale(1,.55);c.fillStyle='#b9c0cc';c.beginPath();c.ellipse(-5,0,7,5,0,0,Math.PI*2);c.ellipse(6,0,7,5,0,0,Math.PI*2);c.fill();c.fillStyle='#15141a';c.beginPath();c.ellipse(-5,0,3,2,0,0,Math.PI*2);c.ellipse(6,0,3,2,0,0,Math.PI*2);c.fill();c.restore();}
// the cover: a slab out of the wall across part of the hallway (a divider of the game's, w.pop)
// (out of the wall along its slots in the floor, not up out of the floor: his "pop from the walls")
function div(it){const w=it.dv;if(!w||!w.pop)return false;const A=PIC(),i=G.cover.findIndex(k=>k[0]===w.x);if(A&&i>=0){slab(A,i,w,it.a,it.b,it.first);return true;}const o=S.wing?S.wing.cover:1,h=w.h*o,x0=w.x-w.t/2,x1=w.x+w.t/2,a=it.a,b=it.b;flat(ctx,x0,x1,a,b,h,g(.95,.3));side(ctx,x1,a,b,0,h,g(.46));if(it.first){box(ctx,x0,x1,0,h,a,g(.62,.4));line(ctx,[q(x0,GB-h+5,a),q(x1,GB-h+5,a)],'#d99a3a',2.4);}return true;}
function slab(A,i,w,a,b,first){const o=clamp(S.wing?S.wing.cover:1,0,1),s=(G.far-3-w.d0)*(1-o),x0=w.x-w.t/2,x1=w.x+w.t/2,c=ctx;if(a+s>=G.far-1)return;const e=.8,P=(x,h,d)=>[x+.2*d,GB-h-.75*d],f=first?3:e,H=w.h+1.2,F=G.far-s,B=Math.min(b,F);
  c.save();c.beginPath();const K=[P(x0-2,first?-3:0,a-f),P(x1+1.4,first?-3:0,a-f),P(x1+1.4,0,B+e),P(x1+1.4,H,B+e),P(x0-2,H,B+e),P(x0-2,H,a-f)];if(!first)K.splice(0,2,P(x1-.6,H,a-f),P(x1-.6,0,a-f),P(x1+1.4,0,a-f));const dx=.2*s,dy=-.75*s;K.forEach((p,j)=>j?c.lineTo(p[0]+dx,p[1]+dy):c.moveTo(p[0]+dx,p[1]+dy));c.closePath();c.clip();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';lay(c,A,'slab'+i,dx,dy);c.restore();}
function light(f){return{light:{x:f.p[0].x+60,y:GB-300},col:PIC()?'#e8f2dc':'#dfe8ff'};}
// (the pictures have their light in them already)
const FIN={glow:.12,edges:.34,edgeCol:'#050605'};
E.S.service={paint,live,light,div,ground:.36,set:null,desk,mask,noLift:()=>!!PIC(),finish:()=>PIC()?FIN:null};
if(E.dress)E.dress('service',{none:true,keepSet:true});
})();
// ===== ENV SERVICE END =====
