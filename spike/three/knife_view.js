// A weapon looked at by itself, close up, in the game's own ink: turned by hand, drawn from its sheath and put back. For the test page of Non Cado
// (show_knife.js); not part of the game.
import * as THREE from 'three';
import { Ink, MAXW, MAXH } from './ink.js';
import { arm } from './armoury.js';
import { nonCado, nonCadoSheath } from './noncado.js';
import { cl, lerp, ease } from './shape.js';
/* global ArmsLook */
const nz = v => { const l = Math.hypot(...v); return v.map(x => x / l); }, V = new THREE.Vector3();
export class KnifeView {
  constructor(q = 96) { const ink = this.ink = new Ink();
    // (so close, a step of depth in a byte is wider than what lies in front of what here: the picture of it is kept finer, where the card can)
    if (ink.r.extensions.has('EXT_color_buffer_float') || ink.r.extensions.has('EXT_color_buffer_half_float')) { ink.rt.dispose(); ink.rt = new THREE.WebGLRenderTarget(MAXW, MAXH, { count: 2, type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true, stencilBuffer: false, colorSpace: THREE.NoColorSpace }); }
    const S = this.scene = new THREE.Scene(), G = this.all = new THREE.Group(); S.add(G); const mesh = it => { const m = new THREE.Mesh(it.geo, arm(it)); m.frustumCulled = false; m.material.uniforms.zR.value = 80; return m; };
    this.K = new THREE.Group(); this.C = new THREE.Group(); G.add(this.K, this.C); this.knife = mesh(nonCado({ q, fine: 2, hold: 0 })); this.case = mesh(nonCadoSheath({ q, fine: 2, side: 1 })); this.K.add(this.knife); this.C.add(this.case);
    this.turn = new THREE.Quaternion(); this.base = new THREE.Quaternion(); const N = this.N = ArmsLook.NONCADO;
    // points round each of them, to know how much of the picture they take
    const g = N.grip, z = g[g.length - 1]; this.hull = [[...N.blade.filter((_, i) => i % 3 === 0 || i > 30).flatMap(([x, a, b]) => [[x, a, 0], [x, b, 0]]), N.guard.hb, N.guard.hl, ...N.ends([z[0], z[1], z[2], z[3]]), [z[0] - .7, z[1] + .5], [-1.6, -1.1], [-1.6, 1.3]], [...N.sheath, ...N.tail].flatMap(r => [[r[0], r[1], r[3]], [r[0], r[2], -r[3]]]).concat([[N.loop.x0, N.loop.y0, 0], [N.loop.x0, N.loop.y1, 1.8]])];
    this.lay(true); this.place(1); }
  // upright: the point down, so its words read as they were cut; else along the picture, the point to the right
  lay(upright) { const m = new THREE.Matrix4(), v = (...a) => new THREE.Vector3(...a); upright ? m.makeBasis(v(0, -1, 0), v(-1, 0, 0), v(0, 0, -1)) : m.makeBasis(v(1, 0, 0), v(0, -1, 0), v(0, 0, -1)); this.base.setFromRotationMatrix(m); this.up = upright; }
  // out: 0 sitting in its sheath, 1 drawn and lying beside it. only: 'knife' or 'sheath', by itself
  place(out, only) { const [sx, sy] = this.N.seat, e = ease(cl(out / .66, 0, 1)), s = ease(cl((out - .56) / .44, 0, 1)); this.knife.visible = only !== 'sheath'; this.case.visible = only !== 'knife';
    if (only) { this.K.position.set(-10.2, -.6, 0); this.K.rotation.z = 0; this.C.position.set(-10.6, .3, 0); this.seen = only; return; } this.seen = null;
    // (it comes out along a circle its own curve lies near, its middle far to its back; then the two are laid side by side)
    const a = .40 * e, c = Math.cos(a), n = Math.sin(a), Q = [19, -44]; const p = [Q[0] - (Q[0] * c - Q[1] * n), Q[1] - (Q[0] * n + Q[1] * c)]; this.K.position.set(lerp(p[0], -10.2, s) - 13.2 * (1 - s), lerp(p[1], 2.5, s), 0); this.K.rotation.z = a * (1 - s); this.C.position.set(lerp(sx - 13.2, -9.2, s), lerp(sy, -3.6, s), 0); }
  // how it lies now: which face is to the front (1 Non Cado, -1 Gratiam Teneo), and the box of the picture it takes, in its units (y up)
  settle() { const G = this.all; G.quaternion.copy(this.turn).multiply(this.base); G.updateMatrixWorld(true); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; [[this.knife, this.hull[0]], [this.case, this.hull[1]]].forEach(([m, H]) => { if (m.visible) for (const h of H) { V.set(h[0], h[1], h[2] || 0).applyMatrix4(m.matrixWorld); x0 = Math.min(x0, V.x); x1 = Math.max(x1, V.x); y0 = Math.min(y0, V.y); y1 = Math.max(y1, V.y); } }); V.set(0, 0, -1).applyQuaternion(G.quaternion); return { box: [x0 - .5, x1 + .5, y0 - .5, y1 + .5], face: V.z }; }
  // where on the picture a point of the knife is, in its units
  at(p) { V.set(p[0], p[1], p[2] || 0).applyMatrix4(this.knife.matrixWorld); return [V.x, V.y]; }
  // c: where it is drawn, W by H of its pixels; k: its pixels to a unit; at: where on it the middle of the things is; ss: how much finer than those pixels it is drawn. Only
  // the part of it they take (box) is drawn, a piece of the card's canvas at a time
  draw(c, W, H, k, at, ss = 1, o = {}) { const { ink } = this, { box } = this.settle(), u = k * ss, line = o.line || .22, pad = Math.ceil(1.3 * k * line) + 3, dir = o.dir || [-.45, .89], L = nz([dir[0] * .72, dir[1] * .62, .52]), light = { key: o.key || [1, .81, .53], dir, L, k: o.rim ?? .8 };
    const X0 = Math.max(0, Math.floor(at[0] + box[0] * k)), X1 = Math.min(W, Math.ceil(at[0] + box[1] * k)), Y0 = Math.max(0, Math.floor(at[1] - box[3] * k)), Y1 = Math.min(H, Math.ceil(at[1] - box[2] * k)), tw = Math.floor(MAXW / ss) - 2 * pad - 2, th = Math.floor(MAXH / ss) - 2 * pad - 2;
    ink.u.gapK.value = .42; ink.u.farK.value = .35; ink.u.sleeve.value = 0; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; let n = 0;
    for (let y = Y0; y < Y1; y += th) for (let x = X0; x < X1; x += tw) { const w = Math.min(tw, X1 - x), h = Math.min(th, Y1 - y), pw = Math.ceil((w + 2 * pad) * ss), ph = Math.ceil((h + 2 * pad) * ss), l = (x - pad - at[0]) / k, t = (at[1] - y + pad) / k; ink.size(pw, ph); ink.draw(this.scene, [l, l + pw / u, t - ph / u, t], u * line, light); c.drawImage(ink.cv, pad * ss, MAXH - ph + pad * ss, w * ss, h * ss, x, y, w, h); n++; } return n; }
}
