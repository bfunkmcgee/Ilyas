// The Aria Duet on Ilyas (sk_ball.js: F.holsters, and F.weaponKey 'duet' while he fights with them): a holster on the front of either thigh, a pistol in each till he draws,
// and then one in either hand. The pistols are ariaduet.js's, one made for each hand. Each has its own time: F.duetAt is when the round of either went (0 the right, 1 the left), and by it
// the one that has just fired kicks, and its slide runs back and home, while the other lies still.
import * as THREE from 'three';
import { mat } from './ink.js';
import { Solid, cl, madd } from './shape.js';
import { aria, slideAt } from './ariaduet.js';
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), MADE = new WeakMap(); let G0 = null;
function box(s, a, b, col, id, k = 1) { const [x0, y0, z0] = a, [x1, y1, z1] = b, q = (P, n) => s.add(P.flat(), [...n, ...n, ...n, ...n], [0, 1, 2, 0, 2, 3], col, id), t = (x, y, z) => [y === y0 ? x * k : x, y, y === y0 ? z * k : z]; q([t(x0, y0, z1), t(x1, y0, z1), t(x1, y1, z1), t(x0, y1, z1)], [0, 0, 1]); q([t(x1, y0, z0), t(x0, y0, z0), t(x0, y1, z0), t(x1, y1, z0)], [0, 0, -1]); q([t(x1, y0, z1), t(x1, y0, z0), t(x1, y1, z0), t(x1, y1, z1)], [1, 0, 0]); q([t(x0, y0, z0), t(x0, y0, z1), t(x0, y1, z1), t(x0, y1, z0)], [-1, 0, 0]); q([t(x0, y1, z1), t(x1, y1, z1), t(x1, y1, z0), t(x0, y1, z0)], [0, 1, 0]); q([t(x0, y0, z0), t(x1, y0, z0), t(x1, y0, z1), t(x0, y0, z1)], [0, -1, 0]); }
// the holster: open at its foot, so the muzzle shows; a strap round the thigh
function geos() { if (G0) return; const s = new Solid(); box(s, [-2.7, -16.4, -1.7], [2.9, -1.2, 1.7], '#2b2226', 22, .80); box(s, [-3.3, -4.0, -2.05], [3.5, -2.4, 2.05], '#b08a3a', 23); box(s, [-3.0, -13.2, -1.9], [3.1, -12.2, 1.9], '#b08a3a', 23); G0 = s.geo(); G0.userData.keep = true; }
// how far back the slide of one stands: 0 shut, 1 all the way
export function slide(m, it, k) { const Q = m && m.userData.gun; if (!Q) return; it.parts.forEach((p, i) => { if (p.slide) { Q[i].matrix.makeTranslation(-p.back * k, 0, 0); Q[i].matrixWorldNeedsUpdate = true; } }); }
export const kick = (F, i, now) => cl(1 - (now - ((F.duetAt || [])[i] ?? -9)) / .12, 0, 1);
// spun on his finger: t0 to t1, n times round, about the trigger guard (ahead of the grip and a little over it)
const PV = new THREE.Matrix4(), RZ = new THREE.Matrix4(); function spun(m, q, now) { if (!q || now < q.t0 || now > q.t1) return; const u = cl((now - q.t0) / (q.t1 - q.t0), 0, 1), a = -Math.PI * 2 * q.n * u * u * (3 - 2 * u); m.matrix.multiply(PV.makeTranslation(3.2, 1.2, 0)).multiply(RZ.makeRotationZ(a)).multiply(PV.makeTranslation(-3.2, -1.2, 0)); m.matrixWorldNeedsUpdate = true; }
export function duo(f, F, now = 0) { let q = MADE.get(f); const on = !!F.holsters, drawn = F.weaponKey === 'duet'; f.muzzleL = null; if (!on && !drawn) { if (q) for (const r of q.rig) r.visible = false; return; }
  if (!q) { geos(); const t = mat({}); f.mats.push(t); const m = () => { const o = new THREE.Mesh(G0, t); o.frustumCulled = false; o.matrixAutoUpdate = false; o.visible = false; f.head.parent.add(o); return o; }; q = { rig: [m(), m()] }; MADE.set(f, q); }
  const j = f.j3, k = j.sz, IT = [aria(0), aria(1)];
  for (const i of [0, 1]) { const s = i ? -1 : 1, a = V3(...j.hip[i]), d = V3(...j.K[i]).sub(a).normalize(), fw = V3(...j.low[0]), y = d.clone().negate(), x = fw.clone().addScaledVector(y, -fw.dot(y)).normalize(), z = x.clone().cross(y), o = a.addScaledVector(d, 8 * k).addScaledVector(z, s * 7.4 * k).addScaledVector(x, 3.0 * k); q.rig[i].visible = on; q.rig[i].matrix.makeBasis(x.clone().multiplyScalar(k), y.clone().multiplyScalar(k), z.clone().multiplyScalar(k)).setPosition(o); q.rig[i].matrixWorldNeedsUpdate = true;
    // (put away: the muzzle down along his thigh, the grip out behind)
    if (on && !drawn) { const m = f.borrow(IT[i]), g = IT[i].gun; const O = o.clone().addScaledVector(y, 2.2 * k).addScaledVector(x, -g.bore * k); m.matrix.makeBasis(y.clone().multiplyScalar(-k), x.clone().multiplyScalar(-k), z.clone().multiplyScalar(-k)).setPosition(O); m.matrixWorldNeedsUpdate = true; slide(m, IT[i], 0); } }
  // in his hands: the right one is where the figure has it, with its own kick; the left one is laid along the same line from his other hand, with its own
  const m = drawn && f.other === IT[0] && f.lent.get(IT[0]); if (!m || !m.visible) return; const at = F.duetAt || [-9, -9], G = IT[0].gun, e = m.matrix.elements, dR = [e[0], e[1], e[2]], nR = [e[4], e[5], e[6]], a = kick(F, 0, now) * G.kick, c = Math.cos(a), s = Math.sin(a), bd = madd([0, 0, 0], dR, c, nR, s), up = madd([0, 0, 0], dR, s, nR, -c);
  // (his left arm can lay its own on somebody else: ow, the way it points, as wAng is the right one's. Past upright it is turned over, so that the grip is still under it)
  const ca = F.curArm, own = ca && ca.ow != null ? (ca.wAng - ca.ow) * (ca.owk ?? 1) : 0, half = Math.cos(ca && ca.ow != null ? ca.ow : 0) < -.05 && own ? -1 : 1;
  slide(m, IT[0], slideAt(now - at[0])); const l = f.borrow(IT[1]), r = kick(F, 1, now), b = r * G.kick * half + own, C = Math.cos(b), Z = Math.sin(b), d = madd([0, 0, 0], bd, C, up, Z), n = madd([0, 0, 0], bd, Z * half, up, -C * half), z = [d[1] * n[2] - d[2] * n[1], d[2] * n[0] - d[0] * n[2], d[0] * n[1] - d[1] * n[0]], o = madd(j.H[1], bd, -r * G.slip);
  spun(m, F.twirl && F.twirl[0], now); 
  l.matrix.set(d[0], n[0], z[0], o[0], d[1], n[1], z[1], o[1], d[2], n[2], z[2], o[2], 0, 0, 0, 1); spun(l, F.twirl && F.twirl[1], now); l.matrixWorldNeedsUpdate = true; slide(l, IT[1], slideAt(now - at[1])); f.muzzleL = { p: f.W(madd(o, d, G.len, n, -G.bore)) }; }
