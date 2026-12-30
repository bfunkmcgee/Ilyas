# room.py: the Hallowell ballroom, built at the game's own measures (BALL, sk_ballroom.js) and dressed from his four pictures (README.md). build(...) puts all of it in the scene.
import bpy, math, sys, os, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import kit, extras
MID = 450; FAR = 400; NEAR = -1000; TALL = 780; X0, X1 = -1250, 2150; EL, ER = -1030, 1930; ED = 206; EH = 300
ST = dict(w=400, flare=26, foot=164, top=404, n=12, rise=15); LAND = dict(w=560, d1=528, h=180, arch=300)
STATUES = [('moon', -50), ('judge', 170), ('hand', 730), ('lamp', 950)]; SD = 186; SF = 44; SH = 214
# the double stair over the great one, as in the fourth picture: s is how far from the middle
G = dict(up=520, side=345, in_=300, turn=520, out=860, back=528, mid=463); FRZ = 620
DM = 524   # how far back the frieze stands over the galleries (over the long walls it is at FAR): the page looks down past it, and would not see the upper door else
FR = 402   # the front of everything that stands on the back wall's line
def stepw(k): return ST['w'] / 2 + ST['flare'] * (1 - (k - 1) / ST['n']) ** 2
def rail_module(w=44., H=46., post=False):
    b = Bag(); b.box('brass', 0, w, H - 4, H, -2.6, 2.6); b.box('brass', 0, w, H - 9.5, H - 8.3, -.9, .9); b.box('brass', 0, w, 4, 6.4, -1.4, 1.4)
    for x in (0, w * .25, w * .75, w): b.tube('brass', [(x, 5, 0), (x, H - 4, 0)], 1.0 if x in (0, w) else .8, 6)
    b.turn('brass', w * .25, 0, [(.8, 20), (2.2, 22), (.8, 24)], 8); b.turn('brass', w * .75, 0, [(.8, 20), (2.2, 22), (.8, 24)], 8)
    m = w / 2; b.tube('brass', [(m, 5, 0), (m, 30, 0)], [1., .7], 6)
    for sd in (-1, 1):
        b.curl('brass', (m, 9, 0), math.pi / 2 - sd * .5, 5.2, 1.05, 1.1, -sd); b.curl('brass', (m, 21, 0), math.pi / 2 - sd * .8, 3.6, .95, .9, -sd); b.leaf('brass', (m, 29, 0), math.pi / 2 - sd * .75, 7, 3.4, 1.4); b.leaf('brass', (m, 16, 0), math.pi / 2 - sd * 1.0, 6, 3, 1.4)
    b.leaf('brass', (m, 28, 0), math.pi / 2, 9, 4, 1.8); return b
def newel(b, x, d, h0, H=66, w=16, mat='walnut'):
    q = w / 2; b.box(mat, x - q, x + q, h0, h0 + H, d - q, d + q)
    for y, t in ((0, 7), (H - 5, 5), (H * .62, 2.2)): b.box('brass', x - q - 1.6, x + q + 1.6, h0 + y, h0 + y + t, d - q - 1.6, d + q + 1.6)
    b.prism('brass', [(x - 3, h0 + 14), (x + 3, h0 + 14), (x + 3, h0 + H * .55), (x - 3, h0 + H * .55)], d - q - .8, d - q)
    b.turn('brass', x, d, [(4, 0), (6, 2), (3, 4), (4, 6), (7.4, 10), (7.4, 13), (4.4, 17), (1.4, 21), (.4, 25)], 14, h=h0 + H)
def torch(b, c, x, d, h0, H=120, n=5, r=11):
    # a tall stand of candles (his first picture)
    b.turn('brass', x, d, [(13, 0), (13, 3), (8, 6), (3, 10), (2, 16), (3.4, 20), (1.7, 24), (1.5, H * .55), (3.2, H * .57), (1.5, H * .6), (1.5, H - 14), (5, H - 11), (r + 3, H - 5), (r + 4, H - 3), (r + 2, H - 2), (.5, H - 3)], 16, h=h0)
    for k in range(n):
        a = k / (n - 1) * TAU if k < n - 1 else 0; q = r * .72 if k < n - 1 else 0; candle(b, c, x + math.cos(a) * q, h0 + H - 3, d + math.sin(a) * q, 16 + (k * 7) % 9 + (6 if q == 0 else 0), 2.6)
def candle(b, c, x, h, d, H=12, r=1.7, fl=1.):
    b.turn('wax', x, d, [(r, 0), (r, H), (r * .4, H + .4)], 8, h=h); f = r * 1.25 * fl; c.turn('flame', x, d, [(.2, 0), (f, f * 1.7), (f * .8, f * 3.), (.1, f * 6)], 7, h=h + H + .6)
def sunburst(w, h, base='mahog', ray='brass', cy=.5, n=34, thick=4., half=None):
    # a double door: rays from its middle, a boss of rings, a frame. half: -1 or 1, one leaf of it
    b = Bag(); c = h * cy; q = w / 2; lo, hi = (-q, q) if not half else ((-q, -.6) if half < 0 else (.6, q)); b.box(base, lo, hi, 0, h, -thick, 0)
    for k in range(n):
        a = (k + .5) / n * TAU; u, v = math.cos(a), math.sin(a)
        if half and u * half <= .02: continue
        r0 = w * .15; r1 = min((q - 6) / max(abs(u), 1e-6), ((h - c - 6) if v > 0 else c - 6) / max(abs(v), 1e-6)); r1 *= 1. if k % 2 else .86
        if half and half * u * r0 < 1.2: r0 = max(r0, 1.6 / abs(u))
        if r1 <= r0: continue
        nx, ny = -v, u; w0, w1 = .9, 2.1; b.prism(ray, [(u * r0 - nx * w0, c + v * r0 - ny * w0), (u * r1 - nx * w1, c + v * r1 - ny * w1), (u * r1 + nx * w1, c + v * r1 + ny * w1), (u * r0 + nx * w0, c + v * r0 + ny * w0)], -thick - 1.8, -thick)
    A = np.linspace(-math.pi / 2, math.pi / 2, 19) if half else np.linspace(0, TAU, 37)[:-1]
    for r, t in ((w * .135, 1.8), (w * .085, 1.2), (w * .035, 2.2)):
        P = [((half or 1) * max(.9 if half else -9e9, math.cos(a) * r) if half else math.cos(a) * r, c + math.sin(a) * r, -thick - 1) for a in A]; b.tube(ray, P, t, 6, close=not half)
    for (u0, u1, v0, v1) in ((lo, hi, 0, 5), (lo, hi, h - 5, h), (lo, lo + (5 if not half or half < 0 else 1.6), 0, h), (hi - (5 if not half or half > 0 else 1.6), hi, 0, h)): b.box(ray, u0, u1, v0, v1, -thick - 1.4, -thick)
    if not half: b.box('black', -.7, .7, 5, h - 5, -thick - .3, -thick + .2)
    return b
def panel(b, x0, x1, h0, h1, d, fill='silk', vine=1, seed=1, r=1.25):
    # a tall panel: silk in a gilt frame, the vine up the middle, two thin lines and a stepped head either side of it
    b.box(fill, x0, x1, h0, h1, d - 1, d + 4); w = x1 - x0; t = 2.6
    for a in ((x0, x1, h0, h0 + t), (x0, x1, h1 - t, h1), (x0, x0 + t, h0, h1), (x1 - t, x1, h0, h1)): b.box('gilt', *a, d - 3.4, d - 1)
    m = (x0 + x1) / 2; k = 8
    for sd in (-1, 1):
        e = m + sd * (w / 2 - k); b.tube('gilt', [(e, h0 + k, d - 1.4), (e, h1 - 46, d - 1.4), (e - sd * 7, h1 - 38, d - 1.4), (e - sd * 7, h1 - 26, d - 1.4), (e - sd * 15, h1 - 18, d - 1.4), (e - sd * 15, h1 - k, d - 1.4)], .75, 5)
        b.tube('gilt', [(e - sd * 5, h0 + k, d - 1.4), (e - sd * 5, h1 - 90, d - 1.4)], .5, 5); b.turn('gilt', 0, 0, [(0, 0)], 3) if 0 else None
    if vine: b.vine('gilt', m, h0 + 10, d - 1.2, w * .62, (h1 - h0) - 34, seed, r)
def strip(b, x, w, h0, h1, d, seed=2):
    b.box('plaster', x - w / 2, x + w / 2, h0, h1, d - 4, d + 4)
    for sd in (-1, 1): b.box('gilt', x + sd * w / 2 - 1.2, x + sd * w / 2 + 1.2, h0, h1, d - 5.4, d)
    b.vine('plaster', x, h0 + 3, d - 4, w * .92, h1 - h0 - 6, seed, 1.7, roses=False)
