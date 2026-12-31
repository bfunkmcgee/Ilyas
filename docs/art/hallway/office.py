# office.py: the security office at the left end of the hallway, at the game's own measures (WING, sk_ballroom.js), from his four pictures of it and the two of the pistols' case
# (31 December 2026: docs/art/README.md, "The security office"). hall.py calls it. What stands before the sleeper, and what is taken, are layers of their own: desk, charge.
import math, numpy as np
from kit import Bag, put, TAU
X0, X1, FAR, TOP = -480, -20, 206, 252
DESK = (-318, 112, 128, 46); CASE = (-128, 74, 92, 52); SCR = (-440, 104, 214, 66); RACK = (-222, -182)
def bolt(b, x, h, d, r=1.2, mat='brass'): b.add([(x + math.cos(k / 8 * TAU) * r * q, h + math.sin(k / 8 * TAU) * r * q, d - z) for q, z in ((1, 0), (.86, .7), (.3, 1.)) for k in range(8)], [(i * 8 + k, i * 8 + (k + 1) % 8, i * 8 + 8 + (k + 1) % 8, i * 8 + 8 + k) for i in range(2) for k in range(8)] + [tuple(range(16, 24))], mat, True)
def loop(x0, x1, h0, h1, r=5, n=5, cut=False):
    P = []
    for cx, cy, a in ((x1 - r, h1 - r, 0), (x0 + r, h1 - r, 1), (x0 + r, h0 + r, 2), (x1 - r, h0 + r, 3)):
        for i in ((0, n) if cut else range(n + 1)): t = (a + i / n) * TAU / 4; P.append((cx + math.cos(t) * r, cy + math.sin(t) * r))
    return P
at = lambda P, d: [(x, h, d) for x, h in P]
def corner(b, x, h, sx, sh, d, s=7.):   # a brass bracket on the corner of a frame, stepped (his fourth picture)
    P = [(0, 0), (s, 0), (s, .30 * s), (.62 * s, .42 * s), (.42 * s, .62 * s), (.30 * s, s), (0, s)]; b.prism('brass', [(x + sx * u, h + sh * v) for u, v in P], d - 1.4, d); bolt(b, x + sx * s * .22, h + sh * s * .22, d - 1.4, .8, 'bronze')
def ring(cx, d, r, h, n=22, sq=1.): return [(cx + math.cos(k / n * TAU) * r, h, d + math.sin(k / n * TAU) * r * sq) for k in range(n)]
def blob(b, mat, c, r, n=14, m=9, bump=0, seed=1, top=None):   # a soft lump: half sizes r; flat underneath from -top down
    g = np.random.default_rng(seed); ph = g.random(6) * TAU; V = []
    for i in range(m + 1):
        t = i / m * math.pi
        for k in range(n): a = k / n * TAU; q = 1 + bump * (math.sin(3 * a + ph[0]) * math.sin(2 * t + ph[1]) + .6 * math.sin(5 * a + ph[2])); y = math.cos(t) * r[1]; V.append((c[0] + math.sin(t) * math.cos(a) * r[0] * q, c[1] + (max(y, -top) if top is not None else y), c[2] + math.sin(t) * math.sin(a) * r[2] * q))
    b.add(V, [(i * n + k, (i + 1) * n + k, (i + 1) * n + (k + 1) % n, i * n + (k + 1) % n) for i in range(m) for k in range(n)], mat, True)
