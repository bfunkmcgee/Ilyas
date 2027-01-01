// Ilyas as a 3D model: the parts that keep their shape (head, hair, hands, shoes, arc-blade) and the cloth painted once.
import * as THREE from 'three';
import * as HD from './head_data.js';
const { FACE, EAR } = HD;
import { Solid, TAU, cl, lerp, ease, add, sub, mul, nrm, cross, dot, len, mix, madd, lin } from './shape.js';
import { ids } from './ink.js';
export const COL = { cloth: '#0d0c14', cloth2: '#14121d', vest: '#171522', trouser: '#100f18', lining: '#0c2a24', skin: '#3b2d3d', skinDk: '#130e18', gold: '#dcae54', goldLt: '#f0cd80', hair: '#dccfa6', hairDk: '#b3a47a', glove: '#0c0b12', eye: '#c9fff6', cyan: '#7ff3e3', blade: '#173a3c', bladeDk: '#0b1c20', edge: '#efe0b4' };
const un = (s, T) => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return new T(a.buffer); };
const HS = 86;    // units to a metre, for the head
// (Far Verge's heads face z with x to their left: here x is forward and z to his right)
const conv = (d, n = false) => { const o = new Float32Array(d.length); for (let i = 0; i < d.length; i += 3) { const k = n ? 1 / 127 : HS / 200000; o[i] = d[i + 2] * k; o[i + 1] = d[i + 1] * k; o[i + 2] = -d[i] * k; } return o; };
// a face's points: its own, or how far each is from the plain face's (head_data.js, packed)
const pts = d => { if (d.p) return un(d.p, Int16Array); const b = un(HD.FACE_PLAIN.p, Int16Array), q = un(d.d, Int8Array), o = new Float32Array(b.length); for (let i = 0; i < o.length; i++) o[i] = b[i] + q[i] * d.k; return o; };
export const rng = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// an ear as its wearer has it, in the head's own places (s: 1 his right, -1 his left): its points, which way each faces, its triangles, how far along it each is (at: where it grows from, k: how big, where that is not as everyone's)
export const EARAT = [-1.2, -.3, -5.6], EARUP = nrm([-.62, .66, -.42]);
export function earShape(s, ear, man, drop = 0, at = EARAT, k = 1) { const Er = man ? HD.EAR_MAN : EAR, eP = conv(un(Er.p, Int16Array)), eN = conv(un(Er.n, Int8Array), true), J = Array.from(un(Er.i, Uint16Array)), Q = new Float32Array(eP.length), N = new Float32Array(eN.length), T = [], m = s > 0 ? -1 : 1;
  for (let i = 0; i < eP.length; i += 3) { let v = sub([eP[i], eP[i + 1], eP[i + 2]], EARAT); const t = dot(v, EARUP); v = madd(v, EARUP, Math.max(0, t) * ear[0], [-1, .15, -.62], Math.max(0, t) * ear[1]); T.push(t); const p = add(at, k === 1 ? v : mul(v, k)); Q[i] = p[0]; Q[i + 1] = p[1] - drop; Q[i + 2] = p[2] * m; N[i] = eN[i]; N[i + 1] = eN[i + 1]; N[i + 2] = eN[i + 2] * m; }
  if (s > 0) for (let i = 0; i < J.length; i += 3) [J[i], J[i + 1]] = [J[i + 1], J[i]]; return { Q, N, J, T }; }
// the part of it to one side of t: the rest drawn in to the middle of it there (keep: 1 what is past t, -1 what is before)
export function earPart(E, t, keep) { const c = [0, 0, 0]; let n = 0; E.T.forEach((q, i) => { if (Math.abs(q - t) < .35) { n++; for (let j = 0; j < 3; j++) c[j] += E.Q[i * 3 + j]; } }); const P = E.Q.slice(), out = q => (q - t) * keep < 0; E.T.forEach((q, i) => { if (out(q)) for (let j = 0; j < 3; j++) P[i * 3 + j] = c[j] / n; }); const J = []; for (let i = 0; i < E.J.length; i += 3) if (![0, 1, 2].every(k => out(E.T[E.J[i + k]]))) J.push(E.J[i], E.J[i + 1], E.J[i + 2]); return { Q: P, N: E.N, J, T: E.T, c: c.map(v => v / n) }; }

