import cv2,numpy as np,sys
sys.argv=['x'];src=open('clean.py').read().split("I=cv2.imread")[0];exec(src)
O=cv2.imread('clean1.png').astype(np.float32);I=cv2.imread('../lantern-bistro-3.jpg').astype(np.float32)
P=132.2
def put(dst,x0,y0,patch,fx=10,fy=0):
    h,w=patch.shape[:2];X0=max(0,x0);X1=min(dst.shape[1],x0+w);patch=patch[:,X0-x0:X1-x0]
    a=np.ones((h,X1-X0),np.float32);n=X1-X0
    for i in range(min(fx,n)):
        if x0>0:a[:,i]*=(i+1)/(fx+1)
        a[:,n-1-i]*=(i+1)/(fx+1)
    for i in range(fy):a[i]*=(i+1)/(fy+1)
    dst[y0:y0+h,X0:X1]=dst[y0:y0+h,X0:X1]*(1-a[...,None])+patch*a[...,None]
# the panels behind the screen, the palms and the coat stand: the clean one under the second window
cell=I[734:862,611:611+133].copy()
for k in range(-1,-6,-1):put(O,int(round(611+P*k)),734,cell,8,5)
# the chair rail, from the clean length by the kitchen door
put(O,200,688,O[688:744,955:1100].copy(),14)
# the first window's curtain foot and sill, from the second's
s=O[626:744,687:950].copy();ref=O[614:640,345:608].mean(0);cur=O[614:640,687:950].mean(0)
g=(cv2.GaussianBlur(ref[None],(0,0),14)/np.maximum(4,cv2.GaussianBlur(cur[None],(0,0),14)))
put(O,345,626,s*np.clip(g,.4,1.2),6,22)
# the tank's frame and foot at the right, from the left
fl=lambda a:a[:,::-1].copy()
put(O,1824,800,fl(I[800:862,1380:1528]),12)
col=O[470:600,1944:1978].copy()
for y in range(600,812,130):h=min(130,812-y);put(O,1944,y,(col if ((y-600)//130)%2 else col[::-1])[:h],2)
# again over the seams, the bright leftovers and the water's dead corner
U=np.clip(O,0,255).astype(np.uint8);M=np.zeros(U.shape[:2],np.uint8)
def ell(x,y,a,b):cv2.ellipse(M,(x,y),(a,b),0,0,360,255,-1)
ell(316,634,26,26);ell(1026,600,30,46);ell(1340,560,34,60);ell(1461,500,60,80);ell(1866,560,50,90);cv2.rectangle(M,(1890,600),(1943,800),255,-1);cv2.rectangle(M,(1395,560),(1440,760),255,-1);ell(1500,640,30,60)
cv2.rectangle(M,(612,560),(634,660),255,-1);cv2.rectangle(M,(1975,612),(2006,716),255,-1)
for x0,x1,y0,y1 in [(180,900,440,860),(860,1420,440,860),(1385,1965,320,830),(1900,2300,560,860)]:
    m=M[y0:y1,x0:x1].copy();r=lama(U[y0:y1,x0:x1],m);k=m>0;U[y0:y1,x0:x1][k]=r[k];M[y0:y1,x0:x1][k]=0
cv2.imwrite('clean2.png',U)
