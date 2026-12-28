# Goblins and the lizard-man

- The beasts' look (envx/beasts.js; since V113, asked for: the goblins and the lizard-man looked cheesy beside the other characters,
  their joints off; make them more creature-like and stylized). Both are drawn as creatures, not men in costume. Each limb is one
  silhouette with its muscle in it: the figure kit's tube with an outline of its own down each segment (`MUS.gob`, `MUS.liz`: [t,
  front, back] as shares of the half-width; `orient` puts them on the tube's sides, `bendA` says which side is the inside of a bend),
  as Ilyas's bare arm has. The joints are bone, never a ball stuck on: a point at the elbow out of the back of the bend (`spur`), a
  knobbed knee on the goblin and a horny scute on the lizard's. Both stand on their toes: the drawing parts the game's shin at a hock
  (`hockOf`: up the shank from the foot and out behind it, on the side the knee does not bend to, in the leg's own frame so a leg
  kicked up or lying flat keeps its shape; the goblin's .3 and .16 of the knee-to-foot length, the lizard's .4 and .25), the leg one
  tube from the hip through the knee and the hock to the ball of the foot (the game's foot point), a heel of bone at the hock, and
  long clawed toes forward from the ball (`toes`: along the floor when the foot is down, on from the shank off it; two joints to a toe
  only in a close view). The game's bodies, joints and tail are as they were: only the drawing changed. The goblin: thicker limbs
  (forearms thick under the elbow, wrists like sticks), long swept-back ears, a scowling brow of bone (`GOB_BROW`), five big crooked
  teeth, a smaller eye with a smaller glow; fingers of two joints in a close view. The lizard: a barrel of a chest under a hump of
  shoulder (`TORSO`, `BACK`, `WIDE`), one row of hooked spines from the back of his skull down his neck, back and tail (`ridge`: dark
  horn, the edge toward the light caught in it; turned, each seen as a fin), horns swept back off the skull for the old fan of spines
  (`LIZ_HORN`, `hornPath`, lit as main forms; in the round a pair of each), a hooded brow over a smaller slit eye, a crocodile's uneven
  teeth (`LIZ_TOP`, `LIZ_LOW`), a leather harness with an iron ring for the riveted chest plate and the chain, a smaller darker
  pauldron, kilt strips cut to points, a goblin's skull with its long snout and a string of fangs for the two round skulls, no ochre
  bars on the face; the bony bumps down his back are gone (they read as studs in a close view; `DBG.osteo` draws them). The eye of
  either still goes warm when the game offers an opening on him. Timed by turns against V111's beasts on this machine: the lizard the same,
  a goblin about a tenth dearer (more outline to rim). `node uiwork/beast_studio.js`, `uiwork/beast_shots.js` and
  `uiwork/beast_turns.js` shoot them (under Screenshots).
- Three kinds of goblin (since V115, Nov 10; asked for: goblin sizes can vary, the toss and the cut in half still working; a pack of
  them was one body). `BeastLook.GOB_KIND`: the skulker is the goblin there was (106 to 119 cm, .72 to .86), the runt 90 to 101
  and .6 to .7, bent lower over a wider stance, the brute 122 to 134 and .98 to 1.14, more upright, longer in the arm and
  heavier in the head. `goblinKind(seed,temper)`: a rusher is a runt (.55) or a skulker, a brute a brute (.7) or a skulker, any
  other temper (and a goblin with none: the trolley's crew, the one at the brake hose) a skulker, by dice of its own, so a
  seed's other numbers are what they were. The body hook passes the temper (sk_story.js), and the body is the game's as before:
  a goblin's reach, weight and the gap it fights at go by its kind. Its drawing unit is its girth now (`size`, `GIRTH` .7 of its
  build over a skulker's middle, .79; sk_beast.js `beastSz` is the game's copy and must say the same; the lizard's is as it
  was), so a skulker off that middle is drawn up to 6% wider or narrower than before. The toss and the cut have no size in them
  but the toss's `build` mod: +2 on the slightest runt, +1 on a skulker, -1 on the heaviest brute, which is 90, 85 and 75 in a
  hundred in the lab (skill 4, a goblin of skill 1 on its feet). `beastpage` checks all of this.
- V115's look review (Nov 10). The bodies changed, so every seeded fight goes differently and the review's fight frames are
  other moments than V114's. Its first run failed ten. Five thin lines, put right: two on the goblin's fist, sized to a
  skulker and under the rule on a runt (floored at 1.5 and 1 now), and the tunnel mouth's three arcs (1.2), the mile plates'
  frame (.8) and the Ward's inner ring (.8), none of them in a frame before (1.5, 1 and 1 now). Five frames, each judged and
  kept in kept.json with what it measured: the dining room's f5 (outline 60%, put right by the room made of pictures in V138, 79%; then: he is at the room's left end, low in a
  sweep, dark on dark), the kick on a wide screen (outline 65%, at the line: Kade's size hides more of him), the kitchen's f2
  on a wide screen (ground .196, at the line: by the yard door), the avenue's f8 (not a repeat: the dome and the tower 87 px
  apart). The first two kinds are the first keeps under the style guide's rule 8: kept.json has `outline` and `ground`
  sections now, and the lookbook says so at each place (the dining room mixed for it). V114 built beside it gave the numbers
  before: `git worktree add <dir> <commit>`, node_modules linked into it, its own audit.js on the four places, 14 s a place.
