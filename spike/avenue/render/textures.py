"""The pictures laid on the model: python3 textures.py <out folder>

win2.png            windows, eight across and four down: three rows lit (curtains, blinds, a lamp, someone at the glass), the last dark
g<b>_col, _h, _wet  the ground of block b, 1560 game units along by 370 back from the house fronts, 4 pixels a unit: its colour, its
                    height (16 bit) and how wet it is. Each runs on into itself and into the others: only its middle is its own
g3_col, _h, _wet    our own pavement, 1170 units, running on into itself
"""
import os
import sys

import cv2
import numpy as np

from noise import joined

os.makedirs(sys.argv[1], exist_ok=True); os.chdir(sys.argv[1])

rs=np.random.RandomState(7)
# ---- windows: 8 across, 4 down (three rows lit, the last dark), each 128 x 224
W,H=128,224;at=np.zeros((H*4,W*8,3),np.float32);yy,xx=np.mgrid[0:H,0:W].astype(np.float32);u=xx/W;v=yy/H
tones=[[1,.60,.26],[1,.55,.20],[1,.66,.34],[1,.50,.18],[1,.62,.28],[1,.72,.44],[1,.52,.22],[1,.58,.24]]
for row in range(3):
    for k in range(8):
        n=row*8+k;r=np.random.RandomState(100+n);warm=np.array(tones[(k*3+row*5)%8],np.float32);lx,ly=r.uniform(.2,.8),r.uniform(.15,.8)
        g=np.exp(-(((u-lx)/r.uniform(.4,.65))**2+((v-ly)/r.uniform(.35,.6))**2))*.9+r.uniform(.12,.26);kind=n%6;img=g[...,None]*warm
        if kind in(0,3):   # curtains drawn back
            c=.17+.12*(v**1.4);f=.70+.30*np.sin(u*W*.55+np.sin(v*5)*1.2);m=((u<c)|(u>1-c)).astype(np.float32);m=cv2.GaussianBlur(m,(0,0),1.2);t=np.array([[1,.55,.45],[.80,.85,.55],[.7,.75,1],[1,.8,.6]][r.randint(4)],np.float32)
            img=(g*(1-m)+m*g*.55*f)[...,None]*warm*(1-m[...,None]+m[...,None]*t)
        elif kind==1: b=r.uniform(.25,.6);m=(v<b).astype(np.float32);img=(g*(1-m)+m*(.42+.05*np.sin(v*H*.9)))[...,None]*warm
        elif kind==4: f=.62+.38*np.sin(u*W*.42+np.sin(v*3+n)*1.4);img=(.34*f*(.6+.8*g))[...,None]*warm*np.array([1,.62,.45],np.float32)     # drawn right across
        elif kind==2: img=(g*(.8+.2*np.sin(u*W*.8+v*3)))[...,None]*warm
        b=np.zeros((H,W),np.float32)
        if n%3==1: cv2.ellipse(b,(int(40+r.rand()*50),150),(12,16),0,0,360,1,-1);cv2.rectangle(b,(20,206),(110,224),1,-1)
        if n%5==2:
            x=int(30+r.rand()*60);cv2.ellipse(b,(x,112),(10,13),0,0,360,1,-1);cv2.ellipse(b,(x,200),(24,70),0,0,360,1,-1)   # someone at the window
        if n%4==3:
            for i in range(26): cv2.ellipse(b,(int(64+r.randn()*18),int(196+r.randn()*12)),(10,3),r.randint(180),0,360,1,-1)
        if n%4==1: q=int(r.rand()*50+30);cv2.rectangle(b,(q,40),(q+22,74),1,-1)
        b=cv2.GaussianBlur(b,(0,0),1.4)[...,None];at[row*H:(row+1)*H,k*W:(k+1)*W]=img*(1-b*.84)
