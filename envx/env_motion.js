// ===== ENV MOTION =====
// What moves in the places made of pictures (V147, docs/how/living-places.md; asked for on 29 December 2026: "find ways to animate
// different components of the new 2d backgrounds to make them feel more alive and less frozen in place").
// Two things. (1) The picture itself moves: a small shader (WebGL 2) draws the parts of a place's still layer that can move over the
// layer, bent, slid or lit a little otherwise at each moment, and leaves the rest alone. Which parts, how much and in which way is in the
// place's map (EnvLook.ART.motion, envx/art_motion.js, made by docs/art/motion/maps.py): lean (crops, plants, a lamp on its chain), drift
// (cloud, fog), wet (a wet floor's reflections, puddles, the sea), glow (lamps, fires), star (far windows, bottles), cloth (curtains,
// wires, papers). (2) Small things drawn over it (LIFE, below): a light running round the family's ring, windows going out and coming on,
// cars on the streets under the roof, a boat, mist, leaves, rain past a broken window.
// Everything is a function of the moment S.t: nothing is kept from frame to frame, no dice of the game's are asked, nothing is written that
// the game reads. Still under reduced motion (reduceMotion), with the effects Off, where the browser has no graphics card to draw it with
// (WebGL 2 refused, or done by the processor: this machine and GitHub's, so the checks see the places still unless they say
// EnvLook.moving('force')), while a place is drawn in ink (picsOff, or its pictures not in yet), under a filmed scene (until the page comes up through it), and with
// EnvLook.moving(false).
(()=>{const E=EnvLook,{TAU,clamp,lerp,rng,glow}=E;let on=true,force=false,G=null,dead=false,LA=1,film=-1e9;
const MAP={x:-150,y:-90,w:1280,h:960},TOPR={x:-150,y:-392,w:1280,h:340};
// how each place moves. lean: [how far a tip goes (units), how much of that is a steady lean downwind (0..1), how fast it swings, how
// fine (a wave every so many units), flutter, gusts (0 none..1)]; drift: [x, y units a second, seconds a pass, billow]; wet: [side to side,
// up and down (units), glint, rain's rings 0..1]; glow: [how much, how fast]; star; cloth: [side to side, up and down, how fast]
const K0={lean:[0,0,1,.01,0,0],drift:[0,0,9,0],wet:[0,0,0,0],glow:[0,1],star:0,cloth:[0,0,1]};
const HOW={crops:{lean:[15,.5,1.9,.021,.2,1],drift:[3.4,.2,11,5],glow:[.2,1.2],star:.5,cloth:[.3,2,1]},
  roadblock:{drift:[5,.4,8,6],wet:[2.2,1.4,.8,1],glow:[.14,2.6],star:.55},
  street:{lean:[2.4,.3,1.6,.05,.3,.7],drift:[2,0,11,3],wet:[.7,.5,.6,1],glow:[.2,2.2],star:.7,cloth:[1.2,.2,.7]},
  dining:{lean:[7,.1,.55,.03,.18,0],wet:[1.7,1.1,.18,0],glow:[.26,1.9],star:.55,cloth:[3,.6,1.2]},
  kitchen:{lean:[2.2,0,1.5,.006,0,0],wet:[.5,.3,.35,0],glow:[.26,2.4],star:.8,cloth:[1.7,.3,2.1]},
  station_lantern:{lean:[2.6,0,1.05,.004,0,0],drift:[1.4,-2.2,8,4],wet:[2,1.3,.45,0],glow:[.16,1.4],star:.5,cloth:[1.1,.3,1.4]},
  station_tower:{lean:[2.6,0,1.05,.004,0,0],wet:[2,1.3,.45,0],glow:[.16,1.8],star:.5,cloth:[1.1,.3,1.4]},
  lobby:{lean:[.7,0,.8,.02,.3,.4],wet:[1.5,1,.3,0],glow:[.12,.8],star:.7},
  office:{drift:[2.6,0,11,5],wet:[1.3,.8,.5,0],glow:[.08,1.1],star:.8,cloth:[1.8,.2,.9]},
  roof:{drift:[11,-.6,5.5,7],wet:[1,.7,.9,1],glow:[.16,2.4],star:.8,cloth:[1.6,.7,2.6]}};
HOW.street_blown=HOW.street;
// which map a place goes by: the station's two ends are two pictures, and the street after the grenade has another front in it
const key=k=>k==='station'?(S.stationEnd==='lantern'?'station_lantern':'station_tower'):k==='street'&&S.bistro==='blown'?'street_blown':k;
const VS=`#version 300 es
in vec2 p;uniform vec4 M;uniform vec4 M2;out vec2 w;
void main(){w=p;vec2 q=vec2(M.x*p.x+M.z*p.y+M2.x,M.y*p.x+M.w*p.y+M2.y);gl_Position=vec4(q.x/M2.z*2.-1.,1.-q.y/M2.w*2.,0.,1.);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2D;
in vec2 w;out vec4 o;uniform sampler2D P,A,N;uniform vec4 tr,mr;uniform float t,star,lod;uniform vec4 L1,D,W;uniform vec2 L2,Gl;uniform vec3 C;
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture(N,(i+f+.5)/128.).r;}
vec4 h(vec2 c){return texelFetch(N,ivec2(mod(c,128.)),0);}
// (which of the picture's smaller copies to read is told it, lod: a card's own reckoning is not to be trusted beside a pixel left out)
vec4 pq(vec2 q){return textureLod(P,(q-tr.xy)/tr.zw,lod);}
vec3 pic(vec2 q){return pq(q).rgb;}
// the two halves of the map, each read no nearer the other than its own last row
vec3 half2(vec2 m,float k){float e=1.5/float(textureSize(A,0).y);return texture(A,vec2(m.x,k+clamp(m.y,e,1.-e)*.5)).rgb;}
vec3 ma(vec2 q){return half2((q-mr.xy)/mr.zw,0.);}
// rings where the rain falls on standing water, laid in the ground plane: their slope (xy) and their light (z)
vec3 rings(vec2 q){vec2 g=vec2(q.x+q.y*.2667,q.y/.52);vec3 r=vec3(0.);
 for(int k=0;k<2;k++){float K=float(k);vec2 a=g/(k==0?30.:21.)+K*vec2(.37,.71),c=floor(a),f=fract(a)-.5;vec4 z=h(c+K*31.);float s=t*(.75+.6*z.x)+z.y*7.,u=fract(s);vec4 y=h(c+floor(s)*vec2(5.,11.)+K*57.);
  if(y.z>.62)continue;vec2 d=f-(y.xy-.5)*.44;float l=length(d),e=(l-.03-u*.3)/.03,b=exp(-e*e)*(1.-u)*sqrt(1.-u);r.xy+=d/max(l,.01)*b*sin(e*2.);r.z+=b;}
 return r;}
void main(){vec2 m=(w-mr.xy)/mr.zw;if(m.x<0.||m.x>1.||m.y<0.||m.y>1.)discard;
 vec3 a=half2(m,0.),b=half2(m,.5);float all=max(max(max(a.r,a.g),max(a.b,b.r)),max(b.g,b.b));if(all<.006){o=vec4(0.);return;}
 vec2 d=vec2(0.);vec3 rg=vec3(0.);
 // the wind: gusts that come across the place, what they reach leaning with them and swinging back
 float gust=1.;if(L2.y>0.&&(a.r>.004||b.b>.004))gust=mix(1.,.22+1.1*n(vec2(w.x*.0042-t*.34,3.3))*n(vec2(w.x*.0013-t*.12,9.7))*1.9,L2.y);
 if(a.r>.004){float s=L1.y+(1.-L1.y)*sin(t*L1.z-w.x*L1.w-w.y*L1.w*.5),f=L2.x*sin(t*L1.z*2.4+w.x*.19+w.y*.07);float x=a.r*L1.x*gust*(s+f);d+=vec2(x,-abs(x)*.12*a.r);}
 if(b.b>.004)d+=b.b*vec2(C.x*(.6*sin(t*1.7*C.z+w.x*.11+w.y*.03)+.4*sin(t*2.9*C.z+w.x*.23)),C.y*(.7*sin(t*.9*C.z+w.x*.006)+.3*sin(t*2.3*C.z+w.x*.019)))*mix(.55,1.,gust);
 if(a.b>.004){float k=a.b*a.b;d+=k*vec2(W.x*(2.*n(vec2(w.x*.028,w.y*.15-t*.6))-1.)+W.x*.6*(2.*n(vec2(w.x*.1,w.y*.46-t*1.5))-1.),W.y*(2.*n(vec2(w.x*.05+t*.3,w.y*.12+5.))-1.));
  if(W.w>0.){rg=rings(w)*W.w*a.b;d+=rg.xy*2.6;}}
 vec3 c;
 // cloud and fog: two passes of the same slide, one fading in as the other fades out, so it goes by without end; what the slide would
 // bring in from outside the cloud (a tower's edge) is left out
 if(a.g>.01){float ph=n(w*.0045)*1.3,p0=fract(t/D.z+ph),p1=fract(p0+.5);vec2 v=vec2(D.x,D.y)*D.z*a.g+D.w*(vec2(n(w*.011+vec2(t*.05,0.)),n(w*.011+vec2(7.,t*.04)))-.5)*a.g,q0=w-d-v*(p0-.5),q1=w-d-v*(p1-.5);
  vec3 z=pic(w-d),c0=mix(z,pic(q0),smoothstep(.12,.6,ma(q0).g/max(a.g,.05))),c1=mix(z,pic(q1),smoothstep(.12,.6,ma(q1).g/max(a.g,.05)));c=mix(c0,c1,smoothstep(0.,1.,abs(p0-.5)*2.));}
 else c=pic(w-d);
 float mx=max(c.r,max(c.g,c.b));
 // light on water glints as it moves; lamps breathe; far lights twinkle
 if(a.b>.004){vec2 r1=vec2(w.x+w.y*.35,w.y*2.4-w.x*.12),r2=vec2(w.x*1.1-w.y*.5,w.y*2.7+w.x*.17);float g=n(r1*.17+vec2(t*.5,-t*1.2))+n(r2*.29+vec2(-t*.8,t*1.6))-1.;c*=1.+a.b*W.z*smoothstep(.16,.62,mx)*g*.75;c+=rg.z*(.16+.6*mx)*vec3(.80,.92,1.);}
 if(b.r>.004){float g=.62*n(vec2(t*Gl.y,w.x*.011+w.y*.004))+.38*n(vec2(t*Gl.y*3.7,w.x*.017+9.))-.5;c*=1.+b.r*Gl.x*2.*g;}
 if(b.g>.004){float g=n(w*.33+vec2(t*.9,-t*.6))-.5;c*=1.+b.g*star*2.*g;}
 float al=smoothstep(.006,.035,all);o=vec4(min(c,vec3(1.)),pq(w).a)*al;}`;
// one small canvas of its own, made the first time a place that moves is seen
function gl0(){if(G||dead)return G;try{const cv=document.createElement('canvas');cv.width=cv.height=16;const g=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false,failIfMajorPerformanceCaveat:!force});if(!g){dead=true;return null;}
    // (drawn by the processor in place of a card: a place would cost it several times what it does still. Chromium does not refuse that here)
    const bi=g.getExtension('WEBGL_debug_renderer_info'),who=String(g.getParameter(bi?bi.UNMASKED_RENDERER_WEBGL:g.RENDERER)||'');
    if(!force&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(who)){dead=true;const x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext();return null;}
    const sh=(ty,s)=>{const q=g.createShader(ty);g.shaderSource(q,s);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(q));return q;},pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,VS));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS));g.bindAttribLocation(pr,0,'p');g.linkProgram(pr);
    if(!g.getProgramParameter(pr,g.LINK_STATUS))throw new Error(g.getProgramInfoLog(pr));g.useProgram(pr);const u={};for(const k of['M','M2','P','A','N','tr','mr','t','star','lod','L1','L2','D','W','Gl','C'])u[k]=g.getUniformLocation(pr,k);
    g.uniform1i(u.P,0);g.uniform1i(u.A,1);g.uniform1i(u.N,2);g.enableVertexAttribArray(0);g.disable(g.BLEND);
    const r=rng(2912),d=new Uint8Array(128*128*4);for(let i=0;i<d.length;i++)d[i]=r()*256;const nt=g.createTexture();g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,nt);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,128,128,0,g.RGBA,g.UNSIGNED_BYTE,d);
    for(const [k,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.REPEAT],[g.TEXTURE_WRAP_T,g.REPEAT]])g.texParameteri(g.TEXTURE_2D,k,v);
    // (a phone that takes the card away from the page: made again when it is next wanted)
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();G=null;MP={};});
    G={cv,g,u,pics:[]};}catch(e){dead=true;if(typeof console!=='undefined')console.warn('motion: '+e.message);}return G;}
