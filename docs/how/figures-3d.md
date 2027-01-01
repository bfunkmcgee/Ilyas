# The 3D figures

Since V128 the people of the prologue, and since V146 those of Act I, are 3D models inked to look drawn, over the game's own 2D places (`spike/three/`; its README lists
the files). Asked for on 23 December 2026, sketched a group at a time to his word on each, and finished on the 24th.

- **What it is.** One more part of the published page (build.py `build_three`, `game_page`): three.js and the folder's files, bundled by
  esbuild into spike/three/out/three.js, made again when a source is newer. It comes after the skins and the drawn movement, so it has the
  last word on who is drawn how, and before options.js. `npm install` in the clone brings three.js and esbuild. test_page.html has none of
  it: the page suites and the look review draw the painted figures, and the 3D has a suite of its own.
- **How it gets into the picture.** It stands in for `KaelLook.draw`, `KaelLook.armPiece`, `CastLook.draw`, `BeastLook.draw` and
  `BeastLook.tailPiece` (game.js `install`): each figure is drawn on one WebGL canvas and set down where its painting would have been. So the
  rules, the ragdoll, the poses, the light, the finish, the shadows and the layers are the game's own and know nothing of it. The effects
  that follow a blade (the blur, the lit edge, the afterimages) are taken from the model while its man is 3D.
- **Who is covered.** Ilyas in the prologue, in the long coat or out of it, whole or not; the named cast; every ordinary man (field hands,
  bikers, police, the restaurant's, the street's, the guards); the goblins, whole or in two; Ixet and his tail. Since V129 the things too: the bikes and whoever rides one, the guns in their
  hands, weapons on the floor, the cuts in what everyone wears, the family's helicopter, the dining room's tank. Since V131 the
  carrier and the police cars, and the train and its places while they are filmed. Since V146 everyone in Act I. **Painted still:** the diners in
  the windows, the trucks, and in the Pit what is handled (the crate, the bucket, the cot's blanket, the satchel).
- **Ilyas gone over** (V157: "do a detail improvement pass on all his prologue models, he is the main character", 31 December 2026, then "Looks good"; the
  size of his head and the trim of his hair are his picks). ilyas.js is his kit; what is his alone is in two files beside it.
  - **His head** (ilyashead.js): sculpted (`ilyasFace`), his face a picture drawn on it (`faceTex`), long ears that lie back along the hair with gold bands,
    and hair in clumps combed back off a line on his brow (`brow`, `line`). `headK` .99, 8% smaller than it was. **The hair sets how large his head reads:**
    as first made it was too full and too low, and from the front his head read 24% larger than the size he had picked with the skull right to the
    hair's breadth. `threepage` holds the skull, how broad and how high the hair stands and how much brow is under it ("Ilyas, gone over").
  - **His clothes** (ilyascoat.js): the pictures for the coat, collar, sleeves, trousers, skirt, vest and bare arms, and what is laid on them in the round
    (`Laid`, `Cord`, `stud`): lapels, piping, buttons, the vest's plates. The trunk's normals point inward, so what stands off it is set with a minus.
  - What he needed of the shared body is asked for by a kit and nobody else's picture changed by a pixel (nine of the cast beside V153's): `legTex`,
    `collarTex`, `vestTex`, `armTex`, `armGrid`, `legGrid`, `yoke`, `creases`, `lean`, `fineFace: 3` (a dark face that keeps its lit edge: the .8784 in ink.js).
  - The Pit's Ilyas (gear.js) has the same head; his clothes there are as they were.
- **The arc-blade** (arcblade.js; made again in V157: "needs to look sharp and deadly"). Nine plates still, and its length, curve and hold are the game's
  (`LEN`, `G0`, `BOW`): change none of them. Dark steel hollow-ground to a white edge (`PRO`, `skin`; `toEdge` and `toSpine` how broad it is), seams on a slant
  so that each plate's corner is a tooth (`RAKE`), a thorn on the spine at each seam, folded flat while it is rolled up (`fold`), a claw guard. **Ground steel**
  is a finish of its own (the .96 in ink.js): hard bands by how each facet leans, and a thin cold light along its edge whatever the room's colour, because
  the dining room's gold one turned the whole blade gold. As it locks a glint leaves the point (`threadLight`, game.js; none with `reduceMotion`).
