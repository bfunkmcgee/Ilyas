# kit.py: what room.py builds with. Everything is given in the game's units: x along the wall, h up from the floor, d the depth into the room.
# A piece goes to a layer (who sees it) and a material. In Blender x is x + .2 d (the game's view has that lean), y is d, z is h, a hundredth of the size.
import bpy, math, os, numpy as np
from mathutils import Matrix
TAU = math.pi * 2
S = .01
SHEAR = Matrix(((1, .2, 0, 0), (0, 1, 0, 0), (0, 0, 1, 0), (0, 0, 0, 1)))
class Bag:
    def __init__(s): s.v = []; s.f = []; s.m = []; s.sm = []; s.n = 0; s.big = []
    def add(s, V, F, mat, smooth=False):
        V = np.asarray(V, float); o = s.n; s.v.append(V); s.n += len(V)
        for q in F: s.f.append([i + o for i in q]); s.m.append(mat); s.sm.append(smooth)
        return s
    def box(s, mat, x0, x1, h0, h1, d0, d1):
        # (no two boxes' sides ever in one plane: where they were, both came out black)
        s.k = getattr(s, 'k', 0) + 1; e = .006 + .011 * (s.k * 7 % 11); x0, x1, h0, h1, d0, d1 = min(x0, x1) - e, max(x0, x1) + e, min(h0, h1) - e * .3, max(h0, h1) + e, min(d0, d1) - e, max(d0, d1) + e
        V = [(x, h, d) for h in (h0, h1) for d in (d0, d1) for x in (x0, x1)]; z = sorted((abs(x1 - x0), abs(h1 - h0), abs(d1 - d0)))
        if z[1] >= 7 and z[2] >= 11: s.big += [(mat, [V[i] for i in q]) for q in ((0, 1, 5, 4), (1, 3, 7, 5), (3, 2, 6, 7), (2, 0, 4, 6), (4, 5, 7, 6), (2, 3, 1, 0))]
        return s.add(V, [(0, 1, 5, 4), (1, 3, 7, 5), (3, 2, 6, 7), (2, 0, 4, 6), (4, 5, 7, 6), (2, 3, 1, 0)], mat)
    # a flat shape on the wall (x, h), given thickness from d0 (near us) to d1
    def prism(s, mat, P, d0, d1):
        n = len(P); a = sum(P[i][0] * P[(i + 1) % n][1] - P[(i + 1) % n][0] * P[i][1] for i in range(n)); P = P if a > 0 else P[::-1]
        V = [(x, h, d0) for x, h in P] + [(x, h, d1) for x, h in P]; A = np.ptp(np.asarray(P), axis=0)
        if abs(a) / 2 > 220 and min(A) > 9: s.big += [(mat, [V[i] for i in range(n)])] + [(mat, [V[i], V[i + n], V[(i + 1) % n + n], V[(i + 1) % n]]) for i in range(n)]
        return s.add(V, [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)], mat)
    def tube(s, mat, P, r, seg=6, flat=1., close=False):
        P = np.asarray(P, float); n = len(P); R = np.broadcast_to(np.asarray(r, float), (n,)); T = np.gradient(P, axis=0) if not close else np.roll(P, -1, 0) - np.roll(P, 1, 0); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-9
        up = np.array([0, 0, 1.]) if abs(T[0][2]) < .9 else np.array([1., 0, 0]); V = []
        for i in range(n):
            a = np.cross(T[i], up); a /= np.linalg.norm(a) + 1e-9; b = np.cross(a, T[i])
            for k in range(seg): t = k / seg * TAU; V.append(P[i] + a * math.cos(t) * R[i] + b * math.sin(t) * R[i] * flat)
        F = [(i * seg + k, i * seg + (k + 1) % seg, ((i + 1) % n) * seg + (k + 1) % seg, ((i + 1) % n) * seg + k) for i in range(n if close else n - 1) for k in range(seg)]
        if not close: F += [tuple(range(seg))[::-1], tuple((n - 1) * seg + k for k in range(seg))]
        return s.add(V, F, mat, True)
    # turned on a lathe: Q is (radius, height) upward; sq: how many sides
    def turn(s, mat, x, d, Q, seg=20, flute=None, smooth=True, h=0, part=(0, TAU)):
        V = []; full = abs(part[1] - part[0] - TAU) < 1e-6; m = seg if full else seg + 1
        if max(r for r, _ in Q) > 19 and mat not in ('gilt', 'flame'):
            R = [(x + math.cos(t) * r, h + y, d + math.sin(t) * r) for r, y in (Q if len(Q) < 4 else sorted({Q[0], max(Q), Q[-1]}, key=lambda q: q[1])) for t in np.linspace(0, TAU, 13)[:-1]]; s.big += [(mat, [R[i * 12 + k], R[i * 12 + (k + 1) % 12], R[(i + 1) * 12 + (k + 1) % 12], R[(i + 1) * 12 + k]]) for i in range(len(R) // 12 - 1) for k in range(12)]
        for r, y in Q:
            for k in range(m):
                t = part[0] + (part[1] - part[0]) * k / seg; q = r - (flute(t) if flute else 0); V.append((x + math.cos(t) * q, h + y, d + math.sin(t) * q))
        F = [(i * m + k, i * m + (k + 1) % m, (i + 1) * m + (k + 1) % m, (i + 1) * m + k) for i in range(len(Q) - 1) for k in range(seg)]
        F = [f[::-1] for f in F]
        if full: F += [tuple(range(m)), tuple((len(Q) - 1) * m + k for k in range(m))[::-1]]
        return s.add(V, F, mat, smooth)
    def ring(s, mat, x, h, d, r, w, t, seg=48):
        return s.turn(mat, x, d, [(r - w, h - t), (r + w, h - t), (r + w * 1.25, h), (r + w, h + t), (r - w, h + t), (r - w, h - t)], seg)
    # a leaf lying on the wall: from p, the way a goes, long l, wide w, standing z off it toward us
    def leaf(s, mat, p, a, l, w, z=1.2):
        c, n = math.cos(a), math.sin(a); x, h, d = p; P = [(0, 0, 0), (.3, .5, .4), (.6, .42, .5), (1, 0, .1), (.6, -.42, .5), (.3, -.5, .4), (.45, 0, 1.)]
        return s.add([(x + (u * c * l - v * n * w), h + (u * n * l + v * c * w), d - q * z) for u, v, q in P], [(0, 5, 6), (5, 4, 6), (4, 3, 6), (3, 2, 6), (2, 1, 6), (1, 0, 6)], mat, True)
    def rose(s, mat, p, r, z=2.4, n=6):
        x, h, d = p
        for k in range(n): a = k / n * TAU; s.leaf(mat, (x + math.cos(a) * r * .15, h + math.sin(a) * r * .15, d), a, r, r * .8, z)
        for k in range(n): a = (k + .5) / n * TAU; s.leaf(mat, (x, h, d - z * .5), a, r * .6, r * .55, z)
        s.turn(mat, 0, 0, [(0, 0)], 3) if 0 else None
        return s
    def curl(s, mat, p, a, r, turns, w, side=1, z=1.):
        # a tendril: goes off the way a goes and rolls up. It ends at its eye
        x, h, d = p; P = []; n = int(14 * turns) + 6; t = a; st = r * TAU * .5 / 14
        for i in range(n + 1):
            u = i / n; P.append((x, h, d - z * .5)); t += side * (TAU * turns / n) * (.55 + .9 * u); q = st * (1.5 - 1.28 * u); x += math.cos(t) * q; h += math.sin(t) * q
        s.tube(mat, P, np.linspace(w, w * .55, len(P)), 5); return P[-1]
    # the house's vine up a panel w wide and l long, from (x, h) on the wall at d; turned a quarter it runs along
    def vine(s, mat, x, h, d, w, l, seed=1, r=1., along=False, roses=True, waves=None):
        g = np.random.default_rng(seed); k = waves or max(1, round(l / (w * 1.7))); A = w * .26; n = int(l / 5) + 8; f = lambda u: A * math.sin(u * k * TAU * .5 + .4) * min(1, u * 5, (1 - u) * 6)
        T = (lambda a, b: (x + b, h + a)) if along else (lambda a, b: (x + a, h + b)); W = (lambda a: math.pi / 2 - a) if along else (lambda a: a)
        P = [(*T(f(i / n), l * i / n), d - r * .4) for i in range(n + 1)]; s.tube(mat, P, np.linspace(r * 1.0, r * .5, n + 1), 6)
        fl = -1 if along else 1
        for j in range(k):
            u = (j + .42) / k; sd = 1 if f(u) > 0 else -1; p = (*T(f(u), l * u), d); a = math.pi / 2 - sd * .55
            e = s.curl(mat, p, W(a), w * .30, 1.05, r * .85, -sd * fl); s.leaf(mat, e, g.random() * 6, w * .15, w * .10, r * 1.6)
            u2 = min(.97, (j + .80) / k); p2 = (*T(f(u2), l * u2), d); e2 = s.curl(mat, p2, W(math.pi / 2 + sd * .7), w * .22, .85, r * .7, sd * fl)
            if roses and j % 2 == 0: s.rose(mat, (e[0], e[1], d), w * .17, r * 3.0)
        for i in range(int(l / (w * .17))):
            u = (i + .6) / (l / (w * .17)); sd = 1 if i % 2 else -1; p = (*T(f(u), l * u), d); s.leaf(mat, p, W(math.pi / 2 - sd * (.9 + g.random() * .4)), w * (.19 + .07 * g.random()), w * .10, r * 1.9)
        return s
    def mesh(s, name, mats, shear=False):
        V = np.concatenate(s.v) if s.v else np.zeros((0, 3)); me = bpy.data.meshes.new(name); W = np.stack([V[:, 0], V[:, 2], V[:, 1]], 1) * S
        me.from_pydata(W.tolist(), [], s.f); names = sorted(set(s.m)); [me.materials.append(mats[n]) for n in names]; ix = {n: i for i, n in enumerate(names)}
        me.polygons.foreach_set('material_index', [ix[m] for m in s.m]); me.polygons.foreach_set('use_smooth', s.sm); a = me.attributes.new('pos', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', W.astype(np.float32).ravel()); me.update(); return me
class Split(Bag):
    # what stands far back (over the galleries, in the opening) is kept apart from what stands before it: the films look up under one at the other
    def __init__(s, at=465): super().__init__(); s.at = at; s.b = Bag()
    def add(s, V, F, mat, smooth=False):
        if np.asarray(V, float)[:, 2].min() >= s.at: s.b.add(V, F, mat, smooth); return s
        return super().add(V, F, mat, smooth)
ROOT = None
def put(name, me, x=0, h=0, d=0, rot=0, sc=(1, 1, 1), slope=0, layer=''):
    global ROOT
    if ROOT is None or ROOT.name not in bpy.data.objects: ROOT = bpy.data.objects.new('root', None); bpy.context.scene.collection.objects.link(ROOT)
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); o.parent = ROOT
    M = Matrix.Translation((x * S, d * S, h * S)) @ Matrix(((1, 0, 0, 0), (0, 1, 0, 0), (slope, 0, 1, 0), (0, 0, 0, 1))) @ Matrix.Rotation(rot, 4, 'Z') @ Matrix.Diagonal((sc[0], sc[2], sc[1], 1))
    o.matrix_parent_inverse = SHEAR @ M; o['layer'] = layer; return o
# ---------- materials ----------
def nodes(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; b = next(n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'); return m, t, b
class N:
    # a small hand for shader nodes
    def __init__(s, t): s.t = t; a = t.nodes.new('ShaderNodeAttribute'); a.attribute_name = 'pos'; s.P = a.outputs['Vector']
    def n(s, k, inp=None, **p):
        q = s.t.nodes.new('ShaderNode' + k)
        for a, v in p.items(): setattr(q, a, v)
        for a, v in (inp or {}).items():
            i = q.inputs[a]
            if hasattr(v, 'node'): s.t.links.new(v, i)
            else: i.default_value = v
        return q
    def math(s, op, a, b=0, c=0): q = s.n('Math', {0: a, 1: b, 2: c}, operation=op); return q.outputs[0]
    def scale(s, v, sx, sy=None, sz=None): return s.n('Mapping', {'Vector': v, 'Scale': (sx, sx if sy is None else sy, sx if sz is None else sz)}).outputs[0]
    def noise(s, v, sc, det=4, rough=.55, dist=0): return s.n('TexNoise', {'Vector': v, 'Scale': sc, 'Detail': det, 'Roughness': rough, 'Distortion': dist}).outputs[0]
    def ramp(s, f, stops):
        q = s.n('ValToRGB', {'Fac': f}); e = q.color_ramp.elements
        while len(e) < len(stops): e.new(.5)
        for i, (p, c) in enumerate(stops): e[i].position = p; e[i].color = (*c, 1) if len(c) == 3 else c
        return q.outputs[0]
    def mix(s, f, a, b): q = s.n('Mix', data_type='RGBA'); [s.link(v, q.inputs[i]) for i, v in ((0, f), (6, a), (7, b))]; return q.outputs[2]
    def link(s, v, i):
        if hasattr(v, 'node'): s.t.links.new(v, i)
        else: i.default_value = (*v, 1) if isinstance(v, tuple) and len(v) == 3 else v
    def bump(s, h, st, dist=.01): return s.n('Bump', {'Height': h, 'Strength': st, 'Distance': dist}).outputs[0]
    # stone veins: bright where two folded noises cross their middle
    def veins(s, v, sc, w, det=6, warp=1.4):
        a = s.noise(v, sc, det, .6, warp); b = s.noise(s.scale(v, 1.7), sc * .7, det, .62, warp * 1.3); f = lambda q, w: s.math('SMOOTHSTEP', 0) if 0 else s.n('MapRange', {'Value': s.math('ABSOLUTE', s.math('SUBTRACT', q, .5)), 'From Min': 0., 'From Max': w, 'To Min': 1., 'To Max': 0.}, interpolation_type='SMOOTHSTEP').outputs[0]
        k = s.n('MapRange', {'Value': s.noise(v, sc * .5, 2), 'From Min': .42, 'From Max': .62}).outputs[0]
        return s.math('MULTIPLY', s.math('MAXIMUM', f(a, w), s.math('MULTIPLY', f(b, w * .6), .6)), k)
def sett(b, n, **k):
    for a, v in k.items():
        i = b.inputs[{'col': 'Base Color', 'rough': 'Roughness', 'metal': 'Metallic', 'coat': 'Coat Weight', 'coatr': 'Coat Roughness', 'ior': 'IOR', 'normal': 'Normal', 'emit': 'Emission Color', 'es': 'Emission Strength', 'sheen': 'Sheen Weight', 'spec': 'Specular IOR Level'}[a]]; n.link(v, i)
def materials():
    M = {}
    def marble(name, lo, hi, vein, sc, w, rough=.12, coat=.6, ior=1.5):
        m, t, b = nodes(name); n = N(t); base = n.ramp(n.noise(n.P, sc * 1.3, 5), [(.35, lo), (.7, hi)]); v = n.veins(n.P, sc, w); sett(b, n, col=n.mix(v, base, vein), rough=n.ramp(n.noise(n.P, 3, 3), [(.3, (rough,) * 3), (.7, (rough * 1.7,) * 3)]), coat=coat, coatr=.04, ior=ior); M[name] = m
    marble('nero', (.012, .011, .012), (.030, .027, .026), (.62, .58, .50), .85, .020)
    marble('floor', (.050, .034, .023), (.088, .062, .042), (.23, .17, .108), .42, .010, .07, 1., 2.1)
    marble('floor2', (.024, .017, .012), (.046, .031, .021), (.20, .14, .08), .7, .009, .07, 1., 2.1)
    marble('steps', (.050, .038, .030), (.088, .068, .052), (.46, .37, .25), .75, .014, .09, .9, 1.8)
    marble('verde', (.010, .040, .026), (.030, .105, .066), (.34, .50, .38), 1.6, .022)
    marble('verdem', (.010, .040, .026), (.030, .105, .066), (.34, .50, .38), 1.6, .022, .5, 0.)   # (honed: a polished block showed the pale silk across the room as a white patch)
    marble('honey', (.20, .125, .045), (.42, .29, .12), (.80, .62, .32), 1.1, .03, .18)
    def wood(name, lo, hi, rough=.26, coat=.5):
        m, t, b = nodes(name); n = N(t); q = n.scale(n.P, 9, 9, .55); g = n.noise(q, 2.2, 7, .62, 1.2); f = n.noise(n.scale(n.P, 40, 40, 1.6), 3, 4); h = n.math('ADD', n.math('MULTIPLY', g, .75), n.math('MULTIPLY', f, .25)); sett(b, n, col=n.ramp(h, [(.36, lo), (.50, tuple((a + c) / 2 for a, c in zip(lo, hi))), (.64, hi)]), rough=rough, coat=coat, coatr=.10, normal=n.bump(h, .12, .004)); M[name] = m
    wood('walnut', (.030, .010, .006), (.150, .058, .027)); wood('mahog', (.050, .013, .007), (.230, .080, .036))
    def metal(name, c, rough, wear=.25):
        m, t, b = nodes(name); n = N(t); q = n.noise(n.P, 4, 6, .65); sett(b, n, col=n.mix(n.ramp(q, [(.35, (0, 0, 0)), (.7, (1, 1, 1))]), tuple(v * (1 - wear) for v in c), c), metal=1., rough=n.ramp(n.noise(n.P, 9, 4), [(.3, (rough * .75,) * 3), (.7, (rough * 1.35,) * 3)])); M[name] = m
    metal('brass', (.88, .60, .25), .24); metal('bronze', (.52, .30, .13), .34); metal('gilt', (.80, .54, .23), .40, .35); metal('iron', (.09, .08, .08), .4)
    # the gilded plaster of cove and strips: half metal, so that it stays light where nothing shines in it
    m, t, b = nodes('plaster'); n = N(t); sett(b, n, col=n.ramp(n.noise(n.P, 2.2, 5), [(.3, (.46, .29, .125)), (.7, (.62, .42, .20))]), metal=.45, rough=.42); M['plaster'] = m
    m, t, b = nodes('silk'); n = N(t); v = n.noise(n.scale(n.P, 26, 26, .5), 2, 3); u = n.noise(n.P, .9, 3); sett(b, n, col=n.mix(u, n.ramp(v, [(.3, (.42, .325, .205)), (.7, (.53, .425, .285))]), (.50, .40, .26)), rough=.46, sheen=.35, normal=n.bump(v, .06, .002)); M['silk'] = m
    m, t, b = nodes('lacquer'); n = N(t); sett(b, n, col=(.010, .022, .017), rough=.16, coat=.7, coatr=.05); M['lacquer'] = m
    m, t, b = nodes('black'); n = N(t); sett(b, n, col=(.012, .010, .010), rough=.3); M['black'] = m
    m, t, b = nodes('clay'); n = N(t); q = n.noise(n.P, 5.5, 7, .66, .6); g = n.noise(n.P, 34, 4); h = n.math('ADD', q, n.math('MULTIPLY', g, .22)); ao = n.n('AmbientOcclusion', {'Distance': .10}, samples=6).outputs['AO'] if 'AO' in [o.name for o in n.t.nodes.new('ShaderNodeAmbientOcclusion').outputs] else 1.; sett(b, n, col=n.mix(ao, (.060, .028, .013), n.ramp(h, [(.42, (.150, .078, .038)), (.56, (.285, .165, .088)), (.66, (.33, .20, .112)), (.80, (.46, .315, .195))])), rough=.58, coat=.10, coatr=.35, normal=n.bump(h, .22, .004)); M['clay'] = m
    # the band's floor: pale boards running back, each its own shade, with a dark line between
    m, t, b = nodes('maple'); n = N(t); x = n.n('SeparateXYZ', {'Vector': n.P}).outputs[0]; q = n.math('DIVIDE', x, .118); i = n.math('FLOOR', q); f = n.math('FRACT', q); w = n.n('TexWhiteNoise', {'W': i}, noise_dimensions='1D').outputs[0]; g = n.noise(n.scale(n.P, 9, .5, 9), 2.2, 6, .6, 1.1); h = n.math('ADD', n.math('MULTIPLY', g, .6), n.math('MULTIPLY', w, .4)); line = n.n('MapRange', {'Value': n.math('ABSOLUTE', n.math('SUBTRACT', f, .5)), 'From Min': .465, 'From Max': .49}).outputs[0]
    sett(b, n, col=n.mix(line, n.ramp(h, [(.30, (.075, .032, .013)), (.50, (.130, .060, .025)), (.70, (.195, .098, .042))]), (.030, .014, .006)), rough=.24, coat=.6, coatr=.08); M['maple'] = m
    metal('gun', (.115, .125, .14), .36, .4); metal('steel', (.42, .44, .47), .30, .3)
    m, t, b = nodes('carpet'); n = N(t); sett(b, n, col=n.ramp(n.noise(n.P, 40, 3), [(.3, (.022, .0008, .0012)), (.7, (.044, .0018, .0026))]), rough=.9, sheen=.12, normal=n.bump(n.noise(n.P, 90, 2), .3, .003)); M['carpet'] = m
    m, t, b = nodes('paper'); n = N(t); sett(b, n, col=(.70, .62, .46), rough=.7); M['paper'] = m
    m, t, b = nodes('wax'); n = N(t); sett(b, n, col=(.80, .66, .45), rough=.5, emit=(1., .62, .28), es=.35); M['wax'] = m
    def glow(name, c, st):
        m, t, b = nodes(name); n = N(t); sett(b, n, col=(0, 0, 0), emit=c, es=st, spec=0); M[name] = m
    glow('flame', (1., .60, .27), 7); glow('strip', (1., .70, .38), 9); glow('lamp', (1., .74, .46), 4.5); glow('dot', (1., .84, .62), 16); glow('cold', (.70, .88, 1.), 3.2); glow('sign', (1., .80, .52), 2.1); glow('red', (1., .10, .06), 6.)
    m, t, b = nodes('onyx'); n = N(t); q = n.noise(n.scale(n.P, .8, .8, 2.2), 1.5, 6, .6, 2.); sett(b, n, col=(.3, .19, .07), rough=.2, emit=n.ramp(q, [(.30, (.10, .040, .012)), (.46, (.42, .22, .075)), (.54, (.70, .43, .18)), (.60, (.46, .25, .09)), (.74, (.95, .70, .40))]), es=.24); M['onyx'] = m
    # what is outside our windows: the Sprawl by night, the lobby's own picture of it (envx/art_hall.js, `town`), over and over and turned about
    m, t, b = nodes('night'); n = N(t); f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'town.png'); x = n.n('SeparateXYZ', {'Vector': n.P}); uv = n.n('CombineXYZ', {'X': n.math('DIVIDE', x.outputs[0], 10.2), 'Y': n.math('DIVIDE', n.math('SUBTRACT', x.outputs[2], .30), 5.9)}); g = t.nodes.new('ShaderNodeTexImage'); g.extension = 'MIRROR'
    if os.path.exists(f): g.image = bpy.data.images.load(f); t.links.new(uv.outputs[0], g.inputs[0]); sett(b, n, emit=g.outputs[0])
    sett(b, n, col=(.006, .008, .010), rough=.06, es=.16); M['night'] = m
    return M
def god(f):   # one of the gods' shapes, kept small: its points in a box, its faces as steps from one number to the next
    z = np.load(f); lo, hi = z['box']; r = dict(v=z['q'].astype('f8') / 65535 * (hi - lo) + lo, f=np.cumsum(z['d'].astype('i8')).reshape(-1, 3))
    if 'hand' in z: r['hand'] = z['hand']
    return r
