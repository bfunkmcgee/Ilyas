"""Put the takes he kept into the game: sfx/<key>.mp3, the manifest and the levels in sk_sfxui.js.
usage: python3 install.py        (reads picks1.json and picks2.json, takes/; the old recordings come from git, origin/main)

Each take is cut so that what it is heard for lands on the game's call (a blow's contact, not the air before it), its tail let go sooner in a fight,
a sound's takes brought to one loudness; its gain in the game is set so that it plays as loud as what it takes the place of (PLAY for the rest)."""
import json, re, subprocess, io
import numpy as np, soundfile as sf, librosa
from post import *
SRC = f"{ILY}/sk_sfxui.js"; git = lambda p: subprocess.run(["git", "-C", ILY, "show", f"origin/main:{p}"], capture_output=True, check=True).stdout
S0 = git("sk_sfxui.js").decode(); MAN0 = json.loads(re.search(r"/\*SFX_MAN\*/(.*?)/\*SFX_MAN_END\*/", S0, re.S).group(1))
GAIN0 = {k: float(v) for k, v in re.findall(r"(\w+):([\d.]+)", re.search(r"const SFX_GAIN=\{(.*?)\};", S0, re.S).group(1))}
P = {**json.load(open(f"{SA}/picks1.json")), **json.load(open(f"{SA}/picks2.json"))}; L = {o["key"]: o for o in LIST}
# how loud the new ones play (dB, the loudest tenth of a second as a phone gives it, before the master), beside the old: a blow on a body -16, blades -21, a sword's swing -21, a step -35
PLAY = dict(whip_crack=-18, whip_reel=-27, gilt_line=-22, gilt_edge=-24, ward_up=-20, man_effort=-27, woman_effort=-26, woman_hurt=-24, bike_pass=-18, bike_land_dirt=-20, bike_mount=-27, flare_strike=-22, lorry_horn=-17, lorry_skid=-18,
    bike_slide=-18, pages_flutter=-23, rail_burst=-19, bike_land_road=-20, sword_drag=-23, truck_bang=-20, drum_land=-19, lance_fire=-17, lance_hit=-20, truck_wreck=-18, heli_away=-21, turret_turn=-24, blade_lock=-23, axe_in_post=-17,
    post_fall=-20, grenade_catch=-29, tank_crack=-19, tank_burst=-15, slip_splash=-22, fish_flop=-28, cleaver_pull=-24, cleaver_chop=-16, pipe_cut=-19, gas_hiss=-24, arc_spark=-20, gas_ignite=-17, house_rumble=-19, boom_lantern=-13,
    fire_down=-18, pan_drop=-22, lift_brake=-18, trolley_run=-22, trolley_crash=-16, trestle_break=-18, trestle_splash=-21, cistern_open=-24, hose_cut=-19, train_runaway=-19, train_crash=-13, cradle_land=-19, cradle_creak=-24, wire_ping=-21,
    cable_snap=-16, cradle_slam=-16, hand_grab=-21, hand_slip=-25, plate_stab=-20, fall_away=-21, rope_climb=-26, glass_kick=-19, hex_cock=-20, chest_burn=-27, bike_crash=-18, bike_into_apc=-16, boom_fuel=-15, boom_grenade=-14, boom_breach=-14,
    elf_dash=-19, man_hurt=-24, man_die=-23, thud_dirt=-17, hit_bullet=-18,      # (the dirt and the bullets: he asked for more in them)
    step_dirt=-33, step_wet_stone=-34, step_wood=-31, step_tile=-34, step_iron=-33, step_marble=-35, step_water=-30, step_goblin=-37)
# (the code-made blasts are nearly all below what a phone's speaker gives, so matching them would leave a real one too quiet)
# what is heard for one moment: cut to land on it
IMPACT = HITS | set("""thud_light bottle_smash drop_blade drop_gun glass_small glass_large china plaster table_topple table_break prop_tumble prop_break lamp_fall splat goblin_drop range_slam bike_into_apc bike_crash boom_fuel boom_grenade boom_breach
    boom_lantern tank_burst window_crash cable_snap cradle_land cradle_slam trestle_break train_crash trolley_crash bike_land_dirt lance_hit lance_fire bolt gilt_line pit_steel pit_wood pit_wood_break pit_car pit_pipe pit_rock arm_rip gas_ignite over_desk
    chair_topple lift_bell bullet_whiz trestle_splash paper finish_through hex_shot""".split()) - {"man_effort", "man_hurt", "man_die", "woman_effort", "woman_hurt", "tank_crack", "blade_lock"}
