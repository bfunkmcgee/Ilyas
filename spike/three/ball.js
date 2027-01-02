// The masked ball, filmed in the round: the reveal, the dance, the empty ballroom and the same steps (sk_ball.js says which shot is up: UFILM.view, and when each is cut to:
// on the beats of the dance, where there is one). The room is solid (ballroom.js), the guests are one crowd (crowd.js), and Ilyas, Steeliea and Tuiolet are themselves:
// where they dance they are held as the dance has them at that beat (DANCE.danceAt), where they lean or bow as it says here, and else as the game has them.
// ROUGH: the shots are where they are to be and as long as they are to be; the light, the faces and the last of the framing are pass 2's and 3's.
// Nothing here writes to the game.
import * as THREE from 'three';
import { inkOf } from './figs.js';
import { MAXW, MAXH } from './ink.js';
import { cl, lerp, ease, nrm, add, sub, madd, mix, dot, cross } from './shape.js';
import { cast, lit0 } from './reel.js';
import { hold } from './hold.js';
import { Ballroom } from './ballroom.js';
import { crowd, release as letCrowd } from './crowd.js';
import * as FX from './smoke.js';
import { toys, mine, shine, ahead, dusty, release as letToys } from './toys.js';
import { stands, beside, SHOTS as COATS, WAKES, BACK, FALLS, door, release as letStands } from './disguise.js';
import { lights } from './chaperone.js';
import { SHOTS as COURT } from './peace.js';
import { SHOTS as ESCORT } from './escort.js';
import { glove, release as letGlove } from './glove.js';
import { thrown, kicker, SHOTS as BOOTED } from './boot.js';
import { dropPage } from './service.js';
/* global gateAt, battleToys, toyAim, SPOT, S, hero, reduceMotion, acc, DT, BALL, TOY, TOGETHER, ballH, DANCE, GROUPS, STAFF, GUESTS, TUI_AT, crowdScene, courtRed, courtStar, starWatch, toyTurns, STARRAIL */
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), v3 = q => [q.x, q.y, q.z], rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
export const film = { dressed: () => crowd().folk.ready(0), hers: () => crowd().ready(true), shots: null, hid: null, shot: null, n: 0, ms: 0, fine: 1, auto: true, slow: 0, was: 0, cam: null, at: null, crowd: 0 };
let room = null; const place = () => room || (room = new Ballroom(inkOf()));
export function warm() { return place().warm() && crowd().ready() && ahead(window.THREED); }
export function release() { if (room) { room.free(); room = null; } letCrowd(); letToys(); letStands(); letGlove(); dropPage(); }
// ---------- the shots ----------
// each is given t (how long it has been up), d (how long it is to be) and who is there, and says where the lens is (p), what it looks at (t), how wide it is across the
// narrow side of the picture (fov), how far it leans (roll), who of the three is in it (who: K, L, T), and whether the crowd is (no: false). b is the beat of the dance.
const rel = (o, x, y, z) => [o.x + x, o.y + y, o.z + z], K_ = R => R.k, sm = (a, b, v) => ease((v - a) / (b - a));
// round the two of them: a, which way from their middle (0 along the line from him to her, a quarter of the way round to his right), r how far, h how high; and what is looked at
const round = (R, a, r, h, ty, fov, o = {}) => { const [x, , z] = R.mid, w = (o.fixed ? 0 : R.turn) + a; return Object.assign({ p: [x + Math.cos(w) * r, h, z + Math.sin(w) * r], t: [x, ty, z], fov, who: 'KL', round: true }, o); };
// the same, but from our side of the room, however the two of them have turned: off, how far round to the left of straight on
const side = (R, off, r, h, ty, fov, o = {}) => round(R, Math.PI / 2 + off, r, h, ty, fov, Object.assign({ fixed: true }, o));
// (from our side, so far round, with what is behind the two of them in it: it looks a little past them)
const past = (R, off, r, h, ty, fov, o = {}) => { const [x, , z] = R.mid, a = Math.PI / 2 - off; return Object.assign({ p: [x + Math.cos(a) * r, h, z + Math.sin(a) * r], t: [x, ty, z - 44], fov, who: 'KLW' }, o); };
const face = (e, x, y, z, fov, o = {}) => { const f = e.front || [1, 0, 0], n = nrm([f[0], 0, f[2]]), r = [-n[2], 0, n[0]], h = v3(e.head); return Object.assign({ p: madd(h, n, x, [0, 1, 0], y, r, z), t: madd(h, [0, 1, 0], o.ty ?? -2), fov }, o); };
// (XR, XL: how far out from where these were first set up the room's two ends are; PX: the pit)
const STAIR = [450, 0, -164], XR = BALL.doors.lobby.x - 1440, XL = BALL.doors.service.x + 540, PX = BALL.lift.x0 - 880;
// what light there is at the rail: what comes up from the floor, and how green it is. (the room's own lamps hang below it)
const gallery = g => [[STARRAIL.x - 50, STARRAIL.y + 70, -STARRAIL.d + 120, 300, mix([5.6, 4.2, 2.8], [1.6, 6.2, 2.6], g), 1], [STARRAIL.x + 110, STARRAIL.y + 130, -STARRAIL.d + 10, 240, mix([2.6, 2.4, 3.4], [1.5, 2.6, 2.6], g), 1]];
// (past somebody's head, from so far behind it, up at a place)
const upAt = (h, s, r) => { const o = v3(h), f = nrm(sub(s, o)), side = nrm([-f[2], 0, f[0]]); return { p: madd(o, f, -r, side, 25, [0, 1, 0], 17), t: madd(s, [0, 1, 0], -78, side, -14) }; };
const SHOTS = {
  free(t, d, R) { return { p: [450, 180, 190], t: [450, 110, -200], fov: 66, who: 'KLT' }; },
  // ----- the reveal -----
  // the door, from inside: he comes through it low
  b_door(t, d) { const u = ease(t / d); return { p: [XR + lerp(1398, 1408, u), lerp(38, 52, u), lerp(-36, -46, u)], t: [XR + lerp(1440, 1436, u), lerp(76, 82, u), lerp(-206, -176, u)], fov: 50, who: 'K' }; },
  b_stop(t, d, R) { const h = R.k.head, u = ease(t / d); return { p: rel(h, lerp(-84, -56, u), lerp(-20, -6, u), lerp(76, 54, u)), t: rel(h, 0, lerp(-24, -8, u), 0), fov: 44, who: 'K' }; },
  // past his shoulder, and up: all of it
  b_hall(t, d, R) { const h = R.k.head, u = ease(cl(t / d * 1.05, 0, 1)); return { p: [h.x + lerp(62, 78, u), lerp(h.y + 8, 372, u), lerp(h.z + 30, 210, u)], t: [lerp(h.x - 460, 640, u), lerp(112, 40, u), lerp(-190, 120, u)], fov: lerp(52, 72, u), who: 'KLT' }; },
  b_look(t, d, R) { const h = R.k.head, u = t / d; return { p: rel(h, lerp(-66, -58, u), 2, lerp(58, 50, u)), t: rel(h, 0, -9, 0), fov: 42, who: 'K' }; },
  b_dancers(t, d) { const u = t / d; return { p: [lerp(1240, 1150, u), lerp(92, 112, u), lerp(470, 430, u)], t: [lerp(800, 730, u), 92, lerp(60, 40, u)], fov: 56, who: '' }; },
  b_gossip(t, d) { const u = ease(t / d), g = GROUPS.arms; return { p: [g[0] + lerp(-58, -40, u), 126, -g[1] + lerp(86, 74, u)], t: [g[0] + 4, 122, -g[1] - 4], fov: lerp(42, 38, u), who: '' }; },
  // up the stair to who is at the top of it
  b_stair(t, d) { const u = ease(cl(t / d, 0, 1)); return { p: [lerp(560, 476, u), lerp(56, 150, u), lerp(46, -150, u)], t: [lerp(480, 450, u), lerp(70, 268, u), lerp(-200, -424, u)], fov: lerp(56, 46, u), who: 'LT' }; },
  b_star(t, d) { const u = ease(t / d); return { p: [lerp(520, 498, u), lerp(236, 246, u), lerp(-262, -286, u)], t: [450, 288, -432], fov: lerp(56, 50, u), who: 'T' }; },
  b_star2(t, d, R) { const h = R.t.head, u = ease(t / d); return { p: rel(h, lerp(44, 36, u), -14, lerp(76, 64, u)), t: rel(h, -2, -9, 0), fov: 38, who: 'T' }; },
  // at the foot of it: she is not looking at her as the others do
  b_lady(t, d, R) { const h = R.l.head, u = ease(t / d); return { p: rel(h, lerp(-92, -62, u), lerp(-60, -22, u), lerp(66, 46, u)), t: rel(h, 0, lerp(-42, -9, u), 0), fov: lerp(50, 40, u), who: 'L' }; },
  // across the whole of the floor, closer and closer: a plain door
  b_service(t, d) { const u = ease(cl(t / d * 1.35, 0, 1)); return { p: [lerp(620, -404 + XL, u), lerp(230, 88, u), lerp(190, 26, u)], t: [lerp(-240 + XL, -540 + XL, u), lerp(96, 80, u), -206], fov: lerp(48, 40, u), who: 'L' }; },
  // (from before him, whoever he is: over his shoulder, Ilyas)
  b_mark(t, d) { const u = ease(t / d); return { p: [XR + lerp(1262, 1272, u), lerp(118, 124, u), lerp(-74, -82, u)], t: [XR + lerp(1376, 1370, u), 116, -126], fov: 48, who: 'K' }; },
  b_grab(t, d) { const u = ease(t / d); return { p: [XR + 1290, 134, -94], t: [XR + lerp(1358, 1364, u), 136, -130], fov: 42, who: 'K' }; },
  b_mask(t, d, R) { return face(R.k, lerp(62, 48, ease(t / d)), -6, 14, 38, { who: 'K', ty: -4 }); },
  // ----- the call -----
  d_flute(t, d) { const u = ease(t / d), [x, z] = STAFF[0].at, h = BALL.pit.h; return { p: [x + lerp(52, 34, u), h + lerp(112, 124, u), -z + lerp(116, 76, u)], t: [x - 9, h + lerp(104, 126, u), -z], fov: lerp(48, 42, u), who: '', clear: true }; },
  d_lines(t, d) { const u = ease(t / d); return { p: [lerp(1390, 1250, u), lerp(330, 210, u), lerp(420, 330, u)], t: [lerp(520, 460, u), lerp(30, 56, u), lerp(20, -30, u)], fov: 60, who: 'KL' }; },
  d_push(t, d, R) { const c = R.k.chest, u = ease(t / d); return { p: rel(c, lerp(118, 96, u), lerp(2, 10, u), lerp(56, 40, u)), t: rel(c, 0, 4, -16), fov: 50, who: 'K', shake: t < .3 ? 1.2 : .2 }; },
  d_says(t, d) { const u = ease(t / d), [x, z] = STAFF[0].at, h = BALL.pit.h; return { p: [x + lerp(18, 10, u), h + lerp(98, 106, u), -z + lerp(124, 104, u)], t: [x, h + 114, -z], fov: 46, who: '', clear: true }; },
  d_caught(t, d, R) { const h = R.l.head, u = ease(t / d); return { p: rel(h, lerp(-54, -46, u), -6, lerp(76, 64, u)), t: rel(h, 0, -10, 0), fov: lerp(48, 42, u), who: 'L' }; },
  // the space between the two lines: he is on our side of it, and she steps in across from him
  d_opp(t, d) { const u = ease(t / d); return { p: [lerp(742, 690, u), lerp(96, 104, u), -98], t: [485, 92, -97], fov: 46, who: 'KL' }; },
  d_odd1(t, d, R) { const h = R.l.head, o = R.k.head, u = ease(t / d); return { p: [o.x + 25, o.y + 1, o.z + lerp(44, 36, u)], t: rel(h, 0, -7, 0), fov: 42, who: 'KL' }; },
  d_odd2(t, d, R) { const h = R.k.head, o = R.l.head, u = ease(t / d); return { p: [o.x + 36, o.y - 6, o.z + lerp(46, 38, u)], t: rel(h, 6, -7, 0), fov: 44, who: 'KL' }; },
  // ----- the waltz -----
  w_bow(t, d) { const u = ease(t / d); return { p: [lerp(690, 662, u), lerp(74, 88, u), lerp(-70, -84, u)], t: [470, 80, -97], fov: 48, who: 'KL' }; },
  w_hold(t, d, R) { return round(R, 1.9 - .2 * t, 148, 118, 104, 46, {}); },
  w_feet(t, d, R) { return round(R, 1.7, 104, 17, 26, 48, { shake: .2 }); },
  w_grin(t, d, R) { const h = R.l.head, f = R.kf; return { p: madd(v3(R.k.head), f, -38, [0, 1, 0], 3, [-f[2], 0, f[0]], 26), t: rel(h, 0, -6, 0), fov: 40, who: 'KL' }; },
  w_high(t, d) { const u = ease(t / d); return { p: [lerp(1210, 1060, u), lerp(520, 440, u), lerp(560, 470, u)], t: [lerp(480, 450, u), 20, -40], fov: 60, who: 'KL' }; },
  w_line(t, d) { const u = t / d; return { p: [lerp(900, 806, u), 62, lerp(20, 8, u)], t: [lerp(400, 360, u), 88, -104], fov: 54, who: 'KL' }; },
  w_eyes(t, d, R) { return round(R, -1.75 + .25 * (t / d), lerp(122, 100, ease(t / d)), 134, 131, 40, {}); },
  w_sway(t, d, R) { return round(R, 1.2 + .28 * (t / d), 190, 96, 92, 48, {}); },
  w_under(t, d, R) { return round(R, 1.7, lerp(214, 196, ease(t / d)), 74, 100, 50, {}); },
  // ----- what comes up out of the pit -----
  d_turn(t, d) { const u = ease(t / d), [x, z] = STAFF[0].at, h = BALL.pit.h; return { p: [x + lerp(-6, 6, u), h + lerp(88, 100, u), -z + lerp(116, 98, u)], t: [x, h + 114, -z], fov: 46, who: '', clear: true }; },
  d_lift(t, d) { const u = ease(cl(t / d, 0, 1)); return { p: [PX + lerp(1060, 1026, u), lerp(158, 124, u), lerp(-112, -126, u)], t: [PX + 1008, lerp(44, 132, ease(t / d * 1.2)), -346], fov: 60, who: '', clear: true, broad: 120 }; },
  // from where Tuiolet stands: the whole floor, and the red coming over it
  d_red(t, d) { const u = ease(t / d); return { p: [lerp(470, 456, u), lerp(336, 352, u), lerp(-392, -380, u)], t: [450, 10, 90], fov: 76, who: 'KL' }; },
  // ----- the groove -----
  g_all(t, d) { const u = t / d; return { p: [lerp(960, 890, u), lerp(150, 164, u), lerp(400, 372, u)], t: [lerp(400, 380, u), 66, -60], fov: 62, who: 'KL' }; },
  g_know(t, d, R) { return round(R, 1.0, lerp(150, 134, ease(t / d)), 122, 108, 44, {}); },
  g_rock(t, d, R) { return round(R, 1.57 + .16 * Math.sin(t * .8), 176, 84, 88, 50, {}); },
  g_prowl(t, d, R) { return round(R, 1.8 - 1.1 * (t / d), 186, lerp(60, 92, t / d), 90, 50, { fixed: true }); },
  // his eyes go down
  g_his(t, d, R) { const f = R.kf; return { p: madd(v3(R.k.head), f, 48, [0, 1, 0], 5, [-f[2], 0, f[0]], -30), t: rel(R.k.head, 0, -4, 0), fov: 36, who: 'K' }; },
  g_knife(t, d, R) { const e = R.lq, o = madd(e.P, e.r, 11, [0, 1, 0], -21, e.f, 1), u = ease(t / d); return { p: madd(o, e.r, lerp(56, 46, u), e.f, 26, [0, 1, 0], 8), t: o, fov: 46, who: 'L', near: 1.5 }; },
  g_hers(t, d, R) { const f = R.lf; return { p: madd(v3(R.l.head), f, 48, [0, 1, 0], 3, [-f[2], 0, f[0]], 30), t: rel(R.l.head, 0, -4, 0), fov: 36, who: 'L' }; },
  g_whip(t, d, R) { const e = R.kq, o = madd(e.P, e.r, 14, [0, 1, 0], -1, e.f, 3), u = ease(t / d); return { p: madd(o, e.r, lerp(52, 44, u), e.f, 24, [0, 1, 0], 8), t: o, fov: 44, who: 'K', near: 1.5 }; },
  g_meet(t, d, R) { return round(R, 1.57, lerp(92, 82, ease(t / d)), 134, 131, 36, {}); },
  g_roll(t, d, R) { return side(R, .78 - .45 * (t / d), 178, lerp(82, 56, sm(.2, .6, t / d)), 80, 48, {}); },
  g_hits(t, d) { const u = t / d; return { p: [lerp(480, 450, u), lerp(70, 88, u), lerp(322, 272, u)], t: [450, 88, -100], fov: 68, who: 'KL' }; },
  g_twirl(t, d, R) { return side(R, -.34 + .5 * (t / d), 186, 38, 104, 52, { roll: -.03 }); },
  g_dip(t, d, R) { return side(R, .14 - .15 * (t / d), lerp(196, 162, ease(t / d)), lerp(92, 64, ease(t / d)), lerp(94, 72, ease(t / d)), 50, {}); },
  g_low(t, d, R) { const m = mix(v3(R.k.head), v3(R.l.head), .5), a = 1.46 + .12 * (t / d); return { p: [m[0] + Math.cos(a) * lerp(150, 132, ease(t / d)), m[1] + 2, m[2] + Math.sin(a) * lerp(150, 132, ease(t / d))], t: madd(m, [0, 1, 0], 3), fov: 50, who: 'KL' }; },
  // ----- the parting -----
  p_up(t, d, R) { return side(R, -.05, lerp(168, 158, ease(t / d)), 92, 86, 50, {}); },
  p_bow(t, d, R) { const m = mix(v3(R.k.pel), v3(R.l.pel), .5); return { p: [m[0] - 40, 92, m[2] + lerp(176, 160, ease(t / d))], t: [m[0], 86, m[2]], fov: 48, who: 'KL' }; },
  p_grin(t, d, R) { return face(R.l, lerp(66, 54, ease(t / d)), -3, 16, 38, { who: 'L', ty: -6 }); },
  p_away(t, d, R) { const h = R.k.head; return { p: [h.x - 58, h.y - 2, h.z + 56], t: [lerp(h.x + 60, BALL.at.her[0] - 28, .5), 96, -120], fov: 50, who: 'KL' }; },
  // ----- the empty ballroom -----
  e_in(t, d) { const u = ease(t / d); return { p: [XL + lerp(-560, -520, u), lerp(124, 190, u), lerp(-20, 120, u)], t: [XL + lerp(-300, 260, u), lerp(100, 80, u), lerp(-190, -60, u)], fov: lerp(56, 66, u), who: 'KLT' }; },
  e_wide(t, d) { const u = ease(t / d); return { p: [lerp(-70, 60, u), lerp(120, 132, u), lerp(420, 330, u)], t: [450, lerp(130, 146, u), -300], fov: 64, who: 'KLT' }; },
  e_ask(t, d, R) { const h = R.l.head, u = ease(t / d); return { p: [lerp(476, 488, u), 318, -386], t: rel(h, lerp(-10, 0, u), -16, 0), fov: lerp(34, 26, u), who: 'KLT' }; },
  e_ask2(t, d, R) { const h = R.l.head, u = ease(t / d); return { p: rel(h, lerp(-78, -62, u), -20, lerp(58, 48, u)), t: rel(h, 0, -7, 0), fov: 40, who: 'L' }; },
  e_star(t, d, R) { const h = R.t.head, u = ease(t / d); return { p: [lerp(540, 526, u), 130, lerp(-196, -212, u)], t: rel(h, 0, -26, 0), fov: lerp(34, 30, u), who: 'LT' }; },
  e_star2(t, d, R) { const h = R.t.head, u = ease(t / d); return { p: rel(h, lerp(-46, -38, u), -12, lerp(76, 62, u)), t: rel(h, 0, -8, 0), fov: 38, who: 'T' }; },
  // (as he walks: he looks up at one of them, from under it)
  b_lamp(t, d) { const T = BALL.toys[1], u = ease(t / d); return { p: [T.x + lerp(150, 132, u), lerp(168, 178, u), -T.d + lerp(72, 60, u)], t: [T.x + 2, BALL.toy.y - lerp(30, 40, u), -T.d], fov: lerp(58, 48, u), who: '', shake: .2, dim: .42 }; },
  // the two of them on the floor, small, and over them what has hung there all night: the near one, and the far one past it
  e_lamps(t, d) { const u = ease(t / d); return { p: [lerp(30, 44, u), lerp(38, 34, u), lerp(96, 84, u)], t: [lerp(420, 400, u), lerp(250, 300, u), -90], fov: 68, who: 'KLT' }; },
  // the foot of the near one, from under it, as a fire catches where a chandelier has none
  e_wake(t, d) { const T = BALL.toys[0], u = ease(t / d), y = BALL.toy.y; return { p: [T.x - lerp(90, 76, u), y - lerp(136, 124, u), -T.d + lerp(88, 74, u)], t: [T.x, y - lerp(66, 60, u), -T.d], fov: 48, who: '', shake: .3 }; },
  // and the whole of it as it shuts
  e_fold(t, d) { const T = BALL.toys[0], u = ease(t / d), a = lerp(2.30, 2.02, u), r = lerp(222, 178, u); return { p: [T.x + Math.cos(a) * r, lerp(332, 292, u), -T.d + Math.sin(a) * r], t: [T.x + lerp(4, 0, u), BALL.toy.y - lerp(2, 16, u), -T.d], fov: 58, who: '', shake: .3 }; },
  // the drop at the foot of it is the grip of a sword: from under it, as a hand comes round for it
  e_draw(t, d) { const T = BALL.toys[0], u = ease(t / d), y = BALL.toy.y; return { p: [T.x - lerp(122, 134, u), y - lerp(140, 126, u), -T.d + lerp(96, 112, u)], t: [T.x - lerp(4, 16, u), y - lerp(76, 64, u), -T.d + lerp(6, 18, u)], fov: 54, who: '', shake: .2 }; },
  // down, on this side of the two of them
  e_drop(t, d) { const T = BALL.toys[0], u = ease((t + .1) / (TOY.fall[0] * .9)); return { p: [T.x - 146, lerp(30, 25, u), -T.d + 112], t: [T.x + lerp(40, 62, u), lerp(262, 88, u), -T.d - 12], fov: 66, who: 'KLW', shake: S.shake > 6 ? 2.8 : .2 }; },
  // where his head should be: low down before him, till it comes up out of him
  e_head(t, d) { const T = BALL.toys[0], u = ease(t / d); return { p: [T.x + lerp(140, 126, u), lerp(46, 54, u), -T.d + lerp(16, 7, u)], t: [T.x + lerp(45, 50, u), lerp(74, 87, u), -T.d], fov: 48, who: '', shake: .2 }; },
  // the other: right in front of it, as it looks out
  e_bud(t, d) { const T = BALL.toys[1], u = ease(t / d), y = BALL.toy.y + 28; return { p: [T.x - lerp(96, 76, u), y - lerp(14, 6, u), -T.d + lerp(58, 46, u)], t: [T.x + 3, y - lerp(4, 0, u), -T.d], fov: 46, who: '', shake: .3 }; },
  // and from under it as he comes down out of it
  e_bloom(t, d) { const T = BALL.toys[1], u = ease(t / d); return { p: [T.x - lerp(138, 128, u), lerp(312, 240, u), -T.d + lerp(130, 138, u)], t: [T.x, BALL.toy.y - lerp(0, 74, u), -T.d], fov: 62, who: '', shake: .3 }; },
  // what he hangs by, over his own face, as the edge goes through it
  e_burn(t, d) { const T = BALL.toys[1], u = ease(t / d), y = BALL.toy.y; return { p: [T.x - lerp(62, 54, u), y + lerp(112, 104, u), -T.d + lerp(48, 42, u)], t: [T.x, y + lerp(34, 38, u), -T.d], fov: 58, who: '', shake: .5 }; },
  // down, on the far side of them
  e_drop2(t, d) { const T = BALL.toys[1], k = cl((t + .04) / TOY.fall[1], 0, 1), v = k ** 1.9, u = ease(k); return { p: [T.x - lerp(278, 270, u), lerp(120, 147, u), -T.d + 18], t: [T.x, lerp(296, 98, v), -T.d - 42], fov: 54, who: 'KLW', shake: S.shake > 6 ? 2.8 : .2 }; },
  // each on his feet, from between the two of them
  e_rise(t, d) { const T = BALL.toys[0], u = ease(t / d); return { p: [T.x + lerp(150, 164, u), lerp(34, 42, u), -T.d + lerp(74, 60, u)], t: [T.x, lerp(66, 112, ease(t / d * 1.2)), -T.d], fov: 60, who: 'W' }; },
  e_rise2(t, d) { const T = BALL.toys[1], u = ease(t / d); return { p: [T.x - lerp(168, 158, u), lerp(36, 40, u), -T.d + lerp(74, 64, u)], t: [T.x, lerp(80, 122, ease(t / d * 1.2)), -T.d], fov: 62, who: 'W' }; },
  // each of them says his piece, from low before him; and her, hearing it
  e_please(t, d) { const T = BALL.toys[0], u = ease(t / d); return { p: [T.x + lerp(88, 66, u), lerp(132, 139, u), -T.d + lerp(30, 20, u)], t: [T.x + 4, lerp(153, 145, u), -T.d], fov: 44, who: 'W', shake: .1 }; },
  e_thanks(t, d) { const T = BALL.toys[1], u = ease(t / d); return { p: [T.x - lerp(88, 66, u), lerp(138, 148, u), -T.d + lerp(30, 20, u)], t: [T.x - 4, lerp(164, 158, u), -T.d], fov: 44, who: 'W', shake: .1 }; },
  e_manners(t, d, R) { return face(R.l, lerp(70, 60, ease(t / d)), -3, 17, 40, { who: 'KL', ty: -6 }); },
  e_mock(t, d, R) { const h = R.t.head, u = ease(t / d); return { p: rel(h, lerp(-46, -36, u), -10, lerp(80, 70, u)), t: rel(h, 0, -8, 0), fov: 40, who: 'T' }; },
  // she turns her back on them, and goes up
  e_flee(t, d, R) { const u = ease(t / d), h = R.t.head; return { p: [lerp(560, 540, u), lerp(232, 226, u), lerp(-300, -296, u)], t: [lerp(440, 330, u), 262, -448], fov: 54, who: 'T' }; },
  // out along the gallery to the rail; and what she has from there
  e_rail(t, d, R) { const h = R.t.head, u = ease(t / d); return { p: [STARRAIL.x + lerp(-54, -34, u), STARRAIL.y + lerp(84, 116, u), -STARRAIL.d + lerp(146, 84, u)], t: [lerp(h.x, STARRAIL.x, .5), h.y - lerp(28, 11, u), h.z], fov: lerp(50, 42, u), who: 'T', lamps: gallery(0) }; },
  e_over(t, d) { const u = ease(t / d); return { p: [STARRAIL.x + lerp(58, 50, u), STARRAIL.y + lerp(166, 170, u), -STARRAIL.d - lerp(44, 36, u)], t: [STARRAIL.x + lerp(4, 8, u), 120, -130], fov: 54, who: 'KLWT', focus: [STARRAIL.x, STARRAIL.y + 90, -STARRAIL.d], lamps: gallery(0), zR: 1500 }; },
  e_pact(t, d, R) { return face(R.l, lerp(76, 62, ease(t / d)), -4, 18, 42, { who: 'KL', ty: -7 }); },
  e_pact2(t, d, R) { return face(R.k, lerp(76, 62, ease(t / d)), -4, -18, 42, { who: 'KL', ty: -7 }); },
  // ----- the dance battle (sk_battle.js). The two of them at z -SPOT.d, the warriors SPOT.far behind them -----
  // both of the machines gone dark, past the two of them
  h_dark(t, d) { const u = ease(t / d), z = -SPOT.d; return { p: [SPOT.x + lerp(20, 4, u), lerp(58, 68, u), z + lerp(196, 158, u)], t: [SPOT.x, 84, z - SPOT.far], fov: 56, who: 'KLW', dim: .55 }; },
  h_eyes(t, d, R) { const e = R.w[0] || R.k, h = e.head, u = ease(t / d); return { p: rel(h, lerp(66, 54, u), lerp(-18, -10, u), lerp(56, 44, u)), t: rel(h, 4, 0, 0), fov: 44, who: 'W', dim: .55, shake: t > .4 && t < .7 ? 1.6 : .15 }; },
  h_rise(t, d) { const u = ease(t / d), z = -SPOT.d - SPOT.far; return { p: [SPOT.x + lerp(10, -6, u), lerp(26, 40, u), z + lerp(182, 206, u)], t: [SPOT.x, lerp(84, 112, u), z], fov: 62, who: 'W', shake: .2 }; },
  // she is enjoying it; and then that light is on her
  h_star(t, d, R) { const h = R.t.head, u = ease(t / d); return { p: rel(h, lerp(-22, -16, u), lerp(-26, -18, u), lerp(84, 62, u)), t: rel(h, 0, lerp(-9, -6, u), 0), fov: 42, who: 'T', lamps: gallery(ease(cl((t - .35) / .3, 0, 1))) }; },
  // the two of them, each into the lens, and it is not them talking
  h_debts(t, d, R) { const e = R.w[0] || R.k, h = e.head, u = ease(t / d); return { p: rel(h, lerp(34, 26, u), lerp(-20, -14, u), lerp(74, 58, u)), t: rel(h, 2, -2, 0), fov: 42, who: 'W', dim: .8, shake: .15 }; },
  h_nothing(t, d, R) { const e = R.w[1] || R.k, h = e.head, u = ease(t / d); return { p: rel(h, lerp(-34, -26, u), lerp(-20, -14, u), lerp(74, 58, u)), t: rel(h, -2, -2, 0), fov: 42, who: 'W', dim: .8, shake: .15 }; },
  // not at them: at the whole of the room
  h_search(t, d, R) { const h = R.t.head, u = ease(t / d); return { p: [STARRAIL.x + lerp(30, -14, u), h.y - lerp(22, 14, u), -STARRAIL.d + lerp(104, 72, u)], t: [lerp(STARRAIL.x, h.x, .7), h.y - lerp(15, 9, u), h.z], fov: 44, who: 'T', lamps: gallery(1), shake: .3 }; },
  // from behind her, up: who else knows it
  h_up(t, d, R) { const h = R.l.head, s = R.t.head, u = ease(t / d); return Object.assign(upAt(h, v3(s), lerp(118, 108, u)), { fov: lerp(28, 21, u), who: 'LT', lamps: gallery(1) }); },
  h_meet(t, d, R) { const h = R.t.head, u = ease(t / d); return { p: rel(h, lerp(13, 11, u), lerp(-30, -26, u), lerp(54, 47, u)), t: rel(h, 0, -5, 0), fov: 40, who: 'T', lamps: gallery(1) }; },
  h_leave(t, d, R) { const u = ease(t / d); return { p: [STARRAIL.x - lerp(52, 44, u), STARRAIL.y + 84, -STARRAIL.d + lerp(112, 104, u)], t: [STARRAIL.x + lerp(6, 62, u), STARRAIL.y + 112, -STARRAIL.d - 12], fov: 52, who: 'T', lamps: gallery(1) }; },
  // and nobody
  h_empty(t, d, R) { const h = R.l.head; return Object.assign(upAt(h, [STARRAIL.x, STARRAIL.y + 140, -STARRAIL.d], 108), { fov: 21, who: 'L', lamps: gallery(1) }); },
  h_lady(t, d, R) { return face(R.l, lerp(66, 52, ease(t / d)), -3, 15, 40, { who: 'L', ty: -5 }); },
  h_him(t, d, R) { return face(R.k, 62, -4, -16, 40, { who: 'K', ty: -5 }); },
  h_lady2(t, d, R) { return face(R.l, lerp(48, 44, ease(t / d)), -1, 10, 36, { who: 'L', ty: -4 }); },
  // the bow, and the two who are asked
  v_bow(t, d) { const u = ease(t / d), z = -SPOT.d - SPOT.far; return { p: [SPOT.x + lerp(-26, -6, u), lerp(62, 78, u), z + lerp(212, 196, u)], t: [SPOT.x, lerp(92, 102, u), z], fov: 58, who: 'W' }; },
  v_two(t, d, R) { const m = mix(v3(R.k.head), v3(R.l.head), .5), u = ease(t / d); return { p: [m[0] + lerp(22, 10, u), m[1] - 14, m[2] - lerp(118, 104, u)], t: [m[0], m[1] - 15, m[2]], fov: 50, who: 'KL' }; },
  // theirs: from the one side and the other, as it goes over the two of them; between them, for the one that comes straight down; and closer, for the last
  v_sweep(t, d) { const u = t / d, z = -SPOT.d; return { p: [SPOT.x - lerp(206, 186, u), lerp(70, 82, u), z + lerp(74, 96, u)], t: [SPOT.x, 94, z - 62], fov: 60, who: 'KLW' }; },
  v_chop(t, d) { const u = t / d, z = -SPOT.d; return { p: [SPOT.x + lerp(-26, -6, u), lerp(58, 70, u), z + lerp(182, 170, u)], t: [SPOT.x, 106, z - 80], fov: 60, who: 'KLW' }; },
  v_reap(t, d) { const u = t / d, z = -SPOT.d; return { p: [SPOT.x + lerp(210, 190, u), lerp(84, 74, u), z + lerp(66, 92, u)], t: [SPOT.x, 94, z - 62], fov: 60, who: 'KLW' }; },
  v_mill(t, d) { const u = t / d, z = -SPOT.d, a = lerp(.62, .98, u); return { p: [SPOT.x + Math.cos(a) * 218, lerp(46, 62, u), z - 44 + Math.sin(a) * 218], t: [SPOT.x, 98, z - 62], fov: 61, who: 'KLW' }; },
  // ours: from far enough round that whoever is being danced at is seen past them
  s_prowl(t, d, R) { return past(R, lerp(.98, .62, t / d), 218, lerp(62, 84, t / d), 98, 56); },
  s_roll(t, d, R) { return past(R, lerp(-.92, -.58, t / d), 212, lerp(88, 62, sm(.2, .7, t / d)), 92, 56); },
  s_twirl(t, d, R) { return past(R, lerp(.60, .98, t / d), 216, 44, 104, 57, { roll: .03 }); },
  s_dip(t, d, R) { return past(R, lerp(-.70, -.30, ease(t / d)), lerp(214, 226, ease(t / d)), lerp(84, 78, ease(t / d)), lerp(98, 98, ease(t / d)), 57); },
  // the last of it: over the two of them, down there, both of the machines
  s_blow(t, d, R) { const u = t / d; return past(R, lerp(1.02, .90, u), lerp(252, 238, u), lerp(70, 78, u), 92, 60, { shake: S.shake > 5 ? 1.6 : .2 }); },
  s_end(t, d, R) { const m = mix(v3(R.k.head), v3(R.l.head), .5), u = ease(t / d); return { p: [m[0] + lerp(12, 2, u), m[1] + 4, m[2] + lerp(166, 142, u)], t: madd(m, [0, 1, 0], lerp(8, 3, u)), fov: 52, who: 'KLW' }; },
  // ----- the same steps: each from where its like was seen in the dance -----
  f_look(t, d, R) { const m = mix(v3(R.k.head), v3(R.l.head), .5); return { p: [m[0] - 10, m[1] - 8, m[2] + lerp(178, 158, ease(t / d))], t: [m[0], m[1] - 18, m[2]], fov: 46, who: 'KLW' }; },
  f_needle(t, d) { const u = ease(t / d); return { p: [PX + lerp(1062, 1070, u), lerp(112, 98, u), lerp(-262, -280, u)], t: [PX + 1090, 68, -332], fov: 50, who: '' }; },
  f_prowl(t, d, R) { return round(R, 1.8 - .55 * (t / d), 198, lerp(56, 70, t / d), 92, 54, { fixed: true, who: 'KLW' }); },
  f_prowl2(t, d, R) { return round(R, 1.25 - .55 * (t / d), 198, lerp(70, 92, t / d), 92, 54, { fixed: true, who: 'KLW' }); },
  f_roll(t, d, R) { return side(R, .78 - .2 * (t / d), 188, 78, 84, 52, { who: 'KLW' }); },
  f_low(t, d, R) { return side(R, .58 - .25 * (t / d), 182, 52, 80, 52, { who: 'KLW' }); },
  f_twirl(t, d, R) { return side(R, -.34 + .25 * (t / d), 194, 38, 104, 54, { who: 'KLW', roll: -.03 }); },
  f_twirl2(t, d, R) { return side(R, -.09 + .25 * (t / d), 186, 44, 100, 54, { who: 'KLW', roll: -.03 }); },
  f_dip(t, d, R) { return side(R, .14 - .15 * (t / d), lerp(204, 176, ease(t / d)), lerp(94, 70, ease(t / d)), lerp(96, 76, ease(t / d)), 52, { who: 'KLW' }); },
  f_end(t, d, R) { return SHOTS.g_low(t, d, R); },
  t_up(t, d, R) { return SHOTS.p_up(t, d, R); },
  t_thanks(t, d, R) { return face(R.l, lerp(70, 58, ease(t / d)), -3, 17, 40, { who: 'KL', ty: -6 }); },
  t_around(t, d, R) { const m = mix(v3(R.k.head), v3(R.l.head), .5); return { p: [m[0], m[1] - 6, m[2] + 128], t: [m[0], m[1] - 14, m[2]], fov: 44, who: 'KL' }; },
  t_go(t, d, R) { const h = R.k.head; return { p: [h.x - 64, h.y + 2, h.z + 58], t: [h.x + 190, 92, h.z - 26], fov: 52, who: 'KL' }; },
  t_grin(t, d, R) { return face(R.k, lerp(64, 48, ease(t / d)), -6, 13, 38, { who: 'K', ty: -5 }); }
};
Object.assign(SHOTS, COATS, COURT, ESCORT, BOOTED); film.gag = { WAKES, BACK, FALLS, door }; film.shots = SHOTS; film.blind = q => blind(q); export const names = Object.keys(SHOTS); void K_; void STAIR; void cross; void add;
const CAM = new THREE.PerspectiveCamera(50, 1, 3, 9000);
function lens(q, asp, t) { const c = CAM, P = V3(...q.p), T = V3(...q.t), k = reduceMotion ? 0 : (q.shake ?? .12) * .004 * Math.min(320, P.distanceTo(T)), n = (f, a) => (Math.sin(t * f + a) + .6 * Math.sin(t * f * 1.73 + a * 2.1)) * k; T.x += n(q.shake > 1 ? 23 : 1.3, 1); T.y += n(q.shake > 1 ? 27 : 1.7, 2); T.z += n(q.shake > 1 ? 25 : 1.1, 3);
  // (never outside the room's own walls)
  P.x = cl(P.x, BALL.x0 + 14, BALL.x1 - 14); P.y = cl(P.y, 5, BALL.tall - 30); P.z = Math.min(P.z, BALL.near - 24); c.position.copy(P); c.up.set(0, 1, 0); c.lookAt(T); if (q.roll) c.rotateZ(q.roll); const a = q.fov * Math.PI / 180; c.fov = asp < 1 ? 2 * Math.atan(Math.tan(a / 2) / asp) * 180 / Math.PI : q.wide || q.fov * .80; c.fov = Math.min(c.fov, 112); c.aspect = asp; c.near = q.near || 3; c.updateProjectionMatrix(); c.updateMatrixWorld(true); return c; }
