"""A second go at the sounds that matched their words least: plainer prompts, eight new takes each (ids from 21)."""
import json, zlib, math
L = json.load(open("list.json")); W = {o["key"]: o for o in L}
N = {
 "wow": ("Deep cinematic boom with a long soft shimmering tail, slow motion movie impact", 2),
 "lamp_knock": ("Metal lantern bumped and swinging on its chain, metal clank and squeaky creak", 1),
 "bike_rev_dirt": ("Motorcycle revving and accelerating away on a dirt road", 2),
 "maize_push": ("Person pushing through dry corn stalks, loud rustling and snapping leaves", 2),
 "rifle_draw": ("Rifle pulled out of a leather holster and cocked, leather slide and metal click", 1),
 "amb_street_loop": ("Quiet city street at night after rain, dripping water, distant traffic", 20),
 "wall_slide": ("Heavy stone door sliding open, grinding stone, ending in a thud", 2),
 "lift_doors": ("Elevator doors sliding open, soft mechanical hum and thud", 2),
 "amb_station_loop": ("Empty underground subway station at night, deep low hum, dripping water, echo", 20),
 "train_depart": ("Train starting to move out of an underground station, couplings clanking, wheels rolling, motor hum rising", 4),
 "tail_writhe": ("Wet slimy flesh slapping and thrashing on a tile floor", 2),
 "amb_lobby_loop": ("Quiet large marble lobby at night, soft air conditioning hum", 20),
 "charge_plant": ("Metal device clamped onto a door with a magnet, solid clack, then an electronic arming beep", 1),
 "wind_in": ("Strong howling wind blowing in through a broken window high up, papers fluttering", 3),
 "eye_light": ("Soft magical sparkle, gentle high glass chime swelling and fading", 2),
 "step_dirt": ("Footsteps walking on dry dirt and gravel, boots", 5),
 "step_goblin": ("Small animal claws scampering across a stone floor, quick clicking patter", 3),
 "whip_reel": ("Thin metal chain pulled in fast, quick fine metallic rattle", 1),
 "glare": ("Bright magic flash spell, sharp sparkling burst with a high ringing tail", 1),
 "gilt_line": ("Magic energy string plucked and pulled tight, bright twang with a whoosh", 1),
 "gilt_edge": ("Magic sword enchantment spell, rising shimmering sparkle with a warm fiery whoosh", 1),
 "ward_up": ("Magic shield blocking a sword hit, bright ringing energy impact", 1),
 "bolt_hit": ("Magic spell impact, bright sparkling burst", 1),
 "bike_mount": ("Man sitting down on a motorcycle, leather creak and kickstand click", 1),
 "turret_turn": ("Heavy metal gun turret rotating, mechanical motor whir and clunk", 1),
 "tank_crack": ("Thick glass cracking slowly, sharp cracking and creaking glass", 1),
 "cradle_creak": ("Heavy metal creaking and groaning as it sways on cables", 2),
 "chest_burn": ("Burning embers crackling and sizzling with a low eerie magical hum", 3),
 "well_pour": ("Water poured from a bucket into a clay jar", 3),
 "goblin_chitter": ("Several small creatures chattering and hissing in the dark, raspy high voices, echo", 4),
 "glass_crunch": ("Footstep crunching on broken glass", 1),
 "lift_bell": ("Elevator arrival bell, two soft clear dings", 1),
 "aether_drain": ("Magic power fading away, long descending shimmering tone falling into silence", 2),
 "grenade_bounce": ("Small heavy metal object bouncing and rolling on stone steps", 1),
}
rows = []
for k, (p, secs) in N.items():
    o = W[k]; Ln = max(1, math.ceil(secs)); o["prompt2"] = p
    if o["steps"]: secs = 5
    rows.append(dict(key=k, prompt=f"{p}{', close-up' if not o['loop'] and secs <= 2 else ''}. Length: {Ln + 3 if o['loop'] else Ln} seconds", secs=Ln + 3 if o["loop"] else max(2, Ln + (1 if Ln < 4 else 2)), n=4 if o["loop"] else 6 if o["steps"] else 8, seed=zlib.crc32(("ilyas2:" + k).encode()) % 2 ** 31, base=20))
json.dump(rows, open("rows2.json", "w"), indent=1); json.dump(L, open("list.json", "w"), indent=1); print(len(rows), sum(r["n"] for r in rows))
