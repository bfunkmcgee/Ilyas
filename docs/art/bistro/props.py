import sys,os;HERE=os.path.dirname(os.path.abspath(__file__))+'/';sys.path.insert(0,HERE)
from bl import *
import bmesh,json,os
from mathutils import Vector,Matrix
A=HERE;OUT=A+'spr/';os.makedirs(OUT,exist_ok=True)
R=np.random.default_rng(12)
# everything is made in the game's own units: x along the wall, d into the room, z up, the piece's own middle at x 0, d 0 on the floor
class B:
    def __init__(s,sc):s.sc=sc;s.objs=[]
    def add(s,o):s.sc.collection.objects.link(o) if o.name not in s.sc.collection.objects else None;s.objs.append(o);return o
    def mesh(s,name,V,F,m,smooth=True,uv=None):
        me=bpy.data.meshes.new(name);me.from_pydata([tuple(v) for v in V],[],F);me.materials.append(m)
        if smooth:
            for p in me.polygons:p.use_smooth=True
        me.update();o=bpy.data.objects.new(name,me);return s.add(o)
    def tube(s,pts,r,m,res=10,closed=False,taper=None):
        n=len(pts);P=[Vector(p) for p in pts];V=[];F=[];up=Vector((0,0,1));last=None
        for i in range(n):
            a=P[max(0,i-1)] if not closed else P[(i-1)%n];b=P[min(n-1,i+1)] if not closed else P[(i+1)%n];t=(b-a).normalized()
            if last is None:u=t.orthogonal().normalized()
            else:u=(last-t*last.dot(t)).normalized()
            last=u;w=t.cross(u);rr=r*(taper(i/(n-1)) if taper else 1)
            for k in range(res):q=k/res*2*math.pi;V.append(P[i]+(u*math.cos(q)+w*math.sin(q))*rr)
        for i in range(n if closed else n-1):
            for k in range(res):a=i*res+k;b=i*res+(k+1)%res;c=((i+1)%n)*res;F.append((a,b,c+(k+1)%res,c+k))
        if not closed:V.append(P[0]);V.append(P[-1]);z=len(V);F+=[(z-2,(k+1)%res,k) for k in range(res)]+[(z-1,(n-1)*res+k,(n-1)*res+(k+1)%res) for k in range(res)]
        return s.mesh('t',V,F,m)
    def lathe(s,prof,m,c=(0,0),res=48,sq=1.):
        V=[];F=[];n=len(prof)
        for r,z in prof:
            for k in range(res):q=k/res*2*math.pi;V.append((c[0]+r*math.cos(q),c[1]+r*math.sin(q)*sq,z))
        for i in range(n-1):
            for k in range(res):a=i*res+k;b=i*res+(k+1)%res;F.append((a,b,b+res,a+res))
        F.append(tuple(range(res))[::-1]);F.append(tuple((n-1)*res+k for k in range(res)));return s.mesh('l',V,F,m)
    def box(s,x0,x1,d0,d1,z0,z1,m,bev=.8,rot=None):
        bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=(x1-x0,d1-d0,z1-z0),verts=bm.verts)
        if bev:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(bev,(x1-x0)*.45,(d1-d0)*.45,(z1-z0)*.45),segments=2,affect='EDGES')
        bmesh.ops.translate(bm,vec=((x0+x1)/2,(d0+d1)/2,(z0+z1)/2),verts=bm.verts)
        if rot:bmesh.ops.transform(bm,matrix=rot,verts=bm.verts)
        me=bpy.data.meshes.new('b');bm.to_mesh(me);bm.free();me.materials.append(m);return s.add(bpy.data.objects.new('b',me))
def P(name,col,rough,metal=0,spec=.5,**k):
    m,n,l=mat(name);b=n['Principled BSDF'];b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Specular IOR Level'].default_value=spec
    for a,v in k.items():b.inputs[a.replace('_',' ')].default_value=v
    return m
