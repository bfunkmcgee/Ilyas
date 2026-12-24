# 3D figure test

A test, not part of the game. It answers one question: what do Ilyas and the Kitchen's cooks look like, and how do they move, as 3D models inked to look
drawn, over the game's own 2D places?

Nothing under `sk_*.js`, `envx/` or the build is touched. The page is the built game with one more part after the others, which stands
in for `KaelLook.draw` and `CastLook.draw` while it is on. The rules, the ragdoll, the poses and the camera are the game's own.

    python3 build.py
    (cd spike/three && npm install)       once: three.js and esbuild
    python3 spike/three/build_three.py    out/three-test.html, and out/index.html wrapped for publishing

| File | What it holds |
|---|---|
| `figure.js` | the body everyone shares: the game's twelve joints set back in the round, a man's build, and his parts put on them |
| `ilyas.js`, `orrin.js`, `hesk.js`, `odile.js` | who each is: his build, colours, head, clothes, what hangs from his waist, his weapon and its scabbard |
| `wardrobe.js` | what more than one of them wears: hair in locks, a kerchief, an apron's cloth, a scabbard, a single-edged blade |
| `arcblade.js` | Ilyas's blade: nine plates on a thread, put where each belongs as it is rolled up, unrolling, locking, locked, or let loose as a whip |
| `ink.js` | how he is made to look drawn: flat planes of light, the gilt edge and the ink line, found on the picture |
| `model.js` | the parts any of them can use (head, hands, shoes), and Ilyas's own hair, arc-blade and painted cloth |
| `head_data.js` | their heads, made with Far Verge's face generator |
| `coat.js` | a coat's skirt or an apron, a sheet of cloth on springs |
| `wear.js` | what has been done to his clothes (cuts, shot, the shoulder giving), kept as a small picture for each piece of cloth, and what is under them: the vest, the bare arms and their ink, the coat's lining |
| `loose.js` | his arm once it is off him |
| `game.js` | where the game's drawing of them is replaced, and of what their blades and speed leave behind: the blur of a cut, the lit edge, the afterimages, Orrin's cleaver in his hand |
| `show.js` | the page: the two side by side in the Kitchen, the Kitchen's fight, the buttons |

A new character is a file like `orrin.js` and a line in `game.js` (`CAST3`).

What it covers: Ilyas in the long coat (cut, shot to rags, held up as a shield, swept open on the grenade) and out of it, his shoulder
giving and his arm gone (and the arm itself, left hanging), his arc-blade in every state (on his belt too: it has no scabbard), and Orrin, Hesk
and Odile whole, each with their own blade. The cut's blur and the lit edge lie on the blade as it is drawn, and an afterimage is a
tinted picture of the figure itself. A blade that has cut carries the blood, and what of it is inside a body is not drawn (`blood` in
`game.js`: how wet it is and where it is in him are GoreLook's, sk_goreui.js).

How it is drawn: one WebGL canvas, made once and never made again for a figure of another size, and of it only the box the game keeps of a
man's drawing (`MAXW`, `MAXH` in `ink.js`; `T3.fine` in `game.js`).

What is still 2D: another weapon in a hand, the cleaver standing in the block, and the sparks off the lit edge (they rise from the
ragdoll's blade tip). The coat as it flies off him, the
dream pictures in the fall, the far view of his arm from the roof, Act I's clothes and the bike are painted.
