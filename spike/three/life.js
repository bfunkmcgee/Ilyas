// What makes people move like people in the filmed scenes and the played ones, whoever poses them: hair that bends from its own roots in the wind and with
// the head it is on, and what a body does by itself (it breathes, it is late off the mark, it rides a machine and is not bolted to it). What a scene
// means its people to do is the scene's; this is laid over that. Only what is drawn: nothing here is read by the game.
import * as THREE from 'three';
import { cl, lerp, ease, dot } from './shape.js';
/* global S, reduceMotion, HERO_NAME, standOf */
const still = () => typeof reduceMotion !== 'undefined' && reduceMotion;
// ---------- the air of a place ----------
// which way the air goes there and how fast (units a second, x along the room, y up, z toward us), for what is worn loose: a breeze in the field, the river of
// it over the roof, the tunnel's as the line's car runs down it. It comes and goes in gusts, and never twice the same
const AIR = { outskirts: [-60, 0, 20], crops: [-120, 0, 40], roadblock: [-90, 0, 30], office: [0, 0, 0], street: [-70, 0, 20], roof: [90, 10, 30], gondola: [-300, 60, 40] };
export const gusts = (t, s = 0) => .62 + .26 * Math.sin(t * .83 + s) + .18 * Math.sin(t * 1.91 + s * 2.3) + .10 * Math.sin(t * 4.3 + s * 1.7);
// (x: where he stands. What goes off near him goes by him as wind too, and is over in a moment: a tank, a grenade, the fire down the lift's shaft)
export function air(t, x = null) { const o = [0, 0, 0]; if (typeof S === 'undefined') return o; const k = S.arenaKey, a = AIR[S.story && (S.story.key === 'gondola') ? 'gondola' : k]; if (k === 'tunnel') o[0] = -Math.min(760, Math.abs(S.scrollV || 0) * .75) * (.86 + .22 * gusts(t * 1.6, 5)); else if (a) { const g = gusts(t); for (let i = 0; i < 3; i++) o[i] = a[i] * g; }
  // (under the family's machine, what its rotor throws down goes out along the roof)
  if (k === 'roof' && S.story && S.story.heli && x != null) { const H = S.story.heli, d = x - H.x, w = 560 / (1 + (d / 520) ** 2) * cl((H.y != null ? 1 - Math.abs(H.y - 72) / 420 : 1), 0, 1); o[0] += Math.sign(d || 1) * w * gusts(t * 2.6, 3); o[1] += .12 * w; }
  const puff = (u, from, big) => { if (u < 0 || u > 3) return; const d = x - from, w = big * ease(u / .07) * Math.exp(-u * 2.3) * (1 + .25 * Math.sin(u * 23)) / (1 + (d / 460) ** 2); o[0] += Math.sign(d || 1) * w; o[1] += .30 * w; };
  if (x != null) { for (const b of S.booms || []) puff(t - b.t0, b.x, 1500 * Math.min(1.4, b.size || 1)); if (S.liftBurn != null && k === 'station') puff(t - S.liftBurn, 40, 1300); } return o; }
