// The Checkpoint's end of the avenue, solid, for the jump that is filmed there (ram.js). Its houses are built (town.js): fronts with windows let into them and
// rooms behind those that are lit, alleys and streets going off between them, the tall ones of the city fainter and fainter behind; the Tower is cut from the
// place's own picture (envx/art_roadblock.js). For the last shot (home) all that is put away for the city of that picture, stood up in the round (Stood, town.js):
// it folds down onto the page's wall as the lens comes to see as the page does, and is the picture itself by then. The world is the game's: x its x, y up from
// the road (GB), z toward us (minus its depth). Nothing here writes to the game.
import * as THREE from 'three';
import { Place, Mesh3, VS, NL, rgb } from './place.js';
import { HEAD, raw } from './set.js';
import { GLSL, SOLID, layer, picture } from './photo.js';
import { cl } from './shape.js';
import { Town, Stood, KIND, TOWER, LENS0, flatAt } from './town.js';
/* global S, GB, PSX, PSY, EnvLook */
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), rnd = i => { const h = Math.sin(i * 127.1 + 3.7) * 43758.5453; return h - Math.floor(h); };
export const FAR = -420, NEAR = 300, FF = -520, NF = 410, KB = 12, BIG = 4;      // the kerbs, the fronts either side, the kerb's height, how much the houses are grown
const M = { stone: 0, road: 1, front: 2, iron: 3, glow: 4, walk: 5, stripe: 6, sky: 7, tower: 8, wall: 9, floor: 10, low: 11, face: 12, shut: 13, pict: 14 };
const C = { conc: rgb('#8d8f94'), dark: rgb('#14151b'), iron: rgb('#2b2e38'), walk: rgb('#5a5c62'), blue: rgb('#1b3f8f'), white: rgb('#dfe3ea'), cone: rgb('#e0561e'), rubber: rgb('#121216') };
export const SODIUM = [1.9, 1.24, .60], FLOOD = [2.1, 2.3, 2.7];
// the lamps along the avenue, by turns on either side; the light tower and the lamp on its tripod
export const POSTS = [...Array(14)].map((_, i) => ({ x: 214 - 380 * i + (i ? 0 : 0), s: i % 2 ? 1 : -1 })), MAST = { x: 980, y: 350, z: -372 }, TRI = { x: 470, y: 128, z: -352 };
const K = n => layer(SOLID, n);
// (what of the city stood up knows where it is on the picture: at, and is drawn flatK of the way there: k times
// as far off as that, it comes in by the same share of it all the way)
const VH = VS.replace('in vec3 mu;', 'in vec3 mu;in vec2 at;uniform float flatK;').replace('out vec2 vU;', 'out vec2 vU;out vec3 vE;float wy(float k){return (pow(k,1.-flatK)-1.)/(k-1.);}').replace('vec4(position,1.)', 'vec4(mix(vec3(at.x/1.2-198.,380.-at.y/1.2,-240.),position,wy(max(1.05,(98.-position.z)/338.))),1.)').replace('vC=tint;', 'vC=tint;vE=vec3(at.x/1536.,at.y/768.,1.);');
const VB = VS.replace('out vec2 vU;', 'out vec2 vU;out vec3 vE;').replace('vC=tint;', 'vC=tint;vE=vec3(0.);');
// a front (vU: across and up it; vC: its own number, which kind, how many windows are lit): each window is let into the wall, with a pane at the back of it
// and, where it is lit, a room behind that, so that all of it shifts as the lens goes by
export const FACE = `vec2 KC(float k){return k<.5?vec2(${KIND[0]}):k<1.5?vec2(${KIND[1]}):k<2.5?vec2(${KIND[2]}):k<3.5?vec2(${KIND[3]}):vec2(${KIND[4]});}
vec3 KW(float k){return k<.5?vec3(31.,60.,20.):k<1.5?vec3(62.,62.,18.):k<2.5?vec3(23.,44.,9.):k<3.5?vec3(56.,42.,10.):vec3(86.,80.,8.);}   // (half as wide and as tall as it is, how far in)
void front(vec2 u,vec4 C,vec3 N,vec3 V,float fw,inout vec3 a,inout vec3 em,inout float gl,inout float ro,inout vec2 g,inout float ao,out vec3 bend){C.rb=floor(C.rb*256.+.5)/256.;   // (or a window on the very edge of being lit is lit in specks)
 float k=floor(C.g*8.+.5);vec2 cs=KC(k);vec3 w=KW(k);vec2 id=floor(u/cs),q=(fract(u/cs)-.5)*cs;q.y+=k>3.5?14.:4.;float s=C.r*37.,h=h2(id+s),h3=h2(id.yx*1.7+s+9.),row=h2(vec2(id.y*3.1,s));bend=vec3(0.);
 vec3 T=normalize(vec3(N.z,0.,-N.x)+1e-5);vec2 r=vec2(dot(-V,T),-V.y)/max(.10,dot(V,N));
 float litn=k>1.5&&k<3.5&&row>.78?.86:C.b;float on=step(h,litn);vec3 warm=mix(vec3(1.30,.90,.48),vec3(1.12,1.0,.74),h3);if(h3>.93)warm=vec3(.55,.85,1.15);warm*=.55+.75*h2(id+s*3.);
 // (the wall: brick, stone or bare concrete by its number, darker down from its ledges)
 vec3 base=mix(vec3(.13,.105,.092),vec3(.105,.108,.12),step(.5,fract(s*.71)));if(k>1.5)base=vec3(.060,.064,.078);base*=.75+.6*fract(s*.37);float nr=clamp(1.3-fw*.55,0.,1.);vec3 wl=base;
 if(phOn>.5&&k<1.5){float kk=fract(s*.71)<.5?${K('brick')}:${K('stone')};vec3 t=PH(u/(fract(s*.71)<.5?150.:120.),kk);wl*=t*1.25;g=PB(u/(fract(s*.71)<.5?150.:120.),kk,PL(t),1.6)*nr;}
 wl*=.72+.5*fb(vec2(u.x*.012+s,u.y*.004));
 vec2 e=w.xy-abs(q);float op=smoothstep(-fw,fw,min(e.x,e.y));vec2 p=q+r*w.z,e2=w.xy-abs(p);float pn=op*smoothstep(-fw,fw,min(e2.x,e2.y)),far=smoothstep(.16,.42,fw/w.x);
 // (a sill under it and a lintel over it, a little proud of the wall)
 float sl=smoothstep(fw,-fw,abs(q.x)-w.x-7.)*smoothstep(fw,-fw,abs(abs(q.y)-w.y-6.)-6.)*(k<1.5?1.:0.);wl=mix(wl,base*1.5,sl*.8);g*=1.-sl;wl*=1.-.45*smoothstep(16.,0.,-e.y)*step(q.y,-w.y-11.)*smoothstep(fw,-fw,abs(q.x)-w.x-6.);
 // the pane, and the room
 vec2 ps=w.xy;float bar=k<.5?min(abs(p.x),abs(p.y-4.)):k<1.5?min(abs(abs(p.x)-22.),abs(p.y-20.)):k<2.5?abs(p.y-12.):k<3.5?abs(p.x):min(abs(abs(p.x)-30.),abs(p.y-46.));float mb=smoothstep(1.7+fw,1.7-fw*.5,bar)*(1.-far*.8);
 vec3 room=warm*.62;if(on>.5&&far<.99){vec2 R=vec2(w.x*1.5,w.y*1.28);float dz=max(80.,w.x*1.8);vec3 t=vec3((sign(r.x)*R.x-p.x)/(abs(r.x)<1e-3?1e-3:r.x),(sign(r.y)*R.y-p.y)/(abs(r.y)<1e-3?1e-3:r.y),dz);float m=min(t.x,min(t.y,t.z));vec3 c=vec3(p+r*m,m/dz);float dl=length(vec3(c.x/R.x*.8,(c.y-R.y*.8)/R.y,(c.z-.45)*1.1));vec3 L=warm*(.30+.95*exp(-dl*dl*1.5));
  if(m==t.z){float x=c.x+h*60.,f=h2(vec2(floor(x/26.),id.x+s));L*=c.y<-R.y+R.y*(.35+.8*f)*step(.35,f)?.34:1.;L*=.92+.16*vn(c.xy*.12);}else if(m==t.y&&r.y>0.){float lp=smoothstep(.30,.24,abs(c.z-.45))*smoothstep(R.x*.62,R.x*.56,abs(c.x));L=mix(L*.8,warm*2.3,lp);}else if(m==t.y)L*=.35;else L*=.62;
  float bl=h2(id+s+40.);if(k<3.5&&bl>.55){float y=w.y-(bl-.55)*3.4*w.y;if(p.y>y)L=warm*(.50+.10*step(.5,fract(p.y/5.)))*mix(1.,.8,far);}
  room=mix(L,warm*.62,far);}
 vec3 dark=vec3(.010,.012,.017);a=mix(wl,mix(base*.75,dark,pn),op);
 em=on*pn*(1.-mb)*room*mix(1.,.86,far);
 // (the wall's own thickness round it: its near side dark, and what the room throws on it)
 float rv=op*(1.-pn);if(rv>0.){bend=e2.x<e2.y?-sign(p.x)*T:vec3(0.,-sign(p.y),0.);em+=rv*on*warm*(e2.y<e2.x&&p.y<0.?.26:.13);ao*=1.-.35*rv*(1.-on);}
 if(pn>.3&&on<.5){gl=1.5;ro=130.;vec3 Nq=normalize(N+(h-.5)*.05*T+vec3(0.,(h3-.5)*.05,0.)),R=reflect(-V,Nq);em+=pn*(1.-mb)*(night(vec3(R.x,abs(R.y)+.03,R.z))*(.35+.9*pow(1.-max(0.,dot(V,N)),2.))+vec3(.012,.014,.02));}
 g*=1.-op;a=mix(a,base*.55,mb*pn);}
`;
const FS = (HEAD + GLSL + `in vec3 vP,vN,vE;in vec4 vC;in vec2 vU;flat in float vM;out vec4 o;uniform vec4 Lp[${NL}];uniform vec3 Lc[${NL}];uniform vec3 eye,amb,sky,fogC;uniform float fogK,T,smK,wet,rush,picOn;uniform sampler2D pic,pic2,sm,mir;uniform vec2 mS;uniform float mK,low,home,hz,exK,skA;uniform mat4 smM;
float sh(vec3 p){vec4 s=smM*vec4(p,1.);vec2 q=s.xy*.5+.5;if(min(q.x,q.y)<.01||max(q.x,q.y)>.99)return 0.;float a=0.;for(int i=0;i<8;i++){float t=float(i)*.785;a+=texture(sm,q+vec2(cos(t),sin(t))*(i%2==0?.003:.008)).r;}return a/8.;}
// the night over it: near black, the city's light along its foot, slow cloud
vec3 night(vec3 d){float y=max(0.,d.y),a=atan(d.z,d.x);vec3 c=mix(vec3(.060,.066,.088),vec3(.010,.013,.022),smoothstep(0.,.42,y));c+=vec3(.15,.085,.05)*exp(-y*9.)*.65;float n=fb(vec2(a*3.2+T*.004,y*7.));c*=.72+.62*n;c=c*1.35+vec3(.052,.040,.042)*exp(-y*2.6);return c;}
// (and as the picture has it, up: how far up its sky)
vec3 paint(float up,float x){float y=1.-clamp(up,0.,.20);return mix(texture(pic,vec2(.345,y),4.).rgb,texture(pic,vec2(.875,y),4.).rgb,smoothstep(.3,.8,x));}
vec3 air(vec3 d){if(home<.5)return night(d)*1.2+vec3(.010,.012,.018);float n=fb(vec2(atan(d.z,d.x)*3.2,d.y*7.));return paint(.22-d.y*.36,.5+.5*d.x)*(.86+.28*n)+vec3(.05,.036,.03)*exp(-max(0.,d.y)*7.);}
/*FACE*/void main(){if(vP.y<low)discard;vec3 N=normalize(vN),V=eye-vP;float dist=length(V);V/=dist;if(dot(N,V)<0.)N=-N;vec2 u=vU;float m=vM,ao=vC.a;vec3 a=vC.rgb,em=vec3(0.);float gl=.1,ro=30.,pud=0.,wetF=0.;vec2 g=vec2(0.);float fw=max(fwidth(vP.x),fwidth(vP.z)),near=clamp(1.3-fw*.5,0.,1.);
 if(m>6.5&&m<7.5){o=vec4((home>.5?air(-V):night(-V))*(low>-1.?1.-skA:1.),1.);return;}vec3 bend=vec3(0.);
 // a stone, or concrete
 if(m<.5){if(phOn>.5){vec3 t=PH(u/96.,${K('stone')});a*=t;g=PB(u/96.,${K('stone')},PL(t),1.4)*near;}a*=.70+.55*fb(u*.05+vP.y*.02);a*=.72+.28*smoothstep(0.,26.,vP.y);gl=.20;ro=22.;}
 // the road: asphalt under rain, its paint, the water lying on it
 else if(m<1.5){vec2 p=vP.xz;float s=1.-.86*rush;vec2 q=vec2(p.x*mix(1.,.05,rush),p.y);float n1=vn(q*.55),n2=vn(q*1.9+7.),n3=fb(vec2(p.x*mix(.014,.004,rush),p.y*.02));a=mix(vec3(.018,.019,.023),vec3(.052,.054,.062),n1*.55+n2*.45*near);a*=.62+.75*n3;
  float gr=smoothstep(.80,.93,n2)*near*s;a+=gr*vec3(.05,.052,.06);
  // (its lines: one down each edge, two broken ones, the bar he should have stopped at)
  float w=0.,yl=0.;float ez=abs(p.y-(${(FAR + 26).toFixed(1)}));yl=max(yl,smoothstep(3.4+fw,2.6-fw*.2,ez));ez=abs(p.y-(${(NEAR - 26).toFixed(1)}));yl=max(yl,smoothstep(3.4+fw,2.6-fw*.2,ez));
  for(int i=0;i<2;i++){float z=i==0?(${(FAR + 250).toFixed(1)}):(${(NEAR - 230).toFixed(1)}),d=smoothstep(4.2+fw,3.2-fw*.2,abs(p.y-z)),f=fract(p.x/190.)*190.;w=max(w,d*smoothstep(0.,4.+fw,f)*smoothstep(86.+fw,82.,f));}
  w=max(w,smoothstep(9.+fw,8.,abs(p.x-512.)));float worn=.45+.55*smoothstep(.25,.62,fb(q*.16+3.));a=mix(a,vec3(.40,.41,.42)*worn,w*.8*worn);a=mix(a,vec3(.42,.31,.06)*worn,yl*.8*worn);
  pud=smoothstep(.50,.63,fb(vec2(p.x*mix(.0085,.0085,rush),p.y*.013)+31.))*wet;a*=1.-.55*pud;gl=mix(.75,2.3,pud);ro=mix(34.,260.,pud);wetF=mix(.42,1.,pud);
  float rp=pud*near;g=(vec2(vn(q*.9+T*1.3),vn(q*.9+9.-T*1.1))-.5)*.10*rp+(vec2(vn(q*1.7),vn(q*1.7+5.))-.5)*.34*(1.-pud)*near*s;N=normalize(vec3(g.x,1.,g.y));g=vec2(0.);}
 // a house's front, from the picture: what is lit in it is its own light
 else if(m<2.5){vec3 t=texture(pic,vec2(u.x,1.-u.y)).rgb;float l=dot(t,vec3(.35,.5,.15));em=t*smoothstep(.16,.52,l)*vC.rgb*1.35;a=t*.55+.012;gl=.35;ro=40.;}
 else if(m<3.5){if(phOn>.5){vec3 t=PH(u/64.,${K('iron')});a*=mix(vec3(1.),t,.7);}gl=.7;ro=30.;}
 else if(m<4.5){em=a;a=vec3(0.);}
 else if(m<5.5){if(phOn>.5){vec3 t=PH(vP.xz/110.,${K('stone')});a*=t*.62;}vec2 f=abs(fract(vP.xz/vec2(74.,50.))-.5);a*=1.-.7*smoothstep(.485,.496,max(f.x,f.y))*near;a*=.6+.6*fb(vP.xz*.02);gl=.8;ro=60.;wetF=.35;pud=.35;}
 else if(m<6.5){a=mix(${`vec3(${C.white.map(v => v.toFixed(3)).join(',')})`},${`vec3(${C.blue.map(v => v.toFixed(3)).join(',')})`},step(.5,fract((u.x+u.y)/17.)));a*=.8;gl=.4;}
 // the Tower, laid over the night by whichever is lighter: what is dark in it is the night's
 else if(m<8.5){vec3 t=texture(pic,vec2(u.x,1.-u.y)).rgb;t*=mix(smoothstep(.11,.24,max(t.r,max(t.g,t.b))),1.,exK);float e=smoothstep(0.,.08,vC.r)*smoothstep(1.,.92,vC.r)*smoothstep(1.,.90,vC.g);o=vec4(max(vec3(0.),t-.035)*.86*e*vC.b*(low>-1.?1.-exK:1.),1.);return;}
 else if(m>11.5&&m<12.5)front(u,vC,N,V,max(fwidth(u.x),fwidth(u.y)),a,em,gl,ro,g,ao,bend);
 // a shutter down over a shop
 else if(m>12.5&&m<13.5){float r=fract(u.y/8.);g.y=cos(r*6.283)*.75*near;a*=.34+.5*fb(u*.03)+.12*step(.5,r)*near;a*=.45+.55*smoothstep(0.,40.,u.y);gl=.5;ro=22.;}
 // the picture, stood up
 else if(m>13.5){vec3 t=texture(pic,vec2(vE.x,1.-vE.y)).rgb*vC.rgb;em=t*.86;a=t*.55+.003;gl=.12;}
 // the page's own picture of it, on its wall and on its road
 else{vec3 t=m>10.5?texture(pic2,vec2(u.x,1.-u.y)).rgb:texture(pic,vec2(u.x,1.-u.y)).rgb;float l=dot(t,vec3(.35,.5,.15));if(m<9.5){o=vec4(mix(paint(u.y,u.x),t*vC.rgb,exK),skA);return;}em=t*.76;a=t*.12+.01;gl=1.2;ro=70.;wetF=.55;pud=.5;N=normalize(vec3((vn(vP.xz*.8)-.5)*.14,1.,(vn(vP.xz*.8+5.)-.5)*.14));}
 if(dot(g,g)>1e-6){vec3 p1=dFdx(vP),p2=dFdy(vP);vec2 d1=dFdx(vU),d2=dFdy(vU);float dt=d1.x*d2.y-d1.y*d2.x;if(abs(dt)>1e-12){vec3 X=normalize(p1*d2.y-p2*d1.y)*sign(dt),Y=normalize(p2*d1.x-p1*d2.x)*sign(dt);N=normalize(N+X*g.x+Y*g.y);}}
 if(dot(bend,bend)>.1)N=bend;
 vec3 c=a*mix(amb,sky,.5+.5*N.y)*ao;float S=smK>0.?sh(vP):0.;
 for(int i=0;i<${NL};i++){float R=Lp[i].w;if(R<=0.)continue;vec3 l=Lp[i].xyz-vP;float d=length(l);if(d>R)continue;l/=d;float k=1.-d/R;k*=k/(1.+d*d*.00003);float n=max(0.,dot(N,l)*.88+.12);if(i==0)k*=1.-smK*S;vec3 h=normalize(l+V);
  // (on the wet of it a lamp's light is drawn out toward the eye)
  float sp;if(wetF>0.){vec3 q=normalize(vec3(h.x,h.y*mix(1.9,1.25,pud),h.z));sp=pow(max(0.,q.y),mix(26.,150.,pud))*gl*wetF;}else sp=pow(max(0.,dot(N,h)),ro)*gl;c+=(a*n*1.6+vec3(sp)*.55)*Lc[i]*k*mix(1.,ao,.6);}
 if(wetF>0.&&mK>.5){float nv=max(0.,dot(N,V)),F=.09+.91*pow(1.-nv,2.7);vec2 q=gl_FragCoord.xy+N.xz*vec2(420.,420.);vec3 r=vec3(0.);float b=mix(9.,1.5,pud);for(int i=0;i<6;i++){float t=float(i)*1.047+h2(gl_FragCoord.xy)*.8;r+=texture(mir,clamp((q+vec2(cos(t),sin(t)*3.)*b*(i%2==0?1.:2.2))*mS,vec2(0.),vec2(1.))).rgb;}r/=6.;c=c*(1.-F*.5*wetF)+r*F*mix(.72,1.25,pud)*(m>9.5?.8:1.);}
 else if(wetF>0.){vec3 R=reflect(-V,N);float F=.05+.95*pow(1.-max(0.,dot(N,V)),3.6);c+=night(R)*F*.6;}
 c+=em;c=mix(fogC,c,exp(-dist*fogK));
 // (the wet air of the city between: what is far off goes into the light over it)
 float q=(1.-exp(-max(0.,dist-620.)*hz));if(q>.004)c=mix(c,air(normalize(vec3(-V.x,max(.015,-V.y*.8),-V.z))),q);
 if(vE.z>.5)c=low>-1.?c*(1.-exK):mix(c,texture(pic,vec2(vE.x,1.-vE.y)).rgb,exK);
 o=vec4(c,1.);}`).replace('/*FACE*/', FACE);
