// ===== ENV VIADUCT =====
// Under the viaduct, between the Avenue and the Tower Road's ramp: the road runs in under the raised highway, seen from low over the
// tarmac, looking back at whoever is coming (so what they have passed goes away behind them). The deck overhead on its cross beams, two
// rows of concrete columns with a sodium lamp on each, the wet road with its lines and the lamps in it, and the city's lights between the
// columns. Everything stands in one simple perspective about VP: a point X across, Y up and z off is at VP.x+X*k, VP.y+(H-Y)*k, k=F/z.
// What is still (the haze, the planes) is painted once; the columns, the beams, the lamps and the lines go by with S.dive.run, how far
// they have ridden (sk_ride.js). It has no card of its own: the Tower Road's stage shows it while S.hwy.phase is 'dive' (sk_rideui.js).
(()=>{const E=EnvLook,{clamp,lerp}=E,VP={x:450,y:235},H=46,F=300,D=290,CEIL=284,HALF=350,CX=212,CW=46;
const px=(X,k)=>VP.x+X*k,py=(Y,k)=>VP.y+(H-Y)*k,run=()=>typeof S!=='undefined'&&S.dive?S.dive.run:0;
const SPR={};
function spot(r,g,b){const q=r+','+g+','+b;if(SPR[q])return SPR[q];const v=document.createElement('canvas');v.width=v.height=64;const x=v.getContext('2d'),G=x.createRadialGradient(32,32,0,32,32,32);
  for(const [t,a] of [[0,1],[.2,.55],[.45,.2],[.75,.05],[1,0]])G.addColorStop(t,`rgba(${q},${a})`);x.fillStyle=G;x.fillRect(0,0,64,64);return SPR[q]=v;}
function quad(c,a){c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(a[2],a[3]);c.lineTo(a[4],a[5]);c.lineTo(a[6],a[7]);c.closePath();c.fill();}
// what never moves: the night between the columns with the city's lights in it, the deck overhead, the road, the haze at the far end
function paint(c){const X0=-160,X1=1240,Y0=-100,Y1=900,far=.02;
  let g=c.createLinearGradient(0,-60,0,VP.y);g.addColorStop(0,'#0c0f1d');g.addColorStop(.7,'#1d1a2a');g.addColorStop(1,'#4a3024');c.fillStyle=g;c.fillRect(X0,Y0,X1-X0,VP.y-Y0);
  // the city between the columns: blocks, and their windows out of focus
  let r=7;const rnd=()=>{r=(r*16807)%2147483647;return r/2147483647;};
  for(let i=0;i<46;i++){const x=X0+rnd()*(X1-X0),h=16+rnd()*62*(.4+Math.abs(x-VP.x)/500);c.fillStyle=i%2?'#14131f':'#1a1724';c.fillRect(x,VP.y-h,18+rnd()*44,h);}
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<120;i++){const x=X0+rnd()*(X1-X0),y=VP.y-3-rnd()*rnd()*74,s=1.4+rnd()*4*(.4+Math.abs(x-VP.x)/420);c.globalAlpha=.16+rnd()*.34;c.drawImage(rnd()<.8?spot(255,178,94):spot(150,190,255),x-s,y-s,2*s,2*s);}c.restore();
  // the deck overhead: its underside runs to the far end
  const K=7;c.fillStyle='#0d0b12';quad(c,[px(-HALF,far),py(CEIL,far),px(HALF,far),py(CEIL,far),px(HALF,K),py(CEIL,K),px(-HALF,K),py(CEIL,K)]);
  g=c.createRadialGradient(VP.x,VP.y,0,VP.x,VP.y,330);g.addColorStop(0,'rgba(255,170,92,.5)');g.addColorStop(.25,'rgba(190,104,48,.26)');g.addColorStop(1,'rgba(60,30,20,0)');c.save();c.beginPath();c.rect(X0,Y0,X1-X0,VP.y-Y0);c.clip();c.fillStyle=g;c.fillRect(X0,Y0,X1-X0,Y1-Y0);c.restore();
  // the road, wet: the far end's haze lies along it
  g=c.createLinearGradient(0,VP.y,0,Y1);g.addColorStop(0,'#7a4a2a');g.addColorStop(.05,'#4a3024');g.addColorStop(.2,'#2a2028');g.addColorStop(.5,'#1a1720');g.addColorStop(1,'#100e16');c.fillStyle=g;c.fillRect(X0,VP.y,X1-X0,Y1-VP.y);
  c.fillStyle='rgba(12,10,16,.62)';quad(c,[px(-HALF,far),py(0,far),X0,VP.y+2,X0,Y1,px(-HALF+60,K),py(0,K)]);quad(c,[px(HALF,far),py(0,far),X1,VP.y+2,X1,Y1,px(HALF-60,K),py(0,K)]);
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.34;c.drawImage(spot(255,176,98),VP.x-46,VP.y-30,92,Y1-VP.y);c.globalAlpha=.8;c.drawImage(spot(255,196,130),VP.x-70,VP.y-26,140,52);c.restore();
  // the solid lines at the road's edges
  c.fillStyle='rgba(214,190,150,.5)';for(const s of [-1,1])quad(c,[px(s*166,far),py(0,far),px(s*171,far),py(0,far),px(s*171,K),py(0,K),px(s*166,K),py(0,K)]);}
// a column's face or a beam's, as a picture: cast concrete, sunk into the far end's haze as it goes away (a: how clear it is, dk: how
// dark it stands against the lamps behind it); and a column's side toward the road, in upright slices from its near edge to its far one
const HZ=v=>`rgba(104,62,38,${v})`;
function cast(c,im,x,y,w,h,a,dk){if(w<.6||x>1300||x+w<-200)return;c.drawImage(im,x,y,w,h);c.fillStyle=`rgba(8,7,12,${dk*a})`;c.fillRect(x,y,w,h);c.fillStyle=HZ(1-a);c.fillRect(x,y,w,h);}
function side(c,im,x0,i1,k,k1,a){const n=Math.max(2,Math.min(8,Math.ceil(Math.abs(i1-x0)/14))),W=im.width/n;for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,ka=lerp(k,k1,(u+v)/2),xa=lerp(x0,i1,u),xb=lerp(x0,i1,v),x=Math.min(xa,xb),w=Math.abs(xb-xa)+.6;
    c.drawImage(im,i*W,0,W,im.height,x,py(CEIL,ka),w,CEIL*ka);}
  const q=[x0,py(0,k),i1,py(0,k1),i1,py(CEIL,k1),x0,py(CEIL,k)];c.save();c.globalCompositeOperation='overlay';c.fillStyle=`rgba(255,170,90,${.55*a})`;quad(c,q);c.restore();c.fillStyle=HZ(1-a);quad(c,q);}
