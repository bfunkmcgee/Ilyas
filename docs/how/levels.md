# Levels and growth

**Levels and growth (since V93).** Ilyas grows over the night: XP makes his level, 1 to 100, and each fighting style has a level of
its own, 1 to 20. All of it is the night's (`S.story.growth = {xp, styles: {shorthand, wire, sareth}, got}`); the lab has none.
- The curve (sk_growth.js): `xpNeed(L) = 80 + 18(L-1) + (L-1)²` from L to the next; `XP_AT[L]` where each starts (level 2 at 80,
  level 10 at 1,572, 50 at 63,112, 100 at 413,787, the most there is). What is built ends near level 8: the prologue's par is about
  810 (level 7; a night played gets a little more, from the men it breaks and disarms) and Act I's about 1,255 (level 8). The cap is
  far past it on purpose; a later act that wants faster growth raises what its enemies are worth (an enemy level, when they get
  one), not the curve.
- Where XP comes from (`XP_GAIN`): every enemy that dies, whoever puts him down (`xpFoe`: 12, 20, 32, 50, 75 by rank, a crew man
  three quarters, a named elf a quarter more, a boss half again, times his health against sixty from a half to three); by his own
  move also two (+6) or three (+10) down in it; a stage's end once (a fight 10 and 4 an enemy, a scene 8); a man he breaks (4) or
  disarms (6); Tamm's list got (25) and a collector put down (30), each once; each Short Hand move a lesson teaches (30). `xpGain(n,
  why)` adds it (none past the top, and it gives what it added), logs "+n XP, why" and tells `S.hooks.growth('xp', ...)`.
- A level (`growthLevelUp`): 2 more health at once, healed by it; said over him as "Level N" with what it gives on its second line
  (the log), when the move it came of is over (`growthSay`: the drawing shows a move's biggest word only, and a kill's is bigger,
  so it waits for the exchange's end and comes in a stretch of its own); `S.hooks.growth('level', {L0, L1})`.
- What a level gives is read by the rules (src 'Level', label 'level'): +1 to hit in every roll of his at 5, 12, 20, 30, 42, 56, 72,
  90; +1 DEF in every roll made at him at 8, 18, 32, 50, 70, 95; his health (`hpmax`, a number of the rules since V93: storyDuel
  reads it) 2 a level after the first; a pip more balance at 25, 60, 100; +1 on every blow of his that lands at 10, 35, 65, 90; a
  hundredth off every cost he pays at 11, 21, 31 and on to 91 (the tempo line names it from 11, "level ×0.99").
- The styles (`STYLE_GROWTH`; `styleNeed(L) = 40 + 20(L-1)`; a rank every four levels: Novice, Trained, Veteran, Expert, Master).
  The style he fights in (`heroStyle`: since V94 `styleOf` for him, see "Styles"): Short Hand with the knife once taught; the Wire
  drill once he picks it; else the Sareth cut, with the arc-blade or a sword; drained, or one arm, none. Its XP: 3 a blow of his
  that lands in it (at the blow's impact, a follow-up's too, since V94), 5 a crit; a
  Short Hand answer he uses (the Hinge, the toll) 4; two fifths of an enemy's worth when he puts one down in it; 40 a Short Hand move
  learned. Where he starts each: the prologue is tuned for the Sareth cut at Master (17) and the Wire drill at Expert (13), and Short
  Hand starts at Novice (1); a style's perks count from there (`stylePerk`: +1 to hit fighting in it at its levels 5, 10, 15, 20,
  +1 DEF at 8 and 16), so the prologue plays as it was tuned and the knife's style grows from nothing. Short Hand's rank on its card
  is its level's.
- Chapters, Try again and the saves: a chapter begins with its par (`growthPar(key)`: what the stages before it give a night that
  played them: each enemy, each stage's end, the list, the collector, the lessons' moves). Try again puts back his growth as the stage
  began (what the try gave goes with the try), from the stage's record; the record carries it (`savePart('growth')`), and
  `growthFrom` takes only what is usable from one (the numbers in their bounds). A night kept before V93 begins with its par.
- The page (sk_growthui.js): "Lv N" with his name on his plate in the story (`.flv`; the HUD's plate is narrow and clips the name to
  its cell, so there it sits on the plate's top edge at the right, over his health); the drawer's line under where he is ("Level 4 ·
  52 of 143 XP to the next", `#growthLine`); each style's level line on its card ("Level 2 · Novice · 40 of 60 to the next",
  `styleLine`, on the styles screen and in the Pit menu's Styles); the title's line for a kept night ends with its level.
- Since V94 a style's moves come by its level (`ranks`, the Wire drill's) and the styles are a framework: see "Styles" below.
- Suites: `growth` (sk_growth_test.js: the curve; what an enemy is worth; the lab without it; a chapter's par and his health; an enemy
  defeated, a level, two at once and the top; each level's rules against the game without them; the style he fights in, what a blow
  of his gives it in a real exchange, its perks and its top; a stage's end once; a man broken by him; a level said after his killing
  blow; Act I's par and a lesson's moves; Short Hand's perks; Try again; a kept night, a broken record and one from before levels)
  and `growthpage` (sk_growth_page.js: the plate in the lab and the story, the drawer's line, a level said and logged, the styles'
  cards, the title's line, Continue at the kept level).
