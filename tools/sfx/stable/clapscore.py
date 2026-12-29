import torch, numpy as np, soundfile as sf, librosa
from transformers import ClapModel, ClapProcessor
torch.set_num_threads(2)
M = ClapModel.from_pretrained("/home/claude/sa3/clap").eval(); P = ClapProcessor.from_pretrained("/home/claude/sa3/clap")
def _t(o): return o if torch.is_tensor(o) else (o.pooler_output if getattr(o,'pooler_output',None) is not None else o[0])
def text(ts):
    with torch.inference_mode(): e = _t(M.get_text_features(**P(text=ts, return_tensors="pt", padding=True, truncation=True)))
    return torch.nn.functional.normalize(e, dim=-1).numpy()
def audio(xs):          # mono 48 kHz arrays
    out = []
    for i in range(0, len(xs), 8):
        kw = dict(sampling_rate=48000, return_tensors="pt")
        try: q = P(audio=xs[i:i+8], **kw)
        except TypeError: q = P(audios=xs[i:i+8], **kw)
        with torch.inference_mode(): e = _t(M.get_audio_features(**q))
        out.append(torch.nn.functional.normalize(e, dim=-1).numpy())
    return np.concatenate(out)
def load(f):
    x, sr = sf.read(f, always_2d=True); x = x.mean(1).astype(np.float32)
    x = librosa.resample(x, orig_sr=sr, target_sr=48000) if sr != 48000 else x
    return x / (abs(x).max() + 1e-6) * .9
