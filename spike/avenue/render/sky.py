"""The night over the Avenue: python3 sky.py <pixels a unit> <work folder>

Cloud with the moon behind it, the Sprawl's organ pipes in one swell up to SkyTier's shaft, and Hallowell Tower (docs/art/README.md has
what each has to keep). Linear light, in the game's units. Writes sky.npy (x -170 to 1150, y -120 to 292: under the still layer's own
rectangle) and skyhi.npy (y -760 to -90: what an upright phone sees over the layer).
"""
import numpy as np,cv2,sys,cairocffi as cairo,math
from noise import fbm
S=float(sys.argv[1]);OUT=sys.argv[2];X0,X1,Y0,Y1=-170,1150,-760,292;w,h=round((X1-X0)*S),round((Y1-Y0)*S)
Y,X=np.mgrid[0:h,0:w].astype(np.float32);x=X/S+X0;y=Y/S+Y0
def lerp3(ks,t):
    o=np.zeros((*t.shape,3),np.float32)
    for c in range(3): o[...,c]=np.interp(t,[k[0] for k in ks],[k[1][c] for k in ks])
    return o
sky=lerp3([(-760,(.0050,.0090,.0130)),(-120,(.009,.015,.020)),(-88,(.010,.016,.021)),(20,(.016,.027,.029)),(110,(.030,.046,.040)),(190,(.062,.068,.046)),(292,(.135,.092,.046))],y)
MX,MY=196,30;r=np.hypot(x-MX,y-MY)
def wide(*a):
    w0,h0=round(1130*S),round(380*S);n=fbm(h0,w0,*a);t=round((-88-Y0)*S);l=round(55*S);n=cv2.copyMakeBorder(n,0,0,l,max(0,w-w0-l),cv2.BORDER_REFLECT)[:,:w];up=fbm(t,w,a[0]*1.17,a[1]*1.7,a[2],a[3]+7,a[4]);m=cv2.copyMakeBorder(n,t,max(0,h-h0-t),0,0,cv2.BORDER_REFLECT)[:h];u=np.clip((-88-y[:t])/110,0,1);u=u*u*(3-2*u);m[:t]=m[:t]*(1-u)+up*u;return m
q=wide(7,9,6,21,.55);q2=wide(22,30,5,22,.55);yy=np.clip((y+88)/300,0,1);cl=np.clip((q*.72+q2*.28-.45)*4.2,0,1)*(.55+.45*np.sin(np.clip(yy*2.6,0,math.pi)))
cl=cl*(1-.72*np.clip((-88-y)/430,0,1));edge=np.clip(cl*(1-cl)*4,0,1)
back=np.exp(-r/95)
sky=sky*(1-.42*cl[...,None])+cl[...,None]*np.array([.030,.040,.036],np.float32)*.5
sky+=(edge*back)[...,None]*np.array([.55,.66,.52],np.float32)*.42+(np.exp(-r/34)*(1-.55*cl)+.16*np.exp(-r/150))[...,None]*np.array([.42,.52,.42],np.float32)*.38
sky+=(np.exp(-((y-250)/70)**2)*(.6+.8*q2))[...,None]*np.array([.050,.030,.010],np.float32)
rs=np.random.RandomState(4)
st=np.zeros((h,w),np.float32)
for i in range(520):
    a,b=rs.randint(w),rs.randint(int(h*.80));st[b,a]=rs.rand()**3*1.6
st=cv2.GaussianBlur(st,(0,0),max(.55,.26*S))*(1-cl)**2;sky+=st[...,None]*np.array([.9,1,1],np.float32)*1.6
m=np.clip((11-r)*S+.5,0,1);sh=np.clip((11.2-np.hypot(x-MX-5.5,y-MY+1))*S/3+.5,0,1);sky=sky*(1-m[...,None])+m[...,None]*(np.array([1.5,1.55,1.3],np.float32)*(1-.93*sh[...,None])*(1-.35*cl[...,None])*(1-.25*(fbm(h,w,120,60,3,5)[...,None])))
out=sky
def haze(col,k):   # the air between here and there, thicker toward the ground
    return
