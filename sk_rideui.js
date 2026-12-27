// ===== THE RIDE BETWEEN, ON THE PAGE =====
// What the chase from the Avenue to the Tower Road (sk_ride.js) needs drawn: the road under the viaduct in place of the Tower Road while
// they are under it (envx/env_viaduct.js), the lorry across it, the bikes' shadows and lamps in the wet there, the flare and its light, and
// the flash of the cut. Nothing here writes what the game reads.
const rideVia=()=>EnvLook.S.viaduct&&S.hwy&&S.hwy.phase==='dive'&&S.dive?EnvLook.S.viaduct:null;
{const ek=envKey;envKey=function(){const k=ek();return k==='highway'&&rideVia()?'viaduct':k;};}
if(typeof SCENE_WORLD==='object')SCENE_WORLD.viaduct='city';
if(typeof SCENE_NIGHT==='object')SCENE_NIGHT.viaduct=0;
const RIDE_SPR={};
function rideSpr(r,g,b){const k=r+','+g+','+b;if(RIDE_SPR[k])return RIDE_SPR[k];const v=document.createElement('canvas');v.width=v.height=64;const x=v.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);
  for(const [t,a] of [[0,1],[.16,.6],[.4,.22],[.7,.06],[1,0]])q.addColorStop(t,`rgba(${k},${a})`);x.fillStyle=q;x.fillRect(0,0,64,64);return RIDE_SPR[k]=v;}
// (a puff of smoke: soft right across, not bright in its middle)
const RIDE_PUFF={};
function ridePuff(r,g,b){const k=r+','+g+','+b;if(RIDE_PUFF[k])return RIDE_PUFF[k];const v=document.createElement('canvas');v.width=v.height=64;const x=v.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);
  for(const [t,a] of [[0,.62],[.3,.52],[.6,.28],[.85,.07],[1,0]])q.addColorStop(t,`rgba(${k},${a})`);x.fillStyle=q;x.fillRect(0,0,64,64);return RIDE_PUFF[k]=v;}
// ---------- the lorry ----------
// The Nightglass's delivery lorry, out late with the morning edition (the lore's paper): the flatbed's own cab, chassis and wheels
// (TruckLook) under a high canvas body, seen square on as it pulls across the road; drawn at its distance, its foot on the road
let RIDE_TILT=null;
function rideTilt(){if(RIDE_TILT)return RIDE_TILT;const v=RIDE_TILT=document.createElement('canvas'),s=2;v.width=286*s;v.height=128*s;const c=v.getContext('2d');c.scale(s,s);
  const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,'#2c4a46');g.addColorStop(.5,'#1d3330');g.addColorStop(1,'#101c1c');c.fillStyle=g;c.beginPath();c.moveTo(4,14);c.quadraticCurveTo(143,2,282,14);c.lineTo(282,126);c.lineTo(4,126);c.closePath();c.fill();
  // the hoops under the canvas, its folds between them, the rope along its foot
  for(let i=0;i<=6;i++){const x=8+i*45;c.fillStyle='rgba(255,214,150,.10)';c.fillRect(x,10,2.4,116);c.fillStyle='rgba(0,0,0,.28)';c.fillRect(x+2.4,10,7,116);}
  c.fillStyle='rgba(6,8,10,.55)';c.fillRect(4,113,278,13);c.strokeStyle='#b39a5e';c.lineWidth=1.4;c.beginPath();for(let i=0;i<=24;i++){const x=6+i*11.4;i?c.lineTo(x,i%2?115:120):c.moveTo(x,117);}c.stroke();
  if(typeof EnvSigns!=='undefined'){EnvSigns.paint(c,'The Nightglass',143,74,36,'#e9d6a4',{run:1,taper:1,bold:1.5,shade:'#7a2418',wear:.25});EnvSigns.paint(c,'MORNING EDITION',143,94,9,'#e9d6a4',{hand:'trade',space:.3,a:.85,wear:.25});}
  c.strokeStyle='rgba(233,214,164,.6)';c.lineWidth=1;c.beginPath();c.moveTo(50,34);c.lineTo(236,34);c.moveTo(50,99);c.lineTo(236,99);c.stroke();return v;}
