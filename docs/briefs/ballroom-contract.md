# The masked ball: the contract

What the five passes build on. The brief (`docs/briefs/ballroom.md`) says what is wanted and wins over this. This says how it is laid out, so six agents can work without asking each other. Change it in the same commit as the thing it describes.

Written with pass 1 (29 December 2026): everything named here exists and runs, rough. Deleted with the brief at the finish; what is worth keeping goes to `docs/how/scene-ballroom.md`.

## 1. Stages, flags, order

`lobby` (IX) → `ball` (X, The Masked Ball) → `wing` → `order` → `duet` → `lobbyback` → `office` (XI) → `gondola` → `officeback` → `roof` (XII) → `fall`.

| Stage | Scenes | Kind | Place (`S.arenaKey`) |
|---|---|---|---|
| `lobby` | 1: its `outro`, `walk`, `leave` | fight, then walk | `restaurant`, room `lobby` |
| `ball` | 2 `intro`, 3 `explore`, 4 exit `center`, 5 the rest of `explore` | walk | `ballroom` |
| `wing` | 6 | walk | `service` |
| `order` | 7 `intro`, 8 the fight; set piece `order:empty` | fight | `service` |
| `duet` | 9 `intro`, 10 the fight; set piece `duet:same` is 11; `walk`, `leave` | fight, then walk | `ballroom` |
| `lobbyback` | 12 | walk | `restaurant`, room `lobby` |
| `officeback` | 13 (`beginFinale`, sk_finale.js) | the last scene | `restaurant`, room `office` |

The new stages are `part:'ball'`, give no XP (`noXP`), and only `ball` has a number. Its card is put up in the intro, after the reveal. A stage that fights and then walks has `walk(st)` (what `explore` gives), `leave(st)` and `leaveSkip(st)` (`storyCleared`, sk_story.js).

