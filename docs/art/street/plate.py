# the street's still wall: his pictures' pieces at the game's measures. P pixels a unit; world x X0.., screen y Y0..; BASE the houses' foot
import cv2,numpy as np
P=3.0;X0,X1,Y0,BASE=-150,1130,-330,289;W,H=int((X1-X0)*P),int((BASE-Y0)*P)
rng=np.random.default_rng(5)
f=lambda p:cv2.imread(p).astype(np.float32)/255
def px(x):return (x-X0)*P
def py(y):return (y-Y0)*P
C=np.zeros((H,W,3),np.float32);HM=np.zeros((H,W),np.float32)   # the picture; how much of it is house (not sky)
def put(im,x0,y0,x1,y1,a=None,feather=0,house=True):
    "im laid over world x0..x1, screen y0..y1; a: its cover"
    a_=np.ones(im.shape[:2],np.float32) if a is None else a
    X,Y,X2,Y2=[int(round(v)) for v in (px(x0),py(y0),px(x1),py(y1))];w,h=X2-X,Y2-Y
    it=cv2.INTER_AREA if w<im.shape[1] else cv2.INTER_CUBIC
    im=cv2.resize(im,(w,h),interpolation=it);a_=cv2.resize(a_,(w,h),interpolation=cv2.INTER_AREA if w<a_.shape[1] else cv2.INTER_LINEAR)
    if feather:
        e=np.minimum(np.arange(w),np.arange(w)[::-1])/feather;a_=a_*np.clip(e,0,1)[None,:]
    sx,sy=max(0,-X),max(0,-Y);ex,ey=min(w,W-X),min(h,H-Y)
    if ex<=sx or ey<=sy:return
    q=a_[sy:ey,sx:ex,None];t=C[Y+sy:Y+ey,X+sx:X+ex];C[Y+sy:Y+ey,X+sx:X+ex]=t*(1-q)+im[sy:ey,sx:ex]*q
    if house:HM[Y+sy:Y+ey,X+sx:X+ex]=np.maximum(HM[Y+sy:Y+ey,X+sx:X+ex],q[...,0])
def warm(a,k=(.80,.96,1.13),g=1.0,gain=1.0,sat=1.0):
    a=np.clip(a,0,1)**g*np.array(k,np.float32)*gain;L=a@np.array([.11,.59,.3],np.float32);return np.clip(L[...,None]+(a-L[...,None])*sat,0,1)
