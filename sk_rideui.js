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
// ---------- the lorry ----------
// The Nightglass's delivery lorry, out late with the morning edition (the lore's paper): the flatbed's own cab, chassis and wheels
// (TruckLook) under a high canvas body, seen square on as it pulls across the road; drawn at its distance, its foot on the road
let RIDE_TILT=null;
function rideTilt(){if(RIDE_TILT)return RIDE_TILT;const v=RIDE_TILT=document.createElement('canvas'),s=2;v.width=286*s;v.height=128*s;const c=v.getContext('2d');c.scale(s,s);
  const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,'#2c4a46');g.addColorStop(.5,'#1d3330');g.addColorStop(1,'#101c1c');c.fillStyle=g;c.beginPath();c.moveTo(4,14);c.quadraticCurveTo(143,2,282,14);c.lineTo(282,126);c.lineTo(4,126);c.closePath();c.fill();
  // the hoops under the canvas, its folds between them, the rope along its foot
  for(let i=0;i<=6;i++){const x=8+i*45;c.fillStyle='rgba(255,214,150,.10)';c.fillRect(x,10,2.4,116);c.fillStyle='rgba(0,0,0,.28)';c.fillRect(x+2.4,10,7,116);}
  c.fillStyle='rgba(6,8,10,.55)';c.fillRect(4,113,278,13);c.strokeStyle='#b39a5e';c.lineWidth=1.4;c.beginPath();for(let i=0;i<=24;i++){const x=6+i*11.4;i?c.lineTo(x,i%2?115:120):c.moveTo(x,117);}c.stroke();
  c.textAlign='center';c.fillStyle='#e9d6a4';c.font='700 37px "Alegreya SC",Georgia,serif';c.fillText('The Nightglass',143,66);c.fillStyle='rgba(233,214,164,.8)';c.font='italic 500 17px Georgia,serif';c.fillText('Morning edition',143,88);
  c.strokeStyle='rgba(233,214,164,.6)';c.lineWidth=1;c.beginPath();c.moveTo(50,34);c.lineTo(236,34);c.moveTo(50,99);c.lineTo(236,99);c.stroke();return v;}
const RIDE_OWN={id:'ng',co:'THE NIGHTGLASS',no:'Deliveries'};
const RIDE_LORRY={k:1.45,len:430};
function rideLorryAt(q){const V=EnvLook.S.viaduct,k=V.F/Math.max(24,q.z);return{k,x:V.VP.x+q.X*k,y:V.VP.y+V.H*k,dep:(GB-(V.VP.y+V.H*k))/PSY};}
function rideLorry(q){const a=rideLorryAt(q),s=a.k*RIDE_LORRY.k,c=ctx,T={kind:'truck',x:0,gy:0,dep:0,fa:1,bed:70,drums:0,lamp:1,wreck:0,burn:0,jolt:0,wheel:q.t*9,roll:0,own:RIDE_OWN};
  c.save();c.fillStyle='rgba(4,3,8,.6)';c.beginPath();c.ellipse(a.x,a.y+2*a.k,RIDE_LORRY.len*.56*s,9*s,0,0,TAU);c.fill();
  c.translate(a.x,a.y);c.scale(s,s);c.translate(-RIDE_LORRY.len/2,0);
  if(typeof TruckLook!=='undefined')TruckLook.draw(c,T,{dir:{x:-.35,y:-1},now:S.t,noShadow:true});
  c.drawImage(rideTilt(),-8,-192,286,128);
  // its lamps go ahead of it across the road, and the haze takes it as it goes
  c.globalCompositeOperation='lighter';c.globalAlpha=.8;c.drawImage(rideSpr(255,226,170),430-70,-60-70,140,140);c.globalAlpha=.28;c.drawImage(rideSpr(255,214,150),430-20,-30,420,60);c.restore();}
// (before it is seen: its lamps on the road from the left between the columns, coming on)
function rideWarn(u){const V=EnvLook.S.viaduct,z=236,k=V.F/z,y=V.VP.y+V.H*k,x=V.VP.x+(-330+190*u*u)*k,c=ctx,s=rideSpr(255,226,170);c.save();c.globalCompositeOperation='lighter';
  c.globalAlpha=.62*u;c.drawImage(s,x-330*k,y-26*k,660*k,58*k);c.globalAlpha=.5*u;c.drawImage(s,x-210*k,y-150*k,420*k,240*k);c.globalAlpha=.34*u;c.drawImage(s,x-60*k,y-64*k,520*k,46*k);c.restore();}
