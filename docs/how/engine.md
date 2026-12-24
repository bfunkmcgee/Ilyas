# The engine's housekeeping and the Options panel

**The engine's housekeeping (V122).** Asked for: four of the eight things an analysis of the engine listed ("Do 4, 5, 6, 7": the
loading screen, uploads only of what changed, the painters' garbage, one seeded dice). What each came to:
- **The dice (7).** Rule 2 has the mechanism. What a seed gives: the same fight from the same seed when the clock `S.t` at its
  start and the schedule of steps are the same (`node sk_dice_test.js`, the `dice` suite: two a side on the street, stepped as a
  60 Hz screen steps it, 29 turns, 204 stains, 21,053 dice; the same marks and the same count twice; another seed another fight;
  a whole fight with `Math.random` poisoned and `SimDice.own` set never asks it). What it does not give: a live fight again. The
  timed prompts run on the real clock (`tickOpening(rdt)`), and a slow frame changes how many steps the next takes, so the same
  seed on a phone drifts at the first prompt. A replay needs the inputs and the steps per frame logged with the seed; that is
  not built, and neither is a seed shown to the player. `?seed=<hex>` in the address sets `S.seedFixed` for a page opened as a
  file (the artifact passes no query string to its page, so it is a tool's switch).
- **The painters' scratch points (6).** `FramePts` (sk_figui.js, above the kit) hands the figure kit, the cast's painter and
  Ilyas's the same `{x,y,h}` objects frame after frame; its comment has the rules. A point from `V()` is the frame's: what is
  kept is made with `FramePts.keep` or inside `FramePts.kept(fn)`. Three things kept points and now make their own: the beasts'
  cached shapes (`P2`, envx/beasts.js, and the centre handed to `headShape`) and the cast skin's bake
  (spike/phaser/cast_skin.js, `make`). And a point carries nothing but x, y and h: h is the mark the kit and the cast's painter
  set on a surface point the body hides (a line is cut there), and the pool hands every point out with it false. Left on, it
  came back set to a painter that never sets it, and Ilyas's coat lost its piping on the highway: the look review found that
  (his outline read 64% where two thirds are asked), after every comparison made before it had passed. They had run on the
  published page, where his skin draws him and his own painter does little, at one pixel a point, where the painters leave the
  fine lines out; and the tracked points of `?vpoison` are new objects, which have no h to leave on. So the test of the pooling
  is the same build drawn twice, with the points pooled and with `?vplain` (every point fresh, as before V122), on both pages,
  at the review's phone (`VIEW=412x714 DPR=2`): `node uiwork/engine/ab.js` for each and `compare.py` between them, every frame
  the same. `node uiwork/engine/stale.js` says why when they are not: every read of a point after its frame (with where it was
  made) and everything but x, y and h set on one. `?vpoison` in the address is that tool's mode; the drawfree suite plays the
  whole game in it (since V122) and fails on a late read or on any number handed to a canvas that is no number.
  Measured with the sampling heap profiler over a street fight: 4,673 KB a frame down to 3,918 on the plain page (16% less),
  3,402 down to 2,914 on the page as published (14%). The rest is the kit's own structures (a Path2D, an object, a few arrays
  and closures a piece, each frame: `tube` 200 KB, `light` 140, `piece` 130), `Math.hypot` (170: the builtin allocates), the
  scenes' star field and ground (190) and colour strings (90); the game's own vectors (sk_core.js `add`, `mul`: 215) are kept
  by the simulation and are not pooled.
