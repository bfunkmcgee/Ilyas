import cv2,numpy as np
SX,OX,SY,OY=2.2800,26.77,2.2634,199.3   # world to the picture's pixels
def smooth(m,s):  # rounds the facets off a shape
    return np.clip((cv2.GaussianBlur(m,(0,0),s)-.5)*3+.5,0,1)
def gild(O,mask,wx,wy,ww,wh,r=3.2,bright=1.,rnd=1.2,shadow=.75,seed=1,cols=((26,17,7),(108,76,30),(208,164,84),(255,236,180))):
    "a relief of gilt metal: mask is white on black over the world rectangle (wx,wy,ww,wh)"
    ss=2;x0,y0=wx*SX+OX,wy*SY+OY;W,H=int(round(ww*SX*ss)),int(round(wh*SY*ss))
    m=smooth(cv2.resize(mask,(W,H),interpolation=cv2.INTER_AREA),rnd)
    d=cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,5);t=np.clip(d/r,0,1);h=np.sqrt(np.maximum(0,1-(1-t)**2))*r;h=cv2.GaussianBlur(h,(0,0),.9)
    q=np.random.default_rng(seed);n0=cv2.GaussianBlur(q.normal(0,1,(H,W)).astype(np.float32),(0,0),1.6)*.5+cv2.GaussianBlur(q.normal(0,1,(H,W)).astype(np.float32),(0,0),5)*2.4;h=h+n0*.35
    gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8;gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8;nz=np.ones_like(h)*.9;l=np.sqrt(gx*gx+gy*gy+nz*nz);nx,ny,nz=-gx/l,-gy/l,nz/l
    k=np.clip(nx*-.28+ny*-.72+nz*.52,0,1);sp=np.clip(nx*-.2+ny*-.5+nz*.84,0,1)**26;v=np.clip(.12+.78*k+n0*.03,0,1)
    st=[0,.36,.72,1];C=np.stack([np.interp(v,st,[c[i] for c in cols]) for i in (2,1,0)],-1)+sp[...,None]*np.array([120,190,235])*.55
    C*=bright
    M=np.float32([[1/ss,0,x0],[0,1/ss,y0]]);sz=(O.shape[1],O.shape[0]);w=lambda a:cv2.warpAffine(a.astype(np.float32),M,sz,flags=cv2.INTER_AREA)
    A=w(m);S=np.roll(np.roll(cv2.GaussianBlur(A,(0,0),2.4),3,0),1,1);O*=(1-shadow*S*(1-A))[...,None]
    CC=w(C*m[...,None]);O[:]=O*(1-A[...,None])+CC
    return O
def rd(n):return cv2.imread('m_%s.png'%n,0).astype(np.float32)/255
