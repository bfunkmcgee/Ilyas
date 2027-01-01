// Before the fight on Lamplight Street, filmed in the round: Qadir waits alone at his own door, both hands on the axe; Ilyas comes over the wet road to him, and they
// talk (Veil_lore, LN63, word for word). sk_story.js says when each beat of it begins (S.story.talk.at) and which shot is up (UFILM.view): a line stands until the
// player moves it on, so nothing here runs on a clock from the first moment to the last. What each of them is about is written by the beat ([beat, how long after it
// began, what, over how long]), one on top of the other, and what their weight makes of it is worked out as it goes (step), from the first beat on, so that the same
// beats come out the same. The street is lamplight.js's, a held body hold.js's. Nothing here writes to the game.
import * as THREE from 'three';
import { inkOf } from './figs.js';
import { MAXW, MAXH, mat } from './ink.js';
import { cl, lerp, ease, madd, mix, nrm, sub, add, mul, cross, len, dot } from './shape.js';
import { KB, NEAR, FAR, DOOR, POST, WALL } from './lamplight.js';
import { hold } from './hold.js';
import { stir, bump, Follow } from './alive.js';
import { lit0 } from './reel.js';
import { place, tipped, lids, hisLids, lens, rain } from './carry.js';
import { COL } from './model.js';
import * as FX from './smoke.js';
/* global S, hero, reduceMotion, acc, DT, voOf */
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), v3 = q => [q.x, q.y, q.z], UP = [0, 1, 0], seg = (t, a, b) => ease((t - a) / (b - a)), rnd = i => { const h = Math.sin(i * 127.1 + 3.7) * 43758.5453; return h - Math.floor(h); };
export const film = { shot: null, n: 0, ms: 0, fine: 1, auto: true, slow: 0, was: 0, cam: null, at: null };
// ---------- where it happens ----------
// Q0: where Qadir waits; K1: where Ilyas stops in the road, K2: on the flags before him; Q2: where Qadir's walk ends. [x, z], as lamplight.js has the street
const Q0 = [250, -189], K0 = [170, 306], K1 = [190, -34], K2 = [198, -141], Q2 = [398, -166], toward = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]), AXE = [239, -170], D0 = nrm([K2[0] - Q0[0], 0, K2[1] - Q0[1]]), SIDE = [-D0[2] * -1, 0, D0[0] * -1];   // (D0: from Qadir to him; SIDE: off that line to the road's side)
const groundAt = z => z < FAR ? KB : 0;
// ---------- who does what, by the beat ----------
// legs: [beat, after, how long, to, which way he faces at the end of it]
const WALKS = { k: { from: K0, yaw: toward(K0, K1), legs: [['door', .1, 4.4, K1, toward(K1, Q0)], ['go', 0, 1.75, K2, toward(K2, Q0)], ['walk', .7, 1.0, K2, toward(K2, Q2)]], feet: [[8.6, 4], [-8.6, -5]], v: 1 }, q: { from: Q0, yaw: toward(Q0, K1) - .08, legs: [['go', 1.05, .95, Q0, toward(Q0, K2) + .10], ['turn', 0, 3.0, Q2, Math.PI / 2 + .05], ['square', 0, 1.15, Q2, toward(Q2, K2)]], feet: [[11.5, 3], [-11.5, -3]], v: 1 } };
// one thing on top of another: from wherever it had got to, to the next, over so long
function fold(Q, B, T, first, mx) { let v = first; for (const [b, d, x, w] of Q) { const t0 = B[b]; if (t0 == null || T < t0 + d) continue; v = mx(v, x, w ? ease((T - t0 - d) / w) : 1); } return v; }
const num = (Q, B, T, first = 0) => fold(Q, B, T, first, lerp);
// (where a hand or his eyes are to be: a place each, worked out from how he stands now)
const spot = (Q, B, T, c, first) => { let v = first(c); for (const [b, d, f, w] of Q) { const t0 = B[b]; if (t0 == null || T < t0 + d) continue; const u = w ? ease((T - t0 - d) / w) : 1; v = u >= 1 ? f(c) : mix(v, f(c), u); } return v; };
const M = {
  k: { lean: [['door', 0, .06, 0], ['door', 3.9, .015, .7], ['guest', 0, .03, 1], ['never', .1, -.01, .9], ['finish', 1.2, .05, 1.2], ['go', 0, .13, .5], ['go', 1.2, .035, .7], ['yes', .1, .05, .8], ['good', .5, .02, .8], ['walk', .8, .03, .9], ['square', .7, .10, .8]],
    sink: [['square', .7, 3.5, .8]],
    side: [['door', 3.9, .02, .8], ['guest', .2, -.03, 1.1], ['never', .3, .02, .8], ['go', .1, 0, .5], ['go', 1.9, -.02, 1], ['yes', .2, .015, 1], ['good', .75, .035, .25], ['good', 1.15, .012, .7], ['turn', .1, -.02, .9]],
    bear: [['door', 4.2, .55, .9], ['guest', .4, -.5, 1.3], ['finish', .9, .5, 1.4], ['go', 0, 0, .3], ['go', 2.0, .45, .9], ['ask', 1.0, -.35, 1.3], ['good', .8, .1, .5], ['walk', 1.6, .5, .9]],
    ts: [['yes', .35, .10, .6], ['good', .6, 0, .6]], tilt: [['guest', .2, .07, .8], ['never', .1, -.03, .6], ['finish', .9, .05, 1], ['go', .2, 0, .6], ['yes', .2, -.04, .8], ['good', 1.0, .05, .9]],
    look: [['door', 1.5, 'face', 1.0], ['finish', 1.35, 'low', .7], ['go', 0, 'kerb', .4], ['go', 1.15, 'face', .6], ['cup', 4.6, 'low', .5], ['cup', 5.4, 'face', .6], ['ask', 1.7, 'low', .5], ['yes', .55, 'face', .45], ['good', 1.0, 'hand', .4], ['good', 1.9, 'face', .5]],
    no: [['never', .55, 1, .3], ['never', 1.7, 0, .5]], L: [['ask', 1.6, 'coat', .75], ['good', .3, 'rest', .8]], R: [['square', .75, 'hilt', .55]] },
  q: { lean: [['door', 0, .17, 0], ['door', 2.7, .06, .9], ['lamb', .1, .02, .8], ['finish', .3, .07, .7], ['go', .6, .02, .9], ['cup', 0, .035, .8], ['ask', .15, .11, 1.0], ['yes', .2, .08, .8], ['good', .15, .04, .5], ['good', .7, .10, .5], ['leave', .1, .04, .5], ['turn', .1, .05, .5], ['last', .6, .02, 1], ['square', .5, .13, .9]],
    sink: [['square', .5, 6, .9]],
    side: [['door', .5, .02, 1.5], ['host', .3, -.02, 1.2], ['lamb', .5, .045, .7], ['lamb', 2.0, 0, .8], ['cup', 1.6, -.03, 1.1], ['ask', .2, 0, .9], ['last', 1.4, .02, 1]],
    bear: [['door', 0, -.7, 0], ['door', 2.9, .3, 1], ['lamb', .4, .55, .9], ['finish', .4, -.3, 1.1], ['go', 1.0, 0, .3], ['cup', .4, -.5, 1.1], ['ask', .2, .2, 1.1], ['good', .6, .35, .5], ['turn', 0, 0, .3], ['last', .5, -.5, 1.1]],
    ts: [['lamb', .4, -.24, .6], ['lamb', 1.9, 0, .7], ['good', .55, .22, .5], ['leave', .05, 0, .5]], tilt: [['door', 0, .05, 0], ['door', 2.7, 0, .8], ['host', 1.6, .05, .7], ['lamb', .4, -.07, .6], ['finish', .3, .06, .7], ['cup', 1.8, -.05, .8], ['ask', .8, .05, .9], ['good', .3, .02, .5], ['last', .4, -.04, .8]],
    look: [['door', 2.6, 'face', .7], ['lamb', .45, 'inside', .55], ['lamb', 1.55, 'face', .6], ['go', .3, 'boots', .4], ['go', 1.1, 'face', .7], ['cup', 1.9, 'away', .7], ['cup', 4.1, 'face', .5], ['ask', .15, 'coat', .45], ['ask', .95, 'face', .5], ['turn', 0, 'ahead', .5], ['last', .5, 'low', .9], ['last', 1.5, 'far', .8], ['square', 0, 'face', .5]],
    no: [], drop: [['door', 0, .5, 0], ['door', 2.7, 0, .7], ['good', .1, 1, .9], ['turn', 0, .2, .6], ['last', .2, .7, 1.4]],
    L: [['lamb', .3, 'show', .6], ['lamb', 1.6, 'axe', .7], ['ask', 0, 'rest', .8], ['good', .35, 'his', .7], ['leave', 0, 'rest', .7], ['square', .5, 'axe', .5]], R: [],
    axe: [['turn', 0, 'haul', .45], ['turn', .45, 'carry', .55], ['square', .45, 'ready', .7]] } };
