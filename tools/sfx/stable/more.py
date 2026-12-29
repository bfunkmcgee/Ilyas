"""Score the extra backgrounds into the report."""
import json, sys
sys.path.insert(0, "/home/claude/sa3")
from post import *
from clapscore import text, audio
rep = json.load(open(f"{SA}/report.json")); W = {o["key"]: o for o in LIST}; T = text([o.get("prompt2") or o["prompt"] for o in LIST]); keys = [o["key"] for o in LIST]
for r in json.load(open(f"{SA}/rows4.json")):
    k = r["key"]; ids = range(61, 67); X = [sf.read(f"{SA}/takes/{k}_{j}.flac", always_2d=True)[0].astype(np.float32) for j in ids]
    E = audio([librosa.resample(x.mean(1) / (abs(x).max() + 1e-6) * .9, orig_sr=SR, target_sr=48000) for x in X]) @ T.T; i = keys.index(k); now = rep[k][0].get("now")
    rep[k] = [q for q in rep[k] if q["id"] < 60] + [dict(id=j, score=round(float(s[i]), 3), rank=int((s > s[i]).sum()) + 1, dur=23., ev=1, wide=0, pen=0, flags=[], **({"now": now} if now is not None else {})) for j, s in zip(ids, E)]
json.dump(rep, open(f"{SA}/report.json", "w"))
