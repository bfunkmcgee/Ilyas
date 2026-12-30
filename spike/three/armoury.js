// Any weapon the game has, in the round: its own painted picture, taken once, blown up from its outline (thin at the edge, thick at the
// middle) with the picture for its skin. So whatever a man picks up is a solid thing in the 3D figure's hand, and looks as it did.
import * as THREE from 'three';
import { cl, Solid } from './shape.js';
import { mat, ids } from './ink.js';
import { mk } from './model.js';
import { gunOf } from './guns.js';
import { nonCado, nonCadoSheath } from './noncado.js';
import { scabbard } from './wardrobe.js';
/* global BeastLook, ArmsLook, GunLook, drawWeaponAt, WEAPONS, ctx */
const PX = 6, STEP = 3;     // pixels to a unit of the picture; pixels to a square of the sheet
// paint(c): draws it on c with its grip at the origin, pointing along x, its edge toward +y (down the picture). box: x0, x1, y0, y1.
// form(x): how round it is at x: how far in from its outline it goes on swelling, and how thick it is there
// (baking: while one is being painted for its picture, the painters are only painters: nothingflat.js)
export const baking = { on: false };
function solid(paint, [x0, x1, y0, y1], reach, form) {
  const W = Math.ceil((x1 - x0) * PX), H = Math.ceil((y1 - y0) * PX), [cv, c] = mk(W, H); c.setTransform(PX, 0, 0, PX, -x0 * PX, -y0 * PX); { const was = baking.on; baking.on = true; try { paint(c); } finally { baking.on = was; } }
  const D = c.getImageData(0, 0, W, H).data, d = new Float32Array(W * H), R2 = Math.SQRT2; let any = 0; for (let i = 0; i < W * H; i++) { d[i] = D[i * 4 + 3] > 127 ? 1e4 : 0; any += d[i] > 0; } if (any < 30) return null;
  // how far in from the outline each point is
  const at = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? 0 : d[y * W + x];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[y * W + x]) d[y * W + x] = Math.min(d[y * W + x], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + R2, at(x + 1, y - 1) + R2);
  for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) if (d[y * W + x]) d[y * W + x] = Math.min(d[y * W + x], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + R2, at(x - 1, y + 1) + R2);
  const C = Math.floor(W / STEP) + 1, N = Math.floor(H / STEP) + 1, z = new Float32Array(C * N), on = new Uint8Array(C * N);
  for (let r = 0; r < N; r++) for (let k = 0; k < C; k++) { const e = at(Math.min(W - 1, k * STEP), Math.min(H - 1, r * STEP)) / PX, [rad, th] = form(x0 + k * STEP / PX), q = 1 - cl(e / rad, 0, 1); z[r * C + k] = th * Math.sqrt(1 - q * q); on[r * C + k] = e > 0; }
  const P = [], Nn = [], U = [], I = [], ID = [], idx = [new Int32Array(C * N).fill(-1), new Int32Array(C * N).fill(-1)], Z = (r, k) => z[cl(r, 0, N - 1) * C + cl(k, 0, C - 1)], near = (r, k) => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (r + a >= 0 && k + b >= 0 && r + a < N && k + b < C && on[(r + a) * C + k + b]) return true; return false; };
  const [a, b] = reach, vert = (s, r, k) => { const q = r * C + k; if (idx[s][q] >= 0) return idx[s][q]; const sg = s ? -1 : 1, x = x0 + k * STEP / PX, y = y0 + r * STEP / PX, g = 2 * STEP / PX, gx = (Z(r, k + 1) - Z(r, k - 1)) / g, gy = (Z(r + 1, k) - Z(r - 1, k)) / g, l = Math.hypot(gx, gy, 1); idx[s][q] = P.length / 3; P.push(x, y, sg * z[q]); Nn.push(-gx / l, -gy / l, sg / l); U.push((x - a) / (b - a), y / 5); ID.push(x > a ? ids.blade : ids.hilt, 0); return idx[s][q]; };
  for (let r = 0; r < N - 1; r++) for (let k = 0; k < C - 1; k++) if (near(r, k) && near(r + 1, k + 1)) for (const s of [0, 1]) { const q = [vert(s, r, k), vert(s, r, k + 1), vert(s, r + 1, k), vert(s, r + 1, k + 1)]; s ? I.push(q[0], q[2], q[1], q[1], q[2], q[3]) : I.push(q[0], q[1], q[2], q[1], q[3], q[2]); }
  const g = new THREE.BufferGeometry(), f = (v, n) => new THREE.BufferAttribute(new Float32Array(v), n); g.setAttribute('position', f(P, 3)); g.setAttribute('normal', f(Nn, 3)); g.setAttribute('uv', f(U, 2)); g.setAttribute('idem', f(ID, 2)); g.setAttribute('color', f(new Array(P.length).fill(0), 3)); g.setIndex(I);
  // (where a point of it is on the picture, from how far along it is)
  g.userData.keep = true; const t = new THREE.CanvasTexture(cv); t.userData.keep = true; t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.anisotropy = 4; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true;
  return { geo: g, tex: t, card: [(b - a) * PX / W, (a - x0) * PX / W, 5 * PX / H, -y0 * PX / H], reach }; }
