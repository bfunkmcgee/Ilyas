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
COL = dict(maple=(.42, .25, .115), gun=(.085, .09, .10), steel=(.30, .31, .33), carpet=(.14, .018, .022), cold=(.62, .80, .95), red=(1., .12, .07), sign=(1., .78, .5), lamp=(1., .74, .46), paper=(.7, .62, .46), walnut=(.115, .045, .022), mahog=(.16, .058, .026), nero=(.030, .026, .024), steps=(.075, .058, .044), verde=(.022, .075, .048), verdem=(.022, .075, .048), honey=(.34, .22, .085), brass=(.62, .40, .15), plaster=(.52, .34, .15), gilt=(.60, .38, .15), lacquer=(.020, .034, .027), silk=(.47, .36, .23), black=(.004, .004, .004), onyx=(.7, .4, .13), bronze=(.34, .19, .08), night=(.03, .045, .07), strip=(1., .72, .4), floor=(.10, .07, .045), floor2=(.05, .035, .024))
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
GRAIN = dict(plaster=7, maple=7, onyx=6, walnut=7, mahog=7, verde=6, verdem=6, honey=6, nero=6, steps=6)
ALL = tree({'floor', 'stair', 'wall', 'wallb', 'doorG', 'doorL', 'doorS', 'endL', 'near', 'ceil'})
EYES = [Vector((x * S, d * S, h * S)) for x in (-1190, -1140, -1090, 1985, 2040, 2095) for d, h in ((60, 40), (120, 100), (150, 160), (170, 60))] + [Vector((x * S, d * S, h * S)) for x in (-1150, -700, -150, 450, 1050, 1600, 2050) for d, h in ((-930, 60), (-930, 420), (-520, 740), (-300, 90), (40, 40), (40, 520), (150, 200), (330, 60), (330, 500))] + [Vector((x * S, d * S, h * S)) for x in (240, 450, 660) for d, h in ((415, 200), (440, 330), (500, 460))] + [Vector((x * S, 480 * S, 420 * S)) for x in (-250, 1150)]
def shown(c, n):   # does anybody in the room ever see this face
    p = Vector((c[0] * S, c[2] * S, c[1] * S)); N = Vector((n[0], n[2], n[1])); a = p + N * (1.6 * S)
    for e in EYES:
        v = e - a; l = v.length
        if v.dot(N) < .02 * l: continue
        if ALL.ray_cast(a, v / l, l)[0] is None: return True
    return False
keep = lambda mat, p: abs(p[0] - MID) > 1475 and p[2] < 262 and mat in ('plaster', 'walnut', 'mahog') or 996 < p[0] < 1292 and p[2] > 440 and p[1] > 20   # (all of the wall round the two ways in, and all of the band's: the half sun, the round of marble on it hides the middle of what shows past its edge)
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
    if abs(c[0] - MID) > 1475 and c[2] < 262 and n[2] < -.5 and layer in ('wall', 'fire', 'doorL', 'doorS'): return (9, 0)   # (the ways in have a picture of their own)
    if name == 'fill': return (5, .95 if mat == 'lacquer' else .40 if mat == 'plaster' else .50 if mat == 'silk' else .62)
    if layer == 'ceil': return (4, 0) if n[1] < -.5 else (5, .4)
    if abs(c[0] - MID) > 1475 and c[2] < 262 and layer in ('wall', 'fire') and n[2] > -.5 and mat in ('plaster', 'walnut', 'mahog', 'verde'): return (8, dict(plaster=(.36, .215, .125), verde=(.10, .24, .165)).get(mat, (.25, .115, .062)))   # (the depth of the ways in: gilt wood)
    if abs(c[0] - MID) > 1475 and c[2] < 262 and layer in ('wall', 'fire') and abs(n[0]) > .5: return (5, .55)
    if 996 < c[0] < 1292 and c[2] > 410 and abs(n[0]) > .75 and mat == 'walnut' and layer == 'wall': return (8, (.44, .215, .115))   # (the two sides of the band's alcove: one colour from top to bottom)
    best = (0, None)
    for t, m in ((0, 0), (0, 1), (1, 0), (1, 1)):
        if m and (name[:5] in ('doorL', 'doorS') or abs(c[0] - MID) > 1475 or c[1] < 312 and c[2] > 300 and 300 < abs(c[0] - MID) < 900): continue   # (the ways in, and what is under the two galleries, are not the same on both sides)
        if t == 1 and (c[2] < 460 or abs(c[0] - MID) > 885 or page(c)[1] < 480): continue
        nn = (-n[0], n[1], n[2]) if m else n; k = sum(sees(t, (2 * MID - p[0], p[1], p[2]) if m else p, nn) for p in pts) / len(pts) - .01 * m - .02 * t
        if k > best[0] + 1e-6: best = (k, (t, m))
        if k > .97: break
    if best[0] >= .34 and abs(n[0]) < .75: return best[1]
    if best[0] >= .34:
        t, m = best[1]; q2 = [p for p in pts if sees(t, (2 * MID - p[0], p[1], p[2]) if m else p, (-n[0], n[1], n[2]) if m else n)]; return (8, tuple(np.mean([colour(p, t, m) for p in q2], 0)))
    if mat in ('onyx', 'strip', 'dot', 'lamp', 'cold', 'red', 'sign'): return (5, .46)   # what is lit is lit
    return (5, .62 if n[2] < -.5 else .42 if abs(n[0]) > .5 else .55 if n[1] > .5 else .26)
