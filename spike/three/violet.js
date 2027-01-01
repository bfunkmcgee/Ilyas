// Tuiolet Hallowell, Mr. Hallowell's granddaughter, from his picture of her (29 December 2026): a boned violet dress edged in dark lace, puffed at the shoulders, its sleeves
// opening like bells; a tall lace choker with a blue stone; violet hair (his word: the picture has it platinum) parted on her left and let fall over her right shoulder; black heels.
import * as M from './model.js';
import { Solid, TAU, cl, lerp, ease, madd, nrm, Grid, lin } from './shape.js';
import { H } from './wardrobe.js';
import { FacePaint } from './drawnface.js';
import { violetFace } from './violetface.js';
import { ids } from './ink.js';
const D = Math.PI / 180, HEEL = 7.2;
const VC = { skin: '#7d4b3a', skinDk: '#4c2a21', skinLt: '#b0775c', cloth: '#33233f', clothLt: '#3e2c4d', clothDk: '#23182f', seam: '#150d1e', lace: '#170e15', laceLt: '#3d2a37', accent: '#7d5aa6', lining: '#180f22', shoe: '#0c0a10', hair: '#6d439e', hair2: '#613a90', hair3: '#7b51ae', scalp: '#59358a' }, C = VC;

// ---------- her head ----------
// her own (violetface.js): a round face, full in the cheek; long eyes tipped hard up at the corner under heavy lids, high thin brows, a
// dark mouth that smiles on one side only
const head = () => M.head({ face: 'amri', drawn: true, skin: C.skin, scalp: C.scalp, dyed: true, ear: [.62, .20], earDrop: .5, bands: false, soft: .72, own: violetFace, hairline: (x, y, z) => Math.min(y - 9.3 + Math.max(0, 2.6 - x) * 1.7, y + 3),
  more: S => { // the top of her neck, up behind her jaw
    S.loft([-7.0, -5.4, -3.8, -2.2, -.8].map((y, i) => Array.from({ length: 18 }, (_, k) => { const a = k / 18 * TAU; return [-2.5 - i * .12 + Math.cos(a) * 3.3, y, Math.sin(a) * (3.6 + i * .24)]; })), C.skinDk, ids.neck, .3);
    // a fine chain from each ear, a bead of the choker's blue at its end
    for (const q of [1, -1]) { S.path([[-1.5, -4.0, 5.75 * q], [-1.4, -8.0, 6.1 * q]], .12, .12, '#cfd3de', ids.gem, 0, 5); S.egg([-1.4, -8.6, 6.1 * q], [.32, 0, 0], [0, .72, 0], [0, 0, .32], '#4f7dff', ids.gem, 1, 6, 8); } } });
