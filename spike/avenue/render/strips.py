"""The renders made into the pictures the game loads: python3 strips.py <pixels a unit> <work folder> <out folder> [only: 0,1,2,mid,near,sky]

Each part is laid in its place with the haze and the lamps' glow, given the finish, and saved as WebP: streeta, streetb, streetc (1560
units by rows 26 to 484), mid (1950, rows 4 to 214), near (3510, rows 440 to 510), front (1170, rows 500 to 1010), sky, skyhi; and
lamps.json, where the marquees' bulbs are. These are the bands of envx/env_chase.js (BAND) to the unit: a picture that does not fill its
band exactly will slide against the others.
"""
import numpy as np,cv2,sys,os,io,json,math,cairocffi as cairo
from PIL import Image
import exr
from noise import fbm
S,D,OUT=float(sys.argv[1]),os.path.abspath(sys.argv[2]),sys.argv[3];SRC=D+'/renders';rd=exr.read;os.makedirs(OUT,exist_ok=True);T8=math.tan(math.radians(8))
LIFT=1.45      # (the game darkens and hardens the picture after this: its own finish and the view's grade)
LAMPS=[[130,390,910,1170,1430],[130,390,650,1040,1300],[130,610,780,1170,1430]];SQ=[(712,834),(700,846),(300,430)];AL=[[(318,340),(1166,1188)],[(330,350),(1180,1200)],[(790,812)]]
CIN=[340,None,812];FLSH=15*.75-15*T8
def g(im,s):
    k=max(1,int(s/3));q=cv2.resize(im,(max(1,im.shape[1]//k),max(1,im.shape[0]//k)),interpolation=cv2.INTER_AREA);q=cv2.GaussianBlur(q,(0,0),s/k,borderType=cv2.BORDER_REPLICATE);return cv2.resize(q,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_LINEAR)
def finish(o):   # the finish of the picture he passed, but for its darkened edges and its grain, which are the game's own
    hi=np.clip(o-.55,0,6);b=g(hi,3*S)*.16+g(hi,10*S)*.10+g(hi,34*S)*.075;z=(o+b)*1.75*LIFT;z=z*(1+z/14)/(1+z);z=np.clip(z,0,1)**(1/2.2);z=np.clip((z-.052)/(1-.052),0,1)*1.02
    l=z.mean(-1,keepdims=True);z=z+(1-l)**3*np.array([-.004,.006,.004],np.float32);z=np.clip(l+(z-l)*1.20,0,1);return np.clip(z*z*(3-2*z)*.35+z*.65,0,1)
def fit(im,w,hu): return cv2.resize(im,(w,round(hu*S)),interpolation=cv2.INTER_CUBIC)
def save(n,a,q=84):
    im=Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8));b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6,exact=False);open(f'{OUT}/{n}.webp','wb').write(b.getvalue());print(n,im.size,im.mode,len(b.getvalue())//1024,'KB')
def matte(draw,shape,bg):  # painted once over the dark and once over a night sky: what the sky adds is what shows through
    D0=finish(draw(np.zeros((*shape,3),np.float32)));sk=np.broadcast_to(np.float32(bg),(*shape,3)).copy();D1=finish(draw(sk));B=finish(sk);a=1-np.clip((D1-D0).mean(-1)/B.mean(-1),0,1);a=np.maximum(a,D0.max(-1));a=np.where(a<.012,0,a);c=D0/np.maximum(a,.012)[...,None];return np.concatenate([np.clip(c,0,1),a[...,None]],2)
SKYC=(.024,.034,.032)
FA={}
def block(b):
    W=round(1560*S);R0,R1=26,484;H=round((R1-R0)*S);Y,X=np.mgrid[0:H,0:W].astype(np.float32);ux=X/S;uy=Y/S+R0;yy=lambda v:round((v-R0)*S)
    fa=fit(rd(f'{SRC}/{b}_facade.exr'),W,256);gr=fit(rd(f'{SRC}/{b}_ground.exr'),W,212);po=fit(rd(f'{SRC}/{b}_posts.exr'),W,170);fl=fit(rd(f'{SRC}/{b}_flags.exr'),W,40);FA[b]=fa
    def lay(o,im,y):
        a=yy(y);t=max(0,-a);e=min(im.shape[0],H-a);im=np.clip(im[t:e],0,None);al=np.clip(im[...,3:],0,1);o[a+t:a+e]=o[a+t:a+e]*(1-al)+im[...,:3];return o
    pad=lambda n:np.concatenate([n,n],1)
    n1=fbm(H,W,12,6,4,41+b);n2=fbm(H,W,19,8,4,43+b);edge=np.clip(np.minimum(ux,1560-ux)/60,0,1);n1=.5+(n1-.5)*edge;n2=.5+(n2-.5)*edge
    s0,s1=SQ[b];sq=np.clip((ux-s0)*S+1,0,1)*np.clip((s1-ux)*S+1,0,1)
    # (through the gap: the far side of the garden, a street of lit fronts in the mist, painted small from the next block's own)
    def draw(o):
        o=o.copy();k=np.clip((uy-176)/36,0,1)[...,None]*sq[...,None];o=o*(1-k)+k*np.array([.055,.058,.036],np.float32)*(.55+.6*np.clip((uy-190)/80,0,1)[...,None]*(.7+.6*n1[...,None]))
        for a,c in AL[b]: m=np.clip((ux-a+2)*S,0,1)*np.clip((c+2-ux)*S,0,1)*np.clip((uy-120)/10,0,1);o=o*(1-m[...,None])+m[...,None]*.003
        if near is not None:
            y0=yy(204);hh=near.shape[0];xs=round(s0*S);ww=min(near.shape[1],round((s1-s0)*S));q=near[:,:ww];al=q[...,3:]*.95;hz=.62;o[y0:y0+hh,xs:xs+ww]=o[y0:y0+hh,xs:xs+ww]*(1-al*(1-hz))+q[...,:3]*(1-hz)*.9
        o+=(np.exp(-((uy-262)/58)**2)*(.35+1.1*n1)*sq)[...,None]*np.array([.040,.032,.016],np.float32)
        o=lay(o,gr,272);o=lay(o,fa,30);o=lay(o,fl,280-34+FLSH);o=lay(o,po,118+17.1)
        for lx in LAMPS[b]+[-130,1690]:
            r=np.hypot(ux-lx-16,uy-165);o+=((np.exp(-r/26)*.13+np.exp(-r/80)*.030)*env)[...,None]*np.array([1,.60,.25],np.float32)
        if CIN[b] is not None: r=np.hypot((ux-CIN[b]-122)/2.0,uy-222);o+=(np.exp(-r/42)*.050)[...,None]*np.array([1,.68,.34],np.float32)
        if b==0: r=np.hypot(ux-777,uy-218);o+=(np.exp(-r/22)*.05)[...,None]*np.array([.3,1,.9],np.float32); r=np.hypot((ux-1296)/1.8,uy-240);o+=(np.exp(-r/34)*.045)[...,None]*np.array([1,.68,.34],np.float32); r=np.hypot(ux-1074,uy-246);o+=(np.exp(-r/20)*.035)[...,None]*np.array([1,.2,.3],np.float32)
        if b==1: r=np.hypot(ux-1095,uy-236);o+=(np.exp(-r/20)*.03)[...,None]*np.array([.3,1,.9],np.float32)
        if b==2: r=np.hypot(ux-535,uy-144);o+=(np.exp(-r/30)*.05)[...,None]*np.array([1,.5,.45],np.float32)
        o+=(np.exp(-((uy-300)/26)**2)*(.3+1.2*n2))[...,None]*np.array([.020,.014,.007],np.float32);return o*(1+.38*np.clip((uy-292)/40,0,1))[...,None]
    near=NB;env=np.clip((uy-34)/95,0,1);env=env*env*(3-2*env)
    a=matte(draw,(H,W),SKYC);a[yy(212)-1:,:,3]=1;D=finish(draw(np.zeros((H,W,3),np.float32)));a[yy(212)-1:,:,:3]=D[yy(212)-1:];save('street'+'abc'[b],a);return a
only=sys.argv[4].split(',') if len(sys.argv)>4 else None
NB=None
if not only or set(only)&set('012'):
    fa0=fit(rd(f'{SRC}/1_facade.exr') if os.path.exists(f'{SRC}/1_facade.exr') else rd(f'{SRC}/0_facade.exr'),round(1560*S),256);q=fa0[round(40*S):,round(1200*S):round(1560*S)];NB=cv2.resize(q,None,fx=.36,fy=.36,interpolation=cv2.INTER_AREA)
for b in range(3):
    if os.path.exists(f'{SRC}/{b}_flags.exr') and (not only or str(b) in only): block(b)
# ---------- the middle distance: roofs in the haze, the gilt dome, the clock, the house's name, the old temple ----------
if not only or 'mid' in only:
    W,R0,R1=round(1950*S),4,214;H=round((R1-R0)*S);Y,X=np.mgrid[0:H,0:W].astype(np.float32);x=X/S;y=Y/S+R0;h,w=H,W
    for b in range(3):
        if b not in FA and os.path.exists(f'{SRC}/{b}_facade.exr'): FA[b]=fit(rd(f'{SRC}/{b}_facade.exr'),round(1560*S),256)
    out=np.zeros((H,W,3),np.float32);A=np.zeros((H,W),np.float32);air=np.array([.050,.056,.036],np.float32)
    def put(al,col):
        global out,A
        al=np.clip(al,0,1);out=out*(1-al[...,None])+al[...,None]*col;A=1-(1-A)*(1-al)
    def rect(x0,x1,y0,y1): return np.clip((x-x0)*S+.5,0,1)*np.clip((x1-x)*S+.5,0,1)*np.clip((y-y0)*S+.5,0,1)*np.clip((y1-y)*S+.5,0,1)
    # a far row first, small and pale; then the nearer roofs
    P=[(0,0,156),(0,834,1000),(1,150,330),(0,1000,1166),(1,560,700),(1,1010,1180),(2,0,170),(0,1188,1404),(2,1056,1220),(1,846,1010),(2,640,790),(1,1200,1400),(0,1404,1560),(2,1220,1400)];rr=np.random.RandomState(9)
    for k0,dy,hz0 in ((.40,-6,.80),(.62,22,.42)):
        cx=-20.;i=int(rr.randint(9))
        while cx<1950:
            b,a,c=P[i%len(P)];i+=1;k=k0*rr.uniform(.9,1.12)
            if b not in FA: continue
            im=FA[b][:round(190*S),round(a*S):round(c*S)];im=im[:,::-1] if rr.rand()<.5 else im;im=cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_AREA);wd=im.shape[1]/S
            if cx+wd>1950 and cx<1950-40: k2=(1950-cx)/wd;im=cv2.resize(im,None,fx=k2,fy=1,interpolation=cv2.INTER_AREA)
            top=214-(250-(280-214+66))*k*.9-10+dy*.4+rr.uniform(-8,8);y0=round((top-R0)*S);x0=round(cx*S);t=max(0,-x0);e=min(im.shape[1],W-x0);im=im[:,t:e]
            if im.shape[1]>4:
                yb=min(H,y0+im.shape[0]);t2=max(0,-y0);q=im[t2:yb-y0];al=np.clip(q[...,3:],0,1);yk=(np.arange(y0+t2,yb)/S+R0)[:,None,None];hz=np.clip(hz0+(yk-150)/190,hz0-.05,.94).astype(np.float32);col=q[...,:3]*.8*(1-hz)+al*air*hz*(.75+.55*np.clip((yk-140)/80,0,1))
                R=out[y0+t2:yb,x0+t:x0+e];R[:]=R*(1-al)+col;Q=A[y0+t2:yb,x0+t:x0+e];Q[:]=1-(1-Q)*(1-al[...,0])
            cx+=wd+rr.uniform(-2,5)
    # the dome, and the clock at a quarter to midnight
    air=out*.55+np.array([.010,.013,.010],np.float32)
    dx,dy,dr=(x-317)/35,(y-93)/46,1.0;rr=np.hypot(dx,dy);al=np.clip((1-rr)*35*S+.5,0,1)*(y<93);nz=np.sqrt(np.clip(1-np.clip(rr,0,1)**2,0,1));lon=np.arctan2(dx,np.maximum(nz,1e-3))
    lt=np.clip(dx*-.45+(-dy)*.45+nz*.55,0,1);rib=np.exp(-((((lon/math.pi*8)+.5)%1-.5)/.09)**2)
    put(al,np.array([.055,.040,.017],np.float32)*(.35+1.3*lt[...,None])+(lt[...,None]**6)*np.array([.20,.20,.13],np.float32)+rib[...,None]*np.array([.10,.066,.024],np.float32)*lt[...,None])
    put(rect(278,356,93,97),np.array([.050,.040,.024],np.float32));b=rect(283,351,97,200);col=np.array([.013,.014,.013],np.float32)*(1+.5*np.sin((x[...,None]-283)/68*math.pi));put(b,col)
    for q in np.arange(290,350,12.): put(rect(q-2.2,q+2.2,101,116),np.array([.24,.13,.045],np.float32)*(.5+.5*((q*7)%3>0)))
    put(rect(312,322,38,48),np.array([.05,.036,.016],np.float32));put(rect(313.5,316,40,47),np.array([.7,.42,.16],np.float32));put(rect(318,320.5,40,47),np.array([.7,.42,.16],np.float32));put(np.clip((3.6-np.hypot((x-317),(y-37)*.8))*S+.5,0,1)*(y<38),np.array([.06,.044,.018],np.float32));put(rect(316.6,317.4,20,35),np.array([.10,.07,.03],np.float32))
    cx,cy,R=895,62,17.5
    put(rect(866,924,45,250),(np.array([.017,.018,.018],np.float32)*(.7+.6*np.clip((924-x)/58,0,1)[...,None]))*(.82+.3*fbm(h,w,160,90,3,71)[...,None]));put(np.clip((33*(y-13)/32-np.abs(x-cx))*S*.7+.5,0,1)*(y<45.5)*(y>12),np.array([.020,.027,.029],np.float32)*(1+.9*np.clip((cx-x)/20,0,1)[...,None]))
    put(rect(862,928,44,47.5),np.array([.045,.042,.034],np.float32));put(rect(864,926,88,90.5),np.array([.035,.033,.028],np.float32));put(rect(894.4,895.6,4,16),np.array([.16,.10,.035],np.float32))
    for q in (876,895,914): put(rect(q-4,q+4,96,120)+np.clip((4-np.hypot(x-q,y-96))*S+.5,0,1)*(y<96),np.array([.005,.006,.006],np.float32))
    q=np.hypot(x-cx,y-cy);put(np.clip((R+1.6-q)*S+.5,0,1),np.array([.30,.19,.06],np.float32));put(np.clip((R-q)*S+.5,0,1),np.array([1.55,1.18,.66],np.float32)*(1-.45*(q[...,None]/R)**2))
    an=np.arctan2(y-cy,x-cx);put(np.clip((.7-np.abs(((an/math.tau*12)+.5)%1-.5)*q*math.tau/12)*S+.5,0,1)*(q>R*.80)*(q<R*.93),np.array([.05,.03,.012],np.float32))
    def hand(ang,L,t):  # clockwise from twelve
        a=math.radians(ang-90);u=(x-cx)*math.cos(a)+(y-cy)*math.sin(a);v=-(x-cx)*math.sin(a)+(y-cy)*math.cos(a);put(np.clip((t-np.abs(v))*S+.5,0,1)*(u>-2.5)*(u<L),np.array([.02,.012,.006],np.float32))
    hand(352.5,R*.52,1.15);hand(270,R*.80,.8)      # a quarter to midnight
    # the house's name on its roof, on an iron frame, lit from its foot
    tp=104;put(rect(1246,1434,tp,214),np.array([.017,.018,.017],np.float32)*(1+.25*np.sin(x[...,None]*.6)));r2=np.random.RandomState(3)
    for i in range(24):
        for j in range(8):
            if r2.rand()<.32: put(rect(1250+i*7.7,1252.6+i*7.7,tp+8+j*11,tp+12.4+j*11),np.array([.42,.26,.10],np.float32)*r2.uniform(.4,1))
    for q in np.arange(1252,1432,14.): put(rect(q-.5,q+.5,tp-28,tp),np.array([.006,.007,.007],np.float32))
    for q in (tp-24,tp-5): put(rect(1250,1430,q-.4,q+.4),np.array([.006,.007,.007],np.float32))
    sg=cv2.imread(D+'/hallowell.png',cv2.IMREAD_UNCHANGED).astype(np.float32)/255;sg=cv2.resize(sg,(round(200*S),round(40*S)),interpolation=cv2.INTER_AREA);y0=round((tp-34-R0)*S);x0=round(1240*S);al=np.zeros((H,W),np.float32);cc=np.zeros((H,W,3),np.float32);al[y0:y0+sg.shape[0],x0:x0+sg.shape[1]]=sg[...,3];cc[y0:y0+sg.shape[0],x0:x0+sg.shape[1]]=(sg[...,2::-1]**2.2)*1.7;put(al,cc)
    # the temple: a tower, its rose, a spire with a gilt star, a long roof behind
    sf=cairo.ImageSurface(cairo.FORMAT_ARGB32,W,H);c=cairo.Context(sf);c.scale(S,S);c.translate(0,-R0)
    def shape(pts):
        c.save();c.set_operator(cairo.OPERATOR_CLEAR);c.paint();c.restore();c.new_path();[c.line_to(*p) for p in pts];c.close_path();c.set_source_rgba(1,1,1,1);c.fill();return np.frombuffer(sf.get_data(),np.uint8).reshape(H,W,4)[...,3].astype(np.float32)/255
    st_=np.array([.021,.022,.021],np.float32);tx=1676;lt=(.75+.5*np.clip((tx+10-x)/24,0,1))[...,None]
    put(shape([(1640,144),(1760,144),(1760,214),(1640,214)]),st_*.8);put(shape([(1638,144),(1650,124),(1750,124),(1762,144)]),np.array([.016,.021,.022],np.float32));put(shape([(tx-13,86),(tx+13,86),(tx+13,214),(tx-13,214)]),st_*lt);put(shape([(tx-14,86),(tx,14),(tx+14,86)]),np.array([.017,.022,.023],np.float32)*lt)
    for s in (-1,1): put(shape([(tx+s*13-2.6,86),(tx+s*13,72),(tx+s*13+2.6,86)]),st_*.8)
    for q in range(6): put(shape([(1702+q*10,196),(1702+q*10,164),(1704.5+q*10,159),(1707+q*10,164),(1707+q*10,196)]),np.array([.36,.20,.075],np.float32)*(.6+.4*((q*3)%2)))
    q=np.hypot(x-tx,y-112);put(np.clip((8.4-q)*S+.5,0,1),np.array([.05,.034,.014],np.float32));put(np.clip((7-q)*S+.5,0,1),np.array([1.1,.52,.24],np.float32)*(1.1-.06*q[...,None]));an=np.arctan2(y-112,x-tx);put(np.clip((.45-np.abs(((an/math.tau*8)+.5)%1-.5)*q*math.tau/8)*S+.5,0,1)*(q<7),np.array([.02,.012,.008],np.float32))
    st=[(tx+(3.4 if k%2==0 else 1.1)*math.sin(k*math.pi/4),11-(3.4 if k%2==0 else 1.1)*math.cos(k*math.pi/4)) for k in range(8)];put(shape(st),np.array([1.0,.62,.22],np.float32))
    # the haze they all stand in, and their own small lights in it
    hz=(np.clip((y-128)/86,0,1)**1.35*.90*A)[...,None];out=out*(1-hz)+A[...,None]*air*hz*1.15
    G=np.exp(-np.hypot(x-895,y-62)/17)*.10+np.exp(-np.hypot((x-1340)/3.2,y-tp+12)/14)*.07+np.exp(-np.hypot(x-tx,y-112)/12)*.05+np.exp(-np.hypot(x-317,y-43)/9)*.05
    A0,o0=A.copy(),out.copy();a=matte(lambda o:o*(1-A0[...,None])+o0+(G*np.clip((y-6)/34,0,1))[...,None]*np.array([1,.68,.32],np.float32),(H,W),SKYC);save('mid',a,82)
