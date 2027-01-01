"""The light on the Lantern's solid front, worked out once: what falls on every point of it from its own lamps (soft shadows), from the night, and from the rest of the front
(two bounces). It is kept a point at a time, by its number, in spike/three/lantern_lit.js. Run `node front.mjs` first, and both again whenever lanternshape.js changes.
pip install embreex numpy"""
import json, base64, sys, time, os
import numpy as np
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh
os.chdir(os.path.dirname(os.path.abspath(__file__)))
Q = float(sys.argv[1]) if len(sys.argv) > 1 else 1.0; rng = np.random.default_rng(7); t0 = time.time()
P = np.fromfile('front_p.bin', np.float32).reshape(-1, 3); N = np.fromfile('front_n.bin', np.float32).reshape(-1, 3); C = np.fromfile('front_c.bin', np.float32).reshape(-1, 3); M = np.fromfile('front_m.bin', np.uint8); I = np.fromfile('front_i.bin', np.uint32).reshape(-1, 3).astype(np.int64); G = json.load(open('front_glows.json'))
nv = len(P); solid = M[I[:, 0]] != 6; F = I[solid]; scene = rtcore_scene.EmbreeScene(); TriangleMesh(scene, P[F].astype(np.float32))
alb = np.clip(C, 0, 1) ** 2.2; alb[M == 2] = alb[M == 2] * .5 + .25 * np.array([1., .62, .25]) * alb[M == 2].max(1, keepdims=True)
# which faces each point is a corner of
order = np.argsort(I.ravel(), kind='stable'); start = np.searchsorted(I.ravel()[order], np.arange(nv + 1)); face_of = order // 3; deg = np.maximum(1, np.diff(start))
def spots(k):
    """where a point is looked at from: a little way in on one of its faces, and off it"""
    f = I[face_of[np.minimum(start[:-1] + (rng.random(nv) * deg).astype(np.int64), len(face_of) - 1)]]; a = rng.random((nv, 1)); b = rng.random((nv, 1)); s = np.sqrt(a); q = P[f[:, 0]] * (1 - s) + P[f[:, 1]] * s * (1 - b) + P[f[:, 2]] * s * b; w = .15 + .35 * rng.random((nv, 1)); return P * (1 - w) + q * w + N * .22
def shut(o, d, dist):
    return scene.run(o.astype(np.float32), d.astype(np.float32), dists=dist.astype(np.float32), query='OCCLUDED') >= 0
E = np.zeros((nv, 3)); S = max(2, int(14 * Q)); POWER = 520.
for u, h, w, k, col, r in G:
    e = np.zeros(nv)
    for s in range(S):
        o = spots(s); v = rng.normal(size=(nv, 3)); v /= np.linalg.norm(v, axis=1, keepdims=True); L = np.array([u, h, w]) + v * r - o; d = np.linalg.norm(L, axis=1); L /= d[:, None]; n = np.maximum(0, (N * L).sum(1)); near = np.flatnonzero((n > 0) & (d < 520)); 
        if not len(near): continue
        # (short of the lamp itself: its own bars and roof stand round it)
        b = shut(o[near], L[near], np.maximum(.1, d[near] - r * 1.9)); x = n[near] / (d[near] ** 2 + 40.) * (~b); e[near] += x
    E += (e / S)[:, None] * k * POWER * np.array(col)
print('lamps', round(time.time() - t0, 1), 's', E.max(), np.percentile(E.max(1), [50, 90, 99])); direct = E.copy()
def night(o, d):
    """what comes from out there: the sky over the houses across, their lit windows, the wet street with the lamps in it"""
    y = d[:, 1]; out = np.zeros((len(d), 3)); up = np.clip(y * 1.6, 0, 1)[:, None]; out += np.array([.016, .026, .030]) * (.5 + .9 * up); out[y < .12] = np.array([.024, .022, .021]); g = y < -.03; t = np.where(g, -o[:, 1] / np.minimum(y, -.03), 0); x = o + d * t[:, None]; k = np.exp(-((x[:, 2] - 10) / 90.) ** 2) * np.exp(-(np.abs(x[:, 0]) / 330.) ** 4); out[g] = (np.array([.120, .078, .040]) * k[:, None] + np.array([.018, .017, .018]))[g]; return out * 1.25
def bounce(E, rays):
    B = alb * E; out = np.zeros((nv, 3)); W = np.zeros(nv)
    for s in range(rays):
        o = spots(s); a = rng.random(nv); b = rng.random(nv) * 2 * np.pi; r = np.sqrt(a); t = np.where(np.abs(N[:, 1:2]) < .9, [[0., 1., 0.]], [[1., 0., 0.]]); X = np.cross(t, N); X /= np.linalg.norm(X, axis=1, keepdims=True) + 1e-9; Y = np.cross(N, X); d = X * (r * np.cos(b))[:, None] + Y * (r * np.sin(b))[:, None] + N * np.sqrt(1 - a)[:, None]; res = scene.run(o.astype(np.float32), d.astype(np.float32), query='INTERSECT', output=1); hit = res['primID']; ok = np.ones(nv, bool); c = night(o, d); h = np.flatnonzero(hit >= 0); f = F[hit[h]]; uu = res['u'][h][:, None]; vv = res['v'][h][:, None]; nn = N[f[:, 0]] * (1 - uu - vv) + N[f[:, 1]] * uu + N[f[:, 2]] * vv; back = ((nn * d[h]).sum(1) > .25); c[h] = B[f[:, 0]] * (1 - uu - vv) + B[f[:, 1]] * uu + B[f[:, 2]] * vv; near = back & (res['tfar'][h] < 2.5); c[h[back]] *= .35; ok[h[near]] = False; out += c * ok[:, None]; W += ok
    return out / np.maximum(1, W)[:, None], W / rays
R = max(8, int(110 * Q)); ind, open1 = bounce(direct, R); print('first bounce', round(time.time() - t0, 1), 's'); ind, open1 = bounce(direct + ind, R); E = direct + ind * 1.0; print('second', round(time.time() - t0, 1), 's')
# points that stand in one place and face one way have one light
key = np.round(np.concatenate([P * 20, N * 6], 1)).astype(np.int64); _, inv = np.unique(key, axis=0, return_inverse=True); inv = inv.ravel(); cnt = np.bincount(inv); E = np.stack([np.bincount(inv, E[:, k]) / cnt for k in range(3)], 1)[inv]
np.save('front_E.npy', E); top = 6.0; q = np.clip(np.sqrt(np.clip(E, 0, None) / top), 0, 1); b = np.round(q * 255).astype(np.uint8)
open('../../../spike/three/lantern_lit.js', 'w').write('// The light on every point of the Lantern\'s front, by its number: made by docs/art/street/front_light.py, never by hand. A byte a colour, the root of it over TOP.\nexport const POINTS = %d, TOP = %g;\nexport const LIT = \'%s\';\n' % (nv, top, base64.b64encode(b.tobytes()).decode())); print('done', round(time.time() - t0, 1), 's', nv, np.percentile(E.max(1), [5, 50, 90, 99]))