NATURAL = {"rifle_draw", "grenade_unclip", "cleaver_pull", "blade_lock", "bike_mount", "fish_flop", "charge_plant", "cage_gate", "freight_start", "hex_charge", "tail_writhe", "wall_slide"}      # a thing handled: all of it
SPAN = {"bike_pass": (1.45, 3.9, .2, .9), "arm_tear": (.15, 9, .03, .09)}      # (from, to, in, out: he goes by us a second into his shot; the arm stretches before it rips)
HEARD = {"scuff": {127: [(0, .16), (.96, 9)], 166: [(.96, 1.22), (1.24, 9)], 165: [(.76, 1.10), (1.12, 9)]}}      # (a take with a quiet second in it and two steps: each step a take of its own)
FIGHT = set("""hit_bullet bullet_metal thud_dirt scuff swing_heavy hit_cut hit_blunt crit_cut crit_blunt clang clang_light shing crack thud_light thud thud_heavy thud_metal arc_unroll arc_lock arc_reroll arc_lash bolt bolt_hit blink vault drop_blade whip_crack whip_reel ward_up""".split())


def e5(m): return 20 * np.log10(env(m, 5))
def first(e, d): return float(np.argmax(e > e.max() - d) * .005)
def tpk(e): return float(np.argmax(e > e.max() - 3) * .005)


def lufs(x):
    b = io.BytesIO(); sf.write(b, x, SR, format="WAV", subtype="FLOAT")
    o = subprocess.run(["ffmpeg", "-hide_banner", "-i", "-", "-af", "ebur128", "-f", "null", "-"], input=b.getvalue(), capture_output=True).stderr.decode()
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", o)[-1])


