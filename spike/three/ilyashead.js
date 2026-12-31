// The head of Ilyas: his own, not one of the generator's (head_data.js), since the detail pass he asked for on 31 December 2026. A lean elf in his early thirties: a
// straight brow that stands over the eye, a long narrow nose with a high bridge, cheekbones cut back toward the ear with a hollow under each, a jaw with a corner to it.
// In the head's own places: x forward, y up, z out to his right. His eyes are at y .6, his mouth at -5, his chin at -8.9.
import * as M from './model.js';
import { Grid, Solid, TAU, cl, lerp, ease, sub, mul, nrm, cross, dot, mix, madd, lin } from './shape.js';
import { spline, faceSheet } from './silverface.js';
import { FacePaint } from './drawnface.js';
import { ids } from './ink.js';
const PI = Math.PI, D = PI / 180, H = 25, C = M.COL, ga = (v, c, s) => Math.exp(-(((v - c) / s) ** 2));
// the middle of his face from the side, before nose and lips
const MID = spline([[-9.7, 6.0], [-9.1, 7.10], [-8.6, 7.86], [-8.0, 8.30], [-7.4, 8.32], [-6.8, 8.04], [-6.3, 7.84], [-5.7, 7.94], [-5, 8.06], [-4.3, 8.12], [-3.3, 8.12], [-2, 8.04], [-.6, 7.94], [.6, 7.98], [1.4, 8.26], [2.1, 8.74], [2.7, 8.98], [3.5, 8.92], [4.9, 8.70], [6.1, 8.36], [7.4, 7.72], [8.6, 6.76], [9.6, 5.5]]);
// how far his nose stands off it, and how wide its ridge is
const NOSE = spline([[-3.50, 0], [-3.24, .20], [-3.02, .86], [-2.80, 1.66], [-2.50, 2.24], [-2.14, 2.42], [-1.72, 2.26], [-1.1, 1.94], [-.4, 1.62], [.4, 1.26], [1.1, .84], [1.8, .40], [2.5, .08], [3.0, 0]]), RIDGE = spline([[-3.4, .84], [-2.8, .92], [-2.2, .90], [-1.7, .74], [-1, .62], [0, .60], [1, .74], [2.4, 1.3]]);
// half his width at each height, and how square the front of him is there
const WIDE = spline([[-9.7, 1.5], [-9.0, 2.12], [-8.2, 2.76], [-7.3, 3.42], [-6.2, 4.16], [-5, 4.78], [-3.4, 5.36], [-1.6, 5.76], [-.4, 5.90], [1.4, 5.86], [3.2, 5.76], [5, 5.58], [7, 5.12], [8.6, 4.4], [9.6, 3.7]]), SQ = spline([[-9.6, 2.15], [-6, 2.12], [-3, 2.16], [0, 2.34], [3, 2.50], [7, 2.34]]);
// the line of his jaw: how low his face goes, by how far round (0 the middle of his chin): level along the chin, up in a straight line to the corner under the ear
const JAW = spline([[0, -8.94], [9, -8.92], [20, -8.62], [34, -7.92], [50, -7.10], [64, -6.40], [76, -5.72], [86, -4.72], [96, -3.76], [108, -3.10], [122, -2.5]]);
const XC = -.5, BACK = 7.2;
function at(th, y) { const t = th * D, s = Math.abs(Math.sin(t)), c = Math.cos(t), A = c > 0 ? MID(y) - XC : BACK, B = WIDE(y), p = c > 0 ? SQ(y) : 2.1, r = 1 / ((Math.abs(c) / A) ** p + (s / B) ** p) ** (1 / p), z = r * s, sg = th < 0 ? -1 : 1, a = Math.abs(th); let x = XC + r * c, zz = z; const out = [c, s];
  if (c > 0) { let f = NOSE(y) * Math.exp(-((z / RIDGE(y)) ** 2.4));
    f += .60 * ga(z, 1.06, .38) * ga(y, -2.52, .44) - .20 * ga(z, 1.62, .34) * ga(y, -2.55, .62);                      // its wings, and the crease beside each
    f += -1.16 * ga(z, 2.75, 1.50) * ga(y, .78, 1.08) - .40 * ga(z, 1.42, .56) * ga(y, .85, .9) + .54 * ga(z, 3.08, 1.18) * ga(y, .52, .80);   // the hollow of the eye, deepest by his nose, and the eye in it
    f += .34 * ga(z, 2.9, 1.9) * ga(y, 2.55, .62) - .10 * ga(z, 0, .55) * ga(y, 2.9, .5);                                // the bone of his brow, a dip in the middle of it
    const w = cl(1 - (z / 2.45) ** 2, 0, 1), bow = 1 - .22 * ga(z, 0, .28) - .10 * cl((z - 1.1) / 1.2, 0, 1);
    f += .56 * w ** .8 * bow * ga(y, -4.60 - .08 * (z / 1.4) ** 2 * (z < 2.4 ? 1 : 0), y > -4.6 ? .32 : .36) + .66 * w ** 1.1 * ga(y, -5.46 + .10 * (z / 1.6) ** 2, y < -5.5 ? .40 : .38) - .46 * cl(1 - (z / 2.5) ** 2, 0, 1) ** .5 * ga(y, -5.0, .13) - .20 * ga(z, 2.30, .32) * ga(y, -5.04, .38);   // his lips, thin, the line between them, their corners
    f -= .12 * ga(z, 0, .30) * ga(y, -3.85, .45); f += .10 * ga(z, .62, .28) * ga(y, -3.9, .45);                        // the groove over his lip
    f += .16 * ga(z, 1.0, .9) * ga(y, -7.9, .75) - .10 * ga(z, 0, .4) * ga(y, -7.9, .6) - .16 * ga(z, 0, 1.6) * ga(y, -6.45, .34);   // his chin, square to the front, and the dip under the lip
    f -= .10 * ga(z, 2.7 + (-3.3 - y) * .25, .34) * ga(y, -3.9, 1.0);                                                    // the line from the nose to the corner of the mouth
    x += f; }
  const e = .60 * ga(a, 50, 16) * ga(y, -.95 + (a - 47) * .022, .80) - .62 * ga(a, 52, 17) * ga(y, -3.7 + (a - 50) * .02, 1.25) + .46 * ga(a, 80, 11) * ga(y, -5.0, 1.0) - .22 * ga(a, 66, 10) * ga(y, 2.2, 1.2); x += out[0] * e; zz += out[1] * e; return [x, y, zz * sg]; }   // his cheekbones; the hollow under each; the corner of his jaw; his temples
