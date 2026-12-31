// Small vectors and the grids every soft part of him is made of. His frame: x forward (the way he faces), y up, z out of his right side.
import * as THREE from 'three';
export const TAU = Math.PI * 2, cl = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => { t = cl(t, 0, 1); return t * t * (3 - 2 * t); };
export const v3 = (x = 0, y = 0, z = 0) => [x, y, z], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(a[0], a[1], a[2]), nrm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const madd = (a, ...r) => { const o = a.slice(); for (let i = 0; i < r.length; i += 2) { o[0] += r[i][0] * r[i + 1]; o[1] += r[i][1] * r[i + 1]; o[2] += r[i][2] * r[i + 1]; } return o; };
// a value along a table of rows [at, ...], eased between rows
export function tab(T, a) { let i = 0; while (i < T.length - 2 && T[i + 1][0] < a) i++; const A = T[i], B = T[i + 1], t = ease((a - A[0]) / ((B[0] - A[0]) || 1)); return A.slice(1).map((v, j) => lerp(v, B[j + 1], t)); }

// A sheet of rows x cols points whose places are worked out again each frame; its normals come from its neighbours. wrap: its last
// column lies on its first. flip: which side is out.
export class Grid {
  constructor(rows, cols, { wrap = false, flip = false, id = 1, color = '#101018', uv = null, capEnd = false } = {}) {
    this.R = rows; this.C = cols; this.wrap = wrap; this.flip = flip;
    const n = rows * cols, g = this.geo = new THREE.BufferGeometry(); this.P = new Float32Array(n * 3); this.N = new Float32Array(n * 3);
    const U = new Float32Array(n * 2), K = new Float32Array(n * 3), D = new Float32Array(n * 2), c = lin(color), I = [];
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const i = r * cols + k; U[i * 2] = k / (cols - 1); U[i * 2 + 1] = r / (rows - 1); if (uv) [U[i * 2], U[i * 2 + 1]] = uv(k / (cols - 1), r / (rows - 1)); K.set(c, i * 3); D[i * 2] = id; }
    for (let r = 0; r < rows - 1; r++) for (let k = 0; k < cols - 1; k++) { const a = r * cols + k, b = a + 1, d = a + cols, e = d + 1; flip ? I.push(a, b, d, b, e, d) : I.push(a, d, b, b, d, e); }
    void capEnd;
    g.setAttribute('position', this.pa = new THREE.BufferAttribute(this.P, 3)); g.setAttribute('normal', this.na = new THREE.BufferAttribute(this.N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2));
    g.setAttribute('color', new THREE.BufferAttribute(K, 3)); g.setAttribute('idem', new THREE.BufferAttribute(D, 2)); g.setIndex(I); this.K = K; this.D = D;
    this.pa.setUsage(THREE.DynamicDrawUsage); this.na.setUsage(THREE.DynamicDrawUsage);
  }
  set(r, c, p) { const i = (r * this.C + c) * 3; this.P[i] = p[0]; this.P[i + 1] = p[1]; this.P[i + 2] = p[2]; }
  get(r, c) { const i = (r * this.C + c) * 3; return [this.P[i], this.P[i + 1], this.P[i + 2]]; }
  tint(r0, r1, c0, c1, col, em = 0) { const c = lin(col); for (let r = r0; r <= r1; r++) for (let k = c0; k <= c1; k++) { const i = r * this.C + k; this.K.set(c, i * 3); this.D[i * 2 + 1] = em; } return this; }
  done() {
    const { P, N, R, C, wrap } = this, s = this.flip ? 1 : -1;
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const cw = wrap ? C - 1 : C, cp = wrap ? (c % cw + 1) % cw : Math.min(C - 1, c + 1), cm = wrap ? (c % cw - 1 + cw) % cw : Math.max(0, c - 1), rp = Math.min(R - 1, r + 1), rm = Math.max(0, r - 1);
      const a = (r * C + cp) * 3, b = (r * C + cm) * 3, d = (rp * C + c) * 3, e = (rm * C + c) * 3;
      const ux = P[a] - P[b], uy = P[a + 1] - P[b + 1], uz = P[a + 2] - P[b + 2], vx = P[d] - P[e], vy = P[d + 1] - P[e + 1], vz = P[d + 2] - P[e + 2];
      let x = (uy * vz - uz * vy) * s, y = (uz * vx - ux * vz) * s, z = (ux * vy - uy * vx) * s; const l = Math.hypot(x, y, z) || 1, i = (r * C + c) * 3; N[i] = x / l; N[i + 1] = y / l; N[i + 2] = z / l;
    }
    this.pa.needsUpdate = this.na.needsUpdate = true;
  }
}
export const lin = h => { const c = new THREE.Color(); c.set(h); return [c.r, c.g, c.b].map(v => v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055); };   // the colours stay as written: the shader works in them

