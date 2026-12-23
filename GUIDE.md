# Ragdoll Skirmish Lab: working guide

Read this first in a new session. It says which files are live, how to build, check and test, how the code is put together, and
the rules that keep it working. Everything not named here as live is history (see "The folder").

## What it is
A turn-based melee RPG in one HTML page. Fighters are procedural 2D ragdolls (Verlet) on a 2.5D floor; dice decide each exchange
and the ragdolls act the result out. Kael (index 0, team 0; Ilyas on screen, see "Names") is an elven enforcer with an arc-blade;
Amri is the optional ally; enemies are team 1. The page opens on the story: the prologue (the road outside the city at sundown, the crop field, on to the roof of Hallowell Tower and the fall), then Act I in the Pit (see "Act I"); the skirmish lab (arena, enemies,
crew, ally, bench) is the menu's other half. The look is Noir Gilt: black and gold, figures lit along one edge, never stick figures.

Published as https://claude.ai/artifact/61wMNijJeCxJvsa3vWMbxJ (see "Publishing"). The source is the GitHub repository
https://github.com/bfunkmcgee/Ilyas (since V63): work in a clone of it.

## Commands (run from this folder)
| Command | What it does | Time |
|---|---|---|
| `npm install` | once, in a new clone: ESLint (the static check) and Playwright (the page suites). The suites use this machine's Chromium at /opt/pw-browsers/chromium where it is, else `SK_CHROMIUM`, else Playwright's own (`npx playwright install chromium`) | 30 s |
| `python3 build.py` | builds the page and everything the checks load | 1 s |
| `python3 build.py --qa` | the same into uiwork/qa_*.html, for screenshots while checks run on test_page.html | 1 s |
| `python3 check.py` | build, then the static check: ESLint over the assembled script, the two dice rules (no Math.random in a UI file, none in a game file), CSS braces. Messages name the source file and line | 6 s |
| `python3 test.py` | quick tier: the static check and the fifteen game-logic suites (the dice with them since V122, the feel of a fight since V124) | 2.5 min |
| `python3 test.py affected` | the static check, then the suites that cover what changed since the last full pass (game rules: everything; drawing or page: the page suites it touches) | varies |
| `python3 test.py github` | (since Nov 8) pushes the working tree, as it is, as a candidate to the branch try/candidate (nothing is committed here: a commit of its own, HEAD and the index untouched); GitHub's checks run every suite but the timing checks on it (below). `--wait` waits for that run and takes its passes. Push before every publish | seconds (12 to 18 min there) |
| `python3 test.py full` | every suite whose last pass no longer stands (since V99: what a pass rests on, below), two at a time, then the timing checks alone if theirs does not stand either. First it takes the passes GitHub made on the last candidate where they rest on what is here (since Nov 8), waiting for that run while it goes on and the working tree is still the candidate's (documents aside); `--here` runs it all here; `--all` every suite, here. Run before every publish | 1 min after GitHub's run; 0 to 17 min here (17 when the page changed) |
| `python3 test.py NAME ...` | named suites (`--list` shows them and what each covers) | |
| `python3 test.py perf` | the timing checks alone; nothing else may load the machine | 50 s |
| `python3 test.py look` | the look review alone (uiwork/look/review.py, since V88): every place the game draws, on a phone and a wide screen, against the style and drawing guides' measured rules; a frame that breaks one fails. Only what its last pass, or its last run that failed, does not cover (since V99 and Nov 8): nothing, its pictures read again and judged, its costs timed again and judged, or the whole review; `--all` the whole. Run before every publish, with nothing beside it | 0, 1, 7 or 21 min |
| `python3 test.py places [ID ...]` | (since Nov 8) the places' check: the look review of the places named (their ids in uiwork/look/places.js), or with none named of the places with a frame the last review did not shoot, into test_out/look_places; never a pass. Run while a version's places are built, alone (it times them); `--no-cost` leaves the timing out and may run beside anything | 5 min (7 frames), 1 without the timing |
| `python3 test.py --status` | builds, takes GitHub's passes on the last candidate if its run is done, then says whether every suite's last pass and the look review's still stand, and for each that does not, why | seconds |

What a pass rests on (since V99). The checks are seeded and run on a fake clock, so a suite's verdict follows from what it reads,
and a suite that passed need not run again while all of that is as it was. Each node suite runs with tools/test_reads.js, which
notes every file of the repository it reads, every folder it lists and every file it looks at; test.py keeps its pass with them and
what each held (test_out/passes.json), along with what it rests on without reading it: its own file; for a page suite the page
(test_page.html, which Chromium opens) and the song the page loads beside it (a page opened as a file loads no other recording); and
the machine's node, Chromium and Playwright. Scripts, styles and pages are compared by tools/canon.js, which leaves out comments and
spacing (keeping where a line break can end a statement). A suite runs again when any of that differs, when it last failed, or when
its kept output no longer meets the verdict; `live` always runs. So: a change to the game runs the suites that read it (the
logic suites read only the rules' modules, so a change to the drawing, a scene or the page leaves them standing; the page
suites, anything the page is built from); a voice or sound file, the suites that load it (soundpage); a suite's own file, that suite;
a document, a comment, the spacing, the build's own code where the page comes out the same, or a tool no suite uses, nothing; a run
cut short or failed carries on with what had not passed. The look review rests on the page, the song and its own files: the page or
what takes its pictures (places.js, audit.js, lines.js, review.py) changed, the whole review; costs.js, its costs timed again and its
pictures read again (`review.py --retime`, about seven minutes; since Nov 8); only what reads them (hues.py, faults.py, lines.py,
kept.json, kept_lines.json), its pictures read again and judged (`review.py --analyse`, about a minute). A review that failed keeps
its pictures (since Nov 8: `look_shot` in passes.json, once it has taken and judged them): the next one takes them again only when
the page, the song or what takes them changed; when it failed on a cost it times the costs again, and otherwise it reads its
pictures again and judges, so a fail put right by a keep or a cost that wandered over its line costs minutes, not a whole review.
The machine matters to the review's costs: a different one can move the fall's dearest frame and the frames timed against it (V99).
Each suite's output is in test_out/NAME.txt. uiwork/qa_build.py calls `build.py --qa`. Always run long things under `timeout`. The
machine has two cores and about 7 GB. GitHub runs the quick tier on every push to main, every candidate and every pull request, and
once it passes every suite in Playwright's Chromium (`python3 test.py full --no-timing --here`: every suite but the timing checks and
the look review, whose limits are set for this machine; 10 to 16 minutes on its runners, against 17 here), keeping each suite's
output with the run (.github/workflows/checks.yml; "Run workflow" on the Actions tab starts it by hand). The page there loads its
Google fonts, which this machine's network refuses. Its page job ends by packing its passes and their outputs into its log
(`python3 test.py --export`), and `test.py full` and `--status` here read that log over GitHub's API (since Nov 8): each pass whose
inputs here hold what they held there is taken as one made here (marked `by` in passes.json, its output written to test_out), when
the runner had the same Playwright, the same Chromium build and node's major version. A candidate is the working tree pushed by
`python3 test.py github` to the branch try/candidate, as a commit of its own on HEAD (test_out/github.json names the last); a newer
push cancels a run still going on the one before. The workspace's network lets GitHub's API through, its job logs too, but not the
storage its run artifacts download from: the log carries the passes for that reason.

## The folder
Live sources (the only files to edit for the game):
- **build.py**: the module lists, in load order (CORE, FEAT, UI_FIRST, UI_LAST, CSS, SCENES). A new feature `x` is picked up from
  sk_x.js (game), sk_xui.js (UI) and sk_css_x.css once its name is in FEAT/CSS.
- Game (no DOM; node loads it through sk_src.js): sk_core.js, sk_rules.js, sk_anim.js, sk_brawl.js, sk_fin.js, sk_team.js, sk_env.js, sk_phase.js,
  sk_arc.js, then the features' game parts: crew chain insure style secret lobby breach office finale ctxmoves cast arms guns story
  beast elf (hud and light have UI parts only) react room rise stances spells stnmotion, the styles (styles, wire, order), then Act I's
  (explore, the pit scenes, short), then the saves and the levels (save, growth), and last the feel of
  a fight (feel).
- UI: sk_envui.js, sk_phaseui.js, sk_arcui.js, the features' UI parts (crewui ... figui lookui castui sceneui armsui gunsui storyui
  beastui elfui hudui lightui reactui roomui stancesui spellsui stylesui orderui ... sfxui, in FEAT order), then sk_ui.js last (its frame loop starts
  the game).
