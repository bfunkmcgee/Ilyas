# The window cleaners' cradle

**The rope parting, filmed in the round (since V134; spike/three/hang.js, tower.js, hoist.js, hold.js, weight.js, cable.js, braid.js, page.js).** Asked
for on 27 December 2026: "a better cinematic sequence for when the platform breaks during the fight with Kade and he tries to crawl up and you kick him
down then climb the cable back up back into the building". What happens is as it was (V106's, below); it is seen from beside them now.
- **Who says what.** `CRADLE` (sk_gondola.js) is how long each shot is by the game's clock; the script cues each (`cradleFilm`: `shot`, `ufilm`) and holds
  time slow in some (`slowly`). A name is a function in `SHOTS` (hang.js): how the two of them hold themselves, where the lens is, the light. In order:
  `wire`, `look`, `gone`, `run`, `hand`, `swing`, `over`; `low`, `crawl`, `both`, Kade on his way up; `groan`, `cut`, `grip`, `slip`, `eyes`, `heel`, `let`,
  `fall`; `alone`; then the closing scene's `haul`, `rope`, `floors`, `drop`, `out`, and `in`, which is the office's opening. All of it can be skipped, a scene
  at a time.
- **A body held any way in the round** (hold.js). The game has them from the side, so a shot says where his hips, chest, hands and feet are, what he looks at
  and what his hands are closed on, and `hold` poses his figure so and stands him there. Nothing of it goes back to the game. His head is turned to what he
  looks at first and then tipped (`neck`): tipped alone, a man looking up past his shoulder had his face to the sky. His elbows go as an arm's do by where the
  hand is, then each is swung about its own arm clear of the other arm, his head and his chest (`elbows`).
- **His weight** (weight.js) is laid over what he means to do: his chest hangs from the hands that have hold, his hips follow late, a leg with nothing under it
  trails, his head comes round after his eyes. It is stepped at a 1/120 of a second from when the shot came up, so a moment looks the same at any frame rate.
- **The rope** (cable.js) is a string of weights: straight and hard under him while he is on it, slack above a hand that lets go, whipped when the drum lets go
  of its foot, and he is the weight at its end on the swing (`swingAt`). He climbs it hand over hand, his boots with the rope between them (`handOver`).
- **Kade's braid** (braid.js) hangs from the nape of his neck and is kept behind him: when he turns his head it goes round to his back, not over his shoulder.
  It is his in every fight too.
- **The room he swings into is the page's own** (page.js; asked for: "make the room he swings into look like the same place he enters in Halloway's office").
  `Page` lays the painting of a place back on its floor, walls and ceiling and stands its furniture up in it, taken out of the painting by drawing it twice, on
  black and on grey. `crane` is a lens that ends seeing as the page does. He lands by the desk with the blade rolled up and draws it there (`INSPOT`). From outside
  the gap shows the same room (`office`, tower.js) and the same broken edges of the pane (`paneTeeth`).
