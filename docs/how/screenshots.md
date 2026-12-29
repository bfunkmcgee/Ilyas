# Tools for looking at the work

## Screenshots
Build a copy first (`python3 build.py --qa`) and point the tools at it with `PAGE=uiwork/qa_test.html` so checks can run meanwhile.
- `node uiwork/film.js <out> <stage> [--list] [--scene intro|outro|<set piece>|none] [--shots a,b] [--fight secs] [--fps 60|30|12|6]
  [--size 412x714] [--join secs] [--reduce]` (since 28 December 2026, for the cinematic reviewer): a scene filmed from the published page
  as a player sees it (the 3D, the layers, the bars, his pace of the lines). Its shot list with lengths and words (`--list`, seconds), a
  board of every shot, the two pictures either side of each cut, every picture of a shot in a strip, film.mp4, and at 60 a second the
  joints that jump, the feet that slide and the pictures that pop. It goes through once undrawn to learn the shots, then again and draws
  only what is asked for. `node uiwork/film.js <out> --close 21.33,21.38 [--box x0,y0,x1,y1] [--name x]` puts pictures already filmed side by
  side, enlarged. Its head says what each number is worth. Nothing fails. It films ragdoll-skirmish-lab.html as it stands: build first.
- `node uiwork/survey.js <out> [w h dpr] [grounds]`: every ground at a fighting moment.
- `node uiwork/story_tour.js <out> [w h]`: each story stage in its fight and opening scene.
- `node uiwork/stage_shot.js <out> <stage> [frames per still] [stills]`: one stage stepped.
- `node uiwork/hud_shots.js <out> [states] [land,port,desk,tab] [arena]`: the HUD as a player sees it.
- `node uiwork/focus_shots.js <out> [sizes]`: the top bar with a crowd. `node uiwork/fx_shots.js <out> <arena> ...`: hits and magic.
- `node uiwork/beast_studio.js <out> [K] [stage] [frames per still] [stills] [moment]` (since V113): a stage's fight stepped, and at
  each still every goblin, the lizard and Ilyas drawn again by their own painters on a plain card at K pixels a unit (under 3.4 the
  game's own detail, 3.4 and over a close view's), one file each and strips.json listing them. `node uiwork/beast_shots.js <out> [w h
  dpr] [stage] [frames per still] [stills] [moment]`: the same stills as the player sees them, the frame and a crop round each beast.
  `node uiwork/beast_turns.js <out.png> [K] [stage] [moment] [yaws]`: each beast drawn turned at several yaws, side by side.
- `node uiwork/look/lineup.js <out> [K] [arms]` (since V115): the cast's line-up. Everyone the prologue fields (every named elf, three
  of each crew), the named elves it does not, and Amri, stood easy on the lab's field and drawn each on a card: filled black at K
  pixels a unit, black again at the two sizes an upright phone draws them, and as the game draws them, named (lineup.png, the
  cards, lineup.json). It prints how alike each two named figures are at the push-in's size (the share of their two outlines
  they have in common, feet together) and the closest pairs. `arms` 1 leaves the weapons in their hands. About a minute.