// one row of it, z off: the beam under the deck, a column at each side with its lamp, the lamp's light on the road and in it
function row(c,z,near){const k=F/z,k1=F/(z+54),fog=clamp(1-(z-200)/2900,0,1),a=fog;if(k<.075)return;
  const mixc=(r,g,b)=>`rgb(${Math.round(lerp(104,r,a))},${Math.round(lerp(62,g,a))},${Math.round(lerp(38,b,a))})`;
  const A=E.pic('viaduct');if(!near){c.fillStyle=mixc(24,20,29);c.fillRect(px(-HALF,k),py(CEIL,k),2*HALF*k,26*k);if(A)cast(c,A.im.beam,px(-HALF,k),py(CEIL,k),2*HALF*k,26*k,a,.62);c.fillStyle=mixc(92,60,36);c.fillRect(px(-HALF,k),py(CEIL-26,k)-Math.max(1,2.2*k),2*HALF*k,Math.max(1,2.2*k));}
  // (two long lamps under each beam: what goes over their heads)
  if(!near){c.save();c.globalCompositeOperation='lighter';for(const s of [-1,1]){const lx=px(s*74,k),ly=py(CEIL-31,k);c.globalAlpha=.5*a;c.drawImage(spot(255,176,96),lx-92*k,ly-34*k,184*k,68*k);c.globalAlpha=.9*a+.1;c.fillStyle='#ffdca8';c.fillRect(lx-40*k,ly-2.4*k,80*k,4.8*k);c.globalAlpha=.26*a;c.drawImage(spot(255,190,120),lx-46*k,py(0,k)-7*k,92*k,34*k);}c.restore();}
  for(const s of [-1,1]){const x0=px(s*CX,k),x1=px(s*(CX+CW),k),i1=px(s*CX,k1);
    // its side toward the road, in its neighbour's light; its face, coming away from us; a painted band round its foot
    c.fillStyle=mixc(116,74,42);quad(c,[x0,py(0,k),i1,py(0,k1),i1,py(CEIL,k1),x0,py(CEIL,k)]);
    c.fillStyle=mixc(38,31,38);c.fillRect(Math.min(x0,x1),py(CEIL,k),Math.abs(x1-x0),CEIL*k);c.fillStyle=mixc(66,50,46);c.fillRect(s>0?x0:x0-5*k,py(CEIL,k),5*k,CEIL*k);
    if(A){side(c,A.im.column,x0,i1,k,k1,a);cast(c,A.im.column,Math.min(x0,x1),py(CEIL,k),Math.abs(x1-x0),CEIL*k,a,.72);}
    if(!A){c.fillStyle=mixc(150,112,44);c.fillRect(Math.min(x0,x1),py(34,k),Math.abs(x1-x0),12*k);}
    c.save();c.globalCompositeOperation='lighter';const lx=px(s*(CX-7),k),ly=py(176,k);
    c.globalAlpha=.95*a+.05;c.fillStyle='#ffe2b4';c.fillRect(lx-5*k,ly-2*k,10*k,4*k);c.globalAlpha=.62*a;c.drawImage(spot(255,172,88),lx-66*k,ly-66*k,132*k,132*k);
    // (its pool on the road, and itself in the wet)
    c.globalAlpha=.30*a;c.drawImage(spot(255,164,84),px(s*130,k)-130*k,py(0,k)-15*k,260*k,30*k);c.globalAlpha=.34*a;c.drawImage(spot(255,190,116),lx-9*k,py(0,k)-6*k,18*k,120*k);c.restore();}}
