# Open sketches

What is made and not finished. Several sessions work on the repo at once, so this is how each sees what the others have left open. A session that pushes a sketch adds a line; the commit that finishes or drops it takes the line out. If the area you are asked to work in has one here, tell him and ask whether to finish that first.

One line each: the date, the branch, what it is, what is still open.

- 29 Dec, `claude/woman-in-violet`: the woman in violet, a new 3D figure from his picture of her (`spike/three/violet.js`, with loose hair in `tresses.js`; a working name, in no scene yet). Her page is "The woman in violet in 3D: test", artifact `2af9cf95-7255-495c-bb54-0931842a3ff9`. Open: his verdict; her name, her part and her weapon; the painted stand-in is only roughly her; no suites run.
- Since V136, the city's skyline and the new Hallowell Tower (`docs/how/city.md`): the sand in the windows of the desert dream (the fall) has not been looked at against the new tower; Act I is as it was. No phone has been timed.
- 23 Dec, `claude/scene-load`: the next places' textures made ahead in the story. A loading test.
- 13 Nov, `claude/ink-dither-test`: a blue-noise dither, a film grain and brushed trails, each a switch, all off. Open: his verdict.
- 11 Nov, `claude/fine-figures`: the finer figures (hands, boots, faces, plaited braids). Open: his verdict.

## Faults seen, not started

- 28 Dec, on V142 and V143: the dining room on the game's older rules, from one seed (`Math.random=mulberry32(7*977+5)`), played twice in fresh pages and neither drawn, came out once with a body half a unit off at the 18th blow and otherwise the same. Something in the page answers to the real clock. Not seen under the new rules in seven seeds. (29 Dec: the Line's fight came out another way in 2 of 9 runs of the look review on one build, so its `line_c3.7` read .65 once on a wide screen, .84 in the others.)
- Since V138, the dining room made of pictures (`docs/how/picture-places.md`, Still open): broken chairs and tables fall apart into the old plain sticks, and what the grenade throws on Lamplight Street's flags is still drawn in ink over the pictured street. The shared vine zigzags on short waves (`EnvLook.vine`; `step: 1` puts it right, and only the dining room asks for it).
- Since V142 (`python3 test.py places vargo lanternup lab_street`): the look review fails `vargo_f4` on a repeat (the dormers along the bistro's roof, evenly spaced in his own picture: .75, .70 at most) and `lanternup_x1.4` on a flat patch (the night sky beside the fireball for a moment: 2.2% of the picture, 2% at most). He passed the street as it is, so both stand as they are; keeping them in `uiwork/look/kept.json` needs his word. Two of its entries, `lanternup`'s repeat and `lanternup_x3.2`'s cost, are no longer needed.
- 28 Dec: the prologue's other cutscenes, checked by the cinematic reviewer: 62 faults, numbered, in his doc (https://claude.ai/artifact/EhFEwCDVaCcB6tinDYyfHF). Put right in V137: 1, 2, 3, 21, 26, 29, 32, 37, 43, 44, 53 and 54. The other 50 wait for his word on which to do.
- 23 Dec: elbows and knees snap from one bend to the other in a single frame in a fight, about 60 times in six one-minute scenes (a rough count; some may be meant). Seen by eye once: Brask's far arm as he goes into Corkscrew in the dining room. Most likely in the drawn movement (`spike/motion/motion.js`), which finds elbows and knees apart from the ragdoll.
- Since V129: the look review fails the highway's frames of the ride (`python3 test.py places highway`): the light under the viaduct (`docs/how/scene-ride.md`, he passed it as it is), flat patches there and in the red night sky. None of it is in `uiwork/look/kept.json`: entries there need his word. Its `highway_t7` also costs more than the fall's dearest frame: 148% on V143 and 167% on V144, timed the same morning. With the pictures in (V144) the flat patches there are gone but for `highway_t0.7`'s.
