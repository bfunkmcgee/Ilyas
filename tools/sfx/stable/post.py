"""Trim, measure, score and choose the takes; build the audition page's sound files.
usage: python3 post.py            (reads list.json, takes/, writes page/snd/*.mp3 and page/sounds.json, report.json)"""
import json, os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf, librosa
from scipy.signal import butter, sosfilt
SA = "/home/claude/sa3"; ILY = "/home/claude/ilyas"; SR = 44100
LIST = json.load(open(f"{SA}/list.json")); ROWS = {r["key"]: r for r in json.load(open(f"{SA}/rows.json"))}
ROWS3 = {r["key"]: r for r in json.load(open(f"{SA}/rows3.json"))} if os.path.exists(f"{SA}/rows3.json") else {}
ROWS2 = {r["key"]: r for r in json.load(open(f"{SA}/rows2.json"))} if os.path.exists(f"{SA}/rows2.json") else {}
MAN = json.loads(re.search(r"/\*SFX_MAN\*/(.*?)/\*SFX_MAN_END\*/", open(f"{ILY}/sk_sfxui.js").read(), re.S).group(1))
hp = butter(2, 120, "highpass", fs=SR, output="sos")          # about what a phone's speaker gives


def env(x, ms=10):
    n = int(SR * ms / 1000); m = x if x.ndim == 1 else np.sqrt((x ** 2).mean(1))
    k = len(m) // n
    return np.sqrt((m[:k * n].reshape(k, n) ** 2).mean(1) + 1e-12)


def loud(x):          # the loudest 100 ms, in dB, as a phone gives it
    m = x if x.ndim == 1 else x.mean(1)
    y = sosfilt(hp, m); y = np.pad(y, (0, max(0, 4411 - len(y)))); c = np.cumsum(np.concatenate([[0.], y * y]))
    return 10 * np.log10((c[4410:] - c[:-4410]).max() / 4410 + 1e-12)


def events(x):          # separate hits: a dip of 12 dB or more under the last peak, then a climb back to within 9 dB of the loudest
    e = 20 * np.log10(env(x)); top = e.max(); n = 0; peak = low = None
    for v in e:
        if peak is None:
            if v > top - 14: n = 1; peak = low = v
        elif v > peak and low > peak - 12: peak = low = v
        else:
            low = min(low, v)
            if low <= peak - 12 and v >= low + 12 and v > top - 9: n += 1; peak = low = v
    return max(1, n)


HITS = {"hit_cut", "hit_blunt", "hit_bullet", "crit_cut", "crit_blunt", "finish_neck", "clang", "clang_light", "crack", "thud_light", "thud", "thud_heavy", "thud_dirt", "thud_metal", "arc_lock", "shot_pistol", "shot_rifle", "shot_smg", "shot_mg",
        "gun_dryfire", "bullet_metal", "bullet_ground", "ricochet", "whip_crack", "bolt_hit", "man_effort", "man_hurt", "man_die", "ily_effort", "ily_hurt", "woman_effort", "woman_hurt", "concrete_slam", "wood_clack", "desk_slam", "spike_impale",
        "cleaver_chop", "hand_grab", "plate_stab", "pan_drop", "truck_bang", "axe_in_post", "ward_up", "wire_ping", "glass_kick", "goblin_squeal", "goblin_snarl", "goblin_death", "scuff", "splat", "hex_wound", "bike_land_road", "tank_crack", "drum_land"}


