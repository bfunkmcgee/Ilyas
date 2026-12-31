// The Aria Duet: Maben's matched pair, in the round, from his two pictures of 31 December 2026 (docs/art/aria-1.jpg, aria-2.jpg; docs/art/README.md, "The Aria Duet"), one gun made of
// what each of them has. From the first: the blued steel, the rib along the top and its sights, the silver muzzle, the round knob at the back, the flared grip. From the second: a slide
// the whole length of it with the grooves at the back, the gold ornament and the note, the hammer, the grey frame and its round guard, burl held by two screws. The staff is in both.
// One for each hand: what is on the right of one is on the left of the other, and the note on his left gun stands two lines under the note on his right.
// Made in the frame guns.js makes its guns in (x along the bore, y up from it, z out to its right). The slide is a piece of its own; `slideAt` is where it is after a shot.
import * as THREE from 'three';
import { Solid, TAU, lin, nrm, cl, ease } from './shape.js';
import { ids, machine as M0 } from './ink.js';
import { lathe, disc, pipe, crv } from './bike.js';
import { mk } from './model.js';
import { handed } from './guns.js';
const N = 36, ID = { slide: M0 + N + 1, guard: M0 + N + 3, trim: M0 + N + 4, barrel: M0 + N + 5, dark: M0 + N + 6, frame: M0 + N, sight: M0 + N + 13, knob: M0 + N + 7, lever: M0 + N + 12 }, WOOD = ids.hilt;
const BLUE = '#546d8a', BLUE2 = '#3f556e', BLUED = '#1d2b42', GREY = '#6f7d79', GREYD = '#4c5754', SILVER = '#dcd8ce', GOLD = '#ecd293', GOLDD = '#b8944c', DARK = '#08080b', BRASS = '#e6cf8d', STEEL = '#aab2ba', DIM = '#5c6874', PALE = '#8fc3d2';
const X0 = -4.9, X1 = 17.6, Y0 = -2.05, Y1 = 1.65, Q = 45, GX = -8.0, GY = -11.6, GW = 9.8, GH = 10.2, GQ = 17;      // (where on the sheet the slide's faces and the grip's are, in the gun's own units)
export const BACK = 4.3, LEN = 18.8;       // how far the slide runs back; the muzzle
const STAFF = [-.72, -.30, .12, .54, .96];
// ---------- the sheet: both faces of the slide, two pieces of burl, and a dab of every plain colour ----------
const rnd = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function burl(c, ox, oy, w, h, seed) { const r = rnd(seed), G = Array.from({ length: 256 }, r), v = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), q = (m, n) => G[(m & 15) + (n & 15) * 16]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; };
  const I = c.createImageData(w, h), K = [[.62, .33, .12], [.80, .47, .19], [.90, .58, .26], [.52, .24, .08], [.16, .06, .035]], eye = [[.34 + r() * .2, .30 + r() * .1], [.52 + r() * .2, .70 + r() * .1]];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = x / w, b = y / h, n1 = v(a * 5 + 1, b * 6), n2 = v(a * 11 + 3, b * 13 + 7), d = Math.min(...eye.map(([p, q]) => Math.hypot((a - p) * 1.0, (b - q) * 1.25))), t = d * 9.5 + n1 * 3.4 + n2 * .9 + (a + b) * 1.4, f = t - Math.floor(t), m = v(a * 3 + 5, b * 3 + 9);
    let q = f < .16 ? K[4] : f < .30 ? K[3] : f < .62 ? K[1] : f < .82 ? K[2] : K[0]; if (m > .66 && f < .42) q = K[4]; if (m < .30 && f < .16) q = K[3]; const g = .92 + .16 * n2, i = (y * w + x) * 4; for (let j = 0; j < 3; j++) I.data[i + j] = 255 * cl(q[j] * g, 0, 1); I.data[i + 3] = 255; } c.putImageData(I, ox, oy); }
