# pitpack.py [place ...] : the Pit's pictures made ready for the game: sharpened to 2.4 px a unit, joined into one column from the rim to
# the foot, the game's own letters set back, graded, and written as envx/art_<place>.js. Uses what docs/art/prologue/pack.py has.
import sys,os;sys.path.insert(0,'/home/claude/work')
import numpy as np,cv2
from PIL import Image
import pack as PK
from pack import rd,lum,bl,curve,webp,write,K
W='/home/claude/work/'
def big(n,h):
    """a made picture at 2.4 px a unit"""
    return PK.up(n,3072,int(round(h*K)))
def ink2(n,y0,h,top=-730):
    f=W+f'ref/{n}_2.png';im=Image.open(f).convert('RGB');s=int(round((y0-top)*K));return np.asarray(im.crop((0,s,3072,s+int(round(h*K))))).astype('f4')/255
def box(a,b,rects,f=1.4):
    """boxes of b laid into a (world units from the picture's top left)"""
    m=np.zeros(a.shape[:2],'f4')
    for x0,y0,x1,y1 in rects:m[int(y0*K):int(y1*K),int(x0*K):int(x1*K)]=1
    m=bl(m,f*K)[...,None];return a*(1-m)+b*m
def letters(a,ink,rects,g=1.0,gam=1.0,grain=.5):
    """the game's own board or bill in the made picture's light: its paint from the drawing, the light and the wear from the picture"""
    for r in rects:
        x0,y0,x1,y1=[int(v*K) for v in r[:4]];p=a[y0:y1,x0:x1];q=ink[y0:y1,x0:x1];lp=bl(lum(p),14)[...,None];lq=float(lum(q).mean());k=r[4] if len(r)>4 else g
        w=np.clip((lum(p)+.03)/(bl(lum(p),5)+.03),.6,1.5)[...,None]**grain
        q=np.clip(q,0,1)**gam*k*(.55+.45*lp/max(1e-3,float(lp.mean())))*w
        h,wd=p.shape[:2];m=np.zeros((h,wd),'f4');m[4:h-4,4:wd-4]=1;m=bl(m,1.6)[...,None];a[y0:y1,x0:x1]=p*(1-m)+np.clip(q,0,1)*m
    return a
