// A place as the page paints it, made a place to be in: its picture laid back on its own walls, floor and ceiling, with each piece of what stands in it
// stood up where the fight has it. The page looks at everything from over it, a thing a unit further off drawn PSX to the right and PSY up; so a wall or a
// floor is lit by the picture at the place where the page would have drawn it, and a lens that ends by seeing as the page does (crane) ends on the page's
// own picture. The films that hand over to a fight end so: the swing in at Hallowell's gap (hang.js), and the others by home.js.
// What it takes of the page is its drawing alone (sk_ui.js, render): nothing here writes to the game.
import * as THREE from 'three';
import { raw } from './set.js';
import { cl } from './shape.js';
/* global S, PSX, PSY, GB, RC, LINE_REAR, EnvLook, EnvProps, cam, cv, camTarget, reduceMotion, SCENE_FINISH, SCENE_WORLD, TABLE_COL, STONE */
/* global drawRoom, drawSky, drawFloor, drawSpills, drawLampPools, drawStains, drawRestingShards, drawEnvShadows, envItems, drawEnvItem, drawItem, drawTable, drawDebrisPiece, drawFighterItem */
/* global ctx:writable */
const lend = (c, fn) => { const o = ctx; ctx = c; try { fn(); } finally { ctx = o; } };   // eslint-disable-line no-global-assign
const still = () => typeof reduceMotion !== 'undefined' && reduceMotion;
// A PLACE: walls: its flat parts, far ones first, each four corners [x, height, depth] round it (r: the stretch of it there is a picture for); soft: is it far
// enough off for the page to have it out of focus; top: the ceiling's height, and the rows of the picture that are its coffers (from, to, how deep that is);
// night: what is out past its glass, as the page keeps it apart (BANDS, spike/layers/layers.js: its rectangle, and where the camera stands for it as painted);
// up: how much of the picture's top the page draws on up over it, again and again (upTile); moves: it is painted anew each picture; hold: what in it stands before what is past it
const up = (d, h0, h1, x0, x1, o) => Object.assign({ q: [[x0, h0, d], [x1, h0, d], [x1, h1, d], [x0, h1, d]] }, o), flat = (h, d0, d1, x0, x1, o) => Object.assign({ q: [[x0, h, d0], [x1, h, d0], [x1, h, d1], [x0, h, d1]] }, o);
const high = (r, d) => GB - d * PSY - r.y0, near = (r, h) => (GB - h - r.y1) / PSY, wide = (r, d) => [r.x0 - d * PSX, r.x1 - d * PSX];
const room = (d, r) => { const w = wide(r, d), n = near(r, 0); return [up(d, 0, high(r, d), ...w, { soft: 1 }), { q: [[r.x0 - n * PSX, 0, n], [r.x1 - n * PSX, 0, n], [w[1], 0, d], [w[0], 0, d]] }]; };
// (the solid station's pit runs further back than the painted one's: station.js)
// (the crates on the line's far side stand up off the deck: each has its own upright and its own top)
const stacks = () => EnvProps.CARGO.flatMap(([c, back, y, w, h]) => { const x = 914 - c * 316 - back; return [up(168, y, y + h, x - w / 2, x + w / 2), flat(y + h, 168, 182, x - w / 2, x + w / 2)]; });
const pit = () => { const E = EnvLook.S.station; return E.round && E.round() ? -260 : 178; };
export const PLACES = {
  office: { blur: 1.9, up: 50, walls: r => room(236, r), top: [271, 10, -90, 180], night: () => { const N = EnvLook.S.office.win(); return { x0: N.x0 - N.m.l, y0: N.y0 - N.m.t, w: N.x1 - N.x0 + N.m.l, h: N.y1 - N.y0 + N.m.t + N.m.b, at: [520, N.y1 - 30], d: 306 }; }, hold: [up(236, 0, 26, -900, 1600), up(236, 253, 900, -900, 1600), up(236, 0, 900, -900, 604), flat(0, -600, 236, -900, 1600)] },
  lobby: { blur: 1.1, up: 66, walls: r => room(236, r), top: [251, 42, -90, 264], night: () => { const { a: A, m: M } = EnvLook.S.lobby.wins(); return { x0: A.x0 - M.x, y0: A.y0 - M.t, w: A.x1 - A.x0 + 2 * M.x, h: A.y1 - A.y0 + M.t + M.b, at: [500, A.y0 + (A.y1 - A.y0) * .6], d: 306 }; } },
  // the ballroom, for now as its grey walls are: the long wall and the floor (envx/env_ballroom.js). solid: the room itself stands behind its picture till the lens is the page's (ball.js, behind). over: how much
  // more of it to paint over the top of the page's view (who stands at the head of the stair)
  ballroom: { solid: 1, over: 180, walls: r => room(400, r) },
  // the car on the line: the wall going by, the bed under it all, the deck, and the car's near side
  tunnel: { moves: 1, walls: r => [up(250, -40, high(r, 250), ...wide(r, 250), { soft: 1 }), flat(-40, -260, 250, r.x0 - 60, r.x1 + 60), flat(0, 0, 186, LINE_REAR, 1160), ...stacks(), up(0, -40, 0, LINE_REAR, 1160)] },
  // the deep station: its wall, the pit the engine is in, the platform, the lower floor before it
  station: { walls: r => [up(286, -44, high(r, 286), ...wide(r, 286), { soft: 1 }), flat(-44, 186, 286, pit(), 706), flat(0, 186, 286, r.x0 - 60, pit()), flat(0, 186, 286, 706, r.x1), flat(-22, -260, 8, r.x0, r.x1 + 60), flat(0, 8, 186, r.x0 - 40, r.x1)], fore: 112 },
};
const VS = `precision highp float;in vec3 position;in vec2 uv;in float gain;uniform mat4 viewMatrix,projectionMatrix;out vec2 q;out float g;void main(){q=uv;g=gain;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
// a surface with its part of a picture on it (soft: how far out of the lens's focus it is, in halvings of the picture)
const FS = `precision highp float;in vec2 q;in float g;out vec4 o;uniform sampler2D map;uniform float soft,show;void main(){vec4 c=texture(map,q,soft);o=vec4(c.rgb*g,c.a)*show;}`;
// a thing that stands in it, painted once on black and once on grey (the picture's two halves): what the two have in common is its own light, what they
// do not is how much of what is behind it shows through
const PIECE = `precision highp float;in vec2 q;in float g;uniform sampler2D map;uniform float soft;vec4 piece(){vec2 e=.5/vec2(textureSize(map,0)),u=clamp(q,e,1.-e);vec3 a=texture(map,vec2(min(u.x*.5,.5-e.x),u.y)).rgb,b=texture(map,vec2(max(.5+u.x*.5,.5+e.x),u.y)).rgb;return vec4(a*g,clamp(1.-dot(b-a,vec3(1./3.))/.502,0.,1.));}`;
const FP = PIECE + `out vec4 o;void main(){o=piece();}`, FZ = PIECE + `layout(location=0) out vec4 a;layout(location=1) out vec4 b;void main(){if(piece().a<.6)discard;a=vec4(0.);b=vec4(0.);}`;
const canvas = (w, h, o) => { const c = document.createElement('canvas'); c.width = Math.max(2, Math.ceil(w)); c.height = Math.max(2, Math.ceil(h)); c.g = c.getContext('2d', o); return c; };
const picture = (c, soft) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.premultiplyAlpha = true; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = !!soft; t.minFilter = soft ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.magFilter = THREE.LinearFilter; if (soft) t.anisotropy = 4; return t; };
let MINI = null;   // where a thing is painted small, to see how much of the picture it takes
const blend = { transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
export class Page {
  // key: the place; at: where a place of the page's (x, height, depth) is in the scene it is wanted in; R, F: which way in that is the page's right, and which way is away from us
  constructor(key, at, R = [1, 0, 0], F = [0, 0, -1]) { this.key = key; this.o = PLACES[key]; this.at = at; this.R = R; this.F = F; this.scene = new THREE.Scene(); this.solid = new THREE.Scene(); this.zs = new THREE.Scene(); this.parts = []; this.things = []; this.dressed = null; this.show = { value: 1 }; this.left = this.o.night ? [() => this.dark()] : [];
    for (const { q } of this.o.hold || []) this.plate(q); }
  onto(px, py, d) { return this.at(px - d * PSX, GB - d * PSY - py, d); }
  plate(q) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(q.flatMap(p => this.at(...p)), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const m = new THREE.Mesh(g); m.frustumCulled = false; this.solid.add(m); }
  // quads: [four corners in the scene, their places in the picture (0 to 1), how bright]
  sheet(Q, map, order, o = {}) { const P = [], U = [], G = [], I = []; for (const [p, u, g = 1] of Q) { const n = P.length / 3; for (let i = 0; i < 4; i++) { P.push(...p[i]); U.push(...u[i]); G.push(g); } I.push(n, n + 1, n + 2, n, n + 2, n + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('gain', new THREE.Float32BufferAttribute(G, 1)); g.setIndex(I); const u = { map: { value: map }, soft: { value: o.soft || 0 }, show: this.show };
    const m = new THREE.Mesh(g, raw(VS, o.fs || FS, u, Object.assign({ side: o.side ?? THREE.DoubleSide }, blend))); m.frustumCulled = false; m.renderOrder = order; this.scene.add(m); if (o.fs) { m.z = new THREE.Mesh(g, raw(VS, FZ, u, { side: THREE.DoubleSide })); m.z.frustumCulled = false; this.zs.add(m.z); } return m; }
  // the night in the glass: the page's own far band of it, a way out past the wall
  dark() { const N = this.N = this.o.night(), k = 1.5, w = Math.min(N.w, 640), c = canvas(w * k, N.h * k); N.w = w; c.g.setTransform(k, 0, 0, k, -N.x0 * k, -N.y0 * k); EnvLook.S[this.key].paint(c.g, 'far'); const o = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]]; this.sky = this.sheet([[o, [[-.5, -.8], [1.5, -.8], [1.5, 1.8], [-.5, 1.8]]]], picture(c, true), 0, { soft: .2 }); }
  // the place as it is now, for the view the page has of it (v: more of it to each side). skip: who is drawn otherwise
  dress(skip = [], more = 170) { if (this.dressed === (S.cut || S.story)) return false; this.strip(); while (this.left.length) this.left.shift()(); this.dressed = S.cut || S.story; const vh = cam.viewW * cv.height / cv.width, T = camTarget(), r = this.r = { x0: Math.floor(cam.x - cam.viewW / 2 - more), x1: Math.ceil(cam.x + cam.viewW / 2 + more), y0: Math.floor(this.o.up ? RC.y0 : Math.max(-420, Math.min(0, T + vh * .09) - (this.o.over || 0))), y1: Math.ceil(Math.min(700, Math.max(600, T + vh * .92))) };
    r.w = r.x1 - r.x0; r.h = r.y1 - r.y0; this.sc = Math.min(2.2, Math.sqrt((this.o.moves ? 1.1e6 : 3.4e6) / (r.w * r.h))); this.cv = canvas(r.w * this.sc, r.h * this.sc); this.paint(); this.map = picture(this.cv, !this.o.moves);
    const pic = ([x, h, d]) => [x + d * PSX, GB - h - d * PSY], uv = ([px, py]) => [(px - r.x0) / r.w, 1 - (py - r.y0) / r.h]; this.soft = [];
    this.o.walls(r).forEach((w, i) => { const m = this.sheet([[w.q.map(p => this.at(...p)), w.q.map(p => uv(pic(p)))]], this.map, 1 + i); this.parts.push(m); if (w.soft) this.soft.push(m); });
    if (this.o.up) { const n = this.o.up, d = this.o.walls(r)[0].q[0][2], [a, b] = wide(r, d), C = []; for (let i = 1, y = r.y0; y > T - 80 && i < 20; i++, y -= n) { const h = v => GB - d * PSY - v; C.push([[this.at(a, h(y), d), this.at(b, h(y), d), this.at(b, h(y - n), d), this.at(a, h(y - n), d)], [uv([r.x0, r.y0 + n]), uv([r.x1, r.y0 + n]), uv([r.x1, r.y0]), uv([r.x0, r.y0])], 1 - .35 * Math.min(1, (i - .5) / 6)]); } if (C.length) { const m = this.sheet(C, this.map, 1); this.parts.push(m); this.soft.push(m); } }
    // (the coffers, seen from under: from over it, as the page looks, there is no ceiling to see)
    if (this.o.top) { const [h, y0, y1, deep] = this.o.top, d = this.o.walls(r)[0].q[0][2], [a, b] = wide(r, d), C = []; for (let i = 0; i < 6; i++) { const f = d - i * deep; C.push([[this.at(a, h, f), this.at(b, h, f), this.at(b, h, f - deep), this.at(a, h, f - deep)], [uv([r.x0, y0]), uv([r.x1, y0]), uv([r.x1, y1]), uv([r.x0, y1])], .9]); } this.parts.push(this.sheet(C, this.map, 8, { side: THREE.FrontSide })); }
    this.furnish(skip); return true; }
  // (is it standing solid behind the fight, stand.js? then it is seen so here, and its picture comes up over it only as the lens comes to the page's view)
  round() { const E = EnvLook.S[this.key]; return !!(E.round && E.round()); }
  // its picture: the page's own drawing of it, and what lies on its floor
  paint() { const { r, sc } = this, c = this.cv, g = c.g; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, c.width, c.height); g.setTransform(sc, 0, 0, sc, -r.x0 * sc, -r.y0 * sc); g.imageSmoothingQuality = 'high';
    lend(g, () => { if (S.arena.indoor) drawRoom(r.x0, r.y0, r.w, r.h); else { drawSky(r.x0, r.y0, r.w, r.h); drawFloor(); } drawSpills(); drawLampPools(); drawStains(); drawRestingShards(); drawEnvShadows(); }); }
  // everything that stands in it, as the page would have drawn it (render, sk_ui.js), far to near
  furnish(skip) { const L = []; envItems(L); if (S.table && S.table.on && S.table.state !== 'broken') L.push({ d: S.table.dep, tb: 1 }); for (const p of S.debris) if (!p.taken) L.push({ d: p.dep, sg: p, col: p.col || TABLE_COL }); for (const p of S.rubble) if (!p.taken) L.push({ d: p.dep, sg: p, col: STONE }); for (const it of S.items) L.push({ d: it.dep, item: it });
    for (const f of S.F) if (!f.gone && !f.hidden && !skip.includes(f)) L.push({ d: f.dep, f }); L.sort((a, b) => b.d - a.d); if (this.o.fore && EnvLook.S[this.key].fore && !this.round()) L.push({ d: this.o.fore, fore: 1 });
    const draw = it => { if (it.f) { ctx.save(); ctx.translate(it.f.dep * PSX, -it.f.dep * PSY); drawFighterItem(it.f, () => {}); ctx.restore(); } else if (it.fore) { ctx.save(); EnvLook.S[this.key].fore(ctx); ctx.restore(); } else if (it.item) drawItem(it.item); else if (it.tb) drawTable(); else if (!drawEnvItem(it)) drawDebrisPiece(it.sg, it.d, it.col); }; L.forEach((it, i) => this.stand(it.d, () => draw(it), 10 + i)); }
  stand(d, draw, order) { const r = this.r, k = .25, w = Math.ceil(r.w * k), h = Math.ceil(r.h * k); if (!MINI || MINI.width !== w || MINI.height !== h) MINI = canvas(w, h, { willReadFrequently: true }); const m = MINI.g; m.setTransform(1, 0, 0, 1, 0, 0); m.clearRect(0, 0, w, h); m.save(); m.setTransform(k, 0, 0, k, -r.x0 * k, -r.y0 * k); lend(m, draw); m.restore();
    const D = m.getImageData(0, 0, w, h).data; let a = w, b = -1, y0 = h, y1 = -1; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (D[(y * w + x) * 4 + 3] > 3) { if (x < a) a = x; if (x > b) b = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } if (b < 0) return;
    const X0 = r.x0 + (a - 1) / k, X1 = r.x0 + (b + 2) / k, Y0 = r.y0 + (y0 - 1) / k, Y1 = r.y0 + (y1 + 2) / k, sc = Math.min(2, Math.max(1.4, this.sc)), pw = Math.ceil((X1 - X0) * sc), ph = Math.ceil((Y1 - Y0) * sc), c = canvas(pw * 2, ph), g = c.g; g.fillStyle = '#000'; g.fillRect(0, 0, pw, ph); g.fillStyle = '#808080'; g.fillRect(pw, 0, pw, ph);
    for (const i of [0, 1]) { g.save(); g.beginPath(); g.rect(i * pw, 0, pw, ph); g.clip(); g.setTransform(pw / (X1 - X0), 0, 0, ph / (Y1 - Y0), i * pw - X0 * pw / (X1 - X0), -Y0 * ph / (Y1 - Y0)); lend(g, draw); g.restore(); }
    this.things.push(this.sheet([[[this.onto(X0, Y1, d), this.onto(X1, Y1, d), this.onto(X1, Y0, d), this.onto(X0, Y0, d)], [[0, 0], [1, 0], [1, 1], [0, 1]]]], picture(c, false), order, { fs: FP })); }
  drop(m, own) { this.scene.remove(m); m.geometry.dispose(); if (own) m.material.uniforms.map.value.dispose(); if (m.z) { this.zs.remove(m.z); m.z.material.dispose(); } m.material.dispose(); }
  strip() { for (const m of this.things) this.drop(m, true); for (const m of this.parts) this.drop(m, false); this.things = []; this.parts = []; if (this.map) this.map.dispose(); this.map = null; this.dressed = null; }
  // how the page has it on this screen: a point of its picture in the band's own pixels (B: hang.js)
  view(B) { const s = cv.width / cam.viewW; return { s, x: px => (px - (cam.x - cam.viewW / 2)) * s, y: py => (py - cam.T) * s - B.y0 }; }
  // each picture: its own moving parts; where the night is (the page slides it a little behind the glass: bandsT, spike/layers/layers.js); and how soft what is
  // far off is, which is as much as the page is laying on at this width of view. e: how near the lens is to seeing as the page does
  set(e) { const LY = window.LayerTest, live = LY && LY.live, on = live && LY.parallax && !still(); this.show.value = this.round() || this.o.solid ? cl((e - .60) / .37, 0, 1) : 1; if (this.o.moves) { this.paint(); this.map.needsUpdate = true; }
    const far = live && LY.focus && e > 0 && LY.info ? LY.info().softCopies : null, f = far ? (far[1] ? 1 : far[0] ? .15 : 0) * cl(+LY.focusK || 0, 0, 1) : 0; for (const m of this.soft) m.material.uniforms.soft.value = (this.o.blur || .8) * f * e;
    if (this.sky) { const N = this.N, sl = on ? cl(+LY.slide || 0, 0, 1) : 0, pu = on ? cl(+LY.push || 0, 0, 1) : 0, k = 1 - .6 * sl, r = cl(Math.pow(cam.viewW / 700, .28 * pu), .4, 1.6), tx = cam.x - r * (N.at[0] + k * (cam.x - N.at[0])), ty = N.at[1] * (1 - r), a = this.sky.geometry.attributes.position; [[-.5, 1.8], [1.5, 1.8], [1.5, -.8], [-.5, -.8]].forEach(([u, v], i) => a.setXYZ(i, ...this.onto(r * (N.x0 + N.w * u) + tx, r * (N.y0 + N.h * v) + ty, N.d))); a.needsUpdate = true; this.sky.material.uniforms.soft.value = .2 + 1.9 * f * e; } }
  // what of it stands before the people, and before what is past its walls
  depth(r, c, mat) { this.solid.overrideMaterial = mat; try { r.render(this.solid, c); } finally { this.solid.overrideMaterial = null; } r.render(this.zs, c); }
  // the page's own bloom and dark edges there (sceneFinish, sk_scene_glue.js)
  finish() { const F = SCENE_FINISH[SCENE_WORLD[this.key]] || { glow: .3, edges: .5 }; return { glow: F.glow, finish: { edges: F.edges, edgeCol: F.edgeCol, streak: F.streak || 0 } }; }
  free() { this.strip(); if (this.sky) this.drop(this.sky, true); this.solid.traverse(m => { if (m.geometry) m.geometry.dispose(); }); } }
// A lens whose picture lies flat along the far wall wherever it stands (as a view camera's does), so what is upright stays upright. A: the point it is set on,
// drawn at M (pixels) and S pixels to a unit; near: 1 over how far off it is; u: which way it is from there, to the page's right and up, to a unit of that. With near
// at nothing and u at PSX, PSY it sees as the page does. R, F: the page's right, and away from us
export function crane(c, { A, M, S: sz, near: n0, u }, w, h, R = [1, 0, 0], F = [0, 0, -1]) { const D = 1 / Math.max(n0, 1 / 150000), e = [0, 1, 2].map(i => A[i] + D * (u[0] * R[i] + (i === 1 ? u[1] : 0) - F[i])), f = sz * D, cx = M[0] + f * u[0], cy = M[1] - f * u[1], n = Math.max(1.5, D - 1200), z = D + 2400;
  c.matrixAutoUpdate = false; c.position.set(...e); c.matrix.set(R[0], 0, -F[0], e[0], R[1], 1, -F[1], e[1], R[2], 0, -F[2], e[2], 0, 0, 0, 1); c.matrixWorld.copy(c.matrix); c.matrixWorldInverse.copy(c.matrix).invert();
  c.projectionMatrix.set(2 * f / w, 0, 1 - 2 * cx / w, 0, 0, 2 * f / h, 2 * cy / h - 1, 0, 0, 0, -(z + n) / (z - n), -2 * z * n / (z - n), 0, 0, -1, 0); c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); c.near = n; c.far = z; c.shift = { f, cx, cy, D }; return c; }
// Where that lens is on its way from o to the page's view, e of the way. o: M, S, near, u as crane has them; A: what it is set on, as the page has it (x, height, depth)
export function toward(pg, B, A, o, e) { const v = pg.view(B), l = (a, b) => a + (b - a) * e; return { A: pg.at(...A), M: [l(o.M[0], v.x(A[0] + A[2] * PSX)), l(o.M[1], v.y(GB - A[1] - A[2] * PSY))], S: o.S * Math.pow(v.s / o.S, e), near: o.near * (1 - e), u: [l(o.u[0], PSX), l(o.u[1], PSY)] }; }
// the page draws its people from straight in front, though it sees the place they are in from over it: so as the lens comes to see as the page does, each
// is leaned back in it by as much, about the plane he stands in (k: how far; ink.js, lean). e: one of the cast
export function lean(e, c, u, k, mats) { const z = e.chest.clone().applyMatrix4(c.matrixWorldInverse).z; for (const m of mats || e.f.mats) m.uniforms.lean.value.set(k * u[0], k * u[1], z); if (k > 0 && !e.leant) { e.leant = 1; const I = c.matrixWorldInverse, W2 = c.matrixWorld; for (const q of e.eyes) { const p = q.p.applyMatrix4(I), d = p.z - z; p.x += k * u[0] * d; p.y += k * u[1] * d; p.applyMatrix4(W2); } } }
// the dark of someone on the floor under him, the fainter the higher he is over it. y: the floor
export function under(G, e, y = 0, R = [1, 0, 0], F = [0, 0, -1], dark = .5) { const { c, px } = G, V3 = (...a) => new THREE.Vector3(...a), f = e.foot, h = Math.min(f[0].y, f[1].y) - y, t = cl(h / 70, 0, 1), a = dark * (1 - t * t * (3 - 2 * t)); if (a <= .01) return; const m = f[0].clone().add(f[1]).multiplyScalar(.5).lerp(e.pel, .4); m.y = y; const o = px(m), x = px(m.clone().addScaledVector(V3(...R), 30)), z = px(m.clone().addScaledVector(V3(...F), 15)); if (!o.on || !x.on || !z.on) return; c.save(); c.transform(x.x - o.x, x.y - o.y, z.x - o.x, z.y - o.y, o.x, o.y); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(6,3,8,${a.toFixed(3)})`); g.addColorStop(.5, `rgba(6,3,8,${(a * .7).toFixed(3)})`); g.addColorStop(1, 'rgba(6,3,8,0)'); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }
