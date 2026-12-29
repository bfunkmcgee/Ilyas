# Act I: walking about, people, places, the map, the menu

- Walking about (sk_explore.js, sk_exploreui.js): a stage with `explore(st)` returns {bounds, spots, exits, goal {text or fn, hint
  {touch, keys}, done}, view, viewN (the view on an upright phone), cam (cam(C, K, E): the camera's cut to adjust, every step),
  blocks ([{x0,x1,z0,z1}]: what stands on the floor; sent through one he goes along its face and round its nearer end, steered into
  one he stops; `exBlock`, `exOutOf`; since V117)}. A spot: {id, label, verb, x, z, at, run (a scene), when, once, key, needs ('free', 'two' or a fn giving
  the reason), refused (a scene), take (an item into his hand)}. S.ex holds it all: `exGo`, `exUse`, `exSetDown` (what he holds goes on
  the floor as a spot), `exNote`. On auto `exAutoPick` uses each thing in turn (refusals once each, the goal's own last) and sets down
  what blocks him. The page: the goal box (place, goal, hint), the action button, Jog, the hand chip with Set down, the note. A scene
  that starts while he walks about (cutStart, wrapped in sk_explore.js since V60) stops his feet where he is (`cutWalk`, `walkV`
  cleared) but keeps where he was going: exStep does not run under a scene, so a walk left on stepped in place (Dob's line in the yard).
- The people (in 3D since V146, from the same entries: spike/three/folk.js, figures-3d.md): ACT1_CAST (height, build, posture) and `act1Npc(name)`, painted by their CastLook.CAST entries (sk_pitcastui.js, which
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
- The lane (since V145, asked for: the way on from the prologue "richer with more depth and locations", the outside of Tamm's with "room to
  roam"; sk_lane.js, envx/env_lane.js, ACT1_PLACES.lane). The stage `lane1` (arena 'lane') lies between the yard (`list`) and the Lane
  stair (`stairsup`): the Sump's front with its porch and sign, the chit hatch, the keeping niche, the digger bucket the children live in,
  the terrace over the drop with its rail, the stair up at the right, and the cistern court a step below. It is far deeper than a
  fight's stage (his depth -700 to 460, `K.zMin`, `K.zMax`; `LANE_BLOCKS` is what he walks round), and wider, so everyone in it is
  `offstage` or his body stops at x 840 while his mark goes on. He may go about it as he likes: back in at the yard's gate (`yardroam`,
  the yard with nothing to do in it but leave), and down again from the Lane stair's foot. `S.act1.from` ('yard', 'stair') says which
  end he comes in at (`LANE_IN`). The first time in, the camera goes up over the bar's name to the tower on the rim. Its people are
  `LANE_FOLK` and the collector at the hatch. `laneExCam` frames each step; `X.focus` draws the background a little out of focus.
- The Pit map (sk_laneui.js, PIT2, since V145; its sheet, its button and `a1MapAt` are sk_pit5ui.js's, V71): the Pit as a bowl, 420 by 600,
  upright for a phone: the floor with the Sump, its yard, the lane, the court, Tarr's pumphouse, the Digger and the last cut; the
  benches going up behind with the two flights on them, the turns inside the rock dashed, the water toll and the row; the Shelf with
  its stalls (a gold mark over each that has something of the list left); the closed ladders, the Rim, the city; the spike and the
  tower's corner at the foot. He is the ringed dot (`.p2-you`), put where `PIT2_AT[stage]` says; `PIT2.you` holds the points. `a1MapAt(stage)` is where the older one puts him (PITMAP_AT for scene 5, where the Map button shows; PITMAP_FIGHT for the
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
