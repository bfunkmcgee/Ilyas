"""The second round's files: snd/r2.mp3 (the remade takes end to end), the loops, sounds2.json; what the game plays now comes from the first round's."""
import json
SA = "/home/claude/sa3"; out = f"{SA}/page"; R = json.load(open(f"{SA}/report5.json")); P = json.load(open(f"{SA}/picks1.json")); S1 = {s["key"]: s for s in json.load(open(f"{out}/sounds.json"))}; L = {o["key"]: o for o in json.load(open(f"{SA}/list.json"))}
b, S = bytearray(), []
for k in ["thud_dirt", "hit_bullet", "finish_through", "bullet_metal", "elf_dash", "man_hurt", "man_die", "scuff", "bike_rival_loop", "debris_rattle", "hex_shot", "arm_tear"]:
    T = []
    for r in R[k]:
        d = open(f"{SA}/cut/{k}_{r['id']}.mp3", "rb").read()
        if L[k]["loop"]: n = f"snd/r2-loop-{r['id']}.mp3"; open(f"{out}/{n}", "wb").write(d); c = dict(f=n, loop=[.25, .25 + L[k]["secs"]])
        else: c = dict(f="snd/r2.mp3", at=len(b), len=len(d)); b += d
        T.append(dict(id=r["id"], dur=r["out"], flag="", c=c))
    S.append({**S1[k], "pri": 1, "takes": T, "said": P[k]["note"].strip(), "unsure": k in ("scuff", "man_die")})
open(f"{out}/snd/r2.mp3", "wb").write(b); json.dump(S, open(f"{out}/sounds2.json", "w"), separators=(",", ":")); print(len(S), [(s["key"], len(s["takes"])) for s in S], len(b))
