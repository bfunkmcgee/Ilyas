// The ordinary men: waiters, cooks, street hands, guards. The game rolls each one's clothes, head and build from his seed (crewSpec,
// sk_castui.js); here the same roll is read and the man it describes is put together on the shared body, so every one of them is in 3D.
import * as M from './model.js';
import { Solid, TAU, cl, lerp, ease, nrm, cross, madd } from './shape.js';
import { H, lock, strand, skull, apronTex, sleeveTex, legTex, hemTex } from './wardrobe.js';
import { ids } from './ink.js';
const D = Math.PI / 180, SKIN = '#3b2b24', SKINDK = '#1a120e';
const TOPS = new Set(['blazer', 'suit', 'chef', 'shirt', 'waistcoat']), HATS = new Set(['seccap', 'flatcap', 'skullcap', 'bandana', null, undefined]), HAIRS = new Set(['crop', 'sidepart', 'curly', 'bald']);
const ROOMS = new Set(['dining', 'kitchen', 'street', 'lobby']);   // (the road's people have hats and coats of their own, still to make)
export const crewOK = sp => !!sp && sp.race === 'human' && ROOMS.has(sp.room) && TOPS.has(sp.outfit.top) && HATS.has(sp.head.hat) && HAIRS.has(sp.head.hair);

// ---------- the head ----------
const FACES = { human: 'plain', flat: 'flat', round: 'round', gaunt: 'gaunt' };
// where his beard grows, as a number: above nothing, inside it (the same face under every one, so the same places)
const CHEEK = (x, y, z, k = 1.6) => -k - Math.max(0, x - 1.5) * .52 - y, LIP = (x, y, z) => x > 6 && z < 1.9 && y > -5.7 && y < -4.35 ? -1 : 1, NOSE = (x, y, z) => z < 1.7 && x > 7.2 && y > -3.45 ? -1 : 1;
const BEARD = { full: [(x, y, z) => Math.min(CHEEK(x, y, z), x + 1.2, LIP(x, y, z), NOSE(x, y, z), y + 9.4), y => .5 + 1.25 * ease((-4.6 - y) / 3)], short: [(x, y, z) => Math.min(CHEEK(x, y, z, 2.3), x + 1.0, LIP(x, y, z), NOSE(x, y, z), y + 9.2), () => .34],
  goatee: [(x, y, z) => Math.min(CHEEK(x, y, z), x - 3.2, 2.9 - z, LIP(x, y, z), NOSE(x, y, z), y + 9.4), y => .45 + .9 * ease((-5.6 - y) / 2)], chops: [(x, y, z) => Math.min(4.4 - y, x + 1.6, 4.6 - x + (y < -1 ? 1.4 : 0), z - 3.2, y + 8.2), () => .5], stache: [(x, y, z) => Math.min(2.7 - z, -3.3 - z * .32 - y, y + 4.75 + z * .18, x - 5), () => .62] };
function grow(S, P, N, I, [v0, off], col) { const n = P.length / 3, Q = P.slice(), v = new Float32Array(n), J = []; for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = Math.abs(P[i * 3 + 2]); v[i] = v0(x, y, z); const k = off(y); for (let j = 0; j < 3; j++) Q[i * 3 + j] += N[i * 3 + j] * k; }
  for (let t = 0; t < I.length; t += 3) if (v[I[t]] > 0 || v[I[t + 1]] > 0 || v[I[t + 2]] > 0) J.push(I[t], I[t + 1], I[t + 2]); const c0 = S.c.length / 3; S.add(Q, N, J, col, ids.scalp); for (let i = 0; i < n; i++) S.u[(c0 + i) * 2 + 1] = v[i]; }
