# up.py in.png out.png [scale] : Real-ESRGAN x4 in tiles, brought to the size wanted
import sys,torch,numpy as np
from PIL import Image
from spandrel import ModelLoader
torch.set_grad_enabled(False);torch.set_num_threads(2)
M=None
def up(im,W,H):
    global M
    if M is None:M=ModelLoader(device='cpu').load_from_file('/home/claude/gen/m/esr.pth').model.eval().to(torch.bfloat16).to(memory_format=torch.channels_last)
    a=np.asarray(im.convert('RGB')).astype('f4')/255;h,w,_=a.shape;out=np.zeros((h*4,w*4,3),'f4');T=256;P=16
    for y in range(0,h,T):
        for x in range(0,w,T):
            y0,y1,x0,x1=max(0,y-P),min(h,y+T+P),max(0,x-P),min(w,x+T+P)
            t=torch.from_numpy(a[y0:y1,x0:x1]).permute(2,0,1)[None].to(torch.bfloat16).to(memory_format=torch.channels_last)
            r=M(t)[0].float().permute(1,2,0).numpy();ye,xe=min(h,y+T),min(w,x+T)
            out[y*4:ye*4,x*4:xe*4]=r[(y-y0)*4:(ye-y0)*4,(x-x0)*4:(xe-x0)*4]
    return Image.fromarray((out.clip(0,1)*255).round().astype('u1')).resize((W,H),Image.LANCZOS)
if __name__=='__main__':
    im=Image.open(sys.argv[1]);k=float(sys.argv[3]) if len(sys.argv)>3 else 2.4;up(im,int(im.width*k),int(im.height*k)).save(sys.argv[2])
