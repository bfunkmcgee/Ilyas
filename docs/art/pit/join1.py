from relit import *
def j1(a,b,o,rects,f=14):
    H=o+b.shape[0];A=np.zeros((H,1280,3),'f4');A[:a.shape[0]]=a;B=A.copy();B[o:]=b;m=np.zeros((H,1280),'f4')
    for r in rects:x0,y0,x1,y1=r;m[max(0,y0):y1,max(0,x0):x1]=1
    m=bl(m,f/2);m[a.shape[0]-4:]=0;m=m[...,None];return A*m+B*(1-m)
YR=[(0,0,1280,412),(196,0,985,468)]      # what of the yard's own tile stays over its south (its units: y -90 is 0)
LR=[(0,0,1280,548),(660,0,900,556)]
