# Places made of pictures

A place in the game may now look like a finished painting or a film still, not only like ink. He asked for it on 28 December 2026, for the Lantern's dining room ("on par with what's in the images I sent"), passed that room the same day, and had the rules changed to allow the style. This file is what the style is, what it keeps, and how a place is made in it. The short form is the look's rule 13 (look-rules.md) and the drawing's rule 14 (drawing-rules.md).

## What he decided, and what is open

- **Allowed**: a place's walls, floor, furniture and light may be made of pictures: his own Midjourney picture cleaned up, a 3D model of the place rendered in the game's view, or both. Photographic surface, worn wood, real reflections and fine ornament are wanted there.
- **Passed**: the Lantern's dining room (scene-lantern.md). It is the frame to match for the next one. The Avenue's street the same day (V139, scene-avenue.md): rendered whole from a model, as [rendered-places.md](rendered-places.md) tells. Lamplight Street the same day (V142, scene-lantern.md): four of his pictures cleaned up and joined for the houses, models for the wet street and what stands on it. **All the prologue's other places** the next day (V144): the flat ones ("use that level of detail and visual style to redo all the other 2d environments in the prolog", then "Looks great!") and the filmed ones ("Now alter the 3d scenes so they match the 2d ones", then "Finish it"). **Every 2D place of the Pit** the same day (V145): "redo the yard and all 2d environments of the pit to use the same techniques", then "Looks good, make washing and bunting move again and finish".
- **An inked place is not wrong** and is not converted on the way past (the lab's own arenas are still in ink). Each one is his to ask for, and is sketched and shown first like any other look.
- **People are as they were**: inked, lit along one edge, in the figure kit's planes or the 3D figures that follow it. He has seen them stand in a picture and passed it. Do not repaint them to match.

## Which kind of place a thing belongs to

A place is one or the other all the way through. Half a room in ink against half a room in pictures reads as a mistake, and so does an inked chair in a pictured room. Exceptions that hold today: the people, their weapons, blood, the fight's marks and words, the effects (fire, smoke, water on the floor, glass in the air), the 3D figures' own pieces such as the tank's glass, and small live things (a candle's flame, bubbles).

## What still holds, picture or not

The two guides' rules stay, but for the three lines under "What a picture replaces". The ones a picture breaks most easily:

1. **The game's layout wins.** The wall's foot, the doors, the tank, every piece's foot and size are where the game has them. A picture is fitted to the game, never the game to a picture.
2. **He reads.** His picture is darker than a fight can be. The ground behind the fight aims for .28 and never under .2, two thirds of his outline shows, and the floor is calmer than the wall. Open the shadows; leave the lights where they are.
3. **Colour keeps its meanings.** Gold is the gilt and the family's money, cyan is elven, sodium is the city and the poor, white is the man in white. A generated picture will put gold in the Pit and white on a tablecloth: grade it out.
4. **Light has a source, and goes out with it.** A lantern that can be shot out keeps its light in a picture of its own, laid over the floor, not baked into it.
5. **Letters and vines are the game's.** Midjourney cannot spell and its vines zigzag. Take its board and its panels, clear them, and set the words with `EnvSigns` and the vine with `EnvLook.vine` (signs.md), then gild them to match.
6. **The lore wins.** What the lore does not have comes out: strangers, wrong signs, pink light.

## What a picture replaces

- The drawing's rule 4 (an object in eight steps) and rule 5 (one tile a material): a modelled or painted thing has its light, its wear and its material from the model or the picture. It still has to read as one shape at the widest view.
- The drawing's rule 2 on texture (one repeat 4 to 40 units, tiles only): grain and wear may be finer, since they are scaled down with the picture and never drawn as lines. The smallest mark that means something is still 1.5 units.
- "Leave the photograph" in docs/art/README.md, for places. It still stands for people.

## The parts a place needs

| Part | Why it is apart |
|---|---|
| The wall, with nothing in it that moves | Painted once under everything |
| The floor, with no lamp's light on it | The lamps can go out |
| Each lamp's light on the floor, over black | Laid on with `screen` while that lamp burns |
| The ceiling going on up | An upright phone sees far above the picture |
| Every piece of furniture, on one sheet, cut out | It moves, tips, is hidden behind and breaks |
| Long dividers in slices, front to back | People walk past them at any depth |
| Each broken state (a door blown in, windows shattered, a tank dry) | The story shows it. The dining room is only ever seen after the grenade; the street is seen whole, after the grenade, and on fire |
| Fire | It moves, so it is never in a picture: the picture has the soot and the glow, the flames are drawn live over it |
| A thing turned over, modelled so | A cloth turned upside down with its table stands in the air |

