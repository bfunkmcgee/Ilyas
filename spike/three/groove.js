// The groove band that comes up on the lift, from his five pictures of 31 December 2026 (docs/art/README.md, "The groove band"): five desert elves. What they share is here: the pictures they wear, the
// material they are drawn with, their skin (Ilyas's black, as Sorrel's is), heads, eyes, teeth, bare arms, and a hand made as it holds what it plays. The men are in groove_m.js, the women in groove_w.js, what
// they play in groove_gear.js. Each is made standing as in his picture; at the ball they are given what they play, and what is theirs only there or only in the picture says so (PLAYED, STOOD).
import * as THREE from 'three';
import { rng } from './model.js';
import { add, sub, mul, nrm, cross, dot, len, madd, mix, cl, lerp, ease, TAU } from './shape.js';
import { B, SLOT as K, PLAYS, HELD, Kit, Head, along, steps, addFace, faceOf } from './guests.js';
import { stance, smooth, through, hand } from './standouts.js';
import { frames } from './crowd.js';
import * as BD from './groove_data.js';
import { PAINTS } from './groove_pic.js';
/* global DANCE, crowdPose */
export const PI = Math.PI, D2 = PI / 180, bump = (x, a, b) => Math.exp(-(((x - a) / b) ** 2)), tri = x => Math.abs(((x % 2) + 2) % 2 - 1);
export const PLAYED = PLAYS.strum, STOOD = HELD;
// what a part is made of: 1 leather, 2 plain cloth, 3 satin, 4 wood and suede, 5 amber, 6 metal, 7 hair in ropes
export const LEATHER = 1, LINEN = 2, SATIN = 3, WOOD = 4, AMBER = 5, METAL = 6, ROPE = 7;
// ---------- the picture: places in it (groove_pic.js paints them). Some are light and dark only and take a colour (tile 1), some are in their own (tile 13). ropes go right across ----------
export const AW = 2048, AH = 1536, AT = { leather: [0, 0, 512, 512], linen: [512, 0, 384, 512], copper: [896, 0, 384, 512], brass: [1280, 0, 384, 512], pewter: [1664, 0, 384, 512], mesh: [0, 512, 256, 256], satin: [0, 768, 256, 256], walnut: [256, 512, 256, 512], keys: [512, 512, 768, 768], neckR: [1280, 512, 768, 96], neckD: [1280, 608, 768, 96], greek: [1280, 704, 768, 160], teeth: [1280, 864, 384, 160], iris: [1664, 864, 128, 128], disc: [1792, 864, 256, 256], smooth: [1280, 1024, 384, 256], stripe: [0, 1024, 512, 256], braid: [0, 1280, 2048, 124], loc: [0, 1408, 2048, 124] };
export const tx = (n, u, v) => { const [x, y, w, h] = AT[n]; return [(x + 3 + (w - 6) * cl(u, 0, 1)) / AW, (y + 3 + (h - 6) * cl(v, 0, 1)) / AH]; }, run = (n, u, v) => { const [, y, , h] = AT[n]; return [u, (y + 3 + (h - 6) * cl(v, 0, 1)) / AH]; };
// (the same cloth over a surface: so many units of it to a square)
export const over = (n, k = 26, kz = .55) => (_r, _c, p) => tx(n, tri((p[2] + p[0] * kz + 40) / k), tri((p[1] + 7) / k));
export const COPPER = { tile: 13, mat: METAL, uv: over('copper', 15) }, BRASS = { tile: 13, mat: METAL, uv: over('brass', 24) }, WIRE = { tile: 13, mat: METAL, uv: () => tx('smooth', .5, .08) };

