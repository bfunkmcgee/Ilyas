// ===== ENV LANE =====
// The lane before the Sump: the bar's front, seen from the foot of the Pit's wall, looking out over the open Pit the way the Sump's
// own rooms look (so right here is left on the Pit map). Four levels, front to back: the cistern court, a man's chest below the lane;
// the lane with the old quarry's rails in it, and a quay beside the court where the stairs to the Shelf start; the Sump's porch; the
// terrace at the bar's side, railed over the drop. Past it all the Pit itself, drawn in true perspective: its floor of roofs, the
// digger the quarry left behind and people moved into, the benches sweeping round with shacks along every one, and on the far rim the
// bare back of Hallowell Tower going up out of the picture. The layout is the game's (ACT1_PLACES.lane, sk_lane.js).
(()=>{const E=EnvLook,{rng,lerp,clamp,mix,rgba,lin,rad,TAU}=E,K=E.pitKit,Q=K.Q,ES=EnvSigns;
const L=()=>ACT1_PLACES.lane;
const YFOOT=1120,YNEAR=(GB-YFOOT)/PSY,X0=-200,X1=1200;
const key=()=>'lane:'+K.tod();
const dark=P=>P.key==='night'||P.key==='dusk',litK=P=>P.key==='night'?1:P.key==='dusk'?.85:P.key==='morning'?.35:.3;
const poly=(c,pts,f)=>{K.poly(c,pts);if(f){c.fillStyle=f;c.fill();}};
const face=(c,x0,x1,h0,h1,d,f)=>{const a=Q(x0,h1,d),b=Q(x1,h0,d);c.fillStyle=f;c.fillRect(a.x,a.y,b.x-a.x,b.y-a.y);return{x:a.x,y:a.y,w:b.x-a.x,h:b.y-a.y};};
const flat=(c,x0,x1,d0,d1,h,f)=>poly(c,[Q(x0,h,d0),Q(x1,h,d0),Q(x1,h,d1),Q(x0,h,d1)],f);
// the floor's own plane at height h: what is drawn after it is laid in x and d
const plane=(c,h)=>c.transform(1,0,PSX,-PSY,0,GB-h);

// ---------- the open Pit, in perspective ----------
// A bowl of benches: ring i has its foot at height H(i) metres (the eye is at 0) and radii A(i), B(i) about a middle zc metres off;
// th is the way round it, 0 straight ahead, minus to the left. f: units to a metre at a metre's distance. yh: the eye's line.
const PIT={cx:452,yh:88,f:900,zc:112,a:58,b:94,h0:-6,dh:6.5,dr:5.4,n:8},HB=i=>PIT.h0+PIT.dh*i;
function at(i,th,H,out){const r=PIT.dr*i+(out||0),X=(PIT.a+r)*Math.sin(th),Z=Math.max(16,PIT.zc+(PIT.b+r)*Math.cos(th));return{x:PIT.cx+PIT.f*X/Z,y:PIT.yh-PIT.f*H/Z,s:PIT.f/Z,Z};}
const zAt=(X,H,Z)=>({x:PIT.cx+PIT.f*X/Z,y:PIT.yh-PIT.f*H/Z,s:PIT.f/Z,Z});
const TH=1.95;
// the haze a thing Z metres off is seen through, and its colour there: warm where the light comes over the rim, blue-grey low down
function hzCol(P,y){const k=clamp((y+150)/300,0,1);return P.key==='day'?mix('#c9ab84','#8d857a',k):P.key==='morning'?mix('#d6b394','#7f8ea6',k):P.key==='dusk'?mix('#a8685c','#4a3848',k):mix('#1d1b2a','#14131c',k);}
const hzOf=Z=>clamp(.16+(Z-62)/190*.58,.1,.76);
const thru=(P,col,Z,y,k)=>K.jm(K.shade(P,col,k==null?.8:k),hzCol(P,y),hzOf(Z));
let OUT={fires:[],chims:[],lit:[]},CAR=null,BIRD=null;
function sky(c,P,x0,x1,y0){
  c.fillStyle=lin(c,0,-620,0,-60,P.key==='day'?[[0,'#5f6b78'],[.4,'#7b7a7a'],[.75,'#94826f'],[1,'#9e8064']]:P.key==='morning'?[[0,'#8fa3bd'],[.5,'#d2bfae'],[1,'#f6d2ae']]:P.key==='dusk'?[[0,'#262040'],[.5,'#6a4256'],[1,'#e2895a']]:[[0,'#04050c'],[1,'#151729']]);
  c.fillRect(x0,y0,x1-x0,140-y0);const r=rng(71);
  if(P.key==='night'){for(let i=0;i<130;i++){c.fillStyle=rgba('#fff4e0',.2+.5*r());const w=r()<.9?.9:1.5;c.fillRect(lerp(x0,x1,r()),lerp(-620,-120,r()),w,w);}}
  // cloud in long banks, lit from under on the sun's side
  for(let i=0;i<26;i++){const y=lerp(-560,-130,r()),x=lerp(x0,x1,r()),w=120+r()*300,h=5+r()*16,up=P.key==='night'?'#262a40':P.key==='dusk'?'#4a3450':'#9d9484',lo=P.key==='night'?'#33374e':P.key==='dusk'?'#e09468':'#b09a7e';
    c.fillStyle=rgba(up,.1+.12*r());K.blob(c,x,y,w,h,r,13);c.fill();c.fillStyle=rgba(lo,.12+.14*r());K.blob(c,x+20,y+h*.55,w*.8,h*.4,r,13);c.fill();}
  const S2=K.sun();if(S2&&P.key!=='night'){c.save();c.globalCompositeOperation='lighter';K.cRad(c,930,-170,4,420,'#b06a40',.13,.7);K.cRad(c,930,-170,2,130,'#a87a50',.12,.8);c.restore();}}
// the city's pipes over the rim, far off: stepped clusters of round pipes in sea-green glass, mostly haze
function pipes(c,P){const r=rng(83),hz=P.key==='night'?.4:.5,base=-70;
  for(const [x,h,n,w] of [[-120,150,4,13],[-30,96,3,11],[84,190,5,14],[176,120,4,12],[300,84,3,10],[392,142,4,12],[520,96,3,11]])for(let i=0;i<n;i++){const u=(i+.5)/n-.5,hh=h*(1-Math.abs(u)*1.1)*(.82+r()*.3),xx=x+u*w*n*.9,col=K.jm(P.key==='night'?'#1d4a3e':'#2c6656',hzCol(P,-160),hz);
      c.fillStyle=lin(c,xx-w/2,0,xx+w/2,0,[[0,mix(col,'#000000',.12)],[.6,col],[1,mix(col,P.key==='night'?'#6fb39c':'#fff0cc',.3)]]);c.fillRect(xx-w/2,base-hh,w,hh+20);
      c.fillStyle=mix(col,'#000000',.2);c.fillRect(xx-w/2-1,base-hh,w+2,3);
      if(dark(P))for(let q=0;q<hh/9;q++)if(r()<.4){c.fillStyle=rgba(r()<.8?'#ffcf86':'#8fe0cf',.3+.4*r());c.fillRect(xx-w/2+2+r()*(w-5),base-hh+6+q*9,1.6,2);}}}
// Hallowell Tower from behind and below: a bare sheet of concrete with its ducts and lift rails down it, scaffold on the joints,
// the edge of the glass catching the light past it. It stands on the rim against the light
function tower(c,P,y0){const b=at(7,.37,HB(8),4),x0=b.x-94,x1=b.x+96,yb=b.y+16,r=rng(91),con=P.key==='day'?'#514f55':P.key==='morning'?'#66677a':P.key==='dusk'?'#4a3644':'#15151d',hz=hzCol(P,-140),lean=.012;
  const X=(x,y)=>x+(yb-y)*lean*(x<b.x?1:-1);
  c.fillStyle=lin(c,0,y0,0,yb,[[0,con],[.75,mix(con,hz,.1)],[1,mix(con,hz,.34)]]);poly(c,[{x:x0,y:yb},{x:X(x0,y0),y:y0},{x:X(x1,y0),y:y0},{x:x1,y:yb}]);c.fill();
  c.save();poly(c,[{x:x0,y:yb},{x:X(x0,y0),y:y0},{x:X(x1,y0),y:y0},{x:x1,y:yb}]);c.clip();
  // the pours of the concrete, a course every storey or so, each its own tone, stains run down from the joints
  for(let y=yb;y>y0;y-=21){c.fillStyle=rgba(r()<.5?'#000000':'#fff0d8',.02+.05*r());c.fillRect(x0,y-21,x1-x0,21);c.fillStyle=rgba('#000000',.16);c.fillRect(x0,y-1.6,x1-x0,1.6);
    for(let q=0;q<4;q++)if(r()<.6){const sx=lerp(x0,x1,r()),h=20+r()*60;c.fillStyle=lin(c,0,y,0,y+h,[[0,rgba('#1a1410',.16)],[1,rgba('#1a1410',0)]]);c.fillRect(sx,y,3+r()*9,h);}}
  // ducts, and the lifts' two rails between them
  for(const [u,w] of [[.13,9],[.2,6],[.62,12],[.71,5],[.86,8]]){const xx=lerp(x0,x1,u);c.fillStyle=rgba('#000000',.3);c.fillRect(xx+w,y0,4,yb-y0);c.fillStyle=lin(c,xx,0,xx+w,0,[[0,mix(con,'#000000',.3)],[.55,mix(con,'#fff0d8',.12)],[1,mix(con,'#000000',.2)]]);c.fillRect(xx,y0,w,yb-y0);
    for(let y=yb-14;y>y0;y-=42){c.fillStyle=mix(con,'#000000',.36);c.fillRect(xx-1.4,y,w+2.8,3);}}
  // the scaffold: its gilt gone brown in the smoke
  {const g=P.key==='night'?'#4a3c22':mix('#8a6f3e',hz,.3),xa=lerp(x0,x1,.33),xb=lerp(x0,x1,.53);c.strokeStyle=rgba(g,.8);c.lineWidth=2;c.beginPath();for(const x of [xa,(xa+xb)/2,xb]){c.moveTo(x,yb);c.lineTo(x,y0);}for(let y=yb-10;y>y0;y-=28){c.moveTo(xa-5,y);c.lineTo(xb+5,y);}c.stroke();
    c.lineWidth=1.5;c.beginPath();let k=0;for(let y=yb-10;y>y0;y-=28,k++){c.moveTo(k%2?xa:xb,y);c.lineTo(k%2?xb:xa,y-28);}c.stroke();
    for(let y=yb-24;y>y0;y-=84){c.fillStyle=rgba('#ffb25e',dark(P)?.95:.45);c.fillRect(xb+3,y,3,3.4);OUT.lit.push([xb+4.5,y+1.6,P.key==='night'?16:9]);}}
  for(let i=0;i<30;i++){const y=lerp(yb,y0,r());if(r()<.5){c.fillStyle=rgba('#0c0c10',.6);c.fillRect(lerp(x0,x1,.76)+r()*12,y,5,6);if(dark(P)&&r()<.6){c.fillStyle=rgba('#ffcf86',.8);c.fillRect(lerp(x0,x1,.76)+r()*12,y,4,5);}}}
  c.restore();
  // the glass's edge past the concrete on the light's side; the shade down the other
  c.fillStyle=rgba(P.key==='night'?'#7fb8c0':'#ffe6b8',P.key==='night'?.35:.7);poly(c,[{x:x1,y:yb},{x:X(x1,y0),y:y0},{x:X(x1,y0)-3,y:y0},{x:x1-3,y:yb}]);c.fill();}
// a lattice headframe from the quarry's days, a lamp at its head
function headframe(c,P,X,Z,H,w,seed){const a=zAt(X,PIT.h0,Z),t=zAt(X,PIT.h0+H,Z),s=a.s,col=thru(P,'#2a1d17',Z,a.y,.8),lw=Math.max(1.5,s*.28);c.strokeStyle=col;c.fillStyle=col;c.lineWidth=lw;
  const n=Math.max(4,Math.round(H/4)),hw=q=>w*s*lerp(.5,.3,q);c.beginPath();for(const d of [-1,1]){c.moveTo(a.x+d*hw(0),a.y);c.lineTo(t.x+d*hw(1),t.y);}
  for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,y0=lerp(a.y,t.y,u),y1=lerp(a.y,t.y,v);c.moveTo(a.x-hw(v),y1);c.lineTo(a.x+hw(v),y1);c.moveTo(a.x-hw(u)*(i%2?1:-1),y0);c.lineTo(a.x+hw(v)*(i%2?1:-1),y1);}c.stroke();
  c.fillRect(t.x-w*s*.55,t.y-s*.8,w*s*1.1,s*1.1);c.lineWidth=lw*.9;c.beginPath();c.arc(t.x,t.y-s*2,s*1.5,0,TAU);c.stroke();
  c.fillStyle=rgba('#ff8a5a',.9);c.fillRect(t.x-1.2,t.y-s*4-1,2.4,2.4);OUT.lit.push([t.x,t.y-s*4,9,'#ff7a4a']);return t;}
// the shacks along one bench, standing at its edge
function benchRow(c,P,i,seed){const r=rng(seed),H=HB(i),rr=PIT.a+PIT.dr*i,sunny=!dark(P);
  for(let th=-TH;th<TH;){const wm=3.4+r()*5.4,dth=wm/((PIT.a+PIT.b)/2+PIT.dr*i),p=at(i,th,H,1.2),q=at(i,th+dth,H,1.2),k=r();th+=dth*(1+r()*.16);
    if(p.x>X1+30||q.x<X0-30||q.x-p.x<1.4)continue;const s=(p.s+q.s)/2,Z=(p.Z+q.Z)/2,y=(p.y+q.y)/2+s*.3;
    if(k<.13){if(k<.05){c.fillStyle=thru(P,'#2a221c',Z,y);c.fillRect(p.x,y-s*6,Math.max(1.5,s*.2),s*6);}continue;}
    const hm=(2.3+r()*2.2)*(r()<.16?1.7:1),h=hm*s,x=p.x,w=q.x-p.x,top=y-h,base=K.SHACK[(r()*K.SHACK.length)|0],lit=sunny&&Math.sin(th)<.35&&!(th>-.86&&th<-.46)?(.22+.4*r()):.05;
    c.fillStyle=K.jm(thru(P,base,Z,top),P.light,lit*P.lightA*1.5);c.fillRect(x,top,w+.6,h);
    if(s>5.4){c.fillStyle=rgba('#000000',.16);for(let q2=x+s*.6;q2<x+w;q2+=s*.8)c.fillRect(q2,top+1,Math.max(.8,s*.1),h);}
    const tip=(r()-.5)*s*.7,rc=K.jm(thru(P,K.TINC[(r()*K.TINC.length)|0],Z,top),P.light,P.lightA*(sunny?.55+lit:.4));poly(c,[{x:x-s*.3,y:top-Math.max(0,tip)},{x:x+w+s*.3,y:top-Math.max(0,-tip)},{x:x+w+s*.3,y:top+s*.42-Math.max(0,-tip)},{x:x-s*.3,y:top+s*.42-Math.max(0,tip)}],rc);
    const nw=w>s*5?2:1;for(let q2=0;q2<nw;q2++){const wx=x+w*(.2+q2*.45)+r()*s*.4,wy=top+h*.34,on=r()<P.win*1.5;c.fillStyle=on?rgba(r()<.88?'#ffc070':'#9fe6d6',dark(P)?.95:.62):thru(P,'#0e0c0c',Z,y,1);c.fillRect(wx,wy,Math.max(1.4,s*.75),Math.max(1.4,s*.7));if(on&&r()<.22)OUT.lit.push([wx+s*.35,wy+s*.35,s*1.8]);}
    if(r()<.1){const cx=x+w*r();c.fillStyle=thru(P,'#1c1816',Z,top);c.fillRect(cx,top-s*1.4,Math.max(1.2,s*.3),s*1.5);if(OUT.chims.length<16&&r()<.5)OUT.chims.push({x:cx,y:top-s*1.5,s:s*.55,hz:hzOf(Z)});}
    if(r()<.12){c.fillStyle=thru(P,K.TARPC[(r()*K.TARPC.length)|0],Z,y,.6);c.fillRect(x+w*.2,top+h*.42,w*.5,s*.5);}
    if(r()<.1){c.fillStyle=thru(P,'#2a221c',Z,y);c.fillRect(x+w*.3,y,Math.max(1.2,s*.24),s*2.4);c.fillRect(x+w*.75,y,Math.max(1.2,s*.24),s*2.2);}}}
// the rock of one bench's face, from its foot up to the next bench: gullies, falls of junk, the light on the side that has it
function benchFace(c,P,i,seed){const r=rng(seed),n=72,lo=[],hi=[];for(let k=0;k<=n;k++){const th=lerp(-TH,TH,k/n);lo.push(at(i,th,HB(i),0));hi.push(at(i,th,HB(i+1)+(Math.sin(th*23+i)*.24+Math.sin(th*61+i*2)*.16),2.1));}
  for(let k=0;k<n;k++){const th=lerp(-TH,TH,(k+.5)/n),a=lo[k],b=lo[k+1],e=hi[k+1],f=hi[k];if(Math.max(b.x,e.x)<X0-20||Math.min(a.x,f.x)>X1+20)continue;
    const Z=(a.Z+b.Z)/2,side=-Math.sin(th),shd=th>-.86&&th<-.46,lt=dark(P)?.1:clamp(.34+.55*side-(shd?.5:0)+(r()-.5)*.24,.02,.95),base=i%2?'#5a4a3b':'#4e4136';
    const top=K.jm(thru(P,base,Z,f.y),P.light,P.lightA*lt*1.15),bot=thru(P,mix(base,'#14161c',.62),Z,a.y);
    c.fillStyle=lin(c,0,Math.min(f.y,e.y),0,Math.max(a.y,b.y),[[0,top],[.45,K.jm(top,bot,.55)],[1,bot]]);poly(c,[a,{x:b.x+.7,y:b.y},{x:e.x+.7,y:e.y},f]);c.fill();}
  // gullies and spill, drawn down the face
  for(let q=0;q<150;q++){const th=lerp(-TH,TH,r()),u0=r()*.5,a=at(i,th,lerp(HB(i+1),HB(i),u0),lerp(2.1,0,u0)),b=at(i,th+(r()-.5)*.02,lerp(HB(i+1),HB(i),Math.min(1,u0+.25+r()*.5)),0);if(a.x<X0||a.x>X1)continue;
    c.strokeStyle=r()<.6?rgba('#120d0b',.1+.12*r()):rgba(P.light,(.04+.12*r())*(dark(P)?.3:1));c.lineWidth=Math.max(1.5,a.s*(.16+r()*.3));c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x+(r()-.5)*a.s,b.y);c.stroke();}
  for(let q=0;q<26;q++){const th=lerp(-TH,TH,r()),a=at(i,th,HB(i)+PIT.dh*r()*.5,.4);if(a.x<X0||a.x>X1)continue;c.fillStyle=rgba(thru(P,K.JUNKC[(r()*K.JUNKC.length)|0],a.Z,a.y),.7);K.blob(c,a.x,a.y,a.s*(.6+r()*1.8),a.s*(.3+r()*.7),r,8);c.fill();}
  // the bench's own edge, a line of light
  c.strokeStyle=rgba(P.light,dark(P)?.08:.3);c.lineWidth=1.5;c.beginPath();let pen=false;hi.forEach((p,k)=>{const th=lerp(-TH,TH,k/n);if(th>-.86&&th<-.46||th>.7){pen=false;return;}if(pen)c.lineTo(p.x,p.y);else{c.moveTo(p.x,p.y);pen=true;}});c.stroke();}