const BUILT = new Map();
const keep = (k, make) => { if (!BUILT.has(k)) { let v = null; try { v = make(); } catch (e) { console.warn('armoury', k, e); } BUILT.set(k, v); } return BUILT.get(k); };
// the page's painters draw on the page's own canvas: lent another for the picture
const lend = (c, fn) => { const o = ctx; ctx = c; try { fn(); } finally { ctx = o; } };   // eslint-disable-line no-global-assign
const FORM = { sword: x => x < 4.5 ? [1.5, 1.35] : [2.3, .85], dagger: x => x < 3.2 ? [1.4, 1.3] : [1.9, .75], axe: x => x < 6 ? [1.3, 1.3] : [2.2, 1.25], spear: () => [1.3, 1.25], club: () => [2.2, 2.1] };
// the designs made by hand in the round, not blown up from their picture, by their names (sk_arms.js): in a man's hand and in the hand of one made as
// his own mirror (Ilyas in the Pit: gear.js), and the scabbard
// Mr. Hallowell's sword-cane: black lacquer from an ivory foot to a brass band, and an ivory crook that is as far past its point as the picture of a sword goes
function cane() { const S = new Solid(), B = '#17131c', I = '#d6cb9c', G = '#b99a52'; S.path([[3.4, 0, 0], [53, 0, 0]], 1.35, 1.6, B, ids.hilt, 0, 12); S.path([[0, 0, 0], [3.6, 0, 0]], 1.35, 1.5, I, ids.brow, 0, 12); S.path([[53, 0, 0], [54.4, 0, 0]], 1.95, 1.95, G, ids.brow, 0, 12); S.path([[54.4, 0, 0], [61.6, 0, 0]], 1.6, 1.65, B, ids.hilt, 0, 12); S.path([[61.2, 0, 0], [63, 0, 0]], 2.0, 2.0, G, ids.brow, 0, 12);
  S.path([[62.6, 0, 0], [65.4, .1, 0], [67.9, 1.2, 0], [69.4, 3.4, 0], [69.5, 6.0, 0], [68.2, 8.3, 0], [65.9, 9.4, 0], [63.7, 8.9, 0], [62.5, 7.2, 0], [63, 5.7, 0]], 1.65, 1.15, I, ids.brow, 0, 12); S.egg([63.1, 5.6, 0], [1.25, 0, 0], [0, 1.25, 0], [0, 0, 1.25], I, ids.brow); const geo = S.geo(); geo.scale(1.074, 1.074, 1.074); geo.userData.keep = true; return { geo, plain: true, reach: [4.5, 58] }; }
