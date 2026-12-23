# The window cleaners' cradle

- The window cleaners' cradle (since V106, asked for: Kade kicks Ilyas through the office glass and both land on the window-cleaning
  gondola outside the tower; they finish the duel there while a cable snaps and the platform hangs vertical; then Ilyas climbs back in
  to deal with Hallowell): sk_gondola.js and sk_gondolaui.js. The office's fight has a set piece (`kick`, due soon: two turns in with
  Kade hurt, or five turns in): Kade drives him back to the glass (`backTo`) and a front kick (`kickAction`: the anim's `kick` foot
  target) puts him back through a pane (`KICK`, the office's first pane, `glassBreak`), his hand on Kade's lapel, so both go out
  (`throwOut`: a carry with the depth going on out past the glass; seen only through it, `clipRect`), and the scene goes straight on to
  the cradle's stage (`gondolaGo`: his strength as it is, `healAt`; Kade's, `flags.kadeHp`; the pane, `flags.officePane`). So that the
  duel is the cradle's and comes at all, Kade's strength in the office before the kick goes no lower than `KADE_KEEP` of it, and on the
  cradle before the rope parts no lower than a breath (`kadeFloor`: the blow is cut to it, one that would have killed puts him down,
  with no finisher, as st.spare does in the Pit; a death with no exchange on the books, a scene's or a test's, goes through). The cradle
  is a stage of the office's chapter with no card (`gondola`, `part:'office'`): its own place (`storyArena('gondola')`,
  envx/env_gondola.js: the tower's curtain wall, a floor every `GOND.floor`, its glass giving back the city far below, `reflPic`, a
  picture made once: the horizon at his eye, the sky dark over it, a carpet of lights under it running to it, the avenues in lines of
  light, a few towers' tops; behind the glass a room lit here and there, its desk, lamp, chair and blind, and the bays the right rope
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
