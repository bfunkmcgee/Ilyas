// Steeliea Razorgrove (Veil_lore, LN13), from his picture of her (29 December 2026): dark skin and long platinum hair combed straight back; a high collar and
// long sleeves in one dark cloth, cut away over both hips and falling to her ankles before and behind; half-fingered gloves; black heels. The top half
// of her left ear was taken from her for a mission that failed; what stands there now is silver.
import * as M from './model.js';
import { Solid, Grid, TAU, cl, lerp, ease, add, sub, mul, nrm, cross, dot, madd, lin } from './shape.js';
import { H } from './wardrobe.js';
import { ids, silver } from './ink.js';
import { FacePaint } from './drawnface.js';
import { pump } from './violet.js';
import { silverFace } from './silverface.js';
import { thighRig } from './thighrig.js';
import { reel } from './thornwire.js';
const D = Math.PI / 180, HEEL = 7.2;
const C = { skin: '#9a6040', skinDk: '#673b28', skinLt: '#c78a61', cloth: '#211c1b', clothLt: '#2d2725', clothDk: '#171313', seam: '#0b0909', edge: '#4a413c', lining: '#120e10', glove: '#131012', shoe: '#0c0a0c', pin: '#aeb8c6', pinLt: '#e8eef6', hair: '#9d9582', hair2: '#8e8672', hair3: '#aaa28e', scalp: '#979076', plate: '#c4ccd8', plateLt: '#eef3f9', plateDk: '#5b6478' };

// ---------- her head ----------
// a straight, level face: strong cheekbones and jaw, a long straight nose, a full closed mouth
const EAR = [.24, .10], DROP = 1.7, CUT = 3.75;     // how far her ears are drawn out; where the left one ends (of 8.1 along it from its root)
const head = () => M.head({ face: 'amri', drawn: true, skin: C.skin, scalp: C.scalp, ear: EAR, earDrop: DROP, bands: false, soft: .74, own: silverFace, hairline: (x, y, z) => Math.min(brow(x, y, z) - 5.0, y + 4),
  // (where it was cut the skin is drawn and dark, healed unevenly under the band)
  // (the top of her neck, up behind her jaw)
  more: S => S.loft([-7.2, -5.6, -4, -2.4, -.8].map((y, i) => Array.from({ length: 18 }, (_, k) => { const a = k / 18 * TAU; return [-2.5 - i * .12 + Math.cos(a) * 3.5, y, Math.sin(a) * (3.9 + i * .22)]; })), C.skinDk, ids.neck, .3),
  short: { s: -1, t: CUT, tint: (t, i) => { const d = CUT - t - .25 * Math.sin(i * 1.7); return d < 1.15 ? ['#43201c', .85 * ease((1.15 - d) / .7)] : null; } } });