// her eyes, one of each: smoke on her right, garnet on her left (each: the iris by its heart, its middle and its rim; the pupil; the white, and the white under the lid)
const EYES = { r: ['#eff5ea', '#a3b8aa', '#33423d', '#0a100f', '#b3b0ae', '#5a5557'], l: ['#ffd7b4', '#c4503f', '#4e1618', '#1c0607', '#c3aca6', '#694f50'] };
function faceTex() { const F = new FacePaint(C.skin, 60), Dk = C.skinDk, Lt = C.skinLt, P = '#421633';     // (P: the plum on her lids)
  // what the light does not say by itself: warmth and light on her cheekbones, the hollow under them, each side of the bridge of her nose
  F.sides(() => { F.soft(4.4, -1.9, 1.7, 1.1, '#a04a42', .34, .5); F.soft(4.2, -.80, 1.5, .50, Lt, .50, .40); F.soft(4.6, -4.4, 1.0, 1.9, Dk, .12, -.62); F.soft(1.25, .80, .55, 1.1, Dk, .46); F.soft(.84, -.6, .30, 1.0, Dk, .22);
    // her lids: plum laid on in a wing, darkest at the outer corner, a clean light under the brow
    F.soft(3.3, 1.22, 1.8, .58, P, .70, .24); F.soft(4.6, 1.55, 1.15, .56, P, .82, .50); F.soft(3.2, -.28, 1.6, .28, '#451d22', .46, .14); F.soft(3.9, 2.42, 1.0, .20, Lt, .44, .26); });
  // her nose: short, the light on its lifted tip, small nostrils
  F.soft(0, .1, .20, 1.5, Lt, .40); F.soft(-.05, -1.66, .40, .32, '#cf9a80', .60); F.soft(0, -2.82, 1.0, .30, '#3f1d17', .46);
  F.sides(() => { F.shape('#210c0b', .84, [[.26, -2.44], [.44, -2.31], [.70, -2.34], [.84, -2.50]], [[.84, -2.50], [.64, -2.49], [.42, -2.55], [.26, -2.44]]); F.line([[1.14, -2.02], [1.20, -2.26], [1.06, -2.48]], .05, '#3f1d17', .30); F.soft(.24, -3.6, .12, .40, Dk, .30); });
  // her eyes: long and narrow, tipped up at the corner, the lid low over the iris
  F.sides(s => { const E = s > 0 ? EYES.r : EYES.l, up = [[1.50, -.02], [2.00, .44], [2.84, .78], [3.82, .98], [4.90, 1.16]], lo = [[4.90, 1.16], [4.30, .42], [3.45, -.04], [2.42, -.18], [1.50, -.02]]; F.eye(up, lo, 3.10 - .05 * s, .38, .72, E, .72);
    F.lash('#0a0407', [[1.32, -.12], ...up.slice(1, 4), [4.92, 1.14], [5.66, 1.86]], [[5.66, 1.86], [4.84, 1.58], [3.80, 1.31], [2.80, 1.06], [1.93, .65], [1.32, -.12]]);
    F.line([[4.92, 1.15], [4.30, .38], [3.50, -.07]], .09, '#160609', .90); F.line([[3.50, -.07], [2.42, -.21], [1.52, -.05]], .045, '#2c1013', .55); F.line([[1.92, .92], [2.80, 1.38], [3.82, 1.64], [4.90, 1.82]], .06, '#240a16', .65);
    // the brow: thin, a long clean rise and a fine tail; her left one lifted at you
    const up2 = z => s < 0 ? .40 * ease((z - 1.6) / 2.2) : 0, B = Q => Q.map(([z, y]) => [z, y + up2(z)]); F.shape('#160a09', .95, B([[1.46, 1.72], [1.58, 1.98], [2.55, 2.46], [3.50, 2.80], [4.30, 2.84], [5.50, 2.34]]), B([[5.50, 2.34], [4.30, 2.59], [3.50, 2.52], [2.55, 2.15], [1.74, 1.74], [1.46, 1.72]])); F.soft(1.48, 1.86, .24, .24, C.skin, .55); });
  // her mouth: wine-dark, a clear bow, full below; her left corner drawn up
  const sm = z => .34 * ease((-z - .3) / 1.8), L = Q => Q.map(([z, y]) => [z, y + sm(z)]), mid = L([[1.92, -4.98], [1.15, -5.06], [.44, -4.94], [0, -5.03], [-.44, -4.94], [-1.20, -5.06], [-2.06, -4.98]]), bow = L([[-2.06, -4.98], [-1.20, -4.54], [-.40, -4.24], [0, -4.42], [.40, -4.24], [1.15, -4.54], [1.92, -4.98]]), low = L([[-2.06, -4.98], [-1.36, -5.56], [-.66, -5.92], [0, -5.98], [.66, -5.92], [1.30, -5.56], [1.92, -4.98]]);
  F.soft(0, -6.34, 1.05, .30, '#3f1d17', .56); F.shape('#5a2130', 1, mid, bow); F.shape('#7c3140', 1, mid, low); F.soft(-.46, -5.44, .50, .20, '#cf8b8c', .60); F.soft(.42, -5.50, .40, .17, '#ba737b', .46); F.line(mid, .085, '#1f070d', .96);
  F.soft(-2.20, -4.62, .20, .18, '#2a0f10', .62); F.soft(1.98, -5.0, .16, .12, '#2a0f10', .50);
  return F.done(); }

