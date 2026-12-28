# the night over Lamplight Street: cloud and moon, the Sprawl's pipes in one swell up to SkyTier, Hallowell Tower over the square
import cv2,numpy as np
P=3.0;SS=2;X0,X1,Y0,Y1=-150,1130,-330,292;W,H=int((X1-X0)*P),int((Y1-Y0)*P)
r=np.random.default_rng(21)
def fbm(w,h,sx,sy,o=6,seed=1,g=.55):
    q=np.random.default_rng(seed);out=np.zeros((h,w),np.float32);a=1
    for i in range(o):
        n=q.normal(size=(max(4,int(h/sy)+3),max(4,int(w/sx)+3))).astype(np.float32);out+=a*cv2.resize(n,(w,h),interpolation=cv2.INTER_CUBIC);a*=g;sx/=2.0;sy/=2.0
    return (out-out.mean())/out.std()
yy=(np.arange(H)/P+Y0)[:,None];xx=(np.arange(W)/P+X0)[None,:]
c=lambda h:np.array([int(h[i:i+2],16)/255 for i in (5,3,1)],np.float32)
def ramp(y,st):return np.stack([np.interp(y,[s for s,_ in st],[c(k)[i] for _,k in st]) for i in range(3)],-1).astype(np.float32)
sky=np.repeat(ramp(yy[:,0],[(-330,'#0c131b'),(-190,'#111c22'),(-90,'#1a2a2c'),(0,'#26382f'),(120,'#3f4230'),(230,'#5d4a2c'),(292,'#64492a')])[:,None],W,1)
# cloud: long banks, lit where the moon is behind them and warm from under by the city
mx,my=128,-140
n=fbm(W,H,900,240,7,3);n2=fbm(W,H,420,80,6,9);cl=np.clip((n*.8+n2*.45+.15)/1.6,0,1);cl=cl*cl*(3-2*cl)
dm=np.sqrt((xx-mx)**2+((yy-my)*1.15)**2);near=np.exp(-dm/120)+.35*np.exp(-dm/330)
lit=(cl*(1-.55*np.clip(cl-.6,0,1)/.4))[...,None]
sky=sky*(1-.30*cl[...,None])+lit*(np.array([.36,.41,.36],np.float32)*(near[...,None]*1.0+.10)+np.array([.03,.07,.11],np.float32)*np.clip((yy+60)/300,0,1)[...,None])
for _ in range(170):
    x,y=r.integers(0,W),r.integers(0,int(.62*H));a=r.uniform(.15,.6)*(1-cl[y,x])**2;cv2.circle(sky,(int(x),int(y)),1,(sky[y,x]+a*np.array([1,.96,.9])).tolist(),-1,cv2.LINE_AA)
def glow(im,x,y,rad,col,a,sq=1.0):
    d=np.sqrt((xx-x)**2+((yy-y)/sq)**2);im+=np.exp(-(d/rad)**2*2.2)[...,None]*c(col)*a+np.exp(-d/rad*2.2)[...,None]*c(col)*a*.35
glow(sky,mx,my,46,'#cfe0d4',.34)
R=9.5;d=np.sqrt((xx-mx)**2+(yy-my)**2);disc=np.clip((R-d)*P,0,1);sh=np.clip((np.sqrt((xx-mx-5.6)**2+(yy-my+1.5)**2)-R*.98)*P*.5,0,1)
tx=1+.12*fbm(W,H,14,14,3,5)*.5
sky=sky*(1-disc[...,None])+disc[...,None]*(c('#efeede')*(sh*tx)[...,None]+c('#24332f')*(1-sh)[...,None])
# ---------- the Sprawl ----------
def haze(col,k,y):  # k: how far off; the foot is lost
    t=np.clip((y+40)/290,0,1)[...,None];a=np.clip(k*.55+t*(.45+.5*k),0,.97);hz=ramp(y.ravel(),[(-200,'#1b2c2c'),(-60,'#22362f'),(60,'#364030'),(200,'#54482e'),(292,'#604729')]).reshape(y.shape+(3,));return col*(1-a)+hz*a
