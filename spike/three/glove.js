// The glove one of the two lords throws (sk_escort.js, lordsGlove: where it is). Pale kid, worn soft: a wide cuff with a gilt edge, the palm fallen in, the fingers each its own way, three lines
// worked down the back of it. Its own x goes from its cuff to its fingertips, y out of its back, z to its thumb. Made once, the first time somebody has it in his hand.
import * as THREE from 'three';
import { mat } from './ink.js';
import { Solid, lerp, nrm, sub, cross, ease } from './shape.js';
const KID = '#9c8d70', FOLD = '#64563f', GILT = '#b98a3a', TAU = Math.PI * 2;
function geo() { const S = new Solid(), ring = (x, y, z, ry, rz, n = 20, k = 0) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a); return [x + k * s, y + c * ry * (c > 0 ? 1 : .8) + .25 * Math.sin(a * 3 + x), z + s * rz]; });
  // the cuff, and the hand of it
  S.loft([[-.6, 1.2, 5.9, 2.0], [1.2, 1.1, 5.7, 1.9], [3.4, 1.0, 4.9, 1.7], [5.6, 1.1, 3.7, 1.7], [7.2, 1.2, 3.4, 1.6], [9.4, 1.4, 4.2, 1.5], [12.2, 1.5, 4.9, 1.5], [14.0, 1.3, 4.8, 1.3]].map(([x, y, rz, ry], i) => ring(x, y, .25 * Math.sin(i * 1.7), ry, rz)), KID, 90);
  S.path(Array.from({ length: 25 }, (_, i) => { const a = i / 24 * TAU, c = Math.cos(a); return [-.6 + .2 * Math.sin(a * 2), 1.2 + c * 2.1 * (c > 0 ? 1 : .8), Math.sin(a) * 6.0]; }), .42, .42, GILT, 91, 0, 6);
  // its fingers: where each begins, how long, and how it lies
  for (const [z, l, side, lift, r] of [[3.5, 6.2, .28, .55, 1.05], [1.25, 7.6, .06, .20, 1.10], [-1.1, 7.0, -.10, .95, 1.05], [-3.3, 5.4, -.34, .35, .92]]) { const P = Array.from({ length: 8 }, (_, i) => { const u = i / 7; return [13.2 + l * (u - .10 * u * u), 1.25 + lift * Math.sin(u * Math.PI * .9) * 1.9 - .55 * u * u, z + side * l * u * .7 + .35 * Math.sin(u * 4 + z)]; }); S.path(P, r * 1.05, r * .78, KID, 92 + (z > 0 ? z > 2 ? 0 : 1 : z > -2 ? 2 : 3), 0, 9); }
  S.path(Array.from({ length: 8 }, (_, i) => { const u = i / 7; return [7.6 + 5.6 * u, 1.3 + .7 * Math.sin(u * Math.PI), 3.0 + 4.6 * ease(u * 1.1) - .5 * u * u]; }), 1.35, .88, KID, 96, 0, 9);
  for (const z of [-1.9, .1, 2.1]) S.path(Array.from({ length: 7 }, (_, i) => { const u = i / 6; return [8.0 + 5.0 * u, lerp(2.72, 2.92, Math.sin(u * 3)), z * lerp(.85, 1.1, u)]; }), .16, .16, FOLD, 97, 0, 5);
  return S.geo(); }
let MADE = null;
// g: what lordsGlove says
export function glove(g) { if (!g) return null; if (!MADE) { const m = mat(), s = new THREE.Scene(), q = new THREE.Mesh(geo(), m); q.frustumCulled = false; q.matrixAutoUpdate = false; s.add(q); MADE = { scene: s, mat: m, mesh: q, at: new THREE.Vector3() }; }
  const X = nrm(g.x), Z = nrm(cross(X, g.y)), Y = cross(Z, X); MADE.mesh.matrix.makeBasis(new THREE.Vector3(...X), new THREE.Vector3(...Y), new THREE.Vector3(...Z)).setPosition(...g.p); MADE.at.set(...g.p); return MADE; }
export function release() { if (MADE) { MADE.mesh.geometry.dispose(); MADE.mat.dispose(); MADE = null; } } void sub;