def band(a,y0,y1,x0=100,x1=900,top=-90):return round(float(lum(a[int((y0-top)*K):int((y1-top)*K),int((x0+150)*K):int((x1+150)*K)]).mean()),3)
def half(a,s=.5):return cv2.resize(a.astype('f4'),None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
# ---------- the places ----------
def warm(a,k=1.0):return a*np.array([1+.07*k,1,1-.09*k],'f4')
def backroom():
    a=big('backroom_a',640);r=ink2('backroom',-90,640,-90)
    # past the side wall there is nothing (the drawing's black); the trapdoor in the floor
    x=np.arange(3072)/K;y=np.arange(1536)/K;edge=np.where(y<250,1053,np.where(y<430,1053-(y-250)*.05,1044-(y-430)*.24))[:,None];m=np.clip((x[None]-edge)/2,0,1)[...,None]
    a=a*(1-m)+r*m;a=box(a,curve(r,1.35,.01,1.25,.8),[(20,438,98,478)],2.0)
    a=warm(curve(a,1.25,.012,1.2,1.0),.8);n=int(392*K);g=a[n:];s=bl(g,5*K);a[n:]=s+(g-s)*.7
    low=PK.floor_low(a,np.concatenate([r,r[-int(320*K):]]),395,.6,.5) if 0 else lowfade(a)
    print('band',band(a,310,550));write('backroom',{'wall':webp(a,80),'low':webp(half(low),74)},{'wall':[-150,-90,1280,640],'low':[-150,550,1280,320]},None,'The Sump\'s back room as a picture.')
def lowfade(a,h=320,fade=.45,yb=440):
    """the floor on down past the picture: its own foot turned over, softer and darker"""
    H=int(h*K);f=a[int(yb*K):];t=np.concatenate([f[::-1],f,f[::-1],f])[:H];k=np.linspace(0,1,H)[:,None,None]
    return (t*(1-np.clip(k*3,0,1))+bl(t,8)*np.clip(k*3,0,1))*(1-(1-fade)*k)
def sumproof():
    a=big('roof_a',640);r=ink2('roof',-90,640,-90)
    # the top: no sky in the Pit, the wall going on up into the dark; the loft unlit; the ale board the game's own
    y=np.arange(1536)/K;t=np.clip((y-10)/95,0,1)[:,None,None];a=a*(.16+.84*t**1.2);ph=curve(r,1.5,.0,1.2,1);k=np.clip((70-y)/40,0,1)[:,None,None];a=a*(1-k)+ph*k*.8
    m=np.zeros(a.shape[:2],'f4');m[int(342*K):int(432*K),int(254*K):int(440*K)]=1;m=bl(m,5*K)[...,None];l=lum(a)[...,None];a=a*(1-m)+(a*.2+l*.12*np.array([.8,.95,1.15],'f4')+np.minimum(a,.12)*.6)*m
    a=letters(a,r,[(852,454,900,476)],1.5)
    n=int(402*K);g=a[n:];s=bl(g,6*K);a[n:]=s*1.12+(g-s)*.72+.008
    a=curve(a,1.35,.008,1.18,.98,(1.04,1,.96));low=lowfade(a);print('band',band(a,310,550))
    write('sumproof',{'wall':webp(a,80),'low':webp(half(low),74)},{'wall':[-150,-90,1280,640],'low':[-150,550,1280,320]},None,'The Sump\'s roof at night as a picture.')
def sumpkitchen():
    a=big('kitchen_a2',640);r=ink2('kitchen',-90,640,-90)
    a=curve(a,1.1,.01,1.12,1,(1.03,1,.94));n=int(400*K);g=a[n:];s=bl(g,5*K);a[n:]=s+(g-s)*.75
    low=lowfade(a);print('band',band(a,310,550))
    write('sumpkitchen',{'wall':webp(a,80),'low':webp(half(low),74)},{'wall':[-150,-90,1280,640],'low':[-150,550,1280,320]},None,'The Sump\'s kitchen as a picture.')
def join(top,bot,y,rects,f=14,match=None):
    """two pieces of a column: bot begins y units under top's own top; top is kept in rects (top's units), else bot from there on"""
    o=int(round(y*K));H=o+bot.shape[0];a=np.zeros((H,3072,3),'f4');a[:top.shape[0]]=top;b=np.zeros_like(a);b[o:]=bot;b[:o]=a[:o]
    if match:
        x0,y0,x1,y1=[int(v*K) for v in match];g=np.clip((a[y0:y1,x0:x1].mean((0,1))+.004)/(b[y0:y1,x0:x1].mean((0,1))+.004),.7,1.45);print('match',g.round(2));b[o:]*=(1+(g-1)*np.clip(1-np.arange(H-o)/(420*K),0,1)[:,None,None])
    m=np.zeros((H,3072),'f4')
    for r in rects:
        if hasattr(r[0],'__len__'):cv2.fillPoly(m,[(np.array(r)*K).astype('i4')],1)
        else:x0,y0,x1,y1=[int(v*K) for v in r];m[max(0,y0):y1,max(0,x0):x1]=1
    m=bl(m,f/2*K);m[top.shape[0]:]=0;m=m[...,None];return a*m+b*(1-m)
def upper(n,a,rows,f=26,g=1.0,match=(0,1280),gain=None):
    """what goes on above the layer (y -730 to -87) at 1 px a unit, and the layer's own top taken from it down to rows"""
    u=rd(f'gen/{n}.png')*1.0;h=u.shape[0]
    t=cv2.resize(a[:int((h-640)*K)],(1280,h-640),interpolation=cv2.INTER_AREA);x0,x1=match;q=np.clip((t[rows-8:rows+18,x0:x1].mean((0,1))+.004)/(u[640+rows-8:640+rows+18,x0:x1].mean((0,1))+.004),.6,1.6);q=q if gain is None else gain;print('upper',np.round(q,2));u=u*q*g
    v=cv2.resize(u[640:],(3072,int(round((h-640)*K))),interpolation=cv2.INTER_CUBIC);y=np.arange(v.shape[0])/K;k=np.clip((rows-y)/f+.5,0,1)[:,None,None];k=k*k*(3-2*k);a=a.copy();n2=v.shape[0]
    # (a little of the sharper picture's own grain over the enlarged part, so the join does not show as a change of sharpness)
    a[:n2]=a[:n2]*(1-k)+np.clip(v,0,1)*k;return a,u[:643]
def calmed(a,y,s=5,k=.7,lift=1.0):
    n=int(y*K);g=a[n:];q=bl(g,s*K);a[n:]=q*lift+(g-q)*k;return a
def seam(u,a,up=300,s=26):
    """the picture above brought to the layer's own light where they meet, and less and less so going up"""
    t=cv2.resize(a[:int(10*K)],(1280,10),interpolation=cv2.INTER_AREA).mean(0,keepdims=True);b=u[633:643].mean(0,keepdims=True);f=lambda q:cv2.GaussianBlur(np.concatenate([q[:,:1].repeat(80,1),q,q[:,-1:].repeat(80,1)],1),(0,0),s)[:,80:-80] if 0 else cv2.blur(cv2.blur(q,(61,1)),(41,1))
    r=np.clip((f(t)+.006)/(f(b)+.006),.4,2.6);y=np.arange(u.shape[0]);w=np.clip(1-(640-y)/up,0,1)[:,None,None];w=w*w*(3-2*w);return np.clip(u*np.exp(np.log(r)*w),0,1)
def out(n,a,up=None,y1=None,q=80,qu=78,head=''):
    """the column's still layer in two (to y 550, and from there down), and what is above it"""
    if up is not None:up=seam(up,a)
    c=int(640*K);src={'wall':webp(a[:c],q)};at={'wall':[-150,-90,1280,640]}
    if a.shape[0]>c+4:h=(a.shape[0]-c)/K;src['low']=webp(a[c:],q);at['low']=[-150,550,1280,round(h,2)]
    if up is not None:src['up']=webp(up,qu);at['up']=[-150,-730,1280,643]
    write(n,src,at,None,head)
    p=[] if up is None else [cv2.resize(up[:640],(640,320),interpolation=cv2.INTER_AREA)]
    p.append(cv2.resize(a,(640,int(a.shape[0]*640/3072)),interpolation=cv2.INTER_AREA));Image.fromarray((np.clip(np.concatenate(p),0,1)*255).astype('u1')).save(W+f'pv_{n}.jpg',quality=90)
def knee(u,a=.34,b=.27,tint=(1.0,.94,.84)):
    """the sun and the sky brought under what the page's bloom takes, softly, and warm where they were white"""
    l=lum(u)[...,None];t=np.where(l>a,a+b*(1-np.exp(-(l-a)/b)),l);w=np.clip((l-a)/.4,0,1);u=u*(t/np.maximum(l,1e-3));m=lum(u)[...,None];u=m+(u-m)*(1+.25*w);return u*(1-w+w*np.array(tint,'f4'))
def evenbg(a,u,poly,k=.85,up=.98,rows=(420,630),g=1.0):
    """the far wall seen over the roofs brought to the light of the wall above it: u the picture above (1 px a unit), poly what of the
    layer is far wall (its units, y down from the layer's top)"""
    u=np.clip(u*g,0,1);h=int(max(p[1] for p in poly))+8;n=int(h*K);p=a[:n].copy()
    T=bl(u[rows[0]:rows[1]].mean(0,keepdims=True).repeat(8,0),60)[4:5];T=cv2.resize(T,(3072,1))*up          # the wall's light along it
    m=np.zeros((n,3072),'f4');cv2.fillPoly(m,[(np.array(poly)*K).astype('i4')],1);m2=bl(m,.8*K)[...,None]
    w=bl(m,50)[...,None]+1e-3;q=bl(p*m[...,None],50)/w[...]                                                      # its own light, softly, of the far wall alone
    # (along the roofs the edge is the picture's own: what is as light as the haze is haze, what is darker is roof)
    e=int(9*K)|1;ker=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(e,e));o1=cv2.dilate(m,ker);i1=cv2.erode(m,ker);L=bl(lum(p),.35*K);LQ=lum(q)+1e-3;R=L/LQ;band_=(o1>.5)&(i1<.5);w2=np.where(m>.5,np.clip((R-.52)/.16,0,1),np.clip((R-.74)/.14,0,1));m2=np.where(band_,w2,m).astype('f4');m2=bl(m2,.45*K)[...,None]
    f=np.clip((T+.01)/(q+.01),.35,2.2);f=1+(f-1)*k;a[:n]=p*(1-m2)+np.clip(p*f,0,1)*m2;return a
