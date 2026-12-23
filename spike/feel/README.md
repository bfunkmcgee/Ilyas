# The fight feel test (Dec 22)

Asked for after an analysis of the fighting: "do the camera, flash, uninterrupted Flow and no-repeat rule". A page of its own; the
game, its build and its checks are untouched. `python3 build.py && python3 spike/feel/build_feel.py` makes `out/feel-test.html` and
`out/index.html` (wrapped for publishing, with `sfx/` beside it; no song or voices). It is up as an artifact of its own,
"Ilyas: fight feel test" (slug eef059b0-c65d-4283-978e-86eb20bd634b, private). `feel.js` goes in as one more of the loader's
parts, before `SKB.end()`: a script put after the page would run ahead of the game when the page is served.

The parts (`FEEL`, kept in localStorage `sk_feel`; New / Old beside the Test button turns all four):

- `cam`: on an upright phone the camera keeps whoever is in the blow, wide again on his turn (`inIt`, `camPushW`, `camVert`). A kill
  pushes in, the last one harder and longer. Off with reduced motion. Sideways and on a desktop nothing changes.
- `flash`: the burst is painted in the draw list behind the man struck; the spark in front is small, the light on him low, and all of
  it runs on through the hit-stop.
- `flow`: Flow links and Broken are chips at half speed (`FLOWP`), and the Next row picks the following blow while this one is on its
  way. A pick is honoured for any of the four blows, where the card would offer three: a small change to the rules.
- `fresh`: a flourish waits for two other blows (a Moonwheel, a reap and a Whirlwind count as one kind; a Whirlwind itself is never
  held back, it takes two men), and a blow's variant never comes twice running. A flourish held back loses its bonus: a small change too.

The Next row shows for about half a second a blow (median .45 s). A tap in the 240 ms after the chips take its place is taken for the
blow the row had there (`SLIP`).

Measured over fifteen fights each (five stages, three seeds, the same simulated player): full cards 62 to 1; spins straight after a
spin 11 to 0 (a Whirlwind can still follow one). The same moment costs less to draw close in than far off (14 to 22 ms against 25 to 32
here). With all four off the page plays step for step as V123.

If it is approved: the camera into sk_ui.js, the burst into sk_lightui.js, Flow into sk_flowui.js, the memory into sk_core.js and
sk_anim.js (seeded fights move with it), then the suites and the look review.

He played it on Dec 22 and said it looks good. Not in the game yet.
