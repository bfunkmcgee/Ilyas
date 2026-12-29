"""Far Verge's Stable Audio 3 small SFX graph (lcm, simple, 8 steps, cfg 1), run in one process with the model kept loaded, several takes at a time.
usage: python3 gen.py rows.json outdir      rows: [{key, prompt, secs, n, seed}]; writes outdir/<key>_<take>.flac, skips what is there"""
import sys, os, json, time
rows_f, out = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
BF = "--bf16" in sys.argv
os.chdir("/home/claude/sa3/ComfyUI"); sys.path.insert(0, "."); sys.argv = ["x", "--cpu"]
import comfy.options; comfy.options.enable_args_parsing()
import torch, soundfile as sf
torch.set_num_threads(2)
import comfy.model_management as mm
if BF: mm.should_use_bf16 = lambda *a, **k: True
import comfy.sd, comfy.sample, comfy.utils
from nodes import CheckpointLoaderSimple, CLIPLoader, CLIPTextEncode, common_ksampler
import comfy_extras.nodes_audio as na
from comfy.cli_args import args; args.bf16_unet = True; args.fp32_vae = True; args.fp32_text_enc = True
os.makedirs(out, exist_ok=True)
with torch.inference_mode():
    t = time.time(); model, _, vae = CheckpointLoaderSimple().load_checkpoint("stable_audio_3_small_sfx.safetensors")
    clip = CLIPLoader().load_clip("t5gemma_b_b_ul2.safetensors", "stable_audio")[0]
    enc = lambda s: CLIPTextEncode().encode(clip, s)[0]
    print("loaded", round(time.time() - t, 1), "dtype", model.model.diffusion_model.dtype if hasattr(model.model.diffusion_model, "dtype") else "?", "cast", model.model.manual_cast_dtype, flush=True)
    neg = enc(""); rows = json.load(open(rows_f)); T0 = time.time(); done = 0
    for r in rows:
        todo = [i for i in range(1, r["n"] + 1) if not os.path.exists(f"{out}/{r['key']}_{i + r.get('base', 0)}.flac")]
        if not todo: continue
        t = time.time(); pos = enc(r["prompt"]); t1 = time.time()
        L = na.EmptyLatentAudio.execute(r["secs"], r["n"]).result[0] if hasattr(na.EmptyLatentAudio, "execute") else na.EmptyLatentAudio().generate(r["secs"], r["n"])[0]
        S = common_ksampler(model, r["seed"], 8, 1.0, "lcm", "simple", pos, neg, L)[0]; t2 = time.time()
        A = vae.decode(S["samples"]).movedim(-1, 1).float(); t3 = time.time()
        for i in range(r["n"]):
            a = A[i].cpu().numpy().T; p = abs(a).max(); a = a / max(1.0, p)
            sf.write(f"{out}/{r['key']}_{i + 1 + r.get('base', 0)}.flac", a, 44100, subtype="PCM_16")
        done += r["n"]
        print(f"{r['key']:22s} n{r['n']} {r['secs']}s  text {t1-t:.1f} sample {t2-t1:.1f} decode {t3-t2:.1f}   {done} takes, {time.time()-T0:.0f}s", flush=True)
print("all done", flush=True)
