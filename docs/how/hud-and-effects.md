- The screen kept on (`AWAKE`, sk_hudui.js, since V156): the page asks for the browser's wake lock, so a phone does not dim and lock
  between taps. Where the frame it is opened in refuses or does not answer, a blank silent clip plays under the game instead. The
  clip has to be as big as the page: Chromium takes its screen lock for a muted video only at that size (traced, 31 December 2026: a
  clip 2 px wide took none), and does so with it wholly clear. Let go after ten minutes without a touch and while the page is out of
  sight. A page that is not the game (a model on a stand, a film) does not have it.
# The effects and the HUD

- sk_lightui.js (FXL): effects Full/Lite/Off (localStorage sk_fx; auto-drops to Lite on a slow device, never under SK_TEST). Full
  draws each fighter into a sprite (ctx swapped) reused for cast shadows and reflections; the fx are restyled as light; the vignette
  is CSS (data-fx on #wrap). With Off the picture is the old one.
- sk_hudui.js: the full-screen HUD. Modes by size: land (phone sideways), port (phone upright: one focus plate per side), tab, desk.
  Command dock with tabs (strike, move, tactics, room, aether; the tactics tab's key is still `guard`), menu and log drawers. The
  Room tab shows only while the room offers something (sk_roomui.js); on a desktop the room's two buttons sit in the Tactics group.
  While Ilyas fights with the arc-blade the stance bar sits over the moves (sk_stancesui.js: the dock's first row upright, over the
  bar beside the tabs sideways and on a tablet, the dock's top row on a desktop).
