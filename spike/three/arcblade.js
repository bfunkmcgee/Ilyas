// The arc-blade: nine plates of steel strung on a thread of light. It has no scabbard. Rolled up it is a coil at the throat of its hilt, the
// plates turned a quarter round on the thread so they wind like a watch spring; it unrolls plate by plate, each turning flat as it comes
// off the coil; the thread pulls tight and it locks, a sword; let loose it is a whip. One set of plates does all of it: what changes is
// where each of them is put. The game says which it is doing (arcState, sk_arcui.js; the whip's chain, sk_stancesui.js); this only shows it.
import * as THREE from 'three';
import { Solid, Grid, TAU, cl, lerp, sub, mul, nrm, cross, dot, len, mix, madd } from './shape.js';
import { ids } from './ink.js';
export const LEN = 58, G0 = 4.5, N = 9, BOW = 5.4;
const half = s => s < .86 ? 2.5 + .9 * (1 - s / .86) : 2.5 * (1 - (s - .86) / .14) + .02;
const at = s => [G0 + s * (LEN - G0), BOW * 4 * s * (1 - s), 0], nr = s => { const d = nrm(sub(at(Math.min(1, s + .01)), at(Math.max(0, s - .01)))); return [-d[1], d[0], 0]; };
// each plate where it is when the blade is locked: its middle, its length, its heading, and the turn from the plate before
const REST = Array.from({ length: N }, (_, i) => { const a = at(i / N), b = at((i + 1) / N), d = sub(b, a); return { a, L: len(d), h: Math.atan2(d[1], d[0]) }; });
const sm = t => { t = cl(t, 0, 1); return t * t * (3 - 2 * t); };
// how the thread is worked, rolled (p 0) to laid out (p 1): the frame of each plate in the hilt's own space
function unrolled(p, wob, now, out, side) {
  const n = N * (1 - p), k0 = sm(.5 - p * N), ro = 3.1 + 3.5 * Math.min(1, n / N); let P = [G0 + 1.2 * k0, (ro - .6) * k0, 0], h = REST[0].h + .5 * k0;
  for (let j = 0; j < N; j++) {
    if (j) { const c = sm(j - p * N + .5), k = cl((j - p * N) / Math.max(n, 1), 0, 1), r = lerp(ro, 2.3, k); h += (REST[j].h - REST[j - 1].h) * (1 - c) - Math.min(2.1, REST[j].L / r) * c + (wob ? wob * (1 - c) * .13 * Math.sin(now * 38 + j * 1.9) * (j / N + .3) : 0); }
    const d = [Math.cos(h), Math.sin(h), 0], tw = sm((j + .8 - p * N) / 1.3) * Math.PI / 2 * side, L = REST[j].L, y = [-d[1] * Math.cos(tw), d[0] * Math.cos(tw), Math.sin(tw)];
    out[j] = { p: madd(P, d, L / 2), x: d, y }; P = madd(P, d, L); }
  return out; }
// strung out on the thread to a length of L, whipping toward the tip (arcChain, sk_armsui.js: the same line)
function strung(L, now, out) { const sl = (LEN - G0) / N, gap = (L - G0 - sl * N) / (N - 1), A = Math.min(9, gap * .22), ph = now * 34;
  for (let i = 0; i < N; i++) { const a = G0 + i * (sl + gap) + sl / 2, s = a / L, w = A * Math.sin(Math.PI * s) * Math.sin(ph - s * 9), dw = A * Math.PI / L * Math.cos(Math.PI * s) * Math.sin(ph - s * 9) - A * 9 / L * Math.sin(Math.PI * s) * Math.cos(ph - s * 9), d = nrm([1, dw, 0]), t = .5 * Math.sin(ph * .5 - i * .8); out[i] = { p: [a, w, 0], x: d, y: [-d[1] * Math.cos(t), d[0] * Math.cos(t), Math.sin(t)] }; }
  return out; }
