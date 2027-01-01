// The roof of Hallowell Tower, filmed in the round: the man in white in the door of the family's machine, his line, the one round of the old pistol, and
// where it goes: into Ilyas's breast, where it burns, and he goes back from it a step at a time and over the edge, into the fall (film.js), which picks him
// up from the place this leaves him in. sk_story.js says which shot is up (UFILM.view) and when each comes (ROOF_T); how the two of them hold themselves is
// here (hold.js). The place stands in the fall's own set and in its terms: y = 0 is the roof, z = 0 its edge, out over the street is +z; x runs along it.
// (the page's plane x is z + EDGE, its depth x + DEP0.) Nothing here writes to the game.
import * as THREE from 'three';
import { inkOf } from './figs.js';
import { MAXW, MAXH } from './ink.js';
import { cl, lerp, ease, madd, mix, nrm, sub, add, len, cross } from './shape.js';
import { Place, Mesh3, MT, NL, rgb } from './place.js';
import { HEAD, VW, NIGHT, raw } from './set.js';
import { GLSL, SOLID, layer, picture } from './photo.js';
import { theSet, seen } from './film.js';
import { crownOn } from './tower.js';
import { heli, LAMPS } from './heli.js';
import { hold } from './hold.js';
import { Weight } from './weight.js';
import { lit0 } from './reel.js';
import { Cuts } from './cuts.js';
import * as FX from './smoke.js';
import { gusts } from './life.js';
/* global S, hero, reduceMotion, acc, DT, GoreLook, ROOF_T */
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), rnd = i => { const h = Math.sin(i * 127.1 + 3.7) * 43758.5453; return h - Math.floor(h); }, v3 = q => [q.x, q.y, q.z], TAU = Math.PI * 2;
export const film = { shot: null, n: 0, ms: 0, fine: 1, auto: true, slow: 0, was: 0, cam: null, at: null };
const EDGE = 868, DEP0 = 112, W = (x, h, d) => [d - DEP0, h, x - EDGE];      // a place of the page's, here
// keyed ways: [when, value], eased from each to the next
const way = (Q, t) => { let i = 0; while (i < Q.length - 2 && t > Q[i + 1][0]) i++; const a = Q[i], b = Q[i + 1] || a, u = ease((t - a[0]) / (b[0] - a[0] || 1)); return Array.isArray(a[1]) ? mix(a[1], b[1], u) : lerp(a[1], b[1], u); };
// ---------- the place ----------
// the roof's deck, as the page's painter has it: black granite in running bond with a line of brass at every third course, the pad's ring and its H, the
// gilt lip and the lamps let into it; it is wet, so it gives back what light there is
const DECK = HEAD + GLSL + NIGHT + `in vec3 vP;out vec4 o;uniform sampler2D mir;uniform vec2 mS;uniform float mK;uniform vec3 eye,fogC,amb;uniform float T,fogK,smK;uniform sampler2D sm;uniform mat4 smM;uniform vec4 Lp[${NL}];uniform vec3 Lc[${NL}];
float sh(vec3 p){vec4 s=smM*vec4(p,1.);vec2 q=s.xy*.5+.5;if(min(q.x,q.y)<.01||max(q.x,q.y)>.99)return 0.;float a=0.;for(int i=0;i<10;i++){float t=float(i)*.6283;a+=texture(sm,q+vec2(cos(t),sin(t))*(i%2==0?.0035:.0085)).r;}return a/10.;}
void main(){vec2 p=vec2(vP.z+${EDGE.toFixed(1)},vP.x+${DEP0.toFixed(1)});vec3 V=eye-vP;float dist=length(V);V/=dist;float fw=max(fwidth(p.x),fwidth(p.y)),near=clamp(1.3-fw*.4,0.,1.);
 float r0=floor(p.y/26.),off=h1(r0*3.7)*52.;vec2 k=vec2(floor((p.x+off)/52.),r0),f=vec2(fract((p.x+off)/52.)*52.,fract(p.y/26.)*26.);float r=h2(k+3.),e=min(min(f.x,52.-f.x),min(f.y,26.-f.y));
 vec3 a=mix(vec3(.050,.050,.066),vec3(.100,.100,.130),r);a*=.78+.44*vn(p*.9)*near+.10*fb(p*.05);a*=mix(1.,.30,smoothstep(1.0,.3,e)*near);float gl=.5;
 // (as a photograph: slate, wet, its own joints)
 float h0=1.;vec2 gb=vec2(0.);if(phOn>.5){vec2 u=p/286.;vec3 t=PH(u,${layer(SOLID, 'deck')});h0=PL(t);a=vec3(.074,.082,.092)*t*(.65+.7*fb(p*.018+7.));gb=PB(u,${layer(SOLID, 'deck')},h0,1.1)*near;}
 float br=phOn>.5?0.:step(.5,mod(r0,3.)<.5?1.:0.)*smoothstep(1.3+fw,.5,f.y);a=mix(a,vec3(.42,.30,.13),br*.8);
 vec2 q=p-vec2(420.,104.);float d=length(q);float disc=smoothstep(112.+fw,112.-fw,d);a=mix(a,a*.55+vec3(.008),disc);float g=smoothstep(2.2+fw,2.2-fw,abs(d-104.))+smoothstep(1.+fw,1.-fw,abs(d-96.));
 vec2 h=abs(q);float H=max(step(abs(h.x-17.),5.5)*step(h.y,34.),step(h.y,5.)*step(h.x,17.));g=max(g,H);a=mix(a,vec3(.58,.42,.18),clamp(g,0.,1.)*.86);
 float lip=smoothstep(5.+fw,5.-fw,abs(p.x-857.));a=mix(a,vec3(.60,.44,.19),lip);
 float w=fb(p*.021+4.),pud=smoothstep(.50,.64,w);vec2 n2=(vec2(vn(p*.21+T*.6),vn(p*.21+9.-T*.5))-.5)*.10*pud+(vec2(vn(p*1.7),vn(p*1.7+5.))-.5)*.10*(1.-pud)*near;vec3 N=normalize(vec3(n2.y+gb.y*(1.-pud)*.7,1.,n2.x+gb.x*(1.-pud)*.7));
 vec3 c=a*amb;float S=smK>0.?sh(vP):0.;vec3 R=reflect(-V,N);float fr=.05+.95*pow(1.-max(0.,dot(N,V)),4.);
 // (the night in it, and what stands on the roof: drawn from under it, run out toward the eye where the stone is only damp)
 if(skyOn>.5){vec3 rf=nightAt(normalize(vec3(R.x,max(R.y,.01),R.z)));if(mK>.5){vec2 q=gl_FragCoord.xy+N.zx*vec2(420.,420.);vec4 m=vec4(0.);float b=mix(8.,1.4,pud);for(int i=0;i<6;i++){float t=float(i)*1.047+h2(gl_FragCoord.xy)*.8;vec4 s=texture(mir,clamp((q+vec2(cos(t),sin(t)*2.8)*b*(i%2==0?1.:2.2))*mS,vec2(0.),vec2(1.)));m+=vec4(s.rgb,step(.1,s.a));}m/=6.;rf=rf*(1.-m.a)+m.rgb;}float F=.07+.93*pow(1.-max(0.,dot(N,V)),3.2);c=c*(1.-F*.5)+rf*F*mix(.60,1.15,pud);}
 else c+=mix(vec3(.20,.14,.17),vec3(.05,.055,.11),smoothstep(0.,.35,R.y))*fr*mix(.30,.9,pud);
 for(int i=0;i<${NL};i++){float Rr=Lp[i].w;if(Rr<=0.)continue;vec3 l=Lp[i].xyz-vP;float D=length(l);if(D>Rr)continue;l/=D;float at=1.-D/Rr;at*=at/(1.+D*D*.00009);float n=max(0.,dot(N,l));if(i==0)at*=1.-smK*S;
  // (the light of it drawn out toward the eye along the wet stone)
  vec3 hv=normalize(l+V);float sp=pow(max(0.,dot(N,hv)),mix(60.,420.,pud))*mix(.9,3.4,pud);c+=Lc[i]*at*(a*n*1.5+vec3(sp)*(.25+fr*2.));}
 for(int i=-1;i<2;i++){float cx=(floor(p.y/46.)+float(i)+.5)*46.;vec2 l=vec2(p.x-857.,p.y-cx);float D=dot(l,l);c+=vec3(.55,.78,1.)*(exp(-D/6.)*1.5+exp(-D/260.)*.16);}
 c=mix(fogC,c,exp(-dist*fogK));o=vec4(c,1.);}`;