const RIDE_OWN={id:'ng',co:'THE NIGHTGLASS',no:'DELIVERIES'};
const RIDE_LORRY={k:1.45,len:430};
function rideLorryAt(q){const V=EnvLook.S.viaduct,k=V.F/Math.max(24,q.z);return{k,x:V.VP.x+q.X*k,y:V.VP.y+V.H*k,dep:(GB-(V.VP.y+V.H*k))/PSY};}
function rideLorry(q){const a=rideLorryAt(q),s=a.k*RIDE_LORRY.k,c=ctx,T={kind:'truck',x:0,gy:0,dep:0,fa:1,bed:70,drums:0,lamp:1,wreck:0,burn:0,jolt:0,wheel:q.t*9,roll:0,own:RIDE_OWN};
  c.save();c.fillStyle='rgba(4,3,8,.6)';c.beginPath();c.ellipse(a.x,a.y+2*a.k,RIDE_LORRY.len*.56*s,9*s,0,0,TAU);c.fill();
  c.translate(a.x,a.y);c.scale(s,s);c.rotate(q.dip||0);c.translate(-RIDE_LORRY.len/2,0);
  if(typeof TruckLook!=='undefined')TruckLook.draw(c,T,{dir:{x:-.35,y:-1},now:S.t,noShadow:true});
  c.drawImage(rideTilt(),-8,-192,286,128);
  // (its wheels locked, smoke comes off them and is left behind)
  {const sm=ridePuff(168,150,140);for(const ax of [64,118,356])for(let i=0;i<5;i++){const u=q.t-DIVE.T.in-.16-i*.075;if(u<=0||u>.85)continue;const r=12+66*u+i*2;c.globalAlpha=.34*(1-u/.85)*Math.min(1,u*14);c.drawImage(sm,ax-u*(150-22*i)-r,-10-u*34-r*.8,2*r,1.7*r);}c.globalAlpha=1;}
  // its lamps go ahead of it across the road, and the haze takes it as it goes
  c.globalCompositeOperation='lighter';c.globalAlpha=.8;c.drawImage(rideSpr(255,226,170),430-70,-60-70,140,140);c.globalAlpha=.28;c.drawImage(rideSpr(255,214,150),430-20,-30,420,60);c.restore();}
// (before it is seen: its lamps on the road from the left between the columns, coming on)
function rideWarn(u){const V=EnvLook.S.viaduct,z=236,k=V.F/z,y=V.VP.y+V.H*k,x=V.VP.x+(-330+190*u*u)*k,c=ctx,s=rideSpr(255,226,170);c.save();c.globalCompositeOperation='lighter';
  c.globalAlpha=.62*u;c.drawImage(s,x-330*k,y-26*k,660*k,58*k);c.globalAlpha=.5*u;c.drawImage(s,x-210*k,y-150*k,420*k,240*k);c.globalAlpha=.34*u;c.drawImage(s,x-60*k,y-64*k,520*k,46*k);c.restore();}
