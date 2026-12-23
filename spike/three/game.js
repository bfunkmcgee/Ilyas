// Into the game: where the game would paint Ilyas, the 3D figure is pictured and laid down in his place.
import { Figure, Ink, TILT } from './figure.js';
import { ILYAS } from './ilyas.js';
import { ORRIN } from './orrin.js';
// who has a 3D figure, by his name in the game
const CAST3 = { Orrin: ORRIN };
const PEL = 0, HAF = 4, HAB = 6, TIP = 11;
const T3 = window.THREED = { on: true, err: null, SS: 2, ms: 0, n: 0, lit: true };
let ink = null, fig = null, painted = null; const FIGS = new WeakMap(), rgb = s => { const m = /^#(..)(..)(..)/.exec(s || ''); return m ? [1, 2, 3].map(i => parseInt(m[i], 16) / 255) : [1, .81, .53]; };
// what he can be drawn as here: the long coat and both arms, the prologue's Ilyas
const covers = (F, o) => !F.wear && !F.oneArm && !F.armOff && !(F.armTear > 0) && !F.coatOff && !(F.coatShield > .02) && !(F.coatOpen > .02) && !(F.coatShred > .02) && !F.mount && !o.measure && !o.outfit && !o.look && !o.hair;
function figure(F, K) { if (!ink) ink = new Ink(); let f = FIGS.get(F); if (!f) { f = new Figure(ink, K); FIGS.set(F, f); } return f; }
export function draw(c, F, o, K = ILYAS) {
  const t0 = performance.now(), p = F.p, fa = F.facing, b = F.body, f = fig = figure(F, K), gy = typeof F.gr === 'function' ? F.gr(p[PEL].x) : F.ground ?? Math.max(p[8].y, p[10].y) + 3, m = c.getTransform(), k = Math.hypot(m.a, m.b) || 1;
  const mode = o.arcSt === undefined ? (F.arcSt || null) : o.arcSt, elven = F.weaponKey === 'elven', own = F.weaponKey === K.weapon, armed = !!(F.weaponKey && F.weaponKey !== 'unarmed' && F.weaponKey !== 'fists') && !F.stow && o.bladeOK !== false, rigid = !mode || mode.mode === 'rigid' || mode.mode === 'pulse' || mode.mode === 'lock';
  const h = p[HAB], a = p[HAF], q = p[TIP], ux = q.x - a.x, uy = q.y - a.y, l2 = ux * ux + uy * uy || 1, s = Math.max(-.2, Math.min(1, ((h.x - a.x) * ux + (h.y - a.y) * uy) / l2)), two = armed && !o.apart && Math.hypot(h.x - a.x - ux * s, h.y - a.y - uy * s) < 4.5;
  const easy = Object.prototype.hasOwnProperty.call(F, 'guardArm') || !!F.openHand;
  const lying = p[1].y > p[0].y - Math.abs(p[1].x - p[0].x) * .5;
  f.pose(p, fa, b, gy, o.yaw || 0, o.headYaw ?? (o.yaw && typeof FigKit !== 'undefined' && FigKit.headYaw && o.spin != null ? FigKit.headYaw(o.yaw) : o.yaw || 0), o, { armed, two, easy, blade: armed && own && rigid, scab: !!F.scab && !F.dead, openR: !armed, openL: !two && (easy || !!F.dead), lying, walking: !!F.cutWalk || Math.abs(F.velX || 0) > 30 });
  // the picture: a square round him, at twice the canvas's pixels
  const half = K.half || 125, side = 2 * half, cy = gy - (p[PEL].y + p[1].y) / 2, box = [f.ax - half, f.ax + half, cy - half, cy + half], unit = Math.min(k * T3.SS, 1900 / side), px = Math.min(2048, Math.ceil(side * unit / 32) * 32), u = px / side; ink.size(px, px);
  const d = o.dir || (o.light ? { x: o.light.x - f.ax, y: o.light.y - p[1].y } : { x: .5, y: -1 }), dl = Math.hypot(d.x, d.y) || 1, face = Math.cos(f.a), D = [d.x / dl * .8 + face * .62, -d.y / dl * .74], n = Math.hypot(...D);
  for (const M of f.mats) M.uniforms.zAt.value = 0;
  const cv = ink.draw(f.scene, box, u, { key: rgb(o.key || '#ffcf86'), dir: [D[0] / n, D[1] / n], L: (L => { const e = Math.hypot(...L); return L.map(v => v / e); })([D[0] / n * .72, D[1] / n * .62, .42]), k: Math.min(1, o.rimK ?? 1) });
  const Y = v => gy - v; if (o.afterFarArm) o.afterFarArm(F);
  c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; c.drawImage(cv, 0, 0, px, px, box[0], Y(box[3]), side, side); c.restore();
  // the light of his eyes, spilling a little past them
  c.save(); c.globalCompositeOperation = 'lighter'; for (const e of f.eyes) { if (e.n < .12) continue; const x = e.p[0], y = Y(e.p[1] - TILT * e.p[2]), r = 5.2 * (o.opening ? 1.4 : 1); c.globalAlpha *= 1; const al = Math.min(1, e.n * 1.5) * .5; c.save(); c.globalAlpha *= al; c.drawImage(glow(K), x - r, y - r, 2 * r, 2 * r); c.restore(); } c.restore();
  // a weapon the model does not have (the blade coiled or thrown as a chain, another weapon) is the game's own drawing of it
  if (armed && !(own && rigid)) { if (elven && typeof KaelLook !== 'undefined') bladeBy(c, F, o, mode); else if (o.drawOther) o.drawOther(F); }
  if (o.afterTorso && !K.scab) o.afterTorso(F);
  if (K === ILYAS) KaelLook.seen.set(F, { haf: { x: a.x, y: a.y }, pel: { x: p[PEL].x, y: p[PEL].y }, turned: Math.abs(Math.sin(o.yaw || 0)) > .015 || Math.cos(o.yaw || 0) < 0 });
  T3.ms += (performance.now() - t0 - T3.ms) * .1; T3.n++; return true;
}
const GLOW = {}; function glow(K) { if (GLOW[K.name]) return GLOW[K.name]; const cv = GLOW[K.name] = document.createElement('canvas'), [r, g, b] = K.glow; cv.width = cv.height = 64; const x = cv.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, `rgba(${r},${g},${b},.95)`); q.addColorStop(.3, `rgba(${r},${g},${b},.40)`); q.addColorStop(1, `rgba(${r},${g},${b},0)`); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return cv; }
function bladeBy(c, F, o, mode) { const L = KaelLook.LOOKS[KaelLook.cfg.look], C = L.col, t = (x, i) => Array.isArray(x) ? x[i] : x, P = { blade: t(C.blade, 0) || '#16302f', bladeEdge: t(C.bladeEdge, 1) || '#efe0b4', glow: C.glow || '#7ff3e3', glow2: C.glow2 || '#d9fffa', goldDim: t(C.gold, 0) || '#a07a34', gold: t(C.gold, 1) || '#dcae54' }; const m = c.getTransform(); KaelLook.blade(c, F.p[HAF], F.p[TIP], F.facing, mode, P, null, 1, o.now || 0, { x: .2, y: -1 }, Math.hypot(m.a, m.b), 0); }
export function install() { if (painted) return; painted = KaelLook.draw; T3.painted = (c, F, o) => painted.call(KaelLook, c, F, o);
  KaelLook.draw = function (c, F, o) { o = o || {}; T3.last = { p: F.p, F }; if (T3.pre && T3.pre(c, F, o)) return; if (T3.on && !T3.err && covers(F, o)) { c.save(); try { draw(c, F, o); c.restore(); return; } catch (e) { c.restore(); T3.err = String(e && e.stack || e); console.error(T3.err); } } return painted.apply(this, arguments); };
  // the cast: only a man on the stage, whole, as he fights (not the painter's own baking of his parts, nor a picture of him elsewhere)
  const cast = CastLook.draw; T3.castPainted = (c, F, sp, o) => cast.call(CastLook, c, F, sp, o);
  CastLook.draw = function (c, F, spec, o) { o = o || {}; const K = CAST3[F.name]; if (K && T3.preCast && T3.preCast(c, F, spec, o)) return; if (K && T3.on && !T3.err && !o.only && S.F.includes(F) && !F.severed && !F.armOff) { c.save(); try { draw(c, F, o, K); c.restore(); return; } catch (e) { c.restore(); T3.err = String(e && e.stack || e); console.error(T3.err); } } return cast.apply(this, arguments); };   /* global CastLook, S */
  T3.draw = draw; T3.K = { ILYAS, ORRIN }; T3.fig = () => fig; }