- **Uploads (5): the idea did not hold, and one small thing did.** The plan was to leave a sheet on the GPU when it had not
  changed. `node uiwork/engine/uploads.js` (kept) counts every canvas Phaser sends up and hashes its pixels: in twelve states
  (the street fighting and waiting for a tap, four rooms, the yard, the roof, the highway, the field) the page sends 4 to 9
  canvases a frame, about 1.2 megapixels at a phone's width and one pixel a point (4.7 at two), and not one sheet was the same
  picture twice running. The camera never rests (it follows the fighters, who sway while they wait: .02 units a frame), and with
  the camera held the scenery sheet still changed across its whole height (rain, lamps, light on the ground: 12% of the street's
  pixels between two frames, 56% of the dining room's). So nothing can be skipped without making the picture stiller, which is
  a change to the look and was not made. What could be proved: a soft copy of the plate is shown through its mask, and over the
  yard the heavy blur's mask is clear in every row, so its quarter-size copy was made, sent and blurred each frame for nothing.
  spike/layers/layers.js now knows from the mask's own numbers (`softA`, `softB`, set in `focusNow`) and leaves such a copy out:
  one upload fewer a frame in the yard (9 to 8 in its fight, 8 to 7 in its scene), the picture Phaser shows the same to the pixel
  (hashed over four frames before and after). Not measured: what an upload costs on a phone; this machine has no GPU.
- **The loading card (4).** The published page showed nothing until its scripts had run. build.py's `game_page` now puts the
  page's scripts in as text (`<script type="text/x-sk-part" data-sk-part="game">`, the game's first, then Phaser and the view's
  parts), each followed by `<script>SKB.part()</script>`, with boot/loader.js ahead of them and `SKB.end()` last. Served, the
  loader holds the parts back until the browser has painted (its first-contentful-paint; two frames and .6 s more where it does
  not say; at once in a tab nobody is looking at; 3 s at the latest), then runs what has been read and each later part as it is
  read, as classic scripts of their own in the page's order, and takes the card away two frames after the last. Opened as a file
  the page runs each part as it is read, as it always did: every tool and check finds the game as soon as the page is there
  (`window.SK_BOOT='defer'` or `?boot=defer` asks for the served way; `window.SK_BOOTED` records what happened). Where a page's
  rules refuse a script put in by script (the loader asks with one line), the parts run as one evaluated text at the page's end;
  where that is refused too, the card says "The game could not start. Reload the page." boot/card.html
  is the card: the title menu's three lines in the menu's own styles, put first in `#stageWrap` so the same rules reach it (a
  button under `.wrap.hud` is set in another face than one outside it), its three buttons there unseen to hold the menu's room,
  a 2 px bar whose light slides by a transform (the browser moves that off the main thread, so it runs while the scripts hold
  it) and stands still under prefers-reduced-motion. The stage hides all it holds but its canvas until the game sets the HUD's
  mode (sk_css_hud.css): the card overrides that for itself, or it would be there and unseen. Suite: `bootpage`
  (sk_boot_page.js, about two minutes: at three screens the card painted before the first script, the parts in order, the menu's
  lines where the card's stood to half a pixel and saying the same, the hero's name; a CPU a quarter as fast; less motion; the
  two other roads; a file opened as ever). `node sk_boot_page.js <dir>` leaves card.png and menu.png. Measured here, old page
  and new by turns, nine loads each with the CPU slowed four times: something on the screen at 4.6 to 6.2 s before (the menu,
  when everything had run) and at .4 to 1.5 s now (the card); the page whole and Phaser's second frame shown at 11.6 s before
  and 11.2 s now (medians; 4.2 and 4.3 s at full speed: no difference to speak of, and most of it is this machine's software
  GL). So the load is no shorter; the player has the title and a moving bar through it. The first loader lost a part: it took
  "the element before this script" for the part to hand over, and a part run while the page was still being read had been put
  at the body's end, between the next part and its script. On the slowed CPU the card's paint fell in that gap every time and
  the Phaser view never came up; at full speed it never did, and the suite passed. `SKB.part()` now hands over every part in
  the page not yet handed over, and the suite loads once at a quarter speed. Not done: the scripts as files of their own beside
  the page (the browser compiles a file off the main thread and keeps the result between visits), because whether the artifact
  runs a page's own script files cannot be seen from here, and a page that failed there would be a blank one.
- **Found on the way.** Six blades had no last point (`blade`, sk_armsui.js): a side that closes on the tip as a root of what is
  left came out a hair under nothing at the tip itself, its root no number, and a path drops such a point. Sable's longsword, the
  guards' swords and daggers, the champagne sabre, Orrin's cimeter and Odile's knife ended about two units short of their points. The tip is read a hair inside now. Only the lobby's frames changed among
  the twelve scenes hashed.
