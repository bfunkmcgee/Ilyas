// ===== ENV PROPS =====
// The furniture and the fixtures in the Noir Gilt look, drawn from the same points and slices as the game's own (so they move,
// tip and break as before). Each returns true when it has drawn the thing.
const EnvProps=(()=>{const E=EnvLook,{C,lin,rad,rgba,mix,glow,vine,scroll,rng,lerp,clamp,TAU}=E;
// draw in the plane of a divider: (depth, height) -> screen, with the panel's lean
function divPlane(w,x,g){const lean=w.wob/w.h;ctx.transform(PSX,-PSY,-lean,1,x+lean*g,0);}
// A divider's face drawn once, in its own plane (depth across, height up), and cut into the slices the game draws among the fighters.
// face(c, w, A, B, yt, g, h) draws the whole face on c. One canvas for each height of ground the divider stands on (the street's kerb
// gives a fence more than one); pad is how far above its top the face reaches.
const FACES=new WeakMap();
function divFace(it,key,face,pad){const w=it.dv,A=it.a,B=it.b,xr=divR(w),g=S.arena.ground(w.x,(A+B)/2),h=w.h,yt=g-h,sx=2.5,sy=3;
  const k=key+'|'+w.d0+'|'+w.d1+'|'+h+'|'+g.toFixed(1);let M=FACES.get(w);if(!M){M=new Map();FACES.set(w,M);}let F=M.get(k);
  if(!F){if(M.size>6)M.clear();const d0=w.d0-2,d1=w.d1+2,y0=yt-pad,y1=g+2,cn=document.createElement('canvas');cn.width=Math.ceil((d1-d0)*sx);cn.height=Math.ceil((y1-y0)*sy);
    const c=cn.getContext('2d');c.setTransform(sx,0,0,sy,-d0*sx,-y0*sy);face(c,w,w.d0,w.d1,yt,g,h);F={cn,d0,d1,y0,y1};M.set(k,F);}
  ctx.save();divPlane(w,xr,g);ctx.beginPath();ctx.rect(A,F.y0,B-A,F.y1-F.y0);ctx.clip();ctx.drawImage(F.cn,F.d0,F.y0,F.d1-F.d0,F.y1-F.y0);ctx.restore();}
// ---------- a plank fence: in town a hoarding with bills pasted on it, out of town weathered boards with a lantern on its post ----------
function plankFence(it,style){const w=it.dv;if(w.state==='broken')return false;const A=it.a,B=it.b,xr=divR(w),g=S.arena.ground(w.x,(A+B)/2),h=w.h,yt=g-h,town=style==='town';
  divFace(it,'fence'+style,(ctx,w,A,B,yt,g,h)=>fenceFace(ctx,w,A,B,yt,g,h,town),14);
  // the posts at the ends, square, capped; out of town a lantern hangs from the near one
  if(it.first||it.last){const d=it.first?A:B,pl=divL(w)-3,pr=divR(w)+3,P2=(x,y)=>P(x,y,d);
    ctx.fillStyle=town?'#100b0e':'#211b18';const q=[P2(pl,g),P2(pl,yt-10),P2(pr,yt-10),P2(pr,g)];ctx.beginPath();ctx.moveTo(q[0].x,q[0].y);for(const p of q.slice(1))ctx.lineTo(p.x,p.y);ctx.closePath();ctx.fill();
    ctx.strokeStyle=rgba(C.rim,.5);ctx.lineWidth=.99;ctx.beginPath();const a=P2(pr,yt-10),b=P2(pr,g);ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    const cap=[P2(pl-1.5,yt-10),P2((pl+pr)/2,yt-15),P2(pr+1.5,yt-10)];ctx.fillStyle=town?'#1a1216':'#2e2622';ctx.beginPath();ctx.moveTo(cap[0].x,cap[0].y);ctx.lineTo(cap[1].x,cap[1].y);ctx.lineTo(cap[2].x,cap[2].y);ctx.fill();
    if(!town&&it.first){const L=P2(pr+2,yt+6);ctx.strokeStyle='#120e0c';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(L.x,L.y-8);ctx.lineTo(L.x+5,L.y-8);ctx.lineTo(L.x+5,L.y-4);ctx.stroke();
      ctx.fillStyle='#120e0c';ctx.fillRect(L.x+2.5,L.y-4,5,1.2);ctx.fillStyle=lin(ctx,0,L.y-3,0,L.y+4,[[0,'#fff3d2'],[1,'#ffb259']]);ctx.fillRect(L.x+3,L.y-3,4,6.5);ctx.fillStyle='#120e0c';ctx.fillRect(L.x+2.5,L.y+3.5,5,1.2);
      glow(ctx,L.x+5,L.y,34,'#ffc070',.5);
      // (its warm pool on the ground under it, by the fight: since V90, the lab's grounds stood in cold light only)
      const G0=P2(pr+5,g);ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(G0.x,G0.y);ctx.scale(1,.36);
      ctx.fillStyle=rad(ctx,0,0,0,96,[[0,rgba('#ffb060',.2)],[.45,rgba('#ffa050',.07)],[1,rgba('#ffa050',0)]]);ctx.fillRect(-96,-96,192,192);ctx.restore();}}
  for(const m of w.marks){if(m.d<A||m.d>=B)continue;drawDivMark(w,m);}
  return true;}
// the fence's face, whole, in its own plane (ctx here is the face's own canvas)
function fenceFace(ctx,w,A,B,yt,g,h,town){
  // the boards: one every 7 units of depth, each its own shade, with a dark gap
  const r0=rng(w.seed);for(let d=Math.floor(w.d0/7)*7,k=0;d<w.d1;d+=7,k++){if(d+7<A||d>B)continue;const r=rng(w.seed*13+k*7),v=r();
    const top=yt+(town?0:(r()*5-1)),col=town?mix('#1c1418','#2c2024',v):mix('#2a2422','#3d3530',v);ctx.fillStyle=lin(ctx,0,top,0,g,[[0,mix(col,'#000000',.1)],[1,mix(col,'#000000',.45)]]);ctx.fillRect(d+.4,top,6.2,g-top);
    ctx.fillStyle=rgba('#000000',.55);ctx.fillRect(d+6.6,top,.8,g-top);
    // grain and a knot
    ctx.strokeStyle=rgba(town?'#3a2a2a':'#5a4e44',.45);ctx.lineWidth=.4;ctx.beginPath();for(let j=0;j<3;j++){const x=d+1.5+j*1.8;ctx.moveTo(x,top+4);ctx.bezierCurveTo(x+.5,top+h*.3,x-.5,top+h*.6,x+.3,g-3);}ctx.stroke();
    if(r()<.35){ctx.fillStyle=rgba('#000000',.45);ctx.beginPath();ctx.ellipse(d+3.5,top+h*(.2+r()*.6),1.2,2.4,0,0,TAU);ctx.fill();}
    // the top of each board catches the light
    ctx.fillStyle=rgba(C.rim,.45);ctx.fillRect(d+.4,top,6.2,.9);
    if(!town&&r()<.4){ctx.fillStyle=rgba('#3a4a2a',.5);ctx.fillRect(d+.4,g-8-r()*10,6.2,8);}}
  // two rails behind, showing in the gaps, with nail heads
  ctx.fillStyle=rgba('#000000',.3);for(const y of [g-30,yt+24])ctx.fillRect(A,y-3,B-A,6);
  ctx.fillStyle=rgba('#8a8070',.6);for(let d=Math.floor(w.d0/7)*7+3.5;d<w.d1;d+=7){if(d<A-4||d>B+4)continue;for(const y of [g-30,yt+24]){ctx.fillRect(d-.5,y-.5,1,1);}}
  if(town){// bills pasted on the boards: the bistro's, the house's and torn notices
    const bill=(d0,d1,y0,y1,fn)=>{if(d1<A||d0>B)return;ctx.save();ctx.translate(d0,y0);fn(d1-d0,y1-y0);ctx.restore();};
    bill(w.d0+8,w.d0+34,yt+18,yt+64,(bw,bh)=>{ctx.fillStyle='#5a1218';ctx.fillRect(0,0,bw,bh);ctx.fillStyle=rgba('#000000',.25);ctx.fillRect(0,bh*.82,bw,bh*.18);
      ctx.strokeStyle=C.gold;ctx.lineWidth=1.2;ctx.strokeRect(1.5,1.5,bw-3,bh-3);
      const lx=bw/2,ly=bh*.42;ctx.fillStyle='#0a0808';ctx.beginPath();ctx.moveTo(lx-3,ly-6);ctx.lineTo(lx,ly-9);ctx.lineTo(lx+3,ly-6);ctx.fill();ctx.fillStyle=C.goldL;ctx.fillRect(lx-2.6,ly-6,5.2,8);ctx.fillStyle='#0a0808';ctx.fillRect(lx-3,ly+2,6,1.4);
      EnvSigns.mark(ctx,'LANTERN',bw/2,bh*.72,4,C.gold,{hand:'lamp',x:.8});EnvSigns.mark(ctx,'BISTRO',bw/2,bh*.84,4,C.gold,{hand:'lamp',x:.8});});
    bill(w.d0+40,w.d0+66,yt+10,yt+48,(bw,bh)=>{ctx.fillStyle='#0c0c10';ctx.fillRect(0,0,bw,bh);EnvSigns.hMark(ctx,bw/2,bh*.4,bh*.44,C.gold);EnvSigns.mark(ctx,'HALLOWELL',bw/2,bh*.84,2.9,C.gold,{hand:'hall',x:.8});ctx.strokeStyle=rgba(C.gold,.6);ctx.lineWidth=.8;ctx.strokeRect(1,1,bw-2,bh-2);});
    bill(w.d0+68,w.d0+88,yt+36,yt+70,(bw,bh)=>{ctx.fillStyle='#d8ccb0';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(bw,2);ctx.lineTo(bw-2,bh*.7);ctx.lineTo(bw*.6,bh);ctx.lineTo(1,bh-2);ctx.closePath();ctx.fill();
      ctx.fillStyle=rgba('#2a2018',.75);for(let k=0;k<6;k++)ctx.fillRect(3,5+k*4,bw-8-(k%3)*3,1.2);ctx.fillStyle=rgba('#000000',.25);ctx.fillRect(0,0,bw,bh*.15);});
    bill(w.d0+14,w.d0+30,yt+70,yt+92,(bw,bh)=>{ctx.fillStyle='#c8b890';ctx.fillRect(0,0,bw,bh);ctx.fillStyle=rgba('#3a2a1a',.8);for(let k=0;k<4;k++)ctx.fillRect(2,3+k*4,bw-5,1);});
    // the wash of the street lamps on the bills, and the grime at the foot
    ctx.fillStyle=lin(ctx,0,yt,0,g,[[0,rgba('#ffcf86',.08)],[.6,rgba('#000000',0)],[1,rgba('#000000',.35)]]);ctx.fillRect(A,yt,B-A,h);}
  // the cap board along the top, lit
  ctx.fillStyle=town?'#140e11':'#2a2420';ctx.fillRect(A,yt-3,B-A,4);ctx.fillStyle=rgba(C.rim,.6);ctx.fillRect(A,yt-3,B-A,.8);
}
// ---------- the table out in the open: heavy oak on iron legs, a pewter tankard and a bottle on it ----------
function fieldTable(style){const T=S.table;if(!T||!T.on||T.state==='broken')return false;
  const Q=T.pts,bk=T.dep+TD,fr=T.dep-TD,lp=(a,b,u)=>({x:lerp(a.x,b.x,u),y:lerp(a.y,b.y,u)}),at=(q,d)=>P(q.x,q.y,d),seg=(a,b,w,col)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();};
  const la=lp(Q[0],Q[1],.08),lb=lp(Q[0],Q[1],.92),iron='#0a090c',ironL=rgba(C.rim,.35);ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  // the back legs and the stretcher
  seg(at(la,bk),at(Q[3],bk),3.4,iron);seg(at(lb,bk),at(Q[2],bk),3.4,iron);
  seg(at(lp(la,Q[3],.6),bk),at(lp(lb,Q[2],.6),bk),2,iron);seg(at(lp(la,Q[3],.6),fr),at(lp(la,Q[3],.6),bk),1.8,iron);seg(at(lp(lb,Q[2],.6),fr),at(lp(lb,Q[2],.6),bk),1.8,iron);
  // the top: oak planks, the grain running along, the edge toward the light bright
  const top=[at(Q[0],bk),at(Q[1],bk),at(Q[1],fr),at(Q[0],fr)];ctx.fillStyle=lin(ctx,0,top[0].y,0,top[3].y,[[0,'#2a1d16'],[1,'#3d2a1e']]);
  ctx.beginPath();ctx.moveTo(top[0].x,top[0].y);for(const q of top.slice(1))ctx.lineTo(q.x,q.y);ctx.closePath();ctx.fill();
  ctx.strokeStyle=rgba('#000000',.4);ctx.lineWidth=1.5;ctx.beginPath();for(const u of [.25,.5,.75]){const a=P(lerp(Q[0].x,Q[1].x,0),lerp(Q[0].y,Q[1].y,0),lerp(bk,fr,u)),b=P(Q[1].x,Q[1].y,lerp(bk,fr,u));ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);}ctx.stroke();
  ctx.strokeStyle=rgba(C.rim,.5);ctx.lineWidth=.99;ctx.beginPath();ctx.moveTo(top[0].x,top[0].y);ctx.lineTo(top[1].x,top[1].y);ctx.stroke();
  // the front: the apron board and the legs with a scroll at each knee
  const a0=at(Q[0],fr),a1=at(Q[1],fr);ctx.fillStyle='#24180f';ctx.beginPath();ctx.moveTo(a0.x,a0.y);ctx.lineTo(a1.x,a1.y);ctx.lineTo(a1.x,a1.y+5);ctx.lineTo(a0.x,a0.y+5);ctx.closePath();ctx.fill();
  ctx.fillStyle=rgba(C.rim,.4);ctx.fillRect(Math.min(a0.x,a1.x),a0.y,Math.abs(a1.x-a0.x),.8);
  seg(at(la,fr),at(Q[3],fr),3.6,iron);seg(at(lb,fr),at(Q[2],fr),3.6,iron);seg(at(lp(la,Q[3],.6),fr),at(lp(lb,Q[2],.6),fr),2.2,iron);
  for(const [q0,dir] of [[la,1],[lb,-1]]){const k=at(lp(q0,dir>0?Q[3]:Q[2],.18),fr);scroll(ctx,k.x+dir*4,k.y+2,3.6,dir,iron,1.4,1.2);scroll(ctx,k.x+dir*4,k.y+2,3.6,dir,rgba(C.gold,.55),.5,1.2);}
  seg(at(la,fr),at(Q[3],fr),.6,ironL);
  // what stands on it
  for(const q of T.props){const s=P(q.x,q.y,T.dep);ctx.save();ctx.translate(s.x,s.y);ctx.rotate(q.ang);
    if(q.kind==='mug'){ctx.fillStyle=lin(ctx,-3.5,0,3.5,0,[[0,'#3a3a40'],[.4,'#8a8a92'],[1,'#2a2a30']]);ctx.fillRect(-3.5,-4.5,7,9);ctx.fillStyle='#202026';ctx.fillRect(-3.8,-5.2,7.6,1.4);ctx.fillRect(-3.8,3.6,7.6,1.2);
      ctx.strokeStyle='#5a5a62';ctx.lineWidth=1.48;ctx.beginPath();ctx.arc(4,0,2.6,-Math.PI/2,Math.PI/2);ctx.stroke();ctx.fillStyle=rgba('#fff3e0',.6);ctx.fillRect(-1.5,-3.5,.8,7);}
    else{ctx.fillStyle='#0c1a12';ctx.beginPath();ctx.moveTo(-3,4);ctx.lineTo(-3,-1);ctx.lineTo(-1.2,-3.5);ctx.lineTo(-1.2,-8);ctx.lineTo(1.2,-8);ctx.lineTo(1.2,-3.5);ctx.lineTo(3,-1);ctx.lineTo(3,4);ctx.closePath();ctx.fill();
      ctx.fillStyle=C.gold;ctx.fillRect(-1.3,-8.5,2.6,2.4);ctx.fillStyle='#e8dcc0';ctx.fillRect(-2.6,0,5.2,2.8);ctx.fillStyle=rgba('#ffffff',.35);ctx.fillRect(-2,-2.5,.7,5);}
    ctx.restore();}
  ctx.restore();return true;}