// ---------- the head ----------
// (o: whose face, his skin, his eyes' light, the shade of his cropped hair, how far his ears are drawn out, gold bands and a stone in them)
// how far forward a face stands at a height and a distance from its middle line: for what is laid on it (brows, lashes, a fringe)
const SURF = new Map(); export function surf(face) { if (!SURF.has(face)) { const P = conv(pts(face ? HD['FACE_' + face.toUpperCase()] : FACE)); SURF.set(face, (y, z) => { z = Math.abs(z); let w = 0, x = 0; for (let i = 0; i < P.length; i += 3) { if (P[i] < 1.5 || P[i + 2] < -.4) continue; const d = (P[i + 1] - y) ** 2 + (P[i + 2] - z) ** 2; if (d > .5) continue; const k = Math.exp(-d * 9); w += k; x += P[i] * k; } return w > 1e-6 ? x / w : 2; }); } return SURF.get(face); }
// a face's points moved by a rule, and which way each faces after it
export function bent(P, N, w) { const e = .05; for (let i = 0; i < P.length; i += 3) { const x = P[i], y = P[i + 1], z = P[i + 2], q = w(x, y, z), a = mul(sub(w(x + e, y, z), q), 1 / e), b = mul(sub(w(x, y + e, z), q), 1 / e), c = mul(sub(w(x, y, z + e), q), 1 / e), n = nrm(madd([0, 0, 0], cross(b, c), N[i], cross(c, a), N[i + 1], cross(a, b), N[i + 2])); for (let j = 0; j < 3; j++) { P[i + j] = q[j]; N[i + j] = n[j]; } } }
// the points of a head as they are, for what is laid close to it
export const headPts = face => conv(pts(face ? HD['FACE_' + face.toUpperCase()] : FACE));
export const FACEW = 12.4, FACEH = 15.5, FACET = 6.5;
const HERS = new Set(['sable', 'iyla', 'kessa', 'amri']); export const mouthOf = o => o.mouth ?? (HERS.has(o.face) && !o.own ? -4.70 : -5.05);
// (warp: the same face in another shape; what is painted on it and set in it goes where the rule takes it. ears: 'elf', the pointed ones, on whoever is not one)
export function head(o) {
  const S = new Solid(), Fc = o.face ? HD['FACE_' + o.face.toUpperCase()] : FACE, P = conv(pts(Fc)), N = conv(un(Fc.n, Int8Array), true), I = un(FACE.i, Uint16Array), P0 = o.warp ? P.slice() : P, wp = o.warp || ((x, y, z) => [x, y, z]); if (o.warp) bent(P, N, o.warp); if (o.sculpt) for (let i = 0; i < P.length; i += 3) { const q = o.sculpt(P[i], P[i + 1], P[i + 2]); P[i] = q[0]; P[i + 1] = q[1]; P[i + 2] = q[2]; }
  // (a woman's face is lit as one soft form: what the light falls on is part her own shape, part a smooth one)
  if (o.soft) for (let i = 0; i < N.length; i += 3) { const e = nrm([(P[i] + .5) / 64, (P[i + 1] + .3) / 88 * (P[i + 1] < 0 && P[i] > 1 ? .28 : 1), P[i + 2] / 40]), m = Math.max(o.soft, .92 * ease((-5.3 - P[i + 1]) / .8)), n = nrm([0, 1, 2].map(j => N[i + j] * (1 - m) + e[j] * m)); N[i] = n[0]; N[i + 1] = n[1]; N[i + 2] = n[2]; }
  // (a head of her own, `own`: its front takes the place of this one's; o.soft of it is lit as the smooth form, the rest as it is)
  const OW = o.own ? o.own() : null; if (OW) { const F = OW.N; for (let i = 0; i < F.length; i += 3) { const x = OW.P[i], y = OW.P[i + 1], z = OW.P[i + 2], e = nrm([(x + .5) / 64, (y + .3) / 88 * (y < 0 && x > 1 ? .28 : 1), z / 40]), m = o.soft, n = nrm([0, 1, 2].map(j => F[i + j] * (1 - m) + e[j] * m)); F[i] = n[0]; F[i + 1] = n[1]; F[i + 2] = n[2]; } }
  S.add(P, N, OW ? I.filter((_, k) => { const t = k - k % 3; return P[I[t] * 3] < -2.4 && P[I[t + 1] * 3] < -2.4 && P[I[t + 2] * 3] < -2.4; }) : I, o.skin, ids.face);
  if (OW) { for (let i = 0; i < P.length / 3; i++) { S.u[i * 2] = .015; S.u[i * 2 + 1] = .015; } const c0 = S.c.length / 3; S.add(OW.P, OW.N, OW.I, o.skin, ids.face); for (let i = 0; i < OW.P.length / 3; i++) { S.u[(c0 + i) * 2] = .5 + OW.P[i * 3 + 2] / FACEW; S.u[(c0 + i) * 2 + 1] = (FACET - OW.P[i * 3 + 1]) / FACEH; } }
  // (a face drawn as a picture, `drawn`: laid on from the front. FACEW, FACEH: how much of her it covers)
  if (o.drawn && !OW) for (let i = 0; i < P.length / 3; i++) { S.u[i * 2] = .5 + P[i * 3 + 2] / FACEW; S.u[i * 2 + 1] = (FACET - P[i * 3 + 1]) / FACEH; }
  // (where his lips meet: the generator's women's are a little higher than its men's)
  const mouthY = mouthOf(o);
  // (what face.js wants of it, to make it move: whose face, which points are her own head's, where the eyes and the lashes are)
  const mark = { o, P0: o.warp ? P0 : null, own: OW ? [S.p.length / 3 - OW.P.length / 3, OW.P.length / 3] : null, eyes: [], lash: [] };
  // brows and lips are painted on: vertices near them darkened. The rest of him is one skin, darker under the jaw
  if (!o.drawn) for (let i = 0; i < P.length / 3; i++) { const x = P0[i * 3], y = P0[i * 3 + 1], z = Math.abs(P0[i * 3 + 2]); let k = 1;
    k *= 1 - .55 * ease((-7.6 - y) / 1.6) * (x < (o.soft ? 3 : 6.6) ? 1 : 0);                                       // under the chin
    const ey = (y - 1.1) / 1.25, ez = (z - 2.62) / 1.9; if (x > 4) k *= 1 - (o.soft ? .34 : .62) * Math.exp(-(ey * ey + ez * ez));   // the sockets
    if (x > 6.2 && Math.abs(y - mouthY) < .3 && z < 2.1) k *= .34;                                          // the line of the mouth
    const lc = o.lips && x > 5.8 && z < 1.85 ? ease((.86 - .30 * z - Math.abs(y - mouthY + .08)) / .28) : 0;   // (her lips)
    if (x > 7 && y > -3.1 && y < -2.3 && z > .35 && z < 1.05) k *= o.soft ? .7 : .4;                               // the nostrils
    if (o.lines) k *= 1 - o.lines(x, y, z); if (lc > 0) { const L = [1, 3, 5].map(q => parseInt(o.lips.slice(q, q + 2), 16) / 255); for (let j = 0; j < 3; j++) S.c[i * 3 + j] += (L[j] - S.c[i * 3 + j]) * lc; }
    for (let j = 0; j < 3; j++) S.c[i * 3 + j] *= k; }
  // the skull under his hair: the part of it behind the hairline, lifted a little, in the hair's own shade
  const hairy = o.hairline || ((x, y, z) => Math.min(y - (6.6 + .7 * Math.exp(-z * z / 5) - Math.max(0, 5.4 - x) * 1.5), y + 4.6 - Math.max(0, x + 2) * 1.5));
  { const Q = P.slice(), J = []; for (let i = 0; i < Q.length; i++) Q[i] = P[i] + N[i] * .5; for (let t = 0; t < I.length; t += 3) if ([0, 1, 2].some(k => hairy(P0[I[t + k] * 3], P0[I[t + k] * 3 + 1], P0[I[t + k] * 3 + 2]) > 0)) J.push(I[t], I[t + 1], I[t + 2]); const c0 = S.c.length / 3; S.add(Q, N, J, o.scalp, ids.scalp, o.dyed ? .3 : 0); for (let i = 0; i < P.length / 3; i++) S.u[(c0 + i) * 2 + 1] = hairy(P0[i * 3], P0[i * 3 + 1], P0[i * 3 + 2]); }
  // the ears: the elf's own, drawn out long and laid back, two gold bands round each
  // (o.short: { s, t }: one of them ends at t; o.scar: what the skin is like toward that end)
  // (o.earOf: ears of his own, made on this head: ilyashead.js)
  for (const s of [1, -1]) { if (o.earOf) { o.earOf(S, s); continue; } let E = earShape(s, o.ear, o.man && o.ears !== 'elf', o.earDrop, o.earAt || (o.warp ? wp(...EARAT) : EARAT), o.earK || 1); const sh = o.short && o.short.s === s ? o.short : null; if (sh) E = earPart(E, sh.t, -1);
    const id = s > 0 ? ids.earR : ids.earL, c0 = S.c.length / 3; S.add(E.Q, E.N, E.J, o.skin, id); if (o.bands) E.T.forEach((t, i) => { S.u[(c0 + i) * 2] = t; });
    if (sh && sh.tint) E.T.forEach((t, i) => { const q = sh.tint(t, i); if (q) { const e = lin(q[0]); for (let j = 0; j < 3; j++) S.c[(c0 + i) * 3 + j] += (e[j] - S.c[(c0 + i) * 3 + j]) * q[1]; } });
    if (o.bands) S.egg([-.6, -3.6, 6.35 * s], [.75, 0, 0], [0, .75, 0], [0, 0, .5], COL.cyan, ids.gem, 1); }
  // his eyes, lit from inside, and the brows over them
  if (!o.drawn) for (const s of [1, -1]) { const c = wp(5.62, 1.05, 2.68 * s), out = nrm([.93, .02, .36 * s]), up = nrm([-.05, 1, .20 * s]), al = nrm(cross(up, out)), k = o.eyeK || 1, e0 = S.p.length / 3, mine = { s, c: madd(c, out, .02), al, up, out, ra: 1.42 * k, rb: .56 * k * k * (o.eyeH || 1), rc: .55 * k, v: [e0, e0 + 9 * 15], p: null };
    S.egg(madd(c, out, .02), mul(al, 1.42 * (o.eyeK || 1)), mul(up, .56 * (o.eyeK || 1) ** 2 * (o.eyeH || 1)), mul(out, .55 * (o.eyeK || 1)), o.eye, ids.eye, o.man ? 0 : 1, 8, 14); if (o.man && !o.iris) S.egg(madd(c, out, .26, al, -.05 * s), mul(al, .5), mul(up, .5), mul(out, .3), '#15100d', ids.eye, 0, 6, 10);
    if (o.iris) { const [r, col] = o.iris, e = .55 * (o.eyeK || 1); S.egg(madd(c, out, e - .16, al, -.05 * s), mul(al, r), mul(up, r), mul(out, .24), col, ids.eye, 0, 6, 12); S.egg(madd(c, out, e - .06, al, -.05 * s), mul(al, r * .56), mul(up, r * .56), mul(out, .2), '#0c0907', ids.eye, 0, 6, 10); }
    if (o.man) { mine.p = [e0 + 9 * 15, S.p.length / 3]; mine.v[1] = mine.p[1]; } mark.eyes.push(mine);
    const bx = o.brow[3] || 0, B = [[7.85 + bx, 2.35 + bx * .6, .7 * s], [7.65 + bx, 3.15, 2.0 * s], [6.75 + bx * .8, 3.65, 3.5 * s], [5.0, 3.1, 4.9 * s]].map(q => wp(...q)); if (o.browUp) { B[0][1] += 1.25 * o.browUp; B[1][1] += .55 * o.browUp; B[2][1] -= .15 * o.browUp; B[3][1] -= .75 * o.browUp; }   // (its inner end raised: a worn or a gentle face)
    if (o.soft) { const F = surf(o.face); B.length = 0; for (const [y, z] of [[3.15, .95], [3.5, 1.7], [3.85, 2.6], [3.95, 3.5], [3.6, 4.4], [3.0, 5.0]]) B.push(wp(F(y, z) + .10, y, z * s)); } S.path(B, o.brow[0], o.brow[1], o.brow[2], ids.brow); }
  // her lashes: dark along the upper lid, thickest at the outer corner and past it
  if (o.lash) for (const s of [1, -1]) { const l0 = S.p.length / 3, F = surf(o.face), e = (o.eyeK || 1) ** 2 * (o.eyeH || 1) * .56; S.loft([[.55, 1.2, .10], [.92, 2.0, .22], [1.02, 3.0, .30], [.72, 4.0, .34], [.95, 4.75, .24], [1.35, 5.3, .05]].map(([q, z, w]) => { const y = 1.05 + e * q + (z - 2.68) * .1; return [Math.max(F(y, z) + .16, z < 4 ? 6.02 - (z - 2.4) ** 2 * .12 : 0), y, z, w]; }).map(([x, y, z, w]) => [...wp(x, y, z), w]).map(([x, y, z, w]) => Array.from({ length: 6 }, (_, k) => { const q = k / 6 * TAU; return [x + Math.cos(q) * w, y + Math.sin(q) * w, z * s]; })), o.lash, ids.brow); mark.lash.push({ s, v: [l0, S.p.length / 3] }); }
  if (o.more) o.more(S, P, N, I, P0);
  const G = S.geo(); G.userData.face = mark; return G;
}