def pipe(im,cx,wd,top,far,seed,gold=0,ring=0):
    q=np.random.default_rng(seed);x0,x1=cx-wd/2,cx+wd/2;a,b=int((x0-X0)*P),int((x1-X0)*P)+1;t=int((top-Y0)*P);a0,b0=max(0,a),min(W,b)
    if b0<=a0 or t>=H:return
    X=(np.arange(a0,b0)+.5)/P+X0;u=np.clip((X-cx)/(wd/2),-1,1);nz=np.sqrt(np.clip(1-u*u,0,1));Yb=np.arange(max(0,t),H)/P+Y0;hh=len(Yb)
    nf=max(2,int(round(wd/3.4)));fl=.5+.5*np.cos(np.arcsin(u)*nf*2)            # flutes, closer at its edges
    base=c('#12302a')*.55;hi=c('#4f8f7e')
    sh=(.22+.55*np.clip(-u*.75+nz*.45,0,1)**1.5)*(.55+.45*fl);col=base[None,None]+hi[None,None]*(sh[None,:,None]*np.ones((hh,1,1),np.float32))*.62
    # the glass keeps the light the wind has left in it: a few soft bands
    for _ in range(int(q.integers(1,4))):
        by=top+q.uniform(.05,.5)*260;col+=np.exp(-((Yb-by)/q.uniform(2,7))**2)[:,None,None]*(nz**.5)[None,:,None]*c('#7fe0c8')*q.uniform(.03,.14)
    if gold:col+=(np.exp(-((u+.86)/.12)**2)[None,:]*np.clip(1-(Yb-top)/200,0,1)[:,None])[...,None]*c('#ffc27a')*gold
    # windows, tiny, in columns, thicker toward the street
    step=2.1;ny=int(hh/P/step)
    for k in range(nf):
        uu=np.sin((k+.5)/nf*np.pi-np.pi/2);wx=cx+uu*wd/2
        if q.random()<.2:continue
        dens=q.uniform(.12,.5)
        for j in range(ny):
            y=top+4+j*step
            if q.random()<dens*(.45+.8*np.clip((y+60)/260,0,1)):
                i0=int((wx-X0)*P)-a0;j0=int((y-Yb[0])*P)
                if 0<=i0<b0-a0-1 and 0<=j0<hh-2:
                    w_=c('#ffcf86') if q.random()<.8 else c('#dff2ea');col[j0:j0+2,i0:i0+(2 if abs(uu)<.7 else 1)]+=w_*q.uniform(.25,.8)*(1-.5*abs(uu))
    e=np.clip((1-np.abs(u))*wd/2*P,0,1)
    # a rounded head, and its lip
    cap=np.clip((Yb[:,None]-(top+wd*.10*(1-nz)[None,:]))*P,0,1);col+=(np.exp(-((Yb[:,None]-(top+wd*.10*(1-nz)[None,:])-.6)/.7)**2))[...,None]*c('#8fd0bc')*.22
    col=haze(col,far,Yb[:,None]*np.ones((1,b0-a0)));m=(e[None,:]*cap)[...,None];T=im[max(0,t):,a0:b0];im[max(0,t):,a0:b0]=T*(1-m)+np.clip(col,0,1.4)*m
    if ring:
        for ry in ring:im[int((top+ry-Y0)*P):int((top+ry-Y0)*P)+3,a0:b0]+=(nz**.4)[None,:,None]*c('#9fe8d6')*.5*(1-far*.7)
def bundle(im,cx,w,top,far,seed,n=5,gold=0,ring=0):
    q=np.random.default_rng(seed*7+1);ps=[]
    for i in range(n):
        f=(i-(n-1)/2)/max(1,(n-1)/2);pw=w/n*q.uniform(1.15,1.6);ps.append((abs(f),cx+f*w*.42,pw,top+abs(f)**1.3*w*q.uniform(.7,1.5)+q.uniform(0,.18)*w))
    for k,(f,x,pw,t) in enumerate(sorted(ps,reverse=True)):pipe(im,x,pw,t,far,seed*31+k,gold if q.random()<.5 else 0,ring if f<.2 else 0)
city=sky.copy()
# (the far small clusters on the other side of the plain; then the ranks of the swell, near ones in front)
swell=lambda x:np.interp(x,[-170,-60,80,220,340,440,520,560],[-28,-46,-66,-92,-112,-128,-140,-150])
for far,jit,wid,st in ((.80,26,30,33),(.62,10,36,38),(.42,-14,40,45)):
    x=-175+far*20
    while x<556:
        w=wid*r.uniform(.7,1.15);bundle(city,x,w,swell(x)+jit+r.uniform(-10,22),far+r.uniform(-.05,.05),int(r.integers(1e6)),int(r.integers(3,6)),gold=.5 if r.random()<.4 else 0);x+=st*r.uniform(.75,1.2)
