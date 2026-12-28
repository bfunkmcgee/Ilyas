// ===== ENV DINING =====
// The Lantern Bistro's dining room: Qadir's floor. Oxblood damask over dark panelling inlaid with the gold vine; tall arched
// windows onto Lamplight Street at night, half-curtained in red velvet; the bistro's name in gilt on black glass over the kitchen
// door; a long bar of dark wood and brass with its bottles lit from below and a gilt mirror; herringbone parquet and a red rug;
// brass lanterns hung low over marble tables.
(()=>{const E=EnvLook,{C,pp,poly,line,rect,lin,rad,rgba,mix,glow,beam,haze,scroll,windowPane,bricks,stars,rng,lerp,clamp,TAU}=E;
const vine=(c,pts,o)=>E.vine(c,pts,Object.assign({step:1},o));
const FAR=236,yB=()=>GB-FAR*PSY,OX=()=>FAR*PSX;
const WIN=[[150,300]],DOORX=()=>DINING_DOOR.x+OX();
function floorT(c){c.transform(1,0,PSX,-PSY,0,GB);}
function tile(w,h,sc,fn){const cv=document.createElement('canvas');cv.width=w*sc;cv.height=h*sc;const c=cv.getContext('2d');c.scale(sc,sc);fn(c,w,h);return cv;}
function pattern(c,cv,sc){const p=c.createPattern(cv,'repeat');if(p.setTransform)p.setTransform(new DOMMatrix().scale(1/sc));return p;}
// ---------- patterns ----------
// ---------- surfaces (EnvTex makes them pixel by pixel, once) ----------
const TX=()=>EnvTex;
function pat(c,cv,unitsPerPx,rot){const p=c.createPattern(cv,'repeat');if(p.setTransform){let m=new DOMMatrix();if(rot)m=m.rotate(rot);p.setTransform(m.scale(unitsPerPx));}return p;}
const MAHOG={dark:'#120705',mid:'#2e140b',light:'#55271a',rings:7,sharp:3},WALNUT={dark:'#140b06',mid:'#30190d',light:'#583118',rings:9,sharp:4};
// a raised panel of dark wood: frame with the grain across, field with the grain up, bevels lit from above, a varnish sheen
function woodPanel(c,x,y,w,h,o){o=o||{};const wd=TX().wood(o.seed||21,512,128,o.wood||MAHOG),wv=TX().wood((o.seed||21)+1,512,128,o.wood||MAHOG);
  c.save();c.fillStyle=pat(c,wd,.16);c.fillRect(x,y,w,h);
  const b=o.bevel||4,fx=x+b,fy=y+b,fw=w-2*b,fh=h-2*b;
  // the bevels: top and left catch the light, bottom and right fall away
  c.fillStyle=rgba('#ffcf9a',.14);c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.lineTo(fx+fw,fy);c.lineTo(fx,fy);c.closePath();c.fill();
  c.fillStyle=rgba('#ffcf9a',.07);c.beginPath();c.moveTo(x,y);c.lineTo(fx,fy);c.lineTo(fx,fy+fh);c.lineTo(x,y+h);c.closePath();c.fill();
  c.fillStyle=rgba('#000000',.5);c.beginPath();c.moveTo(x,y+h);c.lineTo(x+w,y+h);c.lineTo(fx+fw,fy+fh);c.lineTo(fx,fy+fh);c.closePath();c.fill();
  c.fillStyle=rgba('#000000',.35);c.beginPath();c.moveTo(x+w,y);c.lineTo(x+w,y+h);c.lineTo(fx+fw,fy+fh);c.lineTo(fx+fw,fy);c.closePath();c.fill();
  // the field, the grain running up it
  c.fillStyle=pat(c,wv,.16,90);c.fillRect(fx,fy,fw,fh);
  c.fillStyle=lin(c,0,fy,0,fy+fh,[[0,rgba('#000000',.05)],[1,rgba('#000000',.3)]]);c.fillRect(fx,fy,fw,fh);
  // varnish: a soft band of reflected light across the upper part of the field
  c.fillStyle=lin(c,fx,0,fx+fw,0,[[0,rgba('#ffd8b0',0)],[.35,rgba('#ffd8b0',.07)],[.5,rgba('#ffd8b0',.12)],[.65,rgba('#ffd8b0',.05)],[1,rgba('#ffd8b0',0)]]);c.fillRect(fx,fy,fw,fh*.6);
  if(o.inlay){c.strokeStyle=rgba(C.gold,.55);c.lineWidth=1.01;c.strokeRect(fx+3,fy+3,fw-6,fh-6);c.fillStyle=C.gold;for(const [qx,qy] of [[fx+3,fy+3],[fx+fw-3,fy+3],[fx+3,fy+fh-3],[fx+fw-3,fy+fh-3]]){c.beginPath();c.arc(qx,qy,.9,0,TAU);c.fill();}}
  c.strokeStyle=rgba('#000000',.6);c.lineWidth=1.51;c.strokeRect(x+.3,y+.3,w-.6,h-.6);c.restore();}
// a moulding run along the wall: a profile of light and dark bands top to bottom
function moulding(c,x0,x1,y,bands){let yy=y;for(const [h,col] of bands){c.fillStyle=col;c.fillRect(x0,yy,x1-x0,h);yy+=h;}return yy;}
// ---------- the gilt (since his three pictures of the room, Dec 28) ----------
// a leaf of the inlay, from (x,y) along ang
function leafAt(c,x,y,ang,L,w){c.save();c.translate(x,y);c.rotate(ang);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.45,-w,L,0);c.quadraticCurveTo(L*.45,w,0,0);c.fill();c.restore();}
// a spray of the vine let into a panel: two stems up from one root, mirrored, leaves down both sides of each, a bud at each tip.
// (x,y) the middle of its foot, w across and h up; a how bright (the panels stand behind the fighters' heads: kept low there)
function spray(c,x,y,w,h,a){c.save();c.translate(x,y);c.globalAlpha=a;c.lineCap='round';const g=lin(c,0,-h,0,0,[[0,C.goldL],[.45,C.gold],[1,C.goldD]]);c.strokeStyle=g;c.fillStyle=g;
  for(const s of [-1,1]){const B=[[0,0],[s*w*.6,-h*.04],[s*w*.4,-h*.6],[s*w*.4,-h]],at=(t,k)=>{const u=1-t;return u*u*u*B[0][k]+3*u*u*t*B[1][k]+3*u*t*t*B[2][k]+t*t*t*B[3][k];},
      dt=(t,k)=>{const u=1-t;return 3*u*u*(B[1][k]-B[0][k])+6*u*t*(B[2][k]-B[1][k])+3*t*t*(B[3][k]-B[2][k]);};
    c.lineWidth=1.55;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(B[1][0],B[1][1],B[2][0],B[2][1],B[3][0],B[3][1]);c.stroke();
    const n=5;for(let i=1;i<=n;i++){const t=.08+i*.88/n,ang=Math.atan2(dt(t,1),dt(t,0)),L=h*(.29-.018*i);for(const e of (i===n?[0]:[-1,1]))leafAt(c,at(t,0),at(t,1),ang+e*.8,e*s>0?L*.7:L,h*.082);}}
  leafAt(c,0,1,-Math.PI/2,h*.34,h*.06);c.restore();}
// a pilaster of the same mahogany against the wall: a gold line let in round its face, a stem of the vine climbing it with its leaves
// in pairs, a carved head and a foot; gap: the heights a sconce covers, where the stem stops short of it
function pilaster(c,x,w,gap){const yb=yB(),y0=50,y1=yb-70,wd=TX().wood(57,512,128,MAHOG),x0=x-w/2;
  c.fillStyle=rgba('#000000',.4);c.fillRect(x0+2,y0,w+2,y1-y0);
  c.fillStyle=pat(c,wd,.16,90);c.fillRect(x0,y0,w,y1-y0);c.fillStyle=lin(c,x0,0,x0+w,0,[[0,rgba('#ffcf9a',.2)],[.08,rgba('#000000',.1)],[.8,rgba('#000000',.3)],[1,rgba('#000000',.62)]]);c.fillRect(x0,y0,w,y1-y0);
  c.fillStyle=lin(c,0,y0,0,y1,[[0,rgba('#000000',.5)],[.3,rgba('#000000',.1)],[1,rgba('#000000',0)]]);c.fillRect(x0,y0,w,y1-y0);
  c.strokeStyle=rgba(C.gold,.5);c.lineWidth=1.05;c.strokeRect(x0+3.5,y0+15,w-7,y1-y0-23);
  // the climbing stem
  const a0=y1-12,a1=y0+22,on=y=>!gap||y<gap[0]||y>gap[1],g=lin(c,0,a1,0,a0,[[0,C.gold],[.5,'#c4983e'],[1,C.goldD]]);c.save();c.globalAlpha=.66;c.strokeStyle=g;c.fillStyle=g;c.lineWidth=1.52;c.lineCap='round';
  c.beginPath();let pen=false;for(let y=a0;y>=a1;y-=2){const sx=x+Math.sin(y*.11)*.9;if(!on(y)){pen=false;continue;}pen?c.lineTo(sx,y):c.moveTo(sx,y);pen=true;}c.stroke();
  for(let y=a0-5,i=0;y>a1+4;y-=8.2,i++){if(!on(y)||!on(y-7))continue;const k=1-.35*(a0-y)/(a0-a1),sx=x+Math.sin(y*.11)*.9;for(const s of [-1,1])leafAt(c,sx,y,-Math.PI/2+s*.62,8.4*k,1.7*k);}
  leafAt(c,x,a1+3,-Math.PI/2,9,1.8);c.restore();
  // its head: two scrolls under a slab; its foot
  c.fillStyle=pat(c,wd,.16);c.fillRect(x0-3,y0-2,w+6,6);c.fillRect(x0-2,y1-5,w+4,5);c.fillStyle=rgba('#ffcf9a',.28);c.fillRect(x0-3,y0-2,w+6,1);c.fillRect(x0-2,y1-5,w+4,1);c.fillStyle=rgba('#000000',.45);c.fillRect(x0-3,y0+3,w+6,1.2);
  for(const s of [-1,1])scroll(c,x+s*(w/2-5),y0+9.5,4,s,rgba(C.gold,.85),1.2,1.4);c.fillStyle=lin(c,0,y0+3.4,0,y0+5,[[0,C.goldL],[1,C.goldD]]);c.fillRect(x0-1,y0+3.6,w+2,1.4);}
// a coffer of the ceiling: a sunk square of pressed copper-gold between the beams, a flower at its middle and a leaf to each corner,
// lit from the lamps under it
function coffer(c,x,y,w,h){const cx=x+w/2,cy=y+h/2;c.fillStyle='#0e0604';c.fillRect(x,y,w,h);
  c.fillStyle=lin(c,0,y,0,y+h,[[0,'#2a150b'],[1,'#190b06']]);c.fillRect(x+3,y+3,w-6,h-6);
  // the moulding's four faces: those that look down catch the light
  c.fillStyle=rgba('#ffb070',.2);c.fillRect(x+3,y+3,w-6,1.5);c.fillStyle=rgba('#ffb070',.1);c.fillRect(x+3,y+3,1.5,h-6);c.fillStyle=rgba('#000000',.5);c.fillRect(x+3,y+h-4.5,w-6,1.5);c.fillRect(x+w-4.5,y+3,1.5,h-6);
  c.strokeStyle=rgba(C.gold,.34);c.lineWidth=1.05;c.strokeRect(x+8,y+8,w-16,h-16);
  c.save();c.translate(cx,cy);const col=rgba('#d89a52',.3);c.fillStyle=col;c.strokeStyle=col;c.lineWidth=1.2;c.lineCap='round';
  for(let i=0;i<8;i++){const a=i/8*TAU;leafAt(c,Math.cos(a)*2.5,Math.sin(a)*2,a,i%2?8:10.5,2.5);}
  // to each side a stem that rolls over and back, a leaf at each turn, mirrored
  const e=w/2-15;for(const s of [-1,1])for(const v of [-1,1]){c.beginPath();c.moveTo(s*13,0);c.bezierCurveTo(s*19,v*13,s*(e-9),v*13,s*(e-3),v*5.5);c.stroke();leafAt(c,s*17,v*5,Math.atan2(v*1.1,s*.35),6.5,1.8);leafAt(c,s*22,v*8.4,Math.atan2(-v*.55,s),9,2);leafAt(c,s*(e-8),v*9,Math.atan2(v*.35,s),8,1.9);leafAt(c,s*(e-3),v*5.5,Math.atan2(-v,s*.4),5.5,1.6);}
  for(const s of [-1,1]){leafAt(c,s*(e-6),0,s>0?0:Math.PI,10,2.2);}
  c.fillStyle=rgba('#ffcf86',.45);c.beginPath();c.arc(0,0,2.2,0,TAU);c.fill();c.restore();}
// the polish on the boards: the back wall given back in them, upside down, soft, going as it comes toward us. Read off the wall as
// it has just been painted, at a third of a pixel a unit, so its lights run together (a canvas that cannot be read goes without)
function polish(c,X0,X1,yb){const cn=c.canvas;if(!cn||!c.getTransform||typeof document==='undefined')return;const m=c.getTransform();if(!(m.a>0))return;
  const up=190,vx0=Math.max(X0,-m.e/m.a),vx1=Math.min(X1,(cn.width-m.e)/m.a),w=vx1-vx0;if(!(w>10))return;
  const s=document.createElement('canvas');s.width=Math.round(w/3);s.height=Math.round(up/5);const g=s.getContext('2d');if(!g||!g.drawImage)return;g.imageSmoothingQuality='high';
  try{g.drawImage(cn,vx0*m.a+m.e,(yb-up)*m.d+m.f,w*m.a,up*m.d,0,0,s.width,s.height);}catch(e){return;}
  // (only what is lit: the brown of the panelling is taken off, or the whole floor comes up red; and it goes with how far up the wall it was)
  try{const I=g.getImageData(0,0,s.width,s.height),d=I.data;for(let i=0;i<d.length;i+=4){const v=((i>>2)/s.width|0)/s.height;d[i]=Math.max(0,d[i]-62)*1.15;d[i+1]=Math.max(0,d[i+1]-34)*1.15;d[i+2]=Math.max(0,d[i+2]-26)*1.15;d[i+3]=255*v*v*(.35+.65*v);}g.putImageData(I,0,0);}catch(e){return;}
  c.save();c.globalCompositeOperation='lighter';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.translate(0,2*yb);c.scale(1,-1);
  for(const [a,k] of [[.62,1],[.3,1.3]]){c.globalAlpha=a;c.drawImage(s,vx0,yb-up*k,w,up*k);}c.restore();}
// ---------- the view out of a window: Lamplight Street at night, wet ----------
// one picture behind both windows, so the city runs on from one to the other: the Sprawl's green pipes over the roofs across the way,
// climbing to SkyTier in the second window, the houses with their lamps lit, a street lamp, the rain
const VIEW={x0:118,x1:440,y0:78,y1:230,px:331};
function streetView(c,x,y,w,h,seed){const r=rng(seed),V=VIEW,vh=V.y1-V.y0,vw=V.x1-V.x0;
  c.fillStyle=lin(c,0,V.y0,0,V.y0+vh*.7,[[0,'#060a10'],[.5,'#0e1a20'],[1,'#2a3a38']]);c.fillRect(x,y,w,h);
  E.sprawl(c,-270,V.px,500,168,90,{S:.9,hour:'night',far:.06,lit:1.3,seed:219,hazeCol:'#22343a',hazeA:.5,hazeH:40});
  // (the glass lit from inside, seen through the wet: a breath of its own green round the shaft)
  glow(c,V.px,118,50,'#2f9f80',.3);glow(c,V.px-120,150,90,'#2f9f80',.2,.6);
  // the houses across the way: their roofs just over the curtain, chimneys, warm windows
  {const q=rng(4177),fb=V.y0+vh*.82;let bx=V.x0-6;while(bx<V.x1){const bw=20+q()*24,bt=V.y0+vh*(.5+q()*.1),col=mix('#0a0a10','#141119',q());c.fillStyle=col;
      if(q()<.5){c.beginPath();c.moveTo(bx,fb);c.lineTo(bx,bt);c.lineTo(bx+bw/2,bt-9-q()*5);c.lineTo(bx+bw,bt);c.lineTo(bx+bw,fb);c.closePath();c.fill();}else{c.fillRect(bx,bt,bw,fb-bt);c.fillRect(bx+bw*.68,bt-6,3.6,7);}
      for(let wy=bt+7;wy<fb-6;wy+=11)for(let wx=bx+4;wx<bx+bw-5;wx+=8.5){const l=q()<.42;c.fillStyle=l?rgba('#ffc477',.6+q()*.35):rgba('#1c2430',.8);c.fillRect(wx,wy,3.4,5.4);if(l){c.fillStyle=rgba('#3a1010',.6);c.fillRect(wx+1.2,wy,1,5.4);}}
      bx+=bw+.6;}}
  for(const lx of [212,372]){c.fillStyle='#08070b';c.fillRect(lx-.8,V.y0+vh*.5,1.6,vh*.4);glow(c,lx,V.y0+vh*.5,11,'#fff0cc',.9);glow(c,lx,V.y0+vh*.5,42,'#ffb866',.32);}
  // rain through the lamps' light, slanting, and beads of it standing on the glass
  c.strokeStyle=rgba('#cfe0e8',.11);c.lineWidth=1.02;c.beginPath();for(let i=0;i<46;i++){const rx=x+r()*w,ry=y+r()*h,len=6+r()*13;c.moveTo(rx,ry);c.lineTo(rx-len*.16,ry+len);}c.stroke();
  for(let i=0;i<46;i++){c.fillStyle=rgba('#ffe6c0',.18+r()*.24);c.beginPath();c.arc(x+r()*w,y+r()*h,.35+r()*.5,0,TAU);c.fill();}}
// velvet hanging in folds: each fold lit on its crest, dark in its trough, the nap catching the light low down
function velvet(c,x0,y0,x1,y1,o){o=o||{};const n=o.folds||Math.max(3,Math.round((x1-x0)/7)),fw=(x1-x0)/n,base=o.col||'#5a0c16',r=rng(o.seed||3);
  for(let i=0;i<n;i++){const fx=x0+i*fw,sw=fw*(.9+r()*.25);c.fillStyle=lin(c,fx,0,fx+sw,0,[[0,mix(base,'#000000',.7)],[.35,mix(base,'#ff9a8a',.18)],[.5,mix(base,'#ffb0a0',.28)],[.7,mix(base,'#000000',.25)],[1,mix(base,'#000000',.75)]]);
    c.beginPath();c.moveTo(fx,y0);c.lineTo(fx+sw,y0);c.lineTo(fx+sw+(r()-.5)*1.5,y1);c.lineTo(fx+(r()-.5)*1.5,y1);c.closePath();c.fill();}
  c.fillStyle=lin(c,0,y0,0,y1,[[0,rgba('#000000',.35)],[.3,rgba('#000000',0)],[1,rgba('#000000',.25)]]);c.fillRect(x0,y0,x1-x0,y1-y0);}
// a tall arched window: a deep moulded reveal, a sunburst fanlight, the street through the glass, a velvet café curtain on a brass rod
function archWindow(c,x0,y0,x1,y1,seed){const w=x1-x0,ar=w/2,yc=y0+ar,cx=(x0+x1)/2,wd=TX().wood(seed,512,128,WALNUT);
  const archPath=(m)=>{c.beginPath();c.moveTo(x0-m,y1+(m>0?6:0));c.lineTo(x0-m,yc);c.arc(cx,yc,ar+m,Math.PI,0);c.lineTo(x1+m,y1+(m>0?6:0));c.closePath();};
  // the architrave: moulded wood, lit along its upper curve
  archPath(12);c.fillStyle=pat(c,wd,.14);c.fill();archPath(12);c.fillStyle=rgba('#000000',.35);c.fill();
  c.strokeStyle=rgba('#ffcf9a',.22);c.lineWidth=1;c.beginPath();c.arc(cx,yc,ar+11,Math.PI*1.05,Math.PI*1.95);c.stroke();
  c.strokeStyle=rgba(C.gold,.75);c.lineWidth=1.07;c.beginPath();c.arc(cx,yc,ar+6,Math.PI,0);c.stroke();c.beginPath();c.moveTo(x0-6,yc);c.lineTo(x0-6,y1);c.moveTo(x1+6,yc);c.lineTo(x1+6,y1);c.stroke();
  archPath(4);c.fillStyle='#0a0505';c.fill();
  c.save();archPath(0);c.clip();streetView(c,x0,y0,w,y1-y0,seed);
  // the glass: the room's warm light reflected faintly, a sheen across it
  c.fillStyle=rgba('#ffcf86',.05);c.fillRect(x0,y0,w,y1-y0);c.fillStyle=lin(c,x0,y0,x1,y1,[[0,rgba('#ffffff',0)],[.45,rgba('#ffffff',.05)],[.5,rgba('#ffffff',.09)],[.56,rgba('#ffffff',.04)],[1,rgba('#ffffff',0)]]);c.fillRect(x0,y0,w,y1-y0);c.restore();
  // the sash: wood bars, the sunburst
  c.strokeStyle='#170b08';c.lineWidth=4;archPath(0);c.stroke();
  c.strokeStyle='#1e0f0a';c.lineWidth=2;c.beginPath();c.moveTo(x0,yc);c.lineTo(x1,yc);c.moveTo(cx,yc);c.lineTo(cx,y1);for(let k=1;k<6;k++){const a=Math.PI+k*Math.PI/6;c.moveTo(cx,yc);c.lineTo(cx+Math.cos(a)*ar,yc+Math.sin(a)*ar);}
  for(const f of [.45,.72]){c.moveTo(x0,lerp(yc,y1,f));c.lineTo(x1,lerp(yc,y1,f));}c.stroke();
  c.strokeStyle=rgba('#ffcf9a',.18);c.lineWidth=.5;c.beginPath();c.moveTo(x0+1,yc-1);c.lineTo(x1-1,yc-1);c.stroke();
  c.fillStyle='#170b08';c.beginPath();c.arc(cx,yc,ar*.22,Math.PI,0);c.fill();c.fillStyle=lin(c,cx-ar*.12,0,cx+ar*.12,0,[[0,C.goldD],[.5,C.goldL],[1,C.goldD]]);c.beginPath();c.arc(cx,yc-.5,ar*.12,Math.PI,0);c.fill();
  // the keystone, carved
  c.fillStyle=pat(c,wd,.14);c.beginPath();c.moveTo(cx-7,y0-16);c.lineTo(cx+7,y0-16);c.lineTo(cx+5,y0+2);c.lineTo(cx-5,y0+2);c.closePath();c.fill();
  c.fillStyle=rgba('#ffcf9a',.2);c.fillRect(cx-7,y0-16,14,1);vine(c,[{x:cx,y:y0-13},{x:cx,y:y0-1}],{w:.5,amp:1.2,wave:5,leaf:1.4,every:2,seed,shadow:false});
  // the café curtain: brass rod with finials, velvet in folds, a gold bullion fringe (its lining behind it, or the city shows between the folds)
  const ry=lerp(yc,y1,.5);c.fillStyle='#1c0408';c.fillRect(x0-2,ry+1,w+4,y1-ry-1);velvet(c,x0-2,ry+1,x1+2,y1,{seed,col:'#560b14',folds:9});
  c.fillStyle='#160806';for(let x=x0-2;x<=x1+2;x+=(w+4)/9){c.beginPath();c.arc(x,ry+1.5,1.4,0,TAU);c.fill();}
  c.fillStyle=lin(c,0,ry-2.4,0,ry+.6,[[0,C.goldL],[.5,C.gold],[1,C.goldDD]]);c.fillRect(x0-8,ry-2.2,w+16,2.6);
  for(const ex of [x0-8,x1+8]){c.fillStyle=rad(c,ex-.6,ry-1.6,.2,2.6,[[0,C.goldL],[1,C.goldD]]);c.beginPath();c.arc(ex,ry-.9,2.4,0,TAU);c.fill();}
  c.fillStyle=lin(c,0,y1-4,0,y1,[[0,C.gold],[1,C.goldD]]);for(let x=x0-2;x<=x1+2;x+=1.6)c.fillRect(x,y1-3.6,.9,3.6);c.fillStyle=rgba('#000000',.4);c.fillRect(x0-2,y1-4.2,w+4,.7);
  // the sill: polished wood, a bright nosing, a shadow under it
  c.fillStyle=pat(c,wd,.14);c.fillRect(x0-14,y1,w+28,7);c.fillStyle=rgba('#ffcf9a',.35);c.fillRect(x0-14,y1,w+28,.9);c.fillStyle=rgba('#000000',.5);c.fillRect(x0-14,y1+6,w+28,1);
  c.fillStyle=lin(c,0,y1+7,0,y1+18,[[0,rgba('#000000',.4)],[1,rgba('#000000',0)]]);c.fillRect(x0-12,y1+7,w+24,11);}
// a wall sconce: a gilt backplate and arm, a tulip of frosted glass; its light fans up and down the wallpaper
function sconce(c,x,y){c.save();c.globalCompositeOperation='lighter';
  for(const [dir,len,a] of [[-1,90,.13],[1,60,.09]]){c.fillStyle=lin(c,0,y,0,y+dir*len,[[0,rgba('#ffc27a',a)],[1,rgba('#ffc27a',0)]]);c.beginPath();c.moveTo(x-4,y);c.quadraticCurveTo(x-34,y+dir*len*.5,x-46,y+dir*len);c.lineTo(x+46,y+dir*len);c.quadraticCurveTo(x+34,y+dir*len*.5,x+4,y);c.closePath();c.fill();}
  c.restore();glow(c,x,y-4,60,'#ffb060',.2);glow(c,x,y-2,96,'#c8402a',.2);
  c.fillStyle=lin(c,x-3,0,x+3,0,[[0,C.goldDD],[.5,C.goldL],[1,C.goldD]]);c.beginPath();c.ellipse(x,y+14,3,5,0,0,TAU);c.fill();
  c.strokeStyle=C.goldD;c.lineWidth=1.6;c.beginPath();c.moveTo(x,y+12);c.quadraticCurveTo(x+1,y+4,x,y);c.stroke();scroll(c,x-2,y+10,3,-1,C.gold,.8,1.2);scroll(c,x+2,y+10,3,1,C.gold,.8,1.2);
  c.fillStyle=C.goldD;c.fillRect(x-4,y+11,8,3);c.fillStyle=lin(c,0,y-9,0,y+1,[[0,'#fff6e0'],[.6,'#ffd9a0'],[1,'#ffb866']]);c.beginPath();c.moveTo(x-5,y-9);c.quadraticCurveTo(x,y-11,x+5,y-9);c.lineTo(x+3,y+1);c.lineTo(x-3,y+1);c.closePath();c.fill();
  c.strokeStyle=rgba('#ffffff',.5);c.lineWidth=.8;c.beginPath();c.moveTo(x-3,y-8);c.lineTo(x-2,y);c.stroke();glow(c,x,y-4,22,'#ffd8a0',.6);}
// a framed picture: a carved gilt frame, a night river under the tower, varnish catching the light
function picture(c,x,y,w,h){const fr=7;c.fillStyle=rgba('#000000',.5);c.fillRect(x-fr+2,y-fr+3,w+2*fr,h+2*fr);
  c.fillStyle=lin(c,x-fr,y-fr,x+w+fr,y+h+fr,[[0,C.goldL],[.3,C.gold],[.6,C.goldD],[1,C.goldDD]]);c.fillRect(x-fr,y-fr,w+2*fr,h+2*fr);
  c.strokeStyle=rgba('#3a2a0a',.6);c.lineWidth=.6;c.strokeRect(x-fr+2,y-fr+2,w+2*fr-4,h+2*fr-4);
  c.fillStyle=rgba('#fff2c0',.6);for(let i=0;i<Math.floor((w+2*fr)/3);i++){c.beginPath();c.arc(x-fr+1.5+i*3,y-fr+1.4,.6,0,TAU);c.fill();}
  c.fillStyle='#0a0606';c.fillRect(x-1.5,y-1.5,w+3,h+3);
  c.fillStyle=lin(c,0,y,0,y+h,[[0,'#0a0e1e'],[.55,'#2a2234'],[1,'#120e18']]);c.fillRect(x,y,w,h);
  c.fillStyle='#07070c';c.fillRect(x+w*.55,y+h*.18,w*.12,h*.5);c.beginPath();c.moveTo(x+w*.55,y+h*.18);c.lineTo(x+w*.61,y+h*.06);c.lineTo(x+w*.67,y+h*.18);c.fill();
  glow(c,x+w*.61,y+h*.09,6,C.cyan,.6);c.fillStyle='#0a0a12';c.fillRect(x,y+h*.6,w,h*.08);c.fillStyle=rgba('#ffcf86',.35);for(let i=0;i<6;i++)c.fillRect(x+w*(.08+i*.15),y+h*.72+i%2*3,w*.06,1);
  c.fillStyle=rgba('#f0e6c8',.9);c.beginPath();c.arc(x+w*.22,y+h*.22,w*.06,0,TAU);c.fill();
  // brush texture and old varnish
  const r=rng(x|0);c.globalAlpha=.08;for(let i=0;i<60;i++){c.fillStyle=r()<.5?'#ffffff':'#000000';c.fillRect(x+r()*w,y+r()*h,1+r()*3,.5);}c.globalAlpha=1;
  c.fillStyle=lin(c,x,y,x+w,y+h,[[0,rgba('#ffd890',.12)],[.5,rgba('#ffd890',0)],[1,rgba('#000000',.2)]]);c.fillRect(x,y,w,h);
  // its own small brass picture light
  c.fillStyle=C.goldD;c.fillRect(x+w/2-10,y-fr-6,20,3);c.fillRect(x+w/2-1,y-fr-6,2,6);glow(c,x+w/2,y-fr-2,30,'#ffcf86',.35);}
// a bottle on a shelf: glass with depth, a label, a foil, the shelf's light coming up through it
function bottle(c,x,base,w,h,col,r){const neck=h*.32,sh=h*.12;c.fillStyle=lin(c,x,0,x+w,0,[[0,mix(col,'#000000',.7)],[.35,mix(col,'#000000',.15)],[.6,mix(col,'#000000',.35)],[1,mix(col,'#000000',.8)]]);
  c.beginPath();c.moveTo(x,base);c.lineTo(x,base-h+neck+sh);c.quadraticCurveTo(x,base-h+neck,x+w*.32,base-h+neck-sh*.2);c.lineTo(x+w*.32,base-h);c.lineTo(x+w*.68,base-h);c.lineTo(x+w*.68,base-h+neck-sh*.2);c.quadraticCurveTo(x+w,base-h+neck,x+w,base-h+neck+sh);c.lineTo(x+w,base);c.closePath();c.fill();
  c.fillStyle=lin(c,0,base-h*.5,0,base,[[0,rgba(mix(col,'#ffcf86',.5),0)],[1,rgba(mix(col,'#ffcf86',.6),.55)]]);c.fillRect(x+.6,base-h*.55,w-1.2,h*.55);
  c.fillStyle=rgba('#ffffff',.45);c.fillRect(x+w*.22,base-h+neck+sh,.7,h-neck-sh-2);
  if(r()<.7){const ly=base-h*.52,lh=h*.26;c.fillStyle=r()<.5?'#e8dcc0':'#d8c8a0';c.fillRect(x+.4,ly,w-.8,lh);c.fillStyle=rgba('#3a2a1a',.6);c.fillRect(x+1,ly+lh*.35,w-2,.6);c.fillRect(x+1.4,ly+lh*.6,w-2.8,.5);if(r()<.5){c.fillStyle=rgba(C.gold,.8);c.fillRect(x+.4,ly,w-.8,.6);}}
  c.fillStyle=r()<.5?lin(c,x+w*.3,0,x+w*.7,0,[[0,C.goldD],[.5,C.goldL],[1,C.goldD]]):'#4a0c12';c.fillRect(x+w*.3,base-h-.5,w*.4,neck*.45);}
// ---------- the tank (since V103, asked for) ----------
// A floor-to-ceiling aquarium in the back wall between the kitchen door and the bar: deep bottle-green water lit warm from a lamp in
// its lid, golden carp and pale koi turning in it, weed and stones on a bed of sand, in a gilt frame on a mahogany plinth. S.tank
// (sk_lantern.js) says what has become of it: whole; cracked where a man went into it (hit: the point on the glass, crackT: when);
// burst (burstT), its glass gone but for teeth round the frame, the water and the fish out across the floor (sk_lanternui.js draws the
// flood and the fish on the boards).
const TANK={wx0:556,wx1:796,y0:58,plinth:22};
function tankG(){const yb=yB(),o=OX();return{x0:TANK.wx0+o,x1:TANK.wx1+o,y0:TANK.y0,y1:yb-TANK.plinth,yb};}
function tankS(){return typeof S!=='undefined'&&S.tank?S.tank:null;}
function tankState(){const T=tankS();return T?T.state:'whole';}
// the fish in the tank: where each swims (its level, its span and pace), its kind
const FISH=(()=>{const r=rng(2207),L=[];for(let i=0;i<11;i++){const k=r();L.push({lv:.14+r()*.66,sp:.06+r()*.09,ph:r()*TAU,sz:k<.35?8.5+r()*3:5+r()*3,
  col:k<.55?['#e2a032','#b8741e']:k<.75?['#e8dcc0','#c8662c']:k<.88?['#c8652a','#8a3a18']:['#b8b494','#6a6248'],far:r()<.4,bob:r()*TAU});}return L;})();
function tankFrame(c,G){const {x0,x1,y0,y1,yb}=G,wd=TX().wood(71,512,128,MAHOG);
  // the plinth: mahogany panels and a brass kick rail, the frame's foot
  c.fillStyle=pat(c,wd,.16);c.fillRect(x0-10,y1,x1-x0+20,yb-y1);c.fillStyle=rgba('#000000',.3);c.fillRect(x0-10,y1,x1-x0+20,yb-y1);
  for(let x=x0-4;x<x1;x+=48)woodPanel(c,x,y1+4,42,yb-y1-8,{seed:71+((x/48)|0)%3*2,inlay:true,bevel:2.4});
  c.fillStyle=lin(c,0,yb-6,0,yb-2,[[0,C.goldL],[.4,C.gold],[1,C.goldDD]]);c.fillRect(x0-10,yb-6,x1-x0+20,3);
  // the gilt frame: a broad moulding, lit along its top and its left side, a shell at the crown
  const gf=(gx,gy,gw,gh,v)=>{c.fillStyle=lin(c,v?gx:0,v?0:gy,v?gx+gw:0,v?0:gy+gh,[[0,C.goldDD],[.3,C.gold],[.5,C.goldL],[.75,C.gold],[1,C.goldDD]]);c.fillRect(gx,gy,gw,gh);};
  gf(x0-10,y0-10,x1-x0+20,10,false);gf(x0-10,y1-2,x1-x0+20,6,false);gf(x0-10,y0-10,10,y1-y0+12,true);gf(x1,y0-10,10,y1-y0+12,true);
  c.strokeStyle=rgba('#3a2406',.7);c.lineWidth=1.5;c.strokeRect(x0-6.5,y0-6.5,x1-x0+13,y1-y0+11);c.strokeRect(x0-.5,y0-.5,x1-x0+1,y1-y0+1);
  c.fillStyle=rgba('#fff2c0',.5);for(let x=x0-8;x<x1+8;x+=4.4){c.beginPath();c.arc(x,y0-8.4,.6,0,TAU);c.fill();}
  {const cx=(x0+x1)/2;c.fillStyle=lin(c,cx-14,0,cx+14,0,[[0,C.goldD],[.5,C.goldL],[1,C.goldD]]);c.beginPath();c.moveTo(cx-16,y0-10);c.quadraticCurveTo(cx,y0-30,cx+16,y0-10);c.closePath();c.fill();
    c.strokeStyle=rgba('#3a2406',.6);c.lineWidth=1.5;for(let k=-3;k<=3;k++){c.beginPath();c.moveTo(cx,y0-11);c.lineTo(cx+k*4.6,y0-24+Math.abs(k)*2.4);c.stroke();}}}
// the water and what lies in it, still (the fish, the bubbles and the light's play are drawn live)
function tankWater(c,G){if(art()){wallBit(c,G.x0,G.y0-4,G.x1-G.x0,G.y1-G.y0+5,G.x0,G.y0-4,G.x1-G.x0,G.y1-G.y0+5);return;}const {x0,x1,y0,y1}=G,w=x1-x0,h=y1-y0,r=rng(904),TT=TX();
  c.save();c.beginPath();c.rect(x0,y0,w,h);c.clip();
  c.fillStyle=lin(c,0,y0,0,y1,[[0,'#6a8a3a'],[.06,'#33705a'],[.28,'#1b5143'],[.7,'#0d322a'],[1,'#071a16']]);c.fillRect(x0,y0,w,h);
  // the lamp in the lid: its light coming down through the water in soft shafts, warm
  for(let i=0;i<6;i++){const sx=x0+w*(.1+i*.165)+(r()-.5)*14;E.softCone(c,sx,y0-4,10+r()*8,44+r()*26,h*(.62+r()*.3),i%2?'#ffd890':'#a8d8a0',.2,.1+r()*.08);}
  // the surface near the top, bright where the lamp is, the air over it
  c.fillStyle=lin(c,0,y0,0,y0+9,[[0,rgba('#2a2418',.9)],[1,rgba('#2a2418',.2)]]);c.fillRect(x0,y0,w,9);c.fillStyle=rgba('#f8e8b0',.75);c.fillRect(x0,y0+9,w,1.1);
  c.fillStyle=rgba('#fff6d8',.35);for(let x=x0+2;x<x1;x+=9+r()*7)c.fillRect(x,y0+9.6,3+r()*6,.7);
  // the sand, the stones, the weed
  c.fillStyle=lin(c,0,y1-26,0,y1,[[0,'#6a5a32'],[1,'#3a301a']]);c.beginPath();c.moveTo(x0,y1-16);for(let x=x0;x<=x1;x+=12)c.lineTo(x,y1-16-7*Math.sin(x*.05)-4*r());c.lineTo(x1,y1);c.lineTo(x0,y1);c.closePath();c.fill();
  c.fillStyle=rgba('#e8d8a0',.25);for(let i=0;i<70;i++)c.fillRect(x0+r()*w,y1-14+r()*12,.8,.8);
  for(let i=0;i<9;i++){const sx=x0+10+r()*(w-20),sr=5+r()*10;c.fillStyle=lin(c,sx-sr,0,sx+sr,0,[[0,'#1a1a16'],[.6,'#3a3a30'],[1,'#121210']]);c.beginPath();c.ellipse(sx,y1-12-sr*.3,sr,sr*.6,0,Math.PI,TAU);c.fill();
    c.fillStyle=rgba('#fff0c0',.12);c.beginPath();c.ellipse(sx-sr*.2,y1-12-sr*.7,sr*.5,sr*.18,0,0,TAU);c.fill();}
  // the drowned temple at the back, in the elves' taste: terraces of white stone stepping up out of the silt, an arcade in each, its
  // crown broken; weed hung about it, and standing in front
  temple(c,x0+w*.68,y1-15,1,false);
  for(let i=0;i<17;i++){const front=i>9,sx=x0+8+((i*.618+.07)%1)*(w-16),hh=(front?26:52)+r()*(front?46:92);frond(c,sx,y1-(front?9:17),hh,(r()-.5)*22,front?'#3f7a3c':'#1d4a34',front?'#8fbf6a':'#3a7a54',r);}
  // the depth of the water, darker at the sides
  c.fillStyle=lin(c,x0,0,x1,0,[[0,rgba('#020a08',.45)],[.15,rgba('#020a08',0)],[.85,rgba('#020a08',0)],[1,rgba('#020a08',.45)]]);c.fillRect(x0,y0,w,h);
  c.restore();}
// the temple (x its middle, base its foot): k its size; wet: as it stands in the empty tank
function temple(c,x,base,k,wet){if(!wet)glow(c,x-4,base-52,84,'#9fd0a0',.2);if(typeof document==='undefined')return;const K=4,cn=document.createElement('canvas');cn.width=150*K;cn.height=130*K;const g=cn.getContext('2d');if(!g||!g.scale)return;g.scale(K,K);templeOn(g,75,120,wet);
  c.save();c.globalAlpha=wet?.92:.9;c.imageSmoothingQuality='high';c.drawImage(cn,x-75*k,base-120*k,150*k,130*k);c.restore();}
function templeOn(c,x,base,wet){const r=rng(3131),lit=wet?'#8d8876':'#aebfa4',mid=wet?'#5a5648':'#5f8270',dk=wet?'#2a2820':'#1d4237';c.save();c.translate(x,base);
  const T=[[104,19,9],[78,17,7],[54,16,5],[32,15,3]];let y=0;
  T.forEach(([w,h,n],i)=>{const x0=-w/2,g=c.createLinearGradient(x0,0,-x0,0);g.addColorStop(0,lit);g.addColorStop(.45,mix(lit,mid,.4));g.addColorStop(1,mid);
    // the terrace's slab, then its wall with the arcade cut in it: narrow pointed arches
    c.fillStyle=g;c.fillRect(x0,y-h+3,w,h-3);c.fillStyle=mix(lit,'#ffffff',wet?0:.18);c.fillRect(x0-3,y-h,w+6,1.6);c.fillStyle=g;c.fillRect(x0-3,y-h+1.6,w+6,2);c.fillStyle=rgba(dk,.7);c.fillRect(x0,y-h+3.6,w,1.4);
    const s=w/n;for(let j=0;j<n;j++){const ax=x0+s*(j+.5),aw=s*.29,ah=h-7;c.fillStyle=dk;c.beginPath();c.moveTo(ax-aw,y);c.lineTo(ax-aw,y-ah*.55);c.quadraticCurveTo(ax-aw,y-ah*.85,ax,y-ah);c.quadraticCurveTo(ax+aw,y-ah*.85,ax+aw,y-ah*.55);c.lineTo(ax+aw,y);c.closePath();c.fill();}
    y-=h;});
  // the crown: a slender spire, its tip gone, a finial left standing each side of its foot
  const sp=c.createLinearGradient(-8,0,8,0);sp.addColorStop(0,lit);sp.addColorStop(.42,mix(lit,'#ffffff',wet?0:.12));sp.addColorStop(.5,mid);sp.addColorStop(1,dk);c.fillStyle=sp;
  c.beginPath();c.moveTo(-8,y);c.quadraticCurveTo(-4,y-12,-2.8,y-31);c.lineTo(-1.4,y-28);c.lineTo(0,y-34);c.lineTo(1.5,y-26);c.lineTo(2.6,y-28.5);c.quadraticCurveTo(4,y-12,8,y);c.closePath();c.fill();c.fillStyle=rgba(dk,.6);for(const v of [-7,-15,-22])c.fillRect(-7+(-v)*.16,y+v,14+v*.32,1.1);
  for(const s of [-1,1]){c.fillStyle=s<0?lit:mid;c.beginPath();c.moveTo(s*13-1.6,y);c.lineTo(s*13-.4,y-(s<0?13:8));c.lineTo(s*13+.6,y-(s<0?13:8));c.lineTo(s*13+1.6,y);c.fill();}
  // the light from above lies on each ledge and leaves the wall under it; streaks of green down the stone
  for(let i=0;i<34;i++){const lv=Math.floor(r()*4),w2=[104,78,54,32][lv]*.48,yy=[-19,-36,-52,-67][lv];c.fillStyle=rgba(wet?'#2c3420':'#2f6a4a',.16+r()*.22);c.fillRect((r()*2-1)*w2,yy+3,1.5+r()*2,5+r()*12);}
  // what has come away: a bite out of the right side of the second terrace, its blocks in the silt
  c.fillStyle=wet?'#14160f':'#12382f';c.beginPath();c.moveTo(41,-20);c.lineTo(31,-22);c.lineTo(34,-29);c.lineTo(27,-32);c.lineTo(30,-38);c.lineTo(43,-38);c.closePath();c.fill();
  for(let i=0;i<7;i++){const bx=44+r()*26,bs=3+r()*5;c.save();c.translate(bx,-1-r()*3);c.rotate((r()-.5)*1.1);c.fillStyle=mix(lit,mid,.4+r()*.5);c.fillRect(-bs,-bs*.5,bs*2,bs);c.fillStyle=rgba('#ffffff',wet?.08:.2);c.fillRect(-bs,-bs*.5,bs*2,1);c.restore();}
  // the water between it and us, deeper at its foot; the silt lying on its ledges
  if(!wet){c.fillStyle=lin(c,0,-104,0,4,[[0,rgba('#1b5a48',.12)],[.5,rgba('#124034',.34)],[1,rgba('#0b2a24',.72)]]);c.globalCompositeOperation='source-atop';c.fillRect(-75,-120,150,130);c.fillStyle=lin(c,-52,0,56,0,[[0,rgba('#0b2a24',0)],[.4,rgba('#0b2a24',.06)],[1,rgba('#0b2a24',.5)]]);c.fillRect(-75,-120,150,130);c.globalCompositeOperation='source-over';}
  c.restore();}
// a frond of weed: a stem that sways up from its foot, narrow leaves off it by turns, each a filled shape
function frond(c,x,base,h,sw,col,hi,r){const at=u=>({x:x+sw*Math.sin(u*2.4)*u,y:base-h*u});c.save();c.strokeStyle=col;c.lineWidth=1.5;c.lineCap='round';c.beginPath();for(let u=0;u<=1.001;u+=.1){const q=at(u);u?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y);}c.stroke();
  const n=Math.max(4,Math.round(h/8));for(let i=1;i<=n;i++){const u=i/n,q=at(u),s=i%2?1:-1,L=(9+r()*5)*(1-.45*u);c.fillStyle=i%3?col:mix(col,hi,.55);leafAt(c,q.x,q.y,-Math.PI/2+s*(.75-.35*u),L,1.9);}c.restore();}
