# The look's rules (the style guide)

**The visual director (since Nov 2).** The look kept consistent by design rather than by memory, in four phases: (1) the audit,
done: the Noir Gilt Audit (https://claude.ai/artifact/AmXd4JN8ZqZQ4SbNq6Ae9a) has every place's frames with a verdict (9 hold, 12
mixed, 6 fall off of 27 views) and notes, the problems that run across places (an upright phone sees past what 19 of 27 views
paint; the camera's finish lives only in the fall; light drawn as hard wedges and slabs; the Pit by day has no light; Ilyas lost on
dark ground; the fight's words in four styles; the underground without its lights; no colour script; the crowded fights cost up to
47 ms here), the colour script as it stands, and the eight decisions phase 2 was written from; (2) the style guide, approved by
the user on Nov 2: the Noir Gilt Style Guide (https://claude.ai/artifact/Lue47W1ygrJFpaUjErsuXM), whose standing rules follow, with
its companion the Noir Gilt Drawing Guide (https://claude.ai/artifact/PN2fZLGXe4kfyxitjDYejm: detail by depth, the phone's scale,
the four worlds' shapes, how an object is built, materials, repetition, people and signs, the faults the audit found), approved
Nov 2 too, its rules after the look's; and the Noir Gilt Remediation List (https://claude.ai/artifact/XuHtYYHCfBNG47sQBAS7mR), every
instance in V73 that breaks the two guides (133, in phase 3's order, each with a fixed ID such as P1 or L3 and a status to keep up
as the work lands); (3) the look held in one place in the code, in the style guide's order (the push-in, the look as data, one soft
light, the rim from the key, cheaper crowds, the shared finish, the words, the colour script), working down the list; (4) a
reviewer, checks and a lookbook. Phase 3 began with V74 (Nov 2): the push-in (P1 to P4) and the ground in front of every fight
(the action's part of P5 to P29); V75 (Nov 3, asked for) drew Lamplight Street to the size of the people on it and moved the
Qadir fight onto the bistro's flags; V76 (Nov 3) finished the push-in's rows (P5 to P29): the scenes framed closer on an upright phone where a place stops at its ceiling (`camCutFit`), the Sump's ceilings drawn, the lobby's and the office's coffers going on up (`upTile`), the lobby's marble and the chase's pavement run on toward us (`below`, the front band), the tunnel's vault, the night skies lifted to a deep blue at their tops (`sceneNightLift`); V77 (Nov 3) made light one soft piece (L1 to L20: `EnvLook.softCone` and `softSpill`, below); V78 (Nov 3) gave the figures' rim each place's key light and lit the ground behind every fight (M1 to M22: `FigKit.useKey`, each place's `set`, below); V79 (Nov 3) made the crowded fights cheaper and gave every place the finish (C1 to C5, F1, F2: `EnvLook.finish`, below); V80 (Nov 3) set the fight's words in one style, two at most (W1 to W15: `fightWords`, `logNote`, below); V81 (Nov 4) wrote the colour script (K1 to K9: the office and the lobby lit gold, the Pit's hay and lamplight kept off it, the roof's gold draining with the round, the Pit's sun, ivory cloths in the dining room; `pitKit.sun`, `sunlight`, the roof's `GILT`, below); V82 (Nov 4) drew the places' faults (D1 to D25: the sundown's cirrus and dust, the avenue's speed, the checkpoint's firelight, a blow's flash, the station's crystals, clean trails, the roof's cloud, the hay's straw, the back room's lamp, the Pit's wall, floors and skies, `pitKit.mottle`, below); V83 (Nov 4) set the fine marks (T1 to T6: the places' thin lines brought to the drawing guide's widths from where they land, `uiwork/look/lines.js`; the world's signs in Alegreya SC, 12 units where they are read, the checkpoint's message board in hand-drawn lamps, below) and, asked for, brought the bistro's dining room to life behind its windows in the Qadir fight and made the ride out of the field fast. The remediation list is done; V84 (Nov 4, asked for) gave the fighters the same line pass (Ilyas, the weapons, the guns, the beasts and the figure kit's folds, below); V85 (Nov 4, asked for) drew the bistro's diners as the game's people, made the avenue three blocks in a seeded order, dashed him to the bike and to the grenade, walled the checkpoint's carrier and shouldered his rifle (above); V86 (Nov 4, asked for) nested the rifle's butt into the pocket of his shoulder and V87 (asked for) lifted his head back up behind the sight (above); V88 (Nov 4, asked for) began phase 4 with the reviewer (`python3 test.py look`, below) and put right what its first run failed, and the lookbook (Nov 4, asked for: the Noir Gilt Lookbook, https://claude.ai/artifact/UGQyH4NAZm5wik41FkMVqs) finished it: every place beside the frame of its kind, with the review's numbers and a verdict by eye, 15 hold, 13 mixed and none falls off of 28 views (9, 12 and 6 of 27 at the audit). V89 (Nov 4, asked for: the arc-blade knocked out of his hand too much, and rarely a reason to change stance) gave him his grip (a disarm takes the arc-blade only on a crushing roll) and men who read his stance (a Veteran throws what it gives way to; Bound's overhead and Close's point -2): matching the bar now wins the lab's auto fights 91% to Bound's 83%, and he loses the blade in one fight in fifty. V90 (Nov 5, asked for: fix the lookbook's mixed places) put the 13 mixed views right, each by what its note found (the mixed places, below): cloud over the night skies, warm light beside the cold fights, the tunnel's lamps lighting its vault, the Pit's walls in the sun, the morning's warmth, the day through the back room's boards, rain on the Sump's roof; judged again, the lookbook has 28 hold, none mixed and none falling off of 28 views (15, 13 and 0 at V88).

**The look's rules (the style guide, approved Nov 2).** Visual work follows them; the guide has the reasons and the numbers' sources.
1. An upright phone: push in. On the player's turn the moves cover the band under the floor; when they drop for the action the
   camera eases in until the place fills the screen (about 404 units across on a 412x714 phone, y -90 to 610), stopping where
   everyone in the fight still fits. The black under the world's foot (y 500, solid by 540) moves down, and a place paints more
   ground wherever a wide fight still shows black: the audit's `empty` 5% or less in the action. Story beats frame the same way
   between the bars; reduced motion cuts instead of gliding; a wide screen is unchanged.
2. The frames to match: the fall for set pieces, the lobby for rooms (the underground's too), Lamplight Street in the rain for the
   city at night, the stairs at dusk for the Pit, its rooms too. The road at sundown is a set piece.
3. Colour by meaning: gold #e2b65a (HUD #e9c46e) is the gilt and the family's money, cyan #7ff3e3 elven light, sodium orange
   (#ffb25e, #ff8a3c) the city and the poor, white #f2ece0 the man in white alone. The roof's betrayal drains the gold; the Pit has
   none but what fell with him (his arm on the spike, his cut suit's trim); the joining brings it back. Checked with
   `uiwork/look/hues.py`: gold under 1% of Act I's lit picture, and at least as much gold as sodium in the family's rooms.
4. The Pit by day: a pale warm sun (about #ffd6a0, never gilt) low over the quarry's rim, soft shafts down the terraces, cool slate
   shadows under the walkways; its saturation aims near .3.
5. Light is soft: its sides feather across at least a quarter of its width at the foot, it fades with distance, and one shared
   piece in env_look.js draws it, replacing `beam()`, the helicopter's own `beam()`, `glowSprites()` and `liftSpill()`. Hard
   geometry stays in the gilt ornament.
6. The finish (glow, darkened edges, grain) in every place from one shared pass. Glow: the fall's .34 to .6 for set pieces, .3 for
   rooms and the city, .2 for the underground and the Pit; edges .3 to .62, .5 and .62; grain on screens 640 points and up. Lite
   keeps only the edges, Off none. The pass costs no more than the fall's (6.7 ms at Full, 2.0 at Lite at 412x714), and no place's
   frame costs more than the fall's in the same audit run (38 ms on Nov 2); the deep station, the kitchen and the dining room come
   down 10 to 15 ms first.
7. The fight's words: at most two over the fighters (the move's name and its result), both Alegreya SC in cream #f3ead6; one result
   word, the biggest (Broken, Disarmed, Guard broken, Tripped or Knocked down, Critical, damage, Blocked); routine states (off
   balance, committed, rises, down, braces) go to the poses, the footing ring and the log. The enemies' intent boxes on your turn stay.
8. Darkness: the figures' rim (FigKit) takes each place's key light, its direction and colour, and brightens on ground under .2; the
   ground behind the fight band never measures under .2 and aims for .28; the audit fails any frame where under two thirds of
   Ilyas's outline reads, measured with the footing rings and head bars hidden.
9. (Proposed Nov 9, not yet approved or measured by the review.) Told apart in black: every named figure can be named from his
   outline alone, filled black, at the sizes an upright phone draws him. `node uiwork/look/lineup.js` makes the sheet and says how
   alike each two are. Judged by eye, the numbers a guide: on Nov 9, a stand of his own for each brought the named pairs' mean
   from .68 to .53 and the closest pair from .87 to .82; their builds showing and a shape of his own for each, to .51 and .78.
   Their fighting guards are still one shape. On Nov 10 the crews got wider sizes and types (the same eleven men: mean .58 to
   .56, the closest two .85 to .81; the three policemen .77 to .85 before and .70 to .81 after, the lobby's three guards .78 to
   .85 and .62 to .77: one stand and one uniform still hold a crew close) and the goblins three kinds (the same seven, in their
   guard: mean .69 to .47, the closest two .82 to .75).
10. (Added Nov 14, asked for, from the yard's work for V117 and V118; judged from stills, not measured by the review.) Walking
   about: a place walked about names its shots (the yard's `YARD_SHOTS`, each with a width for an upright phone, a wide screen and
   a phone on its side); a line cuts to its speaker, and a thing named in a line is shown as it is named; the walk is framed 440
   units across on an upright phone with the place's foot at the screen's foot (`band` low); and his hand meets what he uses: he
   stoops for what he takes, stands at the grip the painter's number gives, is refused at the thing he cannot use, walks round each
   thing's real box (`YARD_BLOCKS`) and stands on no one's mark. Reduced motion cuts. A shot comes no closer than the place is
   painted (the drawing's rule 13: 343 units across on a phone; the yard's close shots are closer today).
11. (Added Nov 14, the same way.) Lamps: each shows its source, a glow close round it and a pool on the ground before it (.36 to .5
   as deep as wide; the yard's reaches 44 to 170 units and strengths .09 to .34 are the style guide's table), in sodium's hues and
   never gold's; what is lit from within (an open door, a window) takes no lamp; none is lit by day, the pools are at half at dusk
   and full at night; a lamp flickers by a tenth and a fire by a quarter, from the clock. One list for a place is the aim: the yard
   still keeps its pools (`lightPass`), its glows (`live`) and the layers test's `lampsAt` apart.
12. (Added Nov 14: the layers test's settings; in the game's page since V118, with a switch.) In layers: sharp within 30 units of his depth, softness to seven
   tenths over 480, blurs of 1.2 and 3 points (`LayerTest` f0, f1, fMax, blur1, blur2); a piece or a man far off as soft as the
   floor at its foot, every man sharp in a fight, the marks and the words always; the far side slides (a fifth of the pan) and
   the floor never; under Phaser's lights the place is painted without its lamp pools, a surface takes a lamp by how it faces and a
   piece by its outline, ten lights at most; reduced motion stills the bands and the flicker. spike/layers/README.md has the
   findings behind each number. In a fight (since V118) the wall behind it is the set and stays as sharp as the floor at its
   foot; only what rises beyond it goes soft, to half the full softness (`PLACES` room, cap). A place that lists no lamps has them
   read off its picture, four at most, at a fifth of a lamp's strength, on the people alone, and none by day or at sundown. A scene
   that is all fire stays flat.
13. (Added Dec 28, asked for; the dining room is the frame to match.) A place may be made of pictures: his own picture cleaned up, a 3D
   render in the game's view, or both, with real surfaces, reflections and wear. It is a second way to draw a place, not a new look for
   the game: people, weapons, blood, words and the fight's marks stay inked, and one place is all one way. Rules 1 to 12 hold in it as
   in any other: the layout is the game's, the ground behind the fight still aims for .28 (his pictures are darker, so the shadows are
   opened), colours keep their meanings, a lamp's light goes out with the lamp. Letters and vines are the game's own, never the
   generator's. The whole prologue is so since V144, its filmed scenes too; Act I stays as it is until he asks. How, and the check list: picture-places.md.
   The Avenue's street is the second (V139): rendered whole from a model, how in rendered-places.md. Lamplight Street is the third (V142).
