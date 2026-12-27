# Open sketches

What is made and not finished. Several sessions work on the repo at once, so this is how each sees what the others have left open. A session that pushes a sketch adds a line; the commit that finishes or drops it takes the line out. If the area you are asked to work in has one here, tell him and ask whether to finish that first.

One line each: the date, the branch, what it is, what is still open.

- 27 Dec, `claude/cradle-film`: the window cleaners' platform breaking, filmed in the round (the wire, the run, Kade's climb, the heel, the fall, up the rope and in at the gap), 25 shots, on the private test page as "The platform breaks". Second round (his notes, 27 Dec): Kade's climb given weight (`weight.js`), a held head turned before it is tipped, and the rope simulated (`cable.js`). Third (27 Dec): Kade's braid hangs by itself and stays behind him, in fights too (`braid.js`), Ilyas climbs hand over hand, and a held body's elbows go as an arm's do, clear of the other arm, head and chest (`hold.js`). Fourth (27 Dec): the room he swings into is the office's own picture laid back on its walls and floor, with its furniture and Hallowell stood up in it, and the lens ends on the view the fight has (`office.js`); from outside the gap shows the same room and the same broken glass; he lands by the desk with his blade rolled up and draws it there (`INSPOT`, the officeback opening in `sk_gondola.js`). Open: his verdict; at the finish the suites and look frames that know the old timing (`gondola_c1.8`, `_c4.4`, `_o3.2`), `docs/how/scene-cradle.md`, and a check.
- 23 Dec, `claude/scene-load`: the next places' textures made ahead in the story. A loading test.
- 13 Nov, `claude/ink-dither-test`: a blue-noise dither, a film grain and brushed trails, each a switch, all off. Open: his verdict.
- 11 Nov, `claude/fine-figures`: the finer figures (hands, boots, faces, plaited braids). Open: his verdict.

## Faults seen, not started

- 23 Dec: elbows and knees snap from one bend to the other in a single frame in a fight, about 60 times in six one-minute scenes (a rough count; some may be meant). Seen by eye once: Brask's far arm as he goes into Corkscrew in the dining room. Most likely in the drawn movement (`spike/motion/motion.js`), which finds elbows and knees apart from the ragdoll.
- Since V129: the look review fails the highway's frames of the ride (`python3 test.py places highway`): the light under the viaduct (`docs/how/scene-ride.md`, he passed it as it is), flat patches there and in the red night sky. None of it is in `uiwork/look/kept.json`: entries there need his word.
- Since V116: GitHub's run fails on every push for one suite, `lookpage`: he does not land face up at the end of the fall on that machine, since where the hay leaves him depends on rounding. The scene should hold him face up (`docs/how/pitfalls-checks.md`). V130's run there had him face up, and so did V131's and main's after it.