function paint(hand, dabs) { const [cv, c] = mk(1024, 512), sx = x => (x - X0) * Q, line = (x0, x1, y, w, col) => { c.fillStyle = col; c.fillRect(sx(x0), (Y1 - y - w / 2) * Q, (x1 - x0) * Q, w * Q); };
  for (const outer of [1, 0]) { c.save(); c.translate(0, outer ? 0 : 170); c.beginPath(); c.rect(0, 0, 1024, 168); c.clip(); const g = c.createLinearGradient(0, 0, 0, 167); g.addColorStop(0, '#647f9c'); g.addColorStop(.18, '#4f6883'); g.addColorStop(.62, '#3f556d'); g.addColorStop(1, '#2b3c51'); c.fillStyle = g; c.fillRect(0, 0, 1024, 168);
    // (the grooves at the back)
    for (let x = -1.72; x < .75; x += .27) { line(x, x + .13, .2, 2.3, '#0b0f18'); line(x + .13, x + .18, .2, 2.3, '#8a9fb8'); }
    // the staff, a double bar at each end of it, broken where the round goes in and out
    STAFF.forEach((y, i) => { const e = i % 4 === 0; line(1.25, 16.7, y, e ? .22 : .12, e ? GOLD : '#c6ad74'); line(1.25, 16.7, y - (e ? .15 : .09), .05, '#1c283c'); }); for (const [x, w] of [[1.25, .12], [16.35, .10], [16.6, .22]]) { c.fillStyle = GOLD; c.fillRect(sx(x), (Y1 - STAFF[4] - .07) * Q, w * Q, (STAFF[4] - STAFF[0] + .14) * Q); }
    if (outer) { c.fillStyle = '#3f556d'; c.fillRect(sx(1.9), (Y1 - 1.7) * Q, 4.8 * Q, 1.85 * Q); }
    // the ornament: four leaves about a point, the long ones up and down; and the note
    const leaf = (x, y, a, l, w) => { c.save(); c.translate(sx(x), (Y1 - y) * Q); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * .55 * Q, -w * Q, l * Q, 0); c.quadraticCurveTo(l * .55 * Q, w * Q, 0, 0); c.fill(); c.restore(); }, orn = x => { for (const [k, dl] of [['#1c283c', .12], [GOLD, 0]]) { c.fillStyle = k; for (const [a, l, w] of [[-Math.PI / 2, 1.35, .42], [Math.PI / 2, 1.25, .40], [0, .95, .34], [Math.PI, .95, .34]]) leaf(x, .12, a, l + dl, w + dl); } c.fillStyle = GOLDD; c.beginPath(); c.arc(sx(x), (Y1 - .12) * Q, .16 * Q, 0, TAU); c.fill(); }; orn(8.5);
    { const y = STAFF[hand ? 1 : 3], x = 13.3, s = hand ? 1 : -1; for (const [k, e] of [['#1c283c', .09], [GOLD, 0]]) { c.fillStyle = c.strokeStyle = k; c.beginPath(); c.ellipse(sx(x), (Y1 - y) * Q, (.42 + e) * Q, (.29 + e) * Q, -.35, 0, TAU); c.fill(); c.lineWidth = (.13 + e * 2) * Q; c.beginPath(); c.moveTo(sx(x + s * .34), (Y1 - y) * Q); c.lineTo(sx(x + s * .34), (Y1 - y - s * 1.75) * Q); c.stroke(); } }
    c.restore(); }
  burl(c, 0, 342, Math.round(GW * GQ), Math.round(GH * GQ) - 4, 11 + hand * 7); burl(c, 172, 342, Math.round(GW * GQ), Math.round(GH * GQ) - 4, 23 + hand * 5);
  dabs.forEach((h, i) => { c.fillStyle = h; c.fillRect(352 + (i % 20) * 32, 344 + Math.floor(i / 20) * 32, 32, 32); });
  const t = new THREE.CanvasTexture(cv); t.userData.keep = true; t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.anisotropy = 4; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; return t; }