// the glass over it: a sheen across it, the room's lamps standing in it
function tankGlass(c,G){const {x0,x1,y0,y1}=G,w=x1-x0,h=y1-y0;c.save();c.beginPath();c.rect(x0,y0,w,h);c.clip();
  c.fillStyle=lin(c,x0,y0,x1,y1,[[0,rgba('#ffffff',0)],[.28,rgba('#ffffff',.05)],[.31,rgba('#ffffff',.1)],[.36,rgba('#ffffff',0)],[.62,rgba('#ffffff',.04)],[.64,rgba('#ffffff',0)],[1,rgba('#ffffff',0)]]);c.fillRect(x0,y0,w,h);
  for(const lx of [x0+w*.22,x0+w*.68])glow(c,lx,y0+h*.45,9,'#ffe0a8',.2,1.6);
  c.restore();}
// burst: the glass gone but for teeth round the frame, the inside dark and running wet, the weed hanging, the sand half gone
function tankEmpty(c,G){const {x0,x1,y0,y1}=G,w=x1-x0,h=y1-y0,r=rng(905);
  if(art())c.drawImage(PIC.im.dry,603,54,240,219);else{
  c.save();c.beginPath();c.rect(x0,y0,w,h);c.clip();
  c.fillStyle=lin(c,0,y0,0,y1,[[0,'#1a1a12'],[.5,'#0e1410'],[1,'#080c0a']]);c.fillRect(x0,y0,w,h);
  // the tank's back, green with its old water line and the wet running down it
  c.fillStyle=rgba('#2e4a2a',.35);c.fillRect(x0,y0+10,w,h-10);c.fillStyle=rgba('#a8b870',.35);c.fillRect(x0,y0+9,w,1);
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const sx=x0+r()*w,sy=y0+12+r()*h*.3,ln=20+r()*120;c.fillStyle=rgba('#c8d8a0',.05+r()*.06);c.fillRect(sx,sy,.8,ln);}c.restore();
  // the lamp in the lid, still lit, on nothing now
  c.save();c.globalCompositeOperation='lighter';c.fillStyle=lin(c,0,y0,0,y0+h*.7,[[0,rgba('#ffd890',.14)],[1,rgba('#ffd890',0)]]);c.fillRect(x0,y0,w,h*.7);c.restore();
  // what is left on the bottom: the stones, a little sand, the weed lying over them
  c.fillStyle='#3a301a';c.beginPath();c.moveTo(x0,y1-6);for(let x=x0;x<=x1;x+=16)c.lineTo(x,y1-6-3*r());c.lineTo(x1,y1);c.lineTo(x0,y1);c.closePath();c.fill();
  for(let i=0;i<9;i++){const sx=x0+10+r()*(w-20),sr=5+r()*10;c.fillStyle=lin(c,sx-sr,0,sx+sr,0,[[0,'#121210'],[.6,'#2e2e26'],[1,'#0e0e0c']]);c.beginPath();c.ellipse(sx,y1-6-sr*.3,sr,sr*.6,0,Math.PI,TAU);c.fill();}
  for(let i=0;i<10;i++){const sx=x0+6+r()*(w-12),ln=14+r()*30,dir=r()<.5?-1:1;c.strokeStyle=r()<.5?'#2a4a20':'#3a5a24';c.lineWidth=2;c.lineCap='round';
    c.beginPath();c.moveTo(sx,y1-8);c.quadraticCurveTo(sx+dir*ln*.5,y1-14,sx+dir*ln,y1-7);c.stroke();}
  temple(c,x0+w*.68,y1-7,1,true);
  c.restore();
  }
  // teeth of glass left in the frame all round, catching the light (where the glass is a real pane, its own pieces are left there: spike/three/glass.js)
  if(glass3())return;
  c.save();for(const [ax,ay,bx,by,n] of [[x0,y0,x1,y0,16],[x0,y1,x1,y1,14],[x0,y0,x0,y1,20],[x1,y0,x1,y1,20]]){const horiz=ay===by;
    for(let i=0;i<n;i++){const u=(i+r()*.6)/n,px=lerp(ax,bx,u),py=lerp(ay,by,u),ln=4+r()*16,wd=3+r()*7,inward=horiz?(ay===y0?1:-1):(ax===x0?1:-1);
      const A=!!art(),al=.32+r()*.25,tx=horiz?px:px+inward*ln,ty=horiz?py+inward*ln:py;
      if(A){const g=c.createLinearGradient(px,py,tx,ty);g.addColorStop(0,rgba('#6f9a8c',al*.35));g.addColorStop(.7,rgba('#a8c8b8',al*.55));g.addColorStop(1,rgba('#e8fff2',al*1.5));c.fillStyle=g;}
      else c.fillStyle=rgba(r()<.5?'#d8eee0':'#a8c8b8',al);
      c.beginPath();
      if(horiz){c.moveTo(px-wd/2,py);c.lineTo(px+wd/2,py);c.lineTo(px+(r()-.5)*3,py+inward*ln);}else{c.moveTo(px,py-wd/2);c.lineTo(px,py+wd/2);c.lineTo(px+inward*ln,py+(r()-.5)*3);}
      c.closePath();c.fill();if(A){c.strokeStyle=rgba('#dff4ea',al*.9);c.lineWidth=.45;c.stroke();}if(r()<.4){c.fillStyle=rgba('#ffffff',.6);c.fillRect(px-.4,py-.4,.9,.9);}}}c.restore();}