// ---------- his feet, and the way he goes ----------
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), turnTo = (a, b, u) => a + wrap(b - a) * u, face = y => [Math.sin(y), 0, Math.cos(y)], right = f => [-f[2], 0, f[0]], SW = .42;
// (how far along a leg he has got: off the mark, on, and to a stop)
const along = (t, D) => { const r = Math.min(.55, D * .4), v = 1 / (D - r); t = cl(t, 0, D); return t < r ? v * t * t / (2 * r) : t < D - r ? v * (t - r / 2) : 1 - v * (D - t) ** 2 / (2 * r); };
let WAY = { k: null, q: null };
function way(who, B) { const W = WALKS[who], key = W.legs.map(l => B[l[0]] ?? '-').join(), was = WAY[who]; if (was && was.key === key) return was; let p = W.from, y = W.yaw; const legs = [], steps = [[], []], stand = (q, a, i) => madd([q[0], 0, q[1]], right(face(a)), W.feet[i][0], face(a), W.feet[i][1]), first = [0, 1].map(i => [...stand(p, y, i), y]);
  for (const [b, d, D, to, end] of W.legs) { if (B[b] == null) continue; const a = B[b] + d, far = Math.hypot(to[0] - p[0], to[1] - p[1]), h = far > 14 ? toward(p, to) : end, g = { a, D, p, to, y0: y, h, end, far }; legs.push(g); const n = Math.max(2, Math.round(D / .57)), P = D / n, sw = Math.min(SW, P * .8), i0 = wrap(h - y) > 0 ? 1 : 0; for (let k = 0; k < n; k++) { const i = (i0 + k) % 2, t = a + k * P * .97, l = t + sw, q = k >= n - 2 ? [...stand(to, end, i), end] : (() => { const at = at1(g, l + (2 * P - sw) * .5), yy = yaw1(g, l + .1), s = stand(at, yy, i); if (far > 14) { const c = s[2]; if (Math.abs(c - FAR) < 14) s[2] = c < FAR ? FAR - 14 : FAR + 15; } return [...s, yy]; })(); steps[i].push([t, l, q]); } p = to; y = end; }
  return WAY[who] = { key, legs, steps, first, W }; }
