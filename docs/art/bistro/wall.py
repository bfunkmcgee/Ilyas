import cv2,numpy as np
from gild import *
O=cv2.imread('clean2.png').astype(np.float32)
# the blue flecks left where the chains were, on the ceiling
for x in (316,616,800,848,1026,1342,1409,1461,1848):
    r=O[0:300,x-14:x+15];g=r.mean(2,keepdims=True);O[0:300,x-14:x+15]=g*np.array([.8,.95,1.12])*.92+r*.08
# the sign: its board wiped, a warm fall of light from its lamp, the name again in relief; the vine under it
b=(slice(353,414),slice(1050,1363));H,W=61,313;yy,xx=np.mgrid[0:H,0:W];base=np.array([20,19,13])[None,None]*(1.15-.5*(yy/H))[...,None]+np.array([40,72,104])[None,None]*np.exp(-(((xx-157)/110)**2+((yy+6)/26)**2))[...,None]*.42
O[b]=base+np.random.default_rng(4).normal(0,1.6,(H,W,1))
nm=rd('name');cv2.circle(nm,(618,52),7,1.,-1)
gild(O,nm,517-75,86-22-.5,150,34,r=5,bright=1.02,rnd=2.4,seed=5)
v=rd('rail');gild(O,v[:, :int(120*6)],517-60,86+5.4-1.5,120,9*.8,r=2,bright=.8,rnd=.8,shadow=.5)
# KITCHEN, cut in its brass
b=(slice(541,559),slice(1168,1243));p=O[545:556,1160:1166].mean((0,1));q=np.random.default_rng(9);O[b]=p*(1.12-.3*np.linspace(0,1,18))[:,None,None]+cv2.GaussianBlur(q.normal(0,9,(18,75)).astype(np.float32),(0,0),sigmaX=4,sigmaY=.5)[...,None]
K=rd('kitchen');x0,y0=int(1205.5-44*2.28/2),int(550-12*2.26/2);k=cv2.resize(K,(int(44*2.28),int(12*2.26)),interpolation=cv2.INTER_AREA);h,w=k.shape;R=O[y0:y0+h,x0:x0+w];lo=np.roll(np.roll(k,1,0),1,1);R[:]=R*(1-lo[...,None]*.55)+lo[...,None]*.55*np.array([150,205,235]);R[:]=R*(1-k[...,None]*.94)+k[...,None]*.94*np.array([10,20,34])
# the vines, where they had zigzagged
c=rd('cornice');gild(O,c[:, :1132*6],-12,44.6-6.4,1132,14*.92,r=2.6,bright=.74,rnd=.9,seed=11)
r=rd('rail')
def railbit(x0,x1,dy=0,br=.86):  # picture pixels
    a=(x0-OX)/SX;n=(x1-x0)/SX;s=int((a+20)*6);gild(O,r[:,s:s+int(n*6)],a,232.4-4.1+dy,n,8.2,r=2.2,bright=br,rnd=.8,shadow=.5,seed=abs(int(x0))+2)
for a,z in ((-4,344),(612,684),(954,1106),(1304,1379)):railbit(a,z)
bb=rd('bar')
for a,z in ((2008,2296),(2512,2576)):
    n=(z-a)/SX;gild(O,bb[:, :int(n*6)],(a-OX)/SX,55-4.4,n,9*.9,r=2,bright=.8,rnd=.8,shadow=.5)
cv2.imwrite('wall_core.png',np.clip(O,0,255).astype(np.uint8))
# ---- the whole wall, world x -150 to 1132 and y -90 to 293, at 2.28 pixels a unit both ways: past the picture's sides it is turned over
K=2.28;WX0,WX1,WY0,WY1=-150,1132,-90,293
W=int(round((WX1-WX0)*K));H=int(round((WY1-WY0)*K))
E=cv2.copyMakeBorder(O,8,0,330,60,cv2.BORDER_REFLECT_101)
# (turned over, the left end would have the same picture twice: his other room's painting of the towers hangs there, cut from his first)
p1=cv2.imread('../lantern-bistro-1.jpg').astype(np.float32);pic=cv2.resize(p1[205:560,1290:1555],(126,165),interpolation=cv2.INTER_AREA)*.95
def hang(X0):E[8+435:8+600,X0:X0+126]=pic
hang(330-298)
M=np.float32([[K/SX,0,(-(330+OX)/SX*K) -WX0*K],[0,K/SY,(-(8+OY)/SY*K)-WY0*K]])
F=cv2.warpAffine(E,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
F=np.clip(F,0,255);cv2.imwrite('wall.png',F.astype(np.uint8));print(W,H)
