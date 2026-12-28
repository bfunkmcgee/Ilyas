# the front after the grenade: glass and doors gone, the room on fire behind, soot up the wall (on the plate, 3 pixels a unit)
import cv2,numpy as np
P=3.0;X0,Y0,BASE=-150,-330,289;SB=3.5;DCX=278
C=np.load('plate.npy');H,W=C.shape[:2]
ux=lambda p:(DCX+(p-1287)/SB-X0)*P;uy=lambda p:(BASE-(1108-p)/SB-Y0)*P;K=P/SB
def fbm(w,h,sx,sy,o=6,seed=1,g=.55):
    q=np.random.default_rng(seed);out=np.zeros((h,w),np.float32);a=1
    for i in range(o):
        n=q.normal(size=(max(4,int(h/sy)+3),max(4,int(w/sx)+3))).astype(np.float32);out+=a*cv2.resize(n,(w,h),interpolation=cv2.INTER_CUBIC);a*=g;sx=max(1,sx/2);sy=max(1,sy/2)
    return (out-out.mean())/out.std()
yy,xx=np.mgrid[0:H,0:W].astype(np.float32);q=np.random.default_rng(12)
def ramp(v,st):return np.stack([np.interp(v,[a for a,_ in st],[c[i] for _,c in st]) for i in range(3)],-1).astype(np.float32)
FIRE=[(0,(.006,.007,.012)),(.18,(.012,.022,.075)),(.38,(.015,.075,.36)),(.58,(.02,.22,.80)),(.78,(.12,.52,1.0)),(1,(.55,.86,1.0))]
def fire(x0,y0,x1,y1,hf,seed):
    "tongues standing on y1, hf high"
    w,h=int(x1-x0),int(y1-y0);n=fbm(w,h,46,120,6,seed);n2=fbm(w,h,150,70,3,seed+9);u=(np.arange(h)[::-1]/hf)[:,None];v=1.02-u+.34*n*np.clip(u*1.6+.25,0,1)+.22*n2;v=np.clip(v,0,1)**1.25
    room=.10+.16*np.exp(-u*.9)+.05*n2;global BED;BED=np.clip(room*.86+.20*np.exp(-u*5.5)*(1+.3*n),0,.46);return np.maximum(v,np.clip(room,0,.30))
Kp=dict(s=np.zeros((H,W),np.float32),i=np.zeros_like(C));O=C.copy();holes=np.zeros((H,W),np.float32);INT=np.zeros_like(C)
def opening(kind,x0,x1,ytop,yspr,ybot,seed):
    m=np.zeros((H,W),np.uint8);cv2.rectangle(m,(int(ux(x0)),int(uy(yspr))),(int(ux(x1)),int(uy(ybot))),255,-1);c=((ux(x0)+ux(x1))/2,uy(yspr));cv2.ellipse(m,(int(c[0]),int(c[1])),(int((x1-x0)/2*K),int((yspr-ytop)*K)),0,180,360,255,-1)
    a,b,t,d=int(ux(x0))-2,int(ux(x1))+3,int(uy(ytop))-2,int(uy(ybot))+2;v=fire(a,t,b,d,(d-t)*(.60 if kind=='win' else .27),seed);im=ramp(v,FIRE)
    # what is left of the tables and chairs, black against it
    h,w=v.shape;s=np.zeros((h,w),np.float32);r=np.random.default_rng(seed)
    for _ in range(3 if kind=='win' else 2):
        cx,l,an=r.uniform(.1,.9)*w,r.uniform(.14,.30)*w,r.uniform(-.7,.7);cy=h-r.uniform(4,20)
        for k in range(4):
            aa=an+k*1.35;p=(int(cx),int(cy));e=(int(cx+l*.8*np.cos(aa)),int(cy-abs(l*.8*np.sin(aa))));cv2.line(s,p,e,1,int(r.integers(3,6)),cv2.LINE_AA)
        cv2.ellipse(s,(int(cx),int(cy)),(int(l*.55),int(5)),float(np.degrees(an)*.5),0,360,1,-1,cv2.LINE_AA)
    s=cv2.GaussianBlur(s,(0,0),1.6);im=im*(1-.80*s[...,None]);INT[t:d,a:b]=im;Kp['s'][t:d,a:b]=s;Kp['i'][t:d,a:b]=ramp(BED,FIRE);mm=(m>0).astype(np.float32);return mm,(a,b,t,d),c
