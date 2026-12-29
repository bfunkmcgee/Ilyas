// A knife worn on the thigh (asked for, 29 December 2026: Non Cado, on Steeliea). Its sheath lies along the outside of her right leg, the point toward her
// knee, Non Cado to the front and its edge behind her, as it is drawn. One strap goes through the sheath's own loop, another round leg and sheath together,
// a brass buckle on each, and a hanger goes up from the first over her bare hip and in under the cloth, so that it cannot slide down. All of it is laid on the
// leg as that has been posed (figure.js, `more`), and the knife is in it until it is drawn.
import { Grid, Solid, TAU, cl, lerp, ease, add, sub, mul, nrm, cross, dot, len, mix, madd } from './shape.js';
import { ids } from './ink.js';
import { arm } from './armoury.js';
import { nonCado, nonCadoSheath } from './noncado.js';
/* global ArmsLook */
const D = Math.PI / 180, COLS = 45, C = { strap: '#1d191e', edge: '#453e48', line: '#070608', brass: '#c2933f', brassDk: '#7a5722' };
// across a strap: how far out from its middle each row of it is, how high it stands there, its colour, and how much further out again. It lies too close on the
// skin for a clean line to be inked beside it, so it is numbered as what it lies on, which inks none, and has its own dark line painted down either side
const ROWS = [[-1, 0, C.line, .40], [-1, .6, C.line, .02], [-1, .7, C.edge, 0], [-.84, 1, C.edge, 0], [-.80, 1, C.strap, 0], [0, 1.08, C.strap, 0], [.80, 1, C.strap, 0], [.84, 1, C.edge, 0], [1, .7, C.edge, 0], [1, .6, C.line, .02], [1, 0, C.line, .40]], HIGH = .34;
const belt = (cols, wrap) => { const g = new Grid(ROWS.length, cols, { wrap, id: ids.legR, color: C.strap }); ROWS.forEach((q, r) => g.tint(r, r, 0, cols - 1, q[2])); return g; };
// where along a tube its rows are (shape.js, tube): the row at t of its length
const rowAt = (t, R) => cl((-.45 + Math.sqrt(.2025 + 2.2 * Math.max(0, t))) / 1.1, 0, 1) * (R - 1);
// the line a strap takes pulled tight round a set of points in a plane, as how far out it is each way from the middle of them
function taut(P, n) { P = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const half = L => { const o = []; for (const p of L) { while (o.length > 1) { const a = o[o.length - 2], b = o[o.length - 1]; if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) <= 0) o.pop(); else break; } o.push(p); } o.pop(); return o; }, H = [...half(P), ...half(P.reverse())];
  return Array.from({ length: n }, (_, k) => { const h = k / (n - 1) * TAU, c = Math.cos(h), s = Math.sin(h); let r = 0; for (let i = 0; i < H.length; i++) { const a = H[i], b = H[(i + 1) % H.length], ex = b[0] - a[0], ey = b[1] - a[1], q = c * ey - s * ex; if (Math.abs(q) < 1e-9) continue; const t = (a[0] * ey - a[1] * ex) / q, u = (a[0] * s - a[1] * c) / q; if (t > r && u > -1e-6 && u < 1 + 1e-6) r = t; } return r; }); }
