// ===== VEH TRAIN =====
// The family's line's one engine and its open flatcars, in the Noir Gilt look: the painting of the train the 3D films (spike/three/train.js, which has why it
// is as it is, and the same measures). A closed hull of black lacquer and glass cut to the bore; its nose a chisel with a gold edge; the house's ring of light
// an arch round it, its lamp and what drives it; green glass pipes down its flank with their mouths lit; no cab. The flatcars are iron with plate decks in a
// diamond tread and a low rail, on one black sill with a gold line, coupled close with a plate over each coupling, Hallowell's crates lashed down their far side.
// Drawn in its own frame: x forward along T.fa (the locomotive's nose at T.x, the cars trailing behind it), y up from the rail top, set
// into the floor at (T.x, T.gy, T.dep) with the game's projection. The train has width: its near side is drawn at T.dep - hw and its
// roofs and decks run back to T.dep + hw, so the tops show as the floor's do.
const TrainLook=(()=>{
const TAU=Math.PI*2,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${a})`;};
const mix=(a,b,t)=>{const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=s=>Math.round(lerp(A>>s&255,B>>s&255,t));return'#'+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1);};
const PX=()=>typeof PSX==='number'?PSX:.2,PY=()=>typeof PSY==='number'?PSY:.75;
// the sizes, in world units (the game is about 1.23 cm a unit): the engine 236 long and 214 to its cab roof, each flatcar 300 long
// with its deck 41 above the rail top (a platform's height on the line), 16 between them at the couplings, 44 either side of the centre line
const DIM={loco:236,car:300,gap:16,deck:41,hw:44,roof:214,wheel:13,carWheel:12,rail:0,
  axles:[-66,-104,-172,-210],trailer:-204,bogies:[-62,-238],bogieAx:22};
const K={iron:'#121218',iron1:'#1a1a22',iron2:'#24242e',ironHi:'#4a4a5a',ink:'#050508',gold:'#e2b65a',goldL:'#ffe2a3',goldD:'#8a6a2e',goldDD:'#4a3818',
  cyan:'#7ff3e3',cyanL:'#d9fffa',cyanD:'#2a8a80',warm:'#ffcf86',glass:'#0a1218',rust:'#4a2a18'};
function lg(c,x0,y0,x1,y1,st){const g=c.createLinearGradient(x0,y0,x1,y1);for(const [o,col] of st)g.addColorStop(o,col);return g;}
function rg(c,x,y,r0,r1,st){const g=c.createRadialGradient(x,y,r0,x,y,r1);for(const [o,col] of st)g.addColorStop(o,col);return g;}
function P(pts){const p=new Path2D();p.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)p.lineTo(pts[i][0],pts[i][1]);p.closePath();return p;}
function rr(x0,y0,x1,y1,r){const p=new Path2D();if(p.roundRect)p.roundRect(x0,y0,x1-x0,y1-y0,r);else p.rect(x0,y0,x1-x0,y1-y0);return p;}

// ---------- where things are ----------
function span(T){const n=T.cars??2,L=DIM.loco+n*(DIM.car+DIM.gap),fa=T.fa<0?-1:1;return{x0:Math.min(T.x,T.x-fa*L),x1:Math.max(T.x,T.x-fa*L),len:L};}
// the front of car i (0 the first behind the engine) in the train's own x
function carFront(i){return-(DIM.loco+DIM.gap+i*(DIM.car+DIM.gap));}
// a point of the train's frame (lx forward, ly up, dz toward the far side from the centre line) in the world, projected
function trainPt(T,lx,ly,dz){const fa=T.fa<0?-1:1,d=(T.dep||0)+(dz||0);return{x:T.x+fa*lx+d*PX(),y:T.gy-ly-d*PY()};}
// car i's deck: the world x range, the deck's world y and the depths it spans
function deckAt(T,i){const fa=T.fa<0?-1:1,f=carFront(i),hw=T.hw??DIM.hw,a=T.x+fa*(f-6),b=T.x+fa*(f-DIM.car+6);
  return{x0:Math.min(a,b),x1:Math.max(a,b),y:T.gy-DIM.deck,dep:T.dep||0,d0:(T.dep||0)-hw+6,d1:(T.dep||0)+hw-6};}

// ---------- caches: the still body painted once per scale, facing and light, then stamped ----------
const CACHE=new Map();let BYTES=0;const BUDGET=40e6;
function canvas(w,h){if(typeof OffscreenCanvas!=='undefined')return new OffscreenCanvas(w,h);const v=document.createElement('canvas');v.width=w;v.height=h;return v;}
function bucket(k){return clamp(Math.pow(2,Math.ceil(Math.log2(Math.max(k,.01))*2)/2),.5,8);}
function layer(key,sc,x0,x1,y0,y1,fn){let e=CACHE.get(key);if(e){CACHE.delete(key);CACHE.set(key,e);return e;}
  const w=Math.max(1,Math.ceil((x1-x0)*sc)),h=Math.max(1,Math.ceil((y1-y0)*sc)),cv=canvas(w,h),g=cv.getContext('2d');
  g.setTransform(sc,0,0,-sc,-x0*sc,y1*sc);fn(g);e={cv,x0,y1,sc,bytes:w*h*4};CACHE.set(key,e);BYTES+=e.bytes;
  while(BYTES>BUDGET&&CACHE.size>1){const [k0,v]=CACHE.entries().next().value;CACHE.delete(k0);BYTES-=v.bytes;}return e;}
function stamp(c,e){c.save();c.translate(e.x0,e.y1);c.scale(1/e.sc,-1/e.sc);c.drawImage(e.cv,0,0);c.restore();}

// ---------- the engine ----------
// the hull's measures, as train.js has them: half its width, where its roof's arch springs, the nose's edge (how far back it has leaned at a height), how much
// further back its sides are, the recess its pipes lie in, its back (which leans as the nose does)
const HW=43,SPR=168,KEEL=[[212,-74],[180,-57],[140,-39],[100,-24],[64,-12],[40,-3],[22,4],[8,9]],VEE=40,LO=50,HI=134,PIPES=[57,68.5,80,91.5,103,114.5,126];
function keel(y){let i=0;while(i<KEEL.length-2&&KEEL[i+1][0]>y)i++;const g=k=>KEEL[clamp(k,0,KEEL.length-1)],a=g(i-1),b=g(i),q=g(i+1),d=g(i+2),t=clamp((b[0]-y)/(b[0]-q[0]),0,1);return .5*(2*b[1]+(q[1]-a[1])*t+(2*a[1]-5*b[1]+4*q[1]-d[1])*t*t+(3*b[1]-a[1]-3*q[1]+d[1])*t*t*t);}
const noseX=(y,z)=>keel(y)-VEE*Math.abs(z)/HW,backX=y=>-231-12*clamp((y-41)/170,0,1),chine=y=>keel(y)-VEE-4;
// a point of the hull (x forward, y up, z toward us) in the frame of its near side
const shown=(ox,oy)=>{const kx=ox/(2*DIM.hw),ky=oy/(2*DIM.hw);return(x,y,z)=>[x+(DIM.hw-z)*kx,y+(DIM.hw-z)*ky];};
const trace=(c,Q)=>{c.beginPath();Q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));};
// the ring's line, as much of it as is seen from here: up the near side of the nose and over the top, to where the hull turns away from us
function ringLine(pr,o){const Q=[],R=HW+o;for(let i=0;i<=10;i++){const y=lerp(13,SPR,i/10);Q.push(pr(keel(y)-VEE-1,y,R));}for(let i=1;i<=13;i++){const a=i/13*2.2,y=SPR+R*Math.sin(a),z=R*Math.cos(a);Q.push(pr(keel(Math.min(y,211))-VEE*Math.abs(z)/R-1,y,z));}return Q;}
// ox, oy: where the far side lies from the near side; fa says which end shows (its back only when she faces left)
function loco(c,ox,oy,L,fa){const pr=shown(ox,oy),Y=[];for(let y=8;y<SPR;y+=8)Y.push(y);for(let i=0;i<=10;i++)Y.push(SPR+HW*Math.sin(i/10*Math.PI/2));const half=y=>y<=SPR?HW:Math.sqrt(Math.max(0,HW*HW-(y-SPR)*(y-SPR)));
  const fill=(Q,col)=>{trace(c,Q);c.closePath();c.fillStyle=col;c.fill();},line=(Q,col,w)=>{trace(c,Q);c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.stroke();};
  // ---- its back, when that is the end we see: the plate, and Hallowell's own bolted over the family's roundel
  if(fa<0){const Q=[[41,HW],[SPR,HW]];for(let i=1;i<12;i++){const a=i/12*Math.PI;Q.push([SPR+HW*Math.sin(a),HW*Math.cos(a)]);}Q.push([SPR,-HW],[41,-HW]);fill(Q.map(([y,z])=>pr(backX(y),y,z)),'#111118');line(Q.map(([y,z])=>pr(backX(y),y,z)),K.gold,1.6);}
  // ---- over the top of it, the bore's own arch, its far courses first; the ribs over it
  for(let i=13;i>0;i--){const a=i/13*2.2,b=(i-1)/13*2.2,e=q=>{const y=SPR+HW*Math.sin(q),z=HW*Math.cos(q);return[noseX(Math.min(y,211),z)-4,y,z];},A=e(a),B=e(b),m=(a+b)/2,k=clamp(.16+.5*Math.sin(m)*Math.max(0,L.y)+.22*Math.cos(m),0,1),col=mix('#0b0b11','#3a3a47',k);
    trace(c,[pr(...A),pr(...B),pr(backX(B[1]),B[1],B[2]),pr(backX(A[1]),A[1],A[2])]);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=col;c.lineWidth=1.5;c.stroke();}
  for(const x of [-138,-176,-214]){const Q=[];for(let i=0;i<=10;i++){const a=i/10*2.2;Q.push(pr(x,SPR+HW*Math.sin(a),HW*Math.cos(a)));}line(Q,rgba('#5a5a6a',.5),1.5);}
  // ---- its near side: the plate, and the recess the pipes lie in
  const S=[41,71,92,113,140,SPR];fill([...S.map(y=>pr(chine(y),y,HW)),...S.slice().reverse().map(y=>pr(backX(y),y,HW))],lg(c,0,41,0,SPR,[[0,'#0c0c12'],[.7,'#171720'],[1,'#242430']]));
  const R=[LO,71,92,113,HI];fill([...R.map(y=>pr(chine(y)-16,y,HW)),...R.slice().reverse().map(y=>pr(backX(y),y,HW))],'#060609');
  for(const y of PIPES){const x0=chine(y)-15,x1=backX(y),p=pr(0,0,HW-1),yy=y+p[1];c.fillStyle=lg(c,0,yy-5.5,0,yy+5.5,[[0,'#071611'],[.35,'#14392f'],[.68,'#2c6e5b'],[.86,'#4d9480'],[1,'#17443a']]);c.fillRect(x1+p[0],yy-5.4,x0-x1,10.8);
    c.fillStyle=rgba('#a8dccb',.35);c.fillRect(x1+p[0],yy+3,x0-x1,.8);for(const x of [x0-26,x1+14]){c.fillStyle=lg(c,0,yy-6,0,yy+6,[[0,K.goldDD],[.7,K.goldL],[1,K.goldD]]);c.fillRect(x+p[0]-1,yy-6,2.2,12);}c.fillStyle='#050507';c.fillRect(x0-18+p[0],yy-1.4,11,2.8);}
  line(R.map(y=>pr(chine(y)-16,y,HW)),K.gold,1.6);line([pr(chine(HI)-16,HI,HW),pr(backX(HI),HI,HW)],K.goldD,1.5);line([pr(chine(LO)-16,LO,HW),pr(backX(LO),LO,HW)],K.goldD,1.5);line([pr(chine(158),158,HW),pr(backX(158),158,HW)],rgba(K.gold,.5),1.5);line([pr(backX(41),41,HW),pr(backX(SPR),SPR,HW)],rgba(K.gold,.65),1.5);
  // ---- the nose: the near one of its two planes of glass, what lies on it, its gold edge and its foot
  {const N=Y.map(y=>pr(noseX(y,half(y)),y,half(y))),E=Y.map(y=>pr(noseX(y,0),y,0));trace(c,[...N,...E.slice().reverse()]);c.closePath();c.fillStyle=lg(c,0,8,0,212,[[0,'#0d0d14'],[.16,'#262a34'],[.34,'#1a1d28'],[.62,'#10121b'],[1,'#0b0c13']]);c.fill();
    c.save();c.clip();for(const [y0,h] of [[88,30],[128,9],[150,5]]){fill([pr(noseX(y0,HW),y0,HW),pr(noseX(y0+26,0),y0+26,0),pr(noseX(y0+26+h,0),y0+26+h,0),pr(noseX(y0+h,HW),y0+h,HW)],rgba('#5f9a9a',.20));}c.restore();
    for(const y of [44,76,108,140,172])line([pr(noseX(y,half(y)),y,half(y)),pr(noseX(y,0),y,0)],rgba('#8a90a4',.3),1.5);
    line(E.filter((p,i)=>Y[i]<=211),K.gold,2.6);line([pr(noseX(8,HW),8,HW),pr(noseX(8,0),8,0)],K.gold,2.4);fill([pr(noseX(8,HW),8,HW),pr(noseX(8,0),8,0),pr(noseX(8,0)-7,2,0),pr(noseX(8,HW)-7,2,HW)],'#08080c');}
  // the channel the ring lies in, and the ring unlit (its light is laid on live)
  line(ringLine(pr,.4).map(p=>[p[0]-4,p[1]]),K.goldD,2.6);line(ringLine(pr,1.1),'#24484c',3.6);
  // ---- the sill down its side with its gold line, and what it draws the cars by
  {const Q=[14,20,27,34,41.6];fill([[-240,14],...Q.map(y=>[chine(y),y]),[-240,41.6]],lg(c,0,14,0,42,[[0,'#07070a'],[1,'#17171f']]));line([[-240,41.4],[chine(41.4),41.4]],K.gold,1.7);line([[-240,16],[chine(16),16]],rgba(K.gold,.38),1.5);c.fillStyle='#0a0a0e';c.fillRect(-256,22,20,15);}}

// ---------- a flatcar ----------
// in the frame of its near side, its front at x=0 (the car's own nose, toward the engine)
function flatcar(c,ox,oy,L,i,fa,n){const X0=-DIM.car,X1=0,D=DIM.deck,r=rnd(17+i*31);
  const top=(x0,x1,y,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.lineTo(x1+ox,y+oy);c.lineTo(x0+ox,y+oy);c.closePath();c.fill();};
  // the deck: iron plate with a diamond tread, the same as the car the fight rides on in the tunnel: plates 60 long with welded seams
  // and rivets along them, worn bright down the middle, oil and rust on it. It is the ground the fight on the line stands on, and
  // the lamps overhead light it (the style guide's rule 8: the ground behind a fight measures .2 and more): a grey plate, its tread
  // catching the light
  top(X0,X1,D,'#34343e');
  c.save();c.beginPath();c.moveTo(X0,D);c.lineTo(X1,D);c.lineTo(X1+ox,D+oy);c.lineTo(X0+ox,D+oy);c.closePath();c.clip();
  const NR=12;for(let k=0;k<NR;k++){const u=(k+.5)/NR;c.fillStyle=rgba(k%2?'#5a5a68':'#4c4c5a',.9);for(let x=X0+1+(k%2)*2.2;x<X1;x+=4.4)c.fillRect(x+ox*u,D+oy*u-.3,2.2,.6);}
  c.fillStyle=lg(c,0,D,0,D+oy,[[0,rgba('#030305',.26)],[.4,rgba('#030305',.06)],[.6,rgba('#030305',.06)],[1,rgba('#030305',.32)]]);c.beginPath();c.moveTo(X0,D);c.lineTo(X1,D);c.lineTo(X1+ox,D+oy);c.lineTo(X0+ox,D+oy);c.closePath();c.fill();
  c.fillStyle=rgba('#9aa4c0',.12);c.beginPath();c.moveTo(X0+ox*.36,D+oy*.36);c.lineTo(X1+ox*.36,D+oy*.36);c.lineTo(X1+ox*.62,D+oy*.62);c.lineTo(X0+ox*.62,D+oy*.62);c.closePath();c.fill();
  // the seams: across the car every 60, and one down its length; rivets along them
  c.strokeStyle='#07070a';c.lineWidth=1.6;c.beginPath();for(let x=X0+60;x<X1;x+=60){c.moveTo(x,D);c.lineTo(x+ox,D+oy);}c.moveTo(X0+ox*.5,D+oy*.5);c.lineTo(X1+ox*.5,D+oy*.5);c.stroke();
  c.fillStyle=rgba('#6a6a7a',.45);for(let x=X0+60;x<X1;x+=60)for(let u=.08;u<1;u+=.14)c.fillRect(x+ox*u+1.2,D+oy*u,.9,.9);for(let x=X0+4;x<X1;x+=7)c.fillRect(x+ox*.5,D+oy*.5+1.1,.9,.9);
  for(let k=0;k<7;k++){const x=X0+20+r()*(X1-X0-40),u=.15+r()*.7;c.fillStyle=rgba(r()<.6?'#050406':'#2a1408',.3);c.beginPath();c.ellipse(x+ox*u,D+oy*u,8+r()*16,2+r()*3,0,0,TAU);c.fill();}
  c.restore();
  // iron angle round the deck's edges, gilt where it is worn
  c.fillStyle='#0c0c11';c.fillRect(X0,D-3,X1-X0,4);c.fillStyle=rgba(K.gold,.35);c.fillRect(X0,D,X1-X0,.9);
  c.strokeStyle='#0c0c11';c.lineWidth=2.4;c.beginPath();c.moveTo(X0+ox,D+oy);c.lineTo(X1+ox,D+oy);c.stroke();
  // the far rail: stanchions in their pockets, a top rail, a chain slung between the end posts
  const post=(x,far)=>{const bx=x+(far?ox:0),by=D+(far?oy:0);c.fillStyle=far?'#101016':'#0a0a0e';c.fillRect(bx-1.8,by,3.6,22);c.fillStyle=far?rgba(K.goldD,.7):K.goldD;c.fillRect(bx-2.4,by+20,4.8,2.6);};
  for(let x=X0+14;x<=X1-14;x+=(X1-X0-28)/6)post(x,1);
  c.strokeStyle='#14141a';c.lineWidth=2;c.beginPath();c.moveTo(X0+14+ox,D+oy+21);c.lineTo(X1-14+ox,D+oy+21);c.stroke();c.strokeStyle=rgba(K.gold,.4);c.lineWidth=1.01;c.stroke();
  // the plate over the coupling to the car before it, and what is lashed down its far side (EnvProps.cargo, whose picture is y down)
  if(i){c.fillStyle='#1b1b23';c.beginPath();c.moveTo(X1-5,D);c.lineTo(X1+21,D);c.lineTo(X1+21+ox,D+oy);c.lineTo(X1-5+ox,D+oy);c.closePath();c.fill();c.strokeStyle=rgba(K.gold,.55);c.lineWidth=1.5;for(const x of [X1-3,X1+19]){c.beginPath();c.moveTo(x,D);c.lineTo(x+ox,D+oy);c.stroke();}}
  if(fa>0&&typeof EnvProps!=='undefined'&&EnvProps.cargo){c.save();c.scale(1,-1);EnvProps.cargo(c,(car,back)=>-back,(x,y,d)=>({x:x+d*PX(),y:y-d*PY()}),-D,DIM.hw+26,i);c.restore();}
  // the near side: the sole bar, riveted, with the stake pockets
  c.fillStyle=lg(c,0,14,0,D,[[0,'#08080c'],[.7,'#15151c'],[1,'#20202a']]);c.fillRect(X0-(i<n-1?16:0),14,X1-X0+(i<n-1?16:0),D-14);
  c.fillStyle=rgba(K.ironHi,.55);for(let x=X0+6;x<X1;x+=10){c.fillRect(x,D-6,1.2,1.2);c.fillRect(x,25,1.2,1.2);}
  for(let x=X0+14;x<=X1-14;x+=(X1-X0-28)/6){c.fillStyle='#050508';c.fillRect(x-3,D-12,6,10);c.fillStyle=rgba(K.gold,.3);c.fillRect(x-3,D-2.4,6,.8);}
  for(let x=X0+14;x<=X1-14;x+=(X1-X0-28)/3)post(x,0);
  c.strokeStyle='#0c0c11';c.lineWidth=2;c.beginPath();c.moveTo(X0+14,D+21);c.lineTo(X1-14,D+21);c.stroke();c.strokeStyle=rgba(K.gold,.5);c.lineWidth=1.01;c.stroke();
  // the gold line she shares with the engine, and the bogie frames
  c.fillStyle=K.gold;c.fillRect(X0-(i<n-1?16:0),D-.2,X1-X0+(i<n-1?16:0),1.6);c.fillStyle=rgba(K.gold,.45);c.fillRect(X0,15.6,X1-X0,.9);
  for(const bx of DIM.bogies){c.fillStyle='#0b0b10';c.fillRect(bx-34,8,68,7);}
  // the end of the deck that shows, going back across the car
  {const ex=fa>0?X1:X0;c.fillStyle='#0c0c11';c.beginPath();c.moveTo(ex,D-3);c.lineTo(ex,D+1);c.lineTo(ex+ox,D+1+oy);c.lineTo(ex+ox,D-3+oy);c.closePath();c.fill();}
  c.fillStyle=rgba(K.warm,.1+.1*Math.max(0,L.y));c.fillRect(X0,D-.4,X1-X0,.6);}
function rnd(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

// ---------- the wheels (they turn, so they are drawn every frame): plain discs, half hidden by the sill ----------
function wheel(c,x,R,a,blur){c.save();c.beginPath();c.rect(x-R-1,-2,2*R+2,16);c.clip();c.translate(x,R);c.fillStyle='#07070b';c.beginPath();c.arc(0,0,R,0,TAU);c.fill();c.strokeStyle='#4a4e5a';c.lineWidth=2;c.beginPath();c.arc(0,0,R-1.4,0,TAU);c.stroke();c.fillStyle='#1b1b23';c.beginPath();c.arc(0,0,R-3,0,TAU);c.fill();
  if(blur<.8){c.fillStyle=rgba('#050507',1-blur);for(let k=0;k<5;k++){const b=-a+k*TAU/5;c.beginPath();c.arc(Math.cos(b)*(R*.55),Math.sin(b)*(R*.55),1.7,0,TAU);c.fill();}}c.restore();}
function running(c,T,ox,oy,n,wa,blur,part){
  // (part: 'loco' for the engine's, a car's number for its bogies, nothing for all of them)
  const car=i=>{const f=carFront(i);for(const bx of DIM.bogies)for(const s of [-1,1])wheel(c,f+bx+s*DIM.bogieAx,DIM.carWheel,wa*19/DIM.carWheel,blur);};
  if(part!=null&&part!=='loco')return car(part);for(const x of DIM.axles)wheel(c,x,DIM.wheel,wa*19/DIM.wheel,blur);if(part!=='loco')for(let i=0;i<n;i++)car(i);}

// ---------- the lights: the ring and its beam, the pipes' mouths, the shoes that hold it to the rails ----------
function lights(c,T,o,ox,oy){const now=o.now||0,run=clamp(T.run??0,0,1),lk=clamp(T.lamp??0,0,1),pr=shown(ox,oy);c.save();
  for(const y of PIPES){const p=pr(chine(y)-33,y,HW-1);c.fillStyle=rgba('#ffb867',.75+.2*Math.sin(now*5+y)*run);c.fillRect(p[0]+.6,p[1]-.9,9.8,1.8);}
  c.globalCompositeOperation='lighter';if(run>.06&&!T.tilt){c.fillStyle=rgba(K.cyan,.5*run);c.fillRect(-226,6,178,1.6);}
  if(lk>0){const fl=lk*(.94+.06*Math.sin(now*29)*Math.sin(now*7.1)),Q=ringLine(pr,1.1);c.lineJoin=c.lineCap='round';trace(c,Q);for(const [w,a] of [[26,.05],[15,.08],[8,.16]]){c.strokeStyle=rgba(K.cyan,a*fl);c.lineWidth=w;c.stroke();}c.globalCompositeOperation='source-over';c.strokeStyle=rgba('#8ff7ea',.95*fl);c.lineWidth=3.4;c.stroke();c.strokeStyle=rgba('#f2fffd',.9*fl);c.lineWidth=1.5;c.stroke();c.globalCompositeOperation='lighter';
    // the light it throws down the line, and the pool it makes on the rails ahead
    const [x,y]=pr(-14,112,0),E=typeof EnvLook!=='undefined'&&EnvLook.softCone?EnvLook:null;if(E)E.softCone(c,x+2,y,34,130,262,K.cyan,.20*fl,Math.atan2(-30,258)-Math.PI/2,1);
    c.fillStyle=rg(c,x+150,2,0,120,[[0,rgba(K.cyan,.14*fl)],[1,rgba(K.cyan,0)]]);c.save();c.translate(x+150,2);c.scale(1,.18);c.beginPath();c.arc(0,0,120,0,TAU);c.fill();c.restore();}
  c.restore();}

// ---------- the whole train ----------
function draw(c,T,o){o=o||{};const fa=T.fa<0?-1:1,n=T.cars??2,hw=T.hw??DIM.hw,d0=(T.dep||0)-hw,ox=fa*2*hw*PX(),oy=2*hw*PY(),now=o.now??0;
  // the light's direction in the frame (y up), to a quarter of the way round
  let lx=.3,ly=1;if(o.dir){lx=o.dir.x*fa;ly=-o.dir.y;}else if(o.light){const q=trainPt(T,-DIM.loco/2,120,0);lx=(o.light.x-q.x)*fa;ly=-(o.light.y-q.y);}
  const ll=Math.hypot(lx,ly)||1,L={x:lx/ll,y:ly/ll},q8=((Math.round(Math.atan2(L.y,L.x)/(TAU/8))%8)+8)%8,Lq={x:Math.cos(q8*TAU/8),y:Math.sin(q8*TAU/8)};
  const Tr=c.getTransform(),k=Math.hypot(Tr.a,Tr.b),kb=bucket(k);
  const wa=T.wheel||0;let spin=0;if(T._wl!=null&&T._wt!=null&&now>T._wt)spin=Math.abs(wa-T._wl)/(now-T._wt);T._wl=wa;T._wt=now;const blur=clamp((spin-6)/14,0,.85);
  // a train in a pit or a portal is cut off where the platform's edge or the wall hides it: o.clip(c) sets that clip in the world,
  // o.clipY cuts it off below a line on the screen
  c.save();if(o.clip)o.clip(c);else if(o.clipY!=null){c.beginPath();c.rect(-1e5,-1e5,2e5,o.clipY+1e5);c.clip();}
  c.translate(T.x+d0*PX(),T.gy-d0*PY());c.scale(fa,-1);
  // the shadow under it on the track
  c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.moveTo(-span(T).len-6,-1);c.lineTo(8,-1);c.lineTo(8+ox,oy-1);c.lineTo(-span(T).len-6+ox,oy-1);c.closePath();c.fill();
  // the cars, the last first so each nearer the engine overlaps the coupling behind it (a wreck's: off its rails, T.carTilt about its
  // front and dropped T.carDrop; since V105)
  const tipped=!!(T.tilt||T.carTilt||T.carDrop);
  for(let i=n-1;i>=0;i--){const f=carFront(i),e=layer('car'+i+'|'+n+'|'+fa+'|'+hw+'|'+kb+'|'+q8,kb,f-DIM.car-18+Math.min(0,ox),f+24+Math.max(0,ox),-2,DIM.deck+oy+62,g=>{g.translate(f,0);flatcar(g,ox,oy,Lq,i,fa,n);});
    c.save();if(tipped&&i===0){c.translate(f,-(T.carDrop||0));c.rotate(T.carTilt||0);c.translate(-f,0);}stamp(c,e);if(tipped)running(c,T,ox,oy,n,wa,blur,i);c.restore();}
  // the engine: reared up on its trailing wheel (T.tilt) when it has gone through the end of the line
  c.save();if(T.tilt){c.translate(DIM.trailer,0);c.rotate(T.tilt);c.translate(-DIM.trailer,0);}
  stamp(c,layer('loco|'+fa+'|'+hw+'|'+kb+'|'+q8,kb,-DIM.loco-14+Math.min(0,ox),12+Math.max(0,ox),-2,DIM.roof+oy+6,g=>loco(g,ox,oy,Lq,fa)));
  running(c,T,ox,oy,n,wa,blur,tipped?'loco':null);
  lights(c,T,o,ox,oy);
  if(T.tilt)wreckFx(c,T,o,ox,oy);
  c.restore();
  c.restore();}
// a wrecked engine: its glass gone, and steam out of its split hull in wisps that rise and go
function wreckFx(c,T,o,ox,oy){const now=o.now||0,h0=-DIM.loco+84,h1=-14,pr=shown(ox,oy),r=rnd(77);c.save();
  // (the near glass of its nose, cracked out from where it struck, panes of it gone)
  {const at=(y,z)=>pr(noseX(clamp(y,9,205),z),clamp(y,9,205),clamp(z,1,HW-2)),y0=74,z0=12;c.fillStyle='#030306';for(let i=0;i<6;i++){const y=y0-18+62*r(),z=6+26*r(),R=5+7*r();trace(c,[0,1,2,3].map(k=>{const a=k*1.57+1.1*r();return at(y+Math.sin(a)*R*1.3,z+Math.cos(a)*R);}));c.closePath();c.fill();}
    c.strokeStyle=rgba('#a8c0cc',.6);c.lineWidth=1.5;for(let i=0;i<10;i++){let y=y0,z=z0,a=-1.5+i/9*4.2;const l=(34+70*r())/5;c.beginPath();c.moveTo(...at(y,z));for(let k=0;k<5;k++){a+=.7*(r()-.5);y+=Math.sin(a)*l;z=clamp(z+Math.cos(a)*l,1,HW-2);c.lineTo(...at(y,z));}c.stroke();}}
  for(let i=0;i<7;i++){const ph=(now*.45+i/7)%1,x=lerp(h0+30,h1-10,(i*.37)%1)+ox*.5,y=118+oy*.5+ph*90,r=8+ph*26;c.fillStyle=rgba('#c8d0d8',.16*(1-ph)*(ph<.1?ph*10:1));c.beginPath();c.arc(x+Math.sin(now*1.3+i)*6*ph,y,r,0,TAU);c.fill();}
  c.restore();}
return{draw,DIM,span,deckAt,trainPt,carFront};
})();
// ===== VEH TRAIN END =====
