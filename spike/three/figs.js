// The figures there are: who has one, what becomes of it when he has left the scene, and making them while nothing is seen. A figure is
// made the first time its man is drawn (20 to 90 ms); one whose man has gone is kept for the next man of the same look (Ilyas in the
// next scene, everyone in a fight tried again), the last few of them, and what the card holds of the rest is let go.
import { Figure, Ink } from './figure.js';
const FIGS = new WeakMap(), LIVE = new Map(), SPARE = [], KEEP = 6, look = K => K.sig || K;
let ink = null, turn = 0, madeAt = -1;
export const inkOf = () => ink || (ink = new Ink());
export const figOf = F => FIGS.get(F);
export const count = () => ({ live: LIVE.size, spare: SPARE.length, memory: ink ? Object.assign({}, ink.r.info.memory) : null });
function make(K) { madeAt = turn; return new (K.make || Figure)(inkOf(), K); }
// the one he has, or a spare one of his look put back as it was made, or a new one
export function figure(F, K) {
  let f = FIGS.get(F); if (f && f.K === K) { if (!LIVE.has(F)) LIVE.set(F, f); return f; }
  if (f && look(f.K) === look(K)) { f.K = K; return f; } if (f) retire(F, f);
  const i = SPARE.findIndex(q => look(q.K) === look(K)); if (i >= 0) { f = SPARE.splice(i, 1)[0]; f.K = K; } else f = make(K);
  FIGS.set(F, f); LIVE.set(F, f); return f; }
// is it wiser to leave him out of this picture? The screen is black, he has no figure yet and one has been made already since the last
export const later = (F, K) => S.fade >= 1 && madeAt === turn && !FIGS.has(F) && !SPARE.some(q => look(q.K) === look(K));   /* global S */
function fresh(f) { f.m = { t: null }; f.trail = f.was = f.snapped = f.last = null; f.shown = f.coil = false; f.still = null; if (f.coat) f.coat.t = null; if (f.train) f.train.t = null; if (f.wear) f.wear.visible = true; }
function retire(F, f) { LIVE.delete(F); FIGS.delete(F); fresh(f); SPARE.push(f); while (SPARE.length > KEEP) free(SPARE.shift().scene); }
// what the card holds of a figure: its shapes and its pictures (a picture two share is sent again when the other is next drawn; the
// armoury's weapons are everyone's and stay). Never the materials: with the last of them would go the shader, to be built again
export function free(scene) { scene.traverse(m => { if (!m.isMesh) return; if (!m.geometry.userData.keep) m.geometry.dispose(); const u = m.material.uniforms; for (const k of ['map', 'dmg']) if (u && u[k] && u[k].value && !u[k].value.userData.keep) u[k].value.dispose(); }); }
// once a picture: those whose men are gone (an afterimage may outlast one a little)
export function tidy() { turn++; for (const [F, f] of LIVE) if (!S.F.includes(F) && Math.abs(S.t - (f.at || 0)) > .8) retire(F, f); }