YBG=[(0,0),(1280,0),(1280,176),(1252,178),(1188,206),(1130,236),(1130,262),(1030,292),(862,300),(808,302),(808,236),(810,170),(690,170),(686,142),(628,162),(598,134),(562,162),(526,142),(526,116),(510,116),(510,142),(396,142),(392,122),(262,122),(258,142),(212,142),(194,206),(114,206),(112,186),(104,186),(102,206),(0,206)]
YR=[(0,0,1280,412),(196,0,985,468)]
def depths(a,ink,y0=430+400,x0=600):
    """the Pit's floor far below, past the lip: its rows of roofs out of the drawing, faint in the dark"""
    n=int(y0*K);h=min(a.shape[0],ink.shape[0]);d=ink[n:h].copy();g=np.clip((lum(d)-bl(lum(d),16)),0,1);p=a[n:h];w=np.clip((.13-lum(p))/.09,0,1);w=bl(w,6);w[:,:int(x0*K)]*=0
    p+=(d*.30+g[...,None]*d*4)*w[...,None];a[n:h]=p;return a
def tree(a):
    if not os.path.exists(W+'gen/tree.png'):return a
    t=PK.up('tree',int(320*K),int(320*K));m=np.zeros(t.shape[:2],'f4');m[int(20*K):int(255*K),int(18*K):int(262*K)]=1;m=bl(m,9*K)[...,None];y,x=int(740*K),int(300*K);h,w=t.shape[:2];q=a[y:y+h,x:x+w];g=np.clip((bl(q,30)+.01)/(bl(t,30)+.01),.6,1.6);a[y:y+h,x:x+w]=q*(1-m)+t*g*m;return a
