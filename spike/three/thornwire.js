// Steeliea's thorn wire ("Add the thorn wire to her as a weapon", 30 December 2026): a barbed steel line with a hook on the end of it, on a reel on her left wrist, so that both
// hands keep their knives. The reel is a part of her (reel: silver.js puts it on her as it does the rig on her thigh). The line goes from her to somebody else, over the edge of
// either one's picture, so it is laid straight into the room between the two of them, from where both are drawn: what of it goes round the back of him before he is, the rest after.
// What it is doing is F.thorn, kept by her sequences (spike/phrase/prowl.js): { D: who it is on, on: what of him, t0: when it was thrown, fly: how long it is in the air, n: how many
// times round him it goes (turns: or by the clock), tight: when it was pulled tight, off: when it was let go of, back: how long it takes to come in }. Nothing here writes to the game.
/* global S, ctx, FXL, drawFighterItem, PSX, PSY, reduceMotion */
import { Solid, TAU, cl, lerp, ease, sub, mul, nrm, cross, dot, mix, madd } from './shape.js';
import { ids, silver } from './ink.js';
const PEL = 0, CHE = 1, HEAD = 2, ELF = 3, HAF = 4, KNF = 7, FTF = 8, FTB = 10, TIP = 11;
const C = { plate: '#4d5566', plateDk: '#262b36', steel: '#c4ccd8', bright: '#eef3f9' };

// ---------- the reel: x toward her hand, y out from the back of her wrist, z across it ----------
const R = 3.25, ring = (y, r, n = 16) => Array.from({ length: n }, (_, k) => [Math.cos(k / n * TAU) * r, y, Math.sin(k / n * TAU) * r]), hoop = (x, r, n = 18) => Array.from({ length: n + 1 }, (_, k) => [x, Math.cos(k / n * TAU) * r, Math.sin(k / n * TAU) * r]);
function reelGeo() { const S = new Solid(), Y = R + .1;
  // the bracelet: a plate round her wrist between two rolled edges, thorns on the one by her hand
  S.loft([-1.7, 0, 1.7].map(x => hoop(x, R).slice(0, -1)), C.plate, silver); for (const x of [-1.8, 1.8]) S.path(hoop(x, R + .12), .30, .30, C.steel, silver + 1, 0, 6);
  for (let k = 0; k < 7; k++) { const h = (k + .5) / 7 * TAU, o = [0, Math.cos(h), Math.sin(h)], p = mul(o, R + .2); if (o[1] < .72) S.bar([1.8, p[1], p[2]], [2.9, p[1] + o[1] * .9, p[2] + o[2] * .9], .26, .03, C.bright, silver + 1, 0, 5); }
  // the drum on the back of it, and the wire wound on it
  S.loft([[Y - .3, 2.2], [Y + .3, 2.75], [Y + .55, 2.75], [Y + .75, 2.0], [Y + 1.75, 2.0], [Y + 1.95, 2.75], [Y + 2.25, 2.7], [Y + 2.6, 1.7]].map(([y, r]) => ring(y, r)), C.plateDk, silver);
  for (let i = 0; i < 4; i++) S.path([...ring(Y + .86 + i * .27, 2.16), ring(Y + .86 + i * .27, 2.16)[0]], .17, .17, i % 2 ? C.steel : C.bright, silver + 1, 0, 5);
  // its cap: a thorned stem wound in on itself
  { const Q = []; for (let i = 0; i <= 22; i++) { const t = i / 22, h = t * TAU * 1.7, r = lerp(2.3, .3, t); Q.push([Math.cos(h) * r, Y + 2.5 + .35 * t, Math.sin(h) * r]); } S.path(Q, .24, .13, C.bright, silver + 1, 0, 5); for (const i of [2, 6, 10, 14]) { const p = Q[i], o = nrm([p[0], 0, p[2]]); S.bar(p, madd(p, o, .75, [0, 1, 0], .3), .16, .02, C.bright, silver + 1, 0, 5); } }
  return S.geo(); }
// the hook, folded down along the back of her hand till it is thrown
function hookGeo() { const S = new Solid(), Y = R + .95; S.bar([2.4, Y, 0], [6.4, Y - .4, 0], .34, .30, C.steel, silver + 1, 0, 6); for (const a of [-1, 0, 1]) S.path([[6.2, Y - .4, 0], [7.5, Y - .3 + (a ? 0 : .5), a * .9], [7.3, Y + .5 + (a ? 0 : .5), a * 1.8], [6.1, Y + 1.0 + (a ? 0 : .3), a * 2.0]], .30, .06, C.bright, silver + 1, 0, 6); return S.geo(); }
let GEO = null;
export const reel = () => ({ stiff, fig }) => { if (!GEO) GEO = [reelGeo(), hookGeo()]; const drum = stiff(GEO[0]), hook = stiff(GEO[1]); fig.reel = { drum, hook };
  return (Q, q, f) => { const E = f.j3.E[1], H = f.j3.H[1], x = nrm(sub(H, E)), o = madd([0, .9, 0], mul(Q.Zz(Q.ts), -1), .55, Q.F(Q.ts), .15), y = nrm(madd(o, x, -dot(o, x))), z = cross(x, y), k = Q.sz * .94, p = madd(H, x, -4.4 * Q.sz);
    f.put(drum, x, y, z, p, k); f.put(hook, x, y, z, p, k); hook.visible = !f.wireOut; f.reelAt = madd(p, y, (R + 1.4) * k, x, 2.2 * k); }; };

