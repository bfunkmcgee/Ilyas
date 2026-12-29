# hang.py : what the wind has. Each cloth on a line is cut out of the finished picture and what is behind it filled in, so that the game
# can hang the cloth there again and let it blow (envx/env_pitpics.js, "what the wind has"). The Shelf's flags are the picture's own
# best ten, hung evenly along its own strings.
import numpy as np,cv2
K=2.4
lum=lambda a:a@np.array([.2126,.7152,.0722],'f4')
bl=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
# the cloths by place, roughly outlined (units, from the picture's top left); off: where what is behind it is copied from, else filled in
CLOTH={
'yard':[([(811,235),(820,239.5),(830,242),(839.5,245),(840,250),(838.5,271),(826,267.5),(815,264),(812.5,257)],None),([(841,243),(849,245),(854,245.7),(857.5,252),(857.5,268),(848,266.5),(841,263),(840,254)],None),([(863.5,247),(886,249.5),(897,250),(896.8,286.4),(886,286.8),(862,283.8),(863,268)],(36,0))],
'yard_n':[([(811,234.5),(820,239),(838,244),(840,248),(838.7,270),(825,267),(815,262),(812.5,252)],None),([(841,243),(848,245.5),(855,246),(857.5,252),(857,268),(848,266),(841,262.5),(840.3,254)],None),([(864,247.7),(886,249.5),(897,250),(896.6,286.6),(886,287),(862.3,284.4),(863.5,268)],(36,0))],
'stairs':[([(762,161),(778,161.7),(792,162),(792.5,190),(785,190),(784,187.4),(762,186.3)],(0,27)),([(793,161),(809,161),(810,166),(808.5,178),(797.5,177.6),(795,166)],(0,19)),([(829.5,158),(842,156),(846.6,161),(844,163),(843,174),(831.5,174)],(0,-21)),([(850.5,153.5),(866,151),(873,151.5),(876.5,180),(872,178),(861,177.6),(859.5,186),(857,189),(856.5,177),(850.5,178)],(0,38)),([(880,147),(893,144),(895,149),(893,163),(882,164)],None),([(908.5,133.5),(925,130.5),(929,134),(931,158.6),(921,157),(908.7,160.5)],(24,0))],
'shstair':[([(611.3,197),(635,197.4),(635.6,222),(611.5,221.5)],(26,-4)),([(669.5,193),(681,192),(682.5,213),(677,213),(676,206),(674,213),(669,213)],(-20,5)),([(722.5,184.4),(746,183.4),(747.7,208.8),(722.4,208.4)],(0,28)),([(767,177),(795,173.6),(796.4,200.7),(768,201.6)],(0,30)),([(818,166.5),(826,166),(828,189),(824,189.3),(821.5,176),(819.6,189),(815,188)],(0,26)),([(936.5,135),(952.6,133.5),(953.3,152.7),(940,154.3)],(0,22)),([(954.5,133),(977.6,131),(979.5,157.7),(955,158)],(0,-26)),([(989,127.5),(1004,123),(1005,125),(1004,143.3),(991,143.3)],None),([(1008,122.5),(1030,118),(1032,120),(1033.6,142.6),(1009,143.4)],None)]}
def cloths(a,n):
    """(the picture without its cloths, the cloths: colour, alpha, and where each lies in units)"""
    out=[];b=a.copy();hole=np.zeros(a.shape[:2],'u1');src=[]
    for poly,off in CLOTH[n]:
        P=np.array(poly,'f4')*K;m=8*K;x0,y0=(P.min(0)-m).astype(int);x1,y1=(P.max(0)+m).astype(int);c=(np.clip(a[y0:y1,x0:x1],0,1)*255).astype('u1')[...,::-1].copy();Q=(P-[x0,y0]).astype('i4')
        p=np.zeros(c.shape[:2],'u1');cv2.fillPoly(p,[Q],1);el=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(r*K)*2+1,)*2)
        # sure of what is well inside the outline and well outside it; the edge itself is found
        g=np.full(p.shape,cv2.GC_BGD,'u1');g[cv2.dilate(p,el(1.3))>0]=cv2.GC_PR_BGD;g[p>0]=cv2.GC_PR_FGD;g[cv2.erode(p,el(1.8))>0]=cv2.GC_FGD
        cv2.grabCut(c,g,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK);f=((g==1)|(g==3)).astype('u1');f=cv2.morphologyEx(f,cv2.MORPH_CLOSE,el(.9));k,lb,st,_=cv2.connectedComponentsWithStats(f)
        if k>1:f=(lb==1+st[1:,4].argmax()).astype('u1')
        al=np.clip((bl(f.astype('f4'),.35*K)-.32)/.5,0,1)
        # its colour run out past its edge, so that no rim of what was behind it comes with it
        core=cv2.erode(f,np.ones((3,3),'u1'));w=core.astype('f4')[...,None];q=a[y0:y1,x0:x1];s=bl(q*w,1.6)/(bl(core.astype('f4'),1.6)[...,None]+1e-3);col=np.where(core[...,None]>0,q,s)
        ys,xs=np.where(al>.02);X0,X1,Y0,Y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;out.append((col[Y0:Y1,X0:X1],al[Y0:Y1,X0:X1],(x0+X0)/K,(y0+Y0)/K,(X1-X0)/K,(Y1-Y0)/K))
        h=cv2.dilate(f,el(1.0));hole[y0:y1,x0:x1]|=h;src.append((off,h,x0,y0,x1,y1))
    y0,y1=np.where(hole.any(1))[0][[0,-1]]+[-40,41];x0,x1=np.where(hole.any(0))[0][[0,-1]]+[-40,41]
    t=cv2.inpaint((np.clip(a[y0:y1,x0:x1],0,1)*255+.5).astype('u1'),hole[y0:y1,x0:x1],9,cv2.INPAINT_TELEA).astype('f4')/255
    rg=np.random.default_rng(4);t+=(bl(rg.standard_normal(t.shape[:2]).astype('f4'),1.3)*.03*(lum(t)+.05))[...,None]
    w=bl(hole[y0:y1,x0:x1].astype('f4'),1.2)[...,None];b[y0:y1,x0:x1]=a[y0:y1,x0:x1]*(1-w)+t*w
    for off,h,u0,v0,u1,v1 in src:
        if off:dx,dy=int(off[0]*K),int(off[1]*K);w=bl(h.astype('f4'),1.4)[...,None];b[v0:v1,u0:u1]=b[v0:v1,u0:u1]*(1-w)+a[v0+dy:v1+dy,u0+dx:u1+dx]*w
    return np.clip(b,0,1),out