def yardcol():
    a=join(big('yard_a',640),big('yard_b',928),400,YR,match=(210,405,960,465));a=tree(a)
    return depths(a,ink2('yard',-90,a.shape[0]/K))
def yard():
    u0=rd('gen/yard_u.png');a=evenbg(yardcol(),u0,YBG,g=1.25);a,u=upper('yard_u',a,72,gain=1.28)
    a=curve(a,1.24,.004,1.1,1.05,(1.02,1,.97));a=calmed(a,300,6,.85);u=curve(u,1.0,.004,1.06,1.0);u=knee(u)
    print('band',band(a,300,470),band(a,560,800));keep('yard',a,u);out('yard',a,u,head='The Sump\'s yard by day as a picture.')
def chalk(a,ink,rects,k=1.1):
    """letters painted or chalked straight onto a thing: the drawing's bright strokes alone"""
    for r in rects:
        x0,y0,x1,y1=[int(v*K) for v in r];q=ink[y0:y1,x0:x1];w=np.clip((lum(q)-bl(lum(q),9)-.06)/.12,0,1)[...,None];a[y0:y1,x0:x1]=a[y0:y1,x0:x1]*(1-w)+np.clip(q*k,0,1)*w
    return a
LR=[(0,0,1280,548),(660,0,900,556)]
LBG=[(0,0),(1206,0),(1240,20),(1190,100),(1130,142),(1040,158),(888,158),(872,230),(866,232),(868,48),(800,46),(790,60),(720,42),(650,60),(576,44),(572,36),(460,36),(454,46),(430,46),(430,34),(408,34),(408,72),(376,72),(354,96),(352,160),(290,160),(288,64),(176,62),(108,56),(106,62),(28,62),(0,110)]
LETL=[(486,99,708,161,1.25),(118,250,222,280,1.15),(55,295,114,356,1.1),(886,584,982,614,1.2),(866,618,954,645,1.2),(172,913,261,945,1.15)]
def lanecol(a1='gen/lane_A.png'):
    Image.open(W+a1).save(W+'gen/lane_A.png') if a1!='gen/lane_A.png' else None
    a=join(big('lane_A',640),big('lane_b',736),476,LR,match=(20,480,1200,545));return a