// haze lying on a bench, thicker the further off
function benchHaze(c,P,i){const a=at(i,0,HB(i),0),b=at(i,0,HB(i+1),0),h=a.y-b.y,col=hzCol(P,a.y);c.fillStyle=lin(c,0,b.y+h*.1,0,a.y+h*.35,[[0,rgba(col,0)],[.8,rgba(col,P.key==='night'?.2:.3)],[1,rgba(col,0)]]);c.fillRect(X0,b.y,X1-X0,h*1.4);}
// the Pit's floor between the Sump's yard and the far wall: roofs in their hundreds, the last cut's water, lanes of lamps
function basin(c,P){const r=rng(131);{const y0=zAt(0,PIT.h0,205).y,y1=zAt(0,PIT.h0,40).y;c.fillStyle=lin(c,0,y0,0,y1,[[0,thru(P,'#4a3e34',200,y0)],[1,thru(P,'#2e2620',60,y1)]]);c.fillRect(X0,y0-2,X1-X0,y1-y0+40);}
  // the water in the last cut
  {const a=zAt(-26,PIT.h0,150),w=PIT.f/150*30;c.fillStyle=mix(hzCol(P,40),P.key==='night'?'#20242e':'#f0dcb4',P.key==='night'?.2:.45);K.blob(c,a.x,a.y,w,PIT.f*6/150*.17*1.9,r,13);c.fill();c.fillStyle=rgba('#1a1a1c',.3);K.blob(c,a.x+14,a.y-2.4,w*.6,2.4,r,11);c.fill();}
  const rows=[];for(let Z=196;Z>52;Z*=.945)rows.push(Z);
  for(const Z of rows){const s=PIT.f/Z,y=PIT.yh-PIT.f*PIT.h0/Z;for(let X=-660/s-10;X<720/s;){const wm=4+r()*7,x=PIT.cx+X*s,w=wm*s;X+=wm*(1.02+r()*.4);if(r()<.14||Math.abs(x-zAt(-26,0,150).x)<PIT.f/150*24&&Z>132&&Z<172)continue;
      const h=(2.2+r()*2)*s,rh=(.7+r()*1.1)*s,base=thru(P,K.SHACK[(r()*K.SHACK.length)|0],Z,y,.9),rc=K.jm(thru(P,K.TINC[(r()*K.TINC.length)|0],Z,y,.7),P.light,P.lightA*(.3+.6*r()));
      c.fillStyle=base;c.fillRect(x,y-h,w,h+1);if(r()<.6)poly(c,[{x:x-s*.3,y:y-h},{x:x+w*.12,y:y-h-rh},{x:x+w*.92,y:y-h-rh},{x:x+w+s*.3,y:y-h}],rc);else poly(c,[{x:x-s*.3,y:y-h+s*.2},{x:x+w*(.3+.4*r()),y:y-h-rh*1.2},{x:x+w+s*.3,y:y-h+s*.2}],rc);
      if(r()<P.win*1.7){const wx=x+w*(.2+.5*r()),wy=y-h*.7;c.fillStyle=rgba('#ffc070',dark(P)?.95:.7);c.fillRect(wx,wy,Math.max(1.5,s*.6),Math.max(1.5,s*.6));if(r()<.3)OUT.lit.push([wx,wy,s*1.8]);}
      if(r()<.06&&OUT.chims.length<26)OUT.chims.push({x:x+w*.5,y:y-h-rh,s:s*.5,hz:hzOf(Z)});}
    c.fillStyle=rgba(hzCol(P,y),P.key==='night'?.05:.075);c.fillRect(X0,y-s*5,X1-X0,s*5);}}
// the digger: a bucket-wheel excavator the quarry walked away from, two hundred feet of it. People have moved in: huts along its
// booms, stairs, washing, lamps
function digger(c,P){const Z=98,o=zAt(33,PIT.h0,Z),s=o.s,X=m=>o.x+m*s,Y=m=>o.y-m*s,col=thru(P,'#3a241a',Z,20,.9),col2=thru(P,'#5a3826',Z,20,.7),hi=K.jm(col2,P.light,P.lightA*.9),r=rng(151);
  const bar=(x0,y0,x1,y1,w,f)=>{const a=Math.atan2(Y(y1)-Y(y0),X(x1)-X(x0)),nx=-Math.sin(a)*w*s/2,ny=Math.cos(a)*w*s/2;poly(c,[{x:X(x0)+nx,y:Y(y0)+ny},{x:X(x1)+nx,y:Y(y1)+ny},{x:X(x1)-nx,y:Y(y1)-ny},{x:X(x0)-nx,y:Y(y0)-ny}],f||col);};
  const truss=(x0,y0,x1,y1,w0,w1,n)=>{const a=Math.atan2(y1-y0,x1-x0),nx=-Math.sin(a),ny=Math.cos(a),P0=(u,k)=>({x:X(lerp(x0,x1,u)+nx*k*lerp(w0,w1,u)),y:Y(lerp(y0,y1,u)+ny*k*lerp(w0,w1,u))});c.strokeStyle=col;c.lineWidth=Math.max(2,s*.36);c.beginPath();for(const k of [0,1]){const p=P0(0,k),q=P0(1,k);c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);}c.stroke();
    c.lineWidth=Math.max(1.5,s*.2);c.beginPath();for(let i=0;i<=n;i++){const p=P0(i/n,0),q=P0(i/n,1);c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);if(i<n){const e=P0((i+1)/n,i%2?0:1),f=P0(i/n,i%2?1:0);c.moveTo(f.x,f.y);c.lineTo(e.x,e.y);}}c.stroke();
    c.strokeStyle=rgba(P.light,dark(P)?.12:.4);c.lineWidth=1.5;c.beginPath();const p=P0(0,1),q=P0(1,1);c.moveTo(p.x,p.y-s*.2);c.lineTo(q.x,q.y-s*.2);c.stroke();};
  // the tracks, the slew ring, the house, the mast
  for(const x of [-9,-3.4,2.2]){c.fillStyle=col;c.beginPath();c.roundRect?c.roundRect(X(x),Y(3.1),5.2*s,3.1*s,1.4*s):c.rect(X(x),Y(3.1),5.2*s,3.1*s);c.fill();c.fillStyle=rgba('#000000',.3);for(let k=0;k<4;k++){c.beginPath();c.arc(X(x+.8+k*1.2),Y(1.4),s*.46,0,TAU);c.fill();}}
  poly(c,[{x:X(-7),y:Y(3)},{x:X(6),y:Y(3)},{x:X(4),y:Y(6)},{x:X(-5),y:Y(6)}],col);c.fillStyle=col2;c.fillRect(X(-6.5),Y(7),12.5*s,s*1.1);
  c.fillStyle=col;c.fillRect(X(-5.5),Y(13.5),9.5*s,6.6*s);c.fillStyle=hi;c.fillRect(X(-5.9),Y(13.9),10.3*s,s*.5);
  bar(-3,13,-1.2,27,.9);bar(3,13,-1.2,27,.8);bar(-1.2,13,-1.2,27,.5);
  // the counterweight's boom to the left, the wheel's boom out to the right and up, their cables
  truss(-5,9,-27,14,2.6,1.8,9);c.fillStyle=col;c.fillRect(X(-30.5),Y(17.6),5.6*s,5.4*s);c.fillStyle=hi;c.fillRect(X(-30.5),Y(17.6),5.6*s,s*.4);
  truss(3,8.6,31,17.5,3,1.6,12);
  c.strokeStyle=col;c.lineWidth=Math.max(1.5,s*.14);c.beginPath();for(const [a,b] of [[-27,15],[-16,13.6],[31,19],[19,16],[10,13.6]]){c.moveTo(X(-1.2),Y(27));c.lineTo(X(a),Y(b));}c.stroke();
  // the wheel and its buckets
  {const wx=X(33.6),wy=Y(17.4),R=5.6*s;c.strokeStyle=col;c.lineWidth=s*.8;c.beginPath();c.arc(wx,wy,R*.8,0,TAU);c.stroke();c.lineWidth=Math.max(1.5,s*.26);c.beginPath();for(let k=0;k<10;k++){const a=k/10*TAU+.2;c.moveTo(wx,wy);c.lineTo(wx+Math.cos(a)*R*.8,wy+Math.sin(a)*R*.8);}c.stroke();c.fillStyle=col;c.beginPath();c.arc(wx,wy,s*1.1,0,TAU);c.fill();
    for(let k=0;k<10;k++){const a=k/10*TAU+.2,bx=wx+Math.cos(a)*R,by=wy+Math.sin(a)*R;c.save();c.translate(bx,by);c.rotate(a+.6);c.fillStyle=k<5?col:col2;c.fillRect(-s*.9,-s*.8,s*1.9,s*1.6);c.restore();}
    c.strokeStyle=rgba(P.light,dark(P)?.12:.45);c.lineWidth=1.5;c.beginPath();c.arc(wx,wy,R*.8+s*.5,-2.4,-.5);c.stroke();}
  // what people have built on it
  const hut=(x,y,w,h)=>{const f=thru(P,K.SHACK[(r()*K.SHACK.length)|0],Z,20,.6);c.fillStyle=f;c.fillRect(X(x),Y(y+h),w*s,h*s);c.fillStyle=K.jm(thru(P,K.TINC[(r()*K.TINC.length)|0],Z,20,.6),P.light,P.lightA*.7);c.fillRect(X(x)-s*.3,Y(y+h)-s*.3,(w+.6)*s,s*.6);
    const on=r()<(dark(P)?.85:.5);c.fillStyle=on?rgba('#ffc070',dark(P)?1:.75):'#14100e';c.fillRect(X(x+w*.3),Y(y+h*.68),s*.9,s*.9);if(on)OUT.lit.push([X(x+w*.3)+s*.45,Y(y+h*.68)+s*.45,s*2.6]);};
  for(const [x,y,w,h] of [[-24,15.7,3.4,2.4],[-19.4,14.7,2.8,2.7],[-14.6,13.4,4,2.6],[-9.6,12.4,3,2.4],[-5,13.8,4.4,2.6],[-.2,13.8,3.6,3.4],[-4.2,16.4,3,2.2],[7,13,3,2.3],[11.6,14.4,3.8,2.5],[17.4,16,3,2.2],[22,17.4,3.4,2.4]])hut(x,y,w,h);
  c.strokeStyle=col;c.lineWidth=1.5;c.beginPath();c.moveTo(X(-10),Y(0));c.lineTo(X(-6),Y(7));c.moveTo(X(-12.4),Y(0));c.lineTo(X(-8.4),Y(7));for(let k=1;k<8;k++){const u=k/8;c.moveTo(X(lerp(-12.4,-8.4,u)),Y(u*7));c.lineTo(X(lerp(-10,-6,u)),Y(u*7));}c.stroke();
  {const a={x:X(-14),y:Y(12.6)},b={x:X(-6),y:Y(10)};for(let k=1;k<9;k++){const u=k/9;c.fillStyle=thru(P,K.CLOTH[(r()*K.CLOTH.length)|0],Z,20,.4);c.fillRect(lerp(a.x,b.x,u),lerp(a.y,b.y,u)+Math.sin(u*Math.PI)*s*1.1,s*.8,s*(1+r()*.6));}}
  c.fillStyle=rgba(hzCol(P,120),P.key==='night'?.3:.36);c.fillStyle=lin(c,0,Y(5),0,Y(-1),[[0,rgba(hzCol(P,120),0)],[1,rgba(hzCol(P,120),P.key==='night'?.4:.55)]]);c.fillRect(X(-32),Y(5),74*s,6*s);}
// the incline: the cable road from the rim to the Pit's floor (its car is live)
function incline(c,P){const a=at(7,.2,HB(8),2),b=zAt(-14,PIT.h0,120),col=thru(P,'#241a15',150,-20,.8);CAR=[a,b];
  for(let k=1;k<12;k++){const u=k/12,x=lerp(a.x,b.x,u),y=lerp(a.y,b.y,u),h=lerp(4,20,Math.sin(u*Math.PI));c.fillStyle=col;c.fillRect(x-1,y,2,h);}
  for(const o of [-1.8,1.8]){c.strokeStyle=o<0?K.jm(col,P.light,P.lightA*.8):col;c.lineWidth=1.8;c.beginPath();c.moveTo(a.x+o*.6,a.y);c.lineTo(b.x+o*2,b.y);c.stroke();}
  c.fillStyle=col;c.fillRect(a.x-8,a.y-14,16,16);}
function far(c,P,y0){OUT={fires:[],chims:[],lit:[]};sky(c,P,X0,X1,y0);pipes(c,P);tower(c,P,y0);
  // the rim's own ragged edge, then each bench from the top down
  {const r=rng(111);for(let th=-TH;th<TH;th+=.028){const p=at(7,th,HB(8),2.4),h=p.s*(1.4+r()*3.4)*(r()<.08?2.2:1);if(p.x<X0-20||p.x>X1+20||r()<.2)continue;c.fillStyle=thru(P,'#3a322c',p.Z,p.y-10);c.fillRect(p.x,p.y-h,p.s*3.6,h+p.s*2);if(r()<P.win){c.fillStyle=rgba('#ffc070',dark(P)?.95:.55);c.fillRect(p.x+p.s,p.y-h*.7,1.7,1.7);}}}
  for(let i=7;i>=0;i--){benchFace(c,P,i,200+i*7);if(i===6)incline(c,P);if(i<7)benchHaze(c,P,i+1);benchRow(c,P,i,300+i*11);}
  basin(c,P);
  headframe(c,P,-44,132,30,7,1);headframe(c,P,-20,176,26,6,2);headframe(c,P,62,150,34,7,3);
  digger(c,P);
  K.mottle(c,X0,y0,X1,170,P.key==='night'?.16:.2);}

// ---------- stone ----------
// a wall of the quarry's blocks, square to the eye, in courses: each block its own tone, chipped, stained from its joints
function courses(c,P,x0,x1,y0,y1,seed,o){o=o||{};const r=rng(seed),ch=o.ch||22,cols=o.cols||['#474a50','#3b3e45','#53524f','#42464e','#4c4a46'];c.save();c.beginPath();c.rect(x0,y0,x1-x0,y1-y0);c.clip();c.fillStyle=K.shade(P,'#1c1815',1);c.fillRect(x0,y0,x1-x0,y1-y0);
  let j=0;for(let y=y0;y<y1;j++){const h=Math.min(ch*(.85+r()*.3),y1-y);for(let x=x0-r()*40;x<x1;){const w=ch*(1.3+r()*1.5),b=K.shade(P,cols[(r()*cols.length)|0],.9+.25*r());c.fillStyle=lin(c,0,y,0,y+h,[[0,K.jm(b,P.light,P.lightA*.26)],[.2,b],[1,mix(b,'#000000',.2)]]);c.fillRect(x+.9,y+.9,w-1.8,h-1.8);
      if(r()<.4){c.fillStyle=rgba('#000000',.14);c.fillRect(x+w*(.2+r()*.5),y+3,1.5,h*.5);}if(r()<.24){c.fillStyle=rgba(K.shade(P,'#4c5a38'),.34);K.blob(c,x+w*r(),y+h,4+r()*9,2+r()*4,r,8);c.fill();}x+=w;}y+=h;}
  for(let i=0;i<(x1-x0)/46;i++){const x=lerp(x0,x1,r()),h=(y1-y0)*(.3+r()*.6);c.fillStyle=lin(c,0,y0,0,y0+h,[[0,rgba('#0a0807',.26)],[1,rgba('#0a0807',0)]]);c.fillRect(x,y0,3+r()*9,h);}
  c.fillStyle=lin(c,0,y1-26,0,y1,[[0,rgba('#000000',0)],[1,rgba('#000000',.4)]]);c.fillRect(x0,y1-26,x1-x0,26);c.restore();}
