# Open sketches

What is made and not finished. Several sessions work on the repo at once, so this is how each sees what the others have left open. A session that pushes a sketch adds a line; the commit that finishes or drops it takes the line out. If the area you are asked to work in has one here, tell him and ask whether to finish that first.

One line each: the date, the branch, what it is, what is still open.

- 25 Dec, `claude/fall-film`: the fall filmed in the round (spike/three/film.js, its set spike/three/set.js): over the lip, his face, the tower opened and put out, the machine and the man in white, the sand, the vow turned over, the Pit's mouth, the hay from above; the 3D Ilyas in his own memories. He likes that much better (25 Dec). Then each thing he strikes in the Pit filmed in the round too (spike/three/blows.js, the cameras and what flies; spike/three/pit.js, the shaft and the girder, floor, car, pipes, sign, slab, spike and hay as solids that break), and the last shot of the arm: cued by the hits in `pitCut` (BEAT), which only slows the clock, so every blow lands on the same step as before (about 5 s longer in all). The side-on shots of V116 are still under it, and are what shows without WebGL. Open: his verdict on the blows; a real phone's frame time (the set goes coarser by itself when frames run long); the suites, `docs/how/scene-fall.md` and `figures-3d.md`.
- 23 Dec, `claude/scene-load`: the next places' textures made ahead in the story. A loading test.
- 13 Nov, `claude/ink-dither-test`: a blue-noise dither, a film grain and brushed trails, each a switch, all off. Open: his verdict.
- 11 Nov, `claude/fine-figures`: the finer figures (hands, boots, faces, plaited braids). Open: his verdict.

## Faults seen, not started

- 23 Dec: elbows and knees snap from one bend to the other in a single frame in a fight, about 60 times in six one-minute scenes (a rough count; some may be meant). Seen by eye once: Brask's far arm as he goes into Corkscrew in the dining room. Most likely in the drawn movement (`spike/motion/motion.js`), which finds elbows and knees apart from the ragdoll.
- Since V129: the look review fails the highway's frames of the ride (`python3 test.py places highway`): the light under the viaduct (`docs/how/scene-ride.md`, he passed it as it is), flat patches there and in the red night sky. None of it is in `uiwork/look/kept.json`: entries there need his word.
- Since V116: GitHub's run fails on every push for one suite, `lookpage`: he does not land face up at the end of the fall on that machine, since where the hay leaves him depends on rounding. The scene should hold him face up (`docs/how/pitfalls-checks.md`).
