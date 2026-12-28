# Lamplight Street's pictures: how they are made (a sketch, 28 December 2026)

What makes `envx/art_street.js`. His four pictures of the bistro's outside are one folder up (`lantern-street-1.jpg` to `-4.jpg`). The front is his fourth, which
lands on the game's own door and windows at one scale (3.5 pixels a unit); the slates and the apothecary are his second's, the club his first's, the long
shop his third's. The night and the city are painted, the wet street, the lamps, the bay trees, the steps and the board modelled in Blender.

It needs `pip install bpy OpenEXR opencv-python-headless pillow numpy torch==2.7.1` and `big-lama.pt` (docs/art/bistro/README.md). The scripts were run in
`/home/claude/art` with his pictures as `p1.jpg` to `p4.jpg` and `exr.py` from `spike/avenue/render`; the paths are to be made their own if this is finished.

Order: `clean4.py`, `clean_rest.py`, `fixdoor.py` (his pictures cleared); `node words.js` (the signs' letters, from EnvSigns; the page built with `--qa`);
`city.py`, `plate.py` (the wall); `tex.py`, `all.sh` (the ground, 9 minutes on two cores); `props.py 4 96`; `grenade_front.py` (after the grenade: the doors in, the glass broken, no blaze) and
`blown_front.py` (the house on fire); `pack.py`.
