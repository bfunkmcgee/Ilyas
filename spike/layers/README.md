# Layers test

Built as a test; since V118 a part of the game's published page, with its switches under Options (Depth, Lamplight;
`options.js`). It answers one question: what does Phaser add once the game hands it the picture in layers, and not
as one finished picture?

The published page (since V116) paints the whole frame on the game's 2D canvas and Phaser shows that canvas with a glow and a grade
over it. Phaser cannot put anything between the figures and what is behind them, because it never sees them apart. Here it does.

## What it does

The same painters, in the same order, paint the frame onto three sheets:

| Sheet | What is on it |
|---|---|
| the plate | the place and everything laid on its floor: the scene's layer, its moving parts, the light and the shadows on the ground |
| the stage | everyone and everything that stands on the floor, far to near: the figures and the place's pieces |
| the top | what goes over them: the air in front, the sparks, the dark at the edges, the words, the bars, the labels |

The game's painters all draw through one variable, `ctx`, and the game itself points it at another canvas when it draws a fighter
into his sprite (sk_lightui.js). The sheets are changed the same way, at two places in `render()`: where it gathers what stands on
the floor (`envItems`), and at the first thing it draws once they are down (`FXL.front`, `FXL.grade` or `drawFx`). The top sheet is
the game's own canvas, so whatever is drawn outside `render()` lands where it always did. No file of the game is changed.

Phaser shows the three sheets one over the other, and between them:

- **Focus.** Two more copies of the plate, one a little blurred and one a good deal, laid over it through masks that follow depth:
  nothing soft at the depth Ilyas stands at, more the further a row of the floor lies from it (the game's own projection says how
  deep a row is), the wall at the far edge of the floor as soft as the floor at its foot, and what rises beyond the wall softest.
  The focus follows him over half a second when he walks deeper or nearer. The copies are a half and a quarter the size, so the
  blurring is cheap. Set for the yard and the restaurant; other places go onto the sheets and stay sharp.
  What stands on the stage takes the focus as well, each thing by its own depth: a piece of the place (with what moves on it)
  or a man where he is walked about, far from the depth Ilyas stands at, is drawn small on a sheet of its own and set down
  enlarged, as soft as the floor at its foot. In a fight every man stays sharp.
- **Dust.** Motes in the air behind the stage and in front of it, the near ones larger and faster past the camera, and a puff where
  a foot comes down on the yard's dirt. Only in the yard. They are Phaser sprites placed by the test from a hash of each one's
  number. Phaser's own particle emitter is not used: it draws on the page's `Math.random`, which is the game's dice.
- **The finish's bloom.** The game blooms its one picture (env_look.js). On the sheets that pass finds only the top, so the bloom of
  the plate and the stage is made here the same way (the frame an eighth the size, multiplied by itself twice, at the place's
  strength) and Phaser lays it over them in the blend the game uses.

- **Parallax, in the yard.** The yard's still picture is painted back to front in bands: the far side of the Pit, the neighbours'
  shacks with the lane beyond the fence, the yard itself. Here the two far bands go on sheets of their own under the plate, and
  each has its own view of the world, worked out from the camera's:
  - going along the yard, the far side follows a fifth of the camera's move and the neighbours' shacks about seven tenths, so
    they slide past slower than the yard does;
  - pushing in, the far side grows as the 0.65th power of the push and the shacks as the 0.88th, so from the whole yard to a
    close shot the far side grows about two thirds as much as the yard and shows more of its wall;
  - the bands stand on the line where the yard's ground ends, and keep to it;
  - a band grown less shows more of itself higher up. In a view that looks high the bands are let grow until the far wall's own
    view stops where its painted wall does, so the sky comes into a shot only where the game's own picture has it. The widest
    view on an upright phone looks that high already, and has the bands as they were painted.
  What moves on the far wall (smoke, fires, windows going dark, the tram, the picture above the layer) is drawn on the far
  band's sheet, so it slides and softens with it. Each band has its own softness with the focus on. Where motion is reduced
  the bands stand still, as painted.

