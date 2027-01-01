// The guests at the ball that nobody sent a picture of (his word, 30 December 2026: new guests made from all the others, and no two alike): each is put together from parts that were cut after the
// ones who have a picture: a body, a front, sleeves, a skirt or a coat, what goes over it, a belt, a jewel, hair, ears, a face and a mask (made_w.js, made_m.js, made_h.js), in cloths and colors of
// their own (made_pic.js). Who they are is DRESS.made (sk_ballroom.js), a line each.
//
// Every part is made once, whole and for far off, and all of them lie in one long list of points. Somebody is only a list of which of its triangles are theirs, so a hundred people more cost little more room
// than their parts do, and each of them is one thing to draw. What each wears, where they stand and how their face differs from the one it is made on is a row of a small picture (folk).
import * as THREE from 'three';
import { Kit, addFace, faceOf, RIM, SHAPED, rest, B } from './guests.js';
import { MIX } from './faces_new.js';
import { PAT, NECK, HEM, weaves, folkPics, here, dropPics } from './made_pic.js';
import { WOMEN } from './made_w.js';
import { MEN } from './made_m.js';
import { HEADS } from './made_h.js';
import { cl, lin } from './shape.js';
/* global DRESS */
const COLS = 18, MOST = 160, LADIES = ['slate', 'olive', 'red', 'viper', 'koi', 'orchid', 'princess', 'beetle', 'peacock', 'moth', 'jade', 'damask', 'copper', 'petrol', 'rose', 'taupe'], LORDS = ['brown', 'plum', 'navy', 'cobra', 'peony', 'prince', 'magpie', 'stag', 'pheasant', 'envoy', 'fox', 'brick', 'cape', 'robe', 'moss', 'teal', 'grey'];
// The faces: two of the measured ones mixed, and drawn a third further from the average than that comes to. All round its edge each is the average, so that anybody's hair and ears fit every one of them
export function newFaces() { if (SHAPED.mm) return; for (const [s, L] of [['m', LORDS], ['w', LADIES]]) { const n = faceOf(L[0]).length, M = new Float32Array(n); for (const k of L) faceOf(k).forEach((v, i) => { M[i] += v / L.length; }); addFace(s + 'm', M);
    const W = Array.from({ length: n / 3 }, (_, i) => { let d = 9; for (const j of RIM) d = Math.min(d, Math.hypot(M[i * 3 + 1] - M[j * 3 + 1], M[i * 3 + 2] - M[j * 3 + 2])); const t = cl(d / 2.4, 0, 1); return t * t * (3 - 2 * t); }); for (const k in MIX) if (k[0] === s) { const all = MIX[k].reduce((a, e) => a + e[1], 0), P = new Float32Array(n); for (const [f, w] of MIX[k]) faceOf(f).forEach((v, i) => { P[i] += v * w / all; }); addFace(k, P.map((v, i) => M[i] + 1.35 * (v - M[i]) * W[Math.floor(i / 3)])); } } }
