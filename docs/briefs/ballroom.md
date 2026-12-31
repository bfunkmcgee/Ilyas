# Ilyas prologue: the masked ball
Build brief for Claude

## 1. The job

Build a new stretch of the Ilyas prologue. It runs from the end of the Lobby fight to the blown door of Hallowell's office, and it changes one moment in Hallowell's last scene.

Game repo: bfunkmcgee/ilyas (needs push access). Lore repo: bfunkmcgee/Veil_lore (read only). This brief describes them as of V152, 29 December 2026. Fetch first, and where main has moved on, main wins.

How to read this:
- Numbered lines in section 3 are my story. They are fixed. Build every one, in order.
- Bullets are notes: where things are in the repo, traps, and gaps.
- [Default] marks a gap I left and how to fill it. Use it unless I say otherwise.
- Ask me questions at any time. Batch them, and keep working on whatever does not depend on the answer.

What this stretch has to do:
- Break up a long run of fights. It is the prologue's first walking about, and what Ilyas walks into is the last thing he or the player expects.
- Put a spark between Ilyas and Steeliea. They meet in a dance, and later they kill with the same steps. That echo is the heart of it.
- Bring Tuiolet in as the star of the party and send her out as the enemy.

When something is not covered here, choose what serves those three.

## 2. How to work

- Read CLAUDE.md and docs/open-sketches.md first, then only the docs a scene needs. The repo's rules hold throughout.
- Stay in sketch mode until I say "finish it".
- Work on a new branch, claude/ballroom. Save this brief there as docs/briefs/ballroom.md. Every agent reads it from that file, and you reread it there when a session gets long.
- Keep a private test page with a button for each new scene, so I can jump around on my phone.
- Go for depth. If a pass is too big, split it. Never thin out a beat or drop one without telling me.
- If something cannot work as written, show me the closest thing that does and say what it gives up.
- Expect several sessions. End each one with the branch pushed and its line in docs/open-sketches.md up to date.

## 3. The story

The map, left to right:
security office, service hallway, BALLROOM, LOBBY, Hallowell's office

- The new lobby doorway is on the far left, and the way back is the ballroom's right-hand door, so the ballroom lies to the left of the lobby. Ilyas comes in at its right end, crosses to the service door at its left end, then fights his way back to the right.

### Scene 1. The locked door (short scene, then the player walks)

1. The Lobby fight ends as it does now, with Sable and the guards down. The door does not blow right away.
2. Ilyas examines the door to Hallowell's office. It is a high-grade security door. He will need to find a key or a military-grade rune-based explosive.
3. The player gets control. This first bit of exploring is tiny.
4. A new doorway stands at the far left of the lobby. The player walks over and opens it.

In the repo:
- This is stage `lobby` in sk_story.js. Its closing scene blows the door with `breachStart` (sk_breach.js). That moves to scene 12.
- Ilyas already has a breaching charge on his belt once his coat comes off. `K.charge = 'belt'` is set in the lobby's intro, in its skip and at the start of every later stage, and the filmed shot `bare` shows it. Take it off him, or the locked door makes no sense.
- Walking about exists in Act I (sk_explore.js). Reuse it. A stage there either fights or explores, and the lobby now does both.
- The lift he arrives in already stands at the far left (x 96 in a room 900 wide). Carry the room on past it for the doorway, in the drawn, pictured and filmed lobby alike.
- The lab's four-room run shares this lobby, the breach and the ending. Keep it working.

### Scene 2. The reveal (cut scene, full 3D)

1. Ilyas comes through the doorway prepping himself for a fight. He is thrown off guard at once: he is in an ornate ballroom, in a high-society elven masked ball.
2. He looks around to see if all the violence and commotion raised any alarm. Strangely, everyone is oblivious and at ease.
3. The camera cuts to dancers and to high-class elves gossiping among themselves, and zooms up to a grand staircase.
4. At the top is Tuiolet Hallowell, the star of the ball. Several important executives fawn over her. A couple of powerful-looking bodyguards watch over her.
5. Ilyas remarks on who she is: Hallowell's granddaughter, a well-known socialite and a gifted cybernetic scientist. There are strong rumors that she has connections to the city's underworld.
6. The camera cuts to the base of the staircase. Steeliea Razorgrove leans against the banister, looking up at Tuiolet with a calculated expression that has a hint of disgust.
7. Across the ballroom Ilyas spies a service entrance. He recognizes that it must go to a security office, which should help him get into Hallowell's office.
8. He grabs a mask off an inattentive guest's face and puts it on.