- **The lamps, in the yard.** The yard's lamps are Phaser's own lights (its lights manager, with the air left white): the
  door's lantern and the gate's lamp, the window, the open door at night, the fire ring, the drum fire in the lane, the shed's
  lantern, the table's, and the lamps strung along the lip in three groups. Three things take them:
  - **the stage**: the people and the pieces near a lamp are lit by it, warmer and brighter the nearer they stand;
  - **the ground and the walls**: while a lamp is lit the yard's still picture is painted without its own pools of lamplight
    (the candles keep theirs), and a map of which way each surface faces goes with the plate: the ground leaning up, the
    walls facing us, the roofs leaning back, the lit door and window turned away so that no lamp adds to them. A lamp on a
    wall then shows close round itself on the wall and as a pool on the ground before it, and the pool moves as the flame does;
  - **the pieces' shapes**: each piece the painter keeps as a small picture (a barrel, the pump, the cart, the table, the
    straw man) gets a map worked out once from its outline, flat in the middle and turned outward at the edges. A lamp to one
    side lights the near edge and leaves the far one, so a barrel reads as round.

  Where each lamp is, how far it reaches, how far it stands out of the picture and how strong it is by the hour is said by the
  yard's painter (`lampsAt`, in envx/env_yard.js since V118: it uses the painter's own places for its lamps
  and its own measures of flicker), and so is the map of the ground and the walls (`normals`). By day no lamp is lit and the
  page is as it was. The Test panel has four rows for it: Lamps (on, off), Ground (lit, or painted as the game paints it),
  Shape (on, off) and Hour (day, dusk, night: Act I's own hours, set on this page for looking).

A frame is painted flat, as published, wherever the sheets cannot be used: Phaser's view off, a place that finishes its own picture
(the fall) or streaks its light (the road at sundown), the old look, a screen that has just changed size. `LayerTest.why` says
which. Everything the test adds sits under the game's own canvas in Phaser's scene, so a fault leaves the published picture.

## Build and open

```
python3 build.py
python3 spike/layers/build_layers.py
```

That writes `spike/layers/out/layers-test.html` and `out/index.html`, wrapped for publishing: the published page with the two
tests' panels after it (every switch, the hour, what a frame costs). Until V118 this build opened the yard's painter in its copy
of the page by 21 patches of its text; they are in the sources now (envx/env_yard.js, "THE LAYERS"; sk_lightui.js `put`), where
without the page's `globalThis.__lyp` every line paints as it did. Since the yard's painter lays some things
over its own light (the things along the walls a second time, what grows: the V118 work on the yard), the band the yard itself
is on gets them in that order too: the light, those, then the place's key light. The page carries the motion test as
well (spike/motion: the drawn pose and its panel), and opens on its walk across the yard. Both test pages hold the game's
step-down for a slow device (`LOOK2.hold`, set by the motion panel): a test page shows what its switches say, and a slow
frame is read off the panel. It is published as a private test page
of its own, "Ilyas: layers test" (artifact 4d618786-0672-492b-89f5-519c9ad07370: index.html and the sounds the test's scenes
play), beside the game's page and the motion test's, which it does not touch.

The Test button opens the panel: what a frame costs on this device, the drawing (the motion test's new or old), the scene (the walk,
the yard as the game plays it, a fight in the restaurant that plays itself), the picture (in layers or flat), the focus (all of it,
about half of it, or none), the props (soft with the focus, or sharp), the dust, the parallax, the lamps and the hour. The button beside it switches between layers and flat.

| File | What it holds |
|---|---|
| `layers.js` | the sheets and their seams, the focus's masks, the footfalls, the bloom, the far bands and their views, the lamps with the sheets of facings and the pieces' shapes, and Phaser's side of it all |
| `panel.js` | its rows in the motion test's panel, and the meter |
| `build_layers.py` | the published page with the two tests' panels added after it |
| `options.js` | in the published page: the rows under Options (Drawn movement, Depth, Lamplight), what is kept, the step-down for a slow device |
| `scenes.js`, `scenes.py` | every stage of the story through Phaser, flat, on the sheets plain and in layers; the two sheets as painted; where the sheets alone change the picture |
| `probe.js` | the check that the game computes the same on the sheets as flat |
| `shots.js` | pictures of the page through Phaser: one moment drawn several ways, or a strip of frames |

## What was checked

- **The same picture.** One moment painted flat, then on the sheets with the focus and the dust off (`shots.js still`). In the
  walk the two pictures differ by 0.09 of 255 on average, and 0.02% of their pixels by more than 12; in the yard as the game plays
  it, 0.09 on average and nowhere by more than 13. Painting one moment twice the same way gives more than that (0.23% of the
  pixels), because a walking figure's drawing moves on a little with each painting. In the restaurant the hanging lamps swing
  between two paintings as well; nothing else was found there.
- **The same game.** `probe.js`: six scenes, each played twice flat and once on the sheets with the same dice, every frame painted,
  the game's state summed every 300 frames. The sums agree in all six: the walk (599 frames on the sheets), the yard (899), a
  three-a-side fight in the restaurant (599), Act I from the roof (599), the toll (299), and the prologue's road, which streaks its
  light and so stayed flat throughout.
- **The painting costs the same.** On this machine's software canvas, 824 by 1428: flat 16 ms a frame, on the sheets 15.6, and 17.7
  with the focus's two small copies made. What Phaser's side costs cannot be read here (below).
- **The page by its own buttons** at 412x714, 360x640 and 844x390: layers and flat, the three scenes, the screen turned and turned
  back, Phaser's view off and on again. No errors.
- The pictures were looked at in the yard by day and by night, in the restaurant and on the stair-street at dusk. On the stair the
  shop signs behind the walkway went too soft to read, which is why the focus is set place by place.

### The parallax

- **The same picture with the bands unmoved.** The bands apart, their sliding and their growing both turned off, the row behind
  left out, the focus off, against the whole picture on the sheets: 0.35 of 255 apart on average, 0.33% of the pixels by more
  than 12. What differs is fine lines on the far wall and the pole's wires, which are painted smaller on the bands' sheets and
  drawn out again.
- **The same game.** `probe.js` again with the bands apart: all six scenes agree (the yard 899 frames on the sheets, the walk 599).
- **Pictures looked at** on an upright phone: the walk's pan from end to end; the yard as the game plays it (the whole yard, the
  door, the pump, Dob on his crate); the camera put at the far left and far right of the yard at 440 and 300 units of view, and
  looking up over the roof; by night and at dusk; and a phone held sideways, where the walk's view shows no far wall at all.
