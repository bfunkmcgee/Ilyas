import re,numpy as np,cv2
src=open('cut.py').read();P=eval(src[src.index("P={")+2:src.index("RAIL={")])
P['hand']=(810,P['hand'][1].replace("1132,370 1128,400 1118,425 1100,420 1090,395 1092,440 1105,500 1120,560 1112,640 1115,690 1110,735 940,735 955,690 972,660 968,560","1132,370 1128,400 1118,425 1100,420 1088,395 1090,440 1097,500 1105,560 1112,620 1110,668 958,668 968,640 968,560"))
P['lamp']=(1179,P['lamp'][1].replace("1590,800 1590,995 1430,995 1430,900 1425,800","1590,800 1590,893 1430,893 1430,870 1425,800"))
e=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n));out=[]
for k in ('hand','lamp'):
    ox,s=P[k];im=cv2.imread(f'big_{k}.png');p=np.array([[(float(a)-ox)/.6,float(b)/.6] for a,b in (q.split(',') for q in s.split())]).astype(np.int32);h,w=im.shape[:2];m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[p],255)
    gm=np.full((h,w),cv2.GC_BGD,np.uint8);gm[cv2.dilate(m,e(9))>0]=cv2.GC_PR_BGD;gm[m>0]=cv2.GC_PR_FGD;gm[cv2.erode(m,e(13))>0]=cv2.GC_FGD;b0,f0=np.zeros((1,65)),np.zeros((1,65));cv2.grabCut(im,gm,None,b0,f0,4,cv2.GC_INIT_WITH_MASK);g=np.where((gm==1)|(gm==3),255,0).astype(np.uint8)
    g=cv2.medianBlur(cv2.morphologyEx(cv2.morphologyEx(g,cv2.MORPH_CLOSE,e(11)),cv2.MORPH_OPEN,e(11)),25)
    if k=='lamp':
        pad=90;im=cv2.copyMakeBorder(im,0,0,0,pad,cv2.BORDER_REPLICATE);g=cv2.copyMakeBorder(g,0,0,0,pad,cv2.BORDER_CONSTANT);o=im.copy()
        for y in range(h):
            xs=np.where(g[y]>0)[0]
            if len(xs)<30 or xs[-1]<w*.86:continue
            x1=min(xs[-1],int(1588-ox)/.6*1.);x1=int(x1)-3;n=int(np.interp(y*.6,[150,235,300,390,480,570,680,893],[2,34,38,16,32,46,36,34]))
            for i in range(n):t=i/n;im[y,x1+i]=(o[y,max(0,x1-1-i)].astype('f4')*(1-.5*t*t)).astype('u1')
            g[y,x1:x1+n]=255;g[y,x1+n:]=0
        im[:,w-6:]=cv2.GaussianBlur(im,(0,0),1.5)[:,w-6:]
    n,lab,st,_=cv2.connectedComponentsWithStats(g);g=np.where(lab==1+np.argmax(st[1:,4]),255,0).astype(np.uint8);g=cv2.GaussianBlur(np.where(cv2.GaussianBlur(g.astype('f4'),(0,0),4)>127,255,0).astype(np.uint8),(0,0),1.4)
    f=np.clip(np.clip(im.astype('f4')/255*(1.35 if k=='hand' else 1.2),0,1)**.88,0,1);a=(g/255.)[...,None];ys,xs=np.where(g>40);x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max();S=int(max(x1-x0,y1-y0)/.9);C=np.ones((S,S,3),'f4');u,v=(S-(x1-x0))//2,(S-(y1-y0))//2;C[v:v+y1-y0,u:u+x1-x0]=(f*a+1-a)[y0:y1,x0:x1]
    C=cv2.resize(C,(1024,1024),interpolation=cv2.INTER_AREA);cv2.imwrite(f'in_{k}.png',(C*255).astype('u1'));out.append(cv2.resize(C,(620,620),interpolation=cv2.INTER_AREA))
cv2.imwrite('in2.jpg',(np.hstack(out)*255).astype('u1'))
