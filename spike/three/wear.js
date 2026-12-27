// What has happened to his clothes, and what is under them. The game keeps where he was cut (F.rips, F.hemTears), how far his coat has been
// shot to rags (F.coatShred) and whether his arm is giving (F.armTear). Here each is put on the piece of cloth it is in, on a small picture
// the shader reads: red a hole, green a burn, blue the wound inside. A picture is drawn again only when something in it has changed.
import * as THREE from 'three';
import { TAU, cl, lerp } from './shape.js';
import { COL, mk, tex, rng, vine } from './model.js';
const PI = Math.PI;
const dmgTex = cv => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; };
// how far down a sleeve's picture a place t of its length is (tube, shape.js: its rows stand closer at the top)
export const rowOf = t => (-.45 + Math.sqrt(.2025 + 2.2 * cl(t, 0, 1))) / 1.1;
// a tear at x, y in the picture, dx, dy the way it runs, in the cloth's own units (sk_lookui.js, ripShape: the same ragged slit or hole)
function rip(c, x, y, dx, dy, r, wound) { const R = rng(r.seed), at = (a, b) => [x + dx * a - dy * b, y + dy * a + dx * b], path = Q => { c.beginPath(); Q.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.closePath(); }, Q = [];
  if (r.stab) { for (let i = 0; i < 11; i++) { const a = i / 11 * TAU + (R() - .5) * .4, k = r.r * (.5 + R() * .55) * (i % 3 ? 1 : 1.18); Q.push(at(Math.cos(a) * k * 1.2, Math.sin(a) * k * .66)); } }
  else { const up = [], dn = []; for (let i = 0; i <= 6; i++) { const s = i / 6, al = (s - .5) * r.len, w = r.wid * Math.sin(PI * s) * (.65 + R() * .7); up.push(at(al + (R() - .5) * .6, w * .55)); dn.push(at(al + (R() - .5) * .6, -w * .45)); } Q.push(...dn, ...up.reverse()); }
  c.lineJoin = 'round'; if (r.rim !== false) { path(Q); c.strokeStyle = 'rgb(115,0,0)'; c.lineWidth = 1.1; c.stroke(); } path(Q); c.fillStyle = r.g === 'skirt' ? 'rgb(255,0,90)' : 'rgb(255,0,0)'; c.fill();
  if (wound) { c.fillStyle = 'rgb(255,0,255)'; if (r.stab) { c.save(); c.translate(x, y); c.rotate(Math.atan2(dy, dx)); c.beginPath(); c.ellipse(0, 0, r.r * .62, r.r * .3, 0, 0, TAU); c.restore(); c.fill(); } else { const l = r.len * .36, w = Math.max(.45, r.wid * .21); path([at(-l, 0), at(0, -w), at(l, 0), at(0, w)]); c.fill(); } } }
// the marks of a coat shot to rags, each at its own share of the damage (sk_lookui.js, shredMarks)
export const MARKS = (() => { const R = rng(90210), M = []; for (let i = 0; i < 50; i++) { const r = R(), th = Math.pow((i + R()) / 50, 1.25); let kind = r < .62 ? 'hole' : r < .8 ? 'slash' : 'scorch'; if (kind === 'hole' && th > .5 && R() < .3) kind = 'chunk';
  M.push({ kind, u: .06 + R() * .88, v: .05 + R() * .9, s: kind === 'scorch' ? 3 + R() * 3.6 : kind === 'slash' ? 3.2 + R() * 4.2 : kind === 'chunk' ? 3.4 + R() * 3 : 1.1 + R() * .9, ang: R() * TAU, th, seed: Math.floor(R() * 2147483647) }); } return M; })();
