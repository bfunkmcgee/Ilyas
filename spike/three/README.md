# The 3D figures

The people of the prologue as 3D models inked to look drawn, over the game's own 2D places. Since V128 this is in the game: `python3 build.py`
bundles `main.js` and what it imports into the published page. How it works in the game, what it covers and its check:
`docs/how/figures-3d.md`.

Nothing under `sk_*.js` or `envx/` is touched: it stands in for the painters' `draw` while it is on. The rules, the ragdoll, the poses and
the camera are the game's own.

    npm install                           once in a clone: three.js and esbuild with the rest
    python3 build.py                      the game, with them in it
    python3 spike/three/build_three.py    the test page: out/three-test.html, and out/index.html wrapped for publishing

| File | What it holds |
|---|---|
| `figure.js` | the body everyone shares: the game's twelve joints set back in the round, a man's build, and his parts put on them |
| `ilyas.js`, `orrin.js`, `hesk.js`, `odile.js` | who each is: his build, colours, head, clothes, what hangs from his waist, his weapon and its scabbard |
| `wardrobe.js` | what more than one of them wears: hair in locks, a kerchief, an apron's cloth, a scabbard, a single-edged blade |
| `ilyashead.js`, `ilyascoat.js` | Ilyas's own head, face, ears and hair; the pictures and the raised pieces of his clothes |
| `arcblade.js` | Ilyas's blade: nine plates on a thread, put where each belongs as it is rolled up, unrolling, locking, locked, or let loose as a whip |
| `ink.js` | how he is made to look drawn: flat planes of light, the gilt edge and the ink line, found on the picture |
| `model.js` | the parts any of them can use (head, hands, shoes), and Ilyas's own hair, arc-blade and painted cloth |
| `head_data.js` | their heads, made with Far Verge's face generator |
| `coat.js` | a coat's skirt or an apron, a sheet of cloth on springs |
| `wear.js` | what has been done to his clothes (cuts, shot, the shoulder giving), kept as a small picture for each piece of cloth, and what is under them: the vest, the bare arms and their ink, the coat's lining |
| `loose.js` | his arm once it is off him |
| `sable.js`, `elves.js` | the rest of the named cast: Sable; Qadir, Brask, Iyla, Doran, Kessa, Kade, Hallowell, the man in white, Amri |
| `crew.js` | every ordinary man of the dining room, the kitchen, the street, the lobby and the road (field hands, bikers, police), put together from what the game rolls for him (`crewSpec`, sk_castui.js): five faces, hair, beards, caps, clothes, builds |
| `folk.js` | the people of the Pit (Act I), from the painter's own entry for each (`CastLook.CAST`, sk_pitcastui.js) or what it rolled from his seed: Tamm (an orc: a face bent to that shape), Dob and the children, Nim (a goblin of the duneworks, her head carved), the collectors, the Shelf's keepers, the beggars, the old man, the townsfolk; hoods, kerchiefs, caps, headcloths |
| `gear.js` | Ilyas in the Pit: one arm, and whatever he has on of the gear's eight slots (`F.wear`, sk_gear.js). The arm he has is his left and the game fights with it, so he is made as he was and mirrored (`q.mirror`, figure.js) |
| `drape.js` | what lies over a man's clothes, set down on him each time he is posed (`K.extras`): a shawl, an apron over a skirt, a bib, straps and rope, a rag round an arm, shin guards, things that hang at his hip |
| (women) | `build.fem` in a kit gives a woman's trunk, shoulders and legs (figure.js); `soft`, `lash`, `lips` and `eyeH` on her head a softer lit face, lashes, lips and larger eyes (model.js) |
| `goblin.js` | the goblins, runt, skulker and brute, from the game's own roll (`BeastLook.specOf`, envx/beasts.js): a body of their own on the game's skeleton (hocked legs, clawed hands and feet), a head carved from a distance field (`carve`), what they wear, and the two halves of one cut in two; the heads are carved as the station's scene opens (`carveAhead`) |
| `ixet.js` | Ixet, on the goblins' tools: a crocodile's head carved in one piece, a plated barrel of a trunk, one mesh of hooked spines placed each frame from his nape to the end of his tail, his gear, and the tail laid along the game's chain (`F.tail.q`), on him or cut off (`TailBit`, drawn for `BeastLook.tailPiece`) |
| `armoury.js` | any weapon, gun or scabbard the game can paint, made solid from its own picture; it is what a man holds when his kit has no blade of its own |
| `noncado.js`, `thighrig.js` | Non Cado, Steeliea's knife, and its sheath, made by hand from their measures (sk_noncadoui.js); how she wears them on her thigh, and the knife on its way out and back |
| `bike.js` | the road's bikes: Ilyas's and the gangs' |
| `guns.js` | the prologue's guns, and the beam-lance in the helicopter's door |
| `heli.js` | the family's helicopter |
| `cuts.js` | the game's cuts and bruises, put into what each of them wears |
| `fallen.js` | a weapon out of anyone's hand, falling and lying |
| `fracture.js`, `shards.js`, `glass.js` | the dining room's tank: how its glass breaks, the pieces and the water, and how they are drawn |
| `film.js`, `set.js`, `blows.js`, `pit.js` | the fall: the camera and how he lies down the tower; the tower, the city, the sand and the hay; the camera for each blow in the Pit and what flies off it; the shaft and the things he strikes |
| `dusk.js`, `country.js` | the opening: the ride at sundown, its shots, him on the road; the country it is filmed in, its sky and light, the grass, the dust |
| `volley.js`, `lobby.js`, `cape.js`, `lead.js` | the lobby: the shots of his coat shot to rags; the room, solid; the coat drawn across him as a cape is; the rounds, the brass and what flies off him |
| `hang.js`, `tower.js`, `hoist.js`, `cable.js` | the window cleaners' platform: its shots; the tower's top from outside; the platform's parts and its ropes; the rope he climbs |
| `roof.js` | the shot on the roof: its shots, the roof, the round |
| `ram.js`, `block.js`, `town.js`, `blaze.js` | the jump at the Checkpoint: its shots and where everything is at each moment; the street it is filmed in and its light; the houses, and the page's picture of the city stood up; the fire |
| `home.js`, `page.js` | the last shot of a film that hands over to a fight; a place of the page's laid back on its walls and floor, and a lens that ends as the page's |
| `hold.js`, `weight.js`, `braid.js` | a body held any way in the round: how it is posed, what its weight makes of it; Kade's braid |
| `reel.js`, `walk.js` | the train: the camera and everything it films; how he walks where he is filmed walking |
| `place.js`, `station.js`, `line.js`, `train.js`, `smoke.js` | what it is filmed in: solid places lit by their own lamps; the station at either end of the line; the tunnel, the cistern and the trolley; the engine and the flatcar; light, fire, smoke and sparks |
| `crates.js` | Hallowell's gun crates, from the page's own sheet of their faces (`EnvProps.crateSheet`), and the pistols in them |
| `stand.js` | the wrecked station behind the fight with Ixet, painted once into the page's still layer |
| `plates.js`, `carrier.js`, `cruiser.js`, `checkpoint.js` | things of flat plate and the pictures laid on them; the armoured carrier, whole and burnt out; the police car; both put into the Checkpoint |
| `shape.js` | small vectors and the grids every soft part is made of |
| `game.js` | where the game's drawing of them is replaced, and of what their blades and speed leave behind: the blur of a cut, the lit edge, the afterimages, Orrin's cleaver in his hand |
| `figs.js` | the figures there are: making one, keeping it for the next man of the same look, letting go of the rest |
| `dice.js` | the bundle's own dice, in place of `Math.random` |
| `show.js`, `show_main.js` | not in the game: the test page, one of them at a time beside his painting, any fight, the buttons |
| `show_knife.js`, `show_knife_main.js`, `knife_view.js` | not in the game: the test page of Non Cado (`--knife`) |

A new character is a file like `orrin.js` and a line in `game.js` (`CAST3`).

What it covers: Ilyas in the long coat (cut, shot to rags, held up as a shield, swept open on the grenade) and out of it, his shoulder
giving and his arm gone (and the arm itself, left hanging), his arc-blade in every state (on his belt too: it has no scabbard), and Orrin, Hesk
and Odile whole, each with their own blade. The cut's blur and the lit edge lie on the blade as it is drawn, and an afterimage is a
tinted picture of the figure itself. A blade that has cut carries the blood, and what of it is inside a body is not drawn (`blood` in
`game.js`: how wet it is and where it is in him are GoreLook's, sk_goreui.js).

How it is drawn: one WebGL canvas, made once and never made again for a figure of another size, and of it only the box the game keeps of a
man's drawing (`MAXW`, `MAXH` in `ink.js`; `T3.fine` in `game.js`).

A man whose head is taken loses it in 3D too: it goes where the game's joint goes, and his neck is left short.

What is still 2D: `docs/how/figures-3d.md`, "Who is covered". The sparks off the lit edge rise from the ragdoll's blade tip.