// her eyes: ice, almost silver, ringed dark
const EYE = ['#cfe3f4', '#6a9cc8', '#12294a', '#060c14', '#9ca3ad', '#444a56'];
// (the line between her lips, from her left corner to her right)
const LIP = [[-1.98, -4.98], [-1.20, -5.05], [-.46, -4.92], [0, -5.02], [.46, -4.92], [1.20, -5.05], [1.98, -4.98]];
function faceTex() { const F = new FacePaint(C.skin, 60), Dk = C.skinDk, Lt = C.skinLt;
  // what the light does not say by itself: warmth and light on her cheekbones, the hollow under them, each side of the bridge of her nose
  F.sides(() => { F.soft(4.5, -2.0, 1.7, 1.1, '#ad573e', .26, .45); F.soft(4.2, -.85, 1.5, .55, Lt, .55, .38); F.soft(4.6, -4.1, 1.0, 1.9, Dk, .26, -.55); F.soft(1.25, .85, .55, 1.1, Dk, .50); F.soft(.92, -.8, .34, 1.3, Dk, .30);
    // her lids: smoke at the outer corner, a breath of silver along the lid and by the tear
    F.soft(3.4, 1.35, 1.9, .66, '#4a211b', .66, .16); F.soft(4.7, 1.30, .95, .55, '#2a0f10', .70, .5); F.soft(2.9, 1.62, 1.1, .20, '#c9cfdc', .34, .10); F.soft(3.2, -.22, 1.6, .34, '#4a2419', .46); F.soft(1.56, .10, .28, .18, '#d4dce8', .40); F.soft(3.7, 2.42, 1.2, .24, Lt, .50, .22); });
  // her nose: a fine bridge, the light on the ball of it, small nostrils
  F.soft(0, .1, .24, 2.2, Lt, .60); F.soft(-.05, -1.86, .42, .34, '#e6b18a', .72); F.soft(0, -2.98, 1.1, .36, '#4a2719', .46);
  F.sides(() => { F.shape('#2a110c', .86, [[.24, -2.60], [.42, -2.44], [.72, -2.47], [.88, -2.64]], [[.88, -2.64], [.64, -2.63], [.42, -2.70], [.24, -2.60]]); F.line([[1.04, -1.98], [1.20, -2.28], [1.13, -2.56], [.94, -2.70]], .06, '#47241a', .40); F.soft(.24, -3.68, .13, .42, Dk, .38); F.soft(.50, -3.9, .12, .32, Lt, .40); });
  // her eyes: long, tipped up at the outer corner, the lid half lowered
  F.sides(() => { const up = [[1.58, .16], [2.05, .68], [2.85, 1.00], [3.75, 1.06], [4.76, .92]], lo = [[4.76, .92], [4.12, .28], [3.25, -.08], [2.30, -.06], [1.58, .16]]; F.eye(up, lo, 3.10, .52, .70, EYE, .92);
    F.lash('#0b0506', [[1.42, .08], ...up.slice(1, 4), [4.78, .90], [5.46, 1.50]], [[5.46, 1.50], [4.74, 1.38], [3.76, 1.40], [2.84, 1.30], [1.98, .90], [1.42, .08]]); for (const [z, y, dz, dy] of [[4.14, 1.30, .40, .36], [4.52, 1.30, .48, .32]]) F.lash('#0b0506', [[z - .13, y - .06], [z + dz, y + dy]], [[z + dz, y + dy], [z + .13, y - .10]]);
    F.line([[4.78, .90], [4.12, .25], [3.3, -.11]], .085, '#190a09', .85); F.line([[3.3, -.11], [2.35, -.09], [1.60, .13]], .045, '#2e1510', .55); F.line([[1.98, 1.16], [2.84, 1.60], [3.80, 1.70], [4.84, 1.54]], .06, '#2c1210', .55);
    // the brow: soft where it starts, a clean arch, a long fine tail
    F.shape('#24140f', .94, [[1.52, 1.86], [1.70, 2.24], [2.60, 2.72], [3.60, 3.09], [4.35, 3.10], [5.46, 2.44]], [[5.46, 2.44], [4.35, 2.74], [3.60, 2.62], [2.60, 2.20], [1.90, 1.92], [1.52, 1.86]]); F.soft(1.56, 2.02, .30, .30, C.skin, .60); });
  // her mouth: full, the bow of it clear, closed
  const mid = LIP.slice().reverse(), bow = [[-1.98, -4.98], [-1.20, -4.46], [-.40, -4.14], [0, -4.32], [.40, -4.14], [1.20, -4.46], [1.98, -4.98]], low = [[-1.98, -4.98], [-1.36, -5.62], [-.64, -5.98], [0, -6.04], [.64, -5.98], [1.36, -5.62], [1.98, -4.98]];
  F.soft(0, -6.42, 1.2, .34, '#4a2719', .56); F.shape('#8b3f3a', 1, mid, bow); F.shape('#b05a53', 1, mid, low); F.soft(-.42, -5.48, .50, .24, '#e2a098', .70); F.soft(.46, -5.50, .44, .22, '#dd988f', .55); F.sides(() => F.soft(.42, -4.12, .30, .07, Lt, .65)); F.line(mid, .085, '#2a0d0d', .95); for (const z of [2.02, -2.02]) F.soft(z, -4.99, .18, .13, '#331612', .55);
  // a mark on her left cheek, under the silver
  F.soft(-3.95, -1.42, .15, .15, '#24100c', 1); F.soft(-3.95, -1.42, .12, .12, '#24100c', 1);
  return F.done(); }

// ---------- the silver half of her ear ----------
// made to the measure of what was there: the ear's own shape past the cut, its point drawn out finer; a band where it meets her, a wire round its edge
// with thorns on it, a rib up the middle, and vines cut into the plate. Its own axes: g along it, a across it, n out of its face
const AX = { g: nrm([-.643, .483, -.594]), a: nrm([.374, .875, .307]), n: nrm([.668, -.025, -.744]) };
let TIP = null;
function tipShape() { if (TIP) return TIP; const E = M.earPart(M.earShape(-1, EAR, 0, DROP), CUT, 1), O = E.c, P = E.Q, L = [], at = p => { const v = sub(p, O); return [dot(v, AX.g), dot(v, AX.a), dot(v, AX.n)]; }; let len = 0; for (let i = 0; i < P.length; i += 3) { const q = at([P[i], P[i + 1], P[i + 2]]); L.push(q); if (E.T[i / 3] > CUT) len = Math.max(len, q[0]); }
  const draw = g => g + .44 * len * ease((g / len - .30) / .70) ** 1.4, put = (g, a, n) => madd(O, AX.g, g, AX.a, a, AX.n, n), LEN = draw(len);
  // where its two edges are, and how far out its face and its back stand, at each step along it
  const N = 16, lo = [], hi = [], md = []; for (let k = 0; k <= N; k++) { const g = len * k / N; let a0 = 9, a1 = -9, n0 = 0, n1 = 0; L.forEach((q, i) => { if (E.T[i] > CUT - .3 && Math.abs(q[0] - g) < len / N * .8) { if (q[1] < a0) { a0 = q[1]; n0 = q[2]; } if (q[1] > a1) { a1 = q[1]; n1 = q[2]; } } }); if (a0 > a1) { a0 = lo[k - 1][1]; a1 = hi[k - 1][1]; n0 = lo[k - 1][2]; n1 = hi[k - 1][2]; } lo.push([g, a0, n0]); hi.push([g, a1, n1]); md.push([g, (a0 + a1) / 2]); }
  const face = (g, a, s) => { let w = 0, x = 0; L.forEach((q, i) => { if (E.T[i] < CUT - .2) return; const d = (q[0] - g) ** 2 + (q[1] - a) ** 2; if (d > .6) return; const nn = E.N[i * 3] * AX.n[0] + E.N[i * 3 + 1] * AX.n[1] + E.N[i * 3 + 2] * AX.n[2]; if (nn * s < .1) return; const k = Math.exp(-d * 9); w += k; x += q[2] * k; }); return w > 1e-5 ? x / w : 0; };
  return TIP = { E, L, O, len, LEN, draw, put, lo, hi, md, N, face, at }; }