def pipe(cx,wd,top,base,far,seed,glow=1.0,ring=False,spire=0):
    # one organ pipe of sea-green glass: round, fluted, lit from inside and most near the street, a few gold rooms in columns
    global out
    r0=wd/2;a=int(max(0,(cx-r0-X0)*S-1));b=int(min(w,(cx+r0-X0)*S+2));t=int(max(0,(top-Y0)*S-r0*S*.5));e=int(min(h,(base-Y0)*S))
    if b<=a or e<=t: return
    xx=x[t:e,a:b];yy=y[t:e,a:b];n=(xx-cx)/r0;al=np.clip((r0-np.abs(xx-cx))*S+.5,0,1);n=np.clip(n,-1,1);cz=np.sqrt(1-n*n)
    lip=top-r0*.30*cz;al=al*np.clip((yy-lip)*S+.5,0,1);v=np.clip((yy-top)/(base-top),0,1)
    k=max(3,round(wd/2.1));fl=.62+.38*np.cos(np.arcsin(n)*k*2)
    body=(np.array([.010,.034,.027],np.float32)*(.30+1.0*cz[...,None])+np.array([.05,.13,.10],np.float32)*np.clip(-n-.35,0,1)[...,None]**1.5*1.5)*fl[...,None]
    inn=(np.exp(-(1-v)*3.4)*1.0+.10)*glow;body+=inn[...,None]*np.array([.040,.190,.120],np.float32)*(cz**1.4*fl)[...,None]
    g=np.random.RandomState(seed);cols=max(2,int(wd/2.0));rows=max(3,int((base-top)/2.7));L=(g.rand(rows,cols)<(.06+.26*np.linspace(0,1,rows)[:,None]**1.6))*g.uniform(.3,1,(rows,cols))
    ci=np.clip(((np.arcsin(n)/math.pi+.5)*cols).astype(int),0,cols-1);ri=np.clip(((yy-top)/2.7).astype(int),0,rows-1);fx=((np.arcsin(n)/math.pi+.5)*cols)%1;fy=((yy-top)/2.7)%1
    lit=L[ri,ci]*np.exp(-(((fx-.5)/.26)**4+((fy-.5)/.24)**4))*cz;tint=np.where((g.rand(rows,cols)[ri,ci]<.72)[...,None],np.array([1,.70,.34],np.float32),np.array([.55,1,.82],np.float32));body+=lit[...,None]*tint*.75
    cap=np.clip((top+r0*.30*cz*.8-yy)*S+.5,0,1);body=body*(1-cap[...,None])+cap[...,None]*np.array([.012,.030,.026],np.float32)
    rim=np.exp(-((yy-(top+r0*.30*cz))/.55)**2);body+=rim[...,None]*np.array([.12,.30,.24],np.float32)*.5
    if ring: 
        for q in (.10,.13): body+=np.exp(-((yy-(top+(base-top)*q+r0*.3*cz))/.7)**2)[...,None]*np.array([.30,.95,.72],np.float32)*.55
    air=out[t:e,a:b]*1.0+np.array([.012,.022,.017],np.float32);f=np.clip(far+(1-far)*np.clip((v-.45)/.55,0,1)**1.6*.80,0,1)[...,None];body=body*(1-f)+(air*1.0+np.array([.02,.030,.020],np.float32)*v[...,None])*f
    out[t:e,a:b]=out[t:e,a:b]*(1-al[...,None])+body*al[...,None]
    if spire:
        a=int((cx-X0)*S);t2=int(max(0,(top-spire-Y0)*S));t3=int((top-Y0)*S);ww=max(1,int(.5*S));out[t2:t3,a:a+ww]=np.array([.03,.06,.05],np.float32)