// setts and flags in the floor's plane: rows across, each stone its own tone, worn pale along the ways
function paving(c,P,x0,x1,d0,d1,seed,o){o=o||{};const r=rng(seed),rh=o.rh||15,cols=o.cols||['#4b463e','#3f4148','#544d43','#474950','#3a3c42','#4e453a'];c.fillStyle=K.shade(P,'#1f1a16',1);c.fillRect(x0,d0,x1-x0,d1-d0);
  for(let d=d0;d<d1;){const h=rh*(.85+r()*.35);for(let x=x0-r()*30;x<x1;){const w=(o.w||30)*(.7+r()*.7);const v=o.worn?clamp(o.worn(x+w/2,d+h/2),0,1):.3;let b=K.shade(P,cols[(r()*cols.length)|0],.95);b=K.jm(b,P.dirt[0],.18+.3*r());b=K.jm(b,P.light,P.lightA*(.08+.34*v));
      c.fillStyle=b;c.fillRect(x+.8,d+.8,w-1.5,h-1.5);c.fillStyle=rgba(P.light,.04+.12*P.lightA*v);c.fillRect(x+1.4,d+h-2.4,w-3,1.2);if(r()<.12){c.fillStyle=rgba('#000000',.2);c.fillRect(x+w*r()*.8,d+1,1.6,h-2);}x+=w;}d+=h;}}
// standing water in the plane: the bright sky in it, dark at its near edge, a lamp's or the sign's colours drawn down it
function pool(c,P,x,d,rx,seed,cols){const r=rng(seed),ry=rx*.42;c.fillStyle=rgba('#07090c',.5);K.blob(c,x,d-1.5,rx*1.06,ry*1.1,r,12);c.fill();const r2=rng(seed);c.save();K.blob(c,x,d,rx,ry,r2,12);c.clip();const up=P.key==='night'?'#1c2030':P.key==='dusk'?'#6a464e':'#5e6668',lo=P.key==='night'?'#0c0e14':P.key==='dusk'?'#2a222e':'#22282e';
  c.fillStyle=lin(c,0,d-ry,0,d+ry,[[0,K.jm(lo,up,.35)],[1,up]]);c.fillRect(x-rx*1.2,d-ry*1.3,rx*2.4,ry*2.6);for(let i=0;i<7;i++){c.fillStyle=rgba('#0b0d10',.12+.1*r());c.fillRect(x-rx+r()*rx,d-ry+r()*ry*2,rx*(.4+r()*.8),1.6);}
  for(const [o,col,w] of cols||[]){c.fillStyle=lin(c,0,d-ry,0,d+ry,[[0,rgba(col,.16)],[1,rgba(col,dark(P)?.75:.42)]]);for(let q=-ry;q<ry;q+=3.4){const k=w*(.6+.6*r());c.fillRect(x+o-k/2+(r()-.5)*3,d+q,k,2.1);}}c.restore();}
function grit(c,P,x0,x1,d0,d1,seed,n){const r=rng(seed);for(let i=0;i<n;i++){const v=r();c.fillStyle=v<.55?rgba('#000000',.1+.14*r()):rgba(P.light,.03+.06*r()*(.4+P.lightA));c.fillRect(lerp(x0,x1,r()),lerp(d0,d1,r()),1+r()*2.6,.8+r()*1.6);}}

// ---------- the floors, front to back ----------
function floors(c,P){const G=L(),Lo=G.low,St=G.steps,r=rng(401),wet=P.key==='night'?'#ffb878':K.jm(P.air[0],P.light,.5);
  // the lane and the alley: setts, with dirt trodden over them toward the edges
  c.save();plane(c,0);c.beginPath();c.rect(X0,-74,X1-X0,280);c.rect(X0,200,646-X0,208);c.clip();
  paving(c,P,X0,X1,-74,470,411,{worn:(x,d)=>Math.exp(-Math.pow((d-60-Math.sin(x*.008)*20)/52,2))});
  for(const [x,d,rx,ry] of [[-60,170,150,50],[108,320,60,90],[610,140,90,30],[1010,100,120,60],[250,-40,120,22]]){c.fillStyle=rgba(P.dirt[0],.5);K.blob(c,x,d,rx,ry,r,14);c.fill();c.fillStyle=rgba(P.dirt[1],.4);K.blob(c,x+10,d-4,rx*.7,ry*.6,r,12);c.fill();}
  grit(c,P,X0,X1,-74,460,412,1500);
  // the quarry's rails along it, a run-off past the porch; the setts broken out between them and filled with ash
  const rails=(pts)=>{for(const [o,w,col] of [[0,34,rgba('#0c0a09',.26)]]){c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();}
    for(const o of [-13,13]){c.strokeStyle=rgba('#000000',.55);c.lineWidth=5;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]+o-1):c.moveTo(p[0],p[1]+o-1));c.stroke();c.strokeStyle=K.jm(K.shade(P,'#5c4638'),P.light,P.lightA*.8);c.lineWidth=2.4;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]+o+1):c.moveTo(p[0],p[1]+o+1));c.stroke();}};
  rails([[X0,22],[X1,22]]);rails([[380,22],[470,40],[560,66],[660,74],[X1,74]]);
  // the gutter under the porch, running to the drop
  c.strokeStyle=rgba('#050403',.4);c.lineWidth=7;c.beginPath();c.moveTo(X0,150);c.lineTo(640,150);c.lineTo(648,96);c.lineTo(X1,96);c.stroke();c.strokeStyle=rgba(wet,.3);c.lineWidth=2;c.beginPath();c.moveTo(X0,150.5);c.lineTo(640,150.5);c.stroke();
  for(const [x,d,rr,s] of [[118,86,50,7],[430,-30,74,9],[786,44,56,11],[90,262,28,13],[560,108,44,17],[300,60,26,19],[940,-50,40,29]])pool(c,P,x,d,rr,s,x===430?[[-14,'#ffb04a',20],[16,'#ffb04a',26],[-40,'#ff5ad8',8]]:x===560?[[0,'#ffb060',16]]:x===84?[[10,'#ffb060',9]]:null);
  c.restore();
  // the quay beside the court, level with the lane
  c.save();plane(c,0);c.beginPath();c.rect(G.quay.x0,G.quay.d0,X1-G.quay.x0,-74-G.quay.d0+2);c.clip();paving(c,P,G.quay.x0,X1,G.quay.d0,-72,421,{w:40,rh:20,worn:(x,d)=>Math.exp(-Math.pow((d+150)/60,2))*.9});grit(c,P,G.quay.x0,X1,G.quay.d0,-72,422,420);c.restore();
  // the court
  c.save();plane(c,-Lo);c.beginPath();c.rect(X0,YNEAR,X1-X0,-70-YNEAR);c.clip();
  paving(c,P,X0,X1,YNEAR+Lo/PSY-20,-70,431,{w:46,rh:24,cols:['#41464c','#373c43','#4a4b4a','#3d4349','#33383f','#48453f'],worn:(x,d)=>Math.max(Math.exp(-Math.pow((x-400)/90,2)),Math.exp(-Math.pow((d+286)/34,2)))*.9});
  grit(c,P,X0,X1,YNEAR,-70,432,1300);
  for(const [x,d,rx,ry] of [[150,-240,120,40],[300,-420,70,60],[690,-300,60,40],[640,-500,160,40]]){c.fillStyle=rgba('#0a0d10',.24);K.blob(c,x,d,rx,ry,r,14);c.fill();}
  for(const [x,d,rr,s] of [[176,-226,60,21],[318,-300,40,23],[560,-520,70,25],[820,-520,60,27]])pool(c,P,x,d,rr,s,x===176?[[0,'#4a90b8',7]]:null);
  c.restore();}
