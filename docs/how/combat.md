# Combat and the rules list

**The rules (since V91).** Every change a feature makes to the rules is an entry in one list, `RULES` (sk_rules.js, loaded straight
after sk_core.js), and the one function that works a number out reads it: a roll's modifiers (`ruleRoll` at the end of computeMods,
shotMods, grabMods, shoveMods, throwMods, breakMods, disarmMods, feintMods, tossMods, bottleMods, kickMods, galeMods, roomMods and
lineMods), the tempo of a move (actionCost), what closing in costs (approachCost), the balance a move costs (footDelta), the most
balance a man has (footMaxOf), his health in the story (`hpmax`, storyDuel; since V93), a blow's damage (`ruleDmg` on each of
resolveAttack's results) and whether a command is his (cmdValid: `ruleBar`). `RULES.add({id, src, on, when, ...})`: id `'<module>.<name>'`; src the system as the log names it (Elven, Stance, Spell,
Short Hand, Gear, Act I, Cover, Riding, Gun, Lesson, Free rise, Level and each style's name since V93); on what it changes (a roll
by its name, 'tempo', 'approach', 'foot', 'footmax', 'hpmax', 'dmg', 'cmd'); when(x) whether it applies (x: the function's arguments by name, and c, the roll so far, or r, the result;
it throws no dice and changes nothing: the planners and the log ask it too). A roll's entry gives to:'hit' or 'def' with label and v
(or mod(x) giving [label, v]; null leaves it out), and goes in among the modifiers as [label, v, src]; edit(x) is for the rest (putting
a modifier to nothing, putting one in another's place), giving the words and what it changed. A number's entry gives set (the last
added that applies takes the place of the game's own), mul (rounded) or add; a damage entry add (with min, the least it leaves) or
edit; a bar its why. An entry is checked as it is added (a malformed one throws at load). The entries apply in the order they were
added, which is load order: the order the wrappers they replaced ran in, innermost first, so moving them changed no fight (the motion
traces, the suites' and the page's, came out identical). What applied is recorded (`c.rules`, then the result's `rules`), and the log
writes it under the roll (`ruleLog`, sk_ui.js: each system, then what its entries did there, with the balance and approach entries
that changed the number); the tempo line names the ones on a man's tempo. A command a feature brings is defined with
`cmdDef(src, match, ok)` (the guns' shots and cover, the toss, the spells, the room's two moves): cmdValid asks the bars first, then
these, then its own rules, so a bar holds whatever brought the command. `RULES.off(id)` takes one out of play for a check. The rules
suite (sk_rules_test.js) holds the list (every entry, its order, a malformed one refused), each reader, and each system against the
game without it (the gear's: a blow of each kind on each part, the weight, the holds, a save from before V97). What stays a wrapper:
what a scene does to a fight (a stage that spares everyone, the toll, a forced outcome, a lesson's blows), what needs an exchange's
state in hand (the Short Hand's cap on the balance a glancing blow takes, the pip a missed answer costs), how a command is carried
out (command, beginAction, slotAction), the room's own costs for its two moves, and what the AI picks.

**Combat (since V40).** Balance (`f.foot` in the code; the player sees "balance") is a bar of pips: FOOT_MAX 6, a crew man 4, a
boss 8 (`footMaxOf`). The other side takes it (`knockBalance(D,n,by)`, BAL in sk_core.js); your own heavy moves spend it
(`footDelta`, FOOT_COST); two pips come back at the start of each own turn (startTurn). Knocked to 0 by the other side a fighter is
Broken (`f.broken`, `breakFighter`): no answer until his turn, and the 'broken' opening gives the other side one free move (`freshBreak`,
`f.broken.paid`) without the +3 (`openBonus`). There is no Guard or Counter command in a melee: every blow at a standing fighter is answered as it comes
(sk_react.js). `launchAttack` is wrapped: an AI defender answers at once (`aiReact`, his read); a hero the player controls gets an
opening with `source:'react'` (the blow is held: `ex.reactPending`, `ex.pendReact`) and `resolveReact` launches it once he picks.
An answer sets `D.react` (and `D.guarding` for a Parry, `D.counter` for a Counter) for that one blow; REACT_DEF holds Slip, Step
back and Turn him's DEF. 'guard' is valid only in a gunfight, as cover (`gunFight`, sk_guns.js); the guard slot is empty otherwise.
Kael's Flow (sk_chain.js, since V41): every takedown and every break he lands adds to the run (`chainAdd`); after a takedown with
another enemy in reach he gets a link (a 'flow' opening, `o.link`), and the free move on a man he broke is a link too. A link is at
+min(n,3), 15% cheaper per step (45% at most) and spends no balance (`chainFoot`, checked in beginAction). The run carries across
exchanges and turns and ends on any damage to Kael (V11.step watches his HP), when he is down, held or broken, or the fight ends.
The react suite (sk_react_test.js) checks the window, each answer and what it pays, a break's one free move, balance coming back,
Hold, cover and Flow. `node tools/cmp/flow_probe.js` counts runs and how they end over the 36 auto fights. `node tools/cmp/react_probe.js` and `node tools/cmp/break_causes.js` run 36 auto fights and count answers, breaks and wins;
`node tools/cmp/fight_trace.js <arena> <n> <seed>` traces one fight. `node uiwork/react_shots.js <out> [react,broken,input]
[land,port,desk] [arena] [crew]` photographs the answer window and a break.
Since V143 the published page plays his blows as sequences, and the dining room has rules and a panel of its own: combat-sequences.md.
