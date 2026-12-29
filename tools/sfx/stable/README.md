# The prologue's sounds made with Stable Audio (a sketch, 29 December 2026)

Asked for: work out what sounds the prologue needs, make them the way Far Verge's were made, and give him a page to hear and pass them on.
**Where it stands**: he has been through round 1 (196 kept, 21 left as they were, 12 to redo). The kept ones are in the game on this branch, and on a private test
page. The 12 are remade and wait for him on the listening page, round 2.

- **The listening page**: "Ilyas prologue sounds", artifact `dbf534db-786c-4b30-b9a0-3beec46cc4d7` (private). His picks are in its database, collections `picks`
  (round 1) and `picks2` (round 2), one document a sound by its key: `keep` (take ids), `cur` (keep what the game has), `redo`, `note`. Read them with `db_list`.
  Round 1's are also in `picks1.json`; he can still change them there.
- **The test page**: "Ilyas with the new sounds: test", artifact `c5932df2-9cfb-44ae-b82b-4614239ebc27` (private): this branch's build, wrapped, its pictures under `p/` with
  short names. Never the live page.
- **The list** (`list.json`, written by `sounds.py`): 229 sounds. 152 are the game's own (tools/sfx/list.json, all but `charge_beep`, which the
  code makes exactly), 77 were missing: silent, made live by the page from noise and tones, or borrowing another sound's recording
  (`now`, `cur`). `need` is how many takes the game rotates.
- **The takes** come back exactly from `rows*.json` (prompt, seconds, count, seed; ids go on from `base`; 5 and 6 are round 2's, written by `redo5.py`): Stable Audio 3 small
  SFX (Stability AI Community License) from Comfy-Org/stable-audio-3 on Hugging Face, with ComfyUI's own code, lcm, simple, 8 steps, cfg 1. `gen.py ROWS OUT
  --bf16`: about 1.3 seconds a take on two cores, with nothing beside it. The VAE must stay in fp32: in bf16 it gives noise.
- **Choosing**: `post.py` scores each take against its words with CLAP (laion/clap-htsat-unfused), counts the hits in it and trims it; `more.py` and `recut.py`
  do the backgrounds (steadiness, the seam); `score5.py` round 2 (what he asked for against what he said was wrong). The scores only choose what goes on the page.
- **Into the game**: `install.py` cuts each kept take so that its hit lands on the game's call, cuts the walks into single steps, brings a sound's takes to one loudness,
  writes `sfx/`, `SFX_MAN` and `SFX_GAIN` (as loud as what it takes the place of; `PLAY` for the new ones and the blasts). It starts from origin/main's files, so
  once this is on main it must be pointed at the commit before. `glare` and `lance_charge` hold the old `blink` and `hex_charge`, which he left as they were for those two.
- The scripts expect to sit in `/home/claude/sa3` with ComfyUI, `models/` and `clap/` beside them, and the repo in `/home/claude/ilyas`.

**Still to do**: his round 2 picks. `man_hurt`, `man_die` and `elf_dash` are called already and are silent until they have a file. `tools/sfx/render.py --install` writes the
whole manifest from the code-made sounds, so before this goes to main it must be taught to leave the replaced ones alone. `docs/how/sound.md` is not changed yet. A stage
now holds up to 81 MB of sound decoded (59 before), not timed on a phone.