// ---------- the hair: spikes swept back, each a blade of hair with a flat root and a point ----------
export function hair() {
  const S = new Solid(), r = rng(7); let n = 0;
  const lock = (root, d0, d1, L, w, th, lift = 0) => { const rings = [], M = 9; let p = root.slice(), d = nrm(d0); const side0 = nrm(cross(d, nrm([root[0] * .5, root[1] + 1, root[2]])));
    for (let i = 0; i <= M; i++) { const t = i / M, k = Math.pow(1 - t, .72) * (t < .22 ? lerp(.72, 1, t / .22) : 1); const sd = nrm(sub(side0, mul(d, dot(side0, d)))), nn = cross(sd, d), a = Math.max(.02, w * k), b = Math.max(.02, th * k), ring = [];
      for (let j = 0; j < 8; j++) { const q = j / 8 * TAU, c = Math.cos(q), s = Math.sin(q); ring.push(madd(p, sd, a * Math.sign(c) * Math.abs(c) ** .8, nn, b * s * (s > 0 ? 1.15 : .7))); } rings.push(ring);
      d = nrm(mix(d, nrm(d1), .2)); d = nrm(madd(d, [0, 1, 0], lift * .05)); p = madd(p, d, L / M); }
    S.loft(rings, n % 3 === 1 ? '#cfc096' : n % 3 === 2 ? '#e6dcbc' : COL.hair, 25 + (n * 7) % 37); n++; };
  // each sets out along the skull toward the back of his head and lifts off it to its point, so the hair lies back from his face
  const Ce = [-.8, 2.5, 0], Ra = [8.3, 8.5, 6.0], on = (th, ps) => { const u = [Math.cos(th) * Math.cos(ps), Math.sin(th) * Math.cos(ps), Math.sin(ps)]; return [[Ce[0] + Ra[0] * u[0], Ce[1] + Ra[1] * u[1], Ce[2] + Ra[2] * u[2]], nrm([u[0] / Ra[0], u[1] / Ra[1], u[2] / Ra[2]])]; };
  const D = Math.PI / 180, rows = [   // [round from his brow over the crown, how far out to each side, length, width, how far it lifts, where it points]
    [47, [0, 27, 52], 15, 2.5, .62, [-.75, .80]], [70, [14, 40], 19, 2.9, .5, [-.85, .60]], [92, [0, 29, 56], 22, 3.1, .42, [-1, .46]], [114, [15, 43], 22, 3.1, .36, [-1, .26]],
    [136, [0, 30, 58], 21, 3.0, .32, [-1, .06]], [158, [16, 45], 18, 2.8, .30, [-1, -.16]], [180, [0, 32], 14, 2.5, .26, [-.9, -.42]], [202, [15, 42], 10, 2.1, .2, [-.7, -.8]], [222, [0, 28], 7, 1.7, .12, [-.45, -1]]];
  for (const [th, out, L, w, lift, to] of rows) for (const ps of out) for (const s of ps ? [1, -1] : [1]) { const j = k => (r() - .5) * k, [p, nn] = on((th + j(7)) * D, (ps + j(6)) * s * D), bk = nrm([to[0], to[1] * .8, 0]), t = nrm(sub(bk, mul(nn, dot(bk, nn)))), o = Math.sin(ps * D);
    lock(madd(p, nn, -.6, t, -1.6), madd(t, nn, lift * 1.1), [to[0] + j(.16), to[1] + j(.26), s * o * .42 + j(.1)], L * (.86 + r() * .3), w * (1 - .16 * o), 1.15, 0); }
  // the two that fall forward over his brow, and the ones before and behind his ears
  lock([5.0, 7.6, 1.2], [.55, .9, .25], [.62, .55, .4], 7.4, 1.5, .7); lock([4.6, 7.9, -1.4], [.8, .7, -.3], [.75, -.35, -.35], 6.2, 1.5, .7);
  for (const s of [1, -1]) { lock([3.2, 5.0, 4.9 * s], [.25, -.5, .3 * s], [.05, -1, .0], 6.4, 1.15, .5); }
  return S.geo();
}