export const ilyasFace = () => faceSheet(at, JAW, XC, { edge: .82, R: 98, C: 95 });

// ---------- his face, drawn ----------
// his eyes are lit from inside: what is let through a little in the picture (drawnface.js). The light goes out of them with his magic (ink.js, eyeDr)
const EYE = ['#ffffff', '#d9fffa', '#1f8f88', '#ffffff', '#8fe3d8', '#3c9a93'];
export function faceTex() { const F = new FacePaint(C.skin, 60), Dk = C.skinDk, Lt = '#54425a', Vi = '#231a2b';
  // the planes of it: the sockets and under the cheekbones dark, the brow, the cheekbone, the ridge of the nose and the chin a little light
  F.sides(s => { void s;
    F.soft(2.7, 1.35, 2.5, 1.15, Dk, .80); F.soft(1.35, .75, .85, 1.35, Dk, .62); F.soft(4.5, -3.6, 1.15, 2.5, Dk, .34, .42); F.soft(3.0, -.75, 2.0, .55, Dk, .42);
    F.soft(3.95, -1.35, 1.7, .62, Lt, .55, -.28); F.soft(2.9, 3.5, 2.3, .85, Lt, .34); F.soft(1.9, -8.0, 1.0, .8, Lt, .22);
     F.line([[1.28, -2.05], [1.58, -2.45], [1.50, -2.95]], .13, Dk, .85); });
  F.line([[0, 2.4], [.02, .6], [0, -1.4]], .55, Lt, .32); F.soft(0, -2.15, .62, .5, Lt, .55); F.soft(0, -3.45, 1.35, .34, Dk, .85); F.soft(0, -6.35, 1.7, .42, Dk, .70); F.soft(0, 6.4, 5.5, 1.1, Dk, .40);
  F.sides(() => F.shape('#0a070d', .95, [[.42, -3.10], [.74, -2.98], [1.06, -3.06]], [[1.06, -3.06], [.78, -3.24], [.42, -3.10]]));
  // his mouth: the line of it, level, a little down at the corners; the upper lip in shade, the lower with the light on it
  F.shape(Vi, .85, [[-2.35, -5.08], [-1.2, -4.66], [-.42, -4.50], [0, -4.60], [.42, -4.50], [1.2, -4.66], [2.35, -5.08]], [[2.35, -5.08], [1.1, -5.02], [0, -5.06], [-1.1, -5.02], [-2.35, -5.08]]);
  F.shape('#5a4356', .80, [[-1.75, -5.12], [-.8, -5.10], [0, -5.14], [.8, -5.10], [1.75, -5.12]], [[1.75, -5.12], [1.0, -5.66], [0, -5.80], [-1.0, -5.66], [-1.75, -5.12]]);
  F.line([[-2.50, -5.16], [-1.6, -5.00], [-.6, -5.04], [0, -5.09], [.6, -5.04], [1.6, -5.00], [2.50, -5.16]], .13, '#070409', 1);
  F.sides(() => {
    // the eye: long and narrow, the inner corner low, the upper lid nearly straight
    const up = [[1.16, .26], [1.70, .74], [2.55, 1.06], [3.45, 1.08], [4.55, .74]], lo = [[4.55, .74], [3.75, .30], [2.75, .10], [1.85, .10], [1.16, .26]];
    F.shape(Dk, .9, [[.98, .16], [1.6, .92], [2.55, 1.36], [3.6, 1.40], [4.95, .86]], [[4.95, .86], [3.8, .08], [2.7, -.16], [1.8, -.14], [.98, .16]]);
    F.eye(up, lo, 2.84, .62, .66, EYE, 1.02);
    F.lash('#060308', [[1.02, .22], [1.66, .80], [2.55, 1.13], [3.48, 1.16], [4.70, .80], [5.10, .92]], [[5.10, .92], [4.62, .98], [3.55, 1.42], [2.5, 1.40], [1.55, 1.02], [1.02, .22]]);
    F.line([[1.45, .02], [2.4, -.06], [3.5, .06], [4.4, .52]], .09, '#060308', .9); F.line([[1.55, 1.52], [2.6, 1.86], [3.7, 1.82], [4.8, 1.32]], .10, Dk, .95); 
    // the brow: his hair's own gold gone dark, straight, low by the nose, lifting to the outside
    F.shape('#6f5f3c', 1, [[.92, 2.06], [1.7, 2.62], [3.0, 3.08], [4.2, 3.18], [5.35, 2.62]], [[5.35, 2.62], [4.2, 2.80], [3.0, 2.58], [1.8, 2.10], [.98, 1.62], [.92, 2.06]]);
    for (let i = 0; i < 15; i++) { const u = i / 14, v = (i * 7 % 5) / 4, q = z => [z, lerp(1.62, 2.06, v) + (z - .95) * lerp(.52, .58, v) - .067 * (z - .95) ** 2 * lerp(1.0, 1.06, v)], z = lerp(1.05, 4.2, u); F.line([q(z), q(z + .5), q(Math.min(5.2, z + 1.0))], .055, i % 3 ? '#96825a' : '#b8a673', .8); } });
  return F.done(); }