const tip = { tex: tipTex, geo: () => { const S = new Solid(), Q = tipShape(), { E, L, len, LEN, draw, put, lo, hi, md, N } = Q, P = new Float32Array(E.Q.length), edge = g => { const k = cl(g / len, 0, 1) * N, i = Math.min(N - 1, Math.floor(k)), t = k - i; return [lerp(lo[i][1], lo[i + 1][1], t), lerp(hi[i][1], hi[i + 1][1], t), lerp(lo[i][2], lo[i + 1][2], t), lerp(hi[i][2], hi[i + 1][2], t)]; };
    // the plate: a little proud of the ear it follows
    L.forEach(([g, a, n], i) => { const q = madd(put(draw(Math.max(g, -.1)), a, n), [E.N[i * 3], E.N[i * 3 + 1], E.N[i * 3 + 2]], .13); for (let j = 0; j < 3; j++) P[i * 3 + j] = q[j]; }); const c0 = S.c.length / 3; S.add(P, E.N, E.J, C.plate, silver); L.forEach(([g, a], i) => { const [a0, a1] = edge(g); S.u[(c0 + i) * 2] = .02 + .96 * cl((a - a0) / (a1 - a0 || 1), 0, 1); S.u[(c0 + i) * 2 + 1] = .02 + .94 * cl(draw(Math.max(0, g)) / LEN, 0, 1); });
    const wire = (R, r0, r1) => S.path(R, r0, r1, C.plateLt, silver + 1, 0, 6), run = side => { const R = []; for (let k = 0; k <= 12; k++) { const g = len * .985 * k / 12, e = edge(g); R.push(put(draw(g), side ? e[1] + .06 : e[0] - .06, side ? e[3] : e[2])); } return R; };
    const up = run(1), dn = run(0); wire(up, .30, .14); wire(dn, .27, .14);
    // the rib, on its face and its back
    for (const s of [1, -1]) { const R = []; for (let k = 0; k <= 9; k++) { const g = len * (.04 + .88 * k / 9), e = edge(g), a = (e[0] + e[1]) / 2 + .22 * Math.sin(k * 1.05) * (1 - k / 9); R.push(madd(put(draw(g), a, Q.face(g, a, s)), AX.n, s * .22)); } wire(R, .19, .09); }
    // thorns on the upper edge, leaning toward the point; two on the lower
    const thorn = (R, k, out, L0) => { const p = R[k], d = nrm(madd([0, 0, 0], AX.a, out, AX.g, .85)); S.bar(p, madd(p, d, L0), .24, .02, C.plateLt, silver + 1, 0, 6); }; [[3, 1.05], [6, .92], [9, .74]].forEach(([k, l]) => thorn(up, k, 1, l)); [[5, .70], [8, .56]].forEach(([k, l]) => thorn(dn, k, -1, l));
    // its point: a bead, and a needle past it
    { const p = put(LEN * .985, ...(e => [(e[0] + e[1]) / 2, (e[2] + e[3]) / 2])(edge(len))); S.egg(p, mul(AX.g, .42), mul(AX.a, .30), mul(AX.n, .30), C.plateLt, silver + 1, 0, 6, 8); S.bar(p, madd(p, AX.g, 1.9), .20, .02, C.plateLt, silver + 1, 0, 6); }
    // the band: two rolled rings round what is left of her ear, studs between them, and the points of a crown down over the scar and up over the plate
    const e0 = edge(0), am = (e0[0] + e0[1]) / 2, aw = (e0[1] - e0[0]) / 2 + .22, nm = (e0[2] + e0[3]) / 2, oval = (g, k, n = 26) => Array.from({ length: n + 1 }, (_, i) => { const h = i / n * TAU, c = Math.cos(h), s = Math.sin(h), n0 = Q.face(Math.max(.1, g), am + c * aw * .85, s < 0 ? -1 : 1); return put(g, am + c * aw * k, lerp(nm, n0, .8) + s * .42 * k); });
    const B0 = oval(-.78, 1.04), B1 = oval(.16, 1.04), mid = oval(-.31, .98); S.loft([oval(-.74, .98, 26).slice(0, -1), oval(-.31, 1.0, 26).slice(0, -1), oval(.12, .98, 26).slice(0, -1)], C.plate, silver); wire(B0, .24, .24); wire(B1, .24, .24); for (let i = 0; i < 26; i += 2) { const o = nrm(sub(mid[i], put(-.31, am, nm))); S.egg(madd(mid[i], o, .08), mul(AX.g, .24), mul(AX.a, .24), mul(AX.n, .24), i % 4 ? C.plateLt : '#a7c4e6', silver + 1, 0, 5, 6); }
    for (let i = 1; i < 26; i += 2) { const p = B0[i], o = nrm(sub(p, put(-.78, am, nm))), l = i % 4 === 1 ? 1.25 : .7; S.bar(p, madd(p, AX.g, -l, o, .04), .24, .03, C.plateLt, silver + 1, 0, 6); }
    void md; void cross; void add; return S.geo(); } };
