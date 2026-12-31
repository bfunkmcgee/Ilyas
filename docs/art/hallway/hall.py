# hall.py: the service hallway behind the ballroom, at the game's own measures (WING, sk_ballroom.js), dressed from his three pictures of 31 December 2026 (docs/art/README.md, "The hallway").
# x along the wall, h up, d into the room; the page's view leans it. The kit and the camera are the ballroom's (docs/art/ballroom).
import sys, os, math, bpy, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '..', 'ballroom'))
import kit; from kit import Bag, put, S, N, nodes, sett, TAU
TEX = os.environ.get('TEX', '/tmp/hallway-tex')
FAR, TOP, X1 = 206, 252, 1040
COVER = [(168, 16, 96), (372, 84, 170), (452, 14, 84), (560, 78, 168)]; CW, CH = 30, 84   # (WING.cover; the slab's thickness and height, DIV_MAT.concrete)
DOOR = (826, 70, 154); GLASS = (722, 34, 54, 214); LAMPS = [104, 240, 376, 512, 636, 840, 990]; PART = -14
def mats():
    M = kit.materials()
    def photo(name, f, col, rough, metal, k=2.6, dark=.0, coat=0., bump=.0):
        m, t, b = nodes(name); n = N(t); im = bpy.data.images.load(os.path.join(TEX, f)); im.colorspace_settings.name = 'Non-Color'; w, h = im.size; q = n.n('SeparateXYZ', {'Vector': n.P}).outputs
        u = n.math('MULTIPLY', n.math('ADD', q[0], q[1]), 100 * k / w); v = n.math('MULTIPLY', n.math('ADD', q[2], q[1]), 100 * k / h); g = t.nodes.new('ShaderNodeTexImage'); g.image = im; t.links.new(n.n('CombineXYZ', {'X': u, 'Y': v}).outputs[0], g.inputs[0])
        big = n.ramp(n.noise(n.P, 1.1, 4, .6), [(.3, (.80,) * 3), (.7, (1.12,) * 3)]); c = n.n('Mix', data_type='RGBA', blend_type='MULTIPLY'); n.link(1., c.inputs[0]); n.link(g.outputs[0], c.inputs[6]); n.link(tuple(2 * v for v in col), c.inputs[7]); e = n.n('Mix', data_type='RGBA', blend_type='MULTIPLY'); n.link(1., e.inputs[0]); n.link(c.outputs[2], e.inputs[6]); n.link(big, e.inputs[7])
        r = n.math('MULTIPLY', n.math('SUBTRACT', 1.55, g.outputs[0]), rough); sett(b, n, col=e.outputs[2], rough=r, metal=metal, coat=coat, coatr=.2)
        if bump: sett(b, n, normal=n.bump(g.outputs[0], bump, .003))
        M[name] = m
    photo('plate', 'brush.png', (.222, .232, .188), .38, .62, bump=.12); photo('worn', 'worn.png', (.168, .172, .134), .42, .55, bump=.10); photo('leaf', 'door.png', (.100, .124, .092), .36, .38, bump=.18); photo('armor', 'worn.png', (.158, .162, .134), .34, .70, bump=.10)
    photo('deck', 'worn.png', (.040, .047, .040), .25, .15, k=1.1, coat=.28); photo('mat', 'brush.png', (.032, .039, .033), .30, .10, k=1.6, coat=.25)
    def glow(name, c, st): m, t, b = nodes(name); n = N(t); sett(b, n, col=(0, 0, 0), emit=c, es=st, spec=0); M[name] = m
    glow('seam', (1., .42, .08), .30); glow('seam2', (1., .44, .09), .95); glow('tube', (.88, 1., .90), 7.); glow('bulk', (1., .70, .34), 4.2); glow('led', (1., .10, .05), 5.); glow('ledg', (.25, 1., .45), 2.5); glow('scr', (.16, .42, .55), .55)
    def pic(name, f, x0, h0, w, h, st, tint=(1, 1, 1)):
        m, t, b = nodes(name); n = N(t); q = n.n('SeparateXYZ', {'Vector': n.P}).outputs; g = t.nodes.new('ShaderNodeTexImage'); g.image = bpy.data.images.load(os.path.join(TEX, f)); g.extension = 'EXTEND'
        t.links.new(n.n('CombineXYZ', {'X': n.math('DIVIDE', n.math('SUBTRACT', q[0], x0 * S), w * S), 'Y': n.math('DIVIDE', n.math('SUBTRACT', q[2], h0 * S), h * S)}).outputs[0], g.inputs[0]); sett(b, n, col=(.02, .015, .01), rough=.12, emit=g.outputs[0], es=st); M[name] = m
    pic('glass', 'glass.png', GLASS[0] - GLASS[1], GLASS[2], GLASS[1] * 2, GLASS[3] - GLASS[2], 2.0); pic('pane', 'pane.png', DOOR[0] - 20, 98, 40, 46, 1.5); pic('ball', 'ball.png', DOOR[0] - 62, -6, 124, 190, 1.25)
    def plain(name, c, rough, metal=0.): m, t, b = nodes(name); n = N(t); sett(b, n, col=c, rough=rough, metal=metal); M[name] = m
    plain('orange', (.55, .10, .02), .4); plain('redp', (.40, .02, .015), .4); plain('line', (.24, .25, .21), .55); plain('rib', (.022, .027, .023), .5); plain('cable', (.018, .018, .020), .45); plain('cableR', (.14, .022, .014), .45); plain('soot', (.016, .017, .019), .8); plain('duct', (.095, .100, .100), .42, .6); plain('rubber', (.02, .02, .02), .7)
    return M