// ---------- the three of them ----------
// a body of the dance's, put to its figure. (blade: which way the steel in his right hand points, while they fight)
function dancer(T3, F, q, blade) { return hold(T3, F, { P: q.P, C: q.C, f: q.f, H: q.H, A: q.A, K: q.K, toe: q.toe, look: q.look, ts: q.ts, th: q.th, blade: blade || null, bar: [null, null], palms: true, hd: q.hd || null, eyes: q.eyes || null }, 'ball' + (S.ball.dance ? S.ball.dance.t0 : 0)); }
// leaning on the newel at the foot of the stair, her weight on one hip, her chin up toward whoever is at the top of it. (roll: her eyes going up and over: her head goes with them till she
// has a face that can)
function leaning(F, roll, at) { const b = F.body, x = BALL.at.her[0], z = -BALL.at.her[1], L = b.th + b.sh, h = 10.2, P = [x + 2, h + L * .965, z + 2], C = [x + 9, P[1] + b.torso * .985, z - 2], f = nrm([-.74, 0, -.52]), r = [-f[2], 0, f[0]], top = [TUI_AT[0], BALL.land.h + 150, -TUI_AT[1]];
  return { P, C, f, H: [[x + 27, BALL.stair.rise + 88, z - 6], madd(P, r, -15, [0, 1, 0], 12, f, 2)], A: [madd([P[0], h, P[2]], r, 8, f, 13), madd([P[0], h, P[2]], r, -6, f, -5)], K: [madd([0, 0, 0], f, 1, r, .3), madd([0, 0, 0], f, 1, r, -.1)], toe: [nrm(madd([0, 0, 0], f, .8, r, .5)), nrm(madd([0, -.25, 0], f, .9, r, -.2))], look: roll != null ? [x - 40 + 90 * roll, C[1] + b.neck + 34 * Math.sin(Math.PI * Math.min(1, roll * 1.1)), z + 80] : at || top, ts: -.12, th: .1, blade: null, bar: [null, null] }; }