// a place's map: its texture, and the boxes of it (32 units a side, joined along each row) that hold anything that moves
let MP={};
function map(k,R){let m=MP[k];if(m)return m.ok?m:null;const D=E.ART&&E.ART.motion;if(!D||!D.src[k])return null;m=MP[k]={ok:false};const i=new Image();i.onload=()=>{const Q=gl0();if(!Q||MP[k]!==m)return;const g=Q.g;m.tex=g.createTexture();g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,m.tex);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
    g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,i);for(const [a,b] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);
    const w=i.width,h=i.height/2,c=document.createElement('canvas');c.width=w;c.height=h*2;const x=c.getContext('2d');x.drawImage(i,0,0);const d=x.getImageData(0,0,w,h*2).data,T=16,v=[];let b=[1e9,1e9,-1e9,-1e9];
    for(let r=0;r*T<h;r++){let s=-1;for(let q=0;q*T<=w;q++){let any=false;if(q*T<w)for(let y=r*T;y<Math.min(h,r*T+T)&&!any;y++)for(let X=q*T;X<Math.min(w,q*T+T);X++){const j=(y*w+X)*4,j2=((y+h)*w+X)*4;if(d[j]>5||d[j+1]>5||d[j+2]>5||d[j2]>5||d[j2+1]>5||d[j2+2]>5){any=true;break;}}
        if(any&&s<0)s=q;if(!any&&s>=0){const x0=R.x+s*T*2,x1=R.x+Math.min(w,q*T)*2,y0=R.y+r*T*2,y1=R.y+Math.min(h,r*T+T)*2;v.push(x0,y0,x1,y0,x0,y1,x1,y0,x1,y1,x0,y1);b=[Math.min(b[0],x0),Math.min(b[1],y0),Math.max(b[2],x1),Math.max(b[3],y1)];s=-1;}}}
    m.buf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,m.buf);g.bufferData(g.ARRAY_BUFFER,new Float32Array(v),g.STATIC_DRAW);m.n=v.length/2;m.b=b;m.ok=true;};i.src=D.src[k];return null;}