g=np.random.RandomState(12);BASE,PX,TOP=250,606,-80
def swell(u): return np.interp(u,[0,.333,.667,.93,1],[.10,.30,.52,.72,.78])
for rank,(far,dy,ws) in enumerate(((.70,.80,(6,10)),(.48,.92,(7,12)),(.24,1.0,(8,14)))):
    a=60+rank*18
    while a<PX+10:
        wd=g.uniform(*ws);u=np.clip((a-90)/(PX-90),0,1);H=(BASE-TOP)*swell(u)*dy*g.uniform(.80,1.10)
        if H>16: pipe(a,wd,BASE-H,BASE,far,int(g.randint(1e6)),1.1,ring=g.rand()<.10)
        a+=wd*g.uniform(.80,1.05)
# towers standing alone past it, and a paler city far off to the left
for a,H,wd,far in ((-60,132,9,.72),(-48,110,8,.74),(-38,150,7,.76),(848,196,9,.50),(857,170,8,.54),(865,214,7,.50),(905,160,9,.66),(913,140,8,.68),(958,186,8,.60),(966,150,9,.64),(973,170,6,.62)): pipe(a,wd,BASE-H,BASE,far,int(a*7+999),.9)
# SkyTier: a cluster in three steps
for dx,H,wd in ((-26,.70,12),(25,.66,12),(-17,.80,13),(17,.78,13),(-8.5,.93,13),(8.5,.90,13),(0,1.0,14)): pipe(PX+dx,wd,BASE-(BASE-TOP)*H,BASE,.13,int(500+dx),1.35,ring=H>.99,spire=26 if H==1 else 0)
pipe(PX+44,4,BASE-(BASE-TOP)*.90,BASE,.34,77,1)
# ---------- Hallowell Tower ----------
sf=cairo.ImageSurface(cairo.FORMAT_ARGB32,w,h);c=cairo.Context(sf);c.scale(S,S);c.translate(-X0,-Y0)
tx,base,top,W=752,244,-34,62.;H=base-top;roof=top+H*.075;hh=base-roof;Yt=lambda t:base-hh*t;curl=lambda t:(1-t/.68)**2.15 if t<.68 else 0
xl=lambda t:tx-W*.50-W*1.75*curl(t);xm=lambda t:tx+W*.10-W*1.05*curl(t);xr=tx+W*.36;xb=tx+W*.53;T=90
def buf(): 
    a=np.frombuffer(sf.get_data(),np.uint8).reshape(h,w,4).astype(np.float32)/255;return a[...,[2,1,0]].copy(),a[...,3:].copy()
def clear(): c.save();c.set_operator(cairo.OPERATOR_CLEAR);c.paint();c.restore()
def poly(f0,f1): 
    c.new_path();[c.line_to(f0(i/T),Yt(i/T)) for i in range(T+1)];[c.line_to(f1(i/T),Yt(i/T)) for i in range(T,-1,-1)];c.close_path()
poly(xl,lambda t:xm(t)+.3);c.set_source_rgba(1,1,1,1);c.fill();_,FA=buf();clear();poly(xm,lambda t:xr);c.set_source_rgba(1,1,1,1);c.fill();_,SI=buf();clear();c.rectangle(xr-.3,roof+H*.05,xb-xr,base);c.fill();_,BK=buf();clear()
v=np.clip((base-y)/hh,0,1);fog=np.clip(.10+.80*(1-v)**1.7,0,1)[...,None];air=out+np.array([.020,.030,.018],np.float32)
ft=np.vectorize(xl)(np.clip((base-(np.arange(h)/S+Y0))/hh,0,1)).astype(np.float32)[:,None];fm=np.vectorize(xm)(np.clip((base-(np.arange(h)/S+Y0))/hh,0,1)).astype(np.float32)[:,None];u=np.clip((x-ft)/(fm-ft),0,1)
face=np.array([.0045,.0065,.008],np.float32)+(np.clip(.4-u,0,1)**2*.10)[...,None]*np.array([.4,.8,.7],np.float32)*v[...,None]
nc,nr=15,84;gg=np.random.RandomState(31);L=(gg.rand(nr,nc)<(.24+.10*np.sin(np.arange(nr)[:,None]*.5)))*gg.uniform(.35,1,(nr,nc));ci=np.clip((u*nc).astype(int),0,nc-1);rv=(y-roof)/hh*nr;ri=np.clip(rv.astype(int),0,nr-1)
face+=(L[ri,ci]*np.exp(-((((u*nc)%1-.5)/.34)**4+((rv%1-.5)/.24)**4)))[...,None]*np.array([1,.66,.30],np.float32)*1.15
out=out*(1-FA)+FA*(face*(1-fog)+air*fog)
side=np.array([.020,.020,.022],np.float32)*(1-.6*np.clip((x-fm)/(xr-fm+1e-3),0,1))[...,None]*(.8+.4*fbm(h,w,60,40,4,8)[...,None])*np.where((np.abs(((y-roof)%14)-7)>6.6)[...,None],.45,1);out=out*(1-SI)+SI*(side*(1-fog)+air*fog)
bk=np.zeros_like(out)+.004;out=out*(1-BK)+BK*(bk*(1-fog)+air*fog)
# gilt: its edges, its spires, the scaffold down its back
c.set_line_join(cairo.LINE_JOIN_ROUND);c.set_source_rgba(1,1,1,1)
for f,lw in((xl,1.5),(xm,.8)): 
    c.new_path();[c.line_to(f(i/T),Yt(i/T)) for i in range(T+1)];c.set_line_width(lw);c.stroke()
