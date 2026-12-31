# Publishing

## Publishing
What to run before a publish is in `CLAUDE.md` (Finishing), since 23 December 2026: GitHub's suites (`python3 test.py github`), the look
check that fits (`places` for some places, the whole review only for what every place or figure shares, none when nothing drawn
changed), then `python3 test.py full`. `python3 test.py --status` names every suite whose pass no longer stands, and why; it says the
look review does not stand after a finish that ran only `places`, which is expected. A change after the candidate is pushed again
(documents aside: `full` waits for a run only while the working tree is the candidate's but for *.md and the workflows). Without
GitHub (its API not answering, or its run failed), `python3 test.py full --here` runs every suite here first (17 minutes when the page
changed). The version is committed and pushed to main first, then published. After a whole review only:
A version that changes the look republishes the
lookbook too: `python3 uiwork/look/lookbook.py` after the look review, its verdicts brought up to date in lookbook.json, then
test_out/lookbook's files (index.html and every img/ file) to https://claude.ai/artifact/UGQyH4NAZm5wik41FkMVqs with the artifacts
server's `publish_files` (slug dccdac2e-9c8b-4fce-913b-3e3954155312, its live version as `base_version`; a frame no longer shot
goes in `remove`). lookbook.py does not empty img/, so a frame an older build shot can still lie there: publish only the pictures of
the frames index.html names (V107 found platform_t8's three left from a build before). To send only what changed, compare each
picture's sha256 with the artifact's own list (`list_files`), not with the folder as the last build left it: at V118 one wide
picture (roof_t16_w) differed from the published one though the rebuild had left it as it was. index.html writes out 125 of the 273
file names (the page makes the rest from each frame's id), so the frames are what to count: every frame has three pictures
(`<frame>.jpg`, `_s.jpg`, `_w.jpg`).
Publish ragdoll-skirmish-lab.html with the Artifact tool to the same url (https://claude.ai/artifact/61wMNijJeCxJvsa3vWMbxJ) with a
short label "V157 ..." (V156 was the last published; count on from it; two commits of 29 December say V147, the second of them the jump at the Checkpoint, which is V148). Since V116 that page is the game with the flow test's parts,
the skins and the Phaser view built in (build.py `game_page`: above, under the flow test); test_page.html is not. Since V122 its scripts stand in it as text behind a loading card and a loader runs them ("The engine's housekeeping": served, after the card is painted; opened as a file, at once): it is still one file, wrapped and published as before. (V115's work went onto main the night before it was
published, at the user's word, as a merge of its branch: the commit under V115's own.) Where the Artifact tool is not offered, the artifacts
server's `publish_files` publishes it (slug 289f303f-7e57-4646-ab76-3e919649925f, the live version as `base_version`): it wants a
whole document, so the page goes as index.html wrapped as the Artifact tool wraps it, `python3 tools/wrap_page.py <out.html>` (V88). Since V142
that also takes the places' pictures out of the page into `pics/` beside `<out.html>` (picture-places.md, What it costs): **send every file of `pics/`
that the artifact's list (`list_files`) does not hold, in the same call as the page,** each as `pics/<name>`. So the page is always sent wrapped with
`publish_files`, never as the built file with the Artifact tool. A name no longer in the page can go in `remove`. The wrapped page is written under the home folder: `publish_files` does not take a file under /tmp (V119). The song and the recorded sounds are published beside the page
as the artifact's files: `files: {"music/lepers_ascent.mp3": "music/lepers_ascent.mp3", "sfx/swing_mid.mp3": "sfx/swing_mid.mp3",
...}`, every file in sfx/ under its own path (153; one publish takes up to 255 files), and every file in vo/ (since V98). An update
keeps the files it does not name, so pass them only when they change or when publishing to a new url (V68 sent the song and V141 its loops, V69 the
sounds, V98 the voices). (At V56 the perf check "each elf or crew member under 1.2 ms" ran 1.13 to 1.39 ms here, the V55 look file the same or slower: this machine, not the code. At V71 it ran 1.14 to 1.27 ms, and V70's code 1.09 to 1.25 ms in the same hour, run by turns; at V72, 1.28 at the end of the full run. At V82, 1.17 to 1.32, and V81's build 1.24 to 1.33 by turns in the same hour. At V90 his suit cut to ribbons came in .80 ms over him plain in one full run, at the limit, with nothing of his drawing changed, and under it in the runs either side. At V91 each cast figure came in at 1.24 ms at the end of a full run and 1.22 alone, with no drawing changed; V90's build ran 1.22 and 1.13 by turns beside it, and then both 1.12 to 1.16. At V101 the arc-blade's "locked, under 0.2 ms at
game size" read .194 to .215 in six runs, alone or at the end of a full run, with sk_armsui.js unchanged; V100's build by turns beside
it read .127, .219 and .137. That check warms the painter with 20 calls and times the next 300 at 300 ms after the page loads: each
build then reads either about .13 or about .21, as the JIT has the painter ready in time or not, and beside V101's bigger page on
this machine's two cores the slow reading came more often. After 1500 warm-up calls both builds read .12 (medians .126 and .121, by
turns), and 4 s after load the two read the same: the timing, not the blade's cost. A later run alone read .123 and passed.) Never
delete the duplicate artifact
https://claude.ai/artifact/GFgjvMLi5jWg7TAKFgkqqm.
Then the version goes into the repository: commit the changed sources (`git add -A`; the message "V98: ..." and a line or two of what
changed) and push it (`git push origin main`). One commit per published version, named by its message. (Tags: the workspace's git
access refuses a tag push, so a version that wants a tag is tagged from GitHub's Releases page or from a clone with full access.)
