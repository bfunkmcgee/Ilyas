// Lamplight Street, solid, for what is filmed there after the fight with Qadir (carry.js): the far pavement before the Lantern, the road of wet setts with its
// rails, and the near pavement across from it. The houses are the page's own pictures of them (envx/art_street.js) stood up at the back of the far pavement,
// with the lamps, the bay trees and the slate each stood where the page has it; the ground is made here, wet, and gives all of it back. The world is the
// game's: x its x, y up from the road (GB), z toward us (minus its depth). Nothing here writes to the game.
import * as THREE from 'three';
import { MAXW, MAXH } from './ink.js';
import { Place, Mesh3, VS, NL, rgb } from './place.js';
import { HEAD, raw } from './set.js';
import { GLSL, SOLID, layer, picture } from './photo.js';
/* global PSX, PSY, GB, EnvLook */
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
// KB: how high the pavements are; WALL: the houses' fronts; FAR, NEAR: the two kerbs; BACK: the houses behind us; DOOR: the middle of the Lantern's door
export const KB = 22, WALL = -212, FAR = -123, NEAR = 384, BACK = 860, DOOR = 236;
export const ground = z => z < FAR || z > NEAR ? KB : 0;
const M = { stone: 0, setts: 1, slabs: 2, wall: 3, sky: 4, card: 5, glow: 6, iron: 7, dome: 8, blown: 9, back: 10 }, K = n => layer(SOLID, n);
const FS = HEAD + GLSL + `in vec3 vP,vN;in vec4 vC;in vec2 vU;flat in float vM;out vec4 o;uniform vec4 Lp[${NL}];uniform vec3 Lc[${NL}];uniform vec3 eye,amb,sky,fogC,blood;uniform float fogK,T,smK,wet,low,mK,blow,boom,bloodK;uniform sampler2D wallT,hiT,blownT,sheetT,sm,mir;uniform vec2 mS;uniform mat4 smM;
float sh(vec3 p){vec4 s=smM*vec4(p,1.);vec2 q=s.xy*.5+.5;if(min(q.x,q.y)<.01||max(q.x,q.y)>.99)return 0.;float a=0.;for(int i=0;i<10;i++){float t=float(i)*.6283;a+=texture(sm,q+vec2(cos(t),sin(t))*(i%2==0?.0035:.0085)).r;}return a/10.;}
// what the grenade throws on a front: brightest round the door
vec3 fire(vec3 p){float d=length((p-vec3(${DOOR}.,70.,${WALL}.+30.))*vec3(1.,1.15,1.));return vec3(1.,.52,.20)*boom*(1.6/(1.+d*d*.00007));}
void main(){if(vP.y<low)discard;float m=vM;vec2 u=vU;
 if(m>7.5&&m<8.5){vec3 d=normalize(vP-eye);float y=max(0.,d.y);vec3 c=mix(vec3(.050,.082,.086),vec3(.020,.032,.046),smoothstep(0.,.5,y));c*=.75+.5*fb(vec2(atan(d.z,d.x)*3.,y*6.));o=vec4(c,1.);return;}
 if(m>2.5&&m<3.5||m>9.5){vec3 t=texture(wallT,vec2(u.x,1.-u.y)).rgb*vC.rgb;t+=(t*1.1+.018)*fire(vP)*(m>9.5?.6:1.);float d=length(eye-vP);o=vec4(mix(fogC,t,exp(-d*fogK)),1.);return;}
 if(m>8.5&&m<9.5){if(blow<.01)discard;vec3 t=texture(blownT,vec2(u.x,1.-u.y)).rgb;t+=(t*1.2+.02)*fire(vP);float d=length(eye-vP);o=vec4(mix(fogC,t,exp(-d*fogK)),blow);return;}
 if(m>3.5&&m<4.5){vec3 f=textureLod(hiT,vec2(.5,.95),9.).rgb*.92,t=vC.a>1.5?f*(1.-.35*smoothstep(0.,1.,u.y)):mix(f,texture(hiT,vec2(u.x,1.-u.y)).rgb,smoothstep(0.,.42,u.y));o=vec4(t*vC.rgb,1.);return;}
 if(m>4.5&&m<5.5){if(vC.a<.5&&blow>.5||vC.a>1.5&&blow<.5)discard;vec4 t=texture(sheetT,vec2(u.x,1.-u.y));if(t.a<.42)discard;vec3 c=t.rgb/max(t.a,.5)*vC.rgb;c+=(c+.02)*fire(vP);o=vec4(c,1.);return;}
 if(m>5.5&&m<6.5){o=vec4(vC.rgb,1.);return;}
 vec3 N=normalize(vN),V=eye-vP;float dist=length(V);V/=dist;if(dot(N,V)<0.)N=-N;vec3 a=vC.rgb;float gl=.2,ro=26.,pud=0.,wf=0.,fw=max(fwidth(vP.x),fwidth(vP.z)),near=clamp(1.35-fw*.42,0.,1.);
 if(m<.5){vec3 t=phOn>.5?PH(u/110.,${K('stone')}):vec3(1.);a*=t*(.72+.5*fb(u*.05));float j=abs(fract(u.x/62.)-.5);a*=1.-.7*smoothstep(.488,.497,j)*near;gl=.5;ro=50.;wf=.35;pud=.25;}
 else if(m>6.5){gl=.7;ro=30.;}
 // the setts: rows of small granite blocks across the street, each a little round, and the two rails let into them
 else if(m<1.5){vec2 p=vP.xz,c=vec2(17.,9.4);float r0=floor(p.y/c.y);p.x+=mod(r0,2.)*c.x*.5+(h1(r0*3.3)-.5)*5.;vec2 k=vec2(floor(p.x/c.x),r0),f=(fract(p/c)-.5)*c,e=c*.5-abs(f);float r=h2(k+7.),r2=h2(k.yx*1.3+3.),ed=min(e.x,e.y)+.5*(vn(p*.9)-.5);
  float top=smoothstep(.15,1.9,ed);a=mix(vec3(.046,.041,.040),vec3(.098,.086,.080),r)*(.72+.56*vn(p*.8));if(phOn>.5)a*=mix(vec3(1.),PH(p/150.+r*3.,${K('stone')}),.7);a*=.62+.75*fb(vP.xz*.013);a*=mix(1.,.22+.78*top,near);
  vec2 g=sign(f)*(1.-smoothstep(vec2(0.),vec2(3.4,2.8),e))*.55+f/c*.16+(vec2(r,r2)-.5)*.13+(vec2(vn(p*1.7),vn(p*1.7+5.))-.5)*.12;
  pud=smoothstep(.52,.66,fb(vP.xz*vec2(.0085,.012)+17.))*wet;float fill=pud*.92;g*=(1.-fill)*near;g+=(vec2(vn(vP.xz*.5+T*1.1),vn(vP.xz*.5+9.-T*.9))-.5)*.05*pud;
  gl=mix(1.0,2.2,pud)*mix(.35,1.,top);ro=mix(46.,240.,pud);wf=mix(.86*mix(.40,1.,top),1.,pud);
  for(int i=0;i<2;i++){float z=i==0?70.:196.,w=abs(vP.z-z);float s=smoothstep(3.0+fw,3.0-fw,w),gr=smoothstep(1.3+fw,1.3-fw,abs(w-4.4));if(s>0.){a=mix(a,vec3(.15,.15,.155),s);g*=1.-s;gl=mix(gl,3.,s);ro=mix(ro,90.,s);}a*=1.-.8*gr;wf*=1.-.7*gr;}
  N=normalize(vec3(g.x,1.,g.y));}
 // the pavements: big slabs, wetter toward the kerb
 else{vec2 p=vP.xz;float r0=floor((p.y+vC.a*31.)/46.);p.x+=h1(r0*5.1)*80.;float w=74.+22.*h1(r0*2.7);vec2 k=vec2(floor(p.x/w),r0),f=vec2(fract(p.x/w)*w,fract((p.y+vC.a*31.)/46.)*46.),e=min(f,vec2(w,46.)-f);float r=h2(k+11.),ed=min(e.x,e.y);
  a*=.78+.40*r;float h=1.;vec2 g=vec2(0.);if(phOn>.5){vec2 q=vP.xz/286.+r*2.;vec3 t=PH(q,${K('deck')});h=PL(t);a*=t;g=PB(q,${K('deck')},h,1.1)*near;}a*=.66+.62*fb(vP.xz*.017+4.);a*=mix(1.,.30,smoothstep(1.7,.35,ed)*near);
  pud=smoothstep(.50,.64,fb(vP.xz*.016+9.))*wet;g*=1.-.9*pud;g+=(vec2(vn(vP.xz*.4+T*.9),vn(vP.xz*.4+7.-T*.8))-.5)*.05*pud+(vec2(r,h1(r*9.))-.5)*.02;gl=mix(.7,2.0,pud);ro=mix(50.,240.,pud);wf=mix(.68,1.,pud);
  // (what he leaves on the flags where he fell)
  if(bloodK>.01){vec2 q=vP.xz-blood.xz;float d=length(q*vec2(.62,1.25))+9.*(fb(vP.xz*.09)-.5)+4.*(vn(vP.xz*.33)-.5),b=smoothstep(blood.y,blood.y-3.,d)*bloodK;a=mix(a,vec3(.085,.006,.008),b);gl=mix(gl,2.4,b);ro=mix(ro,160.,b);wf*=1.-.35*b;g*=1.-.8*b;}
  N=normalize(vec3(g.x,1.,g.y));}
 vec3 c=a*mix(amb,sky,.5+.5*N.y);float S=smK>0.?sh(vP):0.;
 for(int i=0;i<${NL};i++){float R=Lp[i].w;if(R<=0.)continue;vec3 l=Lp[i].xyz-vP;float d=length(l);if(d>R)continue;l/=d;float k=1.-d/R;k*=k/(1.+d*d*.00004);float n=max(0.,dot(N,l)*.9+.1);if(i==0)k*=1.-smK*S;vec3 h=normalize(l+V);
  float sp;if(wf>0.){vec3 q=normalize(vec3(h.x,h.y*mix(1.8,1.2,pud),h.z));sp=pow(max(0.,dot(normalize(vec3(N.x*.6,N.y,N.z*.6)),q)),ro)*gl*wf;}else sp=pow(max(0.,dot(N,h)),ro)*gl;c+=(a*n*1.25+vec3(sp)*.20)*Lc[i]*k;}
 c+=(a*1.5+.02*wf)*fire(vP)*.55*step(m,2.5);
 // (the street over it, in the wet of it: drawn from under, run out toward the eye where it is only damp)
 if(wf>0.&&mK>.5){float nv=max(0.,dot(N,V)),F=.16+.84*pow(1.-nv,2.2);vec2 q=gl_FragCoord.xy+N.xz*vec2(90.,-150.);vec3 r=vec3(0.);float b=mix(7.,1.6,pud);for(int i=0;i<6;i++){float t=float(i)*1.047+h2(gl_FragCoord.xy)*.8;r+=texture(mir,clamp((q+vec2(cos(t)*.8,sin(t)*4.4)*b*(i%2==0?1.:2.2))*mS,vec2(0.),vec2(1.))).rgb;}r/=6.;c=c*(1.-F*.5*wf)+r*F*wf*mix(1.75,1.45,pud);}
 c=mix(fogC,c,exp(-dist*fogK));o=vec4(c,1.);}`;