// ---------- her hair: parted high on her left, swept over and down, and long ----------
// a place on her head by which way it lies from the middle of it, up off it: over her skull and her face alike
const SK = [-.8, 2.5, 0], SR = [8.45, 8.7, 6.05]; let PT = null;
const far = d => { if (!PT) { const own = M.headPts('amri'), f = violetFace().P; PT = []; const put = (x, y, z) => { const v = [x - SK[0], y - SK[1], z - SK[2]], l = Math.hypot(...v); PT.push([v[0] / l, v[1] / l, v[2] / l, l]); }; for (let i = 0; i < own.length; i += 3) if (own[i] < -2 || own[i + 1] > 9.2) put(own[i], own[i + 1], own[i + 2]); for (let i = 0; i < f.length; i += 9) if (f[i] > -2 && f[i + 1] > -3) put(f[i], f[i + 1], f[i + 2]); } let w = 0, r = 0; for (const q of PT) { const c = 1 - (q[0] * d[0] + q[1] * d[1] + q[2] * d[2]); if (c > .03) continue; const k = Math.exp(-c * 220); w += k; r += q[3] * k; } return w > 1e-6 ? r / w : 0; };
const way = (el, az) => { const e = el * D, a = az * D; return [Math.cos(e) * Math.cos(a), Math.sin(e), Math.cos(e) * Math.sin(a)]; };
const lie = (d, up) => { d = nrm(d); const l = 1 / Math.hypot(d[0] / SR[0], d[1] / SR[1], d[2] / SR[2]), o = nrm(d.map((v, i) => v / SR[i])); return [madd(SK, d, Math.max(l, far(d) + .10), o, up), o]; };
// a line of hair over her head: from one way out, by another, to a third
const comb = (a, b, c, t) => { const u = 1 - t; return [0, 1, 2].map(i => a[i] * u * u + b[i] * 2 * u * t + c[i] * t * t); };
// the parting, from her brow (0) back over her crown (1)
const part = (v, tuck = 0) => way(lerp(29.5, 86, Math.min(1, v * 1.5)) - Math.max(0, v - .667) * 90, tuck + lerp(-24, -62, Math.min(1, v * 1.5)) - Math.max(0, v - .667) * 330);
// how each lies on either side of it: v 0 the one nearest her face (the left goes in a little under the right, so no skin shows between them)
const RIGHT = v => { const e = ease(v); return [part(v * .96), way(lerp(34.5, 62, e), lerp(26, 172, v ** .85)), way(lerp(4, 0, v), lerp(56, 196, v ** .92))]; };
const LEFT = v => { const h = cl(v / .36, 0, 1), b = cl((v - .36) / .64, 0, 1), s = v < .36 ? way(lerp(14, 30, h ** .6), lerp(-68, -18, h)) : part(b * .96, 6); return [s, way(lerp(26, 64, v), lerp(-92, -168, v)), way(lerp(7, 0, v), lerp(-128, -196, v))]; };
const sweep = (f, v, t, up) => { const [a, b, c] = f(v); return lie(comb(a, b, c, t), up); };
// what lies close to her head: a smooth sheet to either side of the parting, the comb's lines along it
function hair() { const S = new Solid(), tone = [C.hair, C.hair2, C.hair, C.hair3, C.hair2, C.hair, C.hair3]; for (const [f, N, id, flip, high] of [[RIGHT, 73, H + 4, false, 1.10], [LEFT, 61, H + 11, true, .80]]) { const R = 18, g = new Grid(R, N, { flip }), no = new Float32Array(R * N * 3);
    for (let c = 0; c < N; c++) for (let r = 0; r < R; r++) { const v = c / (N - 1), t = r / (R - 1), [p, o] = sweep(f, v, t, .06 + .66 * ease((v - (f === LEFT ? .27 : .03)) / .10) * (1 - ease((t - .72) / .28)) + high * ease(t * 2.3) * (1 - .30 * v) - .34 * ease((t - .55) / .45) + .07 * Math.cos(c * 1.9) * ease(t * 4) + 0); g.set(r, c, p); no.set(o, (r * N + c) * 3); }
    g.done(); let q = 0; for (let i = 0; i < no.length; i++) q += no[i] * g.N[i]; q = q < 0 ? -1 : 1; const NN = new Float32Array(no.length), ix = Array.from(g.geo.index.array); for (let i = 0; i < no.length; i += 3) { const m = nrm([0, 1, 2].map(j => g.N[i + j] * q * .30 + no[i + j] * .70)); for (let j = 0; j < 3; j++) NN[i + j] = m[j]; } if (q < 0) for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]];
    const c0 = S.c.length / 3; S.add(g.P, NN, ix, C.hair, id, .3); for (let r = 0; r < R; r++) for (let c = 0; c < N; c++) { const l = lin(tone[(c * 5 + (c >> 2)) % 7]); for (let j = 0; j < 3; j++) S.c[(c0 + r * N + c) * 3 + j] = l[j]; } }
  return S.geo(); }