// ---------- hands ----------
// Each is modelled at the wrist: x along the forearm's line out through the knuckles, y the back of the hand's side, z across it to the thumb
export function fist(id, g = COL.glove) { const S = new Solid(); S.loft([[-2.6, 1.5, 1.7], [-.6, 1.75, 2.1], [1.6, 1.7, 2.35], [2.9, 1.25, 2.2]].map(([x, a, b]) => Array.from({ length: 12 }, (_, k) => { const q = k / 12 * TAU; return [x, a * Math.sin(q) + .3, b * Math.cos(q)]; })), g, id);
  for (let f = 0; f < 4; f++) { const z = 1.75 - f * 1.12, L = [1, 1.05, 1, .85][f]; S.path([[2.5, .9, z], [4.1 * L + .3, -.2, z], [3.6 * L, -2.1, z], [1.5, -2.5, z], [.9, -1.6, z]], .72, .6, g, id, 0, 7); }
  S.path([[-.8, -.2, 2.0], [1.0, -1.5, 2.9], [2.7, -2.5, 2.2], [3.3, -2.9, .9]], .82, .62, g, id); return S.geo(); }
export function openHand(id, g = COL.glove) { const S = new Solid(); S.loft([[-2.4, 1.3, 1.6], [0, 1.25, 2.15], [2.4, 1.1, 2.35], [3.6, .75, 2.1]].map(([x, a, b]) => Array.from({ length: 12 }, (_, k) => { const q = k / 12 * TAU; return [x, a * Math.sin(q), b * Math.cos(q)]; })), g, id);
  for (let f = 0; f < 4; f++) { const z = 1.75 - f * 1.15, L = [.93, 1.03, .97, .78][f], c = .35 + f * .16; S.path([[3.0, 0, z], [5.6 * L + .2, -.35 - c * .4, z * 1.02], [7.6 * L, -1.3 - c, z], [8.8 * L, -2.7 - c, z * .96]], .66, .46, g, id); }
  S.path([[-.6, -.2, 1.9], [1.3, -1.1, 3.2], [3.2, -2.0, 3.6], [4.5, -2.6, 3.3]], .78, .5, g, id); return S.geo(); }

