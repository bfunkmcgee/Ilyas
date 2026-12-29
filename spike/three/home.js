// The last of a film that hands over to a fight ('home'): down among them in the place as the page paints it (page.js), and up and back from there until
// the lens sees as the page does, everyone where the game has him and as he stands in it, so that nothing shows of where the film ends and the fight starts.
// UFILM.view.o says who it is set on, how high up him, how much of the picture he is given, and which way off and how far the lens is (sk_story.js, filmHome).
// Nothing here writes to the game.
import * as THREE from 'three';
import { inkOf } from './figs.js';
import { MAXW, MAXH } from './ink.js';
import { cl, lerp, ease } from './shape.js';
import { Page, crane, toward, lean, under } from './page.js';
import { cast, lit0 } from './reel.js';
import { Place } from './place.js';
import { settled, lookOf, LIGHT } from './stand.js';
import { behind } from './ball.js';
import * as FX from './smoke.js';
/* global S, hero, reduceMotion, acc, DT, envKey, kaelLight */
export const film = { shot: null, n: 0, ms: 0, fine: 1, auto: true, slow: 0, was: 0, at: null };
const CAM = new THREE.PerspectiveCamera(50, 1, 3, 9000), rgb = s => { const m = /^#(..)(..)(..)/.exec(s || ''); return m ? [1, 2, 3].map(i => parseInt(m[i], 16) / 255) : [1, .81, .53]; };
let page = null, zMat = null; const at = (x, h, d) => [x, h, -d];
export function release() { if (page) { page.free(); page = null; } }
export function shoot(c, view, B, T3) { const t0 = performance.now(), key = envKey(), ink = inkOf(), r = ink.r, now = Math.max(view.t0, S.t - DT + (typeof acc === 'number' ? acc : DT)), t = now - view.t0, d = view.dur || 1.7, o = view.o || {}, K = hero(), who = S.F.filter(f => !f.gone && !f.hidden && !f.offstage && !f.entering);
  if (!page || page.key !== key) { release(); page = new Page(key, at); } if (!zMat) zMat = new Place(ink).zMat;
  const them = cast(T3, who, null, null); if (page.dress(them.map(e => e.F))) film.dress = performance.now() - t0; for (const e of them) e.foot = [e.at(e.f.j3.A[0]), e.at(e.f.j3.A[1])];
  const w0 = B.w, h0 = B.vh, asp = w0 / h0, k = Math.min(1, MAXW / w0, MAXH / h0), pw = Math.round(w0 * k), ph = Math.round(h0 * k), F = o.on || K, m = F.p[0], A = [m.x, o.high || 80, F.dep], hold = o.hold ?? .16, u = cl((t - hold) / Math.max(.2, d - hold - .16), 0, 1), e = reduceMotion ? 1 : u * u * u * (u * (u * 6 - 15) + 10), flat = reduceMotion ? 1 : ease((u - .55) / .45);
  const C = toward(page, B, A, { M: [(o.at ? o.at[0] : .5) * w0, (o.at ? o.at[1] : .55) * h0], S: w0 < h0 ? w0 / (o.tall || 200) : h0 / (o.wide || 190), near: 1 / lerp((o.off || 200) + 14, o.off || 200, ease(t / d * 1.4)), u: o.u || [.3, -.3] }, e), cam = crane(CAM, C, w0, h0); page.set(e);
  if (film.auto) { const dt = t0 - film.was; film.was = t0; if (dt > 4 && dt < 250) { film.slow += ((dt > 25 ? 1 : -.4) - film.slow) * .06; if (film.slow > .7 && film.fine > .5) { film.fine -= .12; film.slow = 0; } } }
  // the place
  const s = film.fine, bw = Math.max(8, Math.round(pw * s)), bh = Math.max(8, Math.round(ph * s)); fz = new THREE.Vector3(...C.A).applyMatrix4(cam.matrixWorldInverse).z, zR = 520, unit = cl(cam.shift.f * k / -fz, 1.0, 4.2);
  c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'medium'; c.fillStyle = '#050409'; c.fillRect(0, B.y0, w0, h0);
  // (the deep station is solid behind the fight too, stand.js: here it is itself, by the same lamps)
  if (page.round()) { const X = settled(), eye = cam.position.clone(); try { cam.position.lerp(new THREE.Vector3(eye.x - C.u[0] * cam.shift.D + 260, 1100, 1300), e); if (e > .999) cam.position.set(C.A[0] + 260, 1100, 1300); X.pl.lamps(X.L.slice(0, 8)); X.pl.noShadow(); X.pl.draw(cam, lookOf(X.pl), bw, bh, X.t); ink.put(c, 0, B.y0, w0, h0); for (const M of [X.tr.m, X.st.pm]) { M.uniforms.zAt.value = fz; M.uniforms.zR.value = zR; } ink.u.gapK.value = 150 / zR; ink.u.farK.value = 0; ink.size(pw, ph); ink.film([X.tr.scene, X.st.inks], cam, unit, LIGHT, a => X.pl.depth(a, cam)); ink.put(c, 0, B.y0, w0, h0); } finally { cam.position.copy(eye); X.done(); ink.u.gapK.value = 1; ink.u.farK.value = 1; } }
  if (page.o.solid && behind(cam, C.A, e, bw, bh, now)) ink.put(c, 0, B.y0, w0, h0);
  ink.size(bw, bh); r.setRenderTarget(null); r.setViewport(0, 0, bw, bh); r.clear(); r.render(page.scene, cam); ink.put(c, 0, B.y0, w0, h0); c.beginPath(); c.rect(0, B.y0, w0, h0); c.clip();
  const { f, cx, cy } = cam.shift, px = p => { const v = p.clone().applyMatrix4(cam.matrixWorldInverse), z = -v.z; if (z < 1.5) return { x: 0, y: 0, d: 1, on: false }; return { x: cx + v.x * f / z, y: B.y0 + cy - v.y * f / z, d: z, on: true }; }, G = { c, px, f1: f, B, cam, now, q: {}, t }; for (const q of them) under(G, q, q.F.gr ? cl(Math.min(q.foot[0].y, q.foot[1].y) - 3, -60, 0) * 0 : 0);
  // the people, in the light the fight has him in
  const Lk = kaelLight(K), D0 = Lk.dir || (Lk.light ? { x: Lk.light.x - m.x, y: Lk.light.y - K.p[1].y } : { x: .5, y: -1 }), dl = Math.hypot(D0.x, D0.y) || 1, D = [D0.x / dl * .8, -D0.y / dl * .74], n = Math.hypot(...D) || 1, L = [D[0] / n * .72, D[1] / n * .62, .42], ln = Math.hypot(...L);
  for (const q of them) { const z = q.chest.clone().applyMatrix4(cam.matrixWorldInverse).z; for (const M of q.f.mats) { const v = M.uniforms; v.zAt.value = fz; v.zR.value = zR; v.zMe.value = z; v.tone.value = 1; } lean(q, cam, C.u, flat); }
  ink.u.gapK.value = 150 / zR; ink.u.farK.value = 0; ink.u.sleeve.value = K.coatOff ? 0 : 1; ink.size(pw, ph);
  try { ink.film(them.map(q => q.f.scene), cam, unit, { key: rgb(Lk.col || '#ffcf86'), dir: [D[0] / n, D[1] / n], L: L.map(v => v / ln), k: Math.min(1, Lk.rk ?? 1) }, a => page.depth(a, cam, zMat)); } finally { ink.u.gapK.value = 1; ink.u.farK.value = 1; for (const q of them) for (const M of q.f.mats) lit0(M); }
  ink.put(c, 0, B.y0, w0, h0); FX.eyesOf(G, them); c.restore(); film.shot = view.name; film.n++; film.ms += (performance.now() - t0 - film.ms) * .1; film.at = G; return page.finish(); }
