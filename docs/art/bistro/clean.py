import cv2,numpy as np,torch
torch.set_num_threads(2)
net=torch.jit.load('big-lama.pt',map_location='cpu').eval()
def lama(im,mk):
    h,w=im.shape[:2];H,W=(h+7)//8*8,(w+7)//8*8
    a=cv2.copyMakeBorder(im,0,H-h,0,W-w,cv2.BORDER_REFLECT);m=cv2.copyMakeBorder(mk,0,H-h,0,W-w,cv2.BORDER_REFLECT)
    t=torch.from_numpy(a[:,:,::-1].copy()).permute(2,0,1)[None].float()/255;q=torch.from_numpy((m>127).astype(np.float32))[None,None]
    with torch.no_grad():o=net(t,q)[0].permute(1,2,0).numpy()
    return np.clip(o[:h,:w,::-1]*255,0,255).astype(np.uint8)
I=cv2.imread('../lantern-bistro-3.jpg');M=np.zeros(I.shape[:2],np.uint8)
def box(x0,y0,x1,y1):cv2.rectangle(M,(x0,y0),(x1,y1),255,-1)
def ell(x,y,a,b):cv2.ellipse(M,(x,y),(a,b),0,0,360,255,-1)
L=[(316,556,642),(616,526,612),(800,606,690),(848,444,530),(1026,536,614),(1342,518,604),(1409,606,700),(1461,441,530),(1848,521,614)]
for x,a,b in L:
    box(x-10,0,x+10,a+4);box(x-24,a,x+24,b)
for x,y in [(1461,490),(1848,570),(1418,655)]:ell(x,y,52,70)
def poly(p):cv2.fillPoly(M,[np.int32(p)],255)
poly([(196,600),(248,600),(248,730),(540,636),(548,1000),(60,1000),(80,760),(150,720),(196,730)])
box(536,840,640,1000);box(950,840,1000,1000)
poly([(1895,740),(1995,612),(2014,612),(2014,760),(2060,735),(2160,745),(2230,790),(2240,1000),(1810,1000),(1815,775),(1895,775)])
for b in [(1525,430,1596,476),(1634,446,1686,526),(1758,386,1822,430),(1870,426,1936,470),(1822,450,1886,494),(1858,526,1948,578),(1412,464,1488,556),(1498,530,1536,580),(1586,616,1646,652),(1418,634,1472,672),(1395,410,1440,470)]:box(*b)
# the zigzag vines
box(0,290,2576,313);box(0,716,205,741);box(612,716,694,741);box(950,716,1106,741);box(1302,716,1378,741);box(344,734,960,748);box(2006,316,2300,332);box(2494,316,2576,332)
cv2.imwrite('mask1.png',M)
O=I.copy();wall=M.copy();wall[1000:]=0
# in overlapping tiles, so that it fits in memory
for y0,y1 in [(0,470),(280,1000)]:
    for x0 in range(0,2576-300,560):
        x1=min(2576,x0+840);m=wall[y0:y1,x0:x1]
        if m.max()==0:continue
        r=lama(O[y0:y1,x0:x1],m);k=(m>127);core=np.zeros_like(m);cx0=0 if x0==0 else 140;cx1=(x1-x0) if x1==2576 else (x1-x0)-140;core[:,cx0:cx1]=1
        cut=0 if y0==0 else 80;core[:cut]=0
        if y0==0:core[-80:]=0
        s=k&(core>0);O[y0:y1,x0:x1][s]=r[s];wall[y0:y1,x0:x1][s]=0
        print(x0,y0,int(s.sum()),flush=True)
print('left',int((wall>0).sum()));cv2.imwrite('clean1.png',O)