// (no weapon leaves its trail in that shot: the road goes by the blade there, not the blade by the road)
{const dt=drawTrail;drawTrail=function(){if(!rideVia())return dt.apply(this,arguments);};}
// ---------- the bikes under the viaduct: what they throw on the road ----------
{const ds=drawVehShadow;drawVehShadow=function(B){if(!rideVia()||B.kind!=='bike')return ds.apply(this,arguments);if(B.hide)return;const x=prjX(B.x,B.dep),y=prjY(B.gy,B.dep),k=B.vk||1,r=Math.abs(B.vroll||0),st=B.style==='street',c=ctx;
  c.save();c.fillStyle='rgba(3,2,8,.55)';c.beginPath();c.ellipse(x,y,(20+52*Math.sin(Math.min(1.4,r)))*k,4.4*k,0,0,TAU);c.fill();
  // its lamp in the wet, a long streak toward us, and spread on the road ahead of it
  c.globalCompositeOperation='lighter';const s=st?rideSpr(255,214,140):rideSpr(150,246,234),up=Math.cos(r);c.globalAlpha=.5*up+.1;c.drawImage(s,x-13*k,y-8*k,26*k,130*k);c.globalAlpha=.24;c.drawImage(s,x-120*k,y-12*k,240*k,44*k);c.restore();};}
// ---------- the flare ----------
// Red fire: in his fist, going up with its sparks behind it, or hung in the sky over the ramp with its smoke; and its light on what is under it
const FLARE_TR=[];
function rideFlare(q){const p=P(q.x,q.y,q.dep),c=ctx,f=typeof reduceMotion!=='undefined'&&reduceMotion?1:.82+.18*Math.sin(S.t*41)+.08*Math.sin(S.t*97),k=q.sky?1:q.held?1.05:1.15;
  c.save();
  if(q.sky){c.globalAlpha=.16;for(let i=0;i<7;i++){const u=i/7;c.drawImage(rideSpr(150,90,90),p.x-14+Math.sin(i*1.7+S.t*.3)*5*u+i*5-9,p.y-16-i*20-12,34+i*7,34+i*7);}}
  c.globalCompositeOperation='lighter';
  if(!q.held&&!q.sky){c.strokeStyle='#ff6a4a';c.lineCap='round';for(let i=1;i<7;i++){c.globalAlpha=.5*(1-i/7);c.lineWidth=5*(1-i/8);const y0=q.y-q.vy*DT*i*3,y1=q.y-q.vy*DT*(i-1)*3,a=P(q.x-q.vx*DT*i*3,y0,q.dep),b=P(q.x-q.vx*DT*(i-1)*3,y1,q.dep);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}}
  const red=rideSpr(255,52,34);
  c.globalAlpha=(q.held?.5:.36)*f;const R=q.sky?330:q.held?190:240;c.drawImage(red,p.x-R*k,p.y-R*k,2*R*k,2*R*k);if(q.sky){c.globalAlpha=.30*f;c.drawImage(red,p.x-420,p.y+20,840,360);}
  c.globalAlpha=.9;c.drawImage(red,p.x-34*k*f,p.y-34*k*f,68*k*f,68*k*f);c.globalAlpha=1;c.drawImage(rideSpr(255,214,190),p.x-11*k,p.y-11*k,22*k,22*k);
  for(let i=0;i<7;i++){const a=(i*2.4+S.t*17)%TAU,r=(6+((i*37+S.t*190)%26))*k;c.globalAlpha=.7*(1-r/40);c.fillStyle='#ffb08a';c.fillRect(p.x+Math.cos(a)*r-.8,p.y+Math.sin(a)*r-.8,1.7,1.7);}
  c.restore();}
// ---------- in the draw list ----------
{const ei=envItems;envItems=function(items){ei(items);const q=S.flare;if(q&&(S.arenaKey==='chase'||S.arenaKey==='highway')&&!rideVia())items.push({d:q.sky?900:q.dep-3,rideFlare:q});
  const V=rideVia(),tw=V?clamp((S.dive.t-DIVE.T.in+.62)/.62,0,1):0,q1=V&&S.dive.lorry;if(tw>0&&(!q1||S.dive.t<DIVE.T.in+.12))items.push({d:(GB-(EnvLook.S.viaduct.VP.y+EnvLook.S.viaduct.H*EnvLook.S.viaduct.F/236))/PSY,rideWarn:tw});
  if(q1){const a=rideLorryAt(S.dive.lorry);items.push({d:a.dep,rideLorry:S.dive.lorry},{d:a.dep-.6,rideNear:S.dive.lorry.z});}};}
{const de=drawEnvItem;drawEnvItem=function(it){if(it.rideFlare){rideFlare(it.rideFlare);return true;}if(it.rideLorry){rideLorry(it.rideLorry);return true;}if(it.rideWarn){rideWarn(it.rideWarn);return true;}if(it.rideNear){EnvLook.S.viaduct.nearer(ctx,it.rideNear);return true;}return de.apply(this,arguments);};}
// ---------- the cut: his lamp fills the picture, and goes ----------
{const sc=drawStoryScreen;drawStoryScreen=function(){const F=S.hwy&&S.hwy.flash;let a=0;
  if(rideVia()){const t=S.dive.t;a=clamp((t-DIVE.dur+.16)/.16,0,1);a*=a;}else if(F){a=1-(S.t-F.t0)/F.dur;a=a>0?a*a:0;}
  if(a>.003){const w=cv.width,h=cv.height;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=(typeof reduceMotion!=='undefined'&&reduceMotion?.4:.94)*a;ctx.fillStyle='#d9fffa';ctx.fillRect(0,0,w,h);ctx.restore();}
  return sc.apply(this,arguments);};}
// ===== THE RIDE BETWEEN, ON THE PAGE END =====