# SkyTier: three steps of pipes, its spire by it
for k,(dx,w,t,n) in enumerate(((-19,30,-120,4),(20,28,-104,4),(-9,26,-152,4),(9,24,-140,3),(0,22,-196,3))):bundle(city,590+dx,w,t,.34-.03*k,900+k,n,gold=.7,ring=(8,14) if k==4 else 0)
pipe(city,590,2.2,-236,.4,77);pipe(city,634,3.4,-178,.42,78)
for x,w,t,far in ((668,26,-58,.62),(800,30,-66,.58),(846,20,-30,.7),(905,34,-96,.55),(972,22,-44,.7),(1040,36,-82,.6),(1100,24,-40,.7),(1140,26,-60,.66)):bundle(city,x,w,t,far,int(x),4,gold=.4)
city=city*.94+cv2.GaussianBlur(city,(0,0),1.1)*.06
city=cv2.GaussianBlur(city,(0,0),.8)
# ---------- Hallowell Tower: a sheet of black glass curling out at its foot, edged in gold; its bare back to the Pit ----------
TX,TB,TT,TW=726,262,-62,52
def tower(im):
    Hh=TB-TT;s=TW/40;Wd=TW*1.04;roof=TT+Hh*.075;h=TB-roof;t=np.clip((TB-yy[:,0])/h,0,1.2)
    curl=np.where(t<.68,np.clip(1-t/.68,0,1)**2.15,0);xl=TX-Wd*.5-Wd*1.62*curl;xm=TX-Wd*.03-Wd*1.34*curl;xr=TX+Wd*.36;xb=TX+Wd*.53
    ins=lambda a,b:np.clip((xx-a[:,None])*P,0,1)*np.clip((b[:,None]-xx)*P,0,1)*np.clip((yy-roof)*P,0,1)*np.clip((TB-yy)*P,0,1)
    o=np.ones(H,np.float32)
    back=ins(xr*o,xb*o)*np.clip((yy-(roof+Hh*.05))*P,0,1);side=ins(xm,xr*o);face=ins(xl,xm)
    f=(xx-xl[:,None])/np.maximum(1,(xm-xl)[:,None])                        # across the sheet
    nq=fbm(W,H,26,140,4,31)
    im=im*(1-back[...,None])+back[...,None]*(np.array([.035,.045,.055],np.float32)*(1+.5*np.sin((xx-xr)*2.1))[...,None]).astype(np.float32)
    conc=.075+.018*nq-.03*np.clip((xx-TX)/(Wd*.36),0,1);jo=(np.mod(yy-roof,11)<.5)*.02;im=im*(1-side[...,None])+side[...,None]*(np.clip(conc-jo,.01,1)[...,None]*np.array([.92,1,1.06],np.float32))
    # the glass: near black, the green of the city drawn down it in long reflections, the street's orange where it lies over
    sl=np.gradient(xl)*P;lay=np.clip(np.abs(sl)/2.2,0,1)[:,None]
    g=.030+.05*np.exp(-((f-.22)/.10)**2)*(.6+.4*nq*.6)+.03*np.exp(-((f-.7)/.16)**2)*(.7+.5*nq*.5)
    gc=g[...,None]*np.array([.95,1.25,.92],np.float32)+lay[...,None]*np.array([.03,.09,.17],np.float32)*(.35+.5*f)[...,None]*(1+.3*nq)[...,None]
    fl=(np.mod(yy-roof,4.4)<.45)*.012;gc=gc+fl[...,None]*np.array([1,1.1,1],np.float32)
    im=im*(1-face[...,None])+face[...,None]*np.clip(gc,0,1)
    # a scatter of offices still lit, in runs along a floor
    q=np.random.default_rng(6);y=roof+5
    while y<TB-6:
        j=int((y+1.6-Y0)*P);u=q.random()
        if q.random()<.62 and not roof+15<y<roof+38:
            for _ in range(int(q.integers(1,4))):
                a=q.uniform(.08,.8);n=int(q.integers(1,6))
                for k in range(n):
                    ff=a+k*.055
                    if ff>.93:break
                    i=int((xl[j]+(xm[j]-xl[j])*ff-X0)*P);im[j:j+4,i:i+3]+=c('#ffc98a')*q.uniform(.18,.62)
        y+=4.4
    G=np.zeros_like(im);gold=c('#f0bd62')
    def ln(xs,wd_,a,m0=0,m1=1.0):
        m=np.clip(1.0-np.abs(xx-xs[:,None])/wd_*1.0,0,1)*((yy>=roof)&(yy<=TB));return (m*a)[...,None]*gold
    G+=ln(xl,1.4,.92)+ln(xm,1.1,.62);top_=np.clip(1-np.abs(yy-roof)/1.1,0,1)*((xx>TX-Wd*.5)&(xx<xr));G+=(top_*.9)[...,None]*gold
    # the scaffold
    L=np.zeros((H,W),np.float32);pt=lambda x,y:(int((x-X0)*P*8),int((y-Y0)*P*8));y0=roof+Hh*.05;dy=5.4*s
    for x in (xr+1,(xr+xb)/2,xb+1.5):cv2.line(L,pt(x,y0),pt(x,TB),.55,1,cv2.LINE_AA,3)
    y=TB;k=0
    while y>y0+dy:
        cv2.line(L,pt(xr,y),pt(xb+2,y),.4,1,cv2.LINE_AA,3);cv2.line(L,pt(xr+1 if k%2 else xb+1.5,y),pt(xb+1.5 if k%2 else xr+1,y-dy),.35,1,cv2.LINE_AA,3);y-=dy;k+=1
    G+=L[...,None]*gold*.62
    # spires at the back corner
    for dx,kk,ww in ((.335,.98,.055),(.13,1.02,.055),(.06,.6,.05),(.275,.72,.05),(.2,1.32,.07),(.09,.34,.045),(.24,.48,.05)):
        x=TX+Wd*dx;ht=Hh*.175*kk;b=roof+3;a=Wd*ww/2;yh=np.clip((yy-(b-ht))/ht,0,1);wd_=a*np.clip(yh*2.6,0,1);m=np.clip((wd_-np.abs(xx-x))*P+.5,0,1)*(yy>b-ht)*(yy<b);sh=.35+.75*np.clip(-(xx-x)/np.maximum(a,.1),-.4,1);im=im*(1-m[...,None])+(m*sh)[...,None]*gold*.72
    im=im+G+cv2.GaussianBlur(G,(0,0),5)*.55+cv2.GaussianBlur(G,(0,0),16)*.35
    # the H
    Hm=np.zeros((H,W),np.float32);hx,hy,hw,hh=TX-Wd*.265,roof+20,11.5,15;
    for a,b,e,d_ in ((hx-hw/2,hy,3.3,hh),(hx+hw/2-3.3,hy,3.3,hh),(hx-hw/2,hy+hh/2-1.5,hw,3)):Hm[int((b-Y0)*P):int((b+d_-Y0)*P),int((a-X0)*P):int((a+e-X0)*P)]=1
    Hm=cv2.GaussianBlur(Hm,(0,0),.8);hc=c('#ffe6a8');im=im*(1-Hm[...,None])+Hm[...,None]*hc*1.05+cv2.GaussianBlur(Hm,(0,0),7)[...,None]*c('#ffb850')*1.1+cv2.GaussianBlur(Hm,(0,0),22)[...,None]*c('#ffb850')*.9
    return im,roof,Hh,Wd,s
