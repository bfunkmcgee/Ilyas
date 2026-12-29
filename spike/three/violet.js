// Tuiolet Hallowell, Mr. Hallowell's granddaughter, from his picture of her (29 December 2026): a boned violet dress edged in dark lace, puffed at the shoulders, its sleeves
// opening like bells; a tall lace choker with a blue stone; platinum hair parted on her left and let fall over her right shoulder; black heels.
import * as M from './model.js';
import { Solid, TAU, cl, lerp, ease, madd, nrm } from './shape.js';
import { H, skull } from './wardrobe.js';
import { ids } from './ink.js';
const D = Math.PI / 180, HEEL = 7.2;
const VC = { skin: '#724637', cloth: '#33233f', clothLt: '#3e2c4d', clothDk: '#23182f', seam: '#150d1e', lace: '#170e15', laceLt: '#3d2a37', accent: '#7d5aa6', lining: '#180f22', shoe: '#0c0a10', hair: '#b0aa9d', hair2: '#a49f93', hair3: '#c0bbae', scalp: '#a39e92' }, C = VC;

// ---------- her head ----------
// the elves' women's plain face made hers: her eyes and brows set a little lower and her chin a little higher, so the lower half of her face is short;
// a narrower jaw to a soft point, higher cheekbones, a finer nose, a fuller mouth
const g3 = (y, z, y0, z0, sy, sz) => Math.exp(-(((y - y0) / sy) ** 2) - ((Math.abs(z) - z0) / sz) ** 2), down = y => -.5 * ease((y + 3.2) / 2.6) * (1 - ease((y - 4.2) / 4));
// (where her eyes are drawn the head is one smooth curve from its brow to its cheek and from its nose to its temple, or an iris is bent by the lids under it)
let RIM = null; const ball = (y, z) => { if (!RIM) { const f = M.surf('amri'); RIM = [f(1.1, .95), f(1.1, 4.75), f(-.75, 2.8), f(2.75, 2.8)]; } const [a, b, c, d] = RIM, u = (z - .95) / 3.8, v = (y + .75) / 3.5; return lerp(a, b, u) + lerp(c, d, v) - (a + b + c + d) / 4 + .62 * (1 - (2 * u - 1) ** 2) * .55 + .16 * (1 - (2 * v - 1) ** 2); };
const sculpt = (x, y, z) => { if (x < -1) return [x, y, z]; const f = ease((x + 1) / 5), nose = g3(y, z, -1.9, 0, 1.1, .95), a = Math.abs(z), e = x > 2 ? 1 - ease((Math.hypot((a - 2.85) / 2.0, (y - 1.05) / 1.35) - .72) / .42) : 0; if (e > 0) x = lerp(x, ball(y, a), e);
  const chin = ease((-5.6 - y) / 2.6);
  return [x + f * (.24 * g3(y, z, -4.45, .3, .40, .8) + .40 * g3(y, z, -5.55, 0, .46, 1.1) + .30 * g3(y, z, -1.2, 3.9, 1.5, 1.4) - .26 * nose + .45 * g3(y, z, -7.6, 0, .9, 1.3)), y + f * (down(y) + .62 * chin - .62 * chin * Math.exp(-((z / 1.25) ** 2)) + .16 * nose), z * (1 + f * (.03 * g3(y, z, -1.0, 4.5, 2.0, 2.5) - .10 * ease((-4.4 - y) / 2.2) - .14 * chin - .16 * nose))]; };
const head = () => M.head({ face: 'amri', drawn: true, skin: C.skin, scalp: C.scalp, ear: [.42, .06], bands: false, soft: .95, sculpt,
  more: S => { // a fine chain from her left ear, a bead of the choker's blue at its end
    S.path([[-.9, -3.3, -6.55], [-.8, -8.2, -6.9]], .13, .13, '#cfd3de', ids.gem, 0, 5); S.egg([-.8, -8.8, -6.9], [.34, 0, 0], [0, .7, 0], [0, 0, .34], '#4f7dff', ids.gem, 1, 6, 8); } });
