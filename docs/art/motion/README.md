# What moves in the pictures

How the maps are made that `docs/how/living-places.md` tells of (V147).

The picture of a place is one still thing. `envx/env_motion.js` draws the parts of it that can move over it each frame, bent, slid or lit a little otherwise, by a small shader (WebGL 2) that reads the place's own still layer and a small map of what may move. Nothing is repainted and no new pictures are needed: a place only wants a map.

1. `node docs/art/motion/layers.js <folder> field:f2 ...` takes each place's still layer from the page (`python3 build.py --qa` first). The roof's upper picture goes in the folder too, as `roof_top.png` (`EnvLook.ART.roof.src.top`).
2. `python3 docs/art/motion/maps.py <folder> envx/art_motion.js [folder for looking]` makes the maps (about 115 KB for all of them). Give it the third folder: it lays each map over its picture, a colour a channel.

What was learned:

- **Whatever stands still must be nought in the map to its very edge, and a few units past it.** Cloud whose map ran up to a tower bent the tower. The sky is cut out, shrunk five or six units, then softened by two.
- **Fog in front of things is drawn over them, not slid** (the office): sliding it bent the steeples in it.
- **What twinkles is a point of light alone** (an opening four units round takes the points away; what it took is the map). A blur in its place made a clear sky twinkle in squares beside a dark window bar.
- **Sideways is free on brick**: a lamp swinging over courses of brick may take a little of the wall with it, and nobody sees it.
- **What is painted on a wet road does not swim** (lines, covers): only what the water shows.
