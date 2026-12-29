# pack3.py : the filmed scenes' surfaces, skies and towns, from gen/ into envx/art_solid.js, art_hall.js, art_land.js ...
import sys,os
sys.argv=[sys.argv[0]]+sys.argv[1:]
exec(open('/home/claude/work/pack.py').read().split("if __name__=='__main__':")[0])
SZ=512;REST=.42
def tile(n,bx=60,by=60,crop=None,rot=0,flat=140,sat=1.0,con=1.0,soft=None,lime=0,keys=None):
    """a picture made to run on from itself both ways, its slow light taken out, kept as its colour over its own mean"""
    f=W+f'gen/{n}.png'
    if not os.path.exists(f):return None
    a=rd(f'gen/{n}.png')
    if crop:a=a[crop[0]:crop[1],crop[2]:crop[3]]
    if lime:a=soften(a)
    if keys:   # (it was taken a little from the front: laid flat)
        c,t,b=keys;h=a.shape[0];M=cv2.getPerspectiveTransform(np.array([[c-t,0],[c+t,0],[c+b,h],[c-b,h]],'f4'),np.array([[0,0],[h,0],[h,h],[0,h]],'f4'));a=cv2.warpPerspective(a,M,(h,h),flags=cv2.INTER_CUBIC)
    if rot:a=np.rot90(a,rot).copy()
    a=a.astype('f4');m=a.mean((0,1));lo=np.stack([bl(a[...,i],flat) for i in range(3)],-1);a=a/np.maximum(lo,.02)*m
    a=tileable(tileable(a,by,0),bx,1);m=a.mean((0,1));L=lum(a)[...,None];a=L+(a-L)*sat;q=a/m
    q=np.clip(q,.02,None)**con;q=q/q.mean((0,1))
    if soft:q=np.where(q>soft,soft+(q-soft)*.35,q)
    q=cv2.resize(q,(SZ,SZ),interpolation=cv2.INTER_AREA);return np.clip(q*REST,0,1)
