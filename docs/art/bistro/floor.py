import sys,os;HERE=os.path.dirname(os.path.abspath(__file__))+'/';sys.path.insert(0,HERE)
from bl import *
A=HERE;mode=sys.argv[1];ppu=float(sys.argv[2]);spp=int(sys.argv[3])
s=reset();s.cycles.samples=spp
# the wall as he sees it, giving its light to the boards
m,n,l=mat('wall');e=n.new('ShaderNodeEmission');t=n.new('ShaderNodeTexImage');t.image=img(A+'wall.png');t.extension='EXTEND';l.new(t.outputs[0],e.inputs[0]);l.new(e.outputs[0],n['Material Output'].inputs[0]);e.inputs[1].default_value=2.1 if mode=='room' else 0
w=plane('wall',[(-150,236,0),(1132,236,0),(1132,236,383),(-150,236,383)],[(0,0),(1,0),(1,1),(0,1)],m)
sh=lambda x,d,z=0:(x+.2*d,d,z)
m,n,l=mat('floor');b=n['Principled BSDF'];uv=[(( x+210)/1460,(d+540)/780) for x,d in ((-210,-540),(1250,-540),(1250,240),(-210,240))]
c=n.new('ShaderNodeTexImage');c.image=img(A+'fl_col.png');l.new(c.outputs[0],b.inputs['Base Color']);r=n.new('ShaderNodeTexImage');r.image=img(A+'fl_rgh.png',True);l.new(r.outputs[0],b.inputs['Roughness'])
h=n.new('ShaderNodeTexImage');h.image=img(A+'fl_hgt.png',True);h.interpolation='Cubic';u=n.new('ShaderNodeBump');u.inputs['Distance'].default_value=.05;u.inputs['Strength'].default_value=.9;l.new(h.outputs[0],u.inputs['Height']);l.new(u.outputs[0],b.inputs['Normal']);b.inputs['Specular IOR Level'].default_value=.62
b.inputs['Coat Weight'].default_value=.35;b.inputs['Coat Roughness'].default_value=.09
plane('floor',[sh(x,d) for x,d in ((-210,-540),(1250,-540),(1250,240),(-210,240))],uv,m)
# the rug, a hand thick, its fringe
m,n,l=mat('rug');b=n['Principled BSDF'];c=n.new('ShaderNodeTexImage');c.image=img(A+'rug.png');l.new(c.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.95;b.inputs['Sheen Weight'].default_value=.5;b.inputs['Sheen Roughness'].default_value=.4;b.inputs['Specular IOR Level'].default_value=.1
q=n.new('ShaderNodeTexNoise');q.inputs['Scale'].default_value=60;u=n.new('ShaderNodeBump');u.inputs['Strength'].default_value=.35;u.inputs['Distance'].default_value=.01;l.new(q.outputs[0],u.inputs['Height']);l.new(u.outputs[0],b.inputs['Normal'])
R=np.random.default_rng(3);V=[];F=[];U=[];NX,ND=100,14;zz=R.normal(0,1,(ND+1,NX+1));
for i in range(ND+1):
    for j in range(NX+1):
        x,d=200+500*j/NX,58+70*i/ND;e=min(j,NX-j,1)*min(i,ND-i,1);V.append(tuple(k*S for k in sh(x+(0 if e else R.normal(0,.5)),d,1.5*e+.25*e*math.sin(x*.05+d*.1)+.15)));U.append((j/NX,i/ND))
for i in range(ND):
    for j in range(NX):a=i*(NX+1)+j;F.append((a,a+1,a+NX+2,a+NX+1))
me=bpy.data.meshes.new('rug');me.from_pydata(V,[],F);uvl=me.uv_layers.new()
for lp,ld in zip(me.loops,uvl.data):ld.uv=U[lp.vertex_index]
for p in me.polygons:p.use_smooth=True
o=bpy.data.objects.new('rug',me);s.collection.objects.link(o);me.materials.append(m)
m,n,l=mat('fr');n['Principled BSDF'].inputs['Base Color'].default_value=(.42,.34,.22,1);n['Principled BSDF'].inputs['Roughness'].default_value=.9
cu=bpy.data.curves.new('fr','CURVE');cu.dimensions='3D';cu.bevel_depth=.32*S;cu.materials.append(m)
for x0,sg in ((200,-1),(700,1)):
    for d in np.arange(58.8,127.6,.95):
        sp=cu.splines.new('BEZIER');sp.bezier_points.add(1);L=6.5+R.normal(0,.9);dd=R.normal(0,.9);p=sp.bezier_points;p[0].co=[k*S for k in sh(x0-sg*.6,d,.9)];p[1].co=[k*S for k in sh(x0+sg*L,d+dd,.35)]
        for t in p:t.handle_left_type=t.handle_right_type='AUTO'
o=bpy.data.objects.new('fr',cu);s.collection.objects.link(o)
def point(x,d,z,pw,col,rad,name='p'):
    li=bpy.data.lights.new(name,'POINT');li.energy=pw;li.color=col;li.shadow_soft_size=rad*S;o=bpy.data.objects.new(name,li);s.collection.objects.link(o);o.location=[k*S for k in sh(x,d,z)];return o
LAMPS=[(330,50,286),(600,34,288),(330,152,284),(600,152,286),(420,92,284),(560,90,286),(240,92,286),(112,74,288),(780,96,286)]
if mode=='room':
    # what light the room has besides: the ceiling's, warm and wide, not itself seen in the boards
    ar=bpy.data.lights.new('a','AREA');ar.shape='RECTANGLE';ar.size=13;ar.size_y=5;ar.energy=230;ar.color=(1,.70,.42);o=bpy.data.objects.new('a',ar);s.collection.objects.link(o);o.location=(4.9,.2,4.6);o.visible_glossy=False
    cam(s,-150,1132,293,870,ppu);s.render.image_settings.file_format='PNG';s.render.image_settings.color_depth='16';s.render.filepath=A+'floor_room.png';bpy.ops.render.render(write_still=True)
else:
    for i,(x,d,y) in enumerate(LAMPS):
        o=point(x,d,470-y+4,44,(1,.64,.30),5.5);sx=x+.2*d;y0,y1=293,600
        c=cam(s,round(sx)-200,round(sx)+200,y0,y1,ppu);s.render.image_settings.file_format='PNG';s.render.image_settings.color_depth='16';s.render.filepath=A+'floor_l%d.png'%i;bpy.ops.render.render(write_still=True)
        bpy.data.objects.remove(o);bpy.data.objects.remove(c)
