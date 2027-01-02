// The service door, from the ballroom's side of it (his, 1 January 2027: "make the security door on the ballroom side modeled in 3d for all scenes"): what the room's pictures had painted on
// flat faces, as one solid thing at the same measures (security and steel_leaf, docs/art/ballroom/room.py). A leaf of steel seven centimetres thick in a frame of riveted gun metal that goes
// through the wall; its window, wired, with the hallway's lamp behind it; the house's mark; the lever, and three bolts in its edge; louvres with blades; a brass plate to kick; its sign,
// the reader for a card and the eye over it. It is the same door from either side (his, the same night: "Make both sides uniform"): the leaf's two faces are one design, turned over, so
// the window goes right through it, and the hallway has the same frame round it. It swings both ways, and has a row of barrels on each face for it.
// The films have it in the room itself (Steel, built by hall.js). Side-on, where he walks about, it is a picture taken of the same thing in the page's own view (onPage): once while it is shut,
// and again for each moment it moves. The hallway, which is only ever seen side-on, has its own picture of it from behind, under its own lamps (WING).
import * as THREE from 'three';
import { HEAD, raw } from './set.js';
import { Bag } from './grand.js';
import { inkOf } from './figs.js';
import { MAXW, MAXH } from './ink.js';
import { TAU } from './shape.js';
/* global BALL, GB, WING */
const SD = BALL.doors.service, WD = WING.door, HW = SD.w / 2, H = SD.h, PX = -HW + .8, PZ = -.5;
// what a face is made of: 0 gun metal, 1 steel, 2 brass, 3 dark, 4 the hallway's light in the window, 5 a red lamp, 6 the sign's letters, 8 the ballroom's light in it, 9 bright steel
const M = { gun: 0, steel: 1, brass: 2, dark: 3, cold: 4, red: 5, sign: 6, amber: 8, bright: 9 };
const C = { gun: [.034, .035, .038], steel: [.136, .124, .117], brass: [.62, .36, .115], dark: [.006, .006, .007], cold: [.86, .94, 1], red: [1, .20, .15], sign: [.93, .90, .84], amber: [.95, .62, .18], bright: [.50, .51, .53] };
// ---------- the shapes ----------
// (x from its middle, y up, z out into the room from the wall's face)
class Kit extends Bag {
  // a slab with its edges taken off on the side that is looked at (s: 1 the room's, -1 the other)
  slab(x0, x1, y0, y1, z0, z1, c, m, s = 1) { const col = C[m], k = M[m], f = s > 0 ? z1 : z0, b = s > 0 ? z0 : z1, g = f - s * c, q = (P, o) => this.face(P, col, k, { out: o }); q([[x0 + c, y0 + c, f], [x1 - c, y0 + c, f], [x1 - c, y1 - c, f], [x0 + c, y1 - c, f]], [0, 0, s]);
    q([[x0, y0, g], [x1, y0, g], [x1 - c, y0 + c, f], [x0 + c, y0 + c, f]], [0, -1, s]); q([[x0, y1, g], [x1, y1, g], [x1 - c, y1 - c, f], [x0 + c, y1 - c, f]], [0, 1, s]); q([[x0, y0, g], [x0, y1, g], [x0 + c, y1 - c, f], [x0 + c, y0 + c, f]], [-1, 0, s]); q([[x1, y0, g], [x1, y1, g], [x1 - c, y1 - c, f], [x1 - c, y0 + c, f]], [1, 0, s]);
    q([[x0, y0, b], [x0, y1, b], [x0, y1, g], [x0, y0, g]], [-1, 0, 0]); q([[x1, y0, b], [x1, y1, b], [x1, y1, g], [x1, y0, g]], [1, 0, 0]); q([[x0, y0, b], [x1, y0, b], [x1, y0, g], [x0, y0, g]], [0, -1, 0]); q([[x0, y1, b], [x1, y1, b], [x1, y1, g], [x0, y1, g]], [0, 1, 0]); return this; }
  // a frame of four of them round an opening, w wide
  rim(x0, x1, y0, y1, w, z0, z1, c, m, s = 1) { this.slab(x0 - w, x0, y0 - w, y1 + w, z0, z1, c, m, s); this.slab(x1, x1 + w, y0 - w, y1 + w, z0, z1, c, m, s); this.slab(x0, x1, y1, y1 + w, z0, z1, c, m, s); this.slab(x0, x1, y0 - w, y0, z0, z1, c, m, s); return this; }
  flat(x0, x1, y0, y1, z, m, s = 1) { return this.face([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], C[m], M[m], { out: [0, 0, s] }); }
  bar(P, r, m, n = 8) { return this.rod(P, r, C[m], M[m], n); }
  // turned on a line out from the wall: [[how wide, how far out], ...]
  turn(x, y, L, m, n = 14, s = 1) { const P = []; for (let i = 0; i < L.length; i++) { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], dr = b[0] - a[0], dz = (b[1] - a[1]) * s, l = Math.hypot(dr, dz) || 1; P.push([...Array(n + 1)].map((_, j) => { const t = j / n * TAU, u = Math.cos(t), v = Math.sin(t); return [[x + u * L[i][0], y + v * L[i][0], L[i][1] * s], [u * dz / l * s, v * dz / l * s, -dr / l * s]]; })); } return this.net(P, C[m], M[m]); }
  rivet(x, y, z, r = 1.5, m = 'bright', s = 1) { return this.turn(x, y, [[r * 1.15, z], [r, z + r * .18], [r * .78, z + r * .62], [r * .42, z + r * .88], [.02, z + r * .96]].map(([a, b]) => [a, s > 0 ? b : z * -1 + (b - z)]), m, 9, s); }
  ring(x, y, r, t, z, m, n = 30) { return this.bar([...Array(n + 1)].map((_, i) => [x + Math.cos(i / n * TAU) * r, y + Math.sin(i / n * TAU) * r, z]), t, m, 7); }
}
// the letters of the sign: each a line or two in a box one high
const ABC = { S: [.60, [[.97, .80], [.80, .95], [.5, 1], [.20, .95], [.03, .77], [.14, .60], [.5, .51], [.86, .41], [.98, .23], [.80, .05], [.5, 0], [.20, .05], [.02, .20]]], E: [.54, [[1, 1], [0, 1], [0, 0], [1, 0]], [[0, .52], [.84, .52]]], R: [.58, [[0, 0], [0, 1], [.62, 1], [.92, .90], [1, .75], [.92, .59], [.62, .49], [0, .49]], [[.55, .49], [1, 0]]], V: [.62, [[0, 1], [.5, 0], [1, 1]]], I: [0, [[0, 0], [0, 1]]], C: [.62, [[.98, .80], [.80, .95], [.5, 1], [.20, .93], [.04, .72], [0, .5], [.04, .28], [.20, .07], [.5, 0], [.80, .05], [.98, .20]]] };
function word(B, s, y, h, z, t, gap) { const w = [...s].map(c => ABC[c][0] * h), all = w.reduce((a, b) => a + b, 0) + gap * (s.length - 1); let x = -all / 2; [...s].forEach((c, i) => { for (const L of ABC[c].slice(1)) { // (a square corner is two lines that meet, not a bent one)
  const P = L.map(([u, v]) => [x + u * w[i], y + v * h, z]), soft = L.length > 8; if (soft) B.bar(P, t, 'sign', 6); else if (c === 'R' && L.length > 2) { B.bar(P.slice(0, 2), t, 'sign', 6); B.bar(P.slice(1), t, 'sign', 6); } else for (let j = 1; j < P.length; j++) B.bar(P.slice(j - 1, j + 1), t, 'sign', 6); for (const p of [P[0], P[P.length - 1]].concat(soft ? [] : P.slice(1, -1))) B.turn(p[0], p[1], [[t, z - t * .2], [t * .95, z + t * .35], [t * .6, z + t * .8], [.02, z + t]], 'sign', 7); } x += w[i] + gap; }); }
