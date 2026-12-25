// The train, filmed in the round: the stop under the bistro, the line, the deep station (sk_under.js says which shot is up: UFILM.view, its name,
// since when, how long it is to be; sk_underui.js lays the picture over the page). The places are solid (station.js, line.js), the train and what
// is on it are inked with the people (train.js), and everyone is as the game has him: posed by his own drawing, then stood in the room, so what
// is filmed is what is happening. Without WebGL none of this is drawn, and the side-on picture that runs under it is what is seen.
// The world is the game's: x its x, y up from the platform (GB), z toward us (minus its depth). Nothing here writes to the game.
import * as THREE from 'three';
import { inkOf } from './figs.js';
import { MAXW, MAXH } from './ink.js';
import { cl, lerp, ease } from './shape.js';
import { Station, WALL } from './station.js';
import { Train3 } from './train.js';
import * as FX from './smoke.js';
/* global S, hero, GB, reduceMotion, drawFighter, UFILM, acc, DT */
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), rnd = i => { const h = Math.sin(i * 127.1 + 3.7) * 43758.5453; return h - Math.floor(h); }, mixA = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const PEL = 0, CHE = 1, HEAD = 2;
export const film = { shot: null, n: 0, ms: 0, fine: 1, auto: true, slow: 0, was: 0, cam: null, at: null };
const SET = { st: null, end: null, tr: null };
// what is standing for the scene that is on
function station() { const end = S.stationEnd === 'lantern' ? 'lantern' : 'tower'; if (SET.st && SET.end !== end) { SET.st.free(); SET.st = null; } if (!SET.st) { SET.st = new Station(inkOf(), end); SET.end = end; } return SET.st; }
const train = () => SET.tr || (SET.tr = new Train3());
// ---------- who is in it ----------
// each as his own drawing poses him (game.js: T3.pose collects them), then stood where he is: x and z in the room, up by the height of his feet
const LAG = new WeakMap();
function cast(T3, who, into, off) { const out = []; for (const F of who) { const h = F.hidden, L = T3.pose = []; try { if (h) F.hidden = false; drawFighter(F); } finally { F.hidden = h; T3.pose = null; } const e = L[L.length - 1]; if (!e) continue; const { f, gy } = e, p = F.p[PEL];
    // (the game steps 120 times a second, and slowed fewer than one of them falls to a picture: he is moved on from where he was by the part of a step gone)
    let l = LAG.get(F); if (!l || l.t !== S.t) { const n = { t: S.t, x: p.x, y: p.y, d: F.dep }; n.was = l && S.t - l.t < .05 ? l : null; if (n.was) n.was.was = null; LAG.set(F, l = n); } const w = l.was, u = w ? cl((S.t - DT + acc - w.t) / (l.t - w.t || 1), 0, 1) - 1 : 0, dx = w ? (l.x - w.x) * u : 0, dy = w ? (l.y - w.y) * u : 0, dz = w ? -(l.d - w.d) * u : 0;
    const R = f.root; R.matrix.makeTranslation(dx, GB - gy - dy, -F.dep + dz + (into ? into(F) : 0)); R.matrix.elements[12] += off && off.F === F ? off.x : 0; R.matrixWorldNeedsUpdate = true; f.scene.updateMatrixWorld(true); f.tip = 1; const at = q => V3(...f.W(q)).applyMatrix4(R.matrix), on = q => V3(...q).applyMatrix4(R.matrix), j = f.j3;
    out.push({ F, f, chest: at(j.C), pel: at(j.P), head: at(j.head.p), eyes: f.eyes.map(q => ({ p: on(q.p), n: q.n })), at }); } return out; }