def column(b, x, d, h0, h1, r=27, seed=5, vines=True):
    n = 20; fl = lambda t: 2.3 * abs(math.sin(t * n / 2)) ** .7
    b.turn('mahog', x, d, [(r, h0 + 44), (r, h1 - 34)], n * 8, fl, True)
    b.box('verdem', x - r - 9, x + r + 9, h0, h0 + 16, d - r - 9, d + r + 9); b.turn('brass', x, d, [(r + 7, 16), (r + 8, 20), (r + 7, 24), (r + 2, 27), (r + 1, 30), (r + 5, 34), (r + 5, 38), (r + 1, 42), (r, 45)], 40, h=h0)
    b.turn('brass', x, d, [(r, 0), (r + 3, 3), (r + 1, 7), (r + 3, 12), (r + 9, 24), (r + 13, 30), (r + 13, 34)], 40, h=h1 - 34); b.box('walnut', x - r - 14, x + r + 14, h1 - 1, h1 + 9, d - r - 14, d + r + 14)
    for k in range(16): a = k / 16 * TAU; b.leaf('brass', (x + math.cos(a) * (r + 3), h1 - 28, d + math.sin(a) * (r + 3)), math.pi / 2, 20, 9, 2.)
    if vines:
        g = np.random.default_rng(seed); H = h1 - h0 - 90
        for w0 in (0, 1):
            P = []; q = 150
            for i in range(q + 1): u = i / q; a = -math.pi / 2 + (1.05 * math.sin(u * 5.2 * math.pi + w0 * math.pi)); P.append((x + math.cos(a) * (r + .7), h0 + 50 + u * H, d + math.sin(a) * (r + .7)))
            b.tube('brass', P, np.linspace(1.5, .9, q + 1), 5)
            for i in range(5, q - 3, 5):
                p = P[i]; sd = 1 if (i // 5) % 2 else -1; b.leaf('brass', p, math.pi / 2 - sd * (.8 + .5 * g.random()), 9 + 3 * g.random(), 5, 2.)
                if i % 15 == 0: b.curl('brass', p, math.pi / 2 + sd * .7, 5.5, 1., 1., sd)
def wainscot(b, x0, x1, d, h=96):
    b.box('verde', x0, x1, 0, 13, d - 5, d + 6); b.box('walnut', x0, x1, 13, h, d - 2, d + 6); b.box('brass', x0, x1, 13, 15, d - 5.6, d); b.box('mahog', x0, x1, h - 6, h, d - 6, d + 4); b.box('brass', x0, x1, h - 7.4, h - 6, d - 5, d)
    n = max(1, round((x1 - x0) / 74)); w = (x1 - x0) / n
    for k in range(n):
        a, c = x0 + k * w + 7, x0 + (k + 1) * w - 7; b.box('mahog', a, c, 23, h - 15, d - 3.4, d)
        for q in ((a, c, 23, 24.6), (a, c, h - 16.6, h - 15), (a, a + 1.6, 23, h - 15), (c - 1.6, c, 23, h - 15)): b.box('brass', *q, d - 4.6, d - 3)
        m = (a + c) / 2; b.tube('brass', [(m, 27, d - 3.8), (m, h - 19, d - 3.8)], .9, 5)
        for sd in (-1, 1): b.curl('brass', (m, 34, d - 3.4), math.pi / 2 - sd * .5, 8, 1.1, 1.1, -sd); b.curl('brass', (m, 54, d - 3.4), math.pi / 2 - sd * .75, 5.5, 1., .9, -sd); b.leaf('brass', (m, 60, d - 3.4), math.pi / 2 - sd * .7, 11, 5, 1.6)
        b.leaf('brass', (m, 60, d - 3.4), math.pi / 2, 14, 6, 2.)
def sconce(b, c, L, x, h, d, k=1.):
    b.box('brass', x - 5, x + 5, h - 22, h + 26, d - 3, d); b.box('brass', x - 9, x + 9, h - 18, h - 14, d - 16, d); b.box('brass', x - 9, x + 9, h + 16, h + 20, d - 17, d - 1); b.turn('brass', x, d - 8, [(7, 0), (4, 5), (1, 11)], 10, h=h + 20); c.box('lamp', x - 6, x + 6, h - 14, h + 16, d - 14, d - 4)
    for q in (-6.4, 0, 6.4): b.box('brass', x + q - .6, x + q + .6, h - 14, h + 16, d - 15, d - 14)
    L.append(('point', (x, h, d - 26), 9, (1., .66, .34), 1.5 * k))
def chandelier():
    # the house's own: two gold hoops of candles, horns curling off them (his fourth picture). At 0,0,0 the lower hoop
    b, c = Bag(), Bag(); b.ring('gilt', 0, 0, 0, 60, 3.4, 4.2, 56); b.ring('brass', 0, 5.2, 0, 62.5, 1.2, .8, 56); b.ring('gilt', 0, 22, 0, 37, 2.8, 3.4, 44); b.ring('brass', 0, 26.4, 0, 39, 1., .7, 44)
    for k in range(18): a = k / 18 * TAU; candle(b, c, math.cos(a) * 60, 5, math.sin(a) * 60, 11, 1.8)
    for k in range(12): a = k / 12 * TAU; candle(b, c, math.cos(a) * 37, 26, math.sin(a) * 37, 9, 1.6)
    for k in range(6):
        a = k / 6 * TAU + .26; u, v = math.cos(a), math.sin(a); b.tube('brass', [(u * 60, 0, v * 60), (u * 48, 12, v * 48), (u * 37, 22, v * 37), (u * 22, 52, v * 22), (u * 6, 92, v * 6), (0, 104, 0)], [1.3, 1.3, 1.2, 1.1, 1., 1.], 6)
        b.tube('brass', [(u * 62, -2, v * 62), (u * 72, -7, v * 72), (u * 82, -4, v * 82), (u * 86, 6, v * 86), (u * 83, 15, v * 83), (u * 79, 21, v * 79)], [2.4, 2.4, 2., 1.5, 1., .4], 7)
    b.turn('brass', 0, 0, [(.4, -30), (4, -22), (2, -16), (5, -10), (3, -4), (1.2, 4), (1.2, 88), (5, 94), (7, 100), (3, 106), (1.5, 110)], 14)
    for k in range(6): a = k / 6 * TAU; b.tube('brass', [(0, -8, 0), (math.cos(a) * 28, -9, math.sin(a) * 28), (math.cos(a) * 58, -2, math.sin(a) * 58)], .9, 5)
    b.tube('brass', [(0, 108, 0), (0, 214, 0)], 1.1, 6); b.turn('brass', 0, 0, [(12, 202), (10, 206), (4, 210)], 16); return b, c
def build(only=None, ceil=True, near=True, statues='whole', chairs=True):
    bpy.ops.wm.read_factory_settings(use_empty=True); kit.ROOT = None; M = materials(); extras.stuffs(M); L = []; O = {}
    BIG = O['big'] = []
    def done(name, b, layer, **k):
        o = O[name] = put(name, b.mesh(name, M), layer=layer, **k); BIG.append((layer, name, (k.get('x', 0), k.get('h', 0), k.get('d', 0)), b.big)); return o
    F = Bag()   # ---- the floor: tiles two metres wide, brass let in between them, a sun in the middle where they dance
    for a, c, p, q in ((X0, HOLE[0], NEAR, FAR + 130), (HOLE[1], X1 + 90, NEAR, FAR + 130), (HOLE[0], HOLE[1], NEAR, HOLE[2]), (HOLE[0], HOLE[1], HOLE[3], FAR + 130)): F.add([(a, 0, p), (c, 0, p), (c, 0, q), (a, 0, q)], [(0, 1, 2, 3)], 'floor')
    T = 172; ln = Bag(); bd = 17
    xs = [MID + T * (k + .5) for k in range(-11, 11)]; ds = [70 + T * k for k in range(-7, 3)]
    for x in xs: z = 300 if 980 < x < 1262 else FAR + 2; F.box('floor2', x - bd, x + bd, -.5, .06, NEAR, z); ln.box('brass', x - bd - 1.1, x - bd + 1.1, -.5, .14, NEAR, z); ln.box('brass', x + bd - 1.1, x + bd + 1.1, -.5, .14, NEAR, z)
    for d in ds: F.box('floor2', X0, X1 + 88, -.5, .05, d - bd, d + bd); ln.box('brass', X0, X1 + 88, -.5, .13, d - bd - 1.1, d - bd + 1.1); ln.box('brass', X0, X1 + 88, -.5, .13, d + bd - 1.1, d + bd + 1.1)
    for x in xs:
        for d in ds: ln.add([(x - 11, .2, d), (x, .2, d - 11), (x + 11, .2, d), (x, .2, d + 11)], [(0, 1, 2, 3)], 'brass')
    cx, cd, R = MID, -16, 150
    disc = lambda b, m, r, y, n=96: b.add([(cx + math.cos(k / n * TAU) * r, y, cd + math.sin(k / n * TAU) * r) for k in range(n)], [tuple(range(n))], m)
    disc(F, 'floor2', R + 4, .20); disc(F, 'floor', R - 16, .24)
    for r, w in ((R, 2.6), (R - 16, 1.6), (44, 1.8), (30, 1.2)):
        n = 96; V = [(cx + math.cos(k / n * TAU) * q, .30, cd + math.sin(k / n * TAU) * q) for k in range(n) for q in (r - w, r + w)]; ln.add(V, [(2 * k, 2 * k + 1, (2 * k + 3) % (2 * n), (2 * k + 2) % (2 * n)) for k in range(n)], 'brass')
    for k in range(32): a = k / 32 * TAU; u, v = math.cos(a), math.sin(a); r1 = R - 18 if k % 2 == 0 else R - 48; w0, w1 = 1., 2.6 if k % 2 == 0 else 1.6; ln.add([(cx + u * 46 - v * w0, .3, cd + v * 46 + u * w0), (cx + u * r1 - v * w1, .3, cd + v * r1 + u * w1), (cx + u * r1 + v * w1, .3, cd + v * r1 - u * w1), (cx + u * 46 + v * w0, .3, cd + v * 46 - u * w0)], [(0, 1, 2, 3)], 'brass')
    done('floor', F, 'floor'); done('inlay', ln, 'floor')
    # ---- the great stair
    Q = Bag(); tr = (ST['top'] - ST['foot']) / ST['n']
    for k in range(1, ST['n'] + 1):
        w = stepw(k); d = ST['foot'] + (k - 1) * tr; y = k * 15; Q.box('steps', MID - w, MID + w, y - 15, y, d, ST['top'] + 2); Q.box('brass', MID - w - .6, MID + w + .6, y - 2., y + .15, d - 1.2, d + 1.4)
    Q.box('steps', MID - 280, MID + 280, 170, 180, 402, 528)
    for sd in (-1, 1):
        P = [(sd * stepw(k) + MID, k * 15 + 3, ST['foot'] + (k - 1) * tr + 4) for k in range(1, 13)]; Q.tube('walnut', P, 6.5, 4, 1.); newel(Q, MID + sd * (stepw(1) - 3), ST['foot'] - 3, 0, 80, 19); newel(Q, MID + sd * (200 - 3), ST['top'] + 1, 180, 54, 14)
    done('stair', Q, 'stair'); B = Bag(); H0, H1 = 62, 226     # its banisters
    for sd in (-1, 1):
        a = np.array([MID + sd * (stepw(1) - 4), H0 + 6, ST['foot'] + 2]); e = np.array([MID + sd * 197, H1 + 2, ST['top']]); B.tube('brass', [a, e], 3.4, 8); B.tube('brass', [a + (0, -9, 0), e + (0, -9, 0)], 1.1, 5); n = 22; B.tube('brass', [a + (0, -44, 0), e + (0, -42, 0)], 1.4, 5)
        for i in range(1, n):
            u = i / n; p = a + (e - a) * u; lo = p[1] - 46 + 4; B.tube('brass', [(p[0], lo, p[2]), (p[0], p[1], p[2])], .9, 5); B.turn('brass', p[0], p[2], [(.9, 0), (2.5, 3), (.9, 6)], 8, h=p[1] - 26)
            if i % 2: B.ring('brass', 0, 0, 0, 0, 0, 0, 3) if 0 else None; q = [(p[0], p[1] - 17 + math.sin(t) * 5.4, p[2] + math.cos(t) * 5.4) for t in np.linspace(0, TAU, 13)[:-1]]; B.tube('brass', q, .8, 5, close=True)
    done('banister', B, 'rail')
    # ---- the wall behind all of it: what stands at 402 and over, piece by piece from the middle out
    W, C = Split(), Split(); mir = lambda s, sd: MID + sd * s
    for sd in (-1, 1):
        X = lambda a, c: tuple(sorted((mir(a, sd), mir(c, sd))))
        # the opening over the landing: a pier of green marble and brass, its return, and the back wall beside the door
        W.box('verde', *X(280, 300), 180, 486, FR - 6, 528); W.box('brass', *X(280, 282), 180, 482, FR - 7.5, FR + 2); W.box('brass', *X(298, 300.5), 180, 494, FR - 7.5, FR + 2); W.vine('brass', mir(290, sd), 190, FR - 6, 17, 280, 11, .9, roses=False)
        W.box('walnut', *X(66, 280), 180, 480, 528, 534); W.box('onyx', *X(92, 146), 204, 420, 525.5, 529); W.box('brass', *X(89, 92), 200, 424, 523, 528); W.box('brass', *X(146, 149), 200, 424, 523, 528); W.box('brass', *X(89, 149), 420, 424, 523, 528); W.box('brass', *X(89, 149), 200, 204, 523, 528)
        for q in (105.5, 119, 132.5): W.box('brass', *X(q - .7, q + .7), 204, 420, 524, 526)
        W.box('honey', *X(168, 262), 204, 440, 525.5, 529)
        for e in ((166, 168, 200, 444), (262, 264, 200, 444), (166, 264, 440, 444), (166, 264, 200, 204)): W.box('brass', *X(e[0], e[1]), e[2], e[3], 523, 528)
        W.vine('brass', mir(215, sd), 212, 525, 62, 216, 21, 1.2, waves=3); torch(W, C, mir(236, sd), 500, 180, 128, 6, 12); L.append(('point', (mir(236, sd), 330, 480), 8, (1., .62, .30), 1.0)); L.append(('spot', (mir(120, sd), 474, 470), (0, -1, .1), 1.1, (1., .74, .46), 2.2))
        # the lower flight's face: walnut under a slope, with a slab of honey marble in it; the slope's own band, and brass along it
        a0, h0, a1, h1 = 300, 180, 520, G['side']; bnd = 30
        W.prism('walnut', [(mir(300, sd), 0), (mir(545, sd), 0), (mir(545, sd), h1 - 24), (mir(520, sd), h1 - 24), (mir(300, sd), h0 - 24)], FR - 1, FR + 14)
        P = [(mir(a0 - 1, sd), h0 - bnd), (mir(a1, sd), h1 - bnd), (mir(a1, sd), h1), (mir(a0 - 1, sd), h0)]; W.prism('mahog', P, FR - 7, FR + 62)
        for o, t in ((0, 3.), (-bnd, 2.2), (-bnd * .5, .9)): W.prism('brass', [(mir(a0 - 1, sd), h0 + o - t / 2), (mir(a1, sd), h1 + o - t / 2), (mir(a1, sd), h1 + o + t / 2), (mir(a0 - 1, sd), h0 + o + t / 2)], FR - 9, FR - 5)
        for (u0, u1, y0) in ((316, 398, 26), (410, 531, 26)):
            top = lambda u: h0 - bnd - 14 + (min(u, 520) - a0) * (h1 - h0) / (a1 - a0); PP = [(u0, y0), (u1, y0), (u1, top(u1)), (u0, top(u0))]; W.prism('honey' if u0 < 400 else 'mahog', [(mir(u, sd), y) for u, y in PP], FR - 3, FR + 2)
            E = [(mir(u, sd), y, FR - 3.4) for u, y in PP]; W.tube('brass', E, 1.5, 5, close=True); m = (u0 + u1) / 2; I = [(mir(m + (u - m) * .84, sd), y + (5 if y < 40 else -7), FR - 3.2) for u, y in PP]; W.tube('brass', I, .7, 5, close=True); W.vine('brass', mir(m, sd), y0 + 8, FR - 3, 46, top(u0) - y0 - 14, 31 + u0, 1.05, waves=2)
        W.box('mahog', *X(196, 302), 0, 170, FR - 1, FR + 6); W.box('verdem', *X(196, 302), 0, 12, FR - 6, FR); W.box('honey', *X(236, 288), 24, 134, FR - 3, FR); W.tube('brass', [(mir(u, sd), y, FR - 3.4) for u, y in ((236, 24), (288, 24), (288, 134), (236, 134))], 1.5, 5, close=True); W.vine('brass', mir(262, sd), 30, FR - 3, 40, 96, 55, 1., waves=2); W.box('walnut', *X(200, 302), 150, 180, FR - 5, FR + 2); [W.box('brass', *X(200, 302), y - t, y, FR - 7, FR - 4) for y, t in ((180, 3), (152, 2.2))]
        # its steps, and what is under the upper flight
        for k in range(11): W.box('nero', *X(300 + k * 20, 300 + (k + 1) * 20 + 2), 180 + k * 15, 195 + k * 15, FR + 6, G['mid'])
        W.box('nero', *X(300, 880), 0, 6, 528, 530) if 0 else None
        a2, h2, a3, h3 = 520, G['side'], 300, G['up']; W.prism('walnut', [(mir(300, sd), 180), (mir(520, sd), 330), (mir(520, sd), h2 - 20), (mir(300, sd), h3 - 20)], G['mid'] + 2, G['mid'] + 8)
        for o, t in ((0, 3.), (-26, 2.)): W.prism('brass', [(mir(a2, sd), h2 + o - t / 2), (mir(a3, sd), h3 + o - t / 2), (mir(a3, sd), h3 + o + t / 2), (mir(a2, sd), h2 + o + t / 2)], G['mid'] - 6, G['mid'])
        W.prism('mahog', [(mir(a2, sd), h2 - 26), (mir(a3, sd), h3 - 26), (mir(a3, sd), h3), (mir(a2, sd), h2)], G['mid'] - 4, G['mid'] + 66); pp = [(mir(318, sd), 212), (mir(500, sd), 336), (mir(318, sd), 452)]; W.prism('honey', pp, G['mid'] - 1, G['mid'] + 3); W.tube('brass', [(x, y, G['mid'] - 1.6) for x, y in pp], 1.5, 5, close=True); W.vine('brass', mir(352, sd), 262, G['mid'] - 1, 52, 146, 77, 1.1, waves=2)
        for k in range(11): W.box('nero', *X(520 - (k + 1) * 20 - 2, 520 - k * 20), G['side'] + k * 15.9, G['side'] + (k + 1) * 15.9, G['mid'] + 6, 528)
        # the side balcony, and the lit room under it
        W.box('walnut', *X(520, G['out']), 345 - 34, 345, FR - 8, FR + 6); W.box('nero', *X(518, G['out']), 338, 345, FR, 528)
        for y, t in ((345, 3), (311, 2.4), (328, 1.)): W.box('brass', *X(519, G['out'] + 1), y - t, y, FR - 10, FR - 7)
        m = 690; W.rose('brass', (mir(m, sd), 328, FR - 9), 9, 3); [W.curl('brass', (mir(m + q * 8, sd), 328, FR - 8.6), 0 if q * sd > 0 else math.pi, 7, 1.1, 1.3, q) for q in (-1, 1)]
        AL = dict(a=552, b=838, h=286, d=486); W.box('walnut', *X(545, 552), 0, 311, FR - 2, 490); W.box('walnut', *X(838, 860), 0, 311, FR - 2, 490); W.box('walnut', *X(545, 860), 286, 311, FR - 2, FR + 10); W.box('lacquer', *X(552, 838), 286, 290, FR + 10, 490)
        W.box('mahog', *X(552, 838), 0, 290, 486, 490); W.box('verde', *X(552, 838), 0, 12, 482, 487)
        for e in ((550, 552.8, 0, 288), (837.4, 840, 0, 288), (550, 840, 286, 289)): W.box('brass', *X(e[0], e[1]), e[2], e[3], FR - 5, FR - 1)
        for e in ((566, 640), (652, 738), (750, 824)) if sd < 0 else ():
            W.box('onyx' if e[0] == 652 else 'walnut', *X(e[0], e[1]), 40, 262, 484, 487)
            for q in ((e[0], e[0] + 2, 40, 262), (e[1] - 2, e[1], 40, 262), (e[0], e[1], 40, 42), (e[0], e[1], 260, 262)): W.box('brass', *X(q[0], q[1]), q[2], q[3], 481.5, 484.4)
            if e[0] != 652: W.vine('brass', mir((e[0] + e[1]) / 2, sd), 50, 484, 50, 200, 41 + e[0], 1.1, waves=3)
        for q in (674, 695, 716) if sd < 0 else (): W.box('brass', *X(q - .6, q + .6), 42, 260, 482.6, 484)
        W.vine('brass', mir(849, sd), 20, FR - 2, 16, 270, 61, .9, roses=False); L.append(('area', (mir(695, sd), 278, 440), (200, 40), (1., .66, .34), 5. if sd < 0 else 1.8)); 
        if sd < 0:   # on the left a sideboard with a great candlestick on it; on the right the band sits before it
            W.box('mahog', *X(600, 790), 6, 78, 446, 482); W.box('nero', *X(594, 796), 78, 84, 440, 484); W.box('brass', *X(594, 796), 76, 78, 439, 440)
            for q in (600, 647, 695, 742, 790): W.box('brass', *X(q - 1.2, q + 1.2), 6, 78, 444, 446.5)
            for q, H in ((695, 76), (640, 52), (750, 52)): torch(W, C, mir(q, sd), 462, 84, H, 6 if H > 60 else 4, 12 if H > 60 else 7)
            L.append(('point', (mir(695, sd), 184, 440), 7, (1., .62, .30), .8))
        # the silk over the gallery, from the upper door's side out to the first great column
        for (a, c) in ((318, 412), (446, 556), (590, 700), (734, 846)): panel(W, *X(a, c), G['side'] + 14, FRZ - 6, 528, seed=100 + a)
        for q in (429, 573, 717, 862): strip(W, mir(q, sd), 30, G['side'], FRZ, 527, seed=200 + q)
        W.box('silk', *X(300, 880), G['side'], FRZ, 529, 534); W.box('walnut', *X(500, 880), G['side'], G['side'] + 12, 523, 530); sconce(W, C, L, mir(645, sd), 470, 526, 1.); W.box('walnut', *X(860, 882), 0, 345, FR, 534); W.box('walnut', *X(876, 882), 345, FRZ, FR, 534)
        # beside the upper door
        W.box('lacquer', *X(58, 300), G['up'], 692, 528, 534)
        for q in (84, 96, 196, 208, 286): W.box('brass', *X(q - .8, q + .8), G['up'] + 14, 676, 526.4, 528)
        W.vine('brass', mir(146, sd), G['up'] + 18, 527.6, 60, 146, 91, 1.1, waves=2); W.vine('brass', mir(248, sd), G['up'] + 18, 527.6, 48, 146, 93, 1.1, waves=2); torch(W, C, mir(146, sd), 505, G['up'], 92, 6, 10); L.append(('point', (mir(146, sd), 640, 486), 7, (1., .62, .30), .7))
        # the long wall on to the end: great columns, silk between them over the wainscot
        cols = (892, 1096, 1300, 1462); xs2 = [mir(q, sd) for q in cols]
        for i, q in enumerate(cols): column(W, mir(q, sd), 392, 0, FRZ, 26, 300 + i)
        for i in range(3):
            a, c = cols[i] + 32, cols[i + 1] - 32; wainscot(W, *X(a - 32, c + 32), FAR); W.box('walnut', *X(a - 34, c + 34), 90, FRZ, FAR + 1, FAR + 6); mm = (a + c) / 2; w = c - a
            if i == 1:   # the middle bay: a tall sun of brass on walnut behind a stand of candles
                sb = sunburst(w - 26, 400, 'mahog', 'brass', .42, 40); done('sun%d' % sd, sb, 'wall', x=mir(mm, sd), h=122, d=FAR - 1); torch(W, C, mir(mm - 40, sd), 366, 0, 132, 6, 12); torch(W, C, mir(mm + 40, sd), 366, 0, 132, 6, 12); L.append(('point', (mir(mm, sd), 176, 340), 9, (1., .62, .30), 1.3))
            else: panel(W, *X(a + 10, c - 10), 112, FRZ - 14, FAR, seed=400 + i, r=1.5); (sconce(W, C, L, mir(mm, sd), 300, FAR - 2, .8) if 0 else None)
            L.append(('area', (mir(mm, sd), FRZ - 8, FAR - 22), (w, 10), (1., .70, .38), 1.6))
        L.append(('area', (mir(590, sd), FRZ - 8, 506), (560, 10), (1., .70, .38), 3.6))
        W.box('strip', *X(302, 876), FRZ - 3, FRZ - .6, 514, 524)
        # the ends: a lower house front that steps out, a door in it, a terrace over it
        e0, e1 = (EL - 240, EL) if sd < 0 else (ER, ER + 240); D = dict(x=-1140, w=70, h=154) if sd < 0 else dict(x=2040, w=88, h=170); u, v = D['x'] - D['w'] / 2, D['x'] + D['w'] / 2
        for (a, c) in ((e0, u - 9), (v + 9, e1)): W.box('walnut', a, c, 0, EH, ED, ED + 6)
        W.box('walnut', u - 9, v + 9, D['h'] + 9, EH, ED, ED + 6); W.box('black', u - 9, v + 9, 0, D['h'] + 9, ED + 34, ED + 36); W.box('walnut', e0, e1, EH - 30, EH, ED - 7, ED + 8); W.box('nero', e0, e1, EH - 6, EH, ED - 4, FAR + 2)
        for y, t in ((EH, 3), (EH - 30, 2.2)): W.box('brass', e0, e1, y - t, y, ED - 9, ED - 6)
        ex = EL if sd < 0 else ER; W.box('walnut', *sorted((ex, ex - sd * -7 if 0 else ex + sd * 8)), 0, EH, ED, FAR); W.box('silk', e0, e1, EH, FRZ, FAR, FAR + 6); panel(W, *(sorted((ex + sd * 24, ex + sd * 200))), EH + 20, FRZ - 14, FAR, seed=500 + sd, r=1.5); W.box('walnut', e0, e1, EH, EH + 12, FAR - 5, FAR)
        if sd > 0: portal(W, C, L, D['x'], u, v, D['h'], e0, e1); [done('doorL%d' % (q > 0), leafs(q), 'doorL', x=D['x'], d=ED + 2) for q in (-1, 1)]
        else: security(W, C, L, D['x'], u, v, D['h'], e0, e1); done('doorS', steel_leaf(), 'doorS', x=D['x'], d=ED + 2)
    # over the opening: the upper balcony's face, its floor, its door under a round head
    W.box('walnut', MID - 302, MID + 302, 480, G['up'], FR - 8, FR + 6); W.box('nero', MID - 300, MID + 300, 512, G['up'], FR, 528); W.box('walnut', MID - 280, MID + 280, 476, 480, FR + 6, 528)   # (over the landing: lit onyx let into the walnut; the films look up at it)
    for k in range(-2, 3):
        x = MID + k * 108; W.box('onyx', x - 40, x + 40, 475.2, 476.5, FR + 26, 508); [W.box('brass', *e, 473, 476.5, *g) for e, g in (((x - 43, x - 40), (FR + 23, 511)), ((x + 40, x + 43), (FR + 23, 511)), ((x - 43, x + 43), (FR + 23, FR + 26)), ((x - 43, x + 43), (508, 511)))]
        W.box('brass', x - .8, x + .8, 474, 476.5, FR + 26, 508); W.box('brass', x - 40, x + 40, 474, 476.5, 466, 467.6)
    [W.box('brass', MID - 280, MID + 280, 473.5, 476.5, *g) for g in ((FR + 8, FR + 10), (519, 521))]
    for y, t in ((G['up'], 3), (480 + 2, 2.4), (500, 1.)): W.box('brass', MID - 303, MID + 303, y - t, y, FR - 10, FR - 7)
    W.rose('brass', (MID, 500, FR - 9), 11, 3.4); [W.curl('brass', (MID + q * 10, 500, FR - 8.6), 0 if q > 0 else math.pi, 9, 1.15, 1.5, q) for q in (-1, 1)]; [W.leaf('brass', (MID + q * 12, 500, FR - 9), 0 if q > 0 else math.pi, 22, 7, 2) for q in (-1, 1)]
    for q in (-190, -95, 0, 95, 190): C.box('dot', MID + q - 4, MID + q + 4, 475, 476, 462, 470); L.append(('spot', (MID + q, 472, 466), (0, -1, 0), 1.2, (1., .76, .48), 1.6))
    done('doorU', sunburst(112, 172, 'mahog', 'brass', .46, 32), 'wallb', x=MID, h=G['up'], d=528); W.box('gilt', MID - 62, MID - 56, G['up'], 700, 518, 530); W.box('gilt', MID + 56, MID + 62, G['up'], 700, 518, 530); W.box('gilt', MID - 66, MID + 66, 694, 701, 516, 530)
    arc = lambda r, n=22: [(MID + math.cos(math.pi * i / n) * r, 700 + math.sin(math.pi * i / n) * r * .98) for i in range(n + 1)]; W.prism('mahog', arc(58), DM - 30, DM - 10); W.tube('gilt', [(x, y, DM - 30) for x, y in arc(60)], 4, 8); W.tube('brass', [(x, y, DM - 31) for x, y in arc(46)], 1.4, 6); W.box('gilt', MID - 66, MID + 66, 694, 703, DM - 34, DM - 10)
    for k in range(9): a = math.pi * (k + .5) / 9; W.prism('brass', [(MID + math.cos(a + e) * r, 702 + math.sin(a + e) * r) for r, e in ((14, -.05), (43, -.035), (43, .035), (14, .05))], DM - 33, DM - 30)
    W.box('walnut', MID - 68, MID + 68, 406, 480, 528, 534); W.box('black', MID - 66, MID + 66, 180, 406, 566, 568); [W.box('brass', MID + q - 5, MID + q + 5, 180, 412, 520, 530) for q in (-71, 71)]; W.box('brass', MID - 76, MID + 76, 406, 416, 519, 530); [done('doorG%d' % (q > 0), sunburst(132, 226, 'mahog', 'brass', .48, 40, 5., half=q), 'doorG', x=MID, h=180, d=530) for q in (-1, 1)]
    # the frieze over everything, the light behind its lip, the gilded cove leaning out over the room
    prof = [(-12, 700), (-20, 706), (-23, 716), (-28, 734), (-38, 756), (-54, 776), (-66, 784)]
    for (a, c, d) in ((X0, MID - 880, FAR), (MID + 880, X1, FAR), (MID - 880, MID + 880, DM)):
        W.box('lacquer', a, c, FRZ, 700, d - 10, d + 6)
        for y, t in ((FRZ + 4, 4), (640, 1.2), (676, 1.2), (700, 5)): W.box('brass', a, c, y - t, y, d - 14, d - 9)
        V = [(x, h, d + q) for q, h in prof for x in (a, c)]; W.add(V, [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(prof) - 1)], 'plaster', True); W.box('strip', a, c, 700.4, 702.6, d - 19, d - 12)
    for q in (-880, 880): W.box('walnut', MID + q - 5, MID + q + 5, 345, 790, FAR - 24, DM + 10)
    m = Bag(); m.vine('plaster', 0, 0, 0, 62, 252, 9, 2.0, along=True, roses=True, waves=4); me = m.mesh('scroll', M)
    for k in range(14):
        x = X0 + k * 252 - (X0 + 7 * 252 - 126 - MID + 126 if 0 else 0); mid = abs(x + 126 - MID) < 880; O['scroll%d' % k] = put('scroll%d' % k, me, x=x, h=742, d=(DM if mid else FAR) - 33, layer='wallb' if mid else 'wall')
    for k in range(int((X1 - X0) / 104)):
        x = X0 + 52 + k * 104; d = DM if abs(x - MID) < 880 else FAR
        if abs(x - MID) > 74 and abs(abs(x - MID) - 880) > 40: C.box('dot', x - 3.4, x + 3.4, 657, 661, d - 12.6, d - 9.6)
    done('wall', W, 'wall'); done('wallb', W.b, 'wallb'); done('fire', C, 'fire'); done('fireb', C.b, 'fireb')
    # ---- the rails along the galleries, one piece over and over; round newels where they turn
    R1 = rail_module().mesh('rail', M); NW = Bag(); k0 = 0; STG = Split()
    RUN = O['run'] = []
    def run(x0, x1, h0, d, slope=0.):
        RUN.append((x0, x1, h0, d, slope))
        n = max(1, round((x1 - x0) / 44)); w = (x1 - x0) / n
        for k in range(n): O['r%d_%d_%d' % (x0, h0, k)] = put('r', R1, x=x0 + k * w, h=h0 + slope * k * w, d=d, sc=(w / 44, 1, 1), slope=slope, layer='rail')
    run(MID - 300, MID + 300, G['up'], FR); [newel(NW, MID + q, FR + 1, G['up'], 50, 13) for q in (-300, 300)]
    for sd in (-1, 1):
        a, c = sorted((mir(530, sd), mir(G['out'], sd))); run(a, c, 345, FR); [newel(NW, mir(q, sd), FR + 1, 345, 50, 13) for q in (524, G['out'] - 2)]; newel(NW, mir(292, sd), FR - 11, 180, 54, 14)   # (clear of the marble strip behind it: standing in it, its panels came out black)
        s = (345 - 180) / 220 * sd; a, c = sorted((mir(300, sd), mir(518, sd))); run(a, c, 180 if sd > 0 else 345 - 1, FR + 1, s); s2 = -(G['up'] - 345) / 220 * sd; run(a, c, G['up'] if sd > 0 else 345, G['mid'] + 2, s2)
        a, c = sorted((mir(204, sd), mir(286, sd))); run(a, c, 180, FR + 1); e0, e1 = (EL - 220, EL) if sd < 0 else (ER, ER + 220); run(e0, e1, EH, ED)
    done('newels', NW, 'rail'); O['arc'], O['props'] = bandstand(M, L, STG, done, R1); done('stagefire', STG, 'fire'); done('stagefireb', STG.b, 'fireb')
    # ---- the four gods, each on a drum of green marble
    for i, (nm, x) in enumerate(STATUES):
        b = Bag(); oc = [(1.082, 0), (1.082, 8), (1., 9), (1., 34), (1.06, 35), (1.06, 38), (.96, 39), (.96, 44)]
        b.turn('verde', x, SD, [(25 * r, h) for r, h in oc], 40, smooth=False); b.turn('brass', x, SD, [(26.2, 8), (26.6, 10), (26.2, 12), (25.2, 12)], 40); b.turn('brass', x, SD, [(25.2, 31), (27, 33), (27.4, 36), (26.8, 38.6), (25, 38.8)], 40); done('base%d' % i, b, 'base')
        f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gods', '%s_%s.npz' % (nm, statues))
        if os.path.exists(f):
            z = kit.god(f); b = Bag(); b.v = [z['v'] + np.array([x, SF, SD])]; b.n = len(z['v']); b.f = z['f'].tolist(); b.m = ['clay'] * len(b.f); b.sm = [True] * len(b.f); done('god%d' % i, b, 'god%d' % i)
            if nm == 'lamp' and statues == 'whole' and 'hand' in z:
                hx, hh, hd = z['hand'] + np.array([x, SF, SD]); q, fl = Bag(), Bag(); q.ring('brass', hx, hh - 5, hd, 3, .5, .5, 12); q.turn('bronze', hx, hd, [(.6, 0), (2, 2), (8, 4), (9, 6), (7.6, 7)][::-1] if 0 else [(9.6, -14), (7, -10), (2.4, -7), (.8, -5)], 14, h=hh); q.turn('bronze', hx, hd, [(8, -44), (9.8, -43), (9.8, -40), (8, -39)], 14, h=hh); fl.turn('lamp', hx, hd, [(5.6, -39), (6.6, -28), (5.2, -14)], 12, h=hh)
                for k in range(7): a = k / 7 * TAU; q.tube('bronze', [(hx + math.cos(a) * 7.6, hh - 40, hd + math.sin(a) * 7.6), (hx + math.cos(a) * 8.4, hh - 28, hd + math.sin(a) * 8.4), (hx + math.cos(a) * 7, hh - 14, hd + math.sin(a) * 7)], .7, 5)
                done('lantern', q, 'god%d' % i); done('lanternlit', fl, 'god%d' % i); L.append(('point', (hx, hh - 28, hd - 12), 5, (1., .62, .28), .9))
        L.append(('spot', (x + (70 if x < MID else -70), 420, -40), (-(70 if x < MID else -70) / 330, -1.05, .95), .34, (1., .80, .56), 5.))
    for q in (-120, 120): L.append(('spot', (MID + q, 560, -30), (-q / 900, -1, .72), .5, (1., .78, .52), 9.))
    # ---- the chandeliers over the floor
    cb, cf = chandelier(); mb, mf = cb.mesh('chandelier', M), cf.mesh('chflames', M)
    for r, z in enumerate((150, -470)):
        for k in range(-3, 4):
            x = MID + k * 430; L.append(('point', (x, TALL - 176, z), 30, (1., .70, .40), 15.))
            if r or k: O['ch%d%d' % (r, k)] = put('ch', mb, x=x, h=TALL - 210, d=z, layer='chand%d' % r); put('chf', mf, x=x, h=TALL - 210, d=z, layer='chand%d' % r)   # (none before the great door: who stands at the top of the stair is to be seen)
    # ---- our side of the room: columns, tall windows on the night between them with silk drawn back, silk over; and the two ends of our half
    if near:
        A, AC = Bag(), Bag(); z = NEAR; A.box('walnut', X0, X1, FRZ, 700, z - 4, z + 8); A.box('lacquer', X0, X1, 632, 690, z + 8, z + 10); [A.box('brass', X0, X1, y - t, y, z + 8, z + 13) for y, t in ((FRZ + 4, 4), (700, 5))]; n = 14; w = (X1 - X0) / n
        A.box('walnut', X0, X1, 0, 40, z - 4, z + 6); A.box('brass', X0, X1, 38, 40, z + 4, z + 8); A.box('verde', X0, X1, 0, 13, z + 4, z + 9)
        for k in range(n + 1): column(A, X0 + k * w, z + 10, 0, FRZ, 26, 600 + k, vines=True)
        for k in range(n):
            a, c = X0 + k * w + 26, X0 + (k + 1) * w - 26; A.box('night', a, c, 40, FRZ, z - 2, z); [A.box('brass', a + (c - a) * q - 1.4, a + (c - a) * q + 1.4, 40, FRZ, z - 1, z + 3) for q in (.25, .5, .75)]; [A.box('brass', a, c, y - 1.2, y + 1.2, z - 1, z + 3) for y in (200, 360, 520)]
            for sd, e in ((1, a), (-1, c)):
                q = 26; V = []; hs = np.linspace(0, FRZ, 25)
                for h in hs:
                    t = h / FRZ; wd = 30 + 20 * (abs(t - .34) / .66 if t > .34 else abs(t - .34) / .34 * .6)
                    for i in range(q + 1): u = i / q; V.append((e + sd * u * wd, h, z + 10 + 5 * math.sin(u * 9 * math.pi) * (.5 + .5 * abs(t - .34) * 1.6)))
                A.add(V, [(j * (q + 1) + i, j * (q + 1) + i + 1, (j + 1) * (q + 1) + i + 1, (j + 1) * (q + 1) + i) for j in range(24) for i in range(q)], 'silk', True)
        V = [(x, h, NEAR - q) for q, h in prof for x in (X0, X1)]; A.add(V, [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(len(prof) - 1)], 'plaster', True); A.box('strip', X0, X1, 700.4, 702.6, NEAR + 12, NEAR + 19); done('nearside', A, 'near')
        E = Bag()
        for sd, x in ((-1, X0), (1, X1)):
            u = lambda a, c: tuple(sorted((x + sd * a, x + sd * c))); E.box('walnut', *u(0, 6), 0, 700, NEAR, ED); E.box('verde', *u(-5, 0), 0, 13, NEAR, ED); E.box('mahog', *u(-4, 0), 90, 96, NEAR, ED); E.box('brass', *u(-5, 0), 13, 15, NEAR, ED); E.box('lacquer', *u(-8, 0), FRZ, 700, NEAR, ED); [E.box('brass', *u(-12, 0), y - t, y, NEAR, ED) for y, t in ((FRZ + 4, 4), (700, 5))]
            m = 6; wz = (ED - NEAR) / m
            for k in range(m):
                a, c = NEAR + k * wz + 34, NEAR + (k + 1) * wz - 34; E.box('silk', *u(-2, 0), 112, FRZ - 14, a, c); [E.box('gilt', *u(-4, 0), h0, h1, a, c) for h0, h1 in ((110, 113), (FRZ - 17, FRZ - 14))]; [E.box('gilt', *u(-4, 0), 110, FRZ - 14, q - 1.4, q + 1.4) for q in (a, c)]
                L.append(('area', (x - sd * 16, FRZ - 8, (a + c) / 2), (10, 120), (1., .70, .38), 1.2))
            for k in range(m): column(E, x - sd * 4, NEAR + k * wz + (8 if k == 0 else -8 if k == m else 0), 0, FRZ, 24, 700 + k, vines=False)
            done('end%d' % sd, E, 'endL' if sd < 0 else 'near'); E = Bag(); pn = Bag(); panel(pn, -(wz - 70) / 2, (wz - 70) / 2, 112, FRZ - 14, 0, seed=800, r=1.5); pm = pn.mesh('endpanel', M)
            for k in range(m): O['ep%d%d' % (sd, k)] = put('ep', pm, x=x - sd * 3, d=NEAR + (k + .5) * wz, rot=-sd * math.pi / 2, layer='endL' if sd < 0 else 'near')
    if ceil:
        T2 = Bag(); T2.box('lacquer', X0, X1, TALL + 6, TALL + 8, NEAR, FAR)
        for k in range(-6, 8): x = MID + (k - .5) * 252; T2.box('plaster', x - 17, x + 17, TALL - 12, TALL + 6, NEAR + 60, FAR - 60); [T2.box('gilt', x + q - 1.6, x + q + 1.6, TALL - 14, TALL - 8, NEAR + 60, FAR - 60) for q in (-15, 15)]
        for d in (-1000 + 72, -640, -310, 0, 328): T2.box('plaster', X0, X1, TALL - 12, TALL + 6, d - 15, d + 15); [T2.box('gilt', X0, X1, TALL - 14, TALL - 8, d + q - 1.6, d + q + 1.6) for q in (-13, 13)]
        done('ceiling', T2, 'ceil')
        # (over the galleries, and at the two ends over the low doors: only the films see it. No picture holds it: geo.py gives it its plain colours)
        T3 = Bag(); T3.box('lacquer', MID - 880, MID + 880, TALL + 6, TALL + 8, FAR, DM + 12); [T3.box('plaster', MID + (k - .5) * 252 - 17, MID + (k - .5) * 252 + 17, TALL - 12, TALL + 6, FAR - 60, DM + 10) for k in range(-2, 5)]; T3.box('plaster', MID - 880, MID + 880, TALL - 12, TALL + 6, 452, 482)
        for x, e in ((X0, 1), (X1, -1)):
            a, c = sorted((x, x + e * 4)); T3.box('walnut', a, c, EH, TALL + 6, ED - 4, FAR + 4); u, v = sorted((x + e * 4, x + e * 6)); T3.box('silk', u, v, EH + 60, FRZ - 14, ED + 34, FAR - 34)
            for y, t in ((EH + 58, 3), (FRZ - 11, 3), (FRZ + 6, 5), (700, 5)): T3.box('gilt', *sorted((x + e * 4, x + e * 8)), y - t, y, ED - 4, FAR + 4)
            for d in (ED + 32, FAR - 34): T3.box('gilt', *sorted((x + e * 4, x + e * 8)), EH + 58, FRZ - 14, d - 1.5, d + 1.5)
        for u, v, d in ((MID - 880, MID + 880, DM + 8), (X0, MID - 880, FAR + 2), (MID + 880, X1, FAR + 2)): T3.box('lacquer', u, v, 690, TALL + 8, d, d + 2)   # (over the frieze, up to the coffers)
        for x, w, h in ((2040, 88, 170), (-1140, 70, 154)): T3.box('black', x - w / 2 - 22, x + w / 2 + 22, 0, h + 26, ED + 34, ED + 36)   # (the dark behind the two doors)
        done('fill', T3, 'ceil')
    # the flat page sees far over the room on an upright phone: the ceiling going on up, as a wall of coffers
    U = Bag()
    for (a, c, d) in ((X0 - 60, MID - 880, FAR - 60), (MID + 880, X1 + 60, FAR - 60), (MID - 880, MID + 880, DM - 60)):
        U.box('lacquer', a, c, 790, 1700, d, d + 8)
        for y in (794, 900, 1040, 1200, 1380): U.box('plaster', a, c, y, y + 20, d - 10, d + 2); [U.box('gilt', a, c, y + q - 1.6, y + q + 1.6, d - 13, d - 9) for q in (0, 20)]
        L.append(('area2', ((a + c) / 2, 796, d - 120), (c - a, 30), (1., .70, .42), 9. * (c - a) / 1760))
    for k in range(-6, 8):
        x = MID + (k - .5) * 252; d = (DM if abs(x - MID) < 880 else FAR) - 60; U.box('plaster', x - 13, x + 13, 794, 1700, d - 6, d + 2); [U.box('gilt', x + q - 1.4, x + q + 1.4, 794, 1700, d - 9, d - 5) for q in (-13, 13)]
    done('upper', U, 'upper'); return M, L, O