// ---------- drawing ----------
export const FS = `precision highp float;in vec3 vN,vC,vT,vS,vP;in float vZ;in vec2 vU;flat in vec4 vI;flat in vec4 vL;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform sampler2D cloth,relief,skin;uniform float zAt,zR;uniform vec4 haze;
#define st(a,b,x) smoothstep(a,b,x)
// (sorrel.js has this: which way it faces once what stands up on it is counted)
vec3 stand(vec3 n,float h,float hx,float hy,float k){vec3 sx=dFdx(vP),sy=dFdy(vP),a=cross(sy,n),b=cross(n,sx);float t=dot(sx,a);return normalize(abs(t)*n-k*sign(t)*((hx-h)*a+(hy-h)*b)+1e-9*n);}
void main(){vec3 n=normalize(vN),c=vC;bool in_=!gl_FrontFacing;if(in_)n=-n;float al=vI.y,id=vI.x,mt=vI.z,glint=0.;int tl=int(vI.w+.5);bool hide=al<.9;vec2 dx=dFdx(vU),dy=dFdy(vU);vec3 n0=n;float light=0.;
#ifdef VEIL
 // the DJ's glasses: amber, his eyes behind them
 {float e=1.-abs(n.z),g=st(.955,.972,dot(n,vec3(-.40,.42,.81)))+.45*st(.965,.975,dot(n,vec3(.34,-.30,.89)));al=mix(.66,.94,pow(e,1.6));c*=1.+.35*st(-.5,.6,-n.y);c=mix(c,vec3(.98,.86,.62),min(1.,g)*.72);al=max(al,min(1.,g)*.8);c*=vL.rgb*vL.a;c*=min(1.,.62/max(c.r,max(c.g,c.b)));if(haze.w>0.)c=mix(haze.rgb,c,exp(vZ*haze.w));o0=vec4(c,al);o1=vec4(0.);return;}
#endif
 bool eye=mt>.005&&mt<.495,own=tl==13;
 if((tl==1||own)&&!eye){vec4 t=texture(cloth,vU,-.4);if(t.a<.5)discard;float h=texture(relief,vU).r;n=stand(n,h,texture(relief,vU+dx).r,texture(relief,vU+dy).r,mt>5.5&&mt<6.5?.62:mt>6.5?.34:mt>2.5&&mt<3.5?.50:mt>1.5&&mt<2.5?.36:.62);c*=t.rgb*(own?1.:2.);}
 else if(tl==1||own)c*=texture(cloth,vU,-.8).rgb*(own?1.:2.);
 else if(tl==12){vec3 t=texture(skin,vU,-.5).rgb;const vec2 e=vec2(3./3200.,3./640.);vec2 g=vec2(textureLod(skin,vU+vec2(e.x,0.),1.).g-textureLod(skin,vU-vec2(e.x,0.),1.).g,textureLod(skin,vU+vec2(0.,e.y),1.).g-textureLod(skin,vU-vec2(0.,e.y),1.).g)/(2.*e);n=stand(n,0.,dot(g,dx),dot(g,dy),.95);n=normalize(vec3(n.xy*1.15-vec2(.05,.06),n.z));light=t.r;}
 float d=dot(n,vec3(.40,.52,.755));
 if(hide&&!eye&&(tl==12||id<19.5&&vC.r<.30)){
  // their skin is made as Ilyas's is (COL.skin, model.js): one plum black, flat, which the ink cuts in three by the light; the lines of a face are drawn on it
  float sh=min(1.,vC.r/max(vS.r,.02));if(tl!=12&&sh>.3)sh=mix(.42,1.,st(.60,.65,sh));c=vS*1.163*sh;al=1.;if(tl==12)c*=(1.-.52*min(1.,light/.45))*(1.-.80*st(.50,.74,light));}
 else if(eye);
 else if(mt<.5);
 else if(mt<1.5){c*=.46+.28*st(-.08,.08,d)+.26*st(.32,.46,d)+.26*st(.68,.78,d)+.58*st(.90,.95,d);}
 else if(mt<2.5)c*=.54+.26*st(-.10,.08,d)+.22*st(.32,.48,d)+.16*st(.74,.84,d);
 else if(mt<3.5)c*=.52+.28*st(-.06,.12,d)+.26*st(.36,.50,d)+.28*st(.72,.82,d)+.34*st(.90,.95,d);
 else if(mt<4.5)c*=.56+.24*st(-.08,.10,d)+.22*st(.36,.52,d)+.18*st(.78,.86,d);
 else if(mt<5.5){float y=dot(n,vec3(-.35,-.55,.70));c*=d>.62?.86:d>.1?.66:.48;c+=vec3(.46,.20,.03)*st(.50,.95,y);glint=max(st(.945,.965,d),.5*st(.96,.975,dot(n,vec3(-.45,.45,.77))));}
 else if(mt<6.5){float y=n.y*.8+n.x*.5;c*=y>.62?1.46:y>.22?1.14:y>-.18?.84:y>-.55?.56:.86;glint=.85*st(.92,.945,d);}
 else c*=.58+.30*st(-.12,.12,d)+.22*st(.40,.54,d)+.18*st(.78,.86,d);
 if(in_&&!hide)c*=.46;
 c*=vL.rgb*vL.a;float most=eye?.80:hide?.60:id>23.5?.62:mt>4.5&&mt<6.5?.66:.60;c*=min(1.,most/max(c.r,max(c.g,c.b)));c=mix(c,vec3(.95,.82,.68)*min(1.,vL.a),glint);
 if(haze.w>0.)c=mix(haze.rgb,c,exp(vZ*haze.w));if(!hide)n=normalize(mix(n0,n,.7));o0=vec4(c,al);o1=vec4(n.xy*.5+.5,id/127.,clamp((vZ-zAt)/zR+.5,0.,1.));}`;