// where his head is in the room, and which way it goes
function headOf(e) { const h = e.f.j3 && e.f.j3.head; if (!h) return null; const M = e.f.root.matrix, w = q => V3(...e.f.W(q)).applyMatrix4(M), o = w(h.p), ax = a => w(madd(h.p, a, 1)).sub(o).normalize().toArray(); return { p: o.toArray(), x: ax(h.x), y: ax(h.y), z: ax(h.z), k: h.k || 1 }; }
// is somebody of the crowd in the way: in the lens, or between it and what it looks at. (whoever is, at any time in the shot, is left out of the whole of it: nobody sees
// that he is not there, and nobody sees him go)
function inWay(q, s, e) { if (e.who.id === 'sorrel') return false; const ax = q.t[0] - q.p[0], az = q.t[2] - q.p[2], l = Math.hypot(ax, az) || 1, x = s[0] - q.p[0], z = s[2] - q.p[2], f = (x * ax + z * az) / l, r = Math.abs(x * az - z * ax) / l, top = s[1] + (e.who.r === 'w' ? 168 : 180) * e.h; if (Math.hypot(x, z) < (q.close || 46) && q.p[1] < top + 20) return true; if (!q.who && !q.clear || q.all || f < 0 || f > l * .82) return false; const k = f / l, y = q.p[1] + (q.t[1] - q.p[1]) * k; return r < 40 * k + (q.broad || 26) && y < top + 26 * k; }
const LIT = { u: 0 };
// the solid room behind the last of a scene, as it settles onto the page's own view (home.js: its lens is the page's by then, so far off that the haze goes by a nearer one).
// e: how far it has settled. (rough: till the room has its pictures, and the page's and this one are the same room)
export function behind(cam, at, e, w, h, now) { const pl = place(); if (!S.ball || !pl.warm()) return false; const eye = cam.position.clone(), F = V3(...at), out = cam.position.z > BALL.near - 14 || cam.position.y > BALL.tall - 30 || cam.position.x > BALL.x1 - 14; try { for (const m of pl.outer) m.visible = !out; cam.position.lerp(V3(at[0], 170, 420), Math.min(1, e * 3)); pl.lamps(pl.light(F, [])); pl.noShadow(); pl.now(now, []); pl.draw(cam, { amb: pl.amb, sky: pl.sky, fogC: pl.fogC, fogK: .00024, grade: [1.12, 1.10, 1.08], edge: .5, home: cl(e * 2.4 - .6, 0, 1) }, w, h, now); } finally { cam.position.copy(eye); for (const m of pl.outer) m.visible = true; } return true; }
// is something of the room between the lens and what it looks at: a statue, the stair, the walls. (a shot that goes round the two of them as they turn would else pass
// behind a statue; when any of it would, the whole of the shot is taken from as little further round as clears it, or from the other side of them: `hid.turn`)
export function blind(q) { const p = q.p, t = q.t, ax = t[0] - p[0], az = t[2] - p[2], l = Math.hypot(ax, az) || 1, s = BALL.statue; if (p[2] < -BALL.far + 10 && p[1] < BALL.land.h) return 'wall';
  for (let i = 0; i < 4; i++) { if (S.ball && S.ball.down && S.ball.down[i]) continue; const x = BALL.statues[i].x - p[0], z = -s.d - p[2], f = cl((x * ax + z * az) / l, 0, l * .9), r = Math.hypot(x - ax / l * f, z - az / l * f), y = p[1] + (t[1] - p[1]) * f / l; if (r < (y < s.foot + 4 ? s.r + 13 : s.r) && y < s.foot + s.h) return BALL.statues[i].id; }
  for (let i = 0; i <= 12; i++) { const k = i / 12 * .88, x = p[0] + ax * k, z = p[2] + az * k, y = p[1] + (t[1] - p[1]) * k; if (y < ballH(x, -z) + 3) return 'stair'; if (-z > BALL.end.d && (x < BALL.end.l || x > BALL.end.r)) return 'end'; } return null; }
