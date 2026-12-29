# pack.py [place ...] : the pictures made ready for the game: sharpened to 2.4 px a unit, cleaned, graded, the floor's lines the game's own,
# cut into what the game asks for, and written as envx/art_<place>.js
import sys,os,json,base64,io
import numpy as np,cv2
from PIL import Image
W='/home/claude/work/';G='/home/claude/ilyas/envx/'
K=2.4
def rd(p):return np.asarray(Image.open(W+p).convert('RGB')).astype('f4')/255
def up(n,w,h):
    f=W+f'gen/{n}_u.png'
    if not os.path.exists(f) or os.path.getmtime(f)<os.path.getmtime(W+f'gen/{n}.png'):
        sys.path.insert(0,W);import up as U;U.up(Image.open(W+f'gen/{n}.png'),w,h).save(f)
    im=Image.open(f)
    if im.size!=(w,h):im=im.resize((w,h),Image.LANCZOS)
    return np.asarray(im.convert('RGB')).astype('f4')/255
lum=lambda a:a@np.array([.2126,.7152,.0722],'f4')
bl=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
def curve(a,gain=1,lift=0,gam=1,sat=1,tint=(1,1,1)):
    a=np.clip(a*gain,0,None)**(1/gam)+lift;l=lum(a)[...,None];a=(l+(a-l)*sat)*np.array(tint,'f4');return a/(1+np.maximum(a-.75,0)*.6)
def webp(a,q=82,alpha=None):
    a=(np.clip(a,0,1)*255+.5).astype('u1');im=Image.fromarray(a) if alpha is None else Image.fromarray(np.dstack([a,(np.clip(alpha,0,1)*255+.5).astype('u1')]))
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6);return b.getvalue()
def write(k,src,at,spr=None,head=''):
    o={'src':{n:'data:image/webp;base64,'+base64.b64encode(b).decode() for n,b in src.items()},'at':at}
    if spr:o['spr']=spr
    open(G+f'art_{k}.js','w').write(f'// ===== ART {k.upper()} =====\n// {head} Made by the scripts in docs/art/prologue, not by hand.\nEnvLook.ART=EnvLook.ART||{{}};\nEnvLook.ART.{k}={json.dumps(o,separators=(",",":"))};\n')
    print(k,{n:len(b)//1024 for n,b in src.items()},'KB')
def lines(ref,s=9,p=1.0):
    """the painter's own floor as light over its own softness: its joints and its grain, without its light"""
    return np.clip((lum(ref)+.02)/(bl(lum(ref),s*K)+.02),.25,1.8)[...,None]**p
def calm(a,k=5):
    """the made floor without its own thin dark joints (they wander), its light and its wet kept"""
    n=int(k*K)|1;e=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n));return bl(cv2.morphologyEx(a.astype('f4'),cv2.MORPH_CLOSE,e),1.2)
def heal(a,x,y,w,h,dx,dy,f=30):
    """a box of the picture covered from beside it (all in picture's own pixels before the sharpening: 1 px a unit)"""
    x,y,w,h,dx,dy,f=[int(v*K) for v in(x,y,w,h,dx,dy,f)];m=np.zeros(a.shape[:2],'f4');m[max(0,y):y+h,max(0,x):x+w]=1;m=bl(m,f/3)[...,None];b=np.roll(a,(-dy,-dx),(0,1));return a*(1-m)+b*m
def floor_low(a,ref2,yb,p=1.0,fade=.55,s=9):
    """the floor on down past the picture (y 550 to 870): its own light turned over at the foot, the painter's lines"""
    H=int(320*K);f=calm(a,5);n=f.shape[0]-int(yb*K)-8;m=f[::-1][:n];t=np.concatenate([m,m[::-1],m])[:H];t=bl(t,16);r=lines(ref2,s,p)[int(640*K):int(640*K)+H];g=np.linspace(1,fade,H)[:,None,None];return t*r*g
def ink(ref2):return rd(f'ref/{ref2}_2.png')
def band(a,y0=310,y1=560,x0=150,x1=1130):return float(lum(a[int(y0*K):int(y1*K),int(x0*K):int(x1*K)]).mean())
def shade_up(a,amt,y0=None,y1=None,at=.11,f=50):
    """the shadows opened, the lights left where they are: what is dark over some 10 units is taken up by so much (between two heights, in units)"""
    L=bl(lum(a),10*K);g=1+amt*np.exp(-(L/at)**2)
    if y0 is not None:y=np.arange(a.shape[0])/K;w=np.clip((y-y0)/f,0,1)*np.clip((y1-y)/f,0,1);g=1+(g-1)*w[:,None]
    return a*g[...,None]
def cloud(a,amt=.013,seed=3,k=K,wide=3.2):
    """what is one smooth tone (a sky, a haze) given the unevenness that air has: soft streaks of some 8 to 60 units, lying as cloud lies, only where there is nothing else"""
    h,w=a.shape[:2];R=np.random.default_rng(seed);n=np.zeros((h,w),'f4')
    for s,q in((5,1.0),(11,.9),(26,.8)):
        z=cv2.GaussianBlur(R.standard_normal((h,w)).astype('f4'),(0,0),s*k*.36*wide,sigmaY=s*k*.30);n+=q*z/z.std()
    n/=n.std();L=lum(a);sd=np.sqrt(np.maximum(bl(L*L,4*k)-bl(L,4*k)**2,0));m=1-np.clip((sd-.006)/.012,0,1);m=bl(m,3*k)*np.clip((bl(L,4*k)-.05)/.06,0,1);return a*(1+n*m*amt/np.maximum(bl(L,6*k),.10))[...,None]