// her face, drawn once: in the head's own units, y up from the middle of it and z out from its middle line (over 0 her right side)
const EYES = { r: ['#eaf6ff', '#8fc0e2', '#34608f', '#0f1c33', '#9fb4c9', '#4f6680'], l: ['#ffe9c8', '#e39a5e', '#8c4526', '#260e08', '#c2a692', '#74584a'] };   // (each: the iris by its heart, its middle and its rim; the pupil; the white, and the white under the lid)
function faceTex() { const k = 52, W = Math.round(M.FACEW * k), Hh = Math.round(M.FACEH * k), [cv, c] = M.mk(W, Hh), [mv, m] = M.mk(W, Hh), Y = y => (M.FACET - y) * k; c.fillStyle = C.skin; c.fillRect(0, 0, W, Hh);
  const X0 = z => (z / M.FACEW + .5) * W, curve = (c2, Q, X, go) => { if (go) c2.moveTo(X(Q[0][0]), Y(Q[0][1])); for (let i = 0; i < Q.length - 1; i++) { const a = Q[Math.max(0, i - 1)], b = Q[i], d = Q[i + 1], e = Q[Math.min(Q.length - 1, i + 2)]; c2.bezierCurveTo(X(b[0] + (d[0] - a[0]) / 6), Y(b[1] + (d[1] - a[1]) / 6), X(d[0] - (e[0] - b[0]) / 6), Y(d[1] - (e[1] - b[1]) / 6), X(d[0]), Y(d[1])); } };
  const shape = (c2, X, col, al, ...parts) => { c2.save(); c2.globalAlpha = al; c2.fillStyle = col; c2.beginPath(); parts.forEach((Q, i) => { if (i) c2.lineTo(X(Q[0][0]), Y(Q[0][1])); curve(c2, Q, X, !i); }); c2.closePath(); c2.fill(); c2.restore(); }, line = (X, Q, w, col, al = 1) => { c.save(); c.globalAlpha = al; c.strokeStyle = col; c.lineWidth = w * k; c.lineCap = c.lineJoin = 'round'; c.beginPath(); curve(c, Q, X, 1); c.stroke(); c.restore(); };
  const soft = (X, z, y, rz, ry, col, al, turn = 0) => { c.save(); c.translate(X(z), Y(y)); c.rotate(X(1) > X(0) ? -turn : turn); c.scale(rz * k, ry * k); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, col + 'ff'); g.addColorStop(.45, col + 'a0'); g.addColorStop(1, col + '00'); c.globalAlpha = al; c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); };
  // what the light does not say by itself: under the brow and beside the nose, the hollow of the cheek, warmth on it
  for (const s of [1, -1]) { const X = z => X0(z * s); soft(X, 4.1, -1.5, 1.9, 1.2, '#9a4a38', .30, .3); soft(X, 4.5, -4.0, 1.5, 2.2, '#4a261c', .30, -.5); soft(X, 1.15, 1.0, .75, 1.3, '#47201a', .50); soft(X, .95, -.9, .45, 1.6, '#4a261c', .30);
    // the lid and its shadow, warm and dark to its outer corner
    soft(X, 3.0, 1.35, 2.0, .95, '#4a1a1a', .75, .22); soft(X, 4.35, 1.35, 1.2, .75, '#3a1013', .70, .5); soft(X, 3.0, -.35, 1.6, .5, '#4a231c', .40); soft(X, 3.7, 2.05, 1.1, .30, '#b87a5c', .35, .25); }
  // her nose: the ball of it catching the light, its wings, the nostrils and the shade under it
  soft(X0, 0, .2, .30, 2.0, '#a86a50', .35); soft(X0, -.16, -1.80, .42, .36, '#d0906d', .62); soft(X0, 0, -3.15, 1.1, .50, '#3e1f17', .50);
  for (const s of [1, -1]) { const X = z => X0(z * s); shape(c, X, '#1f0c0a', .88, [[.28, -2.68], [.46, -2.54], [.74, -2.58], [.88, -2.78]], [[.88, -2.78], [.62, -2.75], [.42, -2.80], [.28, -2.68]]); line(X, [[1.02, -2.02], [1.16, -2.34], [1.10, -2.66], [.92, -2.84]], .07, '#3a1a14', .34); soft(X, .28, -3.75, .16, .55, '#4a261c', .40); }
  // her eyes: long, tipped up at the outer corner, the upper lid heavy; lit from inside like every elf's, but with an iris that looks at you
  for (const s of [1, -1]) { const X = z => X0(z * s), E = s > 0 ? EYES.r : EYES.l, up = [[1.20, .26], [1.62, .68], [2.45, .98], [3.40, 1.02], [4.38, .94]], lo = [[4.38, .94], [3.75, .28], [2.85, .02], [1.95, .06], [1.20, .26]], iz = 2.72 - .05 * s, iy = .60, R = .68;
    for (const [q, col] of [[c, null], [m, '#fff']]) { q.save(); q.beginPath(); curve(q, up, X, 1); curve(q, lo, X); q.closePath(); if (col) { q.fillStyle = col; q.fill(); } else { q.clip(); const g = q.createLinearGradient(0, Y(1.2), 0, Y(-.05)); g.addColorStop(0, E[5]); g.addColorStop(.45, E[4]); g.addColorStop(1, E[4]); q.fillStyle = g; q.fillRect(0, 0, W, Hh);
      const x = X(iz), y = Y(iy), r = R * k, h = q.createRadialGradient(x, y + r * .25, r * .1, x, y, r); h.addColorStop(0, E[0]); h.addColorStop(.42, E[1]); h.addColorStop(.80, E[1]); h.addColorStop(.88, E[2]); h.addColorStop(1, E[2]); q.fillStyle = h; q.beginPath(); q.arc(x, y, r, 0, TAU); q.fill(); q.fillStyle = E[3]; q.beginPath(); q.arc(x, y, r * .34, 0, TAU); q.fill(); q.fillStyle = E[3]; q.globalAlpha = .38; q.fillRect(0, Y(1.3), W, Y(.80) - Y(1.3)); q.globalAlpha = 1; q.fillStyle = '#ffffff'; q.beginPath(); q.arc(X0(iz * s - .22), Y(iy + .16), r * .17, 0, TAU); q.fill(); } q.restore(); }
    // the lashes along the upper lid, thickening to a point past the corner; a finer line under the outer half; the fold of the lid
    const top = [[5.20, 1.66], [4.35, 1.34], [3.40, 1.36], [2.40, 1.22], [1.55, .82], [1.08, .24]]; shape(c, X, '#0d0506', 1, [[1.08, .24], ...up.slice(1, 4), [4.42, .92], [5.20, 1.66]], top); shape(m, X, '#000', 1, [[1.08, .24], ...up.slice(1, 4), [4.42, .92], [5.20, 1.66]], top);
    line(X, [[4.40, .92], [3.75, .26], [2.95, .0]], .085, '#1a0a0a', .85); line(X, [[2.95, .0], [2.0, .03], [1.22, .24]], .05, '#2a1210', .6); line(X, [[1.60, 1.20], [2.40, 1.62], [3.45, 1.74], [4.50, 1.58]], .08, '#2a0e0e', .65);
    // the brow: low by the nose, a clean rise to its peak over the outer edge of the iris, and a fine tail
    shape(c, X, '#170a0b', .92, [[1.10, 1.90], [1.95, 2.40], [2.90, 2.84], [3.72, 3.02], [4.55, 2.76], [5.30, 2.18]], [[5.30, 2.18], [4.50, 2.62], [3.68, 2.79], [2.88, 2.55], [2.00, 2.08], [1.34, 1.70], [1.10, 1.90]]); soft(X, 1.25, 1.86, .34, .22, C.skin, .55); }
  // her mouth: a full lower lip, the bow above it, one corner lifted
  const sm = z => .22 * ease((-z - .3) / 1.6), L = Q => Q.map(([z, y]) => [z, y + sm(z)]), mid = L([[1.95, -4.98], [1.10, -5.07], [.42, -4.98], [0, -5.06], [-.42, -4.98], [-1.10, -5.07], [-1.95, -4.98]]), bow = L([[-1.95, -4.98], [-1.15, -4.56], [-.40, -4.30], [0, -4.44], [.40, -4.30], [1.15, -4.56], [1.95, -4.98]]), low = L([[-1.95, -4.98], [-1.25, -5.56], [-.55, -5.90], [0, -5.94], [.55, -5.90], [1.25, -5.56], [1.95, -4.98]]);
  soft(X0, 0, -6.35, 1.3, .42, '#3e1f17', .60); shape(c, X0, '#7a3536', 1, mid, bow); shape(c, X0, '#a4524f', 1, mid, low); soft(X0, -.25, -5.48, .85, .24, '#e0a093', .75); soft(X0, 0, -4.30, .7, .10, '#b87a5c', .5); line(X0, mid, .10, '#260b0d', .95); for (const z of [2.02, -2.02]) soft(X0, z * .985, -4.97 + sm(z), .20, .14, '#2a100e', .45);
  const I = c.getImageData(0, 0, W, Hh), J = m.getImageData(0, 0, W, Hh).data; for (let i = 0; i < I.data.length; i += 4) I.data[i + 3] = 255 - Math.round(J[i] * .4); c.putImageData(I, 0, 0); void mv; return M.tex(cv); }