// (no weapon leaves its trail in that shot: the road goes by the blade there, not the blade by the road)
{const dt=drawTrail;drawTrail=function(){if(!rideVia())return dt.apply(this,arguments);};}
// (nor do the sparks of magic that drift about Ilyas: they go by where he would sit upright, and hang over him as he slides)
{const em=drawElfFx;drawElfFx=function(){if(!rideVia())return em.apply(this,arguments);};}
// ---------- the bikes under the viaduct: what they throw on the road ----------
{const ds=drawVehShadow;drawVehShadow=function(B){if(!rideVia()||B.kind!=='bike')return ds.apply(this,arguments);if(B.hide)return;const x=prjX(B.x,B.dep),y=prjY(GB,B.dep),k=B.vk||1,r=Math.min(1.5,Math.abs(B.vroll||0)),st=B.style==='street',c=ctx,cs=Math.abs(Math.cos(B.vyaw||0));
  c.save();c.fillStyle='rgba(3,2,8,.55)';c.beginPath();c.ellipse(x+Math.sin(B.vroll||0)*26*k*(1-cs),y,(20+46*Math.sin(r)*(1-cs)+58*cs)*k,(4.4+9*Math.sin(r)*cs)*k,0,0,TAU);c.fill();
  // (the wet thrown up off its tyres, to both sides and behind it)
  {const V=S.dive.V/1450,m=ridePuff(206,186,170);for(const s of [-1,1]){const j=.8+.2*Math.sin(S.t*61+s*2+x),w=(34+16*j)*k;c.globalAlpha=.20*V*j;c.drawImage(m,x+s*(12*k+w*.42)-w/2,y-17*k*j,w,23*k*j);}
    for(let i=0;i<3;i++){const u=(S.t*2.3+i/3)%1,w=(30+44*u)*k;c.globalAlpha=.13*V*(1-u)*Math.min(1,u*6);c.drawImage(m,x-w/2+Math.sin(i*2.1+S.t*3)*7*k,y-(10+34*u)*k-w*.3,w,w*.62);}}
  // its lamp in the wet, a long streak toward us, and spread on the road ahead of it
  c.globalCompositeOperation='lighter';const s=st?rideSpr(255,214,140):rideSpr(150,246,234),up=Math.cos(r);c.globalAlpha=.5*up+.1;c.drawImage(s,x-13*k,y-8*k,26*k,130*k);c.globalAlpha=.24;c.drawImage(s,x-120*k,y-12*k,240*k,44*k);
  // (down on its side: hot where the frame meets the road)
  if(r>.7){const a=sstep((r-.7)/.4),h=rideSpr(255,196,96);c.globalAlpha=a*(.55+.2*Math.sin(S.t*73));c.drawImage(h,x-64*k,y-13*k,128*k,24*k);c.globalAlpha=a*.8;c.drawImage(h,x-16*k,y-9*k,32*k,16*k);}c.restore();};}
// ---------- the morning edition ----------
// Bundles of it burst as the lorry stops: loose pages hang in the air under the viaduct, turning over, and the camera and then Ilyas go
// through them. Each stays where it is in the road's own space but for the wind of them going by (S.dive.sheet: how far they had ridden
// when the first came loose).
let RIDE_PAGE=null;
function ridePageArt(){if(RIDE_PAGE)return RIDE_PAGE;const v=RIDE_PAGE=document.createElement('canvas'),s=4;v.width=30*s;v.height=42*s;const c=v.getContext('2d');c.scale(s,s);c.fillStyle='#e3d7bd';c.fillRect(0,0,30,42);c.fillStyle='#1c1a1c';if(typeof EnvSigns!=='undefined'){const f=EnvSigns.fit('THE NIGHTGLASS',3.9,26,{hand:'wedge'});EnvSigns.mark(c,'THE NIGHTGLASS',15,5.7,f.size,'#1c1a1c',{hand:'wedge',x:f.x});}
  c.fillRect(1.6,6.8,26.8,.35);c.fillRect(1.6,7.5,26.8,.2);c.globalAlpha=.9;c.fillRect(2,9,26,1.8);c.fillRect(2,11.8,19,1.8);c.globalAlpha=.75;c.fillRect(2,15.4,16.6,11.6);c.fillStyle='#8a8074';c.globalAlpha=.8;c.beginPath();c.arc(8,21,2.4,0,TAU);c.fill();c.fillRect(11,18,6,9);
  c.fillStyle='#4b453f';c.globalAlpha=.62;for(let col=0;col<3;col++)for(let i=0;i<24;i++){const x=2+col*8.9,y=15.4+i*1.05;if(col<2&&y<28)continue;c.fillRect(x,y,i%7===6?4.6:7.9,.46);}return v;}
