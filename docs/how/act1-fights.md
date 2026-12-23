# Act I: the fights and Short Hand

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
