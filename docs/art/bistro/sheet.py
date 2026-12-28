import cv2,numpy as np,sys,glob,json
def load(n):
    a=cv2.imread('spr/%s.png'%n,-1).astype(np.float32)/65535;h,w=a.shape[:2];return cv2.resize(a,(w,int(round(h*1.25))),interpolation=cv2.INTER_CUBIC)
if __name__=='__main__':
    N=sys.argv[1].split(',');z=float(sys.argv[2]) if len(sys.argv)>2 else 1;C=[]
    for n in N:
        a=load(n);a=cv2.resize(a,None,fx=z,fy=z);al=a[...,3:];bg=np.array([.10,.13,.17]);C.append(a[...,:3]*1+bg*(1-al))
    H=max(c.shape[0] for c in C);print([c.shape for c in C])
    cv2.imwrite('t.png',np.clip(np.hstack([np.vstack([np.full((H-c.shape[0],c.shape[1],3),.1),c]) for c in C])*255,0,255).astype(np.uint8))
