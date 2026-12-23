// Orrin, the head chef: the biggest man in the kitchen. A pleated hat, a ginger beard, a double-breasted jacket piped in orange, an apron,
// a butcher's blade.
import * as M from './model.js';
import { Solid, Grid, TAU, cl, lerp, ease, add, sub, mul, nrm, cross, dot, mix, madd } from './shape.js';
import { ids } from './ink.js';
const C = { skin: '#352529', skinDk: '#150e12', jacket: '#16120f', panel: '#1f1a16', piping: '#f0913a', button: '#ff9f45', apron: '#1c1713', apronHi: '#2a221b', trouser: '#15110f', hat: '#d9ceb6', hatDk: '#b3a88f', band: '#a3967b', hair: '#b4682d', hairDk: '#7d4420', beard: '#a85c28', beardDk: '#7c401b', glove: '#120e14', steel: '#8b9bab', steelDk: '#5b6978', edge: '#dfe8ef', gilt: '#b98f45' };
const H = 25;    // (the first of the hair's part numbers: what is shaded as hair, the hat and the beard among it)

// a lock of hair or beard: from its root along d0 bending to d1
const lock = (S, root, d0, d1, L, w, th, color, id) => { const rings = [], N = 7; let p = root.slice(), d = nrm(d0); const s0 = nrm(cross(d, [root[0] * .4 + .1, .3, root[2] * .8 + .01]));
  for (let i = 0; i <= N; i++) { const t = i / N, k = Math.pow(1 - t, .6) * (t < .2 ? lerp(.75, 1, t / .2) : 1), sd = nrm(sub(s0, mul(d, dot(s0, d)))), n = cross(sd, d), a = Math.max(.02, w * k), b = Math.max(.02, th * k); rings.push(Array.from({ length: 8 }, (_, j) => { const q = j / 8 * TAU; return madd(p, sd, a * Math.cos(q), n, b * Math.sin(q)); })); d = nrm(mix(d, nrm(d1), .24)); p = madd(p, d, L / N); }
  S.loft(rings, color, id); };

function head() { return M.head({ face: 'orrin', skin: C.skin, eye: '#ffd9a0', scalp: C.hairDk, ear: [.35, .10], bands: false, brow: [.72, .3, C.hairDk, .5],
  // his beard: the part of the face it grows on lifted off it, cut to its edge by number, and a fringe of locks along the jaw
  more: (S, P, N, I) => { const n = P.length / 3, Q = P.slice(), v = new Float32Array(n), J = [];
    for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = Math.abs(P[i * 3 + 2]), cheek = -1.6 - Math.max(0, x - 1.5) * .52, lip = x > 6 && z < 1.9 && y > -5.7 && y < -4.3 ? -1 : 1, nose = z < 1.7 && x > 7.2 && y > -3.45 ? -1 : 1; v[i] = Math.min(cheek - y, x + 1.2, lip, nose, y + 9.4); const k = .5 + .75 * ease((-4.5 - y) / 3.5); for (let j = 0; j < 3; j++) Q[i * 3 + j] = P[i * 3 + j] + N[i * 3 + j] * k; }
    for (let t = 0; t < I.length; t += 3) if (v[I[t]] > 0 || v[I[t + 1]] > 0 || v[I[t + 2]] > 0) J.push(I[t], I[t + 1], I[t + 2]);
    const c0 = S.c.length / 3; S.add(Q, N, J, C.beard, ids.scalp); for (let i = 0; i < n; i++) S.u[(c0 + i) * 2 + 1] = v[i];
    const r = M.rng(5); let id = 0; for (let k = -6; k <= 6; k++) { const a = k / 6 * 1.45, x = 1.6 + 5.4 * Math.cos(a), z = 5.3 * Math.sin(a); lock(S, [x + .5, -6.8 + 1.1 * Math.abs(Math.sin(a)), z], [.35 * Math.cos(a), -1, .22 * Math.sin(a)], [.05, -1, 0], (6.8 - 3.4 * Math.abs(Math.sin(a))) * (.88 + r() * .25), 1.4, 1.0, k % 2 ? C.beard : '#b56a31', H + (id++ * 5) % 30); }
    for (const s of [1, -1]) lock(S, [8.5, -3.8, .3 * s], [.05, -.22, s], [-.5, -.8, .7 * s], 4.8, .92, .72, '#bb7036', H + 31 + (s > 0 ? 1 : 0)); } }); }

