# The fall

**The shot on the roof, filmed in the round (since V134; spike/three/roof.js).** Asked for on 27 December 2026: "zoom up to the man in white, have him say a
new line, then fire, then show the shot hit Illyas in the chest and have him fall off, going into the already existing cut scene. Make sure a chest wound is
shown from the shot that has a glowing magic burn to it". The talk before it is the page's own; from the man in white's "It never is." it is filmed, some eleven
seconds.
- **Who says what.** `ROOF_T` (sk_story.js) is how long each picture is up; the roof's intro cues them (`ufilm`). A name is a function in `SHOTS` (roof.js): `near`,
  over Ilyas's shoulder and up to the man in the door, with his line; `bore`, down the barrel; `round`, with the round across to him; `hit`; `burn`, the hole and then his
  face; `back`, from behind the man who fired; `over`. The two of them are held bodies (hold.js, weight.js): `him(T)` and `white(T)` say how from when the round goes, one
  way through all seven, so nothing jumps at a cut.
- **The man in white draws** (V158): his hand goes into his coat and comes out with the pistol, .58 s more than when it was in his hand from one picture to the next. The rotor's wind is on both of them.
- **The line** is "By morning, you were never ours.", which the fall's "Let the family deny this." answers. His mouth moves as he says it: `SAID` is when each sound of it
  opens it and how far, `talk` in ink.js lets the jaw down. Nothing on the roof is voiced.
- **The place** stands in the fall's own set and its terms (roof.js says how the page's places go over into them): the deck, the pad, the parapet, the mast and the crown (`crownOn`, tower.js; city.md) as
  envx/env_roof.js has them, the tower and the city the fall's. So `over` ends at the fall's first place for the lens (`lip`, film.js), with him where the fall has him,
  and the cut does not show. If either is moved, the other has to be. The machine turns its open door to him as it is filmed; on the page it stays nose on.
- **The burn** is `K.burn` ({t0}), from the hit to the end of the fall. cuts.js holds it to his breast, and to his back where the round went out; ink.js draws it into
  whatever he has on: the hole with its light in it, a rim of ember, the cloth black and cracked with the same light, threads of it going on into him, still creeping at first. It is
  hottest at the hit and never quite dies. The light in his tattoos burns out from there (`src`). `wound` (smoke.js) is the glow that stands off it, hidden by an arm that
  passes before it. The painted figure has a small one (sk_lookui.js). It is not blood: it shows with the blood turned off. Act I has none of it (`K.burn` null, sk_pit.js).
- **Without the 3D** the same beats are played from the side (`roofCut`, sk_fallcut.js): in on the man in white in his door, the round, the burn, the steps back, the tip.
  The steps of the game are the same either way; only the painted tip is slowed. The lens is as near to the man in white there as the page goes, so the painted helicopter
  (envx/veh_heli.js) has light lying across its glass, and, seen that close alone, the mist its rotor drags down past the cabin.
