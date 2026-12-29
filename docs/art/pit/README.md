# The Pit's places as pictures: how they are made (V145, 29 December 2026)

What makes `envx/art_yard*.js`, `art_lane*.js`, `art_stairs*.js`, `art_shstair*.js`, `art_shelf.js`, `art_sumproof.js`, `art_sumpkitchen.js`, `art_backroom.js` and `art_spike.js`. He asked for
the yard and all the Pit's 2D places by the method the prologue's were made by, "same art style and quality". `docs/art/prologue/README.md` is that method: the game's own drawing of the
place is the layout, FLUX.2 klein 4B makes a film still of it, Real-ESRGAN sharpens it. `gen.py`, `up.py` and `pack.py` are used from there as they are. How the game hangs these is `envx/env_pitpics.js`.

| Step | Script | What it does |
|---|---|---|
| 1 | `pitinst.py`, `pitref.js`, `spikeref.js` | takes each place as the game draws it, at each hour, from the rim to the foot: the still layer, the picture above it, everything that stands in it, nobody |
| 2 | `pitjobs.py`, `jobs/*.json` | what each is, in words |
| 3 | `comp.py`, `join1.py` | lays finished parts of a picture into the next layout |
| 4 | `gen.py` (the prologue's) | makes them: 5 to 9 minutes each on two cores |
| 5 | `pitpack.py <place>` | joins, letters, grades, lights the other hours, writes `envx/art_<place>.js`; leaves a small `pv_<place>.jpg` to look at |
| 6 | `hang.py` (called by `pitpack.py`) | cuts the washing and the Shelf's flags out of the finished picture, fills in what is behind them, and packs each cloth on a sheet beside it (`cl`, `fl`), with where it hangs |

What is new here, and what was learned:

- **A tall place is made in pieces, and each piece sees the last.** The next layout has the finished picture where the two overlap and the drawing everywhere else, and the words say so ("some
  parts are still a flat drawing and the rest is finished as a photograph"). The model carries the light and the materials on, and the join is hard to find.
- **What came back wrong goes round again the same way**: the drawing pasted over the wrong part of the picture (the lane's puddles that came as slabs, its sky that should be the Pit's wall), and one more pass.
- **The other hours are not made again.** `hour()` in `pitpack.py` lights the day's picture as the game's own drawing is lit: each part of it as much darker, lighter and other in colour as the
  drawing is between the two hours, and what burns then (a window, a lamp, the lights on the far wall) laid on from the drawing. The boards and the stones are then the same boards at every hour, and it takes seconds.
- **What stands in the place stays in the picture.** The game cuts a barrel or a rail out of it by the painter's own drawing of that piece, when a man goes behind it. No sheet of cut-outs is needed.
- **What the wind moves comes out of the picture and hangs over it.** A cloth is cut along its own edge (GrabCut from a rough outline), the wall behind is filled in, and the game shears the cut cloth from its line down. A picture with washing baked into it stands dead beside a man who moves: he asked for it back the first time he saw it.
- **Then it is held to the look's rules, by measure** (`python3 test.py places`), and three things in `pitpack.py` bring it there without changing what is in it. `degild()`: the model paints straw, dry grass and lit windows in the gilt's own
  yellow, and the Pit has no gold; straw goes paler and a window goes to the city's orange. `cloud()` (the prologue's): a haze made smooth reads as a flat patch, so it gets the unevenness of smoke. `lift()`: the shadow he has to stand
  against is opened, only there and only the dark of it: the bar's porch, the stalls, the head of the Shelf stair, the Lane stair at dusk, the kitchen wall at night.
- **The gates and the back door are the picture's own boards**, turned as the game turns the leaf.
- **The far wall over the roofs is brought to the light of the wall above it** (`evenbg`, `seam`), or an upright phone shows where one picture ends.
- Letters: most came back right this time. The game's own are still laid over them, in the picture's light.
