// The last of the elite guard, kicked through the service door into the empty ballroom (his, 1 January 2027; the kick itself is BOOT, sk_ballfight.js, in the hallway). The
// door goes first; he comes after it folded over the foot that sent him, goes over onto his back, and slides to a stop with his head to us; and in the doorway Ilyas still has
// his leg out. Only what is drawn: both bodies are put where this says (hold.js) from the moment in S.ball.boot.t0, and the game has the man lying dead by the door all along.
// t: seconds since the door went
import { cl, lerp, ease, nrm, add, madd, mix } from './shape.js';
/* global BALL, hero */
const D = BALL.doors.service, AT = [D.x, 0, -D.d], U = nrm([-.045, 0, 1]), R = [-U[2], 0, U[0]];
// between keys [t, ...numbers], through each of them without a corner
function keys(K, t) { const n = K.length; if (t <= K[0][0]) return K[0].slice(1); if (t >= K[n - 1][0]) return K[n - 1].slice(1); let i = 0; while (t > K[i + 1][0]) i++; const a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], e = K[Math.min(n - 1, i + 2)], h = c[0] - b[0], u = (t - b[0]) / h, m = (p, q, r, j) => p === q || q === r ? 0 : (r[j] - p[j]) / (r[0] - p[0]) * h;
  return b.slice(1).map((v, j) => { j++; const m0 = i ? m(a, b, c, j) : c[j] - b[j], m1 = i + 2 < n ? m(b, c, e, j) : 0, d = c[j] - b[j], u2 = u * u, u3 = u2 * u; return b[j] * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + c[j] * (3 * u2 - 2 * u3) + m1 * (u3 - u2) + 0 * d; }); }
// ---------- the man ----------
// how far out of the door his hips are and how high; how far over his back is (0 upright, a quarter turn flat on it, more: his legs over him); each leg from his hips: which way
// (0 straight down along him, a quarter turn at right angles to his front) and how much of its length; each arm the same from his shoulders; his head: back (less than 0) or on his chest; his roll
const Q = Math.PI / 2, FLY = [
  //  t     out   high  over   legR        legL        armR        armL        head   roll
  [-.02,  -62,   92, -.52,  1.10, .96,  1.34, .90,  1.52, .96,  1.30, .92,   .55,   0],
  [.07,    12,   99, -.34,  1.22, .98,  1.45, .94,  1.66, .97,  1.44, .96,   .60,  .04],
  [.20,    84,   88,  .22,  1.20, .97,  1.52, .90,  1.90, .96,  1.62, .95,   .45,  .10],
  [.34,   142,   46,  .84,  1.30, .93,  1.72, .84,  2.20, .92,  1.90, .90,   .20,  .12],
  [.43,   172,   17, 1.20,  1.62, .90,  2.00, .80,  2.45, .90,  2.15, .86,  -.10,  .08],
  [.54,   196,   14, 1.55,  1.90, .90,  2.26, .76,  2.80, .92,  2.45, .84,  -.42,  .02],
  [.72,   214,   12, 1.62,  1.30, .92,  1.70, .74,  3.00, .96,  2.50, .90,  -.16, -.06],
  [.92,   226,   11, 1.58,   .42, .97,   .80, .76,  2.94, .97,  1.50, .95,  -.22, -.05],
  [1.12,  232,   11, 1.57,   .04, .99,   .10, .76,  2.92, .98,   .60, .97,  -.14, -.02],
  [1.35,  234,   11, 1.57,   .03, .99,   .03, .76,  2.92, .98,   .42, .98,  -.20,   0]];
export function thrown(F, t) { const b = F.body, sz = b.h, k = keys(FLY, t), [out, hi, ov, r, rl, l, ll, ar, al, br, bl, hd, ro] = k, L = (b.th + b.sh), A = b.ua + b.fa, c = Math.cos(ov), s = Math.sin(ov), up = nrm(madd([0, c, 0], U, s)), fr = nrm(madd([0, s, 0], U, -c)), side = nrm(madd(R, [0, 1, 0], ro)), P = madd(madd(AT, U, out), [0, 1, 0], hi * sz), C = madd(P, up, b.torso), flat = ease((t - .5) / .6);
  // (along him: down from the hips; a turn of 0 is straight on from his back, a quarter is square before him, two are over his head)
  const way = a => nrm(madd([0, 0, 0], up, -Math.cos(a), fr, Math.sin(a))), leg = (a, n, z) => { const q = madd(madd(P, side, z * 8 * sz), way(a), L * n, side, z * lerp(5, 11, flat)); q[1] = Math.max(q[1], 5.5); return q; }, arm = (a, n, z) => { const q = madd(madd(C, side, z * 15 * sz, up, -4), nrm(madd(way(a), side, z * (.1 + 1.1 * flat), fr, -.10 * flat)), A * n); q[1] = Math.max(q[1], 4); return q; };
  const AR = leg(r, rl, 1), AL = leg(l, ll, -1), HR = arm(ar, al, 1), HL = arm(br, bl, -1);
  return { P, C, f: fr, H: [HR, HL], A: [AR, AL], K: [nrm(madd([0, 0, 0], fr, 1, side, .35)), nrm(madd([0, .2, 0], fr, 1, side, -.5))], turn: [lerp(0, .75, flat), hd], ts: .10 * (1 - flat), th: 0, toe: [lerp(.3, .9, flat), lerp(.5, .9, flat)], blade: null, bar: [null, null], palms: true, own: true, wind: madd([0, 0, 0], U, -1500 * (1 - ease(t / 1.1)), [0, 1, 0], 300 * (1 - ease(t / .6))) }; }
