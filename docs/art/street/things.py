# what stands in the street, in the game's units, for Blender: x across (the picture's), y into it, z up. mk(part) makes meshes and gives back the objects
import bpy,math,numpy as np,random
S=.01
def mat(n,base=(.02,.02,.022),rough=.35,metal=0,emit=None,es=0,coat=0,bump=0,scale=60,alpha=None):
    m=bpy.data.materials.get(n)
    if m:return m
    m=bpy.data.materials.new(n);m.use_nodes=True;N,L=m.node_tree.nodes,m.node_tree.links;b=N['Principled BSDF'];b.inputs['Base Color'].default_value=(*base,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.08
    if emit:b.inputs['Emission Color'].default_value=(*emit,1);b.inputs['Emission Strength'].default_value=es
    if bump:
        t=N.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=scale;t.inputs['Detail'].default_value=6;u=N.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;u.inputs['Distance'].default_value=.004;L.new(t.outputs['Fac'],u.inputs['Height']);L.new(u.outputs['Normal'],b.inputs['Normal'])
        r=N.new('ShaderNodeMapRange');r.inputs['To Min'].default_value=max(.05,rough-.12);r.inputs['To Max'].default_value=rough+.18;L.new(t.outputs['Fac'],r.inputs['Value']);L.new(r.outputs['Result'],b.inputs['Roughness'])
    return m
IRON=lambda:mat('iron',(.014,.015,.018),.34,.55,coat=.5,bump=.35,scale=45)
GOLD=lambda:mat('gold',(.78,.47,.16),.24,1,bump=.15,scale=90)
BRASS=lambda:mat('brass',(.66,.43,.17),.3,1,bump=.2,scale=70)
OAK=lambda:mat('oak',(.035,.02,.013),.45,bump=.5,scale=30)
FLAME=lambda:mat('flame',(1,.8,.5),.5,emit=(1,.66,.30),es=40)
GLOW=lambda:mat('glow',(1,.8,.5),.5,emit=(1,.60,.25),es=1.15)
def obj(n,V,F,m,smooth=True):
    me=bpy.data.meshes.new(n);me.from_pydata([tuple(c*S for c in v) for v in V],[],F);me.materials.append(m);o=bpy.data.objects.new(n,me);bpy.context.scene.collection.objects.link(o)
    if smooth:
        for p in me.polygons:p.use_smooth=True
    return o
def lathe(P,m,n=28,flute=0,fd=.0,at=(0,0)):
    "P: (radius, z) up the thing; flute: so many hollows round it, fd deep"
    V=[];F=[]
    for r,z in P:
        for i in range(n):
            a=i/n*math.tau;k=1-(fd*(.5+.5*math.cos(a*flute)) if flute else 0);V.append((at[0]+r*k*math.cos(a),at[1]+r*k*math.sin(a),z))
    for j in range(len(P)-1):
        for i in range(n):F.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    F.append(tuple((len(P)-1)*n+i for i in range(n)));return obj('l',V,F,m,smooth=n>12)
def tube(P,r,m,n=10):
    P=[np.array(p,float) for p in P];V=[];F=[];up=np.array([0,1,.01]);R=r if callable(r) else (lambda t:r)
    for i,p in enumerate(P):
        d=P[min(i+1,len(P)-1)]-P[max(i-1,0)];d/=np.linalg.norm(d)+1e-9;s=np.cross(d,up);s/=np.linalg.norm(s)+1e-9;t=np.cross(s,d)
        for k in range(n):a=k/n*math.tau;V.append(tuple(p+(math.cos(a)*s+math.sin(a)*t)*R(i/(len(P)-1))))
    for i in range(len(P)-1):
        for k in range(n):F.append((i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k))
    F.append(tuple(range(n)));F.append(tuple((len(P)-1)*n+k for k in range(n)));return obj('t',V,F,m)
def bez(p0,p1,p2,p3,n=26):
    p0,p1,p2,p3=[np.array(p,float) for p in (p0,p1,p2,p3)];return [tuple((1-t)**3*p0+3*(1-t)**2*t*p1+3*(1-t)*t*t*p2+t**3*p3) for t in np.linspace(0,1,n)]
def lampost(at=(0,0),z=0,lit=True,n_leaf=1):
    "the street's lamp as his second picture has it, at the game's own measures: 210 high, its lantern at 22.4 out and 197 up"
    O=[];I,G=IRON(),GOLD();x,y=at;Q=lambda P:[(r,h+z) for r,h in P]
    O.append(lathe(Q([(8.6,0),(8.6,3.2),(7.6,4.2),(7.2,5),(7.2,13),(7.9,14),(7.9,15.4),(6.2,16.6)]),I,8,at=at))
    O.append(lathe(Q([(6.0,16.4),(6.6,18.5),(6.9,22),(6.0,27),(4.4,31),(3.7,33.4),(4.7,34.4),(4.7,36.2),(3.6,37.2)]),I,32,8,.10,at=at))
    O.append(lathe(Q([(3.1,37),(2.9,60),(2.6,110),(2.35,160),(2.2,186)]),I,32,8,.17,at=at))
    for h,r in ((62,3.7),(118,3.4),(170,3.2)):O.append(lathe(Q([(r*.8,h-1.8),(r,h-.8),(r,h+.8),(r*.8,h+1.8)]),I,24,at=at))
    O.append(lathe(Q([(2.2,186),(3.6,187.5),(3.9,190),(2.8,193),(2.0,196),(2.6,198),(1.8,201),(.7,206),(.2,211)]),I,24,at=at))
    P=lambda q:[(a+x,b+y,c+z) for a,b,c in q]
    arm=bez((0,0,186),(1.5,0,205),(9,0,219),(19,0,217))+bez((19,0,217),(24,0,216),(27,0,212),(24.6,0,209.6))[1:];O.append(tube(P(arm),lambda t:1.75-.85*t,I))
    O.append(tube(P(bez((22.4,0,216.2),(21.2,0,214),(23.6,0,212.4),(22.4,0,210.4),12)),.55,I,8))
    # the vines: three strands of gold wound up the post and out along the arm, loose at their ends
    R=random.Random(4)
    for s in range(3):
        q=[];ph=s*2.1+.4;top=(206,196,188)[s]
        for i in range(150):
            t=i/149;h=16+t*(top-16);r=(5.4 if h<34 else 3.5)+1.7*(.5+.5*math.sin(h*.07+s*1.9))+(1.4*max(0,t-.9)*10*.6);a=ph+h*.062*(1 if s<2 else -1);q.append((r*math.cos(a),r*math.sin(a),h))
        O.append(tube(P(q),lambda t:.62*(1-.45*t),G,7))
        for i in range(6,146,11):
            c=np.array(q[i]);d=c*np.array([1,1,0]);d/=np.linalg.norm(d)+1e-6;L=R.uniform(3.2,5);w=1.15;u=np.array([0,0,1]);tip=c+d*L*.75+u*L*.75;sd=np.cross(d,u);mid=(c+tip)/2+u*.4
            O.append(obj('leaf',P([c,mid+sd*w,tip,mid-sd*w,mid+d*.5]),[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],G,False))
    for s,(dx,dz) in enumerate(((0,1.7),(.4,-1.3))):
        q=[];m=len(arm)
        for i in range(6,m-12):
            a=arm[i];t=i/m;q.append((a[0]+dx+1.5*math.sin(t*15+s*2),1.7*math.cos(t*15+s*2),a[2]+dz+1.4*math.sin(t*11+s)))
        O.append(tube(P(q),lambda t:.58*(1-.5*t),G,7))
    sc=[(8+5.6*(1-a/9)*math.cos(a+2.4),-.4,198+5.6*(1-a/9)*math.sin(a+2.4)) for a in np.linspace(0,7.6,46)];O.append(tube(P(sc),lambda t:.75*(1-.5*t),G,8))
    # the lantern: six-sided, an iron hood with its finial, tapering glass, an iron foot
    c=(x+22.4,y);H=6
    O.append(lathe(Q([(1.0,210),(2.4,208.4),(3.0,207),(7.6,204.4),(8.2,203.4),(7.4,203.2)]),I,H,at=c));O.append(lathe(Q([(.4,210),(1.2,211),(.5,212.4),(.1,213)]),G,12,at=c))
    O.append(lathe(Q([(5.0,189.8),(4.6,188.6),(2.6,187.2),(1.1,186),(.4,184)]),I,H,at=c))
    for i in range(H):
        a=i/H*math.tau;O.append(tube([(c[0]+7.1*math.cos(a),c[1]+7.1*math.sin(a),203.6+z),(c[0]+4.8*math.cos(a),c[1]+4.8*math.sin(a),189.6+z)],.42,I,6))
    if lit:O.append(lathe(Q([(6.6,203.3),(4.4,189.8)]),GLOW(),H,at=c));O.append(lathe(Q([(.3,190.6),(1.5,193.4),(1.2,196.4),(.15,200.5)]),FLAME(),12,at=c))
    return O
def bay(at=(0,0),z=0,seed=1,char=0):
    "a clipped bay in a black oak tub with brass hoops: 21 units a ball, 45 high"
    O=[];x,y=at;R=random.Random(seed);r=np.random.default_rng(seed)
    Q=lambda P:[(a,h+z) for a,h in P]
    O.append(lathe(Q([(8.4,0),(9.0,.6),(10.6,16.4),(10.9,17.4),(9.6,17.4),(9.4,15)]),OAK(),48,at=at))
    for h in (3.2,13.4):rr=8.9+h*.105;O.append(lathe(Q([(rr,h),(rr+.35,h+.2),(rr+.38,h+1.6),(rr,h+1.8)]),BRASS(),32,at=at))
    O.append(lathe(Q([(9.4,15),(4,15.8),(.1,16)]),mat('soil',(.012,.009,.007),.9),20,at=at))
    O.append(tube([(x,y,15+z),(x+.6,y,22+z),(x-.4,y,30+z),(x,y,38+z)],lambda t:1.05-.2*t,mat('bark',(.05,.033,.02),.8,bump=.6,scale=25)))
    LF=[mat('leaf%d'%i,c,.38,coat=.2) for i,c in enumerate(((.022,.05,.017),(.035,.072,.022),(.05,.088,.03)))] if not char else [mat('burnt%d'%i,c,.8) for i,c in enumerate(((.012,.010,.008),(.03,.018,.010),(.05,.034,.014)))]
    B=[([],[]) for _ in LF];cx,cy,cz,RR=x,y,z+42,12.6
    for i in range(3400 if not char else 1500):
        d=r.normal(size=3);d/=np.linalg.norm(d);k=RR*(1-.34*r.random()**2)*(1+.03*math.sin(d[0]*9)*math.cos(d[2]*8));c=np.array([cx,cy,cz])+d*k
        t=np.cross(d,r.normal(size=3));t/=np.linalg.norm(t)+1e-6;t=t*.85+d*.5;t/=np.linalg.norm(t);s=np.cross(t,d);s/=np.linalg.norm(s)+1e-6;L=r.uniform(1.7,3.0);w=L*.30;V,F=B[int(r.integers(3))];n=len(V)
        V+=[tuple(c-t*L*.5),tuple(c+s*w),tuple(c+t*L*.5),tuple(c-s*w)];F.append((n,n+1,n+2,n+3))
    for (V,F),m in zip(B,LF):O.append(obj('leaves',V,F,m,False))
    O.append(lathe([(.1,cz-9),(6.5,cz-7),(9.3,cz),(6.5,cz+7),(.1,cz+9)],mat('core',(.006,.010,.005) if not char else (.008,.006,.005),.9),20,at=at));return O