// ---------- a head ----------
const DOME = { drum: 10.4, bass: 10.2, lead: 10.2, rhy: 10.6, dj: 10.8 }, ORDER = ['drum', 'bass', 'lead', 'rhy', 'dj'], MW = 360, MH = 180, OX = -.4, OY = .8, SOFT = new Map();
const un16 = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return new Int16Array(a.buffer); }, cub = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
// (the measured face is flat between its points, which shows where the light is cut in planes: its map is smoothed a little)
function soft(name, M) { if (SOFT.has(name)) return SOFT.get(name); let A = M; for (let k = 0; k < 3; k++) { const Z = new Float32Array(A.length), Y = new Float32Array(A.length); for (let j = 0; j < MH; j++) for (let i = 0; i < MW; i++) { const g = q => A[j * MW + (i + q + MW) % MW]; Z[j * MW + i] = (g(-1) + 2 * g(0) + g(1)) / 4; } for (let j = 0; j < MH; j++) for (let i = 0; i < MW; i++) { const g = q => Z[cl(j + q, 0, MH - 1) * MW + i]; Y[j * MW + i] = (g(-1) + 2 * g(0) + g(1)) / 4; } A = Y; } for (let j = 0; j < MH; j++) { const e = Math.abs((j + .5) / MH - .5) * 180, k = ease((e - 58) / 24); if (k <= 0) continue; let m = 0; for (let i = 0; i < MW; i++) m += A[j * MW + i] / MW; for (let i = 0; i < MW; i++) A[j * MW + i] = lerp(A[j * MW + i], m, k); } // (and the measured one ends at his forehead: over that it is a dome, from as far out as he is at thirty degrees up to its top)
  { const T = DOME[name], j0 = Math.round((30 / 180 + .5) * MH), e0 = 30 * D2; for (let i = 0; i < MW; i++) { const r0 = A[j0 * MW + i], k = 1 - (r0 * Math.sin(e0) / T) ** 2.4, w = r0 * Math.cos(e0) / k ** (1 / 2.4); for (let j = j0 - 7; j < MH; j++) { const e = ((j + .5) / MH - .5) * PI, q = (Math.max(0, Math.cos(e) / w) ** 2.4 + (Math.sin(e) / T) ** 2.4) ** (-1 / 2.4); A[j * MW + i] = lerp(A[j * MW + i], q, ease((e / D2 - 22) / 20)); } } }
  SOFT.set(name, A); return A; }
export class Face extends Head { constructor(kit, R, name, k, on = 'plain') { const id = 'band_' + name; if (!Face.has.has(name)) { const q = un16(BD.SHAPE[name]); addFace(id, Float32Array.from(q, v => v / 200)); Face.has.add(name); } super(kit, R, id, k, on); this.name = name; this.S = soft(name, this.M); this.P = faceOf(id); this.pt = i => [this.P[i * 3], this.P[i * 3 + 1], this.P[i * 3 + 2]]; }
  far(az, el) { const M = this.S, x = (az / TAU + .5) * MW - .5, y = (el / PI + .5) * MH - .5, a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, g = (i, j) => M[cl(j, 0, MH - 1) * MW + (i % MW + MW) % MW], q = k => cub(g(a - 1, k), g(a, k), g(a + 1, k), g(a + 2, k), u); return cub(q(b - 1), q(b), q(b + 1), q(b + 2), v); }
  raw(az, el, up = 0) { const r = this.far(az, el) + up; return [OX + Math.cos(el) * Math.cos(az) * r, OY + Math.sin(el) * r, Math.cos(el) * Math.sin(az) * r]; }
  high(az, y, up = 0) { let e = Math.atan2(y - OY, 7); for (let i = 0; i < 7; i++) e = Math.asin(cl((y - OY) / (this.far(az, e) + up), -.985, .985)); return this.raw(az, e, up); }
  // on the front of it: how far to the right, how high, how far off
  onF(z, y, up = 0) { return this.at(this.front(z, y, up)); } }
