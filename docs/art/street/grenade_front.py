# the front after the grenade, as the dining room shows it from inside: the doors blown in, the glass starred and holed, the curtains singed, the lamps in
# the room still lit. No fire but what the game burns on the threshold (on the plate, 3 pixels a unit). The house on fire is blown_front.py's.
import cv2,numpy as np
from lama import lama
P=3.0;X0,Y0,BASE=-150,-330,289;SB=3.5;DCX=278;K=P/SB
C=np.load('plate.npy');H,W=C.shape[:2];ux=lambda p:(DCX+(p-1287)/SB-X0)*P;uy=lambda p:(BASE-(1108-p)/SB-Y0)*P;yy,xx=np.mgrid[0:H,0:W].astype(np.float32);q=np.random.default_rng(31)
def fbm(w,h,sx,sy,o=6,seed=1,g=.55):
    r=np.random.default_rng(seed);out=np.zeros((h,w),np.float32);a=1
    for i in range(o):
        n=r.normal(size=(max(4,int(h/sy)+3),max(4,int(w/sx)+3))).astype(np.float32);out+=a*cv2.resize(n,(w,h),interpolation=cv2.INTER_CUBIC);a*=g;sx=max(1,sx/2);sy=max(1,sy/2)
    return (out-out.mean())/out.std()
nz=fbm(W,H,40,40,6,77);nf=fbm(W,H,8,8,4,78);O=C.copy();GLASS=np.array([.92,.93,.84],np.float32)
def line(m,p,e,a,w=1):cv2.line(m,tuple(int(round(v*8)) for v in p),tuple(int(round(v*8)) for v in e),float(a),w,cv2.LINE_AA,3)
# ---- the windows, pane by pane
for x0,x1,cols,side in ((719,1026,(722,793,872,950,1024),1),(1544,1851,(1547,1617,1697,1774,1849),-1)):
    rows=(712,793,872,955);L=np.zeros((H,W),np.float32);hole=np.zeros((H,W),np.float32);rem=np.zeros((H,W),np.float32)
    for r in range(3):
        for c in range(4):
            near=(c if side>0 else 3-c)/3;a,b,t,d=ux(cols[c])+2.5,ux(cols[c+1])-2.5,uy(rows[r])+2.5,uy(rows[r+1])-2.5;z=q.random();gone=z<.16+.42*near
            if gone:
                # a pane knocked out: teeth of glass left in its putty
                cv2.rectangle(hole,(int(a),int(t)),(int(b),int(d)),1,-1);per=[(a,t,b,t),(b,t,b,d),(b,d,a,d),(a,d,a,t)];mid=np.array([(a+b)/2,(t+d)/2])
                for (p0,p1,p2,p3) in per:
                    u=0.
                    while u<1:
                        s=q.uniform(.10,.30);v=min(1,u+s)
                        if q.random()<.72:
                            A=np.array([p0+(p2-p0)*u,p1+(p3-p1)*u]);B=np.array([p0+(p2-p0)*v,p1+(p3-p1)*v]);D=mid-(A+B)/2;D/=np.linalg.norm(D)+1e-6;tip=(A+B)/2+D*q.uniform(5,22)+q.normal(0,3,2);cv2.fillPoly(rem,[np.int32([A,B,tip])],float(q.uniform(.5,1)),cv2.LINE_AA);line(L,A,tip,q.uniform(.45,.95));line(L,tip,B,q.uniform(.25,.7))
                        u=v
            elif z<.93:
                # starred: lines out from where a splinter struck, short ones across between them
                o=np.array([q.uniform(a+8,b-8),q.uniform(t+8,d-8)]);n=int(q.integers(6,11));an=np.sort(q.uniform(0,2*np.pi,n));P_=[]
                for th in an:
                    p=o.copy();pts=[p.copy()];ln=q.uniform(.5,1.1)*70
                    for _ in range(6):
                        p=p+np.array([np.cos(th),np.sin(th)])*ln/6+q.normal(0,1.6,2);p2=np.array([np.clip(p[0],a,b),np.clip(p[1],t,d)]);line(L,pts[-1],p2,q.uniform(.3,.85));pts.append(p2);
                        if (p2!=p).any():break
                    P_.append(pts)
                for i in range(n):
                    A,B=P_[i],P_[(i+1)%n]
                    for k in (1,3):
                        if len(A)>k and len(B)>k and q.random()<.6:line(L,A[k],B[k],q.uniform(.2,.6))
                if q.random()<.5:cv2.circle(hole,(int(o[0]),int(o[1])),int(q.integers(3,7)),1,-1)
    # through a hole the room is plainer and a little darker; the glass left has caught the soot and the light
    hb=cv2.GaussianBlur(hole,(0,0),.7)[...,None]*(1-np.clip(rem,0,1))[...,None];O=O*(1-hb*.30)
    m=((xx>ux(x0))&(xx<ux(x1))&(yy>uy(709))&(yy<uy(957))).astype(np.float32);dust=np.clip(.10+.07*nz,0,.3)*m*(1-hole);O=O*(1-dust[...,None])+dust[...,None]*np.array([.20,.24,.28],np.float32)
    O=O+rem[...,None]*np.array([.075,.085,.085],np.float32);Lm=(L*m)[...,None];O=O*(1-Lm*.55)+GLASS*Lm*.62
    # the curtains' hems and the tables by the door, singed
    f=(xx-ux(x0))/(ux(x1)-ux(x0));sd=f if side>0 else 1-f;hh=(yy-uy(709))/(uy(957)-uy(709));s=np.clip((hh*1.1+sd*.55+nz*.10+nf*.03-1.22)*7,0,1)*m;edge=np.exp(-((s-.35)/.22)**2)*m*np.clip(nf*.6+.1,0,1)
    O=O*(1-.80*s[...,None])+edge[...,None]*np.array([.02,.15,.50],np.float32)*.55
    # the light over it: cracks run out along the panes of the fan
    F=np.zeros((H,W),np.float32);cx,cy=(ux(x0)+ux(x1))/2,uy(612)
    for _ in range(9):
        th=q.uniform(np.pi*1.06,np.pi*1.94);r0,r1=q.uniform(.25,.5)*150*K,q.uniform(.7,.98)*150*K;p=np.array([cx+np.cos(th)*r0,cy+np.sin(th)*r0])
        for t_ in np.linspace(r0,r1,6)[1:]:e=np.array([cx+np.cos(th)*t_,cy+np.sin(th)*t_])+q.normal(0,2.2,2);line(F,p,e,q.uniform(.2,.6));p=e
    O=O*(1-F[...,None]*.4)+GLASS*F[...,None]*.38
