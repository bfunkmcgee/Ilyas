# extras.py: what comes and goes in the room, each a picture of its own: the band's lift, the floor where a warrior came down, and what everybody left behind them.
import math, numpy as np, bpy
from kit import *
def lift(M):
    # as it is all the way up: its floor at h 0 of its own (the page and the films say how high it stands)
    b, c = Bag(), Bag(); x0, x1, d0, d1 = 1003, 1237, 308, 386; b.box('iron', x0, x1, -8, 0, d0, d1); c.box('redlamp', x0, x1, -6.4, -3, d0 - .6, d0); b.box('brass', x0, x1, -2.4, 0, d0 - 1.4, d0 + .4); o = 120
    for x in (x0 + 4, x1 - 34):   # two stacks of speakers
        for y, h in ((0, 45), (46, 45)):
            b.box('black', x, x + 30, y, y + h, d1 - 26, d1 - 2); b.box('iron', x + 1.4, x + 28.6, y + 1.4, y + h - 1.4, d1 - 26.8, d1 - 26); cx, cy = x + 15, y + h / 2 - 1
            for r, t in ((12.4, 1.2), (9.4, .7)): b.tube('bronze' if r > 11 else 'black', [(cx + math.cos(k / 24 * TAU) * r, cy + math.sin(k / 24 * TAU) * r, d1 - 27.2) for k in range(24)], t, 6, close=True)
            b.turn('black', 0, 0, [(0, 0)], 3) if 0 else None; n = 20; b.add([(cx, cy, d1 - 26.9)] + [(cx + math.cos(k / n * TAU) * 9, cy + math.sin(k / n * TAU) * 9, d1 - 27.6) for k in range(n)], [(0, 1 + k, 1 + (k + 1) % n) for k in range(n)], 'black', True); b.tube('iron', [(cx + math.cos(k / 12 * TAU) * 3, cy + math.sin(k / 12 * TAU) * 3, d1 - 27.8) for k in range(12)], 1.2, 6, close=True)
        b.tube('brass', [(x, 91.5, d1 - 26), (x + 30, 91.5, d1 - 26)], .7, 5)
    b0, c0 = b, c; b, c = Bag(), Bag()   # (from here: what is played, before those who stand behind it)
    def drum(x, y, d, r, h):
        x += o; b.turn('redshell', x, d, [(r, 0), (r, h)], 24, h=y); b.turn('skin', x, d, [(r * .97, h), (r * .2, h + .3)], 24, h=y); [b.turn('brass', x, d, [(r, q), (r + .9, q + .3), (r + .9, q + 1.5), (r, q + 1.8)], 24, h=y) for q in (0, h - 1.6)]; [b.tube('brass', [(x + math.cos(a) * (r + .7), y + 1, d + math.sin(a) * (r + .7)), (x + math.cos(a) * (r + .7), y + h - 1, d + math.sin(a) * (r + .7))], .35, 4) for a in np.linspace(0, TAU, 9)[:-1]]
    kx = 1000 + o; n = 28   # the big one, on its side, its skin to us
    for r, e, f, m in ((17, 330, 348, 'redshell'),): b.add([(kx + math.cos(k / n * TAU) * r, 18 + math.sin(k / n * TAU) * r, z) for z in (e, f) for k in range(n)], [(k, (k + 1) % n, n + (k + 1) % n, n + k) for k in range(n)], m, True)
    b.add([(kx + math.cos(k / n * TAU) * 16.6, 18 + math.sin(k / n * TAU) * 16.6, 330.6) for k in range(n)], [tuple(range(n))], 'skin'); [b.tube('brass', [(kx + math.cos(k / n * TAU) * 17.2, 18 + math.sin(k / n * TAU) * 17.2, z) for k in range(n)], .9, 6, close=True) for z in (330, 348)]
    drum(980, 26, 352, 9, 9); drum(1022, 22, 352, 11, 13); drum(988, 40, 342, 7.4, 7); drum(1011, 40, 342, 8, 7); drum(968, 34, 340, 8.4, 6)
    for x, y, d, r in ((962, 56, 350, 11), (1038, 60, 352, 13), (1000, 66, 360, 12)): x += o; b.tube('iron', [(x, 0, d), (x, y, d)], .7, 5); b.turn('brass', x, d, [(r, 0), (r * .3, 1.4), (1, 2.6), (.4, 3.4)], 24, h=y); [b.tube('iron', [(x, 8, d), (x + q, 0, d - 3)], .5, 4) for q in (-7, 7)]
    a = 1062 + o; b.box('black', a, a + 50, 0, 46, 322, 340); b.box('brass', a, a + 50, 44, 46, 321, 322); b.box('iron', a - 2, a + 52, 46, 50, 319, 342)
    for x in (a + 12, a + 38): b.turn('black', x, 330, [(9, 0), (9, 1.4), (.6, 1.5)], 28, h=50); b.turn('gilt', x, 330, [(3, 1.5), (.4, 1.8)], 16, h=50); b.tube('brass', [(x + 8, 54, 337), (x + 5, 53, 332)], .6, 5)
    for k in range(5): c.box('redlamp' if k % 2 else 'lamp', a + 8 + k * 8, a + 11 + k * 8, 28, 30, 321.2, 322)
    return (b0, c0), (b, c)