const at1 = (g, T) => { const u = along(T - g.a, g.D); return [lerp(g.p[0], g.to[0], u), lerp(g.p[1], g.to[1], u)]; }, yaw1 = (g, T) => { const w = Math.min(.6, g.D * .5); return turnTo(turnTo(g.y0, g.h, ease((T - g.a) / w)), g.end, ease((T - g.a - g.D + w) / w)); };
function root(w, T) { let p = w.W.from, y = w.W.yaw, go = 0; for (const g of w.legs) if (T >= g.a) { p = at1(g, T); y = yaw1(g, T); go = g.far > 14 ? seg(T, g.a, g.a + .35) * (1 - seg(T, g.a + g.D - .45, g.a + g.D)) : 0; } return { p, y, go }; }
const SWING = [[0, .50], [.22, .74], [.58, .10], [.86, -.24], [1, -.24]], pitch = u => { let i = 0; while (i < 3 && u > SWING[i + 1][0]) i++; const [a, x] = SWING[i], [b, y] = SWING[i + 1]; return lerp(x, y, ease((u - a) / (b - a))); };
function foot(w, i, T) { let q = w.first[i], g = groundAt(q[2]), up = 0, pit = 0, on = 1, was = -9, next = 99, big = 1; for (const [a, b, e] of w.steps[i]) { const d = Math.hypot(e[0] - q[0], e[2] - q[2]); if (T >= b) { q = e; g = groundAt(e[2]); was = b; big = cl(d / 40, .15, 1); } else if (T > a) { const u = (T - a) / (b - a), g1 = groundAt(e[2]), hop = Math.abs(g1 - g), k = cl(d / 40, .15, 1); up = Math.sin(Math.PI * Math.min(1, u * 1.1)) * (2.2 + 2.6 * k + hop * .5); pit = pitch(u) * k; g = lerp(g, g1, ease(g1 > g ? u * 1.7 : (u - .4) / .6)); const e1 = ease(u); q = [lerp(q[0], e[0], e1), 0, lerp(q[2], e[2], e1), turnTo(q[3], e[3], e1)]; on = 0; break; } else { next = a; big = Math.max(big * 0, cl(d / 40, .15, 1)); break; } }
  if (on) pit = (T - was < .14 ? -.24 * (1 - ease((T - was) / .14)) : 0) + .5 * big * seg(T, Math.max(was + .01, next - .25), next); const o = tipped(pit), a = q[3] + (i ? 1 : -1) * .14, f = face(a); return { p: [q[0] + f[0] * o[0], g + o[1] + up, q[2] + f[2] * o[0]], g, on, toe: nrm([f[0] * Math.cos(pit), -Math.sin(pit), f[2] * Math.cos(pit)]) }; }
// ---------- how he stands ----------
const SIZE = { k: { up: 76.6, T: 48.43 * .985, leg: 73.8 * .985, wide: 19.5 }, q: { up: 83.4, T: 45.91 * .985, leg: 81.08 * .985, wide: 24 } };
function hips(who, w, B, T) { const z = SIZE[who], r = root(w, T), f = face(r.y), R = right(f), a = foot(w, 0, T), b = foot(w, 1, T), d = sub(a.p, b.p), apart = Math.abs(d[0] * f[0] + d[2] * f[2]), bear = num(M[who].bear, B, T) * (1 - r.go); let y = (a.g + b.g) / 2 + z.up - apart * apart * .0022 - .9 * Math.abs(bear) - num(M[who].sink || [], B, T); const mid = [(a.p[0] + b.p[0]) / 2, 0, (a.p[2] + b.p[2]) / 2], P = madd(mix(mid, [r.p[0], 0, r.p[1]], Math.max(.35, r.go)), R, bear * 4.6 + r.go * 0); for (const q of [a, b]) if (q.on) { const h = Math.hypot(q.p[0] - P[0], q.p[2] - P[2]); y = Math.min(y, q.p[1] + Math.sqrt(Math.max(900, z.leg * z.leg - h * h)) + 2); } P[1] = y; return { P, f, R, r, a, b, bear, ph: cl(-(d[0] * f[0] + d[2] * f[2]) / 58, -1, 1) }; }
function stands(who, B, T) { const w = way(who, B), h = hips(who, w, B, T), y = [-2, -1, 1, 2].map(i => hips(who, w, B, T + i * .045).P[1]); h.P[1] = y[0] * .13 + y[1] * .23 + h.P[1] * .28 + y[2] * .23 + y[3] * .13; const m = M[who], z = SIZE[who], n = who === 'k' ? 2 : 7; h.P = madd(h.P, h.R, .8 * stir(T * .5, n), h.f, .5 * stir(T * .43, n + 3)); const l = num(m.lean, B, T) + h.r.go * .02, s = num(m.side, B, T) - .010 * h.bear; h.u = nrm(madd(mul(UP, Math.cos(l)), h.f, Math.sin(l), h.R, s)); h.C = madd(h.P, h.u, z.T); h.lean = l; h.T = T; h.who = who; h.B = B; h.z = z; return h; }
const headOf = c => madd(c.C, c.u, 24, c.f, 3), shoulder = (c, s) => madd(c.C, c.u, 1.5, c.R, s * 15.5);
// a hand at his side, and swinging as he walks. s: 1 the right, -1 the left
const hang = (c, s) => { const k = c.ph * s * (c.r.go > .02 ? 1 : .25); return madd(c.P, c.R, s * (c.z.wide - 2 * Math.max(0, k)), UP, -5 + 6 * k * k + 2 * k, c.f, 3.5 + 17 * k); };
// where hands go
const HANDS = { rest: (c, s) => hang(c, s), hilt: c => madd(c.P, c.R, 20, UP, 1, c.f, 5),
  // (Ilyas: his palm on his coat, where the lining has what he brought: no word of it here)
  coat: c => madd(c.C, c.u, -16.5, c.f, 13.5, c.R, 5),
  // (Qadir: over his shoulder at his own lit window; on the axe; on Ilyas's shoulder)
  show: c => madd(c.C, c.u, -20, c.R, -30, c.f, 15), axe: c => c.axe.left, his: c => madd(shoulder(c.o, 1), UP, 1.4, c.o.f, 2.5, c.o.R, -1) };
