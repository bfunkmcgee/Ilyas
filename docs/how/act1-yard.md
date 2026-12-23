# Act I: the yard

- Scene 4, the yard (sk_pit2.js): Tamm gives him the job at the start (water for Dob's birds: fill the bucket at the pump, take it up
  to the loft; Dob watches from his crate), the goal box follows the job (`yardGoal`), and its hint says how each part is done, for a
  finger or for keys (`yardHint`: walking first, then take, fill, the ladder, the gate's free hand, the stairs; since V63). On a
  narrow screen (up to 700 px wide) the walking-about controls stack: the action and Jog on the bottom row, what his hand holds on the
  row over Jog (named Hand), the note over that (sk_css_explore.css); wider, they share one row.
- The yard as it plays since V117 (asked for: the scene analysed, its look made better, what he does with the place made to make
  sense, its camera too). To V116 one wide view followed him through it, Dob was off an upright phone's screen for his three
  lines, Tamm stood on him at the door, his hand was not on the pump's handle, he reached for the ladder forty units in front of
  it, "Go up" walked him left along the ground into a fade, and he walked through the trough and the barrels.
  - The camera. `YARD_SHOTS` (sk_pit2.js) names the shots, each {x, w, wn, ws, band}: the whole yard as it opens, the back door
    (Tamm and him), the pump, the loft up the ladder, the ladder's foot, Dob on his crate, him where he stands, the roof.
    `yardShot(name, k)` cuts to one (k 0: it lands at once, up and down too, `snap`) or glides (a cut with reduced motion);
    `yardSeq` goes from shot to shot while a line is spoken (Tamm's second: the door, the pump as she names it, the loft). Each of
    Dob's lines cuts to him and back. Walking about, `yardExCam` frames each step (the explore spec's `cam`): 440 wide on an upright
    phone (`viewN`), 900 on a phone on its side (`ws`), 760 elsewhere.
  - Upright phones. Every shot's band there is `low` (sk_pitui.js): the yard's foot sits at the foot of the screen and the Pit's
    wall fills the height over it. To V116 the yard was a strip a third of the screen high with dead dark under it. While he walks
    about, `YARD_HUD` pixels under the foot are left to the hand's panel and the buttons, which lie over the picture (HUD_IN is
    nought then: it knows the fight's dock, not these).
  - A phone on its side. `C.ws` (sk_storyui.js) is a shot's width on a wide screen under 480 px high, for a band that would not fit
    under `w`: the ladder with the loft over it, the roof, the climb, and the walk about (his head at the yard's back clear of the
    goal's panel, his feet at its front clear of the hand's).
  - What he does with the place. What he takes up he stoops for (`S.ex.lift`: it lies where it lay until his hand is down to it;
    sk_explore.js does this for anything taken, the page's `a1Bucket` draws it). At the pump he sets the bucket under the spout,
    goes round to the handle and gives it three strokes, his one hand on the grip (`pumpAction`, `pumpGrip`; the handle is drawn
    live, `pumpHandle` in env_yard.js, and goes down with `S.act1.pumpA`), then goes back for it; the ground under the spout is wet
    after (`pumpWet`). The ladder's refusal walks him to its foot; the gate is pushed in at the gate, his hand on its top rail
    (`holdAction`). Both stand deeper than DEP_MAX: `K.zMax` goes with him and comes off after. What stands on the floor he walks
    round (`YARD_BLOCKS`: the pump and its trough, the barrels, the crates). Dob turns on his crate to keep him in sight. Tamm
    goes back in at the door, which opens to her (`S.act1.yardDoor`; `doorLive` draws it over the painted door).
  - The close (`yardClimb`: the stage's outro, and scene 5's in its place). In at the gate, up the side stairs a tread at a time,
    over the landing and up onto the roof's tin to the pigeon lofts, where he sets the water down (`S.act1.bucket.where='roof'`,
    and there it stays in the scenes after) as the birds go up (`S.act1.birdsUp`; the sound `birds`). The stairs and the roof are
    ground to him while `K.yardUp` (a wrap of `Fighter.prototype.gr`, in this stage only: `yardStairH`, `yardRoofH`, the painter's
    own numbers); `K.zMax` lets him as deep as the ridge and `K.offstage` lets him past the stage's edge (without it his hips
    stopped at x 60 while his mark went on, and he took the last treads at a run). The camera goes up with him
    (`S.act1.yardFollow` {w, ws, wn, up, down, dx}: a band about his feet, set every step), then holds the roof. The stairs' near
    rail and the fence's pickets are a piece among the people (`stairFrontPiece`), so he climbs behind them. About twelve seconds.
  - Dob's birds (env_yard.js: `FLOCK`, `flockStep`, `birdDraw`, `pigeon`). Eleven pigeons, the roof scene's birds at the roof
    scene's size, drawn live; the nine painted small along the ridge are gone. Three peck at the grain by the crates and go up onto
    the yard wall when he walks at them; two come down to the trough once the pump has run and keep to it while he keeps off;
    three take a turn out over the yard now and then; all of them go up for nine seconds at `birdsUp`. Their state is the page's
    own: they read the game and nothing reads them. At night and at dusk they sit. Those on the ground and at the trough are
    pieces, sorted among the people; the roof's are drawn in `live()`.
  - The picture. The roof's tin is painted sheet by sheet (each its own pitch and start, a dark lap between); the floor has a finer
    mottle in its own plane, scuffs and stones (both from the look review, below: at a third of the old distance the tin read as
    one ruled field and the ground before the door as one flat fill).
  - The picture again, for V118. Asked for: the barrels' detail, the
    barrel and the firewood against the shed that could not be seen, more growth and ground detail, more small things that move.
    - Why the things along the walls were lost. The day's haze is light added over the whole picture (`lightPass`: the kit's
      sunlight and its shafts), and it lifts every dark in it: a black tyre came out the wall's own grey-brown, luma 74 against the
      wall's 105. So `wallThings` (the chopping block, the crate of bottles, the broom, the washtub, the rain barrel, the tyres,
      the drum, the cartwheel, the firewood; out of `along`) is painted twice: under the light with everything else, and again
      over it on a strip of its own, laid back at .62 (`crisp`; .5 at night). Each thing keeps the light that fell on it and has
      its own darks again; the walls keep their haze. Each throws its shape on the wall behind it (`thrown`: the same path, a
      little along and down from the kit's sun, `sunDir`).
    - `barrel()` is a round thing: staves of their own tones round a bilge, hoops that go round it (the lower half of an ellipse
      each), the lit side toward the sun, the head sunk in its chime, a bung. `o.top` 'head', 'lid', 'water' or 'open'; `o.rust`,
      `o.moss`, `o.mug`. The two in the yard, the rain barrel, the drum at the yard wall and the fire's drum all use it. `box()`
      is a crate of boards with battens and nails. `woodpile()` is a stack between two stakes under an oilcloth.
    - The ground: flagstones before the step, cracks, stones, trodden green at its edges, boot prints in the soft places, the
      trough's overflow running to the big puddle (`RILL`), the pieces' shadows thrown long from the sun. `PUDS` is the puddles.
      The dark at the walls' feet is at each wall's own foot and eased in from above: it was one hard line across the yard.
    - What grows: `GROW` (made once by `grow()`: where each plant stands, its kind, its blades). The low ones go into the picture
      over its light (`growth`, with a creeper up the woodshed's corner, tins of herbs on the sill, the washing line's pole). The
      tall ones stand only where no one can get behind them and are drawn live, in the wind. A blade is a filled shape, a mark
      wide at its foot and drawn to a point: stroked at the drawing guide's 1.5 units it is a worm, and under that it fails the
      look review's `thin` (the first try failed 34 lines that way).
    - What moves (`yardLive`, from `live()`): the tall weeds and three cloths on the line (`windAt`, one wind for all of it), the
      hoist's fall and its hook (out of `dormer`'s still picture), the gutter's drip into the rain barrel, the light on the big
      puddles, glints going down the trough's overflow, a ring where a foot comes down in a puddle (`feetWet`: the joints as they
      are drawn, kept in the painter and read by nothing), midges over the water by day and moths at the lamps after dark, straw
      over the ground when the wind gets up, a feather off the roof every thirteen seconds, sparks off the drum in the lane. All
      from the clock and each thing's own number (`hsh`), no dice; under reduced motion the wind is nothing and only the still
      ones are drawn.
    - The look review of yard1 alone (`python3 test.py places yard1`): clean; its frames 13 to 16 ms against the fall's 45.
  - The yard's south, for V118. Asked for: the yard opened out at the
    south of the screen with more floor to walk, a shed and a small view over the edge of the pit at one corner, an ominous
    drainpipe entrance near the other, the rest filled with scenery and props that belong to the Pit. Then: it looked too
    condensed, so twice as far south again, and the details filled in. Then: many props and parts of the place looked too
    small beside the characters ("How big things are", below).
    - Where it is: `ACT1_PLACES.yard.south` (sk_pit.js; the painter keeps a copy in `L0`). The floor runs on toward us from the
      old front to `z0` (-600; it was -420, and -196 at first), past DEP_MIN, and right as far as `x1`; `east` is how far up its right side a
      man may come (the old fence's end and the junk at it are above that). Left: the quarry's spoil heap down the west
      side (`HTOE`, `hillH`) and a bank of it out across the floor (`bank`), the drain in its south face: a headwall of
      quarry stone, the pipe's mouth 108 across (`drain`: its middle, the face's depth, the radius; everything in `drain()`
      and `gratePiece()` goes by the radius), two wing walls, an apron of flags. Behind the bank, under the old floor, a
      kitchen garden (`beds`). Along the foot a kerb of quarry blocks with Tarr's main on it (`kerb`); the lane beyond.
      Right: the Floor ends at the lip of the quarry's last cut (`lip`: the hole the Sump is named for; its fourth point is
      the kerb's end, and the run before that one goes steeply down to it), the shed by it.
      Between: the yard's water runs on from the big puddle down a gully to the drain (`GULLY`), crossed on planks and on
      stones; a court chalked for rondel (`COURT`) with a table by it (`table`); a fire ring; the practice ground (`ring`,
      and the straw man on his `post`); a tree with a tyre on a rope (`tree`); the quarry's tram road in from the hoist
      (`TRACK`: its end, a baulk across it) with a tipping wagon left on it (`wagon`); a handcart of kegs;
      pails left in a line by the standpipe (`queue`); the quarry's stock of cut stone stacked past the floor's right edge.
    - How high things may stand. A thing h high at depth d hides the floor behind it as far as d + h/.75. Nothing in the
      south hides the floor a fight uses (DEP_MIN and deeper): at depth d nothing is higher than .75 x (DEP_MIN - d). The
      far things stand twice as far off as they did and may be twice as high: the headwall is 114 at -300 (it was 80 at
      -116), the bank's ridge 84 to 98, the tree some 250 at -545. Near the old floor things are low: the garden's two beds
      hold nothing higher than a leek, and the man of sacking stands west of the floor's left edge. A tall thing also hides
      what stands behind it in the picture: the shed (205 at -320) hides the ground north of it as far as -47, and what was
      first put there (the wagon) was moved out from behind it. West of the floor's left edge (x 40) and right of its
      right one anything may be as high as it likes, if a man at the floor's edge is not behind it: the stone stack begins
      at x 1028, where a sight line from x 990 is 140 up.
    - How big things are (the third pass). The measure is the man: the hero stands 154 units, so a metre is about 85 and
      a unit a little over a centimetre. Against that the yard's props had been drawn at 55 to 65% of their size and its
      buildings at about 80%: barrels to his knee (40), the pump's lever at his thigh (64), a chopping block 18 high, a
      broom of 72, tyres 30 across, the fence 66 and the stair's gate 50, the lantern at his chest; the Sump's back door
      142 (shorter than he is) under an eave of 166, the woodshed's doorway 78; in the south a shed of 160 with a door of
      131, a table 31 high with benches of 17, a standpipe of 40, rail posts of 64, lamps below his head.
      - How a thing is made bigger. `zoom(c, x, y, k)` scales a context about a point, `grown(x, y, k, X, Y, W, H)` is a
        picture's box after it, `des(B)` a layout box as it was first drawn. A layout entry with a `k` holds the thing's
        real box (what the game's blocks and the shadows go by) and how many times its first size that is; the piece keeps
        the numbers it was drawn with and is made through the zoom, about its near left foot or its middle, so it is as
        sharp as it was. What moves on a piece is drawn through the same zoom (`zl` in `southPieces`; the anchors are kept
        in `SHEDS.z`, `TABLES.z`, `TREES.z`). The things along the old yard's walls are wrapped one at a time in
        `wallThings` (it is painted twice, and `crisp`'s strip must still hold them: nothing on the wall above y 170).
      - The south: the shed 1.28 (205 high, its door over his head), the table 1.7 (its top at his hip, benches at his
        knee), the wagon 1.8, the fire 1.5, the cart 1.3, the tree 1.3 (its low boughs bare, so the fire shows through),
        the straw man 1.3 and his staves 1.85, the standpipe 1.8 with pails of 1.9, the dead tree 1.4, the pitch's things
        1.5 to 2; the garden made again as two long beds; the rail's posts 84 to 92, the hoist 236, the lamp poles over
        200 and the lamps above a man's head; the drain 108 across (`drain.r` 54); the stone stack's blocks 54 to 88 long.
      - The old yard: `barrels` 1.6 (65 high; of paler oak, see below), `pump` 1.5 on its stone base (the lever's grip at 89, the spout at 58; the
        base keeps its footprint, because the sparring's lane at depth 104 passes its front edge) and `trough` 1.5 (90
        long, 33 high), the bucket 24 across and 19 high (sk_pit2ui.js); the chopping block 1.9 and moved to
        the woodshed's door (it stood behind the barrels), the bottle crate 1.5, the broom 1.6, the washtub 1.8, the rain
        barrel 1.7 with the downpipe's shoe at 68, the tyres 1.65, the drum 2.1, the cartwheel 1.85 (81 across), the
        woodpile 1.3, the bottles on the wall 1.8, the drum fire past the fence 1.8 (`DRUM.k`), the door's lantern 1.6 at
        150, the gate's lamp at 108, the fence 92 with posts of 118, the stair's gate 78 (`SGH`), the ladder 26 wide with
        rungs 22 apart, the washing line at 150 on a longer line with cloths of 22 to 36, the pigeons half as big again.
      - The Sump. Its wall is up (`SUMP.eave` 166 to 190, `doorH` 142 to 168, the window 64 high) and its ridge is where
        it was (210 to 208), so the roof is flatter. The ridge cannot go up: on the roof his head is at the top of the
        still layers (RC.y0, -90), and the fight's frame holds the pigeon lofts with nothing to spare. He stops on the
        roof a little short of where he did (`YARD_UP.roof`, d 250) and the roof's shot begins at the layers' top. The
        loft's door is in the wall under the dormer (`ladder.top` 156). The stairs go to 174 in 12 treads with a rail of
        66 (`STAIR` in the painter). The woodshed is 158 to 184 with a doorway of 142.
      - The game's numbers that are the painter's (sk_pit2.js): `YARD_ROOF`, `YARD_LAND` 174 and `YARD_STEPS` 12;
        `pumpGrip` and the bucket's places by `pump.k`, `PUMP_STAND`, the spout's stream (sk_pit2ui.js); `SG_RAIL` 68
        (his hand on the gate), `LADDER_STAND`; `YARD_BLOCKS`; `YARD_SHOTS.door` and `.roof` (their bands).
      - The barrels are props of the sparring (sk_pit9.js makes each a fixed prop at its place: a man can be driven into
        one); `shYardProps` makes the prop `k` times its own size with the painting. Hip high, they took his legs' outline
        where he stands before them (the look review's `outline`: 65% at the door in scene 5's shot, 56% in the night's
        walk, where two thirds is asked): their staves are paler than his coat now, and they stand 20 east of where they
        did, one behind the other (270 at depth 150, 300 at 190), clear of him at the door and of where the night has him.
      - Left as they were: Dob's crates (he sits on them, and one is the floor under him, `ARENAS.yard.ground`), the
        yard wall (64: a low wall), the neighbours' shacks and the rows behind (far things), the step, the floor itself.
        Bigger things on the same floor stand closer: the south is fuller than it was, and it could be taken further.
      - The tops of the south's nearest things come into the last 20 units of a fight's frame (the fire's tripod, the
        garden's edge, the staves): under the fighters' feet, by the height rule above. The man of sacking is 147 high
        and was moved west of the frame for it; the straw man's post was moved 20 south.
    - The further floor (the fourth pass: bigger things on the same floor stood too close, and he said yes to more of it).
      The kerb and Tarr's main are 180 further south (`kerb` -610, `z0` -600) and the picture 140 higher (`YFOOT` 1250).
      - The lip. Its east run is as it was (one stretch now from 962 to 700), then it turns and goes steeply down to the
        kerb's end (626, -610) and on south as the lane's end. `lip[3]` is still the kerb's end for everything that asks
        (`kerb`, `mainPiece`, the rim's side run, the bounds' foot). The view down is counted from `cut` (-430, where the
        corner was), so the cut's rows of roofs, its ledge and its lamps are where they were and the look over the edge
        by the shed is the same picture. The rail has five more posts down the steep run (`RPS`, with `RPX`: a post's
        number below 0 is one of them), the lane's end its two posts where the side run now is.
      - What moved into the new ground: the standpipe, its pails and the valve (150 west along the main: `xS`, `xV`, `xL`
        in `mainPiece`, `queue`), the handcart (at the kerb again), the tree (430, -545: its crown is over bare ground
        now, and the fire and the drain are clear of it), the practice ground (ring 534, -400; the straw man and the rack
        with it). The fire, the table, the wagon, the shed, the garden, the bank and the drain are where they were.
      - On the new ground (`southFloor`, last block; `grow()`, the end of the south's list): the scuffed round under the
        tyre, two puddles, green, stones, prints, a way from the bank's end to the standpipe and one from the practice
        ground to the kerb; the handcart's ruts go up the inside of the steep run.
      - The camera: `YARD_SLIDE.dy` and `dyN` are 135 more, so the kerb is at the band's foot as before, and the slide
        per step of his is what it was.
    - The picture is higher than the still layers are. RC ends at y 870 and the yard's own foot is `YFOOT` (1250, the depth
      `YNEAR` on the floor): `EnvLook.S.yard.deep` is the layer's height (a number: from RC's top down; `sceneLayerH(k)`,
      sk_scene_glue.js; `true` is RC's whole height), and the painter runs its ground, its mottle, the sun's veils and the
      fall of light to `YFOOT` where the kit's stop at `E.FOOT`. The old floor's grit keeps its dice; the ground past the
      kit's foot has its own. On a phone the layer is 3072 x 3216.
    - The game's side. A walker's own near limit `f.zMin` (sk_core.js, beside `f.zMax`; set by `exStart` from the bounds,
      cleared when a stage starts and in `initFighter`). The walk about's floor may have a foot that runs aslant:
      `bounds.foot` [[x, z], ...] by x, the nearest he may come at each x; a point past it comes straight back up to it, so
      he goes along it (`exClampTo`): the lip (`yardBounds()`, sk_pit2.js: 18 units back from the lip, the rail between). It
      was first three half planes, one for each run of the lip, which only hold a floor that bulges outward at every corner:
      the lip turns the other way at one, and the first run's line cut most of the ground before the shed off. Things stand
      against each other there, so a man sent somewhere is given a way round them once, as he is sent (`exRoute`: the
      shortest way by the blocks' corners; `E.to.path`), where the step's own way round one thing at a time is kept for the
      keys; `exOutOf` moves a point out of one thing without leaving it in the next. `YARD_BLOCKS_S`, 19 of them: the bank
      in two parts, the wings, everything right of the old floor's edge above `east`, the shed, the fire ring with its
      seats, the cart, each bed (with a hand's room behind it for what grows in it), the tree, the post and the rack of
      staves by it, the wagon, the table and its benches, the pails. The night scene has the yard's blocks too, and its plates are not spilled
      into them or past the lip. The Act I page suite walks it: to the drain, to the shed, past the lip, along it, and back.
    - The camera. `yardDown(K, narrow)`: nothing moves while he is in the yard's back half (deeper than `YARD_SLIDE.d`);
      from there to the floor's foot the walk about's band comes down by `dy` (`dyN` on an upright phone: 493 and 461, the
      kerb at the band's foot), and from the shed's front on south it comes down further and looks out over the lip
      (`yardLook`, `over`/`overN`). `yardExCam` adds it to its bands; the night's walk about has no band of its own and
      gets it through `camBand` (sk_pitui.js). An upright phone sees about two thirds of the yard's depth at once, a wide
      screen under half. The whole yard's shot (`yardShot('yard')`) takes in the south on an
      upright phone.
    - The picture (env_yard.js, "the yard's south"). In the layer: `southFloor` (in the floor's plane, from `ground`: the
      ways worn across it, bare rock toward the lip, the tram road's sleepers and rails, the lane's ruts, the gully, the
      planks and the stones over it, the wet before the drain and what was dragged across it, the court and a ladder of
      squares for hopping, the practice ground's round of sawdust in a line of lime, the handcart's ruts, ash, prints,
      stones), `dropView` (the cut's air, five rows of roofs on its floor as shapes against lit smoke, lines of lamps
      across it, a ledge with a walkway and four roofs, the rock's face fading down by how far below the lip it is, the
      ladder, the main going down; then the lip's own edge and the lane's end; its heights are counted from the lip's
      corner, `yL`), `kerb` (`stoneBlock`), `hill` (the heap and the bank), `drain` (and at its foot keeping candles, a
      boot on the flags, a board with a cross daubed on it), `southThings` (`stack`, two lengths of rail, the rondel
      ball), `southShadows`. After the light: `dropShade` (the yard's light taken off the view down again) and `southOver`
      (the heap, the drain, the kerb and the stack laid again part way, as `crisp` does the wall things). The fight's key
      light (`SETY`) and the fall toward us go by the kerb.
    - What the layer's light takes the dark out of is drawn by `live()` from pictures made once (`southLive`): the dark in
      the pipe, `gratePiece`, `deadPiece` (the dead tree over the drain's left wing: in the layer it stood pale).
    - The pieces (`southPieces`, each at its depth, a thing that runs back from us at its front; a man may stand behind
      them): `shedSPiece`, `mainPiece` (the standpipe and its chit box, the valve with Tarr's rag, a clamped leak, the bend
      over the lip, the pails), `railPiece` (poles and rope, a pallet bay, the hoist and its winch, the bench, the keeping
      candles, the ladder's head, two lamp poles and a line of lamps from the hoist's head; drawn after everyone: nobody
      stands beyond it), `firePiece`, `cartPiece`, `gardenPiece(0)` and `(1)` (a long bed each: a man in the aisle
      between is before one and behind the other; the man of sacking is drawn with the second), `treePiece` (`bareTree`,
      as the dead tree is), `wagonPiece`, `tablePiece`, `postPiece` (the straw man, the rack of staves, a lifting stone).
    - What grows there is in `grow()` after everything the old yard grows (the old plants are the same plants). What moves:
      `southLive` (the gully's glints, the drain's drips and breath, eyes back in the pipe every 23 s, its candles after
      dark, a rat along the bank's foot after dark every 29 s, the cut's fires, lamps, smoke, birds and mist) and on the
      pieces `railLive` (the hoist's fall and basket, the rags, the candles and the line of lamps after dark), `mainLive`,
      `fireLive`, `shedLive`, `treeLive` (the tyre on its rope), `tableLive` (its lantern after dark). With reduced motion
      nothing of it moves, and the eyes, the rat and the birds are left out.
    - What is the lore's: Tarr's main and his blue on its valve and chit box, and the pails that keep a place at his
      standpipe; the cup, the card and the sign of a Hushfolk pitch left at the drain (the world bible's silent rows);
      rondel's court, its ball and its score; the keeping candles and the rags tied by them, at the lip and at the drain's
      mouth; the bar's own name for the hole it stands by; a fight house's practice ground. Nothing is written anywhere in
      it.
    - The layers test opens the painter for its bands (spike/layers/build_layers.py, `YARD`): the patches that name paint's
      last lines and the E.S.yard line follow these changes; the south is on the near band.
    - Checked: the yard's places alone in the look review (`python3 test.py places yard1 list night sh1`: clean, frames 15
      to 19 ms against the fall's 49), the drawfree and Act I page suites, the quick tier, the layers test's probe on the
      yard and the walk.
    - Not done: nothing in the south can be used (no spots: the walk-about's checks count them). The drain, the lip, the
      table and the practice ground are places to stand at. The publishing checks for a version have not been run on it.
  - Scene 5 opens in the same yard and takes the same frame: the back door's shot for Tamm's list, and the walk about's view,
    camera and blocks (sk_pit5.js). Scene 8, the yard at night, keeps its own wide view: its plates lie where he spills them
    and its buttons stand on the right, neither tried against the closer frame.
  - Tools: `node uiwork/act1/yardshots.js <outdir> [w h]` plays the scene by hand and keeps a still of each of its moments (RM=1:
    reduced motion); `node uiwork/act1/yardclimb.js <outdir> [w h every]` keeps one every so many steps of the climb (GATE=1: the
    gate's opening instead).