export class Lamplight extends Place {
  constructor(ink) { super(ink); const u = this.u; for (const k of ['wallT', 'hiT', 'blownT', 'sheetT']) u[k] = { value: this.blank }; Object.assign(u, { blow: { value: 0 }, boom: { value: 0 }, blood: { value: V3(0, 20, 0) }, bloodK: { value: 0 } }); this.m.dispose(); this.m = raw(VS, FS, u, { side: THREE.DoubleSide });
    this.over = raw(VS, FS, u, { side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor }); this.steps = [() => this.floor(), () => this.fronts(), () => this.cards(), () => this.post()]; this.n = 0; this.own = true; }
  warm() { if (this.n < this.steps.length) this.steps[this.n++](); return this.n >= this.steps.length; }
  dress() { if (!this.held) { const L = ['wall', 'hi', 'blown', 'sheet'].map(k => picture('street', k, { flip: true })); if (L.some(t => !t)) { for (const t of L) if (t) t.dispose(); return false; } this.held = L; L[3].premultiplyAlpha = false; ['wallT', 'hiT', 'blownT', 'sheetT'].forEach((k, i) => { this.u[k].value = L[i]; }); } return this.photo.step(); }
  floor() { const G = new Mesh3(), x0 = -2600, x1 = 3200, st = rgb('#6c645e'), fl = rgb('#4b4340'); G.quad([[x0, 0, NEAR], [x1, 0, NEAR], [x1, 0, FAR], [x0, 0, FAR]], M.setts, [1, 1, 1]); G.quad([[x0, KB, FAR - 9], [x1, KB, FAR - 9], [x1, KB, WALL], [x0, KB, WALL]], M.slabs, fl, { ao: [0, 0, 0, 0] }); G.quad([[x0, KB, BACK], [x1, KB, BACK], [x1, KB, NEAR + 9], [x0, KB, NEAR + 9]], M.slabs, fl, { ao: [1, 1, 1, 1] }); this.wetG = this.add(G);
    const H = new Mesh3(); for (const [k, s] of [[FAR, -1], [NEAR, 1]]) { H.quad([[x0, 0, k], [x1, 0, k], [x1, KB - 2, k + s], [x0, KB - 2, k + s]], M.stone, st.map(v => v * .8)); H.quad([[x0, KB - 2, k + s], [x1, KB - 2, k + s], [x1, KB, k + 9 * s], [x0, KB, k + 9 * s]], M.stone, st); }
    // (the two steps up to the Lantern's door, the game's own: BISTRO_STEPS)
    H.box([180, KB, WALL], [292, KB + 4.5, -197], M.stone, st, { skip: 'bu' }); H.box([185, KB + 4.5, WALL], [287, KB + 9, -204.5], M.stone, st, { skip: 'bu' }); this.kerbs = this.add(H);
    const D = new Mesh3(), R = 5200, n = 20, rows = [-600, 900, 3600, 9000].map(y => [...Array(n + 1)].map((_, k) => { const t = k / n * Math.PI * 2; return [[Math.cos(t) * R + 300, y, Math.sin(t) * R], [0, 0, 1]]; })); D.sheet(rows, M.dome, [1, 1, 1]); this.dome = this.add(D); }
  // the houses: a place of the picture (px across, py down, as the page draws it) is x = px - depth * PSX, and so high over the road
  fronts() { const A = EnvLook.ART.street.box, G = new Mesh3(), at = (px, py) => [px + WALL * PSX, GB - py + WALL * PSY, WALL], sheet = (b, m, tint = [1, 1, 1], u0 = 0, u1 = 1, dx = 0) => { const [x, y, w, h] = b, w1 = w * (u1 - u0), L = at(x + dx, y + h), T = at(x + dx + w1, y); G.quad([[L[0], L[1], WALL], [T[0], L[1], WALL], [T[0], T[1], WALL], [L[0], T[1], WALL]], m, tint, { uv: [[u0, 1], [u1, 1], [u1, 0], [u0, 0]] }); };
    const W = A.wall, w = W[2], part = w * .336; sheet(W, M.wall); sheet(A.hi, M.sky); { // (past its ends the sky goes on as its own ends turned back and forth, so that it has no seam)
      const b = A.hi, q = b[2] * .16, L = at(b[0], b[1] + b[3]), T1 = at(b[0] + b[2], b[1]); for (let i = 0; i < 9; i++) { const a = i % 2 ? .16 : 0, e = i % 2 ? 0 : .16, x = L[0] - q * i, X = T1[0] + q * i; G.quad([[x - q, L[1], WALL], [x, L[1], WALL], [x, T1[1], WALL], [x - q, T1[1], WALL]], M.sky, [1, 1, 1], { uv: [[e, 1], [a, 1], [a, 0], [e, 0]] }); G.quad([[X, L[1], WALL], [X + q, L[1], WALL], [X + q, T1[1], WALL], [X, T1[1], WALL]], M.sky, [1, 1, 1], { uv: [[1 - a, 1], [1 - e, 1], [1 - e, 0], [1 - a, 0]] }); } } for (let i = 1; i < 6; i++) { sheet(W, M.wall, [.8, .8, .8], .664, 1, -part * i); sheet(W, M.wall, [.8, .8, .8], .664, 1, w + part * (i - 1)); }
    { const h = A.hi, t = at(h[0], h[1]), r = at(h[0] + h[2], h[1]); for (let i = -1; i < 2; i++) { const d = i * (r[0] - t[0]), a = i ? 1 : 0, b = i ? 0 : 1; G.quad([[t[0] + d, t[1], WALL], [r[0] + d, t[1], WALL], [r[0] + d, t[1] + 1500, WALL], [t[0] + d, t[1] + 1500, WALL]], M.sky, [.95, .95, .95], { ao: [2, 2, 2, 2], uv: [[a, 0], [b, 0], [b, 1], [a, 1]] }); } }
    // (and the houses behind us: the same terrace, its lamps low)
    for (let i = -4; i < 6; i++) { const x = i * part - 200; G.quad([[x + part, KB, BACK], [x, KB, BACK], [x, KB + 379, BACK], [x + part, KB + 379, BACK]], M.back, [.52, .50, .50], { uv: [[.664, 1], [1, 1], [1, 0], [.664, 0]] }); }
    this.wallM = this.add(G); const B = new Mesh3(), b = A.blown, L = at(b[0], b[1] + b[3]), T = at(b[0] + b[2], b[1]); B.quad([[L[0], L[1], WALL + .6], [T[0], L[1], WALL + .6], [T[0], T[1], WALL + .6], [L[0], T[1], WALL + .6]], M.blown, [1, 1, 1], { uv: [[0, 1], [1, 1], [1, 0], [0, 0]] }); this.blownM = this.add(B); this.blownM.material = this.over; this.blownM.renderOrder = 1; }
  // what stands on the far pavement, each on its own card (when: 0 only before the grenade, 1 always, 2 only after)
  cards() { const G = new Mesh3(), A = EnvLook.ART.street.at, W = 1115, H = 680, put = (n, x, d, when = 1, c = [1, 1, 1]) => { const [sx, sy, sw, sh, dx, dy, dw, dh] = A[n], z = -d; G.quad([[x + dx, KB - dy - dh, z], [x + dx + dw, KB - dy - dh, z], [x + dx + dw, KB - dy, z], [x + dx, KB - dy, z]], M.card, c, { ao: [when, when, when, when], uv: [[sx / W, (sy + sh) / H], [(sx + sw) / W, (sy + sh) / H], [(sx + sw) / W, sy / H], [sx / W, sy / H]] }); };
    for (const x of [60, 290, 520, 750, 980]) put('lamp', x, 199); put('bayl', 172, 206, 0); put('bayr', 302, 206, 0); put('menu', 107.6, 202, 0); put('baydown', 168, 204, 2); put('baychar', 302, 206, 2); put('menudown', 111, 202, 2); this.stand = this.add(G); this.halo([60, 290, 520, 750, 980].map(x => [x + 22, KB + 198, -196, 62, [1, .72, .40]])); }
  // a lamp of the same make on the near pavement, by the kerb
  post() { const G = new Mesh3(), i0 = rgb('#1b1a1d'), g0 = rgb('#7a5a2a'), x = POST[0], z = POST[2], p = (a, b, r, c = i0) => G.pipe([a, b], r, M.iron, c, 12); p([x, KB, z], [x, KB + 12, z], [9, 7]); p([x, KB + 12, z], [x, KB + 44, z], [5.6, 4.4]); p([x, KB + 44, z], [x, KB + 49, z], [6.2, 6.2], g0); p([x, KB + 49, z], [x, KB + 178, z], [3.4, 2.6]); p([x, KB + 178, z], [x, KB + 182, z], [5.4, 5.4], g0); for (const a of [.6, 2.17, 3.74, 5.31]) G.bar([x + Math.cos(a) * 6, KB + 182, z + Math.sin(a) * 6], [x + Math.cos(a) * 10, KB + 212, z + Math.sin(a) * 10], 1.3, M.iron, i0); p([x, KB + 185, z], [x, KB + 209, z], [5, 8.4], [1.7, 1.18, .58]); this.lampG = null; p([x, KB + 212, z], [x, KB + 226, z], [12, 2]); this.postM = this.add(G); }
  // drawn from under the ground at a height h (place.js, mirror: there it is the floor at 0)
  mirrorAt(h, cam, w, hh, under, hide) { const r = this.ink.r, u = this.u; if (!this.mrt) { this.mw = Math.ceil(MAXW * .4); this.mh = Math.ceil(MAXH * .4); this.mrt = new THREE.WebGLRenderTarget(this.mw, this.mh, { depthBuffer: true, colorSpace: THREE.NoColorSpace }); this.mcam = new THREE.PerspectiveCamera(); this.mcam.matrixAutoUpdate = this.mcam.matrixWorldAutoUpdate = false; } const mw = Math.max(8, Math.round(w * .4)), mh = Math.max(8, Math.round(hh * .4)), c = this.mcam, F = new THREE.Matrix4().makeTranslation(0, 2 * h, 0).multiply(new THREE.Matrix4().makeScale(1, -1, 1));
    c.projectionMatrix.copy(cam.projectionMatrix); c.projectionMatrixInverse.copy(cam.projectionMatrixInverse); c.matrixWorldInverse.copy(cam.matrixWorldInverse).multiply(F); c.matrixWorld.copy(c.matrixWorldInverse).invert(); u.mS.value.set(mw / w / this.mw, mh / hh / this.mh); u.eye.value.set(cam.position.x, 2 * h - cam.position.y, cam.position.z); u.mK.value = 0; u.low.value = h + .3; u.mir.value = this.blank; this.mrt.viewport.set(0, 0, mw, mh); const seen = hide.map(q => q.visible); for (const q of hide) q.visible = false; r.setRenderTarget(this.mrt); r.setClearColor(0, 0); r.clear();
    try { r.render(this.scene, c); for (const s of under) r.render(s, c); } finally { hide.forEach((q, i) => { q.visible = seen[i]; }); u.low.value = -1e6; r.setRenderTarget(null); } u.mir.value = this.mrt.texture; u.mK.value = 1; }
  // (through: someone is going in at the door, so the front does not stand before him)
  depth(r, cam) { const L = [this.dome, this.blownM, this.stand].concat(this.through ? [this.wallM] : []), was = L.map(q => q.visible); for (const q of L) q.visible = false; try { super.depth(r, cam); } finally { L.forEach((q, i) => { q.visible = was[i]; }); } }
  free() { super.free(); for (const t of this.held || []) t.dispose(); } }
export const POST = [122, 0, 416];