Notes:
- Use the model we just made for Tuiolet (`Tuiolet` in the code). Her look is final, so do not restyle her. Steeliea's is final too. Both are on main.
- The shots up the staircase look at Tuiolet from below, and from well below a sliver of light shows under her hairline (docs/open-sketches.md). Close that gap before you film her.
- Do not give the ball away early: no title card before the reveal, and no ball music heard from the lobby. [Default]
- Ilyas is in his vest, arms bare, gilt showing. His coat was shot to rags in the lobby and stays gone.
- His is a half mask, so his mouth can still act. Tuiolet and Steeliea wear none. [Default]

### Scene 3. Crossing the floor (the player walks)

1. The player moves across the ballroom, overhearing lore-based high-society gossip.
2. As he reaches the center of the ballroom, scene 4 starts.

Notes:
- Six to eight short exchanges, each set off by walking near it. [Default]
- Take them from Veil_lore. Good subjects: the Lantern Bistro going up in flames tonight, Hallowell pistols turning up in the underlevels, the Sareths and the daughter they say died, Steeliea's silver ear, Lumen Vast, Tuiolet's laboratory, the statues.
- It is A.V. 2321, so nothing later has happened. Nobody here knows that Lycetta Sareth is alive or what was done to her.

### Scene 4. The dance (cut scene, full 3D)

The call
1. An elven man, the band leader, plays an expressive, upbeat string of notes on an ornate flute.
2. All of a sudden women and men line up. Ilyas is accidentally pushed into the line of men, clearly not accustomed to high-society dance protocol.
3. The band leader announces the dance, a traditional elven courting waltz.
4. The camera cuts to Steeliea. She is clearly accustomed to high-class customs and clearly has no patience for them. Because of where she stands when the flute plays, she is caught in it. She rolls her eyes in annoyance, lines up with the other women, and ends up opposite Ilyas.
5. She quickly realizes that he is a fish out of water, and an intriguing oddity to her.

The waltz
6. It starts in the manner of a Victorian ballroom dance, prim and proper. A small ensemble of elven musicians plays traditional classical instruments.
7. Ilyas struggles with the steps at first, to Steeliea's grinning amusement. The two eye each other in amusement and unexpected interest.

The groove
8. The band leader announces a switch to a steamy desert nation groove dance.
9. All of a sudden a drummer on a modern drum kit, an electric bassist, guitarists and a DJ at turntables emerge from a lift in the band pit.
10. The lighting changes to steamy shades of red, and the band plays a hip-hop-based rock groove.
11. The dancers all switch in unison to a choreographed, steamy hip-hop dance with their partners.
12. Ilyas comes from the desert nation and knows the dance well. As he and Steeliea dance, his eyes move down to the dagger at her thigh and her eyes move to his sword whip, in mutual admiration.
13. He twirls her around, and the dance ends with him dipping her down.

The parting
14. As the dance stops he remembers his place and mission. He bows to her in a coy manner, which she returns with a coy grin.
15. She returns to her place by the stair. Control returns to the player.

Notes:
- About 30 seconds of waltz and 40 of groove. [Default]
- Build the groove as named moves (the glance, the twirl, the dip and so on). Scene 11 uses the same ones.
- Her dagger is Non Cado, on her right thigh. His sword whip is the arc-blade, rolled up at his belt.

### Scene 5. To the service door (the player walks)

1. The player crosses the rest of the ballroom to the service door and can now go in.

### Scene 6. The security office (the player walks, with short scenes)

1. The player takes Ilyas down a hallway and into a security office.
2. A guard is sleeping at his desk. Ilyas does not disturb him.
3. He sees twin high-quality pistols in a locked case. He remarks on their quality and their need of a new owner, takes them, and holsters them on his person.
4. He sees a key card on the guard's desk, but then sees a rune-based explosive charge. He makes a funny comment about his preference in keys and takes the explosive instead of the key card.
5. He leaves the security office.

Notes:
- The case and the desk are things the player walks up to and uses. He cannot leave without the pistols and the charge. [Default]
- Show him getting the locked case open without waking the guard. [Default]
- The pistols are a Maben Aria Duet, the lore's matched pair. A Register Pair is the wrong choice: the man in white carries one of those. The charge is the lore's BreachRune Charge (EXP-BRCH2). [Default]
- He drops the mask in the hallway on the way in. [Default]

### Scene 7. Tuiolet gives the order (cut scene)

