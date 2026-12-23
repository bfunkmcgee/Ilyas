// What more than one of the cast wears or carries, each made to its wearer's colours and size.
import * as M from './model.js';
import { Solid, TAU, cl, lerp, ease, add, sub, mul, nrm, cross, dot, mix, madd } from './shape.js';
import { ids } from './ink.js';
export const H = 25;    // the first of the part numbers shaded as hair: hair, beards, hats and light cloth
// a lock of hair: from its root along d0, bending to d1
export const lock = (S, root, d0, d1, L, w, th, color, id) => { const rings = [], N = 7; let p = root.slice(), d = nrm(d0); const s0 = nrm(cross(d, [root[0] * .4 + .1, .3, root[2] * .8 + .01]));
  for (let i = 0; i <= N; i++) { const t = i / N, k = Math.pow(1 - t, .6) * (t < .2 ? lerp(.75, 1, t / .2) : 1), sd = nrm(sub(s0, mul(d, dot(s0, d)))), n = cross(sd, d), a = Math.max(.02, w * k), b = Math.max(.02, th * k); rings.push(Array.from({ length: 8 }, (_, j) => { const q = j / 8 * TAU; return madd(p, sd, a * Math.cos(q), n, b * Math.sin(q)); })); d = nrm(mix(d, nrm(d1), .24)); p = madd(p, d, L / N); }
  S.loft(rings, color, id); };
// a point on his skull: th round it from his brow over the crown, ps out to the side; and which way is out there
const SK = [-.8, 2.5, 0], SR = [8.45, 8.7, 6.05];
export const skull = (th, ps) => { const u = [Math.cos(th) * Math.cos(ps), Math.sin(th) * Math.cos(ps), Math.sin(ps)]; return [SK.map((c, i) => c + SR[i] * u[i]), nrm(u.map((v, i) => v / SR[i]))]; };
// hair lying along the skull: a strand through points of it, w wide and th thick
export const strand = (S, Q, w, th, color, id) => { const n = Q.length, rings = Q.map(([p, out], i) => { const a = Q[Math.max(0, i - 1)][0], b = Q[Math.min(n - 1, i + 1)][0], d = nrm(sub(b, a)), sd = nrm(cross(d, out)), up = cross(sd, d), t = i / (n - 1), k = Math.sin(Math.PI * cl(.12 + t * .82, 0, 1)) ** .5; return Array.from({ length: 8 }, (_, j) => { const q = j / 8 * TAU; return madd(p, sd, Math.max(.05, w * k) * Math.cos(q), up, Math.max(.04, th * k) * Math.sin(q)); }); }); S.loft(rings, color, id); };
// a kerchief: a roll round the neck, knotted at the throat, its ends falling on the chest. o: colours, how fat the roll, how long and which way the ends
export function kerchief(o) { const S = new Solid(), n = 22, rings = [], fatK = o.fat || 1; for (let k = 0; k <= n; k++) { const a = .16 + (TAU - .32) * k / n, c = [Math.cos(a) * 5.8 + .3, -.2 + 1.7 * (1 - Math.cos(a)) / 2 - .5 * Math.cos(a), Math.sin(a) * 5.9], out = [Math.cos(a), 0, Math.sin(a)], fat = (1.5 + .25 * Math.sin(k * 2.1)) * fatK; rings.push(Array.from({ length: 9 }, (_, j) => { const q = j / 9 * TAU; return madd(c, out, Math.cos(q) * fat, [0, 1, 0], Math.sin(q) * fat * 1.3); })); }
  S.loft(rings, o.col, ids.collar); S.egg([7.6, -1.6, 0], [1.7, 0, 0], [0, 1.9, 0], [0, 0, 2.0], o.knot, ids.gem);
  for (const s of [1, -1]) { const L = s > 0 ? 1 : o.other ?? 1; S.loft([[7.4, 0, .5, 1.1, .7], [10.2, -2.4, 1.4, 2.1, .65], [12.1, -5.6, 2.3, 2.7, .6], [13.4, -8.8, 2.9, .7, .35]].map(([x, y, z, w, t]) => Array.from({ length: 8 }, (_, j) => { const q = j / 8 * TAU; return [7.4 + (x - 7.4) * (o.stand ?? 1) + Math.sin(q) * t, y * L - 2, s * (z + Math.cos(q) * w)]; })), s > 0 ? o.col : o.dark, ids.brow); } return S.geo(); }