// (the glass is a real pane, drawn over the water by the 3D: E.S.dining.glass3)
function glass3(){const g=E.S.dining&&E.S.dining.glass3;return!!g&&g.on();}
function tankPaint(c){const G=tankG();tankFrame(c,G);if(tankState()==='burst')tankEmpty(c,G);else{tankWater(c,G);if(!glass3())tankGlass(c,G);}
  // the lamp in its lid throws a little of the water's light out onto the boards in front of it, or the wet floor's
  const a=pp(TANK.wx0+10,GB,FAR-2),b=pp(TANK.wx1-10,GB,FAR-2),e=pp(TANK.wx1+20,GB,FAR-70),f=pp(TANK.wx0+20,GB,FAR-70);
  c.save();c.globalCompositeOperation='lighter';c.fillStyle=lin(c,0,a.y,0,e.y,[[0,rgba(tankState()==='burst'?'#ffd890':'#9ac870',.1)],[1,rgba('#9ac870',0)]]);poly(c,[a,b,e,f]);c.fill();c.restore();}
// drawn every frame over the layer: the fish, the bubbles, the lamp's light playing through the water; a crack opening in the glass
// and the water starting through it; the glass going and the water coming out of it in one wall
function tankLife(t,G){const {x0,x1,y0,y1}=G,w=x1-x0,h=y1-y0,calm=typeof reduceMotion!=='undefined'&&reduceMotion;ctx.save();ctx.beginPath();ctx.rect(x0,y0+10,w,h-10);ctx.clip();
    // the lamp's light playing in the water
    ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const ph=t*(.3+i*.07)+i*1.7,cx=x0+w*(.5+.42*Math.sin(ph)),cy=y0+24+i*10;
      glow(ctx,cx,cy,58,'#ffe8a0',.1,.3);}ctx.restore();
    // the fish
    for(const F of FISH){const u=Math.sin(t*F.sp+F.ph),dir=Math.cos(t*F.sp+F.ph)>0?1:-1,fx=x0+w*(.5+.44*u),fy=y0+16+(h-46)*F.lv+3*Math.sin(t*.7+F.bob),s=F.sz*(F.far?.7:1),wag=Math.sin(t*9+F.ph)*.3;
      if(art()){const b=1+.05*Math.sin(t*7+F.ph),k=(F.far?.72:1.05)*(F.sz>8?1.15:.85);ctx.save();ctx.translate(fx,fy);ctx.scale(-dir*k*b,k);ctx.rotate(-.12*Math.cos(t*.7+F.bob));ctx.globalAlpha=F.far?.42:.9;piece(ctx,'fish'+(FISH.indexOf(F)%4));ctx.restore();continue;}
      ctx.save();ctx.translate(fx,fy);ctx.scale(dir,1);ctx.globalAlpha=F.far?.55:.95;
      // (a carp from the side: deep at the shoulder, narrow at the root of a forked tail, a long fin down its back and two under it)
      const w1=wag*s*.55;ctx.fillStyle=F.col[1];ctx.beginPath();ctx.moveTo(s*.35,-s*.34);ctx.quadraticCurveTo(-s*.1,-s*.78,-s*.55,-s*.2);ctx.lineTo(s*.35,-s*.3);ctx.moveTo(s*.2,s*.3);ctx.quadraticCurveTo(-s*.05,s*.72,-s*.3,s*.62);ctx.lineTo(-s*.12,s*.28);ctx.fill();
      ctx.fillStyle=F.col[0];ctx.beginPath();ctx.moveTo(s,s*.04);ctx.bezierCurveTo(s*.72,-s*.42,s*.05,-s*.56,-s*.86,-s*.09+w1*.3);
      ctx.bezierCurveTo(-s*1.15,-s*.2+w1,-s*1.4,-s*.52+w1,-s*1.72,-s*.5+w1);ctx.quadraticCurveTo(-s*1.36,-s*.1+w1,-s*1.66,s*.42+w1);ctx.bezierCurveTo(-s*1.36,s*.4+w1,-s*1.1,s*.16+w1*.6,-s*.86,s*.1+w1*.3);
      ctx.bezierCurveTo(s*.05,s*.44,s*.7,s*.38,s,s*.04);ctx.fill();
      ctx.fillStyle=rgba('#fff0c0',.34);ctx.beginPath();ctx.moveTo(s*.78,-s*.12);ctx.bezierCurveTo(s*.4,-s*.4,-s*.1,-s*.4,-s*.7,-s*.08);ctx.bezierCurveTo(-s*.1,-s*.22,s*.4,-s*.2,s*.78,-s*.12);ctx.fill();
      ctx.fillStyle='#120c08';ctx.beginPath();ctx.arc(s*.7,-s*.06,Math.max(.6,s*.075),0,TAU);ctx.fill();ctx.restore();}
    // the bubbles off the bed, in three threads
    if(!calm)for(let k=0;k<3;k++){const bx=x0+w*(.18+k*.31);for(let i=0;i<5;i++){const u=((t*.35+i/5+k*.13)%1),by=y1-16-u*(h-30),wx=bx+3*Math.sin(u*14+k);
      ctx.strokeStyle=rgba('#e8f8e0',.45*(1-u*.5));ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(wx,by,1+u*1.4,0,TAU);ctx.stroke();}}
    ctx.restore();}
function liveTank(t){const G=tankG(),{x0,x1,y0,y1}=G,w=x1-x0,h=y1-y0,T=tankS(),st=tankState();if(glass3()&&E.S.dining.glass3(t,G))return;
  if(st!=='burst'){tankLife(t,G);
    // the crack: lines out from where he went in, longer as it gives, and the water starting through
    if(st==='cracked'&&T&&T.hit){const ct=t-T.crackT,R=rng(T.seed||5),H=T.hit,grow=clamp(ct/.18,0,1),creep=clamp((ct-.3)/1.2,0,1);
      ctx.save();ctx.beginPath();ctx.rect(x0,y0,w,h);ctx.clip();ctx.strokeStyle=rgba('#e8fff0',.75);ctx.lineCap='round';
      for(let i=0;i<13;i++){const a=i/13*TAU+(R()-.5)*.4,L=(30+R()*60)*grow+(40+R()*90)*creep;let px=H.x,py=H.y;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(px,py);
        for(let s=0;s<4;s++){const ang=a+(R()-.5)*.6;px+=Math.cos(ang)*L/4;py+=Math.sin(ang)*L/4;ctx.lineTo(px,py);}ctx.stroke();}
      for(let k=1;k<=3;k++){const rr=(10+k*12)*grow+k*10*creep;ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<=16;i++){const a=i/16*TAU,j=1+.18*Math.sin(i*2.7+k);i?ctx.lineTo(H.x+Math.cos(a)*rr*j,H.y+Math.sin(a)*rr*j*.9):ctx.moveTo(H.x+Math.cos(a)*rr*j,H.y+Math.sin(a)*rr*j*.9);}ctx.stroke();}
      ctx.fillStyle=rgba('#ffffff',.25*grow);ctx.beginPath();ctx.arc(H.x,H.y,6,0,TAU);ctx.fill();ctx.restore();
      // jets of water out through the cracks, falling to the boards
      if(creep>0){ctx.save();ctx.strokeStyle=rgba('#cfe8c8',.55);ctx.lineCap='round';for(let k=0;k<4;k++){const sx=H.x+(k-1.5)*14,sy=H.y+(k%2?10:-6),vx=(k-1.5)*22;ctx.lineWidth=1.5+creep;
        ctx.beginPath();ctx.moveTo(sx,sy);for(let u=0;u<=1.001;u+=.1){const xx=sx+vx*u*creep*1.4,yy=sy+u*u*(G.yb-sy);ctx.lineTo(xx,Math.min(yy,G.yb));}ctx.stroke();}ctx.restore();}}}
  else if(T&&T.burstT!=null){const bt=t-T.burstT,yb=G.yb;
    // the front goes: a flash in the glass and its pieces thrown out at us, glinting
    if(bt<.5){const u=bt/.5,R=rng(T.seed||9);if(bt<.12)glow(ctx,(x0+x1)/2,(y0+y1)/2,180,'#e8fff0',.5*(1-bt/.12));
      for(let i=0;i<46;i++){const sx=lerp(x0,x1,R()),sy=lerp(y0+20,y1,R()),vx=(sx-(x0+x1)/2)*(.6+R())+(R()-.5)*60,vy=-30-R()*80,T2=bt*(.8+R()*.6),x=sx+vx*T2,y=sy+vy*T2+260*T2*T2,sz=1.2+R()*2.6;
        ctx.fillStyle=rgba(R()<.5?'#e8fff4':'#bfe0d0',.7*(1-u));ctx.save();ctx.translate(x,y);ctx.rotate(R()*TAU+bt*20);ctx.fillRect(-sz,-sz*.4,sz*2,sz*.8);ctx.restore();}}
    // the water out of it all at once: its top dropping as it empties, its front bulging out and falling, white where it is torn and
    // where it comes down on the boards; then a pour off the lip, and the drips
    if(bt<1.5){const u=bt/1.5,top=lerp(y0+10,y1,Math.pow(clamp(bt/.95,0,1),1.25)),sp=40*Math.sqrt(clamp(bt/.6,0,1)),a=bt<.08?bt/.08:Math.pow(1-u,.8);
      ctx.save();ctx.globalAlpha=a;
      ctx.fillStyle=lin(ctx,0,top,0,yb+6,[[0,rgba('#5a8a6a',.85)],[.45,rgba('#3a6a50',.7)],[1,rgba('#d8f0e0',.75)]]);
      ctx.beginPath();ctx.moveTo(x0,top);ctx.bezierCurveTo(x0+w*.3,top-6,x1-w*.3,top-6,x1,top);ctx.bezierCurveTo(x1+sp*.4,lerp(top,yb,.5),x1+sp,yb-6,x1+sp*1.2,yb+6);
      ctx.lineTo(x0-sp*1.2,yb+6);ctx.bezierCurveTo(x0-sp,yb-6,x0-sp*.4,lerp(top,yb,.5),x0,top);ctx.closePath();ctx.fill();
      // torn white in it, falling
      ctx.strokeStyle=rgba('#f0fff6',.55);ctx.lineCap='round';for(let i=0;i<16;i++){const lx=lerp(x0+6,x1-6,(i+.5)/16),off=(t*260+i*37)%80,ln=18+(i%3)*10;ctx.lineWidth=1.5+(i%2);
        const ya=Math.max(top+4,top+off),yb2=Math.min(yb,ya+ln);if(yb2>ya){ctx.beginPath();ctx.moveTo(lx+(i-8)*sp*.02,ya);ctx.lineTo(lx+(i-8)*sp*.05,yb2);ctx.stroke();}}
      // where it comes down: a white roll of it along the foot of the plinth, thrown up
      ctx.fillStyle=rgba('#f2fff8',.65);for(let i=0;i<24;i++){const fx=lerp(x0-sp,x1+sp,(i+.5)/24),fh=10+12*Math.abs(Math.sin(i*1.7+t*11));ctx.beginPath();ctx.ellipse(fx,yb-fh*.3,7,fh*.5,0,0,TAU);ctx.fill();}
      ctx.restore();}
    else if(bt<4){const k=1-(bt-1.5)/2.5;ctx.save();ctx.strokeStyle=rgba('#cfe8d0',.5*k);ctx.lineCap='round';
      for(let i=0;i<7;i++){const lx=lerp(x0+12,x1-12,(i+.5)/7);ctx.lineWidth=2.4*k+.6;ctx.beginPath();ctx.moveTo(lx,y1);ctx.quadraticCurveTo(lx+4,lerp(y1,yb,.5),lx+6,yb);ctx.stroke();}ctx.restore();}
    else{ctx.save();ctx.fillStyle=rgba('#cfe8d0',.55);for(let i=0;i<6;i++){const dx=lerp(x0+8,x1-8,(i+.5)/6),u=((t*.9+i*.37)%1);ctx.fillRect(dx,y1+u*(yb-y1),1.2,3);}ctx.restore();}}}