// the frame, through the wall. up: how much higher its head is; m: which of its posts the bolts go into
function frame(B, up = 0, m = 1) { const o = HW, f = 9, b = -34;
  // the two posts and what lies on them: a face with its edges off, a step in to the opening, and the way through the wall
  for (const s of [-1, 1]) { const x = (p, q) => [Math.min(s * p, s * q), Math.max(s * p, s * q)]; B.slab(...x(o + 1.6, o + 16), 0, H + 16 + up, 0, f, .9, 'gun'); B.slab(...x(o, o + 1.7), 0, H, b, f - 2.2, .5, 'gun'); B.box([x(o + .2, o + 16)[0], 0, b], [x(o + .2, o + 16)[1], H + 16 + up, .1], C.gun, M.gun); for (const q of [4.6, 12]) for (let y = 12; y < H; y += 20) B.rivet(s * (o + q + .8), y, f); B.slab(...x(o + 16, o + 18), 0, H + 18 + up, 0, f + 1.1, .5, 'brass'); }
  B.slab(-o - 1.6, o + 1.6, H + 1.6, H + 16 + up, 0, f, .9, 'gun'); B.slab(-o, o, H, H + 1.7, b, f - 2.2, .5, 'gun'); B.box([-o, H + .2, b], [o, H + 16 + up, .1], C.gun, M.gun); for (let x = -45; x <= 45.1; x += 15) B.rivet(x, H + 10.4 + up / 2, f); B.slab(-o - 16, o + 16, H + 16 + up, H + 18 + up, 0, f + 1.1, .5, 'brass');
  // a lamp under the lintel, in a hood; the sill, ribbed
  B.slab(-o + 5, o - 5, H - 1.9, H + .1, 1.4, 7.6, .4, 'bright'); B.face([[-o + 6, H - 2, 2], [o - 6, H - 2, 2], [o - 6, H - 2, 7], [-o + 6, H - 2, 7]], C.cold, M.cold, { out: [0, -1, 0] }); B.face([[-o + 6, H - 2, 7.7], [o - 6, H - 2, 7.7], [o - 6, H - .7, 7.7], [-o + 6, H - .7, 7.7]], C.cold, M.cold, { out: [0, 0, 1] });
  B.box([-o, 0, -20], [o, .9, f + 1], C.steel, M.steel); for (let z = -17; z < f; z += 3.2) B.box([-o + 2, .9, z], [o - 2, 1.35, z + 1.1], C.bright, M.bright);
  // where its bolts go, in the post they go into
  const t = (x0, x1, y0, y1, z0, z1, k) => B.box([Math.min(m * x0, m * x1), y0, z0], [Math.max(m * x0, m * x1), y1, z1], C[k], M[k]); t(o - .35, o + .1, 60, 96, -4.4, 3.6, 'bright'); for (const y of [66, 78, 90]) t(o - .45, o - .2, y - 2.1, y + 2.1, -2.6, 1.8, 'dark'); return B; }
