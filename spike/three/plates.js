// Solids with flat faces and crisp edges, for what is made of plate: the carrier (carrier.js) and the police cars (cruiser.js)
import * as THREE from 'three';
import { add, sub, mul, nrm, cross, dot } from './shape.js';
import { put } from './bike.js';
import { mk } from './model.js';
// which way a flat outline faces
export const facing = Q => { let n = [0, 0, 0]; for (let i = 0; i < Q.length; i++) { const a = Q[i], b = Q[(i + 1) % Q.length]; n = add(n, cross(a, b)); } return nrm(n); };
// one flat face: Q its corners in turn, out: a way that is out of it; uv: where a corner is on the picture laid on it
export function face(S, Q, col, id, { em = 0, out, uv, n: given } = {}) { let n = given || facing(Q); if (out && dot(n, out) < 0) n = mul(n, -1); const o = S.p.length / 3, P = [], N = [], I = []; for (const q of Q) { P.push(...q); N.push(...n); } for (let i = 1; i < Q.length - 1; i++) I.push(0, i, i + 1); put(S, P, N, I, col, id, em); if (uv) Q.forEach((q, i) => { const [u, v] = uv(q); S.u[(o + i) * 2] = u; S.u[(o + i) * 2 + 1] = v; }); return S; }
// an outline drawn in by d (it has to be convex)
export function inset(Q, d) { let A = 0; Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length]; A += a[0] * b[1] - b[0] * a[1]; }); const g = A > 0 ? 1 : -1, n = Q.length, L = Q.map((a, i) => { const b = Q[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [a[0] - dy / l * d * g, a[1] + dx / l * d * g, dx, dy]; }); return Q.map((q, i) => { const a = L[(i + n - 1) % n], b = L[i], D = a[2] * b[3] - a[3] * b[2]; if (Math.abs(D) < 1e-6) return [b[0], b[1]]; const t = ((b[0] - a[0]) * b[3] - (b[1] - a[1]) * b[2]) / D; return [a[0] + a[2] * t, a[1] + a[3] * t]; }); }
const own = (a, b, c) => [a, b, c];
// an outline cut out of a plate from z0 to z1, its edges cut off by ch; at: how its three measures lie in the room
export function prism(S, Q, z0, z1, col, id, { ch = 0, em = 0, at = own, uv } = {}) { const R = ch ? inset(Q, ch) : Q, m = Q.reduce((a, q) => [a[0] + q[0] / Q.length, a[1] + q[1] / Q.length], [0, 0]), C = at(m[0], m[1], (z0 + z1) / 2), go = q => { const c = q.reduce((a, p) => add(a, mul(p, 1 / q.length)), [0, 0, 0]); face(S, q, col, id, { em, out: sub(c, C), uv }); }; if (z0 > z1) [z0, z1] = [z1, z0]; const c = Math.min(ch, (z1 - z0) / 2);
  go(R.map(q => at(q[0], q[1], z1))); go(R.map(q => at(q[0], q[1], z0))); for (let i = 0; i < Q.length; i++) { const j = (i + 1) % Q.length; go([at(...Q[i], z0 + c), at(...Q[j], z0 + c), at(...Q[j], z1 - c), at(...Q[i], z1 - c)]); if (ch) { go([at(...Q[i], z1 - c), at(...Q[j], z1 - c), at(...R[j], z1), at(...R[i], z1)]); go([at(...Q[i], z0 + c), at(...Q[j], z0 + c), at(...R[j], z0), at(...R[i], z0)]); } } return S; }
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
// a box between two corners
export const bx = (S, [x0, y0, z0], [x1, y1, z1], col, id, o) => prism(S, rect(Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)), z0, z1, col, id, o);
// a band of an arc about a line across (z): from r0 to r1, z0 to z1, a0 to a1
export function arch(S, cx, cy, r0, r1, z0, z1, a0, a1, col, id, n = 12, z2 = z1) { for (let i = 0; i < n; i++) { const p = a0 + (a1 - a0) * i / n, q = a0 + (a1 - a0) * (i + 1) / n, at = (a, r, z) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z], m = (p + q) / 2, u = [Math.cos(m), Math.sin(m), 0]; face(S, [at(p, r1, z0), at(q, r1, z0), at(q, r1, z2), at(p, r1, z2)], col, id, { out: u }); face(S, [at(p, r0, z1), at(q, r0, z1), at(q, r1, z2), at(p, r1, z2)], col, id, { out: [0, 0, z1 - z0] }); face(S, [at(p, r0, z0), at(q, r0, z0), at(q, r0, z1), at(p, r0, z1)], col, id, { out: mul(u, -1) }); } return S; }
// a picture for a skin: its canvas, w by h
export function skin(w, h) { const [cv, c] = mk(w, h), t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.anisotropy = 4; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; return { cv, c, t }; }
export const rgba = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
export function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const lg = (c, x0, y0, x1, y1, st) => { const g = c.createLinearGradient(x0, y0, x1, y1); for (const [o, q] of st) g.addColorStop(o, q); return g; };
export const rg = (c, x, y, r0, r1, st) => { const g = c.createRadialGradient(x, y, r0, x, y, r1); for (const [o, q] of st) g.addColorStop(o, q); return g; };
export const way = (c, Q) => { c.beginPath(); Q.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); };
// words on a side (the canvas y up), to be read from outside it: s, which side. x is where they start on the side whose nose is to the right; on the other they
// are set from their far end, so that they cover the same plates
export function word(c, s, txt, x, y, size, col, { a = 1, wide = 1e3, mid = false, wear = .3 } = {}) { const f = EnvSigns.fit(txt, size, wide, { hand: 'works' }), l = EnvSigns.set(txt, f.size, { hand: 'works', x: f.x }).w; if (mid) x -= l / 2; c.save(); c.translate(s > 0 ? x : x + l, y); c.scale(s, -1); EnvSigns.stencil(c, txt, 0, 0, f.size, col, { align: 'left', x: f.x, a, wear }); c.restore(); }
// (livery: the clean letters the Constabulary's cars carry)
export function livery(c, s, txt, x, y, size, col, { a = 1, wide = 1e3, mid = false, space = 0, part } = {}) { const o = { hand: 'livery', space, part }, f = EnvSigns.fit(txt, size, wide, o), l = EnvSigns.set(txt, f.size, { ...o, x: f.x }).w; if (mid) x -= l / 2; c.save(); c.translate(s > 0 ? x : x + l, y); c.scale(s, -1); EnvSigns.vinyl(c, txt, 0, 0, f.size, col, { ...o, align: 'left', x: f.x, a }); c.restore(); }
// Hallowell's shield with the H on it, r high from its middle
export function badge(c, x, y, r, a = 1) { c.save(); c.translate(x, y); c.scale(r / 12.4, r / 12.4); c.globalAlpha *= a; way(c, [[0, 12], [9.6, 7.4], [8.6, -6], [0, -12.4], [-8.6, -6], [-9.6, 7.4]]); c.fillStyle = lg(c, 0, -12, 0, 12, [[0, '#ffe2a3'], [.5, '#e2b65a'], [1, '#c08f3c']]); c.fill(); c.strokeStyle = '#3a2a10'; c.lineWidth = 1.5; c.stroke(); c.fillStyle = '#3a2a10'; c.fillRect(-4.6, -5.4, 2.4, 11.2); c.fillRect(2.2, -5.4, 2.4, 11.2); c.fillRect(-4.6, -1, 9.2, 2.2); c.restore(); }
