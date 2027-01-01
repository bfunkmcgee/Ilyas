# Lamplight Street, the Lantern and the kitchen

- Lamplight Street, `vargo` (since V75): the street is drawn to the size of the people on it, so a shop's door stands a head taller
  than a man on the flags and the bistro's higher still. envx/env_street.js lays the houses out on screen and draws them `SK` (1.6)
  times the size of their own numbers about their feet (`big()`, `inX`, `inY`, `outX`; `facade()` draws its body there and the lamps'
  light on it on screen; `shopAt` the shopfronts, `o.doorAt` and `o.doorW` placing a door); the lamps are `LK` (1.4) times their old
  size. The Lantern Bistro's front is drawn at full size from `BG` (its ends, the fascia, the two arched windows `W1` `W2`, the door
  `DR`, the piers and their lanterns, the steps), and everything that touches it reads `BG`: the aftermath, the blast (`liveBlast`,
  three seconds: the front lit, a ring over the flags, fire out of the door and both windows, the glass and the door's pieces thrown
  out to where they lie, dust off the cornice, embers, the smoke; Lite throws half the pieces) and the story's door (`doorAt`, read
  by `bistroDoor()`). The two steps are the street's own ground (`BISTRO_STEPS` in sk_core.js; past DEP_MAX, so no fight stands on
  them). The fight is on the bistro's flags (spawn depths 150 and 160); Qadir waits at the foot of his steps (`V.zMax` lets him stand
  deeper than DEP_MAX). A scene painter's `lookUp` (here the bistro's fascia) is how high the camera keeps the picture in view in a
  fight where the screen has room (`camBand`, never in the push-in). What follows the fight is filmed (After Qadir, below); without the 3D the page keeps to the Lantern's front, empty, while
  he is over the road, and sees the coat opened (`K.coatOpen`, drawn by KaelLook's `flapDraw`: its lining quilted, a leather loop on it
  and the grenade strapped in it while `K.grenade==='coat'`), the doors go and him walking in; the
  blast's wind lifts his coat (`kaelWind`); the fire in the hole lights the street (a light of the moment, `FXL.lights`).
  `node uiwork/look/vargo.js <page> <outprefix> w h dpr` shoots the stage at its moments. The dining room behind the two windows
  is drawn live (since V83, asked for): the layer paints the room without its people (`bistroInside`'s `o.live`) and the street's
  `live()` draws the diners and the waiter behind the glass every frame (`liveDining`, the sash's middle bar and the sheen laid on
  again over them, cut off at the curtain's rod). Over supper they eat, talk and glance out; when the fight starts they turn to the
  window, stand to see it and flinch at its flashes; one in each window goes to the back a few seconds in, the waiter a while after,
  and the rest one by one once Qadir is down, so the room is empty when the grenade comes. It reads `S.story.fightT0` and `outroT0`
  (storyFight and storyCleared set them) and `S.flashes`, and keeps nothing; with reduced motion nobody bobs or flinches; in the
  lab they watch and stay. Since V85 (asked for) they are the game's own people: each diner (`dinerSpec`: an elf or a human, a man
  or a woman, dressed for supper) and the waiter (the dining room's crew) is drawn by CastLook into sprites once (`dinerSprites`,
  at `DS_R` pixels a unit, the figure `DS_K` times a diner's size), one for each way he is seen (`DPOSE`: at supper, a glass on the
  way up and at his lips, half turned to the window, on his feet facing it; the waiter with his tray up, and facing the window),
  lit from the candle on the table, and `liveDiner` and `liveWaiter` set them down (`dPut`), mirrored for whoever faces left.
  Without CastLook the old silhouettes stand in.
- **Before Qadir: the talk, filmed in the round (since V159; spike/three/talk.js, lantern.js, lanternshape.js).** Asked for on 31 December 2026. Qadir waits alone at his own door with
  both hands on the axe; Ilyas comes over the wet road to him, and they talk. Eleven lines, word for word as he approved them (Veil_lore LN63): nobody says what "one" is. Ilyas's answer in the
  blade-lock is LN63's too ("It was the only one I ever sat at.", sk_lantern.js). About 65 seconds if nobody taps.
  - **Who says when.** `vargo`'s intro (sk_story.js) gives a shot to a line (`cut`) and notes when each beat began in `S.story.talk.at`; a line stands until the player moves it on, so nothing
    runs on a clock from the first moment to the last, as `CARRY` does. A name is a function in `SHOTS` (talk.js). What each man does is keys by the beat (`M`: [beat, how long after it began,
    what, over how long]), his walks are `WALKS`, and what their weight makes of it is worked out as it goes (`step`, alive.js). A lens stands on a point of the place (`AT`), never on a head:
    hung on a head it swayed with his breath. Nobody blinks on the question or the answer.
  - It ends on a cut to the fight: page.js has no place for the street to come home to (`filmHome`). Skipped or seen, filmed or not, the fight begins the same. Without 3D the page plays it before the
    Lantern's flat front.
  - **The Lantern's front is solid in it** ("if we are going to be that close to the restaurant front then it should be made in 3d for the cut scene"). lanternshape.js is its shape, measured off his fourth
    picture (docs/art/lantern-street-4.jpg) at the game's scale: fluted columns, gilt capitals and carving, arches, fanlights, the doors, the windows with the red room behind them, the marble board,
    the balcony and the brick floor over it, the lamps and the bay trees. lantern.js draws it. The roof and the houses either side are still his pictures (`around`, lamplight.js).
    `Lamplight.solid(on)` stands it in the flat one's place: talk.js asks for it, carry.js for the flat one, whose blown front is a picture. The wet street mirrors the flat one: it is a blur there.
  - **Its light is worked out once**, a point at a time by the point's number (lantern_lit.js, 128,537 of them), so a picture of it costs one look at that and the shine of nine lamps. **After any change to
    lanternshape.js work it out again** (docs/art/street/README.md, 30 seconds): a count that differs says so in the console, a point only moved does not.
  - **The new Ilyas's eyelids** are `hisLids` (carry.js), laid on his own face (`ilyasFace`), for this and the scene after: the old ones were inside his new head, and his eyes stayed open through every blink.
  - **Its check** is in `filmpage` ("before Qadir"): every shot drawn, the lines as approved, the solid front behind them, and the fight the same skipped from any shot.
- **After Qadir, filmed in the round (since V155; spike/three/carry.js, lamplight.js, alive.js).** Asked for on 31 December 2026: Ilyas "moving his body across the
  street then putting the flower in his mouth like the script describes" (Veil_lore LN34, LN35, LN63). Forty seconds between the fight and the dining room: he kneels,
  takes Qadir up, carries him over the road, lays him down, folds his hands, closes his eyes, takes the flower off the lining of his coat, opens Qadir's mouth and puts it in,
  "Go home, Qadir.", gets up, sends the grenade back over his shoulder without looking, and walks back over the road and in.
  - **Who says when.** `CARRY` (sk_story.js) has the moments, in seconds from the film's first, and `shots`, each picture's name and when it comes; `vargo`'s outro cues them
    (`ufilm`) and plays the sounds, the coat, the pin and the blast at the same moments. A name is a function in `SHOTS` (carry.js). Move a moment there and both men follow.
  - **His rulings (31 December).** The flower is the bloom alone, no stem. Ilyas opens Qadir's mouth, and the flower goes all the way in. Going to the door he walks with his
    back to us. They move as if they had weight.
  - **How they move.** `him(T)`, `body(T)` and `going(T)` are what each means to do at a moment; `rehearse` works out once what their weight makes of it (alive.js) and keeps it, so any
    moment can be asked for and a skip or a pause changes nothing. It is done while the fight is on, 14 steps a picture (`warm`), a fifth of a second here in all. In it Ilyas's trunk
    is on a spring over his hips (`Follow`), his arms on springs from his trunk, his eyes a little ahead of both; a hand that has hold of something (`grips`) is where that
    is. He breathes (`Breath`). Qadir's left arm and his shins are weights on lengths (`Limp`) that hang, drag and lie; his head swings on his neck. A new movement is
    keys for `flow` (through each moment without stopping; a stop is two keys of one value). His hips never stand higher than his legs reach (`hip0`, `foot().at`).
  - **The mouth.** `gape` (0 to 1) turns the jaw on its hinge in the shader and leaves a hole between the lips (ink.js), with his palate and tongue behind it (`gullet`, `under1`);
    `jaw` and `sit` in `body` say where a point of the jaw is and where the flower lies. The flower is two shapes and what is between them (`Both`): open, and gathered to go in.
  - **The street** (lamplight.js) is solid setts, pavements and kerbs with his pictures of the houses stood up behind (`envx/art_street.js`; the blown front is laid over the wall after
    the grenade), a lamp of its own on the near pavement (`POST`), and its wet by `mirrorAt`. As he goes in the wall does not stand before him (`through`).
  - **Its checks** are in `filmpage` ("after Qadir"): every shot drawn, his head on his neck, the flower inside the mouth, his back to us, and the night the same skipped from any
    shot, filmed or painted. `lookpage` has what is seen without the 3D.
- The Lantern's set pieces (since V103, asked for: a blade-lock and a felled lamp on Lamplight Street, the cleaver on the butcher
  block in the kitchen, a fish tank in the dining room that breaks and floods the floor): sk_lantern.js (the scenes and what they leave
  in the world) and sk_lanternui.js (what only the page draws). A set piece plays between two turns of a fight (`setPiece({stage, key,
  due, run, skip})`: startTurn is wrapped as the Tower Road's is; `due(sv)` is asked at each turn's start and each plays once a stage,
  `sv.pieces`), and the turn then goes to whoever's it is; `setPieceFree` (on their feet, no clinch, not carried or held) and
  `shiftTo` (a man put somewhere at once, his footing with him: the skips) are for them. A scene's poses are the fighters' own actions
  with their `station` and `lane` set to where each pose ends, so the fight's stance takes over from there; a pose that must hold for a
  line on the screen is given a long `end` (the line waits for the player). Lamplight Street: once Qadir is at half his health, the
  lock (`lockPose`, `lockHold`: blade and haft crossed between their faces, a line each) by the lamp nearest them with room beyond it
  (`lockLamp`; the street's lamps are `STREET_LAMPS` at depth `STREET_LAMP_D`, the painter's `LAMPX` and `LAMPD`), the shove, the
  reap he goes up over, and the axe in the foot of the post: `S.lampCut` (its x: the painter draws the stump, `lampStump`, takes the
  lamp out of its light and its streaks, and its key paints the layer again) and `S.lampFall` (the bite, when it falls and which way,
  `pin`: the axe's point held in the iron while it is there, a step hook). The page lays the painter's own picture of the post
  (`postSprite`) down along its fall in six lengths, each in the draw list at its own depth (`lampPoseAt`, `lampSegDraw`), its width
  kept square to its length on the screen; the lantern burns as it goes over and flares on the road (`lampDown`). The kitchen now has
  its prep table (`table:true`: the old lab's butcher block, drawn by the kitchen painter): before Orrin goes down (hurt, or by the
  fourth turn) Ilyas is bent over the block's end with his sword arm pulled out across it, Orrin's sword hand on the wrist and his
  other hand pulling the cleaver out of the block, a line, and the chop the arm comes out from under (the front arm, the one the fall
  takes); (since V137 the scene is cut to, the two of them at the block's ends
  already, and the block is held where it stands while they are at it, `S.blockAt`); `S.cleaver` is where the cleaver is (in the block where it bit, `deep`; or in his hand, drawn by `cleaverDraw` in front of
  him and the block). The dining room has its tank in the back wall between the kitchen door and the bar (envx/env_dining.js: `TANK`,
  `tankPaint`, `liveTank`: deep green water lit from the lid, carp and koi, weed, a drowned temple; the bar moved along past it). It
  plays in every dining room fight (since V109, asked for: before, it waited for a foe to stand in front of the tank when a turn came,
  and a fight in three went by without it): at the third turn, or once one foe is left, Ilyas picks his man (`tankVictim`: a crew man
  first, then whoever stands nearest the tank, `tankGap`); one not in front of it is driven there first (`tankDrive`: Ilyas comes
  round to the far side of him from the tank, the man gives ground with his guard up along a scene's walking path round the screens
  and the table, `walkPath` and `backTo`, to `TANK_DRIVE`'s spot behind the glass partition's end, while Ilyas comes after him beating
  on his guard, `beatAction`, `guardTake`; the desk's camera takes in the two of them and the tank and a phone's follows the two,
  `tankCam`; the others turn to watch), then Ilyas kicks him back into the glass, it stars (`S.tank.state`
  'cracked', `hit`), the cracks run, and it bursts ('burst': the layer paints the empty tank and its teeth of glass; since V129 the 3D's glass, which
  breaks and falls by its own working, figures-3d.md); the fight's
  sides are taken again from where everyone stands (`resyncSides`), and a skip puts the two of them where the scene leaves them
  (`sv.tankEnd`). `S.flood`
  (its start): the water's front comes across the floor at `FLOOD_V` and takes each man as it reaches his depth (`slipAction`); after
  it a foot put down slides on (`updateSteps` wrapped: the step's end a little further), and every strike costs a pip more (the rule
  `lantern.wet`, 'Wet floor'). The page draws the water over the boards with the room's own live parts (`floodDraw`: the crest and its
  spray, the lights standing in it, rings off every moving foot) and the fish among the feet (`fishDraw`, flopping on the drawing's
  dice). A man a scene itself puts down (`sceneKill`: the crew man through the glass) is no exchange's kill, whatever exchange is on
  the books, so no share of him goes to the style Ilyas fights in (the growth suite counts a blow's XP to the point).
- The way out of the kitchen (since V104, asked for: leaving the kitchen Ilyas cuts the gas line, a spark from the arc-blade sets it
  off as the lift drops, the Lantern goes up and a fireball chases the lift down the shaft): sk_lantern.js. The kitchen's closing
  scene is `kitchenExit`: the wall opens on the lift (`revealStart`), and on his way to it he stops at the range and cuts the gas line
  where it comes down the back wall to it (`GAS`: its x, the cut's height, the wall's depth; `gasCut`, the blade through `gasPoint`,
  the cut in his own depth); `S.gas` is the cut (the kitchen painter draws the pipe with what moves, `gasPipe`, the two ends apart and
  the gas shivering out of the top one, and starves the burners by `gasK`). He walks into the lift (his depth past the wall's, so he
  shows only inside its opening: `K.clipRect`, `liftOpening`), turns, and the doors close on him with the blade still out
  (`S.secret.shut`, `SECRET_T.shut`: the page closes the leaves and the clip closes with them; the lift is 150 high since V104, 138
  before, and he stoops a little in it). The reveal is the lab's back room's (`revealStart` wants `deepOn()`), which the story's
  stages switch off: the scene lets it on for the moment it starts (before V104 the story's kitchen never opened the wall at all).
  The shaft's car has its roof over whoever stands in it (`carTop`, drawn with its front by depth). Three scenes follow, each a hard cut
  and each a stage of the kitchen's chapter with no card of its own (`part:'kitchen'`, noFight, cardDur 0; spliced in after the
  kitchen; they give no XP of their own, sk_growth.js, and keep his strength as it was: `sceneKeep`): `shaft` (the car going down
  the shaft, the gas come down after it; he rolls the blade up standing upright before him, `shaftRoll`, and at its last turn it arcs
  into the car's roof and the sparks go up through its vent; the gas catches and goes away up the shaft in a sheet of flame),
  `lanternup` (Lamplight Street: a knock in the house, then every window blown out with the fire after the glass and a fireball up
  through the roof, `lanternUp`; the fallen lamp lies where the axe felled it, `S.story.flags.lamp`) and `shaftfire` (the fireball
  coming down after the car, a pan off the range ahead of it; the car brakes at the foot with the fire a few feet over its roof;
  since V158 he looks up, ducks with an arm over his head and braces as the brakes bite, `shaftBraces`). The
  platform's own scene now opens on the doors at the foot, without the fade: he walks out and the fire comes out of the lift behind
  him (`liftFire`: a boom and the car left burning in its doorway; the doors stay open). The shaft is its own place (`storyArena
  ('shaft')`, envx/env_shaft.js): the car stands where it is and the shaft goes up past it (`S.shaft`: y how far it has come down,
  v and acc, the run `SHAFT.run`, its landings `SHAFT.lands`; the gas, the spark, the flame going up `lit`, the fireball's front over
  the roof `ballH` from `ball`, the pan, the brakes), seen with its near wall cut away: the clay and the cut brickwork either side and
  each landing's slab, the back wall's brick going by with a lamp and a brass plate at each landing, the car's rails on their brackets,
  the hoist's sheave at the head, the counterweight passing the car half way, the car in brushed steel lit by its strip (its face and
  the glass doors he shows through are in the draw list in front of him: `frontItem`, sk_lanternui.js), the fire over all of it
  (`fore`). The street's painter draws the house going up (`liveInferno`, `S.lanternUp`, `openings`: the windows below and upstairs,
  the door, and the roof the fireball goes up through; the game's fires burn in the two windows and the door below, and upstairs the
  painter's own rooms burn behind their frames), the ground floor's blast with it (fire rolling out of its windows and its door). Its
  puffs of fire and smoke are made sprites (`infSpr`), stamped into soft layers since V114 (`infStamp` without the effects kit): at V104's first review the frame at the blast's height
  cost a phone twice the fall's dearest, with a gradient made for each of a hundred puffs, the grenade's blast drawn again
  (`S.bistroBlast`), a second fireball out of the door and a fire in every window upstairs; it is about one and a half times it now
  (kept.json, `lanternup_x1.4`). The car's floor is a lit steel plate so his boots and legs read on it. The page makes their sounds
  (the gas's hiss, the arc's crackle, the whump, the knock in the house, the fire's roar: sk_lanternui.js); the recorded lift, brakes,
  boom, glass and fire are the stages' own (sk_sfxui.js). The look tools shoot these short stages on their times (`'x1.4'`: seconds
  from the stage's start, the frames drawn until it comes, places.js and lines.js; a `'t'` moment's shot comes about a third of a
  second past it, and a moment under two seconds or one too close after the one before lands later still: V104's first review shot
  `lanternup_t2.6` and `shaftfire_t2.5` in the stages after them).
- The way out of the kitchen in more detail (since V114, asked for: more detail and effects in the restaurant's explosion and the
  lift). All of it is drawing (the scenes' times, the game's records and the dice are V104's): the effects library lends its sprites and
  its soft layer to the painters (`FxLook.kit`: glowSpr, puffSpr, tongueSpr, heatOps, stamp, soft, SMOKE, SOOT, HEAT; envx/fx_guns.js).
  The gas cut (env_kitchen.js `gasPipe`): sparks off the iron thrown on the way the blade went and bouncing on the floor, the ends
  white and then red and cooling, the lower piece knocked aside at the elbow, a pale jet of gas roaring down out of the top end with a
  burst of rust and dust off it, drifts of gas hanging in the room after; the burners go out pot by pot along the range, each flame
  jumping once first (`gasKj`, `gasOut`), each leaving a wisp of smoke. The shaft (env_shaft.js): the gas pale wisps rolling over the
  car (a soft layer); the arc forking on its way up to the roof, the spot it strikes white then red, its sparks some up through the vent
  and the rest bouncing on the roof's plate and off its edges (`sparkStrokes`, one stroke a colour); the ignition a blue flash and a ring
  of blue flame off the vent (`blueSpr`), the front a rolling band of flame with a blue edge eating into the gas, its light on down the
  walls either side of the car, tongues left on the walls, the gas pooled on the roof burning on and guttering out (one `FxLook.fire`),
  its smoke, soot and embers coming back down. The fireball down the shaft: a rolling mass of puffs born white-hot at its front that
  roll back up through it as they cool to red and then soot (oldest first, the hottest last: a soft layer at a third of the screen's
  resolution), its middle leading, its dark fire warm right down into its front and fading out there (two straight edges at the first
  try), burning scraps and embers ahead of it, the fire spilling over the roof as it arrives and (V137) pouring on down either side of the car, whose face
  stands in front of it (`clip`, `past`: cut off at the roof right across the shaft it ended in a ruled line); the pan strikes sparks as it lands; the
  brakes' shoes glow and stream sparks. The Lantern (env_street.js `liveInferno`): the windows flicker and dust sifts off the cornices
  in the knock; a shock ring over the flags and (not with reduced motion) one through the air; jets of flame out of every window upstairs
  in the first moment, then flames licking out of their tops; the burning windows standing in the wet as trembling streaks down the
  flags; frames and shutters thrown out turning, menus and bills coming down slowly, burning; the puffs of fire and smoke stamped into
  soft layers (cheaper than the sprites stamped at full size). The roof's fire, its glow on the smoke and its embers are drawn over the
  fireball's smoke in the world's pass (sk_lanternui.js: drawn by the street's painter they lay under the smoke and did not show), its
  foot clipped behind the roof's top. At the platform the burning car pours smoke out of the top of its doorway (`FxLook.smoke`, lit),
  with a gout of flame over the doorway's head in the first moment and embers (sk_lanternui.js). Costs by turns against V110's build (412x714):
  the fireball's x2.6 about 45 ms (59.7 before), the Lantern's x1.4 a ms or two over, its x3.2 four to six over.
- The dining room made of pictures (since V138, asked for: "on par with what's in the images I sent"; how such a place is made and what it
  keeps, picture-places.md). `EnvLook.ART.dining` (envx/art_dining.js, packed by docs/art/bistro) holds the wall, the floor, the light each
  of the nine lanterns lays on the boards, the ceiling, the wreck (`blownw`, the wall from the street door to the second window; `blownf`,
  the boards before it; `dry`, the tank with its water gone) and one sheet of pieces. env_dining.js asks for them a little over a second
  after the page opens (`art()`: null until every one is in, and the room is drawn in code until then; `key()` carries it and
  `lampMask()`, so the layer is painted again when they come and when a lantern goes out). `paintArt` lays the wall, the floor and the
  burning lanterns' light (`screen`, .3); `liveArt` the ceiling going up past the layer, the kitchen's leaves cut out of the wall and
  swung with the light behind them, the sconces' breath and the tank's life. `piece(c, name)` stamps a piece about its foot; the
  furniture (`propArt`), the lanterns and their chains, the wares and the dividers' slices (`d_paper_N`, `d_glass_N`, `d_booth_N`, front
  to back) go in the draw list as before, on the game's own feet and depths. The long table is four pieces, stood up, on either end and
  on its back (`dtable`, `dtabler`, `dtablel`, `dtableb`): the nearest to its tilt is turned the rest of the way. What stays drawn in code: the flames, the
  bubbles, the cracks and the teeth of the tank's glass where the 3D's own is not on, the flood, and what a broken chair or table comes
  apart into. In code too, and older than all this: the room as seen from Lamplight Street (`bistroInside`; behind the street's own
  pictures since V142).
- Lamplight Street made of pictures (since V142, asked for: "Analyze these images to recreate the outside of the Bistro with higher
  quality", four Midjourney pictures of his: docs/art/README.md; how they are made, docs/art/street). `EnvLook.ART.street`
  (envx/art_street.js, packed by docs/art/street) holds the houses (`wall`), what stands above the layer on an upright phone (`hi`), the
  city (`far`), the wet street with no lamp's light on it (`ground`), what one lamp lays on it (`lamps`, five in a row: a felled one's is
  left out), the bars of the windows (`bars`), a sheet of pieces (lamp, bay trees, steps, slate) and three of the front: `blown` after
  the grenade, `burnt` once the house has gone up, `bfront` what stands before that fire. env_street.js asks for them as env_dining.js
  does (`art()`; `key()` carries `art`), and the painters below draw the street until they are in. `paintArt` is the still layer. The
  diners are the game's own, behind the picture's glass (`DINP`), and so is the upstairs (`BUPP`): the picture's windows are not quite
  where the painter's are, so a place read off the front goes through `bup()`, `openings()` or the picture's numbers, never `BG` alone.
- The fire in the Lantern's front, by his word (28 December): **the grenade only blows the doors in.** After it the glass is broken, the
  room's lamps still burn, there is a little smoke, and small flames burn on the splintered threshold and at the hem of each curtain by the door;
  the windows hold no blaze (`lightpage` counts it). **The house burns when it goes up after the kitchen** (`S.lanternUp`): `burnt` is laid
  over the front and `liveFireUp` fills the windows, the door and the dormers, `roofFire` the roof. The flames are one small
  sheet worked out each frame from two tables of cloud that run up past each other (`fireTables`, `fireStep`; 30 a second on Lite), laid
  in each opening and cut to it, and turned over, faint, in the wet street. In `reduceMotion` they stand still. The game's own fires on that front carry `street: true` and are not drawn twice.
