# what stands on the pavement, each on clear film, in the game's view: python3 props.py <pixels a unit> <samples> [names]
import sys,bpy,math,json,numpy as np
sys.path[:0]=['/home/claude/art','/home/claude/bfunkmcgee/ilyas/docs/art/bistro'];import bl,things as T
PX,SP=float(sys.argv[1]),int(sys.argv[2]);ON=sys.argv[3:];A='/home/claude/art/';S=.01
def board(at=(0,0),flat=False):
    O=[];W=T.OAK();x,y=at
    im=bl.img(A+'board.png');m,N,L=bl.mat('slate');t=N.new('ShaderNodeTexImage');t.image=im;L.new(t.outputs[0],N['Principled BSDF'].inputs['Base Color']);N['Principled BSDF'].inputs['Roughness'].default_value=.6
    def bx(x0,x1,y0,y1,z0,z1,tilt,m_=W):
        V=[(a,b+c*tilt,c) for c in (z0,z1) for a,b in ((x0,y0),(x1,y0),(x1,y1),(x0,y1))];o=T.obj('b',V,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m_,False);b=o.modifiers.new('b','BEVEL');b.width=.35*S;b.segments=2;O.append(o)
    k=.2
    bx(-11,-9,0,1.6,0,34,k);bx(9,11,0,1.6,0,34,k);bx(-9,9,0,1.6,31.5,34,k);bx(-9,9,0,1.6,5,7.4,k);bx(-11,-9.4,13,14.4,0,33,-k*.95);bx(9.4,11,13,14.4,0,33,-k*.95);bx(-9.4,9.4,13.6,14.4,9,10.6,-k*.95)
    V=[(a,.5+c*k,c) for a,c in ((-9.1,7.2),(9.1,7.2),(9.1,31.7),(-9.1,31.7))];O.append(bl.plane('sl',V,[(0,0),(1,0),(1,1),(0,1)],m));return O
def world_up():
    s=bpy.context.scene;s.cycles.samples=SP;s.cycles.max_bounces=5;b=s.world.node_tree.nodes['Background'];b.inputs[0].default_value=(.20,.27,.34,1);b.inputs[1].default_value=.16
    def pl(x,y,z,e,c,r=6):l=bpy.data.lights.new('p','POINT');l.energy=e;l.color=c;l.shadow_soft_size=r*S;o=bpy.data.objects.new('p',l);o.location=(x*S,y*S,z*S);s.collection.objects.link(o)
    def ar(x,y,z,w,h,e,c,rx,rz=0):l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=w*S;l.size_y=h*S;l.energy=e;l.color=c;o=bpy.data.objects.new('a',l);o.location=(x*S,y*S,z*S);o.rotation_euler=(math.radians(rx),0,math.radians(rz));s.collection.objects.link(o)
    return s,pl,ar
WARM=(1,.60,.27)
def go(n,mk,box,setup):
    if ON and n not in ON:return
    bl.reset();s,pl,ar=world_up();O=mk();setup(pl,ar);x0,x1,z0,z1=box;s.render.film_transparent=True;bl.cam(s,x0,x1,-z1,-z0,PX,gb=0);s.render.image_settings.file_format='OPEN_EXR';s.render.image_settings.color_mode='RGBA';s.render.filepath=A+'spr/%s.exr'%n;bpy.ops.render.render(write_still=True);json.dump(dict(x0=x0,x1=x1,z0=z0,z1=z1),open(A+'spr/%s.json'%n,'w'))
def turn(O,ax,ang,off=(0,0,0)):
    from mathutils import Matrix,Vector
    M=Matrix.Translation(Vector([c*S for c in off]))@Matrix.Rotation(math.radians(ang),4,ax)
    for o in O:o.matrix_world=M@o.matrix_world
    return O
import os;os.makedirs(A+'spr',exist_ok=True)
def L1(pl,ar):
    pl(22.4,-16,197,.55,WARM,4);ar(-60,55,110,120,200,5.0,(1,.50,.22),-90,-20);ar(-70,-120,150,80,160,.75,(.86,.88,.90),70,-35);ar(60,-160,60,120,120,1.5,(1,.62,.36),78,18);pl(8,-22,4,.10,WARM,8)
go('lamp',lambda:T.lampost(),(-14,36,-12,224),L1)
def L2(side):
    def f(pl,ar):
        pl(side*26,16,62,.42,WARM,5);pl(-side*60,30,150,.9,WARM,8);ar(0,34,50,110,90,2.6,(1,.40,.20),-90);ar(-30,-90,80,90,90,1.5,(.62,.75,.8),62,-15);ar(40,-110,40,90,60,1.0,(1,.6,.34),76,14)
    return f
go('bayl',lambda:T.bay(seed=11),(-20,20,-13,62),L2(1));go('bayr',lambda:T.bay(seed=12),(-20,20,-13,62),L2(-1))
FIRE=(1,.36,.10)
def L3(pl,ar):ar(20,46,40,110,80,9,FIRE,-90);pl(30,30,30,.9,FIRE,8);ar(-30,-90,80,90,90,1.2,(.62,.75,.8),62,-15);ar(40,-110,40,90,60,1.0,(1,.6,.34),76,14)
go('baydown',lambda:turn(T.bay(seed=11,char=1),'Y',-97,(26,0,11)),(-50,42,-18,40),L3)
go('baychar',lambda:turn(T.bay(seed=12,char=1),'Y',3),(-20,22,-13,64),L3)
go('menu',lambda:turn(board(),'Z',-9),(-16,20,-8,50),L2(1))
go('menudown',lambda:turn(turn(board(),'X',-84,(0,-8,2.2)),'Z',38),(-32,36,-22,36),L3)

def steps():
    G=T.mat('granite',(.20,.19,.18),.30,bump=.55,scale=95,coat=.5);O=[]
    for x0,x1,d0,h in ((180,292,0,4.5),(185,287,7.5,9)):
        d1=15.5;V=[(X-180+.2*d,d,z) for z in (-1,h) for X,d in ((x0,d0),(x1,d0),(x1,d1),(x0,d1))];o=T.obj('s',V,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],G,False);b=o.modifiers.new('b','BEVEL');b.width=.7*S;b.segments=3;O.append(o)
    return O
def L4(pl,ar):
    ar(57,13,52,62,60,2.4,(1,.52,.28),-62);pl(12,-4,95,.55,WARM,3);pl(104,-4,95,.55,WARM,3);ar(57,-90,70,150,60,2.2,(1,.68,.44),60);pl(150,-8,190,.9,WARM,4)
go('steps',steps,(-4,122,-3,22),L4)