// ---------- Ilyas, in the doorway ----------
// his foot where it went through the door, held out there, drawn in, and set down on the sill
export function kicker(F, t) { const b = F.body, L = b.th + b.sh, h = 9.5, z = AT[2] - 66 - 26 * (1 - cl(t / .05, 0, 1)), up = ease(cl((t - .34) / .30, 0, 1)), dn = ease(cl((t - .58) / .34, 0, 1)), go = ease(cl((t - .66) / .42, 0, 1)), rec = .05 * Math.exp(-t * 9) * Math.sin(t * 46), P = [AT[0], h + L * lerp(.94, .96, dn), z + 30 * go], lean = lerp(lerp(-.40, -.10, up), .04, dn) + rec, C = madd(P, [0, Math.cos(lean), Math.sin(lean)], b.torso);
  const out = [AT[0] - 3, P[1] + 12 + 6 * rec, P[2] + L * .97], in_ = [AT[0] - 5, P[1] - L * .42, P[2] + L * .46], down = [AT[0] - 8, h, AT[2] - 10], foot = mix(mix(out, in_, up), down, dn), arm = (q, s) => [C[0] - s * 15 + q[0] * -s, C[1] - 4 + q[1], C[2] + q[2]];
  const HR = mix(mix(arm([24, -30, -34], 1), arm([18, -42, -8], 1), up), arm([6, -56, 3], 1), dn), HL = mix(mix(arm([22, -14, 30], -1), arm([16, -34, 20], -1), up), arm([6, -56, -3], -1), dn);
  return { P, C, f: [0, 0, 1], H: [HR, HL], A: [foot, [AT[0] + 8, h, z - 4]], K: [[-.1, .5, 1], [.1, 0, 1]], look: [D.x - 20, lerp(60, 20, up), AT[2] + 240], ts: lerp(.34, 0, dn), th: lerp(-.18, 0, dn), toe: [lerp(-.25, .4, dn), .5], blade: null, bar: [null, null], palms: true, wind: [0, 0, 420 * Math.exp(-t * 5)] }; }
// how far the door stands open, into the room: it goes back against the wall, and comes off it; once he is well clear of it, it falls shut by itself (the page's own view has it shut)
export function burst(t) { return (t < 0 ? 0 : t < .09 ? ease(t / .09 * .5) * 2 * 1.10 : .92 + .18 * Math.exp(-(t - .09) * 5.5) * Math.cos((t - .09) * 15)) * (1 - ease(cl((t - 5) / 2.2, 0, 1))); }
// ---------- the shots ----------
// (the room's side of it: from the floor, where he is going to fetch up. Then from beside his head, as Ilyas comes in past him)
const spill = k => [[AT[0], 132, AT[2] - 40, 760, [9.5, 10.6, 8.6].map(v => v * k), 1], [AT[0] + 6, 84, AT[2] + 70, 460, [2.6, 2.9, 2.3].map(v => v * k), 1]];
export const SHOTS = {
  e_boot(t, d, R2) { const b = R2.now - S.ball.boot.t0, k = b < 0 ? 0 : ease(b / .5); return { p: [AT[0] + lerp(34, 30, k), lerp(36, 30, k), AT[2] + lerp(430, 452, k)], t: [AT[0] - 2, lerp(90, 66, k), AT[2]], fov: 33, wide: 37, who: 'KG', near: 2, shake: b > 0 && b < .5 ? 7 * (1 - b / .5) : b > .5 && b < .8 ? 2.4 * (1 - (b - .5) / .3) : .12, lamps: spill(cl(b / .06, 0, 1)) }; },
  e_step(t, d) { const u = ease(t / d); return { p: [AT[0] + lerp(30, 36, u), lerp(20, 24, u), AT[2] + 428], t: [AT[0] + lerp(-2, 34, u), lerp(60, 68, u), AT[2] + 60], fov: 44, wide: 40, who: 'KG', near: 2, lamps: spill(1) }; }
};
void hero; void add;