## How the dining room was made

Its scripts and the order to run them are in [docs/art/bistro](../art/bistro/README.md), Lamplight Street's in [docs/art/street](../art/street/README.md). In short:

1. **Line the picture up.** His third picture was asked for with the game's own screenshot as its image reference, so it already had the room's layout. Match points between the two gave one scale and shift each way (2.28 pixels a unit), within about a pixel over the whole wall. A picture that needs more than that (a turn, a bend, one thing out of place) is better used as a guide for a model.
2. **Clear it.** The furniture, chains, lanterns, fish and floor are masked and filled in by an inpainting model, by hand where it guessed badly, and the words and vines are put back from the game's kit.
3. **Model what moves.** The floor, the furniture, the lanterns, the dividers and the wreck are made in Blender (`bpy`, no window needed) in the game's own view and lit by where the room's lamps hang.
4. **Grade it all together.** One script opens the darks, pushes the red and gold the game's lights take out, stands the wall upside down in the polished boards, and packs everything.

**The game's view, for a renderer.** x runs along the wall, y is height and d is depth into the room; the screen is (x + .2 d, y - .75 d). That is a camera with no perspective, pitched down 36.87 degrees (atan of .6 over .8), with the picture stretched 1.25 times upright and every model sheared by x += .2 d. A height on the wall is the same height on the screen, so a reflection is the wall turned over at its foot, unscaled.

## How the prologue's other places were made

They had neither his picture nor a model, so **the game's own drawing of the place was the layout**: its still layer, taken from the page with nobody in it, turned into a film still by an open picture model run
here. The scripts, the order and what was learned are in [docs/art/prologue](../art/prologue/README.md). `envx/env_pics.js` hangs them: `EnvLook.dress(key, ...)` gives a painter its pictures, and the painter still runs
under them, since a scene reads what it leaves. What scrolls or moves is dressed where it is made (`dressBox`, `stamp`). To look at a place as it was drawn: `EnvLook.picsOff(true)`.

**A place's pictures are read a few places ahead and let go once it is well past** (`tend`, `WAY`, env_pics.js): ten places of them at once is more than a phone should hold. A new place goes in `WAY`, and one of Act I's stages in `PIT` too.

## The Pit's places

Made by the same method (docs/art/pit), each as one tall picture from the rim to the foot. `envx/env_pitpics.js` hangs them.

- **The hour is in the name**: `yard`, `yard_m`, `yard_n` (day, morning, night), `lane`, `lane_d`, `lane_n`, `stairs`, `stairs_d` (the Lane stair by day and at dusk), `shstair`, `shstair_d` (the Shelf stair), `shelf`, `sumproof`, `sumpkitchen`,
  `backroom`, and `spike` for the view across the Pit from the first landing. The painter's own `S.act1.night`, `morning` and `dusk` choose.
- **What stands in a place is cut out of its picture** by the painter's drawing of that piece, so a man goes behind the barrel that is in the picture. A gate, the back door and the yard's blanket are pieces of it turned as the game turns them (`E.pitSkin`).
- **What the wind has is hung over it** (`wind`, `fringe`): the washing in the yard, on both stairs and over the lane, the Shelf's flags, and the torn edges of its awnings. Each cloth is a cut-out on a sheet of its own (`src.cl`, `at.cl`; the flags `src.fl`, `at.fl`),
  sheared from its line down by the yard's own wind (`pitKit.windAt`); the lane's line is drawn (`at.ln`). With reduced motion they hang still. A new thing for the wind goes in `docs/art/pit/hang.py`.
- **No gold came with them**, and he reads against them: `degild` and `lift` in `docs/art/pit/pitpack.py`, held by the look review (`lane1` is one of its places since V145).
- **Still in ink there**: the people, Dob's birds, the pump's handle, the string of lamps over the terrace, the curtain in the kitchen. The weeds and the tyre swing are in the picture and do not move.

## The filmed places