// ---------- a shoe, its ankle at the origin, the floor 3 below ----------
export function shoe(id, tip = COL.gold) { const S = new Solid(), F = -3, ring = (x, w, h, y0 = 0) => Array.from({ length: 14 }, (_, k) => { const q = k / 14 * TAU, s = Math.sin(q), c = Math.cos(q); return [x, F + y0 + (s > 0 ? .7 + s * h : .7 * (1 + s)), c * w * (s < 0 ? 1 : 1 - .12 * s)]; });
  S.loft([ring(-4.0, 1.2, 1.6, .1), ring(-3.4, 1.9, 4.6), ring(-1.2, 2.15, 5.6), ring(1.4, 2.1, 4.6), ring(4.4, 2.5, 3.5), ring(7.4, 2.45, 2.7), ring(9.8, 1.8, 1.9), ring(11.6, .7, .9, .15)], COL.cloth, id, 0, p => p[0] > 11 ? tip : p[1] < F + .5 ? '#8a6b34' : null);
  S.path([[-3.9, F + .9, 0], [-3.6, F + 1.6, 0]], .5, .5, tip, id); return S.geo(); }

// what hangs from the arc-blade's ring (the blade itself: arcblade.js)
export function gem() { const S = new Solid(); S.path([[0, 0, 0], [0, -6, 0]], .24, .24, COL.gold, ids.hilt); S.egg([0, -8.0, 0], [1.7, 0, 0], [0, 2.1, 0], [0, 0, 1.1], COL.gold, ids.hilt); S.egg([0, -8.0, 0], [1.05, 0, 0], [0, 1.4, 0], [0, 0, 1.4], COL.cyan, ids.gem, 1); S.path([[0, -10.2, 0], [0, -12.6, 0]], .35, .12, COL.gold, ids.hilt); return S.geo(); }

