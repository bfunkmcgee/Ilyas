// The head of Tuiolet Hallowell: her own, not one of the generator's (head_data.js), and as unlike Steeliea's (silverface.js) as two elves' can be.
// Round (his word, 29 December 2026; it was a heart before): full cheeks as broad as her brow, a soft jaw with no corner in it, a short round chin. From
// the side a round high forehead, a short nose with a scoop in it and its tip lifted, a mouth that stands forward, the chin after it. In the head's own
// places: x forward, y up, z out to her right. Her eyes are at y .6, her mouth at -5, her chin at -7.6.
import { spline, faceSheet } from './silverface.js';
import { cl } from './shape.js';
const PI = Math.PI, ga = (v, c, s) => Math.exp(-(((v - c) / s) ** 2));
// the middle of her face from the side, before nose and lips
const MID = spline([[-8.6, 5.6], [-8.0, 6.62], [-7.6, 7.32], [-7.1, 7.86], [-6.6, 7.96], [-6.2, 7.78], [-5.7, 7.84], [-5, 8.06], [-4.3, 8.10], [-3.3, 7.98], [-2, 7.84], [-.6, 7.72], [.6, 7.70], [1.4, 7.88], [2.4, 8.24], [3.6, 8.52], [4.9, 8.62], [6.1, 8.48], [7.4, 7.94], [8.6, 7.2], [9.6, 5.8]]);
// how far her nose stands off it, and how wide its ridge is: short, dipped under the brow, the tip up
const NOSE = spline([[-3.10, 0], [-2.84, .10], [-2.64, .58], [-2.44, 1.18], [-2.12, 1.58], [-1.80, 1.66], [-1.46, 1.44], [-1.0, 1.10], [-.4, .82], [.4, .60], [1.1, .40], [1.9, .12], [2.6, 0]]), RIDGE = spline([[-3.2, .84], [-2.6, .92], [-2.0, .94], [-1.5, .76], [-.9, .58], [0, .52], [1, .62], [2.4, 1.1]]);
// half her width at each height, and how square the front of her is there
const WIDE = spline([[-8.6, 2.2], [-7.9, 3.08], [-7.1, 3.94], [-6.2, 4.70], [-5, 5.34], [-3.4, 5.82], [-1.8, 6.04], [-.5, 6.06], [1.2, 5.96], [3.2, 5.80], [5, 5.6], [7, 5.1], [8.6, 4.4], [9.6, 3.7]]), SQ = spline([[-9, 1.80], [-6, 1.86], [-3, 2.02], [0, 2.22], [3, 2.36], [7, 2.30]]);
// the line of her jaw: how low her face goes, by how far round (0 the middle of her chin)
const JAW = spline([[0, -7.62], [12, -7.50], [26, -7.05], [42, -6.32], [58, -5.60], [74, -4.68], [90, -3.80], [104, -3.20], [122, -2.5]]);
const XC = -.5, BACK = 7.2;
function at(th, y) { const t = th * PI / 180, s = Math.abs(Math.sin(t)), c = Math.cos(t), A = c > 0 ? MID(y) - XC : BACK, B = WIDE(y), p = c > 0 ? SQ(y) : 2.1, r = 1 / ((Math.abs(c) / A) ** p + (s / B) ** p) ** (1 / p), z = r * s, sg = th < 0 ? -1 : 1; let x = XC + r * c, zz = z; const out = [c, s];
  if (c > 0) { let f = NOSE(y) * Math.exp(-((z / RIDGE(y)) ** 2.2));
    f += .52 * ga(z, 1.00, .36) * ga(y, -2.22, .40) - .13 * ga(z, 1.52, .32) * ga(y, -2.30, .55);                       // its wings, and the crease beside each
    f += -.92 * ga(z, 2.85, 1.50) * ga(y, .78, 1.14) - .10 * ga(z, 1.40, .60) * ga(y, .55, .9) + .58 * ga(z, 3.18, 1.24) * ga(y, .58, .84);  // the hollow of the eye, deepest by her nose, and the eye in it
    f += .15 * ga(z, 3.7, 1.4) * ga(y, 2.75, .7);                                                                      // the bone of her brow, highest to the outside
    const w = cl(1 - (z / 2.35) ** 2, 0, 1), bow = 1 - .26 * ga(z, 0, .24) - .12 * cl((z - 1.1) / 1.2, 0, 1);
    f += .70 * w ** .8 * bow * ga(y, -4.56 - .10 * (z / 1.4) ** 2 * (z < 2.4 ? 1 : 0), y > -4.56 ? .34 : .40) + .98 * w ** 1.2 * ga(y, -5.52 + .14 * (z / 1.6) ** 2, y < -5.5 ? .42 : .42) - .48 * cl(1 - (z / 2.4) ** 2, 0, 1) ** .5 * ga(y, -5.0, .13) - .20 * ga(z, 2.16, .30) * ga(y, -4.98, .38);   // her lips, the line between them, their corners
    f -= .11 * ga(z, 0, .28) * ga(y, -3.65, .42); f += .12 * ga(z, .58, .26) * ga(y, -3.7, .42);                        // the groove over her lip
    f += .20 * ga(z, 0, 1.15) * ga(y, -6.98, .55) - .10 * ga(z, 0, 1.6) * ga(y, -6.30, .30);                             // the ball of her chin, small, and the dip over it
    x += f; }
  // her cheekbones, broad and soft, and the full of her cheeks under them
  const e = .22 * ga(Math.abs(th), 46, 17) * ga(y, -.75 + (Math.abs(th) - 46) * .022, .90) + .14 * ga(Math.abs(th), 42, 20) * ga(y, -3.3, 1.5); x += out[0] * e; zz += out[1] * e; return [x, y, zz * sg]; }
export const violetFace = () => faceSheet(at, JAW, XC, { edge: 1.05 });