const SWELLF = HEAD + `in vec3 vP;out vec4 o;uniform sampler2D m;uniform float real;uniform vec3 fog;void main(){vec4 t=texture(m,vec2((vP.x+3220.)/6800.,(vP.y+1300.)/4370.));if(t.a<.02)discard;if(real>.5){float up=clamp((vP.y+300.)/2600.,0.,1.);o=vec4(mix(vec3(.080,.095,.100),t.rgb*1.05,mix(.55,.92,up)),t.a);return;}o=vec4(mix(fog,min(t.rgb*1.35,vec3(.62,.50,.34)+.25*t.rgb),.88),t.a);}`;
const X0 = -900, X1 = 124, Z0 = -1500;
export class Roof {
  constructor(ink) { this.ink = ink; const P = this.P = new Place(ink); this.g = new THREE.Group(); this.g.visible = false; this.left = [() => this.build(), () => this.crown(), () => heli(), () => this.prime()]; }
  warm() { if (!this.left.length) return true; const S0 = theSet(); if (!S0.warm()) return false; const f = this.left.shift(); f(); return !this.left.length; }
  // (the photographs: the night, the slate, and the towers beyond as the opening has them)
  dress() { if (this.dressed) return true; const A = EnvLook.ART; if (!this.town && A && A.night && this.swell) { const t = picture('night', 'swell', { flip: true }); if (!t) return false; this.town = t; this.swell.material.uniforms.m.value = t; this.swell.material.uniforms.real.value = 1; } return this.dressed = this.S.dress() && this.P.photo.step(); }
  build() { const u = this.P.u, S0 = this.S = theSet(); S0.scene.add(this.g); this.du = { eye: S0.eye, fogC: S0.fog, fogK: S0.fogK, T: S0.T, amb: { value: V3(1, 1, 1) }, smK: u.smK, sm: u.sm, smM: u.smM, Lp: u.Lp, Lc: u.Lc, ph: u.ph, phOn: u.phOn, skyP: S0.pho.skyP, skyOn: S0.pho.skyOn, mir: u.mir, mS: u.mS, mK: u.mK };
    const q = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), raw(VW, DECK, this.du, { side: THREE.DoubleSide })); q.frustumCulled = false; q.rotation.x = -Math.PI / 2; q.scale.set(X1 - X0 + 8, -Z0, 1); q.position.set((X1 + X0) / 2 + 4, 0, Z0 / 2); this.g.add(q); this.deck = q;
    // (the lip of it is the set's own, as the fall has it: set.js, cop)
    const M = new Mesh3(), st = rgb('#26262f'), gi = rgb('#a67c38'), dk = rgb('#16161c');
    // the parapet along the back of it, capped in gilt, its lamps
    M.box([X1, 0, Z0], [X1 + 16, 30, -2], MT.stone, st); M.box([X1 - 3, 30, Z0], [X1 + 19, 33.5, 0], MT.brass, gi); for (let z = -80; z > Z0; z -= 180) M.box([X1 - 2, 10, z - 7], [X1 + 1, 22, z + 7], MT.glow, [.55, .72, .95]);
    // the stair head, its door lit
    M.box([66, 0, -908], [X1, 122, -772], MT.stone, dk); M.box([62, 122, -914], [X1 + 4, 127, -766], MT.brass, gi); M.box([64.6, 0, -860], [66.4, 92, -816], MT.glow, [1.0, .72, .38]);
    // the poles of the floodlights and their heads
    for (const x of [178, 668]) { const [a, , c] = W(x, 0, 214); M.pipe([[a, 0, c], [a, 104, c]], 2.2, MT.iron, dk); M.box([a - 5, 100, c - 11], [a + 4, 113, c + 11], MT.iron, dk); M.box([a - 6.2, 102, c - 9], [a - 5, 111, c + 9], MT.glow, [1.1, 1.25, 1.4]); }
    // the mast, its lights red
    { const [a, , c] = W(742, 0, 258), r = 15, H = 420, at = (k, y) => { const s = 1 - .55 * y / H; return [a + (k & 1 ? r : -r) * s, y, c + (k & 2 ? r : -r) * s]; }; for (let k = 0; k < 4; k++) M.bar(at(k, 0), at(k, H), 2.6, MT.iron, dk); for (let y = 0; y < H - 40; y += 42) for (const [i, j] of [[0, 1], [1, 3], [3, 2], [2, 0]]) { M.bar(at(i, y), at(j, y + 42), 1.5, MT.iron, dk); M.bar(at(i, y + 42), at(j, y + 42), 1.5, MT.iron, dk); } for (const y of [210, H]) M.box([a - 4, y, c - 4], [a + 4, y + 8, c + 4], MT.glow, [1.5, .16, .10]); }
    // the sock on its pole, by the edge
    { const [a, , c] = W(812, 0, 204); M.pipe([[a, 0, c], [a, 128, c]], 1.5, MT.iron, dk); const Q = [[0, 0, 0], [3, -2, 16], [2, -7, 34], [5, -10, 52]].map(([x, y, z]) => [a + x, 122 + y, c + z]); M.pipe(Q, [8, 6.6, 5.2, 4], MT.plain, rgb('#8a5a22'), 12); }
    this.P.add(M, this.g); }
  // the tower's crown (tower.js), and the swell of the city beyond it, painted once (envx/env_look.js, sprawl) and stood far off
  crown() { const M = new Mesh3(), [a, , c] = W(250, 0, 292); crownOn(M, a, 0, c); this.P.add(M, this.g);
    const cv = document.createElement('canvas'); cv.width = 1400; cv.height = 900; EnvLook.sprawl(cv.getContext('2d'), -100, 1040, 1420, 900, 40, { S: 5.6, hour: 'night', far: .40, hazeCol: '#1d1828', footCol: '#1e1522', hazeH: 420, hazeA: .8, atop: true });   /* global EnvLook */
    const t = this.far = new THREE.CanvasTexture(cv); t.colorSpace = THREE.NoColorSpace; const q = new THREE.Mesh(new THREE.PlaneGeometry(6800, 4370), raw(VW, SWELLF, { m: { value: t }, real: { value: 0 }, fog: this.S.fog }, { transparent: true, depthWrite: false })); q.frustumCulled = false; q.position.set(180, 885, -3600); this.g.add(q); this.swell = q; }
  prime() { const c = new THREE.PerspectiveCamera(60, 1, 3, 70000); c.position.set(-100, 90, 40); c.lookAt(0, 60, -400); c.updateMatrixWorld(true); this.lamps([[0, 60, -100, 300, [1, 1, 1]]]); this.draw(c, {}, 16, 16, 0); }
  lamps(L) { this.P.lamps(L.slice(0, NL)); }
  at(p, cam) { return this.P.at(p, cam); }
  own() { return [[120, 250, -520, 760, [.62, 1.75, 1.60]], [98, 108, -200, 620, [1.25, 1.4, 1.6]], [98, 108, -690, 520, [1.0, 1.15, 1.35]], [60, 60, -838, 260, [1.6, 1.0, .45]]]; }
  draw(cam, Q, w, h, now) { const u = this.P.u, S0 = this.S; u.eye.value.copy(cam.position); u.T.value = now % 600; u.amb.value.set(.20, .21, .29); u.sky.value.set(.17, .19, .30); u.fogC.value.set(...(Q.fog || [.115, .078, .105])); u.fogK.value = .00008; u.wet.value = 0; this.du.amb.value.set(1, 1.05, 1.35); const rm = typeof reduceMotion !== 'undefined' && reduceMotion; this.g.visible = true; u.mK.value = 0; if (this.dressed && cam.position.y > 2) { S0.eye.value.copy(cam.position); this.P.mirror(cam, w, h, Q.under || [], [this.deck, this.swell], this.g); u.eye.value.copy(cam.position); }
    try { S0.draw(cam, Object.assign({ mate: u, D: 9000, ph: 0, roof: 0, slabs: false, pit: true, stars: 1, fog: [.115, .078, .105], fogK: .00008, dim: 1.3, edge: .5, gain: .7, grade: [1.10, 1.08, 1.14] }, Q, { air: rm ? null : Q.air || null }), w, h, now); } finally { this.g.visible = false; } }
  // its depth, into whatever is being drawn into
  depth(r, cam) { const s = this.S.scene, V = s.children.map(m => [m, m.visible]); this.g.visible = true; for (const m of s.children) if (m !== this.g && m !== this.S.front && m !== this.S.flank) m.visible = false; s.overrideMaterial = this.P.zMat; try { r.render(s, cam); } finally { s.overrideMaterial = null; for (const [m, v] of V) m.visible = v; this.g.visible = false; } }
  free() { if (this.town) this.town.dispose(); if (this.far) this.far.dispose(); this.g.removeFromParent(); this.g.traverse(m => { if (m.geometry) m.geometry.dispose(); }); this.P.free(); } }
