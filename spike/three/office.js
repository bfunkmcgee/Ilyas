// Hallowell's office as a room to be in: what the page paints of it (envx/env_office.js), laid back on the room's own walls, floor and ceiling, with each
// piece of its furniture stood up where the fight has it, and him in his chair. The page looks at the room from over it, everything a unit further off drawn
// .2 to the right and .75 up (PSX, PSY); so a wall or a floor is lit by the picture at the place where the page would have drawn it, and a lens that ends by
// seeing as the page does (crane) ends on the page's own picture. Places: the room's x runs the other way from the tower's (tower.js; it is seen from inside):
// X = 664 - x, Y = GAP.y + height, Z = depth - 236, the glass at Z 0.
import * as THREE from 'three';
import { raw } from './set.js';
import { GAP } from './tower.js';
import { cl, lerp } from './shape.js';
/* global S, PSX, PSY, GB, RC, SCENE_LY, EnvLook, cam, cv, drawFighterItem, drawBrokenPane, drawDesk, drawProp, drawLamp, drawWare, drawLampPools, drawSpills, drawEnvShadows, reduceMotion */
/* global ctx:writable */
const OX = 664, DW = 236, X0 = -150, X1 = 1130, PX0 = 130, PX1 = 1130, PY0 = -90, PY1 = 700, SC = 2, HIGH = 271;
const lend = (c, fn) => { const o = ctx; ctx = c; try { fn(); } finally { ctx = o; } };   // eslint-disable-line no-global-assign
const at = (x, h, d) => [OX - x, GAP.y + h, d - DW], onto = (px, py, d) => at(px - d * PSX, GB - d * PSY - py, d);
const VS = `precision highp float;in vec3 position;in vec2 uv;in float gain;uniform mat4 viewMatrix,projectionMatrix;out vec2 q;out float g;void main(){q=uv;g=gain;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
// a surface with its part of a picture on it (soft: how far out of the lens's focus it is, in halvings of the picture)
const FS = `precision highp float;in vec2 q;in float g;out vec4 o;uniform sampler2D map;uniform float soft,dim;void main(){vec4 c=texture(map,q,soft);o=vec4(c.rgb*g*dim,c.a);}`;
// a piece of furniture, painted once on black and once on grey (the picture's two halves): what the two have in common is its own light, what they do not
// is how much of what is behind it shows through
const FP = `precision highp float;in vec2 q;in float g;out vec4 o;uniform sampler2D map;uniform float soft,dim;void main(){vec2 e=.5/vec2(textureSize(map,0)),u=clamp(q,e,1.-e);vec3 a=texture(map,vec2(min(u.x*.5,.5-e.x),u.y)).rgb,b=texture(map,vec2(max(.5+u.x*.5,.5+e.x),u.y)).rgb;float k=clamp(1.-dot(b-a,vec3(1./3.))/.502,0.,1.);o=vec4(a*g*dim,k);}`;
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(2, Math.ceil(w)); c.height = Math.max(2, Math.ceil(h)); return c; };
const picture = (c, soft) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.premultiplyAlpha = true; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = !!soft; t.minFilter = soft ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.magFilter = THREE.LinearFilter; if (soft) t.anisotropy = 4; return t; };
export class Office {
  // (left: what is to be made of it before it is wanted, a piece at a time: tower.js)
  constructor() { this.scene = new THREE.Scene(); this.solid = new THREE.Scene(); this.things = []; this.dressed = null; this.dim = { value: 1 }; this.left = [() => this.night(), () => this.walls()]; }
  // quads: [four corners, their places in the picture (0 to 1), how bright]
  sheet(Q, map, order, o = {}) { const P = [], U = [], G = [], I = []; for (const [p, u, g = 1] of Q) { const n = P.length / 3; for (let i = 0; i < 4; i++) { P.push(...p[i]); U.push(...u[i]); G.push(g); } I.push(n, n + 1, n + 2, n, n + 2, n + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('gain', new THREE.Float32BufferAttribute(G, 1)); g.setIndex(I);
    const m = new THREE.Mesh(g, raw(VS, o.fs || FS, { map: { value: map }, soft: { value: o.soft || 0 }, dim: this.dim }, { side: o.side ?? THREE.DoubleSide, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })); m.frustumCulled = false; m.renderOrder = order; this.scene.add(m); return m; }
  // the night in the glass: the page's own far band of it, a way out past the wall
  night() { const X = EnvLook.S.office, W = X.win(), R = this.R = { x0: W.x0 - W.m.l, y0: W.y0 - W.m.t, w: 1010 - W.x0 + W.m.l + 90, h: W.y1 - W.y0 + W.m.t + W.m.b }, k = 1.5, c = canvas(R.w * k, R.h * k), g = c.getContext('2d'); g.setTransform(k, 0, 0, k, -R.x0 * k, -R.y0 * k); X.paint(g, 'far'); this.base = W.y1 - 30;
    this.sky = this.sheet([[[[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]], [[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => [lerp(-.5, 1.5, u), lerp(-.8, 1.8, v)])]], picture(c, true), 0, { soft: .5 }); }
  // the wall, the floor and the ceiling, each with its own part of the room's picture (map: dress)
  walls() { const uv = (px, py) => [(px - PX0) / (PX1 - PX0), 1 - (py - PY0) / (PY1 - PY0)], foot = GB - DW * PSY, wall = (y0, y1, v0 = y0, v1 = y1, g = 1) => [[onto(PX0, y1, DW), onto(PX1, y1, DW), onto(PX1, y0, DW), onto(PX0, y0, DW)], [uv(PX0, v1), uv(PX1, v1), uv(PX1, v0), uv(PX0, v0)], g];
    const Q = [wall(PY0, foot)]; for (let i = 1; i <= 9; i++) Q.push(wall(PY0 - 50 * i, PY0 - 50 * (i - 1), PY0, PY0 + 50, 1 - .35 * Math.min(1, i / 6))); this.wall = this.sheet(Q, null, 1);
    const fl = (px, py) => onto(px, py, (GB - py) / PSY); this.floor = this.sheet([[[fl(PX0, PY1), fl(PX1, PY1), fl(PX1, foot), fl(PX0, foot)], [uv(PX0, PY1), uv(PX1, PY1), uv(PX1, foot), uv(PX0, foot)]]], null, 2);
    // (the coffers, seen from under: from over it, as the page looks, there is no ceiling to see)
    const C = []; for (let i = 0; i < 6; i++) { const a = -i * 180, b = a - 180; C.push([[[OX - X0, GAP.y + HIGH, a], [OX - X1, GAP.y + HIGH, a], [OX - X1, GAP.y + HIGH, b], [OX - X0, GAP.y + HIGH, b]], [uv(PX0, 10), uv(PX0 + 1280, 10), uv(PX0 + 1280, -90), uv(PX0, -90)], .9]); } this.top = this.sheet(C.map(([p, u, g]) => [p.map(q => q), u.map(([a, b]) => [Math.min(1, a), b]), g]), null, 3, { side: THREE.FrontSide });
    // what of it stands before what is out past the glass: under the sill, over the head, the wall beside it, the floor
    const B = (x0, x1, h0, h1) => { const g = new THREE.PlaneGeometry(x1 - x0, h1 - h0), m = new THREE.Mesh(g); m.position.set((x0 + x1) / 2, GAP.y + (h0 + h1) / 2, 0); m.frustumCulled = false; this.solid.add(m); return m; }; B(-900, 900, 0, 26); B(-900, 900, 253, 900); B(60, 900, 0, 900); const f = B(-900, 900, 0, 1800); f.rotation.x = -Math.PI / 2; f.position.set(0, GAP.y - .5, -900); }
  // a thing the page draws in the room at depth d, by its box in the page's picture as it would be drawn there
  stand(d, x0, y0, x1, y1, draw, order) { x0 = Math.floor(x0); y0 = Math.floor(y0); x1 = Math.ceil(x1); y1 = Math.ceil(y1); const w = (x1 - x0) * SC, h = (y1 - y0) * SC, c = canvas(w * 2, h), g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.fillStyle = '#808080'; g.fillRect(w, 0, w, h);
    for (const i of [0, 1]) { g.save(); g.beginPath(); g.rect(i * w, 0, w, h); g.clip(); g.setTransform(SC, 0, 0, SC, i * w - x0 * SC, -y0 * SC); lend(g, draw); g.restore(); }
    this.things.push(this.sheet([[[onto(x0, y1, d), onto(x1, y1, d), onto(x1, y0, d), onto(x0, y0, d)], [[0, 0], [1, 0], [1, 1], [0, 1]]]], picture(c, false), 10 + order, { fs: FP })); }
  // the room as it is now: its picture from the page's own layer (sk_scene_glue.js) with the lamps' light on the floor, and all that stands in it
  dress(me) { if (this.dressed === S.story) return; this.strip(); this.dressed = S.story; const L = typeof SCENE_LY !== 'undefined' ? SCENE_LY : null, X = EnvLook.S.office, c = canvas((PX1 - PX0) * SC, (PY1 - PY0) * SC), g = c.getContext('2d');
    g.setTransform(SC, 0, 0, SC, -PX0 * SC, -PY0 * SC); if (L && L.k === 'office' && L.cv.width) { g.imageSmoothingQuality = 'high'; g.drawImage(L.cv, RC.x0, RC.y0, RC.w, L.lh); } else X.paint(g, 'near');
    lend(g, () => { drawSpills(); drawLampPools(); drawEnvShadows(); }); const t = this.map = picture(c, true); for (const m of [this.wall, this.floor, this.top]) m.material.uniforms.map.value = t;
    const T = []; for (const p of S.props) { if (p.broken) continue; const x = p.pts.map(q => q.x), y = p.pts.map(q => q.y), ox = p.dep * PSX, oy = p.dep * PSY, a = Math.min(...x) + ox - 48, b = Math.max(...x) + ox + 48, y0 = Math.min(...y) - oy - 52, y1 = GB - oy + 22; if (p.type === 'desk') T.push([p.dep + p.dz, a, y0, b, y1, () => drawDesk(p, true)], [p.dep - p.dz, a, y0, b, y1, () => drawDesk(p, false)]); else T.push([p.dep, a, y0, b, y1, () => drawProp(p)]); }
    for (const w of S.wares) if (!w.gone) { const x = w.x + w.dep * PSX, y = w.y - w.dep * PSY; T.push([w.dep - .01, x - 14, y - 20, x + 14, y + 14, () => drawWare(w)]); }
    for (const l of S.lamps) { const x = l.p.x + l.dep * PSX, y = l.p.y - l.dep * PSY; T.push([l.dep - .02, x - 86, Math.min(l.ay - l.dep * PSY - 6, y - 40), x + 86, y + 134, () => drawLamp(l)]); }
    for (const f of S.F) if (f !== me && !f.gone && !f.hidden) { const x = f.p[0].x + f.dep * PSX, y = GB - f.dep * PSY; T.push([f.dep, x - 74, y - 150, x + 74, y + 14, () => { ctx.save(); ctx.translate(f.dep * PSX, -f.dep * PSY); drawFighterItem(f, () => {}); ctx.restore(); }]); }
    const G = S.story && S.story.glass; if (G) T.push([DW - .5, G.x0 + DW * PSX - 6, G.y0 - DW * PSY - 6, G.x1 + DW * PSX + 6, G.y1 - DW * PSY + 6, () => drawBrokenPane(G)]);
    T.sort((p, q) => q[0] - p[0]); T.forEach(([d, x0, y0, x1, y1, fn], i) => this.stand(d, x0, y0, x1, y1, fn, i)); }
  strip() { for (const m of this.things) { this.scene.remove(m); m.geometry.dispose(); m.material.uniforms.map.value.dispose(); m.material.dispose(); } this.things = []; if (this.map) this.map.dispose(); this.map = null; this.dressed = null; }
  // how the page has the room on this screen: a point of its picture in the band's own pixels
  page(B) { const s = cv.width / cam.viewW; return { s, x: px => (px - (cam.x - cam.viewW / 2)) * s, y: py => (py - cam.T) * s - B.y0 }; }
  // each frame: where the night is (the page slides it a little behind the glass: bandsT, spike/layers/layers.js), and how soft what is far off is. e: how near the lens is to seeing as the page does
  set(e) { const R = this.R, LY = window.LayerTest, live = LY && LY.live, on = live && LY.parallax && !(typeof reduceMotion !== 'undefined' && reduceMotion), sl = on ? cl(+LY.slide || 0, 0, 1) : 0, pu = on ? cl(+LY.push || 0, 0, 1) : 0, k = 1 - .6 * sl, r = cl(Math.pow(cam.viewW / 700, .28 * pu), .4, 1.6), tx = cam.x - r * (520 + k * (cam.x - 520)), ty = this.base * (1 - r), out = DW + 70, a = this.sky.geometry.attributes.position, p = [[-.5, 1.8], [1.5, 1.8], [1.5, -.8], [-.5, -.8]];
    p.forEach(([u, v], i) => a.setXYZ(i, ...onto(r * (R.x0 + R.w * u) + tx, r * (R.y0 + R.h * v) + ty, out))); a.needsUpdate = true; const far = live && LY.focus && e > 0 && LY.info ? LY.info().softCopies : null, f = far ? (far[1] ? 1 : far[0] ? .15 : 0) * cl(+LY.focusK || 0, 0, 1) : 0;   // (how much of the far wall's softness the page is laying on at this width of view)
    this.sky.material.uniforms.soft.value = .2 + 1.9 * f * e; this.wall.material.uniforms.soft.value = 1.9 * f * e; }
  depth(r, c, mat) { this.solid.overrideMaterial = mat; try { r.render(this.solid, c); } finally { this.solid.overrideMaterial = null; } }
  free() { this.strip(); for (const m of [this.sky, this.wall, this.floor, this.top]) if (m) { m.geometry.dispose(); if (m === this.sky) m.material.uniforms.map.value.dispose(); m.material.dispose(); } this.solid.traverse(m => { if (m.geometry) m.geometry.dispose(); }); }
}
// A lens whose picture lies flat along the glass wherever it stands (as a view camera's does), so what is upright stays upright. A: the point it is set on,
// drawn at M (pixels) and S pixels to a unit; near: 1 over how far off it is; u: which way it is from there, to a unit of that. With near at nothing and u at
// -PSX, PSY it sees as the page does.
export function crane(c, { A, M, S: sz, near, u }, w, h) { const D = 1 / Math.max(near, 1 / 150000), e = [A[0] + D * u[0], A[1] + D * u[1], A[2] - D], f = sz * D, cx = M[0] - f * u[0], cy = M[1] - f * u[1], n = Math.max(1.5, D - 1200), z = D + 2400;
  c.matrixAutoUpdate = false; c.position.set(...e); c.matrix.set(-1, 0, 0, e[0], 0, 1, 0, e[1], 0, 0, -1, e[2], 0, 0, 0, 1); c.matrixWorld.copy(c.matrix); c.matrixWorldInverse.copy(c.matrix).invert();
  c.projectionMatrix.set(2 * f / w, 0, 1 - 2 * cx / w, 0, 0, 2 * f / h, 2 * cy / h - 1, 0, 0, 0, -(z + n) / (z - n), -2 * z * n / (z - n), 0, 0, -1, 0); c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); c.near = n; c.far = z; c.shift = { f, cx, cy, D }; return c; }
