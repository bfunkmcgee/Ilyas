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
const PEL = 0, CHE = 1, HEAD = 2, ELF = 3, HAF = 4, ELB = 5, HAB = 6, KNF = 7, FTF = 8, KNB = 9, FTB = 10, TIP = 11, PI = Math.PI;
// how far along a blade each of its points is, for the blood on it
const steel = (g, [a, b]) => { const p = g.getAttribute('position'), u = g.getAttribute('uv'), d = g.getAttribute('idem'); for (let i = 0; i < p.count; i++) if (d.getX(i) === ids.blade) u.setXY(i, cl((p.getX(i) - a) / (b - a), .004, 1), p.getY(i) / 5); return g; };
export const TILT = .16;    // the floor is seen from a little above: what is nearer the viewer sits lower
export class Figure {
  // K: who he is (ilyas.js, orrin.js): his build, his colours and his own parts, put on the one body everyone shares
  constructor(ink, K = ILYAS) {
    this.ink = ink; this.K = K; const S = this.scene = new THREE.Scene(), root = this.root = new THREE.Group(), B = this.body = new THREE.Group(); root.matrixAutoUpdate = false; root.matrix.set(1, 0, 0, 0, 0, 1, -TILT, 0, 0, 0, 1, 0, 0, 0, 0, 1); S.add(root); root.add(B);
    const C0 = K.col, hid = s => K.bare ? ids.neck : ids['hand' + s];
    const plain = mat(), sk = K.skirt && mat({ map: K.skirt.tex(), back: ids.lining, backCol: K.skirt.lining }), bt = mat({ map: K.bodyTex() }), sl = mat({ map: K.sleeveTex(), bare: K.bare ? .66 : 0, bareCol: K.bare ? lin(C0.glove) : null }); this.mats = [plain, bt, sl]; if (sk) this.mats.push(sk);
    const mesh = (g, m = plain, p = B) => { const q = new THREE.Mesh(g, m); q.frustumCulled = false; p.add(q); return q; }, stiff = (g, m) => { const q = mesh(g, m); q.matrixAutoUpdate = false; return q; };
    const G = (r, c, o) => new Grid(r, c, Object.assign({ wrap: true }, o)), C = K.col;
    this.torso = G(19, 33, { id: ids.torso }); mesh(this.torso.geo, bt);
    this.neck = G(5, 15, { id: ids.neck, color: C.neck }); mesh(this.neck.geo);
    if (K.collar) { const c = this.collar = new Grid(5, 21, { id: ids.collar, color: C.cloth }); c.tint(0, 0, 0, 20, C.trim); c.tint(0, 4, 0, 0, C.trim); c.tint(0, 4, 20, 20, C.trim); mesh(c.geo); }
    this.arm = ['R', 'L'].map(s => { const g = G(15, 15, { id: ids['arm' + s] }), c = G(5, 15, { id: ids['cuff' + s], color: C.cuff }); c.tint(0, 0, 0, 14, C.trim); if (K.cuffEdge) c.tint(4, 4, 0, 14, C.trim); mesh(g.geo, sl); mesh(c.geo); return { g, c }; });
    this.leg = ['R', 'L'].map(s => { const g = G(15, 15, { id: ids['leg' + s], color: C.trouser }); mesh(g.geo); return g; });
    if (K.skirt) { this.coat = new Coat(K.skirt); mesh(this.coat.g.geo, sk, root); }
    this.head = stiff(K.head()); this.hair = stiff(K.hair());
    this.fist = ['R', 'L'].map(s => stiff(M.fist(hid(s), C.glove))); this.open = ['R', 'L'].map(s => stiff(M.openHand(hid(s), C.glove))); this.shoe = ['R', 'L'].map(s => stiff(M.shoe(ids['shoe' + s], C.toe)));
    this.blade = K.arc ? new ArcBlade(g => mesh(g, plain, root), stiff, M.COL) : stiff(steel(K.blade(), K.reach)); this.steel = plain; if (K.off) { this.off = stiff(K.off()); this.off.visible = false; } if (K.gem) this.gem = stiff(K.gem()); if (K.scab) this.scab = stiff(K.scab()); if (K.neckwear) this.wear = stiff(K.neckwear());
    this.m = { t: null };
  }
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
    const B = this.K.build, T = len(sub(at(CHE, 0), at(PEL, 0))), LS = 12.2 * sz * B.wide * B.span, LH = 5.4 * sz * B.stance, hv = back && st.tip ? Math.hypot(J[TIP].x - st.tip[0], J[TIP].y - st.tip[1]) / Math.max(dt, .008) : 0; if (dt > 0 || !st.tip) st.tip = [J[TIP].x, J[TIP].y];
    const fast = sm('fast', q.armed ? ease((hv - 250) / 900) : 0, .09), open = sm('open', q.easy ? .62 : .44, .25) * (1 - .6 * fast) * (q.lying ? 0 : 1); a += open * Math.cos(a); ah += open * .62 * Math.cos(ah);
    this.a = a; const ca = Math.cos(a), sa = Math.sin(a), W = p => [p[0] * ca - p[2] * sa + ax, p[1], p[0] * sa + p[2] * ca];   // his frame to the room's
    this.W = W;
    // ----- the trunk: up from the hips, its shoulders and hips turned about it -----
    const P = at(PEL, 0), Ch = at(CHE, 0), up = nrm(sub(Ch, P)), fw = nrm([up[1], -up[0], 0]), Z = [0, 0, 1];
    const stride = (at(FTF, 0)[0] - at(FTB, 0)[0]), th = sm('th', cl(stride / 80, -1, 1) * .34, .05), hr = at(HAF, 0), hl = at(HAB, 0), ts = sm('ts', cl((dot(sub(hr, Ch), fw) - dot(sub(hl, Ch), fw)) / 46, -1.2, 1) * (q.two ? .2 : .52), .05);
    const tw = u => lerp(th, ts, ease(u / T)), F = t => madd([0, 0, 0], fw, Math.cos(t), Z, -Math.sin(t)), Zz = t => madd([0, 0, 0], Z, Math.cos(t), fw, Math.sin(t));
    const D = 1.05, form = (u, front) => { const t = u / T; let f = t <= .05 ? B.hips : t < .4 ? lerp(B.hips, B.waist, (t - .05) / .35) : t < .8 ? lerp(B.waist, B.chest, (t - .4) / .4) : lerp(B.chest, B.neck / B.wide, cl((t - .93) / .12, 0, 1)); f *= B.wide; if (front > 0) f *= 1 + (B.belly - 1) * Math.max(0, 1 - Math.abs(t - .3) / .34) * front; else f *= 1 + (B.back - 1) * Math.max(0, 1 - Math.abs(t - .78) / .3) * -front; return f; }, body = [[-.17 * T, -8.4, 6.0, 10.6], [-.1 * T, -9.0 * D, 6.6 * D, 11.8], [0, -9.0 * D, 7.0 * D, 11.6 * D], [.2 * T, -7.2 * D, 7.0 * D, 10.1 * D], [.36 * T, -6.4 * D, 7.2 * D, 9.3 * D], [.55 * T, -7.4 * D, 8.4 * D, 10.7 * D], [.72 * T, -8.6 * D, 9.2 * D, 12.4 * D], [.86 * T, -8.4 * D, 8.4 * D, 13.6 * D], [.95 * T, -7.0, 6.8, 13.0], [T, -5.6, 5.3, 9.2], [T + 1.8, -4.4, 3.6, 5.6], [T + 3.4, -3.9, 3.0, 4.4]];
    const bend = u => { const t = cl(u / T, 0, 1); return Math.sin(t * PI) * -.9; };   // (the small of his back)
    const sec = (u, ph, k = 1) => { const [s0, s1, w] = tab(body, u), t = tw(u), c = Math.cos(ph), s = Math.sin(ph), fm = form(u, c), fw0 = form(u, 0), pw = v => Math.sign(v) * Math.abs(v) ** .86; return madd(P, up, u, F(t), ((s0 + s1) / 2 * fw0 + (s1 - s0) / 2 * pw(c) * k * fm + bend(u) + (B.bust ? B.bust * 11 * Math.exp(-(((u / T - .68) / .13) ** 2)) * (Math.exp(-(((Math.abs(Math.atan2(s, c)) - .50) / .36) ** 2))) : 0)) * sz, Zz(t), w * pw(s) * k * sz * fw0); };
    for (let r = 0; r < 19; r++) { const u = lerp(this.K.hem * T, T + 3.2, r / 18); for (let c = 0; c < 33; c++) this.torso.set(18 - r, c, sec(u, c / 32 * TAU)); } this.torso.done();
    // ----- the head, on the neck: his neck carries it a little forward of his chest, and it looks where the game has it look -----
    const H0 = at(HEAD, 0), lean = Math.atan2(up[0], up[1]), nod = cl(lean * .35 + (q.nod || 0), -.6, .8), rel = cl(Math.atan2(Math.sin(ah - a), Math.cos(ah - a)), -1.35, 1.35), hx0 = [Math.cos(nod), -Math.sin(nod), 0], hy = [Math.sin(nod), Math.cos(nod), 0], hx = madd([0, 0, 0], hx0, Math.cos(rel), Z, Math.sin(rel)), hz = cross(hx, hy), HK = this.K.headK * sz, hp = madd(H0, hy, -1.6 * sz);
    this.put(this.head, hx, hy, hz, hp, HK); const wind = o.wind || 0; void wind; this.put(this.hair, hx, hy, hz, hp, HK);
    this.eyes = [1, -1].map(s => ({ p: W(madd(hp, hx, 6.0 * HK, hy, 1.05 * HK, hz, 2.7 * s * HK)), n: ((v) => v[0] * sa + v[2] * ca)(nrm(madd([0, 0, 0], hx, .9, hz, .42 * s))) }));
    { const n0 = madd(P, up, T - 1, F(ts), -.8), n1 = madd(hp, hx, -1.6, hy, -5.6 * sz), nr = [4.7, 4.1, 3.9, 4.1, 4.6].map(v => v * B.neck); for (let r = 0; r < 5; r++) { const c = mix(n0, n1, r / 4); for (let k = 0; k < 15; k++) { const h = k / 14 * TAU; this.neck.set(4 - r, k, madd(c, hx, Math.cos(h) * nr[r] * sz, hz, Math.sin(h) * nr[r] * sz * .92)); } } this.neck.done(); }
    if (this.wear) { const f = F(ts), z = Zz(ts); this.put(this.wear, f, up, z, madd(P, up, T + .6 * sz, f, -.4 * sz), sz * B.neck * .94); }
    if (this.collar) { const t = ts; for (let r = 0; r < 5; r++) for (let k = 0; k < 21; k++) { const h = .42 + (TAU - .84) * k / 20, bk = (1 - Math.cos(h)) / 2, u = T + .6 + r / 4 * (3.6 + 2.6 * bk) * sz, w = (5.5 + r * .22 + (r === 4 ? .35 : 0)) * sz; this.collar.set(4 - r, k, madd(P, up, u, F(t), (Math.cos(h) * w * .92 - .5) * sz, Zz(t), Math.sin(h) * w)); } for (let k = 0; k < 21; k++) { const p = this.collar.get(0, k); this.collar.set(0, k, p); } this.collar.done(); }
    // ----- the blade: down across him as it falls, out to his right as it goes back -----
    const A0 = at(HAF, 0), Tp = at(TIP, 0); let d2 = sub(Tp, A0); d2 = len(d2) < 4 ? fw : nrm(d2); const thB = Math.atan2(d2[1], d2[0]), side = cl(thB / 2.3, -.7, 1) * cl((d2[0] + 1.02) / .5, 0, 1), dz = q.thrust ? 0 : .10 + (side > 0 ? .42 * side : lerp(-.62, .42, fast) * side); const bd = nrm([d2[0], d2[1], dz]);
    const f01 = x => cl(dot(sub(x, P), fw) / (.55 * T), 0, 1), low = cl((Ch[1] - 6 - A0[1]) / 40, -.6, 1);
    const HR = [A0[0], A0[1], q.two ? 3.5 : LS * (1 - .46 * f01(A0)) - (q.armed ? 5.5 * low * f01(A0) : 0) + 1.5 + 5.5 * (1 - fast) * ease((P[1] + 12 - A0[1]) / 12)], B0 = at(HAB, 0), HL = [B0[0], B0[1], q.two ? 1.2 : -LS * (1 - .40 * f01(B0)) - 1.5 - 4 * ease((P[1] + 12 - B0[1]) / 12)];
    // (a hand beside his body or behind it goes round him, not through him)
    if (!q.two) for (const [H, s] of [[HR, 1], [HL, -1]]) { const f = dot(sub(H, P), fw), u = dot(sub(H, P), up), by = ease((13 - f) / 9) * ease((u + 26) / 14) * ease((T + 8 - u) / 10); H[2] = s * Math.max(s * H[2], lerp(-9, (13.6 * B.wide * Math.max(B.waist, B.hips * .92) + 4) * sz, by)); }
    // ----- the arms -----
    const SHu = T - (3.4 + 4.9 * .62 * (B.arms * B.shoulder - 1)) * sz, sh = [1, -1].map(s => madd(P, up, SHu, F(ts), -.4 * sz, Zz(ts), s * (LS - .6))), HH = [HR, HL], EL = [at(ELF, LS * 1.5 + 4), at(ELB, -LS * 1.5 - 4)], easyH = [q.openR, q.openL];
    [0, 1].forEach(i => { const s = i ? -1 : 1, d = nrm(sub(HH[i], sh[i])), raise = cl(dot(d, up), 0, 1), S0 = madd(sh[i], up, raise * 2.2 * sz, d, .4), pole = i ? EL[1] : EL[0]; const [E, H] = reach(S0, HH[i], b.ua, b.fa, pole), fd = nrm(sub(H, E)), wr = madd(H, fd, -2.6 * sz);
      tube(this.arm[i].g, madd(S0, d, -1.2), E, wr, Zz(ts), (t, tj) => { const dm = .075 * B.arms * B.shoulder, dome = Math.sqrt(1 - (1 - cl(t / dm, 0, 1)) ** 2), k = (t < tj ? lerp(4.9 * B.shoulder, 3.55, ease(t / tj)) : lerp(3.55, 2.75, ease((t - tj) / (1 - tj)))) * B.arms, el = 1 + .07 * Math.exp(-(((t - tj) / .06) ** 2)); return [k * el * sz * dome, k * el * sz * dome * 1.02]; }, .13);
      const roll = this.K.bare, rk = roll ? 1.13 : 1, c0 = roll ? madd(E, fd, 1.2 * sz) : madd(wr, fd, -5.2 * sz), ci = this.arm[i].c, w0 = nrm(sub([0, 1, 0], mul(fd, fd[1]))), w1 = cross(fd, w0); for (let r = 0; r < 5; r++) for (let k = 0; k < 15; k++) { const h = k / 14 * TAU, w = [3.5, 3.6, 3.7, 3.8, 3.75][r] * sz * B.arms * .98 * rk, p = madd(c0, fd, [0, .8, 2.6, 4.6, 5.5][r] * sz, w0, Math.cos(h) * w, w1, Math.sin(h) * w); ci.set(r, k, p); } ci.done();
      // the hand: a fist round the grip, or at his side with the fingers a little curled
      const grip = i ? q.two : q.armed, z = grip ? bd : nrm(madd([0, 0, 0], F(ts), .9, up, .25, Zz(ts), -.3 * s)), y = nrm(cross(z, sub(fd, mul(z, dot(fd, z) * .999)))), x = cross(y, z), k = 1.12 * sz * B.hands, op = easyH[i];
      this.fist[i].visible = !op; this.open[i].visible = !!op; if (op) this.put(this.open[i], fd, nrm(cross(z, fd)), nrm(cross(fd, cross(z, fd))), madd(H, fd, -1.6 * sz), k); else this.put(this.fist[i], x, y, z, madd(H, x, -2.1 * k, y, 1.0 * k), k);
      if (!i) this.hand = H; else this.offAt = { p: H, d: fd }; });
    this.blade.visible = !!q.blade; if (this.gem) this.gem.visible = !!q.blade && !q.stow; if (q.blade) { const y = nrm(cross(bd, [0, 0, 1])), z = cross(bd, y); if (!this.K.arc) this.put(this.blade, bd, y, z, this.hand); const g = madd(this.hand, bd, -12.6); if (this.gem) this.put(this.gem, [1, 0, 0], [0, 1, 0], [0, 0, 1], g); }
    this.bd = bd; this.hold = W(this.hand); { const t = W(add(this.hand, bd)); this.along = sub(t, this.hold); const y = nrm(cross(bd, [0, 0, 1])), t2 = W(add(this.hand, y)); this.belly = sub(t2, this.hold); } this.mid = W(mix(P, Ch, .6));
    if (this.K.arc && q.blade) {
      // stowed: rolled up in its hilt, hung from his belt at the right hip, the coil at the belt and the ring down
      if (q.stow) { const d = nrm(madd([0, 0, 0], up, .96, F(th), .20, Zz(th), .16)), y = nrm(cross(d, Zz(th))), z = cross(d, y), O = madd(P, up, .17 * T - 7, F(th), 2.5 * sz, Zz(th), 14.6 * sz * B.wide * B.hips); this.put(this.blade.hilt, d, y, z, O); const o0 = W(O), dir = v => sub(W(add(O, v)), o0); this.blade.pose(o0, dir(d), dir(y), { mode: 'rolled' }, now); }
      else { const y = nrm(cross(bd, [0, 0, 1])), h = this.hold; this.put(this.blade.hilt, bd, y, cross(bd, y), this.hand); this.blade.pose(h, this.along, this.belly, q.arc, now, q.arc && q.arc.pts && q.chain(q.arc, h, this.along), q.arc && q.arc.wrap && q.chain.wrap(q.arc.wrap)); } }
    if (this.off) { this.off.visible = false; const e = this.offAt; if (e) { const d = e.d; let y = sub([.4, -1, 0], mul(d, dot([.4, -1, 0], d))); y = nrm(y); this.put(this.off, d, y, cross(d, y), e.p); } }
    // (the scabbard at his left hip, its mouth forward)
    if (this.scab) { this.scab.visible = !!q.scab; if (q.scab) { const sd = this.K.scabDir || [-.76, -.62, -.10], d = nrm(madd([0, 0, 0], F(th), sd[0], up, sd[1], Zz(th), sd[2])), z = nrm(cross(d, up)); this.put(this.scab, d, cross(z, d), z, madd(P, up, .13 * T, F(th), 6 * sz, Zz(th), -(12.2 * B.wide * B.hips + 2.6) * sz)); } }
    // ----- the legs: his feet where the game has them, the toes turned out, the back foot more -----
    const legs = [], ft = [at(FTF, 0), at(FTB, 0)], kn = [at(KNF, 0), at(KNB, 0)], stand = 1 - sm('walk', q.walking ? 1 : 0, .12);
    [0, 1].forEach(i => { const s = i ? -1 : 1, hip = madd(P, up, -1.2, Zz(th), s * LH), spread = Math.abs(stride), rear = cl((ft[1 - i][0] - ft[i][0]) / 40, 0, 1), lat = s * (LH * (1.02 + .28 * stand)), A = [ft[i][0], ft[i][1], lat], pv = o.pivot && o.pivot[i]; void spread; if (pv) { const c = Math.cos(pv.d), n = Math.sin(pv.d), x = A[0]; A[0] = x * c - A[2] * n; A[2] = x * n + A[2] * c; A[1] += pv.lift; }
      const L = len(sub(A, hip)), k = Math.max(1, L / ((b.th + b.sh) * .996)), [K] = reach(hip, A, b.th * k, b.sh * k, [kn[i][0] + 8 * Math.sign(kn[i][0] - (hip[0] + A[0]) / 2 + 2), kn[i][1], s * (LH + 3.5) + (pv ? Math.sin(pv.d) * 10 : 0)]);
      const hgt = A[1] - 3, pit = cl(hgt * .055, 0, .95) * (ft[i][0] < P[0] ? 1 : -.45), out = s * (.12 + .16 * stand + .55 * rear * stand) + (pv ? pv.d : 0), sd = nrm(sub(K, A)), fx = nrm([Math.cos(out) * Math.cos(pit), -Math.sin(pit), Math.sin(out) * Math.cos(pit)]), fz = nrm(cross(fx, [sd[0] * .15, 1, 0])), fy = cross(fz, fx);
      this.put(this.shoe[i], fx, fy, fz, A, 1.02 * sz * B.feet); const an = madd(A, fy, 1.6, fx, -1.2);
      tube(this.leg[i], madd(hip, up, 3), K, an, Zz(th), (t, tj) => { const w = B.legs * lerp(Math.min(1, B.wide * B.hips / B.legs * .94), 1, ease(t / .34)) * (t < tj ? lerp(7.0, 4.5, ease(t / tj) ** .9) : lerp(4.5, 3.35, ease((t - tj) / (1 - tj)))), calf = t > tj ? .9 * Math.sin(cl((t - tj) / (1 - tj) * 1.5, 0, 1) * PI) : 0, brk = ease((t - .93) / .07) * .55; return [(w + brk) * sz * .96, (w + brk + calf * .5) * sz, -calf * .4 * sz]; }, .10);
      legs.push([W(madd(hip, up, 2)), W(K), 8.4 * sz * B.legs, 6.0 * sz * B.legs], [W(K), W(an), 6.0 * sz * B.legs, 5.0 * sz * B.legs]); });
    // ----- what hangs from his waist -----
    if (this.coat) {
    legs.push([W(madd(P, up, 3, F(th), -1)), W(madd(P, up, -7, F(th), -1)), 10.4 * sz * B.wide * B.hips, 10.6 * sz * B.wide * B.hips]);
    for (const s of [1, -1]) legs.push([W(madd(P, up, .10 * T, Zz(th), s * 4.2)), W(madd(P, up, -6, Zz(th), s * 4.4)), 8.6 * sz * B.wide * B.hips, 9.4 * sz * B.wide * B.hips]);
    const pins = this.coat.phi.map(ph => { const u = this.K.skirt.at * T, p = W(sec(u, ph, this.K.skirt.out)), c = W(madd(P, up, u)), n = sub(p, c); return { p, n: nrm([n[0], 0, n[2]]) }; });
    this.coat.step(now, pins, legs, o.wind); }
    this.body.rotation.y = -a; this.body.position.set(ax, 0, 0);
  }
}
export { Ink };