// ---------- the room as pictures (envx/art_dining.js; a sketch of 28 Dec) ----------
// Loaded once, as the room is first asked for; until every one of them is in, and wherever pictures cannot be loaded, the painters
// below draw the room as they always did. The key changes when they are in, so the still layer is painted again from them.
const PIC={st:0,im:{}};
function art(){if(PIC.st)return PIC.st===2?PIC:null;const D=E.ART&&E.ART.dining;if(!D||typeof Image==='undefined'||typeof document==='undefined'||!document.body){return null;}
  PIC.st=1;PIC.at=D.at;let n=0;const K=Object.keys(D.src);for(const k of K){const i=new Image();i.onload=()=>{PIC.im[k]=i;if(++n===K.length)PIC.st=2;};i.onerror=()=>{PIC.st=3;};E.picture(i,D.src[k]);}return null;}
// (asked for soon after the page is up, so that they are in before he is through the door)
if(typeof window!=='undefined'&&typeof setTimeout==='function'&&typeof Image!=='undefined')setTimeout(()=>{try{art();}catch(e){}},1200);
const WALLP={x:-150,y:-90,w:1282,h:383,k:2.28},LAMPP=[[330,50],[600,34],[330,152],[600,152],[420,92],[560,90],[240,92],[112,74],[780,96]];
// one of the pieces, set down with its own middle or foot at the context's 0,0
function piece(c,n){const a=PIC.at[n];if(!a)return false;c.drawImage(PIC.im.sheet,a[0],a[1],a[2],a[3],a[4],a[5],a[6],a[7]);return true;}
// a part of the wall, as it stands, drawn elsewhere (world units)
function wallBit(c,x,y,w,h,dx,dy,dw,dh){const k=WALLP.k;c.drawImage(PIC.im.wall,(x-WALLP.x)*k,(y-WALLP.y)*k,w*k,h*k,dx,dy,dw,dh);}
// which of the lanterns are lit: what each lays on the boards is painted into the still layer, and the layer again when one goes out
function lampMask(){let m=0;const L=typeof S!=='undefined'&&S.lamps||[];L.forEach((l,i)=>{if(l.lit&&i<9)m|=1<<i;});return m;}
function paintArt(c){const X0=-160,X1=W+240,yb=yB(),I=PIC.im,bl=blown();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  c.fillStyle='#050403';c.fillRect(X0,-150,X1-X0,1100);
  c.drawImage(I.wall,WALLP.x,WALLP.y,WALLP.w,WALLP.h);c.drawImage(I.floor,WALLP.x,yb,WALLP.w,577);if(bl)c.drawImage(I.blownf,WALLP.x,yb,480,192);
  c.save();c.beginPath();c.rect(X0,yb,X1-X0,600);c.clip();c.globalCompositeOperation='screen';const m=lampMask();LAMPP.forEach(([x,d],i)=>{if(!(m>>i&1))return;c.globalAlpha=.3;c.drawImage(I.lamps,(i%3)*456,(i/3|0)*350,456,350,Math.round(x+.2*d)-200,yb,400,307);});c.restore();
  if(tankState()==='burst'){tankEmpty(c,tankG());}
  if(bl)c.drawImage(I.blownw,-60,-90,472,383);
  // the doors stand in the picture; behind them, for when they swing, nothing: live() draws what is seen past a leaf
}
// ---------- the room ----------
const COF=53,PILS=[16,272,424];
// the wall past the last pilaster: little brown views of the desert the family came out of, hung close (a dune under a moon, a tower
// of glass and sand, a well)
function smallFrames(c){const F=[[-76,92,30,20,0],[-76,124,30,24,1],[-36,88,24,32,2],[-36,132,24,16,0],[-76,160,30,18,2],[-36,160,24,18,1]];
  for(const [x,y,w,h,k] of F){c.fillStyle=rgba('#000000',.5);c.fillRect(x-1.5,y-1,w+6,h+6);c.fillStyle=lin(c,x,y,x+w,y+h,[[0,C.gold],[.5,C.goldD],[1,C.goldDD]]);c.fillRect(x-3,y-3,w+6,h+6);c.fillStyle='#0c0604';c.fillRect(x-1.4,y-1.4,w+2.8,h+2.8);
    c.fillStyle=lin(c,0,y,0,y+h,[[0,'#8a6a44'],[.6,'#a8824e'],[1,'#4a3018']]);c.fillRect(x,y,w,h);c.fillStyle='#3a2412';
    if(k===0){c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+h*.7);c.quadraticCurveTo(x+w*.35,y+h*.4,x+w*.6,y+h*.7);c.quadraticCurveTo(x+w*.8,y+h*.55,x+w,y+h*.62);c.lineTo(x+w,y+h);c.fill();c.fillStyle='#e8cf98';c.beginPath();c.arc(x+w*.74,y+h*.26,2.2,0,TAU);c.fill();}
    else if(k===1){c.beginPath();c.moveTo(x+w*.3,y+h);c.lineTo(x+w*.4,y+h*.3);c.lineTo(x+w*.47,y+h*.12);c.lineTo(x+w*.54,y+h*.3);c.lineTo(x+w*.64,y+h);c.fill();c.fillRect(x,y+h*.82,w,h*.18);c.fillRect(x+w*.72,y+h*.55,w*.1,h*.4);}
    else{c.fillRect(x,y+h*.72,w,h*.28);c.fillRect(x+w*.3,y+h*.5,w*.36,h*.26);c.fillRect(x+w*.34,y+h*.26,1.5,h*.3);c.fillRect(x+w*.58,y+h*.26,1.5,h*.3);c.fillRect(x+w*.28,y+h*.24,w*.4,1.6);}
    c.fillStyle=rgba('#140804',.3);c.fillRect(x,y,w,h);c.fillStyle=lin(c,x,y,x+w,y+h,[[0,rgba('#ffe8c0',.16)],[.5,rgba('#ffe8c0',0)]]);c.fillRect(x,y,w,h);}}