- **The people of the Pit** (folk.js, V146: "make all the characters in the next part after the prolog 3d", 29 December 2026, then "All looks good") are
  put together from the painter's own entry for each (`CastLook.CAST`, sk_pitcastui.js: its colours, hat, clothes), so a new person there, or a new
  roll of a beggar, a townsman or a child, has a figure without a line here, as long as what he wears is a kind folk.js knows. Three are not of a
  man's shape: an orc and a child are a man's face bent by a rule (`ORC`, `KID`; `warp` in model.js takes the eyes, the brows and the ears with it),
  Nim's head is carved as the goblins' are. A skin there is what the dark leaves of it: `lit` gives what it is in the light. The hoods and Nim are
  carved as the act's scenes open (`folkAhead`).
- **Steeliea Razorgrove** (silver.js, V150, from his picture of 29 December 2026; her story is Veil_lore LN12 to LN17). A main character to
  be, in no scene yet. Her head is her own (silverface.js: sculpted from a drawn profile, `own` in model.js `head`), her face a picture
  drawn on it (drawnface.js, `faceTex`). **The top half of her left ear is ornate silver**, cut off by the High Council as a punishment: `short`
  ends the ear, `tip` is the silver, set on her head as one stiff piece (`onHead`). Her loose hair is tresses.js, the bare leg `bareLegs`,
  the slit coat's two panels coat.js (`lens`, `ring`). All of it is asked for by her kit; nobody else's picture changed by a pixel (twelve of the
  cast beside V147). What she needed of the shared body was first made for Tuiolet (below).
- **Her knife, Non Cado** (V151: "Make the knife worn on the thigh of Steeliea", 29 December 2026, then "Looks good"), is his own, made from his
  photographs of it. Its measures and its painting are sk_noncadoui.js (`ArmsLook.NONCADO`); its shape in the round is noncado.js, made by hand
  from the same measures, where every other weapon is blown up from its painting (`MADE`, armoury.js). It is a dagger in every number.
  She wears it on her right thigh (`rig` and `extras` in her kit, thighrig.js): the sheath along the outside of the leg, its point toward the knee, the
  words Non Cado outward; a strap through the sheath's loop, another round leg and sheath, a short one up to the edge of her dress. All of it is laid
  on the leg as that is posed. `THIGH` (sk_arms.js) is where the game's side-on joints have it, `ARMS.own` makes it hers on either side.
  In a fight she draws it as any dagger is drawn. **In a scene, `yield* thighAct(K, true)` has her draw it and `yield* thighAct(K, false)` put it back**; while
  `K.stow` is true it is in the sheath. Three things keep her fist on the handle and the blade inside the sheath: her arm, which hangs straight at her
  side, bends for the reach (`hilt`); her hand comes away on a line that bows a little to the front (`bow`); the blade turns up to 6 degrees along the
  sheath's curve (`turn`). Without the first of them the point came out through the side of the sheath. Nobody else's picture changed: 31 moments
  of the prologue, Act I and the lab beside V150's, the same to the byte. How thick the knife is and how deep it sits are guesses: his photographs do not show them.
- **Her second knife** (V153: "I added a second dagger for her", from his photograph): sk_leafui.js its measures and painting, leafblade.js in the round. It is worn
  on the same thigh before Non Cado, which moved 7 degrees further round her leg to make room, and held in her left hand. She draws and puts away both at once
  (`THIGH.Steeliea.second`, sk_arms.js; `second` in thighrig.js; `left`, `across` and `along2` in figure.js). It adds no damage and no blow. How she fights with the
  two, her heels, her legs and the wire on her wrist: [steeliea.md](steeliea.md).
