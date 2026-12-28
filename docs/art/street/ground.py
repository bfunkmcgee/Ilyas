# the wet street under the front, seen as the game sees it: python3 ground.py <what> <pixels a unit> <samples>
import sys,os,bpy,math,numpy as np
sys.path[:0]=['/home/claude/art','/home/claude/bfunkmcgee/ilyas/docs/art/bistro'];import bl,things as T
WHAT,PX,SP=sys.argv[1],float(sys.argv[2]),int(sys.argv[3]);A='/home/claude/art/';S=.01;KB=22;DF=212
bl.reset();s=bpy.context.scene;s.cycles.samples=SP;s.cycles.max_bounces=5;s.cycles.glossy_bounces=3;s.cycles.sample_clamp_indirect=6;s.cycles.blur_glossy=.3
def texmat(n,c,h=None,r=None,m=None,bump=.6,dist=.012,ext='REPEAT',cb=.35):
    mt,N,L=bl.mat(n);b=N['Principled BSDF']
    def t(f,data):
        q=N.new('ShaderNodeTexImage');q.image=bl.img(A+f,data);q.extension=ext;return q
    k=t(c,False);L.new(k.outputs[0],b.inputs['Base Color'])
    if h:u=N.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;u.inputs['Distance'].default_value=dist;L.new(t(h,True).outputs[0],u.inputs['Height']);L.new(u.outputs[0],b.inputs['Normal'])
    if r:L.new(t(r,True).outputs[0],b.inputs['Roughness'])
    if m:L.new(t(m,True).outputs[0],b.inputs['Metallic'])
    b.inputs['Coat Weight'].default_value=1;b.inputs['Coat IOR'].default_value=1.45
    if h:
        u2=N.new('ShaderNodeBump');u2.inputs['Strength'].default_value=bump*cb;u2.inputs['Distance'].default_value=dist;L.new(u.inputs['Height'].links[0].from_socket,u2.inputs['Height']);L.new(u2.outputs[0],b.inputs['Coat Normal'])
        mr=N.new('ShaderNodeMath');mr.operation='MULTIPLY_ADD';mr.inputs[1].default_value=.62;mr.inputs[2].default_value=-.015;L.new(b.inputs['Roughness'].links[0].from_socket,mr.inputs[0]);L.new(mr.outputs[0],b.inputs['Coat Roughness'])
    return mt
# x here is the picture's x (the game's x + .2 d); the textures go by the game's own x, so that joints lean as they do in it
def gp(n,x0,x1,d0,d1,z,m,TX,TD,ox,od):
    P=[(x0,d0,z),(x1,d0,z),(x1,d1,z),(x0,d1,z)];uv=[((x-.2*d-ox)/TX,(d-od)/TD) for x,d,_ in P];return bl.plane(n,P,uv,m)
