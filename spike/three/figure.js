// The 3D figure on the game's own skeleton. The game hands over what it hands its painter: twelve joints in his profile, how far he
// has turned, how far out each hand and foot is. They are set back in the round here (his hips and shoulders turning with his
// stride and his arm, his elbows and knees found in space, the blade crossing in front of him as it comes down), and the parts are
// put on them. Nothing here writes to the game.
import * as THREE from 'three';
import { Grid, lin, TAU, cl, lerp, ease, add, sub, mul, nrm, cross, dot, len, mix, madd, tab, tube, reach } from './shape.js';
import { Ink, mat, ids } from './ink.js';
import { Coat } from './coat.js';
import * as M from './model.js';
import { ILYAS } from './ilyas.js';
import { ArcBlade } from './arcblade.js';
import { arm } from './armoury.js';
import { gunParts, gunMove } from './guns.js';
import { seatOf } from './bike.js';
import { Wear, vestTex, armTex, flapTex, MUS } from './wear.js';
const PEL = 0, CHE = 1, HEAD = 2, ELF = 3, HAF = 4, ELB = 5, HAB = 6, KNF = 7, FTF = 8, KNB = 9, FTB = 10, TIP = 11, PI = Math.PI;
// how far along a blade each of its points is, for the blood on it
export const steel = (g, [a, b]) => { const p = g.getAttribute('position'), u = g.getAttribute('uv'), d = g.getAttribute('idem'); for (let i = 0; i < p.count; i++) if (d.getX(i) === ids.blade) u.setXY(i, cl((p.getX(i) - a) / (b - a), .004, 1), p.getY(i) / 5); return g; };
export const TILT = .16;    // the floor is seen from a little above: what is nearer the viewer sits lower
export class Figure {
  // K: who he is (ilyas.js, orrin.js): his build, his colours and his own parts, put on the one body everyone shares
  constructor(ink, K = ILYAS) {
    this.ink = ink; this.K = K; const S = this.scene = new THREE.Scene(), root = this.root = new THREE.Group(), B = this.body = new THREE.Group(); root.matrixAutoUpdate = false; root.matrix.set(1, 0, 0, 0, 0, 1, -TILT, 0, 0, 0, 1, 0, 0, 0, 0, 1); S.add(root); root.add(B);
    const C0 = K.col, hid = s => K.bare || K.skinHands ? ids.neck : ids['hand' + s];
    const plain = mat(), sk = K.skirt && mat({ map: K.skirt.tex(), back: ids.lining, backCol: K.skirt.lining }), bt = mat({ map: K.bodyTex() }), sl = mat({ map: K.sleeveTex(), bare: K.bareFrom || (K.bare ? .66 : 0), bareCol: K.bare || K.bareFrom ? lin(C0.glove) : null }); this.mats = [plain, bt, sl]; const lt = K.legTex && mat({ map: K.legTex() }); if (lt) this.mats.push(lt); if (sk) this.mats.push(sk);
    if (K.wears) this.dress(K, plain, bt, sl, sk);
    const mesh = (g, m = plain, p = B) => { const q = new THREE.Mesh(g, m); q.frustumCulled = false; p.add(q); return q; }, stiff = (g, m) => { const q = mesh(g, m); q.matrixAutoUpdate = false; return q; };
    const G = (r, c, o) => new Grid(r, c, Object.assign({ wrap: true }, o)), C = K.col;
    this.tr = K.build.full ? 31 : 19; this.tc = K.build.full ? 41 : 33; this.torso = G(this.tr, this.tc, { id: ids.torso }); mesh(this.torso.geo, bt);
    this.neck = G(5, 15, { id: ids.neck, color: C.neck }); mesh(this.neck.geo);
    if (K.collar) { const c = this.collar = new Grid(5, 21, { id: ids.collar, color: C.collar || C.cloth }), e = C.collarTrim || C.trim; c.tint(0, 0, 0, 20, e); c.tint(0, 4, 0, 0, e); c.tint(0, 4, 20, 20, e); mesh(c.geo); }
    this.arm = ['R', 'L'].map(s => { const g = G(15, 15, { id: ids['arm' + s] }), c = G(5, 15, { id: ids['cuff' + s], color: C.cuff }); c.tint(0, 0, 0, 14, C.trim); if (K.cuffEdge) c.tint(4, 4, 0, 14, C.trim); const mg = mesh(g.geo, K.wears && s === 'L' ? this.slL : sl), mc = mesh(c.geo); return { g, c, mg, mc }; });
    this.leg = ['R', 'L'].map(s => { const g = G(15, 15, { id: ids['leg' + s], color: C.trouser }); mesh(g.geo, K.wears ? this.legM[s === 'R' ? 0 : 1] : lt || plain); return g; });
    if (K.skirt) { this.coat = new Coat(K.skirt); this.coatM = mesh(this.coat.g.geo, sk, root); }
    this.head = stiff(K.head()); this.hair = stiff(K.hair());
    this.fist = ['R', 'L'].map(s => stiff(M.fist(hid(s), C.glove))); this.open = ['R', 'L'].map(s => stiff(M.openHand(hid(s), C.glove))); this.shoe = ['R', 'L'].map(s => stiff(M.shoe(ids['shoe' + s], C.toe)));
    this.lent = new Map(); this.stiff = stiff; this.blade = K.arc ? new ArcBlade(g => mesh(g, plain, root), stiff, M.COL) : K.blade ? stiff(steel(K.blade(), K.reach)) : new THREE.Object3D(); this.steel = plain; if (K.off) { this.off = stiff(K.off()); this.off.visible = false; } if (K.gem) this.gem = stiff(K.gem()); if (K.scab) this.scab = stiff(K.scab()); if (K.neckwear) this.wear = stiff(K.neckwear()); if (K.belt) this.belt = stiff(K.belt());
    if (K.wears) this.extras(mesh, stiff, C);
    this.m = { t: null };
  }
  // the materials of a man whose clothes can be cut, shot and taken off him: a picture of the damage to each piece
  dress(K, plain, bt, sl, sk) { const w = this.wear3 = new Wear(), lining = [.16, .60, .55], hurt = (m, p, o = {}) => { m.uniforms.dmg.value = p.tex; m.uniforms.useDmg.value = 1; if (o.thru) m.uniforms.thru.value = 1; if (o.under) m.uniforms.under.value.set(...o.under); return m; };
    hurt(bt, w.body, { under: lining }); hurt(sl, w.arm, { under: lining }); if (sk) hurt(sk, w.skirt, { thru: 1, under: lining }); this.slL = mat({ map: sl.uniforms.map.value }); this.legM = w.legs.map(p => hurt(mat(), p, { under: [.10, .075, .105] })); this.mats.push(this.slL, ...this.legM); this.bt = bt; this.sl = sl; this.sk = sk; this.coatTex = [bt.uniforms.map.value, sl.uniforms.map.value]; this.off3 = null; }
  // the coat held round in front of him, what he carries under it, and what is left of an arm
  extras(mesh, stiff, C) { this.shield = new Grid(11, 21, { id: ids.skirt }); this.shieldM = mesh(this.shield.geo, this.sk); this.shieldM.visible = false; const fm = mat({ map: flapTex(), back: ids.skirt, backCol: lin(C.cloth) }); this.mats.push(fm); this.flap = new Grid(9, 8, { id: ids.lining, flip: true }); this.flapM = mesh(this.flap.geo, fm); this.flapM.visible = false; const one = g => { const m = stiff(g); m.visible = false; return m; };
    this.dagger = one(M.sheathedDagger(true)); this.sheath = one(M.sheathedDagger(false)); this.charge = one(M.beltCharge()); this.nade = one(M.grenade()); this.stump = one(M.stump(C, false)); this.stumpS = one(M.stump(C, true)); }
  // w: what the game says he has on and has lost; Q: where his trunk is
  worn(w, Q) { const off = !!w.off, vis = (m, v) => { m.visible = v; return v; }, U = m => m.uniforms, lost = !!w.lost, { P, up, T, th, F, Zz, sz } = Q;
    if (this.off3 !== off) { this.off3 = off; if (off && !this.vestT) { this.vestT = vestTex(); this.armT = [armTex(7), armTex(3)]; } U(this.bt).map.value = off ? this.vestT : this.coatTex[0]; [this.sl, this.slL].forEach((m, i) => { U(m).map.value = off ? this.armT[i] : this.coatTex[1]; U(m).skin.value = off ? 1 : 0; U(m).ink.value = off ? 1 : 0; }); U(this.bt).ink.value = off ? 1 : 0; U(this.bt).dull.value.set(.204, .255, .247); U(this.bt).under.value.set(...(off ? [.12, .09, .12] : [.114, .384, .361])); U(this.sl).under.value.set(...(off ? [.12, .09, .12] : [.114, .384, .361]));
      for (const a of this.arm) { a.c.tint(1, 4, 0, 14, off ? '#1f1712' : this.K.col.cuff); a.c.tint(4, 4, 0, 14, this.K.col.trim); a.c.geo.getAttribute('color').needsUpdate = true; } }
    for (const m of this.mats) { U(m).drain.value = w.drain; U(m).eyeDr.value = w.eyeDr; }
    if (this.coatM) this.coatM.visible = !off;
    this.arm[0].mg.visible = this.arm[0].mc.visible = !lost; if (lost) this.fist[0].visible = this.open[0].visible = false;
    for (const m of [this.stump, this.stumpS]) m.visible = false;
    if (lost) { const { S, d: d0 } = this.stumpAt, d = nrm(madd([0, 0, 0], Zz(Q.ts), .82, up, -.42, d0, .25)), y = nrm(cross(d, F(Q.ts))), m = w.seared ? this.stumpS : this.stump; m.visible = true; this.put(m, d, y, cross(d, y), madd(S, d, .9 * sz), sz); }
    { const k = cl(w.shred * 1.6, 0, 1), dk = [.022, .030, .034], ln = [.16, .60, .55]; if (!off) for (const m of [this.bt, this.sl]) U(m).under.value.set(...ln.map((v, i) => lerp(v, dk[i], k))); }
    // on his belt: the dagger across the small of his back, the charge at his hip
    const back = madd(P, up, .02 * T, F(th), -10.4 * sz), dg = nrm(madd([0, 0, 0], Zz(th), .84, up, .52, F(th), -.06)), bz = mul(F(th), -1);
    for (const [m, v] of [[this.dagger, off && w.dagger], [this.sheath, off && !w.dagger]]) if (vis(m, v)) { const y = nrm(cross(bz, dg)); this.put(m, dg, y, cross(dg, y), back, sz); }
    if (vis(this.charge, off && w.charge)) { const s = Q.fa > 0 ? 1 : -1, n = nrm(madd([0, 0, 0], F(th), .55, Zz(th), .84 * s)), x = nrm(cross(up, n)); this.put(this.charge, x, up, n, madd(P, up, .03 * T, F(th), 5.2 * sz, Zz(th), 9.6 * s * sz), sz); }
    // the front of the coat swept back by the hand that holds it: it turns over on the line of his side and shows its lining, and the grenade in its loop
    const op = off || lost ? 0 : ease(w.open); this.nade.visible = false; if (vis(this.flapM, op > .02)) { const H = Q.HH[0], z = Zz(th), f = F(th), G = this.flap, sn = Math.sin(op * Math.PI) * 9, O = v => v < .4 ? mix(madd(mix(Q.sec(.88 * T, 2.0, 1.1), H, .22), up, 1.5), madd(H, f, 1.4, up, 1.2, z, 1.5), v / .4) : mix(madd(H, f, 1.4, up, 1.2, z, 1.5), madd(H, f, -2.4 + Math.sin(Q.now * 3.1) * .8, up, -21, z, .5), (v - .4) / .6);
      for (let r = 0; r < 9; r++) { const v = r / 8, u = lerp(.86 * T, -.12 * T, v), h = Q.sec(u, 1.35, 1.03), e = mix(Q.sec(u, .2, 1.05), O(v), op); for (let c = 0; c < 8; c++) { const t = c / 7; G.set(r, c, madd(mix(h, e, t), z, (sn * t + 2.2 * Math.sin(t * Math.PI) * op + .5) * sz)); } } G.done();
      if (vis(this.nade, w.nade && op > .3)) { const a = G.get(2, 4), b = G.get(3, 4), y = nrm(sub(a, b)), n = nrm(madd(z, y, -dot(z, y))); this.put(this.nade, cross(y, n), y, n, madd(a, n, 1.6), sz); } }
    // the coat swept round as a shield: a sheet from his near flank round in front of him, its top edge at his hands, its hem at his shins
    const e = off ? 0 : ease(w.shield); if (vis(this.shieldM, e > .02)) { const s = Q.fa > 0 ? 1 : -1, fw = F(th), hf = Math.max(14, ...Q.HH.map(h => dot(sub(h, P), fw))), hu = Math.max(...Q.HH.map(h => h[1])), R = 11, C = 21, now = Q.now;
      for (let c = 0; c < C; c++) { const u = c / (C - 1), ph = lerp(1.78, -1.25, u) * s, cf = Math.max(0, Math.cos(ph)), top = lerp(P[1] + .17 * T, lerp(P[1] + .86 * T, hu + 4.5, cf ** .7), e), bot = lerp(P[1] - 44, 17 + 3 * Math.sin(u * 9), e);
        for (let r = 0; r < R; r++) { const v = r / (R - 1), y = lerp(top, bot, v), lean = y > P[1] ? up[0] / Math.max(.4, up[1]) * (y - P[1]) : 0, rad = lerp(9.9, 10.2 + (hf - 6.5) * cf ** .75, e) * sz * (1 + .16 * v) + (Math.sin(now * 7.1 + ph * 2.4 + v * 3) * 1.3 + Math.sin(u * 23) * .9) * e * v + Math.sin(u * 23 + 1) * .5 * e, z = Math.sin(ph) * rad * (1 - .12 * e * cf);
          this.shield.set(r, c, [P[0] + lean + Math.cos(ph) * rad, y, z]); } }
      this.shield.done(); } }
  // a weapon that is not his own, or its scabbard, out of the armoury: made once for him, only the one he has is seen
  borrow(it) { let m = this.lent.get(it); if (!m) { const k = arm(it); this.mats.push(k); m = this.stiff(it.geo, k); if (it.gun) { gunParts(it, m); for (const p of m.children) if (p.material !== k) this.mats.push(p.material); } this.lent.set(it, m); } m.visible = true; return m; }
  // a hand on a gun: his right on the grip, thumb to the left of it; his left under the handguard, on the post, or round the right one
  gunHand(i, G, H, d, up, gu, k, sz) { const out = cross(d, up), f = v => nrm(sub(v, mul(gu, dot(v, gu)))); if (!i) { const x = f(d), y = cross(x, gu); this.put(this.fist[0], x, y, gu, madd(H, x, -2.1 * k, y, 1.0 * k), k); return; }
    if (G.fore3 && G.fore !== 'post') { const y = mul(up, -1); this.put(this.fist[1], out, y, d, madd(H, up, (G.bore - 2.6) * .9, out, -2.1 * k, y, 1.0 * k), k); return; }
    const x = f(d), y = cross(gu, x), o = G.fore3 ? madd(H, up, -1.2) : madd(H, x, 1.1 * sz, y, 1.5 * sz, gu, -.7 * sz); this.put(this.fist[1], x, y, gu, madd(o, x, -2.1 * k, y, 1.0 * k), k); }
  // a stiff piece set down: its x, y, z axes and where its origin goes
  put(m, x, y, z, p, k = 1) { m.matrix.set(x[0] * k, y[0] * k, z[0] * k, p[0], x[1] * k, y[1] * k, z[1] * k, p[1], x[2] * k, y[2] * k, z[2] * k, p[2], 0, 0, 0, 1); }
  // J: joints; fa: the way the pose faces; yaw: how far he is turned from it; o: what the painter was handed
  pose(J, fa, b, gy, yaw, hyaw, o, q) {
    const sz = b.h * (.93 + .07 * b.bulk), st = this.m, now = o.now || 0, ax = this.ax = (J[PEL].x + J[CHE].x) / 2, back = st.t != null && now >= st.t && now - st.t < .3, dt = back ? now - st.t : 0; st.t = now;
    const sm = (k, v, tau) => { if (!back || st[k] == null) st[k] = v; else st[k] += (v - st[k]) * (1 - Math.exp(-dt / tau)); return st[k]; };
    const at = (i, l) => [(J[i].x - ax) * fa, gy - J[i].y, l];
    // ----- how far round he is: 0 to the right, a half turn to the left, his front to the viewer between them. He never stands quite
    // in profile: he is opened a little toward the viewer, less when he strikes, so a blow lands where the game lands it
    let a = fa > 0 ? -yaw : PI + yaw, ah = fa > 0 ? -hyaw : PI + hyaw;
    const R = q.ride, B = this.K.build, T = len(sub(at(CHE, 0), at(PEL, 0))), LS = 12.2 * sz * B.wide * B.span, LH = 5.4 * sz * B.stance, hv = back && st.tip ? Math.hypot(J[TIP].x - st.tip[0], J[TIP].y - st.tip[1]) / Math.max(dt, .008) : 0; if (dt > 0 || !st.tip) st.tip = [J[TIP].x, J[TIP].y];
    const fast = sm('fast', q.armed ? ease((hv - 250) / 900) : 0, .09), open = sm('open', R ? (R.B.fa !== fa ? .85 : .2) : q.easy ? .62 : .44, .25) * (1 - .6 * fast) * (q.lying ? 0 : 1); a += open * Math.cos(a); ah += (R ? .5 : open * .62) * Math.cos(ah);
    // (filmed walking, he faces the way he goes: walk.js)
    const wk = q.stride; if (wk) { const to = v => v + Math.atan2(Math.sin(wk.a - v), Math.cos(wk.a - v)) * wk.w; ah = to(ah); a = to(a); }
    // (filmed on his bike, he looks along the road, or as far round to his right from it as he is told: dusk.js)
    if (R && q.face != null) ah = a + q.face;
    this.a = a; const ca = Math.cos(a), sa = Math.sin(a), W = p => [p[0] * ca - p[2] * sa + ax, p[1], p[0] * sa + p[2] * ca];   // his frame to the room's
    this.W = W;
    // on a bike: the legs go its way, and above them he may turn round in the saddle. where(x, y, z, s): a point of it, z out on its right (s 1) or
    // its left; by(i, x, y): how far the game has a joint of his from a point of it; on: how much he is in the saddle
    let where = null, seat = null, onIt = 0, turned = false, hb = 0; const by = (i, x, y) => { const q = bikeAt(R.B, x, y); return Math.hypot(J[i].x - q.x, J[i].y - q.y); };   /* global bikeAt, PSX, PSY */
    if (R) { const V = R.B, dd = V.dep - R.dep, m = V.fa < 0 ? -1 : 1; let ab = V.fa > 0 ? -R.yaw : PI + R.yaw; ab += .2 * Math.cos(ab); this.ab = ab; const d = hb = ab - a, l = (V.x + dd * PSX - ax) * V.fa, c = Math.cos(d), n = Math.sin(d); turned = V.fa !== fa; onIt = ease(R.u); seat = seatOf(V); const back = -dd;   // (back: he is still beside it, getting on)
      R.bike.pose(V, [l * c + back * sa, gy - V.gy + dd * (PSY - TILT), l * n + back * ca], d, now, q.run || null); where = (x, y, z, s) => R.bike.at([x, y, z * s * m]); }
    const ck = q.other && q.other.gun && q.other.gun.stock && q.two ? this.cheek || 0 : 0;   // (his cheek on a stock: his left side to the front of him, his head down to the sight)
    // ----- the trunk: up from the hips, its shoulders and hips turned about it -----
    const P = at(PEL, 0), Ch = at(CHE, 0), up = nrm(sub(Ch, P)), fw = nrm([up[1], -up[0], 0]), Z = [0, 0, 1];
    const stride = (at(FTF, 0)[0] - at(FTB, 0)[0]), th = sm('th', R ? (turned ? -Math.sign(ca || 1) * 1.2 * onIt : 0) : cl(stride / 80, -1, 1) * .34, .05), hr = at(HAF, 0), hl = at(HAB, 0), ts = sm('ts', cl((dot(sub(hr, Ch), fw) - dot(sub(hl, Ch), fw)) / 46, -1.2, 1) * (q.two ? .2 : .52) - .34 * ck, .05);
    const tw = u => lerp(th, ts, ease(u / T)), F = t => madd([0, 0, 0], fw, Math.cos(t), Z, -Math.sin(t)), Zz = t => madd([0, 0, 0], Z, Math.cos(t), fw, Math.sin(t));
    const wo = q.wear; const D = wo && wo.off ? .98 : 1.05; let form = (u, front) => { const t = u / T; let f = t <= .05 ? B.hips : t < .4 ? lerp(B.hips, B.waist, (t - .05) / .35) : t < .8 ? lerp(B.waist, B.chest, (t - .4) / .4) : lerp(B.chest, B.neck / B.wide, cl((t - .93) / .12, 0, 1)); f *= B.wide; if (front > 0) f *= 1 + (B.belly - 1) * Math.max(0, 1 - Math.abs(t - .3) / .34) * front; else f *= 1 + (B.back - 1) * Math.max(0, 1 - Math.abs(t - .78) / .3) * -front; return f; }, body = [[-.17 * T, -8.4, 6.0, 10.6], [-.1 * T, -9.0 * D, 6.6 * D, 11.8], [0, -9.0 * D, 7.0 * D, 11.6 * D], [.2 * T, -7.2 * D, 7.0 * D, 10.1 * D], [.36 * T, -6.4 * D, 7.2 * D, 9.3 * D], [.55 * T, -7.4 * D, 8.4 * D, 10.7 * D], [.72 * T, -8.6 * D, 9.2 * D, 12.4 * D], [.86 * T, -8.4 * D, 8.4 * D, 13.6 * D], [.95 * T, -7.0, 6.8, 13.0], [T, -5.6, 5.3, 9.2], [T + 1.8, -4.4, 3.6, 5.6], [T + 3.4, -3.9, 3.0, 4.4]];
    // a woman's: a smaller ribcage, narrow shoulders, her waist high and drawn in, her hips the widest of her
    if (B.fem) { body = [[-.17 * T, -9.0, 6.3, 12.0], [-.09 * T, -9.7, 6.8, 12.9], [.01 * T, -9.4, 6.9, 12.5], [.10 * T, -8.2, 6.7, 11.3], [.23 * T, -6.4, 6.0, 9.0], [.36 * T, -5.6, 5.4, 7.6], [.50 * T, -6.2, 5.8, 8.3], [.66 * T, -7.1, 7.0, 9.7], [.80 * T, -7.2, 6.6, 10.8], [.90 * T, -6.4, 5.7, 11.2], [.955 * T, -5.6, 5.0, 10.2], [T, -4.7, 4.1, 7.0], [T + 1.8, -3.8, 3.0, 4.4], [T + 3.4, -3.2, 2.5, 3.5]]; form = u => { const t = u / T; return B.wide * (t < .2 ? B.hips : t < .5 ? lerp(B.hips, B.waist, ease((t - .2) / .16)) * (t > .36 ? lerp(1, B.chest / B.waist, ease((t - .36) / .14)) : 1) : B.chest); }; }
    const bust = B.fem ? (u, w) => { const t = u / T - .645, a = Math.abs(w); return B.bust * 11 * Math.exp(-((t / (t < 0 ? .085 : .19)) ** 2)) * Math.max(.62 * Math.exp(-((a / .5) ** 2)), Math.exp(-(((a - .52) / .40) ** 2))); } : (u, w) => B.bust * 11 * Math.exp(-(((u / T - .68) / .13) ** 2)) * Math.exp(-(((Math.abs(w) - .50) / .36) ** 2));
    // (a fuller one, `full`: two rounded forms laid on her ribs, round beneath and easing up to the collarbone, the cloth drawn over between them; `perk`: set higher, rounder above, and lifted)
    const pk = B.perk || 0, dome = (u, z) => { const t = u / T - .63 - .045 * pk, a = Math.abs(z) - 4.8 * B.wide, up = cl(t / .10, 0, 1), d = (t / (t < 0 ? .125 + .02 * pk : .27 - .075 * pk)) ** 2 + (a / (a < 0 ? 8.2 : 5.6)) ** 2; return d >= 1 ? 0 : B.full * (1 - d) ** (.62 + (.5 - .28 * pk) * ease(up)); };
    const bend = u => { const t = cl(u / T, 0, 1); return Math.sin(t * PI) * -.9; };   // (the small of his back)
    const sec = (u, ph, k = 1) => { const [s0, s1, w] = tab(body, u), t = tw(u), c = Math.cos(ph), s = Math.sin(ph), fm = form(u, c), fw0 = form(u, 0), pw = v => Math.sign(v) * Math.abs(v) ** .86; const zz = w * pw(s) * k * fw0, h = B.full && c > -.2 ? dome(u, zz) * ease(cl((c + .2) / .45, 0, 1)) : 0; return madd(P, up, u + h * .22 * pk, F(t), ((s0 + s1) / 2 * fw0 + (s1 - s0) / 2 * pw(c) * k * fm + bend(u) + (B.full ? h : B.bust ? bust(u, Math.atan2(s, c)) : 0)) * sz, Zz(t), (zz + Math.sign(zz) * h * .30 * ease(cl((Math.abs(zz) - 3) / 5, 0, 1))) * sz); };
    for (let r = 0; r < this.tr; r++) { const u = lerp(this.K.hem * T, T + 3.2, r / (this.tr - 1)); for (let c = 0; c < this.tc; c++) this.torso.set(this.tr - 1 - r, c, sec(u, c / (this.tc - 1) * TAU)); } this.torso.done();
    // ----- the head, on the neck: his neck carries it a little forward of his chest, and it looks where the game has it look -----
    const H0 = at(HEAD, 0), lean = Math.atan2(up[0], up[1]), off = !!q.severed, roll = off ? (st.sx ??= J[HEAD].x, st.sr = Math.atan2(up[0], up[1]) * .35 + (J[HEAD].x - st.sx) * fa / 7.5) : (st.sx = null, 0), nod = off ? roll : q.look ? q.look[1] : cl(lean * .35 + (q.nod || 0), -.6, .8), rel = q.look ? q.look[0] : cl(Math.atan2(Math.sin(ah - a), Math.cos(ah - a)), -1.35, 1.35), hx0 = [Math.cos(nod), -Math.sin(nod), 0], hy = nrm([Math.sin(nod), Math.cos(nod), .20 * ck]), hx = madd([0, 0, 0], hx0, Math.cos(rel), Z, Math.sin(rel)), hz = cross(hx, hy), HK = this.K.headK * sz, hp = madd(H0, hy, -1.6 * sz, up, -2.0 * ck * sz, fw, 1.2 * ck * sz, Z, 1.6 * ck * sz);
    this.put(this.head, hx, hy, hz, hp, HK); const blow = R ? cl(R.v * (R.B.fa === fa ? 1 : -1) / 620, 0, 1) : 0; if (q.hair) this.put(this.hair, hx, madd(mul(hy, 1 + q.hair[1]), hx, q.hair[0]), hz, madd(hp, hx, -q.hair[0] * 5 * HK), HK); else if (blow > .02) { const k = blow * (.36 + .05 * Math.sin(now * 13 + ax * .1) + .03 * Math.sin(now * 23)); this.put(this.hair, mul(hx, 1 + .16 * blow), madd(hy, hx, k), hz, madd(hp, hx, -k * 7 * HK), HK); } else this.put(this.hair, hx, hy, hz, hp, HK);
    this.eyes = [1, -1].map(s => ({ p: W(madd(hp, hx, 6.0 * HK, hy, 1.05 * HK, hz, 2.7 * s * HK)), n: ((v) => v[0] * sa + v[2] * ca)(nrm(madd([0, 0, 0], hx, .9, hz, .42 * s))) }));
    // (his head gone, what is left of his neck is short, open and wet)
    if (off !== !!this.cutNeck) { this.cutNeck = off; this.neck.tint(0, 4, 0, 14, this.K.col.neck); if (off) this.neck.tint(0, 1, 0, 14, q.gore || '#5c0c18'); this.neck.geo.getAttribute('color').needsUpdate = true; if (this.wear && off) this.wear.visible = false; }
    if (off) { const n0 = madd(P, up, T - 1, F(ts), -.8), f = F(ts), z = Zz(ts); for (let r = 0; r < 5; r++) for (let k = 0; k < 15; k++) { const h = k / 14 * TAU, w = [0, 3.3, 4.0, 4.3, 4.7][r] * B.neck * sz; this.neck.set(r, k, madd(n0, up, [3.4, 3.8 + .9 * Math.sin(k * 2.7), 3.2, 1.8, 0][r] * sz, f, Math.cos(h) * w, z, Math.sin(h) * w * .92)); } this.neck.done(); }
    else { const n0 = madd(P, up, T - 1, F(ts), -.8), n1 = madd(hp, hx, -1.6, hy, -5.6 * sz), nr = [4.7, 4.1, 3.9, 4.1, 4.6].map(v => v * B.neck); for (let r = 0; r < 5; r++) { const c = mix(n0, n1, r / 4); for (let k = 0; k < 15; k++) { const h = k / 14 * TAU; this.neck.set(4 - r, k, madd(c, hx, Math.cos(h) * nr[r] * sz, hz, Math.sin(h) * nr[r] * sz * .92)); } } this.neck.done(); }
    if (this.wear) { const f = F(ts), z = Zz(ts); this.put(this.wear, f, up, z, madd(P, up, T + .6 * sz, f, -.4 * sz), sz * B.neck * .94); }
    if (this.collar) { const t = ts; for (let r = 0; r < 5; r++) for (let k = 0; k < 21; k++) { const h = .42 + (TAU - .84) * k / 20, bk = (1 - Math.cos(h)) / 2, u = T + .6 + r / 4 * (3.6 + 2.6 * bk) * sz * (this.K.collarTall || 1), w = (5.5 * (this.K.collarTall ? B.neck : 1) + r * .22 + (this.K.collarFlare || 0) * (r / 4) ** 2 * (1.6 - bk * .6) + (r === 4 ? .35 : 0)) * sz; this.collar.set(4 - r, k, madd(P, up, u, F(t), (Math.cos(h) * w * .92 - .5) * sz, Zz(t), Math.sin(h) * w)); } for (let k = 0; k < 21; k++) { const p = this.collar.get(0, k); this.collar.set(0, k, p); } this.collar.done(); }
    if (this.belt) this.put(this.belt, F(th), up, Zz(th), madd(P, up, (this.K.beltAt ?? .02) * T), sz * B.wide * lerp(B.hips, B.waist, .3));
    // ----- the blade: down across him as it falls, out to his right as it goes back -----
    const A0 = at(HAF, 0), Tp = at(TIP, 0); let d2 = sub(Tp, A0); d2 = len(d2) < 4 ? fw : nrm(d2); const thB = Math.atan2(d2[1], d2[0]), side = cl(thB / 2.3, -.7, 1) * cl((d2[0] + 1.02) / .5, 0, 1), dz = q.thrust ? 0 : .10 + (side > 0 ? .42 * side : lerp(-.62, .42, fast) * side); const G = q.other && q.other.gun, bd = nrm([d2[0], d2[1], G ? G.stock ? -.09 : -.03 : dz]);
    // (a gun is held upright: which way its top is, and the grip under it, that leans back as it goes down)
    const gup = G ? nrm(sub(Math.abs(bd[1]) > .97 ? mul(fw, -Math.sign(bd[1])) : [0, 1, 0], mul(bd, dot(Math.abs(bd[1]) > .97 ? mul(fw, -Math.sign(bd[1])) : [0, 1, 0], bd)))) : null, gripUp = G ? nrm(madd(gup, bd, G.rake)) : null;
    const f01 = x => cl(dot(sub(x, P), fw) / (.55 * T), 0, 1), low = cl((Ch[1] - 6 - A0[1]) / 40, -.6, 1);
    const HR = [A0[0], A0[1], q.two ? 3.5 : LS * (1 - .46 * f01(A0)) - (q.armed ? 5.5 * low * f01(A0) : 0) + 1.5 + 5.5 * (1 - fast) * ease((P[1] + 12 - A0[1]) / 12)], B0 = at(HAB, 0), HL = [B0[0], B0[1], q.two ? 1.2 : -LS * (1 - .40 * f01(B0)) - 1.5 - 4 * ease((P[1] + 12 - B0[1]) / 12)];
    // (filmed in the round, film.js: how far out to its side each hand is)
    if (q.lat) { HR[2] = q.lat[0]; HL[2] = -q.lat[1]; }
    // (the hand the game has near the front of it is on it; by a pistol's grip, round the one that holds it)
    if (G && !G.fore3 && !q.two) { const w = ease(1 - (Math.hypot(HL[0] - HR[0], HL[1] - HR[1]) - 11) / 9); if (w > .5) q.two = true; HL[0] = lerp(HL[0], HR[0], w); HL[1] = lerp(HL[1], HR[1], w); }
    if (G && G.fore3) { const e = madd(HR, bd, G.fore3), w = ease(1 - (Math.hypot(HL[0] - e[0], HL[1] - e[1]) - 10) / 10); if (w > .5) q.two = true; HL[0] = lerp(HL[0], e[0], w); HL[1] = lerp(HL[1], e[1], w); }
    if (G && G.stock) { HR[2] = 7.4 * sz; if (q.two) HL[2] = HR[2] - .09 * len(sub(B0, A0));
      // (its butt in the pocket at the front of his shoulder, not over the top of it: the whole gun and both hands go where that puts them)
      const b = madd(HR, bd, G.butt[0], gup, G.butt[1]), s = madd(P, up, T - 1.4 * sz, F(ts), 4.2 * sz, Zz(ts), LS * .66), w = this.cheek = ease(1 - (Math.hypot(b[0] - s[0], b[1] - s[1]) - 15) / 12); if (w > 0) for (const H of q.two ? [HR, HL] : [HR]) for (let i = 0; i < 3; i++) H[i] += (s[i] - b[i]) * w; } else if (G && q.two) { HR[2] = 2.6; HL[2] = 1.4; }
    // (on a machine gun's grips: where they are in the room, a hand to each, his right to the right of it)
    const gr = q.grips, inv = v => [v[0] * ca + v[2] * sa, v[1], v[2] * ca - v[0] * sa]; if (gr) [HR, HL].forEach((H, i) => { const g = gr.at[i]; if (!g) return; const v = inv([g[0] - ax, 0, g[2]]); H[0] = v[0]; H[1] = gy - g[1] + TILT * g[2]; H[2] = v[2]; });
    // (a hand beside his body or behind it goes round him, not through him)
    if (!q.two && !(gr && gr.at[1]) && !(G && G.stock)) for (const [H, s] of gr ? [[HL, -1]] : [[HR, 1], [HL, -1]]) { const f = dot(sub(H, P), fw), u = dot(sub(H, P), up), by = ease((13 - f) / 9) * ease((u + 26) / 14) * ease((T + 8 - u) / 10); H[2] = s * Math.max(s * H[2], lerp(-9, (13.6 * B.wide * Math.max(B.waist, B.hips * .92) + 4) * sz, by)); }
    // (in the saddle: his hands out on the grips where the game has them there, the free one on the tank when he has turned round)
    const bar = [0, 0]; if (R && R.u >= .5) [HR, HL].forEach((H, i) => { const s = i ? -1 : 1, w = turned ? i ? ease(1 - (by(HAB, 4, 82) - 5) / 13) : 0 : ease(1 - (by(i ? HAB : HAF, 32, 86) - 5) / 13), p = turned ? where(6, 86, 2, s) : where(32.4, seat.gy, seat.grip, s); if (!turned) bar[i] = w; if (w > 0) for (let k = 0; k < 3; k++) H[k] = lerp(H[k], p[k], w); });
    const j3 = this.j3 = { P, C: madd(P, up, T), S: [], E: [], H: [], hip: [], K: [], A: [], up: [F(ts), Zz(ts)], low: [F(th), Zz(th)], sz: sz * Math.max(1, B.wide), head: off ? null : { p: hp, x: hx, y: hy, z: hz, k: HK } };
    // ----- the arms -----
    const SHu = B.fem ? T - 4.3 * sz : T - (3.4 + 4.9 * .62 * (B.arms * B.shoulder - 1)) * sz, sh = [1, -1].map(s => madd(P, up, SHu, F(ts), -.4 * sz, Zz(ts), s * (LS - .6))), HH = [HR, HL], EL = [at(ELF, LS * 1.5 + 4), at(ELB, -LS * 1.5 - 4)], easyH = [q.openR, q.openL];
    [0, 1].forEach(i => { const s = i ? -1 : 1, d = nrm(sub(HH[i], sh[i])), raise = cl(dot(d, up), 0, 1), S0 = madd(sh[i], up, raise * 2.2 * sz, d, .4), pole = i ? EL[1] : EL[0], pull = !i && wo && wo.pull ? cl(len(sub(HH[i], S0)) / (b.ua + b.fa) * 1.005, 1, 1.5) : 1; const [E, H] = reach(S0, HH[i], b.ua * pull, b.fa * pull, pole), fd = nrm(sub(H, E)), wr = madd(H, fd, -2.6 * sz);
      j3.S[i] = S0; j3.E[i] = E; j3.H[i] = wr; const bareA = wo && wo.off; if (!i) this.stumpAt = { S: S0, d }; tube(this.arm[i].g, madd(S0, d, -1.2), E, wr, Zz(ts), bareA ? (t, tj) => { const up = t < tj, x = up ? t / tj : (t - tj) / (1 - tj), [f, b] = tab(MUS[up ? 0 : 1], x), r = (up ? lerp(5.0, 3.55, x) : lerp(3.55, 2.65, x)) * sz, dm = .075, dome = Math.sqrt(1 - (1 - cl(t / dm, 0, 1)) ** 2); return [r * (f + b) / 2 * .93 * dome, r * (f + b) / 2 * dome, r * (b - f) / 2]; } : (t, tj) => { const dm = .075 * B.arms * B.shoulder, dome = Math.sqrt(1 - (1 - cl(t / dm, 0, 1)) ** 2), k = (t < tj ? lerp(4.9 * B.shoulder, 3.55, ease(t / tj)) : lerp(3.55, 2.75, ease((t - tj) / (1 - tj)))) * B.arms, el = 1 + .07 * Math.exp(-(((t - tj) / .06) ** 2)); return [k * el * sz * dome, k * el * sz * dome * 1.02]; }, .13);
      const roll = this.K.bare, rk = roll ? 1.13 : bareA ? .80 : 1, c0 = roll ? madd(E, fd, 1.2 * sz) : madd(wr, fd, (bareA ? -3.4 : -5.2) * sz), ci = this.arm[i].c, w0 = nrm(sub([0, 1, 0], mul(fd, fd[1]))), w1 = cross(fd, w0); for (let r = 0; r < 5; r++) for (let k = 0; k < 15; k++) { const h = k / 14 * TAU, w = [3.5, 3.6, 3.7, 3.8, 3.75][r] * sz * B.arms * .98 * rk, p = madd(c0, fd, [0, .8, 2.6, 4.6, 5.5][r] * sz, w0, Math.cos(h) * w, w1, Math.sin(h) * w); ci.set(r, k, p); } ci.done();
      // the hand: a fist round the grip, or at his side with the fingers a little curled
      const grip = (i ? q.two : q.armed) && bar[i] < .5, hold = bar[i] >= .5, z = hold ? nrm([.7, .03, -.72 * s]) : grip ? bd : nrm(madd([0, 0, 0], F(ts), .9, up, .25, Zz(ts), -.3 * s)), y = nrm(cross(z, sub(fd, mul(z, dot(fd, z) * .999)))), x = cross(y, z), k = 1.12 * sz * B.hands, gi = gr && gr.at[i], op = (easyH[i] || (gr && !gi)) && !hold && !gi && !(i && G && q.two);
      this.fist[i].visible = !op; this.open[i].visible = !!op; if (op) this.put(this.open[i], fd, nrm(cross(z, fd)), nrm(cross(fd, cross(z, fd))), madd(H, fd, -1.6 * sz), k); else if (gi) this.gunHand(i, { fore3: 1, fore: 'post' }, H, inv(gr.d), inv(gr.up), inv(gr.up), k, sz); else if (G && grip) this.gunHand(i, G, H, bd, gup, gripUp, k, sz); else this.put(this.fist[i], x, y, z, madd(H, x, -2.1 * k, y, 1.0 * k), k);
      if (!i) this.hand = H; else this.offAt = { p: H, d: fd }; });
    if (q.armed && !q.stow && bar[0] > .5) { bd[0] = lerp(bd[0], .5, bar[0]); bd[2] = lerp(bd[2], .75, bar[0]); const n = nrm(bd); bd[0] = n[0]; bd[1] = n[1]; bd[2] = n[2]; }
    this.blade.visible = !!q.blade; if (this.gem) this.gem.visible = !!q.blade && !q.stow; if (q.blade) { const y = nrm(cross(bd, [0, 0, 1])), z = cross(bd, y); if (!this.K.arc) this.put(this.blade, bd, y, z, this.hand); const g = madd(this.hand, bd, -12.6); if (this.gem) this.put(this.gem, [1, 0, 0], [0, 1, 0], [0, 0, 1], g); }
    this.bd = bd; this.hold = W(this.hand); { const t = W(add(this.hand, bd)); this.along = sub(t, this.hold); const y = nrm(cross(bd, [0, 0, 1])), t2 = W(add(this.hand, y)); this.belly = sub(t2, this.hold); } this.mid = W(mix(P, Ch, .6));
    for (const m of this.lent.values()) m.visible = false;
    if (G) { const rc = q.rc || 0, c = Math.cos(rc * G.kick), s = Math.sin(rc * G.kick), d = madd([0, 0, 0], bd, c, gup, s), dn = madd([0, 0, 0], bd, s, gup, -c), m = this.borrow(q.other), o = madd(this.hand, bd, -rc * G.slip); this.put(m, d, dn, cross(d, dn), o); m.matrixWorldNeedsUpdate = true; gunMove(q.other, m, rc, q.charge || 0, now); this.steelO = m.material; this.belly = sub(W(add(this.hand, dn)), this.hold); const muz = W(madd(o, d, G.len, dn, -G.bore)); this.muzzle = { p: muz, d: sub(W(madd(o, d, G.len + 1, dn, -G.bore)), muz), at: (x, y) => W(madd(o, d, x, dn, -y)) }; } else this.muzzle = null;
    if (q.other && !G) { // (the flat of it kept toward the viewer, as far as his own turn allows, so an axe is an axe from wherever he is seen)
      const w = .85 * ease(Math.abs(ca) / .45), g = Math.sign(ca) || 1, n = [g * sa * w, 0, 1 - w + g * ca * w], y = nrm(cross(bd, n)), m = this.borrow(q.other); this.put(m, bd, y, cross(bd, y), this.hand); this.steelO = m.material; this.belly = sub(W(add(this.hand, y)), this.hold); }
    if (this.K.arc && q.blade) {
      // stowed: rolled up in its hilt, hung from his belt at the right hip, the coil at the belt and the ring down
      if (q.stow) { const d = nrm(madd([0, 0, 0], up, .96, F(th), .20, Zz(th), .16)), y = nrm(cross(d, Zz(th))), z = cross(d, y), O = madd(P, up, .17 * T - 7, F(th), 2.5 * sz, Zz(th), 14.6 * sz * B.wide * B.hips); this.put(this.blade.hilt, d, y, z, O); const o0 = W(O), dir = v => sub(W(add(O, v)), o0); this.blade.pose(o0, dir(d), dir(y), { mode: 'rolled' }, now); }
      else { const y = nrm(cross(bd, [0, 0, 1])), h = this.hold; this.put(this.blade.hilt, bd, y, cross(bd, y), this.hand); this.blade.pose(h, this.along, this.belly, q.arc, now, q.arc && q.arc.pts && q.chain(q.arc, h, this.along), q.arc && q.arc.wrap && q.chain.wrap(q.arc.wrap)); } }
    if (this.off) { this.off.visible = false; const e = this.offAt; if (e) { const d = e.d; let y = sub([.4, -1, 0], mul(d, dot([.4, -1, 0], d))); y = nrm(y); this.put(this.off, d, y, cross(d, y), e.p); } }
    // (the scabbard at his left hip, its mouth forward)
    if (this.scab) { this.scab.visible = !!q.scab; if (q.scab) { const sd = this.K.scabDir || [-.76, -.62, -.10], d = nrm(madd([0, 0, 0], F(th), sd[0], up, sd[1], Zz(th), sd[2])), z = nrm(cross(d, up)); this.put(this.scab, d, cross(z, d), z, madd(P, up, .13 * T, F(th), 6 * sz, Zz(th), -(12.2 * B.wide * B.hips + 2.6) * sz)); } }
    if (q.sheath) { const sd = this.K.scabDir || (q.sheath.reach[1] < 40 ? [-.40, -.90, -.10] : [-.78, -.60, -.10]), d = nrm(madd([0, 0, 0], F(th), sd[0], up, sd[1], Zz(th), sd[2])), z = nrm(cross(d, up)); this.put(this.borrow(q.sheath), d, cross(z, d), z, madd(P, up, .13 * T, F(th), 6 * sz, Zz(th), -(12.2 * B.wide * B.hips + 2.6) * sz)); }
    if (wo) this.worn(wo, { P, up, T, th, ts, F, Zz, sz, sec, sh, now, HH, fa, wind: o.wind || 0 });
    // ----- the legs: his feet where the game has them, the toes turned out, the back foot more -----
    const legs = [], ft = [at(FTF, 0), at(FTB, 0)], kn = [at(KNF, 0), at(KNB, 0)], stand = 1 - sm('walk', q.walking ? 1 : 0, .12);
    [0, 1].forEach(i => { const s = i ? -1 : 1, hip = madd(P, up, -1.2, Zz(th), s * LH), spread = Math.abs(stride), rear = cl((ft[1 - i][0] - ft[i][0]) / 40, 0, 1), sit = R ? onIt * ease(1 - (by(i ? FTB : FTF, -22, 28) - 8) / 18) : 0, pg = R && where(-22 + (i ? -2.5 : .5), 29.5, seat.foot, s), kp = R && where(16, 64, seat.knee + 4, s), lat = s * (LH * (1.02 + .28 * stand) + (q.lat ? q.lat[2 + i] : 0)), A = R ? mix([ft[i][0], ft[i][1], lat], pg, sit) : [ft[i][0], ft[i][1], lat], pv = o.pivot && o.pivot[i]; void spread; if (pv) { const c = Math.cos(pv.d), n = Math.sin(pv.d), x = A[0]; A[0] = x * c - A[2] * n; A[2] = x * n + A[2] * c; A[1] += pv.lift; } const sf = wk && wk.feet[i]; if (sf) { const x = sf.x - ax, l = [x * ca + sf.z * sa, sf.y, -x * sa + sf.z * ca]; for (let e = 0; e < 3; e++) A[e] = lerp(A[e], l[e], wk.w); }
      const L = len(sub(A, hip)), k = Math.max(1, L / ((b.th + b.sh) * .996)), [K] = reach(hip, A, b.th * k, b.sh * k, sf ? mix([kn[i][0], kn[i][1], s * (LH + 3.5)], [(hip[0] + A[0]) / 2 + 22, (hip[1] + A[1]) / 2, s * (LH + 1.2)], wk.w) : R ? mix([kn[i][0], kn[i][1], s * (LH + 3.5)], kp, onIt) : [kn[i][0] + 8 * Math.sign(kn[i][0] - (hip[0] + A[0]) / 2 + 2), kn[i][1], s * (LH + 3.5) + (pv ? Math.sin(pv.d) * 10 : 0)]);
      j3.hip[i] = hip; j3.K[i] = K; j3.A[i] = A; const hgt = A[1] - 3, mine = (v, to) => sf ? lerp(v, to, wk.w) : v, pit = mine(lerp(cl(hgt * .055, 0, .95) * (ft[i][0] < P[0] ? 1 : -.45), .10, sit), sf && sf.pit), out = mine(lerp(s * (.12 + .16 * stand + .55 * rear * stand), s * .14 + hb, sit) + (pv ? pv.d : 0), sf && Math.atan2(Math.sin(sf.a - a), Math.cos(sf.a - a)) + s * .11), sd = nrm(sub(K, A)), fx = nrm([Math.cos(out) * Math.cos(pit), -Math.sin(pit), Math.sin(out) * Math.cos(pit)]), fz = nrm(cross(fx, [sd[0] * .15, 1, 0])), fy = cross(fz, fx);
      this.put(this.shoe[i], fx, fy, fz, A, 1.02 * sz * B.feet); const an = madd(A, fy, 1.6, fx, -1.2);
      tube(this.leg[i], madd(hip, up, 3), K, an, Zz(th), (t, tj) => { const fm = B.fem, w = fm ? B.legs * (t < tj ? lerp(7.9, 4.15, (t / tj) ** .92) : lerp(4.15, 2.7, ease((t - tj) / (1 - tj)))) : B.legs * lerp(Math.min(1, B.wide * B.hips / B.legs * .94), 1, ease(t / .34)) * (t < tj ? lerp(7.0, 4.5, ease(t / tj) ** .9) : lerp(4.5, 3.35, ease((t - tj) / (1 - tj)))), calf = t > tj ? (fm ? 1.25 : .9) * Math.sin(cl((t - tj) / (1 - tj) * 1.5, 0, 1) * PI) : 0, brk = ease((t - .93) / .07) * .55 + (this.K.boots && t > .76 ? .7 : 0); return [(w + brk) * sz * .96, (w + brk + calf * .5) * sz, -calf * .4 * sz]; }, .10);
      { const g = sz * (B.fem ? B.legs * 1.1 : this.K.slim ? Math.min(B.legs, B.wide * B.hips * .9) : B.legs); legs.push([W(madd(hip, up, 2)), W(K), 8.4 * g, 6.0 * g], [W(K), W(an), 6.0 * g, 5.0 * g]); } });
    // ----- what hangs from his waist -----
    if (this.coat && !(wo && wo.off)) {
    legs.push([W(madd(P, up, 3, F(th), -1)), W(madd(P, up, -7, F(th), -1)), 10.4 * sz * B.wide * B.hips, 10.6 * sz * B.wide * B.hips]);
    for (const s of [1, -1]) legs.push([W(madd(P, up, .10 * T, Zz(th), s * 4.2)), W(madd(P, up, -6, Zz(th), s * 4.4)), 8.6 * sz * B.wide * B.hips, 9.4 * sz * B.wide * B.hips]);
    if (R) for (const [p, r, s, t] of R.bike.under) legs.push([W(R.bike.at(p)), W(R.bike.at(r)), s, t, 1]);
    const hs = Zz(th), sd = nrm([hs[0] * ca - hs[2] * sa, 0, hs[0] * sa + hs[2] * ca]); const pins = this.coat.phi.map(ph => { const u = this.K.skirt.at * T, p = W(sec(u, ph, this.K.skirt.out)), c = W(madd(P, up, u)), n = sub(p, c); const o = nrm([n[0], 0, n[2]]), z = dot(o, sd), g = R && Math.abs(z) > .3 ? nrm(madd(mul(o, .25), sd, z)) : null; return { p, n: o, s: g }; });
    const hd = R ? -R.v * onIt * (q.face != null ? 1.9 : 1) : 0; this.coat.step(now, pins, legs, R ? hd * Math.cos(a + hb) : (o.wind || 0) + (q.gust || 0), R ? 1 : 0, hd * Math.sin(a + hb)); }
    this.body.rotation.y = -a; this.body.position.set(ax, 0, 0);
  }
}
export { Ink };
