# The Checkpoint

**The carrier and the police cars are solid (since V131; spike/three/carrier.js, cruiser.js, checkpoint.js).** Asked for on 25 December 2026.
Without WebGL, with the classic look or with the 3D figures off the painted ones (below) stand there.
- **The carrier** is flat plate (plates.js) to the painter's own measures (`ApcLook.DIM`), so the hatch, the gun's pivot, its box and its
  nose are where the game reads them: do not move one without the other. What is on the plates is a picture laid on them (`picture`); the
  wreck wears a second one with the holes cut through it, and what is inside it shows. The blast heaves its near side up (`stand`, from
  the game's `jolt`, `tilt` and `lv`). Both states are made as the scene opens.
- **Its picture is kept** while nothing about it changes (`strips` into a canvas of its own; `hold` keeps the light and the zoom from
  flickering between two steps): a frame of it costs one drawImage but in the half second of the blast. The wreck's gun is kept the same way.
- **The gunner** is drawn by the carrier, after its hull and before its gun and shield, cut off at the near rim of the hatch: `FXL.put` (the
  effects on: he is a sprite by then) and `drawFighterItem` (off) hand him over.
- **The cars** are painted once into the page's still layer by `CARS.paint` (env_roadblock.js calls it in place of `cruiser`; the layer's key
  says which it holds) and lit live by `CARS.live`. `PARK` (checkpoint.js) is where each stands and how it is turned: 214 where the
  painted one was, a little to the left, and 187 nose on behind the barrier, added in V131. A car can stand at any angle, its front
  wheels turned; its glass is a second pass that asks the picture's depths what is in front of it.
- **Their check** is in `threepage`: neither is painted, the gunner is drawn, the picture is kept, the fight goes the same way.

- The checkpoint's carrier is a wall (since V85, asked for: an officer could step along its flank and behind it): along its length
  (from 50 short of its nose) nobody stands deeper than `APC_NEAR` (24) short of its depth (`apcLaneMax`): `laneOK` refuses such a
  lane, `clampSt` keeps a man at such a depth short of it, and a step moves anyone the blast threw there back out.
- The checkpoint's cruiser (since V112, asked for: more detail) is drawn by the drawing guide's eight steps in its own frame (x from
  the tail, 0, to the nose, 300; y up from the road; `crP`, `crBody`, `crGlass`, `crDoors` in env_roadblock.js): a full-size sedan
  on its tyres in their wells (black steel wheels, chrome caps, a contact shadow under each), the carrier's black-navy lacquer with a
  hard horizon at the crease (the street mirrored darker below it), the tripod's flood bright along its top toward the nose and the
  sodium lamp warm on the roof, white doors with CONSTABULARY across them in cut letters (signs.md), Hallowell's gold H on the rear quarter and a gold
  line along the crease, shut lines, handles, the mirror and a pillar spotlight, dark glass with the cabin in it (headrests, the
  cage, the wheel, a terminal's screen), a push bar, two antennas, beads of rain along the top, runs down the doors, spray behind the
  wheels, and its lamps in the wet road. live() flashes the lightbar lamp by lamp (each side twice in its half turn) with its colour
  on the roof, wig-wags the push bar's lamps against it, breathes the exhaust out under the tail, and puts the burning carrier's
  light on its nose and windshield, flickering, the nearer the fire the more.
- A rifleman's stance (since V85, asked for: the ready hung the rifle across him, and at the concrete its muzzle went into the
  barrier and pushed the stock up behind his head): the rifle is in his shoulder in every stance, its butt nested into the pocket
  at the front of the shoulder (asked for again in V86 and V87: in V85 it lay over the top and out behind him, in V86 his head
  was bent right down onto it): the rifle comes up to his eye. AIM.rifle (sk_guns.js) puts the hand on the grip a little over half
  an arm ahead of his shoulder (`hx` .55, `hy` .03), so the stock ends in front of the shoulder, and its `tilt` (.25) leaves his
  head nearly upright with the cheek on the stock and the eye behind the sight; `aimBody` leans him a little into it. GUARD.rifle: his weight forward, the feet a
  short stride apart and both knees soft, the support hand on the handguard (`off` 24, the foregrip of GunLook's rifle with it).
  sk_story.js lays the ready on whoever he faces (shouldered, the muzzle a little down), over the top of a barrier he stands at,
  and upright in front of him when he is down behind it; a lowered muzzle turns about the butt in his shoulder (`rifleDip`).
  A shot's keys still playing once the gun has left his hands (killed as he fires: the gun drops with him) fall back to his guard's
  pose (`aimArmAt`, `aimBody`, since V101: the save suite's whole night, which kills a stage's enemies wherever they stand, came on
  one such once the Tower Road moved the dice, and the pose read a gun that was gone).