- **Tuiolet Hallowell** (violet.js, V152, from his picture of 29 December 2026; Auden Hallowell's granddaughter, Veil_lore LN16 and LN17). **A main
  character and an antagonist** (his word), in no scene yet. Her picture is where she began; three things since are his word over it: her face made to
  hold from every side and to be nobody's but hers beside Steeliea, her hair violet where the picture has it platinum, and her face round.
  - **Her head** is her own (violetface.js; `faceSheet` in silverface.js makes the mesh for both). WIDE, how broad she is at each height, and JAW, how low
    her face goes by how far round, are what make it round. `threepage` holds it: at the mouth as broad as .84 of its broadest, and more so than Steeliea's.
  - **Her face** is a picture drawn on it (`faceTex`, drawnface.js): one eye smoke-green (her right), one garnet, plum on the lids, thin brows with the
    left one lifted, a wine-dark mouth drawn up at her left corner. A light patch on a face over half red was taken for gold by the finish and cut out
    with a hard edge; `fineFace: 2` in a kit keeps a face skin all over, however light it is painted (ink.js, the .872 in a picture's alpha).
  - **Her hair** is two combed sheets either side of a parting high on her left (RIGHT and LEFT, the left going in a little under the right, or skin shows
    between them) and loose locks (tresses.js). `dyed` marks hair whose shade is violet: the finish turns any other dark hair brown in the shade.
  - The dress, the puffed and bell sleeves, the ring skirt with its frill, the bare leg and the heels were made for her in the shared body and are asked
    for by her kit alone. Nobody else's picture changed by a pixel (Steeliea and ten of the cast beside V151).
  - The dagger is a stand-in. Her page to turn her on is "Tuiolet in 3D: test" (artifact 2af9cf95-7255-495c-bb54-0931842a3ff9):
    `WHO=Tuiolet python3 spike/three/build_three.py`.
- **Dozo and Domo** (`claude/ballroom`, from his two pictures of 29 December 2026: docs/art/README.md, "The two warriors"; "I think that's awesome!"). Tuiolet's bodyguards and
  enforcers, recurring characters. Who they are, the running joke and its rules: docs/briefs/ballroom-contract.md, "Who they are".
  - **What makes them:** chaperone.js (what they share: kit, weapons, `toyKit(0)` Dozo, `toyKit(1)` Domo, `toyOf(F)` by name), chaperone_a.js (Dozo), chaperone_b.js (Domo),
    clockwork.js (plates, rams, wheels, the machine's face, cables, the burning edge). Polished steel is ink.js's `polish`, which nobody else wears.
  - **Their chandeliers and the change:** toys.js, timed by `TOY` (sk_ballroom.js). No head is to be seen on Dozo while he hangs (`T.out` 0).
  - **Another disguise** is a pose, where the parts lie, and what is hung on them: disguise.js is the example.
- **Ilyas with one arm** (gear.js, V146) is a kit for whatever `F.wear` holds, kept by what is in it; a new thing in the gear (sk_gear.js) wants its look
  there, and the check below fails until it is seen. The arm he has is his left, and it is the one the game fights with: he is made right-handed and
  mirrored (`q.mirror`, `zs` in figure.js), so in there index 0 is his left. Mind it in anything that goes from his frame to the room's by hand. While he
  is a figure the gear screen's picture of him does not wait for the painted skin's pieces.
- **What lies over the clothes** (drape.js, V146): a kit's `extras`, each set down on him once he is posed: a shawl over his shoulders and wherever his
  arms are, an apron laid on the skirt (never cloth of its own: two sheets on springs go through one another), straps, rags, shin guards.
- **Who only sits or stands about** (`idle`, `keep` in game.js, V146) is set down again from his last picture while no joint of his has moved a third
  of a unit and the view is as close: a quarter of a second at most. The beggars' row went from 1.6 times the dining room's cost to a little over it. Only
  a figure of the Pit that is `npc`; whatever else is drawn on such a man each frame would be lost with it.
- **The bikes** (bike.js, V129) are in the same picture as their rider, so each is before or behind the other as in the round; a bike
  nobody rides is drawn by itself (`alone`). Their outlines are the painter's. How they lean and steer: scene-ride.md.
- **The guns** (guns.js, V129), each in the frame its painter drew it in, held where the game has the hands: the rifle, the police
  pistol, the lobby's submachine gun, the old pistol of the man in white, the carrier's machine gun, the Sunfall. The butt sits in the
  pocket of the shoulder and his cheek goes down to the sight (`grips`).
- **What is dropped** (fallen.js, V129) is the same solid thing it was in the hand, turning as it falls and lying as the floor is seen. The arc-blade
  too since V157, locked, its stone trailing from the ring (`arcOf`). A weapon left in a body is still the painter's.
- **Cuts** (cuts.js, V129): each of the game's marks is held to its bone and drawn by the shader into whatever is worn there.
- **The helicopter** (heli.js, V129) is the Sareth family's own, from the author's lore (Veil_lore V.3.1, VII.0, VII.0.1): V-cells in
  a gold cage, gills that vent their heat, a live gold wire, a rune-rig round the mast in place of a tail rotor, no mark outside and
  the family's cup inside the door. The game's points (door, hub, lamp, gun) are the painter's. It is made as its scene opens. **The
  painted fallback** (envx/veh_heli.js) is still the old design with Hallowell's H on its fin.
- **The tank's glass** (glass.js, fracture.js, shards.js, V129): a solid pane that cracks from where the body hits, gives under the
  water behind it and falls in pieces, the water out of it with them, worked out as it happens. Drawing only: the game says when it is
  struck and when it goes (scene-lantern.md).
- **The fall** (film.js, set.js, blows.js, pit.js, V130) is filmed in the round: not a figure over a painted place but the whole picture, him,
  the tower, the Pit and what he strikes in it (scene-fall.md).
- **The train** (reel.js and what it films, V131) is filmed as the fall is, in three places (scene-under-the-city.md). Whoever is filmed
  walking is walked again for the camera (walk.js): the game's own walk is made to be seen from the side.
- **The carrier and the police cars** (carrier.js, cruiser.js, checkpoint.js, V131), and **the jump filmed there** (ram.js, block.js, town.js, blaze.js, V148): scene-checkpoint.md.
- **The opening** (dusk.js, country.js, V132) is filmed as the train is, out of doors: scene-opening.md. A rider in it is posed with where he
  looks and how his wheels go round given him (`T3.face`, `T3.run`).
- **The lobby** (volley.js, lobby.js, cape.js, lead.js, V133) is filmed as the train is: scene-lobby.md. His coat drawn across him there is a cloth of its
  own (`T3.cape`).
- **The window cleaners' platform** (hang.js and what it films, V134): scene-cradle.md. **The shot on the roof** (roof.js, V134): scene-fall.md. Whoever hangs, climbs or falls in them is
  held in the round (hold.js, weight.js), which the game's side-on joints cannot say. A film that hands over to a fight ends on the page's own view (home.js, page.js, V134:
  scene-under-the-city.md).
- **Before and after Qadir on Lamplight Street** (talk.js, V159; carry.js, V155; the street is lamplight.js): scene-lantern.md. alive.js, made for it, is what gives a held body weight, breath and limp limbs, and is for any scene.
  Three things a held body can ask for (hold.js) that only that scene does yet: `nape`, a neck that bends and carries the head (without it the head turns about its own middle and slides off the
  collar when he looks down and to a side); `palms`, a right hand for his open right hand (without it, it is the left one's shape, its palm turned out: so it is on everybody else);
  `heave`, his shoulders up as he breathes.
- **What a body does by itself** (life.js, V158: "do a motion pass across all cut scenes of the prologue and make the character motions feel more realistic and life like", with
  "Ilyas's hair flowing back as he rides", 31 December 2026). All of it is drawing: it is laid over a copy of the game's joints (`living`), and nothing in the game reads it.
  - **The hair** (`roots`, `Hair`; the bending is in ink.js's vertex shader, `hroot`, `hairB`, `hairF`). Every lock is a loft of its own, so its root and how far along it each point is are
    found from the shape: new hair needs nothing written for it. The sheet under his hair, hats and close caps are found the same way and stay still. A lock bends from its root and keeps
    its length, and lies on the skull (an egg there, `K`, `R`). It is on a spring, so it comes late and swings on. What moves it: the air of the place (`air`: the breeze by stage in `AIR`, the
    tunnel's by `S.scrollV`, the rotor's, blasts by `S.booms`), the pace of the bike, his own head going about, and `hair: [front, crown]` where a scene asks. **On the bike the air follows his
    head more than halfway as he turns it** (figure.js, `to`): blown from where the road is, it stood up and curled over his brow in the close shot. A forelock that lies into a strong wind is lifted
    and taken over the top; pushed straight back it went through his forehead and lay over his eye. It moves in fights too.
  - **In a prologue scene** (`PRO`, and only while `S.cut` or a film has him; it comes up and goes in under half a second): breath, deeper for a while after a fight; weight from one leg to the
    other; glances; whoever speaks (`S.say.who`) nods on the words he leans on and uses his free hand (`HANDS`, how freely; the beasts do not). `wide`, for the side-on scenes, makes all of it half as
    big again: from across the room it could not be seen. In the saddle he sits back as it goes and forward as it stops, and shakes with the road; a film that knows more of the machine under him
    says so in `T3.ridden` ({roll, dy, stand, fold, nod, go}: dusk.js and leap.js `gives`, ram.js).
  - A joint may carry `z` now, how far to his right (figure.js), and a coat `up` and `free` (coat.js): air under it, and more of its own ripple.
- **When it cannot be had** the painting is drawn in its place, a man at a time: no WebGL, a failure in the drawing (`THREED.err`, for the
  visit), the graphics card taken from a page put away (`THREED.lost`, until it is given back). The row "3D figures" in Options turns it off
  and is kept (`sk_look2`, `three`); `?three=0` does for a tool.
- **The figures there are** (figs.js). A figure is made the first time its man is drawn, 15 to 90 ms. When he has left the scene it is
  kept for the next man of the same look (`sig`: Ilyas in the next scene, everyone in a fight tried again), six at most, and what the card
  holds of the rest is let go. While the screen is black (`S.fade` 1) only one is made to a picture. Never dispose of a material: with the
  last of them goes the shader, built again at a cost. The goblins' heads and Ixet's are carved as the station's scenes open.
- **It keeps the rules.** Nothing it does is read by the game: the same seed gives the same fight, 3D or painted. three.js names its objects
  with `Math.random`, which a seeded check notices, so the bundle has dice of its own (dice.js) and the build refuses it otherwise.
- **The faces** (head_data.js) are Far Verge's generator's. Each but two is kept as its points' distance from the plain face's, a byte
  each: within a hundredth of a unit.
- **To look at it**: `python3 spike/three/build_three.py` makes the test page (one of them at a time beside his painting, standing, walking,
  turning, cutting; any fight), with `--knife` the one of Non Cado (by itself, on Steeliea, in two fights). `INJ=spike/three/out/three.js node uiwork/look/audit.js ...` is the look audit with them in.
- **Its checks** are `threepage`, `ridepage` and `filmpage` (sk_three_page.js, seven, five and five and a half minutes here): the prologue's fights and every scene of Act I with nobody painted, everything
  the gear has on him, his head, hair and arc-blade, Steeliea and her ear, her knife drawn and put back, Tuiolet's face, hair and eyes, which arm he has, the beggars not drawn again for nothing, the ride between the
  bike fights (scene-ride.md), four fights the same in 3D and painted, the filmed scenes (every picture drawn, what happens the same, his feet on the floor, the join where one hands over), the carrier and the cars, the row in Options, the card taken away and given back, no WebGL.
- **The look audit with them in** (V128, an upright phone, the prologue's 47 frames): his outline reads as well as the painting's or better in
  most, and the ground round him is as it was. Two frames are under the rule's two thirds: dining f5 (.62; painted .59) and kitchen f2 (.64;
  painted .69), where his dark hem is on the dark floor. Looked at and let stand. Act I's 32 frames (V146, over V145's
  pictures): none under the rule, and he reads as well as the painting or better in all but four, those by .02 at most.
