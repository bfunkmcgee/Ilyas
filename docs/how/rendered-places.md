# Places rendered from a 3D model

One of the ways to make a place of pictures: the whole of it rendered from a model, nothing taken from a generated picture. What such a place may
be and what it has to keep is in [picture-places.md](picture-places.md), read first: **which place is next is his to say.** The Avenue was
made this way (V139: `spike/avenue/`, whose README has its files, its commands and its hooks). He sent six Midjourney pictures of the street
to learn from, saw it played and passed it (28 December 2026: "I approve whatever method used to create them"). The dining room (V138) is the
other way: his own picture cleaned up for the wall, models for what stands in it. Take that one when his picture already has the room's
layout, and this one when the place slides past, is longer than any picture, or has to be lit all of a piece.

## What it is

The place is built in the round in Blender at the game's own measurements, lit only by its own lamps and windows, and path traced: light
is followed from surface to surface, so a shop window lights its pavement and the wet road shows it upside down. It is rendered in parts that
slide at their own paces, laid together with haze between them, and saved as WebP. In the game they are bands like the painted ones: the
same sizes, the same scroll, the same rules. People, bikes and everything that moves are the game's, drawn over it.

It suits a place that is far, lit by many small lights, or wet. It does not suit what is walked round, broken or moved: a render cannot answer to
the game. What can break or be lit differently is left out of it and drawn by the game over it.

## The steps

1. **Measure before building.** Shrink his pictures and the game's own frame of the same view to a few bands (sky, buildings, ground) and read how
   light each is, how colourful, how much fine detail. The gap between the two lists is the work. For the Avenue, on a scale of 100: the
   game had the sky at 8, the houses 41, the road 35; his pictures 18 to 41, 19 to 31, 13 to 26. The street had its light the wrong way up,
   and no amount of detail would have mended that.
2. **Take the layout from the code,** not from the picture: the same x, tops, floors, lamps and lanes as the painter's tables. The fight's
   ground, the lamps' light on the figures (`light(f)`) and the scroll all go by those, and stay right.
3. **Take the signs and the goods from the game.** `lift.js` runs the page, puts out what the model has of its own (lamps, haze, finish), draws each
   block at six pixels a unit and saves it; the model lays pieces of that on its fascias and behind its glass. The letters are then
   EnvSigns' own (docs/how/signs.md), and the lore on them is what it was.
4. **A camera without perspective.** The game's picture has none, so the model's camera has none (orthographic). It looks from two heights:
   - what stands, from 8 degrees up: nearly square on, with enough of a sill's top to see that it is one. The picture is stretched by 1/cos 8°.
   - the ground, from atan(`PSY`) = 36.87 degrees up. `PSY` (.75) is how much depth the game lays on the picture (`prjY`), and it is that angle's
     tangent; stretched by 1/cos 36.87°, a thing at depth d falls on the row the game would put it on. Then a wheel stands on the lane it
     is drawn on, and a reflection hangs from the right place.
5. **Render the parts apart, light them together.** Everything is in every render, to light it and be mirrored; the camera sees one part
   (`visible_camera`). Fronts, ground, lamp posts, what stands on the pavement. So a part can be made again alone, and slid, hazed or left out.
6. **The wet ground is most of it.** Its colour, its height and a map of how wet it is, all made to run on from one block into the next. A puddle is a
   mirror (roughness .06), the asphalt between only shines (.20), and the shine is drawn out toward the viewer (anisotropic) so lamps come
   down the road in streaks. A figure drawn by the game has to hang in it too, or it floats: `reflections()` in sk_lightui.js.
7. **Haze is what makes distance.** Lay the parts far to near, each paler and greener than the next, mist along the foot of the buildings, a glow round each
   lamp. Sky, skyline and far landmarks are painted in numpy, not modelled: the Sprawl's own rules are in docs/how/city.md.
8. **One finish, once.** Bloom, then a curve that keeps lamps from clipping, a little contrast (`finish()` in strips.py). The game adds its own over it:
   turn that down for the place (`finish`, `set`, `noLift`, `ground` on its `EnvLook.S` entry) or it is graded twice. (The Avenue's ground aims for
   .20, the least picture-places.md allows: its road is a mirror and he rides over the lights in it.) The strips are made half
   again lighter than they should look by themselves (`LIFT`), since the game's view darkens them.
9. **Cut it out over two skies.** Soft edges and glow have to be see-through. Each band is finished once over black and once over the night's
   colour; what the sky added is how clear it is there (`matte`).
10. **Look at it in the game,** upright phone first, with people in front of it, moving. Then the wide screen, and the push-in at its closest.

## Rules it keeps

- **The drawing never changes the game.** The same fight, frame for frame, on the rendered place and the painted one: check it (`lightpage` does for
  the Avenue).
- **The painter stays,** and is what is seen until the pictures are read or if one fails. No place waits for a picture.
- **Lore first.** Hallowell Tower, the Sprawl, elven cyan as the brightest cold thing, gold as the family's money: a render is held to
  `docs/art/README.md` like a painting.
- **Its own dice.** Every random number in the scripts is seeded, so a picture can be made again as it was.
- **It is in test_page.html too,** so the checks see what a player sees. A tool that sets up a page with `pageSetup` (uiwork/look/places.js) waits for it.

## What it costs

- To make: 11 to 17 minutes a block on two cores at 2.4 pixels a unit, about 50 for the whole street; 2.5 for a draft of all of it.
- In the page: the Avenue is 1.4 MB of pictures, 2 MB as text. With the dining room's the page is 12.4 MB, 9.0 before the two: whether pictures
  are to load as files beside the page, as the sounds do, is his to settle before a third (picture-places.md, What it costs).
- To draw: as before. The bands are canvases of the same size however they were made.

## What went wrong, so it need not again

- **Depth that fights.** Two faces in one plane render black (the hotel's ground floor): panes stand a quarter of a unit off their wall.
- **OpenCV here does not read EXR.** `exr.py` does, with the OpenEXR package.
- **A step where a glow meets the top of its band.** Glows are faded to nothing before the band's edge (`env` in strips.py).
- **The top row of the sky smeared up a tall phone.** The game runs a layer's top row on upward, which turns clouds to streaks: hence `skyhi`.
- **Crushed blacks.** What looks right alone is too dark under the game's finish. Judge it only in the game.
- **A script put after the game's in test_page.html.** lines.py and flow_test.py take the page's last script for the game: the street's stands ahead of it.
