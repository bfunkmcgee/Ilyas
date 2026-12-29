# The prologue's other places as pictures: how they are made (V144)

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
- **A photograph's shade is darker than a fight can be.** Four places failed the look review on it. `shade_up` (pack.py) opens what is dark over some ten units and leaves the lights; in the office the rug was calmed besides, since he was lost on its chequers.
- **A photographed sky is one flat tone.** `cloud` gives it soft streaks, only where there is nothing else. The dream's stays nearly clean.
- **Walnut comes out in the street's orange.** `gilt` turns that much of it, and no more, to the family's yellow: turned further the room goes mustard.
- **A dark mouth comes out pitch black.** The old station's bore has the painter's ribs and far light laid back into it.
- **What moves is made of surfaces, not of scenes.** The cistern's water, its piers, the trestle's timber and the viaduct's columns are plain textures laid on the painter's own moving shapes.

## The filmed scenes (29 December 2026)

He asked, once he had seen the flat places: "Now alter the 3d scenes so they match the 2d ones". The filmed scenes are built and lit in 3D (`spike/three`), so what they are
given is not whole pictures but **surfaces**: square tiles for what a place is made of, and a few plain pictures for what is far off or stands as a card. The camera, the cuts, the lamps, the people
and everything they hold are as they were; people, bikes, weapons and the helicopter stay inked.

| File | What is in it | Who draws with it |
|---|---|---|
| `envx/art_solid.js` | glazed tile (white, green), brick, paving, stone, iron, timber, ballast, tread plate, brass, enamel, tin, slate | the stations, the line, the train, the cradle, the roof, the Pit's wreckage |
| `envx/art_hall.js` | the lobby's marbles, walnut, velvet, onyx, brass, and the town outside it | `lobby.js` |
| `envx/art_land.js` | road, grass, wheat, plough, stubble, sand, timber | `country.js` (the opening) |
| `envx/art_west.js` | the sunset, the Sprawl far off, four trees, tufts of grass and of wheat | `country.js` |
| `envx/art_night.js` | the tower's back with its windows lit and dark, the town from above, the night sky, the Pit's wall, hay, sand, the desert at noon, the Emerald City | `set.js`, `roof.js`, `sk_fallcutui.js` |

- `jobs8.py` (the surfaces) and `jobs9.py` (the pictures) say what each is, in words; `faceref.js` and `cityref.js` take the tower's back and the Sprawl off the game's own painters first, so that the windows,
  the pipes and Hallowell Tower are where the game has them. `gen.py` makes them, `pack3.py solid hall land west night` packs them.
- **A tile is kept as its colour over its own mean** (`REST` in `photo.js` is where 1 lies). The place's own colours still tint it, so a green wall stays that green, and the tile brings its wear and its joints. How far a point stands out is read from how light it is.
- **Take the colour out of a metal's tile.** Brass had blue in its scratches, and on a grey lift that came out as oil on water (`sat` in `pack3.py`).
- **Glazed tile is set again by `pack3.py`** (`bond`): single tiles are cut from the photograph and laid in a true running bond. The model's own courses wander.
- **A tile seen from very near needs a finer lay of itself** over it, or its dark gaps are read as ditches (the ground in `country.js`).
- **A photographed sky has land at its foot.** It is cut off, or there is a wall along the horizon.
- **Photographs need more light than the drawn surfaces did.** The grades are raised only when the pictures are in; until they are, and where they cannot be had, a scene is drawn as it was before.
