# relit.py : a made picture by the light of another hour: each place in it as much darker, lighter and other in colour as the game's own
# drawing is there between the two hours; what burns of itself then (a window, a lamp) laid on from the drawing
from comp import *
def lum(a):return a@np.array([.2126,.7152,.0722],'f4')
def bl(a,s):return cv2.GaussianBlur(a,(0,0),s)
def relit(ph,i0,i1,s=(5,22),em=.45,floor=.006,sat=1.0,gain=1.0):
    p,a,b=[(x/255)**2.2 for x in(ph,i0,i1)]
    r=sum(np.log((bl(b,q)+floor)/(bl(a,q)+floor)) for q in s)/len(s);r=np.clip(r,-3.2,1.4)
    # the made picture's own strong sun and shade flattened by half first: the other hour has not got them
    L=bl(lum(p),34)[...,None];I=bl(lum(a),34)[...,None];k=np.log((I+floor)/(L+floor));k=k-np.median(k);p=p*np.exp(np.clip(k,-1.6,1.2)*.75)
    o=p*np.exp(r)*gain;l=np.clip((lum(b)-em)/.25,0,1)[...,None]*np.clip((lum(b)-lum(a)*1.05)/.1+.2,0,1)[...,None]
    o=o*(1-bl(l,1.2)[...,None] if l.ndim==2 else 1-l)+b*l
    return np.clip(o,0,1)**(1/2.2)*255
def lit(ph,i0,i1,boxes=(),em=.34,k=1.0,**o):
    """the made picture by the other hour, with what burns in the drawing then laid on it whole (boxes: the drawing's own, whole)"""
    r=relit(ph,i0,i1,**o)
    L1,L0=lum(i1/255),lum(i0/255);w=np.clip((L1-em)/.12,0,1)*np.clip((L1-L0)/.08,0,1);w=cv2.dilate(w,np.ones((3,3)));w=bl(w,.8)[...,None]*k;r=r*(1-w)+i1*w
    if boxes:m=mask(ph.shape[0],boxes,3);r=r*(1-m)+i1*m
    return r
