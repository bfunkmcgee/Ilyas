# How the code is put together

## What it is
A turn-based melee RPG in one HTML page. Fighters are procedural 2D ragdolls (Verlet) on a 2.5D floor; dice decide each exchange
and the ragdolls act the result out. Kael (index 0, team 0; Ilyas on screen, see "Names") is an elven enforcer with an arc-blade;
Amri is the optional ally; enemies are team 1. The page opens on the story: the prologue (the road outside the city at sundown, the crop field, on to the roof of Hallowell Tower and the fall), then Act I in the Pit (see "Act I"); the skirmish lab (arena, enemies,
crew, ally, bench) is the menu's other half. The look is Noir Gilt: black and gold, figures lit along one edge, never stick figures.

Published as https://claude.ai/artifact/61wMNijJeCxJvsa3vWMbxJ (see "Publishing"). The source is the GitHub repository
https://github.com/bfunkmcgee/Ilyas (since V63): work in a clone of it.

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
- Music: music/lepers_ascent.mp3, the prologue's song, and its two loops, music/loop_a1.mp3 to loop_b3.mp3. Not built into the page: published beside it (see "Publishing").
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

- sk_envui.js + envx/ (via sk_sceneui.js): rooms paint their still parts once into a layer and draw what moves each frame.
