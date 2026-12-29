// Steeliea's second knife in the round: made from the readings its painting is made from (ArmsLook.LEAFBLADE, sk_leafui.js), and wearing that painting:
// each point of it takes its colour from where it lies on the knife seen side on, so the two agree to a line. Non Cado's maker makes it (noncado.js).
import * as THREE from 'three';
import { TAU, cl, lerp, ease } from './shape.js';
import { ids } from './ink.js';
import { mk } from './model.js';
import { Make, ring } from './noncado.js';
/* global ArmsLook */
const W = 31.6, H = 10.8, KX = 8, KY = 2.6, SX = .9, SY = 8.0;   // the sheet, in the weapon's units: the hand on it, and the middle of the sheath's mouth
function paint(LF, q) { const bold = q < 60, [cv, c] = mk(W * q, H * q); c.fillStyle = LF.col.HIDE; c.fillRect(0, 0, W * q, H * q); c.fillStyle = '#070607'; c.fillRect(0, 0, .5 * q, .5 * q); c.lineCap = c.lineJoin = 'round';
  for (const [ops, x, y, y0, h] of [[LF.paintKnife(bold, true), KX, KY, 0, 5.3], [LF.paintSheath(bold, true), SX, SY, 5.3, 5.5]]) { c.save(); c.setTransform(q, 0, 0, q, 0, 0); c.beginPath(); c.rect(y0 ? 0 : .6, y0, W, h); c.clip(); c.translate(x, y); for (const o of ops) { c.globalAlpha = o.a ?? 1; if (o.fill) { c.fillStyle = o.fill; c.fill(o.p, o.rule || 'nonzero'); } else { c.strokeStyle = o.stroke; c.lineWidth = o.lw; c.stroke(o.p); } } c.restore(); }
  const t = new THREE.CanvasTexture(cv); t.userData.keep = true; t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.anisotropy = 8; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; return t; }
const onK = (i, k, p) => [(p[0] + KX) / W, (p[1] + KY) / H], onS = (i, k, p) => [(p[0] + SX) / W, (p[1] + SY) / H];
// a ring from the two ends of it, its back's and its belly's: where its middle is, how it leans, how tall it is
const between = ([ax, ay], [bx, by]) => [(ax + bx) / 2, (ay + by) / 2, Math.atan2(bx - ax, by - ay) * 180 / Math.PI, Math.hypot(bx - ax, by - ay) / 2];
function knife(LF, fine, flip, hold) { const M = new Make([LF.reach[0], LF.reach[1]]), P = LF.PX, kn = LF.kn, n = fine > 1 ? 32 : 20, inn = R => i => { const r = R[i], m = r.length - 1; return [(r[0][0] + r[m / 2][0]) / 2, (r[0][1] + r[m / 2][1]) / 2, 0]; };
  // the handle, its round end, and the shallow cuts of its rings
  { const T = P.grip, S = []; for (let i = 0; i < T.length - 1; i++) for (let k = 0; k < fine; k++) { const u = k / fine; S.push([0, 1].map(e => [0, 1].map(j => lerp(T[i][e][j], T[i + 1][e][j], u))).concat(lerp(T[i][2], T[i + 1][2], u))); } S.push(T[T.length - 1]);
    const R = S.map(g => { const [x, y, a, h] = between(kn(g[0]), kn(g[1])); return ring(x, y, a, h, g[2], n, .93); }); M.sheet(R, onK, ids.hilt, { from: inn(R), wrap: true }); const L = R[R.length - 1], c = inn(R)(R.length - 1); M.sheet([L, L.map(() => c)], onK, ids.hilt, { out: [-1, 0, 0] }); }
  // the collar: a plate as tall as the blade and a little over, rounded at its rim, the blade standing out of the face of it
  { const [f, b] = P.collar.map(g => [...between(kn(g[0]), kn(g[1])), g[2]]), at = (t, d) => { const g = f.map((v, j) => lerp(b[j], v, t)); return ring(g[0], g[1], g[2], g[3] + d, g[4] + d, n + 4, .9); }, R = [at(0, -.16), at(0, -.04), at(.2, 0), at(.8, 0), at(1, -.04), at(1, -.16)]; M.sheet(R, onK, ids.gem, { from: inn(R), wrap: true }); for (const [r, o] of [[R[0], -1], [R[5], 1]]) { const m = r.length - 1, c = [(r[0][0] + r[m / 2][0]) / 2, (r[0][1] + r[m / 2][1]) / 2, 0]; M.sheet([r, r.map(() => c)], onK, ids.gem, { out: [o, 0, 0] }); } }
  // the blade: the flat at its back falling a little to the spine, the band level, the ground edge; and past the end of the band two faces and a ridge
  { const xs = [828, 880]; for (let x = 930; x < 1983; x += fine > 1 ? 50 : 100) xs.push(x); xs.push(1983, 2050, 2100, 2150, 2187); const tk = x => .32 * Math.sqrt(cl((2196 - x) / 330, 0, 1)), z = x => ({ b: Math.min(.17, tk(x) * .6), r: tk(x), e: .025 }), p = (T, x, s) => [...kn([x, LF.row(T, x)]), s];
    for (const s of [1, -1]) { for (const [A, a, B, b] of [[P.back, 'b', P.up, 'r'], [P.lo, 'r', P.belly, 'e']]) M.sheet(xs.map(x => [p(A, x, s * z(x)[a]), p(B, x, s * z(x)[b])]), onK, ids.blade, { out: [0, 0, s] }); M.sheet(xs.filter(x => x <= 1983).map(x => [p(P.up, x, s * tk(x)), p(P.lo, x, s * tk(x))]), onK, ids.blade, { out: [0, 0, s] }); }
    M.sheet(xs.map(x => [p(P.back, x, -z(x).b), p(P.back, x, z(x).b)]), onK, ids.blade, { out: [0, -1, 0] }); M.sheet(xs.map(x => [p(P.belly, x, -.025), p(P.belly, x, .025)]), onK, ids.blade, { out: [0, 1, 0] }); }
  if (hold) for (let i = 0; i < M.P.length; i += 3) M.P[i] += hold; return M.geo(flip); }
