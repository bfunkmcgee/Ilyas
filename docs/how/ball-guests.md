# The guests at the ball

On `claude/ballroom-guests`, with the masked ball itself not on main yet. Made from his pictures and passed on 30 December 2026 ("All looks great finish and commit them"). What was taken from each picture: [the art notes](../art/README.md), from "The six guests" to "Their faces". Where the ball's people stand and what they do: [the ballroom's contract](../briefs/ballroom-contract.md).

**Nobody repeats** (his word: "ensuring that each one is unique"). 137 guests, each there once:

| Who | How many | Where they are made |
|---|---|---|
| The six and the second twelve, in their pictures' own colours | 18 | `guests.js`, `gents.js`, `ladies.js`, `twelve.js` |
| The fifteen there is one of | 15 | `standouts.js`, `princes.js`, `wilds.js`, `scaled.js`, `sheer.js`, `wings.js`, `lords.js`, `moth.js` |
| Three of the executives, from his pictures of 31 December | 3 | `board.js`, `board_m.js` |
| Made up from the parts of all of those | 101 | `made.js`, `made_w.js`, `made_m.js`, `made_h.js`, `made_pic.js` |

The band and the two bodyguards are not guests. The leader, the two violins, the cellist and the harpist are made for them (`band.js`, `band_v.js`, `players.js`, `harpist.js`), and so are the bodyguards (`watch.js`) and the five of the groove band (`groove.js` and the files beside it), whose places are 30 and up, in `DRESS.groove`.

## Who wears what

- `GUESTS` and `STAFF` (sk_ballroom.js) are the places. `NEAR` puts the eighteen where Ilyas walks past; -1 there is a made-up guest.
- `DRESS.made` (sk_ballroom.js) is the 101, a line each: who, man or woman, the parts by name, the face, the mask and its painting, the cloths, the colours, and eight numbers that bend the face. `read` (made.js) says what stands where.

## To add or change one

- **A made-up guest** is one more line in `DRESS.made`, with a place in `GUESTS`. Any part goes with any other of the same sex, but for two: a gown with a deep neck takes `f.low` for its buttons, not `f.buttons`, or they run up her skin; a dark face (m5, m7, m14, w7, w9) wants a dark skin, as it is painted for one.
- **A part** is a function in made_w.js, made_m.js or made_h.js. It is made once, whole and light, and a change to it is a change to everyone who wears it. What lies under another skirt has the look 103, which keeps it under when a knee comes up.
- **A guest from a picture** is made as the contract says ("Another guest", "A guest there is only one of").

- **One of the band** plays what is made for him. His place in `STAFF` has `own`, his name in `PLAYERS` (sk_ballroom.js), which gives his body as made, playing and at rest, and where the thing he plays is: `tool` (the flute, a bow) and `hold` (the violin), each a place and three directions, which are bones like any other. The thing is made in its own terms, from its own foot along its own line. His hands are made three times (`hands`, band.js): empty, playing and at rest, and one that holds something goes with that thing's bone (`on`), not with his forearm, so that his wrist bends and his hand never leaves it. The green wool, the gold vines, a coat, a neckcloth and a head of long hair are there for the next of them (`PAINT.wool`, `vine`, `coat`, `cravat`, `falling`).

## What the checks hold

`threepage`, "the guests at the ball": no two in the same clothes, no two made up with the same mask or with both the same face and the same hair, everyone in `DRESS.made` in the room, and all of them drawn in one filmed picture. The look review does not cover them: it shoots the page without 3D, where the ball's people are flat stand-ins.

## Cost

A made-up guest is 18 to 32 thousand triangles whole, about a tenth of that far off, and one draw. The parts of all of them are made a slice a frame, about three seconds in all, and none of them is drawn before the last is ready. In software the crowded filmed picture takes about 517 ms, against 468 with the second twelve and 451 with the first six. No phone has timed it.

## Still open

- No filmed shot of the ball shows any of the fifteen, and nobody has looked at the made-up ones in the filmed scenes.
- Where the 3D cannot be had, the ball's people are flat figures with a coloured mask.
- The mask Ilyas takes (`mask.js`) is the stand-in, not the navy coat's own.
- `faces_data.js` and `faces_new.js` were made by scripts that are not in the repository.
- The cape, the robe and the rose cloak never dance: their arms would go through the cloth.
