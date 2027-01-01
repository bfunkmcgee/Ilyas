# Under the city

**The train itself (since V140; spike/three/train.js, envx/veh_train.js).** Asked for on 28 December 2026: "the platform train looks way too much like a toy choo
choo, can we redesign it to fit the lore and its location in the world". Until then it was a small steam engine's shape: a round lamp, a red beam, a cowcatcher, a cab.
- **What it is.** A closed hull of black lacquer and glass cut to the bore (100 wide, 240 high) and filling it as a piston does. No boiler, chimney, dome or cab, and
  no round lamp: anything that gives it a face makes a toy of it again. Nobody drives it, so nobody is aboard when the brakes are cut.
- **The nose** is a chisel, two planes of dark glass that meet in a gold edge (`KEEL`: how far back it has leaned at a height). Round it, where the planes meet the
  hull, runs Hallowell's ring of light (docs/art/README.md), here an arch, since the bore is one (`arch`). It is the lamp and what drives it: a ring, so its light
  is a string of small glows and never one white disc (`head`, smoke.js; `round` leaves out what the hull hides).
- **The flanks** carry green glass organ pipes: the city's trams run on sound. Their mouths are lit slots. **The back** is what a rider sees: Hallowell's plate
  with a lit H bolted over the Sareths' roundel, as on the stations' walls. The line was theirs (signs.md).
- **The measures are written twice**, in train.js and veh_train.js: change both. The game's own (`TRAIN`, sk_story.js) did not move: the engine is 236 long.

**The deck is one length everywhere (since V140).** Asked for the same day: "make sure the long platform is apparent at both stations, otherwise it looks like in motion
the train gets long but when it stops the platform is short". On the line it is 944 long (`LINE_REAR` to 914); at the stations it was one car of 300. Now it is three
cars at both (`TRAIN_CARS`, sk_story.js; `DIM.n`, train.js), 932 long, coupled close with a plate over each coupling, and the line's deck shows the same two plates.
- He boards the last car; the engine is at the far end (`PLATFORM_NOSE`). In a wreck only the first car jumps its rails.
- The solid stations are as long as that needs (`PITS`, `ENDS`, `SPAN`, station.js): at the lantern the whole train stands in the pit; at the tower the pit runs back
  438 further than the painted one, to the bore she came out of. The game's own marks there (`LAYOUT.MAIN`) did not move, so the scene's timing is as it was.
- The painted lantern has no room for the engine: her cars run on out of the picture to the right (`pitClip`). The painted tower shows the first car, back to its bore.
- The gold line along the deck's edges is lit, so that her length is seen in the dark. `filmpage` holds the length.

**Hallowell's gun crates (since V140; `CRATE`, `CARGO`, `crateSheet`, `cargo`, envx/env_props.js; spike/three/crates.js).** Asked for the same day. The lore has his pistols
"stolen" into the underlevels in bulk; this line is how they got there. One sheet of painted faces, stencilled by `EnvSigns`, serves the painter and the solid places
(`HOST`: where the sheet lies on a place's atlas). `CARGO` is what is lashed down the far side of the first two cars, the same at both stations and in the fight on the
line: 14 deep at the far rail, clear of where a man can stand but for his last step (`DEP_MAX`). More stand on the lantern's platform (`guns`, one open with its pistols
in straw), the goblins have had some (`loot`) and built others into the barricade. The red LOST IN TRANSIT on some is this version's own invention; he was told so and passed the whole.

**The train in the round (since V131; spike/three/reel.js, station.js, line.js, train.js, place.js, smoke.js, walk.js, stand.js).** Asked for on
25 December 2026: "the train platform 3d" and "the action sequences in it more cinematic". Where there is WebGL and the 3D figures are on, every
cut scene of the Platform, the Line and the Deep Station is filmed by a camera that stands in the place. The side-on picture (below) still runs
under it, and is what is seen without it, with the classic look, or with the 3D figures off.
- **Who says what.** sk_under.js cues each picture, `ufilm(name, dur)` (`UFILM.view`: its name, since when, how long); sk_underui.js
  (`UnderFilm`) lays it over the page. A name is a function in `SHOTS` (reel.js, by place): from how long it has been up it gives where the
  camera is, what stands, the light, the lens. A stage's start takes the last shot down (`cutStart`), so a skipped scene leaves none up.
