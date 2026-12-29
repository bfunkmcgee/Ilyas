// ===== ENV SHAFT =====
// The family's lift going down from the kitchen to its railway (since V104): the steel car in its shaft, seen from the front with the
// shaft's near wall cut away, as the rooms are seen with their fourth wall gone. The shaft is old brick gone black, the car's guide rails
// up it on iron brackets, the hoist ropes going up from the car's crosshead to the big sheave at the shaft's head, the counterweight in
// its frame on the right, a caged lamp at every landing and the landing's brass plate under it; through the cut the brickwork shows its
// thickness and the clay it was built into, and at every landing the slab of its floor (the kitchen's with its quarry tiles on it). The
// car is the kitchen's own (sk_secretui.js draws it there): brushed steel lit by a strip in its ceiling, its two black glass leaves
// shut on him. The car stands where it is and the shaft goes up past it: S.shaft.y is how far the car has come down from the kitchen
// (world units). What happens in it is S.shaft's too, played by sk_lantern.js and drawn here: the gas that has come down after the car
// (gas), the spark off the arc-blade up through the car's roof (spark), the gas going away up the shaft in a sheet of flame (lit), the
// fireball coming down it after the car (ballH: its front's height over the roof), a pan off the range coming down ahead of it (pan),
// the car's brakes at the foot (brake).
(()=>{const E=EnvLook,{C,pp,poly,line,lin,rad,rgba,mix,glow,rng,lerp,clamp,TAU}=E;
const TX=()=>EnvTex;
// the layout is the game's (SHAFT in sk_lantern.js): the car's middle and the depth he stands at, the landings' spacing and the run
const L0=typeof SHAFT!=='undefined'?SHAFT:{cx:450,dep:68,lands:[0,230,460,1400],run:1400};
// world units: the shaft's side walls (their inner faces) at SX0 and SX1, its back wall at depth SB, the cut brickwork SW thick; the
// car's sides, the depth of its doors and of its back, its height inside, its doorway; its rails' depth and x; the counterweight's
// box; the landings (their depths under the kitchen's: the kitchen's the first, the line's the last) and the run between the first and
// the last; the sheave at the shaft's head, HM over the car's floor at the kitchen; a lamp on the back wall every LAMPS down the run
const SX0=300,SX1=600,SB=152,SW=30,CX0=L0.cx-44,CX1=L0.cx+44,CD0=32,CD1=104,CH=180,DW=66,DH=170,RD=68,RL=[CX0-9,CX1+9],
  CW={x0:530,x1:566,d0:62,d1:94,h:92},LANDS=L0.lands,RUN=L0.run,HM=CH+142,SHR=52,SHX=L0.cx+45,SHD=RD,LAMPS=280,
  NAMES=['G','B1','B2','L'];
const q=pp;
const st=()=>typeof S!=='undefined'&&S.shaft||null;
const Y=()=>{const s=st();return s?s.y:0;};
// a height in the shaft (from the line's landing up) at the world y it is at now, the car standing where it is
const wy=h=>GB-h+RUN-Y();
const ROOF=GB-CH-4;
// (since V114) the effects kit: FxLook's sprites and its soft layer (stamped at a fraction of the screen's resolution, laid on in one
// draw), the Lite setting (half the pieces) and reduced motion (no flicker in the arc)
const KIT=()=>typeof FxLook!=='undefined'&&FxLook.kit||null;
const LITE=()=>typeof FXL!=='undefined'&&!FXL.full();
const CALM=()=>typeof reduceMotion!=='undefined'&&reduceMotion;
// a blue flame, made once: the gas burning clean where the flame front eats into it, before it goes gold
let BLUE=null;
function blueSpr(){if(BLUE)return BLUE;const cv=document.createElement('canvas'),w=32,h=72;cv.width=w;cv.height=h;const c=cv.getContext('2d');
  c.beginPath();c.moveTo(4,h);c.bezierCurveTo(0,h*.55,12,h*.3,16,1);c.bezierCurveTo(20,h*.3,32,h*.55,28,h);c.closePath();
  const g=c.createLinearGradient(0,h,0,0);g.addColorStop(0,'rgba(236,248,255,.95)');g.addColorStop(.3,'rgba(130,196,255,.85)');g.addColorStop(.7,'rgba(70,120,255,.45)');g.addColorStop(1,'rgba(60,90,220,0)');
  c.fillStyle=g;c.fill();return BLUE=cv;}
// a spark's streak by its age (0 new to 1 out): white, gold, then red; batched by colour, one stroke a colour
const SPK=[['#fff6d8',.95],['#ffc861',.8],['#ff6a26',.6]];
function sparkStrokes(c,B){c.lineCap='round';for(let j=0;j<3;j++){const L=B[j];if(!L.length)continue;c.strokeStyle=rgba(SPK[j][0],SPK[j][1]);c.lineWidth=j?1.3:1.7;c.beginPath();
  for(const [a,b] of L){c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);}c.stroke();}}
const spkBin=k=>k<.3?0:k<.65?1:2;
// ---------- the textures ----------
let BR=null,BRC=null,CLAY=null;
function brick(){return BR||(BR=TX().brick(53,{cols:6,rows:10,bw:13,bh:4.6,sc:6,base:'#3a2620',alt:'#28180f',hot:'#462a1e',mortar:'#1e1a17'}));}
function brickCut(){return BRC||(BRC=TX().brick(54,{cols:6,rows:10,bw:13,bh:4.6,sc:6,base:'#4e3428',alt:'#3a251c',hot:'#5a3826',mortar:'#2e2824'}));}
function clay(){return CLAY||(CLAY=TX().plaster(57,256,256,{base:'#3a2c20'}));}
// (a pattern a context keeps, moved each frame: the shaft goes by)
const PATS=new WeakMap();
function pat(c,cv,x,y,u){let m=PATS.get(c);if(!m){m=new Map();PATS.set(c,m);}let p=m.get(cv);if(!p){p=c.createPattern(cv,'repeat');m.set(cv,p);}
  if(p.setTransform)p.setTransform(new DOMMatrix().translate(x,((y%9200)+9200)%9200).scale(u));return p;}
// a landing's brass plate, made once: the floor's name in it
const PLATES={};
function plate(k){if(PLATES[k])return PLATES[k];const cv=document.createElement('canvas'),s=4;cv.width=22*s;cv.height=12*s;const c=cv.getContext('2d');c.scale(s,s);
  c.fillStyle=lin(c,0,0,0,12,[[0,C.goldL],[.5,C.gold],[1,C.goldD]]);c.fillRect(0,0,22,12);c.fillStyle=rgba('#000000',.35);c.fillRect(1,1,20,10);
  c.fillStyle=lin(c,0,1,0,11,[[0,'#d8b468'],[1,'#8a6a2e']]);c.fillRect(1.6,1.6,18.8,8.8);
  EnvSigns.cut(c,NAMES[k]||'',11,8.8,5.8,{hand:'reed'});
  c.fillStyle='#4a3818';for(const x of [2.6,19.4]){c.beginPath();c.arc(x,6,.8,0,TAU);c.fill();}
  return PLATES[k]=cv;}

// ---------- the still layer ----------
// Only the dark under everything: the shaft and the car are drawn as they go by (live), the cut through the wall too.
function paint(c){c.fillStyle='#06050a';c.fillRect(-200,-900,W+520,GB+1400);}

// ---------- the shaft going by ----------
const YT=-900,YB2=GB+520;
// (as a picture, once it is in: env_pics.js. The run of the shaft, its brick, its cut sides and the clay, is one picture RUNH tall that
// goes on into itself, set down as often as the view is high)
const RUNH=440,PRUN=()=>E.pic('shaft');
function backWall(c){{const A=PRUN();if(A){const o=((GB+RUN-Y())%RUNH+RUNH)%RUNH;for(let y=o-RUNH*3;y<GB+400;y+=RUNH)if(y>-900)E.lay(c,A,'run',[-260,y,1420,RUNH+.6]);backMarks(c);return;}}backInk(c);backMarks(c);}
function backInk(c){const ox=SB*PSX,oy=SB*PSY,x0=SX0+ox,x1=SX1+ox,yo=GB+RUN-Y()-oy;
  c.fillStyle=pat(c,brick(),x0,yo,1/6);c.fillRect(x0,YT,x1-x0,YB2-YT);c.fillStyle=rgba('#07050a',.66);c.fillRect(x0,YT,x1-x0,YB2-YT);
  // soot run down it in streaks from each landing, and the damp
  const r=rng(31);for(let i=0;i<14;i++){const x=x0+r()*(x1-x0),k=Math.floor(r()*LANDS.length),y=wy(RUN-LANDS[k])-oy+6,L=40+r()*120;if(y>YB2||y+L<YT)continue;
    c.fillStyle=lin(c,0,y,0,y+L,[[0,rgba('#000000',.35)],[1,rgba('#000000',0)]]);c.fillRect(x,y,2+r()*5,L);}
  }
function backMarks(c){const ox=SB*PSX,oy=SB*PSY,x0=SX0+ox,x1=SX1+ox;
  // at each landing: the steel sill beam its doors close on (the doors are in the near wall, cut away), and its brass plate
  for(let k=0;k<LANDS.length;k++){const yb=wy(RUN-LANDS[k])-oy;if(yb<YT-200||yb>YB2+20)continue;
    c.fillStyle='#14151a';c.fillRect(x0,yb-5,x1-x0,9);c.fillStyle=rgba(C.rim,.22);c.fillRect(x0,yb-5,x1-x0,1);c.fillStyle=rgba('#000000',.5);c.fillRect(x0,yb+4,x1-x0,1.4);
    for(let x=x0+12;x<x1;x+=24){c.fillStyle='#2a2c32';c.beginPath();c.arc(x,yb-.5,1,0,TAU);c.fill();}
    c.drawImage(plate(k),x0+40-11,yb-60,22,12);}}
function lampK(k){const t=typeof S!=='undefined'?S.t:0;return k===2?Math.max(.15,Math.pow(Math.max(0,Math.sin(t*11.3)*Math.sin(t*3.7+1)),.4)):.9+.1*Math.sin(t*2.1+k);}
function leftWall(c){if(PRUN())return;c.save();c.transform(PSX,-PSY,0,1,SX0,0);const h=YB2-YT+SB*PSY;
  c.fillStyle=pat(c,brick(),0,GB+RUN-Y(),1/6);c.fillRect(0,YT,SB,h);
  c.fillStyle=lin(c,0,0,SB,0,[[0,rgba('#05040a',.58)],[1,rgba('#05040a',.8)]]);c.fillRect(0,YT,SB,h);c.restore();}
// the cut through the near wall: the clay outside, the brickwork's thickness, each landing's slab (the shaft's near wall itself away)
function section(c){const yo=GB+RUN-Y(),X0=-260,X1=W+300,a0=SX0-SW,b1=SX1+SW;
  if(!PRUN()){c.fillStyle=pat(c,clay(),0,yo,.42);c.fillRect(X0,YT,a0-X0,YB2-YT);c.fillRect(b1,YT,X1-b1,YB2-YT);
  c.fillStyle=rgba('#0a070a',.5);c.fillRect(X0,YT,a0-X0,YB2-YT);c.fillRect(b1,YT,X1-b1,YB2-YT);
  // stones in the clay
  const r=rng(77);for(let i=0;i<46;i++){const left=i%2===0,x=left?X0+r()*(a0-X0-8):b1+8+r()*(X1-b1-8),h=r()*(RUN+HM+260)-60,y=wy(h);if(y<YT||y>YB2)continue;
    const rr=2.5+r()*6;c.fillStyle=mix('#3a342e','#5a5046',r());c.beginPath();c.ellipse(x,y,rr,rr*(.55+r()*.3),r()*3,0,TAU);c.fill();c.fillStyle=rgba('#000000',.3);c.beginPath();c.ellipse(x+rr*.2,y+rr*.25,rr*.8,rr*.4,0,0,TAU);c.fill();}
  // the brickwork, cut through: the courses in its face
  c.fillStyle=pat(c,brickCut(),0,yo,1/6);c.fillRect(a0,YT,SW,YB2-YT);c.fillRect(SX1,YT,SW,YB2-YT);
  c.fillStyle=rgba('#07050a',.36);c.fillRect(a0,YT,SW,YB2-YT);c.fillRect(SX1,YT,SW,YB2-YT);
  c.fillStyle=rgba(C.rim,.2);c.fillRect(SX0-1,YT,1,YB2-YT);c.fillRect(SX1,YT,1,YB2-YT);c.fillStyle=rgba('#000000',.45);c.fillRect(a0,YT,1.5,YB2-YT);c.fillRect(b1-1.5,YT,1.5,YB2-YT);}
  // the floors, cut through at every landing, either side; the kitchen's with its tiles on it
  for(let k=0;k<LANDS.length;k++){const y=wy(RUN-LANDS[k]);if(y<YT-30||y>YB2+30)continue;for(const [x0,x1] of [[X0,SX0],[SX1,X1]])slab(c,x0,x1,y,k);}
  // the head of the shaft: the machine room's floor over the sheave
  {const y=wy(RUN+HM+SHR+40);if(y>YT){c.fillStyle='#0a0809';c.fillRect(X0,YT,X1-X0,y-22-YT);}if(y>YT-30&&y<YB2){c.fillStyle='#2a2826';c.fillRect(X0,y-22,X1-X0,22);c.fillStyle=rgba('#000000',.45);c.fillRect(X0,y-2,X1-X0,2);c.fillStyle=rgba(C.rim,.16);c.fillRect(X0,y-22,X1-X0,1);}}}
function slab(c,x0,x1,y,k){const A=PRUN();if(A&&A.im.slab){c.save();c.beginPath();c.rect(x0,y-6,x1-x0,30);c.clip();E.lay(c,A,'slab',[-260,y-6,1420,28]);c.restore();return;}
  c.fillStyle='#2e2b28';c.fillRect(x0,y,x1-x0,16);c.fillStyle=lin(c,0,y,0,y+16,[[0,rgba('#9a9284',.26)],[.25,rgba('#000000',0)],[1,rgba('#000000',.5)]]);c.fillRect(x0,y,x1-x0,16);
  if(k===0){c.fillStyle='#5e2e1c';c.fillRect(x0,y-3,x1-x0,3);c.fillStyle=rgba('#ffcf9a',.22);c.fillRect(x0,y-3,x1-x0,.8);for(let x=x0+((x0*7)%20+20)%20;x<x1;x+=20){c.fillStyle=rgba('#000000',.4);c.fillRect(x,y-3,.8,3);}}
  else{c.fillStyle=rgba(C.rim,.2);c.fillRect(x0,y,x1-x0,1);}}
// the hoist at the shaft's head: the sheave on its beams, the ropes over it
function machine(c){const y=wy(RUN+HM);if(y<YT-120||y>YB2)return;const o=q(SHX,y,SHD),R=SHR;
  // the beams it sits on, across the shaft
  {const a=q(SX0,y-R-14,SHD-20),b=q(SX1,y-R-14,SHD-20);c.fillStyle='#121318';c.fillRect(a.x,a.y-10,b.x-a.x,12);c.fillStyle=rgba(C.rim,.2);c.fillRect(a.x,a.y-10,b.x-a.x,1);}
  c.fillStyle='#16171c';c.beginPath();c.arc(o.x,o.y,R,0,TAU);c.fill();c.strokeStyle='#2a2c34';c.lineWidth=5;c.beginPath();c.arc(o.x,o.y,R-3,0,TAU);c.stroke();
  c.strokeStyle=rgba(C.rim,.3);c.lineWidth=1;c.beginPath();c.arc(o.x,o.y,R-.5,Math.PI*1.1,Math.PI*1.7);c.stroke();
  // its spokes turning as the ropes run over it
  const a0=Y()/R;c.strokeStyle='#24262c';c.lineWidth=3;c.beginPath();for(let i=0;i<6;i++){const a=a0+i*TAU/6;c.moveTo(o.x,o.y);c.lineTo(o.x+Math.cos(a)*(R-6),o.y+Math.sin(a)*(R-6));}c.stroke();
  c.fillStyle=C.goldD;c.beginPath();c.arc(o.x,o.y,6,0,TAU);c.fill();c.fillStyle=C.goldL;c.beginPath();c.arc(o.x-1.5,o.y-1.5,1.6,0,TAU);c.fill();}
// the car's rails on their brackets back to the wall, and the counterweight's
function rails(c){for(const x of RL){const p0=q(x,0,RD);c.fillStyle='#1c1e24';c.fillRect(p0.x-1.6,YT,3.2,YB2-YT);c.fillStyle=rgba('#c8d4e0',.22);c.fillRect(p0.x-1.6,YT,1,YB2-YT);
    const per=115,h0=Math.floor((RUN-Y()-GB-560)/per);for(let k=h0;k<h0+20;k++){const y=wy(k*per);if(y<YT-20||y>YB2)continue;const a=q(x,y,RD),b=q(x,y,SB);c.strokeStyle='#121318';c.lineWidth=2.6;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
      c.fillStyle='#2a2c32';c.fillRect(a.x-2.4,a.y-2,4.8,4);}}
  for(const x of [CW.x0-4,CW.x1+4]){const p0=q(x,0,(CW.d0+CW.d1)/2);c.fillStyle='#17191e';c.fillRect(p0.x-1.2,YT,2.4,YB2-YT);c.fillStyle=rgba('#c8d4e0',.14);c.fillRect(p0.x-1.2,YT,.8,YB2-YT);}}
// the counterweight going up as the car comes down (it passes the car half way)
function cwY(){return GB+RUN-2*Y();}
function counterweight(c){const yb=cwY(),yt=yb-CW.h;if(yt>YB2||yb<YT)return;const {x0,x1,d0,d1}=CW;
  const F=[q(x0,yb,d0),q(x1,yb,d0),q(x1,yt,d0),q(x0,yt,d0)],R=[q(x1,yb,d0),q(x1,yb,d1),q(x1,yt,d1),q(x1,yt,d0)],T=[q(x0,yt,d0),q(x1,yt,d0),q(x1,yt,d1),q(x0,yt,d1)];
  poly(c,R,'#0e0f13');poly(c,T,'#24262c');poly(c,F,'#18191e');
  // the iron weights stacked in its frame
  for(let i=1;i<9;i++){const y=yb-i*CW.h/9,a=q(x0+3,y,d0),b=q(x1-3,y,d0);c.fillStyle=rgba('#000000',.55);c.fillRect(a.x,a.y-1,b.x-a.x,1.6);c.fillStyle=rgba(C.rim,.12);c.fillRect(a.x,a.y+.6,b.x-a.x,.8);}
  c.fillStyle='#2e3038';for(const x of [x0+1,x1-4]){const a=q(x,yb,d0),b=q(x,yt,d0);c.fillRect(a.x,b.y,3,a.y-b.y);}
  // its ropes up to the sheave
  ropesUp(c,[x0+10,x0+16,x1-16,x1-10],yt,(d0+d1)/2);}
// ropes going straight up from y at depth d (to the sheave's side at x st, or out of the picture)
function ropesUp(c,xs,y,d){const top=Math.max(YT,wy(RUN+HM));if(top>=y)return;c.strokeStyle='#1e2026';c.lineWidth=1.6;c.beginPath();
  for(const x of xs){const a=q(x,y,d),b=q(x,top,d);c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);}c.stroke();
  c.strokeStyle=rgba('#c8d4e0',.16);c.lineWidth=1;c.beginPath();for(const x of xs){const a=q(x,y,d),b=q(x,top,d);c.moveTo(a.x-.5,a.y);c.lineTo(b.x-.5,b.y);}c.stroke();}
