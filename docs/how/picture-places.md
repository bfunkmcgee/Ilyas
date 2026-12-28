# Places made of pictures

A place in the game may now look like a finished painting or a film still, not only like ink. He asked for it on 28 December 2026, for the Lantern's dining room ("on par with what's in the images I sent"), passed that room the same day, and had the rules changed to allow the style. This file is what the style is, what it keeps, and how a place is made in it. The short form is the look's rule 13 (look-rules.md) and the drawing's rule 14 (drawing-rules.md).

## What he decided, and what is open

- **Allowed**: a place's walls, floor, furniture and light may be made of pictures: his own Midjourney picture cleaned up, a 3D model of the place rendered in the game's view, or both. Photographic surface, worn wood, real reflections and fine ornament are wanted there.
- **Passed**: the Lantern's dining room (scene-lantern.md). It is the frame to match for the next one. The Avenue's street the same day (V139, scene-avenue.md): rendered whole from a model, as [rendered-places.md](rendered-places.md) tells. Lamplight Street the same day (V142, scene-lantern.md): four of his pictures cleaned up and joined for the houses, models for the wet street and what stands on it.
- **Not ordered**: the other places. An inked place is not wrong and is not converted on the way past. Each one is his to ask for, and is sketched and shown first like any other look.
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
- The boards are lighter and less wet than in his picture, so that he reads against them.
