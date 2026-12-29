// The window cleaners' cradle, solid (hang.js films it): its deck, rails, stirrups and hoists, its two ropes, and what was lying on it. Its places
// are the tower's (tower.js): the origin is the drum on its right end, that it hangs from once the left rope has gone; the deck is DECK under that and runs
// LONG to the left; z out from the glass. Everything of it is turned about that drum together (turn). Drawn by the inking, as a machine is.
import * as THREE from 'three';
import { Solid, Grid, TAU, cl, lerp, ease, madd, nrm, sub, cross } from './shape.js';
import { machine as M0 } from './ink.js';
import { real } from './solid.js';
import { lathe, disc, both } from './bike.js';
import { beam, cube } from './pit.js';
import { ROOF } from './tower.js';
export const DECK = -137, LONG = 610, Z0 = 24, Z1 = 190, ZR = 107, RAIL = 44, STEP = 38.1, BACK = Z0 + 4, FRONT = Z1 - 4;
const ID = k => M0 + 1 + k, rnd = i => { const h = Math.sin(i * 127.1 + 3.7) * 43758.5453; return h - Math.floor(h); }, V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const STEEL = '#59606e', DARK = '#262b35', PALE = '#9aa6b8', RAILC = '#7d8898', GILT = '#c8963e';
// a rope of six strands laid round each other, from y = a to y = b
function rope(S, a, b, r = .78, col = ['#8b93a2', '#6d7584']) { const n = Math.ceil((b - a) / 3); for (let s = 0; s < 6; s++) { const R = []; for (let i = 0; i <= n; i++) { const y = lerp(a, b, i / n), t = s / 6 * TAU + y / 15 * TAU, c = Math.cos(t), q = Math.sin(t); R.push([0, 1, 2, 3, 4].map(k => { const h = k / 5 * TAU, u = r * 1.35 + r * Math.cos(h); return [c * u, y + r * Math.sin(h), q * u]; })); } S.loft(R, col[s % 2], ID(20 + s)); } }
export class Hoist {
  constructor(P) { this.scene = new THREE.Scene(); this.m = real(P, { gain: 1.45 }); this.mats = [this.m]; const g = this.g = new THREE.Group(); this.scene.add(g); this.left = [() => this.deck(), () => this.ends(), () => this.ropes(), () => this.loose()]; }
  warm() { const f = this.left.shift(); if (f) f(); return !this.left.length; }
  mesh(S, to) { const q = new THREE.Mesh(S.geo ? S.geo() : S, this.m); q.frustumCulled = false; to.add(q); return q; }
  deck() { const S = new Solid(), y = DECK, L = -LONG;
    beam(S, L, 0, y - 3, y, Z0, Z1, STEEL, ID(0)); for (let i = 0; i < 28; i++) { const x = L + 11 + i * 21.8; beam(S, x, x + 2.2, y, y + .9, Z0 + 5, Z1 - 5, i % 2 ? '#6d7685' : '#666f7e', ID(1)); }
    // under it: two channels along it and the bearers across
    for (const z of [Z0 + 16, Z1 - 22]) beam(S, L, 0, y - 13, y - 3, z, z + 6, DARK, ID(2)); for (let i = 0; i <= 10; i++) { const x = L + 4 + i * 60; beam(S, x, x + 5, y - 9, y - 3, Z0, Z1, '#343b47', ID(3)); }
    // the toe boards, a gilt line along the front one, and the house's letter on its plate
    for (const [z, w] of [[Z0, 2], [Z1 - 2, 2]]) beam(S, L, 0, y, y + 12, z, z + w, DARK, ID(4)); beam(S, L + 4, -4, y + 5, y + 7, Z1, Z1 + .7, GILT, ID(5)); cube(S, [L / 2, y + 6, Z1 + .8], [11, 8, .8], GILT, ID(6)); for (const [a, b, c, d] of [[-5, 0, 1.3, 5.4], [5, 0, 1.3, 5.4], [0, 0, 5, 1.1]]) cube(S, [L / 2 + a, y + 6 + b, Z1 + 1.8], [c, d, .4], '#1a1206', ID(7));
    // the rails, each on its posts
    for (const z of [BACK, FRONT]) { for (const [h, r] of [[RAIL, 1.9], [RAIL * .54, 1.5]]) S.path([[L + 2, y + h, z], [-2, y + h, z]], r, r, RAILC, ID(8), 0, 8); for (let i = 0; i <= 16; i++) { const x = -i * STEP - (i ? 0 : 2); S.path([[x, y, z], [x, y + RAIL, z]], 1.45, 1.45, i % 2 ? '#707b8b' : '#66707f', ID(9 + i % 2), 0, 7); } }
    this.mesh(S, this.g); }
  // the stirrups at its ends, the hoist on each, the lamp turned on the glass
  ends() { this.lamp = []; for (const [x, s] of [[-LONG, 1], [0, -1]]) { const S = new Solid(), y = DECK; for (const z of [BACK, FRONT]) S.path([[x, y - 6, z], [x, -20, z]], 2.6, 2.6, PALE, ID(11), 0, 8); S.path([[x, -20, BACK - 3], [x, -20, FRONT + 3]], 3.0, 3.0, PALE, ID(12), 0, 8); for (const z of [BACK, FRONT]) S.path([[x, y + 30, z], [x + s * 34, y + 3, z]], 1.7, 1.7, RAILC, ID(13), 0, 6);
      cube(S, [x, -10, ZR - 16], [13, 9, 13], '#3a4352', ID(14)); cube(S, [x, -10, ZR + 19], [11, 11, 9], '#2c333f', ID(15)); cube(S, [x + 13.4 * s, -9, ZR + 19], [.8, 6, 5], GILT, ID(16)); both(e => cube(S, [x + 9 * e, 0, ZR], [1.6, 13, 9], '#4b5565', ID(17))); lathe(S, [x, 0, ZR], [[4, -7], [9.5, -7], [9.5, -5.4], [6.6, -5], [6.6, 5], [9.5, 5.4], [9.5, 7], [4, 7]], 18, '#717c8c', ID(18), { ax: [1, 0, 0] }); disc(S, [x + 11 * -s, 0, ZR], 4.4, '#aeb8c8', ID(19), { ax: [-s, 0, 0], n: 12 });
      S.path([[x + s * 8, -20, Z0 + 14], [x + s * 8, -27, Z0 + 14]], 1.4, 1.4, DARK, ID(13), 0, 6); lathe(S, [x + s * 8, -32, Z0 + 14], [[2, -7], [6.4, -5], [7.4, 1], [7, 1.2]], 14, '#1c2029', ID(15), { ax: [0, .35, -.94] }); disc(S, [x + s * 8, -31.6, Z0 + 12.9], 6.2, '#f2f8ff', ID(26), { ax: [0, .35, -.94], n: 14, em: 1 }); this.lamp.push(V3(x + s * 8, -34, Z0 + 4)); const q = this.mesh(S, this.g); (this.end = this.end || []).push(q); } }
  ropes() { const R = this.rope = [0, 1].map(i => { const S = new Solid(), g = new THREE.Group(); rope(S, 7, ROOF + 34); this.mesh(S, g); g.position.set(i ? 0 : -LONG, 0, ZR); this.scene.add(g); return g; }); void R;
    // the left one, parted: what is left of it up at the roof, flying; and strand by strand, close to (macro)
    this.whip = new Grid(60, 7, { wrap: true, id: ID(21), color: '#7d8595' }); this.whipM = this.mesh(this.whip.geo, this.scene); this.whipM.visible = false;
    this.macro = new THREE.Group(); this.macro.position.set(-LONG, 0, ZR); this.macro.visible = false; this.scene.add(this.macro); this.strand = [...Array(6)].map((_, s) => [0, 1].map(e => { const g = new Grid(44, 7, { wrap: true, id: ID(20 + s), color: s % 2 ? '#79828f' : '#97a0ae' }); this.mesh(g.geo, this.macro); return g; }));
 }
  // the left rope close to, from the drum up: now: how long; T: when each strand goes; pull: how hard what is left of it is drawn out
  fray(t, T) { const gone = T.filter(q => t >= q).length, r = 1.55 - .05 * gone, y0 = 4, y1 = 92, W = this.macro; void W; this.strand.forEach((pr, s) => { const b = t - T[s], at = 38 + 9 * rnd(s + 3), ph = s / 6 * TAU + .10 * Math.max(0, gone) * (s % 2 ? 1 : .6), tw = 21 + gone * 2.4; pr.forEach((g, e) => { const n = g.R - 1; let p = null; const P = []; for (let i = 0; i <= n; i++) { const u = i / n; if (b < 0) { const y = lerp(y0, y1, (e ? .5 + u * .5 : u * .5)), a = ph + y / tw * TAU; P.push([Math.cos(a) * r * 1.22, y, Math.sin(a) * r * 1.22]); continue; }
          // (parted: from where it broke its end springs off and curls back along itself)
          const y = e ? lerp(at + 4 * ease(b / .1), y1, u) : lerp(y0, at - 4 * ease(b / .1), u), d = Math.abs(y - at) , k = Math.exp(-d / (9 + 5 * rnd(s + 8))) * (1 - Math.exp(-b * 16)), a = ph + y / tw * TAU, sw = 1 + .35 * Math.exp(-b * 5) * Math.sin(b * 46 + s), out = r * 1.22 + 15 * k * sw * (.7 + .5 * rnd(s + 5)); P.push([Math.cos(a + 1.8 * k) * out, y + (e ? 1 : -1) * 13 * k * k + (e ? 5 : 3) * k * Math.sin(d * .5), Math.sin(a + 1.8 * k) * out]); }
        for (let i = 0; i <= n; i++) { const d = nrm(sub(P[Math.min(n, i + 1)], P[Math.max(0, i - 1)])); let w = p || cross(d, [0, 0, 1]); w = nrm(sub(w, d.map(v => v * (w[0] * d[0] + w[1] * d[1] + w[2] * d[2])))); p = w; const f = cross(d, w), rr = r * .56 * (b >= 0 && (e ? i < 3 : i > n - 3) ? .5 : 1); for (let c = 0; c < 7; c++) { const h = c / 6 * TAU; g.set(i, c, madd(P[i], w, Math.cos(h) * rr, f, Math.sin(h) * rr)); } } g.done(); }); }); }
  // what is left of the left rope: u: how long since it went
  fly(u) { const n = 59, x0 = -LONG, y0 = ROOF + 30, L = ROOF + 20; let w = [0, 0, 1]; const P = []; const up = ease(u / .9); for (let i = 0; i <= n; i++) { const s = i / n, k = s * s; P.push([x0 + Math.sin(u * 15 - s * 7) * 60 * k * Math.exp(-u * .9) + 34 * k * Math.sin(s * 17 + u * 9) * Math.exp(-u * .6), y0 - L * s * lerp(1, .55, up * k) + 90 * k * k * up, ZR + Math.cos(u * 12 - s * 9) * 46 * k * Math.exp(-u * .8) + 30 * k * Math.sin(s * 21) * up]); }
    for (let i = 0; i <= n; i++) { const d = nrm(sub(P[Math.min(n, i + 1)], P[Math.max(0, i - 1)])); w = nrm(sub(w, d.map(v => v * (w[0] * d[0] + w[1] * d[1] + w[2] * d[2])))); const f = cross(d, w); for (let c = 0; c < 7; c++) { const h = c / 6 * TAU; this.whip.set(i, c, madd(P[i], w, Math.cos(h) * 1.5, f, Math.sin(h) * 1.5)); } } this.whip.done(); }
  // two buckets, a pole with its rubber, a cloth: what goes over the side
  loose() { this.bits = []; const add = (S, x, z, o) => { const q = this.mesh(S, this.scene); q.matrixAutoUpdate = false; this.bits.push(Object.assign({ q, x, z }, o)); };
    for (const [x, z, c, i] of [[-300, 60, '#7a4a3a', 0], [-214, 150, '#3d6a72', 1]]) { const S = new Solid(); lathe(S, [0, 0, 0], [[0, 0], [7, 0], [9.6, 17], [10.2, 17.4], [9, 17.4], [6.6, 1.4], [0, 1.4]], 18, c, ID(22), { ax: [0, 1, 0] }); const H = []; for (let k = 0; k <= 10; k++) { const a = k / 10 * Math.PI; H.push([Math.cos(a) * 9.8, 17 + Math.sin(a) * 3, Math.sin(a) * 9]); } S.path(H, .5, .5, '#aeb6c2', ID(23), 0, 5); add(S, x, z, { v: [-30 - 50 * i, 60 + 70 * i, 40 + 30 * i], w: 5 + 3 * i }); }
    { const S = new Solid(); S.path([[-44, 0, 0], [40, 0, 0]], 1.1, 1.1, '#b9a070', ID(24), 0, 7); beam(S, 40, 43, -1, 1, -15, 15, '#c4ccd8', ID(25)); beam(S, 43, 45, -.6, .6, -15.5, 15.5, '#14161c', ID(4)); add(S, -420, 120, { v: [40, 40, 60], w: 3.4 }); } }
  // th: how far it has swung down (0 level); dy: bucked; gone: how far it has fallen since it came off the rope, and how it turns then; u: since the left rope went
  turn(th, dy = 0, fall = null) { const g = this.g; g.matrixAutoUpdate = false; g.matrix.makeRotationAxis(V3(0, 0, 1), th + (fall ? fall.r : 0)); if (fall) g.matrix.multiply(new THREE.Matrix4().makeRotationAxis(V3(0, 1, 0), fall.s || 0)); g.matrix.setPosition(fall ? fall.x : 0, dy + (fall ? fall.y : 0), (ZR) + (fall ? fall.z : 0)); const o = new THREE.Matrix4().makeTranslation(0, 0, -ZR); g.matrix.multiply(o); g.matrixWorldNeedsUpdate = true; g.updateMatrixWorld(true); this.M = g.matrix; this.th = th; }
  // a place of its own, where it is now; and a direction
  at(x, y, z) { const v = V3(x, y, z).applyMatrix4(this.M); return [v.x, v.y, v.z]; }
  dir(x, y, z) { const v = V3(x, y, z).transformDirection(this.M); return [v.x, v.y, v.z]; }
  // what lay on it: u since the rope went (under 0: still lying there)
  spill(u) { for (const b of this.bits) { const rest = .10 + .25 * rnd(b.x), v = u - rest, m = b.q.matrix; if (v < 0) { const p = this.at(b.x - Math.max(0, u) * 60, DECK + 1, b.z); m.makeRotationZ(this.th || 0).setPosition(...p); } else { if (!b.from || b.was > v) b.from = this.at(b.x - 14, DECK + 6, b.z); b.was = v; m.makeRotationAxis(V3(.5, .2, .84).normalize(), v * b.w + .6).setPosition(b.from[0] + b.v[0] * v, b.from[1] + b.v[1] * v - 450 * v * v, b.from[2] + b.v[2] * v); } b.q.visible = v < 4; b.q.matrixWorldNeedsUpdate = true; } }
  free() { this.scene.traverse(q => { if (q.geometry) q.geometry.dispose(); }); } }
void cl;
