"""Score the remade twelve: how close each take is to what he asked for against what he said was wrong with the last one."""
import json, os, sys
import numpy as np, soundfile as sf, librosa
from post import *
from clapscore import text, audio
from redo5 import N
KK = list(N); T = text([N[k][2] for k in KK]); B = text([N[k][3] for k in KK]); M = text(["music playing, melody and instruments", "a person talking, speech"])
P1 = json.load(open("picks1.json")); R0 = json.load(open("report.json")); L = {o["key"]: o for o in LIST}; out = {}
ONE = {"thud_dirt", "hit_bullet", "bullet_metal", "man_hurt", "man_die", "finish_through"}
os.makedirs("cut", exist_ok=True)
for i, k in enumerate(KK):
    ids = [j for lo in (101, 121, 141, 161) for j in range(lo, lo + 12) if os.path.exists(f"takes/{k}_{j}.flac")]; X = [sf.read(f"takes/{k}_{j}.flac", always_2d=True)[0].astype(np.float32) for j in ids]
    old = [r["id"] for r in R0[k][:3]]; XO = [sf.read(f"takes/{k}_{j}.flac", always_2d=True)[0].astype(np.float32) for j in old]
    E = audio([librosa.resample(x.mean(1) / (abs(x).max() + 1e-6) * .9, orig_sr=SR, target_sr=48000) for x in X + XO])
    s, b, m = E @ T[i], E @ B[i], E @ M.T; rows = []
    loop = L[k]["loop"]
    for j, x, sc, bd, mu in zip(ids, X, s, b, m):
        y = x if loop else trim(x, 38); ev = 1 if loop else events(y); d = len(y) / SR; w = float(20 * np.log10((y.mean(1).std() + 1e-9) / (y.std() + 1e-9))); pen = 0
        if k in ONE and ev > 1: pen += .1 * min(3, ev - 1)
        if k in ONE and d > 1.1: pen += .06
        if not loop and d < .1: pen += .3
        if mu[0] > sc + .02: pen += .15
        if k not in ("man_hurt", "man_die") and mu[1] > sc + .02: pen += .08
        if loop: e = 20 * np.log10(env(x, 50)); pen += .015 * float(np.percentile(e[5:-5], 95) - np.percentile(e[5:-5], 10))
        rows.append(dict(id=j, score=round(float(sc), 3), wrong=round(float(bd), 3), ev=ev, dur=round(d, 2), wide=round(w, 1), v=round(float(sc - .6 * bd - pen), 3)))
    rows.sort(key=lambda r: -r["v"]); pick = rows[:6]
    # at least one of each reading among the six
    for lo in (101, 121):
        if not any(lo <= r["id"] < lo + 12 for r in pick): pick[-1] = next(r for r in rows if lo <= r["id"] < lo + 12)
    print(k, "last round", [round(float(v), 3) for v in s[len(ids):]], "| now", [(r["id"], r["score"], r["wrong"], r["ev"], r["dur"]) for r in pick], flush=True)
    for r in pick:
        x = sf.read(f"takes/{k}_{r['id']}.flac", always_2d=True)[0].astype(np.float32)
        if loop: y = level(seam(x, L[k]["secs"]), -22.); q = int(.25 * SR); y = np.concatenate([y[-q:], y, y[:q]])
        else:
            y = trim(x, 45)
            if N[k][0] < 2: y = (y.mean(1) if r["wide"] > -6 else y[:, 0])[:, None]
            y = level(y)
        open(f"cut/{k}_{r['id']}.mp3", "wb").write(mp3(y, 4)); r["out"] = round(len(y) / SR, 2)
    out[k] = pick
json.dump(out, open("report5.json", "w"), indent=0)
