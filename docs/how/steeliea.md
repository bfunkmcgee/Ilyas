# How Steeliea fights

**What it is (V153).** Steeliea Razorgrove has a way of fighting of her own, in every fight she is in: low on hands and feet like a tiger, with both
knives, her heels, her legs and a thorn wire. Sketched with him on 29 and 30 December 2026: "I imagine her moving low like a tiger, a acrobatic style
where she lunges and summersaults forward for strikes, hunting like a predator". He chose the low stance over a raised one, and "I love the way she
moves and attacks". Her figure and her knives are in [figures-3d.md](figures-3d.md); how sequences work at all is in
[combat-sequences.md](combat-sequences.md), which hers follow.

**It decides nothing.** The hit, the damage, the costs, a grab, a throw, a fall and a kill are the game's, settled before any of it is drawn. What is
hers is which of her moves shows it, and where the two of them stand afterwards. No entry in `RULES` is hers. The player picks Slash, Thrust, Overhead,
Sweep or Grab as for anyone, and she picks the move (his word, 30 December 2026: "Keep it that way").

## To use her in a scene

A fighter named `Steeliea` with a dagger (`weapon: 'dagger'`; seed 7391, skill 5 is how she was made and tried) fights this way by herself, for or
against Ilyas. Nothing else has to be asked for. The knives, the thigh rig, the reel on her wrist and her heels are parts of her (silver.js).

- With `K.stow` true, or with her weapon knocked out of her hand, she stands and fights like anyone. `yield* thighAct(K, true)` draws both knives,
  `false` puts them back. She draws and sheathes them standing, where her hands are at her thigh, and goes down into her stance as the blades come away
  (`up`, prowl.js): low, her leg was not where her hand went.
- Beside Ilyas she is drawn as herself (`OWN_LOOK`, sk_castui.js); anyone else who fights beside him is drawn as Amri.
- **Against a machine** put `bloodless = true` on it: her sequences and Ilyas's then throw sparks and ring where they would bleed (`spray`, `wet`,
  sk_feel.js). The game's own wound and death are the scene's to keep dry (the ballroom does it in sk_ballfight.js); its own blow
  rings on a machine by itself (`sfxRoute`, sk_sfxui.js). A machine must not be a `beast` if
  her legs and the wire are to be used on it.
- What she leaves alone: a goblin or a lizard is not grabbed, wrapped or wired; a man thrown into a wall, a table or furniture goes the game's way.
- In a filmed scene she is posed like any other; `HUNT.force = {in, mid, then, cut, ans, out, after}` has her next blow made of the parts named (`''`
  for none, `then` a list of openings after the first), and must be set back to `null`. `HUNT.how` does the same for a dodge or a block of hers.
- `HUNT.on = false` turns all of it off.

## Where it is

| File | What it holds |
|---|---|
| `spike/phrase/prowl.js` | `HUNT`: her stance, every move, how she picks, her dodges and blocks, her grab, holds and throws, breaking loose |
| `spike/three/thornwire.js` | the wire in the round, and the reel on her wrist |
| `spike/three/leafblade.js`, `sk_leafui.js` | her second knife, made from his photograph: in the round, and its measures and painting |
| `spike/three/hunt_moves.js` | her catalog: every move, named, with a sequence that shows it |
| `spike/three/show_hunt.js` | her test page: the catalog with a picture for each, tapped to play (`python3 spike/three/build_three.py --hunt`, after a build) |

## Her moves

65 under what they are made with, and 8 long ones that run them together; the list with what brings each is hunt_moves.js. The parts are `HUNT.B`,
each `{slot, n, as, for, can, want, do}`: the slot it fills (`in`, `mid` an opening, `cut` the blow, `ans` when she is stopped, `out`, `after` a kill), its
words, the kind of blow it counts as, which commands favour it, when it can be done, how much it wants to be (with the reason) and what happens.
`HEELS`, `LEGS`, `WIRE` and `TWO` say which way of hers a part belongs to; the rest is the one knife.

**How she picks** (`choose`, `fair`). Of what suits the moment nearly as well as the best, she takes what she has shown least in this fight. Each fight
has favourites of its own from its first dice, and nothing is carried from one fight to the next, so the same seed is the same fight. On a critical
hit, three times in four, a second opening of another kind goes in behind the first; the same on a kill, and up to two more on the last man standing.
She grabs one turn in five that she could (`HU.grabs`: "Have her grab 20% of the time").

**The wire** binds and pulls and never cuts, to keep it apart from Ilyas's blade. It carries no rose: her work for the Roses is a secret. A bound arm can
still swing and a bound leg still walk; anything else would be a rule.

**Her heels** are steel (`C.pin`, violet.js `pump`). In the rules a heel's blow is the knife's.

**To add or change a move:** the part in `HUNT.B`, an entry in hunt_moves.js with its `k` (duelpage fails if a part has none), look at it on the page, and a
new picture on the sheet (`spike/three/pics/steeliea-moves.jpg`, nine across, in the order of the .json beside it; made by hand from the page).

## What it asks of the rest

- A pose may carry `rot` (her body turned right over), `lg` and `aim` (a leg by direction, a foot sent to a point), `ow` (which way the left knife
  points): sk_core.js, sk_ui.js (`sp.yaw`, a spin that stops half way).
- On a fighter: `prowl` (drawn from her pose while she is upside down), `hung` and `tossed` (he and she drawn from their poses together while she has him,
  and while he is thrown), `heels` (which heel is out), `thorn` (the wire). Nobody else's are ever set but by what she does to them.
- The wire is a small 3D scene of its own over the picture, with both bodies in it as shapes that hide it. It costs something only while it is out.
- Without the 3D (no WebGL, or `?three=0`) she fights the same way, painted, and the wire is not seen.

**Its checks** are in `duelpage` (sk_duel_page.js, "Steeliea") and `threepage` (the wire and both knives in 3D).

## Open

- The style's name, where in the world it comes from, and the names of its moves (the rake, the nail, the spool are working names). The second knife's name
  (`Leafblade` is a stand-in); its size beside Non Cado, its thickness and its other face are guesses.
- A heavy blow that is stopped can knock Non Cado out of her hand, and then she stands up and fights with her fists. Fighting on, low, with the second
  would be a rule, his to say. So would a wire that keeps a bound arm from swinging.
- Her walk outside a fight is still everybody's. In Ilyas's own sequences she is stood up like any man. A man may strike first as she comes in from far.
- No phone has been timed.

## At the masked ball

Her first scene (`duet`, on `claude/ballroom-guests`): beside Ilyas against Dozo and Domo, who are 2.1 and 2.2 metres tall. Tried on 31 December 2026:
in ten fights played by themselves 54 of her 56 blows were moves of hers. The rest are the game's own, as against anybody: a blow too quick to leap on
one who is down (`prey`). Either of them can knock Non Cado out of her hand; then she strikes with her fists like anyone for a turn or two, picks it up by
herself, and is herself again. Each of her 45 striking moves comes as near the two of them as it does a man. She climbs them, rides them down and throws them
by the neck. Both are `bloodless` (their body, sk_ballfight.js).
`duelpage` holds it.