def office(W, F, L, M, panel):
    d = FAR; D, C, G = Bag(), Bag(), Bag(); rs = np.random.default_rng(5)
    # ---- the wall: brushed plates in three rows with a brass line in every joint (his second), walnut where the desk is and behind the case (his fourth)
    W.box('gun', X0, X1, 0, 34, d + 1, d + 9); W.box('gun', X0, RACK[0] - 2, 34, TOP, d + 1, d + 9); W.box('gun', RACK[1] + 2, X1, 34, TOP, d + 1, d + 9); W.box('gun', RACK[0] - 2, RACK[1] + 2, 158, TOP, d + 1, d + 9)
    xs = [X0, -444, -372, -298, RACK[0] - 5, RACK[1] + 5, -76, X1]
    for a, c in zip(xs, xs[1:]):
        rack = a < RACK[0] < c or a == RACK[0] - 5; case = a == RACK[1] + 5
        if not rack:
            panel(W, 'oworn', a, c, 9, 62, d - 1.6, t=3., bolts=False)
            for h0, h1 in ((82, 190), (190, 224)) if not case else ((190, 224),): panel(W, 'oplate' if (a, h0) != (-76, 82) else 'oworn', a, c, h0, h1, d - 1.6, bolts=h0 > 100)
            W.box('walnut', a + .6, c - .6, 62.8, 81.2, d - 1.6, d + 1)
        else: panel(W, 'oplate', a, c, 190, 224, d - 1.6)
    for q in xs[1:-1]: W.box('brass', q - .5, q + .5, 9, 224, d - 2.1, d + .2)
    for h in (62.4, 81.6, 190, 224.2): W.box('brass', X0, X1, h - .45, h + .45, d - 2.1, d + .2)
    W.box('gun', X0, X1, 0, 7, d - 5, d); W.box('brass', X0, X1, 7, 7.9, d - 4.6, d); W.box('gun', X0 - 12, X0, 0, TOP, 96, d + 4); W.box('oworn', X0, X0 + 1.4, 9, 190, 104, d - 2); W.box('gun', X0 - 14, X0 + 2, 0, TOP, 90, 97); W.box('brass', X0 + 1.2, X0 + 2., 62, 63, 97, d)
    # pipes and cables overhead run on through from the hallway, and small lamps let into the beam under them
    for h, r, m, q in ((244, 5.2, 'gun', 10), (234.6, 2.6, 'steel', 7)): W.tube(m, [(X0, h, d - q), (X1, h, d - q)], r, 12)
    W.box('gun', X0, X1, 226, 231, d - 15, d - 1); W.box('brass', X0, X1, 225.4, 226.2, d - 15.4, d - 14.2)
    for x in (-430, -296, -206, -98): W.box('bronze', x - 5, x + 5, 228, 251, d - 17, d - 1)
    for x in (-462, -408, -333, -258, -202, -128, -48): W.turn('brass', x, d - 8, [(3.6, 0), (3.6, 1.2), (2.6, 1.6)], 14, h=224.4); W.turn('otube', x, d - 8, [(2.5, 0), (.1, .1)], 12, h=224.2); L.append(('spot', (x, 223, d - 8), (0, -1, .10), .66, (1., .93, .76), 2.1))
    # ---- the three monitors, in steel frames with brass at the corners
    sx, sh, sw, shh = SCR; w = sw / 3
    for i in range(3):
        a, c = sx + i * w + 1.2, sx + (i + 1) * w - 1.2; W.box('gun', a, c, sh, sh + shh, d - 8, d - 1); [W.box('steel', *q, d - 10, d - 7) for q in ((a, a + 3, sh, sh + shh), (c - 3, c, sh, sh + shh), (a, c, sh, sh + 3), (a, c, sh + shh - 3, sh + shh))]
        W.prism('feed%d' % i, loop(a + 3.4, c - 3.4, sh + 3.4, sh + shh - 3.4, 3), d - 9, d - 8.4)
        for ux, sg in ((a, 1), (c, -1)):
            for uh, th in ((sh, 1), (sh + shh, -1)): corner(W, ux, uh, sg, th, d - 10, 8.)
        W.box('gun', (a + c) / 2 - 7, (a + c) / 2 + 7, sh + shh, sh + shh + 5, d - 7, d - 1)
    L.append(('point', (-333, 128, d - 60), 46, (.36, .80, .84), .55))
    # ---- his coat on its hook
    W.box('coat', -478.5, -446.5, 57, 143, d - 7.4, d - 7.2); W.box('brass', -465, -460, 138, 150, d - 2.4, d - 1.4); W.tube('brass', [(-462.5, 147, d - 2), (-462.5, 147.5, d - 7), (-462.5, 150, d - 9)], .9, 8); W.tube('brass', [(-462.5, 141, d - 2), (-462.5, 140, d - 8), (-462.5, 143, d - 10)], .9, 8); blob(W, 'brass', (-462.5, 150.6, d - 9), (1.5, 1.5, 1.5), 10, 6)
    # ---- the rack: mesh above and below, and between them five places with nothing in them
    r0, r1 = RACK; W.box('gun', r0 - 3, r1 + 3, 9, 190, d - 1.2, d + 1) if 0 else None
    for q in ((r0 - 5, r0, 9, 189), (r1, r1 + 5, 9, 189), (r0 - 5, r1 + 5, 184, 189), (r0 - 5, r1 + 5, 9, 14), (r0, r1, 40, 44), (r0, r1, 142, 146)): W.box('gun', *q, d - 9, d + 4)
    for q in ((r0 - 5, r1 + 5, 189, 190.2), (r0 - .8, r0 + .2, 44, 142), (r1 - .2, r1 + .8, 44, 142), (r0, r1, 43.6, 44.4), (r0, r1, 141.6, 142.4)): W.box('brass', *q, d - 9.8, d - 8)
    W.box('ovelvet', r0, r1, 44, 142, d + 15, d + 16); [W.box('gun', q, q + 1, 9, 189, d + 1, d + 16) for q in (r0 - 1, r1)]; W.box('soot', r0, r1, 14, 40, d + 14, d + 15); W.box('soot', r0, r1, 146, 184, d + 14, d + 15); W.box('gun', r0, r1, 43, 44, d - 6, d + 16); W.box('gun', r0, r1, 142, 143, d - 6, d + 16)
    W.box('walnut', r0, r1, 47, 53, d + 5, d + 15); W.box('walnut', r0, r1, 108, 114, d + 8, d + 15); W.box('brass', r0, r1, 113.6, 114.5, d + 7.6, d + 15)
    for i in range(5):
        x = r0 + 4.6 + i * 7.7; W.box('soot', x - 2, x + 2, 50.6, 53.3, d + 4.6, d + 12); W.box('soot', x - 1.5, x + 1.5, 107, 115, d + 7.4, d + 12); [W.tube('brass', [(x + s * 2.2, 111, d + 8), (x + s * 2.2, 111, d + 4.6), (x + s * 1.2, 111, d + 3.8)], .5, 6) for s in (-1, 1)]; W.box('ledg' if 0 else 'led', x - .8, x + .8, 118.4, 119.6, d + 14, d + 15.2)
    for h0, h1 in ((14, 40), (146, 184)):
        for k in range(-12, 16):
            for s in (-1, 1):
                P = [(r0 + (r1 - r0) * i / 20, h0 + k * 4.4 + s * (r1 - r0) * i / 20 + (0 if s > 0 else r1 - r0), d - 5) for i in range(21)]; P = [p for p in P if h0 < p[1] < h1]
                if len(P) > 1: W.tube('steel', [P[0], P[-1]], .34, 4)
    [W.box('ocrate', *q, d + 3, d + 12) for q in ((r0 + 4, r0 + 19, 146, 160), (r0 + 22, r0 + 36, 146, 155), (r0 + 6, r0 + 30, 14, 25))]; L.append(('spot', ((r0 + r1) / 2, 140, d + 2), (0, -1, .28), .9, (1., .72, .44), .5))
    # ---- the case: a steel box standing off a walnut panel, wine velvet inside, one lamp in the top of it, a brass lock under the glass (his two pictures of the pistols)
    cx, ch, cw, chh = CASE; a, c, h0, h1 = cx - cw / 2, cx + cw / 2, ch, ch + chh; f = d - 20; W.box('walnut', RACK[1] + 6, -77, 82.6, 189, d - 1.8, d + 1); W.tube('brass', at(loop(RACK[1] + 11, -82, 88, 184, 6, 1, True), d - 2.2), .8, 5, close=True); [corner(W, x, h, sx2, sh2, d - 1.8, 9.) for x, sx2 in ((RACK[1] + 9, 1), (-80, -1)) for h, sh2 in ((86, 1), (186, -1))]
    W.box('ovelvet', a + 3, c - 3, h0 + 9, h1 - 3, d - 3.4, d - 2.4)
    for q in ((a, a + 5, h0, h1), (c - 5, c, h0, h1), (a, c, h1 - 5, h1), (a, c, h0, h0 + 9.5)): W.box('oplate', *q, f, d - 1.8)
    # (its bed leans back, so that what lies on it is seen flat on: a brass strip down the middle between the two of them, and one along its foot)
    p0, p1 = (h0 + 9.8, f + 3), (h1 - 4, d - 4); W.add([(x, *p) for x in (a + 4, c - 4) for p in (p0, p1)] + [(x, h - 2, q + 2) for x in (a + 4, c - 4) for h, q in (p0, p1)], [(0, 1, 3, 2), (4, 6, 7, 5)], 'ovelvet'); U = lambda x, t, o=.5: (x, p0[0] + (p1[0] - p0[0]) * t + o * .4, p0[1] + (p1[1] - p0[1]) * t - o)
    W.tube('brass', [U(cx, .0), U(cx, 1)], .42, 5); W.tube('brass', [U(a + 5, .10), U(c - 5, .10)], .32, 5); [W.box('ovelvet', x, x + .8, h0 + 9, h1 - 4, f + 2, d - 3) for x in (a + 4.2, c - 5)]
    for P, m, r, z in ((loop(a + 5, c - 5, h0 + 9.6, h1 - 5, 3), 'brass', .6, f - .4), (loop(a + .8, c - .8, h0 + .8, h1 - .8, 4), 'steel', .9, f - .2)): W.tube(m, at(P, z), r, 6, close=True)
    [bolt(W, x, h, f, 1.1, 'steel') for x in (a + 2.6, c - 2.6) for h in (h0 + 5, h1 - 2.6)]; [W.box('brass', x - 2.6, x + 2.6, h1 - 2.4, h1 + 1.6, f - 1.6, f + 3) for x in (cx - 28, cx + 28)]
    W.prism('brass', loop(cx - 5, cx + 5, h0 + .6, h0 + 9, 1.6), f - 1.6, f); W.turn('black', 0, 0, [(0, 0)], 3) if 0 else None; W.prism('black', [(cx + math.cos(k / 12 * TAU) * 1.1, h0 + 5.6 + math.sin(k / 12 * TAU) * 1.1) for k in range(12)], f - 1.9, f - 1.5); W.box('black', cx - .5, cx + .5, h0 + 2.6, h0 + 5.4, f - 1.9, f - 1.5)
    W.box('bulk', cx - 16, cx + 16, h1 - 6.4, h1 - 5.2, f + 5, f + 9); L.append(('strip', (cx, h1 - 7, f + 7), (34, 4), .22, (1., .74, .46), .085)); L.append(('spot', (cx, h1 - 5.6, f + 6), (0, -1, .42), 1.25, (1., .70, .38), .16)); L.append(('spot', (cx, 186, d - 34), (0, -1, .34), .55, (1., .80, .52), .8))
    # ---- by the way out: the light's switch, the door's own box
    x = -50; W.box('gun', x - 9, x + 9, 96, 140, d - 4, d - 1); W.tube('brass', at(loop(x - 9, x + 9, 96, 140, 2.4), d - 4), .5, 5, close=True); [W.box('ledg', x - 6.2 + i * 3.6, x - 4 + i * 3.6, 132, 134.4, d - 4.8, d - 3.8) for i in range(4)]; [W.box('steel', q - 2.4, q + 2.4, 117, 127, d - 5, d - 3.6) for q in (x - 4, x + 4)]; [W.box('black', q - .9, q + .9, 120.6, 124.8, d - 6.6, d - 4.8) for q in (x - 4, x + 4)]
    W.prism('redp', [(x + math.cos(k / 20 * TAU) * 5, 106 + math.sin(k / 20 * TAU) * 5) for k in range(20)], d - 6.4, d - 4); W.prism('steel', [(x + math.cos(k / 16 * TAU) * 2.4, 106 + math.sin(k / 16 * TAU) * 2.4) for k in range(16)], d - 7.4, d - 6)
    # ---- his chair, side on, behind where he sits: leather gone at the seams, on a brass foot
    q = 142; e = -340; C.turn('brass', e + 6, q, [(1.6, 6), (1.6, 24), (3.4, 25), (3.4, 27)], 12)
    for k in range(5): t = k / 5 * TAU + .5; C.tube('brass', [(e + 6, 7, q), (e + 6 + math.cos(t) * 9, 5.4, q + math.sin(t) * 9), (e + 6 + math.cos(t) * 17, 3.4, q + math.sin(t) * 17)], .95, 6); blob(C, 'rubber', (e + 6 + math.cos(t) * 17, 1.7, q + math.sin(t) * 17), (1.9, 1.7, 1.5), 10, 6)
    def cushion(P, d0, d1, mat='oleather'):   # a stuffed shape: its outline drawn in toward both sides
        n = len(P); m = np.mean(P, 0); V = []; Z = [(0, .74), (.05, .88), (.14, .97), (.30, 1.), (.70, 1.), (.86, .97), (.95, .88), (1, .74)]
        for z, s in Z: V += [(m[0] + (x - m[0]) * s, m[1] + (h - m[1]) * s, d0 + (d1 - d0) * z) for x, h in P]
        C.add(V, [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(len(Z) - 1) for j in range(n)] + [tuple(range(n))[::-1], tuple(range(n * (len(Z) - 1), n * len(Z)))], mat, True)
    def pad(cx, cy, rx, ry, a, d0, d1, n=18):   # one of its cushions, leaned by a
        ca, sa = math.cos(a), math.sin(a); cushion([(cx + x * ca - y * sa, cy + x * sa + y * ca) for x, y in ((math.copysign(abs(math.cos(t)) ** .55, math.cos(t)) * rx, math.copysign(abs(math.sin(t)) ** .55, math.sin(t)) * ry) for t in (k / n * TAU for k in range(n)))], d0, d1)
    pad(e + 6, 31, 17, 4.6, 0, q - 17, q + 17)
    for k, (px, py, rx, ry) in enumerate(((e - 8.6, 46, 5.4, 11.4), (e - 11.6, 67, 5.6, 10.8), (e - 14.6, 88, 6.0, 11.4))): pad(px, py, rx, ry, .14, q - 18, q + 18)
    C.box('gun', e - 18, e - 15, 34, 84, q - 5, q + 5)
    for s in (-1, 1): C.tube('brass', [(e - 13, 48, q + s * 18), (e - 2, 50, q + s * 20), (e + 12, 49, q + s * 20), (e + 14, 38, q + s * 19), (e + 10, 30, q + s * 17)], 1.1, 7); C.box('walnut', e - 6, e + 13, 49.4, 51.6, q + s * 20 - 2.2, q + s * 20 + 2.2)
    # ---- the desk: a walnut top on two steel pedestals with brass frames, their corners cut (his second), and what a night there leaves on it
    x, dd, w, h = DESK; l, r = x - w / 2, x + w / 2; D.box('oworn', l, l + 44, 2, h - 4, dd - 14, dd + 18); D.box('oworn', r - 44, r, 2, h - 4, dd - 14, dd + 18); D.box('gun', l + .6, l + 43.4, 0, 3, dd - 13, dd + 17); D.box('gun', r - 43.4, r - .6, 0, 3, dd - 13, dd + 17)
    for a in (l, r - 44): D.prism('oplate', loop(a + 4, a + 40, 7, h - 7, 5, 1, True), dd - 15.4, dd - 13.6); D.tube('brass', at(loop(a + 4, a + 40, 7, h - 7, 5, 1, True), dd - 15.6), .75, 5, close=True); D.tube('brass', at(loop(a + 6.4, a + 37.6, 9.4, h - 9.4, 4, 1, True), dd - 15.5), .3, 4, close=True); [D.prism('brass', [(a + u, v), (a + u + s * 5, v), (a + u, v + t * 5)], dd - 16, dd - 15.2) for u, s in ((5, 1), (39, -1)) for v, t in ((8, 1), (h - 8, -1))]
    D.box('walnut', l - 4, r + 4, h - 4.4, h, dd - 18, dd + 20); D.box('brass', l - 4.2, r + 4.2, h - 5.2, h - 4.3, dd - 18.2, dd + 20.2); D.box('obrd', l - 4, r + 4, h - .2, h + .35, dd - 18, dd + 20)
    lx, ld = l + 8, dd + 6; D.turn('brass', lx, ld, [(7.4, 0), (7.4, 1.2), (5.6, 2.2), (1.6, 3.2), (1.2, 5)], 20, h=h); D.tube('brass', [(lx, h + 4, ld), (lx, h + 14, ld), (lx + 1.5, h + 20, ld), (lx + 5, h + 23.6, ld), (lx + 9, h + 23.4, ld)], .85, 8)
    V = []; n = 12   # its shade: a half pipe laid along the desk, lit within
    for q0 in (-2, 21): V += [(lx + q0, h + 20.4 + math.sin(k / n * math.pi) * 5.4, ld - 1 + math.cos(k / n * math.pi) * 6.4) for k in range(n + 1)]
    D.add(V, [(k, k + 1, n + 2 + k, n + 1 + k) for k in range(n)], 'obrass', True); D.add(V[:n + 1], [tuple(range(n + 1))], 'obrass'); D.add(V[n + 1:], [tuple(range(n + 1))[::-1]], 'obrass'); D.box('bulk', lx, lx + 19, h + 19.9, h + 20.5, ld - 5.6, ld + 3.6)
    L.append(('point', (lx + 11, h + 17.4, ld - 1), 3.4, (1., .66, .32), .62)); L.append(('point', (lx + 6, h + 34, ld + 40), 14, (1., .66, .34), .30))
    mx, md = l + 33, dd - 5; D.turn('china', mx, md, [(3.1, 0), (3.5, .6), (3.5, 8.6), (3.2, 8.8), (3.0, 8.6), (3.0, 7.4)], 22, h=h + .3); D.turn('coffee', mx, md, [(3.0, 7.3), (.05, 7.4)], 18, h=h + .3); D.tube('china', [(mx + 3.3, h + 7.4, md), (mx + 6, h + 7, md), (mx + 6.4, h + 4.4, md), (mx + 5.4, h + 2.4, md), (mx + 3.3, h + 2.2, md)], .62, 7); D.turn('china', mx, md, [(5.6, 0), (6.2, .5), (3.4, .4)], 22, h=h + .2)
    bx, bd = l + 53, dd - 6; D.turn('china', bx, bd, [(8.4, .1), (8.8, .9), (6.4, .6), (.1, .5)], 26, h=h + .2); blob(D, 'bun', (bx, h + 2.4, bd), (5.6, 1.5, 5.0), 18, 7, .01, 2); blob(D, 'patty', (bx, h + 3.7, bd), (5.9, 1.0, 5.2), 18, 6, .03, 3); blob(D, 'leafy', (bx, h + 4.7, bd), (6.5, .7, 5.7), 22, 6, .09, 4); blob(D, 'cheese', (bx, h + 4.2, bd), (6.0, .5, 5.4), 4, 5, 0, 5); blob(D, 'bun', (bx, h + 5.2, bd), (5.7, 3.3, 5.1), 20, 10, .01, 6, top=.2)
    kx, kd = l + 84, dd - 6; D.add([(kx + u, h + .5, kd + v) for u, v in ((-5, -2.6), (4.6, -4), (5.4, 1.6), (-4.2, 3))], [(0, 1, 2, 3)], 'china'); D.add([(kx + u, h + .56, kd + v) for u, v in ((-4.3, 1.4), (5.2, .0), (5.4, 1.6), (-4.2, 3))], [(0, 1, 2, 3)], 'cardb'); D.tube('gun', [(kx - 14, h + .8, kd - 6), (kx - 7, h + .8, kd - 2)], .5, 6); D.tube('brass', [(kx - 7, h + .8, kd - 2), (kx - 5.8, h + .7, kd - 1.4)], .32, 5)
    # ---- what he takes in place of the card: a flat black box bound in brass, a rune alight behind its bars (the one that hangs on his belt afterwards)
    gx, gd = x + 46, dd - 3; G.box('ocharge', gx - 9, gx + 9, h + .4, h + 9.6, gd - 4, gd + 4); [G.box('brass', gx + q - .9, gx + q + .9, h + .2, h + 9.9, gd - 4.4, gd + 4.4) for q in (-7.4, 7.4)]; G.box('brass', gx - 9.3, gx + 9.3, h + 8.7, h + 9.9, gd - 4.3, gd + 4.3); G.prism('soot', loop(gx - 5.4, gx + 5.4, h + 1.6, h + 8., 1), gd - 4.5, gd - 3.8)
    [G.tube('rune', P, .42, 5) for P in ([(gx - 3.4, h + 2.6, gd - 4.9), (gx, h + 7.2, gd - 4.9), (gx + 3.4, h + 2.6, gd - 4.9)], [(gx - 1.7, h + 4.7, gd - 4.9), (gx + 1.7, h + 4.7, gd - 4.9)], [(gx, h + 2.4, gd - 4.9), (gx, h + 4.7, gd - 4.9)])]; G.tube('steel', at([(gx + 11 + math.cos(k / 14 * TAU) * 2.2, h + 8 + math.sin(k / 14 * TAU) * 2.2) for k in range(14)], gd - 1), .4, 6, close=True); G.box('rune', gx - 5, gx - 3.4, h + 9.8, h + 10.4, gd - 1, gd + .6)
    # ---- the floor: stone, a brass line let into it a step in from the walls
    F.box('ostone', X0 - 80, X1 + 1, 0, .12, -240, d + 2)
    for q in ((X0 + 16, X1 - 20, 172, 173.4), (X0 + 16, X1 - 20, -112, -110.6), (X0 + 16, X0 + 17.4, -112, 173), (X1 - 21.4, X1 - 20, -112, 173)): F.box('brass', q[0], q[1], .1, .3, q[2], q[3])
    for x2 in np.arange(X0 - 60, X1, 86): F.box('soot', x2, x2 + .5, .1, .2, -240, d - 5)
    for q in (-172, -86, 0, 86): F.box('soot', X0 - 80, X1, .1, .2, q, q + .6)
    for x2, e2 in ((-430, .52), (-330, .50), (-220, .54), (-100, .56)): L.append(('down', (x2, 262, 46), (70, 60), None, (1., .94, .80), e2))
    put('chair', C.mesh('chair', M), layer='chair'); put('desk', D.mesh('desk', M), layer='desk'); put('charge', G.mesh('charge', M), layer='charge')
