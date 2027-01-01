# The lobby: his coat shot to rags

**The scene before the lobby's fight, filmed in the round (since V133; spike/three/volley.js, lobby.js, cape.js, lead.js).** Asked for on
26 December 2026: "make the action sequence of when his coat gets shot up into a cinematic sequence". What happens is as it was: the lift comes
up, three guards empty their guns at Ilyas, the coat takes all of it, he throws it off, they draw their batons, Sable and he have a line each.
About 34 seconds on the screen; it can be skipped at any moment (`introSkip`: the coat off, `coatShield` 0, `S.slowT` 0, the batons out).
- **Who says what.** `COAT` (sk_story.js) is how long each shot is by the game's clock; the script cues each (`shot`, `ufilm`) and holds time slow
  for some of them (`slowly`). A name is a function in `SHOTS` (volley.js): where the lens is, what it looks at, who is in it, the light's part. In
  order: `cage`, `boots`, `guns`, `eyes`; `take`, `sweep`, `veil`, the coat drawn across him; `slug`, one round from the muzzle to the cloth;
  `bite`, the weave where it is stopped; `storm`, `stand`, `brass`; `dark`, behind the coat with him, light coming through the holes; `rags`;
  `dry`, the guns empty; `hush`, the lead dropping out of the cloth; `throw`, `bare`, `falls`; `sable`, `bill`, the two lines.
- **He draws the coat as a cape is drawn** (asked for: "think about how Dracula pulls his cape over him"; cape.js). `K.coatShield` runs evenly from
  0 to 1 over `take` and most of `sweep`, and is how far through it he is. `HAND` is where his right hand is at each part of it: at the coat's edge by
  his hip, out to his side, up, over in front of his face; `turn` his shoulders and head with it. Time is slow where the cloth crosses him. It ends with
  his eyes over the edge (`veil`); `UP3` is how much higher he holds it while they fire.
- **The cloth** is a sheet of 14 rows by 33 hung from the line of that arm (`edge`) and held down his flank: it falls, drags on the air,
  keeps off his body and gives where a round strikes it (`strike`). It is worked out from the pictures' own times and nothing in the game reads
  it. Its small folds are laid on as it is drawn. The skirt's front on that side is gathered up to it, so there is no coat too many. Only this scene has
  it (`T3.cape`): anywhere else a `coatShield` is the coat held up as before (`shield`, figure.js).
- **He throws it off** (V158: it was there in one picture and gone in the next). `coatShield` eases down as his hand comes over his shoulder, the coat comes off (`coatOff`) at the end of that, and the cloth
  goes on by itself over the lens; `T3.cape.w` is how much of his arms still belongs to it, and fades.
- **What flies** is the game's own: `watch` (lead.js) notes each tracer, casing and strike in its lists, and where each has got to is worked out
  from how old it is. The rounds in the air in slow time are made up from the clock.
- **The room** (lobby.js) is the painting's own measures, stones and brass (`LobbyTex`), with what the painting leaves out: its ends and our side of it. The
  floor shows what stands on it, drawn a second time from under it, small.
- **What it is made of** (V144, picture-places.md): black marble, walnut, velvet, onyx and brass from photographs (`HALL`), and one picture of the city for every pane, taken by the way it is looked at (`townAt`).
- **Hallowell's office is on one side** (he asked for it: there had been city there). The glass past the brass doors and the whole end wall beyond
  them are the front of the office: gold glass etched with the doors' rays, his shelves, a plant and the green lamp on his desk as
  shapes behind it (`officePic`; `officeGlass` in envx/env_lobby.js, so the fight's room is the same). City only by the lift, behind him, and on our side.
- **Its last shot** is the one that ends on the fight's own view (`home`, since V134: scene-under-the-city.md).
- **Without the 3D** (no WebGL, the classic look, the 3D figures off) the side-on picture is brought in close (`camTo`), and the script is the same.
- **What it costs.** No phone's frame time has been read. On a slow one the room is drawn less fine (`film.fine`).
- **Its checks** are in `filmpage` ("the lobby": every shot drawn, the way of his hand and the cloth, skipped from four shots, the same painted, the two
  windows of the painted room). The look review shoots the painted one.