# ---------- the band's stage ----------
# as in his fourth picture: low, bowed out toward the floor, green marble under walnut under a brass rail (BALL.pit: its height, its bow). Part of its floor is the lift's hatch
BH, BX, BW, BD, BOW = 24, 1030, 278, 312, 60; HOLE = (1000, 1240, 306, 390)
def bow(t, off=0.): return BX - math.cos(t) * (BW + off), BD - math.sin(t) * (BOW + off)
def edge(x): return BD - BOW * math.sqrt(max(0., 1 - ((x - BX) / BW) ** 2))
def skirt(b, mat, off, h0, h1, n=44, lip=None):   # a wall that follows the bow; lip: how far its top goes back
    A = [bow(math.pi * i / n, off) for i in range(n + 1)]; V = [(x, h, d) for x, d in A for h in (h0, h1)]; F = [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(n)]; b.add(V, F, mat, True); b.big += [(mat, [V[k] for k in f]) for f in F]
    if lip: C = [bow(math.pi * i / n, off - lip) for i in range(n + 1)]; V = [(x, h1, d) for P in (A, C) for x, d in P]; b.add(V, [(i, i + 1, n + 2 + i, n + 1 + i) for i in range(n)], mat)
def lyre(b, x, h, d, k=1., mat='gilt'):
    for q in (-1, 1): b.tube(mat, [(x + q * u * k, h + v * k, d) for u, v in ((3, 0), (15, 5), (25, 20), (26, 38), (19, 56), (17, 70), (22, 82), (31, 86), (36, 80), (33, 74), (29, 77))], np.array([3.4, 3.6, 3.4, 3., 2.6, 2.4, 2.4, 2.2, 1.9, 1.4, .8]) * k, 8); b.leaf(mat, (x + q * 20 * k, h + 8 * k, d - 2 * k), math.pi / 2 - q * .9, 22 * k, 10 * k, 3 * k)
    b.tube(mat, [(x - 19 * k, h + 66 * k, d), (x + 19 * k, h + 66 * k, d)], 2. * k, 7); b.turn(mat, x, d, [(12 * k, -8 * k), (13 * k, -5 * k), (6 * k, -2 * k), (5 * k, 2 * k), (8 * k, 6 * k), (3 * k, 9 * k)], 16, h=h); [b.tube('brass', [(x + q * k, h + 7 * k, d), (x + q * k, h + 66 * k, d)], .55 * k, 4) for q in (-9, -5.4, -1.8, 1.8, 5.4, 9)]; b.rose(mat, (x, h + 66 * k, d - 3 * k), 7 * k, 2.4)