// the lamps at the landings
function lampAt(j){const oy=SB*PSY,x0=SX0+SB*PSX;return{x:j%2?x0+222:x0+40,y:wy(RUN-112-j*LAMPS)-oy};}
function lamps(c,t){for(let j=0;j*LAMPS<=RUN;j++){const L=lampAt(j),lx=L.x,ly=L.y;if(ly<YT-60||ly>YB2)continue;const f=lampK(j);
    c.save();c.globalCompositeOperation='lighter';c.fillStyle=rad(c,lx,ly+6,2,96,[[0,rgba('#ffc27a',.2*f)],[.5,rgba('#ffa860',.06*f)],[1,rgba('#ffa860',0)]]);c.fillRect(lx-96,ly-90,192,192);c.restore();
    c.fillStyle='#0c0b0e';c.fillRect(lx-4,ly-9,8,4);c.fillStyle=rgba(f>.5?'#ffe6b0':'#6a5a40',.95);c.beginPath();c.ellipse(lx,ly,3.2,4.4,0,0,TAU);c.fill();
    c.strokeStyle='#121014';c.lineWidth=1.5;c.beginPath();c.moveTo(lx-4.6,ly-5);c.lineTo(lx-4.6,ly+5);c.moveTo(lx+4.6,ly-5);c.lineTo(lx+4.6,ly+5);c.moveTo(lx,ly-5);c.lineTo(lx,ly+6);c.moveTo(lx-4.6,ly+5);c.lineTo(lx+4.6,ly+5);c.stroke();
    glow(c,lx,ly,26,'#ffd08a',.55*f);}}

