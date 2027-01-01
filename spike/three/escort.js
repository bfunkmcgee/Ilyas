// What the Peacemaker does in the room, as it is filmed (sk_escort.js has what happens, and when): the two lords, the arm, the little way they go, and what
// they say to each other. Nothing in it is a warning.
import { lerp, ease, cl } from './shape.js';
/* global S, BALL, ESC, GB, escOut, escChest */
const C = () => S.ball.court, her = R => C().her(R.now), him = R => C().man(R.now), cam = (p, t, fov, o) => Object.assign({ p, t, fov, who: '', shake: .05 }, o);
const hands = R => { const m = him(R), a = escOut(m, m.q.H[1]); return a; };
// (where on her the one white flower is: before her chest, to her right, up)
const BLOOM = [12, -5.5, -6.4];
// (her face over his shoulder; k: nearer each time. His over hers)
const onHer = (t, d, R, k) => { const m = him(R), h = escOut(m, m.q.head), u = ease(t / d), q = [0, 5, 2][k]; return cam([h[0] - lerp(20, 15, u) + q, h[1] - lerp(7, 6, u), h[2] + lerp(36, 33, u)], (H => [H[0] + 1, H[1] - lerp(9.5, 8.5, u), H[2]])(escOut(her(R), her(R).q.head)), [43, 38, 41][k], { who: 'K', clear: true }); };
const onHim = (t, d, R, a, b, z) => { const u = ease(t / d), m = him(R), h = escOut(m, m.q.head); return cam([h[0] + lerp(a, b, u), h[1] + lerp(-1, 0, u), h[2] + lerp(z, z - 3, u)], [h[0] + 1, h[1] - lerp(3, 2, u), h[2] - 1], 42, { who: 'K', clear: true }); };
export const SHOTS = {
  // nose to nose, and she between them at the foot of the stair; then what lies on the floor when they have gone from it
  l_row(t, d) { const u = ease(t / d); return cam([lerp(528, 522, u), lerp(124, 127, u), lerp(128, 112, u)], [lerp(474, 476, u), lerp(118, 121, u), -62], 48, { clear: true }); },
  l_glove(t, d) { const u = ease(t / d), G = ESC.glove; return cam([G[0] - lerp(7, 3, u), lerp(11, 15, u), G[2] + lerp(72, 62, u)], [G[0] + lerp(0, 3, u), lerp(13, 17, u), G[2] - 14], 46, { clear: true, close: 20 }); },
  // beside the one, and beside the other: the same picture twice, turned about; and then she comes on past us, and what she has done is behind her
  l_one(t, d) { const u = ease(t / d), x = (ESC.lordAt[0][0] + ESC.beside[0][0]) / 2; return cam([x - lerp(6, 2, u), lerp(130, 132, u), lerp(50, 38, u)], [x, lerp(128, 131, u), -66], 42, { clear: true }); },
  l_other(t, d) { const u = ease(t / d), x = (ESC.lordAt[1][0] + ESC.beside[1][0]) / 2; return cam([x + lerp(6, 2, u), lerp(130, 132, u), lerp(78, 66, u)], [x, lerp(128, 131, u), -38], 42, { clear: true }); },
  l_past(t, d) { const u = ease(t / d); return cam([lerp(458, 470, u), lerp(122, 112, u), lerp(158, 134, u)], [lerp(456, 479, u), lerp(108, 92, u), -44], 50, { clear: true }); },
  // he has started for the door, and somebody comes after him
  a_go(t, d, R) { const u = ease(t / d), m = him(R); return cam([ESC.from - lerp(122, 112, u), lerp(118, 122, u), -ESC.him + lerp(34, 26, u)], [lerp(ESC.from + 30, m.x, .5), 124, -ESC.him - 2], 50, { who: 'K' }); },
  a_hand(t, d, R) { const u = ease(t / d), m = him(R); return cam([ESC.from - lerp(98, 88, u), lerp(130, 133, u), -ESC.him + lerp(10, 16, u)], [m.x + 20, lerp(134, 136, u), -ESC.him - lerp(6, 7, u)], 48, { who: 'K' }); },
  a_you(t, d) { const u = ease(t / d), mid = -(ESC.him + ESC.her) / 2; return cam([ESC.from - lerp(150, 134, u), lerp(112, 116, u), mid - lerp(16, 10, u)], [ESC.from + 14, lerp(114, 112, u), mid - lerp(3, 0, u)], 52, { who: 'K' }); },
  // his hand, and the hilt it is going to; and hers, with the ring on it
  a_ring(t, d, R) { const u = ease(t / d), h = hands(R); return cam([h[0] - lerp(52, 44, u), h[1] + lerp(28, 30, u), h[2] + lerp(-4, 8, u)], [h[0] + 2, h[1] + 3, h[2] + lerp(-3, 3, u)], 38, { who: 'K', clear: true }); },
  a_nod(t, d) { const u = ease(t / d), mid = -(ESC.him + ESC.her) / 2; return cam([ESC.from - lerp(134, 140, u), lerp(112, 115, u), mid - lerp(14, 20, u)], [ESC.from + 24, lerp(112, 113, u), mid - 14], 54, { who: 'K' }); },
  // the little way they go: before them, from their knees up, and nearer till it is only the two of them
  s_walk(t, d, R) { const g = her(R), u = ease(t / d), v = ease(cl(t / (d * .55), 0, 1)), mid = -(ESC.him + ESC.her) / 2; return cam([g.x - lerp(158, 104, v), lerp(118, 130, v), mid + lerp(26, 2, u)], [g.x + 8, lerp(112, 127, v), mid - 1], 50, { who: 'K', shake: .05 }); },
  // what they say. (from over his shoulder, her; from over hers, him, and a long way behind him the door)
  t_arm(t, d, R) { const u = ease(t / d), h = hands(R); return cam([h[0] - lerp(34, 28, u), h[1] + lerp(36, 33, u), h[2] - lerp(44, 40, u)], [h[0] - lerp(3, 1, u), h[1] + 6, h[2] + 3], 40, { who: 'K', clear: true }); },
  t_him(t, d, R) { return onHim(t, d, R, 42, 38, 46); },
  t_her(t, d, R) { return onHer(t, d, R, 0); },
  t_cold(t, d, R) { return onHim(t, d, R, 50, 40, 30); },
  t_never(t, d, R) { return onHer(t, d, R, 1); },
  // nearer to him; the white flower over her heart, from where his eyes are (he is not drawn in it: his own mask would be in the way); and her
  t_fair(t, d, R) { return onHim(t, d, R, 40, 34, 36); },
  t_flower(t, d, R) { const u = ease(t / d), g = her(R), p = escOut(g, escChest(g.q, BLOOM)); return cam([p[0] - lerp(21, 18, u), p[1] + lerp(8, 6, u), p[2] - lerp(9, 11, u)], [p[0], p[1] + lerp(.9, .2, u), p[2]], lerp(36, 29, u), { clear: true }); },
  t_mother(t, d, R) { return onHer(t, d, R, 1); },
  t_mask(t, d, R) { const [x, z] = ESC.talk.off, u = ease(t / d), h = escOut(him(R), him(R).q.head); return cam([x - lerp(14, 18, u), lerp(137, 135, u), -z - lerp(68, 62, u)], [h[0] + lerp(9, 7, u), lerp(124.5, 126, u), h[2] - 3], lerp(38, 36, u), { who: 'K', clear: true }); },
  t_there(t, d, R) { return onHer(t, d, R, 2); },
  // past him: she goes, and they come to her; and he has somewhere to be
  t_go(t, d) { const u = ease(t / d), [x, z] = ESC.talk.him; return cam([x - lerp(84, 92, u), lerp(140, 136, u), -z + lerp(52, 44, u)], [x + lerp(64, 44, u), lerp(114, 118, u), -z + lerp(4, 2, u)], 52, { who: 'K' }); }
}; void cl;