def fade(y, a, b):
    na, nb = max(8, int(a * SR)), min(len(y) // 2, int(b * SR)); y = y.copy(); y[:na] *= np.linspace(0, 1, na)[:, None]; y[-nb:] *= np.linspace(1, 0, nb)[:, None] ** 1.5; return y


def oldtakes(k):
    a, _ = librosa.load(io.BytesIO(git(f"sfx/{k}.mp3")), sr=SR); return [a[int(t[0] * SR):int((t[0] + t[1]) * SR)] for t in MAN0[k]["t"]]


def steps(x, k):          # a walk cut into its steps
    m = x.mean(1); e = e5(m); top = np.percentile(e, 98); on = []; i = 1
    while i < len(e):
        if e[i] > top - 13 and e[i] - e[max(0, i - 6):i].min() > 8 and (not on or i - on[-1] > 44): on.append(i)
        i += 1
    out = []
    for n, i in enumerate(on):
        end = min(i + 90, on[n + 1] - 8 if n + 1 < len(on) else len(e)); y = x[max(0, i * 220 - 440):end * 220]
        if len(y) > .12 * SR: out.append(fade(y, .003, .08))
    L0 = np.array([loud(y) for y in out]); med = np.median(L0); return [y for y, l in zip(out, L0) if abs(l - med) < 7]


man, gain, rep = json.loads(json.dumps(MAN0)), {}, []
for k, src in dict(glare="blink", lance_charge="hex_charge").items():          # what he left as it is, borrowed from a recording that is replaced: a file of its own
    open(f"{ILY}/sfx/{k}.mp3", "wb").write(git(f"sfx/{src}.mp3")); man[k] = MAN0[src]; gain[k] = GAIN0[src]
for k, q in P.items():
    if q["what"] != "keep": continue
    o = L[k]; X = [sf.read(f"{SA}/takes/{k}_{j}.flac", always_2d=True)[0].astype(np.float32) for j in q["keep"]]
    if o["loop"]:
        x = X[0]; y = even(seam(x, o["secs"])) if k.startswith(("amb_", "fall_wind")) else seam(x, o["secs"])
        g = 10 ** ((-20 - lufs(np.concatenate([y, y]))) / 20); y = y * g; pk = abs(y).max(); y = np.tanh(y / .9 * 1.0) * .9 if pk > .89 else y
        m = int(.25 * SR); z = np.concatenate([y[-m:], y, y[:m]]); open(f"{ILY}/sfx/{k}.mp3", "wb").write(mp3(z, 4)); man[k] = {"l": [.25, round(.25 + len(y) / SR, 5)]}; rep.append((k, "loop", round(len(y) / SR, 2), round(float(pk), 2))); continue
    old = oldtakes(k) if k in MAN0 and "t" in MAN0[k] else None; T = []
    if o["steps"]:
        for x in X: T += steps(x, k)
        T = T[:8]; cuts = [0] * len(T)
    else:
        cuts = []
        if k in HEARD: X = [trim(x, 46)[int(a * SR):int(b * SR)] for j, x in zip(q["keep"], X) for a, b in HEARD[k][j]]
        for x in X:
            y = trim(x, 44 if k in FIGHT else 46); e = e5(y.mean(1)); a = 0.
            if k in IMPACT: a = first(e, 12) - .012
            elif k in NATURAL: a = 0.
            elif old and o["secs"] < 2: a = max(first(e, 20) - .02, min(tpk(e) - float(np.median([tpk(e5(t)) for t in old])) - .03, first(e, 10) - .02))
            elif o["secs"] < 3: a = first(e, 20) - .02
            if k in SPAN: a, b, fi, fo = SPAN[k]; y = fade(y[int(a * SR):int(b * SR)], fi, fo)
            a = max(0., a); y = y[0 if k in SPAN else int(a * SR):]; cuts.append(round(a, 2)); y = y if k in SPAN else fade(y, .004 if k in IMPACT else .012, .09)
            T.append(y)
    wide = max(20 * np.log10((y[:, 0] - y[:, 1]).std() / (y.std() + 1e-9) + 1e-9) for y in T); st = o["secs"] >= 2 and not o["steps"] and wide > -22
    if not st: T = [(y.mean(1) if 20 * np.log10((y.mean(1).std() + 1e-9) / (y.std() + 1e-9)) > -6 else y[:, 0])[:, None] for y in T]
    lv = [loud(y) for y in T]; pk = [20 * np.log10(abs(y).max()) for y in T]; to = min(l - p - 1. for l, p in zip(lv, pk))          # as loud as the peakiest of them can be
    to = max(to, -20.); T = [y * 10 ** ((to - l) / 20) for y, l in zip(T, lv)]; T = [np.clip(y, -.89, .89) if abs(y).max() > 1.2 else np.where(abs(y) > .7, np.sign(y) * (.7 + .19 * np.tanh((abs(y) - .7) / .19)), y) for y in T]
    gap = np.zeros((int(.1 * SR), T[0].shape[1]), np.float32); row, at, ent = [], 0, []
    for y in T: ent.append([round(at / SR, 5), round(len(y) / SR, 5), round(float(loud(y)), 1)]); row += [y, gap]; at += len(y) + len(gap)
    open(f"{ILY}/sfx/{k}.mp3", "wb").write(mp3(np.concatenate(row), 3)); man[k] = {"t": ent}
    play = PLAY.get(k) if k in PLAY else float(np.median([loud(t) for t in old])) + 20 * np.log10(GAIN0.get(k, .5))
    gain[k] = round(float(10 ** ((play - np.median([t[2] for t in ent])) / 20)), 3); rep.append((k, len(T), "st" if st else "", [round(len(y) / SR, 2) for y in T], "cut", cuts, "play", round(play, 1), "gain", gain[k]))
for r in rep: print(*r)
s = open(SRC).read(); s = re.sub(r"(/\*SFX_MAN\*/).*?(/\*SFX_MAN_END\*/)", lambda m: m[1] + json.dumps(man, separators=(",", ":")) + m[2], s, flags=re.S)
g = re.search(r"const SFX_GAIN=\{(.*?)\};", s, re.S); body = g[1]; new = []
for k, v in gain.items():
    t = f"{v:g}".lstrip("0") or "0"
    if re.search(rf"\b{k}:[\d.]+", body): body = re.sub(rf"\b{k}:[\d.]+", f"{k}:{t}", body)
    else: new.append(f"{k}:{t}")
if new: body = body.rstrip() + (",\n  // (since the takes he kept from the listening page, 29 December 2026: tools/sfx/stable)\n  " if "tools/sfx/stable" not in body else ",\n  ") + ",\n  ".join(",".join(new[i:i + 12]) for i in range(0, len(new), 12))
s = s.replace(g[0], "const SFX_GAIN={" + body + "};"); open(SRC, "w").write(s)
json.dump(dict(man={k: man[k] for k in {**gain}}, gain=gain), open(f"{SA}/installed.json", "w")); print(len(man), "recordings,", len(gain), "of them new")