- **What is filmed is what happens.** Everyone is posed by his own drawing and then stood in the room (`cast`), the trolley, the trestle's
  falling sections, the engine, the sparks, the dust and the fires are the game's own lists. The world is the game's: x its x, y up from
  the platform, z minus the depth. The cues slow time here and there (`S.slowT`); that is the game's, the same painted or not.
- **How he walks in it** (walk.js). The game walks a man for a picture from the side: turned a little to the viewer, his feet a hand off
  the floor. Filmed from in front his feet slid and ran into the deck (he found it, 25 December). `stride` walks the same steps
  (`F.steps`) in the round, Ilyas only: he faces the way he goes, a foot that is down stays where it came down (heel, flat, off its toe), one
  that swings clears the floor, his hips ride as high as his legs let them, and he squares up a foot at a time as he stops. Only what is
  drawn is moved. A shot that has him walk needs nothing of its own for this.
- **The last flatcar** has its near rail open at the tail, where it is boarded, so that nothing crosses his legs in the blast; its end sill is
  flush with the deck, since he walks over it.
- **The wrecked station behind the fight with Ixet** (stand.js) is the same solid place, seen square on as the game sees everything and
  painted once into the page's still layer; the painter's lamps, drips and dust move over it. That one picture is a long frame as the
  fight opens. The tunnel behind the fight on the Line is still the painted one.
