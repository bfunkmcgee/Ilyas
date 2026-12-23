// Hesk, the sous-chef: a needle of a man, cold and exact. Slicked navy hair in a low tail, a waistcoat edged in ice blue, a tie, sleeves
// rolled, a pale apron to the shin, a long slicing blade.
import * as M from './model.js';
import { Solid, TAU, cl, lerp, ease, mul, nrm, madd } from './shape.js';
import { ids } from './ink.js';
import { H, lock, strand, skull, scabbard, apronTex, sleeveTex, singleEdge } from './wardrobe.js';
const C = { skin: '#30303f', skinDk: '#101119', vest: '#0f151d', vest2: '#16202b', shirt: '#18263a', shirtHi: '#243750', tie: '#0b1420', ice: '#62b6ff', iceDk: '#3f86c8', button: '#a9c8dc', trouser: '#10141b', hair: '#3a4a72', hairDk: '#1c263e', hairHi: '#5368a0', apron: '#aab4c4', seam: '#8b96a8', silver: '#aeb9c6' };
const D = Math.PI / 180;
// drawn back flat from his brow in long strands to a tie at the nape, the tail below it
function hair() { const S = new Solid(); let n = 0; const col = () => [C.hair, '#2e3c60', C.hairHi][n % 3];
  for (const ps of [0, 9, -9, 18, -18, 27, -27, 36, -36, 45, -45, 54, -54, 62, -62]) { const a = Math.abs(ps), Q = [], e = lerp(196, 188, a / 62), b = lerp(44, 66, a / 62) + (a > 50 ? 14 : 0); for (let i = 0; i <= 10; i++) { const t = i / 10, k = 1 - ease((t - .55) / .45) * .82, [p, out] = skull(lerp(b, e, t) * D, ps * k * D); Q.push([madd(p, out, .95), out]); } strand(S, Q, 1.12, .62, col(), H + (n * 7) % 30); n++; }
  S.path([[-9.0, .4, 1.3], [-9.6, .3, 0], [-9.0, .4, -1.3]], 1.0, 1.0, C.ice, ids.gem);   // the tie
  for (const [z, L, w] of [[0, 15, 1.7], [.9, 13, 1.2], [-.9, 13.6, 1.2], [.3, 11, 1.3]]) { lock(S, [-9.0, .9, z], [-.95, -.35, z * .12], [.10, -1, z * .05], L, w, .95, col(), H + (n * 7) % 30); n++; }
  return S.geo(); }
const head = () => M.head({ face: 'hesk', skin: C.skin, eye: '#d2ebff', scalp: C.hairDk, ear: [1.1, .28], bands: false, brow: [.4, .12, '#0c0f18', .12], mouth: -5.1, eyeK: .95 });

// across, once round him from the middle of his front by his right side; down, from his neck to its hem
function bodyTex() { const W = 1024, Hh = 512, [cv, c] = M.mk(W, Hh); c.fillStyle = C.vest; c.fillRect(0, 0, W, Hh); const line = (Q, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); Q.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); };
  // the shirt shows round his neck and down the waistcoat's opening; the waistcoat's back is a shade lighter
  c.fillStyle = C.vest2; c.fillRect(W / 2 - 250, 70, 500, Hh); c.fillStyle = C.shirt; c.fillRect(0, 0, W, 62);
  for (const s of [1, -1]) { const X = x => s > 0 ? x : W - x; c.fillStyle = C.shirt; c.beginPath(); c.moveTo(X(0), 0); c.lineTo(X(138), 0); c.quadraticCurveTo(X(128), 150, X(18), 300); c.lineTo(X(0), 300); c.fill();
    c.fillStyle = C.tie; c.beginPath(); c.moveTo(X(0), 30); c.lineTo(X(17), 46); c.lineTo(X(30), 236); c.lineTo(X(0), 282); c.fill(); line([[X(16), 48], [X(29), 236]], 3, '#2a4262');
    c.fillStyle = C.ice; c.beginPath(); c.moveTo(X(142), 40); c.quadraticCurveTo(X(136), 170, X(24), 306); c.lineTo(X(20), 290); c.quadraticCurveTo(X(98), 160, X(108), 40); c.fill();
    for (let i = 0; i < 4; i++) { c.fillStyle = C.button; c.beginPath(); c.arc(X(38), 330 + i * 46, 8.5, 0, TAU); c.fill(); }
    line([[X(262), 40], [X(240), 250], [X(256), Hh]], 4, '#22303f'); line([[X(96), 392], [X(168), 382]], 5, C.iceDk); }
  line([[-2, 190], [22, 184]], 7, C.ice); line([[W - 22, 184], [W + 2, 190]], 7, C.ice);
  line([[W / 2, 66], [W / 2, Hh]], 4, '#22303f'); line([[0, Hh - 6], [W, Hh - 6]], 9, C.iceDk); c.fillStyle = C.seam; c.fillRect(W / 2 - 200, 432, 400, 16); c.fillStyle = C.ice; c.fillRect(W / 2 - 18, 424, 15, 74); c.fillRect(W / 2 + 5, 424, 15, 62); return M.tex(cv); }

