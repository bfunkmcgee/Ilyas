// The train, filmed in the round: the stop under the bistro, the line, the deep station (sk_under.js says which shot is up: UFILM.view, its name,
// since when, how long it is to be; sk_underui.js lays the picture over the page). The places are solid (station.js, line.js), the train and what
// is on it are inked with the people (train.js), and everyone is as the game has him: posed by his own drawing, then stood in the room, so what
// is filmed is what is happening. Without WebGL none of this is drawn, and the side-on picture that runs under it is what is seen.
// The world is the game's: x its x, y up from the platform (GB), z toward us (minus its depth). Nothing here writes to the game.
import { bind } from './solid.js';
import * as THREE from 'three';
import { inkOf } from './figs.js';
import { MAXW, MAXH } from './ink.js';
import { cl, lerp, ease } from './shape.js';
import { Station, WALL } from './station.js';
import { Train3, DIM } from './train.js';
import { Line, NOSE, MIDZ } from './line.js';
import * as FX from './smoke.js';
import { stride } from './walk.js';
/* global LINE_REAR, BRAKE, S, hero, GB, reduceMotion, drawFighter, UFILM, acc, DT */
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), rnd = i => { const h = Math.sin(i * 127.1 + 3.7) * 43758.5453; return h - Math.floor(h); }, mixA = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const PEL = 0;
export const film = { shot: null, n: 0, ms: 0, fine: 1, auto: true, slow: 0, was: 0, cam: null, at: null };
const SET = { st: null, end: null, tr: null };
// what is standing for the scene that is on
function station() { const end = S.arenaKey === 'tunnel' ? 'line' : S.stationEnd === 'lantern' ? 'lantern' : 'tower'; if (SET.st && SET.end !== end) { SET.st.free(); SET.st = null; } if (!SET.st) { SET.st = end === 'line' ? new Line(inkOf()) : new Station(inkOf(), end); SET.end = end; } return SET.st; }
const train = () => SET.tr ? (bind(SET.tr.m, station().place), SET.tr) : (SET.tr = new Train3(station().place));
// ---------- who is in it ----------
// each as his own drawing poses him (game.js: T3.pose collects them), then stood where he is: x and z in the room, up by the height of his feet
const LAG = new WeakMap();
export function cast(T3, who, into, off) { const out = []; for (const F of who) { const p = F.p[PEL];
    // (the game steps 120 times a second, and slowed fewer than one of them falls to a picture: he is moved on from where he was by the part of a step gone)
    let l = LAG.get(F); if (!l || l.t !== S.t) { const n = { t: S.t, x: p.x, y: p.y, d: F.dep }; n.was = l && S.t - l.t < .05 ? l : null; if (n.was) n.was.was = null; LAG.set(F, l = n); } const w = l.was, u = w ? cl((S.t - DT + acc - w.t) / (l.t - w.t || 1), 0, 1) - 1 : 0, dx = w ? (l.x - w.x) * u : 0, dy = w ? (l.y - w.y) * u : 0, dz = w ? -(l.d - w.d) * u : 0;
    // (the game's own man walks as he is filmed: walk.js)
    const V = F.walkV; T3.stride = F === hero() ? stride(F, S.t + (w ? u * (l.t - w.t) : 0), (x, on) => -(F.dep + (V ? V.z * on : 0)) + (into ? into(F, x) : 0), dx, dz, !!w) : null;
    const h = F.hidden, Q = T3.pose = []; try { if (h) F.hidden = false; drawFighter(F); } finally { F.hidden = h; T3.pose = T3.stride = null; } const e = Q[Q.length - 1]; if (!e) continue; const { f, gy } = e;
    const R = f.root; R.matrix.makeTranslation(dx, GB - gy - dy, -F.dep + dz + (into ? into(F) : 0)); R.matrix.elements[12] += off && off.F === F ? off.x : 0; R.matrixWorldNeedsUpdate = true; f.scene.updateMatrixWorld(true); f.tip = 1; const at = q => V3(...f.W(q)).applyMatrix4(R.matrix), on = q => V3(...q).applyMatrix4(R.matrix), j = f.j3;
    out.push({ F, f, chest: at(j.C), pel: at(j.P), head: at(j.head ? j.head.p : j.C), eyes: (f.eyes || []).filter(q => q && q.p).map(q => ({ p: on(q.p), n: q.n })), at }); } return out; }