def lay(q, k, mat):
    col = np.array(COL.get(mat, (.1, .07, .05))); t, m = k
    if t in (5, 8):   # its grain runs up it; its colour is what the page saw, or the stuff's own in the light there is
        g = GRAIN.get(mat, 5); c = (np.array(m) ** 2.2 if t == 8 else col * m); w = 0 if abs(np.ptp([p[0] for p in q])) < 1 else 1; emit(q, [((p[2] if not w else p[0]), (p[1] if np.ptp([p[1] for p in q]) > 1 else p[2])) for p in q], g, c); return
    uv = [((p[0] + 1275 if p[0] < 0 else p[0] - 1675), p[1]) for p in q] if t == 9 else [page(p, m) for p in q] if t < 2 else [(p[0], p[1]) for p in q] if t == 2 else [(p[2], p[1]) for p in q] if t == 3 else [(p[0], p[2]) for p in q] if t == 4 else [(0, 0)] * len(q); emit(q, uv, t, col * m if t == 5 else col)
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
                c = [at(i / nx, j / ny), at((i + 1) / nx, j / ny), at((i + 1) / nx, (j + 1) / ny), at(i / nx, (j + 1) / ny)]; K[j][i] = kind(c, n, *a) if keep(mat, c[0]) or any(shown(p, n) for p in (sum(c) / 4, (c[0] + sum(c) / 4) / 2, (c[2] + sum(c) / 4) / 2)) else None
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
            if d > 4 or all(x == k for x in s): (lay(list(t), k, mat) if keep(mat, t[0]) or any(shown(c + (p - c) * g, n) for c in (sum(t) / 3,) for g in (0, .4, .7, .93) for p in t) else None); return
            e = [np.linalg.norm(t[i] - t[(i + 1) % 3]) for i in range(3)]; i = int(np.argmax(e)); m = (t[i] + t[(i + 1) % 3]) / 2; o = t[(i + 2) % 3]; cut((t[i], m, o), d + 1); cut((m, t[(i + 1) % 3], o), d + 1)
        for t in T: cut(t)
parts = []
for layer, name, off, big in O['big']:
    if layer in ('rail', 'pit', 'upper', 'floor', 'base', 'stuff', 'hatch') or layer.startswith(('chand', 'god')): continue
    at = len(I)
    for mat, q in big:
        q = np.asarray(q, float) + np.array(off); n = np.zeros(3)
        if mat == 'black' and np.mean(q[:, 2]) > room.ED + 28 and abs(np.mean(q[:, 0]) - MID) > 1475 and layer in ('wall', 'ceil'): continue   # (the dark behind the two doors: there is a passage)
        for i in range(len(q)): a, b = q[i], q[(i + 1) % len(q)]; n += np.cross(a, b)
        l = np.linalg.norm(n)
        if l < 40: continue
        n /= -l   # (x, h, d is the other way about from x, d, h)
        if mat == 'verde' and n[1] < -.5 and abs(np.mean(q[:, 0]) - MID) > 1475: continue   # (the brass under the lintel lies in the same plane)
        # which way out: away from the piece's own middle is not known here, so both faces are drawn; the one that looks at the room counts
        if name.startswith('nearside'):
            if n[2] < -.15 or np.mean(q[:, 2]) < -1006: continue
        elif layer in ('wall', 'wallb', 'stair', 'fire', 'fireb') and n[2] > .5: continue
        split(q, n, mat, layer, name)
    if len(I) > at: parts.append([name, layer, at, len(I)])