def noisy(m,scale=.25,amt=.5,bump=.25,dist=.6,det=5,stretch=(1,1,1),col2=None):
    n,l=m.node_tree.nodes,m.node_tree.links;b=n['Principled BSDF'];g=n.new('ShaderNodeNewGeometry');mp=n.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=stretch;t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=scale;t.inputs['Detail'].default_value=det;l.new(g.outputs['Position'],mp.inputs[0]);l.new(mp.outputs[0],t.inputs[0])
    c=b.inputs['Base Color'].default_value[:];mx=n.new('ShaderNodeMix');mx.data_type='RGBA';r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.35;r.color_ramp.elements[1].position=.65;l.new(t.outputs[0],r.inputs[0]);l.new(r.outputs[0],mx.inputs[0]);mx.inputs[6].default_value=tuple(v*(1-amt) for v in c[:3])+(1,);mx.inputs[7].default_value=(*(col2 or [v*(1+amt) for v in c[:3]]),1);l.new(mx.outputs[2],b.inputs['Base Color'])
    if bump:u=n.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;u.inputs['Distance'].default_value=dist;l.new(t.outputs[0],u.inputs['Height']);l.new(u.outputs[0],b.inputs['Normal'])
    return m
def glowing(name,col,st):
    m,n,l=mat(name);e=n.new('ShaderNodeEmission');e.inputs[0].default_value=(*col,1);e.inputs[1].default_value=st;l.new(e.outputs[0],n['Material Output'].inputs[0]);return m
def mats():
    M={};M['ebony']=noisy(P('ebony',(.030,.016,.010),.26,Coat_Weight=.5,Coat_Roughness=.12),.12,.55,.12,.4,stretch=(6,6,.6));M['wal']=noisy(P('wal',(.075,.034,.017),.32,Coat_Weight=.4,Coat_Roughness=.15),.10,.5,.12,.4,stretch=(1,7,7))
    M['brass']=noisy(P('brass',(.72,.46,.17),.24,1),.10,.22,.04,.3);M['oldbrass']=noisy(P('oldbrass',(.40,.24,.085),.34,1),.16,.4,.06,.3)
    M['red']=noisy(P('red',(.17,.017,.022),.38,Coat_Weight=.15),.35,.35,.3,.5);M['cane']=noisy(P('cane',(.40,.25,.11),.6),.5,.35,.2,.4)
    M['cloth']=noisy(P('cloth',(.60,.52,.40),.92,Sheen_Weight=.3,spec=.15),1.6,.06,.15,.12);M['marble']=noisy(P('marble',(.56,.48,.36),.16,Coat_Weight=.4,Coat_Roughness=.05),.075,.10,0,det=9,col2=(.62,.55,.43))
    M['leaf']=noisy(P('leaf',(.030,.082,.032),.42,Subsurface_Weight=.0),.2,.45,0);M['leaf2']=noisy(P('leaf2',(.055,.12,.040),.45),.2,.4,0);M['soil']=noisy(P('soil',(.02,.013,.009),.95),.8,.6,.8,1)
    M['paper']=P('paper',(.66,.55,.38),.9);M['slate']=noisy(P('slate',(.012,.017,.020),.6),.12,.35,.03,.2);M['chalk']=P('chalk',(.6,.6,.56),.95);M['china']=P('china',(.68,.65,.58),.16,Coat_Weight=.5)
    M['food']=noisy(P('food',(.30,.085,.022),.42),.6,.6,.7,1);M['green']=noisy(P('green',(.06,.13,.03),.5),.8,.5,.4,.6);M['wine']=P('wine',(.16,.004,.012),.08);M['wax']=P('wax',(.72,.62,.44),.5,Subsurface_Weight=.4)
    M['wool']=noisy(P('wool',(.010,.013,.017),.95,Sheen_Weight=.08,spec=.2),1.2,.3,.35,.3);M['silk']=P('silk',(.17,.017,.03),.4);M['felt']=noisy(P('felt',(.009,.010,.013),.95,Sheen_Weight=.08,spec=.2),1.4,.3,.3,.3)
    M['glass']=P('glass',(.95,1,.97),.03,Transmission_Weight=1.);M['bottle']=P('bottle',(.035,.16,.06),.05,Transmission_Weight=.55,Coat_Weight=.6)
    M['flame']=glowing('flame',(1,.62,.24),26);M['pane']=glowing('pane',(1,.60,.24),3.4);M['panedark']=P('panedark',(.05,.035,.02),.12,Coat_Weight=.6);M['drop']=glowing('drop',(1,.86,.6),60);return M
