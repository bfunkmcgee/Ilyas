# The dining room's pictures: how they are made

What makes `envx/art_dining.js`. What the style is and what it keeps is in [picture-places.md](../../how/picture-places.md). Everything
here runs from this folder and writes into it; only the scripts are kept (pictures are ignored by git, but for his own three one folder
up and the paper screen's three panels cut from the third, `scr_p2.webp` to `scr_p4.webp`).

It needs `pip install bpy opencv-python-headless pillow numpy torch==2.7.1` (a newer torch cannot read the model) and `big-lama.pt`, the
TorchScript build of the LaMa inpainting model (about 200 MB), put in this folder.

| Order | Command | Makes |
|---|---|---|
| 1 | `python3 clean.py`, then `python3 clean2.py` | his third picture with the furniture, chains, lanterns, fish and floor taken out |
| 2 | `python3 build.py --qa` in the game's folder, then `node masks.js` here | the shapes of the vines and the words, from the game's own kit |
| 3 | `python3 wall.py` (with `gild.py`) | `wall.png`: the clean wall, the vines and the words in gilt relief |
| 4 | `python3 floortex.py` | the boards' and the rug's textures |
| 5 | `python3 floor.py room 2.28 40`, `python3 floor.py lamps 1.14 48` | the floor with no lamps, and each lantern's light alone |
| 6 | `python3 props.py 4 64`, `python3 flipped.py 4 64`, `python3 divs.py 4 48`, `python3 chain.py` | the pieces, in `spr/` |
| 7 | `python3 debris.py 2.28 64`, move `spr/debris.png` here, `python3 blown.py` | the wreck, and the dry tank |
| 8 | `python3 pack.py` | the grade, the sheet, `envx/art_dining.js` |

`pack.py` alone is enough for a change of light or colour: `tone` is the room's colour, `polish` the wall standing in the boards, `gr`
each piece's own brightness. `sheet.py chair,stool` puts pieces side by side to look at. The room's measures are in `gild.py` (his
picture's pixels to the game's units) and `bl.py` (the game's view as a camera).
