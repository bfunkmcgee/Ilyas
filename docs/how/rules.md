# The rules in full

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
7. **Every character and every weapon is 3D.** His ruling, 30 December 2026: "all weapons and characters must be 3D, no more 2D for them at all". A new
   one is made as a solid from the first sketch on (`spike/three/`, figures-3d.md), and so is what it throws, drops, straps on or leaves in somebody. As it has
   been read so far, until he says otherwise: places, vehicles in the distance, effects (sparks, blood, light, a blade's blur, a spell) and the pictures on cards
   and menus are not meant; and the painted people stay in the code for one thing only, a browser that cannot do 3D at all, which would show nobody otherwise.

## Reporting to the user
They read on a phone. Reports are declarative and matter-of-fact, short, with few em dashes. Say what changed for the player, what
was checked, and anything that did not work, plainly.
