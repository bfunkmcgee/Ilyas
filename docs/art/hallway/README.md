# The service hallway: how it is made

From his three pictures of 31 December 2026 (`docs/art/hallway-1.jpg` to `-3.jpg`; what was taken from each is in [docs/art/README.md](../README.md)). It is only ever seen side-on, so there is nothing here for the films. One model in Blender at the game's own measures (`WING`, sk_ballroom.js), with the ballroom's kit and camera (`../ballroom/kit.py`, `view.py`), rendered in the page's view.

| Script | What it does |
|---|---|
| `tex.py out` | his metal and his gold glass, lifted out of the second picture with the light taken out of them, and the glimpse of the ballroom through the open door (from `ballroom-4.jpg`) |
| `hall.py` | the hallway, its door, its four slabs of cover, its lamps. `python3 hall.py x.exr x0 x1 y0 y1 ppu spp [cover] [open]` is one quick look |
| `shots.py out [names]` | every picture (`Q` size, `SPP` how fine): `hall` shut, `office` (a plain shell till it has its own pictures), `cover` (the slots open), `open` (the door open), `slab0` to `slab3` |
| `dev.py`, `pack.py out` | develops them, keeps of `cover` and `open` only what they change, writes `envx/art_service.js` |

`TEX=<tex.py's folder>` tells hall.py where the metal is (`/tmp/hallway-tex` if nothing does). `Q=.5 SPP=10` is three minutes and enough to judge by.

- **The cover comes out of the walls** along slots in the floor, not up out of the floor (`slab`, envx/env_service.js): shut, all that shows of a slab is its end among the panels.
- **Behind the glass** couples go by while there is a ball, and nobody once the cover is out (`glass`).
- **How light it is** is one number, `ex` in dev.py. At .68 it is as dark as his picture and Ilyas is lost against the floor; it stands at 1.4.