// the picture on the card: put there when it changes (a new place, a lamp shot out), and the last one of its kind let go (a place's layer
// is some 28 MB there); none is kept where nothing moves
function drop(){if(G)for(const p of G.pics.splice(0))G.g.deleteTexture(p.tex);}
function pic(src,tag,kind){const g=G.g;let p=G.pics.find(q=>q.src===src&&q.tag===tag);if(!p){G.pics=G.pics.filter(q=>{if(q.kind===kind||kind==='layer'){g.deleteTexture(q.tex);return false;}return true;});p={src,tag,kind,tex:g.createTexture()};G.pics.push(p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,p.tex);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);g.generateMipmap(g.TEXTURE_2D);for(const [a,b] of [[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);}
  else{g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,p.tex);}return p;}
// where the frames come slowly the moving parts are drawn less fine: a step down when ninety of them took over 30 ms each, kept if the
// next ninety came a tenth quicker, taken back for good if they did not (a phone saving its battery shows thirty a second whatever is
// drawn). It is how fine they are and nothing else, and the page's own clock says it: the checks' fake one never takes the step
const FINE=[1,.66,.48];let fine=0,last=0,sum=0,cnt=0,was=0,settled=false,drawn=false;
function pace(){const now=performance.now(),d=now-last;last=now;if(settled||!drawn||!(d>0&&d<160))return;drawn=false;sum+=d;if(++cnt<90)return;const a=sum/cnt;sum=cnt=0;
  if(was&&a>was*.9){fine--;settled=true;}else if(a>30&&fine<2){was=a;fine++;}else{was=0;if(a>30)settled=true;}}