def gilt(a,deg=10,lo=14,hi=31):
    """the family's rooms: what came out in the street's orange turned to the gilt's yellow"""
    b=np.clip(a,0,None);top=float(max(1,b.max()));h=cv2.cvtColor((b/top).astype('f4'),cv2.COLOR_RGB2HSV);H=h[...,0];w=np.clip((H-lo+6)/6,0,1)*np.clip((hi+8-H)/8,0,1)*np.clip((h[...,1]-.25)/.2,0,1);h[...,0]=H+deg*w;return cv2.cvtColor(h,cv2.COLOR_HSV2RGB)*top
def topeven(a,h=40):
    """the top of the picture gone to one colour, so that a tall phone's sky runs on from it"""
    n=int(h*K);g=np.linspace(0,1,n)[:,None,None]**1.3;t=a[:n].mean((0,1));a=a.copy();a[:n]=t*(1-g)+a[:n]*g;return a
def cutsheet(name,k,rel,pre,dark=1.0,out=None):
    """a sheet of loose pieces: each cut out by the game's own outline of it (its edge drawn in a hair), with where it stood"""
    P=json.load(open(W+'spr/props.json'));R=json.load(open(W+f'ref/{name}.json'));im=Image.open(W+f'gen/{name}.png').convert('RGB');A=Image.open(W+f'ref/{name}_a.png');k0=2
    sys.path.insert(0,W);import up as U;f=W+f'gen/{name}_u.png'
    if not os.path.exists(f) or os.path.getmtime(f)<os.path.getmtime(W+f'gen/{name}.png'):U.up(im,im.width*k0,im.height*k0).save(f)
    big=np.asarray(Image.open(f).convert('RGB')).astype('f4')/255;al=cv2.resize(np.asarray(A).astype('f4')/255,(big.shape[1],big.shape[0]),interpolation=cv2.INTER_CUBIC)
    return big,al,R,P,k0
def sprites(name,place,ren,grade):
    big,al,R,P,k0=cutsheet(name,None,None,None);items=[];S={}
    inkS=cv2.resize(rd(f'ref/{name}.png'),(big.shape[1],big.shape[0]),interpolation=cv2.INTER_CUBIC)
    for n,(x,y,w,h,ox,oy,kk) in R.items():
        b=big[y*k0:(y+h)*k0,x*k0:(x+w)*k0]
        if '_lamp_' in n:q=inkS[y*k0:(y+h)*k0,x*k0:(x+w)*k0];l=np.clip((lum(q)-.72)/.15,0,1)[...,None];b=b*(1-l)+np.clip(q*1.02,0,1)*l   # (its light on)
        a=al[y*k0:(y+h)*k0,x*k0:(x+w)*k0]
        # the picture's own outline may stand a pixel in from the drawn one: what is the card's grey just inside the edge is taken off
        g=np.abs(b-.471).max(2);edge=1-cv2.erode((a>.5).astype('u1'),np.ones((9,9),'u1')).astype('f4');gone=np.clip(1-(g-.02)/.05,0,1)*edge;a=np.clip(a*1.15-.1,0,1)*(1-bl(gone,1.0))
        b=np.where((a[...,None]>.02),b,0);b=grade(b);o=3.0/(kk*k0);w2,h2=max(1,round(b.shape[1]*o)),max(1,round(b.shape[0]*o))   # 3 px a unit
        pm=np.dstack([b*a[...,None],a]);pm=cv2.resize(pm,(w2,h2),interpolation=cv2.INTER_AREA);aa=pm[...,3];rgb=pm[...,:3]/np.maximum(aa,1e-3)[...,None]
        q=P.get(n);key=ren(n)
        if n.startswith('office_desk'):x0,y0,pts=690+ox,250+oy,[[758.4,338],[826.4,338],[761.4,384]]
        else:x0,y0,pts=q['x0']+ox,q['y0']+oy,q['pts'][:3]
        items.append((key,rgb,aa,[x0,y0,w/kk,h/kk],pts))
    items.sort(key=lambda t:-t[1].shape[0]);W0=1024;x=y=rh=2;pl=[]
    for it in items:
        h,w=it[1].shape[:2]
        if x+w+2>W0:x=2;y+=rh+2;rh=0
        pl.append((x,y));x+=w+3;rh=max(rh,h)
    H=y+rh+2;C=np.zeros((H,W0,3),'f4');A=np.zeros((H,W0),'f4')
    for (key,rgb,aa,w_,pts),(x,y) in zip(items,pl):
        h,w=aa.shape;C[y:y+h,x:x+w]=rgb;A[y:y+h,x:x+w]=aa
        if key.startswith(('w_','lamp_')):p=pts[0];w_=[w_[0]-p[0],w_[1]-p[1],w_[2],w_[3]];pts=[[0,0]]
        S[key]={'b':[x,y,w,h],'w':[round(v,2) for v in w_],'p':pts}
    return C,A,S
def ren(k):
    def f(n):
        n=n[len(k)+1:];return 'w_'+n[5:] if n.startswith('ware_') else n
    return f