def desk(b, x, d, h=BH, w=30):   # a music stand, its back to us
    for a in (.5, 2.6, 4.7): b.tube('brass', [(x, h + 10, d), (x + math.cos(a) * 12, h + .6, d + math.sin(a) * 10)], .8, 5)
    b.tube('brass', [(x, h + 6, d), (x, h + 74, d)], 1., 6); q = w / 2; P = [(x - q, h + 68, d + 1), (x + q, h + 68, d + 1), (x + q, h + 91, d - 5), (x - q, h + 91, d - 5)]; b.add(P + [(a, c, e + 1.4) for a, c, e in P], [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (2, 3, 7, 6), (1, 2, 6, 5), (3, 0, 4, 7)], 'walnut'); b.tube('brass', P, .8, 5, close=True)
    b.add([(x - q + 2, h + 71, d + 3), (x + q - 2, h + 71, d + 3), (x + q - 3, h + 98, d - 5), (x - q + 3, h + 97, d - 5)], [(0, 1, 2, 3)], 'paper'); [b.curl('brass', (x, h + 70, d - .9), math.pi / 2 - s * .4, 5, 1., .7, -s) for s in (-1, 1)]
def harp(b, x, d, h=BH):
    b.turn('gilt', x - 16, d - 6, [(6, 0), (6.4, 3), (4, 6), (3.2, 10), (3., 60), (3.4, 112), (5.4, 116), (3.6, 120), (6.4, 126), (4, 131), (1, 137)], 14, h=h); b.box('gilt', x - 20, x + 24, h, h + 5, d - 11, d + 12); B0, B1 = np.array([x + 20., h + 6, d + 6]), np.array([x + 12., h + 104, d + 12]); b.tube('walnut', [B0, (B0 + B1) / 2 + (2, 0, 1), B1], [8, 6.4, 3.4], 10)
    Nk = [np.array(v, float) for v in ((x - 16, h + 127, d - 6), (x - 9, h + 122, d - 3), (x - 1, h + 113, d + 2), (x + 6, h + 109, d + 7), (x + 12, h + 107, d + 12))]; b.tube('gilt', Nk, [4, 3.4, 3., 3., 4], 9)
    for i in range(15): u = (i + .6) / 15; k = u * 4; j = min(3, int(k)); p = Nk[j] + (Nk[j + 1] - Nk[j]) * (k - j); q = B0 + (B1 - B0) * (.06 + .86 * u); b.tube('brass', [p, q], .34, 4)
