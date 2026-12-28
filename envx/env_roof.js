// ===== ENV ROOF =====
// The top of the Hallowell tower at night, in a high wind. A deck of black granite slabs seamed with brass; on it the family's
// helipad, a dark disc with the gold H inside a gold ring and a ring of landing lights round its edge. Across the back a low parapet
// of black stone capped in gold, and behind it the tower's crown: tall blades of brass round a drum of glass that holds the house's
// cyan light, its beam going up into the cloud. At the back left the stair head the roof is reached by, its door lit; at the back
// right the antenna mast with its red aviation lights. On the right the roof simply ends: a gold-lipped edge with blue lights along
// it, the sheer face of the tower below it, and beyond, very far down, the city's lights spread to the horizon. The moon is up on
// the left. live() blows: wind streaks, cloud tearing past, the lights blinking, the crown's light breathing, searchlights sweeping
// from the crown, the windsock snapping.
(()=>{const E=EnvLook,{C,pp,poly,lin,rad,rgba,mix,glow,softCone,haze,stars,moon,rng,lerp,clamp,TAU}=E;
const FAR=230;
const EDGE=868;                                // the roof ends here, in plane x: beyond it, the drop
const PAR_D=236,PAR_H=30;                      // the parapet along the back: its depth and height
const PAD={x:420,d:104,r:112};                 // the helipad: centre and radius, in plane units
const KIOSK={x0:-40,x1:96,d0:178,d1:226,h:122,door:[8,52]};   // the stair head at the back left and its door (plane x from, to)
const CROWN={x:250,d:262};                     // the crown rising behind the parapet
const MAST={x:742,d:258};                      // the antenna mast at the back right
const SOCK={x:812,d:204};                      // the windsock's pole, by the edge
const FLOOD=[{x:178,d:214},{x:668,d:214}];     // floodlights on poles at the back, lighting the pad
const MOON={x:118,y:62,r:15};
const HOR=238;                                 // the horizon, far beyond the parapet
const VP={x:1040,y:HOR};                       // where the city's avenues meet, out past the edge
const g2=(x,d)=>pp(x,GB,d);
function patAt(c,cv,x,y,u){const p=c.createPattern(cv,'repeat');if(p.setTransform)p.setTransform(new DOMMatrix().translate(x,y).scale(u));return p;}
// the deck's granite: big black slabs in running bond, a brass line in every third joint, a little weather in the stone
// (drawn with plain fills, not pixel by pixel: it is made the moment the roof first comes up)
let DECK=null;
function deckTex(){if(DECK)return DECK;const L=52,D=26,cols=4,rows=6,sc=2,TW=cols*L,TH=rows*D,cv=document.createElement('canvas');cv.width=TW*sc;cv.height=TH*sc;
  const g=cv.getContext('2d'),r=rng(31);g.scale(sc,sc);g.fillStyle='#060608';g.fillRect(0,0,TW,TH);
  for(let j=0;j<rows;j++){const off=r()*TW,ws=[];let sum=0;for(let i=0;i<cols;i++){const w=.75+r()*.5;ws.push(w);sum+=w;}let x=off;
    for(let i=0;i<cols;i++){const w=ws[i]/sum*TW,col=mix('#0e0e12','#19191f',r()),dark=r()<.08;
      for(const xx of [x,x-TW]){g.fillStyle=dark?mix(col,'#000000',.35):col;g.fillRect(xx+.4,j*D+.4,w-.8,D-.8);
        // the grain of the granite, and the polish catching a little light along the slab's far edge
        g.fillStyle=lin(g,0,j*D,0,j*D+D,[[0,rgba('#ffffff',.035)],[.3,rgba('#ffffff',0)],[1,rgba('#000000',.12)]]);g.fillRect(xx+.4,j*D+.4,w-.8,D-.8);}
      const rs=rng((j*31+i)*7+3);for(let k=0;k<70;k++){const px=x+rs()*w,py=j*D+rs()*D,v=rs();g.fillStyle=v<.5?rgba('#000000',.25):rgba('#9a98a8',.06+.06*rs());for(const xx of [px,px-TW])g.fillRect(xx,py,.5+rs(),.5+rs()*.6);}
      x+=w;}
    // every third course joint has a line of brass let into it
    if(j%3===0){g.fillStyle='#6a5226';g.fillRect(0,j*D-.25,TW,.7);g.fillStyle=rgba('#e2b65a',.35);g.fillRect(0,j*D-.25,TW,.25);}}
  return DECK=cv;}
function blackStone(){return EnvTex.granite(41,128,128,{base:'#17171d'});}

// ---------- the sky: the moon on the left, the city's light warming the haze low down, high cloud ----------
function sky(c,X0,X1,T0){
  c.fillStyle=lin(c,0,T0,0,HOR+40,[[0,'#010208'],[.3,'#040611'],[.62,'#0b0f1e'],[.86,'#191a2b'],[1,'#2a2030']]);c.fillRect(X0,T0,X1-X0,HOR+40-T0);
  glow(c,MOON.x,MOON.y,330,'#7c8ed0',.12);
  stars(c,X0,X1,T0,HOR-60,260,73,.8);
  // (high over the pad a deck of cloud, the moon's silver on its edges and the city's warmth under all of it: from this high the
  // city is all round; since V90, the sky over the pad was one dark field)
  E.nightDeck(c,X0,X1,-50,120,{mx:MOON.x,my:MOON.y,cx:560,cr:1400,seed:61,n:12,s:1.2});
  // the city lights the haze from below, all round the horizon
  c.save();c.globalCompositeOperation='lighter';c.translate(560,HOR+10);c.scale(1,.3);
  c.fillStyle=rad(c,0,0,10,900,[[0,rgba('#ff9a5a',.24)],[.35,rgba('#ff8a50',.09)],[1,rgba('#ff8a50',0)]]);c.beginPath();c.arc(0,0,900,0,TAU);c.fill();c.restore();
  // long bands of high cloud, the moon on their edges, the city under them
  const r=rng(23);
  for(let i=0;i<12;i++){const cx=X0+r()*(X1-X0),cy=22+r()*150,rx=90+r()*220,ry=3+r()*7,dm=Math.hypot(cx-MOON.x,cy-MOON.y),k=clamp(1-dm/360,0,1);
    c.save();c.translate(cx,cy);c.scale(1,ry/rx);
    c.fillStyle=rad(c,0,-ry*2,0,rx,[[0,rgba('#d8e0ff',.28*k)],[1,rgba('#d8e0ff',0)]]);c.beginPath();c.arc(0,-ry*1.3,rx,0,TAU);c.fill();
    c.fillStyle=rad(c,0,0,0,rx,[[0,rgba('#0e1120',.9)],[.7,rgba('#0e1120',.5)],[1,rgba('#0e1120',0)]]);c.beginPath();c.arc(0,0,rx,0,TAU);c.fill();
    c.globalCompositeOperation='lighter';c.fillStyle=rad(c,0,ry*3,0,rx,[[0,rgba('#ff9a5a',.08+.1*(cy/170))],[1,rgba('#ff9a5a',0)]]);c.beginPath();c.arc(0,ry*1.6,rx,0,TAU);c.fill();c.restore();}
  moon(c,MOON.x,MOON.y,MOON.r,{});}
// ---------- the city at the horizon: seen from this high it is a carpet of light, thickest where it meets the sky ----------
function farCity(c,X0,X1){const r=rng(9);
  c.fillStyle=lin(c,0,HOR-2,0,HOR+40,[[0,'#1a1622'],[1,'#0c0b12']]);c.fillRect(X0,HOR-1,X1-X0,60);
  E.tideflat(c,X0,X1,HOR,HOR+44,{n:160,la:.4,far:'#3a2f3e',mid:'#161a24',near:'#0b0e14'});for(let i=0;i<9;i++){const u=r(),x=X0+r()*(X1-X0),S=.55+u*.7;E.oldTown(c,x,x+(60+r()*70)*S,HOR+7+u*18,{S,seed:Math.floor(r()*999),spires:r()<.5?[.4]:[]});}
  for(let i=0;i<0;i++){const x=X0+r()*(X1-X0),u=Math.pow(r(),2.2),y=HOR+u*36,s=.5+u*.9;c.fillStyle=rgba(r()<.86?'#ffcf86':r()<.5?'#dfeeff':'#7ff3e3',(.25+.6*r())*(1-u*.4));c.fillRect(x,y,s,s*.8);}
  haze(c,X0,X1,HOR-10,HOR+14,'#5a3a40',.35);
  // (the avenues running out to where they meet past the edge, strings of light; the glow of it all rising into the haze: since V90,
  // nothing beyond the roof gave it the fall's layers)
  c.save();c.globalCompositeOperation='lighter';
  // (in the band between the horizon and the parapet's top, all an upright phone sees of it: each avenue a straight line out to the
  // vanishing point, its lamps closing up and dimming as they go; cross streets crowding toward the horizon)
  for(let i=0;i<0;i++){const x0=X0+(i+.5)/11*(X1-X0)+(r()-.5)*60,y0=HOR+27;for(let k=0;k<46;k++){const u=1-1/(1+k*.15),x=lerp(x0,VP.x,u),y=lerp(y0,HOR+.5,u);
      c.fillStyle=rgba(r()<.8?'#ffcf86':'#ffb25e',(.2+.75*(1-u))*(.6+.4*r()));const s2=.45+1.5*(1-u);c.fillRect(x-s2/2,y-s2*.35,s2,s2*.7);}}
  for(let j=1;j<0;j++){const y=HOR+26/(1+j*.55),sp=3+(y-HOR)*.9;for(let x=X0+r()*sp;x<X1;x+=sp*(.6+.8*r())){if(r()<.25)continue;
      c.fillStyle=rgba('#ffcf86',(.12+.5*(y-HOR)/26)*(.6+.4*r()));const s2=.4+(y-HOR)*.05;c.fillRect(x,y,s2*1.4,s2*.7);}}
  c.fillStyle=lin(c,0,HOR-70,0,HOR+6,[[0,rgba('#ff9a5a',0)],[1,rgba('#ff9a5a',.12)]]);c.fillRect(X0,HOR-70,X1-X0,76);c.restore();}
// the back of the house: the gilt scaffold that holds it up, its heads standing over the roof's far corner, and the ducts turning over the edge
function scaffoldHeads(c){const P=new Path2D(),a=g2(EDGE,PAR_D),X=[a.x+4,a.x+26,a.x+50,a.x+76],y0=a.y+430,y1=a.y-104;
  for(const [dx,w] of [[14,12],[60,15]]){c.strokeStyle='#15110f';c.lineWidth=w+3;c.beginPath();c.moveTo(a.x+dx,y0+40);c.lineTo(a.x+dx,a.y-30);c.quadraticCurveTo(a.x+dx,a.y-52,a.x+dx+24,a.y-52);c.stroke();c.strokeStyle='#4a3e34';c.lineWidth=w*.55;c.beginPath();c.moveTo(a.x+dx-w*.2,y0+40);c.lineTo(a.x+dx-w*.2,a.y-30);c.quadraticCurveTo(a.x+dx-w*.2,a.y-52-w*.2,a.x+dx+24,a.y-52-w*.2);c.stroke();}
  X.forEach((x,i)=>{P.moveTo(x,y0+60);P.lineTo(x,y1+(i%2)*22);});for(let y=y0+60,k=0;y>y1+20;y-=26,k++){P.moveTo(X[0]-3,y);P.lineTo(X[3]+5,y);for(let i=0;i<3;i++){const f=(i+k)%2;P.moveTo(X[i+f],y);P.lineTo(X[i+1-f],y-26);}}
  c.strokeStyle='#3a2c12';c.lineWidth=3;c.stroke(P);c.strokeStyle=C.gold;c.lineWidth=1.5;c.stroke(P);gLine(3,2,P);for(const [i,y] of [[1,y1+30],[3,y1+82]]){c.fillStyle='#ffe2b0';c.fillRect(X[i]-2,y-2,4,4);glow(c,X[i],y,26,'#ffb25e',.5);}}
// SkyTier next door, half as high again as the house's crown: the owner looking down on the brand
function skyTier(c){E.sprawl(c,230,628,980,HOR+44,-330,{S:3.7,hour:'night',far:.42,hazeCol:'#262a3c',footCol:'#4a3440',hazeH:210,hazeA:.75,seed:207});}
// ---------- the gilt, kept as shapes as it is painted, for the drain ----------
// The roof's betrayal drains the gold (the style guide's rule 3): when the null round goes through him (sk_story.js), everything gold
// painted on the roof goes out with the gilt in him, in four rings out from the crown (0 the crown, 1 the parapet and the stair head,
// 2 the pad, 3 the edge). paint() keeps each gold shape here in world units (pl: in the deck's plane, x and depth) as it draws it,
// and live() lays a dark tarnish over them as hero().drain rises: no second picture of the roof, and nothing a frame before the shot.
let GILT=null;
function giltNew(){GILT={f:[0,1,2,3].map(()=>new Path2D()),s:[],pl:[0,1,2,3].map(()=>new Path2D()),cy:new Path2D()};}
const gRect=(g,x,y,w,h)=>{if(GILT)GILT.f[g].rect(x,y,w,h);},gPath=(g,P)=>{if(GILT)GILT.f[g].addPath(P);},gLine=(g,w,P)=>{if(GILT)GILT.s.push({g,w,p:P});},
  gPlane=(g,fn)=>{if(GILT)fn(GILT.pl[g]);};
// ---------- the crown: a lantern of glass full of the house's cyan light, gold blades rising from round it to the needle ----------
function crown(c){const b=g2(CROWN.x,CROWN.d),cx=b.x,base=b.y,ring=base-268,rx=196,ry=25;
  softCone(c,cx,ring-10,60,190,ring+260,C.cyan,.10,Math.PI,1.1);glow(c,cx,ring,300,C.cyan,.26,.6);
  const band=(a0,a1)=>{c.save();c.globalCompositeOperation='lighter';c.lineCap='round';for(const [lw,a] of [[24,.10],[14,.26]]){c.strokeStyle=rgba(C.cyan,a);c.lineWidth=lw;c.beginPath();c.ellipse(cx,ring,rx,ry,0,a0,a1);c.stroke();}c.restore();
    c.strokeStyle='#dcfffa';c.lineWidth=6.5;c.beginPath();c.ellipse(cx,ring,rx,ry,0,a0,a1);c.stroke();};
  band(Math.PI,TAU);
  // the plinth they stand on: black stone in two steps, gilt lips, slots of light in it
  for(const [w,h] of [[132,58],[112,96]]){c.fillStyle=lin(c,cx-w,0,cx+w,0,[[0,'#08090d'],[.4,'#1a1b23'],[1,'#07070a']]);c.fillRect(cx-w,base-h,w*2,h);c.fillStyle=lin(c,0,base-h-3,0,base-h+2,[[0,C.goldL],[.6,C.gold],[1,C.goldD]]);c.fillRect(cx-w-4,base-h-3,w*2+8,4.5);gRect(0,cx-w-4,base-h-3,w*2+8,4.5);}
  for(let k=-4;k<=4;k++){const x=cx+k*23;c.fillStyle=lin(c,0,base-88,0,base-62,[[0,rgba(C.cyanL,.75)],[1,rgba(C.cyan,.25)]]);c.fillRect(x-1.6,base-88,3.2,24);}glow(c,cx,base-74,150,C.cyan,.2,.4);
  // the spires: four-sided, tall and thin, lit down one face; the far ones first
  for(const [dx,h,w,k] of [[-84,210,13,.55],[-46,330,15,.6],[8,390,16,.6],[62,300,15,.6],[92,190,12,.55],[-66,270,17,.85],[-24,430,20,.9],[36,520,24,1],[-100,150,12,.9],[74,390,19,.95],[12,250,15,1],[-48,180,13,1],[98,240,14,1],[52,170,12,1]]){const x=cx+dx,y0=base-94,a=w/2,P=new Path2D(),F=new Path2D();
    P.moveTo(x-a,y0);P.lineTo(x-a*.72,y0-h*.7);P.lineTo(x,y0-h);P.lineTo(x+a*.72,y0-h*.7);P.lineTo(x+a,y0);P.closePath();F.moveTo(x-a*.05,y0);F.lineTo(x,y0-h);F.lineTo(x+a*.72,y0-h*.7);F.lineTo(x+a,y0);F.closePath();
    c.fillStyle=lin(c,x-a,0,x,0,[[0,mix('#1a130a','#9a7630',k)],[.5,mix('#2a2010','#f2d080',k)],[1,mix('#1a130a','#b88c3a',k)]]);c.fill(P);c.fillStyle=lin(c,x,0,x+a,0,[[0,mix('#120d08','#6a4e1e',k)],[1,'#1a130a']]);c.fill(F);gPath(0,P);
    c.strokeStyle=rgba('#000000',.45);c.lineWidth=1.5;c.stroke(P);const ac=new Path2D();ac.moveTo(x-a,y0);ac.lineTo(x-a*.72,y0-h*.7);ac.lineTo(x,y0-h);if(GILT)GILT.cy.addPath(ac);c.save();c.globalCompositeOperation='lighter';c.strokeStyle=rgba(C.cyan,.30*k);c.lineWidth=1;c.stroke(ac);
    if(y0-h<ring+20&&k>.7){c.fillStyle=lin(c,0,ring-60,0,ring+70,[[0,rgba(C.cyan,0)],[.5,rgba(C.cyanL,.42)],[1,rgba(C.cyan,0)]]);c.fillRect(x-a*.72,Math.max(y0-h*.75,ring-60),a*1.44,130);}c.restore();}
  band(0,Math.PI);glow(c,cx+36,base-94-520,26,C.cyanL,.7);}
// ---------- the antenna mast: a tapering lattice of steel, guyed, red lights up it ----------
function mast(c){const b=g2(MAST.x,MAST.d),x=b.x,base=b.y,top=-120,col='#06070b';c.lineCap='round';
  const w=y=>lerp(14,2.2,clamp((base-y)/(base-top),0,1));
  c.strokeStyle=col;c.lineWidth=1.48;c.beginPath();c.moveTo(x-w(base),base);c.lineTo(x-w(top),top);c.moveTo(x+w(base),base);c.lineTo(x+w(top),top);c.stroke();
  c.lineWidth=1.51;c.beginPath();for(let y=base;y>top;y-=16){const y2=y-16;c.moveTo(x-w(y),y);c.lineTo(x+w(y2),y2);c.moveTo(x+w(y),y);c.lineTo(x-w(y2),y2);c.moveTo(x-w(y2),y2);c.lineTo(x+w(y2),y2);}c.stroke();
  c.strokeStyle=rgba('#c8d4ff',.18);c.lineWidth=.5;c.beginPath();c.moveTo(x-w(base)+.6,base);c.lineTo(x-w(top)+.4,top);c.stroke();
  // dishes and a whip antenna part way up
  c.fillStyle=col;c.beginPath();c.ellipse(x-14,base-150,7,10,-.3,0,TAU);c.fill();c.beginPath();c.ellipse(x+12,base-230,5,8,.3,0,TAU);c.fill();
  c.strokeStyle=rgba('#c8d4ff',.2);c.lineWidth=1;c.beginPath();c.ellipse(x-14,base-150,7,10,-.3,Math.PI*.6,Math.PI*1.4);c.stroke();
  // guy wires to the parapet's top
  c.strokeStyle=rgba('#05060a',.8);c.lineWidth=.45;c.beginPath();for(const [gx,gy] of [[x-160,base-6],[x+120,base-6]]){c.moveTo(x,base-250);c.lineTo(gx,gy);}c.stroke();
  // the lamp housings (the lights are live)
  for(const y of MAST_LIGHTS(base))c.fillStyle='#200606',c.fillRect(x-2.2,y-1.6,4.4,3.2);}
const MAST_LIGHTS=base=>[base-90,base-210,base-330,base-450];
// ---------- the parapet: black stone, a gold coping, small cyan uplights, ending in a post at the edge ----------
function parapet(c,X0){const d=PAR_D,a=g2(X0,d),b=g2(EDGE,d),h=PAR_H;
  c.fillStyle=patAt(c,blackStone(),0,0,1);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(b.x,b.y-h);c.lineTo(a.x,a.y-h);c.closePath();c.fill();
  c.fillStyle=lin(c,0,a.y-h,0,a.y,[[0,rgba('#000000',.1)],[1,rgba('#000000',.55)]]);c.fill();
  // panels in the stone, each with a little gold
  c.strokeStyle=rgba('#000000',.5);c.lineWidth=1.51;c.beginPath();for(let x=X0+40;x<EDGE;x+=64){const q=g2(x,d);c.moveTo(q.x,q.y-2);c.lineTo(q.x,q.y-h+5);}c.stroke();
  c.strokeStyle=rgba(C.gold,.22);c.lineWidth=1;c.beginPath();for(let x=X0+40;x<EDGE;x+=64){const q=g2(x,d);c.moveTo(q.x+1,q.y-4);c.lineTo(q.x+1,q.y-h+7);}c.stroke();
  // the coping: a gold rail along the top, its top edge catching the moon and the crown
  c.fillStyle=lin(c,0,a.y-h-4,0,a.y-h+2,[[0,C.goldL],[.5,C.gold],[1,C.goldDD]]);c.fillRect(a.x,a.y-h-3,b.x-a.x,4.5);gRect(1,a.x,a.y-h-3,b.x-a.x,4.5);
  c.fillStyle=rgba('#000000',.6);c.fillRect(a.x,a.y-h+1.5,b.x-a.x,1.4);
  // uplights let into its foot, washing the stone (lit in live)
  for(let x=X0+72;x<EDGE-20;x+=128){const q=g2(x,d-2);c.save();c.globalCompositeOperation='lighter';c.fillStyle=lin(c,0,q.y,0,q.y-h,[[0,rgba(C.cyan,.32)],[1,rgba(C.cyan,0)]]);c.beginPath();c.moveTo(q.x-3,q.y);c.lineTo(q.x+3,q.y);c.lineTo(q.x+9,q.y-h);c.lineTo(q.x-9,q.y-h);c.closePath();c.fill();c.restore();}
  // the end post at the edge, taller, a gold finial on it
  const e=g2(EDGE,d+2);c.fillStyle='#0a0a0f';c.fillRect(e.x-6,e.y-h-22,12,h+22);c.fillStyle=C.gold;c.fillRect(e.x-7,e.y-h-24,14,3);
  c.beginPath();c.moveTo(e.x-4,e.y-h-24);c.lineTo(e.x,e.y-h-34);c.lineTo(e.x+4,e.y-h-24);c.closePath();c.fill();
  gRect(3,e.x-7,e.y-h-24,14,3);{const q=new Path2D();q.moveTo(e.x-4,e.y-h-24);q.lineTo(e.x,e.y-h-34);q.lineTo(e.x+4,e.y-h-24);q.closePath();gPath(3,q);}}
// ---------- the stair head: a black stone box with a lit door, the way up from the office floors ----------
function kiosk(c){const K=KIOSK,h=K.h,fl=g2(K.x0,K.d0),fr=g2(K.x1,K.d0),br=g2(K.x1,K.d1);
  // the side toward the pad, in shadow
  c.fillStyle='#08080c';c.beginPath();c.moveTo(fr.x,fr.y);c.lineTo(br.x,br.y);c.lineTo(br.x,br.y-h);c.lineTo(fr.x,fr.y-h);c.closePath();c.fill();
  c.fillStyle=rgba(C.cyan,.06);c.fill();
  // the roof, a gold edge round it
  const tl=g2(K.x0,K.d1);c.fillStyle='#121218';c.beginPath();c.moveTo(fl.x,fl.y-h);c.lineTo(fr.x,fr.y-h);c.lineTo(br.x,br.y-h);c.lineTo(tl.x,tl.y-h);c.closePath();c.fill();
  c.strokeStyle=C.gold;c.lineWidth=1.2;c.stroke();{const q=new Path2D();q.moveTo(fl.x,fl.y-h);q.lineTo(fr.x,fr.y-h);q.lineTo(br.x,br.y-h);q.lineTo(tl.x,tl.y-h);q.closePath();gLine(1,1.6,q);}
  // the face toward us: black stone, a brass frame round the door
  c.fillStyle=patAt(c,blackStone(),0,0,1);c.fillRect(fl.x,fl.y-h,fr.x-fl.x,h);c.fillStyle=lin(c,0,fl.y-h,0,fl.y,[[0,rgba('#000000',.05)],[1,rgba('#000000',.45)]]);c.fillRect(fl.x,fl.y-h,fr.x-fl.x,h);
  const d0=g2(K.door[0],K.d0),d1=g2(K.door[1],K.d0),dh=96,dw=d1.x-d0.x;
  // the stair going down inside, in warm light
  c.fillStyle=lin(c,0,d0.y-dh,0,d0.y,[[0,'#ffd9a0'],[.5,'#e09a52'],[1,'#7a4220']]);c.fillRect(d0.x,d0.y-dh,dw,dh);
  c.fillStyle=rgba('#3a1c0a',.6);for(let k=0;k<6;k++){const y=d0.y-k*9;c.fillRect(d0.x+dw*.12,y-3,dw*(.76-k*.06),2);}
  c.fillStyle=rgba('#2a1406',.7);c.fillRect(d0.x+dw*.82,d0.y-dh,dw*.18,dh);
  // the door leaf swung in, and the brass frame
  c.fillStyle='#0c0b0e';c.beginPath();c.moveTo(d0.x,d0.y-dh);c.lineTo(d0.x+dw*.22,d0.y-dh+6);c.lineTo(d0.x+dw*.22,d0.y-4);c.lineTo(d0.x,d0.y);c.closePath();c.fill();
  c.strokeStyle=C.gold;c.lineWidth=1.6;c.strokeRect(d0.x-1,d0.y-dh-1,dw+2,dh+1);c.strokeStyle=rgba(C.goldL,.6);c.lineWidth=1;c.strokeRect(d0.x-2.4,d0.y-dh-2.4,dw+4.8,dh+2.4);
  {const q=new Path2D();q.rect(d0.x-1,d0.y-dh-1,dw+2,dh+1);gLine(1,2,q);const q2=new Path2D();q2.rect(d0.x-2.4,d0.y-dh-2.4,dw+4.8,dh+2.4);gLine(1,1,q2);}
  // the light spilling out across the deck
  c.save();c.globalCompositeOperation='lighter';const sp=g2((K.door[0]+K.door[1])/2,K.d0-40);
  c.fillStyle=rad(c,sp.x,sp.y,4,90,[[0,rgba('#ffb866',.26)],[1,rgba('#ffb866',0)]]);c.save();c.translate(sp.x,sp.y);c.scale(1,.42);c.beginPath();c.arc(0,0,90,0,TAU);c.fill();c.restore();
  glow(c,d0.x+dw/2,d0.y-dh*.55,60,'#ffb866',.25);c.restore();
  // a brass plaque, and the lamp over the door
  c.fillStyle=C.goldD;c.fillRect(d1.x+8,d1.y-62,16,10);gRect(1,d1.x+8,d1.y-62,16,10);c.fillStyle='#ffe9c0';c.fillRect(d0.x+dw/2-3,d0.y-dh-9,6,3);glow(c,d0.x+dw/2,d0.y-dh-8,22,'#ffc070',.5);}
// ---------- a floodlight on its pole at the back, aimed down at the pad ----------
function flood(c,F){const b=g2(F.x,F.d),top=b.y-150;c.strokeStyle='#05060a';c.lineWidth=2.4;c.beginPath();c.moveTo(b.x,b.y);c.lineTo(b.x,top);c.stroke();
  c.fillStyle=C.goldD;c.fillRect(b.x-2,b.y-40,4,3);c.fillRect(b.x-2,top+10,4,3);gRect(1,b.x-2,b.y-40,4,3);gRect(1,b.x-2,top+10,4,3);
  const s=Math.sign(PAD.x-F.x)||1;c.fillStyle='#0a0b10';c.save();c.translate(b.x,top);c.rotate(s*.5);c.fillRect(-9,-5,18,10);c.fillStyle=rgba('#eaf2ff',.9);c.fillRect(-7,4,14,2);c.restore();
  glow(c,b.x+s*3,top+6,26,'#dfe9ff',.45);}
// ---------- the helipad, painted flat on the deck (in plane units: x and depth) ----------
function pad(c){const {x,d,r}=PAD;
  // the touchdown disc: a smoother, darker stone, a fine pale rim and a dashed inner ring
  c.fillStyle='#101116';c.beginPath();c.arc(x,d,r,0,TAU);c.fill();
  c.fillStyle=patAt(c,blackStone(),0,0,.5);c.globalAlpha=.55;c.beginPath();c.arc(x,d,r,0,TAU);c.fill();c.globalAlpha=1;
  c.strokeStyle=rgba('#e8e4da',.55);c.lineWidth=2.2;c.beginPath();c.arc(x,d,r-2,0,TAU);c.stroke();
  c.setLineDash([7,6]);c.strokeStyle=rgba('#e8e4da',.25);c.lineWidth=1.2;c.beginPath();c.arc(x,d,r-12,0,TAU);c.stroke();c.setLineDash([]);
  // the gold ring
  const ro=r*.7,ri=r*.6;c.fillStyle=lin(c,x-ro,d-ro,x+ro,d+ro,[[0,C.goldD],[.35,C.gold],[.5,C.goldL],[.65,C.gold],[1,C.goldD]]);
  c.beginPath();c.arc(x,d,ro,0,TAU);c.arc(x,d,ri,0,TAU,true);c.fill();gPlane(2,q=>{q.moveTo(x+ro+.6,d);q.arc(x,d,ro+.6,0,TAU);q.moveTo(x+ri-.6,d);q.arc(x,d,ri-.6,0,TAU,true);});
  c.strokeStyle=rgba('#000000',.5);c.lineWidth=1.7;c.beginPath();c.arc(x,d,ro,0,TAU);c.stroke();c.beginPath();c.arc(x,d,ri,0,TAU);c.stroke();
  // a vine running round inside the ring
  {const pts=[];for(let a=0;a<=TAU+.01;a+=TAU/80)pts.push({x:x+Math.cos(a)*(ri+ro)/2,y:d+Math.sin(a)*(ri+ro)/2});E.vine(c,pts,{w:.7,amp:1.2,leaf:2,col:'#3a2a0e',seed:5,shadow:false,every:3});}
  // the H, its bars along the depth so it reads from the approach
  const hw=46,hh=64,bw=13;c.fillStyle=lin(c,x-hw/2,d,x+hw/2,d,[[0,C.goldD],[.4,C.gold],[.55,C.goldL],[1,C.goldD]]);
  c.fillRect(x-hw/2,d-hh/2,bw,hh);c.fillRect(x+hw/2-bw,d-hh/2,bw,hh);c.fillRect(x-hw/2,d-bw/2,hw,bw);
  gPlane(2,q=>{q.rect(x-hw/2-.5,d-hh/2-.5,bw+1,hh+1);q.rect(x+hw/2-bw-.5,d-hh/2-.5,bw+1,hh+1);q.rect(x-hw/2,d-bw/2,hw,bw);});
  c.strokeStyle=rgba('#000000',.45);c.lineWidth=1.76;c.strokeRect(x-hw/2,d-hh/2,bw,hh);c.strokeRect(x+hw/2-bw,d-hh/2,bw,hh);
  // the edge lights' housings round the rim
  for(let k=0;k<PAD_N;k++){const a=k/PAD_N*TAU;c.fillStyle='#050508';c.beginPath();c.arc(x+Math.cos(a)*(r+5),d+Math.sin(a)*(r+5),2.8,0,TAU);c.fill();}}
const PAD_N=20;
// ---------- the edge: a gold lip with blue lights on it, the tower's face falling away below, the city far beneath ----------
function edge(c){
  // the drop: straight past the lip, the city's plain far below, its avenues running out to the horizon. (The tower's face
  // under the lip is only a band of shadow going down into it: the eye goes to the city.)
  {const top=HOR,a=g2(EDGE,PAR_D),b=g2(EDGE,E.NEAR);c.save();c.beginPath();c.moveTo(a.x,HOR-2);c.lineTo(W+400,HOR-2);c.lineTo(W+400,E.FOOT+10);c.lineTo(b.x,E.FOOT+10);c.lineTo(b.x,b.y);c.lineTo(a.x,a.y);c.closePath();c.clip();
    c.fillStyle=lin(c,0,top,0,H+200,[[0,'#241e2a'],[.15,'#16121c'],[1,'#0a080d']]);c.fillRect(b.x-80,top-2,W+500-b.x,E.FOOT+20-top);
    const r=rng(61);
    // the avenues fan out from the vanishing point; the cross streets crowd together toward the horizon
    for(let k=-16;k<=16;k++){const ang=Math.PI/2+k*.075,len=900,ex=VP.x+Math.cos(ang)*len,ey=VP.y+Math.sin(ang)*len,main=k%4===0;
      c.strokeStyle=rgba(main?'#ffb866':'#e8a860',main?.4:.15);c.lineWidth=main?2.52:1.01;c.beginPath();c.moveTo(VP.x,VP.y);c.lineTo(ex,ey);c.stroke();
      // the lamps along it
      for(let i=0;i<44;i++){const u=Math.pow(r(),.7),x=lerp(VP.x,ex,u),y=lerp(VP.y,ey,u);if(r()<.3)continue;c.fillStyle=rgba(r()<.85?'#ffd59a':'#dff4ff',.45+.5*u);c.fillRect(x,y,.6+u*1.4,.6+u*1.4);}}
    for(let j=1;j<44;j++){const y=VP.y+Math.pow(j/44,2.1)*400;c.strokeStyle=rgba('#e8a860',.12+.14*(j/44));c.lineWidth=.4+j/40;c.beginPath();c.moveTo(b.x-60,y);c.lineTo(W+400,y);c.stroke();}
    // blocks between them: lit windows as specks, a few cyan ones where elves keep house
    for(let i=0;i<1800;i++){const u=Math.pow(r(),1.3),y=lerp(HOR+2,H+160,u),x=b.x-60+r()*(W+460-b.x);c.fillStyle=rgba(r()<.8?'#ffcf86':r()<.6?'#ffe9c0':'#7ff3e3',(.25+.5*r())*(.45+.55*u));const s2=.5+u*1.3;c.fillRect(x,y,s2,s2);}
    // the river, a dark band holding the lights in streaks
    c.fillStyle=rgba('#05070c',.85);c.beginPath();c.moveTo(VP.x-30,HOR+3);c.quadraticCurveTo(VP.x-80,HOR+60,VP.x-260,H+200);c.lineTo(VP.x-170,H+200);c.quadraticCurveTo(VP.x-40,HOR+60,VP.x-12,HOR+3);c.closePath();c.fill();
    c.globalCompositeOperation='lighter';for(let i=0;i<70;i++){const u=r(),x=lerp(VP.x-24,VP.x-210,u)+(r()-.5)*30*u,y=lerp(HOR+5,H+150,u);c.fillStyle=rgba(r()<.7?'#ffb866':'#7ff3e3',.2*r());c.fillRect(x,y,2+u*6,.6+u*.6);}
    c.fillStyle=lin(c,0,HOR,0,H+200,[[0,rgba('#ff9a5a',.06)],[1,rgba('#ff9a5a',.18)]]);c.fillRect(b.x-80,HOR,W+500-b.x,H+200-HOR);c.globalCompositeOperation='source-over';
    haze(c,b.x-80,W+400,HOR-2,HOR+70,'#4a3440',.5);
    // the tower's face going down under the lip: a band of shadow with a few lit windows, quickly lost
    const fr=24;c.fillStyle=lin(c,0,0,0,1,[[0,'#000']]);
    for(let d=-300;d<PAR_D;d+=6){const x=EDGE+d*PSX,y=GB-d*PSY;c.fillStyle=lin(c,0,y,0,y+fr+30,[[0,'#09090d'],[.5,rgba('#09090d',.7)],[1,rgba('#09090d',0)]]);c.fillRect(x,y,6*PSX+.6,fr+30);}
    for(let d=-290;d<PAR_D;d+=22){const x=EDGE+d*PSX,y=GB-d*PSY+12;if(r()<.5)continue;c.fillStyle=rgba(r()<.8?'#ffcf86':'#7ff3e3',.35);c.fillRect(x,y,1.6,5);}
    c.restore();}
  // the gold fin down the tower's corner, under the lip
  {const a=g2(EDGE,PAR_D);c.fillStyle=lin(c,0,a.y,0,a.y+60,[[0,rgba(C.gold,.8)],[1,rgba(C.gold,0)]]);c.fillRect(a.x-.6,a.y,1.6,60);gRect(3,a.x-1,a.y,2.4,60);}
  // the lip along the edge: its inner face, a gold top, its blue lights' housings
  {const a=g2(EDGE-7,PAR_D),b=g2(EDGE-7,-300),a2=g2(EDGE,PAR_D),b2=g2(EDGE,-300),h=9;
    c.fillStyle='#0b0b10';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(b.x,b.y-h);c.lineTo(a.x,a.y-h);c.closePath();c.fill();
    c.fillStyle='#16161c';c.beginPath();c.moveTo(a.x,a.y-h);c.lineTo(b.x,b.y-h);c.lineTo(b2.x,b2.y-h);c.lineTo(a2.x,a2.y-h);c.closePath();c.fill();
    c.strokeStyle=C.gold;c.lineWidth=1.3;c.beginPath();c.moveTo(a2.x,a2.y-h);c.lineTo(b2.x,b2.y-h);c.stroke();
    c.strokeStyle=rgba(C.goldL,.55);c.lineWidth=1;c.beginPath();c.moveTo(a.x,a.y-h);c.lineTo(b.x,b.y-h);c.stroke();
    {const q=new Path2D();q.moveTo(a2.x,a2.y-h);q.lineTo(b2.x,b2.y-h);gLine(3,1.9,q);const q2=new Path2D();q2.moveTo(a.x,a.y-h);q2.lineTo(b.x,b.y-h);gLine(3,1,q2);}
    for(const d of EDGE_LIGHTS){const q=g2(EDGE-3.5,d);c.fillStyle='#04050a';c.fillRect(q.x-2,q.y-h-2.2,4,2.4);}}}
const EDGE_LIGHTS=[-120,-80,-40,0,40,80,120,160,200];
// ---------- the deck ----------
function deck(c,X0){
  const fv=[g2(X0,PAR_D),g2(EDGE,PAR_D),g2(EDGE,E.NEAR),g2(X0,E.NEAR)];
  c.save();poly(c,fv);c.clip();c.save();c.transform(1,0,PSX,-PSY,0,GB);
  c.fillStyle=patAt(c,deckTex(),0,0,1/2);c.fillRect(X0-80,E.NEAR-20,EDGE-X0+160,PAR_D-E.NEAR+40);
  // grit and wear: the deck is swept, but the wind brings the city's dust up here
  {const r=rng(13);c.fillStyle=rgba('#2a2a33',.5);for(let i=0;i<500;i++){const x=X0+r()*(EDGE-X0),d=-300+r()*(PAR_D+300);c.fillRect(x,d,.6+r()*1.4,.4+r());}}
  // a puddle or two, holding the crown's cyan and the moon
  for(const [px,pd,pr] of [[150,40,34],[640,150,26],[700,10,40]]){c.save();c.translate(px,pd);c.scale(1,.5);
    c.fillStyle=rad(c,0,0,0,pr,[[0,'#0a1a20'],[.8,'#0c1418'],[1,rgba('#0c1418',0)]]);c.beginPath();c.arc(0,0,pr,0,TAU);c.fill();c.restore();}
  pad(c);
  // a gold line inlaid in the deck a stride in from the edge: the line not to cross
  c.fillStyle=rgba(C.gold,.55);c.fillRect(EDGE-34,E.NEAR,1.8,PAR_D-E.NEAR);gPlane(3,q=>q.rect(EDGE-34.4,E.NEAR,2.6,PAR_D-E.NEAR));
  c.restore();
  // the light on the deck: the crown's cyan over the back of it, the moon cold from the left, the pad's own glow
  c.save();c.globalCompositeOperation='lighter';
  {const q=g2(CROWN.x,PAR_D-20);c.save();c.translate(q.x,q.y);c.scale(1,.32);c.fillStyle=rad(c,0,0,10,620,[[0,rgba(C.cyan,.09)],[.4,rgba(C.cyan,.035)],[1,rgba(C.cyan,0)]]);c.beginPath();c.arc(0,0,620,0,TAU);c.fill();c.restore();}
  {const q=g2(MOON.x+60,PAR_D-120);c.fillStyle=rad(c,q.x,q.y,10,600,[[0,rgba('#8ea0c8',.06)],[.5,rgba('#8ea0c8',.02)],[1,rgba('#8ea0c8',0)]]);c.fillRect(X0,GB-PAR_D*PSY-40,EDGE+300-X0,PAR_D*PSY+260);}
  for(const F of FLOOD){const q=g2(lerp(F.x,PAD.x,.55),lerp(F.d,PAD.d,.6));c.save();c.translate(q.x,q.y);c.scale(1,.42);c.fillStyle=rad(c,0,0,4,150,[[0,rgba('#dfe9ff',.07)],[1,rgba('#dfe9ff',0)]]);c.beginPath();c.arc(0,0,150,0,TAU);c.fill();c.restore();}
  c.restore();
  c.restore();}
// ---------- the vent stack and plant at the back: louvred boxes, a fan housing ----------
function plant(c){for(const [x0,x1,d0,d1,h] of [[118,196,196,228,44],[214,250,206,228,30],[560,628,204,230,36]]){const fl=g2(x0,d0),fr=g2(x1,d0),br=g2(x1,d1),bl=g2(x0,d1);
    c.fillStyle='#09090d';c.beginPath();c.moveTo(fr.x,fr.y);c.lineTo(br.x,br.y);c.lineTo(br.x,br.y-h);c.lineTo(fr.x,fr.y-h);c.closePath();c.fill();
    c.fillStyle='#15151b';c.beginPath();c.moveTo(fl.x,fl.y-h);c.lineTo(fr.x,fr.y-h);c.lineTo(br.x,br.y-h);c.lineTo(bl.x,bl.y-h);c.closePath();c.fill();
    c.fillStyle='#0f0f14';c.fillRect(fl.x,fl.y-h,fr.x-fl.x,h);
    c.strokeStyle=rgba('#000000',.7);c.lineWidth=1.51;c.beginPath();for(let y=fl.y-h+5;y<fl.y-3;y+=4){c.moveTo(fl.x+3,y);c.lineTo(fr.x-3,y);}c.stroke();
    c.strokeStyle=rgba('#c8d4ff',.14);c.lineWidth=.5;c.beginPath();c.moveTo(fl.x,fl.y-h);c.lineTo(fr.x,fr.y-h);c.stroke();
    c.strokeStyle=rgba(C.cyan,.16);c.beginPath();c.moveTo(fl.x,fl.y-h+.5);c.lineTo(bl.x,bl.y-h+.5);c.stroke();}
  // a fan's round housing on the big box
  const f=g2(157,212);c.fillStyle='#050508';c.beginPath();c.ellipse(f.x,f.y-44,16,6,0,0,TAU);c.fill();c.strokeStyle=rgba('#c8d4ff',.2);c.lineWidth=1.01;c.beginPath();c.ellipse(f.x,f.y-44,16,6,0,Math.PI,TAU);c.stroke();}
// ---------- the scene ----------
// THE LAYERS (since V119: the page that shows the picture in layers, spike/layers/layers.js, asks for it band by band, as it does
// the yard's). only: 'far' the sky and the city at the horizon; 'near' the roof itself, from its crown and mast to the deck; 'mid',
// 'light' and 'over' nothing. Without only the picture is painted whole, as ever.
function paint(c,only){
  if(only==='light'||only==='over'||only==='mid')return;
  const X0=-160,X1=W+240,T0=-110;if(only!=='far')giltNew();
  if(!only||only==='far'){sky(c,X0,X1,T0);farCity(c,X0,X1);skyTier(c);}
  if(only==='far')return;
  crown(c);mast(c);
  parapet(c,X0-40);
  // the stuff of the roof at the back: the stair head, the plant, the floodlights, the windsock's pole
  for(const F of FLOOD)flood(c,F);plant(c);kiosk(c);
  {const b=g2(SOCK.x,SOCK.d);c.strokeStyle='#05060a';c.lineWidth=2;c.beginPath();c.moveTo(b.x,b.y);c.lineTo(b.x,b.y-118);c.stroke();c.fillStyle=C.gold;c.fillRect(b.x-2.5,b.y-120,5,3);gRect(3,b.x-2.5,b.y-120,5,3);
    c.strokeStyle=rgba('#c8d4ff',.18);c.lineWidth=.5;c.beginPath();c.moveTo(b.x-.8,b.y);c.lineTo(b.x-.8,b.y-118);c.stroke();}
  deck(c,X0-40);edge(c);scaffoldHeads(c);
  // the near edge of the picture: the deck going on toward us into the dark
  E.fallKeep(c,X0,X1+120,GB-30,[[GB-30,0],[GB+140,.55]],null,.06);}
// ---------- what moves ----------
// The moving lights are stamped from small sprites made once (a glow, a soft cloud; the searchlights' beams are the shared soft piece), so a frame costs little.
const SPR={};function sprite(key,w,h,fn){if(SPR[key])return SPR[key];const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'),w,h);return SPR[key]=cv;}
const glowSpr=col=>sprite('g'+col,64,64,(g,w)=>{g.fillStyle=rad(g,w/2,w/2,0,w/2,[[0,rgba(col,1)],[.25,rgba(col,.45)],[.6,rgba(col,.12)],[1,rgba(col,0)]]);g.fillRect(0,0,w,w);});
const cloudSpr=()=>sprite('cloud',128,64,(g,w,h)=>{g.save();g.scale(1,h/w);g.fillStyle=rad(g,w/2,w/2,0,w/2,[[0,rgba('#2a2c40',.9)],[.6,rgba('#2a2c40',.4)],[1,rgba('#2a2c40',0)]]);g.fillRect(0,0,w,w);g.restore();});
function glowAt(x,y,r,col,a,sq){ctx.globalAlpha=a;ctx.drawImage(glowSpr(col),x-r,y-r*(sq||1),r*2,r*2*(sq||1));}
const STREAKS=(()=>{const r=rng(5),a=[];for(let i=0;i<46;i++)a.push({y:-90+r()*560,len:30+r()*120,sp:500+r()*700,ph:r()*3000,a:.05+r()*.12,w:.4+r()*.6});return a;})();
const WISPS=(()=>{const r=rng(7),a=[];for(let i=0;i<7;i++)a.push({y:120+r()*150,rx:90+r()*160,ry:4+r()*8,sp:40+r()*70,ph:r()*1600});return a;})();
// the cloud tearing past high over the roof, lit from below by the city (since V82: the sky over the roof was empty)
// (one sprite each, the warm underside in it: six of them over the whole sky cost about as much as the wisps below them)
const RACK=(()=>{const r=rng(29),a=[];for(let i=0;i<6;i++)a.push({y:-140+r()*230,rx:90+r()*120,ry:7+r()*10,sp:70+r()*90,ph:r()*1900,a:.45+r()*.25});return a;})();
const cloudLit=()=>sprite('cloudL',128,64,(g,w,h)=>{g.save();g.scale(1,h/w);g.fillStyle=rad(g,w/2,w/2,0,w/2,[[0,rgba('#24263a',.9)],[.6,rgba('#24263a',.42)],[1,rgba('#24263a',0)]]);g.fillRect(0,0,w,w);
  g.fillStyle=rad(g,w/2,w*.7,0,w*.46,[[0,rgba('#a8583c',.75)],[.5,rgba('#7a3e34',.32)],[1,rgba('#7a3e34',0)]]);g.fillRect(0,0,w,w);g.restore();});
const GRIT=(()=>{const r=rng(9),a=[];for(let i=0;i<40;i++)a.push({d:-20+r()*230,sp:180+r()*260,ph:r()*1200,hop:1+r()*4});return a;})();
// the drain as the roof shows it, from the hero's (0 until the round, then up to 1 over 1.6 s, sk_story.js): d; the four rings'
// (g: the crown's first, the edge's last, each over a little over half of it); and the crown's flare with the shot (f: up at once,
// gone as the drain ends), read back from how far the drain has gone (the inverse of its smoothstep), so nothing is kept a frame
const DR0={d:0,g:[0,0,0,0],f:0},TARN='#2a2e36',E32=Math.exp(-3.2);
function drain(){const K=typeof hero==='function'?hero():null,d=K?clamp(K.drain||0,0,1):0;if(!(d>0))return DR0;
  const u=.5-Math.sin(Math.asin(clamp(1-2*d,-1,1))/3),f=Math.min(1,u*25)*Math.max(0,(Math.exp(-u*3.2)-E32)/(1-E32));
  return{d,g:[0,1,2,3].map(i=>{const v=clamp((d-i*.15)/.55,0,1);return v*v*(3-2*v);}),f};}
function live(){const t=S.t,Dr=drain();E.above('roof',-160,W+240,-392,c=>{skyTier(c);const G=GILT;GILT=null;crown(c);mast(c);GILT=G;});ctx.save();
  // the gilt going out: a dark tarnish laid over each ring's gold as its share of the drain comes, and the crown's cyan left on the
  // dead blades, brighter while the flare lasts
  if(Dr.d>0&&GILT){ctx.globalCompositeOperation='multiply';ctx.fillStyle=TARN;ctx.strokeStyle=TARN;ctx.lineCap='round';
    for(let g=0;g<4;g++){const a=Dr.g[g];if(!(a>0))continue;ctx.globalAlpha=a;ctx.fill(GILT.f[g]);for(const L of GILT.s)if(L.g===g){ctx.lineWidth=L.w;ctx.stroke(L.p);}
      ctx.save();ctx.transform(1,0,PSX,-PSY,0,GB);ctx.fill(GILT.pl[g]);ctx.restore();}
    ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Dr.g[0];ctx.strokeStyle=rgba(C.cyan,.32+.5*Dr.f);ctx.lineWidth=1.03+.57*Dr.f;ctx.stroke(GILT.cy);
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;}
  // the rack of cloud high up, going by fast, its underside warm with the city's light
  {const cl=cloudLit();for(const w of RACK){const x=((w.ph+t*w.sp)%2100)-400;ctx.globalAlpha=w.a;ctx.drawImage(cl,x-w.rx,w.y-w.ry*4,w.rx*2,w.ry*8);}ctx.globalAlpha=1;}
  // cloud tearing past at the height of the roof
  const cs=cloudSpr();for(const w of WISPS){const x=((w.ph+t*w.sp)%1700)-300;ctx.globalAlpha=.4;ctx.drawImage(cs,x-w.rx,w.y-w.ry*4,w.rx*2,w.ry*8);}
  ctx.globalCompositeOperation='lighter';
  // the crown breathes, and two searchlights sweep the cloud from it
  {const b=g2(CROWN.x,CROWN.d),pulse=.55+.45*Math.sin(t*1.3),y0=b.y-118-150;glowAt(b.x,y0,170,C.cyan,.06+.06*pulse,.7);
    // (the shot's own light: the crown flares as the round goes through him, its cyan out over the deck and the people on it)
    if(Dr.f>.004){glowAt(b.x,b.y-70,250,C.cyan,.62*Dr.f,.9);glowAt(b.x,y0,160,C.cyanL,.6*Dr.f,.35);glowAt(b.x,y0-200,120,C.cyan,.3*Dr.f,2.4);
      const q=g2(CROWN.x+140,PAR_D-90);glowAt(q.x,q.y,640,C.cyan,.24*Dr.f,.3);}
    // (soft beams fading into the cloud: the shared piece)
    for(const [ph,sp] of [[0,.35],[2.4,.27]]){const a=-Math.PI/2+Math.sin(t*sp+ph)*.85;softCone(ctx,b.x,y0-60,4,62,900,'#dff6ff',.13+.22*Dr.f,a-Math.PI/2,1.4);}}
  // the pad's edge lights, a slow chase round the ring
  {const {x,d,r}=PAD;for(let k=0;k<PAD_N;k++){const a=k/PAD_N*TAU,q=g2(x+Math.cos(a)*(r+5),d+Math.sin(a)*(r+5)),ch=Math.pow(Math.max(0,Math.cos((k/PAD_N-t*.35)*TAU)),6),on=(.45+.55*ch)*(k%2?1-Dr.g[2]:1);if(on<=.004)continue;
    glowAt(q.x,q.y,7+5*ch,k%2?'#ffcf86':'#7ff3e3',.45*on);ctx.globalAlpha=.7*on;ctx.fillStyle='#fffaf0';ctx.fillRect(q.x-.8,q.y-.8,1.6,1.6);}}
  // blue lights along the edge, steady
  for(const d of EDGE_LIGHTS){const q=g2(EDGE-3.5,d);glowAt(q.x,q.y-11,9,'#6fb7ff',.5);ctx.globalAlpha=.8;ctx.fillStyle='#e0f0ff';ctx.fillRect(q.x-.8,q.y-12,1.6,1.6);}
  // red lights: up the mast, on the parapet's end post, on the stair head; they blink together
  {const on=Math.pow(Math.max(0,Math.sin(t*2.2)),10),b=g2(MAST.x,MAST.d);if(on>.02){for(const y of MAST_LIGHTS(b.y)){glowAt(b.x,y,12,'#ff3a2a',.8*on);ctx.globalAlpha=on;ctx.fillStyle='#ffd0c0';ctx.fillRect(b.x-1,y-1,2,2);}
      const e=g2(EDGE,PAR_D+2);glowAt(e.x,e.y-PAR_H-36,10,'#ff3a2a',.8*on);const k=g2((KIOSK.x0+KIOSK.x1)/2,KIOSK.d0+20);glowAt(k.x,k.y-KIOSK.h-4,9,'#ff3a2a',.7*on);}}
  // the city's lights far below twinkle
  {const r=rng(Math.floor(t*6));ctx.fillStyle='#ffe9c0';for(let i=0;i<10;i++){const x=900+r()*230,y=HOR+20+r()*300;ctx.globalAlpha=.5*r();ctx.fillRect(x,y,1.2,1.2);}}
  // wind: streaks of it across everything, grit skittering over the deck
  ctx.globalAlpha=1;ctx.strokeStyle='#c8d4ff';for(const s2 of STREAKS){const x=((s2.ph+t*s2.sp)%1600)-300;ctx.globalAlpha=s2.a;ctx.lineWidth=s2.w;ctx.beginPath();ctx.moveTo(x,s2.y);ctx.lineTo(x+s2.len,s2.y+s2.len*.04);ctx.stroke();}
  ctx.fillStyle='#8a8478';for(const g of GRIT){const x=((g.ph+t*g.sp)%1300)-200;if(x>EDGE)continue;const q=g2(x,g.d),hop=Math.abs(Math.sin(t*9+g.ph))*g.hop;ctx.globalAlpha=.35;ctx.fillRect(q.x,q.y-hop,1.2,.8);}
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  // the windsock, snapping out from its pole
  {const b=g2(SOCK.x,SOCK.d),y=b.y-112,L=40,fl=t*13,sockGold=Dr.g[3]>0?mix(C.gold,'#23231f',Dr.g[3]):C.gold;ctx.save();ctx.translate(b.x,y);
    const pts=[];for(let i=0;i<=8;i++){const u=i/8;pts.push({x:u*L,y:Math.sin(fl-u*4)*u*3+u*3});}
    for(let i=0;i<8;i++){const a=pts[i],q=pts[i+1],w0=lerp(6,3,i/8),w1=lerp(6,3,(i+1)/8);ctx.fillStyle=i%2?'#0d0c10':sockGold;
      ctx.beginPath();ctx.moveTo(a.x,a.y-w0);ctx.lineTo(q.x,q.y-w1);ctx.lineTo(q.x,q.y+w1);ctx.lineTo(a.x,a.y+w0);ctx.closePath();ctx.fill();}
    ctx.restore();}
  ctx.restore();}
// over the fighters (optional): the nearest of the wind, fast and faint
const NEAR=(()=>{const r=rng(15),a=[];for(let i=0;i<14;i++)a.push({y:150+r()*360,len:80+r()*160,sp:900+r()*800,ph:r()*3000,a:.04+r()*.07});return a;})();
function fore(){const t=S.t;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='#d8e2ff';ctx.lineWidth=.6;
  for(const s2 of NEAR){const x=((s2.ph+t*s2.sp)%1800)-400;ctx.globalAlpha=s2.a;ctx.beginPath();ctx.moveTo(x,s2.y);ctx.lineTo(x+s2.len,s2.y+s2.len*.03);ctx.stroke();}
  ctx.restore();}
// the light that rims a fighter: the moon over the left of the sky (the crown's cyan while it flares with the shot)
function light(f){const F=drain().f;if(!(F>.02))return{light:{x:MOON.x-f.dep*PSX,y:MOON.y+f.dep*PSY},col:'#c8d6ff'};
  const b=g2(CROWN.x,CROWN.d);return{light:{x:lerp(MOON.x,b.x,F)-f.dep*PSX,y:lerp(MOON.y,b.y-190,F)+f.dep*PSY},col:mix('#c8d6ff','#8ff5ea',F)};}
// where things are, for the scenes that use the roof
const LAYOUT={edge:EDGE,parapet:PAR_D,pad:PAD,door:{x:(KIOSK.door[0]+KIOSK.door[1])/2,dep:KIOSK.d0},crown:CROWN,mast:MAST,horizon:HOR};
// the light on the fight (the style guide's rule 8, sceneSet in sk_scene_glue.js): the moon on the roof's deck and the parapet behind the fight
const SET={col:'#d6e0ff',soft:1,y:[GB-340,GB-260,GB-60,GB+20]};
E.S.roof={bands:1,set:SET,paint,live,fore,light,LAYOUT};
})();
// ===== ENV ROOF END =====
