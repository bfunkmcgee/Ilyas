# Working on Ilyas

Ragdoll Skirmish Lab, the game whose hero is Ilyas (Kael in the code): a turn-based melee RPG in one HTML page, fought by procedural 2D ragdolls. This file is the short list of how to work, what to run and the rules every change keeps. Keep it short: how a part works goes in its file in `docs/how/`.

## Read only what the task touches

- `GUIDE.md` is the index of `docs/how/`, a file a part. Read the part a change touches before changing it, and keep it true in the same commit. Never read them all.
- In a long file, find the section first (`grep -n '^- \|^\*\*' docs/how/<part>.md | cut -c1-120`), then read that.
- Anything seen: `docs/how/look-rules.md` and `docs/how/drawing-rules.md`, the rules it touches; where the city, Hallowell Tower or the Lantern shows, his reference pictures in `docs/art/README.md` too. A place is drawn in ink or made of pictures (`docs/how/picture-places.md`, his ruling of 28 December 2026); both are allowed, people stay inked, and a place changes from one to the other only when he asks. A failing or odd check: grep `docs/how/pitfalls-*.md` for its name first.
- `docs/open-sketches.md` is what is unfinished. Read it before starting in an area.

## How we work: sketch, then finish

Say which mode each reply is in.

**Sketching**, until he says it is right: make the change, `python3 check.py`, look at it with the tool that fits (`docs/how/screenshots.md`; a strip or a film for motion, at the size of an upright phone), and send him the pictures with a few lines on what changed and what is open. No suites, no look review, no `docs/how/`, no new checks, no version number. Keep rounds few and quick. If he wants it on his phone, put it on a private test page of its own, push it to a branch, and list it in `docs/open-sketches.md`.

**Finishing**, when he says it is right ("finish it", "ship it", "run the tests"):

1. `python3 test.py github`: GitHub runs every suite on the working tree that has not passed there yet, up to about 20 minutes. Do not sit and poll it. A suite red there is real, but for `lookpage`'s two counts that wander (`docs/how/pitfalls-checks.md`); `full` runs that one again here.
2. If the picture changed, the look check that fits, with nothing beside it:
   - some places: `python3 test.py places <ids>` (about 5 minutes; the ids are in `uiwork/look/places.js`). On a few places it can fail a thin line that the whole review passes (`docs/how/pitfalls-checks.md`).
   - what every place or figure shares (the camera, the light, the finish, the figure kit, anyone's body): the whole review, `python3 test.py look` (about 21 minutes).
   - nothing drawn changed: none.
3. `python3 test.py full`: it waits for GitHub's run, takes its passes, and runs here only what is left and the timing checks.
4. Fix what failed and run only that again. A miss `docs/how/pitfalls-checks.md` names as the machine's is run once more alone, then noted, not chased.
5. A check for what was settled if a suite can hold it, the part's file in `docs/how/`, and its line out of `docs/open-sketches.md`.
6. Commit and push to main, then publish the live page (`docs/how/publishing.md`). His "finish it" or "ship it" is the yes for both. The commit starts with the next version's number ("V124: ...").

Something the finish turns up that changes how it looks or plays goes back to him before the push. `test.py --status` will say the look review does not stand after a finish that ran only `places`: that is expected.

A bug fix, or work that is not a design: `python3 check.py`, the suites that cover it (`python3 test.py --list`, then by name), commit and push. It reaches the live page with the next finish, or at once if he asks. A change to documents alone needs no checks.

If the session cannot push or publish, say so plainly in the reply.

## Several sessions at once

- `git fetch origin main` before starting and before every push, and take in what is there.
- Before publishing, make sure the live page is not newer than what you built from: its label carries its version. Never publish over another session's work.
- Stay in the area asked for: no tidying or rewording of other parts. One piece of work to a commit.
- Leave nothing unfinished unpushed for long: a branch, and a line in `docs/open-sketches.md`.

## No new tools without his word

No new suite runner, probe, reviewer, plan page or ledger unless he asks. Use what `docs/how/screenshots.md` lists.

## The cinematic reviewer

`.claude/agents/cinematic-reviewer.md` (asked for, 28 December 2026) judges how a scene is filmed and how its people move, and did not make it. It films the scene itself with `uiwork/film.js`. It runs only when he asks for it (his ruling, 28 December 2026): never as a step of a finish, and not offered at each one. One of two things:

- `critique`: where a scene loses force and what would lift it most. For a sketch, or an old scene. Its ideas go to him, not into the game.
- `check`: is anything broken. For something about to go out. A fault it finds is put right or goes to him; its notes go to him as they are.

Give it the mode, the stage, the shots or the scene, and in one line what the scene has to tell; never what each shot was meant to do or why it is good. Once a scene, and one `re-check` of the faults it named. A session started before the file was there does not list it: have a plain agent read the file and follow it.

## Build and test

    python3 build.py          # the page and what the checks load, 1 s
    python3 check.py          # build, then the static check, 6 s: after every edit
    python3 test.py           # quick tier: the static check and the game-logic suites, 2.5 min
    python3 test.py NAME ...  # named suites; --list says what each covers
    python3 test.py perf      # the timing checks, 50 s, nothing beside them

`npm install` once in a new clone. Run long things under `timeout`. Never edit the built files (`ragdoll-skirmish-lab.html`, `sk_full.js`, `sk_sceneui.js`, `test_page.html`, `build_*.json`): the build makes them and they are not tracked.

## The rules every change keeps (in full: `docs/how/rules.md`)

1. **Drawing never changes the game.** Nothing `render()` calls may write what the game or the page reads; work for every frame goes in `V11UI.tick`.
2. **No `Math.random`.** The game's dice are `simRand()` and `S.rng`, the page's `uiRand()`, the animation's `animDice`.
3. Respect `reduceMotion` and `S.gore`.
4. **Phones first.** Paint still things once; no gradients made in a loop each frame, no shadowBlur, no big particle counts. `perf` holds the costs.
5. What the player reads is declarative, matter-of-fact and short, with no em dashes. Names: `docs/how/names.md`.
6. **A change to a roll, a cost, balance, damage or what is allowed is an entry in `RULES`** (sk_rules.js), never a wrapper.
7. **Every character and every weapon is 3D, none of them painted**, in a sketch too (his ruling, 30 December 2026). How: `docs/how/figures-3d.md`.

## Telling him

He reads on a phone. Lead with the picture, then what changed for the player, what was checked, and what did not work. Short and plain.