- `NODE_PATH=node_modules node spike/layers/scenes.js <out> [w h dsf] [id ...]`, then `python3 spike/layers/scenes.py <out>
  [--sheets]` (since V118): the layers across the story. Every stage the look review visits (default: the prologue's 21), at its
  moments, in the published page through Phaser (in software here: about 25 minutes for the prologue at 412 x 714 x 2), pictured
  four ways: flat, flat again, on the sheets with every effect off (`plain`) and in layers as the page is by default; with the
  two sheets as painted (`_plate.png`, `_stage.png`) and scenes.json (the place's key, the view, the floor's rows, every figure's
  box, what was on). scenes.py says where `plain` is further from `flat` than two flat paintings are from each other (mean over 1
  of 255, or the 99th percentile over 12), and with `--sheets` lays flat and layers side by side (pairs-N.jpg). `FIRST=1` shoots
  each stage's first moment, `ONLY=flat,layers` those ways alone.
- `node uiwork/look/levels.js <out> [w h dpr] [id ...]`, then `python3 uiwork/look/levels.py <folder> [--sheets]` (since V118): the
  levels of detail across the story (the drawing's rule 13). levels.py reads a scenes.js folder by its two sheets (the people and
  the things where the stage is painted, the set, the floor and the top on the place alone) or a levels.js folder by its whole
  pictures (the game's own, Phaser's view off: quick, and right for a wide screen's sizes; the fight's words and bars are in
  those). For each frame: pixels a unit, the people's level, how far the place is enlarged, `busy` and `loud` for each part, and
  marks where rule 13's shares do not hold (soft, things, set, floor, calm, top); levels.csv beside the stills. Nothing fails.
- `node uiwork/look/detail.js <out> [w h dpr] [day|dusk|night]`, then `python3 uiwork/look/detail.py <out>` (since Nov 14): the levels
  of detail, read in the yard (the drawing's rule 13). Stills of its walk about with Ilyas at one mark and the view at three widths
  (an upright phone: 640, 440 and 280 units across; a wide screen: 900, 600 and 420), each with its pixels a unit, the scale the
  place was painted at (`sceneScale`) and the boxes of every figure, the barrels, the rain barrel, the woodpile's log ends, the
  pump, a wall, the roof, the floor and the Pit's far wall (`BOXES`, in the picture's own units; a box holds some of what is
  behind its thing, and a walk-about marker inside one reads as a loud mark: the woodpile's and the pump's are set clear of each
  other and of the markers). detail.py prints, for each still, the level the figure kit draws people at, how far the place is
  enlarged, and each box's `busy` (the mean step in lightness between neighbouring pixels, times 100) and `loud` (the 95th
  percentile of those steps), loudest first. Nothing fails; about half a minute an hour.
- `node uiwork/look/figsheet.js <out> [K] [easy|guard] [cast|pit|all]` (since Nov 10): everyone the cast's painter draws (the
  line-up's people and the Pit's, three each of its beggars, townsfolk and children) and Ilyas, each on a card as the game draws
  him and again with the finer figures on (`FigKit.fine`), one above the other on sheets of five (sheet-N.png; cards/<id>.0.png
  and .1.png). easy: standing easy, their weapons hidden; guard: in their guard, armed. K 2 is an upright phone's push-in.
  `FINE=1 node uiwork/beast_studio.js ...` shoots the beasts with it on. Half a minute.
- `node uiwork/pose_light.js <out.png> <ground> kx kz ex ez`: two fighters placed by hand. `node envx/game_shot.js <script.json>`:
  scripted steps on the game's own canvas. `node uiwork/shots.js <prefix> w h dpr [mobile] [load|fight|story]`: the real page.
Look at the pictures at phone sizes (390x844 upright, 844x390 sideways) as well as desktop.
- `node uiwork/look/audit.js <out> [w h dpr] [ids]`: the look audit. Every place the game draws (the story's stages in order and the
  lab's own grounds) at set moments on auto, shot as the player sees it (412x714 upright by default), with each frame's numbers in
  audit.json from the game's canvas between the bars: its average colour and what its light is made of (six clusters of the lit
  pixels), how light, how varied, how saturated, how much of it is flat black (`empty`), how much of Ilyas's outline reads against
  what is next to it (`hero.read`, with the marks on the fight hidden and only what of him shows; `hero.Lb` the ground round him;
  the style guide's rule 8, below), what it costs to draw, and the fight's words over the fighters (`words`: how many are drawn and
  how many the game has said; rule 7); a quarter-size picture of the canvas and the frame round him at full size. It ends with the
  most words drawn at once and the frames that break rule 8. The fast-forward to each moment is not drawn, then two seconds are; the fall is
  drawn all the way. About a quarter of an hour for all 65 frames at 412x714. Each frame's cost is the median of 6 draws (COSTN=<n>
  for more: single draws here wander by several milliseconds; compare two builds with them timed by turns, below).
- `node uiwork/look/push.js <stage|lab_arena> <outprefix> [w h] [reduce]`: the push-in as a player meets it (since V74): the fight
  run to his turn, a move picked, the action played on in real time with his opening cards answered; shots of his turn, the action
  with no card up and his card up, with the camera's numbers, the layer's foot, scale and paint time, and `empty` below the top bar.
