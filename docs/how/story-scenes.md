# The story's stages and scenes

- sk_story.js / sk_storyui.js: STAGES (sundown field chase highway roadblock vargo dining kitchen platform line deep lobby office roof fall). A
  scene is a generator the sim runs a step at a time (`S.cut`), so scenes are as repeatable as fights. `S.story` null means the lab.
  The hero is one Fighter for the whole run (`S.story.K`): what a stage leaves on him (a bike under him, `rideLean`, `offstage`) goes
  on into the next stage unless that stage or the one before clears it. A bike the scene drives can carry its rider (`B.carry`: that
  share of its speed is moved straight into his body each step, so his saddle's springs follow only the rest): the field's ride-out
  (since V83, asked for) goes flat out to 1300 units a second in under a second with three quarters carried, the front up through
  the shift, a second rev, and off the edge of the picture.
- An elf's dash in a scene (since V85, asked for): `dashTo(f, x, z, o)` (`dashPlan` the keys) drops him into the run, low and leaning
  with his arms trailing, carries his hips to the mark at an even pace (`lin` between the keys; `o.v` units a second, 600 unless
  said), bounds any concrete barrier on the way with his knees drawn up (`f.vaultDiv` lets him through it while he is over it), and
  slides onto the mark low (`o.low`: he stays down, to take something off the ground). `f.blur` streams the afterimages off him and
  `f.sceneAgile` lets his body answer as quickly as in a fight. The field's outro dashes him to the bike; the checkpoint's outro
  drops the rifle, dashes him over the concrete to the gunner thrown off the carrier, takes the grenade off his belt, sweeps the
  coat open with the hand that holds it (as at the bistro's door: `K.coatOpen`), puts it in the loop on the lining, says his line
  and dashes him up the road out of the picture.
- The opening, `sundown` (since V58; no number, no title, so not a chapter: Begin plays it): the road outside the Sprawl at sundown
  (arena `outskirts`, envx/env_outskirts.js: the sun going down behind hills on the left, `sunNow()` sinking it over the scene from `S.story.sun.t0`,
  the city with the Hallowell tower on the right, poplars on the brow, the road along the rise bending over it on the right:
  `SUNDOWN.road`). It is cut as a film (since V59): it opens on the sky under the prologue's title (`S.story.title`, drawn in
  drawStoryScreen with no card behind it) and tilts down to him (`sundownTilt` eases the band between `SUNDOWN.shots`: sky, road,
  close, ride, city); the picture closes in slowly while he talks; he sits the bike upright (`K.rideLean`) and turns his head alone
  to the sun (`turnHead`: `f.headTurn`, which the look draws as the head's own turn in profile, round past the viewer; not
  `lookAt`, whose glance tilts the head back on the neck); he says three lines, starts the bike (a small `S.camKick` at the
  launch) and rides off over the brow; the picture turns to the city and his tail light crosses the valley toward it
  (`S.story.far`, drawn by the painter's live, hidden behind the fence's posts) as the light dims and the screen fades;
  `sundownEnd` takes him off the bike. A soft wind plays while the scene is on the outskirts (`windFrame` in sk_storyui.js). While he says the second line ("On the wire...") `S.story.sand` is set for
  `SUNDOWN.sand.dur`, and the page draws a few grains of sand blowing past the bike (`storySand` in sk_storyui.js): a hallucination,
  his desert, meant to be missed the first time (no sound, faint, quick). The fall's monologue is where the wire and the Rangers are
  said outright. The camera there has narrow-screen settings: `S.camCut.xn` (where it looks) and `S.camCut.bandN` (the band kept
  between the bars) next to `wn`; the lighting pass lights the outskirts from the low sun (sk_lightui.js `SC`, `MOON`).
