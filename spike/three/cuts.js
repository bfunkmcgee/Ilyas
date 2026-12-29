// The cuts and bruises the game keeps on a body (f.marks, sk_brawl.js: which bone, how far along it, which way it runs), put into what he is
// wearing: each is held to its bone on the side of him it was struck on, and the shader (ink.js) finds the cloth, the hide or the skin that lies
// there, whatever is worn over what. So a cut turns with him, is hidden by an arm that passes over it, and is there when he comes round again.
import { TAU, cl, add, sub, mul, nrm, cross, dot, mix, madd } from './shape.js';
import { CUTS } from './ink.js';
const SIDE = new WeakMap(), fr = v => v - Math.floor(v);
const PEL = 0, CHE = 1, HEAD = 2, ELF = 3, HAF = 4, ELB = 5, HAB = 6, KNF = 7, FTF = 8, KNB = 9, FTB = 10;
// a bone of him, from a to b: its two ends, which way his front and his right are there, how far out from it anything of his lies, and what it is
// (0 trunk, 1 arm, 2 leg, 3 head). j: what the figure noted as it was posed
function bone(j, a, b) { if (a > b) { const q = bone(j, b, a); return q && Object.assign(q, { A: q.B, B: q.A }); }
  const L = (A, B, r, g, fz = j.up) => A && B && { A, B, f: fz[0], z: fz[1], r: r * j.sz, g };
  if (a === PEL && b === CHE) return L(j.P, j.C, 17, 0); if (a === CHE && b === HEAD) return j.head && { A: madd(j.head.p, j.head.y, -j.head.k * 9), B: madd(j.head.p, j.head.y, j.head.k * 9), f: j.head.x, z: j.head.z, r: 14 * j.head.k, g: 3 };
  if (a === CHE && b === ELF) return L(j.S[0], j.E[0], 8, 1); if (a === ELF && b === HAF) return L(j.E[0], j.H[0], 8, 1); if (a === CHE && b === ELB) return L(j.S[1], j.E[1], 8, 1); if (a === ELB && b === HAB) return L(j.E[1], j.H[1], 8, 1);
  if (a === PEL && b === KNF) return L(j.hip[0], j.K[0], 12, 2, j.low); if (a === KNF && b === FTF) return L(j.K[0], j.A[0], 9, 2, j.low); if (a === PEL && b === KNB) return L(j.hip[1], j.K[1], 12, 2, j.low); if (a === KNB && b === FTB) return L(j.K[1], j.A[1], 9, 2, j.low); return null; }
export class Cuts {
  constructor() { this.v = new Float32Array(16 * CUTS); this.n = 0; }
  // skip: the marks something else shows (the tears in Ilyas's own clothes)
  // burn: { t0 }, the round of the old pistol, where it went through him (BURN): in at his breast, out at his back
  set(f, marks, skip, burn) { const j = f.j3, v = this.v, zs = f.zs || 1, ca = Math.cos(f.a), sa = Math.sin(f.a); let n = 0; const R = p => [p[0] * ca - p[2] * zs * sa, p[1], p[0] * sa + p[2] * zs * ca]; this.b = null;
    if (burn) { const B = bone(j, PEL, CHE), ax = nrm(sub(B.B, B.A)), F = nrm(madd(B.f, ax, -dot(B.f, ax))), Z = nrm(madd(B.z, ax, -dot(B.z, ax), F, -dot(B.z, F))), u = S.t - burn.t0, grown = cl(1 - Math.exp(-Math.max(0, u) * .9), .001, 1), heat = cl((.50 + .50 * Math.exp(-Math.max(0, u) * .30)) * (1 + .10 * Math.sin(S.t * 5.1) + .06 * Math.sin(S.t * 13.7)), 0, 1) * (burn.k ?? 1);   /* global S */
      for (const s of [1, -1]) { const N = nrm(madd([0, 0, 0], F, s, Z, -.16)), D = ax, o = n++ * 16, W = f.W(madd(mix(B.A, B.B, .80), Z, -3.0)); v.set(W, o); v[o + 3] = grown * (s > 0 ? 1 : .8); v.set(R(N), o + 4); v[o + 7] = B.r + 4; v.set(R(D), o + 8); v[o + 11] = heat; v.set(R(Z), o + 12); v[o + 15] = 4; if (s > 0) this.b = { p: W, n: R(N), r: 11.5 * j.sz }; } }
    for (let i = marks.length; i-- && n < CUTS;) { const m = marks[i]; if (skip && skip(m)) continue; const B = bone(j, m.a, m.b); if (!B) continue; const ax = nrm(sub(B.B, B.A)), F = nrm(madd(B.f, ax, -dot(B.f, ax))), Z = nrm(madd(B.z, ax, -dot(B.z, ax), F, -dot(B.z, F)));
      // (the side of him he was struck on is the one we saw him from; a little round from its middle, forward or back as the game has it, or by chance)
      let s = SIDE.get(m); if (!s) { const o = [sa, 0, ca * zs], q = Math.atan2(dot(o, Z), dot(o, F)), h = fr(m.u * 57.3 + (m.ang || 0) * 3.1), w = m.off ? Math.asin(cl(m.off / 9, -.9, .9)) : (h - .5) * 1.1; SIDE.set(m, s = { ph: q - Math.sign(q || 1) * w, run: 3 + 4.5 * fr(m.u * 91.7), low: ax[1] > 0 ? -1 : 1 }); }
      const N = madd([0, 0, 0], F, Math.cos(s.ph), Z, Math.sin(s.ph)), T = cross(ax, N), an = m.ang || 0, d = m.edge ? madd([0, 0, 0], ax, Math.cos(an), T, Math.sin(an)) : ax, W = f.W(mix(B.A, B.B, m.u)), dn = mul(ax, s.low), o = n++ * 16;
      v.set(W, o); v[o + 3] = m.edge ? m.len * .5 : 0; v.set(R(N), o + 4); v[o + 7] = B.r; v.set(R(d), o + 8); v[o + 11] = m.edge ? s.run : 0; v.set(R(dn), o + 12); v[o + 15] = B.g; }
    this.n = n; return this; } }
void TAU; void add;