// ---------- the pieces ----------
// a flat shape given thickness from z0 to z1, its edges taken off by b, every plane of it flat. on(x, y, z): where on the sheet its two faces are (else they are its colour too)
function ext(S, P, z0, z1, b, col, id, on) { if (z0 > z1) [z0, z1] = [z1, z0]; let A = 0; const n = P.length; for (let i = 0; i < n; i++) { const [x0, y0] = P[i], [x1, y1] = P[(i + 1) % n]; A += x0 * y1 - x1 * y0; } if (A < 0) P = P.slice().reverse();
  const nr = (a, c) => { const l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [(c[1] - a[1]) / l, -(c[0] - a[0]) / l]; }, E = P.map((p, i) => nr(p, P[(i + 1) % n])), I = P.map((p, i) => { const a = E[(i + n - 1) % n], c = E[i], k = 1 + a[0] * c[0] + a[1] * c[1]; const s = b / Math.max(.45, k); return [p[0] - (a[0] + c[0]) * s, p[1] - (a[1] + c[1]) * s]; });
  const quad = (a, c, d, e, m) => S.add([...a, ...c, ...d, ...e], [...m, ...m, ...m, ...m], [0, 1, 2, 0, 2, 3], col, id);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, [ex, ey] = E[i]; quad([...P[i], z0 + b], [...P[j], z0 + b], [...P[j], z1 - b], [...P[i], z1 - b], [ex, ey, 0]); if (b > .01) { quad([...P[i], z1 - b], [...P[j], z1 - b], [...I[j], z1], [...I[i], z1], nrm([ex, ey, 1])); quad([...P[j], z0 + b], [...P[i], z0 + b], [...I[i], z0], [...I[j], z0], nrm([ex, ey, -1])); } }
  const T = THREE.ShapeUtils.triangulateShape(I.map(p => new THREE.Vector2(...p)), []); for (const s of [1, -1]) { const o = S.c.length; S.add(I.flatMap(p => [...p, s > 0 ? z1 : z0]), I.flatMap(() => [0, 0, s]), T.flatMap(t => s > 0 ? t : [t[0], t[2], t[1]]), col, id); if (on) I.forEach((p, i) => { const q = on(p[0], p[1], s); S.c[o + i * 3] = q[0]; S.c[o + i * 3 + 1] = q[1]; S.c[o + i * 3 + 2] = -7; }); } }
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], both = fn => { fn(1); fn(-1); };
const GRIP = crv([[1.15, -2.3], [.15, -4.4], [-1.0, -6.6], [-1.9, -8.4], [-2.6, -9.7], [-4.4, -10.3], [-6.4, -9.8], [-6.9, -8.6], [-6.2, -6.8], [-5.1, -4.8], [-4.3, -3.3], [-3.7, -2.2]], true, 3);
const inset = (P, k) => { const c = P.reduce((a, p) => [a[0] + p[0] / P.length, a[1] + p[1] / P.length], [0, 0]); return P.map(p => { const l = Math.hypot(p[0] - c[0], p[1] - c[1]); return [c[0] + (p[0] - c[0]) * (1 - k / l), c[1] + (p[1] - c[1]) * (1 - k / l)]; }); };
function make(hand) { const S = new Solid(), B = new Solid(), o = hand ? -1 : 1, AX = { ax: [1, 0, 0] };
  // --- what stays: the frame, the hammer, the guard, the grip, the barrel
  ext(S, [[-4.2, -1.12], [9.0, -1.12], [9.5, -1.45], [8.9, -2.25], [6.6, -2.42], [1.5, -2.6], [-3.8, -2.6], [-4.5, -1.9]], -.98, .98, .2, GREY, ID.frame);
  ext(S, crv([[-4.0, -1.2], [-5.6, -1.15], [-6.7, -.75], [-6.9, -1.15], [-6.0, -2.1], [-5.0, -3.7], [-3.6, -2.7]], true, 2), -.72, .72, .2, GREYD, ID.frame);
  ext(S, crv([[-4.5, -1.0], [-4.9, .3], [-5.9, 1.15], [-6.7, 1.35], [-6.9, .95], [-6.0, .2], [-5.5, -1.1]], true, 2), -.36, .36, .1, DIM, ID.lever);
  pipe(S, crv([[1.6, -2.5, 0], [1.9, -4.3, 0], [3.4, -5.1, 0], [5.1, -4.7, 0], [6.1, -3.5, 0], [6.3, -2.35, 0]], false, 4), .40, .40, GREY, ID.guard, 0, 7);
  ext(S, crv([[3.1, -2.4], [4.1, -2.4], [3.75, -3.3], [3.35, -4.2], [2.85, -4.35], [3.15, -3.4]], true, 2), -.3, .3, .08, BRASS, ID.trim);
  ext(S, GRIP, -.86, .86, .16, GREYD, ID.frame); { const W = inset(GRIP, .34); both(z => { ext(S, W, z * .8, z * 1.78, .52, '#8a4a1c', WOOD, (x, y, s) => s === z ? [(x - GX) / GW * (GW * GQ) / 1024 + (z === o ? 0 : 172 / 1024), (342 + (GY + GH - y) / GH * (GH * GQ - 4)) / 512] : [.5, .9]); for (const [x, y] of [[-1.9, -3.7], [-4.6, -8.8]]) { lathe(S, [x, y, 0], [[.40, z * 1.74], [.40, z * 1.92], [.01, z * 1.95]], 10, GOLDD, ID.trim, { ax: [0, 0, 1], out: z }); ext(S, box(x - .3, y - .06, x + .3, y + .06), z * 1.93, z * 1.99, 0, DARK, ID.dark); } }); }
  // (the maker's gold under the grip, where the note of each is cut)
  ext(S, [[-2.7, -9.8], [-6.2, -9.95], [-6.0, -10.55], [-4.4, -10.9], [-2.9, -10.45]], -.92, .92, .12, GOLD, ID.trim);
  // (on its outer side: the catch that holds the slide, the safety, a gold stud)
  ext(S, [[.6, -1.95], [4.6, -1.95], [4.6, -1.55], [2.6, -1.5], [1.4, -1.3], [.6, -1.35]], o * .95, o * 1.26, .06, DIM, ID.lever); ext(S, [[-4.3, -1.9], [-2.3, -1.75], [-2.3, -1.4], [-4.3, -1.25]], o * .95, o * 1.3, .08, DIM, ID.lever); both(z => lathe(S, [7.6, -1.75, 0], [[.27, z * .95], [.27, z * 1.12], [.01, z * 1.16]], 9, GOLD, ID.trim, { ax: [0, 0, 1], out: z }));
  lathe(S, [0, 0, 0], [[.76, 1.2], [.76, 17.3], [1.0, 17.42], [1.0, LEN - .12], [.86, LEN], [.52, LEN]], 14, SILVER, ID.barrel, AX); disc(S, [LEN - .02, 0, 0], .52, '#000000', ID.dark, { ax: [1, 0, 0], n: 10 }); lathe(S, [0, -1.42, 0], [[.40, 8.2], [.40, 16.9], [.01, 17.0]], 9, STEEL, ID.barrel, AX);
  // --- the slide: its body, the rib and its sights, where the round comes out, the knob
  const face = (x, y, s) => [(x - X0) * Q / 1024, ((Y1 - y) * Q + (s === o ? 0 : 170)) / 512];
  ext(B, [[-4.75, .2], [-4.0, -1.1], [8.7, -1.1], [9.4, -1.3], [10.2, -1.95], [16.9, -1.95], [17.3, -1.5], [17.3, 1.1], [17.0, 1.5], [-3.7, 1.5]], -1.14, 1.14, .24, BLUE2, ID.slide, face);
  ext(B, box(-1.2, 1.44, 16.7, 1.92), -.46, .46, .1, BLUED, ID.sight); for (const x of [3.0, 5.4, 7.8, 10.2, 12.6]) ext(B, box(x, 1.5, x + .32, 1.98), -.5, .5, .02, PALE, ID.trim);
  ext(B, [[-3.5, 1.45], [-.8, 1.45], [-1.0, 2.1], [-1.9, 2.75], [-3.3, 2.75]], -1.0, 1.0, .1, BLUED, ID.sight); ext(B, box(-3.36, 2.3, -1.6, 2.8), -.26, .26, 0, DARK, ID.dark); ext(B, [[14.2, 1.85], [16.9, 1.85], [16.9, 2.85], [16.3, 2.85]], -.24, .24, .04, BLUED, ID.sight);
  // (the ornament and the note stand a hair off the steel, so that they are gold from across a room)
  both(z => { const leaf = (x, y, a, l, w) => [[0, 0], [.3, .8], [.6, .8], [1, 0], [.6, -.8], [.3, -.8]].map(([u, v]) => [x + Math.cos(a) * u * l - Math.sin(a) * v * w, y + Math.sin(a) * u * l + Math.cos(a) * v * w]); for (const [a, l, w] of [[Math.PI / 2, 1.30, .36], [-Math.PI / 2, 1.22, .36], [0, 1.0, .30], [Math.PI, 1.0, .30]]) ext(B, leaf(8.5, .12, a, l, w), z * 1.1, z * 1.2, 0, GOLD, ID.trim);
    const y = STAFF[hand ? 1 : 3], x = 13.3, s = hand ? 1 : -1; ext(B, Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU, u = Math.cos(a) * .46, v = Math.sin(a) * .32; return [x + u * .94 - v * .34, y + u * .34 + v * .94]; }), z * 1.1, z * 1.2, 0, GOLD, ID.trim); ext(B, box(x + s * .30, y, x + s * .46, y - s * (hand ? 1.55 : 1.02)), z * 1.1, z * 1.19, 0, GOLD, ID.trim); });
  ext(B, box(2.1, .16, 6.5, 1.53), o * .5, o * 1.18, .02, DARK, ID.dark); ext(B, box(2.45, .38, 6.2, 1.47), o * .6, o * 1.215, .06, BRASS, ID.trim); ext(B, box(5.0, .7, 6.2, 1.0), o * .6, o * 1.24, .02, GOLDD, ID.trim);
  both(z => { lathe(B, [-3.0, .2, 0], [[.98, z * 1.1], [.98, z * 1.36], [.80, z * 1.5], [.01, z * 1.5]], 16, STEEL, ID.knob, { ax: [0, 0, 1], out: z }); for (const y of [-.5, -.17, .17, .5]) { const w = Math.sqrt(.62 - y * y); ext(B, box(-3.0 - w, .2 + y - .07, -3.0 + w, .2 + y + .07), z * 1.48, z * 1.54, 0, DARK, ID.dark); } });
  return { S, parts: [{ S: B, back: BACK, slide: true }] }; }