// the hat: a band, then the pleated crown swelling out of it and leaning a little back
function hat() { const S = new Solid(), n = 60, P = 15, up = nrm([-.16, 1, 0]), fx = nrm(cross(up, [0, 0, 1])), fz = [0, 0, 1], o = [-.9, 6.1, 0], ring = (y0, x0, z0, pl) => { const y = y0 > 4.2 ? 4.2 + (y0 - 4.2) * .70 : y0, w1 = y0 > 5 ? .92 : 1, rx = x0 * w1, rz = z0 * w1; return Array.from({ length: n }, (_, k) => { const a = k / n * TAU, w = 1 + pl * Math.cos(a * P); return madd(o, up, y, fx, Math.cos(a) * rx * w, fz, Math.sin(a) * rz * w); }); };
  S.loft([ring(-.6, 9.5, 7.4, 0), ring(0, 9.75, 7.6, 0), ring(4.0, 9.75, 7.6, 0), ring(4.3, 9.4, 7.3, 0)], C.band, H + 34);
  const base = add(o, mul(up, 0)); S.loft([[4.1, 9.0, 7.0, .02], [6.2, 10.4, 8.4, .055], [11, 10.9, 9.0, .06], [17, 11.3, 9.6, .055], [21, 11.7, 10.2, .05], [23.4, 11.2, 9.9, .05], [24.8, 8.6, 7.6, .04], [25.3, 4.0, 3.5, .02]].map(q => ring(...q)), C.hat, H + 35, 0, p => { const q = sub(p, base), h = dot(q, up); if (h > 17.8) return null; const a = Math.atan2(dot(q, fz) / 9, dot(q, fx) / 10.6); return Math.cos(a * P) < -.55 ? C.hatDk : null; });
  // the cropped hair under it, at the sides and behind
  const r = M.rng(9); for (let k = 0; k < 13; k++) { const a = 1.25 + (TAU - 2.5) * k / 12, x = -.9 + 8.0 * Math.cos(a), z = 5.9 * Math.sin(a); lock(S, [x, 5.6, z], [Math.cos(a) * .18, -1, Math.sin(a) * .18], [Math.cos(a) * .1 - .15, -1, 0], (Math.cos(a) < 0 ? 7.6 : 4.4) * (.85 + r() * .25), 1.7, .75, k % 2 ? C.hair : '#a35c27', H + (k * 7) % 30); }
  return S.geo(); }

// the orange kerchief: a roll round his neck, knotted at his throat, its two ends falling on his chest
function kerchief() { const S = new Solid(), n = 22, rings = []; for (let k = 0; k <= n; k++) { const a = .16 + (TAU - .32) * k / n, c = [Math.cos(a) * 5.8 + .3, -.2 + 1.7 * (1 - Math.cos(a)) / 2 - .5 * Math.cos(a), Math.sin(a) * 5.9], out = [Math.cos(a), 0, Math.sin(a)], fat = 1.5 + .25 * Math.sin(k * 2.1); rings.push(Array.from({ length: 9 }, (_, j) => { const q = j / 9 * TAU; return madd(c, out, Math.cos(q) * fat, [0, 1, 0], Math.sin(q) * fat * 1.3); })); }
  S.loft(rings, C.piping, ids.collar); S.egg([7.6, -1.6, 0], [1.7, 0, 0], [0, 1.9, 0], [0, 0, 2.0], C.button, ids.gem);
  for (const s of [1, -1]) S.loft([[7.4, 0, .5, 1.1, .7], [10.2, -2.4, 1.4, 2.1, .65], [12.1, -5.6, 2.3, 2.7, .6], [13.4, -8.8, 2.9, .7, .35]].map(([x, y, z, w, t]) => Array.from({ length: 8 }, (_, j) => { const q = j / 8 * TAU; return [x + Math.sin(q) * t, y - 2, s * (z + Math.cos(q) * w)]; })), s > 0 ? C.piping : '#d97f2f', ids.brow); return S.geo(); }

