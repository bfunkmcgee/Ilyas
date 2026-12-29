// The half mask he takes off a guest at the ball (sk_ball.js: flags.masked): dull steel from his brow to his cheekbones, over the bridge of his nose, his mouth free and the
// two lights of his eyes in its openings. It is made on his own face, a little off it, so it sits where his face is whatever turns his head. STAND-IN: its shape is there, its
// chasing and its ribbon are not.
import * as THREE from 'three';
import { mat } from './ink.js';
import { Solid, cl, lerp, nrm } from './shape.js';
const MADE = new WeakMap();
// how far his face goes out from the middle of his head, that way
function out(P, I, y, a) { const dx = Math.cos(a), dz = Math.sin(a); let best = 0; for (let i = 0; i < I.length; i += 3) { const A = I[i] * 3, B = I[i + 1] * 3, C = I[i + 2] * 3, y0 = P[A + 1], y1 = P[B + 1], y2 = P[C + 1]; if (Math.min(y0, y1, y2) > y || Math.max(y0, y1, y2) < y) continue;
    const e1 = [P[B] - P[A], y1 - y0, P[B + 2] - P[A + 2]], e2 = [P[C] - P[A], y2 - y0, P[C + 2] - P[A + 2]], h = [-dz * e2[1], dz * e2[0] - dx * e2[2], dx * e2[1]], det = e1[0] * h[0] + e1[1] * h[1] + e1[2] * h[2]; if (Math.abs(det) < 1e-9) continue; const s = [-P[A], y - y0, -P[A + 2]], u = (s[0] * h[0] + s[1] * h[1] + s[2] * h[2]) / det; if (u < -.001 || u > 1.001) continue; const q = [s[1] * e1[2] - s[2] * e1[1], s[2] * e1[0] - s[0] * e1[2], s[0] * e1[1] - s[1] * e1[0]], v = (dx * q[0] + dz * q[2]) / det; if (v < -.001 || u + v > 1.001) continue; const t = (e2[0] * q[0] + e2[1] * q[1] + e2[2] * q[2]) / det; if (t > best) best = t; } return best; }
function geo(head) { const P = head.attributes.position.array, n = P.length / 3, I = head.index ? head.index.array : [...Array(n).keys()], C = 45, R = 17, W = 1.12, r = [];
  for (let i = 0; i < R; i++) { const row = []; for (let j = 0; j < C; j++) { const a = (j / (C - 1) - .5) * 2 * W, b = Math.abs(a), v = i / (R - 1), y = lerp(-1.75 - .9 * Math.cos(cl(b * 2.2, 0, Math.PI)) + .9 * b, 4.5 + .9 * Math.sin(cl(b * 1.5, 0, Math.PI)), v); row.push([a, y, out(P, I, y, a) + .75]); } r.push(row); }
  // (smooth: it is a made thing and not his skin)
  for (let k = 0; k < 3; k++) for (let i = 0; i < R; i++) { const q = r[i].map(c => c[2]); for (let j = 1; j < C - 1; j++) r[i][j][2] = Math.max(q[j], (q[j - 1] + q[j] * 2 + q[j + 1]) / 4); }
  const p = (i, j) => { const [a, y, d] = r[i][j]; return [Math.cos(a) * d, y, Math.sin(a) * d]; }, S = new Solid(), Q = [], N = [], T = [];
  for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) { const o = p(i, j), a = p(i, Math.max(0, j - 1)), b = p(i, Math.min(C - 1, j + 1)), c = p(Math.max(0, i - 1), j), d = p(Math.min(R - 1, i + 1), j), u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], m = nrm([u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]), s = m[0] * o[0] + m[2] * o[2] < 0 ? -1 : 1; Q.push(...o); N.push(m[0] * s, m[1] * s, m[2] * s); }
  // (but for its two openings)
  for (let i = 0; i < R - 1; i++) for (let j = 0; j < C - 1; j++) { const a = p(i, j), b = p(i + 1, j + 1), y = (a[1] + b[1]) / 2, z = Math.abs((a[2] + b[2]) / 2), sl = (z - 2.9) * .22; if (((z - 2.9) / 1.75) ** 2 + ((y - 1.15 - sl) / .98) ** 2 < 1 && a[0] > 0) continue; const k = i * C + j; T.push(k, k + 1, k + C, k + 1, k + C + 1, k + C); }
  S.add(Q, N, T, '#6d7488', 18); return S.geo(); }
// on: whether he has it on. His figure keeps it, and puts it where his head is (figure.js: onHead)
export function mask(f, on) { let m = MADE.get(f); if (!m) { if (!on || !f.head) return; const t = mat({}); f.mats.push(t); m = new THREE.Mesh(geo(f.head.geometry), t); m.frustumCulled = false; m.matrixAutoUpdate = false; f.head.parent.add(m); MADE.set(f, m); } if (m.visible !== !!on) m.visible = !!on; f.onHead = on ? m : null; }