// A sleeve or a trouser leg: a tube along a bent line A-B-C (its joint rounded), rad(t) its half-widths across and through it at t (0 at A, 1 at C)
// (fold(t, ph, tj): how far its cloth stands off that there, where it creases)
export function tube(g, A, B, C, side, rad, soft = .2, fold = null) {
  const R = g.R, n = g.C, L1 = len(sub(B, A)), L2 = len(sub(C, B)), L = L1 + L2, tj = L1 / L, d1 = nrm(sub(B, A)), d2 = nrm(sub(C, B)), h = soft * L;
  // (the bend is a quadratic curve between a point before the joint and one after it)
  const at = t => { const s = t * L, q = s - L1; if (q <= -h) return [madd(A, d1, s), d1]; if (q >= h) return [madd(B, d2, q), d2]; const u = (q + h) / (2 * h), a = madd(B, d1, -h), c = madd(B, d2, h); return [mix(mix(a, B, u), mix(B, c, u), u), nrm(mix(d1, d2, u))]; };
  let w = nrm(sub(side, mul(d1, dot(side, d1))));
  for (let r = 0; r < R; r++) { const v = r / (R - 1), t = lerp(v, v * v, .55), [p, d] = at(t); w = nrm(sub(w, mul(d, dot(w, d)))); const f = cross(d, w), [a, b, o] = rad(t, tj);
    for (let k = 0; k < n; k++) { const ph = k / (n - 1) * TAU, c = Math.cos(ph), s = Math.sin(ph), z = fold ? fold(t, ph, tj) : 0; g.set(r, k, madd(p, w, c * (a + z), f, s * (b + z) + (o || 0))); } }
  g.done();
}
// two bones from S to H, lengths a and b, the joint toward pole; a reach too far is brought in
export function reach(S, H, a, b, pole) {
  let d = sub(H, S), L = len(d); const m = (a + b) * .998; if (L > m) { d = mul(d, m / L); L = m; H = add(S, d); } L = Math.max(L, Math.abs(a - b) + .5);
  const u = nrm(d), x = (L * L + a * a - b * b) / (2 * L), y = Math.sqrt(Math.max(0, a * a - x * x)); let p = sub(pole, S); p = sub(p, mul(u, dot(p, u))); p = len(p) < 1e-3 ? [0, -1, 0] : nrm(p);
  return [madd(S, u, x, p, y), H];
}