const calm=()=>!on||dead||typeof reduceMotion!=='undefined'&&reduceMotion||typeof WebGL2RenderingContext==='undefined'||typeof FXL!=='undefined'&&!FXL.on()||typeof UnderFilm!=='undefined'&&UnderFilm.covers();
// the parts of one picture that move, over it: src its canvas or image, box where that lies in the world, R the map's own box
function warp(k,how,src,tag,box,R,t,K=1){if(!gl0())return false;const m=map(k,R);if(!m||!m.n)return false;const {g,u,cv}=G,T=ctx.getTransform(),W0=ctx.canvas.width,H0=ctx.canvas.height,q=(x,y)=>[T.a*x+T.c*y+T.e,T.b*x+T.d*y+T.f];
  let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const [x,y] of [[m.b[0],m.b[1]],[m.b[2],m.b[1]],[m.b[0],m.b[3]],[m.b[2],m.b[3]]]){const p=q(x,y);a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1]);}
  a=Math.max(0,Math.floor(a));b=Math.max(0,Math.floor(b));c=Math.min(W0,Math.ceil(c));d=Math.min(H0,Math.ceil(d));const w=c-a,h=d-b;if(w<2||h<2)return true;
  // (as fine as the screen, to a million pixels; at two thirds on Lite, and where the frames come slowly)
  const z=Math.min(1,Math.sqrt(1.1e6/(w*h)))*Math.min(FINE[fine],typeof FXL!=='undefined'&&FXL.full&&!FXL.full()?.66:1),pw=Math.max(2,Math.round(w*z)),ph=Math.max(2,Math.round(h*z));if(cv.width<pw||cv.height<ph){cv.width=Math.max(cv.width,pw);cv.height=Math.max(cv.height,ph);}
  g.viewport(0,0,pw,ph);
  // (wiped whole, not this picture's part of it alone: where it is laid down larger than it was drawn, the row beside it is read too, and what
  // the last picture had left there showed as a line across the roof's sky)
  g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
  pic(src,tag,k==='roof_top'?'top':'layer');g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,m.tex);g.bindBuffer(g.ARRAY_BUFFER,m.buf);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);const Q={...K0,...how},l=Q.lean;
  g.uniform4f(u.M,T.a,T.b,T.c,T.d);g.uniform4f(u.M2,T.e-a,T.f-b,w,h);g.uniform4f(u.tr,box.x,box.y,box.w,box.h);g.uniform4f(u.mr,R.x,R.y,R.w,R.h);g.uniform1f(u.t,t);g.uniform1f(u.star,Q.star*K);g.uniform1f(u.lod,Math.max(0,Math.log2((src.naturalWidth||src.width)/box.w/(Math.hypot(T.a,T.b)*pw/w))-.6));
  g.uniform4f(u.L1,l[0]*K,l[1],l[2],l[3]);g.uniform2f(u.L2,l[4],l[5]);g.uniform4f(u.D,Q.drift[0]*K,Q.drift[1]*K,Q.drift[2],Q.drift[3]*K);g.uniform4f(u.W,...Q.wet.map(v=>v*K));g.uniform2f(u.Gl,Q.glow[0]*K,Q.glow[1]);g.uniform3f(u.C,Q.cloth[0]*K,Q.cloth[1]*K,Q.cloth[2]);
  g.drawArrays(g.TRIANGLES,0,m.n);drawn=true;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=Math.min(1,K*4);ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=true;ctx.drawImage(cv,0,cv.height-ph,pw,ph,a,b,w,h);ctx.restore();return true;}
