# the menu's slate: "tonight" in the game's own hand, and chalk strokes for what is on (no made-up writing)
import cv2,numpy as np
H,W=512,380;q=np.random.default_rng(3);b=np.full((H,W,3),(26,24,22),np.float32)+cv2.GaussianBlur(q.normal(0,60,(H,W)).astype(np.float32),(0,0),9)[...,None]*.9+cv2.GaussianBlur(q.normal(0,60,(H,W)).astype(np.float32),(0,0),sigmaX=40,sigmaY=3)[...,None]*.5
ch=np.array((214,224,230),np.float32);w=cv2.imread('w_tonight.png',0);w=cv2.resize(w,(int(W*1.30),int(W*1.30*w.shape[0]/w.shape[1])),interpolation=cv2.INTER_AREA).astype(np.float32)/255;x=(w.shape[1]-W)//2;w=w[:,x:x+W]
n=.55+.45*np.clip(cv2.GaussianBlur(q.normal(0,1,w.shape).astype(np.float32),(0,0),1.1)*1.6+.6,0,1);b[14:14+w.shape[0]]=b[14:14+w.shape[0]]*(1-(w*n)[...,None])+ch*(w*n)[...,None]
for i,y in enumerate(range(200,430,38)):
    l=q.uniform(.45,.72)*W;p=[(W/2-l/2+t*l,y+q.normal(0,2.2)) for t in np.linspace(0,1,26)];m=np.zeros((H,W),np.float32);cv2.polylines(m,[np.int32(p)],False,.62,4,cv2.LINE_AA);m*=.4+.6*np.clip(cv2.GaussianBlur(q.normal(0,1,(H,W)).astype(np.float32),(0,0),1.3)*1.8+.5,0,1);b=b*(1-m[...,None])+ch*m[...,None]
cv2.imwrite('board.png',np.clip(b,0,255).astype(np.uint8))
