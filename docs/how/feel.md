# The feel of a fight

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
- Since V143, on the published page, a killing blow at a standing man ends a sequence (combat-sequences.md): the special kills are endings there,
  picked by the command, what is behind the man and what he has not seen, not by the Flow count. A man on the floor still gets them as here.
- What all three remember is the fight's own, emptied as it starts, and each kill's leaning is drawn from the fight's seed beside its
  dice: the same seed and the same commands are the same fight still (the dice suite).
- The camera (`FEEL.cam`), the burst behind the man struck (`FEEL.flash`) and Flow as chips with the next blow picked ahead
  (`FEEL.flow`) are on where Flow's parts are (`FLOW.on`): the published page, and not test_page.html. The camera and Flow have a row
  each in the Options panel (`FLOW.cam`, `FLOW.link`). The burst's place in the draw list goes by the man it is on (`behindOf`).
- With all six off a fight is V123's to the step (five stages compared with V123's build).
Suites: `feel` (sk_feel_test.js, logic) and `feelpage` (sk_feel_page.js, a phone). Checked here on Dec 23, before it was published that day: 37 of 38
suites passing and the look review clean (37.7 min). `bootpage` ran out of its 30 s to open the page beside another suite, twice, and
passed alone. The timing checks miss four limits on that day's machine, and V123's build, timed by turns beside it, misses the same
four by about as much. `lookpage` missed the eye's light once (the count that sits at its limit: docs/how/pitfalls-checks.md) and passed the next run. Not
seen: a real phone. `python3 spike/feel/build_feel.py` makes the watch page:
the published page with a switch for each part and a list that shows any kill or version by itself.