**Flags** (`S.story.flags`; each stage's `flagsOut` is what a chapter begun after it starts with):

| Flag | True from | False again |
|---|---|---|
| `coatOff` | the lobby's intro | |
| `masked` | the reveal | he drops it in the hallway (`wing` intro) |
| `danced` | the end of scene 4 | |
| `pistols` | the case is open | both are empty (`order:empty`) |
| `rune` | the desk | |
| `met` | Tuiolet's order | |
| `charged` | the charge is on Hallowell's door | |

What he has on him follows from these and is never set alone: `K.charge` is `'belt'` while `rune && !charged`; `K.holsters` while `pistols`; the mask while `masked`.

**Skipping.** Every scene ends in its own done function (`lockedDone`, `revealDone`, `danceDone`, `wingDone`, `caseDone`, `deskDone`, `orderDone`, `emptyDone`, `duetReady`, `sameDone`, `duetOver`), called at the end of the scene watched and as its skip. Whatever a scene leaves behind is set there. `putAt(f,x,z,fa)` moves somebody only if he is not there already.

**The lobby kept.** `lobbyKeep` (as he leaves) holds the room's own lists while the page is open, and plain data for the save (`savePart('lobby')`). `lobbyBack` puts back the one or the other, or makes a lost fight for a chapter begun late.

## 2. The ballroom

All of it is `BALL` in sk_ballroom.js, and nowhere else. x runs along the back wall, d is depth (0 on our side), heights are up from the floor. 86 units are a metre; a man is about 145. In 3D: the same x, y up, z = -d.

- The room (his word, 29 December: wider than the 2,200 it began at): 3,400 long, x -1250 to 2150, and 1,400 across. The back wall is at d 400, our side's at d -1000 (`BALL.near`), the ceiling at 780. The page looks in from about d 0, so only the films see our half of it. At both ends the back wall steps forward to d 206 and the ceiling comes down to 300 (x under -1030 and over 1930).
- Doors: the lobby's at x 2040 (88 by 170), the service door at x -1140 (70 by 154), both in the walls at d 206.
- The stair: middle x 450, 400 wide and a little wider at its foot, from d 164 to d 404, twelve steps of 15. The landing is 180 up, 560 wide, back to d 528 under an arch 300 high. The grand door at its back, 132 by 226. `ballH(x,d)` is the floor's height anywhere.
- The band's stage (`BALL.pit`; it was a pit till 30 December): x 752 to 1308, d 300 to 394, 24 off the floor, its front bowed out to d 252 (`pitEdge`), a rail 34 high along the bow. Its lift: x 1000 to 1240, d 306 to 390, from 190 down to 38 up. Over it a hatch in two halves that slides away under the boards as the lift starts (`hatchAt`). `ballH` puts whoever stands on the stage at its height.
- The ordinary chandeliers: two rows of seven, 430 apart, at d 150 and d -470, less the one before the great stair (it hung before Tuiolet's face).
- **The two that are not** (his idea, 29 December: "make two large metallic suspicious looking chandeliers in the ballroom. Have them transform into the robotic cybernetic Samurai and drop from the ceiling for the fight"): `BALL.toys`, x 200 and x 700, both at d 80, their middles 400 up (`BALL.toy`), so they hang lower than the others, either side of the stair and before the statues. They are there from scene 2 on, in the films and over the walk.
- The statues, `BALL.statues` in this order: `moon` Asha-Thir x -50, `judge` Ith-Serak x 170, `hand` Meireth x 730, `lamp` Naruq x 950. All at d 186, a foot 50 wide and 44 high, 214 of figure on it. In the fight each is a prop, type `statue`, `ix` 0 to 3.
- The fight: x -60 to 960, no deeper than d 138.
- The places (`BALL.at`): enter, masked, center (scene 4 starts), dance (450, 96), her (Steeliea at the stair's foot), part, service.
- `XR` and `XL` (sk_ball.js, ball.js) are how far out the two ends are from where the first cameras were set: what is framed on a door is written with them.

**How it looks** (30 December, a sketch: he has not passed it). Made of pictures, from the four he sent ([docs/art/README.md](../art/README.md), "The ballroom"). One model at these measures, in `docs/art/ballroom/` (its README says how), gives:

- the page's pictures, `envx/art_ballroom.js`, drawn by `pictured` in `envx/env_ballroom.js`: the room in eight pieces, the rails, each god whole and broken and what each does to the floor, the broken floor, the band's stage (what stands before the players: `pit`), its hatch and its lift (what is behind the modern band: `lift`, before them: `liftk`), what shows through each open door (`pwayL`, `pwayR`), the chandelier, what was left lying;
- the films' room, `envx/art_ballset.js`, drawn by `Hall` in `spike/three/hall.js`: the same faces, each showing what the page's pictures saw of it, our half of the room from its own pictures, a floor that mirrors, and the gods with the light painted on them.

Until the pictures are in, and where they cannot be had, both fall back to the grey room. The two are loaded for `ball`, `duet` and the stages beside them (`WAY`, `envx/env_pics.js`).

What was added to the layout, for the look alone (nobody walks there): the stair divides at the landing and goes up both ways to a gallery along the back wall, 345 up at the sides and over the band, 520 over the grand door, where a second door stands. Nothing on the floor moved.

The band is drawn among the people by depth: `envItems` (sk_ballui.js) gives `kit` and `pit` a depth each, and `band()` in `envx/env_ballroom.js` draws them. The two ways in are different on purpose: his, on the right, is the house's front (green marble, sunburst doors, half a sun lit over them, a runner); the service door, on the left, is steel, with a reader and an eye. Behind each is a short passage of its own, seen when it opens. They are not the service hallway or the lobby themselves.

A change to `BALL` changes the model too: run its scripts again.

**Its states** (`S.ball`). Pictures and the solid room show these and nothing else:

| Field | What |
|---|---|
| `look` | `'full'` the ball, `'dim'` everyone gone |
| `lookK` | 0 to 1: how far the red has come in, over either |
| `lookG` | 0 to 1: the same in green, in the dance battle. The two add up to 1 at most. In the emptied room either one brings the lamps most of the way up again (`now`, hall.js) |
| `people` | `'mingle'`, `'lines'`, `'dance'`, `'after'`, `'gone'` (since `t0`) |
| `lift` | 0 to 1: the band's lift |
| `door` `{v,t}` | 1 the service door opens at t, 2 the lobby's |
| `grand` | when the grand door was thrown open by somebody running out: half a second |
| `gate` | `{t, shut, lit}`: when the great door begins to open as it should (6.4 s), when it begins to shut (3 s; none if it stays open), how light the hall behind it is (1 if not said). `gateAt(t)` reads both |
| `court` | the Peacemaker's entrance (sk_peace.js): when the door begins (`t`), her way, when each of her steps comes down, when the band stops, where everybody stands. While it is there `crowdScene` is `courtScene`, and `courtRed(x,y,d,t)` says how red a place still is |
| `cracks` | `[{i,x,d,t}]`: where the warriors landed |
| `toys` | the two warriors themselves: in `ball` two fighters in no list of the game's, in `duet` the stage's own two foes |
| `wake`, `up` | when the chandeliers were woken (null: they hang); which warrior is on his feet and the game's own |
| `down` | `{ix: when}`: statues that are broken |
| `dance` | `{id, D, map, t0}`: what is being danced |

So the pictures needed are: full, red over full, dim, red over dim; the floor whole and cracked at (200, 80) and (700, 80); each statue whole and broken.

**The service wing** is `WING`: the hallway x -14 to 900, the office x -480 to -20, d 206, ceiling 252. The door to the ballroom x 826. The desk x -318, d 112. The case on the back wall x -128. Four slabs of cover come out of the walls (`WING.cover`: x, from d, to d). Its state is `S.wing`: mask, case, guns, charge, cover, door.

**The lobby's new doorway** is `LOBBY_WAY`: x -60, 78 by 158, left of the lift. `S.lobbyWay` is how far it stands open.

## 3. The people

| Who | In the code | Now |
|---|---|---|
| Steeliea Razorgrove | `Steeliea` (`LADY_KEY`), `S.ball.lady`. An npc at the ball, an ally in `duet` | final |
| Tuiolet Hallowell | `Tuiolet` (`STAR_KEY`), `S.ball.star`, `S.wing.star` | final |
| The dancers | `m0`..`m43`, `w0`..`w43`: twelve couples along the front with Ilyas and Steeliea in the middle, 32 more in three rows on our side of them. Couples 0 to 3 talk till the flute, the rest already dance | couples 0 to 3 the second twelve and the six; the rest made up, no two alike |
| Other guests | `g0`..`g10`, in the groups of `GROUPS`; `f0`..`f17`, in threes by our windows, seen in the films only | the six and the second twelve near Ilyas; the rest made up |
| The guest who loses a mask | `mark` | the navy coat |
| The fifteen everyone looks at | `cobra` at 1726, `stag` at 1450, `peony` at 1206 and `koi` at 806, on his way to the stair; `magpie` at -148, `princess` at -332 beside `prince` at -412, `orchid` at -662, `pheasant` at -788 and `viper` at -1010, on his way to the service door; a row further back `beetle` at 1792 (d 246), `moth` at 1664 (d 250), `peacock` at -490 (d 244), `fox` at -725 (d 244) and `envoy` at -945 (d 248), the last before the door. Each alone, all through the ball | made for them (`spike/three/standouts.js`, `princes.js`, `wilds.js`, `scaled.js`, `sheer.js`, `wings.js`, `lords.js`, `moth.js`) |
| The band leader | `leader`, part `flute` | made for him from his picture (`spike/three/band.js`), with his flute |
| The ensemble | `viol1`, `viol2`, `cello`, `harp` | all four made for them from his pictures: the two violins (`band_v.js`), the cello (`players.js`), the harp (`harpist.js`; the harp itself is in the picture of the stage). The cello and the harp sit |
| The modern band | `drums`, `bass`, `gtr1`, `gtr2`, `decks` | made for them from his pictures (`spike/three/groove.js` and the files beside it), with what they play; no masks. Each has a pose of his own (`bandPose`, sk_ballroom.js) that keeps the beat |
| The executives | `exec1`..`exec4`; `exec2` the saleswoman, `exec3` the land baron, `exec4` the climber | three made for them from his pictures (`spike/three/board.js`, `board_m.js`); `exec1`, the chairman, made up till he has his own |
| Tuiolet's bodyguards | `watch1` the broad one with the steel hand, `watch2` the lean one | made for them from his pictures (`spike/three/watch.js`) |
| The sleeping guard | `Guard`, `S.wing.sleeper` | lobby crew |
| The five elite guards | `Elite guard A`..`E` | lobby crew |
| The two warriors | `Dozo` (the long blade): 212 cm, broad; `Domo` (the glaive): 224 cm, thin | their own figures, from his two pictures (below) |

**The warriors and their chandeliers** are one thing. They are built from his two pictures of 29 December ([docs/art/README.md](../art/README.md), "The two warriors"): machines from head to foot, one broad and slatted, one thin and wound in cable. Each has his own chandelier and changes in his own way (his word: "create a way for each of them to uniquely transform from a chandelier"). On 30 December he said: "Make them look more robotic and make sure the swordsman head is not visible in chandelier form". So their steel is polished, their faces are plates round two lenses and a jaw on a pin, their joints are geared with a ring of light in each, their rams go in and out as they bend, and what is plate on them hangs at their sides and backs so that the works show from before.

- **The first, the long blade** (`chaperone_a.js`), hangs head down by his claws from a ring. **No head is to be seen on him, from anywhere**: it is shut away in his chest and not drawn (`T.out` 0). At the bottom is a closed bowl of six black plates, which is his collar, and the grip of his sword hangs out of the end of it for the drop. Eight curled branches stand round his chest with cables slung between them, and the four leaves above are his coat. **He shuts.** A fire catches in the bowl and its seams light; the ring of branches closes round to his back like a hand of cards; the cables drop slack and are drawn in; the leaves slam down his legs slat by slat; a hand comes round for the grip and draws, and the blade comes out of the bowl burning; he lets go with his claws, turns over and lands on a hand and a knee, with a lid where his head should be. Then the collar opens with a breath of steam and his head comes up out of him, the horns down before his face like a visor; they swing up and catch, his eyes light, and his jaw opens on the fire in him.
- **The second, the glaive** (`chaperone_b.js`), is drawn in round the shaft of it, which is the stem. Forty plates make the bud and eight jointed arms hold the candles. **He opens.** The plate over his face lifts and he looks out; the bud bursts; he lets himself down the shaft while the plates climb onto him one after another and the arms fold up over him like an umbrella; the edge of the blade catches, burns through what it hangs by, and he comes down on his feet with the butt of it first.

**Who they are** (settled, his word of 30 December). **Dozo** has the long blade and **Domo** the glaive: Japanese for please and thank you, which nobody explains on screen. The names, and nothing else, are his exception to the brief's "Samurai ... never appear on screen". They are machines, Tuiolet Hallowell's bodyguards and enforcers, and they are recurring characters.

- **They come back.** Tuiolet rebuilds them after each defeat, off screen and between chapters, and the repairs show. So both can be destroyed in scene 11, which is the dance battle now (`sk_battle.js`, `sk_battleui.js`; `docs/open-sketches.md`). While somebody else has hold of them they speak as "Dozo and Domo", in green, and both jaws move.
- **The running joke:** they are always in a scene beforehand, disguised as ridiculous objects. The chandeliers are the first time.
- **The disguise comes before a fight, never after one.** Once beaten they stay down for the rest of that scene. (He turned down two coat stands by the door after the ballroom fight: they had just been defeated, and could not have got there without running past the pair who beat them.)
- **Her line as they rise** (scene 9): "Please see our guests out. / Please and thank you! ♥". The heart is his. "Please" falls on Dozo getting up, "thank you!" on Domo. It replaces "Every ball needs its chaperones." In code `BALLSAYS.drop2`; a line break in a spoken line shows, and a heart in one is red (`.st-heart`).
- **Their own manners** (scene 9, straight after hers; his words, 30 December; `BALLSAYS.manners`, shots `e_please`, `e_thanks`, `e_manners`). Dozo: "Please expose your neck and arteries for a painless demise." Domo: "Thank you for your cooperation in your annihilation." Steeliea: "If manners could kill." Dozo's lines begin with please and Domo's with thank you. Their jaws move as they speak.
- **Proposed, not ruled on:** the sword is always the object's handle and the glaive its pole; nobody else finds them odd, and Ilyas spots them sooner each time; spotting them first gives him the first move; next places the Sump's lost property, Tarr's sale of the arm (LN11), Hallowell's funeral, and one innocent coat stand.
- **Kept for later:** the coat stand disguise (`spike/three/disguise.js`, `S.ball.stands`), on the test page only, "Two coat stands".

In the code they were `Chaperone A` and `Chaperone B` until 30 December; they are told by name now, `/^(Dozo|Domo)$/` (sk_ballfight.js, `toyOf` in chaperone.js). Work begun before that has to follow.

How it is laid out: `clockwork.js` has the shared parts (the atlas picture they wear, plates, cables, rams, wheels, the machine's face, flames, `Many`, `Cords`, and `Plasma`, the burning edge). `chaperone.js` has the weapons, `dress(T, S)` (every part anywhere between its place on the chandelier, `W.lamp`, and on him, `W.on`), `toyKit` and `lights`. `toys.js` is the hanging, the change, the fall and the landing, all worked out from `S.ball.wake`, and the picture of them over the walk (`onPage`). `TOY` (sk_ballroom.js) is when, one number for each of the two: `wake`, when he is woken; `open`, how long he then takes till he lets go; `fall`; `head`, when the first one's collar opens for his head; `up`, when he gets up. The second's own clock runs slower while the plates climb onto him (`SLOW`, toys.js): its .60 s is inside his `open`. The sounds of it are `TOYSOUNDS` (sk_ball.js).

Their blades are steel with an edge of violet plasma, which leaves a violet trail (`swept` in the kit). To the rules they are still `crew:toyblade` and `crew:toyglaive`, a longsword and a greataxe, with those reaches. Their flames are violet where every other candle is yellow. They are inked, in a room that is not. Their steel is the ink's own `polish` (`ink.js`), which nothing else wears: hard bands, light or dark, that run down what stands upright. They do not bleed: sparks (sk_ballfight.js). No moon, no sun and no writing on them: those are too near the lore's own signs.

The crowd is `GUESTS` and `STAFF` (sk_ballroom.js): `{id, r: 'm' or 'w', h, col, hair, mask 0 to 5, late, part, fit, look}`. `crowdScene(t)` gives `{rows, list}`: `rows` are the bodies that differ (six for all the dancers), `list` is who is where in which row. `spike/three/crowd.js` draws them all, one call for each of the six guests there are (`spike/three/guests.js`: `fit` 0 to 2, three men and three women). A guest who has to act (an eye roll, a line) needs a figure of his own. There are two bodies of each, a full one (9 to 12 thousand triangles) and a light one (about 2) for whoever stands more than 300 off in a filmed shot (`FAR`), and for everybody on the page while they are small there (`SMALL`).

**Another guest** is one more function in `FITS` (guests.js), made of the same parts (`Man`, `Woman`, `Head`, `lock`, `tied`), a line of colours in `DRESS` (sk_ballroom.js) and his patterns in `atlas`. `SETS` and the threes in crowd.js count them. Coats' skirts and gowns are not tied to the legs: crowd.js hangs them from the hips over wherever the legs are, so they drape over a raised knee and hang straight from it.

**The second twelve** are `GENTS` (gents.js) and `LADIES` (ladies.js), `fit` 20 to 25 of each sex, their colours in `DRESS.m2` and `DRESS.w2` (six colours each: coat, waistcoat, trim, mask, hair, skin). They wear one picture between them (`atlas2`, twelve.js) on a material of their own that is otherwise the crowd's (`two`, crowd.js), so they cost no phone another picture. Whole they are 21 to 34 thousand triangles. Who wears what is `NEAR` under `GUESTS`: near where Ilyas walks each of the six and of the twelve stands once in his picture's colours, and -1 is a made-up guest. In a cape a man talks with his hand low (`cape`, `crowdPose`).

**The made-up guests** are the lines of `DRESS.made` (sk_ballroom.js), `fit` 40 and up: who, the parts by name, the face, the mask, the cloths and their patterns, the colours, and eight numbers that bend the face. `Folk` (`spike/three/made.js`) draws them. The parts are functions in `made_w.js`, `made_m.js` and `made_h.js` (heads, hair, masks); each is made once for each sex, whole and light, into one shared buffer, and a guest is only a list of which of its triangles are his, and a row in a small texture of numbers. So another guest is one more line, and a part changed is changed on everyone who wears it. The patterns and the thirty-two faces are drawn once in `made_pic.js`; the faces are `faces_new.js`, made and not written. Each is 18 to 32 thousand triangles and one draw. They are built a slice a frame, about three seconds for all, and nobody of them is drawn before all are there. The band and the two bodyguards are not among them: they wear the six's clothes in colours of their own.

**A guest there is only one of** is a line in `ONES` (standouts.js), `PRINCES` (princes.js), `WILDS` (wilds.js) or, for a woman, `SCALED` (scaled.js): his stance, a case of his own in `crowdPose` that he is made standing in (`b` below nought) and breathes about, a line in `DRESS.m` or `DRESS.w` (fit 3 and up) and a `pose` on his place in `GUESTS`, which also keeps Ilyas from walking through him (`train`, `trail`: how far what is trailed lies out to the left and to the right; `neck` in his stance: how far round he may look). His cloth can go on and on over him (`tile` 1 the scales, 2 the damask, 5 beads on a string) or lie on him once (3 in his own colours, 4 and 6 painted, 8 lace with holes right through it). A sheet with `veil` is sheer: it is drawn after the rest of the crowd, over whatever is behind it, and has no ink lines. Whole they are 34 to 70 thousand triangles, far off 3 to 5.

**Sorrel** (`spike/three/sorrel.js`) is made like a guest there is one of and is not one: `own` on her line gives her a material and pictures of her own, so she costs the guests' shader nothing. `crowd().ready(true)` makes her ahead of time; `crowdPose('sorrel')` is how she stands, `fit` 10 of the women in `DRESS`.

Nobody wears all white. The gods' "-Vel" names and their true sigils appear nowhere, in text or in the pictures. The statues are not named on screen.

## 4. The dances

`sk_dance.js`. Where anybody is at a beat follows from the beat alone: `DANCE.danceAt(D, b)`. A foot rests on its beat because the beat is where its step ends. It is on the game's clock, so sound off, a pause or a skipped frame changes nothing.

**A beat map**, one for each track:

    {id, meter, bpm, src, beats: [seconds from the track's start, one for each beat], down: [which of them begin a bar], marks: {name: beat}}

`BEATS.waltz` (3/4, 16 bars), `BEATS.groove` (4/4, 16 bars) and `SAME_BEATS` (4/4, 8 bars) are click maps at 96 a minute (`DANCE.clickMap`). A song's map takes the same place and the same form: `src` is its file, `beats` its analysis. Tempo may wander; nothing assumes it is steady. `DANCE.timeOf(map, b)` and `DANCE.beatOf(map, t)` turn one into the other.

**The named moves** (`DANCE_STEPS`), in the order they are danced:

- `WALTZ`, 48 beats: `honours` 6, `box` 6, `natural` 6, `box`, `natural`, `promenade` 6, `sway` 6, `under` 6.
- `GROOVE`, 64 beats, 8 each: `bounce`, `rock`, `prowl`, `glance`, `roll`, `hits`, `twirl`, `dip`.
- `CODA`: `rise` 4 (he brings her up), `bow` 4.
- Scene 11, `SAME`: `prowl`, `roll`, `twirl`, `dip`, then `rise`. The same moves, not copies.

A move is `{beats, go, m, w, join, bounce}`, explained at the top of the file. `danceNew(seq, {m, w, own, x, z, turn, travel})` makes a dance; `own` is what one of the two does otherwise, by `'move#index'` (`LOST`, sk_ball.js: how he struggles). `danceAt` gives for each of the two `{P, C, u, f, r, head, H, A, toe, K, look, th, ts, weight}`: hips, top of chest, the ways they go, hands, ankles, feet, where they look.

Everything in time reads the beat: the steps, the crowd, the musicians' hands (`crowdPose`), the click (`CLICK`, sk_ballui.js) and the cuts (`cutOnBeats([[beat, shot], ..., [end, null]], map)`). Lights in pass 3 do too.

Sound events: `S.hooks.ball(k, v)` with `music` (`waltz`, `groove`, null), `flute`, `lift`, `fade`, `hear`, `statue`, `toy` (`TOYSOUNDS`, sk_ball.js, and `creak`). The songs' loops step out by themselves for `ball`, `duet` and the walk out of the lobby (`MUSIC.out`).

## 5. The shots

`SHOTS` in `spike/three/ball.js`, by name: `b_` the reveal, `d_` the call and the change, `w_` the waltz, `g_` the groove, `p_` the parting, `e_` the empty ballroom, `h_` somebody else in the two machines, `v_` their half of the dance battle, `s_` ours, `t_` after it (`f_`, the same steps, are not used since). sk_ball.js says when each is up (`ufilm`, `ballShot`, `cutOnBeats`) and gives the side-on camera that stands in where there is no 3D.

A shot is given `(t, d, R)` and says `{p, t, fov, who, roll, ...}`. `R` has the three (`k`, `l`, `t`), the men (`w`), the pair's middle and turn (`mid`, `turn`). Whoever of the crowd would be in the way at any time in a shot is left out of the whole of it (`inWay`). The `f_` shots stand where the `g_` shots of the same moves stood.

A shot made with `round` (it goes about the two of them as they turn) is looked along when it comes up: if a statue, the stair or a wall would come between at any time in it, the whole of it is taken from a little further round, or from their other side (`blind`, `SWING`). The others stand where they are written: after moving one, look along it.

A scene's last shot, `home`, settles onto the page's own view (`filmHome`). In the ballroom the solid room stands behind the page's picture until the lens is the page's (`behind` in ball.js; `solid` and `over` in page.js). When both have the same pictures nothing of the change will show.

## 6. The fights, for now

On the old rules (sk_ballfight.js). To stay, whatever the rules: the last guard and the last warrior cannot die before their scenes (`ballFloor`); Steeliea goes down and never dies, gets up by herself, and is nobody's to command; the fight is lost only if Ilyas falls; `throwInto(D, P, by, o)` sends a body through a statue. The first warrior is not put down before somebody has gone through a statue, and no one blow takes more than 28 in 100 of a warrior (`ball.big` in `RULES`). The two of them start back to back in the middle (`TOGETHER`) with a warrior on either side. In the fight the ground ends at `BALL.fight` (`duetReady` sets it, `sameSteps` and `duetOver` give the room back). Commands of its own: `teamthrow` (the player's, in the team slot, when she is well placed) and `hurl` (a warrior's, his plan says so). To be replaced by pass 4 and 5: everything else.

## 7. Whose file is whose

| Agent | Files |
|---|---|
| Story | sk_story.js, sk_ball.js (stages, walking, lines, skips, the lobby kept), sk_finale.js, sk_finaleui.js |
| Places | envx/env_ballroom.js, envx/env_service.js, the lobby's new end, `docs/art` |
| Sets and camera | spike/three/ballroom.js, spike/three/ball.js, spike/three/toys.js, what the filmed lobby needs |
| People | spike/three/crowd.js, guests.js, mask.js, duo.js, clockwork.js, chaperone.js, chaperone_a.js, chaperone_b.js, the new models, faces; `GUESTS` and `STAFF` in sk_ballroom.js |
| Music and dance | sk_dance.js, the beat maps, the sound half of sk_ballui.js |
| Fights | sk_ballfight.js, spike/duel, the commands' numbers |
| The lead | sk_ballroom.js but for the people, sk_ballui.js but for the sound, spike/three/game.js and figure.js, the test page (spike/three/show_ball.js), this file, build.py |

A change to somebody else's file is asked for, not made. Pushes go through the lead.

## 8. Looking at it

- The test page: `python3 build.py && python3 spike/three/build_three.py --ball`, then publish `spike/three/out` (index.html and `pics/`) to the private artifact named in `docs/open-sketches.md`. A button for each scene, one couple on the beat, the crowd with the frame time, and every line numbered to read. It has the pictures from the lobby to the fall (85 of the 160 in `pics/`: a new place's are added to it) and a hundred of the sounds. Never to the game's own page.
- A film of a scene: `node uiwork/film.js <out> ball --scene center --fps 12` (`intro`, `center`; `duet` has `intro` and `same`; `order` has `intro` and `empty`).