- **Switching.** Parallax off and on, flat and back, the three settings of focus, the restaurant and back to the yard, the screen
  turned, Phaser's view off and on: by the page's own buttons at 412x714, no errors, and each state as the meter says.
- **What it costs.** Painting the bands the first time the yard is shown took about a quarter of a second here, once (the yard's
  still picture is painted, then its three bands). After that, on this machine's software canvas, a frame's painting measured
  the same with the bands apart as without. As with the rest, only the phone can say what Phaser's side costs.

## Found on the way

- **The fill over the layer.** A view taller than the layer is filled above it with the colours of the layer's top row, and the
  picture above the layer is drawn over that fill. With the far wall on a sheet under the plate, the fill hid it: the yard's
  layer carries no top row while its far bands are apart.
- **A wire that ends in the air.** In the game's own yard one of the two wires from the pole ends in the air a little right of
  the woodshed (env_yard.js, `neighbours`: the curve ends at 700, 126; the woodshed's roof ends at 652). On the middle band's
  sheet both wires run on to the Sump.

- **The game has its own light and air already** (sk_lightui.js, since V38): each fighter in a sprite of his own, the shadows and
  reflections made from it, rain, mist and motes by place, dust and sparks at the big moments; and its own finish over the frame
  (env_look.js: bloom, dark edges, grain). The yard has none of that air. So what Phaser adds in dust is where it sits (between
  the sheets, in front of one and behind another) and what it costs, not that there is dust.
- **Phaser's own tilt-shift filter is not used.** It takes a hundred samples for every pixel, and its sharp band is fixed across
  the middle of the screen. The focus here is two small blurred copies and two masks: a handful of samples, and sharp where he is.
- **A filter runs at its picture's own size**, not the screen's. A copy a quarter the size is blurred at a sixteenth of the cost
  and then drawn out to the screen.
- **Phaser's particle emitter draws on `Math.random`.** So does the game, for its dice. The dust is sprites the test places itself.

### The lamps

- **A light in Phaser multiplies what it falls on.** It brightens what is painted there, by the colour that is there, and
  adds nothing of its own. The first try lit the stage alone, because the yard's still picture had its lamplight painted on
  it already: by the back door the lit wall and the step went to white. Now the picture under the lamps is painted without
  that light and the lights give all of it. What follows from multiplying stays: a pool on dark ground is modest however
  strong the lamp (the south at night), and a pale thing in a pool goes bright (the step by the door, the cloth on the table).
- **The plate's map is flat fields**, painted once for an hour at half the layer's scale and laid under the camera each
  frame at a quarter of the canvas's size. What is painted into the still picture away from a wall (the drum, the woodpile,
  the fence) takes the ground's facing, which leans up nearly as a standing thing's does here. The two blurred copies of
  the plate take the same map and the same lamps, and come out lit as the sharp plate is (measured: the same to within
  2 of 255 over any patch of the picture).