def crack(b, x, d, seed):
    g = np.random.default_rng(seed); n = 17; A = np.sort((np.arange(n) + g.uniform(-.3, .3, n)) / n * TAU); b.add([(x + math.cos(a) * r, .34, d + math.sin(a) * r) for a, r in zip(np.linspace(0, TAU, 21)[:-1], g.uniform(13, 19, 20))], [tuple(range(20))], 'black')
    for ring, (r0, r1) in enumerate(((9, 26), (25, 45), (44, 66))):   # slabs lifted out of the floor, steepest near the middle
        for i in range(n):
            if ring == 2 and g.random() < .45: continue
            a0, a1 = A[i] + (.13 if ring == 1 else 0), A[(i + 1) % n] + (TAU if i == n - 1 else 0) + (.13 if ring == 1 else 0); m = (a0 + a1) / 2; q = g.uniform(.86, .98); lo = -g.uniform(2, 5) if ring == 0 else .4; hi = [g.uniform(5, 10), g.uniform(1.5, 5), g.uniform(.6, 1.8)][ring]; P = []
            for a, r, y in ((a0, r0, lo), (a1, r0, lo), (a1, r1 * g.uniform(.86, 1.05), hi), (a0, r1 * g.uniform(.86, 1.05), hi)): e = m + (a - m) * q; P.append((x + math.cos(e) * r, y, d + math.sin(e) * r))
            b.add(P + [(p[0], p[1] - 5, p[2]) for p in P], [(3, 2, 1, 0), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], 'floor')
    for i in range(15):                                                # and lines running out from there
        a = i / 15 * TAU + g.uniform(-.15, .15); p = np.array([x + math.cos(a) * 30, d + math.sin(a) * 30]); L = [p]; [L.append(L[-1] + np.array([math.cos(a + g.uniform(-.5, .5)), math.sin(a + g.uniform(-.5, .5))]) * g.uniform(9, 21)) for _ in range(5)]; w = np.linspace(1.9, .15, 6); l, r = [], []
        for k in range(6): t = L[min(k + 1, 5)] - L[max(k - 1, 0)]; t = np.array([-t[1], t[0]]) / (np.linalg.norm(t) + 1e-9); l.append(L[k] + t * w[k]); r.append(L[k] - t * w[k])
        V = [(q[0], .42, q[1]) for q in l + r]; b.add(V, [(k, k + 1, k + 7, k + 6) for k in range(5)], 'black')
    for i in range(26): a, r, s = g.uniform(0, TAU), g.uniform(20, 84), g.uniform(1, 3.4); X, Z = x + math.cos(a) * r, d + math.sin(a) * r; e = g.uniform(0, TAU, 4); b.add([(X + math.cos(t) * s, .3, Z + math.sin(t) * s) for t in np.sort(e)] + [(X, s * 1.2, Z)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], 'floor')
