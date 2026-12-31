// The Peacemaker's entrance as it is filmed (sk_peace.js has what happens in it, and when): the lock, the band, the great door, the name nobody says, Tuiolet out of the way of her, the light
// going down the stair before her feet, the room going down with it, Steeliea, Ilyas last of all, and what she says to them. Nothing in it is a warning: the lens is low before her and
// never close on her but once.
import { lerp, ease, cl } from './shape.js';
/* global S, BALL, STAFF, sorrelAt */
const X = 450, L = 180, her = R => sorrelAt(S.ball.court.W, R.now), rel = (o, x, y, z) => [o.x + x, o.y + y, o.z + z];
export const SHOTS = {
  c_lock(t, d) { const u = ease(t / d); return { p: [X + lerp(40, 28, u), 310, lerp(-420, -440, u)], t: [X, 278, -526], fov: 46, who: '', clear: true, shake: .05 }; },
  // the drums and the rest of them up on the lift, and the old man before them who has heard it
  c_band(t, d) { const u = ease(t / d); return { p: [lerp(770, 782, u), lerp(136, 140, u), lerp(-136, -146, u)], t: [lerp(946, 934, u), lerp(112, 116, u), -330], fov: 62, who: '', broad: 40 }; },
  // from the head of the stair: Tuiolet with her back to us, small against it
  c_door(t, d) { const u = ease(t / d); return { p: [X + lerp(34, 18, u), lerp(176, 196, u), lerp(-186, -226, u)], t: [X, lerp(276, 280, u), -528], fov: lerp(52, 50, u), who: 'T', shake: .06 }; },
  c_says(t, d) { const u = ease(t / d), [x, z] = STAFF[0].at, h = BALL.pit.h; return { p: [x + lerp(16, 8, u), h + lerp(100, 108, u), -z + lerp(138, 120, u)], t: [x - 14, h + 116, -z], fov: 50, who: '', clear: true }; },
  // over the landing, across her way: she comes between us and the star of the evening, who goes down
  c_star(t, d) { const u = ease(t / d); return { p: [lerp(548, 540, u), lerp(262, 250, u), lerp(-352, -360, u)], t: [lerp(416, 402, u), lerp(276, 254, u), lerp(-478, -464, u)], fov: 58, who: 'T', shake: .06 }; },
  // from below, on the stair: her feet, the treads going gold before them, and the guards on their knees behind her
  c_stair(t, d, R) { const u = ease(t / d), g = her(R); return { p: [lerp(532, 520, u), lerp(74, 58, u), lerp(-172, -150, u)], t: [X, lerp(L + 78, g.y + 74, .5), lerp(-420, g.z, .5)], fov: lerp(60, 54, u), who: '', shake: .06 }; },
  // over her shoulder: all of them, and the gold going out over the floor
  c_wave(t, d, R) { const u = t / d; return { p: [lerp(520, 500, u), lerp(388, 366, u), lerp(-452, -424, u)], t: [lerp(452, 456, u), lerp(38, 24, u), lerp(60, 96, u)], fov: 74, who: 'KLT', shake: .05 }; },
  c_lady(t, d, R) { const h = R.l.head, u = ease(t / d); return { p: [h.x - lerp(64, 46, u), lerp(136, 188, u), h.z - lerp(60, 44, u)], t: [h.x, lerp(131, 126, u), h.z], fov: 44, who: 'L', shake: .05 }; },
  // his face, and what he has not seen yet behind him
  c_late(t, d, R) { const h = R.k.head, u = ease(t / d); return { p: [lerp(150, 146, u), lerp(128, 116, u), lerp(-22, -10, u)], t: [lerp(238, 246, u), lerp(130, 104, u), -112], fov: 52, who: 'K', shake: .05 }; },
  c_room(t, d) { const u = ease(t / d); return { p: [lerp(X + 26, X + 12, u), lerp(196, 176, u), lerp(640, 560, u)], t: [X, lerp(84, 92, u), -170], fov: 60, who: 'KLT', shake: .04 }; },
  c_up(t, d, R) { const g = her(R), u = ease(t / d); return { p: rel(g, lerp(46, 38, u), lerp(112, 118, u), lerp(196, 168, u)), t: rel(g, 0, lerp(104, 112, u), 0), fov: 44, who: '', shake: .06 }; },
  // among them, on the side he is on: all of them laughing, and he is not
  c_laugh(t, d) { const u = ease(t / d); return { p: [lerp(384, 372, u), lerp(196, 188, u), lerp(-268, -258, u)], t: [lerp(246, 238, u), lerp(100, 104, u), -56], fov: lerp(50, 46, u), who: 'K', all: true, shake: .06 }; }
}; void cl;