# ---- the doorway: the doors, their fan and their frame gone; the red room through it, its lamps on in the dust
dx0,dx1,yt,ys,yb=1158,1417,524,645,1107;m=np.zeros((H,W),np.uint8);cv2.rectangle(m,(int(ux(dx0)),int(uy(ys))),(int(ux(dx1)),H),255,-1);cv2.ellipse(m,(int((ux(dx0)+ux(dx1))/2),int(uy(ys))),(int((dx1-dx0)/2*K),int((ys-yt)*K)),0,180,360,255,-1)
a,b,t=int(ux(dx0))-4,int(ux(dx1))+5,int(uy(yt))-4;h,w=H-t,b-a
s0,s1,r0,r1=int(ux(724)),int(ux(1022)),int(uy(634)),int(uy(950));R=(np.clip(C[r0:r1,s0:s1],0,1)*255).astype(np.uint8);bm=np.zeros(R.shape[:2],np.uint8)
for v in (793,872,950):cv2.rectangle(bm,(int(ux(v)-s0-5),0),(int(ux(v)-s0+5),R.shape[0]),255,-1)
for v in (690,709,793,872):cv2.rectangle(bm,(0,int(uy(v)-r0-5)),(R.shape[1],int(uy(v)-r0+5)),255,-1)
R=lama(R,bm).astype(np.float32)/255;cv2.imwrite('room.png',(R*255).astype(np.uint8))
rh=int(h*.80);room=np.zeros((h,w,3),np.float32);k=cv2.resize(R,(w,int(w*R.shape[0]/R.shape[1]*1.0)),interpolation=cv2.INTER_CUBIC);kh=k.shape[0];y0=int(h*.26);dam=k[int(kh*.52):int(kh*.72)];wall=np.vstack([dam,dam[::-1]]*6)[:h]
room[:]=cv2.GaussianBlur(wall,(0,0),1.2)*.42;room[y0:y0+kh]=k*.80;
for e in range(26):al=e/26;room[y0+e]=wall[y0+e]*.42*(1-al)+k[e]*.80*al
yb_=y0+kh;fl=np.arange(h-yb_,dtype=np.float32)[:,None,None]/max(1,h-yb_);room[yb_:]=np.array([.035,.055,.10],np.float32)*(1.1-.5*fl)+np.array([.03,.06,.16],np.float32)*np.exp(-((np.arange(w)-w/2)/(w*.3))**2)[None,:,None]*(1-fl)
Y=np.arange(h,dtype=np.float32)[:,None]/h;Xq=np.arange(w,dtype=np.float32)[None,:]/w;nq=fbm(w,h,70,60,5,91);room*=(1-.45*np.exp(-Y*5))[...,None]
for e in range(34):room[yb_-17+e]=cv2.addWeighted(room[yb_-18],1-(e+1)/34,room[min(h-1,yb_+18)],(e+1)/34,0)
haze=np.clip(.26+.16*nq+.18*Y,0,.75)[...,None];room=room*(1-haze)+haze*np.array([.115,.165,.235],np.float32)
# what stands and lies in the way: a table over, the right leaf flat on the floor inside, the left hanging inward from its top hinge
s=np.zeros((h,w),np.float32);cv2.fillPoly(s,[np.int32([(w*.36,h*.93),(w*.92,h*.90),(w*.99,h*.955),(w*.40,h*.985)])],1,cv2.LINE_AA);
for (p,e) in (((.62,.80),(.80,.90)),((.78,.79),(.66,.91)),((.60,.86),(.84,.84)),((.80,.90),(.86,.80))):cv2.line(s,(int(w*p[0]),int(h*p[1])),(int(w*e[0]),int(h*e[1])),1,4,cv2.LINE_AA)
s=cv2.GaussianBlur(s,(0,0),1.0)[...,None];room=room*(1-.72*s)+s*np.array([.012,.02,.035],np.float32)
lf=np.clip(C[int(uy(645)):int(uy(1106)),int(ux(1170)):int(ux(1284))],0,1);lh,lw=lf.shape[:2];src=np.float32([[0,0],[lw,0],[lw,lh],[0,lh]]);oy=int(uy(645))-t;dst=np.float32([[3,oy+2],[w*.235,oy+30],[w*.185,oy+lh-34],[-6,oy+lh-3]]);M=cv2.getPerspectiveTransform(src,dst);leaf=cv2.warpPerspective(lf,M,(w,h),flags=cv2.INTER_AREA);lm=cv2.warpPerspective(np.ones((lh,lw),np.float32),M,(w,h));br=(nz[t:H,a:b]*.35+Xq*3.2-.35+np.abs(Y-.62)*-.9)<.42;lm=cv2.GaussianBlur(lm*br,(0,0),.7)[...,None];room=room*(1-lm)+leaf*np.array([.50,.52,.56],np.float32)*lm
mm=(m[t:H,a:b]>0).astype(np.float32);mm=cv2.GaussianBlur(mm,(0,0),.7)[...,None];T=O[t:H,a:b];T[:]=T*(1-mm)+room*mm
# splinters: raw wood standing in from the jambs and down from the arch
cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(cs,key=len)[:,0].astype(np.float32);cen=np.array([(ux(dx0)+ux(dx1))/2,uy(820)]);i=0;WD=np.zeros((H,W,3),np.float32);WA=np.zeros((H,W),np.float32)
while i<len(c)-8:
    n=int(q.integers(3,26) if q.random()<.7 else q.integers(3,8));p,e=c[i],c[min(i+n,len(c)-1)]
    if p[1]<H-12 and e[1]<H-12 and q.random()<.62:
        d=np.array([cen[0]-p[0],(cen[1]-p[1])*(.25 if p[1]>uy(645) else 1)]);d/=np.linalg.norm(d)+1e-6;tip=(p+e)/2+d*(q.uniform(4,15) if q.random()<.72 else q.uniform(18,44))+q.normal(0,7,2);sh=q.uniform(.35,1);col=np.array([.10,.20,.36])*sh;tri=np.int32([p-d*4,e-d*4,tip]);cv2.fillPoly(WD,[tri],tuple(float(v) for v in col),cv2.LINE_AA);cv2.fillPoly(WA,[tri],1,cv2.LINE_AA);cv2.line(WD,tuple(int(v) for v in p),tuple(int(v) for v in tip),tuple(float(v) for v in np.array([.22,.42,.66])*sh),1,cv2.LINE_AA)
    i+=n
