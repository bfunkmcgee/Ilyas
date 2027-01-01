# Lamplight Street's pictures: how they are made (V142, 28 December 2026)

What makes `envx/art_street.js`. His four pictures of the bistro's outside are one folder up (`lantern-street-1.jpg` to `-4.jpg`). The front is his fourth, which
lands on the game's own door and windows at one scale (3.5 pixels a unit); the slates and the apothecary are his second's, the club his first's, the long
shop his third's. The night and the city are painted; the wet street, the lamps, the bay trees, the steps and the slate are modelled in Blender. How the game draws them:
docs/how/scene-lantern.md. What a place made of pictures keeps: docs/how/picture-places.md.

It needs `pip install bpy OpenEXR opencv-python-headless pillow numpy torch==2.7.1`, and `big-lama.pt` in this folder (where it comes from: docs/art/bistro/README.md).
Run in this folder, in this order. What they write here is not tracked (*.png, *.exr), and the paths were made this folder's own at the finish without making the
pictures again from the start.

| Script | What it does |
|---|---|
| `clean4.py`, `clean_rest.py`, `fixdoor.py` | his pictures cleared of people, signs and what moves (`lama.py` fills the holes) |
| `node words.js` | the signs' letters, from EnvSigns; build the page with `python3 build.py --qa` first |
| `board.py` | the slate by the door |
| `city.py`, `plate.py` | the night behind, and the houses joined into one wall |
| `tex.py`, `sh ground.sh` | the wet street, and what each lamp lays on it (9 minutes on two cores) |
| `props.py 4 96` | the lamp, the bay trees, the steps, the slate's stand (`things.py` has the models) |
| `grenade_front.py` | the front after the grenade: the doors in, the glass broken, no blaze |
| `blown_front.py` | the front with the house on fire |
| `pack.py` | grades them together and writes `envx/art_street.js` |

The solid front of the talk before the fight (V159, `spike/three/lanternshape.js`) has its light worked out here, and needs only `pip install embreex numpy`:
`node front.mjs`, then `python3 front_light.py`. They write `spike/three/lantern_lit.js` in half a minute, the same to the byte each time. Run both after any change to the shape.