A scene filmed in the round cannot be a picture, since the camera goes through it. So it is **built and lit as before, and what it is made of is photographed** (spike/three/photo.js): square tiles for each stone,
tile, board and metal, kept as one array on the card, and a few plain pictures for what is far off or stands as a card (the sunset, the city, the trees, the town from above, the Pit's wall).

- **The place's colour still tints the tile.** A tile is its colour over its own mean, so changing a place's colour changes it as ever.
- **`place.js`** has the stations, the line and the lobby (`photo` in its shader: which tile, how large, how it shines); **`solid.js`** what stands in a place and belongs to it (the train, the trolley, the cradle, the Pit's wreckage), chosen by the colour
  it was given: gold is brass, green and near black are enamel, brown is timber, the rest is steel; **`country.js`** the opening; **`set.js`** the tower's back, the streets, the night sky and the Pit.
- **The wet floors show what stands on them** (`mirror`, place.js: the scene drawn once more from under the floor, small).
- **Nothing waits for them.** `phOn` and its like are 0 until the pictures are in, and then the shaders draw the old patterns; a scene must stay right both ways. In the opening, pictures that come late are put up at a cut (`can`, dusk.js).
- **The grades are raised only with the pictures in.** Photographs take more light than the drawn surfaces did to be as bright.
- **People, bikes, weapons and the helicopter are inked,** as they are in the flat places.

**What moves in the still ones (V147)**, the crops, cloud, wet floors, curtains and lamps of the pictures themselves, is in [living-places.md](living-places.md). A changed picture wants its map made again.

## In the code

- `envx/art_<place>.js` holds a place's pictures as WebP text in `EnvLook.ART.<place>` (`src`: the pictures; `at`: each piece's box on the sheet, and where that box stands about the piece's foot). It is generated: never edit it, change the scripts and pack again. build.py lists it before the place's painter.
- The painter asks for the pictures soon after the page opens and draws the place in code until all of them are in (`art()` in env_dining.js). So the code painter stays, and must stay right: it is also what the suites on a stub page draw.
- A picture is read with `EnvLook.picture(image, source)` (env_look.js), whether its source is text in the page or a file beside it. A new place's loader uses it, and its `EnvLook.ART.<place>=` goes in `PLACES` in tools/wrap_page.py.
- The still layer's key says whether the pictures are in and which lamps burn, so it is painted again when either changes.
- Nothing about a picture reaches the game: sizes, feet, what blocks and what breaks are the game's own numbers.

## What it costs

A frame costs about what it did, since the wall and floor are one picture each and a chair is one stamp where it was fifty strokes. (Lamplight Street after the grenade: 2.3 ms of live drawing against 1.7 painted, measured here; no phone timed.)

**On the live page the pictures are files, since V142** (he was told twice that the finish would do it, and did not object). Three places hold 3.5 MB of them, 4.7 MB as text: the page went from 13.8 MB to 9.3 MB. `tools/wrap_page.py` takes them out as it wraps the page, into `pics/<name>.webp`; the name comes from what is in the file, so a changed picture is a new file and an unchanged one is not sent again. The page fetches them as it does its sounds and hands them over as its own (`EnvLook.picture`), so a canvas they are drawn on can still be read. One that does not come leaves its place painted in code.

**The built page keeps them inside,** and so do test_page.html and a test page: the checks open them as files, where a fetch is refused. `wrap_page.py --whole` leaves them in for a test page.

**The prologue's other places (V144)** bring it to 12 MB of pictures in all, the filmed scenes' about 3 of them; none is in the page itself. The filmed scenes cost more to draw: here, without a graphics card, the opening about a quarter more a picture
and the station about a fifth, the lobby the same. No phone timed; a slow one draws the place less fine by itself (`film.fine`).

**The Pit's (V145)** are 9 MB more, read a place or two ahead. No phone timed.

## Before one is called right

- [ ] On an upright phone in a fight, in the page as it is published (Depth and Lamplight on): he reads, and the place has not gone grey under the lamps.
- [ ] In every state the story shows, and each lamp out in turn.
- [ ] Each thing in it tipped, turned over and broken; each door mid-swing.
- [ ] Beside his picture and beside the dining room.
- [ ] No word, face or plant left that came out of the generator wrong.
- [ ] `python3 test.py places <id>`.

## Still open

- Broken chairs and tables come apart into the old plain sticks (`breakProp`, `breakTable`), in ink.
- The dining room seen from the street, through the Lantern's windows, is his street picture's own, with the game's diners in it; before the pictures are in it is the painted one.
- What the grenade throws on the flags (planks, glass, the torn awning) is still drawn in ink over the pictured street.
- Still in ink in the pictured places: the lamp posts and the flyover on the Tower Road, the freight car's wheels and the track bed, the lobby's frosted partitions.
- The boards are lighter and less wet than in his picture, so that he reads against them.