# ---------- our own kerb: the pavement, what stands along it, and the pavement on toward us ----------
if not only or 'near' in only:
    k=rd(f'{SRC}/3_kerb.exr');kh=196;K=fit(k,round(1170*S),kh)[...,:3];Y,X=np.mgrid[0:K.shape[0],0:K.shape[1]].astype(np.float32);ky=Y/S+280+170    # its top row is the game's row 450
    K=np.clip(K,0,.5);K=np.minimum(K,np.stack([cv2.medianBlur(np.ascontiguousarray(K[...,i]),5) for i in range(3)],-1)*1.15+.0004)*np.array([2.5,1.95,1.45],np.float32)/1.6;dk=1.0*np.clip(1-.80*np.clip((ky-470)/50,0,1)**.7,0,1);K=K*dk[...,None]*1.6;pf=round(1170*S)
    ne=rd(f'{SRC}/3_near.exr');sn=ne.shape[1]/440;L=json.loads(open(D+'/near.json').read());W=pf*3;R0,R1=440,510;H=round(70*S);o=np.zeros((H,W,3),np.float32);A=np.zeros((H,W),np.float32)
    r=round((475-R0)*S);t=round((475-450)*S);o[r:]=np.tile(K[t:t+H-r],(1,3,1));A[r:]=1
    CX={'bollard':40,'box':120,'lamp':200,'bench':290,'hydrant':380};hw={'bollard':12,'box':14,'lamp':14,'bench':24,'hydrant':12};dim={'bollard':.8,'box':.55,'lamp':.9,'bench':.8,'hydrant':.6}
    Yn,Xn=np.mgrid[0:H,0:W].astype(np.float32);nx=Xn/S;ny=Yn/S+R0;glow=np.zeros((H,W),np.float32)
    for kind,px in L:
        px=float(px);foot=486.25;c0=CX[kind];q=ne[:,round((c0-hw[kind])*sn):round((c0+hw[kind])*sn)];q=cv2.resize(q,(round(2*hw[kind]*S),round(66*S)),interpolation=cv2.INTER_AREA);y0=round((foot-58-R0)*S);x0=round((px-hw[kind])*S)
        sh=np.exp(-(((nx-px-1.5)/(hw[kind]*.72))**2+((ny-foot-.6)/2.2)**2));o*=(1-.62*sh)[...,None]
        if kind=='lamp': rl=np.hypot(nx-px,ny-446);glow+=np.exp(-rl/9)*.22+np.exp(-rl/26)*.05;rl=np.hypot((nx-px)/3.4,ny-489);glow+=np.exp(-rl/7)*.05
        t2=max(0,-y0);e=min(q.shape[0],H-y0);q=q[t2:e];x1=min(W,x0+q.shape[1]);q=q[:,:x1-x0];al=np.clip(q[...,3:],0,1);Rg=o[y0+t2:y0+e,x0:x1];Rg[:]=Rg*(1-al)+q[...,:3]*dim[kind];Qg=A[y0+t2:y0+e,x0:x1];Qg[:]=1-(1-Qg)*(1-al[...,0])
    A0,o0=A,o;a=matte(lambda b:b*(1-A0[...,None])+o0+glow[...,None]*np.array([1,.60,.25],np.float32),(H,W),(.03,.028,.022));rs=round((476-R0)*S)-1;a[rs:,:,3]=1;a[rs:,:,:3]=finish(o0+glow[...,None]*np.array([1,.60,.25],np.float32))[rs:];save('near',a,82)
    s2=.5;F=np.zeros((round(510*S),pf,3),np.float32);F[:]=.0022;t=round(50*S);n=K.shape[0]-t;F[:n]=K[t:];yy2=(np.arange(F.shape[0])/S+500)[:,None,None];e=np.clip((yy2-585)/50,0,1).astype(np.float32);F=F*(1-e)+e*np.array([.0024,.0022,.0024],np.float32);F=finish(cv2.resize(F,None,fx=s2,fy=s2,interpolation=cv2.INTER_AREA));save('front',F,78)
