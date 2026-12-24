// Into the game: where the game would paint one of them, the 3D figure is pictured and laid down in his place.
import * as THREE from 'three';
import { Figure, TILT } from './figure.js';
import { figure, figOf, inkOf, later, tidy, free, count } from './figs.js';
import { MAXW, MAXH, G0, G1, G2 } from './ink.js';
import { LooseArm } from './loose.js';
import { ILYAS } from './ilyas.js';
import { ORRIN } from './orrin.js';
import { HESK } from './hesk.js';
import { ODILE } from './odile.js';
import { SABLE } from './sable.js';
import { goblinKit, carveAhead } from './goblin.js';
import { ixetKit, ixetAhead, TailBit } from './ixet.js';
import { QADIR, BRASK, IYLA, DORAN, KESSA, KADE, HALLOWELL, WHITE, AMRI } from './elves.js';
import { crewKit, crewOK } from './crew.js';
import { weaponOf, scabOf } from './armoury.js';
import { bikeOf } from './bike.js';
import { Cuts } from './cuts.js';
import { drawFallen } from './fallen.js';
import { install as tankGlass } from './glass.js';
// who has a 3D figure, by his name in the game
const CAST3 = { Orrin: ORRIN, Hesk: HESK, Odile: ODILE, Sable: SABLE, Qadir: QADIR, Brask: BRASK, Iyla: IYLA, Doran: DORAN, Kessa: KESSA, Kade: KADE, Hallowell: HALLOWELL, 'The man in white': WHITE, Amri: AMRI };
// (a named one by the look the game has for him; an ordinary man by what the game rolled for him, sk_castui.js crewSpec)
const WHO = new Map(), who = spec => { if (!spec) return null; if (!WHO.has(spec)) WHO.set(spec, Object.keys(CastLook.CAST).find(k => CastLook.CAST[k] === spec) || null); return WHO.get(spec); };
const kitOf = (F, spec) => CAST3[who(spec)] || (crewOK(spec) && !F.pitCast && !F.beast ? crewKit(spec, F) : null);
const PEL = 0, HAF = 4, HAB = 6, TIP = 11, DEEP = 230, RODE = new WeakMap(), NONE = [];   // (DEEP: how far before and behind him the picture reaches with a machine in it. RODE: the bikes in their riders' pictures, by the picture)
const T3 = window.THREED = { on: true, err: null, lost: false, fell: {}, SS: 2, fine: 4.4, ms: 0, n: 0, lit: true };
let ink = null, fig = null, painted = null; const rgb = s => { const m = /^#(..)(..)(..)/.exec(s || ''); return m ? [1, 2, 3].map(i => parseInt(m[i], 16) / 255) : [1, .81, .53]; };
// what he can be drawn as here: the prologue's Ilyas, in the long coat or out of it, whole or not
const covers = (F, o) => !F.wear && !F.oneArm && !o.measure && !o.outfit && !o.look && !o.hair;
// (the card can be taken from the page, and is given back: a phone does it to a page put away. The painting stands in meanwhile)
const on = () => T3.on && !T3.err && !T3.lost;
function watch(i) { i.cv.addEventListener('webglcontextlost', () => { T3.lost = true; }); i.cv.addEventListener('webglcontextrestored', () => { T3.lost = false; }); return i; }
// (who was painted while the 3D was on, by name: what it does not cover. For the check, sk_three_page.js)
const fell = F => { if (on() && S.F.includes(F)) T3.fell[F.name] = (T3.fell[F.name] || 0) + 1; };
const cl01 = v => Math.max(0, Math.min(1, v || 0));
export function draw(c, F, o, K = ILYAS) {
  if (later(F, K)) return true; if (!ink) ink = watch(inkOf());
  const t0 = performance.now(), p = F.p, fa = F.facing, b = F.body, f = fig = figure(F, K), gy = typeof F.gr === 'function' ? F.gr(p[PEL].x) : F.ground ?? Math.max(p[8].y, p[10].y) + 3, m = c.getTransform(), k = Math.hypot(m.a, m.b) || 1;
  const mode = o.arcSt === undefined ? (F.arcSt || null) : o.arcSt, elven = F.weaponKey === 'elven', own = !!K.weapon && F.weaponKey === K.weapon, armed = !!(F.weaponKey && F.weaponKey !== 'unarmed' && F.weaponKey !== 'fists') && !F.stow && !F.armOff && o.bladeOK !== false, rigid = !mode || mode.mode === 'rigid' || mode.mode === 'pulse' || mode.mode === 'lock', stow = K.arc && elven && !!F.stow, mine = armed && own && (rigid || K.arc) || stow, other = armed && !mine && !elven && F.weaponKey !== 'rifle' ? weaponOf(F) : null, sheath = K.scab || stow || F.dead ? null : scabOf(F); f.reach = mine || !other ? K.reach : other.reach; f.bow = mine ? K.bow || 0 : 0;
  const h = p[HAB], a = p[HAF], q = p[TIP], ux = q.x - a.x, uy = q.y - a.y, l2 = ux * ux + uy * uy || 1, s = Math.max(K.longGrip ? -.45 : -.2, Math.min(1, ((h.x - a.x) * ux + (h.y - a.y) * uy) / l2)), two = armed && !o.apart && !Object.prototype.hasOwnProperty.call(F, 'guardArm') && Math.hypot(h.x - a.x - ux * s, h.y - a.y - uy * s) < (K.longGrip ? 8 : 4.5);
  const easy = Object.prototype.hasOwnProperty.call(F, 'guardArm') || !!F.openHand;
  const cleave = !!(K.off && S.cleaver && S.cleaver.state === 'hand' && S.F[S.cleaver.f] === F);
  const lying = p[1].y > p[0].y - Math.abs(p[1].x - p[0].x) * .5;
  // what he has on and what he has lost
  const wear = K.wears ? { off: !!F.coatOff, shield: F.coatShield || 0, open: F.coatOpen || 0, nade: F.grenade === 'coat', shred: F.coatShred || 0, drain: cl01(F.drain), eyeDr: cl01(F.drain) * (1 - cl01(F.eyeLit)), lost: !!F.armOff, pull: F.armTear > 0 || !!(S.pit && S.pit.pin && F === S.F[0]), seared: !!F.seared, dagger: F.sidearm === 'sheathed', charge: F.charge === 'belt' } : null; if (wear) f.wear3.step(F, Math.hypot(p[1].x - p[0].x, p[1].y - p[0].y), b.ua / (b.ua + b.fa), b.th / (b.th + b.sh));
  // (the bike under him is in the same picture, so each is before or behind the other as it is in the round)
  const V = F.mount && F.mount.kind === 'bike' && !F.mount.hide ? F.mount : null, bike = V ? bikeOf(V) : null, ride = V ? { B: V, bike, dep: F.dep, u: F.mountU ?? 1, v: Math.max(-900, Math.min(900, V.spd || ((V.vx || 0) + (S.scrollV || 0)) * V.fa)), yaw: o.yaw || 0 } : null; if (f.bike !== bike) { if (f.bike && f.bike.g.parent === f.body) f.bike.g.removeFromParent(); f.bike = bike; } if (bike && bike.g.parent !== f.body) f.body.add(bike.g);
  f.other = other; const chain = chainOf(gy); f.pose(p, fa, b, gy, o.yaw || 0, o.headYaw ?? (o.yaw && typeof FigKit !== 'undefined' && FigKit.headYaw && o.spin != null ? FigKit.headYaw(o.yaw) : o.yaw || 0), o, { armed, two, easy, severed: !!F.severed, gore: typeof GoreLook !== 'undefined' && GoreLook.PAL && GoreLook.PAL[S.gore] ? GoreLook.PAL[S.gore].mid : '#1c1420', blade: mine, stow, other, sheath, wear, ride, arc: mode, chain, scab: !!F.scab && !F.dead, openR: !armed, openL: !two && (easy || !!F.dead) && !cleave, lying, walking: !!F.cutWalk || Math.abs(F.velX || 0) > 30 });
  // (what has been done to him: the tears in Ilyas's coat are its own, wear.js)
  { const C = f.cuts || (f.cuts = new Cuts()), pal = typeof GoreLook !== 'undefined' && GoreLook.PAL && GoreLook.PAL[S.gore], had = C.n; C.set(f, pal && F.marks || NONE, K === ILYAS ? m => m.rip : null); if (pal && C.n) { G0.set(...rgb(pal.deep)); G1.set(...rgb(pal.mid)); G2.set(...rgb(pal.cut)); } if (C.n || had) for (const M of f.mats) { M.uniforms.nCut.value = C.n; M.uniforms.cuts.value = C.v; } }
  // the picture: what the game keeps of a man's drawing (sk_lightui.js, prepass: 70 past his joints to the sides, 48 up, 28 down; their
  // mirror too where he is turned), and of that what falls on the canvas it is for, with a little round it so no edge is found at the cut
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const see = (x, y) => { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }; for (const j of p) { see(j.x, j.y); see(2 * f.ax - j.x, j.y); }
  x0 -= 70; x1 += 70; y0 -= 48; y1 += 28; if (bike) for (const q of bike.ends) { const w = f.W(bike.at(q)), e = 9; see(w[0] - e, gy - w[1] + TILT * w[2] - e); see(w[0] + e, gy - w[1] + TILT * w[2] + e); } { const im = m.inverse(), e = 5, W = c.canvas.width, H = c.canvas.height; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (const [X, Y] of [[0, 0], [W, 0], [0, H], [W, H]]) { const x = im.a * X + im.c * Y + im.e, y = im.b * X + im.d * Y + im.f; a0 = Math.min(a0, x); a1 = Math.max(a1, x); b0 = Math.min(b0, y); b1 = Math.max(b1, y); } x0 = Math.max(x0, a0 - e); x1 = Math.min(x1, a1 + e); y0 = Math.max(y0, b0 - e); y1 = Math.min(y1, b1 + e); }
  if (!(x1 - x0 > 1 && y1 - y0 > 1)) { f.shown = false; f.last = null; return true; }
  // how fine: twice the canvas's pixels while they are few, less where he is seen close
  const u = Math.min(k * T3.SS, Math.max(k * 1.4, T3.fine), (MAXW - 1) / (x1 - x0), (MAXH - 1) / (y1 - y0)), pw = Math.ceil((x1 - x0) * u), ph = Math.ceil((y1 - y0) * u), box = [x0, x0 + pw / u, gy - y0 - ph / u, gy - y0]; ink.size(pw, ph);
  const d = o.dir || (o.light ? { x: o.light.x - f.ax, y: o.light.y - p[1].y } : { x: .5, y: -1 }), dl = Math.hypot(d.x, d.y) || 1, face = Math.cos(f.a), D = [d.x / dl * .8 + face * .62, -d.y / dl * .74], n = Math.hypot(...D);
  for (const M of f.mats) { M.uniforms.zAt.value = 0; M.uniforms.zR.value = bike ? DEEP : 150; } if (bike) for (const M of bike.mats) { M.uniforms.zAt.value = 0; M.uniforms.zR.value = DEEP; } ink.u.gapK.value = bike ? 150 / DEEP : 1;
  if ((mine || other) && !stow) blood(f, F, K, mode); if (wear) { const pal = typeof GoreLook !== 'undefined' && GoreLook.PAL && GoreLook.PAL[S.gore]; for (const M of [f.bt, f.sl, ...f.legM]) { M.uniforms.bl0.value.set(...(pal ? rgb(pal.deep) : [.05, .03, .05])); M.uniforms.bl1.value.set(...(pal ? rgb(pal.mid) : [.08, .05, .08])); } } ink.u.sleeve.value = wear && wear.off ? 0 : 1;
  const light = { key: rgb(o.key || '#ffcf86'), dir: [D[0] / n, D[1] / n], L: (L => { const e = Math.hypot(...L); return L.map(v => v / e); })([D[0] / n * .72, D[1] / n * .62, .42]), k: Math.min(1, o.rimK ?? 1) }; f.last = { pw, ph, u, light }; ink.draw(f.scene, box, u, light); ink.u.gapK.value = 1;
  const Y = v => gy - v; f.gy = gy; f.coil = !!(K.arc && mine && mode && (mode.mode === 'rolled' || mode.mode === 'unroll')) || stow; f.dep = F.dep; f.at = o.now || 0; f.box = box; f.shown = armed && (own && rigid || !!other); f.K0 = K; sweep(f, F, o); if (bike) RODE.set(V, S._rf); else snap(f, F, o);
  band(c, f, false); if (K.arc && mine) threadLight(c, f, mode, true); if (o.afterFarArm) o.afterFarArm(F);
  c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'low'; ink.put(c, box[0], Y(box[3]), box[1] - box[0], box[3] - box[2]); c.restore(); band(c, f, true); if (K.arc && mine) threadLight(c, f, mode, false);
  if (bike) lamp(c, V, bike, p => { const w = f.W(p); return { x: w[0], y: Y(w[1] - TILT * w[2]) }; }, f.W([1, 0, 0])[2] * (V.fa === fa ? 1 : -1), o.now || 0);
  if (wear) smoke(c, f, F, o.now || 0);
  // the light of his eyes, spilling a little past them
  c.save(); c.globalCompositeOperation = 'lighter'; if (K.glow && !F.severed) for (const e of f.eyes) { if (e.n < .12) continue; const x = e.p[0], y = Y(e.p[1] - TILT * e.p[2]), r = 5.2 * (o.opening ? 1.4 : 1); c.globalAlpha *= 1; const al = Math.min(1, e.n * 1.5) * .5 * (wear ? 1 - wear.eyeDr : 1); c.save(); c.globalAlpha *= al; c.drawImage(glow(K), x - r, y - r, 2 * r, 2 * r); c.restore(); } c.restore();
  // a weapon the model does not have is the game's own drawing of it
  if (armed && !mine && !other) { if (elven && typeof KaelLook !== 'undefined') bladeBy(c, F, o, mode); else if (o.drawOther) o.drawOther(F); }
  if (o.afterTorso && !K.scab && !stow && !sheath) o.afterTorso(F);
  if (K === ILYAS) KaelLook.seen.set(F, { haf: { x: a.x, y: a.y }, pel: { x: p[PEL].x, y: p[PEL].y }, turned: Math.abs(Math.sin(o.yaw || 0)) > .015 || Math.cos(o.yaw || 0) < 0 });
  T3.ms += (performance.now() - t0 - T3.ms) * .1; T3.n++; return true;
}
// the newest holes in a coat under fire glow at the edge and smoke
function smoke(c, f, F, now) { const w = f.wear3; if (F.coatOff || !w.hot.length) return; const G = f.torso, K = f.coat.g, at = []; for (const m of w.hot) { const r = Math.round((.06 + m.v * .92) * 18), k = Math.round((.03 + m.u * .47) * 32), rk = Math.max(1, Math.round(m.v * 8)), kk = Math.round(m.u * .5 * 26); for (const [g, i, j, b] of [[G, r, F.facing > 0 ? k : 32 - k, 1], [K, rk, F.facing > 0 ? kk : 26 - kk, 0]]) at.push({ p: flat(f, b ? f.W(g.get(i, j)) : g.get(i, j)), a: 1 - (F.coatShred - m.th) / .2, r: m.s, s: m.seed % 13 }); }
  c.save(); c.globalCompositeOperation = 'lighter'; for (const h of at) { const g = c.createRadialGradient(h.p.x, h.p.y, h.r * .4, h.p.x, h.p.y, h.r * 1.8); g.addColorStop(0, `rgba(255,140,50,${(.42 * h.a).toFixed(3)})`); g.addColorStop(1, 'rgba(255,90,30,0)'); c.fillStyle = g; c.fillRect(h.p.x - h.r * 2, h.p.y - h.r * 2, h.r * 4, h.r * 4); } c.restore();
  c.save(); c.lineCap = 'round'; for (const h of at) { c.beginPath(); for (let i = 0; i <= 8; i++) { const t = i / 8, x = h.p.x + Math.sin(now * 2.6 + h.s + t * 5) * 2.2 * t, y = h.p.y - t * 16; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.strokeStyle = `rgba(178,173,180,${(.24 * h.a).toFixed(3)})`; c.lineWidth = 1.4 + h.a; c.stroke(); } c.restore(); }
// ---------- the arc-blade let loose, its light, and blood on any blade ----------
// the whip's nodes (sk_stancesui.js, the painter's own flat ones), stood in the room: from his hand's depth out to the depth he fights at
// as it is thrown; hanging, they stay at his side. The first of them leave the hilt where the model holds it.
function chainOf(gy) { const up = (x, y, z) => [x, gy - y + TILT * z, z], chain = (st, O, X) => { const n = st.pts.length, t = [0, 1, 2].map(i => O[i] + X[i] * 4.5), hot = st.hot || 0, zf = (O[2] + 5) * (1 - hot), a = up(st.pts[0].x, st.pts[0].y, t[2]), d = [t[0] - a[0], t[1] - a[1]]; return st.pts.map((q, i) => { const k = i / (n - 1), z = t[2] + (zf - t[2]) * k, p = up(q.x, q.y, z), w = (1 - k) * (1 - k); p[0] += d[0] * w; p[1] += d[1] * w; return p; }); };
  chain.wrap = w => ({ p: up(w.x, w.y, 0), d: [w.dx, -w.dy, 0], k: w.k }); return chain; }
// the thread's light: a soft line behind the loose plates, and the bright point that runs up the blade as it locks
const LIT = ['rgba(127,243,227,', 'rgba(217,255,250,'];
function threadLight(c, f, st, back) { const B = f.blade, Q = p => flat(f, p); if (!B.nodes) return; c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = c.lineJoin = 'round';
  if (back) { if (B.free) { const h = .55 + .45 * (st && st.hot || 0); c.beginPath(); B.nodes.forEach((p, i) => { const q = Q(p); i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); }); for (const [w, a] of [[5, .08], [2.2, .16]]) { c.lineWidth = w; c.strokeStyle = LIT[0] + a * h + ')'; c.stroke(); } } }
  else if (B.front) { const q = Q(B.front), r = st.mode === 'pulse' ? 8 : 11, g = c.createRadialGradient(q.x, q.y, 0, q.x, q.y, r); g.addColorStop(0, LIT[1] + '.6)'); g.addColorStop(.12, LIT[0] + '.34)'); g.addColorStop(.45, LIT[0] + '.10)'); g.addColorStop(1, LIT[0] + '0)'); c.fillStyle = g; c.fillRect(q.x - r, q.y - r, 2 * r, 2 * r); }
  c.restore(); }
// blood: how wet his blade is and what of it is inside someone are the game's drawing's to know (GoreLook, sk_goreui.js). It is asked to
// draw nothing, so that the wound and the drops off the point are still made; the steel itself is the model's
const hex3 = s => rgb(s);
function blood(f, F, K, mode) { const U = (f.other ? f.steelO : f.steel).uniforms; U.wet.value = 0; U.cut.value.set(9, 9); if (typeof GoreLook === 'undefined' || !GoreLook.ok()) return;   /* global GoreLook */
  GoreLook.weapon(() => {}, F); const pal = GoreLook.PAL[S.gore], io = GoreLook.probe.inside(F), wp = F.wp, [a, b] = f.reach, s = u => (u * wp.len - a) / (b - a);
  if (pal) { U.bl0.value.set(...hex3(pal.deep)); U.bl1.value.set(...hex3(pal.mid)); U.wet.value = GoreLook.probe.wet(F); U.seed.value = (F.idx + 1) * 2.7; }
  if (F.sheath && S.t < F.sheath.t0 + F.sheath.out && F.scab === F.weaponKey && typeof scabFrame === 'function') { const m = scabFrame(F).mouth, h = F.p[HAF]; U.cut.value.set(s(Math.hypot(m.x - h.x, m.y - h.y) / wp.len), 9); return; }   /* global scabFrame */
  if (io && (!mode || mode.mode !== 'whip' && mode.mode !== 'lash')) U.cut.value.set(s(io.u0), io.u1 < .985 && pal ? s(io.u1) : 9); }
// ---------- what follows his blade and his body, taken from the figure as it is drawn ----------
// a point in the room, where it falls in the painter's own frame
const flat = (f, p) => ({ x: p[0], y: f.gy - (p[1] - TILT * p[2]), z: p[2] });
const on3 = (f, F, now) => !!f && on() && now - f.at < .12 && f.at <= now + 1e-6;
// the blur of a quick blade: the band it swept in the round, by the game's own rule for one (recordTrail, sk_core.js: how fast, how
// bright, how long it stays), in steps between where the blade was drawn last and where it is now
function sweep(f, F, o) { const now = o.now || 0, tr = f.trail || (f.trail = []), L = f.was, dt = L ? now - L.t : 0; if (dt > 0) { for (const e of tr) e.age += dt; while (tr.length && tr[0].age > tr[0].life) tr.shift(); }
  if (!f.shown || dt > .2 || dt < 0) { tr.length = 0; f.was = null; if (!f.shown) return; }
  const R = f.reach, h = f.hold, d = f.along, tip = [0, 1, 2].map(i => h[i] + d[i] * R[1]);
  if (L && f.was && dt > 0 && (F.motor == null || F.motor > .3)) { const v = Math.hypot(...tip.map((q, i) => q - L.tip[i])) / dt, fl = F.flair && now >= F.flair.from && F.flair.trail !== false, rel = Math.hypot(...tip.map((q, i) => q - L.tip[i] - (f.mid[i] - L.mid[i]))) / dt;
    if ((fl ? rel > 240 : v > 330) && v * dt < 78) {   /* (further than that in one picture is a jump, not a cut) */  const n = Math.max(1, Math.min(9, Math.ceil(Math.acos(Math.max(-1, Math.min(1, d[0] * L.d[0] + d[1] * L.d[1] + d[2] * L.d[2]))) / .14))), k = fl ? .12 : .3; let first = !tr.length || tr[tr.length - 1].gap;
      for (let j = first ? 0 : 1; j <= n; j++) { const u = j / n, dd = d.map((q, i) => L.d[i] + (q - L.d[i]) * u), m = Math.hypot(...dd) || 1, hh = h.map((q, i) => L.h[i] + (q - L.h[i]) * u), P = r => flat(f, hh.map((q, i) => q + dd[i] / m * r)), a = P(R[1] * k), b = P(R[1]); tr.push({ hx: a.x, hy: a.y, tx: b.x, ty: b.y, z: (a.z + b.z) / 2 - f.mid[2], age: (1 - u) * dt, life: fl ? .24 : .1, c: fl ? F.color : null }); } }
    else if (tr.length) tr[tr.length - 1].gap = true; }
  f.was = { t: now, h: h.slice(), d: d.slice(), tip, mid: f.mid.slice() }; }
// the part of the band that is behind him, or before him
function band(c, f, front) { const tr = f.trail; if (!tr || tr.length < 2) return; const w = p => { const u = Math.min(1, p.age / p.life); return 1 - u * u; }, mx = (a, b, t) => a + (b - a) * t; c.save(); const A0 = c.globalAlpha;
  for (let i = 1; i < tr.length; i++) { const a = tr[i - 1], b = tr[i]; if (a.gap || (b.z > -1) !== front) continue; const u = Math.min(1, b.age / b.life), al = (1 - u) * (1 - u) * (b.c ? .42 : .34); if (al <= .004) continue; const wa = w(a), wb = w(b);
    c.globalAlpha = A0 * al; c.globalCompositeOperation = b.c ? 'lighter' : 'source-over'; c.fillStyle = b.c || '#ffecd0'; c.beginPath(); c.moveTo(mx(a.tx, a.hx, wa), mx(a.ty, a.hy, wa)); c.lineTo(a.tx, a.ty); c.lineTo(b.tx, b.ty); c.lineTo(mx(b.tx, b.hx, wb), mx(b.ty, b.hy, wb)); c.closePath(); c.fill();
    if (b.c && u < .5) { c.globalAlpha = A0 * al * .9 * (1 - u * 2); c.strokeStyle = '#fff6e0'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(a.tx, a.ty); c.lineTo(b.tx, b.ty); c.stroke(); } } c.restore(); }
// an afterimage of a quick man is a picture of him as he was drawn then, in his own colour (the game keeps the joints; these are kept
// beside them, the last few, and found again by when they were taken)
const POOL = []; let pi = 0;
function snap(f, F, o) { const now = o.now || 0, L = f.snapped; if (L && now >= L.t && (now - L.t < .04 || (now - L.t < .5 && Math.hypot(f.mid[0] - L.m[0], f.mid[1] - L.m[1], F.dep - L.d) < 5))) return; f.snapped = { t: now, m: f.mid.slice(), d: F.dep };
  const g = POOL[pi] || (POOL[pi] = { cv: document.createElement('canvas') }), n = 208; pi = (pi + 1) % 40; if (g.cv.width !== n) g.cv.width = g.cv.height = n; const x = g.cv.getContext('2d'); x.globalCompositeOperation = 'copy'; ink.put(x, 0, 0, n, n); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = .72; x.fillStyle = (typeof elfTint === 'function' && elfTint(F)) || F.color || '#9ff'; x.fillRect(0, 0, n, n); x.globalAlpha = 1; g.t = now; g.F = F; g.box = f.box; g.gy = f.gy; }   /* global elfTint */
// the picture of him that was the last one taken at a time, drawn as light, a of it
function past(F, t, d, a) { let b = null; for (const q of POOL) if (q && q.F === F && q.t <= t + .03 && t - q.t < .56 && (!b || q.t > b.t)) b = q; if (!b || a <= 0) return; ctx.save(); ctx.translate(d * PSX, -d * PSY); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true; ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(b.cv, b.box[0], b.gy - b.box[3], b.box[1] - b.box[0], b.box[3] - b.box[2]); ctx.restore(); }
// (an afterimage outlasts the man's own drawing: he may have left the screen)
const had3 = F => { const f = figOf(F); return !!f && on()  && Math.abs(S.t - f.at) < .8; };
const who3 = F => { const f = figOf(F); return on3(f, F, S.t) ? f : null; };
function effects() {   /* global drawTrail, drawGhost, drawSwirl, sp2BladePts, cleaverDraw, ctx, P, PSX, PSY */
  // the game's own blur and swirl are for the painted man: not drawn for one whose blade is the model's
  const dt = drawTrail; drawTrail = function (tr) { if (tr && T3.on) { const i = S.trails.indexOf(tr), F = i >= 0 && S.F.find(q => q.idx === i), f = F && who3(F); if (f && (f.shown || f.coil)) return; } return dt.apply(this, arguments); };   // eslint-disable-line no-global-assign
  const ds = drawSwirl; drawSwirl = function (F) { const f = who3(F); if (f && (f.shown || f.coil) && !F.tailAct) return; return ds.apply(this, arguments); };   // eslint-disable-line no-global-assign
  const dg = drawGhost; drawGhost = function (g) { if (on()) { const F = S.F.find(q => q.color === g.color && q.weaponKey === g.wk && had3(q)) || S.F.find(q => q.color === g.color && had3(q)); if (F) { past(F, S.t - g.age, g.d, (1 - g.age / g.life) * .34); return; } } return dg.apply(this, arguments); };   // eslint-disable-line no-global-assign
  if (typeof drawElfGhost === 'function') { const de = drawElfGhost; drawElfGhost = function (g) { const F = S.F.find(q => q.body === g.body); if (F && had3(F)) { past(F, S.t - g.age, g.d, (1 - g.age / g.life) * .34); return; } return de.apply(this, arguments); }; }   /* global drawElfGhost */   // eslint-disable-line no-global-assign
  // the cuts are in his clothes (cuts.js): the painter's marks over him stand down, the rest of what it draws there does not
  const dm = drawMarks; drawMarks = function (F) { if (!who3(F)) return dm.apply(this, arguments); const M = F.marks; F.marks = NONE; try { return dm.apply(this, arguments); } finally { F.marks = M; } };   /* global drawMarks */   // eslint-disable-line no-global-assign
  // the lit edge runs along the model's blade
  if (typeof sp2BladePts === 'function') { const bp = sp2BladePts; sp2BladePts = function (F) { const f = who3(F); if (!f || !f.shown) return bp.apply(this, arguments); const [a, b] = f.reach, bow = f.bow, out = []; for (let i = 0; i <= 12; i++) { const s = i / 12, r = a + s * (b - a), q = bow * 4 * s * (1 - s) + (s < .86 ? 2.2 : 2.2 * (1 - (s - .86) / .14)), p = flat(f, f.hold.map((h, j) => h + f.along[j] * r + f.belly[j] * q)); out.push(P(p.x, p.y, F.dep)); } return out; }; }   // eslint-disable-line no-global-assign
  // the cleaver, in his hand and in front of the block, where the game's list of things to draw has it: the figure's hand and cleaver alone
  if (typeof cleaverDraw === 'function') { const cd = cleaverDraw; cleaverDraw = function (F) { const f = who3(F); if (!f || !f.off || !f.last) return cd.apply(this, arguments);
    const vis = [], keep = new Set([f.off, f.fist[1]]); f.scene.traverse(m => { if (m.isMesh) { vis.push([m, m.visible]); m.visible = keep.has(m); } }); const { pw, ph, u, light } = f.last, b = f.box; ink.size(pw, ph); ink.draw(f.scene, b, u, light); for (const [m, v] of vis) m.visible = v;
    ctx.save(); ctx.translate(F.dep * PSX, -F.dep * PSY); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'low'; ink.put(ctx, b[0], f.gy - b[3], b[1] - b[0], b[3] - b[2]); ctx.restore(); }; }   // eslint-disable-line no-global-assign
}
const GLOW = {}; function glow(K) { if (GLOW[K.name]) return GLOW[K.name]; const cv = GLOW[K.name] = document.createElement('canvas'), [r, g, b] = K.glow; cv.width = cv.height = 64; const x = cv.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, `rgba(${r},${g},${b},.95)`); q.addColorStop(.3, `rgba(${r},${g},${b},.40)`); q.addColorStop(1, `rgba(${r},${g},${b},0)`); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return cv; }
function bladeBy(c, F, o, mode) { const L = KaelLook.LOOKS[KaelLook.cfg.look], C = L.col, t = (x, i) => Array.isArray(x) ? x[i] : x, P = { blade: t(C.blade, 0) || '#16302f', bladeEdge: t(C.bladeEdge, 1) || '#efe0b4', glow: C.glow || '#7ff3e3', glow2: C.glow2 || '#d9fffa', goldDim: t(C.gold, 0) || '#a07a34', gold: t(C.gold, 1) || '#dcae54' }; const m = c.getTransform(); KaelLook.blade(c, F.p[HAF], F.p[TIP], F.facing, mode, P, null, 1, o.now || 0, { x: .2, y: -1 }, Math.hypot(m.a, m.b), 0); }
// ---------- the bikes (bike.js): under a rider in his picture, by themselves in one of their own ----------
// the lamp's own light over its glass, a flare as it comes round at the viewer, the tail light and the core. at: a point of it on the canvas; to: how
// squarely it heads at the viewer
const SPOT = {}; const spot = (r, g, b) => SPOT[r + g + b] || (SPOT[r + g + b] = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); for (const [t, a] of [[0, 1], [.16, .5], [.45, .16], [1, 0]]) q.addColorStop(t, `rgba(${r},${g},${b},${a})`); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return cv; })());
function lamp(c, B, bike, at, to, now) { const l = bike.lit, st = bike.style === 'street', run = cl01(B.run) * (B.wreck ? 0 : 1), put = (p, r, a, col) => { if (a <= .01) return; const q = at(bike.at(p)); c.globalAlpha = A0 * a; c.drawImage(spot(...col), q.x - r, q.y - r, 2 * r, 2 * r); }; c.save(); const A0 = c.globalAlpha; c.globalCompositeOperation = 'lighter'; const warm = st ? [255, 214, 140] : [150, 246, 234];
  if (to > -.3) put([61, 79, 0], 24, .62 * l, warm); const k = cl01(to * 1.35 - .25) * l; if (k > .03) { put([61, 79, 0], 34 + 46 * k, .85 * k, st ? [255, 232, 186] : [214, 255, 250]); const q = at(bike.at([61, 79, 0])), r = 60 * k + 20, g = c.createLinearGradient(q.x - r, 0, q.x + r, 0); g.addColorStop(0, 'rgba(255,240,214,0)'); g.addColorStop(.5, `rgba(255,240,214,${(.34 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(255,240,214,0)'); c.globalAlpha = A0; c.fillStyle = g; c.fillRect(q.x - r, q.y - .8, 2 * r, 1.6); }
  if (to < .5) put([-67, 67, 0], 9, .5 * run, [255, 74, 42]); if (!st) put([12, 26, 13], 11, (.30 + .10 * Math.sin(now * 3)) * (.35 + .65 * run) * (B.wreck ? 0 : 1), [127, 243, 227]); c.restore(); }
// a dropped weapon (fallen.js): a picture taken of a box about it
function take(c, scene, [x0, x1, y0, y1], at) { if (!ink) ink = watch(inkOf()); const m = c.getTransform(), k = Math.hypot(m.a, m.b) || 1, u = Math.min(k * T3.SS, Math.max(k * 1.4, T3.fine), (MAXW - 1) / (x1 - x0), (MAXH - 1) / (y1 - y0)), pw = Math.ceil((x1 - x0) * u), ph = Math.ceil((y1 - y0) * u), box = [x0, x0 + pw / u, y1 - ph / u, y1]; ink.size(pw, ph);
  ink.draw(scene, box, u, { key: rgb(at.key || '#ffcf86'), dir: [.35, .93], L: [.27, .58, .77], k: .8 }); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'low'; ink.put(c, at.x + box[0], at.g - y1, pw / u, ph / u); return { pw, ph, box, copy: g => ink.put(g, 0, 0, pw, ph) }; }
function fallen() { const di = drawItem; drawItem = function (it) { if (!on() || S.classicLook || it.stuck || it.key === 'elven') return di.apply(this, arguments); const F = S.F[it.owner], K = F ? (F.beast ? null : lookOn(F) ? ILYAS : castOn(F) ? kitOf(F, castSpec(F)) : null) : null, x = (it.a.x + it.b.x) / 2, g = S.arena.ground(x, it.dep), at = P(x, g, it.dep);   /* global drawItem */   // eslint-disable-line no-global-assign
  ctx.save(); try { if (drawFallen(ctx, it, K, { x: at.x, g: at.y, key: kaelLight({ p: [{ x, y: g - 40 }], dep: it.dep, facing: 1, station: x }).col }, take)) return; } catch (e) { T3.err = String(e && e.stack || e); console.error(T3.err); } finally { ctx.restore(); } return di.apply(this, arguments); }; }
// is he one the 3D draws in the saddle?
const cov = F => lookOn(F) ? covers(F, {}) : castOn(F) && !!kitOf(F, castSpec(F)) && !F.armOff;   /* global lookOn, castOn, castSpec, hwyTurn, hwyApply, drawVehicle, drawFighterItem, kaelLight, prjX, prjY */
const bike3 = B => on() && !!B && B.kind === 'bike' && !S.classicLook && (!B.rider || B.rider.mount !== B || cov(B.rider));
const inHis = B => { const F = B.rider; if (!F || F.mount !== B || F.hidden || F.gone || !S.F.includes(F)) return false; if (RODE.get(B) === S._rf) return true; const f = figOf(F); return !!f && !!f.bike && Math.abs(S.t - f.at) < .1; };
// one nobody is in the saddle of. Lying, it lies on the floor as the floor is seen (PSX, PSY), not as a man stands
const OWN = new WeakMap();
function alone(c, B, T, o) { if (!ink) ink = watch(inkOf()); const b = bikeOf(B); let s = OWN.get(b); if (!s) { s = { scene: new THREE.Scene(), root: new THREE.Group(), body: new THREE.Group() }; s.root.matrixAutoUpdate = false; s.scene.add(s.root); s.root.add(s.body); OWN.set(b, s); } if (b.g.parent !== s.body) s.body.add(b.g);
  const lie = ez(cl01(B.lie)), ky = TILT + (PSY - TILT) * lie, kx = -PSX * lie; s.root.matrix.set(1, 0, kx, 0, 0, 1, -ky, 0, 0, 0, 1, 0, 0, 0, 0, 1); let a = B.fa > 0 ? -(T ? T.yaw : 0) : Math.PI + (T ? T.yaw : 0); a += .2 * (1 - lie) * Math.cos(a); s.body.rotation.y = -a; s.body.position.set(B.x, 0, 0); b.pose(B, [0, 0, 0], 0, S.t);
  const ca = Math.cos(a), sa = Math.sin(a), W = p => { const x = p[0] * ca - p[2] * sa, z = p[0] * sa + p[2] * ca; return { x: B.x + x + kx * z, y: B.gy - (p[1] - ky * z) }; }, Q = b.ends.map(q => { const w = W(b.at(q)); return [w.x, w.y]; }); for (const M of b.mats) { M.uniforms.zAt.value = -45 * lie; M.uniforms.zR.value = DEEP; } ink.u.gapK.value = 150 / DEEP; if (lie > .02) { c.save(); c.fillStyle = 'rgba(3,2,8,.42)'; c.globalAlpha *= lie; c.beginPath(); c.ellipse(B.x + PSX * 26, B.gy - PSY * 26, 84, PSY * 47, 0, 0, Math.PI * 2); c.fill(); c.restore(); } stage(c, s.scene, Q, 12, B.gy, o); ink.u.gapK.value = 1; lamp(c, B, b, W, sa, S.t); }
const ez = t => t * t * (3 - 2 * t);
function bikes() { const ht = typeof hwyTurn === 'function' ? hwyTurn : () => null; let flat3 = 0; if (typeof hwyTurn === 'function') hwyTurn = B => flat3 ? null : ht(B);   // eslint-disable-line no-global-assign
  // (the ramp's painter narrows a rider and paints his bike round him: these turn)
  const df = drawFighterItem; drawFighterItem = function (F, tr) { const B = F.mount; if (!B || B.kind !== 'bike' || B.hide || F.hidden || !bike3(B)) return df.apply(this, arguments); const T = ht(B); if (!T) return df.apply(this, arguments); const y = [F._yaw, F._headYaw]; flat3++; ctx.save(); hwyApply(B.x, B.gy, { k: T.k, sx: 1 }); F._yaw = F._headYaw = T.yaw; try { return df.apply(this, arguments); } finally { [F._yaw, F._headYaw] = y; ctx.restore(); flat3--; } };   // eslint-disable-line no-global-assign
  const dv = drawVehicle; drawVehicle = function (B) { if (!bike3(B)) return dv.apply(this, arguments); if (B.hide || inHis(B)) return; const T = ht(B), L = kaelLight({ p: [{ x: B.x, y: B.gy - 60 }], dep: B.dep, facing: B.fa, station: B.x }); ctx.save(); if (T) hwyApply(prjX(B.x, B.dep), prjY(B.gy, B.dep), { k: T.k, sx: 1 }); ctx.translate(B.dep * PSX, -B.dep * PSY); try { alone(ctx, B, T, { light: L.light, dir: L.dir, key: L.col, rimK: L.rk }); } catch (e) { T3.err = String(e && e.stack || e); console.error(T3.err); } finally { ctx.restore(); } }; }   // eslint-disable-line no-global-assign
// a loose thing drawn by itself: its points in the painter's frame, how far round them it may reach
function stage(c, scene, Q, e, gy, o) { const m = c.getTransform(), k = Math.hypot(m.a, m.b) || 1, X = Q.map(q => q[0]), Y = Q.map(q => gy - q[1]), x0 = Math.min(...X) - e, x1 = Math.max(...X) + e, y0 = Math.min(...Y) - e, y1 = Math.max(...Y) + e, u = Math.min(k * T3.SS, Math.max(k * 1.4, T3.fine), (MAXW - 1) / (x1 - x0), (MAXH - 1) / (y1 - y0)), pw = Math.ceil((x1 - x0) * u), ph = Math.ceil((y1 - y0) * u); ink.size(pw, ph); const d = o.dir || (o.light ? { x: o.light.x - Q[0][0], y: o.light.y - Q[0][1] } : { x: .5, y: -1 }), dl = Math.hypot(d.x, d.y) || 1, D = [d.x / dl * .8, -d.y / dl * .74], n = Math.hypot(...D) || 1, L = [D[0] / n * .72, D[1] / n * .62, .42], ln = Math.hypot(...L);
  ink.draw(scene, [x0, x0 + pw / u, y1 - ph / u, y1], u, { key: rgb(o.key || '#ffcf86'), dir: [D[0] / n, D[1] / n], L: L.map(v => v / ln), k: Math.min(1, o.rimK ?? 1) }); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'low'; ink.put(c, x0, gy - y1, pw / u, ph / u); }
// his arm once it is off him, where the game paints it hanging (sk_storyui.js)
let spare = null; function looseArm(c, A, o) { if (!ink) ink = watch(inkOf()); spare = spare || new LooseArm(ILYAS); const P = [A.S, A.E, A.H].map(q => [q.x, -q.y, 0]), m = c.getTransform(), k = Math.hypot(m.a, m.b) || 1, e = 14 * (o.sz || 1), X = P.map(q => q[0]), Y = P.map(q => q[1]), x0 = Math.min(...X) - e, x1 = Math.max(...X) + e, y0 = Math.min(...Y) - e, y1 = Math.max(...Y) + e;
  spare.pose(...P, o.fa < 0 ? -1 : 1, { sz: o.sz || 1, bare: !!o.coatOff, drain: cl01(o.drain ?? 1) }); const u = Math.min(k * T3.SS, Math.max(k * 1.4, T3.fine), (MAXW - 1) / (x1 - x0), (MAXH - 1) / (y1 - y0)), pw = Math.ceil((x1 - x0) * u), ph = Math.ceil((y1 - y0) * u); ink.size(pw, ph); ink.u.sleeve.value = 0;
  const d = o.light ? { x: o.light.x - A.E.x, y: o.light.y - A.E.y } : { x: .5, y: -1 }, dl = Math.hypot(d.x, d.y) || 1, D = [d.x / dl * .8, -d.y / dl * .74], n = Math.hypot(...D) || 1, L = [D[0] / n * .72, D[1] / n * .62, .42], ln = Math.hypot(...L);
  ink.draw(spare.scene, [x0, x0 + pw / u, y1 - ph / u, y1], u, { key: rgb(o.key || '#ffcf86'), dir: [D[0] / n, D[1] / n], L: L.map(v => v / ln), k: Math.min(1, o.rimK ?? 1) }); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'low'; ink.put(c, x0, -y1, pw / u, ph / u); }
/* global castSpec */
export function install() { if (painted) return; painted = KaelLook.draw; T3.painted = (c, F, o) => painted.call(KaelLook, c, F, o);
  KaelLook.draw = function (c, F, o) { o = o || {}; T3.last = { p: F.p, F }; if (T3.pre && T3.pre(c, F, o)) return; if (on() && covers(F, o)) { c.save(); try { draw(c, F, o); c.restore(); return; } catch (e) { c.restore(); T3.err = String(e && e.stack || e); console.error(T3.err); } } fell(F); return painted.apply(this, arguments); };
  const piece = KaelLook.armPiece; KaelLook.armPiece = function (c, A, o) { if (on() && !(o && o.look)) { c.save(); try { looseArm(c, A, o || {}); c.restore(); return; } catch (e) { c.restore(); T3.err = String(e && e.stack || e); console.error(T3.err); } } return piece.apply(this, arguments); };
  // the cast: only a man on the stage, whole, as he fights (not the painter's own baking of his parts, nor a picture of him elsewhere)
  const cast = CastLook.draw; T3.castPainted = (c, F, sp, o) => cast.call(CastLook, c, F, sp, o);
  CastLook.draw = function (c, F, spec, o) { o = o || {}; const K = kitOf(F, spec); if (K && T3.preCast && T3.preCast(c, F, spec, o)) return; if (K && on() && !o.only && S.F.includes(F) && !F.armOff) { c.save(); try { draw(c, F, o, K); c.restore(); return; } catch (e) { c.restore(); T3.err = String(e && e.stack || e); console.error(T3.err); } } if (!o.only) fell(F); return cast.apply(this, arguments); };   /* global CastLook, S */
  // the goblins (envx/beasts.js), whole or in two
  if (typeof BeastLook !== 'undefined') { const bd = BeastLook.draw; T3.beastPainted = (c, F, o) => bd.call(BeastLook, c, F, o); BeastLook.draw = function (c, F, o) { o = o || {}; const K = F.pitCast ? null : F.beast === 'goblin' ? goblinKit(F) : F.beast === 'lizard' ? ixetKit(F) : null; if (K && T3.preBeast && T3.preBeast(c, F, o)) return; if (K && on() && (S.F.includes(F) || o.any)) { c.save(); try { draw(c, F, Object.assign({}, o, { who: F, yaw: o.yaw ?? F._yaw ?? 0 }), K); c.restore(); return; } catch (e) { c.restore(); T3.err = String(e && e.stack || e); console.error(T3.err); } } fell(F); return bd.apply(this, arguments); }; }   /* global BeastLook */
  // the end of Ixet's tail, cut off him and thrashing on the floor
  if (typeof BeastLook !== 'undefined' && BeastLook.tailPiece) { const tp = BeastLook.tailPiece, BITS = new WeakMap(), bits = []; V11UI.tick.push(() => { for (let i = bits.length; i--;) if (!(S.tailBits || []).includes(bits[i][0])) free(bits.splice(i, 1)[0][1].scene); }); BeastLook.tailPiece = function (c, P, o) { if (!on() || !P || !P.F || P.F.beast !== 'lizard' || !P.q || P.q.length < 2) return tp.apply(this, arguments); c.save(); try { const K = ixetKit(P.F); if (!ink) ink = watch(inkOf()); let t = BITS.get(P); if (!t) { BITS.set(P, t = new TailBit(K)); bits.push([P, t]); } const gy = P.F.gr ? P.F.gr(P.q[0].x) : Math.max(...P.q.map(q => q.y)) + 4; t.pose(P.q.map(q => [q.x, gy - q.y, 0]), P.i0, P.N, K.sz); stage(c, t.scene, P.q.map(q => [q.x, q.y]), 22 * K.sz, gy, o || {}); c.restore(); return; } catch (e) { c.restore(); T3.err = String(e && e.stack || e); console.error(T3.err); } return tp.apply(this, arguments); }; }
  // (the station and the tunnels: what every goblin's head is carved from is made as the scene opens, one piece to a picture)
  V11UI.tick.push(tidy);
  { let done = false; V11UI.tick.push(() => { if (done || !on() || !S.story || !['platform', 'line', 'deep'].includes(S.story.key)) return; done = carveAhead() && ixetAhead(); }); }   /* global V11UI */
  T3.carveAhead = carveAhead; T3.goblinKit = goblinKit; T3.mk = K => new (K.make || Figure)(null, K); T3.draw = draw; T3.K = { ILYAS, ORRIN, HESK, ODILE, SABLE, QADIR, BRASK, IYLA, DORAN, KESSA, KADE, HALLOWELL, WHITE, AMRI }; T3.kitOf = F => kitOf(F, castSpec(F)); T3.kitFor = (sp, F) => crewOK(sp) ? crewKit(sp, F) : null; T3.figOf = figOf; T3.count = count; T3.gl = () => ink && ink.r.getContext(); effects(); bikes(); fallen(); tankGlass(T3, () => on() && !S.classicLook); T3.fig = () => fig; T3.figOf = figOf; }