// a film that hands over to its place ends on the place's own still picture (the jump at the checkpoint): what moves in it comes up out of
// that over a second and a half, so that nothing is seen to start. The page's tick notes when a film was last all there was to see
const since=()=>{const u=(S.t-film)/1.5;return u>=1||u<0?1:u*u*(3-2*u);};
// how far a thing that hangs is over at a moment (the lamps in the stations have live lights drawn on them, which go with them)
function swing(k,x,y,r){if(calm()||!E.picsReady||!E.picsReady(k))return 0;const l=(HOW[key(k)]||K0).lean;return l?since()*r*l[0]*(l[1]+(1-l[1])*Math.sin(S.t*l[2]-x*l[3]-y*l[3]*.5)):0;}
// ---------- the small things over it ----------
// (LA: how far they have come up, 0..1: after a film they fade in, since)
const once={},made=(k,f)=>once[k]||(once[k]=f());
const puff=()=>made('puff',()=>{const c=document.createElement('canvas');c.width=128;c.height=48;const g=c.getContext('2d'),r=rng(77);for(let i=0;i<26;i++){const x=24+r()*80,y=16+r()*16,q=10+r()*14,z=g.createRadialGradient(x,y,0,x,y,q);z.addColorStop(0,'rgba(255,255,255,.16)');z.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=z;g.fillRect(0,0,128,48);}
    g.globalCompositeOperation='source-in';return c;});