const BAND = (x, y) => y - lerp(5.0, -.2, ease((5.5 - x) / 13.5));   // (a bandana's edge: over the brow, down behind the ears)
const bareTop = (x, y, z) => Math.min(y + 4.6 - Math.max(0, x + 2) * 1.5, 4.6 + .25 * z - y, 4.4 - x);
function head(sp) { const h = sp.head, c = sp.col; return M.head({ face: FACES[h.skull] || 'plain', man: true, skin: SKIN, eye: '#a7afbb', scalp: c.hair, ear: [0, 0], bands: false, brow: [.52, .2, c.hairShade, .16], eyeK: .82, hairline: h.hair === 'bald' ? bareTop : null,
  more: (S, P, N, I) => { if (h.hat === 'bandana') { grow(S, P, N, I, [BAND, y => 1.0 + .2 * Math.sin(y * 1.5)], c.hat); } if (h.beard && BEARD[h.beard]) grow(S, P, N, I, BEARD[h.beard], c.beard); if (h.moustache || h.beard === 'goatee') grow(S, P, N, I, BEARD.stache, c.beard); } }); }
// a cap: a band round his head, a crown puffed out over it, a peak. o: colours, how high, how far out, how long the peak
function cap(S, o) { const up = nrm([o.back ?? -.12, 1, 0]), fx = nrm(cross(up, [0, 0, 1])), fz = [0, 0, 1], O = [-.35, 0, 0], n = 28, ring = (y, rx, rz, dx = 0) => Array.from({ length: n }, (_, k) => { const a = k / n * TAU; return madd(O, up, y, fx, Math.cos(a) * rx + dx, fz, Math.sin(a) * rz); }), y0 = o.y0 ?? 4.6, R = 9.7, Z = 7.0;
  if (o.band) S.loft([ring(y0 - .5, R, Z), ring(y0, R + .25, Z + .25), ring(y0 + 1.9, R + .2, Z + .2), ring(y0 + 2.2, R - .3, Z - .3)], o.band, H + 34);
  S.loft([0, .1, .24, .42, .62, .8, .93, 1].map(t => { const a = t * Math.PI / 2, r = Math.max(.04, Math.cos(a) ** .62) * (1 + o.puff * Math.sin(Math.PI * Math.min(1, t * 1.35 + .1))); return ring(y0 + (o.band ? 1.7 : 0) + o.h * Math.sin(a), R * r, Z * r, (o.fwd || 0) * Math.sin(Math.PI * t) + (o.fwd || 0) * .4 * t); }), o.col, H + 35);
  if (o.peak) { const q = 1.12, m = 12; S.loft(Array.from({ length: m + 1 }, (_, i) => { const a = lerp(-q, q, i / m), L = o.peak * Math.cos(a / q * 1.45) ** .55, i0 = [Math.cos(a) * (R - .4), Math.sin(a) * (Z - .2)], o0 = [Math.cos(a) * R + L, Math.sin(a) * (Z + .4)], P = (p, y) => madd(O, up, y, fx, p[0], fz, p[1]); return [P(i0, y0 + .55), P(o0, y0 - .1 - L * .20), P(o0, y0 - .5 - L * .20), P(i0, y0 - .1)]; }), o.peakCol || o.col, H + 36); }
  if (o.badge) S.egg(madd(O, up, y0 + 3.6, fx, R + 1.0), [.6, 0, 0], [0, 1.3, 0], [0, 0, 1.1], o.badge, ids.gem);
  if (o.button) S.egg(madd(O, up, y0 + o.h + .1, fx, (o.fwd || 0) * .4), [.8, 0, 0], [0, .45, 0], [0, 0, .8], o.button, H + 34); }