def lights(s,b,kind='room'):
    def ar(x,d,z,sx,sy,pw,col,to=(0,0,45),gl=True):
        li=bpy.data.lights.new('a','AREA');li.shape='RECTANGLE';li.size=sx;li.size_y=sy;li.energy=pw*.5;li.color=col;o=bpy.data.objects.new('a',li);s.collection.objects.link(o);o.location=(x,d,z);o.rotation_euler=(Vector(to)-Vector((x,d,z))).to_track_quat('-Z','Y').to_euler();o.visible_glossy=gl;return o
    # the lanterns overhead, the bar and the sconces behind, the wet green of the windows and the tank from the back, the dark room in front
    ar(-30,-40,230,60,40,5.2e5,(1,.68,.36));ar(60,30,240,50,50,3.0e5,(1,.66,.34));ar(150,230,110,160,60,3.4e5,(1,.62,.30));ar(-190,210,150,130,90,2.6e5,(.42,.85,.66));ar(-40,-330,150,300,160,2.0e5,(1,.74,.50))
    s.world.node_tree.nodes['Background'].inputs[0].default_value=(.030,.022,.016,1)
def shot(s,b,name,x0,x1,z0,z1,d0=-30,d1=30,ppu=5.,spp=64,shear=True,extra=None):
    "the piece as the game sees it: x0..x1 across and z0..z1 up about its own foot; put down with its foot (0,0) at the picture's own (x0,z1)"
    bpy.context.view_layer.update()
    if shear:
        K_=Matrix(((1,.2,0,0),(0,1,0,0),(0,0,1,0),(0,0,0,1)))
        for o in b.objs:
            if o.type=='MESH':o.data.transform(K_)
            else:o.matrix_world=K_@o.matrix_world
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);s.collection.objects.link(o);s.camera=o;c.type='ORTHO';y1,y0=z1,z0;w,h=x1-x0,(y1-y0)*.8
    s.render.resolution_x=int(round(w*ppu));s.render.resolution_y=int(round(h*ppu));c.ortho_scale=max(w,h);c.clip_end=4000
    v=(y0+y1)/2*.8;fwd=(0,math.cos(TH),-math.sin(TH));up=(0,math.sin(TH),math.cos(TH));D=1500
    o.location=((x0+x1)/2,up[1]*v-fwd[1]*D,up[2]*v-fwd[2]*D);o.rotation_euler=(math.pi/2-TH,0,0)
    s.render.film_transparent=True;s.cycles.samples=spp;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.image_settings.color_depth='16';s.render.filepath=OUT+name+'.png';bpy.ops.render.render(write_still=True)
    json.dump(dict(x0=x0,x1=x1,z0=z0,z1=z1),open(OUT+name+'.json','w'))
def bez(p,n=16):
    p=[Vector(q) for q in p];o=[]
    for i in range(n+1):t=i/n;u=1-t;o.append(p[0]*u**3+p[1]*3*u*u*t+p[2]*3*u*t*t+p[3]*t**3)
    return o
def catm(P_,n=8,closed=False):
    P_=[Vector(p) for p in P_];o=[];N=len(P_)
    for i in range(N if closed else N-1):
        a,b,c,d=(P_[(i-1)%N],P_[i],P_[(i+1)%N],P_[(i+2)%N]) if closed else (P_[max(0,i-1)],P_[i],P_[i+1],P_[min(N-1,i+2)])
        for k in range(n):t=k/n;o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    if not closed:o.append(P_[-1])
    return o
# ---------- the pieces ----------
def chair(b,M,s=1):
    e=M['ebony'];f=lambda x:x*s
    # a bentwood chair turned to look along the wall: back at -x
    ring=[(f(14.5*math.cos(q)),10*math.sin(q),43.5) for q in np.linspace(0,2*math.pi,41)[:-1]];b.tube(ring,1.9,e,closed=True)
    n=9;V=[];F=[]
    b.lathe([(0.1,42.6),(13,42.6),(13.6,43.6),(13,44.6),(0.1,44.9)],M['red'],sq=.68)
    for x,d in ((13,7.5),(13,-7.5)):b.tube(bez([(f(x-1),d*.9,43),(f(x),d,30),(f(x+.5),d*1.05,15),(f(x+2.4),d*1.12,0)]),1.55,e,taper=lambda t:1.1-.35*t)
    for d in (-7.5,7.5):b.tube(catm([(f(-15.5),d*1.1,0),(f(-13.6),d*1.02,20),(f(-13),d,43),(f(-14.8),d*1.02,66),(f(-16.6),d*.98,84),(f(-17),d*.55,95.5),(f(-17),0,98.6)],8),1.6,e,taper=lambda t:.8+.25*min(1,t*3))
    b.tube(catm([(f(-13.6),-4.6,46),(f(-15.2),-5.2,64),(f(-16.4),-4,80),(f(-16.7),0,87),(f(-16.4),4,80),(f(-15.2),5.2,64),(f(-13.6),4.6,46)],8),1.05,e)
    b.tube([(f(11.5*math.cos(q)),8*math.sin(q),19) for q in np.linspace(0,2*math.pi,37)[:-1]],.85,e,closed=True)