for k in range(8): at[3*H:,k*W:(k+1)*W]=(np.array([.012,.017,.018],np.float32)*(1+1.2*(1-v))[...,None])*(1-.6*((u<.2)|(u>.8))*(k%3==0))[...,None]
cv2.imwrite('win2.png',(np.clip(at[...,::-1],0,1)**(1/2.2)*255).astype(np.uint8))
# ---- the ground: x 0..156 (a block, joining itself), depth 0..-37 in the renderer's units; 40 pixels to one
S=40;LX=156.;D=37.;w,h=int(LX*S),int(D*S);Y,X=np.mgrid[0:h,0:w].astype(np.float32);x=X/S;d=Y/S;KF,KN=3.8,26.0
road=(d>KF)&(d<KN);win=np.clip(np.minimum(x,LX-x)/9,0,1);win=win*win*(3-2*win)
LAMPS=[[130,390,910,1170,1430],[130,390,650,1040,1300],[130,610,780,1170,1430]]
big0,mid0=joined(h,w,24,9,5,1),joined(h,w,160,40,4,2);fine=np.random.RandomState(3).rand(h,w).astype(np.float32);fine=cv2.GaussianBlur(fine,(0,0),.8);fine=(fine-fine.mean())/fine.std()
rip=joined(h,w,128,330,3,9)-.5;wear=np.clip((joined(h,w,400,90,3,12)-.36)*6,0,1)*np.clip((joined(h,w,54,20,3,13)-.25)*4,0,1)
lane=np.zeros((h,w),np.float32)
for c in(6.2,11.2,17.2,22.8):
    for s in(-1.05,1.05): lane+=np.exp(-((d-c-s)/.55)**2)
gut=np.exp(-((d-KF-.35)/.55)**2)
for B in range(3):
    big=big0*(1-win)+joined(h,w,24,9,5,20+B)*win;mid=mid0
    raw=np.clip((big-.5)*5+lane*.34+gut*.55-.18+(mid-.5)*.9,0,1);raw=np.where(road,raw,np.clip((big-.56)*5+(mid-.5)*.8,0,1))
    pud=np.where(road,np.clip(.48+.55*np.clip((raw-.36)*3.2,0,1)+(mid-.5)*.9,0,1),np.clip(.22+(raw-.35)*1.8,0,1)).astype(np.float32);pud=cv2.GaussianBlur(pud,(0,0),1.2)
    hgt=.5+.030*np.clip(fine,-2.5,2.5)*(1-.93*pud)+.10*(mid-.5)*(1-pud)+.085*rip*np.clip(pud*1.3,0,1)
    R=np.zeros((h,w),np.float32)
    for lx in LAMPS[B]: r=np.hypot(x-lx/10-1.6,d-6.4);R+=np.sin(r*13)*np.exp(-r*.75)*np.clip(r*2,0,1)
    hgt+=.055*R*np.clip(pud*1.6,0,1);col=np.full((h,w),.045,np.float32)*(1+.55*(mid-.5)+.10*np.clip(fine,-2,3));col*=1-.35*pud
    rr=np.random.RandomState(5+B)
    for sx in rr.uniform(8,148,7):
        p=[(sx,KF)]
        for i in range(1,16): p.append((p[-1][0]+rr.randn()*.35,KF+i*(KN-KF)/15))
        m=np.zeros((h,w),np.float32);cv2.polylines(m,[np.array([(int(a*S),int(b*S)) for a,b in p])],False,1,3,cv2.LINE_AA);col=col*(1-m)+.012*m;hgt+=m*.03
    for cx,cd in zip(rr.uniform(10,146,4),(13,19.5,9,22)):
        r=np.hypot(x-cx,d-cd);m=(r<1.15).astype(np.float32);col=col*(1-m)+m*(.03+.03*(np.sin(r*18)>0));hgt=np.where(r<1.15,.5+.05*(np.sin(r*18)>0)*(1-.5*pud),hgt);hgt-=.12*np.exp(-((r-1.18)/.05)**2)
    P=np.zeros((h,w),np.float32)
    for c in(9.3,20.3): P+=((np.abs(d-c)<.16)&(((x+2)%7.8)<3.8)).astype(np.float32)
    Q=((np.abs(d-14.65)<.10)|(np.abs(d-15.05)<.10)).astype(np.float32);P*=np.clip(wear*1.5,0,1);Q*=np.clip(wear*1.4,0,1);pud=pud*(1-.75*np.clip(P+Q,0,1))
    c3=col[...,None]*np.array([1.0,.97,.95],np.float32);c3=c3*(1-P[...,None])+P[...,None]*np.array([.80,.77,.68],np.float32);c3=c3*(1-Q[...,None])+Q[...,None]*np.array([.75,.44,.09],np.float32)
    for a,b in((0,KF),(KN,D)):
        m=(d>=a)&(d<b);rw=np.floor((d-a)/1.27);fx=(x+(rw%2)*1.625)/3.25;ix=np.floor(fx)%48;tone=(np.sin((ix*7+rw*131)*12.9898)*43758.5453)%1
        j=(np.minimum(fx%1,1-fx%1)*3.25<.045)|(np.minimum((d-a)/1.27%1,1-(d-a)/1.27%1)*1.27<.045);s=(.10+.06*tone)*(1+.6*(mid-.5))*(1-.3*pud);s=np.where(j,.02,s)
        c3=np.where(m[...,None],s[...,None]*np.array([1,.94,.86],np.float32),c3);hgt=np.where(m,.5+.03*np.clip(fine,-2,2)*(1-.9*pud)+.05*(tone-.5)+np.where(j,-.16,0)*(1-.6*pud),hgt)
    cv2.imwrite(f'g{B}_col.png',(np.clip(c3[...,::-1],0,1)**(1/2.2)*255).astype(np.uint8));cv2.imwrite(f'g{B}_h.png',(np.clip(hgt,0,1)*65535).astype(np.uint16));cv2.imwrite(f'g{B}_wet.png',(np.clip(pud,0,1)*255).astype(np.uint8))