// the jacket: across, once round him from the middle of his front by his right side; down, from his neck to its hem
function bodyTex() { const W = 1024, Hh = 512, [cv, c] = M.mk(W, Hh); c.fillStyle = C.jacket; c.fillRect(0, 0, W, Hh); const line = (Q, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); Q.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); };
  for (const s of [1, -1]) { const X = x => s > 0 ? x : W - x; c.fillStyle = C.panel; c.beginPath(); c.moveTo(X(0), 0); c.lineTo(X(118), 0); c.lineTo(X(112), 180); c.lineTo(X(96), 360); c.lineTo(X(92), Hh); c.lineTo(X(0), Hh); c.fill();
    if (s > 0) line([[X(112), 30], [X(110), 180], [X(95), 360], [X(90), Hh]], 6, C.piping); else line([[X(112), 30], [X(110), 180], [X(95), 360], [X(90), Hh]], 3, '#2c251f');
    for (let i = 0; i < 5; i++) { c.fillStyle = C.button; c.beginPath(); c.arc(X(72 - i * 3.5), 118 + i * 78, 9.5, 0, TAU); c.fill(); }
    line([[X(212), 50], [X(200), 260], [X(214), Hh]], 4, '#28211b'); line([[X(352), 40], [X(338), 260], [X(350), Hh]], 4, '#28211b'); }
  line([[W - 186, 168], [W - 128, 172]], 6, C.piping); line([[W / 2, 20], [W / 2, Hh]], 4, '#28211b'); line([[0, Hh - 7], [W, Hh - 7]], 13, C.piping);
  // the apron's ties, round behind him to a knot
  c.fillStyle = C.apronHi; c.fillRect(0, 424, W, 26); c.fillRect(W / 2 - 26, 412, 22, 78); c.fillRect(W / 2 + 6, 412, 22, 66); return M.tex(cv); }
function sleeveTex() { const [cv, c] = M.mk(256, 256); c.fillStyle = C.jacket; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#28211b'; c.lineWidth = 3; c.beginPath(); c.moveTo(150, 0); c.lineTo(150, 256); c.stroke(); return M.tex(cv); }
function apronTex() { const [cv, c] = M.mk(512, 512); c.fillStyle = C.apron; c.fillRect(0, 0, 512, 512); c.strokeStyle = C.apronHi; c.lineWidth = 7; c.strokeRect(16, -20, 480, 508); c.lineWidth = 6; c.beginPath(); c.moveTo(120, 170); c.lineTo(120, 330); c.lineTo(392, 330); c.lineTo(392, 170); c.closePath(); c.moveTo(256, 170); c.lineTo(256, 330); c.stroke();
  c.strokeStyle = C.piping; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 505); c.lineTo(512, 505); c.stroke(); c.fillStyle = 'rgba(96,24,14,.55)'; for (const [x, y, r] of [[300, 120, 26], [330, 150, 12], [210, 400, 16], [236, 430, 8]]) { c.beginPath(); c.ellipse(x, y, r, r * .7, .6, 0, TAU); c.fill(); } return M.tex(cv); }