// the plate, engraved: a vine up either side of the rib, its leaves bright on a dark ground
function tipTex() { const w = 512, h = 1024, [cv, c] = M.mk(w, h); c.fillStyle = C.plate; c.fillRect(0, 0, w, h); c.lineCap = c.lineJoin = 'round';
  for (const s of [-1, 1]) { const X = x => w / 2 + s * x; // (the sunk ground each side of the rib, narrowing to the point)
    c.fillStyle = C.plateDk; c.beginPath(); c.moveTo(X(26), 60); c.bezierCurveTo(X(120), 30, X(214), 60, X(214), 170); c.bezierCurveTo(X(214), 420, X(170), 640, X(60), 860); c.quadraticCurveTo(X(26), 900, X(26), 820); c.closePath(); c.fill();
    const stem = []; for (let i = 0; i <= 60; i++) { const t = i / 60; stem.push([X(lerp(118, 40, t ** 1.3) + 62 * (1 - t) ** .6 * Math.sin(t * 13)), 78 + t * 760]); } c.strokeStyle = C.plateLt; c.lineWidth = 15; c.beginPath(); stem.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke();
    const leaf = (x, y, a, L, W) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = C.plateLt; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * .35, -W, L, 0); c.quadraticCurveTo(L * .35, W, 0, 0); c.fill(); c.strokeStyle = C.plateDk; c.lineWidth = 3; c.beginPath(); c.moveTo(L * .1, 0); c.lineTo(L * .8, 0); c.stroke(); c.restore(); };
    for (let i = 4; i < 58; i += 6) { const a = stem[i], b = stem[i + 1], t = i / 60, dir = Math.atan2(b[1] - a[1], b[0] - a[0]), o = (i / 6 | 0) % 2 ? 1 : -1; leaf(a[0], a[1], dir + o * 1.0, lerp(96, 46, t), lerp(30, 15, t)); } }
  return M.tex(cv); }

// ---------- her hair: combed straight back from her brow, close to her skull, and long ----------
// a place on it: e how high round to the side its line runs (90 over the crown, 0 along the side of her head), a how far back along that line from her brow
const SK = [-.8, 2.5, 0], SR = [8.45, 8.7, 6.05]; let PT = null;
const far = d => { if (!PT) { const P = Array.from(M.headPts('amri')).concat(Array.from(silverFace().P)), own = M.headPts('amri').length; PT = []; for (let i = 0; i < P.length; i += 3) { if (i < own && P[i] > -2 && P[i + 1] < 9.2 || i >= own && (P[i + 1] < 0 || P[i] < -2)) continue; const v = sub([P[i], P[i + 1], P[i + 2]], SK), l = Math.hypot(...v); PT.push([v[0] / l, v[1] / l, v[2] / l, l]); } } let w = 0, r = 0; for (const q of PT) { const c = 1 - (q[0] * d[0] + q[1] * d[1] + q[2] * d[2]); if (c > .03) continue; const k = Math.exp(-c * 220); w += k; r += q[3] * k; } return w > 1e-6 ? r / w : 0; };
const mer = (e, a, s, up = 0) => { const E = e * D, A = a * D, u = [Math.cos(A), Math.sin(A) * Math.sin(E), Math.sin(A) * Math.cos(E) * s], o = nrm(u.map((v, i) => v / SR[i])), v = u.map((q, i) => q * SR[i]), d = nrm(v); return [madd(SK, d, Math.max(Math.hypot(...v), far(d) + .10), o, up), o]; };
// where her hair starts: a low point over the middle of her brow, back at the temples, down before her ears
const brow = (x, y, z) => Math.max(y - (6.70 - .45 * Math.exp(-z * z / 1.2) - 1.55 * Math.max(0, Math.sqrt((Math.abs(z) - 3.1) ** 2 + .35) + Math.abs(z) - 3.4) / 2), 1.3 - Math.max(0, 2.8 - y) * 1.05 - x), LINE = new Map();
const line = e => { const q = Math.round(e * 2) / 2; if (!LINE.has(q)) { let a = 6, b = 110; for (let i = 0; i < 14; i++) { const m = (a + b) / 2, [p] = mer(q, m, 1); brow(p[0], p[1], p[2]) > 0 ? b = m : a = m; } LINE.set(q, b); } return LINE.get(q); };
// what is combed over her skull: one smooth sheet from her brow and temples to the back of her head, the comb's lines along it
function hair() { const S = new Solid(), R = 20, N = 97, g = new Grid(R, N, { flip: true }), K = [], tone = [C.hair, C.hair2, C.hair, C.hair3, C.hair2, C.hair, C.hair3], P = [];
  for (let c = 0; c < N; c++) { const q = lerp(-16, 196, c / (N - 1)), s = q > 90 ? -1 : 1, e = s > 0 ? q : 180 - q, a0 = line(e) + .28 * Math.sin(c * 2.3) + .22 * Math.sin(c * 5.1), a1 = lerp(120, 166, ease((e + 12) / 62)); for (let r = 0; r < R; r++) { const t = r / (R - 1), [p] = mer(e - 6 * t * t, lerp(a0, a1, t), s, .02 + .99 * ease(t * 3.0) + .45 * Math.sin(Math.PI * t) - .5 * ease((t - .84) / .16) + .065 * Math.cos(c * 1.9) * ease(t * 4)); g.set(r, c, p); P.push(p); K.push(tone[(c * 5 + (c >> 2)) % 7]); } }
  g.done(); const N2 = new Float32Array(R * N * 3); let ix = 0; for (let c = 0; c < N; c++) for (let r = 0; r < R; r++) { const i = (r * N + c) * 3, p = P[ix], o = nrm([0, 1, 2].map(j => (p[j] - SK[j]) / SR[j] ** 2)), m = [g.N[i], g.N[i + 1], g.N[i + 2]], v = nrm([0, 1, 2].map(j => m[j] * .30 + o[j] * .70)); for (let j = 0; j < 3; j++) N2[i + j] = v[j]; ix++; }
  S.add(g.P, N2, g.geo.index.array, C.hair, H + 4); ix = 0; for (let c = 0; c < N; c++) for (let r = 0; r < R; r++) { const l = lin(K[ix++]); for (let j = 0; j < 3; j++) S.c[(r * N + c) * 3 + j] = l[j]; } return S.geo(); }
