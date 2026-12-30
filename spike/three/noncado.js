// Non Cado, the author's own knife, in the round: made from the measures its painting is made from (ArmsLook.NONCADO, sk_noncadoui.js), so the two
// agree. The blade is a flat plate with its slots cut through it, ground from both sides to a ridge; the words are on the faces they are on in his
// photographs. Its picture is one sheet, painted once: where on it each point is, is kept in the point's colour (ink.js, card.x under 0).
import * as THREE from 'three';
import { TAU, cl, lerp, ease, sub, nrm, cross, dot } from './shape.js';
import { ids } from './ink.js';
import { mk } from './model.js';
/* global ArmsLook */
const D = Math.PI / 180, W = 24, H = 16, X0 = 4.7, Y0 = -2.6;    // the sheet, in the weapon's units
const AT = { A: [.1, .1], B: [7.7, .1], edge: [.1, 5.7], back: [.1, 7.0], grip: [.1, 8.4], wood: [.1, 11.8], hide: [19.4, 8.4], dab: [15.6, .2], brass: [11.2, 8.4] };
const DABS = ['brass', 'brassDk', 'steel', 'steelDk', 'steelLt', 'ink', 'pit', 'wood', 'woodDk', 'hide', 'hideLt'];
const COL = { flat: '#a7b2be', edge: '#d5dde5', edgeHi: '#f6f9fc', back: '#717d8b', backHi: '#a3aebb', brass: '#c2933f', brassDk: '#6e4d1c', steel: '#9aa6b3', steelDk: '#4c5664', steelLt: '#cfd7df', ink: '#1a1b26', pit: '#08070a', wood: '#1b1314', woodDk: '#070405', woodHi: '#473a3c', woodRed: '#2c1916', hide: '#1b1a20', hideLt: '#34323a' };
// ---------- the sheet ----------
const rnd = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function paint(NC, q) { const bold = q < 60;   // (bold: for the size it is in a fight, where a fine line is lost)
  const [cv, c] = mk(W * q, H * q), r = rnd(71); const put = (k, w, h, fn) => { c.save(); c.setTransform(q, 0, 0, q, AT[k][0] * q, AT[k][1] * q); c.beginPath(); c.rect(-.08, -.08, w + .16, h + .16); c.clip(); fn(); c.restore(); }, box = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
  c.fillStyle = COL.flat; c.fillRect(0, 0, W * q, H * q); const turn = h => Math.acos(cl(1 - 2 * h, -1, 1)) / TAU;   // (round it, from how far down its side: 0 its back, 1 its belly)
  // the grain the belt left in the steel, across it
  const satin = (w, h, n, a) => { for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, l = h * (.15 + .5 * r()); c.globalAlpha = a * (.3 + .7 * r()); c.strokeStyle = r() < .5 ? '#ffffff' : '#3a4450'; c.lineWidth = .012 + .02 * r(); c.beginPath(); c.moveTo(x, y - l / 2); c.lineTo(x + (r() - .5) * .05, y + l / 2); c.stroke(); } c.globalAlpha = 1; };
  // the two faces of the flat: the dark of the joint at the guard, the words and the mark
  ['A', 'B'].forEach((k, i) => put(k, 7.4, 5.4, () => { box(-.1, -.1, 7.6, 5.6, COL.flat); satin(7.4, 5.4, 700, .075); c.translate(-X0, -Y0);
    const line = d => { c.beginPath(); c.moveTo(NC.base(-2.6) + d, -2.6); c.lineTo(NC.base(2.8) + d, 2.8); }; for (const [w, a] of [[.62, .09], [.40, .12], [.24, .2]]) { c.globalAlpha = a; c.strokeStyle = COL.ink; c.lineWidth = w; line(0); c.stroke(); } c.globalAlpha = 1; c.strokeStyle = COL.pit; c.lineWidth = bold ? .5 : .2; line(-.03); c.stroke();
    const p = new Path2D(); for (const Q of NC.marks[i]) { Q.forEach(([x, y], j) => j ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); } c.fillStyle = COL.ink; c.fill(p, 'evenodd'); if (bold) { c.strokeStyle = COL.ink; c.lineWidth = .05; c.stroke(p); } }));
  // the grinds: across from the edge to the ridge
  put('edge', 23.4, 1.1, () => { box(-.1, -.1, 23.6, 1.3, COL.edge); satin(23.4, 1.1, 1300, .09); box(-.1, -.1, 23.6, .26, COL.edgeHi); c.globalAlpha = .5; box(-.1, .16, 23.6, .05, '#8995a3'); c.globalAlpha = 1; box(-.1, 1.07, 23.6, .2, '#eef3f8'); });
  put('back', 23.4, 1.1, () => { box(-.1, -.1, 23.6, 1.3, COL.back); satin(23.4, 1.1, 1300, .10); box(-.1, -.1, 23.6, .14, COL.backHi); box(-.1, 1.06, 23.6, .2, '#eef3f8'); });
  // wood: along it the grain, long and close; across, once round
  const grain = (w, h, n) => { box(-.1, -.1, w + .2, h + .2, COL.wood); for (let i = 0; i < n; i++) { const y = r() * h, x = r() * w - 2, l = 1.5 + r() * 6, k = r(); c.strokeStyle = k < .45 ? COL.woodDk : k < .8 ? COL.woodRed : COL.woodHi; c.globalAlpha = .10 + .22 * r(); c.lineWidth = .015 + .035 * r(); c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + l * .3, y + (r() - .5) * .16, x + l * .7, y + (r() - .5) * .16, x + l, y + (r() - .5) * .12); c.stroke(); } c.globalAlpha = 1; };
  put('grip', 10.6, 3.2, () => { grain(10.6, 3.2, 260); const u = x => 2.4 - x, w = bold ? .088 : .05;
    // the shine a hand has given it, along its upper side
    for (const s of [0, 1]) for (const [h0, h1, al] of [[.10, .30, .34], [.15, .22, .42]]) { const v0 = turn(h0), v1 = turn(h1); c.globalAlpha = al; box(-.1, (s ? 1 - v1 : v0) * 3.2, 10.8, (v1 - v0) * 3.2, COL.woodHi); } c.globalAlpha = 1;
    // the flutes, thin at both ends, a light on the lip of each, and the rings cut round it; the dark of the joint where the brass begins
    c.strokeStyle = COL.woodHi; c.lineWidth = .035; for (let k = 0; k < NC.flutes; k++) for (const s of [-1, 1]) { const v = (k + .5) / NC.flutes * 3.2, a = u(.46), b = u(-3.8); c.globalAlpha = .75; c.beginPath(); c.moveTo(a, v + s * .012); c.bezierCurveTo(lerp(a, b, .12), v + s * (w + .03), lerp(a, b, .88), v + s * (w + .03), b, v + s * .012); c.stroke(); } c.globalAlpha = 1;
    c.fillStyle = COL.pit; for (let k = 0; k < NC.flutes; k++) { const v = (k + .5) / NC.flutes * 3.2, a = u(.52) + (k % 3) * .06, b = u(-3.86) - (k % 2) * .1; c.beginPath(); c.moveTo(a, v); c.bezierCurveTo(lerp(a, b, .12), v - w, lerp(a, b, .88), v - w, b, v); c.bezierCurveTo(lerp(a, b, .88), v + w, lerp(a, b, .12), v + w, a, v); c.fill(); }
    for (const [x] of NC.rings) { box(u(x) - .075, -.1, .15, 3.4, COL.pit); c.globalAlpha = .6; box(u(x) + .08, -.1, .035, 3.4, COL.woodHi); box(u(x) - .115, -.1, .035, 3.4, COL.woodHi); c.globalAlpha = 1; } box(-.1, -.1, .1 + u(2.02), 3.4, COL.pit); });
  // brass: what a polished tube of it holds of a room, in bands along it
  const bands = (L, w) => { for (const s of [0, 1]) for (const [a, b, k] of L) { const v0 = turn(a), v1 = turn(b); box(-.1, (s ? 1 - v1 : v0) * 3.2, w + .2, (v1 - v0) * 3.2 + .01, k); } };
  put('brass', 3.4, 3.2, () => bands([[0, .05, '#b98a3a'], [.05, .10, '#dcb260'], [.10, .30, '#f3d78f'], [.30, .345, '#fff3cf'], [.345, .46, '#cc9d48'], [.46, .57, '#7f5a24'], [.57, .60, '#553813'], [.60, .645, '#e9c878'], [.645, .78, '#a87c33'], [.78, .90, '#d9b061'], [.90, 1, '#8c642a']], 3.4));
  put('hide', 4, 3.2, () => bands([[0, .12, COL.hide], [.12, .17, '#26252d'], [.17, .33, '#34343f'], [.33, .37, '#26252d'], [.37, .80, COL.hide], [.80, 1, '#131217']], 4));
  put('wood', 23.6, 3.6, () => grain(23.6, 3.6, 420));
  DABS.forEach((k, i) => { box(0, 0, 0, 0, COL[k]); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = COL[k]; c.fillRect((AT.dab[0] + (i % 6) * 1.2) * q, (AT.dab[1] + Math.floor(i / 6) * 1.2) * q, 1.1 * q, 1.1 * q); });
  const t = new THREE.CanvasTexture(cv); t.userData.keep = true; t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.anisotropy = 8; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; return t; }
