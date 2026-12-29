# comp.py : a layout whose finished parts are already the picture: the drawing where it is still to be made, the made picture elsewhere
import numpy as np,cv2
from PIL import Image
W='/home/claude/work/'
rd=lambda p:np.asarray(Image.open(W+p).convert('RGB')).astype('f4')
def col(n):return rd(f'ref/{n}_1.png')
def mask(h,rects,f=10):
    m=np.zeros((h,1280),'f4')
    for r in rects:
        if len(r)==4 and not hasattr(r[0],'__len__'):x0,y0,x1,y1=[int(v) for v in r];m[max(0,y0):y1,max(0,x0):x1]=1
        else:cv2.fillPoly(m,[np.array(r,'i4')],1)
    return cv2.GaussianBlur(m,(0,0),f/2)[...,None] if f else m[...,None]
def save(a,n):Image.fromarray(a.clip(0,255).round().astype('u1')).save(W+n);return n