// ---------- her hair ----------
// what lies close to her skull under the long locks, combed away from the parting to either side
const PART = -20;
function hair() { const S = new Solid(), cols = [C.hair, C.hair2, C.hair3]; let n = 0; const put = (Q, w, th) => { const rings = Q.map(([p, o], i) => { const a = Q[Math.max(0, i - 1)][0], b = Q[Math.min(Q.length - 1, i + 1)][0], d = nrm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), s = nrm([d[1] * o[2] - d[2] * o[1], d[2] * o[0] - d[0] * o[2], d[0] * o[1] - d[1] * o[0]]), t = i / (Q.length - 1), k = Math.sin(Math.PI * cl(.14 + t * .8, 0, 1)) ** .5; return Array.from({ length: 8 }, (_, j) => { const q = j / 8 * TAU; return madd(p, s, Math.cos(q) * w * k, o, Math.sin(q) * th * k); }); }); S.loft(rings, cols[n % 3], H + (n * 7) % 30); n++; };
  for (let j = 0; j < 13; j++) for (const s of [1, -1]) { const th = 45 + j * 12.5; const Q = []; for (let i = 0; i <= 8; i++) { const t = i / 8, back = th > 150 ? 0 : ease(t) * (s > 0 ? 8 : 26); const [p, o] = skull((th + back) * D, lerp(PART, s > 0 ? 88 : -84, t) * D); Q.push([madd(p, o, (j % 2 ? .35 : .75) + .45 * Math.sin(Math.PI * t)), o]); } put(Q, 2.3, .5); }
  return S.geo(); }
