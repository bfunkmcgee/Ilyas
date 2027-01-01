# Sound, music and voices

- The held sounds (sk_storyui.js, run from `V11UI.tick`): the bike's engine (`engineFrame`: the first bike in `S.veh` with `run`
  above 0 and near the picture; its level `ENG_LVL` x run, a quarter when far), the rails (`railFrame`) and the wind (`windFrame`).
  Each is one voice made once and set every frame. A held voice's modulation must work on a gain of its own ahead of the level,
  never on the level's AudioParam: an LFO connected to a gain param is added to whatever the param is set to, so setting the level
  to 0 leaves the throb going. Before V62 the engine's did exactly that and the engine played on, as loud as when he rode, from the
  opening to the end of the story (even with the sound off). The engine is now stopped after `ENG_HUSH` seconds quiet. Suite:
  `soundpage` (sk_sound_page.js) hears the page's own output at the master gain (Chromium with
  `--autoplay-policy=no-user-gesture-required`, an AnalyserNode on `master`, the game held still while the audio plays on).
- The prologue's song (since V68): music/lepers_ascent.mp3, "Lepers Ascent", the author's own track (made with Suno; cover art and
  tags stripped, the audio itself untouched). `MUSIC` in sk_storyui.js starts it on the 'stage' story hook for the first stage (sundown: Begin and Play
  again; a chapter from the menu does not start it) and it plays once through, about five minutes. Over http(s) an audio element with
  `crossOrigin` goes through `MUSIC.g` straight to `AC.destination`, not `master`, so the effects checks never hear it and its level
  (`MUSIC.lvl`, .5; the track is -16.7 LUFS) holds on iPhones, which ignore an element's own volume. If it will not load that way
  (another origin without CORS) it falls back to a plain element at that volume; a page opened as a file always plays it plain (the
  graph would hear zeros). Sound off or the page hidden holds it; the 'quit' hook fades it out and drops it; a play() the browser
  refuses (no press yet) tries again at the next click, key or touch. The page loads it beside itself by a relative path: the
  published page needs the file published with it (see "Publishing"), and uiwork/qa_*.html have none (it simply does not play).