// a buckle: its frame, the bar and the prong across it, on a strap w wide; x along the strap, y across it, z out of it
function buckle(w) { const S = new Solid(), h = w + .42, l = 1.05, z = .12, c = .34, Q = [[-l + c, -h], [l - c, -h], [l, -h + c], [l, h - c], [l - c, h], [-l + c, h], [-l, h - c], [-l, -h + c], [-l + c, -h]].map(([x, y]) => [x, y, z]); S.path(Q, .20, .20, C.brass, ids.gem, 0, 6); S.bar([-l, 0, z + .16], [l + .1, 0, z + .20], .15, .11, C.brass, ids.gem, 0, 6); S.bar([-.12, -h + .1, z - .06], [-.12, h - .1, z - .06], .14, .14, C.brassDk, ids.gem, 0, 6); return S.geo(); }
// how far the knife is turned in its sheath with e of it drawn (tried against the two outlines: no part of it comes through)
const turn = e => 6.2 * D * (1 - Math.exp(-e / 4.5));
const clip = () => { const S = new Solid(); S.path([[-.62, -.5, .1], [.62, -.5, .1], [.62, .5, .1], [-.62, .5, .1], [-.62, -.5, .1]], .15, .15, C.brass, ids.gem, 0, 6); return S.geo(); };
let PAIR = null;   // (the sheath and the knife in it, made once and never let go: every figure that wears them has the same two)
// o: at: how far down the thigh the sheath's mouth is (of its length); round: how far round from her front to her side it lies, in degrees; lean: how much nearer her front
// its point is; off, tip: how far the middle of it stands off the skin at its mouth and by its point; straps: [{ x: where along the sheath, w: half its width, over: it goes
// over the sheath too, buckle: how far round from her front }]; hang: where round her the hanger is, w: half its width, top: how far up her trunk it goes in under the cloth
export const thighRig = (o = {}) => ({ mesh, stiff, fig }) => { const NC = typeof ArmsLook !== 'undefined' && ArmsLook.ok && ArmsLook.NONCADO; if (NC && !PAIR) PAIR = [nonCadoSheath({ side: 1 }), nonCado({ hold: 0 })]; if (!NC || !PAIR[0] || !PAIR[1]) return () => {}; const [sc, kn] = PAIR;
  const O = { at: .275, round: 67, lean: 9, off: 1.74, tip: .84, straps: [{ x: 1.55, w: 1.12, buckle: 32 }, { x: 10.1, w: .92, over: true, buckle: 28 }], hang: { at: 47, w: .60, top: .040 }, ...o };
  const piece = it => { const k = arm(it); fig.mats.push(k); return stiff(it.geo, k); }, sheath = piece(sc), knife = piece(kn), seat = NC.seat, NH = 13; fig.thigh = { sheath, knife };   // (thigh: for the check, sk_three_page.js)
  const straps = O.straps.map(s => { const g = belt(COLS, true); mesh(g.geo); return { ...s, g, b: stiff(buckle(s.w)) }; }), hang = belt(NH, false), hook = stiff(clip()); mesh(hang.geo); for (let r = 0; r < ROWS.length; r++) for (let k = 0; k < 6; k++) hang.D[(r * NH + k) * 2] = ids.torso;
  return (Q, q, f) => { const G = f.leg[0], A = f.j3.hip[0], K = f.j3.K[0], L1 = len(sub(K, A)), L = L1 + len(sub(f.j3.A[0], K)), d = nrm(sub(K, A)), z0 = Q.Zz(Q.th), w = nrm(madd(z0, d, -dot(z0, d))), b = cross(d, w), m = G.C - 1, far = a => (a - 90) * D;
    // a place on the leg: s down it from the hip, h round it (0 her side, a quarter turn her back); and which way is out from it there
    const at = s => { const y = cl(rowAt(s / L, G.R), 0, G.R - 1.001), r = Math.floor(y), v = y - r; return k => mix(G.get(r, k), G.get(r + 1, k), v); }, mid = P => mul(add(add(P(0), P(m / 2)), add(P(m / 4), P(3 * m / 4))), .25), skin = (s, h) => { const P = at(s), c = mid(P), x = ((h / TAU) % 1 + 1) % 1 * m, k = Math.floor(x), p = mix(P(k), P((k + 1) % m), x - k), v = sub(p, c); return [p, nrm(madd(v, d, -dot(v, d))), c]; };
    // the sheath: its mouth and a place by its point each stood off the skin, the flat of it to the leg between them
    const s0 = O.at * L1, [p0, n0] = skin(s0, far(O.round)), [p1, n1] = skin(s0 + 19, far(O.round - O.lean)), a = madd(p0, n0, O.off), x = nrm(sub(madd(p1, n1, O.tip), a)), n = nrm(add(n0, n1)), z = nrm(madd(mul(n, -1), x, dot(n, x))), y = cross(z, x); f.put(sheath, x, y, z, a);
    // the knife: down in it; or on its way out (q.kept, how far), when it lies as the sheath has it, turning a little as the curve of the one goes along the curve
    // of the other, so that what is still in there is nowhere through the side of it; and as the last of it leaves, as her fist has it
    if ((knife.visible = q.kept != null)) { let X = x, Y = y, o0 = madd(a, x, -seat[0], y, -seat[1]);
      if (q.kept > 0) { const v = sub(a, f.hand), l = len(v), xm = cl(l - NC.hold, seat[0], 27.5), r = NC.row(NC.blade, xm), yc = lerp(seat[1], (r[1] + r[2]) / 2, ease((xm - seat[0]) / 2)), as = (u, w, g) => { const c = Math.cos(g), s = Math.sin(g); return [madd([0, 0, 0], u, c, w, s), madd([0, 0, 0], u, -s, w, c)]; };
        const s = nrm(v), [X0, Y0] = as(x, y, turn(xm - seat[0])), [X1] = as(s, nrm(madd(y, s, -dot(y, s))), -Math.atan2(yc, xm + NC.hold)), k = ease((xm - seat[0] - 10) / 4); X = nrm(mix(X0, X1, k)); Y = nrm(madd(Y0, X, -dot(Y0, X))); o0 = madd(a, X, -xm, Y, -yc); }
      f.put(knife, X, Y, cross(X, Y), o0); }
    // the straps, each drawn tight round what it goes round
    for (const S of straps) { const sS = s0 + S.x * dot(x, d), P0 = at(sS), c0 = mid(P0), flat = p => { const v = sub(p, c0); return [dot(v, w), dot(v, b)]; }, P = []; for (let k = 0; k < m; k++) P.push(flat(P0(k)));
      if (S.over) { const r = NC.row(NC.sheath, S.x), c = madd(a, x, S.x, y, (r[1] + r[2]) / 2); for (let k = 0; k < 14; k++) { const h = k / 14 * TAU; P.push(flat(madd(c, y, Math.cos(h) * ((r[2] - r[1]) / 2 + .06), z, Math.sin(h) * (r[3] + .08)))); } }
      const R = taut(P, COLS), rim = (v, k) => { const h = k / (COLS - 1) * TAU, u = v * S.w, c1 = mid(at(sS + u)), o1 = madd([0, 0, 0], w, Math.cos(h), b, Math.sin(h)), [p] = skin(sS + u, h), l = Math.hypot(...[w, b].map(e => dot(sub(p, c1), e))), [q0] = skin(sS, h), l0 = Math.hypot(...[w, b].map(e => dot(sub(q0, c0), e))); return [c1, o1, R[k] + l - l0]; };
      ROWS.forEach(([v, up, , far1], r) => { for (let k = 0; k < COLS; k++) { const [c1, o1, l] = rim(v + Math.sign(v) * far1 / S.w, k); S.g.set(r, k, madd(c1, o1, l + .03 + HIGH * up)); } }); S.g.done();
      const kb = (((far(S.buckle) / TAU) % 1 + 1) % 1) * (COLS - 1), k0 = Math.floor(kb), M = r => mix(S.g.get(r, k0), S.g.get(r, k0 + 1), kb - k0), tx = nrm(sub(S.g.get(5, k0 + 1), S.g.get(5, k0))), up = nrm(sub(M(4), M(6))), ty = nrm(madd(up, tx, -dot(up, tx))), tz = cross(tx, ty), s = dot(tz, sub(M(5), c0)) < 0 ? -1 : 1; f.put(S.b, mul(tx, s), ty, mul(tz, s), M(5)); }
    // the hanger: from under the cloth down over her hip (her trunk's skin there, or her thigh's, whichever is outside the other) to the first strap
    { const H = O.hang, T = f.torso, tr = f.tr, tk = f.K.seat || 0, u0 = f.K.hem * Q.T, trunk = u => { const v = tr - 1 - (tk + (u - u0) / (Q.T + 3.2 - u0) * (tr - 1 - tk)), r = cl(Math.floor(v), 0, tr - 2), e = H.at / 360 * (T.C - 1), k = Math.floor(e), P = R => mix(T.get(R, k), T.get(R, k + 1), e - k); return mix(P(r), P(r + 1), cl(v - r, 0, 1)); }, end = -(s0 + O.straps[0].x - .4), pt = [];
      for (let k = 0; k < NH; k++) { const u = lerp(H.top * Q.T, end, k / (NH - 1)), c = madd(Q.P, Q.up, u); let p, n; if (u < u0 * .9) [p, n] = skin(-u, far(H.at)); else { p = trunk(u); n = nrm(sub(p, c)); if (u < 0) { const [p2, n2] = skin(-u, far(H.at)); if (dot(sub(p2, p), n2) > 0) p = p2; n = nrm(mix(n, n2, ease(u / (u0 * .9)))); } } pt.push([p, n]); }
      for (let k = 1; k < NH - 1; k++) pt[k][0] = madd(mix(pt[k][0], mix(pt[k - 1][0], pt[k + 1][0], .5), .35), pt[k][1], .05);
      const fr = k => { const [p, n] = pt[k], t = nrm(sub(pt[Math.min(NH - 1, k + 1)][0], pt[Math.max(0, k - 1)][0])), e = nrm(cross(t, n)); return [p, e, cross(e, t), t]; }; for (let k = 0; k < NH; k++) { const [p, e, o1] = fr(k), s = dot(o1, pt[k][1]) < 0 ? -1 : 1; ROWS.forEach(([v, up, , out], r) => hang.set(r, k, madd(p, e, v * H.w + Math.sign(v) * out, o1, s * (.04 + HIGH * .9 * up)))); } hang.done();
      const [p, e, o1, t] = fr(1), s = dot(o1, pt[1][1]) < 0 ? -1 : 1; f.put(hook, mul(e, s), t, mul(o1, s), madd(p, o1, s * (.04 + HIGH))); } }; };
