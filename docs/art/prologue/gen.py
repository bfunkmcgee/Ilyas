# gen.py jobs.json : pictures from the game's own layouts. A job: {out, prompt, refs:[png..], init:png, s:strength, w, h, seed, n}
import sys,json,time,os,hashlib,math,gc
import numpy as np, torch
from PIL import Image
torch.set_num_threads(2);torch.set_grad_enabled(False)
D='/home/claude/gen/k/';DT=torch.bfloat16
from safetensors.torch import load_file
def text_enc():
    from transformers import AutoTokenizer,Qwen3Config,Qwen3ForCausalLM
    tok=AutoTokenizer.from_pretrained(D+'tokenizer');c=Qwen3Config.from_pretrained(D+'text_encoder');c.num_hidden_layers=28
    if getattr(c,'layer_types',None):c.layer_types=c.layer_types[:28]
    c._attn_implementation='sdpa'
    with torch.device('meta'):m=Qwen3ForCausalLM(c)
    sd={};
    for f in('model-00001-of-00002','model-00002-of-00002'):sd.update(load_file(D+f'text_encoder/{f}.safetensors'))
    own=set(k for k,_ in m.named_parameters());m.load_state_dict({k:v for k,v in sd.items() if k in own},assign=True,strict=False);m.tie_weights()
    m.model.rotary_emb=type(m.model.rotary_emb)(c)
    return tok,m.eval()
def embed(prompts):
    out={};todo=[]
    for p in dict.fromkeys(prompts):
        f='/home/claude/work/gen/te_'+hashlib.md5(p.encode()).hexdigest()[:12]+'.pt'
        if os.path.exists(f):out[p]=torch.load(f)
        else:todo.append((p,f))
    if todo:
        t=time.time();tok,m=text_enc()
        for p,f in todo:
            s=tok.apply_chat_template([{'role':'user','content':p}],tokenize=False,add_generation_prompt=True,enable_thinking=False)
            q=tok(s,return_tensors='pt',padding='max_length',truncation=True,max_length=512)
            o=m.model(input_ids=q['input_ids'],attention_mask=q['attention_mask'],output_hidden_states=True,use_cache=False)
            e=torch.stack([o.hidden_states[k] for k in(9,18,27)],1);b,c,l,d=e.shape;e=e.permute(0,2,1,3).reshape(b,l,c*d).to(DT)
            torch.save(e.clone(),f);out[p]=e
        print('text',len(todo),'%.0fs'%(time.time()-t),flush=True);del m,tok;gc.collect()
    return out
from diffusers import AutoencoderKLFlux2,Flux2Transformer2DModel
from diffusers.pipelines.flux2.pipeline_flux2_klein import Flux2KleinPipeline as P,compute_empirical_mu
def load():
    vae=AutoencoderKLFlux2.from_pretrained(D+'vae',torch_dtype=DT).eval().to(memory_format=torch.channels_last)
    c=Flux2Transformer2DModel.load_config(D+'transformer')
    with torch.device('meta'):tr=Flux2Transformer2DModel.from_config(c)
    tr.load_state_dict(load_file(D+'transformer/diffusion_pytorch_model.safetensors'),assign=True,strict=True)
    return vae,tr.eval()
def ids_img(h,w,t=0):return torch.cartesian_prod(torch.tensor([t]),torch.arange(h),torch.arange(w),torch.arange(1))[None]
def ids_txt(L):return torch.cartesian_prod(torch.arange(1),torch.arange(1),torch.arange(1),torch.arange(L))[None]
def pil(x,w=None,h=None):
    im=Image.open(x).convert('RGB') if isinstance(x,str) else x.convert('RGB')
    return im.resize((w,h),Image.LANCZOS) if w else im
class G:
    def __init__(s):s.vae,s.tr=load();s.m=s.vae.bn.running_mean.view(1,-1,1,1).float();s.sd=torch.sqrt(s.vae.bn.running_var.view(1,-1,1,1).float()+s.vae.config.batch_norm_eps)
    def enc(s,im):
        x=torch.from_numpy(np.asarray(im).astype('f4')/127.5-1).permute(2,0,1)[None].to(DT).contiguous(memory_format=torch.channels_last);z=s.vae.encode(x).latent_dist.mode().float()
        b,c,h,w=z.shape;z=z.view(b,c,h//2,2,w//2,2).permute(0,1,3,5,2,4).reshape(b,c*4,h//2,w//2);return (z-s.m)/s.sd
    def dec(s,z):
        z=z*s.sd+s.m;b,c,h,w=z.shape;z=z.reshape(b,c//4,2,2,h,w).permute(0,1,4,2,5,3).reshape(b,c//4,h*2,w*2)
        x=s.vae.decode(z.to(DT).contiguous(memory_format=torch.channels_last),return_dict=False)[0].float();return Image.fromarray(((x[0].permute(1,2,0).clamp(-1,1)+1)*127.5).round().byte().numpy())
    def run(s,j,emb):
        w,h=j['w']//16*16,j['h']//16*16;n=j.get('n',4);lh,lw=h//16,w//16;g=torch.Generator().manual_seed(j.get('seed',1))
        x=torch.randn(1,128,lh,lw,generator=g)
        mu=compute_empirical_mu(image_seq_len=lh*lw,num_steps=n);sg=np.linspace(1,1/n,n);sg=np.exp(mu)/(np.exp(mu)+(1/sg-1));sg=list(sg)
        st=j.get('s',1.0)
        if j.get('init') and st<1:
            x0=s.enc(pil(j['init'],w,h));sg=[q for q in sg if q<st*.98];sg=[st]+sg
            if len(sg)<2:sg=[st,st*.5]
            x=(1-st)*x0+st*x
        sg=sg+[0.0];R=[];I=[]
        for i,r in enumerate(j.get('refs',[])):
            im=pil(r);k=min(1,math.sqrt(j.get('refpx',w*h)/(im.width*im.height)));rw,rh=int(im.width*k)//16*16,int(im.height*k)//16*16
            z=s.enc(im.resize((rw,rh),Image.LANCZOS));R.append(z.flatten(2).transpose(1,2));I.append(ids_img(rh//16,rw//16,10+10*i))
        L=x.flatten(2).transpose(1,2);iid=torch.cat([ids_img(lh,lw)]+I,1);tid=ids_txt(emb.shape[1]);N=L.shape[1]
        for a,b in zip(sg[:-1],sg[1:]):
            v=s.tr(hidden_states=torch.cat([L]+R,1).to(DT),timestep=torch.tensor([a],dtype=DT),guidance=None,encoder_hidden_states=emb,txt_ids=tid,img_ids=iid,return_dict=False)[0][:,:N].float()
            L=L+(b-a)*v
        return s.dec(L.transpose(1,2).reshape(1,128,lh,lw))
if __name__=='__main__':
    J=json.load(open(sys.argv[1]));J=[j for j in J if j.get('again') or not os.path.exists(j['out'])]
    E=embed([j['prompt'] for j in J]);g=G()
    for j in J:
        t=time.time();im=g.run(j,E[j['prompt']]);im.save(j['out']);print(j['out'],im.size,'%.0fs'%(time.time()-t),flush=True)
