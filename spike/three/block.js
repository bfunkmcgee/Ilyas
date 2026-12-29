// The Checkpoint's end of the avenue, solid, for the jump that is filmed there (ram.js). Its houses, the Tower and its road are cut from the place's own
// picture (envx/art_roadblock.js), so it is the street of the fight; but the picture has the far side small and near, as the page sees everything, and a lens
// down on the road does not: here the far side is set back and grown to its height, and there is a near side, which the page looks in from. For the last shot
// (home) all that is put away and the picture is laid back on its own wall and road, where the page has them. The world is the game's: x its x, y up from the
// road (GB), z toward us (minus its depth). Nothing here writes to the game.
import * as THREE from 'three';
import { Place, Mesh3, VS, NL, rgb } from './place.js';
import { HEAD, raw } from './set.js';
import { GLSL, SOLID, layer, picture } from './photo.js';
import { cl } from './shape.js';
/* global S, GB, PSX, PSY */
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), rnd = i => { const h = Math.sin(i * 127.1 + 3.7) * 43758.5453; return h - Math.floor(h); };
export const FAR = -420, NEAR = 300, FF = -520, NF = 410, KB = 12, BIG = 4;      // the kerbs, the fronts either side, the kerb's height, how much the houses are grown
const M = { stone: 0, road: 1, front: 2, iron: 3, glow: 4, walk: 5, stripe: 6, sky: 7, tower: 8, wall: 9, floor: 10, low: 11 };
const C = { conc: rgb('#8d8f94'), dark: rgb('#14151b'), iron: rgb('#2b2e38'), walk: rgb('#5a5c62'), blue: rgb('#1b3f8f'), white: rgb('#dfe3ea'), cone: rgb('#e0561e'), rubber: rgb('#121216'), house: rgb('#0e0f15') };
export const SODIUM = [1.9, 1.24, .60], FLOOD = [2.1, 2.3, 2.7];
// the lamps along the avenue, by turns on either side; the light tower and the lamp on its tripod
export const POSTS = [...Array(14)].map((_, i) => ({ x: 214 - 380 * i + (i ? 0 : 0), s: i % 2 ? 1 : -1 })), MAST = { x: 980, y: 350, z: -372 }, TRI = { x: 470, y: 128, z: -352 };
const K = n => layer(SOLID, n);
const FS = HEAD + GLSL + `in vec3 vP,vN;in vec4 vC;in vec2 vU;flat in float vM;out vec4 o;uniform vec4 Lp[${NL}];uniform vec3 Lc[${NL}];uniform vec3 eye,amb,sky,fogC;uniform float fogK,T,smK,wet,rush,picOn;uniform sampler2D pic,pic2,sm,mir;uniform vec2 mS;uniform float mK,low,home;uniform mat4 smM;
float sh(vec3 p){vec4 s=smM*vec4(p,1.);vec2 q=s.xy*.5+.5;if(min(q.x,q.y)<.01||max(q.x,q.y)>.99)return 0.;float a=0.;for(int i=0;i<8;i++){float t=float(i)*.785;a+=texture(sm,q+vec2(cos(t),sin(t))*(i%2==0?.003:.008)).r;}return a/8.;}
// the night over it: near black, the city's light along its foot, slow cloud
vec3 night(vec3 d){float y=max(0.,d.y),a=atan(d.z,d.x);vec3 c=mix(vec3(.060,.066,.088),vec3(.010,.013,.022),smoothstep(0.,.42,y));c+=vec3(.15,.085,.05)*exp(-y*9.)*.65;float n=fb(vec2(a*3.2+T*.004,y*7.));c*=.72+.62*n;return c;}
void main(){if(vP.y<low)discard;vec3 N=normalize(vN),V=eye-vP;float dist=length(V);V/=dist;if(dot(N,V)<0.)N=-N;vec2 u=vU;float m=vM,ao=vC.a;vec3 a=vC.rgb,em=vec3(0.);float gl=.1,ro=30.,pud=0.,wetF=0.;vec2 g=vec2(0.);float fw=max(fwidth(vP.x),fwidth(vP.z)),near=clamp(1.3-fw*.5,0.,1.);
 if(m>6.5&&m<7.5){o=vec4(night(-V),1.);return;}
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
 else if(m<8.5){vec3 t=texture(pic,vec2(u.x,1.-u.y)).rgb;float e=smoothstep(0.,.08,vC.r)*smoothstep(1.,.92,vC.r)*smoothstep(1.,.90,vC.g);o=vec4(max(vec3(0.),t-.035)*.86*e*vC.b,1.);return;}
 // the page's own picture of it, on its wall and on its road
 else{vec3 t=m>10.5?texture(pic2,vec2(u.x,1.-u.y)).rgb:texture(pic,vec2(u.x,1.-u.y)).rgb;float l=dot(t,vec3(.35,.5,.15));if(m<9.5){o=vec4(t*vC.rgb,1.);return;}em=t*.76;a=t*.12+.01;gl=1.2;ro=70.;wetF=.55;pud=.5;N=normalize(vec3((vn(vP.xz*.8)-.5)*.14,1.,(vn(vP.xz*.8+5.)-.5)*.14));}
 if(dot(g,g)>1e-6){vec3 p1=dFdx(vP),p2=dFdy(vP);vec2 d1=dFdx(vU),d2=dFdy(vU);float dt=d1.x*d2.y-d1.y*d2.x;if(abs(dt)>1e-12){vec3 X=normalize(p1*d2.y-p2*d1.y)*sign(dt),Y=normalize(p2*d1.x-p1*d2.x)*sign(dt);N=normalize(N+X*g.x+Y*g.y);}}
 vec3 c=a*mix(amb,sky,.5+.5*N.y)*ao;float S=smK>0.?sh(vP):0.;
 for(int i=0;i<${NL};i++){float R=Lp[i].w;if(R<=0.)continue;vec3 l=Lp[i].xyz-vP;float d=length(l);if(d>R)continue;l/=d;float k=1.-d/R;k*=k/(1.+d*d*.00003);float n=max(0.,dot(N,l)*.88+.12);if(i==0)k*=1.-smK*S;vec3 h=normalize(l+V);
  // (on the wet of it a lamp's light is drawn out toward the eye)
  float sp;if(wetF>0.){vec3 q=normalize(vec3(h.x,h.y*mix(1.9,1.25,pud),h.z));sp=pow(max(0.,q.y),mix(26.,150.,pud))*gl*wetF;}else sp=pow(max(0.,dot(N,h)),ro)*gl;c+=(a*n*1.6+vec3(sp)*.55)*Lc[i]*k*mix(1.,ao,.6);}
 if(wetF>0.&&mK>.5){float nv=max(0.,dot(N,V)),F=.09+.91*pow(1.-nv,2.7);vec2 q=gl_FragCoord.xy+N.xz*vec2(420.,420.);vec3 r=vec3(0.);float b=mix(9.,1.5,pud);for(int i=0;i<6;i++){float t=float(i)*1.047+h2(gl_FragCoord.xy)*.8;r+=texture(mir,clamp((q+vec2(cos(t),sin(t)*3.)*b*(i%2==0?1.:2.2))*mS,vec2(0.),vec2(1.))).rgb;}r/=6.;c=c*(1.-F*.5*wetF)+r*F*mix(.72,1.25,pud)*(m>9.5?.8:1.);}
 else if(wetF>0.){vec3 R=reflect(-V,N);float F=.05+.95*pow(1.-max(0.,dot(N,V)),3.6);c+=night(R)*F*.6;}
 c+=em;c=mix(fogC,c,exp(-dist*fogK));o=vec4(c,1.);}`;