F=texmat('flag','t_flag_c.png','t_flag_h.png','t_flag_r.png',bump=.5,dist=.008,cb=.32);St=texmat('sett','t_sett_c.png','t_sett_h.png','t_sett_r.png','t_sett_m.png',bump=.7,dist=.013,cb=.26)
gp('flags',-200,1200,126,DF,KB,F,1360,96,-250,120);gp('setts',-420,1420,-300,120,0,St,1400,420,-330,-300)
gp('setts2',-420,1420,-720,-300,0,St,1400,420,-330,-720)
Gr=T.mat('granite',(.13,.125,.12),.32,bump=.5,scale=90)
def box(n,x0,x1,d0,d1,z0,z1,m,bev=.5,shear=True):
    k=.2 if shear else 0;V=[(X+k*d,d,z) for z in (z0,z1) for X,d in ((x0,d0),(x1,d0),(x1,d1),(x0,d1))]
    o=T.obj(n,V,[(0,1,2,3)[::-1],(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m,False);b=o.modifiers.new('b','BEVEL');b.width=bev*S;b.segments=3;return o
import random;R=random.Random(3);x=-260
while x<1200:                                   # the kerb, block by block
    w=R.uniform(44,78);box('k',x,x+w-.7,120.2+R.uniform(-.3,.3),126.4,0,KB+R.uniform(-.25,.35),Gr,.9);x+=w
for x0,x1,d,h in ((180,292,197,4.5),(185,287,204.5,9)):box('step',x0,x1,d,DF+2,KB-1,KB+h,Gr,.8)
# the houses: their picture stood up at the pavement's back, giving the light it shows
P=np.load(A+'plate.npy');import cv2
w=(P[int((-90+330)*3):]*1.0);lin=lambda v:np.where(v<=.04045,v/12.92,((np.clip(v,0,1)+.055)/1.055)**2.4);wl=lin(w);
if not os.path.exists(A+'wallemit.exr') or True:
    im=bpy.data.images.new('we',wl.shape[1]//2,wl.shape[0]//2,float_buffer=True,is_data=True);q=cv2.resize(wl.astype(np.float32),(wl.shape[1]//2,wl.shape[0]//2),interpolation=cv2.INTER_AREA)
    L_=q.max(2,keepdims=True);q=q*(1+3.2*np.clip((L_-.35)/.5,0,1))                      # a lamp is brighter than a picture of it can be
    b=np.ones((q.shape[0],q.shape[1],4),np.float32);b[...,:3]=q[::-1,:,::-1];im.pixels.foreach_set(b.ravel());im.pack()
wm,N,L=bl.mat('wall');N.clear();o=N.new('ShaderNodeOutputMaterial');e=N.new('ShaderNodeEmission');t=N.new('ShaderNodeTexImage');t.image=im;e.inputs[1].default_value=3.6;L.new(t.outputs[0],e.inputs[0]);L.new(e.outputs[0],o.inputs[0])
wall=bl.plane('wall',[(-150,DF,KB),(1130,DF,KB),(1130,DF,KB+379),(-150,DF,KB+379)],[(0,0),(1,0),(1,1),(0,1)],wm);wall.visible_camera=False
for a,b_ in ((-430,-150),(1130,1410)):
    k=bl.plane('wallx',[(a,DF,KB),(b_,DF,KB),(b_,DF,KB+379),(a,DF,KB+379)],[(.22,0),(0,0),(0,1),(.22,1)] if a<0 else [(1,0),(.78,0),(.78,1),(1,1)],wm);k.visible_camera=False
s.world.node_tree.nodes['Background'].inputs[0].default_value=(.10,.17,.19,1);s.world.node_tree.nodes['Background'].inputs[1].default_value=.055
LX=[60,290,520,750,980];FEL=int(os.environ.get('FEL','-1'))
def light(x,y,z,e,r=2.0,c=(1,.62,.28)):
    l=bpy.data.lights.new('p','POINT');l.energy=e;l.color=c;l.shadow_soft_size=r*S;o=bpy.data.objects.new('p',l);o.location=(x*S,y*S,z*S);s.collection.objects.link(o);o.visible_camera=False;return o
only=WHAT.startswith('lamp')
for i,lx in enumerate(LX):
    if only and i!=int(WHAT[4:]):continue
    X=lx+.2*200
    for o in T.lampost((X,200),KB,lit=WHAT!='base'):o.visible_camera=False
    if WHAT!='base':light(X+22.4,199,KB+186,5.2,3.0)
if only:
    wall.hide_render=True
    for o in s.objects:
        if o.name.startswith('wallx'):o.hide_render=True
    s.world.node_tree.nodes['Background'].inputs[1].default_value=0
else:
    for X in (213,343):
        for o in T.bay((X,205),KB,seed=int(X)):o.visible_camera=False
    # what the houses on our own side give back
    l=bpy.data.lights.new('ar','AREA');l.shape='RECTANGLE';l.size=11;l.size_y=1.6;l.energy=30;l.color=(1,.70,.46);o=bpy.data.objects.new('ar',l);o.location=(5,-4.2,2.6);o.rotation_euler=(math.radians(72),0,0);s.collection.objects.link(o);o.visible_glossy=False;o.visible_camera=False
    # the front's own light down on its steps and flags
    for x in (99,221,334,456,186.5+0,370):light(x,DF-9,KB+97,.42,1.6)
y0,y1=float(os.environ.get('Y0','286')),float(os.environ.get('Y1','880'));bl.cam(s,float(os.environ.get('XA','-150')),float(os.environ.get('XB','1130')),y0,y1,PX)
s.render.film_transparent=False;s.render.image_settings.file_format='OPEN_EXR';s.render.image_settings.color_depth='16';s.render.filepath=A+'g_%s%s.exr'%(WHAT,os.environ.get('TAG',''));bpy.ops.render.render(write_still=True)