# ---------- the places ----------
def kitchen():
    a=up('kitchen_b',3072,1536);r=ink('kitchen');yb=383
    a=curve(a,1.12,.01,1.18,.95,(1.05,1,.9))
    # the slate and its word, the house's little plate: the game's own
    for x0,y0,x1,y1 in((176,116,246,180),(1008,304,1024,322)):
        s=[int(v*K) for v in(x0,y0,x1,y1)];m=np.zeros(a.shape[:2],'f4');m[s[1]+6:s[3]-6,s[0]+6:s[2]-6]=1;m=bl(m,4)[...,None];a=a*(1-m)+curve(r[:1536],1.2,.01,1.2,.8)*m
    n=int(yb*K);f=calm(a[n:],5)*lines(r,9,1.0)[n:1536];a[n+4:]=(f*.93)[4:]
    low=floor_low(a,r,yb);a=a*np.clip(.35+np.linspace(0,1536/K,1536)/150,0,1)[:,None,None]
    q=np.clip(np.arange(1536)/K/100,0,1)[:,None,None]**.75;a=topeven(a*q+np.array([.064,.051,.039])*(1-q),24)
    print('band',band(a))
    src={'wall':webp(a,80),'walllow':webp(cv2.resize(low,(1536,384),interpolation=cv2.INTER_AREA),74)};spr=None
    if os.path.exists(W+'gen/shK.png'):
        C,A,spr=sprites('shK','kitchen',ren('kitchen'),lambda b:curve(b,1.0,0,1.05,.95,(1.03,1,.92)));src['sheet']=webp(C,86,A)
    write('kitchen',src,{'wall':[-150,-90,1280,640],'walllow':[-150,550,1280,320]},spr,'The kitchen of the Lantern as a picture.')
def field():
    a=up('field_d',3072,1536);r=ink('field')

    a=curve(a,1.02,.006,1.12,.95,(.97,1,1.05));n=int(392*K)
    # the ground calmer than what stands behind it: its straw kept, its glare not
    g=a[n:];s=bl(g,5*K);k=np.linspace(0,1,g.shape[0])[:,None,None];w=np.clip(k*6,0,1);a[n:]=g*(1-w)+(s*1.05+(g-s)*.5)*w
    low=lowof(a,0)
    a[:n]=cloud(a[:n],.024);a=topeven(a,18);print('band',band(a));write('crops',{'wall':webp(a,80),'walllow':webp(low,72)},{'wall':[-150,-90,1280,640],'walllow':[-150,550,1280,320]},None,'The field at night as a picture.')
def lobby():
    a=up('lobby_b',3072,1536);r=ink('lobby');yb=387
    # the ceiling is one coffer again and again (the page repeats it up a tall screen): the first of them that holds nobody's reflection
    c=int(132*K);x0=int(1194*K)-c*9;t=a[:c,int(3*K):int(3*K)+c];X=np.arange(3072);a[:c]=t[:,(X-int(3*K))%c]
    # the wall dry: the drops the making left on the marble smoothed out of it, its veins and its light kept
    y0,y1=c+int(4*K),int(230*K);w=a[y0:y1];d=cv2.medianBlur((np.clip(w,0,1)*255).astype('u1'),9).astype('f4')/255;k=np.clip((lum(w)-lum(d)-.02)/.05,0,1)[...,None];a[y0:y1]=w*(1-k)+d*k
    a=gilt(curve(a,1.45,.016,1.42,.86,(1.02,1,.96)),3);n=int(yb*K);g=a[n:];L=np.linspace(0,1,g.shape[0])[:,None,None]
    s=bl(g,7*K);a[n:]=np.where(np.clip(L*8,0,1)>=1,s*.82+(g-s)*.62+.05,g*.94+.03*np.clip(L*8,0,1))
    low=floor_low(a,r,yb,.8,.6);print('band',band(a));src={'wall':webp(a,82),'walllow':webp(cv2.resize(low,(1536,384),interpolation=cv2.INTER_AREA),74)};spr=None
    if os.path.exists(W+'gen/shL.png'):
        C,A,spr=sprites('shL','lobby',ren('lobby'),lambda b:curve(b,1.05,0,1.1,.95,(1.03,1,.94)));src['sheet']=webp(C,86,A)
    write('lobby',src,{'wall':[-150,-90,1280,640],'walllow':[-150,550,1280,320]},spr,'The lobby of Hallowell Tower as a picture.')
def night(a,y1,k=13,amt=.05):
    """the rain the making drew standing in the sky, out of it (the game's own falls)"""
    n=int(y1*K);w=a[:n];d=cv2.medianBlur((np.clip(w,0,1)*255).astype('u1'),k).astype('f4')/255;m=np.clip(1-(np.abs(lum(w)-lum(d)))/amt,0,1)[...,None];f=np.clip((y1*K-np.arange(n))/40,0,1)[:,None,None];a[:n]=w*(1-m*f)+d*m*f;return a
def patch(a,n,x,y,w,h,f=16,g=None):
    """a closer making of a part laid into the whole, its edges soft"""
    p=up(n,int(w*K),int(h*K));p=g(p) if g else p;m=np.zeros(p.shape[:2],'f4');e=int(f*K);m[(e if y>0 else 0):-e,e:-e]=1;m=bl(m,e/2.2)[...,None];m=np.clip(m*1.1-.05,0,1);X,Y=int(x*K),int(y*K);H,V=p.shape[:2];q=a[Y:Y+H,X:X+V];l0=lum(q)[(m[...,0]>.05)&(m[...,0]<.6)].mean();l1=lum(p)[(m[...,0]>.05)&(m[...,0]<.6)].mean();a[Y:Y+H,X:X+V]=q*(1-m)+p*np.clip(l0/max(l1,1e-3),.6,1.6)*m;return a
