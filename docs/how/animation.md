# Animation

**Animation (since V64).** A move is `f.action={t0,end,body:[keys],arm:[keys]}`: keyframes `{t,v,e}` of body poses (px, pz, crouch,
lean, stF, stB, th, top, lift, kick, kw) and arm poses (hand, wAng, off, tilt), sampled by `sample` in controlAndForces and driven into the
ragdoll by its motors. sk_anim.js names the poses (`POSE.body`, `POSE.arm`) in the body's own units, as GUARD writes the guard: crouch
and lean, the feet `sf`/`sb` in leg lengths, the hand `hx`/`hy` and the free hand `off` in arm lengths, the blade's angle `w` (or `wg`,
the weapon's guard angle plus it), the head's `tilt`; `two` is what changes with the weapon in both hands, `free` keeps the free hand
off the grip. A pose with `on:'guard'` stands on his guard and is sampled live (what it does not say comes from the guard, `add` adds to
the guard's own values); `on:'now'` is laid over where he is when the move is planned; anything else is fixed at planning. Planners
write tracks with `bodyKeys(f,[[t,pose,changes,ease],...])` and `armKeys`: a pose is a name, `'guard'` (live), `'now'` (where he is),
a function or a pose object; changes are laid over it in world terms (px, pz, a hand aimed at a contact point as {fn}), a change that
is a function is read live, and `flip` (+1/-1) turns the lean or tilt round for a man behind him. `bodyPose`/`armPose` make one pose
for a fighter. Story scenes (sk_story.js, the Pit's scenes), the finale's driver, the gun aim (AIM in sk_guns.js) and the arc-blade's
flourishes (sk_arc.js) keep their own choreography. The attack is data (since V65): `ATTACK` in sk_anim.js holds its times, the
approach speed, the body's form at the impact and in the windup by the form of the blow (`form`: slash, thrust, overhead, sweep, and
passing, butt, ground, leap and the kicks laid over them), the windup's and follow-through's numbers, the arm's windup and
follow-through by form, the free hand and the head's tilt; planAttack, windupBase and followBase read it through `attackTable(A)` and
`attackForm`, and aim at the contact point as before. Styles (since V66): `ANIM_STYLE` in sk_anim.js, one per animation style, and
`f.animStyle` (default 'tactical' for Kael, sk_style.js, 'regular' for everyone else). A style is its pace (`moves`, faded in with
skill up to `full`), changes to the guard (`guard`), to named poses (`pose.body`, `pose.arm`), to ATTACK (`attack`, merged a level at a
time) and its glance after a kill (`look`). `styleMoves`, `styleGuard`, `styleWind` and `styleFollow` apply it; Short Hand's stance wraps
styleGuard. Animation only: the dice, the tempo, the footing and the AI never read a style. (Since V94 a fighting style, STYLES in
sk_styles.js, names the animation style it moves in: `f.animStyle` is the fighting style's `motion` unless set by hand; see "Styles".) The library (since V67): his rank shows in
his motion (`ANIM_SKILL`: a Novice's changes all there at skill 1 and half at 2, a Master's half at 4 and all at 5, through `skillGuard`,
`skillPose`, `skillAttack`, the pace in `styleMoves` and `hitTime`; a style's own motion takes the rank's place as it comes in, so Ilyas
moves as his style has it). A blow of the blow's own shape (`VARIANT_KEYS`: not the butt, the pommel, the lash, a kick, a flourish ...)
comes in one of its variants (`ATTACK.variant`: the cut diagonal, level, rising, short or drawn; the thrust in line, low, high or on a
lunge; the overhead straight down or from the shoulder; the low cut, from a knee or hooked), picked by `blowVariant` by weight, skill and
weapon, seldom the same twice running, and a blow straight after one goes on from where that left the blade (`A.animLast`,
`ANIM_CHAIN`). A skilled man's blow may open with a combo (`ATTACK.combo`, `blowCombo`, `comboPlan`): a lead or two (one off an opening)
that the man parries (`comboReact`, `leadClash`), then the blow, whose dice it is; Beat and thrust always opens with its beat on the
blade, and a spin with a lead parried first. The answers are acted out (planReaction): a Counter cuts into the blow, Turn him carries it
on past with a hand on his arm, an Expert's parry rolls onto the other's blade, a Parry or Counter that sends a blow wide beats it aside,
Step back over a low blow is a hop, and an answer to a blow that lands comes a beat late; a blow taken comes in more ways (hitReaction).
In context: from behind the free hand takes his shoulder, a stab down at a man on the floor has the free hand on the pommel, a man off
balance is pressed, a man attacking off balance overbalances, a badly hurt man is slower, and a Master flicks the blade after a kill. The
animation's own dice are `animDice(res, salt)`, from the seed the blow was thrown with: a variant or a combo throws none of the game's
and moves nobody the rules read (checked). `S.animForce` {variant, combo, hit} sets them for a check or a still. Suite: `anim`
(sk_anim_test.js). `node tools/cmp/anim_probe.js` counts the variants and combos by rank over the auto fights; `FX=off node
uiwork/anim/moves.js <outdir> <shots.json>` photographs single blows as strips of frames (a shot names the attacker, the man struck,
the blow, its outcome, the answer, the variant and the combo). The motion traces prove a refactor moves every body the same: `node
uiwork/anim/trace.js <repo> <out.json> [quick]` (64 seeded lab fights, every joint hashed every 6 steps, and which planners ran) and
`--cmp a b`; `node uiwork/anim/suites.js <repo> <out.jsonl>` (the logic suites, their dice seeded) and `node uiwork/anim/cmp_suites.js a b`;
`node uiwork/anim/trace_page.js <repo> <out.json>` (the prologue on into Act I with each fight played on auto for a while, and the
restaurant's four rooms, on the page and never drawn) and `--cmp a b`. Trace a build of main (a worktree) and the change, and compare.