1. In the hallway are now five Hallowell elite security guards armed with rifles, with Tuiolet behind them.
2. She comments on Sable and the men he killed in the lobby: what a tragedy it is when the help themselves become the mess, and how she does not share her grandfather's love of strays.
3. She makes a remark that almost sounds like disappointment that he has not killed Hallowell.
4. She orders the men to kill him and leaves before the action starts.
5. Before the fight starts, armored cover modules pop from the walls to give cover to Ilyas and the guards.

Notes:
- They stand between Ilyas and the ballroom, so he fights left to right as he does everywhere else.
- The rifles are a Hallowell make, the Overwatch MK2. [Default]

### Scene 8. The gunfight (fight)

1. Ilyas dual wields the two pistols from the security office, with stylish attacks.
2. When he gets down to one guard, a cut scene plays. They point their guns at each other and pull the trigger, and both are empty. Both toss away their guns.
3. They finish the fight in melee, the guard armed with a rapier-style weapon.
4. After finishing the guard, Ilyas emerges into the ballroom.

In the repo:
- Guns are sk_guns.js. Nobody in the game holds two guns yet. One command should play out as a short sequence, as his sword blows do. The feel to aim for is John Wick.
- The new combat rules have no guns yet. See The fighting, in section 4.
- The Checkpoint's barriers already work as cover (`barrierNew` and `coverFrom`, sk_story.js).
- `setPiece` (sk_lantern.js) plays a scene in the middle of a fight. The melee after it is played, with the arc-blade and under the same rules. [Default]
- All five guards wear the blade from the start, so whoever is last can draw it.
- The holsters come off with the pistols, so the roof and the fall stay as they are. [Default]

### Scene 9. The empty ballroom (cut scene, full 3D)

1. All the high-society elves are gone except Tuiolet and Steeliea. Tuiolet is at the top of the grand staircase, Steeliea at the bottom.
2. Steeliea challenges Tuiolet to explain what is going on here, and makes a veiled reference that she may have had a hand in other crimes against the elven people.
3. Tuiolet expresses disappointment that Ilyas is still alive, but notes what a gift it is to solve two problems at once and get to test her new toys.
4. Two large cybernetic warriors, modeled after samurai, drop down onto the ballroom floor, causing cracks where they land.
5. Tuiolet mocks them both and flees through the ornate grand door at the top of the grand staircase.
6. Steeliea looks at Ilyas, and they quickly come to an agreement to team up against the threat.

Notes:
- The veiled reference is to the kidnapping of Lycetta Sareth (Veil_lore, rulings LN14 to LN17). Keep it veiled: no name, and Tuiolet neither admits nor denies it. All that Steeliea suspects her of tonight is the warning of her raid, so she says only that someone knew she was coming (his word, 30 December; Veil_lore LN16, LN23). Steeliea's work for the Steel Roses is a secret and stays out.
- The executives and bodyguards are gone too. Dropped masks, glasses and instruments are left behind. [Default]

### Scene 10. Two against two (fight)

1. This is the first team battle of the game: Ilyas and Steeliea against the two warriors. Steeliea fights on her own.
2. During the fight the statues of the Old Gods get broken down and demolished, as Ilyas gets thrown into them or as the pair use a team technique to throw a warrior into them.
3. When it is down to one warrior with a third of its health left, scene 11 starts.

In the repo:
- The player never gives Steeliea orders. The game can already run a partner by itself (`S.allyAuto`), though the story switches partners off at every stage. spike/three/show_knife.js has a test fight with her at his side.
- What a partner does by herself today is thin (`teamChoice`, sk_team.js: help up, shove, cover, pincer). Steeliea is an elite enforcer. She picks her own targets and moments, and she never needs looking after.
- The team technique is the player's command. It is offered when she is well placed for it, and she joins in. [Default]
- She can be knocked down but not killed. The fight is lost only if Ilyas falls. [Default]
- She fights with Non Cado. `thighAct` draws it and puts it back.
- Bodies thrown into things are sk_room.js. The statues are new breakables, and the team throw is a new move.
- If the second warrior is already under a third when the first one falls, scene 11 starts at once.

### Scene 11. The same steps (cut scene, full 3D)

1. Ilyas and Steeliea begin to move together and recreate their earlier steamy dance moves, but in combat.
2. They jointly slay the warrior in cinematic style, ending again with Ilyas dipping her.
3. She coyly thanks him for the help and hopes she will see him around, and takes off, leaving Ilyas grinning.

Notes:
- Use the very moves of scene 4, so the player recognizes them.
- The groove comes back under it. Propose how it starts again: the turntables are still in the pit. [Default]

### Scene 12. Back to the door (the player walks, then the breach)

1. Ilyas exits through the door on the right, which leads back to where he fought Sable, outside Hallowell's office.
2. He blows the door with the rune explosive.

