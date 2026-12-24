// Odile, a line cook, quick with a knife: low and light on her feet. A yellow bandana over cropped hair, a yellow scarf, a dark shirt with its
// sleeves rolled, a short apron, a chef's knife with a hammered black back.
import * as M from './model.js';
import { Solid, TAU, lerp, ease, nrm, madd, cross } from './shape.js';
import { ids } from './ink.js';
import { H, lock, skull, kerchief, scabbard, apronTex, sleeveTex, singleEdge } from './wardrobe.js';
const C = { skin: '#40303a', skinDk: '#171016', shirt: '#17130f', shirt2: '#211b15', line: '#2c251c', yellow: '#f2cf55', yellowDk: '#c0992f', stitch: '#8f7a34', trouser: '#15120e', hair: '#4a3524', hairDk: '#2b1e13', hairHi: '#6b4d33', apron: '#1e1a15', seam: '#30281e', brass: '#c9ab42' };
const D = Math.PI / 180;
// the bandana's edge: over her brow in front, down behind her ears to the nape
const BAND = (x, y) => y - lerp(5.2, -.4, ease((5.5 - x) / 13.5));
const head = () => M.head({ face: 'odile', skin: C.skin, eye: '#fff3bf', scalp: C.hairDk, ear: [.85, .20], bands: false, brow: [.34, .1, '#1c120c', .1], mouth: -4.72, eyeK: 1.14,
  more: (S, P, N, I) => { const n = P.length / 3, Q = P.slice(), v = new Float32Array(n), J = []; for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1]; v[i] = BAND(x, y); const k = 1.05 + .35 * Math.max(0, Math.min(1, v[i] / 4)) + .22 * Math.sin(v[i] * 1.5 + x * .5); for (let j = 0; j < 3; j++) Q[i * 3 + j] = P[i * 3 + j] + N[i * 3 + j] * k; }
    for (let t = 0; t < I.length; t += 3) if (v[I[t]] > 0 || v[I[t + 1]] > 0 || v[I[t + 2]] > 0) J.push(I[t], I[t + 1], I[t + 2]); const c0 = S.c.length / 3; S.add(Q, N, J, C.yellow, ids.scalp); const dk = [.753, .60, .184]; for (let i = 0; i < n; i++) { S.u[(c0 + i) * 2 + 1] = v[i]; if (v[i] < 1.1) for (let j = 0; j < 3; j++) S.c[(c0 + i) * 3 + j] = dk[j]; }
    // the lips, a shade warmer than her skin
    for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = Math.abs(P[i * 3 + 2]); if (x > 6.4 && z < 1.7 - Math.abs(y + 4.72) * .7 && y > -5.7 && y < -4.0) { S.c[i * 3] = Math.min(1, S.c[i * 3] * 1.45); S.c[i * 3 + 1] *= .9; } } } });
function hair() { const S = new Solid(), r = M.rng(21); let n = 0; const col = () => [C.hair, C.hairDk, C.hairHi][n % 3];
  // cropped, showing under the bandana: at the nape, before her ears, and a fringe that has got out over her brow
  for (let k = 0; k < 15; k++) { const a = 1.75 + (TAU - 3.5) * k / 14, x = -.9 + 8.1 * Math.cos(a), z = 5.85 * Math.sin(a), y = lerp(5.2, -.4, ease((5.5 - x) / 13.5)) + 1.2; lock(S, [x, y, z], [Math.cos(a) * .25, -1, Math.sin(a) * .25], [Math.cos(a) * .35 - .1, -1, Math.sin(a) * .2], (Math.cos(a) < -.3 ? 6.6 : 5.2) * (.8 + r() * .4), 1.5, .7, col(), H + (n * 7) % 30); n++; }
  for (const s of [1, -1]) { lock(S, [3.6, 5.2, 5.1 * s], [.2, -1, .15 * s], [.28, -1, -.02 * s], 8.6, 1.15, .5, col(), H + (n * 7) % 30); n++; }
  for (const [z, L, d] of [[1.6, 5.2, .5], [3.0, 6.0, .7], [.2, 4.2, .25], [-1.6, 4.0, -.4]]) { lock(S, [7.2 - Math.abs(z) * .3, 5.9, z], [.75, -.35, d * .5], [.12, -1, d], L, 1.0, .42, col(), H + (n * 7) % 30); n++; }
  // the bandana's knot behind, and its two tails
  const [k0] = skull(168 * D, 0); S.egg(madd(k0, [-1, 0, 0], 1.0), [1.6, 0, 0], [0, 1.5, 0], [0, 0, 1.9], C.yellow, H + 34);
  for (const [z, dy, L] of [[.9, -.75, 8.5], [-1.0, -.35, 7.4]]) { const p = madd(k0, [-1, 0, 0], 1.6), d = nrm([-1, dy, z * .5]), w = nrm(cross(d, [0, .3, 1])); void w; S.loft([[0, .8, .5], [.35, 1.7, .42], [.75, 2.0, .34], [1, .5, .2]].map(([t, a, b]) => { const c = madd(p, d, t * L, [0, -1, 0], t * t * 2.4); return Array.from({ length: 8 }, (_, j) => { const q = j / 8 * TAU; return madd(c, [.25, 1, 0], Math.cos(q) * a, [0, 0, 1], Math.sin(q) * b); }); }), z > 0 ? C.yellow : C.yellowDk, H + 35 + (z > 0 ? 0 : 1)); }
  return S.geo(); }
