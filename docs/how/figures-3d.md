# The 3D figures

Since V128 the people of the prologue are 3D models inked to look drawn, over the game's own 2D places (`spike/three/`; its README lists
the files). Asked for on 23 December 2026, sketched a group at a time to his word on each, and finished on the 24th.

- **What it is.** One more part of the published page (build.py `build_three`, `game_page`): three.js and the folder's files, bundled by
  esbuild into spike/three/out/three.js, made again when a source is newer. It comes after the skins and the drawn movement, so it has the
  last word on who is drawn how, and before options.js. `npm install` in the clone brings three.js and esbuild. test_page.html has none of
  it: the page suites and the look review draw the painted figures, and the 3D has a suite of its own.
- **How it gets into the picture.** It stands in for `KaelLook.draw`, `KaelLook.armPiece`, `CastLook.draw`, `BeastLook.draw` and
  `BeastLook.tailPiece` (game.js `install`): each figure is drawn on one WebGL canvas and set down where its painting would have been. So the
  rules, the ragdoll, the poses, the light, the finish, the shadows and the layers are the game's own and know nothing of it. The effects
  that follow a blade (the blur, the lit edge, the afterimages) are taken from the model while its man is 3D.
- **Who is covered.** Ilyas in the prologue, in the long coat or out of it, whole or not; the named cast; every ordinary man (field hands,
  bikers, police, the restaurant's, the street's, the guards); the goblins, whole or in two; Ixet and his tail. **Painted still:** Act I and all
  its people, Ilyas's Act I clothes, anyone on a bike, the diners in the windows, weapons on the floor, the cuts on the cast
  (`drawMarks`), the dream pictures in the fall.
- **When it cannot be had** the painting is drawn in its place, a man at a time: no WebGL, a failure in the drawing (`THREED.err`, for the
  visit), the graphics card taken from a page put away (`THREED.lost`, until it is given back). The row "3D figures" in Options turns it off
  and is kept (`sk_look2`, `three`); `?three=0` does for a tool.
- **The figures there are** (figs.js). A figure is made the first time its man is drawn, 15 to 90 ms. When he has left the scene it is
  kept for the next man of the same look (`sig`: Ilyas in the next scene, everyone in a fight tried again), six at most, and what the card
  holds of the rest is let go. While the screen is black (`S.fade` 1) only one is made to a picture. Never dispose of a material: with the
  last of them goes the shader, built again at a cost. The goblins' heads and Ixet's are carved as the station's scenes open.
- **It keeps the rules.** Nothing it does is read by the game: the same seed gives the same fight, 3D or painted. three.js names its objects
  with `Math.random`, which a seeded check notices, so the bundle has dice of its own (dice.js) and the build refuses it otherwise.
- **The faces** (head_data.js) are Far Verge's generator's. Each but two is kept as its points' distance from the plain face's, a byte
  each: within a hundredth of a unit.
- **To look at it**: `python3 spike/three/build_three.py` makes the test page (one of them at a time beside his painting, standing, walking,
  turning, cutting; any fight). `INJ=spike/three/out/three.js node uiwork/look/audit.js ...` is the look audit with them in.
- **Its check** is `threepage` (sk_three_page.js, about three minutes): the prologue's fights with nobody painted who should not be, three
  fights the same in 3D and painted, the row in Options, the card taken away and given back, no WebGL.
- **The look audit with them in** (V128, an upright phone, the prologue's 47 frames): his outline reads as well as the painting's or better in
  most, and the ground round him is as it was. Two frames are under the rule's two thirds: dining f5 (.62; painted .59) and kitchen f2 (.64;
  painted .69), where his dark hem is on the dark floor. Looked at and let stand.
