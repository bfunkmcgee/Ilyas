// A body held any way in the round: hung from a hand, climbing, falling, turned over. The game's own joints are a side view, so where a scene
// needs more than that (hang.js) it says where his hips, his chest, his hands and his feet are in the room, and this puts it to the figure in his own terms
// (figure.js, q.body), then sets him there. Only what is drawn: the game's joints are not touched.
import * as THREE from 'three';
import { add, sub, mul, nrm, cross, dot, len, madd, cl } from './shape.js';
/* global drawFighter */
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), UP = [0, 1, 0], BASE = 1000, N = 12, PEL = 0, CHE = 1, HEAD = 2, ELF = 3, HAF = 4, ELB = 5, HAB = 6, KNF = 7, FTF = 8, KNB = 9, FTB = 10, TIP = 11;
// o: P, C: his hips and the top of his chest; f: which way his front is; H: [right, left] hands; A: [right, left] ankles; E, K: which way his elbows and
// knees go (a direction each); look: a place he looks at; bar: what each hand is closed on (its direction), or null: open; blade: which way it points, or
// null: he has none; toe: how far each foot is pointed (0 square to the shin, 1.2 straight on from it) or [direction]; ts, th: his shoulders' and hips' turn;
// wind: what pushes his coat besides its weight; hair
// how far a neck goes toward what he looks at (d: which way that is, his front along x): what lies behind him it turns to by the nearer shoulder, and the
// further it is turned the less it tips
function neck(d) { const flat = Math.hypot(d[0], d[2]), a = flat < .02 ? 0 : Math.atan2(d[2], d[0]) * cl((flat - .05) / .45, 0, 1), rel = Math.tanh(a / 1.25) * 1.25, k = Math.sqrt(1 - .55 * (rel / 1.25) ** 2), n = Math.atan2(-d[1], Math.max(flat * Math.cos(cl(a - rel, -1.5, 1.5)), .0001)), m = (n < 0 ? 1.02 : 1.05) * k; return [rel, Math.tanh(n / m) * m]; }
export function hold(T3, F, o, who = null) { const b = F.body, u = nrm(sub(o.C, o.P)), f0 = nrm(o.f), Zr = cross(f0, u), Z = len(Zr) < .05 ? nrm(cross(f0, UP)) : nrm(Zr), y0 = madd(UP, Z, -Z[1]), Y = len(y0) < .05 ? u : nrm(y0), X = cross(Y, Z), O = o.P;
  const L = p => { const d = sub(p, O); return [dot(d, X), dot(d, Y) + BASE, dot(d, Z)]; }, D = v => [dot(v, X), dot(v, Y), dot(v, Z)], J = Array.from({ length: N }, () => ({ x: 0, y: 0 })), set = (i, p) => { J[i] = { x: p[0], y: -p[1] }; };
  const C = L(o.C), P = L(o.P), sz = b.h * (.93 + .07 * b.bulk), HR = L(o.H[0]), HL = L(o.H[1]), AR = L(o.A[0]), AL = L(o.A[1]); set(PEL, P); set(CHE, C); const ul = nrm(sub(C, P));
  const ax = (P[0] + C[0]) / 2, off = p => [p[0] - ax, p[1], p[2]], hd0 = madd(C, ul, b.neck); let rel = 0, nod = 0, head = hd0;
  if (o.look) { const d = nrm(sub(L(o.look), hd0)); [rel, nod] = neck(d); } if (o.turn) { rel = o.turn[0]; nod = o.turn[1]; } if (o.look || o.turn) head = madd(C, ul, b.neck * (1 - .12 * Math.abs(nod)), [Math.cos(rel), 0, Math.sin(rel)], b.neck * (nod < 0 ? .30 : .42) * Math.sin(nod));
  set(HEAD, head); set(HAF, HR); set(HAB, HL); set(FTF, AR); set(FTB, AL); const mid = (a, q, k) => add(mul(add(a, q), .5), mul(k ? D(k) : [0, 0, 0], 40)); const E = [mid(C, HR, o.E && o.E[0]), mid(C, HL, o.E && o.E[1])], K = [mid(P, AR, o.K ? o.K[0] : f0), mid(P, AL, o.K ? o.K[1] : f0)]; set(ELF, E[0]); set(ELB, E[1]); set(KNF, K[0]); set(KNB, K[1]);
  const bl = o.blade ? D(nrm(o.blade)) : [1, 0, 0]; set(TIP, madd(HR, bl, F.wp.len || 50));
  const g = add(mul(UP, -900), o.wind || [0, 0, 0]), body = { J, H: [off(HR), off(HL)], A: [off(AR), off(AL)], E: E.map(off), K: K.map(off), bar: (o.bar || [null, null]).map(v => v && D(nrm(v))), blade: o.blade ? bl : null, armed: !!o.blade, toe: (o.toe || [.5, .5]).map(t => Array.isArray(t) ? D(nrm(t)) : t), look: [rel, nod, o.tilt || 0], bow: o.bow || null, lift: [HR, HL].map((h, i) => { const s = madd(C, [0, 1, 0], -4, [0, 0, 1], (i ? -1 : 1) * 15 * sz), d = sub(h, s), l = len(d); return b.h * (7.5 * cl(d[1] / l, 0, 1) ** 1.5 * cl((l / (b.ua + b.fa) - .45) / .5, 0, 1) - 1.5 * cl(-d[1] / l, 0, 1)); }), ts: o.ts || 0, th: o.th || 0, g: D(g), hair: o.hair || null, bust: 0 };
  const h = F.hidden, Q = T3.pose = []; T3.body = body; try { if (h) F.hidden = false; drawFighter(F); } finally { F.hidden = h; T3.pose = T3.body = null; } const e = Q[Q.length - 1]; if (!e) return null; const f = e.f, R = f.root;
  R.matrix.makeBasis(V3(...X), V3(...Y), V3(...Z)).setPosition(O[0], O[1], O[2]).multiply(new THREE.Matrix4().makeTranslation(0, -BASE, 0)); R.matrixWorldNeedsUpdate = true; f.scene.updateMatrixWorld(true); f.tip = 1; const j = f.j3, on = q => V3(...q).applyMatrix4(R.matrix), at = q => on(f.W(q)); void sz; void who;
  return { F, f, chest: at(j.C), pel: at(j.P), head: at(j.head ? j.head.p : j.C), eyes: (f.eyes || []).filter(q => q && q.p).map(q => ({ p: on(q.p), n: q.n })), hand: [at(j.H[0]), at(j.H[1])], foot: [at(j.A[0]), at(j.A[1])], at, front: f.front = j.head ? V3(...j.head.x).transformDirection(R.matrix).toArray() : null }; }