// the wall that holds the lane up over the court, its coping, and the stair down through it
function terraceWall(c,P){const G=L(),Lo=G.low,St=G.steps,sh=(q,k)=>K.shade(P,q,k),r=rng(441),D=G.wall;
  const run=(x0,x1,d,seed)=>{const a=Q(x0,0,d),b=Q(x1,-Lo,d);courses(c,P,a.x,b.x,a.y,b.y,seed,{ch:24});flat(c,x0,x1,d-5,d+13,3,K.topLit(P,'#5a5248',.8));face(c,x0,x1,-5,3,d-5,sh('#4a433a',1.1));c.fillStyle=rgba(P.light,.12+.4*P.lightA);const e=Q(x0,3,d-5);c.fillRect(e.x,e.y-.6,b.x-a.x,1.5);for(let x=x0+30;x<x1;x+=46+r()*22){const p=Q(x,3,d-5),q=Q(x,3,d+13);c.strokeStyle=rgba('#000000',.34);c.lineWidth=1.5;c.beginPath();c.moveTo(p.x,p.y+7);c.lineTo(p.x,p.y);c.lineTo(q.x,q.y);c.stroke();}
    // the wall's shade on the court at its foot
    const s0=Q(x0,-Lo,d),s1=Q(x1,-Lo,d);c.fillStyle=lin(c,0,s0.y,0,s0.y+46,[[0,rgba('#05070b',.5)],[1,rgba('#05070b',0)]]);c.fillRect(s0.x-14,s0.y,s1.x-s0.x+20,46);};
  run(X0,St.x0,D,443);run(St.x1,G.quay.x0+4,D,447);run(G.quay.x0,X1,G.quay.d0,451);
  {const x=G.quay.x0,w=13,h=30;flat(c,x,x+w,G.quay.d0,D+4,h,K.topLit(P,'#5a5650',.8));poly(c,[Q(x+w,0,G.quay.d0),Q(x+w,0,D+4),Q(x+w,h,D+4),Q(x+w,h,G.quay.d0)],sh('#34332f',1.2));face(c,x,x+w,-Lo,h,G.quay.d0-5,sh('#4a4944',1));for(let q=1;q<6;q++){const p=Q(x,h,lerp(G.quay.d0,D,q/6)),e=Q(x+w,h,lerp(G.quay.d0,D,q/6));c.strokeStyle=rgba('#000000',.36);c.lineWidth=1.6;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(e.x,e.y);c.stroke();}}
  // the stair: worn treads, each edge catching the light
  const n=St.n,dd=St.run,rh=Lo/n;for(let k=0;k<n;k++){const h=-rh*k,d1=D-dd*k,d0=d1-dd;flat(c,St.x0,St.x1,d0,d1+1,h,K.jm(K.topLit(P,'#564e44',.55+.12*Math.sin(k*2.3)),P.light,.03*P.lightA*k));face(c,St.x0,St.x1,h-rh,h,d0,sh(k%2?'#3a342d':'#352f29',1.15));
    const p=Q(St.x0,h,d0);c.fillStyle=rgba(P.light,.14+.42*P.lightA);c.fillRect(p.x,p.y-.8,St.x1-St.x0,1.6);
    for(let x=St.x0+20+r()*40;x<St.x1;x+=50+r()*50){const a=Q(x,h,d0),b=Q(x,h,d1);c.strokeStyle=rgba('#000000',.28);c.lineWidth=1.5;c.beginPath();c.moveTo(a.x,a.y+rh);c.lineTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
    // worn hollow down the middle
    c.fillStyle=rgba(P.light,.05+.12*P.lightA);const m=Q(lerp(St.x0,St.x1,.5),h,d0+dd*.5);c.beginPath();c.ellipse(m.x,m.y,74,dd*.3,0,0,TAU);c.fill();}
  // its right cheek, and the balustrade's stones
  {const x=St.x1,top=[Q(x,8,D),Q(x,8,D-6)],lo=Q(x,-Lo+12,D-dd*n-4),b0=Q(x,-Lo,D-dd*n-4),b1=Q(x,-Lo,D);poly(c,[top[0],top[1],lo,b0,b1],sh('#332d27',1.3));poly(c,[Q(x-12,8,D),Q(x+3,8,D),Q(x+3,-Lo+12,D-dd*n-4),Q(x-12,-Lo+12,D-dd*n-4)],K.topLit(P,'#5a5248',.8));}
  poly(c,[Q(St.x0-3,8,D),Q(St.x0+12,8,D),Q(St.x0+12,-Lo+12,D-dd*n-4),Q(St.x0-3,-Lo+12,D-dd*n-4)],K.topLit(P,'#5a5248',.75));face(c,St.x0-3,St.x0+12,-Lo,-Lo+12,D-dd*n-4,sh('#3a342d',1.1));face(c,St.x1-12,St.x1+3,-Lo,-Lo+12,D-dd*n-4,sh('#3a342d',1.1));
  // mouths in the wall: a drain that runs, iron rings, the keeping niche with its candle stubs
  {const p=Q(610,-46,D);c.fillStyle='#070606';c.beginPath();c.arc(p.x,p.y,11,0,TAU);c.fill();c.strokeStyle=sh('#5a4232');c.lineWidth=3;c.stroke();c.fillStyle=rgba(wetCol(P),.3);c.fillRect(p.x-4,p.y+6,8,58);}
  {const p=Q(92,-86,D),w=17,h=40;c.fillStyle='#0a0807';c.beginPath();c.moveTo(p.x-w,p.y);c.lineTo(p.x-w,p.y-h+w);c.arc(p.x,p.y-h+w,w,Math.PI,0);c.lineTo(p.x+w,p.y);c.closePath();c.fill();c.strokeStyle=K.topLit(P,'#5a5248',.7);c.lineWidth=4;c.stroke();
    for(const [x,h2] of [[-10,8],[-4,12],[2,7],[8,10]]){c.fillStyle=K.shade(P,'#cfc4ac',.3);c.fillRect(p.x+x-1.6,p.y-h2,3.2,h2);}c.strokeStyle=rgba('#e8dcc4',.5);c.lineWidth=1.5;c.beginPath();for(let i=0;i<9;i++){const x=p.x+w+9+i*4.4;c.moveTo(x,p.y-24);c.lineTo(x+.6,p.y-12);}c.moveTo(p.x+w+6,p.y-14);c.lineTo(p.x+w+30,p.y-23);c.stroke();}
  // the vaults under the quay: two low doors, one lit
  for(const [x,on] of [[752,1],[868,0],[978,1]]){const p=Q(x,-Lo,G.quay.d0),w=27,h=88,lit=on?(dark(P)?1:.7):0;c.beginPath();c.moveTo(p.x-w,p.y);c.lineTo(p.x-w,p.y-h+w);c.arc(p.x,p.y-h+w,w,Math.PI,0);c.lineTo(p.x+w,p.y);c.closePath();c.fillStyle=lit?lin(c,0,p.y-h,0,p.y,[[0,'#3a1c0c'],[.5,mix('#3a1c0c','#d8843c',lit*.8)],[1,mix('#3a1c0c','#ffb25e',lit*.8)]]):'#0c0a09';c.fill();c.strokeStyle=sh('#5a5248',.9);c.lineWidth=6;c.stroke();c.strokeStyle=rgba('#000000',.3);c.lineWidth=1.5;c.stroke();
    if(!on){c.fillStyle=sh('#3a2a1e',1.1);c.save();c.clip();K.boards(c,p.x-w,p.y-h,p.x+w,p.y,{base:sh('#3e2e22',1.1),bw:11,seed:x,pal:P});c.restore();}else{c.fillStyle=rgba('#1a0e08',.85);c.fillRect(p.x-w,p.y-h,w*.5,h);c.fillRect(p.x+w*.62,p.y-h,w*.4,h);}}}
const wetCol=P=>P.key==='night'?'#8a94a8':'#cfe0e0';

// ---------- the chit house, the alley and the yard's gate ----------
function chitHouse(c,P){const G=L(),B=G.chit,sh=(q,k)=>K.shade(P,q,k),d=B.d,h=B.h,a=Q(B.x1,0,d),blue='#2f5c7c',r=rng(461);
  // its side down the alley, then its front: sheet iron over boards, Tarr's blue on every post
  poly(c,[Q(B.x1,0,d),Q(B.x1,0,B.d1),Q(B.x1,h,B.d1),Q(B.x1,h,d)],lin(c,Q(B.x1,0,d).x,0,Q(B.x1,0,B.d1).x,0,[[0,sh('#33291f',1.5)],[1,sh('#241d18',1.6)]]));
  for(let q=1;q<9;q++){const p=Q(B.x1,0,lerp(d,B.d1,q/9)),t=Q(B.x1,h,lerp(d,B.d1,q/9));c.strokeStyle=rgba('#000000',.3);c.lineWidth=1.5;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(t.x,t.y);c.stroke();}
  const f=face(c,X0,B.x1,0,h,d,sh('#3a3028'));K.boards(c,f.x,f.y,f.x+f.w,f.y+f.h,{base:sh('#40352b',1.05),bw:13,seed:463,pal:P,foot:26,rails:[f.y+24]});
  K.tin(c,f.x,f.y+f.h-64,f.w,64,{base:sh('#3e4a52',1.05),seed:465,pal:P,rust:9});
  for(const x of [B.x1-6,B.x1-118]){const p=face(c,x-6,x+6,0,h,d-3,sh(blue,.85));c.fillStyle=rgba(P.light,.1+.3*P.lightA);c.fillRect(p.x+p.w-2,p.y,2,p.h);for(let y=p.y+20;y<p.y+p.h;y+=30){c.fillStyle=rgba('#7a3a18',.35);c.fillRect(p.x+2,y,4+r()*4,12);}}
  // the hatch he pays at: a barred window, a shelf, a lamp behind
  {const W0=B.hatch,p=face(c,W0.x0-4,W0.x1+4,W0.y0-4,W0.y1+4,d-2,sh('#1a1511')),q=face(c,W0.x0,W0.x1,W0.y0,W0.y1,d-2,lin(c,0,p.y,0,p.y+p.h,[[0,'#5a2e12'],[1,'#e09a4c']]));c.fillStyle='#0f0b09';for(let i=0;i<=6;i++)c.fillRect(q.x+q.w*i/6-1.3,q.y,2.6,q.h);c.fillStyle='rgba(20,12,8,.8)';c.beginPath();c.arc(q.x+q.w*.46,q.y+q.h*.62,9,0,TAU);c.fill();c.fillRect(q.x+q.w*.46-15,q.y+q.h*.72,30,q.h*.28);
    flat(c,W0.x0-10,W0.x1+10,d-18,d-2,W0.y0-6,K.topLit(P,'#5a4a3a',.9));face(c,W0.x0-10,W0.x1+10,W0.y0-11,W0.y0-6,d-18,sh('#33281f'));}
  // the roof, the board over the hatch, the main that goes out of its wall
  poly(c,[Q(X0,h+3,d-14),Q(B.x1+12,h+3,d-14),Q(B.x1+12,h+26,B.d1),Q(X0,h+26,B.d1)],lin(c,0,Q(0,h+26,B.d1).y,0,Q(0,h,d-14).y,[[0,sh('#4a3c32',.9)],[1,K.topLit(P,'#5e4a3a',.9)]]));
  for(let x=X0;x<B.x1+12;x+=9){const p=Q(x,h+3,d-14),t=Q(x,h+26,B.d1);c.strokeStyle=rgba('#000000',.22);c.lineWidth=1.5;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(t.x,t.y);c.stroke();}face(c,X0,B.x1+12,h-3,h+3,d-14,sh('#2a2119',1.1));{const e=Q(X0,h+3,d-14);c.fillStyle=rgba(P.light,.14+.5*P.lightA);c.fillRect(e.x,e.y-.6,B.x1+12-X0,1.5);}
  {const p=Q(-70,h+14,d+80);c.strokeStyle=sh('#1c1612',1.1);c.lineWidth=4;c.beginPath();for(const k of [-26,26]){c.moveTo(p.x+k,p.y+6);c.lineTo(p.x+k*.8,p.y-34);}c.moveTo(p.x-25,p.y-4);c.lineTo(p.x+22,p.y-28);c.stroke();c.fillStyle=lin(c,p.x-30,0,p.x+30,0,[[0,sh('#24343f',1.1)],[.7,sh(blue,.75)],[1,K.topLit(P,'#4a7a98',1)]]);c.fillRect(p.x-30,p.y-94,60,62);c.fillStyle=K.topLit(P,'#5a7f94',1);c.beginPath();c.ellipse(p.x,p.y-94,30,8,0,0,TAU);c.fill();c.fillStyle=rgba('#7a3a18',.4);c.fillRect(p.x-30,p.y-50,60,4);c.fillRect(p.x+8,p.y-86,5,50);c.strokeStyle=rgba('#000000',.36);c.lineWidth=1.8;for(const y of [-80,-60,-40]){c.beginPath();c.ellipse(p.x,p.y+y,30,7,0,0,Math.PI);c.stroke();}}
  for(const [x,dd,rr] of [[8,60,15],[14,68,14],[-128,40,15]]){const p=Q(x,h+12,d+dd);c.fillStyle='#0d0c0c';c.beginPath();c.ellipse(p.x,p.y,rr,rr*.6,0,0,TAU);c.fill();c.strokeStyle=rgba(P.light,.1+.3*P.lightA);c.lineWidth=1.8;c.beginPath();c.ellipse(p.x,p.y-1,rr-1.5,rr*.52,0,Math.PI,TAU);c.stroke();c.fillStyle=K.topLit(P,'#5a4636',.7);c.beginPath();c.ellipse(p.x,p.y,rr*.45,rr*.26,0,0,TAU);c.fill();}
  for(const [x,y,w,hh,col,t] of [[-128,118,24,32,'#b8a888',.04],[-100,112,22,28,'#9a4a34',-.05],[-130,82,26,20,'#8a92a0',.02]]){const p=Q(x,y,d-3);c.save();c.translate(p.x,p.y);c.rotate(t);c.fillStyle=K.shade(P,col,.9);c.fillRect(0,0,w,hh);c.fillStyle=rgba('#1a1410',.55);c.fillRect(3,4,w-6,5);for(let q=13;q<hh-3;q+=4.4)c.fillRect(3,q,(w-6)*(.6+.4*r()),1.6);c.restore();}
  {const p=face(c,B.x1-112,B.x1-10,h-40,h-10,d-6,sh(blue,.95));c.strokeStyle=rgba('#0c1620',.7);c.lineWidth=2;c.strokeRect(p.x+1,p.y+1,p.w-2,p.h-2);ES.paint(c,'WATER BY THE CHIT',p.x+p.w/2,p.y+19,...signFit('WATER BY THE CHIT',9.6,p.w-12,'#dcd2ba'));}
  // the big main out of the wall, along the front and down into the ground
  {const y=Q(0,30,d-12).y,x0=Q(X0,0,d-12).x,x1=Q(B.x1-20,0,d-12).x;c.fillStyle=lin(c,0,y-9,0,y+9,[[0,K.topLit(P,'#5c4636',.9)],[.4,sh('#4a382c')],[1,sh('#1a1410',1.2)]]);c.fillRect(x0,y-9,x1-x0,18);c.beginPath();c.arc(x1,y,9,-Math.PI/2,Math.PI/2);c.fill();for(let x=x0+16;x<x1;x+=52){c.fillStyle=sh('#2a201a',1.1);c.fillRect(x,y-11,7,22);c.fillStyle=rgba(P.light,.1+.3*P.lightA);c.fillRect(x,y-11,7,1.5);}}}
function signFit(t,size,w,col,o){const f=ES.fit(t,size,w,Object.assign({hand:'works'},o||{}));return[f.size,col,Object.assign({hand:'works',x:f.x},o||{})];}
function alley(c,P){const G=L(),A=G.alley,sh=(q,k)=>K.shade(P,q,k),d=A.gate,h=96;
  // past the fence: the yard's own things over it, the woodshed's end, smoke; then the fence and the gate, a lamp on its post
  {const p=Q(A.x0-6,0,d+20);K.facade(c,P,{x0:p.x+4,x1:p.x+74,top:p.y-150,base:p.y,seed:23,col:'#3a2f28',wins:[[40,24,14,12]],hz:.16,tip:-4});}
  const f=face(c,A.x0-4,A.x1+12,0,h,d,sh('#3a2c20'));K.boards(c,f.x,f.y,f.x+f.w,f.y+f.h,{base:sh('#433325',1.1),bw:12,seed:471,pal:P,foot:16,rails:[f.y+14,f.y+f.h-22]});
  const g=face(c,A.x0+26,A.x0+92,0,h-8,d-3,sh('#4a3827',1.05));K.boards(c,g.x,g.y,g.x+g.w,g.y+g.h,{base:sh('#523e2b',1.02),bw:11,seed:473,pal:P,foot:14});c.strokeStyle=sh('#2a1e14');c.lineWidth=5;c.beginPath();c.moveTo(g.x+3,g.y+g.h-12);c.lineTo(g.x+g.w-3,g.y+12);c.moveTo(g.x,g.y+12);c.lineTo(g.x+g.w,g.y+12);c.moveTo(g.x,g.y+g.h-12);c.lineTo(g.x+g.w,g.y+g.h-12);c.stroke();
  for(const x of [A.x0+22,A.x0+96]){const p=face(c,x-5,x+5,0,122,d-5,sh('#33261b',1.1));c.fillStyle=rgba(P.light,.12+.4*P.lightA);c.fillRect(p.x+p.w-1.6,p.y,1.6,p.h);}
  const l=Q(A.x0+22,132,d-6);K.lantern(c,P,l.x,l.y-6,1.4,true);
  // crates and kegs down the bar's side of it
  K.box(c,P,A.x1-34,286,30,24,30,'#4a3a2a');K.box(c,P,A.x1-30,318,26,22,26,'#3e3226');}

// ---------- the Sump ----------
function sump(c,P){const G=L(),B=G.sump,F=B.front,sh=(q,k)=>K.shade(P,q,k),r=rng(481),d=B.d,LA=P.lightA,mid=(B.d+B.d1)/2;
  // the side by the terrace: boards going away, a small lit window
  poly(c,[Q(B.x1,0,d),Q(B.x1,0,B.d1),Q(B.x1,B.eave,B.d1),Q(B.x1,B.ridge,mid),Q(B.x1,B.eave,d)],lin(c,Q(B.x1,0,d).x,0,Q(B.x1,0,B.d1).x,0,[[0,K.jm(sh('#46382b'),P.light,LA*.5)],[1,K.jm(sh('#3a2e25'),P.light,LA*.3)]]));
  for(let q=1;q<10;q++){const dd=lerp(d,B.d1,q/10),p=Q(B.x1,0,dd),t=Q(B.x1,B.eave,dd);c.strokeStyle=rgba('#000000',.28);c.lineWidth=1.5;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(t.x,t.y);c.stroke();}
  poly(c,[Q(B.x1,66,d+52),Q(B.x1,66,d+92),Q(B.x1,122,d+92),Q(B.x1,122,d+52)],lin(c,0,140,0,220,[[0,'#8a4818'],[1,'#ffb25e']]));
  // the roof: two slopes of tin, sheet by sheet, the ridge between them; the hay he came down in, Dob's lofts along the ridge
  const slope=(d0,h0,d1,h1,k)=>{poly(c,[Q(B.x0-10,h0,d0),Q(B.x1+12,h0,d0),Q(B.x1+12,h1,d1),Q(B.x0-10,h1,d1)],sh('#2a221c'));for(let x=B.x0-10;x<B.x1+12;){const w=Math.min(26+r()*16,B.x1+12-x),cc=K.jm(K.topLit(P,K.TINC[(r()*K.TINC.length)|0],k),P.dirt[1],.1);poly(c,[Q(x+.8,h0,d0),Q(x+w-.8,h0,d0),Q(x+w-.8,h1,d1),Q(x+.8,h1,d1)],cc);
      for(let q=x+5;q<x+w-2;q+=6){const a=Q(q,h0,d0),b=Q(q,h1,d1);c.strokeStyle=rgba('#000000',.16);c.lineWidth=1.5;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}if(r()<.4){const a=Q(x+w*.5,lerp(h0,h1,.7),lerp(d0,d1,.7));c.fillStyle=rgba('#7a3a18',.4);K.blob(c,a.x,a.y,8+r()*8,5+r()*8,r,8);c.fill();}x+=w;}};
  slope(mid,B.ridge,B.d1,B.eave,.35);slope(d-12,B.eave+3,mid,B.ridge,1);
  {const a=Q(B.x0-10,B.ridge+2,mid),b=Q(B.x1+12,B.ridge+2,mid);c.strokeStyle=K.topLit(P,'#6a5442',1);c.lineWidth=4;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
  {const p=Q(506,B.ridge-2,mid+6);c.fillStyle=K.shade(P,'#a8843e',.5);K.blob(c,p.x,p.y-8,58,21,r,15);c.fill();c.fillStyle=K.jm(K.shade(P,'#c8a050',.35),P.light,LA*.6);K.blob(c,p.x+8,p.y-14,42,13,r,13);c.fill();c.lineCap='round';for(let i=0;i<150;i++){const a=r()*TAU,k=Math.sqrt(r()),x=p.x+Math.cos(a)*56*k,y=p.y-8+Math.sin(a)*19*k,an=r()*TAU;c.strokeStyle=rgba(r()<.5?'#e0c070':'#6a4e22',.7);c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(an)*7,y+Math.sin(an)*4);c.stroke();}c.lineCap='butt';}
  for(let i=0;i<3;i++){const p=Q(262+i*40,B.ridge-3,mid+4);c.fillStyle=sh('#4a3a2c',1);c.fillRect(p.x-18,p.y-26,36,28);c.fillStyle=K.topLit(P,'#6a5442',1);poly(c,[{x:p.x-22,y:p.y-26},{x:p.x,y:p.y-36},{x:p.x+22,y:p.y-26}]);c.fill();c.fillStyle='#0c0a08';for(let q=0;q<3;q++){c.beginPath();c.arc(p.x-10+q*10,p.y-13,3,0,TAU);c.fill();}c.fillStyle=rgba(P.light,.1+.3*LA);c.fillRect(p.x-18,p.y-5,36,1.6);}
  {const q=Q(208,B.ridge+36,mid),b=Q(208,B.ridge-6,mid-10);c.fillStyle=lin(c,q.x-6,0,q.x+6,0,[[0,sh('#171312',1)],[1,K.topLit(P,'#4a3c34',.8)]]);c.fillRect(q.x-6,q.y,12,b.y-q.y);c.fillStyle=sh('#221b18',1);c.fillRect(q.x-10,q.y-4,20,6);c.fillRect(q.x-9,q.y+20,18,4);}
  // the front wall: old boards, patched
  const f=face(c,B.x0,B.x1,0,B.eave,d,sh('#3e3126'));K.boards(c,f.x,f.y,f.x+f.w,f.y+f.h,{base:sh('#4a3b2d',1),bw:13,seed:483,pal:P,foot:30,rails:[f.y+90]});
  for(const [x,h,w,hh] of [[176,20,44,60],[600,8,38,86],[196,120,26,40]]){const p=Q(x,h+hh,d);K.tin(c,p.x,p.y,w,hh,{base:sh('#4e463e'),seed:x,pal:P,rust:3});}
  // the false front over it: taller than the house, a stepped head, the board for the name
  {const p=Q(F.x0,F.h,d-2),w=F.x1-F.x0,h=F.h-ROOF.h1+14,st=16,hx=[[0,st],[46,st],[46,0],[w-46,0],[w-46,st],[w,st]].map(([x,y])=>({x:p.x+x,y:p.y+y}));c.save();poly(c,[...hx,{x:p.x+w,y:p.y+h},{x:p.x,y:p.y+h}]);c.fillStyle=sh('#33271d');c.fill();c.clip();
    K.boards(c,p.x,p.y,p.x+w,p.y+h,{base:sh('#4e3c2b',.95),bw:15,seed:487,pal:P,foot:12});c.fillStyle=lin(c,0,p.y,0,p.y+h,[[0,rgba(P.light,.16*LA*2)],[.4,rgba(P.light,0)]]);c.fillRect(p.x,p.y,w,h);c.restore();
    c.strokeStyle=K.topLit(P,'#5e4a38',1);c.lineWidth=5;c.lineJoin='miter';c.beginPath();hx.forEach((q,i)=>i?c.lineTo(q.x,q.y+1):c.moveTo(q.x,q.y+1));c.stroke();c.strokeStyle=rgba('#000000',.4);c.lineWidth=1.8;c.beginPath();hx.forEach((q,i)=>i?c.lineTo(q.x,q.y+4.4):c.moveTo(q.x,q.y+4.4));c.stroke();}
  // the two windows of the room over the bar, either side of the sign
  for(const x of [F.x0+32,F.x1-32]){const p=face(c,x-17,x+17,F.h-66,F.h-30,d-3,sh('#1c1410'));c.fillStyle=lin(c,0,p.y,0,p.y+p.h,[[0,'#6a3412'],[1,x<400?'#e8a050':'#8a5020']]);c.fillRect(p.x+3,p.y+3,p.w-6,p.h-6);c.fillStyle=sh('#1c1410');c.fillRect(p.x+p.w/2-1.2,p.y,2.4,p.h);c.fillRect(p.x,p.y+p.h/2-1.2,p.w,2.4);c.fillStyle='rgba(70,24,16,.8)';c.fillRect(p.x+3,p.y+3,7,p.h-6);c.fillStyle=K.topLit(P,'#5a4838',.9);c.fillRect(p.x-3,p.y+p.h,p.w+6,3);}
  sign(c,P);
  // the long window, the bar's own light through it and heads along the bar; the doors
  {const W0=B.window,p=face(c,W0.x0-5,W0.x1+5,W0.y0-5,W0.y1+5,d-3,sh('#1e1610')),q=face(c,W0.x0,W0.x1,W0.y0,W0.y1,d-3,lin(c,0,p.y,0,p.y+p.h,[[0,'#7a3c14'],[.55,'#e2914a'],[1,'#ffc47a']]));c.save();c.beginPath();c.rect(q.x,q.y,q.w,q.h);c.clip();
    c.fillStyle='rgba(74,34,14,.55)';c.fillRect(q.x,q.y+4,q.w,3);for(let i=0;i<26;i++){const bx=q.x+6+i*q.w/26,bh=7+r()*8;c.fillStyle=['rgba(40,60,40,.7)','rgba(90,40,16,.7)','rgba(50,30,20,.7)'][(r()*3)|0];c.fillRect(bx,q.y+18-bh,4,bh);}
    c.fillStyle='rgba(30,14,8,.86)';for(const [u,s,hat] of [[.08,1,0],[.2,1.1,1],[.36,.92,0],[.47,1.05,1],[.7,1,0],[.84,1.12,1]]){const x=q.x+q.w*u,y=q.y+q.h;c.beginPath();c.ellipse(x,y+2,17*s,26*s,0,Math.PI,0);c.fill();c.beginPath();c.arc(x,y-31*s,8.6*s,0,TAU);c.fill();if(hat){c.fillRect(x-13*s,y-36*s,26*s,3.4);c.fillRect(x-8*s,y-44*s,16*s,9*s);}}
    c.fillStyle='rgba(255,226,170,.12)';poly(c,[{x:q.x+20,y:q.y+q.h},{x:q.x+64,y:q.y},{x:q.x+92,y:q.y},{x:q.x+48,y:q.y+q.h}]);c.fill();c.restore();
    c.fillStyle=sh('#241a12');for(let i=1;i<4;i++)c.fillRect(q.x+q.w*i/4-2,q.y,4,q.h);c.fillRect(q.x,q.y+q.h*.3-1.5,q.w,3);c.fillStyle=K.topLit(P,'#5a4838',.9);c.fillRect(p.x-4,p.y+p.h,p.w+8,4);
    // a box of herbs on the sill
    c.fillStyle=sh('#3a2a1c');c.fillRect(p.x+12,p.y+p.h-9,70,10);for(let i=0;i<22;i++){c.fillStyle=K.shade(P,['#5a7040','#44582f','#6d8048'][(r()*3)|0],.6);c.beginPath();c.ellipse(p.x+15+i*3,p.y+p.h-12-r()*7,3.2,2.2+r()*3,0,0,TAU);c.fill();}}
  {const D=B.door,p=face(c,D.x-D.w/2-6,D.x+D.w/2+6,0,D.h+6,d-3,sh('#241a12')),q=face(c,D.x-D.w/2,D.x+D.w/2,0,D.h,d-3,sh('#5a2a1c',.9));K.boards(c,q.x,q.y,q.x+q.w,q.y+q.h,{base:sh('#6a3322',.9),bw:10,seed:491,pal:P,foot:26});c.fillStyle='#0c0806';c.fillRect(q.x+q.w/2-1.2,q.y,2.4,q.h);
    for(const s of [0,1]){const wx=q.x+6+s*q.w/2,wy=q.y+22,w=q.w/2-12;c.fillStyle='#1a100a';c.fillRect(wx-2,wy-2,w+4,50);c.fillStyle=lin(c,0,wy,0,wy+46,[[0,'#a85a20'],[1,'#ffc070']]);c.fillRect(wx,wy,w,46);c.fillStyle='#1a100a';c.fillRect(wx+w/2-1,wy,2,46);c.fillRect(wx,wy+22,w,2);c.fillStyle=K.shade(P,'#8a7a5a',.5);c.fillRect(q.x+q.w/2+(s?4:-7),q.y+84,3,16);}
    c.fillStyle=rgba('#ffc070',.5);c.fillRect(q.x,q.y+q.h-2,q.w,2);}
  // chalk by the door; the week's soup
  {const p=face(c,B.door.x+44,B.door.x+82,56,112,d-4,sh('#2a2119'));c.fillStyle='#14171a';c.fillRect(p.x+3,p.y+3,p.w-6,p.h-6);ES.chalk(c,'SOUP',p.x+p.w/2,p.y+18,9,{seed:5});c.strokeStyle=rgba('#ece6da',.5);c.lineWidth=1.5;c.beginPath();for(let i=0;i<4;i++){c.moveTo(p.x+7,p.y+27+i*7);c.lineTo(p.x+p.w-8-r()*9,p.y+27.6+i*7);}c.stroke();}}
// the name, in bent tube on its board, the bird beside it: as the fall sees it from above
const SIGN={};
function sign(c,P){const G=L(),B=G.sump,F=B.front,p=Q((F.x0+F.x1)/2,F.h-22,B.d-6),w=216,h=52,x=p.x-w/2,y=p.y-6;SIGN.x=p.x;SIGN.y=y+h/2;SIGN.w=w;
  c.fillStyle=rgba('#000000',.4);c.fillRect(x-5,y+4,w+4,h+3);c.fillStyle=K.shade(P,'#17100e',.4);c.fillRect(x,y,w,h);c.strokeStyle=K.topLit(P,'#4a3a2e',.8);c.lineWidth=4;c.strokeRect(x,y,w,h);
  ES.tube(c,'THE SUMP',p.x+17,y+37,24,'#ffb04a',{caps:true,hand:'works'});
  bird(c,x+27,y+27,1.25,'#ff5ad8');}
function bird(c,x,y,s,col){for(const [w,a,cc] of [[5,.3,col],[2.4,1,mix(col,'#ffffff',.55)]]){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=rgba(cc,a);c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(-13,-3);c.quadraticCurveTo(-7,-10,0,-2);c.quadraticCurveTo(8,-14,14,-9);c.moveTo(0,-2);c.quadraticCurveTo(-2,7,-9,10);c.moveTo(0,-2);c.quadraticCurveTo(5,4,3,10);c.stroke();c.restore();}}
// the porch: a boarded walk before the bar, its roof of tin on posts. The posts and the roof stand before whoever is on it: they are
// laid over him again (over(), below)
function porchFloor(c,P){const G=L(),Po=G.porch,sh=(q,k)=>K.shade(P,q,k),r=rng(501);
  flat(c,Po.x0,Po.x1,Po.d0-10,Po.d0,Po.h/2,K.topLit(P,'#54443a',.7));face(c,Po.x0,Po.x1,0,Po.h/2,Po.d0-10,sh('#2e241c',1.1));
  flat(c,Po.x0,Po.x1,Po.d0,G.sump.d,Po.h,sh('#4a3a2c'));for(let x=Po.x0;x<Po.x1;){const w=11+r()*5;poly(c,[Q(x+.7,Po.h,Po.d0),Q(Math.min(Po.x1,x+w)-.7,Po.h,Po.d0),Q(Math.min(Po.x1,x+w)-.7,Po.h,G.sump.d),Q(x+.7,Po.h,G.sump.d)],K.jm(K.topLit(P,r()<.5?'#5c4a38':'#524232',.5+.3*r()),'#000000',.1*r()));x+=w;}
  const e=face(c,Po.x0,Po.x1,Po.h/2,Po.h,Po.d0,sh('#33281f',1.1));c.fillStyle=rgba(P.light,.14+.5*P.lightA);c.fillRect(e.x,e.y-.8,e.w,1.7);
  {const x0=520,x1=606,d=204,z=Po.h;flat(c,x0,x1,d-9,d+9,z+30,K.topLit(P,'#6a5440',.9));face(c,x0,x1,z+25,z+30,d-9,sh('#33271c',1.1));for(const x of [x0+6,x1-11])face(c,x,x+5,z,z+26,d-7,sh('#2a1f16',1.2));}
  // the bar's light on the boards, under the roof's shade
  flat(c,Po.x0,Po.x1,Po.d0+8,G.sump.d,Po.h+.1,rgba('#05070b',.34));}
const ROOF={h0:202,h1:222,d0:162};
function porchRoof(c,P){const G=L(),Po=G.porch,sh=(q,k)=>K.shade(P,q,k),r=rng(511),d1=G.sump.d-2;
  // under it: the rafters' dark
  poly(c,[Q(Po.x0-6,ROOF.h0,ROOF.d0),Q(Po.x1+6,ROOF.h0,ROOF.d0),Q(Po.x1+6,ROOF.h0-16,d1),Q(Po.x0-6,ROOF.h0-16,d1)],'#0e0b0a');
  for(let x=Po.x0-8;x<Po.x1+8;){const w=Math.min(24+r()*15,Po.x1+8-x),cc=K.topLit(P,K.TINC[(r()*K.TINC.length)|0],.9);poly(c,[Q(x+.7,ROOF.h0,ROOF.d0),Q(x+w-.7,ROOF.h0,ROOF.d0),Q(x+w-.7,ROOF.h1,d1),Q(x+.7,ROOF.h1,d1)],cc);for(let q=x+5;q<x+w-2;q+=6){const a=Q(q,ROOF.h0,ROOF.d0),b=Q(q,ROOF.h1,d1);c.strokeStyle=rgba('#000000',.17);c.lineWidth=1.5;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
    if(r()<.45){const a=Q(x+w*.4,lerp(ROOF.h0,ROOF.h1,.5),lerp(ROOF.d0,d1,.5));c.fillStyle=rgba('#7a3a18',.36);K.blob(c,a.x,a.y,7+r()*9,6+r()*8,r,8);c.fill();}x+=w;}
  const e=face(c,Po.x0-8,Po.x1+8,ROOF.h0-9,ROOF.h0,ROOF.d0,sh('#2c2119',1.1));c.fillStyle=rgba(P.light,.18+.55*P.lightA);c.fillRect(e.x,e.y-1,e.w,1.8);
  for(const x of Po.posts){const p=face(c,x-5,x+5,0,ROOF.h0-6,Po.d0-4,sh('#3a2c20',1.05));c.fillStyle=rgba(P.light,.1+.4*P.lightA);c.fillRect(p.x+p.w-2,p.y,2,p.h);c.fillStyle=rgba('#000000',.3);c.fillRect(p.x,p.y,2,p.h);poly(c,[{x:p.x-14,y:p.y},{x:p.x,y:p.y},{x:p.x,y:p.y+15}],sh('#33261b',1.1));poly(c,[{x:p.x+p.w+14,y:p.y},{x:p.x+p.w,y:p.y},{x:p.x+p.w,y:p.y+15}],sh('#33261b',1.1));}
  // lanterns under its edge
  for(const x of Po.lamps){const p=Q(x,ROOF.h0-12,ROOF.d0+4);c.strokeStyle='#120e0c';c.lineWidth=1.5;c.beginPath();c.moveTo(p.x,p.y-4);c.lineTo(p.x,p.y+3);c.stroke();K.lantern(c,P,p.x,p.y+2,1.25,true);}}

// ---------- the terrace over the drop ----------
function terrace(c,P){const G=L(),T=G.terrace,sh=(q,k)=>K.shade(P,q,k),r=rng(521),h=T.h;
  // the drop under its back edge and its deck of old sleepers
  flat(c,T.x0,T.x1,T.d0-11,T.d0,h/2,K.topLit(P,'#54483c',.7));face(c,T.x0,T.x1,0,h/2,T.d0-11,sh('#2e2720',1.1));
  flat(c,T.x0,T.x1,T.d0,T.d1,h,sh('#3c3026'));for(let d=T.d0;d<T.d1;){const w=15+r()*7,d2=Math.min(T.d1,d+w);for(let x=T.x0-r()*80;x<T.x1;){const l=110+r()*120,a=Math.max(T.x0,x),b=Math.min(T.x1,x+l);if(b>a)poly(c,[Q(a+.8,h,d+.7),Q(b-.8,h,d+.7),Q(b-.8,h,d2-.7),Q(a+.8,h,d2-.7)],K.jm(K.topLit(P,['#574838','#4c3f33','#5e4e3d'][(r()*3)|0],.36+.4*r()),'#000000',.12*r()));x+=l;}d=d2;}
  const e=face(c,T.x0,T.x1,h/2,h,T.d0,sh('#33291f',1.1));c.fillStyle=rgba(P.light,.16+.5*P.lightA);c.fillRect(e.x,e.y-.8,e.w,1.7);
  // the rail along its back, rags tied on it, a coin glass on its post turned to the tower
  rail(c,P,T.x0+6,T.x1,T.d1-4,h,64,r);
  // the shade of the bar's side on it
  poly(c,[Q(T.x0,h,T.d0),Q(T.x0+40,h,T.d0),Q(T.x0+26,h,T.d1),Q(T.x0,h,T.d1)],rgba('#05070b',.3));}
function rail(c,P,x0,x1,d,h,hh,r){const sh=(q,k)=>K.shade(P,q,k);c.lineCap='butt';for(let x=x0;x<=x1;x+=58){const p=face(c,x-2.6,x+2.6,h,h+hh+4,d,sh('#2a211a',1.1));c.fillStyle=rgba(P.light,.1+.4*P.lightA);c.fillRect(p.x+p.w-1.5,p.y,1.5,p.h);}
  for(const q of [hh,hh*.5]){const a=Q(x0,h+q,d),b=Q(x1,h+q,d);c.strokeStyle=sh('#33291f',1.1);c.lineWidth=4;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();c.strokeStyle=rgba(P.light,.14+.45*P.lightA);c.lineWidth=1.5;c.beginPath();c.moveTo(a.x,a.y-2);c.lineTo(b.x,b.y-2);c.stroke();}
  for(let i=0;i<7;i++){const p=Q(lerp(x0,x1,.08+.84*r()),h+hh,d);c.fillStyle=sh(K.CLOTH[(r()*K.CLOTH.length)|0],.6);poly(c,[{x:p.x,y:p.y},{x:p.x+5,y:p.y},{x:p.x+7+r()*3,y:p.y+15+r()*8},{x:p.x+1,y:p.y+12+r()*6}]);c.fill();}}
// the wall of the Pit at the right: rock going up out of the picture, the shuttered mouth of the old haulage tunnel in it
function cliff(c,P,y0){const r=rng(541),d=92,p=Q(1016,0,d),sh=(q,k)=>K.shade(P,q,k);const edge=[];for(let y=p.y+6;y>y0-30;y-=26)edge.push({x:p.x+(p.y-y)*.05+Math.sin(y*.031)*11+(r()-.5)*13,y});
  c.save();c.beginPath();c.moveTo(X1+20,p.y+6);edge.forEach(q=>c.lineTo(q.x,q.y));c.lineTo(X1+20,y0-30);c.closePath();c.fillStyle=lin(c,p.x,0,X1,0,[[0,K.jm(sh('#54473a'),P.light,P.lightA*.28)],[.3,sh('#463b31')],[1,sh('#2a231d',1.2)]]);c.fill();c.clip();
  for(let i=0;i<190;i++){const x=p.x-10+r()*(X1-p.x+20),y=lerp(p.y,y0,r()),w=14+r()*46,h=10+r()*34;c.fillStyle=r()<.55?rgba('#0c0a09',.08+.13*r()):rgba(P.light,(.03+.09*r())*(.3+P.lightA*1.6));c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y-h*.3);c.lineTo(x+w*.86,y+h*.6);c.lineTo(x+w*.1,y+h*.5);c.closePath();c.fill();}
  c.restore();c.strokeStyle=rgba(P.light,.1+.4*P.lightA);c.lineWidth=1.8;c.beginPath();edge.forEach((q,i)=>i?c.lineTo(q.x+1,q.y):c.moveTo(q.x+1,q.y));c.stroke();
  // the haulage tunnel, boarded up, the rails running under the boards
  const a=Q(1050,0,d),w=92,h=150;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x,a.y-h+w/2);c.arc(a.x+w/2,a.y-h+w/2,w/2,Math.PI,0);c.lineTo(a.x+w,a.y);c.closePath();c.fillStyle='#080706';c.fill();c.strokeStyle=sh('#5a5046',.9);c.lineWidth=9;c.stroke();for(const [y,t] of [[34,.03],[70,-.05],[104,.02]]){c.save();c.translate(a.x+w/2,a.y-y);c.rotate(t);c.fillStyle=sh('#4a3828',1);c.fillRect(-w/2-8,-7,w+16,14);c.fillStyle=rgba(P.light,.1+.3*P.lightA);c.fillRect(-w/2-8,-7,w+16,1.5);c.restore();}}