const RIDE_SHEETS=(()=>{let a=41;const r=()=>{a=(a*16807)%2147483647;return a/2147483647;},L=[];for(let i=0;i<26;i++){const side=r()<.5?-1:1;L.push({r:420*Math.pow((i+.4)/26,1.25)-30,X:side*(46+r()*126),Y:8+r()*130,a:r()*6.3,w:(r()-.5)*5,fl:2.4+r()*3.4,p:r()*6.3,drift:side*(20+r()*50),k:.85+r()*.4});}return L;})();
function ridePages(items){const V=EnvLook.S.viaduct,q=S.dive;for(const g of RIDE_SHEETS){const z=(q.run-q.sheet-g.r)*.62+26;if(z<30||z>1500)continue;const u=(q.run-q.sheet-g.r)/700,t=q.t,k=V.F/z,X=g.X+g.drift*u+14*Math.sin(t*3.1+g.p),Y=Math.max(2,g.Y-34*u+9*Math.sin(t*4.3+g.p*2));
    items.push({d:(GB-(V.VP.y+V.H*k))/PSY,ridePage:{x:V.VP.x+X*k,y:V.VP.y+(V.H-Y)*k,k:k*g.k,a:g.a+g.w*t,f:Math.cos(g.fl*t+g.p),b:.22*Math.sin(t*5.1+g.p),al:clamp((z-30)/34,0,1)*clamp((1500-z)/700,0,1),fog:clamp((z-260)/1400,0,1)}});}}
function ridePage(g){const c=ctx,v=ridePageArt(),k=g.k,h=Math.abs(g.f)<.10?.10*(g.f<0?-1:1):g.f;c.save();c.globalAlpha=g.al;c.translate(g.x,g.y);c.rotate(g.a);
  // (in two halves about its fold, one catching the lamps more than the other)
  for(const s of [-1,1]){c.save();c.transform(k,g.b*s*k,0,k*h,0,0);c.drawImage(v,s<0?0:60,0,60,168,s<0?-15:0,-21,15.2,42);c.fillStyle=s<0?`rgba(40,22,14,${(.30+.34*(1-Math.abs(h))).toFixed(2)})`:`rgba(60,32,16,${(.08+.40*(1-Math.abs(h))).toFixed(2)})`;c.fillRect(s<0?-15:0,-21,15.2,42);if(g.fog>.02){c.fillStyle=`rgba(104,62,38,${(.8*g.fog).toFixed(2)})`;c.fillRect(s<0?-15:0,-21,15.2,42);}c.restore();}
  c.restore();}
// ---------- the slide ----------
// What comes off the frame of a bike down on its side: sparks in a sheet from all along it, back and away to the side, and the heat where it grinds
const RIDE_GRIND=(()=>{let a=77;const r=()=>{a=(a*16807)%2147483647;return a/2147483647;},L=[];for(let i=0;i<54;i++)L.push([r(),r(),r(),r(),2.6+r()*2.6]);return L;})();
function rideGrind(B){const w=Math.abs(B.vroll||0),a=sstep((w-.62)/.4);if(a<=0)return;const c=ctx,k=B.vk||1,x=prjX(B.x,B.dep),y=prjY(GB,B.dep),cs=.35+.65*Math.abs(Math.cos(B.vyaw||0)),hot=rideSpr(255,190,92),red=rideSpr(255,110,30);c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
  c.globalAlpha=.55*a;c.drawImage(red,x-96*k*cs-20*k,y-16*k,190*k*cs,32*k);for(let i=0;i<5;i++){const f=.55+.45*Math.sin(S.t*(61+i*13)+i*2),q=(i/4-.5)*96*cs;c.globalAlpha=a*.85*f;c.drawImage(hot,x+(q-11)*k,y-8*k,22*k,14*k);}
  for(const [h,v,p,o,f] of RIDE_GRIND){const u=(S.t*f+p)%1,t=u/f,vx=-(120+430*h*h+90*v),vy=-(26+250*v*v),X=(o-.5)*112*cs+vx*t,Y=-3+vy*t+330*t*t;if(Y>1)continue;const l=.020,e=u*u;c.globalAlpha=a*(1-e);c.strokeStyle=u<.25?'#fffbe6':u<.6?'#ffd678':'#ff8a3a';c.lineWidth=(1.5-.8*u)*k*(.8+.6*o);c.beginPath();c.moveTo(x+X*k,y+Y*k);c.lineTo(x+(X-vx*l)*k,y+(Y-(vy+660*t)*l)*k);c.stroke();}
  c.restore();}