def relit(spr,a0,a1):
    """the same cloths at another hour: each as much darker and other in colour as the picture is where it hangs"""
    o=[]
    for c,al,x,y,w,h in spr:
        r=[int(v*K) for v in(y-6,y+h+6,x-6,x+w+6)];g=(a1[r[0]:r[1],r[2]:r[3]].mean((0,1))+.004)/(a0[r[0]:r[1],r[2]:r[3]].mean((0,1))+.004);q=c*g;t=np.percentile(q.max(2)[al>.5],96);o.append((np.clip(q*min(1,.76/t),0,1),al,x,y,w,h))   # (white linen is no lamp: at dusk it stays under .76)
    return o
def sheet(spr,pad=3):
    """the cloths side by side on one small picture: colour, alpha, and each one's place on it and in the world"""
    W=sum(s[0].shape[1]+pad for s in spr)+pad;H=max(s[0].shape[0] for s in spr)+2*pad;c=np.zeros((H,W,3),'f4');al=np.zeros((H,W),'f4');at=[];x=pad
    for q,a,X,Y,w,h in spr:
        n,m=q.shape[:2];c[pad:pad+n,x:x+m]=q;al[pad:pad+n,x:x+m]=a;at.append([x,pad,m,n,round(X-150,2),round(Y-90,2),round(w,2),round(h,2)]);x+=m+pad
    return c,al,at
