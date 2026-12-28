# The figures

- sk_lookui.js (Kael), sk_castui.js (everyone else), sk_figui.js (FigKit: the shared shaping and light). drawFighterItem in sk_ui.js.
- How each of them stands (since V115, Nov 9): sk_cast.js `STANDS` (the named, keyed by the shown name; the hero's entry is `Kael`),
  `STAND_CREW` (the crews, by wardrobe: `f.ward`, or the restaurant's room in the lab) and `standOf(f)`. Standing easy in a scene
  (`easyBody` and `easyArm`, sk_story.js) reads it: how high the hips ride, the lean, the feet and how near their marks they must
  be, the chin, both hands, and whether he keeps still. An elf stands tall and still, each named one in a way of his own; a crew
  member slouches and shifts, his slouch, his width of stance and what his free hand does from his seed. `STAND0` is the old
  stand: the Pit's people, the beasts and Kael with an arm gone keep it, and every walk has it under the gait. A body pose may
  say `top`, how high the hips may ride (`pelvisY`: .96 of the leg unless it does, which keeps the knees bent); the stands ask up
  to 1.03, and that is what straightens a leg. Hip and feet together must leave the back leg short of straight (about hip less
  .04 from hip to foot, more as the feet part). A weapon longer than the hand is high is raised until its point clears the floor.
  `node uiwork/look/lineup.js` shows everyone side by side; the fighting guard is not part of this yet.
- A figure's build and shape in the drawing (since V115, Nov 9; sk_castui.js). `heft` is how much of a body's bulk shows in the outline,
  [the torso, the limbs]: `CastLook.HEFT` (.8 and .7) for the named elves and the crews, whose wardrobes say `heft:1`; a look that
  does not say keeps the old .3 and .4 (`HEFT0`), which the Pit's people were drawn to. A named figure's `shape`
  (`CastLook.shapeOf`) is his own beside that: chest, waist, hips (how deep he is there, both sides), belly (the front, at the
  waist), back (behind, at the shoulder blades), neck, shoulder (the top of the arm), arms, legs, hands; his head's size is
  `head.scale`. 1 leaves a thing as it was, and a look with neither is drawn exactly as before. `draw()` applies the shape where
  it places things across the torso (`at`) and in the limbs' widths (`WA`, `WL`). Turned, the torso's sections carry the shape
  themselves, so what is placed from a section goes by `at0`, the unshaped place, and the turned maps are wrapped to shape what
  is placed on them. All of it is drawn only. The heights are the game's (sk_cast.js `ELVES`): 178 to 208 cm since Nov 9, Orrin
  and Kade taller and Doran and Kessa a little shorter; CAST's `build`, the Help and sk_cast_page.js repeat them. The man in
  white is drawn as he was, with no shape or heft: the roof's colour script read under its limit once with a shape on him, in a
  full run where that suite's readings wander (Pitfalls), and he was put back sooner than find out which it was.
- The finer figures (Nov 10; asked for: every character model analysed and its drawing improved; behind a switch, not in the game
  yet). `FigKit.fine` (sk_figui.js; `window.FINE_FIGURES` set ahead of the script turns it on, as a tool or the flow test does) is
  off in the game's page, and off, every figure is drawn exactly as before: each part below is reached only through it. What the
  analysis found: the beasts carry the most drawing (claws, teeth, hide, form) and show it at the game's own size (`LOD` in
  beasts.js), while the cast and Ilyas, drawn to a simpler tier there, had mittens for hands, capsules for boots and blank faces.
  On: hands with fingers (`FigKit.fist`: a knuckle for each finger and the thumb across, round a grip along the weapon or closed
  on nothing; `openHand` on anyone the story poses with a `guardArm` of his own, or who lies dead; every Fighter has a `guardArm`
  method, so only an own one counts); boots with a shaped shaft, a round toe, a thick sole and a band round the top
  (`FigKit.boot`), shoes with a heel (`shoe`); faces in profile (`faceOf`, sk_castui.js: planes a little lighter than the skin for
  the cheekbone, the side of the nose and the lower lip, since a face is too dark to take a darker mark, and the dark kept for the
  eye's socket, the nostril and the mouth, all placed from the skull's own outline; a human's eye with a pupil and a thinner rim on
  his ear in a close view); in a close view only, a flap on a jacket's hip pocket, two buttons at its cuff, a belt's buckle and the
  crease down a suit's trouser; a rolled sleeve that ends above the elbow in a band along the upper arm, in place of the round
  roll that sat on the joint, and a braid plaited (`braidFine`: strands crossing over a tapered rope, a tie, the loose end below
  it) in place of the run of lobes, with the shade of each strand under its light on a head's hair close up (asked for Nov 11:
  the orc woman's hair to look more like hair, her elbows less like bubbles; everyone with rolled sleeves gets the sleeve); and
  in `FigKit.light` a rim that narrows as its edge turns from the light (`fineRim`: at the
  game's own size it keeps over half its width, the look's rule 8) and a shade along the edges that face away (`fineShade`). The
  beasts take only the rim and the shade and look as they did. Costs with it on, timed as the timing checks time them: a cast
  figure 1.12 to 1.14 ms (0.97 to 0.99 off; the limit is 1.2), Ilyas 1.14 to 1.18 (1.12 to 1.15; 1.5). The cast's close-view
  detail at the game's own size was tried and costs 1.31, over the limit, so the tiers are as they were. The turned head
  (`headRound`) is as it was. `node uiwork/look/figsheet.js` shoots everyone before and after (under Screenshots); with the switch
  off its cards are the same as main's, pixel for pixel (46 people, standing easy at 3.4 and in their guard at 2).
- A place for a skin in the cast's painter (Nov 11; asked for: skins for everyone, as Ilyas has; in the test pages only).
  `CastLook.skin` is null in the game and nothing below runs. Set (spike/phaser/cast_skin.js, whose README says how the skins
  are made), the painter still poses and layers a figure and the skin's textures are laid on in profile: `env.tex` in `paint`
  fills an arm's or a leg's shapes from its texture, `torsoAll` draws the torso's two layers (`torsoA` and `torsoB`, split so a
  braid swings between them) and `drawHead` the head from theirs, the eyes over it as ever, and a shape with no texture takes
  its material's tile (`env.sn`). To make a texture the skin has one part painted alone on a figure stood straight (`o.only`,
  `BK` in `draw`: nothing else is painted, a coat's skirt is not stepped, the folds at the joints are left out since they are
  drawn each frame) and each shape handed to the skin's own painting (`SKIN.baking` in `paint`, the hair, a hat and a beard
  too). `FigKit.light` takes `o.pa`, its plane and shade part strength over a texture. With no skin set every card is as it
  was, the finer figures off and on (the same 46 people, two poses, two sizes). A turned figure is painted as ever.
