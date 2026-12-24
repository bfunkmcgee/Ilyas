# Open sketches

What is made and not finished. Several sessions work on the repo at once, so this is how each sees what the others have left open. A session that pushes a sketch adds a line; the commit that finishes or drops it takes the line out. If the area you are asked to work in has one here, tell him and ask whether to finish that first.

One line each: the date, the branch, what it is, what is still open.

- 24 Dec, `claude/tank-glass` (on top of `claude/three-road`): the dining room's tank with its glass as a solid pane that cracks from where the body hits, gives under the water and falls in pieces, and the water out of it, all worked out as it happens (`spike/three/fracture.js`, `shards.js`, `glass.js`; drawing only, the game's timing is as it was). On the private test page. Open: his verdict, and how the moment it breaks runs on a phone.
- 24 Dec, `claude/three-road`: the bikes in 3D (his and the gangs'), Ilyas on his in 3D with his coat streaming, cuts in everyone's own clothes and hides, dropped weapons as solid things (`spike/three/bike.js`, `cuts.js`, `fallen.js`). On the private test page. Open: his verdict, and how the Tower Road runs on a phone; `threepage` still expects Ilyas painted on his bike.
- 23 Dec, `claude/scene-load`: the next places' textures made ahead in the story. A loading test.
- 13 Nov, `claude/ink-dither-test`: a blue-noise dither, a film grain and brushed trails, each a switch, all off. Open: his verdict.
- 11 Nov, `claude/fine-figures`: the finer figures (hands, boots, faces, plaited braids). Open: his verdict.

## Faults seen, not started

- 23 Dec: elbows and knees snap from one bend to the other in a single frame in a fight, about 60 times in six one-minute scenes (a rough count; some may be meant). Seen by eye once: Brask's far arm as he goes into Corkscrew in the dining room. Most likely in the drawn movement (`spike/motion/motion.js`), which finds elbows and knees apart from the ragdoll.
- Since V116: GitHub's run fails on every push for one suite, `lookpage`: he does not land face up at the end of the fall on that machine, since where the hay leaves him depends on rounding. The scene should hold him face up (`docs/how/pitfalls-checks.md`).
