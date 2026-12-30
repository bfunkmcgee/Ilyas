from PIL import Image
import numpy as np,cv2
P={'moon':(0,'118,55 122,36 150,30 185,38 190,62 208,92 212,120 205,150 212,165 203,178 208,215 228,240 222,262 205,280 208,310 205,335 190,350 196,380 197,455 205,500 218,560 214,620 190,700 185,780 178,880 205,955 245,980 240,992 40,992 48,900 30,860 22,800 35,700 34,560 38,470 55,455 46,420 48,385 60,370 62,345 55,310 45,250 50,215 72,198 105,190 110,165 102,130 105,98'),
'judge':(414,'535,60 560,40 600,48 615,80 613,110 598,137 578,150 590,165 620,180 655,165 690,158 720,170 718,188 660,196 640,205 650,215 660,212 668,220 685,230 684,245 655,285 630,295 615,310 612,345 640,355 645,378 625,392 612,400 612,425 640,435 640,460 618,470 620,505 640,515 632,540 620,548 632,575 632,595 620,605 640,640 655,690 655,738 490,738 490,690 478,660 500,600 480,550 484,530 500,515 484,480 480,460 500,425 484,400 482,360 498,345 482,325 484,305 512,284 520,260 500,230 490,190 495,165 535,145 545,120 535,95'),
'hand':(810,'985,70 1005,48 1040,48 1060,70 1064,110 1078,140 1085,150 1105,165 1112,200 1112,300 1118,350 1132,370 1128,400 1118,425 1100,420 1090,395 1092,440 1105,500 1120,560 1112,640 1115,690 1110,735 940,735 955,690 972,660 968,560 975,440 965,360 968,345 945,360 925,380 895,425 862,405 865,378 895,362 930,330 955,290 968,240 972,190 990,170 1010,155 1018,145 1000,130 988,100'),
'lamp':(1179,'1255,105 1275,88 1305,92 1330,120 1345,170 1370,205 1420,245 1455,240 1475,235 1478,210 1460,205 1435,200 1425,175 1432,140 1430,100 1428,68 1455,75 1480,80 1515,60 1540,80 1560,120 1570,170 1590,200 1592,250 1575,290 1585,340 1590,400 1590,480 1595,540 1590,600 1570,610 1580,700 1590,800 1590,995 1430,995 1430,900 1425,800 1430,700 1415,600 1410,500 1395,480 1385,440 1400,380 1415,320 1420,282 1385,275 1340,245 1310,200 1290,140 1275,120 1262,125')}
RAIL={'moon':880,'judge':672,'hand':672,'lamp':900}
out=[]
for k,(ox,s) in P.items():
    im=cv2.imread(f'big_{k}.png');p=np.array([[(float(a)-ox)/.6,float(b)/.6] for a,b in (q.split(',') for q in s.split())]).astype(np.int32)
    h,w=im.shape[:2];m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[p],255);yr=int(RAIL[k]/.6)
    e=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
    gm=np.full((h,w),cv2.GC_BGD,np.uint8);gm[cv2.dilate(m,e(15))>0]=cv2.GC_PR_BGD;gm[m>0]=cv2.GC_PR_FGD;gm[cv2.erode(m,e(21))>0]=cv2.GC_FGD
    b0,f0=np.zeros((1,65)),np.zeros((1,65));cv2.grabCut(im,gm,None,b0,f0,4,cv2.GC_INIT_WITH_MASK)
    g=np.where((gm==1)|(gm==3),255,0).astype(np.uint8);g=cv2.morphologyEx(cv2.morphologyEx(g,cv2.MORPH_OPEN,e(7)),cv2.MORPH_CLOSE,e(9));g[yr-6:]=m[yr-6:]
    # the bars: brighter and thinner than the stone behind
    roi=im[yr-8:].copy();hsv=cv2.cvtColor(roi,cv2.COLOR_BGR2HSV);L=cv2.cvtColor(roi,cv2.COLOR_BGR2GRAY).astype(np.float32)
    th=cv2.morphologyEx(L,cv2.MORPH_TOPHAT,cv2.getStructuringElement(cv2.MORPH_RECT,(41,1)));bar=(th>14).astype(np.uint8);bar=cv2.morphologyEx(bar,cv2.MORPH_OPEN,np.ones((25,1),np.uint8));bar[:26]=1;bar=cv2.dilate(bar,np.ones((3,13),np.uint8))
    bar[g[yr-8:]==0]=0;fill=cv2.inpaint(roi,bar,9,cv2.INPAINT_TELEA);im[yr-8:]=fill
    n,lab,st,_=cv2.connectedComponentsWithStats(g);big=1+np.argmax(st[1:,4]);g=np.where(lab==big,255,0).astype(np.uint8);g=cv2.GaussianBlur(g,(0,0),1.6)
    # open the light a little, and square it on white
    f=im.astype(np.float32)/255;f=np.clip(f*1.35,0,1)**.85;a=(g/255.)[...,None];ys,xs=np.where(g>40);x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max();S=int(max(x1-x0,y1-y0)/.9);C=np.ones((S,S,3),np.float32);A=np.zeros((S,S),np.float32)
    ox2,oy2=(S-(x1-x0))//2,(S-(y1-y0))//2;crop=(f*a+1-a)[y0:y1,x0:x1];C[oy2:oy2+y1-y0,ox2:ox2+x1-x0]=crop;A[oy2:oy2+y1-y0,ox2:ox2+x1-x0]=a[y0:y1,x0:x1,0]
    C=cv2.resize(C,(1024,1024),interpolation=cv2.INTER_AREA);cv2.imwrite(f'in_{k}.png',(C*255).astype(np.uint8));out.append(cv2.resize(C,(500,500),interpolation=cv2.INTER_AREA))
cv2.imwrite('in.jpg',(np.hstack(out)*255).astype(np.uint8))