const EYES = { face: c => madd(headOf(c.o), UP, 1.5), low: c => madd(c.P, c.f, 62, UP, -30), ahead: c => madd(c.P, c.f, 200, UP, 50), far: c => madd(c.P, c.f, 200, UP, 66, c.R, -30), kerb: c => [c.P[0], KB, FAR - 14], boots: c => madd(c.o.P, UP, -50), coat: c => madd(headOf(c.o), UP, -15, c.o.R, 3), hand: c => shoulder(c.o, 1), away: c => madd(c.P, c.f, 90, UP, 30, SIDE, 120), inside: c => [DOOR - 110, KB + 96, WALL - 10], down: c => madd(c.P, c.f, 46, UP, -70) };
const eyes = (c, k) => k === 'hand' ? madd(c.C, c.f, 60, c.R, 20, UP, -12) : EYES[k](c);
// his axe: p where his right hand has it, d which way its head is from there, s how far it has been slid through his hand (measured, below); left: where his other hand is on it
const AX = { reach: 74.3, butt: -27 };
const HOLDS = { stood: c => ({ p: [AXE[0], KB + AX.reach - AX.butt - 13, AXE[1]], d: nrm([.03, -1, -.05]), s: -AX.butt - 13 }), haul: c => ({ p: madd(c.P, c.R, 20, UP, 12, c.f, 16), d: nrm(madd(mul(UP, -.55), c.f, .8, c.R, .1)), s: -6 }), carry: c => ({ p: madd(c.C, c.R, 17, c.u, -25, c.f, 17), d: nrm(madd(mul(UP, .80), c.f, -.62, c.R, .04)), s: 10 }), across: c => ({ p: madd(c.P, c.R, 9, UP, 13, c.f, 20), d: nrm(madd(mul(UP, .72), c.f, .42, c.R, .30)), s: 0 }), ready: c => ({ p: madd(c.P, c.R, 12, UP, 12, c.f, 21), d: nrm(madd(mul(UP, .70), c.f, .38, c.R, .52)), s: 0 }) };
function axe(c, B, T) { let v = HOLDS.stood(c); for (const [b, d, k, w] of M.q.axe) { if (B[b] == null || T < B[b] + d) continue; const u = ease((T - B[b] - d) / w), x = HOLDS[k](c); v = { p: mix(v.p, x.p, u), d: nrm(mix(v.d, x.d, u)), s: lerp(v.s, x.s, u) }; } const st = B.turn == null || T < B.turn, dn = v.d; v.left = st ? madd(v.p, dn, -9.5) : madd(v.p, dn, -21); return v; }
// ---------- what their weight makes of it, a sixtieth of a second at a time ----------
let ST = null; const DTB = 1 / 60;
const fresh = () => ({ i: -1, k: { ch: new Follow(12, .62), r: new Follow(11.5, .62), l: new Follow(10.5, .62), e: new Follow(9, .85) }, q: { ch: new Follow(10.5, .66), r: new Follow(11, .7), l: new Follow(9.5, .66), e: new Follow(8.5, .85) }, now: null, was: null });
// how surely a hand has hold of something that is where it is
const grips = (who, B, T) => who === 'k' ? [0, 0] : [1, cl(1 - (B.lamb != null ? seg(T, B.lamb + .25, B.lamb + .4) : 0) + (B.lamb != null ? seg(T, B.lamb + 2.1, B.lamb + 2.35) : 0) - (B.ask != null ? seg(T, B.ask, B.ask + .15) : 0) + (B.good != null ? seg(T, B.good + .98, B.good + 1.12) : 0) - (B.leave != null ? seg(T, B.leave - .02, B.leave + .1) : 0) + (B.square != null ? seg(T, B.square + .95, B.square + 1.1) : 0), 0, 1)];
function step(B) { const s = ST, i = ++s.i, T = i * DTB, c = { k: stands('k', B, T), q: stands('q', B, T) }, out = {}; c.k.o = c.q; c.q.o = c.k; c.q.axe = axe(c.q, B, T);
  for (const who of ['k', 'q']) { const c1 = c[who], F = s[who], m = M[who], acc1 = (n, x) => { const p = F[n + '1'] || x, p2 = F[n + '2'] || p; F[n + '2'] = p; F[n + '1'] = x; return mul(add(sub(x, p), sub(p2, p)), 1 / (DTB * DTB)).map(v => cl(v, -1200, 1200)); }, aP = acc1('P', c1.P), u = nrm(F.ch.step(sub(c1.C, c1.P), DTB, mul(aP, -.30))), C = madd(c1.P, u, c1.z.T), aC = acc1('C', C), g = grips(who, B, T); c1.C = C; c1.u = u; if (who === 'q') c1.axe = axe(c1, B, T);
    const H = [1, -1].map((sd, j) => { const goal = who === 'q' && !j ? c1.axe.p : spot(j ? m.L : m.R, B, T, c1, x => who === 'q' && j ? x.axe.left : hang(x, sd)), f = goal && F[j ? 'l' : 'r']; const x = f.step(sub(goal, C), DTB, mul(aC, -.18)); if (g[j] > .97) f.x = sub(goal, C); return mix(add(C, x), goal, g[j]); });
    // (Array order: his right hand, his left) and what he looks at, a little before the rest of him
    const no = num(m.no, B, T), e = add(F.e.step(spotEyes(m.look, B, T, c1), DTB), mul(c1.R, 0)); out[who] = { P: c1.P, C, H: [...H[0], ...H[1]], e, no: [no], ax: who === 'q' ? [...c1.axe.p, ...c1.axe.d, c1.axe.s] : [0] }; }
  s.was = s.now || out; s.now = out; }
