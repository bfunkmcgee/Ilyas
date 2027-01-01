# The Tower Road

**The bend and the leap are filmed in the round (since V154; spike/three/leap.js its shots, skyway.js the road, oldtown.js what lies under it).** Asked for on
31 December 2026: "make the curved highway road 3d as well as the parking ramp the riders jump off from and use a cinematic camera to show Ilyas coming around the curve and
then follow the riders as they ramp from the parking garage onto the roadway"; then, sketch by sketch: more to see in the city under the road, a road that starts high
and swoops down through the curve, the opening from the side out over the town, and in place of the cut from the explosion, a move of the camera round it that runs on into the fight's own
view. He passed the fifth sketch. It is about eighteen and a half seconds, between the ride under the viaduct (scene-ride.md) and the fight, and can be skipped at any moment.
- **When things happen** is one table, `SKY` (sk_highway.js), in the game's seconds from `S.story.sky`: each shot's start and length, `over` (the first of the three leaves the garage's
  ramp), `dodge` (the last of them is over Ilyas's head), `home` and `sit` (the way back to the page). `skyRide` runs it: who sits how, the slow time, the sounds. The film works out
  where everyone is from the time since `S.story.sky`; the game itself keeps them all in the fight's places.
- **The shots**: `high` (out over the old town, their lamps coming along the road up there), `sweep` (down the drop and through the bend with him), `lean` (beside him, the leader ahead), `climb`
  (up the garage's ramp with the three and across the gap), `stray` (the fourth, too high, over Ilyas), `round` (into the wall), `home`.
- **The fourth man is thrown off his bike** (V156; he threw both arms up before, which he found "silly and comical and unnatural"). `OFF` and `thrown`, leap.js: up on his pegs he sees the wall and
  hauls back on the bars; the front of the bike drops out from under him and he goes up off it, his legs trailing; his left hand is torn off, he swings round the right, and that goes too; he curls up,
  his arms round his head. He is held in the round (hold.js) by keys in the bike's own frame, and the bike flies on without him (`LONE`), its front wheel flopping over. Until he lets go he leans with
  the bike, or his hand comes short of its grip. Painted (`strayLeap`, sk_ride.js) he hauls back on the bars and ducks behind his arm.
- **The last move is one take.** As the fourth hits the wall time all but stops (`ROUND`: a fiftieth of its pace), and the lens goes round him and the fire and through it. Inside the
  flames the place changes from the bend to the straight (`swap`), which nobody sees. Which of the two is up is told by the time as it is lived, `S.slowR.t`, since the game's own hardly moves
  then. A skip lets go of slow time at once (`cutSkip`, sk_story.js): it is taken at the game's next step, which there is half a second off.
- **The road** (skyway.js, `way(s, u, y)`: along it, across it, over it) is straight, then a bend of radius 3300, then the garage. It starts `HIGH` over the bend's foot under the
  flyover and comes down over `DROP` (`fall`, `grade`); level again before the garage. Its wet mirrors: the mirror takes a sloping floor (`Q.floor`, place.js: the plane it lies in), which no other
  place gives it, and where the road leaves that plane the mirror gives way to the sky's own light.
- **The old town** (oldtown.js) is the drowned plain of the second skyline picture (docs/art/README.md): canals (`REACH`), a tram over a stone bridge (`SPAN`), two churches (`HOLY`), ferries with their
  lamps in the water, a night market, yards, smoke. They stand where the lens looks: move a shot and look at the town again. It is made in three parts, one a picture, before it is seen.
- **The join.** `home` ends on the page's own view of the straight: what is behind the road comes in to the page's picture of it on its wall, by the same share of the distance all the way (as the
  Checkpoint's does), and the light the page lays on the fight there (`EnvLook.S.highway.set`) comes on as it does (`lay`, skyway.js). The last of the film and the first of the page differ by 14
  of 255, most of it the riders' lamps; without that light it was 25, and seen.
- **One script, filmed or painted** (rules.md). Without the 3D `paintRide` plays the painted ramp told of below, then lets the road run at 3.4 times its pace until the film's time is up. Either way the
  ride asks dice of its own (`SimDice.sub`, `RIDE_DICE`) and `hwyStand` leaves everyone where the fight has him: it is the same fight after, to a hundredth of a unit.
- What the road hides is drawn after it and without holes in it (`mo`, skyway.js), or a phone draws the town twice over. Here (no card) the dearest shot is `lean`, 416 ms a picture; the
  Checkpoint's blast is 348.
- **Its check** is in `filmpage` ("the bend and the leap"): every shot drawn, the city standing off as `home` begins and on its wall before it ends, the join, how the fourth man comes off his bike, slow time and the dice let go of, the painted
  ramp, skipped from each of the seven shots, and the same fight after it filmed or painted. `ridepage` skips it at twelve moments.
- **Still open**: nobody has listened to it, and the time round the explosion is nearly silent; no phone has been timed. It is about twelve seconds longer than the painted ramp was.

What follows is the painted ramp, seen since V154 only where the 3D cannot be had, and the fight.

- (Since V129 what comes before the ramp, the pack leader, and how the bikes lean and are smoothed are in scene-ride.md; the bikes and
  the helicopter are 3D models, figures-3d.md, and what is told here of how they are painted is the fallback's.)
- The Tower Road, `highway` (since V101, asked for: after the avenue's riders, a highway that curves toward the camera, more riders
  jumping their bikes off a parking garage onto it, a straight where he rides west with a truck ahead and a man throwing exploding
  drums off it, and after two riders down the man in white's helicopter taking out the truck and the rest):
  sk_highway.js (the game) and sk_highwayui.js (the page), envx/env_highway.js (the place) and envx/veh_truck.js (`TruckLook`). A
  stage of its own with no card, number or title (`part:'chase'`: the chapters do not list it, and `stageTitle` in sk_story.js gives
  its banner, the HUD's drawer and the saves the Avenue's name), between the chase and the checkpoint. The ramp: `RAMP`, a curve in
  the picture (x, y on the floor's line) from under the interchange's flyover high on the right, down toward the camera and round
  onto our two far lanes heading west (since V110, its foot's middle at depth 171; it came down into the middle lane); `hwyFloor(s,
  off)` turns a point of it into the floor's x and depth, how big a thing there is
  drawn for its distance (`hwyK`: whole on our own lanes, out to depth 236, a third far up the ramp) and its heading as the looks
  turn a figure (`yaw`, from `hwyYaw`: 0 the profile heading west, the way the riders face, -π/2 the front to the camera, -π
  heading east). The bikes on the ramp carry those (`B.vk`, `B.vyaw`), and the page draws each bike and its rider about the point
  where it meets the road with them (sk_highwayui.js wraps `drawFighterItem`, `drawVehicle` and `drawVehShadow`; the light's
  sprites come out the same, as the scaled drawing stays inside the man's box), turned the way he heads (since V102, asked for:
  V101 drew a bike coming at the camera as its profile squeezed narrow). The rider is turned by his own look (`f._yaw`, with
  `_headYaw`; his hands out on the grips, his elbows between, his knees round the tank and his feet on the pegs: `hwyRiderTurn`
  sets the looks' lateral spreads, `_latArm`, `_latElbow`, `_latKnee`, `_latFoot`, and `_apart`, his hands each on its own grip;
  CastLook takes them as KaelLook does since V102, and the riders' open helmet has its turned shape, `HAT3.helmet`). The bike
  is drawn in the round (`hwyBikeParts`, the parts of each kind in `HWY_BK`, in the bike's own frame with `l` across it, turned
  about the rider's middle by `FigKit.view` as his look turns him): tyres as their two sides and the tread between, the fork's
  legs, the lamp's shell and lens (lit, its flare as it faces the camera), the bars out to the grips, the mirrors, the tank,
  seat, tail and side panels as rounded masses, the engine's case, barrel and head as blocks, the exhaust, the mudguards. Each
  part lies at its depth toward the viewer: those behind the rider (and the rear wheel, the seat and the tail always) are drawn
  at the bike's place in the draw list before him, the rest after him with him (in his sprite); he lies at his middle, further
  forward as the bike turns from the camera (seen square on the tank is in front of him, from three quarters his near knee is in
  front of it), and the engine is behind him from three quarters (his near leg over it) and in front square on (over the coat
  that hangs between his shins). Near a profile (`HWY_TURN`: within .7 of it) the bike is its side drawing squeezed by the turn,
  and its rider his profile squeezed with it (turned there, the pack at the ramp's foot stood wider round Ilyas and hid a third of
  what showed of him, the look review's rule 8 on a phone, and drew 2.6 ms dearer); out to .95 the side drawing is laid at a share
  over the round one (straight down: its own overlaps show for the moment it takes) and the rider turns by the share the round one
  has come in, the rest of his turn a squeeze, so he comes out of his profile without a jump (round from the profile heading east
  he turns at once: that is in the air off the garage). Its shadow and its lamp's light on the road are laid along its heading
  (`hwyShadowT`). Hidden riders' bikes are not drawn at all
  (the deck's riders before they jump). `hwyRide` drives a bike along
  the ramp (`B.carry` 1, `B.spd` the road's pace for the engine's note: sfxBikes reads it), `hwyLeap` runs a rider at the garage's
  rail (`GARAGE`: its top deck, each rider's moment and where he comes down, three since V129; `JUMP_OF`, which of them each takes, the leader none: the one
  whose place is ahead of Kael's jumps first), through it (`S.hwy.broke`: the gaps the page tears in the rail) and across onto the
  ramp (`B.air`, his height over the line he flies along, which the step turns into the bike's `gy` and his body's height), and
  rides on down it at an even pace, his run, his flight and his landing one path with no change of pace between them (since V129). `hwyMerge` brings everyone off the bend into the fight's places while the road takes up its pace
  (`S.scrollV` from 0 to -1050: the road goes by to the right, and `roadGone` in sk_story.js sends what it takes off that side), in
  one move since V110 (asked for: the bikes came almost to a stop at the foot before the road took up its pace, those still on the
  bend cut across it to their places, and the camera turned to the road's framing after): Kael's own pace goes from what he comes off
  the bend at to the road's while in the picture he eases from his pace to still at his place, the road's pace in the picture is
  what is left over (so it comes up from nothing), and the others ride on down the rest of the ramp and along an S in the lanes to
  where their places will be once the road is at its pace, how far along it each is a cubic in time from his own pace to the road's.
  `hwyRoad` puts them there at once (the skip). `S.hwy.phase`: ramp, merge, road; `S.hwy.persp` while the ramp's scale holds. The
  camera down the ramp and onto the road is one move too (since V110: each shot cut to its band, the picture lurching after the
  bikes): `hwyGlide` takes a shot over from the one before it (where it looks, how wide, how fast it follows, and the band it keeps,
  `C.from` and `C.blend`, which sk_pitui.js's `camTarget` blends between), and from the bend the shots ride with Kael (`hwyRideX`,
  `HWY_RIDE`: held where the shot has it until he comes out of the bend, then a little ahead of him, rounded from the one to the
  other), the road's shot coming in over the merge as he comes to his place; they snap to that (rate 0), so he moves only one way
  across the screen from the bend to his place.
  The truck (`truckNew`, `TRUCK`, T.x its tail, the bed `truckBed`) runs at the road's pace (T.vx moves it in the picture and the
  man on its bed with it: `truckShift`, `f.onTruck` standing him on the bed); its drums (`T.drums`, the tail's first) are thrown
  between the fight's turns: `startTurn` is wrapped so a turn starts only when the road allows it: every few turns (`sv.drumAt`, by
  the dice) the drum scene (`hwyDrum`: the man heaves one onto his shoulder and throws it; `throwDrum` puts it in `S.drums`, which
  falls, bounces once, rolls back with the road and goes up `after` seconds after it lands, a blast that spares the riders), and the
  dice settle as it leaves his hands whether it goes up on Kael (12 to 20), close by (5 to 9) or clear. Once two riders are down
  (`sv.kills`, counted on `V11.kill`) the helicopter scene (`hwyHeli`): the family's helicopter in from behind over the road
  (`HWY_HELI`), the man in white in its door at a Sunfall (since V129, asked for: "reconsider the concept of the door mounted
  machine gun"): the lore's Veskar beam-lance, made against armour, with "a two-shot conscience" (Veil_lore VII.4.3), fed from the
  helicopter's own cells. One hand on its handle, the other behind his back (`hwyGunArm`). `HWY_GUN` is its pivot and length, `S.lance`
  its light (mode 'sight', a thread that shows where it is laid, or 'fire'; `to`, where it ends; `scar`, what it leaves on the road),
  `lanceRun` a stroke along a line, `LANCE` how long the cells take to come back. The scene is its two shots: one stroke along the road
  through every rider still up, its light out as it comes to Kael and on again past him; then the wait while the cells come back, its
  sight laid on his chest (he says his line then: "The family’s helicopter. I know every face they keep. Not his.", V108's words, not
  voiced); then the sight goes off him and the second shot runs along the truck through its drums, which leaves it a burning
  wreck that slews off and falls behind (`T.ctl` 'wreck'), the drum man thrown. The helicopter's cells drain with each shot (`H.drain`).
  He leaves with it: outside the picture he is let past the stage's edge (`M.offstage`), or he hangs in the sky where the arena
  stops him (live from V101 to V128).
  The scene ends where the turn would have started; with nobody left the stage's outro (if the last riders went down
  together, the outro brings the helicopter for the truck first). The two who are not in the fight keep their poses through it
  (`hwyHands`: the fight's start sets every fighter's own guard) and stay out of the scroll camera's framing (`f.camSkip`, read by
  the road's camera in sk_storyui.js and `camBand` in sk_ui.js). The blasts fall behind the riders slowly at first, then at the
  road's pace; a fire on the road goes by with it, a fire on the truck with the truck. The place: the deck between its parapets,
  four lanes, sodium lamps on the far parapet; past it the drop to the drowned plain far below, old towns lit on black water, and the skyline with the Hallowell tower on
  the left (since V136: city.md); strips slid by S.scroll as the avenue's are. The set pieces are painted once while they can be seen and let go once the
  road has taken them (`pieces`, `drop`): the garage beyond the drop with the flyover's piers behind it and the ramp's deck (with
  the road), the flyover over both; the garage and the flyover go by at a little over half the road's pace. The garage's parapet
  and rail are drawn among the riders (`front`, an item at the deck's depth: in front of those still on the deck, behind those in
  the air). The ramp's markings lie still on it, as the road's do (since V107, asked for: its lane line's dashes streamed down it at a
  pace of their own, `rampLive`, and took another pattern at the merge): down its middle a dash every 120 of the world and 54 long,
  shorter with the distance by its k. The ramp is built as the highway is (since V110, asked for: more detail and more structural
  sense; it was a ribbon of road with a low parapet, nothing under it, its outer parapet running on across the highway's lanes as a
  wall). `paintRamp`, back to front: the drop east of its foot, its piers (a bent of two columns under its edges every 170 of its
  length, set from s .4, the one round its bend whose outer column shows past its outer edge over the barrier; the deck hides the
  rest, as it would from above), its slab's edges, the gore, the deck (with its wheel tracks, its lamps' pools and its joints between
  the bents), its parapets (as high as the far parapet and shaded and jointed as it is, with coping, rail, posts and reflectors), the
  highway's barrier with the impact cushion at the gore's nose and two lamps, the ramp's lamps on its outer parapet. Its two lanes
  run on as the highway's third and fourth: its edge lines (`RE` 69 across) come onto the lane line at 114 and the far edge line at
  228, its middle line goes over onto the lane line at 176, its dashes are measured from its foot so they fall on the road's (`L0`),
  and its own paint gives way to the road's over its last stretch (`S_FADE` .9 to `S_HI` 1). Its parapets (`RW` 79) stand at the
  deck's edges: the inner one at its foot on the far parapet's line, where the far parapet ends (`XF`: its band is cut there while
  the ramp is in the picture, its lamps and their light `LAMP_ON` 30 past it, the one at the foot standing on the inner parapet's
  start: without it his outline at the foot read under two thirds on a phone) and the inner one takes it over and climbs away with
  it; the outer one
  from the gore's nose (`S_NOSE`, where its edge has come `GAP` 26 clear of the lane line at 114) up. East of its foot the highway is
  its two near lanes behind a barrier at depth `HB` 118 (its face as the far parapet's), the drop beyond it, the gore between it
  and the ramp paved and chevroned. The ramp's top runs under the flyover, and while the stage runs the flyover is put down among
  the riders (`flyFront`, sk_highwayui.js's `envItems`, at `FLY_D`; the place leaves it out of its own layer then) so that it
  hides a rider still under it (since V111, asked for: drawn behind every rider, Kael at the ramp's top crossed its face as though
  riding over it). Its underside clears the ramp by about a rider's height there (`FLY.clear` 40), so he comes out from under its
  fascia wheels first, never all at once; he starts just short of the ramp's top (`HWY_S0`), hidden.
  Its cost (since V101's first look review, where the ramp's foot on a phone came in at 117% of the fall's dearest frame): what is
  hidden is not put down. The sky and the city stop where the band in front of them hides them (`HIDE`) and are put down only either
  side of the garage below its roof (`behind`); the far parapet's band is the parapet alone and each lamp a sprite of its own put
  down where it stands (`POST`; the band's lamp at its left end had lost its head, now whole); a set piece is put down only where
  it holds anything, 32 of its rows at a time (`spansOf`, read once when it is made); the garage's parapet is a sprite made again
  when a rider tears a gap in it (`front`); at full speed the near parapet and its smear are one band (`ghostOf`). By turns against
  the build before, the ramp's foot on a phone drew in 3 to 7 ms less in three runs (over thirty turns its lower quartile 43.7 to
  40.8 ms), the picture the same but for the lamps' edges (a sub-pixel) and that lamp's head. Most of what is left is the riders: five bikes, their riders and their lamps' beams.
  V102's turned bikes and riders drew 6.7 ms dearer than V101's there at first (by turns, the fade's band then .5 to .9 and every
  part with a clip of its own); the side drawing laid straight down at its share, flat fills for the tail, seat and panels, the
  rims without a clip, the band moved out to .7 and the riders near a profile in their profile brought it to 2.2 ms (fifteen turns
  each against V101's build; the drums' frame, f4, the same to a few tenths).
