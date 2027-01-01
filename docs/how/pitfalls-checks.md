# Pitfalls: checks, timing and the build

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
  (V134: `getAttribute` is not among them. A mark on `#wrap` that is read back every frame goes on its `dataset`, which the stub has.)
- Seed both of the game's dice handles in a check: `Math.random=...;S.rng=Math.random;`. The game keeps its own handle (S.rng, set
  at load); a check that only replaces Math.random is not reproducible (the finale suite was like that until Oct 20). (Since V122
  the physics asks `simRand()`, which asks a seeded `Math.random`: rule 2. A check that wants the game's own stream sets
  `SimDice.own=true` and `S.seedNext`, and sets `S.t` to the same reading before each fight: the simulation reads the clock.)
  And set `S.seed=null` beside them: which killing moves a fight leans to comes from it (`duelStart`, sk_feel.js), and it is drawn from
  the clock as the page loads, before a check fixes the dice, so two loads could finish a man differently (V132's run of `threepage`).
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
- The logic suites eval the game and their own code in one scope, so a game global's name must not be one a suite declares at its
  top: the Order drill's numbers were `ORDER` until the finale suite's own `const ORDER` threw before a check ran (V95: they are
  `ORDER_DRILL`). Give a feature's globals its own prefix, and run the suites (or `node uiwork/anim/suites.js`) before trusting a
  trace that "differs".
- A still taken straight after a loop of frames run in one go can show the dock hidden on an upright phone: the opening card hides
  on a real-time timer (120 to 260 ms after the answer, `S.hooks.opening`), so the frames have gone by and the card has not. Wait
  300 ms before the shot (V95's lobby stills).
- The look suite (`sk_look_page.js`) does not read the same from run to run with the same build, and inside a full run, with
  another suite beside it, one of its measured checks has landed past its limit each time, a different one each time: on Nov 9
  the tattoos' cyan once he is drained (12 against 11.5; 7 and 9 alone), the roof's gold before the round (.0136 against .015,
  that time with a shape on the man in white; .0197 alone without one) and the light in his eye at the end of the fall. Run alone it passed every time, on V114 and on the branch. If it
  fails in a full run, run `node sk_look_page.js` alone before looking for a cause in the change; the cause of the wandering
  itself has not been looked for.
- What a loose body comes to rest as turns on the engine's rounding in the last place, so it is another thing on another machine, and a
  scene that needs him lying one way has to hold him so. From V116 to V137 lookpage failed on GitHub's runner, and not here, because the
  fall could end with him face down in the hay. Nudging one sine in fifty by one ulp brought it about here: face down in 4 falls of 24,
  and in the filmed one in 3 of 6, the plain run among them. The hay's own way of leaving him is no longer relied on (`PIT_REST`,
  `pitRest` in sk_story.js: 60 nudged falls of 60 face up), and lookpage throws him into it 36 ways.
- GitHub's pages jobs print the checks that failed in their log ("What failed"): the kept outputs' download is refused from this workspace.
- lookpage's "drained, his eye has no light" compares three pictures of the lab's field that also moves: what comes back into the eye
  read 466, 268 and (on GitHub, V130) 133 above the drained frame, where about .15 of the lit eye's (220 to 250) is asked for. It failed
  GitHub's run once for that, and V132's. Run lookpage again before looking for a cause in the change.
- perf misses a limit or three, not the same ones twice, when this machine is slow: on 26 December 2026 V131's code and V132's, timed by turns
  three times each, missed between one and three each time (a weapon .30 to .32 ms for .3, the arc-blade .22 for .2, a crew member 1.2 to
  1.5 for 1.2, him torn 2.2 for 1.5 or not). At V146, with no painter changed, it missed, passed alone, then missed three by .001 to .11 ms. Time the last version by turns with yours (`git worktree`) before looking for a cause.
- lookpage's count of his tattoos (the coat off, in the lab's field) reads differently from one run to the next on the same
  page: 47 to 117 lit and 6 to 12 dark (the suite's `__now` starts from `performance.now()`, which is the likely cause; not
  run down), and it passes only while the dark count is under 15% of the lit. V119's full run read 79 and 12 and
  failed; the same page read 79 and 7 minutes later; V118's page read 49 and 6 in one sitting and 53 and 10 in the next. When
  it fails alone with counts like these, run lookpage again before looking for a cause in the change.
- sk_dom.js's stub page has a `document` and its canvas a context, and that context answers `undefined` to everything it is asked.
  A drawing that reads its context (`getTransform()`, `getImageData()`) or works on a canvas of its own asks once whether the canvas
  is real and leaves the old drawing in place where it is not (`real()`, sk_goreui.js): V120's first run of the dom suite ended
  with 37,704 errors, every one `getTransform()` of a stub, and the quick run does not include that suite.
- Time a load to a milestone both pages reach in the same state. V122's loader looked a second slower than the page before it
  by "the game's second frame": the parser yields between scripts where it likes, so that frame fell before Phaser's script in
  one page and after it in the other. Timed to the page whole and Phaser's second frame shown, the two were the same.
- Do not find a thing in the page by where it stands next to a running script while scripts are also being added to the page
  (V122's loader: above, the loading card). Mark what has been handled and scan for the rest.
- A change to how the figures are drawn is compared on both pages. test_page.html draws Ilyas and the cast with their own
  painters; the published page draws them through their skins, and most of those painters' lines never run there. And at two
  pixels a point: at one the painters leave their fine lines out. V122's pooled points passed 1,440 frames on the published
  page at one pixel a point and were wrong on the other page at two (the coat's piping: above, the scratch points).
- `bootpage` on GitHub, red with no FAIL line in it (V150, twice): the page opened as a file took over 30 s beside the other suites, and the
  check stops there. Three of it at once do the same here; alone it passes, and the page opened as fast as V149's by turns.
- The look review's timing step holds a page open for each frame it times: with 23 of them Chromium ran out of memory on a machine of 8 GB ("Target
  crashed" in costs.log). Its frames timed six at a time with costs.js, and the review then read with `--analyse`, came through. (V153: with 21 and with 26 of them the same, and the same way round it; V155 with 25, V158 with 20. Join the runs' `frames` into one costs.json before `--analyse`.)
- Every session's `python3 test.py github` goes to one branch, `try/candidate`, and a push there stops whoever's run is still going (31 December, twice). `gh run list` says whether one is; if so, send yours to a
  branch of its own: `python3 -c "import sys,test;test.BRANCH='try/NAME';sys.argv=['test.py','github'];sys.exit(test.main())"`, and `full` the same way, so that it takes that run's passes.
- Two reviews of one build differ in a few frames: a small mark at the top left of the Pit's frames (47 to 113 across, 15 to 81 down) and dining_f2 go by the real clock. V153 beside V152: 248 of
  272 frames the same to the byte, the other 24 no more unlike than V152's are to each other. And with all three shooting at once the line's stage can end before its moments; alone it did not, four times out of four.