let roof = null; const place = () => roof || (roof = new Roof(inkOf()));
export function warm() { return place().warm() && place().dress(); }
export function release() { if (roof) { roof.free(); roof = null; } }
// ---------- the two of them ----------
// where he stands, the sill the man in white stands on, how the machine lies to him (turned from nose-on to its open door as it comes round), and the shot's
// moments, from when the round goes: when it is in him
const KZ = -178, SILL = [-8, 72, -462], IMP = .56, RIG = { fa: 1, x: 0, y: 0, gy: 0, door: 1, rotor: 0, spin: 1, heat: 0, lamp: 1 }, turnAt = T => lerp(-1.02, -.26, ease((T + 5.1) / 2.4));
const heftK = new Weight(), heftM = new Weight();
const ang = (v, a, ax) => { const c = Math.cos(a), s = Math.sin(a), x = cross(ax, v), k = (ax[0] * v[0] + ax[1] * v[1] + ax[2] * v[2]) * (1 - c); return [0, 1, 2].map(j => v[j] * c + x[j] * s + ax[j] * k); };
// Ilyas. T: from when the round goes. He stands; it is in him; he bends over it, a hand to it, looks at the hole, then at the man who made it; goes back
// from him, and over
const ST = { L: [[.70, .98, 34], [3.72, 4.08, 116], [4.56, 4.78, 170]], R: [[3.24, 3.58, 72], [4.16, 4.50, 150]] }, footAt = (Q, T) => { let z = 0, up = 0, on = 1; for (const [a, b, e] of Q) { if (T >= b) z = e; else if (T > a) { const u = ease((T - a) / (b - a)); up = Math.sin(Math.PI * u) * 9; z = lerp(z, e, u); on = 0; } } return [z, up, on]; };
const TIP = 4.86, GO = .66, ENDS = { C: [-2, -92, 88], u: [.12, .34, .93], f: [.05, .93, -.36] };
const C0r = [21, -52, -6];
export function him(T) { const [zl, ul, ol] = footAt(ST.L, T), [zr, ur, or] = footAt(ST.R, T), mz = (zl + zr) / 2, hurt = ease((T - IMP) / .5), low = way([[IMP, 0], [IMP + .5, 9], [1.9, 13], [3.0, 8], [3.4, 11], [4.5, 9], [4.8, 5]], T), lean = way([[IMP, 0], [IMP + .16, 9], [IMP + .7, -9], [2.0, -14], [2.95, -5], [3.4, 2], [4.4, 4], [4.86, 16]], T), sway = hurt * (2.2 * Math.sin(T * 2.3) + 1.2 * Math.sin(T * 5.1)), P0 = [sway * .6, 74.5 - low, KZ + mz + lean * .30], C0 = [sway, 74.5 - low + 47.4 * Math.cos(lean / 48), KZ + mz + lean * 1.1];
  const wd = add(C0, [-3.2, -10, -11]), pulse = Math.sin(T * 21) * .5 * hurt, hold1 = way([[IMP, C0r], [IMP + .24, [31, -24, -34]], [1.12, [2.5, -17, -15]], [1.62, [2, -16.5, -14.5]], [1.94, [4, -21, -21]], [2.40, [3, -20, -22]], [2.80, [1.5, -18, -14.5]], [9, [1.5, -18, -14.5]]], T), two = way([[3.3, 0], [3.7, 1], [4.7, 1], [4.95, 0]], T);
  const restL = [C0[0] - 21, C0[1] - 52, C0[2] - 5], fling = hurt * (1 - ease((T - IMP - .2) / .55));
  const o = { P: P0, C: C0, base: [0, 0, 0], f: [0, 0, -1], H: [add(add(C0, hold1), [0, pulse, 0]), mix(add(restL, [-14 * fling, 34 * fling, -26 * fling]), mix(add(C0, [-26, -44, -10]), add(wd, [-3, -13, -3]), two), ease((T - IMP - .3) / .5))],
    A: [[12, 3 + ur, KZ + zr + 4], [-12, 3 + ul, KZ + zl - 4]], K: [[.22, .1, -1], [-.22, .1, -1]], toe: [[.22, -ur * .03, -1], [-.24, -ul * .03, -1]], bar: [null, null], blade: null, grip: [0, 0], foot: [or, ol], soft: .35 * hurt, quick: [14, 14],
    look: way([[IMP - .05, SEE], [IMP + .22, [0, 60, KZ - 60]], [IMP + .7, [-4, 82, KZ - 22]], [2.20, [-4, 78, KZ - 14]], [2.62, SEE], [4.7, SEE], [4.95, [0, 240, KZ - 160]]], T), ts: hurt * way([[IMP, 0], [IMP + .12, -.42], [IMP + .7, -.10], [2.2, .06], [3.6, -.12], [4.3, .12], [4.8, 0]], T), th: 0, bow: [hurt * way([[IMP, 0], [IMP + .5, 7], [2, 9], [3, 4], [4.6, 3], [4.86, -3]], T), 0], tilt: hurt * .10 * Math.sin(T * 1.7) };
  // (what the rotor throws down goes out along the roof, by him and over the edge)
  { const g = gusts(T * 2.6 + 9, 3); o.wind = [70 * Math.sin(T * 1.7), 60 * g, 520 * g]; }
  // over: back about the heel that finds the lip, stiff at first, then the edge lets go of him and he drops away from it
  const s = T - TIP; if (s > 0) { const e = Math.min(1, s / GO), a = lerp(.13, 1.22, e ** 2.1), d = Math.max(0, s - GO), up = [0, Math.cos(a), Math.sin(a)], fr = [0, Math.sin(a), -Math.cos(a)], heel = [-6, 3, -7], dr = 500 * d * d, sl = ease(d / .5), C1 = add(madd(heel, up, 118 - 20 * sl, fr, 3), [4 * e, -dr, 0]), u1 = nrm(mix(up, ENDS.u, sl)), k = ease(s / .16), aw = ease((s - .10) / .5), f1 = nrm(mix(fr, ENDS.f, sl)), Z = nrm(cross(f1, u1));
    o.base = [0, -dr, 0]; o.C = mix(o.C, C1, k); o.P = mix(o.P, madd(C1, u1, -46.5, f1, -3 * aw), k); o.f = nrm(mix(o.f, f1, k)); o.soft = .25; o.foot = [0, 0]; const kick = ease((s - .42) / .45);
    const ft = (x, q) => mix([x, 3, -7 + q], madd(o.P, u1, lerp(-60, -35, sl) + 5 * q, f1, lerp(26, 36, sl) + 4 * q, Z, x), kick);   // (his knees come up as his seat goes: they clear the lip, and the fall has them from there)
    o.A = [ft(11, 1), ft(-10, -1)]; o.quick = [12, 11]; o.toe = [nrm(add(mul(f1, 1), mul(u1, -.7 * kick))), nrm(add(mul(f1, 1), mul(u1, -.9 * kick)))]; o.K = [nrm(madd(f1, Z, .3)), nrm(madd(f1, Z, -.3))];
    o.H = [mix(o.H[0], madd(C1, f1, 50, u1, lerp(16, -13, sl), Z, 10), aw), mix(o.H[1], madd(C1, f1, lerp(26, 35, sl), u1, 25, Z, lerp(-44, -37, sl)), aw)]; o.look = madd(C1, f1, 60, u1, 40); o.ts = 0; o.bow = [-3 * (1 - kick), 0]; }
  return o; }
