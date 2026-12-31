# shots.py: every picture the hallway needs. python3 shots.py out_dir [names]; Q size, SPP how fine. What is there already is left alone.
import sys, os, time, bpy
H = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [H, os.path.join(H, '..', 'ballroom')]
import hall; from view import cam, cycles, see
out = sys.argv[1]; want = sys.argv[2:]; os.makedirs(out, exist_ok=True); SPP = int(os.environ.get('SPP', 40)); Q = float(os.environ.get('Q', 1.))
# each picture's box in the page's own units (x + .2 d, h + .75 d), and how many pixels a unit
BOX = {'hall': (-60, 990, -150, 640, 2.5), 'office': (-560, 30, -150, 640, 2.5), 'desk': (-376, -220, 62, 178, 7.), 'charge': (-266, -232, 120, 146, 9.), 'case': (-146, -32, 206, 292, 8.), 'cover': (130, 690, -60, 262, 2.5), 'open': (690, 990, -150, 360, 2.5)}
for i, (x, a, c) in enumerate(hall.COVER): BOX['slab%d' % i] = (x - 20 + .2 * a, x + 21 + .2 * c, .75 * a - 4, 84 + .75 * c + 4, 3.)
def go(n, spp, alpha=False):
    f = os.path.join(out, n + '.exr')
    if want and not any(n.startswith(w) for w in want) or os.path.exists(f): return
    t = time.time(); *b, p = BOX[n]; cam(*b, p * Q); cycles(spp, f + '.part', alpha); sc = bpy.context.scene; sc.render.film_transparent = alpha; sc.render.use_file_extension = False; bpy.ops.render.render(write_still=True); os.rename(f + '.part', f); print(n, sc.render.resolution_x, sc.render.resolution_y, '%.0fs' % (time.time() - t), flush=True)
S4 = {'slab%d' % i for i in range(4)}
def taken(v):   # what he takes off the desk: not there at all, but for its own picture
    for o in bpy.context.scene.objects:
        if o.get('layer') == 'charge': o.hide_render = v
def shine(v):   # (the chair is not in the desk's polish: it is a black lump there)
    for o in bpy.context.scene.objects:
        if o.get('layer') == 'chair': o.visible_glossy = v
M, L = hall.build(); hall.lights(L); taken(True); see(); go('hall', SPP); see({'desk'}); go('office', SPP); go('case', SPP + 14); see((), {'desk'}); shine(False); go('desk', SPP + 24, True); shine(True); taken(False); see((), {'charge'}); go('charge', SPP + 40, True)
M, L = hall.build(cover=1); hall.lights(L); see(S4); go('cover', SPP)
for i in range(4): see((), {'slab%d' % i}); go('slab%d' % i, SPP + 24, True)
M, L = hall.build(open_=True); hall.lights(L); see(); go('open', SPP)
print('all done', flush=True)
