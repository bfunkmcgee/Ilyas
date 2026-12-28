# Open sketches

What is made and not finished. Several sessions work on the repo at once, so this is how each sees what the others have left open. A session that pushes a sketch adds a line; the commit that finishes or drops it takes the line out. If the area you are asked to work in has one here, tell him and ask whether to finish that first.

One line each: the date, the branch, what it is, what is still open.

- Since V136, the city's skyline and the new Hallowell Tower (`docs/how/city.md`): the streets under the filmed roof and cradle (set.js, `CITY`) are still the old lit grid, seen on a wide screen over the roof's edge too; the sand in the windows of the desert dream (the fall) has not been looked at against the new tower; Act I is as it was. No phone has been timed.
- 28 Dec, `claude/cradle-faults`: the platform scene's faults the cinematic reviewer found (spike/three/hang.js alone): Kade's sword thrown clear in the run, the catch seen, the cut clear of the deck with its spark on the blade, the kick carried into `let`, the fall clear of the platform. Open: his verdict; no suites run.
- 23 Dec, `claude/scene-load`: the next places' textures made ahead in the story. A loading test.
- 13 Nov, `claude/ink-dither-test`: a blue-noise dither, a film grain and brushed trails, each a switch, all off. Open: his verdict.
- 11 Nov, `claude/fine-figures`: the finer figures (hands, boots, faces, plaited braids). Open: his verdict.

## Faults seen, not started

- 28 Dec: the prologue's other cutscenes, checked by the cinematic reviewer: 62 faults, numbered, in his doc (https://claude.ai/artifact/EhFEwCDVaCcB6tinDYyfHF). Eight to fix first: 43 and 44 the office kick, 21 Orrin's chop, 29 the fireball's straight edge, 32 the goblin lifted with no hand, 37 the ear across Ixet, 53 and 54 the inking in the fall. Three run across scenes: 1 `storyDuel` clears `S.fade` before the title card, 2 the camera is late at the lift run's cuts, 3 the whip's smear is lost with the layers on and the ramp's white flash is never drawn (`drawStoryScreen` is hooked before sk_rideui.js replaces it). His word on which to do.
- 23 Dec: elbows and knees snap from one bend to the other in a single frame in a fight, about 60 times in six one-minute scenes (a rough count; some may be meant). Seen by eye once: Brask's far arm as he goes into Corkscrew in the dining room. Most likely in the drawn movement (`spike/motion/motion.js`), which finds elbows and knees apart from the ragdoll.
- Since V129: the look review fails the highway's frames of the ride (`python3 test.py places highway`): the light under the viaduct (`docs/how/scene-ride.md`, he passed it as it is), flat patches there and in the red night sky. None of it is in `uiwork/look/kept.json`: entries there need his word. Its `highway_t7` also costs 139% of the fall's dearest frame (27 Dec; the same by turns on V134 and V135).
- Since V134: the look review fails `line_f2` on flat black (9%, 5% at most). Nothing drawn there changed: the train's opening runs a second longer, so the review's moment falls on another blow of the fight, the panel up and the lens drawn back under a bay with a dead lamp, where the vault's brick is a hair under the limit. The game before it had darker moments than that in the same fight (18% on the player's turn). To pass it the vault wants a little more light, which changes the place: his word.
- Since V116: GitHub's run fails on every push for one suite, `lookpage`: he does not land face up at the end of the fall on that machine, since where the hay leaves him depends on rounding. The scene should hold him face up (`docs/how/pitfalls-checks.md`). V130's run there had him face up, and so did V131's and main's after it.
