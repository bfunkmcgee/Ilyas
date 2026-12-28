# everything the street needs, graded together, as WebP text in envx/art_street.js: python3 pack.py
import cv2,numpy as np,json,base64,io,glob,sys
from PIL import Image
sys.path[:0]=['.','../../../spike/avenue/render']
from exr import read
P=3.0;K=2.4;X0,X1,Y0,BASE=-150,1130,-330,289
lin=lambda v:np.where(v<=.04045,v/12.92,((np.clip(v,0,1)+.055)/1.055)**2.4).astype(np.float32);enc=lambda v:np.where(v<=.0031308,v*12.92,1.055*np.clip(v,1e-7,None)**(1/2.4)-.055).astype(np.float32)
def webp(a,q,alpha=False):
    a=np.clip(a,0,1);b=(a[...,[2,1,0,3]] if alpha else a[...,[2,1,0]]);im=Image.fromarray((b*255).round().astype(np.uint8));f=io.BytesIO();im.save(f,'WEBP',quality=q,method=6,alpha_quality=92);return f.getvalue()
u=lambda b:'data:image/webp;base64,'+base64.b64encode(b).decode()
out={}
def grade(a,g=.90,gain=1.10,sat=1.12):
    "the shadows opened so that he reads, the lights left where they are; the wood pushed a little to red, the gilt to gold"
    L=a.max(2,keepdims=True);a=a*np.clip((np.maximum(L,1e-4)**g*gain)/np.maximum(L,1e-4),1,1.9);l=a@np.array([.11,.59,.3],np.float32);return np.clip(l[...,None]+(a-l[...,None])*sat,0,1)
def cut(C,x0,x1,y0,y1,k=K):
    a=C[int(round((y0-Y0)*P)):int(round((y1-Y0)*P)),int(round((x0-X0)*P)):int(round((x1-X0)*P))];return cv2.resize(a,(int(round((x1-x0)*k)),int(round((y1-y0)*k))),interpolation=cv2.INTER_AREA)
C=np.load('plate.npy');B=np.load('plate_grenade.npy');BU=np.load('plate_blown.npy');W_=grade(cut(C,X0,X1,-90,BASE));sh=W_-cv2.GaussianBlur(W_,(0,0),1.1);W_=np.clip(W_+sh*.35,0,1)
out['wall']=u(webp(W_,82));out['hi']=u(webp(grade(cut(C,X0,X1,Y0,-88)),80))
BX=(60,500,40,BASE);b=grade(cut(B,*BX));b=np.clip(b+(b-cv2.GaussianBlur(b,(0,0),1.1))*.3,0,1);out['blown']=u(webp(b,82))
BB=(60,500,40,BASE);b=grade(cut(BU,*BB));b=np.clip(b+(b-cv2.GaussianBlur(b,(0,0),1.1))*.3,0,1);out['burnt']=u(webp(b,78))
Z=np.load('blown_front.npz');FB=(112,443,104,BASE);fa=cut(Z['a'],*FB);fc=grade(cut(Z['c'],*FB));out['bfront']=u(webp(np.dstack([fc,fa]),84,True))
# ---- the ground: his lamps come down the wet road in streaks: the bright of it drawn out toward us
GN=read('g_base_n.exr')[...,:3];h=int(round(354*K));GN=cv2.resize(GN,(3072,h),interpolation=cv2.INTER_CUBIC)[...,::-1];GN=np.clip(GN,0,None)
# (the club's bright porch and the ring kept under the bistro in the wet; the kerb's face let out of the dark)
xw=(np.arange(3072)/K+X0)[None,:,None];yw=(np.arange(h)/K+286)[:,None,None];wn=lambda a,b,e:np.clip((xw-a)/e,0,1)*np.clip((b-xw)/e,0,1)
GN=GN*(1-.62*wn(470,684,26))*(1-.5*wn(676,790,20)*np.clip((yw-520)/60,0,1));GN=GN*(1+1.1*np.clip((yw-353)/2,0,1)*np.clip((376-yw)/2,0,1))
def streak(a,k=1.0):
    br=np.clip(a-.10,0,3);s=cv2.GaussianBlur(br,(0,0),sigmaX=1.6*k,sigmaY=11*k)*.75+cv2.GaussianBlur(br,(0,0),sigmaX=3*k,sigmaY=30*k)*.6;return a+s
def road(a,ppu,y0):
    a=streak(a,ppu/K);y=(np.arange(a.shape[0])/ppu+y0)[:,None,None];f=1-.42*np.clip((y-430)/300,0,1);o=enc(np.clip(a*2.05*f,0,1.0));L=o.max(2,keepdims=True);o=o*(1-.12*np.clip((L-.7)/.3,0,1));l=o@np.array([.11,.59,.3],np.float32);o=l[...,None]+(o-l[...,None])*.92;return o*np.array([1.03,.99,.985],np.float32)