In the repo:
- It has to be the lobby he left, bodies and wreckage where they fell. Every stage rebuilds its room from nothing (`storyDuel`), so carry it over on purpose.
- Reuse the existing breach, with the rune charge in place of the old one.

### Scene 13. Hallowell (existing scenes, one change)

1. The fight with Kade and the rest play as the game already has them.
2. When Ilyas grabs Hallowell, the choice to spare him is gone. The one choice left is to behead him.
3. Before the beheading, Ilyas expresses his confusion: is Tuiolet trying to get Hallowell killed? Hallowell denies it in a way that shows he himself is really unsure.
4. Ilyas goes forward with the killing, and the rest plays out as it does currently.

In the repo:
- This is sk_finale.js, sk_finaleui.js and the panel in sk_body.html, played in stage `officeback`.
- Hallowell's last begging line today is "Please. I have grandchildren." That is the cue for the question. The panel comes up after his answer.
- The keys, auto-play and the log all handle two endings, and sk_v12finale_test.js and sk_v12finale_page.js expect both. Bring all of it down to one.

## 4. The room, the people, the fighting, the music

### The ballroom

- Build it with the image-based method we have been using: docs/how/picture-places.md, scripts in docs/art/prologue/README.md. Make the hallway and the security office the same way.
- Its cut scenes are in complete 3D, so it also needs a solid version: the same room at the same measurements, with photographed surfaces, as the filmed lobby is (spike/three).
- It is wider than the other scenes. About 2,200 units, where a room is 900. [Default]
- The grand staircase stands in the middle of the back wall with the grand door at its top, and the band pit with its lift beside it. [Default]
- Four tall statues stand symmetrically on the dance floor and depict four of the Old Gods: Asha-Thir the Whispering Moon, Ith-Serak the Coiled Judgement, Meireth of the Hollow Hand and Naruq the Lamplighter. Whispers, rhythm, bonds and borrowed faces suit a masked ball.
- In the lore the gods' "-Vel" names are secret, and a sigil drawn true is a door. Show neither. The public history only speaks of "old-world evils", so the guests take the statues for daring antiques. [Default]
- Plan every state of the room from the start, since each needs its own pictures and its own solid version: the ball in full light, the red light, the emptied room, the cracked floor, and each statue whole and broken.

### The people

- All new characters are made in 3D, inked like the rest of the cast (docs/how/figures-3d.md), and their design is lore appropriate. They are: the band leader and his ornate flute, the classical ensemble, the modern band, the dancers and gossips, the guest who loses a mask, the executives, the bodyguards, the sleeping guard, the five elite guards and the two warriors.
- No guest wears all white. In this game white belongs to the man in white.
- The dancers move in unison, so two poses a frame, one for each partner, can drive every couple. Masks, clothes, heights and small delays tell them apart. Eight couples and about a dozen other guests. [Default]
- This sequence depends on looks: an eye roll, a glance at a knife, a coy grin. Faces in this game barely move yet. Give the people in these scenes brows, lids, gaze and mouths that act. My other game has a new face system to borrow from (bfunkmcgee/far-verge, src/03v_express.js).
- Ilyas's eyes are blank lights, so nobody can see where he looks. Leave them so. Turn his head and cut to what he sees.

### The fighting

- All the new fights use the new combat rules that the dining room has now: docs/how/combat-sequences.md, code in spike/duel. That means the gunfight, the melee after it and the team fight. Kade's fight stays as it is.
- Those rules were made for one room. They run only in the stages listed in `DUEL.stages`, and they know one hero with the arc-blade. Guns and a partner both have to be added.
- Keep what makes them good. Each command does one thing well and pays for it in time or balance, none is always right, and the panel tells the truth about what each will do.
- Give the pistols four commands of their own on that principle. Cover does for a gunman what a raised guard does for a man with a blade. [Default]
- With two people to go for, the label over each enemy also says which of them it means to hit. [Default]
- The enemies' blows are written for spear, dagger and club only, and only against Ilyas. The rapier and the warriors' weapons need ordinary and big blows of their own, and the warriors need them against Steeliea too.
- The prologue is not meant to be hard. These fights should look dangerous and be hard to lose. In the dining room, picking commands at random wins about 60 fights in 100. Aim for about 90 here, tuned with the same headless fights. [Default]

### The music and the dancing

