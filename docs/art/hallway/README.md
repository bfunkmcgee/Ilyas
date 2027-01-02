# The service hallway and the security office: how they are made

From his pictures of 31 December 2026 (`docs/art/hallway-1.jpg` to `-3.jpg`, `office-1.jpg` to `-4.jpg`, and the case in `aria-1.jpg` and `-2.jpg`; what was taken from each is in [docs/art/README.md](../README.md)). It is only ever seen side-on, so there is nothing here for the films. One model in Blender at the game's own measures (`WING`, sk_ballroom.js), with the ballroom's kit and camera (`../ballroom/kit.py`, `view.py`), rendered in the page's view.

| Script | What it does |
|---|---|
| `tex.py out` | his metal, lifted out of the second picture with the light taken out of it; the chair's leather and the coat from his office pictures; the three monitors' pictures (from `feeds/`, shots of the game itself) |
| `across.py out` | what lies across the ballroom from the service door, into the same folder (3 minutes; after tex.py) |
| `hall.py` | the hallway, its door, its four slabs of cover, its lamps. `python3 hall.py x.exr x0 x1 y0 y1 ppu spp [cover] [open]` is one quick look |
| `office.py` | the office, which hall.py calls: its walls, monitors, coat, rack, case, chair, desk and what is on it |
| `shots.py out [names]` | every picture (`Q` size, `SPP` how fine): `hall` shut, `office`, `case` (the case again, finer, for the close shot), `desk`, `charge` (gone once he has it), `cover` (the slots open), `open` (the door open), `slab0` to `slab3` |
| `dev.py`, `pack.py out` | develops them, keeps of `cover` and `open` only what they change, writes `envx/art_service.js`; a picture that was not rendered again stays as it is |

`TEX=<tex.py's folder>` tells hall.py where the metal is (`/tmp/hallway-tex` if nothing does). `Q=.5 SPP=10` is three minutes and enough to judge by.

- **The cover comes out of the walls** along slots in the floor, not up out of the floor (`slab`, envx/env_service.js): shut, all that shows of a slab is its end among the panels.
- **The office is laid over the hallway's picture**, cut along the wall between the two (`office` in pack.py), so either can be made again without the other.
- **The desk is a picture of its own**, since the guard sits behind it. The pistols in the case are the 3D ones; the glass, the light in the lock and the monitors' flicker are drawn by the page (`duetCase`, `feeds`).
- **What is seen through the door** is the ballroom's own model from that doorway (`across.py`): over the floor to its windows, its end wall on the right. The great stair is along the wall the door is in, so it is out of sight. It is laid just behind the wall, so its floor meets the sill.
- **No window beside the door** (his word, 2 January 2027): the wall's panels go on up to the door. Until then there was an arched one of gold glass with couples going by behind it.
- **How light it is** is one number, `ex` in dev.py. At .68 it is as dark as his picture and Ilyas is lost against the floor; it stands at 1.4.
