// What the Peacemaker does in the room, as it is filmed (sk_escort.js has what happens, and when): the two lords, the arm, the long walk and the door. Nothing in it is a warning. The walk is one
// shot, before the two of them all the way, and goes at the pace the player walks.
import { lerp, ease, cl } from './shape.js';
/* global S, BALL, ESC, GB, escOut, escAlong */
const C = () => S.ball.court, her = R => C().her(R.now), him = R => C().man(R.now), cam = (p, t, fov, o) => Object.assign({ p, t, fov, who: '', shake: .05 }, o);
const hands = R => { const m = him(R), a = escOut(m, m.q.H[1]); return a; };
export const SHOTS = {
  // between the two of them, she comes down the room
  l_two(t, d, R) { const u = ease(t / d), g = her(R); return cam([450 + lerp(16, 4, u), lerp(106, 112, u), lerp(176, 156, u)], [450, lerp(108, 110, u), lerp(-70, g.z, .5)], 50); },
  l_still(t, d) { const u = ease(t / d); return cam([450 + lerp(-20, -12, u), lerp(126, 129, u), lerp(70, 58, u)], [450, 124, -ESC.stop], 42, { clear: true }); },
  l_boys(t, d) { const u = ease(t / d); return cam([450 + lerp(10, 2, u), lerp(84, 88, u), lerp(150, 138, u)], [450, lerp(122, 120, u), -ESC.d], 52); },
  l_hands(t, d) { const u = ease(t / d), c = ESC.clasp; return cam([450 + lerp(-26, -10, u), lerp(122, 118, u), c[2] + lerp(98, 82, u)], [450, lerp(98, 95, u), c[2]], 50, { clear: true }); },
  l_better(t, d) { const u = ease(t / d); return cam([450 + lerp(18, 8, u), lerp(122, 124, u), lerp(128, 112, u)], [450, lerp(112, 115, u), -ESC.d], 46); },
  // he has started for the door, and somebody comes after him
  a_go(t, d, R) { const u = ease(t / d), m = him(R); return cam([ESC.from - lerp(122, 112, u), lerp(118, 122, u), -ESC.him + lerp(34, 26, u)], [lerp(ESC.from + 30, m.x, .5), 124, -ESC.him - 2], 50, { who: 'K' }); },
  a_hand(t, d, R) { const u = ease(t / d), m = him(R); return cam([ESC.from - lerp(98, 88, u), lerp(130, 133, u), -ESC.him + lerp(10, 16, u)], [m.x + 20, lerp(134, 136, u), -ESC.him - lerp(6, 7, u)], 48, { who: 'K' }); },
  a_you(t, d) { const u = ease(t / d), mid = -(ESC.him + ESC.her) / 2; return cam([ESC.from - lerp(150, 134, u), lerp(112, 116, u), mid - lerp(16, 10, u)], [ESC.from + 14, lerp(114, 112, u), mid - lerp(3, 0, u)], 52, { who: 'K' }); },
  a_ring(t, d, R) { const u = ease(t / d), h = hands(R); return cam([h[0] - lerp(48, 40, u), h[1] + lerp(34, 30, u), h[2] + lerp(2, 8, u)], [h[0] + 2, h[1] + 3, h[2] + 3], 36, { who: 'K', clear: true }); },
  a_kneel(t, d) { const u = ease(t / d), mid = -(ESC.him + ESC.her) / 2; return cam([ESC.from - lerp(134, 140, u), lerp(80, 86, u), mid - lerp(14, 20, u)], [ESC.from + 24, lerp(94, 88, u), mid - 14], 56, { who: 'K' }); },
  // the walk. (al: how far they have come)
  s_walk(t, d, R) { const g = her(R), al = escAlong(C()), u = ease(al), in0 = 1 - ease(Math.min(1, t / 3.2)), mid = -(ESC.him + ESC.her) / 2; return cam([g.x - lerp(196, 172, u) - 10 * in0, lerp(118, 112, u) + 22 * in0, lerp(mid + 40, mid - 8, ease(al * 1.1))], [g.x + 10, lerp(100, 106, u), mid], 54, { who: 'K', shake: .05 }); },
  m_both(t, d) { const [x, z] = ESC.door.him, u = ease(t / d); return cam([x + 22 + lerp(8, 2, u), lerp(132, 136, u), -z + lerp(118, 106, u)], [x + 21, lerp(122, 126, u), -z], 46, { who: 'K' }); },
  m_her(t, d, R) { const m = him(R), h = escOut(m, m.q.head), u = ease(t / d); return cam([h[0] - lerp(20, 16, u), h[1] - lerp(7, 6, u), h[2] + lerp(36, 33, u)], [ESC.door.her[0] - 2, lerp(135, 136, u), -ESC.door.her[1]], 42, { who: 'K', clear: true }); },
  // past her: he goes, and the door shuts
  m_go(t, d) { const u = ease(t / d); return cam([lerp(-1176, -1184, u), lerp(126, 129, u), lerp(-46, -54, u)], [lerp(-1118, -1126, u), lerp(108, 112, u), -180], 54, { who: 'K' }); },
  m_back(t, d) { const u = ease(t / d), [x, z] = ESC.door.her; return cam([x + lerp(138, 128, u), lerp(120, 122, u), -z + lerp(80, 76, u)], [x + 6, lerp(114, 117, u), -z + 6], 48); },
  m_close(t, d) { const u = ease(t / d), [x, z] = ESC.door.her; return cam([x + lerp(196, 268, u), lerp(168, 252, u), -z + lerp(92, 150, u)], [x + lerp(8, 22, u), lerp(104, 92, u), -z + lerp(10, 22, u)], 52, { shake: .04 }); }
}; void cl;
