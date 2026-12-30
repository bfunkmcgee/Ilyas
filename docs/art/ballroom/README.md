# The Hallowell ballroom: how it is made

He sent four Midjourney pictures of the ballroom on 30 December 2026 ("Use these photos to design and finish the ballroom": `docs/art/ballroom-1.jpg` to `-4.jpg`, what was taken from each in [docs/art/README.md](../README.md)). None has the game's layout to the
inch, the room is longer than any picture, it is walked, fought in and filmed from every side, and it has to change its light. So it is **one model in Blender at the game's own measures** (`BALL`, sk_ballroom.js), dressed from the pictures, and everything the game shows comes from it:

- **the page** (walking, fighting: `envx/env_ballroom.js`) has it rendered in the page's own view, path traced;
- **the films** (`spike/three/hall.js`) have its plain faces, and on each of them what that same render saw of it. The page's view has painted the room and the films walk about in what it painted. So the two are the same room, the hand-over from a film to play shows nothing, and the light was all worked out beforehand: a point of a wall costs one look at a picture where the grey room worked out eight lamps.

| Script | What it does |
|---|---|
| `kit.py` | shapes (boxes, turned pieces, pipes, the house's vine, roses, curls), the stones, woods, metals and cloths |
| `room.py` | the room: floor, stairs, galleries, columns, panels, frieze, doors, rails, chandeliers, our side of it with the windows, and its lamps |
| `extras.py` | the band's lift with what stands on it, what stands on its stage, the broken floor, the masks, glasses and fans left behind |
| `shots.py out [names]` | every picture, one after another (`Q` size, `SPP` how fine). Any that is there already is left alone |
| `geo.py room.json out` | the faces for the films, each with its place in the pictures, or the room's other half's, or what stands behind (`back`) |
| `bake.py gods.json` | the four gods for the films, the room's light on every corner of them |
| `pack.py out room.json gods.json` | develops, cuts out and writes `envx/art_ballroom.js` and `envx/art_ballset.js` |
| `view.py`, `shots_kit.py`, `pack_tone.py` | the camera, turning the room square for its other sides, how a render is developed |

The whole of it at full size (`Q=1 SPP=18`) is about an hour on two cores; `Q=.45 SPP=10` is ten minutes and enough to judge by. Run `geo.py` and `pack.py` after any of it. It wants `pip install bpy OpenEXR opencv-python-headless`.

**The four gods** are the four in his fourth picture, made solid: each cut out of it (the brass rail before their feet and the pillar beside the last one put right by hand), given to an open model that makes a shape from one picture (TripoSG, MIT licence, run here
on the processor, seven minutes each), sized, set on a rock where the picture hid the feet, and broken off at the shins for when somebody goes through one. `gods/` has the shapes (`kit.god` reads them) and, for the record, the scripts that made them, which want the model and its paths.

**The band's stage** (`bandstand`, room.py) is after his fourth picture: low, bowed out toward the floor, green marble, walnut and a brass rail, music stands, a harp, shells for footlights, and a lyre on green marble behind. Part of its floor is the hatch over the lift. **His way in** (`portal`) and **the service door** (`security`) are in the page's pictures and have each a picture from straight before it for the films (`inR`, `inL`: they go close). **Behind the two doors** (`ways`) is a scene of its own with its own lamps: `pwayR`, `pwayL` for the page, `wayR`, `wayL` for the films, which `geo.py` lays back onto the passage's walls from the same eye.

## What was learned

- **The game lays a glow over whatever is brighter than about .62** (`LOOK`, `spike/phaser/host.js`), and more contrast. A render that looks right by itself burns out on the page. What is only lit is held under that when it is developed (`tone`, `pack_tone.py`), and what burns goes over it.
- **One point does not tell whether a wide face is seen.** The ceiling was missing from the films because its middle was behind a rib (`split`, geo.py, tries several).

- **What stands far back is hidden by what stands forward.** The page looks down at 37 degrees. A door on the upper gallery was behind the frieze until the frieze over the galleries went back to the galleries' own wall (`DM`).
- **A black floor cannot be black.** He is in black. The marble is brown, kept light, and what makes it look black in his pictures, the room hanging in it, is in it all the same.
- **Pieces that come and go are kept as what they change.** A god standing on his drum shades and is mirrored in the floor: that is a picture of the floor as clear as it changes nothing (`change`, pack.py), and goes when he does.
- **Two boxes with a face in the same plane come out black in squares.** Every box is a hair off its measures (`Bag.box`).
- **The page looks through the right end wall.** Its foot left black on the floor there, so for the page's pictures it stands further off (`back_off`).
- **The two halves of the room are the same but for the band's side.** What stands under a gallery never takes the other half's picture (`kind`, geo.py).
- **A face the page sees only along its edge** has a smear in the pictures. It takes its colour from there and its grain from the shader (6 stone, 7 wood in `geo.py`).
- **The light changes by a colour laid over it.** Red and the emptied room are the full light multiplied; what burns is lit again on top.
