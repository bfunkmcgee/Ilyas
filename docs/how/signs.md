# The world's signs

**No sign in the prologue is set in a typeface (since V135; envx/env_signs.js, `EnvSigns`).** Asked for on 27 December 2026: "change the 2d signs
from looking like they are just generic computer fonts into signs that look like they are made inside the world". Until then world text was
Alegreya SC. The HUD, the title cards and the fight's words over the men still are. `python3 check.py` fails a painter of the prologue that sets
type (`typeset`); Act I's painters are let off by name until they are done.

- **How a letter is made.** A skeleton of strokes (`CAPS`; the Lantern's `LANT`, the desert elves' `REED`, the cars' `LIVERY`; `RUN` for a hand that
  never leaves the word), a hand that goes over it (`HAND`: the pen's width and angle, its flare, how a corner is turned, how far it wanders), and
  what it is made of: `leaf` (gold on a board or glass), `paint`, `tube` (neon), `elven` (light in the glass), `cast` (metal on pins), `cut` (into
  metal or stone), `stencil`, `vinyl` (cut from sheet), `mosaic`, `chalk`. `size` is a capital's height in world units, y its baseline.
- **To make one fit**, `fit(text, size, width, {hand})` narrows the letters to about three quarters first and only then makes them smaller. A sign
  that is read is 12 units tall where there is room for it (`drawing-rules.md`).
- **What it costs.** A sign goes into its place's still layer, so it is painted once. What is drawn every frame takes `mark` (one flat fill of a kept
  outline) or `sprite` (worked once on its own sheet). The others work on a sheet of their own: never in a frame.
- **Who makes what.** The Avenue's shops: each trade its own painter, board and colours, with a picture of what it sells (`shop`, `pic`). The Lantern:
  its own capitals, in leaf, brass and tube. The elven houses: `elven`. The old line: the family's tiles and their cup (`tablet`, `roundel`, `cup`),
  with Hallowell's black plates bolted over (`plate`, `plateOver`). Hallowell: cut brass and his H. The Constabulary: a stencil on the carrier and the
  barriers, cut letters on the cars.
- **What they say** follows the lore: CONSTABULARY and not POLICE, no French, a cafe is a Perch Coffee. The Sareths' line carries their cup where it
  had an H.
- **The cars' word** (asked for the same day: "more like professional lettering"): solid navy, nothing worn. `part` opens the word where the doors'
  shut line (x 167.2) goes through, so it cuts no letter: after the T on the side whose nose is to the right, after the B on the other. Move the
  line, the size or the place of the word, and the gap has to be found again.
- **The 3D places** take the same signs: spike/three/plates.js has `word` (the stencil) and `livery` (the cars); station.js, train.js and lobby.js
  call `EnvSigns` themselves, and so does the crates' sheet (`crateSheet`, env_props.js: scene-under-the-city.md). In a frame whose y goes up, turn it over first (`scale(1, -1)`).