// ---------- the car ----------
// (behind him: its roof and crosshead over him, its right side, and inside it the back wall and the left side lit by the ceiling's
// strip, and the floor; in front of him, by depth: its face, the doors shut on him, the apron under them)
function carLight(){const s=st(),t=typeof S!=='undefined'?S.t:0;let k=1;
  if(s&&s.ballH!=null&&s.ballH<160){const n=clamp(1-s.ballH/160,0,1),f=Math.sin(t*37)*Math.sin(t*13.1+.4)*Math.sin(t*5.3+1.2);k=1-n*.5*clamp(f*2+.4,0,1);}
  if(s&&s.lit!=null){const u=t-s.lit;if(u>0&&u<.5)k*=.7+.3*Math.abs(Math.sin(u*60));}
  return k;}
function carBody(c,t){const yb=GB,yt=GB-CH,k=carLight(),cx=(CX0+CX1)/2;
  // the travelling cable looping down from under it into the dark
  {const a=q(CX0+12,yb+14,RD+10),b=q(CX0+30,yb+14,RD+10);c.strokeStyle='#0c0c10';c.lineWidth=3;c.beginPath();c.moveTo(a.x,a.y);c.bezierCurveTo(a.x-6,a.y+160,b.x+30,b.y+170,b.x+60,YB2+40);c.stroke();}
  // inside: the back wall, brushed steel, the rail; the left side; the floor
  {const a=q(CX0,yb,CD1),b=q(CX1,yb,CD1),e=q(CX1,yt,CD1),f=q(CX0,yt,CD1);
    c.fillStyle=lin(c,0,f.y,0,a.y,[[0,'#c4d8e8'],[.5,'#9ab3c6'],[1,'#7a92a6']]);c.fillRect(f.x,f.y,b.x-f.x,a.y-f.y);
    c.fillStyle=rgba('#ffffff',.08);for(let x=f.x+1.5;x<b.x;x+=2.5)c.fillRect(x,f.y,.6,a.y-f.y);
    c.fillStyle=rgba('#28384a',.5);c.fillRect((f.x+b.x)/2-.6,f.y,1.2,a.y-f.y);
    const ry=a.y-CH*.36;c.fillStyle=rgba('#28374a',.55);c.fillRect(f.x,ry+1.6,b.x-f.x,2.2);c.fillStyle='#dbe4ec';c.fillRect(f.x,ry-.6,b.x-f.x,2.2);
    // the strip's light on the top of the wall
    c.fillStyle=lin(c,0,f.y,0,f.y+40,[[0,rgba('#ffffff',.5)],[1,rgba('#ffffff',0)]]);c.fillRect(f.x,f.y,b.x-f.x,40);}
  {const P=[q(CX0,yb,CD0),q(CX0,yb,CD1),q(CX0,yt,CD1),q(CX0,yt,CD0)];poly(c,P,'#4b6073');c.fillStyle=lin(c,P[0].x,0,P[1].x,0,[[0,rgba('#ffffff',.06)],[1,rgba('#000000',.18)]]);poly(c,P);c.fill();}
  // (the floor's plate a lit steel, the strip's light lying on it: his boots and legs read against it, since V104's review)
  {const P=[q(CX0,yb,CD0),q(CX1,yb,CD0),q(CX1,yb,CD1),q(CX0,yb,CD1)];poly(c,P,'#3a4757');c.fillStyle=rgba('#bee2ff',.2);const m=q(cx,yb,(CD0+CD1)/2);c.beginPath();c.ellipse(m.x,m.y,40,12,0,0,TAU);c.fill();}
  if(PRUN())E.stamp('shaft','car',[{x:0,y:0}]);
  // the light going: the car darkened by however much of its strip is out
  if(k<1){const P=[q(CX0,yb+2,CD0),q(CX1,yb+2,CD0),q(CX1,yb,CD1),q(CX1,yt,CD1),q(CX0,yt,CD1),q(CX0,yt,CD0)];c.fillStyle=rgba('#05070a',(1-k)*.8);poly(c,P);c.fill();}
  // the right side, outside: steel panels (in front of the inside's back wall where they meet on the screen)
  {const P=[q(CX1,yb+12,CD0),q(CX1,yb+12,CD1),q(CX1,ROOF,CD1),q(CX1,ROOF,CD0)];poly(c,P,'#2c3640');
    c.fillStyle=lin(c,P[0].x,0,P[1].x,0,[[0,rgba('#000000',.1)],[1,rgba('#000000',.45)]]);poly(c,P);c.fill();
    c.strokeStyle=rgba('#000000',.5);c.lineWidth=1.5;c.beginPath();for(const d of [56,80]){const a=q(CX1,yb+12,d),b=q(CX1,ROOF,d);c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);}c.stroke();}
  // the guide shoes under the car, on the rails (the roof and what is on it are over him: carTop, in the car's front)
  for(const x of RL){const p=q(x,GB+4,RD);c.fillStyle='#262830';c.fillRect(p.x-4,p.y-6,8,12);}}
