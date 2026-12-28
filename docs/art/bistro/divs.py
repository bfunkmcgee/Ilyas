# the three things that divide the room, each drawn once with, beside it, how deep in the room every point of it stands: cut by depth afterwards
import sys;sys.argv=['x']+sys.argv[1:]
from props import *
def tex(name,path,rough=.9,em=0.):
    m,n,l=mat(name);b=n['Principled BSDF'];t=n.new('ShaderNodeTexImage');t.image=img(path);t.extension='EXTEND';l.new(t.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=rough;b.inputs['Specular IOR Level'].default_value=.1
    if em:l.new(t.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=em
    return m
def quad(b,p,m,uv=((0,0),(1,0),(1,1),(0,1))):
    o=b.mesh('q',p,[(0,1,2,3)],m,smooth=False);u=o.data.uv_layers.new()
    for l,q in zip(u.data,uv):l.uv=q
    return o
def bar(b,p,q,w,t,m):  # a square bar from p to q
    p,q=Vector(p),Vector(q);d=(q-p);L=d.length;o=b.box(-w/2,w/2,-t/2,t/2,0,L,m,bev=.4);o.data.transform(Matrix.Translation(p)@d.to_track_quat('Z','Y').to_matrix().to_4x4());return o
def spray3(b,o,e,u,n,w,h,m,r=.34):
    "a spray of the vine in relief on a face: o its foot's middle, e along, u up, n out of it"
    f=lambda x,y:Vector(o)+Vector(e)*x+Vector(u)*y+Vector(n)*.35
    for s in (-1,1):
        c=bez([Vector((0,0,0)),Vector((s*w*.6,h*.04,0)),Vector((s*w*.4,h*.6,0)),Vector((s*w*.40,h,0))],20);b.tube([f(p.x,p.y) for p in c],r,m,res=6,taper=lambda t:1.2-.5*t)
        for i in range(2,20,3):
            t=(c[min(20,i+1)]-c[i-1]).normalized()
            for g in (-1,1):
                a=math.atan2(t.y,t.x)+g*.8;L=h*.17;q=lambda k,j:(c[i].x+math.cos(a)*k*L-math.sin(a)*j,c[i].y+math.sin(a)*k*L+math.cos(a)*j);V=[f(*q(0,0)),f(*q(.45,h*.045))+Vector(n)*.3,f(*q(1,0)),f(*q(.45,-h*.045))+Vector(n)*.3,f(*q(.5,0))+Vector(n)*.9];b.mesh('lf',V,[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],m)
def paper(b,M):
    Hh=150;n=3;D=124/n;A_=9;fr=M['ebony'];fr=noisy(P('scrf',(.045,.018,.010),.3,Coat_Weight=.4),.14,.4,.1,.4)
    for i in range(n):
        s=1 if i%2==0 else -1;p=Vector((-A_*s,i*D+.6,0));q=Vector((A_*s,(i+1)*D-.6,0));e=(q-p).normalized();u=Vector((0,0,1));nr=e.cross(u).normalized();L=(q-p).length
        m=tex('pp%d'%i,A+'scr_p%d.webp'%(i+2),.9,.30)
        for k in (.5,-.5):
            a,c=p+e*2.6+nr*k,q-e*2.6+nr*k;pts=[a+u*8,c+u*8,c+u*(Hh-8),a+u*(Hh-8)];quad(b,pts,m)
        for z0,z1 in ((1.5,8.4),(Hh-8.4,Hh-.6)):
            o=b.box(0,L,-1.5,1.5,z0,z1,fr,bev=.4);o.data.transform(Matrix.Translation(p)@Matrix(((e.x,-nr.x,0,0),(e.y,-nr.y,0,0),(0,0,1,0),(0,0,0,1))))
            for sd in (1,-1):
                w=[p+e*(3+(L-6)*t)+nr*sd*1.7+u*((z0+z1)/2+1.5*math.sin(t*22)) for t in np.linspace(0,1,40)];b.tube(w,.3,M['brass'],res=5)
        for t in (1.3,L-1.3):bar(b,p+e*t,p+e*t+u*(Hh+1),2.6,3.4,fr)
def glassp(b,M):
    Hh=162;D=114;t=3.4;w=M['wal'];br=M['brass'];gl,n,l=mat('pane2');o=n['Material Output'];tr=n.new('ShaderNodeBsdfTransparent');g=n.new('ShaderNodeBsdfGlossy');g.inputs['Roughness'].default_value=.06;df=n.new('ShaderNodeBsdfDiffuse');df.inputs[0].default_value=(.55,.75,.68,1);mx=n.new('ShaderNodeMixShader');m2=n.new('ShaderNodeMixShader');mx.inputs[0].default_value=.12;l.new(tr.outputs[0],mx.inputs[1]);l.new(g.outputs[0],mx.inputs[2]);m2.inputs[0].default_value=.012;l.new(mx.outputs[0],m2.inputs[1]);l.new(df.outputs[0],m2.inputs[2]);l.new(m2.outputs[0],o.inputs[0])
    b.box(-t,t,0,D,0,50,w,bev=.8);b.box(-t-1,t+1,-.6,D+.6,49,53,w,bev=1);b.box(-t-.8,t+.8,-.4,D+.4,0,5,w,bev=.8);b.box(-t-.4,t+.4,0,D,53,54.2,br,bev=.3)
    k=3;pw=D/k
    for i in range(k):
        y0,y1=i*pw+4,(i+1)*pw-4
        for a,c in (((y0,10),(y1,10)),((y1,10),(y1,44)),((y1,44),(y0,44)),((y0,44),(y0,10))):b.tube([(t+.25,a[0],a[1]),(t+.25,c[0],c[1])],.5,br,res=6)
        spray3(b,(t,(y0+y1)/2,12.5),(0,1,0),(0,0,1),(1,0,0),pw-12,28,br)
        quad(b,[(0,i*pw+1,54),(0,(i+1)*pw-1,54),(0,(i+1)*pw-1,Hh-4),(0,i*pw+1,Hh-4)],gl)
        # an arch of brass at the head of each pane, a vine hung in it
        ar=[(0,i*pw+1.5+(pw-3)*(.5-.5*math.cos(q)),Hh-24+19*math.sin(q)) for q in np.linspace(0,math.pi,25)];b.tube(ar,.7,br,res=8)
        b.tube([(0,i*pw+pw*.5+math.sin(q*3)*2.4,Hh-6-q*9) for q in np.linspace(0,2.6,30)],.36,br,res=5)
        for q in np.linspace(.3,2.5,8):
            for s in (-1,1):y,z=i*pw+pw*.5+math.sin(q*3)*2.4,Hh-6-q*9;b.mesh('lf',[(0,y,z),(.5,y+s*2.2,z+.6),(0,y+s*4.4,z-1.6),(-.4,y+s*2,z-1.4)],[(0,1,2,3)],br)
    for i in range(k+1):b.tube([(0,min(D-.8,max(.8,i*pw)),52),(0,min(D-.8,max(.8,i*pw)),Hh)],1.25 if 0<i<k else 1.9,br,res=12)
    b.tube([(0,0,Hh-2),(0,D,Hh-2)],1.6,br,res=12);b.tube([(0,0,Hh-26),(0,D,Hh-26)],.7,br,res=8)
    for y in (.8,D-.8):b.lathe([(.1,Hh),(2.4,Hh),(2.6,Hh+1),(1.4,Hh+2.4),(2.4,Hh+4.4),(1.6,Hh+6.4),(.1,Hh+7)],br,c=(0,y),res=20)
def booth(b,M):
    Hh=150;D=140;t=6;w=M['wal'];br=M['brass']
    b.box(-t,t,0,D,0,Hh-6,w,bev=.6);b.box(-t-1.8,t+1.8,-1,D+1,Hh-7,Hh,w,bev=1.6);b.box(-t-1,t+1,-.5,D+.5,0,7,w,bev=1);b.tube([(t+1.2,-.5,Hh-8.2),(t+1.2,D+.5,Hh-8.2)],.7,br,res=8);b.box(t-.5,t+1.6,0,D,66,71,w,bev=.7);b.tube([(t+1.8,0,72),(t+1.8,D,72)],.6,br,res=8)
    # the buttoned back: a quilt of oxblood leather
    ny,nz=140,70;V=[];F=[];y0,y1,z0,z1=2,D-2,74,Hh-11;sy,sz=(y1-y0)/9,(z1-z0)/4
    for j in range(nz+1):
        for i in range(ny+1):
            y=y0+(y1-y0)*i/ny;z=z0+(z1-z0)*j/nz;a=(y-y0)/sy;c=(z-z0)/sz;p=abs(math.sin(math.pi*(a+c)/1.))*abs(math.sin(math.pi*(a-c)/1.));e=min(1,min(i,ny-i,j,nz-j)/3);V.append((t+.2+5.2*(p**.42)*e,y,z))
    for j in range(nz):
        for i in range(ny):a=j*(ny+1)+i;F.append((a,a+1,a+ny+2,a+ny+1))
    b.mesh('quilt',V,F,M['red'])
    for a in range(0,10):
        for c in range(0,5):
            if 0<a<9 and 0<c<4:b.lathe([(.1,-.8),(1.1,-.6),(1.1,.4),(.1,.7)],br,res=12);b.objs[-1].data.transform(Matrix.Translation((t+1.0,y0+a*sy,z0+c*sz))@Matrix.Rotation(math.pi/2,4,'Y'))
    k=4;pw=D/k
    for i in range(k):
        a0,a1=i*pw+4,(i+1)*pw-4
        for a,c in (((a0,13),(a1,13)),((a1,13),(a1,60)),((a1,60),(a0,60)),((a0,60),(a0,13))):b.tube([(t+.3,a[0],a[1]),(t+.3,c[0],c[1])],.5,br,res=6)
        spray3(b,(t,(a0+a1)/2,16),(0,1,0),(0,0,1),(1,0,0),pw-13,38,br)
D3=dict(d_paper=(paper,124,(-14,40,-10,256)),d_glass=(glassp,114,(-9,34,-10,262)),d_booth=(booth,140,(-12,44,-10,264)))
def divlights(s):
    def ar(x,d,z,sx,sy,pw,col,to):
        li=bpy.data.lights.new('a','AREA');li.shape='RECTANGLE';li.size=sx;li.size_y=sy;li.energy=pw;li.color=col;o=bpy.data.objects.new('a',li);s.collection.objects.link(o);o.location=(x,d,z);o.rotation_euler=(Vector(to)-Vector((x,d,z))).to_track_quat('-Z','Y').to_euler()
    ar(150,40,240,90,120,6e5,(1,.68,.38),(0,60,80));ar(120,-160,190,160,120,3.2e5,(1,.72,.46),(0,50,70));ar(-130,60,220,90,120,3e5,(1,.66,.36),(0,60,80));ar(200,260,100,160,100,1.6e5,(.5,.85,.68),(0,60,70))
    s.world.node_tree.nodes['Background'].inputs[0].default_value=(.030,.022,.016,1)
if __name__=='__main__':
    ppu=float(sys.argv[1]);spp=int(sys.argv[2])
    for nm in (sys.argv[3].split(',') if len(sys.argv)>3 else D3):
        fn,D,(x0,x1,z0,z1)=D3[nm];s=reset();b=B(s);M=mats();fn(b,M);divlights(s)
        # (the depth of each point, before the shear: an even light by its y)
        shot(s,b,nm,x0,x1,z0,z1,ppu=ppu,spp=spp)
        m,n,l=mat('dep');e=n.new('ShaderNodeEmission');g=n.new('ShaderNodeNewGeometry');sx=n.new('ShaderNodeSeparateXYZ');mr=n.new('ShaderNodeMapRange');mr.inputs[1].default_value=-20;mr.inputs[2].default_value=180;l.new(g.outputs['Position'],sx.inputs[0]);l.new(sx.outputs['Y'],mr.inputs[0]);l.new(mr.outputs[0],e.inputs[0]);l.new(e.outputs[0],n['Material Output'].inputs[0])
        for o in b.objs:o.data.materials.clear();o.data.materials.append(m)
        s.view_settings.view_transform='Raw';s.cycles.use_denoising=False;s.cycles.pixel_filter_type='BOX';s.cycles.filter_width=.1;shot(s,b,nm+'_y',x0,x1,z0,z1,ppu=ppu,spp=1,shear=False);print('done',nm,flush=True)