// what stands still on the ballroom's side: the frame, the sign, the reader, the eye. On the hallway's: the frame, as high as the plate that was there
function behind() { return frame(new Kit(), 8, -1).geo(); }
function still() { const B = frame(new Kit());
  // the sign
  B.slab(-42, 42, H + 24, H + 44, 0, 9.4, .5, 'gun'); B.rim(-41.6, 41.6, H + 24.6, H + 43.4, 2.4, 0, 11.6, .7, 'brass'); word(B, 'SERVICE', H + 28.4, 11.2, 9.7, .95, 3.3);
  // the reader: a box on the wall, a slot of light, two rings and a red eye in the middle of them
  const p = HW + 38; B.slab(p - 11, p + 11, 104, 138, 0, 7.6, .8, 'gun'); B.rim(p - 10.6, p + 10.6, 104.6, 137.4, 1.9, 0, 9.2, .6, 'brass'); B.slab(p - 8, p + 8, 128.6, 133.4, 7.4, 8.4, .3, 'dark'); B.slab(p - 7, p + 7, 129.8, 132.2, 8, 9, .2, 'red'); B.turn(p, 117, [[9.2, 7.5], [9, 8.2], [6.6, 8.2], [6.2, 7.7], [.02, 7.7]], 'dark', 22); B.ring(p, 117, 7.4, .95, 8.5, 'brass'); B.ring(p, 117, 4.4, .6, 8.4, 'bright', 24); B.turn(p, 117, [[1.7, 7.6], [1.5, 8.8], [.9, 9.5], [.02, 9.8]], 'red', 10);
  // the eye: a bracket, a dome hung from it, and its lamp
  const e = HW + 6; B.slab(e - 6, e + 6, 226, 232, 0, 14, .7, 'brass'); { const L = [[.02, 229.4], [7.4, 229.4], [7.6, 228], [7.4, 226], [6.8, 223], [4.6, 219.4], [2.2, 218.2], [.02, 218]], P = L.map(([r, y], i) => { const a = L[Math.max(0, i - 1)], c = L[Math.min(L.length - 1, i + 1)], dr = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dr, dy) || 1; return [...Array(17)].map((_, j) => { const t = j / 16 * TAU, u = Math.cos(t), v = Math.sin(t); return [[e + u * r, y, 15 + v * r], [-u * dy / l, dr / l, -v * dy / l]]; }); }); B.net(P, C.gun, M.gun); } B.turn(e + 2.4, 222.4, [[1.5, 20.6], [1.3, 21.8], [.02, 22.4]], 'red', 8);
  return B.geo(); }