def bandstand(M, L, C, put_, R1):
    W, T, G0 = Split(), Bag(), Bag(); x0, x1 = BX - BW, BX + BW; hx0, hx1, hd0, hd1 = HOLE
    skirt(W, 'verde', 6, 0, 8, lip=6); skirt(W, 'walnut', 0, 8, BH - 1); [W.tube('brass', [(x, h, d) for x, d in (bow(math.pi * i / 44, o) for i in range(45))], r, 6) for h, o, r in ((8.6, 5, 1.1), (12.4, .4, .7), (16, .4, .7), (19.6, .4, .7), (BH - .8, 1.2, 1.7))]
    # its boards, left open over the lift
    X = sorted({round(bow(math.pi * i / 44)[0], 2) for i in range(45)} | {float(hx0), float(hx1)}); Q = lambda a, c, p, q, r, s: (W.add([(a, BH, p), (c, BH, q), (c, BH, s), (a, BH, r)], [(0, 1, 2, 3)], 'maple'), W.big.append(('maple', [(a, BH, p), (c, BH, q), (c, BH, s), (a, BH, r)])))
    for a, c in zip(X, X[1:]):
        p, q = edge(a), edge(c)
        if min(p, q) < 300: Q(a, c, min(p, 300), min(q, 300), 300, 300)
        if hx0 <= a and c <= hx1: Q(a, c, 300, 300, hd0, hd0); Q(a, c, hd1, hd1, FR, FR)
        else: Q(a, c, max(p, 300), max(q, 300), FR, FR)
    W.box('maple', MID + 552, MID + 838, BH - 2, BH, FR, 486); W.box('verde', x0 - 2, x0, 0, BH, BD, FR); W.box('walnut', x1, x1 + 2, 0, BH, BD, FR); [W.tube('brass', [(x, h, d) for x, d in (bow(math.pi * i / 44, -9) for i in range(45))], .5, 4) for h in (BH + .1,)]
    # the shaft of it, and the red lamps down there
    W.box('gun', hx0, hx1, -150, BH - 1, hd1, hd1 + 2); W.box('gun', hx0 - 2, hx0, -150, BH - 1, hd0, hd1); W.box('gun', hx1, hx1 + 2, -150, BH - 1, hd0, hd1); W.box('gun', hx0, hx1, -150, BH - 1, hd0 - 2, hd0); W.box('black', hx0, hx1, -152, -150, hd0, hd1)
    for e in ((hx0 - 2, hx1 + 2, hd0 - 2, hd0), (hx0 - 2, hx1 + 2, hd1, hd1 + 2), (hx0 - 2, hx0, hd0, hd1), (hx1, hx1 + 2, hd0, hd1)): W.box('brass', e[0], e[1], BH - 1, BH + .4, e[2], e[3])
    for h in (-6, -34): C.box('red', hx0 + 14, hx1 - 14, h, h + 2.4, hd1 - 1, hd1)
    L.append(('pointn', ((hx0 + hx1) / 2, -30, 350), 14, (1., .16, .10), 2.2)); [W.box('steel', x, x + 5, -150, BH - 2, hd1 - 4, hd1) for x in (hx0 + 5, hx1 - 10)]
    # two steps up to it at its far end
    for h, w in ((8, 30), (16, 16)): W.box('verde', x1, x1 + w, h - 8, h, 326, 372); W.box('brass', x1 + w - 1.6, x1 + w + .6, h - 1.8, h + .2, 326, 372)
    # the lit wall behind it: a gold lyre before a sun of onyx, and lines running out from it
    m = MID + 695; W.box('walnut', m - 129, m + 129, 40, 262, 484, 487); c = 168; W.prism('verde', [(m + math.cos(k / 40 * TAU) * 54, c + math.sin(k / 40 * TAU) * 54) for k in range(40)], 479, 481); W.prism('onyx', [(m + math.cos(k / 40 * TAU) * 65, c + math.sin(k / 40 * TAU) * 65) for k in range(40)], 483, 484.2); [W.tube(q, [(m + math.cos(k / 40 * TAU) * r, c + math.sin(k / 40 * TAU) * r, z) for k in range(40)], t, 6, close=True) for q, r, t, z in (('gilt', 55, 2.4, 479), ('brass', 66, 1.2, 482.6))]
    for k in range(-7, 8):
        if k == 0: continue
        a = math.pi / 2 - k * .205; u, v = math.cos(a), math.sin(a); r1 = min(120 / max(abs(u), 1e-6), (88 if v > 0 else 120) / max(abs(v), 1e-6)) * (1. if k % 2 else .84); W.tube('brass', [(m + u * 70, c + v * 70, 483), (m + u * r1, c + v * r1, 483)], [.8, 1.5], 5)
    for s in (-1, 1):
        for q, r in ((0, 1.1), (9, .8), (18, .6)): W.tube('brass', [(m + s * (118 - q), 52 + q, 483), (m + s * (118 - q), 118 - q, 483), (m + s * (92 - q * .6), 96 - q * .4, 483), (m + s * (66 + q * .3), 116 - q, 483)], r, 5)
    for e in ((m - 126, m + 126, 42, 44), (m - 126, m + 126, 257, 259), (m - 126, m - 124, 42, 259), (m + 124, m + 126, 42, 259)): W.box('brass', *e, 482.6, 484)
    lyre(W, m, 124, 474, 1.02); W.box('nero', m - 30, m + 30, BH, 110, 462, 483); W.box('brass', m - 32, m + 32, 108, 112, 460, 484); W.box('brass', m - 31, m + 31, BH, BH + 5, 461, 484); W.rose('brass', (m, 72, 461), 12, 3); [W.curl('brass', (m + s * 11, 72, 461.4), 0 if s > 0 else math.pi, 8, 1.1, 1.2, s) for s in (-1, 1)]
    for s in (-1, 1): [candle(W, C, m + s * q, 112, 470, H, 2.) for q, H in ((24, 17), (19, 11))]; L.append(('pointn', (m + s * 24, 146, 462), 5, (1., .62, .30), .5))
    # its ceiling, with three lamps let in
    for k in range(-2, 3): W.box('brass', m + k * 56 - 1, m + k * 56 + 1, 284, 286, FR + 12, 484)
    for k in (-1, 0, 1): C.box('dot', m + k * 84 - 4, m + k * 84 + 4, 284.4, 285.6, 442, 450); L.append(('spot', (m + k * 84, 280, 446), (0, -1, -.28 if k else .16), 1.0, (1., .76, .48), 1.3 if k else 2.6))
    # ---- what stands on it before the players (stuff), and the rail (pit)
    n = 13; A = [0.]; P = [bow(math.pi * i / 400, -3.4) for i in range(401)]
    for a, c in zip(P, P[1:]): A.append(A[-1] + math.dist(a, c))
    at = lambda u: P[min(400, int(np.searchsorted(A, u * A[-1])))]; ARC = []
    for k in range(n):
        a, c = at(k / n), at((k + 1) / n); w = math.dist(a, c); put('sr%d' % k, R1, x=a[0], h=BH, d=a[1], rot=math.atan2(c[1] - a[1], c[0] - a[0]), sc=(w / 44, .86, 1), layer='pit'); ARC.append((a[0], a[1], c[0], c[1]))
    for k in range(2): put('sl%d' % k, R1, x=x0 + 3, h=BH, d=BD + k * 44, rot=math.pi / 2, sc=(1, .86, 1), layer='pit')
    ARC += [(x0 + 3, BD, x0 + 3, BD + 88)]
    [newel(T, x, BD, BH, 40, 13) for x in (x0 + 3, x1 - 3)]
    for x, d in ((800, 316), (850, 326), (894, 312)): desk(T, x, d)
    harp(T, 936, 326); T.turn('brass', 828, 273, [(8, 0), (8, 1.4), (1.6, 3), (.9, 8), (.9, 96), (1.6, 98)], 14, h=BH); [T.tube('brass', [(828 + math.cos(k / 20 * TAU) * r, BH + 106 + math.sin(k / 20 * TAU) * r, 273) for k in range(20)], t, 6, close=True) for r, t in ((7.4, 1.3), (4.6, .5))]; T.turn('steel', 828, 273, [(0.2, -3.4), (3.2, -2), (3.2, 2), (.2, 3.4)], 12, h=BH + 106)
    for k in range(9):   # shells along its edge, each with its back to us and a lamp behind it
        x, d = at((k + .5) / 9); d += 7; R = 9.5; F = [(x + math.cos(a) * R * (.62 + .38 * math.sin(a) ** .5 if math.sin(a) > 0 else .62), BH + 1.5 + max(0, math.sin(a)) * R * 1.5, d - 1.2 * math.sin(a)) for a in np.linspace(0, math.pi, 15)]; o = (x, BH + 1.5, d - 2.6); T.add([o] + F, [(0, q + 1, q) for q in range(1, 15)], 'gilt', True); [T.tube('gilt', [(x, BH + 2, d - 3), F[q]], [1.1, .7], 5) for q in range(0, 15, 2)]; T.tube('gilt', F, .8, 5); T.turn('gilt', x, d, [(5, 0), (5, 1.4), (2, 2.4)], 10, h=BH); G0.turn('sign', x, d + 3, [(.2, 2), (3, 3), (3, 6), (.2, 7)], 8, h=BH); L.append(('pointn', (x, BH + 9, d + 7), 3, (1., .68, .36), .20))
    # ---- the hatch, shut
    H = Bag(); s0, s1 = hx0 + .6, hx1 - .6; mm = (s0 + s1) / 2; dd = (hd0 + hd1) / 2
    for a, c in ((s0, mm - .4), (mm + .4, s1)):
        H.box('maple', a, c, BH - 3, BH - .6, hd0 + .6, hd1 - .6)
        for e in ((a, c, hd0 + .6, hd0 + 2.4), (a, c, hd1 - 2.4, hd1 - .6), (a, a + 1.8, hd0, hd1), (c - 1.8, c, hd0, hd1)): H.box('brass', e[0], e[1], BH - .8, BH - .3, e[2] + (.6 if e[2] == hd0 else 0), e[3] - (.6 if e[3] == hd1 else 0))
    for k in range(16): a = (k + .5) / 16 * TAU; u, v = math.cos(a), math.sin(a); r1 = 34 if k % 2 else 26; H.add([(mm + u * 9 - v, BH - .25, dd + v * 9 + u), (mm + u * r1 - v * 1.8, BH - .25, dd + v * r1 + u * 1.8), (mm + u * r1 + v * 1.8, BH - .25, dd + v * r1 - u * 1.8), (mm + u * 9 + v, BH - .25, dd + v * 9 - u)], [(0, 1, 2, 3)], 'brass')
    put_('stage', W, 'wall'); put_('stageb', W.b, 'wallb'); put_('stuff', T, 'stuff'); put_('stufflit', G0, 'stuff'); put_('hatch', H, 'hatch'); return ARC, {'stuff': (T, G0)}
