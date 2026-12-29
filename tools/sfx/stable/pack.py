"""The audition page's files: one file a scene with its takes end to end (each a whole mp3, cut out by the page), the loops on their own, and sounds.json."""
import json, os, re, shutil, sys
sys.path.insert(0, "/home/claude/sa3")
from post import SA, ILY, MAN, LIST, loud, SR
import soundfile as sf, librosa, numpy as np
R = json.load(open(f"{SA}/report.json")); out = f"{SA}/page"
shutil.rmtree(f"{out}/snd", ignore_errors=True); os.makedirs(f"{out}/snd")
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
blob, S = {}, []
def put(name, data):
    b = blob.setdefault(name, bytearray()); at = len(b); b += data; return dict(f=f"snd/{name}.mp3", at=at, len=len(data))
gain = {}
def now(key, group):
    m = MAN[key]; f = f"{ILY}/sfx/{key}.mp3"
    if key not in gain:
        x, sr = librosa.load(f, sr=SR, mono=False); x = np.atleast_2d(x).T
        a, d = (m["l"][0], m["l"][1] - m["l"][0]) if "l" in m else m["t"][0][:2]; y = x[int(a * SR):int((a + d) * SR)]
        gain[key] = round(float(min(1.1, 10 ** (((-22 if "l" in m else -16) - loud(y)) / 20))), 3)
    if "l" in m:
        n = f"loop-now-{slug(key)}"
        if not os.path.exists(f"{out}/snd/{n}.mp3"): shutil.copy(f, f"{out}/snd/{n}.mp3")
        return dict(f=f"snd/{n}.mp3", loop=[round(v, 3) for v in m["l"]], g=gain[key])
    return {**put("now-" + slug(group), open(f, "rb").read()), "cuts": [t[:2] for t in m["t"]], "g": gain[key]}
for o in LIST:
    rows = R[o["key"]][:o["show"]]; T = []
    for r in rows:
        data = open(f"{SA}/cut/{o['key']}_{r['id']}.mp3", "rb").read()
        if o["loop"]:
            n = f"loop-{slug(o['key'])}-{r['id']}"; open(f"{out}/snd/{n}.mp3", "wb").write(data); c = dict(f=f"snd/{n}.mp3", loop=[.25, .25 + o["secs"]])
        else: c = put(slug(o["group"]), data)
        T.append(dict(id=r["id"], dur=r["out"], flag=r["flags"][0] if r["flags"] else "", c=c))
    S.append(dict(key=o["key"], name=o["name"], group=o["group"], pri=o["pri"], need=o["need"], where=o["where"], now=o["now"], isnew=o["isnew"], loop=o["loop"], steps=o["steps"], cur=now(o["cur"], o["group"]) if o["cur"] else None, takes=T, unsure=rows[0]["score"] < .3))
for n, b in blob.items(): open(f"{out}/snd/{n}.mp3", "wb").write(b)
json.dump(S, open(f"{out}/sounds.json", "w"), separators=(",", ":"))
fs = sorted(os.listdir(f"{out}/snd")); print(len(S), "sounds", sum(len(s["takes"]) for s in S), "takes", len(fs), "files", round(sum(os.path.getsize(f"{out}/snd/{f}") for f in fs) / 1e6, 1), "MB; json", os.path.getsize(f"{out}/sounds.json"))
for f in fs:
    if not f.startswith("loop"): print(" ", f, round(os.path.getsize(f"{out}/snd/{f}") / 1e6, 2))