const swing = (q, w) => { if (!w) return q; const x = q.p[0] - q.t[0], z = q.p[2] - q.t[2], c = Math.cos(w), s = Math.sin(w); q.p = [q.t[0] + x * c - z * s, q.p[1], q.t[2] + x * s + z * c]; return q; }, SWING = [0, .2, -.2, .4, -.4, .6, -.6, Math.PI, Math.PI - .25, Math.PI + .25, Math.PI - .5, Math.PI + .5, .85, -.85, 1.1, -1.1, 1.35, -1.35];
// ---------- the blows of the dance battle ----------
// (S.ball.fx, sk_battle.js: from a hand to where it lands, bowed out to one side; the head of it runs along and the tail comes after. One that has no `a` is only where something met)
function strokes(G, L, now) { const c = G.c; c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round'; for (const f of L) { const t = now - f.t0, big = f.q > 1, life = big ? .70 : .42; if (t < 0 || t > life + .25) continue; const u = t / life, B = V3(...f.b);
    if (f.a && u < 1) { const A = V3(...f.a), M = f.m ? V3(...f.m) : A.clone().lerp(B, .5).add(V3((f.s || 1) * 74, 34, 44)), at = v => V3().set(0, 0, 0).addScaledVector(A, (1 - v) ** 2).addScaledVector(M, 2 * v * (1 - v)).addScaledVector(B, v * v), h = Math.min(1, ease(cl(u * 2.8, 0, 1))), z = Math.max(0, ease(cl((u - .38) / .62, 0, 1))), n = 18, P = []; for (let i = 0; i <= n; i++) { const q = G.px(at(lerp(z, h, i / n))); if (q.on) P.push(q); }
      if (P.length > 2) for (const [k, al, col] of [[1, .34, f.who === 'm' ? '70,230,205' : '150,170,255'], [.50, .55, f.who === 'm' ? '130,250,225' : '190,205,255'], [.16, .95, '255,255,255']]) { c.fillStyle = `rgba(${col},${al * (1 - u) ** .6})`; const up = [], dn = []; P.forEach((q, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, v = i / (P.length - 1), w = (big ? 17 : 9) * k * Math.sin(Math.PI * Math.min(1, .08 + v * .9)) ** .8 * G.f1 / q.d; up.push([q.x - dy / l * w, q.y + dx / l * w]); dn.unshift([q.x + dy / l * w * .3, q.y - dx / l * w * .3]); }); c.beginPath(); up.concat(dn).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); } }
    // where it lands: a flash, and what flies off
    const s = t - (f.a ? life * .30 : 0); if (s >= 0 && s < .36) { const k = s / .36, q = G.px(B); if (q.on) { const w = f.q > 0 || f.hurt, R = (big ? 84 : w ? 34 : 18) * (.6 + .6 * k) * G.f1 / q.d; c.globalAlpha = (1 - k) ** 1.5 * (w ? .9 : .5); c.drawImage(FX.glow(f.hurt ? '255,90,80' : f.q > 0 ? '190,255,205' : '200,196,186', 1), q.x - R, q.y - R, 2 * R, 2 * R); c.globalAlpha = 1; const n = big ? 40 : f.q > 0 ? 15 : 7, e = i => { const h = Math.sin((i + 1) * 127.1 + f.t0 * 311.7) * 43758.5453; return h - Math.floor(h); }; c.strokeStyle = f.hurt ? '#ff9a80' : f.q > 0 ? '#c6ffd2' : '#d8d2c4'; for (let i = 0; i < n; i++) { const a = e(i) * Math.PI * 2, v = (big ? 260 : 130) * (.35 + e(i + 50)), up = 90 * e(i + 90), pt = r => V3(B.x + Math.cos(a) * v * r, B.y + (Math.sin(a) * v * .7 + up) * r - 300 * r * r, B.z + 20 * e(i + 9) * r), p = G.px(pt(s)), o = G.px(pt(Math.max(0, s - .035))); if (!p.on || !o.on) continue; c.globalAlpha = (1 - k) * .9; c.lineWidth = cl(.9 * G.f1 / p.d, .8, 4); c.beginPath(); c.moveTo(o.x, o.y); c.lineTo(p.x, p.y + .1); c.stroke(); } } } } c.restore(); c.globalAlpha = 1; }
