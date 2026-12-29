import json, zlib, math
L = json.load(open("list.json")); W = {o["key"]: o for o in L}
N = {
 "bolt_hit": ("Small crystal glass bursting with a bright chime and a short sizzle", 1),
 "glare": ("Bright shimmering crystal burst with a high ringing tail", 1),
 "gilt_edge": ("Crystalline wind chimes shimmering upward over a soft whoosh of flame", 1),
 "ward_up": ("Crystal bowl struck hard by metal, bright resonant glass ring", 1),
 "eye_light": ("Single soft high glass chime swelling and fading", 2),
 "lamp_knock": ("Metal lantern clanking and squeaking as it swings on a chain", 1),
 "wind_in": ("Howling wind whistling through a broken window", 3),
 "tail_writhe": ("Wet fish slapping and flopping on a tile floor", 2),
 "bike_rev_dirt": ("Dirt bike engine revving hard and riding away", 2),
 "amb_street_loop": ("Rain dripping in a quiet city street at night, distant cars", 20),
 "gilt_line": ("Taut metal string plucked hard with a fast whoosh", 1),
}
old = {r["key"]: r for r in json.load(open("rows2.json"))}; rows = []
for k, (p, secs) in N.items():
    o = W[k]; Ln = max(1, math.ceil(secs)); o["prompt2"] = p
    rows.append(dict(key=k, prompt=f"{p}{', close-up' if not o['loop'] and secs <= 2 else ''}. Length: {Ln + 3 if o['loop'] else Ln} seconds", secs=Ln + 3 if o["loop"] else max(2, Ln + (1 if Ln < 4 else 2)), n=4 if o["loop"] else 8, seed=zlib.crc32(("ilyas3:" + k).encode()) % 2 ** 31, base=40))
json.dump(rows, open("rows3.json", "w"), indent=1); json.dump(L, open("list.json", "w"), indent=1); print(len(rows), sum(r["n"] for r in rows))