def lane():
    a=lanecol();r=ink2('lane',-90,a.shape[0]/K);u0=rd('gen/lane_u.png');a=evenbg(a,u0,LBG,k=.8,up=1.05,rows=(600,680));a,u=upper('lane_u',a,34,f=30,gain=1.02)
    a=curve(a,1.16,.004,1.1,1.02);a=letters(a,r,LETL);a=chalk(a,r,[(782,484,806,514),(772,936,858,960)]);u=knee(curve(u,.93,.0,1.0,1.1),.42,.2,(1,.98,.94))
    a=calmed(a,340,6,.86);print('band',band(a,330,480),band(a,640,900));keep('lane',a,u);out('lane',a,u,head='The lane before the Sump by day as a picture.')
SLET=[(50,292,148,313,1.2),(216,239,284,270,1.15),(342,268,431,286,1.15),(630,223,670,273,1.0),(678,212,726,273,1.0),(806,191,840,232,1.1),(894,192,1016,231,1.05),(1064,197,1158,217,1.2),(36,328,142,398,1.0)]
TLET=[(37,194,136,216,1.2),(205,239,296,267,1.15),(611,200,779,247,1.0),(1062,196,1158,217,1.2)]
SBG=[(0,0),(1280,0),(1280,116),(1252,116),(1240,104),(1186,88),(1134,108),(1118,140),(1100,140),(1100,92),(934,92),(934,128),(856,128),(524,196),(430,190),(430,208),(340,206),(148,206),(148,240),(20,240),(0,240)]
TBG=[(0,0),(1280,0),(1280,112),(1252,116),(1240,100),(1186,82),(1134,104),(1118,136),(1100,140),(1100,98),(934,98),(934,126),(856,126),(536,192),(424,192),(424,212),(340,206),(150,202),(150,138),(14,138),(0,190)]
def stair(n,src,let,bg,flip=False,chalks=()):
    a=big(src,752);r=ink2(n,-90,752);u0=rd('gen/yard_u.png');u0=u0[:,::-1] if flip else u0;Image.fromarray((u0*255).astype('u1')).save(W+f'gen/{n}_u.png')
    a=evenbg(a,u0,bg,g=1.3);a,u=upper(n+'_u',a,34,f=40,gain=1.3);a=curve(a,1.5,.006,1.14,1.0,(1.03,1,.95))
    # the food stall's back wall: lamplight on boards, brightest by the lamp, not a painted sheet
    m=np.zeros(a.shape[:2],'f4');m[int(318*K):int(358*K),int(178*K):int(324*K)]=1;m=bl(m,1.2*K)[...,None];y,x=np.mgrid[0:a.shape[0],0:3072];g=np.exp(-(((x/K-250)/70)**2+((y/K-326)/26)**2))[...,None];w=ink2(n,-90,752);gr=(lum(a)/(bl(lum(a),6)+.02))[...,None];a=a*(1-m)+np.clip(np.array([.95,.56,.24],'f4')*(.28+.62*g)*gr,0,1)*m
    a=letters(a,r,let);a=chalk(a,r,chalks) if chalks else a
    # what lies under the street goes down into the dark
    y=np.arange(a.shape[0])/K;d=np.clip((y-560)/190,0,1)[:,None,None];a=a*(1-.55*d)
    low=lowfade(a,120,.35,yb=700);a=np.concatenate([a,low[:int(118*K)]]);u=knee(u)
    print('band',band(a,330,440),band(a,200,330,500,1000));return a,u
def stairs():
    a,u=stair('stairs','stairs_a2',SLET,SBG,True,[(448,240,545,258)]);keep('stairs',a,u);out('stairs',a,u,head='The Lane stair by day as a picture.')
def shstair():
    a,u=stair('shstair','shstair_a',TLET,TBG,False,[(548,252,620,280)]);keep('shstair',a,u);out('shstair',a,u,head='The Shelf stair by day as a picture.')
# ---------- the other hours ----------
def clearer(u,t=.05,c1=3.6):
    """the wall above without the day's own sun and haze: its light evened, each part's grain as strong as the clear parts'"""
    v=u.copy();m=bl(u,24);d=u-m;sd=np.sqrt(bl(lum(d)**2,34))[...,None];d=(lum(d)[...,None]*.7+d*.3)*np.clip(t/(sd+.008),.9,c1);g=lum(m)[...,None];k=np.array([.30,.27,.235],'f4');k=k*(1+.25*np.clip((500-np.arange(u.shape[0]))/500,0,1))[:,None,None]
    v=np.clip(k+d,.01,1);sky=np.clip((92-np.arange(u.shape[0]))/14,0,1)[:,None,None]*np.clip((g-.36)/.12,0,1);return v*(1-sky)+u*sky