function tresses() { const L = [], cols = [C.hair, C.hair2, C.hair3]; let n = 0; const add = o => { L.push({ col: cols[n % 3], id: H + (n * 7 + 3) % 30, th: .55, wave: .10, even: .22, ...o }); n++; }, m = (e, a, s, up) => mer(e, a, s, up)[0];
  // over her right shoulder: from her temple back over the ear and behind it, then forward and down on to her breast
  // (each lies a little over the next, the one nearest her face uppermost)
  for (let k = 0; k < 7; k++) { const t = k / 6, e = lerp(40, -4, t), lay = .26 * k, r = 1 - t; add({ w: 1.75, th: .27, h: [m(e, 134, 1, .2), m(e - 3, 150, 1, .70 + lay * .4), [-7.4 + 1.7 * t, lerp(3.2, -.6, t), 4.4 + lay * .95], [-6.7 + 2.7 * t, -3.8, 5.4 + lay * .95], [-4.9 + 3.5 * t, -7.6, 6.1 + lay * .95]],
      b: [[.97, lerp(1.46, .84, t), 2.7 + lay], [.90, lerp(1.30, .63, t), 2.0 + lay], [.78, lerp(1.20, .52, t), 1.2 + lay], [.64, lerp(1.20, .59, t), .9 + lay], [.50, lerp(1.28, .78, t), 1.1 + lay], [[.33, .25, .36, .20, .29, .22, .34][k], lerp(1.40, 1.0, t), 1.6 + lay]], tip: [.55, .42, .60, .45, .50, .40, .56][k] }); }
  // down her back, and behind her left shoulder
  for (let k = 0; k < 13; k++) { const t = k / 12, sd = lerp(-1, .66, t), q = Math.abs(sd), e = 90 - q * 88, s = sd < 0 ? -1 : 1, lay = .30 * (1 - q) + (k % 2 ? .16 : 0), z = sd * 6.3, ph = Math.PI - s * q * (sd < 0 ? 1.0 : .95); add({ w: [1.8, 1.5, 1.9, 1.3][k % 4], th: .26, h: [m(e, lerp(152, 128, q) - [18, 12, 16, 11, 14][k % 5], s, .2), m(e - 4, lerp(160, 146, q), s, .75 + lay), [-9.3 + q * 3.7 - lay, lerp(3.4, .6, q), z * .84], [-9.7 + q * 3.5 - lay, -2, z * .95], [-9.4 + q * 3.3 - lay, -6.4, z]],
      b: [[.97, ph, 3.3 + lay], [.84, ph, 2.1 + lay], [.66, ph, 1.7 + lay], [.46, ph, 1.9 + lay], [[.29, .14, .22, .09, .25, .17, .07, .23, .12, .19, .27, .15, .24][k], ph, 1.8 + lay]], tip: [.60, .42, .54, .36, .50][k % 5] }); }
  return L; }

