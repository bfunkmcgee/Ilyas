import numpy as np,cv2
R=np.random.default_rng(7)
def fbm(h,w,sx,sy,oct=4):
    o=np.zeros((h,w),np.float32);a=1
    for i in range(oct):
        n=R.normal(0,1,(max(2,int(h/sy*2**i)+2),max(2,int(w/sx*2**i)+2))).astype(np.float32);o+=a*cv2.resize(n,(w,h),interpolation=cv2.INTER_CUBIC);a*=.55
    return o/ o.std()
K=4;X0,X1,D0,D1=-210,1250,-540,240
W,H=(X1-X0)*K,(D1-D0)*K
x,d=np.meshgrid((np.arange(W)+.5)/K+X0,D1-(np.arange(H)+.5)/K);x=x.astype(np.float32);d=d.astype(np.float32)
bw,k=11.6,4;c=np.sqrt(.5);u=(x*c+d*c)/bw+400;v=(-x*c+d*c)/bw+400
i=np.floor(u).astype(int);j=np.floor(v).astype(int);m=(i-j)%(2*k);hz=m<k
al=np.where(hz,u-(i-m),0);ac=np.where(hz,v-j,0)
j0=(j-(i-2*k+1))%(2*k);al=np.where(hz,al,(v-j)+j0);ac=np.where(hz,ac,u-i)
idh=(i-m)*7919+j*104729;idv=i*15485863+(j-j0)*32452843;ID=np.where(hz,idh,idv+13)
_,inv=np.unique(ID,return_inverse=True);inv=inv.reshape(ID.shape);n=inv.max()+1
tone=R.normal(0,1,n)[inv].astype(np.float32);red=R.normal(0,1,n)[inv].astype(np.float32);ox=(R.random(n)*3000)[inv];oy=(R.random(n)*900)[inv];tx=R.normal(0,1,n)[inv].astype(np.float32);ty=R.normal(0,1,n)[inv].astype(np.float32)
G=fbm(1024,4096,220,9,5);G2=fbm(1024,4096,60,4,3);P=fbm(1024,4096,14,2.2,2)
sx=((al*bw*9+ox)%4096).astype(np.float32);sy=((ac*bw*9+oy)%1024).astype(np.float32)
s=lambda g:cv2.remap(g,sx,sy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
g=s(G);g2=s(G2);p=s(P);ring=np.sin(g*3.2+g2*.6)
e=np.minimum(np.minimum(al,k-al),np.minimum(ac,1-ac))*bw   # how far from the board's edge
gap=np.clip(1-e/.42,0,1);bev=np.clip(e/1.1,0,1)
L=.040*np.exp(.20*tone+.20*ring+.12*g2-.10*np.clip(p-1.1,0,2))
wear=fbm(H//4,W//4,150,120,4);wear=cv2.resize(wear,(W,H))
L*=np.exp(.10*wear);rgb=np.stack([L*1.52*(1+.07*red),L*.86,L*(.46-.03*red)],-1);rgb*=(1-.9*gap)[...,None]
srgb=np.where(rgb<=.0031308,rgb*12.92,1.055*np.clip(rgb,1e-6,1)**(1/2.4)-.055)
cv2.imwrite('fl_col.png',(np.clip(srgb,0,1)[...,::-1]*255+.5).astype(np.uint8))
ro=.13+.05*(ring*.5+.5)+.035*np.clip(wear,-1,2.5)+.03*np.abs(p)*.5+.5*gap;cv2.imwrite('fl_rgh.png',(np.clip(ro,0,1)*65535).astype(np.uint16))
h=.5+.10*bev-.16*gap+.010*ring+.008*p+(tx*(al-k/2)/k*.040+ty*(ac-.5)*.046)+.012*fbm(H//4,W//4,40,30,2).repeat(4,0).repeat(4,1)
cv2.imwrite('fl_hgt.png',(np.clip(h,0,1)*65535).astype(np.uint16))
# ---- the rug, the game's own pattern, woven finer
RK=8;RW,RD=500,70;w,hh=RW*RK,RD*RK;X,D=np.meshgrid((np.arange(w)+.5)/RK,(np.arange(hh)+.5)/RK)
jit=lambda s,a:cv2.resize(R.normal(0,a,(hh//s,w//s)).astype(np.float32),(w,hh))
X=X+jit(6,.12);D=D+jit(6,.12)
C=dict(navy=(21,19,33),red=(98,16,24),deep=(58,6,16),gold=(188,140,66),ivory=(206,188,148),wine=(128,30,38),green=(52,66,44))
out=np.zeros((hh,w,3),np.float32);cs=lambda m,k_:out.__setitem__(m,C[k_])
E=np.minimum(np.minimum(X,RW-X),np.minimum(D,RD-D));cs(E>=0,'red')
al2=np.where(((D<8.4)|(D>RD-8.4))&(X>8.4)&(X<RW-8.4),X,D);mm=(al2%9)-4.5;dd=np.abs(mm)/4.3+np.abs(E-5.3)/2.9
b=E<8.4;cs(b,'navy');cs(b&(dd<1),'gold');cs(b&(dd<.78),'red');cs(b&(dd<.4),'ivory');cs(E<2.2,'navy');cs((E>=1.0)&(E<1.5),'gold');cs((E>=8.4)&(E<9.4),'gold');cs((E>=9.4)&(E<13),'deep')
vine=(E>=9.6)&(E<12.8)&(np.abs((E-11.2)-1.1*np.sin(al2*.55))<.36);cs(vine,'gold')
f=E>=13;lx=(X%14)-7;ld=(D%11)-5.5;q=np.abs(lx)/3.2+np.abs(ld)/2.4;cs(f&(np.abs(np.abs(lx)*1.0-np.abs(ld)*1.27)<.42),'wine');cs(f&(q<1),'navy');cs(f&(q<.8),'gold');cs(f&(q<.42),'ivory')
mx=X-RW/2;md=D-RD/2;an=np.arctan2(md/22,mx/62);rr=np.sqrt((mx/62)**2+(md/22)**2)/(1-.07*np.abs(np.cos(an*8)));I=(rr<1)
cs(I,'navy');cs(I&(np.abs(rr-.94)<.025),'gold');cs(I&(rr<.88)&(rr>.84),'gold');pal=np.abs(np.cos(an*12));cs(I&(rr<.82)&(rr>.58)&(pal>.86),'gold');cs(I&(rr<.76)&(rr>.62)&(pal<.3),'wine');cs(I&(rr<.56)&(rr>.52),'gold')
pet=np.abs(np.cos(an*6))*(1-(rr-.22)/.3*.6);cs(I&(rr<.52),'deep');cs(I&(rr<.52)&(pet>.45),'wine');cs(I&(rr<.52)&(pet>.62),'gold');cs(I&(rr<.22),'wine');cs(I&(rr<.15),'ivory');cs(I&(rr<.08),'navy')
kn=R.normal(1,.13,(hh//2,w//2)).astype(np.float32);kn=cv2.resize(kn,(w,hh),interpolation=cv2.INTER_NEAREST);ab=1+.10*cv2.resize(R.normal(0,1,(hh//5,1)).astype(np.float32),(w,hh))+.08*fbm(hh,w,300,160,3)
wr=np.clip(fbm(hh,w,220,120,4)*.5+.35-np.abs(D-RD/2)/RD*1.1,0,1)[...,None]*.42
out=out*kn[...,None]*ab[...,None];out=out*(1-wr)+np.array([92,70,54])*wr
cv2.imwrite('rug.png',np.clip(out[...,::-1],0,255).astype(np.uint8))
