// The woman in violet, from his picture of her (29 December 2026): a boned violet dress edged in dark lace, puffed at the shoulders, its sleeves
// opening like bells; a tall lace choker with a blue stone; platinum hair parted on her left and let fall over her right shoulder; black heels.
import * as M from './model.js';
import { Solid, TAU, cl, lerp, ease, madd, nrm } from './shape.js';
import { H, skull } from './wardrobe.js';
import { ids } from './ink.js';
const D = Math.PI / 180, HEEL = 7.2;
const C = { skin: '#724637', cloth: '#33233f', clothLt: '#3e2c4d', clothDk: '#23182f', seam: '#150d1e', lace: '#170e15', laceLt: '#3d2a37', accent: '#7d5aa6', lining: '#180f22', shoe: '#0c0a10', hair: '#b0aa9d', hair2: '#a49f93', hair3: '#c0bbae', scalp: '#8f8a7f' };

// ---------- her head ----------
// a fuller mouth, a softer point to the chin, higher cheekbones, on the plain face of the elves' women
const g3 = (y, z, y0, z0, sy, sz) => Math.exp(-(((y - y0) / sy) ** 2) - ((Math.abs(z) - z0) / sz) ** 2);
const sculpt = (x, y, z) => { if (x < 0) return [x, y, z]; const f = ease(x / 4); return [x + f * (.30 * g3(y, z, -4.6, 0, .42, 1.5) + .38 * g3(y, z, -5.6, 0, .48, 1.3) + .22 * g3(y, z, -1.3, 3.9, 1.5, 1.4)), y + f * .75 * ease((-6.0 - y) / 3.2), z * (1 + f * (.035 * g3(y, z, -1.0, 4.5, 2.0, 2.5) - .05 * g3(y, z, -7.6, 2, 2.0, 3)))]; };
const head = () => M.head({ face: 'amri', skin: C.skin, eye: '#cfe6ff', eyeL: '#ffb98a', scalp: C.scalp, ear: [.42, .06], bands: false, brow: [.27, .08, '#1a0e10', .14], eyeK: 1.2, eyeH: 1.12, soft: .66, lash: '#0d070a', lips: '#9a4b49', lipK: 1.22, sculpt,
  more: S => { // a fine chain from her left ear, a bead of the choker's blue at its end
    S.path([[-.9, -3.3, -6.55], [-.8, -8.2, -6.9]], .13, .13, '#cfd3de', ids.gem, 0, 5); S.egg([-.8, -8.8, -6.9], [.34, 0, 0], [0, .7, 0], [0, 0, .34], '#4f7dff', ids.gem, 1, 6, 8); } });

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
  S.loft([ring(-.6, .55, 1), ring(.4, .42), ring(2.4, .22), ring(4.4, .30), ring(5.4, .48, 1)], C.cloth, ids.collar, 0, p => { const a = Math.atan2(p[2], p[0] - .75), pt = Math.max(0, Math.cos(a)) ** 7, sd = Math.abs(Math.sin(a)), y = p[1]; return y > 4.6 - 1.5 * pt + .9 * sd || y < .1 - 2.0 * pt ? C.lace : null; });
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
function pump(id) { const S = new Solid(), F = -3 - HEEL, n = 16, tab = (T, x) => { let i = 0; while (i < T.length - 2 && T[i + 1][0] < x) i++; const [a, b] = [T[i], T[i + 1]], t = cl((x - a[0]) / (b[0] - a[0]), 0, 1); return lerp(a[1], b[1], t * t * (3 - 2 * t)); };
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
export const VIOLET = { name: 'The woman in violet', slim: true, half: 150, heel: HEEL, bareLegs: true, peau: true, skinHands: true, glow: [255, 200, 150],
  col: { cloth: C.cloth, cuff: C.cloth, trim: C.accent, trouser: C.skin, neck: '#4f2f24', glove: C.skin, toe: C.shoe, puff: C.cloth, frill: C.cloth, frillEdge: C.lace, panel: C.clothLt, lining: C.lining },
  build: { fem: true, wide: .95, span: .81, stance: .90, chest: 1.0, waist: .96, hips: 1.02, belly: 1, back: 1, bust: .42, full: 6.6, part: 6.4, perk: 1, neck: .74, shoulder: .84, arms: .80, legs: .92, hands: .84, feet: .92 }, headK: 1.04, hem: HEM, cuffEdge: false, collar: false, weapon: null, reach: [4.5, 60], bareFrom: .80,
  head, hair, tresses, neckwear: choker, bodyTex, sleeveTex: sleeve, legTex, shoe: pump,
  puff: { from: -.17, to: .49, out: 1.0, folds: 7, shape: [[0, .1, 1.6, 0], [.07, 3.6, 2.2, .06], [.18, 5.4, 2.6, .06], [.38, 6.5, 2.1, .03], [.64, 6.4, .9, .035], [.86, 5.3, .2, .06], [1, 3.8, 0, .07]] },
  bell: { from: .06, to: 1.04, r0: 2.8, r1: 6.4, drop: 3.4 },
  skirt: { tex: skirtTex, lining: [.110, .070, .157], ring: true, over: true, from: 0, to: TAU, cols: 29, lens: ph => lerp(19.5, 48, behind(ph) ** 1.7), flare: .85, folds: [2.6, 7, Math.PI], at: ph => lerp(.035, .075, behind(ph)), out: 1.05, hug: .84 },
  basque: BASQUE,
  girth: u => lerp(15.5, 9.6, ease((u - .02) / .22)),
  frill: { len: ph => lerp(10.5, 15.5, behind(ph) ** .7) + 2.2 * Math.max(0, -Math.sin(ph)), deep: 3.4, folds: 11, cols: 71 } };
