# Fighting styles

**Styles (since V94).** A fighting style is data, in one registry (sk_styles.js): `styleDef({...})` puts it in `STYLES` (and
`STYLE_ORDER`, by its `order`), and the rules, the motion, the growth and the page all read it from there. A malformed one throws as
the page loads. Its fields:
- `key`, `name`, `short` (the chip's), `weapon` (the cards' words), `weapons` (the weapon keys it takes), `weaponNeed` (what its lock
  says), `hands` (1 or 2), `scrap` ('badly' or 'locked': a two-handed style with the scrap arm), `gilt` (it needs the gilt lit in him:
  `mage(f)`), `origin`, `doctrine`, `what` (how it looks, on its card), `motion` (an ANIM_STYLE key), `start` (the expertise he comes
  to it at), `order`, `meter` ({key, name, cap: [[level, most], ...], what}), `ranks` ([{level, key, name, what}]: its moves by
  expertise), `lessons` (a style taught a move at a time: Short Hand's), `signature`, `answers` ({answer: DEF}), `rules` (RULES
  entries without `src`: `who` 'A', 'D' or 'f' is the man in the style; the id becomes 'style.KEY.ID' and the src the style's name),
  `mastery` ({what, rules}: from level 17, in any style he fights in), `known(f)` (whether he has it at all), `enemy` (since V95: a
  style only the others fight in, the Order drill: never his, so never on his cards, his chip or his levels; `heroStyles()` is the
  registry less these, and growth, the cards and the Pit read it).
- A stage's foe fights in a style by its entry (`style: 'order'`: storyRoster puts it on `f.style`) whenever he holds what it needs;
  the first time each fight he does in an enemy style, `S.hooks.styleOn(f, k)` (the log's one line for all who take it at once).
- Who fights in what (`styleOf(f)`): `f.style`, the one picked, when he can use it with what he holds now (`styleNeeds`: 'needs the
  gilt', 'needs two hands', 'needs ' + weaponNeed, 'the blade will not lock' for the arc-blade drained); else the hero fights in his
  own, the Sareth cut, whenever he can; else none. `stylesFor(f)`: the ones he could fight in now. `styleLevelFor(f, k)`: his
  expertise (the night's in the story, sk_growth.js; else `start`; another man's from his rank: Novice 1, Trained 5, Veteran 9,
  Expert 13, Master 17). `styleKnows(f, k, move)`: a move, by rank or by lesson.
- The switch (`setStyle(K, k)`): the hero's, on his own turn before he acts (`styleCanSwitch`), for 10 tempo (STYLE_SW); his meter
  empties; the pick goes in the night's flags (`S.story.flags.style`: a stage's record keeps it, and so do Try again and Continue) or,
  in the lab, in `STYLE_PICK.lab` for the next fight. `S.hooks.style(K, k, was)`. The AI never switches.
- The meter (`f.meter = {k, n, t}`): the style's own, 0 to its cap by level (`meterMax`); `meterOf`, `meterN`, `meterSet`, `meterAdd`,
  `meterClear`, each change told to `S.hooks.meter(f, k, n, was, why)`; its style's own module fills it. Out of its style (another
  weapon in his hand, the gilt gone out) it is gone, and every fight starts it empty.
- The motion: `f.animStyle` is the style's `motion` (a value set by hand still wins).
- The Wire drill (sk_wire.js, every number in WIRE): Noon Company's drill on the Confederacy's border wire in the 2270s; the arc-blade,
  two hands, the gilt; he comes back to it an Expert (13). Its count (the meter: 1 for a Novice, 2 Trained, 3 from Expert) moves at
  each blow's impact (a follow-up from an opening is a blow of its own): one more for a blow of his that lands or is met on a blade,
  when it is not the kind of his last; the same kind twice running, a blow that finds nothing, a blow that lands on him, a hold, a
  fall or a break ends it; each count is +1 to hit. Thrown whole: +1 on his Slashes and Overheads that land; carried through: his
  blows cost a tenth more tempo. On the line: Step back +1, Parry -1. Back on the line (Veteran, 9): a Step back that works adds
  one. The Long count (Expert, its signature): at a full count with 1 Aether, his next blow is the Long count (the technique's name
  in the dock; `T.longCount`): no cost to close in, spent as it is thrown (the Aether and the count; `S.hooks.wire('long', ...)`),
  2 harder when it lands and 2 more pips of balance knocked; at Master (17) the count runs on from 1. Mastered: Step back +1 in any
  style. Its motion (ANIM_STYLE.wire, from the Motion Styles Test): the blade out level on the line, the feet wide and low, the free
  hand back; a bigger windup, the follow-through carried further, the finish held; in Unbound and Close the stance keeps its hands
  and the drill its feet and free hand. On auto he keeps the drill: the blow he threw last is the one he least wants next.
- The Sareth cut (sk_styles.js): his own; the arc-blade or a sword, two hands; the tactical motion; Master (17); no meter or ranks
  yet. Act I's open question (uiwork/act1/doc.md) is settled as data: with the scrap arm (`f.scrapArm`, not built yet) it works,
  badly (-2 to hit, -1 DEF: SARETH.scrap); `scrap: 'locked'` would keep it shut until the joining.
- Short Hand is in the registry too (sk_short.js: its lessons, `known` once taught); its rules are sk_short.js's own, as before.
- The Order drill (sk_order.js, every number in ORDER_DRILL; since V95): the guards' baton course, the Eclipsera Constabulary's
  public-order course cut to forty hours and sold to the city's security firms, with Levy basic's hand-to-hand; generic, not elite:
  formally trained civilians. `enemy: true`. The lobby's three guards fight in it once their guns run dry (sk_story.js: the batons
  come out in the intro and in its skip). The baton (WEAPONS.baton): one hand, blunt (a man it puts down is knocked out), a weapon in
  its own right (`realWeapon`; LOOT_RANK 2); its blows named for what they are (BATON_T: the Baton strike, the Baton jab, the High
  strike, the Leg strike). Cover, its meter (1 for a Novice, 2 from Trained): the partners in the drill (his side, on their feet)
  within their reach + 40 of the man he is on and within 60 of his lane, each +1 to hit (`orderCover(f, D)`, as the blow is
  thrown; his plate follows a fifth of a second behind). To the limbs: his Baton strikes and Leg strikes that land do 1 less and
  knock a pip more; the High strike -1 to hit. Its answers: Parry +1, Step back +1, Slip -1, Counter -1. Alone (the partners he had
  this fight all down; a man who never had one is not): -1 to hit, his Parry and Step back plain, and on auto a Withdraw now and then.
  The baton push (Trained, its signature): his shove +2 and a pip more when it lands, both hands on the baton, upright (planShove's
  arm keys, `P.batonPush`). The arm bar (Veteran): his shove at a Committed man takes him down (unless the better man is outclassing
  him: `kdBlocked`). No mastery: the course stops at Veteran. On auto: the Baton strike and the Leg strike first, the jab, the High
  strike hardly ever, the push from Trained; a Parry or a Step back for an answer more often than not. `S.hooks.order('shove' |
  'down', {A, D})`. Its motion (ANIM_STYLE.order, all of it at any rank: the course drills the same motion into every man who sits
  it): upright and side-on, the baton at the shoulder pointing up and back, the free hand up in front (the fence), the feet set
  wider; every blow from the shoulder and straight back to it (follow .7, reach .55, recover .72, against a Novice's 1.15, 1.22 and
  1.2 in the regular motion). The page (sk_orderui.js): the baton drawn (the grip and its cap, two tubes, the tip), and the callouts
  "Get back!" (a shove of theirs that lands) and "Man down!" (from a partner when one falls).