def lowof(a,yb,fade=.5,src=200):
    """the ground on down past the picture: turned over at its foot, then turned about, so that it does not read as a mirror"""
    H=768;f=a[-int(src*K):][::-1];n=f.shape[0];m=np.concatenate([f,f[::-1]]*8)[:H];o=np.roll(m[:,::-1],700,1);g=np.clip((np.arange(H)-20)/110,0,1)[:,None,None];g=g*g*(3-2*g);low=m*(1-g)+o*g
    return cv2.resize(low*np.linspace(1,fade,H)[:,None,None],(1536,384),interpolation=cv2.INTER_AREA)
def roadblock():
    a=up('roadblock_d',3072,1536)
    # Hallowell Tower made again closer to, laid over the first making's; the pipes behind it stay the first's, the ring goes over them as light
    p=up('rb_tower',int(520*K),int(368*K));H,V=p.shape[:2];f=V/1040;X,Y=int(440*K),0;q=a[Y:Y+H,X:X+V]
    P=np.array([[578,292],[730,300],[884,304],[884,736],[232,736],[330,690],[430,628],[508,556],[556,480],[576,410]],'f4')*f;m=np.zeros((H,V),'u1');cv2.fillPoly(m,[P.astype('i4')],1);m=bl(m.astype('f4'),5)
    L=lum(p);r=np.zeros((H,V),'u1');cv2.ellipse(r,(int(741*f),int(251*f)),(int(302*f),int(66*f)),0,0,360,1,-1);r=bl(cv2.dilate(r,np.ones((25,25),'u1')).astype('f4'),8);k=np.clip((L-.32)/.3,0,1)*r;b=np.zeros((H,V),'f4');b[int(126*f):int(310*f),int(706*f):int(836*f)]=1;k=np.maximum(np.maximum(k,m),np.clip((L-.1)/.12,0,1)*bl(b,4))[...,None];sky=np.clip((q-.0),0,1)
    glow=np.clip(bl(np.where((L>.6)[...,None],p,0)*r[...,None],14*f)*1.5,0,1)*(1-m[...,None]);q=1-(1-q)*(1-glow*.7);a[Y:Y+H,X:X+V]=q*(1-k)+p*k
    a=curve(a,.98,.004,1.12,.95,(.98,1,1.03));n=int(412*K);g=a[n:];s=bl(g,4*K);w=np.clip(np.linspace(0,1,g.shape[0])*8,0,1)[:,None,None];a[n:]=g*(1-w)+(s+(g-s)*.6)*w
    a=topeven(a);print('band',band(a));write('roadblock',{'wall':webp(a,80),'walllow':webp(lowof(a,0,.5,42),72)},{'wall':[-150,-90,1280,640],'walllow':[-150,550,1280,320]},None,'The checkpoint as a picture.')
    Image.fromarray((np.clip(a,0,1)*255).astype('u1')).resize((1280,640)).save(W+'rbp.jpg')
def station():
    src={};at={}
    for n,m in(('lantern','platform_c'),('tower','deep_c')):
        if not os.path.exists(W+f'gen/{m}.png'):continue
        a=up(m,3072,1536);r=ink('platform' if n=='lantern' else 'deep')
        if n=='lantern':   # (the green tile he comes out of the lift against takes the lamps' light)
            y=np.arange(1536)/K;x=np.arange(3072)/K;b=(np.clip((y-272)/8,0,1)*np.clip((396-y)/10,0,1))[:,None];a=a*(1+b*(.40+.75*np.exp(-((x-322)/62)**2)[None]))[...,None]
        a=curve(shade_up(a,.75 if n=='lantern' else .25,190,430),.84,.005,1.12,.88,(.95,1.01,1.02))
        for x0,y0,x1,y1 in((372,141,508,173),(794,141,(919 if n=='tower' else 930),173)):   # the enamel signs' letters, the game's own
            b=[int(v*K) for v in(x0,y0,x1,y1)];q=a[b[1]:b[3],b[0]:b[2]];R=r[b[1]:b[3],b[0]:b[2]];L=np.clip(bl(lum(q),30)/max(float(lum(q).mean()),1e-3),.5,1.6)[...,None];m=np.zeros(q.shape[:2],'f4');m[5:-5,5:-5]=1;m=bl(m,2)[...,None];a[b[1]:b[3],b[0]:b[2]]=q*(1-m)+np.clip(curve(R,2.1,.0,1.15,.9)*L*(.9+.2*np.clip(q/(bl(q,3)+.03),.5,1.5)-.1),0,1)*m
        if n=='lantern':
            yy,xx=np.mgrid[0:1536,0:3072].astype('f4');cx,rx,sp,ft=1056.,128.,590.,930.;ins=np.clip((rx-np.abs(xx-cx))/3,0,1)*np.clip((ft-yy)/10,0,1)*np.where(yy<sp,np.clip((rx-np.hypot(xx-cx,yy-sp))/3,0,1),1)
            ins=bl(ins,2)*np.clip((.10-bl(lum(a),6))/.05,0,1);rib=bl(r[:1536],1.6);d=np.hypot((xx-1062),(yy-717)*.62);hz=(.20*np.exp(-(d/150)**2)+.30*np.exp(-(d/34)**2))[...,None]*np.array([.62,1.0,.96])
            a=a+(rib*np.array([1.3,1.55,1.5])+hz+np.array([.030,.044,.044]))*ins[...,None]
        print(n,'band',band(a));a=topeven(a,30);src[n]=webp(a,80);src[n+'low']=webp(lowof(a,0,.4,60),70);at[n]=[-150,-90,1280,640];at[n+'low']=[-150,550,1280,320]
    write('station',src,at,None,'The two stations under the city as pictures.')