const where = (T, k) => { if (!T.riders || !('v' in T) || S.arenaKey === 'tunnel') return 0; const w = SET.tw; if (!w || w.t !== S.t) { SET.tw = { t: S.t, x: T.x, was: w && S.t - w.t < .05 ? { t: w.t, x: w.x } : null }; } const l = SET.tw, u = l.was ? cl((S.t - DT + acc - l.was.t) / (l.t - l.was.t || 1), 0, 1) - 1 : 0; void k; return l.was ? (l.x - l.was.x) * u : 0; };
// (before she comes out of the deep station's bore the game only has her light grow in it: here she is on her way down it, at the speed she comes out)
// the engine drawing the line's car: broad as the car is, its cab at the car's front
const HEAD = { x: NOSE + 236 * 1.3, gy: 513, dep: -MIDZ, lamp: 1, run: 1, v: 0, riders: [] };
const run = T => (S.story.key === 'deep' && !S.wreck && !T.v && S.boreLight < 1 && S.cut ? -(1 - S.boreLight) * 1.75 * 572 : 0);
// eyes in the dark over the car (S.story.eyes): pairs of them, blinking, more each moment; behind: those seen past his face
const spies = (R, behind) => (G, stamp) => { const E = S.story && S.story.eyes; if (!E) return; const u = G.now - E.t0, h = R.him.pel, c = G.c; c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const t = u - .12 - i * .14; if (t < 0) continue; const x = behind ? h.x - 50 - 190 * rnd(i + 3) : h.x + 30 + 150 * rnd(i + 3), z = MIDZ + (rnd(i + 11) - .5) * 230, y = (behind ? 150 : 172) + 62 * (1 - Math.abs(z - MIDZ) / 170) - 16 * rnd(i + 5), blink = Math.sin(G.now * (1.3 + rnd(i)) + i * 2) > .96 ? 0 : 1, a = Math.min(1, t * 6) * blink; for (const s of [-1, 1]) stamp(G, FX.glow('150,255,190'), V3(x, y, z + 4.4 * s), 9.5, a); } c.restore(); c.globalAlpha = 1; };
// ---------- the shots ----------
// each is given t (how long it has been up), d (how long it is to be), what is there (R: him, the train, who else), and says where the lens is
// (p), what it looks at (t), how far it leans (roll, radians), how wide it is across the narrow side of the picture (fov), who is in it (who) and
// the light's part (amb, fog, more lamps)
const at = (a, b, k) => mixA(a, b, ease(k));
const LOW = [[250, 6, 60, 300, [1.7, 1.5, 1.2]]];
// how far behind the first car the one he boards is
const BACK = (DIM.n - 1) * DIM.step;
const SHOTS = {
  // ----- the stop under the bistro -----
  // the lift's doors, from low on the mosaic: a line of white, then him in it
  doors(t, d, R) { const u = t / d; return { p: at([34, 18, -120], [44, 26, -146], u), t: at([62, 84, -290], [63, 80, -290], u), fov: 50, who: [R.K], focus: [62, 70, -300], roll: .03 }; },
  // out toward the lens, and the fire comes down the shaft behind him; he does not look round
  blast(t, d, R) { const h = R.him, x = h.pel.x, z = h.pel.z, k = ease(t / .7); return { p: [lerp(x + 74, x + 108, k), lerp(34, 24, k), lerp(z + 92, z + 66, k)], t: [x - 10, 84, z - 14], fov: 54, roll: -.06, who: [R.K], shake: S.liftBurn != null ? 6 * Math.exp(-(R.t - S.liftBurn) * 3) : .3 }; },
  // the family's railway, from behind him: the whole length of her, deck after deck of it going away to the engine at the far end
  reveal(t, d, R) { const u = ease(t / d); return { p: at([-34, 156, -118], [410, 122, -164], u), t: at([420, 40, -238], [1150, 34, -222], u), fov: 58, who: [R.K], focus: at([360, 40, -210], [820, 40, -210], u), lamps: [[430, 190, -170, 560, [.9, 1.12, 1.05]], [980, 190, -170, 620, [1.0, 1.25, 1.16]]], zR: 1500, amb: [.20, .225, .25], sky: [.13, .15, .17], grade: [1.42, 1.42, 1.42] }; },
  // down the deck to us, the lift burning at the other end of it
  deck(t, d, R) { const h = R.him; return { p: [R.T.x - 250 - BACK, 30 + 12 * t / d, -214], t: [h.pel.x - 60, 86, -242], fov: 50, who: [R.K] }; },
  // her lamp, from inside the bore she is to go into
  lamp(t, d, R) { const u = t / d; return { p: [R.T.x + 190 - 26 * u, 10, -258], t: [R.T.x - 20, 78, -234], fov: 56, who: [R.K], roll: .04, zR: 900 }; },
  // she pulls out, from behind what is still to be loaded: Hallowell's crates, one with its lid off; and then him, the deck going by before he does
  leave(t, d, R) { if (t < .85) return { p: [738 - 9 * t, 70, -18 + 3 * t], t: [712 - 4 * t, 44, -128], fov: 74, soft: 1, who: [], focus: [712, 30, -120], lamps: [[728, 58, -8, 340, [2.9, 2.2, 1.4]]], grade: [1.42, 1.42, 1.42], zR: 700, shake: .5 }; const k = ease((t - .85) / .85); return { p: [440, 34, lerp(-172, -128, k)], t: [lerp(780, R.him.pel.x + 10, k), lerp(34, 88, k), lerp(-214, -236, k)], fov: 62, who: [R.K], focus: [lerp(640, 380, k), 50, -210], lamps: [[640, 150, -150, 480, [.9, 1.0, .9]]], zR: 1100, shake: .8 }; },
  // and away: over his shoulder, all of her ahead of him going into the dark
  away(t, d, R) { const u = t / d; return { p: [R.him.pel.x - lerp(150, 122, u), 128, -196], t: [R.him.pel.x + 170, 62, -232], fov: 54, who: [R.K], lamps: [[R.him.pel.x + 330, 180, -190, 560, [.9, 1.12, 1.05]], [R.him.pel.x + 760, 180, -190, 560, [.9, 1.12, 1.05]]], zR: 1300, shake: 1, amb: [.15, .17, .19] }; },
  // ----- the deep station -----
  // between the rails, low, looking up the bore: her light far down it, then all of her
  rails(t, d, R) { const x = R.T.x, k = cl((x - 150) / 250, 0, 1); return { p: [462, -27, -240], t: [100, lerp(26, 50, k), -236], fov: 52, who: [R.K], focus: [Math.min(x, 420), 40, -236], zR: 1300, shake: .5 + 5 * k * k, roll: -.03 * k }; },
  // the end of the line in his eyes, and all of her running on behind him
  sees(t, d, R) { const h = R.him; return { p: [h.head.x + 21 - 4 * t, h.head.y - 3, h.head.z + 33], t: [h.head.x - 17, h.head.y - 12, h.head.z + 1], soft: .7, fov: 78, who: [R.K], lamps: [[h.head.x - 170, 170, -170, 480, [1.1, 1.35, 1.25]], [h.head.x - 480, 170, -170, 480, [1.0, 1.25, 1.15]]], shake: 2.2, roll: .06, zR: 700, amb: [.16, .18, .20] }; },
  // the leap: from the platform's edge, the train going by behind him
  leap(t, d, R) { const h = R.him, u = cl(t / .5, 0, 1); return { p: [302 + 26 * u, 5, -156 + 20 * u], t: [h.chest.x + 8, h.chest.y - 10, h.chest.z + 4], fov: 80, who: [R.K], shake: 1.6, roll: lerp(.08, -.05, u), zR: 900 }; },
  // the engine through the stop and into the camp, from inside it
  crash(t, d, R) { const s = R.w; return { p: [716, 8, -168], t: [lerp(588, 612, ease(s * 3)), 48, -232], fov: 74, who: [R.K], focus: [620, 60, -230], zR: 900, shake: s > 0 ? 9 * Math.exp(-s * 5) : 1.5, roll: s > 0 ? .10 * Math.exp(-s * 6) : 0 }; },
  // down on the mosaic, sliding, what he got off burning behind him
  land(t, d, R) { const h = R.him, u = ease(t / 1.2); return { p: [h.pel.x - 62 + 10 * u, 16 + 8 * u, -12 - 6 * u], t: [h.pel.x + 30, 52 + 16 * u, h.pel.z - 26], fov: 62, who: [R.K], zR: 900, shake: 3.4 * Math.exp(-t * 3) }; },
  // what comes out of the smoke
  smoke(t, d, R) { const X = R.X || R.him, u = ease(t / d); return { p: [lerp(618, 560, u), 12, lerp(4, 22, u)], t: [X.chest.x - 2, X.chest.y + 6, X.chest.z], fov: 54, who: [X.F], zR: 800, roll: -.03, amb: [.14, .15, .16] }; },
  // and what comes out of the dark over it
  pack(t, d, R) { const h = R.him, u = t / d; return { p: [h.pel.x - 128 + 8 * u, 96, h.pel.z + 92], t: [596, 82, -104], fov: 66, amb: [.14, .15, .16], who: [R.K, ...R.foes], focus: [560, 60, -100], zR: 700 }; },
  say1(t, d, R) { const X = R.X || R.him; return { p: [X.head.x - 88 + 9 * t, 54 + 5 * t, X.head.z + 126 - 13 * t], t: [X.head.x + 14, X.head.y - 24, X.head.z], fov: 56, amb: [.14, .15, .16], who: [X.F, ...R.foes.filter(f => f.beast === 'goblin' && f.p[0].x > X.F.p[0].x)], roll: -.04 }; },   // (not the one at the lens's elbow: its ear stood across his chest through the whole line)
  say2(t, d, R) { const h = R.him; return { p: [h.head.x + 66 - 4 * t, h.head.y - 12, h.head.z + 30], t: [h.head.x, h.head.y - 5, h.head.z], soft: .5, fov: 42, who: [R.K], roll: .03 }; },
  say3(t, d, R) { const X = R.X || R.him; return { p: [X.head.x - 66 + 10 * t, X.head.y - 32, X.head.z + 68 - 6 * t], t: [X.head.x + 9, X.head.y - 7, X.head.z], soft: .5, fov: 50, amb: [.14, .15, .16], who: [X.F], roll: .05 }; },
  // into the cage, and the gate across him
  cage(t, d, R) { const u = ease(t / d); return { p: at([752, 46, -26], [768, 62, -84], u), t: at([770, 74, -230], [774, 86, -236], u), fov: 56, who: [R.K], zR: 700, amb: [.14, .15, .16] }; },
  // up out of the deep, the wreck left burning at the foot of it
  rise(t, d, R) { const y = S.liftY || 0; return { p: [712, 10, -72], t: [768, 92 + y * .86, -236], fov: 70, who: [R.K], focus: [774, 80 + y, -237], zR: 1300, amb: [.14, .15, .16], roll: -.04 }; },
  // with him in the car, the shaft's few lamps going down past him
  up(t, d, R) { const h = R.him; return { p: [h.head.x - 54 + 4 * t, h.head.y - 13, h.head.z + 26], t: [h.head.x + 2, h.head.y - 3, h.head.z], soft: .5, fov: 50, who: [R.K], zR: 420, amb: [.12, .12, .13], shake: .7, lamps: [230, 330, 430, 530, 630].map(y => [742, y, -176, 150, [1.5, 2.4, 2.2]]) }; },
  // ----- the line -----
  // him on the open car, the tunnel going away behind him, each lamp's light going over him
  ride(t, d, R) { const h = R.him, u = t / d; return { p: [h.pel.x + 176 - 26 * u, 34, h.pel.z + 34], t: [h.pel.x - 20, 84, h.pel.z - 4], fov: 54, who: [R.K], zR: 900, shake: 1.1, zoom: .02 }; },
  // what is up in the vault over him
  eyes(t, d, R) { const h = R.him, u = ease(t / d); return { p: [h.pel.x - 92, lerp(66, 58, u), h.pel.z + 44], t: [h.pel.x + 60, lerp(120, 158, u), h.pel.z - 26], fov: 62, who: [R.K], zR: 900, shake: .9, front: spies(R, 0) }; },
  pets(t, d, R) { const h = R.him; return { p: [h.head.x + 58 - 5 * t, h.head.y - 22, h.head.z + 30], t: [h.head.x - 2, h.head.y - 2, h.head.z], soft: .5, fov: 48, who: [R.K], shake: .7, roll: .04, back: spies(R, 1) }; },
  // down in front of the lens, him past it
  drop(t, d, R) { const G = R.cast.find(e => e.F === R.foes[0]) || R.him, x = G.F.station; return { p: [x + 70, 9 + 6 * t, -42], t: [x - 40, 52, -82], fov: 74, who: [R.K, ...R.foes], focus: [x, 40, -72], zR: 700, shake: .9 + 5 * Math.exp(-Math.abs(t - .42) * 14) }; },
  // up out of the dark behind the car
  cart(t, d, R) { const u = t / d; return { p: [LINE_REAR + 62 - 26 * u, 40 - 8 * u, -54], t: [-420, -10, -96], fov: 52, who: R.crew, focus: [S.trolley ? Math.max(S.trolley.x, -500) : -300, 10, -93], zR: 1200, shake: 1.2 }; },
  // beside them as they pump, their wheels spitting
  pump(t, d, R) { const x = S.trolley ? S.trolley.x : -140; return { p: [x + 92 + 14 * t, -26, 26], t: [x - 8, 22, -84], fov: 66, who: [R.K, ...R.foes, ...R.crew], focus: [x, 10, -80], zR: 700, shake: 1.6, roll: -.05, wheels: 1 }; },
  // the scruff of its neck (from his blade's side of the car: what he has in the other hand is beside his face, not over it, and the arm it hangs from is seen)
  scruff(t, d, R) { const h = R.him, u = ease(t / d); return { p: [LINE_REAR - 24, 46, -150], t: [h.chest.x - 22, h.chest.y - 8 + 8 * u, h.chest.z + 7], fov: 64, who: [R.K, ...R.foes], focus: [h.chest.x - 20, 70, -93], zR: 500, shake: .9 }; },
  // over the tail and at us
  hurl(t, d, R) { const x = S.trolley ? S.trolley.x : -140; return { p: [x - 54, 60, -58], t: [lerp(LINE_REAR + 30, x + 20, .3 * ease(t / d)), 62, -94], fov: 72, who: [R.K, ...R.foes, ...R.crew], focus: [x + 30, 40, -93], zR: 700, shake: 1.2 }; },
  // end over end, over the lens
  flip(t, d, R) { const T = S.trolley, x = R.fx ?? (T ? T.x : -200), u = t / d; return { p: [x + 60 - 210 * ease(u * 1.1), -34 + 6 * u, 18 - 22 * u], t: [T ? T.x + 10 : x, 34, -86], fov: 78, who: [...R.foes, ...R.crew, R.K], focus: [T ? T.x : x, 20, -80], zR: 900, shake: 4 * Math.exp(-t * 5) + 1, roll: .10 - .2 * u, wheels: 1 }; },
  // what is left of them, going away
  gone(t, d, R) { const h = R.him; return { p: [h.pel.x + 58, 98, h.pel.z + 34], t: [-360, -6, -100], fov: 58, who: [R.K, ...R.foes, ...R.crew], focus: [h.pel.x, 80, h.pel.z], zR: 900, shake: 1 }; },
  // the last of them down
  calm(t, d, R) { const h = R.him, u = t / d; return { p: [h.pel.x + 118 - 20 * u, 22, h.pel.z + 50], t: [h.pel.x - 6, 82, h.pel.z], fov: 52, who: [R.K], zR: 700, shake: .8 }; },
  // out of the wall onto the trestle: her lamp first, then the car, and him walking back along it
  out(t, d, R) { const c = R.fx - (R.st.s - film.v.scroll), u = ease(t / d), h = R.him; return { p: [c + 640, lerp(-60, 40, u), 190], t: mixA([c + 60, 20, -93], [Math.min(h.pel.x + 40, c + 640), 30, -93], ease((t - .5) / 1.1)), fov: 66, who: [R.K], focus: [Math.min(c + 400, 900), 20, -93], zR: 1600, amb: [.46, .56, .60], sky: [.34, .44, .47], fogC: [.080, .134, .144], fogK: .00092, grade: [1.42, 1.46, 1.46], shake: .8 }; },
  // and it goes down behind them, a bent at a time, toward the lens
  falls(t, d, R) { const c = R.fx ?? LINE_REAR; return { p: [c + 372, -262, 196], t: [c + lerp(130, 210, t / d), lerp(-66, -120, t / d), -93], fov: 70, who: [R.K], focus: [c + 150, -60, -93], zR: 1200, amb: [.46, .56, .60], sky: [.34, .44, .47], fogC: [.080, .134, .144], fogK: .00092, grade: [1.42, 1.46, 1.46], shake: 1.6 }; },
  // from the tail, over his shoulder: it is catching up
  tail(t, d, R) { const h = R.him, u = ease(t / d); return { p: [h.pel.x + lerp(76, 58, u), lerp(140, 128, u), h.pel.z + 36], t: [-250, -150, -96], fov: 68, who: [R.K], zR: 900, amb: [.46, .56, .60], sky: [.34, .44, .47], fogC: [.080, .134, .144], fogK: .00092, grade: [1.42, 1.46, 1.46], shake: 1.8 }; },
  // his face as the last of it goes
  still(t, d, R) { const h = R.him; return { p: [h.head.x - 60, h.head.y - 16, h.head.z + 30], t: [h.head.x + 4, h.head.y - 4, h.head.z], soft: .5, fov: 48, who: [R.K], amb: [.20, .24, .26], fogC: [.034, .052, .056], shake: 1.2 }; },
  // under the car: the goblin at the hose
  hose(t, d, R) { const u = ease(t / d); return { p: [BRAKE.x + 96 - 10 * u, -34, 34], t: [BRAKE.x + 6, -12, 6], fov: 62, who: [R.K, ...R.crew], focus: [BRAKE.x + 14, -14, 8], zR: 420, shake: 1.8, wheels: 1, lamps: LOW }; },
  // up past it to him, down on a knee at the edge
  over(t, d, R) { const h = R.him, u = ease(t / d); return { p: [BRAKE.x - 6 + 6 * u, 4, 49], t: [lerp(BRAKE.x + 30, h.head.x, .62), lerp(20, h.head.y, .60), -16], fov: 66, who: [R.K, ...R.crew], focus: [BRAKE.x + 40, 30, -6], zR: 420, shake: 1.8, roll: -.07, wheels: 1, lamps: LOW }; },
  // the hose parts
  part(t, d, R) { return { p: [BRAKE.x + 62 + 10 * t, -38, 48], t: [BRAKE.x + 4, -22, 8], fov: 58, who: R.crew, focus: [BRAKE.x + 6, -26, 9], zR: 300, shake: 5 * Math.exp(-t * 6) + 1.6, wheels: 1, lamps: LOW, roll: .06 }; },
  // nothing to stop it
  loose(t, d, R) { const u = t / d; return { p: [NOSE + 307 + 330 - 220 * ease(u), -22, -62], t: [NOSE + 170, 46, -96], fov: 60, who: [], focus: [NOSE + 270, 30, -93], zR: 1100, shake: 3.4, roll: .05 * Math.sin(t * 3), wheels: 1 }; },
};
export const names = Object.keys(SHOTS);
export { SHOTS };
const CAM = new THREE.PerspectiveCamera(50, 1, 4, 6000);
function lens(q, asp, t) { const E = q, c = CAM, P = V3(...E.p), T = V3(...E.t), k = reduceMotion ? 0 : (q.shake || 0) * .004 * P.distanceTo(T), n = (f, a) => (Math.sin(t * f + a) + .6 * Math.sin(t * f * 1.73 + a * 2.1)) * k; T.x += n(23, 1); T.y += n(27, 2); T.z += n(25, 3); c.position.copy(P); c.up.set(0, 1, 0); if (E.up) c.up.set(...E.up); c.lookAt(T); if (E.roll) c.rotateZ(E.roll); const a = E.fov * Math.PI / 180; c.fov = asp < 1 ? 2 * Math.atan(Math.tan(a / 2) / asp) * 180 / Math.PI : E.wide || E.fov; c.fov = Math.min(c.fov, 118); c.aspect = asp; c.near = 4; c.far = 5000; c.updateProjectionMatrix(); c.updateMatrixWorld(true); return c; }
// ---------- the picture ----------
// c: the page's canvas; B: the picture between the bars (w, y0, vh), in its own pixels
export function shoot(c, view, B, T3) { const t0 = performance.now(), fn = SHOTS[view.name] || film.cam && SHOTS.blast; if (!fn) return null; const now = Math.max(view.t0, S.t - DT + (typeof acc === 'number' ? acc : DT)), ink = inkOf(), line = S.arenaKey === 'tunnel', T = line ? HEAD : S.story && S.story.train, tr = T && train(), st = station(); while (!st.warm()) ;
  const K = hero(), R = { K, T, st, t: now, foes: S.F.filter(f => f.team === 1 && !f.hidden) }; R.w = S.wreck ? now - S.wreck.t0 : -1; if (T) { const lag = where(T) + run(T); tr.pose(Object.assign({}, T, { x: T.x + lag }, line ? { wheel: st.s / 19, run: 1, lamp: 1 } : null), now, line ? null : st.place); tr.car.visible = !line; tr.g.scale.set(...(line ? [1.3, 1.3, 1.5] : [1, 1, 1])); R.T = Object.assign({}, T, { x: T.x + lag }); }
  { const C = S.trolley, B = S.brakeCut; R.crew = C && C.state !== 'gone' ? C.crew.filter(g => !g.hidden) : []; if (B && B.g && !B.g.hidden) R.crew = R.crew.concat(B.g); } R.cast = cast(T3, [K, ...R.foes, ...R.crew], S.story && S.story.key === 'platform' ? (F, x) => -44 * (1 - ease(((x ?? F.p[PEL].x) - 62) / 24)) : null, T && T.riders.includes(K) && run(T) ? { F: K, x: run(T) } : null); R.X = R.cast.find(e => e.F.beast === 'lizard'); R.him = R.cast.find(e => e.F === K) || null; R.of = F => R.cast.find(e => e.F === F); R.st = st; if (!R.him) return null; { const V = film.v; if (!V || V.t0 !== view.t0 || V.name !== view.name) film.v = { t0: view.t0, name: view.name, scroll: S.scroll || 0 }; R.fx = null; if (view.name === 'falls') R.fx = LINE_REAR - ((S.scroll || 0) - film.v.scroll); if (view.name === 'out') R.fx = film.v.c ?? (film.v.c = S.cistern ? S.cistern.x0 - film.v.scroll : 700); if (view.name === 'flip') R.fx = (S.trolley ? film.v.tx ?? (film.v.tx = S.trolley.x) : -200) - 0; }
  const q = film.cam ? Object.assign({ who: [K, ...R.foes, ...R.crew], fov: 50 }, film.cam) : fn(Math.max(0, now - view.t0), view.dur || 1, R, view); q.name = view.name;
  const w0 = B.w, h0 = B.vh, asp = w0 / h0, k = Math.min(1, MAXW / w0, MAXH / h0), pw = Math.round(w0 * k), ph = Math.round(h0 * k), cam = lens(q, asp, now), pl = st.place, P = cam.position;
  const sub = line ? (S.scrollV || 0) * (now - S.t) : 0; if (!line) st.update(now, P.z > -4 || q.near !== false && cam.getWorldDirection(V3()).z > -.35 || q.near === true); else st.update(now, true, sub); const L = st.light(now, tr, q.lamps || []); pl.lamps(L); const them = R.cast.filter(e => (q.who || [K]).includes(e.F));
  // (the lamps that matter to what is seen are the nearest to it: no more than the shader has)
  const focus = q.focus ? V3(...q.focus) : them.length ? them[0].chest.clone() : V3(...q.t); { const rank = l => { const d = Math.hypot(l[0] - focus.x, l[1] - focus.y, l[2] - focus.z), e = Math.hypot(l[0] - P.x, l[1] - P.y, l[2] - P.z); return (l[4][0] + l[4][1] + l[4][2]) * l[3] / (160 + Math.min(d, e)); }; if (L.length > 8) L.sort((a, b) => rank(b) - rank(a)); pl.lamps(L.slice(0, 8)); }
  if (them.length && q.shade !== false) { const s = L.slice(0, 8).filter(l => l[1] > 20).sort((a, b) => { const g = l => (l[4][0] + l[4][1] + l[4][2]) * (1 - Math.min(1, Math.hypot(l[0] - focus.x, l[1] - focus.y, l[2] - focus.z) / l[3])) ** 2; return g(b) - g(a); })[0]; if (s) { const i = pl.L.indexOf(s); if (i > 0) { pl.L.splice(i, 1); pl.L.unshift(s); pl.lamps(pl.L); } pl.shadow(them.map(e => e.f.scene), s, V3(focus.x, 0, focus.z), q.shadeR || 130); } else pl.noShadow(); } else pl.noShadow();
  if (film.auto) { const dt = t0 - film.was; film.was = t0; if (dt > 4 && dt < 250) { film.slow += ((dt > 25 ? 1 : -.4) - film.slow) * .06; if (film.slow > .7 && film.fine > .5) { film.fine -= .12; film.slow = 0; } } }
  if (q.grade && pl.u.phOn.value && !q.gradeP) q.grade = q.grade.map(v => v * 1.55);
  if (!q.grade) q.grade = pl.u.phOn.value ? (line ? [2.75, 2.71, 2.66] : [2.55, 2.52, 2.48]) : line ? [1.42, 1.42, 1.42] : [1.2, 1.2, 1.2];
  const s = (q.soft || .82) * film.fine, fogC = q.fogC || [.022, .026, .032], fogK = q.fogK ?? .00075; Object.assign(q, { fogC, fogK, amb: q.amb || (line ? [.150, .166, .186] : [.105, .118, .132]), sky: q.sky || (line ? [.10, .12, .14] : [.070, .082, .098]), zoom: q.zoom ?? (line && !(S.cistern && S.cistern.x0 - st.s < 200 && S.cistern.x1 - st.s > 0) ? .13 * cl((S.scrollV || 0) / 900, 0, 1.2) : 0) }); if (pl.u.phOn.value) { q.amb = q.amb.map(v => v * 1.45); q.sky = q.sky.map(v => v * 1.35); }   // (the pictures have more light in their shade)
  if (q.mirror === undefined) q.mirror = !line; q.under = q.mirror ? them.map(e => e.f.scene).concat(tr ? tr.scene : [], st.inks) : []; pl.draw(cam, q, Math.max(8, Math.round(pw * s)), Math.max(8, Math.round(ph * s)), now);
  c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; ink.put(c, 0, B.y0, w0, h0); c.beginPath(); c.rect(0, B.y0, w0, h0); c.clip();
  const f1 = h0 / (2 * Math.tan(cam.fov * Math.PI / 360)), px = p => { const v = p.clone().applyMatrix4(cam.matrixWorldInverse), z = -v.z; if (z < 3) return { x: 0, y: 0, d: 1, on: false }; return { x: w0 / 2 + v.x * f1 / z, y: B.y0 + h0 / 2 - v.y * f1 / z, d: z, on: true }; }, G = { c, px, f1, B, cam, now, R, q, st, tr, focus, fz: focus.clone().applyMatrix4(cam.matrixWorldInverse).z };
  FX.back(G);
  // the people, the train and what is loose, in one picture; the place's own depth goes in first
  const dist = Math.max(30, focus.distanceTo(P)), zR = q.zR || cl(dist * 1.5, 240, 1300), z0 = q.z0 ?? G.fz, unit = cl(f1 * k / dist, 1.05, 4.2), li = pl.at(focus, cam), D = [li.dir.x, li.dir.y], n = Math.hypot(...D) || 1, lv = [D[0] / n * .74, D[1] / n * .60, .50], ln = Math.hypot(...lv), lit = (M, zMe, tone, wash) => { const u = M.uniforms; u.zAt.value = z0; u.zR.value = zR; u.zMe.value = zMe; u.tone.value = tone; u.wash.value.set(...wash); u.haze.value.set(fogC[0], fogC[1], fogC[2], fogK); }, warm = (l, m) => l.col.map(v => lerp(1, v, m));
  const scenes = []; for (const e of them) { const l = pl.at(e.chest, cam); for (const M of e.f.mats) lit(M, e.chest.clone().applyMatrix4(cam.matrixWorldInverse).z, cl(l.k * 1.12, .42, 1.12), warm(l, .45)); scenes.push(e.f.scene); } if (tr) { const l = pl.at(tr.g.localToWorld(V3(-200, 90, 60)), cam); lit(tr.m, 0, cl(l.k * 1.05, .5, 1.05), warm(l, .3)); scenes.push(tr.scene); } lit(st.pm, 0, .8, [1, 1, 1]); scenes.push(st.inks);
  ink.u.gapK.value = 150 / zR; ink.u.farK.value = 0; ink.u.sleeve.value = 1; ink.size(pw, ph); try { ink.film(scenes, cam, unit, { key: li.col.map((v, i) => lerp([1, .84, .58][i], v, .55)), dir: [D[0] / n, D[1] / n], L: lv.map(v => v / ln), k: Math.min(1.1, .55 + li.k * .5) }, r => pl.depth(r, cam)); } finally { ink.u.gapK.value = 1; ink.u.farK.value = 1; for (const e of them) for (const M of e.f.mats) lit0(M); }
  ink.put(c, 0, B.y0, w0, h0); FX.front(G, them); FX.flash(G); c.restore(); film.shot = view.name; film.n++; film.ms += (performance.now() - t0 - film.ms) * .1; film.at = G; return { glow: q.glow ?? .5 }; }
// a figure's materials as the game's own picture of him wants them
export function lit0(M) { const u = M.uniforms; u.zMe.value = 0; u.tone.value = 1; u.wash.value.set(1, 1, 1); u.haze.value.set(0, 0, 0, 0); u.lean.value.set(0, 0, 0); u.talk.value = 0; u.gape.value = 0; }
// what is standing, finished (stand.js)
export function standing() { const st = station(); while (!st.warm()) ; return { st, tr: train() }; }
// a piece a call
export function warm() { const k = S.story && S.story.key; if (S.arenaKey === 'station' || S.arenaKey === 'tunnel') { if (!station().warm()) return false; train(); return station().dress(); } return true; }
export function release() { if (SET.st) { SET.st.free(); SET.st = null; } if (SET.tr) { SET.tr.free(); SET.tr = null; } }
void rnd; void WALL;