- `node uiwork/look/vargo.js <page> <outprefix> <w> <h> <dpr> [marks]`: Lamplight Street from its intro to its outro at its moments on
  auto (since V75): Qadir at his door, the fight, the coat swept back, the pin, the toss, the turn and throw, the blast at 0 to 3 s, the walk in.
- `python3 uiwork/look/hues.py <out>`: from an audit's canvas pictures, each frame's share of the style guide's four colours (gold,
  sodium orange, cyan, white) in its lit picture, into hues.json; the guide's colour checks read it.
- `python3 uiwork/look/faults.py <out>`: the drawing guide's two picture faults in each frame, into faults.json: flat lit patches
  over 2% of the picture (a bare gradient sky counts) and bands that repeat more than once across it. The gilt's bays and the
  underground's ribs repeat by design; whoever reads the result marks those.
- `node uiwork/look/lines.js <out> [w h dpr] [ids]` then `python3 uiwork/look/lines.py <page> <out>`: every stroke's width in world
  units where it lands on the screen (through the still layer, sprites and offscreen bitmaps), put down to the lineWidth assignment
  that set it (file, line and column): its median, least and most, colour and alpha, and whether it meets the drawing guide's rule 2
  (1.5 units; 1 for a highlight). `LWF=<file>` ({"line:col": k} for the page the run uses) previews a change to those assignments.
  A sprite's pixels a unit are read each time it is set down on the game's canvas (since V117). Before, the last camera's pixels a
  unit were set against the least and the most the sprite was ever scaled by, which is the same thing only while the camera's
  width holds still: where it changed between a place's moments, every line in a piece read thinner than it is (the yard's
  pieces at 1.57 units read .88).
- `python3 uiwork/look/review.py [out] [--judge] [--analyse] [--retime] [--no-desk] [--keep-lines "why"]`: the look review (since V88;
  `python3 test.py look` runs it alone into test_out/look and keeps its pass in test_out/passes.json, which `--status` checks;
  `--analyse`, since V99, reads the pictures already taken again and judges; `--retime`, since Nov 8, times the costs again too). It
  takes the audit at 412x714, the audit at 1280x800 and the line widths together (since Nov 8: the phone's audit ran alone while its
  own timings alone chose the frames to time again, and left one of the two cores idle for nine minutes; the pictures come out the
  same however busy the machine is), then the colours and the picture faults, and times again by turns against the fall
  (`costs.js`), alone, the phone's frames: those kept for their cost, those the last review timed at 85% of the fall's dearest frame
  or more, those it did not shoot (a new place or moment), and those at 85% or more in this audit's own timings (a single timing
  there wanders by a third, and is taken beside the other two steps now: a frame near the line came and went from the list, and its
  keep was named as no longer needed). Together the three took 13 minutes in the first review so run, against 9 and 10 one after
  the other, and the review 20.6 minutes against 25; beside the other two the audit's own timings run up to twice their worth (the
  fall's four 32.5 to 60.7 ms), so they flagged five frames more that came in at 72 to 86% of the line by turns, a minute's timing,
  and a frame far under the line that a change makes dearer is caught by them less surely than before: the places' check times
  every frame of the places it is given. `--places id,id` (since Nov 8, `python3 test.py places`) is the
  places' check: the same steps and rules for those places alone, into test_out/look_places, its three shooting steps together and
  every frame of theirs timed against the fall (`--no-cost` leaves the timing out), the rooms rule only over the rooms among them;
  never a pass, and it names no kept entry of another place's as no longer needed. Then it fails a frame
  for each rule it breaks, on a line starting FAIL: black (the style guide's rule 1: 5% at most, in the action and the scenes),
  outline and ground (rule 8, as the audit judges them), cost (rule 6: no more than the fall's dearest frame timed by turns, 5%
  over being the timing's own wander), gold (rule 3: under 1% in each frame of Act I lit 2% or more), rooms (rule 3: across the
  lobby's frames and across the office's, gold at least matches sodium), words (rule 7: two), flat and repeat (the drawing guide's
  rules 5 and 6, from faults.py), thin (rule 2, faint lines aside) and errors (a page error, a moment never reached). It writes
  review.json: every frame's numbers, pictures and verdicts (the lookbook's source). What has been judged and kept is in
  uiwork/look/kept.json (by rule, then a frame, a frame at one size such as `night_t15@1280x800`, or a place, each with its
  reason; a flat patch up to a share of the picture and above a row) and kept_lines.json (each thin line kept, by its file and the
  source round its lineWidth, with its reason); a kept entry nothing needs any more is named, so the lists stay true. `--judge`
  judges a folder again without running anything (after a change to the lists); `--keep-lines "why"` adds the thin lines a run
  found to kept_lines.json with that reason, once they have been judged; `--no-desk` is a partial review, never a pass.
