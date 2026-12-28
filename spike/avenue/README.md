# The rendered Avenue

The street of the prologue's second scene, as pictures rendered from a 3D model of it (V139, 28 December 2026). He sent six Midjourney
pictures of the street, saw this played on a private test page and passed it. How to do another place this way, and why each step is as it
is: [docs/how/rendered-places.md](../../docs/how/rendered-places.md). What the street is in the game:
[docs/how/scene-avenue.md](../../docs/how/scene-avenue.md).

## What is here

- `pics/`: what the game loads, 1.4 MB. In the game's own units, 2.4 pixels a unit; each fills its band of `BAND` (envx/env_chase.js) exactly.

  | File | What it is | Across | Rows |
  |---|---|---|---|
  | `streeta`, `streetb`, `streetc` | the three blocks (`VARS`): fronts, far pavement, road | 1560 | 26 to 484 |
  | `mid` | roofs in the haze, the Regent's dome, the clock, the house's name on its frame | 1950 | 4 to 214 |
  | `near` | what stands on our own pavement | 3510 | 440 to 510 |
  | `front` | our pavement, under the panel | 1170 | 500 to 1010 |
  | `sky` | the night, the Sprawl, Hallowell Tower: it does not move | -170 to 1150 | -120 to 292 |
  | `skyhi` | the sky an upright phone shows over that (1.2 pixels a unit) | -170 to 1150 | -760 to -90 |
  | `lamps.json` | where the bulbs of the two marquees are, block by block | | |
- `avenue.js`: reads them while the title is up. build.py (`avenue_part`) puts it and the pictures in the page as text, in
  ragdoll-skirmish-lab.html and in test_page.html, so the checks and the look check see the street a player sees.
- `render/`: what makes them.

## Making them again

    python3 -m pip install bpy OpenEXR opencv-python-headless cairocffi pillow numpy
    python3 spike/avenue/render/render.py ~/avenue-draft --draft                    # 2.5 minutes, small and grainy: to look at a change
    python3 spike/avenue/render/render.py ~/avenue-full --out spike/avenue/pics     # about 50 minutes on two cores: the game's own
    python3 check.py                                                                # puts them in the page

`bpy` is Blender itself (5.3.1 here, which wants Python 3.13); no graphics card is used. The first line may want `--break-system-packages`.
`npm install` has to have been run in the clone (`lift.js` opens the page). A run keeps what is in its folder and goes on from there, so
**after a change take out what the change touches, or give it a new folder**: `renders/1_facade.exr` for a house of the second block,
`renders/*_ground.exr` and the `g*.png` for the road, `sky.npy` for the sky; the last step always runs. `--parts 1,mid` does those alone.

| Script | What it does | Change it to |
|---|---|---|
| `render.py` | runs the rest in order, with the sizes and the light paths a pixel | make a part finer or faster |
| `lift.js` | takes the signs, shop windows, posters and cinema screens off the painted street, block by block, without its lamps; the house's name in its own letters; where our pavement's things stand | (nothing: change the painter in envx/env_chase.js) |
| `textures.py` | the windows' picture; the ground of each block: colour, height, how wet | have more or fewer puddles, other windows |
| `model.py` | the tools (walls with holes, windows, cornices, lamps), the materials, the camera; renders one part | change a material, the moon, the light of a kind of thing |
| `blocks.py` | the layout: every house, shop front, lamp, table and tree of the three blocks, and our own pavement | move, add or rebuild something in the street |
| `sky.py` | the cloud and the moon, the Sprawl, Hallowell Tower | change the night |
| `strips.py` | lays the parts together with haze and glow, the middle distance, the finish; writes `pics/` | make it lighter, softer, warmer, hazier |
| `noise.py`, `exr.py` | the cloudy noise; reading a render | |

Checked on the day: these scripts, from an empty folder, make the lifted art, the textures and the sky pixel for pixel as they were when he
passed the street, and `strips.py` over the renders of that day gives `pics/` to the byte. Seven of the fourteen renders
made again at full size (a whole row of fronts among them) came out the same to the last bit.

## The hooks in the game

All of them ask `globalThis.AVENUE` (`AV()` in env_chase.js) and do what they did before when it is off or not read yet.

- envx/env_chase.js: `strips()` makes the bands from the pictures (`fromPicture`), `paint()` lays the still sky, `live()` draws the lamps' flames
  and the marquees' bulbs over them, fainter than on the painted street because the pictures have their own light.
- sk_scene_glue.js: a scene may say `noLift()` (its night sky is not lifted again) and `higher(T)` (it draws the sky over its own layer).
- sk_lightui.js: the road is wetter (`AVENUE.wet`) and a rider hangs in it from his wheels down, cut off at our kerb.
- `?street=painted` keeps to the painted street, for a tool; `AVENUE.set(false)` goes back to it on an open page.
- `lightpage` holds it: the pictures drawn once read, the painted street when one cannot be, and the same ride on either.

## Left as it is

- The painted street stays. It is there until the pictures are read, and the signs come from it.
- **A sign or a shop window changed in env_chase.js does not reach the street until the blocks are rendered again.** Nor does a house moved
  there: `blocks.py` has its own copy of the layout.
- The pictures are made for 2.4 pixels a unit, the most any place is painted at (the drawing's rule 13).
- No phone has been timed. Here a frame costs what it did, and the bands are made in about half the time.
