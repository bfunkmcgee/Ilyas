# bake.py: the four gods for the films, whole and broken: a light shape of each, and at every corner of it the light the room throws there. python3 bake.py out.json
import sys, os, json, base64, numpy as np, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import room, kit; from kit import *; from view import cycles; from shots_kit import unshear
M, L, O = room.build(statues='none'); room.lights(L); unshear(); cycles(int(os.environ.get('SPP', 160)), '/tmp/x'); bpy.context.scene.cycles.use_adaptive_sampling = False; R = {'whole': [], 'down': []}
from pack_tone import tone
b64 = lambda a, t: base64.b64encode(np.asarray(a, t).tobytes()).decode()
for kind, tag in (('whole', 'film'), ('down', 'downfilm')):
    for i, (nm, x) in enumerate(room.STATUES):
        z = kit.god(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gods', '%s_%s.npz' % (nm, tag))); V = z['v'] + np.array([x, room.SF, room.SD]); b = Bag(); b.v = [V]; b.n = len(V); b.f = z['f'].tolist(); b.m = ['clay'] * len(b.f); b.sm = [True] * len(b.f)
        o = put('g', b.mesh('g', M), layer='g'); o.matrix_parent_inverse = kit.SHEAR.inverted() @ o.matrix_parent_inverse; bpy.context.view_layer.update(); a = o.data.color_attributes.new('bake', 'FLOAT_COLOR', 'POINT'); o.data.color_attributes.active_color = a
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT', 'COLOR'}, target='VERTEX_COLORS'); c = np.empty(len(V) * 4, 'f4'); a.data.foreach_get('color', c); c = c.reshape(-1, 4)[:, :3]
        R[kind].append(dict(p=b64(np.round(V * 32) if abs(V).max() < 1000 else V, '<i2'), i=b64(z['f'], '<u2'), c=b64(np.round(tone(c * .8) * 255), 'u1'))); print(kind, nm, len(V), c.mean(0).round(3), flush=True)
        if kind == 'whole' and 'hand' in z: R['hand'] = [round(float(v), 2) for v in z['hand'] + np.array([x, room.SF, room.SD])]
        bpy.data.objects.remove(o)
json.dump(R, open(sys.argv[1], 'w')); print(os.path.getsize(sys.argv[1]) // 1024, 'KB')