def office():
    a=up('office_b',3072,1536);r=ink('office');yb=383;n=int(yb*K)
    if os.path.exists(W+'gen/off_win.png'):
        x0,y0,x1,y1=[int(v*K) for v in(805,130.5,1280,355)];w=curve(up('off_win',x1-x0,int((x1-x0)/2)),.95,0,1.0,.95)[-(y1-y0)-int(4*K):][:y1-y0];q=a[y0:y1,x0:x1];X=np.arange(x1-x0)/K+805;b=np.zeros(x1-x0,'f4')
        for c in(911.5,1020.5,1127.5,1235.5):b=np.maximum(b,np.clip((2.4-np.abs(X-c))/.6,0,1))
        b=b[None,:,None];e=np.ones(q.shape[:2],'f4');e[:4]=e[-4:]=e[:,:4]=0;e=bl(e,1.5)[...,None];s0=bl(q,40)*.10;a[y0:y1,x0:x1]=q*(1-e)+((w*.92+s0)*(1-b)+np.array([.03,.026,.024])*b)*e
    g=a[n:];sg=bl(g,9*K);e=np.clip(np.arange(g.shape[0])/K/14,0,1)[:,None,None];a[n:]=g*(1-e)+(sg*1.12+(g-sg)*.55+.012)*e   # (the rug and the boards calmer than what stands behind the fight)
    x0,y0,x1,y1=[int(v*K) for v in(805,130.5,1280,355)];z=np.zeros(a.shape[:2],'f4');z[y0:y1,x0:x1]=np.linspace(.25,1,y1-y0)[:,None];z=bl(z,3)[...,None];a=a+z*np.array([.042,.060,.062])*np.clip(bl(lum(a),4)/.05,0,1)[...,None]   # (haze over the town, low in the window; and the panel under it catches the room's lamps)
    z=np.zeros(a.shape[:2],'f4');z[int(357*K):int(392*K),x0-int(30*K):x1]=1;z=bl(z,7)[...,None];a=a+z*np.clip(1-lum(a)/.22,0,1)[...,None]*np.array([.098,.074,.044])
    a=cloud(gilt(curve(shade_up(a,1.35,230,640,.13),1.22,.016,1.30,.9,(1.03,1,.95)),9),.022);low=floor_low(a,r,yb,.8,.55);print('band',band(a));src={'wall':webp(a,81),'walllow':webp(cv2.resize(low,(1536,384),interpolation=cv2.INTER_AREA),74)};spr=None
    if os.path.exists(W+'gen/shO.png'):
        C,A,spr=sprites('shO','office',ren('office'),lambda b:gilt(curve(b,1.0,0,1.05,.95,(1.03,1,.93)),8));src['sheet']=webp(C,86,A)
    write('office',src,{'wall':[-150,-90,1280,640],'walllow':[-150,550,1280,320]},spr,"The chairman's office as a picture.")
def roof():
    a=up('roof_d',3072,1536);a=cloud(curve(a,1.0,.004,1.1,.95,(.98,1,1.03)),.022);src={'wall':webp(a,80),'walllow':webp(lowof(a,0),72)};at={'wall':[-150,-90,1280,640],'walllow':[-150,550,1280,320]};print('band',band(a))
    if os.path.exists(W+'gen/roof_top.png'):
        # (made with a step where the painter's sky met the picture's: the night over it brought up to it, fading as it goes up)
        t=up('roof_top',3072,1228);c=int(302*K);e=int(16*K);C=np.abs(t[...,1]-t[...,0])>.09;C|=(t[...,0]-t[...,2])>.07;C=cv2.morphologyEx(C.astype('u1'),cv2.MORPH_OPEN,np.ones((3,3),'u1'));C=bl(C.astype('f4'),1.6);sk=C<.02
        A0=up('roof_d',3072,1536);d=np.array([[(np.median(A0[2:2*e,x:x+256][sk[c+2:c+2*e,x:x+256]],0)-t[c-3*e:c-e,x:x+256][sk[c-3*e:c-e,x:x+256]].mean(0)) for x in range(0,3072,256)]],'f4');d=cv2.resize(d,(3072,1),interpolation=cv2.INTER_CUBIC);d=bl(np.repeat(d,3,0),90)[1:2]
        u=np.clip(np.arange(c)/c,0,1)[:,None,None];t[:c]+=d*(u**1.25)*(1-.7*C[:c,:,None]);n=int(340*K);t=t[:n];q=a[:n-c];b=np.clip((np.arange(n)-c+8)/(20*K),0,1)[:,None,None];t[c:]=t[c:]*(1-b[c:])+up('roof_d',3072,1536)[:n-c]*b[c:]
        a0,a1=c-int(7*K),c+int(5*K);w=np.linspace(0,1,a1-a0)[:,None,None];t[a0:a1]=t[a0-2:a0+1].mean(0)*(1-w)+t[a1-1:a1+2].mean(0)*w
        t=curve(t,1.0,.004,1.1,.95,(.98,1,1.03));T=cv2.resize(topeven(cloud(t,.024),20),(2048,int(340*1.6)),interpolation=cv2.INTER_AREA);src['top']=webp(T,80,np.clip((340*1.6-np.arange(T.shape[0]))/(26*1.6),0,1)[:,None]*np.ones((1,2048)));at['top']=[-150,-392,1280,340]
        Image.fromarray((np.clip(np.concatenate([t[:c],a]),0,1)*255).astype('u1')).resize((1280,942)).save(W+'roofp.jpg')
    write('roof',src,at,None,'The roof of Hallowell Tower as a picture.')