def stool(b,M):
    e=M['ebony']
    b.lathe([(0.1,68),(14.5,68),(15.6,70.2),(15.2,73),(12,75),(5,75.8),(0.1,75.6)],M['red'],sq=.75);b.lathe([(14.2,66.4),(15.5,66.8),(15.8,68.2),(15.2,69.2),(14,69.2)],M['brass'],sq=.75);b.lathe([(0.1,75.3),(1.1,75.3),(.9,76.4),(.1,76.6)],M['brass'],sq=1)
    for x,d in ((1,1),(1,-1),(-1,1),(-1,-1)):b.tube(bez([(x*9.5,d*7,67),(x*11,d*8,45),(x*13,d*9,22),(x*16,d*10.5,0)]),1.7,e,taper=lambda t:1.1-.3*t)
    b.tube([(13.2*math.cos(q),9.2*math.sin(q),24) for q in np.linspace(0,2*math.pi,41)[:-1]],1.15,M['brass'],closed=True)
def bistro(b,M):
    b.lathe([(0.1,68.4),(30,68.4),(31.2,69.3),(31.4,70.6),(30.4,71.6),(0.1,71.8)],M['marble'],res=72,sq=.62);b.lathe([(29,66.4),(31.4,66.6),(31.9,67.8),(31.4,69),(29,69)],M['brass'],res=72,sq=.62)
    b.lathe([(8,66.6),(4,64.6),(2.4,60),(2.1,52),(3.1,47.5),(3.7,45),(3.1,42.5),(2.1,38),(2.0,22),(2.8,17),(4.4,14),(4.2,11.5),(2.4,10)],M['oldbrass'],res=24)
    for q in (math.pi*.5+.0,math.pi*.5+2.094,math.pi*.5+4.189):
        c,s_=math.cos(q),math.sin(q)*.8;b.tube(bez([(0,0,15),(c*6,s_*6,16),(c*13,s_*13,4),(c*21,s_*21,2.2)]),2.2,M['oldbrass'],taper=lambda t:1.15-.45*t);b.lathe([(0.1,0),(2.6,0),(2.8,1.6),(1.6,3.2),(.1,3.4)],M['oldbrass'],c=(c*21,s_*21),res=16)
def dtable(b,M,rng):
    # the long table under its cloth: 92 across, 44 deep, 44 high; the cloth falls in folds
    nx,nd=96,56;W,Dp,Hh=49,25,44.5;V=[];F=[];drop=21
    pts=[]
    # rings: the top out to its edge, then down the fall
    def edge(t,off,zz,amp):
        L=2*(2*W+2*Dp);u=(t%1)*L;x=y=0
        if u<2*W:x,y,nx_,ny_=-W+u,-Dp,0,-1
        elif u<2*W+2*Dp:x,y,nx_,ny_=W,-Dp+(u-2*W),1,0
        elif u<4*W+2*Dp:x,y,nx_,ny_=W-(u-2*W-2*Dp),Dp,0,1
        else:x,y,nx_,ny_=-W,Dp-(u-4*W-2*Dp),-1,0
        r=3.5;cx=max(-W+r,min(W-r,x));cy=max(-Dp+r,min(Dp-r,y));v=Vector((x-cx,y-cy,0)) if (abs(x)>W-r and abs(y)>Dp-r) else None
        if v and v.length>0:v.normalize();x,y,nx_,ny_=cx+v.x*r,cy+v.y*r,v.x,v.y
        f=math.sin(u*.29)+.6*math.sin(u*.171+1.3)+.35*math.sin(u*.53+.4);o=off+amp*f;return (x+nx_*o,y+ny_*o,zz)
    N=420;Rg=[]
    for k,(off,zz,amp) in enumerate([(-1.2,Hh,0),(-.1,Hh-.3,0),(.5,Hh-1.2,.05),(.8,Hh-3,.25),(1.1,Hh-7,.7),(1.5,Hh-12,1.15),(1.9,Hh-17,1.5),(2.2,Hh-drop,1.75)]):
        Rg.append([edge(i/N,off,zz-(.9*math.sin(i/N*2*math.pi*26) if k==7 else 0),amp) for i in range(N)])
    base=0
    for r in Rg:V+=r
    for k in range(len(Rg)-1):
        for i in range(N):a=k*N+i;c=k*N+(i+1)%N;F.append((a,c,c+N,a+N))
    b.mesh('cloth',V,F,M['cloth']);top=[(x,y,z+.02) for x,y,z in Rg[0]];b.mesh('top',top,[tuple(range(N))],M['cloth'],smooth=False)
    for r_,zz in ((Rg[6],0),):b.tube([(x*1.004,y*1.006,z-1.2) for x,y,z in r_],.32,M['brass'],res=6,closed=True)
    for x,d in ((-40,-18),(40,-18),(-40,18),(40,18)):b.tube(catm([(x,d,30),(x,d,22),(x*1.01,d*1.01,8),(x*1.03,d*1.03,0)],5),2.7,M['ebony'],taper=lambda t:1.05-.3*t)
