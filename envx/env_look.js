// ===== ENV LOOK =====
// The fighting grounds in the Noir Gilt look: night, lit by the things in the scene (lanterns, lamps, windows, the stove, the
// city), silhouettes picked out by warm rim light, gold where elves have worked, cyan only where elven light is at work. Detail
// lives above the fight; the floor the fighters stand on stays calm, mid-dark and warm so a black suit reads against it.
// World coordinates and the game's projection: a point (x, y) at depth d is drawn at (x + d*PSX, y - d*PSY).
// Each scene paints its still parts once into a layer (paint) and draws what moves over it every frame (live), with an optional
// pass over the fighters (fore). Scenes register in EnvLook.S by key.
const EnvLook=(()=>{
const TAU=Math.PI*2,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v,ss=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
// the palette: shadow and ink, the warm practical light, gold, the cool night, and the elven cyan
const C={ink:'#050508',shadow:'#0b0b11',soot:'#120f13',umber:'#1c140f',backdrop:'#40291a',brown:'#2a1c16',
  gold:'#e2b65a',goldL:'#ffe2a3',goldD:'#8a6a2e',goldDD:'#4a3818',rim:'#ffcf86',amber:'#ffb25e',lamp:'#ffdca6',ember:'#ff8a3c',
  night0:'#04050a',night1:'#0a0d18',night2:'#151a2b',night3:'#222a40',slate:'#1a1f2c',haze:'#2c2433',
  cyan:'#7ff3e3',cyanD:'#2a8a80',cyanL:'#d9fffa',red:'#a8282c',wine:'#5a1420'};
const PX=()=>typeof PSX==='number'?PSX:.2,PY=()=>typeof PSY==='number'?PSY:.75,G0=()=>typeof GB==='number'?GB:470;
const pp=(x,y,d)=>({x:x+d*PX(),y:y-d*PY()});
// ---------- small drawing helpers ----------
function poly(c,pts,fill){c.beginPath();c.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++)c.lineTo(pts[i].x,pts[i].y);c.closePath();if(fill){c.fillStyle=fill;c.fill();}}
function line(c,pts,col,w,a){c.save();if(a!=null)c.globalAlpha*=a;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++)c.lineTo(pts[i].x,pts[i].y);c.stroke();c.restore();}
function rect(c,x,y,w,h,col,a){if(a!=null){c.save();c.globalAlpha*=a;}c.fillStyle=col;c.fillRect(x,y,w,h);if(a!=null)c.restore();}
function lin(c,x0,y0,x1,y1,stops){const g=c.createLinearGradient(x0,y0,x1,y1);for(const [o,col] of stops)g.addColorStop(o,col);return g;}
function rad(c,x,y,r0,r1,stops){const g=c.createRadialGradient(x,y,r0,x,y,r1);for(const [o,col] of stops)g.addColorStop(o,col);return g;}
const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${a})`;};
function mix(a,b,t){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=s=>Math.round(lerp(A>>s&255,B>>s&255,t));return'#'+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1);}
// a soft light added to what is there: sq squashes it vertically
function glow(c,x,y,r,col,a,sq){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a==null?1:a;c.translate(x,y);if(sq)c.scale(1,sq);
  c.fillStyle=rad(c,0,0,0,r,[[0,rgba(col,1)],[.25,rgba(col,.45)],[.6,rgba(col,.12)],[1,rgba(col,0)]]);c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.restore();}
// ---------- light: the one soft piece (the style guide's rule 5) ----------
// Every lamp's cone, every beam and searchlight and every spill across a floor is this piece, made once for each colour, spread (its
// source's width over its foot's, in twentieths) and fall, and stamped, scaled and turned. Across it a bell with a brighter core
// whose sides feather from full to nothing over a quarter of its width at the foot (from three quarters to five quarters of the
// nominal half-width: w0 and w1 below are the widths where it is half gone); along it the light fades with the distance from its
// source, coming up softly at the source (lead) so it never starts on a hard line, and gone at its far end (gain: brighter all
// through, the core held at full). Made row by row with a
// gradient across each, so a canvas with no pixel access makes it too.
const SOFT=new Map();
function softSpr(col,r,fall,lead,gain){r=Math.round(clamp(r,0,1)*20)/20;fall=fall||1.3;lead=lead==null?.06:lead;gain=gain||1;const key=col+'|'+r+'|'+fall+'|'+lead+'|'+gain;let cv=SOFT.get(key);if(cv)return cv;
  const w=64,h=192;cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');if(!g)return cv;const hw=w/2;
  for(let y=0;y<h;y++){const v=(y+.5)/h,e=.8*(r+(1-r)*v)*hw,k=gain*Math.pow(1-v,fall)*(lead>0?ss(v/lead):1);if(k<.002||e<.05)continue;
    const gr=g.createLinearGradient(hw-1.25*e,0,hw+1.25*e,0),at=u=>(u+1.25)/2.5;
    for(const [u,f] of [[-1.25,0],[-.75,.78],[-.3,.95],[0,1],[.3,.95],[.75,.78],[1.25,0]])gr.addColorStop(at(u),rgba(col,clamp(f*k,0,1)));
    g.fillStyle=gr;g.fillRect(hw-1.25*e,y,2.5*e,1.02);}
  SOFT.set(key,cv);return cv;}
// a cone of light from (x, y): w0 across at its source and w1 at its foot (the widths where it is half gone), h long, turned ang from
// straight down (radians, clockwise on the screen); fall: how fast it fades along (1.3 by default)
function softCone(c,x,y,w0,w1,h,col,a,ang,fall){if(!(a>0)||!(h>0)||!(w1>0))return;const S=softSpr(col,w0/w1,fall);c.save();c.globalCompositeOperation='lighter';
  c.globalAlpha=Math.min(1,a);c.translate(x,y);if(ang)c.rotate(ang);c.drawImage(S,-w1*.625,0,w1*1.25,h);c.restore();}
// the same light laid in the ground plane: a spill from a door at (x, depth d) out across the floor toward us, w0 across at the
// door and w1 at its far end, len deep; it is full right at the sill (no lead) and fades more slowly than a cone (g: the floor's
// height on the screen, GB by default; ang: which way it runs in the ground plane, toward us by default, -π/2 along +x)
function softSpill(c,x,d,w0,w1,len,col,a,g,ang){if(!(a>0)||!(len>0)||!(w1>0))return;const S=softSpr(col,w0/w1,.9,.015);c.save();c.globalCompositeOperation='lighter';
  c.globalAlpha=Math.min(1,a);c.transform(1,0,PX(),-PY(),0,g==null?G0():g);c.translate(x,d);c.rotate(ang==null?Math.PI:ang);c.drawImage(S,-w1*.625,0,w1*1.25,len);c.restore();}
// a cone of light falling from (x, y): w0 wide at the top, w1 at the bottom, h tall (the soft piece, as bright at its source as the
// old hard cone was)
function beam(c,x,y,w0,w1,h,col,a){softCone(c,x,y,w0,w1,h,col,a*.92);}
// a band of haze between two heights
function haze(c,x0,x1,y0,y1,col,a,up){c.save();c.globalAlpha=a;c.fillStyle=lin(c,0,y0,0,y1,up?[[0,rgba(col,1)],[1,rgba(col,0)]]:[[0,rgba(col,0)],[1,rgba(col,1)]]);c.fillRect(x0,y0,x1-x0,y1-y0);c.restore();}
// ---------- the gold vine: Kael's trim and the arc-blade's engraving, at the scale of ironwork and frames ----------
// along a path of points: a stem that weaves, a leaf at every few, now and then a curl (step: how fine the weave is walked; at the
// old 4 a wave under 20 units long comes out as a zigzag)
function vine(c,pts,o){o=o||{};const col=o.col||C.gold,w=o.w||1,amp=o.amp==null?2:o.amp,every=o.every||3,leaf=o.leaf||3.2,r=rng(o.seed||7);
  const P2=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],n=Math.max(2,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/(o.step||4)));for(let k=0;k<n;k++)P2.push({x:lerp(a.x,b.x,k/n),y:lerp(a.y,b.y,k/n)});}
  P2.push(pts[pts.length-1]);const S=[];let s=0;for(let i=0;i<P2.length;i++){if(i)s+=Math.hypot(P2[i].x-P2[i-1].x,P2[i].y-P2[i-1].y);
    const j=Math.min(P2.length-1,i+1),k=Math.max(0,i-1),tx=P2[j].x-P2[k].x,ty=P2[j].y-P2[k].y,tl=Math.hypot(tx,ty)||1,nx=-ty/tl,ny=tx/tl,wv=Math.sin(s/(o.wave||18)*TAU)*amp;
    S.push({x:P2[i].x+nx*wv,y:P2[i].y+ny*wv,tx:tx/tl,ty:ty/tl,nx,ny,s});}
  c.save();c.lineCap='round';c.lineJoin='round';if(o.shadow!==false){c.strokeStyle=rgba('#000000',.55);c.lineWidth=w+1;c.beginPath();S.forEach((q,i)=>i?c.lineTo(q.x+.4,q.y+.6):c.moveTo(q.x+.4,q.y+.6));c.stroke();}
  c.strokeStyle=col;c.lineWidth=Math.max(1,w);c.beginPath();S.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();
  const step=(o.wave||18)/2;let next=step*(.5+r()*.5),side=1;c.fillStyle=col;
  for(const q of S){if(q.s<next)continue;next=q.s+step*(every/2)*(.7+r()*.6);side=-side;const ang=Math.atan2(q.ty,q.tx)+side*.75,L=leaf*(.8+r()*.4);
    c.save();c.translate(q.x+q.nx*side*w*.6,q.y+q.ny*side*w*.6);c.rotate(ang);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.5,-L*.42,L,0);c.quadraticCurveTo(L*.5,L*.42,0,0);c.fill();c.restore();
    if(o.curl&&r()<o.curl){const cr=leaf*.8;c.beginPath();for(let a=0;a<=TAU*1.1;a+=.3){const rr=cr*(1-a/(TAU*1.25));c.lineTo(q.x+q.nx*-side*(cr+rr*Math.cos(a)),q.y+q.ny*-side*(cr+rr*Math.cos(a))+rr*Math.sin(a));}c.lineWidth=Math.max(1,w*.8);c.strokeStyle=col;c.stroke();}}
  if(o.hi&&w>=1.6){c.globalAlpha=.6;c.strokeStyle=o.hi;c.lineWidth=Math.max(1,w*.4);c.beginPath();S.forEach((q,i)=>i?c.lineTo(q.x-.3,q.y-.4):c.moveTo(q.x-.3,q.y-.4));c.stroke();}
  c.restore();}
// a wrought scroll: a spiral of iron or gold that ends in a leaf
function scroll(c,x,y,r,dir,col,w,turns){c.save();c.strokeStyle=col;c.lineWidth=Math.max(1,w);c.lineCap='round';c.beginPath();const T=turns||1.6;
  for(let a=0;a<=TAU*T;a+=.12){const rr=r*(1-a/(TAU*T+.6)),q={x:x+dir*Math.cos(a)*rr,y:y-Math.sin(a)*rr};a?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y);}c.stroke();c.restore();}
// ---------- windows ----------
// a window at (x, y) w by h, in screen units. lit 0..1; o.arch rounds the top; o.mull the panes; o.curtain draws drapes; o.figure a
// silhouette inside; o.cool a cold lit window
function windowPane(c,x,y,w,h,lit,o){o=o||{};const r=o.r||rng((x*13+y*7)|0),arch=o.arch?w/2:0,frame=o.frame||C.ink;
  c.save();c.beginPath();if(arch){c.moveTo(x,y+h);c.lineTo(x,y+arch);c.arc(x+w/2,y+arch,w/2,Math.PI,0);c.lineTo(x+w,y+h);c.closePath();}else c.rect(x,y,w,h);c.clip();
  if(lit>0){const warm=o.cool?['#cfe8ff','#7aa0c8','#2a3550']:['#fff0c8','#ffb866','#7a3a1c'];
    c.fillStyle=lin(c,0,y,0,y+h,[[0,mix(warm[2],warm[1],lit*.45)],[.6,mix(warm[2],warm[1],lit*.85)],[1,mix(warm[2],warm[0],lit*.55)]]);c.fillRect(x,y,w,h);
    if(o.curtain){c.fillStyle=o.curtain;for(const s of [-1,1]){c.beginPath();const x0=s<0?x:x+w;c.moveTo(x0,y);c.lineTo(x0+s*-w*.3,y);c.quadraticCurveTo(x0+s*-w*.18,y+h*.5,x0+s*-w*.26,y+h);c.lineTo(x0,y+h);c.closePath();c.fill();}}
    if(o.figure){c.fillStyle=rgba(C.ink,.85);const fx=x+w*(.3+r()*.4),fy=y+h*.35;c.beginPath();c.arc(fx,fy,w*.09,0,TAU);c.fill();c.beginPath();c.moveTo(fx-w*.16,y+h);c.quadraticCurveTo(fx-w*.15,fy+w*.08,fx,fy+w*.1);c.quadraticCurveTo(fx+w*.15,fy+w*.08,fx+w*.16,y+h);c.fill();}
    if(o.lamp){c.fillStyle=rgba('#fff3d0',.9);c.beginPath();c.arc(x+w*o.lamp,y+h*.3,Math.max(1,w*.05),0,TAU);c.fill();}
  }else{c.fillStyle=lin(c,0,y,0,y+h,[[0,o.sky||'#1c2235'],[1,'#07080d']]);c.fillRect(x,y,w,h);
    // a dark pane catches a streak of the city's light
    c.globalAlpha=.25;c.strokeStyle=o.refl||'#8a7a8a';c.lineWidth=w*.12;c.beginPath();c.moveTo(x+w*.2,y+h);c.lineTo(x+w*.75,y);c.stroke();c.globalAlpha=1;}
  c.restore();
  // the frame and the glazing bars
  c.save();c.strokeStyle=frame;c.lineWidth=o.fw||Math.max(1,w*.07);c.beginPath();if(arch){c.moveTo(x,y+h);c.lineTo(x,y+arch);c.arc(x+w/2,y+arch,w/2,Math.PI,0);c.lineTo(x+w,y+h);c.closePath();}else c.rect(x,y,w,h);c.stroke();
  const mull=o.mull==null?2:o.mull;c.lineWidth=Math.max(.6,w*.04);c.beginPath();
  if(mull>=1){c.moveTo(x+w/2,y+(arch?0:0));c.lineTo(x+w/2,y+h);}if(mull>=2){for(const f of o.rows||[.45]){c.moveTo(x,y+h*f);c.lineTo(x+w,y+h*f);}}c.stroke();
  if(lit>0&&o.spill!==false){c.globalCompositeOperation='lighter';c.globalAlpha=(o.spillA||.08)*lit;c.fillStyle=rad(c,x+w/2,y+h/2,0,Math.max(w,h)*.85,[[0,'rgba(255,200,130,1)'],[1,'rgba(255,170,100,0)']]);c.fillRect(x-w,y-h*.5,w*3,h*2);}
  c.restore();}
// ---------- textures ----------
// courses of brick on a flat face from (x0, y0) to (x1, y1) in screen units
function bricks(c,x0,y0,x1,y1,o){o=o||{};const bh=o.h||5,bw=o.w||12,r=rng(o.seed||3);c.save();c.beginPath();c.rect(x0,y0,x1-x0,y1-y0);c.clip();
  c.fillStyle=o.base||'#2a1a18';c.fillRect(x0,y0,x1-x0,y1-y0);
  for(let y=y0,row=0;y<y1;y+=bh,row++)for(let x=x0-(row%2)*bw/2;x<x1;x+=bw){const v=r();c.fillStyle=v<.33?o.c1||'#33201c':v<.66?o.c2||'#2c1c19':o.c3||'#3a2420';c.fillRect(x+.5,y+.5,bw-1,bh-1);}
  c.strokeStyle=o.mortar||'rgba(0,0,0,.35)';c.lineWidth=.5;c.beginPath();for(let y=y0;y<y1;y+=bh){c.moveTo(x0,y);c.lineTo(x1,y);}c.stroke();c.restore();}
// a floor of setts (cobbles) between depths d0 and d1 from x0 to x1 at ground height g: each a rounded stone, each catching
// its share of light; wet ones mirror what is above them
function setts(c,x0,x1,d0,d1,g,o){o=o||{};const r=rng(o.seed||11),rowD=o.rowD||5.5,len=o.len||11;
  for(let d=d1;d>=d0;d-=rowD){const rowOff=r()*len;const fade=clamp((d-d0)/(d1-d0),0,1);
    for(let x=x0-rowOff;x<x1;x+=len*(.8+r()*.4)){const w=len*(.75+r()*.25),a=pp(x,g,d),b=pp(x+w,g,d),e=pp(x+w,g,d-rowD*.82),f=pp(x,g,d-rowD*.82);
      const v=r(),base=mix(o.c0||'#2a2226',o.c1||'#3e3236',v*.8+.1);c.fillStyle=mix(base,o.far||'#1d1a22',fade*.5);
      c.beginPath();c.moveTo(a.x+1,a.y);c.lineTo(b.x-1,b.y);c.quadraticCurveTo(b.x,b.y,e.x,e.y-.4);c.lineTo(f.x+1,f.y);c.quadraticCurveTo(a.x,a.y,a.x+1,a.y);c.fill();
      if(r()<.55){c.fillStyle=rgba(o.hi||'#e8c9a0',.06+.08*r());c.fillRect(f.x+1,f.y-.2,(e.x-f.x)*.7,.8);}}}}
// flagstones on a pavement
function flags(c,x0,x1,d0,d1,g,o){o=o||{};const r=rng(o.seed||17),fl=o.len||34,fd=o.dep||16;
  for(let d=d1;d>d0;d-=fd)for(let x=x0-(r()*fl);x<x1;x+=fl){const a=pp(x,g,d),b=pp(x+fl,g,d),e=pp(x+fl,g,Math.max(d0,d-fd)),f=pp(x,g,Math.max(d0,d-fd));
    c.fillStyle=mix(o.c0||'#3a3036',o.c1||'#4a3e40',r());poly(c,[a,b,e,f]);c.fill();c.strokeStyle=rgba('#000000',.35);c.lineWidth=.6;c.stroke();}}
// a reflection on wet stone below a light: short bright dashes on the tops of the stones, thinning out away from the light
function wetStreak(c,x,y0,y1,w,col,a,seed){const r=rng(seed||51);c.save();c.globalCompositeOperation='lighter';
  const n=Math.floor((y1-y0)*1.4);for(let i=0;i<n;i++){const u=Math.pow(r(),1.3),y=lerp(y0,y1,u),k=Math.pow(1-u,1.6),ww=w*(.35+.65*k)*(.4+r()*.9),xx=x+(r()-.5)*w*(.5+u*1.4);
    c.fillStyle=rgba(col,a*k*(.4+.6*r()));c.fillRect(xx-ww/2,y,ww,.6+r()*1.1);}
  c.fillStyle=lin(c,0,y0,0,y1,[[0,rgba(col,a*.35)],[1,rgba(col,0)]]);c.beginPath();c.moveTo(x-w*.2,y0);c.lineTo(x+w*.2,y0);c.lineTo(x+w*.7,y1);c.lineTo(x-w*.7,y1);c.closePath();c.fill();c.restore();}
// ---------- skies ----------
function stars(c,x0,x1,y0,y1,n,seed,a){const r=rng(seed||5);for(let i=0;i<n;i++){const x=lerp(x0,x1,r()),y=lerp(y0,y1,Math.pow(r(),1.4)),s=r()<.9?.7:1.4;c.fillStyle=rgba('#fff4e0',(a||.7)*(.3+r()*.7));c.fillRect(x,y,s,s);}}
// a moon with its halo; phase 0 full
function moon(c,x,y,r,o){o=o||{};glow(c,x,y,r*7,o.halo||'#ffe7c0',.16);glow(c,x,y,r*2.6,o.halo||'#ffe7c0',.3);
  c.save();c.fillStyle=rad(c,x-r*.3,y-r*.3,r*.1,r*1.2,[[0,'#fffaf0'],[1,'#f0dcb8']]);c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
  c.fillStyle=rgba('#c8b090',.35);for(const [dx,dy,rr] of [[-.3,-.1,.22],[.25,.2,.16],[.05,-.35,.12],[.32,-.25,.09]]){c.beginPath();c.arc(x+dx*r,y+dy*r,rr*r,0,TAU);c.fill();}
  if(o.phase){c.globalCompositeOperation='destination-out';c.beginPath();c.arc(x+r*o.phase,y-r*.1,r*1.02,0,TAU);c.fill();}c.restore();}
// clouds as long soft bands, their undersides lit by the city
function cloudBank(c,x0,x1,y,h,o){o=o||{};const r=rng(o.seed||21);c.save();
  for(let i=0;i<(o.n||14);i++){const cx=lerp(x0,x1,r()),cw=60+r()*160,ch=h*(.4+r()*.6),cy=y+(r()-.5)*h;
    c.fillStyle=rad(c,cx,cy,0,cw,[[0,rgba(o.col||'#1d1e2e',.85)],[1,rgba(o.col||'#1d1e2e',0)]]);c.save();c.translate(cx,cy);c.scale(1,ch/cw);c.beginPath();c.arc(0,0,cw,0,TAU);c.fill();c.restore();
    if(o.under){c.globalCompositeOperation='lighter';c.fillStyle=rad(c,cx,cy+ch*.6,0,cw*.8,[[0,rgba(o.under,.2)],[1,rgba(o.under,0)]]);c.save();c.translate(cx,cy+ch*.6);c.scale(1,.25);c.beginPath();c.arc(0,0,cw*.8,0,TAU);c.fill();c.restore();c.globalCompositeOperation='source-over';}}
  c.restore();}
// A deck of night cloud high over a place, painted once into its layer: masses of soft lobes a shade lighter than the dark sky behind
// (the far tier), each silvered along its side toward the moon and warmed underneath on the side toward the city, the stars showing
// in the gaps between. o: mx, my (the moon), mr (how far its light reaches), cx (the city's side, x), cr, warm (the city's colour),
// col (the cloud's), n (masses), s (their size), a (how much they show), seed. (Since V90: the lab's grounds, the field and the ledge
// had one dark empty sky over the fight in an upright phone's view.)
function nightDeck(c,x0,x1,y0,y1,o){o=o||{};const r=rng(o.seed||7),n=o.n||9,col=o.col||'#171b2e',mx=o.mx??x0,my=o.my??y0,sil=o.silver||'#c8d4ff',warm=o.warm||'#ff9a5a',k=o.a??1;
  for(let i=0;i<n;i++){const u=(i+.5+(r()-.5)*.8)/n,X=lerp(x0,x1,u),Y=lerp(y0,y1,r()),w=(100+r()*190)*(o.s||1),h=w*(.15+r()*.13),nl=5+((r()*5)|0);
    const km=clamp(1-Math.hypot(X-mx,Y-my)/(o.mr||560),0,1),kc=o.cx==null?0:clamp(1-Math.abs(X-o.cx)/(o.cr||440),0,1),ang=Math.atan2(my-Y,mx-X),ox=Math.cos(ang),oy=Math.sin(ang),L=[];
    // (no lobe reaches up past top, 40 over the deck by default: an upright phone sees past the layer's top, where its top rows are
    // drawn stretched, so the layer's top must stay the plain sky)
    const top=o.top??Math.max(y0-40,typeof RC!=='undefined'?RC.y0+14:-1e9);for(let j=0;j<nl;j++){const t=(j+.5)/nl,ly=Y-h*Math.sin(t*Math.PI)*(.3+.5*r()),lr=Math.min(h*(.55+.6*r()),(ly-top)/1.25);if(lr>4)L.push([X+(t-.5)*w*(.9+.2*r()),ly,lr]);}
    // its light first, each lobe's a little toward the moon, so that the body laid over it leaves a silver edge on that side
    c.save();c.globalCompositeOperation='lighter';
    for(const [lx,ly,lr] of L){c.fillStyle=rad(c,lx+ox*lr*.38,ly+oy*lr*.38,0,lr*1.2,[[0,rgba(sil,(.04+.2*km)*k)],[1,rgba(sil,0)]]);c.fillRect(lx-lr*1.7,ly-lr*1.7,lr*3.4,lr*3.4);}
    c.restore();
    for(const [lx,ly,lr] of L){c.fillStyle=rad(c,lx-ox*lr*.14,ly-oy*lr*.14,0,lr,[[0,rgba(col,.9*k)],[.68,rgba(col,.62*k)],[1,rgba(col,0)]]);c.fillRect(lx-lr*1.2,ly-lr*1.2,lr*2.4,lr*2.4);}
    if(kc>0){c.save();c.globalCompositeOperation='lighter';c.translate(X,Y+h*.45);c.scale(1,.3);c.fillStyle=rad(c,0,0,0,w*.62,[[0,rgba(warm,.15*kc*k)],[1,rgba(warm,0)]]);c.fillRect(-w*.62,-w*.62,w*1.24,w*1.24);c.restore();}}}
// ---------- the city ----------
// a row of distant towers on a base line, hazed by distance (0 near, 1 far): lit windows as specks
function skyline(c,x0,x1,base,o){o=o||{};const r=rng(o.seed||31),far=o.far==null?.6:o.far,col=mix(o.col||'#151827',o.hazeCol||'#2a2436',far*.7);let x=x0;
  while(x<x1){const w=(o.w0||18)+r()*(o.w1||40),h=(o.h0||30)+Math.pow(r(),1.6)*(o.h1||120),top=base-h;c.fillStyle=col;c.fillRect(x,top,w,h+2);
    const roof=r();if(roof<.18){c.beginPath();c.moveTo(x,top);c.lineTo(x+w/2,top-w*.7);c.lineTo(x+w,top);c.fill();}
    else if(roof<.3){c.beginPath();c.arc(x+w/2,top,w/2,Math.PI,0);c.fill();if(r()<.6){c.fillRect(x+w/2-.6,top-w/2-8,1.2,8);}}
    else if(roof<.45){c.fillRect(x+w*.3,top-6-r()*10,w*.4,8);}
    if(o.lights!==false){const n=Math.floor(w*h/90*(o.dens||1));for(let i=0;i<n;i++){if(r()>.38)continue;const wx=x+2+r()*(w-4),wy=top+4+r()*(h-6);c.fillStyle=rgba(r()<.85?'#ffcf86':'#cfe8ff',(.25+.5*r())*(1-far*.6));c.fillRect(wx,wy,1.1,1.4);}}
    if(o.rim){c.fillStyle=rgba(o.rim,.25*(1-far));c.fillRect(x+w-1,top,1,h);}
    x+=w+(r()<.25?r()*14:0);}
  if(o.haze!==false)haze(c,x0,x1,base-(o.hazeH||60),base+2,o.hazeCol||'#2a2436',o.hazeA==null?.55:o.hazeA);}
// the Hallowell tower (redrawn as a sketch, Dec 27: the fourth of his pictures): one sheet of black glass stood on end and curling out at its
// foot like a turned page, edged in gold, the H high on it; behind the sheet a bare concrete wall, and up the back of that the ducts and gilt
// scaffold that hold it; a flat roof, a sheaf of gold spires at its back corner and a thick ring of cyan light standing round them. The foot
// curls to the left (o.flip: to the right). pass: 'walls' or 'lights' alone (the filmed ride's two pictures); near: drawn for a close view
function hallTower(c,x,base,top,w,o){o=o||{};const H=base-top,s=w/40,W=w*1.04,lit=o.lit==null?1:o.lit,walls=o.pass!=='lights',lights=o.pass!=='walls',near=!!o.near,r=rng(77),roof=top+H*.075,h=base-roof,Y=t=>base-h*t;
  const K=o.reach||1,curl=t=>t<.68?Math.pow(1-t/.68,2.15):0,xl=t=>x-W*.50-W*1.62*K*curl(t),xm=t=>x-W*.03-W*1.34*K*curl(t),xr=x+W*.36,xb=x+W*.53,T=near?90:44,ink=a=>walls?a:'#000000';
  const edge=(f,a,b)=>{c.beginPath();for(let i=0;i<=T;i++){const t=lerp(a||0,b==null?1:b,i/T);c.lineTo(f(t),Y(t));}};
  c.save();c.lineJoin='round';if(o.flip){c.translate(2*x,0);c.scale(-1,1);}
  const cy=roof-H*.062,cx=x+W*.08,rx=W*1.02,ry=rx*.15,ring=(a0,a1)=>{if(!lights)return;c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
    for(const [lw,col,a] of [[7.5,C.cyan,.13],[4.4,C.cyan,.34]]){c.strokeStyle=rgba(col,a*lit);c.lineWidth=lw*s;c.beginPath();c.ellipse(cx,cy,rx,ry,0,a0,a1);c.stroke();}c.restore();
    c.strokeStyle=rgba(mix(C.cyanL,'#ffffff',.35),Math.min(1,.98*lit));c.lineWidth=Math.max(.9,2.1*s);c.beginPath();c.ellipse(cx,cy,rx,ry,0,a0,a1);c.stroke();};
  if(lights){glow(c,cx,cy,W*1.7,C.cyan,.30*lit,.55);}
  ring(Math.PI,TAU);
  // the back: ducts down it, and the scaffold in front of them, a lift tower in it, work lamps
  {const y0=roof+H*.05;c.fillStyle=walls?lin(c,xr,0,xb,0,[[0,'#17130f'],[.5,'#0c0a0b'],[1,'#060507']]):'#000000';c.fillRect(xr-1,y0,xb-xr+1,base-y0+1);
    if(walls){for(const [f,k] of [[.22,.16],[.52,.20]]){const dx=lerp(xr,xb,f),dw=(xb-xr)*k;c.fillStyle=lin(c,dx,0,dx+dw,0,[[0,'#3a3028'],[.4,'#6a5642'],[1,'#120e0c']]);c.fillRect(dx,y0+H*.04*(1+f),dw,base-y0-H*.04*(1+f));}
      const n=near?3:2,dy=(near?6:5.2)*s,P=new Path2D();for(let i=0;i<=n;i++){const px=lerp(xr+.8*s,xb,i/n);P.moveTo(px,y0-H*.012*(i%2));P.lineTo(px,base);}for(let y=base-dy,k=0;y>y0;y-=dy,k++){P.moveTo(xr,y);P.lineTo(xb+.6*s,y);if(k%2){P.moveTo(xr+.8*s,y);P.lineTo(xb,y+dy);}else{P.moveTo(xb,y);P.lineTo(xr+.8*s,y+dy);}}
      c.strokeStyle=rgba(C.goldD,.9);c.lineWidth=Math.max(.4,.62*s);c.stroke(P);c.strokeStyle=rgba(C.gold,.85);c.lineWidth=Math.max(1.02,.9*s);c.beginPath();c.moveTo(xb,y0-H*.012);c.lineTo(xb,base);c.stroke();}
    if(lights)for(let i=0;i<(near?16:7);i++){const lx=lerp(xr+1.5*s,xb-1*s,r()),ly=lerp(y0+4*s,base-4*s,(i+r()*.7)/(near?16:7));c.fillStyle=rgba(r()<.8?'#ffb25e':'#ff5a3a',.85*lit);c.fillRect(lx,ly,Math.max(.8,1*s),Math.max(.8,1*s));glow(c,lx,ly,6*s,'#ff9a4a',.35*lit);}}
  // the spires, a sheaf of them at the back corner, the mast in front of them on the tower's own line
  const spire=(dx,k,ww)=>{const px=x+W*dx,ht=H*(near?.25:.175)*k,b0=roof+H*.03,a=W*ww/2;c.beginPath();c.moveTo(px-a,b0);c.lineTo(px-a*.8,b0-ht*.62);c.lineTo(px,b0-ht);c.lineTo(px+a*.8,b0-ht*.62);c.lineTo(px+a,b0);c.closePath();
    c.fillStyle=walls?lin(c,px-a,0,px+a,0,[[0,C.goldL],[.42,C.gold],[.5,C.goldDD],[1,'#2a2010']]):'#000000';c.fill();if(near&&walls){c.strokeStyle=rgba('#000000',.27);c.lineWidth=1.51;c.stroke();}};
  for(const q of [[.06,.60,.05],[.335,.98,.055],[.13,1.02,.055],[.275,.72,.05],[.20,1.28,.07],[.09,.34,.045],[.24,.48,.05],[.305,.40,.045],[.165,.42,.045]])spire(...q);
  if(walls){c.fillStyle=C.goldD;c.fillRect(x-.6*s,top-H*.10,1.2*s,H*.18);c.fillStyle=C.goldL;c.fillRect(x-.34*s,top-H*.2,.68*s,H*.26);
    // the pad: a disc standing out over the sheet's head
    c.fillStyle='#0b0c12';c.beginPath();c.ellipse(x-W*.40,roof-1.8*s,W*.30,W*.05,0,0,TAU);c.fill();c.strokeStyle=C.gold;c.lineWidth=Math.max(1.02,.8*s);c.stroke();}
  // the bare side: poured concrete, its lifts and joints, darker down the back; the sheet's light thrown back on it over the curve
  c.beginPath();for(let i=0;i<=T;i++)c.lineTo(xm(i/T),Y(i/T));c.lineTo(xr,roof+H*.035);c.lineTo(xr,base+1);c.closePath();
  c.fillStyle=walls?lin(c,x-W*.05,0,xr,0,[[0,'#262730'],[.35,'#191a21'],[1,'#0b0b10']]):'#000000';c.fill();
  if(walls){c.save();c.clip();const jy=(near?9:14)*s,jw=Math.max(1.51,.4*s);c.strokeStyle=rgba('#000000',.152*s/jw);c.lineWidth=jw;c.beginPath();for(let y=base-jy;y>roof;y-=jy){c.moveTo(x-W*1.3,y);c.lineTo(xr,y);}for(const f of [.33,.66]){const jx=lerp(x-W*.03,xr,f);c.moveTo(jx,roof);c.lineTo(jx,base);}c.stroke();
    if(near)for(let i=0;i<70;i++){const wx=lerp(x-W*.9,xr,r()),wy=lerp(roof,base,r());c.fillStyle=rgba(r()<.6?'#000000':'#5a5660',.05+.07*r());c.fillRect(wx,wy,(1+r()*2)*s*.5,(6+r()*30)*s*.5);}
    c.restore();glow(c,x-W*.10,Y(.17),W*.75,'#ffb25e',.34*lit,.8);}
  // the sheet: black glass, the night in it high up, the city's gold lying on it where it turns
  c.beginPath();for(let i=0;i<=T;i++)c.lineTo(xl(i/T),Y(i/T));for(let i=T;i>=0;i--)c.lineTo(xm(i/T),Y(i/T));c.closePath();
  c.fillStyle=walls?lin(c,0,roof,0,base,[[0,'#141926'],[.35,'#0b0e17'],[.50,'#131722'],[.60,'#34343a'],[.675,'#b3a482'],[.73,'#665d4e'],[.84,'#2e2a26'],[1,'#1c1714']]):'#000000';c.fill();c.save();c.clip();
  const at=(f,t)=>lerp(xl(t),xm(t),f);
  if(walls){c.strokeStyle=rgba('#c8d0e0',.10);c.lineWidth=Math.max(.25,.3*s);c.beginPath();const nf=near?64:34;for(let i=1;i<nf;i++){const t=i/nf,sk=.018*curl(t);c.moveTo(xl(t+sk),Y(t+sk));c.lineTo(xm(Math.max(0,t-sk)),Y(Math.max(0,t-sk)));}c.stroke();
    for(const f of [.25,.5,.75]){c.strokeStyle=rgba(f===.5?'#000000':'#c8d0e0',f===.5?.3:.10);c.beginPath();for(let i=0;i<=T;i++)c.lineTo(at(f,i/T),Y(i/T));c.stroke();}}
  if(lights){const nr=near?74:40,nc=near?9:5;for(let i=2;i<nr;i++){const t=i/nr,run=r()<.13;if(t>.75&&t<.93||near&&t<.12)continue;for(let j=0;j<nc;j++){if(r()>(run?.85:.24))continue;c.fillStyle=rgba(r()<.88?'#ffcf86':'#dff0ff',(.35+.55*r())*lit*(t<.42&&t>.2?.5:1));c.fillRect(at((j+.5)/nc,t)-.6*s*(near?.6:1),Y(t),Math.max(.7,1.3*s*(near?.75:1)),Math.max(.7,1.1*s*(near?.6:1)));}}}
  c.restore();
  // its edges in gold, the roof's lip, the lit slot it stands in
  if(walls){for(const [f,k] of [[xl,.8],[xm,1.15]]){edge(f);c.strokeStyle=rgba(C.goldD,1);c.lineWidth=Math.max(.8,1.7*s*k);c.stroke();edge(f);c.strokeStyle=rgba(mix(C.gold,C.goldL,.6),.95);c.lineWidth=Math.max(.4,.62*s*k);c.stroke();}
    c.fillStyle=C.goldL;c.fillRect(xl(1)-.6*s,roof-.7*s,xm(1)-xl(1)+1.2*s,1.4*s);c.strokeStyle=rgba(C.gold,.8);c.lineWidth=Math.max(1.02,.9*s);c.beginPath();c.moveTo(xm(1),roof);c.lineTo(xr,roof+H*.035);c.stroke();}
  if(lights){c.fillStyle=rgba('#ffe2a3',.9*lit);c.fillRect(xl(0),base-1.1*s,xr-xl(0),1.1*s);glow(c,x-W*.7,base-2*s,W*1.3,'#ffb25e',.34*lit,.28);
    edge(xm);c.save();c.globalCompositeOperation='lighter';c.strokeStyle=rgba('#ffcf86',.30*lit);c.lineWidth=2.6*s;c.stroke();c.restore();}
  // the H, big and burning
  if(o.H!==false&&lights){const t=.845,hw=W*.285,hh=hw*1.28,hx=(xl(t)+xm(t))/2,hy=Y(t),b=hw*.27;glow(c,hx,hy,hw*2.7,C.amber,(o.pass?.16:.62)*lit);c.fillStyle=rgba('#ffe9b4',Math.min(1,lit*1.05));c.fillRect(hx-hw/2,hy-hh/2,b,hh);c.fillRect(hx+hw/2-b,hy-hh/2,b,hh);c.fillRect(hx-hw/2,hy-b*.42,hw,b*.84);
    if(near){c.strokeStyle=rgba(C.gold,.95);c.lineWidth=1.1;for(const [p,q,m,n] of [[hx-hw/2,hy-hh/2,b,hh],[hx+hw/2-b,hy-hh/2,b,hh]])c.strokeRect(p,q,m,n);}}
  ring(0,Math.PI);
  c.restore();}
// ---------- the Arclight Sprawl (a sketch, after the skyline picture of Dec 27) ----------
// The city as one thing: ranks of organ pipes in sea-green glass climbing in a long swell from its foot (x0) to SkyTier's shaft (px), and
// falling away past it in single towers to x1. S sets how big it is (a pipe's width goes by it), hour whether the sun is on it ('dusk',
// from the side `sun`, -1 the left) or it is lit from within ('night'); pass 'walls' or 'lights' draws the one without the other, the
// lights over black (the filmed ride's two pictures). The green is glass, far under the cyan of elven light, and never as bright.
const SG={d:'#070f10',b:'#123029',m:'#1f4d42',l:'#467f6e'};
function sprawl(c,x0,px,x1,base,top,o){o=o||{};const r=rng(o.seed||207),S=o.S||1,dusk=o.hour==='dusk',sun=o.sun||-1,H=base-top,far=o.far==null?.25:o.far,hz=o.hazeCol||'#2a2a38',
    walls=o.pass!=='lights',lights=o.pass!=='walls',lit=o.lit==null?1:o.lit,T=dusk?{d:'#231d22',b:'#3a4a42',m:'#566a5c',l:'#a9a486'}:SG;
  const L=(col,a,x,y,w,h)=>{if(!lights||a<=0)return;c.fillStyle=rgba(col,Math.min(1,a));c.fillRect(x,y,w,h);};
  // a pipe: a drum of glass, round-headed, its flutes; k how far off it stands (0 near), n lights, f the light caught down its side
  const pipe=(x,w,y,k,n,f)=>{const q=(a,t)=>mix(a,hz,Math.min(.92,k*(t||1))),cap=Math.min(w*.3,3.2*S);
    if(walls){const s0=sun<0?1:0,g=c.createLinearGradient(x+(s0?0:w),0,x+(s0?w:0),0);g.addColorStop(0,q(T.b));g.addColorStop(.16,q(T.l,1.1));g.addColorStop(.36,q(T.m));g.addColorStop(.72,q(T.b));g.addColorStop(1,q(T.d,.9));c.fillStyle=g;}
    else c.fillStyle='#000000';
    c.beginPath();c.moveTo(x,base+2);c.lineTo(x,y+cap*.6);c.quadraticCurveTo(x+w/2,y-cap*.7,x+w,y+cap*.6);c.lineTo(x+w,base+2);c.closePath();c.fill();
    if(walls){c.fillStyle=rgba('#000000',.3*(1-k));c.fillRect(x+w-.5*S,y+cap*.6,.5*S,base-y);
      for(let i=1;i<Math.floor(w/(2.2*S));i++){c.fillStyle=rgba(i%2?'#000000':T.l,(i%2?.24:.14)*(1-k*.8));c.fillRect(x+i*2.2*S,y+cap*.4,.45*S,base-y);}
      c.fillStyle=rgba(dusk?'#ffd9a0':'#9fd8c8',(dusk?.5:.3)*(1-k*.7));c.beginPath();c.moveTo(x,y+cap*.6);c.quadraticCurveTo(x+w/2,y-cap*.7,x+w,y+cap*.6);c.lineTo(x+w,y+cap*.6+.7*S);c.quadraticCurveTo(x+w/2,y-cap*.7+.7*S,x,y+cap*.6+.7*S);c.fill();}
    // the windows stand in columns up the flutes, thicker toward the street
    const h=base-y,m=Math.floor(h*w/(26*S*S)*(n||1));for(let i=0;i<m;i++){const v=Math.pow(r(),.75),yy=y+3*S+v*(h-4*S),col=r();if(r()>.34+.5*v)continue;
      L(col<.8?'#ffcf86':col<.93?'#dff2ea':'#8fe0cf',(.22+.5*r())*(1-k*.62)*lit,x+(.6+Math.floor(r()*(w/(1.6*S)))*1.6)*S,yy,.7*S,(r()<.2?3.2:1.1)*S);}
    if(f>0){const fy=y+h*(.12+.2*r()),fh=h*(.25+.35*r()),fx=x+w*(sun<0?.12:.72);c.save();c.globalCompositeOperation='lighter';
      if(dusk?walls:lights){const g=c.createLinearGradient(0,fy,0,fy+fh),fc=dusk?'#ffd9a0':'#ffc27a';g.addColorStop(0,rgba(fc,0));g.addColorStop(.35,rgba(fc,f*(1-k*.6)));g.addColorStop(1,rgba(fc,0));c.fillStyle=g;c.fillRect(fx,fy,w*.16,fh);}
      c.restore();}};
  const swell=x=>{const u=clamp((x-x0)/(px-x0),0,1);return Math.pow(u,1.9)*.60+.02+.02*Math.sin(u*Math.PI);};
  // a hall: four to seven pipes standing together at one height, the outer ones a little lower
  const hall=(x,n,w,h,k,nl,fl)=>{for(let i=0;i<n;i++){const e=n>2?Math.abs(i-(n-1)/2)/((n-1)/2):0;pipe(x+i*w,w+.3*S,base-H*h*(1-.018*Math.round(e*2)-.012*r()),k,nl,fl&&i===(sun<0?0:n-1)?fl:0);}return n*w;};
  // the far rank, a paler swell standing a little behind it
  for(let x=x0-14*S;x<px+70*S;){const n=2+Math.floor(r()*3),w=(2+r()*1.6)*S,u=x<px?swell(x)*1.16+.012:.56*Math.pow(Math.max(.02,1-(x-px)/(74*S)),.7);x+=hall(x,n,w,Math.max(.02,u*(.90+.16*r())),Math.min(.9,far+.36),.5,0)-.4*S;}
  // the swell itself: hall after hall, each a step up; here and there one tower stands out of it
  for(let x=x0;x<px-13*S;){const u=(x-x0)/(px-x0),n=3+Math.floor(r()*4),w=(1.9+u*2.2+r()*.7)*S,st=swell(x+n*w*.5);
    if(u>.3&&r()<.16){const w2=(1.5+u)*S;hall(x+w,2,w2,st+.07+.07*r(),far*(1.2-u*.4),.8,0);}
    x+=hall(x,n,w,st,far*(1.15-u*.55),.8+.4*u,r()<.22?.6:0);}
  // SkyTier: the shaft in three lengths drawn up out of one another
  {const W=26*S;for(const [h,k,n] of [[.985,.32,3],[.85,.70,5],[.60,1.06,8]]){const ww=W*k,w=ww/n;for(let i=0;i<n;i++){const e=Math.abs(i-(n-1)/2)/((n-1)/2);pipe(px-ww/2+i*w,w+.3*S,base-H*(h-.03*e*e-(k>1&&i<2?.06:0)),far*.4,1.2,i===(sun<0?1:n-2)&&k>.4?1:0);}}
    if(walls){c.fillStyle=mix(T.b,hz,far*.4);c.fillRect(px-2*S,base-H*1.07,.8*S,H*.1);}}
  // past it: a last few halls, then the towers one by one, thinner and further, stepping in as they rise
  {let x=px+14*S,i=0;while(x<x1){const u=(x-px)/(x1-px),close=i<4;if(close){x+=hall(x,3+Math.floor(r()*3),(2.2+r())*S,[.47,.40,.30,.21][i]+.04*r(),far*(.8+.15*i),1,r()<.5?.8:0);}
      else{const tall=r()<.34,w=(1.5+r()*1.5)*S,n=2+Math.floor(r()*3),h=(tall?.34+.2*r():.10+.12*r())*(1-u*.45),k=Math.min(.85,far*(.8+u*1.7));hall(x,n,w,h,k,1,r()<.35?.9:0);
        if(tall){hall(x+n*w*.22,2,n*w*.28,h*1.24,k,.8,0);if(walls){c.fillStyle=mix(T.b,hz,Math.min(.9,k+.1));c.fillRect(x+n*w*.5-.3*S,base-H*h*1.52,.6*S,H*h*.3);}}x+=n*w+(2+r()*9*(.4+u*1.6))*S;}i++;}}
  // its foot: the low quarters in the mist, their lamps
  {for(let x=x0-24*S;x<x1;){const w=(2+r()*6)*S,u=clamp((x-x0)/(px-x0),0,1),h=(1+Math.pow(r(),2)*7+u*4.5)*S;c.fillStyle=walls?mix(dusk?'#33292a':'#0b1417',hz,far*.9):'#000000';c.fillRect(x,base-h,w+.3,h+2);
      for(let i=0;i<w*h/(5*S*S);i++)if(r()<.6){const k=r();L(k<.86?'#ffc47a':k<.95?'#8fe0cf':'#ff7a6a',(.35+.6*r())*lit,x+r()*w,base-h+.6*S+r()*(h-.8*S),.7*S,.7*S);}x+=w;}}
  // the mist at its foot, thin at both ends
  if(walls&&o.haze!==false){const hh=o.hazeH||H*.36,A=o.hazeA==null?.6:o.hazeA,xa=x0-90*S,xb=x1+60*S;c.save();if(o.atop)c.globalCompositeOperation='source-atop';for(let i=0;i<200;i++){const u=(i+.5)/200;c.globalAlpha=A*clamp(Math.min(u/.2,(1-u)/.12),0,1);c.fillStyle=lin(c,0,base-hh,0,base+2,[[0,rgba(o.footCol||hz,0)],[1,rgba(o.footCol||hz,1)]]);c.fillRect(lerp(xa,xb,i/200),base-hh,(xb-xa)/200+.05,hh+2);}c.restore();}}
// the drowned plain before it: still water from y0 (far) to y1 (near), the sky lying on it, the city's lights drawn out down it, sandbars
function tideflat(c,X0,X1,y0,y1,o){o=o||{};const r=rng(o.seed||61),h=y1-y0;c.fillStyle=lin(c,0,y0,0,y1,[[0,o.far||'#2c3038'],[.4,o.mid||'#151c24'],[1,o.near||'#0c1116']]);c.fillRect(X0,y0,X1-X0,h);
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<(o.n||70);i++){const x=(o.lx0??X0)+r()*((o.lx1??X1)-(o.lx0??X0)),k=r(),n=3+Math.floor(r()*5);for(let j=0;j<n;j++){const y=y0+(j+r()*.6)/n*h*(.35+.6*k);c.fillStyle=rgba(r()<.85?'#ffb866':'#6fcfbc',(o.la||.3)*(1-j/n)*(.4+.6*r()));c.fillRect(x+(r()-.5)*2,y,1+r()*2.6,.7);}}
  c.fillStyle=rgba('#cfd8e8',.1);for(let i=0;i<60;i++)c.fillRect(X0+r()*(X1-X0),y0+r()*h,8+r()*40,.4);c.restore();
  for(let i=0;i<(o.bars||14);i++){const x=X0+r()*(X1-X0),y=y0+(.12+.8*r())*h,w=(8+r()*40)*(.4+(y-y0)/h);c.fillStyle=rgba(o.bar||'#070a0a',.85);c.beginPath();c.ellipse(x,y,w,.5+1.1*(y-y0)/h,0,0,TAU);c.fill();}}
// an old town left standing in it: gabled roofs shoulder to shoulder on their island, their chimneys, a pair of spires, a few windows
function oldTown(c,x0,x1,base,o){o=o||{};const r=rng(o.seed||17),S=o.S||1,col=o.col||'#0a0b11',rim=o.rim||'#c8d4ff',wm=o.wm||'#ffb25e',mid=(x0+x1)/2,half=(x1-x0)/2;
  const win=(x,y,s)=>{c.fillStyle=rgba(wm,.55+.4*r());c.fillRect(x,y,s,s*1.3);};
  c.fillStyle=col;c.beginPath();c.ellipse(mid,base,half*1.1,1.6*S,0,0,TAU);c.fill();
  for(const up of [2.6,0])for(let x=x0+up*2*S;x<x1-up*2*S;){const w=(5+r()*6)*S,e=1-Math.pow(Math.abs(x+w/2-mid)/half,2.4),h=((3.4+r()*4.2)*(.45+.55*Math.max(0,e))+up)*S,g=(2.5+r()*3)*S;c.fillStyle=r()<.5?col:mix(col,'#1c1a22',.5);
    c.beginPath();c.moveTo(x,base+1);c.lineTo(x,base-h);c.lineTo(x+w*.5,base-h-g);c.lineTo(x+w,base-h);c.lineTo(x+w,base+1);c.closePath();c.fill();c.strokeStyle=rgba(rim,up?.12:.22);c.lineWidth=.5*S;c.beginPath();c.moveTo(x,base-h);c.lineTo(x+w*.5,base-h-g);c.stroke();
    if(r()<.5)c.fillRect(x+w*.7,base-h-g*.9,1.1*S,g*.8);for(let i=0;i<2;i++)if(r()<.42)win(x+(1+r()*(w/S-3))*S,base-h*(.35+.5*r()),.9*S);x+=w*.94;}
  for(const at of o.spires||[.4]){const x=lerp(x0,x1,at),h=(o.sh||34)*S,w=5*S;for(const [dx,k] of [[-4.2*S,.86],[4.2*S,1]]){const sx=x+dx,ww=w*.62;c.fillStyle=col;c.fillRect(sx-ww/2,base-h*k*.58,ww,h*k*.58);c.beginPath();c.moveTo(sx-ww*.62,base-h*k*.56);c.lineTo(sx,base-h*k);c.lineTo(sx+ww*.62,base-h*k*.56);c.fill();
        c.fillStyle=rgba(rim,.3);c.beginPath();c.moveTo(sx-ww*.62,base-h*k*.56);c.lineTo(sx,base-h*k);c.lineTo(sx-ww*.2,base-h*k*.56);c.fill();win(sx-.5*S,base-h*k*.46,1.1*S);}
      c.fillStyle=col;c.beginPath();c.moveTo(x-8*S,base);c.lineTo(x-8*S,base-h*.3);c.lineTo(x,base-h*.5);c.lineTo(x+8*S,base-h*.3);c.lineTo(x+8*S,base);c.fill();c.fillStyle=rgba(wm,.7);c.beginPath();c.arc(x,base-h*.27,1.5*S,0,TAU);c.fill();}
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<half/(3*S);i++){const x=x0+r()*(x1-x0);c.fillStyle=rgba(wm,.22*r()+.05);c.fillRect(x,base+1.5*S+r()*3*S,1.2*S,2.5*S*r()+.6);}c.restore();}
// what stands higher than the still layer's top row (RC.y0): painted once and laid over the stretched sky an upright phone sees there
function above(k,x0,x1,y0,fn){const y1=RC.y0+1,q=1.6;let S=above[k];if(!S){S=above[k]=document.createElement('canvas');S.width=(x1-x0)*q;S.height=(y1-y0)*q;const g=S.getContext('2d');g.scale(q,q);g.translate(-x0,-y0);fn(g);}ctx.drawImage(S,x0,y0,x1-x0,y1-y0);}
// a ferry: a low lit hull going over
function ferry(c,x,y,S){c.fillStyle='#07090c';c.beginPath();c.moveTo(x-9*S,y-1.6*S);c.lineTo(x+9*S,y-1.6*S);c.lineTo(x+7.6*S,y+.6*S);c.lineTo(x-7.6*S,y+.6*S);c.fill();c.fillStyle='#14110f';c.fillRect(x-6.6*S,y-5.4*S,13.2*S,3.9*S);c.fillRect(x-4*S,y-7.6*S,6*S,2.3*S);
  for(let i=0;i<7;i++){c.fillStyle=rgba('#ffd08a',.95);c.fillRect(x-6*S+i*1.8*S,y-4.5*S,1.1*S,1.5*S);}glow(c,x,y-3.5*S,13*S,'#ffb25e',.3,.5);c.save();c.globalCompositeOperation='lighter';for(let i=0;i<6;i++){c.fillStyle=rgba('#ffb25e',.22-.03*i);c.fillRect(x-6*S+(i%3),y+(1+i*1.1)*S,11*S-i*1.4*S,.55*S);}c.restore();}
// the ground in front of the fight: an upright phone's push-in shows it down to y 870, the foot of a still layer (RC, sk_envui.js), so
// each place's floor runs on to FOOT (depth NEAR on the ground plane), its material calm and the light falling off toward us
const NEAR=-540,FOOT=875;
// the light falling off toward us over the ground in front: a darkening from y0 down to FOOT, its stops at world heights ([y, alpha])
function fallOff(c,x0,x1,y0,stops,col){const g=c.createLinearGradient(0,y0,0,FOOT);for(const [y,a] of stops)g.addColorStop(clamp((y-y0)/(FOOT-y0),0,1),rgba(col||'#000000',a));
  c.fillStyle=g;c.fillRect(x0,y0,x1-x0,FOOT-y0);}
// A place's darkening toward us as it always was down to the fight's front (y GB+20; its stops at world heights), then held there and
// deepening only by k more at FOOT: the ground in front of the fight stays in the fight's light rather than going to black (it was
// the edge of the world, faded out under the black at the world's foot).
function fallKeep(c,x0,x1,y0,stops,col,k){const yk=G0()+20;let v=stops[stops.length-1][1];
  for(let i=0;i<stops.length;i++){const [ya,a]=stops[i];if(ya>=yk){const [yp,ap]=i?stops[i-1]:[ya,a];v=ya>yp?ap+(a-ap)*(yk-yp)/(ya-yp):a;break;}}
  const kk=k==null?.08:k;fallOff(c,x0,x1,y0,stops.filter(s=>s[0]<yk).concat([[yk,v],[G0()+110,v+kk*.4],[FOOT,v+kk]]),col);}
// ---------- the finish (the style guide's rule 6) ----------
// The picture as a camera takes it, in every place from this one pass (since V79; before, the fall's alone), once the world and its
// sparks are drawn and before the fight's words, the head bars and the labels (drawFx, sk_ui.js), the badges, the story's words and
// its bars: the light blooms (the frame shrunk to an eighth, its bright parts drawn
// out by multiplying it by itself), and in a set piece runs out sideways from every bright point in the long streaks a cinema lens
// makes; the edges of the picture darken (along both sides and the foot, not the top, where the moon and the sun are; the corners
// where two bands cross the darkest), between the story's bars; and on a screen 640 points and up a fine grain moves over it (still
// where motion is reduced). Full effects: all of it. Lite: the edges. Off: none. The frame is gone over whole only twice (the light,
// the grain), the dark only along the edges, and nothing in a blend that costs more than laying one picture over another. It only
// draws: the game never reads what it keeps.
// o: {glow (the bloom's strength), streak (the streaks', 0 for none), streakCol, edges (the dark's strength at the edge), edgeCol}
const FN={B:null,S:null,C:null,M:null,E:null,pat:null,last:{bloom:0,vig:0,n:0}};
function fnCv(c,w,h){c=c||document.createElement('canvas');if(c.width!==w||c.height!==h){c.width=w;c.height=h;}return c;}
// the grain, a tile drawn once: specks a little lighter or a little darker than what is under them, laid plainly over it
function grainPat(x){if(FN.pat&&FN.pat.x===x)return FN.pat.p;const c=fnCv(null,128,128),g=c.getContext('2d'),im=g.createImageData(128,128),r=rng(907);
  for(let i=0;i<128*128;i++){const v=(r()+r()+r()-1.5)/1.5,lv=v>0?255:0;im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=lv;im.data[i*4+3]=Math.round(Math.min(1,Math.abs(v)*1.4)*255);}
  g.putImageData(im,0,0);FN.pat={x,p:x.createPattern(c,'repeat')};return FN.pat.p;}
// how far the story's bars are in (sk_storyui.js draws them after this, a tenth of the height each at full)
function fnBars(){return typeof ST_LB==='number'?clamp(ST_LB,0,1):0;}
// (the bands drawn once at half the size for each strength, colour and place of the bars, and laid on a band at a time without
// smoothing: soft as they are, the halving does not show, and a gradient filled at full size costs a CPU canvas three times as much)
function fnEdges(x,W2,H2,a,col){const bar=Math.floor(H2*.105*fnBars()),y0=bar,ih=H2-2*bar;if(ih<8||!(a>0))return;FN.last.vig=a;
  const w=Math.ceil(W2/2),h=Math.ceil(H2/2),y0h=Math.floor(y0/2),ihh=Math.max(1,h-2*y0h),vw=Math.ceil(w*.16),vh=Math.ceil(ihh*.16),key=w+'|'+h+'|'+y0h+'|'+a.toFixed(3)+'|'+col;
  let E=FN.E;if(!E||E.key!==key){const c=fnCv(E&&E.cv,w,h),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);
    const band=(x0,y0g,x1,y1g)=>{const gr=g.createLinearGradient(x0,y0g,x1,y1g);gr.addColorStop(0,rgba(col,a));gr.addColorStop(.4,rgba(col,a*.38));gr.addColorStop(1,rgba(col,0));return gr;};
    g.fillStyle=band(0,0,vw,0);g.fillRect(0,y0h,vw,ihh);g.fillStyle=band(w,0,w-vw,0);g.fillRect(w-vw,y0h,vw,ihh);
    g.fillStyle=band(0,y0h+ihh,0,y0h+ihh-vh);g.fillRect(0,y0h+ihh-vh,w,vh);E=FN.E={key,cv:c};}
  x.globalCompositeOperation='source-over';x.globalAlpha=1;const sm=x.imageSmoothingEnabled;x.imageSmoothingEnabled=false;
  x.drawImage(E.cv,0,y0h,vw,ihh,0,y0h*2,vw*2,ihh*2);x.drawImage(E.cv,w-vw,y0h,vw,ihh,(w-vw)*2,y0h*2,vw*2,ihh*2);
  if(w>2*vw)x.drawImage(E.cv,vw,y0h+ihh-vh,w-2*vw,vh,vw*2,(y0h+ihh-vh)*2,(w-2*vw)*2,vh*2);x.imageSmoothingEnabled=sm;}
function finish(o){const x=typeof ctx!=='undefined'?ctx:null,cv0=x&&x.canvas;if(!cv0||!cv0.width||!o)return;const q=typeof FXL!=='undefined'?FXL.q:'full';if(q==='off')return;
  const W2=cv0.width,H2=cv0.height,edgeCol=o.edgeCol||'#04030a';x.save();x.setTransform(1,0,0,1,0,0);FN.last.n++;
  if(q==='full'&&o.glow>0){
    // the light alone: the frame an eighth the size, multiplied by itself twice
    const bw=Math.max(24,Math.round(W2/8)),bh=Math.max(24,Math.round(H2/8)),B=FN.B=fnCv(FN.B,bw,bh),g=B.getContext('2d');
    g.globalCompositeOperation='copy';g.globalAlpha=1;g.imageSmoothingEnabled=true;g.drawImage(cv0,0,0,bw,bh);
    g.globalCompositeOperation='multiply';g.drawImage(B,0,0);g.drawImage(B,0,0);
    const Cc=FN.C=fnCv(FN.C,bw,bh),h3=Cc.getContext('2d');h3.globalCompositeOperation='copy';
    if(o.streak>0){
      // the streaks: that light smeared out sideways, and coloured
      const SS=FN.S=fnCv(FN.S,bw,bh),h2=SS.getContext('2d');h2.globalCompositeOperation='copy';h2.globalAlpha=1;h2.drawImage(B,0,0);h2.globalCompositeOperation='lighter';
      for(const [f,a] of [[.012,.55],[.028,.36],[.055,.22],[.1,.12],[.17,.06]])for(const sg of [-1,1]){h2.globalAlpha=a;h2.drawImage(B,sg*f*bw,0);}
      h2.globalCompositeOperation='multiply';h2.globalAlpha=1;h2.fillStyle=o.streakCol||'#7fb0ff';h2.fillRect(0,0,bw,bh);
      h3.globalAlpha=clamp(o.streak,0,1);h3.drawImage(SS,0,0);h3.globalCompositeOperation='lighter';}
    h3.globalAlpha=clamp(o.glow,0,1);h3.drawImage(B,0,0);FN.last.bloom=o.glow;
    // the moment's big glows and a crit's flash, soft, in the light at its size (FXL.glows: they are not drawn over the frame then)
    if(typeof FXL!=='undefined'&&FXL.glows){const G=FXL.glows();if(G.length){h3.globalCompositeOperation='lighter';const k=bw/W2;for(const q of G){h3.globalAlpha=clamp(q.a,0,1);h3.drawImage(q.img,(q.x-q.R)*k,(q.y-q.R)*k,q.R*2*k,q.R*2*k);}}}
    // (the dark at the edges first, so that a lamp or the sun in a corner keeps its glow; only between the bars: what they cover is
    // not drawn)
    fnEdges(x,W2,H2,o.edges,edgeCol);
    // (the light brought up to half the size smoothly, then laid over the frame at twice that without smoothing: soft as it is,
    // nothing of the last doubling shows, and an eighth's picture smoothed up over a whole frame costs a CPU canvas half as much again)
    const y0=Math.floor(H2*.105*fnBars()),mw=Math.ceil(W2/2),mh=Math.ceil(H2/2),Mc=FN.M=fnCv(FN.M,mw,mh),mg=Mc.getContext('2d');
    mg.globalCompositeOperation='copy';mg.globalAlpha=1;mg.imageSmoothingEnabled=true;mg.drawImage(Cc,0,0,bw,bh,0,0,mw,mh);
    const sm=x.imageSmoothingEnabled;x.imageSmoothingEnabled=false;x.globalCompositeOperation='screen';x.globalAlpha=1;
    const y0h=Math.floor(y0/2);x.drawImage(Mc,0,y0h,mw,mh-2*y0h,0,y0h*2,mw*2,(mh-2*y0h)*2);x.imageSmoothingEnabled=sm;}
  else fnEdges(x,W2,H2,o.edges,edgeCol);
  // the grain, moving (still where motion is reduced), a pixel of the canvas (not on a phone's small screen, where it would not show
  // and the frame cannot spare it)
  if(q==='full'&&typeof cssW==='number'&&cssW>=640){const pt=grainPat(x),f=(typeof S!=='undefined'&&S._rf)||0,rm=typeof reduceMotion!=='undefined'&&reduceMotion,ox=rm?0:(f*53)%128,oy=rm?0:(f*97)%128,y0=Math.floor(H2*.105*fnBars());
    x.globalCompositeOperation='source-over';x.globalAlpha=.05;x.fillStyle=pt;x.translate(-ox,-oy);x.fillRect(ox,y0+oy,W2,H2-2*y0);}
  x.restore();}
return{TAU,lerp,clamp,ss,rng,C,pp,poly,line,rect,lin,rad,rgba,mix,glow,beam,softCone,softSpill,softSpr,haze,vine,scroll,windowPane,bricks,setts,flags,wetStreak,stars,moon,cloudBank,nightDeck,skyline,hallTower,sprawl,tideflat,oldTown,ferry,above,NEAR,FOOT,fallOff,fallKeep,finish,finishLast:FN.last,S:{}};
})();
// A place's picture read into an image: from the page itself (data:), or from its file beside the live page (pics/, tools/wrap_page.py),
// fetched as the sounds are and handed over as the page's own, so that a canvas it is drawn on can still be read. A file that does not
// come is the image's own error, and its place goes on being painted in code.
EnvLook.picture=(im,u)=>{if(/^data:/.test(u)||typeof fetch!=='function'){im.src=u;return im;}
  fetch(u).then(r=>{if(!r.ok)throw new Error(r.status);return r.blob();}).then(b=>{const o=URL.createObjectURL(b);im.addEventListener('load',()=>setTimeout(()=>URL.revokeObjectURL(o),4000),{once:true});im.src=o;}).catch(()=>{if(im.onerror)im.onerror();});return im;};
// ===== ENV LOOK END =====