const dab = k => { const i = DABS.indexOf(k), p = [(AT.dab[0] + (i % 6) * 1.2 + .55) / W, (AT.dab[1] + Math.floor(i / 6) * 1.2 + .55) / H]; return () => p; };
const on = (k, x, y) => [(AT[k][0] + x) / W, (AT[k][1] + y) / H];
// ---------- the pieces ----------
export class Make {
  constructor(reach) { this.P = []; this.N = []; this.T = []; this.U = []; this.I = []; this.D = []; this.reach = reach; }
  point(p, n, t, id) { const [a, b] = this.reach || [0, 1]; this.P.push(...p); this.N.push(...n); this.T.push(t[0], t[1], 0); this.D.push(id, 0); id === ids.blade ? this.U.push(cl((p[0] - a) / (b - a), .004, 1), p[1] / 5) : this.U.push(0, 0); return this.P.length / 3 - 1; }
  // a sheet of points, rows R[i][k]: smooth in itself, with a hard edge to whatever it meets. tex(i, k): where on the picture; out: a way it faces, or
  // the middle it faces away from
  sheet(R, tex, id, { out = null, from = null, wrap = false } = {}) { const n = R.length, m = R[0].length, nn = R.map(r => r.map(() => [0, 0, 0])), F = []; let s = 0;
    for (let i = 0; i < n - 1; i++) for (let k = 0; k < m - 1; k++) for (const [a, b, c] of [[[i, k], [i, k + 1], [i + 1, k]], [[i, k + 1], [i + 1, k + 1], [i + 1, k]]]) { const A = R[a[0]][a[1]], B = R[b[0]][b[1]], C = R[c[0]][c[1]], f = cross(sub(B, A), sub(C, A)); if (dot(f, f) < 1e-14) continue; F.push([a, b, c]); for (const q of [a, b, c]) for (let j = 0; j < 3; j++) nn[q[0]][q[1]][j] += f[j]; const o = out || sub(A, typeof from === 'function' ? from(i) : from || [0, 0, 0]); s += Math.sign(dot(f, o)); }
    if (wrap) for (let i = 0; i < n; i++) { const a = nn[i][0], b = nn[i][m - 1]; for (let j = 0; j < 3; j++) a[j] = b[j] = a[j] + b[j]; }
    const sg = s < 0 ? -1 : 1, ix = R.map((r, i) => r.map((p, k) => this.point(p, nrm(nn[i][k]).map(v => v * sg), tex(i, k, p), id))); for (const [a, b, c] of F) { const q = [a, b, c].map(z => ix[z[0]][z[1]]); sg < 0 ? this.I.push(q[0], q[2], q[1]) : this.I.push(...q); } return this; }
  // a flat piece cut to an outline, at height z
  plate(L, z, tex, id) { const s = Math.sign(z), ix = L.map(([x, y]) => this.point([x, y, z], [0, 0, s], tex(x, y), id)), F = THREE.ShapeUtils.triangulateShape(L.map(p => new THREE.Vector2(...p)), []); for (const [a, b, c] of F) { const A = L[a], B = L[b], C = L[c], up = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) > 0; up === s > 0 ? this.I.push(ix[a], ix[b], ix[c]) : this.I.push(ix[a], ix[c], ix[b]); } return this; }
  geo(flip) { const g = new THREE.BufferGeometry(), f = (v, n) => new THREE.BufferAttribute(new Float32Array(v), n), { P, N, I } = this; if (flip) { for (let i = 1; i < P.length; i += 3) { P[i] = -P[i]; N[i] = -N[i]; } for (let i = 0; i < I.length; i += 3) [I[i], I[i + 1]] = [I[i + 1], I[i]]; }
    g.setAttribute('position', f(P, 3)); g.setAttribute('normal', f(N, 3)); g.setAttribute('color', f(this.T, 3)); g.setAttribute('uv', f(this.U, 2)); g.setAttribute('idem', f(this.D, 2)); g.setIndex(I); g.userData.keep = true; return g; }
}
// a smooth run through the rows of a table, n steps to each
export const run = (T, n) => { const o = [], at = i => T[cl(i, 0, T.length - 1)]; for (let i = 0; i < T.length - 1; i++) for (let k = 0; k < n; k++) { const t = k / n, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; o.push(b.map((v, j) => { const s = c[j] - a[j], e = d[j] - v, lo = Math.min(v, c[j]), hi = Math.max(v, c[j]); return cl(v + t * (s * .5 + t * ((c[j] - v) * 3 - s - e * .5 + t * ((v - c[j]) * 2 + s * .5 + e * .5))), lo - .02, hi + .02); })); } o.push(T[T.length - 1]); return o; };
// a ring of the handle or the sheath: 0 at its back, a half turn at its belly. sq: under 1, squarer
export const ring = (x, y, lean, h, w, n, sq = 1, cut = null) => { const s = Math.sin(lean * D), c = Math.cos(lean * D), pw = v => Math.sign(v) * Math.abs(v) ** sq; return Array.from({ length: n + 1 }, (_, k) => { const a = (k % n) / n * TAU, q = cut ? cut(k % n) : 1, u = -pw(Math.cos(a)) * h * q, z = pw(Math.sin(a)) * w * q; return [x + s * u, y + c * u, z]; }); };
// ---------- the knife ----------
function knife(NC, fine, flip, hold) { const M = new Make([5, 27.84]), T = NC.blade, n = NC.flutes * (fine > 1 ? 6 : 4), th = .40;
  // --- the handle: rings along it, the flutes and the three rings cut into it, the domed end
  { const G = run(NC.grip, fine > 1 ? 4 : 2), w = n / NC.flutes, cuts = NC.rings.map(r => r[0]), rows = [];
    const flute = x => { const e = ease(cl((.6 - x) / .5, 0, 1)) * ease(cl((x + 4.0) / .6, 0, 1)); return e < .01 ? null : k => (k % w) === w / 2 ? 1 - .085 * e : 1; };
    for (let i = 0; i < G.length; i++) { const g = G[i], p = G[i + 1]; rows.push(g); if (p) for (const c of cuts) if (g[0] >= c && p[0] < c) { const t = (g[0] - c) / (g[0] - p[0]), at = d => g.map((v, j) => lerp(v, p[j], cl(t + d / (g[0] - p[0]), 0, 1))), mid = at(0); mid[3] -= .1; mid[4] -= .1; rows.push(at(-.07), mid, at(.07)); } }
    rows.sort((a, b) => b[0] - a[0]); const R = rows.map(g => ring(g[0], g[1], g[2], g[3], g[4], n, .94, flute(g[0])));
    // (three pieces with a hard edge at each cut would show the cut; the picture darkens it, so one piece will do)
    M.sheet(R, (i, k) => on('grip', 2.4 - rows[i][0], k / n * 3.2), ids.hilt, { from: i => [rows[i][0], rows[i][1], 0], wrap: true });
    const z = NC.grip[NC.grip.length - 1], ax = [-Math.cos(z[2] * D), Math.sin(z[2] * D)], dm = [0, .16, .34, .52, .7, .86, .97, 1].map(t => { const c = Math.sqrt(1 - t * t), o = NC.dome * t; return ring(z[0] + ax[0] * o, z[1] + ax[1] * o, z[2], z[3] * c, z[4] * c, n / 2, .96); });
    const si = Math.sin(z[2] * D), co = Math.cos(z[2] * D); M.sheet(dm, (i, k, p) => on('wood', 11 + (p[0] - z[0]) * si + (p[1] - z[1]) * co, 1.8 + p[2]), ids.hilt, { from: [z[0], z[1], 0], wrap: true }); }   // (the grain goes across it)
  // --- the brass collar
  { const R = run(NC.collar, 2).map(g => ring(g[0], g[1], g[2], g[3], g[4], 28, .96)); M.sheet(R, (i, k) => on('brass', .2, k / 28 * 3.2), ids.gem, { from: i => [R[i][0][0], 0, 0], wrap: true });
    // (the dark round either end of it)
    for (const [a, b, h, w] of [[4.34, 4.2, 1.01, .75], [2.17, 2.08, 1.1, .91]]) M.sheet([ring(a, .02, 0, h, w, 28, .92), ring(b, .02, 0, h, w, 28, .92)], dab('pit'), ids.gem, { from: [0, 0, 0], wrap: true }); }
  // --- the guard: a plate shaped like a boat, thick at the middle, drawn in to either end; its handle side a little domed. (It is numbered with the
  // blade, so the line between them is the one painted on the blade, not a second one inked where the guard is thick enough to stand out)
  { const { hb, bb, hl, bl } = NC.guard, N = fine > 1 ? 18 : 12, rows = Array.from({ length: N + 1 }, (_, i) => { const v = i / N, s = Math.sin(Math.PI * v), o = .055 * s, zt = .27 + .52 * s ** .75, a = [lerp(hb[0], hl[0], v) - o, lerp(hb[1], hl[1], v)], b = [lerp(bb[0], bl[0], v), lerp(bb[1], bl[1], v)]; return { a, b, zt }; }), m = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
    for (const s of [1, -1]) { M.sheet(rows.map(({ a, b, zt }) => [[...b, s * zt], [...m(a, b, .16), s * zt]]), dab('steel'), ids.blade, { out: [0, 0, s] }); M.sheet(rows.map(({ a, b, zt }) => [[...m(a, b, .16), s * zt], [...a, s * zt * .8]]), dab('steelLt'), ids.blade, { out: [-1, 0, s] }); M.sheet(rows.map(({ b, zt }) => [[...b, 0], [...b, s * zt]]), dab('steelDk'), ids.blade, { out: [1, 0, 0] }); }
    M.sheet(rows.map(({ a, zt }) => [-1, -.5, 0, .5, 1].map(q => [a[0] - .10 * (1 - q * q), a[1], q * zt * .8])), dab('steelLt'), ids.blade, { out: [-1, 0, 0] });
    for (const [r, o] of [[rows[0], -1], [rows[N], 1]]) M.sheet([[[...r.b, -r.zt], [...r.b, r.zt]], [[...r.a, -r.zt * .8], [...r.a, r.zt * .8]]], dab('steel'), ids.blade, { out: [0, o, 0] }); }
  // --- the flat of the blade: a plate with the slots cut through it, its corners on the line of the guard
  const back = x => NC.row(T, x)[1], bel = x => NC.row(T, x)[2], bx = y => NC.base(y) - .03, xe = [5.4, 5.8, 6.2, 6.6, 7, 7.5, 7.95];
  const edge = (f, S) => { const o = [[bx(f(5.1)), f(5.1)]]; let i = 0; const add = x => o.push([x, f(x)]); S = S.slice().sort((a, b) => a[0] - b[0]); for (const x of xe) { while (i < S.length && S[i][0] < x) { const [x0, , x1, y1] = S[i++], h = .058, dx = x1 - x0, dy = y1 - f(x0), l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l; while (o.length && o[o.length - 1][0] > x0 - h - .02) o.pop(); add(x0 - h); for (const a of [90, 45, 0, -45, -90]) { const c = Math.cos(a * D) * h, s = Math.sin(a * D) * h, g = f === back ? -1 : 1; o.push([x1 - ux * h + ux * c + uy * s * g, y1 - uy * h + uy * c - ux * s * g]); } add(x0 + h); } if (x > o[o.length - 1][0] + .03) add(x); } return o; };
  const eb = edge(back, NC.slots.filter(s => s[1] < 0)), el = edge(bel, NC.slots.filter(s => s[1] > 0)), px = run(NC.plunge, fine > 1 ? 4 : 2).map(p => p[0]).slice(1), L = [...eb, ...px.map(x => [x, NC.cut(x)[0]]), ...px.slice(0, -1).reverse().map(x => [x, NC.cut(x)[1]]), ...el.slice().reverse()];
  for (const s of [-1, 1]) M.plate(L, s * th, (x, y) => on(s < 0 ? 'A' : 'B', x - X0, y - Y0), ids.blade);
  for (const [E, o] of [[eb, -1], [el, 1]]) for (let i = 0; i < E.length - 1; i++) { const [a, b] = [E[i], E[i + 1]], t = nrm([b[1] - a[1], a[0] - b[0], 0]).map(v => v * -o); M.sheet([[[...a, -th], [...a, th]], [[...b, -th], [...b, th]]], dab(Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]) * .9 ? 'steelDk' : 'steel'), ids.blade, { out: t }); }
  // (what is behind the slots: dark, so that they are cuts in it and not gaps in its outline)
  for (const s of [-1, 1]) for (const [f, g] of [[back, .62], [bel, -.6]]) { const xs = [5.62, 5.9, 6.2, 6.5, 6.85], P = xs.map(x => [[x, f(x) - Math.sign(g) * -.012, s * .1], [x, f(x) + g, s * .1]]); M.sheet(P, dab('pit'), ids.blade, { out: [0, 0, s] }); }
  // --- the two grinds on either face, from the edge up to the flat and then to the ridge
  { const xs = [7.95, ...px]; for (const p of T) if (p[0] > 11.6) xs.push(p[0]); const full = (x, k) => x >= 11.47 ? 1 : cl(k / .49, 0, 1), tip = x => cl((27.84 - x) / 3.4, 0, 1), hz = x => lerp(th, .33, cl((x - 11.5) / 12, 0, 1)) * Math.sqrt(tip(x)), S = xs.map(x => { const [a, b] = NC.cut(x), A = back(x), B = bel(x), w = B - A || 1; return { x, a, b, A, B, z: hz(x), ta: lerp(th, .035, ease(full(x, (a - A) / w))) * (x > 26 ? tip(x) ** .5 : 1), tb: lerp(th, .03, ease(full(x, (B - b) / w))) * (x > 26 ? tip(x) ** .5 : 1) }; });
    for (const s of [-1, 1]) { M.sheet(S.map(q => [[q.x, q.B, s * q.tb], [q.x, q.b, s * q.z]]), (i, k) => on('edge', S[i].x - X0, k * 1.1), ids.blade, { out: [0, 0, s] }); M.sheet(S.map(q => [[q.x, q.A, s * q.ta], [q.x, q.a, s * q.z]]), (i, k) => on('back', S[i].x - X0, k * 1.1), ids.blade, { out: [0, 0, s] }); }
    M.sheet(S.map(q => [[q.x, q.B, -q.tb], [q.x, q.B, q.tb]]), (i) => on('edge', S[i].x - X0, .05), ids.blade, { out: [0, 1, 0] }); M.sheet(S.map(q => [[q.x, q.A, -q.ta], [q.x, q.A, q.ta]]), (i) => on('back', S[i].x - X0, .05), ids.blade, { out: [0, -1, 0] }); }
  for (let i = 0; i < M.P.length; i += 3) M.P[i] += hold; return M.geo(flip); }
