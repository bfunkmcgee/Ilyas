# The prologue's sounds made with Stable Audio (a sketch, 29 December 2026)

Asked for: work out what sounds the prologue needs, make them the way Far Verge's were made, and give him a page to hear and pass them on.
Nothing here is in the game. Round 1 waits for his picks.

- **The page**: "Ilyas prologue sounds", artifact `dbf534db-786c-4b30-b9a0-3beec46cc4d7` (private). His picks are in its database, collection
  `picks`, one document a sound by its key: `keep` (take ids), `cur` (keep what the game has), `redo`, `note`. Read them with `db_list`.
- **The list** (`list.json`, written by `sounds.py`): 229 sounds. 152 are the game's own (tools/sfx/list.json, all but `charge_beep`, which the
  code makes exactly), 77 are missing: silent, made live by the page from noise and tones, or borrowing another sound's recording
  (`now`, `cur`). `need` is how many takes the game rotates.
- **The takes** come back exactly from `rows*.json` (prompt, seconds, count, seed; ids go on from `base`): Stable Audio 3 small SFX (Stability AI
  Community License) from Comfy-Org/stable-audio-3 on Hugging Face, with ComfyUI's own code, lcm, simple, 8 steps, cfg 1. `gen.py ROWS OUT
  --bf16`: about 1.3 seconds a take on two cores. The VAE must stay in fp32: in bf16 it gives noise.
- **Choosing**: `post.py` scores each take against its words with CLAP (laion/clap-htsat-unfused), counts the hits in it and trims it; `more.py` and `recut.py`
  do the backgrounds (steadiness, the seam). The best few go on the page. No one has heard them yet: the scores are all that picked them.
- The scripts expect to sit in `/home/claude/sa3` with ComfyUI, `models/` and `clap/` beside them, and the repo in `/home/claude/ilyas`.

**When he has picked**: put the kept takes in `sfx/` in the game's own format (takes in a row, `SFX_MAN`, docs/how/sound.md), footsteps cut into single
steps, and give the new sounds their calls, levels (`SFX_GAIN`, `SFX_LOOP`) and stages (`SFX_STAGE`). `tools/sfx/render.py --install` writes the whole
manifest from the code-made sounds, so it must be taught to leave the replaced ones alone.
Three calls go to the wrong recording by their key and need keys of their own: `brake` (the lorry and the lift play the train's), `flare`
(the kitchen range's burn) and `roar` in `shaftfire` (it asks for Ixet's roar, which that stage does not load, so the synth plays).