- Tools kept in uiwork/engine/: `ab.js` and `compare.py` (every frame of a list of moments as a number, two builds or two modes
  of one side by side; a scene can come out different between two runs when the machine is busy with other work, so a
  difference is run again alone before it is believed), `stale.js` (late reads of scratch points and what is hung on them),
  `uploads.js` (what goes to the GPU).
  Checked at its publishing (Nov 30): the look review failed once (the coat's piping, above) and was clean on its second run
  (18.4 min); pooled against fresh points, 48 places, 30 frames each at the review's phone on both pages and 24 at a desk
  screen on the checks' page, every frame the same (three scenes differed in the batch run and were the same run alone);
  `test.py full` with 22 suites run here, all passing, the timing checks with them (20.8 min; 14 passes standing); `--status`
  clean; GitHub's run of the candidate 34 of 35, lookpage failing there on the fall as since V118, the new bootpage and dice
  passing in its Chromium; the wrapped page through the 26 checks of bootpage before it went up. Not seen: the page in the
  artifact's own viewer, and any of it on a phone.

**The Options panel is a dialog (V123).** A review of V122 from outside (its claims checked here one by one: two dozen, all but
one held) found the panel was not one, and asked first of fifteen things: "Do 1". As it was: opened, focus stayed on the button
outside it; Shift+Tab went behind it; Escape opened the pause drawer over it; a second Escape shut the drawer and set the fight
going with the panel still up; and, found while checking, a fight's keys worked through it (a move was made behind the open
panel). Now (sk_flowui.js, above `flowPanel`): opening it moves focus to its first switch and makes everything else in the page
inert (`flowModal`: each element beside the panel and beside each thing that holds it, up to the body; only what was not inert
already, so the HUD's own inert drawer and log are left as they were and come back as they were); Tab and Shift+Tab go round
inside it; Escape closes it and nothing else; every other key stops at the window, so no listener in the page has it (a switch
still takes its space bar: that is the control's own doing); shut, focus goes back to what had it, the Options button if that
cannot take it. The keys are taken by a listener on the window as the event goes down, and the HUD's listener there (which
opens the drawer on Escape) leaves them alone while `flowOpen()`. The pause is held by both: `hudMenu(false)` keeps the fight
paused while the panel is open. The panel says what it is (`role="dialog"`, `aria-modal`, the button `aria-expanded`).
Suite: `optionspage` (sk_options_page.js, 16 checks, about a minute, on the published page with real keys and taps: a fight at
a laptop's size, the title screen, a phone by touch; on V122's page nine of them fail). A new panel over the game goes the
same way: inert round it, focus in, Tab round, Escape its own, the pause held, focus back.
Checked at its publishing (Dec 1): the look review clean (15.4 min); `test.py full` 19 suites run here, all passing, the timing
checks with them (14.7 min; 18 passes standing); `--status` clean, 36 suites; GitHub's run of the candidate 35 of 36, the new
optionspage passing in its Chromium, lookpage failing there on the fall as since V118; the wrapped page through optionspage
and bootpage before it went up. Not seen: the page in the artifact's own viewer, a screen reader's reading of the dialog, a
phone. The review's other fourteen suggestions are not started (the fall's ending, which differs between machines, is its
second).

**Between two steps (Dec 23).** Asked for: on the motorbike sequences the background moved in a slow, choppy way. The game moves in
steps of 1/120 s and a frame showed the last of them. The road goes by 8.75 units a step, so uneven frames took it one, two or three
steps on (2.3 to 4 units off an even pace at 60 and 90 frames a second), and while a prompt was up (the clock at .08: ten steps a
second) it stood still on 86 to 93% of the frames and then jumped. Now `twPut` (sk_ui.js, `TWEEN`) draws a frame part of the way from
the step before the last to the last, by what is left in `acc`: the road, the bikes and riders, a scene's camera, and what lies on the
road or flies over it. `twBack` puts every number back before anything else reads it, so the game plays step for step as it did. It is
on where the arena scrolls or somebody rides a bike, and only there (`twWant`): a fight on foot has the same ten steps a second under a
prompt, but the drawn movement keeps its own time by `S.t` and was not looked at. On the same stages a frame may stand for up to .09 s
of the game (.05 elsewhere), so the road keeps its pace down to eleven frames a second. A new list of things that move with the road
goes in `twMark`. And the layers no longer look for lamps in the picture of a moving road (`seeFast`, spike/layers/layers.js).
No phone's frame time has been read.

**The finish in one filter (V126).** Asked for: the Kitchen's fight was slow on his phone, and he thought it was how the scene is drawn.
It was. Timed pass by pass in the page's own view (each draw waited for, on this machine's software GL, so only the proportions mean
anything), the bloom, grade and vignette over the picture (host.js) were about 440 of 750 ms a frame: thirteen passes over the whole
screen, eight of them the bloom's blur (350 ms). `oneFinish` takes the bloom's light at a quarter the size, blurs it there once each way
to the same spread (`LOOK.spread`: the variance of the eight passes, in canvas pixels), and lays it on in one pass with the grade and
the vignette: about 45 ms. It is not to the pixel: see the README's `?oldfx`, which shows the old filters on the same page, and which
the page also falls back to where the one filter cannot be made (`PHOST.fxErr`). And the look for a place's lamps (`seeLamps`,
layers.js) drew the whole plate into a canvas the CPU holds every fourth frame, which reads all of it back from the GPU and holds the
frame up while it does: it is made small on the GPU first now, and once the lamps are found and the camera rests it is done every
thirty-second frame. The look review does not see either (it shoots test_page.html, which has no Phaser view): what was compared is
the published page with itself, the old filters against the new on the same frozen frame. He played it on his phone with four 3D
figures on the test page: smooth, where it had stuttered.
Checked at its publishing (Dec 23): on the published page, the old filters against the new on the same frame, at the look review's 91
moments on an upright phone and six of them sideways: .34 of 255 apart on average at the most (the street before Vargo), no pixel
over 27. The lamps at the old pace against the new, over 62 frames in six places: .25 at the most (the deep station). `test.py full`
here, all 39 suites and the timing checks passing (lookpage with them; GitHub's run of the candidate failing there alone, on the
fall, as since V116). Not measured: a frame's time on a phone.
