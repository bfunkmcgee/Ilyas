import torch,numpy as np,cv2,os
torch.set_num_threads(2);M=None
def lama(im,mask,pad=0):
    "im: BGR uint8, mask: uint8 >0 = fill"
    global M
    if M is None:M=torch.jit.load(os.path.join(os.path.dirname(os.path.abspath(__file__)),'big-lama.pt'),map_location='cpu').eval()
    h,w=im.shape[:2];H,W=(h+7)//8*8,(w+7)//8*8
    a=cv2.copyMakeBorder(im,0,H-h,0,W-w,cv2.BORDER_REFLECT);m=cv2.copyMakeBorder(mask,0,H-h,0,W-w,cv2.BORDER_REFLECT)
    t=torch.from_numpy(a[...,::-1].copy()).permute(2,0,1)[None].float()/255;mm=torch.from_numpy((m>0).astype(np.float32))[None,None]
    with torch.no_grad():o=M(t,mm)[0].permute(1,2,0).numpy()
    o=(np.clip(o,0,1)*255).astype(np.uint8)[...,::-1][:h,:w]
    k=cv2.GaussianBlur((mask>0).astype(np.float32),(0,0),1.2)[...,None];k=np.maximum(k,(mask>0)[...,None])
    return (im*(1-k)+o*k).astype(np.uint8)
def fillp(im,ops,base=(0,0),grow=5,tile=None):
    "ops: list of rects (x0,y0,x1,y1) or polygons [(x,y)...], in picture coords; done in local windows, one after another"
    out=im.copy();bx,by=base
    for op in ops:
        m=np.zeros(out.shape[:2],np.uint8)
        for q in (op if isinstance(op[0],(tuple,list)) and isinstance(op[0][0],(tuple,list)) or isinstance(op,list) and isinstance(op[0],tuple) and len(op[0])==4 else [op]):
            if len(q)==4 and not isinstance(q[0],(tuple,list)):cv2.rectangle(m,(q[0]-bx,q[1]-by),(q[2]-bx,q[3]-by),255,-1)
            else:cv2.fillPoly(m,[np.array([(x-bx,y-by) for x,y in q],np.int32)],255)
        m=cv2.dilate(m,np.ones((grow,grow),np.uint8))
        ys,xs=np.where(m);p=170;y0,y1,x0,x1=max(0,ys.min()-p),min(out.shape[0],ys.max()+p),max(0,xs.min()-p),min(out.shape[1],xs.max()+p)
        out[y0:y1,x0:x1]=lama(out[y0:y1,x0:x1],m[y0:y1,x0:x1])
    return out