// the roof, seen from over it: its steel plate with the vent in the middle (the slots), the crosshead across it and the rope hitch, the
// guide shoes on the rails at its corners, the hoist ropes up from the hitch. It is in front of him (whoever stands in the car is
// under it), so the car's front draws it first.
function carTop(c){const k=carLight(),cx=(CX0+CX1)/2;
  {const P=[q(CX0-2,ROOF,CD0),q(CX1+2,ROOF,CD0),q(CX1+2,ROOF,CD1),q(CX0-2,ROOF,CD1)];poly(c,P,'#1e232a');c.fillStyle=lin(c,0,P[2].y,0,P[0].y,[[0,rgba('#000000',.35)],[1,rgba('#ffffff',.04)]]);poly(c,P);c.fill();
    line(c,[P[0],P[1]],rgba(C.rim,.3),1);
    const V=[q(cx-14,ROOF,46),q(cx+14,ROOF,46),q(cx+14,ROOF,90),q(cx-14,ROOF,90)];poly(c,V,'#0a0c10');c.strokeStyle='#3a4250';c.lineWidth=1.5;c.beginPath();
    for(let i=1;i<6;i++){const d=lerp(46,90,i/6),a=q(cx-13,ROOF,d),b=q(cx+13,ROOF,d);c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);}c.stroke();
    // (the strip's light coming up through the vent)
    glow(c,(V[0].x+V[2].x)/2,(V[0].y+V[2].y)/2,22,'#cfe8ff',.25*k,.4);}
  {const a=q(CX0-10,ROOF,RD),b=q(CX1+10,ROOF,RD);c.fillStyle='#14161b';c.fillRect(a.x,a.y-14,b.x-a.x,14);c.fillStyle=rgba(C.rim,.22);c.fillRect(a.x,a.y-14,b.x-a.x,1);c.fillStyle=rgba('#000000',.5);c.fillRect(a.x,a.y-7,b.x-a.x,1.2);
    const h=q(cx,ROOF-14,RD);c.fillStyle='#22242a';c.fillRect(h.x-12,h.y-8,24,8);c.fillStyle=C.goldD;c.fillRect(h.x-12,h.y-8,24,1);
    for(const x of RL){const p=q(x,ROOF-6,RD);c.fillStyle='#262830';c.fillRect(p.x-4,p.y-10,8,14);c.fillStyle=rgba(C.rim,.25);c.fillRect(p.x-4,p.y-10,8,.9);}}
  ropesUp(c,[cx-9,cx-3,cx+3,cx+9],ROOF-22,RD);}
