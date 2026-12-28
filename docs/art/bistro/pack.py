import cv2,numpy as np,json,base64,glob,io
from PIL import Image
lin=lambda v:np.where(v<=.04045,v/12.92,((np.clip(v,0,1)+.055)/1.055)**2.4);enc=lambda v:np.where(v<=.0031308,v*12.92,1.055*np.clip(v,1e-7,None)**(1/2.4)-.055)
def webp(a,q,alpha=False):
    a=np.clip(a,0,1);im=Image.fromarray((a[...,[2,1,0,3]] if alpha else a[...,::-1])[...,:4 if alpha else 3].__mul__(255).round().astype(np.uint8),'RGBA' if alpha else 'RGB');f=io.BytesIO();im.save(f,'WEBP',quality=q,method=6,alpha_quality=90);return f.getvalue()
u=lambda b:'data:image/webp;base64,'+base64.b64encode(b).decode()
W=cv2.imread('wall.png').astype(np.float32)/255
# a little more light than the picture has: the fight has to read against it (the shadows opened, the lights left where they are)
def lift(a,g=.86,gain=1.0):
    L=a.max(2,keepdims=True);return a*np.clip((np.maximum(L,1e-4)**g*gain)/np.maximum(L,1e-4),1,2.2)
# the room's colour as he drew it, set against the game's own lighting, which takes some of the red and the gold out of it: the
# warm darks opened and pushed toward red, the gilt toward gold, the water and the street left as they are
def tone(a,g=.86,gain=1.06,sat=1.3,red=.12):
    a=lift(a,g,gain);b,gg,r=a[...,0],a[...,1],a[...,2];L=(.11*b+.59*gg+.30*r)[...,None];wm=np.clip((r-np.maximum(b,gg)*.98)/np.maximum(r,.02)*6+.15,0,1)[...,None]
    o=L+(a-L)*(1+(sat-1)*wm);dk=np.clip(1-L/.35,0,1)*wm;o=o*(1+dk*np.array([-red*.6,-red*.7,red*1.6],np.float32));return np.clip(o,0,1)
# the boards are polished: the wall stands in them upside down from its foot (a height is a height on the screen in this projection),
# softer the higher the thing is, broken up by the grain
def polish(F,wall,k=.42,foot=int(383*2.28),x0=0):
    h=min(F.shape[0],foot);M=wall[:foot][::-1][:h].copy();n=F.shape[1];M=M[:,x0:x0+n]**1.35
    B1=cv2.GaussianBlur(M,(0,0),sigmaX=3,sigmaY=9);B2=cv2.GaussianBlur(M,(0,0),sigmaX=9,sigmaY=34);y=(np.arange(h,dtype=np.float32)/2.28)[:,None,None];m=np.clip(y/90,0,1);R=B1*(1-m)+B2*m
    L=F[:h].max(2);d=(L-cv2.GaussianBlur(L,(0,0),7))/(cv2.GaussianBlur(L,(0,0),7)+.02);q=np.random.default_rng(4).random((h,M.shape[1])).astype(np.float32);q=cv2.GaussianBlur(q,(0,0),sigmaX=7,sigmaY=1.6);q=(q-q.mean())/q.std()
    rg=1-.8*np.clip((F[:h,:,2]/np.maximum(F[:h,:,1],.02)-1.9)*2,0,1)[...,None];br=rg*np.clip(1+d*1.7+q*.34,.12,2.4)[...,None];o=F.copy();o[:h]+=R*br*k*np.exp(-y/78)*np.clip(1-(y-95)/60,0,1)*np.clip(y/5,0,1);return np.clip(o,0,1)
