# Act I: the scenes, who he is, his gear

**Act I, the Pit (since V49).** The user's doc tab "Act I, beats 1 and 2" (copy: uiwork/act1/doc.md; plan: uiwork/act1/PLAN.md) is
nine scenes. Scenes 1 to 5 are built: the fall goes on (`fall.next`) to `roof1` and `kitchen1` (scene 1, sk_pit.js), `backroom`
(scene 2, sk_pit.js), `lostprop` (scene 3) and `yard1` (scene 4, sk_pit2.js), then scene 5 (sk_pit5.js): `list` (the yard, Tamm's
list and the satchel), `stairsup` (the Lane stair by day; the empty spike; the collectors at their stand), `shelfstair` (the Shelf
stair by day, the silent row; since V71), `shelf` (the market) and `stairsdown` (the Shelf stair at dusk, the beggars); the last
goes on (since V51) into scene 6, `toll` (sk_pit6.js: the losing fight on the Lane stair), scene 7, `tamm` (sk_pit7.js: Tamm's
scripted fight), scene 8, `night` (sk_pit8.js: the yard at night) and scene 9 (since V52), `sh1` to `sh6` (sk_pit9.js: the Short
Hand lessons and bouts), the last of which sets `S.story.ended='act1'`: the end card says the rest of Act I is being built. All
nine scenes of beats 1 and 2 are in the game. Stages carry `act:1`; the act's first shows its card first (`st.actCard`, `S.card.pre`) and each
scene's card reads ACT I · SCENE n (`S.card.kick`); the Chapters menu groups them under the act.
- Who he is (sk_pit.js): ACT1_K (the hip dagger, skill 4, 150 health, four pips: footMaxOf, the rules' 'act1.foot'), drained, `st.weapon` ('fists' where he
  holds nothing), `st.wear` (what he wears, below; 'kit' means the crate's choice), and one arm. `f.oneArm` turns off the BACK arm's
  sticks and keeps its points at the chest; the rig's front arm (every weapon system's) is his left. Scene 1 keeps the fall's own
  wound instead (`st.wound`: `armOff`, the front arm gone), and the skillet sets `K.seared`. `S.act1` is the Pit's record of what each
  scene did (reset when a story run starts); `S.story.flags.kit` is what he wears (slot -> a thing's id; see "Gear").
- Gear (sk_gear.js, since V97): what he wears is a system of eight slots (`GEAR_SLOTS`: head, body, armour, coat, hands, legs, feet,
  belt). Each thing in `GEAR` {slot, name, what, wt, def {cut, thrust, blunt}, cover [head|body|legs], grip, footing, snag, look}
  takes its `def` off a blow of that kind that lands on a part it covers (never under 1: the rules' 'gear.armour', which names what
  stopped it in the log, and a blow it keeps from killing him is no finisher); `gearZone(kind, T)` says where a blow lands (an
  overhead, a headbutt or the face or neck: the head; a sweep or the shin: the legs; the rest the body) and `gearKind(A, kind, T)`
  what it is (a thrust or a cut from an edge, blunt from anything else). Over `GEAR_FREE` (6) in weight every move and every long
  step costs 2.5% more for each unit (at most 25%: 'gear.weight', 'gear.weight.step'); grip is his defense against a disarm
  ('gear.grip'), footing against a sweep ('gear.footing'), snag against a grab ('gear.snag'). The rules read `f.wear.gear` (the
  ids `kitWear` puts there), so any fighter dressed from a kit has them and nobody else does. What he has: the crate's things
  (`GEAR_CRATE`: the first of each slot is what a chapter picked from the menu starts in, the old default, 5.3 in weight) and what
  he bought (`S.story.flags.gearOwn`; `gearOwned(slot)`, `gearHas(id)`). `kitRead` reads a save from before V97 (a place in each
  slot's old list, `GEAR_OLD`). He changes at the crate (scene 3, and its spot in the back room after) or from the menu's Gear
  while he walks about (`gearFree`, `gearStep(slot, dir)`, which dresses him at once: `gearDress`); a thing bought at the Shelf is
  his and on him (`gearGet`). The screens share sk_gearui.js: `gearTag(id)` (a thing's short line), `gearSumHtml(stats, was)` (the
  sum: Cut, Thrust and Blunt on the head, the body and the legs, the weight and the pace, the holds, each marked with what the last
  change did), `gearDetHtml(id)`, `GEAR_HOW`. The things (weight in brackets): from the crate the watch cap (blunt 1 on the head, .1),
  the knitted jersey (blunt 1 on the body, .8), the drover's jerkin (cut 1, thrust 1 on the body, 2), the oilcloth coat (cut 1, thrust
  1 on the body, 2.5: until V97 it took 1 off any blow but a fist's or a club's, wherever it landed), the fingerless glove (grip +1), the dock boots (cut 1,
  blunt 1 on the legs, footing +1, 2.6) and the rope sandals (footing −1); from the Shelf the quarry helmet (cut 2, blunt 3 on the
  head, 1.2), the stab vest (cut 2, thrust 3, blunt 1 on the body, 3.5), the tyre plates (cut 1, blunt 3 on the body, snag −1, 5), the
  shin guards (cut 1, blunt 2 on the legs, 1.2) and the grinder's gauntlet (grip +2, cut 1 on the body, .5).
- In 3D since V146 (spike/three/gear.js: figures-3d.md, "Ilyas with one arm"); what follows is the painting, drawn where the 3D cannot be had.
- The look (sk_lookui.js): `F.wear` = {top 'bare'|'shirt'|'jersey'|'under', coat 'oilcloth'|'canvas'|null, scarf, hands 'glove'|'wrap'|
  'gauntlet', feet 'boots'|'dock'|'sandals'|'bare', belt 'belt'|'rope', head 'cap'|'helmet'|null, vest 'jerkin'|'stab'|'tyre'|null, legs
  'shins'|null, bandage, pinned, gear} draws him in the Pit's colours (`pitLook`: PIT_COL over each
  look, `look.noGold`: goldLine and tornTrim draw nothing). With `F.oneArm` the arm he has is drawn as the far arm with the weapon in
  its hand (`weaponArm`, `pitArm` per sleeve), and the near shoulder carries what is left (`lostArm`: `bandStump`, dressed or not, or
  `pinnedSleeve`, hanging its full length until Tamm pins it). `F.phantom` (0..1, set by an action that has `phantom`) is the reach of
  the arm that is not there: the empty side comes up. In the Pit the hip dagger is 'crew:kaeldull' (sk_armsui.js: the gilt gone).
  The gear's look (since V97): the cap and the helmet are drawn in the head's own frame (`PIT_HAT`; profile `drawHead`, in the round
  `pitHatRound`), the hair only below the edge (`under`; the round model keeps only the spikes rooted under it, `headModelOf(hair,
  HT)`), the ear over it; the armour over whatever he wears and under the scarf (`armour()` in pitTorso: `vestOut`, let out over a
  coat, the shoulders less so a front view keeps to them; the jerkin's lacing, the stab vest's binding, straps and badge patch, the
  tyre plates' rows); the shin guards over the trouser and the boot (`leg`), the dock boots' higher shaft, steel toecap and hobnails
  (`footDetail` 'dock'), the gauntlet's cuff over the sleeve (`weaponArm`). No gold on any of it. The crate's preview
  draws him three times (sk_pit2ui.js `A1G_VIEWS`, since V60): in profile, at yaw 3π/2 (turned to face the viewer:
  `KaelLook.draw(c,F,{yaw,headYaw})`) and at yaw π (the profile from his other side, the arm he has toward the viewer), one pose
  (`a1StandFront`) seen three ways, his scarf's end hanging still. `a1FigDraw(canvas, wear)` draws them for any canvas (the menu's
  Gear too): each view is drawn small first and its pixels measured, then the three stand side by side at one size on one floor.
  Turned that far toward the viewer the look draws the scarf's wrap and hanging end from the front and each foot from the front
  (`shoeAt`: `S.front`, drawn over the trouser and the boot's shaft; since V55). Since V56 the front view stands easy (`a1StandFront`,
  `A1G_FRONT`: a little turned, his arm toward the viewer, one foot out: `o.latFootN/F`, `o.latKneeN/F`; since V60 the arm hangs out
  from his side, `latArm` 2.1, the elbow a little bent, `reach` .97 of full reach, `fwd` 3), his hand open
  (`F.openHand`), drawn close up however small (`o.lodMin`). Facing the viewer close up his face has its shapes (`headRound`: pale
  brows, pupils, the lit side of the nose, cheekbone, lip and chin), and in the Pit's wear his feet have theirs (`footDetail`: the
  boot's sole, welt, toe seam and laces, the sandal's rope sole and straps, the toes); the Pit's boots are a worn brown.
