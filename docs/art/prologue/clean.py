import cv2,numpy as np,json
from PIL import Image
rd=lambda p:np.asarray(Image.open(p).convert('RGB')).copy()
def thin(a,rects,k=17,t=9,grow=1):
    c=a.astype('i2');C=((c[...,1]-c[...,0]>20)|(c[...,0]-c[...,2]>14)).astype('u1');C=cv2.morphologyEx(C,cv2.MORPH_OPEN,np.ones((2,2),'u1'));C=cv2.dilate(C,np.ones((7,7),'u1'))
    m=np.zeros(a.shape[:2],'u1')
    for x0,y0,x1,y1 in rects:m[y0:y1,x0:x1]=1
    L=cv2.cvtColor(a,cv2.COLOR_RGB2GRAY);d=cv2.medianBlur(L,k);h=((L.astype('i2')-d)>t).astype('u1')&m;h=cv2.dilate(h,np.ones((2*grow+1,)*2,'u1'))&m&(1-C)
    return cv2.inpaint(a,h,4,cv2.INPAINT_TELEA)
def heal(a,x,y,w,h,dx,dy,f=14):
    m=np.zeros(a.shape[:2],'f4');m[y:y+h,x:x+w]=1;m=cv2.GaussianBlur(m,(0,0),f/2)[...,None];b=np.roll(a,(-dy,-dx),(0,1));return (a*(1-m)+b*m).astype('u1')
def clone(a,sx,sy,w,h,cx,cy):
    p=a[sy:sy+h,sx:sx+w].copy();m=np.zeros((h,w),'u1');cv2.ellipse(m,(w//2,h//2),(w//2-3,h//2-3),0,0,360,255,-1);return cv2.seamlessClone(p,a,m,(cx,cy),cv2.NORMAL_CLONE)
if __name__=='__main__':
    a=rd('gen/roof_b.png')
    f=rd('gen/field_b.png');Image.fromarray(clone(f,560,160,72,72,177,52)).save('gen/field_d.png')
    a=thin(a,[(0,0,352,262),(0,0,138,330),(556,0,735,170),(556,100,625,215),(655,0,740,100),(835,0,930,70),(960,0,1280,275),(955,100,1070,215),(300,130,352,268)],21,7,1)
    a=clone(a,20,150,72,72,218,158);a=clone(a,1150,190,70,70,262,233);a=clone(a,1120,215,150,70,78,287);a=clone(a,1190,190,40,30,318,240)
    m=np.zeros(a.shape[:2],'u1')
    for x0,y0,x1,y1 in[(236,252,254,268),(289,204,300,218),(316,234,332,288),(120,250,130,260)]:m[y0:y1,x0:x1]=1
    a=cv2.inpaint(a,m,5,cv2.INPAINT_TELEA)
    ink=rd('ref/roof_c.png')   # SkyTier's lit windows, the painter's own
    hsv=cv2.cvtColor(ink,cv2.COLOR_RGB2HSV);m=((ink[...,0]>135)&(ink[...,0].astype(int)-ink[...,2]>25)).astype('f4');z=np.zeros_like(m);z[0:345,575:1015]=1;z[:,930:965]=0;m=cv2.GaussianBlur(m*z,(0,0),.6)[...,None];a=np.clip(a+m*np.array([255,196,120])*.85,0,255).astype('u1')
    Image.fromarray(a).save('gen/roof_d.png')
    t=rd('ref/roof_top_ink.png');t=(np.power(t/255.,1/1.2)*255).astype('u1');t[302:512]=a[:210];Image.fromarray(t).save('ref/roof_top.png')
    J=[j for j in json.load(open('gen/j4.json')) if 'roof_top' not in j['out']]
    p="Turn the flat illustrated upper part of this image into the same photorealistic cinematic film still as its lower part, one seamless picture: the night sky above a skyscraper roof, drifting clouds high up, tall slender polished gold spires tapering to needle points, the tallest with a small soft light at its tip, one huge tower of round fluted sea-green glass pipes like an organ, stepped, with sparse small warm lit windows, a thin steel lattice mast. Keep the lower part, the layout and the position, size and shape of every object exactly the same. No rain, no lightning, no moon in the upper part, no people, no text."
    J.insert(1,dict(out='gen/roof_top.png',prompt=p,refs=['ref/roof_top.png'],w=1280,h=512,seed=4));json.dump(J,open('gen/j4.json','w'));print(len(J))
    r=rd('gen/roadblock_b.png');r[58:153,700:892]=0;n=np.random.default_rng(3).normal(0,1.2,(95,192,3));sk=np.linspace(0,1,192)[None,:,None];c0,c1=r[58:153,640:645].astype('f4').mean((0,1))*0+np.array([22,24,30]),rd('gen/roadblock_b.png')[70:150,905:930].astype('f4').mean((0,1));f=(c0*(1-sk)+c1*sk)+n;q=rd('gen/roadblock_b.png');m=np.zeros(q.shape[:2],'f4');m[58:153,704:890]=1;m=cv2.GaussianBlur(m,(0,0),3)[...,None];F=q.astype('f4');F[58:153,700:892]=f;q=(q*(1-m)+F*m).clip(0,255).astype('u1')
    q=thin(q,[(0,0,130,183),(130,0,300,218),(300,0,480,160),(480,0,640,150),(640,0,660,60),(680,0,940,60),(700,60,960,150),(890,150,942,205),(942,0,1280,120),(1010,120,1280,205)],17,4,1);Image.fromarray(q).save('gen/roadblock_d.png')