const tint=col=>made('puff'+col,()=>{const p=puff(),c=document.createElement('canvas');c.width=128;c.height=48;const g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,128,48);g.globalCompositeOperation='destination-in';g.drawImage(p,0,0);return c;});
// a small soft light, made once for each colour
const dot=(x,y,r,col,a)=>{const c=made('dot'+col,()=>{const q=document.createElement('canvas');q.width=q.height=32;glow(q.getContext('2d'),16,16,16,col,1);return q;});ctx.globalAlpha=LA*a;ctx.drawImage(c,x-r,y-r,r*2,r*2);};
// mist: n banks going by between x0 and x1 about the height y
function mist(t,x0,x1,y,h,w,n,sp,col,a){const c=tint(col),L=x1-x0+w*2;for(let i=0;i<n;i++){const u=((i/n+t*sp*(.7+.5*((i*37)%10)/10)/L)%1+1)%1,x=x0-w+u*L,e=Math.min(1,Math.min(u,1-u)*7);ctx.globalAlpha=LA*a*e*(.7+.3*Math.sin(t*.31+i*2.1));const q=h*(.8+.4*((i*53)%10)/10);ctx.drawImage(c,x-w/2,y-q/2+Math.sin(t*.23+i)*h*.08,w,q);}ctx.globalAlpha=1;}
// the family's ring: a brighter length of it going round
function ring(t,x,y,rx,ry,w,a,sp,col){ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.strokeStyle=col||'#bffcf4';const p=t*(sp||.7);
  for(const l of [1.7,1.3,.97,.7,.48,.3,.15]){ctx.globalAlpha=LA*a*.17;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,p-l,p);ctx.stroke();}
  const hx=x+Math.cos(p)*rx,hy=y+Math.sin(p)*ry;dot(hx,hy,w*4.5,'#7ff3e3',a*.5);ctx.restore();}