// ---------- the wheel off the wreck ----------
function rideWheel(q){const p=P(q.x,GB-q.y,q.dep),k=hwyK(q.dep),c=ctx,R=21*k,cy=p.y-R,g=P(q.x,GB,q.dep);c.save();c.fillStyle='rgba(4,3,8,.5)';c.beginPath();c.ellipse(g.x,g.y,R*(1.05-.004*Math.min(100,q.y)),R*.24,0,0,TAU);c.fill();
  if(q.fire>.02){c.globalCompositeOperation='lighter';const a=rideSpr(255,120,36);c.globalAlpha=.5*q.fire;c.drawImage(a,g.x-R*3.4,g.y-R*.6,R*6.8,R*1.5);c.globalAlpha=.45*q.fire;c.drawImage(a,p.x-R*2,cy-R*2.2,R*4,R*4);c.globalCompositeOperation='source-over';c.globalAlpha=1;}
  c.translate(p.x,cy);c.scale(.86,1);c.lineWidth=R*.30;c.strokeStyle='#0d0b0e';c.beginPath();c.arc(0,0,R*.85,0,TAU);c.stroke();c.lineWidth=R*.09;c.strokeStyle='#5a4a3c';c.beginPath();c.arc(0,0,R*.97,-2.6,-.9);c.stroke();c.strokeStyle='#8b8378';c.lineWidth=R*.08;c.beginPath();c.arc(0,0,R*.66,0,TAU);c.stroke();
  c.rotate(q.ang);c.lineWidth=R*.06;c.strokeStyle='#a39a8c';c.beginPath();for(let i=0;i<10;i++){const a=i*TAU/10;c.moveTo(Math.cos(a)*R*.14,Math.sin(a)*R*.14);c.lineTo(Math.cos(a+.18)*R*.65,Math.sin(a+.18)*R*.65);}c.stroke();c.fillStyle='#6b6258';c.beginPath();c.arc(0,0,R*.15,0,TAU);c.fill();c.restore();}
// ---------- between the game's steps ----------
// (what the ride moves that the page's own list of moving things does not know of: sk_ui.js, twMark)
{const tm=twMark;twMark=function(){tm.apply(this,arguments);if(TWEEN.scroll==null)return;for(const B of S.veh)if(B.kind==='bike'&&(B.vroll||B.steer))twKeep(B,['vroll','steer']);
  if(S.dive){twKeep(S.dive,['run','t','V']);if(S.dive.lorry)twKeep(S.dive.lorry,['X','z','t','dip']);}if(S.flare)twKeep(S.flare,['x','y','dep']);if(S.loose)twKeep(S.loose,['x','y','dep','ang']);};}
