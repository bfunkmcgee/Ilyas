# The checks

## Commands (run from this folder)
| Command | What it does | Time |
|---|---|---|
| `npm install` | once, in a new clone: three.js and esbuild (the build), ESLint (the static check) and Playwright (the page suites). The suites use this machine's Chromium at /opt/pw-browsers/chromium where it is, else `SK_CHROMIUM`, else Playwright's own (`npx playwright install chromium`) | 30 s |
| `python3 build.py` | builds the page and everything the checks load | 1 s |
| `python3 build.py --qa` | the same into uiwork/qa_*.html, for screenshots while checks run on test_page.html | 1 s |
| `python3 check.py` | build, then the static check: ESLint over the assembled script, the two dice rules (no Math.random in a UI file, none in a game file), no sign of the prologue set in a typeface (signs.md), CSS braces. Messages name the source file and line | 6 s |
| `python3 test.py` | quick tier: the static check and the fifteen game-logic suites (the dice with them since V122, the feel of a fight since V124) | 2.5 min |
| `python3 test.py affected` | the static check, then the suites that cover what changed since the last full pass (game rules: everything; drawing or page: the page suites it touches) | varies |
| `python3 test.py github` | (since Nov 8) pushes the working tree, as it is, as a candidate to the branch try/candidate (nothing is committed here: a commit of its own, HEAD and the index untouched); GitHub's checks run every suite but the timing checks on it, save what a run there has passed already (below). `--wait` waits for that run and takes its passes. Push before every publish | seconds (1 to about 20 min there) |
| `python3 test.py full` | every suite whose last pass no longer stands (since V99: what a pass rests on, below), two at a time, then the timing checks alone if theirs does not stand either. First it takes the passes GitHub made on the last candidate where they rest on what is here (since Nov 8), waiting for that run while it goes on and the working tree is still the candidate's (documents aside); `--here` runs it all here; `--all` every suite, here. Run before every publish | 1 min after GitHub's run; 0 to 17 min here (17 when the page changed) |
| `python3 test.py NAME ...` | named suites (`--list` shows them and what each covers) | |
| `python3 test.py perf` | the timing checks alone; nothing else may load the machine | 50 s |
| `python3 test.py look` | the look review alone (uiwork/look/review.py, since V88): every place the game draws, on a phone and a wide screen, against the style and drawing guides' measured rules; a frame that breaks one fails. Only what its last pass, or its last run that failed, does not cover (since V99 and Nov 8): nothing, its pictures read again and judged, its costs timed again and judged, or the whole review; `--all` the whole. Run when what every place or figure shares has changed (`CLAUDE.md`, Finishing), with nothing beside it | 0, 1, 7 or 21 min |
| `python3 test.py places [ID ...]` | (since Nov 8) the places' check: the look review of the places named (their ids in uiwork/look/places.js), or with none named of the places with a frame the last review did not shoot, into test_out/look_places; never a pass. Run while a version's places are built, alone (it times them); `--no-cost` leaves the timing out and may run beside anything | 5 min (7 frames), 1 without the timing |
| `python3 test.py --status` | builds, takes GitHub's passes on the last candidate if its run is done, then says whether every suite's last pass and the look review's still stand, and for each that does not, why | seconds |

What a pass rests on (since V99). The checks are seeded and run on a fake clock, so a suite's verdict follows from what it reads,
and a suite that passed need not run again while all of that is as it was. Each node suite runs with tools/test_reads.js, which
notes every file of the repository it reads, every folder it lists and every file it looks at; test.py keeps its pass with them and
what each held (test_out/passes.json), along with what it rests on without reading it: its own file; for a page suite the page
(test_page.html, which Chromium opens), the published page too where the suite names it (since 28 Dec: until then a change to its own
parts alone left bootpage, optionspage, hudpage and threepage standing), and the song the page loads beside it (a page opened as a
file loads no other recording); and
the machine's node, Chromium and Playwright. Scripts, styles and pages are compared by tools/canon.js, which leaves out comments and
spacing (keeping where a line break can end a statement). A suite runs again when any of that differs, when it last failed, or when
its kept output no longer meets the verdict; `live` always runs. So: a change to the game runs the suites that read it (the
logic suites read only the rules' modules, so a change to the drawing, a scene or the page leaves them standing; the page
suites, anything the page is built from); a voice or sound file, the suites that load it (soundpage); a suite's own file, that suite;
a document, a comment, the spacing, the build's own code where the page comes out the same, or a tool no suite uses, nothing; a run
cut short or failed carries on with what had not passed. The look review rests on the page, the song and its own files: the page or
what takes its pictures (places.js, audit.js, lines.js, review.py) changed, the whole review; costs.js, its costs timed again and its
pictures read again (`review.py --retime`, about seven minutes; since Nov 8); only what reads them (hues.py, faults.py, lines.py,
kept.json, kept_lines.json), its pictures read again and judged (`review.py --analyse`, about a minute). A review that failed keeps
its pictures (since Nov 8: `look_shot` in passes.json, once it has taken and judged them): the next one takes them again only when
the page, the song or what takes them changed; when it failed on a cost it times the costs again, and otherwise it reads its
pictures again and judges, so a fail put right by a keep or a cost that wandered over its line costs minutes, not a whole review.
The machine matters to the review's costs: a different one can move the fall's dearest frame and the frames timed against it (V99).
Each suite's output is in test_out/NAME.txt. uiwork/qa_build.py calls `build.py --qa`. Always run long things under `timeout`. The
machine has two cores and about 7 GB.

