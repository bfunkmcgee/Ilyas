// The half mask he takes off a guest at the ball (sk_ball.js: flags.masked): dull steel over his brow, his cheekbones and the bridge of his nose, edged in gilt, a gilt spray over
// each eye; the tip of his nose and his mouth are free, and the two lights of his eyes stand in its openings. It is made on his own face, a little off it, so it fits whatever head
// he has and sits where his face is whatever turns his head. (What holds it goes under his hair and is not made.)
import * as THREE from 'three';
import { mat } from './ink.js';
import { Solid, cl, lerp, nrm, sub, cross, ease } from './shape.js';
const MADE = new WeakMap();
// how far his head goes out from the middle of it, every way round and at every height the mask needs: read off its triangles once, NA ways by NY heights, and what is between is between them
const NA = 89, NY = 25, Y0 = -3.4, Y1 = 6.4, HALF = Math.PI;
function reach(head) { const P = head.attributes.position.array, n = P.length / 3, I = head.index ? head.index.array : [...Array(n).keys()], D = [];
  for (let r = 0; r < NY; r++) { const y = lerp(Y0, Y1, r / (NY - 1)), cut = [], row = new Float32Array(NA);
    // (where that height goes through each of them: a short line, seen from above)
    for (let i = 0; i < I.length; i += 3) { const q = [I[i] * 3, I[i + 1] * 3, I[i + 2] * 3], h = []; for (let k = 0; k < 3; k++) { const a = q[k], b = q[(k + 1) % 3], ya = P[a + 1] - y, yb = P[b + 1] - y; if (ya < 0 !== yb < 0) { const t = ya / (ya - yb); h.push([lerp(P[a], P[b], t), lerp(P[a + 2], P[b + 2], t)]); } } if (h.length === 2) cut.push(h); }
    for (let c = 0; c < NA; c++) { const a = (c / (NA - 1) - .5) * 2 * HALF, dx = Math.cos(a), dz = Math.sin(a); let best = 0; for (const [u, v] of cut) { const ex = v[0] - u[0], ez = v[1] - u[1], det = dx * ez - dz * ex; if (Math.abs(det) < 1e-9) continue; const t = (u[0] * ez - u[1] * ex) / det, k = (u[0] * dz - u[1] * dx) / det; if (t > best && k > -.01 && k < 1.01) best = t; } row[c] = best; }
    D.push(row); }
  return (a, y) => { const c = cl((a / HALF / 2 + .5) * (NA - 1), 0, NA - 1.001), r = cl((y - Y0) / (Y1 - Y0) * (NY - 1), 0, NY - 1.001), i = Math.floor(c), j = Math.floor(r); return lerp(lerp(D[j][i], D[j][i + 1], c - i), lerp(D[j + 1][i], D[j + 1][i + 1], c - i), r - j); }; }