function spotEyes(Q, B, T, c) { let v = eyes(c, c.who === 'k' ? 'face' : 'down'); for (const [b, d, k, w] of Q) { if (B[b] == null || T < B[b] + d) continue; v = mix(v, eyes(c, k), ease((T - B[b] - d) / w)); } return v; }
// spot() with names
for (const who of ['k', 'q']) for (const n of ['L', 'R']) M[who][n] = M[who][n].map(([b, d, k, w]) => [b, d, c => HANDS[k](c, n === 'R' ? 1 : -1), w]);
function upTo(B, T) { if (!ST || T < (ST.i - 1) * DTB - .001) { ST = fresh(); WAY = { k: null, q: null }; } let n = 0; while (ST.i * DTB < T && n++ < 6000) step(B); const u = cl(T / DTB - (ST.i - 1), 0, 1), o = {}; for (const who of ['k', 'q']) { o[who] = {}; for (const n1 in ST.now[who]) o[who][n1] = mix2(ST.was[who][n1], ST.now[who][n1], u); } return o; }
const mix2 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
// how he breathes: slow, and a longer one out at "Good."
const breath = (who, B, T) => Math.sin(T * (who === 'k' ? 1.75 : 1.5) + (who === 'k' ? 0 : 1.3)) * .7 + (who === 'q' && B.good != null ? 1.6 * bump(T, B.good - .5, B.good + .35) : 0) + (who === 'k' && B.ask != null ? 1.1 * bump(T, B.ask + 1.5, B.ask + 2.6) : 0);
// the two of them as they are to be held (hold.js)
function held(who, B, T, s) { const c = stands(who, B, T), m = M[who], x = s[who], br = breath(who, B, T), C = madd(x.C, UP, .5 * br), H = [x.H.slice(0, 3), x.H.slice(3)], w = c.r.go; let l = x.e; if (x.no[0] > .01) { const d = sub(l, C), n = len(d); l = madd(l, c.R, x.no[0] * n * .13 * Math.sin((T - B.never - .55) * 7.2)); }
  { const d = sub(l, C), f = c.f, w0 = d[0] * f[0] + d[2] * f[2], need = .55 * Math.abs(d[1]) - w0; if (need > 0) l = madd(l, f, need); const n = len(sub(l, C)); l = madd(l, UP, n * (.010 * stir(T * .8, who === 'k' ? 7 : 2) + .006 * br), c.R, n * .012 * stir(T * .7, who === 'k' ? 9 : 4)); }
  const o = { P: x.P, C, f: nrm(madd(c.f, UP, -Math.sin(c.lean) * .5)), H, A: [c.a.p, c.b.p], toe: [c.a.toe, c.b.toe], K: [nrm(madd(c.f, c.R, .14, UP, .2)), nrm(madd(c.f, c.R, -.14, UP, .2))], nape: .46, palms: true, bar: [null, null], blade: null, look: l, ts: num(m.ts, B, T) - .17 * c.ph * w, th: .16 * c.ph * w, bow: [lerp(-1, 1.6, cl(c.lean * 5, 0, 1)), 1.4 * w * c.ph - 1.2 * c.bear], tilt: num(m.tilt, B, T), heave: 1.1 * br - 1.5 * (m.drop ? num(m.drop, B, T) : 0), c };
  if (who === 'q') { const a = x.ax, d = nrm(a.slice(3, 6)); o.H[0] = a.slice(0, 3); o.blade = d; o.slide = a[6]; const near = len(sub(o.H[1], madd(o.H[0], d, B.turn == null || T < B.turn ? -9.5 : -21))) < 4; if (near) o.bar[1] = mul(d, -1); }
  return o; }
