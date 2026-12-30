# The fighting as sequences, and the dining room's rules

**What it is (V143).** He asked for "a turn based final fantasy like concept" merged "with emergent action movie style combat sequences": one
command buys a short sequence, and what is seen is put together on the spot from the two men, their state, the command and the room. Sketched
with him on 28 December 2026. It is in the published page only (build.py, `MOVE`), after the 3D figures and before the switches; test_page.html
has none of it, so the browser checks on that page run the game without it. Its own suite is `duelpage` (sk_duel_page.js), on the published page. Two
switches in Options, both on: *Fight sequences* (`CHOREO.on`, `?phrase=`) and *New fight rules* (`DUEL.want`, `?duel=`, from the next fight on).

| File | What it holds |
|---|---|
| `spike/phrase/phrase.js` | `CHOREO`: his blows as sequences, in every fight |
| `spike/phrase/whip.js` | the arc-blade let out and locked again inside a sequence |
| `spike/phrase/kills.js` | the special kills of V124 as endings, and two more ways to take a head |
| `spike/phrase/prowl.js` | `HUNT`: Steeliea's own sequences, against anyone ([steeliea.md](steeliea.md)) |
| `spike/duel/duel.js` | `DUEL`: the rules, in the dining room only (`DUEL.stages`) |
| `spike/duel/duelui.js` | their panel, the labels over the men, the answers' window |
| `spike/duel/crash.js` | what Ilyas is driven into (`CRASH`) |
| `spike/duel/bigblow.js` | the men's big blow (`BIGBLOW`), and `CH.big.stage`, which hands the game a sequence of theirs |
| `spike/duel/blows.js` | the men's ordinary blows (`BLOWS`) |

**A sequence decides nothing.** The hit, the damage, the balance, a fall, a kill: the game's, settled before any of it is drawn (`resolveAttack`). A
sequence takes the place of the plan (`planAttack`), and its one landing is at `Timp`. What is new for the rules is where the two of them stand
afterwards. Its choices come from the seed the blow was thrown with (`mulberry32(res.seed)`, `animDice`), so the same seed and the same commands are
the same fight, drawn or not (duelpage holds it).

**His blows.** `compose` picks beats slot by slot (in, mid, turn, cut or end, part or after; for a blow that comes to nothing, ans and rec), each
beginning from where the last one left both bodies (`sheet`: `me`, `him`, `at`, `go`). A beat (`B`) has `can`, `want` (its weight and its reason), `for` (by
command) and `do`. `LEAN` adds the man's state. What he has seen in this fight counts against it (`MEM`). Flow spent makes it longer (`regain`). `CHOREO.log`
says which beats and why. The game keeps the blow where the sequence cannot have it: a man on the floor, a clinch, a mount, across the table, an aimed
drive.
- *Endings that kill.* His own, and each of the 22 special kills that is made at a standing man (`k_<name>`, read from `FEEL.book.KILLS` and put where the
  sequence has got to). Whether a head comes off is the game's own chance (`finVar`, .6 for a Slash, .4 for an Overhead, .25 for a Sweep; `c.head`):
  then an ending with `head:true` is as good as certain, and otherwise unlikely. They had all gone while the sequences were sketched, and he missed them.

**The dining room's rules.** The top of duel.js has the table of what each command is for; every number is in `N`, and every number of a blow is an entry
in `RULES` (src "New rules"). No command is the answer to a state: "always having one clear right choice makes things feel too linear". Each is good at one
thing and pays for it in time or balance. A man can wind up a big blow (`_duW`, then `_duB` as it lands): killed, broken, put down or hit with an Overhead he is
stopped; Hold steps back from it. The men keep to the plan shown over them. Three answers to a blow: the surest plain one, the Counter, and the Ward
where it is worth its Aether; which plain one is surest against a big blow goes by the weapon (spear slip, dagger parry, club step back). Flow is spent, all of it or none.
No stances: whip, blade or hilt by distance. His rank in the Sareth cut is his skill. The men have half as much health again.
- *What the panel says is so.* Checked over 80 fights: a chance on a button holds the man's own answer to it, and every number in the answers' window is the
  chance that it works. Time on the clock is only what is shown (the base game's hidden delays are off here). Who acts next is right about three times in four.
- *Tuned headless.* A thoughtful player wins about 95 fights in 100 and loses about a quarter of his health; the same command every time, about 80; at random, about 60.

**The men's blows.** `blows.js` makes each out of three parts: a start by what is in the man's hands and how far off he is (never the same one twice running), one
of the four blows (a slash can come up as well as across) met by the answer Ilyas gave and whether it works (`WORKS`, `FAILS`), and how it leaves the man
(`END`). About a second, so that the big one still stands out: that is ten sequences of its own, two to an answer (`S1` in bigblow.js).
- *Driven into something* (crash.js). What sends him goes by the weapon (`SEND`): the club does it by itself, the spear is booted off him, the dagger man runs
  him back with the blade in. The thing breaks when he gets to it: the game marks it as breaking when the blow lands, so it is stood up again till then
  (`CR.wait`) and a chair is held whole (`CR.held`). He is driven at full strength until he lands, though the game has him down already (`knockUntil`). On an
  upright phone the picture goes with him (`CR.see`).

**Not in it.** The blow that kills Ilyas, and what is done at arm's length with no weapon (grabs, elbows, knees, shoves), are the game's own. The spells and
the room's moves cost and do what they did, and the auto does not weigh them. The Wire drill, Short Hand and one arm are not in the dining room's rules. Every
other fight keeps the older rules, stances and panel, with his blows as sequences: putting them under the new ones means balancing each again. The numbers were
tuned by headless fights and not by players, and no phone has been timed.
