# The long table turned over: on either end, and on its back with its legs in the air. Bare walnut under, the cloth slid off it.
#   python3 flipped.py [ppu 4] [spp 64]
import sys,math,numpy as np
from props import *
def frame(b,M,T):
    n0=len(b.objs);w,e=M['wal'],M['ebony']
    def box(x0,x1,d0,d1,z0,z1,m,bev=.7):
        V=[(x,d,z) for z in (z0,z1) for d in (d0,d1) for x in (x0,x1)];o=b.mesh('bx',V,[(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)],m,smooth=False)
        ob=b.objs[-1];mo=ob.modifiers.new('b','BEVEL');mo.width=bev;mo.segments=3
    box(-48,48,-24.5,24.5,40.6,44.2,w,1.0)
    for d in (-19.5,18):box(-41,41,d,d+1.5,34.5,40.6,w)
    for x in (-42.5,41):box(x,x+1.5,-19.5,19.5,34.5,40.6,w)
    box(-1.2,1.2,-18,18,36.5,40.6,w)
    for x,d in ((-40,-18),(40,-18),(-40,18),(40,18)):b.tube(catm([(x,d,41),(x,d,30),(x*1.0,d,18),(x*1.01,d*1.01,8),(x*1.03,d*1.03,0)],5),2.7,e,taper=lambda t:1.15-.35*t);b.lathe([(.1,0),(2.1,0),(2.3,1.4),(1.9,3),(.1,3.1)],M['brass'],c=(x*1.03,d*1.03),res=16)
    bpy.context.view_layer.update()
    for o in b.objs[n0:]:
        if o.type=='MESH':o.data.transform(T)
        else:o.matrix_world=T@o.matrix_world
def rot(a):c,s=math.cos(a),math.sin(a);return Matrix(((c,0,s,0),(0,1,0,0),(-s,0,c,0),(0,0,0,1)))
def noise1(rng,n,k):
    a=[(rng.uniform(.5,1)/(1+j*.5),rng.uniform(1.5,9)*(1+j*.35),rng.uniform(0,6.3)) for j in range(k)];return lambda t:sum(p*math.sin(f*t*2*math.pi+q) for p,f,q in a)
def back(b,M):
    # on its back: the top on the floor in a spill of its own cloth
    frame(b,M,Matrix.Translation((0,0,46))@rot(math.pi));rng=np.random.default_rng(5);nx,nd=150,80;V=[];F=[];n1,n2=noise1(rng,0,5),noise1(rng,0,5)
    for j in range(nd):
        for i in range(nx):
            u,v=i/(nx-1)*2-1,j/(nd-1)*2-1;q=math.atan2(v,u)/(2*math.pi);R=1+.05*n1(q);x,d=u*64*R,v*36*R;e=max(abs(u),abs(v))
            f=abs(math.sin(x*.19+1.6*math.sin(d*.11)+n2(q*.6)))**.7*3.1+abs(math.sin(d*.27+1.4*math.sin(x*.09)))**.8*1.9;z=.5+f*np.clip((1-e)*3.2,.12,1)
            if abs(x)<48 and abs(d)<24:z=min(z,1.6)
            V.append((x,d,z))
    for j in range(nd-1):
        for i in range(nx-1):a=j*nx+i;F.append((a,a+1,a+1+nx,a+nx))
    b.mesh('spill',V,F,M['cloth'])
def end(b,M,s):
    # on one end, its top facing +x (s 1) or -x: the cloth caught over the upper edge, the rest of it down the face and along the floor
    frame(b,M,Matrix.Translation((-44.2*s,0,48))@rot(math.pi/2*s) if s>0 else Matrix.Translation((44.2,0,48))@rot(-math.pi/2))
    rng=np.random.default_rng(8);n1=noise1(rng,0,5);n2=noise1(rng,0,4);path=[(-5.6,72),(-5.2,80),(-4.9,90),(-4.2,96.6),(-1.8,97.4),(.7,96.8),(1.1,90),(1.6,75),(2.2,55),(2.8,35),(3.6,16),(6,5),(12,1.8),(20,2.6),(27,1.0)]
    P_=catm([(p[0],0,p[1]) for p in path],6);n=len(P_);m=90;V=[];F=[]
    for i,(x,_,z) in enumerate(P_):
        t=i/(n-1);k=.25+1.5*max(0,(96-z)/96) if t>.3 else .3+(90-z)*.03
        for j in range(m):
            d=-26.5+53*j/(m-1);f=(math.sin(d*.62+.5*n2(t))+.6*math.sin(d*.37+1.1))*k*.8+.4*k;dd=d*(1+.05*t)+(1.2*n1(t*.5) if t>.35 else 0);ht=max(.4,z+(1.5*abs(math.sin(d*.4+x*.3)) if z<4 else 0)+(1.8*n1(d/60) if i in(0,n-1) else 0)*(1 if i==0 else 0));V.append((s*(x+max(0,f) if t>.3 else x-max(0,f)),dd,ht))
    for i in range(n-1):
        for j in range(m-1):a=i*m+j;F.append((a,a+1,a+1+m,a+m))
    b.mesh('hang',V,F,M['cloth'])
J=dict(dtableb=(back,(-76,76,-34,66)),dtabler=(lambda b,M:end(b,M,1),(-56,40,-26,122)),dtablel=(lambda b,M:end(b,M,-1),(-40,56,-26,122)))
if __name__=='__main__':
    ppu=float(sys.argv[1]);spp=int(sys.argv[2]);only=sys.argv[3].split(',') if len(sys.argv)>3 else list(J)
    for nm in only:
        fn,(x0,x1,z0,z1)=J[nm];s=reset();b=B(s);M=mats();fn(b,M);lights(s,b);shot(s,b,nm,x0,x1,z0,z1,ppu=ppu,spp=spp);print('done',nm,flush=True)
