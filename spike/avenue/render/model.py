"""The Avenue in the round, and one part of it rendered: python3 model.py <block> <part> <pixels a game unit> <samples> <work folder>

block   0, 1, 2: the three blocks (blocks.py, in the order of VARS in envx/env_chase.js); 3: our own pavement and what stands on it
part    facade   the house fronts, the garden behind the railings, everything fixed to them
        ground   the far pavement, the kerb and the road, with all the rest in its reflections
        posts    the lamps         flags    what stands out on the far pavement (tables, boards, buckets)
        kerb, near (block 3)       our pavement; and the bollard, box, lamp, bench and hydrant, each once
Writes <work folder>/renders/<block>_<part>.exr. The textures (textures.py) and the lifted art (lift.js) are read from the folder.

x runs along the street, y back from the house fronts (the road is toward -y), z up from the pavement; ten game units to one here. The
camera has no perspective, as the game's own picture has none: 8 degrees up for what stands, so the fronts are seen as fronts; for the
ground atan(PSY), 36.87 degrees, whose tangent is how the game's projection lays depth on the picture (strips.py stretches both back).
Everything is in every render, to light it and be reflected; only the part asked for is seen by the camera.
"""
import math
import os
import random
import sys
import time

import bpy
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
BLK, WHAT, PX, SPP, D = int(sys.argv[1]), sys.argv[2], float(sys.argv[3]), int(sys.argv[4]), os.path.abspath(sys.argv[5])+'/'
OUT = D+f'renders/{BLK}_{WHAT}.exr'; os.makedirs(D+'renders', exist_ok=True)
U = .1; BASE = 280; R = random.Random(11)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---------- meshes gathered by material ----------
M = {}
def quad(m, a, b, c, d, uv=None):
    V, F, T = M.setdefault((GRP, m), ([], [], [])); n = len(V); V += [a, b, c, d]; F.append((n, n+1, n+2, n+3)); T += uv or [(0, 0), (1, 0), (1, 1), (0, 1)]
def box(m, x0, x1, y0, y1, z0, z1):
    x0, x1, y0, y1, z0, z1 = [v*U for v in (x0, x1, y0, y1, z0, z1)]
    quad(m, (x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)); quad(m, (x1, y1, z0), (x0, y1, z0), (x0, y1, z1), (x1, y1, z1))
    quad(m, (x0, y1, z0), (x0, y0, z0), (x0, y0, z1), (x0, y1, z1)); quad(m, (x1, y0, z0), (x1, y1, z0), (x1, y1, z1), (x1, y0, z1))
    quad(m, (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)); quad(m, (x0, y1, z0), (x1, y1, z0), (x1, y0, z0), (x0, y0, z0))
def pane(m, x0, x1, y, z0, z1, uv=None):
    x0, x1, y, z0, z1 = [v*U for v in (x0, x1, y, z0, z1)]; quad(m, (x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1), uv)