- Posed by the scene (sk_pit.js, the back room): `f.bed = {seq, t0}` sets his joints itself after each step's physics (the collide
  wrapper): `bedPoses(K)` (lie, reach, sat, knees, edge, lean, rise, stand: hips, trunk and head angles, hand and feet with the way
  each elbow and knee bends, and the blanket's state), `bedGo(K, [[pose, secs], ...])`, `bedEnd(K)` (his own legs again, standing).
  `A.blanket` draws the cot's blanket over him (sk_pitui.js) until his legs are out from under it (since V55). A pose's `yaw`/`hy`
  turn him toward the room (sk_pitui.js draws him turned, his knees a little lower and apart as he sits: `o.latKnee/latFoot`); he
  swings round to sit on the edge facing the room, and with the hilt turns (the game's own turn, half way) and sits the same way;
  `bedFrom(K)` starts a run from where he is; `poseJoints(b, pose)` is the joints of a pose; `KaelLook.seen` is where his hand and
  hips were drawn, for the hilt and the plates (since V56).
- Carried (sk_pit2.js, scene 3): Tamm brings the crate in in her arms (since V57). `crateTake(T)` (at the stage's setup, while she is
  out of sight) makes `A.crate.held` her and her guard pose the carry (`crateBody`: leaning back a little; `crateArm`: her hands to
  its sides, `A.crate.at()` giving where it is, in her depth, and the hold `grip`); `crateSetDown(T, x)` brings her feet together,
  squats her and takes it to the floor at x, her hands with it, then she stands and it is a floor thing again (`A.crate.x, d`). (A
  deep squat with one foot back lays that shin low, and the cast's `shoeOf` then draws the shoe toes down through the floor: keep the
  feet together, each shin within about 54 degrees of upright.) While she has it the page draws
  it in her own drawing, over her body and under her near arm (sk_pit2ui.js: CastLook.draw's `afterTorso`, `a1CrateArt`), and the
  floor list leaves it out. The same pattern serves for anything a cast member carries in both arms.