- **What is lit from within is turned away** (the open door, the window): no lamp adds to it. The open door's own painted
  light is kept, inside the doorway only. Left on the wall round the door as well, it went to a bright patch under the
  lamps; left out altogether, the doorway went dull beside the wall the lamps now light.
- **A glow the place paints is painted fainter under the lamps** (`glowK`): by as much as the lamps are about to multiply
  it, so a lamp's own halo comes out as bright as its painter meant. Before that the glass of the lamps on the line went
  to white under their own light. The window's glow and the open door's are painted whole: nothing multiplies them.
- **A lamp is where it is in the picture, not in the yard.** How far it stands out of the sheet is a number chosen for it
  (z, a part of its reach). A small one lights the ground before the lamp more than what stands near it, and shows tight on a
  wall; a large one lights all alike. The lamps on walls and on the line have small ones, the fires larger. The door's light
  and the window's fall only downward (Phaser's cone), as light out of an opening does.
- **A piece's shape comes from its outline alone**: the outline blurred is taken for a height and the slope of that height
  turns the surface (4 to 14 units in from the edge, a fifth of the piece's width). A barrel or a post reads as round; a
  wide flat thing gets a lit edge and no more; what is drawn inside the outline (boards, hoops) has no relief; a piece's
  cast shadow, painted in the same small picture, counts in the outline at its own faintness. The maps are made a few a
  frame as the pieces first come into view (about 50 ms for the yard's eighteen, in all).
- **The people have no shape.** Each man's own picture (the light module's, with the effects at Full) is stamped on the
  stage's sheet of facings as a flat standing thing, so a piece behind him does not show through him, and he is lit evenly.
  With the effects at Lite there is no such picture and no stamp.
- **The far bands take no lamps.** They keep the painter's light. So do the other places: only the yard's painter is open.
- **Ten lights at once** is Phaser's own limit as the page is set up; the yard has eleven after dark. Lights outside the view
  are not counted, and a view that holds all eleven loses the one furthest from its middle.
- **A name.** Another place keeps its own list under `lamps`, so the painter's word here is `lampsAt`; calling the list as a
  function stopped the sheets on the title screen until it was renamed.
- **Checked**: the page by its own rows at 412x714 in the yard (the hour to night, Shape off and on, Ground painted and lit,
  the lamps off and on, dusk, day, night again: eleven lamps, ten at dusk, none by day; no errors); stills through Phaser
  by the door, the barrels, the fire, the table, the shed and the gate at night and at dusk, each beside the painted light,
  with the sheets of facings saved beside them (`DUMP` in `shots.js`); the focus on and off under the lamps; `probe.js` on
  the yard, the yard at night and the walk (the game computes the same). The game's own painting of a frame took the same
  here with the lamps on as off (the maps are a handful of small blits). What the lights cost on a phone is not known here,
  as with the rest: the plate, its two soft copies and the stage each go through a shader that reads up to ten lights.

### The stage in focus

- **What was wrong.** The plate went soft by rows and the stage did not: from the south of the yard the pump, the barrels and the
  man on the crate stood crisp against a wall gone to a blur. And that blur was more than the picture wanted: the softness
  rose to nine tenths over 340 units of depth, with a heavy blur of 3.6 points.
- **The plate's softness is less.** It rises to seven tenths over 480 units, and the heavy blur reaches 3 points. From the
  table the Sump's wall is about a third less soft than it was.
- **A thing on the stage is soft by its own depth.** It is drawn at one part in F of its size and set down enlarged F times;
  F follows the floor's softness at the thing's depth, so it changes as smoothly as he walks and nothing snaps from sharp to
  soft. The whole thing has one softness, where the plate behind it goes softer row by row: a tall thing is a little
  sharper at its top than the wall there.
- **Tried first with one small sheet for all of them, and it cost.** A canvas that is drawn on and then drawn from is copied
  whole each time, so twelve soft things were twelve copies of a sheet nearly the screen's size: the game's painting of a
  frame went from 10 ms to over 40 here. Now each soft thing has a small sheet of its own, kept from frame to frame and
  drawn on once a frame, and a piece drawn at under half its size comes from a small copy of it made once: 10 ms to
  about 11.5 with twelve things soft.
- **Where a thing falls is told by the painter's own calls** (the piece set down, a glow, smoke, a gate's leaf, a bird), with
  room round a piece for what moves on it. A part that reached past that room would be cut off while the thing is soft;
  none was found in the yard.