# ---------- the Shelf's strings ----------
STR=[[(284.5,199.5),(296,203.5),(310,206.8),(325,209.1),(338,209.7),(352,208.6),(366,206),(377,202.8),(385,199.8)],[(388.5,199.8),(394,202),(401,204.3),(408,204.9),(415,205),(421,203.6),(426.5,200.5)],
 [(431,199.5),(441,203),(452,205.8),(466,207.8),(481,209.6),(493,209.9),(504,209),(518,206.4),(530,203),(540.5,199.4)],[(543.5,199.8),(550,202.6),(557,204.6),(563,205),(570,203.5),(578,201),(581.5,199.6)],
 [(587,199.2),(597,203),(608,205.8),(620,207.2),(634,207.6),(648,207.4),(662,205.8),(674,203),(684.5,199.8)],[(690,200.5),(698,203.8),(706,205),(716,205),(723,204.6),(730,202.4),(736.5,199)],
 [(740,200),(751,203.8),(764,206.6),(778,209),(792,209.8),(808,209.8),(822,208.8),(836,206),(846,202.8),(854.5,200)],[(860,200.3),(868,203),(875,204.6),(882,205),(889,204.4),(896,202),(901.5,199.6)],
 [(908,199.8),(918,201.6),(930,205),(942,207.4),(956,208.4),(968,208.4),(980,207),(992,203.8),(1001,200.4)],[(1005,200.4),(1011,203.4),(1018,205)]]
