// The deep station behind the fight: the same solid place the train's scenes are filmed in (station.js), seen as the game sees everything (from the
// right and above, all of it square on: PSX, PSY), wreck and camp as they lie, painted once into the page's still layer in place of the painter's
// own (envx/env_station.js, whose lamps' light, drips and dust still move over it). Without WebGL the painter's is what is seen.
import * as THREE from 'three';
import { inkOf } from './figs.js';
import { MAXW, MAXH } from './ink.js';
import { standing } from './reel.js';
/* global UFILM, S, GB, PSX, PSY, RC, EnvLook, V11UI, drawVehicle */
const lit = (M, k) => { const u = M.uniforms; u.zAt.value = -150; u.zR.value = 420; u.zMe.value = 0; u.tone.value = k; u.wash.value.set(1, 1, 1); u.haze.value.set(0, 0, 0, 0); };
// the wreck and the camp as they lie when it is over, and the lamps they are seen by
export const LOOK = { amb: [.17, .185, .20], sky: [.14, .155, .165], fogK: 0, edge: 0, zoom: 0, grade: [.86, .86, .86], wet: 1 }, LIGHT = { key: [.86, .98, .90], dir: [.5, .86], L: [.42, .66, .62], k: .8 };
// (in photographs it takes more light to be as bright as the other places are)
export const lookOf = pl => pl.u.phOn.value ? Object.assign({}, LOOK, { amb: [.31, .34, .355], sky: [.24, .27, .285], grade: [1.42, 1.42, 1.40] }) : Object.assign({}, LOOK);
export function settled() { const { st, tr } = standing(), pl = st.place, t = S.wreck.t0 + 20.2; tr.pose(Object.assign({}, S.story.train, { lamp: .16, run: .5 }), t, pl); st.update(t, false); st.roof.visible = false; st.apron.visible = true; st.over.visible = true; tr.g.updateMatrixWorld(true); const L = st.light(t, tr, [[800, 170, -120, 520, [1.3, 1.5, 1.35]]]); L.sort((a, b) => (b[4][0] + b[4][1] + b[4][2]) * b[3] - (a[4][0] + a[4][1] + a[4][2]) * a[3]); lit(tr.m, .50); lit(st.pm, .74); return { st, tr, pl, t, L, done() { st.apron.visible = st.over.visible = false; lit(tr.m, 1); lit(st.pm, 1); } }; }
// the place on the canvas c, whose transform has the game's own units, from (x0, y0), w by h
export function stand(c, x0, y0, w, h) { const ink = inkOf(), { st, tr, pl, t, L, done } = settled(), cam = new THREE.Camera(), k = c.getTransform().a, P = cam.projectionMatrix; cam.matrixAutoUpdate = cam.matrixWorldAutoUpdate = false;
  const Wx = Math.floor((MAXW - 4) / k), Hy = Math.floor((MAXH - 4) / k);
  for (let y = y0; y < y0 + h; y += Hy) for (let x = x0; x < x0 + w; x += Wx) { const a = x, b = x + Wx, top = GB - y, bot = GB - y - Hy, pw = Math.round(Wx * k), ph = Math.round(Hy * k), sx = 2 / (b - a), sy = 2 / (top - bot);
    // (x along with its depth's lean, y up with its depth's rise, nearer over further)
    P.set(sx, 0, -PSX * sx, -(a + b) / (b - a), 0, sy, -PSY * sy, -(top + bot) / (top - bot), 0, 0, -1 / 2200, 0, 0, 0, 0, 1); cam.projectionMatrixInverse.copy(P).invert(); cam.position.set((a + b) / 2 + 260, 1100, 1300);
    // (each part of it by the lamps that matter there)
    const mx = (a + b) / 2, near = L.filter(l => l[0] + l[3] > a - 200 && l[0] - l[3] < b + 200).sort((p, q) => Math.abs(p[0] - mx) / p[3] - Math.abs(q[0] - mx) / q[3]); void near; pl.lamps(L.slice(0, 8)); pl.noShadow();
    pl.draw(cam, lookOf(pl), pw, ph, t); c.save(); c.imageSmoothingEnabled = false; ink.put(c, a, y, Wx, Hy);
    ink.u.gapK.value = 150 / 420; ink.u.farK.value = 0; ink.size(pw, ph); try { ink.film([tr.scene, st.inks], cam, Math.min(2.4, k), LIGHT, r => pl.depth(r, cam)); } finally { ink.u.gapK.value = 1; ink.u.farK.value = 1; } ink.put(c, a, y, Wx, Hy); c.restore(); } done(); }
export function install(T3, on) { const E = typeof EnvLook !== 'undefined' && EnvLook.S && EnvLook.S.station; if (!E || !E.round) return;
  const ready = () => on() && S.arenaKey === 'station' && S.stationEnd === 'tower' && !!S.wreck && S.t - S.wreck.t0 > 3 && !!(S.story && S.story.train) && (E.round() || !UFILM.view || UFILM.view.name === 'home'), key = E.key, paint = E.paint, set = E.set, SOFT = Object.assign({}, set, { gain: 1.0 });
  E.key = () => { const r = ready(); E.round(r); E.set = r ? SOFT : set; return key() + (r ? '3' : ''); };
  E.paint = c => { if (!ready()) return paint(c); try { stand(c, RC.x0, RC.y0, RC.w, RC.h); } catch (e) { T3.err = String(e && e.stack || e); console.error(T3.err); E.round(false); paint(c); } };
  const dv = drawVehicle; drawVehicle = function (B) { if (B.kind === 'train' && E.round() && ready()) return true; return dv.apply(this, arguments); };   // eslint-disable-line no-global-assign
  void V11UI; }
