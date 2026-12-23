# Saves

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