// a window going dark for a while, and on again
function outs(t,B,col){ctx.fillStyle=col;B.forEach((b,i)=>{const T=17+(i*7919%23),u=((t/T+(i*.6180339)%1)%1),k=u<.3?clamp(Math.min(u,.3-u)*T/.18,0,1):0;if(k>0){ctx.globalAlpha=LA*.86*k;ctx.fillRect(b[0]-.6,b[1]-.6,b[2]+1.2,b[3]+1.2);}});ctx.globalAlpha=1;}
// somebody going by behind a lit window: a soft dark shape, no more
function passer(t,x,y,w,h,T,ph){const u=((t+ph)%T)/4.2;if(u>1)return;const sp=made('man',()=>{const c=document.createElement('canvas');c.width=32;c.height=64;const g=c.getContext('2d');const z=(x,y,r,s)=>{g.save();g.translate(x,y);g.scale(1,s);const q=g.createRadialGradient(0,0,r*.45,0,0,r);q.addColorStop(0,'rgba(20,8,4,.9)');q.addColorStop(1,'rgba(20,8,4,0)');g.fillStyle=q;g.fillRect(-32,-64,64,128);g.restore();};z(16,12,8,1.15);z(16,44,14,1.9);return c;});
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.globalAlpha=LA*.6;const q=h*.8;ctx.drawImage(sp,(T*7+ph|0)%2?lerp(x-q/2,x+w,u):lerp(x+w,x-q/2,u),y+h*.24+Math.sin(u*22)*.7,q/2,q);ctx.restore();}
// rain going down past an opening, slanting a little
function rain(t,path,x,y,w,h,n,a,seed){const r=rng(seed);ctx.save();ctx.beginPath();path();ctx.clip();ctx.strokeStyle='#dff6ee';ctx.lineWidth=1;ctx.globalAlpha=LA*a*.8;ctx.beginPath();for(let i=0;i<n;i++){const l=7+r()*12,X=x+r()*(w+10),v=210+r()*120,Y=y-l+((r()*h+t*v)%(h+l));ctx.moveTo(X-Y*.02,Y);ctx.lineTo(X-1.2-Y*.02,Y+l);}ctx.stroke();ctx.restore();}
const LEAF=made('leaf',()=>{const r=rng(411);return Array.from({length:9},()=>({ph:r()*1500,sp:46+r()*50,y:r(),s:2.4+r()*2.6,h:6+r()*22,w:3+r()*4,c:r()<.5?'#b9a673':'#8c7a4c'}));});
const DUST=made('dust',()=>{const r=rng(58);return Array.from({length:22},()=>({u:r(),v:r()*2-1,sp:.02+r()*.05,tw:1+r()*2.6,s:.7+r()*.9}));});
const CARS=made('cars',()=>{const r=rng(93);return Array.from({length:30},(_,i)=>({r:i%4,z:r()*14,sp:.5+r()*.45,way:r()<.55?1:-1,c:r()}));});
const LIFE={
  crops(t){// mist lying over the crops' foot and the furrows, the ring, dust in the truck's light, husks blown across
    mist(t,-150,1130,300,34,300,5,7,'#9fb4cc',.32);mist(t+90,-150,1130,372,40,380,4,-5,'#8ea2bd',.2);ring(t,606,46.5,39,6.4,2.2,.8,.8);
    ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='#ffe6b4';for(const q of DUST){const u=(q.u+t*q.sp)%1,x=752-u*230,y=lerp(290,318,u)+q.v*(5+u*17)+Math.sin(t*.9+q.u*30)*3;ctx.globalAlpha=LA*(.25+.5*Math.pow(Math.max(0,Math.sin(t*q.tw+q.u*40)),2))*(1-u)*Math.min(1,u*8);ctx.fillRect(x,y,q.s,q.s);}ctx.restore();
    for(const q of LEAF){const x=((q.ph+t*q.sp)%1500)-240,g=lerp(330,520,q.y),b=Math.abs(Math.sin(t*2.1+q.ph)),y=g-b*q.h,a=t*q.w+q.ph;ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(1,.35+.3*Math.sin(a*1.7));ctx.globalAlpha=LA*.75;ctx.fillStyle=q.c;ctx.beginPath();ctx.moveTo(-q.s,0);ctx.quadraticCurveTo(0,-q.s*.8,q.s,0);ctx.quadraticCurveTo(0,q.s*.5,-q.s,0);ctx.fill();ctx.restore();}},
  roadblock(t){outs(t,E.ART.motion.win.roadblock,'#0c0e13');mist(t,-150,1130,298,40,340,5,8,'#8fa3bb',.26);ring(t,660,35,142,21,5,.75,.62,'#e6fffb');},
  street(t){ring(t,732,-58,55,8.6,3,.8,.7);mist(t,-150,1130,336,34,340,5,6,'#a88f86',.2);for(const [x,y,w,h,T,ph] of [[-72,34,28,86,31,4],[882,34,30,86,37,21],[962,14,28,46,43,30]])passer(t,x,y,w,h,T,ph);},
  dining(t){for(const [x,n] of [[200,331],[348,332]])rain(t,()=>{ctx.moveTo(x-46,170);ctx.lineTo(x-46,122);ctx.arc(x,122,46,Math.PI,0);ctx.lineTo(x+46,170);ctx.closePath();},x-46,76,92,94,30,.3,n);
    if(S.bistro==='blown')rain(t,()=>ctx.rect(48,140,56,134),48,140,56,134,26,.34,333);},
  station(t){// moths about the hanging lamps
    for(const x of [175,475,783])for(let i=0;i<3;i++){const a=t*(2.1+i*.7)+x+i*2,q=t*(3.3+i)+i;ctx.globalAlpha=LA*.5+.3*Math.sin(t*19+i);ctx.fillStyle='#f0ead8';ctx.fillRect(x+Math.cos(a)*(9+4*Math.sin(q*.6))+swing('station',x,118,.9),116+Math.sin(a*1.3)*8+Math.sin(q)*3,1.5,1.1);}ctx.globalAlpha=1;
    mist(t,-150,1130,322,30,300,4,4,'#8fa8a2',.2);},
  lobby(t){ring(t,446,165,35,35,2.6,.55,.5);ctx.save();ctx.beginPath();ctx.rect(396,384,104,130);ctx.clip();ring(-t+.6,446,466,33,38,5,.28,.5);ctx.restore();
    // a gleam going along the brass over the wall
    {const u=(t%11)/2.6;if(u<1){const x=lerp(-150,1130,u);ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(x,44);ctx.scale(1,.12);dot(0,0,60,'#ffe2a3',.3*Math.sin(u*Math.PI));ctx.restore();}}},
  office(t){// fog going by over the water; two boats crossing, each with its lamp and the lamp's light in the water
    ctx.save();ctx.beginPath();for(const [x,w] of [[657,101],[767,99],[874,97],[980,99],[1088,42]])ctx.rect(x,45,w,215);ctx.clip();
    mist(t,650,1140,182,30,230,6,7,'#e9e4cf',.5);mist(t+70,650,1140,196,22,170,5,-4,'#cfd8cc',.34);mist(t+31,650,1140,206,14,120,4,5,'#dfe0cc',.3);
    for(const [x0,x1,y,T,ph,s] of [[812,962,240,64,10,1],[700,850,212,83,50,.6]]){const u=((t+ph)%T)/T,x=lerp(x0,x1,u),a=Math.min(1,Math.min(u,1-u)*9),b=y+Math.sin(t*1.1)*.4*s;ctx.globalAlpha=LA*.85*a;ctx.fillStyle='#10201f';ctx.beginPath();ctx.moveTo(x-7*s,b-2*s);ctx.lineTo(x+8*s,b-2*s);ctx.lineTo(x+5*s,b+1*s);ctx.lineTo(x-5*s,b+1*s);ctx.fill();ctx.fillRect(x-3*s,b-4.5*s,5*s,3*s);
      ctx.fillStyle='#ffe0a0';ctx.fillRect(x+2.4*s,b-7*s,1.5*s,1.5*s);ctx.globalCompositeOperation='lighter';dot(x+3*s,b-6*s,9*s,'#ffc878',.6*a);for(let i=0;i<5;i++){ctx.globalAlpha=LA*.4*a*(1-i/5);ctx.fillStyle='#ffcf86';ctx.fillRect(x+1.6*s+Math.sin(t*3+i*1.9)*1.3*s,b+(2+i*2)*s,3*s,1*s);}ctx.globalCompositeOperation='source-over';}
    ctx.restore();},
  roof(t){ring(t,302,5,196,28,6,.75,.55,'#e6fffb');
    // the traffic on the avenues far under the edge: white lamps toward us, red away
    ctx.save();ctx.globalCompositeOperation='lighter';const sl=[0,.325,.7,1.3];for(const q of CARS){const z=1.15+(((q.z-q.way*t*q.sp)%14)+14)%14,u=1/z,y=239+u*330,x=1040+(y-239)*sl[q.r]+q.way*5*u;if(y>548||x>1130)continue;const s=.7+2.4*u,a=Math.min(1,(z-1.15)*2,(15.15-z)*.5);ctx.globalAlpha=LA*.9*a;ctx.fillStyle=q.way>0?'#fff2d4':'#ff5a44';ctx.fillRect(x-s*.9,y,s*.6,s*.5);ctx.fillRect(x+s*.4,y,s*.6,s*.5);if(u>.12)dot(x,y,s*4,q.way>0?'#ffe2b0':'#ff3a2a',.35*a);}ctx.restore();}};
