# Open sketches

What is made and not finished. Several sessions work on the repo at once, so this is how each sees what the others have left open. A session that pushes a sketch adds a line; the commit that finishes or drops it takes the line out. If the area you are asked to work in has one here, tell him and ask whether to finish that first.

One line each: the date, the branch, what it is, what is still open.

- 23 Dec, `claude/three-figure`: Ilyas, Orrin, Hesk and Odile as 3D models inked to look drawn, over the 2D places, moved by the game's own ragdoll, so the Kitchen's fight is all 3D (`spike/three/`; its page is "Ilyas in 3D: test", artifact `69f1e307-8de7-48c9-8102-b52aab2da819`). He says it looks and feels much better, and that Orrin looks great. The arc-blade is in 3D in all its states (rolled on his belt, unrolling, locking, a sword, a whip) and blades take blood and go into bodies. He says the blade looks right. His coat is in 3D cut, shot to rags, held up as a shield, swept open and off, and so are his bare inked arms, the torn shoulder and the lost arm (the page's Coat button steps through them; the lobby and the fall play through in 3D). He says those look good. The rest of the named cast and every ordinary man of the dining room, kitchen, street and lobby are in 3D too, with any weapon they hold, so the story is 3D from Lamplight Street to the office but for the road, the station's goblins and Ixet. He says Sable, Iyla and Kessa are women: they and Amri have a woman's body (`build.fem`) and faces of their own. Sable's figure is fuller, at his asking (24 Dec: `build.full`, two rounded forms on a finer mesh). Open: his word on them; Iyla and Brask, whom the game had as each other (24 Dec, his word): Iyla is the tall woman in the violet coat with the spear Reservation, Brask the small man with the dagger Corkscrew; on main since V127; then the road's people, goblins and Ixet; then finishing it for the game (made ahead of time, the faces' data packed smaller).
- 23 Dec, `claude/scene-load`: the next places' textures made ahead in the story. A loading test.
- 13 Nov, `claude/ink-dither-test`: a blue-noise dither, a film grain and brushed trails, each a switch, all off. Open: his verdict.
- 11 Nov, `claude/fine-figures`: the finer figures (hands, boots, faces, plaited braids). Open: his verdict.

## Faults seen, not started

- 23 Dec: elbows and knees snap from one bend to the other in a single frame in a fight, about 60 times in six one-minute scenes (a rough count; some may be meant). Seen by eye once: Brask's far arm as he goes into Corkscrew in the dining room. Most likely in the drawn movement (`spike/motion/motion.js`), which finds elbows and knees apart from the ragdoll.
- Since V116: GitHub's run fails on every push for one suite, `lookpage`: he does not land face up at the end of the fall on that machine, since where the hay leaves him depends on rounding. The scene should hold him face up (`docs/how/pitfalls-checks.md`).