// ---------- Hallowell's crates: stained boards and cleats, what is in them cut through a plate in pale paint ----------
// One sheet of their faces (CRATE: where each is on it), made once: the painter of the line lays them on the car (cargo), and the solid places take the
// same sheet (spike/three/crates.js). CARGO: what is lashed down the far side of the family's flatcars, the same at both stations and on the line: which car
// (0 the first behind the engine), how far back from its front its middle is, how high it stands, its width and height, its face. All are CARGO_D deep, at the far rail.
const CRATE={a:[0,0,512,160],b:[512,0,512,160],c:[0,160,512,160],top:[512,160,512,160],end:[0,320,192,192],end2:[192,320,192,192],raw:[384,320,512,160]};
const CARGO=[[0,52,0,64,18,'a'],[0,52,18,64,18,'b'],[0,54,36,58,16,'c'],[0,186,0,64,18,'c'],[0,184,18,64,18,'a'],[0,258,0,64,18,'b'],[1,60,0,64,18,'a'],[1,62,18,60,18,'c'],[1,150,0,64,18,'c'],[1,150,18,64,18,'a'],[1,147,36,58,16,'b'],[1,236,0,64,18,'a']],CARGO_D=14;
let SHEET=null;
function crateSheet(){if(SHEET){
    // (as a picture, once it is in with the old line's: env_pics.js; on the same sheet, so that the crates in the round wear it too)
    if(!SHEET.pic){const A=EnvLook.pic&&EnvLook.pic('tunnel');if(A&&A.im.crates){SHEET.pic=true;const g=SHEET.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.drawImage(A.im.crates,0,0,1024,512);g.restore();}}
    return SHEET;}const cv=SHEET=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d'),S=EnvSigns,PALE='#e6d6a4';
  const wood=(k,rows,seed,fn)=>{const [x,y,w,h]=CRATE[k],r=rng(seed);g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();const bh=h/rows;
    for(let i=0;i<rows;i++){g.fillStyle=mix('#4b4029','#5f5034',r());g.fillRect(0,i*bh,w,bh);for(let j=0;j<16;j++){const yy=(i+r())*bh,a=r()*w*.6,b=a+w*(.15+.5*r());g.strokeStyle=rgba(r()<.6?'#2a2214':'#7d6a44',.10+.22*r());g.lineWidth=.8+r()*1.4;g.beginPath();g.moveTo(a,yy);g.quadraticCurveTo((a+b)/2,yy+(r()-.5)*7,b,yy+(r()-.5)*4);g.stroke();}
      if(r()<.8){const a=30+r()*(w-60),b=(i+.5)*bh;g.strokeStyle=rgba('#2a2012',.55);g.lineWidth=1.6;for(const q of [3,6]){g.beginPath();g.ellipse(a,b,q*1.6,q*.8,0,0,TAU);g.stroke();}}
      g.fillStyle='#120e08';g.fillRect(0,(i+1)*bh-2.4,w,2.8);g.fillStyle=rgba('#a08a5c',.30);g.fillRect(0,i*bh+1,w,1.4);}
    if(fn)fn(w,h,r);
    // (years of being dragged about: scuffs, damp at the foot)
    for(let i=0;i<18;i++){g.strokeStyle=rgba(r()<.5?'#a8946a':'#1a140c',.16+.2*r());g.lineWidth=1+r()*2;const a=r()*w,b=r()*h;g.beginPath();g.moveTo(a,b);g.lineTo(a+(r()-.5)*70,b+(r()-.5)*18);g.stroke();}
    g.fillStyle=lin(g,0,h*.55,0,h,[[0,rgba('#0a0806',0)],[1,rgba('#0a0806',.42)]]);g.fillRect(0,0,w,h);g.restore();};
  const cleat=(x,w,h)=>{g.fillStyle='#6a5938';g.fillRect(x,0,w,h);g.fillStyle=rgba('#c0a874',.35);g.fillRect(x,0,2.4,h);g.fillStyle='#17120a';g.fillRect(x+w-2.6,0,2.8,h);for(const y of [.12,.38,.62,.88])for(const u of [.32,.68]){g.fillStyle='#16130e';g.beginPath();g.arc(x+w*u,h*y,2.6,0,TAU);g.fill();g.fillStyle=rgba('#c8c0a8',.5);g.fillRect(x+w*u-1.4,h*y-1.6,1.6,1.2);}};
  const fit=(t,size,wd)=>S.fit(t,size,wd,{hand:'works'}),put=(t,x,y,size,wd,o)=>{const f=fit(t,size,wd);S.stencil(g,t,x,y,f.size,(o&&o.col)||PALE,{x:f.x,wear:.3,a:.94,seed:7,...o});};
  const face=(k,seed,fn)=>wood(k,4,seed,(w,h,r)=>{cleat(8,38,h);cleat(w-46,38,h);fn(w,h,r);});
  face('a',11,(w,h)=>{put('HALLOWELL',w/2,82,58,390);put('ARMS COMPANY',w/2,130,28,300,{seed:9});});
  face('b',23,(w,h)=>{put('HALLOWELL',w/2,82,58,390,{seed:3});put('ARMS COMPANY',w/2,130,28,300,{seed:4});
    // (what the ledger says became of it, stamped on before it left)
    g.save();g.translate(w*.52,h*.52);g.rotate(-.13);g.strokeStyle=rgba('#c2452e',.95);g.lineWidth=6;g.strokeRect(-178,-34,356,68);const f=fit('LOST IN TRANSIT',44,326);g.fillStyle=rgba('#2a1c10',.55);g.fillRect(-174,-30,348,60);S.stencil(g,'LOST IN TRANSIT',0,21,f.size,'#dc5438',{x:f.x,wear:.25,a:.98,seed:5,bridge:false});g.restore();});
  face('c',37,(w,h)=>{g.save();g.translate(104,h*.5);S.stencil(g,'H',0,40,82,PALE,{wear:.3,seed:2,bridge:false});g.restore();put('GUARDIAN NINE',w*.61,76,38,268,{seed:6});put('24 PISTOLS',w*.61,126,30,210,{seed:8});});
  wood('top',5,41,(w,h)=>{cleat(60,34,h);cleat(w-94,34,h);});wood('raw',4,53,(w,h)=>{cleat(8,38,h);cleat(w-46,38,h);});
  const end=(k,seed,fn)=>wood(k,4,seed,(w,h)=>{g.strokeStyle='#6a5938';g.lineWidth=22;g.strokeRect(11,11,w-22,h-22);g.strokeStyle='#17120a';g.lineWidth=2;g.strokeRect(22,22,w-44,h-44);fn(w,h);});
  end('end',61,(w,h)=>S.stencil(g,'H',w/2,h/2+42,84,PALE,{wear:.3,seed:4,bridge:false}));end('end2',67,(w,h)=>{put('NO 24',w/2,86,34,124);put('KEEP DRY',w/2,132,26,124,{seed:3});});
  return cv;}
