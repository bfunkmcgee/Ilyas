# the shapes out of what the model made: a coarse grid, then twice finer only near the skin; the biggest piece kept, smoothed a little
import sys,torch,json,numpy as np,time,gc
sys.path.insert(0,'TripoSG');torch.set_num_threads(2);torch.set_grad_enabled(False)
from safetensors.torch import load_file
from triposg.models.autoencoders import TripoSGVAEModel
from skimage import measure
import trimesh,fast_simplification
BF=torch.bfloat16
c=json.load(open('tsg/vae/config.json'))
vae=TripoSGVAEModel(**{k:v for k,v in c.items() if k[0]!='_'})
sd=load_file('tsg/vae/diffusion_pytorch_model.safetensors');print(vae.load_state_dict({k:v.float() for k,v in sd.items()},strict=False,assign=True));vae.eval();del sd
def field(z,P):
    out=[];kv=None;q=vae.post_quant(z)
    with torch.autocast('cpu',dtype=BF):
        for i in range(0,len(P),40000):
            e=vae.embedder(torch.from_numpy(P[i:i+40000]).float()[None]);r,kv=vae.decoder(q,e,kv);out.append(r[0,:,0].float().numpy())
    return np.concatenate(out)
for n in sys.argv[1:]:
    t=time.time();z=torch.load(f'lat_{n}.pt').float();b=1.005;N=65
    ax=lambda N:np.linspace(-b,b,N);G=np.stack(np.meshgrid(ax(N),ax(N),ax(N),indexing='ij'),-1).reshape(-1,3).astype('f4');V=field(z,G).reshape(N,N,N);print(n,'coarse %.0fs'%(time.time()-t),V.min(),V.max(),flush=True)
    from scipy import ndimage as nd
    for lv in range(3):
        M=2*N-1;U=nd.zoom(V,M/N,order=1,grid_mode=False,mode='nearest');s=V>0;e=nd.binary_dilation(s,iterations=1)&~nd.binary_erosion(s,iterations=1);k=nd.zoom(e.astype('u1'),M/N,order=0,grid_mode=False,mode='nearest')>0;k=nd.binary_dilation(k) if lv<2 else k
        ix=np.argwhere(k);U[k]=field(z,(ix/(M-1)*2*b-b).astype('f4'));V=U;N=M;print(' ',N,len(ix),'%.0fs'%(time.time()-t),flush=True)
    v,f,_,_=measure.marching_cubes(V,0.);v=v/(N-1)*2*b-b;m=trimesh.Trimesh(v,f);p=max(m.split(only_watertight=False),key=lambda q:len(q.faces));trimesh.smoothing.filter_taubin(p,iterations=4);p.export(f'raw_{n}.ply');print(n,p.bounds.round(2).tolist(),len(p.faces),'%.0fs'%(time.time()-t),flush=True)
