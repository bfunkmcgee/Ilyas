// The weight of a held body (hold.js): what he means to do comes in (his hips, chest, hands, feet, from moment to moment), and what his weight makes of it
// goes out. His chest hangs from the hands that have hold and can be no further from them than his arms are long; his hips follow his chest late and swing
// under it; a leg with nothing to stand on trails; his head comes round after his eyes. Stepped at a fixed 1/120 s from when the shot came up, so the same
// moment is the same picture whatever the phone's frame rate is. Only what is drawn.
import { add, sub, mul, nrm, cross, dot, len, madd, mix, cl } from './shape.js';
const DT = 1 / 120, PRE = .5;
// a thing on a spring: x where it is, v how fast; w how stiff, z how damped
const to = (q, want, w, z) => { for (let i = 0; i < 3; i++) { q.v[i] += (w * w * (want[i] - q.x[i]) - 2 * z * w * q.v[i]) * DT; q.x[i] += q.v[i] * DT; } }, num = (q, want, w, z) => { q.v += (w * w * (want - q.x) - 2 * z * w * q.v) * DT; q.x += q.v * DT; };
const P3 = x => ({ x: x.slice(), v: [0, 0, 0] }), N1 = x => ({ x, v: 0 });
export class Weight {
  constructor() { this.key = null; }
  // want(t): hold.js's o, with grip: [right, left] has hold; foot: [right, left] stands; soft: how loosely he hangs (0 braced to 1 limp)
  // jolts: [[when, his chest's push, his hips' push]], a speed each
  at(key, F, t, want, jolts = []) { if (this.key !== key || t < this.t - 1e-6) { this.key = key; this.base = null; this.t = -PRE; const o = want(0); this.s = { C: P3(o.C), P: P3(o.P), A: [P3(o.A[0]), P3(o.A[1])], H: [P3(o.H[0]), P3(o.H[1])], L: P3(o.look), ts: N1(o.ts || 0), th: N1(o.th || 0), b0: N1(o.bow ? o.bow[0] : 0), b1: N1(o.bow ? o.bow[1] : 0), tl: N1(o.tilt || 0) }; const g = o.grip || [0, 0], f = o.foot || [0, 0]; this.on = { g: [g[0] ? 1 : 0, g[1] ? 1 : 0], f: [f[0] ? 1 : 0, f[1] ? 1 : 0], eH: [[0, 0, 0], [0, 0, 0]], eA: [[0, 0, 0], [0, 0, 0]] }; }
    const b = F.body, s = this.s, arm = (b.ua + b.fa) * .99, leg = (b.th + b.sh) * .985, T = b.torso * .985; let o = null, n = 0;
    while (this.t < t - 1e-6 && n++ < 1200) { const t0 = this.t, t1 = Math.min(t, t0 + DT); this.t = t0 + DT > t ? t : t1; o = want(Math.max(0, t1)); const g = o.grip || [0, 0], st = o.foot || [0, 0], lo = o.soft || 0;
      for (const [w, c, p] of jolts) if (t0 < w && t1 >= w) { s.C.v = add(s.C.v, c); s.P.v = add(s.P.v, p || mul(c, .5)); }
      if (o.base) { const D = this.base && t0 >= 0 ? sub(o.base, this.base) : [0, 0, 0]; this.base = o.base; s.C.x = add(s.C.x, D); s.P.x = add(s.P.x, mul(D, .72)); s.A.forEach(q => { q.x = add(q.x, mul(D, .55)); }); s.L.x = add(s.L.x, mul(D, .3)); }
      // (a hand or a boot come to its hold closes the last of the way in a moment, and takes his weight as it does)
      const W = this.on, dc = Math.exp(-DT / .035), tk = (w, on, e, q, at) => { for (const i of [0, 1]) { if (on[i]) { if (!w[i]) e[i] = sub(q[i].x, at[i]); w[i] = Math.min(1, w[i] + DT / .14 + .0001); e[i] = mul(e[i], dc); } else w[i] = 0; } }; tk(W.g, g, W.eH, s.H, o.H); tk(W.f, st, W.eA, s.A, o.A); const G = W.g.map(v => v * v * (3 - 2 * v)), T3 = W.f.map(v => v * v * (3 - 2 * v));
      const C0 = s.C.x.slice(), Q0 = s.P.x.slice(); to(s.C, o.C, 15 - 6 * lo, .72 - .3 * lo); to(s.P, add(s.C.x, sub(o.P, o.C)), 10.5 - 4 * lo, .50 - .22 * lo);
      // (hung from what he holds)
      const u = nrm(sub(s.C.x, s.P.x)), f = nrm(o.f), Z = nrm(cross(f, u)), hip = i => madd(s.P.x, Z, (i ? -1 : 1) * 8);
      for (const i of [0, 1]) if (G[i]) { const S = madd(s.C.x, Z, (i ? -15 : 15) * b.h * .95, u, 2), d = sub(o.H[i], S), l = len(d); if (l > arm) { const k = (l - arm) / l * G[i]; s.C.x = madd(s.C.x, d, k * .86); s.P.x = madd(s.P.x, d, k * .30); } }
      for (const i of [0, 1]) if (T3[i]) { const d = sub(o.A[i], hip(i)), l = len(d); if (l > leg) s.P.x = madd(s.P.x, d, (l - leg) / l * .8 * T3[i]); }
      { const d = sub(s.P.x, s.C.x), l = len(d), e = (l - T) / l; s.P.x = madd(s.P.x, d, -e * .75); s.C.x = madd(s.C.x, d, e * .25); }
      s.C.v = mix(s.C.v, mul(sub(s.C.x, C0), 1 / DT), .85); s.P.v = mix(s.P.v, mul(sub(s.P.x, Q0), 1 / DT), .85);
      for (const i of [0, 1]) { const A = s.A[i]; if (st[i]) { A.x = add(o.A[i], W.eA[i]); A.v = [0, 0, 0]; } else { to(A, add(s.P.x, sub(o.A[i], o.P)), o.quick ? o.quick[i] : 10, .42); const h = hip(i), d = sub(A.x, h), l = len(d); if (l > leg) A.x = madd(h, d, leg / l); } const H = s.H[i]; if (g[i]) { H.x = add(o.H[i], W.eH[i]); H.v = [0, 0, 0]; } else to(H, o.H[i], 34, .8); }
      to(s.L, o.look, 13, .78); num(s.ts, o.ts || 0, 15, .62); num(s.th, o.th || 0, 11, .55); num(s.b0, o.bow ? o.bow[0] : 0, 13, .6); num(s.b1, o.bow ? o.bow[1] : 0, 13, .6); num(s.tl, o.tilt || 0, 11, .6); }
    if (!o) o = want(Math.max(0, t)); void dot; void cl; return Object.assign({}, o, { C: s.C.x.slice(), P: s.P.x.slice(), H: s.H.map(q => q.x.slice()), A: s.A.map(q => q.x.slice()), look: s.L.x.slice(), ts: s.ts.x, th: s.th.x, bow: [s.b0.x, s.b1.x], tilt: s.tl.x }); } }