// the foot of the stair to the Shelf, on the quay: cut stone climbing to the right along the wall, a board on a post
function stairFoot(c,P){const G=L(),S0=G.up,sh=(q,k)=>K.shade(P,q,k),r=rng(551);
  for(let x=S0.x1+130;x>=S0.x0-1;x-=S0.run){const k=Math.round((x-S0.x0)/S0.run),h=S0.rise*(k+1);if(k<0)continue;{const l=Q(x,h,S0.d0),q=Q(x+S0.run,h,S0.d0),cc=K.topLit(P,k%2?'#5c564c':'#55524c',.6+.1*r());flat(c,x,x+S0.run,S0.d0,S0.d1,h,lin(c,l.x,0,q.x,0,[[0,K.jm(cc,P.light,P.lightA*.9)],[.12,K.jm(cc,P.light,P.lightA*.2)],[.6,cc],[1,mix(cc,'#05070a',.62)]]));}const f=Q(x,h,S0.d0),b=Q(x+S0.run,0,S0.d0);c.fillStyle=sh(k%2?'#3c362f':'#36302a',1.1);c.fillRect(f.x,f.y,b.x-f.x+.6,b.y-f.y);c.fillStyle=rgba(P.light,.12+.4*P.lightA);c.fillRect(f.x,f.y-.8,b.x-f.x,1.6);c.strokeStyle=rgba('#0a0b0e',.6);c.lineWidth=1.6;c.beginPath();const t=Q(x,h,S0.d1),t0=Q(x,h,S0.d0);c.moveTo(t.x,t.y);c.lineTo(t0.x,t0.y);c.stroke();}
  courseFace(c,P,S0);
  c.strokeStyle=sh('#1c1613',1.1);c.lineWidth=4;c.beginPath();for(let k=0;S0.x0+k*S0.run<=S0.x1+130;k+=2){const p=Q(S0.x0+k*S0.run+8,S0.rise*(k+1),S0.d0+3);c.moveTo(p.x,p.y);c.lineTo(p.x,p.y-66);}c.stroke();{const a=Q(S0.x0+8,S0.rise+66,S0.d0+3),b=Q(S0.x0+8+S0.run*10,S0.rise*11+66,S0.d0+3);for(const o of [0,30]){c.lineWidth=4.4;c.strokeStyle=sh('#241c17',1.1);c.beginPath();c.moveTo(a.x-10,a.y+o+3.6);c.lineTo(b.x,b.y+o);c.stroke();c.lineWidth=1.5;c.strokeStyle=rgba(P.light,.14+.45*P.lightA);c.beginPath();c.moveTo(a.x-10,a.y+o+1.4);c.lineTo(b.x,b.y+o-2.2);c.stroke();}}}
function courseFace(c,P,S0){const a=Q(S0.x0,0,S0.d0);c.save();c.beginPath();c.moveTo(a.x,a.y);for(let k=0;S0.x0+k*S0.run<=S0.x1+130;k++){const p=Q(S0.x0+k*S0.run,S0.rise*(k+1),S0.d0);c.lineTo(p.x,p.y+3);c.lineTo(p.x+S0.run,p.y+3);}c.lineTo(X1+20,a.y);c.closePath();c.clip();courses(c,P,a.x,X1+20,a.y-120,a.y,553,{ch:20});c.restore();}
// the board that says where the stair goes, on its post before the first step
function wayPost(c,P){const G=L(),S0=G.up,sh=(q,k)=>K.shade(P,q,k),x=S0.x0-58,d=S0.d0-22,p=face(c,x-4,x+4,0,168,d,sh('#33271c',1.1));c.fillStyle=rgba(P.light,.1+.4*P.lightA);c.fillRect(p.x+p.w-1.6,p.y,1.6,p.h);const b={x:p.x-34,y:p.y+8,w:92,h:27};poly(c,[{x:b.x,y:b.y},{x:b.x+b.w-12,y:b.y},{x:b.x+b.w,y:b.y+b.h/2},{x:b.x+b.w-12,y:b.y+b.h},{x:b.x,y:b.y+b.h}],sh('#54402c',.9));c.strokeStyle=sh('#1e150e');c.lineWidth=2;c.stroke();ES.paint(c,'THE SHELF',b.x+b.w/2-6,b.y+18,...signFit('THE SHELF',12,b.w-22,'#e0d2ae'));
  const b2={x:p.x-54,y:p.y+42,w:84,h:23};poly(c,[{x:b2.x+10,y:b2.y},{x:b2.x+b2.w,y:b2.y},{x:b2.x+b2.w,y:b2.y+b2.h},{x:b2.x+10,y:b2.y+b2.h},{x:b2.x,y:b2.y+b2.h/2}],sh('#4a3827',.9));c.strokeStyle=sh('#1e150e');c.lineWidth=2;c.stroke();ES.paint(c,'THE COURT',b2.x+b2.w/2+4,b2.y+15,...signFit('THE COURT',9.6,b2.w-22,'#d4c49e'));}