# a piece of the game's own painting: x and screen y in the game's units
def art(m, x0, x1, sy0, sy1, y, zoff=0, big=None):
    u0, u1, v0, v1 = x0/1560, x1/1560, 1-(sy1-40)/250, 1-(sy0-40)/250
    X0, X1, Z0, Z1 = x0, x1, BASE-sy1, BASE-sy0
    if big: X0, X1, Z0, Z1 = big
    pane(m, X0, X1, y, Z0+zoff, Z1+zoff, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
def cyl(m, x, y, z0, z1, r0, r1=None, n=12):
    r1 = r0 if r1 is None else r1
    for i in range(n):
        a, b = i/n*math.tau, (i+1)/n*math.tau
        quad(m, *[((x+r*math.cos(t))*U, (y+r*math.sin(t))*U, z*U) for r, t, z in ((r0, a, z0), (r0, b, z0), (r1, b, z1), (r1, a, z1))])
    for i in range(n):
        a, b = i/n*math.tau, (i+1)/n*math.tau; c = (x*U, y*U, z1*U)
        quad(m, c, ((x+r1*math.cos(a))*U, (y+r1*math.sin(a))*U, z1*U), ((x+r1*math.cos(b))*U, (y+r1*math.sin(b))*U, z1*U), c)
def tube(m, P, r, n=6):
    for (a, b) in zip(P, P[1:]):
        d = np.array(b, float)-np.array(a, float); L = np.linalg.norm(d)
        if L < 1e-6: continue
        d /= L; s = np.cross(d, (0, 0, 1) if abs(d[2]) < .9 else (1, 0, 0)); s /= np.linalg.norm(s); t = np.cross(d, s); ra = r(a) if callable(r) else r
        for i in range(n):
            q = [math.cos(k/n*math.tau)*s*ra+math.sin(k/n*math.tau)*t*ra for k in (i, i+1)]
            quad(m, *[tuple((np.array(p)+o)*U) for p, o in ((a, q[0]), (a, q[1]), (b, q[1]), (b, q[0]))])
def ball(m, x, y, z, r, n=6):
    for j in range(n//2+1):
        for i in range(n):
            f = lambda i, j: ((x+r*math.sin(j/(n//2+1)*math.pi)*math.cos(i/n*math.tau))*U, (y+r*math.sin(j/(n//2+1)*math.pi)*math.sin(i/n*math.tau))*U, (z+r*math.cos(j/(n//2+1)*math.pi))*U)
            quad(m, f(i, j), f(i+1, j), f(i+1, j+1), f(i, j+1))

# ---------- the light ----------
LIGHTS = []
def lamp(x, y, z, p, col, r=1.5): LIGHTS.append(('P', x, y, z, p, col, r))
def area(x, y, z, w, h, p, col, rx=90): LIGHTS.append(('A', x, y, z, p, col, (w, h, rx)))
AMB = (1, .56, .22); WARM = (1, .62, .30); CYAN = (.25, .95, .85)

# ---------- a house ----------
def window(x, z, w, h, lit, arch=False, stone='trim', gild=False, box_=False, make=0, shut=None):
    # the reveal, the pane set back in it, the sashes, the sill and the head
    y = 3.2; k = R.randrange(8); row = R.randrange(3); pad = .003; v0 = 1-(row+1)/4 if lit else 0
    m = ('winL' if R.random() < .62 else 'winM') if lit else 'winD'
    pane(m, x, x+w, y, z, z+h, [(k/8+pad, v0+pad), ((k+1)/8-pad, v0+pad), ((k+1)/8-pad, v0+.25-pad), (k/8+pad, v0+.25-pad)])
    if lit: area(x+w/2, y-.8, z+h/2, w*.9, h*.9, 2.4 if m == 'winL' else 1.1, WARM)
    f = 'sash' if make != 2 else 'sashD'; t = 1.1 if make != 1 else 1.4
    for a, b in ((x, x+t), (x+w-t, x+w)): box(f, a, b, y-1.1, y, z, z+h)
    if make == 2:                                  # casements under a light of small panes
        for a in (z, z+h*.70-.5, z+h-t): box(f, x, x+w, y-1.3, y, a, a+1.1)
        box(f, x+w/2-.7, x+w/2+.7, y-1.2, y, z, z+h*.7)
        for i in (1, 2, 3): box(f, x+w*i/4-.25, x+w*i/4+.25, y-.7, y, z+h*.7, z+h)
        box(f, x, x+w, y-.7, y, z+h*.35-.25, z+h*.35+.25)
    else:
        for a in (z, z+h*.5-.6, z+h-t): box(f, x, x+w, y-1.3, y, a, a+1.1)
        for i in ((1, 2) if make == 0 else (1.5,)): box(f, x+w*i/3-.28, x+w*i/3+.28, y-.7, y, z, z+h)
        if make == 0:
            for i in (.25, .75): box(f, x, x+w, y-.7, y, z+h*i-.28, z+h*i+.28)
    box('dark', x, x+w, y+.05, y+.5, z, z+h)
    box(stone, x-2.6, x+w+2.6, -2.4, y, z-2.4, z)
    for q in (x-1.4, x+w-.4): box(stone, q, q+1.8, -1.6, 0, z-4.6, z-2.4)
    if shut and w < 16:
        for a in (x-6.4, x+w+1.0):
            box(shut, a, a+5.4, -1.3, -.3, z, z+h)
            for i in range(int(h/2.2)): box(shut, a+.8, a+4.6, -1.7, -1.2, z+1.2+i*2.2, z+2.2+i*2.2)
    if arch:
        n = 11; cx, cz = x+w/2, z+h-w/2
        for i in range(n):
            a = math.pi*(i+.5)/n; box(stone, cx+math.cos(a)*(w/2+1.8)-1.4, cx+math.cos(a)*(w/2+1.8)+1.4, -1.2, 1, cz+math.sin(a)*(w/2+1.8)-1.4, cz+math.sin(a)*(w/2+1.8)+1.4)
            a0, a1 = math.pi*i/n, math.pi*(i+1)/n; p = [(cx+w/2*math.cos(t), cz+w/2*math.sin(t)) for t in (a0, a1)]
            quad(stone, (p[0][0]*U, .05, p[0][1]*U), (p[1][0]*U, .05, p[1][1]*U), (p[1][0]*U, .05, (z+h+.1)*U), (p[0][0]*U, .05, (z+h+.1)*U))
        box(stone, cx-1.6, cx+1.6, -2.0, 1, z+h, z+h+4.2)
    else:
        box(stone, x-2.4, x+w+2.4, -1.0, 2, z+h, z+h+3.4); box(stone, x+w/2-1.6, x+w/2+1.6, -1.8, 1, z+h-.2, z+h+4.0)
        if gild:                                    # a little pediment on its brackets
            box(stone, x-3.4, x+w+3.4, -2.8, 1, z+h+3.4, z+h+4.6)
            for s in (-1, 1): quad(stone, ((x+w/2+s*(w/2+3.4))*U, -.28, (z+h+4.6)*U), ((x+w/2)*U, -.28, (z+h+8.6)*U), ((x+w/2)*U, .1, (z+h+8.6)*U), ((x+w/2+s*(w/2+3.4))*U, .1, (z+h+4.6)*U))
            quad(stone, ((x-3)*U, -.12, (z+h+4.6)*U), ((x+w+3)*U, -.12, (z+h+4.6)*U), ((x+w/2)*U, -.12, (z+h+8.2)*U), ((x+w/2)*U, -.12, (z+h+8.2)*U))
    if box_:
        box('timber', x-1, x+w+1, -5, -1.6, z, z+3)
        for i in range(70): leaf('leafG' if R.random() < .78 else R.choice(('bloom', 'bloomY')), x-1+R.random()*(w+2), -5.4+R.random()*3.8, z+2.4+R.random()*3.2, 1.0)
def leaf(m, x, y, z, s):
    a, b = R.random()*math.tau, R.uniform(-1.1, 1.1); ux, uy, uz = math.cos(a)*math.cos(b), math.sin(a)*math.cos(b), math.sin(b)
    c = R.random()*math.tau; vx, vy, vz = -math.sin(a)*math.cos(c)-math.cos(a)*math.sin(b)*math.sin(c), math.cos(a)*math.cos(c)-math.sin(a)*math.sin(b)*math.sin(c), math.cos(b)*math.sin(c)
    P = lambda i, j: ((x+ux*i*s+vx*j*s)*U, (y+uy*i*s+vy*j*s)*U, (z+uz*i*s+vz*j*s)*U)
    quad(m, P(-1, 0), P(0, -.5), P(1, 0), P(0, .5))
def wall(m, x0, x1, z0, z1, holes):
    # the front between its windows, with the depth of the reveals
    xs = sorted({x0, x1, *[h[0] for h in holes], *[h[0]+h[2] for h in holes]}); zs = sorted({z0, z1, *[h[1] for h in holes], *[h[1]+h[3] for h in holes]})
    for a, b in zip(xs, xs[1:]):
        for c, d in zip(zs, zs[1:]):
            if any(a >= h[0]-.01 and b <= h[0]+h[2]+.01 and c >= h[1]-.01 and d <= h[1]+h[3]+.01 for h in holes): continue
            pane(m, a, b, 0, c, d)
    for hx, hz, w, h in holes:
        for (p, q) in (((hx, 0), (hx, 3.4)), ((hx+w, 3.4), (hx+w, 0))): quad(m, (p[0]*U, p[1]*U, hz*U), (q[0]*U, q[1]*U, hz*U), (q[0]*U, q[1]*U, (hz+h)*U), (p[0]*U, p[1]*U, (hz+h)*U))
        quad(m, (hx*U, .34, (hz+h)*U), ((hx+w)*U, .34, (hz+h)*U), ((hx+w)*U, 0, (hz+h)*U), (hx*U, 0, (hz+h)*U))
def chimney(x, z, w=11):
    box('brickD', x, x+w, 12, 22, z-20, z+16); box('trim', x-1, x+w+1, 11, 23, z+16, z+18); box('trim', x-.4, x+w+.4, 11.5, 22.5, z+11, z+12)
    for i in range(3): cyl('pot', x+w*(i+.5)/3, 17, z+18, z+18+R.uniform(5, 8), 1.5, 1.2, 8)
def aerial(x, z):
    tube('iron', [(x, 10, z), (x, 10, z+18)], .35, 4)
    for i, q in enumerate((17, 14.6, 12.4)): tube('iron', [(x-6+i, 10, z+q), (x+6-i, 10, z+q)], .28, 4)
def mansard(x0, x1, z, rh, dorm, chim, r):
    s = 9
    P = [(x0-2, -1.5, z), (x1+2, -1.5, z), (x1-1, s, z+rh), (x0+1, s, z+rh)]; quad('slate', *[(a*U, b*U, c*U) for a, b, c in P])
    P = [(x0+1, s, z+rh), (x1-1, s, z+rh), (x1-1, 60, z+rh+7), (x0+1, 60, z+rh+7)]; quad('slate', *[(a*U, b*U, c*U) for a, b, c in P])
    for a, b in ((x0-2, x0+1), (x1+2, x1-1)): quad('brickD', (a*U, -.15, z*U), (b*U, s*U, (z+rh)*U), (b*U, 6, (z+rh+7)*U), (b*U, 6, (z)*U))
    box('lead', x0, x1, s-1, s+1.4, z+rh-.6, z+rh+.9)
    n = max(2, round((x1-x0)/dorm))
    for i in range(n):
        cx = x0+(i+.5)*(x1-x0)/n; w, h, b = 9, 14, z+4
        lit = r() < .38; k = R.randrange(8); v0 = 1-(R.randrange(3)+1)/4 if lit else 0
        pane('winL' if lit else 'winD', cx-w/2, cx+w/2, .6, b, b+h, [(k/8+.004, v0+.004), ((k+1)/8-.004, v0+.004), ((k+1)/8-.004, v0+.246), (k/8+.004, v0+.246)])
        if lit: area(cx, -.3, b+h/2, w*.8, h*.8, .5, WARM)
        for a, c in ((cx-w/2-1.6, cx-w/2), (cx+w/2, cx+w/2+1.6)): box('trimD', a, c, -1, 12, b-1.6, b+h)
        box('trimD', cx-w/2-2, cx+w/2+2, -1.6, 2, b-2, b); box('sash', cx-.35, cx+.35, 0, .6, b, b+h); box('sash', cx-w/2, cx+w/2, 0, .6, b+h*.5-.4, b+h*.5+.4)
        t = b+h; q = 'lead'
        for sgn in (-1, 1): quad(q, (cx*U, -.25, (t+6)*U), ((cx+sgn*(w/2+3))*U, -.25, (t-.6)*U), ((cx+sgn*(w/2+3))*U, 1.4, (t-.6)*U), (cx*U, 1.4, (t+6)*U))
        quad('trimD', ((cx-w/2-2)*U, -.12, t*U), ((cx+w/2+2)*U, -.12, t*U), (cx*U, -.12, (t+5.4)*U), (cx*U, -.12, (t+5.4)*U))
    for c in chim: chimney(c, z+rh)
def house(b):
    x0, x1, top, gz = b['x0'], b['x1'], BASE-b['top'], b.get('shopH', 58); w = x1-x0; r = random.Random(b['seed']).random; mat = b['mat']
    fl = b.get('floors', 2); fh = (top-6-gz-7)/fl; cols = b.get('cols') or max(2, int(w/34)); holes = []; wins = []
    for i in range(fl):
        for j in range(cols):
            ww = min(15, w/cols*.46); wh = fh*.66; wx = x0+(j+.5)*w/cols-ww/2; wz = top-6-i*fh-fh*.14-wh; holes.append((wx, wz, ww, wh)); wins.append((wx, wz, ww, wh, r() < b.get('lit', .3), i))
    wall(mat, x0, x1, gz, top, holes); mk = b['seed']//2 % 3; sh = b.get('shut')
    for i in range(1, fl): zz = top-6-i*fh+fh*.02; box(b.get('trim', 'trim'), x0-1, x1+1, -1.7, .4, zz-1.3, zz+1.3); box('trimD', x0-.4, x1+.4, -.9, .4, zz-2.2, zz-1.3)
    if b.get('order'):
        for j in range(cols+1): q = min(max(x0+j*w/cols, x0+4), x1-4); box(b.get('trim', 'trim'), q-3.2, q+3.2, -1.5, .3, gz+7, top-4); box(b.get('trim', 'trim'), q-4.2, q+4.2, -2.4, .3, gz+7, gz+11); box(b.get('trim', 'trim'), q-4.2, q+4.2, -2.4, .3, top-8, top-4)
    px = x1-3 if b['seed'] % 4 == 1 else x0+3; cyl('iron', px, -2.0, 4, top-2, .9, n=7); [cyl('iron', px, -2.0, z, z+1.4, 1.4, n=7) for z in range(20, int(top)-6, 26)]
    for wx, wz, ww, wh, lit, i in wins:
        window(wx, wz, ww, wh, lit, b.get('arch') and i == 0, b.get('trim', 'trim'), b.get('gild') and i == fl-1, b.get('boxes') and i == fl-1 and r() < .7, mk, sh)
        if b.get('balcony') == i:
            box('trim', wx-7, wx+ww+7, -8, 0, wz-4.4, wz-2.4)
            for k in range(13): cyl('iron', wx-6.4+k*(ww+12.8)/12, -7.4, wz-2.4, wz+6.4, .32, n=5)
            box('gold', wx-7, wx+ww+7, -7.9, -7, wz+6.2, wz+7)
    pane(mat, x0, x1, .3, 0, gz+3)
    for a, b2 in ((x0, 60), (x1, 60)): quad(mat, (a*U, 0, 0), (a*U, 6, 0), (a*U, 6, top*U), (a*U, 0, top*U))
    if mat.startswith('brick'):
        for qx, s in ((x0, 1), (x1, -1)):
            z = gz+2; k = 0
            while z+6 < top-6: qw = 9.5 if k % 2 else 5.8; box('trim', min(qx, qx+s*qw), max(qx, qx+s*qw), -.9, .5, z, z+5.9); z += 6.5; k += 1
    # the cornice over the shop, on its brackets
    box('trim', x0-3, x1+3, -5, 1, gz+2.6, gz+7); box('trim', x0-2, x1+2, -3.4, 1, gz, gz+2.6)
    for k in range(int(w/5)): box('trimD', x0+2+k*5, x0+4+k*5, -4.4, 0, gz+.4, gz+2.6)
    rf = b.get('roof')
    if rf == 'mansard': box('trim', x0-3, x1+3, -4.5, 2, top-4, top); mansard(x0, x1, top, b.get('rh', 26), b.get('dorm', 38), b.get('chim', ()), r)
    elif rf == 'gable':
        cx = (x0+x1)/2; rh = 36; quad('plaster', (x0*U, 0, top*U), (x1*U, 0, top*U), (cx*U, 0, (top+rh)*U), (cx*U, 0, (top+rh)*U))
        for s in (x0-4, x1+4): quad('slate', (s*U, -.4, (top-3)*U), (cx*U, -.4, (top+rh+1)*U), (cx*U, 6, (top+rh+1)*U), (s*U, 6, (top-3)*U))
        box('trim', x0-3, x1+3, -3, 1, top-3, top)
    else:
        box('trim', x0-4, x1+4, -6, 4, top, top+5); box('trim', x0-2.5, x1+2.5, -3.6, 4, top-4, top)
        for k in range(int(w/6)): box('trimD', x0+2+k*6, x0+4.4+k*6, -5.2, 0, top-3.6, top)
        if b.get('balus'):
            for k in range(int(w/5)): cyl('trim', x0+3+k*5, 0, top+5, top+12, 1.3, .8, 7)
            box('trim', x0-2, x1+2, -2.4, 2.4, top+12, top+14.6)
        else: box(mat, x0-1, x1+1, -1, 3, top+5, top+10); box('trim', x0-2, x1+2, -2, 4, top+10, top+12)
        for c in b.get('chim', ()): chimney(c, top+8)
        if b['seed'] % 3 == 0: aerial(x0+w*.3, top+8)
def shop(b, paint, door, awn=None, shut=False, pw=5):
    x0, x1, gz = b['x0']+6, b['x1']-6, 58; w = x1-x0
    box(paint, x0, x1, -1, 0, 0, gz)
    for a, c in ((x0-1, x0+5), (x1-5, x1+1)): box(paint, a, c, -4, 0, 0, gz-1); box('trim', a-.5, c+.5, -4.6, 0, 0, 4); box(paint, a-.8, c+.8, -6, 0, gz-6, gz-.5); box('gold', a-.8, c+.8, -6.2, -5.4, gz-1.4, gz-.6)
    # the name board, leaned out a little, the game's own lettering on it
    box(paint, x0+4, x1-4, -4.4, 0, gz-17, gz-1); art('sign', x0+4, x1-4, BASE-gz+.2, BASE-gz+15.8, -4.6); box('gold', x0+4, x1-4, -5, -4.2, gz-17.2, gz-16.4)
    wz1 = gz-18
    if shut: art('flat', x0+4, x1-4, BASE-wz1, BASE-1, -1.4); return
    dx, dw = door; a, c = (x0+5, dx-3) if dx > x0+w/2 else (dx+dw+3, x1-5)
    art('shopw', a, c, BASE-wz1, BASE-7.4, -1.2); box(paint, a-1, c+1, -3.4, 0, 0, 7)
    n = 3
    for i in range(n+1): box(paint, a+(c-a)*i/n-.7, a+(c-a)*i/n+.7, -2.6, -.8, 6, wz1)
    box(paint, a, c, -2.6, -.8, wz1-1.6, wz1); box('gold', a-1, c+1, -3.6, -2.8, 6.8, 7.4)
    for i in range(n): box(paint, a+(c-a)*(i+.12)/n, a+(c-a)*(i+.88)/n, -3.9, -3, 1.6, 5.6)
    art('shopw', dx, dx+dw, BASE-wz1-1, BASE-20, -1.1); box(paint, dx, dx+dw, -1.6, -.6, 0, 19); box('gold', dx+1, dx+dw-1, -1.9, -1.4, 1, 3.4)
    for q in (dx-.8, dx+dw-.6): box(paint, q, q+1.4, -2.6, 0, 0, wz1)
    box('trim', dx-3, dx+dw+3, -6, 0, 0, 1.6)
    area((a+c)/2, -2.2, (7+wz1)/2, (c-a)*.95, (wz1-7)*.9, 44*(c-a)/90*b.get('glow', 1), WARM, 78); area(dx+dw/2, -2, 28, dw*.8, 16, 2.5, WARM)
    # two brass lamps over the board
    for q in (.27, .73): lamp(x0+w*q, -11, gz+1, 5.0, AMB, .8); tube('gold', [(x0+w*q, 0, gz+3), (x0+w*q, -7, gz+4.6), (x0+w*q, -10.6, gz+2.6)], .45, 5); cyl('gold', x0+w*q, -11, gz+.8, gz+3, 2.4, 1, 8)
    if awn: awning(x0+5, x1-5, wz1+1, awn)
def awning(x0, x1, z, cols, out=14, drop=11):
    n = round((x1-x0)/6.5); s = (x1-x0)/n
    for i in range(n):
        a, c = x0+i*s, x0+(i+1)*s; m = cols[i % 2]
        quad(m, (a*U, -out*U, (z-drop)*U), (c*U, -out*U, (z-drop)*U), (c*U, -.1, z*U), (a*U, -.1, z*U))
        quad(m, (a*U, -out*U, (z-drop-3)*U), (c*U, -out*U, (z-drop-3)*U), (c*U, -out*U, (z-drop)*U), (a*U, -out*U, (z-drop)*U))
        quad(m, (a*U, -out*U, (z-drop-3)*U), ((a+c)/2*U, -out*U, (z-drop-4.4)*U), ((a+c)/2*U, -out*U, (z-drop-4.4)*U), (c*U, -out*U, (z-drop-3)*U))

# (blocks.py is run here, in this file's own names: it is the layout, this is the tools it is built with)
exec(compile(open(os.path.join(HERE, 'blocks.py')).read(), 'blocks.py', 'exec'))

# ---------- materials ----------
def mat(name, base, rough=.6, metal=0, emit=None, es=0, spec=.5, coat=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree.nodes; p = n.get('Principled BSDF') or n.new('ShaderNodeBsdfPrincipled')
    p.inputs['Base Color'].default_value = (*base, 1); p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal; p.inputs['Specular IOR Level'].default_value = spec; p.inputs['Coat Weight'].default_value = coat; p.inputs['Coat Roughness'].default_value = .08
    if emit: p.inputs['Emission Color'].default_value = (*emit, 1); p.inputs['Emission Strength'].default_value = es
    m.cycles.emission_sampling = 'NONE'; return m, m.node_tree, p
def grit(t, p, base, scale=3, amt=.5, bump=.25, streak=.45):
    # the weather on it: patches, and rain runs down it
    n, l = t.nodes, t.links; co = n.new('ShaderNodeTexCoord'); a = n.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value = scale; a.inputs['Detail'].default_value = 8; l.new(co.outputs['Object'], a.inputs['Vector'])
    mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (2.2, 2.2, .16); l.new(co.outputs['Object'], mp.inputs['Vector']); s = n.new('ShaderNodeTexNoise'); s.inputs['Scale'].default_value = 1.6; s.inputs['Detail'].default_value = 5; l.new(mp.outputs[0], s.inputs['Vector'])
    r = n.new('ShaderNodeMapRange'); r.inputs[1].default_value = .3; r.inputs[2].default_value = .7; r.inputs[3].default_value = 1-amt; r.inputs[4].default_value = 1+amt; l.new(a.outputs[0], r.inputs[0])
    r2 = n.new('ShaderNodeMapRange'); r2.inputs[1].default_value = .35; r2.inputs[2].default_value = .65; r2.inputs[3].default_value = 1-streak; r2.inputs[4].default_value = 1.1; l.new(s.outputs[0], r2.inputs[0])
    m = n.new('ShaderNodeMath'); m.operation = 'MULTIPLY'; l.new(r.outputs[0], m.inputs[0]); l.new(r2.outputs[0], m.inputs[1]); v = n.new('ShaderNodeVectorMath'); v.operation = 'SCALE'
    if isinstance(base, tuple): v.inputs[0].default_value = base
    else: l.new(base, v.inputs[0])
    l.new(m.outputs[0], v.inputs['Scale']); l.new(v.outputs[0], p.inputs['Base Color'])
    f = n.new('ShaderNodeTexNoise'); f.inputs['Scale'].default_value = 14; f.inputs['Detail'].default_value = 6; l.new(co.outputs['Object'], f.inputs['Vector']); return f, co
def course(name, c1, c2, mortar, bw, rh, ms, rough=.7, bump=.5, amt=.5, streak=.28):
    m, t, p = mat(name, c1, rough); n, l = t.nodes, t.links; co = n.new('ShaderNodeTexCoord'); s = n.new('ShaderNodeSeparateXYZ'); l.new(co.outputs['Object'], s.inputs[0]); ad = n.new('ShaderNodeMath'); l.new(s.outputs[0], ad.inputs[0]); l.new(s.outputs[1], ad.inputs[1]); c = n.new('ShaderNodeCombineXYZ'); l.new(ad.outputs[0], c.inputs[0]); l.new(s.outputs[2], c.inputs[1])
    b = n.new('ShaderNodeTexBrick'); b.inputs['Scale'].default_value = 1; b.inputs['Brick Width'].default_value = bw; b.inputs['Row Height'].default_value = rh; b.inputs['Mortar Size'].default_value = ms; b.inputs['Mortar Smooth'].default_value = .3; b.inputs['Bias'].default_value = 0; b.inputs[1].default_value = (*c1, 1); b.inputs[2].default_value = (*c2, 1); b.inputs[3].default_value = (*mortar, 1); l.new(c.outputs[0], b.inputs[0])
    f, _ = grit(t, p, b.outputs[0], .5, amt, streak=streak); mx = n.new('ShaderNodeMath'); mx.operation = 'MULTIPLY_ADD'; l.new(b.outputs[1], mx.inputs[0]); mx.inputs[1].default_value = -1; l.new(f.outputs[0], mx.inputs[2]); bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .035; l.new(mx.outputs[0], bp.inputs['Height']); l.new(bp.outputs[0], p.inputs['Normal'])
def plain(name, base, rough=.6, amt=.4, **k):
    m, t, p = mat(name, base, rough, **k); f, _ = grit(t, p, base, .8, amt); bp = t.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .25; bp.inputs['Distance'].default_value = .03; t.links.new(f.outputs[0], bp.inputs['Height']); t.links.new(bp.outputs[0], p.inputs['Normal'])
course('brick', (.115, .058, .040), (.070, .036, .028), (.055, .048, .042), .42, .145, .013); course('brickR', (.20, .075, .042), (.13, .048, .030), (.075, .062, .052), .42, .145, .013); course('brickD', (.05, .034, .030), (.032, .022, .02), (.03, .026, .024), .42, .145, .013); course('brickD2', (.085, .052, .044), (.052, .032, .030), (.045, .04, .036), .42, .145, .013)
course('stone', (.26, .225, .175), (.21, .18, .14), (.05, .042, .035), 2.6, .82, .035, .62, .5, .4); course('stone2', (.20, .185, .165), (.16, .15, .135), (.04, .036, .034), 2.6, .82, .035, .62, .5, .4)
course('stuccoR', (.23, .175, .145), (.225, .17, .14), (.05, .036, .03), 40, .78, .055, .62, .9, .35, .25); course('stoneR', (.25, .22, .18), (.21, .185, .15), (.03, .026, .022), 1.8, .64, .05, .62, .9, .4, .3); course('stoneG', (.135, .135, .14), (.10, .10, .108), (.03, .03, .032), 2.2, .7, .035, .6, .6, .5, .35)
course('slate', (.045, .055, .062), (.03, .036, .042), (.008, .009, .01), .5, .30, .02, .32, .6, .5, .2)
plain('trim', (.27, .245, .205), .6); plain('trimD', (.10, .095, .085), .6); plain('plaster', (.16, .13, .11), .7); plain('stucco', (.23, .175, .145), .62, .45); plain('kerb', (.17, .155, .14), .35); plain('lawn', (.012, .022, .008), .9); plain('lead', (.09, .10, .105), .35)
for n, c in (('oxblood', (.13, .018, .014)), ('navy', (.018, .026, .042)), ('green', (.014, .050, .036)), ('black', (.012, .012, .013)), ('timber', (.03, .018, .01))): mat(n, c, .28, coat=.5)
mat('sash', (.24, .215, .18), .4); mat('sashD', (.03, .045, .04), .35, coat=.4); mat('hedge', (.006, .010, .005), .9); mat('red', (0, 0, 0), emit=(1, .10, .05), es=20); mat('neon', (0, 0, 0), emit=(1, .16, .24), es=14); mat('pillar', (.16, .012, .014), .26, coat=.7); mat('bench', (.07, .036, .018), .4); mat('tarp', (.016, .034, .055), .5); mat('lancet', (0, 0, 0), emit=(1, .46, .20), es=1.1, coat=.5); mat('dark', (.004, .004, .004), .9); mat('iron', (.012, .013, .014), .32, coat=.4); mat('gold', (.80, .47, .14), .30, metal=1); mat('pot', (.20, .07, .035), .7); mat('bark', (.05, .036, .026), .8)
mat('clothG', (.018, .075, .050), .75); mat('clothC', (.42, .37, .27), .75); mat('leafG', (.03, .06, .015), .6); mat('bloom', (.42, .05, .07), .6); mat('bloomY', (.60, .36, .05), .6); mat('bloomW', (.55, .48, .52), .6); mat('clothP', (.060, .026, .085), .75); mat('clothR', (.17, .016, .026), .75); mat('clothR2', (.075, .010, .016), .75); mat('leafT', (.085, .060, .014), .5); mat('leafT2', (.19, .075, .014), .5)
mat('glowp', (0, 0, 0), emit=(1, .66, .30), es=7); mat('bulb', (0, 0, 0), emit=(1, .74, .40), es=26); mat('flame', (0, 0, 0), emit=(1, .60, .24), es=15); mat('elven', (0, 0, 0), emit=(.45, 1, .92), es=26)
def pic(name, img, es, alb=0, rough=.12, cs='sRGB', gain=1.0, coat=.0):
    m, t, p = mat(name, (0, 0, 0), rough, coat=coat); i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(img, check_existing=True); i.extension = 'EXTEND'
    g = t.nodes.new('ShaderNodeGamma'); g.inputs[1].default_value = gain; t.links.new(i.outputs[0], g.inputs[0])
    if es: t.links.new(g.outputs[0], p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value = es
    if alb: v = t.nodes.new('ShaderNodeVectorMath'); v.operation = 'SCALE'; v.inputs['Scale'].default_value = alb; t.links.new(i.outputs[0], v.inputs[0]); t.links.new(v.outputs[0], p.inputs['Base Color'])
A_ = D+'art%d.png' % min(BLK, 2)
pic('shopw', A_, 2.6, gain=1.25, coat=.6); pic('sign', A_, .9, .8, .3, gain=1.5); pic('signC', A_, 2.6, .5, .3, gain=1.35); pic('signL', A_, 3.0, .5, .3, gain=1.5); pic('signS', A_, .55, 1.6, .5, gain=1.6); pic('board', A_, 3.0, gain=1.2); pic('flat', A_, 0, 1.0, .4); pic('flat2', A_, .06, 1.8, .5); pic('plate', A_, .25, 1.0, .3); pic('rose', A_, 5.0, gain=1.15, coat=.5)
pic('winL', D+'win2.png', 2.1, coat=.7); pic('winM', D+'win2.png', .95, coat=.8); pic('winD', D+'win2.png', .6, coat=1)
# the wet ground: the puddles are mirrors, the asphalt between them only shines
m, t, p = mat('ground', (.04, .04, .04)); n, l = t.nodes, t.links
def tex(f, cs): i = n.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(D+''+f); i.image.colorspace_settings.name = cs; i.extension = 'REPEAT'; return i
c, h, w = tex(f'g{BLK}_col.png', 'sRGB'), tex(f'g{BLK}_h.png', 'Non-Color'), tex(f'g{BLK}_wet.png', 'Non-Color'); l.new(c.outputs[0], p.inputs['Base Color'])
r = n.new('ShaderNodeMapRange'); r.inputs[3].default_value = .20; r.inputs[4].default_value = .06; l.new(w.outputs[0], r.inputs[0]); l.new(r.outputs[0], p.inputs['Roughness'])
r = n.new('ShaderNodeMapRange'); r.inputs[3].default_value = 1.75; r.inputs[4].default_value = 2.5; l.new(w.outputs[0], r.inputs[0]); l.new(r.outputs[0], p.inputs['IOR'])
tg = n.new('ShaderNodeTangent'); tg.direction_type = 'UV_MAP'; l.new(tg.outputs[0], p.inputs['Tangent']); p.inputs['Anisotropic'].default_value = .75; p.inputs['Anisotropic Rotation'].default_value = .25
bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .55; bp.inputs['Distance'].default_value = .16; l.new(h.outputs[0], bp.inputs['Height']); l.new(bp.outputs[0], p.inputs['Normal'])

for (g, m), (V, F, T) in M.items():
    me = bpy.data.meshes.new(g+m); me.from_pydata(V, [], F); uv = me.uv_layers.new(); uv.data.foreach_set('uv', np.array(T, np.float32).ravel()); me.materials.append(bpy.data.materials[m]); me.update()
    o = bpy.data.objects.new(g+m, me); sc.collection.objects.link(o); o.visible_camera = g == WHAT
    if WHAT == 'ground' and g == 'flags': o.visible_glossy = True
for L in LIGHTS:
    k, x, y, z, pw, col, e = L; d = bpy.data.lights.new('l', 'POINT' if k == 'P' else 'AREA'); d.energy = pw; d.color = col; o = bpy.data.objects.new('l', d); o.location = (x*U, y*U, z*U); sc.collection.objects.link(o); o.visible_camera = False; o.visible_glossy = False
    if k == 'P': d.shadow_soft_size = e*U
    else: d.shape = 'RECTANGLE'; d.size, d.size_y = e[0]*U, e[1]*U; o.rotation_euler = (math.radians(e[2]), 0, 0)
# the night over it: a green-black sky, and the moon behind the roofs
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; bg = wd.node_tree.nodes.get('Background') or wd.node_tree.nodes.new('ShaderNodeBackground'); bg.inputs[0].default_value = (.035, .062, .058, 1); bg.inputs[1].default_value = .9
s = bpy.data.lights.new('moon', 'SUN'); s.energy = .10; s.angle = .12; s.color = (.62, .88, .82); o = bpy.data.objects.new('moon', s); o.rotation_euler = (math.radians(-48), math.radians(-26), 0); sc.collection.objects.link(o)

# ---------- the camera: no perspective, as the game sees it ----------
GR = math.degrees(math.atan(.75)); th = {'facade': 8, 'posts': 8, 'flags': 8, 'near': 8, 'ground': GR, 'kerb': GR}[WHAT]; Z0, Z1 = {'facade': (-6, 250), 'posts': (-8, 162), 'flags': (-6, 34), 'near': (-8, 58), 'ground': (-204, 8), 'kerb': (-366, -170)}[WHAT]
X0, X1 = (0, 1560) if BLK < 3 else (0, 1170) if WHAT == 'kerb' else (0, 440); a = math.radians(th); cs = math.cos(a)
cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co; cam.clip_end = 400
sc.render.resolution_x = round((X1-X0)*PX); sc.render.resolution_y = round((Z1-Z0)*PX*cs); cam.ortho_scale = max((X1-X0)*U, (Z1-Z0)*U*cs)
ref = -2.72*10 if WHAT == 'near' else 0; mid = (Z0+Z1)/2*U
dirv = np.array([0, math.cos(a), -math.sin(a)]); up = np.array([0, math.sin(a), math.cos(a)]); P = np.array([(X0+X1)/2*U, 0, 0])+up*mid*cs-dirv*120
if WHAT in ('near',): P += np.array([0, ref, 0])-0*dirv
co.location = P; co.rotation_euler = (math.radians(90-th), 0, 0)
r = sc.render; r.engine = 'CYCLES'; r.film_transparent = True; r.filepath = OUT; r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_mode = 'RGBA'; r.image_settings.color_depth = '16'
c = sc.cycles; c.samples = SPP; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 5; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.transmission_bounces = 0; c.sample_clamp_indirect = 1.5; c.sample_clamp_direct = 60; c.caustics_reflective = False; c.caustics_refractive = False; c.device = 'CPU'; c.pixel_filter_type = 'BLACKMAN_HARRIS'
sc.view_settings.view_transform = 'Raw' if 'Raw' in [v.name for v in type(sc.view_settings).bl_rna.properties['view_transform'].enum_items] else 'Standard'
t0 = time.time(); bpy.ops.render.render(write_still=True); print('DONE', WHAT, r.resolution_x, r.resolution_y, round(time.time()-t0), 's', sum(len(v[1]) for v in M.values()), 'faces', len(LIGHTS), 'lights')
