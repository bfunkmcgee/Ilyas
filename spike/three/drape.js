// What is worn over a man's clothes, laid on him each time he has been posed (figure.js, `more`): a shawl over his shoulders, an apron on a
// skirt, a bib, straps and coils of rope round him, a rag round an arm, plates on his shins, and stiff things that hang at his hip.
// Each is made for a kit (K.extras) and gives back what sets it down.
import * as THREE from 'three';
import { Grid, lin, TAU, cl, lerp, ease, add, sub, mul, nrm, cross, dot, len, mix, madd } from './shape.js';
import { mat, ids } from './ink.js';
import * as M from './model.js';
import { H } from './wardrobe.js';
const PI = Math.PI;
// all of a kit's together
export const all = L => o => L.filter(Boolean).map(f => f(o));
// a picture of holes: right through the cloth where it is red. draw(c, W, H)
export const holes = (W, Hh, draw) => () => { const [cv, c] = M.mk(W, Hh); c.fillStyle = '#000'; c.fillRect(0, 0, W, Hh); c.fillStyle = '#f00'; draw(c, W, Hh); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.NearestFilter; return t; };
// a hem worn to rags: notches cut up into it, no two alike
export const ragged = (seed, deep = .16, n = 15) => holes(512, 256, (c, W, Hh) => { const r = M.rng(seed); c.beginPath(); c.moveTo(0, Hh); let x = 0; const y0 = Hh * (1 - deep * .1); c.lineTo(0, y0); for (let i = 0; i < n; i++) { const w = W / n * (.7 + r() * .6), d = Hh * deep * (.35 + r() * .75); c.lineTo(Math.min(W, x + w * .5), Hh - d); x += w; c.lineTo(Math.min(W, x), Hh - d * .12 * r()); } c.lineTo(W, y0); c.lineTo(W, Hh); c.fill(); });

// a shawl: round his neck, over both shoulders and the tops of his arms wherever those are, hanging to a point before and behind.
// o: cloth, edge, low (how far up his trunk its hem is), dip (how much lower at the points), rag
export const shawl = o => ({ mesh, fig }) => { const R = 9, C = 37, W = 512, Hh = 128, [cv, c] = M.mk(W, Hh); c.fillStyle = o.cloth; c.fillRect(0, 0, W, Hh); c.strokeStyle = o.line; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const x = (i + .5) / 9 * W; c.beginPath(); c.moveTo(x, 14); c.quadraticCurveTo(x + (i % 2 ? 16 : -16), 70, x + (i % 2 ? 4 : -7), Hh); c.stroke(); } if (o.edge) { c.fillStyle = o.edge; c.fillRect(0, Hh - 13, W, 6); }
  const m = mat({ map: M.tex(cv), back: ids.lining, backCol: lin(o.line), holes: o.rag ? ragged(o.rag, .22, 17)() : null }); fig.mats.push(m); const g = new Grid(R, C, { wrap: true, flip: true, id: H + 26 }); mesh(g.geo, m); const rad = new Float64Array(R * C), Pt = [];
  return (Q, q, f) => { const { sec, P, up, T, sz } = Q, j = f.j3, A = [0, 1].map(i => ({ a: j.S[i], b: mix(j.S[i], j.E[i], .52), r: (5.0 * Q.B.arms * Q.B.shoulder + 1.0) * sz }));
    for (let r = 0; r < R; r++) for (let k = 0; k < C; k++) { const ph = k / (C - 1) * TAU, v = r / (R - 1), pt = Math.abs(Math.cos(ph)) ** 3, low = (o.low ?? .58) - (o.dip ?? .14) * pt, u = lerp(T + 1.6 * sz, low * T, v), p = sec(u, ph, 1.08 + .05 * v), ax = madd(P, up, u), d = sub(p, ax), l = len(d), n = mul(d, 1 / l); let t = l;
      for (const e of A) { const ab = sub(e.b, e.a), L2 = dot(ab, ab); if (dot(n, sub(e.a, ax)) < 0) continue; for (let s = l; s < l + 15 * sz; s += 1.3) { const w = sub(madd(ax, n, s), e.a), h = cl(dot(w, ab) / L2, 0, 1); if (len(madd(w, ab, -h)) < e.r) t = Math.max(t, s + 1.0); } }
      rad[r * C + k] = lerp(l, t, ease(v * 3.2)); Pt[r * C + k] = [ax, n]; }
    for (let r = 1; r < R; r++) for (let k = 0; k < C; k++) { const i = r * C + k; rad[i] = Math.max(rad[i], rad[i - C] - .5 * sz); }
    for (let e = 0; e < 2; e++) for (let r = 0; r < R; r++) { let a = rad[r * C + C - 2]; for (let k = 0; k < C - 1; k++) { const i = r * C + k, b = rad[i], n = rad[r * C + (k + 1) % (C - 1)]; rad[i] = Math.max(b * .985, a * .25 + b * .5 + n * .25); a = b; } rad[r * C + C - 1] = rad[r * C]; }
    for (let r = 0; r < R; r++) for (let k = 0; k < C; k++) { const i = r * C + k, [ax, n] = Pt[i], v = r / (R - 1); g.set(r, k, madd(ax, n, rad[i] + (r ? Math.sin((k % (C - 1)) / (C - 1) * TAU * 7 + 1) * .55 * v * sz : 0))); } g.done(); }; };