// ---------- the dress: one dark cloth, painted once ----------
// (her trunk: across, once round her from the middle of her front by her right side; down, from her neck to where her legs begin)
const NECK = 1.067, HEM = -.15, W = 1024, Hh = 512, SEAT = 4, Yu = u => (NECK - u) / (NECK - HEM) * Hh * (1 - SEAT / 30), Xp = ph => ph / TAU * W;
// where the cloth ends over her hip, by how far round she is: high at her side, down to the edge of what hangs before and behind
const cut = ph => { const a = Math.abs(Math.atan2(Math.sin(ph), Math.cos(ph))), f = a < 1.62 ? (a - .42) / 1.18 : (Math.PI - .76 - a) / .72; return lerp(-.17, .165, cl(f, 0, 1) ** (a < 1.62 ? .46 : .72)); };
function bodyTex() { const [cv, c] = M.mk(W, Hh), [mk, m] = M.mk(W, Hh); c.fillStyle = C.cloth; c.fillRect(0, 0, W, Hh); m.fillStyle = '#000'; m.fillRect(0, 0, W, Hh); c.lineCap = c.lineJoin = 'round';
  const spl = (q, Q, go) => { if (go) q.moveTo(...Q[0]); for (let i = 1; i < Q.length - 1; i++) { const a = Q[i], b = Q[i + 1], e = i === Q.length - 2; q.quadraticCurveTo(a[0], a[1], e ? b[0] : (a[0] + b[0]) / 2, e ? b[1] : (a[1] + b[1]) / 2); } }, ln = (Q, w, col, al = 1) => { c.save(); c.globalAlpha = al; c.strokeStyle = col; c.lineWidth = w; c.beginPath(); spl(c, Q, 1); c.stroke(); c.restore(); };
  for (const s of [1, -1]) { const X = x => s > 0 ? x : W - x, P = Q => Q.map(([ph, u]) => [X(Xp(ph)), Yu(u)]);
    // the yoke: from the slit of her collar out under her arm, and the light on it
    const yoke = P([[.02, .925], [.16, .915], [.42, .860], [.80, .775], [1.15, .70], [1.45, .665]]); c.fillStyle = C.clothLt; c.beginPath(); c.moveTo(X(0), 0); c.lineTo(X(Xp(1.45)), 0); c.lineTo(yoke[5][0], yoke[5][1]); spl(c, yoke.slice().reverse()); c.closePath(); c.fill();
    // the panels of its body: a lighter one before, a darker at her side
    c.fillStyle = C.clothLt; c.beginPath(); c.moveTo(X(0), Yu(.545)); spl(c, P([[0, .545], [.35, .555], [.66, .56]])); spl(c, P([[.66, .56], [.56, .42], [.42, .30], [.48, .12], [.60, -.15]])); c.lineTo(X(0), Hh); c.fill(); c.fillStyle = C.clothDk; c.beginPath(); c.moveTo(...P([[1.25, .62]])[0]); spl(c, P([[1.25, .62], [1.18, .42], [1.08, .30], [1.16, .10]])); c.lineTo(...P([[2.0, .10]])[0]); spl(c, P([[2.0, .10], [1.95, .30], [1.9, .45], [1.95, .66]])); c.fill();
    ln(yoke, 5, C.seam); ln(yoke.map(([x, y]) => [x, y - 4]), 1.6, C.edge, .8);
    // under her bust: the seam, its shadow
    c.save(); c.globalAlpha = .60; c.fillStyle = C.seam; c.beginPath(); spl(c, P([[0, .575], [.40, .590], [.85, .585], [1.3, .625]]), 1); spl(c, P([[1.3, .625], [.85, .545], [.40, .530], [0, .535]])); c.fill(); c.restore(); ln(P([[0, .545], [.40, .548], [.85, .560], [1.35, .615]]), 3.4, C.seam); ln(P([[0, .533], [.40, .536], [.85, .548], [1.3, .60]]), 1.4, C.edge, .7);
    ln(P([[.66, .56], [.56, .42], [.42, .30], [.48, .12], [.62, -.10]]), 3, C.seam); ln(P([[1.25, .62], [1.18, .42], [1.08, .30], [1.16, .16]]), 3, C.seam); ln(P([[.80, .775], [.72, .68], [.68, .56]]), 2.6, C.seam, .8); ln(P([[2.3, .95], [2.2, .6], [2.1, .32], [2.2, .10]]), 3, C.seam);
    // drawn in at her hip: folds that start at the top of each opening and fall in toward the middle
    for (const [a, b, d, al] of [[1.50, .150, .80, .9], [1.40, .175, .62, .75], [1.22, .185, .42, .6], [1.0, .19, .24, .45]]) { ln(P([[a, b], [a * .80, b - .085], [lerp(a, d, .62), b - .175], [d, -.15]]), 3.2, C.seam, al); ln(P([[a, b + .012], [a * .80, b - .070], [lerp(a, d, .62), b - .160], [d + .03, -.15]]), 1.8, C.edge, al * .75); } }
  // skin, where it is cut away over her hips, and the rolled edge of it
  for (const [a0, a1] of [[.41, Math.PI - .5], [Math.PI + .5, TAU - .41]]) { const Q = []; for (let i = 0; i <= 80; i++) { const ph = lerp(a0, a1, i / 80); Q.push([Xp(ph), Yu(cut(ph))]); } const area = (q, col) => { q.fillStyle = col; q.beginPath(); q.moveTo(Q[0][0], Hh + 9); for (const p of Q) q.lineTo(...p); q.lineTo(Q[80][0], Hh + 9); q.fill(); }; area(c, C.skin); area(m, '#fff'); c.strokeStyle = m.strokeStyle = C.seam; for (const [q, w, col] of [[c, 9, C.seam], [m, 9, '#000'], [c, 2.4, C.edge]]) { q.strokeStyle = col; q.lineWidth = w; q.lineJoin = 'round'; q.beginPath(); Q.forEach((p, i) => i ? q.lineTo(p[0], p[1] - (w < 3 ? 4 : 0)) : q.moveTo(p[0], p[1] - (w < 3 ? 4 : 0))); q.stroke(); } }
  // closed up her back
  ln([[W / 2, 0], [W / 2, 200], [W / 2, Hh]], 3.5, C.seam); void mk; const I = c.getImageData(0, 0, W, Hh), J = m.getImageData(0, 0, W, Hh).data; for (let i = 0; i < I.data.length; i += 4) I.data[i + 3] = 255 - Math.round(J[i] * .2); c.putImageData(I, 0, 0); return M.tex(cv); }