- **Its checks** are in `filmpage` ("the shot on the roof": every picture drawn, the line on the screen and the mouth, the burn seen close to and in the fall, the roof's last
  picture beside the fall's first, the same painted). The look review shoots the painted one (`roof_t35.5`, `_t39.2`, `_t41.8`).

**The fall in the round (since V130; spike/three/film.js, set.js, blows.js, pit.js).** Asked for on 25 December 2026: the fall "more impact
full and cinematic", then "the points where he hits the objects on the way down more cinematic". Where there is WebGL and the 3D figures
are on, the whole fall is filmed by a camera that stands in the place itself. The side-on shots of V116 (below) still run under it, and
are what is seen without it, with the classic look, or with the 3D figures off.
- **Who says what.** sk_fallcut.js cues each picture, `view(name, dur)` (`FallCut.V.view`); drawVision (sk_fallcutui.js) has
  `THREED.film` draw it over the whole picture, bars left alone, then gives it the shared finish. A name is a function in `SHOTS` (film.js:
  down the tower, and him on the hay) or `BLOWS` (blows.js: in the Pit): from how long it has been up it gives where the camera is, what
  stands, the light, the lens. Nothing in either is kept or written to the game.
- **Down the tower** he is posed (`posed`, a figure of his own, not the game's): over the lip, the dead hand, into his eye, the house's
  letter, his face, every door lit and put out, the man in white under the machine, "Fine.", the sand, the vow turned over so that he
  seems to rise, the Pit's mouth. The memories stay the painted plates with the 3D Ilyas in them (`still`, `quill`).
- **In the Pit** he is the ragdoll (`ragged`), in the Pit's own layout with x from its middle (`W3(x, y, z)`, y as in `PIT`, he is at z 0).
  Each thing he strikes is a solid at the game's place for it (`Junk`, pit.js) that breaks by how long ago he struck it: the girder rings,
  the floor goes board by board from where he went through, the car's back glass webs and falls in, the sign's letters die one by one, the
  heap gives. The spike is set where his forearm is (`armZ`). The shaft is some 1,700 shacks in one draw call.
- **What it is made of** (V144, picture-places.md): the tower's back lit and dark (`tL`, `tD`), the streets from above, the storm sky and the Pit's wall are pictures (set.js, `NIGHT`, `dress`); what he strikes is `solid.js`. The memories have a photographed noon under them
  (`noonPart`, sk_fallcutui.js). The haze low in the sky is the town's own, so that the streets end in it.
- **The beats** (`BEAT` in `pitCut`): for each thing a picture from beside it from so far above it (`lead`), slowed for the last of the
  way (`near`), the blow held (`slow`, seconds of ours), then him going off it (`c`, `at`). **Only the clock is touched**: he strikes the
  same things at the same steps as with no slow motion at all (filmpage checks it). It makes the Pit about six seconds longer.
- **The flat picture** on the hardest blows is there while the game holds still (`S.freeze`, five or six pictures): one colour, lines
  out from the place (`strike`). He has passed it. Reduced motion has none of it, nor the sparks, the shake and the wind.
- **His movement in slow time** is drawn between the game's last two steps (`between`): the game steps 120 times a second, so at a
  third of the pace a picture would show one step, then none. A new moving thing in these shots goes by its time (`R.t`), not `S.t`.
- **His neck** goes further in the ragdoll than a neck does; `ragged` brings it back, or from below he looks to have no head.
  It keeps the side it went to and turns no faster than a neck does (`neck`, V158): thrown right back on the slab it came up on his other side from one picture to the next.
- **He is never still on the air** (`adrift`, V158): his body rocks on it, his limbs come after his body, and the wind shakes what is thin. `DRIFT` is how much of it a shot has: as good as none for "Fine.", the
  sand and the hay. At the lip his knees are up as the shot begins, as roof.js leaves them (his feet went down through the coping), and he treads and swings an arm (`tread`), quicker than looks right in
  the numbers, because the shot is in slow time.
- **What it costs.** On this machine (WebGL in software, so only the comparison means anything) the Pit's shots take what the tower's
  do or a little less, the hay the most. The set is made a piece at a time from the roof's start (`warm`: 0.9 s in one go at the cut, if not) and let go
  after. If frames run long the set is drawn coarser by itself (`film.fine`), never him. No phone has been timed.
- **His figure in the game** was left standing where the film's camera had him, so he was missing from the Pit when it was reached from the
  roof: `f.tip = 1` has the game put him upright again. Look at the fall from `roof`, not only from `fall`.

**The Pit and the wind (since V43).** The Pit's walls (envx/env_fall.js) are junk. The near walls are tiles, 240 x 128 a side
(`nearTile`), each the dark mass and the pieces of `jCell` that reach into it (deep and dark, mid, the face's pieces sticking out,
small stuff in the gaps; `junk()` draws one piece of any kind). The face (`jFace`) stands JW.inset in from the Pit's own line and never
nearer the middle than JW.LIM, clear of everywhere his body goes (picture x 259..681, `node tools/cmp/pit_path.js`); what he hits is
still `pitLayout()`. The far side is tiles of four rows (`farTile`/`farRow`): shacks on walkways, each walkway on a course of packed
junk (`farBand`), heaps in the gaps; far pieces draw plain (`junkSmall`). Tiles are painted at the screen's scale and kept in
`JK` (`EnvLook.S.fall.jk`: 34 at most, the least recently used let go, four canvases kept for reuse): one a frame ahead of need
(`jkLater`), one more if the screen shows one not painted yet (it counts in `JK.miss`); sk_storyui.js lets them all go outside the
fall (`EnvLook.S.fall.free`). `node uiwork/wind/tilecost.js w h dpr from to` counts the paints, misses and their cost through the
fall; `node uiwork/wind/prof2.js farTile|nearTile` profiles the painting. Kael's coat takes the wind of a ride: `kaelWind(f)` in
sk_lookui.js (on a bike `-(B.vx+S.scrollV)`, in the tunnel `-S.scrollV`, on a moving train `-(T.v+S.scrollV)`) goes to KaelLook.draw as
`o.wind`; `windTargets` turns the hem corners' targets downwind (WIND: lead and trail angles, `windK` the strength), and `FL` is the
drawn-only flutter on the skirt's edges and hem: a wave running down the cloth plus the tail whipping up and down as a whole (since
V44). In a wind the corners are not mirrored while he is drawn turning round (drawTurned's `f._phys.mir`), so the hem stays downwind (the look suite checks both: the wind's sources, and the hem streaming back in a
headwind, forward in a tailwind, hanging again in none). `node uiwork/wind/stand.js <out.png> <wind,...> [facing] [frames]` shows him
standing in set winds; `node uiwork/wind/shots.js <out> <stage> w h dpr <frame,...>` photographs a story stage at chosen frames.

**The fall as it is filmed (since V116; sk_fallcut.js, sk_fallcutui.js; under the 3D since V130).** Asked for: the scene analysed and made more cinematic,
then the desert in his head made clearer and more dramatic. The roof's last seconds and the fall are a scene with a camera now: the
same twelve thoughts at the same lengths, the same Pit. sk_fallcut.js stands in for the roof's intro from the shot on and the
fall's setup and intro (`FallCut.state.on` false runs them as they were to V115); sk_fallcutui.js draws what it asks for.
- The roof (its beats are V134's now, above): the stage's own script runs to the moment he is let go, with a push in on the shot and the steps back held close; the
  steps end with his heels on the coping, and the tip over it is played, not fallen (`tip`), slowed; no black. To V115 he never
  went over: `K.station` stayed where he stood, and the limp body was drawn back to it across the roof before the cut to black.
  On an upright phone the roof's close shots and the tip look lower (`dyn`): at the roof and the drop, not the sky over them.
- His body down the tower is posed: `POSES` (angles in his own frame), `act({pose, k, ang, rate, spin})`, each limb turned a part of
  the way each step so bones keep their lengths (`poseStep`), the whole of him turned to face as the shot wants (`turnBy`,
  `stillSpin`). In the Pit he is the ragdoll again, and everything that happens to him there is pitStep's as before.
- The camera: `shot(name, {w, wn, dx, dy, dxn, dyn, at, half, k, cut, deep})` and `camStep` set `S.camCut` each step from where he is
  (`wn`, `dxn`, `dyn`: an upright phone). `C.fc` marks it as the scene's (with reduced motion the UI makes every shot a cut);
  `C.footMax` (596) is the lowest the picture may show, since the fall's far side is painted only so far down: the UI's `camTarget`
  keeps the view above it. A shot for each thought; the Pit's mouth slowed and wide, the first blow punched in on, the reach slowed,
  the spike held close, the picture left with the arm as he drops (`PC.hold`: afterStep takes the Pit's own camera move back), then
  waiting at the Sump's roof, a push to his face, the look up, and the dark closing on the arm (`V.last`).
- The desert: three memories, each the whole picture, on the lines that speak of it (`FallCut.V.kind`): the inking (a Ranger's hand
  and a needle of light down his arm, the lines taking light behind it, his eye last), the wire (him small at a post, the posts to
  the horizon), the well and the people with their jars. (The needle is dark and drawn over its own light, its point on
  the skin; the hand draws back out of the picture when the lines are lit; his eye takes a glint, `EYE_AT`. V137: a pale needle was lost against the noon, and
  the hand looked to be at his brow.) In through his eye (`V.eye`, `V.white`), out torn upward in strands
  (`V.strip`). On "I can wait" a dune under him in the world's own terms (`dune`), which the vow's first "For" tears away. Each
  is a plate painted once at the screen's size (`plates`: no more than 1.7 million pixels, painted a piece at a time from the stage's
  start by `warmTick`, let go when the Pit has him), him in them drawn by his own painter as he was (`rangerOf`, `bakeFigure`).
  The dune is a piece painted once too (`duneLie`, `P.dune`: the ripples down its lit face, the sand's slips down the other, the
  grains' glitter), set down under him each frame.
- The memories are painted for the screen, not the world, so the drawing guide's widths are kept in the world's units as the
  camera under them has them: `FallCut.MEM`, the shot the tear-away opens on, which the camera cuts to under the white (the fall's
  pieces are made for that shot before it shows). `PXU` is that unit in the screen's pixels; `dkw` gives a dark line its unit and
  a half at the least, `ltw` a light one its unit (both a little over: the look review reads a plate against the camera's scale
  when it was last drawn, and the inking's plate stands behind the dune while the camera closes an eighth). Their skies carry
  combed cirrus (`cirrus`) and their open sand the wind's ripples (`ripples`): a bare sky or a bare face of sand is a flat patch.
  `FALL_DREAM` and `FALL_SLOW` take this scene's values for the stage (`tables`): beside the tower the desert is what is left over
  between the memories, all there is again on the wire, and it holds until the first blow wakes him, as it always did.
- Besides: the helicopter's light far up on the eighth thought, motes of the gilt's light and beads of blood left above him, a
  pulse of the rim's light as each setback passes, the sign's colour over the picture, a spark in his eye in the hay.
- Under a memory that covers the picture (the three, and the dune once it is whole: `covered`) the page's drawing runs as always
  but inside an empty clip (the UI's `render`; the memory's pass lifts the clip before it draws): the fall's painter keeps its
  pieces up, and nothing of it is put down. Skipping the drawing made the painter take up to a second on the first frame back.
- What it costs, on this machine's software canvas, an upright phone (412 by 714 at 2), each frame flushed: the scene to V115 took
  37 ms at the middle and 39 on average, its dearest 98; beside the tower the new cut takes 43 at the middle (the wide shots 33 to
  39, the close ones 45 to 48: they show more of the tower's face, whose painter takes 27 to 32 ms of it against 20 to 25), a
  frame under a memory 17 to 24, and the average is 39 as it was; the dearest frames are the cuts that make the face's pieces
  again for a new zoom, 100 to 125 ms, four or five of them. No phone's frame time has been read. Nothing was recorded for the
  scene: the wind's loop follows the fall's speed, so the memories are hushed. Not built: the house's people at their windows,
  the gold H moved to its line.
- The look suite's check of the fall on an upright phone reads the picture at 28 s (the eighth thought's wide shot), not at 20.
- V116's look review (Nov 11). The fall has two more moments (places.js: `t9` the wire, `t11.5` the well). Its first run failed
  twenty-one. Six flat patches, put right: the dune's bare sky (38% of the picture) and its bare faces, by the cirrus, the
  ripples and the painted dune above; the roof's sky in the close shots on an upright phone (2.0 and 2.4%), by framing them lower.
  Ten thin lines in the memories, brought to the guide's widths as above (they had been read against the camera closed on his
  eye under them, where a unit is four pixels). Five lines of the figures' own drawing, the same as in V115 and under the rule
  only now that the camera comes close, kept in kept_lines.json with what each is: the shadow under the scars the drained lines
  leave and the scars' curls, the rim along his lit edge, a man's glasses on the roof, and the cast's hair strands (kept since
  V103: its text changed with the finer figures). The fall's dearest frame, the review's yardstick for every other place (rule
  6), read 44.8 ms against 35 in the reviews before: its close shots show more of the tower's face. Sixteen frames kept for
  their cost no longer need the keep while it reads so; they stay in kept.json.
- V117's look review (Nov 12). The yard has four moments now (places.js: `t7.5` the back door, `t12` Dob, `o4` the stairs,
  `o10` the roof), and its camera comes to a third of the old distance. The places' own run failed seventeen at first. Two were
  the picture's: the ground before the door flat over a tenth of the frame, and the roof's tin repeating across the top of it,
  both put right in the painting (the yard, above). Eleven were thin lines in the yard's pieces that are not thin: the review set
  the last camera's pixels a unit against the least and the most a sprite was ever scaled by, which under-reads every piece
  where the camera's width changes between a place's moments (1.57 units read .88). lines.js reads a sprite's own scale each
  time it is set down now. Over the whole review that let nineteen lines that had read thin meet the rule (fourteen of them
  kept: 72 keeps are not needed while it reads so, against 60 before; they stay in kept_lines.json) and brought three under
  it: two kept already, and the gold guard of the hilt on his belt (.96 for 1.14), kept now. Three were true and small: tyres
  and ladders in the Pit's far rows at 1.3 and 1.4 units, floored at 1.5 (`shackRows`), and the ring of the pump's drip (.6,
  now 1). Four are lines of the faces' own drawing, under the rule only now that the camera comes close (his brow, his lid and
  his mouth when he faces us, Tamm's tusk), kept in kept_lines.json with what each is.

**The desert in his head (since V72).** As he goes down the face thinking of the wire, the night out past the corner turns by
degrees to the noon he rode it in, and the tower's windows fill with sand and pour it. `fallDream()` (sk_story.js) is how deep it is,
0 awake to 1: FALL_DREAM gives it at the end of each of FALL_LINES (it comes with the Rangers and the wire, deepens with the wells,
falls back a little with the Sprawl, and is everything by the wire again), eased through each thought from `S.pit.dream` ({k, t0}:
which thought, since when, set by the fall's script); it holds while the tower's foot comes up, and the first blow in the Pit
(`pitWake`, from pitImpact, pitCatch or pitLand: `S.pit.woke`) ends it at once. The memory slows the face going by (`fallSlow()`,
FALL_SLOW: down to 38% of the speed at the deepest), and as he swears to come back the speed comes back, all of it, before the Pit, so
the Pit plays as it always did. The painter (envx/env_fall.js, "the desert in his head"): `desertView()` is the view out past the
corner painted once (`desertPaint`: the sky white with heat at the horizon, the sun where the moon was, a mirage of water lying on
the sand, dunes to the horizon lit where they turn to the sun and shaded where they turn away, glittering near, the border wire's
posts running out across them, a buried fortress's glass domes, a cistern, a well with people waiting at it). Since V73 the sand
comes in on a tide (`tideY`, `wh0`): a wall of dust rolls in from the horizon over the city's lights, the sand behind it dark under
the night at first, while the sky goes by a dawn to the noon; the searchlights, the far towers' lights, the traffic and the city's
drift go as the tide reaches them; at noon the heat wavers over the horizon (strips of the view laid over themselves a little to the
side). The windows fill with sand like the glass of an hourglass (`sandAt` on `dreamMax`: each its own moment, as deep as the dream
has gone, so they never drain when it falls back a little; a few never fill): one of six pieces of sand (`fpSandIn`: its layers, its
lit skin and crest, three softnesses for the speed) drawn only as deep as the window holds it, the room above it, the frames over it
in one batch, a thread of sand running in from the top of some while they fill; half of them pour a stream down the face
(`sandPour`: three streams, a sheet breaking into ropes and grains), the setbacks hold drifts and pour curtains, the fins burn in the
sun, the noon comes down across the face in two soft shafts at the deepest, the haze goes warm (`hazeSpr`), sand blows up past him in
four batches, and the sun throws faint ghosts in the lens (`flare`). The light that rims him moves from the city's glow to the sun
(`light`). Waking (`dreamFore`): a white flash gone in a third of a second and the last of the sand blown off him. The sound
(sk_storyui.js `dreamFrame`): a soft hiss of blowing sand as deep as the dream, cut dead at the waking with a breath drawn in; down
the face the fall's wind goes with its speed (sk_sfxui.js: quieter and lower while the memory slows it). The thoughts get a soft shade
under them while the dream is bright behind them. On a screen too short for the floor's band (a phone on its side) the fall's camera
keeps him whole: `S.camCut.bandS` (sk_pitui.js). `node uiwork/fall48/dreamshot.js <outprefix> w h dpr <secs,...>` photographs the
fall at chosen seconds; `node uiwork/fall48/dreamprobe.js [w h]` traces its depth, the face's speed, the waking and what the moving
picture costs.

**The fall as a camera takes it (since V73).** The face: every window is a piece from a set painted once at the screen's scale
(`facePieces`: ten lit rooms of the house, three of an elf's cyan, three with someone at the glass, eight dark), each in two smears
for the speed (`fpSmear`, crossed over in narrow bands of speed), the spandrel and the ledge a strip each (softened at speed); the
glass then holds the night behind him (`glassSky`, full effects: one small picture for each depth of the dream, fixed to the screen
and laid over the glass column by column, so it stands still while the face goes by); each setback's lights wash the face under them
(`scallop`); a lit window's light smears down the stone at speed (`spill`). The night: clouds heaped from soft puffs and lit from
under (`cloudBank`, painted once), the moon's corona and ring, the far towers in the haze, two searchlights sweeping (`beamSpr`), the
towers' red lights, traffic along the avenues and a plane (`nightLive`). Near the lens, out-of-focus motes go up past him (`bokeh`).
The Pit: the far side's haze (cold by the rim, the fires' smoke warm by the floor: `farAir`) and its windows' glow are painted into its
pieces (farTile), and over them live the pools of the lamps and braziers, the signs' glow, mist in bands at three depths and, at full
effects, two shafts of the moon with dust in them (`pitAir`); the near walls darken back toward the rock and catch the moon on their
edge (nearTile). Over the finished frame (`post`, before the thoughts and the bars; since V79 the shared finish, `EnvLook.finish`,
at the fall's strengths: the pitfalls below): the light blooms and runs
out in a lens's streaks (one small picture, the frame an eighth the size multiplied by itself, laid over the frame once with screen),
the edges darken in three bands (not along the top, where the moon and the sun are; first, so that a light in a corner keeps its
glow), and a pixel's grain moves over it on a wide screen. Full effects: all of it; Lite: the dark at the edges; Off: none. Phones
first: on a phone's 1.2 million pixels in the headless (CPU) canvas the bloom costs about 6 ms, the glass 3.5, the edges 2, the Pit's
air 3.5, the sand in the windows 2 to 3.5; V73's fall at Full drew 9 to 15 ms a frame over V72's there, at Lite 3 to 6 (a GPU
canvas pays a small part of that, and a device that cannot keep up drops to Lite by itself). The look suite checks the pass runs on
every frame the fall draws, the bloom's range, the sand never draining while the dream lasts and gone when he wakes, and that Off
draws none of it.