// an apron laid on the skirt he wears (coat.js), from one way round him to another and part of the way down it. o: tex, from, to, len, out
export const apron = o => ({ mesh, fig }) => { const R = 10, C = 15, m = mat({ map: o.tex(), back: ids.lining, backCol: lin(o.back || '#14110d') }); fig.mats.push(m); const g = new Grid(R, C, { flip: true, id: o.id || H + 33 }); mesh(g.geo, m, fig.root);
  return (Q, q, f) => { const S = f.coat, K = S.g, n = K.C, d = (S.phi[n - 1] - S.phi[0]) / (n - 1), Kn = (r, k) => { const i = (r * n + k) * 3; return [K.N[i], K.N[i + 1], K.N[i + 2]]; };
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const y = r / (R - 1) * (o.len ?? .85) * (K.R - 1), y0 = Math.min(K.R - 2, Math.floor(y)), fy = y - y0, x = cl((lerp(o.from, o.to, c / (C - 1)) - S.phi[0]) / d, 0, n - 1.001), x0 = Math.floor(x), fx = x - x0, B = F => mix(mix(F(y0, x0), F(y0, x0 + 1), fx), mix(F(y0 + 1, x0), F(y0 + 1, x0 + 1), fx), fy); g.set(r, c, madd(B((a, b) => K.get(a, b)), nrm(B(Kn)), (o.out ?? .9) + .35 * Math.sin(c * 1.3) * r / R)); } g.done(); }; };
// a piece of cloth lying on his trunk: a bib. o: color or tex, from, to (round him), top, foot (up his trunk), k (how far out)
export const bib = o => ({ mesh, fig }) => { const R = 7, C = o.n || 11, m = o.tex ? mat({ map: o.tex() }) : null; if (m) fig.mats.push(m); const g = new Grid(R, C, { flip: true, wrap: !!o.wrap, id: o.id || H + 33, color: o.color || '#444' }); if (o.edge) g.tint(0, 0, 0, C - 1, o.edge); if (m) mesh(g.geo, m); else mesh(g.geo);
  return Q => { for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const v = r / (R - 1), t = c / (C - 1); g.set(r, c, Q.sec(lerp(o.top, o.foot, v) * Q.T, lerp(o.from, o.to, t) * lerp(o.nar ?? 1, 1, ease(v)), (o.k ?? 1.07))); } g.done(); }; };

// ---------- round him ----------
// a line through points [up his trunk, round him, how far out], smooth; round: it comes back to where it began (its way round goes on by a turn)
export const line = (Q, round) => { const n = Q.length, turn = round ? (Q[n - 1][1] - Q[0][1] > 0 ? TAU : -TAU) : 0, at = i => { if (!round) return Q[cl(i, 0, n - 1)]; const k = Math.floor(i / n), q = Q[i - k * n]; return [q[0], q[1] + k * turn, q[2]]; };
  return t => { const s = t * (round ? n : n - 1), i = Math.min(Math.floor(s), (round ? n : n - 1) - 1), f = s - i, [a, b, c, d] = [-1, 0, 1, 2].map(k => at(i + k)); return [0, 1, 2].map(j => { const B = b[j] ?? 1.05, C = c[j] ?? 1.05, A = a[j] ?? 1.05, D = d[j] ?? 1.05; return B + .5 * f * (C - A + f * (2 * A - 5 * B + 4 * C - D + f * (3 * (B - C) + D - A))); }); }; };
// from his right shoulder across him to his left hip and round behind him (side -1: the other way about)
export const across = (side = 1, low = .02, k = 1.06) => line([[1.03, 1.18], [.95, .66], [.74, .30], [.47, -.34], [.20, -.95], [low, -1.57], [.20, -2.2], [.47, -2.82], [.74, -3.44], [.95, -3.80], [1.03, -4.36]].map(([u, ph]) => [u, ph * side, k]), true);
// a strap, a belt or a rope along such a line. o: path, w (half its width), t (half its thickness), color, color2 (a rope's other strand), round, off (to a side of the line)
export const band = o => ({ mesh, fig }) => { const n = o.n || 40, C = 9, g = new Grid(n, C, { wrap: true, flip: !!o.flip, id: o.id || H + 30, color: o.color }); if (o.color2) for (let i = 0; i < n; i++) if (i % 2) g.tint(i, i, 0, C - 1, o.color2); mesh(g.geo); const pt = [], ot = [];
  return Q => { for (let i = 0; i < n; i++) { const [u, ph, k] = o.path(i / (n - 1)); pt[i] = Q.sec(u * Q.T, ph, k); ot[i] = nrm(sub(Q.sec(u * Q.T, ph, k + .1), pt[i])); }
    for (let i = 0; i < n; i++) { const a = pt[i ? i - 1 : o.round ? n - 2 : 0], b = pt[i < n - 1 ? i + 1 : o.round ? 1 : n - 1], t = nrm(sub(b, a)), O = nrm(madd(ot[i], t, -dot(ot[i], t))), s = cross(t, O), p = madd(pt[i], s, (o.off || 0) * Q.sz, O, (o.up || 0) * Q.sz); for (let k = 0; k < C; k++) { const h = k / (C - 1) * TAU; g.set(i, k, madd(p, s, Math.cos(h) * o.w * Q.sz, O, (Math.sin(h) + .6) * o.t * Q.sz)); } } g.done(); }; };