# ---------- the two ways in ----------
def letters(b, s, x, h, d, H=9., W=6.2, gap=3.4, mat='sign', r=.62):   # the house's lettering, bent out of tube
    A = lambda a0, a1, cx, cy, rx, ry, n=9: [(cx + math.cos(a) * rx, cy + math.sin(a) * ry) for a in np.linspace(a0, a1, n)]; P = math.pi
    K = dict(S=[A(.25, 1.5 * P, .5, .74, .5, .26) + A(.5 * P, -.75 * P, .5, .26, .5, .26)[1:]], E=[[(1, 1), (0, 1), (0, 0), (1, 0)], [(0, .5), (.8, .5)]], R=[[(0, 0), (0, 1), (.55, 1)] + A(.5 * P, -.5 * P, .55, .75, .45, .25)[1:] + [(0, .5)], [(.45, .5), (1, 0)]], V=[[(0, 1), (.5, 0), (1, 1)]], I=[[(.5, 0), (.5, 1)]], C=[A(.28 * P, 1.72 * P, .52, .5, .52, .5, 13)])
    w = [W * (.35 if c == 'I' else 1) for c in s]; o = x - (sum(w) + gap * (len(s) - 1)) / 2
    for c, q in zip(s, w):
        for L in K[c]: b.tube(mat, [(o + (u if c != 'I' else .5) * q, h + v * H, d) for u, v in L], r, 6)
        o += q + gap