// the long locks: over her right brow and down past her cheek on to her breast; behind her left ear and down her back
function tresses() { const L = [], cols = [C.hair, C.hair2, C.hair3]; let n = 0; const on = (th, ps, up) => { const [p, o] = skull(th * D, ps * D); return madd(p, o, up); }, add = o => { L.push({ col: cols[n % 3], id: H + (n * 7 + 3) % 30, th: .55, ...o }); n++; };
  // from the parting forward and over to her right: t 0 the one nearest her face
  for (let k = 0; k < 8; k++) { const t = k / 7, th = lerp(47, 116, t), lay = k % 2 ? 0 : .55; add({ w: lerp(1.7, 2.1, t), h: [on(th + 4, PART + 1, .5 + lay), on(th - 1, -2, 1.3 + lay), on(th - 6, 24, 1.7 + lay), on(th - 9 + t * 8, 48, 1.6 + lay), [lerp(5.0, -2.2, t), lerp(2.4, 3.4, t), lerp(6.6, 7.4, t) + lay], [lerp(4.4, -2.4, t), -3.6, lerp(7.0, 7.7, t) + lay], [lerp(4.8, -1.4, t), -9, lerp(7.0, 8.4, t) + lay]],
      b: [[.94, lerp(.80, 1.34, t), lerp(3.2, 5.4, t) + lay], [.80, lerp(.64, 1.16, t), lerp(1.4, 4.6, t) + lay], [.66, lerp(.60, 1.08, t), lerp(1.0, 2.8, t) + lay], [.50, lerp(.64, 1.06, t), lerp(2.2, 2.6, t) + lay], [[.36, .27, .20, .30][k % 4], lerp(.72, 1.08, t), 2.2 + lay]], tip: .56, wave: .5 }); }
  // one that falls loose of the rest, before it; and a thin one by her left cheek, hanging free
  add({ w: .8, th: .35, h: [on(52, PART + 2, .9), on(47, 6, 2.3), on(40, 34, 2.7), [6.2, 1.6, 6.5], [5.8, -4.4, 6.6], [6.8, -9, 6.0]], b: [[.92, .58, 3.0], [.78, .44, 1.8], [.70, .40, 1.4]], tip: .4, wave: 1.0 });
  add({ w: .5, th: .3, h: [on(50, PART - 3, .7), on(48, -42, 1.7), [4.6, 3.0, -6.4], [4.0, -2.4, -6.8], [4.4, -6.4, -6.7], [5.6, -9.6, -6.2]], b: [], tip: .3, wave: .3 });
  // from the parting back over her left ear, and from the crown, down behind her
  for (let k = 0; k < 5; k++) { const t = k / 4, th = lerp(52, 112, t), lay = k % 2 ? .5 : 0; add({ w: 2.0, h: [on(th + 2, PART - 2, .5 + lay), on(th + 12, -42, 1.2 + lay), on(th + 34, -62, 1.3 + lay), [lerp(-4.2, -6.6, t), 4.2, lerp(-6.8, -5.4, t) - lay], [lerp(-7.2, -9.0, t), -3.0, lerp(-6.4, -5.0, t)]], b: [[.96, -lerp(2.36, 2.62, t), 4.2 + lay], [.82, -lerp(2.2, 2.6, t), 2.4 + lay], [.62, -lerp(2.1, 2.55, t), 2.0 + lay], [lerp(.28, .20, t), -lerp(2.05, 2.5, t), 2.8]], tip: .66, wave: .5 }); }
  for (let k = 0; k < 8; k++) { const t = k / 7, lay = k % 2 ? .55 : 0, ps = lerp(-46, 62, t), ph = Math.PI - lerp(-.60, .95, t); add({ w: 2.3, th: .65, h: [on(118, lerp(-20, 14, t), .8 + lay), on(150, ps * .6, 1.4 + lay), on(182, ps * .9, 1.3 + lay), [-9.3 + Math.abs(t - .45) * 2.6 - lay, 0, lerp(-5.4, 6.0, t)], [-9.6 + Math.abs(t - .45) * 2.4 - lay, -5, lerp(-5.6, 6.4, t)]], b: [[.98, ph, 4.2 + lay], [.82, ph, 2.4 + lay], [.62, ph, 2.4 + lay], [.40, ph, 2.8 + lay], [[.20, .12, .07, .15][k % 4], ph, 2.2 + lay]], tip: .68, wave: .5 }); }
  return L; }