// every plain colour becomes its dab on the sheet
function dab(L, dabs) { const K = new Map(); for (const S of L) for (let i = 0; i < S.c.length; i += 3) { if (S.c[i + 2] === -7) { S.c[i + 2] = 0; continue; } const k = S.c.slice(i, i + 3).map(v => v.toFixed(3)).join(); if (!K.has(k)) { const n = dabs.length; dabs.push('#' + S.c.slice(i, i + 3).map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('')); K.set(k, [(368 + (n % 20) * 32) / 1024, (360 + Math.floor(n / 20) * 32) / 512]); } const q = K.get(k); S.c[i] = q[0]; S.c[i + 1] = q[1]; S.c[i + 2] = 0; } }
const HAVE = [null, null];
// one of the pair (0: his right hand's, 1: his left's), as the armoury hands a gun out
export function aria(hand = 0) { if (HAVE[hand]) return HAVE[hand]; const M = make(hand), dabs = []; dab([M.S, ...M.parts.map(p => p.S)], dabs); const g = handed('duet', M, { k: .98, H: [-2.25, -5.1], M: LEN, F: null }, { rake: .40, kick: .15, slip: 1.2, apart: true }); return HAVE[hand] = Object.assign(g, { tex: paint(hand, dabs), card: [-1, 0, 0, 0], polish: 1, hand }); }
// ---------- the slide after a shot ----------
// u: seconds since it. Back as the round leaves, a moment at the end of its travel, home again a little slower: 0 shut, 1 all the way back
export function slideAt(u) { return u < 0 || u > .20 ? 0 : u < .028 ? ease(u / .028) : u < .070 ? 1 : 1 - ease((u - .070) / .13); }
void lin;