const mul = (v, k) => v.map(q => q * k), SEE = [SILL[0], SILL[1] + 134, SILL[2]], HITS = [[IMP, [16, 24, 190], [6, 0, 60]]];
// the man in white, on the sill: a hand on the frame of the door, the pistol coming up, laid on him, the round, the pistol down
function white(T, sway) { const S0 = add(SILL, sway), C = add(S0, [0, 129, -4]), P = add(S0, [0, 79, -6]), sh = add(C, [-16, -4, 1]), tg = [-3, 113, KZ - 8], d0 = nrm(sub(tg, sh)), up = way([[-4.95, 0], [-4.05, 1], [1.15, 1], [2.3, .12], [9, 0]], T), rc = T < -.02 ? 0 : Math.exp(-(T + .02) * 5) * ease((T + .02) / .035), dn = nrm([-.16, -1, .30]), dir = nrm(mix(dn, d0, ease(up))), aim = ang(dir, -rc * .34, [-1, 0, 0].map(v => -v)), L = lerp(47, 55, up) - 7 * rc;
  const H = madd(sh, dir, L, [0, 1, 0], 7 * rc + 4 * Math.sin(Math.PI * up)), a = turnAt(T), E = [Math.cos(a), 0, -Math.sin(a)];
  return { P, C, base: sway, f: nrm([.05 + .14 * (1 - up), 0, 1]), H: [H, madd(S0, E, 40, [0, 1, 0], 137)], A: [add(S0, [-10, 3, 5]), add(S0, [10, 3, -4])], K: [[-.2, .1, 1], [.2, .1, 1]], toe: [[-.30, 0, 1], [.34, 0, 1]], bar: [null, [0, 1, 0]], blade: aim, grip: [0, 1], foot: [1, 1], soft: .1, look: [0, 138 + (T > 3 ? -40 * ease((T - 3) / 1.6) : 0), KZ + 10 * ease((T - 3) / 1.2)], ts: .22 * up + .02 * Math.sin(T * 1.1), th: .03 * Math.sin(T * .8 + 1), bow: [1 + .5 * Math.sin(T * 1.55), 0], tilt: -.05 + .02 * Math.sin(T * .9 + 2), heave: .5 * Math.sin(T * 1.55), wind: [60 * Math.sin(T * 1.9), 40, 330 * gusts(T * 2.6 + 9, 3)] }; }