out={};size={}
w=tone(W);out['wall']=u(webp(w,84))
F=cv2.imread('floor_room.png',-1)[...,:3].astype(np.float32)/65535;F=cv2.resize(F,(W.shape[1],1316),interpolation=cv2.INTER_CUBIC);F=np.clip(F,0,1)
yy=(np.arange(1316)/2.28)[:,None,None]
f=lift(F,.97,1.0);f*=1-.55*np.clip((yy-170)/330,0,1)**1.2          # it goes into the dark as it comes toward us
f=polish(f,w)
f*=1-.55*np.exp(-(yy/5.))                                            # and gathers it under the wall
out['floor']=u(webp(f,82))
# the wreck: the wall from the street door to the second window, the boards before it, the tank with its water gone
B=cv2.imread('blown_wall.png').astype(np.float32)/255;out['blownw']=u(webp(tone(B),82))
G=cv2.imread('blown_floor.png',-1).astype(np.float32)/65535;gh,gw=G.shape[:2];g2=lift(G,.97,1.0)*(1-.55*np.clip((yy[:gh]-170)/330,0,1)**1.2)*(1-.55*np.exp(-(yy[:gh]/5.)));wb=w.copy();b2=tone(B);bx=int(round(90*2.28));wb[:b2.shape[0],bx:bx+b2.shape[1]]=b2[:wb.shape[0]];g2=polish(g2,wb,.3);k=np.ones((gh,gw),np.float32);k[:, -60:]*=np.linspace(1,0,60);k[-50:]*=np.linspace(1,0,50)[:,None];g2=g2*k[...,None]+f[:gh,:gw]*(1-k[...,None]);out['blownf']=u(webp(g2,82))
out['dry']=u(webp(lift(cv2.imread('tank_dry.png').astype(np.float32)/255,.95),80))
# what each lantern lays on the boards, over black
Lx=[(330,50),(600,34),(330,152),(600,152),(420,92),(560,90),(240,92),(112,74),(780,96)];ls=[]
for i,(x,d) in enumerate(Lx):
    l=cv2.imread('floor_l%d.png'%i,-1)[...,:3].astype(np.float32)/65535;l=np.clip(cv2.resize(l,(456,350),interpolation=cv2.INTER_AREA),0,1);h,wd=l.shape[:2]
    X,Y=np.meshgrid(np.linspace(-1,1,wd),np.linspace(0,1,h));e=np.clip((1-np.abs(X))/.3,0,1)*np.clip((1-Y)/.25,0,1);l=np.maximum(0,l*e[...,None].astype(np.float32)-.006);ls.append(l)
A=np.vstack([np.hstack(ls[k:k+3]) for k in (0,3,6)]);out['lamps']=u(webp(A,80))
# the ceiling going on up: the picture's own beams drawn out from the point they run to
VX,VY=(1288-26.77)/2.28,190;f_=630/530;H,Wd=274,1462;px,py=np.meshgrid(np.arange(Wd)/1.14-150,-330+np.arange(H)*240/H);D=VY-py;n=np.ceil(np.log(D/276.)/np.log(f_)).clip(0);k=f_**n;sx,sy=VX+(px-VX)/k,VY-D/k
C=cv2.remap(w,((sx+150)*2.28).astype(np.float32),((sy+90)*2.28).astype(np.float32),cv2.INTER_AREA,borderMode=cv2.BORDER_REFLECT);C*=np.clip(1-(-90-py)/420,.35,1)[...,None];C=C*np.array([.72,.84,1.22],np.float32)*1.15;out['ceil']=u(webp(C,78))
# ---- the pieces, on one sheet
S=[];meta={}
gr=dict(chair=.88,chairl=.88,stool=.80,bistro=.60,dtable=.70,dtableb=.66,dtabler=.66,dtablel=.66,plant=.70,cart=.84,rack=.80,easel=.86,lantern=1.0,lanternd=.75,d_paper=.86,d_glass=.66,d_booth=.55,chain=.9)
def grade(a,e):
    al=a[...,3:4];c=np.where(al>1e-3,a[...,:3]/np.maximum(al,1e-3),0);c=lin(np.clip(c,0,1))*e;c=np.clip(enc(c),0,1);return np.concatenate([c,al],-1)
def add(name,a,x0,z1,ppu):
    al=a[...,3]>.012
    if not al.any():return
    r=np.where(al.any(1))[0];c=np.where(al.any(0))[0];y0,y1,X0,X1=max(0,r[0]-1),min(a.shape[0],r[-1]+2),max(0,c[0]-1),min(a.shape[1],c[-1]+2)
    S.append((name,a[y0:y1,X0:X1]));meta[name]=[x0+X0/ppu,-z1+y0/ppu,(X1-X0)/ppu,(y1-y0)/ppu]