// ---------- the choker: lace, standing tall at the back and coming to a point under the stone ----------
function choker() { const S = new Solid(), n = 40, R0 = 4.95, ring = (y, dr, sc) => Array.from({ length: n }, (_, k) => { const a = k / n * TAU, fr = Math.max(0, Math.cos(a)), pt = fr ** 7, sd = Math.abs(Math.sin(a)); return [Math.cos(a) * (R0 + dr) * .98 + .75 + (y - 2) * .16, y > 2 ? y - 1.5 * pt + .9 * sd + (sc ? .28 * Math.cos(k * TAU / 4) : 0) : y - 2.0 * pt + (sc ? .28 * Math.cos(k * TAU / 4) : 0), Math.sin(a) * (R0 + dr)]; });
  S.loft([ring(-.6, .55, 1), ring(.4, .42), ring(2.2, .22), ring(3.4, .28), ring(4.2, .42, 1)], C.cloth, ids.collar, 0, p => { const a = Math.atan2(p[2], p[0] - .75), pt = Math.max(0, Math.cos(a)) ** 7, sd = Math.abs(Math.sin(a)), y = p[1]; return y > 3.6 - 1.5 * pt + .9 * sd || y < .1 - 2.0 * pt ? C.lace : null; });
  // the stone, in a thin bright setting
  S.egg([6.15, .55, 0], [.42, 0, 0], [0, 1.75, 0], [0, 0, 1.05], '#b9bfd6', ids.hilt, 0, 8, 10); S.egg([6.45, .55, 0], [.55, 0, 0], [0, 1.35, 0], [0, 0, .74], '#2f63ff', ids.gem, 1, 8, 10); S.egg([6.95, .95, .18], [.12, 0, 0], [0, .34, 0], [0, 0, .16], '#cfe0ff', ids.gem, 1, 5, 6);
  return S.geo(); }