function mark(c, m, x, y, shred) { if (m.kind === 'scorch') { const r = m.s * (.8 + .6 * cl((shred - m.th) * 3, 0, 1)), g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgb(0,235,0)'); g.addColorStop(.55, 'rgb(0,140,0)'); g.addColorStop(1, 'rgb(0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); return; }
  const k = .85 + .45 * shred, b = m.s * 1.9, g = c.createRadialGradient(x, y, 0, x, y, b); g.addColorStop(0, 'rgb(0,190,0)'); g.addColorStop(1, 'rgb(0,0,0)'); c.fillStyle = g; c.fillRect(x - b, y - b, 2 * b, 2 * b);
  rip(c, x, y, Math.cos(m.ang), Math.sin(m.ang), { stab: m.kind !== 'slash', r: m.s * k * 1.15, len: m.s * 1.7 * k, wid: 1.8 + m.s * .42, seed: m.seed, rim: false }, false); }
export const HALF = [m => [m.u, m.v], m => [(m.u + .37) % 1, (m.v + .43) % 1]];   // (the two sides of him are not shot alike)
export class Wear {
  constructor() { this.side = new WeakMap(); this.hot = []; const pic = (w, h, W, H) => { const [cv, c] = mk(w, h); return { cv, c, W, H, sx: w / W, sy: h / H, tex: dmgTex(cv), sig: '', on: false }; };
    // W, H: how large the piece of cloth is, in the game's units
    this.body = pic(512, 384, 60, 54); this.skirt = pic(512, 384, 100, 62); this.arm = pic(128, 256, 25, 52); this.legs = [pic(128, 256, 34, 78), pic(128, 256, 34, 78)]; }
  // something drawn on a piece, and over its seam where it wraps
  on(p, x, fn, wrap) { const c = p.c, go = o => { c.save(); c.translate(o, 0); fn(c); c.restore(); }; go(0); if (wrap) { if (x < 12) go(p.W); if (x > p.W - 12) go(-p.W); } p.on = true; }
  start(p) { const c = p.c; c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.fillStyle = '#000'; c.fillRect(0, 0, p.cv.width, p.cv.height); c.setTransform(p.sx, 0, 0, p.sy, 0, 0); c.globalCompositeOperation = 'lighten'; p.on = false; }
  // F: the man; T: his trunk's length; tj: how far down his arm the elbow is, and down his leg the knee
  step(F, T, tj, kj) {
    const off = !!F.coatOff, shred = off ? 0 : cl(F.coatShred || 0, 0, 1), R = F.rips || [], H = off ? [] : F.hemTears || [], tr = cl(F.armTear || 0, 0, 1), fa = F.facing < 0 ? -1 : 1;
    for (const r of R) if (!this.side.has(r)) this.side.set(r, fa); for (const h of H) if (!this.side.has(h)) this.side.set(h, fa);
    this.hot = MARKS.filter(m => m.kind === 'hole' && m.th <= shred && shred - m.th < .2 && F.coatShred < 1);
    const sig = [off ? 1 : 0, R.length, R.length ? R[0].seed : 0, R.length ? R[R.length - 1].seed : 0, H.length, Math.round(shred * 60), Math.round(tr * 30)].join(); if (sig === this.sig) return; this.sig = sig;
    const B = this.body, K = this.skirt, A = this.arm, L = this.legs; for (const p of [B, K, A, ...L]) this.start(p);
    // (a skirt's edges are a little way round from the middle of his front)
    const sk = (t, s) => (s > 0 ? t : 1 - t) * K.W;
    for (const r of R) { const s = this.side.get(r), ca = Math.cos(r.ang), sa = Math.sin(r.ang);
      if (r.g === 'torso') { const ph = Math.acos(cl(r.off / 8.8, -.92, .92)) / TAU, x = (s > 0 ? ph : 1 - ph) * B.W, y = (T * (1 - r.u) + 3.2) / (T * 1.15 + 3.2) * B.H; this.on(B, x, c => rip(c, x, y, -s * sa, -ca, r, true)); }
      else if (r.g === 'skirt') { if (off) continue; const x = sk(r.t * .5, s), y = r.v * K.H; this.on(K, x, c => rip(c, x, y, s * ca, sa, r, false)); }
      else if (r.g === 'armN') { if (off) continue; const t = r.a === 1 ? r.u * tj : tj + (1 - tj) * r.u, x = (s > 0 ? 0 : .5) * A.W + r.off, y = rowOf(t) * A.H; this.on(A, (x + A.W) % A.W, c => { for (const o of [0, x < 0 ? A.W : 0]) rip(c, x + o, y, sa, ca, r, true); }, true); }
      else { const p = L[r.g === 'legN' ? 0 : 1], t = r.a === 0 ? r.u * kj : kj + (1 - kj) * r.u, x = (s > 0 ? 0 : .5) * p.W + r.off, y = rowOf(t) * p.H; this.on(p, (x + p.W) % p.W, c => { for (const o of [0, x < 0 ? p.W : 0]) rip(c, x + o, y, sa, ca, r, true); }, true); } }
    // the hem: notches cut up into it, and with the damage it goes to strips
    const N = []; for (const h of H) N.push([sk(h.t * .5, this.side.get(h)), h.d * 1.3, h.w]); if (shred > 0) { const Q = rng(4242); for (let i = 0; i < 34; i++) { const x = Q() * K.W, d = (6 + Q() * 15) * (.3 + shred * 1.05), w = .9 + Q() * 1.6, th = Q() * .92; if (th < shred) N.push([x, d, w]); } }
    for (const [x, d, w] of N) this.on(K, x, c => { c.fillStyle = 'rgb(255,0,0)'; c.beginPath(); c.moveTo(x - w, K.H + 1); c.lineTo(x - w * .3, K.H - d * .55); c.lineTo(x + w * .15, K.H - d); c.lineTo(x + w * .4, K.H - d * .5); c.lineTo(x + w, K.H + 1); c.fill(); });
    if (shred > 0) for (const m of MARKS) { if (m.th > shred) continue; HALF.forEach((f, i) => { const [u, v] = f(m), s = i ? -1 : 1, xb = (s > 0 ? .03 + u * .47 : .97 - u * .47) * B.W, yb = (.06 + v * .92) * B.H; this.on(B, xb, c => mark(c, m, xb, yb, shred)); const xk = (s > 0 ? u * .5 : 1 - u * .5) * K.W, yk = v * K.H; this.on(K, xk, c => mark(c, m, xk, yk, shred)); });
      if (m.seed % 3 === 0) { const x = m.u * A.W, y = (.1 + m.v * .85) * A.H; this.on(A, x, c => mark(c, m, x, y, shred), true); } }
    // the shoulder giving: the seam splits all round the top of the arm and the wound opens in it, strands left across
    if (tr > 0) { this.on(A, A.W / 2, c => { const y = rowOf(.105) * A.H, h = .8 + 3.6 * tr, Q = rng(77), e = []; for (let i = 0; i <= 22; i++) e.push([i / 22 * A.W, i % 2 ? .25 + Q() * .5 : .7 + Q() * .9]); e[22][1] = e[0][1]; const band = (k, col) => { c.fillStyle = col; c.beginPath(); e.forEach(([x, q], i) => i ? c.lineTo(x, y - h * k * q) : c.moveTo(x, y - h * k * q)); e.slice().reverse().forEach(([x, q]) => c.lineTo(x, y + h * k * (.3 + (q * 7.3) % 1))); c.fill(); }; band(1.3, 'rgb(120,0,0)'); band(1, 'rgb(255,0,150)'); band(.5, 'rgb(255,0,240)'); c.globalCompositeOperation = 'source-over'; for (let i = 0; i < 9; i++) if (Q() > tr * .75) { c.fillStyle = '#000'; c.fillRect((i + Q()) / 9 * A.W, y - h * 1.3, .7, h * 2.6); } c.globalCompositeOperation = 'lighten'; }); }
    for (const p of [B, K, A, ...L]) p.tex.needsUpdate = true; }
}
// ---------- under the coat ----------
// the vest: across, once round him from the middle of his front by his right side; down, from the neck to the hips. at: a height up his trunk
export function vestTex() { const W = 1024, H = 512, [cv, c] = mk(W, H), at = a => (1.075 - a) / 1.225 * H; c.fillStyle = '#13111b'; c.fillRect(0, 0, W, H); c.fillStyle = COL.trouser; c.fillRect(0, at(-.03), W, H);
  const plate = Q => { c.beginPath(); Q.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.closePath(); c.fillStyle = '#201c2b'; c.fill(); c.strokeStyle = '#8a6b34'; c.lineWidth = 3.5; c.lineJoin = 'round'; c.stroke(); };
  for (const s of [1, -1]) { const X = x => s > 0 ? x : W - x, P = Q => plate(Q.map(([x, a]) => [X(x), at(a)]));
    P([[30, .84], [112, .82], [150, .66], [146, .50], [92, .43], [30, .43]]); P([[30, .38], [128, .38], [120, .24], [30, .23]]); P([[30, .19], [120, .20], [126, .085], [30, .08]]);
    P([[W / 2 - 16, .88], [W / 2 - 124, .84], [W / 2 - 142, .62], [W / 2 - 104, .47], [W / 2 - 16, .40]]);
    // the vine round the armhole, and down the front beside the plates
    { const Q = []; for (let i = 0; i <= 30; i++) { const t = i / 30 * TAU; Q.push([X(W / 4 + Math.cos(t) * 112), at(.80 + Math.sin(t) * .235)]); } vine(c, Q, 6, 19, 1); }
    { const Q = []; for (let a = 1.0; a >= -.02; a -= .03) Q.push([X(20), at(a)]); vine(c, Q, 4, 13, s); }
    c.strokeStyle = '#2a2535'; c.lineWidth = 4; c.beginPath(); c.moveTo(X(W / 4 - 20), at(.55)); c.quadraticCurveTo(X(W / 4 - 6), at(.3), X(W / 4 - 14), at(.08)); c.stroke(); }
  // the belt, and the vest's edge under it
  c.fillStyle = '#241a14'; c.fillRect(0, at(.078), W, at(-.02) - at(.078)); c.strokeStyle = COL.gold; c.lineWidth = 3; for (const a of [.078, -.02]) { c.beginPath(); c.moveTo(0, at(a)); c.lineTo(W, at(a)); c.stroke(); }
  for (const x of [0, W]) { c.fillStyle = COL.gold; c.fillRect(x - 24, at(.095), 48, at(-.037) - at(.095)); c.fillStyle = '#241a14'; c.fillRect(x - 13, at(.06), 26, at(0) - at(.06)); }
  // the crystals he is fastened with
  for (const a of [.76, .59, .42, .25]) for (const x of [0, W]) { const y = at(a); c.fillStyle = COL.gold; c.beginPath(); c.arc(x, y, 17, 0, TAU); c.fill(); c.fillStyle = '#7ff3e3'; c.beginPath(); c.moveTo(x, y - 13); c.lineTo(x + 10, y); c.lineTo(x, y + 13); c.lineTo(x - 10, y); c.fill(); }
  return tex(cv); }
