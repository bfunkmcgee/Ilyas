// A walk to be filmed. The game walks a man for a picture from the side: turned a little to the viewer whichever way he goes, his feet a hand's breadth
// off the floor, both at his own depth. Filmed from in front that is a shuffle, its toes in the floor. Here the same steps (F.steps: which foot, when,
// where to) are walked in the round: he faces the way he goes; a foot that is down stays where it came down, heel first, then flat, then up off its ball;
// one that swings clears the floor; and his hips ride as high as his legs let them. Only what is drawn is moved: the game's own joints are not touched.
import { cl, lerp, ease } from './shape.js';
/* global S */
const PEL = 0, FEET = [8, 10], KEEP = new WeakMap(), HEEL = -3.8, BALL = 10.4, TOE = 11.4, wrap = d => Math.atan2(Math.sin(d), Math.cos(d));
const keys = (T, u) => { let i = 0; while (i < T.length - 2 && u > T[i + 1][0]) i++; const [a, p] = T[i], [b, q] = T[i + 1]; return lerp(p, q, ease((u - a) / (b - a))); };
// where the ankle is when a shoe k big is tipped by f (toe down) about its heel or its ball, forward and up of where it is when it is flat
const tip = (f, k) => { const p = f < 0 ? HEEL : BALL, c = Math.cos(f), s = Math.sin(f); return [k * (p - (p * c - 3 * s)), k * (p * s + 3 * c)]; };
// how far under the ankle the lowest of it is
const under = (f, k) => k * Math.max(TOE * Math.sin(f) + 2.4 * Math.cos(f), BALL * Math.sin(f) + 3 * Math.cos(f), HEEL * Math.sin(f) + 3 * Math.cos(f));
// F: who; t: now; rootZ: where he is in the room (toward the viewer) if his hips are at x, that far on from now; dx, dz: how far what is drawn is behind the game;
// out: { w, a, J, feet }, how much of it there is, the way he faces, his joints with his hips where they ride, and each foot (x, z from him, y, pit, a), or null
// (seen: he was in the picture before this one, so he turns into his first step from where he stood)
export function stride(F, t, rootZ, dx, dz, seen) { const G = F.gait, on = !!(F.cutWalk && G && G.on && !F.mount && !F.dead), X = F.p[PEL].x, Z = rootZ(X, 0), b = F.body, k = 1.02 * b.h * (.93 + .07 * b.bulk), L = b.th + b.sh, LAT = 4.3 * k; let m = KEEP.get(F);
  if (!m || t < m.t || t - m.t > .12) { if (!on) return null; const V = F.walkV || { x: F.facing * 60, z: 0 }; m = { t, X, Z, w: seen ? 0 : 1, a: Math.atan2((rootZ(X + V.x * .05, .05) - Z) / .05, V.x), y: null, f: FEET.map((j, i) => { const s = i ? -1 : 1; return { s, t0: -1, on: false, x: F.p[j].x, z: Z, a: 0, land: -9, fresh: 1 }; }) }; const h = seen ? F.facing > 0 ? .54 : Math.PI - .54 : m.a, c = Math.cos(h), n = Math.sin(h), wide = LAT * (seen ? 1.6 : 1); for (const f of m.f) { const o = seen ? f.x - X : 0; f.a = h; f.x += o * (c - 1) - n * f.s * wide; f.z += o * n + c * f.s * wide; } KEEP.set(F, m); }
  const dt = t - m.t, V = on ? F.walkV : null; m.t = t;
  // stopped, he squares up a foot at a time, turned to where the game stands him; only with both of them down is he the game's again
  if (on || F.steps.some(s => s.active) || m.f.some(f => f.on)) m.busy = t; const rest = F.facing > 0 ? .54 : Math.PI - .54, off = !F.mount && !F.dead && !F.action, go = on || off && t - m.busy < .16; if (dt > 0) m.w += ((go ? 1 : 0) - m.w) * (1 - Math.exp(-dt / (go ? .07 : .12))); if (!go && m.w < .015) { KEEP.delete(F); return null; }
  if (go && V && dt > 0) { const vz = (rootZ(X + V.x * .04, .04) - Z) / .04, v = Math.hypot(V.x, vz); if (v > 20) m.a += wrap(Math.atan2(vz, V.x) - m.a) * (1 - Math.exp(-dt / .09)); } if (!on && dt > 0) m.a += wrap(rest - m.a) * (1 - Math.exp(-dt / .16));
  const ca = Math.cos(m.a), sa = Math.sin(m.a); let top = 1e9;
  const feet = m.f.map((f, i) => { const s = F.steps[i];
    // it leaves the floor as it is, for where the game puts it, on his own line and as far on in the depth as he will have come by then
    if (s.active && s.t0 !== f.t0 && !on && go) { const q = f.now || { x: f.x, z: f.z, y: 3 * k, pit: 0 }, c = Math.cos(rest), n = Math.sin(rest), o = s.to.x - X, lat = f.s * LAT * 1.6, x1 = X + o * c - lat * n, z1 = Z + o * n + lat * c; f.t0 = s.t0; f.dur = Math.max(.16, s.dur); f.on = true; f.low = 1; f.p0 = { x: q.x, z: q.z, y: q.y, pit: q.pit, a: q.a ?? f.a }; f.p1 = { x: x1, z: z1, a: rest }; }
    if (s.active && s.walk && s.t0 !== f.t0 && V) { f.low = 0; const r = Math.abs(V.x) > 20 ? cl((s.to.x - X) / V.x, .05, 1.2) : s.dur * 1.5, q = f.now || { x: f.x, z: f.z, y: 3 * k, pit: 0 }; f.t0 = s.t0; f.dur = s.dur; f.on = true; f.p0 = { x: q.x, z: q.z, y: q.y, pit: q.pit, a: q.a ?? f.a }; const tz = rootZ(X + V.x * r, r); f.p1 = { x: s.to.x - sa * f.s * LAT, z: tz + ca * f.s * LAT, a: m.a }; }
    let x, z, y, pit, a; if (f.on) { const u = cl((t - f.t0) / f.dur, 0, 1), e = u * u * (3 - 2 * u), flat = f.low ? 1 : 0, end = tip(flat ? 0 : -.30, k), x1 = f.p1.x + Math.cos(f.p1.a) * end[0], z1 = f.p1.z + Math.sin(f.p1.a) * end[0]; x = lerp(f.p0.x, x1, e); z = lerp(f.p0.z, z1, e); a = f.p0.a + wrap(f.p1.a - f.p0.a) * e; pit = keys(flat ? [[0, f.p0.pit], [.3, .22], [.8, 0], [1, 0]] : [[0, f.p0.pit], [.22, Math.max(.62, f.p0.pit)], [.62, .06], [.88, -.30], [1, -.30]], u); y = Math.max(lerp(f.p0.y, end[1], e) + (flat ? 2.2 : 4.6) * k * Math.sin(Math.PI * Math.min(1, u * 1.12)), under(pit, k) + 1.7 * k * Math.sin(Math.PI * u)); if (u >= 1) { f.on = false; f.x = f.p1.x; f.z = f.p1.z; f.a = f.p1.a; f.land = f.t0 + f.dur; } }
    if (!f.on) { a = f.a; const d = (X - f.x) * Math.cos(a) + (Z - f.z) * Math.sin(a), strike = f.low ? 0 : -.30 * (1 - ease((t - f.land) / .11)), lift = on ? .66 * ease((d / L - .05) / .42) : (f.now ? f.now.pit * Math.exp(-dt / .08) : 0); pit = strike < -.004 ? strike : Math.max(0, lift); const q = tip(pit, k); x = f.x + Math.cos(a) * q[0]; z = f.z + Math.sin(a) * q[0]; y = q[1]; top = Math.min(top, y + 1.2 + Math.sqrt(Math.max(400, (L * .992) ** 2 - (X - x) ** 2 - (Z + ca * f.s * LAT - z) ** 2))); }
    f.now = { x, z, y, pit, a }; return { x: x - dx, z: z - Z - dz, y, pit, a }; });
  // his hips: what is under them holds them up, and they come over it softly
  const gr = F.gr ? F.gr(X) : 470, was = gr - F.p[PEL].y, stand = Math.min(L * 1.0 + 2.6, F.leg * 1.03 + 2), want = Math.min(top, stand); m.y = m.y == null ? want : m.y + (want - m.y) * (1 - Math.exp(-dt / .045)); const up = (m.y - was) * m.w;
  return { w: m.w, a: m.a, feet, J: F.p.map(q => ({ x: q.x, y: q.y - up })) }; }