// ---------- the dress, painted once ----------
// where its boned body ends over the skirt: a point before, level behind (of her trunk's length up from her hips); and how far off her it stands there
const HEM = -.14, NECK = 1.067, BASQUE = { neck: NECK, top: .19, low: ph => { const a = Math.abs(Math.atan2(Math.sin(ph), Math.cos(ph))); return lerp(-.115, .015, Math.min(1, a / 1.25) ** .85) + .02 * ease((a - 1.6) / 1.2); }, out: ph => lerp(1.11, 1.46, ease((Math.cos(ph) - .1) / .8)) };
// its body: across, once round her from the middle of her front by her right side; down, from her neck to her hips
const W = 1024, Hh = 512;
function bodyTex() { const [cv, c] = M.mk(W, Hh); c.fillStyle = C.cloth; c.fillRect(0, 0, W, Hh); const [mk, m] = M.mk(W, Hh); m.fillStyle = '#000'; m.fillRect(0, 0, W, Hh);
  const spl = (c2, Q, start) => { if (start) c2.moveTo(Q[0][0], Q[0][1]); for (let i = 1; i < Q.length - 1; i++) { const a = Q[i], b = Q[i + 1]; c2.quadraticCurveTo(a[0], a[1], i === Q.length - 2 ? b[0] : (a[0] + b[0]) / 2, i === Q.length - 2 ? b[1] : (a[1] + b[1]) / 2); } }, line = (Q, w, col, al = 1) => { c.save(); c.globalAlpha = al; c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); spl(c, Q, 1); c.stroke(); c.restore(); };
  // the edge of the cups from the middle out, and the edge of what covers her shoulders from the choker down to them
  const cup = [[0, 226], [10, 214], [30, 180], [56, 152], [88, 138], [124, 136], [156, 150], [178, 168]], bol = [[92, 0], [110, 34], [138, 76], [158, 118], [172, 150], [178, 168]];
  for (const s of [1, -1]) { const X = x => s > 0 ? x : W - x, P = Q => Q.map(([x, y]) => [X(x), y]);
    // the panels of the boned body: a lighter one before, darker at her sides
    c.fillStyle = C.clothLt; c.beginPath(); c.moveTo(X(0), 200); c.lineTo(X(112), 200); spl(c, P([[112, 200], [104, 262], [72, 330], [84, 420], [96, Hh]])); c.lineTo(X(0), Hh); c.fill();
    c.fillStyle = C.clothDk; c.beginPath(); c.moveTo(X(214), 150); spl(c, P([[214, 150], [214, 250], [186, 340], [206, 430], [222, Hh]])); c.lineTo(X(330), Hh); spl(c, P([[330, Hh], [320, 430], [300, 340], [324, 250], [330, 150]])); c.fill();
    // skin
    for (const [q, col] of [[c, C.skin], [m, '#fff']]) { q.fillStyle = col; q.beginPath(); q.moveTo(X(0), 0); q.lineTo(X(92), 0); spl(q, P(bol)); spl(q, P(cup.slice().reverse())); q.lineTo(X(0), 0); q.fill(); }
    // (the hollow between, and the line of a collarbone)
    for (const [w, al] of [[11, .28], [5, .75]]) { c.save(); c.globalAlpha = al; c.fillStyle = '#3a1c18'; c.beginPath(); c.moveTo(X(0), 122); c.quadraticCurveTo(X(w * 1.3), 176, X(w), 214); c.lineTo(X(0), 216); c.fill(); c.restore(); } line(P([[20, 34], [52, 22], [88, 26]]), 4, '#5a3324', .55);
    // seams: up from the hem over each breast, and down each side
    line(P([[96, Hh], [84, 420], [72, 330], [96, 264], [100, 206], [92, 150]]), 3.5, C.seam); line(P([[222, Hh], [206, 430], [186, 340], [214, 250], [206, 172]]), 3.5, C.seam); line(P([[330, Hh], [320, 430], [300, 340], [324, 250], [330, 120]]), 3.5, C.seam); line(P([[420, Hh], [414, 340], [424, 40]]), 3.5, C.seam);
    // under the bust: the cup's own seam, and its shadow
    c.save(); c.globalAlpha = .62; c.fillStyle = C.seam; c.beginPath(); c.moveTo(X(2), 236); spl(c, P([[2, 236], [40, 268], [96, 270], [150, 244], [196, 204]])); spl(c, P([[196, 204], [150, 232], [96, 254], [40, 250], [2, 228]])); c.fill(); c.restore(); line(P([[2, 232], [40, 256], [96, 260], [150, 238], [200, 196]]), 3, C.seam);
    // lace: a dark band along the cup and down the edge of the shoulder's piece, scalloped where it lies on her skin
    const lace = (Q, w, side) => { const pts = []; for (let i = 0; i < Q.length - 1; i++) for (let k = 0; k < 8; k++) { const t = k / 8; pts.push([lerp(Q[i][0], Q[i + 1][0], t), lerp(Q[i][1], Q[i + 1][1], t)]); } pts.push(Q[Q.length - 1]); const PQ = pts.map(([x, y]) => [X(x), y]); c.save(); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = C.lace; c.lineWidth = w; c.beginPath(); PQ.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke(); let run = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; run += l; if (run > w * .72) { run = 0; const nx = (b[1] - a[1]) / l * side, ny = -(b[0] - a[0]) / l * side; c.fillStyle = C.lace; c.beginPath(); c.arc(X(b[0] + nx * w * .42), b[1] + ny * w * .42, w * .40, 0, TAU); c.fill(); c.fillStyle = C.laceLt; c.beginPath(); c.arc(X(b[0] + nx * w * .36), b[1] + ny * w * .36, w * .13, 0, TAU); c.fill(); c.beginPath(); c.arc(X(b[0] - nx * w * .2), b[1] - ny * w * .2, w * .10, 0, TAU); c.fill(); m.fillStyle = '#000'; m.beginPath(); m.arc(X(b[0] + nx * w * .42), b[1] + ny * w * .42, w * .44, 0, TAU); m.fill(); } } c.restore(); m.save(); m.lineCap = m.lineJoin = 'round'; m.strokeStyle = '#000'; m.lineWidth = w; m.beginPath(); PQ.forEach((q, i) => i ? m.lineTo(...q) : m.moveTo(...q)); m.stroke(); m.restore(); };
    lace(cup, 17, 1); lace(bol.slice(0, -1), 9, 1); line(P(cup.map(([x, y]) => [x + 1, y + 12])), 2.5, C.accent, .8);
    // two ruffles of it down the middle from the cups to a point at her waist
    { const q = t => [lerp(34, 7, t), lerp(252, 356, t)]; c.fillStyle = C.lace; for (let i = 0; i <= 11; i++) { const t = i / 11, [x, y] = q(t), r = lerp(9, 4.5, t); c.beginPath(); c.arc(X(x + r * .5), y, r, 0, TAU); c.fill(); } line([[X(30), 248], [X(18), 300], [X(4), 358]], 7, C.lace); c.fillStyle = C.laceLt; for (let i = 0; i <= 11; i++) { const t = i / 11, [x, y] = q(t), r = lerp(9, 4.5, t); c.beginPath(); c.arc(X(x + r * .75), y, r * .26, 0, TAU); c.fill(); } line([[X(27), 252], [X(15), 302], [X(3), 354]], 2, C.laceLt); } }
  line([[1, 350], [1, 430], [1, Hh]], 3.5, C.seam); line([[W - 1, 350], [W - 1, 430], [W - 1, Hh]], 3.5, C.seam);
  // piped along that edge
  { const edge = [], top = []; for (let i = 0; i <= 64; i++) { const x = i / 64, y = (NECK - BASQUE.low(x * TAU)) / (NECK - HEM) * Hh; edge.push([x * W, y - 5]); top.push([x * W, y - 12]); } c.lineJoin = 'round'; for (const [Q, w, col] of [[edge, 11, C.lace], [top, 3.5, C.accent]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); Q.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke(); } }
  // laced up the back
  for (let y = 176; y < 470; y += 26) { line([[W / 2 - 17, y], [W / 2, y + 13], [W / 2 + 17, y + 26]], 3, C.accent, .75); line([[W / 2 + 17, y], [W / 2, y + 13], [W / 2 - 17, y + 26]], 3, C.accent, .75); } for (const x of [-21, 21]) line([[W / 2 + x, 150], [W / 2 + x * .9, 330], [W / 2 + x, Hh]], 4, C.seam);
  const I = c.getImageData(0, 0, W, Hh), J = m.getImageData(0, 0, W, Hh).data; for (let i = 0; i < I.data.length; i += 4) I.data[i + 3] = 255 - Math.round(J[i] * .2); c.putImageData(I, 0, 0); return M.tex(cv); }