def litter(b, L):
    # masks, glasses, a fan, a glove: L gets where each lies on the sheet (x, d), every one 60 apart
    def mask(x, d, col, gem, turn=0.):
        P = lambda u, v: (x + (u * math.cos(turn) - v * math.sin(turn)) * 9.6, 1.1 + 2.6 * (1 - u * u) + .5 * v, d + (u * math.sin(turn) + v * math.cos(turn)) * 8.6); top = lambda u: .44 + .20 * abs(u) ** 1.5 + .12 * math.cos(u * 6.2); bot = lambda u: -.50 + .32 * u * u + .30 * math.exp(-(u / .16) ** 2); n = 48; m = 12; V, F = [], []
        for i in range(n + 1):
            u = -1 + 2 * i / n
            for j in range(m + 1): v = bot(u) + (top(u) - bot(u)) * j / m; V.append(P(u, v))
        hole = lambda u, v: ((abs(u) - .45) / .24) ** 2 + ((v - .03 - .10 * (abs(u) - .45)) / .15) ** 2 < 1
        for i in range(n):
            for j in range(m):
                u = -1 + 2 * (i + .5) / n; v = bot(u) + (top(u) - bot(u)) * (j + .5) / m
                if not hole(u, v): F.append((i * (m + 1) + j, (i + 1) * (m + 1) + j, (i + 1) * (m + 1) + j + 1, i * (m + 1) + j + 1))
        b.add(V, F, col, True); b.tube('brass', [P(-1 + 2 * i / n, top(-1 + 2 * i / n)) for i in range(n + 1)], .34, 5); b.tube('brass', [P(-1 + 2 * i / n, bot(-1 + 2 * i / n)) for i in range(n + 1)], .34, 5)
        for s in (-1, 1): b.tube('brass', [P(s * .45 + .26 * math.cos(t), .03 + .17 * math.sin(t)) for t in np.linspace(0, TAU, 21)[:-1]], .28, 5, close=True); b.tube(gem, [P(s, .2), (P(s, .2)[0] + s * 6, .5, P(s, .2)[2] + 5), (P(s, .2)[0] + s * 13, .4, P(s, .2)[2] - 2)], .3, 4)
        for u in (-.5, 0, .5): b.rose('brass', (P(u, .52)[0], P(u, .52)[1] + .6, P(u, .52)[2]), 1.4, .4)
    def glass(x, d, a, broken=False):
        Q = [(0, 3.6), (.6, 3.6), (1.2, .5), (9, .4), (10, 1.4), (12, 2.4), (16, 3.1), (21, 3.0), (24, 2.7)][:7 if broken else 9]; c, s = math.cos(a), math.sin(a); n = 18; V = [(x + c * t - s * math.cos(k / n * TAU) * r, 3.2 * (1 - .05 * t / 24) + math.sin(k / n * TAU) * r, d + s * t + c * math.cos(k / n * TAU) * r) for t, r in Q for k in range(n)]; b.add(V, [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(len(Q) - 1) for k in range(n)], 'glass', True)
        b.add([(x + c * 26 + 8 * math.cos(t) * (1 + .3 * math.sin(3 * t)), .12, d + s * 26 + 4 * math.sin(t)) for t in np.linspace(0, TAU, 25)[:-1]], [tuple(range(24))], 'wine')
        if broken: g = np.random.default_rng(4); [b.add([(x + c * 22 + p[0], .3 + p[2], d + s * 22 + p[1]) for p in g.uniform(-1, 1, (3, 3)) * (3.4, 2.6, .8) + (*g.uniform(-8, 8, 2), .8)], [(0, 1, 2)], 'glass') for _ in range(9)]
    def fan(x, d, col):
        n = 13; R = 17
        for k in range(n):
            a0, a1 = math.pi * (.12 + .76 * k / n), math.pi * (.12 + .76 * (k + 1) / n); m = (a0 + a1) / 2; b.add([(x + math.cos(a0) * 6, .4, d + math.sin(a0) * 6), (x + math.cos(m) * 6, 1.5, d + math.sin(m) * 6), (x + math.cos(a1) * 6, .4, d + math.sin(a1) * 6), (x + math.cos(a1) * R, .5, d + math.sin(a1) * R), (x + math.cos(m) * R, 2.2, d + math.sin(m) * R), (x + math.cos(a0) * R, .5, d + math.sin(a0) * R)], [(0, 1, 4, 5), (1, 2, 3, 4)], col); b.tube('brass', [(x, .8, d), (x + math.cos(a0) * R, 1.1, d + math.sin(a0) * R)], .32, 4)
    kinds = [lambda x, d: mask(x, d, 'brass', 'redshell', .3), lambda x, d: mask(x, d, 'violet', 'violet', -.5), lambda x, d: mask(x, d, 'verde', 'brass', 2.7), lambda x, d: glass(x - 8, d - 2, .35), lambda x, d: glass(x - 8, d + 2, -.4, True), lambda x, d: fan(x, d - 9, 'redshell'), lambda x, d: fan(x, d - 9, 'silk'), lambda x, d: mask(x, d, 'nero', 'brass', -.1)]
    for i, k in enumerate(kinds): k(L[0] + i * 60, L[1])
def stuffs(M):
    def plain(name, c, **k): m, t, b = nodes(name); sett(b, N(t), col=c, **k); M[name] = m; return b
    plain('redshell', (.22, .012, .012), rough=.18, coat=.8, coatr=.05); plain('skin', (.52, .46, .36), rough=.6); plain('violet', (.13, .05, .24), rough=.3, coat=.6); plain('wine', (.10, .055, .012), rough=.03); b = plain('glass', (.95, .93, .86), rough=.02, ior=1.45); b.inputs['Transmission Weight'].default_value = .86; plain('redlamp', (0, 0, 0), emit=(1., .10, .06), es=9.)
