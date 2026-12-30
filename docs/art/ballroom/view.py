# view.py: the room as the game's page sees it. python3 view.py out.exr x0 x1 y0 y1 ppu spp [layers that are hidden, commas] [keep only these: +a,b] ; y is h + .75 d
import sys, os, time, math, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import room; from kit import S; from mathutils import Matrix
def cam(x0, x1, y0, y1, ppu):
    sc = bpy.context.scene; c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); sc.collection.objects.link(o); sc.camera = o; c.type = 'ORTHO'; c.sensor_fit = 'HORIZONTAL'; W = (x1 - x0); c.ortho_scale = W * S; sc.render.resolution_x = round(W * ppu); sc.render.resolution_y = round((y1 - y0) * ppu); sc.render.pixel_aspect_x = 1.25; sc.render.pixel_aspect_y = 1.
    p = math.atan(.75); o.rotation_euler = (math.pi / 2 - p, 0, 0); m = (y0 + y1) / 2 * S; D = 40.; v = (0, math.cos(p), -math.sin(p)); o.location = ((x0 + x1) / 2 * S, -v[1] * D, m - v[2] * D); c.clip_end = 200; c.clip_start = .1; return o
def cycles(spp, f, alpha=False):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; C = sc.cycles; C.device = 'CPU'; C.samples = spp; C.use_adaptive_sampling = True; C.adaptive_threshold = .02; C.use_denoising = True; C.denoiser = 'OPENIMAGEDENOISE'; C.max_bounces = 7; C.diffuse_bounces = 4; C.glossy_bounces = 4; C.sample_clamp_indirect = 4.; C.sample_clamp_direct = 0; C.caustics_reflective = False; C.caustics_refractive = False; C.use_light_tree = True; sc.render.threads_mode = 'FIXED'; sc.render.threads = 2; sc.render.film_transparent = alpha; sc.render.use_persistent_data = True
    sc.view_settings.view_transform = 'Standard' if 'Standard' else ''; I = sc.render.image_settings; I.file_format = 'OPEN_EXR'; I.color_mode = 'RGBA'; I.color_depth = '16'; sc.render.filepath = f
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; b = [n for n in w.node_tree.nodes if n.type == 'BACKGROUND'][0]; b.inputs[0].default_value = (.35, .42, .6, 1); b.inputs[1].default_value = 0.0
def see(hide=(), only=None, holdout=()):
    for o in bpy.context.scene.objects:
        l = o.get('layer', '')
        if o.type != 'MESH': continue
        v = l not in hide and (only is None or l in only); o.visible_camera = v or l in holdout; o.is_holdout = l in holdout
def back_off(by=150):   # the page looks through the right end wall at the floor behind it: there the wall stands further off, or its foot leaves black on the floor
    for o in bpy.context.scene.objects:
        if o.name.startswith('end1'): o.matrix_parent_inverse = Matrix.Translation((by * S, 0, 0)) @ o.matrix_parent_inverse
if __name__ == '__main__':
    a = sys.argv; t = time.time(); x0, x1, y0, y1, ppu, spp = map(float, a[2:8]); hide = set((a[8] if len(a) > 8 else '').split(',')) | {'ceil', 'near', 'chand1'}
    M, L, O = room.build(); room.lights(L); cam(x0, x1, y0, y1, ppu); cycles(int(spp), a[1]); see(hide); print('built %.0fs, %d faces' % (time.time() - t, sum(len(m.polygons) for m in bpy.data.meshes)), flush=True); bpy.ops.render.render(write_still=True); print('done %.0fs' % (time.time() - t), flush=True)
