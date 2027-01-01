// A face drawn as a picture, and the head under it: what a woman's face is made with, whoever she is. In the head's own units: y up from the
// middle of it, z out from its middle line (over 0 her right side). Each feature is a shape through points, laid on her skin; what is let
// through a little in the picture is lit from inside: her eyes.
import * as M from './model.js';
import { TAU, lerp, ease } from './shape.js';
export const g3 = (y, z, y0, z0, sy, sz) => Math.exp(-(((y - y0) / sy) ** 2) - ((Math.abs(z) - z0) / sz) ** 2);
// (where her eyes are drawn the head is one smooth curve from brow to cheek and from nose to temple, or an iris is bent by the lids under it)
const RIMS = new Map(); export const ball = (face, y, z) => { let R = RIMS.get(face); if (!R) { const f = M.surf(face); RIMS.set(face, R = [f(1.1, .95), f(1.1, 4.75), f(-.75, 2.8), f(2.75, 2.8)]); } const [a, b, c, d] = R, u = (z - .95) / 3.8, v = (y + .75) / 3.5; return lerp(a, b, u) + lerp(c, d, v) - (a + b + c + d) / 4 + .34 * (1 - (2 * u - 1) ** 2) + .16 * (1 - (2 * v - 1) ** 2); };
export class FacePaint {
  constructor(skin, k = 52) { this.k = k; const W = this.W = Math.round(M.FACEW * k), H = this.H = Math.round(M.FACEH * k);[this.cv, this.c] = M.mk(W, H);[, this.m] = M.mk(W, H); this.c.fillStyle = skin; this.c.fillRect(0, 0, W, H); this.s = 1; }
  X(z) { return (z * this.s / M.FACEW + .5) * this.W; }
  Y(y) { return (M.FACET - y) * this.k; }
  // both sides of her, one after the other
  sides(f) { for (const s of [1, -1]) { this.s = s; f(s); } this.s = 1; }
  curve(c, Q, go) { const X = z => this.X(z), Y = y => this.Y(y); if (go) c.moveTo(X(Q[0][0]), Y(Q[0][1])); for (let i = 0; i < Q.length - 1; i++) { const a = Q[Math.max(0, i - 1)], b = Q[i], d = Q[i + 1], e = Q[Math.min(Q.length - 1, i + 2)]; c.bezierCurveTo(X(b[0] + (d[0] - a[0]) / 6), Y(b[1] + (d[1] - a[1]) / 6), X(d[0] - (e[0] - b[0]) / 6), Y(d[1] - (e[1] - b[1]) / 6), X(d[0]), Y(d[1])); } }
  path(c, parts) { c.beginPath(); parts.forEach((Q, i) => { if (i) c.lineTo(this.X(Q[0][0]), this.Y(Q[0][1])); this.curve(c, Q, !i); }); c.closePath(); }
  shape(col, al, ...parts) { const { c } = this; c.save(); c.globalAlpha = al; c.fillStyle = col; this.path(c, parts); c.fill(); c.restore(); }
  line(Q, w, col, al = 1) { const { c } = this; c.save(); c.globalAlpha = al; c.strokeStyle = col; c.lineWidth = w * this.k; c.lineCap = c.lineJoin = 'round'; c.beginPath(); this.curve(c, Q, 1); c.stroke(); c.restore(); }
  soft(z, y, rz, ry, col, al, turn = 0) { const { c, k } = this; c.save(); c.translate(this.X(z), this.Y(y)); c.rotate(-turn * this.s); c.scale(rz * k, ry * k); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, col + 'ff'); g.addColorStop(.45, col + 'a0'); g.addColorStop(1, col + '00'); c.globalAlpha = al; c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }
  // an eye between two lids: up and lo; the iris at z, y, r across; E: its heart, its middle, its rim, the pupil, the white, the white under the lid
  eye(up, lo, z, y, r, E, lid) { (this.eyes || (this.eyes = [])).push({ s: this.s, up, lo, z, y, r, E, lid }); const { c, m, k } = this; m.fillStyle = '#fff'; this.path(m, [up, lo]); m.fill(); c.save(); this.path(c, [up, lo]); c.clip(); const g = c.createLinearGradient(0, this.Y(lid + .3), 0, this.Y(lid - .9)); g.addColorStop(0, E[5]); g.addColorStop(.5, E[4]); g.addColorStop(1, E[4]); c.fillStyle = g; c.fillRect(0, 0, this.W, this.H);
    const x = this.X(z), v = this.Y(y), R = r * k, h = c.createRadialGradient(x, v + R * .25, R * .1, x, v, R); h.addColorStop(0, E[0]); h.addColorStop(.42, E[1]); h.addColorStop(.78, E[1]); h.addColorStop(.88, E[2]); h.addColorStop(1, E[2]); const dot = (px, py, q, col) => { c.fillStyle = col; c.beginPath(); c.arc(px, py, q, 0, TAU); c.fill(); }; dot(x, v, R, h); dot(x, v, R * .34, E[3]); c.fillStyle = E[3]; c.globalAlpha = .40; c.fillRect(0, this.Y(lid + .5), this.W, this.Y(lid - .10) - this.Y(lid + .5)); c.globalAlpha = 1; dot(this.X(z) - .20 * k, this.Y(y + .17), R * .17, '#ffffff'); c.restore(); }
  // the lashes: over the lid's edge, and over the eye's own light
  lash(col, ...parts) { this.shape(col, 1, ...parts); const { m } = this; m.fillStyle = '#000'; this.path(m, parts); m.fill(); }
  done() { const { W, H } = this, I = this.c.getImageData(0, 0, W, H), J = this.m.getImageData(0, 0, W, H).data; for (let i = 0; i < I.data.length; i += 4) I.data[i + 3] = 255 - Math.round(J[i] * .4); this.c.putImageData(I, 0, 0); const t = M.tex(this.cv); t.userData = { eyes: this.eyes }; return t; }   // (where her eyes are: face.js slides their lids and turns them)
}
void ease;
