# the room after the grenade: the wall from the street door to the second window, and the boards before it
import sys;sys.argv=['x'];src=open('clean.py').read().split("I=cv2.imread")[0];exec(src)
R=np.random.default_rng(31)
def fb(h,w,s,o=5,a=.55):
    q=np.zeros((h,w),np.float32);k=1
    for i in range(o):
        n=R.normal(0,1,(max(2,int(h/s*2**i)+2),max(2,int(w/s*2**i)+2))).astype(np.float32);q+=k*cv2.resize(n,(w,h),interpolation=cv2.INTER_CUBIC);k*=a
    return q/q.std()
K=2.28;W=cv2.imread('wall.png');px=lambda x:(x+150)*K
py=lambda y:(y+90)*K
# the picture and the sconce are gone from beside the door
U=W.copy();M=np.zeros(U.shape[:2],np.uint8);cv2.rectangle(M,(int(px(50)),int(py(88))),(int(px(126)),int(py(186))),255,-1);cv2.rectangle(M,(int(px(-14)),int(py(60))),(int(px(54)),int(py(182))),255,-1)
y0,y1,x0,x1=int(py(40)),int(py(236)),int(px(-150)),int(px(150));r=lama(U[y0:y1,x0:x1],M[y0:y1,x0:x1]);k=M[y0:y1,x0:x1]>0;U[y0:y1,x0:x1][k]=r[k]
A=U.astype(np.float32)/255;H,Wd=A.shape[:2];YY,XX=np.mgrid[0:H,0:Wd].astype(np.float32);wx=XX/K-150;wy=YY/K-90
# ---- the street seen through the hole: his window's towers in the rain, its bars taken out, and all of it lying in the wet road under them
P=cv2.imread('../lantern-bistro-3.jpg');g=P[386:592,372:584].copy();m=np.zeros(g.shape[:2],np.uint8);cv2.rectangle(m,(103,0),(113,206),255,-1);cv2.rectangle(m,(0,98),(212,109),255,-1);cv2.ellipse(m,(106,104),(34,34),0,180,360,255,-1)
for a in (30,60,120,150):cv2.line(m,(106,104),(int(106+140*np.cos(np.radians(a))),int(104-140*np.sin(np.radians(a)))),255,9)
yy,xx=np.mgrid[0:206,0:212];m[((xx-106)**2+(yy-104)**2>99**2)&(yy<104)]=255;m[:, :4]=255;m[:, -4:]=255
g=lama(g,m).astype(np.float32)/255;sc=cv2.resize(g,(190,186),interpolation=cv2.INTER_CUBIC)
dw,dh=int(64*K)+4,int((293-129)*K)+2;hz=int(dh*.60);s=np.zeros((dh,dw,3),np.float32);top=cv2.resize(sc[:, 10:10+140],(dw,hz),interpolation=cv2.INTER_CUBIC);s[:hz]=top*.92
# (the houses across the way, low and dark at the foot of it, their windows)
q=np.random.default_rng(8);base=hz;x=0
hs=s.copy()
while x<dw:
    w=int(26+q.random()*26);h=int(40+q.random()*26);c=np.array([.030,.026,.022])*(1+q.random()*.8);hs[base-h:base,x:x+w]=c
    if q.random()<.6:cv2.fillPoly(hs,[np.int32([(x,base-h),(x+w//2,base-h-11),(x+w,base-h)])],tuple(float(v) for v in c))
    for yy in range(base-h+7,base-8,11):
        for xx in range(x+4,x+w-5,8):
            if q.random()<.42:hs[yy:yy+6,xx:xx+4]=np.array([.30,.62,.95])*(.45+.5*q.random())
    x+=w+1
s=hs*.86+s*.14
gl=np.exp(-((np.mgrid[0:dh,0:dw][1]-dw*.68)**2+(np.mgrid[0:dh,0:dw][0]-hz*.63)**2)/(2*16**2))[...,None];s+=gl*np.array([.42,.72,1.])*.9;s+=np.exp(-((np.mgrid[0:dh,0:dw][1]-dw*.68)**2+(np.mgrid[0:dh,0:dw][0]-hz*.63)**2)/(2*4**2))[...,None]*np.array([.7,.9,1.])
cv2.line(s,(int(dw*.68),int(hz*.66)),(int(dw*.68),hz+6),(.02,.02,.02),2)
rf=s[:hz][::-1];rf=cv2.resize(rf,(dw,int(hz*1.0)))[:dh-hz];n=fb(dh-hz,dw,16,4);mx=(np.mgrid[0:dh-hz,0:dw][1]+n*2.2).astype(np.float32);my=(np.mgrid[0:dh-hz,0:dw][0]*1.0+n*4).astype(np.float32);rf=cv2.remap(rf,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT);rf=cv2.GaussianBlur(rf,(0,0),sigmaX=.8,sigmaY=6);s[hz:]=rf*.62*(1-.25*np.linspace(0,1,dh-hz)[:,None,None])+np.array([.030,.026,.020]);s[hz:hz+3]*=.4
for i in range(120):
    xx,yy=q.random()*dw,q.random()*dh;L=8+q.random()*20;v=s.copy();cv2.line(s,(int(xx),int(yy)),(int(xx-L*.12),int(yy+L)),tuple(float(t) for t in (s[min(dh-1,int(yy)),min(dw-1,int(xx))]*.6+.16)),1,cv2.LINE_AA)
s=np.clip(s*np.array([1.10,1.0,.94]),0,1)
# ---- the kitchen door's own casing stands for the street door's; the hole's edge torn
cx,topy,ar=76,161,32
kx0,kx1,ky0=int(px(517-46)),int(px(517+46)),int(py(120));dx=int(round((517-76)*K));cas=A[ky0:H,kx0:kx1].copy();lx=wx[ky0:H,kx0:kx1]-517;ly=wy[ky0:H,kx0:kx1]
ins=np.where(ly<topy,np.hypot(lx,ly-topy)<ar+.3,np.abs(lx)<ar+.3)
a=(1-ins.astype(np.float32));a*=np.clip((44-np.abs(lx))/1.5,0,1)*np.clip((ly-124)/2,0,1)
T=A[ky0:H,kx0-dx:kx1-dx];T[:]=T*(1-a[...,None])+cas*a[...,None]*.8
X=wx-cx;Y=wy
edge=fb(H,Wd,14,5,.7);ragR=np.where(Y<topy,np.hypot(X,Y-topy)-ar,np.abs(X)-ar)   # below 0 inside the opening
hole=ragR+np.clip(edge,-2,2.6)*1.7+1.6<0;tear=(ragR+np.clip(edge,-2,2.6)*1.7+1.6<4.5)&~hole&(ragR<3.4)
ox,oy=int(px(cx-32))-2,int(py(129))-1
S=np.zeros_like(A);S[oy:oy+dh,ox:ox+dw]=s[:H-oy]
hf=cv2.GaussianBlur(hole.astype(np.float32),(0,0),.7)[...,None]
wood=np.stack([.10+.05*edge,.19+.07*edge,.33+.10*edge],-1)*(.75+.35*np.sin(YY*.9+edge*3))[...,None];tf=cv2.GaussianBlur(tear.astype(np.float32),(0,0),.6)[...,None];A=A*(1-tf*.85)+np.clip(wood,0,1)*tf*.85
A=A*(1-hf)+S*hf
def splinters(n,scale):
    for i in range(n):
        t=q.random();
        if t<.62:sd=1 if q.random()<.5 else -1;p=np.array([cx+sd*(ar+1),topy+(293-topy)*q.random()]);d=np.array([-sd*1.,(q.random()-.5)*1.6])
        else:an=np.pi*q.random();p=np.array([cx+np.cos(an)*(ar+1),topy-np.sin(an)*(ar+1)]);d=-np.array([np.cos(an)+.3*q.normal(),-np.sin(an)+.3*q.normal()])
        d/=np.hypot(*d);L=scale*(2+q.random()**2*9);w=.6+q.random()*1.7;nn=np.array([-d[1],d[0]]);pts=np.array([p-nn*w-d*2,p+nn*w-d*2,p+d*L+nn*q.normal()*.5]);pp=np.int32(np.round(((pts+[150,90])*K)*16));v=.35+.65*q.random();c=(.10*v,.20*v,.36*v) if q.random()<.6 else (.018,.03,.05)
        cv2.fillConvexPoly(A,pp,c,cv2.LINE_AA,4);cv2.line(A,tuple(pp[0]),tuple(pp[2]),tuple(x*1.9 for x in c),1,cv2.LINE_AA,4)
A=np.ascontiguousarray(A.astype(np.float32));splinters(120,1.0)
# cold light round the hole's edge, on the casing's inner face
rim=np.exp(-np.abs(ragR+1)/2.2)*(~hole);A+=rim[...,None]*np.array([.16,.15,.09])*.5
# ---- the windows: the glass starred, each piece of it turned a little so that what is behind it is broken too, some fallen out
def shatter(cxw,hx,hy,seed,miss):
    global A
    r=np.random.default_rng(seed);gx0,gx1,gy0,gy1=int(px(cxw-47)),int(px(cxw+47)),int(py(80)),int(py(178));B=A[gy0:gy1,gx0:gx1].copy();x_=wx[gy0:gy1,gx0:gx1];y_=wy[gy0:gy1,gx0:gx1]
    inn=np.where(y_<128,np.hypot(x_-cxw,y_-128)<46.5,np.abs(x_-cxw)<46.5);bars=cv2.dilate((cv2.cvtColor(B,cv2.COLOR_BGR2GRAY)<.085).astype(np.uint8),np.ones((2,2)))>0;bars=cv2.morphologyEx(bars.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)))>0
    dx,dy=x_-hx,y_-hy;rr=np.hypot(dx,dy)+1e-3;th=np.arctan2(dy,dx);n=17;ed=np.sort((np.arange(n)+r.normal(0,.28,n))/n*2*np.pi-np.pi)
    wob=.10*np.sin(rr*.16+r.random()*6)+.05*np.sin(rr*.43);t2=(th+wob+np.pi)%(2*np.pi)-np.pi;sec=np.searchsorted(ed,t2)%n;rings=np.array([5,11,19,30,45,66,95]);jit=r.normal(0,.16,(n,len(rings)));rb=rings[None]*(1+jit);ring=(rr[...,None]>rb[sec]).sum(-1)
    id_=sec*16+ring;sh=r.normal(0,1.9,(n*16+16,2))*(1.2);gain=1+r.normal(0,.13,n*16+16);gone=r.random(n*16+16)<np.interp(np.arange(n*16+16)%16,[0,1,3,6],[1,.55*miss,.24*miss,.05*miss]);yyy,xxx=np.mgrid[0:B.shape[0],0:B.shape[1]].astype(np.float32)
    C=cv2.remap(B,(xxx+sh[id_,0]).astype(np.float32),(yyy+sh[id_,1]).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)*gain[id_][...,None]
    g_=gone[id_];C=np.where(g_[...,None],B*np.array([1.02,.92,.86])*.80,C+.012)
    idf=id_.astype(np.float32);e=((np.abs(idf-np.roll(idf,1,1))>0)|(np.abs(idf-np.roll(idf,1,0))>0)).astype(np.float32);ge=((g_!=np.roll(g_,1,1))|(g_!=np.roll(g_,1,0))).astype(np.float32);inside=g_&np.roll(g_,1,1)&np.roll(g_,1,0);e[inside]=0
    fade=np.clip(1.25-rr/75,.22,1);l=cv2.GaussianBlur(e,(0,0),.55)*fade*.62+cv2.GaussianBlur(ge,(0,0),.6)*.75;C=C*(1-.35*cv2.GaussianBlur(e,(0,0),1.6)[...,None])+l[...,None]*np.array([.86,.92,.84])*.72;C+=np.exp(-rr/3.2)[...,None]*.10*(~g_)[...,None]
    k=(inn&~bars).astype(np.float32);k=cv2.GaussianBlur(k,(0,0),.5)[...,None];A[gy0:gy1,gx0:gx1]=B*(1-k)+C*k
shatter(197,186,150,5,1.0);shatter(347,340,146,9,.55)
# ---- the velvet, burnt up from its foot in rags; embers along the burn
def burn(cxw,amt,seed):
    global A
    x0,x1,y0,y1=int(px(cxw-49)),int(px(cxw+49)),int(py(179)),int(py(228));h,w=y1-y0,x1-x0;n=fb(h,w,34,5,.62);col=fb(1,w,30,3).repeat(h,0);v=np.linspace(0,1,h)[:,None];side=np.linspace(1,.35,w)[None]
    f=v*1.25+.16*n+.20*col-(1.32-.62*amt*side);hole=np.clip(f/.035,0,1);char=np.clip((f+.20)/.20,0,1);em=np.exp(-(f/.016)**2)*np.clip(fb(h,w,12,3)*.8+.1,0,1);R_=A[y0:y1,x0:x1]
    R_[:]=R_*(1-char[...,None]*.86);R_[:]=R_*(1-hole[...,None])+np.array([.020,.018,.022])*hole[...,None]+em[...,None]*np.array([.06,.36,1.])*1.0
burn(197,1.0,1);burn(347,.45,2)
# ---- soot: thick round the hole, a plume from its head to the ceiling, thrown out low along the panels
n1=fb(H,Wd,60,6,.6);n2=fb(H,Wd,150,4)
dq=np.hypot(X/1.05,(Y-222)/1.25);so=np.clip(1.22-dq/126+.10*n1,0,1)**1.4;pw=36+np.clip(topy-ar-Y,0,300)*.24;pl=np.clip(1-(np.abs(X+ (topy-ar-Y)*.06+5*n2*np.clip((topy-Y)/90,0,1))/pw),0,1)*(Y<topy-10)*np.clip(1-(topy-ar-Y)/300,.25,1);so=np.maximum(so*.80,np.clip(pl*(.95+.26*n1),0,1)*.86)*(1-hf[...,0])
A=A*(1-so[...,None]*np.array([.80,.84,.88]))+so[...,None]*np.array([.010,.009,.010])
A+=np.exp(-((X)**2+(Y-225)**2)/(2*62**2))[...,None]*np.array([.070,.062,.034])*(1-hf)   # the night's cold light on what is near it
Bx0,Bx1,By0=int(px(-60)),int(px(412)),int(py(-90));bl=np.clip(A[By0:H,Bx0:Bx1],0,1)
fe=np.ones(bl.shape[:2],np.float32);fe[:, :40]*=np.linspace(0,1,40);fe[:, -30:]*=np.linspace(1,0,30);o=W[By0:H,Bx0:Bx1].astype(np.float32)/255;bl=bl*fe[...,None]+o*(1-fe[...,None])
cv2.imwrite('blown_wall.png',(bl*255).astype(np.uint8));print('wall patch',bl.shape,'x -60..412')
# ---- the boards before it: scorched out from the threshold, the street's cold light lying in over them, the wreck on top
F=cv2.imread('floor_room.png',-1)[...,:3].astype(np.float32)/65535;F=cv2.resize(F,(2923,1316),interpolation=cv2.INTER_CUBIC);h=int(192*K);x1=int(px(330));F=np.clip(F[:h,:x1],0,1);Y2,X2=np.mgrid[0:h,0:x1].astype(np.float32);sx=X2/K-150;d=236-(Y2/K)/.75;fx=sx-.2*d
door=S[int(py(293))-int(150*K):int(py(293))][::-1];mir=np.zeros_like(F);mh=min(h,door.shape[0]);mir[:mh]=door[:mh,:x1];mir=cv2.GaussianBlur(mir,(0,0),sigmaX=2.2,sigmaY=11)
tex_=F/np.maximum(cv2.GaussianBlur(F,(0,0),12),.02)
F+=mir*np.clip(tex_,.3,2.2)*.85*np.exp(-(Y2/K)/95)[...,None]
wdg=np.clip(1-np.abs(fx-(76-15)-(236-d)*.16)/(34+(236-d)*.36),0,1)**.7*np.exp(-(236-d)/95);F+=(wdg[...,None]*np.array([.115,.105,.062]))*np.clip(tex_,.4,2.)
rr=np.hypot((fx-61)/1.15,(236-d)*1.0);an=np.arctan2(236-d,fx-61);ray=np.interp(an,np.linspace(-.2,3.4,70),R.normal(0,1,70));sc_=np.clip(1.15-rr/(88+13*ray)+.12*fb(h,x1,40,5),0,1)**1.3;F*=(1-.86*sc_)[...,None]
D=cv2.imread('debris.png',-1).astype(np.float32)/65535;D=cv2.resize(D,(1094,int(round(D.shape[0]*1.25))),interpolation=cv2.INTER_CUBIC);D=np.clip(D,0,1);dy=int(round((470-185-293)*K));al=np.zeros((h,x1),np.float32);co=np.zeros_like(F);yy0=max(0,dy);sy=yy0-dy;hh=min(D.shape[0]-sy,h-yy0);ww=min(1094,x1);al[yy0:yy0+hh,:ww]=D[sy:sy+hh,:ww,3];co[yy0:yy0+hh,:ww]=D[sy:sy+hh,:ww,:3]
sh=np.maximum(cv2.GaussianBlur(np.roll(np.roll(al,3,0),2,1),(0,0),2.4),cv2.GaussianBlur(al,(0,0),6)*.7);F*=(1-.72*np.clip(sh,0,1))[...,None];F=F*(1-al[...,None])+co*.66
cv2.imwrite('blown_floor.png',(np.clip(F,0,1)*65535).astype(np.uint16));print('floor patch',F.shape)
# ---- the tank, dry: the water gone from the picture of it, the stone grey, weed hanging, wet running down its back
T=W[int(py(54)):int(py(273)),int(px(603)):int(px(843))].astype(np.float32)/255;h,w=T.shape[:2];g=T.mean(2,keepdims=True);v=np.linspace(0,1,h)[:,None,None];T=T*.34+g*np.array([.56,.62,.62])*.72;T=np.clip((T-.045)*1.35,0,1)*np.array([.80,.92,.95])
st=fb(h//10,w,7,3);st=cv2.resize(st,(w,h));T+=np.clip(st-.9,0,2)[...,None]*np.array([.030,.040,.032])*(1-v);T*=(1-.35*np.exp(-v*9));T+=np.exp(-((np.linspace(-1,1,w)[None,:,None])**2)/.5-v*3.2)*np.array([.035,.06,.075])
ln=int(h*.045);T[ln-1:ln+1]+=.05;cv2.imwrite('tank_dry.png',(np.clip(T,0,1)*255).astype(np.uint8))
w0=W.copy().astype(np.float32)/255;w0[:,Bx0:Bx1]=bl;ff=cv2.resize(np.clip(cv2.imread('floor_room.png',-1)[...,:3].astype(np.float32)/65535,0,1),(2923,1316));ff[:F.shape[0],:F.shape[1]]=F;o=np.vstack([w0,ff])[150:1350,100:1400]
cv2.imwrite('t.png',(np.clip(o,0,1)*255).astype(np.uint8))