def wrapx(a,w,m,k):
    """a strip made with m units of its own other end at either side: joined into one that goes on into itself (w units, k px a unit)"""
    W1,M=int(round(w*k)),int(round(m*k));o=a[:,M:M+W1].copy();t=np.linspace(0,1,M)[None,:,None];t=t*t*(3-2*t);tail=a[:,M+W1:M+W1+M]
    o[:,:tail.shape[1]]=(tail*(1-t[:,:tail.shape[1]])+o[:,:tail.shape[1]]*t[:,:tail.shape[1]]);return o
def rs(a,w,h):return cv2.resize(a,(int(w),int(h)),interpolation=cv2.INTER_AREA)
def tunnel():
    src={};at={}
    a=curve(up('m_WT',2304,808),1.15,.01,1.2,.95,(.97,1.02,1));a=wrapx(a,840,60,2.4);print('wall band',float(lum(a[300:]).mean()));src['wall']=webp(a,80)
    if os.path.exists(W+'gen/m_deck.png'):
        d=curve(up('m_deck',3072,480),1.1,.012,1.25,.85,(.96,1.01,1.03));print('deck',float(lum(d[60:380]).mean()));src['deck']=webp(rs(d,2560,400),78);at['deck']=[-150,280,1280,200]
    for n,m,w,h in(('stn','m_ST',2072,754),('pass','m_PS',280,472)):
        if not os.path.exists(W+f'gen/{m}.png'):continue
        q=up(m,w,h)
        if n=='pass':v=lum(q)[...,None];q=(q*.18+v*.82)*np.array([.92,1.0,1.0])*1.15   # (it made the brick blue)
        if n=='stn':   # the station's name on its two boards, the game's own letters
            r=cv2.resize(rd('ref/m_ST.png'),(w,h),interpolation=cv2.INTER_CUBIC);f=w/942
            for x0,x1 in((232,390),(598,750)):
                b=[int(136*f),int(161*f),int(x0*f),int(x1*f)];z=np.zeros(q.shape[:2],'f4');z[b[0]:b[1],b[2]:b[3]]=1;z=bl(z,2.5)[...,None];q=q*(1-z)+np.clip(r*.95,0,1)*z
        src[n]=webp(curve(q,1.0,.01,1.15,.9,(.90,.97,1.12) if n=='stn' else (1,1,1)),80)
    b=up('tex_brick',768,768);b=soften(b);src['brick']=webp(curve(tileable(tileable(rs(b,512,512),40,0),40,1),1.0,.004,1.05,.85,(1.06,1,.95)),76)   # (the cistern's piers)
    if os.path.exists(W+'gen/tex_water32.png'):   # (the cistern's water: its ripples evened out over the whole of it, in the hall's own cold colour)
        v=lum(up('tex_water32',1152,864));d=v-bl(v,16);n=d/np.sqrt(bl(d*d,60)+1e-6);n=cv2.GaussianBlur(n,(0,0),.7);n=tileable(tileable(n,130,1),110,0)[...,None];n=n/n.std()
        q=np.array([.060,.124,.143])*(1+.40*np.clip(n,-2,1.6))+np.array([.30,.42,.44])*np.clip(n-1.5,0,2)*.16;src['water']=webp(q,74);print('water',float(lum(q).mean()),q.shape)
    if os.path.exists(W+'gen/crates.png'):src['crates']=webp(curve(up('crates',1024,512),.46,.004,1.12,.8,(1.06,.97,.82)),84)
    write('tunnel',src,at,None,'The old line under the city as pictures.')
