import sys,numpy as np,cv2
from exr import read
enc=lambda v:np.where(v<=.0031308,v*12.92,1.055*np.maximum(v,1e-7)**(1/2.4)-.055)
def png(n,o,k=1.25):
    a=read(n);h=int(round(a.shape[0]*k));a=cv2.resize(a,(a.shape[1],h),interpolation=cv2.INTER_CUBIC);c=enc(np.clip(a[...,:3],0,None));cv2.imwrite(o,(np.clip(np.dstack([c[...,::-1],a[...,3:4]]) if len(sys.argv)>3 else c[...,::-1],0,1)*255).astype(np.uint8));print(a.shape,float(np.median(a[...,:3])))
png(sys.argv[1],sys.argv[2])