gn=road(GN,K,286);gn=np.clip(gn+(gn-cv2.GaussianBlur(gn,(0,0),1.2))*.3,0,1);yy=(np.arange(h)/K)[:,None,None];gn*=1-.42*np.exp(-((yy-3)/3.2).clip(0))                       # it gathers under the wall
out['ground']=u(webp(gn,80))
GF=np.clip((1-.5*np.clip((np.arange(1536)/1.2-150-676)/20,0,1)*np.clip((790-np.arange(1536)/1.2+150)/20,0,1))[None,:,None].astype(np.float32)*cv2.resize(read('g_base_f.exr')[...,:3],(1536,int(round(244*1.2))),interpolation=cv2.INTER_CUBIC)[...,::-1],0,None);gf=road(GF,1.2,636);out['far']=u(webp(gf,72))
# what each lamp lays on it: such that the two laid together with screen are the ground lit by both
ls=[];gb=cv2.resize(gn,(1536,int(354*1.2)),interpolation=cv2.INTER_AREA);gb=np.vstack([gb,gf[int((640-636)*1.2):]])
for i,x in enumerate((122,352,582,812,1042)):
    l=np.clip(cv2.resize(read('g_lamp%d.exr'%i)[...,:3],(408,int(474*1.2)),interpolation=cv2.INTER_CUBIC)[...,::-1],0,None);l=streak(l,.5);H,Wd=l.shape[:2];a=int(round((x-170-X0)*1.2));bs=np.zeros_like(l);sx0,sx1=max(0,a),min(1536,a+Wd);hh=min(H,gb.shape[0]);bs[:hh,sx0-a:sx1-a]=gb[:hh,sx0:sx1]
    t=enc(np.clip(lin(bs)+np.minimum(l*2.3,.85),0,1));s_=1-(1-t)/np.maximum(1-bs,.02);XX,YY=np.meshgrid(np.linspace(-1,1,Wd),np.linspace(0,1,H));e=np.clip((1-np.abs(XX))/.35,0,1)*np.clip((1-YY)/.3,0,1);ls.append(np.clip(s_*e[...,None]-.008,0,1).astype(np.float32))
out['lamps']=u(webp(np.hstack(ls),78))
# ---- the windows' front: bars, curtains and the laid tables, over whoever sits behind them
SB=3.5;DCX=278;gx=lambda p:DCX+(p-1287)/SB;gy=lambda p:BASE-(1108-p)/SB
WB=(112,443,140,250);w=W_[int((WB[2]+90)*K):int((WB[3]+90)*K),int((WB[0]-X0)*K):int((WB[1]-X0)*K)].copy();S=4;m=np.zeros((w.shape[0]*S,w.shape[1]*S),np.float32);pt=lambda x,y:(int((gx(x)-WB[0])*K*S),int((gy(y)-WB[2])*K*S))
for x0,x1,bars,cur in ((719,1026,(793,872,950),([(719,628),(829,628),(822,700),(806,790),(790,850),(764,905),(745,935),(719,945)],[(1026,628),(925,628),(930,700),(944,790),(962,850),(985,905),(1003,935),(1026,945)])),(1544,1851,(1617,1697,1774),([(1544,628),(1655,628),(1648,700),(1632,790),(1612,850),(1590,905),(1568,935),(1544,945)],[(1851,628),(1742,628),(1748,700),(1765,790),(1785,850),(1808,905),(1828,935),(1851,945)]))):
    for bx in bars:cv2.rectangle(m,pt(bx-3.2,612),pt(bx+3.2,957),1,-1)
    for by in (690,709,793,872):cv2.rectangle(m,pt(x0,by-3.0),pt(x1,by+3.0),1,-1)
    for c in cur:cv2.fillPoly(m,[np.int32([pt(*q) for q in c])],1)
    cv2.rectangle(m,pt(x0-20,600),pt(x0+3,965),1,-1);cv2.rectangle(m,pt(x1-3,600),pt(x1+20,965),1,-1);cv2.rectangle(m,pt(x0-20,948),pt(x1+20,975),1,-1);cv2.rectangle(m,pt(x0-20,580),pt(x1+20,628),1,-1)
m=cv2.resize(m,(w.shape[1],w.shape[0]),interpolation=cv2.INTER_AREA);
# (the candles and glasses on the sill's tables: what is brighter than the red behind it)
yl=(np.arange(w.shape[0])/K+WB[2])[:,None];tb=np.clip((w.max(2)-.62)/.12,0,1)*(yl>gy(918));m=np.maximum(m,tb)
out['bars']=u(webp(np.dstack([w,m]),86,True))
# ---- the things, on one sheet
S_=[];meta={}
GA=dict(lamp=2.6,bayl=2.6,bayr=2.6,baydown=1.7,baychar=1.5,menu=5.0,menudown=.55,steps=1.9)
for n in GA:
    a=read('spr/%s.exr'%n);j=json.load(open('spr/%s.json'%n));T=3.0;wd=int(round((j['x1']-j['x0'])*T));hh=int(round((j['z1']-j['z0'])*T));a=np.clip(cv2.resize(a,(wd,hh),interpolation=cv2.INTER_AREA),0,None);al=np.clip(a[...,3:4],0,1);c=a[...,:3][...,::-1]
    if n=='lamp':
        br=np.clip(c-.55,0,8);c=c+0*br
    c=np.where(al>1e-3,c/np.maximum(al,1e-3),0)*GA[n];c=enc(np.clip(c/(1+c*.10),0,1));a=np.concatenate([c,al],-1);k=al[...,0]>.012;r=np.where(k.any(1))[0];cc=np.where(k.any(0))[0];y0,y1,x0,x1=max(0,r[0]-1),min(hh,r[-1]+2),max(0,cc[0]-1),min(wd,cc[-1]+2);S_.append((n,a[y0:y1,x0:x1]));meta[n]=[j['x0']+x0/T,-j['z1']+y0/T,(x1-x0)/T,(y1-y0)/T]