// ---------- the court ----------
// the cistern: the Pit's old water, green, free to anyone who will drink it
function cistern(c,P){const G=L(),C0=G.cistern,Lo=G.low,h=C0.h,sh=(q,k)=>K.shade(P,q,k),r=rng(561),zz=-Lo;
  const o=(x,hh,d)=>Q(x,zz+hh,d);poly(c,[o(C0.x0-6,0,C0.d0-8),o(C0.x1+14,0,C0.d0-8),o(C0.x1+14,0,C0.d1+6),o(C0.x0-6,0,C0.d1+6)],rgba('#04060a',.34));
  const w=20,a=o(C0.x0,h,C0.d0),b=o(C0.x1,0,C0.d0);poly(c,[o(C0.x1,0,C0.d0),o(C0.x1,0,C0.d1),o(C0.x1,h,C0.d1),o(C0.x1,h,C0.d0)],sh('#2e2923',1.3));courses(c,P,a.x,b.x,a.y,b.y,563,{ch:19});
  poly(c,[o(C0.x0,h,C0.d0),o(C0.x1,h,C0.d0),o(C0.x1,h,C0.d1),o(C0.x0,h,C0.d1)],K.topLit(P,'#5e564b',.75));
  for(let x=C0.x0+34;x<C0.x1;x+=40+r()*16){for(const [d0,d1] of [[C0.d0,C0.d0+w],[C0.d1-w,C0.d1]]){const p=o(x,h,d0),q=o(x,h,d1);c.strokeStyle=rgba('#000000',.32);c.lineWidth=1.5;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.stroke();}}
  const W0=[o(C0.x0+w,h,C0.d0+w),o(C0.x1-w,h,C0.d0+w),o(C0.x1-w,h,C0.d1-w),o(C0.x0+w,h,C0.d1-w)];c.save();K.poly(c,W0);c.clip();
  const y0=W0[3].y,y1=W0[0].y,gr=P.key==='night'?['#0b1412','#141f1c']:P.key==='dusk'?['#2a2a2c','#4a3a34']:['#1f3a30','#5b7460'];c.fillStyle=lin(c,0,y0,0,y1,[[0,gr[0]],[1,gr[1]]]);c.fillRect(W0[0].x-4,y0-4,W0[2].x-W0[0].x+60,y1-y0+8);
  // the wall's inner face at the back, and what the water gives back: the bright sky, the lamps
  c.fillStyle=lin(c,0,y0,0,y0+18,[[0,rgba('#000000',.6)],[1,rgba('#000000',.05)]]);c.fillRect(W0[3].x-10,y0,W0[2].x-W0[3].x+20,18);
  for(let i=0;i<46;i++){const x=lerp(W0[0].x,W0[2].x,r()),y=lerp(y0+14,y1,r()),l=10+r()*44;c.fillStyle=rgba(P.key==='night'?'#ffb060':K.jm(P.air[0],P.light,.7),(P.key==='night'?.05:.07)+.12*r());c.fillRect(x,y,l,1.5+r());}
  for(let i=0;i<26;i++){c.fillStyle=rgba(K.shade(P,['#5f7a3e','#4a6434','#76904c'][(r()*3)|0],.5),.75);const x=lerp(W0[0].x,W0[1].x,r()*r()*.8),y=lerp(y0+20,y1-3,r());K.blob(c,x,y,5+r()*11,2.4+r()*4,r,8);c.fill();}
  c.restore();c.strokeStyle=rgba('#000000',.4);c.lineWidth=1.8;K.poly(c,W0);c.stroke();const e=o(C0.x0,h,C0.d0);c.fillStyle=rgba(P.light,.16+.5*P.lightA);c.fillRect(e.x,e.y-.8,C0.x1-C0.x0,1.7);
  c.fillStyle=lin(c,0,b.y-12,0,b.y,[[0,rgba('#4a5a34',0)],[1,rgba('#4a5a34',.35)]]);c.fillRect(a.x,b.y-12,b.x-a.x,12);}
// Tarr's standpipe: the only clean water on the Floor, blue as his books, a box for the chits, pails waiting in their order
function standpipe(c,P){const G=L(),S0=G.pipe,zz=-G.low,sh=(q,k)=>K.shade(P,q,k),o=(x,h,d)=>Q(x,zz+h,d),p=o(S0.x,0,S0.d),bl='#2f6288';
  poly(c,[o(S0.x-34,0,S0.d-20),o(S0.x+34,0,S0.d-20),o(S0.x+34,0,S0.d+22),o(S0.x-34,0,S0.d+22)],K.topLit(P,'#4e483f',.4));face(c,S0.x-34,S0.x+34,zz-3,zz,S0.d-20,sh('#2c2721'));
  c.fillStyle=lin(c,p.x-9,0,p.x+9,0,[[0,sh('#12283a',1)],[.6,sh(bl,.6)],[1,K.topLit(P,bl,1)]]);c.fillRect(p.x-8,p.y-122,16,122);c.fillStyle=sh('#1d3e57',.8);for(const y of [118,66,14])c.fillRect(p.x-11,p.y-y,22,7);c.beginPath();c.arc(p.x,p.y-124,10,Math.PI,0);c.fill();
  c.strokeStyle=sh(bl,.7);c.lineWidth=9;c.beginPath();c.moveTo(p.x+4,p.y-86);c.lineTo(p.x+28,p.y-86);c.quadraticCurveTo(p.x+36,p.y-86,p.x+36,p.y-74);c.stroke();c.fillStyle=sh('#8a7a4a',.7);c.fillRect(p.x+30.5,p.y-76,11,6);
  c.strokeStyle=sh('#6a2a1c',.6);c.lineWidth=3.4;c.beginPath();c.ellipse(p.x+17,p.y-98,10,4,0,0,TAU);c.moveTo(p.x+17,p.y-98);c.lineTo(p.x+17,p.y-88);c.stroke();
  const b={x:p.x-34,y:p.y-98,w:24,h:32};c.fillStyle=sh('#1a3346',.8);c.fillRect(b.x,b.y,b.w,b.h);c.fillStyle=K.topLit(P,bl,.8);c.fillRect(b.x-1.5,b.y-3,b.w+3,4);c.fillStyle='#07090b';c.fillRect(b.x+6,b.y+7,12,2.6);c.strokeStyle=rgba('#dcd2ba',.7);c.lineWidth=1.6;c.beginPath();c.moveTo(b.x+7,b.y+25);c.lineTo(b.x+7,b.y+18);c.lineTo(b.x+9.6,b.y+21);c.lineTo(b.x+12,b.y+16);c.lineTo(b.x+14.4,b.y+21);c.lineTo(b.x+17,b.y+18);c.lineTo(b.x+17,b.y+25);c.closePath();c.stroke();}
// a stall by the wall of the court: noodles, a pot on the boil, stools
function stall(c,P){const G=L(),S0=G.stall,zz=-G.low,sh=(q,k)=>K.shade(P,q,k),o=(x,h,d)=>Q(x,zz+h,d),r=rng(581),lit=dark(P)?1:.75,d=S0.d;
  poly(c,[o(S0.x0-6,0,d-14),o(S0.x1+18,0,d-14),o(S0.x1+22,0,S0.d1+4),o(S0.x0,0,S0.d1+4)],rgba('#04060a',.34));
  // the back boards and what hangs on them, lit from under the awning
  {const a=o(S0.x0,146,S0.d1),b=o(S0.x1,0,S0.d1);K.boards(c,a.x,a.y,b.x,b.y,{base:sh('#4a3626',.9),bw:12,seed:583,pal:P,foot:10});c.fillStyle=lin(c,0,a.y,0,b.y,[[0,rgba('#ffb25e',.5*lit)],[1,rgba('#ff9a4a',.1)]]);c.fillRect(a.x,a.y,b.x-a.x,b.y-a.y);
    for(let i=0;i<9;i++){const x=a.x+14+i*(b.x-a.x-24)/9;c.strokeStyle='#241710';c.lineWidth=1.5;c.beginPath();c.moveTo(x,a.y+34);c.lineTo(x,a.y+42);c.stroke();c.fillStyle=['#7a3a1c','#8a6a34','#3e4a2c','#5a2418'][i%4];c.beginPath();c.ellipse(x,a.y+50,5,9,0,0,TAU);c.fill();}
    c.fillStyle='#2a1c12';c.fillRect(a.x+6,a.y+76,b.x-a.x-12,4);for(let i=0;i<12;i++){c.fillStyle=['#c8b490','#8a5a34','#6a7a8a','#b87a3a'][(r()*4)|0];const h=9+r()*8;c.fillRect(a.x+10+i*(b.x-a.x-22)/12,a.y+76-h,8,h);}}}
function stallFront(c,P){const G=L(),S0=G.stall,zz=-G.low,sh=(q,k)=>K.shade(P,q,k),o=(x,h,d)=>Q(x,zz+h,d),r=rng(587),lit=dark(P)?1:.75,d=S0.d;
  poly(c,[o(S0.x0,74,d),o(S0.x1,74,d),o(S0.x1,74,d+26),o(S0.x0,74,d+26)],K.jm(K.topLit(P,'#6a5038',.8),'#ffb25e',.2*lit));const a=o(S0.x0,74,d),b=o(S0.x1,0,d);K.boards(c,a.x,a.y,b.x,b.y,{base:sh('#4e3626',.95),bw:12,seed:589,pal:P,foot:16});c.fillStyle=K.shade(P,'#7a2c1c',.6);c.fillRect(a.x+52,a.y+16,b.x-a.x-60,28);ES.paint(c,'NOODLES',a.x+52+(b.x-a.x-60)/2,a.y+35,...signFit('NOODLES',13,b.x-a.x-72,'#ead9b0'));
  poly(c,[o(S0.x1,0,d),o(S0.x1,0,d+26),o(S0.x1,74,d+26),o(S0.x1,74,d)],sh('#33241a',1.2));
  // the pot, bowls
  {const p=o(S0.x0+34,74,d+13);c.fillStyle='#191614';c.beginPath();c.ellipse(p.x,p.y-8,19,15,0,0,TAU);c.fill();c.fillStyle='#8a6238';c.beginPath();c.ellipse(p.x,p.y-19,16,4.6,0,0,TAU);c.fill();c.strokeStyle='#3a332e';c.lineWidth=2.4;c.stroke();STEAM.x=p.x;STEAM.y=p.y-22;}
  for(let i=0;i<4;i++){const p=o(S0.x0+72+i*17,74,d+8+(i%2)*8);c.fillStyle=['#c9bfae','#8fa0a8'][i%2];c.beginPath();c.ellipse(p.x,p.y-5,7,3,0,0,TAU);c.fill();c.beginPath();c.moveTo(p.x-7,p.y-5);c.quadraticCurveTo(p.x,p.y+5,p.x+7,p.y-5);c.fill();}
  // the awning on its two poles
  for(const x of [S0.x0+2,S0.x1-2]){const p=o(x,0,d-10);c.fillStyle=sh('#33261b',1.1);c.fillRect(p.x-3,p.y-158,6,158);}
  const y0=o(S0.x0-12,152,d-34),y1=o(S0.x1+14,152,d-34),z0=o(S0.x0-8,182,S0.d1),z1=o(S0.x1+8,182,S0.d1);K.oilcloth(c,[z0,z1,y1,y0],{pal:P,base:sh('#6e3a24',.7),seed:591,sag:5,patches:4});
  for(let i=0;i<9;i++){const x=lerp(y0.x,y1.x,i/9),w=(y1.x-y0.x)/9;c.fillStyle=i%2?sh('#6e3a24',.8):sh('#a08a5e',.7);c.beginPath();c.moveTo(x,y0.y-1);c.lineTo(x+w,y0.y-1);c.lineTo(x+w,y0.y+8);c.quadraticCurveTo(x+w/2,y0.y+17,x,y0.y+8);c.closePath();c.fill();}
  for(const u of [.24,.76]){const x=lerp(y0.x,y1.x,u);K.lantern(c,P,x,y0.y+12,1.2,true);}
  for(const x of [S0.x0+26,S0.x0+78,S0.x0+124]){const p=o(x,0,d-34);c.fillStyle=rgba('#000000',.3);c.beginPath();c.ellipse(p.x+2,p.y,14,5,0,0,TAU);c.fill();c.strokeStyle=sh('#2a1d14',1.1);c.lineWidth=3;c.beginPath();for(const k of [-8,0,8]){c.moveTo(p.x+k*.7,p.y-38);c.lineTo(p.x+k,p.y);}c.stroke();c.fillStyle=K.topLit(P,'#6a4e36',.9);c.beginPath();c.ellipse(p.x,p.y-39,12,4.6,0,0,TAU);c.fill();}}
const STEAM={x:0,y:0};
// a bucket off the digger's wheel, a house for children now: iron teeth, a door cut in it, a chimney
function den(c,P){const G=L(),D=G.den,zz=-G.low,o=(x,h,d)=>Q(x,zz+h,d),sh=(q,k)=>K.shade(P,q,k),r=rng(601),a=o(D.x0,0,D.d0),w=D.x1-D.x0,h=D.h,lit=dark(P)?1:.7;
  poly(c,[o(D.x0-8,0,D.d0-8),o(D.x1+22,0,D.d0-8),o(D.x1+26,0,D.d1+6),o(D.x0,0,D.d1+6)],rgba('#04060a',.36));
  const sx=(D.d1-D.d0)*PSX,sy=(D.d1-D.d0)*PSY,pts=[[0,0],[-6,-h*.44],[8,-h*.8],[34,-h],[w-20,-h*.98],[w+2,-h*.7],[w+4,-h*.3],[w-4,0]].map(q=>({x:a.x+q[0],y:a.y+q[1]}));
  // its far lip behind, then its side, then the shell
  poly(c,[pts[3],pts[4],{x:pts[4].x+sx,y:pts[4].y-sy},{x:pts[3].x+sx,y:pts[3].y-sy}],K.topLit(P,'#7a4628',.75));poly(c,[pts[4],pts[5],{x:pts[5].x+sx,y:pts[5].y-sy},{x:pts[4].x+sx,y:pts[4].y-sy}],K.topLit(P,'#6a3c24',.55));poly(c,[pts[5],pts[6],pts[7],{x:pts[7].x+sx,y:pts[7].y-sy},{x:pts[6].x+sx,y:pts[6].y-sy},{x:pts[5].x+sx,y:pts[5].y-sy}],sh('#43281a',1.2));
  c.beginPath();c.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++)c.lineTo(pts[i].x,pts[i].y);c.closePath();c.fillStyle=lin(c,a.x,0,a.x+w,0,[[0,sh('#3c2318',1.1)],[.5,sh('#5e3420',.9)],[1,K.topLit(P,'#6e4028',.7)]]);c.fill();c.save();c.clip();
  for(let i=0;i<46;i++){c.fillStyle=rgba(r()<.5?'#8a4a22':'#140c08',.12+.2*r());K.blob(c,a.x+r()*w,a.y-r()*h,4+r()*16,3+r()*12,r,9);c.fill();}
  c.strokeStyle=rgba('#120a06',.5);c.lineWidth=2.4;c.beginPath();c.moveTo(a.x-8,a.y-h*.62);c.lineTo(a.x+w+8,a.y-h*.56);c.moveTo(a.x-8,a.y-h*.2);c.lineTo(a.x+w+8,a.y-h*.2);c.stroke();for(let x=8;x<w;x+=15){c.fillStyle=rgba(P.light,.12+.3*P.lightA);c.beginPath();c.arc(a.x+x,a.y-h*.6+x/w*h*.05-6,1.8,0,TAU);c.fill();}
  c.restore();c.strokeStyle=rgba('#0c0705',.6);c.lineWidth=2;c.stroke();
  // teeth along its lip
  for(let i=0;i<5;i++){const x=pts[3].x+8+i*(pts[4].x-pts[3].x-16)/4,y=lerp(pts[3].y,pts[4].y,i/4);poly(c,[{x:x-8,y:y+2},{x:x+8,y:y+2},{x:x+5,y:y-15},{x:x-1,y:y-19}],K.topLit(P,'#6e4a34',.7));c.strokeStyle=rgba('#000000',.36);c.lineWidth=1.5;c.stroke();}
  // the door hole with a curtain, a lamp inside, a ladder of rebar
  {const x=a.x+w*.4,y=a.y,dw=38,dh=66;c.fillStyle=lin(c,0,y-dh,0,y,[[0,'#5a2a10'],[1,mix('#5a2a10','#ffb25e',.7*lit)]]);c.beginPath();c.moveTo(x-dw/2,y);c.lineTo(x-dw/2,y-dh+14);c.quadraticCurveTo(x,y-dh-10,x+dw/2,y-dh+14);c.lineTo(x+dw/2,y);c.closePath();c.fill();c.strokeStyle='#1c100a';c.lineWidth=3;c.stroke();c.fillStyle=sh('#41577a',.5);poly(c,[{x:x-dw/2+2,y:y-dh+13},{x:x-2,y:y-dh+3},{x:x-7,y:y-20},{x:x-dw/2+2,y:y-10}]);c.fill();}
  for(let i=0;i<5;i++){c.strokeStyle=sh('#2a1a12',.9);c.lineWidth=3;c.beginPath();c.moveTo(a.x+w-34,a.y-14-i*17);c.lineTo(a.x+w-14,a.y-14-i*17);c.stroke();}
  ES.chalk(c,'NO GROWNUPS',a.x+w*.42,a.y-h*.68,8.6,{seed:9});
  {const x=pts[4].x+4,y=pts[4].y-10;c.fillStyle=sh('#241a14',1);c.fillRect(x,y-34,7,34);c.fillRect(x-3,y-38,13,5);DENP.x=x+3;DENP.y=y-38;}}
