# Under the city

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
- **The flatcar** has its near rail open at the tail, where it is boarded, so that nothing crosses his legs in the blast; its end sill is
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
- The engine's core goes up as he lands from the leap (V131, `S.booms`), in the painted picture too.
- **Its check** is in `threepage`: every picture asked for is drawn, everyone is where he was painted, his soles stay on the deck.

- Under the city (since V105, asked for: goblins chasing the train on a pump trolley, Ilyas throwing one into its lever and the cart
  flipping; the line crossing a flooded cistern on a chewed trestle that goes down a section at a time right behind the flatcar; the
  goblins cutting the brakes, the train smashing through the buffer stop into Ixet's camp, Ilyas leaping clear at the last second):
  sk_under.js and sk_underui.js. The flatcar's tail is in the line's picture now (`LINE_REAR`: the tunnel painter's deck ends there,
  with the end beam's buffers, the coupling and a red tail lamp; behind it the line's bed at `LINE_RT` with its sleepers and the car's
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
  whipping and blowing its air out, `brakeGear`), and the train running on into the dark. The deep station's opening is `deepCrash`:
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