# ---- the night and the city (city.py)
CI=np.load('city.npy');C[:]=CI[:H]
# ---- the apothecary's house: ground floor, one floor of windows, its own cornice brought down on to them
Q=f('c2.png');o=120;s=2.5;gy=1170
rows=[(16,80),(392,698),(757,gy)]                             # cornice, windows, shop (the gilt frieze between is left out)
def stack(Q,x0,x1,rows,oy=0):return np.vstack([Q[a-oy:b-oy,x0:x1] for a,b in rows])
w2=stack(Q,286-o,699-o,rows)
# (its right pier was behind a lamp: the left one stands in for it, turned over)
sh=w2[(64+306):];pl=sh[:,2:36].copy();sh[:,-34:]=pl[:,::-1]*1.0
# (the upper left window's lintel and the brick beside the old lamp: from the right)
hgt=w2.shape[0]/s;XB=70;wA=(699-286)/s
put(warm(w2,(.78,.95,1.16),.92,1.12,1.05),XB-wA,BASE-hgt,XB,BASE)
# and what stands beyond it: the same house's brick, darker, a story lower
b2=stack(Q,470-o,699-o,[(392,698),(757,gy)])[:,::-1]
put(warm(b2,(.80,.96,1.1),1.0,.66,.8),XB-wA-229/s,BASE-b2.shape[0]/s,XB-wA+.5,BASE)
TOPA=BASE-hgt
# ---- the club
Q=f('c1.png');ox,oy=1940,340;s1=2.15;gy=1187
q=Q[482-oy:gy-oy,2068-ox:2446-ox];up,gr=q[:868-482],q[868-482:]
XC0=489;wc=(2446-2068)/s1;hg=gr.shape[0]/s1;hu=up.shape[0]/2.42
gC=lambda a:warm(a,(.84,.97,1.08),.95,1.06,1.0)
put(gC(gr),XC0,BASE-hg,XC0+wc,BASE);put(gC(up),XC0,BASE-hg-hu,XC0+wc,BASE-hg)
XC1=XC0+wc;print('club',XC0,XC1,'top',BASE-hg-hu)
# ---- past the square: the apothecary's twin turned about, its paint another colour; then the long shop
XG=772
sh2=w2[:,::-1].copy();b,g,r=[sh2[...,i] for i in range(3)];gm=np.clip((g-np.maximum(r,b)*1.02)/np.maximum(g,.02)*5,0,1)[...,None]
br=np.stack([g*.34,g*.42,g*.92],-1);sh2=sh2*(1-gm)+br*gm
put(warm(sh2,(.80,.95,1.12),.95,1.0,.95),XG,BASE-hgt,XG+wA,BASE);XP=XG+wA
Q=f('c3.png');o3,oy3=180,380;s3=2.15;gy3=1128;q=Q[462-oy3:gy3-oy3,205-o3:640-o3]
put(warm(q,(.86,.97,1.1),.95,.95,.85),XP,BASE-q.shape[0]/s3,XP+q.shape[1]/s3,BASE);print('post',XP,XP+q.shape[1]/s3)
# ---- the square between them: his own fourth picture's old roofs and small lamps, down the far street
Q=f('p4.jpg');q=Q[770:1112,2046:2352];m=np.ones(q.shape[:2],np.float32)
import json
rl=[(2046,806),(2080,800),(2110,794),(2150,808),(2195,804),(2255,800),(2262,800),(2290,812),(2352,822)]
yy,xx=np.mgrid[770:1112,2046:2352];top=np.interp(xx[0],[a for a,_ in rl],[b for _,b in rl]);m=np.clip((yy-top[None,:])/12,0,1).astype(np.float32)
put(warm(q,(.92,1,1.04),.9,1.15,1),XC1-6,BASE-342/3.5,XG+3,BASE,a=m)
yq=(np.arange(H)/P+Y0)[:,None];xq=(np.arange(W)/P+X0)[None,:];mi=np.exp(-((yq-196)/22)**2)*((xq>XC1-6)&(xq<XG+3))*.5;C[:]=C*(1-mi[...,None])+mi[...,None]*np.array([.115,.19,.23],np.float32)
# ---- the bistro: the front and the floor over it, then the slates
SB=3.5;DCX=278;O=O_=480;A=f('c4b.png')
yh=np.arange(A.shape[0],dtype=np.float32)[:,None,None];hz=np.clip(1-yh/285,0,1)**1.25*np.array([.028,.085,.135],np.float32);A=np.clip((A-hz)/(1-hz*1.2),0,1);up=np.clip((300-yh)/40,0,1);A=A*(1-up)+np.clip(A*1.42,0,1)**1.04*np.array([1.06,1.0,.96],np.float32)*up
# the board: black glass, one soft light lying along it
bb=A[343:399,1112-O_:1466-O_];yy_,xx_=np.mgrid[0:56,0:354].astype(np.float32);fm=np.median(A[352:390,720-O_:940-O_].reshape(-1,3),0);g_=np.maximum(fm,.02).astype(np.float32)*(1.2-.5*yy_/56)[...,None]+np.array([.05,.09,.13],np.float32)*np.exp(-(((xx_-177)/120)**2+((yy_+4)/34)**2))[...,None]
e_=np.clip(np.minimum(np.minimum(xx_-62,354-62-xx_)/10,np.minimum(yy_,55-yy_)/9),0,1)[...,None];bb[:]=bb*(1-e_)+g_*e_
gx=lambda p:DCX+(p-1287)/SB
A[340:402,1118-O:1462-O]=np.minimum(A[340:402,1118-O:1462-O],.0) if 0 else A[340:402,1118-O:1462-O]
bx0,bx1=556,2032;q=A[0:1108,bx0-O:bx1-O];put(q,gx(bx0),BASE-1108/SB,gx(bx1),BASE);EA=BASE-1108/SB
R=f('p2.jpg');RX0,RX1,RY0,RY1=738,1862,70,411;r=R[RY0:RY1,RX0:RX1].copy();m=np.zeros(r.shape[:2],np.float32);m[242-RY0:]=1
for poly in ([(1040,240),(1040,163),(1047,150),(1050,110),(1070,106),(1077,84),(1099,84),(1100,150),(1111,165),(1111,240)],[(1468,240),(1467,165),(1478,150),(1481,85),(1500,85),(1504,106),(1525,106),(1529,150),(1538,163),(1537,240)]):
    cv2.fillPoly(m,[np.array([(a-RX0,b-RY0) for a,b in poly],np.int32)],1)