def plant(b,M,rng):
    b.lathe([(9.5,0),(11.5,.6),(12.4,3),(14.2,14),(15.2,25),(15.6,31),(16.8,32.6),(16.9,34.6),(15.4,35),(14.6,33),(0.1,32.6)],M['brass'],res=56);b.lathe([(14.6,20.2),(15.6,20.8),(15.5,22),(14.8,22.6)],M['oldbrass'],res=56);b.lathe([(0.1,33),(14,33),(13,33.4),(.1,33.6)],M['soil'])
    # a parlour palm: arching stems, their leaflets in two ranks
    for i in range(17):
        q=i*2.39996+rng.normal(0,.2);L=34+rng.random()*22;lean=.35+.75*((i%5)/4);dr=Vector((math.cos(q),math.sin(q),0));up=Vector((0,0,1));p0=dr*2+up*33
        c=[p0,p0+up*L*.55+dr*L*.12*lean,p0+up*L*(1.0-.3*lean)+dr*L*.5*lean,p0+up*L*(.86-.62*lean)+dr*L*(.62+.42*lean)];st=bez(c,18);m=M['leaf'] if i%3 else M['leaf2'];b.tube(st,.5,m,res=5,taper=lambda t:1.2-.9*t)
        V=[];F=[]
        for k in range(3,len(st)):
            t=(st[min(k+1,len(st)-1)]-st[k-1]).normalized();sd=t.cross(up).normalized();ll=(12.5*math.sin(math.pi*min(1,(k-1)/19)**.8)+3)*(.85+rng.random()*.3)
            for g in (-1,1):
                a=st[k];dv=(sd*g*.86+t*.55-up*(.18+.16*rng.random())).normalized();w=t*.95;mid=a+dv*ll*.45+up*.9;e=a+dv*ll-up*1.6;z=len(V);V+=[a,mid+w,e,mid-w];F.append((z,z+1,z+2,z+3))
        b.mesh('fr',V,F,m)
def cart(b,M):
    for z in (76,14):
        b.box(-33,33,-13,13,z-2.4,z,M['wal'],bev=.7)
        for d in (-13.4,13.4):b.tube([(-34,d,z+(4.6 if z>50 else 3)),(34,d,z+(4.6 if z>50 else 3))],.75,M['brass'],res=8)
        for x in (-34,34):b.tube([(x,-13.4,z+(4.6 if z>50 else 3)),(x,13.4,z+(4.6 if z>50 else 3))],.75,M['brass'],res=8)
    for x,d in ((-34,-13.4),(34,-13.4),(-34,13.4),(34,13.4)):
        b.tube([(x,d,8),(x,d,84)],1.15,M['brass'],res=12);b.lathe([(.1,86.6),(1.3,86.2),(1.8,85),(1.2,83.8),(.1,83.6)],M['brass'],c=(x,d),res=14)
        V=[(x+5*math.cos(q),d,5+5*math.sin(q)) for q in np.linspace(0,2*math.pi,29)[:-1]];b.tube(V,.95,M['ebony'],res=8,closed=True)
        for q in np.linspace(0,math.pi,5)[:-1]:b.tube([(x-4.6*math.cos(q),d,5-4.6*math.sin(q)),(x+4.6*math.cos(q),d,5+4.6*math.sin(q))],.35,M['brass'],res=6)
    b.tube(bez([(-34,-13.4,80),(-44,-13.4,84),(-44,13.4,84),(-34,13.4,80)]),1.1,M['brass'],res=10)
