// The head of Steeliea Razorgrove: her own, not one of the generator's (head_data.js). A line down the middle of her face, as she is seen
// from the side, and how wide she is at each height; then what stands on it: her nose, lips, brow and cheekbones, the hollows for her eyes. In the
// head's own places: x forward, y up, z out to her right. Her eyes are at y .6, her mouth at -5, her chin at -8.
import { Grid, lerp, ease, cl } from './shape.js';
const PI = Math.PI, ga = (v, c, s) => Math.exp(-(((v - c) / s) ** 2));
// a smooth line through rows [at, value], at falling or rising
export const spline = T => { const n = T.length, X = T.map(q => q[0]), Y = T.map(q => q[1]), m = X.map((_, i) => i === 0 ? (Y[1] - Y[0]) / (X[1] - X[0]) : i === n - 1 ? (Y[n - 1] - Y[n - 2]) / (X[n - 1] - X[n - 2]) : (() => { const a = (Y[i] - Y[i - 1]) / (X[i] - X[i - 1]), b = (Y[i + 1] - Y[i]) / (X[i + 1] - X[i]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); })()); return v => { v = cl(v, X[0], X[n - 1]); let i = 0; while (i < n - 2 && X[i + 1] < v) i++; const h = X[i + 1] - X[i], t = (v - X[i]) / h, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * Y[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * Y[i + 1] + (t3 - t2) * h * m[i + 1]; }; };
// the middle of her face from the side, before nose and lips
const MID = spline([[-8.7, 6.4], [-8.1, 7.16], [-7.6, 7.80], [-7.0, 8.12], [-6.5, 8.06], [-6.12, 7.96], [-5.6, 8.08], [-5, 8.22], [-4.3, 8.28], [-3.3, 8.24], [-2, 8.10], [-.6, 8.02], [.6, 8.08], [1.4, 8.22], [2.4, 8.50], [3.6, 8.74], [4.9, 8.80], [6.1, 8.58], [7.4, 7.96], [8.6, 7.0], [9.6, 5.7]]);
// how far her nose stands off it, and how wide its ridge is
const NOSE = spline([[-3.35, 0], [-3.05, .12], [-2.84, .62], [-2.62, 1.26], [-2.34, 1.64], [-2.04, 1.70], [-1.70, 1.48], [-1.2, 1.10], [-.4, .74], [.5, .42], [1.3, .17], [2.1, .03], [2.6, 0]]), RIDGE = spline([[-3.4, .80], [-2.8, .80], [-2.2, .82], [-1.7, .70], [-1, .58], [0, .56], [1, .68], [2.4, 1.1]]);
// half her width at each height, and how square the front of her is there
const WIDE = spline([[-8.7, 1.7], [-7.9, 2.25], [-7.1, 2.95], [-6.2, 3.72], [-5, 4.58], [-3.4, 5.30], [-1.6, 5.76], [-.4, 5.92], [1.4, 5.86], [3.2, 5.72], [5, 5.5], [7, 5.0], [8.6, 4.3], [9.6, 3.6]]), SQ = spline([[-9, 1.95], [-6, 2.0], [-3, 2.10], [0, 2.26], [3, 2.34], [7, 2.28]]);
// the line of her jaw: how low her face goes, by how far round (0 the middle of her chin)
const JAW = spline([[0, -8.02], [10, -7.96], [24, -7.52], [40, -6.66], [56, -5.80], [72, -5.02], [90, -4.24], [104, -3.56], [122, -2.8]]);
const XC = -.5, BACK = 7.2;
// a place on her: how far round (degrees, over 0 to her right), how high
function at(th, y) { const t = th * PI / 180, s = Math.abs(Math.sin(t)), c = Math.cos(t), A = c > 0 ? MID(y) - XC : BACK, B = WIDE(y), p = c > 0 ? SQ(y) : 2.1, r = 1 / ((Math.abs(c) / A) ** p + (s / B) ** p) ** (1 / p), z = r * s, sg = th < 0 ? -1 : 1; let x = XC + r * c, zz = z; const out = [c, s];
  if (c > 0) { let f = NOSE(y) * Math.exp(-((z / RIDGE(y)) ** 2.3));
    f += .58 * ga(z, .98, .36) * ga(y, -2.40, .42) - .15 * ga(z, 1.50, .32) * ga(y, -2.45, .6);                       // its wings, and the crease beside each
    f += -.98 * ga(z, 2.75, 1.42) * ga(y, .72, 1.12) - .34 * ga(z, 1.45, .55) * ga(y, .75, .9) + .52 * ga(z, 3.08, 1.18) * ga(y, .52, .82);  // the hollow of the eye, deepest by her nose, and the eye in it
    f += .12 * ga(z, 3.2, 1.6) * ga(y, 2.35, .6);                                                                      // the bone of her brow
    const w = cl(1 - (z / 2.25) ** 2, 0, 1), bow = 1 - .20 * ga(z, 0, .26) - .10 * cl((z - 1.1) / 1.2, 0, 1);
    f += .86 * w ** .8 * bow * ga(y, -4.50 - .10 * (z / 1.4) ** 2 * (z < 2.4 ? 1 : 0), y > -4.5 ? .36 : .42) + .90 * w ** 1.1 * (1 - .10 * ga(z, 0, .3)) * ga(y, -5.52 + .12 * (z / 1.6) ** 2, y < -5.5 ? .44 : .42) - .50 * cl(1 - (z / 2.3) ** 2, 0, 1) ** .5 * ga(y, -5.0, .13) - .16 * ga(z, 2.08, .30) * ga(y, -5.02, .35);   // her lips, the line between them, their corners
    f -= .12 * ga(z, 0, .30) * ga(y, -3.75, .45); f += .14 * ga(z, .62, .28) * ga(y, -3.8, .45);                         // the groove over her lip
    f += .20 * ga(z, 0, 1.2) * ga(y, -7.02, .60);                                                                       // the ball of her chin
    x += f; }
  // her cheekbones, high and drawn back toward the ear; the hollow under each; the angle of her jaw
  const e = .56 * ga(Math.abs(th), 49, 18) * ga(y, -.95 + (Math.abs(th) - 47) * .018, .95) - .40 * ga(Math.abs(th), 50, 19) * ga(y, -3.7, 1.35) + .20 * ga(Math.abs(th), 84, 16) * ga(y, -4.0, 1.2); x += out[0] * e; zz += out[1] * e; return [x, y, zz * sg]; }
// the sheet of it: from under her hair down to her jaw, round the edge of that and in underneath to her neck
// (at: a place on her; JAW: how low her face goes, by how far round; XC: the middle of her head; edge: how round the edge of her jaw is, of hers)
export const silverFace = () => faceSheet(at, JAW, XC);
export function faceSheet(at, JAW, XC, { edge = 1 } = {}) { const R = 128, U = 9, C = 121, g = new Grid(R + U, C, {}), top = 9.4;
  for (let c = 0; c < C; c++) { const v = c / (C - 1) * 2 - 1, th = 120 * (.42 * v + .58 * v * v * v), lo = JAW(Math.abs(th)), soft = lerp(1.05, .62, ease(Math.abs(th) / 45)) * edge; let last = null;
    for (let r = 0; r < R; r++) { const q = r / (R - 1), y0 = top + (lo - top) * (q < .30 ? q / .30 * .36 : .36 + (q - .30) / .70 * .64), p = at(th, y0), k = cl((soft - (y0 - lo)) / soft, 0, 1), in0 = soft * .55 * (1 - Math.sqrt(1 - k * k * .96)); const l = Math.hypot(p[0] - XC, p[2]) || 1; g.set(r, c, last = [p[0] - (p[0] - XC) / l * in0, p[1], p[2] - p[2] / l * in0]); }
    for (let u = 1; u <= U; u++) { const t = u / U, k = 1 - .80 * t; g.set(R + u - 1, c, [XC + (last[0] - XC) * k, last[1] - .10 * Math.sin(PI * Math.min(1, t * 2.2)) + lerp(.2, 1.0, ease(Math.abs(th) / 60)) * -.3 * t + .55 * t * t, last[2] * k]); } }
  g.done(); let s = 0; for (let i = 0; i < g.P.length; i += 3) s += g.N[i] * (g.P[i] - XC) + g.N[i + 2] * g.P[i + 2]; if (s < 0) { for (let i = 0; i < g.N.length; i++) g.N[i] = -g.N[i]; }
  const I = Array.from(g.geo.index.array); if (s < 0) for (let i = 0; i < I.length; i += 3) [I[i], I[i + 1]] = [I[i + 1], I[i]]; return { P: g.P, N: g.N, I }; }