const sleeve = () => { const [cv, c] = M.mk(256, 256); c.fillStyle = C.cloth; c.fillRect(0, 0, 256, 256); c.fillStyle = C.clothDk; c.fillRect(150, 0, 106, 256); c.strokeStyle = C.seam; c.lineWidth = 3; c.beginPath(); c.moveTo(150, 0); c.lineTo(150, 256); c.stroke(); return M.tex(cv); };
// the skirt: across, from her front by her right side round behind and back; down, from her waist to the hem
const skirtTex = () => { const w = 1024, h = 384, [cv, c] = M.mk(w, h); c.fillStyle = C.cloth; c.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) { const x = (i + .5) / 12 * w; c.fillStyle = i % 2 ? C.clothDk : C.clothLt; c.globalAlpha = .55; c.beginPath(); c.moveTo(x - 6, 0); c.lineTo(x + 6, 0); c.lineTo(x + 26, h); c.lineTo(x - 26, h); c.fill(); } c.globalAlpha = 1; c.fillStyle = C.lace; c.fillRect(0, h - 13, w, 13); c.fillStyle = C.accent; c.fillRect(0, h - 18, w, 4); return M.tex(cv); };
// her legs, bare: a little warmer at the knee
const legTex = () => { const [cv, c] = M.mk(128, 256); c.fillStyle = C.skin; c.fillRect(0, 0, 128, 256); c.strokeStyle = '#4b2a20'; c.lineWidth = 2.5; c.lineCap = 'round'; c.globalAlpha = .55; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(96 + s * 12, 148); c.quadraticCurveTo(96 + s * 15, 160, 96 + s * 5, 167); c.stroke(); } return M.tex(cv); };