- `python3 uiwork/look/lookbook.py [review folder] [out]` (test_out/look, test_out/lookbook): the lookbook (since Nov 4), every place
  beside the frame of its kind (the style guide's rule 2 and its place table: set pieces beside the fall, rooms and the underground
  beside the lobby, the city at night beside Lamplight Street in the rain, the Pit and its rooms beside the stairs at dusk), each
  with its frames, the review's numbers and its word, and a verdict by eye (holds, mixed, falls off) with notes; the four frames
  to match, the colour script in story order (each frame's light and its gold) and the review's rules. It is built from a look
  review's folder and uiwork/look/lookbook.json (the places, their kinds and frames, the verdicts and notes, judged by eye at V88,
  the 13 mixed ones again at V90, all 41 again at V144: judge a place again when it changes), into index.html and img/ (each frame's phone still at 618 by 1071, a small one, its wide
  one at 960 by 600; about 10 MB).
- `node uiwork/look/costs.js <out.json> <frame,...> [w h dpr]`: frames held where the audit shoots them, each in a page of its own,
  timed by turns against the fall as it plays drawn all the way: at each of its four moments the held frames one after another,
  the fall before them and after every `FALLEVERY` (3), round after round until `ROUNDS` (3) rounds and `SPAN` (20) seconds have gone
  by, each timing the median of `COSTN` (6) draws. Since Nov 8 a cost is the least of its timings, a frame's over all four stops
  and the fall's at its dearest moment: the cost the review judges. This machine runs everything a third to a half slower for
  seconds at a time, sometimes for minutes, the frames held beside the fall as much as the fall: in four runs of the fall on Nov 8,
  nine timings running at each moment, t24 read 35 to 69 ms in one and 47 to 52 all through t37 in another. The median of the
  fall's three timings a moment, as it was, made its dearest frame read 34.8 to 51.9 ms in V105's and V106's reviews; the least of
  timings spread over the stops read its t24 at 34.7 to 36.7 in those four runs, and the Lantern's x1.4 held beside it at 1.56 and
  1.51 of its dearest. (A forced garbage collection before each timing changed nothing; the held pages idle cost the machine under
  2% of a core; each has a renderer of its own.) A frame the review would fail on its cost (over the fall's by more than 5% and
  past what kept.json keeps it to, `KEPT=<file>` for another list) has a second look: a held page can draw slow all through a run
  (the line's o8 read 60.1 ms at the least of its twelve timings in one, where a page of its own read 43.5 to 44.6 and the runs
  either side 46.1 and 47.1), so its page is made again and timed `TWICE` (12) times, the fall before each where the fall stopped,
  that stop taken to the fall's dearest as the run read the two; the lower reading stands and both are kept (`first`, `again`).
  The first three reviews so timed (Nov 8) read the fall's dearest frame at 34.6, 35.2 and 35.0 ms.
- uiwork/look/places.js: the places and moments the audit, the line widths and the costs visit, Act I and the family's rooms, and
  the page's fake clock, dice and moments. In these tools the page's own clock (`performance.now`) follows the fake one (since
  V88), so what the drawing times by it (a struck man's flash, a layer painted again once the zoom holds still, the shake) comes
  out the same however fast the machine runs; the cost alone is timed by the real clock. The fake clock starts at the same reading
  every time (10 s, since Nov 8): it started a second past the real clock's reading, and what the drawing swings by the clock's
  reading itself (the shake's swing, `Math.cos(performance.now()*.05)` in sk_ui.js, a pulse, a hover) came out a little different
  in every run: the cradle's f3, shot in a shake, a few pixels over each time. Every frame now comes out the same from run to run,
  the three shooting steps of the places' check run together included.