def portal(W, C, L, x, u, v, h, e0, e1):
    # where he comes in: green marble and brass round the sunburst doors, half a sun of lit onyx over them, a runner out onto the floor
    for a, c in ((e0, u - 33), (v + 33, e1)): W.box('verde', a, c, 0, 13, ED - 5, ED + 6); W.box('walnut', a, c, 13, 96, ED - 2, ED + 6); W.box('mahog', a, c, 90, 96, ED - 6, ED + 4); W.box('brass', a, c, 88.6, 90, ED - 5, ED); W.box('brass', a, c, 13, 15, ED - 5.6, ED)
    for q in (u - 9, v): W.box('plaster', q, q + 9, 0, h + 9, ED - 12, ED + 34); [W.tube('gilt', [(q + o, 2, ED - 12.6), (q + o, h + 7, ED - 12.6)], .8, 5) for o in (2, 7)]
    W.box('plaster', u, v, h, h + 9, ED - 12, ED + 34); [W.tube('gilt', [(u - 7, h + o, ED - 12.6), (v + 7, h + o, ED - 12.6)], .8, 5) for o in (2, 7)]; W.box('brass', u, v, 0, 1.2, ED - 12, ED + 20)
    for s, a in ((-1, u - 33), (1, v + 9)):
        W.box('verde', a, a + 24, 0, 190, ED - 10, ED); W.box('nero', a - 2, a + 26, 0, 17, ED - 14, ED); W.box('brass', a - 2, a + 26, 17, 19, ED - 14, ED); W.box('gilt', a - 2, a + 26, 174, 178, ED - 13, ED); W.box('gilt', a - 3, a + 27, 186, 190, ED - 14, ED); W.rose('gilt', (a + 12, 182, ED - 12), 7, 2.4); [W.box('brass', q, q + 1.6, 19, 174, ED - 11.4, ED - 9.6) for q in (a + 3, a + 19.4)]; W.vine('brass', a + 12, 26, ED - 10.6, 13, 142, 61 + s, .95, roses=False)
    W.box('verde', u - 36, v + 36, 190, 206, ED - 14, ED); [W.box('brass', u - 38, v + 38, y, y + t, ED - 16, ED) for y, t in ((190, 2), (204, 3))]; W.rose('gilt', (x, 198, ED - 15), 8, 3); [(W.curl('gilt', (x + s * 9, 198, ED - 15), 0 if s > 0 else math.pi, 7, 1.1, 1.3, s), W.leaf('gilt', (x + s * 20, 198, ED - 15), 0 if s > 0 else math.pi, 20, 6, 2)) for s in (-1, 1)]
    c, r = 208, 54; arc = lambda r, n=24: [(x + math.cos(math.pi * i / n) * r, c + math.sin(math.pi * i / n) * r) for i in range(n + 1)]; W.prism('onyx', arc(r), ED - 3, ED - 1); W.tube('gilt', [(a, b, ED - 4) for a, b in arc(r)], 3.6, 8); [W.tube('brass', [(a, b, ED - 4) for a, b in arc(q)], t, 6) for q, t in ((r - 7, .8), (15, 1.8))]
    for k in range(11): a = math.pi * (k + .5) / 11; W.prism('brass', [(x + math.cos(a + e) * q, c + math.sin(a + e) * q) for q, e in ((16, -.05), (r - 5, -.026), (r - 5, .026), (16, .05))], ED - 5, ED - 3)
    W.leaf('gilt', (x, c + r - 6, ED - 5), math.pi / 2, 16, 11, 4); L.append(('pointn', (x, c + 22, ED - 40), 16, (1., .66, .34), 1.5)); [sconce(W, C, L, q, 150, ED - 2, .8) for q in (u - 51, v + 51)]
    W.box('carpet', x - 41, x + 41, .1, .9, 22, ED - 12); [W.box('gilt', x + s * 37 - 1.2, x + s * 37 + 1.2, .5, 1.05, 26, ED - 12) for s in (-1, 1)]; W.box('gilt', x - 38, x + 38, .5, 1.05, 25, 27.4); [W.add([(x - 7, 1.05, 46 + 34 * k), (x, 1.05, 36 + 34 * k), (x + 7, 1.05, 46 + 34 * k), (x, 1.05, 56 + 34 * k)], [(0, 1, 2, 3)], 'gilt') for k in range(5)]; [W.box('gilt', x - 40 + 4 * k, x - 38.6 + 4 * k, .1, .6, 16, 22) for k in range(21)]
    for s in (-1, 1): q = x + s * 58; W.turn('brass', q, 184, [(9, 0), (9, 1.6), (5, 3), (1.8, 5), (1.5, 52), (3, 54), (2, 57), (4.4, 62), (3.4, 66), (.3, 68)], 16); W.tube('carpet', [(q, 55, 184), (q + s * 3, 44, 190), (q + s * 5, 40, 194), (q + s * 6, 44, 198), (q + s * 6, 54, 203)], 1.7, 7)
def leafs(s):   # one leaf of his doors: the rays, a long pull, a plate to kick
    b = sunburst(88, 170, 'mahog', 'gilt', .5, 30, half=s); b.box('brass', *(sorted((s * 3, s * 41))), 6, 19, -5.6, -4); b.tube('gilt', [(s * 7.5, y, z) for y, z in ((50, -5), (50, -11), (54, -13), (116, -13), (120, -11), (120, -5))], 1.7, 8); [b.turn('gilt', s * 7.5, -13, [(1.6, -3), (3, 0), (1.6, 3)], 10, h=y) for y in (62, 85, 108)]; return b
def security(W, C, L, x, u, v, h, e0, e1):
    # the service door: steel, let into the walnut. The house has not troubled to hide it
    for a, c in ((e0, u - 17), (v + 17, e1)): wainscot(W, a, c, ED)
    for a in (u - 16, v): W.box('gun', a, a + 16, 0, h + 16, ED - 9, ED + 34); [W.turn('steel', a + q, ED - 9.6, [(.1, -1.6), (1.5, -.8), (1.5, .8), (.1, 1.6)], 8, h=y) for q in (4, 12) for y in range(12, int(h), 20)]
    W.box('gun', u - 16, v + 16, h, h + 16, ED - 9, ED + 34); [W.turn('steel', q, ED - 9.6, [(.1, -1.6), (1.5, -.8), (1.5, .8), (.1, 1.6)], 8, h=h + 11) for q in range(int(u) - 10, int(v) + 12, 15)]
    for e in ((u - 18, u - 16, 0, h + 18), (v + 16, v + 18, 0, h + 18), (u - 18, v + 18, h + 16, h + 18)): W.box('brass', *e, ED - 10, ED)
    W.box('steel', u, v, 0, 1., ED - 9, ED + 20); W.box('cold', u + 6, v - 6, h - 1.6, h, ED - 6, ED - 1); L.append(('spot', (x, h + 6, ED - 26), (0, -1, .22), 1.0, (.74, .90, 1.), 1.3)); L.append(('pointn', (x, 60, ED - 46), 12, (.74, .90, 1.), .5))
    W.box('black', x - 42, x + 42, h + 24, h + 44, ED - 10, ED); [W.box('brass', *e, ED - 11.4, ED - 9.4) for e in ((x - 44, x + 44, h + 43, h + 45.4), (x - 44, x + 44, h + 22.6, h + 25), (x - 44, x - 41.6, h + 23, h + 45), (x + 41.6, x + 44, h + 23, h + 45))]; letters(C, 'SERVICE', x, h + 29.4, ED - 11.4); L.append(('pointn', (x, h + 34, ED - 30), 10, (1., .78, .5), .7))
    # beside it: a reader for a card or a rune, its wires, an eye over it, and the one lamp of the house's own
    p = v + 38; W.box('gun', p - 11, p + 11, 104, 138, ED - 8, ED); [W.box('brass', *e, ED - 9, ED - 7) for e in ((p - 12.4, p + 12.4, 137, 139), (p - 12.4, p + 12.4, 103, 105), (p - 12.4, p - 10.4, 104, 138), (p + 10.4, p + 12.4, 104, 138))]; C.box('red', p - 7, p + 7, 130, 132, ED - 9, ED - 8); [W.tube(m, [(p + math.cos(k / 24 * TAU) * r, 117 + math.sin(k / 24 * TAU) * r, ED - 8.6) for k in range(24)], t, 6, close=True) for m, r, t in (('brass', 7.4, .9), ('steel', 4.4, .6))]; C.turn('red', p, ED - 8.8, [(.1, -1.2), (1.5, 0), (.1, 1.2)], 10, h=117)
    [W.tube('brass', [(p + q, 139, ED - 4), (p + q, 268, ED - 4)], 1.1, 6) for q in (-4, 4)]; [W.box('brass', p - 8, p + 8, y, y + 2.4, ED - 6, ED) for y in (170, 222)]
    k = v + 6; W.box('brass', k - 6, k + 6, 226, 232, ED - 14, ED); W.turn('gun', k, ED - 15, [(7.4, 0), (7.4, 3), (6.8, -3), (4.6, -6.6), (.3, -8)], 16, h=226); C.turn('red', k + 3, ED - 22, [(.1, -1.), (1.1, 0), (.1, 1.)], 8, h=222); sconce(W, C, L, u - 52, 150, ED - 2, .8)