for p in sorted(glob.glob('spr/*.png')):
    n=p[4:-4]
    if n.endswith('_y') or n=='easelt':continue
    j=json.load(open('spr/%s.json'%n));a=cv2.imread(p,-1).astype(np.float32)/65535;pp=a.shape[1]/(j['x1']-j['x0']);hh=int(round((j['z1']-j['z0'])*pp));a=cv2.resize(a,(a.shape[1],hh),interpolation=cv2.INTER_CUBIC);a=np.clip(a,0,1)
    t=3.0 if not (n[0]=='w' or n.startswith('lantern')) else 5.0
    if n=='chain':t=3.4
    sc=t/pp;a=cv2.resize(a,(max(1,int(round(a.shape[1]*sc))),max(1,int(round(hh*sc)))),interpolation=cv2.INTER_AREA);pq=a.shape[1]/(j['x1']-j['x0'])
    a=grade(a,gr.get(n,.72)**2.2*1.35)
    if n=='d_glass':
        # (the panes let the room through)
        c=a[...,:3];sat=c.max(2)-c.min(2);
    if n.startswith('d_'):
        d=cv2.imread('spr/%s_y.png'%n,-1).astype(np.float32)[...,:3].mean(2)/65535;d=cv2.resize(d,(a.shape[1],a.shape[0]),interpolation=cv2.INTER_NEAREST)*200-20
        dn=cv2.dilate(d,np.ones((3,3),np.uint8));d=np.where(d<-15,dn,d);N={'d_paper':124,'d_glass':114,'d_booth':140}[n];K=int(np.ceil(N/12));ix=np.clip(np.floor(d/12),0,K-1)
        for k in range(K):
            b=a.copy();b[...,3]*=(ix==k);add('%s_%d'%(n,k),b,j['x0'],j['z1'],pq)
    else:add(n,a,j['x0'],j['z1'],pq)
# the gold fish, lifted out of the picture by what they hide of the water
P=cv2.imread('../lantern-bistro-3.jpg').astype(np.float32)/255;Q=cv2.imread('clean1.png').astype(np.float32)/255
for i,(x0,y0,x1,y1) in enumerate(((1525,430,1596,476),(1758,386,1822,430),(1870,426,1936,470),(1586,616,1646,652))):
    a,b=P[y0:y1,x0:x1],Q[y0:y1,x0:x1];df=np.abs(a-b).max(2);m=np.clip((cv2.GaussianBlur(df,(0,0),.7)-.05)/.14,0,1);nl,lb,st,_=cv2.connectedComponentsWithStats((m>.25).astype(np.uint8));big=1+np.argmax(st[1:,4]);m*=cv2.dilate((lb==big).astype(np.uint8),np.ones((3,3)))
    c=np.clip(a*1.12,0,1);o=np.concatenate([c,m[...,None]],-1).astype(np.float32);add('fish%d'%i,o,-(x1-x0)/2/2.28,(y1-y0)/2/2.28,2.28)
S.sort(key=lambda t:-t[1].shape[0]);AW=2048;x=y=rh=0;pos={}
for n,a in S:
    h,wd=a.shape[:2]
    if x+wd+2>AW:x=0;y+=rh+2;rh=0
    pos[n]=(x,y,wd,h);x+=wd+2;rh=max(rh,h)
AT=np.zeros((y+rh,AW,4),np.float32)
for n,a in S:
    X,Y,wd,h=pos[n];AT[Y:Y+h,X:X+wd]=a
# (colour carried out past each edge, or the edges come up dark when it is drawn smaller)
c=AT[...,:3].copy();al=AT[...,3]
for _ in range(3):
    k=np.ones((3,3),np.float32);wt=cv2.filter2D((al>.02).astype(np.float32) if _==0 else wt2,-1,k);sm=cv2.filter2D(c*((al>.02) if _==0 else wt2>0)[...,None],-1,k);fill=(~((al>.02) if _==0 else wt2>0))&(wt>0);c[fill]=(sm/np.maximum(wt,1)[...,None])[fill];wt2=(((al>.02) if _==0 else wt2>0)|fill).astype(np.float32)
AT[...,:3]=c;out['sheet']=u(webp(AT,88,True));cv2.imwrite('atlas.png',(np.clip(AT,0,1)*255).astype(np.uint8))
js='''// ===== ART DINING =====
// The bistro's dining room as pictures (a sketch, 28 December 2026: "on par with what's in the images I sent"). Made by the scripts in docs/art/bistro, not by hand:
// the wall is his third picture with everything that moves taken out of it; the floor, what each lantern lays on it, and the furniture are
// modelled and lit in the game's own projection. envx/env_dining.js draws the room from these once they have loaded and paints it itself until then.
EnvLook.ART=EnvLook.ART||{};
EnvLook.ART.dining='''+json.dumps(dict(src=out,at={n:list(pos[n])+[round(v,3) for v in meta[n]] for n,_ in S}),separators=(',',':'))+''';
// ===== ART DINING END =====
'''
open('../../../envx/art_dining.js','w').write(js);print({k:len(v)//1024 for k,v in out.items()},'KB  sheet',AT.shape,'js',len(js)//1024)
