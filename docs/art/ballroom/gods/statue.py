# statue.py: from the raw shapes to what stands in the room (214 high, feet at 0), whole and broken off at the shins, for the pictures and for the films
import trimesh,numpy as np,fast_simplification,sys,os
SH=214
for n in sys.argv[1:]:
    m=trimesh.load(f'raw_{n}.ply');v=m.vertices.copy();cut={'judge':.155,'hand':.0,'lamp':.0}.get(n);ROCK=SH*.115 if cut is not None else 0
    if cut:
        y=v[:,1].min()+cut*np.ptp(v[:,1]);m=m.slice_plane([0,y,0],[0,1,0]);v=m.vertices.copy()
    y0,y1=v[:,1].min(),v[:,1].max();k=(SH-ROCK*.55)/(y1-y0);v=(v-[0,y0,0])*k;v[:,1]+=ROCK*.55;lo=v[v[:,1]<30+ROCK];c=(lo.min(0)+lo.max(0))/2;v-=[c[0],0,c[2]]
    V,F=fast_simplification.simplify(v.astype('f4'),m.faces.astype('i4'),target_count=150000);W=trimesh.Trimesh(V,F);W.fill_holes()
    if ROCK:
        # the rock he stands on: wider than his robe, hewn, with the robe's foot sunk in it
        q=v[v[:,1]<ROCK*.55+16];rx,rz=np.ptp(q[:,0])/2+4,np.ptp(q[:,2])/2+4;rx,rz=min(rx,23),min(max(rz,15),23);g=np.random.default_rng(len(n)+5);R=trimesh.creation.icosphere(subdivisions=5);u=R.vertices.copy();a=np.arctan2(u[:,2],u[:,0]);sq=(np.abs(np.cos(a))**5+np.abs(np.sin(a))**5)**-.2
        o=[(g.normal(0,1,3)*k,g.uniform(0,6.3)) for k in (2.2,3.1,4.6,7.3,11.)];d=sum(np.sin(u@w+p)/(1.6+i*1.1) for i,(w,p) in enumerate(o));d=np.round(d*2.2)/2.2*.6+d*.4;h=np.clip(u[:,1]*1.5,-1,1);P=np.stack([u[:,0]/np.maximum(np.hypot(u[:,0],u[:,2]),.05)*np.minimum(np.hypot(u[:,0],u[:,2])*1.25,1)*sq*rx*(1+.045*d-.10*h),ROCK*(.5+.5*h)*(1+.05*d*(h>.5)),u[:,2]/np.maximum(np.hypot(u[:,0],u[:,2]),.05)*np.minimum(np.hypot(u[:,0],u[:,2])*1.25,1)*sq*rz*(1+.045*d-.10*h)],1);P[:,1]-=P[:,1].min();R=trimesh.Trimesh(P,R.faces);W=trimesh.util.concatenate([W,R])
    def save(M,tag,cnt=None):
        V,F=M.vertices,M.faces
        if cnt and len(F)>cnt:V,F=fast_simplification.simplify(np.asarray(V,'f4'),np.asarray(F,'i4'),target_count=cnt)
        e={}
        if n=='lamp':
            t=np.asarray(V);q=t[(t[:,0]<t[:,0].min()+9)&(t[:,1]>120)];
            if len(q):e['hand']=np.array([q[:,0].mean(),q[:,1].min()+1,-q[:,2].mean()])
        P=np.stack([V[:,0],V[:,1],-V[:,2]],1);np.savez_compressed(f'st_{n}_{tag}.npz',v=P,f=np.asarray(F),**e);print(n,tag,len(F),np.ptp(P,axis=0).round(),e.get('hand'))
    save(W,'whole');save(W,'film',9000)
    # broken: what is under a rough slanting break
    g=np.random.default_rng(len(n)*7+3);N=26;ax=np.linspace(-70,70,N);X,Z=np.meshgrid(ax,ax);H=34+.10*X+g.normal(0,1,(N,N))*3.2
    from scipy.ndimage import gaussian_filter as gf
    H+=gf(g.normal(0,1,(N,N)),1.6)*26;top=np.stack([X,H,Z],-1).reshape(-1,3);bot=np.stack([X,0*H-20,Z],-1).reshape(-1,3);VV=np.concatenate([top,bot]);FF=[];o=N*N
    for i in range(N-1):
        for j in range(N-1):
            a,b,c2,d=i*N+j,i*N+j+1,(i+1)*N+j+1,(i+1)*N+j;FF+=[(a,c2,b),(a,d,c2),(o+a,o+b,o+c2),(o+a,o+c2,o+d)]
    for i in range(N-1):
        for (a,b) in ((i,i+1),((N-1)*N+i+1,(N-1)*N+i),((i+1)*N,i*N),(i*N+N-1,(i+1)*N+N-1)):FF+=[(a,b,o+b),(a,o+b,o+a)]
    B=trimesh.Trimesh(VV,FF);B.fix_normals()
    D=None
    try:D=trimesh.boolean.intersection([max(W.split(only_watertight=False),key=lambda q:len(q.faces)),B],engine='manifold') if not ROCK else None
    except Exception as e:print('cut',e)
    if D is None:
        # (not a closed shape: what is under the break is kept, and a rough face put over it)
        from scipy.interpolate import RegularGridInterpolator as RI
        f=RI((ax,ax),H,bounds_error=False,fill_value=34.);t=W.triangles_center;keep=t[:,1]<f(np.stack([t[:,2],t[:,0]],1))+(8 if ROCK else 0);D=W.submesh([np.where(keep)[0]],append=True);t=D.vertices[D.vertices[:,1]>20];c=[t[:,0].mean(),t[:,2].mean()] if len(t) else [0,0];e0,e1=(np.ptp(t[:,0])/2*.92,np.ptp(t[:,2])/2*.92) if len(t) else (8,8);n2=40;r=np.linspace(0,1,7);A2=np.linspace(0,2*np.pi,n2,endpoint=False);VV=[];
        for q in r:
            for a in A2:x,z=c[0]+np.cos(a)*q*e0,c[1]+np.sin(a)*q*e1;VV.append((x,float(f((z,x)))+(8 if ROCK else 0)-(7 if q==1 else 0),z))
        FF=[(i*n2+j,(i+1)*n2+j,(i+1)*n2+(j+1)%n2) for i in range(6) for j in range(n2)]+[(i*n2+j,(i+1)*n2+(j+1)%n2,i*n2+(j+1)%n2) for i in range(6) for j in range(n2)];D=trimesh.util.concatenate([D,trimesh.Trimesh(VV,[q[::-1] for q in FF])])
    save(D,'down',60000);save(D,'downfilm',1600)