m=cv2.erode(m,np.ones((7,7),np.uint8));m[242-RY0:]=1;m[225-RY0:246-RY0,1046-RX0:1106-RX0]=1;m[225-RY0:246-RY0,1473-RX0:1532-RX0]=1;m=cv2.GaussianBlur(m,(0,0),.8)
r=warm(r,(.74,.92,1.12),1.12,.92,.9);sr=(RX1-RX0)/(gx(bx1)-gx(bx0));put(r,gx(bx0),EA-(RY1-RY0)/sr,gx(bx1),EA+.4,a=m);print('roof',sr,'slates top',EA-(RY1-242)/sr,'eave',EA)

# ---- the words, in the game's own hand, gilt
import sys;sys.path.insert(0,'/home/claude/bfunkmcgee/ilyas/docs/art/bistro');import gild as G
G.SX=G.SY=P;G.OX=-X0*P;G.OY=-Y0*P
Z=C*255;W_=lambda n:cv2.imread('w_%s.png'%n,0).astype(np.float32)/255
fy_=lambda p:BASE-(1108-p)/SB
nm_=cv2.dilate(W_('name'),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)));G.gild(Z,nm_,gx(1287)-55,fy_(371)-9,110,18,r=3.4,bright=1.30,rnd=1.3,seed=5,shadow=.35,cols=((60,36,14),(178,114,48),(250,188,100),(255,234,190)))
ya=BASE-(1170-815)/2.5;pal=((20,16,8),(92,68,30),(176,140,76),(240,216,160))
def wipe(x0,x1,y0,y1):
    a,b,c_,d=int(px(x0)),int(px(x1)),int(py(y0)),int(py(y1));r_=Z[c_:d,a:b];md=np.median(r_.reshape(-1,3),0);n=np.random.default_rng(3).normal(0,1.5,r_.shape[:2]);n=cv2.GaussianBlur(n.astype(np.float32),(0,0),sigmaX=5,sigmaY=.7)*3;t=np.linspace(1.12,.82,d-c_)[:,None,None];q=md*t+n[...,None];h_,w_=r_.shape[:2];yy,xx=np.mgrid[0:h_,0:w_];e=np.clip(np.minimum(np.minimum(xx,w_-1-xx),np.minimum(yy,h_-1-yy))/5,0,1)[...,None];r_[:]=r_*(1-e)+q*e
wipe(-83,36,ya-6.5,ya+6.8);G.gild(Z,W_('apoth'),-23.5-55,ya-8,110,16,r=2.6,bright=.86,rnd=1.1,seed=6,cols=pal,shadow=.6)
cp=XG+(699-470)/2.5;wipe(cp-59,cp+59,ya-6.5,ya+6.8);G.gild(Z,W_('pawn'),cp-35,ya-8,70,16,r=2.6,bright=.9,rnd=1.1,seed=7,cols=pal,shadow=.6)
yp=BASE-(1128-875)/s3;xp=XP+(512-205)/s3;G.gild(Z,W_('post'),xp-50,yp-8,100,16,r=2.4,bright=.8,rnd=1.1,seed=8,cols=pal,shadow=.6)
C=np.clip(Z/255,0,1).astype(np.float32)
# the houses stand in one night: the far ends a little lost, the bistro the brightest thing in the street
xw=(np.arange(W)/P+X0)[None,:,None];k=1-.16*np.clip((-xw-20)/130,0,1)-.10*np.clip((xw-770)/200,0,1);C=np.where(HM[...,None]>.5,C*k,C)
np.save('plate.npy',C);np.save('house.npy',HM);cv2.imwrite('plate.png',(np.clip(C,0,1)*255).astype(np.uint8));print(C.shape,'apoth',XB-wA,TOPA,'win',[round(gx(v),1) for v in (720,1025,1140,1440,1545,1850)])