def bolt(b, x, h, d, r=1.5, mat='steel'): b.turn(mat, 0, 0, [(0, 0)], 3) if 0 else None; b.add([(x + math.cos(k / 8 * TAU) * r * q, h + math.sin(k / 8 * TAU) * r * q, d - z) for q, z in ((1, 0), (.86, .8), (.3, 1.2)) for k in range(8)], [(i * 8 + k, i * 8 + (k + 1) % 8, i * 8 + 8 + (k + 1) % 8, i * 8 + 8 + k) for i in range(2) for k in range(8)] + [tuple(range(16, 24))], mat, True)
def loop(x0, x1, h0, h1, d, r=5, n=5, cut=False):
    # a line round a panel, its corners rounded, or cut straight across
    P = []
    for cx, cy, a in ((x1 - r, h1 - r, 0), (x0 + r, h1 - r, 1), (x0 + r, h0 + r, 2), (x1 - r, h0 + r, 3)):
        for i in ((0, n) if cut else range(n + 1)): t = (a + i / n) * TAU / 4; P.append((cx + math.cos(t) * r, cy + math.sin(t) * r, d))
    return P
def panel(b, mat, x0, x1, h0, h1, d, gap=.7, t=3., bolts=True, inset=5.):
    b.box(mat, x0 + gap, x1 - gap, h0 + gap, h1 - gap, d, d + t)
    if bolts: [bolt(b, x, h, d, 1.35) for x in (x0 + inset, x1 - inset) for h in (h0 + inset, h1 - inset)]
def ogive(cx, w, h0, hs, h1, n=12):
    # the house's arch: up the sides, then two curves that meet in a point
    k = h1 - hs; R = (w * w + k * k) / (2 * w); a = math.asin(min(1, k / R)); L = [(cx - w + R - R * math.cos(a * i / n), hs + R * math.sin(a * i / n)) for i in range(n + 1)]
    return [(cx - w, h0)] + L + [(2 * cx - x, h) for x, h in L[::-1][1:]] + [(cx + w, h0)]
def slab(b, L):
    # a slab of cover, as it stands with its near end at d 0: armor plates on a frame, a lit edge along the top. Shut, all that shows of it is that end
    w, f = CW / 2, 3.2; b.box('gun', -w + 1.2, w - 1.2, 1.4, CH - 1.6, 1.2, L); b.box('steel', -w, w, 0, 4, 0, L); b.box('armor', -w, w, CH - 5, CH, 0, L)
    for s in (-1, 1): b.box('armor', s * w - (0 if s > 0 else -f), s * w - (f if s > 0 else 0), 4, CH - 5, 0, 9)
    b.box('armor', -w + f, w - f, 8, CH - 9, .3, 3); b.tube('seam2', loop(-w + 4.6, w - 4.6, 10.5, CH - 11.5, -.1, 4, 1, True), .62, 5, close=True); [bolt(b, x, h, 0, 1.2) for x in (-w + 1.8, w - 1.8) for h in (8, 42, CH - 9)]
    b.box('gun', -6, 6, 38, 45, -.8, .4); b.box('seam2', -4.4, 4.4, 40.6, 42.2, -1.1, -.6)
    n = max(2, round(L / 30))
    for i in range(n):   # its flanks
        a, c = 9 + (L - 13) * i / n + 1, 9 + (L - 13) * (i + 1) / n - 1
        for s in (-1, 1):
            b.box('armor', s * (w - 1.6), s * w, 7, 44, a, c); b.box('armor', s * (w - 1.6), s * (w - .3), 46.5, CH - 9, a, c); b.box('gun', s * (w - .5), s * (w + .3), 22, 26, a + 5, c - 5)
            for q in (a + 3.4, c - 3.4):
                for h in (10.5, 40.5): b.add([(s * (w + z), h + math.cos(k / 6 * TAU) * 1.2, q + math.sin(k / 6 * TAU) * 1.2) for z in (0, .8) for k in range(6)], [(k, (k + 1) % 6, 6 + (k + 1) % 6, 6 + k) for k in range(6)] + [tuple(range(6, 12))], 'steel')
    for s in (-1, 1): b.box('seam2', s * (w - .6), s * (w + .25), CH - 7.4, CH - 6., 2, L - 2)
    b.box('gun', -w + 5, w - 5, CH - .4, CH + .3, 6, L - 5); n2 = max(2, round(L / 26))
    for i in range(n2): a, c = 6 + (L - 11) * i / n2 + 1, 6 + (L - 11) * (i + 1) / n2 - 1; b.box('armor', -w + 6.4, w - 6.4, CH, CH + .8, a, c); [b.turn('steel', x, q, [(1.2, 0), (1., .7), (.3, 1.)], 8, h=CH + .8) for x in (-w + 9, w - 9) for q in (a + 3, c - 3)]
    b.box('seam2', -w + 2.2, -w + 3.2, CH - .3, CH + .35, 3, L - 3)
