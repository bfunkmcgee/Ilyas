# The drawing's rules (the drawing guide)

**The drawing's rules (the drawing guide, approved Nov 2).** How things are drawn; the guide has the tables and the examples.
1. Detail follows depth in five tiers: far (shapes and lit specks, within .15 of the sky behind), the set (the most detail, above
   the fight), the fight (the figure kit's), the floor (calm: one material at low contrast, .2 to .4), the foreground (big dark
   shapes over the fighters, never across a head, at most a tenth of the screen's width each). The set is quiet right behind the
   heads.
2. The phone sets the scale: the smallest mark is 1.5 units (1 only for a highlight on a lit edge); one repeat of a texture is 4
   to 40 units; fine texture is baked into tiles (env_tex.js), never drawn mark by mark in a frame; still layers are painted for the
   push-in's closest view (about 2.3 pixels per unit); a sign meant to be read is at least 12 units tall.
3. Four worlds, four shape languages: the gilt upright, exact, mirrored; the city ordered and worn; the underground ribbed, tiled,
   in a steady beat with breaks; the Pit crooked, patched, stacked, never square, no straight run over 40 units unbroken.
4. Every object is built in eight steps: silhouette, planes of light from the key, its material's tile, structure, ornament, the
   world's wear, a light catch with a contact shadow, then the tier's air.
5. One tile and one light behaviour per material (the drawing guide's table), and no flat fills.
6. Machine-made things may repeat exactly, lived-in things never; a tile repeats no more than once across 900 units; the Pit's
   pieces vary by up to a quarter in size, 6 degrees in lean and two fifths in spacing; every choice comes from a seed.
7. People who are not fighting are drawn with the figure kit's planes and rim, busy and in overlapping groups; world text is
   drawn by hand in what it is made of (signs.md; Act I's still in Alegreya SC), never the HUD's Barlow; props tell the place's story or serve the fight.
8. (Added Nov 14, asked for, from the yard's rounds; judged from stills, not measured by the review.) The man is the measure:
   Ilyas stands 154 units (knee 45, hip 78, shoulder 126), so a metre is about 85. A thing's size is its size in life, and he is
   shown standing beside each new thing before it is detailed. A thing is made bigger about its foot (`zoom`, a layout entry's
   `k`: the entry holds the real box), and what the game touches (a grip's height, a stair's rise, a block, a shadow) reads the
   same entry.
9. (Added Nov 14.) Room on the floor: about a quarter of a walked floor under things, three tenths at most (the yard's south read
   as crowded at 32% and 41% and right at 25% and 29%: the share of the floor's rectangle its blocks cover), with the sizes
   settled before the floor's extent. A thing h high at depth d hides the floor back to d + h/.75: in front of a fight's floor
   nothing stands over .75 x (DEP_MIN - d), height goes far off or past the floor's sides, and nothing stands where a taller thing
   hides it.
10. (Added Nov 14.) Pieces and the still picture: what a man can walk behind is a piece at its foot's depth, with its shadow and
   what moves on it; a thing that runs from near to far says it has no depth of its own. The place's light lifts every dark: what
   stands along a wall is painted again over the light (`crisp`: .62, .5 at night) and throws its shape on the wall (`thrown`), a
   dark that must stay is drawn after the light, and a thing near the still picture's sides is a piece. A thing steps from its
   ground by about .08, and nothing dark stands hip high behind his marks.
11. (Added Nov 14.) Small things that move: from the game's clock and a hash of the thing's number, never the dice, and what they
   keep is the painter's own; one wind for a place; by the hour; tall growth only where no one can get behind it; a thin thing a
   filled shape (a blade wide at its foot; a stroke in the floor's plane 1.75 units); only the still ones under reduced motion;
   all inside the place's cost.
12. (Added Nov 14.) A new place, in order: the layout as data with the floor's cover counted; the block-out with Ilyas among the
   things, shown before any detail; heights and sight lines; the pieces; values under the light at each hour and at his marks;
   each thing in the eight steps, with `python3 test.py places` run alone as it grows; the lamps; the small things; shots and
   hands; the place's review and stills at both sizes by each hour.
13. (Added Nov 14, asked for: rules for the detail of characters, props and places. Read with `uiwork/look/detail.js` and
   `detail.py` and judged from stills, not measured by the review.) Levels of detail. Pixels a unit set them: an upright phone
   shows .9 (the widest fight) to 2.0 (the push-in) and 2.7 to 2.9 in the yard's close shots (280 to 300 units across); a wide
   screen 1.4, and 3.0 in a close shot (420 across). People are drawn each frame at the view's own pixels, at the figure kit's
   levels (game size under 2.4, close to 5, portrait over; the beasts' steps are .9 and 3.4): a new mark goes into the level whose
   lowest scale shows it at 1.4 pixels (1.5 units, .6, .3), what tells a person apart is drawn at game size, and detail asked for
   on a person goes into the close level (a cast figure may cost 1.2 ms at game size, Ilyas 1.5). A thing is blocked, lined, built
   or lived in, and nothing shown stops at lined (the ramp in V110 and the barrels in V118 came back from there, and what went on
   was how the thing is built, not finer marks): a seam is the edge between two parts, each with its own tone; three to seven
   parts a side, each 4 to 40 units; a mark grows with its thing (`zoom`: the yard's stand at 1.3 to 2.1 times their drawn size,
   a 1.5 unit seam at 2 to 3.2) and a thing made over twice its drawn size is drawn again; what he uses, what a line names and
   what a shot closes on is lived in, things side by side carry one level, and detail goes into the pieces and the still picture
   before anything drawn each frame. The order of loudness (`loud`; the yard at the walk's view on a phone by day): Ilyas 12.4,
   Tamm 10.8, the woodpile's log ends 11.6, the other things 8.8 to 9.5, roof and wall 4.4 to 6.1, the Pit's far wall 5.4, the
   floor 1.1. No thing is louder than he
   is, walls and roofs are at half of him or less, the far no louder than the walls before it, a walked floor at a sixth of him
   or less and under half as busy as the walls, and each hour keeps the order. A place is painted for its closest shot: the still
   picture and the pieces are painted at 2.4 pixels a unit at most (`sceneScale`, for the push-in; 1.8 on a 1280 wide screen), and
   until that changes no new shot comes closer than the painting (343 units across on a phone, 723 on a wide screen). Open: the
   yard's close shots enlarge the place 1.2 times on a phone and 1.7 on a wide screen under people drawn sharp (every shot of
   the yard on a wide screen but the whole yard's is closer than its painting); the woodpile's log ends are louder than Ilyas at
   dusk (13.0 against 11.3) and busier than he is at every hour; and the calm floor the drawing guide planned as a check (the
   floor no busier than half the set) was never built into the review.
   Since V118, read across the prologue (`uiwork/look/levels.py` on the layers' two sheets, the place and its people apart; the
   review, https://claude.ai/artifact/CKH5Ki5KBeLV89pCFqFMHc, has every scene). In the published page people are skins
   (spike/phaser: each painted once at six pixels a unit at the closest detail), so they are sharp to 6 pixels a unit in every
   view, and the kit's levels are what a figure is where its skin does not cover it. Read on the sheets the yard holds its set
   at 21 to 27% of the lead's loudness and its floor at 9 to 16%; the prologue's places lit by lamps hold the set at 50 to 92% and
   the floor at 15 to 62%, most of it light and its reflections on wet ground. The shares above are the Pit's by day: a place lit
   by lamps is not judged by them yet. Open across the prologue: the close cuts that enlarge the place (on a phone the roof 1.22,
   the kitchen 1.18, the line 1.12, the fall 1.49; on a wide screen 1.5 to 2.0), the underground's mosaic floor (as busy as its
   wall or busier, at 54 to 62% of the lead), the gilt lift door behind the lobby's fight (the set at 77 to 86%), the
   checkpoint's people at 1.0 to 1.2 pixels a unit against its set at 90%.
14. (Added Dec 28, asked for.) In a place made of pictures (picture-places.md) the model or the picture gives a thing its light, wear and
   material, in place of rules 4 and 5 (the eight steps, one tile a material), and its grain may be finer than rule 2's tiles. The rest
   hold: depth's five tiers with the calm floor, the smallest mark that means something at 1.5 units, the worlds' shapes, the man as the
   measure, room on the floor, pieces at their foot's depth. Whatever moves, burns, breaks or is walked behind is a picture of its own,
   and each broken or turned-over state is modelled, not the whole one tilted.