- **Blade and body** (V137, from the cinematic reviewer's faults): in the run Kade's sword is thrown clear; the open hand is seen to close on the rail (`hand`); the cut comes up
  clear of the deck with its spark on the blade (`cut`), and `grip` starts where it ended; the kick is still going at the cut to `let`, which takes it on; the fall is seen from far enough
  out to clear the platform. The blade is never nearer than 3 units to either of them in `run`, `cut`, `grip`, `heel` and `let`.
- **Outside** the tower's face, its lit rooms and the rain on it are one shader (`FACE`), and the city under it is the fall's (set.js). Since V144 (picture-places.md) the glass is the flat cradle's own picture (`faceP`), so the fight and the film have one wall.
- **Without the 3D** the side-on scene plays as before, on the same script.
- **Its checks** are in `filmpage` ("the platform": every shot drawn, the braid behind him, the arms clear of each other, skipped from five shots, the film's
  last picture beside the room's first, the same painted). The look review shoots the painted one.

- The window cleaners' cradle (since V106, asked for: Kade kicks Ilyas through the office glass and both land on the window-cleaning
  gondola outside the tower; they finish the duel there while a cable snaps and the platform hangs vertical; then Ilyas climbs back in
  to deal with Hallowell): sk_gondola.js and sk_gondolaui.js. The office's fight has a set piece (`kick`, due soon: two turns in with
  Kade hurt, or five turns in): Kade drives him back to the glass (`backTo`) and a front kick (`kickAction`: the anim's `kick` foot
  target) puts him back through a pane (`KICK`, the office's first pane, `glassBreak`), his hand on Kade's lapel, so both go out
  (`throwOut`: a carry with the depth going on out past the glass; seen only through it, `clipRect`; Kade goes along the room first and out late, so that the
  whole of him is in the hole when he is cut to it) and then down past the sill (`fallOut`: `hanging`, for the room's floor goes on out there), and the scene goes straight on to
  the cradle's stage (`gondolaGo`: his strength as it is, `healAt`; Kade's, `flags.kadeHp`; the pane, `flags.officePane`). So that the
  duel is the cradle's and comes at all, Kade's strength in the office before the kick goes no lower than `KADE_KEEP` of it, and on the
  cradle before the rope parts no lower than a breath (`kadeFloor`: the blow is cut to it, one that would have killed puts him down,
  with no finisher, as st.spare does in the Pit; a death with no exchange on the books, a scene's or a test's, goes through). The cradle
  is a stage of the office's chapter with no card (`gondola`, `part:'office'`): its own place (`storyArena('gondola')`,
  envx/env_gondola.js: the tower's curtain wall, a floor every `GOND.floor`, its glass giving back the city far below, `reflPic`, a
  picture made once: the horizon at his eye, the sky dark over it, the swell of the city and SkyTier on it, the drowned plain's lights in islands
  under it (since V136: city.md); behind the glass a room lit here and there, its desk, lamp, chair and blind, and the bays the right rope
  runs up past lit, `ROPE_BAY`; the work lamps' pools on the glass, `lampPools`, a picture made once with the rain running down the
  glass in it (a smooth pool read as a flat patch, and rain laid over the whole face cost a phone some 20 ms a frame); the rain going
  past; the street's light coming up the face; the night past its corner, its haze and stars; the cradle's deck, rails, stirrups,
  hoists, work lamps and ropes, its near side among the people, `frontItem`), the ground off its ends far below and the stirrups holding
  the bodies on it (`collide` wrapped). `S.gondola`: `dy` (it bucks as they come down on it), `tilt` (swung down on the right rope,
  about its drum: `gondXf` turns every point of it, the painter's and the bodies' alike), `snap` (when the left rope went), `wy` (the
  face going down past him as he climbs). Its set piece `snap` (three turns in, and Kade at a third of his strength or eight turns in;
  on their feet or not, but in no clinch): the left rope parts and the cradle swings down until it hangs; the two of them are held by
  the scene, each taken to a set depth (`GOND_HANG`) so that his hand meets the rail whatever lane the fight left him in (`f.pin`: a
  pose in gobPose's terms set after the world's step, envPost wrapped; `f.hanging`: no ground under him; `hangPose`: a body hanging from
  a hand, the other free), Ilyas by a hand on the back rail high up, Kade at the bottom stirrup, climbing at him and cutting at his
  legs; a heel in his face and Kade falls away down the face (`sceneKill`). The climb is the stage's closing scene (`climbOut`: up the
  rail to the drum, the blade away, hand over hand up the rope two floors while the face goes down past him, in at the gone pane). The
  office again is `officeback`: the pane gone (`S.story.glass` at rest), in over the sill (`vaultIn`), and the game's last scene with
  Hallowell begun by the opening itself (`beginFinale`; the stage has no enemy), its end the stage's; its closing scene is the office's
  own, which goes out through a pane already gone if there is one (sk_story.js). The cradle and the office again give no XP of their own
  (`noXP`, sk_growth.js: nor do their enemies count toward a later chapter's start); the office's own, which its clearing would have
  given, comes when the cradle is cleared. The look tools shoot the kick (`kick_c0.9`, a place of its own so that the night through the
  glass is not counted against the office's gold), the cradle (`gondola_x1.2`, `_f3`, the rope gone `_c1.8`, Kade climbing `_c4.4`, the
  climb `_o3.2`) and the office again (`officeback_x1`, `_t8`).