def highway():
    # (one step of the picture: 1536 x 384 for 1280 x 330)
    src={};at={'night':[-150,-90,1280,330]}
    a=up('m_hsky',3072,768)[:792];a=cv2.resize(a,(3072,792));h=np.linspace(0,1,792)[:,None,None];warm=np.clip((a[...,0]-a[...,2])*2.2,0,1)[...,None]*np.clip((h-.25)*3,0,1);n=np.array([.115,.12,.17],'f4')*(1+.5*h);a=a*(1-warm*.75)+(n+lum(a)[...,None]*np.array([.16,.13,.14]))*warm*.75   # (it made it dusk; the scene is near midnight)
    a=topeven(cloud(curve(a,.8,.004,1.02,.9,(.93,.98,1.06)),.022),18);src['night']=webp(rs(a,2560,660),80)
    k=2.4;r=curve(up('m_hroad',3072,672),1.3,.012,1.35,.9,(1.03,1,.95));r=wrapx(r,1200,40,k);R=lambda y0,y1:r[int((y0-226)*k):int((y1-226)*k)]
    src['far']=webp(R(226,300),80);src['road']=webp(R(286,496),80);src['near']=webp(R(452,506),78);print('road',float(lum(R(300,470)).mean()))
    if os.path.exists(W+'gen/m_hcity.png'):q=rs(wrapx(curve(up('m_hcity',2560,380),.85,.01,1.25,.92),1200,40,2),2400,380);src['city']=webp(q,78,np.repeat(np.clip(np.arange(380)/110,0,1)[:,None]**1.4,2400,1))
    for n,m,w,h in(('back','m_hback',1960,700),('front','m_hfront',1080,1404),('drop','m_hdrop',1200,512)):
        if os.path.exists(W+f'gen/{m}.png'):
            q=curve(up(m,w,h),{'back':1,'front':.72,'drop':.9}[n],.01,1.2,.9,(.97,1,1.08) if n=='front' else (1,1,1));al=None
            if n=='back':   # (its sky is left to the sky)
                f=w/1344;al=np.zeros((h,w),'f4');al[int(163*f):]=1
                for x0,x1,y in((117,157,0),(479,517,0),(1159,1204,0),(786,836,115)):al[int(y*f):,int(x0*f):int(x1*f)]=1
                al=bl(al,1)
            if n=='front':al=np.repeat(np.clip((914*h/1082-np.arange(h))/6,0,1)[:,None],w,1)   # (the road's edge line under it is the painter's)
            if n=='drop':q=wrapx(cv2.resize(q,(1330,512)),1200,65,1)
            src[n]=webp(np.concatenate([q,q],1) if n=='drop' else q,76,al)
    write('highway',src,at,None,'The Tower Road as pictures.')
def cutout(a,al,x0,y0,k):
    al=np.clip(al*1.2-.1,0,1);return a*(al[...,None]>.01),al
def gondola():
    src={};at={}
    a=curve(up('m_gface',2040,1980),.86,.004,1.08,1.0,(.96,1,1.05));f=18;t=np.linspace(0,1,f)[:,None,None];a[:f]=a[-f:]*(1-t)+a[:f]*t;print('face',float(lum(a[700:1500]).mean()));src['face']=webp(a,79)
    if os.path.exists(W+'gen/m_gnight.png'):q=topeven(curve(up('m_gnight',1120,2000),1.1,.01,1.2,.9),60);src['night']=webp(q,78,np.repeat(np.clip((2000-np.arange(2000))/320,0,1)[:,None],1120,1))
    spr=None
    if os.path.exists(W+'gen/m_gcradle.png'):
        T=[]
        for n,m,h,box,r in(('cradle','gon_cradle_t',640,[100,165,760,320],None),('rail','gon_front_t',180,[100,410,760,90],None)):
            g='m_gcradle' if n=='cradle' else 'm_gfront'
            if not os.path.exists(W+f'gen/{g}.png'):continue
            q=curve(up(g,1520*1,h),.62,0,.95,.6,(.9,.98,1.08));al=np.asarray(Image.open(W+f'ref/{m}.png').convert('RGBA'))[...,3].astype('f4')/255;al=cv2.resize(al,(1520,h))
            if n=='cradle':al[:, :]=np.where(al<.6,0,al)
            else:   # (it moved the posts a little: each is brought back onto the painter's own, then his plate laid over)
                kx=1520/2573;ky=h/297;
                sx=np.array([0,161,193,452,711,977,1238,1509,1754,2000,2233,2260,2573],'f4')*kx;dx=np.array([0,176,203,455,707,958,1209,1461,1712,1963,2215,2241,2573],'f4')*kx
                sy=np.array([0,38,46,98,110,115,121,181,219,297],'f4')*ky;dy=np.array([0,31,41,91,101,107,116,170,210,297],'f4')*ky
                mx,my=np.meshgrid(np.interp(np.arange(1520),dx,sx),np.interp(np.arange(h),dy,sy));q=cv2.remap(q,mx.astype('f4'),my.astype('f4'),cv2.INTER_LINEAR)
                r=cv2.resize(rd('ref/m_gfront.png'),(1520,h));b0=[int(173*ky),int(209*ky),int(1183*kx),int(1235*kx)];q[b0[0]:b0[1],b0[2]:b0[3]]=r[b0[0]:b0[1],b0[2]:b0[3]]*.8
            T.append((n,q,al,box))
        H=sum(t[2].shape[0]+4 for t in T);C=np.zeros((H,1520,3),'f4');A=np.zeros((H,1520),'f4');y=0;spr={}
        for n,q,al,box in T:
            h=al.shape[0];C[y:y+h]=q*(al[...,None]>.01);A[y:y+h]=al;spr[n]={'b':[0,y,1520,h],'w':box,'p':[[152,462.5],[762,462.5],[152,362.5]]};y+=h+4
        src['sheet']=webp(C,84,A)
    write('gondola',src,at,spr,"The tower's glass wall and the window cleaners' cradle as pictures.")
def tileable(a,f,axis):
    """a picture that goes on into itself along an axis: its last f pixels laid over its first"""
    a=np.moveaxis(a,axis,0);n=a.shape[0]-f;o=a[:n].copy();t=np.linspace(0,1,f);t=(t*t*(3-2*t)).reshape((-1,)+(1,)*(a.ndim-1));o[:f]=a[n:]*(1-t)+o[:f]*t;return np.moveaxis(o,0,axis)
def soften(b):
    # white lime run down a wall is a mark the eye finds again at every turn of a tile: most of it out
    L=lum(b)[...,None];c=np.clip(L,0,.42);c=c+np.clip(L-.42,0,1)*.18;return b*(c/np.maximum(L,.02))