- Make the music with my Suno connector. Three pieces: the flute call, the waltz in 3/4 and the groove in 4/4. Instrumental, at a steady tempo. [Default]
- The workspace cannot download from Suno (docs/how/sound.md). Show me two or three takes of each. I pick them, download them and attach them.
- The dancers' movements must sync to the music. Suno's audio analysis gives every beat and its place in the bar. Make one beat map for each track, and drive the steps, the musicians' hands, the lights and the cuts from it.
- Run the dance from the game's clock, so it is still right with the sound off, after a pause and in the checks.
- The movement should look lifelike, almost rotoscoped, at a full 60 frames a second.
- The song's loops already play under this part of the prologue. Fade them out for the ball and bring them back in the hallway. [Default]
- Make new sound effects the way the branch claude/prologue-sounds does (tools/sfx/stable/README.md there).

## 5. What must hold everywhere

- Names on screen: Ilyas (Kael in the code), Hallowell, Steeliea Razorgrove, Tuiolet Hallowell. The desert nation is the Desert Elf Confederacy.
- Samurai, Victorian and hip-hop are references for you and never appear on screen. Propose a name for the warriors. [Default]
- I have said what each line has to say. You write the words and I approve them. Short, matter-of-fact, no em dashes. The elves speak as aristocrats. No recorded voices for now. [Default]
- Every cut scene can be skipped, and skipping leaves the game exactly as watching it does.
- A filmed scene ends by settling onto the game's own view (`filmHome`), so there is no jump into play.
- Full 3D is for the ballroom's cut scenes. The other new scenes can stay side-on with camera moves. [Default]
- Saves and Chapters know every new stage and start it with the right things on him. The ballroom gets its own numbered card, shown after the reveal, and the Office and the Roof move up one. [Default]
- Do not write to the lore repo. List what in here should become canon, and I will decide.

## 6. Passes and agents

Build it in five passes. Each ends with the test page updated, a few pictures, a short film, what is still open, and your questions. Then wait for my word.

1. The whole thing, rough. Playable end to end, from Sable's fall to Hallowell's death: grey rooms at true size, stand-in figures, every line in draft, both mid-fight scenes, a click track under the dance. The fights may stand in on the old rules here. Two proofs come with it: one couple dancing exactly on a beat map, and a crowd test with the frame time on screen, so I can read it off my phone.
2. The ball. The room, the statues, the crowd, Tuiolet and Steeliea. Scenes 1 to 3.
3. The dance. The music, both dances, the faces, the light. Scenes 4 and 5.
4. The service wing. Scenes 6 to 8.
5. The warriors, the finisher and the ending. Scenes 9 to 13.

Analyze the whole brief up front, then spread the work across sub-agents. Pass 1 is yours, because everyone else builds on it. With it, write docs/briefs/ballroom-contract.md: stage keys and flags, the ballroom's plan in units, its states, a code name for each new person, the beat map's format and the named dance moves.

From pass 2 on, one agent for each of these:
- Story: stages, walking, lines, skips, saves, Hallowell's scene. The only one who writes sk_story.js and the sk_finale files.
- Places: the pictures of the ballroom, the hallway, the security office and the lobby's new end.
- Sets and camera: the solid ballroom, its lights, every filmed shot.
- People: models, masks, the crowd, the faces.
- Music and dance: Suno, the beat maps, both dances, the moves the finisher uses again.
- Fights: the new rules with guns and with a partner, the pistols, the cover, the duel, the warriors, the statues, the team throw. Start on the pistol commands and on Steeliea in pass 2, because they will need the most rounds with me.

Give each agent the path to this brief, its scenes, the contract, the files it owns, and what to bring back: pictures, and a list of what is open. No two agents write the same file. You merge, you look at every picture yourself, and only you talk to me. The workspace has two cores, so run one heavy job at a time (making pictures, filming).

When I say "finish it", follow Finishing in CLAUDE.md, move what is worth keeping into docs/how/scene-ballroom.md, and delete the two brief files.

## 7. Check before you show me a pass

- Every numbered line of its scenes is there, in order.
- Each cut scene leaves the game the same, watched or skipped.
- Ilyas never has the charge before the security office, or the coat after the lobby.
- Feet land within about 50 milliseconds of the beat, and every dancer switches dance on the same beat.
- All four statues can be demolished, by a thrown body and by the team throw.
- Nothing can kill the last guard or the last warrior before their scene plays.
- Steeliea acts without being told, and is never idle, stuck or in need of rescue.
- "Behead" is the only choice left, by tap, by key and on auto-play.
- On an upright phone Ilyas is easy to pick out in every room and every light, and no frame costs more than the fall's.

## 8. Start

Read the docs, make the branch, save this brief there, and start pass 1. Send me whatever the brief still leaves open in one batch, and carry on with the defaults while you wait.