function hair(sp, seed) { const S = new Solid(), h = sp.head, c = sp.col, r = M.rng(seed * 31 + 7), hi = c.hairHi, col = k => [c.hair, c.hairShade, c.hair, mixHex(c.hair, hi, .35)][k % 4]; let n = 0; const id = () => H + (n++ * 7) % 30;
  const under = (len = 4.2) => { for (let k = 0; k < 11; k++) { const a = 1.9 + (TAU - 3.8) * k / 10, x = -.9 + 8.0 * Math.cos(a), z = 5.8 * Math.sin(a); lock(S, [x, 2.4, z], [Math.cos(a) * .15, -1, Math.sin(a) * .15], [Math.cos(a) * .05, -1, 0], len * (.8 + r() * .4), 1.5, .5, col(k), id()); } };
  if (h.hat === 'seccap') { under(3.4); cap(S, { col: c.hat, band: c.hatShade, h: 6.6, puff: .16, peak: 5.6, peakCol: '#10131a', badge: c.badge || '#c9d0dc', fwd: .4 }); }
  else if (h.hat === 'flatcap') { under(3.8); cap(S, { col: c.hat, h: 7.2, y0: 4.9, puff: .24, peak: 3.8, peakCol: c.hatShade, fwd: 1.5, back: -.10, button: c.hatShade }); }
  else if (h.hat === 'skullcap') { under(3.4); cap(S, { col: c.hat, band: c.hatShade, h: 6.0, y0: 4.9, puff: .02 }); }
  else if (h.hat === 'bandana') { under(3); const [k0] = skull(168 * D, 0); S.egg(madd(k0, [-1, 0, 0], .9), [1.5, 0, 0], [0, 1.4, 0], [0, 0, 1.8], c.hat, H + 34); for (const s of [1, -1]) lock(S, madd(k0, [-1, 0, 0], 1.3), [-1, -.5, .5 * s], [-.25, -1, .1 * s], 7, 1.6, .4, s > 0 ? c.hat : c.hatShade, H + 35); }
  else if (h.hair === 'curly') { for (let i = 0; i < 74; i++) { const y = 1 - i / 74 * 1.25, a = i * 2.39996, q = Math.sqrt(Math.max(0, 1 - y * y)), th = Math.atan2(y, Math.cos(a) * q), ps = Math.asin(cl(Math.sin(a) * q, -1, 1)), [p, out] = skull(th, ps); if (p[0] > 5.6 && p[1] < 6.8 || p[0] > -.5 && p[1] < 3.2) continue; const k = 1.75 + r() * .7; S.egg(madd(p, out, .5), [k, 0, 0], [0, k, 0], [0, 0, k], col(i), id(), 0, 5, 8); } }
  else if (h.hair === 'sidepart') { const p0 = 24, row = (th, a, b, w) => { const Q = []; for (let i = 0; i <= 8; i++) { const t = i / 8, [p, out] = skull((th + 9 * t * (b > a ? -1 : 1) * .4 + 14 * t) * D, lerp(a, b, t) * D); Q.push([madd(p, out, .75 + .7 * Math.sin(Math.PI * Math.min(1, t * 1.3)) * (th < 70 ? 1.3 : .7)), out]); } strand(S, Q, w, .75, col(n), id()); };
    for (let th = 44; th < 116; th += 10) { row(th, p0 - 2, -78, 2.1); row(th, p0 + 2, 76, 2.0); }
    for (const ps of [0, 15, -15, 30, -30, 45, -45, 60, -60]) { const Q = []; for (let i = 0; i <= 8; i++) { const [p, out] = skull(lerp(104 + Math.abs(ps) * .2, 208, i / 8) * D, ps * (1 - .15 * i / 8) * D); Q.push([madd(p, out, .75), out]); } strand(S, Q, 2.0, .6, col(n), id()); } }
  else if (h.hair === 'crop') { for (let th = 48; th < 205; th += 13) for (const ps of [0, 17, -17, 34, -34, 51, -51]) { const [p, out] = skull((th + (r() - .5) * 8) * D, (ps + (r() - .5) * 6) * D), bk = [-Math.sin(th * D) * .9, Math.cos(th * D), 0]; lock(S, madd(p, out, -.3), madd(bk, out, .55), madd(bk, out, .1), 3.4 + r() * 1.4, 1.5, .55, col(n), id()); } under(3.6); }
  return S.geo(); }
const mixHex = (a, b, t) => { const q = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = q(a), B = q(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], t)).toString(16).padStart(2, '0')).join(''); };