def shaft():
    # the cut shaft put together from two flat surfaces, a wall of sooted brick and a cut through the ground, at the painter's own measures (SX0, SX1, SB, SW)
    k=2;H=440;b=soften(up('tex_brick',int(1536),int(1536)));b=b-bl(b,90)+b.mean((0,1));e=up('tex_earth',1536,1152);e=e-bl(e,110)+e.mean((0,1))
    b=cv2.resize(b,(640,500),interpolation=cv2.INTER_AREA);b=tileable(tileable(b,60,0),40,1);b=np.concatenate([b,np.roll(b,b.shape[1]//2,1)],0);e=tileable(tileable(cv2.resize(e,(1400,1000),interpolation=cv2.INTER_AREA),120,0),120,1);assert b.shape[0]==H*k==e.shape[0]
    X=np.arange(1420*k)/k-260;Yp=np.arange(H*k);o=np.zeros((H*k,1420*k,3),'f4')
    m=(X<270)|(X>=630);o[:,m]=e[:,(X[m]*k).astype(int)%e.shape[1]]*.62;d=np.minimum(np.abs(X-270),np.abs(X-630));o[:,m]*=np.clip(.55+d[m]/60,.55,1)[None,:,None]
    for x0 in(270,600):
        m=(X>=x0)&(X<x0+30);o[:,m]=b[:,((X[m]-x0+40)*k).astype(int)]*np.array([1.18,.98,.86])
        for q in(x0,x0+29.4):o[:,(X>=q)&(X<q+1)]*=.45
    m=(X>=330)&(X<600);bw=b[:,((X[m]-330)*k*1.0).astype(int)%b.shape[1]];sh=np.clip(.40+.30*np.minimum((X[m]-330)/70,(600-X[m])/50).clip(0,1),0,1);o[:,m]=bw*sh[None,:,None]
    for i in np.where((X>=300)&(X<330))[0]:
        u=(X[i]-300)/30;c=int(u*152*k)%b.shape[1];o[:,i]=b[(Yp+int(u*114*k))%(H*k),c]*(.34+.1*(1-u))
    o=curve(o,1.05,.004,1.1,.85,(1.02,1,.96));print('run',float(lum(o).mean()));src={'run':webp(o,76)};spr=None
    c=up('m_hroad',3072,672)[int(232*2.4*0)+int(12*2.4):int(44*2.4),200:2600];c=cv2.resize(c,(1420*k,28*k),interpolation=cv2.INTER_AREA);g=np.interp(np.arange(28*k)/k,[0,5,6,7,20,22,23,28],[0,0,1.25,.85,.6,.35,0,0])[:,None];al=((g>0)*1.).astype('f4');c=curve(c,1,0,1.1,.4)/max(lum(c).mean(),.02)*.17*g[...,None];src['slab']=webp(c,78,np.repeat(al,1420*k,1))
    if os.path.exists(W+'gen/m_shcar.png'):
        q=curve(up('m_shcar',1136,1056),1.0,0,1.05,.95);C=np.zeros((1024,1084,3),'f4');A=np.zeros((1024,1084),'f4');spr={}
        for n,m,x,h,X,box in(('car','sh_car_t',14,900,0,[380,220,180,300]),('front','sh_carf_t',580,1020,544,[380,180,180,340])):
            al=np.asarray(Image.open(W+f'ref/{m}.png').convert('RGBA'))[...,3].astype('f4')/255;al=np.where(al>.97,al,0);al=bl(cv2.erode(al,np.ones((3,3))),.8);C[:h,X:X+540]=q[20:20+h,x:x+540]*(al[...,None]>.01);A[:h,X:X+540]=al;spr[n]={'b':[X,0,540,h],'w':box,'p':[[0,0]]}
        src['sheet']=webp(C,86,A)
    write('shaft',src,{},spr,'The lift shaft as pictures.')
def viaduct():
    a=up('viaduct',2800,1400);a=rs(a,2100,1050);w=1.5;v=lum(a)[...,None];a=v*.35+a*.65*np.array([1.03,.97,.98]);a=a/(1+1.5*np.clip(bl(v[...,0],30)[...,None]-.18,0,1));a=curve(a,.62,.006,1.12,.95,(1.05,.98,.9))   # (the light at the far end was a floodlight's)
      # (1400 x 700 units, x -160 y -100; the road goes on down to 900)
    n=int(300*w);t=a[-int(150*w):];t=cv2.resize(t,(2100,n),interpolation=cv2.INTER_LINEAR);f=int(40*w);g=np.linspace(0,1,f)[:,None,None];o=np.concatenate([a,t],0);
    h=a.shape[0];o[h-f:h]=a[h-f:]*(1-g*.0);o[h:]*=np.linspace(1,.55,n)[:,None,None];o=topeven(o,20) if 0 else o
    c=up('tex_column',640,2048)[140:1990,310:576];c=rs(c,160,1024);c=curve(c,.8,.004,1.15,.8,(1.04,1,.94));print('viaduct',float(lum(a).mean()),float(lum(c).mean()))
    bm=np.rot90(c)[10:150,150:900];bm=np.concatenate([bm,bm[:,::-1]],1)*.8
    print(bm.shape);write('viaduct',{'wall':webp(o,78),'column':webp(c,78),'beam':webp(rs(bm,1400,100),76)},{'wall':[-160,-100,1400,1000]},None,'Under the viaduct as pictures.')
if __name__=='__main__':
    for n in sys.argv[1:]:globals()[n]()
