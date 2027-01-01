# The opening: the ride at sundown

**The ride, filmed in the round (since V132; spike/three/dusk.js, country.js).** Asked for on 26 December 2026: "a cinematic opening sequence of
illyas on his bike driving through the country with a dust trail behind him as the sun sets", in place of the scene where he sat his bike on the
rise and talked. The stage is still `sundown` (no number, no title: Begin plays it), on to the Field. 34 seconds; it can be skipped at any moment.
- **Who says what.** `DUSK` (sk_story.js) is the list of shots in order: a name, how long it is up, how near his engine is heard in it (`B.near`).
  The script cues each (`ufilm`), and speaks his lines over them, keeping the film's time whoever is watching (`speak`, `timed`). A name is a
  function in `SHOTS` (dusk.js): where on the road he is at a moment (`go`), and where the lens is, the hour, the sun, the air. In order:
  `sun` down a long lens, the title over it; `by` past the lens in the grass; `side` beside him; `wheel` behind the back wheel; `air` the
  whole country; `face`, where he looks back at the sun; `crest`, both wheels off the ground across the sun, time held; `city`.
- **Where he is comes from the shot's clock, not the game's bike.** The game has him mounted and out of the side-on picture (`bikePlace`); his own
  drawing poses him, and `rider` stands him on the road, turned, tipped and leaned the way it goes. So a shot can be put anywhere on the road, and
  he goes smoothly at any rate of pictures. Over the crest his height is a thrown thing's (`over`, `UP` to `DOWN`).
- **He gives with the road** (`gives`, V158): down before the crest, up on the pegs in the air, driven down into the saddle as it lands. The wind in his hair and coat is life.js's (figures-3d.md).
- **The road and the land** (country.js) are a few waves summed, the same in the code and in the shaders (`roadZ`, `roadY`, `landY`; `LAND`): change
  one and change the other. x runs to the city, z to his right, 70 units a metre. The fields are chosen by `field`; posts, poles, wires, farms
  and trees are made once; the grass is some thousands of tufts that keep round the lens (`tufts`; none nearer it than `clear`).
- **One light.** `sun` in a shot is [how far round from straight behind him, how high, how wide], set for the picture as a cameraman would wait for
  it (`behind`); `hour` runs 0 to 1 over the ride and sets the sky (`HOURS`), the light and the city's windows. What stands throws a shadow, and
  so does he.
- **What it is made of** (V144, picture-places.md, The filmed places): a photographed evening for the sky, turned about over the sun and faded into itself behind (`skyP`); the fields', verge's and road's own tiles, with a finer lay of each close to;
  the trees, and the grass and wheat as cards in place of the blades (`cards`). With them in, the hours have colours of their own (`HOURSP`) and the light is lower. The verge is kept low enough to see his wheels.
- **The dust** is not kept: puff n hangs over the place where he threw it up, and how old it is is how far he has gone since (`DV`). What is
  between him and the lens is drawn over him (`dustOver`). None where he is off the ground, more where he lands.
- **His wheels** go round twelve times a second, which no picture shows, so they are drawn at a part of it (`TURN`), with the vanes drawn out into
  strokes and the road's dust caked on the tyres (bike.js, `running`). He asked for it: the wheels had stood still.
- **The sand** (`S.story.sand`) blows by, and the fields go to sand, for a second as he talks about the wire. It is meant to be missed the first
  time (story-scenes.md).
- **The page's own dark corners** (spike/phaser/host.js) are drawn back to a fifth while it is up (`PHOST.corners`, sk_underui.js), and the
  scene's dark edges are off (`sceneFinish`): they took the sky away. Judge its colours on the published page, not on test_page.html: the page's
  glow burns out a bright sky that the test page shows whole (`grade` in `sun`).
- **What it costs.** On this machine's software GL a picture of it is 1.3 to 2.3 times one of the train's: most of it the grass, the dust and
  the ground. On a slow phone the place is drawn less fine (`film.fine`). No phone's frame time has been read.
- **Without the 3D** (no WebGL, the classic look, the 3D figures off) the painted road is seen (story-scenes.md): the sky and the title, him going
  through, the sun going down while he speaks, and his tail light on its way to the city. The script is the same.
- **Its checks** are in `filmpage` ("the opening": every shot drawn, the wheels turning, the words on the screen, skipped from three shots, the
  same painted), `lookpage` (the painted one, his lines, the sand) and `soundpage` (the engine). The look review shoots the painted one.