// the car's face, in front of him: the frame and its header with the floor's chevron, the doors shut on him (black glass, so he shows
// through them), the sill and the apron under it
function carFront(c){const yb=GB,y0=yb-CH-4,dx0=(CX0+CX1)/2-DW/2,dx1=dx0+DW,dy=yb-DH,s=st(),t=typeof S!=='undefined'?S.t:0,F=(x,y)=>q(x,y,CD0);
  carTop(c);
  const a=F(CX0,y0),b=F(CX1,yb+34);
  // the steel round the doorway
  const g=c.createLinearGradient(a.x,0,b.x,0);g.addColorStop(0,'#aeb9c2');g.addColorStop(.12,'#6b7681');g.addColorStop(.5,'#919da7');g.addColorStop(.88,'#6b7681');g.addColorStop(1,'#a6b1bb');
  c.fillStyle=g;c.beginPath();c.rect(a.x,a.y,b.x-a.x,F(0,yb).y-a.y);const d0=F(dx0,dy),d1=F(dx1,yb);c.rect(d1.x,d0.y,d0.x-d1.x,d1.y-d0.y);c.fill('evenodd');
  c.fillStyle=rgba('#ffffff',.07);for(let x=a.x+2;x<b.x;x+=3)if(x<d0.x||x>d1.x)c.fillRect(x,a.y,.7,F(0,yb).y-a.y);else c.fillRect(x,a.y,.7,d0.y-a.y);
  c.fillStyle=rgba('#000000',.35);c.fillRect(a.x,a.y,1.2,F(0,yb).y-a.y);c.fillRect(b.x-1.2,a.y,1.2,F(0,yb).y-a.y);c.fillStyle=rgba('#ffffff',.3);c.fillRect(a.x,a.y,b.x-a.x,1);
  if(PRUN())E.stamp('shaft','front',[{x:0,y:0}]);
  // the header's display: the chevron, lit the way the car goes
  {const hx=(a.x+b.x)/2,hy=a.y+2;c.fillStyle='#070b10';c.fillRect(hx-15,hy,30,8);c.fillStyle='rgba(150,216,255,.95)';c.beginPath();c.moveTo(hx,hy+6.6);c.lineTo(hx-3.4,hy+1.4);c.lineTo(hx+3.4,hy+1.4);c.closePath();c.fill();
    c.fillRect(hx-11,hy+3.4,4,1.2);c.fillRect(hx+7,hy+3.4,4,1.2);}
  // the doors: two leaves of black glass meeting in the middle; through them, him
  for(const sd of [-1,1]){const xa=sd<0?d0.x:(d0.x+d1.x)/2,xb=sd<0?(d0.x+d1.x)/2:d1.x;
    c.fillStyle=lin(c,0,d0.y,0,d1.y,[[0,'rgba(11,18,27,.3)'],[1,'rgba(4,7,11,.42)']]);c.fillRect(xa,d0.y,xb-xa,d1.y-d0.y);
    const sg=c.createLinearGradient(xa,d0.y,xb,d0.y+(d1.y-d0.y)*.7);sg.addColorStop(0,'rgba(150,190,235,0)');sg.addColorStop(.42,'rgba(150,190,235,.13)');sg.addColorStop(.56,'rgba(150,190,235,0)');c.fillStyle=sg;c.fillRect(xa,d0.y,xb-xa,d1.y-d0.y);
    const ex=sd<0?xb-2.4:xa;c.fillStyle='#a3aeb8';c.fillRect(ex,d0.y,2.4,d1.y-d0.y);c.fillStyle=rgba('#ffffff',.35);c.fillRect(ex+(sd<0?0:1.8),d0.y,.6,d1.y-d0.y);}
  // the fire's light in the glass, when it comes
  const fk=fireNear();if(fk>0){c.save();c.globalCompositeOperation='lighter';c.fillStyle=lin(c,0,d0.y,0,d1.y,[[0,rgba('#ff9a40',.35*fk)],[1,rgba('#ff6a20',.08*fk)]]);c.fillRect(d0.x,d0.y,d1.x-d0.x,d1.y-d0.y);c.restore();}
  // the sill, and the apron down under it
  {const p=F(dx0-4,yb),r=F(dx1+4,yb);c.fillStyle='#c8d2da';c.fillRect(p.x,p.y-1,r.x-p.x,2.4);c.fillStyle=rgba('#000000',.5);c.fillRect(p.x,p.y+1.4,r.x-p.x,1);}
  {const p=F(CX0+2,yb+2),r=F(CX1-2,yb+34);c.fillStyle=lin(c,0,p.y,0,r.y,[[0,'#3a4450'],[1,'#141820']]);c.fillRect(p.x,p.y,r.x-p.x,r.y-p.y);c.fillStyle=rgba('#000000',.4);for(let y=p.y+6;y<r.y;y+=7)c.fillRect(p.x,y,r.x-p.x,1);}
  void s;void t;}
// how near the fire is to the car, 0 to 1 (the fireball's front coming down on the roof; the sheet going up in its first moment)
function fireNear(){const s=st(),t=typeof S!=='undefined'?S.t:0;if(!s)return 0;let k=0;
  if(s.ballH!=null)k=Math.max(k,clamp(1-s.ballH/260,0,1));
  if(s.lit!=null){const u=t-s.lit;if(u>=0&&u<1.4)k=Math.max(k,(u<.06?u/.06:Math.exp(-(u-.06)*2.6))*.8);}
  return k;}
// the gas over the car before it catches: a faint sickly tint, pale wisps of it rolling slowly in the shaft over the car (heavier low
// down, where it has pooled on the roof), and the air shivering in it (since V114: the wisps; before, the shivering lines alone)
function gas(c,t){const s=st();if(!s||!(s.gas>0))return;const a=s.gas,x0=SX0+4,x1=SX1+SB*PSX-4,top=ROOF-CD1*PSY-340,bot=ROOF-CD0*PSY+4,K=KIT();
  c.save();c.fillStyle=lin(c,0,top,0,bot,[[0,rgba('#c8d8a0',0)],[.6,rgba('#c8d8a0',.05*a)],[1,rgba('#c8d8a0',.085*a)]]);c.fillRect(x0,top,x1-x0,bot-top);
  if(K){const R=rng(611),ops=[],n=LITE()?8:14;for(let i=0;i<n;i++){const sp=.05+R()*.06,ph=R(),u=(t*sp+ph)%1,cx=lerp(x0+30,x1-30,R()),hy=Math.pow(R(),.55),
      x=cx+Math.sin(t*.45+i*1.9)*26+(u-.5)*(R()-.5)*60,y=lerp(top+60,bot-14,hy)+Math.sin(t*.7+i)*10-u*34,r=(36+R()*44)*(.8+.4*u)*(.7+.5*hy),al=a*(.06+.06*R())*Math.sin(u*Math.PI)*(.6+.6*hy);
    ops.push({s:K.puffSpr(i%4,'#eef2d6','#97a37a',1),x,y,r,a:al,rot:i});}K.soft(c,'gas',ops,4);}
  c.lineWidth=1.2;for(let i=0;i<6;i++){const ph=((t*.22+i/6)%1),y=lerp(top,bot,ph),al=.09*a*Math.sin(ph*Math.PI);c.strokeStyle=rgba('#eef6d8',al);c.beginPath();
    for(let x=x0;x<=x1;x+=10){const yy=y+Math.sin(x*.045+t*2.2+i*1.7)*4+Math.sin(x*.11-t*3.1+i)*1.6;x===x0?c.moveTo(x,yy):c.lineTo(x,yy);}c.stroke();}
  c.restore();}