def mats(M, photo, pic, plain, glow):
    photo('oplate', 'brush.png', (.190, .190, .152), .36, .62, bump=.12); photo('oworn', 'worn.png', (.140, .138, .108), .42, .55, bump=.10); photo('ostone', 'worn.png', (.050, .050, .042), .30, .05, k=.9, coat=.35); photo('oleather', 'leather.png', (.105, .040, .018), .40, 0., k=7., coat=.35, bump=.25); photo('ocrate', 'worn.png', (.10, .09, .055), .6, .1)
    sx, sh, sw, shh = SCR
    for i in range(3): a = sx + i * sw / 3; pic('feed%d' % i, 'feed%d.png' % i, a + 4.4, sh + 3.2, sw / 3 - 8.8, shh - 6.6, .95)
    plain('ovelvet', (.062, .0088, .0060), .95); plain('china', (.62, .60, .54), .25); plain('coffee', (.05, .018, .007), .1); plain('bun', (.42, .19, .055), .5); plain('patty', (.075, .028, .014), .7); plain('leafy', (.10, .22, .03), .5); plain('cheese', (.70, .38, .05), .5); plain('cardb', (.03, .12, .26), .4); plain('ocharge', (.020, .021, .024), .35, .5); plain('obrass', (.60, .36, .14), .44, .72); glow('otube', (1., .95, .80), 9.); glow('rune', (1., .42, .08), 5.)
    M['obrd'] = M['walnut']
    # the coat: his picture of it, let through where it is not
    import bpy, os; from kit import nodes, N, S
    m, t, b = nodes('coat'); n = N(t); q = n.n('SeparateXYZ', {'Vector': n.P}).outputs; g = t.nodes.new('ShaderNodeTexImage'); g.image = bpy.data.images.load(os.path.join(os.environ.get('TEX', '/tmp/hallway-tex'), 'coat.png')); g.extension = 'CLIP'
    t.links.new(n.n('CombineXYZ', {'X': n.math('DIVIDE', n.math('SUBTRACT', q[0], -478.5 * S), 32 * S), 'Y': n.math('DIVIDE', n.math('SUBTRACT', q[2], 57 * S), 86 * S)}).outputs[0], g.inputs[0]); t.links.new(g.outputs[0], b.inputs['Base Color']); t.links.new(g.outputs[1], b.inputs['Alpha']); b.inputs['Roughness'].default_value = .8; M['coat'] = m