// ---------- the cloth, painted once: gold vines down every edge ----------
export function vine(c, Q, w, leaf, side = 0, gap = 1) { c.strokeStyle = COL.gold; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); Q.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
  let k = 0, carry = leaf * .8; c.fillStyle = COL.goldLt; for (let i = 1; i < Q.length; i++) { const a = Q[i - 1], b = Q[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .01) continue; const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
    for (; carry < L; carry += leaf * 1.45 * gap) { const s = side || (k++ % 2 ? 1 : -1), x = a[0] + ux * carry, y = a[1] + uy * carry, dx = ux * .75 - uy * s * .85, dy = uy * .75 + ux * s * .85; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dx * leaf * .35 - dy * leaf * .38, y + dy * leaf * .35 + dx * leaf * .38, x + dx * leaf, y + dy * leaf); c.quadraticCurveTo(x + dx * leaf * .5 + dy * leaf * .3, y + dy * leaf * .5 - dx * leaf * .3, x, y); c.fill(); } carry -= L; } }
export const tex = cv => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; };
export const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
// the coat's body: across, once round him from the middle of his front by his right side; down, from the neck to the hips
export function bodyTex() { const W = 1024, H = 512, [cv, c] = mk(W, H); c.fillStyle = COL.cloth; c.fillRect(0, 0, W, H);
  const ed = v => { const t = v / H; return 26 + 46 * ease((.62 - t) / .5) * (1 - .55 * ease((.12 - t) / .12)) + 24 * ease((t - .82) / .18); };   // how far from the middle its front edge stands
  for (const s of [1, -1]) { const X = x => s > 0 ? x : W - x, Q = [], Lp = []; for (let v = 0; v <= H; v += 8) Q.push([X(ed(v)), v]);
    c.fillStyle = COL.vest; c.beginPath(); c.moveTo(X(0), 0); for (const q of Q) c.lineTo(q[0], q[1]); c.lineTo(X(0), H); c.fill();
    // the shirt's dark throat and the cravat, cyan at its pin
    c.fillStyle = '#221c2c'; c.beginPath(); c.moveTo(X(0), 0); c.lineTo(X(40), 0); c.lineTo(X(0), 120); c.fill();
    // the lapel
    for (const [x, y] of [[0, 0], [58, 20], [92, 84], [70, 104], [84, 122], [20, 300]]) Lp.push([X(ed(y) + x), y]); c.fillStyle = COL.cloth2; c.beginPath(); c.moveTo(X(ed(0)), 0); for (const q of Lp) c.lineTo(q[0], q[1]); c.lineTo(X(ed(300)), 300); for (let v = 300; v >= 0; v -= 10) c.lineTo(X(ed(v)), v); c.fill();
    c.strokeStyle = '#8a6b34'; c.lineWidth = 3; c.beginPath(); Lp.slice(1).forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke();
    vine(c, Q, 7, 21, s > 0 ? -1 : 1);
    // seams
    c.strokeStyle = '#211e2c'; c.lineWidth = 4; for (const x of [205, 330]) { c.beginPath(); c.moveTo(X(x), 40); c.quadraticCurveTo(X(x - 14), 260, X(x + 6), H); c.stroke(); }
    c.strokeStyle = '#2a2535'; c.lineWidth = 6; c.beginPath(); c.moveTo(X(128), 402); c.lineTo(X(206), 392); c.stroke(); }
  for (let i = 0; i < 6; i++) { c.fillStyle = COL.gold; for (const x of [0, W]) { c.beginPath(); c.arc(x, 150 + i * 58, 9, 0, TAU); c.fill(); } }
  c.fillStyle = COL.cyan; for (const x of [0, W]) { c.beginPath(); c.arc(x, 84, 7, 0, TAU); c.fill(); }
  c.fillStyle = COL.cyan; c.beginPath(); c.moveTo(W - 150, 150); c.lineTo(W - 132, 128); c.lineTo(W - 118, 148); c.lineTo(W - 104, 130); c.lineTo(W - 100, 156); c.lineTo(W - 150, 162); c.fill();   // the square in his breast pocket, on his left
  c.strokeStyle = '#211e2c'; c.lineWidth = 4; c.beginPath(); c.moveTo(W / 2, 30); c.lineTo(W / 2, H); c.stroke();
  c.fillStyle = COL.cloth2; c.fillRect(W / 2 - 78, 372, 156, 26); for (const x of [-62, 62]) { c.fillStyle = COL.gold; c.beginPath(); c.arc(W / 2 + x, 385, 9, 0, TAU); c.fill(); }
  return tex(cv); }
