# 3D figure test

A test, not part of the game. It answers one question: what does Ilyas look like, and how does he move, as a 3D model inked to look
drawn, over the game's own 2D places?

Nothing under `sk_*.js`, `envx/` or the build is touched. The page is the built game with one more part after the others, which stands
in for `KaelLook.draw` while it is on. The rules, the ragdoll, the poses and the camera are the game's own.

    python3 build.py
    (cd spike/three && npm install)       once: three.js and esbuild
    python3 spike/three/build_three.py    out/three-test.html, and out/index.html wrapped for publishing

| File | What it holds |
|---|---|
| `figure.js` | the game's twelve joints set back in the round, and the parts put on them |
| `ink.js` | how he is made to look drawn: flat planes of light, the gilt edge and the ink line, found on the picture |
| `model.js` | head, hair, hands, shoes, arc-blade, and the coat's painted cloth |
| `head_data.js` | his head, made with Far Verge's face generator |
| `coat.js` | the coat's skirt, a sheet of cloth on springs |
| `game.js` | where the game's drawing of him is replaced |
| `show.js` | the page: the two side by side in the Kitchen, the Kitchen's fight, the buttons |

What it covers: the long coat and both arms. Coat off, the coat's shield and tears, the lost arm, Act I's clothes and the bike go to the
painted figure. The blade coiled or thrown as a chain is still the game's 2D drawing over him, and so are the blade's trails.
