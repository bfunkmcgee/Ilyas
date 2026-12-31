# The Sprawl and Hallowell Tower

**The city is one picture, drawn by one kit (since V136; envx/env_look.js).** Asked for on 27 December 2026, after his picture of the
Arclight Sprawl's skyline: ranks of organ pipes in sea-green glass climbing to one tall shaft, over a drowned plain. He chose the tower
from four pictures and passed the whole of it on 28 December. The pictures, what to take from each, their colours and a list to check a
place against are in [docs/art](../art/README.md): open them before drawing or changing any place the city is seen from.

- **What it says.** The tall shaft is SkyTier, who own the house, so its head stands over Hallowell Tower's roof wherever both
  are seen, though it is further off (the house's own spires can reach past it). The
  green is glass lit from inside: far darker than the cyan of elven light (`C.cyan`), so his tattoos and blade stay the brightest cold
  thing in the picture. The Sprawl stands on a drowned coast: old towns left on islands, black water, ferries.
- **`sprawl(c, x0, px, x1, base, top, o)`**: the swell from its foot (`x0`) up to SkyTier's shaft (`px`) and away in single towers to `x1`.
  `S` is how big (a pipe's width goes by it), `hour` 'dusk' or 'night', `far` how hazed. `pass` 'walls' or 'lights' draws one without the
  other, for the filmed ride's two pictures.
- **`hallTower(c, x, base, top, w, o)`**: a sheet of black glass curling out at the foot like a turned page, edged in gold, the H high on
  it; the gold spires, the flat roof and the thick cyan ring; its back bare concrete with ducts and a gilt scaffold, turned to the Pit.
  `flip` curls it the other way (the Tower Road), `near` is the checkpoint's. Lamplight Street and the lab's grounds use it too, so a change
  to it is a change to all of them: look at `vargo`, `lab_field`, `lab_hill`, `lab_ledge` and `lab_wall` as well as the prologue's places.
- **`tideflat`, `oldTown`, `ferry`** are the plain. **`above`** paints once what stands higher than the still layer's top row (the
  roof's spires and SkyTier on an upright phone).
- **In the filmed scenes** the ride's city is those same painters on two canvases (country.js, `city`); the roof's crown is `crownOn`
  (tower.js), shared by the roof and the cradle's tower, with the swell stood far off behind it as a picture (roof.js); the cradle's glass
  gives the pipes back by a few lines of shader (`SWELL`, tower.js); the back of the tower and its scaffold are the fall's (set.js, `run`,
  `SCAF`). The scaffold stops 26 under the roof's lip: any higher and it stands across the picture where he goes over.
- **Old towns seen from above** are built for the Tower Road's bend (since V154; spike/three/oldtown.js, scene-highway.md), after the second skyline picture; the skyline behind them is the page's own.
- **As pictures (V144):** the filmed city is a picture made from these painters' own drawing of it (`docs/art/prologue/cityref.js`), so every shaft stands where the kit puts it; the streets far below the filmed roof and cradle are a photograph of streets in place of the old lit
  grid (`topP`, set.js). Change the kit and those pictures have to be made again.