- Stances and styles are two things: a stance is the arc-blade's form (Bound, Unbound, Close), a style how he fights with it. Any
  style goes with any stance.
- The page (sk_stylesui.js, sk_css_styles.css): the chip on the stance bar while he has two styles or more to fight in (the style,
  its meter's pips, "⇄" and the next; a tap or V takes the next, on his turn only); upright it is a row of its own over the stances
  (they keep their names whole), sideways and on the desktop beside them at their height. The meter on his plate beside the balance
  pips (`.fmeter`, kept on the row as `fr._fm`; since V95 on any man's plate with a meter, the guards' Cover; upright, a plate's dots
  and chevron move over by the meter's width, `--fmw`); the style's short name ahead of the weapon on his plate's line when it is not
  his own, and on any man's in an enemy style ("Order drill · Baton · Novice"); one log line when the others first fight in one
  ("Guard A, Guard B and Guard C fight in the Order drill", the doctrine: the names in one span, or the line's gap opens before each
  comma); a callout and a log line when he changes ("fights in Wire drill", the doctrine, +10 tempo); the meter's changes as notes
  ("Count 2, a new point"); the Long count's callout. The cards (`styleCardHtml`): the name and its corner (`styleNow`: rank and 'in
  use' or 'ready', 'Dark: ...', 'Locked: ...', 'Works badly: the scrap arm'), weapon, origin, doctrine, how it looks, the level line
  (in the lab the level alone), the meter, the moves by lesson or rank (the signature marked) and the mastery. The Pit's styles
  screen and its menu show all three; a Styles tab in the menu shows the ones he has in the lab and the prologue (the prologue's menu
  still opens on the codex; the tab, once chosen, holds while the menu is open: `STYUI.picked`). A dark or locked card shows what
  his level in it gives, dimmed.
- A new style: a `styleDef` with its weapons, origin and doctrine, its motion an ANIM_STYLE entry, its rules as entries, a meter
  filled by its own module if it has one (as sk_wire.js fills the count), and its checks in the styles suite; the cards, the chip,
  the growth and the record take it from the registry.
- Suites: `styles` (sk_styles_test.js: the registry and a malformed style; who fights in what and each lock; the switch; the look; the
  count at each impact; the Long count; the drill's rules and mastery; the AI; a night's XP, the pick through a stage and the record;
  the scrap arm; Short Hand; the Order drill: not his, the baton, its look and pace, Cover, alone, the limbs and the head, its
  answers, the push and the arm bar, a partner down, the AI, the lobby's guards) and `stylespage` (sk_styles_page.js: the chip, the
  switch by tap and V, the count on the plate and in the log, the Long count, the menu's tab and cards, the prologue, Continue, the
  lobby's guards in the drill (their line in the log, Guard C's plate, the batons drawn, nothing of it his, what they shout), Act I,
  and the chip and the plates at each screen). For a style's strips: `node uiwork/anim/moves.js` takes `prep`, a line of script on
  the stage before the blow ("A.style='wire'"); a shove's Timp is its contact.
- Suite: `beastpage` (sk_beast_page.js, since V115; about 3 s): the goblins' kinds (each inside its sizes, which temper may be
  which, a skulker the goblin there was, the drawing's unit the game's, the line's first two a runt and a brute, the lizard as
  he was); then in the lab's field with the smallest runt and the biggest brute of 6000 seeds and a middling skulker: the toss
  offered on each and its odds by weight, a throw that takes (up and over, down where it was aimed, hurt, whole), one that
  fails, out of reach, each of the two thrown into the other; the cut in half by a slash, a sweep and a blow from above on
  each (where it parts, the halves apart, each holding together, at rest on the floor); the gore off. With an outdir it
  leaves a still of each. Until it, nothing checked a goblin's toss or cut but the command list in `rules`.
