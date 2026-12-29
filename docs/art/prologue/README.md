# The prologue's other places as pictures: how they are made (a sketch, 28 December 2026)

What makes `envx/art_crops.js`, `art_kitchen.js`, `art_lobby.js`, `art_roadblock.js`, `art_station.js`, `art_office.js`, `art_roof.js`, `art_tunnel.js`, `art_highway.js`,
`art_gondola.js`, `art_shaft.js` and `art_viaduct.js`. He asked for "that level of detail and visual style" (the Avenue's, Lamplight Street's and the dining room's) in all the prologue's
other 2D places. How the game hangs them is `envx/env_pics.js`; what a place made of pictures keeps is docs/how/picture-places.md.

The dining room had his own picture to start from and the Avenue a model. These have neither: **the game's own drawing of the place is the layout**. Each place's still
layer is taken from the page with nobody in it, and an open picture model (FLUX.2 klein 4B, Apache licence, run here on the processor) makes a film still of it that
keeps every door, lamp, floor line and sign where the painter has them. So the fight's ground, the doors, the lift and the lamps' light still agree with the game.

| Step | Script | What it does |
|---|---|---|
| 1 | `refs.js`, `refs2.js`, `props.js`, `shaftref.js`, `roofref.js`, `winref.js`, `crateref.js`, `viaref.js` | takes the places, the strips that scroll, and every loose piece of furniture alone, from the built page (`python3 build.py --qa`; `inst.py` opens the painters that keep theirs to themselves) |
| 2 | `jobs3.py`, `jobs4.py`, `jobs5.json`, `jobs6.py`, `jobs7.py` | what each is, in words, and its size |
| 3 | `gen.py jobs.json` | makes them: about 5 minutes for 1280 x 640 on two cores with AMX |
| 4 | `clean.py`, `clean2.py` | what the making put in that the place does not have, out again (a second moon, lightning, rain standing still) |
| 5 | `pack.py <place>` | sharpens to 2.4 pixels a unit (`up.py`, Real-ESRGAN), sets the game's own letters back, straightens floor tiles by the painter's own lines, grades, cuts the furniture out by the game's own outlines, and writes `envx/art_<place>.js` |

The paths in the scripts are the machine's they were made on (`/home/claude/work`, `/home/claude/gen`). They need `pip install torch diffusers transformers spandrel opencv-python-headless`,
the model `black-forest-labs/FLUX.2-klein-4B` and `RealESRGAN_x4plus.pth`.

What was learned:

- **Words short, layout first.** A long description makes the model build its own room. "Turn this flat illustration into a photorealistic film still. Keep the layout exactly: ..." and a list of materials holds it.
- **Twice as wide as high** (y -90 to 550) holds better than the whole layer with its empty floor.
- **Name what must stay open.** "An old steel double door" put a door in a tunnel mouth.
- **Letters come back wrong.** The game's own are laid over them.
- **A hard part is made again closer to** (Hallowell Tower at the checkpoint, the roof's upper half) and laid into the whole.
- **A tile that scrolls is made of flat surfaces.** The shaft's running wall came back as a room seen in perspective, so it is put together in `pack.py` from two flat pictures, brick and cut earth, at the painter's own measures.
- **A piece that moves over another is laid on its own outline.** Where the model shifted posts or edges, `pack.py` brings them back onto the painter's (the cradle's rail).
- **What moves is made of surfaces, not of scenes.** The cistern's water, its piers, the trestle's timber and the viaduct's columns are plain textures laid on the painter's own moving shapes.