Face.has = new Set();
// all of the skin of it, round to the back and over the top
export function faceOn(h) { const { kit } = h, lite = kit.lite, cn = lite ? 20 : 92, rn = lite ? 14 : 80, k = ORDER.indexOf(h.name), el = v => v < .08 ? lerp(-80, -56, v / .08) : v < .72 ? lerp(-56, 16, (v - .08) / .64) : lerp(16, 89.4, (v - .72) / .28), az = u => { const s = u * 2 - 1; return PI * Math.sign(s) * (.62 * Math.abs(s) ** 1.6 + .38 * Math.abs(s) ** 3.4); };
  kit.sheet(steps(rn, v => steps(cn, u => h.on(az(u), el(v) * D2))), { b: h.b, slot: K.skin, id: 'face', tile: 12, wrap: true, out: (_r, _c, p) => sub(p, h.o), uv: (_r, c, p) => { const q = mul(sub(p, h.o), 1 / h.k), back = c === 0 || c === cn, t = back ? (c ? 1 : -1) : cl(Math.atan2(q[2], q[0] + .4) / 1.75, -1, 1); return [(k + cl(.5 - (1.35 * t - .35 * t * t * t) / 2, .004, .996)) / 5, cl((10 - q[1]) / 20, .004, .996)]; } }); }
const UPR = [[33, 246, 161, 160, 159, 158, 157, 173, 133], [263, 466, 388, 387, 386, 385, 384, 398, 362]], LOW = [[33, 7, 163, 144, 145, 153, 154, 155, 133], [263, 249, 390, 373, 374, 380, 381, 382, 362]];
// the eyes on their own balls (as Sorrel's: sorrel.js, eyesOn). o: white: what the white of it is; r: how big the amber is; look: how far to his right and up; lid: how heavy the upper lid's line is
export function eyesOn(h, o = {}) { const { kit } = h, lite = kit.lite, n = lite ? 5 : 16; for (const s of [0, 1]) { const g = s ? -1 : 1, V = L => L.map(i => { const p = h.pt(i); return [p[2], p[1]]; }), U = V(UPR[s]), D = V(LOW[s]), z0 = U[0][0], z1 = U[8][0], lid = (L, z) => { const f = q => (q - z0) / (z1 - z0), t = cl(f(z), 0, 1); return along(L.map(([a, b]) => [f(a), b]), t)[0]; }, Z = t => lerp(z0, z1, t), dn = z => lid(D, z), up = z => lid(U, z) + (o.wide || 0) * Math.sin(cl((z - z0) / (z1 - z0), 0, 1) * PI) ** .7, zc = Z(.5), yc = (up(zc) + dn(zc)) / 2, rz = Math.abs(z1 - z0) / 2, ball = (z, y) => .30 * Math.max(0, 1 - ((z - zc) / rz) ** 2) * (1 - .3 * ((y - yc) / 1.2) ** 2), P = (z, y, q = 0) => h.onF(z, y, ball(z, y) + q - .02), q = { b: h.b, id: 'face', out: () => [1, 0, .25 * g] }, put = (R, m) => kit.sheet(R, Object.assign({}, q, m));
    if (lite) { put([steps(n, t => P(Z(t), up(Z(t)) + .15, .1)), steps(n, t => P(Z(t), dn(Z(t)) - .1, .1))], { slot: K.topaz, sh: 1.15, mat: .3 }); continue; }
    put(steps(7, k => steps(n, t => P(Z(t), lerp(up(Z(t)) + .04, dn(Z(t)) - .04, k)))), { slot: o.white ?? K.eye, mat: .10, sh: (r, c) => (o.whiteSh || 1) * (.98 - .42 * Math.abs(c / n * 2 - 1) ** 2.4) * (1 - .30 * (1 - r / 7) ** 2) });
    const mz = Z(.50) + (o.look ? o.look[0] : .02 * g), H = up(mz) - dn(mz), R0 = o.r || .66, my = dn(mz) + Math.max(.34, H * .52) + (o.look ? o.look[1] : 0), cn = 26, disc = steps(4, k => steps(cn, t => { const a = t * TAU, z = mz + Math.cos(a) * R0 * k, y = my + Math.sin(a) * R0 * k; return [z, cl(y, dn(z) - .02, up(z) + .02)]; })); put(disc.map(r => r.map(([z, y]) => P(z, y, .01))), { slot: K.white, mat: .16, sh: 1, tile: 13, wrap: true, uv: (r, c) => { const a = c / cn * TAU, k = r / 4; return tx('iris', .5 + Math.cos(a) * k * .5, .5 - Math.sin(a) * k * .5); } });
    { const lx = mz - .20, ly = Math.min(my + .24, up(mz) - .16); put([[-.09, .08], [-.09, -.06]].map(([a, y]) => [a, -a].map(z => P(lx + z, ly + y, .02))), { slot: K.white, sh: 1.25, mat: .24 }); }
    put([steps(n, t => P(Z(t), up(Z(t)) + .03, .015)), steps(n, t => { const z = Z(t); return P(z, Math.max(dn(z), up(z) - .20 * Math.sin(cl(t, .02, .98) * PI)), .015); })], { slot: K.jet, sh: .8, mat: .21 });
    const line = (f, u, r, m) => kit.tube(steps(n, t => { const zz = Z(cl(lerp(-.05, 1.03, t), 0, 1)); return P(Z(lerp(-.05, 1.03, t)), f(zz), u); }), r, Object.assign({ b: h.b, id: 'face', least: 4 }, m), 6, 3, [0, 1, 0]), heavy = o.lid || 1;
    line(z => up(z) + .17, -.02, t => (.05 + .12 * Math.sin(cl(t, .02, .98) * PI) ** .6) * heavy + .02, { slot: K.skin, sh: .9 }); line(z => up(z) + .02, .08, t => .035 + .035 * Math.sin(t * PI), { slot: K.jet, sh: .35 }); line(z => dn(z) - .04, .05, t => .02 + .05 * Math.sin(cl(t, .02, .98) * PI) ** .7, { slot: K.skin, sh: .8 }); } }
