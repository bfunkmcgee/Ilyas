# the ground's textures, 4 pixels a unit: flags (x along the street, d into it) and setts; colour, height, roughness
import cv2,numpy as np
K=4
def fb(w,h,s,seed,o=5,g=.55):
    q=np.random.default_rng(seed);a=1;out=np.zeros((h,w),np.float32)
    for _ in range(o):out+=a*cv2.resize(q.normal(size=(max(3,int(h/s)+2),max(3,int(w/s)+2))).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);a*=g;s=max(1.01,s/2)
    return (out-out.mean())/out.std()
def slabs(W,D,rows,wmin,wmax,joint,seed,round_):
    "height 0..1 of each stone's face, its number"
    q=np.random.default_rng(seed);H=np.zeros((D*K,W*K),np.float32);N=np.zeros((D*K,W*K),np.int32);y=0;n=1
    wob=fb(W*K,D*K,60,seed+1,3)*joint*K*.35;wob2=fb(W*K,D*K,50,seed+2,3)*joint*K*.35
    Yp,Xp=np.mgrid[0:D*K,0:W*K].astype(np.float32);Yw=Yp+wob;Xw=Xp+wob2
    dist=np.full((D*K,W*K),1e9,np.float32)
    ys=[0]
    while ys[-1]<D:ys.append(ys[-1]+rows*q.uniform(.86,1.14))
    for a,b in zip(ys,ys[1:]):
        x=-q.uniform(0,wmax);r0,r1=max(0,int(a*K)-6),min(D*K,int(b*K)+6)
        while x<W:
            w=q.uniform(wmin,wmax);c0,c1=max(0,int(x*K)-6),min(W*K,int((x+w)*K)+6)
            if c1>c0 and r1>r0:
                S=(slice(r0,r1),slice(c0,c1));dd=np.minimum(np.minimum(Xw[S]-x*K,(x+w)*K-Xw[S]),np.minimum(Yw[S]-a*K,b*K-Yw[S]));m=dd>0
                d_=dist[S];d_[m]=dd[m];dist[S]=d_;t=N[S];t[m]=n;N[S]=t
            n+=1;x+=w
    dist[dist>1e8]=0
    e=np.clip((dist/K-joint/2)/round_,0,1);H=1-(1-e)**2.2;return H.astype(np.float32),N,n
def save(n,a):cv2.imwrite(n,(np.clip(a,0,1)*65535).astype(np.uint16))
def lookup(N,n,seed,f):q=np.random.default_rng(seed);return f(q,n+1)[N].astype(np.float32)
# flags
W,D=1360,96
H,N,n=slabs(W,D,28,34,64,1.0,3,1.6);tone=lookup(N,n,5,lambda q,n:q.uniform(.72,1.2,n));tilt=lookup(N,n,6,lambda q,n:q.uniform(-.5,.5,n));hue=lookup(N,n,7,lambda q,n:q.uniform(-1,1,n))
big=fb(W*K,D*K,260,11);mid=fb(W*K,D*K,40,12);fin=fb(W*K,D*K,5,13,3)
pit=np.clip(fin-1.5,0,1)
hgt=H*.72+.05*mid+.02*fin-.06*pit+.06*tilt+.045*big
alb=(.115*tone*(1+.13*mid+.10*fin)*(.35+.65*H))[...,None]*np.stack([1.02-.05*hue,1.0+0*hue,.99+.06*hue],-1)
wet=np.clip(.58-(hgt-.72)*2.4+.36*big+.14*mid,0,1)
rough=.34-.25*wet+.05*np.clip(fin,-1,1)*(1-wet)
save('t_flag_c.png',alb**(1/2.2));save('t_flag_h.png',np.maximum(hgt,.0+.60*np.clip(wet-.55,0,1)*2.2*.9).clip(0,1));save('t_flag_r.png',rough.clip(.05,1))
# setts, with the rails let into them
W,D=1400,420                                   # d from -300 to 120
H,N,n=slabs(W,D,8.2,10.5,17,1.3,23,2.3);tone=lookup(N,n,25,lambda q,n:q.uniform(.6,1.25,n));tilt=lookup(N,n,26,lambda q,n:q.uniform(-.5,.5,n));hue=lookup(N,n,27,lambda q,n:q.uniform(-1,1,n))
big=fb(W*K,D*K,300,31);mid=fb(W*K,D*K,30,32);fin=fb(W*K,D*K,4,33,3)
hgt=H*.66+.05*mid+.03*fin+.13*tilt+.05*big
alb=(.085*tone*(1+.12*mid+.14*fin)*(.22+.78*H))[...,None]*np.stack([1.04-.05*hue,1+0*hue,.98+.06*hue],-1)
wet=np.clip(.62-(hgt-.62)*1.5+.42*big+.10*mid,0,1);rough=.36-.24*wet+.03*np.clip(fin,-1,1)
met=np.zeros_like(hgt);dd=np.arange(D*K)/K-300
for r0 in (100,38,-34,-96):                     # two tracks
    for a,b,h,al,ro,mt in ((-4.6,4.6,.60,.060,.30,0),(-2.6,-.4,.74,.36,.17,1),(-.4,1.3,.10,.02,.5,0),(1.3,2.3,.70,.30,.2,1)):
        k=(dd>=r0+a)&(dd<r0+b);n_=k.sum();hgt[k]=h+.01*fin[k];alb[k]=al*(1+.1*mid[k])[...,None]*np.array([1.0,1.0,1.03]);rough[k]=ro+.03*mid[k];met[k]=mt
k=dd>112;hgt[k]*=.8;alb[k]*=.7                  # the gutter
save('t_sett_c.png',np.clip(alb,0,1)**(1/2.2));save('t_sett_h.png',np.maximum(hgt,.52*np.clip(wet-.62,0,1)*2.6*(met<.5)).clip(0,1));save('t_sett_r.png',rough.clip(.05,1));save('t_sett_m.png',met)
# granite for the kerb and the steps
f1=fb(1024,1024,3,41,2);f2=fb(1024,1024,60,42);save('t_gran_c.png',np.clip(.20*(1+.22*f1+.12*f2),0,1)[...,None]*np.array([1.02,1,1.0]));print('ok')