// ---------- his ears ----------
// long, laid back along the hair: a leaf with a rolled rim and a hollow in it that runs out to the point. u: how far along; the ring there goes round the rim and in over the hollow
const EA = [-1.0, -2.3, 5.80], EL = 18.6, line3 = u => { const t = u; return [EA[0] - EL * (.62 * t + .06 * t * t), EA[1] + EL * (.70 * t - .05 * t * t + .05 * Math.sin(t * PI)), EA[2] + EL * (.70 * t - .16 * t * t)]; };
const EW = spline([[0, 1.7], [.07, 2.45], [.17, 2.95], [.30, 2.80], [.48, 2.12], [.68, 1.34], [.86, .62], [.96, .22], [1, .05]]), n3 = nrm([.52, -.02, 1]);
function earRing(u, fat = 1, shut = 0) { const a = line3(Math.max(0, u - .01)), b = line3(Math.min(1, u + .01)), d = nrm(sub(b, a)), w = nrm(cross(n3, d)), n = cross(d, w), c = line3(u), W = EW(u) * fat, th = .62 * Math.min(1, W / 1.1) * fat, deep = (1 - shut) * 1.05 * Math.min(1, W / 2) * (1 - ease((u - .55) / .4)), Q = [], N = 22;
  for (let k = 0; k < N; k++) { const h = k / N * TAU, x = Math.cos(h), y = Math.sin(h), out = y > 0; let v = y * th; if (out) v -= deep * cl(1 - (x / .80) ** 2, 0, 1) ** .8; else v -= .55 * Math.min(1, W / 2) * (1 - x * x); Q.push(madd(c, w, x * W + .25 * W * (1 - u) * (x < 0 ? -1 : 0), n, v)); } return Q; }
