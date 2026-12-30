# shots.py: every picture the room needs, one after another; what is there already is left alone. python3 shots.py out_dir [names...]
import sys, os, time, math, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import room, kit; from kit import S; from view import cam, cycles, see, back_off; from shots_kit import unshear
out = sys.argv[1]; want = sys.argv[2:]; os.makedirs(out, exist_ok=True); SPP = int(os.environ.get('SPP', 40)); Q = float(os.environ.get('Q', 1.))
T = [-1260, -405, 450, 1305, 2160]; OFF = {'ceil', 'near', 'chand0', 'chand1', 'upper0', 'stuff', 'hatch'}
UP = 38   # (BALL.lift.up)
def straight(cx, cy, cz, w, h, ppu, way):
    # a plain look from straight before it: way is the axis it looks along (n: at our side, e: at the right end, k: up at the ceiling, f: down at the floor)
    sc = bpy.context.scene; c = bpy.data.cameras.new('s'); o = bpy.data.objects.new('s', c); sc.collection.objects.link(o); sc.camera = o; c.type = 'ORTHO'; c.sensor_fit = 'HORIZONTAL'; c.ortho_scale = w * S; sc.render.pixel_aspect_x = 1.; sc.render.resolution_x = round(w * ppu); sc.render.resolution_y = round(h * ppu); c.clip_end = 100; c.clip_start = .01
    o.rotation_euler = {'n': (math.pi / 2, 0, math.pi), 'e': (math.pi / 2, 0, -math.pi / 2), 'k': (math.pi, 0, 0), 'f': (0, 0, 0), 's': (math.pi / 2, 0, 0)}[way]; o.location = (cx * S, cy * S, cz * S)
def render(name, spp, alpha=False):
    f = os.path.join(out, name + '.exr'); t = time.time(); cycles(spp, f + '.part', alpha); bpy.context.scene.render.use_file_extension = False; bpy.ops.render.render(write_still=True); os.rename(f + '.part', f); print(name, bpy.context.scene.render.resolution_x, bpy.context.scene.render.resolution_y, '%.0fs' % (time.time() - t), flush=True)
def need(n): return (not want or any(n.startswith(w) for w in want)) and not os.path.exists(os.path.join(out, n + '.exr'))
def start(statues): 
    M, L, O = room.build(statues=statues); room.lights(L); return M, L, O
