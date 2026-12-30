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
- The band pit: x 760 to 1300, d 300 to 394, a rail 34 high. Its lift: x 1000 to 1240, from 190 down to 16 up.
- The ordinary chandeliers: two rows of seven, 430 apart, at d 150 and d -470.
- **The two that are not** (his idea, 29 December: "make two large metallic suspicious looking chandeliers in the ballroom. Have them transform into the robotic cybernetic Samurai and drop from the ceiling for the fight"): `BALL.toys`, x 200 and x 700, both at d 80, their middles 400 up (`BALL.toy`), so they hang lower than the others, either side of the stair and before the statues. They are there from scene 2 on, in the films and over the walk.
- The statues, `BALL.statues` in this order: `moon` Asha-Thir x -50, `judge` Ith-Serak x 170, `hand` Meireth x 730, `lamp` Naruq x 950. All at d 186, a foot 50 wide and 44 high, 214 of figure on it. In the fight each is a prop, type `statue`, `ix` 0 to 3.
- The fight: x -60 to 960, no deeper than d 138.
- The places (`BALL.at`): enter, masked, center (scene 4 starts), dance (450, 96), her (Steeliea at the stair's foot), part, service.
- `XR` and `XL` (sk_ball.js, ball.js) are how far out the two ends are from where the first cameras were set: what is framed on a door is written with them.

**Its states** (`S.ball`). Pictures and the solid room show these and nothing else:

| Field | What |
|---|---|
| `look` | `'full'` the ball, `'dim'` everyone gone |
| `lookK` | 0 to 1: how far the red has come in, over either |
| `people` | `'mingle'`, `'lines'`, `'dance'`, `'after'`, `'gone'` (since `t0`) |
| `lift` | 0 to 1: the band's lift |
| `door` `{v,t}` | 1 the service door opens at t, 2 the lobby's |
| `grand` | when the grand door opened |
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
| The dancers | `m0`..`m43`, `w0`..`w43`: twelve couples along the front with Ilyas and Steeliea in the middle, 32 more in three rows on our side of them. Couples 0 to 3 talk till the flute, the rest already dance | crowd stand-ins |
| Other guests | `g0`..`g10`, in the groups of `GROUPS`; `f0`..`f17`, in threes by our windows, seen in the films only | crowd stand-ins |
| The guest who loses a mask | `mark` | crowd stand-in |
| The band leader | `leader`, part `flute` | crowd stand-in |
| The ensemble | `viol1`, `viol2`, `cello`, `harp` | crowd stand-ins |
| The modern band | `drums`, `bass`, `gtr1`, `gtr2`, `decks` | crowd stand-ins |
| The executives | `exec1`..`exec4` | crowd stand-ins |
| Tuiolet's bodyguards | `watch1`, `watch2` | crowd stand-ins |
| The sleeping guard | `Guard`, `S.wing.sleeper` | lobby crew |
| The five elite guards | `Elite guard A`..`E` | lobby crew |
| The two warriors | `Chaperone A` (the long blade, tall horns), `Chaperone B` (the glaive, broad horns): 212 cm, broad | their own figure (`chaperone.js`), first look; to be rebuilt, more robotic (below) |

**The warriors and their chandeliers** are one thing (`spike/three/chaperone.js`). A chandelier is a warrior hanging head down by his feet: his helmet is the bowl at the bottom, his shoulder and skirt plates are the petals, his legs are the column, and the eight branches with their candles go on his back. Every part has a place on the chandelier (`lamp`) and one on him (`extras`); `asLamp` has each anywhere between. `spike/three/toys.js` is the hanging, the waking, the fall and the landing, all worked out from `S.ball.wake` and `TOY` (`open` 2.0 s, `gap` .30 between the two, `fall` .62), and the picture of them over the walk (`onPage`). Their flames are violet where every other candle is yellow. They are inked, in a room that is not. They do not bleed: sparks (sk_ballfight.js). Their weapons are `crew:toyblade` and `crew:toyglaive` (a longsword and a greataxe to the rules).

**They are to be more robotic** (his word on the first picture of one standing, 29 December). He makes pictures of them in Midjourney from the two prompts here, and `chaperone.js` is rebuilt from the ones he picks. The rest is proposed until then: a machine from head to foot, its frame, pistons and ball joints in sight at the neck, elbows, waist and knees; cables where the laces are; heavy legs and feet; a fiercer mask; a chest of strips with the light between them and not one lamp; plates near black with worn edges; the second one wider, to tell the two apart. The horns and the eight branches stay whatever is picked, because the chandelier is made of them. No moon and no sun on the helmet: both are too near the lore's own signs.

The long blade:

```
Towering combat robot shaped like a samurai in full armor, a machine from head to foot, every part metal, full body, standing, three-quarter front view, whole figure in frame with space around it, broad shoulders tapering to a narrow mechanical waist, visible steel frame with hydraulic pistons and ball joints at the neck, elbows, waist and knees, braided violet cables lacing its armor plates together, near-black lacquered steel with worn silver edges and thin gold trim, chest of overlapping horizontal strips with violet light leaking between them, large hanging shoulder plates, long heavy legs in thigh and shin armor on split-toed steel feet, ribbed helmet with a flared neck guard and two tall slender gold horns tipped with violet flames, snarling steel war mask with high cheekbones, long fangs and narrow glowing violet eyes, eight jointed brass chandelier branches fanned open behind its back, each ending in a candle with a violet flame, long curved sword held low in one hand, plain dark grey background, hard rim light, elegant and sinister, cinematic character concept art --ar 2:3 --raw --s 200 --no moon, sun, kanji, text, magenta
```

The glaive:

```
Towering combat robot shaped like a samurai in full armor, a machine from head to foot, every part metal, full body, standing, three-quarter front view, whole figure in frame with space around it, hulking and barrel-chested with arms as thick as pillars, visible steel frame with hydraulic pistons and ball joints at the neck, elbows, waist and knees, braided dark crimson cables lacing its armor plates together, near-black lacquered steel with worn silver edges and thin gold trim, chest of overlapping horizontal strips with violet light leaking between them, large hanging shoulder plates, thick legs in thigh and shin armor on broad split-toed steel feet, ribbed helmet with a flared neck guard and two broad gold horns sweeping out to the sides, tipped with violet flames, steel war mask with a heavy jaw, upturned tusks and narrow glowing violet eyes, eight jointed brass chandelier branches fanned open behind its back, each ending in a candle with a violet flame, long glaive with a heavy curved blade planted upright beside it, plain dark grey background, hard rim light, ornate and brutal, cinematic character concept art --ar 2:3 --raw --s 200 --no moon, sun, kanji, text, magenta
```

The crowd is `GUESTS` and `STAFF` (sk_ballroom.js): `{id, r: 'm' or 'w', h, col, hair, mask 0 to 5, late, part}`. `crowdScene(t)` gives `{rows, list}`: `rows` are the bodies that differ (six for all the dancers), `list` is who is where in which row. `spike/three/crowd.js` draws them all, one call for the men and one for the women. A guest who has to act (an eye roll, a line, a mask pulled off) needs a figure of his own. There are two bodies of each, a full one and a light one for whoever stands more than 330 off in a filmed shot (`FAR`): real clothes need both.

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

Sound events: `S.hooks.ball(k, v)` with `music` (`waltz`, `groove`, null), `flute`, `lift`, `fade`, `hear`, `statue`, `toy` (`creak`, `wake`, `branch`, `hoop`, `plates`, `drop`). The songs' loops step out by themselves for `ball`, `duet` and the walk out of the lobby (`MUSIC.out`).

## 5. The shots

`SHOTS` in `spike/three/ball.js`, by name: `b_` the reveal, `d_` the call and the change, `w_` the waltz, `g_` the groove, `p_` the parting, `e_` the empty ballroom, `f_` the same steps, `t_` after them. sk_ball.js says when each is up (`ufilm`, `ballShot`, `cutOnBeats`) and gives the side-on camera that stands in where there is no 3D.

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
| People | spike/three/crowd.js, mask.js, duo.js, chaperone.js, the new models, faces; `GUESTS` and `STAFF` in sk_ballroom.js |
| Music and dance | sk_dance.js, the beat maps, the sound half of sk_ballui.js |
| Fights | sk_ballfight.js, spike/duel, the commands' numbers |
| The lead | sk_ballroom.js but for the people, sk_ballui.js but for the sound, spike/three/game.js and figure.js, the test page (spike/three/show_ball.js), this file, build.py |

A change to somebody else's file is asked for, not made. Pushes go through the lead.

## 8. Looking at it

- The test page: `python3 build.py && python3 spike/three/build_three.py --ball`, then publish `spike/three/out` (index.html and `pics/`) to the private artifact named in `docs/open-sketches.md`. A button for each scene, one couple on the beat, the crowd with the frame time, and every line numbered to read. It has the pictures from the lobby to the fall (85 of the 160 in `pics/`: a new place's are added to it) and a hundred of the sounds. Never to the game's own page.
- A film of a scene: `node uiwork/film.js <out> ball --scene center --fps 12` (`intro`, `center`; `duet` has `intro` and `same`; `order` has `intro` and `empty`).