// its two edges, by how far round (0 the middle of his face): over the brow, a dip in the middle and up to a point outside; below, over the bridge of his nose, down on his cheekbones, and up again
const W = 1.16, top = b => 4.15 - .55 * Math.exp(-((b / .16) ** 2)) + 1.15 * ease((b - .25) / .75), low = b => -1.25 - 1.35 * ease((b - .10) / .34) + 2.3 * ease((b - .62) / .54);
// its openings: the middle of each on his eye (ilyashead.js: y .6, z 2.84), long and a little lifted outside
const EYE = { z: 2.92, y: .66, rz: 1.62, ry: .86, up: .17 }, into = (z, y) => { const u = (Math.abs(z) - EYE.z) / EYE.rz, v = (y - EYE.y - EYE.up * (Math.abs(z) - EYE.z)) / (EYE.ry * (1 - .16 * u)); return Math.hypot(u, v); };
function geo(head) { const far = reach(head), C = 97, R = 41, r = [];
  for (let i = 0; i < R; i++) { const row = []; for (let j = 0; j < C; j++) { const a = (j / (C - 1) - .5) * 2 * W, b = Math.abs(a), y = lerp(low(b), top(b), i / (R - 1)); row.push([a, y, far(a, y) + .62]); } r.push(row); }
  // (smooth: it is a made thing and not his skin, and never under it)
  for (let k = 0; k < 6; k++) { const q = r.map(w => w.map(c => c[2])); for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) { const u = q[Math.max(0, i - 1)][j], d = q[Math.min(R - 1, i + 1)][j], a = q[i][Math.max(0, j - 1)], b = q[i][Math.min(C - 1, j + 1)]; r[i][j][2] = Math.max(q[i][j], (u + d + a + b) / 4); } }
  const deep = (a, y) => { const b = Math.abs(a), c = cl((a / W / 2 + .5) * (C - 1), 0, C - 1.001), v = cl((y - low(b)) / (top(b) - low(b)) * (R - 1), 0, R - 1.001), j = Math.floor(c), i = Math.floor(v); return lerp(lerp(r[i][j][2], r[i][j + 1][2], c - j), lerp(r[i + 1][j][2], r[i + 1][j + 1][2], c - j), v - i); }, on = (a, y, o = 0) => { const d = deep(a, y) + o; return [Math.cos(a) * d, y, Math.sin(a) * d]; };
  const S = new Solid(), Q = [], N = [], T = [], p = [], inn = [];
  for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) { let [a, y] = r[i][j], q = on(a, y); const e = into(q[2], y); inn.push(e < 1);
    // (what is next to the edge of an opening is brought to it, so the edge is a clean line)
    if (e < 1 && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([u, v]) => { const w = r[i + u] && r[i + u][j + v]; return w && into(Math.sin(w[0]) * w[2], w[1]) >= 1; })) { const s = Math.sign(q[2]) || 1, z = s * (EYE.z + (Math.abs(q[2]) - EYE.z) / Math.max(.2, e)), y1 = EYE.y + (y - EYE.y) / Math.max(.2, e); a += (Math.asin(cl(z / r[i][j][2], -1, 1)) - Math.asin(cl(q[2] / r[i][j][2], -1, 1))); y = y1; q = on(a, y); }
    p.push(q); }
  for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) { const o = p[i * C + j], m = nrm(cross(sub(p[Math.min(R - 1, i + 1) * C + j], p[Math.max(0, i - 1) * C + j]), sub(p[i * C + Math.min(C - 1, j + 1)], p[i * C + Math.max(0, j - 1)]))), s = m[0] * o[0] + m[2] * o[2] < 0 ? -1 : 1; Q.push(...o); N.push(m[0] * s, m[1] * s, m[2] * s); }
  for (let i = 0; i < R - 1; i++) for (let j = 0; j < C - 1; j++) { const k = i * C + j; if (inn[k] && inn[k + 1] && inn[k + C] && inn[k + C + 1]) continue; T.push(k, k + 1, k + C, k + 1, k + C + 1, k + C); }
  S.add(Q, N, T, '#6d7488', 18);
  // its gilt: round each opening, along both edges and down the ends; and a spray of three leaves from over each eye
  const G = '#d9ab55', E = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  for (const s of [1, -1]) S.path(E(36, t => { const q = t * 2 * Math.PI, u = Math.cos(q), z = EYE.z + u * EYE.rz, y = EYE.y + EYE.up * u * EYE.rz + Math.sin(q) * EYE.ry * (1 - .16 * u); let a = .35; for (let k = 0; k < 8; k++) a = Math.asin(cl(z / deep(a, y), -1, 1)); return on(s * a, y, .05); }), .15, .15, G, 19, 0, 6);
  for (const f of [top, low]) S.path(E(56, t => { const a = (t - .5) * 2 * W; return on(a, f(Math.abs(a)), .02); }), .17, .17, G, 19, 0, 6);
  for (const s of [1, -1]) S.path(E(6, t => on(s * W, lerp(low(W), top(W), t), .02)), .17, .17, G, 19, 0, 6);
  for (const s of [1, -1]) for (const [a0, y0, a1, y1, k] of [[.24, 2.35, .52, 3.35, 1], [.44, 2.75, .76, 3.45, .95], [.64, 2.95, .96, 4.05, .9]]) { const P = E(8, t => on(s * lerp(a0, a1, t), lerp(y0, y1, t) + .22 * Math.sin(t * Math.PI), .04)); for (let i = 0; i < 8; i++) { const w = t => .05 + .20 * k * Math.sin(Math.min(1, t * 1.05) * Math.PI) ** .8; S.bar(P[i], P[i + 1], w(i / 8), w((i + 1) / 8), G, 19, 0, 6); } }
  return S.geo(); }
// on: whether he has it on. His figure keeps it, and puts it where his head is (figure.js: onHead)
export function mask(f, on) { let m = MADE.get(f); if (!m) { if (!on || !f.head) return; const t = mat({}); f.mats.push(t); m = new THREE.Mesh(geo(f.head.geometry), t); m.frustumCulled = false; m.matrixAutoUpdate = false; f.head.parent.add(m); MADE.set(f, m); } if (m.visible !== !!on) m.visible = !!on; f.onHead = on ? m : null; }