city,roof,Hh,Wd,s=tower(city)
# the ring: its far half behind the spires is near enough to drawn over them at this size; a white core in cyan air
cy=roof-Hh*.062;cx=TX+Wd*.08;rx=Wd*1.02;ry=rx*.15;Rg=np.zeros((H,W),np.float32)
cv2.ellipse(Rg,(int((cx-X0)*P*8),int((cy-Y0)*P*8)),(int(rx*P*8),int(ry*P*8)),0,0,360,1,int(2.7*P),cv2.LINE_AA,3)
sp=np.clip(1-np.abs(xx-(TX+Wd*.2))/(Wd*.16),0,1);Rg*=np.where((yy<cy)&(sp>.05),.55,1.0)
cyan=c('#7ff3e3');city=city*(1-.92*Rg[...,None])+Rg[...,None]*(cyan*.35+.62)
for sg,a in ((4,.75),(12,.7),(34,.75),(80,.5)):city+=cv2.GaussianBlur(Rg,(0,0),sg)[...,None]*cyan*a*(1 if sg<30 else 1.5)
# warm mist along the foot
city=np.clip(city,0,1.3);np.save('city.npy',city.astype(np.float32));cv2.imwrite('city.png',(np.clip(city,0,1)*255).astype(np.uint8));print(city.shape)