def hour(a,u,n0,n1,gain=1.15,boxes=(),em=.34,s=(5,22),floor=.006,flat=.8,usat=1.0):
    """a day's picture by another hour's light: each place in it as much darker, lighter and other in colour as the game's own drawing
    of it is between the two hours, and what burns then laid on from the drawing (docs/art/pit/README.md). a the still layer's part,
    u what is above it: one column, one light"""
    h=a.shape[0]/K;H=int(round(h));T=640+H
    def rf(n):
        c=(np.asarray(Image.open(W+f'ref/{n}_1.png').convert('RGB')).astype('f4')/255)**2.2;c=c[:T]
        if c.shape[0]<T:c=np.concatenate([c,c[-1:].repeat(T-c.shape[0],0)])
        return c
    i0,i1=rf(n0),rf(n1);p=np.concatenate([u[:640],cv2.resize(a.astype('f4'),(1280,H),interpolation=cv2.INTER_AREA)])**2.2
    r=sum(np.log((bl(i1,q)+floor)/(bl(i0,q)+floor)) for q in s)/len(s);r=np.clip(r,-3.2,1.4)
    q=np.log((bl(lum(i0),34)+floor)/(bl(lum(p),34)+floor))[...,None];q=np.clip(q-np.median(q[640:1300]),-1.7,1.2)*flat
    if n0!='lane':r[:104,:470]=r[:104,470:471];q[:104,:470]=q[:104,470:471]      # (the tower's foot in the drawing's corner)
    r=np.concatenate([bl(r[:140],12)[:120],r[120:]]);f=np.exp((r+q)/2.2)*gain**(1/2.2)
    fa=cv2.resize(f[640:],(a.shape[1],a.shape[0]),interpolation=cv2.INTER_LINEAR);oa=np.clip(a*fa,0,1);ou=np.clip(u*np.concatenate([f[:640],f[640:643]]),0,1)
    if usat<1:l=lum(ou)[...,None];ou=l+(ou-l)*usat
    j=[ink2(n,-90,h) for n in(n0,n1)]
    if j[1].shape[0]<a.shape[0]:z=np.zeros((a.shape[0]-j[1].shape[0],3072,3),'f4');j=[np.concatenate([q,z]) for q in j]
    def burn(o,j0,j1,k):
        L1,L0=lum(j1),lum(j0);w=np.clip((L1-em)/.12,0,1)*np.clip((L1-L0)/.08,0,1);w=cv2.dilate(w,np.ones((3,3)));w=bl(w,.8*k)[...,None];return o*(1-w)+j1*w
    j0,j1=[q[:a.shape[0]] for q in j];oa=burn(oa,j0,j1,K);v=ou.copy();ou=burn(ou,i0[:643]**(1/2.2),i1[:643]**(1/2.2),1);ou[:110]=v[:110]
    if boxes:
        m=np.zeros(a.shape[:2],'f4')
        for x0,y1,x1,y2 in boxes:m[int(y1*K):int(y2*K),int(x0*K):int(x1*K)]=1
        m=bl(m,1.2*K)[...,None];oa=oa*(1-m)+j1*m
    return oa,ou
def pair(n):
    """a day's picture as it was packed, before its last grade (kept beside the made ones)"""
    return np.load(W+f'gen/{n}_col.npy').astype('f4')/255,np.load(W+f'gen/{n}_up.npy').astype('f4')/255
