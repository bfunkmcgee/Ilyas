// The Lantern's front, solid (asked for on 31 December 2026, for the talk before the fight: "if we are going to be that close to the restaurant front then it should be made in
// 3d for the cut scene"). Its shape is lanternshape.js; the light on it from its own lamps was worked out once and is kept a point at a time (lantern_lit.js,
// docs/art/street/front_light.py), so that a picture of it costs one look at that and what shines. The houses on either side, the bistro's upper floors and the
// roofs stay the page's own pictures, stood where they were. It goes into lamplight.js's street, in the place of the flat front. Nothing here writes to the game.
import * as THREE from 'three';
import { HEAD, raw } from './set.js';
import { GLSL, HALL, Photo, layer, uniforms, picture } from './photo.js';
import { all, GLOWS } from './lanternshape.js';
import { LIT, POINTS, TOP } from './lantern_lit.js';
/* global EnvLook, EnvSigns, PSX, PSY, GB */
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), K = n => layer(HALL, n), NS = 9;
const VS = `precision highp float;in vec3 position,normal,tint,mu,lit;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;out vec3 vP,vN,vC,vE,vL;out vec2 vU;flat out float vM;
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vL=position;vN=normal;vC=tint;vE=lit;vU=mu.xy;vM=mu.z;gl_Position=projectionMatrix*viewMatrix*w;}`;
const f3 = v => `vec3(${v.map(x => (+x).toFixed(3)).join(',')})`;
const LAMPS = GLOWS.slice(0, NS);
const FS = HEAD + GLSL + `in vec3 vP,vN,vC,vE,vL;in vec2 vU;flat in float vM;out vec4 o;uniform vec3 eye,fogC;uniform float fogK,T,low,gain;uniform sampler2D slateT;uniform float slateOn;
const vec3 Q[${NS}]=vec3[${NS}](${LAMPS.map(g => f3(g.slice(0, 3))).join(',')});const vec4 QC[${NS}]=vec4[${NS}](${LAMPS.map(g => `vec4(${f3(g[4])},${g[3].toFixed(2)})`).join(',')});uniform vec3 org;
// what a polished thing sees out there: the dark houses over the road with a few lit windows, the night over them, the wet street with the lamps in it
vec3 env(vec3 d,float r){vec3 c=mix(vec3(.020,.026,.030),vec3(.030,.052,.060),smoothstep(.05,.8,d.y));float b=smoothstep(.30,.02,abs(d.y-.05));c+=vec3(.10,.062,.030)*b*(.35+.65*smoothstep(.45,.75,vn(vec2(d.x*9.,d.y*13.+4.))));c=mix(c,vec3(.17,.105,.050),smoothstep(-.04,-.55,d.y));return c*(1.+.6*r);}
vec3 film(vec3 c){c=max(vec3(0.),c);float l=max(c.r,max(c.g,c.b))+1e-5;vec3 a=c*((1.+l*.05)/(1.+l*.85)),b=c*(1.+c*.05)/(1.+c*.85);return pow(mix(b,a,.62),vec3(1./2.2));}
void main(){if(vP.y<low)discard;float m=vM;vec3 V=eye-vP;float dist=length(V);V/=dist;vec3 N=normalize(vN);if(dot(N,V)<0.)N=-N;vec2 u=vU;float fw=max(fwidth(u.x),fwidth(u.y)),near=clamp(1.3-fw*.9,0.,1.);
 vec3 E=vE*vE*${TOP.toFixed(1)}*gain,a=vC,em=vec3(0.);float gl=.25,ro=36.,metal=0.;vec2 g=vec2(0.);
 float dirt=fb(vL.xy*.021+vL.z*.03),fine=vn(u*1.7);
 if(m<.5){ // dark paint over wood
  vec3 t=PH(vL.xy*vec2(.021,.013)+vL.zz*.02,${K('walnut')});a*=mix(vec3(1.),vec3(PL(t)),.42)*(.80+.40*dirt);gl=.42;ro=52.;}
 else if(m<1.5){ // walnut, polished
  vec2 q=abs(vN.y)>.7?vL.xz:vec2(vL.x+vL.z,vL.y);q=q.x*vec2(0.)+q;vec3 t=PH(q*vec2(.030,.016),${K('walnut')});float h=PL(t);a*=mix(vec3(1.),mix(vec3(h),t,.35),.78)*(.78+.44*dirt);gl=.55;ro=64.;g=PB(q*vec2(.030,.016),${K('walnut')},h,.35)*near;}
 else if(m<2.5){ // gilt: leaf laid over carving, thin on what is touched and dark in what is not
  vec3 t=PH(vL.xy*.045+vL.z*.03,${K('brass')});float w=.72+.56*fb(vL.xy*.19+vL.z*.13);a*=mix(1.,PL(t),.5)*w;metal=1.;gl=1.;ro=38.;vec2 q=vL.xy*.9+vL.z*.7;g=(vec2(vn(q),vn(q+17.))-.5)*.34*near;}
 else if(m<3.5){vec3 t=PH(vL.xy*.0125+vec2(.13,.37),${K('nero')});float h=PL(t);a=mix(a*.7,vec3(.52,.46,.36),smoothstep(1.5,3.2,h)*.55);a*=.85+.3*dirt;gl=1.1;ro=150.;}
 else if(m<4.5){ // red damask: a tone on tone of leaves in rows
  vec2 q=vL.xy/vec2(17.,23.);q.x+=mod(floor(q.y),2.)*.5;vec2 f=fract(q)-.5;f.x=abs(f.x);float r=length(f*vec2(1.5,1.)),n=atan(f.x,f.y);float p=smoothstep(.03,-.03,r-.30-.10*cos(n*5.))-smoothstep(.03,-.03,r-.16-.06*cos(n*3.+1.))*.8+smoothstep(.02,-.02,abs(f.x-.42+.07*cos(f.y*12.))-.018);a*=mix(1.,1.75,clamp(p,0.,1.)*.62);gl=.05+.12*p;ro=12.;}
 else if(m<5.5){float r=pow(1.-max(0.,dot(N,V)),2.5);a*=(.75+.35*PL(PH(vL.xy*.02,${K('velvet')})))*(1.+1.6*r);gl=.03;ro=8.;}
 else if(m<6.5){ // the light itself: hottest at its middle
  float c=pow(max(0.,dot(N,V)),1.4);float fl=max(u.x,u.y)<1.002&&min(u.x,u.y)>-.002?exp(-pow((u.x-.5)*3.0,2.)-pow((u.y-.36)*2.7,2.)):c;em=a*a*mix(.55,4.2,mix(c,fl,.8))*(.94+.06*sin(T*3.1+vL.x));a=vec3(0.);gl=0.;}
 else if(m<7.5){a*=.70+.5*fine*dirt*2.;gl=.5;ro=60.;}
 else if(m<8.5){a*=.8+.4*dirt;gl=.75;ro=34.;}
 else if(m<9.5){gl=.12;}
 else if(m>10.5&&m<11.5){vec2 q=vL.xy/vec2(7.4,2.7);float r0=floor(q.y);q.x+=mod(r0,2.)*.5;vec2 k=floor(q),f=fract(q);float r=h2(k+3.),e=min(min(f.x,1.-f.x)*7.4,min(f.y,1.-f.y)*2.7);a*=mix(vec3(.55,.46,.42),vec3(1.25,1.05,.92),r)*(.72+.5*dirt)*(.85+.3*fine);a=mix(a,vec3(.20,.18,.16),smoothstep(.34,.12,e)*near*.8);a*=1.-.35*smoothstep(.45,.75,fb(vL.xy*vec2(.07,.012)));gl=.10;ro=14.;}
 else if(m>12.5&&m<13.5){float d=length(vec2(u.x*1.3,(u.y-.30)*2.6)),fold=.62+.38*sin(u.x*19.+2.*sin(u.y*3.+vL.x)),op=smoothstep(.12,.34,abs(u.x));em=a*a*(mix(.16,.46*fold,op)+1.5*exp(-d*d*7.))*(.55+.55*(1.-u.y));a=vec3(0.);gl=0.;}
 else if(m<10.5){float r=max(0.,dot(N,V));a*=.75+.5*r;gl=.22;ro=30.;E+=vec3(.05,.07,.07);}
 else if(m>14.5&&m<15.5){vec3 t=PH(vec2(atan(vL.x,vL.z)*.4,vL.y*.02),${K('walnut')});a*=PL(t);gl=.3;}
 else if(m>15.5){if(slateOn>.5){vec4 t=texture(slateT,u);a=t.rgb*.9;}else a=vec3(.05);gl=.15;}
 E+=vec3(.060,.052,.050)*smoothstep(226.,246.,vL.y);
 if(dot(g,g)>1e-7){vec3 p1=dFdx(vL),p2=dFdy(vL),X=normalize(abs(N.y)>.7?vec3(1.,0.,0.):vec3(N.z,0.,-N.x)),Y=cross(N,X);N=normalize(N+X*g.x+Y*g.y);}
 // rain on it, low down and on what faces up
 float wet=smoothstep(60.,0.,vL.y)*.5+smoothstep(.4,.9,N.y);a*=1.-.30*wet*(1.-metal);gl*=1.+.8*wet;
 vec3 A=pow(max(a,vec3(0.)),vec3(2.2)),R=reflect(-V,N),c;float lum=dot(E,vec3(.35,.5,.15)),open=clamp(lum*3.2,.10,1.),fr=pow(1.-max(0.,dot(N,V)),5.);
 if(metal>.5){vec3 F=vec3(1.,.60,.18)*(.25+1.4*A.r);float sh1=smoothstep(-.35,.75,dot(N,normalize(vec3(.15,.35,.9))));c=A*E*vec3(1.30,.88,.50)*mix(.14,1.2,sh1)+F*env(R,.4)*vec3(1.1,.9,.75)*(.3+.7*open)*1.5+F*E*pow(max(0.,R.z*.5+.5),6.)*.45+F*vec3(.075,.045,.020)*pow(max(0.,dot(N,normalize(vec3(.2,.5,.8)))),3.)*(.3+.7*open);}else c=A*E+(vec3(.045+.5*fr)*gl)*env(R,0.)*(.3+.7*open);
 vec3 h=vec3(0.);for(int i=0;i<${NS};i++){vec3 l=Q[i]-vL;float d=length(l);l/=d;float k=QC[i].w*900./(d*d+260.),s=max(0.,dot(N,normalize(l+V)));h+=QC[i].rgb*k*(pow(s,ro)*(ro*.03+.3))*max(0.,min(1.,dot(N,l)*4.));}
 c+=h*(metal>.5?vec3(1.,.64,.24)*.95:vec3(.085))*gl*open;c+=em;
 c=film(c*2.0);c=mix(fogC,c,exp(-dist*fogK));o=vec4(c,1.);}`;