const DENP={x:0,y:0};
// the foot of the picture: the low wall along the court's near side
function kerb(c,P){const G=L(),zz=-G.low,d=G.z0-34;const a=Q(X0,zz+24,d),b=Q(X1,zz,d);flat(c,X0,X1,d,d+18,zz+24,K.topLit(P,'#4e473d',.55));courses(c,P,a.x,b.x,a.y,b.y+20,611,{ch:22});
  // the roofs of the row built against the court's far side, seen from over them: tin, tarp, a skylight, chimneys
  const r=rng(613),y=b.y+16;for(let x=X0;x<X1;){const w=90+r()*120,t=r()*14,tip=(r()-.5)*12,base=K.TINC[(r()*K.TINC.length)|0];K.poly(c,[{x:x-3,y:y+t-tip},{x:x+w+3,y:y+t+tip},{x:x+w+3,y:YFOOT+100},{x:x-3,y:YFOOT+100}]);c.fillStyle=lin(c,0,y,0,YFOOT,[[0,K.topLit(P,base,.8)],[1,K.shade(P,base,1.3)]]);c.fill();
    for(let q=x+5;q<x+w;q+=8){c.fillStyle=rgba('#000000',.2);c.fillRect(q,y+t+4,1.8,YFOOT-y);}c.fillStyle=rgba(P.light,.14+.4*P.lightA);K.poly(c,[{x:x-3,y:y+t-tip},{x:x+w+3,y:y+t+tip},{x:x+w+3,y:y+t+tip+2},{x:x-3,y:y+t-tip+2}]);c.fill();c.fillStyle=rgba('#000000',.4);c.fillRect(x+w+2,y+t,4,YFOOT-y);
    if(r()<.5){const q=x+w*.3,z=y+t+22;c.fillStyle='#1a120c';c.fillRect(q-2,z-2,36,24);c.fillStyle=lin(c,0,z,0,z+20,[[0,'#8a5020'],[1,'#e8a050']]);c.fillRect(q,z,15,20);c.fillRect(q+17,z,15,20);}else if(r()<.6){c.fillStyle=K.shade(P,K.TARPC[(r()*K.TARPC.length)|0],.7);K.blob(c,x+w*.5,y+t+34,w*.3,16,r,10);c.fill();}
    x+=w+4;}}

// ---------- the light over it ----------
const SUNO={n:5,seed:47,k:.5};
function lightPass(c,P){const G=L(),lk=litK(P),B=G.sump,pool=(x,h,d,rr,col,a,sq)=>{const p=Q(x,h,d);K.cRad(c,p.x,p.y,4,rr,col,a*lk,sq||.42);};
  // the tower's shadow: a long cool bar lying across the lane toward us
  if(!dark(P)){c.fillStyle=lin(c,690,0,470,0,[[0,rgba('#16202c',0)],[.2,rgba('#16202c',.26)],[.8,rgba('#16202c',.26)],[1,rgba('#16202c',0)]]);c.save();c.transform(1,0,-.36,1,130,0);c.fillRect(430,130,300,1000);c.restore();}
  K.sunlight(c,P,X0,X1,-560,GB+120,SUNO);
  c.save();c.globalCompositeOperation='lighter';
  pool((B.window.x0+B.window.x1)/2,14,196,190,'#ff9a48',.3);pool(B.door.x,8,170,120,'#ffa250',.24);pool(B.door.x-6,0,110,150,'#ffb060',.16);
  for(const x of G.porch.lamps)pool(x,14,176,88,'#ffc880',.24);
  pool((B.front.x0+B.front.x1)/2,0,70,260,'#ff9c3c',.13);
  pool((G.chit.hatch.x0+G.chit.hatch.x1)/2,0,170,96,'#ffb060',.4);pool(G.alley.x0+30,0,G.alley.gate-40,44,'#ffb866',.3);
  for(const [x,d] of G.terrace.tables)pool(x,G.terrace.h,d,70,'#ffc070',.34);
  const zz=-G.low;pool((G.stall.x0+G.stall.x1)/2,zz,G.stall.d-30,160,'#ffa04c',.36);pool(752,zz,G.quay.d0-30,90,'#ff9a48',.42);pool(978,zz,G.quay.d0-30,90,'#ff9a48',.42);pool(G.den.x0+50,zz,G.den.d0-14,70,'#ffa04c',.36);pool(92,zz,G.wall-16,54,'#ffb070',.4);pool(G.up.x0-40,0,G.up.d0-24,100,'#ffb866',.4);
  c.restore();
  // toward the foot the light goes
  {const y0=Q(0,zz,-330).y,y1=YFOOT;c.fillStyle=lin(c,0,y0,0,y1,[[0,rgba('#000000',0)],[.45,rgba('#000000',dark(P)?.14:.03)],[1,rgba('#000000',dark(P)?.6:.34)]]);c.fillRect(X0,y0,X1-X0,y1-y0);}}

// ---------- the scene ----------
function shadowsOf(c,P){const G=L(),sd=K.sunDir(),lay=(x,d,w,len,dd,h)=>{const a=Q(x,h||0,d-dd),b=Q(x,h||0,d+dd),e=Q(x+sd*len,h||0,d-len*.16);c.fillStyle=lin(c,a.x,0,e.x,0,[[0,rgba('#0a0f18',.32)],[.5,rgba('#0a0f18',.16)],[1,rgba('#0a0f18',0)]]);c.beginPath();c.moveTo(a.x-sd*w,a.y);c.lineTo(e.x,e.y+3);c.lineTo(e.x,e.y-3);c.lineTo(b.x-sd*w,b.y);c.closePath();c.fill();};
  if(sd){for(const x of G.porch.posts)lay(x,G.porch.d0-4,5,150,4);for(const [x,d,rr] of G.kegs)lay(x,d,rr*.5,110,rr*.5);lay(G.up.x0-58,G.up.d0-22,4,150,4);lay(G.pipe.x,G.pipe.d,8,120,8,-G.low);}
  for(const [x,d,rr] of G.kegs){const p=Q(x,0,d);c.fillStyle=rgba('#000000',.34);c.beginPath();c.ellipse(p.x+2,p.y,rr+5,rr*.38,0,0,TAU);c.fill();}
  for(const [x,d] of G.terrace.tables){const p=Q(x,G.terrace.h,d);c.fillStyle=rgba('#000000',.34);c.beginPath();c.ellipse(p.x,p.y+2,46,17,0,0,TAU);c.fill();}}
function paint(c){const P=K.pal();far(c,P,-110);
  floors(c,P);
  alley(c,P);chitHouse(c,P);cliff(c,P,-110);terrace(c,P);sump(c,P);porchFloor(c,P);porchRoof(c,P);
  terraceWall(c,P);stairFoot(c,P);wayPost(c,P);cistern(c,P);standpipe(c,P);stall(c,P);stallFront(c,P);den(c,P);kerb(c,P);shadowsOf(c,P);
  lightPass(c,P);sign(c,P);}
// what stands before a man deep in the picture: a part of the painted layer laid over him again at its own depth
function over(d,x0,y0,x1,y1,path){return{d,over:1,draw:c=>{const Ly=SCENE_LY;if(!Ly||Ly.k!=='lane')return;const k=Ly.sc;c.save();if(path){c.beginPath();path(c);c.clip();}
  c.drawImage(Ly.cv,(x0-RC.x0)*k,(y0-RC.y0)*k,(x1-x0)*k,(y1-y0)*k,x0,y0,x1-x0,y1-y0);c.restore();}};}
const rectOver=(d,x0,x1,h0,h1,dd)=>{const a=Q(x0,h1,dd==null?d:dd),b=Q(x1,h0,dd==null?d:dd);return over(d,a.x,a.y,b.x,b.y);};
// a piece of the lane's own: after dark the lamps are on it as they are on the ground it stands on
function pieceL(key,x,y,w,h,fn){return K.piece(key,x,y,w,h,c=>{fn(c);const P=K.pal();if(dark(P)){c.globalCompositeOperation='source-atop';c.fillStyle=rgba('#ff9c50',P.key==='night'?.17:.12);c.fillRect(x,y,w,h);c.globalCompositeOperation='source-over';}});}
function tablePiece(i,x,d){const P=K.pal(),G=L(),h=G.terrace.h,p=Q(x,h,d),sh=(q,k)=>K.shade(P,q,k);return pieceL('lanetable'+i+'|'+P.key,p.x-60,p.y-92,120,104,c=>{
  // a cable drum on its end for a table, two stools, a lamp in a jar
  for(const s of [-1,1]){const q={x:p.x+s*43,y:p.y+(s<0?-3:5)};c.fillStyle=lin(c,q.x-9,0,q.x+9,0,[[0,sh('#33261b',1.2)],[1,K.topLit(P,'#54402e',.6)]]);c.fillRect(q.x-9,q.y-34,18,34);c.fillStyle=K.topLit(P,'#64503c',.9);c.beginPath();c.ellipse(q.x,q.y-34,11,4.4,0,0,TAU);c.fill();c.strokeStyle=rgba('#000000',.36);c.lineWidth=1.5;c.stroke();}
  c.fillStyle=sh('#4a3828',1.1);c.beginPath();c.ellipse(p.x,p.y-1,27,9.6,0,0,TAU);c.fill();c.fillStyle=lin(c,p.x-15,0,p.x+15,0,[[0,sh('#33261b',1.1)],[1,K.topLit(P,'#4c3a2a',.6)]]);c.fillRect(p.x-15,p.y-60,30,58);c.fillStyle=sh('#3a2c20',1.05);c.beginPath();c.ellipse(p.x,p.y-60,31,11.4,0,0,TAU);c.fill();c.fillStyle=K.topLit(P,'#705a44',.85);c.beginPath();c.ellipse(p.x,p.y-64,31,11.4,0,0,TAU);c.fill();c.strokeStyle=rgba('#000000',.3);c.lineWidth=1.5;c.beginPath();c.ellipse(p.x,p.y-64,9,3.2,0,0,TAU);c.stroke();c.beginPath();c.moveTo(p.x-29,p.y-62);c.lineTo(p.x+29,p.y-66);c.stroke();
  c.fillStyle=rgba('#bcd0c8',.5);c.fillRect(p.x-14,p.y-80,9,14);c.fillStyle='#ffcf86';c.fillRect(p.x-11.4,p.y-76,4,8);c.fillStyle=sh('#8a8c94',.5);c.fillRect(p.x+7,p.y-76,8,10);});}
function kegPiece(i,x,d,rr,o){const P=K.pal(),p=Q(x,0,d),h=rr*2.5;return pieceL('lanekeg'+i+'|'+P.key,p.x-rr*1.5-6,p.y-h-14,rr*3+14,h+26,c=>K.barrel(c,P,p.x,p.y,rr,h,'#6a5038',false,Object.assign({seed:700+i},o)));}
function pailPiece(i,x,d,h,col){const P=K.pal(),p=Q(x,h,d);return pieceL('lanepail'+i+'|'+P.key,p.x-20,p.y-40,40,46,c=>{const sh=(q,k)=>K.shade(P,q,k);c.fillStyle=rgba('#000000',.34);c.beginPath();c.ellipse(p.x+2,p.y,15,5,0,0,TAU);c.fill();c.fillStyle=lin(c,p.x-12,0,p.x+12,0,[[0,sh(col,1.2)],[1,K.topLit(P,col,.9)]]);poly(c,[{x:p.x-9,y:p.y},{x:p.x+9,y:p.y},{x:p.x+13,y:p.y-24},{x:p.x-13,y:p.y-24}]);c.fill();c.fillStyle='#0c0e10';c.beginPath();c.ellipse(p.x,p.y-24,13,4.4,0,0,TAU);c.fill();c.strokeStyle=K.topLit(P,col,1);c.lineWidth=1.8;c.stroke();c.strokeStyle=sh('#2a2420');c.lineWidth=1.8;c.beginPath();c.arc(p.x,p.y-24,12.5,Math.PI,0);c.stroke();});}
// an ore tub left on the rails, heaped with scrap for sorting; a handcart of kindling
function tubPiece(x,d){const P=K.pal(),p=Q(x,0,d);return pieceL('lanetub|'+P.key,p.x-70,p.y-116,160,126,c=>{const sh=(q,k)=>K.shade(P,q,k),r=rng(641),w=104,D=44,sx=D*PSX,sy=D*PSY,a={x:p.x-w/2,y:p.y-14},h=58;c.fillStyle=rgba('#000000',.4);K.poly(c,[{x:a.x,y:p.y+3},{x:a.x+w,y:p.y+3},{x:a.x+w+sx+8,y:p.y-sy+3},{x:a.x+sx,y:p.y-sy+3}]);c.fill();
  for(const k of [16,w-22]){c.fillStyle='#14100e';c.beginPath();c.arc(a.x+k+3,p.y-10,12,0,TAU);c.fill();c.strokeStyle=K.topLit(P,'#5a4436',.8);c.lineWidth=3;c.stroke();c.fillStyle=sh('#4a382c');c.beginPath();c.arc(a.x+k+3,p.y-10,3.4,0,TAU);c.fill();}
  // the heap in it, the shell over it
  for(let i=0;i<30;i++){const x2=a.x+8+r()*(w+sx-16),y2=a.y-h-sy*.4-r()*22*Math.sin((x2-a.x)/(w+sx)*Math.PI);c.save();c.translate(x2,y2+4);c.rotate((r()-.5)*2);c.fillStyle=sh(K.JUNKC.concat(['#6a5a4a','#5a6a72','#7a4a2c'])[(r()*10)|0],.8);r()<.4?c.fillRect(-14,-2.4,28,5):c.fillRect(-7,-6,14,12);c.restore();}
  K.poly(c,[{x:a.x+w,y:a.y},{x:a.x+w+sx,y:a.y-sy},{x:a.x+w+sx+6,y:a.y-sy-h},{x:a.x+w+6,y:a.y-h}]);c.fillStyle=sh('#3a271c',1.2);c.fill();K.poly(c,[{x:a.x,y:a.y},{x:a.x+w,y:a.y},{x:a.x+w+6,y:a.y-h},{x:a.x-6,y:a.y-h}]);c.fillStyle=lin(c,a.x,0,a.x+w,0,[[0,sh('#422c1f',1.1)],[1,K.topLit(P,'#6a432c',.7)]]);c.fill();c.save();c.clip();for(let i=0;i<24;i++){c.fillStyle=rgba(r()<.5?'#9a5226':'#140c08',.14+.2*r());K.blob(c,a.x+r()*w,a.y-r()*h,4+r()*13,3+r()*9,r,8);c.fill();}c.restore();
  c.strokeStyle=K.topLit(P,'#6e4a34',1);c.lineWidth=4;c.beginPath();c.moveTo(a.x-7,a.y-h);c.lineTo(a.x+w+7,a.y-h);c.lineTo(a.x+w+sx+7,a.y-h-sy);c.stroke();for(const k of [.22,.78]){c.fillStyle=sh('#2c1e16',1.1);c.fillRect(a.x+w*k-3,a.y-h,6,h);}ES.chalk(c,'7',a.x+w*.5,a.y-20,18,{seed:4});});}
function cartPiece(x,d){const P=K.pal(),p=Q(x,0,d);return pieceL('lanecart|'+P.key,p.x-90,p.y-96,190,106,c=>{const sh=(q,k)=>K.shade(P,q,k),r=rng(651);c.fillStyle=rgba('#000000',.36);c.beginPath();c.ellipse(p.x,p.y+1,70,11,0,0,TAU);c.fill();const y=p.y-38;c.strokeStyle=sh('#33251a',1.1);c.lineWidth=5;c.beginPath();c.moveTo(p.x+36,y+4);c.lineTo(p.x+86,y+30);c.moveTo(p.x+34,y);c.lineTo(p.x+38,p.y);c.stroke();
  for(let i=0;i<26;i++){const w=26+r()*26;c.save();c.translate(p.x-52+r()*70,y-8-r()*26);c.rotate((r()-.5)*.3);c.fillStyle=K.topLit(P,['#6a5038','#54402e','#7a5e42'][(r()*3)|0],.7*r());c.fillRect(-4,-3,w,6);c.fillStyle=rgba('#000000',.3);c.fillRect(-4,2,w,1.5);c.restore();}
  c.strokeStyle=sh('#8a7a5a',.6);c.lineWidth=2;c.beginPath();c.moveTo(p.x-30,y-38);c.quadraticCurveTo(p.x-38,y-20,p.x-32,y+2);c.stroke();K.poly(c,[{x:p.x-64,y:y-4},{x:p.x+40,y:y-4},{x:p.x+36,y:y+9},{x:p.x-60,y:y+9}]);c.fillStyle=K.topLit(P,'#4c3a2a',.5);c.fill();c.strokeStyle='#1c130d';c.lineWidth=1.8;c.stroke();
  c.strokeStyle=sh('#3a2a1e',1);c.lineWidth=5;c.beginPath();c.arc(p.x-24,p.y-21,20,0,TAU);c.stroke();c.lineWidth=2.6;c.beginPath();for(let k=0;k<8;k++){const a=k/8*TAU+.2;c.moveTo(p.x-24,p.y-21);c.lineTo(p.x-24+Math.cos(a)*19,p.y-21+Math.sin(a)*19);}c.stroke();c.fillStyle=K.topLit(P,'#54402e',.8);c.beginPath();c.arc(p.x-24,p.y-21,4.6,0,TAU);c.fill();});}