const MADE = { 'sig:Mr. Hallowell': { hand: cane, left: cane, scab: () => null }, 'crew:noncado': { hand: () => nonCado(), left: () => nonCado({ flip: true }), scab: () => nonCadoSheath() } };
// the weapon a man has in his hand, or null where there is no picture to be had
export function weaponOf(F) { const key = F.weaponKey, wp = F.wp, id = F.wdes; if (!wp || wp.unarmed) return null; const D = { x: 1, y: 0 }, T = { x: wp.len, y: 0 }, O = { x: 0, y: 0 }, butt = wp.butt || 10;
  // (a goblin's: which of a kind it is goes by who has it)
  if (F.beast && typeof BeastLook !== 'undefined' && BeastLook.WEAPONS[key]) { const sd = F.seed || 0, k = BeastLook.WEAPONS[key].kind; return keep('beast|' + key + '|' + sd, () => solid(c => BeastLook.weapon(c, key, O, T, 1, { dir: { x: 0, y: -1 }, now: 0, seed: sd }), [-(wp.butt || 6) - 10, wp.len + 14, -26, 30], [k === 'club' ? 6 : k === 'axe' ? 30 : 4, wp.len], FORM[k] || FORM.club)); }
  // (a gun is made, not blown up from its picture: guns.js)
  if (typeof GunLook !== 'undefined' && GunLook.has(key)) return keep('gun|' + key, () => gunOf(key));
  if (MADE[id]) { const s = F.oneArm ? 'left' : 'hand', m = keep('made|' + id + s, MADE[id][s]); if (m) return m; }
  const W = id && typeof ArmsLook !== 'undefined' && ArmsLook.ok ? ArmsLook.get(id) : null, box = [-Math.max(butt, 16) - 8, wp.len + 8, -20, 20], kind = W ? W.kind : key, form = FORM[kind] || (kind === 'baton' || wp.fam === 'blunt' ? FORM.club : FORM.sword), r = [kind === 'dagger' ? 3 : kind === 'spear' || form === FORM.club ? 6 : 4.5, wp.len];
  if (W) return keep(id + '|' + wp.len, () => solid(c => ArmsLook.draw(c, id, O, T, 1, { dir: D, glint: false }), box, r, form));
  if (typeof drawWeaponAt !== 'function') return null; return keep(key + '|' + wp.len, () => solid(c => lend(c, () => drawWeaponAt(key, O, T, 1)), box, r, form)); }
// the scabbard on his hip, from its mouth along x
export function scabOf(F) { const id = F.scabDes || F.wdes; if (!F.scab || typeof ArmsLook === 'undefined' || !ArmsLook.ok) return null; if (!id) return keep('scab|plain|' + F.scab, () => plainScab(F.scab)); const W = ArmsLook.get(id); if (!W || !W.scab || W.scab.kind === 'none') return null; const L = WEAPONS[F.scab] ? WEAPONS[F.scab].len + 1 : 46;
  if (MADE[id]) { const m = keep('made|' + id + 'scab', MADE[id].scab); if (m) return m; }
  return keep('scab|' + id, () => solid(c => ArmsLook.scabbard(c, id, { x: 0, y: 0 }, { x: 1, y: 0 }, L, 1, {}), [-4, L + 6, -10, 12], [-3, L], () => [1.6, 1.35])); }
// (for a blade of no design: plain dark leather, a brass mouth, and a brass end where it is a sword's)
function plainScab(kind) { const L = WEAPONS[kind] ? WEAPONS[kind].len + 1 : 46, dg = kind === 'dagger'; const geo = scabbard({ L, w: dg ? 2.6 : 3.0, t: dg ? 1.5 : 1.6, body: '#1b1620', metal: '#8a6a32', line: '#3a3038' }); geo.userData.keep = true; return { geo, plain: true, reach: [-3, L] }; }
export function arm(it) { if (it.gun || it.plain) return mat(); const m = mat({ map: it.tex }); m.uniforms.card.value.set(...it.card); return m; }