// "By morning, you were never ours": when each sound of it opens his mouth, for how long, how far
const SAID = [[.06, .22, .7], [.30, .20, .55], [.50, .20, .34], [.88, .15, .30], [1.04, .17, .32], [1.24, .17, .52], [1.42, .16, .38], [1.60, .50, .95]];
// ---------- the shots ----------
// each: t since it came up, d how long it is to be, R what is there; where the lens is (p), what it looks at (t), how wide it is across the narrow side (fov)
const SHOTS = {
  free(t, d, R) { return { p: [-200, 120, 60], t: [0, 100, -300], fov: 60, focus: [0, 100, -300] }; },
  // from over his shoulder, across the deck, up to the man in the door as the machine comes round to him and the pistol comes up; and there it stays
  near(t, d, R) { const u = ease(t / 1.75), h = R.m ? v3(R.m.head) : SEE, a = [-46, 128, KZ + 74], b = add(h, [10, -3, 70]), c = ease((t - 1.6) / (d - 1.6)); return { p: add(mix(a, b, u), [-10 * Math.sin(Math.PI * u), 0, -12 * c]), t: mix([10, 152, SILL[2]], add(h, [-7, -6, 0]), ease(t / 1.45)), fov: lerp(60, 34, u), wide: lerp(64, 34, u), focus: u > .5 ? h : [0, 120, KZ - 60], roll: lerp(-.03, .02, u), shake: .35, zR: lerp(1300, 420, u) }; },
  // down the bore of it
  bore(t, d, R) { const u = ease(t / d), z = R.muz, D = R.aim; if (!z) return SHOTS.near(9, 9, R); return { p: madd(z, D, lerp(30, 20, u), [1, 0, 0], lerp(8, 5.4, u), [0, 1, 0], lerp(2, .8, u)), t: add(v3(R.m.head), [-6, lerp(-1, 1, u), 0]), fov: lerp(40, 35, u), near: 1.2, focus: madd(z, D, -12), zR: 300, roll: -.05, shake: .5 }; },
  // with it, across to him
  round(t, d, R) { const e = cl((t - .02) / (d - .02), 0, 1), L = len(sub(R.hole, R.from)), D = nrm(sub(R.hole, R.from)), s = L * e; R.bolt = { p: madd(R.from, D, s), d: D, run: s, k: 1 }; const c = Math.max(-8, s - lerp(34, 46, e)); return { p: madd(R.from, D, c, [1, 0, 0], lerp(13, 21, e), [0, 1, 0], lerp(5, 9, e)), t: madd(R.from, D, s + 60), fov: 58, near: 1.5, focus: R.hole, zR: 700, roll: lerp(.12, -.05, e), shake: .6, air: { len: 60, a: .10, w: .4 } }; },
  // and there
  hit(t, d, R) { const u = t / d, h = R.hole0; return { p: [h[0] - lerp(40, 50, u), h[1] - lerp(8, 14, u), KZ - lerp(74, 82, u)], t: [h[0] + 3, h[1] + lerp(4, 1, u), KZ + lerp(0, 14, u)], fov: 54, focus: R.k ? v3(R.k.chest) : h, zR: 420, near: 1.5, shake: 3.4 * Math.exp(-Math.max(0, R.T - IMP) * 7) * (R.T > IMP ? 1 : 0) + .3, roll: .05 }; },
  // what it leaves; and up to his face as the light goes out of him
  burn(t, d, R) { const u = ease((t - d * .46) / (d * .40)), h = R.hole, f = R.k ? v3(R.k.head) : [0, 140, KZ]; return { p: mix(add(h, [-13 + 3 * t, -5 + 2 * t, -31 + 2 * t]), add(f, [-17, -9, -47]), u), t: mix(add(h, [1, -.5, 0]), add(f, [1, -5, 0]), u), fov: lerp(46, 38, u), near: 1.2, focus: mix(h, f, u), zR: 260, shake: .5, roll: lerp(-.06, .02, u) }; },
  // from behind the man who did it
  back(t, d, R) { const u = t / d, h = R.m ? v3(R.m.head) : SEE; return { p: add(h, [lerp(-27, -25, u), lerp(8, 11, u), lerp(-37, -42, u)]), t: [lerp(8, 4, u), 96, lerp(-150, -60, u)], fov: 46, near: 1.5, focus: [0, 100, -90], zR: 1300, shake: .4, roll: -.02 }; },
  // over: the lens goes with him to the lip, and looks down where he went (its last place is the fall's first: film.js, lip)
  over(t, d, R) { const u = ease((t - .46) / (d - .47)), v = ease((t - d * .70) / (d * .29)), c = R.k ? v3(R.k.chest) : [0, 100, 0]; return { p: add(mix([-16, 74, -124], [10, 42, 24], u), [17 * Math.sin(Math.PI * u), 58 * Math.sin(Math.PI * u), 0]), t: mix(add(c, [4, -10 * (1 - u), 0]), [0, -420, 180], v), up: nrm(mix([0, 1, 0], [-.07, .02, 1], ease((u - .30) / .62))), fov: lerp(54, 58, u), wide: lerp(56, 74, u), near: 1.5, focus: c, zR: 460, shake: .5 + .6 * u, roll: lerp(-.07, 0, u) }; },
};
export const names = Object.keys(SHOTS);
const CAM = new THREE.PerspectiveCamera(50, 1, 3, 70000);
function lens(q, asp, t) { const c = CAM, P = V3(...q.p), T = V3(...q.t), k = reduceMotion ? 0 : (q.shake || 0) * .004 * Math.min(320, P.distanceTo(T)), n = (f, a) => (Math.sin(t * f + a) + .6 * Math.sin(t * f * 1.73 + a * 2.1)) * k; T.x += n(23, 1); T.y += n(27, 2); T.z += n(25, 3); c.position.copy(P); c.up.set(...(q.up || [0, 1, 0])).normalize(); c.lookAt(T); if (q.roll) c.rotateZ(q.roll); const a = q.fov * Math.PI / 180; c.fov = asp < 1 ? 2 * Math.atan(Math.tan(a / 2) / asp) * 180 / Math.PI : q.wide || q.fov * .84; c.fov = Math.min(c.fov, 118); c.aspect = asp; c.near = q.near || 3; c.updateProjectionMatrix(); c.updateMatrixWorld(true); return c; }
// ---------- light ----------
const VIO = '176,126,255', PALE = '226,210,255';
// the round: a core of white light in a violet one, rings of it thrown off behind, sparks turning about its path
function bolt(G, b) { const { c, px } = G, o = V3(...b.p), D = V3(...b.d), Y = V3(0, 1, 0).addScaledVector(D, -D.y).normalize(), X = V3().crossVectors(D, Y); c.save(); c.globalCompositeOperation = 'lighter'; const n = 22, tail = Math.min(b.run, 120); for (let i = n; i >= 0; i--) { const u = i / n, p = o.clone().addScaledVector(D, -tail * u); FX.stamp(G, FX.glow(VIO, 0), p, 13 * (1 - u) ** 1.3 + 3, .55 * (1 - u) * b.k); } FX.stamp(G, FX.glow(VIO, 0), o, 40, .7 * b.k);
  const h = px(o), q = px(o.clone().addScaledVector(D, -Math.min(b.run, 46))); if (h.on && q.on) { const g = c.createLinearGradient(h.x, h.y, q.x, q.y); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, `rgba(${PALE},.9)`); g.addColorStop(1, `rgba(${VIO},0)`); c.fillStyle = g; const nx = -(q.y - h.y), ny = q.x - h.x, nl = Math.hypot(nx, ny) || 1, w = Math.max(1.2, 1.5 * G.f1 / h.d); c.beginPath(); c.moveTo(h.x + nx / nl * w, h.y + ny / nl * w); c.lineTo(q.x, q.y); c.lineTo(h.x - nx / nl * w, h.y - ny / nl * w); c.fill(); } FX.stamp(G, FX.glow(PALE, 1), o, 13, b.k);
  if (!reduceMotion) { for (let i = 0; i < 5; i++) { const s = 16 + i * 20 + (G.now * 60) % 20; if (s > b.run) continue; const r = 2.5 + s * .13, a = .5 * (1 - s / 120) * b.k; if (a <= 0) continue; c.strokeStyle = `rgba(${PALE},${a.toFixed(3)})`; c.lineWidth = Math.max(1, .5 * G.f1 / Math.max(20, h.d)); c.beginPath(); for (let j = 0; j <= 28; j++) { const t = j / 28 * TAU, w = px(o.clone().addScaledVector(D, -s).addScaledVector(X, Math.cos(t) * r).addScaledVector(Y, Math.sin(t) * r)); if (!w.on) break; j ? c.lineTo(w.x, w.y) : c.moveTo(w.x, w.y); } c.stroke(); }
    for (let i = 0; i < 26; i++) { const s = rnd(i) * tail, t = i * 2.4 + s * .16 + G.now * 22, r = 2 + 3.4 * rnd(i + 9) + s * .04; FX.stamp(G, FX.glow(PALE, 1), o.clone().addScaledVector(D, -s).addScaledVector(X, Math.cos(t) * r).addScaledVector(Y, Math.sin(t) * r), 1.7, .8 * (1 - s / (tail + 1))); } } c.restore(); c.globalAlpha = 1; }
