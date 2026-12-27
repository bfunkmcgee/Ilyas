// The rope he climbs, as a rope: a string of weights, each held to its length from the next, hung from the arm on the roof. It bends no more sharply than
// wire does, hangs from what has hold of it, swings on after him and whips when an end lets go; it slides on the glass and over his body. Stepped at a fixed
// 1/240 s, so it is the same at any frame rate. pose() bends the drawn rope (hoist.js, rope: made straight) along it. Only what is drawn.
import { add, sub, mul, nrm, cross, dot, len, madd } from './shape.js';
const DT = 1 / 240, G = 900;
export class Cable {
  constructor(top, end, seg = 10) { this.top = top; this.seg = seg; this.n = Math.round((top[1] - end) / seg) + 1; this.end = end; this.t = null; this.p = new Float64Array(this.n * 3); this.q = new Float64Array(this.n * 3); this.straight(); }
  straight() { for (let i = 0; i < this.n; i++) { this.p[i * 3] = this.q[i * 3] = this.top[0]; this.p[i * 3 + 1] = this.q[i * 3 + 1] = this.top[1] - i * this.seg; this.p[i * 3 + 2] = this.q[i * 3 + 2] = this.top[2]; } }
  at(i) { const k = Math.max(0, Math.min(this.n - 1, i)), a = Math.min(this.n - 2, Math.floor(k)), f = k - a, p = this.p; return [0, 1, 2].map(j => p[a * 3 + j] * (1 - f) + p[a * 3 + 3 + j] * f); }
  // which way it runs up, there
  up(i) { return nrm(sub(this.at(i - 1), this.at(i + 1))); }
  // on to t. world(t): what holds it then: pins [[node, [x, y, z], [how much of each is held]]], end: its foot's place or null, slack (how much longer
  // than straight it is), balls [[centre, radius]] it lies round, gap: a hole in the glass {x0, x1, y0, y1}; whip: once, when its foot lets go
  to(t, world) { if (this.t == null || t < this.t - 1e-6 || t > this.t + 1.2) { this.straight(); this.t = t - .8; this.free = false; }
    let k = 0; while (this.t < t - 1e-6 && k++ < 600) { const t1 = Math.min(t, this.t + DT), dt = t1 - this.t; this.t = t1; this.step(dt < 1e-5 ? DT : dt, world(t1), t1); } }
  step(dt, w, t) { const { p, q, n, seg } = this, a = Math.exp(-dt * (w.drag ?? .55)), L = seg * (1 + (w.slack || 0)), fz = 3.2;
    if (w.whip && !this.free) { const h = w.whip; for (let i = Math.ceil(h.from); i < n; i++) { const s = (i - h.from) / (n - h.from), k = s * s; q[i * 3] -= (-260 * Math.sin(s * 6) - 60) * k * dt; q[i * 3 + 1] -= 130 * s * dt; q[i * 3 + 2] -= (300 * Math.sin(s * 4.6 + .8) + 60) * k * dt; } this.free = true; } if (w.end) this.free = false;
    for (let i = 1; i < n; i++) for (let j = 0; j < 3; j++) { const e = i * 3 + j, v = (p[e] - q[e]) * a; q[e] = p[e]; p[e] += v + (j === 1 ? -G * dt * dt : j === 0 ? -10 * Math.sin(t * 1.7 + i * .05) * dt * dt : 14 * Math.sin(t * 1.3 + i * .04) * dt * dt); }
    const pins = w.pins || [];
    for (let r = 0; r < 10; r++) { p[0] = this.top[0]; p[1] = this.top[1]; p[2] = this.top[2]; const e = w.end; if (e) { const k = (n - 1) * 3; p[k] = e[0]; p[k + 1] = e[1]; p[k + 2] = e[2]; }
      for (const [i, at, h] of pins) { const a0 = Math.max(0, Math.min(n - 2, Math.floor(i))), f = Math.max(0, Math.min(1, i - a0)), s = (1 - f) ** 2 + f * f, k = a0 * 3; for (let j = 0; j < 3; j++) { const d = (at[j] - (p[k + j] * (1 - f) + p[k + 3 + j] * f)) / s * (h ? h[j] : 1); p[k + j] += d * (1 - f); p[k + 3 + j] += d * f; } }
      // (stiff as wire: each weight is drawn toward the line of the ones either side of it)
      if (r % 3 === 0) for (let c = 0; c < 2; c++) { const o = c ? 6 : 3, g = c ? .16 : .30, end = n * 3 - o; for (let k = o; k < end; k++) { const m = ((p[k - o] + p[k + o]) * .5 - p[k]) * g; p[k] += m; p[k - o] -= m * .5; p[k + o] -= m * .5; } }
      const f = r % 2 === 0; for (let c = 0; c < n - 1; c++) { const i = f ? c : n - 2 - c, k = i * 3, x = p[k + 3] - p[k], y = p[k + 4] - p[k + 1], z = p[k + 5] - p[k + 2], l = Math.sqrt(x * x + y * y + z * z) || 1, d = (l - L) / l, u = i ? .5 : 0, v = i ? .5 : 1; p[k] += x * d * u; p[k + 1] += y * d * u; p[k + 2] += z * d * u; p[k + 3] -= x * d * v; p[k + 4] -= y * d * v; p[k + 5] -= z * d * v; } }
    for (let i = 1; i < n; i++) { const k = i * 3; if (w.balls) for (const [c, r] of w.balls) { const x = p[k] - c[0], y = p[k + 1] - c[1], z = p[k + 2] - c[2], l = Math.sqrt(x * x + y * y + z * z); if (l < r && l > .01) { const d = (r - l) / l; p[k] += x * d; p[k + 1] += y * d; p[k + 2] += z * d; } }
      if (p[k + 2] < fz) { const g = w.gap; if (!(g && p[k] > g.x0 && p[k] < g.x1 && p[k + 1] > g.y0 && p[k + 1] < g.y1)) { if (q[k + 2] > -20 || !g) { p[k + 2] = fz; q[k] = p[k] - (p[k] - q[k]) * .7; q[k + 1] = p[k + 1] - (p[k + 1] - q[k + 1]) * .7; q[k + 2] = fz + (p[k + 2] - q[k + 2]) * .2; } } } } }
  // the drawn rope laid along it. geo: made straight, y from its foot; its rest is kept the first time
  pose(geo) { const P = geo.getAttribute('position'), N = geo.getAttribute('normal'); if (!this.rest) { const y0 = this.top[1]; this.rest = { p: P.array.slice(), n: N.array.slice(), m: Array.from({ length: P.count }, (_, i) => { const s = Math.max(0, Math.min(this.n - 1.0001, (y0 - P.array[i * 3 + 1]) / this.seg)); return s; }) }; this.F = new Float64Array(this.n * 9); }
    const { p, n, F } = this, R = this.rest; let x = [1, 0, 0]; for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1) * 3, b = Math.min(n - 1, i + 1) * 3, y = nrm([p[a] - p[b], p[a + 1] - p[b + 1], p[a + 2] - p[b + 2]]); x = nrm(madd(x, y, -dot(x, y))); const z = cross(x, y); F.set(x, i * 9); F.set(y, i * 9 + 3); F.set(z, i * 9 + 6); }
    const O = P.array, M = N.array, rp = R.p, rn = R.n; for (let v = 0; v < P.count; v++) { const s = R.m[v], i = Math.floor(s), f = s - i, k = v * 3, a = i * 3, b = a + 3, z0 = Math.max(0, i - 1) * 3, z1 = Math.min(n - 1, i + 2) * 3, f2 = f * f, f3 = f2 * f, A = -.5 * f3 + f2 - .5 * f, B = 1.5 * f3 - 2.5 * f2 + 1, C = -1.5 * f3 + 2 * f2 + .5 * f, D = .5 * f3 - .5 * f2, rx = rp[k], rz = rp[k + 2], nx = rn[k], ny = rn[k + 1], nz = rn[k + 2], g = i * 9, h = g + 9, u = 1 - f;
      for (let j = 0; j < 3; j++) { const X = F[g + j] * u + F[h + j] * f, Y = F[g + 3 + j] * u + F[h + 3 + j] * f, Z = F[g + 6 + j] * u + F[h + 6 + j] * f; O[k + j] = p[z0 + j] * A + p[a + j] * B + p[b + j] * C + p[z1 + j] * D + X * rx + Z * rz; M[k + j] = X * nx + Y * ny + Z * nz; } }
    P.needsUpdate = N.needsUpdate = true; this.bent = true; }
  // straight again, as it was made
  lay(geo) { if (!this.bent) return; const P = geo.getAttribute('position'), N = geo.getAttribute('normal'); P.array.set(this.rest.p); N.array.set(this.rest.n); for (let i = 2; i < P.array.length; i += 3) P.array[i] += this.top[2]; P.needsUpdate = N.needsUpdate = true; this.bent = false; } }
// a man on a rope of length L off a wall: how far out from straight down he is (a, + away from it) and how fast (w), t after he sets his feet to it. He draws
// in and crouches till DOWN, pushes till KICK, then goes out as far as OUT, and back, as his weight takes him
export const KICK = .31; const DOWN = .20, IN = -.30, OUT = .92, G2 = 1250;
export function swingAt(t, L) { if (t < DOWN) { const u = t / DOWN; return { a: -.07 + (IN + .07) * u * u * (3 - 2 * u), w: 0 }; } const T = KICK - DOWN; let a = IN, w = 0; for (let i = 0; i < 3; i++) { w = Math.sqrt(2 * G2 / L * (Math.cos(a) - Math.cos(OUT))); a = IN + .5 * w * T; }
  if (t < KICK) { const s = t - DOWN; return { a: IN + .5 * w / T * s * s, w: w * s / T }; } let s = t - KICK; const h = 1 / 480; while (s > 1e-6) { const d = Math.min(h, s); w -= G2 / L * Math.sin(a) * d; a += w * d; s -= d; } return { a, w }; }
void add; void mul; void len;
