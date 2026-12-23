# The fight feel test (Dec 22)

Asked for after an analysis of the fighting: "do the camera, flash, uninterrupted Flow and no-repeat rule". A page of its own; the
game, its build and its checks are untouched. `python3 build.py && python3 spike/feel/build_feel.py` makes `out/feel-test.html` and
`out/index.html` (wrapped for publishing, with `sfx/` beside it; no song or voices). It is up as an artifact of its own,
"Ilyas: fight feel test" (slug eef059b0-c65d-4283-978e-86eb20bd634b, private). `feel.js` goes in as one more of the loader's
parts, before `SKB.end()`: a script put after the page would run ahead of the game when the page is served.

The parts (`FEEL`, kept in localStorage `sk_feel`; New / Old beside the Test button turns all six):

- `cam`: on an upright phone the camera keeps whoever is in the blow, wide again on his turn (`inIt`, `camPushW`, `camVert`). A kill
  pushes in, the last one harder and longer. Off with reduced motion. Sideways and on a desktop nothing changes.
- `flash`: the burst is painted in the draw list behind the man struck; the spark in front is small, the light on him low, and all of
  it runs on through the hit-stop.
- `flow`: Flow links and Broken are chips at half speed (`FLOWP`), and the Next row picks the following blow while this one is on its
  way. A pick is honoured for any of the four blows, where the card would offer three: a small change to the rules.
- `fresh`: a flourish waits for two other blows (a Moonwheel, a reap and a Whirlwind count as one kind; a Whirlwind itself is never
  held back, it takes two men), and a blow's variant never comes twice running. A flourish held back loses its bonus: a small change too.
- `moves` (`moves.js`): the blows that never reached the variant system get versions of their own. See below.
- `kills` (`kills.js`): a killing blow of his is acted out by both men. See below.

`watch.js` is the list in the Test panel that shows any kill or version by itself.

The Next row shows for about half a second a blow (median .45 s). A tap in the 240 ms after the chips take its place is taken for the
blow the row had there (`SLIP`).

Measured over fifteen fights each (five stages, three seeds, the same simulated player): full cards 62 to 1; spins straight after a
spin 11 to 0 (a Whirlwind can still follow one). The same moment costs less to draw close in than far off (14 to 22 ms against 25 to 32
here). With all of them off the page plays step for step as V123.

If it is approved: the camera into sk_ui.js, the burst into sk_lightui.js, Flow into sk_flowui.js, the memory into sk_core.js and
sk_anim.js (seeded fights move with it), then the suites and the look review.

He played the first four on Dec 22 and said it looks good. Not in the game yet.

## Every blow its versions (Dec 22, "unlock what exists and add two person kills")

About half of his blows had one shape each, because `variantOK` lets only the plain ones into `ATTACK.variant`: every flourish, every
blow at a man on the floor, the recovering cut and the short ones were left out. `VERS` in `moves.js` gives each its list, by the
technique's key: Moonwheel, Crescent reap, Sweeping crescent, Falling moon and Silver dart four each, Whirlwind three, Chop down, Stab
down and Low cut four, Stomp two, Recovering cut four (41 to watch), and 17 more for the short cuts that need no name.

- A version takes one of the game's variants where one suits it (its windup, line and follow-through) and lays changes over the plan's
  keys (`layer`). The timing, the contact, the dice, the damage and the balance are the blow's own.
- The one longest unseen comes next; of two as old, the animation's own dice choose.
- After a lead that he parries, a spin's version still plays; `t0` is where it starts.
- Only Ilyas, and not where a stance's own moves own the blow (`stnGroup`).
- Legs are tucked whenever a body is off the floor (`lift` over 2), so a version in the air has to differ above the waist.

## Special kills (Dec 22, "do special kills next", then ten more)

Twenty-two, each written once in `KILLS` as short keys for him, for the man, and for the man's body after he dies (`dying`), in seconds
as they are seen (his pace is multiplied back in, since `compressEx` divides it out). `planAttack` hands one over instead of the
usual blow when that blow is going to kill; the hit, the damage, the dice and the balance are settled before it and are the game's own.

- Where he stands comes first, at any count, even the first kill: a lash blow in Unbound (`reel`, `crack`), a man whose back is turned
  (`throat`, `spine`), a wall behind him (`wall`, `smash`), a table or a counter behind him (`table`, `edge`), Close (`hilt`, `three`).
  A back's always; a wall's or a table's not if it was among the last three kills, a stance's not among the last two.
- Then the Flow count (x2 `open`, `two`; x3 `boot`, `knees`, `behind`, `own`; x5 `pass`, `over`, `throw`), then the blow that was
  picked (`by`), then the one longest unseen. The last man standing gets one of x3 at the least. A man on the floor has his own: `down`
  from x2, `haul` from x3, `glance` from x5. Any other first kill stays plain.
- Not when two go down in one blow, on a stop-thrust, a kick, a throw or a bolt, across a table, or when his edge kills through a
  block. Those are the game's own kills still.
- They fit men, goblins and Ixet (the ones that lift or throw a man leave Ixet out); `own` wants an edged weapon in one hand.
- New for the rules: where the two end up (`pass`, `over`, `behind` and `glance` leave him on the far side), and a man kicked off the
  blade breaks the table or the furniture he lands on.
- Flow waits for the kill to be done with (`Tfree`), then goes on.
- To see them: Test, "All 22 special kills", or a name. The bar under the fight has Again, Next and Back.

Measured on 48 fights with a simulated player (five stages and the goblin pack, eight seeds), old and new:

| | V123 | this page |
|---|---|---|
| his blows with one fixed look | 49% | 2% |
| different looks seen | 63 | 140 |
| the same look twice running | 1.5% | 0.2% |
| his commonest single look | 7.7% (Moonwheel) | 3.7% |
| seconds a fight | 43.5 | 46.4 |

96 of 168 enemy deaths were special kills, 21 of the 22 kinds. No errors, nobody off the stage. With all six off the page still plays
step for step as V123. Filmed at phone size: every kill and version on a man, the new kills and four versions on a goblin. Not
filmed: the 17 short-cut versions one by one, the new kills on Ixet or with blood off (six fights with blood off ran clean).

If it is approved: the versions into sk_anim.js beside `ATTACK.variant` (and `VARIANT_KEYS`), the kills into sk_fin.js and sk_anim.js
(poses named in `POSE`), their choice beside `pickFinisher`.
