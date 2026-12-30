import sys,torch,time,gc,numpy as np
sys.path.insert(0,'TripoSG');torch.set_num_threads(2);torch.set_grad_enabled(False)
from safetensors.torch import safe_open
from PIL import Image
from transformers import Dinov2Model,AutoImageProcessor
from triposg.models.transformers import TripoSGDiTModel
from triposg.models.autoencoders import TripoSGVAEModel
from triposg.schedulers import RectifiedFlowScheduler
import json,os
D='tsg/';BF=torch.bfloat16
names=sys.argv[1:];N=2048;ST=int(os.environ.get('ST',30));G=7.
fe=AutoImageProcessor.from_pretrained(D+'feature_extractor_dinov2');enc=Dinov2Model.from_pretrained(D+'image_encoder_dinov2',torch_dtype=torch.float32).eval()
E={n:enc(fe(images=Image.open(f'in_{n}.png').convert('RGB'),return_tensors='pt').pixel_values).last_hidden_state.to(BF) for n in names};del enc;gc.collect()
print({k:v.shape for k,v in E.items()},flush=True)
c=json.load(open(D+'transformer/config.json'));
with torch.device('meta'):tr=TripoSGDiTModel(**{k:v for k,v in c.items() if k[0]!='_'})
sd={}
with safe_open(D+'transformer/diffusion_pytorch_model.safetensors','pt') as f:
    for k in f.keys():sd[k]=f.get_tensor(k).to(BF)
m=tr.load_state_dict(sd,strict=False,assign=True);print(m,flush=True);tr.eval();del sd;gc.collect()
for n in names:
    if os.path.exists(f'lat_{n}.pt'):continue
    s=RectifiedFlowScheduler.from_pretrained(D+'scheduler');s.set_timesteps(ST);g=torch.Generator().manual_seed(int(os.environ.get('SEED',42)));x=torch.randn(1,N,64,generator=g);e=torch.cat([torch.zeros_like(E[n]),E[n]]);t0=time.time()
    for i,t in enumerate(s.timesteps):
        v=tr(torch.cat([x]*2).to(BF),t.expand(2),encoder_hidden_states=e,return_dict=False)[0].float();a,b=v.chunk(2);x=s.step(a+G*(b-a),t,x,return_dict=False)[0].float()
        if i in(0,1):print(n,i,'%.0fs'%(time.time()-t0),flush=True)
    torch.save(x,f'lat_{n}.pt');print(n,'%.0fs'%(time.time()-t0),flush=True)