- The crews' sizes and types (since V115, Nov 10; asked for: crew body sizes and types). A crew man's height and build are the game's
  (sk_cast.js `HUMAN_BUILD`): 154 to 176 cm and .94 to 1.44, where they were 160 to 176 and 1.04 to 1.34, so every seeded fight
  with a crew in it plays differently from before; the Help and sk_cast_page.js repeat the heights. His type is the drawing's
  (sk_castui.js `CREW_TYPES`, each a `shapeOf`): plain, lanky, wiry, slope (round-backed, narrow in the shoulder), top (heavy
  above the belt), stocky, paunch, pear. `crewType(room,seed,bulk)` picks it by dice of its own from the list for his build
  (`CREW_PICK`: slight, middling, heavy), so a slight man is never a paunch, and gives his head its size (.93 to 1.08);
  `crewSpec` takes the bulk as a third argument and says `type`. Only wardrobes with `heft` get one. Drawn only.

**Kael with the coat off (since V46).** From the lobby on (`S.story.flags.coatOff`) his arms are bare: `bareTube` in sk_lookui.js
builds each from FigKit.tube with `o.prof` (MUS: the width each side at points down the arm: the shoulder's cap, the biceps in front
and the triceps behind, the forearm full at the elbow), `armFront` says which side is the front (the inside of the elbow's bend, or
the way he faces), and `muscleLines` draws the creases and the light on each muscle's belly. The tattoos glow on them until the hex
round on the roof drains him (`F.drain` 0..1 over 1.6 s): the ink burns out as an ember and leaves scars in its pattern (`tattoo`'s
`o.dr`, SCAR_DEF on the noir skin), his eyes go a dull grey with no glow (EYE_DULL) and the crystal clasps on his vest go dull
(CRYSTAL_DULL). They stay so through the fall. At its end (since V48, the synopsis's ending) he lands face up in the hay (`pitLand`
turns him so by the way his trunk is tipping, and `pitRest` holds him so while he settles: the trunk over, the head round onto the
line of it), a faint light comes back into his eye (`F.eyeLit`, FALL_EYE of the eye's light, apart from the drain: `eyeDr`), and the
picture climbs the wall to the arm on the spike (`pitLookUp`, `P.look` overrides the riding camera; PIT.lookY/lookDur), whose lines
light again as it comes away (`pitArmDrain` in sk_storyui.js, cut off from the null) with a halo on the wall. With gore off there is
no arm on the spike and no last look. Nothing of him below the Sump's roof is drawn once he has landed (his hair goes down into the
heap). The look
suite checks the muscles' outline, the glow turning to scars, the eye's faint light, the arm's light and the fall played to its end;
`node uiwork/fall48/fallend.js <out> w h dpr [secs after landing]` photographs the end. `node uiwork/wind/portrait.js <out.png> <scale> <drain,...> [frames]
[guard|easy|out]` draws him alone at any scale (6 is a close-up); `node uiwork/wind/bare.js <out.png> <drain,...> <dpr>` crops him in a
fight; `node uiwork/wind/drainshots.js <outdir> w h dpr` photographs the drain on the roof.
