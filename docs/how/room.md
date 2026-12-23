# The room

**The room (sk_room.js, since V42).** Events: in V11.step, any body knocked flying (`roomFlying`: dead or motor < .62, not the man
making the move) that meets a standing man's HEAD-PEL capsule at a closing speed over ROOMEV.hit is an impact of speed x weight ratio:
over ROOMEV.down (a boss more) he goes down, under it he is knocked back two pips. `onDivHit`, `lampHit` and `onTableContact` are
wrapped: a flying body over ROOMEV.burst[mat] bursts a pane, over lampFall brings a lamp down, over tableBreak from above breaks the
table, over tableTip into its side spins it about its far feet (`roomSpin`). Each is a `roomEvent` (slow motion .6 s, its name over the man
kept under the top bar, S.hooks.roomEvent for the log); a man Kael set going counts toward his flow (`roomBy`, `f._roomBy`,
`roomTakedown`). Aimed drives and throws keep their own rules (`ex.divSlam`, `ex.res.table`, `ex.domino`, a throw's body hazard).
Room moves: `roomMoves(A)` offers up to two (hurl, pane, flip including a man sprawled on the table `m.on`, lamp), one of each kind;
commands room1/room2 (keys R and G), ROOM_COST/ROOM_FOOT through the moveCost/footDelta wrappers, the roll in `roomMods`. Hurl and
pane go through startCarry/landThrow (the pane with startBreach); flip launches the table (`roomFlipTable`); the lamp drops with
`L.drop`. The AI takes the first move with a chance by temper times its odds (aiChoice wrapper). The room suite
(sk_room_test.js) checks each event and move. `node tools/cmp/room_probe.js [seeds] [crew]` counts events, offers and moves over the
auto fights (NOROOM=1 turns the moves off, NOFOE=1 leaves them to Kael, ALWAYS=1/FAKE=1 compare Kael always taking them against the
same dice spent without them). `node uiwork/room_shots.js <out> [offer,hurl,pane,flip,lamp,ontable,bowl,tip,roomtab,log] [sizes]
[ok|fail]` photographs them in the dining room (SHOTS=frames,... picks the frames).