export function ear(S, s, bands) { const flip = q => [q[0], q[1], q[2] * s], us = []; for (let i = 0; i <= 26; i++) us.push((i / 26) ** 1.12); const rings = us.map(u => earRing(u).map(flip)), id = s > 0 ? ids.earR : ids.earL, c0 = S.c.length / 3;
  S.loft(rings, C.skin, id); { const n = 23, dk = lin('#241a2b'), sk = lin(C.skin); for (let r = 0; r < rings.length; r++) for (let k = 0; k < n; k++) { const h = (k % 22) / 22 * TAU, x = Math.cos(h), y = Math.sin(h), q = y > .05 ? cl(1 - (x / .72) ** 2, 0, 1) * (1 - ease((us[r] - .62) / .3)) : 0; for (let j = 0; j < 3; j++) S.c[(c0 + r * n + k) * 3 + j] = lerp(sk[j], dk[j], q * .85); } }
  // the inner fold, from over the hole of it up along the hollow
  { const P = []; for (let i = 0; i <= 8; i++) { const u = lerp(.05, .50, i / 8), a = line3(u), b = line3(u + .01), d = nrm(sub(b, a)), w = nrm(cross(n3, d)), n = cross(d, w); P.push(flip(madd(a, w, EW(u) * lerp(-.40, .22, i / 8), n, -.10))); } S.path(P, .34, .16, '#33263a', id, 0, 6); }
  // where it is joined to his head, and the little flap before the hole
  S.egg(flip([-.35, -2.6, 5.75]), [1.05, .2, 0], [-.2, 1.25, 0], [0, 0, .62], C.skin, id, 0, 6, 9);
  if (!bands) return;
  // two gold cuffs, each a rolled band with a line cut round it; between them a fine one
  for (const [u0, u1, k] of [[.385, .435, 1.045], [.590, .630, 1.08]]) { const at = [0, .16, .5, .84, 1].map((t, i) => earRing(lerp(u0, u1, t), k * [.97, 1.04, 1.0, 1.04, .97][i], 1).map(flip)); S.loft(at, C.gold, ids.hilt, 0, null); }
  S.loft([earRing(.500, 1.02, 1).map(flip), earRing(.505, 1.09, 1).map(flip), earRing(.516, 1.09, 1).map(flip), earRing(.521, 1.02, 1).map(flip)], C.goldLt, ids.gem);
  // the stone in his lobe, set in a gold ring
  const p = flip([-.75, -4.15, 6.15]), o = nrm([.35, -.1, s]); { const x = nrm(cross([0, 1, 0], o)), y = cross(o, x), Q = []; for (let k = 0; k <= 12; k++) Q.push(madd(p, x, Math.cos(k / 12 * TAU) * .80, y, Math.sin(k / 12 * TAU) * .80, o, .12)); S.path(Q, .20, .20, C.gold, ids.hilt, 0, 5); S.egg(p, mul(x, .64), mul(y, .64), mul(o, .50), C.cyan, ids.gem, 1, 6, 10); } }