// a bare arm: down, from the shoulder to the wrist. The ink runs round it like a vine, broken by two bands of runes. tj: where the elbow is
export function armTex(seed, tj = .52) { const W = 512, H = 768, [cv, c] = mk(W, H), Y = t => rowOf(t) * H, R = rng(seed); c.fillStyle = COL.skin; c.fillRect(0, 0, W, H);
  // the shapes of the muscle: the shoulder's cap ending in its point, the groove behind the biceps, the forearm's long muscle
  const D = COL.skinDk, line = (Q, w) => { c.strokeStyle = D; c.globalAlpha = .8; c.lineWidth = w; c.lineCap = 'round'; for (const o of [-W, 0, W]) { c.beginPath(); c.moveTo(Q[0][0] + o, Q[0][1]); c.quadraticCurveTo(Q[1][0] + o, Q[1][1], Q[2][0] + o, Q[2][1]); c.stroke(); } c.globalAlpha = 1; };
  line([[-150, Y(.07)], [-70, Y(.15)], [0, Y(.23)]], 9); line([[150, Y(.07)], [70, Y(.15)], [0, Y(.23)]], 9); line([[0, Y(.25)], [16, Y(.34)], [44, Y(.44)]], 7); line([[-90, Y(tj + .02)], [-20, Y(tj + .1)], [30, Y(tj + .28)]], 7);
  const cy = '#7ff3e3', gold = '#e2b65a';
  const vineOf = (x0, turns, t0, t1, w) => { const Q = []; for (let i = 0; i <= 60; i++) { const t = lerp(t0, t1, i / 60); Q.push([x0 + turns * W * (t - t0) + 34 * Math.sin(t * 26 + seed), Y(t)]); } for (const o of [-2 * W, -W, 0, W]) { c.strokeStyle = cy; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); Q.forEach((q, i) => i ? c.lineTo(q[0] + o, q[1]) : c.moveTo(q[0] + o, q[1])); c.stroke();
    for (let i = 3; i < 60; i += 4) { const [x, y] = Q[i], s = i % 8 < 4 ? 1 : -1, a = .5 * s; c.save(); c.translate(x + o, y); c.rotate(a); c.fillStyle = gold; c.beginPath(); c.ellipse(s * 20, 6, 15, 5.5, .5 * s, 0, TAU); c.fill(); c.strokeStyle = cy; c.lineWidth = 5; c.beginPath(); c.arc(-s * 15, -4, 10, s > 0 ? 0 : PI, s > 0 ? 4.4 : PI + 4.4); c.stroke(); c.restore(); } } };
  vineOf(60, .75, .13, .255, 13); vineOf(300, .7, .13, .255, 13); vineOf(170, 1.1, .345, .80, 13); vineOf(430, 1.0, .345, .80, 13);
  for (const t of [.30, .86]) { for (const d of [-.034, .034]) { c.fillStyle = cy; c.fillRect(0, Y(t + d) - 6, W, 12); } for (let i = 0; i < 9; i++) { const x = (i + .5) / 9 * W, y = Y(t), h = (Y(t + .034) - Y(t - .034)) * .27, k = Math.floor(R() * 3); c.strokeStyle = gold; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x, y + h); if (k) { c.moveTo(x, y - h * .4); c.lineTo(x + 13, y - h); } if (k !== 1) { c.moveTo(x, y + h * .2); c.lineTo(x - 13, y - h * .4); } c.stroke(); } }
  return tex(cv); }
