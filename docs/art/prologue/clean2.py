import cv2,numpy as np,os,shutil,sys
from PIL import Image
rd=lambda p:np.asarray(Image.open(p).convert('RGB')).copy()
def keep(n):
    if not os.path.exists(f'gen/{n}_raw.png'):shutil.copy(f'gen/{n}.png',f'gen/{n}_raw.png')
    return rd(f'gen/{n}_raw.png')
if 'shK' in sys.argv:
    a=keep('shK');r=rd('ref/shK.png');x0,y0,x1,y1=755,25,910,160;q=a[y0:y1,x0:x1].astype('i2');m=((q[...,2]-q[...,0])>-12)&(np.abs(q-122).max(2)>16);z=np.zeros_like(m);z[46:92,30:128]=1;m=(m&z).astype('u1');m=cv2.dilate(m,np.ones((5,5),'u1'));b=cv2.inpaint(a[y0:y1,x0:x1],m,5,cv2.INPAINT_TELEA)
    R=r[y0:y1,x0:x1].astype('i2');l=cv2.GaussianBlur((((R[...,2]-R[...,0])>8)&(R.max(2)<150)).astype('f4'),(0,0),.7)[...,None];t=b.astype('f4')/255;t=t*(1-l*.85)+np.array([.2,.26,.44])*(t.mean(2,keepdims=True)*1.7)*l*.85;a[y0:y1,x0:x1]=(t.clip(0,1)*255).astype('u1');Image.fromarray(a).save('gen/shK.png')
if 'platform' in sys.argv:
    a=keep('platform_c').astype('f4');d=rd('gen/deep_c.png').astype('f4');m=np.zeros(a.shape[:2],'f4');m[285:416,0:222]=1;m=cv2.GaussianBlur(m,(0,0),7)[...,None];a=a*(1-m)+d*m
    # the roundel over the platform: the Sareths' cup, the game's own
    R=rd('ref/platform_l.png').astype('f4');yy,xx=np.mgrid[0:640,0:1280];c=((xx-659)**2+(yy-168)**2)**.5;m=np.clip((33-c)/3,0,1)[...,None];R=np.vstack([R[:640]]);a=a*(1-m)+np.clip(R*.8,0,255)*m;Image.fromarray(a.clip(0,255).astype('u1')).save('gen/platform_c.png')