def door(b, x, w, h):
    # his second picture's: riveted green steel, a wired pane with the ball behind it, a long pull, hinges on the right
    l, r = x - w / 2, x + w / 2; d = FAR - 5; b.box('gun', l + .6, r - .6, .6, h - .6, d, d + 5); b.prism('leaf', [(p[0], p[1]) for p in loop(l + 5, r - 5, 7, h - 6, 0, 6)], d - 1.8, d + 1)
    for a, c in ((l + 9, 'v'), (r - 9, 'v')): [bolt(b, a, q, d - 1.8, 1.35) for q in np.linspace(17, h - 15, 13)]
    for q in np.linspace(l + 17, r - 17, 4): bolt(b, q, 12, d - 1.8, 1.35); bolt(b, q, h - 11, d - 1.8, 1.35)
    for sx in (-1, 1):
        for sy in (0, 1): cx, cy = x + sx * (w / 2 - 9), (12 if sy == 0 else h - 11); b.prism('gun', [(cx + sx * 4, cy + (4 if sy else -5)), (cx - sx * 10, cy + (4 if sy else -5)), (cx - sx * 10, cy), (cx - sx * 4, cy), (cx, cy + (-4 if sy else 4)), (cx, cy + (-10 if sy else 10)), (cx + sx * 4, cy + (-10 if sy else 10))], d - 3, d - 1.5)
    u0, u1, v0, v1 = x - 17, x + 17, 100, 141; b.prism('pane', [(p[0], p[1]) for p in loop(u0, u1, v0, v1, 0, 4)], d - 2.4, d - 2)
    for k in range(-14, 20):   # the wire in it
        for s in (-1, 1):
            P = [(u0 + (u1 - u0) * i / 24, v0 + (k * 4.6) + s * (u1 - u0) * i / 24 + (0 if s > 0 else 34)) for i in range(25)]; P = [p for p in P if v0 + .5 < p[1] < v1 - .5]
            if len(P) > 1: b.tube('gun', [(P[0][0], P[0][1], d - 3), (P[-1][0], P[-1][1], d - 3)], .34, 4)
    b.tube('gun', loop(u0 - 1.4, u1 + 1.4, v0 - 1.4, v1 + 1.4, d - 2.6, 5), 2.1, 6, close=True); b.tube('brass', loop(u0 + .4, u1 - .4, v0 + .4, v1 - .4, d - 4.2, 4), .55, 5, close=True)
    b.box('gun', l + 8.5, l + 14.5, 60, 98, d - 3.6, d - 1.5); b.tube('steel', [(l + 11.5, 64, d - 3), (l + 11.5, 64, d - 8), (l + 11.5, 88, d - 8), (l + 11.5, 88, d - 3)], 1.3, 8); b.box('ledg', l + 10.4, l + 12.6, 93, 94.6, d - 4.1, d - 3.4)
    for q in (30, 116): b.box('steel', r - 8, r - .5, q, q + 10, d - 4, d - 1); b.tube('steel', [(r - 1.6, q - 1, d - 4), (r - 1.6, q + 11, d - 4)], 1.9, 8)
    b.box('gun', x - 4, r - 8, h - 9, h - 4.5, d - 6, d - 1.5); b.tube('steel', [(x - 2, h - 6.5, d - 7), (x + 20, h - 5.5, d - 8)], 1., 6); b.box('worn', l + 14, r - 14, 9, 19, d - 2.6, d - 1.6)