// a rag tied round an arm (i: 0 the right, 1 the left), t of the way down the bone (fore: his forearm's). o: color, w, k (how far out), knot
export const ring = o => ({ mesh, stiff, fig }) => { const g = new Grid(6, 15, { wrap: true, id: o.id || H + 31, color: o.color }); if (o.dark) g.tint(2, 2, 0, 14, o.dark); mesh(g.geo); const kn = o.knot ? stiff(o.knot()) : null;
  return (Q, q, f) => { const j = f.j3, i = o.i, A = o.fore ? j.E[i] : j.S[i], B = o.fore ? j.H[i] : j.E[i], d = nrm(sub(B, A)), z = nrm(madd(Q.Zz(Q.ts), d, -dot(Q.Zz(Q.ts), d))), x = cross(d, z), b = Q.B, r0 = (o.fore ? lerp(3.7, 2.9, o.t) : lerp(4.9 * b.shoulder, 3.6, ease(o.t))) * b.arms * (o.k || 1.12) * Q.sz, c = mix(A, B, o.t);
    for (let r = 0; r < 6; r++) for (let k = 0; k < 15; k++) { const h = k / 14 * TAU, v = r / 5, w = r0 * (r === 0 || r === 5 ? .9 : 1 + .03 * Math.sin(h * 3 + r)); g.set(r, k, madd(c, d, (v - .5) * 2 * (o.w || 2.4) * Q.sz + .5 * Math.sin(h + 1), z, Math.cos(h) * w, x, Math.sin(h) * w)); } g.done();
    if (kn) { const s = i ? -1 : 1, e = nrm(madd([0, 0, 0], z, s, x, .25)); f.put(kn, x, mul(d, -1), nrm(cross(x, mul(d, -1))), madd(c, e, r0), Q.sz * b.arms); } }; };
// a stiff thing at his waist or on his trunk. o: geo, u (up his trunk), ph (round him), k, out, dir (its own turn there: a, about the way out), size
export const hung = o => ({ stiff }) => { const m = stiff(o.geo()); return (Q, q, f) => { const p = Q.sec(o.u * Q.T, o.ph, o.k || 1.05), n0 = sub(Q.sec(o.u * Q.T, o.ph, (o.k || 1.05) + .2), p), y0 = o.plumb ? nrm(madd([0, 1, 0], Q.up, .35)) : Q.up, n = nrm(madd(n0, y0, -dot(n0, y0))), x0 = cross(y0, n), a = o.dir || 0, x = madd([0, 0, 0], x0, Math.cos(a), y0, Math.sin(a)), y = cross(n, x); m.visible = o.when ? !!o.when(q) : true; f.put(m, x, y, n, madd(p, n, (o.out || 0) * Q.sz), Q.sz * (o.size || 1)); }; };
// plates strapped on his shins, round the front of them from under the knee to the ankle. o: color, strap
export const shins = o => ({ mesh, fig }) => { const [cv, c] = M.mk(64, 128); c.fillStyle = o.color; c.fillRect(0, 0, 64, 128); c.fillStyle = o.edge; c.fillRect(0, 0, 64, 6); c.fillRect(0, 122, 64, 6); for (let y = 10; y < 122; y += 9) c.fillRect(6, y, 52, 2.5); c.fillStyle = o.strap; for (const y of [30, 88]) c.fillRect(0, y, 64, 9); const m = mat({ map: M.tex(cv) }); fig.mats.push(m); const G = [0, 1].map(() => { const g = new Grid(8, 11, { flip: true, id: H + 24 }); mesh(g.geo, m); return g; });
  return (Q, q, f) => { const j = f.j3; for (const i of [0, 1]) { const A = j.K[i], B = j.A[i], d = nrm(sub(B, A)), fr = nrm(madd(Q.F(Q.th), d, -dot(Q.F(Q.th), d))), s = cross(d, fr), L = len(sub(B, A)); for (let r = 0; r < 8; r++) for (let c = 0; c < 11; c++) { const v = r / 7, h = lerp(-1.75, 1.75, c / 10), w = lerp(5.5, 4.3, v) * Q.B.legs * Q.sz * (1 + .05 * Math.cos(h)); G[i].set(r, c, madd(A, d, L * lerp(.10, .86, v), fr, Math.cos(h) * w, s, Math.sin(h) * w)); } G[i].done(); } }; };
void add; void PI;