// a sleeve: a seam round it over the upper arm and one under the elbow, creased at the bend, a narrow hem at her wrist
const sleeveTex = () => { const [cv, c] = M.mk(256, 512); c.fillStyle = C.cloth; c.fillRect(0, 0, 256, 512); c.fillStyle = C.clothLt; c.fillRect(0, 0, 90, 512); c.fillStyle = C.clothDk; c.fillRect(150, 0, 106, 512); c.lineCap = 'round'; const arc = (y, d, w, col, x0 = 0, x1 = 256) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y + d, x1, y); c.stroke(); };
  c.strokeStyle = C.seam; c.lineWidth = 3; c.beginPath(); c.moveTo(150, 0); c.lineTo(150, 512); c.stroke(); arc(196, 26, 4, C.seam); arc(190, 26, 1.6, C.edge); arc(352, -18, 4.5, C.seam); arc(346, -18, 1.8, C.edge); for (const [y, x0, x1] of [[302, 10, 120], [318, 40, 170], [334, 0, 110]]) { arc(y, 14, 3.4, C.seam, x0, x1); arc(y - 5, 14, 1.6, C.edge, x0 + 8, x1 - 12); } c.fillStyle = C.seam; c.fillRect(0, 486, 256, 5); c.fillStyle = C.edge; c.fillRect(0, 480, 256, 2); return M.tex(cv); };
// what hangs before her and behind: across, from her left to her right; down, to the hem
const panelTex = () => { const w = 512, h = 1024, [cv, c] = M.mk(w, h); c.fillStyle = C.cloth; c.fillRect(0, 0, w, h); const fold = (x0, x1, wd, col, al) => { c.globalAlpha = al; c.fillStyle = col; c.beginPath(); c.moveTo(x0 - 3, 0); c.bezierCurveTo(x0, h * .3, x1 - wd * .6, h * .5, x1 - wd, h); c.lineTo(x1 + wd, h); c.bezierCurveTo(x1 + wd * .6, h * .5, x0 + 6, h * .3, x0 + 3, 0); c.fill(); c.globalAlpha = 1; };
  for (const [a, b, wd] of [[70, 96, 26], [205, 214, 34], [330, 318, 26], [440, 418, 22]]) { fold(a, b, wd, C.clothLt, .85); fold(a + 34, b + 52, 17, C.clothDk, .95); } c.fillStyle = C.seam; c.fillRect(0, h - 12, w, 12); c.fillRect(0, 0, 9, h); c.fillRect(w - 9, 0, 9, h); c.fillStyle = C.edge; c.fillRect(0, h - 17, w, 3); c.fillRect(11, 0, 3, h); c.fillRect(w - 14, 0, 3, h); return M.tex(cv); };
// her legs, bare: the knee
const legTex = () => { const [cv, c] = M.mk(128, 256); c.fillStyle = C.skin; c.fillRect(0, 0, 128, 256); c.strokeStyle = C.skinDk; c.lineWidth = 2.5; c.lineCap = 'round'; c.globalAlpha = .55; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(96 + s * 12, 148); c.quadraticCurveTo(96 + s * 15, 160, 96 + s * 5, 167); c.stroke(); } return M.tex(cv); };