const where = (T, k) => { const w = SET.tw; if (!w || w.t !== S.t) { SET.tw = { t: S.t, x: T.x, was: w && S.t - w.t < .05 ? { t: w.t, x: w.x } : null }; } const l = SET.tw, u = l.was ? cl((S.t - DT + acc - l.was.t) / (l.t - l.was.t || 1), 0, 1) - 1 : 0; void k; return l.was ? (l.x - l.was.x) * u : 0; };
// (before she comes out of the deep station's bore the game only has her light grow in it: here she is on her way down it, at the speed she comes out)
const run = T => (S.story.key === 'deep' && !S.wreck && !T.v && S.boreLight < 1 && S.cut ? -(1 - S.boreLight) * 1.1 * 520 : 0);
// ---------- the shots ----------
// each is given t (how long it has been up), d (how long it is to be), what is there (R: him, the train, who else), and says where the lens is
// (p), what it looks at (t), how far it leans (roll, radians), how wide it is across the narrow side of the picture (fov), who is in it (who) and
// the light's part (amb, fog, more lamps)
const at = (a, b, k) => mixA(a, b, ease(k));
const SHOTS = {
  // ----- the stop under the bistro -----
  // the lift's doors, from low on the mosaic: a line of white, then him in it
  doors(t, d, R) { const u = t / d; return { p: at([34, 18, -120], [44, 26, -146], u), t: at([62, 84, -290], [63, 80, -290], u), fov: 50, who: [R.K], focus: [62, 70, -300], roll: .03 }; },
  // out toward the lens, and the fire comes down the shaft behind him; he does not look round
  blast(t, d, R) { const h = R.him, x = h.pel.x, z = h.pel.z, k = ease(t / .7); return { p: [lerp(x + 74, x + 108, k), lerp(34, 24, k), lerp(z + 92, z + 66, k)], t: [x - 10, 84, z - 14], fov: 54, roll: -.06, who: [R.K], shake: S.liftBurn != null ? 6 * Math.exp(-(R.t - S.liftBurn) * 3) : .3 }; },
  // the family's railway: the whole of it, from over the sidings
  reveal(t, d, R) { const u = ease(t / d); return { p: at([150, 214, 128], [262, 128, 34], u), t: at([300, 96, -240], [392, 84, -240], u), fov: 70, who: [R.K], zR: 1500, amb: [.16, .18, .20], sky: [.10, .12, .14] }; },
  // down the deck to us, the lift burning at the other end of it
  deck(t, d, R) { const h = R.him; return { p: [R.T.x - 250, 30 + 12 * t / d, -214], t: [h.pel.x - 60, 86, -242], fov: 50, who: [R.K] }; },
  // her lamp, from inside the bore she is to go into
  lamp(t, d, R) { const u = t / d; return { p: [R.T.x + 190 - 26 * u, 10, -258], t: [R.T.x - 20, 78, -234], fov: 56, who: [R.K], roll: .04, zR: 900 }; },
  // she pulls out past the lens, with him on her
  leave(t, d, R) { return { p: [404, 26, -128], t: [lerp(R.T.x - 150, R.him.pel.x + 10, ease(t / 1.7)), 88, -236], fov: 62, who: [R.K], zR: 900, shake: .8 }; },
  // and away down the bore, him against the light of her cab
  away(t, d, R) { const u = t / d; return { p: [R.him.pel.x - lerp(150, 120, u), 58, -212], t: [R.him.pel.x + 60, 84, -238], fov: 54, who: [R.K], zR: 900, shake: 1 }; },
  // ----- the deep station -----
  // between the rails, low, looking up the bore: her light far down it, then all of her
  rails(t, d, R) { const x = R.T.x, k = cl((x - 150) / 250, 0, 1); return { p: [462, -27, -240], t: [100, lerp(26, 50, k), -236], fov: 52, who: [R.K], focus: [Math.min(x, 420), 40, -236], zR: 1300, shake: .5 + 5 * k * k, roll: -.03 * k }; },
  // the end of the line in his eyes
  sees(t, d, R) { const h = R.him; return { p: [h.head.x + 27 - 8 * t, h.head.y - 13, h.head.z + 37], t: [h.head.x - 2, h.head.y - 3, h.head.z - 2], fov: 62, who: [R.K], shake: 2.2, roll: .06 }; },
  // the leap: from the platform's edge, the train going by behind him
  leap(t, d, R) { const h = R.him, u = cl(t / .5, 0, 1); return { p: [302 + 26 * u, 5, -156 + 20 * u], t: [h.chest.x + 8, h.chest.y - 10, h.chest.z + 4], fov: 80, who: [R.K], shake: 1.6, roll: lerp(.08, -.05, u), zR: 900 }; },
  // the engine through the stop and into the camp, from inside it
  crash(t, d, R) { const s = R.w; return { p: [716, 8, -168], t: [lerp(588, 612, ease(s * 3)), 48, -232], fov: 74, who: [R.K], focus: [620, 60, -230], zR: 900, shake: s > 0 ? 9 * Math.exp(-s * 5) : 1.5, roll: s > 0 ? .10 * Math.exp(-s * 6) : 0 }; },
  // down on the mosaic, sliding, what he got off burning behind him
  land(t, d, R) { const h = R.him, u = ease(t / 1.2); return { p: [h.pel.x - 62 + 10 * u, 16 + 8 * u, -12 - 6 * u], t: [h.pel.x + 30, 52 + 16 * u, h.pel.z - 26], fov: 62, who: [R.K], zR: 900, shake: 3.4 * Math.exp(-t * 3) }; },
  // what comes out of the smoke
  smoke(t, d, R) { const X = R.X || R.him, u = ease(t / d); return { p: [lerp(618, 560, u), 12, lerp(4, 22, u)], t: [X.chest.x - 2, X.chest.y + 6, X.chest.z], fov: 54, who: [X.F], zR: 800, roll: -.03, amb: [.14, .15, .16] }; },
  // and what comes out of the dark over it
  pack(t, d, R) { const h = R.him, u = t / d; return { p: [h.pel.x - 128 + 8 * u, 96, h.pel.z + 92], t: [596, 82, -104], fov: 66, amb: [.14, .15, .16], who: [R.K, ...R.foes], focus: [560, 60, -100], zR: 700 }; },
  say1(t, d, R) { const X = R.X || R.him; return { p: [X.head.x - 84 + 5 * t, 54, X.head.z + 122], t: [X.head.x + 14, X.head.y - 24, X.head.z], fov: 56, amb: [.14, .15, .16], who: [X.F, ...R.foes.filter(f => f.beast === 'goblin')], roll: -.04 }; },
  say2(t, d, R) { const h = R.him; return { p: [h.head.x + 66 - 4 * t, h.head.y - 12, h.head.z + 30], t: [h.head.x, h.head.y - 5, h.head.z], fov: 42, who: [R.K], roll: .03 }; },
  say3(t, d, R) { const X = R.X || R.him; return { p: [X.head.x - 62 + 5 * t, X.head.y - 30, X.head.z + 66], t: [X.head.x + 9, X.head.y - 7, X.head.z], fov: 50, amb: [.14, .15, .16], who: [X.F], roll: .05 }; },
  // into the cage, and up out of it, the wreck going down under him
  cage(t, d, R) { const u = ease(t / d); return { p: at([664, 40, -96], [690, 52, -120], u), t: [774, 84, -230], fov: 52, who: [R.K], zR: 700 }; },
  rise(t, d, R) { const y = S.liftY || 0; return { p: [838, 132 + y * .96, -178], t: [lerp(760, 700, ease(t / 2)), lerp(96, 40, ease(t / 2)) + y * .80, -228], fov: 62, who: [R.K], zR: 1300 }; },
};
export const names = Object.keys(SHOTS);
export { SHOTS };
const CAM = new THREE.PerspectiveCamera(50, 1, 4, 6000);
function lens(q, asp, t) { const E = q, c = CAM, P = V3(...E.p), T = V3(...E.t), k = reduceMotion ? 0 : (q.shake || 0) * .004 * P.distanceTo(T), n = (f, a) => (Math.sin(t * f + a) + .6 * Math.sin(t * f * 1.73 + a * 2.1)) * k; T.x += n(23, 1); T.y += n(27, 2); T.z += n(25, 3); c.position.copy(P); c.up.set(0, 1, 0); if (E.up) c.up.set(...E.up); c.lookAt(T); if (E.roll) c.rotateZ(E.roll); const a = E.fov * Math.PI / 180; c.fov = asp < 1 ? 2 * Math.atan(Math.tan(a / 2) / asp) * 180 / Math.PI : E.wide || E.fov; c.fov = Math.min(c.fov, 118); c.aspect = asp; c.near = 4; c.far = 5000; c.updateProjectionMatrix(); c.updateMatrixWorld(true); return c; }
// ---------- the picture ----------
// c: the page's canvas; B: the picture between the bars (w, y0, vh), in its own pixels
export function shoot(c, view, B, T3) { const t0 = performance.now(), fn = SHOTS[view.name] || film.cam && SHOTS.blast; if (!fn) return null; const now = Math.max(view.t0, S.t - DT + (typeof acc === 'number' ? acc : DT)), ink = inkOf(), T = S.story && S.story.train, tr = T && train(), st = station(); while (!st.warm()) ;
  const K = hero(), R = { K, T, st, t: now, foes: S.F.filter(f => f.team === 1 && !f.hidden) }; R.w = S.wreck ? now - S.wreck.t0 : -1; if (T) { const lag = where(T) + run(T); tr.pose(Object.assign({}, T, { x: T.x + lag }), now, st.place); R.T = Object.assign({}, T, { x: T.x + lag }); }
  R.cast = cast(T3, [K, ...R.foes], S.story && S.story.key === 'platform' ? F => -44 * (1 - ease((F.p[PEL].x - 62) / 34)) : null, T && T.riders.includes(K) && run(T) ? { F: K, x: run(T) } : null); R.X = R.cast.find(e => e.F.beast === 'lizard'); R.him = R.cast.find(e => e.F === K) || null; R.of = F => R.cast.find(e => e.F === F); if (!R.him) return null;
  const q = film.cam ? Object.assign({ who: [K, ...R.foes], fov: 50 }, film.cam) : fn(Math.max(0, now - view.t0), view.dur || 1, R, view); q.name = view.name;
  const w0 = B.w, h0 = B.vh, asp = w0 / h0, k = Math.min(1, MAXW / w0, MAXH / h0), pw = Math.round(w0 * k), ph = Math.round(h0 * k), cam = lens(q, asp, now), pl = st.place, P = cam.position;
  st.update(now, P.z > -4 || q.near !== false && cam.getWorldDirection(V3()).z > -.35 || q.near === true); const L = st.light(now, tr, q.lamps || []); pl.lamps(L); const them = R.cast.filter(e => (q.who || [K]).includes(e.F));
  // (the lamps that matter to what is seen are the nearest to it: no more than the shader has)
  const focus = q.focus ? V3(...q.focus) : them.length ? them[0].chest.clone() : V3(...q.t); { const rank = l => { const d = Math.hypot(l[0] - focus.x, l[1] - focus.y, l[2] - focus.z), e = Math.hypot(l[0] - P.x, l[1] - P.y, l[2] - P.z); return (l[4][0] + l[4][1] + l[4][2]) * l[3] / (160 + Math.min(d, e)); }; if (L.length > 8) L.sort((a, b) => rank(b) - rank(a)); pl.lamps(L.slice(0, 8)); }
  if (them.length && q.shade !== false) { const s = L.slice(0, 8).filter(l => l[1] > 20).sort((a, b) => { const g = l => (l[4][0] + l[4][1] + l[4][2]) * (1 - Math.min(1, Math.hypot(l[0] - focus.x, l[1] - focus.y, l[2] - focus.z) / l[3])) ** 2; return g(b) - g(a); })[0]; if (s) { const i = pl.L.indexOf(s); if (i > 0) { pl.L.splice(i, 1); pl.L.unshift(s); pl.lamps(pl.L); } pl.shadow(them.map(e => e.f.scene), s, V3(focus.x, 0, focus.z), q.shadeR || 130); } else pl.noShadow(); } else pl.noShadow();
  if (film.auto) { const dt = t0 - film.was; film.was = t0; if (dt > 4 && dt < 250) { film.slow += ((dt > 25 ? 1 : -.4) - film.slow) * .06; if (film.slow > .7 && film.fine > .5) { film.fine -= .12; film.slow = 0; } } }
  const s = (q.soft || .9) * film.fine, fogC = q.fogC || [.022, .026, .032], fogK = q.fogK ?? .00075; Object.assign(q, { fogC, fogK, amb: q.amb || [.105, .118, .132], sky: q.sky || [.070, .082, .098] }); pl.draw(cam, q, Math.max(8, Math.round(pw * s)), Math.max(8, Math.round(ph * s)), now);
  c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; ink.put(c, 0, B.y0, w0, h0); c.beginPath(); c.rect(0, B.y0, w0, h0); c.clip();
  const f1 = h0 / (2 * Math.tan(cam.fov * Math.PI / 360)), px = p => { const v = p.clone().applyMatrix4(cam.matrixWorldInverse), z = -v.z; if (z < 3) return { x: 0, y: 0, d: 1, on: false }; return { x: w0 / 2 + v.x * f1 / z, y: B.y0 + h0 / 2 - v.y * f1 / z, d: z, on: true }; }, G = { c, px, f1, B, cam, now, R, q, st, tr, focus, fz: focus.clone().applyMatrix4(cam.matrixWorldInverse).z };
  FX.back(G);
  // the people, the train and what is loose, in one picture; the place's own depth goes in first
  const dist = Math.max(30, focus.distanceTo(P)), zR = q.zR || cl(dist * 1.5, 240, 1300), z0 = q.z0 ?? G.fz, unit = cl(f1 * k / dist, 1.05, 4.2), li = pl.at(focus, cam), D = [li.dir.x, li.dir.y], n = Math.hypot(...D) || 1, lv = [D[0] / n * .74, D[1] / n * .60, .50], ln = Math.hypot(...lv), lit = (M, zMe, tone, wash) => { const u = M.uniforms; u.zAt.value = z0; u.zR.value = zR; u.zMe.value = zMe; u.tone.value = tone; u.wash.value.set(...wash); u.haze.value.set(fogC[0], fogC[1], fogC[2], fogK); }, warm = (l, m) => l.col.map(v => lerp(1, v, m));
  const scenes = []; for (const e of them) { const l = pl.at(e.chest, cam); for (const M of e.f.mats) lit(M, e.chest.clone().applyMatrix4(cam.matrixWorldInverse).z, cl(l.k * 1.12, .42, 1.12), warm(l, .45)); scenes.push(e.f.scene); } if (tr) { const l = pl.at(tr.g.localToWorld(V3(-200, 90, 60)), cam); lit(tr.m, 0, cl(l.k * 1.05, .5, 1.05), warm(l, .3)); scenes.push(tr.scene); } lit(st.pm, 0, .8, [1, 1, 1]); scenes.push(st.inks);
  ink.u.gapK.value = 150 / zR; ink.u.farK.value = 0; ink.u.sleeve.value = 1; ink.size(pw, ph); try { ink.film(scenes, cam, unit, { key: li.col.map((v, i) => lerp([1, .84, .58][i], v, .55)), dir: [D[0] / n, D[1] / n], L: lv.map(v => v / ln), k: Math.min(1.1, .55 + li.k * .5) }, r => pl.depth(r, cam)); } finally { ink.u.gapK.value = 1; ink.u.farK.value = 1; for (const e of them) for (const M of e.f.mats) lit0(M); }
  ink.put(c, 0, B.y0, w0, h0); FX.front(G, them); FX.flash(G); c.restore(); film.shot = view.name; film.n++; film.ms += (performance.now() - t0 - film.ms) * .1; film.at = G; return { glow: q.glow ?? .5 }; }
// a figure's materials as the game's own picture of him wants them
function lit0(M) { const u = M.uniforms; u.zMe.value = 0; u.tone.value = 1; u.wash.value.set(1, 1, 1); u.haze.value.set(0, 0, 0, 0); }
// a piece a call
export function warm() { const k = S.story && S.story.key; if (k === 'platform' || k === 'deep' || S.arenaKey === 'station') { if (!station().warm()) return false; train(); } return true; }
export function release() { if (SET.st) { SET.st.free(); SET.st = null; } if (SET.tr) { SET.tr.free(); SET.tr = null; } }
void CHE; void HEAD; void rnd; void WALL;