- **The rail along the lip is left sharp.** It is set down in front of everything by a depth that is not its own, and runs
  from near to far with the lamps' lines over the table: soft by that depth, the lines by the table were gone.
- **The yard's bucket goes soft with the pump it stands by**: its place is known, so it needs no call from the painter.
- **Men go soft only where he is walked about.** In a fight the depths are close and every man has to be read.
- **Checked**: stills at phone size from the table, the fire, the middle of the yard, the pump, the gate and the kerb, by day
  and at night, each beside the props sharp and beside the picture as it was; the same views for anything cut off; `probe.js`
  on the yard, the yard at night and the walk (the game computes the same); the panel's rows.

## Across the prologue (V118)

Asked for: every scene of the prologue with the effects. `scenes.js` plays each of the look review's 21 stages to its moments (56
frames) in the published page and pictures it flat, flat again, on the sheets with every effect off, and in layers.

| | |
|---|---|
| In layers | 17 of 21: the road at sundown, the field, the chase, the highway, the checkpoint, the street, the dining room, the kitchen, the platform, the line, the deep station, the lobby, the office (three stages), the gondola, the roof |
| Flat, and why | any place while a whip smears it (`S.whip`); the fire on the lift, the Lantern going up, the shaft alight (`FIRE`: all fire, added light); the fall (it finishes its own picture) |
| Focus | every place in layers (`PLACES`). A fight's wall is its set: it stays as sharp as the floor at its foot (`room` 0). What rises beyond it goes soft, to half the full softness (`cap` .5) |
| Lamps | the yard lists its own. Every other place has them read off its picture (`seeLamps`): four at most, a fifth of a lamp's strength, on the stage alone. None where an eighth of the picture is light |
| Dust | the yard's motes and puffs; a foot's puff on the road at sundown and in the field (`AIRS`). Elsewhere the game's own light module has motes, mist, rain or fireflies already |
| Far walls that slide, the ground under the lamps, things soft by their depth | the yard only: a place gets these by its painter being opened |

Found on the way:

- **The road at sundown fell back to flat**: its finish streaks its light, and the sheets' own light had no streaks. `light()`
  makes them now, the game's way.