- **A film ends on the fight's own view (since V134; home.js, page.js, `filmHome` in sk_story.js).** Asked for on 27 December 2026: "I love the seamless transition back into the
  gameplay, any of the other cutscenes should do that as well where it makes sense to". A last shot, `home` (`HOME_T`, 1.7 s), goes from down among them up and back until the
  lens sees as the page does: the place is the page's painting laid back on its walls (`Page`), everyone where the game has him, and at the end drawn front on as the page
  has them (`lean`). The panels fade in over it (`data-home` on `#wrap`, sk_underui.js, by the game's clock). The line's opening, the trolley, the deep station's opening
  and the lobby's end so. The station behind the fight with Ixet is solid already, so there `home` films that one (`settled`, stand.js). The sundown ride and the fall do not:
  the one ends in the next place's dark, the other on a card. A scene's skip must take the shot down (`ufilm(null)`).
- **What the stations, the line and the train are made of** is photographed since V144 (picture-places.md, The filmed places). The solid station behind the fight with Ixet takes its own light with the pictures in (`lookOf`, stand.js).
- The engine's core goes up as he lands from the leap (V131, `S.booms`), in the painted picture too.
- **Its check** is in `filmpage`: every picture asked for is drawn, everyone is where he was painted, his soles stay on the deck.

- Under the city (since V105, asked for: goblins chasing the train on a pump trolley, Ilyas throwing one into its lever and the cart
  flipping; the line crossing a flooded cistern on a chewed trestle that goes down a section at a time right behind the flatcar; the
  goblins cutting the brakes, the train smashing through the buffer stop into Ixet's camp, Ilyas leaping clear at the last second):
  sk_under.js and sk_underui.js. The flatcar's tail is in the line's picture now (`LINE_REAR`: the tunnel painter's deck ends there,
  with the end beam's coupling and a red tail lamp (its buffers went in V140); behind it the line's bed at `LINE_RT` with its sleepers and the car's
  own rails, `behind`, and the dark down the line laid over it and over the trolley a little way back, `lineDark`). A body off the back
  of the car stands and lies on that bed (`f.offCar`, Fighter.gr; `f.offstage` too, so the world's edge at x 8 does not hold it) and is
  left behind at the line's speed (`f.leftBehind`). A scene's camera can look past the stage's left edge (`S.camCut.x0`: how far left
  the view's edge may go, sk_storyui.js; by default 130 left of 0). The trolley is the line's set piece (`trolley`, due once the fight
  is five turns in and a goblin on the deck is free): `S.trolley` comes up out of the dark (`come`) and holds just off the tail
  (`chase`, `trolleyHold`); its crew are drawn goblins, Fighter objects not in S.F, posed each step from the cart and its walking beam
  (`gobPose`, the game's ik for knees and elbows; `trolleyBeam`) and drawn by the tunnel painter behind the car (`crew`, the car's deck
  and side over them); the goblin he throws is the fight's own: held in his off hand by the back of its neck, up, over his shoulder and out
  (`scruffPose`, by `G.pin`, since V137: it goes where the hand goes; filmed from his blade's side, so that the arm is seen), and then by the game's carry onto the beam's pivot, and then the cart goes over
  its front axle (`trolleyXf`: every point of it and its crew through it), its crew thrown off (`crewFling`, `flingStep`: up and over,
  down onto the bed, and away at the line's speed), and falls behind. The line's end is `lineEnd`: the brakes on for the trestle,
  `S.cistern` (x0 to x1 along the line, the screen's x plus S.scroll) where the tunnel painter leaves its wall, vault, bed and the road
  beside out (`cisSpan`, `cisPath`) and draws the flooded hall instead (`cisBack`: the water at `WY`, a row of piers with a lamp on one
  here and there and its streak in the water, the street's light in gold shafts from the drains' gratings, `shafts`, mist, the hall's
  near wall's face) and the trestle (`trestle`: a bent of three posts every `CIS.sec` with its braces, gnawed low, the stringers,
  sleepers and rails); behind the tail each section goes down once the car is off it (`falls[k]`, the game's: when), and its timbers
  float where it went in. Then the goblin at the brake hose at the near side's bogie (`S.brakeCut`, `BRAKE`, a drawn goblin; he goes
  down on a knee at the edge to look over it, `edgeLook`; the tunnel painter draws the train pipe, the hose and its cylinder, cut,
  whipping and blowing its air out, `brakeGear`; in the round its two ends thrash as well, line.js, and since V158 the goblin is
  jerked back as it parts and then kicks himself clear, over backward with his arms and legs out), and the train running on into the dark. The deep station's opening is `deepCrash`:
  the train's light growing in the left bore (`S.boreLight`, the station painter's `boreLight`), then the train out of it at `DEEP_RUN`
  with him on the flatcar's front (`DEEP_FRONT`); in slow time he leaps off over the pit's edge onto the platform (`leapOff`, the
  vault's poses) and the engine goes through the buffer stop (`BUF`) into the camp (`trainCrash`, `S.wreck`): it ploughs on `BUF.stop`
  and rears up on its trailing wheel (`T.tilt`; the car off its rails, `T.carTilt` and `T.carDrop`: the train painter turns its parts by
  them and steams, `wreckFx`), its lamp and core going in fits; Ixet comes out of the smoke and the goblins drop in. The station painter
  draws the end of the line at the tower's end (`campLive`: the buffer stop, the barricade of junk, the hides on poles across the depot
  bore's mouth, Ixet's seat of sleepers, the fire in its drum; thrown about once `S.wreck` is set) and the pieces thrown out in front of
  the engine (`wreckItem`, by depth). The look tools can shoot a moment of a closing scene (`'o6'`: seconds from its start) and of the
  first scene played in a fight, a set piece's (`'c3'`), places.js and lines.js: the line's trolley, trestle and brakes (`line_c3.7`,
  `line_o8`, `line_o14`) and the crash (`deep_x4.6`). In the shaft (V104's) the fireball's light ahead of it goes on past the car's roof down the walls
  either side of the car, and the dark fire over it warms into its front: at V104's review each ended in a straight line.