// the butcher's blade: along x from the hand, its broad edge toward +y, the point turned up at its back
function blade() { const S = new Solid(), L = 56, g0 = 4, back = t => 2.2 - 4.2 * Math.sin(t * 1.25) * .55 - 2.2 * t * t, belly = t => t < .76 ? 2.6 + 7.4 * ease(t / .76) ** 1.1 : lerp(10.0, -1.9, ((t - .76) / .24) ** 1.7), rs = [], N = 18;
  for (let i = 0; i <= N; i++) { const t = i / N, x = g0 + t * (L - g0), b = back(t) * -1, e = Math.max(b + .1, belly(t)); rs.push([[x, e, 0], [x, lerp(b, e, .84), .55], [x, lerp(b, e, .12), .95], [x, b, .6], [x, b, -.6], [x, lerp(b, e, .12), -.95], [x, lerp(b, e, .84), -.55]]); }
  S.loft(rs, C.steel, ids.blade, 0, p => { const t = cl((p[0] - g0) / (L - g0), 0, 1), b = -back(t), e = Math.max(b + .1, belly(t)), q = (p[1] - b) / (e - b); return q > .8 ? C.edge : q < .2 ? C.steelDk : null; });
  for (const z of [1, -1]) S.egg([47, 2.4, .45 * z], [1.5, 0, 0], [0, 1.5, 0], [0, 0, .5], '#171b20', ids.hilt);
  S.path([[-9.5, .6, 0], [-5, -.2, 0], [0, .2, 0], [4.2, .4, 0]], 1.75, 1.6, '#2a1b13', ids.hilt); for (const x of [-7.2, -2.6, 2]) S.egg([x, .1, 0], [.75, 0, 0], [0, .75, 0], [0, 0, 1.85], C.gilt, ids.gem); S.egg([-10, 1.2, 0], [1.7, 0, 0], [0, 2.4, 0], [0, 0, 1.7], '#2a1b13', ids.hilt); S.path([[4.2, -3.2, 0], [4.2, 3.6, 0]], 1.15, 1.15, C.steelDk, ids.hilt); return S.geo(); }
// its scabbard: x from the mouth to the point
function scab() { const S = new Solid(), L = 52, ring = (x, w, t) => Array.from({ length: 10 }, (_, k) => { const a = k / 10 * TAU; return [x, Math.cos(a) * w, Math.sin(a) * t]; });
  S.loft([ring(0, 3.9, 1.7), ring(10, 4.2, 1.7), ring(34, 4.6, 1.6), ring(46, 3.4, 1.4), ring(L, .6, .6)], '#17120e', ids.shoeR, 0, p => p[0] > 45 ? C.gilt : null); S.loft([ring(-1, 4.5, 2.3), ring(4, 4.5, 2.3)], C.gilt, ids.hilt); S.loft([ring(21, 4.9, 2.1), ring(23.6, 4.9, 2.1)], C.gilt, ids.hilt);
  for (const z of [1.75, -1.75]) S.path([[6, 0, z], [40, 0, z * .92]], .32, .28, C.piping, ids.gem, 0, 5); return S.geo(); }
void Grid;
export const ORRIN = {
  name: 'Orrin', half: 165, col: { cloth: C.jacket, cuff: '#1d1814', trim: C.piping, trouser: C.trouser, neck: C.skinDk, glove: C.glove, toe: '#3a2c1c' }, glow: [255, 170, 90],
  build: { wide: 1.236, span: 1.10, stance: 1.35, chest: 1.12, waist: 1.24, hips: 1.10, belly: 1.62, back: 1.08, neck: 1.3, shoulder: 1.22, arms: 1.46, legs: 1.24, hands: 1.2, feet: 1.12 }, headK: 1.03, hem: -.17, cuffEdge: false, collar: false, weapon: 'sword',
  head, hair: hat, bodyTex, sleeveTex, blade, scab, neckwear: kerchief,
  skirt: { tex: apronTex, lining: [.10, .085, .07], from: -1.45, to: 1.45, cols: 17, len: 44, flare: .34, over: true, at: -.04, out: 1.07 } };
