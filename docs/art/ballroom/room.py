# room.py: the Hallowell ballroom, built at the game's own measures (BALL, sk_ballroom.js) and dressed from his four pictures (README.md). build(...) puts all of it in the scene.
import bpy, math, sys, os, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import kit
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
    b.box('verde', x - r - 9, x + r + 9, h0, h0 + 16, d - r - 9, d + r + 9); b.turn('brass', x, d, [(r + 7, 16), (r + 8, 20), (r + 7, 24), (r + 2, 27), (r + 1, 30), (r + 5, 34), (r + 5, 38), (r + 1, 42), (r, 45)], 40, h=h0)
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
    bpy.ops.wm.read_factory_settings(use_empty=True); kit.ROOT = None; M = materials(); L = []; O = {}
    BIG = O['big'] = []
    def done(name, b, layer, **k):
        o = O[name] = put(name, b.mesh(name, M), layer=layer, **k); BIG.append((layer, name, (k.get('x', 0), k.get('h', 0), k.get('d', 0)), b.big)); return o
    F = Bag()   # ---- the floor: tiles two metres wide, brass let in between them, a sun in the middle where they dance
    F.add([(X0, 0, NEAR), (X1 + 90, 0, NEAR), (X1 + 90, 0, FAR + 130), (X0, 0, FAR + 130)], [(0, 1, 2, 3)], 'floor'); T = 172; ln = Bag(); bd = 17
    xs = [MID + T * (k + .5) for k in range(-11, 11)]; ds = [70 + T * k for k in range(-7, 3)]
    for x in xs: F.box('floor2', x - bd, x + bd, -.5, .06, NEAR, FAR + 2); ln.box('brass', x - bd - 1.1, x - bd + 1.1, -.5, .14, NEAR, FAR + 2); ln.box('brass', x + bd - 1.1, x + bd + 1.1, -.5, .14, NEAR, FAR + 2)
    for d in ds: F.box('floor2', X0, X1, -.5, .05, d - bd, d + bd); ln.box('brass', X0, X1, -.5, .13, d - bd - 1.1, d - bd + 1.1); ln.box('brass', X0, X1, -.5, .13, d + bd - 1.1, d + bd + 1.1)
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
        W.box('mahog', *X(196, 302), 0, 170, FR - 1, FR + 6); W.box('verde', *X(196, 302), 0, 12, FR - 6, FR); W.box('honey', *X(236, 288), 24, 134, FR - 3, FR); W.tube('brass', [(mir(u, sd), y, FR - 3.4) for u, y in ((236, 24), (288, 24), (288, 134), (236, 134))], 1.5, 5, close=True); W.vine('brass', mir(262, sd), 30, FR - 3, 40, 96, 55, 1., waves=2); W.box('walnut', *X(200, 302), 150, 180, FR - 5, FR + 2); [W.box('brass', *X(200, 302), y - t, y, FR - 7, FR - 4) for y, t in ((180, 3), (152, 2.2))]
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
        for e in ((566, 640), (652, 738), (750, 824)):
            W.box('onyx' if e[0] == 652 else 'walnut', *X(e[0], e[1]), 40, 262, 484, 487)
            for q in ((e[0], e[0] + 2, 40, 262), (e[1] - 2, e[1], 40, 262), (e[0], e[1], 40, 42), (e[0], e[1], 260, 262)): W.box('brass', *X(q[0], q[1]), q[2], q[3], 481.5, 484.4)
            if e[0] != 652: W.vine('brass', mir((e[0] + e[1]) / 2, sd), 50, 484, 50, 200, 41 + e[0], 1.1, waves=3)
        for q in (674, 695, 716): W.box('brass', *X(q - .6, q + .6), 42, 260, 482.6, 484)
        W.vine('brass', mir(849, sd), 20, FR - 2, 16, 270, 61, .9, roses=False); L.append(('area', (mir(695, sd), 278, 440), (200, 40), (1., .66, .34), 5.)); 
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
        for (a, c) in ((e0, u - 9), (v + 9, e1)): wainscot(W, a, c, ED); W.box('walnut', a, c, 90, EH, ED, ED + 6)
        W.box('walnut', u - 9, v + 9, D['h'] + 9, EH, ED, ED + 6); W.box('black', u - 9, v + 9, 0, D['h'] + 9, ED + 34, ED + 36); W.box('walnut', e0, e1, EH - 30, EH, ED - 7, ED + 8); W.box('nero', e0, e1, EH - 6, EH, ED - 4, FAR + 2)
        for y, t in ((EH, 3), (EH - 30, 2.2)): W.box('brass', e0, e1, y - t, y, ED - 9, ED - 6)
        ex = EL if sd < 0 else ER; W.box('walnut', *sorted((ex, ex - sd * -7 if 0 else ex + sd * 8)), 0, EH, ED, FAR); W.box('silk', e0, e1, EH, FRZ, FAR, FAR + 6); panel(W, *(sorted((ex + sd * 24, ex + sd * 200))), EH + 20, FRZ - 14, FAR, seed=500 + sd, r=1.5); W.box('walnut', e0, e1, EH, EH + 12, FAR - 5, FAR)
        t = 'brass' if sd > 0 else 'walnut'; W.box(t, u - 9, u, 0, D['h'] + 9, ED - 8, ED + 34); W.box(t, v, v + 9, 0, D['h'] + 9, ED - 8, ED + 34); W.box(t, u - 9, v + 9, D['h'], D['h'] + 9, ED - 8, ED + 34)
        if sd > 0:
            W.box('brass', u - 16, u - 11, 0, D['h'] + 22, ED - 6, ED); W.box('brass', v + 11, v + 16, 0, D['h'] + 22, ED - 6, ED); W.box('brass', u - 16, v + 16, D['h'] + 17, D['h'] + 22, ED - 6, ED); [done('doorL%d' % (q > 0), sunburst(88, 170, 'mahog', 'brass', .5, 30, half=q), 'doorL', x=D['x'], d=ED + 6) for q in (-1, 1)]
            sconce(W, C, L, u - 44, 150, ED - 2, .7); sconce(W, C, L, v + 44, 150, ED - 2, .7)
        else:       # the service door: plain, of the wall's own wood
            q = Bag(); q.box('walnut', -35, 35, 0, 154, -3, 0); q.box('mahog', -26, 26, 14, 66, -4.4, -3); q.box('mahog', -26, 26, 78, 142, -4.4, -3); q.turn('brass', 26, -6, [(.2, 0), (2.6, 1), (2.6, 4), (.2, 5)], 10, h=70); done('doorS', q, 'doorS', x=D['x'], d=ED + 4); sconce(W, C, L, v + 40, 150, ED - 2, .8)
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
    R1 = rail_module().mesh('rail', M); NW = Bag(); k0 = 0
    RUN = O['run'] = []
    def run(x0, x1, h0, d, slope=0.):
        RUN.append((x0, x1, h0, d, slope))
        n = max(1, round((x1 - x0) / 44)); w = (x1 - x0) / n
        for k in range(n): O['r%d_%d_%d' % (x0, h0, k)] = put('r', R1, x=x0 + k * w, h=h0 + slope * k * w, d=d, sc=(w / 44, 1, 1), slope=slope, layer='rail')
    run(MID - 300, MID + 300, G['up'], FR); [newel(NW, MID + q, FR + 1, G['up'], 50, 13) for q in (-300, 300)]
    for sd in (-1, 1):
        a, c = sorted((mir(530, sd), mir(G['out'], sd))); run(a, c, 345, FR); [newel(NW, mir(q, sd), FR + 1, 345, 50, 13) for q in (524, G['out'] - 2)]; newel(NW, mir(292, sd), FR + 1, 180, 54, 14)
        s = (345 - 180) / 220 * sd; a, c = sorted((mir(300, sd), mir(518, sd))); run(a, c, 180 if sd > 0 else 345 - 1, FR + 1, s); s2 = -(G['up'] - 345) / 220 * sd; run(a, c, G['up'] if sd > 0 else 345, G['mid'] + 2, s2)
        a, c = sorted((mir(204, sd), mir(286, sd))); run(a, c, 180, FR + 1); e0, e1 = (EL - 220, EL) if sd < 0 else (ER, ER + 220); run(e0, e1, EH, ED)
    done('newels', NW, 'rail'); K = Bag(); K.box('verde', 756, 1304, 0, 12, 294, 306); K.box('brass', 756, 1304, 11, 13.4, 292, 308); K.box('black', 1000, 1240, .1, .5, 306, 388); K.box('floor2', 762, 1298, .05, .3, 306, 398)
    for x in (760, 1030, 1300): newel(K, x, 300, 0, 40, 14)
    done('kerb', K, 'pit'); [put('pr%d' % k, R1, x=767 + k * 43.8, h=7, d=300, sc=(43.8 / 44, .74, 1), layer='pit') for k in range(6)]; [put('pq%d' % k, R1, x=1037 + k * 42.7, h=7, d=300, sc=(42.7 / 44, .74, 1), layer='pit') for k in range(6)]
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
            for k in range(m + 1): column(E, x - sd * 4, NEAR + k * wz + (8 if k == 0 else -8 if k == m else 0), 0, FRZ, 24, 700 + k, vines=False)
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
def lights(L, gain=1.):
    for i, l in enumerate(L):
        k = l[0]; D = bpy.data.lights.new('l%d' % i, {'point': 'POINT', 'spot': 'SPOT', 'area': 'AREA', 'area2': 'AREA'}[k]); o = bpy.data.objects.new('l%d' % i, D); bpy.context.scene.collection.objects.link(o); x, h, d = l[1]; o.location = ((x + .2 * d) * S, d * S, h * S)
        if k == 'point': D.shadow_soft_size = l[2] * S; D.color = l[3]; D.energy = l[4] * 14 * gain
        elif k == 'spot':
            from mathutils import Vector; v = Vector((l[2][0] + .2 * l[2][2], l[2][2], l[2][1])).normalized(); o.rotation_euler = v.to_track_quat('-Z', 'Y').to_euler(); D.spot_size = l[3] * 1.6; D.spot_blend = .8; D.color = l[4]; D.energy = l[5] * 14 * gain; D.shadow_soft_size = .06
        elif k == 'area2': D.shape = 'RECTANGLE'; D.size, D.size_y = l[2][0] * S, l[2][1] * S; D.color = l[3]; D.energy = l[4] * 14 * gain; o.rotation_euler = (math.radians(118), 0, 0)
        else: D.shape = 'RECTANGLE'; D.size, D.size_y = l[2][0] * S, l[2][1] * S; D.color = l[3]; D.energy = l[4] * 14 * gain
        o.visible_camera = False; o.visible_glossy = k[:4] != 'area'