function paint(c){if(art()){paintArt(c);return;}
  const X0=-160,X1=W+240,T0=-110,yb=yB(),dX=DOORX(),T=TX();
  // the wallpaper: flocked damask, hung in strips, the seams just showing
  c.fillStyle=pat(c,T.damask({ground:'#320a11',pile:'#5c1420'}),30/144);c.fillRect(X0,T0,X1-X0,yb-T0);
  c.fillStyle=rgba('#000000',.18);for(let x=-150;x<X1;x+=60){c.fillRect(x,T0,.6,yb-T0);}c.fillStyle=rgba('#ff9a8a',.04);for(let x=-149.4;x<X1;x+=60)c.fillRect(x,T0,.5,yb-T0);
  // dark falling from the ceiling, a little brown where the smoke has gone into the paper, light low on the wall
  c.fillStyle=lin(c,0,T0,0,yb,[[0,rgba('#000000',.88)],[.25,rgba('#060200',.62)],[.55,rgba('#000000',.32)],[1,rgba('#000000',.18)]]);c.fillRect(X0,T0,X1-X0,yb-T0);
  {const pl=T.plaster(5,256,256,{base:'#1a0c06'});c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.24;c.fillStyle=pat(c,pl,.5);c.fillRect(X0,T0,X1-X0,yb-T0);c.restore();}
  // the ceiling: sunk squares of pressed gold between beams of dark wood, rank over rank (COF high each, so that an upright phone can
  // draw the top one on up its screen: upTile)
  {const wd=T.wood(31,512,128,MAHOG);c.fillStyle='#0e0604';c.fillRect(X0,T0-40,X1-X0,18-T0+40);
    for(let r=0;r<3;r++){const y=16-COF*(r+1);for(let x=-240;x<X1;x+=120)coffer(c,x+22,y+3,98,COF-6);c.fillStyle=pat(c,wd,.18);c.fillRect(X0,y-3,X1-X0,6);c.fillStyle=rgba('#000000',.35);c.fillRect(X0,y-3,X1-X0,6);c.fillStyle=rgba('#ffb070',.22);c.fillRect(X0,y+1.8,X1-X0,1.2);}
    c.fillStyle=lin(c,0,16-COF,0,16,[[0,rgba('#000000',.3)],[1,rgba('#000000',0)]]);c.fillRect(X0,16-COF,X1-X0,COF);c.fillStyle=rgba('#000000',.46);c.fillRect(X0,T0-40,X1-X0,16-COF-T0+40);
    for(let x=-120;x<X1;x+=120){c.fillStyle=pat(c,wd,.18,90);c.fillRect(x,T0-40,22,104-T0);c.fillStyle=lin(c,x,0,x+22,0,[[0,rgba('#000000',.5)],[.12,rgba('#ffcf9a',.1)],[.6,rgba('#000000',.18)],[1,rgba('#000000',.5)]]);c.fillRect(x,T0-40,22,104-T0);
      c.fillStyle=pat(c,wd,.18);c.beginPath();c.moveTo(x-5,50);c.lineTo(x+27,50);c.lineTo(x+19,64);c.lineTo(x+3,64);c.closePath();c.fill();c.fillStyle=rgba('#000000',.4);c.fill();
      c.fillStyle=rgba('#ffcf9a',.25);c.fillRect(x+3,63.5,16,.8);scroll(c,x+11,58,3.4,1,rgba(C.gold,.6),.6,1.3);}}
  // the cornice: a moulded crown, a row of dentils, an egg-and-dart band in gold, the vine below it
  {const wd=T.wood(32,512,128,MAHOG);c.fillStyle=pat(c,wd,.16);c.fillRect(X0,16,X1-X0,26);c.fillStyle=rgba('#000000',.25);c.fillRect(X0,16,X1-X0,26);
    moulding(c,X0,X1,16,[[2,rgba('#ffcf9a',.28)],[3,rgba('#000000',.4)],[1,rgba('#ffcf9a',.2)]]);
    for(let x=-158;x<X1;x+=5){c.fillStyle=rgba('#000000',.55);c.fillRect(x+.6,23,3.4,6);c.fillStyle=pat(c,wd,.16);c.fillRect(x,22,3.4,5.4);c.fillStyle=rgba('#ffcf9a',.22);c.fillRect(x,22,3.4,.7);}
    c.fillStyle=rgba('#000000',.5);c.fillRect(X0,29,X1-X0,1.4);
    for(let x=-158;x<X1;x+=7){c.fillStyle=lin(c,0,31,0,37,[[0,C.goldL],[.5,C.gold],[1,C.goldDD]]);c.beginPath();c.ellipse(x+2.4,34,2.1,2.7,0,0,TAU);c.fill();c.fillStyle=rgba('#2a1a06',.8);c.beginPath();c.ellipse(x+2.4,34.4,1.1,1.7,0,0,TAU);c.fill();
      c.fillStyle=C.goldD;c.beginPath();c.moveTo(x+5.3,31.5);c.lineTo(x+6.1,37);c.lineTo(x+4.5,31.5);c.fill();}
    c.fillStyle=lin(c,0,37.4,0,40,[[0,C.goldL],[1,C.goldD]]);c.fillRect(X0,37.4,X1-X0,1.6);c.fillStyle=lin(c,0,40,0,52,[[0,rgba('#000000',.55)],[1,rgba('#000000',0)]]);c.fillRect(X0,40,X1-X0,12);
    vine(c,[{x:X0,y:45},{x:X1,y:45}],{w:.7,amp:1.8,wave:16,leaf:2.4,every:2,seed:3,curl:.3});}
  // the panelling below the chair rail: raised panels in mahogany with a gold line inlaid, a moulded rail, a skirting
  const rail=yb-66;
  {const wd=T.wood(41,512,128,MAHOG);c.fillStyle=pat(c,wd,.16);c.fillRect(X0,rail,X1-X0,yb-rail);c.fillStyle=rgba('#000000',.2);c.fillRect(X0,rail,X1-X0,yb-rail);
    for(let x=-150;x<X1;x+=58){woodPanel(c,x+6,rail+10,46,yb-rail-22,{seed:41+((x/58)|0)%3*2,inlay:true});spray(c,x+29,yb-18,29,25,.74);}
    // the chair rail: a rounded profile, bright on its top, a gold bead under it, the vine inlaid
    c.fillStyle=pat(c,wd,.16);c.fillRect(X0,rail-6,X1-X0,9);moulding(c,X0,X1,rail-6,[[1.2,rgba('#ffd8b0',.45)],[2,rgba('#ffd8b0',.15)],[3,rgba('#000000',.05)],[2.8,rgba('#000000',.45)]]);
    c.fillStyle=lin(c,0,rail+3,0,rail+5,[[0,C.goldL],[1,C.goldD]]);c.fillRect(X0,rail+3,X1-X0,1.6);
    vine(c,[{x:X0,y:rail+7},{x:X1,y:rail+7}],{w:.55,amp:1.2,wave:12,leaf:1.7,every:2,seed:5,shadow:false});
    c.fillStyle=lin(c,0,rail-6,0,rail-20,[[0,rgba('#000000',.35)],[1,rgba('#000000',0)]]);c.fillRect(X0,rail-20,X1-X0,14);
    // the skirting: dark, a gold bead on its top edge
    c.fillStyle=pat(c,wd,.16);c.fillRect(X0,yb-10,X1-X0,10);c.fillStyle=rgba('#000000',.45);c.fillRect(X0,yb-10,X1-X0,10);c.fillStyle=lin(c,0,yb-10,0,yb-8.6,[[0,C.goldL],[1,C.goldD]]);c.fillRect(X0,yb-10,X1-X0,1.4);}
  // two tall arched windows onto the street
  archWindow(c,150+OX()-48,80,150+OX()+48,228,11);archWindow(c,300+OX()-48,80,300+OX()+48,228,23);
  const bl=blown();
  if(bl){windowBlown(c,150+OX()-48,80,150+OX()+48,228,11,1);windowBlown(c,300+OX()-48,80,300+OX()+48,228,23,.5);}
  for(const x of PILS)pilaster(c,x,26,x===16&&bl?null:[118,170]);
  smallFrames(c);
  for(const x of [272,424])sconce(c,x,148);
  // the street door at the left end of the wall: after the grenade only its hole, where the picture and the sconce were
  if(bl)frontDoorBlown(c);else{sconce(c,16,148);picture(c,64,104,54,72);}
  // the kitchen door: a moulded architrave, an arched transom with the kitchen's light, a brass plate
  {const x0=dX-32,x1=dX+32,top=yb-132,wd=T.wood(51,512,128,WALNUT);c.fillStyle=pat(c,wd,.14);c.fillRect(x0-12,top-28,x1-x0+24,yb-top+28);c.fillStyle=rgba('#000000',.3);c.fillRect(x0-12,top-28,x1-x0+24,yb-top+28);
    c.fillStyle=rgba('#ffcf9a',.2);c.fillRect(x0-12,top-28,x1-x0+24,1);c.fillRect(x0-12,top-28,1,yb-top+28);c.fillStyle=rgba('#000000',.5);c.fillRect(x1+11,top-28,1,yb-top+28);
    c.save();c.beginPath();c.arc(dX,top,32,Math.PI,0);c.closePath();c.clip();c.fillStyle=lin(c,0,top-32,0,top,[[0,'#3a4a44'],[1,'#8a9a84']]);c.fillRect(x0,top-32,64,32);glow(c,dX,top,30,'#ffcf86',.35);
    c.strokeStyle='#160a07';c.lineWidth=1.6;for(let k=1;k<5;k++){const a=Math.PI+k*Math.PI/5;c.beginPath();c.moveTo(dX,top);c.lineTo(dX+Math.cos(a)*32,top+Math.sin(a)*32);c.stroke();}c.restore();
    c.strokeStyle=rgba(C.gold,.8);c.lineWidth=1.07;c.beginPath();c.arc(dX,top,34,Math.PI,0);c.stroke();
    c.fillStyle=lin(c,0,top,0,yb,[[0,'#1c2a2a'],[.6,'#33463f'],[1,'#5a6a58']]);c.fillRect(x0,top,64,yb-top);
    c.strokeStyle=rgba('#0a1210',.5);c.lineWidth=1.51;for(let y=top+40;y<yb;y+=7){c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();}glow(c,dX,yb-40,60,'#ffb866',.35);
    c.fillStyle=rgba(C.gold,.6);c.fillRect(x0-3,top,1,yb-top);c.fillRect(x1+2,top,1,yb-top);}
  // the bistro's name over the door: gilt on black glass, a lantern at its heart, two small lamps on it
  {const sx=dX,sy=86;c.fillStyle=rgba('#000000',.55);c.fillRect(sx-74,sy-22,152,42);c.fillStyle='#0a0607';c.fillRect(sx-76,sy-26,152,42);c.fillStyle=lin(c,0,sy-24,0,sy+14,[[0,'#18121c'],[1,'#07050a']]);c.fillRect(sx-73,sy-23,146,36);
    c.fillStyle=lin(c,sx-73,sy-23,sx+73,sy+13,[[0,rgba('#ffffff',0)],[.4,rgba('#ffffff',.05)],[.45,rgba('#ffffff',.1)],[.5,rgba('#ffffff',0)],[1,rgba('#ffffff',0)]]);c.fillRect(sx-73,sy-23,146,36);
    c.strokeStyle=rgba(C.gold,.85);c.lineWidth=1;c.strokeRect(sx-70,sy-20,140,30);
    EnvSigns.leaf(c,'Lantern Bistro',sx,sy+1.5,16,{run:1,taper:1,bold:1.4,shade:'#7a1c1a',glow:.18});
    vine(c,[{x:sx-62,y:sy+6},{x:sx-6,y:sy+6}],{w:.5,amp:.7,wave:7,leaf:1.2,every:2,seed:8,shadow:false});vine(c,[{x:sx+6,y:sy+6},{x:sx+62,y:sy+6}],{w:.5,amp:.7,wave:7,leaf:1.2,every:2,seed:9,shadow:false});
    c.fillStyle='#0a0607';c.beginPath();c.moveTo(sx-6,sy-30);c.lineTo(sx,sy-36);c.lineTo(sx+6,sy-30);c.fill();c.fillStyle=C.goldL;c.fillRect(sx-4,sy-30,8,9);c.fillStyle='#0a0607';c.fillRect(sx-5,sy-21,10,2);glow(c,sx,sy-26,18,'#ffc070',.6);
    for(const k of [-1,1]){const lx=sx+k*84,ly=sy-28;c.strokeStyle=C.goldD;c.lineWidth=1.51;c.beginPath();c.moveTo(lx,ly);c.lineTo(lx-k*10,ly+6);c.stroke();c.fillStyle=C.gold;c.beginPath();c.moveTo(lx-k*10-4,ly+6);c.lineTo(lx-k*10+4,ly+6);c.lineTo(lx-k*10,ly+10);c.fill();glow(c,lx-k*10,ly+12,26,'#ffcf86',.35);}
    // (KITCHEN cut in a brass plate, waxed black, a screw at each end)
    c.fillStyle='rgba(0,0,0,.5)';c.fillRect(dX-20,yb-143,41,11);c.fillStyle=lin(c,0,yb-144,0,yb-133,[[0,C.goldL],[.5,C.gold],[1,C.goldD]]);c.fillRect(dX-20.5,yb-144,41,11);c.strokeStyle=rgba('#3a2406',.5);c.lineWidth=1.5;c.strokeRect(dX-19.5,yb-143,39,9);EnvSigns.cut(c,'KITCHEN',dX,yb-135.8,5.4,{hand:'trade',x:.86});c.fillStyle='#4a3210';for(const s of [-18,18]){c.beginPath();c.arc(dX+s,yb-138.5,.9,0,TAU);c.fill();}}
  // the tank, floor to ceiling, between the kitchen door and the bar
  tankPaint(c);
  // the bar: a back bar of mahogany, glass shelves of bottles lit from below, an arched gilt mirror gone old, the counter and its brass
  {const x0=TANK.wx1+OX()+26,x1=X1,top=56,cy=yb-74,wd=T.wood(61,512,128,MAHOG),r=rng(77);
    c.fillStyle=pat(c,wd,.16,90);c.fillRect(x0,top,x1-x0,cy-top);c.fillStyle=rgba('#000000',.5);c.fillRect(x0,top,x1-x0,cy-top);
    c.fillStyle=pat(c,wd,.16);c.fillRect(x0-4,top-8,x1-x0+8,12);moulding(c,x0-4,x1,top-8,[[1,rgba('#ffd8b0',.4)],[2,rgba('#000000',.2)],[4,rgba('#ffd8b0',.08)],[5,rgba('#000000',.45)]]);
    vine(c,[{x:x0,y:top-1},{x:x1,y:top-1}],{w:.6,amp:1.2,wave:10,leaf:1.6,every:2,seed:12,shadow:false});
    // the mirror: old silvering, the room's lights in it, the monogram etched, a carved gilt frame
    const mx=x0+176,mw=96,mtop=top+40,arch=(m)=>{c.beginPath();c.moveTo(mx-mw/2-m,cy-6);c.lineTo(mx-mw/2-m,mtop);c.arc(mx,mtop,mw/2+m,Math.PI,0);c.lineTo(mx+mw/2+m,cy-6);c.closePath();};
    arch(8);c.fillStyle=lin(c,mx-mw/2-8,0,mx+mw/2+8,0,[[0,C.goldDD],[.2,C.gold],[.45,C.goldL],[.7,C.gold],[1,C.goldDD]]);c.fill();
    c.strokeStyle=rgba('#3a2406',.7);c.lineWidth=1.48;arch(5);c.stroke();arch(2.5);c.stroke();c.fillStyle=rgba('#fff2c0',.5);for(let a=Math.PI;a<=TAU+.01;a+=.09){c.beginPath();c.arc(mx+Math.cos(a)*(mw/2+6.5),mtop+Math.sin(a)*(mw/2+6.5),.6,0,TAU);c.fill();}
    c.save();arch(0);c.clip();c.drawImage(T.silver(9,256,320),mx-mw/2,top-12,mw,cy-top+12);
    for(let i=0;i<5;i++){glow(c,mx-mw/2+10+i*19,top+70+(i%2)*8,9,'#ffcf86',.55);glow(c,mx-mw/2+10+i*19,top+70+(i%2)*8,22,'#ff9a50',.12);}
    c.fillStyle=rgba('#2a0c10',.45);c.fillRect(mx-mw/2,cy-36,mw,30);for(let i=0;i<12;i++){const bx=mx-mw/2+4+i*7.6;c.fillStyle=rgba('#0a0606',.7);c.fillRect(bx,cy-26-r()*10,3.6,30);}
    c.fillStyle=lin(c,mx-mw/2,top,mx+mw/2,cy,[[0,rgba('#ffffff',0)],[.3,rgba('#ffffff',.06)],[.34,rgba('#ffffff',.11)],[.4,rgba('#ffffff',.02)],[1,rgba('#ffffff',0)]]);c.fillRect(mx-mw/2,top-10,mw,cy-top+10);
    EnvSigns.leaf(c,'LB',mx,mtop+4,13,{hand:'lamp',shade:'#3a1410',glow:.1});c.restore();
    // shelves of bottles either side, glass shelves on brass brackets, each lit from below
    const shelf=(sx0,sx1)=>{for(let row=0;row<3;row++){const sy=top+46+row*36;c.save();c.globalCompositeOperation='lighter';c.fillStyle=lin(c,0,sy-32,0,sy,[[0,rgba('#ffb866',0)],[1,rgba('#ffb866',.24)]]);c.fillRect(sx0,sy-32,sx1-sx0,32);c.restore();
        for(let x=sx0+3;x<sx1-6;){const h=14+r()*12,bw=3.8+r()*2.6;bottle(c,x,sy,bw,h,['#5a1a1a','#1a3a24','#6a4a1a','#2a1a3a','#4a0e14','#1a2a3a','#3a2a10','#6a6a50'][Math.floor(r()*8)],r);x+=bw+1.6+r()*3;}
        c.fillStyle=rgba('#c8e0e0',.35);c.fillRect(sx0,sy,sx1-sx0,1.6);c.fillStyle=rgba('#ffffff',.5);c.fillRect(sx0,sy,sx1-sx0,.5);
        for(let bx=sx0+10;bx<sx1;bx+=60){c.fillStyle=C.goldD;c.beginPath();c.moveTo(bx,sy+1.6);c.lineTo(bx+5,sy+1.6);c.lineTo(bx+1,sy+6);c.fill();}}};
    shelf(x0+8,mx-mw/2-16);shelf(mx+mw/2+16,x1);
    // the counter: mahogany panels, a polished top with the bottles in it, brass rail along the top and a foot rail
    c.fillStyle=pat(c,wd,.16);c.fillRect(x0-14,cy,x1-x0+14,yb-cy);c.fillStyle=rgba('#000000',.3);c.fillRect(x0-14,cy,x1-x0+14,yb-cy);
    for(let x=x0-10;x<x1;x+=44){woodPanel(c,x+4,cy+12,36,yb-cy-26,{seed:83+((x/44)|0)%3*2,inlay:true,bevel:3});spray(c,x+22,yb-19,24,34,.85);}
    c.fillStyle=pat(c,wd,.14);c.fillRect(x0-18,cy-7,x1-x0+18,9);c.fillStyle=lin(c,0,cy-7,0,cy+2,[[0,rgba('#ffd8b0',.5)],[.2,rgba('#ffd8b0',.2)],[.5,rgba('#000000',0)],[1,rgba('#000000',.5)]]);c.fillRect(x0-18,cy-7,x1-x0+18,9);
    c.save();c.globalCompositeOperation='lighter';for(let x=x0;x<x1;x+=7){c.fillStyle=rgba('#ffcf86',.06+r()*.08);c.fillRect(x,cy-6.5,2+r()*3,1.2);}c.restore();
    c.fillStyle=lin(c,0,cy+3,0,cy+7,[[0,C.goldL],[.4,C.gold],[1,C.goldDD]]);c.fillRect(x0-16,cy+3,x1-x0+16,3.4);c.fillStyle=rgba('#fffbe8',.7);c.fillRect(x0-16,cy+3.6,x1-x0+16,.5);
    c.fillStyle=lin(c,0,yb-14,0,yb-9,[[0,C.goldL],[.4,C.gold],[1,C.goldDD]]);c.fillRect(x0-16,yb-14,x1-x0+16,3.6);c.fillStyle=rgba('#fffbe8',.6);c.fillRect(x0-16,yb-13.4,x1-x0+16,.5);
    for(let x=x0;x<x1;x+=60){c.fillStyle=lin(c,x,0,x+3,0,[[0,C.goldD],[.5,C.goldL],[1,C.goldD]]);c.fillRect(x,yb-14,3,14);}
    // on the counter: a brass till, bottles, glasses, a bowl of lemons
    {const tx=x0+300,ty=cy-7;c.fillStyle=lin(c,tx-12,0,tx+12,0,[[0,C.goldDD],[.4,C.goldL],[.6,C.gold],[1,C.goldD]]);c.fillRect(tx-12,ty-16,24,16);c.beginPath();c.moveTo(tx-10,ty-16);c.quadraticCurveTo(tx,ty-27,tx+10,ty-16);c.fill();
      c.fillStyle='#1a0c0b';c.fillRect(tx-8,ty-12,16,5);c.fillStyle=rgba('#fff3d0',.8);c.fillRect(tx-6,ty-11,3,3);c.fillRect(tx-1,ty-11,3,3);c.strokeStyle=rgba('#3a2406',.6);c.lineWidth=1.5;for(let k=0;k<3;k++){c.beginPath();c.moveTo(tx-10,ty-5+k*1.6);c.lineTo(tx+10,ty-5+k*1.6);c.stroke();}}
    for(const [bx,k] of [[x0+40,0],[x0+52,1],[x0+120,0],[x0+250,1],[x0+268,0]])bottle(c,bx,cy-7,5,20,k?'#12301c':'#3a0812',r);
    for(const gx of [x0+70,x0+84,x0+230]){c.strokeStyle=rgba('#e8f0f0',.6);c.lineWidth=.99;c.beginPath();c.moveTo(gx-3,cy-17);c.quadraticCurveTo(gx,cy-10,gx+3,cy-17);c.moveTo(gx,cy-11);c.lineTo(gx,cy-7);c.moveTo(gx-2.5,cy-7);c.lineTo(gx+2.5,cy-7);c.stroke();c.fillStyle=rgba('#7a0a1a',.8);c.beginPath();c.moveTo(gx-2.4,cy-14);c.quadraticCurveTo(gx,cy-10.5,gx+2.4,cy-14);c.fill();}
    {const bx=x0+200,by=cy-7;c.fillStyle=lin(c,bx-9,0,bx+9,0,[[0,'#9aa4a8'],[.5,'#e8eef0'],[1,'#8a9498']]);c.beginPath();c.moveTo(bx-9,by-6);c.quadraticCurveTo(bx,by+2,bx+9,by-6);c.closePath();c.fill();for(const [lx,ly] of [[-4,-7],[0,-8],[4,-7],[-2,-10],[2,-10]]){c.fillStyle=rad(c,bx+lx-.6,by+ly-.6,.2,2.6,[[0,'#fff4a0'],[1,'#c8a020']]);c.beginPath();c.ellipse(bx+lx,by+ly,2.6,2.1,0,0,TAU);c.fill();}}
    glow(c,mx,cy-40,140,'#ffb866',.1,.6);
    // a row of little lamps hung under the counter's lip, one between each two panels, their light down the front of it and out on the
    // boards; more glasses and bottles stood along the back of the counter, lit from the shelves
    c.fillStyle=lin(c,0,cy+7,0,yb-10,[[0,rgba('#ffb055',.24)],[.6,rgba('#ffb055',.07)],[1,rgba('#ffb055',0)]]);c.fillRect(x0-14,cy+7,x1-x0+14,yb-cy-17);
    for(let x=x0-10;x<x1+40;x+=44){E.softCone(c,x,cy+8,5,38,yb-cy-14,'#ffb866',.34,0);c.fillStyle=C.goldD;c.fillRect(x-2.6,cy+6,5.2,2.6);c.fillStyle='#fff0cc';c.fillRect(x-1.8,cy+8.4,3.6,2);glow(c,x,cy+9.5,13,'#ffc477',.6);}
    {const q=rng(642);for(let x=x0+6;x<x1;x+=5.4+q()*5){if(Math.abs(x-x0-200)<14||Math.abs(x-x0-300)<16)continue;const k=q();if(k<.5)bottle(c,x,cy-7,3.6+q()*1.6,11+q()*9,['#6a4a1a','#1a3a24','#8a6a2a','#4a0e14','#6a6a50'][Math.floor(q()*5)],q);else if(k<.8){c.fillStyle=rgba('#ffe0b0',.4);c.fillRect(x,cy-13,3.4,6);c.fillStyle=rgba('#ffffff',.6);c.fillRect(x+.5,cy-13,.8,6);}}
      c.save();c.globalCompositeOperation='lighter';c.fillStyle=lin(c,0,cy-34,0,cy-7,[[0,rgba('#ffb866',0)],[1,rgba('#ffb866',.2)]]);c.fillRect(x0,cy-34,x1-x0,27);c.restore();}
    // three lanterns hung small and high over the counter
    for(const [hx,hy] of [[x0+18,84],[x0+122,96],[x0+246,82]]){c.strokeStyle='#0a0606';c.lineWidth=1.5;c.beginPath();c.moveTo(hx,44);c.lineTo(hx,hy-14);c.stroke();c.strokeStyle=rgba(C.goldD,.8);c.setLineDash([1.6,1.4]);c.beginPath();c.moveTo(hx,44);c.lineTo(hx,hy-14);c.stroke();c.setLineDash([]);const L=lanternSpr(true);if(L)c.drawImage(L,hx-20*.72,hy-26*.72,40*.72,52*.72);glow(c,hx,hy,16,'#ffd090',.55);glow(c,hx,hy,58,'#ffb060',.2);}
  }
  // the floor: herringbone in a dark polished wood, the windows and the bar lying in it, a path walked dull down the middle
  {const pts=[pp(X0,GB,FAR),pp(X1,GB,FAR),pp(X1+110,GB,E.NEAR),pp(X0,GB,E.NEAR)];c.save();poly(c,pts);c.clip();
    c.save();floorT(c);c.fillStyle=pat(c,T.herringbone({T:128,k:4,sc:4,seed:11}),.25);c.fillRect(X0-60,E.NEAR-10,X1-X0+240,FAR-E.NEAR+20);
    c.restore();polish(c,X0,X1+110,yb);c.save();floorT(c);
    // the polish: reflected light from the back of the room fading toward us, a duller walked band
    const sheen=c.createLinearGradient(0,FAR,0,0);sheen.addColorStop(0,'rgba(255,190,130,.12)');sheen.addColorStop(.35,'rgba(255,190,130,.03)');sheen.addColorStop(1,'rgba(255,190,130,0)');c.fillStyle=sheen;c.fillRect(X0-60,0,X1-X0+120,FAR);
    c.fillStyle='rgba(120,90,70,.06)';c.fillRect(X0-60,40,X1-X0+120,90);c.restore();
    E.fallKeep(c,X0,X1+120,yb,[[yb,.12],[yb+(GB+100-yb)*.4,.22],[GB+100,.72]]);
    c.globalCompositeOperation='lighter';
    for(const wx of [150,300]){const a=pp(wx-40,GB,FAR-2),b=pp(wx+40,GB,FAR-2),e=pp(wx+70,GB,FAR-90),f=pp(wx-10,GB,FAR-90);c.fillStyle=lin(c,0,a.y,0,e.y,[[0,rgba('#8aa0d0',.13)],[1,rgba('#8aa0d0',0)]]);poly(c,[a,b,e,f]);c.fill();}
    {const a=pp(dX+20,GB,FAR-2),b=pp(X1,GB,FAR-2),e=pp(X1,GB,FAR-60),f=pp(dX+20,GB,FAR-60);c.fillStyle=lin(c,0,a.y,0,e.y,[[0,rgba('#ffb866',.14)],[1,rgba('#ffb866',0)]]);poly(c,[a,b,e,f]);c.fill();}
    for(const sx of bl?[272,424]:[272,424,16]){const q=pp(sx-OX(),GB,FAR-4);c.fillStyle=lin(c,0,q.y,0,q.y+46,[[0,rgba('#ffc27a',.12)],[1,rgba('#ffc27a',0)]]);c.fillRect(q.x-10,q.y,20,46);}
    c.restore();
    // where the floor meets the wall, the dark gathers
    c.fillStyle=lin(c,0,yb-4,0,yb+12,[[0,rgba('#000000',.65)],[1,rgba('#000000',0)]]);c.fillRect(X0,yb-4,X1-X0,16);}
  // the rug: knotted pile in red and navy and gold, a border of lozenges, a medallion, worn pale where it is walked, fringed at the ends
  {const x0=200,x1=700,d0=58,d1=128,RW=x1-x0,RD=d1-d0,TT=T,hx=TT.hex,navy=hx('#151321'),red=hx('#5a0c16'),deep=hx('#3a0610'),gold=hx('#c89a48'),ivory=hx('#d8c8a0'),wine=hx('#7a1a24');
    const nn=TT.noise2(17,32);
    const col=(u,v)=>{const X=u*RW,D=v*RD,e=Math.min(X,RW-X,D,RD-D);let k;
      if(e<2.2)k=navy;
      else if(e<8.4){const along=(D<2.2+6.2||D>RD-8.4)&&X>8.4&&X<RW-8.4?X:D,m=((along%9)+9)%9-4.5,cc=e-5.3,dd=Math.abs(m)/4.3+Math.abs(cc)/2.9;k=dd<.55?wine:dd<1?gold:navy;}
      else if(e<9.4)k=gold;else if(e<11)k=deep;
      else{const mx2=X-RW/2,md=D-RD/2,me=(mx2*mx2)/(62*62)+(md*md)/(22*22);
        const ang=Math.atan2(md/22,mx2/62),rr=Math.sqrt(me)/(1-.07*Math.abs(Math.cos(ang*8)));
        if(rr<1){if(rr>.9)k=navy;else if(rr>.86)k=gold;else if(rr<.16)k=gold;else if(rr<.22)k=wine;
          else if(rr<.52){const pet=Math.abs(Math.cos(ang*6))*(1-(rr-.22)/.3*.6);k=pet>.62?gold:pet>.45?wine:deep;}
          else{const pal=Math.abs(Math.cos(ang*12));k=(pal>.92&&rr>.6&&rr<.8)?gold:(rr>.56&&rr<.6)?wine:navy;}}
        else{const lx=((X%14)+14)%14-7,ld=((D%11)+11)%11-5.5,fl=Math.abs(lx)/3.2+Math.abs(ld)/2.4;k=fl<.45?ivory:fl<.8?gold:red;if(fl>=.8&&(Math.abs(lx-ld*1.27)<.5||Math.abs(lx+ld*1.27)<.5))k=wine;}}
      // wear: the pile thin where feet have gone, the colours paling toward the middle
      const w=TT.fbm(nn,u*6,v*2,3),walk=Math.exp(-Math.pow((v-.5)*3,2))*.35*clamp((w-.35)*2,0,1);return TT.lerp3(k,[150,120,100],walk);};
    const rug=TT.rug('dining',Math.round(RW*2.6),Math.round(RD*2.6),col,7);
    c.save();floorT(c);c.fillStyle=rgba('#000000',.45);c.fillRect(x0+1.5,d0-1.5,RW,RD);c.drawImage(rug,x0,d0,RW,RD);
    c.fillStyle=lin(c,0,d0,0,d1,[[0,rgba('#000000',.25)],[.5,rgba('#000000',0)],[1,rgba('#ffcf9a',.05)]]);c.fillRect(x0,d0,RW,RD);
    // the fringe at each end
    for(const fx of [x0,x1]){const s=fx===x0?-1:1;for(let d=d0+1;d<d1-.5;d+=1.1){c.strokeStyle=rgba('#d8ccb0',.75);c.lineWidth=.9;c.beginPath();c.moveTo(fx,d);c.lineTo(fx+s*(4+Math.sin(d*3.1)*1.2),d+Math.sin(d*1.7)*.6);c.stroke();}}
    c.restore();}
  if(bl)floorBlown(c);
  // warm haze under the ceiling
  c.fillStyle=rgba('#2a0c10',.22);c.fillRect(X0,T0-40,X1-X0,16-COF-T0+40);haze(c,X0,X1,16-COF,90,'#2a0c10',.22,true);
  // and low along the foot of the wall, thin, warm, green by the tank
  c.save();c.globalCompositeOperation='lighter';for(const [a,b,col,k] of [[X0,TANK.wx0+OX()-20,'#b8763a',.075],[TANK.wx0+OX()-20,TANK.wx1+OX()+20,'#5a9a78',.09],[TANK.wx1+OX()+20,X1,'#c88a44',.09]]){c.fillStyle=lin(c,0,yb-46,0,yb+34,[[0,rgba(col,0)],[.55,rgba(col,k)],[1,rgba(col,0)]]);c.fillRect(a,yb-46,b-a,80);}c.restore();}

// the doors swing, the sconces breathe: drawn every frame over the layer
function live(){const t=S.t,yb=yB(),dX=DOORX(),top=yb-132,o=typeof diningDoorOpen==='function'?diningDoorOpen():0,w=31*Math.cos(o*1.28),grow=o*9;
  if(art()){liveArt(t,o);if(blown())liveBlown(t);return;}
  for(const s of [-1,1]){const hinge=dX+s*32,free=hinge-s*w;if(w<1.5)continue;const fy0=top-grow,fy1=yb+grow*.6,q=(u,v)=>({x:lerp(hinge,free,u),y:lerp(lerp(top,fy0,u),lerp(yb,fy1,u),v)});
    ctx.fillStyle='#1c0e0b';ctx.beginPath();ctx.moveTo(hinge,top);ctx.lineTo(free,fy0);ctx.lineTo(free,fy1);ctx.lineTo(hinge,yb);ctx.closePath();ctx.fill();
    // a raised panel low, a porthole high, brass kick plate, the vine along the middle rail
    const pa=[q(.14,.6),q(.86,.6),q(.86,.9),q(.14,.9)];ctx.fillStyle='#26130e';ctx.beginPath();ctx.moveTo(pa[0].x,pa[0].y);for(const p of pa.slice(1))ctx.lineTo(p.x,p.y);ctx.closePath();ctx.fill();
    ctx.strokeStyle=rgba(C.gold,.35);ctx.lineWidth=1.01;ctx.stroke();
    const pc=q(.5,.3),rx=Math.max(1,7*w/31);ctx.fillStyle=C.goldD;ctx.beginPath();ctx.ellipse(pc.x,pc.y,rx+1.8,9.6,0,0,TAU);ctx.fill();
    ctx.fillStyle=lin(ctx,0,pc.y-8,0,pc.y+8,[[0,'#ffe6b0'],[1,'#ff9a50']]);ctx.beginPath();ctx.ellipse(pc.x,pc.y,rx,7.8,0,0,TAU);ctx.fill();glow(ctx,pc.x,pc.y,16,'#ffb866',.35);
    const kp=[q(0,.93),q(1,.93),q(1,.985),q(0,.985)];ctx.fillStyle=C.goldD;ctx.beginPath();ctx.moveTo(kp[0].x,kp[0].y);for(const p of kp.slice(1))ctx.lineTo(p.x,p.y);ctx.closePath();ctx.fill();
    ctx.fillStyle=rgba(C.rim,.35);ctx.fillRect(Math.min(hinge,free),top,Math.abs(free-hinge),.8);}
  const f=.95+.05*Math.sin(t*5.3);for(const x of blown()?[272,424]:[272,424,30])glow(ctx,x,144,24,'#ffd8a0',.25*f);
  liveTank(t);
  if(blown())liveBlown(t);}