// ---------- cut from the picture ----------
// the picture is 1536 by 768 in these numbers; the page has it from (-150, -90), 1280 by 640
const PW = 1536, PH0 = 768, U = (x, y) => [x / PW, y / PH0], FOOT = 440;
// each house: left and right in it, its top; a smaller storey on its roof
const HOUSE = [{ x0: 2, x1: 118, y: 223 }, { x0: 184, x1: 357, y: 290, cap: [192, 326, 264] }, { x0: 361, x1: 470, y: 197 }, { x0: 580, x1: 668, y: 311 }, { x0: 1131, x1: 1330, y: 252 }, { x0: 1335, x1: 1535, y: 289, cap: [1370, 1512, 264] }];
const px = x => x / 1.2 - 150 - 240 * .2, ph = y => 470 - 180 - (y / 1.2 - 90);
export class Block extends Place {
  constructor(ink) { super(ink); const u = this.u; u.pic = { value: this.blank }; u.pic2 = { value: this.blank }; u.picOn = { value: 0 }; u.home = { value: 0 }; this.m.dispose(); this.m = raw(VS, FS, u, { side: THREE.DoubleSide }); this.far = new THREE.Group(); this.all = new THREE.Group(); this.back = new THREE.Group(); this.back.visible = false; this.scene.add(this.far, this.all, this.back); this.at0 = 0; this.steps = [() => this.road3(), () => this.houses(), () => this.street(), () => this.things(), () => this.page(), () => this.lights()]; }
  warm() { if (this.at0 >= this.steps.length) return true; this.steps[this.at0++](); return this.at0 >= this.steps.length; }
  // (its picture, and the surfaces as photographs)
  dress() { if (!this.u.picOn.value) { const t = picture('roadblock', 'wall', { flip: true }), t2 = picture('roadblock', 'walllow', { flip: true }); if (!t || !t2) return false; this.held = [t, t2]; this.u.pic.value = t; this.u.pic2.value = t2; this.u.picOn.value = 1; } return this.photo.step(); }
  road3() { const G = new Mesh3(), x0 = -5200, x1 = 3300; G.quad([[x0, 0, NEAR], [x1, 0, NEAR], [x1, 0, FAR], [x0, 0, FAR]], M.road, [1, 1, 1]); this.road = this.add(G, this.all);
    const H = new Mesh3(); for (const [k, f, s] of [[FAR, FF - 60, 1], [NEAR, NF + 60, -1]]) { H.quad([[x0, KB, k - 7 * s], [x1, KB, k - 7 * s], [x1, KB, f], [x0, KB, f]], M.walk, C.walk); H.quad([[x0, 0, k], [x1, 0, k], [x1, KB, k], [x0, KB, k]], M.stone, C.conc.map(v => v * .8)); H.quad([[x0, KB, k], [x1, KB, k], [x1, KB, k - 7 * s], [x0, KB, k - 7 * s]], M.stone, C.conc); } this.walks = this.add(H, this.all);
    // the night: a wall of it all round
    const N = new Mesh3(), R = 7600, n = 24, rows = [-900, 5200].map(y => [...Array(n + 1)].map((_, k) => { const t = k / n * Math.PI * 2; return [[Math.cos(t) * R - 600, y, Math.sin(t) * R], [0, 0, 1]]; })); N.sheet(rows, M.sky, [1, 1, 1]); this.dome = this.add(N); }
  // a run of houses down one side, the picture's six over again in another order; each a box of its own height
  houses() { const G = new Mesh3(), put = (h, x, s, f, d, k, flip) => { const w = (h.x1 - h.x0) / 1.2 * k, H = (ph(h.y) - KB) * k + KB, uv = (a, b, t) => { const q = [[a, FOOT], [b, FOOT], [b, t], [a, t]]; return (flip ? [q[1], q[0], q[3], q[2]] : q).map(p => U(...p)); }, z = f, zb = f - d * s; const wall = (x0, x1, y0, y1, z0, a, b, t, foot) => { const q = uv(a, b, t); if (foot != null) for (const i of [0, 1]) q[i][1] = foot / PH0; G.quad(s > 0 ? [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]] : [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], M.front, [1, 1, 1], { uv: q }); };
      wall(x, x + w, 0, H, z, h.x0, h.x1, h.y); for (const e of [x, x + w]) G.quad([[e, 0, z], [e, 0, zb], [e, H, zb], [e, H, z]], M.stone, C.house); G.quad([[x, H, z], [x + w, H, z], [x + w, H, zb], [x, H, zb]], M.stone, C.house);
      if (h.cap) { const [a, b, t] = h.cap, i = (a - h.x0) / (h.x1 - h.x0), j = (b - h.x0) / (h.x1 - h.x0), H2 = (ph(t) - KB) * k + KB, zi = z - 26 * s; wall(x + w * i, x + w * j, H, H2, zi, a, b, t, h.y - 1); for (const e of [x + w * i, x + w * j]) G.quad([[e, H, zi], [e, H, zb], [e, H2, zb], [e, H2, zi]], M.stone, C.house); } return w; };
    const run = (s, f, x, end, seed) => { let i = 0; while (x < end) { const h = HOUSE[(seed + i * 5 + (i * i) % 3) % HOUSE.length], k = BIG * (.92 + .3 * rnd(seed * 7 + i)); x += put(h, x, s, f, 700, k, rnd(seed + i * 3) > .5) + (rnd(i * 5 + seed) > .72 ? 150 : 6); i++; } }; run(1, FF, -5000, 3200, 1); run(-1, NF, -5000, 3200, 4); this.fronts = this.add(G, this.all);
    // the Tower at the end of the avenue, always turned to the lens; how far across and up it each corner is goes with it, for its edges
    const T = new Mesh3(), a = 575, b = 1160, t = 62, w = (b - a) / 1.2, H = (FOOT - t) / 1.2, q = [[-.5, 0], [.5, 0], [.5, 1], [-.5, 1]]; T.quad(q.map(([i, j]) => [i * w, j * H, 0]), M.tower, [1, 1, 1], { uv: [U(a, FOOT), U(b, FOOT), U(b, t), U(a, t)] }); q.forEach(([i, j], n) => { T.t[n * 4] = i + .5; T.t[n * 4 + 1] = j; }); const m = raw(VS, FS, this.u, { side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.MaxEquation }); this.tower = new THREE.Mesh(T.geo(), m); this.tower.frustumCulled = false; this.tower.renderOrder = 2; this.all.add(this.tower); this.towerAt(3700, 40, 6); }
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
    { const B = new Mesh3(); B.quad([[-5200, -.6, 700], [3300, -.6, 700], [3300, -.6, -240], [-5200, -.6, -240]], M.road, [1, 1, 1]); this.under = this.add(B, this.back); } this.pwall = this.add(G, this.back); this.pfloor = this.add(F, this.back); }
  lights() { this.halo([...POSTS.map(p => [p.x, 316, (p.s < 0 ? FAR - 16 + 104 : NEAR + 16 - 104), 74, [1, .66, .30]]), [MAST.x - 12, MAST.y + 12, MAST.z, 250, [.75, .85, 1]], [TRI.x - 12, TRI.y, TRI.z, 170, [.75, .85, 1]]]); const b = (a, to, wa, wb, c) => [a, to, wa, wb, c]; this.beamM = this.beams([b([MAST.x - 12, MAST.y + 10, MAST.z], [120, 10, -120], 22, 250, [.10, .115, .14]), b([TRI.x - 12, TRI.y, TRI.z], [-220, 26, -190], 16, 170, [.10, .115, .14])]); }
  // which of it is seen: the street (0), or the page's picture of it (1)
  show(home) { this.u.home.value = home ? 1 : 0; this.all.visible = !home; this.back.visible = !!home; this.dome.visible = !home; if (this.halos) this.halos.visible = !home; if (this.beamM) this.beamM.visible = !home; this.homeOn = !!home; }
  // the lamps that burn there: those of the avenue nearest x, the two floods, and what the scene adds (more, first)
  light(x, more = [], k = 1) { const L = more.slice(); if (this.homeOn) { L.push([796, 250, -200, 900, FLOOD.map(v => v * .6 * k)], [150, 190, -160, 520, SODIUM.map(v => v * .5 * k)]); return L; } L.push([MAST.x - 14, MAST.y + 8, MAST.z, 1500, FLOOD.map(v => v * 1.15 * k)], [TRI.x - 14, TRI.y, TRI.z, 760, FLOOD.map(v => v * .8 * k)]); const P = POSTS.slice().sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x)).slice(0, 5); for (const p of P) L.push([p.x, 312, p.s < 0 ? FAR + 88 : NEAR - 88, 720, SODIUM.map(v => v * k)]); return L; }
  // the Tower's card turned to the lens
  face(cam) { const { x, z, k } = this.tw, q = this.tower; q.position.set(x, 0, z); q.rotation.y = Math.atan2(cam.position.x - x, cam.position.z - z); q.scale.set(k, k, k); q.updateMatrixWorld(true); }
  depth(r, cam) { const h = this.back.visible, t = this.tower.visible, d = this.dome.visible; this.tower.visible = this.dome.visible = false; if (h) this.back.visible = false; try { super.depth(r, cam); } finally { this.tower.visible = t; this.dome.visible = d; this.back.visible = h; } }
  free() { super.free(); for (const t of this.held || []) t.dispose(); } }
void V3; void cl;