// what each of the machines' blades leaves in the air behind it, from where it has been in the last of a beat
const LONG = [[8, 82], [34, 90]];
function sweeps(G, now) { const Q = S.ball, D = Q.dance; if (!D || !Q.foes || Q.foes.stop != null) return; const c = G.c, n = 12, b0 = DANCE.beatOf(D.map, now - D.t0); c.save(); c.globalCompositeOperation = 'lighter'; for (const i of [0, 1]) { const P = []; for (let k = 0; k <= n; k++) { const b = Math.max(0, b0 - k * .036), T = battleToys(b, now), q = T[i ? 'w' : 'm'], a = toyAim(i, b, T.turn); P.push(LONG[i].map(l => G.px(V3(...madd(q.H[0], a, l))))); }
    for (let k = 0; k < n; k++) { const [A, B] = P[k], [C, E] = P[k + 1]; if (![A, B, C, E].every(q => q.on && q.d > 16)) continue; const far = Math.hypot(B.x - E.x, B.y - E.y) / (G.f1 / B.d); if (far < 2.4) continue; const u = 1 - k / n; c.fillStyle = `rgba(110,255,150,${.40 * u * u * cl((far - 2.4) / 7, 0, 1)})`; c.beginPath(); c.moveTo(lerp(A.x, B.x, .35), lerp(A.y, B.y, .35)); c.lineTo(B.x, B.y); c.lineTo(E.x, E.y); c.lineTo(lerp(C.x, E.x, .35), lerp(C.y, E.y, .35)); c.closePath(); c.fill(); c.strokeStyle = `rgba(215,255,225,${.7 * u * cl((far - 2.4) / 7, 0, 1)})`; c.lineWidth = cl(1.5 * u * G.f1 / B.d, .6, 6); c.beginPath(); c.moveTo(B.x, B.y); c.lineTo(E.x, E.y); c.stroke(); } } c.restore(); c.globalAlpha = 1; }
