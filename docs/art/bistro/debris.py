import sys;ar=sys.argv[:];sys.argv=['x','4','32']
from props import *
from divs import tex,quad
ppu=float(ar[1]);spp=int(ar[2]);s=reset();b=B(s);M=mats();Q=np.random.default_rng(77)
import cv2
I=cv2.imread('../lantern-bistro-3.jpg');cv2.imwrite('pic1.png',I[433:601,171:299])
wd=noisy(P('wd',(.055,.024,.012),.3,Coat_Weight=.5,Coat_Roughness=.12),.10,.5,.12,.4,stretch=(1,7,7));raw=noisy(P('raw',(.42,.25,.12),.8),.3,.35,.4,.5,stretch=(1,8,8));gl=P('gl',(.55,.8,.75),.04,Coat_Weight=1.);gl.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value=.34;pl=noisy(P('pl',(.42,.38,.32),.95),.4,.3,.5,.6)
def place(objs,x,d,z,yaw,tilt=0,roll=0):
    T=Matrix.Translation((x,d,z))@Matrix.Rotation(yaw,4,'Z')@Matrix.Rotation(tilt,4,'Y')@Matrix.Rotation(roll,4,'X')
    for o in objs:o.data.transform(T)
def splint(x0,y,n,L,sg=1):
    o=[]
    for i in range(n):
        w=.5+Q.random()*1.6;l=L*(.35+Q.random());yy=y-14+28*Q.random();z=.5+Q.random()*1.5;V=[(x0-sg*3,yy-w,z-.5),(x0-sg*3,yy+w,z-.5),(x0-sg*3,yy,z+.7),(x0+sg*l,yy+Q.normal()*1.6,z+Q.normal()*.5)];o.append(b.mesh('sp',V,[(0,1,2),(0,1,3),(1,2,3),(2,0,3)],raw if Q.random()<.7 else wd,smooth=False))
    return o
def leaf(a0,a1,brk0,brk1):
    # a door leaf along x: its foot at 0, its head at 124; its glass was from 66 up
    k=len(b.objs);L=a1-a0
    for y0,y1 in ((-15.4,-11.4),(11.4,15.4)):b.box(a0,a1,y0,y1,0,2.6,wd,bev=.4)
    for x0,x1 in ((0,7),(58,64),(118,124)):
        if x0>=a0-1 and x1<=a1+1:b.box(max(a0,x0),min(a1,x1),-11.6,11.6,0,2.5,wd,bev=.4)
    if a0<50:
        b.box(max(a0,7),min(58,a1),-11.6,11.6,.7,1.7,wd,bev=.2);b.box(max(a0,11),min(54,a1),-8.4,8.4,1.2,2.4,wd,bev=.7)
        for y in (-9.4,9.4):b.tube([(max(a0,10),y,2.3),(min(55,a1),y,2.3)],.34,M['brass'],res=6)
        b.box(1,6.4,-14.6,14.6,2.4,2.9,M['brass'],bev=.2)
    if a1>70:
        for i in range(9):  # teeth of glass left in its frame
            x=max(a0,66)+(min(a1,117)-max(a0,66))*Q.random();sg=1 if Q.random()<.5 else -1;b.mesh('t',[(x-2.4,sg*11.4,1.4),(x+2.6,sg*11.4,1.4),(x+Q.normal()*1.2,sg*(11.4-3-6*Q.random()),1.5)],[(0,1,2)],gl,smooth=False)
        b.tube([(max(a0,66),-11.2,2.7),(min(a1,117),-11.2,2.7)],.4,M['brass'],res=6);b.tube([(max(a0,66),11.2,2.7),(min(a1,117),11.2,2.7)],.4,M['brass'],res=6)
    if brk1:splint(a1,0,13,11,1)
    if brk0:splint(a0,0,13,11,-1)
    return b.objs[k:]
D0=212
place(leaf(0,124,0,0),44,D0-10,.3,-.42,.02,.03);place(leaf(0,60,0,1),118,D0-40,1.6,.55,-.03,.05);place(leaf(66,124,1,0),-22,D0-34,.4,-.75,.0,-.04)
k=len(b.objs);m=tex('pic',A+'pic1.png',.35)
for x0,x1,y0,y1 in ((-31,31,-24,-19.5),(-31,31,19.5,24),(-31,-26.5,-24,24),(26.5,31,-24,24)):b.box(x0,x1,y0,y1,0,3.4,M['oldbrass'],bev=1.2)
quad(b,[(-27,-20,1.4),(-27,20,1.4),(27,20,1.4),(27,-20,1.4)],m,uv=((0,1),(1,1),(1,0),(0,0)));place(b.objs[k:],146,D0-6,2.2,.22,-.05,.10)
def scatter(n,f):
    for i in range(n):
        a=math.pi*(1.02+.96*Q.random());r=Q.random()**.72*150;x=66+math.cos(a)*r*1.05;d=232+math.sin(a)*r*.74
        if d>234 or d<96:continue
        f(x,d)
def chip(x,d):
    L=1.2+Q.random()**2.4*13;w=.3+Q.random()*.95;k=len(b.objs);b.box(-L/2,L/2,-w/2,w/2,0,.4+Q.random()*.9,raw if Q.random()<.45 else wd,bev=.12);place(b.objs[k:],x,d,.05,Q.random()*6.3,Q.normal()*.10,Q.normal()*.3)
def shard(x,d):
    r=.5+Q.random()**2.6*3.6;a=Q.random()*6.3;V=[(math.cos(a+t)*r*(.5+.7*Q.random()),math.sin(a+t)*r*(.5+.7*Q.random()),.25+Q.random()*.5) for t in (0,1.9,3.6)];b.mesh('sh',V,[(0,1,2)],gl,smooth=False);b.objs[-1].data.transform(Matrix.Translation((x,d,0)))
def lump(x,d):
    r=.3+Q.random()**3*1.7;b.mesh('lu',*blob(Q,(0,0,r*.5),r,r*.7,8),pl,smooth=False);b.objs[-1].data.transform(Matrix.Translation((x,d,0)))
scatter(620,chip);scatter(420,shard);scatter(170,lump)
def arl(x,d,z,sx,sy,pw,col,to):
    li=bpy.data.lights.new('a','AREA');li.shape='RECTANGLE';li.size=sx;li.size_y=sy;li.energy=pw;li.color=col;o=bpy.data.objects.new('a',li);s.collection.objects.link(o);o.location=(x,d,z);o.rotation_euler=(Vector(to)-Vector((x,d,z))).to_track_quat('-Z','Y').to_euler()
arl(66,262,70,60,130,7.5e4,(.52,.80,.90),(70,190,0));arl(150,150,230,60,60,6.5e4,(1,.68,.38),(90,180,0));arl(60,-120,200,200,120,4.5e4,(1,.74,.5),(60,180,0));s.world.node_tree.nodes['Background'].inputs[0].default_value=(.02,.018,.016,1)
shot(s,b,'debris',-150,330,40,185,ppu=ppu,spp=spp)
