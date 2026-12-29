# The Checkpoint

**The jump is filmed in the round (since V148; spike/three/ram.js, block.js, town.js, blaze.js).** Asked for on 29 December 2026: the jump off his bike, the shot
into its tank and the blast that wrecks the carrier as "a action packed 3d cut scene" that "pulls back out to the vantage point of the 2d scene so it feels like a
seamless transition"; then, of the first sketch, "make the background have depth ... instead of looking like a flat wall, then while zooming back out ... transition back to
the flat background". It runs about ten seconds, on the stage's `intro`, and can be skipped at any moment (`introSkip`).
- **When things happen** is one table, `RAM` (sk_story.js): the bike's speed, the leap, the hit, the shot, the blast, his landing, the wreck coming down, and each
  shot's start, length and pace. The game's own moves (`jumpOffAction`, the bike, the gunner, the wreck, the fires) are timed from it, and the film works out all it
  draws from the time since `S.story.ram`, so slow time is as smooth as any. Slow time is `paceAt(k)` (`S.slowR`), the bullet's shot a twentieth of the road's. The film's clock is
  a step of the game's behind it (`S.t - DT + acc`): held to a shot's first moment instead, each slow shot would begin standing still.
- **The shots**: `post` (over the gunner), `run`, `rise` (off the seat), `ghost` (the bike with nobody on it), `aim` (on his head, down the barrel), `round`
  (the bullet), `tank`, `blast`, `down`, `home` (the way back out). `SHOTS` says for each where the lens is and who is in it.
- **The street** (town.js, `Town`) is built, not cut from the picture: each house a front with its windows let in, shops standing back between piers, ledges, fire
  escapes, signs, alleys and four streets going off, and three rows of taller ones behind that the wet air takes (`hz`, block.js). A window is worked out where it
  is drawn (`FACE`, block.js): the pane at the back of its own reveal and, lit, a room behind it, so it all shifts as the lens passes. What makes a window lit is
  rounded first: a number on the very edge came out as specks.
- **The way back out.** `home` starts from the page's picture stood up as a solid city (`Stood`, town.js): the low row, the office blocks and the Tower each as many times further off
  as they would be, with sides of their own. Every corner knows where it is on the picture (`at`) and comes in to it along the lens's own line, by the same share of the
  distance all the way (`wy`), while the colour goes over to the picture's; so by four fifths of the move the city is the page's picture on its wall, whatever was built. The lens
  starts turned toward the carrier and comes round as it draws back (page.js, `toward` and `crane`). Nothing new needs lining up by hand: give it a place on the picture.
- **The join.** The fight's page is drawn as ever under the last half second, and the film is laid over it thinner and thinner (`UFILM.view.sit`, sk_underui.js). On the picture
  the two differ by 0.2 of 255. What moves in the page's picture (living-places.md) is still while a film covers it and may move again from the moment the page comes up through this one
  (`UnderFilm.covers`), so that it fades in: let go only when the film was over, the wet road and the lamps all jumped in that one picture (1.6 of 255 for .35). A machine with
  no graphics card shows none of it unless told to (`EnvLook.moving('force')`), and it is on another sheet than `cv`: measure it from a screenshot.
- **Without its picture** (not read yet, or refused) the city is stood up from the painter's own drawing (`drawn`, block.js), as the page has it then. The street's
  photographed surfaces are read ahead with it (`WAY`, envx/env_pics.js). Without the 3D the jump plays side on in the page's picture, at the same pace.
- **The fire** (blaze.js) is soft rounds drawn at half the size, hidden by the people and by the concrete barriers.
- A frame of it costs about a fifth more than one with the flat street did (this machine, no card). No phone has been timed. No sound was made for it: the slow stretches are
  nearly silent.
- **Its check** is in `filmpage`: every shot drawn, the city solid as `home` begins and flat before it ends, the join, slow time let go of, skipped from each of the ten shots,
  and everyone where he was with it painted.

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
