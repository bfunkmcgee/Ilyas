// His arm once it is off him, hanging where it was pinned: the same arm, cuff and hand he had on, the torn end toward us, its ink lit again.
import * as THREE from 'three';
import { TAU, cl, lerp, ease, sub, madd, tab, cross, nrm, Grid, tube } from './shape.js';
import { mat, ids } from './ink.js';
import * as M from './model.js';
import { armTex, MUS } from './wear.js';
export class LooseArm {
  constructor(K) { const C = K.col; this.scene = new THREE.Scene(); this.skin = mat({ map: (K.armTex || armTex)(7) }); this.skin.uniforms.skin.value = this.skin.uniforms.ink.value = 1; this.sleeve = mat({ map: K.sleeveTex() }); const plain = mat();
    this.g = new Grid(15, 15, { id: ids.armR }); this.c = new Grid(5, 15, { id: ids.cuffR, color: '#1f1712' }); for (const r of [0, 4]) this.c.tint(r, r, 0, 14, C.trim);
    const add = (g, m) => { const q = new THREE.Mesh(g, m); q.frustumCulled = false; this.scene.add(q); return q; }; this.arm = add(this.g.geo, this.skin); this.cuff = add(this.c.geo, plain); this.hand = add(K.openOf ? K.openOf(ids.handR) : M.openHand(ids.handR, C.glove), plain); this.end = add(M.stump(C, false), plain); for (const m of [this.hand, this.end]) m.matrixAutoUpdate = false; }
  // S, E, H: shoulder, elbow and hand, y up; fa: the way he faced; q: { sz, bare, drain, gore }
  pose(S, E, H, fa, q) { const sz = q.sz, fd = nrm(sub(H, E)), ud = nrm(sub(S, E)), wr = madd(H, fd, -3.6 * sz), z = [0, 0, 1], side = [0, 0, fa]; this.arm.material = q.bare ? this.skin : this.sleeve; this.skin.uniforms.drain.value = q.drain;
    tube(this.g, S, E, wr, side, (t, tj) => { const up = t < tj, x = up ? t / tj : (t - tj) / (1 - tj), end = lerp(.86, 1, cl(t / .05, 0, 1)); if (!q.bare) { const r = (up ? lerp(4.9, 3.55, ease(x)) : lerp(3.55, 2.75, ease(x))) * sz * end; return [r, r]; } const [f, b] = tab(MUS[up ? 0 : 1], x), r = (up ? lerp(5.0, 3.55, x) : lerp(3.55, 2.65, x)) * sz * end; return [r * (f + b) / 2 * .93, r * (f + b) / 2, r * (b - f) / 2]; }, .13);
    const w0 = nrm(cross(fd, z)), w1 = cross(fd, w0), c0 = madd(wr, fd, -3.4 * sz); for (let r = 0; r < 5; r++) for (let k = 0; k < 15; k++) { const h = k / 14 * TAU, w = [3.5, 3.6, 3.7, 3.8, 3.75][r] * sz * .78; this.c.set(r, k, madd(c0, fd, [0, .8, 2.6, 4.6, 5.5][r] * sz, w0, Math.cos(h) * w, w1, Math.sin(h) * w)); } this.c.done();
    const put = (m, x, y, zz, p) => m.matrix.set(x[0] * sz, y[0] * sz, zz[0] * sz, p[0], x[1] * sz, y[1] * sz, zz[1] * sz, p[1], x[2] * sz, y[2] * sz, zz[2] * sz, p[2], 0, 0, 0, 1); put(this.hand, fd, w0, w1, madd(H, fd, -1.6 * sz));
    // the torn end: turned a little toward us, or it would be a line
    const n = nrm(madd([0, 0, 0], ud, .86, z, .5)), y = nrm(cross(z, n)); put(this.end, n, y, cross(n, y), madd(S, n, -2.0 * sz)); }
}
