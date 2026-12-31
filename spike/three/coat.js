// A coat's skirt, or an apron: a sheet of cloth in the round, hung from his waist, open down the front. It lags, swings and settles by itself,
// lies on his legs, and stays off the floor. World places (x along the room, y up from the floor, z toward the viewer).
import { Grid, TAU, cl, lerp } from './shape.js';
import { ids } from './ink.js';
const R = 9;                               // rows down it
export class Coat {
  // over: it always lies on the outer side of his legs (an apron), where a coat parts round them
  // from, to: how far round him its two edges are (0 his front, a quarter turn his right side), cols: points across, len: how long, flare: how
  // much wider its hem than its waist
  // ring: it is closed all round. lens(ph): how long it is there, where that is not the same everywhere. folds: how deep its hem's folds are, how many.
  // damp: how much of its swing it keeps (heavier cloth, less)
  constructor({ from = .30, to = TAU - .30, cols = 27, len = 62, flare = 1.05, over = false, closed = false, ring = false, lens = null, folds = null, damp = .974 } = {}) { this.damp = damp; const C = this.C = cols; this.closed = closed; this.flare = flare; this.over = over; this.ring = ring; this.folds = folds; this.g = new Grid(R, C, { id: ids.skirt, flip: true, wrap: ring }); this.x = new Float64Array(C * R * 3); this.o = new Float64Array(C * R * 3); this.t = null; this.phi = Array.from({ length: C }, (_, c) => from + (to - from) * c / (C - 1)); this.rows = this.phi.map(p => (lens ? lens(p) : len) / (R - 1)); }
  // pins: where each column hangs from and which way is out from him there (s: which side of his legs it lies on, in the saddle); legs: capsules
  // [a, b, ra, rb, hard]: hard, a machine's: it lies on it whichever way is nearest (2, a seat: an apron's cloth too)
  hang(pins) { const { x, o, C } = this; for (let c = 0; c < C; c++) for (let r = 0; r < R; r++) { const i = (r * C + c) * 3, P = pins[c], s = r * this.rows[c]; const n = P.s || P.n, k = P.s ? .34 : this.lap ? lerp(.16, .985, cl(Math.cos(this.phi[c]) * 2 + .3, 0, 1)) : .16; x[i] = o[i] = P.p[0] + n[0] * s * k; x[i + 1] = o[i + 1] = P.p[1] - s * Math.sqrt(1 - k * k); x[i + 2] = o[i + 2] = P.p[2] + n[2] * s * k; } }
  // all of it carried along with what he stands in
  carry(dx, dy) { for (const q of [this.x, this.o]) for (let i = 0; i < q.length; i += 3) { q[i] += dx; q[i + 1] += dy; } if (this.last) for (const P of this.last) { P.p[0] += dx; P.p[1] += dy; } }
  step(now, pins, legs, wind, ride = 0, windZ = 0) {
    this.ride = ride; this.wz = windZ; this.now = now;
    const { x, o, C } = this; let dt = this.t == null ? 0 : now - this.t; const jump = this.t == null || dt > .4 || dt < 0 || Math.hypot(x[0] - pins[0].p[0], x[1] - pins[0].p[1], x[2] - pins[0].p[2]) > 60; this.t = now;
    // a snap turn (he faces the other way from one picture to the next) takes the cloth round with him; only a real turn swings it
    if (!jump) { let S = 0, K = 0; const L = this.last, cx = (Q, k) => Q.reduce((t, P) => t + P.p[k], 0) / C; for (let c = 0; c < C; c++) { const a = L[c].n, b = pins[c].n; S += a[2] * b[0] - a[0] * b[2]; K += a[0] * b[0] + a[2] * b[2]; } const th = Math.atan2(S, K);
      if (Math.abs(th) > .3) { const s = Math.sin(th), k = Math.cos(th), ax = cx(L, 0), az = cx(L, 2), bx = cx(pins, 0), bz = cx(pins, 2); for (const q of [x, o]) for (let i = 0; i < q.length; i += 3) { const u = q[i] - ax, w = q[i + 2] - az; q[i] = bx + u * k + w * s; q[i + 2] = bz + w * k - u * s; } this.last = pins; } }
    if (jump) { this.hang(pins); for (let i = 0; i < (ride ? 90 : 40); i++) this.sub(1 / 120, pins, pins, 1, legs, ride ? wind : 0, ride ? .95 : .9); }
    else if (dt > 0) { dt = Math.min(dt, 1 / 15); const n = Math.max(1, Math.round(dt * 120)); for (let i = 1; i <= n; i++) this.sub(dt / n, this.last, pins, i / n, legs, wind, this.damp); }
    this.last = pins.map(P => ({ p: P.p.slice(), n: P.n.slice(), s: P.s }));
    // the sheet, its rows smoothed a touch across
    const ring = this.ring, fo = this.folds; for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const i = (r * C + c) * 3, a = (ring || c && c < C - 1) && r ? .25 : 0, l = ring && !c ? i + (C - 2) * 3 : i - 3, q = ring && c === C - 1 ? i - (C - 2) * 3 : i + 3, p = [0, 1, 2].map(k => x[i + k] * (1 - 2 * a) + (a ? (x[l + k] + x[q + k]) * a : 0)); if (fo && r) { const n = pins[c].n, d = fo[0] * (r / (R - 1)) ** 1.1 * (.5 + .5 * Math.cos(this.phi[c] * fo[1] + (fo[2] || 0))) * Math.min(1, this.rows[c] / 3); p[0] += n[0] * d; p[2] += n[2] * d; } this.g.set(r, c, p); }
    this.g.done();
  }
  sub(h, A, B, u, legs, wind, damp) {
    const { x, o, C } = this, G = -900 * h * h, W = (wind || 0) * h * h * 2.2, fl = this.ride * Math.min(1, Math.hypot(wind || 0, this.wz) / 500), Wz = this.wz * h * h * 2.2, tm = this.now || 0, g3 = this.g3 || null, rp3 = g3 ? 110 * h * h : 0, up = (this.up || 0) * h * h * 2.2, wv = 1 + 1.3 * (this.free || 0);   // (up: the air that gets under it, in a scene; free: how much more it is let fly there: life.js)
      // (g3: which way is down, and the wind with it, for one held any way in the air: hold.js)
    for (let c = 0; c < C; c++) for (let k = 0; k < 3; k++) x[c * 3 + k] = lerp(A[c].p[k], B[c].p[k], u);
    for (let i = C * 3; i < C * R * 3; i += 3) { const j = i / 3, rw = Math.floor(j / C), rp = fl ? fl * 900 * h * h * (.35 + .65 * rw / R) : 0, ph = rw * .85 + (j % C) * .32; for (let k = 0; k < 3; k++) { const v = (x[i + k] - o[i + k]) * damp, p = x[i + k]; o[i + k] = p; x[i + k] = p + cl(v, -14, 14) + (g3 ? g3[k] * h * h + rp3 * Math.sin(tm * (17 + 4 * k) - ph) : k === 1 ? G + up * (.35 + .65 * rw / R) + rp * wv * Math.sin(tm * 19 - ph) : k === 0 ? W : Wz + rp * .6 * wv * Math.sin(tm * 13 - ph)); } }
    for (let it = 0; it < 4; it++) {
      for (let r = 1; r < R; r++) for (let c = 0; c < C; c++) { const i = (r * C + c) * 3, a = i - C * 3; this.pull(a, i, this.rows[c], r === 1, 1, 1); }
      for (let r = 1; r < R; r++) { const t = r / (R - 1); for (let c = 0; c < C - 1; c++) { const i = (r * C + c) * 3, w0 = Math.hypot(B[c].p[0] - B[c + 1].p[0], B[c].p[2] - B[c + 1].p[2]); this.pull(i, i + 3, w0 * (1 + this.flare * t), false, .8, .30); } }
      // stiffness down it: a point keeps off the one two above
      for (let r = 2; r < R; r++) for (let c = 0; c < C; c++) { const i = (r * C + c) * 3; this.pull(i - 2 * C * 3, i, this.rows[c] * 2, r === 2, 0, .16); }
      // (a skirt: its two edges are one seam)
      if (this.closed) for (let r = 1; r < R; r++) { const a = r * C * 3, b = a + (C - 1) * 3; for (let k = 0; k < 3; k++) x[a + k] = x[b + k] = (x[a + k] + x[b + k]) / 2; }
      for (let i = C * 3; i < C * R * 3; i += 3) { for (const [a, b, ra, rb, hard] of legs) { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = dx * dx + dy * dy + dz * dz || 1, t = cl(((x[i] - a[0]) * dx + (x[i + 1] - a[1]) * dy + (x[i + 2] - a[2]) * dz) / L, 0, 1), ex = x[i] - a[0] - dx * t, ey = x[i + 1] - a[1] - dy * t, ez = x[i + 2] - a[2] - dz * t, d = Math.hypot(ex, ey, ez), q = lerp(ra, rb, t); if (this.over && hard !== 2 || !hard && B[(i / 3) % C].s) { const n = B[(i / 3) % C].s || B[(i / 3) % C].n, f = ex * n[0] + ez * n[2], lx = ex - n[0] * f, lz = ez - n[2] * f, l2 = q * q - lx * lx - lz * lz - ey * ey; if (l2 > 0) { const g = Math.sqrt(l2) - f; if (g > 0) { x[i] += n[0] * g; x[i + 2] += n[2] * g; o[i] += (x[i] - o[i]) * .3; o[i + 2] += (x[i + 2] - o[i + 2]) * .3; } } continue; } if (d < q && d > 1e-4) { const k = q / d; x[i] = a[0] + dx * t + ex * k; x[i + 1] = a[1] + dy * t + ey * k; x[i + 2] = a[2] + dz * t + ez * k; o[i] += (x[i] - o[i]) * .06; } }
        if (x[i + 1] < 1.6) { x[i + 1] = 1.6; o[i] += (x[i] - o[i]) * .5; o[i + 2] += (x[i + 2] - o[i + 2]) * .5; } }
      if (this.ring) for (let r = 1; r < R; r++) { const a = r * C * 3, b = a + (C - 1) * 3; for (let k = 0; k < 3; k++) x[a + k] = x[b + k] = (x[a + k] + x[b + k]) / 2; }
    }
  }
  // two points brought to a length: over it by kO of the way, under it by kU
  pull(i, j, L, pin, kO, kU) { const { x } = this, dx = x[j] - x[i], dy = x[j + 1] - x[i + 1], dz = x[j + 2] - x[i + 2], d = Math.hypot(dx, dy, dz) || 1, e = (d - L) / d * (d > L ? kO : kU); if (!e) return; if (pin) { x[j] -= dx * e; x[j + 1] -= dy * e; x[j + 2] -= dz * e; } else { const h = e / 2; x[i] += dx * h; x[i + 1] += dy * h; x[i + 2] += dz * h; x[j] -= dx * h; x[j + 1] -= dy * h; x[j + 2] -= dz * h; } }
}