def build(cover=0, open_=False):
    bpy.ops.wm.read_factory_settings(use_empty=True); kit.ROOT = None; M = mats(); W, U, F, D, L = Bag(), Bag(), Bag(), Bag(), []; d = FAR; rs = np.random.default_rng(11)
    dx, dw, dh = DOOR; gx, gw, gh0, gh1 = GLASS; P0, P1 = dx - dw / 2 - 15, dx + dw / 2 + 15; G0, G1 = gx - gw - 9, gx + gw + 9
    # ---- the wall's own body, with the slots for the cover, the glass and the door left out of it
    holes = [(c[0] - CW / 2 - 2, c[0] + CW / 2 + 2, CH + 3) for c in COVER]; xs = [PART] + [q for a, c, _ in holes for q in (a, c)] + [G0 + 8, G1 - 8, P0 + 13, P1 - 13, X1]
    for i in range(0, len(xs), 2): W.box('gun', xs[i], xs[i + 1], 0, 92, d + 1, d + 9)
    for a, c, h in holes: W.box('gun', a - 1, c + 1, h, 92, d + 1, d + 9)
    W.box('gun', G0 + 7, G1 - 7, 0, gh0 - 5, d + 1, d + 9)
    for a, c in ((PART, G0 + 8), (G1 - 8, P0 + 13), (P1 - 13, X1)): W.box('gun', a, c, 91, TOP, d + 1, d + 9)
    W.box('gun', P0 + 12, P1 - 12, dh + 1, TOP, d + 1, d + 9); W.box('gun', G0 + 7, G1 - 7, 214, TOP, d + 1, d + 9)
    # ---- the low part: his second picture's framed panels, as high as his first one's; the four that are cover stand among them
    edges = [(PART + 6, 60), (60, 104), (104, 149), (187, 262), (262, 308), (308, 353), (391, 433), (471, 541), (579, 640), (640, G0 - 2)]
    for i, (a, c) in enumerate(edges):
        panel(W, 'worn' if i in (1, 5, 8) else 'plate', a, c, 9, 86, d - 1.6, bolts=False)
        if i in (1,):   # a louvre and a locker's catch
            [W.box('gun', a + 8, c - 8, q, q + 2.4, d - 3, d - 1.2) for q in (18, 23, 28, 33)]; W.tube('steel', [(a + 10, 52, d - 2), (a + 10, 52, d - 5), (a + 10, 66, d - 5), (a + 10, 66, d - 2)], .9, 6); W.tube('bronze', loop(a + 4, c - 4, 13, 82, d - 1.8, 4), .5, 5, close=True)
        else:
            W.tube('bronze', loop(a + 5, c - 5, 15, 80, d - 2, 5), 1.05, 6, close=True); W.tube('seam', loop(a + 6.8, c - 6.8, 16.8, 78.2, d - 1.7, 4), .42, 4, close=True); W.prism('worn', [(p[0], p[1]) for p in loop(a + 8, c - 8, 18, 77, 0, 3.4)], d - 2.6, d - 1.4)
            [bolt(W, x, h, d - 2.6, 1.1) for x in (a + 12, c - 12) for h in (22, 73)]
    for a, c, h in holes:   # each slot's own frame, heavier than what is round it: once seen, never not seen
        for s, e in ((a, -1), (c, 1)): W.box('armor', s - (3 if e < 0 else 0), s + (3 if e > 0 else 0), 0, h + 3, d - 4, d + 3)
        W.box('armor', a - 3, c + 3, h, h + 4, d - 4, d + 3); W.box('soot', a, c, 0, h, d + 96, d + 98); [W.box('soot', q, q + 1, 0, h, d + 9, d + 97) for q in (a - 1, c)]; W.box('soot', a, c, h, h + 1, d + 9, d + 97)
        [W.box('seam2', q - .5, q + .5, 5, h - 3, d + 6, d + 7) for q in (a + .7, c - .7)]
        if cover: L.append(('point', ((a + c) / 2, h - 14, d + 40), 5, (1., .46, .12), .34)); [W.box('steel', (a + c) / 2 + q - 1, (a + c) / 2 + q + 1, 0, 2, d + 6, d + 96) for q in (-10, 10)]; [W.box('gun', a + 1, c - 1, 0, h, d + q, d + q + 3) for q in (92,)]; [W.box('gun', a, a + 2.4, 0, h, d + q, d + q + 4) for q in (24, 48, 72)]
    # the foot of the wall, the rail
    cut = sorted([(a - 3, c + 3) for a, c, _ in holes] + [(G0, G1), (P0, P1)]); a = PART
    for c0, c1 in cut + [(X1, X1)]:
        if c0 > a: W.box('gun', a, c0, 0, 7, d - 5, d); W.box('rubber', a, c0, 7, 8.6, d - 4, d)
        a = c1
    for a, c in ((PART + 8, G0 - 3), (G1 + 1, P0 - 2), (P1 + 2, X1)):
        W.tube('gun', [(a, 95, d - 9), (c, 95, d - 9)], 2.9, 10); W.tube('brass', [(a, 101, d - 7), (c, 101, d - 7)], .95, 8); W.box('gun', a, c, 88.5, 91.4, d - 2.4, d + 1)
        for q in np.arange(a + 14, c - 6, 73): W.box('gun', q - 2, q + 2, 90, 103, d - 12.5, d); W.tube('bronze', [(q, 91.6, d - 9), (q, 98.4, d - 9)], 3.5, 10)
    # ---- the field over the rail: his brushed plates, a gilt light in the joints
    S0 = [PART + 6, 38, 82, 146, 258, 366, 474, 588, 648, G0]; lit = {82, 146, 258, 366, 474, 588}
    for a, c in zip(S0, S0[1:]):
        small = c - a < 70; mt = 'worn' if (a in (82, 588)) else 'plate'
        for h0, h1 in ((104, 190), (190, 222)) if not small else ((104, 150), (150, 190), (190, 222)): panel(W, mt, a, c, h0, h1, d - 1.5)
    for q in lit: W.box('seam', q - .45, q + .45, 104, 222, d - .9, d + .2)
    W.box('seam', 82, G0, 221.6, 222.5, d - 1.4, d)
    # what hangs on it: two lamps in cages, switches, a box with its pipe, a plate
    for x, h in ((21, 150), (627, 150)):
        W.box('gun', x - 14, x + 14, h - 10, h + 10, d - 4, d - 1); W.prism('steel', [(p[0], p[1]) for p in loop(x - 13, x + 13, h - 9, h + 9, 0, 4)], d - 6, d - 3); W.prism('bulk', [(p[0], p[1]) for p in loop(x - 10, x + 10, h - 6.4, h + 6.4, 0, 2.6)], d - 8, d - 5); [W.tube('steel', [(x + q, h - 7.6, d - 6), (x + q, h - 7.6, d - 9), (x + q, h + 7.6, d - 9), (x + q, h + 7.6, d - 6)], .45, 5) for q in (-6, 0, 6)]
        L.append(('point', (x, h - 2, d - 24), 7, (1., .76, .44), .42))
    for x, h, m in ((50, 124, 'orange'), (50, 111, 'orange'), (72, 111, 'redp')): W.box(m, x - 4.6, x + 4.6, h - 4.6, h + 4.6, d - 5, d - 1); W.add([(x + math.cos(k / 14 * TAU) * r, h + math.sin(k / 14 * TAU) * r, d - z) for r, z in ((2.9, 5), (2.9, 7), (2.2, 7.6)) for k in range(14)], [(i * 14 + k, i * 14 + (k + 1) % 14, i * 14 + 14 + (k + 1) % 14, i * 14 + 14 + k) for i in range(2) for k in range(14)] + [tuple(range(28, 42))], 'gun', True)
    W.box('gun', 66, 78, 119, 134, d - 7, d - 1); W.box('steel', 68, 76, 121, 132, d - 8, d - 6.6); W.box('led', 70.6, 73.4, 128.4, 129.8, d - 8.6, d - 7.8); W.tube('gun', [(72, 134, d - 4), (72, 226, d - 4)], 1.5, 8); [W.box('steel', 69.4, 74.6, q, q + 2, d - 6, d - 1) for q in (156, 204)]
    W.box('gun', 640 - 20, 640 - 6, 108, 128, d - 5, d - 1); W.box('orange', 622.6, 631.4, 118.4, 126, d - 7, d - 4.6); W.box('redp', 623.4, 630.6, 110, 115.6, d - 7, d - 4.6)
    # ---- over it: pipes, cables, their clamps, the lamps
    for h, r, m, q in ((243, 5.2, 'gun', 10), (233.4, 2.6, 'steel', 7), (227.6, 1.5, 'brass', 5)): W.tube(m, [(PART + 6, h, d - q), (X1, h, d - q)], r, 12)
    for x in (12, 158, 272, 432, 516, 660, 780, 930): W.box('bronze', x - 5, x + 5, 225, 250, d - 18, d - 1); W.box('bronze', x - 6.4, x + 6.4, 236, 240, d - 19.4, d - 1); bolt(W, x, 230, d - 18, 1.4); bolt(W, x, 246, d - 18, 1.4)
    for k in range(7):   # cables lying along the pipes, each let down a little between its ties
        ph, hh, m = rs.random() * 6, 247 + k * 1.6, 'cableR' if k == 3 else 'cable'; P = [(x, hh + 3.2 * math.sin(x / 41 + ph) * math.sin(x / 97 + k) - 3 * abs(math.sin(x / 63 + ph)), d - 11 - k * 1.1 - 2 * math.sin(x / 57 + k)) for x in np.arange(PART + 8, X1, 9)]; W.tube(m, P, .8 + .3 * (k % 3 == 0), 5)
    for x in LAMPS:
        W.box('gun', x - 25, x + 25, 216.6, 223.6, d - 17, d - 1); W.box('steel', x - 26, x + 26, 222.4, 224.4, d - 18, d - 1); W.box('tube', x - 22, x + 22, 215.2, 217.2, d - 15.4, d - 5)
        W.box('tube', x - 21.6, x + 21.6, 217.8, 221.4, d - 17.7, d - 17); L.append(('strip', (x, 214, d - 13), (42, 7), .42, (.88, 1., .88), 1.15))
    # ---- the glass: the ball, seen through the house's own arch (his second and third pictures have it on the side wall, which the page looks past; here it stands in the wall beside the door)
    A = ogive(gx, gw, gh0, 152, gh1); W.prism('glass', A, d + 3, d + 4)
    for off, m, r, z in ((6.5, 'gun', 3.4, 2), (2.6, 'steel', 1.8, 4.4), (.4, 'brass', .9, 5.6)): B = ogive(gx, gw + off, gh0 - off, 152, gh1 + off * 1.25); W.tube(m, [(x, h, d - z + 2) for x, h in B], r, 8, close=True)
    B = ogive(gx, gw + 4.4, gh0 - 4, 152, gh1 + 5.4); W.tube('seam2', [(x, h, d - 3) for x, h in B], .55, 5); W.box('armor', G0, G1, 0, gh0 - 7, d - 3, d + 2)
    for a, c in ((G0 + 4, gx - 1), (gx + 1, G1 - 4)): W.prism('worn', [(p[0], p[1]) for p in loop(a, c, 10, gh0 - 12, 0, 6, 1, True)], d - 5, d - 2); W.tube('bronze', loop(a + 1, c - 1, 11, gh0 - 13, d - 5, 6, 1, True), .7, 5, close=True)
    W.box('worn', G0 + 6, G1 - 6, gh0 - 6, 216, d + 5, d + 9); [W.leaf('bronze', (gx + s * 31, 206, d + 4), math.pi / 2 + s * .75, 13, 6, 2.) for s in (-1, 1)]
    W.box('gun', gx - 1.7, gx + 1.7, gh0, gh1 - 5, d - 2, d + 3); W.box('gun', gx - gw, gx + gw, 150, 153.4, d - 2, d + 3); [W.box('brass', gx - gw, gx + gw, q, q + .8, d - 3, d) for q in (149, 153.4)]
    for s in (-1, 1):   # and its tracery, two stems a pane that part and meet again
        for k, (o, amp) in enumerate(((.5, 9), (.5, -9))):
            P = [(gx + s * (gw * o + 1 + amp * math.sin(t * math.pi * 2.) * (1 - .25 * t)), gh0 + t * (149 - gh0), d + 1.4) for t in np.linspace(0, 1, 36)]; W.tube('gun', P, .72, 5)
        P = [(gx + s * (2 + (gw - 8) * (1 - t) ** 1.4 * (.55 + .45 * math.cos(t * 2.2))), 154 + t * 50, d + 1.4) for t in np.linspace(0, 1, 24)]; W.tube('gun', P, .72, 5)
    L.append(('point', (gx, 120, d - 30), 26, (1., .60, .24), .8)); L.append(('spot', (gx, 150, d - 4), (0, -.85, -.6), 1.25, (1., .60, .25), 1.5))
    # ---- the door in its frame, with a line of light round it
    l, r = dx - dw / 2, dx + dw / 2; T = 180
    for a, c in ((P0, l), (r, P1)): W.box('plate', a, c, 0, T, d - 4, d + 6)
    W.box('plate', l, r, dh, T, d - 4, d + 6); O = [(l - 1.5, 0), (l - 1.5, dh - 8)] + [(l + 6.5 - 8 * math.cos(t), dh - 6.5 + 8 * math.sin(t)) for t in np.linspace(0, math.pi / 2, 6)]; O = O + [(2 * dx - x, h) for x, h in O[::-1]]
    W.tube('steel', [(x, h, d - 5) for x, h in O], 2.3, 8); W.tube('gun', [(x * 1. + (3.8 if x > dx else -3.8), h + (3.6 if h > dh - 9 else 0), d - 5) for x, h in O], 1.7, 8)
    Q = [(P0 + .6, 0), (P0 + .6, T - .6), (P1 - .6, T - .6), (P1 - .6, 0)]; W.tube('seam2', [(x, h, d - 4.4) for x, h in Q], .75, 4); [bolt(W, x, h, d - 4, 1.4) for x in (P0 + 7, P1 - 7) for h in (20, 70, 120, 170)]
    W.box('gun', dx - 17, dx + 17, 164, 172, d - 10, d - 3); W.box('tube', dx - 14, dx + 14, 163, 165, d - 9, d - 4); L.append(('strip', (dx, 161, d - 9), (26, 5), .5, (.90, 1., .90), .62))
    W.box('gun', P0 + 3.2, P0 + 12.6, 84, 102, d - 7, d - 3); W.box('led', P0 + 6, P0 + 10, 96.4, 98.4, d - 7.8, d - 6.8); W.box('steel', P0 + 5, P0 + 11, 87, 93, d - 7.7, d - 6.8); W.box('gun', l, r, 0, .8, d - 8, d + 12)
    if not open_: door(D, dx, dw, dh)
    # behind it: a step of the passage, and the ball
    b = W; b.box('gun', l - 2, l, 0, dh, d + 6, d + 62); b.box('gun', r, r + 2, 0, dh, d + 6, d + 62); b.box('gun', l, r, dh, dh + 2, d + 6, d + 62); b.box('ball', l - 26, r + 26, 0, dh + 8, d + 70, d + 71)
    if open_: L.append(('beam', (dx, 88, d + 50), (60, 130), None, (1., .64, .28), 2.0)); L.append(('point', (dx, 60, d - 26), 18, (1., .62, .28), .8))
    # ---- what stands past the door, the ribs in the corners
    e = P1; panel(W, 'plate', e, e + 32, 104, 190, d - 1.5); panel(W, 'plate', e, X1, 190, 222, d - 1.5); panel(W, 'plate', e + 32, X1, 104, 190, d - 1.5); panel(W, 'worn', e, X1, 9, 86, d - 1.6)
    panel(W, 'plate', G1, P0, 104, 222, d - 1.5, bolts=False); panel(W, 'plate', P0, P1, T, 222, d - 1.5)
    if G1 + 3 < P0: panel(W, 'worn', G1, P0, 9, 86, d - 1.6, bolts=False)
    for cx, s in ((PART + 8, 1), (e + 24, -1)):   # his second picture's: three mouldings swung up out of the corner to carry the pipes
        for k, (o, rr, m) in enumerate(((0, 3.6, 'gun'), (5.2, 1.8, 'steel'), (8.6, 2.6, 'gun'))):
            W.tube(m, [(cx + s * o, 140, d - 9), (cx + s * o, 152, d - 9)] + [(cx + s * (o + (74 - o) * (1 - math.cos(t))), 152 + (74 - o) * math.sin(t), d - 9 - 3 * math.sin(t)) for t in np.linspace(.05, math.pi / 2, 16)], rr, 8)
        W.turn('gun', cx + s * 4, d - 9, [(1, 0), (6, 3), (7, 7), (5, 10)], 12, h=132); W.box('bronze', cx - 2, cx + 10 * s + 2, 141, 144, d - 14, d - 3)
    W.box('gun', e + 24, e + 34, 0, TOP, d - 9, d) 
    # ---- the wall between the two rooms, and its end toward us
    pw, pd = 6, 128; W.box('worn', PART - pw, PART + pw, 0, TOP, pd, d + 4); [W.box('gun', PART + pw, PART + pw + 1.4, 0, TOP, q, q + 3) for q in (pd + 24, pd + 50)]; W.box('gun', PART + pw, PART + pw + 2.2, 88, 92, pd, d); W.box('gun', PART + pw, PART + pw + 3, 0, 7, pd, d)
    W.box('gun', PART - pw - 2, PART + pw + 2, 0, TOP, pd - 7, pd); W.box('steel', PART - pw - 3, PART + pw + 3, 0, 5, pd - 8, pd + 1); W.box('seam2', PART - .7, PART + .7, 8, TOP - 34, pd - 7.7, pd - 7); W.box('steel', PART - 6, PART + 6, TOP - 30, TOP - 14, pd - 10, pd - 6); W.box('bulk', PART - 4.4, PART + 4.4, TOP - 28, TOP - 16, pd - 11, pd - 9.6); L.append(('point', (PART + 2, TOP - 30, pd - 24), 6, (1., .80, .52), .5))
    W.box('gun', PART + pw + 2, PART + pw + 5, 108, 124, pd + 6, pd + 17); W.box('led', PART + pw + 4.6, PART + pw + 5.6, 119, 121, pd + 9, pd + 14)
    # ---- the room he sleeps in: a plain shell till his pictures of it come
    o0, o1 = -480, PART - pw
    for a, c in ((-480, -444), (-444, -334), (-334, -222), (-222, -182), (-182, -74), (-74, o1)): panel(W, 'worn', a, c, 92, 190, d - 1.5); panel(W, 'plate', a, c, 190, TOP, d - 1.5); panel(W, 'armor', a, c, 8, 88, d - 1.6)
    W.box('gun', o0, o1, 0, TOP, d + 1, d + 9); W.box('gun', o0, o1, 0, 7, d - 5, d); W.box('gun', o0, o1, 88, 92, d - 3, d); W.box('worn', o0 - 12, o0, 0, TOP, 96, d + 4); W.box('gun', o0 - 14, o0 + 2, 0, TOP, 90, 97)
    for i in range(3): a = -440 + i * 214 / 3; W.box('gun', a + 1, a + 70, 101, 173, d - 9, d - 1); W.box('scr', a + 7, a + 64, 108, 166, d - 9.8, d - 9)
    L.append(('point', (-333, 132, d - 40), 40, (.30, .66, .82), 1.5)); L.append(('point', (-333, 80, d - 96), 30, (.30, .62, .80), .8)); L.append(('point', (-128, 150, d - 60), 26, (.42, .66, .78), .55)); L.append(('spot', (-128, 190, d - 30), (0, -1, .5), .8, (1., .74, .46), .9))
    # ---- up over the ceiling, going into the dark: the slab's edge, a duct, pipes, hangers
    U.box('gun', o0 - 60, X1, TOP, TOP + 5, d - 3, d + 8); U.box('worn', o0 - 60, X1, TOP + 5, TOP + 13, d + 1, d + 8); U.box('gun', o0 - 60, X1, TOP + 13, TOP + 18, d - 4, d + 8); U.box('soot', o0 - 60, X1, TOP + 18, 620, d + 46, d + 48)
    U.box('duct', o0 - 60, X1, 296, 342, d + 6, d + 40); [U.box('gun', x, x + 4, 293, 345, d + 3, d + 42) for x in range(-500, X1, 118)]; [U.box('gun', x + 40, x + 62, 308, 326, d + 4, d + 6) for x in range(-500, X1, 354)]
    for h, r, m, q in ((281, 5, 'duct', 20), (360, 7.5, 'duct', 24), (376, 3, 'steel', 14), (384, 3, 'bronze', 20), (430, 11, 'duct', 30)): U.tube(m, [(o0 - 60, h, d + q), (X1, h, d + q)], r, 12)
    for x in range(-470, X1, 172): U.box('steel', x, x + 2.6, TOP + 18, 620, d + 1, d + 3); U.box('gun', x - 8, x + 11, 388, 392, d, d + 42); U.box('gun', x - 6, x + 9, 268, 271, d, d + 30)
    for x in range(-420, X1, 240): L.append(('point', (x, 330, d - 90), 40, (.62, .86, .80), .50))
    # ---- the floor
    F.box('deck', o0 - 80, X1, -6, 0, -240, d + 12); ln = .16
    F.box('line', PART + 14, P0 - 6, 0, ln, 177, 179.4); F.box('bronze', PART + 14, P0 - 6, 0, ln, 173.6, 174.6)
    for x in (292, 640): [F.box('line', x + q, x + q + 4, 0, .3, -240, 173) for q in (0, 9)]
    F.box('mat', PART + 40, P0 - 30, 0, .12, 6, 150); [F.box('bronze', PART + 40, P0 - 30, 0, .2, q, q + .9) for q in (5, 150)]; [F.box('rib', PART + 41, P0 - 31, .1, .22, q, q + 1.) for q in np.arange(11, 148, 5)]
    for x in np.arange(-430, X1, 172): F.box('rubber', x, x + .8, 0, .05, -240, d - 5)
    for x, a, c in COVER:   # the slots the cover runs in, from the wall to where it stops
        for q in (-10, 10): F.box('soot', x + q - 1.5, x + q + 1.5, 0, .34, a + 4, d + 6); [F.box('bronze', x + q + s * 2 - .35, x + q + s * 2 + .35, 0, .4, a + 4, d - 4) for s in (-1, 1)]
        F.box('bronze', x - 12.4, x + 12.4, 0, .4, a + 3, a + 4)
    F.box('deck', dx - 40, dx + 40, -6, .1, d + 10, d + 72); F.box('steel', PART - 5, PART + 5, 0, .5, -240, pd - 8)
    put('wall', W.mesh('wall', M), layer='wall'); put('upper', U.mesh('upper', M), layer='upper'); put('floor', F.mesh('floor', M), layer='floor')
    if not open_: put('door', D.mesh('door', M), layer='door')
    for i, (x, a, c) in enumerate(COVER): b = Bag(); slab(b, c - a); put('slab%d' % i, b.mesh('slab%d' % i, M), x=x, d=a if cover else FAR - 3.4, layer='slab%d' % i)
    # the light of the hallway itself, over our heads
    for x in LAMPS[:6]: L.append(('down', (x, 262, 40), (60, 60), None, (.88, 1., .90), .62))
    # (a little from our side, from the right: what stands out in the room shows us its end and its flank)
    L.append(('fill', (980, 250, -460), (700, 260), None, (.86, 1., .92), 7.))
    L.append(('down', (-250, 262, 60), (260, 80), None, (.30, .62, .78), .7))
    return M, L