if not only or 'sky' in only:
    LIFT=1.2;z=np.load(D+'/sky.npy').astype(np.float32)*.62;save('sky',finish(z),88);z=np.load(D+'/skyhi.npy').astype(np.float32)*.62;S0=S;S=1.2;f=finish(z);S=S0;save('skyhi',f,82);print('the colour at its top, AVENUE.top in avenue.js:','#%02x%02x%02x'%tuple(int(round(v*255)) for v in f[0].mean(0)))
# the marquee's lamps, where the game runs its light along them
def bl(x0):
    mx0,mx1=x0+24,x0+220;cx=x0+122;P=[(mx0+2+(mx1-mx0-4)*i/50,280-(z-30.8*T8)) for z in (67.6,53.4) for i in (range(51) if z>60 else range(50,-1,-1))];a,b,z0,z1=cx-40.4,cx+40.4,148.6,183.4;n,m=round((b-a)/4),round((z1-z0)/4);d=5.6*T8
    P+=[(a+(b-a)*i/n,280-(z1-d)) for i in range(n+1)]+[(b,280-(z1-d-(z1-z0)*i/m)) for i in range(1,m)]+[(b-(b-a)*i/n,280-(z0-d)) for i in range(n+1)]+[(a,280-(z0-d+(z1-z0)*i/m)) for i in range(1,m)];return [[round(x,1),round(y,1)] for x,y in P]
json.dump({'bulbs':[bl(340),[],bl(812)]},open(f'{OUT}/lamps.json','w'))