// ---------- a heel: black, pointed, cut low; the foot in it bare. The ankle at the origin, the floor 3 and the heel's height below ----------
export function pump(id, C = VC) { const S = new Solid(), F = -3 - HEEL, n = 16, tab = (T, x) => { let i = 0; while (i < T.length - 2 && T[i + 1][0] < x) i++; const [a, b] = [T[i], T[i + 1]], t = cl((x - a[0]) / (b[0] - a[0]), 0, 1); return lerp(a[1], b[1], t * t * (3 - 2 * t)); };
  const sole = x => tab([[-4.2, F + HEEL + .35], [-2.4, F + HEEL], [.5, F + HEEL * .86], [3.2, F + HEEL * .48], [5.6, F + HEEL * .10], [7, F + .15], [12.4, F + .25]], x), top = x => tab([[-3.8, 1.6], [-2, 2.4], [0, 2.6], [1.6, 1.6], [3.4, -1.0], [5.4, F + 4.3], [7.2, F + 3.0], [9.6, F + 2.0]], x);
  const ring = (x, b, t, w) => Array.from({ length: n }, (_, k) => { const a = k / n * TAU, c = Math.cos(a), s = Math.sin(a), y = (b + t) / 2 + (t - b) / 2 * Math.sign(s) * Math.abs(s) ** (s < 0 ? .55 : .9); return [x, y, c * w * (s > 0 ? 1 - .22 * s : 1)]; });
  // the foot
  S.loft([[-3.5, 1.1], [-2.2, 1.8], [-.4, 2.0], [1.4, 1.95], [3.2, 2.0], [5.0, 2.25], [6.8, 2.35], [8.6, 1.9]].map(([x, w]) => ring(x, sole(x) + .5, top(x), w)), C.skin, ids.neck);
  // the shoe: high behind her heel, low along the side, over her toes to a point
  const line = x => tab([[-4.3, 3.9], [-2.6, 3.4], [-.4, 2.0], [2.2, 1.5], [4.6, 1.55], [5.9, 2.2], [6.6, 3.2]], x);
  S.loft([[-4.4, 1.0], [-3.8, 1.65], [-2.2, 2.15], [-.2, 2.25], [1.8, 2.15], [3.6, 2.25], [5.2, 2.5], [6.3, 2.62], [7.2, 2.6], [8.8, 2.25], [10.4, 1.55], [11.8, .8], [12.9, .22]].map(([x, w]) => ring(x, sole(x) - .3, x < 6.4 ? sole(x) + line(x) : tab([[6.4, top(6.4) + .5], [7.4, F + 3.35], [9.6, F + 2.35], [11.8, F + 1.35], [12.9, F + .7]], x), w)), C.shoe, id, 0, p => p[1] < sole(p[0]) + .02 && p[0] > -2 ? '#3b1420' : null);
  S.loft([[F + HEEL + .9, -2.5, 1.75], [F + HEEL - 1.0, -2.75, 1.35], [F + HEEL * .5, -2.7, .72], [F + 1.2, -2.5, .50], [F, -2.45, .56]].map(([y, x, r]) => Array.from({ length: 10 }, (_, k) => { const a = k / 10 * TAU; return [x + Math.cos(a) * r, y, Math.sin(a) * r * .92]; })), C.shoe, id);
  return S.geo(); }

const behind = ph => (1 - Math.cos(ph)) / 2;
export const VIOLET = { name: 'Tuiolet', slim: true, half: 150, heel: HEEL, bareLegs: true, peau: true, skinHands: true, glow: [226, 222, 236], eyeGlow: .22,   // (her eyes are drawn: the halo everyone's have is only a breath on hers)
 
  col: { cloth: C.cloth, cuff: C.cloth, trim: C.accent, trouser: C.skin, neck: '#5f3a2d', glove: C.skin, toe: C.shoe, puff: C.cloth, frill: C.cloth, frillEdge: C.lace, panel: C.clothLt, lining: C.lining },
  build: { fem: true, wide: .95, span: .81, stance: .90, chest: 1.0, waist: .96, hips: 1.02, belly: 1, back: 1, bust: .42, full: 6.6, part: 6.4, perk: 1, neck: .74, shoulder: .84, arms: .80, legs: .92, hands: .84, feet: .92 }, headK: 1.04, hem: HEM, cuffEdge: false, collar: false, weapon: null, reach: [4.5, 60], bareFrom: .80,
  head, faceTex, eyeY: .6, hair, tresses, neckwear: choker, bodyTex, sleeveTex: sleeve, legTex, shoe: pump,
  puff: { from: -.17, to: .49, out: 1.0, folds: 7, shape: [[0, .1, 1.6, 0], [.07, 3.6, 2.2, .06], [.18, 5.4, 2.6, .06], [.38, 6.5, 2.1, .03], [.64, 6.4, .9, .035], [.86, 5.3, .2, .06], [1, 3.8, 0, .07]] },
  bell: { from: .06, to: 1.04, r0: 2.8, r1: 6.4, drop: 3.4 },
  skirt: { tex: skirtTex, lining: [.110, .070, .157], ring: true, over: true, from: 0, to: TAU, cols: 29, lens: ph => lerp(19.5, 48, behind(ph) ** 1.7), flare: .85, folds: [2.6, 7, Math.PI], at: ph => lerp(.035, .075, behind(ph)), out: 1.05, hug: .84 },
  basque: BASQUE,
  girth: u => lerp(15.5, 9.6, ease((u - .02) / .22)),
  frill: { len: ph => lerp(10.5, 15.5, behind(ph) ** .7) + 2.2 * Math.max(0, -Math.sin(ph)), deep: 3.4, folds: 11, cols: 71 } };
