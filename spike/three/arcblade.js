// The arc-blade: nine plates of steel strung on a thread of light. It has no scabbard. Rolled up it is a coil at the throat of its hilt, the
// plates turned a quarter round on the thread so they wind like a watch spring; it unrolls plate by plate, each turning flat as it comes
// off the coil; the thread pulls tight and it locks, a sword; let loose it is a whip. One set of plates does all of it: what changes is
// where each of them is put. The game says which it is doing (arcState, sk_arcui.js; the whip's chain, sk_stancesui.js); this only shows it.
import * as THREE from 'three';
import { Solid, Grid, TAU, cl, lerp, sub, mul, nrm, cross, dot, len, mix, madd, lin } from './shape.js';
import { ids } from './ink.js';
export const LEN = 58, G0 = 4.5, N = 9, BOW = 5.4;
// how far it stands from its middle line at each part of its length: toward the edge, a long belly that is drawn in to the point over the last of it; toward the spine, narrowing
// all the way. (Asked for on 31 December 2026: "needs to look sharp and deadly". It was as broad as it was long in the plate before, with a blunt end.)
const row = T => s => { let i = 0; while (i < T.length - 2 && T[i + 1][0] < s) i++; const a = T[i], b = T[i + 1], u = cl((s - a[0]) / (b[0] - a[0]), 0, 1), m0 = i ? (b[1] - T[i - 1][1]) / (b[0] - T[i - 1][0]) : (b[1] - a[1]) / (b[0] - a[0]), m1 = i < T.length - 2 ? (T[i + 2][1] - a[1]) / (T[i + 2][0] - a[0]) : (b[1] - a[1]) / (b[0] - a[0]), h = b[0] - a[0], u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a[1] + (u3 - 2 * u2 + u) * h * m0 + (3 * u2 - 2 * u3) * b[1] + (u3 - u2) * h * m1; };
const toEdge = row([[0, 2.70], [.18, 2.62], [.40, 2.95], [.58, 3.08], [.72, 2.72], [.84, 1.86], [.93, .92], [1, .02]]), toSpine = row([[0, 2.05], [.25, 1.74], [.50, 1.58], [.70, 1.32], [.86, .80], [1, .02]]);
const RAKE = .62, STEEL = '#121a20', FLAT = '#1c272e', DEEP = '#05090b', BEVEL = '#c2ced8', KEEN = '#ffffff';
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
    this.COL = COL; this.hilt = stiff(this.hiltGeo()); const S = new Solid(), part = this.part = []; this.base = [];
    const mark = (j, kind, fn) => { const a = S.p.length / 3; fn(); part.push({ j, kind, a, b: S.p.length / 3 }); };
    for (let i = 0; i < N; i++) {
      const R = REST[i], last = i === N - 1, gap = .13, hx = R.L / 2 - gap, loc = x => cl((i + .5 + x / R.L) / N, 0, 1), sag = x => { const s = loc(x), q = sub(at(s), madd(R.a, [Math.cos(R.h), Math.sin(R.h), 0], R.L / 2)); return -q[0] * Math.sin(R.h) + q[1] * Math.cos(R.h); };
      // each plate is cut on a slant, further on at the edge than at the spine, so its corner is a tooth: the seams lean toward the point (rk: how much, there; none at the hilt nor at the point)
      const rk = x => RAKE * (i ? 1 : cl((x + hx) / (2 * hx), 0, 1)) * (last ? 1 - cl((x + hx) / (2 * hx), 0, 1) : 1), tooth = x => last || !i && x < 0 ? 0 : .62 * (1 - .45 * i / N) * cl((x + hx) / (2 * hx), 0, 1) ** 4;
      // a place on it: x along the plate, q across it (1 the edge, -1 the spine), z its thickness there
      const put = (x, q, z) => { let X = x, Y = 0; for (let k = 0; k < 3; k++) { Y = q > 0 ? q * (toEdge(loc(X)) + (q > .97 ? tooth(x) : 0)) : q * toSpine(loc(X)); X = x + rk(x) * Y; } return [X, sag(X) + Y, z]; };
      // the plate in section: ground hollow from the edge back to a hard line, a gilt thread along that; the flat, dark, with the groove the light runs in; the spine, ground sharp too toward the point
      const thick = x => Math.min(1, (toEdge(loc(x)) + toSpine(loc(x))) / 2.4), PRO = [[1, 0], [.78, .13], [.775, .13], [.48, .37], [.475, .38], [.40, .43], [.395, .43], [.22, .50], [.215, .30], [-.10, .30], [-.105, .52], [-.62, .46], [-.625, .46]];
      const skin = (j, q, x) => { const s = loc(x), f = s > .60 ? cl((s - .60) / .12, 0, 1) : 0; if (last && s > .945) return q > .7775 || q < -.5 ? KEEN : BEVEL; return q > .7775 ? KEEN : q > .4775 ? BEVEL : q > .3975 ? COL.gold : q > .2175 ? STEEL : q > -.1025 ? DEEP : q > -.6225 ? FLAT : f > .5 ? BEVEL : STEEL; };
      mark(i, 'steel', () => { const M = last ? 12 : 6, n = PRO.length, rs = [], K = []; for (let j = 0; j <= M; j++) { const x = lerp(-hx, last ? R.L / 2 : hx, j / M), t = thick(x), ring = []; for (const [q, z] of PRO) ring.push(put(x, q, z * t)); ring.push(put(x, -1, 0)); for (let k = n - 1; k > 0; k--) { const [q, z] = PRO[k]; ring.push(put(x, q, -z * t)); } rs.push(ring); K.push(x); }
        const c0 = S.c.length / 3, m = rs[0].length; S.loft(rs, STEEL, ids.blade, .3); const Q = [...PRO.map(p => p[0]), -1, ...PRO.slice(1).map(p => p[0]).reverse()]; for (let j = 0; j < rs.length; j++) for (let k = 0; k <= m; k++) { const c = lin(skin(j, Q[k % m], K[j])); for (let e = 0; e < 3; e++) S.c[(c0 + j * (m + 1) + k) * 3 + e] = c[e]; } });
      // etched on the flat behind the groove, a thorn that lies along each plate
      if (!last) mark(i, 'steel', () => { for (const z of [1, -1]) { const P = [-.62, -.2, .25, .7].map((u, k) => put(u * hx, -.36 - .10 * Math.sin(k * 1.4), z * .50 * thick(u * hx))); S.path(P, .17, .05, COL.gold, ids.hilt, 0, 5); S.path([P[1], madd(P[1], [-.95, -.42, 0], 1)], .13, .02, COL.gold, ids.hilt, 0, 5); } });
      // the light that runs down it: in its groove, and in the seam before each plate as far as the ground edge, which is never broken. As it is when the thread is tight, and dim
      if (!last) mark(i, 'slot', () => { for (const z of [1, -1]) S.path([put(-hx + .1, .06, z * .33 * thick(-hx)), put(hx - .1, .06, z * .33 * thick(hx))], .15, .15, COL.cyan, ids.gem, 1, 5); });
      if (i) { const Lh = [put(-hx - gap * .8, .47, 0), put(-hx - gap * .8, .1, 0), put(-hx - gap * .8, -.86, 0)]; mark(i, 'lit', () => S.path(Lh, .42, .30, COL.cyan, ids.gem, 1, 6)); mark(i, 'dim', () => S.path(Lh, .30, .22, '#2d6d68', ids.gem, 0, 6));
        // a thorn on the spine at every seam, swept back toward the hand: what the whip tears with as it is hauled in
        mark(i, 'stud', () => { const s = i / N, T = lerp(5.6, 2.5, s), B = put(-hx + 1.1, -.80, 0), W = lerp(1.12, .58, s), rs = []; for (let k = 0; k <= 6; k++) { const u = k / 6, a = lerp(1.18, .52, u), c = madd(B, [-Math.cos(lerp(1.18, a, .5)), -Math.sin(lerp(1.18, a, .5)), 0], T * u), d = nrm([-Math.cos(a), -Math.sin(a), 0]), w = [-d[1], d[0], 0], h = W * (1 - u) ** 1.12 + .01, z = .42 * (1 - u) + .01; rs.push([madd(c, w, -h), madd(c, w, -h * .1, [0, 0, 1], z), madd(c, w, h), madd(c, w, -h * .1, [0, 0, 1], -z)]); } S.loft(rs, BEVEL, ids.blade, .3); this.base[i] = B; }); } }
    this.P0 = new Float32Array(S.p); this.N0 = new Float32Array(S.n); for (const q of part) for (let k = q.a; k < q.b; k++) { S.u[k * 2] = cl((q.j + .5 + S.p[k * 3] / REST[q.j].L) / N, .004, 1); S.u[k * 2 + 1] = S.p[k * 3 + 1] / 3; }
    const g = this.geo = S.geo(); this.pa = g.getAttribute('position'); this.na = g.getAttribute('normal'); this.pa.setUsage(THREE.DynamicDrawUsage); this.na.setUsage(THREE.DynamicDrawUsage); this.mesh = mesh(g);
    // the thread, seen where the plates have let go of one another
    this.thread = new Grid(2 * N + 1, 6, { wrap: true, id: ids.gem, color: COL.cyan }); this.thread.tint(0, 2 * N, 0, 5, COL.cyan, 1); this.line = mesh(this.thread.geo);
    this.fr = []; this.was = null; this.mix = null; this.nodes = []; this.front = null; }
  set visible(v) { this.hilt.visible = this.mesh.visible = v; if (!v) { this.line.visible = false; this.was = null; } }
  get visible() { return this.mesh.visible; }
  hiltGeo() { const S = new Solid(), C = this.COL, D = '#14101a';
    // the grip: black, bound with gold wire; a collar at either end of it
    S.path([[-8.6, 0, 0], [-5.5, .10, 0], [-2.4, 0, 0], [3.2, 0, 0]], 1.32, 1.22, D, ids.hilt, 0, 10); { const Q = []; for (let k = 0; k <= 54; k++) { const a = k / 54 * TAU * 6.5; Q.push([lerp(-7.6, 2.4, k / 54), Math.cos(a) * 1.36, Math.sin(a) * 1.36]); } S.path(Q, .13, .13, C.gold, ids.gem, 0, 5); }
    const ring = (x, a, b, n = 12) => Array.from({ length: n }, (_, k) => [x, Math.cos(k / n * TAU) * a, Math.sin(k / n * TAU) * b]); for (const [x, k] of [[-8.7, 1], [2.6, 1.05]]) S.loft([ring(x, 1.4 * k, 1.4 * k), ring(x + .25, 1.75 * k, 1.7 * k), ring(x + .7, 1.75 * k, 1.7 * k), ring(x + .95, 1.4 * k, 1.4 * k)], C.gold, ids.hilt);
    // the guard: two claws, faceted, ground to points: one toward the edge that leans on along the blade, one toward the spine that comes back over his hand
    const claw = (P, w0, col) => { const n = 12, L = P.length - 1, pt = t => { const s = t * L, i = Math.min(L - 1, Math.floor(s)), f = s - i, q = k => P[cl(i + k, 0, L)]; return [0, 1, 2].map(e => { const a = q(-1)[e], b = q(0)[e], c = q(1)[e], d = q(2)[e]; return .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f * f * f); }); }, rs = []; for (let k = 0; k <= n; k++) { const t = k / n, p = pt(t), d = nrm(sub(pt(Math.min(1, t + .02)), pt(Math.max(0, t - .02)))), w = [-d[1], d[0], 0], h = w0 * (1 - t) ** .75 + .02, z = .95 * (1 - t) ** .6 + .02; rs.push([madd(p, w, h), madd(p, w, h * .1, [0, 0, 1], z), madd(p, w, -h), madd(p, w, h * .1, [0, 0, 1], -z)]); } S.loft(rs, col, ids.hilt); };
    claw([[3.9, -.6, 0], [3.4, 3.2, 0], [4.6, 6.6, 0], [8.4, 9.4, 0]], 1.35, C.gold); claw([[3.9, .6, 0], [4.4, -3.0, 0], [3.0, -6.0, 0], [-1.6, -8.6, 0]], 1.35, C.gold); claw([[3.2, 2.0, 0], [2.2, 3.6, 0], [.4, 4.6, 0]], .62, C.gold);
    // where they meet: a leaf of dark steel laid down each face of the blade, its rib gold, its point out along the groove
    for (const z of [1, -1]) { S.loft([[2.9, .3], [3.6, 1.5], [4.8, 1.75], [6.6, 1.15], [8.4, .5], [9.6, .03]].map(([x, h]) => [[x, .15 + h, z * .62], [x, .15, z * 1.12], [x, .15 - h, z * .62], [x, .15, z * .45]]), '#26323a', ids.blade, .3); S.path([[3.2, .15, z * 1.08], [6.6, .15, z * 1.06], [9.2, .15, z * .70]], .20, .06, C.goldLt, ids.gem, 0, 5); }
    // the ring it hangs by: thicker at the foot, a spur either side of it
    { const n = 18; S.loft(Array.from({ length: n + 1 }, (_, k) => { const a = k / n * TAU, w = .40 + .34 * (1 - Math.cos(a)) / 2, c = [-10.9 + Math.cos(a) * 1.95, Math.sin(a) * 1.95, 0], o = [Math.cos(a), Math.sin(a), 0]; return Array.from({ length: 6 }, (_, j) => { const h = j / 6 * TAU; return madd(c, o, Math.cos(h) * w, [0, 0, 1], Math.sin(h) * w * .9); }); }), C.gold, ids.hilt); } for (const s of [1, -1]) claw([[-10.6, 1.7 * s, 0], [-11.6, 2.9 * s, 0], [-13.4, 3.5 * s, 0]], .55, C.gold); return S.geo(); }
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
    for (const q of this.part) { const f = ax[q.j], { o, x, y, z } = f, s = q.j / N, fold = q.kind === 'stud' ? 1 - .86 * (mode === 'rolled' ? 1 : mode === 'unroll' ? sm((q.j - st.p * N + 1.6) / 1.4) : 0) : 1, B0 = fold < 1 ? this.base[q.j] : null, show = q.kind === 'lit' ? !free && s <= lit : q.kind === 'dim' ? !free && s > lit : true;
      for (let k = q.a * 3; k < q.b * 3; k += 3) { if (!show) { P[k] = o[0]; P[k + 1] = o[1]; P[k + 2] = o[2]; continue; } let a = A[k], b = A[k + 1], c = A[k + 2]; if (B0) { a = B0[0] + (a - B0[0]) * fold; b = B0[1] + (b - B0[1]) * fold; c *= fold; } const u = B[k], v = B[k + 1], w = B[k + 2]; for (let i = 0; i < 3; i++) { P[k + i] = o[i] + x[i] * a + y[i] * b + z[i] * c; Q[k + i] = x[i] * u + y[i] * v + z[i] * w; } } }
    this.pa.needsUpdate = this.na.needsUpdate = true;
    // the thread, from the throat through every plate
    const L = this.nodes; L.length = 0; L.push(madd(O, X, 3.4)); for (let j = 0; j < N; j++) { const f = ax[j], h = REST[j].L / 2; L.push(madd(f.o, f.x, -h), madd(f.o, f.x, h * (j === N - 1 ? .2 : 1))); } this.free = free;
    this.line.visible = free || mode === 'unroll' || mode === 'rolled'; if (this.line.visible) { const T = this.thread; for (let r = 0; r <= 2 * N; r++) { const d = nrm(sub(L[Math.min(2 * N, r + 1)], L[Math.max(0, r - 1)])), u = nrm(cross(d, Math.abs(d[2]) < .9 ? [0, 0, 1] : [0, 1, 0])), w = cross(d, u); for (let k = 0; k < 6; k++) { const a = k / 5 * TAU, e = .32; T.set(r, k, madd(L[r], u, Math.cos(a) * e, w, Math.sin(a) * e)); } } T.done(); }
    // (the point of it, for the light that jumps off it as it locks)
    { const f = ax[N - 1]; this.tip = madd(f.o, f.x, REST[N - 1].L / 2); }
    // where the thread has got to, as it locks
    this.front = mode === 'lock' || mode === 'pulse' ? (s => { const j = Math.min(N - 1, Math.floor(s * N)), f = ax[j]; return madd(f.o, f.x, (s * N - j - .5) * REST[j].L); })(cl(st.q, 0, 1)) : null;
    this.edge = ax; }
}