// splinters of it, thrown from p along dir, s after they went
function shards(G, p, s, n, seed, dir, v, life, spread = 1.4, col = PALE) { if (s < 0 || s > life * 1.4) return; const { c, px, f1 } = G; c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; const o = V3(...p); for (let i = 0; i < n; i++) { const e = s / (life * (.45 + .95 * rnd(i + seed))); if (e >= 1) continue; const d = V3(rnd(i * 3 + seed) - .5, rnd(i * 5 + seed + 1) - .45, rnd(i * 7 + seed + 2) - .5).multiplyScalar(spread).add(V3(...dir)), w = v * (.35 + .9 * rnd(i + seed + 9)), at = q => o.clone().addScaledVector(d, w * (1 - Math.exp(-q * 3)) / 3).add(V3(0, -60 * q * q, 0)), a = px(at(s)), b = px(at(Math.max(0, s - .035))); if (!a.on || !b.on) continue; c.strokeStyle = `rgba(${i % 4 ? col : '255,236,200'},${(1 - e).toFixed(3)})`; c.lineWidth = Math.max(1, (.35 + .5 * rnd(i + 5)) * f1 / a.d * (1 - .5 * e)); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); } c.restore(); c.globalAlpha = 1; }
// a ring of it, opening round p square to n
function ring(G, p, n, r, a, w = 1) { if (a <= .01) return; const { c, px, f1 } = G, o = V3(...p), D = V3(...n).normalize(), X = V3().crossVectors(D, Math.abs(D.y) < .9 ? V3(0, 1, 0) : V3(1, 0, 0)).normalize(), Y = V3().crossVectors(D, X), q = px(o); if (!q.on) return; c.save(); c.globalCompositeOperation = 'lighter'; for (const [k, col] of [[3.2, `rgba(${VIO},${(.35 * a).toFixed(3)})`], [1, `rgba(${PALE},${a.toFixed(3)})`]]) { c.strokeStyle = col; c.lineWidth = Math.max(1, w * k * f1 / q.d); c.beginPath(); for (let j = 0; j <= 40; j++) { const t = j / 40 * TAU, m = px(o.clone().addScaledVector(X, Math.cos(t) * r).addScaledVector(Y, Math.sin(t) * r)); if (!m.on) break; j ? c.lineTo(m.x, m.y) : c.moveTo(m.x, m.y); } c.stroke(); } c.restore(); }
// the smoke off it, and the light that goes up out of him: motes of it, gilt and cyan, from all over him, fewer as he is emptied
function rise(G, p, s, k) { if (s < 0) return; const { c } = G; c.save(); for (let i = 0; i < 6; i++) { const u = (s * .42 + i / 6) % 1, o = V3(p[0] + Math.sin(s * 1.9 + i * 2.1) * 3 * u, p[1] + 3 + 30 * u, p[2] - 3 + 6 * u); FX.stamp(G, FX.puff('40,34,46', '132,116,160', 1 + i % 3), o, 3 + 10 * u, .30 * Math.sin(Math.PI * u) * k, i * 2 + s * .4); } c.restore(); c.globalAlpha = 1; }
function leaving(G, e, s, dur, n = 46) { if (s < 0 || s > dur + 1.6 || reduceMotion) return; const { c } = G, a = e.pel, b = e.head; c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const t0 = dur * rnd(i + 61) ** 1.3, u = (s - t0) / (.8 + .8 * rnd(i + 17)); if (u < 0 || u > 1) continue; const k = rnd(i + 3), p = V3(lerp(a.x, b.x, k), lerp(a.y - 30, b.y, k), lerp(a.z, b.z, k)).add(V3((rnd(i + 7) - .5) * 34 + Math.sin(s * 3 + i) * 4 * u, 46 * u + 10 * u * u, (rnd(i + 11) - .5) * 26)); FX.stamp(G, FX.glow(i % 3 ? '255,206,120' : '127,243,227', 1), p, 2.6 * (1 - .5 * u), .85 * Math.sin(Math.PI * Math.min(1, u * 1.3 + .05)) * (1 - u)); } c.restore(); c.globalAlpha = 1; }
// ---------- the picture ----------
export function shoot(c, view, B, T3) { const t0 = performance.now(), fn = SHOTS[view.name] || film.cam && SHOTS.free; if (!fn) return null; const now = Math.max(view.t0, S.t - DT + (typeof acc === 'number' ? acc : DT)), t = now - view.t0, ink = inkOf(); while (!place().warm()) ; place().dress();
  const K = hero(), Mw = S.story && S.story.white, sh = S.story && S.story.shot, T = sh ? now - sh.t0 - ROOF_T.near - ROOF_T.bore : -5, R = { t, now, T, B, K };
  // the machine: hung over the pad, coming round, never quite still
  const H = heli(), a0 = turnAt(T), sway = reduceMotion ? [0, 0, 0] : [1.6 * Math.sin(now * .9), 2.0 * Math.sin(now * 1.27 + 1), 1.4 * Math.sin(now * .71 + 2)], SW = add(SILL, sway); RIG.rotor = now * 42; H.pose(RIG, 0, 0, 0, now); const HM = new THREE.Matrix4().makeTranslation(...SW).multiply(new THREE.Matrix4().makeRotationY(a0)); for (const r of H.root) { r.matrix.copy(HM); r.matrixWorldNeedsUpdate = true; } H.scene.updateMatrixWorld(true); H.over.updateMatrixWorld(true); const hp = p => V3(...p).applyMatrix4(H.M).applyMatrix4(HM);
  const key = 'roof' + (sh ? sh.t0 : 0), cast = []; const put = (F, o) => { if (!F) return null; const e = hold(T3, F, o, key); if (e) cast.push(e); return e; };
  R.k = put(K, heftK.at(key, K, T + 6, q => him(q - 6), HITS.map(([w, a, b]) => [w + 6, a, b]))); R.m = put(Mw, heftM.at(key + 'm', Mw || K, T + 6, q => white(q - 6, sway)));
  if (R.m && R.m.f.muzzle) { const M = R.m.f.root.matrix; R.muz = v3(V3(...R.m.f.muzzle.p).applyMatrix4(M)); R.aim = v3(V3(...R.m.f.muzzle.d).transformDirection(M)); }
  // (where it goes in, on him as he stands now and as he stood; and where the pistol was when it went)
  R.hole = [0, 112, KZ]; if (R.k) { const C = R.k.f.cuts || (R.k.f.cuts = new Cuts()); C.set(R.k.f, [], null, K.burn || { t0: S.t + 9 }); const M = R.k.f.root.matrix, n = V3(...C.b.n).transformDirection(M); R.hole = v3(V3(...C.b.p).applyMatrix4(M).addScaledVector(n, C.b.r)); } { const v = film.v; if (!v || v.key !== key) film.v = { key, from: null, hole: null }; const w = film.v; if (T < -.05 || !w.from) w.from = R.muz || SEE; if (T < IMP - .02 || !w.hole) w.hole = R.hole; R.from = w.from; R.hole0 = w.hole; if (view.name === 'round') R.hole = w.hole; }
  const q = Object.assign(fn(t, view.dur || 1, R), film.cam || {}); q.name = view.name; if (view.name === 'hit' && T < IMP) { const D = nrm(sub(R.hole0, R.from)), L = len(sub(R.hole0, R.from)), e = cl(1 - (IMP - T) / .10, 0, 1); R.bolt = { p: madd(R.from, D, L * lerp(.62, 1, e)), d: D, run: 140, k: 1 }; }
  const w0 = B.w, h0 = B.vh, asp = w0 / h0, k = Math.min(1, MAXW / w0, MAXH / h0), pw = Math.round(w0 * k), ph = Math.round(h0 * k), cam = lens(q, asp, now), P = cam.position, pl = place();
  if (R.k) { const f = R.k.f, C = f.cuts, pal = typeof GoreLook !== 'undefined' && GoreLook.PAL && GoreLook.PAL[S.gore]; C.set(f, pal && K.marks || [], m => m.rip, K.burn); R.burn = seen(f, C, cam); }
  // the light: the machine's lamp on him, its cabin's out of the door, the roof's own; and the round's, the flash's, the wound's
  const hot = K.burn ? cl((now - K.burn.t0) / .1, 0, 1) * (.55 + .45 * Math.exp(-(now - K.burn.t0) * .8)) : 0, fl = T > -.02 && T < .4 ? Math.exp(-(T + .02) * 11) : 0, zap = T > IMP && T < IMP + .8 ? Math.exp(-(T - IMP) * 7) : 0, door = hp([13, 150, 60]), chin = hp(LAMPS.chin), L = [[chin.x - 30, chin.y + 60, chin.z + 40, 640, [2.2, 2.35, 2.7]], [door.x, door.y, door.z, 330, [2.6, 1.65, .75]]];
  if (R.bolt) L.unshift([...R.bolt.p, 300, [2.6, 1.9, 4.2]]); else if (zap > .05) L.unshift([R.hole0[0] - 8, R.hole0[1], R.hole0[2] - 26, 460, [5.2 * zap, 3.6 * zap, 7.6 * zap]]); else if (hot > .02) L.push([...add(R.hole, [-2, 2, -13]), 120, [1.1 * hot, .62 * hot, 2.0 * hot]]); if (fl > .05 && R.muz) L.unshift([...R.muz, 460, [5 * fl, 3.6 * fl, 8 * fl]]); L.push(...pl.own());
  if (view.name === 'near' || view.name === 'bore') { const h = R.m ? v3(R.m.head) : SEE; L.unshift([h[0] + 46, h[1] + 26, h[2] + 70, 260, [1.7, 1.45, 1.25]]); } if (view.name === 'burn' || view.name === 'hit') L.unshift([-60, 176, KZ - 96, 260, [1.35, 1.4, 1.7]]);
  const focus = V3(...(q.focus || q.t)); pl.lamps(L); { const s = pl.P.L.find(l => l[3] > 600) || pl.P.L[0], i = pl.P.L.indexOf(s); if (cast.length && T < 5.4 && view.name !== 'burn') { pl.P.L.splice(i, 1); pl.P.L.unshift(s); pl.lamps(pl.P.L); pl.P.shadow(cast.filter(e => e.F === K).map(e => e.f.scene), s, V3(0, 0, R.k ? R.k.pel.z : KZ), 170); } else pl.P.noShadow(); }
  if (film.auto) { const dt = t0 - film.was; film.was = t0; if (dt > 4 && dt < 250) { film.slow += ((dt > 25 ? 1 : -.4) - film.slow) * .06; if (film.slow > .7 && film.fine > .5) { film.fine -= .12; film.slow = 0; } } }
  const gone = view.name === 'over' ? ease((t - .35) / (view.dur - .5)) : 0, s = Math.min(q.soft || .82, .85) * film.fine, wh = Math.max(fl * (view.name === 'bore' || view.name === 'round' ? .9 : 0), T > IMP - .01 ? .80 * Math.exp(-Math.max(0, T - IMP) * 24) : 0); pl.draw(cam, Object.assign({}, q, { white: 0, under: cast.map(e => e.f.scene).concat(H.scene) }), Math.max(8, Math.round(pw * s)), Math.max(8, Math.round(ph * s)), now);
  c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; ink.put(c, 0, B.y0, w0, h0); c.beginPath(); c.rect(0, B.y0, w0, h0); c.clip();
  const zn = Math.min(3, q.near || 3), f1 = h0 / (2 * Math.tan(cam.fov * Math.PI / 360)), px = p => { const v = p.clone().applyMatrix4(cam.matrixWorldInverse), z = -v.z; if (z < zn) return { x: 0, y: 0, d: 1, on: false }; return { x: w0 / 2 + v.x * f1 / z, y: B.y0 + h0 / 2 - v.y * f1 / z, d: z, on: true }; }, G = { c, px, f1, B, cam, now, R, q, t, focus };
  const dist = Math.max(14, focus.distanceTo(P)), zR = q.zR || cl(dist * 1.5, 240, 1300), fz = focus.clone().applyMatrix4(cam.matrixWorldInverse).z, unit = cl(f1 * k / dist, 1.0, 4.4), fogC = [.115, .078, .105], fogK = .00008, warmth = (l, m) => l.col.map(v => lerp(1, v, m));
  // (his mouth, while he says it: how far it is open at each sound of the line)
  const say = S.say && Mw && S.say.who === Mw.name && !reduceMotion ? now - S.say.t0 : -1, talk = say < 0 ? 0 : SAID.reduce((a, [at, len, k]) => { const u = (say - at) / len; return u > 0 && u < 1 ? Math.max(a, k * Math.sin(Math.PI * u) ** .7) : a; }, 0); if (R.m) for (const m of R.m.f.mats) m.uniforms.talk.value = R.m.f.face ? 0 : talk;   // (his own face says it: mien.js)
  const lit = (M2, z, tone, wash) => { const m = M2.uniforms; m.zAt.value = fz; m.zR.value = zR; m.zMe.value = z; m.tone.value = tone; m.wash.value.set(...wash); m.haze.value.set(...fogC, fogK); }, lightOf = li => { const D = [li.dir.x, li.dir.y], n = Math.hypot(...D) || 1, lv = [D[0] / n * .74, D[1] / n * .60, .50], ln = Math.hypot(...lv); return { key: li.col.map((v, i) => lerp([.90, .93, 1][i], v, .6)), dir: [D[0] / n, D[1] / n], L: lv.map(v => v / ln), k: Math.min(1.1, .60 + li.k * .5) }; };
  ink.u.farK.value = 0; ink.size(pw, ph); const glowAt = (p, r, al, col) => FX.stamp(G, FX.glow(col, 0), p, r, al), depthOf = r => pl.depth(r, cam);
  try { // the machine first, and the light it gives; then the two of them, with it in the way of them
    { const hd = hp([13, 120, 20]).distanceTo(P), hz = hp([13, 120, 0]).applyMatrix4(cam.matrixWorldInverse).z, lh = { key: [.80, .86, 1], dir: [.35, .93], L: [.30, .62, .72], k: .9 }; for (const m of H.mats) { m.uniforms.zAt.value = hz; m.uniforms.zR.value = 1000; m.uniforms.tone.value = .84; m.uniforms.haze.value.set(...fogC, fogK); } ink.u.gapK.value = 150 / 1000; H.light(lh); ink.film(H.scene, cam, cl(f1 * k / hd, .9, 4), lh, depthOf); ink.r.render(H.over, cam); ink.put(c, 0, B.y0, w0, h0); for (const m of H.mats) lit0(m); }
    c.save(); c.globalCompositeOperation = 'lighter'; glowAt(hp([13, 120, 34]), 130, .30, '255,178,92'); glowAt(hp(LAMPS.cells), 110, .26, '96,236,220'); glowAt(hp(LAMPS.rig), 80, .22, '96,236,220'); { const v = P.clone().sub(chin).normalize().dot(V3(0, 90, KZ).sub(chin).normalize()); glowAt(chin, 26 + 90 * Math.max(0, v) ** 6, .55 + .4 * Math.max(0, v), '206,226,255'); } c.restore(); c.globalAlpha = 1;
    // (what goes on through him, behind him when we are before him)
    if (T > IMP && T < IMP + 1.0) { const u = T - IMP, o = add(R.hole0, [2, 0, 20]); shards(G, o, u, 70, 7, [.05, .12, 1.1], 620, .55, .9); c.save(); c.globalCompositeOperation = 'lighter'; glowAt(V3(...o), 90 * Math.exp(-u * 3) + 10, .8 * Math.exp(-u * 5), VIO); c.restore(); c.globalAlpha = 1; }
    for (const e of cast) { const l = pl.at(e.chest, cam), z = e.chest.clone().applyMatrix4(cam.matrixWorldInverse).z; const w = mix(warmth(l, .35), [1, 1, 1], gone); for (const m of e.f.mats) lit(m, z, e.F === K ? lerp(cl(l.k * 1.18, .62, 1.3), 1, gone) : cl(l.k * .86, .62, .86), e.F === K ? w : warmth(l, .10)); }
    const li = pl.at(focus, cam), light = lightOf(li); if (gone > 0) { const e = [-.53, .85], v = [-.53 * .72, .85 * .62, .55], n = Math.hypot(...v); light.key = mix(light.key, [.90, .90, 1], gone); const d = [0, 1].map(i => lerp(light.dir[i], e[i], gone)), l = Math.hypot(...d) || 1; light.dir = d.map(q => q / l); light.L = nrm(mix(light.L, v.map(q => q / n), gone)); light.k = lerp(light.k, 1, gone); } ink.u.gapK.value = 150 / zR; ink.u.sleeve.value = K.coatOff ? 0 : 1; const hs = H.scene;
    ink.film(cast.map(e => e.f.scene), cam, unit, light, r => { depthOf(r); for (const m of H.mats) m.colorWrite = false; try { r.render(hs, cam); } finally { for (const m of H.mats) m.colorWrite = true; } }); ink.put(c, 0, B.y0, w0, h0);
  } finally { ink.u.gapK.value = 1; ink.u.farK.value = 1; for (const e of cast) for (const m of e.f.mats) lit0(m); }
  // the light on top of them: their eyes, the runes, the round, the wound
  FX.eyesOf(G, cast.filter(e => e.F !== K || (K.drain || 0) < .5)); for (const e of cast) e.f.front = null;
  if (R.m && R.m.f.muzzle && Mw.charge > 0) { const M = R.m.f.root.matrix, m = R.m.f.muzzle, pu = .8 + .2 * Math.sin(now * 14); c.save(); c.globalCompositeOperation = 'lighter'; for (const [x, r, a] of [[4.4, 7, .55], [11, 8, .30], [17, 9, .34], [23, 11, .5]]) glowAt(V3(...m.at(x, 5)).applyMatrix4(M), r * (.6 + .5 * Mw.charge), a * Mw.charge * pu, '185,140,255'); if (view.name === 'bore') { const u = ease(t / view.dur), z = V3(...R.muz); FX.stamp(G, FX.glow(PALE, 1), z.addScaledVector(V3(...R.aim), .5), 1.6 + 5 * u * u, .5 + .5 * u); glowAt(z, 20 * u, .7 * u, VIO); } c.restore(); c.globalAlpha = 1; }
  if (R.bolt) bolt(G, R.bolt); if (fl > .02 && R.from && T < .3) { c.save(); c.globalCompositeOperation = 'lighter'; FX.stamp(G, FX.glow(VIO, 1), V3(...R.from), 60 * fl + 10, fl); c.restore(); c.globalAlpha = 1; shards(G, R.from, T + .02, 30, 3, nrm(sub(R.hole0, R.from)), 380, .3, 1.0); }
  if (T > .2 && T < 4 && R.muz && view.name !== 'burn') rise(G, R.muz, T - .2, .5 * (1 - ease((T - 2.6) / 1.4)));
  if (T > IMP) { const u = T - IMP; if (u < .9) { c.save(); c.globalCompositeOperation = 'lighter'; FX.stamp(G, FX.glow(PALE, 1), V3(...R.hole0), 74 * Math.exp(-u * 9) + 8, Math.exp(-u * 4)); c.restore(); c.globalAlpha = 1; const n = nrm(sub(R.from, R.hole0)); ring(G, R.hole0, n, 10 + 210 * (1 - Math.exp(-u * 5)), .8 * Math.exp(-u * 6), .8); ring(G, R.hole0, n, 4 + 120 * (1 - Math.exp(-u * 5)), .6 * Math.exp(-u * 7), .6); shards(G, R.hole0, u, 60, 41, [-.1, .25, -.8], 330, .5, 1.6); }
    if (R.k) leaving(G, R.k, u - .25, 2.6); FX.wound(G, R.burn, u); if (R.k && u > .25) rise(G, R.hole, u, 1); }
  if (wh > .01) { c.globalCompositeOperation = 'source-over'; c.globalAlpha = reduceMotion ? wh * .25 : wh; c.fillStyle = '#efe6ff'; c.fillRect(0, B.y0, w0, h0); c.globalAlpha = 1; }
  c.restore(); film.shot = view.name; film.n++; film.ms += (performance.now() - t0 - film.ms) * .1; film.at = { p: v3(P), t: q.t, T, hole: R.hole, k: R.k && { C: v3(R.k.chest), P: v3(R.k.pel), H: v3(R.k.head) }, m: R.m && { C: v3(R.m.chest), H: v3(R.m.head) }, muz: R.muz, talk, burn: !!R.burn };
  return { glow: .55, col: '#c9b2ff', finish: {} }; }
// how much of the view's own dark corners is drawn while it is up: little, and all of it by the time the fall has him (sk_underui.js)
export const corners = () => UFILM.view && UFILM.view.name === 'over' ? lerp(.2, 1, ease((S.t - UFILM.view.t0 - .4) / (UFILM.view.dur - .4))) : .2;   /* global UFILM */
