# The Avenue

- **The street is rendered (since V139, asked for).** What a player sees is pictures of a 3D model of this same street, made into the same
  bands (`strips()`, `AV()` in envx/env_chase.js). Its files, how to make them again and the hooks are in `spike/avenue/README.md`; the method
  is in [rendered-places.md](rendered-places.md). The blocks, their order, the scroll, the lamps' light on the figures and the lanes below are the
  painted street's and hold for both. The painted street is seen until the pictures are read (that starts before the title is up) or
  with `?street=painted`, and the signs and shop windows in the pictures are cut from it: a sign, a shop or a house changed in the painter
  wants the blocks rendered again. The clock on the rendered street says a quarter to midnight, as the story does; the painted one's says nine.
- The avenue (envx/env_chase.js; since V85, asked for: one block of shops came round every second and a half): the street's strip
  is three blocks of 1560 (`VARS`: each one's row, lamps, the gaps where the city behind shows (`sq`), its marquee (`marq`, `cine`)
  and what stands on its flags), painted once each (`ST.streets`) and set side by side in a seeded round of 24 with no block twice
  running (`SEQ`, `seqAt`, `streetBlocks`, `blitOne`; a block's device pixels follow from the first one's, so no seam opens). The
  first block is the old row; the market end has a florist, a chemist with his carboys lit, the Bank of the Towers, a vintner,
  Kestrel Gardens behind their railings, a jeweller, the elven teahouse Ithrel, a clockmaker and a bakery shut; the theatre end a
  noodle house in yellow neon, a newsagent, a building site behind a hoarding of bills, the chapel of the Lamp with its rose window
  lit, a hatter, the Royal, a grocer shut, the Maison and a tobacconist. `light(f)` and the lamps' flames follow the blocks. Our own
  kerb is three times as long (3510) and laid out from its seed: bollards in twos and threes, pillar boxes, the pavement's lamps,
  benches and fire points. The strips take about twice as long to make when the stage starts (about half a second here).
- (Since V129 the whip lands under the viaduct, not on the ramp's top, and what leads up to it is the pack leader's: scene-ride.md.)
  The whip from the Avenue into the Tower Road (since V111, asked for: Ilyas rode out of the picture and it went to black before the
  ramp faded in): as he opens it up and goes out of the picture, the camera whips round after him (the Avenue's outro, `CHASE_WHIP`
  .4 s: its x to the right, the road going by six times as fast, `S.whip.amt` up to 1), and the Tower Road starts inside the smear,
  with no black (its setup leaves `S.fade` at 0 when `S.whip` is there): its intro cuts to the first shot with its band at once
  (`S.camCut.snap`, sk_storyui.js), lets the smear go and fades the Avenue's last picture laid over the first ones (`S.whip.mix`). The page draws it (`drawWhip`, sk_storyui.js): the picture squeezed and
  stretched back along the way it turns (`whipSmear`, halvings of `WHIP_HALF`), and the old place's last picture kept at a quarter
  size until the new place's are drawn. `S.whip` lasts only into the stage it whips toward (`storyDuel`), and a skip, a retry or a
  chapter started at the Tower Road come in from black as before. With reduced motion there is no smear, the old picture only
  fading. The ambient bed is the Avenue's in both, so the sound runs on.
  The smear is of the game's own canvas, which on the sheets holds only what is over the figures, so while `S.whip` is on the picture is painted flat (`why`,
  spike/layers/layers.js; V137: with the sheets on there was no smear before).