// ---------- the clothes ----------
// across, once round him from the middle of his front by his right side; down, from his neck to its hem
function bodyTex(sp) { const W = 1024, Hh = 512, [cv, c] = M.mk(W / 2, Hh / 2), o = sp.outfit, k = sp.col; c.scale(.5, .5); const line = (Q, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); Q.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); }, poly = (Q, col) => { c.fillStyle = col; c.beginPath(); Q.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.fill(); }, dot = (x, y, r, col) => { c.fillStyle = col; for (const q of [x, x + W, x - W]) { c.beginPath(); c.arc(q, y, r, 0, TAU); c.fill(); } };
  const jacket = o.top === 'blazer' || o.top === 'suit', base = jacket ? k.suit : o.top === 'chef' ? k.chef : o.top === 'waistcoat' ? k.vest : k.shirt, seam = mixHex(base, '#000000', .4), lit = mixHex(base, '#ffffff', .12); c.fillStyle = base; c.fillRect(0, 0, W, Hh);
  line([[W / 2, 30], [W / 2, Hh]], 4, seam);
  for (const s of [1, -1]) { const X = x => s > 0 ? x : W - x, P = Q => Q.map(([x, y]) => [X(x), y]); line(P([[250, 40], [238, 260], [250, Hh]]), 4, seam); if (jacket || o.top === 'chef') line(P([[372, 60], [356, 300], [368, Hh]]), 4, seam);
    if (jacket) { const deep = o.neck === 'turtle' ? 235 : 275; poly(P([[0, 0], [74, 0], [40, deep * .6], [0, deep]]), k.shirt); poly(P([[70, 0], [150, 0], [134, 92], [104, 98], [116, 118], [18, deep + 26], [0, deep + 6]]), k.lapel || lit); line(P([[150, 0], [134, 92], [104, 98], [116, 118], [18, deep + 26]]), 3, seam); line(P([[172, 396], [262, 388]]), 11, lit); line(P([[172, 402], [262, 394]]), 3, seam); }
    if (o.top === 'waistcoat') { poly(P([[0, 0], [150, 0], [112, 130], [0, 268]]), k.shirt); line(P([[152, 0], [114, 132], [2, 272]]), 5, lit); line(P([[108, 350], [178, 342]]), 5, seam); poly(P([[0, Hh], [0, Hh - 6], [70, Hh - 24], [150, Hh - 4], [150, Hh]]), k.trouser); }
    if (o.top === 'chef') { poly(P([[0, 0], [122, 0], [112, 200], [100, Hh], [0, Hh]]), k.chefPanel || lit); line(P([[118, 20], [112, 200], [100, Hh]]), 4, seam); for (let i = 0; i < 5; i++) dot(X(74 - i * 3), 110 + i * 78, 8, mixHex(base, '#000000', .55)); }
    if (o.top === 'shirt') { line(P([[14, 60], [14, Hh]]), 3, seam); poly(P([[14, 0], [120, 0], [96, 84], [30, 44]]), lit); line(P([[120, 0], [96, 84], [30, 44]]), 3, seam); }
    if (o.braces) { line(P([[150, 0], [118, 260], [122, Hh]]), 17, k.braces); line([[W / 2 + s * 86, 0], [W / 2 + s * 30, 300], [W / 2 + s * 64, Hh]], 17, k.braces); }
    if (o.lanyard) { line(P([[88, 0], [40, 190], [3, 296]]), 7, k.lanyard || '#9aa3b3'); poly(P([[0, 292], [17, 292], [17, 350], [0, 350]]), k.badge || '#c9d0dc'); poly(P([[0, 306], [10, 306], [10, 326], [0, 326]]), '#3a4150'); } }
  if (o.tie === 'tie') { for (const x of [0, W]) { c.fillStyle = k.tie; c.beginPath(); c.moveTo(x - 15, 18); c.lineTo(x + 15, 18); c.lineTo(x + 24, 250); c.lineTo(x, 288); c.lineTo(x - 24, 250); c.fill(); } }
  if (jacket) for (const y of [318, 392]) dot(20, y, 9, k.button || '#6f6656'); if (o.top === 'waistcoat') for (let i = 0; i < 4; i++) dot(6, 296 + i * 50, 7, k.button || '#6f6656'); if (o.top === 'shirt') for (let i = 0; i < 5; i++) dot(0, 96 + i * 78, 6, seam);
  if (o.top === 'shirt') { c.fillStyle = k.belt || '#120f0c'; c.fillRect(0, Hh - 40, W, 40); c.fillStyle = '#7a6c50'; for (const x of [0, W]) c.fillRect(x - 17, Hh - 38, 34, 34); } else line([[0, Hh - 5], [W, Hh - 5]], 7, seam);
  if (o.apron) { c.fillStyle = mixHex(k.apron, '#ffffff', .1); c.fillRect(0, Hh - 78, W, 22); c.fillRect(W / 2 - 24, Hh - 86, 18, 78); c.fillRect(W / 2 + 6, Hh - 86, 18, 64); }
  return M.tex(cv); }