// ---------- its own sounds ----------
// the lorry's horn, two reeds and a third going by and dropping as it does; the frame of a bike dragged along a wet road
V11UI.init.push(()=>{const sd=S.hooks.sound;S.hooks.sound=function(k,v){if(k!=='lorryhorn'&&k!=='scrape')return sd.apply(this,arguments);if(!S.soundOn||!AC||AC.state!=='running')return;
  try{const a=AC,t0=a.currentTime,out=a.createGain();out.connect(master);
    if(k==='lorryhorn'){const f=a.createBiquadFilter(),D=1.35;f.type='lowpass';f.frequency.setValueAtTime(900,t0);f.frequency.linearRampToValueAtTime(2300,t0+.4);f.frequency.linearRampToValueAtTime(700,t0+D);f.connect(out);out.gain.setValueAtTime(0,t0);out.gain.linearRampToValueAtTime(.15*v,t0+.05);out.gain.setValueAtTime(.15*v,t0+.55);out.gain.exponentialRampToValueAtTime(.0008,t0+D);
      for(const [h,w] of [[233,1],[294,.9],[349,.55]])for(const d of [-1.2,1.3]){const o=a.createOscillator(),g=a.createGain();o.type='sawtooth';o.frequency.setValueAtTime((h+d)*1.05,t0);o.frequency.setValueAtTime((h+d)*1.05,t0+.35);o.frequency.exponentialRampToValueAtTime((h+d)*.90,t0+.85);g.gain.value=w*.5;o.connect(g);g.connect(f);o.start(t0);o.stop(t0+D+.05);}}
    else{const D=1.7;out.gain.setValueAtTime(0,t0);out.gain.linearRampToValueAtTime(.5*v,t0+.04);out.gain.setValueAtTime(.42*v,t0+1.0);out.gain.exponentialRampToValueAtTime(.001,t0+D);
      for(const [ty,f0,f1,q,g0] of [['bandpass',3100,2100,3.2,.55],['bandpass',1250,820,5,.7],['lowpass',340,240,.8,.6]]){const n=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();n.buffer=noiseBuf;n.loop=true;f.type=ty;f.Q.value=q;f.frequency.setValueAtTime(f0,t0);f.frequency.exponentialRampToValueAtTime(f1,t0+D);for(let i=0;i<22;i++)g.gain.setValueAtTime(g0*(.45+uiRand()*.75),t0+i*D/22);n.connect(f);f.connect(g);g.connect(out);n.start(t0);n.stop(t0+D+.05);}}}catch(e){}};});
// ---------- the flare ----------
// Red fire: in his fist, going up with its sparks behind it, or hung in the sky over the ramp with its smoke; and its light on what is under it
function rideFlare(q){const p=P(q.x,q.y,q.dep),c=ctx,f=typeof reduceMotion!=='undefined'&&reduceMotion?1:.82+.18*Math.sin(S.t*41)+.08*Math.sin(S.t*97),k=q.sky?1:q.held?1.05:1.15;
  c.save();
  if(q.sky){c.globalAlpha=.16;for(let i=0;i<7;i++){const u=i/7;c.drawImage(rideSpr(150,90,90),p.x-14+Math.sin(i*1.7+S.t*.3)*5*u+i*5-9,p.y-16-i*20-12,34+i*7,34+i*7);}}
  if(q.held){const dk=ridePuff(44,28,40),md=ridePuff(150,52,56),pk=ridePuff(255,168,150),fa=q.held.mount?q.held.mount.fa:1,U=[];for(let i=0;i<26;i++)U.push((S.t*1.7+i/26)%1);U.sort((a,b)=>b-a);for(const u of U){const r=5+36*u,sm=u<.16?pk:u<.42?md:dk;c.globalAlpha=(1-u*u)*Math.min(1,u*12)*clamp((S.t-q.t0)*3,0,1);c.drawImage(sm,p.x-fa*(6+u*u*90+u*130)-r+Math.sin(u*9+S.t*2)*3*u,p.y-7*u+Math.sin(u*13-S.t*7)*7*u-r,2*r,2*r);}
    const g=P(q.x,GB,q.dep);c.globalCompositeOperation='lighter';c.globalAlpha=.42*f;c.drawImage(rideSpr(255,52,34),g.x-80,g.y-13,160,34);c.globalAlpha=.34*f;c.drawImage(rideSpr(255,70,44),g.x-13,g.y-4,26,86);}
  c.globalCompositeOperation='lighter';
  if(!q.held&&!q.sky){c.strokeStyle='#ff6a4a';c.lineCap='round';for(let i=1;i<7;i++){c.globalAlpha=.5*(1-i/7);c.lineWidth=5*(1-i/8);const y0=q.y-q.vy*DT*i*3,y1=q.y-q.vy*DT*(i-1)*3,a=P(q.x-q.vx*DT*i*3,y0,q.dep),b=P(q.x-q.vx*DT*(i-1)*3,y1,q.dep);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}}
  const red=rideSpr(255,52,34);
  c.globalAlpha=(q.held?.5:.36)*f;const R=q.sky?330:q.held?170:240;c.drawImage(red,p.x-R*k,p.y-R*k,2*R*k,2*R*k);if(q.sky){c.globalAlpha=.30*f;c.drawImage(red,p.x-420,p.y+20,840,360);}
  c.globalAlpha=.9;c.drawImage(red,p.x-34*k*f,p.y-34*k*f,68*k*f,68*k*f);c.globalAlpha=1;c.drawImage(rideSpr(255,214,190),p.x-11*k,p.y-11*k,22*k,22*k);
  for(let i=0;i<7;i++){const a=(i*2.4+S.t*17)%TAU,r=(6+((i*37+S.t*190)%26))*k;c.globalAlpha=.7*(1-r/40);c.fillStyle='#ffb08a';c.fillRect(p.x+Math.cos(a)*r-.8,p.y+Math.sin(a)*r-.8,1.7,1.7);}
  c.restore();}
