# The story's stages and scenes

- sk_story.js / sk_storyui.js: STAGES (sundown field chase highway roadblock vargo dining kitchen platform line deep lobby office roof fall). A
  scene is a generator the sim runs a step at a time (`S.cut`), so scenes are as repeatable as fights. `S.story` null means the lab.
  The hero is one Fighter for the whole run (`S.story.K`): what a stage leaves on him (a bike under him, `rideLean`, `offstage`) goes
  on into the next stage unless that stage or the one before clears it. A bike the scene drives can carry its rider (`B.carry`: that
  share of its speed is moved straight into his body each step, so his saddle's springs follow only the rest): the field's ride-out
  (since V83, asked for) goes flat out to 1300 units a second in under a second with three quarters carried, the front up through
  the shift, a second rev, and off the edge of the picture.
- Coming into a stage (V137). A stage with a title card is black until the card is up, and then its place comes up dim behind it: the page
  draws that (`drawStoryScreen`), so a stage whose scene fades itself in (`S.fade` 1 in its setup) is as it was. A stage with no card
  (`cardDur` 0) is cut to, and `storyStage` takes its scene's first step at once, so its camera or its filmed shot is up before
  anything of it is drawn. A cut that must not drift into place has `S.camCut.snap`. What a stage's setup leaves out for its scene to
  do at the start is therefore done by the time `storyStage` returns. Checks: `threepage`, "what the review found".
- A scene that needs two people at one spot while the fight had them elsewhere puts them there (`shiftTo`, then `build()`, and
  `curBody` and `curArm` set again): those two hold places in the room, and an action that starts from the old ones hauls the body
  back across it. The cleaver's did, and dragged the block along.
- An elf's dash in a scene (since V85, asked for): `dashTo(f, x, z, o)` (`dashPlan` the keys) drops him into the run, low and leaning
  with his arms trailing, carries his hips to the mark at an even pace (`lin` between the keys; `o.v` units a second, 600 unless
  said), bounds any concrete barrier on the way with his knees drawn up (`f.vaultDiv` lets him through it while he is over it), and
  slides onto the mark low (`o.low`: he stays down, to take something off the ground). `f.blur` streams the afterimages off him and
  `f.sceneAgile` lets his body answer as quickly as in a fight. The field's outro dashes him to the bike; the checkpoint's outro
  drops the rifle, dashes him over the concrete to the gunner thrown off the carrier, takes the grenade off his belt, sweeps the
  coat open with the hand that holds it (as at the bistro's door: `K.coatOpen`), puts it in the loop on the lining, says his line
  and dashes him up the road out of the picture. Since V158 both are filmed nearer on an upright phone (`xn`, `wn` of `S.camCut`): the
  camera leaves for the bike ahead of him, and keeps with his hands at the checkpoint, its height set from the lane he stands in
  (`bandN`; without it his feet were cut off). The rifle is thrown down: its upper end pushed away from him, or it stands on end in the road.
- The opening, `sundown` (since V58; no number, no title, so not a chapter: Begin plays it), is a ride filmed in the round since V132:
  [scene-opening.md](scene-opening.md). Under it, and seen where there is no 3D, is the painted road outside the Sprawl (arena `outskirts`,
  envx/env_outskirts.js: the sun going down behind hills on the left, `sunNow()` sinking it over the scene from `S.story.sun.t0`, the city with
  the Hallowell tower (city.md) on the right, poplars on the brow, the road along the rise bending over it on the right: `SUNDOWN.road`). It opens on the
  sky under the prologue's title (`S.story.title`, drawn in drawStoryScreen with no card behind it) and tilts down (`sundownTilt` eases the
  band between `SUNDOWN.shots`); he rides through, left to right; the picture closes in on the sun while he speaks; it turns to the city and
  his tail light crosses the valley toward it (`S.story.far`, drawn by the painter's live, hidden behind the fence's posts) as the screen
  fades; `sundownEnd` takes him off the bike. He looks back with his head alone (`turnHead`: `f.headTurn`; not `lookAt`, whose glance tilts
  the head back on the neck). A soft wind plays while the scene is on the outskirts (`windFrame` in sk_storyui.js). While he says the second
  line ("On the wire...") `S.story.sand` is set for `SUNDOWN.sand.dur`, and the page draws a few grains of sand blowing past (`storySand` in
  sk_storyui.js; dusk.js in the filmed one): a hallucination, his desert, meant to be missed the first time (no sound, faint, quick). The
  fall's monologue is where the wire and the Rangers are said outright. The camera there has narrow-screen settings: `S.camCut.xn` (where it
  looks) and `S.camCut.bandN` (the band kept between the bars) next to `wn`; the lighting pass lights the outskirts from the low sun
  (sk_lightui.js `SC`, `MOON`).