// the line's painter lays them on the car: at(car, back) the screen's x of a place on it; q the ground's own projection; d0 the near face's depth; only: one car's alone
function cargo(c,at,q,g,d0,only){const T=crateSheet(),dx=CARGO_D*PSX,dy=CARGO_D*PSY;for(const [car,back,y,w,h,k] of CARGO){if(only!=null&&car!==only)continue;const x=at(car,back)-w/2,p=q(x,g-y,d0),f=CRATE[k],t=CRATE.top,e=CRATE.end;
    if(!y){c.fillStyle=rgba('#000000',.4);c.beginPath();c.moveTo(p.x-3,p.y+2);c.lineTo(p.x+w+2,p.y+2);c.lineTo(p.x+w+dx+3,p.y-dy);c.lineTo(p.x+dx,p.y-dy);c.fill();}
    c.save();c.transform(1,0,-dx/dy,1,0,0);c.translate((dx/dy)*(p.y-h),0);c.drawImage(T,...t,p.x,p.y-h-dy,w,dy);c.fillStyle=rgba('#120a04',.38);c.fillRect(p.x,p.y-h-dy,w,dy);c.restore();
    c.save();c.transform(1,-dy/dx,0,1,0,(p.x+w)*dy/dx);c.drawImage(T,...e,p.x+w,p.y-h,dx,h);c.fillStyle=rgba('#050406',.5);c.fillRect(p.x+w,p.y-h,dx,h);c.restore();
    c.drawImage(T,...f,p.x,p.y-h,w,h);c.fillStyle=rgba('#120a04',.46);c.fillRect(p.x,p.y-h,w,h);c.strokeStyle='#0a0806';c.lineWidth=1.5;c.strokeRect(p.x,p.y-h,w,h);c.strokeStyle=rgba('#c9b98a',.3);c.lineWidth=1.5;c.beginPath();c.moveTo(p.x,p.y-h);c.lineTo(p.x+w,p.y-h);c.stroke();}
  // the straps over each stack
  const tops=new Map();for(const [car,back,y,w,h] of CARGO){if(only!=null&&car!==only)continue;const k=car+'|'+Math.round(back/20),t=tops.get(k)||{car,back,top:0};t.top=Math.max(t.top,y+h);tops.set(k,t);}for(const t of tops.values())for(const o of [-15,15]){const p=q(at(t.car,t.back)+o,g,d0);c.strokeStyle='#0c0a09';c.lineWidth=1.8;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x,p.y-t.top);c.lineTo(p.x+dx,p.y-t.top-dy);c.stroke();}}
return{divPlane,divFace,plankFence,fieldTable,CRATE,CARGO,CARGO_D,crateSheet,cargo};
})();
// ===== ENV PROPS END =====