// an open mouth: the dark in it and his teeth. rows: [where a row of them begins and ends, down the mouth, and from what height of the picture to what: the upper row is its upper half]
const INU = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308], INL = [78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308];
export function mouthOn(h, rows) { const { kit } = h, f = L => L.map(i => { const p = h.pt(i); return [p[2], p[1]]; }), U = f(INU), D = f(INL), n = kit.lite ? 5 : 24, m = kit.lite ? 1 : 9, z0 = U[0][0], z1 = U[10][0], at = (L, t) => { const g = q => (q - z0) / (z1 - z0); return along(L.map(([a, b], i) => [i === 0 ? 0 : i === 10 ? 1 : g(a), b]), t)[0]; }, P = (t, v, up) => { const e = lerp(.015, .985, t); return h.onF(lerp(z0, z1, e), lerp(at(U, e) - .02, at(D, e) + .02, v), up); }, q = { b: h.b, id: 'face', out: () => [1, 0, 0] };
  kit.sheet(steps(m, v => steps(n, t => P(t, v, .22))), Object.assign({ slot: K.jet, sh: .55, mat: .10 }, q)); for (const [a, b, v0, v1, w = 1] of rows) kit.sheet(steps(m, v => steps(n, t => P(lerp(.5 - w / 2, .5 + w / 2, t), lerp(a, b, v), .26))), Object.assign({ slot: K.white, tile: 13, mat: .20, sh: (_r, c) => 1 - .38 * Math.abs(c / n * 2 - 1) ** 2.6, uv: (r, c) => tx('teeth', c / n, lerp(v0, v1, r / m)) }, q)); }

// an ear: a leaf between two edges, the upper one and the lower one, from the side of his head to a point (places of the right one); hollow by his cheek, its rim turned over, a ridge up it. face: the way
// it looks; deep: how hollow
export function earOn(h, U, D, o = {}) { const { kit } = h, lite = kit.lite, n = lite ? 5 : 26, m = lite ? 3 : 14, ln = (P, t) => along(P.map((p, i) => [i / (P.length - 1), ...p]), t), deep = o.deep || 1; h.ear = [];
  for (const s of [1, -1]) { const fc = nrm([(o.face || [.85, .12, .5])[0], (o.face || [.85, .12, .5])[1], (o.face || [.85, .12, .5])[2] * s]), P = steps(n, t => steps(m, v => { const p = mix(ln(U, t), ln(D, t), v), k = (1 - t) ** .6, low = bump(t, .20, .20), d = deep * (-1.25 * low * bump(v, .48, .26) - .38 * bump(v, .30, .10) * bump(t, .55, .30) + .42 * bump(v, .52, .10) * bump(t, .46, .30)) + .44 * (bump(v, .05, .07) + bump(v, .95, .07)) * Math.min(1, k * 1.4) + .5 * low * bump(v, .80, .07); return h.at(madd([p[0], p[1], p[2] * s], fc, d)); })), sk = { b: h.b, slot: K.skin, id: 'skin' };
    kit.sheet(P, Object.assign({ out: () => fc, sh: (q, c) => { const v = c / m, t = q / n; return lite ? 1 : 1 - .75 * bump(v, .46, .20) * bump(t, .20, .20) * deep - .55 * bump(v, .29, .07) * bump(t, .55, .30); } }, sk)); kit.sheet(P.map(q => q.map((p, c) => madd(p, fc, -.50 * Math.sin(cl(c / m, .02, .98) * PI) - .10))), Object.assign({ out: () => mul(fc, -1) }, sk)); h.ear[s > 0 ? 0 : 1] = (t, v, d = .3) => h.at(madd([0, 0, 0], [1, 1, s].map((e, i) => mix(ln(U, t), ln(D, t), v)[i] * e), 1, fc, d)); } }

