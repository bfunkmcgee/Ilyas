# Open sketches

What is made and not finished. Several sessions work on the repo at once, so this is how each sees what the others have left open. A session that pushes a sketch adds a line; the commit that finishes or drops it takes the line out. If the area you are asked to work in has one here, tell him and ask whether to finish that first.

One line each: the date, the branch, what it is, what is still open.

- 25 Dec, `claude/checkpoint-3d` (on top of `claude/train-film`): the armoured carrier and the police cars as solid things (`spike/three/carrier.js`, `cruiser.js`, put in the Checkpoint by `checkpoint.js`), whole and burnt out, the gunner stood in the hatch, a second car nose on behind the barrier. On the private test page. Open: his verdict; the second car is an addition.
- 25 Dec, `claude/train-film`: the train's three stages filmed in 3D (the Platform, the Line, the Deep Station), and the wrecked station solid behind the fight with Ixet. On the private test page. Open: his verdict; the tunnel behind the fight on the Line is still the painted one. (His walk in it, `spike/three/walk.js`: he found his feet running into the deck, 25 Dec; fixed on `claude/checkpoint-3d`, which is on top of this.)
- 23 Dec, `claude/scene-load`: the next places' textures made ahead in the story. A loading test.
- 13 Nov, `claude/ink-dither-test`: a blue-noise dither, a film grain and brushed trails, each a switch, all off. Open: his verdict.
- 11 Nov, `claude/fine-figures`: the finer figures (hands, boots, faces, plaited braids). Open: his verdict.

## Faults seen, not started

- 23 Dec: elbows and knees snap from one bend to the other in a single frame in a fight, about 60 times in six one-minute scenes (a rough count; some may be meant). Seen by eye once: Brask's far arm as he goes into Corkscrew in the dining room. Most likely in the drawn movement (`spike/motion/motion.js`), which finds elbows and knees apart from the ragdoll.
- Since V129: the look review fails the highway's frames of the ride (`python3 test.py places highway`): the light under the viaduct (`docs/how/scene-ride.md`, he passed it as it is), flat patches there and in the red night sky. None of it is in `uiwork/look/kept.json`: entries there need his word.
- Since V116: GitHub's run fails on every push for one suite, `lookpage`: he does not land face up at the end of the fall on that machine, since where the hay leaves him depends on rounding. The scene should hold him face up (`docs/how/pitfalls-checks.md`). V130's run there had him face up, once: watch it before this line goes.
