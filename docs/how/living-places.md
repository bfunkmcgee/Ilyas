# Places that move

The prologue's ten still places made of pictures move (V147). Asked for on 29 December 2026: "find ways to animate different components of the new 2d backgrounds to make them feel more alive and less frozen in place", and passed the same day from a film of them and a test page ("Awesome finish and push to main").

**The picture itself moves; nothing is repainted.** `envx/env_motion.js` draws the parts of a place's still layer that can move over it again each frame, bent, slid or lit a little otherwise, with a small shader (WebGL 2) on one canvas of its own. What may move, how much and in which way is the place's map (`EnvLook.ART.motion`, `envx/art_motion.js`, 115 KB for all twelve), made by `docs/art/motion/maps.py`: [its README](../art/motion/README.md) has the steps and what was learned.

| In the map | What it is | Where |
|---|---|---|
| lean | bends from its root to its tip, in gusts that cross the place | corn and wheat, plants, the tank's weeds, the kitchen's pans, the stations' lamps |
| drift | goes by without end (two passes of one slide, one fading in as the other fades out) | cloud, the haze in the tunnel |
| wet | swims sideways, glints, takes the rain's rings | wet roads, puddles, marble, the sea, the tank |
| glow | breathes | lamps, fires, the ovens and their light on the tiles |
| star | twinkles, point by point | far windows, bottles, brass |
| cloth | stirs on its own | curtains, wires, the order slips |

`HOW` in the module has each place's strengths, in units and seconds. **`LIFE`** has the small things drawn over it: the light going round the family's ring (field, checkpoint, street, roof, the lobby's clock), windows going out, somebody passing a lit window, mist, husks, dust in the truck's lamps, rain past the broken glass, moths, two boats, the traffic under the roof.

## What holds

- **What stands, stands.** A map is nought on a tower, a post, a steeple or a wall, and a few units round it.
- **Only drawing.** Everything is a function of `S.t`; no dice, nothing kept that the game reads. A fight is the same to the last joint with it and without.
- **Still** under less motion (`reduceMotion`), with the effects Off, under a filmed scene (until the page comes up through the end of it: `UnderFilm.covers`; from there the movement rises from nothing over a second and a half, `since`), while a place is drawn in ink, and **where the processor stands in for a graphics card.** This machine and GitHub's are such, so every check and the look review see the places still, as they were passed. To see them move here: `EnvLook.moving('force')`, then `EnvLook.motionAsk()` until all the maps are in (for the audit, `INJ=<a file saying so>`).
- **A live light drawn on a thing that swings goes with it:** `EnvLook.swing(place, x, y, how much)` (the stations' crystals).
- The door leaves and wall sections cut from the layer (`EnvLook.blit`) are the still picture's.

## What it costs

A place's layer goes on the card once (about 28 MB there) and is let go with the place. Each frame draws the parts that move, to 1.1 million pixels at most, at two thirds of the fineness on Lite. The shader's canvas is wiped whole before each picture: laid down larger than it was drawn, a picture takes in the row beside it, and in V147 what the picture before had left there showed as a line across the roof's sky on Lite. Where ninety frames take over 30 ms each, the parts are drawn less fine by a step, twice at most, and the step is taken back if it did not help (`pace`). **No phone's frame time has been read.** Done by the processor here, a frame cost 25 to 105 ms more, which is why it is not done there.

## A new place

Its still layer (`docs/art/motion/layers.js`), a function for it in `maps.py`, a line in `HOW`, what is small in `LIFE`, and its row in the check (`lightpage`, "what moves in those pictures": one box that must move, one that must not). A place whose layer changes with the story takes a map for each state (`key`: the street before and after the grenade, the station's two ends).

## Still open

- The places that scroll (the Avenue, the Tower Road, the viaduct, the line, the shaft, the cradle) go by already and have no map; neither have the filmed scenes.
- The Pit has the wind of its own from V145 (picture-places.md: washing, flags, awnings), and none of this.

Checked at its finish (29 December 2026): the eleven stages in these places through the look review's rules twice, still as this machine draws them (timed) and with the movement forced on (not timed). The same marks both ways: the dormers on Lamplight Street (`docs/open-sketches.md`) and thin lines of figures, weapons and blood that the places' check fails on a few places. Given all eleven at once, the timing step ran this machine out of memory; four at a time it does not.