// ---------- her hands: black gloves that end at the first joint of each finger ----------
const palm = (S, id, R) => S.loft(R.map(([x, a, b, y]) => Array.from({ length: 12 }, (_, k) => { const q = k / 12 * TAU; return [x, a * Math.sin(q) + (y || 0), b * Math.cos(q)]; })), C.glove, id), finger = (S, id, Q, r0, r1, at) => { const r = i => lerp(r0, r1, i / (Q.length - 1)); S.path(Q.slice(0, at + 1), r0 * 1.10, r(at) * 1.12, C.glove, id, 0, 7); for (let i = at; i < Q.length - 1; i++) S.bar(Q[i], Q[i + 1], r(i), r(i + 1), C.skin, ids.neck, 0, 7); };
function fist(id) { const S = new Solid(); palm(S, id, [[-3.5, 1.42, 1.62], [-2.6, 1.40, 1.60], [-.6, 1.65, 2.0, .2], [1.6, 1.6, 2.25, .3], [2.9, 1.2, 2.1, .3]]); for (let f = 0; f < 4; f++) { const z = 1.68 - f * 1.08, L = [1, 1.05, 1, .85][f]; finger(S, id, [[2.5, .9, z], [4.0 * L + .3, -.2, z], [3.6 * L, -2.1, z], [1.5, -2.5, z], [.9, -1.6, z]], .66, .54, 1); } finger(S, id, [[-.8, -.2, 1.9], [1.0, -1.5, 2.8], [2.7, -2.5, 2.1], [3.3, -2.9, .9]], .76, .56, 1); return S.geo(); }
function openHand(id) { const S = new Solid(); palm(S, id, [[-3.5, 1.50, 1.72], [-2.4, 1.32, 1.62], [0, 1.28, 2.15], [2.2, 1.15, 2.40], [3.7, .92, 2.25]]); for (let f = 0; f < 4; f++) { const z = 1.66 - f * 1.10, L = [.95, 1.04, .99, .84][f], c = .30 + f * .12; finger(S, id, [[2.8, 0, z], [5.3 * L, -.35 - c * .4, z * 1.02], [7.0 * L, -1.3 - c, z * .97], [8.2 * L, -2.6 - c, z * .90]], .70, .46, 1); } finger(S, id, [[-.8, -.2, 1.9], [1.6, -1.0, 3.2], [3.6, -1.7, 3.5], [5.0, -2.3, 3.2]], .84, .54, 1); return S.geo(); }

const HANG = { tex: panelTex, lining: [.082, .064, .072], over: true, cols: 13, flare: .16, sink: .5, damp: .958, folds: [1.9, 12, 0] };
export const SILVER = { name: 'Steeliea', slim: true, half: 150, heel: HEEL, spike: true, bareLegs: true, peau: true, noCuff: true, fineFace: true, hipFit: 7.45, armsDown: true, palmsIn: true, seat: SEAT, glow: [190, 220, 255], eyeGlow: .10,
  col: { cloth: C.cloth, cuff: C.cloth, trim: C.edge, trouser: C.skin, neck: C.skinDk, glove: C.skin, toe: C.shoe, collar: C.clothLt, collarTrim: C.seam, lining: C.lining },
  build: { fem: true, wide: .95, span: .93, stance: 1.02, chest: 1.02, waist: 1.05, hips: 1.18, belly: 1, back: 1, bust: .42, full: 5.8, part: 6.4, perk: .8, neck: .78, shoulder: 1.0, arms: .86, legs: 1.12, square: 1.9,
    // her hips where the cloth leaves them bare: the front of her brought out to meet the thigh, her shoulders carried level to the arm; a thigh that starts inside her
    mould: b => { b[0][2] = 7.0; b[0][3] = 11.9; b[1][2] = 7.4; b[2][2] = 7.0; b[9][3] = 11.5; b[10][3] = 11.3; b[11][3] = 8.3; }, leg: [[0, 5.6, 4.6, 6.0], [.12, 7.3, 7.1, 7.6], [.24, 8.1, 7.8, 8.0], [.45, 7.4, 7.3, 6.9], [.75, 5.0, 5.4, 4.8], [.90, 4.15, 4.6, 4.1], [1.0, 4.05, 4.75, 3.7], [1.10, 3.6, 4.2, 3.7], [1.22, 3.85, 3.5, 4.7], [1.38, 4.0, 3.2, 5.2], [1.55, 3.45, 2.9, 4.5], [1.75, 2.45, 2.3, 3.0], [1.92, 1.95, 2.0, 2.3], [2, 1.95, 2.0, 2.3]],
    hands: 1.0, feet: .92 }, headK: 1.0, hem: HEM, cuffEdge: false, collar: true, collarTall: .95, collarSlit: .46, weapon: null, reach: [4.5, 60], bareFrom: .966, rig: 'crew:noncado', rig2: true, extras: o => [thighRig({ round: 74, second: { at: .22, round: 33, lean: 6, off: 1.62, tip: .92 }, straps: [{ x: 1.55, w: 1.12, buckle: 116 }, { x: 10.1, w: .92, over: true, buckle: 112 }], hang: { at: 54, w: .60, top: .040 } })(o), reel()(o)],
  head, faceTex, face: { lip: LIP, w: 1.90, nose: -2.30, eye: [.45, 3.15], brow: 2.15, chin: -8.0, lines: .5, lipCol: '#a04c46' }, eyeY: .6, hair, tip, tresses, tressRows: 30, bodyTex, sleeveTex, legTex, shoe: id => pump(id, C), fist, openHand,
  skirt: { ...HANG, from: -.44, to: .44, len: 70, flare: -.30, at: ph => -.055 - .03 * Math.cos(ph * 2), out: 1.01 },
  train: { ...HANG, from: Math.PI - .74, to: Math.PI + .74, len: 71, at: -.07, out: 1.01 } };