function rows(){const o=run()%D,L=[];for(let i=11;i>=0;i--)L.push(o+i*D+26);return L;}
function dash(c,z0,z1){const a=Math.max(34,z0),b=z1;if(b<=a)return;const k0=F/a,k1=F/b;c.globalAlpha=clamp(1-(a-200)/2400,.1,.85)*clamp((a-20)/150,.22,1);quad(c,[px(-2.6,k0),py(0,k0),px(2.6,k0),py(0,k0),px(2.6,k1),py(0,k1),px(-2.6,k1),py(0,k1)]);}
function live(){const c=ctx,R=rows();
  c.save();c.fillStyle='#e8d8b8';const o=run()%145;for(let i=18;i>=0;i--)dash(c,o+i*145-70,o+i*145);c.restore();
  for(const z of R)row(c,z,0);
  // grit and wet coming off the road, streaks of it drawn out from the far end
  const V=typeof S!=='undefined'&&S.dive?S.dive.V/1050:1;c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.strokeStyle='#ffd9a8';let q=3;const rn=()=>{q=(q*16807)%2147483647;return q/2147483647;};
  c.beginPath();for(let i=0;i<34;i++){const X=(rn()-.5)*620,Y=rn()*200+4,z=(rn()*900+run()*(.9+rn()*.4))%900+40,k0=F/z,k1=F/(z+46*V+6);c.moveTo(px(X,k0),py(Y,k0));c.lineTo(px(X,k1),py(Y,k1));}c.globalAlpha=.16;c.lineWidth=1.1;c.stroke();c.restore();}
// the columns nearer than z, over what goes by beyond them
function nearer(c,z){for(const q of rows())if(q<z)row(c,q,1);}
// the light that rims a rider: the lamps go by him, one side and then the other
function light(f){const u=run()/D*Math.PI*2,s=Math.sin(u);void f;return{dir:{x:.75*s,y:-.72},col:'#ffba74',rk:1.05+.35*Math.abs(Math.cos(u))};}
function below(c,x0,x1,y0,y1){c.fillStyle='#0c0a11';c.fillRect(x0,y0,x1-x0,y1-y0);}
E.S.viaduct={paint,live,light,ground:.2,table:()=>false,div:()=>false,below,nearer,VP,H,F,spot};
// its pictures (env_pics.js): the still night, the deck and the road; the columns and the beams go by with theirs
if(E.dress)E.dress('viaduct',{keepSet:true,keepBelow:true});
})();
// ===== ENV VIADUCT END =====
