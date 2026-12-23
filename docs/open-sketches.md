# Open sketches

What is made and not finished. Several sessions work on the repo at once, so this is how each sees what the others have left open. A session that pushes a sketch adds a line; the commit that finishes or drops it takes the line out. If the area you are asked to work in has one here, tell him and ask whether to finish that first.

One line each: the date, the branch, what it is, what is still open.

- 23 Dec, `claude/three-figure`: Ilyas, Orrin, Hesk and Odile as 3D models inked to look drawn, over the 2D places, moved by the game's own ragdoll, so the Kitchen's fight is all 3D (`spike/three/`; its page is "Ilyas in 3D: test", artifact `69f1e307-8de7-48c9-8102-b52aab2da819`). He says it looks and feels much better, and that Orrin looks great. Open: his word on Hesk, Odile, the blade trails and the cleaver, and whether it runs smoothly on his phone now (he found it slow: half of the scene's work on the GPU was the bloom's blur, eight passes over the whole screen. It is one filter now, `oneFinish` in spike/phaser/host.js, `?oldfx` for the filters it stands for; the lamp-finder in spike/layers/layers.js reads back a small copy, seldom; the 3D figures keep one canvas. The first two are the main game's own and reach the live page only with a finish); then Ilyas's scabbard, blood on blades, coat off, torn coat and lost arm; then the rest of the cast.
- 23 Dec, `claude/scene-load`: the next places' textures made ahead in the story. A loading test.
- 13 Nov, `claude/ink-dither-test`: a blue-noise dither, a film grain and brushed trails, each a switch, all off. Open: his verdict.
- 11 Nov, `claude/fine-figures`: the finer figures (hands, boots, faces, plaited braids). Open: his verdict.

## Faults seen, not started

- 23 Dec: elbows and knees snap from one bend to the other in a single frame in a fight, about 60 times in six one-minute scenes (a rough count; some may be meant). Seen by eye once: Brask's far arm as he goes into Corkscrew in the dining room. Most likely in the drawn movement (`spike/motion/motion.js`), which finds elbows and knees apart from the ragdoll.
- Since V116: GitHub's run fails on every push for one suite, `lookpage`: he does not land face up at the end of the fall on that machine, since where the hay leaves him depends on rounding. The scene should hold him face up (`docs/how/pitfalls-checks.md`).