- The song's two loops (since V141, `BED` in sk_storyui.js): when the song is over, two instrumentals of it play one after the other
  and round again to the end of the fall (3:19 a round), and fade as Act I opens. They follow the song only, so a chapter from the menu
  and Continue have none. Embers (music/loop_a1 to a4.mp3, 44 bars, the quiet one) and Steel (loop_b1 to b3.mp3, 36 bars, the driving one)
  are Suno covers of the song made through the author's connector (clips 1d40ab4b-8be8-4991-815a-174e382bd340 and
  221014b6-5400-4896-90fd-041e63c4e131), in its key (D minor) and near its 96 beats a minute. They are cut from his WAVs at Suno's own bar
  lines (audio-analysis; the files' beats sit on them within a millisecond), 20.350 to 130.456 s and 31.348 to 120.379 s, each from the
  start of a phrase to the end of one: a cut on a bar line in the middle of a phrase measured as a much rougher join. Embers is brought to
  -19.5 LUFS and Steel to -19 (the song is -16.7), and the two are laid end to end as one ring, each coming in over 25 ms before its bar line while
  the other dies away over .35 s past it, and cut into seven pieces of 11 or 12 bars, each file with .1 s of the ring more on either side
  (`BED.PAD`; MP3, 160 kbit/s). In pieces because the whole ring decoded is over 70 MB, too much for a phone; at most three are held.
  `bedPlayOn`, each frame, sets the next piece going on the audio clock before the one playing ends, .012 s of the same music
  overlapping, so the join is exact whatever the frame rate. They go out through `MUSIC.g`: a line said, the sound switch, a hidden page
  and quitting do to them what they do to the song. A page opened as a file has none, and a piece that will not load is asked for three
  times, then the music ends there. New loops: change `ring` to the files and their lengths without the margins.
- The recorded sounds (since V69): sk_sfxui.js plays the prologue's sounds from recordings, "The Long Night Sound List" (153 sounds)
  made in code by tools/sfx. One file a sound in sfx/ (its takes one after another, or a loop with a margin each side), and
  `SFX_MAN` says where each take sits (`{t:[[offset, length, LUFS], ...]}`) or a loop's window (`{l:[start, end]}`). Over http(s)
  the page loads them beside itself: the fights' own (`SFX_FIGHT`) always, a stage's (`SFX_STAGE`) with it and the next one, and in
  the lab the ground's footsteps, the room's kit and the guns' when a gun is in the fight; what is no longer wanted is let go. A page
  opened as a file, or a call whose recording has not loaded yet, plays the synthesized sounds as before (uiwork/qa_*.html have none).
  The sound hook is wrapped last (sfx is the last name in FEAT), so it hears every call first, with a third argument the inner
  wrappers never see. The game's calls keep their old keys (the synthesized sounds and the logic suites still hear them) and say more
  in it: `{s:'desk_slam'}` names the recording, `{skip:'desk_slam'}` is silent while that one is loaded (another call carries the
  moment), and `take`, `delay`, `dur`, `g` (gain), `A`/`D` (the fighters: a blow sounds by the striker's weapon), `kind` (a blast),
  `door`, `clack`, `tumble`, `body` (a falling body: one thud for all of it, none in the jolt of a scene put in place), `pit`. A key
  with no synthesized sound that is a recording's name (`maize_push`, `lift_doors`, `tail_writhe` ...) plays only the recording.
  `sfxRoute` is the table from a call to a recording (a swing by the weapon's mass, a thud by its weight and the floor, `sfxFloor`).
  The held sounds, from `V11UI.tick`: the stage's background (`SFX_BED`, crossfaded), his bike on two loops blended by speed (the
  synthesized engine, rails and wind stand down while their recordings are loaded), the riders' bike, the rails and their joints, the
  carrier, the fire, the train at the platform, the freight lift, the helicopter's hover (on the roof, and over the Tower Road, fading
  as it goes off the picture) and the fall's wind. Footsteps are the game's
  own steps (`f.steps`) put down, by the floor; fight footwork scuffs now and then. Levels: `SFX_GAIN` (the one-shots peak at -1
  dBTP) and `SFX_LOOP` (a loop's loudness in LUFS where it is heard fullest; the files hold -20). Every recording goes out through
  `SFX.bus`, which the sound switch closes at once. Voices are capped (`SFX_CAP`, 4 a sound, 40 in all). Nothing here writes what
  the game reads. Suite: soundpage (over http, from a server it starts).
  The generator, tools/sfx (Python 3 with numpy, scipy, soundfile and pedalboard, matplotlib for the sheets; ffmpeg with libmp3lame;
  a C compiler makes the filters much faster, else they run in Python): list.json is the list, rec_*.py the recipes (one function a
  sound, `@sound(key, takes, kind, L)`), gens.py and amb.py the families they are made from, dsp.py the kit. `python3
  tools/sfx/render.py <out> --web --install .` renders every sound (about half a minute here), packs them and installs sfx/ and the
  manifest (<out> is a folder outside the repository, or tools/sfx/out, which git ignores); `python3 tools/sfx/render.py <out> KEY
  ...` renders some (the masters, to listen to, in <out>/wav), and `python3 tools/sfx/sheet.py <out> <sheet.png> [KEY,KEY]` draws
  their spectrograms (a loop's seam measured). A take is seeded by its key and number, so a render comes out the same every
  time. A new sound: its recipe and its line in list.json, render all and install (the manifest installed is the whole of
  <out>/web/manifest.json), its level in `SFX_GAIN` or `SFX_LOOP`, the stage that loads it in `SFX_STAGE`, and the call that plays it.
- Voices (since V98): the cast says its lines aloud, so far the opening's, the field's (V98), the Avenue's and the Checkpoint's (V99; the
  Tower Road between them has Kael's at the helicopter since V107 and the pack leader's two since V129, none of them voiced, so since V101
  the Checkpoint's load with it, not with the Avenue),
  Lamplight Street's and the dining room's (V100; V159 retired three): Ilyas's nine, Qadir's two, one each for the Driver, the Pack leader, the
  Sergeant, Brask and Iyla. The
  recordings are Suno speech, made through the author's Suno connector: one take a character for a scene or two, so a voice stays
  the same from line to line (separate generations come out as different men), the author choosing the take. `VO_LINES`
  (sk_vo.js) names each line (id, the stage that loads it, who, its words exactly as its speak() call has them) and `VO_LEN` its
  length; `speak()` keeps a voiced line up at least its length and .35 seconds (`S.say.vo` names it), so a scene times the same with
  the sound on or off. The page (sk_voui.js) loads the stage's lines and the next stage's from vo/ by a relative path, starts a line's
  recording as it comes up, stops it when the line is moved on, gone or replaced, holds it with the game (the menu, the page hidden)
  and goes on from where the line had got to; a file that loads late starts only within .4 seconds of its line. Voices go through a
  gain of their own straight to the speakers, as the song does (`VO_GAIN` .8: the files hold -16 LUFS), the song steps back to .55
  of its level under a line (`MUSIC.duck`), and the sound switch closes the gain. A page opened as a file plays none.
  Making them: tools/vo/cut.py cuts the takes named in tools/vo/takes.json (the file in tools/vo/takes/, the Suno clip, who, the lines
  it carries in order, the longest pause to keep inside a line) by Suno's word timings for the clip (tools/vo/align/<clip>.json, from
  the connector's lyrics-alignment; the takes not chosen are kept there too), from a little before each line's first word to a
  little after its last, any longer pause inside it taken in, a take's lines brought to -16 LUFS together, peaks under -1.5 dBFS,
  mono MP3: `python3 tools/vo/cut.py --install` writes vo/ and `VO_LEN` (`--takes DIR`, `--out DIR` for a trial). Suno's timings
  are sometimes wrong (a word put after the pause it came before), so the tool checks each cut against the take's own sound and
  reports, on a "!" line, talk no line keeps or a stretch that begins or ends mid-word: the fix is that word's start and end in the
  align file, then cut again. Talk left out can also be sound beyond the script (the Driver's take ends in a cough, a breath and a
  chuckle), right to leave out: a take's `skip` in takes.json names it, and the check passes over it. This workspace cannot reach
  Suno's file host, so a take comes in as a file the author downloads and attaches. Takes share titles, so a file is told by the clip
  id in its comment tag (`ffprobe -show_entries format_tags=comment`). Suno often reads a short line twice or adds a breath, a
  chuckle or a throat-clearing: a reading not used is null in the take's lines, sound beside the line goes in its `skip`, and a
  take's `tail` (seconds after the last word) shortens the cut where a sound follows the line closely. A correction to Suno's timings
  is noted in the align file's `fixed`.
  Keeping a voice: a new generation comes out as a different man, so a character's later lines are a continuation of his first take
  (the connector's audio-extensions-create from just after its last line, the same style, audio_influence .85), and the take is the
  joined clip (audio-full-song), its earlier lines null: Ilyas's Avenue and Checkpoint lines continue take I from 26.2 s (the author
  chose the second of the two continuations), and his Lamplight Street and dining room lines continue that continuation from 8.3 s
  (the author's pick of four; the joined take ends in a groan, breaths and a held tone, skipped). Shouted lines come out deep and
  growly, as if processed, whatever the style asks (the Sergeant took five rounds). The elves are aristocratic and upper class, each
  with a manner of their own: their styles name the accent ("mid-Atlantic upper-class accent, aristocratic" as Ilyas's, or an
  upper-class English one) besides the manner, and since it often comes out ordinary American anyway, make several (Qadir took over
  fifty takes, Brask twenty; the author chose Brask's third reading). Suno's speech rewrites the style into its own line, adding a
  manner of its own ("deep bass register, flat affectless monotone", "tense and strident"), so most reads drift to the same older,
  somber voice; and for all `backing_music: false`, about a third of the takes for bright manners (smiling, a showman, a salesman)
  came with music under the voice, which no cut can take out. The connector's audio-analysis tells a music bed better than its
  listener does (`terms` "music + speech", "song" or an instrument; "a cappella" or "speech" when there is none, and it often calls
  speech singing). A voice saved in the author's Suno library (voices-list, its id as `voice_id`) holds the timbre, and its takes
  came out clean. A new line: its take (the script word for word, a blank line between lines; the style kept to the
  voice, "spoken word, voice only ... close microphone, dry voice recording", with music, instruments and reverb in the negative
  style, since words for a manner such as "elegant" can bring in a music bed), the alignment saved, its entry in takes.json and
  `VO_LINES`, cut and install. Suite: soundpage (every voiced line is one a scene speaks, word for word, with its file; over http
  the opening's and Lamplight Street's load with their next stage's, the Avenue's with it and the Checkpoint's with the Tower Road,
  the dining room's with it, and they play, step
  the song back, stop, go silent with the switch and hold with the game).