def bond(n,hi=.9,cols=10,rows=20,dark=.05,seed=3,sat=1.0):
    """a wall of glazed tiles in running bond, each of them one of the photograph's own: they are cut out of it, and set again straight and even"""
    a=rd(f'gen/{n}.png');L=lum(a);md=np.median(L);m=(L>md*.45).astype('u1');m=cv2.erode(m,np.ones((3,3)));k,lab,st,_=cv2.connectedComponentsWithStats(m,connectivity=4);T=[]
    for i in range(1,k):
        x,y,w,h,ar=st[i]
        if ar<700 or w<22 or h<16 or ar<w*h*.8 or x<2 or y<2 or x+w>a.shape[1]-2 or y+h>a.shape[0]-2:continue
        c=a[y:y+h,x:x+w]
        if np.percentile(lum(c),97)>md*2.0 or lum(c).std()>md*.5:continue
        # (a long one gives two)
        q=max(1,round(w/h/2.2));T+=[c[:,int(j*w/q):int((j+1)*w/q)] for j in range(q)]
    r=np.random.default_rng(seed);print(n,'tiles cut:',len(T));cw,ch=102,51;W0,H0=cols*cw,rows*ch;o=np.zeros((H0,W0,3),'f4')+np.array([.055,.048,.04])*(.6+.8*cv2.resize(r.random((H0//3,W0//3)).astype('f4'),(W0,H0)))[...,None]
    for j in range(rows):
        for i in range(cols):
            c=T[r.integers(len(T))];c=c[::r.choice([1,-1]),::r.choice([1,-1])];c=cv2.resize(c,(cw-6,ch-6),interpolation=cv2.INTER_AREA)*(.86+.26*r.random());y=np.linspace(-1,1,ch-6)[:,None];x=np.linspace(-1,1,cw-6)[None];e=np.maximum(np.abs(y)**14,np.abs(x)**26)[...,None];c=c*(1-.35*e)+.10*md*(np.clip(-y-.86,0,1)*7)[...,None];xs=(np.arange(cw-6)+i*cw+3+(cw//2 if j%2 else 0))%W0;o[j*ch+3:j*ch+ch-3][:,xs]=c
    m=o.mean((0,1));L=lum(o)[...,None];o=L+(o-L)*sat;q=o/o.mean((0,1));return np.clip(cv2.resize(q,(SZ,SZ),interpolation=cv2.INTER_AREA)*REST,0,1)
def tiles(k,D,head):
    src={}
    for n,o in D.items():
        if n in('cream','green'):continue
        o=dict(o);f=o.pop('f');q=tile(f,**o)
        if q is None:print('  not there:',f);q=np.full((SZ,SZ,3),REST,'f4')
        src[n]=webp(q,82)
    return src
SOLID={'cream':{'f':'s_cream'},'green':{'f':'s_green','sat':.8},'brick':{'f':'tex_brick','soft':1.7,'crop':[20,640,0,9999],'lime':1},'hex':{'f':'s_hex'},'stone':{'f':'s_stone','con':.6,'flat':70},'iron':{'f':'s_iron','sat':.22,'crop':[40,660,50,600],'con':.9},'wood':{'f':'s_wood','rot':1},'ballast':{'f':'s_ballast'},'tread':{'f':'s_tread','flat':60},'brass':{'f':'s_brass','sat':.3,'crop':[40,664,40,664],'flat':90},'enamel':{'f':'s_enamel','sat':.5},'tin':{'f':'p_tin'},'deck':{'f':'r_deck','keys':[352,234,347],'flat':80,'soft':1.8}}
def solid():
    src=tiles('solid',SOLID,'')
    for n in('cream','green'):
        if os.path.exists(W+f'gen/s_{n}.png'):src[n]=webp(bond('s_'+n,sat=.45 if n=='cream' else .75),84)
    write('solid',src,{},None,'The filmed scenes: surfaces (spike/three/photo.js).')
HALL={'nero':{'f':'l_nero','con':.46},'floor':{'f':'l_floor'},'walnut':{'f':'l_walnut','flat':90},'velvet':{'f':'l_velvet','sat':.6},'onyx':{'f':'l_onyx','sat':.8,'crop':[24,676,30,676],'flat':80,'soft':1.7},'brass':{'f':'s_brass','sat':.3,'crop':[40,664,40,664],'flat':90}}
def hall():
    src=tiles('hall',HALL,'');a=rd('gen/hall_city.png') if os.path.exists(W+'gen/hall_city.png') else None
    if a is not None:a=cv2.resize(a[:620,196:],(1088,622),interpolation=cv2.INTER_AREA);src['town']=webp(curve(a,.60,.004,1.12,.46,(.96,.97,1.10)),82)
    write('hall',src,{},None,"The filmed lobby: its stone, its cloth, the town outside (spike/three/lobby.js).")
def road():
    """the track keeps its ruts where they are across it, and runs on along itself"""
    if not os.path.exists(W+'gen/c_road2.png'):return np.full((SZ,SZ,3),REST,'f4')
    a=np.rot90(rd('gen/c_road2.png'),1).copy();h,w=a.shape[:2];lo=cv2.GaussianBlur(a.mean(0,keepdims=True).repeat(h,0),(0,0),60);a=a/lo*a.mean((0,1));a=tileable(a,90,1)
    q=a/a.mean((0,1));q=1+(q-1)*1.0;return np.clip(cv2.resize(q,(SZ,SZ),interpolation=cv2.INTER_AREA)*REST,0,1)
LAND={'grass':{'f':'c_grass'},'wheat':{'f':'c_wheat2','crop':[0,430,130,560],'flat':80,'soft':1.5},'plough':{'f':'c_plough','flat':90,'rot':1,'crop':[40,690,60,650]},'stubble':{'f':'c_stubble'},'sand':{'f':'f_sand'},'wood':{'f':'s_wood','rot':1}}
def land():
    src=tiles('land',LAND,'');src['road']=webp(road(),84);write('land',src,{},None,'The opening: the ground (spike/three/country.js).')
def cut(a,bg='black',lo=.06,hi=.26):
    """a thing on a plain ground, cut out of it: how clear it is from how far it is from the ground's own colour"""
    v=a.max(-1) if bg=='black' else 1-a.min(-1)
    return np.clip((v-lo)/(hi-lo),0,1)
def bleed(a,al,n=14):
    """its colour carried out past its edge, so that no ground shows round it when it is drawn small"""
    m=(al>.55).astype('f4');c=a*m[...,None];w=m.copy();o=a.copy()
    for s in(1.5,3,6,12,24):
        b=np.stack([bl(c[...,i],s) for i in range(3)],-1);k=bl(w,s);q=b/np.maximum(k,1e-4)[...,None];o=np.where((k>.02)[...,None]&(m<.5)[...,None]&(np.abs(o-a).sum(-1,keepdims=True)<1e-6),q,o)
    return o*(1-m[...,None])+a*m[...,None]
def west():
    src={}
    if os.path.exists(W+'gen/sky_sun.png'):src['sky']=webp(rd('gen/sky_sun.png'),86)
    if os.path.exists(W+'gen/west_city.png'):
        g=up('west_city',2048,768)[:, :];g=cv2.resize(g,(2048,760),interpolation=cv2.INTER_AREA);A=np.asarray(Image.open(W+'ref/west_city_a.png').convert('RGBA')).astype('f4')/255
        # (his outline, a hair wider where the picture's own edge is; what glows round the ring is kept)
        al=A[...,3];src['city']=webp(cv2.resize(bleed(g,al),(1536,570),interpolation=cv2.INTER_AREA),84,cv2.resize(al,(1536,570),interpolation=cv2.INTER_AREA))
    if os.path.exists(W+'gen/card_trees.png'):
        a=rd('gen/card_trees.png');v=1-a.min(-1);al=np.clip((v-.10)/.22,0,1);Y,X=np.mgrid[0:al.shape[0],0:al.shape[1]];runs=[(140,336),(416,604),(614,1142),(984,1228)]
        EL=((X-1101)/121.)**2+((Y-462)/106.)**2<1;O=a.copy();oa=al.copy();R=bl(((X>940)&(Y>330)).astype('f4'),2);mx=np.clip(1710-X,0,1279);O=a*(1-R[...,None])+a[Y,mx]*R[...,None];oa=np.maximum(al*(1-R*1.0),0)+al[Y,mx]*R*(mx>612)   # (the oak and the small one stand into each other: the oak's low right boughs are its left ones, turned)
        only=[None,None,None,(EL|(Y>545))&(X>1062-(Y-366)*.62)];AA=[a,a,O,a];LL=[al,al,oa,al]
        o=np.zeros((512,1024,4),'f4')
        for k,(x0,x1) in enumerate(runs):
            a,al=AA[k],LL[k];A=al if only[k] is None else al*only[k];cs=np.flatnonzero(A[:,x0:x1].max(0)>.5);x0,x1=x0+cs[0],x0+cs[-1]+1;rows=np.flatnonzero(A[:,x0:x1].max(1)>.5);t,b=rows[0],rows[-1]+1;p=bleed(a[t:b,x0:x1],A[t:b,x0:x1]);w=248;c=cv2.resize(p,(w,508),interpolation=cv2.INTER_AREA);d=cv2.resize(A[t:b,x0:x1],(w,508),interpolation=cv2.INTER_AREA);o[4:512,k*256+4:k*256+4+w,:3]=c;o[4:512,k*256+4:k*256+4+w,3]=d
        src['trees']=webp(o[...,:3],84,o[...,3])
    o=np.zeros((512,1024,4),'f4');ok=0
    for r,n in((0,'card_grass'),):
        f=W+f'gen/{n}.png'
        if not os.path.exists(f):continue
        ok=1;a=rd(f'gen/{n}.png');al=np.clip((lum(a)-.05)/.17,0,1);rows=np.flatnonzero(al.mean(1)>.02);t=rows[0];a,al=a[t:],al[t:]
        # (four tufts of it, each thinned out to its sides)
        W0=a.shape[1]
        for k in range(4):
            x0=int(k*W0/4*.98);p=a[:,x0:x0+W0//4+8];d=al[:,x0:x0+W0//4+8];e=np.abs(np.linspace(-1,1,p.shape[1]))[None];y=np.linspace(0,1,p.shape[0])[:,None];d=d*np.clip((1.02-e-.25*(1-y))/.18,0,1)
            c=cv2.resize(bleed(p,d),(248,252),interpolation=cv2.INTER_AREA);d=cv2.resize(d,(248,252),interpolation=cv2.INTER_AREA);o[r*256+4:r*256+256,k*256+4:k*256+252,:3]=c;o[r*256+4:r*256+256,k*256+4:k*256+252,3]=d
    if os.path.exists(W+'gen/card_wheat.png'):
        a=rd('gen/card_wheat.png');al=np.clip((lum(a)-.05)/.17,0,1);row=al[455]>.5;e=np.flatnonzero(np.diff(np.r_[0,row.astype(int),0]));cx=[(e[i]+e[i+1])//2 for i in range(0,len(e),2)];rng=np.random.default_rng(4);H=1008;print('ears',len(cx))
        for k in range(4):
            c=np.zeros((H,992,3),'f4');d=np.zeros((H,992),'f4')
            for q in range(17):
                x=cx[rng.integers(len(cx))];p,m=a[60:340,max(0,x-46):x+46],al[60:340,max(0,x-46):x+46].copy();X=np.abs(np.arange(m.shape[1])-m.shape[1]/2)[None];m*=np.clip((44-X)/8,0,1);p=bleed(p,m)
                f=rng.uniform(.80,1.02);w,h=int(p.shape[1]*f),int(p.shape[0]*f);u=(q+.5+rng.uniform(-.4,.4))/17;px=int(60+u*(992-120)-w/2);top=int(rng.uniform(0,250)+240*(2*u-1)**2);p=cv2.resize(p,(w,h));m=cv2.resize(m,(w,h));sh=rng.uniform(.72,1.1)
                # (its stalk, leaning in to the root)
                st=np.zeros((H,992),'f4');x1=px+w//2;x2=int(496+(x1-496)*.55);cv2.line(st,(x1,top+int(h*.80)),(x2,H),1.,7,cv2.LINE_AA);sc=np.array([.66,.52,.27],'f4')*sh*np.interp(np.arange(H),[0,H],[1.1,.55])[:,None,None];c=c*(1-st[...,None])+sc*st[...,None];d=np.maximum(d,st)
                y0,y1,xa,xb=top,min(H,top+h),max(0,px),min(992,px+w);pp,mm=p[:y1-y0,xa-px:xb-px],m[:y1-y0,xa-px:xb-px];c[y0:y1,xa:xb]=c[y0:y1,xa:xb]*(1-mm[...,None])+pp*sh*mm[...,None];d[y0:y1,xa:xb]=np.maximum(d[y0:y1,xa:xb],mm)
            ok=1;c=cv2.resize(bleed(c,d),(248,252),interpolation=cv2.INTER_AREA);d=np.clip(cv2.resize(d,(248,252),interpolation=cv2.INTER_AREA)*1.25,0,1);o[260:512,k*256+4:k*256+252,:3]=c;o[260:512,k*256+4:k*256+252,3]=d
        Image.fromarray((np.clip(o[...,:3]*o[...,3:],0,1)*255).astype('u1')).save(W+'f3/tufts.png')
    if ok:src['tufts']=webp(np.clip(o[...,:3]*1.25,0,1),84,o[...,3])
    write('west',src,{},None,'The opening: its sky, the Sprawl, its trees and its grass (spike/three/country.js).')
def night():
    src={}
    if os.path.exists(W+'gen/face_lit.png'):
        g=up('face_lit',1024,2176);g=cv2.resize(g,(1024,2048),interpolation=cv2.INTER_AREA);r=cv2.resize(rd('ref/face_lit.png'),(1024,2048));d=cv2.resize(rd('ref/face_dark.png'),(1024,2048));m=np.clip((np.abs(r-d).max(-1)-.10)/.15,0,1);m=cv2.dilate(m,np.ones((9,9)));m=bl(m,3)[...,None]
        dk=g*(1-m)+(g*.10+np.array([.012,.018,.026]))*m;src['face']=webp(cv2.resize(g,(768,1536),interpolation=cv2.INTER_AREA),80);src['dark']=webp(cv2.resize(dk,(768,1536),interpolation=cv2.INTER_AREA),78)
    for n,f,w,h,g,k in(('top','city_top',1024,1024,1.08,.66),('sky','sky_storm',1280,640,1.15,.52),('pit','pit_wall',1024,768,1.25,.95)):
        if os.path.exists(W+f'gen/{f}.png'):
            a=rd(f'gen/{f}.png');a=tileable(tileable(a,90,0),90,1) if n!='sky' else a[:594];src[n]=webp(curve(cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA),g,.004,1.1,k),82)
    for n,f in(('hay','tex_hay'),('sand','f_sand')):
        if os.path.exists(W+f'gen/{f}.png'):a=rd(f'gen/{f}.png');a=cv2.resize(tileable(tileable(a,60,0),60,1),(640,640),interpolation=cv2.INTER_AREA);src[n]=webp(curve(a,.92,.01,1.1,.72,(.95,1.,.96)) if n=='hay' else a,80 if n=='hay' else 82)
    if os.path.exists(W+'gen/noon.png'):
        a=rd('gen/noon.png');b=bl(a[...,2]-a[...,0],3).mean(1);z=int(np.argmin(np.diff(b[400:760])))+400;print('noon horizon',z);sk=cloud(np.clip(a[:z],0,1)**1.55*.90,.020,5,1.3,6.);src['noonsky']=webp(sk,84);ld=np.clip(a[z:],0,1)**.62*np.array([.70,.66,.62]);sd=rd('gen/f_sand.png')[:ld.shape[0]*2:2,::2];sd=np.tile(sd,(2,3,1))[:ld.shape[0],:ld.shape[1]];v=lum(sd);v=(v-bl(v,8));v=v/v.std();far=np.clip(np.arange(ld.shape[0])/160.,0,1)[:,None];src['noonland']=webp(cloud(ld*(1+.035*v*far)[...,None],.012,6,1.3),86)
    if os.path.exists(W+'gen/west_city.png'):
        g=cv2.resize(up('west_city',2048,768),(2048,760),interpolation=cv2.INTER_AREA);A=np.asarray(Image.open(W+'ref/west_city_a.png').convert('RGBA')).astype('f4')/255;al=A[...,3].copy()
        # (the towers alone: the house's own is what they are seen from)
        x0,x1,y1=150,965,640;p=bleed(g,al)[:y1,x0:x1];d=al[:y1,x0:x1].copy();Y,X=np.mgrid[0:y1,x0:x1];lim=np.interp(Y,[0,250,400,520,640],[920,925,920,900,840]);d*=np.clip((lim-X)/26,0,1);d*=np.clip((X-x0)/120,0,1);src['swell']=webp(p,84,d)
    write('night',src,{},None,"The filmed night: the tower's back, the town from above, the sky, the Pit, the desert (spike/three/set.js).")
if __name__=='__main__':
    for a in sys.argv[1:]:globals()[a]()
