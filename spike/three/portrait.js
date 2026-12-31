// The speaker's face beside his line (a sketch, 31 December 2026: a face is a few millimetres tall in most of the game's shots, so there is little to be seen of what
// it does). It is his own figure, as he stands in the scene, seen again from before him and close: what he does there he does here. Off unless it is asked for
// (T3.portrait.on). Drawing only.
import * as THREE from 'three';
import { speaker, mien } from './mien.js';
/* global S, ST_UI */
export const PORTRAIT = { on: false, w: 84, h: 100, yaw: .52 };
let box = null, c = null, shown = null; const KEEP = new THREE.Matrix4(), HEAD = new THREE.Matrix4(), VIEW = new THREE.Matrix4(), ROT = new THREE.Matrix4(), TURN = new THREE.Matrix4();
const css = '.st-say.has-face .st-say-in{box-sizing:border-box;min-height:118px;padding-left:108px}';
function made() { if (box) return box; const el = typeof ST_UI !== 'undefined' && ST_UI.say; if (!el) return null; const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); box = document.createElement('canvas'); box.className = 'st-face'; box.setAttribute('aria-hidden', 'true'); const k = Math.min(3, window.devicePixelRatio || 1); box.width = PORTRAIT.w * k; box.height = PORTRAIT.h * k; box.style.cssText = `position:absolute;left:8px;top:8px;width:${PORTRAIT.w}px;height:${PORTRAIT.h}px;border:1px solid rgba(226,182,90,.55);border-radius:2px;background:none`; c = box.getContext('2d'); el.firstElementChild.prepend(box); return box; }
// his head brought before us upright, his shoulders with it, and drawn on c (W by H pixels). yaw, pitch: how far round and over we stand; tall: how many units of him the
// picture is high; up: how far over the middle of his head its middle is; fine: how thick the lines are, of the scene's own; back: what is behind him (null: nothing)
export function headShot(ink, f, F, c, W, H, { yaw = .52, pitch = 0, tall = 25.5, up = -2.6, dx = .6, fine = .66, back = true } = {}) {
  const u = H / tall, K = f.K, h = f.j3.head, hk = h.k; f.root.updateMatrixWorld(true); KEEP.copy(f.root.matrix); const x = h.x, y = h.y, z = h.z; HEAD.set(x[0], y[0], z[0], h.p[0], x[1], y[1], z[1], h.p[1], x[2], y[2], z[2], h.p[2], 0, 0, 0, 1); HEAD.premultiply(f.body.matrixWorld.clone().premultiply(KEEP.clone().invert())); VIEW.copy(HEAD).invert();
  ROT.makeRotationX(pitch).multiply(TURN.makeRotationY(-Math.PI / 2 + yaw * (f.zs < 0 ? -1 : 1))); f.root.matrix.multiplyMatrices(ROT, VIEW); f.root.matrixWorldNeedsUpdate = true;
  const pw = Math.min(1000, W), ph = Math.min(1200, H), k = Math.min(pw / W, ph / H), hide = [f.blade, f.off].filter(q => q && q.visible); hide.forEach(q => { q.visible = false; }); const cy = up * hk, w2 = W / u / 2, h2 = H / u / 2;
  for (const M of f.mats) { M.uniforms.zAt.value = 0; M.uniforms.zR.value = 150; } ink.size(Math.round(W * k), Math.round(H * k)); const L = [-.42, .50, .60], l = Math.hypot(...L); ink.u.gapK.value = 1; ink.u.farK.value = 0;
  try { ink.draw(f.scene, [dx - w2, dx + w2, cy - h2, cy + h2], u * k * fine, { key: [1, .82, .52], dir: [-.55, .83], L: L.map(v => v / l), k: 1 }); c.globalCompositeOperation = 'source-over';
    if (back) { const g = c.createLinearGradient(0, 0, 0, H), a = (K.glow || [226, 182, 90]).map(v => Math.round(v * .20)); g.addColorStop(0, `rgb(${a[0] + 8},${a[1] + 7},${a[2] + 14})`); g.addColorStop(1, '#07060c'); c.fillStyle = g; c.fillRect(0, 0, W, H); } c.imageSmoothingQuality = 'high'; ink.put(c, 0, 0, W, H);
    // the light of his eyes, as it spills in the scene
    if (K.glow) { c.globalCompositeOperation = 'lighter'; for (const sd of [1, -1]) { const p = new THREE.Vector3(6.0 * hk, (K.eyeY ?? 1.05) * hk, 2.7 * sd * hk).applyMatrix4(ROT), o = f.face ? Math.min(1, f.face.open[sd > 0 ? 0 : 1]) : 1, X = (p.x + w2 - dx) * u, Y = (cy + h2 - p.y) * u, R = 4.2 * u, e = c.createRadialGradient(X, Y, 0, X, Y, R), a = .13 * o * (K.eyeGlow ?? 1) * (f.wear3 && F.drain ? 1 - F.drain : 1) * Math.max(0, Math.min(1, p.z / 2.5)); if (a < .02) continue; e.addColorStop(0, `rgba(${K.glow.join(',')},${a.toFixed(3)})`); e.addColorStop(1, `rgba(${K.glow.join(',')},0)`); c.fillStyle = e; c.fillRect(X - R, Y - R, 2 * R, 2 * R); } c.globalCompositeOperation = 'source-over'; } }
  finally { hide.forEach(q => { q.visible = true; }); f.root.matrix.copy(KEEP); f.root.matrixWorldNeedsUpdate = true; ink.u.farK.value = 1; } }
// ink: the pen everyone is drawn with; figOf: whose figure is whose
export function portrait(ink, figOf) { const s = S.say, F = PORTRAIT.on && s && !S.classicLook ? speaker() : null, f = F && figOf(F), el = made(); if (!el) return; const on = !!(f && f.j3 && f.j3.head && f.head && Math.abs(S.t - (f.at || -9)) < .5 && !F.severed); if (shown !== on) { shown = on; el.style.display = on ? '' : 'none'; ST_UI.say.classList.toggle('has-face', on); } if (!on) return;
  if (!f.face) mien(f, F, f.K, S.t, 200); headShot(ink, f, F, c, el.width, el.height, { yaw: PORTRAIT.yaw }); }