// a hand laid flat on something: the way its fingers go and the way its back looks (x, y), as far as w
function flat(e, i, x, y, w) { if (w < .02) return; const m = e.f.open[i]; if (!m.visible) return; const R = e.f.root.matrix.clone().invert(), M = m.matrix, el = M.elements, k = Math.hypot(el[0], el[1], el[2]), dir = v => v3(V3(...v).transformDirection(R)), X0 = [el[0] / k, el[1] / k, el[2] / k], Y0 = [el[4] / k, el[5] / k, el[6] / k], X = nrm(mix(X0, dir(x), w)), Y1 = nrm(mix(Y0, dir(y), w)), Y = nrm(madd(Y1, X, -dot(Y1, X))), Z = cross(X, Y); M.set(X[0] * k, Y[0] * k, Z[0] * k, el[12], X[1] * k, Y[1] * k, Z[1] * k, el[13], X[2] * k, Y[2] * k, Z[2] * k, el[14], 0, 0, 0, 1); m.matrixWorldNeedsUpdate = true; }
// ---------- the shots ----------
// each is given s (how long it has been up), k and q (the two of them) and B (the beats), and says where the lens is (p), what it looks at (t), how wide across the
// narrow side of the picture (fov)
const AT = { k1: [187, 139, -35], k2: [200, KB + 138, -141], q0: [247, KB + 144, -185], q2: [405, KB + 143, -167] };   // (where a face of theirs is, standing)
const drift = (s, w = 3.2) => 1 - Math.exp(-s / w);
const SHOTS = {
  // over the road from the Lantern: he waits at his door, and Ilyas comes in past us. (carry.js, `in`: the same place, when it is over)
  door(s) { const e = drift(s, 5); return { p: [DOOR - 10, 40, lerp(272, 236, e)], t: [DOOR + 2, lerp(104, 100, e), -60], fov: 45, focus: [Q0[0], KB + 80, Q0[1]], zR: 900 }; },
  // over Ilyas's shoulder, up at him
  host(s, k, q) { const e = drift(s); return { p: [lerp(211, 210, e), 118, lerp(46, 37, e)], t: [lerp(234, 236, e), KB + 104, Q0[1]], fov: 47, focus: v3(q.chest), zR: 520, dim: .62 }; },
  guest(s, k, q) { const e = drift(s), h = AT.k1; return { p: [h[0] + lerp(25, 22, e), h[1] - 3, h[2] - lerp(76, 70, e)], t: [h[0] + 5, h[1] - 8, h[2]], fov: 41, focus: h, zR: 300 }; },
  lamb(s, k, q) { const e = drift(s), h = AT.q0; return { p: [h[0] - lerp(30, 27, e), h[1] - 15, h[2] + lerp(80, 73, e)], t: [h[0] - 5, h[1] - 10, h[2]], fov: 44, focus: h, zR: 300, soft: .46, grade: [1.02, 1.0, .98] }; },
  never(s, k, q) { const e = drift(s), h = AT.k1; return { p: [h[0] - lerp(20, 17, e), h[1] - 6, h[2] - lerp(56, 50, e)], t: [h[0] - 4, h[1] - 3, h[2]], fov: 40, focus: h, zR: 240 }; },
  // the two of them, and what is between them
  finish(s) { const e = drift(s, 5); return { p: [lerp(292, 288, e), 86, lerp(134, 124, e)], t: [194, 100, -154], fov: 48, focus: [226, 100, -110], zR: 760 }; },
  // his boot on the kerb, and up to his face: he has come as near as that
  up(s, k, q) { const e = ease((s - .30) / 1.5), h = AT.k2; return { p: mix([276, KB + 9, -96], madd([K2[0], KB + 139, K2[1]], D0, -56, SIDE, 40), e), t: mix([200, KB + 6, -124], madd(h, UP, -6, D0, -2), e), fov: lerp(50, 42, e), focus: mix([200, KB + 10, -124], h, e), zR: 300 }; },
  cup(s, k, q) { const e = drift(s), h = AT.q0, a = AT.k2; return { p: madd(a, D0, lerp(41, 37, e), SIDE, lerp(25, 24, e), UP, -5), t: madd(h, SIDE, 4, UP, -7), fov: 42, focus: h, zR: 300, dim: .6, soft: .52, grade: [1.06, 1.04, 1.02] }; },
  ask(s, k, q) { const e = drift(s, 2.6), h = AT.q0; return { p: madd(h, D0, lerp(52, 41, e), SIDE, lerp(13, 11, e), UP, -4), t: madd(h, UP, -4, SIDE, 1), fov: 40, focus: h, zR: 200, soft: .36, grade: [.92, .90, .88] }; },
  yes(s, k, q) { const e = drift(s), h = AT.k2; return { p: madd(h, D0, lerp(-52, -48, e), SIDE, 29, UP, -8), t: madd(h, UP, -15, SIDE, 1), fov: 51, wide: 52, focus: h, zR: 240 }; },
  good(s, k, q) { const e = drift(s), h = mix(AT.k2, AT.q0, .5); return { p: madd(h, SIDE, lerp(112, 104, e), D0, 16, UP, -12), t: madd(h, UP, -12, D0, 1), fov: 51, focus: madd(h, SIDE, 14), zR: 340, dim: .85, soft: .7, grade: [1.1, 1.08, 1.06] }; },
  // he turns his back and walks off his distance, and Ilyas lets him
  walk(s, k, q) { const e = drift(s, 4); return { p: [lerp(96, 102, e), lerp(108, 112, e), lerp(-14, -20, e)], t: [lerp(262, 282, e), KB + 82, -160], fov: 47, wide: 54, focus: v3(q.chest), zR: 620, dim: .8 }; },
  // from behind Ilyas, low, as he turns round to him
  square(s, k, q) { const e = drift(s, 2.4), a = v3(k.pel); return { p: [a[0] - lerp(104, 96, e), KB + lerp(52, 56, e), a[2] + lerp(74, 70, e)], t: [Q2[0] - 104, KB + lerp(84, 82, e), Q2[1] + 14], fov: 48, wide: 58, focus: v3(q.chest), zR: 700, dim: .75 }; },
  // his face, which Ilyas cannot see
  last(s, k, q) { const e = drift(s), h = AT.q2; return { p: [h[0] + lerp(74, 66, e), h[1] - 8, h[2] + lerp(33, 31, e)], t: [h[0] - 14, h[1] - 10, h[2] + 5], fov: 47, focus: h, zR: 420, soft: .52, grade: [1.04, 1.02, 1.0] }; },
};
export { SHOTS }; export const names = Object.keys(SHOTS);
// ---------- what a line does to a mouth ----------
// each sound of it: a vowel opens it, by how open the vowel is; a stop shuts it. Over the time it takes to say (its recording's, where it has one)
const SAID = new Map(); function said(text, L) { const k = text + L; if (SAID.has(k)) return SAID.get(k); const out = []; let x = 0; const s = text.toLowerCase(); for (let i = 0; i < s.length; i++) { const c = s[i]; if (/[aeiouy]/.test(c) && !/[aeiouy]/.test(s[i - 1] || ' ') && !(c === 'e' && /[^a-z]|$/.test(s[i + 1] || ' ') && /[a-z]/.test(s[i - 1] || ''))) out.push([x, /[ao]/.test(c) ? .34 : c === 'u' ? .24 : .22]); x += /[.?!]/.test(c) ? 5.5 : c === ',' ? 3.5 : c === ' ' ? .5 : 1; } const w = L / Math.max(1, x - 4); SAID.set(k, out.map(([a, o]) => [a * w, o])); return SAID.get(k); }
function mouth(name, now) { const s = S.say; if (!s || s.who !== name || reduceMotion) return 0; const vo = typeof voOf === 'function' ? voOf(s.who, s.text) : null, L = vo ? vo.len * .94 : .25 + s.text.length * .060, t = now - s.t0 - .06; let a = 0; for (const [b, o] of said(s.text, L)) { const w = (t - b) / .22; if (w > 0 && w < 1) a = Math.max(a, o * Math.sin(Math.PI * w) ** .7); } return a; }
// when he blinks: every few seconds, never the same; not Qadir while he asks and waits for the answer, nor Ilyas once he looks up to give it
function blink(who, T, B) { const a = who === 'q' ? B.ask : B.yes, z = B.good; if (a != null && T > a + .6 && (z == null || T < z + .2)) return 0; const n = who === 'k' ? 3.4 : 4.1, i = Math.floor(T / n), t = T - i * n - (.3 + (n - .8) * rnd(i * 3 + (who === 'k' ? 1 : 2))); return t > 0 && t < .17 ? Math.sin(Math.PI * t / .17) ** .6 : 0; }
// (a face that moves shuts its own eyes, when this scene says: mien.js, `part`. Without one a lid is laid over each)
const own = (f, now, b) => { if (!f.face) return b; f.face.part = { t: now, shut: b > .1 ? b : 0 }; return 0; };
let lid = null; function shut(f, i, k1, sc) { const l = lid[i]; l.visible = k1 > .1; if (!l.visible) return; l.matrix.copy(f.root.matrix).multiply(f.body.matrixWorld.clone().premultiply(f.root.matrixWorld.clone().invert())).multiply(f.head.matrix); if (k1 < 1) l.matrix.multiply(new THREE.Matrix4().makeTranslation(0, 1.05 + .8 * (1 - k1), 0)).multiply(new THREE.Matrix4().makeScale(1, Math.max(.2, k1), 1)).multiply(new THREE.Matrix4().makeTranslation(0, -1.05, 0)); l.matrixWorldNeedsUpdate = true; void sc; }
const bits = () => { if (lid) return lid; const m = mat(); lid = [hisLids(COL.skin, '#0a070b'), lids('#2a1c1e', '#0c0708')].map(g => { const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.matrixAutoUpdate = false; q.visible = false; return q; }); lid.scene = new THREE.Scene(); lid.scene.add(...lid); lid.m = m; return lid; };
export function warm() { const p = place(); if (!p.warm()) return false; bits(); const a = p.dressed || (p.dressed = p.dress()), b = p.solidWarm(); return a && b; }
export function release() { ST = null; WAY = { k: null, q: null }; if (lid) { for (const q of lid) q.geometry.dispose(); lid = null; } }
// ---------- the picture ----------
export function shoot(c, view, B, T3) { const t0 = performance.now(), fn = SHOTS[view.name], tk = S.story && S.story.talk; if (!fn || !tk) return null; const now = S.t - DT + (typeof acc === 'number' ? Math.min(acc, DT) : DT), T = Math.max(0, now - tk.t0), s = Math.max(0, now - view.t0), ink = inkOf(), r = ink.r, pl = place(); while (!pl.warm()) ; bits(); if (!pl.dressed) pl.dressed = pl.dress(); { let n = 0; while (!pl.sides && n++ < 9) pl.solidWarm(); pl.solidWarm(); pl.solid(true); }
  const K = hero(), V = S.F.find(f => f.name === 'Qadir'); if (!V) return null; const beat = {}; for (const n in tk.at) beat[n] = tk.at[n] - tk.t0; const st = upTo(beat, T), key = 'talk' + tk.t0, put = (f, o) => { const e = hold(T3, f, o, key + f.idx); if (e) e.o = o; return e; }, k = put(K, held('k', beat, T, st)), q = put(V, held('q', beat, T, st)); if (!k || !q) return null; k.F = K; q.F = V;
  { const b = [...q.f.lent.values()].find(m => m.visible) || q.f.blade; if (!film.axe && b.geometry) { b.geometry.computeBoundingBox(); const x = b.geometry.boundingBox; film.axe = [x.min.toArray(), x.max.toArray(), b.matrix.elements.slice(12, 15), b.matrix.getMaxScaleOnAxis()]; } b.matrix.multiply(new THREE.Matrix4().makeTranslation(q.o.slide || 0, 0, 0)); b.matrixWorldNeedsUpdate = true; q.f.scene.updateMatrixWorld(true); }
  { const c1 = k.o.c, b = beat, on = b.ask == null ? 0 : seg(T, b.ask + 1.95, b.ask + 2.4) * (b.good == null ? 1 : 1 - seg(T, b.good + .3, b.good + .7)), at = b.good == null ? 0 : seg(T, b.good + .62, b.good + 1.05) * (b.leave == null ? 1 : 1 - seg(T, b.leave + .05, b.leave + .4)); flat(k, 1, nrm(madd(mul(c1.R, .86), UP, .50, c1.f, -.10)), nrm(madd(c1.f, c1.R, .22, UP, .10)), on); flat(q, 1, nrm(madd(D0, UP, -.10)), nrm(madd(mul(UP, 1), D0, .10)), at); for (const e of [k, q]) e.f.scene.updateMatrixWorld(true); }
  const them = [k, q], bk = blink('k', T, beat), bq = blink('q', T, beat); shut(k.f, 0, own(k.f, now, bk)); shut(q.f, 1, own(q.f, now, bq)); lid.scene.updateMatrixWorld(true);
  const w0 = B.w, h0 = B.vh, asp = w0 / h0, kk = Math.min(1, MAXW / w0, MAXH / h0), pw = Math.round(w0 * kk), ph = Math.round(h0 * kk), s0 = Object.assign(fn(reduceMotion ? 0 : s, k, q, beat), film.cam || {}), cam = lens(s0, asp, now), P = cam.position, focus = V3(...(s0.focus || s0.t)), out = ['guest', 'never', 'yes'].includes(view.name); pl.through = false;
  // ---------- the light: the Lantern's front and the lamps before it, and a cold one from over the road ----------
  pl.u.boom.value = 0; pl.u.blow.value = 0; pl.u.bloodK.value = 0;
  const Lm = [[312, KB + 176, -186, 620, [1.9, 1.26, .68]], [DOOR, KB + 96, WALL + 34, 640, [1.25, .68, .42]], [118, KB + 80, WALL + 24, 460, [.80, .38, .22]], [352, KB + 80, WALL + 24, 460, [.80, .38, .22]], [BX0 - 120, 170, 130, 620, [.56, .66, .86]], [82, KB + 176, -186, 520, [1.8, 1.16, .60]], [542, KB + 176, -186, 520, [1.8, 1.16, .60]]]; if (out) Lm.push([POST[0] + 6, KB + 197, POST[2], 620, [2.0, 1.4, .78]]); pl.lamps(Lm);
  pl.shadow(them.map(x => x.f.scene), Lm[0], V3(focus.x, groundAt(focus.z), Math.min(-60, focus.z)), 170);
  if (film.auto) { const dt = t0 - film.was; film.was = t0; if (dt > 4 && dt < 250) { film.slow += ((dt > 25 ? 1 : -.4) - film.slow) * .06; if (film.slow > .7 && film.fine > .5) { film.fine -= .12; film.slow = 0; } } }
  const f1 = cam.projectionMatrix.elements[5] * h0 / 2, inv = cam.matrixWorldInverse, zOf = p => p.clone().applyMatrix4(inv).z, dist = Math.max(18, -zOf(focus)), zR = s0.zR || cl(dist * 1.6, 220, 1300), fz = zOf(focus), unit = cl(f1 * kk / dist, 1.0, 4.4), li = pl.at(focus, cam), fogC = [.034, .044, .050], fogK = .00032, tint = (l, m) => l.col.map(v => lerp(1, v, m)), lit = (m, z, tone, wash) => { const x = m.uniforms; x.zAt.value = fz; x.zR.value = zR; x.zMe.value = z; x.tone.value = tone; x.wash.value.set(...wash); x.haze.value.set(...fogC, fogK); };
  for (const x of them) { const l = pl.at(x.chest, cam), a = mouth(x.F.name, now); for (const m of x.f.mats) { lit(m, zOf(x.chest), cl(l.k * 1.2, .74, 1.24) * (x === k ? s0.dim || 1 : 1), tint(l, .30)); m.uniforms.talk.value = x.f.face ? 0 : a; } if (a) film.talk = a; } lit(lid.m, 0, 1, [1, 1, 1]);
  const scenes = them.map(x => x.f.scene).concat(lid.scene);
  // ---------- the street, then the two of them ----------
  const fs = Math.min(s0.soft || .84, .84) * film.fine, ow = Math.max(8, Math.round(pw * fs)), oh = Math.max(8, Math.round(ph * fs)), qd = { fogC, fogK, amb: [.17, .185, .21], sky: [.12, .15, .17], grade: s0.grade || [1.22, 1.20, 1.18], edge: s0.edge ?? .40, wet: 1, flash: [1, .90, .72], white: 0 }; pl.u.amb.value.set(...qd.amb); pl.u.sky.value.set(...qd.sky); pl.u.fogC.value.set(...fogC); pl.u.fogK.value = fogK; pl.u.wet.value = 1; pl.u.T.value = now % 600; const lvl = P.z < FAR + 6 ? KB : 0;
  if (P.y > lvl + 1) pl.mirrorAt(lvl, cam, ow, oh, scenes, [pl.wetG]); else pl.u.mK.value = 0;
  pl.draw(cam, qd, ow, oh, now); c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; ink.put(c, 0, B.y0, w0, h0); c.beginPath(); c.rect(0, B.y0, w0, h0); c.clip();
  const px = p => { const v = p.clone().applyMatrix4(inv), z = -v.z; if (z < 2) return { x: 0, y: 0, d: 1, on: false }; return { x: w0 / 2 + v.x * f1 / z, y: B.y0 + h0 / 2 - v.y * f1 / z, d: z, on: true }; }, G = { c, px, f1, B, cam, now, T, q: s0, focus, fz, near: 84 };
  const D = [li.dir.x, li.dir.y], n = Math.hypot(...D) || 1, lv = [D[0] / n * .74, D[1] / n * .60, .50], ln = Math.hypot(...lv);
  ink.u.gapK.value = 150 / zR; ink.u.farK.value = 0; ink.u.sleeve.value = K.coatOff ? 0 : 1; ink.size(pw, ph);
  try { ink.film(scenes, cam, unit, { key: li.col.map((v, i) => lerp([1, .84, .58][i], v, .6)), dir: [D[0] / n, D[1] / n], L: lv.map(v => v / ln), k: Math.min(1.15, .62 + li.k * .5) }, x => pl.depth(x, cam)); } finally { ink.u.gapK.value = 1; ink.u.farK.value = 1; for (const x of them) for (const m of x.f.mats) lit0(m); lit0(lid.m); }
  ink.put(c, 0, B.y0, w0, h0); FX.eyesOf(G, them.filter((x, i) => (i ? bq : bk) < .5)); rain(G); c.restore(); film.shot = view.name; film.n++; film.ms += (performance.now() - t0 - film.ms) * .1; film.at = { G, k, q, T, solid: !!pl.isSolid }; return { glow: .5, col: '#ffcf9a' }; }
const BX0 = DOOR; void dot; void NEAR; void cross;