// ---------- hair ----------
// The skull it stands on, in the head's own frame (x his front, y his crown)
const SK = [-.8, 2.5, 0], SR = [8.4, 8.6, 6.05], off = (x, y, z) => (Math.hypot((x - SK[0]) / SR[0], (y - SK[1]) / SR[1], (z - SK[2]) / SR[2]) - 1) * 8;
// Every lock is a piece of its own: where each has its root, and how far along it each of its points is (0 at the root, 1 at the point), are found
// from the shape. What goes round the head (a hat, a cap of close hair) is one piece about its middle, and stays as it is.
export function roots(geo) { if (geo.getAttribute('hroot')) return geo; const p = geo.getAttribute('position'), n = p.count, up = new Int32Array(n).map((_, i) => i), top = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, join = (a, b) => { a = top(a); b = top(b); if (a !== b) up[b] = a; }, at = new Map(), I = geo.index.array;
  for (let i = 0; i < n; i++) { const k = `${Math.round(p.getX(i) * 200)},${Math.round(p.getY(i) * 200)},${Math.round(p.getZ(i) * 200)}`; if (at.has(k)) join(at.get(k), i); else at.set(k, i); } for (let i = 0; i < I.length; i += 3) { join(I[i], I[i + 1]); join(I[i], I[i + 2]); }
  const sets = new Map(); for (let i = 0; i < n; i++) { const t = top(i); let s = sets.get(t); if (!s) sets.set(t, s = []); s.push(i); } const R = new Float32Array(n * 4);
  for (const s of sets.values()) { const d = s.map(i => off(p.getX(i), p.getY(i), p.getZ(i))), far = d.reduce((a, v) => Math.max(a, v), -9), q = s.map((_, k) => k).sort((a, b) => d[a] - d[b]).slice(0, Math.max(3, Math.ceil(s.length * .12))), c = [0, 0, 0]; for (const k of q) { c[0] += p.getX(s[k]); c[1] += p.getY(s[k]); c[2] += p.getZ(s[k]); } for (let k = 0; k < 3; k++) c[k] /= q.length;
    let L = 0; for (const i of s) L = Math.max(L, Math.hypot(p.getX(i) - c[0], p.getY(i) - c[1], p.getZ(i) - c[2])); const ring = off(...c) < -3.2 || L < 2.6 || far < .9, k = ring ? 0 : cl((far - .4) / 2.6, .25, 1); for (const i of s) { R[i * 4] = c[0]; R[i * 4 + 1] = c[1]; R[i * 4 + 2] = c[2]; R[i * 4 + 3] = k * Math.min(1, Math.hypot(p.getX(i) - c[0], p.getY(i) - c[1], p.getZ(i) - c[2]) / L); } }
  geo.setAttribute('hroot', new THREE.BufferAttribute(R, 4)); return geo; }
// how it hangs from moment to moment: a lean of its ends (the head's own frame, 1: half over), on a spring. W: how quick it answers; Z: how soon it is still
const W = 15.5, Z = .30, MOST = 3.2;
export class Hair {
  constructor(m) { this.m = m; this.t = null; this.b = [0, 0, 0]; this.v = [0, 0, 0]; }
  // ax: the head's front, crown and right in the room; p: a place in the middle of his hair there; wind: the air that goes by him; lean: what a scene
  // asks for besides ([along his front, along his crown]); k: how loose it is
  step(now, ax, p, wind, lean = null, k = 1) { const { b, v } = this, dt0 = this.t == null ? 0 : now - this.t, cut = this.t == null || dt0 > .12 || dt0 < 0; this.t = now; const dt = cl(dt0, 0, .12);
    let u = [0, 0, 0]; if (!cut && dt > 1e-5) { u = p.map((q, i) => (q - this.p[i]) / dt); if (Math.hypot(...u) > 2600) u = [0, 0, 0]; } this.p = p.slice();
    const rel = wind.map((w, i) => w - u[i]), m = Math.hypot(...rel), s = m * m / (m * m + 430 * 430), want = ax.map(a => m > 1 ? dot(rel, a) / m * s * 1.42 : 0), g = ax.map(a => -a[1]);
    // (it hangs a little by its weight, off upright)
    want[0] += .24 * g[0]; want[1] += .24 * (g[1] + 1); want[2] += .24 * g[2]; if (lean) { want[0] += (lean[0] > 0 ? .62 : 1.25) * lean[0]; want[1] += .9 * lean[1] + .25 * Math.abs(lean[0]); }
    want[1] += .36 * s;   // (it stands up off his head in it, and streams)
    if (cut) { this.b = want.slice(); this.v = [0, 0, 0]; this.u = u; } else if (dt > 0) { const du = u.map((q, i) => q - (this.u ? this.u[i] : q)); this.u = u; const kick = ax.map(a => -dot(du, a) * .030 * k), n = Math.max(1, Math.ceil(dt * 240)), h = dt / n; for (let i = 0; i < 3; i++) v[i] += cl(kick[i], -14, 14);
      for (let q = 0; q < n; q++) for (let i = 0; i < 3; i++) { v[i] += (W * W * (want[i] - b[i]) - 2 * Z * W * v[i]) * h; b[i] += v[i] * h; } const l = Math.hypot(...b); if (l > MOST) for (let i = 0; i < 3; i++) b[i] *= MOST / l; }
    const blow = Math.max(s, lean ? cl(Math.hypot(lean[0], lean[1]) * .7, 0, .5) : 0), f = (.015 + .30 * blow * (.72 + .40 * gusts(now * 1.7, 2))) * (still() ? .3 : 1) * k, U = this.m.uniforms; U.hairB.value.set(this.b[0], this.b[1], this.b[2], now % 600); U.hairF.value.set(f, .36 * s + .10 * (blow - Math.min(s, blow)), lerp(5.5, 19, blow), 1); this.blow = blow; } }
