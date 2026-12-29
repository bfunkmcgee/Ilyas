// ===== ENV PIT PICS =====
// The Pit's places as pictures (a sketch, 29 December 2026: "redo the yard and all 2d environments of the pit to use the same
// techniques used in the new 2d rebuild of all the environments of the prolog"). Made as the prologue's are (docs/art/prologue, and
// docs/art/pit for what these need besides): the game's own drawing of the place, with nobody in it, is the layout.
// How they differ from the prologue's:
//   - a place has an hour. Each hour it is seen in is a picture of its own (EnvLook.ART.<place>_<hour>), and only that one is loaded;
//   - what stands in the place is in the picture. A piece a man can walk behind (a barrel, the shed, the rail) is that same part of the
//     picture laid over him again, cut out by the painter's own drawing of the piece;
//   - the picture goes on up to the rim (up), for a phone held upright.
// The painter still runs under it once (its lamps, chimneys and fires leave their places for what moves), and draws the place itself
// until the picture is in or where it cannot be loaded.
(()=>{const E=EnvLook,K=E.pitKit;if(!K||!E.pic)return;
const D={},FIN={glow:.14,edges:.3,edgeCol:'#04050a'};
// which picture a place wants now, and that picture if it is in
const want=()=>{const k=typeof envKey==='function'?envKey():null,d=k&&D[k];return d?d.art():null;},cur=()=>{const n=want();return n?E.pic(n):null;};
E.pitPics=()=>!!cur();
// the picture in the still layer cut by a drawing's own outline: a canvas the drawing's size
function cutBy(cv0,x,y,w,h){const L=typeof SCENE_LY!=='undefined'?SCENE_LY:null;if(!L||!L.cv.width||L.k!==envKey())return null;
  const cv=document.createElement('canvas');cv.width=cv0.width;cv.height=cv0.height;const g=cv.getContext('2d'),k=L.sc;g.drawImage(cv0,0,0);g.globalCompositeOperation='source-in';
  const X0=Math.max(x,RC.x0),Y0=Math.max(y,RC.y0),X1=Math.min(x+w,RC.x0+RC.w),Y1=Math.min(y+h,RC.y0+L.lh),q=cv0.width/w;if(X1<=X0||Y1<=Y0)return null;
  const c2=document.createElement('canvas');c2.width=cv.width;c2.height=cv.height;const g2=c2.getContext('2d');g2.drawImage(L.cv,(X0-RC.x0)*k,(Y0-RC.y0)*k,(X1-X0)*k,(Y1-Y0)*k,(X0-x)*q,(Y0-y)*q,(X1-X0)*q,(Y1-Y0)*q);
  g.drawImage(c2,0,0);return{cv,L:L.cv};}
const dp=K.drawPiece,up=K.upper;
K.drawPiece=function(c,T){if(!cur()||T.ink)return dp(c,T);let m=T.pm;if(!m||m.L!==SCENE_LY?.cv){const q=T.cv.width?cutBy(T.cv,T.x,T.y,T.w,T.h):null;if(!q)return dp(c,T);if(m&&m.T)m.T.cv.width=m.T.cv.height=0;m=T.pm={L:q.L,T:{cv:q.cv,x:T.x,y:T.y,w:T.w,h:T.h}};}return dp(c,m.T);};
// above the layer: the picture's own upper part, its top row run on over it
K.upper=function(key,y0,fn){const A=cur(),q=A&&A.D.at.up;if(!q||!A.im.up)return up(key,y0,fn);const T=camTop();if(T-40>=RC.y0+2)return;const im=A.im.up;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  ctx.drawImage(im,q[0],q[1],q[2],q[3]);if(T-40<q[1])ctx.drawImage(im,0,0,im.width,2,q[0],T-40,q[2],q[1]-(T-40)+.5);};
// ---------- what the wind has (his ask, 29 December 2026) ----------
// The washing on a line and the Shelf's flags are not in the picture: each cloth was cut out of it with what is behind it filled in
// (docs/art/pit/hang.py), and hangs here again. A cloth goes over in STEP bands from the line it is pinned to, each sheared so that it
// meets the next, further the further down it is; a flag swings whole from its string. The wind is the yard's own (windAt).
const STEP=6,still=()=>typeof reduceMotion!=='undefined'&&reduceMotion;
function wind(c,A,t){const im=A.im,at=A.D.at;
  if(at.ln)for(const [x0,y0,x1,y1,sag] of at.ln){c.strokeStyle='rgba(30,22,17,.8)';c.lineWidth=1.6;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+sag*2,x1,y1);c.stroke();}
  if(at.cl&&im.cl)for(let i=0;i<at.cl.length;i++){const [sx,sy,sw,sh,x,y,w,h]=at.cl[i],g=K.windAt(t+i*.7,x*3+i*90),dx=g*Math.min(h,30)*.34,k=1-Math.abs(g)*.05,fl=g*1.3,off=v=>dx*(.3*v+.7*v*v)+fl*Math.sin(t*5.3+i*2-v*3.4)*v;
    for(let j=0;j<STEP;j++){const v0=j/STEP,v1=(j+1)/STEP,y0=y+h*k*v0,dy=h*k/STEP,a=off(v0),q=(off(v1)-a)/dy;c.save();c.transform(1,0,q,1,a-q*y0,0);c.drawImage(im.cl,sx,sy+sh*v0,sw,sh/STEP,x,y0,w,dy+(j<STEP-1?.35:0));c.restore();}}
  if(at.fl&&im.fl)for(let i=0;i<at.fl.length;i++){const [sx,sy,sw,sh,x,y]=at.fl[i],q=still()?0:.13*Math.sin(t*2.2+i*1.3)+.5*K.windAt(t+i*.11,x*2);c.save();c.transform(1,0,q,1,x-q*y,0);c.drawImage(im.fl,sx,sy,sw,sh,-3.8,y,7.6,9.2*(1-.12*Math.abs(q)));c.restore();}}
// an awning's torn edge: the picture's own, let down a little and drawn up again a piece at a time (list: from x, to x; y, h: where it hangs)
function fringe(c,list,y,h,t){const L=SCENE_LY;if(still()||!L||!L.cv.width||L.k!==envKey())return;const s=L.sc,w=9;
  for(let i=0;i<list.length;i++){const [x0,x1]=list[i];for(let x=x0,j=0;x<x1-1;x+=w,j++){const d=Math.min(w,x1-x),k=1+.13*(.5+.5*Math.sin(t*2.1+j*.8+i*2.3))*(.6+.4*Math.sin(t*.7+i));c.drawImage(L.cv,(x-RC.x0)*s,(y-RC.y0)*s,d*s,h*s,x,y,d,h*k);}}}
function dress(k,o){const X=E.S[k];if(!X)return;D[k]=o;const paint=X.paint,key=X.key,set=X.set,fin=X.finish,bands=X.bands,fore=X.fore,setl=X.LAYOUT,val=v=>typeof v==='function'?v():v,on=()=>E.pic(o.art());
  X.paint=function(c){const r=paint.apply(this,arguments),A=on();if(!A)return r;c.save();c.globalAlpha=1;c.globalCompositeOperation='source-over';E.lay(c,A,'wall');if(A.im.low)E.lay(c,A,'low');if(o.over)o.over(c,A);c.restore();return r;};
  X.key=()=>(on()?'pics'+E.picsGen()+':':'')+o.art()+':'+(key?key():'');X.noLift=()=>!!on();
  X.set=()=>on()?val(o.set)||null:val(set);X.finish=()=>on()?FIN:fin?val(fin):SCENE_FINISH[SCENE_WORLD[k]];
  if(bands)Object.defineProperty(X,'bands',{get:()=>on()?0:bands,configurable:true});
  // (the picture has its lamps' light in it: the page's own lamps, spike/layers, are for the drawn place)
  for(const q of ['lampsAt','normals']){const f=X[q];if(f)Object.defineProperty(X,q,{get:()=>on()?undefined:f,configurable:true});}
  // (a picture's wall is the richest part of it: the page's focus leaves it nearly sharp)
  X.focus=()=>on()?.42:1;
  const live=X.live;X.live=function(){live.apply(this,arguments);const A=on();if(!A)return;const t=typeof S!=='undefined'?S.t:0;ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=true;wind(ctx,A,t);if(o.fringe)fringe(ctx,o.fringe,o.fringeY[0],o.fringeY[1],t);ctx.restore();};
  // the rail before everyone: the picture's own, cut by the painter's (its lamps' light is laid on after, live)
  if(fore&&o.fore){let F=null;X.fore=function(c){c=c||ctx;const A=on();if(!A||(o.foreInk&&o.foreInk()))return fore.apply(this,arguments);const L=SCENE_LY,[x,y,w,h]=o.fore;
    if(!F||F.L!==L.cv){const cv=document.createElement('canvas');cv.width=Math.ceil(w*L.sc);cv.height=Math.ceil(h*L.sc);const g=cv.getContext('2d');g.setTransform(L.sc,0,0,L.sc,-x*L.sc,-y*L.sc);const gl=K.glowAt;K.glowAt=()=>{};try{fore(g);}finally{K.glowAt=gl;}if(F)F.cv.width=F.cv.height=0;F=cutBy(cv,x,y,w,h);cv.width=cv.height=0;if(!F)return fore.apply(this,arguments);}
    c.drawImage(F.cv,x,y,w,h);if(o.foreLive)o.foreLive(c,X);};}
}
// a part of the picture as it lies (x, y, w, h) laid on the three corners given (its top left, top right, bottom left), by k darker
E.pitSkin=function(c,x,y,w,h,p,q,r,k){const L=typeof SCENE_LY!=='undefined'?SCENE_LY:null;if(!cur()||!L||!L.cv.width)return false;const s=L.sc;c.save();c.transform((q.x-p.x)/w,(q.y-p.y)/w,(r.x-p.x)/h,(r.y-p.y)/h,p.x,p.y);
  c.drawImage(L.cv,(x-RC.x0)*s,(y-RC.y0)*s,w*s,h*s,0,0,w,h);if(k>0){c.fillStyle='rgba(6,5,7,'+k+')';c.fillRect(0,0,w,h);}c.restore();return true;};
E.pitDress=dress;
const tod=K.tod,hr={day:'',morning:'_m',dusk:'_d',night:'_n'},A1=()=>typeof S!=='undefined'&&S?S.act1:null;
const art=(n,...T)=>()=>{const t=tod();return n+(T.includes(t)?hr[t]:T.length&&(t==='night'||t==='dusk')?hr[T[T.length-1]]:'');};
dress('yard',{art:art('yard','morning','night'),set:null});
dress('lane',{art:art('lane','dusk','night'),set:null});
dress('stairs',{art:()=>{const s=E.S.stairs.LAYOUT.flight()==='shelf'?'shstair':'stairs',t=tod();return s+(t==='dusk'||t==='night'?'_d':'');},set:null,fore:[-150,-20,1280,620],foreInk:()=>{const A=A1();return!!(A&&A.spikeView>0);}});
dress('shelf',{art:()=>'shelf',set:null,fringe:[[122,247],[267,401],[424,550],[575,718],[743,876]],fringeY:[161,12],fore:[-150,380,1280,240]});
dress('sumproof',{art:()=>'sumproof',set:null,fore:[370,320,260,150]});
dress('sumpkitchen',{art:()=>'sumpkitchen',set:null});
dress('backroom',{art:()=>'backroom',set:null});
})();
// ===== ENV PIT PICS END =====