// after a place's still layer is laid down (sceneDraw, sk_scene_glue.js)
function motion(k,L){if(!HOW[key(k)]){drop();return;}if(calm()||!L||!L.cv.width)return;const pk={street:1,dining:1}[k]?/:art/.test(L.v):E.picsReady&&E.picsReady(k),h=HOW[key(k)];if(!pk||!h)return;const t=S.t,K=since();LA=K;
  // (the tank once it has burst holds nothing that moves)
  if(!warp(key(k),k==='dining'&&/burst/.test(L.v)?{...h,lean:K0.lean,wet:K0.wet}:h,L.cv,L.v,{x:RC.x0,y:RC.y0,w:RC.w,h:L.lh},MAP,t,K))return;if(LIFE[k]){ctx.save();try{LIFE[k](t);}finally{ctx.restore();}}}
// the roof's upper picture, laid over the layer (env_roof.js): its cloud goes by with the rest
function motionTop(im){if(calm())return;warp('roof_top',HOW.roof,im,'top',TOPR,TOPR,S.t,since());}
if(typeof V11UI!=='undefined'&&V11UI.tick)V11UI.tick.push(()=>{pace();if(typeof UnderFilm!=='undefined'&&UnderFilm.covers())film=S.t;});
// (the maps read ahead, for a check that draws at once what it has just asked for: how many are in)
function motionAsk(){if(!gl0())return 0;const D=E.ART&&E.ART.motion;let n=0;for(const k in D?D.src:{})if(map(k,k==='roof_top'?TOPR:MAP))n++;return n;}
Object.assign(E,{motionAsk,motion,motionTop,swing,moving:v=>{if(v==='force'&&!force){force=true;dead=false;}if(v!=null)on=!!v;return on&&!calm();},motionHow:HOW});
})();
// ===== ENV MOTION END =====