export class ArcBlade {
  constructor(mesh, stiff, COL) {
    this.COL = COL; this.hilt = stiff(this.hiltGeo()); const S = new Solid(), part = this.part = [];
    const mark = (j, kind, fn) => { const a = S.p.length / 3; fn(); part.push({ j, kind, a, b: S.p.length / 3 }); };
    for (let i = 0; i < N; i++) {
      const R = REST[i], hx = R.L / 2 - .3, loc = x => cl((i + .5 + x / R.L) / N, 0, 1), sag = x => { const s = loc(x), q = sub(at(s), madd(R.a, [Math.cos(R.h), Math.sin(R.h), 0], R.L / 2)); return -q[0] * Math.sin(R.h) + q[1] * Math.cos(R.h); };
      // the plate: a hollow-ground edge in gilt, the flat, and the dark of its back
      mark(i, 'steel', () => { const rs = [], M = i === N - 1 ? 7 : 4; for (let j = 0; j <= M; j++) { const x = lerp(-hx, i === N - 1 ? R.L / 2 : hx, j / M), h = half(loc(x)), o = sag(x), q = Math.min(1, h / 1.6); rs.push([[x, o + h, 0], [x, o + h * .66, .40 * q], [x, o + h * .655, .405 * q], [x, o + h * .52, .56 * q], [x, o + h * .515, .565 * q], [x, o + h * .12, .78 * q], [x, o - h * .60, .74 * q], [x, o - h * .605, .74 * q], [x, o - h * .9, .55 * q], [x, o - h * .9, -.55 * q], [x, o - h * .605, -.74 * q], [x, o - h * .60, -.74 * q], [x, o + h * .12, -.78 * q], [x, o + h * .515, -.565 * q], [x, o + h * .52, -.56 * q], [x, o + h * .655, -.405 * q], [x, o + h * .66, -.40 * q]]); }
        S.loft(rs, COL.blade, ids.blade, 0, p => { const q = (p[1] - sag(p[0])) / Math.max(.1, half(loc(p[0]))); return q > .6575 ? COL.edge : q > .5175 ? COL.gold : q < -.6025 ? COL.bladeDk : null; });
        // engraved on each face, a leaf and the one that turns away from it, in gold
        if (i < N - 1) for (const z of [1, -1]) for (const [x, y, a, L] of [[-hx * .46, -.36, .34, 1.35], [hx * .30, -.36, -.34, 1.15]]) { const k = half(loc(x)), c = Math.cos(a), s = Math.sin(a); S.egg([x, sag(x) + k * y, .74 * z], [c * L, s * L, 0], [-s * .34, c * .34, 0], [0, 0, .13], COL.gold, ids.hilt, 0, 4, 8); } });
      // the slot down each face where the thread shows
      if (i < N - 1) mark(i, 'slot', () => { for (const z of [.82, -.82]) S.path([[-hx + .3, sag(0) + half(loc(0)) * .16, z * 1.02], [hx - .3, sag(0) + half(loc(0)) * .16, z * 1.02]], .27, .27, COL.cyan, ids.gem, 1, 5); });
      if (i) { const h = half(i / N); mark(i, 'stud', () => S.egg([-R.L / 2, -h * 1.12, 0], [.95, 0, 0], [0, .95, 0], [0, 0, .95], COL.gold, ids.hilt));
        // the light in the seam before it: as it is when the thread is tight, and dim
        mark(i, 'lit', () => S.path([[-R.L / 2, h * .8, 0], [-R.L / 2, -h * .8, 0]], .58, .58, COL.cyan, ids.gem, 1)); mark(i, 'dim', () => S.path([[-R.L / 2, h * .8, 0], [-R.L / 2, -h * .8, 0]], .42, .42, '#2d6d68', ids.gem)); } }
    this.P0 = new Float32Array(S.p); this.N0 = new Float32Array(S.n); for (const q of part) for (let k = q.a; k < q.b; k++) { S.u[k * 2] = cl((q.j + .5 + S.p[k * 3] / REST[q.j].L) / N, .004, 1); S.u[k * 2 + 1] = S.p[k * 3 + 1] / 3; }
    const g = this.geo = S.geo(); this.pa = g.getAttribute('position'); this.na = g.getAttribute('normal'); this.pa.setUsage(THREE.DynamicDrawUsage); this.na.setUsage(THREE.DynamicDrawUsage); this.mesh = mesh(g);
    // the thread, seen where the plates have let go of one another
    this.thread = new Grid(2 * N + 1, 6, { wrap: true, id: ids.gem, color: COL.cyan }); this.thread.tint(0, 2 * N, 0, 5, COL.cyan, 1); this.line = mesh(this.thread.geo);
    this.fr = []; this.was = null; this.mix = null; this.nodes = []; this.front = null; }
  set visible(v) { this.hilt.visible = this.mesh.visible = v; if (!v) { this.line.visible = false; this.was = null; } }
  get visible() { return this.mesh.visible; }
  hiltGeo() { const S = new Solid(), C = this.COL;
    S.path([[-8.5, 0, 0], [3.5, 0, 0]], 1.25, 1.35, '#1a1520', ids.hilt); for (const x of [-7.4, -4.6, 3.2]) S.path([[x, 0, 0], [x + .6, 0, 0]], 1.65, 1.65, C.gold, ids.hilt);
    S.path([[4.6, 9.2, 0], [3.4, 5.4, 0], [4.2, 1.6, 0], [4.4, -2.4, 0], [6.6, -6.0, 0], [9.4, -7.6, 0]], .5, .55, C.gold, ids.hilt); S.path([[3.4, 5.4, 0], [4.2, 1.6, 0], [4.4, -2.4, 0]], 1.05, 1.05, C.gold, ids.hilt);
    { const Q = []; for (let k = 0; k <= 12; k++) { const a = k / 12 * TAU; Q.push([-10.8 + Math.cos(a) * 1.9, Math.sin(a) * 1.9, 0]); } S.path(Q, .5, .5, C.gold, ids.hilt); } return S.geo(); }
  // O, X, Y: the hilt's place in the room, the way it points and the way its edge is. st: what the game says it is doing. pts: a whip's
  // nodes, two to a plate, in the room. hot: how hard the whip is thrown
  pose(O, X, Y, st, now, pts, wrap) {
    const Z = cross(X, Y), mode = st ? st.mode : 'rigid', loose = mode === 'whip' || mode === 'lash', R = v => [0, 1, 2].map(i => X[i] * v[0] + Y[i] * v[1] + Z[i] * v[2]), H = v => [dot(v, X), dot(v, Y), dot(v, Z)], F = this.fr, side = Z[2] >= 0 ? 1 : -1;
    if (mode === 'rolled') unrolled(0, 0, now, F, side); else if (mode === 'unroll') unrolled(st.p, 1, now, F, side); else if (mode === 'lock') unrolled(1, 1 - st.q, now, F, side); else if (mode === 'lash') strung(st.L, now, F);
    else if (mode === 'whip') { for (let i = 0; i < N; i++) { const a = pts[2 * i], b = pts[2 * i + 1], d = nrm(sub(b, a)); let y = sub(Y, mul(d, dot(Y, d))); y = len(y) < .2 ? nrm(cross([0, 0, 1], d)) : nrm(y); const z = cross(d, y), t = (.55 - .35 * (st.hot || 0)) * Math.sin(now * 2.1 - i * .75) * (i + 1) / N; F[i] = { p: H(sub(mix(a, b, .5), O)), x: H(d), y: H(madd([0, 0, 0], y, Math.cos(t), z, Math.sin(t))) }; }
      // the end of it thrown round a leg or an arm: the last plates go round that, one after another
      if (wrap) for (let i = N - 3; i < N; i++) { const k = i - (N - 3), an = -2.1 + k * 1.5, r = 5.6, u = nrm(cross(wrap.d, [0, 0, 1])), w = cross(wrap.d, u), c = H(sub(madd(wrap.p, wrap.d, (k - 1) * 2.0, u, Math.cos(an) * r, w, Math.sin(an) * r), O)), x = H(madd([0, 0, 0], u, -Math.sin(an), w, Math.cos(an))), y = H(wrap.d), f = F[i], q = wrap.k; F[i] = { p: mix(f.p, c, q), x: nrm(mix(f.x, x, q)), y: nrm(mix(f.y, y, q)) }; } }
    else unrolled(1, 0, now, F, side);
    // from a whip to a sword and back: the thread hauls the plates in, or lets them go, over a moment; it is never one and then the other
    if (this.was && this.was.loose !== loose && now - this.was.t < .1 && now >= this.was.t) this.mix = { t: now, fr: this.was.fr, d: loose ? .07 : .10 };
    const M = this.mix; if (M) { const u = (now - M.t) / M.d; if (u >= 1 || u < 0) this.mix = null; else { const k = sm(u); for (let i = 0; i < N; i++) { const a = M.fr[i], b = F[i]; F[i] = { p: mix(a.p, b.p, k), x: nrm(mix(a.x, b.x, k)), y: nrm(mix(a.y, b.y, k)) }; } } }
    this.was = { t: now, loose, fr: F.slice() };
    const free = loose || !!this.mix, lit = mode === 'lock' || mode === 'pulse' ? st.q : mode === 'unroll' || mode === 'rolled' ? 0 : 2, P = this.pa.array, Q = this.na.array, A = this.P0, B = this.N0, ax = [];
    for (let j = 0; j < N; j++) { const f = F[j], x = f.x, z = nrm(cross(x, f.y)), y = cross(z, x); ax[j] = { o: madd(O, X, f.p[0], Y, f.p[1], Z, f.p[2]), x: R(x), y: R(y), z: R(z) }; }
    for (const q of this.part) { const f = ax[q.j], { o, x, y, z } = f, s = q.j / N, show = q.kind === 'lit' ? !free && s <= lit : q.kind === 'dim' ? !free && s > lit : true;
      for (let k = q.a * 3; k < q.b * 3; k += 3) { if (!show) { P[k] = o[0]; P[k + 1] = o[1]; P[k + 2] = o[2]; continue; } const a = A[k], b = A[k + 1], c = A[k + 2], u = B[k], v = B[k + 1], w = B[k + 2]; for (let i = 0; i < 3; i++) { P[k + i] = o[i] + x[i] * a + y[i] * b + z[i] * c; Q[k + i] = x[i] * u + y[i] * v + z[i] * w; } } }
    this.pa.needsUpdate = this.na.needsUpdate = true;
    // the thread, from the throat through every plate
    const L = this.nodes; L.length = 0; L.push(madd(O, X, 3.4)); for (let j = 0; j < N; j++) { const f = ax[j], h = REST[j].L / 2; L.push(madd(f.o, f.x, -h), madd(f.o, f.x, h * (j === N - 1 ? .2 : 1))); } this.free = free;
    this.line.visible = free || mode === 'unroll' || mode === 'rolled'; if (this.line.visible) { const T = this.thread; for (let r = 0; r <= 2 * N; r++) { const d = nrm(sub(L[Math.min(2 * N, r + 1)], L[Math.max(0, r - 1)])), u = nrm(cross(d, Math.abs(d[2]) < .9 ? [0, 0, 1] : [0, 1, 0])), w = cross(d, u); for (let k = 0; k < 6; k++) { const a = k / 5 * TAU, e = .32; T.set(r, k, madd(L[r], u, Math.cos(a) * e, w, Math.sin(a) * e)); } } T.done(); }
    // where the thread has got to, as it locks
    this.front = mode === 'lock' || mode === 'pulse' ? (s => { const j = Math.min(N - 1, Math.floor(s * N)), f = ax[j]; return madd(f.o, f.x, (s * N - j - .5) * REST[j].L); })(cl(st.q, 0, 1)) : null;
    this.edge = ax; }
}