// the skirt: across, from its right front edge round behind him to its left; down, from the waist to the hem
export function skirtTex() { const W = 1024, H = 768, [cv, c] = mk(W, H); c.fillStyle = COL.cloth; c.fillRect(0, 0, W, H);
  c.strokeStyle = '#211e2c'; c.lineWidth = 4; for (const x of [250, 512, 774]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  const r = rng(3); c.fillStyle = COL.gold; for (let i = 0; i < 46; i++) { const u = r(), y = H - 58 - r() * r() * 190, x = u * W, a = r() * 6.3; c.save(); c.translate(x, y); c.rotate(a); c.globalAlpha = .85; c.beginPath(); c.ellipse(0, 0, 9, 3.6, 0, 0, TAU); c.fill(); c.restore(); }
  for (const s of [1, -1]) { const X = x => s > 0 ? x : W - x, Q = [], Q2 = []; for (let v = 0; v <= H - 26; v += 12) { Q.push([X(12), v]); Q2.push([X(62 + 9 * Math.sin(v / 34)), v]); } vine(c, Q, 9, 24, s > 0 ? -1 : 1); c.globalAlpha = .9; vine(c, Q2.slice(14), 3.5, 19); c.globalAlpha = 1; }
  { const Q = []; for (let x = 0; x <= W; x += 16) Q.push([x, 9]); vine(c, Q, 7, 22, 1); }
  { const Q = []; for (let x = 0; x <= W; x += 16) Q.push([x, H - 16]); vine(c, Q, 10, 26, -1); }
  return tex(cv); }
// a sleeve: down, from the shoulder to the wrist
export function sleeveTex() { const W = 256, H = 256, [cv, c] = mk(W, H); c.fillStyle = COL.cloth; c.fillRect(0, 0, W, H); c.strokeStyle = '#23202f'; c.lineWidth = 3; c.beginPath(); c.moveTo(150, 0); c.lineTo(150, H); c.stroke(); return tex(cv); }

// ---------- what he carries under the coat, and what is left of an arm ----------
// a dagger across the small of his back: along x its hilt, the sheath the other way. full: it is in it
export function sheathedDagger(full) { const S = new Solid(); S.loft([[-15, .7, .5], [-13.5, 1.0, .7], [-1, 2.0, 1.1], [0, 2.1, 1.2]].map(([x, h, w]) => [[x, h, 0], [x, 0, w], [x, -h, 0], [x, 0, -w]]), '#1f1712', ids.hilt);
  S.path([[-1.6, 0, 0], [0, 0, 0]], 2.2, 2.3, COL.gold, ids.hilt); S.path([[-15.4, 0, 0], [-13.8, 0, 0]], .7, 1.1, COL.gold, ids.hilt); S.path([[-12.6, 1.1, .8], [-2, 2.0, 1.15]], .28, .28, COL.gold, ids.hilt);
  if (full) { S.path([[.6, 0, 0], [7.4, 0, 0]], 1.15, 1.2, '#0d0a10', ids.gem); S.path([[1.1, -3.6, 0], [1.1, 3.6, 0]], .6, .6, COL.gold, ids.hilt); S.egg([8.4, 0, 0], [1.4, 0, 0], [0, 1.4, 0], [0, 0, 1.4], COL.gold, ids.hilt); } return S.geo(); }
// the breaching charge on his belt: a flat box bound in brass, its core alight behind three bars, the pull ring at its corner. z out from him
export function beltCharge() { const S = new Solid(), box = (a, z0, z1) => [[z0, a], [(z0 + z1) / 2, a * 1.04], [z1, a * .92]].map(([z, h]) => [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]]); S.loft(box(3.7, -1, 2.4), '#15131a', ids.hilt); for (const s of [-1, 1]) { S.path([[-3.7, 3.7 * s, 2.0], [3.7, 3.7 * s, 2.0]], .5, .5, '#b28d3d', ids.hilt); S.path([[3.7 * s, -3.7, 2.0], [3.7 * s, 3.7, 2.0]], .5, .5, '#b28d3d', ids.hilt); }
  S.egg([0, 0, 2.2], [1.9, 0, 0], [0, 1.9, 0], [0, 0, .9], COL.eye, ids.gem, 1); for (const y of [-1.2, 0, 1.2]) S.path([[-2, y, 3.0], [2, y, 3.0]], .26, .26, '#0a090e', ids.hilt); S.path([[2.4, 3.4, 2], [4.6, 5.4, 2.2]], .35, .35, COL.gold, ids.hilt); return S.geo(); }