// ---------- in the draw list ----------
{const ei=envItems;envItems=function(items){ei(items);const q=S.flare;if(q&&(S.arenaKey==='chase'||S.arenaKey==='highway')&&!rideVia())items.push({d:q.sky?900:q.dep-3,rideFlare:q});
  const V=rideVia(),tw=V?clamp((S.dive.t-DIVE.T.in+.62)/.62,0,1):0,q1=V&&S.dive.lorry;if(tw>0&&(!q1||S.dive.t<DIVE.T.in+.12))items.push({d:(GB-(EnvLook.S.viaduct.VP.y+EnvLook.S.viaduct.H*EnvLook.S.viaduct.F/236))/PSY,rideWarn:tw});
  if(q1){const a=rideLorryAt(S.dive.lorry);items.push({d:a.dep,rideLorry:S.dive.lorry},{d:a.dep-.6,rideNear:S.dive.lorry.z});}
  if(V&&S.dive.sheet!=null)ridePages(items);
  if(V)for(const B of S.veh)if(B.kind==='bike'&&!B.hide&&Math.abs(B.vroll||0)>.62)items.push({d:B.dep-1.5,rideGrind:B});
  if(S.loose&&S.arenaKey==='highway'&&!V)items.push({d:S.loose.dep,rideWheel:S.loose});};}
{const de=drawEnvItem;drawEnvItem=function(it){if(it.rideFlare){rideFlare(it.rideFlare);return true;}if(it.rideLorry){rideLorry(it.rideLorry);return true;}if(it.rideWarn){rideWarn(it.rideWarn);return true;}if(it.ridePage){ridePage(it.ridePage);return true;}if(it.rideGrind){rideGrind(it.rideGrind);return true;}if(it.rideWheel){rideWheel(it.rideWheel);return true;}if(it.rideNear){EnvLook.S.viaduct.nearer(ctx,it.rideNear);return true;}return de.apply(this,arguments);};}
// ---------- the cut: his lamp fills the picture, and goes ----------
{const sc=drawStoryScreen;drawStoryScreen=function(){const F=S.hwy&&S.hwy.flash;let a=0;
  if(rideVia()){const t=S.dive.t;a=clamp((t-DIVE.dur+.16)/.16,0,1);a*=a;}else if(F){a=1-(S.t-F.t0)/F.dur;a=a>0?a*a:0;}
  if(a>.003){const w=cv.width,h=cv.height;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=(typeof reduceMotion!=='undefined'&&reduceMotion?.4:.94)*a;ctx.fillStyle='#d9fffa';ctx.fillRect(0,0,w,h);ctx.restore();}
  return sc.apply(this,arguments);};}
// ===== THE RIDE BETWEEN, ON THE PAGE END =====