// what falls loose from there: past her right cheek and on to her breast; behind her left ear and down her back
function tresses() { const L = [], cols = [C.hair, C.hair2, C.hair3]; let n = 0; const add = o => { L.push({ col: cols[n % 3], id: H + (n * 7 + 3) % 30, th: .34, even: .24, dyed: true, ...o }); n++; }, on = (f, v, t, up) => sweep(f, v, t, up)[0];
  for (let k = 0; k < 8; k++) { const t = k / 7, v = t * .52, lay = .26 * (7 - k); add({ w: 1.75, h: [on(RIGHT, v + .13, .34, .30), on(RIGHT, v + .05, .66, 1.0 + lay * .3), on(RIGHT, v, .97, .95 + lay * .5), [lerp(4.2, -5.4, t), -4.0, lerp(6.5, 5.6, t) + lay * .5], [lerp(4.4, -4.4, t), -8.6, lerp(6.8, 6.3, t) + lay * .5]],
      b: [[.95, lerp(.80, 1.52, t), lerp(3.0, 3.2, t) + lay], [.86, lerp(.60, 1.36, t), 1.9 + lay], [.74, lerp(.50, 1.26, t), 1.2 + lay], [.60, lerp(.60, 1.24, t), 1.4 + lay], [.46, lerp(.80, 1.30, t), 1.5 + lay], [[.34, .24, .38, .20, .30, .23, .35, .27][k], lerp(.74, 1.36, t), 1.7 + lay]], tip: [.58, .44, .62, .46, .54, .42, .58, .48][k], wave: .85, ph: .4 }); }
  for (let k = 0; k < 13; k++) { const t = k / 12, sd = lerp(-1, .80, t), q = Math.abs(sd), f = sd < 0 ? LEFT : RIGHT, v = sd < 0 ? 1 - .92 * q : 1 - .50 * q, lay = .30 * (1 - q) + (k % 2 ? .16 : 0), z = sd * 6.0, ph = Math.PI - (sd < 0 ? -1 : 1) * q * .98; add({ w: [1.8, 1.5, 1.9, 1.3][k % 4], h: [on(f, v, .62, .35), on(f, v, .86, .85 + lay), [-9.2 + q * 3.2 - lay, lerp(2.6, .2, q), z * .86], [-9.6 + q * 3.2 - lay, -2.6, z * .95], [-9.4 + q * 3.0 - lay, -6.8, z]],
      b: [[.97, ph, 3.4 + lay], [.84, ph, 2.1 + lay], [.66, ph, 1.7 + lay], [.46, ph, 1.9 + lay], [[.27, .14, .22, .09, .25, .17, .07, .23, .12, .19, .27, .15, .24][k], ph, 1.8 + lay]], tip: [.60, .42, .54, .36, .50][k % 5], wave: .55, ph: 1.1 }); }
  // one fine strand let fall by her left cheek
  add({ w: .42, th: .22, h: [on(LEFT, .30, .02, .3), on(LEFT, .20, .10, 1.0), [2.6, 2.6, -6.6], [1.5, -2.2, -7.0], [2.2, -6.4, -6.5], [3.8, -9.4, -5.6]], b: [], tip: .3, wave: .3 });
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
  // (C.pin: her heel is a weapon. A needle of steel, four-sided, out of a silver setting whose points go up the back of the shoe; it is Steeliea's, silver.js)
  if (C.pin) { const id2 = id + 60, sq = (y, x, r, k = 1) => Array.from({ length: 12 }, (_, i) => { const a = i / 12 * TAU, e = r / Math.max(Math.abs(Math.cos(a)) + Math.abs(Math.sin(a)) * k, .72); return [x + Math.cos(a) * e, y, Math.sin(a) * e]; });
    S.loft([[F + HEEL + .8, -2.6, 1.62], [F + HEEL - .2, -2.8, 1.9], [F + HEEL - 1.1, -2.8, 1.5]].map(q => sq(...q, .5)), C.pin, id2); S.loft([[F + HEEL - 1.0, -2.8, 1.25], [F + HEEL * .62, -2.75, 1.02], [F + HEEL * .3, -2.6, .72], [F + .5, -2.5, .42], [F - .5, -2.45, .10]].map(q => sq(...q)), C.pinLt, id2 + 1);
    for (const [z, h] of [[0, 5.4], [.95, 3.6], [-.95, 3.6]]) S.bar([-4.0 + Math.abs(z) * .5, F + HEEL + .2, z * 1.4], [-4.5 + Math.abs(z) * .7, F + HEEL + h, z * 1.7], .42, .06, C.pinLt, id2 + 1, 0, 6); return S.geo(); }
  S.loft([[F + HEEL + .9, -2.5, 1.75], [F + HEEL - 1.0, -2.75, 1.35], [F + HEEL * .5, -2.7, .72], [F + 1.2, -2.5, .50], [F, -2.45, .56]].map(([y, x, r]) => Array.from({ length: 10 }, (_, k) => { const a = k / 10 * TAU; return [x + Math.cos(a) * r, y, Math.sin(a) * r * .92]; })), C.shoe, id);
  return S.geo(); }

