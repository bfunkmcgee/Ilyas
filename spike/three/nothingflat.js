// "All weapons and characters must be 3D, no more 2D for them at all" (his rule, 30 December 2026). What the game still painted of a weapon after the figures, the dropped
// weapons (fallen.js) and the guns had been made, in the round here: the hip dagger in his other hand; a blade left standing in somebody; the arc-blade lying where it fell; the
// sword-cane against Mr. Hallowell's desk; the grenade in the air and its pin. install() stands before the painters themselves (ArmsLook.draw, ArmsLook.arc, drawWeaponAt,
// BeastLook.weapon, drawThrown), so whatever else asks one of them for a weapon in the picture is given the solid thing. A weapon's picture on a card or a menu is not the game's
// canvas, and stays a picture; so does what the armoury bakes its solids from (baking).
import * as THREE from 'three';
import { Solid, TAU, nrm, cross, sub, madd, dot } from './shape.js';
import { ArcBlade } from './arcblade.js';
import { mat, ids } from './ink.js';
import * as M from './model.js';
import { arm, weaponOf, baking } from './armoury.js';
import { gunParts, gunMove } from './guns.js';
/* global S, ctx, WEAPONS, ArmsLook, BeastLook, drawWeaponAt, drawThrown, offDaggerPts, P, V11UI */
const mesh = (g, m) => { const q = new THREE.Mesh(g, m); q.matrixAutoUpdate = false; q.frustumCulled = false; return q; };
// ---------- the hip dagger in his other hand ----------
// where the game has it (offDaggerPts, sk_team.js: on from the forearm), brought a little toward what is before him, his fist round it. f: his figure, posed; k: how large his hand is
export function offHand(f, F, fa) { const at = f.offAt; if (!at || F.dead || !WEAPONS.dagger) return; const id = S.hooks.arms ? S.hooks.arms(F, 'dagger') : null, it = weaponOf({ weaponKey: 'dagger', wp: WEAPONS.dagger, wdes: id && ArmsLook.ok ? id : null, seed: F.seed }); if (!it) return;
  const q = offDaggerPts(F), v = nrm([q.ux * fa * .94 + .10, -q.uy, .16]), d = at.d, y0 = nrm(cross(v, sub(d, v.map(e => e * dot(d, v) * .999)))), x0 = cross(y0, v), k = 1.12 * F.body.h * (.93 + .07 * F.body.bulk) * (f.K.build.hands || 1), H = at.p;
  f.open[1].visible = false; f.fist[1].visible = true; f.put(f.fist[1], x0, y0, v, madd(H, x0, -2.1 * k, y0, 1.0 * k), k); const n = [0, 0, 1], y = nrm(cross(v, n)), m = f.borrow(it); f.put(m, v, y, cross(v, y), H); m.matrixWorldNeedsUpdate = true; }

// ---------- a weapon by itself, held to a line of the picture ----------
const SET = new Map(), KEPT = new Map(); let arcOf = null;
// the arc-blade, locked, as one thing
export function arcAtRest() { if (arcOf) return arcOf; const g = new THREE.Group(), mats = [], add = geo => { const m = mat(); mats.push(m); geo.userData.keep = true; const q = mesh(geo, m); g.add(q); return q; }, b = new ArcBlade(add, add, M.COL); b.pose([0, 0, 0], [1, 0, 0], [0, 1, 0], null, 0); return arcOf = { group: g, mats, reach: [4.5, 58], geo: { id: 'arc' } }; }
function setOf(e) { let s = SET.get(e); if (!s) { const scene = new THREE.Scene(), g = new THREE.Group(); g.matrixAutoUpdate = false; if (e.group) g.add(e.group); else { const m = mesh(e.geo, e.own ? mat() : arm(e)); if (e.gun) { gunParts(e, m); gunMove(e, m, 0, 0, 0); } g.add(m); } scene.add(g); SET.set(e, s = { scene, g }); } return s; }
// h, t: its grip and its point, on the canvas (L: how long it is, where it is drawn to reach from the one to the other; 0: at its own length, as ArmsLook has it); fa: which way its edge is. It is turned a little out of the picture's plane, so that it is seen to have a thickness
function standing(c, e, key, h, t, fa, L, take) { const dx = t.x - h.x, dy = t.y - h.y, D = Math.hypot(dx, dy); if (D < 1) return true; const s = setOf(e), k = L ? D / L : 1, out = .16, X = nrm([dx / D, -dy / D, out]), n0 = nrm([.10, .34, 1]), n = nrm(madd(n0, X, -dot(n0, X))), Y = cross(X, n).map(v => v * (fa < 0 ? -1 : 1)), Z = cross(X, Y), sc = k * Math.sqrt(1 + out * out), R = 34 * k;
  const far = L ? D : Math.max(D, 74), ex = dx / D * far, ey = dy / D * far, box = [Math.min(-14 * dx / D * k, ex) - R, Math.max(-14 * dx / D * k, ex) + R, Math.min(14 * dy / D * k, -ey) - R, Math.max(14 * dy / D * k, -ey) + R], q = c.getTransform(), kk = Math.hypot(q.a, q.b) || 1, id = [key, dx.toFixed(1), dy.toFixed(1), fa, kk.toFixed(2)].join(), was = KEPT.get(id);
  if (was) { was.t = S.t; c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'low'; c.drawImage(was.cv, h.x + was.box[0], h.y - was.box[3], was.box[1] - was.box[0], was.box[3] - was.box[2]); c.restore(); return true; }
  s.g.matrix.set(X[0] * sc, Y[0] * sc, Z[0] * sc, 0, X[1] * sc, Y[1] * sc, Z[1] * sc, 0, X[2] * sc, Y[2] * sc, Z[2] * sc, 0, 0, 0, 0, 1); s.g.matrixWorldNeedsUpdate = true; c.save(); const w = take(c, s.scene, box, { x: h.x, g: h.y, key: '#ffcf86' }); c.restore();
  // (the same way twice: it is at rest, and is the same picture from then on)
  if (standing.last === id) { const cv = document.createElement('canvas'); cv.width = w.pw; cv.height = w.ph; w.copy(cv.getContext('2d')); if (KEPT.size > 12) KEPT.delete(KEPT.keys().next().value); KEPT.set(id, { cv, box: w.box, t: S.t }); } standing.last = id; return true; }