// ---------- his hair ----------
// combed back off his brow and left to stand: under it a sheet close to the skull, over that locks in clumps, each clump one long lock and those that run in with it
const SK = [-.8, 2.5, 0], SR = [8.45, 8.7, 6.05]; let PT = null;
const far = d => { if (!PT) { const own = M.headPts(), P = Array.from(own).concat(Array.from(ilyasFace().P)); PT = []; for (let i = 0; i < P.length; i += 3) { if (i < own.length && P[i] > -2 && P[i + 1] < 9.2 || i >= own.length && (P[i + 1] < 0 || P[i] < -2)) continue; const v = sub([P[i], P[i + 1], P[i + 2]], SK), l = Math.hypot(...v); PT.push([v[0] / l, v[1] / l, v[2] / l, l]); } } let w = 0, r = 0; for (const q of PT) { const c = 1 - (q[0] * d[0] + q[1] * d[1] + q[2] * d[2]); if (c > .03) continue; const k = Math.exp(-c * 220); w += k; r += q[3] * k; } return w > 1e-6 ? r / w : 0; };
// a place on it: e how high round to the side its line runs (90 over the crown, 0 along the side of his head), a how far back along that line from his brow
const mer = (e, a, s, up = 0) => { const E = e * D, A = a * D, u = [Math.cos(A), Math.sin(A) * Math.sin(E), Math.sin(A) * Math.cos(E) * s], o = nrm(u.map((v, i) => v / SR[i])), v = u.map((q, i) => q * SR[i]), d = nrm(v); return [madd(SK, d, Math.max(Math.hypot(...v), far(d) + .10), o, up), o]; };
// where it starts: a point over the middle of his brow, back at the temples, down before the ears
const brow = (x, y, z) => Math.max(y - (7.45 - .75 * Math.exp(-z * z / .9) - 1.35 * Math.max(0, Math.sqrt((Math.abs(z) - 3.0) ** 2 + .35) + Math.abs(z) - 3.3) / 2), 1.5 - Math.max(0, 3.0 - y) * .92 - x), LINE = new Map();
const line = e => { const q = Math.round(e * 2) / 2; if (!LINE.has(q)) { let a = 6, b = 110; for (let i = 0; i < 14; i++) { const m = (a + b) / 2, [p] = mer(q, m, 1); brow(p[0], p[1], p[2]) > 0 ? b = m : a = m; } LINE.set(q, b); } return LINE.get(q); };
const TONE = ['#dccfa4', '#c8b886', '#e8dfc1', '#d2c395', '#b8a570'], ROOT = '#7e6b3e', TIP = '#f6f0dc';
// a lock: along points, flat to what is under it, a ridge down its back; dark at the root, light at the point
function lock(S, Q, w, th, col, id, o = {}) { const n = Q.length, rings = [], c0 = S.c.length / 3, K = 8; for (let i = 0; i < n; i++) { const t = i / (n - 1), a = Q[Math.max(0, i - 1)], b = Q[Math.min(n - 1, i + 1)], d = nrm(sub(b, a)), out = nrm(sub(Q[i], SK)), sd = nrm(cross(d, madd(out, d, -dot(out, d)))), up = cross(sd, d), k = t < .16 ? lerp(.62, 1, ease(t / .16)) : t < (o.full ?? .42) ? 1 : (1 - ((t - (o.full ?? .42)) / (1 - (o.full ?? .42))) ** 1.35) ** .9, ww = Math.max(.02, w * k), hh = Math.max(.02, th * (k * .7 + .3 * Math.sqrt(k)));
    rings.push([[1, 0], [.62, .55], [0, 1], [-.62, .55], [-1, 0], [-.55, -.42], [0, -.55], [.55, -.42]].map(([x, y]) => madd(Q[i], sd, x * ww, up, y * hh))); }
  S.loft(rings, col, id); const a = lin(ROOT), m = lin(col), z = lin(TIP); for (let i = 0; i < n; i++) { const t = i / (n - 1), q = t < .38 ? mix(a, m, ease(t / .38)) : mix(m, z, ease((t - .45) / .55) * .75); for (let k = 0; k <= K; k++) for (let j = 0; j < 3; j++) S.c[(c0 + i * (K + 1) + k) * 3 + j] = q[j]; } }