// how wide a bare arm is before and behind, down each half of it (sk_lookui.js, MUS)
export const MUS = [[[0, 1.0, 1.0], [.08, 1.16, 1.14], [.27, .98, 1.2], [.44, 1.22, 1.3], [.63, 1.42, 1.1], [.82, 1.08, .9], [1, .92, .9]], [[0, .92, .9], [.12, 1.3, 1.38], [.3, 1.3, 1.12], [.5, 1.02, .96], [.72, .88, .86], [1, .82, .84]]];
// the lining of the coat's front: across, from his side to its edge; quilted, the edge turned in and trimmed, a leather loop sewn over it
export function flapTex() { const W = 384, H = 512, [cv, c] = mk(W, H); c.fillStyle = '#123f39'; c.fillRect(0, 0, W, H); const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(.6, 'rgba(0,0,0,.2)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = '#0a2622'; c.lineWidth = 4; for (let i = -6; i < 14; i++) { c.beginPath(); c.moveTo(0, i * 64); c.lineTo(W, i * 64 + 180); c.moveTo(0, i * 64 + 180); c.lineTo(W, i * 64); c.stroke(); } c.fillStyle = COL.cloth; c.fillRect(W - 62, 0, 62, H);
  { const Q = []; for (let y = 0; y <= H; y += 12) Q.push([W - 12, y]); vine(c, Q, 9, 24, -1); }
  c.strokeStyle = '#2a1b10'; c.lineWidth = 34; c.beginPath(); c.moveTo(118, 134); c.lineTo(318, 134); c.stroke(); c.fillStyle = COL.gold; c.fillRect(276, 112, 26, 44); c.fillStyle = '#2a1b10'; c.fillRect(283, 121, 12, 26); return tex(cv); }