// ---------- its sheath, the mouth at the origin ----------
// how far through it is, to one side, along it (in the photograph's pixels)
const THICK = [[343, 1.02], [900, .98], [1500, .84], [1800, .66], [2000, .46], [2112, .24]];
const thickAt = x => { let i = 0; while (i < THICK.length - 2 && THICK[i + 1][0] < x) i++; const [a, b] = [THICK[i], THICK[i + 1]]; return lerp(a[1], b[1], cl((x - a[0]) / (b[0] - a[0]), 0, 1)); };
// how far its sheath goes to its back and to its belly at x along it (in units), and how far through it is
export const leafAcross = (LF, x) => { const px = 340 + x * LF.S; return [(LF.row(LF.PX.top, px) - 935) / LF.S, (LF.row(LF.PX.foot, px) - 935) / LF.S, thickAt(px)]; };
function sheath(LF, fine, flip) { const M = new Make(), P = LF.PX, sh = LF.sh, n = fine > 1 ? 32 : 20, thick = thickAt, inn = R => i => { const r = R[i], m = r.length - 1; return [(r[0][0] + r[m / 2][0]) / 2, (r[0][1] + r[m / 2][1]) / 2, 0]; }, two = (x0, y0, x1, y1, w, sq = .84) => { const [x, y, a, h] = between(sh([x0, y0]), sh([x1, y1])); return ring(x, y, a, h, w, n, sq); };
  const body = []; for (let x = 372; x < 2060; x += fine > 1 ? 60 : 110) body.push(x); body.push(2060, 2095, 2112); { const R = body.map(x => two(x, LF.row(P.top, x), x, LF.row(P.foot, x), thick(x))), e = R[R.length - 1], c = inn(R)(R.length - 1); M.sheet(R, onS, ids.hilt, { from: inn(R), wrap: true }); M.sheet([e, e.map(() => [c[0] + .10, c[1], 0])], onS, ids.hilt, { out: [1, 0, 0] }); }
  // what goes round it: the brass mouth and the laced sleeve, each standing off the leather a little
  const hoop = (Q, o, id) => { const [a, b, c, d] = Q, at = (t, k) => { const f = (u, v) => [lerp(u[0], v[0], t), lerp(u[1], v[1], t)], p = f(a, b), q = f(d, c), x = (p[0] + q[0]) / 2; return two(...p, ...q, thick(x) + (k ? o : .01), .86); }, S = [[.001, 0], [.012, 1], [.5, 1], [.988, 1], [.999, 0]], R = S.map(([t, k]) => at(t, k)); M.sheet(R, onS, id, { from: inn(R), wrap: true }); return R; };
  const R = hoop(P.mouth, .11, ids.gem); hoop([P.sleeve[0], P.sleeve[2], P.sleeve[3], P.sleeve[5]], .12, ids.collar);
  // the mouth itself: its rim, and the dark the blade goes into
  { const r = R[1], c = inn(R)(1), k = q => r.map(p => [p[0] + (q < 1 ? .02 : 0), lerp(c[1], p[1], q), p[2] * q]); M.sheet([r, k(.80)], onS, ids.gem, { out: [-1, 0, 0] }); M.sheet([k(.80), k(.01)], () => [.2 / W, .2 / H], ids.gem, { out: [-1, 0, 0] }); }
  return M.geo(flip); }
// ---------- as the armoury hands them out (armoury.js) ----------
const TEX = new Map(), tex = (LF, q) => { if (!TEX.has(q)) TEX.set(q, paint(LF, q)); return TEX.get(q); }, data = () => typeof ArmsLook !== 'undefined' && ArmsLook.ok && ArmsLook.LEAFBLADE || null;
export const leafblade = ({ q = 42, fine = 1, flip = false, hold = null } = {}) => { const LF = data(), h = hold ?? (LF && LF.hold); return LF && { geo: knife(LF, fine, flip, h), tex: tex(LF, q), card: [-1, 0, 0, 0], reach: [LF.reach[0] + h, LF.reach[1] + h], made: true }; };
export const leafbladeSheath = ({ q = 42, fine = 1, flip = false } = {}) => { const LF = data(); return LF && { geo: sheath(LF, fine, flip), tex: tex(LF, q), card: [-1, 0, 0, 0], reach: [0, LF.len], seat: LF.seat, made: true }; };