// ---------- the line ----------
const INK = '#08090d', MID = '#9aa5b5', LIT = '#f3f7fc', BARB = '#dbe3ee', V = (a, b, u) => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u });
const trace = (c, P) => { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); };
// a stretch of it: dark under, steel over, a hair of light on it; and its barbs, one every so far along
function wire(c, P, o = {}) { if (P.length < 2) return; c.lineJoin = c.lineCap = 'round'; trace(c, P); c.strokeStyle = INK; c.lineWidth = 2.4; c.stroke(); c.strokeStyle = MID; c.lineWidth = 1.15; c.stroke(); c.save(); c.translate(-.25, -.4); trace(c, P); c.strokeStyle = LIT; c.globalAlpha *= .8; c.lineWidth = .5; c.stroke(); c.restore();
  const step = o.step || 10.5, bl = o.barb || 2.5, T = []; let d = o.from ?? step * .6; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], l = Math.hypot(b.x - a.x, b.y - a.y) || 1e-6; while (d <= l) { const p = V(a, b, d / l), t = { x: (b.x - a.x) / l, y: (b.y - a.y) / l }, n = { x: -t.y, y: t.x }, k = T.length % 2 ? 1 : -1; T.push([{ x: p.x - n.x * bl - t.x * 1.3 * k, y: p.y - n.y * bl - t.y * 1.3 * k }, { x: p.x + n.x * bl + t.x * 1.3 * k, y: p.y + n.y * bl + t.y * 1.3 * k }]); d += step; } d -= l; }
  for (const [col, w] of [[INK, 1.8], [BARB, .8]]) { c.beginPath(); for (const [a, b] of T) { c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); } c.strokeStyle = col; c.lineWidth = w; c.stroke(); } }
// the hook at the end of it, the way it is going
function claws(c, p, a) { c.save(); c.translate(p.x, p.y); c.rotate(a); c.lineJoin = c.lineCap = 'round'; c.beginPath(); c.moveTo(-3, 0); c.lineTo(5.4, 0); for (const s of [-1, 1]) { c.moveTo(4.6, 0); c.quadraticCurveTo(6.6, s * 2.2, 3.6, s * 4.2); c.lineTo(.6, s * 4.0); } for (const [col, w] of [[INK, 2.5], [LIT, 1.05]]) { c.strokeStyle = col; c.lineWidth = w; c.stroke(); } c.restore(); }