const PARTS = (n, kit) => { const b = n.slice(2), f = n[1] !== '.' ? null : n[0] === 'w' ? WOMEN[b] : MEN[b]; if (f) f(kit); else if (n.includes(':')) { const [k, ...o] = n.split(':'); HEADS[k](kit, ...o); } else throw new Error('no part ' + n); };
// ---------- the long list ----------
class Lib { constructor(lite) { this.lite = lite; this.parts = new Map(); this.p = []; this.n = 0; this.geo = null; }
  add(name) { if (this.parts.has(name)) return; const k = new Kit(this.lite); PARTS(name, k); const n = k.p.length / 3, q = { at: this.n, n, idx: Uint32Array.from(k.i), P: Float32Array.from(k.p), N: Int8Array.from({ length: n * 4 }, (_, i) => i % 4 < 3 ? Math.round(cl(k.n[(i >> 2) * 3 + i % 4], -1, 1) * 127) : 0), B: Uint8Array.from(k.b), W: Uint8Array.from(k.w, v => Math.round(v * 255)), L: Float32Array.from(k.l), U: Int16Array.from(k.u, v => Math.round(cl(v, -1, 1) * 32767)), F: k.f && Uint16Array.from(k.f) }; this.n += n; this.parts.set(name, q); this.p.push(q); if (this.geo) this.join(); }
  join() { const all = (k, T, z) => { const a = new T(this.n * z); for (const q of this.p) a.set(q[k] || new T(q.n * z), q.at * z); return a; }, A = this.geo || {}, at = (n, T, k, z, norm, C = THREE.BufferAttribute) => { A[n] = new C(all(k, T, z), z, norm); }; at('position', Float32Array, 'P', 3); at('normal', Int8Array, 'N', 4, true); at('bi', Uint8Array, 'B', 4); at('bw', Uint8Array, 'W', 4, true); at('look', Float32Array, 'L', 4, false, THREE.Float16BufferAttribute); at('uv', Int16Array, 'U', 2, true); if (!this.lite) at('fw', Uint16Array, 'F', 4); this.geo = A; }
  // somebody's triangles
  of(names, who) { const Q = names.map(n => this.parts.get(n)), I = new Uint32Array(Q.reduce((a, q) => a + q.idx.length, 0)); let o = 0; for (const q of Q) for (let i = 0; i < q.idx.length; i++) I[o++] = q.idx[i] + q.at; const g = new THREE.InstancedBufferGeometry(); for (const n in this.geo) g.setAttribute(n, this.geo[n]); g.setAttribute('who', new THREE.InstancedBufferAttribute(new Float32Array([who]), 1)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.instanceCount = 1; return g; } }
// ---------- who they are ----------
// a line of DRESS.made: whether a man or a woman; the parts; the face, the mask's shape and what is painted on it; the cloths (theirs, the second, what is over it) and what each is (0 as it is, 1 satin, 2 velvet, 4 silk);
// the neck and the hem of a gown; the colors; how the face differs
const read = d => { const [r, parts, face, mask, cloth, stuff, edge, cols, warp] = d.slice(-9), c = cols.split(' '), num = s => s.split(' ').map(Number), [shape, paint] = mask.split(' '), [neck, hem, deep] = edge ? edge.split(' ') : [], pats = cloth.split(' ').map(n => PAT[n]); return { r, w: r === 'w' ? 1 : 0, parts: [...parts.split(' ').map(n => /:/.test(n) ? n.replace(/^(\w):/, `$1:${r}:`) : r + '.' + n), `face:${face}`, ...(shape && shape !== '-' ? [`mask:${face}:${shape}`] : [])], paint: +paint || 0, pats, stuff: num(stuff), neck: NECK[neck] || 0, hem: HEM[hem] || 0, deep: +deep || 0, cols: c.map(lin), warp: num(warp) }; };
export class Folk { constructor(raw, VS, FS, u) { this.data = new Float32Array(COLS * MOST * 4); this.tex = new THREE.DataTexture(this.data, COLS, MOST, THREE.RGBAFormat, THREE.FloatType); this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter; const h = [false, true].map(f => rest(f).head); this.u = Object.assign({}, u, { map: { value: null }, weaves: { value: null }, folk: { value: this.tex }, heads: { value: [new THREE.Vector4(...h[0], 1.05), new THREE.Vector4(...h[1], 1)] } }); this.m = raw('#define MADE\n' + VS, `#define MADE\n#define HANGL ${(rest(true).P[1] - .5).toFixed(2)}\nprecision highp sampler2DArray;\n` + FS, this.u, { side: THREE.DoubleSide }); this.libs = [new Lib(false), new Lib(true)]; this.scene = new THREE.Group(); this.who = []; this.shown = []; }
  list() { if (this.src !== DRESS.made) { for (const w of this.who) for (const q of w.q) if (q) { this.scene.remove(q); q.geometry.setIndex(null); q.geometry.dispose(); } this.src = DRESS.made; this.who = (DRESS.made || []).map(d => Object.assign(read(d), { q: [null, null] })); this.jobs = null; this.shown = []; this.who.forEach((w, i) => this.wear(w, i)); } return this.who; }
  wear(w, i) { const D = this.data, o = i * COLS * 4, C = w.cols, put = (k, c, v) => { D.set([c[0], c[1], c[2], v], o + k * 4); }; const [cloth, second, trim, over, mask, hair, skin, gem, metal, iris, trousers, shoe, glove] = C; put(3, cloth, w.pats[0] || 0); put(4, second, w.pats[1] || 0); put(5, trim, w.hem); put(6, over, w.pats[2] || 0); put(7, mask, w.paint); put(8, hair, w.neck); put(9, skin, w.deep || 8); put(10, gem, w.stuff[0] || 0); put(11, metal, w.stuff[1] || 0); put(12, trousers || cloth, w.stuff[2] || 0); D.set(w.warp.slice(0, 4), o + 52); D.set(w.warp.slice(4, 8), o + 56); put(15, iris, w.w); put(16, shoe || [.02, .015, .012], 0); put(17, glove || skin, 0); }
  // true when all of them are there
  ready(ms = 9) { return this.make(ms) && here(); }
  // a part, or somebody, at a time, for so many milliseconds: true when there is no more to make
  make(ms) { if (this.src === DRESS.made && this.jobs && !this.jobs.length) return true; newFaces(); this.list(); if (!this.u.weaves.value) { this.u.weaves.value = weaves(); return false; } if (!this.u.map.value) { this.u.map.value = folkPics(); return false; } const t0 = performance.now(); if (!this.jobs) { const N = [...new Set(this.who.flatMap(w => w.parts))]; this.jobs = [...N.flatMap(n => [[0, n], [1, n]]), null, ...this.who.flatMap((_w, i) => [[2, i, 0], [2, i, 1]])]; }
    while (this.jobs.length) { const j = this.jobs.shift(); if (!j) for (const L of this.libs) L.join(); else if (j[0] < 2) { if (!this.libs[j[0]].geo || !this.libs[j[0]].parts.has(j[1])) this.libs[j[0]].add(j[1]); } else this.one(j[1], j[2]); if (performance.now() - t0 > ms) return !this.jobs.length; } return true; }
  one(i, far) { const w = this.who[i]; if (w.q[far]) return w.q[far]; const q = new THREE.Mesh(this.libs[far].of(w.parts, i), this.m); q.frustumCulled = false; q.visible = false; this.scene.add(q); return w.q[far] = q; }
  clear() { for (const q of this.shown) q.visible = false; this.shown.length = 0; }
  // set down where they are: which of them, and in what light
  put(i, far, e, on, v) { const w = this.who[i]; if (!w) return 0; const q = this.one(i, far ? 1 : 0); if (q.visible) return 0; const D = this.data, o = i * COLS * 4; D[o] = e.x; D[o + 1] = e.y; D[o + 2] = e.z; D[o + 3] = e.yaw; D[o + 4] = e.h; D[o + 5] = e.row; D[o + 6] = 0; D[o + 7] = on + (i % 17) * 2; D[o + 8] = v[0]; D[o + 9] = v[1]; D[o + 10] = v[2]; D[o + 11] = v[3]; q.visible = true; this.shown.push(q); this.tex.needsUpdate = true; return 1; }
  free() { for (const w of this.who) for (const q of w.q) if (q) q.geometry.dispose(); this.tex.dispose(); this.m.dispose(); dropPics(); } }
// what of it the shaders say (crowd.js)
export const MADE_VS = `in float who;uniform sampler2D folk;uniform vec4 heads[2];flat out vec4 vP,vQ;vec4 fk(int k){return texelFetch(folk,ivec2(k,int(who+.5)),0);}
#define iPos fk(0)
#define iA fk(1)
#define iL fk(2)
#define iC fk(3).rgb
#define iW fk(4).rgb
#define iT fk(5).rgb
#define iM fk(7).rgb
#define iH fk(8).rgb
#define iS fk(9).rgb
float gs(float x){return exp(-x*x);}
// how this face differs from the one it is made on: broader, narrower to the chin, a longer chin, a nose that stands out more; a heavier brow, fuller cheeks, eyes that slant, a broader mouth
vec3 warp(vec3 p){int s=int(fk(15).w+.5);vec4 h=heads[s],a=fk(13),b=fk(14);vec3 v=(p-h.xyz)/h.w;float fr=smoothstep(1.,6.,v.x),y=v.y,z=v.z,jw=smoothstep(-1.5,-8.,y)*step(-12.5,y);
 v.z*=1.+a.x+a.y*jw+b.w*gs((y+5.)/1.7)*fr;v.y+=a.z*smoothstep(-1.5,-9.,y)*step(-12.5,y);v.x+=fr*(a.w*gs(z/1.5)*gs((y+1.7)/2.1)+b.x*gs((y-2.7)/1.2)+b.y*gs((abs(z)-4.4)/1.9)*gs((y+2.6)/2.4));v.z+=sign(z)*b.y*.7*gs((abs(z)-5.)/2.)*gs((y+2.8)/2.4)*fr;v.y+=b.z*(abs(z)-2.7)*gs((y-1.4)/2.2)*fr;return h.xyz+v*h.w;}`;
export const MADE_FS = `if(tl>16){vec2 q=vU*8.;float ly=tl==18?vP.y:tl==20?vP.z:vP.x;if(tl==19)q=vU*vec2(2.125,3.525);if(tl==21)q=vec2(vU.x*8.,vU.y*HANGL/16.);if(ly>11.5)q*=.5;
  if(tl==22){vec4 t=texture(map,(vec2(mod(vQ.w,8.)*256.,1536.+floor(vQ.w/8.+.01)*128.)+3.+vU*vec2(250.,122.))/2048.);c=mix(c,vT,t.r)*t.g*2.;}
  else{vec2 w=texture(weaves,vec3(q,ly)).rg;c=mix(c,vT,min(1.,w.r*2.))*w.g*2.;
   if(tl==21){float h=(1.-vU.y)*HANGL/vQ.y;vec2 b=texture(weaves,vec3(vU.x*64./vQ.y,1.-clamp(h,0.,1.),vQ.x)).rg;if(vQ.x>.5&&h<1.)c=mix(c,vT,min(1.,b.r*2.))*b.g*2.;}
   if(tl==19){vec2 t=texture(weaves,vec3(clamp(vU,.004,.996),vP.w)).rg;c=mix(mix(c,vT,min(1.,t.r*2.)),vS,smoothstep(.62,.92,t.r))*t.g*2.;if(t.r>.90){al=.872;mt=0.;id=19.;}}}}`;
void B;