// ---------- a bare arm ----------
// T: [how far down it, half as wide from before to behind, half as wide from side to side]; mus: how much muscle there is
export function bareArm(kit, M, i, T, mus = 1, o = {}) { const { R, J } = M, s = i ? -1 : 1, S = add(R.sh[i], [0, .4, s * (o.out ?? .4)]), E = J.E[i], H = R.H[i], fd = nrm(sub(H, E)), Q = smooth([S, E, madd(H, fd, -2.4)], kit.lite ? 7 : 40, .22), n = kit.lite ? 7 : 22, m = Q.length - 1, k0 = Math.round((o.from || 0) * m);
  const ring = (p, T1, t, q = 1) => { const x = nrm(madd([1, 0, 0], T1, -T1[0])), y0 = cross(T1, x), y = y0[2] * s > 0 ? y0 : mul(y0, -1), [a, c] = along(T, t); return steps(n, u => { const e = u * TAU, co = Math.cos(e), si = Math.sin(e), b = kit.lite ? 0 : mus * (1.15 * bump(t, .27, .10) * Math.max(0, co) ** 1.5 + .95 * bump(t, .24, .13) * Math.max(0, -co * .85 - si * .2) ** 1.6 + .85 * bump(t, .07, .09) * Math.max(0, si) - .55 * bump(t, .17, .035) * Math.max(0, si) ** 2 + .80 * bump(t, .63, .075) * Math.max(0, si * .8 + co * .5) ** 1.5 + .55 * bump(t, .66, .10) * Math.max(0, -si * .7 + co * .4) - .3 * bump(t, .52, .03)); return madd(p, x, co * (a + b) * q, y, si * (c + b) * q); }); };
  const rows = []; Q.slice(k0).forEach((p, j) => { const k = j + k0, t = k / m, T1 = nrm(sub(Q[Math.min(m, k + 1)], Q[Math.max(0, k - 1)])); if (!k && !o.from) for (const [h, q] of kit.lite ? [[.6, .7]] : [[.96, .05], [.84, .48], [.55, .82], [.26, .96]]) rows.push(ring(madd(p, T1, -h * T[0][1]), T1, 0, q)); rows.push(ring(p, T1, t)); });
  kit.sheet(rows, Object.assign({ b: M.arm(i), slot: K.skin, id: 'skin', wrap: true }, o.as)); return { Q, E, H, fd, s, at: (t, a, d = 0) => { const k = cl(t, 0, 1) * m, j = Math.min(m - 1, Math.floor(k)), p = mix(Q[j], Q[j + 1], k - j), T1 = nrm(sub(Q[j + 1], Q[j])), x = nrm(madd([1, 0, 0], T1, -T1[0])), y0 = cross(T1, x), y = y0[2] * s > 0 ? y0 : mul(y0, -1), [q, c] = along(T, t); return madd(p, x, Math.cos(a) * (q + d), y, Math.sin(a) * (c + d)); } }; }
// a band round an arm: rows of [how far down, how far off it]
export const bandOn = (kit, M, i, A, rows, o, n = 26, wave) => kit.sheet(rows.map(([t, d]) => steps(kit.lite ? 8 : n, u => A.at(t + (wave ? wave(u * TAU, t) : 0), u * TAU, d))), Object.assign({ b: M.arm(i), wrap: true }, o));