// Stiff pieces are put together from simple solids, each with its colour, in one geometry
export class Solid {
  constructor() { this.p = []; this.n = []; this.c = []; this.d = []; this.i = []; this.u = {}; }
  add(P, N, I, color, id, em = 0) { const o = this.p.length / 3, c = lin(color); for (let k = 0; k < P.length; k++) { this.p.push(P[k]); this.n.push(N[k]); } for (let k = 0; k < P.length / 3; k++) { this.c.push(...c); this.d.push(id, em); } for (const k of I) this.i.push(o + k); return this; }
  // a rounded bar from a to b
  bar(a, b, ra, rb, color, id, em = 0, seg = 9) {
    const u = nrm(sub(b, a)), w = nrm(cross(u, Math.abs(u[1]) < .9 ? [0, 1, 0] : [1, 0, 0])), f = cross(u, w), P = [], N = [], I = [], H = 3, rows = [];
    for (let k = 0; k <= H; k++) { const t = k / H * Math.PI / 2; rows.push([a, -Math.cos(t) * ra, Math.sin(t) * ra, -Math.cos(t), Math.sin(t)]); }
    for (let k = 0; k <= H; k++) { const t = k / H * Math.PI / 2; rows.push([b, Math.sin(t) * rb, Math.cos(t) * rb, Math.sin(t), Math.cos(t)]); }
    for (const [o, up, r, nu, nr] of rows) for (let k = 0; k <= seg; k++) { const p = k / seg * TAU, c = Math.cos(p), s = Math.sin(p); P.push(...madd(o, u, up, w, c * r, f, s * r)); N.push(...nrm(madd([0, 0, 0], u, nu, w, c * nr, f, s * nr))); }
    for (let r = 0; r < rows.length - 1; r++) for (let k = 0; k < seg; k++) { const q = r * (seg + 1) + k, z = q + seg + 1; I.push(q, q + 1, z, q + 1, z + 1, z); }
    return this.add(P, N, I, color, id, em);
  }
  // a chain of bars
  path(Q, r0, r1, color, id, em = 0, seg = 7) { for (let i = 0; i < Q.length - 1; i++) this.bar(Q[i], Q[i + 1], lerp(r0, r1, i / (Q.length - 1)), lerp(r0, r1, (i + 1) / (Q.length - 1)), color, id, em, seg); return this; }
  // an egg: centre, half-sizes along three axes
  egg(c, ax, ay, az, color, id, em = 0, m = 8, n = 12) { const P = [], N = [], I = [], A = nrm(ax), B = nrm(ay), Z = nrm(az), a = len(ax), b = len(ay), z = len(az);
    for (let r = 0; r <= m; r++) for (let k = 0; k <= n; k++) { const t = r / m * Math.PI, p = k / n * TAU, x = Math.sin(t) * Math.cos(p), y = Math.cos(t), w = Math.sin(t) * Math.sin(p); P.push(...madd(c, A, x * a, B, y * b, Z, w * z)); N.push(...nrm(madd([0, 0, 0], A, x / a, B, y / b, Z, w / z))); }
    const h = dot(cross(A, B), Z) > 0; for (let r = 0; r < m; r++) for (let k = 0; k < n; k++) { const q = r * (n + 1) + k, e = q + n + 1; h ? I.push(q, q + 1, e, q + 1, e + 1, e) : I.push(q, e, q + 1, q + 1, e, e + 1); } return this.add(P, N, I, color, id, em); }
  // sections joined in a row: each a ring of points; closed at both ends
  loft(rings, color, id, em = 0, col) { const n = rings[0].length, P = [], N = [], I = [], g = new Grid(rings.length, n + 1, { wrap: true }); rings.forEach((q, r) => { for (let k = 0; k <= n; k++) g.set(r, k, q[k % n]); }); g.done();
    for (const v of g.P) P.push(v); for (const v of g.N) N.push(v); const ix = g.geo.index.array; for (const v of ix) I.push(v);
    // (which way out is: away from the middle)
    const mid = rings.flat().reduce((a, p) => add(a, p), [0, 0, 0]).map(v => v / (rings.length * n)); let s = 0; for (let i = 0; i < P.length; i += 3) s += N[i] * (P[i] - mid[0]) + N[i + 1] * (P[i + 1] - mid[1]) + N[i + 2] * (P[i + 2] - mid[2]); if (s < 0) { for (let i = 0; i < N.length; i++) N[i] = -N[i]; for (let i = 0; i < I.length; i += 3) [I[i], I[i + 1]] = [I[i + 1], I[i]]; }
    for (const [ring, rev] of [[rings[0], 0], [rings[rings.length - 1], 1]]) { const c = ring.reduce((a, p) => add(a, p), [0, 0, 0]).map(v => v / n), o = P.length / 3, nn = nrm(sub(c, mid)); P.push(...c); N.push(...nn); for (const p of ring) { P.push(...p); N.push(...nn); } const wn = cross(sub(ring[0], c), sub(ring[1], c)), ok = dot(wn, nn) > 0; for (let k = 0; k < n; k++) ok ? I.push(o, o + 1 + k, o + 1 + (k + 1) % n) : I.push(o, o + 1 + (k + 1) % n, o + 1 + k); void rev; }
    const c0 = this.c.length / 3; this.add(P, N, I, color, id, em); if (col) for (let k = 0; k < P.length / 3; k++) { const q = col([P[k * 3], P[k * 3 + 1], P[k * 3 + 2]]); if (q) { const e = lin(q); for (let j = 0; j < 3; j++) this.c[(c0 + k) * 3 + j] = e[j]; } } return this; }
  geo() { const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.BufferAttribute(new Float32Array(a), n); g.setAttribute('position', f(this.p, 3)); g.setAttribute('normal', f(this.n, 3)); g.setAttribute('color', f(this.c, 3)); g.setAttribute('idem', f(this.d, 2)); g.setAttribute('uv', f((() => { const a = new Array(this.p.length / 3 * 2).fill(0); for (const k in this.u) a[k] = this.u[k]; return a; })(), 2)); g.setIndex(this.i); return g; }
}