def shards(m,box,n,seed):
    a,b,t,d=box;r=np.random.default_rng(seed);cs,_=cv2.findContours((m>0).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(cs,key=len)[:,0].astype(np.float32);mid=np.array([(a+b)/2,(t+d)/2],np.float32)
    g=np.zeros((H,W),np.float32);ed=np.zeros((H,W),np.float32)
    for _ in range(n):
        i=int(r.integers(len(c)));j=(i+int(r.integers(8,34)))%len(c);p,q_=c[i],c[j];dr=mid-(p+q_)/2;dr/=np.linalg.norm(dr)+1e-6;tip=(p+q_)/2+dr*r.uniform(8,46)+r.normal(0,7,2);T=np.int32([p,q_,tip]);cv2.fillPoly(g,[T],float(r.uniform(.25,.6)),cv2.LINE_AA);cv2.line(ed,tuple(int(v) for v in p),tuple(int(v) for v in tip),float(r.uniform(.3,1)),1,cv2.LINE_AA)
    return g*m,ed*m
nz=fbm(W,H,40,40,6,77);nf=fbm(W,H,9,9,4,78)
allm=np.zeros((H,W),np.float32);keepall=np.zeros((H,W),np.float32);G=np.zeros((H,W),np.float32);ED=np.zeros((H,W),np.float32);em=np.zeros((H,W),np.float32)
for kind,x0,x1,yt,ys,yb,sd,side in (('win',719,1026,462,612,957,5,1),('win',1544,1851,462,612,957,6,-1),('door',1168,1407,530,645,1106,7,0)):
    m,box,c=opening(kind,x0,x1,yt,ys,yb,sd);a,b,t,d=box;allm=np.maximum(allm,m)
    if kind=='win':
        # what the frame keeps: the fan over the light, most of it; bars broken short; the curtains in rags, their ends alight
        f=(xx-a)/(b-a);hh=(yy-t)/(d-t);sidek=np.where(side>0,f,1-f)              # 1: next to the door, worst hit
        fan=(yy<uy(612))*(nz*.55+(1-sidek)*1.3-.35>0)
        bars=np.zeros((H,W),np.float32)
        for bx in (793,872,950) if x0<1000 else (1617,1697,1774):bars=np.maximum(bars,(np.abs(xx-ux(bx))<4)*1.0)
        for by in (709,793,872):bars=np.maximum(bars,(np.abs(yy-uy(by))<3.4)*1.0)
        bars*=(yy>=uy(612))*(nz*.5+np.minimum(f,1-f)*-3.4+np.minimum(hh*.6,1-hh)*-1.0+1.05>0)
        cur=np.maximum(np.clip(1-f/.30,0,1),np.clip((f-.70)/.30,0,1))*(yy>uy(628));ct=cur*1.5-hh*.62-sidek*.22+nz*.17+nf*.05;ck=np.clip((ct-.02)*14,0,1)*(yy>uy(628))
        lip=np.exp(-((ct-.055)/.050)**2)*(cur>0)*(yy>uy(628))*np.clip(nf*.55+nz*.5+.15,0,1);em=np.maximum(em,lip*m)
        keep=np.maximum(np.maximum(fan,bars),ck*.96)*m
    else:
        # splinters of the doors left on their hinges
        f=(xx-a)/(b-a);e=np.minimum(f,1-f);keep=((e<.055+.05*np.clip(nz,-1,1.6)+.03*nf)*1.0)*m*(yy>uy(700))
    keepall=np.maximum(keepall,cv2.GaussianBlur(keep.astype(np.float32),(0,0),.8))
    g,ed=shards(m,box,34 if kind=='win' else 10,sd*3);G=np.maximum(G,g);ED=np.maximum(ED,ed)
char=np.clip(.40+.10*nz,.12,.7)[...,None]*np.array([.7,.82,1.0],np.float32)
glow=cv2.GaussianBlur(INT*allm[...,None],(0,0),16)
fc=np.zeros_like(C);fa=np.zeros((H,W,1),np.float32)
def over(col,a):
    global fc,fa
    a=np.clip(a,0,1)[...,None]*allm[...,None];fc=fc*(1-a)+np.asarray(col,np.float32)*a;fa=fa*(1-a)+a
over(np.array([.004,.005,.008]),.82*Kp['s']);over(np.clip(C*char*1.15,0,1),keepall);over(np.array([.10,.16,.24]),.24*G);over(np.array([.40,.66,.90]),ED*.62);over(np.array([.05,.42,1.0]),em*.9)
inside=Kp['i']*(1-fa)+fc
# soot: a fan over each hole and up the wall, thickest at the hole
S=np.zeros((H,W),np.float32)
for cx,top,wd,k,rise in ((872,462,170,.80,200),(1697,462,170,.80,200),(1287,520,170,1.0,290)):
    u=(uy(top)+60-yy)/(rise*K);w=wd*K*(1+.55*np.clip(u,0,2));s=np.exp(-((xx-ux(cx)+nz*9)/w)**2*1.3)*np.where(u>0,np.exp(-u*1.15),np.exp(-(-u*rise*K/ (190*K))**2*1.6));S=1-(1-S)*(1-np.clip(k*s*(.86+.26*nz),0,1))
S=np.clip(S,0,.9)[...,None]
O=C*(1-S*np.array([.86,.88,.90],np.float32))
# the lamps the blast reached: their glass black
for lx,ly,r in ((1057,748,40),(1505,748,40),(1132,797,34),(1441,797,34)):
    d=np.exp(-(((xx-ux(lx))/(r*K))**2+((yy-uy(ly))/(r*1.35*K))**2)**1.5);O*=(1-.86*d)[...,None]
O=O+O*np.clip(glow*7,0,3)+glow*np.array([.03,.05,.07],np.float32)
O=O*(1-allm[...,None])+inside*allm[...,None]
O=np.clip(O,0,1).astype(np.float32);np.save('plate_blown.npy',O);a,b,t,d=int((60-X0)*P),int((500-X0)*P),int((-40-Y0)*P),H
cv2.imwrite('blown.png',(O[t:d,a:b]*255).astype(np.uint8))

np.savez_compressed('blown_front.npz',c=np.where(fa>1e-3,fc/np.maximum(fa,1e-3),0).astype(np.float32),a=fa[...,0].astype(np.float32))