// a scabbard: x from its mouth to its point. L long, w and t its half-width and half-thickness
export function scabbard({ L, w, t, body, metal, line }) { const S = new Solid(), ring = (x, a, b) => Array.from({ length: 10 }, (_, k) => { const q = k / 10 * TAU; return [x, Math.cos(q) * a, Math.sin(q) * b]; });
  S.loft([ring(0, w * .9, t), ring(L * .2, w, t), ring(L * .66, w * 1.02, t * .95), ring(L * .88, w * .76, t * .82), ring(L, w * .14, t * .3)], body, ids.shoeR, 0, p => p[0] > L * .87 ? metal : null); S.loft([ring(-1, w * 1.1, t * 1.4), ring(L * .07, w * 1.1, t * 1.4)], metal, ids.hilt); S.loft([ring(L * .4, w * 1.12, t * 1.25), ring(L * .445, w * 1.12, t * 1.25)], metal, ids.hilt);
  for (const z of [t * 1.04, -t * 1.04]) S.path([[L * .1, 0, z], [L * .8, 0, z * .92]], .3, .26, line, ids.gem, 0, 5); return S.geo(); }
// an apron's cloth
export function apronTex({ cloth, seam, hem, stains = [], pocket = true, tie }) { return () => { const [cv, c] = M.mk(512, 512); c.fillStyle = cloth; c.fillRect(0, 0, 512, 512); c.strokeStyle = seam; c.lineWidth = 7; c.strokeRect(16, -20, 480, 508); if (pocket) { c.lineWidth = 6; c.beginPath(); c.moveTo(120, 170); c.lineTo(120, 330); c.lineTo(392, 330); c.lineTo(392, 170); c.closePath(); c.moveTo(256, 170); c.lineTo(256, 330); c.stroke(); }
  if (hem) { c.strokeStyle = hem; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 505); c.lineTo(512, 505); c.stroke(); } if (tie) { c.fillStyle = tie; c.fillRect(0, 0, 512, 20); } for (const [x, y, r, col] of stains) { c.fillStyle = col || 'rgba(96,24,14,.55)'; c.beginPath(); c.ellipse(x, y, r, r * .7, .6, 0, TAU); c.fill(); } return M.tex(cv); }; }
// a sleeve: cloth all the way down, or rolled at the elbow over a bare arm
export function sleeveTex(cloth, seam) { return () => { const [cv, c] = M.mk(256, 256); c.fillStyle = cloth; c.fillRect(0, 0, 256, 256); c.strokeStyle = seam; c.lineWidth = 3; c.beginPath(); c.moveTo(150, 0); c.lineTo(150, 256); c.stroke(); return M.tex(cv); }; }
// a single-edged blade along x from the hand, its edge toward +y: edge(t) and back(t) its two outlines from guard to point, thick at the back
export function singleEdge(S, { x0, x1, edge, back, thick, steel, dark, bright, darkTo = .2, brightFrom = .8, n = 22 }) { const rs = []; for (let i = 0; i <= n; i++) { const t = i / n, x = lerp(x0, x1, t), b = back(t), e = Math.max(b + .1, edge(t)); rs.push([[x, e, 0], [x, lerp(b, e, .84), thick * .58], [x, lerp(b, e, .12), thick], [x, b, thick * .62], [x, b, -thick * .62], [x, lerp(b, e, .12), -thick], [x, lerp(b, e, .84), -thick * .58]]); }
  S.loft(rs, steel, ids.blade, 0, p => { const t = cl((p[0] - x0) / (x1 - x0), 0, 1), b = back(t), e = Math.max(b + .1, edge(t)), q = (p[1] - b) / (e - b); return q > brightFrom ? bright : q < darkTo ? dark : null; }); }
void add; void ease;