// the slicer, Cold Cut: long, straight, bright as a mirror, its edge a cold blue line
const EDGE = t => t < .8 ? lerp(2.5, 2.15, t / .8) : -1.2 + 3.35 * Math.max(0, Math.cos((t - .8) / .2 * Math.PI / 2)) ** .8, BACK = t => -1.65 + .35 * t ** 6;
function blade() { const S = new Solid(); singleEdge(S, { x0: 4.8, x1: 58.8, edge: EDGE, back: BACK, thick: .62, steel: '#c3cdd9', dark: '#76859a', bright: '#f2f7fc', darkTo: .3, brightFrom: .78, n: 26 });
  { const Q = []; for (let i = 0; i <= 20; i++) { const t = .05 + .87 * i / 20; Q.push([lerp(4.8, 58.8, t), EDGE(t) + .1, 0]); } S.path(Q, .34, .26, '#a8dcff', ids.gem, 1, 5); }
  S.path([[3.2, .2, 0], [5.2, .2, 0]], 2.1, 1.9, C.silver, ids.hilt); S.path([[2.9, -3.8, 0], [2.9, 3.8, 0]], 1.0, 1.0, '#15181f', ids.gem); S.path([[2.4, 0, 0], [-4, .1, 0], [-10.6, 0, 0]], 1.55, 1.5, '#a89572', ids.hilt); S.path([[-2.2, 0, 0], [-1.7, 0, 0]], 1.75, 1.75, C.ice, ids.gem); S.path([[1.2, 0, 0], [2.0, 0, 0]], 1.85, 1.85, '#15181f', ids.gem); return S.geo(); }
void cl; void mul; void nrm;
export const HESK = {
  name: 'Hesk', half: 150, col: { cloth: C.shirtHi, cuff: C.shirtHi, trim: C.ice, trouser: C.trouser, neck: C.skinDk, glove: C.skin, toe: '#1b222d' }, glow: [120, 190, 255],
  build: { wide: .86, span: 1.02, stance: .95, chest: .95, waist: .90, hips: .92, belly: 1, back: 1, neck: .88, shoulder: .92, arms: .86, legs: .88, hands: .96, feet: 1.02 }, headK: 1.0, hem: -.15, cuffEdge: false, collar: true, bare: true, weapon: 'sword',
  head, hair, bodyTex, sleeveTex: sleeveTex(C.shirt, '#24364d'), blade, reach: [4.8, 58.8], scab: () => scabbard({ L: 57, w: 3.3, t: 1.4, body: '#12161d', metal: C.silver, line: C.ice }),
  skirt: { tex: apronTex({ cloth: C.apron, seam: C.seam, tie: C.seam, stains: [[330, 90, 14, 'rgba(120,28,24,.5)'], [348, 112, 7, 'rgba(120,28,24,.5)']] }), lining: [.40, .44, .50], from: -1.42, to: 1.42, cols: 17, len: 53, flare: .42, over: true, at: .0, out: 1.16 } };
