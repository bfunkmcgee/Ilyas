// What makes a held body (hold.js) move like one. A scene says where he means to be; this gives what his weight does on the way there: a movement that goes through
// its moments without stopping at each, a trunk that is late off the mark and settles, arms that come after it, breath, and limbs with nobody in them that hang and swing.
// It is worked out once from a scene's first moment to its last, in small steps, and kept (Takes), so that any moment of it can be asked for and comes out the same.
import { cl, lerp, ease, madd, add, sub, mul, len, nrm } from './shape.js';
// keyed ways: [when, value], through each without a stop, and never past one (a stop is two keys of one value)
export function flow(Q, t) { const n = Q.length; if (n === 1 || t <= Q[0][0]) return Q[0][1]; if (t >= Q[n - 1][0]) return Q[n - 1][1]; let i = 0; while (t > Q[i + 1][0]) i++; const h = j => Math.max(1e-5, Q[j + 1][0] - Q[j][0]), H = h(i), u = (t - Q[i][0]) / H, u2 = u * u, u3 = u2 * u;
  const one = g => { const d = j => (g(Q[j + 1][1]) - g(Q[j][1])) / h(j), m = j => { if (j <= 0 || j >= n - 1) return 0; const a = d(j - 1), b = d(j); if (a * b <= 0) return 0; const p = 2 * h(j) + h(j - 1), q = h(j) + 2 * h(j - 1); return (p + q) / (p / a + q / b); }; return g(Q[i][1]) * (2 * u3 - 3 * u2 + 1) + H * m(i) * (u3 - 2 * u2 + u) + g(Q[i + 1][1]) * (3 * u2 - 2 * u3) + H * m(i + 1) * (u3 - u2); };
  return Array.isArray(Q[i][1]) ? Q[i][1].map((_, k) => one(v => v[k])) : one(v => v); }
// up and down again, once, between a and b
export const bump = (t, a, b) => t <= a || t >= b ? 0 : Math.sin(Math.PI * (t - a) / (b - a));
// never quite still: slow, and never the same twice
export const stir = (t, s) => (Math.sin(t * 1.31 + s) + .7 * Math.sin(t * 2.17 + s * 2.3) + .45 * Math.sin(t * 3.73 + s * 4.1)) / 2.15, shake = (t, s) => (Math.sin(t * 41 + s) + .8 * Math.sin(t * 57 + s * 1.7) + .5 * Math.sin(t * 73 + s * 2.9)) / 2.3;
// what has been worked out, a row a step. cuts: when what is before and what is after have nothing to do with each other
export class Takes { constructor(dt, n, cuts = []) { this.dt = dt; this.n = n; this.i = 0; this.row = {}; this.cuts = cuts; }
  put(k, v) { const m = v.length, a = this.row[k] || (this.row[k] = { m, a: new Float32Array(this.n * m), last: -1 }); for (let j = 0; j < m; j++) a.a[this.i * m + j] = v[j]; a.last = this.i; }
  at(k, t) { const r = this.row[k]; if (!r || r.last < 0) return null; const x = cl(t / this.dt, 0, r.last), m = r.m; let i = Math.floor(x), j = Math.min(i + 1, r.last), u = x - i; if (u > 0) for (const c of this.cuts) if (c > i * this.dt + 1e-6 && c <= j * this.dt + 1e-6) { if (t < c) j = i; else i = j; } return Array.from({ length: m }, (_, q) => lerp(r.a[i * m + q], r.a[j * m + q], u)); }
  get done() { return this.i >= this.n; } }
// a thing with weight, on a spring to where it is meant to be. w: how quick (radians a second); z: how soon it is still (1: at once); push: what else pulls at it
export class Follow { constructor(w, z) { this.w = w; this.z = z; this.x = null; }
  set(x, v) { this.x = x.slice(); this.v = v ? v.slice() : [0, 0, 0]; this.g = x.slice(); return this.x; }
  step(goal, dt, push) { if (!this.x) return this.set(goal); const { w, z } = this, gv = mul(sub(goal, this.g), 1 / dt), n = 3, h = dt / n; for (let i = 1; i <= n; i++) { const g = madd(this.g, gv, h * i); for (let k = 0; k < g.length; k++) { this.v[k] += (w * w * (g[k] - this.x[k]) + 2 * z * w * (.55 * gv[k] - this.v[k]) + (push ? push[k] : 0)) * h; this.x[k] += this.v[k] * h; } } this.g = goal.slice(); return this.x; } }
// a limb with nobody in it: joints on lengths, hung from root. L: the lengths; drag: how soon it hangs still, by what it hangs from. step: floor(p) how high the ground is under a joint, r how thick it is there; pull: { i, to, k } a joint drawn to a place
export class Limp { constructor(L, drag = .55) { this.L = L; this.drag = drag; this.p = null; }
  set(root, P) { this.root = root.slice(); this.p = P.map(q => q.slice()); this.q = P.map(q => q.slice()); }
  step(root, dt, { floor, r = 3, pull, g = 950, rub = .45, clear } = {}) { const n = 6, h = dt / n, keep = Math.exp(-this.drag * h), r0 = this.root, vr = mul(sub(root, r0), 1 / n); for (let s = 1; s <= n; s++) { const at = add(r0, mul(sub(root, r0), s / n)); this.p.forEach((p, i) => { const v = madd(vr, sub(sub(p, this.q[i]), vr), keep); this.q[i] = p.slice(); for (let k = 0; k < 3; k++) p[k] += v[k]; p[1] -= g * h * h; if (pull && pull.i === i) { const d = sub(pull.to, p); for (let k = 0; k < 3; k++) p[k] += d[k] * pull.k; } });
      for (let it = 0; it < 6; it++) { let a = at; this.p.forEach((p, i) => { const d = sub(p, a), l = len(d) || 1, e = (l - this.L[i]) / l; if (i === 0) for (let k = 0; k < 3; k++) p[k] -= d[k] * e; else { const b = this.p[i - 1]; for (let k = 0; k < 3; k++) { p[k] -= d[k] * e * .6; b[k] += d[k] * e * .4; } } a = p; }); if (clear) this.p.forEach(clear); if (floor) this.p.forEach((p, i) => { const y = floor(p) + r; if (p[1] < y) { p[1] = y; for (const k of [0, 2]) this.q[i][k] += (p[k] - this.q[i][k]) * rub; } }); } } this.root = root.slice(); return this.p; } }
// his breath, from how fast (times a second) and how deep it is at each moment: in quicker than out. Kept in its own phase, so that a change of pace is not a jump
export class Breath { constructor(rate, deep) { this.rate = rate; this.deep = deep; this.a = 0; } step(t, dt) { this.a += Math.PI * 2 * flow(this.rate, t) * dt; return flow(this.deep, t) * Math.sin(this.a + .42 * Math.sin(this.a)); } }
export { ease, nrm };
