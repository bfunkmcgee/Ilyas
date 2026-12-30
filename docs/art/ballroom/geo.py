# geo.py: the room for the films. The same model, but only its plain faces, each with the place in the pictures where the page's view shows it: the camera of the page has
# painted the room, and the films walk about in what it painted. What that view cannot see takes the picture of the room's other half (it is the same both sides of the stair),
# or of what stands behind the front (back), or a plain colour. python3 geo.py out.json pictures_dir
import sys, os, json, base64, math, numpy as np, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import room, kit; from kit import S
from mathutils.bvhtree import BVHTree; from mathutils import Vector
MID = 450; out = sys.argv[1]
M, L, O = room.build(statues='none'); inv = kit.SHEAR.inverted(); V, F, G = {}, {}, {}
def tree(layers):   # (of the plain faces alone: a leaf of the vine hides nothing)
    v, f = [], []
    for layer, name, off, big in O['big']:
        if layer not in layers: continue
        for mat, q in big: n = len(v); v += [((p[0] + off[0]) * S, (p[2] + off[2]) * S, (p[1] + off[1]) * S) for p in q]; f.append(list(range(n, n + len(q))))
    return BVHTree.FromPolygons(v, f)
bpy.context.view_layer.update()
SEEN = {0: tree({'floor', 'stair', 'wall', 'wallb', 'fire', 'fireb', 'doorG', 'doorL', 'doorS', 'endL', 'upper'}), 1: tree({'floor', 'wallb', 'fireb', 'doorG'})}
W = Vector((.2, -1., .75)).normalized()   # toward the page's eye, in Blender's x, d, h
def sees(t, p, n):   # is the point p of a face looking n seen by the page in picture t
    if n[0] * W[0] + n[2] * W[1] + n[1] * W[2] < .06: return False
    o = Vector((p[0] * S, p[2] * S, p[1] * S)) + W * (14 * S); h = SEEN[t].ray_cast(o, W, 40.); return h[0] is None