# the passages behind the two doors: from straight before them, near (shots.py: wayR, wayL; the same eye), laid on in small pieces
def through(M, L, O):
    for layer, name, off, big in O['big']:
        x, w, H, D = room.WAYS[layer[3]]; eye = np.array([x, 98., room.ED - 160.]); u0 = 0 if layer[3] == 'L' else 250; at = len(I)
        for mat, q in big:
            q = [np.asarray(p, float) for p in q]; m = sum(q) / len(q); n = np.cross(q[1] - q[0], q[2] - q[0]); l = np.linalg.norm(n)
            if l < 30 or len(q) != 4: continue
            n /= -l
            if np.dot(eye - m, n) < 1: continue
            nx, ny = (max(1, math.ceil(np.linalg.norm(q[i] - q[i - 1]) / 22)) for i in (1, 2)); f = lambda u, v: (q[0] * (1 - u) + q[1] * u) * (1 - v) + (q[3] * (1 - u) + q[2] * u) * v
            for j in range(ny):
                for i in range(nx):
                    c = [f(i / nx, j / ny), f((i + 1) / nx, j / ny), f((i + 1) / nx, (j + 1) / ny), f(i / nx, (j + 1) / ny)]
                    emit(c, [(u0 + min(171, max(1, 86 + (p[0] - x) / (p[2] - eye[2]) * 215.5)), min(-1, max(-249, -125 + (p[1] - 98) / (p[2] - eye[2]) * 215.5))) for p in c], 9, (.3, .3, .3))
        if len(I) > at: parts.append([name, 'way', at, len(I)])
b64 = lambda a, t: base64.b64encode(np.asarray(a, t).tobytes()).decode()
print(cnt, len(P), 'corners', len(I) // 3, 'triangles')
# what stands about on the band's stage and on its lift, in the round: its own shape and stuffs, for the gold's shader (how it shines: .2 not, .5 metal, 1 it is lit)
RAW = dict(brass=(.86, .56, .22, .5), gilt=(.84, .58, .25, .5), bronze=(.52, .32, .14, .5), steel=(.46, .48, .52, .5), gun=(.15, .16, .18, .5), iron=(.11, .11, .12, .2), black=(.045, .042, .042, .2), walnut=(.20, .085, .042, .2), mahog=(.26, .10, .05, .2), nero=(.08, .07, .07, .2), verde=(.10, .24, .16, .2), redshell=(.40, .045, .045, .2), skin=(.66, .60, .49, .2), paper=(.82, .75, .60, .2), wax=(.95, .84, .62, .2), lamp=(1., .80, .48, 1), sign=(1., .82, .54, 1), flame=(1., .80, .46, 1), redlamp=(1., .22, .14, 1), red=(1., .2, .12, 1))
def solid(bags):
    p, nn, c, ix, seen = [], [], [], [], {}
    for b in bags:
        if not b.f: continue
        me = b.mesh('x', M); me.calc_loop_triangles(); V = np.concatenate(b.v); N3 = [tuple(round(v * 40) for v in q.vector) for q in me.corner_normals]; vi = [l.vertex_index for l in me.loops]
        for t in me.loop_triangles:
            col = RAW.get(b.m[t.polygon_index], (.3, .2, .1, .2))
            for l in t.loops:
                k = (id(b), vi[l], N3[l], col); j = seen.get(k)
                if j is None: j = seen[k] = len(p); v = V[vi[l]]; p.append(v); q = N3[l]; nn.append((q[0], q[2], -q[1])); c.append([min(255, round(x * 255)) for x in col])
                ix.append(j)
    print('solid', len(p), 'corners', len(ix) // 3, 'triangles'); return dict(p=b64(np.round(np.asarray(p) * 16), '<i2'), n=b64(nn, 'i1'), c=b64(c, 'u1'), i=b64(ix, '<u4' if len(p) > 65535 else '<u2'), wide=len(p) > 65535)
import extras
lb, lk = extras.lift(M); PROPS = dict(stuff=solid(O['props']['stuff']), lift=solid(lb + lk))
arc, run = O['arc'], O['run']; through(*room.ways())
R = dict(p=b64(np.round(np.asarray(P) * 8), '<i2'), u=b64(np.round(np.asarray(U) * 8), '<i2'), c=b64(C, 'u1'), i=b64(I, '<u4' if len(P) > 65535 else '<u2'), wide=len(P) > 65535, parts=parts, run=[[round(v, 4) for v in r] for r in run], arc=[[round(v, 2) for v in r] for r in arc], props=PROPS)
json.dump(R, open(out, 'w')); print(os.path.getsize(out) // 1024, 'KB', [p[0] for p in parts])