# ---- our own pavement ----
S=40;LX=117.;D=26.;w,h=int(LX*S),int(D*S);Y,X=np.mgrid[0:h,0:w].astype(np.float32);x=X/S;d=Y/S
mid=joined(h,w,120,30,4,2);big=joined(h,w,16,5,5,1);fine=np.random.RandomState(3).rand(h,w).astype(np.float32);fine=cv2.GaussianBlur(fine,(0,0),.8);fine=(fine-fine.mean())/fine.std();pud=np.clip(.10+(big-.5)*4.5+(mid-.5)*.8,0,1).astype(np.float32)
rw=np.floor(d/1.27);fx=(x+(rw%2)*1.625)/3.25;ix=np.floor(fx)%36;tone=(np.sin((ix*7+rw*131)*12.9898)*43758.5453)%1;j=(np.minimum(fx%1,1-fx%1)*3.25<.045)|(np.minimum(d/1.27%1,1-d/1.27%1)*1.27<.045);s=(.10+.06*tone)*(1+.6*(mid-.5))*(1-.3*pud);s=np.where(j,.02,s)
rip=joined(h,w,96,60,3,9)-.5;hgt=.5+.03*np.clip(fine,-2,2)*(1-.9*pud)+.05*(tone-.5)+np.where(j,-.16,0)*(1-.6*pud)+.07*rip*pud
rl=np.random.RandomState(4);c3=s[...,None]*np.array([1,.94,.86],np.float32)
for i in range(90): cv2.ellipse(c3,(int(rl.rand()*w),int(rl.rand()**1.6*h)),(9,4),rl.randint(180),0,360,(.16*rl.rand()+.05,.09*rl.rand()+.03,.02),-1,cv2.LINE_AA)
cv2.imwrite('g3_col.png',(np.clip(c3[...,::-1],0,1)**(1/2.2)*255).astype(np.uint8));cv2.imwrite('g3_h.png',(np.clip(hgt,0,1)*65535).astype(np.uint16));cv2.imwrite('g3_wet.png',(np.clip(pud,0,1)*255).astype(np.uint8))