- Page: sk_head.txt, sk_body.html, the sk_css_*.css in build.py's CSS list.
- Music: music/lepers_ascent.mp3, the prologue's song. Not built into the page: published beside it (see "Publishing").
- Sounds: sfx/*.mp3, the prologue's 153 recorded sounds, made in code by tools/sfx (see "The recorded sounds" under "How the code is
  put together"). Not built into the page: published beside it (see "Publishing").
- Scenes: envx/*.js painters named in build.py's SCENES, plus sk_scene_glue.js. **sk_sceneui.js is generated from them: never edit it.**
- Built (never edit): ragdoll-skirmish-lab.html (published), sk_full.js, test_page.html (opens on the lab: `window.SK_TEST=1`),
  build_map.json, build_modules.json, uiwork/qa_*.
- Checks: check.py, test.py, tools/eslint.config.mjs, the suites in test.py's SUITES, probes/draw_free.js, sk_perf_page.js,
  tools/cmp/run_pages.py (the page suites timed, drawing every frame or one in N, for comparing the two).

The repository holds the live files above and the tools this guide names, nothing else. What the work left behind before V63
(snapshot folders, files named *_pre_*, *_backup*, *.bak*, the old sk_core_t1..t3/kd/fin1 copies, patch and edit scripts, merge
and probe output folders, the old agent briefs, the old test files not in SUITES) stayed in the original workspace and is not in it.
Built files, test output and screenshots are ignored (.gitignore): the tools under uiwork/ are tracked, what they write is not.

## How the code is put together
**One script, one scope.** The build joins every file into one classic `<script>`: load order is definition order, and any file can
reassign a function another defined. Features hook in by wrapping: `const _f=fn;fn=function(...a){...;return _f(...a);};`. The last
wrapper in load order runs first. To see a function's chain: `grep -n "^function NAME\|[^.a-zA-Z_]NAME=" $(python3 -c "import json;m=json.load(open('build_modules.json'));print(' '.join(m['core']+m['ui']))")`.
A change to the rules is not a wrapper (since V91): it is an entry in the rules list (sk_rules.js, "The rules" below).
Most-wrapped game functions: command, aiChoice, slotAction (guns, story, beast, elf, room), the opening functions (beast, elf),
controlAndForces, updateSteps, and the room's contacts (onDivHit, lampHit, onTableContact). UI: updateOrder, roleText, updateCommands, updateTags, drawFx, envItems/drawEnvItem, updateCamera,
drawFighter, drawWeapon/drawItem.

**Hooks** (sk_core.js line ~209): `V11.exchangeEnd, V11.kill (fn(D,dir)), V11.turnStart, V11.step (every sim step), V11.duelStart
(every new fight: reset feature state here)`. UI: `V11UI.init` (once, after sk_ui.js defined everything: wrap UI functions here),
`V11UI.tick` (every frame, drawn or not: HUD state, panels, scene sounds, timers that the page reads), `V11UI.world` (in render, in
world coordinates, after effects and labels), `V11UI.screen` (end of render, device pixels).

**The rules (since V91).** Every change a feature makes to the rules is an entry in one list, `RULES` (sk_rules.js, loaded straight
after sk_core.js), and the one function that works a number out reads it: a roll's modifiers (`ruleRoll` at the end of computeMods,
shotMods, grabMods, shoveMods, throwMods, breakMods, disarmMods, feintMods, tossMods, bottleMods, kickMods, galeMods, roomMods and
lineMods), the tempo of a move (actionCost), what closing in costs (approachCost), the balance a move costs (footDelta), the most
balance a man has (footMaxOf), his health in the story (`hpmax`, storyDuel; since V93), a blow's damage (`ruleDmg` on each of
resolveAttack's results) and whether a command is his (cmdValid: `ruleBar`). `RULES.add({id, src, on, when, ...})`: id `'<module>.<name>'`; src the system as the log names it (Elven, Stance, Spell,
Short Hand, Gear, Act I, Cover, Riding, Gun, Lesson, Free rise, Level and each style's name since V93); on what it changes (a roll
by its name, 'tempo', 'approach', 'foot', 'footmax', 'hpmax', 'dmg', 'cmd'); when(x) whether it applies (x: the function's arguments by name, and c, the roll so far, or r, the result;
it throws no dice and changes nothing: the planners and the log ask it too). A roll's entry gives to:'hit' or 'def' with label and v
(or mod(x) giving [label, v]; null leaves it out), and goes in among the modifiers as [label, v, src]; edit(x) is for the rest (putting
a modifier to nothing, putting one in another's place), giving the words and what it changed. A number's entry gives set (the last
added that applies takes the place of the game's own), mul (rounded) or add; a damage entry add (with min, the least it leaves) or
edit; a bar its why. An entry is checked as it is added (a malformed one throws at load). The entries apply in the order they were
added, which is load order: the order the wrappers they replaced ran in, innermost first, so moving them changed no fight (the motion
traces, the suites' and the page's, came out identical). What applied is recorded (`c.rules`, then the result's `rules`), and the log
writes it under the roll (`ruleLog`, sk_ui.js: each system, then what its entries did there, with the balance and approach entries
that changed the number); the tempo line names the ones on a man's tempo. A command a feature brings is defined with
`cmdDef(src, match, ok)` (the guns' shots and cover, the toss, the spells, the room's two moves): cmdValid asks the bars first, then
these, then its own rules, so a bar holds whatever brought the command. `RULES.off(id)` takes one out of play for a check. The rules
suite (sk_rules_test.js) holds the list (every entry, its order, a malformed one refused), each reader, and each system against the
game without it (the gear's: a blow of each kind on each part, the weight, the holds, a save from before V97). What stays a wrapper:
what a scene does to a fight (a stage that spares everyone, the toll, a forced outcome, a lesson's blows), what needs an exchange's
state in hand (the Short Hand's cap on the balance a glancing blow takes, the pip a missed answer costs), how a command is carried
out (command, beginAction, slotAction), the room's own costs for its two moves, and what the AI picks.

**The frame** (sk_ui.js `frame`): sim steps at DT=1/120 (simStep), the opening timer, shake/punch/camKick decay, updateTags every
.25 s, updateCamera, camVert, `uiTick()` (V11UI.tick), then `render()`.

**render()** order: sky and floor (or drawRoom), FXL.frame (the fighters' sprites, cast shadows, reflections, light), spills, lamp
pools, stains, shards, shadows, footing and its labels, then every floor item far to near (fighters, table, debris, env items,
rubble, items, ghosts), FXL.front, the floor's foot fade, FXL.grade, drawFx, head bars, labels, V11UI.world, debug, the opening
ring and vignette, the wipe, V11UI.screen, FXL.done (timing).

**Coordinates.** World: x 0..W=900, y down with the floor at GB=470, depth d from DEP_MIN=12 (near) to DEP_MAX=170 (rooms' back
wall at `far`, 236). Screen-world: `prjX(x,d)=x+d*PSX`, `prjY(y,d)=y-d*PSY` (PSX .2, PSY .75); `P(x,y,d)` in UI code. A fighter's
figure is drawn translated by (dep*PSX, -dep*PSY) and uses his raw x/y. Canvas pixels: render's transform `s=cv.width/cam.viewW`,
`L=cam.x-cam.viewW/2`, `T=camTop()`. CSS pixels: cssW/cssH; canvas px = CSS px x dpr. `HUD_IN={top,bottom}` is what the HUD covers
(CSS px); the camera frames the fighters inside the rest. On an upright phone (the HUD's 'port' layout) the moves fade away while the
player has nothing to press (`HUD.drop`, sk_hudui.js: the exchange, the others' turns, the fight's end) and the camera pushes in
(`camPush`, `camNarrowW`, `camPushW`, `camCardH` in sk_ui.js, since V74): at its closest 700 units of height fill the screen (about
404 across at 412x714), never closer than lets everyone fit, the band of fighters standing on the top of the tallest opening card met
(246 CSS px before one is met), so the cards come and go over the floor and the camera holds still; with reduced motion it cuts
(`cam.cut`); as the moves come back it follows quickly for 0.7 s (`cam.riseT`). A scene's own camera (`S.camCut`) wins. On an upright phone a cut with no narrow view or band of its own (`wn`, `band`, `bandN`, `bandS`), in a place whose picture stops at its ceiling or its dark (`EnvLook.S[k].close`: the Sump's rooms and roof), comes in wherever the view it asks for is taller between the bars than the place is painted (since V76, `camCutFit` in sk_storyui.js, and camTarget in sk_pitui.js): as close as lets the painted part (the layer's `top` to its `bot`, the rows that are not flat black: `sceneBandOf`), or 700 units of it (`PUSH_H`, or `S.camCut.fitH`), fill the height between the bars (wherever a scene asks with `fitH`: the platform), never so close that anyone in the view leaves it (the whole body with 46 units of air), never outside the view the scene asked for, the people in the middle; it follows them (a glide at 2.2, a cut with reduced motion only when someone would leave the frame) and lands at once on a cut (k 0). Elsewhere the scene's own framing stands (the Pit's terraces go on up over the yard and the stairs, the action low under them). Fighters: `f.p[PEL|CHE|HEAD|ELF|HAF|ELB|HAB|KNF|FTF|KNB|FTB|TIP]`,
`f.station` (x), `f.lane`/`f.dep` (depth), `f.facing` +1/-1, `f.action={t0,end,body:[keys],arm:[keys]}` drives the motors.

**Modules worth knowing.**
- sk_story.js / sk_storyui.js: STAGES (sundown field chase highway roadblock vargo dining kitchen platform line deep lobby office roof fall). A
  scene is a generator the sim runs a step at a time (`S.cut`), so scenes are as repeatable as fights. `S.story` null means the lab.
  The hero is one Fighter for the whole run (`S.story.K`): what a stage leaves on him (a bike under him, `rideLean`, `offstage`) goes
  on into the next stage unless that stage or the one before clears it. A bike the scene drives can carry its rider (`B.carry`: that
  share of its speed is moved straight into his body each step, so his saddle's springs follow only the rest): the field's ride-out
  (since V83, asked for) goes flat out to 1300 units a second in under a second with three quarters carried, the front up through
  the shift, a second rev, and off the edge of the picture.
- An elf's dash in a scene (since V85, asked for): `dashTo(f, x, z, o)` (`dashPlan` the keys) drops him into the run, low and leaning
  with his arms trailing, carries his hips to the mark at an even pace (`lin` between the keys; `o.v` units a second, 600 unless
  said), bounds any concrete barrier on the way with his knees drawn up (`f.vaultDiv` lets him through it while he is over it), and
  slides onto the mark low (`o.low`: he stays down, to take something off the ground). `f.blur` streams the afterimages off him and
  `f.sceneAgile` lets his body answer as quickly as in a fight. The field's outro dashes him to the bike; the checkpoint's outro
  drops the rifle, dashes him over the concrete to the gunner thrown off the carrier, takes the grenade off his belt, sweeps the
  coat open with the hand that holds it (as at the bistro's door: `K.coatOpen`), puts it in the loop on the lining, says his line
  and dashes him up the road out of the picture.
- The checkpoint's carrier is a wall (since V85, asked for: an officer could step along its flank and behind it): along its length
  (from 50 short of its nose) nobody stands deeper than `APC_NEAR` (24) short of its depth (`apcLaneMax`): `laneOK` refuses such a
  lane, `clampSt` keeps a man at such a depth short of it, and a step moves anyone the blast threw there back out.
- The checkpoint's cruiser (since V112, asked for: more detail) is drawn by the drawing guide's eight steps in its own frame (x from
  the tail, 0, to the nose, 300; y up from the road; `crP`, `crBody`, `crGlass`, `crDoors` in env_roadblock.js): a full-size sedan
  on its tyres in their wells (black steel wheels, chrome caps, a contact shadow under each), the carrier's black-navy lacquer with a
  hard horizon at the crease (the street mirrored darker below it), the tripod's flood bright along its top toward the nose and the
  sodium lamp warm on the roof, white doors with POLICE across them at 12 units, Hallowell's gold H on the rear quarter and a gold
  line along the crease, shut lines, handles, the mirror and a pillar spotlight, dark glass with the cabin in it (headrests, the
  cage, the wheel, a terminal's screen), a push bar, two antennas, beads of rain along the top, runs down the doors, spray behind the
  wheels, and its lamps in the wet road. live() flashes the lightbar lamp by lamp (each side twice in its half turn) with its colour
  on the roof, wig-wags the push bar's lamps against it, breathes the exhaust out under the tail, and puts the burning carrier's
  light on its nose and windshield, flickering, the nearer the fire the more.
- A rifleman's stance (since V85, asked for: the ready hung the rifle across him, and at the concrete its muzzle went into the
  barrier and pushed the stock up behind his head): the rifle is in his shoulder in every stance, its butt nested into the pocket
  at the front of the shoulder (asked for again in V86 and V87: in V85 it lay over the top and out behind him, in V86 his head
  was bent right down onto it): the rifle comes up to his eye. AIM.rifle (sk_guns.js) puts the hand on the grip a little over half
  an arm ahead of his shoulder (`hx` .55, `hy` .03), so the stock ends in front of the shoulder, and its `tilt` (.25) leaves his
  head nearly upright with the cheek on the stock and the eye behind the sight; `aimBody` leans him a little into it. GUARD.rifle: his weight forward, the feet a
  short stride apart and both knees soft, the support hand on the handguard (`off` 24, the foregrip of GunLook's rifle with it).
  sk_story.js lays the ready on whoever he faces (shouldered, the muzzle a little down), over the top of a barrier he stands at,
  and upright in front of him when he is down behind it; a lowered muzzle turns about the butt in his shoulder (`rifleDip`).
  A shot's keys still playing once the gun has left his hands (killed as he fires: the gun drops with him) fall back to his guard's
  pose (`aimArmAt`, `aimBody`, since V101: the save suite's whole night, which kills a stage's enemies wherever they stand, came on
  one such once the Tower Road moved the dice, and the pose read a gun that was gone).
- The opening, `sundown` (since V58; no number, no title, so not a chapter: Begin plays it): the road outside the Sprawl at sundown
  (arena `outskirts`, envx/env_outskirts.js: the sun going down behind hills on the left, `sunNow()` sinking it over the scene from `S.story.sun.t0`,
  the city with the Hallowell tower on the right, poplars on the brow, the road along the rise bending over it on the right:
  `SUNDOWN.road`). It is cut as a film (since V59): it opens on the sky under the prologue's title (`S.story.title`, drawn in
  drawStoryScreen with no card behind it) and tilts down to him (`sundownTilt` eases the band between `SUNDOWN.shots`: sky, road,
  close, ride, city); the picture closes in slowly while he talks; he sits the bike upright (`K.rideLean`) and turns his head alone
  to the sun (`turnHead`: `f.headTurn`, which the look draws as the head's own turn in profile, round past the viewer; not
  `lookAt`, whose glance tilts the head back on the neck); he says three lines, starts the bike (a small `S.camKick` at the
  launch) and rides off over the brow; the picture turns to the city and his tail light crosses the valley toward it
  (`S.story.far`, drawn by the painter's live, hidden behind the fence's posts) as the light dims and the screen fades;
  `sundownEnd` takes him off the bike. A soft wind plays while the scene is on the outskirts (`windFrame` in sk_storyui.js). While he says the second line ("On the wire...") `S.story.sand` is set for
  `SUNDOWN.sand.dur`, and the page draws a few grains of sand blowing past the bike (`storySand` in sk_storyui.js): a hallucination,
  his desert, meant to be missed the first time (no sound, faint, quick). The fall's monologue is where the wire and the Rangers are
  said outright. The camera there has narrow-screen settings: `S.camCut.xn` (where it looks) and `S.camCut.bandN` (the band kept
  between the bars) next to `wn`; the lighting pass lights the outskirts from the low sun (sk_lightui.js `SC`, `MOON`).
- Lamplight Street, `vargo` (since V75): the street is drawn to the size of the people on it, so a shop's door stands a head taller
  than a man on the flags and the bistro's higher still. envx/env_street.js lays the houses out on screen and draws them `SK` (1.6)
  times the size of their own numbers about their feet (`big()`, `inX`, `inY`, `outX`; `facade()` draws its body there and the lamps'
  light on it on screen; `shopAt` the shopfronts, `o.doorAt` and `o.doorW` placing a door); the lamps are `LK` (1.4) times their old
  size. The Lantern Bistro's front is drawn at full size from `BG` (its ends, the fascia, the two arched windows `W1` `W2`, the door
  `DR`, the piers and their lanterns, the steps), and everything that touches it reads `BG`: the aftermath, the blast (`liveBlast`,
  three seconds: the front lit, a ring over the flags, fire out of the door and both windows, the glass and the door's pieces thrown
  out to where they lie, dust off the cornice, embers, the smoke; Lite throws half the pieces) and the story's door (`doorAt`, read
  by `bistroDoor()`). The two steps are the street's own ground (`BISTRO_STEPS` in sk_core.js; past DEP_MAX, so no fight stands on
  them). The fight is on the bistro's flags (spawn depths 150 and 160); Qadir waits at the foot of his steps (`V.zMax` lets him stand
  deeper than DEP_MAX). A scene painter's `lookUp` (here the bistro's fascia) is how high the camera keeps the picture in view in a
  fight where the screen has room (`camBand`, never in the push-in). The outro: his near hand sweeps the coat back (`K.coatOpen`,
  drawn by KaelLook's `flapDraw`: its lining quilted, a leather loop on it and the grenade strapped in it while `K.grenade==='coat'`),
  takes the grenade, the other hand pulls the pin (`K.nadePin`; the ring is a `S.thrown` of kind `'pin'`), a toss and a catch
  (`K.nadeUp`, `K.nadeAng`), then he turns his back on the door and sends it back over his shoulder and walks away as it goes; the
  blast's wind lifts his coat (`kaelWind`); the fire in the hole lights the street (a light of the moment, `FXL.lights`).
  `node uiwork/look/vargo.js <page> <outprefix> w h dpr` shoots the stage at its moments. The dining room behind the two windows
  is drawn live (since V83, asked for): the layer paints the room without its people (`bistroInside`'s `o.live`) and the street's
  `live()` draws the diners and the waiter behind the glass every frame (`liveDining`, the sash's middle bar and the sheen laid on
  again over them, cut off at the curtain's rod). Over supper they eat, talk and glance out; when the fight starts they turn to the
  window, stand to see it and flinch at its flashes; one in each window goes to the back a few seconds in, the waiter a while after,
  and the rest one by one once Qadir is down, so the room is empty when the grenade comes. It reads `S.story.fightT0` and `outroT0`
  (storyFight and storyCleared set them) and `S.flashes`, and keeps nothing; with reduced motion nobody bobs or flinches; in the
  lab they watch and stay. Since V85 (asked for) they are the game's own people: each diner (`dinerSpec`: an elf or a human, a man
  or a woman, dressed for supper) and the waiter (the dining room's crew) is drawn by CastLook into sprites once (`dinerSprites`,
  at `DS_R` pixels a unit, the figure `DS_K` times a diner's size), one for each way he is seen (`DPOSE`: at supper, a glass on the
  way up and at his lips, half turned to the window, on his feet facing it; the waiter with his tray up, and facing the window),
  lit from the candle on the table, and `liveDiner` and `liveWaiter` set them down (`dPut`), mirrored for whoever faces left.
  Without CastLook the old silhouettes stand in.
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
- The whip from the Avenue into the Tower Road (since V111, asked for: Ilyas rode out of the picture and it went to black before the
  ramp faded in): as he opens it up and goes out of the picture, the camera whips round after him (the Avenue's outro, `CHASE_WHIP`
  .4 s: its x to the right, the road going by six times as fast, `S.whip.amt` up to 1), and the Tower Road starts inside the smear,
  with no black (its setup leaves `S.fade` at 0 when `S.whip` is there): `hwyWhipIn` cuts to the top shot with its band at once
  (`S.camCut.snap`, sk_storyui.js), comes round onto it from the left (`HWY_WHIP`), lets the smear go and fades the Avenue's last
  picture laid over the first ones (`S.whip.mix`). The page draws it (`drawWhip`, sk_storyui.js): the picture squeezed and
  stretched back along the way it turns (`whipSmear`, halvings of `WHIP_HALF`), and the old place's last picture kept at a quarter
  size until the new place's are drawn. `S.whip` lasts only into the stage it whips toward (`storyDuel`), and a skip, a retry or a
  chapter started at the Tower Road come in from black as before. With reduced motion there is no smear, the old picture only
  fading. The ambient bed is the Avenue's in both, so the sound runs on.
- The Tower Road, `highway` (since V101, asked for: after the avenue's riders, a highway that curves toward the camera, more riders
  jumping their bikes off a parking garage onto it, a straight where he rides west with a truck ahead and a man throwing exploding
  drums off it, and after two riders down the man in white's helicopter taking out the truck and the rest with a machine gun):
  sk_highway.js (the game) and sk_highwayui.js (the page), envx/env_highway.js (the place) and envx/veh_truck.js (`TruckLook`). A
  stage of its own with no card, number or title (`part:'chase'`: the chapters do not list it, and `stageTitle` in sk_story.js gives
  its banner, the HUD's drawer and the saves the Avenue's name), between the chase and the checkpoint. The ramp: `RAMP`, a curve in
  the picture (x, y on the floor's line) from under the interchange's flyover high on the right, down toward the camera and round
  onto our two far lanes heading west (since V110, its foot's middle at depth 171; it came down into the middle lane); `hwyFloor(s,
  off)` turns a point of it into the floor's x and depth, how big a thing there is
  drawn for its distance (`hwyK`: whole on our own lanes, out to depth 236, a third far up the ramp) and its heading as the looks
  turn a figure (`yaw`, from `hwyYaw`: 0 the profile heading west, the way the riders face, -π/2 the front to the camera, -π
  heading east). The bikes on the ramp carry those (`B.vk`, `B.vyaw`), and the page draws each bike and its rider about the point
  where it meets the road with them (sk_highwayui.js wraps `drawFighterItem`, `drawVehicle` and `drawVehShadow`; the light's
  sprites come out the same, as the scaled drawing stays inside the man's box), turned the way he heads (since V102, asked for:
  V101 drew a bike coming at the camera as its profile squeezed narrow). The rider is turned by his own look (`f._yaw`, with
  `_headYaw`; his hands out on the grips, his elbows between, his knees round the tank and his feet on the pegs: `hwyRiderTurn`
  sets the looks' lateral spreads, `_latArm`, `_latElbow`, `_latKnee`, `_latFoot`, and `_apart`, his hands each on its own grip;
  CastLook takes them as KaelLook does since V102, and the riders' open helmet has its turned shape, `HAT3.helmet`). The bike
  is drawn in the round (`hwyBikeParts`, the parts of each kind in `HWY_BK`, in the bike's own frame with `l` across it, turned
  about the rider's middle by `FigKit.view` as his look turns him): tyres as their two sides and the tread between, the fork's
  legs, the lamp's shell and lens (lit, its flare as it faces the camera), the bars out to the grips, the mirrors, the tank,
  seat, tail and side panels as rounded masses, the engine's case, barrel and head as blocks, the exhaust, the mudguards. Each
  part lies at its depth toward the viewer: those behind the rider (and the rear wheel, the seat and the tail always) are drawn
  at the bike's place in the draw list before him, the rest after him with him (in his sprite); he lies at his middle, further
  forward as the bike turns from the camera (seen square on the tank is in front of him, from three quarters his near knee is in
  front of it), and the engine is behind him from three quarters (his near leg over it) and in front square on (over the coat
  that hangs between his shins). Near a profile (`HWY_TURN`: within .7 of it) the bike is its side drawing squeezed by the turn,
  and its rider his profile squeezed with it (turned there, the pack at the ramp's foot stood wider round Ilyas and hid a third of
  what showed of him, the look review's rule 8 on a phone, and drew 2.6 ms dearer); out to .95 the side drawing is laid at a share
  over the round one (straight down: its own overlaps show for the moment it takes) and the rider turns by the share the round one
  has come in, the rest of his turn a squeeze, so he comes out of his profile without a jump (round from the profile heading east
  he turns at once: that is in the air off the garage). Its shadow and its lamp's light on the road are laid along its heading
  (`hwyShadowT`). Hidden riders' bikes are not drawn at all
  (the deck's riders before they jump). `hwyRide` drives a bike along
  the ramp (`B.carry` 1, `B.spd` the road's pace for the engine's note: sfxBikes reads it), `hwyLeap` runs a rider at the garage's
  rail (`GARAGE`: its top deck, each rider's moment and where he comes down; `JUMP_OF`, which of them each takes: since V110 the two
  whose places are ahead of Kael's jump first), through it (`S.hwy.broke`: the gaps the page tears in the rail) and across onto the
  ramp (`B.air`, his height over the line he flies along, which the step turns into the bike's `gy` and his body's height), and
  rides on down it at an even pace. `hwyMerge` brings everyone off the bend into the fight's places while the road takes up its pace
  (`S.scrollV` from 0 to -1050: the road goes by to the right, and `roadGone` in sk_story.js sends what it takes off that side), in
  one move since V110 (asked for: the bikes came almost to a stop at the foot before the road took up its pace, those still on the
  bend cut across it to their places, and the camera turned to the road's framing after): Kael's own pace goes from what he comes off
  the bend at to the road's while in the picture he eases from his pace to still at his place, the road's pace in the picture is
  what is left over (so it comes up from nothing), and the others ride on down the rest of the ramp and along an S in the lanes to
  where their places will be once the road is at its pace, how far along it each is a cubic in time from his own pace to the road's.
  `hwyRoad` puts them there at once (the skip). `S.hwy.phase`: ramp, merge, road; `S.hwy.persp` while the ramp's scale holds. The
  camera down the ramp and onto the road is one move too (since V110: each shot cut to its band, the picture lurching after the
  bikes): `hwyGlide` takes a shot over from the one before it (where it looks, how wide, how fast it follows, and the band it keeps,
  `C.from` and `C.blend`, which sk_pitui.js's `camTarget` blends between), and from the bend the shots ride with Kael (`hwyRideX`,
  `HWY_RIDE`: held where the shot has it until he comes out of the bend, then a little ahead of him, rounded from the one to the
  other), the road's shot coming in over the merge as he comes to his place; they snap to that (rate 0), so he moves only one way
  across the screen from the bend to his place.
  The truck (`truckNew`, `TRUCK`, T.x its tail, the bed `truckBed`) runs at the road's pace (T.vx moves it in the picture and the
  man on its bed with it: `truckShift`, `f.onTruck` standing him on the bed); its drums (`T.drums`, the tail's first) are thrown
  between the fight's turns: `startTurn` is wrapped so a turn starts only when the road allows it: every few turns (`sv.drumAt`, by
  the dice) the drum scene (`hwyDrum`: the man heaves one onto his shoulder and throws it; `throwDrum` puts it in `S.drums`, which
  falls, bounces once, rolls back with the road and goes up `after` seconds after it lands, a blast that spares the riders), and the
  dice settle as it leaves his hands whether it goes up on Kael (12 to 20), close by (5 to 9) or clear. Once two riders are down
  (`sv.kills`, counted on `V11.kill`) the helicopter scene (`hwyHeli`): the family's helicopter in from behind over the road
  (`HWY_HELI`), the man in white in its door on a machine gun on its pintle (`HWY_GUN`: the pintle at the doorway's front edge,
  the helicopter's x 46, and he behind it in the door's middle, its grips in front of him at his chest; since V107, asked for: it
  stood where he stood, at x 10, and his arms went back to grips behind him; at rest it points forward and down, `rest`; `hwyGun`: its pivot, muzzle and grips in the
  world; `H.gunAng`, its heading as drawn, eased toward `gunAngT`; `hwyBurst` lays it on a point, round by round, with the gunfire's
  own muzzles, tracers and strikes); with the door open Kael says he knows the helicopter and not the man (since V107, asked for; since
  V108 in the words picked from four: "The family’s helicopter. I know every face they keep. Not his.", not voiced), then a burst into each rider left (killed in the saddle, so the road throws him off), then along the
  truck into its drums: two blasts, the truck a burning wreck that slews off and falls behind (`T.ctl` 'wreck'), the drum man
  thrown. The scene ends where the turn would have started; with nobody left the stage's outro (if the last riders went down
  together, the outro brings the helicopter for the truck first). The two who are not in the fight keep their poses through it
  (`hwyHands`: the fight's start sets every fighter's own guard) and stay out of the scroll camera's framing (`f.camSkip`, read by
  the road's camera in sk_storyui.js and `camBand` in sk_ui.js). The blasts fall behind the riders slowly at first, then at the
  road's pace; a fire on the road goes by with it, a fire on the truck with the truck. The place: the deck between its parapets,
  four lanes, sodium lamps on the far parapet; past it the drop to the city far below and the skyline with the Hallowell tower on
  the left; strips slid by S.scroll as the avenue's are. The set pieces are painted once while they can be seen and let go once the
  road has taken them (`pieces`, `drop`): the garage beyond the drop with the flyover's piers behind it and the ramp's deck (with
  the road), the flyover over both; the garage and the flyover go by at a little over half the road's pace. The garage's parapet
  and rail are drawn among the riders (`front`, an item at the deck's depth: in front of those still on the deck, behind those in
  the air). The ramp's markings lie still on it, as the road's do (since V107, asked for: its lane line's dashes streamed down it at a
  pace of their own, `rampLive`, and took another pattern at the merge): down its middle a dash every 120 of the world and 54 long,
  shorter with the distance by its k. The ramp is built as the highway is (since V110, asked for: more detail and more structural
  sense; it was a ribbon of road with a low parapet, nothing under it, its outer parapet running on across the highway's lanes as a
  wall). `paintRamp`, back to front: the drop east of its foot, its piers (a bent of two columns under its edges every 170 of its
  length, set from s .4, the one round its bend whose outer column shows past its outer edge over the barrier; the deck hides the
  rest, as it would from above), its slab's edges, the gore, the deck (with its wheel tracks, its lamps' pools and its joints between
  the bents), its parapets (as high as the far parapet and shaded and jointed as it is, with coping, rail, posts and reflectors), the
  highway's barrier with the impact cushion at the gore's nose and two lamps, the ramp's lamps on its outer parapet. Its two lanes
  run on as the highway's third and fourth: its edge lines (`RE` 69 across) come onto the lane line at 114 and the far edge line at
  228, its middle line goes over onto the lane line at 176, its dashes are measured from its foot so they fall on the road's (`L0`),
  and its own paint gives way to the road's over its last stretch (`S_FADE` .9 to `S_HI` 1). Its parapets (`RW` 79) stand at the
  deck's edges: the inner one at its foot on the far parapet's line, where the far parapet ends (`XF`: its band is cut there while
  the ramp is in the picture, its lamps and their light `LAMP_ON` 30 past it, the one at the foot standing on the inner parapet's
  start: without it his outline at the foot read under two thirds on a phone) and the inner one takes it over and climbs away with
  it; the outer one
  from the gore's nose (`S_NOSE`, where its edge has come `GAP` 26 clear of the lane line at 114) up. East of its foot the highway is
  its two near lanes behind a barrier at depth `HB` 118 (its face as the far parapet's), the drop beyond it, the gore between it
  and the ramp paved and chevroned. The ramp's top runs under the flyover, and while the stage runs the flyover is put down among
  the riders (`flyFront`, sk_highwayui.js's `envItems`, at `FLY_D`; the place leaves it out of its own layer then) so that it
  hides a rider still under it (since V111, asked for: drawn behind every rider, Kael at the ramp's top crossed its face as though
  riding over it). Its underside clears the ramp by about a rider's height there (`FLY.clear` 40), so he comes out from under its
  fascia wheels first, never all at once; he starts just short of the ramp's top (`HWY_S0`), hidden.
  Its cost (since V101's first look review, where the ramp's foot on a phone came in at 117% of the fall's dearest frame): what is
  hidden is not put down. The sky and the city stop where the band in front of them hides them (`HIDE`) and are put down only either
  side of the garage below its roof (`behind`); the far parapet's band is the parapet alone and each lamp a sprite of its own put
  down where it stands (`POST`; the band's lamp at its left end had lost its head, now whole); a set piece is put down only where
  it holds anything, 32 of its rows at a time (`spansOf`, read once when it is made); the garage's parapet is a sprite made again
  when a rider tears a gap in it (`front`); at full speed the near parapet and its smear are one band (`ghostOf`). By turns against
  the build before, the ramp's foot on a phone drew in 3 to 7 ms less in three runs (over thirty turns its lower quartile 43.7 to
  40.8 ms), the picture the same but for the lamps' edges (a sub-pixel) and that lamp's head. Most of what is left is the riders: five bikes, their riders and their lamps' beams.
  V102's turned bikes and riders drew 6.7 ms dearer than V101's there at first (by turns, the fade's band then .5 to .9 and every
  part with a clip of its own); the side drawing laid straight down at its share, flat fills for the tail, seat and panels, the
  rims without a clip, the band moved out to .7 and the riders near a profile in their profile brought it to 2.2 ms (fifteen turns
  each against V101's build; the drums' frame, f4, the same to a few tenths).
- The Lantern's set pieces (since V103, asked for: a blade-lock and a felled lamp on Lamplight Street, the cleaver on the butcher
  block in the kitchen, a fish tank in the dining room that breaks and floods the floor): sk_lantern.js (the scenes and what they leave
  in the world) and sk_lanternui.js (what only the page draws). A set piece plays between two turns of a fight (`setPiece({stage, key,
  due, run, skip})`: startTurn is wrapped as the Tower Road's is; `due(sv)` is asked at each turn's start and each plays once a stage,
  `sv.pieces`), and the turn then goes to whoever's it is; `setPieceFree` (on their feet, no clinch, not carried or held) and
  `shiftTo` (a man put somewhere at once, his footing with him: the skips) are for them. A scene's poses are the fighters' own actions
  with their `station` and `lane` set to where each pose ends, so the fight's stance takes over from there; a pose that must hold for a
  line on the screen is given a long `end` (the line waits for the player). Lamplight Street: once Qadir is at half his health, the
  lock (`lockPose`, `lockHold`: blade and haft crossed between their faces, a line each) by the lamp nearest them with room beyond it
  (`lockLamp`; the street's lamps are `STREET_LAMPS` at depth `STREET_LAMP_D`, the painter's `LAMPX` and `LAMPD`), the shove, the
  reap he goes up over, and the axe in the foot of the post: `S.lampCut` (its x: the painter draws the stump, `lampStump`, takes the
  lamp out of its light and its streaks, and its key paints the layer again) and `S.lampFall` (the bite, when it falls and which way,
  `pin`: the axe's point held in the iron while it is there, a step hook). The page lays the painter's own picture of the post
  (`postSprite`) down along its fall in six lengths, each in the draw list at its own depth (`lampPoseAt`, `lampSegDraw`), its width
  kept square to its length on the screen; the lantern burns as it goes over and flares on the road (`lampDown`). The kitchen now has
  its prep table (`table:true`: the old lab's butcher block, drawn by the kitchen painter): before Orrin goes down (hurt, or by the
  fourth turn) Ilyas is bent over the block's end with his sword arm pulled out across it, Orrin's sword hand on the wrist and his
  other hand pulling the cleaver out of the block, a line, and the chop the arm comes out from under (the front arm, the one the fall
  takes); `S.cleaver` is where the cleaver is (in the block where it bit, `deep`; or in his hand, drawn by `cleaverDraw` in front of
  him and the block). The dining room has its tank in the back wall between the kitchen door and the bar (envx/env_dining.js: `TANK`,
  `tankPaint`, `liveTank`: deep green water lit from the lid, carp and koi, weed, a drowned temple; the bar moved along past it). It
  plays in every dining room fight (since V109, asked for: before, it waited for a foe to stand in front of the tank when a turn came,
  and a fight in three went by without it): at the third turn, or once one foe is left, Ilyas picks his man (`tankVictim`: a crew man
  first, then whoever stands nearest the tank, `tankGap`); one not in front of it is driven there first (`tankDrive`: Ilyas comes
  round to the far side of him from the tank, the man gives ground with his guard up along a scene's walking path round the screens
  and the table, `walkPath` and `backTo`, to `TANK_DRIVE`'s spot behind the glass partition's end, while Ilyas comes after him beating
  on his guard, `beatAction`, `guardTake`; the desk's camera takes in the two of them and the tank and a phone's follows the two,
  `tankCam`; the others turn to watch), then Ilyas kicks him back into the glass, it stars (`S.tank.state`
  'cracked', `hit`), the cracks run, and it bursts ('burst': the layer paints the empty tank and its teeth of glass); the fight's
  sides are taken again from where everyone stands (`resyncSides`), and a skip puts the two of them where the scene leaves them
  (`sv.tankEnd`). `S.flood`
  (its start): the water's front comes across the floor at `FLOOD_V` and takes each man as it reaches his depth (`slipAction`); after
  it a foot put down slides on (`updateSteps` wrapped: the step's end a little further), and every strike costs a pip more (the rule
  `lantern.wet`, 'Wet floor'). The page draws the water over the boards with the room's own live parts (`floodDraw`: the crest and its
  spray, the lights standing in it, rings off every moving foot) and the fish among the feet (`fishDraw`, flopping on the drawing's
  dice). A man a scene itself puts down (`sceneKill`: the crew man through the glass) is no exchange's kill, whatever exchange is on
  the books, so no share of him goes to the style Ilyas fights in (the growth suite counts a blow's XP to the point).
- The way out of the kitchen (since V104, asked for: leaving the kitchen Ilyas cuts the gas line, a spark from the arc-blade sets it
  off as the lift drops, the Lantern goes up and a fireball chases the lift down the shaft): sk_lantern.js. The kitchen's closing
  scene is `kitchenExit`: the wall opens on the lift (`revealStart`), and on his way to it he stops at the range and cuts the gas line
  where it comes down the back wall to it (`GAS`: its x, the cut's height, the wall's depth; `gasCut`, the blade through `gasPoint`,
  the cut in his own depth); `S.gas` is the cut (the kitchen painter draws the pipe with what moves, `gasPipe`, the two ends apart and
  the gas shivering out of the top one, and starves the burners by `gasK`). He walks into the lift (his depth past the wall's, so he
  shows only inside its opening: `K.clipRect`, `liftOpening`), turns, and the doors close on him with the blade still out
  (`S.secret.shut`, `SECRET_T.shut`: the page closes the leaves and the clip closes with them; the lift is 150 high since V104, 138
  before, and he stoops a little in it). The reveal is the lab's back room's (`revealStart` wants `deepOn()`), which the story's
  stages switch off: the scene lets it on for the moment it starts (before V104 the story's kitchen never opened the wall at all).
  The shaft's car has its roof over whoever stands in it (`carTop`, drawn with its front by depth). Three scenes follow, each a hard cut
  and each a stage of the kitchen's chapter with no card of its own (`part:'kitchen'`, noFight, cardDur 0; spliced in after the
  kitchen; they give no XP of their own, sk_growth.js, and keep his strength as it was: `sceneKeep`): `shaft` (the car going down
  the shaft, the gas come down after it; he rolls the blade up standing upright before him, `shaftRoll`, and at its last turn it arcs
  into the car's roof and the sparks go up through its vent; the gas catches and goes away up the shaft in a sheet of flame),
  `lanternup` (Lamplight Street: a knock in the house, then every window blown out with the fire after the glass and a fireball up
  through the roof, `lanternUp`; the fallen lamp lies where the axe felled it, `S.story.flags.lamp`) and `shaftfire` (the fireball
  coming down after the car, a pan off the range ahead of it; the car brakes at the foot with the fire a few feet over its roof). The
  platform's own scene now opens on the doors at the foot, without the fade: he walks out and the fire comes out of the lift behind
  him (`liftFire`: a boom and the car left burning in its doorway; the doors stay open). The shaft is its own place (`storyArena
  ('shaft')`, envx/env_shaft.js): the car stands where it is and the shaft goes up past it (`S.shaft`: y how far it has come down,
  v and acc, the run `SHAFT.run`, its landings `SHAFT.lands`; the gas, the spark, the flame going up `lit`, the fireball's front over
  the roof `ballH` from `ball`, the pan, the brakes), seen with its near wall cut away: the clay and the cut brickwork either side and
  each landing's slab, the back wall's brick going by with a lamp and a brass plate at each landing, the car's rails on their brackets,
  the hoist's sheave at the head, the counterweight passing the car half way, the car in brushed steel lit by its strip (its face and
  the glass doors he shows through are in the draw list in front of him: `frontItem`, sk_lanternui.js), the fire over all of it
  (`fore`). The street's painter draws the house going up (`liveInferno`, `S.lanternUp`, `openings`: the windows below and upstairs,
  the door, and the roof the fireball goes up through; the game's fires burn in the two windows and the door below, and upstairs the
  painter's own rooms burn behind their frames), the ground floor's blast with it (fire rolling out of its windows and its door). Its
  puffs of fire and smoke are made sprites (`infSpr`), stamped into soft layers since V114 (`infStamp` without the effects kit): at V104's first review the frame at the blast's height
  cost a phone twice the fall's dearest, with a gradient made for each of a hundred puffs, the grenade's blast drawn again
  (`S.bistroBlast`), a second fireball out of the door and a fire in every window upstairs; it is about one and a half times it now
  (kept.json, `lanternup_x1.4`). The car's floor is a lit steel plate so his boots and legs read on it. The page makes their sounds
  (the gas's hiss, the arc's crackle, the whump, the knock in the house, the fire's roar: sk_lanternui.js); the recorded lift, brakes,
  boom, glass and fire are the stages' own (sk_sfxui.js). The look tools shoot these short stages on their times (`'x1.4'`: seconds
  from the stage's start, the frames drawn until it comes, places.js and lines.js; a `'t'` moment's shot comes about a third of a
  second past it, and a moment under two seconds or one too close after the one before lands later still: V104's first review shot
  `lanternup_t2.6` and `shaftfire_t2.5` in the stages after them).
- Under the city (since V105, asked for: goblins chasing the train on a pump trolley, Ilyas throwing one into its lever and the cart
  flipping; the line crossing a flooded cistern on a chewed trestle that goes down a section at a time right behind the flatcar; the
  goblins cutting the brakes, the train smashing through the buffer stop into Ixet's camp, Ilyas leaping clear at the last second):
  sk_under.js and sk_underui.js. The flatcar's tail is in the line's picture now (`LINE_REAR`: the tunnel painter's deck ends there,
  with the end beam's buffers, the coupling and a red tail lamp; behind it the line's bed at `LINE_RT` with its sleepers and the car's
  own rails, `behind`, and the dark down the line laid over it and over the trolley a little way back, `lineDark`). A body off the back
  of the car stands and lies on that bed (`f.offCar`, Fighter.gr; `f.offstage` too, so the world's edge at x 8 does not hold it) and is
  left behind at the line's speed (`f.leftBehind`). A scene's camera can look past the stage's left edge (`S.camCut.x0`: how far left
  the view's edge may go, sk_storyui.js; by default 130 left of 0). The trolley is the line's set piece (`trolley`, due once the fight
  is five turns in and a goblin on the deck is free): `S.trolley` comes up out of the dark (`come`) and holds just off the tail
  (`chase`, `trolleyHold`); its crew are drawn goblins, Fighter objects not in S.F, posed each step from the cart and its walking beam
  (`gobPose`, the game's ik for knees and elbows; `trolleyBeam`) and drawn by the tunnel painter behind the car (`crew`, the car's deck
  and side over them); the goblin he throws is the fight's own, by the game's carry, onto the beam's pivot, and then the cart goes over
  its front axle (`trolleyXf`: every point of it and its crew through it), its crew thrown off (`crewFling`, `flingStep`: up and over,
  down onto the bed, and away at the line's speed), and falls behind. The line's end is `lineEnd`: the brakes on for the trestle,
  `S.cistern` (x0 to x1 along the line, the screen's x plus S.scroll) where the tunnel painter leaves its wall, vault, bed and the road
  beside out (`cisSpan`, `cisPath`) and draws the flooded hall instead (`cisBack`: the water at `WY`, a row of piers with a lamp on one
  here and there and its streak in the water, the street's light in gold shafts from the drains' gratings, `shafts`, mist, the hall's
  near wall's face) and the trestle (`trestle`: a bent of three posts every `CIS.sec` with its braces, gnawed low, the stringers,
  sleepers and rails); behind the tail each section goes down once the car is off it (`falls[k]`, the game's: when), and its timbers
  float where it went in. Then the goblin at the brake hose at the near side's bogie (`S.brakeCut`, `BRAKE`, a drawn goblin; he goes
  down on a knee at the edge to look over it, `edgeLook`; the tunnel painter draws the train pipe, the hose and its cylinder, cut,
  whipping and blowing its air out, `brakeGear`), and the train running on into the dark. The deep station's opening is `deepCrash`:
  the train's light growing in the left bore (`S.boreLight`, the station painter's `boreLight`), then the train out of it at `DEEP_RUN`
  with him on the flatcar's front (`DEEP_FRONT`); in slow time he leaps off over the pit's edge onto the platform (`leapOff`, the
  vault's poses) and the engine goes through the buffer stop (`BUF`) into the camp (`trainCrash`, `S.wreck`): it ploughs on `BUF.stop`
  and rears up on its trailing wheel (`T.tilt`; the car off its rails, `T.carTilt` and `T.carDrop`: the train painter turns its parts by
  them and steams, `wreckFx`), its lamp and core going in fits; Ixet comes out of the smoke and the goblins drop in. The station painter
  draws the end of the line at the tower's end (`campLive`: the buffer stop, the barricade of junk, the hides on poles across the depot
  bore's mouth, Ixet's seat of sleepers, the fire in its drum; thrown about once `S.wreck` is set) and the pieces thrown out in front of
  the engine (`wreckItem`, by depth). The look tools can shoot a moment of a closing scene (`'o6'`: seconds from its start) and of the
  first scene played in a fight, a set piece's (`'c3'`), places.js and lines.js: the line's trolley, trestle and brakes (`line_c3.7`,
  `line_o8`, `line_o14`) and the crash (`deep_x4.6`). In the shaft (V104's) the fireball's light ahead of it goes on past the car's roof down the walls
  either side of the car, and the dark fire over it warms into its front: at V104's review each ended in a straight line.
- The beasts' look (envx/beasts.js; since V113, asked for: the goblins and the lizard-man looked cheesy beside the other characters,
  their joints off; make them more creature-like and stylized). Both are drawn as creatures, not men in costume. Each limb is one
  silhouette with its muscle in it: the figure kit's tube with an outline of its own down each segment (`MUS.gob`, `MUS.liz`: [t,
  front, back] as shares of the half-width; `orient` puts them on the tube's sides, `bendA` says which side is the inside of a bend),
  as Ilyas's bare arm has. The joints are bone, never a ball stuck on: a point at the elbow out of the back of the bend (`spur`), a
  knobbed knee on the goblin and a horny scute on the lizard's. Both stand on their toes: the drawing parts the game's shin at a hock
  (`hockOf`: up the shank from the foot and out behind it, on the side the knee does not bend to, in the leg's own frame so a leg
  kicked up or lying flat keeps its shape; the goblin's .3 and .16 of the knee-to-foot length, the lizard's .4 and .25), the leg one
  tube from the hip through the knee and the hock to the ball of the foot (the game's foot point), a heel of bone at the hock, and
  long clawed toes forward from the ball (`toes`: along the floor when the foot is down, on from the shank off it; two joints to a toe
  only in a close view). The game's bodies, joints and tail are as they were: only the drawing changed. The goblin: thicker limbs
  (forearms thick under the elbow, wrists like sticks), long swept-back ears, a scowling brow of bone (`GOB_BROW`), five big crooked
  teeth, a smaller eye with a smaller glow; fingers of two joints in a close view. The lizard: a barrel of a chest under a hump of
  shoulder (`TORSO`, `BACK`, `WIDE`), one row of hooked spines from the back of his skull down his neck, back and tail (`ridge`: dark
  horn, the edge toward the light caught in it; turned, each seen as a fin), horns swept back off the skull for the old fan of spines
  (`LIZ_HORN`, `hornPath`, lit as main forms; in the round a pair of each), a hooded brow over a smaller slit eye, a crocodile's uneven
  teeth (`LIZ_TOP`, `LIZ_LOW`), a leather harness with an iron ring for the riveted chest plate and the chain, a smaller darker
  pauldron, kilt strips cut to points, a goblin's skull with its long snout and a string of fangs for the two round skulls, no ochre
  bars on the face; the bony bumps down his back are gone (they read as studs in a close view; `DBG.osteo` draws them). The eye of
  either still goes warm when the game offers an opening on him. Timed by turns against V111's beasts on this machine: the lizard the same,
  a goblin about a tenth dearer (more outline to rim). `node uiwork/beast_studio.js`, `uiwork/beast_shots.js` and
  `uiwork/beast_turns.js` shoot them (under Screenshots).
- Three kinds of goblin (since V115, Nov 10; asked for: goblin sizes can vary, the toss and the cut in half still working; a pack of
  them was one body). `BeastLook.GOB_KIND`: the skulker is the goblin there was (106 to 119 cm, .72 to .86), the runt 90 to 101
  and .6 to .7, bent lower over a wider stance, the brute 122 to 134 and .98 to 1.14, more upright, longer in the arm and
  heavier in the head. `goblinKind(seed,temper)`: a rusher is a runt (.55) or a skulker, a brute a brute (.7) or a skulker, any
  other temper (and a goblin with none: the trolley's crew, the one at the brake hose) a skulker, by dice of its own, so a
  seed's other numbers are what they were. The body hook passes the temper (sk_story.js), and the body is the game's as before:
  a goblin's reach, weight and the gap it fights at go by its kind. Its drawing unit is its girth now (`size`, `GIRTH` .7 of its
  build over a skulker's middle, .79; sk_beast.js `beastSz` is the game's copy and must say the same; the lizard's is as it
  was), so a skulker off that middle is drawn up to 6% wider or narrower than before. The toss and the cut have no size in them
  but the toss's `build` mod: +2 on the slightest runt, +1 on a skulker, -1 on the heaviest brute, which is 90, 85 and 75 in a
  hundred in the lab (skill 4, a goblin of skill 1 on its feet). `beastpage` checks all of this.
- V115's look review (Nov 10). The bodies changed, so every seeded fight goes differently and the review's fight frames are
  other moments than V114's. Its first run failed ten. Five thin lines, put right: two on the goblin's fist, sized to a
  skulker and under the rule on a runt (floored at 1.5 and 1 now), and the tunnel mouth's three arcs (1.2), the mile plates'
  frame (.8) and the Ward's inner ring (.8), none of them in a frame before (1.5, 1 and 1 now). Five frames, each judged and
  kept in kept.json with what it measured: the dining room's f5 (outline 60%, open: he is at the room's left end, low in a
  sweep, dark on dark), the kick on a wide screen (outline 65%, at the line: Kade's size hides more of him), the kitchen's f2
  on a wide screen (ground .196, at the line: by the yard door), the avenue's f8 (not a repeat: the dome and the tower 87 px
  apart). The first two kinds are the first keeps under the style guide's rule 8: kept.json has `outline` and `ground`
  sections now, and the lookbook says so at each place (the dining room mixed for it). V114 built beside it gave the numbers
  before: `git worktree add <dir> <commit>`, node_modules linked into it, its own audit.js on the four places, 14 s a place.
- The way out of the kitchen in more detail (since V114, asked for: more detail and effects in the restaurant's explosion and the
  lift). All of it is drawing (the scenes' times, the game's records and the dice are V104's): the effects library lends its sprites and
  its soft layer to the painters (`FxLook.kit`: glowSpr, puffSpr, tongueSpr, heatOps, stamp, soft, SMOKE, SOOT, HEAT; envx/fx_guns.js).
  The gas cut (env_kitchen.js `gasPipe`): sparks off the iron thrown on the way the blade went and bouncing on the floor, the ends
  white and then red and cooling, the lower piece knocked aside at the elbow, a pale jet of gas roaring down out of the top end with a
  burst of rust and dust off it, drifts of gas hanging in the room after; the burners go out pot by pot along the range, each flame
  jumping once first (`gasKj`, `gasOut`), each leaving a wisp of smoke. The shaft (env_shaft.js): the gas pale wisps rolling over the
  car (a soft layer); the arc forking on its way up to the roof, the spot it strikes white then red, its sparks some up through the vent
  and the rest bouncing on the roof's plate and off its edges (`sparkStrokes`, one stroke a colour); the ignition a blue flash and a ring
  of blue flame off the vent (`blueSpr`), the front a rolling band of flame with a blue edge eating into the gas, its light on down the
  walls either side of the car, tongues left on the walls, the gas pooled on the roof burning on and guttering out (one `FxLook.fire`),
  its smoke, soot and embers coming back down. The fireball down the shaft: a rolling mass of puffs born white-hot at its front that
  roll back up through it as they cool to red and then soot (oldest first, the hottest last: a soft layer at a third of the screen's
  resolution), its middle leading, its dark fire warm right down into its front and fading out there (two straight edges at the first
  try), burning scraps and embers ahead of it, the fire spilling over the roof as it arrives; the pan strikes sparks as it lands; the
  brakes' shoes glow and stream sparks. The Lantern (env_street.js `liveInferno`): the windows flicker and dust sifts off the cornices
  in the knock; a shock ring over the flags and (not with reduced motion) one through the air; jets of flame out of every window upstairs
  in the first moment, then flames licking out of their tops; the burning windows standing in the wet as trembling streaks down the
  flags; frames and shutters thrown out turning, menus and bills coming down slowly, burning; the puffs of fire and smoke stamped into
  soft layers (cheaper than the sprites stamped at full size). The roof's fire, its glow on the smoke and its embers are drawn over the
  fireball's smoke in the world's pass (sk_lanternui.js: drawn by the street's painter they lay under the smoke and did not show), its
  foot clipped behind the roof's top. At the platform the burning car pours smoke out of the top of its doorway (`FxLook.smoke`, lit),
  with a gout of flame over the doorway's head in the first moment and embers (sk_lanternui.js). Costs by turns against V110's build (412x714):
  the fireball's x2.6 about 45 ms (59.7 before), the Lantern's x1.4 a ms or two over, its x3.2 four to six over.
- The window cleaners' cradle (since V106, asked for: Kade kicks Ilyas through the office glass and both land on the window-cleaning
  gondola outside the tower; they finish the duel there while a cable snaps and the platform hangs vertical; then Ilyas climbs back in
  to deal with Hallowell): sk_gondola.js and sk_gondolaui.js. The office's fight has a set piece (`kick`, due soon: two turns in with
  Kade hurt, or five turns in): Kade drives him back to the glass (`backTo`) and a front kick (`kickAction`: the anim's `kick` foot
  target) puts him back through a pane (`KICK`, the office's first pane, `glassBreak`), his hand on Kade's lapel, so both go out
  (`throwOut`: a carry with the depth going on out past the glass; seen only through it, `clipRect`), and the scene goes straight on to
  the cradle's stage (`gondolaGo`: his strength as it is, `healAt`; Kade's, `flags.kadeHp`; the pane, `flags.officePane`). So that the
  duel is the cradle's and comes at all, Kade's strength in the office before the kick goes no lower than `KADE_KEEP` of it, and on the
  cradle before the rope parts no lower than a breath (`kadeFloor`: the blow is cut to it, one that would have killed puts him down,
  with no finisher, as st.spare does in the Pit; a death with no exchange on the books, a scene's or a test's, goes through). The cradle
  is a stage of the office's chapter with no card (`gondola`, `part:'office'`): its own place (`storyArena('gondola')`,
  envx/env_gondola.js: the tower's curtain wall, a floor every `GOND.floor`, its glass giving back the city far below, `reflPic`, a
  picture made once: the horizon at his eye, the sky dark over it, a carpet of lights under it running to it, the avenues in lines of
  light, a few towers' tops; behind the glass a room lit here and there, its desk, lamp, chair and blind, and the bays the right rope
  runs up past lit, `ROPE_BAY`; the work lamps' pools on the glass, `lampPools`, a picture made once with the rain running down the
  glass in it (a smooth pool read as a flat patch, and rain laid over the whole face cost a phone some 20 ms a frame); the rain going
  past; the street's light coming up the face; the night past its corner, its haze and stars; the cradle's deck, rails, stirrups,
  hoists, work lamps and ropes, its near side among the people, `frontItem`), the ground off its ends far below and the stirrups holding
  the bodies on it (`collide` wrapped). `S.gondola`: `dy` (it bucks as they come down on it), `tilt` (swung down on the right rope,
  about its drum: `gondXf` turns every point of it, the painter's and the bodies' alike), `snap` (when the left rope went), `wy` (the
  face going down past him as he climbs). Its set piece `snap` (three turns in, and Kade at a third of his strength or eight turns in;
  on their feet or not, but in no clinch): the left rope parts and the cradle swings down until it hangs; the two of them are held by
  the scene, each taken to a set depth (`GOND_HANG`) so that his hand meets the rail whatever lane the fight left him in (`f.pin`: a
  pose in gobPose's terms set after the world's step, envPost wrapped; `f.hanging`: no ground under him; `hangPose`: a body hanging from
  a hand, the other free), Ilyas by a hand on the back rail high up, Kade at the bottom stirrup, climbing at him and cutting at his
  legs; a heel in his face and Kade falls away down the face (`sceneKill`). The climb is the stage's closing scene (`climbOut`: up the
  rail to the drum, the blade away, hand over hand up the rope two floors while the face goes down past him, in at the gone pane). The
  office again is `officeback`: the pane gone (`S.story.glass` at rest), in over the sill (`vaultIn`), and the game's last scene with
  Hallowell begun by the opening itself (`beginFinale`; the stage has no enemy), its end the stage's; its closing scene is the office's
  own, which goes out through a pane already gone if there is one (sk_story.js). The cradle and the office again give no XP of their own
  (`noXP`, sk_growth.js: nor do their enemies count toward a later chapter's start); the office's own, which its clearing would have
  given, comes when the cradle is cleared. The look tools shoot the kick (`kick_c0.9`, a place of its own so that the night through the
  glass is not counted against the office's gold), the cradle (`gondola_x1.2`, `_f3`, the rope gone `_c1.8`, Kade climbing `_c4.4`, the
  climb `_o3.2`) and the office again (`officeback_x1`, `_t8`).
- The held sounds (sk_storyui.js, run from `V11UI.tick`): the bike's engine (`engineFrame`: the first bike in `S.veh` with `run`
  above 0 and near the picture; its level `ENG_LVL` x run, a quarter when far), the rails (`railFrame`) and the wind (`windFrame`).
  Each is one voice made once and set every frame. A held voice's modulation must work on a gain of its own ahead of the level,
  never on the level's AudioParam: an LFO connected to a gain param is added to whatever the param is set to, so setting the level
  to 0 leaves the throb going. Before V62 the engine's did exactly that and the engine played on, as loud as when he rode, from the
  opening to the end of the story (even with the sound off). The engine is now stopped after `ENG_HUSH` seconds quiet. Suite:
  `soundpage` (sk_sound_page.js) hears the page's own output at the master gain (Chromium with
  `--autoplay-policy=no-user-gesture-required`, an AnalyserNode on `master`, the game held still while the audio plays on).
- The prologue's song (since V68): music/lepers_ascent.mp3, "Lepers Ascent", the author's own track (made with Suno; cover art and
  tags stripped, the audio itself untouched). `MUSIC` in sk_storyui.js starts it on the 'stage' story hook for the first stage (sundown: Begin and Play
  again; a chapter from the menu does not start it) and it plays once through, about five minutes. Over http(s) an audio element with
  `crossOrigin` goes through `MUSIC.g` straight to `AC.destination`, not `master`, so the effects checks never hear it and its level
  (`MUSIC.lvl`, .5; the track is -16.7 LUFS) holds on iPhones, which ignore an element's own volume. If it will not load that way
  (another origin without CORS) it falls back to a plain element at that volume; a page opened as a file always plays it plain (the
  graph would hear zeros). Sound off or the page hidden holds it; the 'quit' hook fades it out and drops it; a play() the browser
  refuses (no press yet) tries again at the next click, key or touch. The page loads it beside itself by a relative path: the
  published page needs the file published with it (see "Publishing"), and uiwork/qa_*.html have none (it simply does not play).
- The recorded sounds (since V69): sk_sfxui.js plays the prologue's sounds from recordings, "The Long Night Sound List" (153 sounds)
  made in code by tools/sfx. One file a sound in sfx/ (its takes one after another, or a loop with a margin each side), and
  `SFX_MAN` says where each take sits (`{t:[[offset, length, LUFS], ...]}`) or a loop's window (`{l:[start, end]}`). Over http(s)
  the page loads them beside itself: the fights' own (`SFX_FIGHT`) always, a stage's (`SFX_STAGE`) with it and the next one, and in
  the lab the ground's footsteps, the room's kit and the guns' when a gun is in the fight; what is no longer wanted is let go. A page
  opened as a file, or a call whose recording has not loaded yet, plays the synthesized sounds as before (uiwork/qa_*.html have none).
  The sound hook is wrapped last (sfx is the last name in FEAT), so it hears every call first, with a third argument the inner
  wrappers never see. The game's calls keep their old keys (the synthesized sounds and the logic suites still hear them) and say more
  in it: `{s:'desk_slam'}` names the recording, `{skip:'desk_slam'}` is silent while that one is loaded (another call carries the
  moment), and `take`, `delay`, `dur`, `g` (gain), `A`/`D` (the fighters: a blow sounds by the striker's weapon), `kind` (a blast),
  `door`, `clack`, `tumble`, `body` (a falling body: one thud for all of it, none in the jolt of a scene put in place), `pit`. A key
  with no synthesized sound that is a recording's name (`maize_push`, `lift_doors`, `tail_writhe` ...) plays only the recording.
  `sfxRoute` is the table from a call to a recording (a swing by the weapon's mass, a thud by its weight and the floor, `sfxFloor`).
  The held sounds, from `V11UI.tick`: the stage's background (`SFX_BED`, crossfaded), his bike on two loops blended by speed (the
  synthesized engine, rails and wind stand down while their recordings are loaded), the riders' bike, the rails and their joints, the
  carrier, the fire, the train at the platform, the freight lift, the helicopter's hover (on the roof, and over the Tower Road, fading
  as it goes off the picture) and the fall's wind. Footsteps are the game's
  own steps (`f.steps`) put down, by the floor; fight footwork scuffs now and then. Levels: `SFX_GAIN` (the one-shots peak at -1
  dBTP) and `SFX_LOOP` (a loop's loudness in LUFS where it is heard fullest; the files hold -20). Every recording goes out through
  `SFX.bus`, which the sound switch closes at once. Voices are capped (`SFX_CAP`, 4 a sound, 40 in all). Nothing here writes what
  the game reads. Suite: soundpage (over http, from a server it starts).
  The generator, tools/sfx (Python 3 with numpy, scipy, soundfile and pedalboard, matplotlib for the sheets; ffmpeg with libmp3lame;
  a C compiler makes the filters much faster, else they run in Python): list.json is the list, rec_*.py the recipes (one function a
  sound, `@sound(key, takes, kind, L)`), gens.py and amb.py the families they are made from, dsp.py the kit. `python3
  tools/sfx/render.py <out> --web --install .` renders every sound (about half a minute here), packs them and installs sfx/ and the
  manifest (<out> is a folder outside the repository, or tools/sfx/out, which git ignores); `python3 tools/sfx/render.py <out> KEY
  ...` renders some (the masters, to listen to, in <out>/wav), and `python3 tools/sfx/sheet.py <out> <sheet.png> [KEY,KEY]` draws
  their spectrograms (a loop's seam measured). A take is seeded by its key and number, so a render comes out the same every
  time. A new sound: its recipe and its line in list.json, render all and install (the manifest installed is the whole of
  <out>/web/manifest.json), its level in `SFX_GAIN` or `SFX_LOOP`, the stage that loads it in `SFX_STAGE`, and the call that plays it.
- Voices (since V98): the cast says its lines aloud, so far the opening's, the field's (V98), the Avenue's and the Checkpoint's (V99; the
  Tower Road between them has one line, Kael's at the helicopter since V107, not voiced, so since V101 the Checkpoint's load with it,
  not with the Avenue),
  Lamplight Street's and the dining room's (V100): Ilyas's eleven, Qadir's three, one each for the Driver, the Pack leader, the
  Sergeant, Brask and Iyla. The
  recordings are Suno speech, made through the author's Suno connector: one take a character for a scene or two, so a voice stays
  the same from line to line (separate generations come out as different men), the author choosing the take. `VO_LINES`
  (sk_vo.js) names each line (id, the stage that loads it, who, its words exactly as its speak() call has them) and `VO_LEN` its
  length; `speak()` keeps a voiced line up at least its length and .35 seconds (`S.say.vo` names it), so a scene times the same with
  the sound on or off. The page (sk_voui.js) loads the stage's lines and the next stage's from vo/ by a relative path, starts a line's
  recording as it comes up, stops it when the line is moved on, gone or replaced, holds it with the game (the menu, the page hidden)
  and goes on from where the line had got to; a file that loads late starts only within .4 seconds of its line. Voices go through a
  gain of their own straight to the speakers, as the song does (`VO_GAIN` .8: the files hold -16 LUFS), the song steps back to .55
  of its level under a line (`MUSIC.duck`), and the sound switch closes the gain. A page opened as a file plays none.
  Making them: tools/vo/cut.py cuts the takes named in tools/vo/takes.json (the file in tools/vo/takes/, the Suno clip, who, the lines
  it carries in order, the longest pause to keep inside a line) by Suno's word timings for the clip (tools/vo/align/<clip>.json, from
  the connector's lyrics-alignment; the takes not chosen are kept there too), from a little before each line's first word to a
  little after its last, any longer pause inside it taken in, a take's lines brought to -16 LUFS together, peaks under -1.5 dBFS,
  mono MP3: `python3 tools/vo/cut.py --install` writes vo/ and `VO_LEN` (`--takes DIR`, `--out DIR` for a trial). Suno's timings
  are sometimes wrong (a word put after the pause it came before), so the tool checks each cut against the take's own sound and
  reports, on a "!" line, talk no line keeps or a stretch that begins or ends mid-word: the fix is that word's start and end in the
  align file, then cut again. Talk left out can also be sound beyond the script (the Driver's take ends in a cough, a breath and a
  chuckle), right to leave out: a take's `skip` in takes.json names it, and the check passes over it. This workspace cannot reach
  Suno's file host, so a take comes in as a file the author downloads and attaches. Takes share titles, so a file is told by the clip
  id in its comment tag (`ffprobe -show_entries format_tags=comment`). Suno often reads a short line twice or adds a breath, a
  chuckle or a throat-clearing: a reading not used is null in the take's lines, sound beside the line goes in its `skip`, and a
  take's `tail` (seconds after the last word) shortens the cut where a sound follows the line closely. A correction to Suno's timings
  is noted in the align file's `fixed`.
  Keeping a voice: a new generation comes out as a different man, so a character's later lines are a continuation of his first take
  (the connector's audio-extensions-create from just after its last line, the same style, audio_influence .85), and the take is the
  joined clip (audio-full-song), its earlier lines null: Ilyas's Avenue and Checkpoint lines continue take I from 26.2 s (the author
  chose the second of the two continuations), and his Lamplight Street and dining room lines continue that continuation from 8.3 s
  (the author's pick of four; the joined take ends in a groan, breaths and a held tone, skipped). Shouted lines come out deep and
  growly, as if processed, whatever the style asks (the Sergeant took five rounds). The elves are aristocratic and upper class, each
  with a manner of their own: their styles name the accent ("mid-Atlantic upper-class accent, aristocratic" as Ilyas's, or an
  upper-class English one) besides the manner, and since it often comes out ordinary American anyway, make several (Qadir took over
  fifty takes, Brask twenty; the author chose Brask's third reading). Suno's speech rewrites the style into its own line, adding a
  manner of its own ("deep bass register, flat affectless monotone", "tense and strident"), so most reads drift to the same older,
  somber voice; and for all `backing_music: false`, about a third of the takes for bright manners (smiling, a showman, a salesman)
  came with music under the voice, which no cut can take out. The connector's audio-analysis tells a music bed better than its
  listener does (`terms` "music + speech", "song" or an instrument; "a cappella" or "speech" when there is none, and it often calls
  speech singing). A voice saved in the author's Suno library (voices-list, its id as `voice_id`) holds the timbre, and its takes
  came out clean. A new line: its take (the script word for word, a blank line between lines; the style kept to the
  voice, "spoken word, voice only ... close microphone, dry voice recording", with music, instruments and reverb in the negative
  style, since words for a manner such as "elegant" can bring in a music bed), the alignment saved, its entry in takes.json and
  `VO_LINES`, cut and install. Suite: soundpage (every voiced line is one a scene speaks, word for word, with its file; over http
  the opening's and Lamplight Street's load with their next stage's, the Avenue's with it and the Checkpoint's with the Tower Road,
  the dining room's with it, and they play, step
  the song back, stop, go silent with the switch and hold with the game).
- sk_lookui.js (Kael), sk_castui.js (everyone else), sk_figui.js (FigKit: the shared shaping and light). drawFighterItem in sk_ui.js.
- How each of them stands (since V115, Nov 9): sk_cast.js `STANDS` (the named, keyed by the shown name; the hero's entry is `Kael`),
  `STAND_CREW` (the crews, by wardrobe: `f.ward`, or the restaurant's room in the lab) and `standOf(f)`. Standing easy in a scene
  (`easyBody` and `easyArm`, sk_story.js) reads it: how high the hips ride, the lean, the feet and how near their marks they must
  be, the chin, both hands, and whether he keeps still. An elf stands tall and still, each named one in a way of his own; a crew
  member slouches and shifts, his slouch, his width of stance and what his free hand does from his seed. `STAND0` is the old
  stand: the Pit's people, the beasts and Kael with an arm gone keep it, and every walk has it under the gait. A body pose may
  say `top`, how high the hips may ride (`pelvisY`: .96 of the leg unless it does, which keeps the knees bent); the stands ask up
  to 1.03, and that is what straightens a leg. Hip and feet together must leave the back leg short of straight (about hip less
  .04 from hip to foot, more as the feet part). A weapon longer than the hand is high is raised until its point clears the floor.
  `node uiwork/look/lineup.js` shows everyone side by side; the fighting guard is not part of this yet.
- A figure's build and shape in the drawing (since V115, Nov 9; sk_castui.js). `heft` is how much of a body's bulk shows in the outline,
  [the torso, the limbs]: `CastLook.HEFT` (.8 and .7) for the named elves and the crews, whose wardrobes say `heft:1`; a look that
  does not say keeps the old .3 and .4 (`HEFT0`), which the Pit's people were drawn to. A named figure's `shape`
  (`CastLook.shapeOf`) is his own beside that: chest, waist, hips (how deep he is there, both sides), belly (the front, at the
  waist), back (behind, at the shoulder blades), neck, shoulder (the top of the arm), arms, legs, hands; his head's size is
  `head.scale`. 1 leaves a thing as it was, and a look with neither is drawn exactly as before. `draw()` applies the shape where
  it places things across the torso (`at`) and in the limbs' widths (`WA`, `WL`). Turned, the torso's sections carry the shape
  themselves, so what is placed from a section goes by `at0`, the unshaped place, and the turned maps are wrapped to shape what
  is placed on them. All of it is drawn only. The heights are the game's (sk_cast.js `ELVES`): 178 to 208 cm since Nov 9, Orrin
  and Kade taller and Doran and Kessa a little shorter; CAST's `build`, the Help and sk_cast_page.js repeat them. The man in
  white is drawn as he was, with no shape or heft: the roof's colour script read under its limit once with a shape on him, in a
  full run where that suite's readings wander (Pitfalls), and he was put back sooner than find out which it was.
- The finer figures (Nov 10; asked for: every character model analysed and its drawing improved; behind a switch, not in the game
  yet). `FigKit.fine` (sk_figui.js; `window.FINE_FIGURES` set ahead of the script turns it on, as a tool or the flow test does) is
  off in the game's page, and off, every figure is drawn exactly as before: each part below is reached only through it. What the
  analysis found: the beasts carry the most drawing (claws, teeth, hide, form) and show it at the game's own size (`LOD` in
  beasts.js), while the cast and Ilyas, drawn to a simpler tier there, had mittens for hands, capsules for boots and blank faces.
  On: hands with fingers (`FigKit.fist`: a knuckle for each finger and the thumb across, round a grip along the weapon or closed
  on nothing; `openHand` on anyone the story poses with a `guardArm` of his own, or who lies dead; every Fighter has a `guardArm`
  method, so only an own one counts); boots with a shaped shaft, a round toe, a thick sole and a band round the top
  (`FigKit.boot`), shoes with a heel (`shoe`); faces in profile (`faceOf`, sk_castui.js: planes a little lighter than the skin for
  the cheekbone, the side of the nose and the lower lip, since a face is too dark to take a darker mark, and the dark kept for the
  eye's socket, the nostril and the mouth, all placed from the skull's own outline; a human's eye with a pupil and a thinner rim on
  his ear in a close view); in a close view only, a flap on a jacket's hip pocket, two buttons at its cuff, a belt's buckle and the
  crease down a suit's trouser; a rolled sleeve that ends above the elbow in a band along the upper arm, in place of the round
  roll that sat on the joint, and a braid plaited (`braidFine`: strands crossing over a tapered rope, a tie, the loose end below
  it) in place of the run of lobes, with the shade of each strand under its light on a head's hair close up (asked for Nov 11:
  the orc woman's hair to look more like hair, her elbows less like bubbles; everyone with rolled sleeves gets the sleeve); and
  in `FigKit.light` a rim that narrows as its edge turns from the light (`fineRim`: at the
  game's own size it keeps over half its width, the look's rule 8) and a shade along the edges that face away (`fineShade`). The
  beasts take only the rim and the shade and look as they did. Costs with it on, timed as the timing checks time them: a cast
  figure 1.12 to 1.14 ms (0.97 to 0.99 off; the limit is 1.2), Ilyas 1.14 to 1.18 (1.12 to 1.15; 1.5). The cast's close-view
  detail at the game's own size was tried and costs 1.31, over the limit, so the tiers are as they were. The turned head
  (`headRound`) is as it was. `node uiwork/look/figsheet.js` shoots everyone before and after (under Screenshots); with the switch
  off its cards are the same as main's, pixel for pixel (46 people, standing easy at 3.4 and in their guard at 2).
- A place for a skin in the cast's painter (Nov 11; asked for: skins for everyone, as Ilyas has; in the test pages only).
  `CastLook.skin` is null in the game and nothing below runs. Set (spike/phaser/cast_skin.js, whose README says how the skins
  are made), the painter still poses and layers a figure and the skin's textures are laid on in profile: `env.tex` in `paint`
  fills an arm's or a leg's shapes from its texture, `torsoAll` draws the torso's two layers (`torsoA` and `torsoB`, split so a
  braid swings between them) and `drawHead` the head from theirs, the eyes over it as ever, and a shape with no texture takes
  its material's tile (`env.sn`). To make a texture the skin has one part painted alone on a figure stood straight (`o.only`,
  `BK` in `draw`: nothing else is painted, a coat's skirt is not stepped, the folds at the joints are left out since they are
  drawn each frame) and each shape handed to the skin's own painting (`SKIN.baking` in `paint`, the hair, a hat and a beard
  too). `FigKit.light` takes `o.pa`, its plane and shade part strength over a texture. With no skin set every card is as it
  was, the finer figures off and on (the same 46 people, two poses, two sizes). A turned figure is painted as ever.
- The crews' sizes and types (since V115, Nov 10; asked for: crew body sizes and types). A crew man's height and build are the game's
  (sk_cast.js `HUMAN_BUILD`): 154 to 176 cm and .94 to 1.44, where they were 160 to 176 and 1.04 to 1.34, so every seeded fight
  with a crew in it plays differently from before; the Help and sk_cast_page.js repeat the heights. His type is the drawing's
  (sk_castui.js `CREW_TYPES`, each a `shapeOf`): plain, lanky, wiry, slope (round-backed, narrow in the shoulder), top (heavy
  above the belt), stocky, paunch, pear. `crewType(room,seed,bulk)` picks it by dice of its own from the list for his build
  (`CREW_PICK`: slight, middling, heavy), so a slight man is never a paunch, and gives his head its size (.93 to 1.08);
  `crewSpec` takes the bulk as a third argument and says `type`. Only wardrobes with `heft` get one. Drawn only.
- sk_lightui.js (FXL): effects Full/Lite/Off (localStorage sk_fx; auto-drops to Lite on a slow device, never under SK_TEST). Full
  draws each fighter into a sprite (ctx swapped) reused for cast shadows and reflections; the fx are restyled as light; the vignette
  is CSS (data-fx on #wrap). With Off the picture is the old one.
- sk_hudui.js: the full-screen HUD. Modes by size: land (phone sideways), port (phone upright: one focus plate per side), tab, desk.
  Command dock with tabs (strike, move, tactics, room, aether; the tactics tab's key is still `guard`), menu and log drawers. The
  Room tab shows only while the room offers something (sk_roomui.js); on a desktop the room's two buttons sit in the Tactics group.
  While Ilyas fights with the arc-blade the stance bar sits over the moves (sk_stancesui.js: the dock's first row upright, over the
  bar beside the tabs sideways and on a tablet, the dock's top row on a desktop).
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
  lamps as lights, `LayerTest`) and spike/layers/options.js: their three rows under "Look" in the panel (Drawn movement, Depth,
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
  sixteenth the size every fourth frame, its small bright spots, four at most, kept by their place in the world and eased in over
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
- sk_envui.js + envx/ (via sk_sceneui.js): rooms paint their still parts once into a layer and draw what moves each frame.

**Animation (since V64).** A move is `f.action={t0,end,body:[keys],arm:[keys]}`: keyframes `{t,v,e}` of body poses (px, pz, crouch,
lean, stF, stB, th, top, lift, kick, kw) and arm poses (hand, wAng, off, tilt), sampled by `sample` in controlAndForces and driven into the
ragdoll by its motors. sk_anim.js names the poses (`POSE.body`, `POSE.arm`) in the body's own units, as GUARD writes the guard: crouch
and lean, the feet `sf`/`sb` in leg lengths, the hand `hx`/`hy` and the free hand `off` in arm lengths, the blade's angle `w` (or `wg`,
the weapon's guard angle plus it), the head's `tilt`; `two` is what changes with the weapon in both hands, `free` keeps the free hand
off the grip. A pose with `on:'guard'` stands on his guard and is sampled live (what it does not say comes from the guard, `add` adds to
the guard's own values); `on:'now'` is laid over where he is when the move is planned; anything else is fixed at planning. Planners
write tracks with `bodyKeys(f,[[t,pose,changes,ease],...])` and `armKeys`: a pose is a name, `'guard'` (live), `'now'` (where he is),
a function or a pose object; changes are laid over it in world terms (px, pz, a hand aimed at a contact point as {fn}), a change that
is a function is read live, and `flip` (+1/-1) turns the lean or tilt round for a man behind him. `bodyPose`/`armPose` make one pose
for a fighter. Story scenes (sk_story.js, the Pit's scenes), the finale's driver, the gun aim (AIM in sk_guns.js) and the arc-blade's
flourishes (sk_arc.js) keep their own choreography. The attack is data (since V65): `ATTACK` in sk_anim.js holds its times, the
approach speed, the body's form at the impact and in the windup by the form of the blow (`form`: slash, thrust, overhead, sweep, and
passing, butt, ground, leap and the kicks laid over them), the windup's and follow-through's numbers, the arm's windup and
follow-through by form, the free hand and the head's tilt; planAttack, windupBase and followBase read it through `attackTable(A)` and
`attackForm`, and aim at the contact point as before. Styles (since V66): `ANIM_STYLE` in sk_anim.js, one per animation style, and
`f.animStyle` (default 'tactical' for Kael, sk_style.js, 'regular' for everyone else). A style is its pace (`moves`, faded in with
skill up to `full`), changes to the guard (`guard`), to named poses (`pose.body`, `pose.arm`), to ATTACK (`attack`, merged a level at a
time) and its glance after a kill (`look`). `styleMoves`, `styleGuard`, `styleWind` and `styleFollow` apply it; Short Hand's stance wraps
styleGuard. Animation only: the dice, the tempo, the footing and the AI never read a style. (Since V94 a fighting style, STYLES in
sk_styles.js, names the animation style it moves in: `f.animStyle` is the fighting style's `motion` unless set by hand; see "Styles".) The library (since V67): his rank shows in
his motion (`ANIM_SKILL`: a Novice's changes all there at skill 1 and half at 2, a Master's half at 4 and all at 5, through `skillGuard`,
`skillPose`, `skillAttack`, the pace in `styleMoves` and `hitTime`; a style's own motion takes the rank's place as it comes in, so Ilyas
moves as his style has it). A blow of the blow's own shape (`VARIANT_KEYS`: not the butt, the pommel, the lash, a kick, a flourish ...)
comes in one of its variants (`ATTACK.variant`: the cut diagonal, level, rising, short or drawn; the thrust in line, low, high or on a
lunge; the overhead straight down or from the shoulder; the low cut, from a knee or hooked), picked by `blowVariant` by weight, skill and
weapon, seldom the same twice running, and a blow straight after one goes on from where that left the blade (`A.animLast`,
`ANIM_CHAIN`). A skilled man's blow may open with a combo (`ATTACK.combo`, `blowCombo`, `comboPlan`): a lead or two (one off an opening)
that the man parries (`comboReact`, `leadClash`), then the blow, whose dice it is; Beat and thrust always opens with its beat on the
blade, and a spin with a lead parried first. The answers are acted out (planReaction): a Counter cuts into the blow, Turn him carries it
on past with a hand on his arm, an Expert's parry rolls onto the other's blade, a Parry or Counter that sends a blow wide beats it aside,
Step back over a low blow is a hop, and an answer to a blow that lands comes a beat late; a blow taken comes in more ways (hitReaction).
In context: from behind the free hand takes his shoulder, a stab down at a man on the floor has the free hand on the pommel, a man off
balance is pressed, a man attacking off balance overbalances, a badly hurt man is slower, and a Master flicks the blade after a kill. The
animation's own dice are `animDice(res, salt)`, from the seed the blow was thrown with: a variant or a combo throws none of the game's
and moves nobody the rules read (checked). `S.animForce` {variant, combo, hit} sets them for a check or a still. Suite: `anim`
(sk_anim_test.js). `node tools/cmp/anim_probe.js` counts the variants and combos by rank over the auto fights; `FX=off node
uiwork/anim/moves.js <outdir> <shots.json>` photographs single blows as strips of frames (a shot names the attacker, the man struck,
the blow, its outcome, the answer, the variant and the combo). The motion traces prove a refactor moves every body the same: `node
uiwork/anim/trace.js <repo> <out.json> [quick]` (64 seeded lab fights, every joint hashed every 6 steps, and which planners ran) and
`--cmp a b`; `node uiwork/anim/suites.js <repo> <out.jsonl>` (the logic suites, their dice seeded) and `node uiwork/anim/cmp_suites.js a b`;
`node uiwork/anim/trace_page.js <repo> <out.json>` (the prologue on into Act I with each fight played on auto for a while, and the
restaurant's four rooms, on the page and never drawn) and `--cmp a b`. Trace a build of main (a worktree) and the change, and compare.

**Combat (since V40).** Balance (`f.foot` in the code; the player sees "balance") is a bar of pips: FOOT_MAX 6, a crew man 4, a
boss 8 (`footMaxOf`). The other side takes it (`knockBalance(D,n,by)`, BAL in sk_core.js); your own heavy moves spend it
(`footDelta`, FOOT_COST); two pips come back at the start of each own turn (startTurn). Knocked to 0 by the other side a fighter is
Broken (`f.broken`, `breakFighter`): no answer until his turn, and the 'broken' opening gives the other side one free move (`freshBreak`,
`f.broken.paid`) without the +3 (`openBonus`). There is no Guard or Counter command in a melee: every blow at a standing fighter is answered as it comes
(sk_react.js). `launchAttack` is wrapped: an AI defender answers at once (`aiReact`, his read); a hero the player controls gets an
opening with `source:'react'` (the blow is held: `ex.reactPending`, `ex.pendReact`) and `resolveReact` launches it once he picks.
An answer sets `D.react` (and `D.guarding` for a Parry, `D.counter` for a Counter) for that one blow; REACT_DEF holds Slip, Step
back and Turn him's DEF. 'guard' is valid only in a gunfight, as cover (`gunFight`, sk_guns.js); the guard slot is empty otherwise.
Kael's Flow (sk_chain.js, since V41): every takedown and every break he lands adds to the run (`chainAdd`); after a takedown with
another enemy in reach he gets a link (a 'flow' opening, `o.link`), and the free move on a man he broke is a link too. A link is at
+min(n,3), 15% cheaper per step (45% at most) and spends no balance (`chainFoot`, checked in beginAction). The run carries across
exchanges and turns and ends on any damage to Kael (V11.step watches his HP), when he is down, held or broken, or the fight ends.
The react suite (sk_react_test.js) checks the window, each answer and what it pays, a break's one free move, balance coming back,
Hold, cover and Flow. `node tools/cmp/flow_probe.js` counts runs and how they end over the 36 auto fights. `node tools/cmp/react_probe.js` and `node tools/cmp/break_causes.js` run 36 auto fights and count answers, breaks and wins;
`node tools/cmp/fight_trace.js <arena> <n> <seed>` traces one fight. `node uiwork/react_shots.js <out> [react,broken,input]
[land,port,desk] [arena] [crew]` photographs the answer window and a break.

**Stances, the free rise and the new spells (since V70).** Tried first on a test page of their own (the stances-test branch,
proto/stances/), then put in the game: four features after the room in FEAT, so Act I's scene rules (a stage that spares everyone,
the toll) still wrap them.
- The free rise (sk_rise.js, `DOWNF`): a fighter knocked down stays down until his own turn starts, then rises free (`freeRiseOK`:
  not npc, not struck on the floor, not held or carried). `startTurn` is wrapped to play a Get up that costs nothing as an exchange
  of its own (`ex.rise`; the log's 'getup' entry with `free`; `S.hooks.freeRise`), and when it ends the same turn goes on
  (`riseContinue`, `S._riseCont`), Off balance (`DOWNF.rise` 'off'; 'committed' gives three pips). A blow that lands on a man on the
  floor kills a crew man (`hench`) with his weapon's finisher (the rules' 'rise.finish'; not in a stage that spares everyone,
  `act1Spare`), and anyone else loses the free rise (`f.noRise`, 'No free rise' in the log, `S.hooks.downStruck`) and gets up as
  before. The page labels a man on the floor (`intentLabel`: Rises free, Must get up) and the tip line says what it means.
- The stances (sk_stances.js, sk_stancesui.js, sk_css_stances.css): while Ilyas fights with the arc-blade and is not drained
  (`stanceOn`) he holds one of three (`f.stance`, STANCES): Bound (the blade locked: the crescents and the two-man strokes, a short
  blade kept at the point), Unbound (a bladed whip: every blow a lash from where he stands, the tip's crack from `STN.tip` past his
  striking distance and the chain's body inside it, the Ankle wrap, a stop-lash on a man who closes, relocked blows inside his reach
  at -2, Parry -1 and Counter -2) and Close (the blade choked: the hilt-ring, the spine, the inside hook, the grab +2, an axe swung in
  reach jammed on its haft, -1 to everyone else while tied up inside one man). He changes it free on his own turn before he acts
  (`setStance`; the stance bar over the dock, keys Z, X and C). `STN_ANS` is what each stance does to a man's blow (Bound beats a
  thrust aside +3 and takes a cut on the blade +2, Close gets inside an overhead +3 or a cut +2 from a man in reach, Unbound catches
  the raised arm of a man coming in with an overhead +3; and what each gives way to: an overhead beats Bound -2, a point catches
  Close -2 and comes inside Unbound's chain -2, a sweep takes Close planted -1; Bound's and Close's were -1 until V89), and an
  answered blow that misses costs the man a pip more (`STN_MISS`);
  `stnRange` is the range of Ilyas's own blows in each. The bar marks the stance that answers his target best (`stanceMatch`, scored
  by `stanceFactors`: the man's weapon and its habits `STN_HABIT`, the range, the blow each man shows, the crowd) with its reason,
  and Ilyas on auto takes it (`STANCE.policy`); a blow a man shows is the blow he throws (the ensureIntents wrapper).
- A man who reads the stance (since V89, asked for: there was rarely a reason to change stance; Bound answers the thrust and the cut,
  the blows men throw most, and holding it won as often as changing): a foe of Veteran rank or better plans his blow against the
  stance Ilyas holds (`STN_READ`, `stnReads`: by skill, Trained half, Novice none; `stnReadWeights` in the moveWeights wrapper): a
  blow it answers by a weighs 1/(1 + shy x a x read), one it gives way to by a gains give x a x read. So a Veteran in reach shows
  Bound an overhead about half the time and Close a thrust, and the stance taken on Ilyas's turn answers the blow shown; the next
  one reads that stance. The bar scores his habits as he would throw them (`stnHabitRead`), and the tip line says "Qadir reads Bound
  and is gearing up an overhead". STN_READ.on false is the old play.
- His grip (sk_arc.js, since V89, asked for: the arc-blade was knocked out of his hand too often, in about one lab fight in six,
  nearly all of it a bind after a man parried him, which won three times in four): a disarm takes the arc-blade only on a crushing
  roll, ten over the mark or a natural 20 (`ARC_GRIP`, `arcGrip`, the tryDisarm wrapper); a lesser win leaves it in his hand (`r.held`:
  a bind pins it, three pips and +20 tempo; a guard is still broken) and the log says what would have taken it (`gripNote`, sk_ui.js).
  Broken (ten easier) is where he still loses it. Unbound's chain
  is the page's own (`K._whip`: stepped after each simStep by `whipTick`, drawn over the arc-blade's hilt by `whipPaint`; the rules
  read nothing from it): it trails the hand, is thrown with each lash window (`whipWin`: a combo's leads to the parry, the blow onto
  the blade's tip, the catch round a man's arm), hangs at rest and locks into the blade for a relocked blow or a blow taken on it.
  Its crack and reel are synthesized (the stance UI's sound wrapper, ahead of sfx's).
- The stances' motion (sk_stnmotion.js): the whip's blows and Close's hilt-ring, spine and hook come in variants of their own
  (`STN_VAR`, picked by blowVariant from the animation's dice) and open with combos of their own (`STN_LEADS`, `stnComboPlan`: the
  whip's flicks run out to where the man's parry meets them), and each stance's answer is acted out when the blow it answers misses
  (`STN_ANSWER`: Bound's beat and the braced blade, Close stepping inside, Unbound's chain round the forearm `D.stnCatch`), with the
  footwork of a Slip or Step back for the beat and the catch, in place of an elf's evasion. `STN_MOTION.on` false is the game's own.
- The new spells (sk_spells.js, sk_spellsui.js, sk_css_spells.css; `SPELL2`): Glare (1 Aether, key A: a man in his face swings at
  -3, a Thrust -4, and defends at -2 till he acts), Gilt line (2, key S: a yank that lands a man who holds off where the stance
  strikes best), Gilt edge (1, key D, lit free on his turn: Bound +1 and through a guard, Unbound's tip burns, Close's hilt dazes),
  the Gilt ward (1: an answer in the window, +5 against an Overhead, +4 a Cut, +2 a Thrust, an axe cracks it) and Overdrive (a spell
  one or two Aether short burns 8 health a point).
Suites: `stances` (sk_stances_page.js: the lab's fight with the bar, the whip, the answers and their dice, each spell's button and
what it does, a fall and a blow on the floor, the rules off) and `stnmotion` (sk_stnmotion_page.js: the variants, combos and
answers, no game dice). `node tools/cmp/stances_probe.js [fights] [key=value ...]` plays the lab's auto fights with each rule on or
off and counts what they do (its usage lines list the options; since V89 also how often the bar marks another stance at his turn,
his changes, the blows thrown at each stance and the disarms tried on him and won). At V89, 54 fights each (3 a setup): matching
the bar won 91% with 70% of his health left, Bound held throughout 83% and 56%, Close 83% and 53%, Unbound 80% and 61%; before,
Bound held had won 89% to the bar's 83%. He lost the blade in one fight in fifty, from about one in six. The logic suites that look at a man after a move read him where the
move's exchange ends (`wasDown`): their runs play on into his free rise.

**The room (sk_room.js, since V42).** Events: in V11.step, any body knocked flying (`roomFlying`: dead or motor < .62, not the man
making the move) that meets a standing man's HEAD-PEL capsule at a closing speed over ROOMEV.hit is an impact of speed x weight ratio:
over ROOMEV.down (a boss more) he goes down, under it he is knocked back two pips. `onDivHit`, `lampHit` and `onTableContact` are
wrapped: a flying body over ROOMEV.burst[mat] bursts a pane, over lampFall brings a lamp down, over tableBreak from above breaks the
table, over tableTip into its side spins it about its far feet (`roomSpin`). Each is a `roomEvent` (slow motion .6 s, its name over the man
kept under the top bar, S.hooks.roomEvent for the log); a man Kael set going counts toward his flow (`roomBy`, `f._roomBy`,
`roomTakedown`). Aimed drives and throws keep their own rules (`ex.divSlam`, `ex.res.table`, `ex.domino`, a throw's body hazard).
Room moves: `roomMoves(A)` offers up to two (hurl, pane, flip including a man sprawled on the table `m.on`, lamp), one of each kind;
commands room1/room2 (keys R and G), ROOM_COST/ROOM_FOOT through the moveCost/footDelta wrappers, the roll in `roomMods`. Hurl and
pane go through startCarry/landThrow (the pane with startBreach); flip launches the table (`roomFlipTable`); the lamp drops with
`L.drop`. The AI takes the first move with a chance by temper times its odds (aiChoice wrapper). The room suite
(sk_room_test.js) checks each event and move. `node tools/cmp/room_probe.js [seeds] [crew]` counts events, offers and moves over the
auto fights (NOROOM=1 turns the moves off, NOFOE=1 leaves them to Kael, ALWAYS=1/FAKE=1 compare Kael always taking them against the
same dice spent without them). `node uiwork/room_shots.js <out> [offer,hurl,pane,flip,lamp,ontable,bowl,tip,roomtab,log] [sizes]
[ok|fail]` photographs them in the dining room (SHOTS=frames,... picks the frames).

**The Pit and the wind (since V43).** The Pit's walls (envx/env_fall.js) are junk. The near walls are tiles, 240 x 128 a side
(`nearTile`), each the dark mass and the pieces of `jCell` that reach into it (deep and dark, mid, the face's pieces sticking out,
small stuff in the gaps; `junk()` draws one piece of any kind). The face (`jFace`) stands JW.inset in from the Pit's own line and never
nearer the middle than JW.LIM, clear of everywhere his body goes (picture x 259..681, `node tools/cmp/pit_path.js`); what he hits is
still `pitLayout()`. The far side is tiles of four rows (`farTile`/`farRow`): shacks on walkways, each walkway on a course of packed
junk (`farBand`), heaps in the gaps; far pieces draw plain (`junkSmall`). Tiles are painted at the screen's scale and kept in
`JK` (`EnvLook.S.fall.jk`: 34 at most, the least recently used let go, four canvases kept for reuse): one a frame ahead of need
(`jkLater`), one more if the screen shows one not painted yet (it counts in `JK.miss`); sk_storyui.js lets them all go outside the
fall (`EnvLook.S.fall.free`). `node uiwork/wind/tilecost.js w h dpr from to` counts the paints, misses and their cost through the
fall; `node uiwork/wind/prof2.js farTile|nearTile` profiles the painting. Kael's coat takes the wind of a ride: `kaelWind(f)` in
sk_lookui.js (on a bike `-(B.vx+S.scrollV)`, in the tunnel `-S.scrollV`, on a moving train `-(T.v+S.scrollV)`) goes to KaelLook.draw as
`o.wind`; `windTargets` turns the hem corners' targets downwind (WIND: lead and trail angles, `windK` the strength), and `FL` is the
drawn-only flutter on the skirt's edges and hem: a wave running down the cloth plus the tail whipping up and down as a whole (since
V44). In a wind the corners are not mirrored while he is drawn turning round (drawTurned's `f._phys.mir`), so the hem stays downwind (the look suite checks both: the wind's sources, and the hem streaming back in a
headwind, forward in a tailwind, hanging again in none). `node uiwork/wind/stand.js <out.png> <wind,...> [facing] [frames]` shows him
standing in set winds; `node uiwork/wind/shots.js <out> <stage> w h dpr <frame,...>` photographs a story stage at chosen frames.

**The fall as it is filmed (since V116; sk_fallcut.js, sk_fallcutui.js).** Asked for: the scene analysed and made more cinematic,
then the desert in his head made clearer and more dramatic. The roof's last seconds and the fall are a scene with a camera now: the
same twelve thoughts at the same lengths, the same Pit. sk_fallcut.js stands in for the roof's intro from the shot on and the
fall's setup and intro (`FallCut.state.on` false runs them as they were to V115); sk_fallcutui.js draws what it asks for.
- The roof: the stage's own script runs to the moment he is let go, with a push in on the shot and the steps back held close; the
  steps end with his heels on the coping, and the tip over it is played, not fallen (`tip`), slowed; no black. To V115 he never
  went over: `K.station` stayed where he stood, and the limp body was drawn back to it across the roof before the cut to black.
  On an upright phone the roof's close shots and the tip look lower (`dyn`): at the roof and the drop, not the sky over them.
- His body down the tower is posed: `POSES` (angles in his own frame), `act({pose, k, ang, rate, spin})`, each limb turned a part of
  the way each step so bones keep their lengths (`poseStep`), the whole of him turned to face as the shot wants (`turnBy`,
  `stillSpin`). In the Pit he is the ragdoll again, and everything that happens to him there is pitStep's as before.
- The camera: `shot(name, {w, wn, dx, dy, dxn, dyn, at, half, k, cut, deep})` and `camStep` set `S.camCut` each step from where he is
  (`wn`, `dxn`, `dyn`: an upright phone). `C.fc` marks it as the scene's (with reduced motion the UI makes every shot a cut);
  `C.footMax` (596) is the lowest the picture may show, since the fall's far side is painted only so far down: the UI's `camTarget`
  keeps the view above it. A shot for each thought; the Pit's mouth slowed and wide, the first blow punched in on, the reach slowed,
  the spike held close, the picture left with the arm as he drops (`PC.hold`: afterStep takes the Pit's own camera move back), then
  waiting at the Sump's roof, a push to his face, the look up, and the dark closing on the arm (`V.last`).
- The desert: three memories, each the whole picture, on the lines that speak of it (`FallCut.V.kind`): the inking (a Ranger's hand
  and a needle of light down his arm, the lines taking light behind it, his eye last), the wire (him small at a post, the posts to
  the horizon), the well and the people with their jars. In through his eye (`V.eye`, `V.white`), out torn upward in strands
  (`V.strip`). On "I can wait" a dune under him in the world's own terms (`dune`), which the vow's first "For" tears away. Each
  is a plate painted once at the screen's size (`plates`: no more than 1.7 million pixels, painted a piece at a time from the stage's
  start by `warmTick`, let go when the Pit has him), him in them drawn by his own painter as he was (`rangerOf`, `bakeFigure`).
  The dune is a piece painted once too (`duneLie`, `P.dune`: the ripples down its lit face, the sand's slips down the other, the
  grains' glitter), set down under him each frame.
- The memories are painted for the screen, not the world, so the drawing guide's widths are kept in the world's units as the
  camera under them has them: `FallCut.MEM`, the shot the tear-away opens on, which the camera cuts to under the white (the fall's
  pieces are made for that shot before it shows). `PXU` is that unit in the screen's pixels; `dkw` gives a dark line its unit and
  a half at the least, `ltw` a light one its unit (both a little over: the look review reads a plate against the camera's scale
  when it was last drawn, and the inking's plate stands behind the dune while the camera closes an eighth). Their skies carry
  combed cirrus (`cirrus`) and their open sand the wind's ripples (`ripples`): a bare sky or a bare face of sand is a flat patch.
  `FALL_DREAM` and `FALL_SLOW` take this scene's values for the stage (`tables`): beside the tower the desert is what is left over
  between the memories, all there is again on the wire, and it holds until the first blow wakes him, as it always did.
- Besides: the helicopter's light far up on the eighth thought, motes of the gilt's light and beads of blood left above him, a
  pulse of the rim's light as each setback passes, the sign's colour over the picture, a spark in his eye in the hay.
- Under a memory that covers the picture (the three, and the dune once it is whole: `covered`) the page's drawing runs as always
  but inside an empty clip (the UI's `render`; the memory's pass lifts the clip before it draws): the fall's painter keeps its
  pieces up, and nothing of it is put down. Skipping the drawing made the painter take up to a second on the first frame back.
- What it costs, on this machine's software canvas, an upright phone (412 by 714 at 2), each frame flushed: the scene to V115 took
  37 ms at the middle and 39 on average, its dearest 98; beside the tower the new cut takes 43 at the middle (the wide shots 33 to
  39, the close ones 45 to 48: they show more of the tower's face, whose painter takes 27 to 32 ms of it against 20 to 25), a
  frame under a memory 17 to 24, and the average is 39 as it was; the dearest frames are the cuts that make the face's pieces
  again for a new zoom, 100 to 125 ms, four or five of them. No phone's frame time has been read. Nothing was recorded for the
  scene: the wind's loop follows the fall's speed, so the memories are hushed. Not built: the house's people at their windows,
  the gold H moved to its line.
- The look suite's check of the fall on an upright phone reads the picture at 28 s (the eighth thought's wide shot), not at 20.
- V116's look review (Nov 11). The fall has two more moments (places.js: `t9` the wire, `t11.5` the well). Its first run failed
  twenty-one. Six flat patches, put right: the dune's bare sky (38% of the picture) and its bare faces, by the cirrus, the
  ripples and the painted dune above; the roof's sky in the close shots on an upright phone (2.0 and 2.4%), by framing them lower.
  Ten thin lines in the memories, brought to the guide's widths as above (they had been read against the camera closed on his
  eye under them, where a unit is four pixels). Five lines of the figures' own drawing, the same as in V115 and under the rule
  only now that the camera comes close, kept in kept_lines.json with what each is: the shadow under the scars the drained lines
  leave and the scars' curls, the rim along his lit edge, a man's glasses on the roof, and the cast's hair strands (kept since
  V103: its text changed with the finer figures). The fall's dearest frame, the review's yardstick for every other place (rule
  6), read 44.8 ms against 35 in the reviews before: its close shots show more of the tower's face. Sixteen frames kept for
  their cost no longer need the keep while it reads so; they stay in kept.json.
- V117's look review (Nov 12). The yard has four moments now (places.js: `t7.5` the back door, `t12` Dob, `o4` the stairs,
  `o10` the roof), and its camera comes to a third of the old distance. The places' own run failed seventeen at first. Two were
  the picture's: the ground before the door flat over a tenth of the frame, and the roof's tin repeating across the top of it,
  both put right in the painting (the yard, above). Eleven were thin lines in the yard's pieces that are not thin: the review set
  the last camera's pixels a unit against the least and the most a sprite was ever scaled by, which under-reads every piece
  where the camera's width changes between a place's moments (1.57 units read .88). lines.js reads a sprite's own scale each
  time it is set down now. Over the whole review that let nineteen lines that had read thin meet the rule (fourteen of them
  kept: 72 keeps are not needed while it reads so, against 60 before; they stay in kept_lines.json) and brought three under
  it: two kept already, and the gold guard of the hilt on his belt (.96 for 1.14), kept now. Three were true and small: tyres
  and ladders in the Pit's far rows at 1.3 and 1.4 units, floored at 1.5 (`shackRows`), and the ring of the pump's drip (.6,
  now 1). Four are lines of the faces' own drawing, under the rule only now that the camera comes close (his brow, his lid and
  his mouth when he faces us, Tamm's tusk), kept in kept_lines.json with what each is.

**The desert in his head (since V72).** As he goes down the face thinking of the wire, the night out past the corner turns by
degrees to the noon he rode it in, and the tower's windows fill with sand and pour it. `fallDream()` (sk_story.js) is how deep it is,
0 awake to 1: FALL_DREAM gives it at the end of each of FALL_LINES (it comes with the Rangers and the wire, deepens with the wells,
falls back a little with the Sprawl, and is everything by the wire again), eased through each thought from `S.pit.dream` ({k, t0}:
which thought, since when, set by the fall's script); it holds while the tower's foot comes up, and the first blow in the Pit
(`pitWake`, from pitImpact, pitCatch or pitLand: `S.pit.woke`) ends it at once. The memory slows the face going by (`fallSlow()`,
FALL_SLOW: down to 38% of the speed at the deepest), and as he swears to come back the speed comes back, all of it, before the Pit, so
the Pit plays as it always did. The painter (envx/env_fall.js, "the desert in his head"): `desertView()` is the view out past the
corner painted once (`desertPaint`: the sky white with heat at the horizon, the sun where the moon was, a mirage of water lying on
the sand, dunes to the horizon lit where they turn to the sun and shaded where they turn away, glittering near, the border wire's
posts running out across them, a buried fortress's glass domes, a cistern, a well with people waiting at it). Since V73 the sand
comes in on a tide (`tideY`, `wh0`): a wall of dust rolls in from the horizon over the city's lights, the sand behind it dark under
the night at first, while the sky goes by a dawn to the noon; the searchlights, the far towers' lights, the traffic and the city's
drift go as the tide reaches them; at noon the heat wavers over the horizon (strips of the view laid over themselves a little to the
side). The windows fill with sand like the glass of an hourglass (`sandAt` on `dreamMax`: each its own moment, as deep as the dream
has gone, so they never drain when it falls back a little; a few never fill): one of six pieces of sand (`fpSandIn`: its layers, its
lit skin and crest, three softnesses for the speed) drawn only as deep as the window holds it, the room above it, the frames over it
in one batch, a thread of sand running in from the top of some while they fill; half of them pour a stream down the face
(`sandPour`: three streams, a sheet breaking into ropes and grains), the setbacks hold drifts and pour curtains, the fins burn in the
sun, the noon comes down across the face in two soft shafts at the deepest, the haze goes warm (`hazeSpr`), sand blows up past him in
four batches, and the sun throws faint ghosts in the lens (`flare`). The light that rims him moves from the city's glow to the sun
(`light`). Waking (`dreamFore`): a white flash gone in a third of a second and the last of the sand blown off him. The sound
(sk_storyui.js `dreamFrame`): a soft hiss of blowing sand as deep as the dream, cut dead at the waking with a breath drawn in; down
the face the fall's wind goes with its speed (sk_sfxui.js: quieter and lower while the memory slows it). The thoughts get a soft shade
under them while the dream is bright behind them. On a screen too short for the floor's band (a phone on its side) the fall's camera
keeps him whole: `S.camCut.bandS` (sk_pitui.js). `node uiwork/fall48/dreamshot.js <outprefix> w h dpr <secs,...>` photographs the
fall at chosen seconds; `node uiwork/fall48/dreamprobe.js [w h]` traces its depth, the face's speed, the waking and what the moving
picture costs.

**The fall as a camera takes it (since V73).** The face: every window is a piece from a set painted once at the screen's scale
(`facePieces`: ten lit rooms of the house, three of an elf's cyan, three with someone at the glass, eight dark), each in two smears
for the speed (`fpSmear`, crossed over in narrow bands of speed), the spandrel and the ledge a strip each (softened at speed); the
glass then holds the night behind him (`glassSky`, full effects: one small picture for each depth of the dream, fixed to the screen
and laid over the glass column by column, so it stands still while the face goes by); each setback's lights wash the face under them
(`scallop`); a lit window's light smears down the stone at speed (`spill`). The night: clouds heaped from soft puffs and lit from
under (`cloudBank`, painted once), the moon's corona and ring, the far towers in the haze, two searchlights sweeping (`beamSpr`), the
towers' red lights, traffic along the avenues and a plane (`nightLive`). Near the lens, out-of-focus motes go up past him (`bokeh`).
The Pit: the far side's haze (cold by the rim, the fires' smoke warm by the floor: `farAir`) and its windows' glow are painted into its
pieces (farTile), and over them live the pools of the lamps and braziers, the signs' glow, mist in bands at three depths and, at full
effects, two shafts of the moon with dust in them (`pitAir`); the near walls darken back toward the rock and catch the moon on their
edge (nearTile). Over the finished frame (`post`, before the thoughts and the bars; since V79 the shared finish, `EnvLook.finish`,
at the fall's strengths: the pitfalls below): the light blooms and runs
out in a lens's streaks (one small picture, the frame an eighth the size multiplied by itself, laid over the frame once with screen),
the edges darken in three bands (not along the top, where the moon and the sun are; first, so that a light in a corner keeps its
glow), and a pixel's grain moves over it on a wide screen. Full effects: all of it; Lite: the dark at the edges; Off: none. Phones
first: on a phone's 1.2 million pixels in the headless (CPU) canvas the bloom costs about 6 ms, the glass 3.5, the edges 2, the Pit's
air 3.5, the sand in the windows 2 to 3.5; V73's fall at Full drew 9 to 15 ms a frame over V72's there, at Lite 3 to 6 (a GPU
canvas pays a small part of that, and a device that cannot keep up drops to Lite by itself). The look suite checks the pass runs on
every frame the fall draws, the bloom's range, the sand never draining while the dream lasts and gone when he wakes, and that Off
draws none of it.

**Kael with the coat off (since V46).** From the lobby on (`S.story.flags.coatOff`) his arms are bare: `bareTube` in sk_lookui.js
builds each from FigKit.tube with `o.prof` (MUS: the width each side at points down the arm: the shoulder's cap, the biceps in front
and the triceps behind, the forearm full at the elbow), `armFront` says which side is the front (the inside of the elbow's bend, or
the way he faces), and `muscleLines` draws the creases and the light on each muscle's belly. The tattoos glow on them until the hex
round on the roof drains him (`F.drain` 0..1 over 1.6 s): the ink burns out as an ember and leaves scars in its pattern (`tattoo`'s
`o.dr`, SCAR_DEF on the noir skin), his eyes go a dull grey with no glow (EYE_DULL) and the crystal clasps on his vest go dull
(CRYSTAL_DULL). They stay so through the fall. At its end (since V48, the synopsis's ending) he lands face up in the hay (`pitLand` turns
him so), a faint light comes back into his eye (`F.eyeLit`, FALL_EYE of the eye's light, apart from the drain: `eyeDr`), and the picture
climbs the wall to the arm on the spike (`pitLookUp`, `P.look` overrides the riding camera; PIT.lookY/lookDur), whose lines light again
as it comes away (`pitArmDrain` in sk_storyui.js, cut off from the null) with a halo on the wall. With gore off there is no arm on the
spike and no last look. Nothing of him below the Sump's roof is drawn once he has landed (his hair goes down into the heap). The look
suite checks the muscles' outline, the glow turning to scars, the eye's faint light, the arm's light and the fall played to its end;
`node uiwork/fall48/fallend.js <out> w h dpr [secs after landing]` photographs the end. `node uiwork/wind/portrait.js <out.png> <scale> <drain,...> [frames]
[guard|easy|out]` draws him alone at any scale (6 is a close-up); `node uiwork/wind/bare.js <out.png> <drain,...> <dpr>` crops him in a
fight; `node uiwork/wind/drainshots.js <outdir> w h dpr` photographs the drain on the roof.

**Names (since V47).** The names and the spoken lines through the roof follow the user's Veil synopsis (Oct 21): Kael is Ilyas on
screen, Vargo Qadir, Vosk Ixet, Mara Amri, the lobby's Varn Doran, Halloran Hallowell (the executive is `'Mr. Hallowell'`, the tower
Hallowell Tower). The code keeps Kael as its own word for the hero (`hero()`, KaelLook, STORY_KAEL, the design keys `sig:Kael` and
`house:Kael:`, and Kael in HOUSE and SIGKEY), so comments still say Kael. Whatever is shown, or compared with a fighter's name, uses
`HERO_NAME` (sk_core.js), FOE_NAMES, FOE3_NAMES, ALLY_NAME, EXEC.name. Tables keyed by the shown name: sk_cast.js's bodies and stands (STANDS, where the hero's entry is `Kael`),
ARMS.sig (sk_arms.js), CAST (sk_castui.js), HOUSE and SIGKEY (sk_armsui.js). The guns carry Veil makes: the Veskar VS-8 Scour, the
Hallowell Guardian Nine, the Hallowell Skyline PDX, and the Maben Register pistol on the roof. The lines are the `speak()` calls in
sk_story.js and FIN_LINES in sk_finale.js, and the fall's thoughts are FALL_LINES (the synopsis's twelve, since V48; the bar he lands
on is the Sump, its sign THE SUMP). The lines in play order: `node uiwork/names_lines.js <outdir> [w h] [regex]` (shots of the box for lines matching the regex). The checks compare
against shown names too (logs, popups, hooks that record `f.name`, the Fighters panel, sorted name lists): a rename touches
sk_react_test.js, sk_teamtest_body.js, sk_cast_page.js, sk_arms_page.js, sk_v12finale_test.js and others; grep them all.

**Money (since V96).** The Pit's prices, the purse and Nim's line are in copper bits, the Crown's small money (the lore's coins are
chimes gold, rings silver, bits copper, Book XI.6; the user's lore repo filed this game as rulings LN1 to LN11 on Nov 6). The code
keeps coin as its word for them (STALLS' `coin:`, PURSE.coin, the errand's `E.coin`, the shop's pay `'coin'`), so a save goes on
working; only the words shown say bits: the shop's buttons ("3 bits", "1 bit"), the purse ("Bits 12 · Chits 3") in the shop and
the menu, "Not enough bits", and Nim's "Valve’s two bits. For you, three." `act1page` checks the purse and the line. Coin as plain
money (a coin dropped in a tin cup) is the lore's own word and stays.

**Act I, the Pit (since V49).** The user's doc tab "Act I, beats 1 and 2" (copy: uiwork/act1/doc.md; plan: uiwork/act1/PLAN.md) is
nine scenes. Scenes 1 to 5 are built: the fall goes on (`fall.next`) to `roof1` and `kitchen1` (scene 1, sk_pit.js), `backroom`
(scene 2, sk_pit.js), `lostprop` (scene 3) and `yard1` (scene 4, sk_pit2.js), then scene 5 (sk_pit5.js): `list` (the yard, Tamm's
list and the satchel), `stairsup` (the Lane stair by day; the empty spike; the collectors at their stand), `shelfstair` (the Shelf
stair by day, the silent row; since V71), `shelf` (the market) and `stairsdown` (the Shelf stair at dusk, the beggars); the last
goes on (since V51) into scene 6, `toll` (sk_pit6.js: the losing fight on the Lane stair), scene 7, `tamm` (sk_pit7.js: Tamm's
scripted fight), scene 8, `night` (sk_pit8.js: the yard at night) and scene 9 (since V52), `sh1` to `sh6` (sk_pit9.js: the Short
Hand lessons and bouts), the last of which sets `S.story.ended='act1'`: the end card says the rest of Act I is being built. All
nine scenes of beats 1 and 2 are in the game. Stages carry `act:1`; the act's first shows its card first (`st.actCard`, `S.card.pre`) and each
scene's card reads ACT I · SCENE n (`S.card.kick`); the Chapters menu groups them under the act.
- Who he is (sk_pit.js): ACT1_K (the hip dagger, skill 4, 150 health, four pips: footMaxOf, the rules' 'act1.foot'), drained, `st.weapon` ('fists' where he
  holds nothing), `st.wear` (what he wears, below; 'kit' means the crate's choice), and one arm. `f.oneArm` turns off the BACK arm's
  sticks and keeps its points at the chest; the rig's front arm (every weapon system's) is his left. Scene 1 keeps the fall's own
  wound instead (`st.wound`: `armOff`, the front arm gone), and the skillet sets `K.seared`. `S.act1` is the Pit's record of what each
  scene did (reset when a story run starts); `S.story.flags.kit` is what he wears (slot -> a thing's id; see "Gear").
- Gear (sk_gear.js, since V97): what he wears is a system of eight slots (`GEAR_SLOTS`: head, body, armour, coat, hands, legs, feet,
  belt). Each thing in `GEAR` {slot, name, what, wt, def {cut, thrust, blunt}, cover [head|body|legs], grip, footing, snag, look}
  takes its `def` off a blow of that kind that lands on a part it covers (never under 1: the rules' 'gear.armour', which names what
  stopped it in the log, and a blow it keeps from killing him is no finisher); `gearZone(kind, T)` says where a blow lands (an
  overhead, a headbutt or the face or neck: the head; a sweep or the shin: the legs; the rest the body) and `gearKind(A, kind, T)`
  what it is (a thrust or a cut from an edge, blunt from anything else). Over `GEAR_FREE` (6) in weight every move and every long
  step costs 2.5% more for each unit (at most 25%: 'gear.weight', 'gear.weight.step'); grip is his defense against a disarm
  ('gear.grip'), footing against a sweep ('gear.footing'), snag against a grab ('gear.snag'). The rules read `f.wear.gear` (the
  ids `kitWear` puts there), so any fighter dressed from a kit has them and nobody else does. What he has: the crate's things
  (`GEAR_CRATE`: the first of each slot is what a chapter picked from the menu starts in, the old default, 5.3 in weight) and what
  he bought (`S.story.flags.gearOwn`; `gearOwned(slot)`, `gearHas(id)`). `kitRead` reads a save from before V97 (a place in each
  slot's old list, `GEAR_OLD`). He changes at the crate (scene 3, and its spot in the back room after) or from the menu's Gear
  while he walks about (`gearFree`, `gearStep(slot, dir)`, which dresses him at once: `gearDress`); a thing bought at the Shelf is
  his and on him (`gearGet`). The screens share sk_gearui.js: `gearTag(id)` (a thing's short line), `gearSumHtml(stats, was)` (the
  sum: Cut, Thrust and Blunt on the head, the body and the legs, the weight and the pace, the holds, each marked with what the last
  change did), `gearDetHtml(id)`, `GEAR_HOW`. The things (weight in brackets): from the crate the watch cap (blunt 1 on the head, .1),
  the knitted jersey (blunt 1 on the body, .8), the drover's jerkin (cut 1, thrust 1 on the body, 2), the oilcloth coat (cut 1, thrust
  1 on the body, 2.5: until V97 it took 1 off any blow but a fist's or a club's, wherever it landed), the fingerless glove (grip +1), the dock boots (cut 1,
  blunt 1 on the legs, footing +1, 2.6) and the rope sandals (footing −1); from the Shelf the quarry helmet (cut 2, blunt 3 on the
  head, 1.2), the stab vest (cut 2, thrust 3, blunt 1 on the body, 3.5), the tyre plates (cut 1, blunt 3 on the body, snag −1, 5), the
  shin guards (cut 1, blunt 2 on the legs, 1.2) and the grinder's gauntlet (grip +2, cut 1 on the body, .5).
- The look (sk_lookui.js): `F.wear` = {top 'bare'|'shirt'|'jersey'|'under', coat 'oilcloth'|'canvas'|null, scarf, hands 'glove'|'wrap'|
  'gauntlet', feet 'boots'|'dock'|'sandals'|'bare', belt 'belt'|'rope', head 'cap'|'helmet'|null, vest 'jerkin'|'stab'|'tyre'|null, legs
  'shins'|null, bandage, pinned, gear} draws him in the Pit's colours (`pitLook`: PIT_COL over each
  look, `look.noGold`: goldLine and tornTrim draw nothing). With `F.oneArm` the arm he has is drawn as the far arm with the weapon in
  its hand (`weaponArm`, `pitArm` per sleeve), and the near shoulder carries what is left (`lostArm`: `bandStump`, dressed or not, or
  `pinnedSleeve`, hanging its full length until Tamm pins it). `F.phantom` (0..1, set by an action that has `phantom`) is the reach of
  the arm that is not there: the empty side comes up. In the Pit the hip dagger is 'crew:kaeldull' (sk_armsui.js: the gilt gone).
  The gear's look (since V97): the cap and the helmet are drawn in the head's own frame (`PIT_HAT`; profile `drawHead`, in the round
  `pitHatRound`), the hair only below the edge (`under`; the round model keeps only the spikes rooted under it, `headModelOf(hair,
  HT)`), the ear over it; the armour over whatever he wears and under the scarf (`armour()` in pitTorso: `vestOut`, let out over a
  coat, the shoulders less so a front view keeps to them; the jerkin's lacing, the stab vest's binding, straps and badge patch, the
  tyre plates' rows); the shin guards over the trouser and the boot (`leg`), the dock boots' higher shaft, steel toecap and hobnails
  (`footDetail` 'dock'), the gauntlet's cuff over the sleeve (`weaponArm`). No gold on any of it. The crate's preview
  draws him three times (sk_pit2ui.js `A1G_VIEWS`, since V60): in profile, at yaw 3π/2 (turned to face the viewer:
  `KaelLook.draw(c,F,{yaw,headYaw})`) and at yaw π (the profile from his other side, the arm he has toward the viewer), one pose
  (`a1StandFront`) seen three ways, his scarf's end hanging still. `a1FigDraw(canvas, wear)` draws them for any canvas (the menu's
  Gear too): each view is drawn small first and its pixels measured, then the three stand side by side at one size on one floor.
  Turned that far toward the viewer the look draws the scarf's wrap and hanging end from the front and each foot from the front
  (`shoeAt`: `S.front`, drawn over the trouser and the boot's shaft; since V55). Since V56 the front view stands easy (`a1StandFront`,
  `A1G_FRONT`: a little turned, his arm toward the viewer, one foot out: `o.latFootN/F`, `o.latKneeN/F`; since V60 the arm hangs out
  from his side, `latArm` 2.1, the elbow a little bent, `reach` .97 of full reach, `fwd` 3), his hand open
  (`F.openHand`), drawn close up however small (`o.lodMin`). Facing the viewer close up his face has its shapes (`headRound`: pale
  brows, pupils, the lit side of the nose, cheekbone, lip and chin), and in the Pit's wear his feet have theirs (`footDetail`: the
  boot's sole, welt, toe seam and laces, the sandal's rope sole and straps, the toes); the Pit's boots are a worn brown.
- Posed by the scene (sk_pit.js, the back room): `f.bed = {seq, t0}` sets his joints itself after each step's physics (the collide
  wrapper): `bedPoses(K)` (lie, reach, sat, knees, edge, lean, rise, stand: hips, trunk and head angles, hand and feet with the way
  each elbow and knee bends, and the blanket's state), `bedGo(K, [[pose, secs], ...])`, `bedEnd(K)` (his own legs again, standing).
  `A.blanket` draws the cot's blanket over him (sk_pitui.js) until his legs are out from under it (since V55). A pose's `yaw`/`hy`
  turn him toward the room (sk_pitui.js draws him turned, his knees a little lower and apart as he sits: `o.latKnee/latFoot`); he
  swings round to sit on the edge facing the room, and with the hilt turns (the game's own turn, half way) and sits the same way;
  `bedFrom(K)` starts a run from where he is; `poseJoints(b, pose)` is the joints of a pose; `KaelLook.seen` is where his hand and
  hips were drawn, for the hilt and the plates (since V56).
- Carried (sk_pit2.js, scene 3): Tamm brings the crate in in her arms (since V57). `crateTake(T)` (at the stage's setup, while she is
  out of sight) makes `A.crate.held` her and her guard pose the carry (`crateBody`: leaning back a little; `crateArm`: her hands to
  its sides, `A.crate.at()` giving where it is, in her depth, and the hold `grip`); `crateSetDown(T, x)` brings her feet together,
  squats her and takes it to the floor at x, her hands with it, then she stands and it is a floor thing again (`A.crate.x, d`). (A
  deep squat with one foot back lays that shin low, and the cast's `shoeOf` then draws the shoe toes down through the floor: keep the
  feet together, each shin within about 54 degrees of upright.) While she has it the page draws
  it in her own drawing, over her body and under her near arm (sk_pit2ui.js: CastLook.draw's `afterTorso`, `a1CrateArt`), and the
  floor list leaves it out. The same pattern serves for anything a cast member carries in both arms.
- Scene 4, the yard (sk_pit2.js): Tamm gives him the job at the start (water for Dob's birds: fill the bucket at the pump, take it up
  to the loft; Dob watches from his crate), the goal box follows the job (`yardGoal`), and its hint says how each part is done, for a
  finger or for keys (`yardHint`: walking first, then take, fill, the ladder, the gate's free hand, the stairs; since V63). On a
  narrow screen (up to 700 px wide) the walking-about controls stack: the action and Jog on the bottom row, what his hand holds on the
  row over Jog (named Hand), the note over that (sk_css_explore.css); wider, they share one row.
- The yard as it plays since V117 (asked for: the scene analysed, its look made better, what he does with the place made to make
  sense, its camera too). To V116 one wide view followed him through it, Dob was off an upright phone's screen for his three
  lines, Tamm stood on him at the door, his hand was not on the pump's handle, he reached for the ladder forty units in front of
  it, "Go up" walked him left along the ground into a fade, and he walked through the trough and the barrels.
  - The camera. `YARD_SHOTS` (sk_pit2.js) names the shots, each {x, w, wn, ws, band}: the whole yard as it opens, the back door
    (Tamm and him), the pump, the loft up the ladder, the ladder's foot, Dob on his crate, him where he stands, the roof.
    `yardShot(name, k)` cuts to one (k 0: it lands at once, up and down too, `snap`) or glides (a cut with reduced motion);
    `yardSeq` goes from shot to shot while a line is spoken (Tamm's second: the door, the pump as she names it, the loft). Each of
    Dob's lines cuts to him and back. Walking about, `yardExCam` frames each step (the explore spec's `cam`): 440 wide on an upright
    phone (`viewN`), 900 on a phone on its side (`ws`), 760 elsewhere.
  - Upright phones. Every shot's band there is `low` (sk_pitui.js): the yard's foot sits at the foot of the screen and the Pit's
    wall fills the height over it. To V116 the yard was a strip a third of the screen high with dead dark under it. While he walks
    about, `YARD_HUD` pixels under the foot are left to the hand's panel and the buttons, which lie over the picture (HUD_IN is
    nought then: it knows the fight's dock, not these).
  - A phone on its side. `C.ws` (sk_storyui.js) is a shot's width on a wide screen under 480 px high, for a band that would not fit
    under `w`: the ladder with the loft over it, the roof, the climb, and the walk about (his head at the yard's back clear of the
    goal's panel, his feet at its front clear of the hand's).
  - What he does with the place. What he takes up he stoops for (`S.ex.lift`: it lies where it lay until his hand is down to it;
    sk_explore.js does this for anything taken, the page's `a1Bucket` draws it). At the pump he sets the bucket under the spout,
    goes round to the handle and gives it three strokes, his one hand on the grip (`pumpAction`, `pumpGrip`; the handle is drawn
    live, `pumpHandle` in env_yard.js, and goes down with `S.act1.pumpA`), then goes back for it; the ground under the spout is wet
    after (`pumpWet`). The ladder's refusal walks him to its foot; the gate is pushed in at the gate, his hand on its top rail
    (`holdAction`). Both stand deeper than DEP_MAX: `K.zMax` goes with him and comes off after. What stands on the floor he walks
    round (`YARD_BLOCKS`: the pump and its trough, the barrels, the crates). Dob turns on his crate to keep him in sight. Tamm
    goes back in at the door, which opens to her (`S.act1.yardDoor`; `doorLive` draws it over the painted door).
  - The close (`yardClimb`: the stage's outro, and scene 5's in its place). In at the gate, up the side stairs a tread at a time,
    over the landing and up onto the roof's tin to the pigeon lofts, where he sets the water down (`S.act1.bucket.where='roof'`,
    and there it stays in the scenes after) as the birds go up (`S.act1.birdsUp`; the sound `birds`). The stairs and the roof are
    ground to him while `K.yardUp` (a wrap of `Fighter.prototype.gr`, in this stage only: `yardStairH`, `yardRoofH`, the painter's
    own numbers); `K.zMax` lets him as deep as the ridge and `K.offstage` lets him past the stage's edge (without it his hips
    stopped at x 60 while his mark went on, and he took the last treads at a run). The camera goes up with him
    (`S.act1.yardFollow` {w, ws, wn, up, down, dx}: a band about his feet, set every step), then holds the roof. The stairs' near
    rail and the fence's pickets are a piece among the people (`stairFrontPiece`), so he climbs behind them. About twelve seconds.
  - Dob's birds (env_yard.js: `FLOCK`, `flockStep`, `birdDraw`, `pigeon`). Eleven pigeons, the roof scene's birds at the roof
    scene's size, drawn live; the nine painted small along the ridge are gone. Three peck at the grain by the crates and go up onto
    the yard wall when he walks at them; two come down to the trough once the pump has run and keep to it while he keeps off;
    three take a turn out over the yard now and then; all of them go up for nine seconds at `birdsUp`. Their state is the page's
    own: they read the game and nothing reads them. At night and at dusk they sit. Those on the ground and at the trough are
    pieces, sorted among the people; the roof's are drawn in `live()`.
  - The picture. The roof's tin is painted sheet by sheet (each its own pitch and start, a dark lap between); the floor has a finer
    mottle in its own plane, scuffs and stones (both from the look review, below: at a third of the old distance the tin read as
    one ruled field and the ground before the door as one flat fill).
  - The picture again, for V118. Asked for: the barrels' detail, the
    barrel and the firewood against the shed that could not be seen, more growth and ground detail, more small things that move.
    - Why the things along the walls were lost. The day's haze is light added over the whole picture (`lightPass`: the kit's
      sunlight and its shafts), and it lifts every dark in it: a black tyre came out the wall's own grey-brown, luma 74 against the
      wall's 105. So `wallThings` (the chopping block, the crate of bottles, the broom, the washtub, the rain barrel, the tyres,
      the drum, the cartwheel, the firewood; out of `along`) is painted twice: under the light with everything else, and again
      over it on a strip of its own, laid back at .62 (`crisp`; .5 at night). Each thing keeps the light that fell on it and has
      its own darks again; the walls keep their haze. Each throws its shape on the wall behind it (`thrown`: the same path, a
      little along and down from the kit's sun, `sunDir`).
    - `barrel()` is a round thing: staves of their own tones round a bilge, hoops that go round it (the lower half of an ellipse
      each), the lit side toward the sun, the head sunk in its chime, a bung. `o.top` 'head', 'lid', 'water' or 'open'; `o.rust`,
      `o.moss`, `o.mug`. The two in the yard, the rain barrel, the drum at the yard wall and the fire's drum all use it. `box()`
      is a crate of boards with battens and nails. `woodpile()` is a stack between two stakes under an oilcloth.
    - The ground: flagstones before the step, cracks, stones, trodden green at its edges, boot prints in the soft places, the
      trough's overflow running to the big puddle (`RILL`), the pieces' shadows thrown long from the sun. `PUDS` is the puddles.
      The dark at the walls' feet is at each wall's own foot and eased in from above: it was one hard line across the yard.
    - What grows: `GROW` (made once by `grow()`: where each plant stands, its kind, its blades). The low ones go into the picture
      over its light (`growth`, with a creeper up the woodshed's corner, tins of herbs on the sill, the washing line's pole). The
      tall ones stand only where no one can get behind them and are drawn live, in the wind. A blade is a filled shape, a mark
      wide at its foot and drawn to a point: stroked at the drawing guide's 1.5 units it is a worm, and under that it fails the
      look review's `thin` (the first try failed 34 lines that way).
    - What moves (`yardLive`, from `live()`): the tall weeds and three cloths on the line (`windAt`, one wind for all of it), the
      hoist's fall and its hook (out of `dormer`'s still picture), the gutter's drip into the rain barrel, the light on the big
      puddles, glints going down the trough's overflow, a ring where a foot comes down in a puddle (`feetWet`: the joints as they
      are drawn, kept in the painter and read by nothing), midges over the water by day and moths at the lamps after dark, straw
      over the ground when the wind gets up, a feather off the roof every thirteen seconds, sparks off the drum in the lane. All
      from the clock and each thing's own number (`hsh`), no dice; under reduced motion the wind is nothing and only the still
      ones are drawn.
    - The look review of yard1 alone (`python3 test.py places yard1`): clean; its frames 13 to 16 ms against the fall's 45.
  - The yard's south, for V118. Asked for: the yard opened out at the
    south of the screen with more floor to walk, a shed and a small view over the edge of the pit at one corner, an ominous
    drainpipe entrance near the other, the rest filled with scenery and props that belong to the Pit. Then: it looked too
    condensed, so twice as far south again, and the details filled in. Then: many props and parts of the place looked too
    small beside the characters ("How big things are", below).
    - Where it is: `ACT1_PLACES.yard.south` (sk_pit.js; the painter keeps a copy in `L0`). The floor runs on toward us from the
      old front to `z0` (-600; it was -420, and -196 at first), past DEP_MIN, and right as far as `x1`; `east` is how far up its right side a
      man may come (the old fence's end and the junk at it are above that). Left: the quarry's spoil heap down the west
      side (`HTOE`, `hillH`) and a bank of it out across the floor (`bank`), the drain in its south face: a headwall of
      quarry stone, the pipe's mouth 108 across (`drain`: its middle, the face's depth, the radius; everything in `drain()`
      and `gratePiece()` goes by the radius), two wing walls, an apron of flags. Behind the bank, under the old floor, a
      kitchen garden (`beds`). Along the foot a kerb of quarry blocks with Tarr's main on it (`kerb`); the lane beyond.
      Right: the Floor ends at the lip of the quarry's last cut (`lip`: the hole the Sump is named for; its fourth point is
      the kerb's end, and the run before that one goes steeply down to it), the shed by it.
      Between: the yard's water runs on from the big puddle down a gully to the drain (`GULLY`), crossed on planks and on
      stones; a court chalked for rondel (`COURT`) with a table by it (`table`); a fire ring; the practice ground (`ring`,
      and the straw man on his `post`); a tree with a tyre on a rope (`tree`); the quarry's tram road in from the hoist
      (`TRACK`: its end, a baulk across it) with a tipping wagon left on it (`wagon`); a handcart of kegs;
      pails left in a line by the standpipe (`queue`); the quarry's stock of cut stone stacked past the floor's right edge.
    - How high things may stand. A thing h high at depth d hides the floor behind it as far as d + h/.75. Nothing in the
      south hides the floor a fight uses (DEP_MIN and deeper): at depth d nothing is higher than .75 x (DEP_MIN - d). The
      far things stand twice as far off as they did and may be twice as high: the headwall is 114 at -300 (it was 80 at
      -116), the bank's ridge 84 to 98, the tree some 250 at -545. Near the old floor things are low: the garden's two beds
      hold nothing higher than a leek, and the man of sacking stands west of the floor's left edge. A tall thing also hides
      what stands behind it in the picture: the shed (205 at -320) hides the ground north of it as far as -47, and what was
      first put there (the wagon) was moved out from behind it. West of the floor's left edge (x 40) and right of its
      right one anything may be as high as it likes, if a man at the floor's edge is not behind it: the stone stack begins
      at x 1028, where a sight line from x 990 is 140 up.
    - How big things are (the third pass). The measure is the man: the hero stands 154 units, so a metre is about 85 and
      a unit a little over a centimetre. Against that the yard's props had been drawn at 55 to 65% of their size and its
      buildings at about 80%: barrels to his knee (40), the pump's lever at his thigh (64), a chopping block 18 high, a
      broom of 72, tyres 30 across, the fence 66 and the stair's gate 50, the lantern at his chest; the Sump's back door
      142 (shorter than he is) under an eave of 166, the woodshed's doorway 78; in the south a shed of 160 with a door of
      131, a table 31 high with benches of 17, a standpipe of 40, rail posts of 64, lamps below his head.
      - How a thing is made bigger. `zoom(c, x, y, k)` scales a context about a point, `grown(x, y, k, X, Y, W, H)` is a
        picture's box after it, `des(B)` a layout box as it was first drawn. A layout entry with a `k` holds the thing's
        real box (what the game's blocks and the shadows go by) and how many times its first size that is; the piece keeps
        the numbers it was drawn with and is made through the zoom, about its near left foot or its middle, so it is as
        sharp as it was. What moves on a piece is drawn through the same zoom (`zl` in `southPieces`; the anchors are kept
        in `SHEDS.z`, `TABLES.z`, `TREES.z`). The things along the old yard's walls are wrapped one at a time in
        `wallThings` (it is painted twice, and `crisp`'s strip must still hold them: nothing on the wall above y 170).
      - The south: the shed 1.28 (205 high, its door over his head), the table 1.7 (its top at his hip, benches at his
        knee), the wagon 1.8, the fire 1.5, the cart 1.3, the tree 1.3 (its low boughs bare, so the fire shows through),
        the straw man 1.3 and his staves 1.85, the standpipe 1.8 with pails of 1.9, the dead tree 1.4, the pitch's things
        1.5 to 2; the garden made again as two long beds; the rail's posts 84 to 92, the hoist 236, the lamp poles over
        200 and the lamps above a man's head; the drain 108 across (`drain.r` 54); the stone stack's blocks 54 to 88 long.
      - The old yard: `barrels` 1.6 (65 high; of paler oak, see below), `pump` 1.5 on its stone base (the lever's grip at 89, the spout at 58; the
        base keeps its footprint, because the sparring's lane at depth 104 passes its front edge) and `trough` 1.5 (90
        long, 33 high), the bucket 24 across and 19 high (sk_pit2ui.js); the chopping block 1.9 and moved to
        the woodshed's door (it stood behind the barrels), the bottle crate 1.5, the broom 1.6, the washtub 1.8, the rain
        barrel 1.7 with the downpipe's shoe at 68, the tyres 1.65, the drum 2.1, the cartwheel 1.85 (81 across), the
        woodpile 1.3, the bottles on the wall 1.8, the drum fire past the fence 1.8 (`DRUM.k`), the door's lantern 1.6 at
        150, the gate's lamp at 108, the fence 92 with posts of 118, the stair's gate 78 (`SGH`), the ladder 26 wide with
        rungs 22 apart, the washing line at 150 on a longer line with cloths of 22 to 36, the pigeons half as big again.
      - The Sump. Its wall is up (`SUMP.eave` 166 to 190, `doorH` 142 to 168, the window 64 high) and its ridge is where
        it was (210 to 208), so the roof is flatter. The ridge cannot go up: on the roof his head is at the top of the
        still layers (RC.y0, -90), and the fight's frame holds the pigeon lofts with nothing to spare. He stops on the
        roof a little short of where he did (`YARD_UP.roof`, d 250) and the roof's shot begins at the layers' top. The
        loft's door is in the wall under the dormer (`ladder.top` 156). The stairs go to 174 in 12 treads with a rail of
        66 (`STAIR` in the painter). The woodshed is 158 to 184 with a doorway of 142.
      - The game's numbers that are the painter's (sk_pit2.js): `YARD_ROOF`, `YARD_LAND` 174 and `YARD_STEPS` 12;
        `pumpGrip` and the bucket's places by `pump.k`, `PUMP_STAND`, the spout's stream (sk_pit2ui.js); `SG_RAIL` 68
        (his hand on the gate), `LADDER_STAND`; `YARD_BLOCKS`; `YARD_SHOTS.door` and `.roof` (their bands).
      - The barrels are props of the sparring (sk_pit9.js makes each a fixed prop at its place: a man can be driven into
        one); `shYardProps` makes the prop `k` times its own size with the painting. Hip high, they took his legs' outline
        where he stands before them (the look review's `outline`: 65% at the door in scene 5's shot, 56% in the night's
        walk, where two thirds is asked): their staves are paler than his coat now, and they stand 20 east of where they
        did, one behind the other (270 at depth 150, 300 at 190), clear of him at the door and of where the night has him.
      - Left as they were: Dob's crates (he sits on them, and one is the floor under him, `ARENAS.yard.ground`), the
        yard wall (64: a low wall), the neighbours' shacks and the rows behind (far things), the step, the floor itself.
        Bigger things on the same floor stand closer: the south is fuller than it was, and it could be taken further.
      - The tops of the south's nearest things come into the last 20 units of a fight's frame (the fire's tripod, the
        garden's edge, the staves): under the fighters' feet, by the height rule above. The man of sacking is 147 high
        and was moved west of the frame for it; the straw man's post was moved 20 south.
    - The further floor (the fourth pass: bigger things on the same floor stood too close, and he said yes to more of it).
      The kerb and Tarr's main are 180 further south (`kerb` -610, `z0` -600) and the picture 140 higher (`YFOOT` 1250).
      - The lip. Its east run is as it was (one stretch now from 962 to 700), then it turns and goes steeply down to the
        kerb's end (626, -610) and on south as the lane's end. `lip[3]` is still the kerb's end for everything that asks
        (`kerb`, `mainPiece`, the rim's side run, the bounds' foot). The view down is counted from `cut` (-430, where the
        corner was), so the cut's rows of roofs, its ledge and its lamps are where they were and the look over the edge
        by the shed is the same picture. The rail has five more posts down the steep run (`RPS`, with `RPX`: a post's
        number below 0 is one of them), the lane's end its two posts where the side run now is.
      - What moved into the new ground: the standpipe, its pails and the valve (150 west along the main: `xS`, `xV`, `xL`
        in `mainPiece`, `queue`), the handcart (at the kerb again), the tree (430, -545: its crown is over bare ground
        now, and the fire and the drain are clear of it), the practice ground (ring 534, -400; the straw man and the rack
        with it). The fire, the table, the wagon, the shed, the garden, the bank and the drain are where they were.
      - On the new ground (`southFloor`, last block; `grow()`, the end of the south's list): the scuffed round under the
        tyre, two puddles, green, stones, prints, a way from the bank's end to the standpipe and one from the practice
        ground to the kerb; the handcart's ruts go up the inside of the steep run.
      - The camera: `YARD_SLIDE.dy` and `dyN` are 135 more, so the kerb is at the band's foot as before, and the slide
        per step of his is what it was.
    - The picture is higher than the still layers are. RC ends at y 870 and the yard's own foot is `YFOOT` (1250, the depth
      `YNEAR` on the floor): `EnvLook.S.yard.deep` is the layer's height (a number: from RC's top down; `sceneLayerH(k)`,
      sk_scene_glue.js; `true` is RC's whole height), and the painter runs its ground, its mottle, the sun's veils and the
      fall of light to `YFOOT` where the kit's stop at `E.FOOT`. The old floor's grit keeps its dice; the ground past the
      kit's foot has its own. On a phone the layer is 3072 x 3216.
    - The game's side. A walker's own near limit `f.zMin` (sk_core.js, beside `f.zMax`; set by `exStart` from the bounds,
      cleared when a stage starts and in `initFighter`). The walk about's floor may have a foot that runs aslant:
      `bounds.foot` [[x, z], ...] by x, the nearest he may come at each x; a point past it comes straight back up to it, so
      he goes along it (`exClampTo`): the lip (`yardBounds()`, sk_pit2.js: 18 units back from the lip, the rail between). It
      was first three half planes, one for each run of the lip, which only hold a floor that bulges outward at every corner:
      the lip turns the other way at one, and the first run's line cut most of the ground before the shed off. Things stand
      against each other there, so a man sent somewhere is given a way round them once, as he is sent (`exRoute`: the
      shortest way by the blocks' corners; `E.to.path`), where the step's own way round one thing at a time is kept for the
      keys; `exOutOf` moves a point out of one thing without leaving it in the next. `YARD_BLOCKS_S`, 19 of them: the bank
      in two parts, the wings, everything right of the old floor's edge above `east`, the shed, the fire ring with its
      seats, the cart, each bed (with a hand's room behind it for what grows in it), the tree, the post and the rack of
      staves by it, the wagon, the table and its benches, the pails. The night scene has the yard's blocks too, and its plates are not spilled
      into them or past the lip. The Act I page suite walks it: to the drain, to the shed, past the lip, along it, and back.
    - The camera. `yardDown(K, narrow)`: nothing moves while he is in the yard's back half (deeper than `YARD_SLIDE.d`);
      from there to the floor's foot the walk about's band comes down by `dy` (`dyN` on an upright phone: 493 and 461, the
      kerb at the band's foot), and from the shed's front on south it comes down further and looks out over the lip
      (`yardLook`, `over`/`overN`). `yardExCam` adds it to its bands; the night's walk about has no band of its own and
      gets it through `camBand` (sk_pitui.js). An upright phone sees about two thirds of the yard's depth at once, a wide
      screen under half. The whole yard's shot (`yardShot('yard')`) takes in the south on an
      upright phone.
    - The picture (env_yard.js, "the yard's south"). In the layer: `southFloor` (in the floor's plane, from `ground`: the
      ways worn across it, bare rock toward the lip, the tram road's sleepers and rails, the lane's ruts, the gully, the
      planks and the stones over it, the wet before the drain and what was dragged across it, the court and a ladder of
      squares for hopping, the practice ground's round of sawdust in a line of lime, the handcart's ruts, ash, prints,
      stones), `dropView` (the cut's air, five rows of roofs on its floor as shapes against lit smoke, lines of lamps
      across it, a ledge with a walkway and four roofs, the rock's face fading down by how far below the lip it is, the
      ladder, the main going down; then the lip's own edge and the lane's end; its heights are counted from the lip's
      corner, `yL`), `kerb` (`stoneBlock`), `hill` (the heap and the bank), `drain` (and at its foot keeping candles, a
      boot on the flags, a board with a cross daubed on it), `southThings` (`stack`, two lengths of rail, the rondel
      ball), `southShadows`. After the light: `dropShade` (the yard's light taken off the view down again) and `southOver`
      (the heap, the drain, the kerb and the stack laid again part way, as `crisp` does the wall things). The fight's key
      light (`SETY`) and the fall toward us go by the kerb.
    - What the layer's light takes the dark out of is drawn by `live()` from pictures made once (`southLive`): the dark in
      the pipe, `gratePiece`, `deadPiece` (the dead tree over the drain's left wing: in the layer it stood pale).
    - The pieces (`southPieces`, each at its depth, a thing that runs back from us at its front; a man may stand behind
      them): `shedSPiece`, `mainPiece` (the standpipe and its chit box, the valve with Tarr's rag, a clamped leak, the bend
      over the lip, the pails), `railPiece` (poles and rope, a pallet bay, the hoist and its winch, the bench, the keeping
      candles, the ladder's head, two lamp poles and a line of lamps from the hoist's head; drawn after everyone: nobody
      stands beyond it), `firePiece`, `cartPiece`, `gardenPiece(0)` and `(1)` (a long bed each: a man in the aisle
      between is before one and behind the other; the man of sacking is drawn with the second), `treePiece` (`bareTree`,
      as the dead tree is), `wagonPiece`, `tablePiece`, `postPiece` (the straw man, the rack of staves, a lifting stone).
    - What grows there is in `grow()` after everything the old yard grows (the old plants are the same plants). What moves:
      `southLive` (the gully's glints, the drain's drips and breath, eyes back in the pipe every 23 s, its candles after
      dark, a rat along the bank's foot after dark every 29 s, the cut's fires, lamps, smoke, birds and mist) and on the
      pieces `railLive` (the hoist's fall and basket, the rags, the candles and the line of lamps after dark), `mainLive`,
      `fireLive`, `shedLive`, `treeLive` (the tyre on its rope), `tableLive` (its lantern after dark). With reduced motion
      nothing of it moves, and the eyes, the rat and the birds are left out.
    - What is the lore's: Tarr's main and his blue on its valve and chit box, and the pails that keep a place at his
      standpipe; the cup, the card and the sign of a Hushfolk pitch left at the drain (the world bible's silent rows);
      rondel's court, its ball and its score; the keeping candles and the rags tied by them, at the lip and at the drain's
      mouth; the bar's own name for the hole it stands by; a fight house's practice ground. Nothing is written anywhere in
      it.
    - The layers test opens the painter for its bands (spike/layers/build_layers.py, `YARD`): the patches that name paint's
      last lines and the E.S.yard line follow these changes; the south is on the near band.
    - Checked: the yard's places alone in the look review (`python3 test.py places yard1 list night sh1`: clean, frames 15
      to 19 ms against the fall's 49), the drawfree and Act I page suites, the quick tier, the layers test's probe on the
      yard and the walk.
    - Not done: nothing in the south can be used (no spots: the walk-about's checks count them). The drain, the lip, the
      table and the practice ground are places to stand at. The publishing checks for a version have not been run on it.
  - Scene 5 opens in the same yard and takes the same frame: the back door's shot for Tamm's list, and the walk about's view,
    camera and blocks (sk_pit5.js). Scene 8, the yard at night, keeps its own wide view: its plates lie where he spills them
    and its buttons stand on the right, neither tried against the closer frame.
  - Tools: `node uiwork/act1/yardshots.js <outdir> [w h]` plays the scene by hand and keeps a still of each of its moments (RM=1:
    reduced motion); `node uiwork/act1/yardclimb.js <outdir> [w h every]` keeps one every so many steps of the climb (GATE=1: the
    gate's opening instead).
- Walking about (sk_explore.js, sk_exploreui.js): a stage with `explore(st)` returns {bounds, spots, exits, goal {text or fn, hint
  {touch, keys}, done}, view, viewN (the view on an upright phone), cam (cam(C, K, E): the camera's cut to adjust, every step),
  blocks ([{x0,x1,z0,z1}]: what stands on the floor; sent through one he goes along its face and round its nearer end, steered into
  one he stops; `exBlock`, `exOutOf`; since V117)}. A spot: {id, label, verb, x, z, at, run (a scene), when, once, key, needs ('free', 'two' or a fn giving
  the reason), refused (a scene), take (an item into his hand)}. S.ex holds it all: `exGo`, `exUse`, `exSetDown` (what he holds goes on
  the floor as a spot), `exNote`. On auto `exAutoPick` uses each thing in turn (refusals once each, the goal's own last) and sets down
  what blocks him. The page: the goal box (place, goal, hint), the action button, Jog, the hand chip with Set down, the note. A scene
  that starts while he walks about (cutStart, wrapped in sk_explore.js since V60) stops his feet where he is (`cutWalk`, `walkV`
  cleared) but keeps where he was going: exStep does not run under a scene, so a walk left on stepped in place (Dob's line in the yard).
- The people: ACT1_CAST (height, build, posture) and `act1Npc(name)`, drawn by their CastLook.CAST entries (sk_pitcastui.js, which
  adds heads, hair and hats; sk_castui.js gained races, skirts, aprons, braids and the rest). A fighting collector needs
  `f.pitCast='Collector'` or `'Big collector'`. `node uiwork/act1/castview.js <out.png> "Tamm,Dob,Nim" [w h dpr] [arena] [view] [frames] [js]`
  lines them up; `node uiwork/act1/art_c/portrait.js` draws one close; `node uiwork/act1/art_c/castcmp.js check` proves the prologue's
  cast unchanged.
- The places: ACT1_PLACES (sk_pit.js) are the layouts; the painters read them. envx/env_sumproof.js (with the Sump's shared kit
  EnvLook.sump: keep it first of the three), env_sumpkitchen.js, env_backroom.js, env_yard.js (with the Pit's kit EnvLook.pitKit for
  the stairs and the Shelf: S.act1.night/morning/dusk set the time of day), env_stairs.js, env_shelf.js. No fighter stands deeper
  than DEP_MAX (170): Dob perches on the yard's crate, not its wall. A scene can look up: `S.camCut.band` {top, foot} keeps that much of the picture between the letterbox's bars, centred (sk_pitui.js), and `S.camCut.wn` sets the view's width on a narrow screen (the kitchen's window shot; since V53). A band marked `low` sits at the foot of the view instead of its middle (a number: so many pixels left under it while no letterbox is up), and `S.camCut.ws` is the width on a wide screen under 480 px high (both since V117: the yard, above). The three Sump rooms' ceilings are drawn, not left black (since V76, `EnvLook.sump.ceiling`: planks, joists leaning as the floor's boards run, the beams pieced with iron straps, lit where the room's lamp, stove or window reaches), the roof's sky goes on up with the far wall's windows, and their floors run on to 870, so an upright phone's closer framing (`camCutFit`) fills with the room. Where the ground climbs (an arena with `climb(x)`, how far it has come up without the steps: the stair-streets), a walk about or a cut with no band frames the floor's band (BAND0) raised that far where the camera looks, so the picture goes up the stair with him (since V71; a phone on its side lost his head over the top landing).
- One Pit (since V71; the comment over ACT1_PLACES). The yard, the stair-streets and the Shelf are all seen from the Pit's open middle
  looking at the wall the Sump stands under (the Sump's rooms and roof look the other way, at the far wall and the spike), so left and
  right there are left and right on the Pit map: up he walks to the right in every scene, down to the left, through the same places.
  The way: the yard's gate (right) onto the lane; the short flight up from the lane; the Lane stair to the switchback; inside the rock
  back up to the Shelf stair's foot; the Shelf stair; inside the rock up to the Shelf's stair-head at its left end. The stair-streets
  are one arena and one ground ('stairs', act1StairY) and two flights: `S.act1.flight` 'lane' (stairsup, toll, tamm) or 'shelf'
  (shelfstair, stairsdown), set in each setup; env_stairs.js paints each its own (`key()` has the flight). An arch in the back wall is
  each way through the rock (the switchback at the Lane stair's top, the Shelf stair's foot and top, the Shelf's stair-head), with a
  painted board by it (THE SHELF, THE FLOOR). The people (sk_pit5.js): `act1Row(A, K)` seats the silent row and the old man on the
  Shelf stair (ACT1_PLACES.stairs.beggars n, x0..x1; the painter sets a tin cup before each place as a piece), by day too (the old
  man looks off down the street then; at dusk he follows Ilyas); `act1Stand(A)` puts Tarr's two collectors at their stand by day
  (stand: the board at x, the stool at sit, the big one by the door at by; they turn to keep him in sight; at dusk the stand is
  empty and the big one comes down out of it in the toll); `act1Folk(A, key)` the townsfolk and children of ACT1_FOLK by day
  (cast 'Townsfolk' and 'Child', drawn from their seeds: sk_pitcastui.js `folkSpec`, `childSpec`). An NPC's x is held to the stage's
  bounds (clampStage: 60 to 840). The Lane stair has the city's trades and talk on it (a fish stall shut for good with the Tarkesh
  foundries' mark on its post, a skewer stall, the choirhouse and its bell, the Mendery's FREE MENDING, a rondel court chalked at a
  child's height, the match bill, the Nightglass, tracts, a numbers board, the toll board over the stand); the Shelf stair the tea
  stall (TEA, BELLBREAD), the cookshop, the row under Hallowell's old billboard and the keeping niche (its candles three at dusk);
  Tarr's main runs along both with a rag of his blue on its valve, and his tag hangs on the yard pump. The walls' painted boards
  (pitKit WORDS) have the city's words too. The Halo Tram crosses the sky over the Rim (`K.tram`, live, where an upright phone sees
  the sky). Everything on a wall is kept low enough to show under the letterbox: about 205 up at the back wall, 70 over the top landing.
- The Pit map (sk_pit5ui.js, PITMAP, since V71): the same view, on a 600 by 420 sheet: the Floor (the Sump, its gate, the lane, Tarr's
  pumphouse), the two flights rising right (the water toll at the switchback, the beggars' row), the turns inside the rock dashed with
  an arch at each end, the Shelf with its stalls (their names a step up and down in turn), the closed ladders, the spike, the Rim and
  the tower's foot. `a1MapAt(stage)` is where it puts him (PITMAP_AT for scene 5, where the Map button shows; PITMAP_FIGHT for the
  toll and Tamm, for the menu's map).
  A raised place (the hay, the table, the cot) is ground for any body over it at its depth, so a knee or foot that swings past its
  edge is lifted onto its top and the body bobs. In the kitchen Tamm and Dob stand on the floor at the table's ends with
  `f.gr=()=>GB` (since V53); Dob holds the ankles with `F.lookBack` (his face turned away), and Tamm's pan is aimed at the stump.
- The scenes' own things: sk_pitui.js (skillet, soup, hilt, plates, curtain, the skillet's flash and steam, the Aether tab's one
  flicker), sk_pit2ui.js (the gear screen: him drawn in the choice with the sum under him, the eight slots with each thing's short
  line, the slot last changed or in focus told at length; the crate, the bucket), sk_pit5ui.js (the Pit map, a stall's
  shop with the purse and the satchel grid, the satchel alone, the Map and Satchel buttons; while one of them is up the stage wrap
  has `.a1-modal` and the walking-about controls are put away). Each of sk_pitui.js's things is drawn only in its own room (the
  skillet in the kitchen; the soup, hilt and plates in the back room), and the next scene's setup clears what the last one left
  (since V54). The skillet glows red with `A.skillet.heat` (0 to 1) and is a light: `FXL.lights` (sk_lightui.js) holds a scene's own
  lights, each a function handed `addLight` once a frame.
- The menu in the Pit (sk_pitmenu.js, sk_pitmenuui.js, sk_css_pitmenu.css; since V60): in Act I the menu drawer is his. `PIT_MENU`
  {id, name, stage, got}: Gear from the crate (scene 3, `flags.kit`), Satchel and Map from Tamm's list (scene 5, `A.satchel`, `A.map`),
  Codex with the toll's fight (scene 6), Styles after the first lesson (scene 9, `A.styles`). `pitMenuOpen()` is what is open (a
  section's own stage once `got()`, every stage after it along `storyRank`, the chain of `next` from the first stage); `pitScene(st)`
  is the scene a stage belongs to. The drawer's head reads his name and Act I · Scene n · title; before the crate it holds a line and
  the way to the title. The page (`PM`): a tab and pane per section (the Gear pane draws him with `a1FigDraw`, the sum under him and
  the slots, each with its short line and, while he walks about, the next and the last he has for it (`gearStep`), the right arm
  Missing and his hand; the Satchel pane moves goods to his hand and back while he walks about; the Map pane is
  `a1MapSvg(at)`; the Styles pane `a9CardsHtml()`; the codex is the drawer's own). A section newly open marks the menu button
  (`data-new`), opens the menu on itself, and shows "New in the menu: ..." under the button and the top's boxes and plates once he
  is the player's (`pmFree`). Outside Act I the drawer is the lab's and the prologue's as before. `node uiwork/act1/pmshot.js <outdir>
  <stage> <secs|test> [sizes] [tabs]` shoots a stage, then the menu and each tab.
- Fights of the Pit (sk_pit6.js, for every Act I stage): Kael's flow (sk_chain.js) starts no run while he is drained; a story foe with `cast` gets that cast figure's body and look
  (`storyRoster`); `f.tempoK` scales every cost a fighter pays (`actionCost`, the rules' 'act1.pace'), so the turn order, the plans shown and the dock agree;
  a stage with `spare:true` lets nobody die (the killing blow puts him down with 1 left, no finisher; `kill` does the same);
  `oneArmLock(A,cmd)`: with `f.oneArm` the throw and, held from behind, Twist free need two hands and the elbow, shield and stab are
  "Arm pinned" (`cmdValid` refuses them: the rules' bar 'act1.onearm'; the dock says why, sk_pit6ui.js); his shove is the "Shoulder shove" on the dock and in a
  window (since V61). The dock also lists the arc-blade's techniques, dark, in a group and tab of their own while he fights in the
  Pit. Drained (`act1Drained(f)`, since V61), his Flow is a fighter's of his rank: `flowTarget` finds a man within 60 (past the gap)
  and 56 deep, and `considerFlow` rolls the read; the free read and the long reach were the light's. `riseUp(fs, t)` (sk_pit.js) is
  how a scene stands its downed people up before it moves them (the motor eased back in, not snapped): every outro uses it. A scene
  that walks people past one another routes them round in depth (the toll's and Tamm's outros: nobody walks through anybody).
- Scene 6, the toll (sk_pit6.js): TOLL {pace, gangHits, heldTurns, breaks, hpEnd}; `S.act1.toll` {breaks, stepIns, acts, gang
  (null, 'armed', 'held'), hits, pins, pinDowns, downed, end}. His first step in (or his third turn) arms the pin; the bigger one
  grabs from behind (forced), holds, and the smaller one works on him; after `gangHits` blows (or `heldTurns` of his turns) he is
  dropped, Broken (the first break that counts). The fight ends at the turn after the second break or under a third of his health
  (`startTurn` wrapper, `storyCleared`). `S.story.flags.downedOne` when he put a collector down. What he held goes down on the step
  (`S.act1.tollDrop`); the rice splits (`S.act1.riceSpill`). `S.act1.tollEnd` hands the positions to scene 7.
- Scene 7, Tamm (sk_pit7.js): Tamm is a team-0 fighter made in setup (`act1Fighter`), `f.scripted` (the AI plays her: `isAI`),
  `f.pocketHand` (her left hand stays in her apron pocket: `pocketFollow`), the boning knife ('crew:boning'), Short Hand at a
  master's rank. Ilyas is down and `npc` for the fight. `S.act1.t7.beat`: 0 the bigger one grabs (her Wrist toll), 1 the other swings
  (forced to land: her Hinge), 2 her Short ladder as a threat (`A.shortThreat`); no free moves (`considerOpening`); the threat's
  hold ends the fight (`S.hooks.short('ladder')` with `res.threat`) and the outro lets him go (`shortRelease`). Her closing line
  reads `riceWhere()` and `flags.downedOne`. The dock is put away while it plays (`.a1-watch`). Where they meet her (since V63): the
  two collectors stand just past him on her side (up the stair, unless he lies too near the top) and she a fight's distance on;
  whoever must pass him goes round in front; at the end of the intro each one's `side` is set from where he stands. The fight's
  `resolveStations` keeps a foe on his own side of the hero (the stage's spawn side), so a collector scene 6 left on the far side of
  Ilyas was put straight back over him, behind Tamm, at his first turn: her Wrist toll was lost and the beats went wrong.
- Scene 8, the yard at night (sk_pit8.js, sk_pit8ui.js): the old ways as buttons (Unroll, Glimmer step; keys U and G) while he walks
  about (`S.ex.old`); Unroll spills the nine plates (spots added as they land), the Glimmer step flickers the Aether tab out; a
  thought on each of the first two tries and the third with the ninth plate; Tamm and he sit on the step (`seatOn`: the crouch is
  eased until the hips rest on it; `f.zMax` lets them sit deeper than a fight's floor).
- Scene 9, Short Hand (sk_pit9.js, sk_pit9ui.js): six yard stages, `sh1` to `sh6` (SH_LESSONS: the move each teaches, Tamm's line,
  the drill, its count). A lesson is a drill (Tamm's turns scripted: shoves with the broom, swings, reaches and grabs, room for the
  ladder, the check and the hook; what counts comes from `S.hooks.short`, the stance from shoves he stays up through, counted as
  his window on her opens when he takes it, since that exchange ends on his move: before V61 a hold he followed up went uncounted) and then a bout
  with the rolling pin (`S.act1.sh.phase`: 'drill', then 'bout' after the cut `shToBout`); a hit is a touch (no damage in the yard,
  no knockdown but a sweep's), his first touch ends a lesson's bout and his third the week's; her fifth ends a lesson's bout too and
  her sixth the week's (`SH_TOUCH`; "Again tomorrow.", and the story goes on: since V61). A drill ends on its count or after `L.cap`
  of Tamm's turns ("Enough. Now properly."), and from her third turn with nothing counted, every third, she says what to do
  (`L.coach`, `R.coach`, in the lesson box in gold; `L.praise` when the count is met). The drill's answer is marked on its button
  ("Lesson": `a9Want()`, sk_pit9ui.js). In the ladder drill she lets the Short ladder in once he is inside her reach (`shLadderShown`:
  she Parries, which it goes under, and the hit is forced), and on auto he holds outside her reach and Hinges her swing in the ladder
  and check drills (since V63: on auto it could miss the count at the cap). A lesson is not a fight: no blood, marks or wounds, a touch's popup reads Touch, the Wrist
  toll stops at the wrist, a disarm is shown and let go, and the knife is back in his hand at his turn. The broom goes for the
  rolling pin by `setWeapon` alone (a `build()` stands her up anew and her hands jump). `S.story.flags.short` is what he has
  learned (each stage's `flagsOut`, so a chapter starts with the lessons before it; `shApply` at every Act I fight). The yard's
  barrels and crates are fixed props in these fights (`painted`: the painter draws them, the engine does not). The styles screen
  opens after the first lesson (`S.act1.styles`) and from its button on his turns after that. In a drill Tamm's balance is full at
  each of her turns and her shoves in the stance drill are at -5; on auto he does what the drill asks. The lesson's box under the
  top bar counts as HUD for the camera (`hudMeasure` wrapper). In a Short Hand fight his empty side turns toward the man in front
  (`f.phantom` held at .22). `node uiwork/act1/probe9.js <stage> <secs>` traces the drills and bouts; `node uiwork/act1/shot9.js
  <outdir> [sizes]` shoots a drill, the styles screen and the last bout.
- Short Hand (sk_short.js, sk_shortui.js; its own report: uiwork/act1/SHORT_REPORT.md): `f.style='shorthand'`, `f.styleMoves`
  {stance, hinge, toll, ladder, check, hook}; `shortOn`, `shortKnows`; the answers 'hinge' (in the Parry's place) and 'toll' (a
  thrust, or a grab in a window of its own, source 'toll'); the techniques 'shortladder' and 'anklehook', the shove 'blindcheck';
  `f.inside` (+2 on his next attack after a Hinge); `A.shortThreat` and `shortRelease(A)`; `S.hooks.short(event, {A, D, kind, res})`
  for 'hinge', 'toll', 'ladder', 'check', 'hook'; every number in SHORT_HAND; SHORT_MOVES, its lessons (the style itself is in the
  registry since V94: `STYLES.shorthand`, see "Styles"). Nothing
  changes for a fighter without the style. Suite: `short` (sk_short_test.js). GOODS, STALLS (prices in bits and chits; coin in the code, see "Money"), ERRAND_LIST, SATCHEL (4x2 cells, weight 9) and the errand
  record `S.act1.errand` {bag, hand, coin, chits, got, nim, sharp, salve}; `riceWhere()` ('bag', 'hand' or null) is what Tamm's lines
  in scene 7 read. The Shelf's keepers stand 200 deep behind their counters (their own `f.zMax`; the painter's default). What the
  shop sells works (sk_pit6.js, ACT1_GOODS): the whetstone gives his blade +2 a cut for the next fight he fights (`K.whet`, spent at
  its end), and a salve heals four tenths at the start of the next real fight he is hurt for (not the lessons). Four stalls sell gear
  (since V97; GOODS with `wear`): the oil seller the quarry helmet (3 bits), the linen seller the stab vest (4), Nim the tyre plates
  (4) and the shin guards (2), the grinder the gauntlet (2); bought, it goes on him, not in the satchel ("Bought and put on: ..."). No buy may leave the
  list out of reach (`errandAffords(E, got, coin, chits)`: "Tamm’s money: the list first", "That leaves too little for the list"),
  since the way home opens only with the list got (since V61). `errandHome(A)` gives the list's goods over at night and in the
  lessons (what he bought for himself stays in the satchel; a chapter picked there starts with it done).
- Checks: sk_act1_page.js (`act1page`: the scenes on auto, their lines and cards, walking the back room and the yard by hand, the
  gear screen's eight slots, scene 5's map, shop and satchel rules and the purse kept for the list, the goods given over at home, nobody walked
  through in the outros, the drained Flow, a lesson with nothing pressed that still ends with no blood and the knife kept, the menu
  in the Pit, the Pit's look and the gear's), and draw_free plays on through them. The V61 audit's tools (uiwork/audit61/): `node anim.js
  [stages] [secs]` watches every Act I stage on auto for stepping in place, sliding feet, feet under the floor, joint jumps, a
  speaker turned away and people in one another; `node lesson.js <stage> <follow|naive|passive|random|literal> [secs] [seed]`
  plays a lesson as a player would; `node shopbrute.js` tries every way of shopping the list. Stills: `node uiwork/act1/play.js <outdir> <stage> w h dpr
  <secs,...>` (a stage on auto, with what was said), `node uiwork/act1/gearshot.js <outdir>` (the gear screen at three sizes), `node uiwork/act1/figshot.js <outdir> <w,h,dpr,mob> [tries.js]`
  (the gear screen's figure alone, after snippets run in the page: for tuning `A1G_FRONT`).
  `EXTRA=name python3 uiwork/act1/mybuild.py <out.html>` builds a page with a module not yet in build.py; `SK_EXTRA=name node
  <suite>.js` loads one into a logic suite (sk_src.js). `node uiwork/act1/shopshot.js <outdir> [w,h,dpr,mobile;...]` shoots scene 5's
  map, shop and satchel. The engine map for the Act I fights: uiwork/act1/COMBAT_MAP.md. The toll: `node uiwork/act1/probe6.js
  <seed>` (turn by turn: pins, breaks), `node uiwork/act1/shot6.js <seed> <outdir>` (stills of the pin and the end), `node
  uiwork/act1/dock6.js <outdir> <seed> [sizes]` (the dock as the player sees it while held); `node uiwork/act1/probe7.js` (scene 7's
  beats). The places (since V71): `node uiwork/act1/placeshot.js <out.png> <stage> [heroX|-] [camX|-] [w h] [secs]` (a still once
  he walks about, him or the camera put where you say), `node uiwork/act1/cutshot.js <out.png> <stage> <secs> [w h]` (a stage on
  auto, cuts and all), `node uiwork/act1/mapshot.js <out.png> [stage] [w h]` (the Pit map as it opens there), `node
  uiwork/act1/tammprobe.js [n]` (Tamm's outro after n endings of the toll: who walked through whom).

**Saves (since V92).** The night is kept in the browser at the start of every stage, and the title's Continue starts it again.
- The record (sk_save.js, the game's part; no storage there): `storyStage` takes `S.story.at` as each stage begins, before the stage
  is set up: `{v: SAVE_V, key, after, flags, hp, healAt, t, parts}` (the run's flags, his health as he came to it, the stage that has
  had its heal, the game's clock, and what each part of the game says a run carries, `savePart(name, take, put)`: 'act1', the Pit's
  record `S.act1`, and 'suit', the tears in his suit, `K.rips` and `K.hemTears`). The record's times are on the game's clock (an Act I
  scene's `t0`): a visit later starts the clock from nothing, so Continue puts it on to the record's `t` when it is behind. `saveData` copies only data (numbers, strings, true and false, null,
  lists, plain objects): a fighter, a function, an object with ways of its own or anything met twice is left out, as a chapter
  starts without them. A stage not built yet (the end of what is built) is kept as the stage it came after (`after`, `key` null), so
  a build that goes on from there continues the night (`saveResumeKey`: the stage a record starts in this build, or null).
  `storyBegin(key, {resume: record})` begins the run as a chapter does and puts the record back as its first stage begins
  (`saveRestore`): a fresh body for him, with the night's flags, health and parts. Continue is to a stage what Try again is.
- The page (sk_saveui.js): localStorage 'ilyas.night' = `{t, label, cp: record}`, written at each 'stage' (and the 'end') of a kept
  night. A night is kept when it is begun from the title (Begin, Continue, Play again from the top) or picked from Chapters with none
  kept; a chapter picked while one is kept is a replay and leaves it as it was (`SAVE_UI.keep`, decided in storyGo). With a night kept
  the title has Continue first and "Where you left off:" with `saveLabel` (the act, the scene's number and title; a stage without
  them has the last before it in its act that has them), Begin asks first ("A new night takes the place of the one kept at ...",
  Begin anew or Back), and a night kept at the end of what is built says so and has no Continue until a build goes on from there. A
  record that does not parse, of another `v`, or at a stage this build does not know is not offered; storage refused (a private
  window) keeps nothing. The settings picked are kept too ('ilyas.settings': gore and sound; the effects keep their own, 'sk_fx').
- Suite: `savepage` (sk_save_page.js, on the test copy with the title put up): a fresh page, Begin, the title after it, the question
  and Back; a prologue night carried into its next stage (hurt, the suit cut) and a reload and Continue that begin it the same; the
  Act I record (the purse, the satchel, the map, the crate's choice) the same through Continue; a whole night on auto kept at each of
  its 33 stages, each begun again from its record (on a clock from nothing) as the night began it and played on; a chapter as a
  replay; Begin anew;
  the end of what is built and a build that goes on; a broken, unknown or other record; storage refused; the settings; and the
  record throwing none of the game's dice. A new part of a run that a stage needs and a chapter does not have goes in `savePart`.

**Levels and growth (since V93).** Ilyas grows over the night: XP makes his level, 1 to 100, and each fighting style has a level of
its own, 1 to 20. All of it is the night's (`S.story.growth = {xp, styles: {shorthand, wire, sareth}, got}`); the lab has none.
- The curve (sk_growth.js): `xpNeed(L) = 80 + 18(L-1) + (L-1)²` from L to the next; `XP_AT[L]` where each starts (level 2 at 80,
  level 10 at 1,572, 50 at 63,112, 100 at 413,787, the most there is). What is built ends near level 8: the prologue's par is about
  810 (level 7; a night played gets a little more, from the men it breaks and disarms) and Act I's about 1,255 (level 8). The cap is
  far past it on purpose; a later act that wants faster growth raises what its enemies are worth (an enemy level, when they get
  one), not the curve.
- Where XP comes from (`XP_GAIN`): every enemy that dies, whoever puts him down (`xpFoe`: 12, 20, 32, 50, 75 by rank, a crew man
  three quarters, a named elf a quarter more, a boss half again, times his health against sixty from a half to three); by his own
  move also two (+6) or three (+10) down in it; a stage's end once (a fight 10 and 4 an enemy, a scene 8); a man he breaks (4) or
  disarms (6); Tamm's list got (25) and a collector put down (30), each once; each Short Hand move a lesson teaches (30). `xpGain(n,
  why)` adds it (none past the top, and it gives what it added), logs "+n XP, why" and tells `S.hooks.growth('xp', ...)`.
- A level (`growthLevelUp`): 2 more health at once, healed by it; said over him as "Level N" with what it gives on its second line
  (the log), when the move it came of is over (`growthSay`: the drawing shows a move's biggest word only, and a kill's is bigger,
  so it waits for the exchange's end and comes in a stretch of its own); `S.hooks.growth('level', {L0, L1})`.
- What a level gives is read by the rules (src 'Level', label 'level'): +1 to hit in every roll of his at 5, 12, 20, 30, 42, 56, 72,
  90; +1 DEF in every roll made at him at 8, 18, 32, 50, 70, 95; his health (`hpmax`, a number of the rules since V93: storyDuel
  reads it) 2 a level after the first; a pip more balance at 25, 60, 100; +1 on every blow of his that lands at 10, 35, 65, 90; a
  hundredth off every cost he pays at 11, 21, 31 and on to 91 (the tempo line names it from 11, "level ×0.99").
- The styles (`STYLE_GROWTH`; `styleNeed(L) = 40 + 20(L-1)`; a rank every four levels: Novice, Trained, Veteran, Expert, Master).
  The style he fights in (`heroStyle`: since V94 `styleOf` for him, see "Styles"): Short Hand with the knife once taught; the Wire
  drill once he picks it; else the Sareth cut, with the arc-blade or a sword; drained, or one arm, none. Its XP: 3 a blow of his
  that lands in it (at the blow's impact, a follow-up's too, since V94), 5 a crit; a
  Short Hand answer he uses (the Hinge, the toll) 4; two fifths of an enemy's worth when he puts one down in it; 40 a Short Hand move
  learned. Where he starts each: the prologue is tuned for the Sareth cut at Master (17) and the Wire drill at Expert (13), and Short
  Hand starts at Novice (1); a style's perks count from there (`stylePerk`: +1 to hit fighting in it at its levels 5, 10, 15, 20,
  +1 DEF at 8 and 16), so the prologue plays as it was tuned and the knife's style grows from nothing. Short Hand's rank on its card
  is its level's.
- Chapters, Try again and the saves: a chapter begins with its par (`growthPar(key)`: what the stages before it give a night that
  played them: each enemy, each stage's end, the list, the collector, the lessons' moves). Try again puts back his growth as the stage
  began (what the try gave goes with the try), from the stage's record; the record carries it (`savePart('growth')`), and
  `growthFrom` takes only what is usable from one (the numbers in their bounds). A night kept before V93 begins with its par.
- The page (sk_growthui.js): "Lv N" with his name on his plate in the story (`.flv`; the HUD's plate is narrow and clips the name to
  its cell, so there it sits on the plate's top edge at the right, over his health); the drawer's line under where he is ("Level 4 ·
  52 of 143 XP to the next", `#growthLine`); each style's level line on its card ("Level 2 · Novice · 40 of 60 to the next",
  `styleLine`, on the styles screen and in the Pit menu's Styles); the title's line for a kept night ends with its level.
- Since V94 a style's moves come by its level (`ranks`, the Wire drill's) and the styles are a framework: see "Styles" below.
- Suites: `growth` (sk_growth_test.js: the curve; what an enemy is worth; the lab without it; a chapter's par and his health; an enemy
  defeated, a level, two at once and the top; each level's rules against the game without them; the style he fights in, what a blow
  of his gives it in a real exchange, its perks and its top; a stage's end once; a man broken by him; a level said after his killing
  blow; Act I's par and a lesson's moves; Short Hand's perks; Try again; a kept night, a broken record and one from before levels)
  and `growthpage` (sk_growth_page.js: the plate in the lab and the story, the drawer's line, a level said and logged, the styles'
  cards, the title's line, Continue at the kept level).

**Styles (since V94).** A fighting style is data, in one registry (sk_styles.js): `styleDef({...})` puts it in `STYLES` (and
`STYLE_ORDER`, by its `order`), and the rules, the motion, the growth and the page all read it from there. A malformed one throws as
the page loads. Its fields:
- `key`, `name`, `short` (the chip's), `weapon` (the cards' words), `weapons` (the weapon keys it takes), `weaponNeed` (what its lock
  says), `hands` (1 or 2), `scrap` ('badly' or 'locked': a two-handed style with the scrap arm), `gilt` (it needs the gilt lit in him:
  `mage(f)`), `origin`, `doctrine`, `what` (how it looks, on its card), `motion` (an ANIM_STYLE key), `start` (the expertise he comes
  to it at), `order`, `meter` ({key, name, cap: [[level, most], ...], what}), `ranks` ([{level, key, name, what}]: its moves by
  expertise), `lessons` (a style taught a move at a time: Short Hand's), `signature`, `answers` ({answer: DEF}), `rules` (RULES
  entries without `src`: `who` 'A', 'D' or 'f' is the man in the style; the id becomes 'style.KEY.ID' and the src the style's name),
  `mastery` ({what, rules}: from level 17, in any style he fights in), `known(f)` (whether he has it at all), `enemy` (since V95: a
  style only the others fight in, the Order drill: never his, so never on his cards, his chip or his levels; `heroStyles()` is the
  registry less these, and growth, the cards and the Pit read it).
- A stage's foe fights in a style by its entry (`style: 'order'`: storyRoster puts it on `f.style`) whenever he holds what it needs;
  the first time each fight he does in an enemy style, `S.hooks.styleOn(f, k)` (the log's one line for all who take it at once).
- Who fights in what (`styleOf(f)`): `f.style`, the one picked, when he can use it with what he holds now (`styleNeeds`: 'needs the
  gilt', 'needs two hands', 'needs ' + weaponNeed, 'the blade will not lock' for the arc-blade drained); else the hero fights in his
  own, the Sareth cut, whenever he can; else none. `stylesFor(f)`: the ones he could fight in now. `styleLevelFor(f, k)`: his
  expertise (the night's in the story, sk_growth.js; else `start`; another man's from his rank: Novice 1, Trained 5, Veteran 9,
  Expert 13, Master 17). `styleKnows(f, k, move)`: a move, by rank or by lesson.
- The switch (`setStyle(K, k)`): the hero's, on his own turn before he acts (`styleCanSwitch`), for 10 tempo (STYLE_SW); his meter
  empties; the pick goes in the night's flags (`S.story.flags.style`: a stage's record keeps it, and so do Try again and Continue) or,
  in the lab, in `STYLE_PICK.lab` for the next fight. `S.hooks.style(K, k, was)`. The AI never switches.
- The meter (`f.meter = {k, n, t}`): the style's own, 0 to its cap by level (`meterMax`); `meterOf`, `meterN`, `meterSet`, `meterAdd`,
  `meterClear`, each change told to `S.hooks.meter(f, k, n, was, why)`; its style's own module fills it. Out of its style (another
  weapon in his hand, the gilt gone out) it is gone, and every fight starts it empty.
- The motion: `f.animStyle` is the style's `motion` (a value set by hand still wins).
- The Wire drill (sk_wire.js, every number in WIRE): Noon Company's drill on the Confederacy's border wire in the 2270s; the arc-blade,
  two hands, the gilt; he comes back to it an Expert (13). Its count (the meter: 1 for a Novice, 2 Trained, 3 from Expert) moves at
  each blow's impact (a follow-up from an opening is a blow of its own): one more for a blow of his that lands or is met on a blade,
  when it is not the kind of his last; the same kind twice running, a blow that finds nothing, a blow that lands on him, a hold, a
  fall or a break ends it; each count is +1 to hit. Thrown whole: +1 on his Slashes and Overheads that land; carried through: his
  blows cost a tenth more tempo. On the line: Step back +1, Parry -1. Back on the line (Veteran, 9): a Step back that works adds
  one. The Long count (Expert, its signature): at a full count with 1 Aether, his next blow is the Long count (the technique's name
  in the dock; `T.longCount`): no cost to close in, spent as it is thrown (the Aether and the count; `S.hooks.wire('long', ...)`),
  2 harder when it lands and 2 more pips of balance knocked; at Master (17) the count runs on from 1. Mastered: Step back +1 in any
  style. Its motion (ANIM_STYLE.wire, from the Motion Styles Test): the blade out level on the line, the feet wide and low, the free
  hand back; a bigger windup, the follow-through carried further, the finish held; in Unbound and Close the stance keeps its hands
  and the drill its feet and free hand. On auto he keeps the drill: the blow he threw last is the one he least wants next.
- The Sareth cut (sk_styles.js): his own; the arc-blade or a sword, two hands; the tactical motion; Master (17); no meter or ranks
  yet. Act I's open question (uiwork/act1/doc.md) is settled as data: with the scrap arm (`f.scrapArm`, not built yet) it works,
  badly (-2 to hit, -1 DEF: SARETH.scrap); `scrap: 'locked'` would keep it shut until the joining.
- Short Hand is in the registry too (sk_short.js: its lessons, `known` once taught); its rules are sk_short.js's own, as before.
- The Order drill (sk_order.js, every number in ORDER_DRILL; since V95): the guards' baton course, the Eclipsera Constabulary's
  public-order course cut to forty hours and sold to the city's security firms, with Levy basic's hand-to-hand; generic, not elite:
  formally trained civilians. `enemy: true`. The lobby's three guards fight in it once their guns run dry (sk_story.js: the batons
  come out in the intro and in its skip). The baton (WEAPONS.baton): one hand, blunt (a man it puts down is knocked out), a weapon in
  its own right (`realWeapon`; LOOT_RANK 2); its blows named for what they are (BATON_T: the Baton strike, the Baton jab, the High
  strike, the Leg strike). Cover, its meter (1 for a Novice, 2 from Trained): the partners in the drill (his side, on their feet)
  within their reach + 40 of the man he is on and within 60 of his lane, each +1 to hit (`orderCover(f, D)`, as the blow is
  thrown; his plate follows a fifth of a second behind). To the limbs: his Baton strikes and Leg strikes that land do 1 less and
  knock a pip more; the High strike -1 to hit. Its answers: Parry +1, Step back +1, Slip -1, Counter -1. Alone (the partners he had
  this fight all down; a man who never had one is not): -1 to hit, his Parry and Step back plain, and on auto a Withdraw now and then.
  The baton push (Trained, its signature): his shove +2 and a pip more when it lands, both hands on the baton, upright (planShove's
  arm keys, `P.batonPush`). The arm bar (Veteran): his shove at a Committed man takes him down (unless the better man is outclassing
  him: `kdBlocked`). No mastery: the course stops at Veteran. On auto: the Baton strike and the Leg strike first, the jab, the High
  strike hardly ever, the push from Trained; a Parry or a Step back for an answer more often than not. `S.hooks.order('shove' |
  'down', {A, D})`. Its motion (ANIM_STYLE.order, all of it at any rank: the course drills the same motion into every man who sits
  it): upright and side-on, the baton at the shoulder pointing up and back, the free hand up in front (the fence), the feet set
  wider; every blow from the shoulder and straight back to it (follow .7, reach .55, recover .72, against a Novice's 1.15, 1.22 and
  1.2 in the regular motion). The page (sk_orderui.js): the baton drawn (the grip and its cap, two tubes, the tip), and the callouts
  "Get back!" (a shove of theirs that lands) and "Man down!" (from a partner when one falls).
- Stances and styles are two things: a stance is the arc-blade's form (Bound, Unbound, Close), a style how he fights with it. Any
  style goes with any stance.
- The page (sk_stylesui.js, sk_css_styles.css): the chip on the stance bar while he has two styles or more to fight in (the style,
  its meter's pips, "⇄" and the next; a tap or V takes the next, on his turn only); upright it is a row of its own over the stances
  (they keep their names whole), sideways and on the desktop beside them at their height. The meter on his plate beside the balance
  pips (`.fmeter`, kept on the row as `fr._fm`; since V95 on any man's plate with a meter, the guards' Cover; upright, a plate's dots
  and chevron move over by the meter's width, `--fmw`); the style's short name ahead of the weapon on his plate's line when it is not
  his own, and on any man's in an enemy style ("Order drill · Baton · Novice"); one log line when the others first fight in one
  ("Guard A, Guard B and Guard C fight in the Order drill", the doctrine: the names in one span, or the line's gap opens before each
  comma); a callout and a log line when he changes ("fights in Wire drill", the doctrine, +10 tempo); the meter's changes as notes
  ("Count 2, a new point"); the Long count's callout. The cards (`styleCardHtml`): the name and its corner (`styleNow`: rank and 'in
  use' or 'ready', 'Dark: ...', 'Locked: ...', 'Works badly: the scrap arm'), weapon, origin, doctrine, how it looks, the level line
  (in the lab the level alone), the meter, the moves by lesson or rank (the signature marked) and the mastery. The Pit's styles
  screen and its menu show all three; a Styles tab in the menu shows the ones he has in the lab and the prologue (the prologue's menu
  still opens on the codex; the tab, once chosen, holds while the menu is open: `STYUI.picked`). A dark or locked card shows what
  his level in it gives, dimmed.
- A new style: a `styleDef` with its weapons, origin and doctrine, its motion an ANIM_STYLE entry, its rules as entries, a meter
  filled by its own module if it has one (as sk_wire.js fills the count), and its checks in the styles suite; the cards, the chip,
  the growth and the record take it from the registry.
- Suites: `styles` (sk_styles_test.js: the registry and a malformed style; who fights in what and each lock; the switch; the look; the
  count at each impact; the Long count; the drill's rules and mastery; the AI; a night's XP, the pick through a stage and the record;
  the scrap arm; Short Hand; the Order drill: not his, the baton, its look and pace, Cover, alone, the limbs and the head, its
  answers, the push and the arm bar, a partner down, the AI, the lobby's guards) and `stylespage` (sk_styles_page.js: the chip, the
  switch by tap and V, the count on the plate and in the log, the Long count, the menu's tab and cards, the prologue, Continue, the
  lobby's guards in the drill (their line in the log, Guard C's plate, the batons drawn, nothing of it his, what they shout), Act I,
  and the chip and the plates at each screen). For a style's strips: `node uiwork/anim/moves.js` takes `prep`, a line of script on
  the stage before the blow ("A.style='wire'"); a shove's Timp is its contact.
- Suite: `beastpage` (sk_beast_page.js, since V115; about 3 s): the goblins' kinds (each inside its sizes, which temper may be
  which, a skulker the goblin there was, the drawing's unit the game's, the line's first two a runt and a brute, the lizard as
  he was); then in the lab's field with the smallest runt and the biggest brute of 6000 seeds and a middling skulker: the toss
  offered on each and its odds by weight, a throw that takes (up and over, down where it was aimed, hurt, whole), one that
  fails, out of reach, each of the two thrown into the other; the cut in half by a slash, a sweep and a blow from above on
  each (where it parts, the halves apart, each holding together, at rest on the floor); the gore off. With an outdir it
  leaves a still of each. Until it, nothing checked a goblin's toss or cut but the command list in `rules`.

**The blood as it is drawn (since V120; sk_goreui.js).** Asked for: "a pass improving the visual effects of the blood and gore, as
part of that make sure when someone is killed with a thrust the blade visibly goes inside / through them". The game's side is
untouched (sk_brawl.js `bleed`, `stain`, `addMark`; sk_fin.js the finishers, `impaleOn`, `makeStuck`, `sever`): the file reads
`S.blood`, `S.stains`, `D.impaled`, an item's `stuck`, `f.marks` and `f.severed` and writes none of them. It takes over the drawings
by name (`drawBlood`, `drawStains`, `drawWeapon`, `drawItem`, `drawMarks`, `drawStump`, and `FXL.fx` for the drops), and where
`GoreLook.ok()` is false the old drawing is back whole: no document, the classic look, or inside `GoreLook.plain(fn)`, which the
checks use to set the two side by side.
- What was wrong, as filmed at V119 (the tools: this section's last bullet). A fighter's weapon is drawn with him, and he is drawn
  nearer than the man he strikes, so a blade through a body was drawn over the body: in front of it, not in it. The drops were flat
  discs under the blow's flash, which hid the wound for the slow frames of a kill. A stain was a plain ellipse, a cut one bright
  line, the neck a bright disc. And under the painted cast a head cut off was not drawn at all: a beheading had no head in it.
- A blade in a body. `victimOf(f)`: whose `impaled.A` he is, once `impaleSolve` has set its `u0`; kept after the game frees the body
  for as long as the blade still crosses the trunk (`INB`: the body is freed while the blade is still on its way out, and the
  blade popped in front of it). `trunk(D)`: a capsule from the hips to a little past the chest, `KR` .6 of `torsoW` each side, in
  the drawer's own frame. `inBody`: the stretch of the weapon inside it. The weapon is drawn apart on a scratch canvas (`apart`:
  the same transform, the context's state carried in and back out), the capsule is cut out of it (`destination-out`), the stretch
  past the body is coated (`coat`, `source-atop`: on the weapon's own pixels only) and the result is set down where the weapon
  would have been. A weapon left in a body (`item`, the game's `stuck`) the same in the picture's frame. With the blood off the
  blade is still cut out and nothing is coated. How much of the point shows goes by how he hangs: the game holds him at .62 of the
  blade, and a body folded along a sword can keep its point in it; a spear's always comes out.
- The wounds (`wound`, `wounds`): where the blade went in and where it came out, kept on the body in the trunk's frame (`WND`, eight
  at most) and moved with the blade while he is on it (made at the first frame they sat off the blade: the body had not settled).
  Drawn with the marks: a slit, three runs down him, and in his own sprite a soak laid on him alone (`soaks`, `source-atop`: a
  cloud with no edge; with an edge it read as a badge). sk_lightui.js marks a fighter's sprite `ownFigure` for this; drawn
  straight into a picture the wound is the slit and one run.
- A wet blade (`WET`: nine seconds from an edged blow that landed, heard on the `rip` hook and passed on as it came): patches on
  the steel with steel between them, drops flung off the point while the swing goes on, then drips from the point (`drip`,
  `dripsNow`: the drawing's own, 56 at most, each leaving a small stain, `DSTAIN`; none where the arena scrolls).
- The drops: a bead with a tail along the path it has flown (the tail .011 to .031 s long and 8.5 at most: longer made needles),
  three tones, a haze for a burst's first tenth of a second, a wet light on the big ones. They are drawn after `FXL.fx`, over the
  flash.
- The stains (`blots`): six thrown blots and three pools, painted once for each setting from a seeded die of their own. A new one
  spreads to its size in a quarter second and throws up three beads (`BORN`). A pool (`grow`) is drawn half as wide again as the
  game's measure of it (at that measure the body lying on it hid it) with a wet light on it.
- The marks: a cut is a dark line with the blood's red down its middle and a run from its lower end, a bruise a dark bloom. The
  stump (`drawStump`, new in sk_ui.js: the three places that drew the neck's disc call it): the cut seen from the side, the collar
  soaked under it, the head's own cut, drops behind the head while it flies. sk_castui.js draws a severed head where it has flown,
  as Kael's look always did.
- One red for a wound (V121, `PAL.cut`: red's is the spatter colour, ink's a step lighter than its spatter, which is lost on a dark
  coat). Kael alone has tears in his clothes (sk_lookui.js `ripShape`: a hole showing the lining, the wound a lens inside it, the
  torn edge in the rim light; a cut on him is moved into the tear, `m.rip`), and everyone else's cuts are the marks above. The
  looks ask `woundInk()` (sk_ui.js) for the colour of the wound in a tear and at a torn limb's end, and this file answers with
  `PAL.cut`. Until V121 that was the game's mark colour, #d22a43, brighter than any blood drawn here, and V120's cut had a 1.9
  thread of the light tone down it: on a dark coat it read as a pink bar (195,61,83 on screen; 155,25,46 now). V120's report
  called both "the tears that cuts leave in clothes" and said they had been left alone: the bar on a foe was V120's own mark.
  A cut on a foe and on Kael can be filmed close with the scenarios `cut` and
  `'{"hero":"sword","foe":"sword","kind":"slash","rev":1,"hp":99}'` (uiwork/gore/kill.js takes a scenario as JSON).
  Checked at V121's publishing (Nov 15): lookpage's tears still show their wounds (the seven read 141 to 169 in red, where the
  check asks for more than 140; a darker red than this would fail it); the look review clean (15.9 min); `test.py full` passed
  (13.9 min, the timing checks with it); GitHub's run of the candidate passed 32 of 33, lookpage failing there on the fall as
  before; `--status` clean; the page as published filmed through a thrust kill with no error.
- Kept: what each old drawing left set on the context (`GoreLook.left`: the new ones draw inside save and restore and then set the
  same things under the same conditions; see the pitfalls). No die is rolled: what varies comes from a drop's size, a stain's
  turn, a count by the game's clock. `S.gore` 'off' draws no blood, 'ink' has its own colours (`PAL`).
- Suite: `gorepage` (sk_gore_page.js, about 30 s): each drawing on a clear sheet of the world's size, beside the old one. A
  spear's thrust that kills (nothing of the blade drawn inside him where the old drawing drew it, the point out his back and red,
  the blade cut out with the blood off too, the two wounds kept, the blade wet when pulled out and dry ten seconds on); the stains,
  the drops and a body's marks red, violet in ink and absent with the blood off, each leaving the context as the old one did; a
  cut no brighter than the blood that flies, and `woundInk()` that red; a sword left in him; the stump and the drops behind the
  head.
- Filming a kill (kept in uiwork/gore/): `node uiwork/gore/kill.js <outdir> <scenario> <secs> <every> [run=js]` sets a lab fight in
  the street, forces the blow (thrust, spear, dagger, behead, cutdown, cleave, throat, cut, foethrust) and writes a frame every
  `every` sim frames (`DSF`, `CLIP`, `PAGE` in the environment; `PAGE` a kept build for the "before"); `sheet.py` lays frames out.
  Keep `N` at 1 (two foes stop at an opening's prompt) and the frames few at `DSF` 2 (a second and a half each).
- What it costs (`node uiwork/gore/cost.js`, alone: each drawing beside the old one on a sheet at three times the world's scale,
  this machine's software canvas, ms a frame): a weapon in a body .77 for .46; a wet weapon 1.03 for .60 (it is drawn apart for
  the nine seconds; a spear, the longest); 28 drops .36 for .08 and a burst of 120 .91 for .40; the marks with two wounds .03; a
  floor at the game's cap of 360 stains 3.4 for 1.5 (each blot is kept mirrored and at three eighths the size, so no stain needs
  a transform or a big picture drawn small; a blot still covers about five times the pixels the ellipse did). The perf suite
  times none of this, and no phone's frame time has been read.
- The widths are the drawing guide's: a cut is a 3.1 line with a 1.9 middle and a 1.9 run (a line on a fighter lands on a phone at
  about .83 of its width, and the first look review failed three of this file's strokes at .68 to .88 units). The light on a
  pool's far edge is a filled sliver, not a stroke: a pool is drawn at many sizes.
  Checked at its publishing (Nov 15): the look review clean on its second run (19.5 min; the first failed on those three strokes
  and nothing else); `test.py full` with the twenty page suites run here, all passing (20.4 min; 13 passes standing), and
  then the timing checks, on which that run ended failed: the arc-blade's check at game size read .205 for a limit of .2, and
  .131 when the timing checks were run again alone a minute later, which passed (Publishing has this check's two readings); GitHub's own run of the candidate passed 32 of 33, lookpage failing there on
  the fall as at V118 and V119, the new gorepage passing in its Chromium; `--status` clean; the page as published filmed through
  a thrust kill with no error. Filmed and read frame by frame on the way: the thrust with sword, spear and dagger, a sword left
  in the body, the beheading, the cut-down, the cleave, the throat cut, an ordinary cut, Kael run through, ink, the blood off, the
  plain page without the Phaser view. Not looked at: wide screens, a goblin on a blade, the story's own kills, a phone.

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

**The feel of a fight (V124).** Asked for after an analysis of the fighting (Dec 21 and 22), a step at a time: "do the camera, flash,
uninterrupted Flow and no-repeat rule", "Do special kills next", "Unlock what exists and add two person kills". Each was tried on a page
of its own (spike/feel), and then moved in. The game's part is sk_feel.js (`FEEL`; it loads after every other game file), what is
seen sk_feelui.js and sk_css_feel.css.
- No flourish twice running (`FEEL.fresh`): one waits for two other blows, and a Moonwheel, a reap and a Whirlwind count as one kind (a
  Whirlwind itself is never held back, it takes two men). Held back, the blow is the plain one, without the flourish's numbers: a
  change to the rules, made by wrapping `flourish`. A plain variant never comes twice running where it has another.
- Every blow its versions (`FEEL.moves`): `variantOK` lets only the plain blows into `ATTACK.variant`, so half of Ilyas's blows had
  one shape each. `VERS` gives each technique a list by its key (58 versions of 17 blows). A version takes one of the game's
  variants, where one suits it, and lays changes over the plan's keys (`layer`), and the blow lands inside its plan's moment. The
  one longest unseen comes next. A body off the floor (`lift` over 2) has its legs tucked by the game, so a version in the air has to
  differ above the waist.
- The special kills (`FEEL.kills`, `KILLS`, 22): a killing blow of his acted out by both men, handed over by `planAttack` in place of the
  usual plan once the hit, the damage and the dice are settled. The chain, a turned back, a wall, a table and Close give theirs at
  any count (`ctx`); then the Flow count does (x2, x3, x5; the last man standing counts as x3). The game's own kill stays where two go
  down in one blow, for a throw, a kick or a bolt, across a table, and where a scene has taken the finisher away (`fin:null`). New
  for the rules: where the two end up, and that a man kicked into a table or a chair breaks it.
- What all three remember is the fight's own, emptied as it starts, and each kill's leaning is drawn from the fight's seed beside its
  dice: the same seed and the same commands are the same fight still (the dice suite).
- The camera (`FEEL.cam`), the burst behind the man struck (`FEEL.flash`) and Flow as chips with the next blow picked ahead
  (`FEEL.flow`) are on where Flow's parts are (`FLOW.on`): the published page, and not test_page.html. The camera and Flow have a row
  each in the Options panel (`FLOW.cam`, `FLOW.link`). The burst's place in the draw list goes by the man it is on (`behindOf`).
- With all six off a fight is V123's to the step (five stages compared with V123's build).
Suites: `feel` (sk_feel_test.js, logic) and `feelpage` (sk_feel_page.js, a phone). Checked here on Dec 23, before it was published that day: 37 of 38
suites passing and the look review clean (37.7 min). `bootpage` ran out of its 30 s to open the page beside another suite, twice, and
passed alone. The timing checks miss four limits on that day's machine, and V123's build, timed by turns beside it, misses the same
four by about as much. `lookpage` missed the eye's light once (the count that sits at its limit, below) and passed the next run. Not
seen: a real phone. `python3 spike/feel/build_feel.py` makes the watch page:
the published page with a switch for each part and a list that shows any kill or version by itself.

## Rules
1. **The drawing never changes the game.** render() and everything it calls may not change anything the game or the page reads. Work
   that must happen every frame goes in `V11UI.tick`. Game-time code in UI files (hooks the game calls, like the suit-tear hook
   `S.hooks.rip`) must not decide anything from drawing caches (`f._coat`, `f._turn`, sprites): those exist only once a figure has
   been drawn. The drawfree suite proves it: the prologue, seven fights and the restaurant's four-room run drawn one frame in eight
   and never drawn must come out the same. The page suites rely on it to skip drawing.
2. **Two sets of dice.** The game's dice are one seeded stream (since V122): `simRand()` (sk_core.js, `SimDice`) for the physics
   and the scenes, and `S.rng`, the rules' handle, which is `simRand` unless a check set it. No `Math.random` in a game file
   (check.py enforces it; SimDice's own lines aside): until V122 the physics called it 154 times in 15 files, so no fight could be
   had again. A fight takes its seed as it is set up (`initDuel`: `S.seed`, from `S.seedNext` once, `S.seedFixed` for the visit, or
   fresh). Where `Math.random` is not the browser's own, a check has seeded it, and `simRand()` asks it: the checks seed as they
   always did (`Math.random=...;S.rng=Math.random;`) and every seeded fight they play is the fight it was (uiwork/engine/ab.js:
   1,440 frames the same as V121's). `SimDice.own=true` holds the game to its own stream whatever `Math.random` is; `SimDice.sub`
   lends a stream for one job (`restPieces`, sk_breach.js, which used to swap `Math.random` itself). The UI's are
   `uiRand()` (sk_envui.js, its own seeded generator). No Math.random in a UI file (check.py enforces it), except the bench's "new body" seed line.
   The animation's choices (a blow's variant, a combo, the way a blow is taken) use neither: `animDice` (sk_anim.js) draws them from the
   seed the blow was thrown with, so they change nothing the rules read.
3. Respect `reduceMotion` (shake, flashes, camera punches) and `S.gore` ('off' | 'ink' | 'red').
4. Phones first: paint still things once; no per-frame gradients in loops, no shadowBlur, no big particle counts. sk_perf_page.js
   holds the costs (Kael under 1.5 ms, each cast figure under 1.2, each weapon under .3, the arc-blade's limits).
5. Player-facing text: declarative, matter-of-fact, short, no em dashes. Names come from the Veil synopsis (see "Names"), and are fictional.
6. **A change to the rules is an entry in the rules list.** A feature that changes a roll, a cost, the balance a move takes, the most
   balance a man has, a blow's damage or whether a command is allowed adds an entry to `RULES` (sk_rules.js, "The rules"); it does not
   wrap computeMods, the other rolls' modifiers, actionCost, approachCost, footDelta, footMaxOf, resolveAttack's damage or cmdValid.

## Writing checks
- Page suites step the real page with a fake clock: `window.step(k)` runs k frames and draws **one in eight** by default
  (`window.__drawEvery`; the arc-blade and light suites, which only look at the picture, draw every frame). A check that counts draw
  calls, reads pixels, or looks at drawing state (Kael's coat moves only when he is drawn) must draw every frame:
  `drawAll(()=>{...; step(n); ...})` or `step(n,{every:1})`, and call `render()` once before reading pixels. sk_dom.js draws one
  frame in eight on its stub canvas. `SK_DRAW_EVERY=1 node sk_cast_page.js` runs a suite drawing every frame.
- Read pictures at a pose you set (`put()` the fighters, step, then read), not wherever a seeded fight happens to leave them: a
  change to the dice moves every fight.
- Time an event by what the game records for it, not by the frame a check first sees it in: `S.t` at a frame's end is a sim step
  or two past an event that fell mid-frame, and where in its frame an event falls moves with everything run before it (V89's fights
  moved the fall's first blow off a frame's last step, and the wake check, which compared the two, failed; it now reads the blow's
  own time from pitImpact). And force every answer a forced outcome depends on: `FORCE=['block']` can come as a counter, whose
  opening has no bind (`REACTS=['parry']` too).
- Timing belongs in sk_perf_page.js only (it draws every frame and runs alone at the end of a full run).
- A new suite: add it to SUITES in test.py (command, kind, what it covers), to ORDER (longest first), and to COVERS for the source
  files it covers. A suite fails on a nonzero exit, a line starting `FAIL`, or a closing `errors N` / `problems [...]` that is not empty.
- `SK_TIMING=1 node sk_look_page.js` prints the seconds at each check. `python3 tools/cmp/run_pages.py 1|default <outdir>` runs
  the page suites drawing every frame or as set, timed, to compare the two.
- Node logic checks: `const core=require('./sk_src.js')(); eval(core+'...')` (see sk_v12test.js: FORCE dice, expect(), act()).
- If drawfree reports a difference, some drawing code changes the game. `node probes/lockstep.js` steps a drawn and an undrawn page
  side by side and names the first field where they part; `node probes/render_writes.js` lists what a call of render() changes
  (known drawing caches: `_turn`, `S._rf`, a result word's layout `nx`/`ny`/`w`/`wt`, `S.breach.fl0`, `S.finale.smear.a`; a popup that would rise
  under the top bar or a letterbox stops below it: `ny`, since V61). Move the write to
  `V11UI.tick`, or make the game-time code stop reading the cache.
- `DRAW_EVERY=1 node probes/draw_free.js` prints one way's lines (1 draws every frame, as the real page does); `PART=rooms` runs
  one part.

## Screenshots
Build a copy first (`python3 build.py --qa`) and point the tools at it with `PAGE=uiwork/qa_test.html` so checks can run meanwhile.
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
  the 13 mixed ones again at V90: judge a place again when it changes), into index.html and img/ (each frame's phone still at 618 by 1071, a small one, its wide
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

**The visual director (since Nov 2).** The look kept consistent by design rather than by memory, in four phases: (1) the audit,
done: the Noir Gilt Audit (https://claude.ai/artifact/AmXd4JN8ZqZQ4SbNq6Ae9a) has every place's frames with a verdict (9 hold, 12
mixed, 6 fall off of 27 views) and notes, the problems that run across places (an upright phone sees past what 19 of 27 views
paint; the camera's finish lives only in the fall; light drawn as hard wedges and slabs; the Pit by day has no light; Ilyas lost on
dark ground; the fight's words in four styles; the underground without its lights; no colour script; the crowded fights cost up to
47 ms here), the colour script as it stands, and the eight decisions phase 2 was written from; (2) the style guide, approved by
the user on Nov 2: the Noir Gilt Style Guide (https://claude.ai/artifact/Lue47W1ygrJFpaUjErsuXM), whose standing rules follow, with
its companion the Noir Gilt Drawing Guide (https://claude.ai/artifact/PN2fZLGXe4kfyxitjDYejm: detail by depth, the phone's scale,
the four worlds' shapes, how an object is built, materials, repetition, people and signs, the faults the audit found), approved
Nov 2 too, its rules after the look's; and the Noir Gilt Remediation List (https://claude.ai/artifact/XuHtYYHCfBNG47sQBAS7mR), every
instance in V73 that breaks the two guides (133, in phase 3's order, each with a fixed ID such as P1 or L3 and a status to keep up
as the work lands); (3) the look held in one place in the code, in the style guide's order (the push-in, the look as data, one soft
light, the rim from the key, cheaper crowds, the shared finish, the words, the colour script), working down the list; (4) a
reviewer, checks and a lookbook. Phase 3 began with V74 (Nov 2): the push-in (P1 to P4) and the ground in front of every fight
(the action's part of P5 to P29); V75 (Nov 3, asked for) drew Lamplight Street to the size of the people on it and moved the
Qadir fight onto the bistro's flags; V76 (Nov 3) finished the push-in's rows (P5 to P29): the scenes framed closer on an upright phone where a place stops at its ceiling (`camCutFit`), the Sump's ceilings drawn, the lobby's and the office's coffers going on up (`upTile`), the lobby's marble and the chase's pavement run on toward us (`below`, the front band), the tunnel's vault, the night skies lifted to a deep blue at their tops (`sceneNightLift`); V77 (Nov 3) made light one soft piece (L1 to L20: `EnvLook.softCone` and `softSpill`, below); V78 (Nov 3) gave the figures' rim each place's key light and lit the ground behind every fight (M1 to M22: `FigKit.useKey`, each place's `set`, below); V79 (Nov 3) made the crowded fights cheaper and gave every place the finish (C1 to C5, F1, F2: `EnvLook.finish`, below); V80 (Nov 3) set the fight's words in one style, two at most (W1 to W15: `fightWords`, `logNote`, below); V81 (Nov 4) wrote the colour script (K1 to K9: the office and the lobby lit gold, the Pit's hay and lamplight kept off it, the roof's gold draining with the round, the Pit's sun, ivory cloths in the dining room; `pitKit.sun`, `sunlight`, the roof's `GILT`, below); V82 (Nov 4) drew the places' faults (D1 to D25: the sundown's cirrus and dust, the avenue's speed, the checkpoint's firelight, a blow's flash, the station's crystals, clean trails, the roof's cloud, the hay's straw, the back room's lamp, the Pit's wall, floors and skies, `pitKit.mottle`, below); V83 (Nov 4) set the fine marks (T1 to T6: the places' thin lines brought to the drawing guide's widths from where they land, `uiwork/look/lines.js`; the world's signs in Alegreya SC, 12 units where they are read, the checkpoint's message board in hand-drawn lamps, below) and, asked for, brought the bistro's dining room to life behind its windows in the Qadir fight and made the ride out of the field fast. The remediation list is done; V84 (Nov 4, asked for) gave the fighters the same line pass (Ilyas, the weapons, the guns, the beasts and the figure kit's folds, below); V85 (Nov 4, asked for) drew the bistro's diners as the game's people, made the avenue three blocks in a seeded order, dashed him to the bike and to the grenade, walled the checkpoint's carrier and shouldered his rifle (above); V86 (Nov 4, asked for) nested the rifle's butt into the pocket of his shoulder and V87 (asked for) lifted his head back up behind the sight (above); V88 (Nov 4, asked for) began phase 4 with the reviewer (`python3 test.py look`, below) and put right what its first run failed, and the lookbook (Nov 4, asked for: the Noir Gilt Lookbook, https://claude.ai/artifact/UGQyH4NAZm5wik41FkMVqs) finished it: every place beside the frame of its kind, with the review's numbers and a verdict by eye, 15 hold, 13 mixed and none falls off of 28 views (9, 12 and 6 of 27 at the audit). V89 (Nov 4, asked for: the arc-blade knocked out of his hand too much, and rarely a reason to change stance) gave him his grip (a disarm takes the arc-blade only on a crushing roll) and men who read his stance (a Veteran throws what it gives way to; Bound's overhead and Close's point -2): matching the bar now wins the lab's auto fights 91% to Bound's 83%, and he loses the blade in one fight in fifty. V90 (Nov 5, asked for: fix the lookbook's mixed places) put the 13 mixed views right, each by what its note found (the mixed places, below): cloud over the night skies, warm light beside the cold fights, the tunnel's lamps lighting its vault, the Pit's walls in the sun, the morning's warmth, the day through the back room's boards, rain on the Sump's roof; judged again, the lookbook has 28 hold, none mixed and none falling off of 28 views (15, 13 and 0 at V88).

**The look's rules (the style guide, approved Nov 2).** Visual work follows them; the guide has the reasons and the numbers' sources.
1. An upright phone: push in. On the player's turn the moves cover the band under the floor; when they drop for the action the
   camera eases in until the place fills the screen (about 404 units across on a 412x714 phone, y -90 to 610), stopping where
   everyone in the fight still fits. The black under the world's foot (y 500, solid by 540) moves down, and a place paints more
   ground wherever a wide fight still shows black: the audit's `empty` 5% or less in the action. Story beats frame the same way
   between the bars; reduced motion cuts instead of gliding; a wide screen is unchanged.
2. The frames to match: the fall for set pieces, the lobby for rooms (the underground's too), Lamplight Street in the rain for the
   city at night, the stairs at dusk for the Pit, its rooms too. The road at sundown is a set piece.
3. Colour by meaning: gold #e2b65a (HUD #e9c46e) is the gilt and the family's money, cyan #7ff3e3 elven light, sodium orange
   (#ffb25e, #ff8a3c) the city and the poor, white #f2ece0 the man in white alone. The roof's betrayal drains the gold; the Pit has
   none but what fell with him (his arm on the spike, his cut suit's trim); the joining brings it back. Checked with
   `uiwork/look/hues.py`: gold under 1% of Act I's lit picture, and at least as much gold as sodium in the family's rooms.
4. The Pit by day: a pale warm sun (about #ffd6a0, never gilt) low over the quarry's rim, soft shafts down the terraces, cool slate
   shadows under the walkways; its saturation aims near .3.
5. Light is soft: its sides feather across at least a quarter of its width at the foot, it fades with distance, and one shared
   piece in env_look.js draws it, replacing `beam()`, the helicopter's own `beam()`, `glowSprites()` and `liftSpill()`. Hard
   geometry stays in the gilt ornament.
6. The finish (glow, darkened edges, grain) in every place from one shared pass. Glow: the fall's .34 to .6 for set pieces, .3 for
   rooms and the city, .2 for the underground and the Pit; edges .3 to .62, .5 and .62; grain on screens 640 points and up. Lite
   keeps only the edges, Off none. The pass costs no more than the fall's (6.7 ms at Full, 2.0 at Lite at 412x714), and no place's
   frame costs more than the fall's in the same audit run (38 ms on Nov 2); the deep station, the kitchen and the dining room come
   down 10 to 15 ms first.
7. The fight's words: at most two over the fighters (the move's name and its result), both Alegreya SC in cream #f3ead6; one result
   word, the biggest (Broken, Disarmed, Guard broken, Tripped or Knocked down, Critical, damage, Blocked); routine states (off
   balance, committed, rises, down, braces) go to the poses, the footing ring and the log. The enemies' intent boxes on your turn stay.
8. Darkness: the figures' rim (FigKit) takes each place's key light, its direction and colour, and brightens on ground under .2; the
   ground behind the fight band never measures under .2 and aims for .28; the audit fails any frame where under two thirds of
   Ilyas's outline reads, measured with the footing rings and head bars hidden.
9. (Proposed Nov 9, not yet approved or measured by the review.) Told apart in black: every named figure can be named from his
   outline alone, filled black, at the sizes an upright phone draws him. `node uiwork/look/lineup.js` makes the sheet and says how
   alike each two are. Judged by eye, the numbers a guide: on Nov 9, a stand of his own for each brought the named pairs' mean
   from .68 to .53 and the closest pair from .87 to .82; their builds showing and a shape of his own for each, to .51 and .78.
   Their fighting guards are still one shape. On Nov 10 the crews got wider sizes and types (the same eleven men: mean .58 to
   .56, the closest two .85 to .81; the three policemen .77 to .85 before and .70 to .81 after, the lobby's three guards .78 to
   .85 and .62 to .77: one stand and one uniform still hold a crew close) and the goblins three kinds (the same seven, in their
   guard: mean .69 to .47, the closest two .82 to .75).
10. (Added Nov 14, asked for, from the yard's work for V117 and V118; judged from stills, not measured by the review.) Walking
   about: a place walked about names its shots (the yard's `YARD_SHOTS`, each with a width for an upright phone, a wide screen and
   a phone on its side); a line cuts to its speaker, and a thing named in a line is shown as it is named; the walk is framed 440
   units across on an upright phone with the place's foot at the screen's foot (`band` low); and his hand meets what he uses: he
   stoops for what he takes, stands at the grip the painter's number gives, is refused at the thing he cannot use, walks round each
   thing's real box (`YARD_BLOCKS`) and stands on no one's mark. Reduced motion cuts. A shot comes no closer than the place is
   painted (the drawing's rule 13: 343 units across on a phone; the yard's close shots are closer today).
11. (Added Nov 14, the same way.) Lamps: each shows its source, a glow close round it and a pool on the ground before it (.36 to .5
   as deep as wide; the yard's reaches 44 to 170 units and strengths .09 to .34 are the style guide's table), in sodium's hues and
   never gold's; what is lit from within (an open door, a window) takes no lamp; none is lit by day, the pools are at half at dusk
   and full at night; a lamp flickers by a tenth and a fire by a quarter, from the clock. One list for a place is the aim: the yard
   still keeps its pools (`lightPass`), its glows (`live`) and the layers test's `lampsAt` apart.
12. (Added Nov 14: the layers test's settings; in the game's page since V118, with a switch.) In layers: sharp within 30 units of his depth, softness to seven
   tenths over 480, blurs of 1.2 and 3 points (`LayerTest` f0, f1, fMax, blur1, blur2); a piece or a man far off as soft as the
   floor at its foot, every man sharp in a fight, the marks and the words always; the far side slides (a fifth of the pan) and
   the floor never; under Phaser's lights the place is painted without its lamp pools, a surface takes a lamp by how it faces and a
   piece by its outline, ten lights at most; reduced motion stills the bands and the flicker. spike/layers/README.md has the
   findings behind each number. In a fight (since V118) the wall behind it is the set and stays as sharp as the floor at its
   foot; only what rises beyond it goes soft, to half the full softness (`PLACES` room, cap). A place that lists no lamps has them
   read off its picture, four at most, at a fifth of a lamp's strength, on the people alone, and none by day or at sundown. A scene
   that is all fire stays flat.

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
   Alegreya SC or hand-drawn, never the HUD's Barlow; props tell the place's story or serve the fight.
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

**The look review (since V88, phase 4).** `python3 test.py look` holds every place to the two guides' measured rules, frame by
frame, on an upright phone and a wide screen (uiwork/look/review.py, under Screenshots), and a frame that breaks one fails. A fail
is put right, or judged and kept with its reason: a frame or a place in uiwork/look/kept.json, a thin line in kept_lines.json.
Its first run failed the station's and the tunnel's flat black (6 to 8% where the finish's dark foot met their darkest ground),
a flat patch under the stairs' ledge and Ilyas's outline in the yard at night on a wide screen (.64), all put right in V88: the
platform's face and the siding's bed lighter and the near bed's fall-off eased (1 to 2% now), the tunnel's vault less sooted and
the bed under the car drawn in its shadow (4%), ledgers across the timbers under the stairs' ledge, and his scarf given edges, the
side toward the key light caught in it and the other in its own shade (.70; the yard's night light lifts the ground off its pools a
little more too, `base` .36). It failed the deep station's cost as well, read then against the fall's middle frame; the cost is read
against the fall's dearest frame, as the audit of Nov 2 and V79 read it, and by turns the deep station's fight runs 94 to 104% of
that, its lizard alone about 9 ms of the frame (his sprite is a third of the screen). The new lines since V84 were brought to the
drawing guide's width (the avenue's new fronts, the diners' glasses), and the bistro's diners are drawn at the cast kit's least
detail (`o.lod`: their sprite shows at under a pixel a unit of the figure, so a face's fine lines landed under half a unit of the
world). Kept: the three title cards' black, the dream's open sky and the sundown's late one, the repeats of the gilt, the
underground, the dining room's ceiling beams, the tower's windows and Lamplight Street's arches and lamps, and the 251 thin lines
judged in V83 and V84. A change to the fights moves what the frames hold: V89's (men who read his stance) brought the chase's f8
and the kitchen's f5 to the push-in at its closest on a clash, and Ilyas into Unbound, none of it shot before. Nothing was drawn
differently, so they are kept, and the open ones say so ("open (V89)", with what is to do): the two frames' cost (119 and 116% of
the fall's dearest; the avenue's bands are 22 ms of the chase's 45 there, the light's sprites 16 of the kitchen's), the avenue's
29 lines at .7 of their width pushed in, and with their tiers the whip's 5 lines and the blade's 3 (the figure tier) and one
reflection's width (the caller's). A kept cost holds up to its max, as a flat patch does (since V89): those two to 130%, and the
deep station's f4 to 115%, at the line since V88 and 108% in one of V89's runs, when the fall's own dearest frame came in at 38.5 ms
against 42.4 in the run before (three timings a moment: the reference wanders as much as the frames). V90's places brought the old station into the line's f5 and so its lines into the review for the first time: brought to the drawing guide's widths, its platform's joints kept as fine texture. At f5's push-in the kitchen's course of green tiles repeats at the line (r .71 in one run), kept as machine-made. And the prologue's crowded fights cross the cost line and back from run to run, the fall's own dearest frame at 40 to 47 ms in V90's four timings: the chase's f8 110 to 139%, the dining room's f2 96 to 119% and f5 88 to 103%, the kitchen's f2 89 to 101%, the deep station's f4 up to 106%, none of them drawn differently (by turns against V89's build). They are kept to a max with those ranges: the chase's f8 to 145%, the dining room's f2 to 125%, the others to 115 or 120%. V93's levels change how the story's fights go (his health and his dice grow with him), and so what the frames hold, nothing drawn differently: the office's f4 on a phone has its coffered walnut ceiling in frame (a coffer every 124 units, kept as built, drawing rule 6), and 11 of the beasts' lines came into the phone's frames under their width (the goblins' ribs, the keys on their belts, their scars and hats, the bone and iron of the beasts' weapons), kept with the figure tier's reason. V101's Tower Road (two places' frames more: `highway` t4 on the ramp, f4 in the fight) draws the bikes and riders on its ramp smaller for their distance (`B.vk`), and their lines with them: 20 sites of the bike, the figure's rim, a weapon and a small blast's sparks came in under their widths there and are kept with that reason; the drop under its near parapet is the city far below, lit, so an upright phone's view past the parapet is not flat black (12% at the first try). In V105's and V106's reviews the fall's dearest frame read 34.8 to 51.9 ms from one run to the next, with nothing in it drawn differently, and each cheap reading put a few more of the frames near the line over it (the shaft's, the Lantern's, the line's, the cradle's duel): they are kept to a max that holds against the cheapest reading, each with its timings (kept.json); the black rows under the player's cards at the foot of two of V106's frames are kept too, as the player does not see them. Since Nov 8 each cost is the least of its timings, with a second look at a frame over the line (costs.js, under Screenshots): the fall's dearest frame read 34.6, 35.2 and 35.0 ms in the first three reviews so timed, and 11 of the frames kept for their cost came in under the line in the first (89 to 104% of it: the chase's f8, the deep station's f4, the dining room's f2 and f5, the cradle's x1.2, the kitchen's f2 and f5, the Lantern's x3.2, the line's o14, the shaft's t2.2 and the fireball's x1.2). Their keeps stand for now, named as no longer needed in each review's notes, until more reviews read the same; the eight still over it (the Lantern's x1.4 at 1.61 to 1.69, the line's o8 1.33 to 1.35 but 1.71 once, the fireball's x2.6, the Tower Road's t4 and f4, the line's c3.7, the cradle's f3 and the shaft's t3) are held to their maxes as before.

## Publishing
While a version's places are built, check them with `python3 test.py places` (the places with a frame the last review did not
shoot, or those named: since Nov 8), so that the look review finds nothing new at its end. Then, before publishing (since Nov 8):
push the working tree as a candidate (`python3 test.py github`: GitHub's checks run every suite but the timing checks on it, about
12 to 18 minutes), run `python3 test.py look` here meanwhile (alone: it times the drawing), then `python3 test.py full` (it takes
GitHub's passes where they rest on what is here, waiting for its run if it goes on, and runs here what they do not cover and the
timing checks alone), each running only what its last pass does not cover (since V99), and `python3 test.py --status` just before
publishing (it names every suite whose pass no longer stands, and why). A change after the push is pushed again (documents aside:
`full` waits for a run only while the working tree is the candidate's but for *.md and the workflows). Without GitHub (its API not
answering, or its run failed), `python3 test.py full --here` runs every suite here first (17 minutes when the page changed).
A version that changes the look republishes the
lookbook too: `python3 uiwork/look/lookbook.py` after the look review, its verdicts brought up to date in lookbook.json, then
test_out/lookbook's files (index.html and every img/ file) to https://claude.ai/artifact/UGQyH4NAZm5wik41FkMVqs with the artifacts
server's `publish_files` (slug dccdac2e-9c8b-4fce-913b-3e3954155312, its live version as `base_version`; a frame no longer shot
goes in `remove`). lookbook.py does not empty img/, so a frame an older build shot can still lie there: publish only the pictures of
the frames index.html names (V107 found platform_t8's three left from a build before). To send only what changed, compare each
picture's sha256 with the artifact's own list (`list_files`), not with the folder as the last build left it: at V118 one wide
picture (roof_t16_w) differed from the published one though the rebuild had left it as it was. index.html writes out 125 of the 273
file names (the page makes the rest from each frame's id), so the frames are what to count: every frame has three pictures
(`<frame>.jpg`, `_s.jpg`, `_w.jpg`).
Publish ragdoll-skirmish-lab.html with the Artifact tool to the same url (https://claude.ai/artifact/61wMNijJeCxJvsa3vWMbxJ) with a
short label "V125 ..." (V124 was the last published; count on from it). Since V116 that page is the game with the flow test's parts,
the skins and the Phaser view built in (build.py `game_page`: above, under the flow test); test_page.html is not. Since V122 its scripts stand in it as text behind a loading card and a loader runs them ("The engine's housekeeping": served, after the card is painted; opened as a file, at once): it is still one file, wrapped and published as before. (V115's work went onto main the night before it was
published, at the user's word, as a merge of its branch: the commit under V115's own.) Where the Artifact tool is not offered, the artifacts
server's `publish_files` publishes it (slug 289f303f-7e57-4646-ab76-3e919649925f, the live version as `base_version`): it wants a
whole document, so the page goes as index.html wrapped as the Artifact tool wraps it, `python3 tools/wrap_page.py <out.html>` (V88). The wrapped page is written under the home folder: `publish_files` does not take a file under /tmp (V119). The song and the recorded sounds are published beside the page
as the artifact's files: `files: {"music/lepers_ascent.mp3": "music/lepers_ascent.mp3", "sfx/swing_mid.mp3": "sfx/swing_mid.mp3",
...}`, every file in sfx/ under its own path (153; one publish takes up to 255 files), and every file in vo/ (since V98). An update
keeps the files it does not name, so pass them only when they change or when publishing to a new url (V68 sent the song, V69 the
sounds, V98 the voices). (At V56 the perf check "each elf or crew member under 1.2 ms" ran 1.13 to 1.39 ms here, the V55 look file the same or slower: this machine, not the code. At V71 it ran 1.14 to 1.27 ms, and V70's code 1.09 to 1.25 ms in the same hour, run by turns; at V72, 1.28 at the end of the full run. At V82, 1.17 to 1.32, and V81's build 1.24 to 1.33 by turns in the same hour. At V90 his suit cut to ribbons came in .80 ms over him plain in one full run, at the limit, with nothing of his drawing changed, and under it in the runs either side. At V91 each cast figure came in at 1.24 ms at the end of a full run and 1.22 alone, with no drawing changed; V90's build ran 1.22 and 1.13 by turns beside it, and then both 1.12 to 1.16. At V101 the arc-blade's "locked, under 0.2 ms at
game size" read .194 to .215 in six runs, alone or at the end of a full run, with sk_armsui.js unchanged; V100's build by turns beside
it read .127, .219 and .137. That check warms the painter with 20 calls and times the next 300 at 300 ms after the page loads: each
build then reads either about .13 or about .21, as the JIT has the painter ready in time or not, and beside V101's bigger page on
this machine's two cores the slow reading came more often. After 1500 warm-up calls both builds read .12 (medians .126 and .121, by
turns), and 4 s after load the two read the same: the timing, not the blade's cost. A later run alone read .123 and passed.) Never
delete the duplicate artifact
https://claude.ai/artifact/GFgjvMLi5jWg7TAKFgkqqm.
Then the version goes into the repository: commit the changed sources (`git add -A`; the message "V98: ..." and a line or two of what
changed) and push it (`git push origin main`). One commit per published version, named by its message. (Tags: the workspace's git
access refuses a tag push, so a version that wants a tag is tagged from GitHub's Releases page or from a clone with full access.)

## Reporting to the user
They read on a phone. Reports are declarative and matter-of-fact, short, with few em dashes. Say what changed for the player, what
was checked, and anything that did not work, plainly.

## Pitfalls met before
- `V11.exchangeEnd` fires once for a chain: a follow-up from an opening (a riposte, a Flow link) is a new exchange in `S.game.ex`, and
  only the last one finishes, so what each blow does goes at its impact (`applyImpact`, or `chainImpact`), not at the exchange's end
  (V94's count first missed the blows before a follow-up, and V93's style XP did). A check that forces a blow's roll forces it inside
  `resolveAttack` (as sk_styles_test.js's FORCE does): the answer and the read before it throw dice of their own first.
- ragdoll-skirmish-lab.html carries no charset (the publish wrapper adds one): opened as a file, its first load can read the page's
  "·" and "’" as Latin-1 ("Â·"), and later loads as UTF-8 (V92's first full run). A check that reads such text uses test_page.html,
  which declares it, and puts the title up itself (`storyMenu(true)`) where it needs the title.
- sk_dom.js runs the UI on a stub page whose elements have appendChild, insertBefore, prepend, querySelector and little else: a
  part of the UI that runs at load (V11UI.init) builds with those (V92's title parts first used insertAdjacentElement there). Its
  document has getElementById and createElement but no querySelector: reach a part by an element's querySelector (V93's drawer
  line first used document.querySelector), and nothing there has parentNode or classList.contains: a part kept on the page is kept
  on the element it hangs from (V94's count on his plate, `fr._fm`) and shown or hidden with `hidden`.
- Seed both of the game's dice handles in a check: `Math.random=...;S.rng=Math.random;`. The game keeps its own handle (S.rng, set
  at load); a check that only replaces Math.random is not reproducible (the finale suite was like that until Oct 20). (Since V122
  the physics asks `simRand()`, which asks a seeded `Math.random`: rule 2. A check that wants the game's own stream sets
  `SimDice.own=true` and `S.seedNext`, and sets `S.t` to the same reading before each fight: the simulation reads the clock.)
- sk_dom.js plays at random on purpose (a fuzz run): its counts differ every run. Only its errors and problem counters matter.
  An empty intents panel counts as a problem only while Kael lives and a foe stands (on Oct 21 it tripped once in an ally fight that
  ran out of time mid-exchange, most likely with Kael dead and Mara fighting on, where the panel is empty by design); each empty
  panel it meets is printed with the state, so a new trip can be read from test_out/dom.txt.
- A page check that reads Kael's picture after a scripted fight depends on which frames were drawn before it (his coat moves only
  when drawn, and earlier checks that play fights to the end shift the one-in-eight phase). Settle him with `drawAll(()=>step(n))`
  before reading pixels (the suit-tear check in sk_look_page.js broke this way when Flow changed how fights end).
- Game helpers that remember things can write game state from the drawing: divSide sets `f.dsd` when it has no answer yet. Code the
  drawing calls (sk_roomui.js asks roomMoves for its guides) reads without writing (`roomSide`).
- ESLint must run from this folder with `-c tools/eslint.config.mjs --no-config-lookup` (check.py does).
- `.frows` is a column in the base CSS: a row of plates needs `flex-direction:row`.
- Timing checks fail under load: never run sk_perf_page.js beside another suite. The crew figure's check sits close to its limit
  (1.16 ms against 1.2 on Oct 21; one full run read 1.201): a miss by a hundredth is noise, so run `python3 test.py perf` alone to
  confirm, then the full run again for the record. On the machine of the afternoon of Oct 21 it read 1.23 to 1.38 for the V45 and
  V46 builds alike (and once the weapon check missed too): a slower machine, not the change. To tell which, build the sources before
  the change (keep copies) and time both on the same machine. On Oct 28 (V70) the crew figure read 1.07 alone and 1.22 to 1.31 at the
  end of each full run, and the V69 build timed beside it read 1.14 to 1.28: the machine again (V70 was published on the 24 other
  suites and the timing checks passing alone).
- Under SK_TEST the effects never auto-drop; in a real browser a slow first second can move a device to Lite.
- A change to anyone's body moves every seeded fight, and so where the look review's fight frames catch him (V115: four frames
  that had passed for months measured something else). Run the look review before promising a version, and build the last
  version beside this one to tell a place's fault from a moved moment. The places' check judges a thin line by its median over
  the places it is given: over a few places it fails lines the whole review passes (a sprite drawn small there); go by the
  whole review for thin.
- Two of the look suite's pixel counts sit near their limits and move with the machine's load: the drained tattoos' cyan (the
  check wants under 15% of the lit count) and the eye's light at the end of the fall (over 15% of what it had). On Nov 5 the V92
  and V93 builds, whose lab layout, canvas and camera are the same, each missed one or the other in some runs (a full run, or the
  suite alone) and passed in others: rerun, and compare against the build before the change before suspecting it. At V94 the eye's
  count missed in two full runs of four (by a hair, then by a fifth) and passed alone on V94 and V93 alike; V94 was published on the
  look review, the other suites of those runs, and that suite and the timing checks passing alone. At V113 (the beasts, which that
  check never draws) the eye's count missed by a hair in three runs of five, here and on GitHub's runner ({"lit":3571,"dark":2226,
  "back":2393}: back over dark 167 against 202 wanted), and passed in the others, V111's build passing beside it in the same hour.
- The node checks have no Path2D or DOMMatrix: FXL and the scene painters stand down there (`SCENE_OK`).
- A scene's still layer (sceneLayer) covers RC: y -90 to 870 since V74 (the part below 610 kept only on an upright screen,
  `sceneLayerH`), painted for the push-in's closest view (`camCloseW`: 2.4 pixels a unit at the most, about twice V73's paint time
  and pixels on a phone). Each place's ground runs on to `EnvLook.FOOT` (depth `EnvLook.NEAR`), its darkening as it was down to the
  fight's front and held there beyond (`EnvLook.fallKeep`); a place that adds rows or marks in front keeps them on their own dice, so
  what was behind the fight is painted as before. The black starts where the layer was measured to stop painting (`sceneBandOf`,
  which also reads where its rows stop being flat black, `top` and `bot`; `camPaintFoot`; the old look keeps H+40). Above the
  layer `sceneDraw` stretches the layer's top row up (under a night sky, `SCENE_NIGHT`, with a field of faint stars laid over it;
  a night sky that went to black at the layer's top is lifted to a deep blue there when it is painted, `sceneNightLift`, since
  V76), or, for a place with `upTile`, draws that many units of the layer's top on up again and again, each a little darker (the
  lobby's coffers, rows of 66 jointed at y -90). A place with `below(c, x0, x1, y0, y1)` runs its floor on under the layer's foot
  and has no black there (the lobby's marble, since V76). The tunnel's vault goes on up over its wall in its live() (`vaultTile`,
  scrolled with the wall). Elsewhere a phone held upright, which sees far above the layer, shows bare stripes there unless the
  scene's live() draws that part. The fall's live
  picture runs from the camera's top to its foot, -110 to H+120 at the least (since V72, `EnvLook.S.fall.span`; before, the floors
  stopped at -110 and an upright phone showed a band of bare piers over them, and the night's top row of stars stretched into lines).
  Anything drawn in pieces there clips to that range (`junkWalls` does), or it pokes out above the far side's top edge.
- Light is one piece (since V77, the style guide's rule 5): `EnvLook.softSpr(col, spread, fall, lead)` makes a cone once for each colour, spread (its source's width over its foot's, in twentieths) and fall, row by row with a gradient across each (a canvas with no pixel access makes it too): a bell with a brighter core, its sides feathering from full to nothing between three and five quarters of the nominal half-width (a quarter of the width at the foot on each side), fading along with the distance. `EnvLook.softCone(c, x, y, w0, w1, h, col, a, ang, fall)` stamps it from a source (w0 and w1 are where it is half gone; ang is the turn from straight down), `softSpill(c, x, d, w0, w1, len, col, a, g, ang)` lays it in the ground plane, from a door out toward us by default (full at the sill). `beam()` is softCone; glowSprites().cone (the room lamps: the dining room, the kitchen, the lobby, the office) is the sprite itself, so the width it is stamped at is where the last of it goes; liftSpill (the kitchen's secret lift, the lobby's, the platform's) is two softSpills and the wall's halo; the checkpoint's floods and searchlights, the roof's crown beam and searchlights, the helicopter's searchlight, the train's and the bikes' headlamps, the street's window spills, the lobby's slot light and the sundown's shafts are the piece too, and the line of light under the executive's doors fades at its ends. The helicopter's open door is a light (FXL's lights, sk_storyui.js: the man in white lit warm) with its own spill across the pad (HeliLook.wash). The fall keeps its own per-pixel beams, the model the piece was made from.
- The rim and the darkness (since V78, the style guide's rule 8). Each place's `light(f)` gives its key light's colour (`col`) with
  where it is; `kaelLight` passes it on with `rk`, how much stronger the rim is on the ground there, and the figures' drawings
  (Ilyas's, the cast's, the beasts', his arm on the spike) start with `FigKit.useKey(o)`: every rim, lit plane, fold and edge of
  light takes the key's colour brought up to a rim's brightness (`FigKit.rimCol`; `rimOf` keeps its hue, the brightest channel
  full, then toward white until it is .72 light), and `FigKit.light` lays the rim on stronger and wider by `rimK` (1.8 times at a
  ground of .1 and under, nothing over .2). The ground behind a figure is read off the place's layer as it is painted (`sceneGrid`,
  a cell every 10 units; `sceneGround`), or given by a place whose ground is drawn as it moves (`ground`: the tunnel .26, the chase
  .28, the fall .24). The ground behind the fight band is lit to .2 and more, aiming at .28, by each place's `set` (an object, or a
  function of the hour: the yard, the stairs, the fall): {col, gain (colour-dodge: each surface so many times as light at full,
  black left black), soft (soft-light: the darks lifted most, the lights least), air (screen: the darks a touch), y: [y0, y1, y2, y3]
  (nothing at y0, full from y1 to y2, nothing at y3), base and pools ([x, half width, 0..1]: the yard's door and window at night)}.
  It is laid into the layer once as it is painted (`setDraw`): soft-light over the band costs a CPU canvas about 8 ms a frame, so
  only `setLive` places (the chase's street, the face in the fall) draw it each frame, at 5 to 10 ms there; the tunnel's (since
  V79) is laid into each made picture that goes by in its band, the wall, its passages, the old station and the far rail, as it is
  made (`lit` in env_tunnel.js), and into the layer for the deck: the band runs the same all along the line. The
  flatcar's deck is a lit grey plate and the station's bores carry the far lamp's light in their air, the two dark grounds the light
  cannot lift. The audit reads his outline on the frame drawn again without the footing rings, the head bars and the
  labels, once more without him and once without anyone (their shadows kept), so only what of him shows counts (`shown`) and only
  where it is against the ground (`alone`: Tamm holding him up is left out); an outline mostly hidden (under 24 points of it), or
  one with a blow's flash on him (`FXL.struck` over .25: struck white, an impact where he is) is not judged, and the run ends with
  `rule 8 fails`. The finish's grain (on a wide screen) is held still while he is measured, or the frames drawn again would differ
  by it everywhere; and every pixel is read (since V79: a sample of one in four moved with where his sprite's box starts, and two
  builds whose boxes differed by a pixel read up to a tenth apart on the same picture; the counts are kept in its quarters). Each
  shot writes `<id>_<moment>_hero.png`, the frame round him as he was measured; INJ=<file.js> runs a
  script in the page once it loads, to try a change before making it.
- The finish and the cheaper crowds (since V79, the style guide's rule 6). `EnvLook.finish(o)` (env_look.js) takes the frame as a
  camera takes it; `sceneFinish` (sk_scene_glue.js) runs it from drawFx (sk_ui.js) once the world and its sparks are down, before
  the fight's words, the head bars, the labels, the guides, the badges and the story's words and bars. o is {glow, streak,
  streakCol, edges, edgeCol}: a place's own `finish` (an object, or a function of the moment), else its world's (`SCENE_WORLD`,
  `SCENE_FINISH`: the city, the country round it and the rooms glow .3 with edges .5, the underground and the Pit .2 and .62, the
  road at sundown a set piece's .42 with warm streaks); the fall gives its own each frame from its `post()` (.6 at night to .34 in
  the dream, .48 in the Pit, a burst as he wakes; edges .5 to .3, .62 in the Pit). At Full the light is the frame at an eighth of
  its size multiplied by itself twice, with the moment's big glows and a crit's flash laid into it there (`FXL.glows()`; FXL then
  draws neither over the whole frame), brought up smoothly to half the size and laid over the frame doubled without smoothing; the
  edges are three bands painted once at half the size for each strength, colour and place of the bars, laid on without smoothing;
  the grain only on screens 640 points and up. Lite: the edges. Off: none. Where it draws, the wrap carries `data-fin="1"` and the
  page's own vignette (sk_css_light.css) stands down. Timed by turns with it and without on a phone here: 4 to 6.5 ms at Full (the
  fall 5.7, where its own pass was 6.7), under 1 at Lite. `EnvLook.finishLast` counts the passes and keeps the last strengths; the
  look suite checks the street and the yard at each setting.
  The crowds cost less by drawing less, not less of the look. Each figure's sprite box (`prepass`, sk_lightui.js) is its joints,
  scarf and tail with margins measured over long fights (a man 70 to the sides, 48 up and 28 down; a beast 44, 38 and 28), mirrored
  about his middle only while he turns round or spins (`mirrored`); before, every box was mirrored, a beast's reached 140 past its
  joints and a spin added its sweep. The wash of each ground's tint over every sprite went (the V78 rim carries the key); two or
  more lights on a man are drawn into a map a quarter of his sprite's size and laid over him once, without smoothing (the glows are
  soft); in a crowd (more than four men
  standing) each casts only the shadow of the lamp that lights him most; reflection bands fainter than .03 are left out; a goblin
  or the lizard keeps the game's own detail up to 3.4 pixels a unit (`LOD` in beasts.js, 1.9 before: the push-in's 2.3 drew them at
  a close view's cost); over a layer's top the sky is a fill of the top row's colours (`sceneTopFill`), and the night's stars are
  specks drawn only where the view needs them, not a pattern scaled over the sky; the tunnel's light on the fight goes into its
  made pictures (above). Against V78, timed by turns at 412x714 with the finish in every place now: the deep station's fight 54
  to 39 ms, the kitchen's 43 to 36, the dining room's 45 to 37, the lab's street 41 to 31, the checkpoint's 33 to 28, the train's
  33 to 25; the fall's two dearest frames 41 to 38 and 40 to 35 (its finish is cheaper too). The deep station is the one place
  near the fall's cost (39 against 38 by turns): its lizard alone draws in 5 to 6 ms.
- The fight's words (since V80, the style guide's rule 7). At most two over the fighters: the move's name (a callout, over the
  mover as it starts) and its result (a popup, over the one it lands on), both Alegreya SC in cream #f3ead6 with the dark stroke,
  the name 15 units and underlined in the mover's colour, the result 19 with the damage beside its word, both in the world's units
  as the fighters are and kept inside the view and under the top bar (`WORD`, `fightWords`, `drawCallouts`, `drawResult` in
  sk_ui.js; sk_finaleui.js and sk_roomui.js wrap drawCallouts). A new name replaces the last. The result is the newest move's
  biggest: each popup is kept as it was said (the checks read them), with its rank (`POP_RANK`, sk_core.js: a kill 10, Broken 9,
  Disarmed 8, Guard broken 7, a fall 6, Critical 5, anything else it did 4.5, plain damage 4, Blocked, Deflected or Countered 2, a
  miss 1), its damage, its fighter and its move (`g`: each exchange its own, and each stretch between them); a lesser one than the
  move has said goes when that one does, and the damage the move did to that man stands beside the word ("Knocked down 14"). A
  number's second line that is a result (Out, Knocked down, Swept, Critical, Dazed) is its word; any other second line goes to the
  log (`logNote`, `S.hooks.note`: a line in the exchange's entry, or an entry of its own), and so do the routine states, which get
  no word at all: Keeps his feet, Braced, Steps in, Glass underfoot, Spear set, Covered, Back up, Freed, Breaks free, Overdrive,
  Gilt edge, Whetted edge, Salve, Down on the steps, No free rise, Rises, Clear, Braces, Stuck, Dagger drawn, Overextended, Twists
  free, On the glass, Lamp out, The knife, Keeps his seat. Nothing is written at the feet: the footing ring (the balance bar, off
  balance and Broken pulsing on it), the guard's arc and the pose say how a man stands. The Flow count is the corner badge's alone.
  A table's, a wall's or a screen's result is said where it happened (`popAt`). The enemies' intent boxes on your turn stay as they
  were. The look suite checks it through a crowded fight in the dining room.
- The colour script (since V81, the style guide's rules 3 and 4). Gold is the gilt and the family's money: the office's and the
  lobby's lamps are lit gold (#e2b65a's hue, their light and glows turned from the amber they had: `glowSprites()` gives those two
  rooms gold sprites, `GLOW_AU` in sk_envui.js), the office's oak and burl and the lobby's onyx gilded to match, so gold at least
  matches sodium in both (at 412x714 the office 31 to 32% of its light gold to 24 to 27% sodium, the lobby 13 to 16% to 8%; V80's
  office was 63% sodium to 6% gold). The Pit has none: the landing's hay is straw (under .45 saturation in the gold hues, env_sumproof.js),
  and the yard's lamplight at night is the poor's orange, its door and window painted dark because the yard's set light (a dodge)
  lifts what is painted by its pools, and a bright orange lifted that way clips to yellow (gold in the yard at night 1.5% to .3%).
  The roof's betrayal drains the gold: paint() keeps each gold shape as it draws it (`GILT` in env_roof.js: the crown's blades and
  mullions, the coping, the stair head's trim, the pad's ring and H in the deck's plane, the edge's lip and the line by it), in
  four rings out from the crown, and live() lays a dark tarnish (multiply, #2a2e36) over each ring as hero().drain rises after the
  round (sk_story.js: 0 to 1 over 1.6 s), the crown's cyan left on the dead blades; the crown flares cyan as the round lands, read
  back from how far the drain has gone (nothing kept a frame), and the roof's `light(f)` turns the rim to the crown's cyan while it
  lasts. The helicopter keeps its trim (the family's). The camera eases after him as he backs to the edge (sk_story.js), so the
  gilt going dark on him is in the picture. The audit's roof has frames as the round lands (t32.9, at 32.1: the game slows there)
  and after the drain (t33.9, at 33.4): gold 2.8% of the light before it, .7% after. The Pit by day has a sun
  (`pitKit.sun()`: about #ffd6a0 low over the rim at the left; by morning #ffe2bf from the right, cooler; none at dusk or at night)
  and `pitKit.sunlight(c, P, x0, x1, y0, y1, o)` lays its light into a place's layer and the picture above it alike, from the rim
  (y -640) down: the side toward it warmer, soft shafts slanting down the terraces (softCone), the far side and the low air cooled
  toward slate. The day's palette has the sun's light on the tops of things, the high haze warm and the shadows and the low air
  slate; by morning the high haze peach where the sun reaches and the shade blue, the sun's wash laid round it (`SUN.morning.wash`,
  fading out before the yard's floor: laid in one veil over the shade's blue, the two made grey) and, through the mist, its side of
  the yard turned warm with its own values kept ('color'; since V90). The figures' rim comes from the sun by day and by
  morning (the yard, the stairs); the Shelf's stall lamps light their shelves (a cone down from each) and their counters' tops.
  Saturation at 412x714: the yard by day .31, the stairs .24 to .29, the Shelf .26 to .28, the mornings .18 to .19 (V89: .32, .27
  to .30, .26 to .28, .15 to .18; V80: .24, .18 to .23, .27, .09 to .10). The dining room's cloths and its tables' marble are ivory and lower (white 3.4% of the light to
  under 1%): white is the man in white's. The look suite checks the drain and the sun.
- The drawing, place by place (since V82, the remediation list's D rows; `faults.py` measures the flat patches and the repeats). The
  road at sundown has high cirrus combed across its sky (the flat patch there 14% of the picture to none early on, 5% as the light goes) and dust hanging in the low
  sun. The avenue shows its speed while the road goes by (`S.scrollV`): the far kerb's lamps drawn out behind them, the wet road's
  lights streaking past, the kerb and its bollards smeared by a faint second copy a little behind. Near the burning carrier the
  checkpoint's `light(f)` takes the fire's orange and its place for the officers' rims and planes, the nearer the more. A man
  struck is lit from where the blow landed (`hitFrom`, sk_lightui.js: the nearest of the moment's flashes), never filled white, and a
  big blow's flash over him is softer. The station's crystals burn cyan with a white heart in their gold cages, their light cyan
  and the brass gold, on the platform and in the deep station. A weapon's trail thins toward its tip as it ages and fades faster
  than it thins (`drawTrail`), so the old part of a swing goes instead of piling into a smear. A rack of cloud goes over the roof,
  its underside warm with the city (one sprite each, six of them). The landing's hay has a straw tile (`strawTile`) over each
  slice, the face toward us darker and each crest catching the hut's light. The back room's lamp pools on the floor and the cot.
  The Pit's wall: each row of shacks its own height (a quarter more or less), lean, value and how much it has given way, with bands
  of smoke and haze across it at their own heights (`shackRows`); its floors and its skies carry `pitKit.mottle(c, x0, y0, x1, y1, k,
  o)`, a soft tile laid on with 'overlay' (made once from EnvTex's noise), and the skies over the rim haze streaks by day, morning
  and dusk; the yard's floor more grit and, by day and by morning, the sun's long shadows across it. The Shelf's and the stairs'
  rail posts are set by hand (their spacing two fifths either way). Judged and kept: Lamplight Street's lamps keep their beat
  (machine-made, and `faults.py` finds no repeat there now), the dream's open sky stays clean (the one clean sky in the game), and
  the far city on the ledge no longer repeats. Already holding from earlier versions: the sundown's verge, the field's maize, the
  avenue's fronts, the tunnel's ribs and lamps, the platform's push-in, the lab's grounds (the hill's pools of light are wider).
- The mixed places (since V90, asked for: the lookbook's 13 mixed views put right), each by what its note found:
  - The Pit by day (the yard, the stairs, the Shelf): `shackRows` lights its rows by the sun by day and by morning, from dice of each
    row's own (`rl`, so the rows keep their shacks): seven shack fronts in ten catch it, the walkways' lit edge and the roofs' edges
    brighter and wider, a cool slate shade under each walkway (`ways`), fading with the haze; the kit's mottle lighter by day (.16
    under the layer, .2 over it). The Lane stair's prow (env_stairs.js `spikePaint`): its beds stronger, a sunlit band along its top
    and four dark cracks down it. The morning: above, under the colour script.
  - The back room: three seams in the back wall stand open (`SEAMS`, `seamLight`), a bright line of the day through each, the planks
    either side catching it, a faint sheet of it down through the dust and a sliver of it across the floorboards.
  - Off the Roof (env_sumproof.js): the sign's amber over the eaves along the whole front and raking the near tin (two more pools of
    it; the gutter's lit edge wider), the near edge's dark eased, and rain lying in three dents of the near tin (`pool`): dark water,
    the sky's sheen along its far side, the Pit's lights and the sign's amber in it as short smeared streaks, its wet rim.
  - The night skies: `EnvLook.nightDeck(c, x0, x1, y0, y1, o)` lays a deck of cloud masses (five to nine lobes each), silvered on the
    side toward the moon (`o.mx`, `o.my`), dark in the body and warm underneath toward the city (`o.cx`, `o.cr`); every lobe stays
    under the layer's top (`o.top`, else RC.y0 + 14: an upright phone stretches the layer's top rows up into streaks). Over the lab's
    field, hill, wall and ledge, the story's field and the roof.
  - Warm by the fight: in the story's field the driver's truck (env_crops.js `TRUCK`) faces the fight from the clearing's far side,
    its headlamps' beams across the ground (two softSpills and a softCone); in the lab, the plank fence's lantern pools on the ground
    under it (env_props.js) and the wall's gate fire runs down the wet setts of the road toward us (a softSpill).
  - The roof: the far city in the band an upright phone sees between the horizon and the parapet, each avenue a straight line of
    lamps out to the vanishing point, closing up and dimming as it goes, cross streets crowding toward the horizon, and the city's
    glow rising into the haze over it.
  - The line (env_tunnel.js): the old station every 8400 (it was 12600; every nine seconds or so at speed); a signal halfway between
    each two lamps (`SIG`, red, one in three green, a streak at speed); two heavy cables over the spring on hooks in the rings; a
    second lantern on the far rail (`LANTERNS`) and each lantern's warm pool on the wall it passes; and the lamps' light thrown up
    the wall into the vault, leaning as the vault does (`UP`, `upLight`: color-dodge toward the crystals' cyan, and a cool wash). That
    light is made into the wall's picture at every lamp and into the vault's first course (`l0`), and a dead lamp's is taken out
    again live by its inverse laid on with multiply (worked out on the sooted brick's value): drawn live it cost 3 to 8 ms a frame
    on a phone, made in it costs nothing, about 2 ms while a dead lamp is in view. The look suite holds it (the wall at the spring
    over every lit lamp half again as bright as over any dead one) and the morning's warm side (the red over the blue of the
    picture's right third against its left: -.06 and -.06 at V89, about .01 and -.08 now).
- The fine marks (since V83, the remediation list's T rows). The thin lines were measured where they land (`uiwork/look/lines.js`,
  above): each lineWidth assignment the places draw, its typical width in world units through the layer, sprites and baked bitmaps.
  Those whose typical width was half a unit or more were brought to the drawing guide's width (1.5; 1 for a highlight on a lit edge:
  a light colour or 'lighter'), their numbers scaled by what each needed (three times at the most), and a second pass took the ones
  left a little under; single hairlines under half a unit were doubled. At V83 922 of the places' 1146 assignments meet it (76 more
  are faint, 76 are hairlines, 72 texture or a caller's width; the figure tier's 201 aside). Kept as they are: faint lines (alpha under .2, tone rather
  than marks), runs of fine texture drawn in a loop (spokes, grilles, grain, mortar, stitching), widths that come in as a variable
  from the caller, and the figure tier (its own pass in V84, below). The kit's gilt
  vine and wrought scroll never go under 1. No frame's light moved more than .006 for it. World text is Alegreya SC: the checkpoint's
  POLICE markings and its tape; its message board's letters are drawn lamp by lamp on the board's own grid, five by seven and 12
  units tall (`boardFace`: CHECK POINT, then STOP and arrows); the platform's plaque; NO ENTRY on the sealed door at 12, the station's
  direction boards at 12. Signs that are read are 12 units: the Shelf's stall names and THE FLOOR (a second line at 8), the
  stair-streets' way boards and stands (the price as well), FISH, CHOIRHOUSE, FREE MENDING (the Mendery's hanging sign moved clear),
  the WATER TOLL board and its price (the board lighter and its paint darker, to be read), the avenue's shop names (their fascias
  16 tall), the hotel's canopy, the square's name plate (flying left of its post) and the theatre's bill (THE GILDED HOUR). Bills,
  posters, chalked numbers and window lettering stay small, as texture.
  V84 (asked for) gave the fighters the same pass, held to their drawing budgets (the timing checks: him under 1.5 ms a frame and
  his suit cut to ribbons under .8 ms more, each crew member under 1.2, each weapon under .3), timed by turns against V83's build:
  the beasts and the guns by the same rules; Ilyas's head (the hair's light, the ear, the brow, the mouth), hands, boots and belt
  charge brought to the width or doubled, his trim and the lines of his jacket, sleeves and cuffs a quarter wider and the dagger's
  ink half again (the full width put him over budget); the tears' rims, the scar's tissue, the coat's ribbons' seams, the vine where
  the band crosses it and the sleeve's torn edge keep theirs (a torn piece of cloth is drawn in an offscreen layer with round joins,
  where a wider line costs most). The weapons (sk_armsui.js): a part's ink line keeps its .9 (doubled it cost .15 ms a weapon), the
  rim .83 (.55), a tube's light line .6 at the least, the others widened, the busiest half again. The figure kit's folds (sk_figui.js:
  every other fighter's creases) are half again as wide. A width given in pixels (`.9/k`, one pixel close up) keeps that form, both
  its numbers scaled. 74 of the fighters' 177 assignments meet the rule (19 before; Ilyas 11 of 42); the rest are wider but under
  it, hairlines doubled (the guns' engraving, the weapons' fine edges, the beasts' glints) and fine texture. The spells (fx_elven.js)
  are light, not marks, and stay.
- Time a painter on a phone's screen by drawing the same moment over and over with a part left out by turns (as the V72 dream was
  timed): one run against another on this machine differs by 2 ms or more.
- What a pass over the whole frame costs is its pixels times its blend, and in a CPU canvas it is dear: on a phone's 1.2 million
  pixels here (Oct 28) one picture laid over all of it costs about 4 to 5 ms whatever the blend, soft-light 8, overlay 5, a pattern
  scaled up 9 (unscaled 4), a gradient fill 3.5, a solid fill under 1. The V73 fall's first camera pass cost 35 ms there (two screens,
  a soft-light grade and a scaled overlay grain) and was cut to 6. Lay the bloom and the streaks over in one picture, darken in bands
  where the dark is, paint into the still pieces what does not move (the Pit's haze and window glow went into its tiles: 13 ms to 3.5),
  and cull what spans the world to what the screen shows. To time a part, leave it out with a switch for the while (taken out again
  after) and time it paired, each round against all of it just before, the median of the differences (single runs here wander by
  4 ms); `node uiwork/fall48/pagesab.js w h dpr <secs,...> <pageA> <pageB> [full|lite|off]` times two builds by turns.
- In headless Chromium the canvas is rastered on the CPU when it is drawn, so a profile puts most of a frame in `restore`/`drawImage`
  (FXL's `put`); time a painter's own work with performance.now() round it (as `JK.ms` does) rather than from that profile.
- The logic suites eval the game and their own code in one scope, so a game global's name must not be one a suite declares at its
  top: the Order drill's numbers were `ORDER` until the finale suite's own `const ORDER` threw before a check ran (V95: they are
  `ORDER_DRILL`). Give a feature's globals its own prefix, and run the suites (or `node uiwork/anim/suites.js`) before trusting a
  trace that "differs".
- A still taken straight after a loop of frames run in one go can show the dock hidden on an upright phone: the opening card hides
  on a real-time timer (120 to 260 ms after the answer, `S.hooks.opening`), so the frames have gone by and the card has not. Wait
  300 ms before the shot (V95's lobby stills).
- In a log line (`.lg-l`, a flex row with a gap), a list of names joined with ", " and " and " opens a gap before each comma: put
  the whole list in one span (V95's "Guard A, Guard B and Guard C fight in the Order drill").
- A weapon's point under the floor lifts the man who holds it: the floor pushes the point up and the point pushes him. Standing
  easy with the weapon hanging at 1.25 rad, a spear (92 units, from a hand about 70 up) rode Brask's and Amri's hips some 8% of
  a leg too high, and an axe did it to a field hand; nobody noticed while everyone stood on bent knees. A stand now raises a long
  weapon until its point clears the floor (`easyArm`, Nov 9). A pose that hangs a weapon from a hand should check its length
  against the hand's height. And in a row of figures, a weapon reaches the next one: the line-up stands them 190 units apart.
- The look suite (`sk_look_page.js`) does not read the same from run to run with the same build, and inside a full run, with
  another suite beside it, one of its measured checks has landed past its limit each time, a different one each time: on Nov 9
  the tattoos' cyan once he is drained (12 against 11.5; 7 and 9 alone), the roof's gold before the round (.0136 against .015,
  that time with a shape on the man in white; .0197 alone without one) and the light in his eye at the end of the fall. Run alone it passed every time, on V114 and on the branch. If it
  fails in a full run, run `node sk_look_page.js` alone before looking for a cause in the change; the cause of the wandering
  itself has not been looked for.
- On GitHub's runner (Playwright's own Chromium, not this machine's) lookpage has failed since V116 on the fall's end: he does
  not end face up there (`faceUp` false, 4780 steps for 4731 here), three runs of three in V117's candidates; the eye's light
  check beside it failed there once of the three. `pitLand` turns him face up as he lands, and the body goes on settling after;
  where it comes to rest depends on the engine's rounding in the last place (nudging one sine in fifty by one ulp moves his hips
  10 to 30 units and the scene's length by 40 steps here, face up each time of three). Every other suite passes there, the yard's
  among them. Not put right in V117: the fall's end wants holding face up by the scene, not by where the hay leaves him.
  Since V117 the pages job prints the checks that failed in its log ("What failed"): the kept outputs' download is refused
  from this workspace.
- A canvas that is drawn on and then drawn from is copied whole each time (the layers test's soft props, Nov 14: one small sheet
  shared by twelve things made twelve copies of a sheet nearly the screen's size, and the game's painting of a frame went from 10
  ms to over 40 here). A thing drawn that way keeps a small canvas of its own, written once a frame; a still picture drawn
  smaller than half its size comes from a small copy made once.
- A place's light is added over its whole still picture and lifts every dark in it (the yard, Nov 13: a black tyre on the wall
  came out at the wall's own value, and a barrel against the shed could not be seen). What must keep its darks is laid again over
  the light, drawn after it, or made a piece (the drawing's rule 10).
- A light in Phaser multiplies what it falls on: it cannot make a pool on black ground, and a pale thing in a pool goes to white
  (the layers test's lamps, Nov 14). The picture under such lights is painted without its own lamplight, what is lit from within
  is turned away from them, and a lamp's own halo is painted fainter by what the lamp will multiply it (the look's rule 12).
- What a place's `live()` leaves set on the context is part of the picture: the game calls it bare (`drawFloor`,
  sk_scene_glue.js) and draws on with the line and fill colours it left. A `save()` and `restore()` put round a part of it for
  some new purpose changes what follows, with no picture needing to be off for it yet (V119's first cut did this in the field
  and on the road, for a band's view; only the view is put back now, with `setTransform`). The same for the order of a
  painter's statements. A painter opened for the layers keeps its flat path statement for statement.
- lookpage's count of his tattoos (the coat off, in the lab's field) reads differently from one run to the next on the same
  page: 47 to 117 lit and 6 to 12 dark (the suite's `__now` starts from `performance.now()`, which is the likely cause; not
  run down), and it passes only while the dark count is under 15% of the lit. V119's full run read 79 and 12 and
  failed; the same page read 79 and 7 minutes later; V118's page read 49 and 6 in one sitting and 53 and 10 in the next. When
  it fails alone with counts like these, run lookpage again before looking for a cause in the change.
- sk_dom.js's stub page has a `document` and its canvas a context, and that context answers `undefined` to everything it is asked.
  A drawing that reads its context (`getTransform()`, `getImageData()`) or works on a canvas of its own asks once whether the canvas
  is real and leaves the old drawing in place where it is not (`real()`, sk_goreui.js): V120's first run of the dom suite ended
  with 37,704 errors, every one `getTransform()` of a stub, and the quick run does not include that suite.
- What a kill looks like is not what its name says: film it before changing its blood (uiwork/gore/kill.js). V120's films found a
  beheading with no head in it (the cast's look skipped a severed head; Kael's drew it) and a blade through a body drawn in front
  of the body. Keep the films of the last version under a name of their own: a second round of filming under the same name
  wrote over V119's.
- A drawing's working point is the frame's (since V122: `FramePts`, sk_figui.js). A cache filled while a frame is drawn (a shape
  worked out the first time it is asked for, a bake) keeps frame points unless its maker runs inside `FramePts.kept(fn)`: the
  beasts' heads came out wrong in every frame of the Deep Station until theirs did, and the cast skin's bake read its geometry a frame
  late. `node uiwork/engine/stale.js` names the reader and the maker.
- A page element that should show before the game runs: look at it in the page with its scripts taken out. The stage hides all it
  holds but its canvas until the HUD's mode is set, and the loading card was in the page, on top, and invisible; the browser's
  first-contentful-paint (which sk_boot_page.js sets against the first script's start) said so, where a rectangle and
  elementFromPoint had not.
- A root of a quantity that ends at nothing can be no number at the end itself: `Math.pow(1-(t-.84)/.16,1.05)` at t=1 is the root
  of -2e-16. A canvas path drops a point that is no number and says nothing (V122's six blades). The drawfree suite looks at
  every number handed to a path or a canvas now.
- Time a load to a milestone both pages reach in the same state. V122's loader looked a second slower than the page before it
  by "the game's second frame": the parser yields between scripts where it likes, so that frame fell before Phaser's script in
  one page and after it in the other. Timed to the page whole and Phaser's second frame shown, the two were the same.
- Do not find a thing in the page by where it stands next to a running script while scripts are also being added to the page
  (V122's loader: above, the loading card). Mark what has been handled and scan for the rest.
- A change to how the figures are drawn is compared on both pages. test_page.html draws Ilyas and the cast with their own
  painters; the published page draws them through their skins, and most of those painters' lines never run there. And at two
  pixels a point: at one the painters leave their fine lines out. V122's pooled points passed 1,440 frames on the published
  page at one pixel a point and were wrong on the other page at two (the coat's piping: above, the scratch points).
- A panel over the game is not modal because it covers it. V122's Options panel covered the stage and the keys went past it to
  the fight: every key listener in the page is on the document or the window, not on what is covered. Take the keys at the
  window on the way down, make the rest inert, and tell every other listener at the window (the HUD's) that the panel is open.
