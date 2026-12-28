# Open sketches

What is made and not finished. Several sessions work on the repo at once, so this is how each sees what the others have left open. A session that pushes a sketch adds a line; the commit that finishes or drops it takes the line out. If the area you are asked to work in has one here, tell him and ask whether to finish that first.

One line each: the date, the branch, what it is, what is still open.

- 28 Dec, `claude/prologue-loops`: when the prologue's song is over, two instrumental loops of it play one after the other and round again to the end of the fall (`BED` in sk_storyui.js; music/loop_a1 to loop_b3.mp3). Cut from the author's WAVs of two Suno takes: "Loop A - Embers (pick)", clip 1d40ab4b, 20.350 to 130.456 s (44 bars, -19.5 LUFS), and "Loop B - Steel (pick)", clip 221014b6, 31.348 to 120.379 s (36 bars, -19 LUFS), each loop starting and ending on a phrase. On a private test page (https://claude.ai/artifact/UKmt3Nhxx3Mc5Egk9L5ZDW) with buttons to each hand-over. Open: his verdict by ear on the hand-overs and the level, whether the loops also start on Continue and from a chapter (they do not now), a phone.
- Since V136, the city's skyline and the new Hallowell Tower (`docs/how/city.md`): the streets under the filmed roof and cradle (set.js, `CITY`) are still the old lit grid, seen on a wide screen over the roof's edge too; the sand in the windows of the desert dream (the fall) has not been looked at against the new tower; Act I is as it was. No phone has been timed.
- 23 Dec, `claude/scene-load`: the next places' textures made ahead in the story. A loading test.
- 13 Nov, `claude/ink-dither-test`: a blue-noise dither, a film grain and brushed trails, each a switch, all off. Open: his verdict.
- 11 Nov, `claude/fine-figures`: the finer figures (hands, boots, faces, plaited braids). Open: his verdict.

## Faults seen, not started

- Since V138, the dining room made of pictures (`docs/how/picture-places.md`, Still open): broken chairs and tables fall apart into the old plain sticks, and the room seen through the Lantern's windows from the street is still the painted one. The shared vine zigzags on short waves (`EnvLook.vine`; `step: 1` puts it right, and only the dining room asks for it).
- 28 Dec: the prologue's other cutscenes, checked by the cinematic reviewer: 62 faults, numbered, in his doc (https://claude.ai/artifact/EhFEwCDVaCcB6tinDYyfHF). Put right in V137: 1, 2, 3, 21, 26, 29, 32, 37, 43, 44, 53 and 54. The other 50 wait for his word on which to do.
- 23 Dec: elbows and knees snap from one bend to the other in a single frame in a fight, about 60 times in six one-minute scenes (a rough count; some may be meant). Seen by eye once: Brask's far arm as he goes into Corkscrew in the dining room. Most likely in the drawn movement (`spike/motion/motion.js`), which finds elbows and knees apart from the ragdoll.
- Since V129: the look review fails the highway's frames of the ride (`python3 test.py places highway`): the light under the viaduct (`docs/how/scene-ride.md`, he passed it as it is), flat patches there and in the red night sky. None of it is in `uiwork/look/kept.json`: entries there need his word. Its `highway_t7` also costs 139% of the fall's dearest frame (27 Dec; the same by turns on V134 and V135).
- Since V134: the look review fails `line_f2` on flat black (9%, 5% at most). Nothing drawn there changed: the train's opening runs a second longer, so the review's moment falls on another blow of the fight, the panel up and the lens drawn back under a bay with a dead lamp, where the vault's brick is a hair under the limit. The game before it had darker moments than that in the same fight (18% on the player's turn). To pass it the vault wants a little more light, which changes the place: his word.