- **A veil over the whole frame there.** The game's own finish still runs on the top sheet. It colours its streaks by multiplying,
  and over a clear sheet a multiply lays the colour itself: a quarter-thick wash of the streaks' colour over everything, 18 of 255
  off on average. The top sheet's finish goes without streaks now (`EnvLook.finish` wrapped).
- **A fight's wall went soft.** With the yard's numbers the Lantern Bistro's sign was blurred behind the man walking past it. The
  wall is the set, the richest part of a fight's picture, so it keeps the floor's softness and no more.
- **Seen lamps at their first strength washed the riders out** on the highway, and at sundown lit a man who should stand dark
  against the sky. They are at a fifth of a lamp now, and a picture that is light over an eighth of itself has none.
- **What still differs with every effect off**: lamps' glows (the kitchen .6 to .8 of 255 on average, the office 1 to 1.8), the
  streaks' ends at the frame's sides at sundown (.7), and the chase, whose street moves between two paintings of one moment.

## Depth that reads (V119)

Said of V118: "Its hard to make out any improvements beyond the lighting". Measured on the survey's 56 frames (flat against in
layers, the people and the place apart by the stage's own sheet): the place changed by about 1 of 255 on average (0.4 to 2.9), the
people by 1 to 9 with up to half their pixels moved: the lamps. Outside the yard the focus had been held to nearly nothing in a
fight, the dust left to the game's own, and no far wall slid. On a phone the camera is never still in a fight: 560 units or more
across on his turn, about 404 as it pushes in for the exchange, 250 to 330 in a scene's close shots, 400 to 1,800 units of travel
along the place in one fight; the ride at sundown pans 468 units in 24 seconds. So what follows the camera is what can be seen.

| | |
|---|---|
| The pull | The focus tightens as the camera comes close (`LY.pull`: nothing on his turn, a third at the push-in, all of it at a close shot). The wall behind and the floor away from the eye's depth go soft, near as well as far. Every prologue place; the yard is left as it was (`PLACES.yard.pull` 0) |
| Far bands that slide | The road at sundown (sky, hills and the Sprawl; the valley), the field (sky, city and tower; the land and the farm), the roof (sky and the city at the horizon). Each painter takes `only` as the yard's does. They slide slower than the place and grow less as the camera pushes in |
| Beyond the glass | The office's night city and the lobby's two windows are bands too: the room's wall is cut clear at the glass, the city is painted on past the frame, and it slides behind the mullions |
| Baked | These bands go into the plate itself each frame, under the place's own picture (`bandsBake`), so the plate is whole and whatever the place adds as it moves is added to a painted sky. Each is soft by its own size (painted small, set down enlarged). The yard's stay on sheets of their own |
| Rooms | A room's own hanging lamps (`S.lamps`) light the people under them, swinging and going out with them (`roomLamps`). Its furniture goes soft by its depth, by the box the game keeps for it |

Found on the way, and put right for every place:

- **The dark at the frame's edges lay over the bloom.** The game lays it under, so that a lamp or the sun at the edge keeps its
  glow. On the top sheet it took the glow down: 20 to 30 of 255 at the foot of the title's frame. It is made here now and shown
  under the bloom (`edgesMake`). The sheets alone against the flat picture at sundown: 0.2 to 0.3 of 255 on average, from 0.7 to 2.4.
- **The plate was wiped each frame, and the game's canvas never is.** A place's picture is not solid everywhere: under the office's
  cornice a strip holds only the cove's added light, a third there. Painted over itself frame after frame it comes up to its full
  colour, and that is the bright line of the cove. On a wiped plate it stayed a third over nothing: 240 of 255 down to 100, in
  V118 as published. The plate now keeps the last frame wherever it is the whole picture; a baked room's keeps it under what is
  not solid (`under`).
- **A band cut to its own picture lost its part-clear pixels** (an edge taken down by as much again as it was clear). The baked
  bands are cut by their picture brought up toward solid first (`keepOnly`, full).