def steel_leaf():
    b = Bag(); b.box('gun', -35, 35, 0, 154, -4, 0); b.box('steel', -31, 31, 16, 66, -5.4, -4); [b.box('gun', -26, 26, y, y + 4, -6.4, -5) for y in (24, 34, 44, 54)]; b.box('steel', -31, 31, 72, 148, -5.4, -4); b.box('brass', -33, 33, 2, 12, -5.6, -4)
    b.box('gun', -24, -7, 84, 142, -7, -5); b.box('cold', -21, -10, 87, 139, -7.4, -6.8); [b.box('gun', q - .4, q + .4, 87, 139, -7.8, -7.2) for q in (-18, -15.5, -13)]; [b.box('gun', -21, -10, y, y + .8, -7.8, -7.2) for y in range(92, 138, 9)]
    # the house's mark, small
    b.turn('brass', 13, -5.6, [(.1, 0), (0.1, 0)], 3) if 0 else None; b.prism('black', [(13 + math.cos(k / 24 * TAU) * 11, 118 + math.sin(k / 24 * TAU) * 11) for k in range(24)], -6.4, -5.2); b.tube('gilt', [(13 + math.cos(k / 24 * TAU) * 11, 118 + math.sin(k / 24 * TAU) * 11, -6.2) for k in range(24)], .9, 6, close=True); [b.box('gilt', 13 + q - 1.7, 13 + q + 1.7, 111, 125, -7.4, -6.2) for q in (-4.2, 4.2)]; b.box('gilt', 9, 17, 116.4, 119.6, -7.4, -6.2)
    b.turn('steel', 26, -7, [(.1, -4.4), (4.4, -4), (4.4, 4), (.1, 4.4)], 14, h=76); b.tube('steel', [(26, 76, -7), (26, 76, -12), (22, 76, -13), (11, 75, -13)], [1.8, 1.8, 1.7, 1.3], 8); [b.tube('steel', [(-34.6, y, -6), (-34.6, y + 15, -6)], 2.6, 8) for y in (16, 72, 128)]; return b
# ---------- what is seen through the two doors as they stand open ----------
WAYS = {'R': (2040, 66, 196, 150), 'L': (-1140, 52, 178, 140)}   # x, half its width, how high, how deep
def ways():
    # a scene of its own (they are lit by themselves): the last few steps from the lobby, walnut and warm, with its lit doors behind; and the house's back way, plain and cold
    bpy.ops.wm.read_factory_settings(use_empty=True); kit.ROOT = None; M = materials(); L = []; O = {'big': []}; D0 = ED + 6
    for k, (x, w, H, D) in WAYS.items():
        b, D1 = Bag(), D0 + D; l, r = x - w, x + w
        if k == 'R':
            b.box('nero', l, r, -2, 0, D0, D1); b.box('walnut', l, r, H, H + 4, D0, D1); b.box('walnut', l, r, 0, H, D1, D1 + 6); b.box('carpet', x - 36, x + 36, 0, .8, D0, D1 - 4); [b.box('gilt', x + s * 33 - 1, x + s * 33 + 1, .5, .95, D0, D1 - 4) for s in (-1, 1)]
            for s in (-1, 1):
                e = x + s * w; q = lambda t: tuple(sorted((e, e - s * t))); b.box('walnut', *sorted((e, e + s * 6)), 0, H, D0, D1); b.box('verde', *q(4), 0, 13, D0, D1); b.box('brass', *q(4.6), 13, 15, D0, D1); b.box('mahog', *q(5), 90, 96, D0, D1); b.box('brass', *q(4), 88.6, 90, D0, D1); b.box('gilt', *q(4), H - 14, H - 11, D0, D1)
                for d in (D0 + 20, D0 + 74, D0 + 128): b.box('plaster', *q(5), 0, H, d - 7, d + 7); [b.box('gilt', *q(6), 0, H, d + t - 1, d + t + 1) for t in (-6, 6)]
                for d in (D0 + 47, D0 + 101): b.box('brass', *q(9), 122, 126, d - 6, d + 6); b.box('lamp', *q(8), 126, 146, d - 4, d + 4); b.box('brass', *q(9), 146, 149, d - 6, d + 6); L.append(('pointn', (e - s * 16, 136, d), 7, (1., .66, .34), .34))
            b.box('plaster', x - 45, x + 45, 0, 172, D1 - 4, D1); [b.tube('gilt', [(x + s * 43, 0, D1 - 5), (x + s * 43, 172, D1 - 5)], 1.4, 6) for s in (-1, 1)]; b.tube('gilt', [(x - 44, 171, D1 - 5), (x + 44, 171, D1 - 5)], 1.6, 6)
            for s in (-1, 1):   # the lobby's doors, lit from behind
                a, c = sorted((x + s * 1, x + s * 40)); b.box('mahog', a, c, 0, 167, D1 - 7, D1 - 3); m = (a + c) / 2; b.box('onyx', a + 7, c - 7, 34, 156, D1 - 8, D1 - 6.6); [b.box('gilt', *z, D1 - 9, D1 - 7) for z in ((a + 5.6, a + 7.4, 32, 158), (c - 7.4, c - 5.6, 32, 158), (a + 5.6, c - 5.6, 32, 34), (a + 5.6, c - 5.6, 156, 158), (m - .7, m + .7, 34, 156))]
                [b.box('gilt', a + 7, c - 7, y, y + 1.2, D1 - 9, D1 - 7.4) for y in (62, 95, 128)]; b.box('brass', a + 3, c - 3, 5, 18, D1 - 8.4, D1 - 7); b.tube('gilt', [(x + s * 4.4, 74, D1 - 8), (x + s * 4.4, 74, D1 - 12), (x + s * 4.4, 112, D1 - 12), (x + s * 4.4, 112, D1 - 8)], 1.2, 6)
            L.append(('pointn', (x, 150, D0 + 60), 14, (1., .70, .40), .5))
        else:
            b.box('gun', l, r, -2, 0, D0, D1); b.box('gun', l, r, H, H + 4, D0, D1); b.box('steel', l, r, 0, H, D1, D1 + 6); [b.box('paper', x + s * 34 - 1.2, x + s * 34 + 1.2, 0, .3, D0, D1) for s in (-1, 1)]
            for s in (-1, 1):
                e = x + s * w; q = lambda t: tuple(sorted((e, e - s * t))); b.box('black', *sorted((e, e + s * 6)), 0, H, D0, D1); b.box('steel', *q(2), 0, 84, D0, D1); b.box('gun', *q(1.4), 88, H, D0, D1); b.box('gun', *q(4), 82, 88, D0, D1); b.box('gun', *q(4), 0, 9, D0, D1)
                for d in (D0 + 24, D0 + 70, D0 + 116): b.box('gun', *q(6), 0, H, d - 3, d + 3)
                for h, t in ((150, 2.6), (142, 1.7), (136, 1.7)) if s < 0 else ((156, 3.4),): b.tube('steel', [(e - s * 7, h, D0), (e - s * 7, h, D1)], t, 8)
            b.box('cold', x - 5, x + 5, H - 5, H - 3, D0 + 10, D1 - 12); [b.box('steel', x + s * 7 - 1.6, x + s * 7 + 1.6, H - 6, H, D0 + 6, D1 - 8) for s in (-1, 1)]; [L.append(('pointn', (x, H - 14, D0 + d), 10, (.78, .90, 1.), .30)) for d in (30, 76, 118)]
            b.box('gun', x - 39, x + 39, 0, 158, D1 - 5, D1); b.box('steel', x - 34, x + 34, 0, 153, D1 - 7, D1 - 4); [b.box('gun', x - 28, x + 28, y, y + 4, D1 - 8, D1 - 6) for y in (24, 34, 44, 54)]; b.box('gun', x - 14, x + 14, 104, 138, D1 - 8.4, D1 - 6); b.box('cold', x - 11, x + 11, 107, 135, D1 - 9, D1 - 8); b.tube('steel', [(x + 24, 76, D1 - 8), (x + 24, 76, D1 - 13), (x + 10, 75, D1 - 13)], 1.7, 8)
            b.box('gun', x - 9, x + 9, 161, 169, D1 - 7, D1); b.box('red', x - 6, x + 6, 163, 167, D1 - 8, D1 - 6); L.append(('pointn', (x, 160, D1 - 18), 5, (1., .12, .08), .25))
        n = 'way' + k; O[n] = put(n, b.mesh(n, M), layer=n); O['big'].append((n, n, (0, 0, 0), b.big))
    return M, L, O
def lights(L, gain=1.):
    for i, l in enumerate(L):
        k = l[0]; D = bpy.data.lights.new('l%d' % i, {'point': 'POINT', 'pointn': 'POINT', 'spot': 'SPOT', 'area': 'AREA', 'area2': 'AREA'}[k]); o = bpy.data.objects.new('l%d' % i, D); bpy.context.scene.collection.objects.link(o); x, h, d = l[1]; o.location = ((x + .2 * d) * S, d * S, h * S)
        if k[:5] == 'point': D.shadow_soft_size = l[2] * S; D.color = l[3]; D.energy = l[4] * 14 * gain
        elif k == 'spot':
            from mathutils import Vector; v = Vector((l[2][0] + .2 * l[2][2], l[2][2], l[2][1])).normalized(); o.rotation_euler = v.to_track_quat('-Z', 'Y').to_euler(); D.spot_size = l[3] * 1.6; D.spot_blend = .8; D.color = l[4]; D.energy = l[5] * 14 * gain; D.shadow_soft_size = .06
        elif k == 'area2': D.shape = 'RECTANGLE'; D.size, D.size_y = l[2][0] * S, l[2][1] * S; D.color = l[3]; D.energy = l[4] * 14 * gain; o.rotation_euler = (math.radians(118), 0, 0)
        else: D.shape = 'RECTANGLE'; D.size, D.size_y = l[2][0] * S, l[2][1] * S; D.color = l[3]; D.energy = l[4] * 14 * gain
        o.visible_camera = False; o.visible_glossy = k[:4] != 'area' and k != 'pointn'   # (pointn: a light that does not hang in the floor as a white ball)