O=O*(1-WA[...,None])+WD*np.clip(WA[...,None],0,1)
# soot: from the doorway up the arch and a breath of it on the board; the two lamps nearest broken
S=np.zeros((H,W),np.float32)
for cx,top,wd,k_,rise in ((1287,545,150,.80,200),(985,700,60,.34,150),(1586,700,60,.34,150)):
    u=(uy(top)+30-yy)/(rise*K);w_=wd*K*(1+.5*np.clip(u,0,2));g=np.exp(-((xx-ux(cx)+nz*9)/w_)**2*1.4)*np.where(u>0,np.exp(-u*1.4),np.exp(-(-u*rise*K/(210*K))**2*1.7));S=1-(1-S)*(1-np.clip(k_*g*(.84+.28*nz),0,1))
S*=1-cv2.GaussianBlur((m>0).astype(np.float32),(0,0),3);O=O*(1-np.clip(S,0,.82)[...,None]*np.array([.84,.86,.88],np.float32))
for lx,ly,r in ((1132,797,34),(1441,797,34),(1505,748,40)):O*=(1-.84*np.exp(-(((xx-ux(lx))/(r*K))**2+((yy-uy(ly))/(r*1.35*K))**2)**1.5))[...,None]
O=np.clip(O,0,1).astype(np.float32);np.save('plate_grenade.npy',O);a,b,t=int((60-X0)*P),int((500-X0)*P),int((40-Y0)*P);cv2.imwrite('grenade.png',(O[t:,a:b]*255).astype(np.uint8))