def lights(L, gain=1.):
    from mathutils import Vector
    for i, l in enumerate(L):
        k = l[0]; D = bpy.data.lights.new('l%d' % i, {'point': 'POINT', 'spot': 'SPOT'}.get(k, 'AREA')); o = bpy.data.objects.new('l%d' % i, D); bpy.context.scene.collection.objects.link(o); x, h, d = l[1]; o.location = ((x + .2 * d) * S, d * S, h * S); D.energy = l[-1] * 14 * gain; D.color = l[-2]
        if k == 'point': D.shadow_soft_size = l[2] * S
        elif k == 'spot': v = Vector((l[2][0] + .2 * l[2][2], l[2][2], l[2][1])).normalized(); o.rotation_euler = v.to_track_quat('-Z', 'Y').to_euler(); D.spot_size = l[3] * 1.6; D.spot_blend = .8; D.shadow_soft_size = .06
        else:
            D.shape = 'RECTANGLE'; D.size, D.size_y = l[2][0] * S, l[2][1] * S; v = {'strip': (0, l[3] or 0, -1), 'down': (0, 0, -1), 'beam': (-.28, -1, -.22), 'fill': (-.75, 1, -.35)}[k]; o.rotation_euler = Vector(v).normalized().to_track_quat('-Z', 'Y').to_euler(); D.spread = {'strip': 2.2, 'down': 2.6, 'beam': 2.2, 'fill': 2.8}[k]
        o.visible_camera = False
if __name__ == '__main__':
    # python3 hall.py out.exr x0 x1 y0 y1 ppu spp [cover] [open]
    import time; from view import cam, cycles, see; a = sys.argv; t = time.time(); M, L = build('cover' in a, 'open' in a); lights(L); cam(*map(float, a[2:7])); cycles(int(a[7]), a[1]); see(); print('built %.0fs' % (time.time() - t), sum(len(m.polygons) for m in bpy.data.meshes), 'faces', flush=True); bpy.context.scene.render.use_file_extension = False; bpy.ops.render.render(write_still=True); print('done %.0fs' % (time.time() - t), flush=True)