def rack(b,M):
    e=M['wal'];b.lathe([(2.6,8),(2.0,14),(1.7,40),(1.6,100),(1.5,140),(2.2,144),(1.4,147),(.1,147.4)],e,res=18);b.lathe([(.1,147),(1.8,147.6),(2.6,149.8),(1.8,152),(.1,152.6)],M['brass'],res=18)
    for q in (0,1.5708,3.1416,4.7124):
        c,s_=math.cos(q+.5),math.sin(q+.5)*.6;b.tube(bez([(0,0,16),(c*8,s_*8,15),(c*12,s_*12,4),(c*18,s_*18,1.4)]),1.7,e,taper=lambda t:1.1-.35*t)
        b.tube(catm([(0,0,132),(c*7,s_*7,131),(c*12,s_*12,136),(c*12.5,s_*12.5,143)],6),1.1,e,taper=lambda t:1.05-.35*t);b.lathe([(.1,142.4),(1.6,143),(1.9,144.4),(1.2,145.8),(.1,146)],M['brass'],c=(c*12.5,s_*12.5),res=12)
        b.tube(catm([(0,0,120),(c*6,s_*6,118.5),(c*9.5,s_*9.5,122),(c*9.8,s_*9.8,127)],6),.95,e)
    # a guest's long coat on a peg, its silk lining showing; a hat
    n,mz=40,22;V=[];F=[];cx,cy=8,-8
    for j in range(mz+1):
        t=j/mz;z=138-84*t;wd=3.2+7.2*min(1,t*3.4)**.7+3.2*t;dp=2.6+3.0*min(1,t*3)+1.4*t
        for i in range(n):q=i/n*2*math.pi;f=1+.10*math.sin(q*6+t*2)*min(1,t*2.4)+.06*math.sin(q*3+1);V.append((cx+3*t+wd*f*math.cos(q),cy+dp*f*math.sin(q),z-1.6*math.sin(q*2+.6)*(t>.96)))
    for j in range(mz):
        for i in range(n):a=j*n+i;c=j*n+(i+1)%n;F.append((a,c,c+n,a+n))
    b.mesh('coat',V,F,M['wool'])
    b.mesh('lin',[(cx+.4,cy-6.2,131),(cx+2.4,cy-6.6,120),(cx+4.6,cy-8.2,90),(cx+5.8,cy-9.2,56),(cx+8.6,cy-8.9,56),(cx+6.8,cy-8.1,90),(cx+4.2,cy-6.6,120),(cx+1.8,cy-6.1,131)],[(0,1,6,7),(1,2,5,6),(2,3,4,5)],M['silk'])
    hx,hd=-11,6;b.lathe([(10.4,144.6),(10.8,145.2),(7,145.6),(6.4,146.4),(6.1,151),(5.2,153.4),(2,152.4),(.1,152.2)],M['felt'],c=(hx,hd),res=36,sq=.8);b.lathe([(6.6,145.9),(6.65,148),(6.3,148.2),(6.3,145.8)],M['silk'],c=(hx,hd),res=36,sq=.8)
