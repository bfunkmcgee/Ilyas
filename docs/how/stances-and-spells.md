# Stances, the free rise and the spells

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