function bodyTex() { const W = 1024, Hh = 512, [cv, c] = M.mk(W, Hh); c.fillStyle = C.shirt; c.fillRect(0, 0, W, Hh); const line = (Q, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); Q.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); };
  for (const s of [1, -1]) { const X = x => s > 0 ? x : W - x; c.fillStyle = C.shirt2; c.beginPath(); c.moveTo(X(0), 0); c.lineTo(X(34), 0); c.lineTo(X(34), Hh); c.lineTo(X(0), Hh); c.fill();
    // the open collar, the pocket with a pen in it, the seams that take the shirt in at her waist
    c.fillStyle = C.shirt2; c.beginPath(); c.moveTo(X(30), 0); c.lineTo(X(128), 22); c.lineTo(X(112), 104); c.lineTo(X(40), 58); c.fill(); line([[X(128), 24], [X(112), 104], [X(40), 58]], 4, C.stitch);
    line([[X(150), 210], [X(128), 330], [X(152), Hh]], 4, C.line); line([[X(262), 40], [X(244), 300], [X(262), Hh]], 4, C.line); line([[X(374), 60], [X(354), 320], [X(372), Hh]], 4, C.line); }
  line([[34, 40], [34, Hh]], 4, C.stitch); for (let i = 0; i < 6; i++) { c.fillStyle = C.brass; for (const x of [0, W]) { c.beginPath(); c.arc(x, 96 + i * 66, 7.5, 0, TAU); c.fill(); } }
  line([[W - 206, 176], [W - 126, 180], [W - 128, 246], [W - 204, 242], [W - 206, 176]], 4, C.line); line([[W - 176, 160], [W - 176, 200]], 7, C.yellow);
  line([[0, Hh - 6], [W, Hh - 6]], 6, C.stitch); c.fillStyle = C.seam; c.fillRect(W / 2 - 210, 420, 420, 20); c.fillRect(W / 2 - 22, 412, 18, 74); c.fillRect(W / 2 + 6, 412, 18, 62); return M.tex(cv); }
// the chef's knife, Eighty-Six: a deep heel, a belly that rocks, the black of the forge left on its back
const EDGE = t => t < .42 ? lerp(4.0, 3.7, t / .42) : -.45 + 4.15 * Math.max(0, Math.cos((t - .42) / .58 * Math.PI / 2)) ** .75, BACK = t => -2.2 + .75 * t ** 1.6 + (t > .86 ? (t - .86) / .14 * .8 : 0);
function blade() { const S = new Solid(); singleEdge(S, { x0: 2.6, x1: 27.6, edge: EDGE, back: BACK, thick: .62, steel: '#c2cad3', dark: '#262a31', bright: '#f4f7fa', darkTo: .46, brightFrom: .8, n: 20 });
  S.path([[1.4, .4, 0], [2.6, .4, 0]], 2.0, 2.0, C.brass, ids.gem); S.path([[1.2, 0, 0], [-6.4, 0, 0]], 1.55, 1.5, '#17151a', ids.hilt); for (const x of [-6.6, -3.2]) S.path([[x, 0, 0], [x + .5, 0, 0]], 1.75, 1.75, C.yellow, ids.gem); return S.geo(); }
export const ODILE = {
  name: 'Odile', half: 130, col: { cloth: C.shirt2, cuff: C.shirt2, trim: C.stitch, trouser: C.trouser, neck: C.skinDk, glove: C.skin, toe: '#2a2318' }, glow: [255, 225, 120],
  build: { wide: .88, span: .98, stance: 1.02, chest: .96, waist: .86, hips: 1.10, belly: 1, back: 1, bust: .20, full: 3.4, neck: .86, shoulder: .92, arms: .86, legs: 1.0, hands: .92, feet: .94 }, headK: 1.06, hem: -.17, cuffEdge: false, collar: false, bare: true, weapon: 'dagger',
  head, hair, bodyTex, sleeveTex: sleeveTex(C.shirt, C.line), blade, reach: [2.6, 27.6], neckwear: () => kerchief({ col: C.yellow, dark: C.yellowDk, knot: '#f8dc74', fat: .95, other: .62 }), scab: () => scabbard({ L: 29, w: 3.7, t: 1.3, body: '#141217', metal: '#c09a3a', line: C.yellow }), scabDir: [-.34, -.93, -.10],
  skirt: { tex: apronTex({ cloth: C.apron, seam: C.seam, hem: C.stitch, stains: [[180, 140, 16], [200, 160, 7]] }), lining: [.11, .095, .075], from: -1.45, to: 1.45, cols: 17, len: 33, flare: .42, over: true, at: -.01, out: 1.14 } };
