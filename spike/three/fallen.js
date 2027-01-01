// A weapon out of anyone's hand: the same solid thing it was in it, turning as it falls and lying flat where it lands, any way round. The floor is
// seen from higher than a man is (PSY to TILT), so what lies on it is drawn as the floor is.
import * as THREE from 'three';
import { TILT, steel } from './figure.js';
import { cl, lerp, ease, sub, mul, nrm, cross, dot, madd } from './shape.js';
import { mat } from './ink.js';
import { arm, weaponOf } from './armoury.js';
import { gunParts, gunMove } from './guns.js';
import { aria } from './ariaduet.js';
import { ArcBlade } from './arcblade.js';
import { COL } from './model.js';
/* global S, WEAPONS, PSX, PSY */
const OWN = new WeakMap(), STAND = new Map(), PIC = new WeakMap(), fr = v => v - Math.floor(v);
// the arc-blade: locked, as it was in his hand, with the stone on its ring trailing from the end of it
function arcOf(K) { if (!OWN.has(K)) { const m = g => new THREE.Mesh(g), A = new ArcBlade(m, m, COL); A.pose([0, 0, 0], [1, 0, 0], [0, 1, 0], null, 0); const gem = K.gem && K.gem(), more = [[A.mesh.geometry, null]]; if (gem) more.push([gem, new THREE.Matrix4().set(0, 1, 0, -12.6, 1, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1)]); for (const g of [A.hilt.geometry, ...more.map(q => q[0])]) g.userData.keep = true; OWN.set(K, { geo: A.hilt.geometry, more, own: true }); } return OWN.get(K); }
// the solid for it: its owner's own where he has one of his own making, else what the armoury has for him
function solidOf(it, kit) { const K = kit && kit.weapon === it.key && kit.blade ? kit : null, F = S.F[it.owner]; if (it.key === 'elven') return kit && kit.arc ? arcOf(kit) : null;
  if (K) { if (!OWN.has(K)) { const g = steel(K.blade(), K.reach); g.userData.keep = true; OWN.set(K, { geo: g, own: true }); } return OWN.get(K); }
  if (it.key === 'duet' && it.left) return aria(1);
  return weaponOf({ weaponKey: it.key, wp: WEAPONS[it.key], wdes: it.wdes, beast: F && F.beast, seed: F && F.seed }); }
function stand(e) { let s = STAND.get(e); if (!s) { const scene = new THREE.Scene(), root = new THREE.Group(), m = e.own ? mat() : arm(e), mesh = new THREE.Mesh(e.geo, m); root.matrixAutoUpdate = mesh.matrixAutoUpdate = false; mesh.frustumCulled = false; if (e.gun) { gunParts(e, mesh); gunMove(e, mesh, 0, 0, 0); } for (const [g, at] of e.more || []) { const q = new THREE.Mesh(g, m); q.matrixAutoUpdate = false; q.frustumCulled = false; if (at) q.matrix.copy(at); mesh.add(q); } m.uniforms.zAt.value = -45; root.add(mesh); scene.add(root); STAND.set(e, s = { scene, root, mesh }); } return s; }
// c: the canvas; at: where its middle is on it; stage(scene, box): a picture taken of a box of the room round it; put: the last one set down
export function drawFallen(c, it, kit, at, take) { const wp = WEAPONS[it.key], e = wp && solidOf(it, kit); if (!e) return false;
  const g = S.arena.ground((it.a.x + it.b.x) / 2, it.dep), ha = Math.max(0, g - it.a.y - 2), hb = Math.max(0, g - it.b.y - 2), H = Math.max(ha, hb), k = ease(cl(1 - (H - 2) / 18, 0, 1)), seed = fr(it.owner * .37 + wp.len * .113 + .21), sg = seed > .5 ? 1 : -1, yaw = k * (fr(seed * 7.7) - .5) * .95;
  const dx = it.b.x - it.a.x, d0 = nrm([dx, it.a.y - it.b.y, 0]), X = nrm([d0[0] * Math.cos(yaw), d0[1], d0[0] * Math.sin(yaw)]), Z = nrm(madd([0, 0, 1], X, -X[2])), V = cross(Z, X), th = sg * (Math.PI / 2 + Math.max(0, H - 2) * .045), n = madd([0, 0, 0], Z, Math.cos(th), V, Math.sin(th)), Y = cross(n, X);
  const s = stand(e), mx = (wp.len - (wp.butt || 0)) / 2, y0 = (ha + hb) / 2 + 1.2, O = [-X[0] * mx, y0 - X[1] * mx, -X[2] * mx], ky = lerp(TILT, PSY, k), kx = -PSX * k; s.root.matrix.set(1, 0, kx, 0, 0, 1, -ky, 0, 0, 0, 1, 0, 0, 0, 0, 1); s.mesh.matrix.set(X[0], Y[0], n[0], O[0], X[1], Y[1], n[1], O[1], X[2], Y[2], n[2], O[2], 0, 0, 0, 1);
  // (how large: its two ends and how far its head reaches out from the line of it)
  const R = wp.key === 'axe' || it.key === 'axe' ? 30 : 15, P = [-(wp.butt || 0), wp.len].flatMap(t => [-1, 1].map(q => { const p = [0, 1, 2].map(i => O[i] + X[i] * t + Y[i] * q * R); return [p[0] + kx * p[2], p[1] - ky * p[2]]; })), box = [Math.min(...P.map(p => p[0])) - 5, Math.max(...P.map(p => p[0])) + 5, Math.min(...P.map(p => p[1])) - 5, Math.max(...P.map(p => p[1])) + 5];
  // what it keeps off the floor's light, close under it
  { const q = [-(wp.butt || 0) * .9, wp.len * .92].map(t => [(O[0] + X[0] * t) - PSX * (O[2] + X[2] * t), PSY * (O[2] + X[2] * t)]); c.save(); c.translate(at.x, at.g); c.lineCap = 'round'; c.strokeStyle = 'rgba(3,2,8,' + (.34 * lerp(.35, 1, k)).toFixed(3) + ')'; c.lineWidth = lerp(3, 5, k); c.beginPath(); c.moveTo(q[0][0] + .8, q[0][1] + 1.2); c.lineTo(q[1][0] + .8, q[1][1] + 1.2); c.stroke(); c.restore(); }
  // (at rest it is the same picture from then on: kept, and laid down)
  const m = c.getTransform(), sc = Math.hypot(m.a, m.b) || 1, key = [X, n].flat().concat(y0, k).map(v => v.toFixed(2)).join() + e.geo.id, q = PIC.get(it) || {}, same = q.key === key; if (same && q.cv && q.sc * 1.3 > sc) { c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'low'; c.drawImage(q.cv, at.x + q.box[0], at.g - q.box[3], q.box[1] - q.box[0], q.box[3] - q.box[2]); return true; }
  const w = take(c, s.scene, box, at); if (same) { const cv = document.createElement('canvas'); cv.width = w.pw; cv.height = w.ph; w.copy(cv.getContext('2d')); PIC.set(it, { key, cv, sc, box: w.box }); } else PIC.set(it, { key }); return true; }
void sub; void mul; void dot;
