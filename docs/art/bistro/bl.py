import bpy,math,numpy as np
S=.01;TH=math.atan2(.6,.8)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.view_settings.view_transform='Standard';s.view_settings.look='None'
    s.world=bpy.data.worlds.new('w');s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1);s.cycles.use_denoising=True;s.cycles.denoiser='OPENIMAGEDENOISE';s.render.threads_mode='AUTO';s.cycles.max_bounces=6;s.cycles.caustics_reflective=False;s.cycles.caustics_refractive=False;s.cycles.sample_clamp_indirect=6;return s
def img(p,data=False):
    i=bpy.data.images.load(p);i.colorspace_settings.name='Non-Color' if data else 'sRGB';return i
def mat(name):
    m=bpy.data.materials.new(name);m.use_nodes=True;return m,m.node_tree.nodes,m.node_tree.links
def cam(s,x0,x1,y0,y1,ppu,gb=470):
    "an orthographic view that shows world x0..x1 and the game's screen heights y0..y1 (heights at 1, depths at .75): to be drawn out by 1.25 afterwards"
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);s.collection.objects.link(o);s.camera=o;c.type='ORTHO';w,h=x1-x0,(y1-y0)*.8
    s.render.resolution_x=int(round(w*ppu));s.render.resolution_y=int(round(h*ppu));s.render.resolution_percentage=100
    c.ortho_scale=max(w,h)*S;c.clip_end=200
    yc=(y0+y1)/2;v=(gb-yc)*.8       # height of the middle over the floor line's foot, in the camera's own plane
    fwd=(0,math.cos(TH),-math.sin(TH));up=(0,math.sin(TH),math.cos(TH));D=40
    o.location=((x0+x1)/2*S,up[1]*v*S-fwd[1]*D,up[2]*v*S-fwd[2]*D);o.rotation_euler=(math.pi/2-TH,0,0);return o
def plane(name,pts,uvs,m):
    me=bpy.data.meshes.new(name);me.from_pydata([(x*S,y*S,z*S) for x,y,z in pts],[],[tuple(range(len(pts)))]);uv=me.uv_layers.new();
    for l,q in zip(uv.data,uvs):l.uv=q
    o=bpy.data.objects.new(name,me);bpy.context.scene.collection.objects.link(o);me.materials.append(m);return o
