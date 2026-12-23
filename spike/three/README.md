# 3D figure test

A test, not part of the game. It answers one question: what do Ilyas and Orrin look like, and how do they move, as 3D models inked to look
drawn, over the game's own 2D places?

Nothing under `sk_*.js`, `envx/` or the build is touched. The page is the built game with one more part after the others, which stands
in for `KaelLook.draw` while it is on. The rules, the ragdoll, the poses and the camera are the game's own.

    python3 build.py
    (cd spike/three && npm install)       once: three.js and esbuild
    python3 spike/three/build_three.py    out/three-test.html, and out/index.html wrapped for publishing

| File | What it holds |
|---|---|
| `figure.js` | the body everyone shares: the game's twelve joints set back in the round, a man's build, and his parts put on them |
| `ilyas.js`, `orrin.js` | who each is: his build, colours, head, clothes, what hangs from his waist, his weapon and its scabbard |
| `ink.js` | how he is made to look drawn: flat planes of light, the gilt edge and the ink line, found on the picture |
| `model.js` | the parts any of them can use (head, hands, shoes), and Ilyas's own hair, arc-blade and painted cloth |
| `head_data.js` | their heads, made with Far Verge's face generator |
| `coat.js` | a coat's skirt or an apron, a sheet of cloth on springs |
| `game.js` | where the game's drawing of them is replaced |
| `show.js` | the page: the two side by side in the Kitchen, the Kitchen's fight, the buttons |

A new character is a file like `orrin.js` and a line in `game.js` (`CAST3`).

What it covers: Ilyas in the long coat with both arms, and Orrin whole with his own blade (another weapon in his hand is the game's 2D drawing). Coat off, the coat's shield and tears, the lost arm, Act I's clothes and the bike go to the
painted figure. The blade coiled or thrown as a chain is still the game's 2D drawing over him, and so are the blade's trails.