GitHub runs the checks on every push to main, every candidate and every pull request (.github/workflows/checks.yml), every suite but
the timing checks and the look review, whose limits are set for this machine. Since 28 Dec 2026:
- **Nothing runs there twice.** Its first job, `quick` (`python3 test.py --plan`), takes the passes of the last runs, of any branch,
  whose inputs are what this commit's are, by the same rule as here (what a pass rests on, above). So main after a candidate that
  passed, or a change to documents alone, leaves nothing to run and ends in about a minute (every suite: 18 minutes, 51 of a private
  repository's minutes, on 28 Dec); a run cut short or failed leaves what had
  not passed. A pull request's runs are never asked: a stranger's could say anything.
- **What is left is shared out.** The game-logic suites run in that job; the page suites go to as many as four machines at once
  (`pages 1` to `pages 4`), by the seconds in `SECS` (test.py). A suite that has grown much wants its number there put right.
- **To run it all whatever passed before**: "Run workflow" on the Actions tab.
- **The 3D check is three suites**, since it was more than half of every run and its machines swing (the same check, 11 minutes on one
  and 28 on the next): `threepage` (the figures and the fights), `ridepage` (the ride between) and `filmpage` (the filmed scenes), all
  sk_three_page.js.
- **In a private repository** every minute of every job counts against the account's month, and each machine has two cores, not four. The
  runner signs in to GitHub's API with GH_TOKEN, GITHUB_TOKEN or gh's own sign-in.

Each suite's output is kept with the run. The page there loads its Google fonts, which this machine's network refuses. Each job ends by
packing its passes and their outputs into its log (`python3 test.py --export`), and `test.py full` and `--status` here read those logs
over GitHub's API (since Nov 8): each pass whose inputs here hold what they held there is taken as one made here (marked `by` in
passes.json, its output written to test_out), when the runner had the same Playwright and node's major version. Its Chromium may
be another build (his ruling, 28 Dec: the workspace's was 1243 and Playwright 1.56's own is 1194, so none was taken and every finish
ran every page suite again here); the pass says which it was made in, and `--status` says how many are. A fault only the newer build
shows can get by the suites that way: the timing checks and the look review still run in this machine's own. A candidate is the working tree pushed by `python3 test.py github` to the branch try/candidate, as a commit of its
own on HEAD (test_out/github.json names the last); a newer push cancels a run still going on the one before. The workspace's network
lets GitHub's API through, its job logs too, but not the storage its run artifacts download from: the log carries the passes for that
reason.

## Writing checks
- Page suites step the real page with a fake clock: `window.step(k)` runs k frames and draws **one in eight** by default
  (`window.__drawEvery`; the arc-blade and light suites, which only look at the picture, draw every frame). A check that counts draw
  calls, reads pixels, or looks at drawing state (Kael's coat moves only when he is drawn) must draw every frame:
  `drawAll(()=>{...; step(n); ...})` or `step(n,{every:1})`, and call `render()` once before reading pixels. sk_dom.js draws one
  frame in eight on its stub canvas. `SK_DRAW_EVERY=1 node sk_cast_page.js` runs a suite drawing every frame.
- Read pictures at a pose you set (`put()` the fighters, step, then read), not wherever a seeded fight happens to leave them: a
  change to the dice moves every fight.
- Time an event by what the game records for it, not by the frame a check first sees it in: `S.t` at a frame's end is a sim step
  or two past an event that fell mid-frame, and where in its frame an event falls moves with everything run before it (V89's fights
  moved the fall's first blow off a frame's last step, and the wake check, which compared the two, failed; it now reads the blow's
  own time from pitImpact). And force every answer a forced outcome depends on: `FORCE=['block']` can come as a counter, whose
  opening has no bind (`REACTS=['parry']` too).
- Timing belongs in sk_perf_page.js only (it draws every frame and runs alone at the end of a full run).
- A new suite: add it to SUITES in test.py (command, kind, what it covers), to ORDER (longest first), and to COVERS for the source
  files it covers. A suite fails on a nonzero exit, a line starting `FAIL`, or a closing `errors N` / `problems [...]` that is not empty.
- `SK_TIMING=1 node sk_look_page.js` prints the seconds at each check. `python3 tools/cmp/run_pages.py 1|default <outdir>` runs
  the page suites drawing every frame or as set, timed, to compare the two.
- Node logic checks: `const core=require('./sk_src.js')(); eval(core+'...')` (see sk_v12test.js: FORCE dice, expect(), act()).
- If drawfree reports a difference, some drawing code changes the game. `node probes/lockstep.js` steps a drawn and an undrawn page
  side by side and names the first field where they part; `node probes/render_writes.js` lists what a call of render() changes
  (known drawing caches: `_turn`, `S._rf`, a result word's layout `nx`/`ny`/`w`/`wt`, `S.breach.fl0`, `S.finale.smear.a`; a popup that would rise
  under the top bar or a letterbox stops below it: `ny`, since V61). Move the write to
  `V11UI.tick`, or make the game-time code stop reading the cache.
- `DRAW_EVERY=1 node probes/draw_free.js` prints one way's lines (1 draws every frame, as the real page does); `PART=rooms` runs
  one part.
