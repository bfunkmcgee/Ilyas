# Open sketches

What is made and not finished. Several sessions work on the repo at once, so this is how each sees what the others have left open. A session that pushes a sketch adds a line; the commit that finishes or drops it takes the line out. If the area you are asked to work in has one here, tell him and ask whether to finish that first.

One line each: the date, the branch, what it is, what is still open.

- 24 Dec, `claude/chase-between`: V129 ready but for one ruling. Everything since V128 (the bikes, cuts and dropped weapons in 3D; the fish tank's glass; the family's helicopter and the guns; the Sunfall; the ride between the two bike fights), with its docs and checks. Waits on: the look review finds the road under the viaduct too dark round Ilyas by its rules (54% of his outline reads on a phone with the 3D in, two thirds asked for; the ground round him .11, .2 asked for) and three flat patches there and over the garage: brighten it, or let it stand as he passed it, which means entries in `uiwork/look/kept.json` (and the ramp's two old ones moved from `highway_t4` to `highway_t7`). Then main and the live page.
- 23 Dec, `claude/scene-load`: the next places' textures made ahead in the story. A loading test.
- 13 Nov, `claude/ink-dither-test`: a blue-noise dither, a film grain and brushed trails, each a switch, all off. Open: his verdict.
- 11 Nov, `claude/fine-figures`: the finer figures (hands, boots, faces, plaited braids). Open: his verdict.

## Faults seen, not started

- 23 Dec: elbows and knees snap from one bend to the other in a single frame in a fight, about 60 times in six one-minute scenes (a rough count; some may be meant). Seen by eye once: Brask's far arm as he goes into Corkscrew in the dining room. Most likely in the drawn movement (`spike/motion/motion.js`), which finds elbows and knees apart from the ragdoll.
- Since V116: GitHub's run fails on every push for one suite, `lookpage`: he does not land face up at the end of the fall on that machine, since where the hay leaves him depends on rounding. The scene should hold him face up (`docs/how/pitfalls-checks.md`).