const pics=()=>!!(E.pitPics&&E.pitPics());
let PCS=null;
function pieces(){const G=L(),B=G.sump,Po=G.porch,out=[],zz=-G.low;
  if(!PCS){PCS=[];
    // the bar over whoever is behind its corner or beside it; the chit house's side
    {const a=Q(B.x0-10,B.ridge+40,B.d),b=Q(B.x0+70,0,B.d);PCS.push(over(B.d+1,a.x,a.y-60,b.x,b.y));}
    // the porch's posts, and its roof and lanterns over a man under it
    for(const x of Po.posts){const p=Q(x,ROOF.h0-6,Po.d0-4),q=Q(x,0,Po.d0-4);PCS.push(over(Po.d0-3,p.x-6,p.y-2,q.x+6,q.y));}
    {const a=Q(Po.x0-8,ROOF.h0,ROOF.d0),b=Q(Po.x1+8,ROOF.h0-9,ROOF.d0),z0=Q(Po.x0-8,ROOF.h1,B.d-2),z1=Q(Po.x1+8,ROOF.h1,B.d-2);PCS.push(over(ROOF.d0+1,a.x-2,z0.y-2,z1.x+2,b.y+1,c=>{c.moveTo(a.x,a.y-1);c.lineTo(z0.x,z0.y);c.lineTo(z1.x,z1.y);c.lineTo(b.x,a.y-1);c.lineTo(b.x,b.y+1);c.lineTo(a.x,b.y+1);c.closePath();}));}
    // the wall's coping and the quay's edge over whoever stands in the court close under them: nothing (they are behind him). The stair
    // foot's near side over a man on it; the post
    {const S0=G.up,a=Q(S0.x0,0,S0.d0);PCS.push(over(S0.d0+2,a.x-8,a.y-190,X1,a.y,c=>{const q0=Q(S0.x0+8,S0.rise+66,S0.d0+3),q1=Q(S0.x0+8+S0.run*10,S0.rise*11+66,S0.d0+3);for(const o of [0,30]){c.moveTo(q0.x-10,q0.y+o+1);c.lineTo(q1.x,q1.y+o-3);c.lineTo(q1.x,q1.y+o+3);c.lineTo(q0.x-10,q0.y+o+7);c.closePath();}for(let k=0;S0.x0+k*S0.run<=S0.x1+130;k+=2){const p=Q(S0.x0+k*S0.run+8,S0.rise*(k+1),S0.d0+3);c.rect(p.x-2,p.y-66,4,66);}(c=>{c.moveTo(a.x,a.y);for(let k=0;S0.x0+k*S0.run<=S0.x1+130;k++){const p=Q(S0.x0+k*S0.run,S0.rise*(k+1),S0.d0);c.lineTo(p.x,p.y);c.lineTo(p.x+S0.run,p.y);}c.lineTo(X1,a.y);c.closePath();})(c);}));
      const p=Q(S0.x0-58,168,S0.d0-22),q=Q(S0.x0-58,0,S0.d0-22);PCS.push(over(S0.d0-21,p.x-5,p.y,p.x+5,q.y));PCS.push(over(S0.d0-21.1,p.x-60,p.y+7,p.x+58,p.y+66));}
    // the cistern, the standpipe, the stall's front, the den
    {const C0=G.cistern,a=Q(C0.x0,zz+C0.h,C0.d0),b=Q(C0.x1,zz,C0.d0),e=Q(C0.x1,zz+C0.h,C0.d1);PCS.push(over(C0.d0+1,a.x,e.y,e.x+2,b.y,c=>{const o=(x,h,d)=>Q(x,zz+h,d);K.poly(c,[o(C0.x0,0,C0.d0),o(C0.x1,0,C0.d0),o(C0.x1,0,C0.d1),o(C0.x1,C0.h,C0.d1),o(C0.x0,C0.h,C0.d1),o(C0.x0,C0.h,C0.d0)]);}));}
    {const p=Q(G.pipe.x,zz,G.pipe.d);PCS.push(over(G.pipe.d+1,p.x-36,p.y-136,p.x-8,p.y-64));PCS.push(over(G.pipe.d+1,p.x-11,p.y-136,p.x+11,p.y));PCS.push(over(G.pipe.d+1,p.x+8,p.y-104,p.x+43,p.y-68));}
    {const S0=G.stall,a=Q(S0.x0-14,zz+186,S0.d1),b=Q(S0.x1+16,zz,S0.d),o=(x,h,d)=>Q(x,zz+h,d);PCS.push(over(S0.d+1,a.x-8,a.y,b.x+30,b.y,c=>{K.poly(c,[o(S0.x0,0,S0.d),o(S0.x1,0,S0.d),o(S0.x1,0,S0.d+26),o(S0.x1,74,S0.d+26),o(S0.x0,74,S0.d+26),o(S0.x0,74,S0.d)]);const p=o(S0.x0+34,74,S0.d+13);c.moveTo(p.x+20,p.y-9);c.ellipse(p.x,p.y-9,20,17,0,0,TAU);}));
      const y0=o(S0.x0-14,152,S0.d-34),y1=o(S0.x1+16,152,S0.d-34),z0=o(S0.x0-10,184,S0.d1),z1=o(S0.x1+10,184,S0.d1);PCS.push(over(S0.d-8,Math.min(y0.x,z0.x)-2,z0.y-2,Math.max(y1.x,z1.x)+2,y0.y+34,c=>{c.moveTo(y0.x,y0.y+16);c.lineTo(y0.x,y0.y);c.lineTo(z0.x,z0.y);c.lineTo(z1.x,z1.y);c.lineTo(y1.x,y1.y);c.lineTo(y1.x,y1.y+16);c.closePath();for(const u of [.24,.76])c.rect(lerp(y0.x+2,y1.x-2,u)-7,y0.y+8,14,26);}));
      for(const x of [S0.x0+2,S0.x1-2]){const p=o(x,0,S0.d-10);PCS.push(over(S0.d-9,p.x-3,p.y-140,p.x+3,p.y));}}
    {const D=G.den,a=Q(D.x0,zz,D.d0),e=Q(D.x1,zz+D.h+24,D.d1);PCS.push(over(D.d0+1,a.x-8,e.y-20,e.x+16,a.y));}}
  for(const p of PCS)out.push(p);
  G.kegs.forEach(([x,d,rr,o],i)=>out.push({d,draw:c=>K.drawPiece(c,kegPiece(i,x,d,rr,o))}));
  out.push({d:G.tub[1],draw:c=>K.drawPiece(c,tubPiece(...G.tub))});out.push({d:G.cart[1],draw:c=>K.drawPiece(c,cartPiece(...G.cart))});
  G.terrace.tables.forEach(([x,d],i)=>out.push({d,draw:c=>{K.drawPiece(c,tablePiece(i,x,d));}}));
  G.pails.forEach(([x,d,col],i)=>out.push({d,draw:c=>K.drawPiece(c,pailPiece(i,x,d,zz,col))}));
  return out;}
// ---------- what moves ----------
let FCL=null;
function farClip(){if(FCL)return FCL;const p=new Path2D(),G=L(),T=G.terrace,y=Q(0,T.h,T.d1).y;p.moveTo(X0,-1200);for(const q of [[X0,-34],[138,-34],[140,4],[196,4],[198,-66],[735,-66],[737,y],[X1,y],[X1,-1200]])p.lineTo(q[0],q[1]);p.closePath();return FCL=p;}
// the string of lamps from the bar's corner out over the terrace, and the washing over the alley (ink: no, a picture of the place has
// them in it, and only the lamps' glow is wanted)
function strung(ctx,P,G,t,still,lk,ink){
  {const a=Q(G.sump.x1+6,G.sump.eave-6,G.sump.d),b=Q(G.terrace.x1-30,150,G.terrace.d1-30),pb=Q(G.terrace.x1-30,G.terrace.h,G.terrace.d1-30),sw=still?0:Math.sin(t*.8)*3;if(ink){ctx.fillStyle=K.shade(P,'#2a211a',1);ctx.fillRect(pb.x-3,b.y-6,6,pb.y-b.y+6);ctx.strokeStyle=rgba('#15100d',.9);ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo((a.x+b.x)/2+sw,Math.max(a.y,b.y)+44,b.x,b.y);ctx.stroke();}
    for(let q=1;q<9;q++){const u=q/9,mx=(a.x+b.x)/2+sw,my=Math.max(a.y,b.y)+44,x=(1-u)*(1-u)*a.x+2*u*(1-u)*mx+u*u*b.x,y=(1-u)*(1-u)*a.y+2*u*(1-u)*my+u*u*b.y;if(ink){ctx.fillStyle='#1a1410';ctx.fillRect(x-1.6,y,3.2,3);ctx.fillStyle=['#ffd59a','#ff9ad8','#9ff0e2'][q%3];ctx.beginPath();ctx.arc(x,y+6,3,0,TAU);ctx.fill();}ctx.globalCompositeOperation='lighter';K.glowAt(ctx,x,y+6,18,['#ffb25e','#ff6ad0','#7ff3e3'][q%3],.4*(.4+.6*lk));ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;}}}
function washing(ctx,P,G,t,still){
  {const a=Q(30,196,206),b=Q(G.sump.x0+10,214,G.sump.d-4),sw=still?0:Math.sin(t*.9+2)*2,my=Math.max(a.y,b.y)+16;ctx.strokeStyle=rgba('#15100d',.9);ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo((a.x+b.x)/2+sw,my,b.x,b.y);ctx.stroke();const cl=['#8a6a5a','#5a6a8a','#a8946a','#9a5a4a','#c8bca0'];for(let q=0;q<5;q++){const u=.12+q*.18,x=(1-u)*(1-u)*a.x+2*u*(1-u)*((a.x+b.x)/2+sw)+u*u*b.x,y=(1-u)*(1-u)*a.y+2*u*(1-u)*my+u*u*b.y,w=15,h=[28,22,32,20,26][q],k=still?0:K.windAt(t,x)*7;ctx.fillStyle=K.shade(P,cl[q],.7);ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x+w/2,y);ctx.lineTo(x+w/2+k,y+h);ctx.quadraticCurveTo(x+k,y+h+3,x-w/2+k*1.1,y+h-2);ctx.closePath();ctx.fill();ctx.fillStyle=rgba('#000000',.2);ctx.fillRect(x-1,y+3,1.6,h-7);}}}
function live(){const t=S.t,P=K.pal(),T=P.key,G=L(),still=typeof reduceMotion!=='undefined'&&reduceMotion,tt=still?2:t,lk=litK(P);ctx.save();
  K.upper('lane:'+T,-760,(c,x0,x1,y0,y1)=>{far(c,P,y0);cliff(c,P,y0);K.sunlight(c,P,X0,X1,-560,GB+120,SUNO);});
  // smoke off the Pit's chimneys; the lamps' glow through the haze
  ctx.save();ctx.clip(farClip());
  {const fs=[];for(const ch of OUT.chims.slice(0,14))fs.push({x:ch.x,y:ch.y,s:Math.max(1.6,ch.s),sp:.05,n:5,h:34+ch.s*16,dx:16,a:.42*(1-ch.hz*.5),ph:ch.x*.013});K.smoke(ctx,fs,tt,P.smoke,T==='night'?.5:.9);}
  // the incline's car, up and down
  if(CAR){const [a,b]=CAR,u=.5-.5*Math.cos(tt*.09),x=lerp(a.x,b.x,u),y=lerp(a.y,b.y,u),s=lerp(4.6,8,u);ctx.fillStyle=K.shade(P,'#4a3a30',.6);ctx.fillRect(x-s,y-s*1.5,s*2,s*1.5);ctx.fillStyle='#ffcf86';ctx.fillRect(x-s*.6,y-s*1.1,s*1.2,s*.5);}
  ctx.globalCompositeOperation='lighter';{const n=OUT.lit.length,st=Math.max(1,Math.ceil(n/46));for(let i=0;i<n;i+=st){const l=OUT.lit[i];K.glowAt(ctx,l[0],l[1],l[2],l[3]||'#ffb25e',(dark(P)?.5:.2)*(.8+.2*Math.sin(tt*2+i*1.7)));}}
  ctx.restore();ctx.globalCompositeOperation='lighter';
  // the sign: its hum and its stutter; the lamps
  {const f=Math.sin(tt*17.3)*Math.sin(tt*5.1)>.92?.45:1,sk=dark(P)?1:.45;K.glowAt(ctx,SIGN.x+14,SIGN.y,150,'#ff9c3c',.42*f*sk,.42);K.glowAt(ctx,SIGN.x-80,SIGN.y,34,'#ff5ad8',.5*sk*(.9+.1*Math.sin(tt*6)));}
  const lamp=(p,r2,a,i)=>{const f=.9+.1*Math.sin(tt*7.3+i)*Math.sin(tt*2.9+i*2);K.glowAt(ctx,p.x,p.y,r2*.24,'#fff0c8',.8*a*f*(.45+.55*lk));K.glowAt(ctx,p.x,p.y,r2,'#ffb25e',.42*a*f*lk);};
  G.porch.lamps.forEach((x,i)=>{const p=Q(x,ROOF.h0-12,ROOF.d0+4);lamp({x:p.x,y:p.y+14},46,1,i);});{const p=Q(G.alley.x0+22,132,G.alley.gate-6);lamp({x:p.x,y:p.y+5},44,1,7);}
  {const zz=-G.low,S0=G.stall,y0=Q(S0.x0-12,zz+152,S0.d-34),y1=Q(S0.x1+14,zz+152,S0.d-34);for(const u of [.24,.76])lamp({x:lerp(y0.x,y1.x,u),y:y0.y+23},46,1,u*9);
    const w=Q(92,zz+34,G.wall);for(const x of [-10,-4,2,8])K.glowAt(ctx,w.x+x,w.y-2,7,'#ffcf86',.7*(.8+.2*Math.sin(tt*9+x)));K.glowAt(ctx,w.x,w.y,34,'#ff9a48',.24*lk+.06);}
  G.terrace.tables.forEach(([x,d],i)=>{const p=Q(x,G.terrace.h,d);lamp({x:p.x-9.4,y:p.y-72},40,.9,i+11);});
  // the string of lamps from the bar's corner out over the terrace
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  strung(ctx,P,G,t,still,lk,true);if(!pics())washing(ctx,P,G,t,still);
  // the bar's stovepipe, the pot's steam, the den's smoke; the drain's run
  {const sp=Q(208,G.sump.ridge+34,(G.sump.d+G.sump.d1)/2);K.smoke(ctx,[{x:sp.x,y:sp.y-36,s:6,sp:.09,n:8,h:190,dx:-34,a:.5},{x:DENP.x,y:DENP.y,s:3,sp:.1,n:5,h:70,dx:-12,a:.4}],tt,P.smoke,T==='night'?.6:1);K.smoke(ctx,[{x:STEAM.x,y:STEAM.y,s:5,sp:.2,n:6,h:70,dx:-8,a:.5}],tt,'#d8d0c4',.8);}
  {const p=Q(610,-46,G.wall);for(let i=0;i<4;i++){const u=(tt*1.4+i/4)%1;ctx.fillStyle=rgba(wetCol(P),.5*(1-u*.5));ctx.fillRect(p.x-3+i*1.7,p.y+8+u*56,1.6,9);}}
  // pigeons on the ridge
  {const y=Q(0,G.sump.ridge+2,(G.sump.d+G.sump.d1)/2);for(const [x,s,f] of [[330,1.5,1],[352,1.4,-1],[392,1.5,1],[438,1.4,1],[590,1.5,-1],[612,1.4,-1]]){const q=Q(x,G.sump.ridge+4,(G.sump.d+G.sump.d1)/2);K.pigeon(ctx,q.x,q.y,f,s,K.shade(P,'#5a6478',.6),{wing:K.shade(P,'#48526a',.6),beak:K.shade(P,'#8a7a58',.8),sheen:rgba('#7a90b0',.3),pk:still?0:Math.max(0,Math.sin(t*.7+x))*.0});}}
  // light on the cistern
  {const C0=G.cistern,zz=-G.low;for(let i=0;i<9;i++){const u=(i*.37+tt*.02)%1,p=Q(lerp(C0.x0+30,C0.x1-60,u),zz+C0.h,lerp(C0.d0+28,C0.d1-26,(i*.61)%1)),a=.5+.5*Math.sin(tt*1.6+i*2.1);ctx.fillStyle=rgba(T==='night'?'#ffb878':'#fff0cc',.3*a);ctx.fillRect(p.x,p.y,18+a*14,1.6);}}
  ctx.restore();}
function light(f){const P=K.pal(),G=L();if(dark(P)){const B=G.sump,p=f.dep>-60?Q((B.front.x0+B.front.x1)/2,120,B.d):Q((G.stall.x0+G.stall.x1)/2,-G.low+140,G.stall.d);return{light:{x:p.x-f.dep*PSX,y:p.y+f.dep*PSY},col:'#ffb060'};}
  const S2=K.sun();return{light:{x:S2.x-f.dep*PSX,y:S2.y+f.dep*PSY},col:S2.col};}
const SY=[GB-330,GB-240,GB+440,GB+560],SETS={day:{col:'#fbe8d0',soft:.42,y:SY},morning:{col:'#dce6f4',soft:.6,y:SY},dusk:{col:'#ffb884',soft:.7,gain:1.2,air:.03,y:SY},night:{col:'#ffc48a',soft:.7,gain:1.3,air:.05,y:SY}};
E.S.lane={made:{strung,washing,G:L},set:()=>SETS[K.tod()]||SETS.day,paint,live,light,key,pieces,LAYOUT:{ROOF},deep:YFOOT+90};
})();
// ===== ENV LANE END =====
