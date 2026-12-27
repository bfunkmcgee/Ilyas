# Open sketches

What is made and not finished. Several sessions work on the repo at once, so this is how each sees what the others have left open. A session that pushes a sketch adds a line; the commit that finishes or drops it takes the line out. If the area you are asked to work in has one here, tell him and ask whether to finish that first.

One line each: the date, the branch, what it is, what is still open.

- 26 Dec, `claude/coat-film`: the lobby's opening filmed in the round, his coat shot to rags (`spike/three/lobby.js` the room, `volley.js` the shots, `lead.js` the rounds and the brass; `COAT` in sk_story.js). Second round, on his two notes: he sweeps the coat across himself as a cape is drawn, a cloth swung by the hand (`spike/three/cape.js`), and the glass past the brass doors is the front of Hallowell's office, in the film and in the painted room (`officeGlass`, envx/env_lobby.js), where the second city window was. On the private test page. Open: his verdict; then `docs/how/`, a check and the suites.
- 23 Dec, `claude/scene-load`: the next places' textures made ahead in the story. A loading test.
- 13 Nov, `claude/ink-dither-test`: a blue-noise dither, a film grain and brushed trails, each a switch, all off. Open: his verdict.
- 11 Nov, `claude/fine-figures`: the finer figures (hands, boots, faces, plaited braids). Open: his verdict.

## Faults seen, not started

- 23 Dec: elbows and knees snap from one bend to the other in a single frame in a fight, about 60 times in six one-minute scenes (a rough count; some may be meant). Seen by eye once: Brask's far arm as he goes into Corkscrew in the dining room. Most likely in the drawn movement (`spike/motion/motion.js`), which finds elbows and knees apart from the ragdoll.
- Since V129: the look review fails the highway's frames of the ride (`python3 test.py places highway`): the light under the viaduct (`docs/how/scene-ride.md`, he passed it as it is), flat patches there and in the red night sky. None of it is in `uiwork/look/kept.json`: entries there need his word.
- Since V116: GitHub's run fails on every push for one suite, `lookpage`: he does not land face up at the end of the fall on that machine, since where the hay leaves him depends on rounding. The scene should hold him face up (`docs/how/pitfalls-checks.md`). V130's run there had him face up, and so did V131's and main's after it.
- 26 Dec: GitHub's run of main for V132 failed `threepage` on one line, the train's "painted, everyone is where he was". The check, not the game: which killing moves a fight leans to comes from `S.seed` (`sk_feel.js`, duelStart), and that is drawn from the clock as the page loads, before the check fixes the dice, so two loads can finish a man differently. Put right on `claude/coat-film` (`S.seed=null` with the dice in `sk_three_page.js`); it goes to main with that work.