def keep(n,a,u):np.save(W+f'gen/{n}_col.npy',(np.clip(a,0,1)*255+.5).astype('u1'));np.save(W+f'gen/{n}_up.npy',(np.clip(u,0,1)*255+.5).astype('u1'))
def skied(u,v,n1,k=.35):
    """the open sky over the lane at another hour: the drawing's own colours down it, the day picture's clouds in it"""
    c=np.asarray(Image.open(W+f'ref/{n1}_1.png').convert('RGB')).astype('f4')[:643]/255;g=np.concatenate([c[:,60:560],c[:,900:1180]],1);g=np.median(g,1);g=cv2.GaussianBlur(g[:,None],(1,0) if 0 else (1,61),18)[:,None].reshape(643,1,3)
    l=lum(bl(u,.8));y=np.arange(643)[:,None];m=np.clip((l-.30)/.10,0,1)*np.clip((560-y)/60,0,1);m=m[...,None];L=lum(u)[...,None];d=L-bl(lum(u)*m[...,0],30)[...,None]/(bl(m[...,0],30)[...,None]+1e-3)
    return v*(1-m)+np.clip(g*(1+d*k*4),0,1)*m
def lane_n():
    a,u=pair('lane');a,v=hour(a,u,'lane','lanen',1.45,usat=.8);v=curve(v,1.0,0,1.0,1.0);u=skied(u,v,'lanen');r=ink2('lanen',-90,a.shape[0]/K);a=letters(a,r,[LETL[0]],1.0);a=curve(a,1.06,.002,1.0,1.05)
    print('band',band(a,330,480),band(a,640,900));out('lane_n',a,u,head='The lane before the Sump at night as a picture.')
def lane_d():
    a,u=pair('lane');a,v=hour(a,u,'lane','laned',1.25,usat=.8);u=knee(skied(u,v,'laned'),.42,.2,(1,.95,.9));r=ink2('laned',-90,a.shape[0]/K);a=letters(a,r,[LETL[0]],1.0)
    print('band',band(a,330,480),band(a,640,900));out('lane_d',a,u,head='The lane before the Sump at dusk as a picture.')
def dusk(n,n1,what,bg):
    a,u=pair(n);c=int(752*K);b,u=hour(a[:c],clearer(u),n,n1,2.0,usat=.58);u=curve(u,.92,0,.9);l=lum(b)[...,None];b=l+(b-l)*.84;t=(b[-60:].mean((0,1))+1e-3)/(a[c-60:c].mean((0,1))+1e-3);m=np.zeros(b.shape[:2],'f4');cv2.fillPoly(m,[(np.array(bg)*K).astype('i4')],1);m=bl(m,.8*K)[...,None];b=b*(1-m*.2);b=np.clip(b,0,1)**(1+m*.1);a=np.concatenate([b,a[c:]*t]);u=knee(u,.3,.22,(1,.86,.76))
    print('band',band(a,330,440),band(a,200,330,500,1000));out(n+'_d',a,u,head=f'The {what} stair at dusk as a picture.')
def shstair_d():dusk('shstair','shstaird','Shelf',TBG)
def stairs_d():dusk('stairs','stairsd','Lane',SBG)
def yard_m():
    a,u=pair('yard');a,u=hour(a,clearer(u,.045,3),'yard','yardm',1.15,usat=.7);u=knee(u,.34,.22);print('band',band(a,300,470),band(a,560,800));out('yard_m',a,u,head='The Sump\'s yard in the morning as a picture.')
def yard_n():
    a,u=pair('yard');a,u=hour(a,clearer(u,.07),'yard','yardn',2.3,[(346,222,396,372),(480,212,548,282)],flat=.95,usat=.85);u=curve(u,.95,0,.9)
    print('band',band(a,300,470),band(a,560,800));out('yard_n',a,u,head='The Sump\'s yard at night as a picture.')
HLET=[(126,216,223,238,1.15),(299,230,372,249,1.15),(439,230,530,249,1.15),(608,230,658,249,1.15),(762,219,828,249,1.15),(913,219,996,249,1.15)]
def shelf():
    a=big('shelf_a2',752);r=ink2('shelf',-90,752);a,u=upper('shelf_u',a,30,f=36,match=(150,1130));a=curve(a,1.35,.005,1.12,1.0,(1.03,1,.95));a=letters(a,r,HLET)
    y=np.arange(a.shape[0])/K;d=np.clip((y-600)/150,0,1)[:,None,None];a=a*(1-.35*d);low=lowfade(a,120,.35,yb=690);a=np.concatenate([a,low[:int(118*K)]]);u=knee(curve(u,1.0,.004,1.04,1.0))
    print('band',band(a,330,440));out('shelf',a,u,head='The Shelf market as a picture.')
if __name__=='__main__':
    for n in sys.argv[1:]:globals()[n]()