POLE=[284.5,387,430.5,542,584,687,738,857.5,904,1003]
GOOD=[(295,204.6,302.6,212.6),(704.8,205.2,715,213.2),(447.6,205.6,457.4,214.8),(431.4,200.8,438.6,210),(718.2,205.4,725.6,211.8),(567.8,204,573.4,212.6),(874.8,205,883.4,211.4),(924.6,204.6,932.6,213.4),(937.6,207.6,946,213.6),(969,208.4,977.6,215.4)]
def flags(a):
    b=a.copy();y,x=np.mgrid[0:a.shape[0],0:a.shape[1]].astype('f4')
    spr=[]
    for x0,y0,x1,y1 in GOOD:      # a flag: the triangle of its cloth, brought to one size
        s=6;w,h=7.6,9.2;P=np.array([[x0+.5,y0+.3],[x1-.5,y0+.3],[(x0+x1)/2,y1-.4]],'f4')*K;R=np.array([[.6,.6],[w-.6,.6],[w/2,h-.5]],'f4')*s;M=cv2.getAffineTransform(P,R);q=cv2.warpAffine(a,M,(int(w*s),int(h*s)),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
        T=np.zeros(q.shape[:2],'f4');T=cv2.fillConvexPoly(np.zeros(q.shape[:2],'u1'),(np.array([[.5,.4],[w-.5,.4],[w/2,h-.3]])*s).astype('i4'),255,cv2.LINE_AA).astype('f4')/255;core=cv2.erode((T>.5).astype('u1'),np.ones((9,9),'u1')).astype('f4');md=(q*core[...,None]).sum((0,1))/core.sum()
        v=np.linspace(0,1,q.shape[0])[:,None,None];u=np.linspace(-1,1,q.shape[1])[None,:,None];d=np.clip(np.abs(q-md).sum(2)/.5,0,1)[...,None];q=q*(1-d)+md*d;q=q*(1.1-.22*v+.10*u);spr.append((np.clip(q,0,1),T))
    # the band the old flags hang in, filled from the cloth over the string and under them, column by column
    for S in STR:
        S=np.array(S);X=np.arange(int((S[0,0]-1)*K),int((S[-1,0]+1)*K));ys=np.interp(X/K,S[:,0],S[:,1])
        for X_,y_ in zip(X,ys):
            if min(abs(X_/K-p) for p in POLE)<2.6:continue
            y0,y1=(y_+.9)*K,min(y_+10.6,218.6)*K;i=np.arange(int(y0),int(y1)+1);t=(i-y0)/(y1-y0);lo=a[int(y1)+1:int(y1)+4,X_].mean(0);up=a[int((y_-3.4)*K):int((y_-1.6)*K),X_].mean(0);
            if np.abs(lo-up).sum()>.42:up=lo      # (another cloth, or the dark between two stalls, begins there)
            b[i,X_]=up*(1-t)[:,None]+lo*t[:,None]
    for S in STR:
        S=np.array(S);x0,x1=int((S[0,0]-1)*K),int((S[-1,0]+1)*K);y0,y1=int((S[:,1].min())*K),int(220*K);q=b[y0:y1,x0:x1];n=(np.abs(q-a[y0:y1,x0:x1]).sum(2)>1e-4).astype('f4');g=cv2.blur(q,(9,3));rg=np.random.default_rng(int(x0));g=g*(1+bl(rg.standard_normal(q.shape[:2]).astype('f4'),1.1)[...,None]*.09);b[y0:y1,x0:x1]=q*(1-n[...,None])+g*n[...,None]
    at=[]
    for i,S in enumerate(STR):
        S=np.array(S);L=S[-1,0]-S[0,0];n=max(2,int(round(L/9.6)))
        for k in range(n):x_=S[0,0]+L*(k+.5)/n;at.append([round(x_-150,1),round(float(np.interp(x_,S[:,0],S[:,1]))-90+.4,1),(k*3+i*4+(k*k)%3)%len(spr)])
    return np.clip(b,0,1),spr,at

import pickle
def store(n,spr):pickle.dump(spr,open(f'/home/claude/work/gen/{n}_spr.pkl','wb'))
def load(n):return pickle.load(open(f'/home/claude/work/gen/{n}_spr.pkl','rb'))
def lanewash(k=.8):
    """the line over the alley beside the bar: three of the Lane stair's own, on a string from the chit house to the bar's corner"""
    S=load('stairs');A,B,sag=(284,175),(356,171),6;o=[]
    for i,x in((2,299),(4,317.5),(1,336)):
        c,al,_,_,w,h=S[i];u=(x-A[0])/(B[0]-A[0]);y=A[1]+(B[1]-A[1])*u+4*sag*u*(1-u);o.append((np.clip(c*k,0,1),al,x-w/2,y,w,h))
    return o,[[A[0]-150,A[1]-90,B[0]-150,B[1]-90,sag]]
def board(a,ink,r,k=.72,seed=3):
    """an enamelled board the making left out, the drawing's own, whole, in the light of the wall it hangs on"""
    x0,y0,x1,y1=[int(v*K) for v in r];q=ink[y0:y1,x0:x1].copy();p=a[y0:y1,x0:x1];lp=bl(lum(p),30)[...,None];g=np.random.default_rng(seed);n=bl(g.standard_normal(q.shape[:2]).astype('f4'),1.0)*1.2+bl(g.standard_normal(q.shape[:2]).astype('f4'),9)*6
    h,w=q.shape[:2];e=np.minimum.reduce([np.arange(w)[None].repeat(h,0),np.arange(w)[::-1][None].repeat(h,0),np.arange(h)[:,None].repeat(w,1),np.arange(h)[::-1][:,None].repeat(w,1)]).astype('f4')/K
    q=q*k*(.6+.4*lp/lp.mean())*(1+.10*np.clip(n,-1.5,1.5))[...,None]*(.72+.28*np.clip(e/1.6,0,1))[...,None];m=np.clip(e*K/1.2,0,1)[...,None]
    s=np.zeros(a.shape[:2],'f4');s[y0+4:y1+7,x0+3:x1+5]=1;s=bl(s,3)[...,None];a=a*(1-.45*s);a[y0:y1,x0:x1]=a[y0:y1,x0:x1]*(1-m)+np.clip(q,0,1)*m;return a