export function wires(figOf, flat) { if (typeof FXL === 'undefined' || typeof drawFighterItem === 'undefined') return;
  const out = (F, v) => ({ x: v.x + F.dep * PSX, y: v.y - F.dep * PSY });
  // a place on somebody as he is drawn (3D: from his bones), or where the game has it
  const bone = (F, fn, fall) => { const f = figOf(F); if (f && f.j3 && f.W && Math.abs(S.t - f.at) < .2) { const q = fn(f.j3, f); if (q) return out(F, flat(f, f.W(q))); } return out(F, fall(F.p)); }, pm = (a, b, u) => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u });
  // what of him it is round: its middle, the way it runs, half its width
  const HOLD = {
    ankle: D => [bone(D, j => mix(j.A[0], j.K[0], .16), p => pm(p[FTF], p[KNF], .16)), bone(D, j => j.K[0], p => p[KNF]), 4.6],
    ankles: D => { const a = bone(D, j => mix(j.A[0], j.K[0], .18), p => pm(p[FTF], p[KNF], .18)), b = bone(D, j => mix(j.A[1], j.K[1], .18), p => p[FTB]), l = Math.hypot(a.x - b.x, a.y - b.y), s = ease(cl((46 - l) / 26, 0, 1)), k = V(bone(D, j => j.K[0], p => p[KNF]), bone(D, j => j.K[1], p => p[KNF]), .5 * s); return [V(a, b, .5 * s), k, lerp(4.6, Math.min(13, Math.max(6.5, l / 2 + 4.4)), s)]; },   // (round the one while they are apart, and round both as they are drawn together)
    wrist: D => [bone(D, j => mix(j.H[0], j.E[0], .20), p => pm(p[HAF], p[ELF], .2)), bone(D, j => j.E[0], p => p[ELF]), 4.4],
    neck: D => [out(D, pm(D.p[CHE], D.p[HEAD], .46)), out(D, D.p[HEAD]), 6.4],
    trunk: D => [out(D, pm(D.p[PEL], D.p[CHE], .58)), out(D, D.p[CHE]), 15],
    blade: D => [out(D, pm(D.p[HAF], D.p[TIP], .60)), out(D, D.p[TIP]), 3.4] };
  const held = w => { const [m, e, r] = (HOLD[w.on] || HOLD.ankle)(w.D), l = Math.hypot(e.x - m.x, e.y - m.y) || 1, k = w.D.body && w.D.body.h || 1; return { m, a: { x: (e.x - m.x) / l, y: (e.y - m.y) / l }, r: r * k }; };
  const turnsOf = (w, t) => w.turns ? Math.max(0, w.turns(t)) : w.n * ease(cl((t - w.t0 - w.fly) / .11, 0, 1));
  // round him: the near half of each turn, or the far half
  function coils(c, w, front) { const t = S.t; if (t < w.t0 + w.fly || w.off) return; const n = turnsOf(w, t); if (n <= .05) return; const { m, a, r } = held(w), q = { x: -a.y, y: a.x }, s = a.y >= 0 ? 1 : -1, pitch = w.on === 'trunk' ? 7.4 : 3.5, N = Math.ceil(n * 18); let P = [];
    const flush = () => { if (P.length > 1) wire(c, P, { step: w.on === 'trunk' ? 9.5 : 7.5, from: 3, barb: 2.1 }); P = []; };
    for (let i = 0; i <= N; i++) { const h = i / 18 * TAU, sn = Math.sin(h), al = (h / TAU - n / 2) * pitch, nip = w.tight && t > w.tight ? .92 : 1; if (sn >= -1e-6 === front || Math.abs(sn) < 1e-6) { const u = Math.cos(h) * r * nip, v = sn * r * .36 * s + al; P.push({ x: m.x + q.x * u + a.x * v, y: m.y + q.y * u + a.y * v }); } else flush(); } flush(); }
  // from the reel to him: in the air, slack, tight, or coming in
  function line(c, A, w) { const t = S.t, f = figOf(A), p0 = bone(A, (j, g) => g.reelAt || j.H[1], p => p[6]); void f; let e, sag = 0, wave = 0, u = 1, end = false; const T = held(w).m;
    if (w.off) { u = 1 - ease(cl((t - w.off) / Math.min(w.back, Math.hypot(T.x - p0.x, T.y - p0.y) / 700 + .03), 0, 1)); if (u <= .02) return; e = V(p0, w.last || T, u); wave = 7 * u; end = true; }
    else { w.last = T; const g = (t - w.t0) / w.fly; if (g < 0) return; if (g < 1) { u = 1 - (1 - g) ** 1.6; e = V(p0, T, u); e.y -= (w.arc ?? 12) * Math.sin(Math.PI * g); wave = 8 * (1 - .5 * g); end = true; } else { e = T; const L = Math.hypot(T.x - p0.x, T.y - p0.y); if (!w.tight || t < w.tight) sag = Math.min(26, L * .13) * (1 - .6 * ease(cl((t - w.t0 - w.fly) / .2, 0, 1))); else wave = reduceMotion ? 0 : -1.8 * Math.exp(-(t - w.tight) * 11) * Math.sin((t - w.tight) * 95); } }
    const L = Math.hypot(e.x - p0.x, e.y - p0.y); if (L < 3) return; const n = { x: -(e.y - p0.y) / L, y: (e.x - p0.x) / L }, N = 26, P = []; for (let i = 0; i <= N; i++) { const k = i / N, q = V(p0, e, k), b = Math.sin(Math.PI * k), o = wave < 0 || wave === 0 ? wave * b : wave * Math.sin(k * 9 - t * 46) * b * (.4 + .6 * k); P.push({ x: q.x + n.x * o, y: q.y + n.y * o + sag * 4 * k * (1 - k) }); }
    wire(c, P); if (end) { const a = P[N - 2], b = P[N]; claws(c, b, w.off ? Math.atan2(b.y - p0.y, b.x - p0.x) : Math.atan2(b.y - a.y, b.x - a.x)); } }
  // each man is set down in his turn, far to near: what is behind him first, then him, then what is before him; and the line once both of them are down (or, she being behind him, before he is)
  const seen = new Map(), far = (A, w) => A.dep > w.D.dep + 8;
  function round(F, draw, shift) { const L = S.F.filter(q => q && q.thorn && q.thorn.D && (q === F || q.thorn.D === F)); if (!L.length) return draw(); const on = fn => { ctx.save(); if (shift) ctx.translate(-F.dep * PSX, F.dep * PSY); try { fn(ctx); } finally { ctx.restore(); } }, fr = S._rf;
    for (const A of L) { const w = A.thorn; if (w.D === F) on(c => { if (far(A, w)) line(c, A, w); coils(c, w, false); }); } const r = draw();
    for (const A of L) { const w = A.thorn; if (w.D === F) on(c => coils(c, w, true)); const s = seen.get(A) || {}; if (F === A) s.a = fr; if (F === w.D) s.d = fr; seen.set(A, s); if (s.a === fr && s.d === fr && !far(A, w)) on(c => line(c, A, w)); } return r; }
  const put = FXL.put; FXL.put = function (F) { return FXL.sprite(F) ? round(F, () => put.call(this, F), false) : put.call(this, F); };
  const df = drawFighterItem; drawFighterItem = function (F) { const a = arguments; return ctx.canvas && ctx.canvas.ownFigure ? df.apply(this, a) : round(F, () => df.apply(this, a), true); }; }   // eslint-disable-line no-global-assign