// ---------- what a body does by itself ----------
// In the prologue's scenes, filmed or seen from the side: whoever stands breathes (harder for a while after a fight), has his weight on one leg and then the other,
// and looks about; whoever speaks speaks with his head, his shoulders and his free hand; whoever walks carries his hips over the foot that bears him; whoever rides
// gives with the machine. It is laid over the joints the game has for him (a copy of them: z is how far to his right), comes up as a scene begins and is gone
// a moment after it ends, so a fight is posed as it was.
const PEL = 0, CHE = 1, HEAD = 2, ELF = 3, HAF = 4, ELB = 5, HAB = 6, KNF = 7, KNB = 9, KEEP = new WeakMap(), PRO = new Set(['sundown', 'field', 'chase', 'highway', 'roadblock', 'vargo', 'dining', 'kitchen', 'shaft', 'lanternup', 'shaftfire', 'platform', 'line', 'deep', 'lobby', 'office', 'gondola', 'officeback', 'roof']);
const rnd = i => { const h = Math.sin(i * 127.1 + 3.7) * 43758.5453; return h - Math.floor(h); }, stir = (t, s) => (Math.sin(t * 1.31 + s) + .7 * Math.sin(t * 2.17 + s * 2.3) + .45 * Math.sin(t * 3.73 + s * 4.1)) / 2.15, near = (a, b, dt, tau) => a + (b - a) * (1 - Math.exp(-dt / tau));
// (looks here and there: a new place every few seconds, gone to at once and kept)
const glance = (t, s, every, w) => { const x = t / every + s * 3.1, i = Math.floor(x), u = ease((x - i) * every / w), g = k => (rnd(k * 1.7 + s * 11) - .5) * 2; return lerp(g(i - 1), g(i), u); };
// (the words he leans on: one every half second or so, each up and down again)
const stress = (t, s) => { const x = t / .56 + s, i = Math.floor(x), u = x - i, k = .35 + .65 * rnd(i * 2.3 + s * 5); return k * Math.sin(Math.PI * cl(u * 1.25, 0, 1)) ** 1.5; };
// how freely each of them talks with his hands: Ilyas hardly. (wide: seen side on from across the room he is a thumb's height on a phone, and what tells in a close shot
// is not there at all: there everything he does is half as big again, his weight goes along the picture and not only into it, and his hand comes up to his chest)
const HANDS = { Ilyas: .42, Hesk: .35, Qadir: .5, Hallowell: .75, 'The man in white': .35 };
// F: who; p: his joints; o: { on: a scene has him; ride: he is in a saddle; two, armed: what is in his hands; lying; ridden: what a film knows of the machine under him
// (roll: how far over to its right; dy: how far it has jumped under him; stand: up on the pegs, 1; fold: bent forward so far, radians; nod) }
export function living(F, p, now, o) { const wide = o.wide ? 1 : 0, W = 1 + .6 * wide; let m = KEEP.get(F); const act = !!F.action, key = typeof S !== 'undefined' && S.story && S.story.key, on = o.on && PRO.has(key) && !F.dead && !F.downed && !o.lying && !F.pitCast, dt0 = m ? now - m.t : 9, cut = !m || dt0 > .3 || dt0 < 0; if (!m) KEEP.set(F, m = { s: rnd((F.seed || F.idx || 0) % 997 + 1) * 6.28, ph: 0, busy: -99 }); if (cut) Object.assign(m, { k: on ? 1 : 0, q: act ? 0 : 1, talk: 0, hand: 0, vx: null, ax: 0, sx: 0, sv: 0, walk: 0 }); const dt = cut ? 0 : dt0; m.t = now;
  if (S.game && (S.game.phase === 'input' || S.game.phase === 'exchange')) m.busy = now; m.k = near(m.k, on ? 1 : 0, dt, .22); if (m.k < .004) return null; const k = m.k * (still() ? .5 : 1), s = m.s, fa = F.facing, tired = Math.exp(-Math.max(0, now - m.busy) / 5.5), J = p.map(q => ({ x: q.x, y: q.y, z: q.z || 0 })), all = (I, x, y, z = 0) => { for (const i of I) { J[i].x += x * k; J[i].y -= y * k; J[i].z += z * k; } }, out = { J, k: m.k, heave: 0, nod: 0, turn: 0, tilt: 0 }, UPPER = [CHE, HEAD, ELF, HAF, ELB, HAB];
  // his breath
  m.ph += Math.PI * 2 * lerp(.25, .58, tired) * dt; const deep = lerp(1, 2.6, tired) * (F.beast === 'lizard' ? 2.6 : F.beast ? 1.7 : W), b = Math.sin(m.ph + s + .42 * Math.sin(m.ph + s)); out.heave = .42 * b * deep * k; all([CHE, HEAD], -fa * .22 * b * deep, .46 * b * deep); if (!o.ride) all([ELF, HAF, ELB, HAB], 0, .30 * b * deep);
  const G = F.gait && F.gait.on && F.cutWalk ? F.gait : null; m.walk = near(m.walk, G ? 1 : 0, dt, .10); m.q = near(m.q, act || o.ride ? 0 : 1, dt, .14);
  const P = typeof standOf === 'function' && !F.mount ? standOf(F) : null, loose = .45 + .55 * cl(P ? P.sway || 0 : .4, 0, 1), rest = m.q * (1 - m.walk);
  // his weight, on one leg and then on the other; and where he looks
  if (rest > .01) { const w = Math.tanh(2.4 * Math.sin(now * (.33 + .05 * Math.sin(s * 9)) + s * 1.7)), x = (.9 * W * stir(now * .27, s) + 1.5 * wide * w) * loose; all([PEL], x * rest, -.35 * (1 - w * w) * rest, 2.5 * w * loose * rest); if (wide) { all([KNF], (1.1 * w + .5) * fa * loose * rest, 0); all([KNB], (-1.1 * w + .5) * fa * loose * rest, 0); all([HAB, HAF], 1.3 * stir(now * .5, s + 9) * loose * rest, .5 * stir(now * .43, s + 3) * rest); } all([CHE, ELF, HAF, ELB, HAB], x * .5 * rest, -.2 * (1 - w * w) * rest, .9 * w * loose * rest); all([HEAD], x * .35 * rest, 0, .5 * w * loose * rest); out.tilt += .035 * w * loose * rest * k; }
  const speak = S.say && !S.thought && (S.say.who === F.name || F === S.F[0] && typeof HERO_NAME !== 'undefined' && S.say.who === HERO_NAME) ? S.say : null;
  { const a = (speak ? .4 : 1) * m.q * loose * k * (1 - .5 * m.walk); out.turn += .17 * (1 + .9 * wide) * glance(now, s, 2.9 + .4 * Math.sin(s), .26) * a; out.nod += .055 * W * glance(now + 1.1, s + 2, 3.7, .32) * a + .012 * stir(now * .6, s) * k; }
  // he speaks: it is in his head and his shoulders first, and his free hand comes up with it
  { const u = speak ? now - speak.t0 : 9, d = speak ? Math.min(speak.dur, .35 + speak.text.length / 15) : 0, e = speak ? ease((u + .05) / .22) * (1 - ease((u - d + .1) / .4)) : 0; m.talk = near(m.talk, e, dt, .07); const free = !o.two && !act && !o.ride && !G && !F.beast ? 1 : 0; m.hand = near(m.hand, e > .3 ? free * cl((HANDS[F.name] ?? .8) * (1 + .75 * wide), 0, 1) : 0, dt, .17);
    if (m.talk > .01) { const a = m.talk, q = stress(now, s), v = stir(now * 1.15, s + 4); out.nod += (.085 * q - .03) * W * a * k; out.turn += .06 * v * a * k; out.tilt += .03 * stir(now * .8, s + 1) * a * k; all([CHE, HEAD, ELF, HAF], fa * (.7 + 1.2 * q) * W * a * (o.ride ? .6 : 1), -.35 * q * a); }
    if (m.hand > .01) { const w = m.hand, q = stress(now + .06, s), v = stir(now * .9, s + 7), c = J[CHE], h = J[HAB], X = c.x + fa * (17 + 4 * v + 2.5 * q + wide * (2 + 3 * q)), Y = c.y + 27 - 9 * q - 3 * v - wide * (4 + 8 * q); h.x = lerp(h.x, X, w * k); h.y = lerp(h.y, Y, w * k); J[ELB].x = lerp(J[ELB].x, c.x - fa * 3, w * k); J[ELB].y = lerp(J[ELB].y, c.y + 27, w * k); } }
  // walking, his hips go over the foot that bears him, his shoulders a little the other way, and his head hardly at all
  if (m.walk > .01 && G) { const u = cl((now - G.t0) / G.beat, 0, 1), w = (G.cur ? 1 : -1) * Math.sin(Math.PI * u) * m.walk; all([PEL, KNF, KNB], 0, 0, 1.9 * w); all([CHE], 0, 0, -.5 * w); out.tilt -= .02 * w * k; }
  // in the saddle: thrown back as it goes and forward as it stops, shaken by the road, up off the seat where it leaves the ground, his head kept level
  if (o.ride) { const B = F.mount, R = o.ridden || {}, vx = B.vx || 0; if (m.vx != null && dt > 1e-4) m.ax = near(m.ax, cl((vx - m.vx) / dt, -2600, 2600), dt, .05); m.vx = vx; const want = -.0026 * m.ax; { const n = Math.max(1, Math.ceil(dt * 120)), h = dt / n; for (let i = 0; i < n; i++) { m.sv += (90 * (want - m.sx) - 8.5 * m.sv) * h; m.sx += m.sv * h; } }
    const go = cl((B.run || 0) * (R.go ?? 1), 0, 1), r = now * 1.0, road = go * (.42 * Math.sin(r * 33 + s) + .30 * Math.sin(r * 51 + s * 2) + .5 * stir(r * 3.1, s)), roll = R.roll ?? -(B.vroll || 0) * (B.fa || 1) * fa, st = R.stand || 0, fold = (R.fold || 0) + m.sx * fa * .012 + .012 * go * stir(r * 1.7, s + 2), dy = (R.dy || 0) + road * .5;
    all([PEL], fa * 5 * st, 11 * st + dy * .5); all(UPPER.filter(i => i !== HAF && i !== HAB), fa * 5 * st, 11 * st + dy); const c = J[PEL], turn = (i, w) => { const q = J[i], a = fold * w * k * fa, X = q.x - c.x, Y = q.y - c.y; q.x = c.x + X * Math.cos(a) - Y * Math.sin(a); q.y = c.y + X * Math.sin(a) + Y * Math.cos(a); }; turn(CHE, 1); turn(HEAD, 1); turn(ELF, .6); turn(ELB, .6);
    out.nod += ((R.nod || 0) - .55 * fold - .010 * road) * k; out.tilt -= .55 * roll * k; out.turn += (.30 * roll + (R.turn || 0)) * k; }
  return out; }