// one face of the leaf: what is laid on the plate of it, whose own face is at z
function face(B, z, glass) { const o = HW - .5;
  // two panels of steel, laid on, with a screw at each corner
  for (const [y0, y1] of [[16, 66], [72, 148]]) { B.slab(-31, 31, y0, y1, z - .2, z + 1.5, 1, 'steel'); for (const s of [-1, 1]) for (const y of [y0 + 3.6, y1 - 3.6]) B.rivet(s * 27.4, y, z + 1.5, 1); }
  const q = z + 1.5;
  // the window: a deep frame, the wire in the glass, and the light of the hallway behind it
  B.rim(-21, -10, 87, 139, 3, q - .2, q + 1.9, .8, 'gun'); B.flat(-21, -10, 87, 139, q + .25, glass); for (const x of [-18.25, -15.5, -12.75]) B.bar([[x, 87, q + .6], [x, 139, q + .6]], .34, 'dark', 5); for (let y = 95.5; y < 138; y += 8.6) B.bar([[-21, y, q + .7], [-10, y, q + .7]], .34, 'dark', 5);
  // the house's mark
  B.turn(13, 118, [[11.6, q - .1], [11.4, q + .7], [.02, q + .7]], 'gun', 32); B.ring(13, 118, 11, 1.0, q + .9, 'brass', 40); for (const s of [-4.2, 4.2]) B.slab(13 + s - 1.75, 13 + s + 1.75, 111, 125, q + .6, q + 2.3, .5, 'brass'); B.slab(13 - 2.5, 13 + 2.5, 116.2, 119.8, q + .6, q + 2.1, .45, 'brass');
  // the lever on its rose, and the lock under it
  B.turn(25.5, 79, [[4.8, q - .1], [4.7, q + .9], [4.0, q + 1.5], [2.5, q + 1.7], [2.2, q + 4.6]], 'bright', 18); B.bar([[25.5, 79, q + 3.6], [25.5, 79, q + 5.2], [24.6, 79, q + 6.2], [22, 78.9, q + 6.6], [15, 78.4, q + 6.6], [9.6, 77.6, q + 6.3], [7.8, 77.2, q + 5.9], [7.5, 77.1, q + 5.8]], [2.2, 2.1, 1.9, 1.75, 1.45, 1.35, 1.1, .02], 'bright', 10); B.turn(25.5, 88.4, [[2.9, q - .1], [2.8, q + .9], [1.9, q + 1.2], [1.8, q + .9], [.02, q + .9]], 'brass', 14); B.slab(25.2, 25.8, 86.9, 89.9, q + .8, q + 1.05, .1, 'dark');
  // the louvres: a blade over each slot, standing out at its foot
  for (const y of [23.5, 33.5, 43.5, 53.5]) { B.flat(-26, 26, y - .4, y + 5.6, q + .08, 'dark'); B.face([[-26, y + 5.9, q + .05], [26, y + 5.9, q + .05], [26, y + 1.7, q + 2.5], [-26, y + 1.7, q + 2.5]], C.steel, M.steel, { out: [0, .5, 1] }); B.face([[-26, y + 1.7, q + 2.5], [26, y + 1.7, q + 2.5], [26, y + 1.1, q + 2.2], [-26, y + 1.1, q + 2.2]], C.bright, M.steel, { out: [0, -.5, 1] }); B.face([[-26, y + 5.6, q], [26, y + 5.6, q], [26, y + 1.1, q + 2.2], [-26, y + 1.1, q + 2.2]], C.dark, M.dark, { out: [0, -1, -.2] }); for (const s of [-26, 26]) B.face([[s, y + 5.9, q], [s, y + 1.7, q + 2.5], [s, y + 1.1, q + 2.2], [s, y + 1.1, q]], C.steel, M.steel, { out: [s, 0, 0] }); }
  // the plate that is kicked
  B.slab(-32.6, 32.6, 2, 12.6, z - .2, z + 1.3, .5, 'brass'); for (const x of [-29.6, -10, 10, 29.6]) B.rivet(x, 7.3, z + 1.3, .9, 'brass');
  // the barrels it hangs on, each with a strap on to the leaf
  for (const y of [17, 73, 129]) { B.slab(-o + .4, -o + 9, y + 1.5, y + 13.5, z - .2, z + 1.0, .4, 'bright'); for (const d of [3.9, 11.1]) B.rivet(-o + 6.2, y + d, z + 1, .8); B.bar([[PX, y - .9, 1.4], [PX, y - .4, 1.4], [PX, y, 1.4], [PX, y + 15, 1.4], [PX, y + 15.4, 1.4], [PX, y + 15.9, 1.4]], [.02, 1.7, 2.7, 2.7, 1.7, .02], 'bright', 12); for (const d of [5, 10]) B.bar([[PX, y + d - .25, 1.4], [PX, y + d + .25, 1.4]], 2.85, 'dark', 12); } return B; }
