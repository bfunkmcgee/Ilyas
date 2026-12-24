# The flow test's parts

- The flow test (sk_flowui.js, sk_css_flow.css, tools/flow_test.py; since Nov 10, on the branch claude/flow-test, asked for: a
  test fight to try a quicker fight and a smaller HUD before any of it goes into the game). Measured first over the 36 lab fights:
  a fight is about 22 turns and 51 s of action with 28 prompts for the player (10 of his own moves, 7 answers, 11 openings), a stop
  every 1.8 s; on an upright phone the HUD was 56% of the screen on his turn (116 px over, 359 under). All of it is off in the
  game's own page (`FLOW.on` false: checked). `python3 tools/flow_test.py [out] [page]` makes the test's page (the built page with
  `FLOW_TEST` set ahead of its script; `--wrap` for an artifact), published as its own artifact, "Ilyas: flow test"
  (https://claude.ai/artifact/9PVwXBG7Sox2gZ1gwnUwqM, slug 43ed4ea0-2ec0-4a84-b907-ad35789d3414; index.html and sfx/ only, no
  song or voices: publish index.html again with its live version as `base_version`). It opens on a lab fight in the street and
  has a Test button under the top bar: five parts to switch (kept in localStorage `sk_flow`), three fights (Qadir and his crew;
  the three elves; a runt, a skulker and a brute, made goblins in the lab by setting `beast` before `restart`), a count of the
  fight's prompts and the seconds spent on them. The parts: `quick`, an answer to a blow as a row of chips, 1.15 to 1.55 s, the
  game running on at .22 (`openScale` in sk_ui.js, .08 in the game), his own read's pick marked from the start (`o.flowPick`:
  `aiOpening` thrown when the prompt comes up, where the game throws it only when the window runs out) and taken if the player
  lets it go (the `tickOpening` wrapper); `follow`, a routine opening (`FLOW.routine`) the same way in .95 s, the full card and
  the slow time kept for a man Broken, a Flow link, a hold and a tandem; `dock`, the upright phone's dock and top bar smaller
  (116 and 359 px to 94 and 231: moves in two lines without the technique's name, the style beside the stances, a one-line tip);
  `labels`, an enemy's plan as one line (`flowLabel`, called from drawLabels); `build`, `ANIM_BUILD` in sk_anim.js (off in the
  game): a man's pace and reach by his bulk through `styleMoves`, a goblin's by its kind, never Ilyas's, and a blow's plain
  variant weighed down as rank rises. The rules are the game's: every prompt is still offered with the same choices and costs.
  Not in it: queueing a move during the enemies' turns (the upright dock drops away then), a tap on an enemy to strike, moves of
  a rank's own, Ilyas's motion by his style's level. Suite: `flowpage` (sk_flow_page.js, 18 checks: off in the game's page; the
  test's page, each part, the panel, the three fights). If it is approved, the parts become the game's by their flags, and the
  timing of `build` moves every seeded fight (the look review's frames with it: Pitfalls).
  Since Nov 10 the published flow test also carries the Phaser look test (asked for: to feel those changes in the flow test): the
  page shown through a Phaser scene, glow and a grade over it, and Ilyas drawn from art pieces on the ragdoll, each a switch in the
  Test panel. It is added after the build by `spike/phaser/build_spike.py flow-test.html flow-phaser` and touches no file of the
  game or of the flow test: `spike/phaser/README.md`. Later that day the drawn Ilyas was made to cover every state the game draws
  him in (asked for: all the other art he needs): turned through a spin, the coat's damage, one arm, the Pit's clothes and all 26
  pieces of gear, the gear screen's views. `node spike/phaser/check_skin.js` plays at every chapter and counts which figure drew him.
  That night the finer figures became a sixth part of the test (`fine`, on; asked for: every character model's drawing improved):
  the switch sets `FigKit.fine` (above, under the looks), so the cast and the Pit's people get their hands, boots and faces there,
  the beasts the finer rim, and Ilyas, drawn from his pieces in that page, only where the painted figure still draws him.
  Nov 11: the cast's skins (above, under the looks; spike/phaser/README.md) are a fourth switch among the Phaser test's own,
  "Everyone else skinned", on.
  **Since V116 all of it is on in the game's own page** (asked for: "push all to main and the next version", "also the other test
  work"). `build.py` writes ragdoll-skirmish-lab.html with `FLOW_GAME` set ahead of the game's script (`FLOW.on` and `FLOW.game`:
  the six parts on, their panel the game's "Options", nothing opening by itself) and, after the script, Phaser (vendor/phaser.min.js,
  4.2.1, MIT) and spike/phaser's skin_kit.js, skin_art_body.js, skin_art_head.js, skin_art_pit.js, skin.js, cast_skin.js and host.js
  (`game_page`, `LOOK_PARTS`): Ilyas from drawn pieces, everyone else skinned, the picture shown through Phaser with its glow and
  grade, each with its switch under "Look" in the panel, all on, remembered (`sk_flow`, `sk_phost`). The look module lets the drawn
  figure's helpers out itself now. **test_page.html has none of it** (neither flag, no added script): every browser check but the
  flow page's runs the game as it was to V115, and so do the look review and the timing checks. What is on in the published page is
  checked by the flow page's suite, by `node spike/phaser/check_skin.js` over every chapter (copy the page to spike/phaser/out/
  and give its name as SK_PAGE), and by play. Known and shipped at the user's word: a skinned cast figure costs about 1.9 ms to
  draw here against the 1.2 ms the timing check allows a painted one, the skins are side view only (a spin shows the painted
  figure), and no phone's frame time has been read. The folder keeps its name for now.
  **Since V118 the page also carries the drawn movement and the layers** (asked for: "commit all the visual and animation work we
  have done", then "go through the whole prolog scene by scene and implement all the visual effects"). `game_page` adds three more
  parts after host.js (`MOVE_PARTS`): spike/motion/motion.js (the figures drawn in the pose itself, `MotionTest`), spike/layers/
  layers.js (the picture handed to Phaser on three sheets, with focus, dust, far walls that slide, the finish's bloom and the
  lamps as lights, `LayerTest`) and spike/layers/options.js: their three rows (four since V128, with "3D figures": figures-3d.md) under "Look" in the panel (Drawn movement, Depth,
  Lamplight; `LOOK2`, kept as `sk_look2`; `?motion=`, `?layers=`, `?lamps=` 0 or 1 for the tools) and the easing for a slow device
  (while the picture is in layers and three readings two seconds apart show most of the last 120 frames over 20 ms and their
  average over 26 ms, `PHOST.slow` and `PHOST.avg`, the layers are stepped down once, for the rest of the visit: the lamps and
  the soft things, then the focus and the sliding walls, then flat; a box ticked by hand ends it, and the next visit starts whole). The yard's painter is open
  for the layers in its own source since then (envx/env_yard.js, "THE LAYERS", and sk_lightui.js `put`: the 21 patches
  build_layers.py made on the page; without the page's `globalThis.__lyp` every line paints as before), and the two test pages
  are the published page with their panels after it. **test_page.html still has none of it.**
  Across the prologue (`node spike/layers/scenes.js`, `python3 spike/layers/scenes.py`: every stage at the look review's moments
  through Phaser, flat, on the sheets with every effect off, and in layers): 17 of its 21 scenes are in layers. The fire on the
  lift, the Lantern going up and the shaft alight stay flat (`FIRE`: a light drawn among the figures falls on a clear sheet and is
  laid over the plate plainly, and those three are all fire: 2.5 to 6 of 255 off on average), and the fall finishes its own
  picture (`post`). What the pass changed in layers.js: a set piece's streaks are made in `light()` (the road at sundown fell back
  to flat for them), and the game's own finish on the top sheet goes without them (`EnvLook.finish` wrapped: it colours the
  streaks by multiplying, and over a clear sheet that laid the colour itself over the whole frame, a veil a quarter thick); every
  place has its focus (`PLACES`: a fight's wall is its set and stays as sharp as the floor at its foot, `room` 0, and what rises
  beyond it goes soft to `cap` .5 of the full softness, so the tower's H is still read); dust is the yard's and, as a foot's puff,
  the road's at sundown and the field's (`AIRS`: the game's light module, sk_lightui.js `SC`, has its own motes, mist, rain and
  fireflies everywhere else); and a place that lists no lamps has them read off its own picture (`seeLamps`: the plate at a
  sixteenth the size every fourth frame, once they are found and the camera rests every thirty-second since V126, its small bright spots, four at most, kept by their place in the world and eased in over
  half a second, each at a fifth of a lamp's strength on the stage alone; none where an eighth of the picture is light, a day or a
  sunset). The far walls slide, the ground takes the lamps and the things go soft by their depth in the yard only: a place gets
  those by its painter being opened as the yard's is. Known: a lamp's glow among the figures is a little dimmer in layers (the
  office: 1 to 1.8 of 255 on average, up to 31 at a halo's heart); the chase's street moves between two paintings of one moment,
  so its frames cannot be compared; no phone's frame time has been read (the Options panel's line shows it).
  Checked at its publishing (Nov 14): the look review clean (15.7 min); `test.py full` with every suite run here (20 run, 13 passes
  standing: lookbook.json was edited after the candidate's push, so GitHub's passes were not taken) and the timing check alone;
  GitHub's own run of the candidate passed 31 of 32 (lookpage's check of the fall fails there, as on Nov 12, and passes here); the
  two parts' probes (motion's six scenes, the layers' seven) and `check_skin.js` on the page (27, no error); and the page opened
  as a phone opens it, with no parameter but the scene: the three switches on, the yard in layers, a device made slow stepped
  down 0 to 3, nothing kept.
  **V119 (Nov 15): depth that reads.** Said of V118: "Its hard to make out any improvements beyond the lighting"; measured, the
  place changed by 1 of 255 between flat and layers, only the people by the lamps. spike/layers/README.md, "Depth that reads",
  has it whole. In short: the focus tightens as the camera comes close (`LY.pull`: a phone's camera is 560 units across on his
  turn, 404 at the push-in, 250 to 330 in a close shot); the road at sundown, the field and the roof have far bands that slide,
  and the office's and the lobby's night cities slide behind their glass (each painter takes `only` as the yard's does; these
  bands are set into the plate each frame, `bandsBake`); a room's own lamps light the people (`roomLamps`) and its furniture
  goes soft by depth. Three faults of V118's layers were found on the way and put right in layers.js: the dark at the frame's
  edges lay over the bloom (`edgesMake`), the plate was wiped each frame where the game's canvas never is (the office's cove
  line at 100 of 255 for 240: `plateAt`, `under`), and a band cut to its own picture lost its part-clear pixels (`keepOnly`,
  full). A painter opened this way must paint the same whole picture as before: shot with the layers off against the last
  version's pictures, pixel for pixel, at the same run of moments (a moment reached by another run of drawn frames differs by a
  handful of pixels on its own).
  For the next place opened, two things the checks before publishing found: a far band's row drawn on up the frame is taken
  smoothed (`upRow`: one star in it made a line from the roof's mast to the top of a phone's view), and a band painted drawn in
  for its sliding is painted as the picture has it where motion is reduced (`flatBands`: the tower else stood a third of the
  view off its place at the ride's end; shoot a new band with Playwright's `reducedMotion: 'reduce'` as well). A third was found
  by reading the change: a `save()` and `restore()` put round a painter's live far things changed what the game drew next (see
  the pitfalls). And one thing the layers do not need: lamplight on a room's floor and walls and people's shadows from the lamps
  are the game's own already (the rooms' paintings; `castShadows`, sk_lightui.js).
  Checked at its publishing (Nov 15): the look review clean, twice (19.0 min, and 17.7 after the painters' last change);
  `test.py full` with the nineteen page suites run here and the timing check alone (18.2 min; 13 passes standing; GitHub's
  page passes are not taken, its Chromium not being this machine's), after a first run in which lookpage alone failed on its
  count of his tattoos (the pitfalls: the count is not steady); GitHub's own run of the candidate passed 31 of 32, lookpage
  failing there as at V118; `--status` clean. Of the layers: the survey of the prologue's 56 frames (ten marked for twelve at
  V118, none newly, none more than 0.06 further from flat), the device's four states in one sitting in the five places with
  baked bands, the page opened as a phone opens it and a device made slow stepped down 0 to 3 in the field with nothing kept,
  the ride's end with motion reduced, and what a frame costs here (the README has the numbers); the layers' probe on twelve
  scenes for the day's first build and on five or six after each later change, the last on the published source; the motion's
  six scenes and `check_skin.js` (27, no error), before the painters' last change and again on the published page. The survey
  and the four states were taken on the day's build before the last two changes, the costs before the last; those changes
  touch nothing these measure.
  The lookbook went with it: its notes for the five places and its date. 24 of its 91 frames came out other than the published
  ones (71 pictures, sent): 22 are of the Pit, which V119 did not touch, so they differ from one review to the next (likely
  by what is alive in them, the crowds and the birds; not run down); the other two are sundown_t16 and roof_t16, and
  sundown_t16 and a frame of the roof differed at V118's publishing too. Every other frame of the five places whose painters changed came out to the byte as
  published. So a picture that differs from the published one is not by itself a sign that its place changed.
  The fall filmed again, a fifth switch there for a morning, is the game's own scene since V116: sk_fallcut.js, below.