COL = dict(walnut=(.115, .045, .022), mahog=(.16, .058, .026), nero=(.030, .026, .024), steps=(.075, .058, .044), verde=(.022, .075, .048), honey=(.34, .22, .085), brass=(.62, .40, .15), plaster=(.52, .34, .15), gilt=(.60, .38, .15), lacquer=(.020, .034, .027), silk=(.47, .36, .23), black=(.004, .004, .004), onyx=(.7, .4, .13), bronze=(.34, .19, .08), night=(.03, .045, .07), strip=(1., .72, .4), floor=(.10, .07, .045), floor2=(.05, .035, .024))
P, U, C, I = [], [], [], []; cnt = {}
# what colour a place has in the pictures (for a face the page sees only along its edge: it takes that, and the shader gives it its grain)
import cv2; PIC = {}
def colour(p, t, m):
    X, Y = page(p, m)
    if t == 1: f, b = 'back', (-440, 1460, 470, 1190)
    else: i = min(3, max(0, int((X + 1260) // 855))); f, b = ('low%d' % i, (-1260 + 855 * i, -405 + 855 * i, -150, 600)) if Y < 600 else ('hi%d' % i, (-1260 + 855 * i, -405 + 855 * i, 600, 1250))
    if f not in PIC:
        import OpenEXR; from pack_tone import tone, rd; PIC[f] = cv2.GaussianBlur(tone(rd(os.path.join(sys.argv[2], f + '.exr'))), (0, 0), 3)
    im = PIC[f]; return im[min(im.shape[0] - 1, max(0, int((b[3] - Y) / (b[3] - b[2]) * im.shape[0]))), min(im.shape[1] - 1, max(0, int((X - b[0]) / (b[1] - b[0]) * im.shape[1])))]
GRAIN = dict(onyx=6, walnut=7, mahog=7, verde=6, honey=6, nero=6, steps=6)
ALL = tree({'floor', 'stair', 'wall', 'wallb', 'doorG', 'doorL', 'doorS', 'endL', 'near', 'ceil'})
EYES = [Vector((x * S, d * S, h * S)) for x in (-1190, -1140, -1090, 1985, 2040, 2095) for d, h in ((60, 40), (120, 100), (150, 160), (170, 60))] + [Vector((x * S, d * S, h * S)) for x in (-1150, -700, -150, 450, 1050, 1600, 2050) for d, h in ((-930, 60), (-930, 420), (-520, 740), (-300, 90), (40, 40), (40, 520), (150, 200), (330, 60), (330, 500))] + [Vector((x * S, d * S, h * S)) for x in (240, 450, 660) for d, h in ((415, 200), (440, 330), (500, 460))] + [Vector((x * S, 480 * S, 420 * S)) for x in (-250, 1150)]
def shown(c, n):   # does anybody in the room ever see this face
    p = Vector((c[0] * S, c[2] * S, c[1] * S)); N = Vector((n[0], n[2], n[1])); a = p + N * (1.6 * S)
    for e in EYES:
        v = e - a; l = v.length
        if v.dot(N) < .02 * l: continue
        if ALL.ray_cast(a, v / l, l)[0] is None: return True
    return False
def emit(q, uv, t, col):
    o = len(P)
    for p, u in zip(q, uv): P.append(p); U.append(u); C.append((*[min(255, max(0, round(255 * (min(1, c) ** (1 / 2.2))))) for c in col], t))
    for i in range(1, len(q) - 1): I.extend((o, o + i, o + i + 1))
    cnt[t] = cnt.get(t, 0) + 1
page = lambda p, m=0: ((2 * MID - p[0] if m else p[0]) + .2 * p[2], p[1] + .75 * p[2])
def kind(q, n, mat, layer, name):   # which picture a piece of a face is in
    c = sum(q) / len(q); pts = [c] + [c + (p - c) * .8 for p in q]
    if layer == 'near': return (2, 0) if name.startswith('nearside') and n[2] > .15 else (3, 0) if name.startswith('end') and abs(n[0]) > .15 else (5, .55 if n[1] > -.5 else .3)
    if layer == 'endL': return (3, 0) if abs(n[0]) > .15 else (5, .5)
    if name == 'fill': return (5, .95 if mat == 'lacquer' else .40 if mat == 'plaster' else .50 if mat == 'silk' else .62)
    if layer == 'ceil': return (4, 0) if n[1] < -.5 else (5, .4)
    best = (0, None)
    for t, m in ((0, 0), (0, 1), (1, 0), (1, 1)):
        if m and (name[:5] in ('doorL', 'doorS') or abs(c[0] - MID) > 1475): continue
        if t == 1 and (c[2] < 460 or abs(c[0] - MID) > 885): continue
        nn = (-n[0], n[1], n[2]) if m else n; k = sum(sees(t, (2 * MID - p[0], p[1], p[2]) if m else p, nn) for p in pts) / len(pts) - .01 * m - .02 * t
        if k > best[0] + 1e-6: best = (k, (t, m))
        if k > .97: break
    if best[0] >= .34 and abs(n[0]) < .75: return best[1]
    if best[0] >= .34:
        t, m = best[1]; q2 = [p for p in pts if sees(t, (2 * MID - p[0], p[1], p[2]) if m else p, (-n[0], n[1], n[2]) if m else n)]; return (8, tuple(np.mean([colour(p, t, m) for p in q2], 0)))
    if mat in ('onyx', 'strip', 'dot'): return (5, .46)   # what is lit is lit
    return (5, .62 if n[2] < -.5 else .42 if abs(n[0]) > .5 else .55 if n[1] > .5 else .26)
def lay(q, k, mat):
    col = np.array(COL.get(mat, (.1, .07, .05))); t, m = k
    if t in (5, 8):   # its grain runs up it; its colour is what the page saw, or the stuff's own in the light there is
        g = GRAIN.get(mat, 5); c = (np.array(m) ** 2.2 if t == 8 else col * m); w = 0 if abs(np.ptp([p[0] for p in q])) < 1 else 1; emit(q, [((p[2] if not w else p[0]), (p[1] if np.ptp([p[1] for p in q]) > 1 else p[2])) for p in q], g, c); return
    uv = [page(p, m) for p in q] if t < 2 else [(p[0], p[1]) for p in q] if t == 2 else [(p[2], p[1]) for p in q] if t == 3 else [(p[0], p[2]) for p in q] if t == 4 else [(0, 0)] * len(q); emit(q, uv, t, col * m if t == 5 else col)
def split(q, n, mat, layer, name, lim=44):
    q = [np.asarray(p, float) for p in q]; a = (mat, layer, name)
    if name == 'fill' and mat == 'silk' and abs(n[0]) > .5:   # the silk by the end doors is the same stuff as in the last bay of the end wall: its vines, from there
        z0, w = -1000 + 5 * 201 + 34, 133; o = [np.array([p[0], p[1], z0 + (p[2] - 240) / 126 * w]) for p in q]; emit(q, [(p[2], p[1]) for p in o], 3, np.array([.3, .3, .3])); return
    if layer in ('near', 'endL', 'ceil'):
        m = sum(q) / len(q)   # (its middle alone may stand behind a rib or a column)
        if any(shown(m + (p - m) * k, n) for k in (0, .31, .63, .9) for p in q): lay(q, kind(q, n, *a), mat)
        return
    if len(q) == 4:
        w = max(np.linalg.norm(q[1] - q[0]), np.linalg.norm(q[2] - q[3])); h = max(np.linalg.norm(q[3] - q[0]), np.linalg.norm(q[2] - q[1])); nx, ny = max(1, math.ceil(w / lim)), max(1, math.ceil(h / lim)); at = lambda u, v: (q[0] * (1 - u) + q[1] * u) * (1 - v) + (q[3] * (1 - u) + q[2] * u) * v; K = [[None] * nx for _ in range(ny)]
        for j in range(ny):
            for i in range(nx):
                c = [at(i / nx, j / ny), at((i + 1) / nx, j / ny), at((i + 1) / nx, (j + 1) / ny), at(i / nx, (j + 1) / ny)]; K[j][i] = kind(c, n, *a) if any(shown(p, n) for p in (sum(c) / 4, (c[0] + sum(c) / 4) / 2, (c[2] + sum(c) / 4) / 2)) else None
        W8 = [k[1] for r in K for k in r if k and k[0] == 8]; W8 = tuple(np.mean(W8, 0)) if W8 else None; K = [[(8, W8) if k and k[0] == 8 else k for k in r] for r in K]   # (one colour the whole of it, or it comes out chequered)
        # pieces side by side that are in the same picture are one piece
        for j in range(ny):
            for i in range(nx):
                k = K[j][i]
                if k is None: continue
                i1 = i
                while i1 + 1 < nx and K[j][i1 + 1] == k: i1 += 1
                j1 = j
                while j1 + 1 < ny and all(K[j1 + 1][x] == k for x in range(i, i1 + 1)): j1 += 1
                for y in range(j, j1 + 1):
                    for x in range(i, i1 + 1): K[y][x] = None
                lay([at(i / nx, j / ny), at((i1 + 1) / nx, j / ny), at((i1 + 1) / nx, (j1 + 1) / ny), at(i / nx, (j1 + 1) / ny)], k, mat)
    else:
        T = [(q[0], q[i], q[i + 1]) for i in range(1, len(q) - 1)]; Z = []
        def cut(t, d=0):
            k = kind(list(t), n, *a); s = [kind([t[i], (t[i] + t[(i + 1) % 3]) / 2, sum(t) / 3], n, *a) for i in range(3)]
            if d > 4 or all(x == k for x in s): (lay(list(t), k, mat) if any(shown(c + (p - c) * g, n) for c in (sum(t) / 3,) for g in (0, .4, .7, .93) for p in t) else None); return
            e = [np.linalg.norm(t[i] - t[(i + 1) % 3]) for i in range(3)]; i = int(np.argmax(e)); m = (t[i] + t[(i + 1) % 3]) / 2; o = t[(i + 2) % 3]; cut((t[i], m, o), d + 1); cut((m, t[(i + 1) % 3], o), d + 1)
        for t in T: cut(t)
parts = []
for layer, name, off, big in O['big']:
    if layer in ('rail', 'pit', 'upper', 'floor', 'base') or layer.startswith(('chand', 'god')): continue
    at = len(I)
    for mat, q in big:
        q = np.asarray(q, float) + np.array(off); n = np.zeros(3)
        for i in range(len(q)): a, b = q[i], q[(i + 1) % len(q)]; n += np.cross(a, b)
        l = np.linalg.norm(n)
        if l < 40: continue
        n /= -l   # (x, h, d is the other way about from x, d, h)
        # which way out: away from the piece's own middle is not known here, so both faces are drawn; the one that looks at the room counts
        if name.startswith('nearside'):
            if n[2] < -.15 or np.mean(q[:, 2]) < -1006: continue
        elif layer in ('wall', 'wallb', 'stair', 'fire', 'fireb') and n[2] > .5: continue
        split(q, n, mat, layer, name)
    if len(I) > at: parts.append([name, layer, at, len(I)])
b64 = lambda a, t: base64.b64encode(np.asarray(a, t).tobytes()).decode()
print(cnt, len(P), 'corners', len(I) // 3, 'triangles')
R = dict(p=b64(np.round(np.asarray(P) * 8), '<i2'), u=b64(np.round(np.asarray(U) * 8), '<i2'), c=b64(C, 'u1'), i=b64(I, '<u4' if len(P) > 65535 else '<u2'), wide=len(P) > 65535, parts=parts, run=[[round(v, 4) for v in r] for r in O['run']])
json.dump(R, open(out, 'w')); print(os.path.getsize(out) // 1024, 'KB', [p[0] for p in parts])