// a bow tie, at the throat
function bow(col) { const S = new Solid(); for (const s of [1, -1]) S.loft([[.2, .5, .5], [1.4, 1.1, .6], [3.0, 1.7, .5], [3.5, 1.4, .3]].map(([z, h, t]) => Array.from({ length: 8 }, (_, j) => { const q = j / 8 * TAU; return [6.7 - z * .22 + Math.cos(q) * t, -1.2 + Math.sin(q) * h, s * z]; })), col, ids.gem); S.egg([6.9, -1.2, 0], [.8, 0, 0], [0, .8, 0], [0, 0, .7], col, ids.brow); return S.geo(); }

const q3 = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
const KITS = new WeakMap();
// sp: what the game rolled for him; F: the man, for his bulk
export function crewKit(sp, F) { let K = KITS.get(sp); if (K) return K; const q = sp.shape || {}, o = sp.outfit, c = sp.col, seed = F.seed || F.idx || 1, bulk = F.body.bulk || 1.1, g = k => q[k] ?? 1, jacket = o.top === 'blazer' || o.top === 'suit', rolled = o.sleeves === 'rolled', cloth = jacket ? c.suit : o.top === 'chef' ? c.chef : c.sleeve || c.shirt, trim = jacket ? c.shirt : mixHex(cloth, '#ffffff', .15);
  K = { name: 'crew', half: 130, col: { cloth, cuff: cloth, trim, trouser: c.trouser, neck: SKINDK, glove: SKIN, toe: '#2b241c', collar: o.top === 'chef' ? c.chefPanel || c.chef : c.shirt, collarTrim: mixHex(o.top === 'chef' ? c.chef : c.shirt, '#ffffff', .12), boot: '#14100d' }, glow: null,
    build: { wide: .68 + .36 * bulk, span: 1.0, stance: 1.08, chest: g('chest') * 1.02, waist: g('waist') * 1.04, hips: g('hips') * 1.0, belly: g('belly'), back: g('back'), neck: g('neck') * 1.05, shoulder: g('shoulder'), arms: g('arms') * (.8 + .22 * bulk), legs: g('legs') * (.84 + .16 * bulk), hands: g('hands') * 1.02, feet: 1.04 },
    headK: (sp.head.scale || 1) * 1.02, hem: o.top === 'shirt' ? -.05 : o.top === 'waistcoat' ? -.10 : jacket ? -.04 : -.10, cuffEdge: false, collar: true, bare: rolled, skinHands: true, boots: !!o.boots, crew: true, weapon: null, reach: [4, 40], bodyTex: () => bodyTex(sp), sleeveTex: sleeveTex(cloth, mixHex(cloth, '#000000', .35)), head: () => head(sp), hair: () => hair(sp, seed) };
  K.legTex = legTex({ cloth: c.trouser, seam: mixHex(c.trouser, '#000000', .45), stripe: sp.room === 'lobby' ? mixHex(c.trouser, '#ffffff', .16) : null, boot: o.boots ? '#120e0c' : null, top: '#3a3026' });
  if (o.tie === 'bow') K.neckwear = () => bow(c.tie);
  if (o.apron) K.skirt = { tex: apronTex({ cloth: c.apron, seam: mixHex(c.apron, '#ffffff', .12), stains: sp.room === 'kitchen' ? [[180, 120, 22], [214, 150, 10], [330, 390, 15]] : [], pocket: sp.room === 'kitchen' }), lining: [.09, .08, .07], from: -1.45, to: 1.45, cols: 15, len: o.apron.len * .98, flare: .36, over: true, at: -.01, out: 1.08 };
  else if (jacket || o.top === 'chef') K.skirt = { tex: hemTex(cloth, mixHex(cloth, '#000000', .35), mixHex(cloth, '#000000', .3)), lining: q3(mixHex(cloth, '#000000', .45)), from: .05, to: TAU - .05, cols: 21, len: 17, flare: .34, over: true, at: .03, out: 1.035 };
  KITS.set(sp, K); return K; }