// (a place on the picture, 1536 by 768 of it, as the shader has them)
const U = (x, y) => [x / 1536, y / 768], TW = (TOWER.x1 - TOWER.x0) / 1.2, TH = (TOWER.y1 - TOWER.y0) / 1.2;
export class Block extends Place {
  constructor(ink) { super(ink); const u = this.u; u.pic = { value: this.blank }; u.pic2 = { value: this.blank }; u.picOn = { value: 0 }; u.home = { value: 0 }; this.m.dispose(); for (const k of ['flatK', 'exK', 'skA', 'hz']) u[k] = { value: 0 }; this.m = raw(VB, FS, u, { side: THREE.DoubleSide }); this.mh = raw(VH, FS, u, { side: THREE.DoubleSide }); this.far = new THREE.Group(); this.all = new THREE.Group(); this.back = new THREE.Group(); this.back.visible = false; this.scene.add(this.far, this.all, this.back); this.at0 = 0; this.far1 = []; this.town = new Town(M); this.roadsG = new Mesh3(); this.steps = [() => this.road3(), ...this.houses(), () => this.card(), () => this.street(), () => this.things(), () => this.stood(), () => this.page(), () => this.lights()]; }
  warm() { if (this.at0 >= this.steps.length) return true; this.steps[this.at0++](); return this.at0 >= this.steps.length; }
  // (its picture, and the surfaces as photographs)
  dress() { if (!this.u.picOn.value) { const t = picture('roadblock', 'wall', { flip: true }), t2 = picture('roadblock', 'walllow', { flip: true }); if (!t || !t2) return false; for (const q of this.held || []) q.dispose(); this.held = [t, t2]; this.u.pic.value = t; this.u.pic2.value = t2; this.u.picOn.value = 1; } return this.photo.step(); }
  // (its picture not read, or refused: what the page has in its place is its painter's own drawing, and so has this, without the cars, which are stood in it)
  drawn() { if (this.held || this.u.picOn.value) return; const X = EnvLook.S.roadblock, K = X.cars, was = [K.on, K.paint], one = (y, h) => { const c = document.createElement('canvas'), k = 1536 / 1280; c.width = 1536; c.height = Math.round(h * k); const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, 150 * k, -y * k); g.save(); X.paint(g); g.restore(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }; K.on = K.paint = () => true; try { this.held = [one(-90, 640), one(550, 320)]; } finally { [K.on, K.paint] = was; } this.u.pic.value = this.held[0]; this.u.pic2.value = this.held[1]; }
  road3() { const G = new Mesh3(), x0 = -5200, x1 = 3300; G.quad([[x0, 0, NEAR], [x1, 0, NEAR], [x1, 0, FAR], [x0, 0, FAR]], M.road, [1, 1, 1]); this.road = this.add(G, this.all);
    const H = new Mesh3(); for (const [k, f, s] of [[FAR, FF - 60, 1], [NEAR, NF + 60, -1]]) { H.quad([[x0, KB, k - 7 * s], [x1, KB, k - 7 * s], [x1, KB, f], [x0, KB, f]], M.walk, C.walk); H.quad([[x0, 0, k], [x1, 0, k], [x1, KB, k], [x0, KB, k]], M.stone, C.conc.map(v => v * .8)); H.quad([[x0, KB, k], [x1, KB, k], [x1, KB, k - 7 * s], [x0, KB, k - 7 * s]], M.stone, C.conc); } this.walks = this.add(H, this.all);
    // the night: a wall of it all round
    const N = new Mesh3(), R = 7600, n = 24, rows = [-900, 5200, 14000, 40000].map(y => [...Array(n + 1)].map((_, k) => { const t = k / n * Math.PI * 2; return [[Math.cos(t) * R - 600, y, Math.sin(t) * R], [0, 0, 1]]; })); N.sheet(rows, M.sky, [1, 1, 1]); this.dome = this.add(N); }
  // the houses down both sides, a stretch at a time, with the streets that go off between them; and the city over their roofs
  houses() { const T = this.town, W = [[1030, 1370], [-1960, -1620]], E = [[-1010, -690], [-3300, -2980]], put = f => () => { f(); this.add(T.take(), this.all); }; return [put(() => T.side(1, FF, -5000, -1960, 1, W)), put(() => T.side(1, FF, -1620, 1030, 2, W)), put(() => T.side(1, FF, 1370, 3300, 3, W)), put(() => T.side(-1, NF, -5000, -1010, 4, E)), put(() => T.side(-1, NF, -690, 3300, 5, E)), ...[[1, FF, ...W[0], 61], [1, FF, ...W[1], 62], [-1, NF, ...E[0], 63], [-1, NF, ...E[1], 64]].map(q => put(() => T.street(...q, this.far1, this.roadsG))), put(() => T.skyline(1, FF, 71)), put(() => T.skyline(-1, NF, 72)), () => { this.roads = this.add(this.roadsG, this.all); }]; }
  // the Tower at the end of the avenue, always turned to the lens; how far across and up it each corner is goes with it, for its edges
  card() { const T = new Mesh3(), { x0: a, x1: b, y0: t, y1: f } = TOWER, q = [[-.5, 0], [.5, 0], [.5, 1], [-.5, 1]]; T.quad(q.map(([i, j]) => [i * TW, j * TH, 0]), M.tower, [1, 1, 1], { uv: [U(a, f), U(b, f), U(b, t), U(a, t)] }); q.forEach(([i, j], n) => { T.t[n * 4] = i + .5; T.t[n * 4 + 1] = j; }); const m = raw(VB, FS, this.u, { side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.MaxEquation }); this.tower = new THREE.Mesh(T.geo(), m); this.tower.frustumCulled = false; this.tower.renderOrder = 2; this.scene.add(this.tower); this.towerAt(3700, 40, 6); }
  // the city of the page's picture, in the round
  stood() { const S1 = new Stood(M).make(), g = S1.geo(), q = this.city = new THREE.Mesh(g, this.mh); q.frustumCulled = false; this.back.add(q); const G2 = new Stood(M); G2.ground(); const p = this.plain = new THREE.Mesh(G2.geo(), this.mh); p.frustumCulled = false; this.back.add(p); }
  towerAt(x, z, k) { this.tw = { x, z, k }; }
  street() { const G = new Mesh3(), i0 = C.iron, bar = (a, b, w, c = i0, m = M.iron) => G.bar(a, b, w, m, c);
    // the lamps: a post at the kerb, its arm out over the road, the lamp hung from it; the wires of the trolley between them
    for (const p of POSTS) { const z = p.s < 0 ? FAR - 16 : NEAR + 16, o = p.s < 0 ? 1 : -1; bar([p.x, KB, z], [p.x, 330, z], 7); bar([p.x, 318, z], [p.x, 336, z + 116 * o], 4); bar([p.x, 262, z], [p.x, 330, z + 74 * o], 2.4); G.box([p.x - 12, 322, z + 104 * o - 9], [p.x + 12, 331, z + 104 * o + 9], M.iron, C.dark); G.box([p.x - 9, 319.5, z + 104 * o - 6.5], [p.x + 9, 322, z + 104 * o + 6.5], M.glow, [2.2, 1.6, .9]); G.box([p.x - 8, KB, z - 8], [p.x + 8, KB + 26, z + 8], M.iron, C.dark); }
    for (const z of [FAR + 190, NEAR - 190]) bar([-5000, 366, z], [3200, 366, z], 1.5, C.dark); for (let x = -5000; x < 3200; x += 620) bar([x, 372, FF], [x, 372, NF], 1.4, C.dark);
    // the light tower on its trailer, the lamp on its tripod
    { const { x, y, z } = MAST; G.box([x - 46, 16, z - 24], [x + 46, 52, z + 24], M.iron, rgb('#3a3c30')); for (const e of [-30, 30]) G.pipe([[x + e, 14, z - 28], [x + e, 14, z + 28]], 13, M.stone, C.rubber, 12); bar([x, 52, z], [x, y, z], 7); for (let i = 0; i < 4; i++) { const h = [x - 6, y + (i > 1 ? 24 : 0), z - 26 + (i % 2) * 52]; G.box([h[0] - 7, h[1] - 10, h[2] - 21], [h[0] + 9, h[1] + 11, h[2] + 21], M.iron, C.dark); G.box([h[0] - 9, h[1] - 8, h[2] - 19], [h[0] - 7, h[1] + 9, h[2] + 19], M.glow, [2.6, 2.8, 3.1]); } }
    { const { x, y, z } = TRI; for (const [a, b] of [[-26, 10], [24, 14], [2, -26]]) bar([x + a, 0, z + b], [x, y - 14, z], 3, C.dark); G.box([x - 8, y - 14, z - 17], [x + 10, y + 13, z + 17], M.iron, C.dark); G.box([x - 10, y - 12, z - 15], [x - 8, y + 11, z + 15], M.glow, [2.8, 3.0, 3.3]); }
    this.posts = this.add(G, this.all); }
  // what the police have put across the road
  things() { const G = new Mesh3(), horse = (x, z, w, yaw = 0) => { const c = Math.cos(yaw), s = Math.sin(yaw), P = (a, y, b) => [x + a * c - b * s, y, z + a * s + b * c]; for (const e of [-w / 2 + 8, w / 2 - 8]) for (const o of [-13, 13]) G.bar(P(e, 48, 0), P(e + o * .3, 0, o), 3, M.iron, C.dark); const f = (y0, y1, b, m, col) => { G.quad([P(-w / 2, y0, b), P(w / 2, y0, b), P(w / 2, y1, b), P(-w / 2, y1, b)], m, col, { uv: [[0, 0], [w, 0], [w, y1 - y0], [0, y1 - y0]] }); }; for (const b of [-2.4, 2.4]) { f(43, 57, b, M.stripe, [1, 1, 1]); f(28, 36, b, M.iron, rgb('#15244a')); } G.quad([P(-w / 2, 57, -2.4), P(w / 2, 57, -2.4), P(w / 2, 57, 2.4), P(-w / 2, 57, 2.4)], M.iron, C.white); };
    horse(470, -322, 112, .1); horse(604, -306, 112, -.12); horse(700, 196, 124, -.2); horse(60, 226, 124, .3);
    const cone = (x, z, h = 38) => { G.box([x - h * .36, 0, z - h * .36], [x + h * .36, 2.4, z + h * .36], M.stone, C.rubber); const r = [.27, .21, .185, .125, .10, .045], y = [2.4, h * .32, h * .42, h * .62, h * .72, h]; for (let i = 0; i < 5; i++) G.pipe([[x, y[i], z], [x, y[i + 1], z]], [h * r[i], h * r[i + 1]], M.stone, i % 2 ? C.white : C.cone, 10); };
    for (const [x, z] of [[366, -296], [330, -262], [700, -330], [640, 140], [160, 236], [820, 120]]) cone(x, z);
    // the strip of spikes, across the lane he does not come down
    for (let z = -60; z < 250; z += 9) { G.bar([548 + z * .12, 2.6, z], [556 + z * .12, 2.6, z + 6], 3.4, M.iron, C.dark); G.bar([552 + z * .12, 2, z + 3], [552 + z * .12, 11, z + 3], 1.1, M.iron, rgb('#8c929e')); }
    this.stuff = this.add(G, this.all); }
  // a barrier of the game's, where the game has it: its foot spread, its sides drawn in
  walls(L) { const key = (L || []).map(w => [w.x, w.d0, w.d1, w.h, w.state].join()).join('|'); if (key === this.wk) return; this.wk = key; if (this.conc) { this.scene.remove(this.conc); this.conc.geometry.dispose(); this.conc = null; } if (!L || !L.length) return; const G = new Mesh3(); for (const w of L) { if (w.state === 'broken') continue; const h = w.h || 58, t = w.t || 24, z0 = -w.d1, z1 = -w.d0, X = [[-t * .62, 0], [-t * .62, h * .10], [-t * .34, h * .36], [-t * .22, h], [t * .22, h], [t * .34, h * .36], [t * .62, h * .10], [t * .62, 0]]; for (let i = 0; i < 7; i++) { const [a, b] = X[i], [c, d] = X[i + 1]; G.quad([[w.x + a, b, z1], [w.x + a, b, z0], [w.x + c, d, z0], [w.x + c, d, z1]].reverse(), M.stone, C.conc); } for (const z of [z0, z1]) for (const [i, j, k, l] of [[0, 1, 6, 7], [1, 2, 5, 6], [2, 3, 4, 5]]) G.quad([i, j, k, l].map(n => [w.x + X[n][0], X[n][1], z]), M.stone, C.conc.map(v => v * .9)); } this.conc = this.add(G); }
  // the page's own picture, on its wall (its depth 240) and on its road
  page() { const G = new Mesh3(), F = new Mesh3(), uv = (X, Y) => [(X + 150) / 1280, (Y + 90) / 640], at = (x, h, d) => uv(x + d * PSX, GB - h - d * PSY), x0 = -198, x1 = 1082, top = 380; G.quad([[x0, KB, -240], [x1, KB, -240], [x1, top, -240], [x0, top, -240]], M.wall, [1, 1, 1], { uv: [at(x0, KB, 240), at(x1, KB, 240), at(x1, top, 240), at(x0, top, 240)] }); G.quad([[x0, top, -240], [x1, top, -240], [x1, 2600, -240], [x0, 2600, -240]], M.wall, [.86, .86, .9], { uv: [[.2, .004], [.44, .004], [.44, .002], [.2, .002]] }); for (const [a, b, h] of [[-107, 208, 0], [208, 240, KB]]) { const n = 8; for (let i = 0; i < n; i++) { const d0 = a + (b - a) * i / n, d1 = a + (b - a) * (i + 1) / n, L = d => -146 - d * PSX, R = d => 1126 - d * PSX; F.quad([[L(d0), h, -d0], [R(d0), h, -d0], [R(d1), h, -d1], [L(d1), h, -d1]], M.floor, [1, 1, 1], { uv: [at(L(d0), h, d0), at(R(d0), h, d0), at(R(d1), h, d1), at(L(d1), h, d1)] }); } }
    { const n = 6, a = -500, b = -107, L = d => -146 - d * PSX, Rr = d => 1126 - d * PSX, w = (x, d) => [(x + d * PSX + 150) / 1280, (GB - d * PSY - 550) / 320]; for (let i = 0; i < n; i++) { const d0 = a + (b - a) * i / n, d1 = a + (b - a) * (i + 1) / n; F.quad([[L(d0), 0, -d0], [Rr(d0), 0, -d0], [Rr(d1), 0, -d1], [L(d1), 0, -d1]], M.low, [1, 1, 1], { uv: [w(L(d0), d0), w(Rr(d0), d0), w(Rr(d1), d1), w(L(d1), d1)] }); } }
    { const B = new Mesh3(); B.quad([[-5200, -.6, 700], [3300, -.6, 700], [3300, -.6, -240], [-5200, -.6, -240]], M.road, [1, 1, 1]); this.under = this.add(B, this.back); } this.pwall = this.add(G, this.back); this.pwall.material = raw(VB, FS, this.u, { side: THREE.DoubleSide, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor }); this.pwall.renderOrder = -1; this.dome.renderOrder = -2; this.dome.material = raw(VB.replace(/}$/, 'gl_Position.z=gl_Position.w*.9999;}'), FS, this.u, { side: THREE.DoubleSide, depthTest: false, depthWrite: false }); this.pfloor = this.add(F, this.back); }
  lights() { this.halo([...this.far1, ...POSTS.map(p => [p.x, 316, (p.s < 0 ? FAR - 16 + 104 : NEAR + 16 - 104), 74, [1, .66, .30]]), [MAST.x - 12, MAST.y + 12, MAST.z, 250, [.75, .85, 1]], [TRI.x - 12, TRI.y, TRI.z, 170, [.75, .85, 1]]]); const b = (a, to, wa, wb, c) => [a, to, wa, wb, c]; this.beamM = this.beams([b([MAST.x - 12, MAST.y + 10, MAST.z], [120, 10, -120], 22, 250, [.10, .115, .14]), b([TRI.x - 12, TRI.y, TRI.z], [-220, 26, -190], 16, 170, [.10, .115, .14])]); }
  // which of it is seen: the street (0), or the city of the page's picture (1), flat: how far that has gone down onto its wall
  show(home, flat = 1) { const u = this.u, st = (a, b, x) => { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }; u.home.value = home ? 1 : 0; this.homeOn = !!home; this.flat = home ? flat : 0; u.flatK.value = home ? flat : 0; u.exK.value = home ? st(.94, 1, flat) : 0; u.skA.value = home ? st(.20, .60, flat) : 0; u.hz.value = home ? .00009 * (1 - flat) : .00034; this.all.visible = !home; this.back.visible = !!home; this.dome.visible = !home || flat < 1; if (this.halos) this.halos.visible = !home; if (this.beamM) this.beamM.visible = !home; }
  // the lamps that burn there: those of the avenue nearest x, the two floods, and what the scene adds (more, first)
  light(x, more = [], k = 1) { const L = more.slice(); if (this.homeOn) { L.push([796, 250, -200, 900, FLOOD.map(v => v * .6 * k)], [150, 190, -160, 520, SODIUM.map(v => v * .5 * k)]); const q = 1 - this.flat; if (q > .01) L.push([-300, 230, -1060, 1500, SODIUM.map(v => v * 1.5 * q)], [900, 230, -1040, 1500, SODIUM.map(v => v * 1.5 * q)], [2300, 420, -900, 2200, FLOOD.map(v => v * 1.2 * q)]); return L; } L.push([MAST.x - 14, MAST.y + 8, MAST.z, 1500, FLOOD.map(v => v * 1.15 * k)], [TRI.x - 14, TRI.y, TRI.z, 760, FLOOD.map(v => v * .8 * k)]); const P = POSTS.slice().sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x)).slice(0, 5); for (const p of P) L.push([p.x, 312, p.s < 0 ? FAR + 88 : NEAR - 88, 720, SODIUM.map(v => v * k)]); return L; }
  // the Tower's card at home: from as far off as it would be to its place on the wall, turned to the lens (yaw) till then
  stand(yaw) { const q = this.tower, f = this.flat, k = TOWER.k ** (1 - f), [x, y] = flatAt((TOWER.x0 + TOWER.x1) / 2, TOWER.y1), A = LENS0; q.position.set(A[0] + (x - A[0]) * k, A[1] + (y - A[1]) * k, A[2] - 338 * k); q.rotation.y = -yaw * (1 - f); q.scale.set(k, k, k); q.updateMatrixWorld(true); }
  // and in the street
  face(cam) { const { x, z, k } = this.tw, q = this.tower; q.position.set(x, 0, z); q.rotation.y = Math.atan2(cam.position.x - x, cam.position.z - z); q.scale.set(k, k, k); q.updateMatrixWorld(true); }
  depth(r, cam) { const h = this.back.visible, t = this.tower.visible, d = this.dome.visible; this.tower.visible = this.dome.visible = false; if (h) this.back.visible = false; try { super.depth(r, cam); } finally { this.tower.visible = t; this.dome.visible = d; this.back.visible = h; } }
  free() { super.free(); for (const t of this.held || []) t.dispose(); } }
void V3; void cl;