// ---------- its sheath, the mouth at the origin. side: which side of it the loop for the belt is on ----------
function sheath(NC, fine, flip, side = -1) { const M = new Make(), n = fine > 1 ? 32 : 20, R0 = run(NC.sheath, fine > 1 ? 3 : 2), ro = (r, k = 1, o = 0) => ring(r[0], (r[1] + r[2]) / 2, r[4], (r[2] - r[1]) / 2 * k + o, r[3] * k + o, n, r[5]).map(p => p), at = x => { let i = 0; while (i < R0.length - 2 && R0[i + 1][0] < x) i++; const a = R0[i], b = R0[i + 1], t = cl((x - a[0]) / (b[0] - a[0]), 0, 1); return a.map((v, j) => lerp(v, b[j], t)); }, mid = r => [r[0], (r[1] + r[2]) / 2, 0];
  const tail = NC.tail.map(r => [...r, 12 * cl((23 - r[0]) / 1.4, 0, 1), 1]), A = [...R0, ...run(tail, fine > 1 ? 3 : 2)]; M.sheet(A.map(r => ro(r)), (i, k) => on('wood', A[i][0], k / n * 3.6), ids.hilt, { from: i => mid(A[i]), wrap: true });
  // the mouth: its rim, and the dark of the slot the blade goes into
  { const r = NC.sheath[0], c = mid(r), sl = (d, k) => ring(d, c[1], 0, 1.2 * k, .5 * k, n, .7); M.sheet([ro(r), sl(-.02, 1)], dab('wood'), ids.gem, { out: [-1, 0, 0], wrap: true }); M.sheet([sl(-.02, 1), sl(1.6, .96), sl(1.7, .02)], dab('pit'), ids.gem, { out: [-1, 0, 0] }); }
  // brass bands, and the leather between the first of them and the wood
  const hoop = (a, b, lean, o, tex, id) => { const S = [a, a + .02, ...(fine > 1 ? [.25, .5, .75] : [.5]).map(t => lerp(a, b, t)), b - .02, b], Q = S.map((x, i) => { const r = at(x); r[4] = lean ?? r[4]; return ro(r, 1, i === 0 || i === S.length - 1 ? .005 : o); }); M.sheet(Q, tex(S), id, { from: i => mid(at(S[i])), wrap: true }); };
  for (const [a, b, l] of NC.bands) hoop(a, b, l, .075, S => (i, k) => on('brass', .4 + S[i] - S[0], k / n * 3.2), ids.gem); hoop(...NC.leather, null, .085, S => (i, k) => on('hide', .3 + S[i] - S[0], k / n * 3.2), ids.gem);
  // the loop: a strap from under the leather, out past the mouth, turned over and back
  { const { x0, x1, y0, y1, gap } = NC.loop, z0 = 1.09, t = .085, Q = [[x1, z0], [2, z0 + .02], [x0 + gap, z0 + .05]]; for (let i = 1; i < 6; i++) { const a = i / 6 * Math.PI; Q.push([x0 + gap - Math.sin(a) * gap, z0 + .05 + gap * (1 - Math.cos(a))]); } Q.push([x0 + gap, z0 + .05 + 2 * gap], [2, z0 + 1.7 * gap], [4.6, z0 + .16], [x1, z0 + .13]);
    const nrmAt = i => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
    const lay = s => Q.map(([x, z], i) => { const [nx, nz] = nrmAt(i); return [[x + nx * t * s, y0, (z + nz * t * s) * side], [x + nx * t * s, y1, (z + nz * t * s) * side]]; }), a = lay(1), b = lay(-1); for (const [L, s] of [[a, 1], [b, -1]]) M.sheet(L, dab('hide'), ids.collar, { out: [0, 0, 0], from: i => [Q[i][0] - nrmAt(i)[0] * s, L[i][0][1], (Q[i][1] - nrmAt(i)[1] * s) * side] }); for (const k of [0, 1]) M.sheet(Q.map((_, i) => [a[i][k], b[i][k]]), dab('hideLt'), ids.collar, { out: [0, k ? 1 : -1, 0] }); }
  return M.geo(flip); }
// ---------- as the armoury hands them out (armoury.js) ----------
// q: pixels to a unit of the picture. fine 2: for a close view. hold: how far before the hand its measures' 0 is (its own, if not said). flip: for a man made as his own mirror (figure.js, `mirror`), whose hand turns it over
const TEX = new Map(), tex = (NC, q) => { if (!TEX.has(q)) TEX.set(q, paint(NC, q)); return TEX.get(q); };
const data = () => typeof ArmsLook !== 'undefined' && ArmsLook.ok && ArmsLook.NONCADO || null;
export const nonCado = ({ q = 42, fine = 1, flip = false, hold = null } = {}) => { const NC = data(), h = hold ?? (NC && NC.hold); return NC && { geo: knife(NC, fine, flip, h), tex: tex(NC, q), card: [-1, 0, 0, 0], reach: [5 + h, 27.84 + h], made: true }; };
export const nonCadoSheath = ({ q = 42, fine = 1, flip = false, side = -1 } = {}) => { const NC = data(); return NC && { geo: sheath(NC, fine, flip, side), tex: tex(NC, q), card: [-1, 0, 0, 0], reach: [0, 23.4], seat: NC.seat, made: true }; };
