# The ride between the two bike fights

- From the Avenue's fight to the Tower Road's as one chase, with the pack leader at the head of it (since V129, asked for: "more
  cinematic and action packed", "the pack leader continuing from first bike scene to the next"; before, Ilyas rode out of the one
  picture and into the other). sk_ride.js (the game) and sk_rideui.js (the page), envx/env_viaduct.js (the place under the viaduct).
  About 30 seconds from the last blow to the next fight (18 until V154); it can be skipped at any moment (the Tower Road's `introSkip` clears
  everything it leaves: `tiltOff`, `rideArm`, `rideLean`, `S.slowR`, `V11.rideCam`, `S.flare`, `S.loose`).
- **The pack leader.** The Avenue's first foe (`f.leads`) cannot be killed there: at nothing, or left alone with his men down, he breaks
  off (`leadBreaks`, on `kill`, `knockDown` and `finisherImpact`: 1 hp, `npc`, out of the turn order) and rides up the road. He is the
  Tower Road's first foe too, the same man (seed 5103) at his full 48, in Decker's place; three men are up on the garage where there were four.
- **The beats.** `leadRuns` (the Avenue's outro): a cut to him, close; he strikes a flare, holds it, winds up and throws it (`FLARE`,
  the curves of his arm), says his line, and goes, Ilyas after him into the whip. `dive` (the Tower Road's intro, `S.hwy.phase`
  'dive'): under the viaduct, both coming at the camera, the leader past it, a newspaper's lorry (The Nightglass, the lore's paper)
  across the road, and Ilyas laying his bike down to go under it in slow time, and up into the camera, whose flash is the cut (drawn since V137 only: `V11UI.screen` had hold of `drawStoryScreen` from before sk_rideui.js wrapped it). Then the bend and
  the leap, filmed since V154 (scene-highway.md). Without the 3D, the painted ramp under the hanging flare: `leadRamp` (the leader ahead, his sword along the barrier: `dragArm`), `strayLeap` (an
  extra who misjudges it, over Ilyas and into the parapet; he is not in the fight), a burning wheel off the wreck (`S.loose`).
  `leadCalls`, after the merge: he beats on the truck for the drums, turns in his saddle and points Ilyas out.
- **How it moves.** Everything goes along a `spline` (a cubic through its keys with no jump in pace or in how the pace changes), not
  from key to key with a stop at each. A bike leans for how hard it turns: under the viaduct from its path's own bend (`diveRide`), on the
  ramp and in the merge from how fast its heading goes round (`turnLean`), over a moment (`tiltTo`); a knock shakes it (`wobble`),
  a landing bounces it (`landed`, `bounceAir`). `B.vroll` is the lean (+ to the rider's left), `B.steer` the fork; the 3D tips rider
  and bike about the line their tyres stand on (`tipped`, spike/three/game.js), and what is drawn at a point of him goes through
  `flat`, which tips it too. The painter's bikes only turn in the picture. Slow time comes on and goes off smoothly (`slowEase`,
  `slowRate` in sk_ui.js; `S.slowT` is all or nothing). A camera move goes from still to still (`rideShot`). What the ride moves that the
  page's smoothing between steps does not know of is added to it (`twMark`, sk_rideui.js): a new moving thing goes in there, or
  it stutters in slow time.
- **The light under the viaduct stays as it is** (his ruling, 25 December 2026). The look review finds the road there too dark round
  Ilyas: 54% of his outline reads on a phone with the 3D in, where two thirds is asked for, and the ground round him is .11, where .2
  is. A brighter road, deck and haze read 73%; he was shown both and kept this one.
- **Under the lorry he must clear it** (asked for): flat before any of its width is over him and until all of it is past. `DIVE.K.lay`
  is the lean, `DIVE.T.X` stops the lorry with the open length between its axles over his way, and its underside stands at `OWN_UNDER`
  50 of its own units, 72 of the road's (veh_truck.js: another firm's lorry has its rails up under the bed); the bars stand at 41.
- **Through the bend he leans over the bars** (asked for): `TUCK`, chin up, up again on the straight (`tuckDown`, `tuckUp`). Past about
  .95 his back is lost in the tank from the side.
- **A rider cut to** is put in his saddle first (`seated`): beyond the stage's edge the arena holds a rider's body back from his bike.
- What the page adds, none of it read by the game: loose pages of the morning edition, the lorry's tyre smoke, the spray, the sheet
  of sparks under the slide (`rideGrind`), the flare and its smoke, the wheel. In that shot no blade leaves its trail and the motes
  about Ilyas are not drawn (they go by where he would sit upright).
- Its sounds: the lorry's horn and the frame on the road are made in sk_rideui.js; the rest are recordings the road already had
  (the flare is `sizzle`). The leader's two lines are not voiced.
- Checks: ridepage, "the ride between" (the leader, the clearance, the lean, twelve skips, the helicopter's end); the filmed part's own is in filmpage (scene-highway.md).