// ---------- the picture ----------
export function shoot(c, view, B, T3) { const t0 = performance.now(), fn = SHOTS[view.name] || film.cam && SHOTS.free; if (!fn) return null; const Q = S.ball; if (!Q) return null; const now = Math.max(view.t0, S.t - DT + (typeof acc === 'number' ? acc : DT)), t = now - view.t0, d = view.dur || 1, ink = inkOf(), pl = place(); while (!pl.warm()) ; const W = crowd(), K = hero(), Ly = Q.lady, Tu = Q.star;
  // who is there, and how: at the beat they are at if they dance; and the frame the shots are given
  const D = Q.dance, b = D ? cl(DANCE.beatOf(D.map, now - D.t0), 0, D.D.beats) : 0, pair = D ? D.pose ? D.pose(D.D, b, now) : DANCE.danceAt(D.D, b) : null, theirs = D && Q.foes && typeof battleToys === 'function' ? battleToys(b, now) : null, fight = D && (D.id === 'same' || D.id === 'battle'), R = { t, now, b, all: [], mid: [BALL.at.dance[0], 0, -BALL.at.dance[1]], turn: 0 }, men = S.F.filter(f => f.team === 1 && (!f.npc || f.stalled != null) && !f.gone && !f.hidden && !(Q.toys && (Q.stands ? Q.toys.includes(f) : mine(Q.toys.indexOf(f))))), Y = Q.stands ? stands(T3, now) : toys(T3, now), seen = f => f && !f.gone && !f.hidden;
  // (both of them look up at what is over them)
  const lifted = view.name === 'e_lamps' ? ease((t - .45) / .5) : 0, over = lifted > 0 ? mix([TUI_AT[0], BALL.land.h + 150, -TUI_AT[1]], [BALL.toys[1].x, BALL.toy.y, -BALL.toys[1].d], lifted) : null;
  const put = (F, o, id) => { if (!seen(F)) return null; let e = null; if (pair && (F === K || F === Ly)) { const q = pair[F === K ? 'm' : 'w'], j = fight ? nrm(sub(q.H[0], DANCE.joints(q).E[0])) : null; e = dancer(T3, F, q, fight && !F.stow ? nrm(madd(j, q.f, .35)) : null); } else if (theirs && !F.dead && Q.foes.V.includes(F)) { const i = Q.foes.V.indexOf(F); e = dancer(T3, F, theirs[i ? 'w' : 'm'], toyAim(i, b, theirs.turn)); } else if (F === Tu && Q.watch) e = dancer(T3, F, starWatch(now)); else if (F === Tu && Q.court) e = dancer(T3, F, courtStar(Q.court, now)); else if (o) e = hold(T3, F, o, id); else { if (F === K || F === Ly) T3.gaze = lifted > 0 ? [0, -.85 * lifted] : F === Ly && Q.watch && Q.watch.up != null ? Object.assign([0, -.85], { w: ease(cl((now - Q.watch.up) / .62, 0, 1)) * (1 - ease(cl((now - (Q.watch.down ?? 1e9)) / .6, 0, 1))) }) : null; else if (Q.watch && Q.toys) { const i = Q.toys.indexOf(F), g = i < 0 ? null : toyTurns(i, now); T3.gaze = g && [g[0] * (i ? -1 : 1), g[1]]; } try { e = cast(T3, [F])[0] || null; } finally { T3.gaze = null; } } if (e) { R.all.push(e); const h = headOf(e); if (h) e.front = h.x; } return e; };
  const still = Ly && !D && !Ly.cutWalk && S.story.key === 'ball' && Math.abs(Ly.station - BALL.at.her[0]) < 5 && Math.abs(Ly.lane - BALL.at.her[1]) < 5 || Ly && S.story.key === 'duet' && !Q.ready && !Ly.cutWalk && Math.abs(Ly.station - BALL.at.her[0]) < 40, up = view.name === 'd_caught' ? cl((t - .5) / 1.3, 0, 1) : null;
  const bo = Q.boot, bt = bo ? now - bo.t0 : 0; R.k = put(K, Q.stands ? beside(K, now) : bo && view.name === 'e_boot' ? kicker(K, bt) : null, 'beside'); if (bo && /^e_(boot|step|in|wide)$/.test(view.name)) put(bo.F, thrown(bo.F, bt), 'boot' + bo.t0); R.l = put(Ly, still ? leaning(Ly, up != null && up < 1 ? up : null, over) : null, 'lean'); R.t = put(Tu); R.w = men.map(f => put(f)).filter(Boolean); R.toys = Y ? Y.es : []; if (!R.k) return null; R.l = R.l || R.k; R.t = R.t || R.l; if (pair) { R.mid = pair.mid.slice(); R.turn = pair.turn; R.kq = pair.m; R.lq = pair.w; R.kf = pair.m.f; R.lf = pair.w.f; } else { const m = [(R.k.pel.x + R.l.pel.x) / 2, 0, (R.k.pel.z + R.l.pel.z) / 2]; if (Math.hypot(R.k.pel.x - R.l.pel.x, R.k.pel.z - R.l.pel.z) < 160) R.mid = m; const fr = e => { const f = e.front || [1, 0, 0]; return nrm([f[0], 0, f[2]]); }; R.kf = fr(R.k); R.lf = fr(R.l); R.kq = { P: v3(R.k.pel), r: [-R.kf[2], 0, R.kf[0]], f: R.kf }; R.lq = { P: v3(R.l.pel), r: [-R.lf[2], 0, R.lf[0]], f: R.lf }; }
  const key = view.name + view.t0, at = u => { const R2 = Object.assign({}, R, { now: view.t0 + u }); if (D) { const p = DANCE.danceAt(D.D, cl(DANCE.beatOf(D.map, view.t0 + u - D.t0), 0, D.D.beats)); R2.mid = p.mid.slice(); R2.turn = p.turn; } return fn(u, d, R2); }, look = !film.hid || film.hid.key !== key;
  if (look) { film.hid = { key, ids: new Set(), turn: 0 }; if (at(0).round) { let best = 99; for (const w of SWING) { let n = 0; for (let i = 0; i <= 12; i++) if (blind(swing(at(i / 12 * d), w))) n++; if (n < best) { best = n; film.hid.turn = w; } if (!n) break; } } }
  const q = Object.assign({}, swing(fn(t, d, R), film.hid.turn), film.cam || {}); q.name = view.name; film.q = q; const who = q.who || '', them = R.all.filter(e => e === R.k && e.F === K ? who.includes('K') : e.F === Ly ? who.includes('L') : e.F === Tu ? who.includes('T') : who.includes('W') || e.F.dead);
  const w0 = B.w, h0 = B.vh, asp = w0 / h0, k = Math.min(1, MAXW / w0, MAXH / h0), pw = Math.round(w0 * k), ph = Math.round(h0 * k), cam = lens(q, asp, now), P = cam.position, focus = q.focus ? V3(...q.focus) : V3(...q.t);
  // the crowd: but for whoever would stand in the lens
  const tc = performance.now(), sc = Q.people === 'gone' ? { rows: [], list: [] } : crowdScene(now), spots = sc.list.length ? W.spots(sc) : [], fw = V3().subVectors(V3(...q.t), P).normalize(); if (sc.rows.length) W.bones(sc.rows);
  if (look && sc.list.length) for (let i = 0; i <= 8; i++) { const u = i / 8 * d, q2 = swing(at(u), film.hid.turn), s2 = crowdScene(view.t0 + u), spot = W.spots(s2); s2.list.forEach((e, k) => { if (inWay(q2, spot[k], e)) film.hid.ids.add(e.who.id); }); }
  const list = sc.list.filter((e, i) => { const s = spots[i], x = s[0] - P.x, z = s[2] - P.z, y = s[1] + 80 - P.y; return !film.hid.ids.has(e.who.id) && x * fw.x + y * fw.y + z * fw.z > -40; });
  // the light: the room's, by its state, and the dark under everybody's feet
  const gt = gateAt(now), L = pl.light(focus, (q.lamps || []).concat(gt.spill > .02 ? [[450, 372, -500, 640, [17, 10.6, 4.4].map(v => v * gt.spill), 1], [450, 402, -872, 520, [13, 8.6, 3.8].map(v => v * gt.lit), 1], [450, 352, -640, 260, [5, 3.4, 1.6].map(v => v * gt.lit), 1]] : []).concat(Y && Y.w != null ? Y.es.map(e => [e.chest.x, e.chest.y + 6, e.chest.z + 26, 460, [3.6, 2.3, 6.2].map(v => v * cl(Y.w * 2, 0, 1)), 1]) : []), now); if (q.dim) { for (const l of L) l[4] = l[4].map(v => v * q.dim); pl.amb = pl.amb.map(v => v * lerp(1, q.dim, .6)); pl.sky = pl.sky.map(v => v * lerp(1, q.dim, .6)); } pl.lamps(L); { const s = pl.L[0], roots = them.filter(e => Math.hypot(e.pel.x - focus.x, e.pel.z - focus.z) < 220); if (s && roots.length) pl.shadow(roots.map(e => e.f.scene), s, V3(focus.x, focus.y > 150 ? BALL.land.h : 0, focus.z), 190); else pl.noShadow(); }
  pl.now(now, spots.filter((s, i) => !film.hid.ids.has(sc.list[i].who.id)).concat(R.toys.filter(e => e.pel.y < 130).map(e => [e.pel.x, 0, e.pel.z, 44]), R.all.map(e => [e.pel.x, e.F.gr ? Math.max(0, 470 - e.F.gr(e.F.station)) : 0, e.pel.z, 26])));
  if (film.auto) { const dt = t0 - film.was; film.was = t0; if (dt > 4 && dt < 250) { film.slow += ((dt > 25 ? 1 : -.4) - film.slow) * .06; if (film.slow > .7 && film.fine > .5) { film.fine -= .12; film.slow = 0; } } }
  const s = Math.min(q.soft || .84, .84) * film.fine, fogC = pl.fogC, fogK = .00024, f1 = h0 / (2 * Math.tan(cam.fov * Math.PI / 360)), dist = Math.max(20, focus.distanceTo(P)), zR = q.zR || cl(dist * 1.6, 300, 1500), fz = focus.clone().applyMatrix4(cam.matrixWorldInverse).z, unit = cl(f1 * k / dist, 1.0, 4.2), warmth = (l, m) => l.col.map(v => lerp(1, v, m)), red0 = cl(Q.lookK + (Q.lookG || 0), 0, 1), redAt = (x, y, z) => Q.court ? red0 * courtRed(x, Math.min(y, 240), -z, now) : red0, red = redAt(focus.x, focus.y, focus.z), hue = red0 > 0 ? (Q.lookG || 0) / (Q.lookK + (Q.lookG || 0)) : 0, RG = (a, b) => mix(a, b, hue);
  pl.draw(cam, { amb: pl.amb, sky: pl.sky, fogC, fogK, grade: [1.12, 1.10, 1.08], edge: .5, dim: q.dim ? lerp(1, q.dim, .8) : 1 }, Math.max(8, Math.round(pw * s)), Math.max(8, Math.round(ph * s)), now);
  c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; ink.put(c, 0, B.y0, w0, h0); c.beginPath(); c.rect(0, B.y0, w0, h0); c.clip();
  const zn = Math.min(3, q.near || 3), px = p => { const v = p.clone().applyMatrix4(cam.matrixWorldInverse), z = -v.z; if (z < zn) return { x: 0, y: 0, d: 1, on: false }; return { x: w0 / 2 + v.x * f1 / z, y: B.y0 + h0 / 2 - v.y * f1 / z, d: z, on: true }; }, G = { c, px, f1, B, cam, now, R, q, t, focus, fz };
  const lit = (M2, z, tone, wash) => { const m = M2.uniforms; m.zAt.value = fz; m.zR.value = zR; m.zMe.value = z; m.tone.value = tone; m.wash.value.set(...wash); m.haze.value.set(...fogC, fogK); }, tone = l => cl(l.k * .98, .5, 1.04), wash = (l, k = red) => mix(warmth(l, .2), RG([1.20, .46, .48], [.66, 1.02, .74]), k * lerp(.92, .80, hue));
  for (const e of them) { const l = pl.at(e.chest, cam), z = e.chest.clone().applyMatrix4(cam.matrixWorldInverse).z; for (const m of e.f.mats) lit(m, z, tone(l), wash(l, redAt(e.chest.x, e.chest.y, e.chest.z))); }
  const scenes = them.map(e => e.f.scene);
  // (the two big chandeliers: part of the room, whoever the shot is of, but inked as its people are)
  if (Y && q.toys !== false) { for (const e of Y.es) { const l = pl.at(e.chest, cam), z = e.chest.clone().applyMatrix4(cam.matrixWorldInverse).z; for (const m of e.f.mats) lit(m, z, tone(l), wash(l)); scenes.push(e.f.scene); } const l = pl.at(V3(focus.x, BALL.toy.y, focus.z), cam); lit(Y.mat, 0, tone(l), wash(l)); scenes.push(Y.scene); }
  // (what one of the two lords throws down, and the other picks up)
  { const g = Q.court && Q.court.glove ? glove(Q.court.glove(now)) : null; if (g) { const l = pl.at(g.at, cam), z = g.at.clone().applyMatrix4(cam.matrixWorldInverse).z; lit(g.mat, z, tone(l), wash(l)); scenes.push(g.scene); } }
  if (list.length) { const U = W.u, p = V3(), M = new Map(); U.page.value.set(0, 0, 0, 0); U.zAt.value = fz; U.zR.value = zR; U.haze.value.set(...fogC, fogK); LIT.n = W.put(list, e => { const key = Math.round(e.x / 90) + ',' + Math.round(e.z / 90) + ',' + Math.round(e.y / 90); let v = M.get(key); if (!v) { const l = pl.at(p.set(e.x, e.y + 100, e.z), cam); M.set(key, v = [...wash(l, redAt(e.x, e.y + 4, e.z)), tone(l)]); } return v; }, P); scenes.push(W.scene); }
  film.crowd += (performance.now() - tc - film.crowd) * .1;
  const li = pl.at(focus, cam), Dv = [li.dir.x, li.dir.y], n = Math.hypot(...Dv) || 1, lv = [Dv[0] / n * .74, Dv[1] / n * .60, .50], ln = Math.hypot(...lv);
  ink.u.gapK.value = 150 / zR; ink.u.farK.value = 0; ink.u.sleeve.value = 0; ink.u.veil.value = list.length && W.sheer ? 1 : 0; ink.size(pw, ph);
  try { ink.film(scenes, cam, unit, { key: mix(li.col.map((v, i) => lerp([1, .86, .62][i], v, .5)), RG([1, .46, .38], [.62, 1, .70]), red), dir: [Dv[0] / n, Dv[1] / n], L: lv.map(v => v / ln), k: Math.min(.92, .5 + li.k * .4) }, r => pl.depth(r, cam)); } finally { ink.u.gapK.value = 1; ink.u.farK.value = 1; ink.u.veil.value = 0; for (const e of them.concat(R.toys)) for (const m of e.f.mats) lit0(m); if (Y) lit0(Y.mat); }
  ink.put(c, 0, B.y0, w0, h0); FX.eyesOf(G, them.filter(e => !e.f.toy)); { const L2 = Y && q.toys !== false ? Y.lamps.slice() : []; for (const e of them) if (e.f.toy) L2.push(...lights(e)); if (Y) dusty(G, Y.w); if (L2.length) shine(G, L2, red > .5 ? .7 : 1); } if (Q.foes) sweeps(G, now); if (Q.fx) strokes(G, Q.fx, now); c.restore(); void rgb; void dot; void GUESTS;
  film.shot = view.name; film.n++; film.ms += (performance.now() - t0 - film.ms) * .1; film.at = G; film.b = b; film.who = LIT.n || 0; return { glow: red > .5 ? .6 : .42, col: red > .5 ? hue > .5 ? '#7dffa0' : '#ff5a50' : '#ffe0b0', finish: {} }; }