S_.sort(key=lambda t:-t[1].shape[0]);AW=sum(a.shape[1]+4 for _,a in S_);AH=S_[0][1].shape[0];AT=np.zeros((AH,AW,4),np.float32);x=0;pos={}
for n,a in S_:pos[n]=(x,0,a.shape[1],a.shape[0]);AT[:a.shape[0],x:x+a.shape[1]]=a;x+=a.shape[1]+4
c=AT[...,:3].copy();kn=(AT[...,3]>.02)
for _ in range(4):
    wt=cv2.blur(kn.astype(np.float32),(3,3));sm=cv2.blur(c*kn[...,None],(3,3));f=(~kn)&(wt>0);c[f]=(sm/np.maximum(wt,1e-3)[...,None])[f];kn|=f
AT[...,:3]=c;out['sheet']=u(webp(AT,90,True))
at={n:[*pos[n],*[round(v,3) for v in meta[n]]] for n in pos}
box=dict(wall=[X0,-90,1280,BASE+90],hi=[X0,Y0,1280,242],blown=[BX[0],BX[2],BX[1]-BX[0],BX[3]-BX[2]],ground=[X0,286,1280,354],far=[X0,636,1280,244],burnt=[BB[0],BB[2],BB[1]-BB[0],BB[3]-BB[2]],bfront=[FB[0],FB[2],FB[1]-FB[0],FB[3]-FB[2]],bars=[WB[0],WB[2],WB[1]-WB[0],WB[3]-WB[2]],lamp=[170,286,340,474])
js='''// ===== ART STREET =====
// Lamplight Street as pictures (a sketch, 28 December 2026: "recreate the outside of the Bistro with higher quality"). Made by scripts, not by hand: the bistro is his
// fourth picture of its outside, its slates and the apothecary his second's, the club his first's, the long shop his third's; the city, the wet street, the lamps
// and what stands on the pavement are painted or modelled at the game's own measures. envx/env_street.js draws the street from these once they have loaded.
EnvLook.ART=EnvLook.ART||{};
EnvLook.ART.street='''+json.dumps(dict(src=out,at=at,box=box),separators=(',',':'))+''';
// ===== ART STREET END =====
'''
open('../../../envx/art_street.js','w').write(js);print({k:len(v)//1024 for k,v in out.items()},'KB in all',len(js)//1024)
# a look at it all together
D=lambda k:cv2.imdecode(np.frombuffer(base64.b64decode(out[k].split(',')[1]),np.uint8),-1).astype(np.float32)/255
V=np.zeros((int((760+90)*K),3072,3),np.float32);V[:W_.shape[0]]=D('wall');g=D('ground');y=int(376*K);V[y:y+g.shape[0]]=g;f=cv2.resize(D('far'),(3072,int(244*K)));y=int((636+90)*K)+9;V[y:]=f[9:9+V.shape[0]-y]
L=D('lamps')
for i,x in enumerate((122,352,582,812,1042)):
    l=cv2.resize(L[:,i*408:(i+1)*408],(int(340*K),int(474*K)));X=int((x-170-X0)*K);Y=int(376*K);a0,a1=max(0,X),min(3072,X+l.shape[1]);t=V[Y:Y+l.shape[0],a0:a1];V[Y:Y+l.shape[0],a0:a1]=1-(1-t)*(1-l[:t.shape[0],a0-X:a1-X])
SH=D('sheet')
def st(n,X,Yf):
    sx,sy,sw,sh,ox,oy,w,h=at[n];a=cv2.resize(SH[sy:sy+sh,sx:sx+sw],(int(w*K),int(h*K)),interpolation=cv2.INTER_AREA);x=int((X+ox-X0)*K);y=int((Yf+oy+90)*K);x0=max(0,-x);t=V[y:y+a.shape[0],x+x0:x+a.shape[1]];a=a[:t.shape[0],x0:x0+t.shape[1]];t[:]=t*(1-a[...,3:])+a[...,:3]*a[...,3:]
fy=lambda d:470-22-d*.75
for x in (60,290,520,750,980):st('lamp',x+40,fy(200))
st('steps',180+.2*197,fy(197));st('bayl',213,fy(205));st('bayr',343,fy(205));st('menu',150,fy(202))
cv2.imwrite('look.png',(np.clip(V,0,1)*255).astype(np.uint8))