- **A star in a far band's top row ran up the frame.** Above the layer a baked place's sky is the far band's top row drawn on
  up (`upFill`). Drawn as it is, one star in that row made a line 5 of 255 light from the roof's mast to the top of a phone's
  wide view. The row is taken as 32 means across it now (`upRow`), as the game takes a layer's top; measured after, 0.3, the
  flat picture's own.
- **A band painted drawn in stood wrong where motion is reduced.** There nothing slides (`bandsT`), and the ride's sky,
  painted drawn in for its sliding, stayed drawn in: at the ride's end the tower stood a third of the view left of its place
  (7.2 of 255 from the flat picture on average, 19% of the pixels off). `flatBands` is true there now and the bands are painted
  as the picture has them: 1.1, as the bands held by hand.
- **What a place's live drawing leaves set on the context is part of the picture.** The game calls a place's `live()` bare
  (`drawFloor`, sk_scene_glue.js) and what it draws next goes by the line and fill colours left set: the field's windmill leaves
  a pale thin line set, the tower's light its colour. Wrapped in `save()` and `restore()` for a band's view, they left the
  context as it was before them instead, with the layers off as well. No picture was off for it (the survey's flat frames
  were V118's to the pixel either way); it was found by reading the change. Only the view is put back now (`setTransform`),
  in the field and on the road; the lobby's beacon sets its colour whether or not it is drawn; the roof counts its gilt afresh
  where it did. A painter opened for the layers keeps every statement of its flat path, in its order.
- **The ride's far band is painted drawn in.** A band that follows three quarters of the camera's going would leave the tower off
  to the side at the end of the ride, where the scene means it in the middle. So the sky and the valley are painted drawn in toward
  the sun's place by as much as they hang back (`BK`, env_outskirts.js); the sun's own light and the tower keep their widths.

Checked: the game's own picture (layers off) at the survey's moments in the five places against V118's, pixel for pixel; each
band held as painted against the flat picture (0.3 to 0.9 of 255 on average where the band is painted as the picture is; the
windows' cities are other paintings by design); `probe.js` on twelve scenes, five of them new (field, kitchen, lobby, office, roof),
and the game-logic suites (`test.py`).

Before it went into the game (V119, Nov 15; the survey and the four states on the day's build before the last two changes,
reduced motion and the context's state, the costs before the last: those changes touch nothing these measure):

- **The survey again** (`scenes.js`, 56 frames): the sheets alone against the flat picture. Ten frames are marked, twelve were
  at V118: none newly, and the road at sundown's two no longer (0.23 to 0.24 of 255 on average, from 0.69 to 0.79: the edges).
  The office 0.84 to 0.85 (0.97 to 1.02: the cove's line). No frame's average is more than 0.06 further from flat than it was
  (the deep station's fight, the line). What still differs is what differed: the lamps' glows in the kitchen and the office,
  the chase's moving street, the shot on the roof.
- **The device's four states in one sitting** (all of it; without lamps and soft things; the sheets alone; flat; and back), in the
  five places with baked bands: with the bands switched off the picture is whole again (0.26 to 0.89 from flat), and switched
  back on it is the picture it was (0.00 to 0.03).
- **The page as a phone opens it**, with no parameter but the scene: the three switches on, the five places in layers with their
  bands baked, the kitchen in layers, the yard on its own sheets; a device made slow stepped down 0 to 3 in the field, nothing kept.
- **What a frame costs here.** This machine draws everything in software, a phone does not, so these say only which way it went:
  the game's drawing with the layers' canvas work, by the page's own clock, V118 and V119 by turns: the field 26 to 27 ms a frame
  then 40 to 46, the office 37 to 38 then 44, the lobby 43 to 46 then 49 to 53, the road at sundown 21 to 30 then 35 to 44
  (another job ran beside the road's four). The bands set into the plate are two more pictures laid down a frame, and a room
  whose layer is not solid keeps a copy of its plate.

Short of it: a glow painted still over the far sky (the roof's crown) is a little dimmer where the sky behind is light, as a glow
among the figures is. The dining room's street, the gondola's night, the Bistro seen from the street, the checkpoint and the two
underground places have no bands yet. Nothing here has been timed on a phone.

Not built, and why: lamplight on a room's floor and walls, and people's shadows from the lamps. The rooms' paintings carry
their lamplight already, and the game's light module throws each person's shadow from the two lamps that light him most
(`castShadows`, sk_lightui.js, since V79). A second light from the layers would double both.

## What it does not tell, and where it falls short

- **What it costs on a phone.** The published page sends one picture to the graphics chip each frame. This sends three, and two
  small ones more with the focus on, and draws about a dozen passes. This machine draws Phaser in software, which says nothing
  about a phone. The panel's meter is there to be read on the device: the time between frames in layers against flat.
- **The focus goes by rows.** One softness for each row of the screen, so a low shed and a tall house at the far wall share theirs,
  and what shows beside the shed is no softer than the house. The cure is a depth of its own for each part of the plate, painted
  by the scene.
- **What on the stage stays sharp.** The pieces and the men walked about go soft by their depth now ("The stage in focus",
  above). Still sharp far off: the rail along the lip (it runs from near to far), a weapon lying on the floor, a man with
  the effects at Lite (he has no picture of his own to set down), and the marks over things.
- **A glow drawn among the figures** (a lamp's halo in the restaurant) falls on a clear sheet and is laid over the plate plainly,
  where on the one picture it was added to it. The difference measured small and is not seen at the game's size.
- **The dust takes no light.** It is not in the bloom, and a lamp does not light it.
- **The parallax is the yard's only**, and has three planes. The floor itself cannot take part: the game draws depth on the floor
  as a slant, with no vanishing point, so every row of it moves at one pace. A place gets its bands by its painter being opened
  band by band, as the yard's is here.
- **The neighbour's shack past the Sump's corner goes with the middle band.** With the camera at the yard's far left it slides
  out of view and the alley beside the stair widens onto the far wall. The row over the yard wall is painted on behind the
  woodshed for the other end; nothing is painted on behind the Sump on this side.
- **The far side is less soft with the bands apart** (2.4 points at full focus, against 3 on the plate), so that its rows of
  shacks can be seen to slide. Turning the parallax off at full focus makes it softer again.
- **The yard is painted twice over the first time it is shown**: whole, for the game's own measuring, then band by band.
- **A light drawn among the figures loses a little.** Measured across the prologue (below): a lamp's glow in the office is 1 to
  1.8 of 255 off on average and up to 31 at a halo's heart; a scene that is all fire is 2.5 to 6 off, and stays flat. The cure is
  a sheet of its own for what is added, shown by adding.
- Since V118 the layers are in the published page, on, with a switch and a step-down for a slow device (`options.js`).

## The yard's south (V118)

The test page is built from the working tree, so it shows the yard as the branch has it: the floor run on south, twice as far as
it first was, to a drain in a bank of spoil, a kerb with Tarr's main on it, and the lip of the quarry's last cut with a shed by
it; a garden, a practice ground, the quarry's tram road and more between (GUIDE.md, "The yard's south"). It is the first place
to walk about in it. What that means for the layers:

- The south is on the near band with the rest of the floor: its pieces (the shed, the main, the rail and hoist with their lamps,
  the fire, the cart, the garden's two rows, the tree, the wagon, the sleepers, the table, the straw man) go on the stage's
  sheet with the people, and what moves in the picture (the gully, the drain, the cut) on the plate.
- The yard's layer is higher than the others (1200 world units where they have 960: `EnvLook.S.yard.deep`). The sheets take
  their size from the game's layer, so nothing here had to change for it; at 2.4 pixels a unit it is 3072 x 2880.
- The yard's painter is open in its own source (envx/env_yard.js, "THE LAYERS": the south's shade and its second painting are
  with the light and the over pass; the E.S.yard line names the layer's height).
- The focus follows him south: the Sump goes soft behind him, and the view down past the lip is soft as the nearest rows are.
- `probe.js` on the yard and on the walk: the sums agree, flat and on the sheets, with the walk about begun.