const behind = ph => (1 - Math.cos(ph)) / 2;
export const VIOLET = { name: 'Tuiolet', slim: true, half: 150, heel: HEEL, bareLegs: true, peau: true, skinHands: true, glow: [226, 222, 236], eyeGlow: .10, fineFace: 2, tressRows: 28,   // (her eyes are drawn: the halo everyone's have is only a breath on hers)
 
  col: { cloth: C.cloth, cuff: C.cloth, trim: C.accent, trouser: C.skin, neck: C.skinDk, glove: C.skin, toe: C.shoe, puff: C.cloth, frill: C.cloth, frillEdge: C.lace, panel: C.clothLt, lining: C.lining },
  build: { fem: true, wide: .95, span: .81, stance: .90, chest: 1.0, waist: .96, hips: 1.02, belly: 1, back: 1, bust: .42, full: 6.6, part: 6.4, perk: 1, neck: .74, shoulder: .84, arms: .80, legs: .92, hands: .84, feet: .92 }, headK: 1.04, hem: HEM, cuffEdge: false, collar: false, weapon: null, reach: [4.5, 60], bareFrom: .80,
  head, faceTex, face: { lip: [[-2.06, -4.64], [-1.20, -4.89], [-.44, -4.934], [0, -5.03], [.44, -4.94], [1.15, -5.06], [1.92, -4.98]], w: 1.90, nose: -2.15, eye: [.35, 3.15], brow: 2.0, chin: -7.6, lines: .4, more: { sm: 1.3, ch: .95 }, lipCol: '#6e2a3a' }, eyeY: .6, hair, tresses, neckwear: choker, bodyTex, sleeveTex: sleeve, legTex, shoe: pump,
  puff: { from: -.17, to: .49, out: 1.0, folds: 7, shape: [[0, .1, 1.6, 0], [.07, 3.6, 2.2, .06], [.18, 5.4, 2.6, .06], [.38, 6.5, 2.1, .03], [.64, 6.4, .9, .035], [.86, 5.3, .2, .06], [1, 3.8, 0, .07]] },
  bell: { from: .06, to: 1.04, r0: 2.8, r1: 6.4, drop: 3.4 },
  skirt: { tex: skirtTex, lining: [.110, .070, .157], ring: true, over: true, from: 0, to: TAU, cols: 29, lens: ph => lerp(19.5, 48, behind(ph) ** 1.7), flare: .85, folds: [2.6, 7, Math.PI], at: ph => lerp(.035, .075, behind(ph)), out: 1.05, hug: .84 },
  basque: BASQUE,
  girth: u => lerp(15.5, 9.6, ease((u - .02) / .22)),
  frill: { len: ph => lerp(10.5, 15.5, behind(ph) ** .7) + 2.2 * Math.max(0, -Math.sin(ph)), deep: 3.4, folds: 11, cols: 71 } };