BACK = {'wallb', 'fireb', 'doorG', 'floor'}
names = ['low%d' % i for i in range(4)] + ['hi%d' % i for i in range(4)] + ['rail%d' % i for i in range(4)] + ['pit', 'srail', 'hatch', 'back']
if any(need(n) for n in names):
    start('none'); hide = OFF | {'rail', 'pit', 'base_', 'god_'}; back_off()
    for i in range(4):
        if need('low%d' % i): cam(T[i], T[i + 1], -150, 600, 2.2 * Q); see(hide); render('low%d' % i, SPP)
    for i in range(4):
        if need('hi%d' % i): cam(T[i], T[i + 1], 600, 1250, 1.8 * Q); see(hide); render('hi%d' % i, SPP)
    allw = {'floor', 'stair', 'wall', 'wallb', 'fire', 'fireb', 'doorG', 'doorL', 'doorS', 'endL', 'upper'} | {'base'}
    for i in range(4):
        if need('rail%d' % i): cam(T[i], T[i + 1], 60, 960, 2.2 * Q); see((), {'rail'}, holdout=allw); render('rail%d' % i, max(16, SPP // 2), True)
    # the band's: what stands before the players, the rail by itself (for the films), the hatch in their floor
    for n, b, l in (('pit', (800, 1400, 205, 415), {'pit', 'stuff'}), ('srail', (800, 1400, 205, 330), {'pit'}), ('hatch', (1058, 1320, 249, 318), {'hatch'})):
        if need(n): cam(*b, 2.2 * Q); see((), l); render(n, SPP, True)
    if need('back'): cam(-440, 1460, 470, 1190, 1.2 * Q); see((), BACK); render('back', SPP)
for st, tag in (('whole', 'god'), ('down', 'gone')):
    if any(need('%s%d' % (tag, i)) or need('%ssh%d' % (tag, i)) for i in range(4)):
        start(st)
        for i, (nm, x) in enumerate(room.STATUES):
            a, b = x - 96, x + 170; 
            if need('%s%d' % (tag, i)): cam(a, b, 90, 440, 2.4 * Q); see((), {'god%d' % i}, holdout={'base'}); render('%s%d' % (tag, i), SPP + 24, True)
            if need('%ssh%d' % (tag, i)): cam(a, b, -150, 290, 2.2 * Q); see(OFF | {'rail', 'pit', 'god0', 'god1', 'god2', 'god3'}); render('%ssh%d' % (tag, i), SPP)
if need('chand'):
    start('none'); bpy.context.view_layer.update(); see((), {'chand0'}); cam(880 + .2 * 150 - 100, 880 + .2 * 150 + 100, 570 + 112 - 60, 570 + 112 + 190, 2.6 * Q); [setattr(o, 'visible_camera', False) for o in bpy.context.scene.objects if o.type == 'MESH' and o.get('layer') == 'chand0' and abs(o.matrix_world.translation.x - (880 + .2 * 150) * S) > .5]; render('chand', SPP + 40, True)
if any(need(n) for n in ('lift', 'liftk', 'crack0', 'crack1', 'litter')):
    import extras; from kit import Bag, put
    M, L, O = start('none')
    for n, (a, c) in zip(('lift', 'liftk'), extras.lift(M)):
        put(n, a.mesh(n, M), h=UP, layer=n); put(n + 'lit', c.mesh(n + 'lit', M), h=UP, layer=n)
    for n in ('lift', 'liftk'):
        if need(n): cam(1040, 1340, 247, 447, 2.4 * Q); see((), {n}); render(n, SPP + 24, True)
    for o in [o for o in bpy.context.scene.objects if o.get('layer') in ('lift', 'liftk')]: bpy.data.objects.remove(o)
    b = Bag(); [extras.crack(b, x, 80, 5 + i) for i, x in enumerate((200, 700))]; put('crack', b.mesh('crack', M), layer='crack')
    for i, x in enumerate((200, 700)):
        if need('crack%d' % i): cam(x - 104, x + 136, -30, 160, 2.2 * Q); see(OFF | {'rail', 'pit'}); render('crack%d' % i, SPP)
    if need('litter'): b = Bag(); extras.litter(b, (420, -80)); put('litter', b.mesh('litter', M), layer='litter'); cam(374, 854, -90, -30, 2.6 * Q); see((), {'litter'}, holdout=()); render('litter', SPP + 24, True)
if any(need(n) for n in ('near', 'end', 'ceil', 'floorlight', 'stone', 'inL', 'inR')):
    M, L, O = start('none'); unshear(); X0, X1, MID = room.X0, room.X1, 450
    if need('near'): see((), {'near', 'floor'}); straight(MID, -300, 395, 3400, 790, 1. * Q, 'n'); render('near', SPP)
    if need('end'): see((), {'near'}); straight(X1 - 200, -397, 395, 1206, 790, 1.1 * Q, 'e'); render('end', SPP)
    # the two ways in, from straight before them: the films go close
    for n, x in (('inR', 2050), ('inL', -1150)):
        if need(n): see((), {'wall', 'fire', 'doorL', 'doorS', 'floor'}); straight(x, -300, 152, 250, 304, 3.4 * Q, 's'); render(n, SPP + 8)
    if need('ceil'): see((), {'ceil', 'near', 'wall', 'wallb'}); straight(MID, -300, 640, 3400, 1400, .55 * Q, 'k'); render('ceil', SPP)
    F = O['floor']; ln = O['inlay']
    if need('stone'):
        ln.hide_render = True; see((), {'floor'}); own = list(F.data.materials)
        for i in range(len(own)): F.data.materials[i] = bpy.data.materials['floor']
        E = bpy.data.materials['floor']; nt = E.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); o2 = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'); em = nt.nodes.new('ShaderNodeEmission'); nt.links.new(b.inputs['Base Color'].links[0].from_socket, em.inputs[0]); keep = o2.inputs[0].links[0].from_socket; nt.links.new(em.outputs[0], o2.inputs[0]); straight(MID + 86, -430, 300, 138 * 5, 138 * 5, 1.5, 'f'); render('stone', 8); nt.links.new(keep, o2.inputs[0]); ln.hide_render = False
        for i in range(len(own)): F.data.materials[i] = own[i]
    if need('floorlight'):
        w = bpy.data.materials.new('white'); w.use_nodes = True; q = next(n for n in w.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); q.inputs['Base Color'].default_value = (.5, .5, .5, 1); q.inputs['Roughness'].default_value = 1; q.inputs['Specular IOR Level'].default_value = 0; ln.hide_render = True
        for i in range(len(F.data.materials)): F.data.materials[i] = w
        see((), {'floor'}); straight(MID, -300, 600, 3400, 1400, .2, 'f'); render('floorlight', 200)
# through the two doors: for the page, as much as the open door shows; and from straight before it, near, for the films (geo.py: WAY)
W = {'pwayR': ('R', 88, 170), 'pwayL': ('L', 70, 154), 'wayR': ('R', 0, 0), 'wayL': ('L', 0, 0)}
if any(need(n) for n in W):
    M, L, O = room.ways(); room.lights(L); d = room.ED + 4
    for n in ('pwayR', 'pwayL', 'wayR', 'wayL'):
        k, w, h = W[n]; x = room.WAYS[k][0]
        if n == 'wayR': unshear()
        if not need(n): continue
        see((), {'way' + k})
        if w: cam(x - w / 2 + .2 * d, x + w / 2 + .2 * d, .75 * d, h + .75 * d, 2.6 * Q)
        else:
            sc = bpy.context.scene; c = bpy.data.cameras.new('w'); o = bpy.data.objects.new('w', c); sc.collection.objects.link(o); sc.camera = o; c.type = 'PERSP'; c.sensor_fit = 'VERTICAL'; c.angle = 2 * math.atan(.58); c.clip_end = 200; c.clip_start = .01
            sc.render.pixel_aspect_x = sc.render.pixel_aspect_y = 1.; sc.render.resolution_x, sc.render.resolution_y = round(172 * 3.4 * Q), round(250 * 3.4 * Q); o.rotation_euler = (math.pi / 2, 0, 0); o.location = (x * S, (room.ED - 160) * S, 98 * S)
        render(n, SPP + 30)
print('all done', flush=True)
