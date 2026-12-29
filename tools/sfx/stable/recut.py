"""Choose loops by steadiness as well, then cut every chosen take again from the masters."""
import json, os, shutil, sys
import numpy as np, soundfile as sf
sys.path.insert(0, "/home/claude/sa3")
from post import *
rep = json.load(open(f"{SA}/report.json")); shutil.rmtree(f"{SA}/cut", ignore_errors=True); os.makedirs(f"{SA}/cut")
lp = lambda x, o: even(seam(x, o["secs"])) if o["key"].startswith(("amb_", "fall_wind")) else seam(x, o["secs"])
for o in LIST:
    rows = rep[o["key"]]
    if o["loop"]:
        for r in rows:
            y = lp(sf.read(f"{SA}/takes/{o['key']}_{r['id']}.flac", always_2d=True)[0], o); m = y.mean(1)
            n = 8; q = [10 * np.log10((v ** 2).mean() + 1e-10) for v in np.array_split(m, n)]; e = 20 * np.log10(env(m, 50)); dj = abs(np.diff(e))
            r["swing"] = round(float(max(q) - min(q)), 1); r["len"] = round(len(y) / SR, 2)
        rows.sort(key=lambda r: .025 * max(0, r["swing"] - 3) - r["score"])
        print(o["key"], [(r["id"], r["score"], r["swing"]) for r in rows])
    for r in rows[:o["show"]]:
        x = sf.read(f"{SA}/takes/{o['key']}_{r['id']}.flac", always_2d=True)[0].astype(np.float32)
        if o["loop"]:
            y = level(lp(x, o), -22.); m = int(.25 * SR); y = np.concatenate([y[-m:], y, y[:m]])
        else:
            y = trim(x)
            if not (o["secs"] >= 2 and not o["steps"]): y = (y.mean(1) if r["wide"] > -6 else y[:, 0])[:, None]
            y = level(y)
        open(f"{SA}/cut/{o['key']}_{r['id']}.mp3", "wb").write(mp3(y, 4)); r["out"] = round(len(y) / SR, 2)
json.dump(rep, open(f"{SA}/report.json", "w"))