// ---------- the grenade, thrown, and its pin ----------
let nade = null, pin = null; const one = g => { g.userData.keep = true; const scene = new THREE.Scene(), m = mesh(g, mat()); scene.add(m); return { scene, m }; };
function pinGeo() { const S0 = new Solid(), Q = []; for (let k = 0; k <= 14; k++) { const a = k / 14 * TAU; Q.push([Math.cos(a) * 1.6, Math.sin(a) * 1.6, 0]); } S0.path(Q, .34, .34, '#c8ccd4', ids.brow, 0, 6); S0.path([[1.6, 0, 0], [5.0, 0, 0]], .34, .26, '#9aa0aa', ids.brow, 0, 6); return S0.geo(); }
function thrown(o, take) { const q = P(o.x, o.y, o.dep), g = o.kind === 'pin' ? pin || (pin = one(pinGeo())) : nade || (nade = one(M.grenade())), a = -o.ang, b = o.ang * .63 + .4, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b); g.m.matrix.set(ca * cb, -sa, ca * sb, 0, sa * cb, ca, sa * sb, 0, -sb, 0, cb, 0, 0, 0, 0, 1); g.m.matrixWorldNeedsUpdate = true;
  ctx.save(); take(ctx, g.scene, [-9, 9, -9, 9], { x: q.x, g: q.y, key: '#ffcf86' }); if (o.kind !== 'pin' && o.fuse - S.t < 1) { ctx.translate(q.x, q.y); ctx.rotate(o.ang); ctx.fillStyle = `rgba(255,180,80,${.5 + .5 * Math.sin(S.t * 40)})`; ctx.beginPath(); ctx.arc(0, -6.4, 1.2, 0, TAU); ctx.fill(); } ctx.restore(); }

// ---------- before the painters ----------
// (what one of them has painted into the picture all the same, by name: THREED.flat; for the check)
export const flat = {};
export function install({ on, take, fail }) { const note = k => { flat[k] = (flat[k] || 0) + 1; }, live = c => c === ctx && !baking.on && on() && !S.classicLook, safe = fn => { try { return fn(); } catch (e) { fail(e); return false; } }, wpOf = (key, id) => { const wp = WEAPONS[key]; return wp ? weaponOf({ weaponKey: key, wp, wdes: id || null, seed: 0 }) : null; };
  if (typeof ArmsLook !== 'undefined' && ArmsLook.draw) { const dr = ArmsLook.draw, ar = ArmsLook.arc; ArmsLook.draw = function (c, id, h, t, fa, o) { if (live(c) && !(o && o.cut != null) && safe(() => { const W = ArmsLook.get(id), key = W && (WEAPONS[W.kind] ? W.kind : 'sword'), e = W && wpOf(key, id); return e ? standing(c, e, id, h, t, fa, 0, take) : false; })) return; if (live(c)) note(id); return dr.apply(this, arguments); };
    const sc = ArmsLook.scabbard; ArmsLook.scabbard = function (c, id) { if (live(c)) note('scabbard ' + id); return sc.apply(this, arguments); };
    if (ar) ArmsLook.arc = function (c, h, t, fa, st) { if (live(c) && (!st || st.mode === 'rigid') && safe(() => standing(c, arcAtRest(), 'arc', h, t, fa, 0, take))) return; if (live(c)) note('arc'); return ar.apply(this, arguments); }; }
  const da = drawWeaponAt; drawWeaponAt = function (key, h, t, fa) { if (live(ctx) && WEAPONS[key] && !WEAPONS[key].unarmed && key !== 'elven' && safe(() => { const e = beast(key) || wpOf(key); return e ? standing(ctx, e, key, h, t, fa, WEAPONS[key].len, take) : false; })) return; if (live(ctx)) note(key); return da.apply(this, arguments); };   // eslint-disable-line no-global-assign
  const beast = key => typeof BeastLook !== 'undefined' && BeastLook.WEAPONS && BeastLook.WEAPONS[key] ? weaponOf({ weaponKey: key, wp: WEAPONS[key], beast: 'goblin', seed: 0 }) : null;
  if (typeof drawThrown === 'function') { const dt = drawThrown; drawThrown = function (o) { if (live(ctx) && safe(() => (thrown(o, take), true))) return; return dt.apply(this, arguments); }; }   // eslint-disable-line no-global-assign
  V11UI.tick.push(() => { for (const [k, v] of KEPT) if (S.t - v.t > 4 || S.t < v.t) KEPT.delete(k); }); }