// the way one goes: off the skull at p along d0, over to d1 by the middle of it, to d2 at the end
const run = (p, d0, d1, d2, L, n = 9) => { const Q = [p]; let q = p; for (let i = 1; i < n; i++) { const t = (i - .5) / (n - 1), d = nrm(t < .5 ? mix(d0, d1, ease(t * 2)) : mix(d1, d2, ease(t * 2 - 1))); q = madd(q, d, L / (n - 1)); Q.push(q); } return Q; };
export function hair() { const S = new Solid(), R = 18, N = 81, g = new Grid(R, N, { flip: true }), K = [], P = [], r = M.rng(19);
  for (let c = 0; c < N; c++) { const q = lerp(-3, 183, c / (N - 1)), s = q > 90 ? -1 : 1, e = s > 0 ? q : 180 - q, a0 = line(e) + (.5 * Math.sin(c * 2.3) + .4 * Math.sin(c * 5.1)) * ease((e - 4) / 24), a1 = lerp(124, 172, ease((e + 14) / 60)); for (let i = 0; i < R; i++) { const t = i / (R - 1), [p] = mer(e - 6 * t * t, lerp(a0, a1, t), s, .02 + .95 * ease(t * 3.2) + .5 * Math.sin(PI * t) + .10 * Math.cos(c * 1.9) * ease(t * 4)); g.set(i, c, p); P.push(p); K.push(mix(lin(ROOT), lin(TONE[(c * 5 + (c >> 2)) % 5]), .12 + .30 * ease(t * 1.4))); } }
  g.done(); const N2 = new Float32Array(R * N * 3); let ix = 0; for (let c = 0; c < N; c++) for (let i = 0; i < R; i++) { const j0 = (i * N + c) * 3, p = P[ix], o = nrm([0, 1, 2].map(j => (p[j] - SK[j]) / SR[j] ** 2)), v = nrm([0, 1, 2].map(j => g.N[j0 + j] * .35 + o[j] * .65)); for (let j = 0; j < 3; j++) N2[j0 + j] = v[j]; ix++; }
  S.add(g.P, N2, g.geo.index.array, C.hairDk, H + 4); ix = 0; for (let c = 0; c < N; c++) for (let i = 0; i < R; i++) { const l = K[ix++]; for (let j = 0; j < 3; j++) S.c[(i * N + c) * 3 + j] = l[j]; }
  // the clumps: [how far round to the side, how far back from the line of the hair, length, width, lift at the root, where it points in the middle and at the end (back, up)]
  let n = 0; const j = k => (r() - .5) * k, clump = (e, back, s, L, w, lift, m, z, side = .4) => { const a = line(e) + back, [p, o] = mer(e, a, s, .15), [p2] = mer(e, a + 7, s, .15), t = nrm(sub(p2, p)), out = Math.cos(e * D) * s, d0 = nrm(madd(t, o, lift)), d1 = nrm([m[0] + j(.10), m[1] + j(.12), out * side + j(.10)]), d2 = nrm([z[0] + j(.14), z[1] + j(.16), out * side * .8 + j(.12)]), own = H + (n * 7 + 3) % 30, id = () => own, col = () => TONE[n++ % 5], sd = nrm(cross(d1, o));
    const root = madd(p, t, back < 6 ? -.7 : -1.3, o, -.35), main = run(root, d0, d1, d2, L, 12); lock(S, main, w, w * .36, col(), id());
    for (const [q, l, k, h] of [[1.15, .80, .60, -.55], [-1.15, .70, .55, -.50], [.30, .90, .26, .62]]) { const b = madd(root, sd, q * w * .62, o, h * w * .5), dd = nrm(madd(d2, sd, q * .24, [0, 1, 0], j(.10))); lock(S, run(b, nrm(madd(d0, sd, q * .22)), nrm(madd(d1, sd, q * .15)), dd, L * l * (.94 + r() * .12), 8), w * k, w * k * .42, col(), id(), { full: .36 }); } };
  for (const [e, back, L, w, lift, m, z, sd] of [
    // along the brow, standing up off it and going over
    [90, 1, 15.5, 1.75, .94, [-.60, .92], [-.88, .56]], [68, 1.5, 16, 1.85, .86, [-.64, .86], [-.90, .52], .56], [47, 2, 15, 1.75, .74, [-.72, .70], [-.96, .40], .72], [27, 3, 13, 1.55, .55, [-.90, .40], [-1, .20]],
    // over the crown, the longest
    [79, 22, 20, 2.1, .66, [-.72, .84], [-.90, .60], .55], [55, 23, 20, 2.1, .60, [-.78, .72], [-.94, .48], .72], [33, 24, 17.5, 1.9, .52, [-.86, .50], [-.98, .30], .78], [13, 20, 10.5, 1.4, .30, [-1, .42], [-1, .24], .2],
    [90, 46, 21, 2.1, .56, [-.80, .72], [-.96, .42]], [66, 48, 20.5, 2.05, .48, [-.88, .56], [-1, .30], .60], [43, 48, 18, 1.9, .42, [-.96, .30], [-1, .12], .70], [22, 50, 12.5, 1.5, .26, [-1, .22], [-1, .06], .2],
    // the back of his head, lower and closer
    [78, 74, 18, 1.95, .36, [-1, .26], [-1, .02]], [52, 76, 16.5, 1.85, .32, [-1, .06], [-1, -.14]], [28, 74, 13.5, 1.6, .26, [-1, -.18], [-.96, -.30]], [90, 98, 14.5, 1.75, .26, [-1, -.12], [-.92, -.34]], [62, 98, 13, 1.65, .22, [-.96, -.32], [-.84, -.54]], [34, 96, 11, 1.45, .18, [-.88, -.50], [-.74, -.68]]]) for (const s of e === 90 ? [1] : [1, -1]) clump(e, back + j(3), s, L * (.93 + r() * .11), w * .95, lift * (back < 6 ? .80 : .92), m, z, (sd ?? .4) * .62);
  // along his brow, thin ones between the clumps, some standing, some gone over to a side
  for (const [e, L, w, u, b, z] of [[84, 11, .72, .98, -.52, .10], [76, 15.5, .62, .92, -.62, -.10], [61, 12.5, .70, .90, -.55, .22], [54, 9.5, .55, .98, -.30, .30], [40, 13, .62, .78, -.70, .20], [33, 8.5, .55, .86, -.42, .34]]) for (const s of [1, -1]) { const [p, o] = mer(e, line(e) - .6 + j(1), s, .1); lock(S, run(madd(p, o, .1), nrm([.18, 1, z * s]), nrm([b, u, (z * .6) * s + j(.10)]), nrm([-.95, .42 + j(.3), z * s * .5]), L * (.80 + r() * .17), 10), w, .34, TONE[n % 5], H + (n++ * 7 + 3) % 30, { full: .30 }); }
  // the side of his head, close, over the top of the ear and back
  for (const s of [1, -1]) for (const [e, b, L, w, dn] of [[19, 3, 9.0, 1.15, .02], [9, 2, 8.2, 1.10, -.10], [-1, 3, 7.2, 1.05, -.30], [-9, 6, 5.6, .95, -.52]]) { const [p, o] = mer(e, line(e) + b, s, .12), [q] = mer(e, line(e) + b + 8, s, .12), d = nrm(sub(q, p)); lock(S, run(madd(p, d, -1.0), nrm(madd(d, o, .20)), nrm([-1, dn, .10 * s]), nrm([-1, dn - .08, .02 * s]), L, 8), w, .34, TONE[n % 5], H + (n++ * 7 + 3) % 30, { full: .45 }); }
  // the nape, short, in rows that lie down on his neck; before each ear; and what has come forward over his brow
  for (const [y, x0, L, zs] of [[.2, -8.7, 7.4, [0, 2.1, 4.0, 5.3]], [-2.4, -8.3, 6.4, [1.0, 2.9, 4.6]], [-4.6, -7.4, 5.2, [0, 1.9, 3.5]]]) for (const z of zs) for (const s of z ? [1, -1] : [1]) { const x = x0 + z * z * .115, k = 1 - z / 9; lock(S, run([x, y + j(.5), z * s], nrm([-.42 * k, -.85, .12 * s]), nrm([-.30 * k, -.95, .05 * s]), nrm([-.72 * k, -.62, .16 * s]), L * (.9 + r() * .2), 7), 1.30, .42, TONE[n % 5], H + (n++ * 7 + 3) % 30, { full: .5 }); }
  for (const s of [1, -1]) { const [p] = mer(3, line(3) + 1, s, .2); lock(S, run(madd(p, [-.4, 1.6, 0], 1), nrm([.18, -1, .12 * s]), nrm([.02, -1, .02 * s]), nrm([.20, -1, -.10 * s]), 6.6, 8), .78, .34, TONE[2], H + 11); lock(S, run(madd(p, [-1.4, 1.5, 0], 1), nrm([.05, -1, .16 * s]), nrm([-.05, -1, .02 * s]), nrm([.05, -1, -.05 * s]), 5.2, 8), .66, .32, TONE[1], H + 18); }
  const curve = (Q, m = 13) => Array.from({ length: m }, (_, k) => { const u = k / (m - 1) * (Q.length - 1), i = Math.min(Q.length - 2, Math.floor(u)), f = u - i, [a, b, c, d] = [-1, 0, 1, 2].map(q => Q[cl(i + q, 0, Q.length - 1)]); return [0, 1, 2].map(q => .5 * (2 * b[q] + (c[q] - a[q]) * f + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * f * f + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * f * f * f)); });
  lock(S, curve([[5.2, 7.7, 1.4], [6.8, 9.5, 1.9], [8.5, 9.2, 2.7], [9.2, 7.3, 3.4], [9.0, 5.3, 4.0], [8.5, 3.6, 4.2]]), .92, .36, TONE[2], H + 20, { full: .3 }); lock(S, curve([[5.0, 7.9, .5], [6.7, 9.9, .7], [8.6, 9.9, 1.3], [9.6, 8.3, 2.0], [9.5, 6.6, 2.5], [9.1, 5.1, 2.6]]), .66, .30, TONE[0], H + 26, { full: .3 }); lock(S, curve([[5.2, 7.5, 2.2], [6.5, 8.8, 3.0], [7.8, 7.9, 3.9], [8.1, 6.0, 4.6], [7.6, 4.2, 5.1]]), .60, .28, TONE[1], H + 14, { full: .3 });
  return S.geo(); }
export const head = (bands = true) => () => M.head({ drawn: true, soft: .52, skin: C.skin, scalp: '#a08d5b', own: ilyasFace, hairline: (x, y, z) => Math.max(Math.min(brow(x, y, z) - 5.0, y + 4), Math.min(-3.6 - x - Math.max(0, 1.5 - y) * .22, y + 5.6)), earOf: (S, s) => ear(S, s, bands) });