def trim(x, tail=50):
    e = 20 * np.log10(env(x)); top = e.max()
    a = np.nonzero(e > top - 40)[0][0]; b = np.nonzero(e > top - tail)[0][-1]
    s, t = max(0, a * 441 - 300), min(len(x), (b + 1) * 441 + 441)
    y = x[s:t].copy(); f = min(len(y) // 3, int(.06 * SR)); y[-f:] *= np.linspace(1, 0, f)[:, None] ** 1.5; y[:64] *= np.linspace(0, 1, 64)[:, None]
    return y


def level(x, target=-16.):
    g = 10 ** ((target - loud(x)) / 20); p = abs(x).max() * g
    return x * (g if p < .89 else g * .89 / p)


def seam(x, L):          # one period of L seconds: what runs past its end folded into its start
    n, X = int(L * SR), int(min(2.0, L / 4) * SR)
    s = int(.5 * SR); y = x[s:s + n].copy(); t = x[s + n:s + n + X]; X = len(t)
    w = np.linspace(0, 1, X)[:, None]; y[:X] = y[:X] * np.sqrt(w) + t * np.sqrt(1 - w)
    return y


def even(y):          # a background's slow swells brought most of the way to one level, going round the loop
    n = len(y); m = (y ** 2).mean(1); w = int(2.5 * SR); c = np.cumsum(np.concatenate([[0.], m[-w:], m, m[:w]])); a = np.arange(n) + w
    e = 10 * np.log10((c[a + w // 2] - c[a - w // 2]) / w + 1e-10); g = np.clip(.75 * (np.median(e) - e), -9, 9)
    return y * 10 ** (g[:, None] / 20)


def mp3(x, q):
    with tempfile.NamedTemporaryFile(suffix=".wav") as a, tempfile.NamedTemporaryFile(suffix=".mp3") as b:
        sf.write(a.name, x, SR, subtype="PCM_16")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.name, "-c:a", "libmp3lame", "-q:a", str(q), "-map_metadata", "-1", "-id3v2_version", "0", b.name], check=True)
        return open(b.name, "rb").read()


if __name__ == "__main__":
    from clapscore import text, audio
    BAD = ["music playing, melody and instruments", "a person talking, speech", "constant white noise static hiss", "silence, a faint hum"]
    T = text([o.get("prompt2") or o["prompt"] for o in LIST]); N = text(BAD); keys = [o["key"] for o in LIST]
    rep, C = {}, {}
    if os.path.exists(f"{SA}/report.json") and "--fresh" not in sys.argv: rep = json.load(open(f"{SA}/report.json"))
    from collections import OrderedDict
    for i, o in enumerate(LIST):
        fs = [(j, f"{SA}/takes/{o['key']}_{j}.flac") for j in [*range(1, ROWS[o["key"]]["n"] + 1), *range(21, 21 + ROWS2.get(o["key"], {}).get("n", 0)), *range(41, 41 + ROWS3.get(o["key"], {}).get("n", 0))]]
        if o["key"] in rep: continue
        if not all(os.path.exists(f) for _, f in fs): continue
        X = [sf.read(f, always_2d=True)[0].astype(np.float32) for _, f in fs]
        E = audio([librosa.resample(x.mean(1) / (abs(x).max() + 1e-6) * .9, orig_sr=SR, target_sr=48000) for x in X])
        s = E @ T[i]; allm = E @ T.T; bad = E @ N.T; rows = []
        for (j, _), x, sc, al, bd in zip(fs, X, s, allm, bad):
            y = trim(x) if not o["loop"] else x; d = len(y) / SR; ev = events(y); mono = y.mean(1); wide = 20 * np.log10((mono.std() + 1e-9) / (y.std() + 1e-9))
            e = 20 * np.log10(env(x)); pen = 0; fl = []
            single = o["key"] in HITS
            if single and ev > 1: pen += .12 * min(2, ev - 1); fl.append(f"{ev} hits in it")
            if abs(x).max() < .03: pen += .3; fl.append("very quiet")
            if not o["loop"] and d < .08: pen += .4; fl.append("almost nothing there")
            if single and d > 1.6: pen += .06
            if bd[0] > sc + .02: pen += .15; fl.append("may have music in it")
            if o["group"] != "Voices" and bd[1] > sc + .02: pen += .1; fl.append("may have a voice in it")
            if o["loop"]:
                q = e[50:-50]; pen += .004 * float(np.percentile(q, 99) - np.percentile(q, 20))
            rows.append(dict(id=j, score=round(float(sc), 3), rank=int((al > sc).sum()) + 1, dur=round(d, 2), ev=ev, wide=round(float(wide), 1), pen=round(pen, 3), flags=fl))
        rows.sort(key=lambda r: r["pen"] - r["score"])
        rep[o["key"]] = rows; C[o["key"]] = {j: x for (j, _), x in zip(fs, X)}
        if i % 20 == 0: print(i, o["key"], [(r["id"], r["score"], r["rank"]) for r in rows[:3]], flush=True)
        # write this sound's chosen takes as they will be heard
        os.makedirs(f"{SA}/cut", exist_ok=True)
        for r in rows[:o["show"]]:
            x = C[o["key"]][r["id"]]
            if o["loop"]:
                y = level(seam(x, o["secs"]), -22.); m = int(.25 * SR); y = np.concatenate([y[-m:], y, y[:m]]); q = 4
            else:
                y = trim(x); st = o["secs"] >= 2 and not o["steps"]
                if not st: y = (y.mean(1) if r["wide"] > -6 else y[:, 0])[:, None]
                y = level(y); q = 4
            open(f"{SA}/cut/{o['key']}_{r['id']}.mp3", "wb").write(mp3(y, q)); r["out"] = round(len(y) / SR, 2)
        del C[o["key"]]
        # the sound the game plays now, against the same words
        if o["cur"]:
            m = MAN[o["cur"]]; z, _ = librosa.load(f"{ILY}/sfx/{o['cur']}.mp3", sr=48000); cuts = [(m["l"][0], m["l"][1] - m["l"][0])] if "l" in m else [t[:2] for t in m["t"]]
            for r in rows: r["now"] = round(float((audio([z[int(a * 48000):int((a + d) * 48000)] / (abs(z).max() + 1e-6) * .9 for a, d in cuts]) @ T[i]).max()), 3)
    json.dump(rep, open(f"{SA}/report.json", "w")); print("scored", len(rep), "of", len(LIST))