// ---------- what is made as it is held ----------
// f (kit, pose, its bones) makes something where it is when somebody plays; it is set down where that bone is in the pose he is made in, so that it is there when he plays
export function inPlay(kit, M, kind, bone, f, prop = PLAYED) { const play = crowdPose(kind, DANCE.HOUSE[M.fem ? 'w' : 'm'], 0, 0, 0), F0 = frames(play), F1 = frames(M.R), k2 = new Kit(kit.lite), [X0, Y0, Z0, O0] = F0[bone], [X1, Y1, Z1, O1] = F1[bone]; f(k2, play, F0); const go = (v, o) => { const a = dot(v, X0), b = dot(v, Y0), c = dot(v, Z0); return [0, 1, 2].map(i => X1[i] * a + Y1[i] * b + Z1[i] * c + o[i]); }, at = kit.p.length / 3, N = k2.p.length / 3;
  for (let i = 0; i < N; i++) { kit.p.push(...go(sub(k2.p.slice(i * 3, i * 3 + 3), O0), O1)); kit.n.push(...go(k2.n.slice(i * 3, i * 3 + 3), [0, 0, 0])); kit.b.push(bone, 0, 0, 0); kit.w.push(1, 0, 0, 0); const l = k2.l.slice(i * 4, i * 4 + 4); kit.l.push(l[0], l[1], l[2], l[3] % 8 + 8 * prop); kit.u.push(k2.u[i * 2], k2.u[i * 2 + 1]); } for (const v of k2.i) kit.i.push(v + at); for (const v of k2.j) kit.j.push(v + at); return kit; }
// the hand he has while he plays, on the end of his forearm. f (pose, the way the forearm goes, where the wrist is) says how: as standouts.js, hand; more (kit, fingers, H, fd): what is in it
export const playHand = (kit, M, i, kind, f, more) => inPlay(kit, M, kind, i ? B.faL : B.faR, (k2, q, F) => { const H = q.H[i], fd = nrm(sub(H, F.J.E[i])), o = f(q, fd, H), G = hand(k2, i, Object.assign({ H, fore: fd, b: () => [[0, 1]] }, o)); if (o.nails && !kit.lite) nails(k2, G, o.nails, () => [[0, 1]]); if (more) more(k2, G, H, fd); });
export function nails(kit, G, L, b, o = {}) { for (const Q of G) { const a = Q[Q.length - 1], d = nrm(sub(a, Q[Q.length - 2])); kit.tube([madd(a, d, .2), madd(a, d, .55 + L * .5), madd(a, d, .5 + L)], t => lerp(.44, .06, t), Object.assign({ b, slot: K.jet, sh: .9, mat: LEATHER, id: 12, least: 4 }, o), 6, 1); } }
export const standHand = (kit, M, i, o) => { const H = M.R.H[i], G = hand(kit, i, Object.assign({ H, fore: nrm(sub(H, M.J.E[i])), as: { prop: STOOD } }, o)); if (o.nails && !kit.lite) nails(kit, G, o.nails, () => [[i ? B.faL : B.faR, 1]], { prop: STOOD }); };

// ---------- a trouser leg ----------
// from his hips to his foot: W [how far down, half as wide before, to the side]; fold (how far down, the way round); skip: where there is none of it
export const legB = (M, i, soft = 10) => { const Y = M.J.K[i][1], [t, s] = i ? [B.thL, B.shL] : [B.thR, B.shR]; return (_r, _c, p) => { const w = cl(.5 + (Y - p[1]) / soft, 0, 1), h = cl((p[1] - M.P + 7) / 9, 0, 1) * .6; return [[t, (1 - w) * (1 - h)], [s, w], [B.hip, h]]; }; };
export function leg(kit, M, i, W, g, o) { const { J, R } = M, A = R.A[i], s = i ? -1 : 1, Q = smooth([add(J.hip[i], [0, g.rise ?? 6, 0]), J.K[i], [A[0] + (g.fwd || 0), A[1] + (g.low ?? 0), A[2]]], kit.lite ? 7 : g.m || 36, .24), n = kit.lite ? 9 : g.n || 34, m = Q.length - 1, k0 = Math.round((g.from || 0) * m), k1 = Math.round(Math.min(1, W[W.length - 1][0]) * m), S = Q.slice(k0, k1 + 1).map((p, j) => { const t = (j + k0) / m, w = along(W, t); return steps(n, q => { const a = q * TAU, e = kit.lite ? 0 : g.fold(t, a); return [p[0] + Math.cos(a) * (w[0] + e) + (w[2] || 0), p[1] + (g.lift && !kit.lite ? g.lift(t, a) : 0), p[2] + Math.sin(a) * (w[1] + e) + (w[3] || 0) * s]; }); });
  kit.sheet(S, Object.assign({ b: legB(M, i, g.soft), id: i ? 5 : 3, wrap: true, bend: (p, q) => nrm(mix(q, nrm([p[0] / 12, 0, p[2] / 14]), ease((p[1] - M.P + 14) / 14))) }, o, o.uv ? { uv: (r, c, p) => o.uv((r + k0) / m, c / n, p) } : {}, o.sh && typeof o.sh === 'function' ? { sh: (r, c, p) => kit.lite ? 1 : o.sh((r + k0) / m, c / n * TAU, p) } : {})); return S; }