// ---------- over everything ----------
// the spark, the flame going up, the fireball coming down and its light, the pan, the brakes
function fore(c){c=c||ctx;const s=st();if(!s)return;const t=S.t,K=KIT(),lt=LITE(),x0=SX0,x1=SX1+SB*PSX,base=ROOF-CD0*PSY;c.save();
  // (the fire's own room: the shaft over the car, and on down either side of it, past the roof; the car's face and its side stand in
  // front of it. Cut off at the roof right across the shaft it ended in a ruled line)
  const DOWN=170,carL=CX0+CD0*PSX-1,carR=CX1+CD1*PSX+1,
    clip=()=>{c.beginPath();c.rect(x0,YT,x1-x0,base+DOWN-YT);c.rect(carL,base,carR-carL,DOWN);c.clip('evenodd');};
  // the spark: an arc off the blade's tip up into the steel of the roof, forking as it goes (a new path every sixtieth of a second, held
  // still with reduced motion), the spot it struck gone white and then red, and the sparks: some up through the vent into the gas, the
  // rest skittering over the roof's plate, bouncing, and off its edges (since V114: the forks, the spot, the bounce; before, one arc and
  // sixteen streaks)
  if(s.spark!=null){const u=t-s.spark,F0=S.F[0],v=q(L0.cx,ROOF+2,(CD0+CD1)/2);
    if(u>=0&&u<.22&&F0&&F0.p){const p=F0.p[TIP],a={x:p.x+F0.dep*PSX,y:p.y-F0.dep*PSY},R=rng(CALM()?5:((u*60)|0)+5),f=u<.05?1:1-(u-.05)/.17,P=[a];
      for(let i=1;i<8;i++){const k=i/8;P.push({x:lerp(a.x,v.x,k)+(R()-.5)*13,y:lerp(a.y,v.y,k)+(R()-.5)*7});}P.push(v);
      const forks=[];for(let j=0;j<3;j++){const o=P[2+Math.floor(R()*5)],L=[o];let x=o.x,y=o.y;const dx=(R()-.5)*34,dy=-(4+R()*16);for(let k=1;k<4;k++){x+=dx/3+(R()-.5)*7;y+=dy/3+(R()-.5)*5;L.push({x,y});}forks.push(L);}
      const path=L=>{c.beginPath();c.moveTo(L[0].x,L[0].y);for(let i=1;i<L.length;i++)c.lineTo(L[i].x,L[i].y);};
      c.save();c.globalCompositeOperation='lighter';c.lineJoin='round';c.lineCap='round';
      for(const [w,col,al] of [[7,'#5ab8ff',.24],[3,'#bfe8ff',.6],[1.2,'#ffffff',1]]){c.strokeStyle=rgba(col,al*f);c.lineWidth=w;path(P);c.stroke();c.lineWidth=w*.55;for(const L of forks){path(L);c.stroke();}}
      if(K){const fl=CALM()?.45:1;K.stamp(c,K.glowSpr('#bfefff'),a.x,a.y,30,.9*f*fl);K.stamp(c,K.glowSpr('#ffffff'),v.x,v.y,40,f*fl);K.stamp(c,K.glowSpr('#7ac8ff'),v.x,v.y-6,100,.5*f*fl);}
      c.restore();}
    if(u>=0&&u<2.6&&K){const k=u<.1?1:Math.exp(-(u-.1)*1.4);c.save();c.globalCompositeOperation='lighter';K.stamp(c,K.glowSpr(u<.35?'#fff2d0':'#ff7a2a'),v.x,v.y,9+7*k,.95*k);
      K.stamp(c,K.glowSpr('#ff9a3a'),v.x,v.y,26,.35*k);c.restore();}
    if(u>=0&&u<1.5){const R=rng(41),N=lt?24:46,gy=v.y,B=[[],[],[]],heads=[];
      for(let i=0;i<N;i++){const up=R()<.55,t0=R()*.2,L=(up?.45:.6)+R()*.6,vx=(R()-.5)*(up?130:330),vy=up?-(220+R()*420):-(50+R()*170),ox=(R()-.5)*(up?22:10),w=u-t0;if(w<0||w>L)continue;
        const pos=tt=>{if(up){const e=(1-Math.exp(-1.6*tt))/1.6;return{x:v.x+ox+vx*e,y:v.y+vy*e+240*tt*tt};}
          const x=v.x+ox+vx*tt,th=-vy/450;if(tt<th||Math.abs(vx*th+ox)>52)return{x,y:v.y+vy*tt+450*tt*tt};
          const w2=tt-th,vy2=vy*.35;return{x:v.x+ox+vx*th+vx*.5*w2,y:Math.min(gy,gy+vy2*w2+450*w2*w2)};};
        const k=w/L,b=pos(w),a=pos(Math.max(0,w-.03));B[spkBin(k)].push([a,b]);if(k<.3)heads.push(b);}
      c.save();c.globalCompositeOperation='lighter';sparkStrokes(c,B);c.fillStyle=rgba('#ffffff',.95);for(const h of heads)c.fillRect(h.x-.9,h.y-.9,1.8,1.8);c.restore();}}
  // the gas catching (since V114: the flash and a ring of blue flame off the vent, the front a rolling band of flame, blue where it eats
  // into the gas and gold behind, tongues left on the walls, the pool on the roof burning and guttering out, soot and embers coming down
  // after it; before, a gradient and a bright line)
  if(s.lit!=null){const u=t-s.lit;if(u>=0&&u<3.2){const front=base-1300*Math.pow(u,1.25),hot=Math.max(0,1-u/2.4),R=rng(97),v=q(L0.cx,ROOF,(CD0+CD1)/2);
      // the hot air behind the front, cooling, and its light on down the walls either side of the car (not over the car's face)
      {const y2=base+140,cl=CX0+CD0*PSX-1,cr=CX1+CD1*PSX+1,y0=Math.max(YT,front);c.save();c.beginPath();c.rect(x0,y0,x1-x0,y2-y0);c.rect(cl,base,cr-cl,y2-base);c.clip('evenodd');
        c.globalCompositeOperation='lighter';const h=y2-front,st2=v=>clamp(v/h,0,1);
        c.fillStyle=lin(c,0,front,0,y2,[[0,rgba('#9ad0ff',0)],[st2(6),rgba('#bfe4ff',.42*hot)],[st2(40),rgba('#ffd890',.34*hot)],[st2((base-front)*.5),rgba('#ff8a30',.26*hot)],[st2(base-front),rgba('#ff6a20',.16*hot*hot)],[1,rgba('#ff6a20',0)]]);
        c.fillRect(x0,y0,x1-x0,y2-y0);c.restore();}
      c.save();clip();c.globalCompositeOperation='lighter';
      // the front: a rolling band of flame, gold and orange behind its leading edge (a soft layer, laid on bright)
      if(K&&front>YT-90){const ops=[],n=lt?9:14;for(let row=2;row>=0;row--)for(let i=0;i<n;i++){const x=lerp(x0+8,x1-8,(i+.5)/n)+(R()-.5)*18,lob=Math.sin(i*1.7+u*9)*15+Math.sin(i*.6-u*5)*9,
          y=front+lob+row*(26+R()*16)+R()*8,r=(row===0?16:row===1?26:34)+R()*14,T=row===0?.9:row===1?.55:.25,gap=R()<.22;if(gap||y-r>base+DOWN||y+r<YT)continue;
          K.heatOps(ops,T,(i+row)%4,x,y,r,(row===0?.62:row===1?.42:.26)*hot*(.7+.3*R()),i*1.3+row);}
        K.soft(c,'shl',ops,3,'lighter');
        // its leading edge eating into the gas: blue tongues pointing up
        const Bl=blueSpr(),nb=n+6;for(let i=0;i<nb;i++){const x=lerp(x0+4,x1-4,(i+.5+(R()-.5)*.8)/nb),y=front+Math.sin(i*14/nb*1.7/1.4+u*9)*12+6,h=(10+R()*16)*(.8+.3*Math.sin(t*23+i)),w=h*.5;
          c.globalAlpha=.55*hot;c.drawImage(Bl,x-w/2,y-h,w,h);}c.globalAlpha=1;}
      // tongues left licking up the walls and off the rail brackets behind it
      if(K)for(let i=0;i<(lt?6:12);i++){const side=i%2,x=side?lerp(x1-26,x1-4,R()):lerp(x0+4,x0+26,R()),h0=R(),y=lerp(base,front,h0),L=24+R()*50,k=hot*clamp((1.1-u)/.6,0,1)*(1-h0*.6)*(.55+.45*Math.sin(t*19+i*3.1));
        if(y<YT||y>base||k<.03)continue;c.globalAlpha=.8*k;c.drawImage(K.tongueSpr(i%3),x-L*.25,y-L,L*.5,L);}
      c.globalAlpha=1;c.restore();
      // the first instant: the gas over the roof going up all at once, a blue flash off the vent and a ring of blue flame across the roof
      if(u<.24&&K){const e=u/.24,f=1-e,fl=CALM()?.4:1;c.save();c.globalCompositeOperation='lighter';K.stamp(c,K.glowSpr('#a8d8ff'),v.x,v.y-10,60+120*e,.9*f*fl);K.stamp(c,K.glowSpr('#ffffff'),v.x,v.y-4,20+30*e,f*fl);
        const Bl=blueSpr();for(let i=0;i<12;i++){const a=i/12*TAU,rx=(14+70*e)*Math.cos(a),rz=(8+26*e)*Math.sin(a),p=q(L0.cx+rx,ROOF,clamp((CD0+CD1)/2+rz,CD0,CD1)),h=(16+10*Math.sin(i*2.1))*(1-e*.4),w=h*.5;
          c.globalAlpha=.85*f;c.drawImage(Bl,p.x-w/2,p.y-h,w,h);}c.globalAlpha=1;c.restore();}
      // the gas pooled on the roof burning on after it, along the plate's edges and round the crosshead, guttering out
      if(K&&u>.05&&u<2.8){const k=clamp((2.8-u)/1.6,0,1)*(u<.25?(u-.05)/.2:1),R2=rng(131);c.save();c.globalCompositeOperation='lighter';
        K.stamp(c,K.glowSpr('#ff9a3a'),v.x,v.y-14,90,.32*k);c.restore();void R2;
        if(FxLook.fire)FxLook.fire(c,{x:(CX0+CX1)/2-4,y:ROOF,dep:CD0+14,w:CX1-CX0+2,h:34,k,seed:4713},{now:t});
        // its smoke going up off the roof
        const ops=[],R3=rng(171);for(let i=0;i<(lt?4:7);i++){const P=1.6+R3()*.8,w=((u-.2)/P+i/7)%1;if(u<.2)continue;const p=q(lerp(CX0,CX1,R3()),ROOF,lerp(CD0,CD1,R3()));
          ops.push({s:K.puffSpr(i%4,K.SMOKE[0],K.SMOKE[1],1),x:p.x+Math.sin(w*4+i)*8,y:p.y-12-w*150,r:10+w*34,a:.5*Math.sin(w*Math.PI)*clamp((3-u)/1.2,0,1),rot:i});}
        K.soft(c,'shs',ops,4);}
      // soot shaken off the walls by the whump, and embers coming back down the shaft after the flame
      if(u>.1){const R4=rng(151);c.save();for(let i=0;i<(lt?16:32);i++){const ember=i%3===0,t0=.1+R4()*.9,w=u-t0,vy=(ember?50:90)+R4()*80,x=lerp(x0+6,x1-6,R4())+Math.sin(w*3+i)*(ember?14:4),y=YT+60+R4()*240+vy*w+30*w*w;
          if(w<0||y>base)continue;const al=Math.min(1,w*4)*clamp((3.2-u)/1,0,1);if(ember){c.fillStyle=rgba(i%2?'#ffb050':'#ff7a2a',.85*al*(.6+.4*Math.sin(t*21+i)));c.fillRect(x,y,1.5,1.5);}
          else{c.fillStyle=rgba('#0a0606',.6*al);c.fillRect(x,y,1.6,2.2);}}c.restore();}}}
  // the fireball coming down after the car (since V114: a rolling mass, its puffs born white-hot at its front and rolling back up
  // through it as they cool to red and then to soot, the middle leading, burning scraps and embers coming down before it, the fire
  // spilling over the roof as it arrives; before, a lattice of puffs stamped at full size over a bright straight line)
  if(s.ballH!=null&&s.ballH<2400){const front=base-s.ballH,R=rng(211);
    // its light down the shaft ahead of it, on past the car's roof down the walls either side of it, not over the car's face
    {const ry=base,y2=front+260,cl=CX0+CD0*PSX-1,cr=CX1+CD1*PSX+1;c.save();c.beginPath();c.rect(x0,YT,x1-x0,y2-YT);if(y2>ry)c.rect(cl,ry,cr-cl,y2-ry);c.clip('evenodd');
      c.globalCompositeOperation='lighter';c.fillStyle=lin(c,0,front-60,0,y2,[[0,rgba('#ff9a40',.5)],[.2,rgba('#ff9a40',.5)],[1,rgba('#ff9a40',0)]]);c.fillRect(x0,front-60,x1-x0,320);c.restore();}
    c.save();clip();
    // the shaft above it full of it: dark fire going to soot
    // (warm right down into its front, so that nothing of the dark shaft shows between its puffs)
    {const y1=front+12;if(y1>YT){const h=y1-(front-430),f=v=>clamp(1-v/h,0,1);c.fillStyle=lin(c,0,front-430,0,y1,[[0,'#0e0605'],[f(258),'#260c06'],[f(170),'#48190a'],[f(110),'#7a2a10'],[f(56),'#b8481a'],[1,rgba('#c8521c',0)]]);c.fillRect(x0,YT,x1-x0,y1-YT);}}
    // (the middle leads until it is on the roof; then what is either side of the car pours on down past it)
    const past=clamp(1-s.ballH/120,0,1),beside=col=>{const x=lerp(x0,x1,col);return clamp(Math.max(carL-x,x-carR)/26,0,1);},
      lead=col=>30*(1-past)*Math.exp(-((col-.5)**2)/.06)+14*Math.sin(col*9+t*2.6)+8*Math.sin(col*23-t*4.1)+66*past*past*beside(col);
    if(K){const n=lt?30:56,P=[];
      for(let i=0;i<n;i++){const col=(i+.5)/n+(R()-.5)*.06,rate=.55+R()*.5,a=(t*rate+R())%1,size=.85+R()*.5,back=130+R()*80,wob=R()*TAU;
        const y=front+lead(col)-a*back+Math.sin(t*3+wob)*6,x=lerp(x0+4,x1-4,col)+Math.sin(t*1.7+wob)*12*a,r=(26+a*46)*size;if(y-r>base+DOWN||y+r<YT)continue;P.push({a,x,y,r,i});}
      // the oldest first, the hottest last: the front's white-hot puffs over the rest
      P.sort((p,q2)=>q2.a-p.a);const ops=[];
      for(const p of P){const al=Math.min(1,p.a*14+.25);K.heatOps(ops,1-p.a*1.15,p.i%4,p.x,p.y,p.r,.95*al,p.i);
        if(p.a>.5)ops.push({s:K.puffSpr((p.i+1)%4,K.SOOT[0],K.SOOT[1],1),x:p.x+p.r*.1,y:p.y-p.r*.25,r:p.r*1.05,a:clamp((p.a-.5)*2,0,.82),rot:p.i*1.7});}
      // (over it, where it has gone by: soot rolling on up the shaft, slow and wide)
      {const R2=rng(217);for(let i=0;i<(lt?5:9);i++){const w=(t*.3+R2())%1,r=(54+44*R2())*(.8+.5*w);ops.unshift({s:K.puffSpr(i%4,K.SOOT[0],K.SOOT[1],1),x:lerp(x0,x1,R2())+Math.sin(t*.8+i*2)*10,y:front-150-w*250,r,a:.62*Math.sin(w*Math.PI),rot:i*1.1});}}
      K.soft(c,'sfb',ops,3);
      // the heat over its front, laid on bright, and the tongues reaching down out of it ahead of it
      c.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const col=(i+.5)/9;K.stamp(c,K.glowSpr('#ffd27a'),lerp(x0+8,x1-8,col),front+lead(col)-10,64,.45*(.85+.15*Math.sin(t*17+i*1.3)));}
      c.globalAlpha=1;}
    // embers, and scraps of the kitchen burning, coming down ahead of it
    {const E=[];for(let i=0;i<(lt?18:36);i++){const ph=R(),y=front+30+((t*(220+R()*60)+ph*300)%300),x=lerp(x0,x1,R())+Math.sin(t*2+i)*8;if(y>base)continue;E.push([x,y,i]);}
      c.fillStyle=rgba('#ffb050',.85);for(const [x,y,i] of E)if(i%3)c.fillRect(x,y,1.6,1.6);c.fillStyle=rgba('#ff6a26',.85);for(const [x,y,i] of E)if(!(i%3))c.fillRect(x,y,1.4,1.4);}
    c.globalCompositeOperation='source-over';
    for(let i=0;i<(lt?3:6);i++){const ph=R(),sp=180+R()*90,y=front+40+((t*sp+ph*360)%360),x=lerp(x0+20,x1-20,R())+Math.sin(t*3.1+i*2)*16,an=t*(4+R()*6)+i,sz=3+R()*4;if(y>base-6)continue;
      c.save();c.translate(x,y);c.rotate(an);c.scale(1,.45+.55*Math.abs(Math.sin(t*5+i)));c.fillStyle=i%2?'#2a1a10':'#d8c8a8';c.fillRect(-sz,-sz*.7,sz*2,sz*1.4);c.restore();
      if(K){c.globalCompositeOperation='lighter';K.stamp(c,K.glowSpr('#ff8a30'),x,y,sz*2.6,.75);c.globalCompositeOperation='source-over';}}
    c.restore();
    // arriving: the fire spilling over the roof's edges and round the crosshead, the plate lit under it
    if(K&&s.ballH<110){const k=clamp(1-s.ballH/110,0,1);c.save();c.globalCompositeOperation='lighter';K.stamp(c,K.glowSpr('#ffb050'),(CX0+CX1)/2+RD*PSX,ROOF-RD*PSY,120,.5*k);c.restore();
      if(FxLook.fire)FxLook.fire(c,{x:(CX0+CX1)/2,y:ROOF,dep:CD0+18,w:CX1-CX0+16,h:66,k,seed:4721},{now:t});}}
  // a copper pan off the range, coming down the shaft ahead of the fire and onto the roof
  if(s.pan!=null){const u=t-s.pan,T=.75,v=q(L0.cx-24,ROOF,52);let x=v.x,y,an;if(u<T){const e=u/T;y=lerp(base-420,v.y,e*e);an=u*14;x=v.x+Math.sin(u*5)*12;}else{const b=u-T;y=v.y-Math.max(0,22*Math.exp(-b*7)*Math.abs(Math.sin(b*16)));an=T*14+Math.min(b,.3)*6;}
    if(u>=0){c.save();c.translate(x,y-5);c.rotate(an);c.fillStyle=lin(c,-9,0,9,0,[[0,'#7a4524'],[.4,'#f0b27a'],[1,'#7a4524']]);c.beginPath();c.ellipse(0,0,9,4,0,0,TAU);c.fill();
      c.fillStyle='#14161a';c.fillRect(8,-1,12,2);c.restore();
      // (it strikes sparks off the roof as it lands)
      if(u>=T&&u<T+.5){const b=u-T,R=rng(257),B=[[],[],[]];for(let i=0;i<14;i++){const vx=(R()-.5)*220,vy=-(60+R()*160),L=.3+R()*.25;if(b>L)continue;const P2=tt=>({x:v.x+vx*tt,y:v.y-4+vy*tt+500*tt*tt});
          B[spkBin(b/L)].push([P2(Math.max(0,b-.025)),P2(b)]);}c.save();c.globalCompositeOperation='lighter';sparkStrokes(c,B);c.restore();}}}
  // the brakes: the shoes red on the rails, a stream of sparks off each, thrown out and falling
  if(s.brake!=null){const u=t-s.brake;if(u>=0&&u<s.brakeDur){const f=clamp((s.brakeDur-u)/.5,0,1),B=[[],[],[]];c.save();c.globalCompositeOperation='lighter';
      for(const x of RL)for(const y of [ROOF-6,GB+4]){const p=q(x,y,RD),out=x<L0.cx?-1:1,R=rng(x*7+y);if(K)K.stamp(c,K.glowSpr('#ffb050'),p.x,p.y,14,.75*f);
        for(let i=0;i<(lt?5:10);i++){const L=.28+R()*.18,a=((u*(2.2+R())+R())%1)*L,vx=out*(40+R()*130),vy=-(60+R()*160),P2=tt=>({x:p.x+vx*tt,y:p.y+vy*tt+650*tt*tt});
          B[spkBin(a/L)].push([P2(Math.max(0,a-.022)),P2(a)]);}}
      c.globalAlpha=f;sparkStrokes(c,B);c.globalAlpha=1;c.restore();}}
  c.restore();}
// the car's front among the people, by depth (he is behind it)
function frontItem(){return{d:CD0-.5,draw:c=>carFront(c||ctx)};}
// the light that rims him: the strip over him in the car
function light(f){return{light:{x:L0.cx,y:GB-CH+6},col:'#d8ecff'};}
// how light the ground behind him is (the car's lit back wall; the shaft goes by, so the layer does not hold it)
const SET=null;
E.S.shaft={paint,live(){const t=S.t;ctx.save();try{backWall(ctx);leftWall(ctx);machine(ctx);rails(ctx);counterweight(ctx);lamps(ctx,t);section(ctx);carBody(ctx,t);gas(ctx,t);}finally{ctx.restore();}},
  fore,light,frontItem,ground:.42,set:SET,fireNear,LAYOUT:{SX0,SX1,SB,CX0,CX1,CD0,CD1,CH,ROOF,RD,RL}};
E.dress('shaft',{none:true,keepSet:true});
})();
// ===== ENV SHAFT END =====