// (from the pictures: the ceiling on up over the layer, the kitchen's light past a leaf as it swings and the leaves themselves cut out
// of the wall, the tank's life, the sconces' breath)
function liveArt(t,o){const yb=yB(),dX=DOORX(),top=yb-129,T=typeof cam!=='undefined'?cam.T:0;ctx.save();ctx.imageSmoothingEnabled=true;
  if(T-40<-90)ctx.drawImage(PIC.im.ceil,WALLP.x,-330,WALLP.w,241);
  if(o>.01){const w=31*Math.cos(o*1.28),gr=o*9;ctx.fillStyle=lin(ctx,0,top,0,yb,[[0,'#1a2420'],[.55,'#4a5a48'],[1,'#8a7a50']]);ctx.fillRect(dX-31,top,62,yb-top);glow(ctx,dX,yb-50,60,'#ffc070',.5);
    for(const s of [-1,1]){const n=6;for(let i=0;i<n;i++){const u0=i/n,u1=(i+1)/n,g=gr*(u0+u1)/2,hx=dX+s*31,a=hx-s*w*u0,b=hx-s*w*u1,sa=hx-s*31*u0,sb=hx-s*31*u1;wallBit(ctx,Math.min(sa,sb),top,31/n,yb-top,Math.min(a,b)-.2,top-g,Math.abs(b-a)+.4,yb-top+g*1.6);}}}
  ctx.restore();
  for(const x of blown()?[272,424]:[272,424,30])glow(ctx,x,143,34,'#ffb878',.10+.03*Math.sin(t*5.1+x));
  liveTank(t);}
// ---------- after the grenade (S.bistro==='blown') ----------
// The street door, at the left end of the wall, is a hole: the doors blown in across the floor, the frame splintered, soot fanned up
// the wall round it and out across the parquet, glass and splinters thrown into the room. Through the hole Lamplight Street, cold and
// wet under its lamps; its light lies in through the doorway across the floor. Smoke drifts in under the ceiling.
function blown(){return typeof S!=='undefined'&&S.bistro==='blown';}
// the doorway on the wall (screen units, the wall's own frame) and on the floor (plane x, depth)
const FD={cx:76,w:64,ar:32};
function fdG(){const yb=yB();return{x0:FD.cx-FD.w/2,x1:FD.cx+FD.w/2,cx:FD.cx,top:yb-132,ar:FD.ar,yb,px:FD.cx-OX()};}
function doorPath(c,G,m){c.beginPath();c.moveTo(G.x0-m,G.yb);c.lineTo(G.x0-m,G.top);c.arc(G.cx,G.top,G.ar+m,Math.PI,0);c.lineTo(G.x1+m,G.yb);c.closePath();}
// soot over the wall: a dark fan from a point
function sootD(c,x,y,R,a,sq){c.save();c.translate(x,y);if(sq)c.scale(1,sq);c.fillStyle=rad(c,0,0,0,R,[[0,rgba('#040202',a)],[.45,rgba('#040202',a*.6)],[1,rgba('#040202',0)]]);c.beginPath();c.arc(0,0,R,0,TAU);c.fill();c.restore();}
// raw wood standing out of a broken edge
function splint(c,pts,n,seed,cx,cy,len){const r=rng(seed);
  for(let i=0;i<n;i++){const k=Math.floor(r()*(pts.length-1)),u=r(),a=pts[k],b=pts[k+1],ex=lerp(a.x,b.x,u),ey=lerp(a.y,b.y,u),an=Math.atan2(cy-ey,cx-ex)+(r()-.5)*.9,L=2+r()*(len||6),wd=.6+r()*1.4;
    c.fillStyle=r()<.6?'#8a5a34':'#5e3a20';c.beginPath();c.moveTo(ex-Math.sin(an)*wd,ey+Math.cos(an)*wd);c.lineTo(ex+Math.sin(an)*wd,ey-Math.cos(an)*wd);c.lineTo(ex+Math.cos(an)*L,ey+Math.sin(an)*L);c.closePath();c.fill();
    c.strokeStyle=rgba('#1a0a04',.7);c.lineWidth=.6;c.stroke();}}
// Lamplight Street seen out through the hole: the houses across the way with their windows lit, a lamp on the far kerb, the wet
// setts holding its light, the blast's smoke still hanging in the street, a fine rain in the cold light
function streetHole(c,x,y,w,h){const r=rng(613);
  c.fillStyle=lin(c,0,y,0,y+h,[[0,'#070a14'],[.3,'#101628'],[.55,'#1a1c2c'],[1,'#121018']]);c.fillRect(x,y,w,h);
  const fb=y+h*.72;
  // (the same city as the windows', its low end: its pipes over the same low roofs)
  E.sprawl(c,-270,VIEW.px,500,168,90,{S:.9,hour:'night',far:.06,lit:1.3,seed:219,hazeCol:'#22303e',hazeA:.5,hazeH:40});glow(c,x+w*.6,150,60,'#2f9f80',.18,.6);
  // the houses across the street: dark stucco and brick, warm windows, the ground floor shops
  let bx=x-8;while(bx<x+w){const bw=26+r()*20,bt=y+h*(.24+r()*.07);c.fillStyle=mix('#0d0c12','#17131a',r());c.fillRect(bx,bt,bw,fb-bt);
    if(r()<.6){c.beginPath();c.moveTo(bx,bt+.5);c.lineTo(bx+bw/2,bt-11);c.lineTo(bx+bw,bt+.5);c.closePath();c.fill();}else c.fillRect(bx+bw*.66,bt-7,3.8,8);
    c.fillStyle=rgba('#ffcf86',.07);c.fillRect(bx+bw-1,bt,1,fb-bt);
    for(let wy=bt+6;wy<fb-18;wy+=13)for(let wx=bx+4;wx<bx+bw-5;wx+=9){if(r()<.36){c.fillStyle=rgba('#ffc477',.5+r()*.4);c.fillRect(wx,wy,3.6,6);c.fillStyle=rgba('#3a1010',.55);c.fillRect(wx,wy,1.3,6);}else{c.fillStyle=rgba('#22243a',.75);c.fillRect(wx,wy,3.6,6);}}
    c.fillStyle=rgba('#ffb866',.32);c.fillRect(bx+3,fb-12,bw-6,8);bx+=bw+1.5;}
  // the far pavement and the road, wet
  c.fillStyle=lin(c,0,fb,0,y+h,[[0,'#262028'],[.25,'#1a1620'],[1,'#0e0c12']]);c.fillRect(x,fb,w,y+h-fb);
  c.fillStyle=rgba('#d8c0a8',.25);c.fillRect(x,fb+h*.08,w,.6);
  // an elven lamp on the far kerb, its post and its glow, its light running down the wet road
  const lx=x+w*.68,ly=y+h*.36;c.fillStyle='#07060a';c.fillRect(lx-1,ly,2,fb+h*.06-ly);c.fillRect(lx-2.4,fb+h*.06-3,4.8,3);
  glow(c,lx,ly-2,10,'#fff2d4',.95);glow(c,lx,ly-2,34,'#ffc277',.35);
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<30;i++){const yy=fb+h*.1+r()*(y+h-fb-h*.1),k=1-(yy-fb)/(y+h-fb);c.fillStyle=rgba('#ffc477',.28*k);c.fillRect(lx+(r()-.5)*9,yy,2+r()*5,.8);}c.restore();
  // the cold of the night over it all, the smoke hanging in the street, the rain falling through the light
  c.fillStyle=rgba('#9ab4e0',.1);c.fillRect(x,y,w,h);
  for(let i=0;i<6;i++){const sx=x+r()*w,sy=y+h*(.2+r()*.5),R=10+r()*18;c.fillStyle=rad(c,sx,sy,0,R,[[0,rgba('#6a6470',.28)],[1,rgba('#6a6470',0)]]);c.fillRect(sx-R,sy-R,2*R,2*R);}
  c.strokeStyle=rgba('#c8d8f0',.22);c.lineWidth=.35;c.beginPath();for(let i=0;i<34;i++){const rx=x+r()*w,ry=y+r()*h,len=4+r()*6;c.moveTo(rx,ry);c.lineTo(rx-1.2,ry+len);}c.stroke();}
function frontDoorBlown(c){const G=fdG(),{x0,x1,cx,top,ar,yb}=G,r=rng(55),wd=TX().wood(51,512,128,WALNUT);
  // the blast's soot up the wall from the hole, and a plume to the ceiling
  sootD(c,cx,yb-46,112,.72,1.1);
  c.save();c.beginPath();c.moveTo(cx-30,top-ar+6);c.bezierCurveTo(cx-40,top-80,cx-70,40,cx-60,-20);c.lineTo(cx+70,-20);c.bezierCurveTo(cx+80,40,cx+44,top-80,cx+30,top-ar+6);c.closePath();
  c.fillStyle=lin(c,0,top-ar+6,0,-20,[[0,rgba('#040202',.62)],[.5,rgba('#040202',.35)],[1,rgba('#040202',0)]]);c.fill();c.restore();
  // the architrave round the hole: walnut like the kitchen door's, its moulding cracked and gone in places
  doorPath(c,G,12);c.fillStyle=pat(c,wd,.14);c.fill();doorPath(c,G,12);c.fillStyle=rgba('#000000',.42);c.fill();
  c.strokeStyle=rgba(C.gold,.6);c.lineWidth=1.07;c.beginPath();c.moveTo(x0-6,yb);c.lineTo(x0-6,top+20);c.moveTo(x0-6,top-4);c.lineTo(x0-6,top);c.arc(cx,top,ar+6,Math.PI,Math.PI*1.3);c.moveTo(cx+Math.cos(Math.PI*1.62)*(ar+6),top+Math.sin(Math.PI*1.62)*(ar+6));c.arc(cx,top,ar+6,Math.PI*1.62,0);c.lineTo(x1+6,yb);c.stroke();
  // a piece of the architrave torn half off, hanging out from the right jamb
  c.save();c.translate(x1+12,top+18);c.rotate(.36);c.fillStyle=pat(c,wd,.14);c.fillRect(-4,0,9,62);c.fillStyle=rgba('#000000',.35);c.fillRect(-4,0,9,62);c.fillStyle=rgba('#ffcf9a',.2);c.fillRect(-4,0,1,62);c.restore();
  // the hole
  doorPath(c,G,0);c.save();c.clip();streetHole(c,x0,top-ar,FD.w,yb-top+ar);
  // the right leaf's top, still on its hinge: a jagged strip of mahogany hanging in the doorway
  c.fillStyle=pat(c,wd,.14);c.beginPath();c.moveTo(x1,top+6);c.lineTo(x1-12,top+8);c.lineTo(x1-10,top+30);c.lineTo(x1-13,top+44);c.lineTo(x1-6,top+38);c.lineTo(x1-4,top+60);c.lineTo(x1,top+52);c.closePath();c.fill();
  c.fillStyle=rgba('#000000',.4);c.fill();c.fillStyle=lin(c,0,top+8,0,top+16,[[0,C.goldL],[1,C.goldD]]);c.fillRect(x1-2,top+8,2,7);
  c.restore();
  // the opening's inner edge: splinters all round it, worst at the jambs where the hinges and the lock were
  const q=[{x:x0,y:yb},{x:x0,y:top}];for(let a=Math.PI;a<=TAU+.01;a+=Math.PI/12)q.push({x:cx+Math.cos(a)*ar,y:top+Math.sin(a)*ar});q.push({x:x1,y:yb});
  splint(c,q,34,91,cx,top+40,7);
  // hinge plates left on the jambs, one bent out
  for(const [hx,hy,a] of [[x0+1,top+14,0],[x0+1,yb-30,.5],[x1-3,yb-30,-.2]]){c.save();c.translate(hx,hy);c.rotate(a);c.fillStyle=lin(c,0,0,2,0,[[0,C.goldD],[1,C.goldL]]);c.fillRect(0,0,2.4,9);c.restore();}
  // the threshold: a step of stone, cracked through and black
  c.fillStyle=lin(c,0,yb-3,0,yb,[[0,'#3a3236'],[1,'#141012']]);c.fillRect(x0-4,yb-3,FD.w+8,3);c.fillStyle=rgba('#040202',.55);c.fillRect(x0-4,yb-3,FD.w+8,3);
  c.strokeStyle=rgba('#000000',.85);c.lineWidth=1.5;c.beginPath();c.moveTo(cx+6,yb-3);c.lineTo(cx+3,yb-1.4);c.lineTo(cx+5,yb);c.stroke();
  // the panelling under the hole's sides took the blast: a few raised panels split and gone
  for(const [px,py,pw,ph] of [[x0-30,yb-56,16,30],[x1+18,yb-50,12,26]]){c.fillStyle='#120806';c.beginPath();c.moveTo(px,py);c.lineTo(px+pw,py+3);c.lineTo(px+pw-2,py+ph);c.lineTo(px+3,py+ph-2);c.closePath();c.fill();
    splint(c,[{x:px,y:py},{x:px+pw,y:py+3},{x:px+pw-2,y:py+ph},{x:px+3,y:py+ph-2},{x:px,y:py}],8,px|0,px+pw/2,py+ph/2,3);}}
// a window the blast shattered: cracks run from where the glass broke, the lower panes are out with shards in their frames, the
// velvet torn and singed; the window nearer the door has it worst (k)
function windowBlown(c,x0,y0,x1,y1,seed,k){const w=x1-x0,ar=w/2,yc=y0+ar,cx=(x0+x1)/2,r=rng(seed*13+7),ry=lerp(yc,y1,.5);
  c.save();c.beginPath();c.moveTo(x0,y1);c.lineTo(x0,yc);c.arc(cx,yc,ar,Math.PI,0);c.lineTo(x1,y1);c.closePath();c.clip();
  // the panes that are out: no glass and no reflection, the street sharp and cold through them, a little smoke in it
  const outs=[[x0,lerp(yc,y1,.45),cx,lerp(yc,y1,.72)],[cx,yc,x1,lerp(yc,y1,.45)]].slice(0,k>=1?2:1);
  for(const [a,b,e,f] of outs){c.fillStyle=rgba('#05060c',.3);c.fillRect(a+1,b+1,e-a-2,f-b-2);c.fillStyle=rgba('#9ab4e0',.06);c.fillRect(a+1,b+1,e-a-2,f-b-2);
    const ring=[{x:a+1,y:b+1},{x:e-1,y:b+1},{x:e-1,y:f-1},{x:a+1,y:f-1},{x:a+1,y:b+1}];
    for(let i=0;i<10;i++){const kk=Math.floor(r()*4),u=r(),p0=ring[kk],p1=ring[kk+1],ex=lerp(p0.x,p1.x,u),ey=lerp(p0.y,p1.y,u),dx=(a+e)/2-ex,dy=(b+f)/2-ey,dl=Math.hypot(dx,dy)||1,L=3+r()*8,wd2=1+r()*2.6,tx=-dy/dl,ty=dx/dl;
      c.fillStyle=rgba('#d8e8f4',.12+r()*.1);c.beginPath();c.moveTo(ex-tx*wd2,ey-ty*wd2);c.lineTo(ex+tx*wd2,ey+ty*wd2);c.lineTo(ex+dx/dl*L,ey+dy/dl*L);c.closePath();c.fill();
      c.strokeStyle=rgba('#ffffff',.35);c.lineWidth=.7;c.stroke();}}
  // cracks across the glass that is left, from where it was struck
  const hx=cx+(r()-.5)*w*.4,hy=lerp(yc,y1,.25);c.strokeStyle=rgba('#e8f0ff',.4);c.lineWidth=.98;
  for(let i=0;i<9;i++){let px=hx,py=hy,a=r()*TAU;c.beginPath();c.moveTo(px,py);for(let j=0;j<5;j++){a+=(r()-.5)*.7;const L=6+r()*12;px+=Math.cos(a)*L;py+=Math.sin(a)*L;c.lineTo(px,py);}c.stroke();}
  c.strokeStyle=rgba('#e8f0ff',.28);c.beginPath();for(let i=1;i<4;i++){c.moveTo(hx+i*5,hy);c.arc(hx,hy,i*5,0,TAU);}c.stroke();
  // the velvet: torn up from the bottom in rags, its torn edges singed, a few still glowing
  const n=10,fw=(w+4)/n;for(let i=0;i<n;i++){if(r()>.45*k+.15)continue;const fx=x0-2+i*fw,top2=ry+6+r()*(y1-ry-10);c.fillStyle='#120a10';c.beginPath();c.moveTo(fx+fw*.2,y1);c.lineTo(fx+fw*.5+(r()-.5)*2,top2);c.lineTo(fx+fw*.8,y1);c.closePath();c.fill();
    c.strokeStyle=rgba('#ff7a2a',.5);c.lineWidth=.8;c.beginPath();c.moveTo(fx+fw*.25,y1-2);c.lineTo(fx+fw*.5,top2+1);c.lineTo(fx+fw*.75,y1-2);c.stroke();}
  c.restore();
  // the sash: one bar of the sunburst snapped and hanging
  c.strokeStyle='#1e0f0a';c.lineWidth=2;c.beginPath();const a=Math.PI+4*Math.PI/6;c.moveTo(cx+Math.cos(a)*ar*.5,yc+Math.sin(a)*ar*.5);c.lineTo(cx+Math.cos(a)*ar*.5+6,yc+Math.sin(a)*ar*.5+12);c.stroke();
  // soot on the side toward the door
  sootD(c,x0-8,lerp(yc,y1,.4),w*.7,.4*k,1.8);}