// the part of them round his hips: rows [height over the hips, half as wide before, to the side]
export const seat = (kit, M, rows, o) => kit.sheet(rows.map(([y, a, c]) => steps(kit.lite ? 12 : 40, t => [Math.cos(t * TAU) * a * (Math.cos(t * TAU) < 0 ? .95 : 1), M.P + y, Math.sin(t * TAU) * c])), Object.assign({ b: () => [[B.hip, 1]], id: 3, wrap: true }, o));
// a boot's leg, round the shin: rows [height over the sole, half as wide before, to the side, how far forward]; it goes with the shin, and with the foot under the ankle
export const bootB = (M, i) => { const F = M.R.A[i][1]; return (_r, _c, p) => { const w = cl((p[1] - F + 1.5) / 5, 0, 1); return [[i ? B.shL : B.shR, w], [i ? B.ftL : B.ftR, 1 - w]]; }; };
export function bootLeg(kit, M, i, rows, o, wave) { const A = M.R.A[i], K1 = M.J.K[i], F = A[1] - 3.06 * M.z - M.R.B.heel, n = kit.lite ? 8 : 30; const S = rows.map(([y, a, c, f = 0]) => { const Y = F + y, u = cl((Y - A[1]) / (K1[1] - A[1]), 0, 1), x = lerp(A[0], K1[0], u), z = lerp(A[2], K1[2], u); return steps(n, t => { const e = t * TAU, w = kit.lite || !wave ? [0, 0] : wave(y, e); return [x + f + Math.cos(e) * (a + w[0]), Y + w[1], z + Math.sin(e) * (c + w[0])]; }); }); kit.sheet(S, Object.assign({ b: bootB(M, i), wrap: true, id: 7 }, o)); return S; }
// a line of something laid on a body: places [height, the way round, off it]
export const lineOn = (M, P, n) => through(P.map(([y, a, d]) => [y, a, d]), n).map(([y, a, d]) => M.on(y, a, d));
export { stance, through, smooth };

// ---------- the pictures ----------
let made = null, late = null; const tex = (cv, one) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.anisotropy = 4; t.premultiplyAlpha = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; if (!one) t.wrapS = THREE.RepeatWrapping; return t; };
function paint() { const mk = k => { const cv = document.createElement('canvas'); cv.width = AW * k; cv.height = AH * k; const c = cv.getContext('2d'); c.fillStyle = '#808080'; c.fillRect(0, 0, cv.width, cv.height); c.scale(k, k); return [cv, c]; }, [A, c0] = mk(1), [E, e0] = mk(.5), r = rng(311); for (const n in AT) { const [x, y, w, h] = AT[n]; if (!PAINTS[n]) continue; for (const c of [c0, e0]) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(x, y); } PAINTS[n](c0, e0, w, h, r); c0.restore(); e0.restore(); } return { cloth: tex(A), relief: tex(E) }; }
// (their skin comes as a picture, which is there a moment later)
function skins() { const cv = document.createElement('canvas'); cv.width = 3200; cv.height = 640; const c = cv.getContext('2d'); c.fillStyle = '#008000'; c.fillRect(0, 0, 3200, 640); const t = tex(cv, true), im = new Image(); late = im; im.onload = () => { late = null; c.drawImage(im, 0, 0, 3200, 640); t.needsUpdate = true; }; im.onerror = () => { late = null; }; im.src = BD.SKIN; return t; }
export function pictures(one) { if (!made) { made = Object.assign(paint(), { skin: skins() }); if (one) return false; } return one ? !late : made; }
export const there = () => !late;
export function dropPictures() { if (made) { for (const k in made) made[k].dispose(); made = null; } }
void len;