def easel(b,M):
    # a menu board leaning back on its leg; the board looks along the wall and toward us
    e=M['wal'];a=Vector((0,0,104));f=Vector((26,0,1));bk=Vector((-22,0,1));ax=(f-a);
    for d in (-12,12):b.tube([a+Vector((0,d*.86,0)),f+Vector((0,d,0))],1.5,e,res=8)
    b.tube([a,bk],1.3,e,res=8);b.tube([a+Vector((0,-11,0)),a+Vector((0,11,0))],1.4,e,res=8)
    u=ax.normalized();w=Vector((0,1,0));nr=u.cross(w).normalized();nr=nr if nr.x>0 else -nr;Lc=ax.length
    q=lambda t,d,o:tuple(a+u*(Lc*t)+w*d+nr*o)
    def slab(t0,t1,d0,d1,o0,o1,m):b.mesh('s',[q(t0,d0,o0),q(t1,d0,o0),q(t1,d1,o0),q(t0,d1,o0),q(t0,d0,o1),q(t1,d0,o1),q(t1,d1,o1),q(t0,d1,o1)],[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m,smooth=False)
    slab(.05,.74,-13,13,1,2.6,M['slate'])
    for d in (-13.6,13.6):slab(.04,.75,d-1.2,d+1.2,.6,3.6,e)
    for t in (.045,.745):slab(t-.012,t+.012,-14.8,14.8,.6,3.6,e)
    for i,t in enumerate((.13,.2,.27,.34,.41,.5,.57,.64)):
        L=(9,7,10,8,9,6,10,7)[i];b.tube([q(t,-9.5+k*(L*2)/12,2.9+.05*math.sin(k)) for k in range(13)],.42,M['chalk'],res=5)
def easelt(b,M):
    easel(b,M)
    for o in b.objs:o.data.transform(Matrix.Rotation(math.radians(-128),4,'Z')@Matrix.Translation((-2,0,0)))
def lantern(b,M,lit=True):
    # the middle at z 0: a brass cap drawn to a point, six panes between bars, a turned foot
    br=M['brass'];b.tube([(2.4*math.cos(q),0,20+2.4*math.sin(q)) for q in np.linspace(0,2*math.pi,25)[:-1]],.55,br,res=8,closed=True);b.lathe([(.1,17.8),(1.4,17.4),(1.5,16),(2.4,15),(1.7,14.2),(2.4,12),(4.6,9.6),(8,7.8),(9.8,6.4),(9.9,5.4),(8.2,5),(.1,5)],br,res=6);b.lathe([(8.4,5.2),(9.2,4.6),(8.6,4),(7.2,4)],M['oldbrass'],res=6)
    for k in range(6):
        q=k/6*2*math.pi;c,s_=math.cos(q),math.sin(q);b.tube([(c*7.9,s_*7.9,4.6),(c*6.1,s_*6.1,-8.6)],.62,br,res=6);q2=q+math.pi/6;c2,s2=math.cos(q2),math.sin(q2)
        b.lathe([(.1,0),(.9,0),(.9,.5),(.1,.5)],br,c=(c*8.9,s_*8.9),res=8)
        a0=Vector((c*7.7,s_*7.7,1));c3,s3=math.cos(q+math.pi/3),math.sin(q+math.pi/3);a1=Vector((c3*7.7,s3*7.7,1));b.tube(bez([a0,a0+Vector((0,0,3.6)),a1+Vector((0,0,3.6)),a1]),.34,br,res=6)
        for z,rad in ((-3.4,6.75),):b.tube([(c*rad,s_*rad,z),(c3*rad,s3*rad,z)],.28,br,res=5)
        for j in range(3):  # the cap is pierced
            t=.25+.25*j;x=(c*(1-t)+c3*t)*7.3;y=(s_*(1-t)+s3*t)*7.3;b.lathe([(.1,0),(.55,0),(.55,.3),(.1,.3)],M['pane'] if lit else M['ebony'],c=(x*.92,y*.92),res=8);b.objs[-1].data.transform(Matrix.Translation((0,0,8.0)))
    b.lathe([(7.3,4.4),(5.7,-8.4)],M['pane'] if lit else M['panedark'],res=6)
    b.lathe([(6.6,-8.2),(7.4,-8.6),(7.4,-10),(6,-10.8),(3.2,-12.4),(2.0,-14.6),(1.1,-15.2),(1.5,-16.6),(.9,-17.8),(.1,-18)],br,res=6)
    if lit:b.lathe([(.1,2.6),(.7,.8),(1.2,-1.4),(.9,-3),(.1,-3.6)],M['drop'],res=16)
# wares, each about its own middle as the game has it (its foot 3 to 7 under)
def ware(b,M,k):
    if k=='plate':b.lathe([(.1,-2.4),(3.4,-2.4),(4,-2),(7.4,-.9),(7.6,-.5),(7.2,-.6),(4,-1.5),(.1,-1.6)],M['china'],res=40);b.mesh('f',*blob(R,(-.6,.4,-.6),2.9,1.3),M['food']);b.mesh('f',*blob(R,(2.9,-1.2,-.7),1.5,.9),M['green'])
    if k=='bowl':b.lathe([(.1,-3.4),(2.4,-3.4),(2.6,-2.8),(5.4,.2),(6.2,2.2),(5.8,2.3),(5,.6),(2.4,-2),(.1,-2.2)],M['china'],res=40);b.mesh('f',*blob(R,(0,0,.6),3.4,1.2),M['green'])
    if k=='glass':b.lathe([(.1,-5.6),(3,-5.6),(3,-5.2),(.5,-4.8),(.4,-1.6),(1.6,-.8),(3,1.2),(3.2,3.6),(2.7,6),(2.5,6),(2.9,3.6),(2.7,1.4),(.1,-.4)],M['glass'],res=32);b.lathe([(.1,-.5),(1.5,-.4),(2.6,1.3),(2.8,2.6),(.1,2.6)],M['wine'],res=32)
    if k=='bottle':b.lathe([(.1,-6.4),(3.3,-6.4),(3.5,-5.6),(3.5,5),(3,7.4),(1.4,9.6),(1.2,15.2),(1.5,15.4),(1.5,16.2),(.1,16.2)],M['bottle'],res=32);b.lathe([(3.56,-3.6),(3.56,3.2),(3.5,3.2),(3.5,-3.6)],M['paper'],res=32);b.lathe([(1.3,11.6),(1.4,16.4),(.1,16.6)],M['red'],res=20)
    if k=='candle':b.lathe([(.1,-5),(4.2,-5),(4.6,-4.2),(3.8,-3.9),(1.6,-3.6),(1.5,-2.4),(2,-1.8),(1.7,-1.2),(.1,-1.2)],M['brass'],res=32);b.lathe([(1.35,-1.6),(1.3,8.6),(1.0,9.2),(.1,8.9)],M['wax'],res=20)
    if k=='vase':
        b.lathe([(.1,-6),(2.2,-6),(2.4,-5.4),(4.3,-1.6),(4.4,.6),(2.6,3.4),(1.8,5),(2.4,6.4),(2.1,6.4),(1.5,5),(.1,4.8)],M['china'],res=36)
        for i,(x,d,z,c) in enumerate(((-4,0,13,(.5,.05,.09)),(0,-1,16,(.62,.42,.10)),(4.2,1,12.6,(.55,.12,.05)),(1.8,2,10.6,(.5,.05,.09)),(-2.2,-2,10.4,(.62,.5,.3)))):
            b.tube(bez([(0,0,5),(x*.1,d*.1,8),(x*.6,d*.6,z-4),(x,d,z)]),.3,M['leaf'],res=5);m=P('pet%d'%i,c,.6)
            for j in range(9):q=j*2.4;r_=.5+.24*j;b.mesh('p',*blob(R,(x+math.cos(q)*r_*.62,d+math.sin(q)*r_*.62,z+.9-.14*j),1.15,.75,6),m)
def blob(rng,c,r,h,n=12):
    V=[];F=[];m=max(4,n//2)
    for i in range(m+1):
        t=i/m*math.pi
        for k in range(n):q=k/n*2*math.pi;j=1+.16*math.sin(q*3+i)+.1*rng.normal();V.append((c[0]+r*math.sin(t)*math.cos(q)*j,c[1]+r*math.sin(t)*math.sin(q)*j,c[2]+h*math.cos(t)))
    for i in range(m):
        for k in range(n):a=i*n+k;d=i*n+(k+1)%n;F.append((a,d,d+n,a+n))
    return V,F
JOBS=dict(chair=(chair,(-26,26,-16,106)),chairl=(lambda b,M:chair(b,M,-1),(-26,26,-16,106)),stool=(stool,(-22,22,-14,86)),bistro=(bistro,(-37,37,-22,94)),dtable=(lambda b,M:dtable(b,M,R),(-60,60,-24,70)),plant=(lambda b,M:plant(b,M,R),(-58,58,-22,102)),cart=(cart,(-52,44,-16,102)),rack=(rack,(-28,30,-16,162)),easel=(easelt,(-36,36,-26,122)),
  lantern=(lantern,(-13,13,-23,28)),lanternd=(lambda b,M:lantern(b,M,False),(-13,13,-23,28)),**{'w_'+k:((lambda k:lambda b,M:ware(b,M,k))(k),(-11,11,-11,24)) for k in ('plate','bowl','glass','bottle','candle','vase')})
if __name__=='__main__':
    ppu=float(sys.argv[1]);spp=int(sys.argv[2]);names=sys.argv[3].split(',') if len(sys.argv)>3 else list(JOBS)
    for nm in names:
        fn,(x0,x1,z0,z1)=JOBS[nm];s=reset();b=B(s);M=mats();fn(b,M);lights(s,b);shot(s,b,nm,x0,x1,z0,z1,shear=not nm.startswith('lantern'),ppu=ppu*(2 if nm[0]=='w' or nm.startswith('lantern') else 1),spp=spp);print('done',nm,flush=True)
