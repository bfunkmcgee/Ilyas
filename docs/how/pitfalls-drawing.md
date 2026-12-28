# Pitfalls: the picture

- `.frows` is a column in the base CSS: a row of plates needs `flex-direction:row`.
- A scene's still layer (sceneLayer) covers RC: y -90 to 870 since V74 (the part below 610 kept only on an upright screen,
  `sceneLayerH`), painted for the push-in's closest view (`camCloseW`: 2.4 pixels a unit at the most, about twice V73's paint time
  and pixels on a phone). Each place's ground runs on to `EnvLook.FOOT` (depth `EnvLook.NEAR`), its darkening as it was down to the
  fight's front and held there beyond (`EnvLook.fallKeep`); a place that adds rows or marks in front keeps them on their own dice, so
  what was behind the fight is painted as before. The black starts where the layer was measured to stop painting (`sceneBandOf`,
  which also reads where its rows stop being flat black, `top` and `bot`; `camPaintFoot`; the old look keeps H+40). Above the
  layer `sceneDraw` stretches the layer's top row up (under a night sky, `SCENE_NIGHT`, with a field of faint stars laid over it;
  a night sky that went to black at the layer's top is lifted to a deep blue there when it is painted, `sceneNightLift`, since
  V76), or, for a place with `upTile`, draws that many units of the layer's top on up again and again, each a little darker (the
  lobby's coffers, rows of 66 jointed at y -90). A place with `below(c, x0, x1, y0, y1)` runs its floor on under the layer's foot
  and has no black there (the lobby's marble, since V76). The tunnel's vault goes on up over its wall in its live() (`vaultTile`,
  scrolled with the wall). Elsewhere a phone held upright, which sees far above the layer, shows bare stripes there unless the
  scene's live() draws that part. The fall's live
  picture runs from the camera's top to its foot, -110 to H+120 at the least (since V72, `EnvLook.S.fall.span`; before, the floors
  stopped at -110 and an upright phone showed a band of bare piers over them, and the night's top row of stars stretched into lines).
  Anything drawn in pieces there clips to that range (`junkWalls` does), or it pokes out above the far side's top edge.
- Light is one piece (since V77, the style guide's rule 5): `EnvLook.softSpr(col, spread, fall, lead)` makes a cone once for each colour, spread (its source's width over its foot's, in twentieths) and fall, row by row with a gradient across each (a canvas with no pixel access makes it too): a bell with a brighter core, its sides feathering from full to nothing between three and five quarters of the nominal half-width (a quarter of the width at the foot on each side), fading along with the distance. `EnvLook.softCone(c, x, y, w0, w1, h, col, a, ang, fall)` stamps it from a source (w0 and w1 are where it is half gone; ang is the turn from straight down), `softSpill(c, x, d, w0, w1, len, col, a, g, ang)` lays it in the ground plane, from a door out toward us by default (full at the sill). `beam()` is softCone; glowSprites().cone (the room lamps: the dining room, the kitchen, the lobby, the office) is the sprite itself, so the width it is stamped at is where the last of it goes; liftSpill (the kitchen's secret lift, the lobby's, the platform's) is two softSpills and the wall's halo; the checkpoint's floods and searchlights, the roof's crown beam and searchlights, the helicopter's searchlight, the train's and the bikes' headlamps, the street's window spills, the lobby's slot light and the sundown's shafts are the piece too, and the line of light under the executive's doors fades at its ends. The helicopter's open door is a light (FXL's lights, sk_storyui.js: the man in white lit warm) with its own spill across the pad (HeliLook.wash). The fall keeps its own per-pixel beams, the model the piece was made from.
- The rim and the darkness (since V78, the style guide's rule 8). Each place's `light(f)` gives its key light's colour (`col`) with
  where it is; `kaelLight` passes it on with `rk`, how much stronger the rim is on the ground there, and the figures' drawings
  (Ilyas's, the cast's, the beasts', his arm on the spike) start with `FigKit.useKey(o)`: every rim, lit plane, fold and edge of
  light takes the key's colour brought up to a rim's brightness (`FigKit.rimCol`; `rimOf` keeps its hue, the brightest channel
  full, then toward white until it is .72 light), and `FigKit.light` lays the rim on stronger and wider by `rimK` (1.8 times at a
  ground of .1 and under, nothing over .2). The ground behind a figure is read off the place's layer as it is painted (`sceneGrid`,
  a cell every 10 units; `sceneGround`), or given by a place whose ground is drawn as it moves (`ground`: the tunnel .26, the chase
  .28, the fall .24). The ground behind the fight band is lit to .2 and more, aiming at .28, by each place's `set` (an object, or a
  function of the hour: the yard, the stairs, the fall): {col, gain (colour-dodge: each surface so many times as light at full,
  black left black), soft (soft-light: the darks lifted most, the lights least), air (screen: the darks a touch), y: [y0, y1, y2, y3]
  (nothing at y0, full from y1 to y2, nothing at y3), base and pools ([x, half width, 0..1]: the yard's door and window at night)}.
  It is laid into the layer once as it is painted (`setDraw`): soft-light over the band costs a CPU canvas about 8 ms a frame, so
  only `setLive` places (the chase's street, the face in the fall) draw it each frame, at 5 to 10 ms there; the tunnel's (since
  V79) is laid into each made picture that goes by in its band, the wall, its passages, the old station and the far rail, as it is
  made (`lit` in env_tunnel.js), and into the layer for the deck: the band runs the same all along the line. The
  flatcar's deck is a lit grey plate and the station's bores carry the far lamp's light in their air, the two dark grounds the light
  cannot lift. The audit reads his outline on the frame drawn again without the footing rings, the head bars and the
  labels, once more without him and once without anyone (their shadows kept), so only what of him shows counts (`shown`) and only
  where it is against the ground (`alone`: Tamm holding him up is left out); an outline mostly hidden (under 24 points of it), or
  one with a blow's flash on him (`FXL.struck` over .25: struck white, an impact where he is) is not judged, and the run ends with
  `rule 8 fails`. The finish's grain (on a wide screen) is held still while he is measured, or the frames drawn again would differ
  by it everywhere; and every pixel is read (since V79: a sample of one in four moved with where his sprite's box starts, and two
  builds whose boxes differed by a pixel read up to a tenth apart on the same picture; the counts are kept in its quarters). Each
  shot writes `<id>_<moment>_hero.png`, the frame round him as he was measured; INJ=<file.js> runs a
  script in the page once it loads, to try a change before making it.
- The finish and the cheaper crowds (since V79, the style guide's rule 6). `EnvLook.finish(o)` (env_look.js) takes the frame as a
  camera takes it; `sceneFinish` (sk_scene_glue.js) runs it from drawFx (sk_ui.js) once the world and its sparks are down, before
  the fight's words, the head bars, the labels, the guides, the badges and the story's words and bars. o is {glow, streak,
  streakCol, edges, edgeCol}: a place's own `finish` (an object, or a function of the moment), else its world's (`SCENE_WORLD`,
  `SCENE_FINISH`: the city, the country round it and the rooms glow .3 with edges .5, the underground and the Pit .2 and .62, the
  road at sundown a set piece's .42 with warm streaks); the fall gives its own each frame from its `post()` (.6 at night to .34 in
  the dream, .48 in the Pit, a burst as he wakes; edges .5 to .3, .62 in the Pit). At Full the light is the frame at an eighth of
  its size multiplied by itself twice, with the moment's big glows and a crit's flash laid into it there (`FXL.glows()`; FXL then
  draws neither over the whole frame), brought up smoothly to half the size and laid over the frame doubled without smoothing; the
  edges are three bands painted once at half the size for each strength, colour and place of the bars, laid on without smoothing;
  the grain only on screens 640 points and up. Lite: the edges. Off: none. Where it draws, the wrap carries `data-fin="1"` and the
  page's own vignette (sk_css_light.css) stands down. Timed by turns with it and without on a phone here: 4 to 6.5 ms at Full (the
  fall 5.7, where its own pass was 6.7), under 1 at Lite. `EnvLook.finishLast` counts the passes and keeps the last strengths; the
  look suite checks the street and the yard at each setting.
  The crowds cost less by drawing less, not less of the look. Each figure's sprite box (`prepass`, sk_lightui.js) is its joints,
  scarf and tail with margins measured over long fights (a man 70 to the sides, 48 up and 28 down; a beast 44, 38 and 28), mirrored
  about his middle only while he turns round or spins (`mirrored`); before, every box was mirrored, a beast's reached 140 past its
  joints and a spin added its sweep. The wash of each ground's tint over every sprite went (the V78 rim carries the key); two or
  more lights on a man are drawn into a map a quarter of his sprite's size and laid over him once, without smoothing (the glows are
  soft); in a crowd (more than four men
  standing) each casts only the shadow of the lamp that lights him most; reflection bands fainter than .03 are left out; a goblin
  or the lizard keeps the game's own detail up to 3.4 pixels a unit (`LOD` in beasts.js, 1.9 before: the push-in's 2.3 drew them at
  a close view's cost); over a layer's top the sky is a fill of the top row's colours (`sceneTopFill`), and the night's stars are
  specks drawn only where the view needs them, not a pattern scaled over the sky; the tunnel's light on the fight goes into its
  made pictures (above). Against V78, timed by turns at 412x714 with the finish in every place now: the deep station's fight 54
  to 39 ms, the kitchen's 43 to 36, the dining room's 45 to 37, the lab's street 41 to 31, the checkpoint's 33 to 28, the train's
  33 to 25; the fall's two dearest frames 41 to 38 and 40 to 35 (its finish is cheaper too). The deep station is the one place
  near the fall's cost (39 against 38 by turns): its lizard alone draws in 5 to 6 ms.
- The fight's words (since V80, the style guide's rule 7). At most two over the fighters: the move's name (a callout, over the
  mover as it starts) and its result (a popup, over the one it lands on), both Alegreya SC in cream #f3ead6 with the dark stroke,
  the name 15 units and underlined in the mover's colour, the result 19 with the damage beside its word, both in the world's units
  as the fighters are and kept inside the view and under the top bar (`WORD`, `fightWords`, `drawCallouts`, `drawResult` in
  sk_ui.js; sk_finaleui.js and sk_roomui.js wrap drawCallouts). A new name replaces the last. The result is the newest move's
  biggest: each popup is kept as it was said (the checks read them), with its rank (`POP_RANK`, sk_core.js: a kill 10, Broken 9,
  Disarmed 8, Guard broken 7, a fall 6, Critical 5, anything else it did 4.5, plain damage 4, Blocked, Deflected or Countered 2, a
  miss 1), its damage, its fighter and its move (`g`: each exchange its own, and each stretch between them); a lesser one than the
  move has said goes when that one does, and the damage the move did to that man stands beside the word ("Knocked down 14"). A
  number's second line that is a result (Out, Knocked down, Swept, Critical, Dazed) is its word; any other second line goes to the
  log (`logNote`, `S.hooks.note`: a line in the exchange's entry, or an entry of its own), and so do the routine states, which get
  no word at all: Keeps his feet, Braced, Steps in, Glass underfoot, Spear set, Covered, Back up, Freed, Breaks free, Overdrive,
  Gilt edge, Whetted edge, Salve, Down on the steps, No free rise, Rises, Clear, Braces, Stuck, Dagger drawn, Overextended, Twists
  free, On the glass, Lamp out, The knife, Keeps his seat. Nothing is written at the feet: the footing ring (the balance bar, off
  balance and Broken pulsing on it), the guard's arc and the pose say how a man stands. The Flow count is the corner badge's alone.
  A table's, a wall's or a screen's result is said where it happened (`popAt`). The enemies' intent boxes on your turn stay as they
  were. The look suite checks it through a crowded fight in the dining room.
- The colour script (since V81, the style guide's rules 3 and 4). Gold is the gilt and the family's money: the office's and the
  lobby's lamps are lit gold (#e2b65a's hue, their light and glows turned from the amber they had: `glowSprites()` gives those two
  rooms gold sprites, `GLOW_AU` in sk_envui.js), the office's oak and burl and the lobby's onyx gilded to match, so gold at least
  matches sodium in both (at 412x714 the office 31 to 32% of its light gold to 24 to 27% sodium, the lobby 13 to 16% to 8%; V80's
  office was 63% sodium to 6% gold). The Pit has none: the landing's hay is straw (under .45 saturation in the gold hues, env_sumproof.js),
  and the yard's lamplight at night is the poor's orange, its door and window painted dark because the yard's set light (a dodge)
  lifts what is painted by its pools, and a bright orange lifted that way clips to yellow (gold in the yard at night 1.5% to .3%).
  The roof's betrayal drains the gold: paint() keeps each gold shape as it draws it (`GILT` in env_roof.js: the crown's blades and
  mullions, the coping, the stair head's trim, the pad's ring and H in the deck's plane, the edge's lip and the line by it), in
  four rings out from the crown, and live() lays a dark tarnish (multiply, #2a2e36) over each ring as hero().drain rises after the
  round (sk_story.js: 0 to 1 over 1.6 s), the crown's cyan left on the dead blades; the crown flares cyan as the round lands, read
  back from how far the drain has gone (nothing kept a frame), and the roof's `light(f)` turns the rim to the crown's cyan while it
  lasts. The helicopter keeps its trim (the family's). The camera eases after him as he backs to the edge (sk_story.js), so the
  gilt going dark on him is in the picture. The audit's roof has frames as the round lands (t32.9, at 32.1: the game slows there)
  and after the drain (t33.9, at 33.4): gold 2.8% of the light before it, .7% after. The Pit by day has a sun
  (`pitKit.sun()`: about #ffd6a0 low over the rim at the left; by morning #ffe2bf from the right, cooler; none at dusk or at night)
  and `pitKit.sunlight(c, P, x0, x1, y0, y1, o)` lays its light into a place's layer and the picture above it alike, from the rim
  (y -640) down: the side toward it warmer, soft shafts slanting down the terraces (softCone), the far side and the low air cooled
  toward slate. The day's palette has the sun's light on the tops of things, the high haze warm and the shadows and the low air
  slate; by morning the high haze peach where the sun reaches and the shade blue, the sun's wash laid round it (`SUN.morning.wash`,
  fading out before the yard's floor: laid in one veil over the shade's blue, the two made grey) and, through the mist, its side of
  the yard turned warm with its own values kept ('color'; since V90). The figures' rim comes from the sun by day and by
  morning (the yard, the stairs); the Shelf's stall lamps light their shelves (a cone down from each) and their counters' tops.
  Saturation at 412x714: the yard by day .31, the stairs .24 to .29, the Shelf .26 to .28, the mornings .18 to .19 (V89: .32, .27
  to .30, .26 to .28, .15 to .18; V80: .24, .18 to .23, .27, .09 to .10). The dining room's cloths and its tables' marble are ivory and lower (white 3.4% of the light to
  under 1%): white is the man in white's. The look suite checks the drain and the sun.
- The drawing, place by place (since V82, the remediation list's D rows; `faults.py` measures the flat patches and the repeats). The
  road at sundown has high cirrus combed across its sky (the flat patch there 14% of the picture to none early on, 5% as the light goes) and dust hanging in the low
  sun. The avenue shows its speed while the road goes by (`S.scrollV`): the far kerb's lamps drawn out behind them, the wet road's
  lights streaking past, the kerb and its bollards smeared by a faint second copy a little behind. Near the burning carrier the
  checkpoint's `light(f)` takes the fire's orange and its place for the officers' rims and planes, the nearer the more. A man
  struck is lit from where the blow landed (`hitFrom`, sk_lightui.js: the nearest of the moment's flashes), never filled white, and a
  big blow's flash over him is softer. The station's crystals burn cyan with a white heart in their gold cages, their light cyan
  and the brass gold, on the platform and in the deep station. A weapon's trail thins toward its tip as it ages and fades faster
  than it thins (`drawTrail`), so the old part of a swing goes instead of piling into a smear. A rack of cloud goes over the roof,
  its underside warm with the city (one sprite each, six of them). The landing's hay has a straw tile (`strawTile`) over each
  slice, the face toward us darker and each crest catching the hut's light. The back room's lamp pools on the floor and the cot.
  The Pit's wall: each row of shacks its own height (a quarter more or less), lean, value and how much it has given way, with bands
  of smoke and haze across it at their own heights (`shackRows`); its floors and its skies carry `pitKit.mottle(c, x0, y0, x1, y1, k,
  o)`, a soft tile laid on with 'overlay' (made once from EnvTex's noise), and the skies over the rim haze streaks by day, morning
  and dusk; the yard's floor more grit and, by day and by morning, the sun's long shadows across it. The Shelf's and the stairs'
  rail posts are set by hand (their spacing two fifths either way). Judged and kept: Lamplight Street's lamps keep their beat
  (machine-made, and `faults.py` finds no repeat there now), the dream's open sky stays clean (the one clean sky in the game), and
  the far city on the ledge no longer repeats. Already holding from earlier versions: the sundown's verge, the field's maize, the
  avenue's fronts, the tunnel's ribs and lamps, the platform's push-in, the lab's grounds (the hill's pools of light are wider).
- The mixed places (since V90, asked for: the lookbook's 13 mixed views put right), each by what its note found:
  - The Pit by day (the yard, the stairs, the Shelf): `shackRows` lights its rows by the sun by day and by morning, from dice of each
    row's own (`rl`, so the rows keep their shacks): seven shack fronts in ten catch it, the walkways' lit edge and the roofs' edges
    brighter and wider, a cool slate shade under each walkway (`ways`), fading with the haze; the kit's mottle lighter by day (.16
    under the layer, .2 over it). The Lane stair's prow (env_stairs.js `spikePaint`): its beds stronger, a sunlit band along its top
    and four dark cracks down it. The morning: above, under the colour script.
  - The back room: three seams in the back wall stand open (`SEAMS`, `seamLight`), a bright line of the day through each, the planks
    either side catching it, a faint sheet of it down through the dust and a sliver of it across the floorboards.
  - Off the Roof (env_sumproof.js): the sign's amber over the eaves along the whole front and raking the near tin (two more pools of
    it; the gutter's lit edge wider), the near edge's dark eased, and rain lying in three dents of the near tin (`pool`): dark water,
    the sky's sheen along its far side, the Pit's lights and the sign's amber in it as short smeared streaks, its wet rim.
  - The night skies: `EnvLook.nightDeck(c, x0, x1, y0, y1, o)` lays a deck of cloud masses (five to nine lobes each), silvered on the
    side toward the moon (`o.mx`, `o.my`), dark in the body and warm underneath toward the city (`o.cx`, `o.cr`); every lobe stays
    under the layer's top (`o.top`, else RC.y0 + 14: an upright phone stretches the layer's top rows up into streaks). Over the lab's
    field, hill, wall and ledge, the story's field and the roof.
  - Warm by the fight: in the story's field the driver's truck (env_crops.js `TRUCK`) faces the fight from the clearing's far side,
    its headlamps' beams across the ground (two softSpills and a softCone); in the lab, the plank fence's lantern pools on the ground
    under it (env_props.js) and the wall's gate fire runs down the wet setts of the road toward us (a softSpill).
  - The roof: the far city in the band an upright phone sees between the horizon and the parapet, each avenue a straight line of
    lamps out to the vanishing point, closing up and dimming as it goes, cross streets crowding toward the horizon, and the city's
    glow rising into the haze over it.
  - The line (env_tunnel.js): the old station every 8400 (it was 12600; every nine seconds or so at speed); a signal halfway between
    each two lamps (`SIG`, red, one in three green, a streak at speed); two heavy cables over the spring on hooks in the rings; a
    second lantern on the far rail (`LANTERNS`) and each lantern's warm pool on the wall it passes; and the lamps' light thrown up
    the wall into the vault, leaning as the vault does (`UP`, `upLight`: color-dodge toward the crystals' cyan, and a cool wash). That
    light is made into the wall's picture at every lamp and into the vault's first course (`l0`), and a dead lamp's is taken out
    again live by its inverse laid on with multiply (worked out on the sooted brick's value): drawn live it cost 3 to 8 ms a frame
    on a phone, made in it costs nothing, about 2 ms while a dead lamp is in view. The look suite holds it (the wall at the spring
    over every lit lamp half again as bright as over any dead one) and the morning's warm side (the red over the blue of the
    picture's right third against its left: -.06 and -.06 at V89, about .01 and -.08 now).
- The fine marks (since V83, the remediation list's T rows). The thin lines were measured where they land (`uiwork/look/lines.js`,
  above): each lineWidth assignment the places draw, its typical width in world units through the layer, sprites and baked bitmaps.
  Those whose typical width was half a unit or more were brought to the drawing guide's width (1.5; 1 for a highlight on a lit edge:
  a light colour or 'lighter'), their numbers scaled by what each needed (three times at the most), and a second pass took the ones
  left a little under; single hairlines under half a unit were doubled. At V83 922 of the places' 1146 assignments meet it (76 more
  are faint, 76 are hairlines, 72 texture or a caller's width; the figure tier's 201 aside). Kept as they are: faint lines (alpha under .2, tone rather
  than marks), runs of fine texture drawn in a loop (spokes, grilles, grain, mortar, stitching), widths that come in as a variable
  from the caller, and the figure tier (its own pass in V84, below). The kit's gilt
  vine and wrought scroll never go under 1. No frame's light moved more than .006 for it. World text was Alegreya SC (the prologue's is drawn by
  hand since V135: signs.md). The checkpoint's message board's letters are drawn lamp by lamp on the board's own grid, five by seven and 12
  units tall (`boardFace`: CHECK POINT, then STOP and arrows); the platform's plaque; NO ENTRY on the sealed door at 12, the station's
  direction boards at 12. Signs that are read are 12 units: the Shelf's stall names and THE FLOOR (a second line at 8), the
  stair-streets' way boards and stands (the price as well), FISH, CHOIRHOUSE, FREE MENDING (the Mendery's hanging sign moved clear),
  the WATER TOLL board and its price (the board lighter and its paint darker, to be read), the avenue's shop names (their fascias
  16 tall), the hotel's canopy, the square's name plate (flying left of its post) and the theatre's bill (THE GILDED HOUR). Bills,
  posters, chalked numbers and window lettering stay small, as texture.
  V84 (asked for) gave the fighters the same pass, held to their drawing budgets (the timing checks: him under 1.5 ms a frame and
  his suit cut to ribbons under .8 ms more, each crew member under 1.2, each weapon under .3), timed by turns against V83's build:
  the beasts and the guns by the same rules; Ilyas's head (the hair's light, the ear, the brow, the mouth), hands, boots and belt
  charge brought to the width or doubled, his trim and the lines of his jacket, sleeves and cuffs a quarter wider and the dagger's
  ink half again (the full width put him over budget); the tears' rims, the scar's tissue, the coat's ribbons' seams, the vine where
  the band crosses it and the sleeve's torn edge keep theirs (a torn piece of cloth is drawn in an offscreen layer with round joins,
  where a wider line costs most). The weapons (sk_armsui.js): a part's ink line keeps its .9 (doubled it cost .15 ms a weapon), the
  rim .83 (.55), a tube's light line .6 at the least, the others widened, the busiest half again. The figure kit's folds (sk_figui.js:
  every other fighter's creases) are half again as wide. A width given in pixels (`.9/k`, one pixel close up) keeps that form, both
  its numbers scaled. 74 of the fighters' 177 assignments meet the rule (19 before; Ilyas 11 of 42); the rest are wider but under
  it, hairlines doubled (the guns' engraving, the weapons' fine edges, the beasts' glints) and fine texture. The spells (fx_elven.js)
  are light, not marks, and stay.
- Time a painter on a phone's screen by drawing the same moment over and over with a part left out by turns (as the V72 dream was
  timed): one run against another on this machine differs by 2 ms or more.
- What a pass over the whole frame costs is its pixels times its blend, and in a CPU canvas it is dear: on a phone's 1.2 million
  pixels here (Oct 28) one picture laid over all of it costs about 4 to 5 ms whatever the blend, soft-light 8, overlay 5, a pattern
  scaled up 9 (unscaled 4), a gradient fill 3.5, a solid fill under 1. The V73 fall's first camera pass cost 35 ms there (two screens,
  a soft-light grade and a scaled overlay grain) and was cut to 6. Lay the bloom and the streaks over in one picture, darken in bands
  where the dark is, paint into the still pieces what does not move (the Pit's haze and window glow went into its tiles: 13 ms to 3.5),
  and cull what spans the world to what the screen shows. To time a part, leave it out with a switch for the while (taken out again
  after) and time it paired, each round against all of it just before, the median of the differences (single runs here wander by
  4 ms); `node uiwork/fall48/pagesab.js w h dpr <secs,...> <pageA> <pageB> [full|lite|off]` times two builds by turns.
- In headless Chromium the canvas is rastered on the CPU when it is drawn, so a profile puts most of a frame in `restore`/`drawImage`
  (FXL's `put`); time a painter's own work with performance.now() round it (as `JK.ms` does) rather than from that profile.
- In a log line (`.lg-l`, a flex row with a gap), a list of names joined with ", " and " and " opens a gap before each comma: put
  the whole list in one span (V95's "Guard A, Guard B and Guard C fight in the Order drill").
- A weapon's point under the floor lifts the man who holds it: the floor pushes the point up and the point pushes him. Standing
  easy with the weapon hanging at 1.25 rad, a spear (92 units, from a hand about 70 up) rode Iyla's and Amri's hips some 8% of
  a leg too high, and an axe did it to a field hand; nobody noticed while everyone stood on bent knees. A stand now raises a long
  weapon until its point clears the floor (`easyArm`, Nov 9). A pose that hangs a weapon from a hand should check its length
  against the hand's height. And in a row of figures, a weapon reaches the next one: the line-up stands them 190 units apart.
- A canvas that is drawn on and then drawn from is copied whole each time (the layers test's soft props, Nov 14: one small sheet
  shared by twelve things made twelve copies of a sheet nearly the screen's size, and the game's painting of a frame went from 10
  ms to over 40 here). A thing drawn that way keeps a small canvas of its own, written once a frame; a still picture drawn
  smaller than half its size comes from a small copy made once.
- A place's light is added over its whole still picture and lifts every dark in it (the yard, Nov 13: a black tyre on the wall
  came out at the wall's own value, and a barrel against the shed could not be seen). What must keep its darks is laid again over
  the light, drawn after it, or made a piece (the drawing's rule 10).
- A light in Phaser multiplies what it falls on: it cannot make a pool on black ground, and a pale thing in a pool goes to white
  (the layers test's lamps, Nov 14). The picture under such lights is painted without its own lamplight, what is lit from within
  is turned away from them, and a lamp's own halo is painted fainter by what the lamp will multiply it (the look's rule 12).
- What a place's `live()` leaves set on the context is part of the picture: the game calls it bare (`drawFloor`,
  sk_scene_glue.js) and draws on with the line and fill colours it left. A `save()` and `restore()` put round a part of it for
  some new purpose changes what follows, with no picture needing to be off for it yet (V119's first cut did this in the field
  and on the road, for a band's view; only the view is put back now, with `setTransform`). The same for the order of a
  painter's statements. A painter opened for the layers keeps its flat path statement for statement.
- What a kill looks like is not what its name says: film it before changing its blood (uiwork/gore/kill.js). V120's films found a
  beheading with no head in it (the cast's look skipped a severed head; Kael's drew it) and a blade through a body drawn in front
  of the body. Keep the films of the last version under a name of their own: a second round of filming under the same name
  wrote over V119's.
- A drawing's working point is the frame's (since V122: `FramePts`, sk_figui.js). A cache filled while a frame is drawn (a shape
  worked out the first time it is asked for, a bake) keeps frame points unless its maker runs inside `FramePts.kept(fn)`: the
  beasts' heads came out wrong in every frame of the Deep Station until theirs did, and the cast skin's bake read its geometry a frame
  late. `node uiwork/engine/stale.js` names the reader and the maker.
- A page element that should show before the game runs: look at it in the page with its scripts taken out. The stage hides all it
  holds but its canvas until the HUD's mode is set, and the loading card was in the page, on top, and invisible; the browser's
  first-contentful-paint (which sk_boot_page.js sets against the first script's start) said so, where a rectangle and
  elementFromPoint had not.
- A root of a quantity that ends at nothing can be no number at the end itself: `Math.pow(1-(t-.84)/.16,1.05)` at t=1 is the root
  of -2e-16. A canvas path drops a point that is no number and says nothing (V122's six blades). The drawfree suite looks at
  every number handed to a path or a canvas now.
- A panel over the game is not modal because it covers it. V122's Options panel covered the stage and the keys went past it to
  the fight: every key listener in the page is on the document or the window, not on what is covered. Take the keys at the
  window on the way down, make the rest inert, and tell every other listener at the window (the HUD's) that the panel is open.
- With the page on its sheets (`spike/layers/layers.js`) a frame starts on one canvas and ends on another, so what is saved on `ctx`
  early in `render()` is not undone by a restore on `ctx` later. The filmed scenes' empty clip (`UnderFilm`, sk_underui.js) stayed on
  the plate that way from V131 to V133: after a film the place behind the next fight was black. Keep the context that was saved and
  restore that one. Most of the page suites run with the sheets off (`?host=0&layers=0`); threepage has one part with them on.
- A depth pass with a plain material closes the holes a shader cuts. The helicopter's door is cut out of its skin by the skin's own shader, so
  with one material over the whole machine the man in the doorway was behind a wall that was not there (V134, `roof.js`). For what is
  before what, draw the thing with its own materials and their colour turned off (`colorWrite`).
- What a figure is marked with (cuts.js) is given in its own terms, which is what the page's flat view wants. A film's lens wants them in its
  own: `seen` (film.js) turns them. Left as they were, nothing is wrong and nothing shows.
- A scene that is filmed must take its shot down when it is skipped (`ufilm(null)` in its skip). The line's, the deep station's and the trolley's
  left theirs set until V134: a film is only up while a scene plays, so the picture was right, but whatever else asks which shot is up (the
  panels' fade after `home`, sk_underui.js) was told of one long gone.
