# across.py: what the service door really looks out on: straight over the ballroom's floor to its windows, its end wall close on the right, the great stair out of sight along the wall the door is in.
# python3 across.py tex_dir (after tex.py; it writes ball.png there, 3 minutes): docs/art/ballroom's own room, by an eye a little way down the passage. The door's wall is where the picture is cut, so the floor meets the sill
import sys, os, bpy
H = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [H, os.path.join(H, '..', 'ballroom')]
import room, math; from kit import S; from view import cycles, see; from shots_kit import unshear
X, D, EYE, BACK = -1140, 206, 58, 200; W, LO, HI = 124, -6, 184   # (the door, the eye's height and how far back; the picture hall.py lays behind the door)
M, L, O = room.build(statues='none'); room.lights(L); unshear(); cycles(int(os.environ.get('SPP', 40)), os.path.join(sys.argv[1], 'ball.exr')); sc = bpy.context.scene; see()
c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); sc.collection.objects.link(o); sc.camera = o; P = float(os.environ.get('PPU', 4)); sc.render.resolution_x = round(W * P); sc.render.resolution_y = round((HI - LO) * P)
o.location = (X * S, (D + BACK) * S, EYE * S); o.rotation_euler = (math.pi / 2, 0, math.pi); c.sensor_fit = 'VERTICAL'; c.sensor_height = 24; c.lens = 24 * BACK / (HI - LO); c.shift_y = ((HI + LO) / 2 - EYE) / (HI - LO); c.clip_start = (BACK + 14) * S; c.clip_end = 400
bpy.ops.render.render(write_still=True)
import cv2, numpy as np; from pack_tone import rd; x = np.clip(rd(os.path.join(sys.argv[1], 'ball.exr'))[..., 2::-1], 0, 1); cv2.imwrite(os.path.join(sys.argv[1], 'ball.png'), (np.where(x < .0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - .055) * 255 + .5).astype('u1'))   # (only kept: it is developed with the hallway)