// the leaf, shut, 3 each way from the middle of it (PZ): the plate, its edges with the three bolts in the one that shuts, and the face of it twice
function leaf() { const B = new Kit(), o = HW - .5, z = PZ + 3; B.slab(-o, o, .8, H - .5, PZ, z, .7, 'gun'); B.box([o - .3, 54, -2.2], [o + .25, 102, 1.2], C.bright, M.bright); for (const y of [66, 78, 90]) B.bar([[o - 1, y, PZ], [o + 1, y, PZ], [o + 1.35, y, PZ], [o + 1.5, y, PZ]], [1.45, 1.45, 1, .02], 'bright', 10);
  face(B, z, 'cold'); const F = new Kit(); F.slab(-o, o, .8, H - .5, PZ, z, .7, 'gun'); face(F, z, 'amber');
  // (turned over: the same x and y, as far behind the middle as the other is before it)
  const at = B.p.length / 3; for (let i = 0; i < F.p.length; i += 3) { B.p.push(F.p[i], F.p[i + 1], 2 * PZ - F.p[i + 2]); B.n.push(F.n[i], F.n[i + 1], -F.n[i + 2]); } B.t.push(...F.t); B.a.push(...F.a); for (const i of F.i) B.i.push(at + i); return B.geo(); }
// ---------- how it is lit ----------
// by the room: its chandeliers from over our right shoulder, the lamp on the wall beside it, its own cold one under the lintel, the sign; and, once it is open (away: how far), by the hallway's
const VS = `precision highp float;in vec3 position,normal;in vec4 tint;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;out vec3 vP,vN,vC,vL,vM;flat out float vK;void main(){vL=position;vM=normal;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vC=tint.rgb;vK=tint.a;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS = (ST, FOG, wing) => HEAD + ST + FOG + `in vec3 vP,vN,vC,vL,vM;flat in float vK;out vec4 o;uniform vec3 eye;uniform float away,part;
vec3 tone(vec3 x){return pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.),vec3(1./2.2));}
float bx(vec2 p,vec2 c,vec2 h){vec2 d=abs(p-c)-h;return length(max(d,0.))+min(max(d.x,d.y),0.);}
void main(){if(vP.y<low)discard;int k=int(vK+.5);vec3 P=vP-vec3(${wing ? WD.x : SD.x}.,0.,-${wing ? WING.far : SD.d}.),N=normalize(vN),V=normalize(eye-vP);if(dot(N,V)<0.)N=-N;vec3 al=vC,c;
 if(k==4||k==5||k==6||k==8){ // what is lit of itself. The two windows have the other side's light in them, and lose it as the leaf swings
  float e=1.;if(k==4&&part>.5){float t=(vL.y-87.)/52.;e=mix(.74,1.,smoothstep(.1,.9,t))*(.93+.07*fb(vL.xy*.22));e*=mix(1.,.34,away);}else if(k==8){float t=(vL.y-87.)/52.;e=(.58+.24*smoothstep(0.,.8,t)+.30*(fb(vL.xy*.13+3.)-.5))*mix(1.,.45,away);}else if(k==6)e=.80+.10*dot(N,vec3(0.,.3,1.));else if(k==5)e=.72+.28*max(0.,dot(N,V));
  c=al*e;c=mix(st(c),c,.35);if(k==4)c=mix(c,c*vec3(1.,.5,.46),redAt(vP)*.5*(1.-green));o=vec4(mix(fogC,c*down,exp(-length(eye-vP)*fogK)),1.);return;}
 // the stuff: blotched and brushed steel, painted iron with its edges worn, brass gone brown where no hand comes
 float rough=.5,metal=0.;vec2 g=abs(vM.z)>.5?vL.xy:abs(vM.x)>.5?vL.zy:vL.xz;float cl=fb(g*.055+float(k)*3.7),fn=fb(g*.31+9.),br=vn(vec2(g.x*.22,g.y*5.))*.5+vn(vec2(g.x*.08,g.y*13.))*.5;
 if(k==1){al*=.62+.66*cl+.18*(fn-.5)+.10*(br-.5);al=mix(al,al*vec3(1.10,.94,.82),smoothstep(.45,.75,fn));rough=.34+.30*cl;metal=.55;}
 else if(k==0){al*=.80+.5*cl;al+=vec3(.016,.014,.012)*smoothstep(.62,.80,fn);rough=.46+.2*fn;metal=.35;}
 else if(k==2){al*=.52+.72*smoothstep(.25,.8,cl*.6+fn*.5);rough=.22+.34*fn;metal=1.;}
 else if(k==9){al*=.86+.22*fn;rough=.16+.16*fn;metal=1.;}
 else rough=.8;
 // what stands in the way of the light: the frame, over the leaf in it; what is laid on a panel, on the panel; the floor
 float ao=1.,sh=1.;if(part>.5){if(abs(vM.z)>.5){float sd=sign(vM.z);float e=min(${HW}.-abs(vL.x),${H}.-vL.y);ao*=mix(mix(.40,1.,smoothstep(-.5,8.,e)),1.,away);sh*=mix(mix(.35,1.,smoothstep(1.,7.5,min(${HW}.-vL.x*sd,${H}.-vL.y))),1.,away);if(k==1){vec2 s=vL.xy+vec2(1.5*sd,1.9);float d=min(min(bx(s,vec2(-15.5,113.),vec2(8.1,28.6)),length(s-vec2(13.,118.))-11.8),min(length(s-vec2(25.5,79.))-4.9,bx(s+vec2(1.6*sd,1.8),vec2(16.,78.4),vec2(9.,1.3))));sh*=mix(.34,1.,smoothstep(-.8,2.2,d));vec2 a=vL.xy;float h=min(min(bx(a,vec2(-15.5,113.),vec2(8.1,28.6)),length(a-vec2(13.,118.))-11.8),length(a-vec2(25.5,79.))-4.9);ao*=mix(.55,1.,smoothstep(-.2,2.6,h));}if(vL.y<66.5&&vL.y>16.){float y=mod(vL.y-23.5,10.);if(k==1&&abs(vL.x)<27.&&vL.y>21.&&vL.y<60.)ao*=mix(.62,1.,smoothstep(0.,2.,min(y,10.-y)*1.4));}}}
 else{if(P.z<8.6&&abs(P.x)<${HW}.5&&P.y<${H}.5){ao*=mix(.30,.9,smoothstep(-34.,8.,P.z));sh*=smoothstep(-6.,7.,P.z);}ao*=mix(.62,1.,smoothstep(0.,.9,abs(abs(P.x)-${HW + 1.6})+step(9.6,P.z)));}
 ao*=.62+.38*smoothstep(0.,26.,P.y);
 vec3 F0=mix(vec3(.045),al,metal),df=al*(1.-metal*.80),L,ld=vec3(0.),sp=vec3(0.),R=reflect(-V,N);float nv=max(.05,dot(N,V)),pw=mix(150.,7.,rough),fr=pow(1.-nv,5.);
#define LAMP(DIR,COL){vec3 l_=DIR;float n_=max(0.,dot(N,l_));vec3 h_=normalize(l_+V);ld+=COL*n_;sp+=COL*pow(max(0.,dot(N,h_)),pw)*n_*(pw+6.)/22.;}
#define POINT(AT,RAD,COL){vec3 d_=(AT)-P;float q_=length(d_);LAMP(d_/q_,(COL)/(1.+q_*q_/((RAD)*(RAD))))}
${wing ? `
 LAMP(normalize(vec3(.16,.84,.52)),vec3(.90,1.,.84)*1.55*sh)
 LAMP(normalize(vec3(.12,.10,1.)),vec3(.84,.90,.72)*.46)
 POINT(vec3(-98.,118.,34.),62.,vec3(1.,.55,.17)*2.1)` : `
 LAMP(normalize(vec3(.46,.66,.60)),vec3(1.,.77,.52)*1.25*sh)
 LAMP(normalize(vec3(-.25,.10,1.)),vec3(1.,.80,.58)*.34)
 POINT(vec3(-87.,160.,17.),42.,vec3(1.,.66,.34)*1.9)
 POINT(vec3(0.,${H + 34}.,34.),26.,vec3(1.,.80,.55)*.9)`}
 if(P.z<7.4||P.y<${H - 2}.){vec3 q=vec3(clamp(P.x,-26.,26.),${H - 3}.,8.);vec3 d=q-P;float r=length(d);if(r>.01){vec3 l=d/r;float w=max(0.,l.y)*(1.-away*step(.5,part)*.75);LAMP(l,vec3(.60,.80,1.)*2.6*w/(1.+r*r/420.))}}
 ${wing ? '' : `POINT(vec3(${HW + 38}.,118.,16.),11.,vec3(1.,.12,.08)*.55)`}
 if(svc>.01){vec3 d=vec3(-4.,136.,-58.)-P;float r=length(d);LAMP(d/r,${wing ? 'vec3(1.,.62,.27)' : 'vec3(.90,1.02,.84)'}*3.4*svc/(1.+r*r/5200.))}
 // and what shines gives back of the room: lamps high up, the dark between, the floor
 float hi=smoothstep(-.05,.75,R.y),b=.5+.5*sin(R.x*6.+P.y*.06+1.);vec3 env=${wing ? 'mix(vec3(.040,.048,.034),vec3(.56,.64,.52)*(.45+.75*b),hi)+vec3(.62,.34,.11)*exp(-abs(R.y-.10)*7.)*smoothstep(.1,-.8,R.x)*(1.-rough)' : 'mix(vec3(.050,.032,.022),vec3(.62,.43,.27)*(.45+.75*b),hi)+vec3(.55,.37,.22)*exp(-abs(R.y-.16)*9.)*(.35+.65*smoothstep(-.3,.6,R.x))*(1.-rough)'};env*=mix(1.,.55,rough);
 vec3 amb=${wing ? 'mix(vec3(.062,.070,.046),vec3(.19,.21,.16),N.y*.5+.5)*1.3' : 'mix(vec3(.075,.046,.030),vec3(.20,.145,.10),N.y*.5+.5)*1.25'};
 c=df*(ld*1.05+amb*ao)+(F0+(1.-F0)*fr*.35*(1.-rough))*(env*ao*(.55+.45*sh)+sp*.55);
 c=st(cap(tone(c*.92),.66));o=vec4(mix(fogC,c,exp(-length(eye-vP)*fogK)),1.);}`;
const own = v => ({ value: v });
// the two pieces of it, set in a room. put: how the room takes a piece in; wing: in the hallway, where it is seen from behind (the frame there is its own; the leaf is this one, turned about)
function build(u, put, ST, FOG, wing) { const D = { side: THREE.DoubleSide }, mats = [0, 1].map(i => raw(VS, FS(ST, FOG, wing), Object.assign({}, u, { away: u.away, part: own(i) }), D)), T = (x, z) => new THREE.Matrix4().makeTranslation(x, 0, z), at = wing ? T(WD.x, -WING.far) : T(SD.x, -SD.d), lf = wing ? at.clone().multiply(new THREE.Matrix4().makeRotationY(Math.PI)) : at, two = [wing ? behind() : still(), leaf()].map((g, i) => { const m = put(g, mats[i]); m.matrixAutoUpdate = false; m.matrix.copy(i ? lf : at); m.matrixWorldNeedsUpdate = true; return m; });
  // open: 1 as far as it goes into the hallway, -1 into the ballroom
  return { two, mats, turn(open) { two[1].matrix.copy(lf).multiply(T(PX, PZ)).multiply(new THREE.Matrix4().makeRotationY(open * 1.45)).multiply(T(-PX, -PZ)); two[1].matrixWorldNeedsUpdate = true; u.away.value = Math.min(1, Math.abs(open) * 1.6); }, free() { for (const m of two) m.geometry.dispose(); for (const m of mats) m.dispose(); } }; }
// what of the room's own flat faces it stands in for: their corners are all in here (x, height, z as the world has them)
export function instead(x, y, z) { const e = x - SD.x, a = Math.abs(e); return z > -SD.d - 7 && (a <= HW + 18.5 && y <= H + 18.6 || a <= 44.6 && y >= H + 22 && y <= H + 46 || e >= HW + 25.3 && e <= HW + 50.7 && y >= 102.6 && y <= 139.4 || e >= HW - 2 && e <= HW + 14 && y >= 217 && y <= 232.6 && z > -SD.d + .2); }
export class Steel { constructor(u, put, ST, FOG) { u.away = own(0); this.it = build(u, put, ST, FOG); this.u = u; } now(open) { this.it.turn(open); this.u.svc.value = Math.min(1, Math.abs(open)); } free() { this.it.free(); } }
// ---------- on the page ----------
// (the page looks down at the floor: what is further back is higher, by three quarters of how far, and to the right by a fifth. The light that is up is laid over all of it afterwards, by the painter)
const page = (x, a, b, y0, y1, wing) => ({ x, wing, box: [x + a, x + b, y0, y1], it: null, shut: null, cv: null, key: '' }), PAGES = { ball: page(SD.x, -24, 142, 132, 404, false), wing: page(WD.x, -24, 112, 92, 368, true) };
function paint(PAGE, open) { const ink = inkOf(), r = ink.r, BOXP = PAGE.box; if (!PAGE.it) { const u = { red: own(0), dawn: own(new THREE.Vector4()), dim: own(0), down: own(1), green: own(0), gate: own(new THREE.Vector4()), fogC: own(new THREE.Vector3()), fogK: own(0), low: own(-1e6), svc: own(0), eye: own(new THREE.Vector3(PAGE.x + 1800, 6800, 9000)), T: own(0), away: own(0) }; PAGE.u = u; PAGE.scene = new THREE.Scene(); PAGE.it = build(u, (g, m) => { const q = new THREE.Mesh(g, m); q.frustumCulled = false; PAGE.scene.add(q); return q; }, onPage.ST, onPage.FOG, PAGE.wing);
    // (the wall it is let into, which is in the painter's picture: here it only hides what is behind it)
    { const w = new THREE.BufferGeometry(), q = [[-200, -HW, 0, 420], [HW, 200, 0, 420], [-HW, HW, H, 420]].flatMap(([a, b, l, t]) => [[a, l], [b, l], [b, t], [a, l], [b, t], [a, t]].flatMap(([x, y]) => [PAGE.x + x, y, -SD.d - .05])); w.setAttribute('position', new THREE.Float32BufferAttribute(q, 3)); const m = new THREE.Mesh(w, new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide })); m.frustumCulled = false; m.renderOrder = -1; PAGE.scene.add(m); }
    const c = PAGE.cam = new THREE.OrthographicCamera(BOXP[0], BOXP[1], BOXP[3], BOXP[2], -600, 600); c.updateProjectionMatrix(); c.projectionMatrix.multiply(new THREE.Matrix4().set(1, 0, -.2, 0, 0, 1, -.75, 0, 0, 0, 1, 0, 0, 0, 0, 1)); c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); }
  PAGE.it.turn(open); PAGE.u.svc.value = Math.min(1, Math.abs(open)); const w = BOXP[1] - BOXP[0], h = BOXP[3] - BOXP[2], k = Math.min((MAXW - 2) / w, (MAXH - 2) / h, 4.6), pw = Math.round(w * k), ph = Math.round(h * k), cv = document.createElement('canvas'); cv.width = pw; cv.height = ph; ink.size(pw, ph); r.setRenderTarget(null); r.setViewport(0, 0, pw, ph); r.setClearColor(0, 0); r.clear(); r.render(PAGE.scene, PAGE.cam); ink.put(cv.getContext('2d'), 0, 0, pw, ph); return cv; }
// open: as above; side: 'ball', or 'wing' from the hallway. false: it cannot, and the painter has the flat one
export function onPage(c, open, side = 'ball') { const PAGE = PAGES[side], BOXP = PAGE.box, x = BOXP[0], y = GB - BOXP[3], w = BOXP[1] - BOXP[0], h = BOXP[3] - BOXP[2], m = c.getTransform(); if ((x + w) * m.a + m.e < 0 || x * m.a + m.e > c.canvas.width) return true; let cv; if (Math.abs(open) < .002) cv = PAGE.shut || (PAGE.shut = paint(PAGE, 0)); else { const key = open.toFixed(3); if (PAGE.key !== key) { PAGE.cv = paint(PAGE, open); PAGE.key = key; } cv = PAGE.cv; } c.drawImage(cv, x, y, w, h); return true; }
export function dropPage() { for (const k in PAGES) { const PAGE = PAGES[k]; PAGE.shut = PAGE.cv = null; PAGE.key = ''; if (PAGE.it) PAGE.it.free(); PAGE.it = null; } }
