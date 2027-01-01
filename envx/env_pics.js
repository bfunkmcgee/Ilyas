// ===== ENV PICS =====
// The prologue's places as pictures (V144; asked for on 28 December 2026: "use that level of detail and visual style to redo all the other 2d
// environments in the prolog"; the frame to match is the Avenue, Lamplight Street and the Lantern's dining room). The pictures are in
// envx/art_<place>.js (EnvLook.ART.<place>: src the pictures, at where each lies in the world, spr the pieces on the sheet), made by the
// scripts in docs/art/prologue from the game's own layouts: every wall, door, floor and lamp is where its painter has it.
// How a place takes them: its painter registers as ever and then says EnvLook.dress(key, ...). Until its pictures are in, and where
// they cannot be loaded, the painter draws the place as it always did; once they are, the painter still runs once under them (the scenes
// read what it leaves: the gilt's shapes, the crop's tops), and the picture goes over it in the same still layer. What moves is drawn
// live over that as before. A place that scrolls has its strips and pieces dressed where they are made (dressBox).
// A place's pictures are read as the story comes near it and let go once it is well past: ten places of them at once is more than a
// phone should hold.
(()=>{const E=EnvLook,PL={};let off=false,gen=0;
const has=k=>!!(E.ART&&E.ART[k])&&typeof Image!=='undefined'&&typeof document!=='undefined'&&!!document.body;
function ask(k){if(!has(k))return;const p=PL[k]||(PL[k]={st:0,im:{}});if(p.st)return;p.st=1;const D=E.ART[k],K=Object.keys(D.src);let n=0;p.D=D;
  for(const q of K){const i=new Image();i.onload=()=>{if(PL[k]!==p)return;p.im[q]=i;if(++n===K.length){p.st=2;gen++;}};i.onerror=()=>{p.st=3;};E.picture(i,D.src[q]);}}
// a place's pictures, or null while the painter is to draw it
function pic(k){if(off)return null;const p=PL[k];if(!p){ask(k);return null;}return p.st===2?p:null;}
// the places the story comes to, in order (the stage's key: the place's)
const WAY=[['field','crops'],['highway','viaduct'],['highway','highway'],['roadblock','roadblock'],['kitchen','kitchen'],['shaft','shaft'],['shaftfire','shaft'],['platform','station'],['line','tunnel'],['deep','station'],
  ['lobby','lobby'],['office','office'],['gondola','gondola'],['officeback','office'],['roof','roof'],
  // (the filmed scenes': surfaces, skies and towns for spike/three, photo.js)
  ['sundown','land'],['sundown','west'],['highway','solid'],['roadblock','solid'],['vargo','solid'],['platform','solid'],['line','solid'],['deep','solid'],['lobby','hall'],['ball','ballroom'],['ball','ballset'],['wing','service'],['order','service'],['duet','ballroom'],['duet','ballset'],['lobbyback','lobby'],['lobbyback','hall'],['gondola','solid'],['gondola','night'],['roof','solid'],['roof','night'],['fall','solid'],['fall','night'],
  // (the Pit, Act I: envx/env_pitpics.js)
  ['roof1','sumproof'],['kitchen1','sumpkitchen'],['backroom','backroom'],['lostprop','backroom'],['yard1','yard'],['list','yard'],['lane1','lane'],['stairsup','stairs'],['stairsup','spike'],['shelfstair','shstair'],['shelf','shelf'],
  ['stairsdown','shstair_d'],['toll','stairs_d'],['tamm','stairs_d'],['night','yard_n'],['sh1','yard_m'],['yardroam','yard']];
// (a place in the Pit he can walk back to keeps the picture of where he came from)
const PIT=['roof1','kitchen1','backroom','lostprop','yard1','list','yardroam','lane1','stairsup','shelfstair','shelf','stairsdown','toll','tamm','night','sh1'];
let near='';
// (each frame, from the page's tick: one comparison while the stage is the same. The next three places read ahead, any other let go)
function tend(){const key=typeof S!=='undefined'&&S.story&&typeof STAGES!=='undefined'&&STAGES[S.story.i]?STAGES[S.story.i].key:'-';if(key===near)return;near=key;if(key==='-'){ask('land');ask('west');return;}   // (Begin plays the opening)
  const order=['sundown','field','chase','highway','roadblock','vargo','dining','kitchen','shaft','lanternup','shaftfire','platform','line','deep','lobby','ball','wing','order','duet','lobbyback','office','gondola','officeback','roof','fall'].concat(PIT),i=order.indexOf(key);if(i<0)return;
  const want=new Set();for(let j=PIT.includes(key)?i-1:i;j<Math.min(order.length,i+4);j++){for(const w of WAY)if(w[0]===order[j])want.add(w[1]);}
  for(const k of want)ask(k);for(const k of Object.keys(PL))if(!want.has(k)&&PL[k].st===2){PL[k]=undefined;delete PL[k];gen++;}}
// one of a place's pictures laid where it belongs, or in the box given
function lay(c,A,n,b){const im=A.im[n],q=b||A.D.at[n];if(!im||!q)return false;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,q[0],q[1],q[2],q[3]);return true;}
// a strip or a piece made on a canvas of its own takes its picture: in the canvas's own terms, kept to what the painter covered (all:
// no, the whole box is the picture's)
function dressBox(c,k,n,x,y,w,h,all){const A=pic(k);if(!A||!A.im[n])return false;c.save();c.globalAlpha=1;c.globalCompositeOperation=all?'source-over':'source-atop';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(A.im[n],x,y,w,h);c.restore();return true;}
// a loose piece: its picture is of it standing (spr: the sheet's box, the box in the world it filled, three of its points then), and
// goes where those three points are now, tipped or turned as they are
function stamp(k,n,pts,a){const A=pic(k),s=A&&A.D.spr&&A.D.spr[n];if(!s||!A.im.sheet)return false;const b=s.b,w=s.w,r=s.p;let m=null;
  if(pts.length>2&&r.length>2){const [p,q,o]=r,[P0,Q0,O0]=pts,ax=q[0]-p[0],ay=q[1]-p[1],bx=o[0]-p[0],by=o[1]-p[1],det=ax*by-ay*bx;if(Math.abs(det)<1e-3)return false;
    const Ax=Q0.x-P0.x,Ay=Q0.y-P0.y,Bx=O0.x-P0.x,By=O0.y-P0.y,ma=(Ax*by-Bx*ay)/det,mc=(Bx*ax-Ax*bx)/det,mb=(Ay*by-By*ay)/det,md=(By*ax-Ay*bx)/det;m=[ma,mb,mc,md,P0.x-ma*p[0]-mc*p[1],P0.y-mb*p[0]-md*p[1]];}
  else m=[1,0,0,1,pts[0].x-r[0][0],pts[0].y-r[0][1]];
  ctx.save();if(a!=null)ctx.globalAlpha*=a;ctx.transform(...m);ctx.drawImage(A.im.sheet,b[0],b[1],b[2],b[3],w[0],w[1],w[2],w[3]);ctx.restore();return true;}
// a place registered as ever takes its pictures. o: name (which picture of the place's, a function of the moment), over(c, A) what goes
// over the picture in the still layer, set the light on the fight then, finish, up how far the top repeats, prop, table, ware (names)
function dress(k,o){o=o||{};const X=E.S[k];if(!X)return;const paint=X.paint,set=X.set,key=X.key,bands=X.bands,up=X.upTile,fin=X.finish,prop=X.prop,ware=X.ware,lamp=X.lamp,desk=X.desk,below=X.below,on=()=>pic(k),val=v=>typeof v==='function'?v():v;
  X.paint=function(c,only){const A=on();const r=paint.apply(this,arguments);if(!A)return r;c.save();const n=o.none?null:o.name?o.name():'wall';c.globalAlpha=1;c.globalCompositeOperation='source-over';if(n){lay(c,A,n);if(A.im[n+'low'])lay(c,A,n+'low');}if(o.over)o.over(c,A);c.restore();return r;};
  X.key=()=>(on()?'pics'+gen+':':'')+(key?key():'');X.noLift=()=>!!on();
  if(set!==undefined&&!o.keepSet)X.set=()=>on()?(o.set===undefined?null:o.set):val(set);
  X.finish=()=>on()?(o.finish||FIN):fin?val(fin):SCENE_FINISH[SCENE_WORLD[k]];
  if(bands)Object.defineProperty(X,'bands',{get:()=>on()?0:bands});
  Object.defineProperty(X,'upTile',{get:()=>on()?o.up||0:up});
  if(below&&!o.keepBelow)X.below=function(c,x0,x1,y0,y1){if(!on())return below.apply(this,arguments);c.fillStyle='#101318';c.fillRect(x0,y0,x1-x0,y1-y0);};
  // (the painter still draws a piece first: its shadow and its lamp's light are wanted, and the picture has the same outline; but what
  // sways as it is painted, a plant, is the picture's alone)
  if(o.prop)X.prop=function(q){const n=!q.broken&&on()?o.prop(q):null;if(!n)return prop?prop.apply(this,arguments):false;const pts=[0,1,2].map(i=>P(q.pts[i].x,q.pts[i].y,q.dep));
    let r=true;if(o.alone&&o.alone.includes(q.type)){const f=q.pts[2],g=q.pts[3],z=P((f.x+g.x)/2,Math.max(f.y,g.y),q.dep);ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(z.x+3,z.y,Math.abs(g.x-f.x)*.7+5,5,0,0,Math.PI*2);ctx.fill();ctx.restore();}
    else r=prop?prop.apply(this,arguments):false;const s=stamp(k,n,pts);return s||r;};
  if(o.ware)X.ware=function(it){const A=!it.gone&&!it.sil&&!it.broken?on():null;if(A&&A.D.spr&&A.D.spr['w_'+it.kind]){const q=P(it.x,it.y,it.dep);ctx.save();ctx.translate(q.x,q.y);if(it.ang)ctx.rotate(it.ang);stamp(k,'w_'+it.kind,[{x:0,y:0}]);ctx.restore();return true;}return ware?ware.apply(this,arguments):false;};
  if(o.lamp&&lamp)X.lamp=function(L){const r=lamp.apply(this,arguments);if(r&&L.lit&&on()){const q=P(L.p.x,L.p.y,L.dep);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(L.fallen?(L.landed?1.2:S.t*6):-Math.atan2(L.p.x-L.x,L.p.y-L.ay));stamp(k,'lamp_'+L.kind,[{x:0,y:0}]);
      const G=glowSprites();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.45*lampGlow(L);ctx.drawImage(G.dot,-22,-14,44,40);ctx.restore();}return r;};
  if(o.desk&&desk)X.desk=function(q,back){const r=desk.apply(this,arguments);if(r&&on()&&!(q.rock>.02)&&!q.broken)stamp(k,back?'desk1':'desk0',[0,1,2].map(i=>P(q.pts[i].x,q.pts[i].y,q.dep)));return r;};}
const FIN={glow:.14,edges:.34,edgeCol:'#04050a'};
Object.assign(E,{pic,dress,dressBox,stamp,lay,picsOff:v=>{off=!!v;gen++;},picsAsk:ask,picsGen:()=>gen,picsReady:k=>!!pic(k)});
if(typeof V11UI!=='undefined'&&V11UI.tick)V11UI.tick.push(tend);else E.picsTend=tend;
})();
// ===== ENV PICS END =====