// where his arm was: along x out from the shoulder. seared: closed with hot iron
export function stump(C, seared) { const S = new Solid(), n = 14, ring = (x, r, jag) => Array.from({ length: n }, (_, k) => { const a = k / n * TAU; return [x + (jag ? (k % 2 ? 1.5 : -.3) + (k % 3) * .3 : 0), Math.cos(a) * r, Math.sin(a) * r]; });
  S.loft([ring(-2.6, 3.2), ring(-1, 4.7), ring(1.4, 5.0), ring(3.6, 4.5, true)], COL.skin, ids.face);
  if (seared) { S.egg([3.5, 0, 0], [1.5, 0, 0], [0, 4.0, 0], [0, 0, 4.0], '#22110b', ids.hilt); S.egg([4.4, 1.2, 1.2], [.7, 0, 0], [0, 1.6, 0], [0, 0, .9], '#6a2e16', ids.hilt); }
  else { S.egg([3.5, 0, 0], [1.7, 0, 0], [0, 4.0, 0], [0, 0, 4.0], '#a5132b', ids.hilt); S.egg([4.4, -.4, .3], [1.0, 0, 0], [0, 2.3, 0], [0, 0, 2.3], '#560a16', ids.gem); S.path([[3.4, 0, 0], [6.0, 0, 0]], 1.35, 1.2, '#e9ddc6', ids.brow); } void C; return S.geo(); }
// the grenade in the coat's loop: along y, its lever up. z out
export function grenade() { const S = new Solid(); S.egg([0, 0, 0], [3.3, 0, 0], [0, 4.3, 0], [0, 0, 3.0], '#465238', ids.hilt); for (const y of [-1.7, 0, 1.7]) { const r = 3.35 * Math.sqrt(1 - (y / 4.3) ** 2), Q = []; for (let k = 0; k <= 10; k++) { const a = k / 10 * TAU; Q.push([Math.cos(a) * r, y, Math.sin(a) * r * .92]); } S.path(Q, .28, .28, '#1c2216', ids.hilt); }
  S.path([[0, 4, 0], [0, 6, 0]], 1.4, 1.3, '#8e95a3', ids.gem); S.path([[1.2, 6, .6], [3.0, 4.4, 1.6], [3.3, .4, 2.0]], .55, .5, '#8e95a3', ids.gem); { const Q = []; for (let k = 0; k <= 9; k++) { const a = k / 9 * TAU; Q.push([-2.4 + Math.cos(a) * 1.5, 5.6 + Math.sin(a) * 1.5, .4]); } S.path(Q, .32, .32, '#c8ccd4', ids.gem); }
  S.path([[-3.6, -.6, 2.0], [0, -1.0, 3.5], [3.6, -.6, 2.0]], .9, .9, '#2a1b10', ids.brow); return S.geo(); }