// on the floor: the scorch out from the doorway, the cold light lying in through it, the two leaves blown in, the picture off the wall,
// splinters and glass and plaster thrown across the parquet
function floorBlown(c){const G=fdG(),px=G.px,r=rng(4401),d0=FAR;
  c.save();floorT(c);
  // the scorch, fanned out from the doorway
  c.save();c.translate(px,d0);c.scale(1,.72);c.fillStyle=rad(c,0,0,0,96,[[0,rgba('#040202',.85)],[.4,rgba('#040202',.55)],[.75,rgba('#040202',.2)],[1,rgba('#040202',0)]]);c.beginPath();c.arc(0,0,96,Math.PI,TAU);c.fill();c.restore();
  for(let i=0;i<16;i++){const a=Math.PI*1.04+r()*Math.PI*.92,L=50+r()*60,w2=.04+r()*.05;c.fillStyle=lin(c,px,d0,px+Math.cos(a)*L,d0+Math.sin(a)*L*.72,[[0,rgba('#040202',.45)],[1,rgba('#040202',0)]]);
    c.beginPath();c.moveTo(px,d0);c.lineTo(px+Math.cos(a-w2)*L,d0+Math.sin(a-w2)*L*.72);c.lineTo(px+Math.cos(a+w2)*L,d0+Math.sin(a+w2)*L*.72);c.closePath();c.fill();}
  // the street's cold light, in through the doorway and across the boards
  c.save();c.globalCompositeOperation='lighter';c.fillStyle=lin(c,0,d0,0,d0-110,[[0,rgba('#a8c0e8',.3)],[.5,rgba('#a8c0e8',.1)],[1,rgba('#a8c0e8',0)]]);
  c.beginPath();c.moveTo(px-FD.w/2+2,d0);c.lineTo(px+FD.w/2-2,d0);c.lineTo(px+FD.w/2+70,d0-110);c.lineTo(px-FD.w/2+30,d0-110);c.closePath();c.fill();c.restore();
  // the leaves, flat on the floor: one whole, slewed into the room; the other broken in two
  const leaf=(x,d,an,len,part)=>{c.save();c.translate(x,d);c.rotate(an);const W2=30,wv=TX().wood(41,512,128,MAHOG);
    c.fillStyle=rgba('#000000',.5);c.fillRect(1.5,-W2/2-1.5,len,W2);
    c.fillStyle=pat(c,wv,.16);c.fillRect(0,-W2/2,len,W2);c.fillStyle=rgba('#000000',.3);c.fillRect(0,-W2/2,len,W2);
    // the glazing: the glass gone, its frame left with shards in it, the floor showing through
    if(part!=='low'){const g0=part==='high'?6:len*.42,g1=part==='high'?len-5:len-6;c.fillStyle='#0e0806';c.fillRect(g0,-W2/2+4,g1-g0,W2-8);
      for(let i=0;i<4;i++){const sx=g0+r()*(g1-g0),side=r()<.5?-1:1;c.fillStyle=rgba('#d8e4ec',.16);c.beginPath();c.moveTo(sx-1.4,side*(W2/2-4));c.lineTo(sx+1.4,side*(W2/2-4));c.lineTo(sx+(r()-.5)*2,side*(W2/2-4-1.5-r()*3));c.closePath();c.fill();}
      c.strokeStyle=rgba(C.gold,.4);c.lineWidth=1.2;c.strokeRect(g0,-W2/2+4,g1-g0,W2-8);}
    if(part!=='high'){const p0=4,p1=part==='low'?len-4:len*.38;c.strokeStyle=rgba('#ffcf9a',.18);c.lineWidth=.8;c.strokeRect(p0,-W2/2+4,p1-p0,W2-8);
      c.fillStyle=lin(c,0,-W2/2,0,W2/2,[[0,C.goldL],[1,C.goldD]]);c.fillRect(0,-W2/2+1,3.4,W2-2);}
    c.fillStyle=rgba('#ffcf9a',.25);c.fillRect(0,W2/2-1,len,1);
    // the broken end: splintered
    if(part){const ex=part==='high'?0:len;c.fillStyle='#8a5a34';for(let i=0;i<7;i++){const yy=-W2/2+r()*W2;c.beginPath();c.moveTo(ex,yy-1.4);c.lineTo(ex,yy+1.4);c.lineTo(ex+(part==='high'?-1:1)*(2+r()*6),yy+(r()-.5)*2);c.closePath();c.fill();}}
    c.restore();};
  leaf(px-28,d0-6,-.38,118,null);
  leaf(px+66,d0-26,.52,62,'high');leaf(px-64,d0-34,-1.05,52,'low');
  // the picture that hung by the door, face up on the boards, its glass starred
  c.save();c.translate(px+92,d0-12);c.rotate(.18);c.fillStyle=rgba('#000000',.45);c.fillRect(-3,-5,44,30);c.fillStyle=lin(c,0,0,40,26,[[0,C.gold],[.5,C.goldD],[1,C.goldDD]]);c.fillRect(-4,-4,44,30);
  c.fillStyle=lin(c,0,0,0,22,[[0,'#0a0e1e'],[.55,'#2a2234'],[1,'#120e18']]);c.fillRect(0,0,36,22);c.fillStyle='#07070c';c.fillRect(20,4,4,14);c.fillStyle=rgba('#040202',.35);c.fillRect(-4,-4,44,30);
  c.strokeStyle=rgba('#e8f0ff',.35);c.lineWidth=.4;c.beginPath();for(let i=0;i<6;i++){c.moveTo(14,11);c.lineTo(14+Math.cos(i*1.05)*11,11+Math.sin(i*1.05)*8);}c.stroke();c.restore();
  // the litter of it all: splinters, glass, brass, flakes of plaster and wallpaper, thickest by the doorway
  for(let i=0;i<190;i++){const a=Math.PI*1.03+r()*Math.PI*.94,rr=Math.pow(r(),.75)*150,x=px+Math.cos(a)*rr*1.2,d=Math.min(d0-1,d0+Math.sin(a)*rr*.7),k=r(),s2=.7+r()*.9;if(d<120)continue;
    c.save();c.translate(x,d);c.rotate(r()*TAU);
    if(k<.35){c.fillStyle=rgba('#d8e4ec',.3);c.beginPath();c.moveTo(-1.7*s2,0);c.lineTo(1.1*s2,-1*s2);c.lineTo(1.5*s2,.7*s2);c.closePath();c.fill();c.fillStyle=rgba('#ffffff',.7);c.fillRect(-.3,-.3,.6*s2,.5*s2);}
    else if(k<.72){c.fillStyle=k<.55?'#2e140b':'#6a4024';c.fillRect(-5*s2,-.8*s2,10*s2,1.6*s2);c.fillStyle=rgba('#ffcf9a',.22);c.fillRect(-5*s2,-.8*s2,10*s2,.5*s2);}
    else if(k<.84){c.fillStyle=k<.78?'#3a1410':'#5a2418';c.beginPath();c.moveTo(-3*s2,-2*s2);c.lineTo(3*s2,-1.4*s2);c.lineTo(2*s2,2.4*s2);c.lineTo(-2.6*s2,1.6*s2);c.closePath();c.fill();}
    else if(k<.92){c.fillStyle=C.goldD;c.fillRect(-1.6*s2,-1*s2,3.2*s2,2*s2);c.fillStyle=rgba(C.goldL,.7);c.fillRect(-1.6*s2,-1*s2,3.2*s2,.5*s2);}
    else{c.fillStyle='#b8aa98';c.beginPath();c.arc(0,0,1.4*s2,0,TAU);c.fill();}
    c.restore();}
  c.restore();}
// smoke has come in with the blast and hangs under the ceiling, drifting in from the doorway along the room; the wreck by the door
// still smoulders
function liveBlown(t){const G=fdG(),r=rng(733);
  for(let i=0;i<16;i++){const P=9+r()*5,u=((t/P)+i/16)%1,x=G.cx+u*(420+r()*160)+Math.sin(u*3+i)*14,y=(G.top-G.ar+8)-u*(70+r()*50)+Math.sin(u*5+i*2)*6,R=12+u*(36+r()*20),a=(u<.08?u/.08:1)*Math.pow(1-u,1.4)*.55;
    const col=u<.25?mix('#8a7a78','#6a5a58',u/.25):'#6a5a58';ctx.fillStyle=rad(ctx,x,y,0,R,[[0,rgba(col,a)],[1,rgba(col,0)]]);ctx.beginPath();ctx.arc(x,y,R,0,TAU);ctx.fill();}
  // embers in the splinters by the doorway
  for(let i=0;i<9;i++){const x=G.px+(r()-.6)*60,d=FAR-4-r()*40,q=pp(x,GB,d),fl=Math.max(0,Math.sin(t*(6+r()*7)+i*2.1));if(fl>.1)glow(ctx,q.x,q.y-.5,3.6,'#ff7a2a',.7*fl);}}
function light(f){return{dir:{x:.12,y:-1},col:'#ffd9a0'};}
// ---------- the room's furniture ----------
const at=(q,d)=>P(q.x,q.y,d);
function segP(a,b,d,w,col){const A=at(a,d),B=at(b,d);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);ctx.stroke();}
function quad(p,col){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(p[0].x,p[0].y);for(const q of p.slice(1))ctx.lineTo(q.x,q.y);ctx.closePath();ctx.fill();}
// a soft contact shadow on the floor under a piece of furniture, and the marble its tables are topped with (an ivory marble, kept
// under the fighters' contrast like the cloth: since V81)
function shadowAt(q,d,rx,ry){const g=S.arena.ground(q.x,d),s=P(q.x,g,d);ctx.save();ctx.fillStyle=rad(ctx,s.x,s.y,0,rx,[[0,'rgba(0,0,0,.42)'],[1,'rgba(0,0,0,0)']]);ctx.translate(s.x,s.y);ctx.scale(1,ry/rx);ctx.translate(-s.x,-s.y);ctx.beginPath();ctx.arc(s.x,s.y,rx,0,TAU);ctx.fill();ctx.restore();}
let MARBLE=null;function marblePat(){if(MARBLE&&MARBLE.ctx===ctx)return MARBLE.p;const p=ctx.createPattern(EnvTex.marble(14,256,256,{base:'#c4b290',cloud:'#a8966f',vein:'#5a4a36'}),'repeat');if(p.setTransform)p.setTransform(new DOMMatrix().scale(.25));MARBLE={ctx,p};return p;}
const WOOD='#1e100b',WOODL='#3a2014',WOODD='#0e0705';
const FOOT={chair:[3,4,2,20,6],stool:[2,3,2,18,5.5],bistro:[2,3,2,26,7],plant:[2,3,2,20,6.5],cart:[2,3,6,36,7],rack:[1,2,2,20,6],easel:[2,1,2,26,6]};
function propArt(Pp){const f=FOOT[Pp.type];if(!f)return false;const p=Pp.pts,d=Pp.dep,fl=(Pp.type==='chair'||Pp.type==='easel')&&Pp.s<0;let a=p[f[0]],b=p[f[1]];if(fl)[a,b]=[b,a];
  const an=Math.atan2(b.y-a.y,b.x-a.x),mx=(a.x+b.x)/2,my=(a.y+b.y)/2;shadowAt({x:mx,y:my},d,f[3]*1.25,f[4]*1.2);const q=at({x:mx-Math.sin(an)*f[2],y:my+Math.cos(an)*f[2]},d);
  ctx.save();ctx.translate(q.x,q.y);if(an)ctx.rotate(an);if(Pp.type==='easel'&&!fl)ctx.scale(-1,1);const ok=piece(ctx,Pp.type==='chair'&&fl?'chairl':Pp.type);ctx.restore();return ok;}
function prop(Pp){if(art()&&propArt(Pp))return true;const p=Pp.pts,d=Pp.dep,dz=Pp.dz;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  if(Pp.type==='chair'){const bk=d+dz*.7,fr=d-dz*.7,s0=p[0],t=p[2];
    shadowAt({x:(p[3].x+p[4].x)/2,y:(p[3].y+p[4].y)/2},d,20,6);
    // a bentwood chair: back legs and the hoop of the back behind, the cane seat, the front legs
    segP(p[0],p[3],bk,2.6,WOODD);segP(p[1],p[4],bk,2.6,WOODD);
    quad([at(p[0],bk),at(p[1],bk),at(p[1],fr),at(p[0],fr)],'#2a1810');
    {const A=at(p[0],bk),B=at(p[1],bk),F=at(p[1],fr),G=at(p[0],fr);ctx.strokeStyle=rgba('#c8a070',.18);ctx.lineWidth=.4;ctx.beginPath();for(let u=.2;u<1;u+=.2){ctx.moveTo(lerp(A.x,B.x,u),lerp(A.y,B.y,u));ctx.lineTo(lerp(G.x,F.x,u),lerp(G.y,F.y,u));}ctx.stroke();}
    segP(p[0],p[3],fr,2.8,WOOD);segP(p[1],p[4],fr,2.8,WOOD);
    // the hoop of the back: from the seat up past the top and back down
    const ux=t.x-s0.x,uy=t.y-s0.y,L=Math.hypot(ux,uy)||1,nx=-uy/L*Pp.s,ny=ux/L*Pp.s;
    ctx.strokeStyle=WOOD;ctx.lineWidth=2.8;ctx.beginPath();const a0=at(s0,fr),a1=at(t,fr),c1=at({x:t.x+nx*12+ux*.05,y:t.y+ny*12},fr),a2=at({x:s0.x+nx*10,y:s0.y+ny*10},fr);
    ctx.moveTo(a0.x,a0.y);ctx.lineTo(a1.x,a1.y);ctx.quadraticCurveTo(c1.x,c1.y,a2.x,a2.y);ctx.stroke();
    ctx.lineWidth=1.6;ctx.beginPath();const m0=at({x:lerp(s0.x,t.x,.45),y:lerp(s0.y,t.y,.45)},fr),m1=at({x:lerp(s0.x,t.x,.45)+nx*10,y:lerp(s0.y,t.y,.45)+ny*10},fr);ctx.moveTo(m0.x,m0.y);ctx.lineTo(m1.x,m1.y);ctx.stroke();
    ctx.strokeStyle=rgba(C.rim,.45);ctx.lineWidth=1.01;ctx.beginPath();ctx.moveTo(a0.x+.6,a0.y);ctx.lineTo(a1.x+.6,a1.y);ctx.stroke();
    // a ring between the legs
    const r0={x:lerp(p[0].x,p[3].x,.55),y:lerp(p[0].y,p[3].y,.55)},r1={x:lerp(p[1].x,p[4].x,.55),y:lerp(p[1].y,p[4].y,.55)};segP(r0,r1,fr,1.3,WOOD);
    segP(p[0],p[1],fr,3,'#2e1a10');segP(p[0],p[1],fr+.5,.6,rgba(C.rim,.5));}
  else if(Pp.type==='stool'){const dk=WOODD,bk=d+5,fr=d-5;shadowAt({x:(p[2].x+p[3].x)/2,y:(p[2].y+p[3].y)/2},d,20,6);segP(p[0],p[2],bk,2.6,dk);segP(p[1],p[3],bk,2.6,dk);segP(p[0],p[2],fr,2.8,WOOD);segP(p[1],p[3],fr,2.8,WOOD);
    const m0={x:lerp(p[0].x,p[2].x,.66),y:lerp(p[0].y,p[2].y,.66)},m1={x:lerp(p[1].x,p[3].x,.66),y:lerp(p[1].y,p[3].y,.66)};segP(m0,m1,fr,2.2,C.goldD);segP(m0,m1,fr,.8,C.goldL);
    // the seat: oxblood leather, buttoned, a brass rim
    const sa=at(p[0],d+9),sb=at(p[1],d+9),sc=at(p[1],d-9),sd=at(p[0],d-9);quad([sa,sb,sc,sd],'#4a0e14');
    ctx.fillStyle='#6a1a20';ctx.beginPath();const cx=(sa.x+sc.x)/2,cy=(sa.y+sc.y)/2;ctx.ellipse(cx,cy-1,Math.abs(sb.x-sa.x)*.42,2.6,0,0,TAU);ctx.fill();ctx.fillStyle=rgba(C.goldL,.7);ctx.fillRect(cx-.6,cy-1.6,1.2,1.2);
    segP(p[0],p[1],d-9,2.2,C.goldD);segP(p[0],p[1],d-9.5,.6,C.goldL);}
  else if(Pp.type==='bistro'){const top=p[0],tr=p[1],mx=(top.x+tr.x)/2,my=(top.y+tr.y)/2,ux=(tr.x-top.x)/2,uy=(tr.y-top.y)/2;
    shadowAt(p[5],d,26,7);
    // a brass pedestal on a tripod foot, a marble top with a brass edge
    segP(p[2],p[3],d,3.6,C.goldDD);segP(p[2],p[3],d-1,1,C.goldD);
    const b0=at(p[4],d),b1=at(p[5],d);ctx.strokeStyle=lin(ctx,b0.x-2,0,b0.x+2,0,[[0,C.goldDD],[.5,C.gold],[1,C.goldDD]]);ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(b0.x,b0.y);ctx.lineTo(b1.x,b1.y);ctx.stroke();
    ctx.fillStyle=C.goldD;const kn=at({x:lerp(p[4].x,p[5].x,.55),y:lerp(p[4].y,p[5].y,.55)},d);ctx.beginPath();ctx.ellipse(kn.x,kn.y,3.4,2,0,0,TAU);ctx.fill();
    const ring=(o,col)=>{ctx.fillStyle=col;ctx.beginPath();for(let i=0;i<=28;i++){const a=i/28*TAU,q=P(mx+ux*Math.cos(a),my+uy*Math.cos(a)+o,d+dz*Math.sin(a));i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y);}ctx.fill();};
    ring(3.4,C.goldD);ring(1.6,'#8e7e66');
    ctx.save();ring(0,marblePat());ctx.clip();ctx.strokeStyle=rgba('#7a6a6a',.35);ctx.lineWidth=1.5;ctx.beginPath();{const a=P(mx-ux*.7,my-uy*.7,d+5),b=P(mx+ux*.1,my,d-3),e=P(mx+ux*.6,my,d-8);ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(b.x,b.y,e.x,e.y);}ctx.stroke();
    ctx.fillStyle=rgba('#ffcf86',.18);ctx.fillRect(P(mx-ux,my,d).x,P(mx,my,d+dz).y,ux*2.4,4);ctx.restore();}
  else if(Pp.type==='rack'){const A=at(p[0],d),B=at(p[3],d),L=Math.hypot(B.x-A.x,B.y-A.y)||1;shadowAt({x:(p[1].x+p[2].x)/2,y:(p[1].y+p[2].y)/2},d,20,6);
    segP(p[1],p[2],d,2.6,WOODD);segP(p[1],p[3],d-3,2.6,WOOD);segP(p[2],p[3],d-3,2.6,WOOD);
    // (in the stand's own upright: its top at 0, its foot at L)
    ctx.translate(A.x,A.y);ctx.rotate(Math.atan2(B.y-A.y,B.x-A.x)-Math.PI/2);
    ctx.fillStyle=WOOD;ctx.fillRect(-1.7,0,3.4,L);ctx.fillStyle=rgba(C.rim,.45);ctx.fillRect(-1.7,0,1,L);
    ctx.strokeStyle=WOODL;ctx.lineWidth=2.2;ctx.beginPath();for(const s of [-1,1]){ctx.moveTo(0,16);ctx.quadraticCurveTo(s*9,16,s*11,7);ctx.moveTo(0,24);ctx.quadraticCurveTo(s*7,25,s*9,18);}ctx.stroke();ctx.fillStyle=C.gold;for(const s of [-1,1]){ctx.beginPath();ctx.arc(s*11,6.4,1.7,0,TAU);ctx.fill();}ctx.beginPath();ctx.arc(0,-1.6,2.6,0,TAU);ctx.fill();
    // a guest's long coat left on it, wet at the hem, its lining showing down the front; his hat
    ctx.fillStyle='#1b2126';ctx.beginPath();ctx.moveTo(4,14);ctx.quadraticCurveTo(15,15,18,26);ctx.lineTo(20,L*.62);ctx.quadraticCurveTo(12,L*.66,3,L*.63);ctx.lineTo(1,26);ctx.closePath();ctx.fill();
    ctx.fillStyle='#2b343a';ctx.beginPath();ctx.moveTo(4,14);ctx.quadraticCurveTo(8,18,7,34);ctx.lineTo(8,L*.64);ctx.lineTo(3,L*.63);ctx.lineTo(1,26);ctx.closePath();ctx.fill();ctx.fillStyle='#5a1420';ctx.beginPath();ctx.moveTo(8,17);ctx.lineTo(11.5,30);ctx.lineTo(10.4,L*.6);ctx.lineTo(8.4,L*.62);ctx.closePath();ctx.fill();
    ctx.strokeStyle=rgba(C.rim,.4);ctx.lineWidth=1.05;ctx.beginPath();ctx.moveTo(4,14);ctx.quadraticCurveTo(15,15,18,26);ctx.lineTo(20,L*.6);ctx.stroke();
    ctx.fillStyle='#15191d';ctx.beginPath();ctx.ellipse(-10,5,9.5,2.6,-.12,0,TAU);ctx.fill();ctx.beginPath();ctx.moveTo(-16,4.6);ctx.quadraticCurveTo(-15,-4.5,-10.5,-3.4);ctx.quadraticCurveTo(-6,-5,-4.6,3.4);ctx.closePath();ctx.fill();ctx.fillStyle='#5a1420';ctx.fillRect(-15.8,1.6,11,2);ctx.strokeStyle=rgba(C.rim,.45);ctx.beginPath();ctx.moveTo(-15.6,-1);ctx.quadraticCurveTo(-14,-4.6,-10.5,-3.6);ctx.quadraticCurveTo(-7,-5,-5.2,-1);ctx.stroke();}
  else if(Pp.type==='plant'){shadowAt({x:(p[2].x+p[3].x)/2,y:(p[2].y+p[3].y)/2},d,18,6);const pt=p[4],c0={x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2},ang=Math.atan2(pt.y-c0.y,pt.x-c0.x);
    // a brass urn, and a palm whose fronds catch the lamplight on top
    quad([at(p[0],d),at(p[1],d),at(p[3],d),at(p[2],d)],C.goldDD);
    const u0=at(p[0],d),u1=at(p[1],d),u3=at(p[3],d),u2=at(p[2],d);ctx.fillStyle=lin(ctx,u0.x,0,u1.x,0,[[0,C.goldDD],[.35,C.gold],[.55,C.goldL],[1,C.goldD]]);ctx.beginPath();ctx.moveTo(u0.x,u0.y);ctx.lineTo(u1.x,u1.y);ctx.quadraticCurveTo(u1.x+3,(u1.y+u3.y)/2,u3.x,u3.y);ctx.lineTo(u2.x,u2.y);ctx.quadraticCurveTo(u0.x-3,(u0.y+u2.y)/2,u0.x,u0.y);ctx.fill();
    ctx.fillStyle=C.goldDD;ctx.fillRect(Math.min(u0.x,u1.x)-2,u0.y-2,Math.abs(u1.x-u0.x)+4,3);
    for(let i=0;i<9;i++){const a=ang+(i-4)*.36+Math.sin(S.t*1.3+i+Pp.dep)*.03,l=36+(i%3)*10,q=at(c0,d),e={x:q.x+Math.cos(a)*l,y:q.y+Math.sin(a)*l},m={x:q.x+Math.cos(a)*l*.5+Math.cos(a+1.4)*7,y:q.y+Math.sin(a)*l*.5-9};
      ctx.strokeStyle='#14241a';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.quadraticCurveTo(m.x,m.y,e.x,e.y);ctx.stroke();
      for(let k=1;k<9;k++){const u=k/9,bx=(1-u)*(1-u)*q.x+2*u*(1-u)*m.x+u*u*e.x,by=(1-u)*(1-u)*q.y+2*u*(1-u)*m.y+u*u*e.y,ll=7*(1-u*.6);
        for(const s of [-1,1]){ctx.strokeStyle=k%2?'#1c3424':'#24402c';ctx.lineWidth=1.47;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx+Math.cos(a+s*1.1)*ll,by+Math.sin(a+s*1.1)*ll+2);ctx.stroke();}}
      ctx.strokeStyle=rgba(C.rim,.35);ctx.lineWidth=1.01;ctx.beginPath();ctx.moveTo(q.x,q.y-1);ctx.quadraticCurveTo(m.x,m.y-1,e.x,e.y-1);ctx.stroke();}}
  else{ctx.restore();return false;}
  ctx.restore();return true;}