c.set_line_width(1.2);c.move_to(xl(1),roof);c.line_to(xr,roof);c.stroke();_,E1=buf();clear()
c.set_line_width(.45);q=roof+H*.05;k=0
for px in (xr+.8,(xr+xb)/2,xb): c.move_to(px,q);c.line_to(px,base);c.stroke()
while q<base: c.move_to(xr,q);c.line_to(xb,q);c.stroke();c.move_to(xr if k%2 else xb,q);c.line_to(xb if k%2 else xr,q+5.4);c.stroke();q+=5.4;k+=1
for dx,kk in ((.06,.60),(.335,.98),(.13,1.02),(.275,.72),(.20,1.28),(.09,.34),(.24,.48),(.30,.4)):
    px=tx+W*dx;ht=H*.175*kk;c.move_to(px-1.6,roof+3);c.line_to(px,roof-ht);c.line_to(px+1.6,roof+3);c.fill()
c.set_line_width(.7);c.move_to(tx+W*.2,roof-H*.3);c.line_to(tx+W*.2,roof);c.stroke();_,E2=buf();clear()
f=1-fog;out=out*(1-E1*f)+E1*f*np.array([2.1,1.18,.36],np.float32);out=out*(1-E2*f)+E2*f*np.array([.26,.155,.055],np.float32)
# the H and the ring
hw=9.5;hy=roof+16;c.set_line_width(3.0);hx=tx-W*.22
for a in(-hw/2,hw/2): c.move_to(hx+a,hy);c.line_to(hx+a,hy+15);c.stroke()
c.set_line_width(2.6);c.move_to(hx-hw/2,hy+7.5);c.line_to(hx+hw/2,hy+7.5);c.stroke();_,HH=buf();clear()
rx=W*1.02;ry=rx*.15;cy=roof-H*.05;cx=tx+W*.02
def el(a0,a1): c.save();c.translate(cx,cy);c.scale(1,ry/rx);c.new_path();c.arc(0,0,rx,a0,a1);c.restore();c.set_line_width(2.5);c.stroke();return buf()[1]
near=el(0,math.pi);clear();farr=el(math.pi,2*math.pi);clear()
occ=np.clip(FA+SI+E2,0,1);ringm=np.clip(near+farr*(1-occ),0,1);out=out*(1-ringm)+ringm*np.array([1.5,6.2,5.4],np.float32);out=out*(1-HH)+HH*np.array([3.6,2.7,1.5],np.float32)
c0=round(640*S);np.save(OUT+'/sky.npy',out[c0:].astype(np.float16));np.save(OUT+'/skyhi.npy',cv2.resize(out[:round(670*S)],(1584,804),interpolation=cv2.INTER_AREA).astype(np.float16))