// the glass: nothing but what lies on it
const GS = HEAD + `in vec3 vP,vN,vC,vE,vL;in vec2 vU;flat in float vM;out vec4 o;uniform vec3 eye;uniform float low,T;void main(){if(vP.y<low)discard;vec3 V=normalize(eye-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;vec2 k=floor(vU/vec2(21.9,24.));N=normalize(N+.035*vec3(h2(k)-.5,h2(k+4.)-.5,0.)+.012*vec3(vn(vL.xy*.21)-.5,vn(vL.xy*.21+9.)-.5,0.));float f=.045+.80*pow(1.-max(0.,dot(N,V)),4.);vec3 R=reflect(-V,N);float b=smoothstep(.34,.02,abs(R.y-.06));vec3 c=mix(vec3(.10,.13,.14),vec3(.13,.20,.21),smoothstep(0.,.7,R.y))+vec3(.55,.34,.16)*b*smoothstep(.55,.8,vn(R.xy*vec2(11.,15.)));c=mix(c,vec3(.34,.22,.12),smoothstep(-.05,-.5,R.y));float s=fb(vL.xy*vec2(.05,.012)+3.);o=vec4(c*f*1.3+vec3(.018,.016,.014)*s,f*.55);}`;
// the letters on the board, cut out of brass: a stack of thin sheets of them
const LS = HEAD + `in vec3 vP,vN,vC,vE,vL;in vec2 vU;flat in float vM;out vec4 o;uniform sampler2D wordT;uniform vec3 eye;uniform float low;vec3 film(vec3 c){c=c*(1.+c*.12)/(1.+c*.62);return pow(c,vec3(1./2.2));}void main(){if(vP.y<low)discard;vec4 t=texture(wordT,vU);float fw=fwidth(vU.x)*1024.,al=mix(clamp((t.r-.5)/max(fwidth(t.r),.04)+.5,0.,1.),min(1.,t.r*1.5),smoothstep(1.2,2.6,fw));if(al<.02||vM<.9&&(al<.5||fw>3.))discard;vec2 e=vec2(1.5/1024.,1.5/160.);vec2 g=vec2(texture(wordT,vU-vec2(e.x,0.)).r-texture(wordT,vU+vec2(e.x,0.)).r,texture(wordT,vU-vec2(0.,e.y)).r-texture(wordT,vU+vec2(0.,e.y)).r);vec3 N=normalize(vec3(g*1.6,1.)),V=normalize(eye-vP),R=reflect(-V,N);float top=vM;vec3 c=vec3(1.,.62,.20)*(.10+.42*top+.55*smoothstep(-.1,.5,-R.y)*top+.5*max(0.,g.y)*top);o=vec4(film(c*1.7)*al,al);}`;
const px = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); px.needsUpdate = true;
function words() { const c = document.createElement('canvas'); c.width = 1024; c.height = 160; const g = c.getContext('2d'), k = 1024 / 110; g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 160); if (typeof EnvSigns !== 'undefined') { const s = EnvSigns.set('LANTERN BISTRO', 7.8, { hand: 'lamp', space: .075, x: .80 }); g.scale(k, k); g.fillStyle = '#fff'; g.translate((110 - s.w) / 2, 160 / k / 2 + 3.9); g.fill(s.p); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }
export class Lantern {
  // pl: the street (lamplight.js); DOOR, KB, WALL: where the front's own measures begin in it
  constructor(pl, DOOR, KB, WALL) { this.pl = pl; const pu = this.pu = uniforms(); this.u = { ...pu, eye: pl.u.eye, fogC: pl.u.fogC, fogK: pl.u.fogK, T: pl.u.T, low: pl.u.low, gain: { value: 1 }, slateT: { value: px }, slateOn: { value: 0 }, org: { value: V3(DOOR, KB, WALL) }, wordT: { value: px } };
    // (what is told in the front's own measures, the eye among it, is told so)
    this.eyeL = V3(); this.org = V3(DOOR, KB, WALL); this.m = raw(VS, FS.replace('vec3 V=eye-vP;', 'vec3 V=eye-vP;'), this.u, { side: THREE.DoubleSide }); this.gm = raw(VS, GS, this.u, { side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }); this.lm = raw(VS, LS, this.u, { side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
    this.photo = new Photo(pu, HALL, 'hall'); this.root = new THREE.Group(); this.root.position.copy(this.org); this.root.updateMatrix(); this.steps = [() => { this.B = all(); }, () => this.build(), () => this.rest()]; this.n = 0; }
  warm() { if (this.n < this.steps.length) { this.steps[this.n++](); return false; } return true; }
  mesh(B, m, lit) { const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.BufferAttribute(new Float32Array(a), n), N = B.p.length / 3, mu = new Float32Array(N * 3); for (let i = 0; i < N; i++) { mu[i * 3] = B.u[i * 2]; mu[i * 3 + 1] = B.u[i * 2 + 1]; mu[i * 3 + 2] = B.m[i]; } g.setAttribute('position', f(B.p, 3)); g.setAttribute('normal', f(B.n, 3)); g.setAttribute('tint', f(B.c, 3)); g.setAttribute('mu', new THREE.BufferAttribute(mu, 3)); g.setAttribute('lit', new THREE.BufferAttribute(lit || new Uint8Array(N * 3).fill(120), 3, true)); g.setIndex(B.i); const q = new THREE.Mesh(g, m); q.frustumCulled = false; this.root.add(q); return q; }
  build() { const B = this.B, s = atob(LIT), L = new Uint8Array(B.size * 3); if (POINTS !== B.size) console.error('the Lantern\'s light was worked out for another shape: docs/art/street/front_light.py'); for (let i = 0; i < L.length; i++) L[i] = s.charCodeAt(i) || 0; this.front = this.mesh(B, this.m, L); this.B = null; }
  rest() { const Q = [], G = { p: [], n: [], c: [], u: [], m: [], i: [] }, pane = (u0, h0, u1, h1, w) => { const b = G.p.length / 3; for (const [x, y] of [[u0, h0], [u1, h0], [u1, h1], [u0, h1]]) { G.p.push(x, y, w); G.n.push(0, 0, 1); G.c.push(1, 1, 1); G.u.push(x + 300, y); G.m.push(0); } G.i.push(b, b + 1, b + 2, b, b + 2, b + 3); }, half = (u, h, r, w) => { const b = G.p.length / 3; for (let i = 0; i <= 25; i++) { const a = Math.PI * (i - 1) / 24, x = i ? u + Math.cos(a) * r : u, y = i ? h + Math.sin(a) * r : h; G.p.push(x, y, w); G.n.push(0, 0, 1); G.c.push(1, 1, 1); G.u.push(x + 300, y); G.m.push(0); if (i > 1) G.i.push(b, b + i - 1, b + i); } }; void Q;
    for (const u of [-118, 118]) { pane(u - 43.7, 43, u + 43.7, 138, -28.4); half(u, 141.5, 43.7, -28); } half(0, 132.6, 31.8, -37.4); for (const u of [-16.5, 16.5]) { pane(u - 10.6, 43, u + 10.6, 103, -37.6); half(u, 103, 10.6, -37.8); } this.glass = this.mesh(G, this.gm); this.glass.renderOrder = 2;
    const W = { p: [], n: [], c: [], u: [], m: [], i: [] }, H = 110 * 160 / 1024 / 2; for (let k = 0; k < 5; k++) { const b = W.p.length / 3; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { W.p.push(x * 55, 211 + y * H, -11.4 + k * .42); W.n.push(0, 0, 1); W.c.push(1, 1, 1); W.u.push((x + 1) / 2, (y + 1) / 2); W.m.push(k === 4 ? 1 : .18 + .1 * k); } W.i.push(b, b + 1, b + 2, b, b + 2, b + 3); } this.u.wordT.value = this.word = words(); this.name = this.mesh(W, this.lm); this.name.renderOrder = 3; }
  dress() { if (!this.u.slateOn.value) { const t = picture('street', 'sheet', { flip: true }); if (t) { const [sx, sy, sw, sh] = EnvLook.ART.street.at.menu; t.repeat.set(1, 1); this.slate = t; this.u.slateT.value = t; this.u.slateOn.value = 1; const g = this.front.geometry, m = g.getAttribute('mu'), W1 = 1115, H1 = 680; for (let i = 0; i < m.count; i++) if (m.getZ(i) === 16) { const x = m.getX(i), y = m.getY(i); m.setXY(i, (sx + 13 + x * (sw - 27)) / W1, 1 - (sy + sh - 21 - y * (sh - 27)) / H1); } m.needsUpdate = true; } } return this.photo.step(); }
  free() { this.photo.free(); this.root.traverse(m => { if (m.geometry) m.geometry.dispose(); }); this.m.dispose(); this.gm.dispose(); this.lm.dispose(); if (this.word) this.word.dispose(); if (this.slate) this.slate.dispose(); }
}