// the lantern itself, made once lit and once dark (40 by 52 units, its middle 20 in and 26 down): a brass cap drawn up to a point and
// pierced, six panes of which three show under little arches, a turned foot ending in a drop
const LSPR={};
function lanternSpr(lit){const id=lit?'lit':'dark';if(LSPR[id]!==undefined)return LSPR[id];if(typeof document==='undefined')return null;const K=3,cn=document.createElement('canvas');cn.width=40*K;cn.height=52*K;const c=cn.getContext('2d');if(!c||!c.scale)return LSPR[id]=null;c.scale(K,K);c.translate(20,26);c.lineJoin='round';c.lineCap='round';
  const br=(a,b)=>lin(c,a,0,b,0,[[0,'#2e200c'],[.2,C.goldD],[.4,'#e8c06a'],[.52,'#b0843a'],[1,'#3a2a10']]);
  // the ring and the cap
  c.strokeStyle=C.gold;c.lineWidth=1.3;c.beginPath();c.arc(0,-19.5,2.3,0,TAU);c.stroke();c.fillStyle=br(-2.4,2.4);c.fillRect(-1.6,-17.4,3.2,2.4);
  c.fillStyle=br(-9.6,9.6);c.beginPath();c.moveTo(-9.6,-6);c.bezierCurveTo(-8,-10,-3.6,-9.5,-1.8,-15.4);c.lineTo(1.8,-15.4);c.bezierCurveTo(3.6,-9.5,8,-10,9.6,-6);c.closePath();c.fill();
  c.fillStyle=rgba('#1a0e04',.55);for(const x of [-4,0,4]){c.beginPath();c.ellipse(x,-8.4,.9,1.3,0,0,TAU);c.fill();}if(lit){c.fillStyle='#ffd890';for(const x of [-4,0,4]){c.beginPath();c.ellipse(x,-8.3,.55,.9,0,0,TAU);c.fill();}}
  c.fillStyle=C.goldL;c.fillRect(-9.8,-6.5,19.6,.9);c.fillStyle='#4a3414';c.fillRect(-9.2,-5.6,18.4,1.1);
  // the panes
  c.beginPath();c.moveTo(-7.8,-4.6);c.lineTo(7.8,-4.6);c.lineTo(6,8.4);c.lineTo(-6,8.4);c.closePath();c.fillStyle=lit?rad(c,0,2.5,.5,11,[[0,'#fffdf0'],[.3,'#ffeab4'],[.65,'#ffc468'],[1,'#d8802c']]):lin(c,0,-5,0,8,[[0,'#2c211a'],[1,'#17110e']]);c.fill();
  if(lit){c.fillStyle='#ffffff';c.beginPath();c.moveTo(0,-2.4);c.quadraticCurveTo(2.2,2.4,0,5);c.quadraticCurveTo(-2.2,2.4,0,-2.4);c.fill();c.fillStyle='#f4e4c0';c.fillRect(-1.3,5,2.6,3.2);}
  c.fillStyle=rgba('#ffffff',lit?.35:.14);c.beginPath();c.moveTo(-6.4,-3.6);c.lineTo(-4.6,-3.6);c.lineTo(-4.4,7.4);c.lineTo(-5,7.4);c.closePath();c.fill();
  c.strokeStyle='#6a4c1c';c.lineWidth=1.98;c.beginPath();for(const [a,b] of [[-7.8,-6],[-3,-2.4],[3,2.4],[7.8,6]]){c.moveTo(a,-4.6);c.lineTo(b,8.4);}for(const [a,b] of [[-7.6,-3],[-3,3],[3,7.6]]){c.moveTo(a,-1.6);c.quadraticCurveTo((a+b)/2,-6,b,-1.6);}c.stroke();
  c.strokeStyle=rgba(C.goldL,.5);c.lineWidth=1.32;c.beginPath();for(const [a,b] of [[-7.8,-6],[-3,-2.4],[3,2.4]]){c.moveTo(a-.3,-4.4);c.lineTo(b-.3,8.2);}c.stroke();
  // the foot
  c.fillStyle=br(-7.6,7.6);c.fillRect(-7.4,8.2,14.8,2.2);c.beginPath();c.moveTo(-5.4,10.4);c.bezierCurveTo(-4.4,14,-1.6,13.4,-1.1,16.4);c.lineTo(1.1,16.4);c.bezierCurveTo(1.6,13.4,4.4,14,5.4,10.4);c.closePath();c.fill();c.beginPath();c.arc(0,17.7,1.5,0,TAU);c.fill();c.fillStyle=C.goldL;c.fillRect(-7.4,8.2,14.8,.7);
  return LSPR[id]=cn;}
// a brass lantern on a chain, its glass lit; out, the glass goes dark
function lamp(L){const p=L.p,a=P(L.x,L.ay,L.dep),q=P(p.x,p.y,L.dep),k=lampGlow(L);ctx.save();
  if(!L.fallen&&art()&&PIC.at.chain){const s=PIC.at.chain,ln=Math.hypot(q.x-a.x,q.y-a.y)-16,n=Math.min(1,ln/s[7]);ctx.save();ctx.translate(a.x,a.y);ctx.rotate(-Math.atan2(q.x-a.x,q.y-a.y));ctx.drawImage(PIC.im.sheet,s[0],s[1]+s[3]*(1-n),s[2],s[3]*n,s[4],0,s[6],s[7]*n);ctx.restore();}
  else if(!L.fallen){ctx.strokeStyle='#0a0606';ctx.lineWidth=1.47;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(q.x,q.y-12);ctx.stroke();ctx.strokeStyle=rgba(C.goldD,.6);ctx.lineWidth=1.5;ctx.setLineDash([1.2,1.2]);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(q.x,q.y-12);ctx.stroke();ctx.setLineDash([]);}
  const ang=L.fallen?(L.landed?1.2:S.t*6):-Math.atan2(p.x-L.x,p.y-L.ay);ctx.translate(q.x,q.y);ctx.rotate(ang);
  if(k>0){const G=glowSprites();ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(art()?.07:.15)*k;ctx.drawImage(G.cone,-46,8,92,120);ctx.globalAlpha=(art()?.6:.75)*k;ctx.drawImage(G.dot,-26,-22,52,52);ctx.restore();}
  if(art()){ctx.scale(.86,.86);piece(ctx,L.lit?'lantern':'lanternd');}else{const L2=lanternSpr(!!L.lit);if(L2)ctx.drawImage(L2,-17,-20,34,44.2);}
  ctx.restore();return true;}
// the long table under its cloth: a fall of ivory damask, a candelabrum's worth of light on it (since V81 ivory and kept under the
// fighters' contrast: white is the man in white's colour, the style guide's rule 3, and the cloth was the brightest thing on the floor)
function table(){const T=S.table;if(!T||!T.on||T.state==='broken'||S.room!=='dining')return false;
  if(art()){const a=T.pts[0],b=T.pts[1],an=Math.atan2(b.y-a.y,b.x-a.x),q=at({x:(a.x+b.x)/2,y:(a.y+b.y)/2},T.dep);shadowAt({x:(T.pts[2].x+T.pts[3].x)/2,y:0},T.dep,66,18);
    // stood up, or turned over: on either end or on its back, the cloth slid off it (whichever it is nearest to, turned the rest of the way)
    const k=((Math.round(an/(Math.PI/2))%4)+4)%4,rest=an-Math.round(an/(Math.PI/2))*Math.PI/2;
    ctx.save();ctx.translate(q.x,q.y);if(rest)ctx.rotate(rest);ctx.translate(0,[44,48,2,48][k]);const ok=piece(ctx,['dtable','dtabler','dtableb','dtablel'][k]);ctx.restore();if(ok)return true;}
  const Q=T.pts,bk=T.dep+TD,fr=T.dep-TD,lp=(a,b,u)=>({x:lerp(a.x,b.x,u),y:lerp(a.y,b.y,u)});
  const ux=(Q[1].x-Q[0].x),uy=(Q[1].y-Q[0].y),Lr=Math.hypot(ux,uy)||1,nx=-uy/Lr,ny=ux/Lr,o=(q,u,v)=>({x:q.x+ux/Lr*u+nx*v,y:q.y+uy/Lr*u+ny*v});
  ctx.save();ctx.lineCap='round';
  // the legs that show under the cloth
  const la=lp(Q[0],Q[1],.08),lb=lp(Q[0],Q[1],.92);segP(la,Q[3],bk,4,WOODD);segP(lb,Q[2],bk,4,WOODD);segP(la,Q[3],fr,4.4,WOOD);segP(lb,Q[2],fr,4.4,WOOD);
  const a0=o(Q[0],-6,-1),a1=o(Q[1],6,-1);quad([at(a0,bk+4),at(a1,bk+4),at(a1,fr-4),at(a0,fr-4)],'#c8b48e');
  // the drop at the front, scalloped, with folds
  const N=12,dr=[];for(let i=0;i<=N;i++)dr.push(at({x:lerp(a0.x,a1.x,i/N),y:lerp(a0.y,a1.y,i/N)},fr-4));
  for(let i=N;i>=0;i--){const b={x:lerp(a0.x,a1.x,i/N),y:lerp(a0.y,a1.y,i/N)};dr.push(at(o(b,0,17+(i%2?3:0)),fr-4));}
  ctx.fillStyle=lin(ctx,0,dr[0].y,0,dr[dr.length-1].y+20,[[0,'#bba680'],[1,'#8a7656']]);quad(dr,ctx.fillStyle);
  ctx.strokeStyle=rgba('#7a6a50',.35);ctx.lineWidth=1.51;for(let i=1;i<N;i++){const b={x:lerp(a0.x,a1.x,i/N),y:lerp(a0.y,a1.y,i/N)},t1=at(b,fr-4),t2=at(o(b,0,16),fr-4);ctx.beginPath();ctx.moveTo(t1.x,t1.y+2);ctx.lineTo(t2.x,t2.y);ctx.stroke();}
  ctx.strokeStyle=rgba(C.gold,.6);ctx.lineWidth=.99;ctx.beginPath();for(let i=0;i<=N;i++){const b={x:lerp(a0.x,a1.x,i/N),y:lerp(a0.y,a1.y,i/N)},t2=at(o(b,0,15+(i%2?3:0)),fr-4);i?ctx.lineTo(t2.x,t2.y):ctx.moveTo(t2.x,t2.y);}ctx.stroke();
  for(const [q,sg] of [[a0,-1],[a1,1]])quad([at(q,bk+4),at(q,fr-4),at(o(q,sg*2,17),fr-4),at(o(q,sg*2,17),bk+4)],'#ad9874');
  ctx.strokeStyle=rgba('#ffeccc',.32);ctx.lineWidth=.99;ctx.beginPath();{const t1=at(a0,fr-4),t2=at(a1,fr-4);ctx.moveTo(t1.x,t1.y);ctx.lineTo(t2.x,t2.y);}ctx.stroke();
  ctx.restore();return true;}
// candles burn: a flame and its glow over the wax
function ware(it){if(art()&&!it.gone&&!it.sil&&PIC.at['w_'+it.kind]){const q=P(it.x,it.y,it.dep);ctx.save();ctx.translate(q.x,q.y);if(it.ang)ctx.rotate(it.ang);piece(ctx,'w_'+it.kind);
      if(it.kind==='candle'&&it.lit){const f=1+.14*Math.sin(S.t*23+it.x)*Math.sin(S.t*9+it.dep);ctx.fillStyle='#ffd27a';ctx.beginPath();ctx.moveTo(0,-14.5*f);ctx.quadraticCurveTo(2.2,-9.6,0,-7.8);ctx.quadraticCurveTo(-2.2,-9.6,0,-14.5*f);ctx.fill();ctx.fillStyle='#fffbe6';ctx.beginPath();ctx.ellipse(0,-9.4,.8,1.7*f,0,0,TAU);ctx.fill();ctx.restore();glow(ctx,q.x,q.y-10,15,'#ffc070',.6);glow(ctx,q.x,q.y-4,44,'#ff9a50',.16);return true;}
      ctx.restore();return true;}
  if(it.kind!=='candle'||it.gone||it.sil)return false;const q=P(it.x,it.y,it.dep);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(it.ang||0);
  ctx.fillStyle=C.goldD;ctx.fillRect(-3,2,6,1.6);ctx.fillStyle='#f4ead6';ctx.fillRect(-1.6,-6,3.2,8);ctx.fillStyle=rgba('#ffffff',.5);ctx.fillRect(-1.2,-5.5,.8,7);
  if(it.lit){const f=1+.12*Math.sin(S.t*23+it.x)*Math.sin(S.t*9+it.dep);ctx.fillStyle='#fff3c8';ctx.beginPath();ctx.ellipse(0,-9,1.2,2.6*f,0,0,TAU);ctx.fill();ctx.restore();glow(ctx,q.x,q.y-9,16,'#ffc070',.55);glow(ctx,q.x,q.y-6,40,'#ff9a50',.12);return true;}
  ctx.restore();return true;}
// ---------- the dividers: a painted paper screen, an etched glass partition, a booth wall ----------
function div(it){const w=it.dv;if(w.state==='broken')return false;const A=it.a,B=it.b,xr=divR(w),g=S.arena.ground(w.x,(A+B)/2),h=w.h,yt=g-h,M=w.mat;
  if(M!=='paper'&&M!=='glass'&&M!=='plaster')return false;
  // (from the pictures: each thing drawn whole once and cut by how deep every point of it stands, a cut for each of the game's slices)
  if(art()){const n=(M==='paper'?'d_paper_':M==='glass'?'d_glass_':'d_booth_')+Math.round((A-w.d0)/12);if(PIC.at[n]){const q=P(w.x,g,w.d0),k=w.wob/h,yy=-(A-w.d0)*PSY;ctx.save();ctx.translate(q.x,q.y);if(k)ctx.transform(1,0,-k,1,k*yy,0);piece(ctx,n);ctx.restore();for(const m of w.marks){if(m.d<A||m.d>=B)continue;drawDivMark(w,m);}return true;}}
  EnvProps.divFace(it,'dining',divFaceD,6);
  if(it.first||it.last){const d=it.first?A:B,pl=divL(w),pr=divR(w),col=M==='glass'?C.goldD:'#140a08';quad([P(pl,g,d),P(pl,yt,d),P(pr,yt,d),P(pr,g,d)],col);}
  for(const m of w.marks){if(m.d<A||m.d>=B)continue;drawDivMark(w,m);}
  return true;}
// a divider's face, whole, in its own plane (ctx here is the face's own canvas)
function divFaceD(ctx,w,A,B,yt,g,h){const M=w.mat;
  if(M==='paper'){// a folding screen: cream paper in dark frames, a gold vine and a crescent moon painted across it
    ctx.fillStyle=lin(ctx,0,yt,0,g,[[0,'#e8d8b8'],[1,'#b89a78']]);ctx.fillRect(A,yt,B-A,h);
    ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=rgba('#ffcf86',.12);ctx.fillRect(A,yt,B-A,h);ctx.restore();
    // (seen almost edge on in the room: the bough is broad and the moon large, so that they read there)
    {const D=w.d1-w.d0,at=u=>({x:w.d0+D*(.04+.92*u),y:g-14-(h-34)*(.12+.8*Math.pow(u,.8))+9*Math.sin(u*7)}),gd=lin(ctx,0,yt,0,g,[[0,'#d8a040'],[1,'#8a5a1c']]);ctx.fillStyle=gd;ctx.strokeStyle=gd;ctx.lineCap='round';
      for(let i=0;i<26;i++){const a=at(i/26),b=at((i+1)/26);ctx.lineWidth=5.4*(1-i/30);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
      const q=rng(w.seed+5);for(let i=2;i<12;i++){const u=i/12,a=at(u),s=i%2?1:-1,L=17+q()*18,an=-Math.PI/2+s*(.5+q()*.6),e={x:a.x+Math.cos(an)*L,y:a.y+Math.sin(an)*L*(s>0?1:.8)};ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo((a.x+e.x)/2+s*4,(a.y+e.y)/2,e.x,e.y);ctx.stroke();
        for(let k=0;k<3;k++){const bx=e.x+(q()-.5)*12,by=e.y+(q()-.5)*11;for(let j=0;j<5;j++){const t=j/5*TAU+q();ctx.beginPath();ctx.ellipse(bx+Math.cos(t)*2.7,by+Math.sin(t)*2.7,2.4,2,0,0,TAU);ctx.fill();}}}
      const mx=w.d0+D*.3,my=yt+27;ctx.beginPath();ctx.arc(mx,my,15,.5,TAU-1.1);ctx.quadraticCurveTo(mx-3,my-1,mx+15*Math.cos(.5),my+15*Math.sin(.5));ctx.fill();}
    ctx.fillStyle='#1a0c08';for(let d=Math.ceil(w.d0/31)*31;d<=w.d1;d+=31)ctx.fillRect(d-1.5,yt,3,h);ctx.fillRect(A,yt,B-A,3.5);ctx.fillRect(A,g-4,B-A,4);
    ctx.fillStyle=rgba(C.gold,.6);ctx.fillRect(A,yt,B-A,.7);}
  else if(M==='glass'){// etched glass on a panelled base, brass mullions, a frieze of the vine etched along the top
    const base=g-50;ctx.fillStyle='#1c0e0b';ctx.fillRect(A,base,B-A,50);ctx.strokeStyle=rgba(C.gold,.35);ctx.lineWidth=.6;for(let d=Math.ceil(w.d0/32)*32;d<w.d1;d+=32)ctx.strokeRect(d+3,base+6,26,38);
    ctx.fillStyle=lin(ctx,0,yt,0,base,[[0,'rgba(200,225,235,.18)'],[1,'rgba(150,190,205,.3)']]);ctx.fillRect(A,yt,B-A,base-yt);
    vine(ctx,[{x:w.d0,y:yt+14},{x:w.d1,y:yt+14}],{w:.7,amp:3,wave:16,leaf:3,every:2,seed:w.seed,col:'rgba(235,245,250,.55)',shadow:false});
    ctx.strokeStyle=rgba('#ffffff',.25);ctx.lineWidth=1.2;for(let k=0;k<5;k++){const d0=w.d0+(w.d1-w.d0)*(.1+k*.2);ctx.beginPath();ctx.moveTo(d0,base-10);ctx.lineTo(d0+12,base-60);ctx.stroke();}
    ctx.fillStyle=C.gold;for(let d=Math.ceil(w.d0/32)*32;d<=w.d1;d+=32)ctx.fillRect(d-1,yt,2,base-yt);ctx.fillStyle=C.goldD;ctx.fillRect(A,yt,B-A,3);ctx.fillRect(A,base-2,B-A,3);ctx.fillStyle=C.goldL;ctx.fillRect(A,yt,B-A,.7);}
  else{// a booth wall: dark panelling to a red upholstered top, gilt beading, a little picture lamp
    ctx.fillStyle='#1a0d0a';ctx.fillRect(A,yt,B-A,h);ctx.fillStyle='#4a0e16';ctx.fillRect(A,yt+8,B-A,h*.36);
    ctx.strokeStyle=rgba('#000000',.35);ctx.lineWidth=1.6;for(let d=Math.ceil(w.d0/12)*12;d<w.d1;d+=12){ctx.beginPath();ctx.moveTo(d,yt+10);ctx.lineTo(d,yt+8+h*.36);ctx.stroke();}
    ctx.fillStyle=rgba(C.goldL,.6);for(let d=Math.ceil(w.d0/12)*12;d<w.d1;d+=12)for(const y of [yt+20,yt+40])ctx.fillRect(d-.5,y-.5,1,1);
    for(let d=Math.ceil(w.d0/36)*36;d<w.d1;d+=36){ctx.fillStyle='#22110d';ctx.fillRect(d+4,yt+h*.48,28,h*.42);ctx.strokeStyle=rgba(C.gold,.4);ctx.lineWidth=1.2;ctx.strokeRect(d+7,yt+h*.5,22,h*.38);}
    ctx.fillStyle='#2a1610';ctx.fillRect(A,yt,B-A,8);ctx.fillStyle=rgba(C.rim,.5);ctx.fillRect(A,yt,B-A,.8);ctx.fillStyle=C.goldD;ctx.fillRect(A,yt+h*.44,B-A,1.6);}
}
// the layer depends on the bistro's state: the glue paints it again when this changes
E.S.dining={get upTile(){return art()?0:COF;},paint,live,light,key:()=>'dining:'+(art()?'art'+lampMask()+':':'')+(blown()?'blown':'intact')+':'+(tankState()==='burst'?'tank-burst':'tank')+(glass3()?':g3':''),tankParts:{G:tankG,water:tankWater,life:tankLife},prop,lamp,table,ware,div,tank:TANK};
})();
// ===== ENV DINING END =====
