// What everyone's face is doing, and why: the game says nothing of faces, so it is read from what it does say. Who is struck, who is striking, who has died, who is
// speaking and what; and how each of them wears it. Drawing only: nothing here is written where the game could read it. The faces themselves are face.js.
//
//   a scene can say it outright:  K.feel = { m: 'wry', k: .8 }        until it is taken away; `until`: a time (S.t) it ends of itself
//                                 K.gaze = F2, or { x, y, dep }, or null (ahead)   whom or what he looks at; not set: whoever speaks, or his foe
//   a line can carry its mood:    LINES below, by its words
import { faceKit, Face } from './face.js';
import { VOICE } from './voice_data.js';
/* global S, HERO_NAME, reduceMotion */
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), sm = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// ---------- how each of them wears a mood ----------
// gain: how much of it shows; blink: how often (0 never); live: how restless; base: what is there at rest; smile: what of a smile is left out (a smile that does not reach
// the eyes); lines: how much of the furrow, the folds and the lines of a forehead is drawn (0: her skin stays smooth whatever she feels); side: the side a crooked smile is always on (else the one we see); jaw: how wide he speaks; easy, fight, win, hit: what he wears when nothing is happening, in a fight, over a man he has put down, when he is struck
const EVERYONE = { gain: 1, blink: 1, live: 1, jaw: 1, easy: ['calm', 1], fight: ['wary', .7], win: ['wry', .5], hit: ['hurt', 1], say: ['calm', 1] };
export const MIEN = {
  // the desert taught him to show nothing. What gets out goes to one side of his mouth
  Ilyas: { gain: .9, blink: .7, live: .7, base: { dn: .08, press: .10 }, jaw: .85, fight: ['grim', .75], win: ['wry', .75] },
  // a hunter: she does not blink much, and her smile stays below the eyes. Amused, one brow goes up and neither comes down
  Steeliea: { gain: .85, blink: .55, live: .5, lines: 0, base: { droop: .05 }, smile: { sq: .4, ch: .5, dn: 0 }, fight: ['sly', .75], win: ['contempt', .8], hit: ['angry', 1] },
  // sweet all over the mouth, and nothing at all in the eyes
  Tuiolet: { side: 'L', gain: 1, blink: .7, live: .8, lines: 0, base: { smL: .10 }, smile: { sq: .05, ch: .35, droop: .3, dn: 0 }, easy: ['warm', .55], fight: ['glad', .6], win: ['glad', .9], hit: ['furious', .9], say: ['warm', .6] },
  // his oldest friend, and it is all there to be seen
  Qadir: { gain: 1.15, live: 1.1, base: { in: .12 }, fight: ['sad', .35], win: ['sad', .6], say: ['warm', .3] },
  Orrin: { gain: 1.2, blink: .8, jaw: 1.2, base: { dn: .18 }, fight: ['angry', .7], win: ['laughing', .7] },
  Hesk: { gain: .8, blink: .6, live: .5, base: { droop: .06 }, fight: ['grim', .6], win: ['contempt', .6] },
  Odile: { gain: 1, base: { outR: .12 }, fight: ['contempt', .7], win: ['wry', .8] },
  Brask: { gain: 1.2, blink: 1.9, live: 2.2, fight: ['sly', .9], win: ['laughing', .6], easy: ['sly', .35] },
  Iyla: { gain: .9, blink: .7, base: { droop: .10, outL: .10, outR: .10 }, fight: ['contempt', .8], win: ['contempt', 1] },
  // heavy-lidded; she has known him a long time
  Sable: { gain: .95, blink: .6, live: .6, base: { droop: .12 }, fight: ['sly', .7], win: ['wry', .6] },
  Doran: { gain: 1.15, fight: ['angry', .8], win: ['grim', .7] }, Kessa: { gain: 1.1, live: 1.5, fight: ['glad', .55], win: ['laughing', .8] }, Kade: { gain: .85, blink: .6, fight: ['grim', .7], win: ['contempt', .6] },
  Hallowell: { gain: .8, blink: .7, live: .6, base: { press: .15, droop: .06 }, fight: ['afraid', .7], easy: ['contempt', .3] },
  // he never blinks, and hardly stirs
  'The man in white': { gain: .6, blink: .12, live: .15, jaw: .7, easy: ['warm', .3], say: ['warm', .35], fight: ['warm', .3], win: ['warm', .4], hit: ['wary', .6] },
  Amri: { gain: 1, easy: ['warm', .2] },
  // a lizard: nothing in his face moves but to some end. His jaw goes wide, and he shuts an eye about once a minute
  ixet: { gain: 1, blink: .3, live: .6, jaw: 1.35, easy: ['calm', 1], fight: ['angry', .8], win: ['glad', .6], hit: ['furious', .9], say: ['sly', .5] },
  Collector: { gain: 1.2, live: 1.2, easy: ['sly', .3], fight: ['angry', .6], win: ['glad', .7] }, 'Big collector': { gain: 1.1, blink: .7, live: .6, base: { dn: .15 }, easy: ['grim', .4], fight: ['angry', .8], win: ['contempt', .8] },
  // she has seen everything that can be sold, and priced it
  Nim: { gain: 1.25, blink: 1.2, live: 1.3, jaw: 1.2, base: { outR: .15 }, easy: ['wary', .3], say: ['sly', .5] },
   Tamm: { gain: 1.35, jaw: 1.15, base: { dn: .1 }, easy: ['wary', .3] }, Dob: { gain: 1.3, live: 1.6, easy: ['warm', .5] },
};
// a hired man: nobody taught him to hide it
const HIRED = { gain: 1.25, live: 1.3, fight: ['angry', .55], win: ['glad', .5] };
// ---------- what a line is said with: [mood, how much], or several, each from so far through it ----------
const LINES = {
  // the prologue
  'The sun takes its time out here.': ['weary', .5], 'On the wire it dropped like a stone, and the cold came up out of the ground.': [[0, 'sad', .5], [.6, 'grim', .6]], 'Going to be a long night.': ['wry', .85],
  'Every floor lit. Hallowell knows I’m coming. Good.': [[0, 'wary', .7], [.8, 'wry', 1]], 'Turn the bike around, elf. Hallowell’s paying, and there’s six of us.': [[0, 'angry', .8], [.5, 'sly', .9]], 'I counted.': ['wry', .9],
  'Hallowell pays by the ear, elf. We’d have done you for nothing.': [[0, 'sly', .9], [.5, 'glad', .9]], 'Then you’ve been overpaid.': ['wry', .9], 'There’s more of us up top, elf.': ['glad', .9], 'Give him the drums!': ['furious', 1],
  'The family’s helicopter. I know every face they keep. Not his.': [[0, 'surprised', .55], [.4, 'wary', .9], [.8, 'grim', .9]], 'On your feet! It’s one elf! Put him down!': ['furious', 1], 'Qadir always did like a big entrance.': ['wry', .85],
  // (old friends: they are kind to each other until they are not)
  'Ilyas. I set your table. I hoped you’d come to eat.': [[0, 'warm', .9], [.55, 'sad', .75]], 'What did you make?': ['warm', .5], 'Lamb. The way they do it at home.': ['warm', 1], 'You never get it right.': ['wry', .75], 'No. But you always finish it.': [[0, 'glad', .6], [.4, 'sad', .6]],
  'We drank from the same cup, Qadir.': [[0, 'sad', .8], [.7, 'grim', .5]], 'Thirty years, and the family never once filled mine. Hallowell did.': [[0, 'sad', .7], [.35, 'angry', .7], [.8, 'grim', .9]], 'Did you bring one?': [[0, 'wary', .3], [.25, 'sad', .9]], 'Yes.': ['sad', .7],
  'Good. Then I’ve nothing to worry about.': [[0, 'weary', .5], [.25, 'warm', 1]], 'Last orders, old friend.': [[0, 'sad', .7], [.5, 'warm', .7]], 'Thirty years I kept your table, Ilyas.': [[0, 'angry', .9], [.6, 'grieving', .7]], 'It was the only one I ever sat at.': ['sad', .9], 'Go home, Qadir.': ['sad', .8],
  'Qadir always said you’d come in through the front.': ['sly', .9], 'He never said you’d bring the front with you.': ['contempt', .9], 'He’s on the step outside. Go and sit with him.': [[0, 'grim', .7], [.5, 'angry', .85]],
  'Front of house was Qadir’s mess. Back of house is mine.': [[0, 'contempt', .8], [.5, 'angry', .9]], 'I’m only passing through.': ['wry', .7], 'Chef. Eighty-six him.': ['contempt', 1], 'Hold still. One clean cut.': ['glad', .9],
  'Hallowell keeps pets.': ['contempt', .75], 'The old man told my little ones an elf would come down the line.': [[0, 'grim', .6], [.55, 'angry', .7]], 'So he sent you to meet me.': ['grim', .6], 'He sent you to feed them.': [[0, 'glad', .8], [.55, 'furious', .6]],
  'Cage is up! Light it!': ['furious', 1], 'Ranger mithril. That coat was worth more than all three of them.': [[0, 'surprised', .5], [.3, 'sly', .9]], 'Send Hallowell the bill.': ['wry', .9], 'Mr. Hallowell isn’t taking visitors.': ['contempt', .8], 'He’ll make time.': ['grim', .8],
  'You think the Sareths will thank you for this?': [[0, 'contempt', .9], [.6, 'doubtful', .8]], 'I’m not paid to be thanked.': [[0, 'grim', .6], [.6, 'wry', .6]], 'Long way down.': ['sly', .9], 'After you.': ['wry', .95],
  'Ilyas. Clean work tonight. The family is grateful.': ['warm', .7], 'Then take me home.': [[0, 'weary', .8], [.6, 'sad', .6]], 'Lumen Vast will come asking who did this. The family was never here tonight.': [[0, 'calm', 1], [.55, 'warm', .6]], 'And a denial is only as good as its loose ends. You’re the last one, Ilyas.': [[0, 'warm', .6], [.65, 'warm', 1]],
  'Thirty years I carried the family’s cup.': [[0, 'sad', .9], [.5, 'angry', .9]], 'And tonight the family drinks first. Nothing personal, Ilyas. It never is.': ['warm', .9], 'By morning, you were never ours.': ['warm', 1],
  // the Pit. Tamm has buried most of who she has known, and says the kind thing sideways; Dob is ten, and it is all in his face
  'Tamm! An elf came down in the birds’ hay!': ['surprised', 1], 'Then get him out of the birds’ hay.': ['doubtful', .8], 'Hold his legs, Dob. And don’t look.': ['grim', .9], 'My arm.': [[0, 'dazed', .7], [.35, 'horrified', .8]], 'Whatever’s up that wall stays up that wall.': [[0, 'sad', .5], [.5, 'grim', .7]],
  'Three weeks. You talked the whole time.': ['wry', .7], 'What did I say?': ['wary', .8], 'Names, mostly. Then you begged somebody for water.': [[0, 'calm', 1], [.35, 'sad', .7]], 'Where is this?': [[0, 'weary', .5], [.4, 'wary', .7]], 'The Sump. Bottom of the Pit. Nobody comes down here looking for anybody.': [[0, 'wry', .5], [.45, 'grim', .6]], 'Nine plates. Nothing to lock them.': [[0, 'wary', .4], [.45, 'sad', .8]],
  'Thirty years of drunks leave things behind. Take what fits.': ['wry', .75], 'None of it fits.': ['weary', .8], 'Then take what’s warm.': ['warm', .6], 'Up and walking. Good. You can earn your soup.': [[0, 'surprised', .4], [.3, 'wry', .9]], 'Dob’s birds want water. Fill the bucket at the pump and take it up to the loft.': [[0, 'doubtful', .4], [.3, 'calm', 1]],
  'I’d do it myself, but I’m watching.': ['sly', .9], 'Stairs are round the side. Takes longer. Everything does now, I bet.': [[0, 'warm', .6], [.5, 'sly', .9]], 'You walk like a drunk on payday.': ['laughing', .8], 'I’m still finding where the floor is.': ['wry', .75],
  'Lamp oil, rice, salt. A valve from the goblin at the pump stall. Clean linen for that shoulder.': [[0, 'calm', 1], [.7, 'warm', .5]], 'Chits are the Pump King’s paper. Spend them before they’re worth less.': ['contempt', .8],
  'Ranger gilt.': [[0, 'surprised', .7], [.5, 'sly', .8]], 'You know it?': [[0, 'surprised', .5], [.5, 'wary', .7]], 'I know what it guarded. Valve’s two bits. For you, three.': [[0, 'grim', .7], [.35, 'sly', .9], [.75, 'glad', .9]],
  'Water toll on goods, friend. A chit a bag.': ['sly', .9], 'I’ve never paid a toll in my life.': ['contempt', .8], 'Then you’ve been lucky. Pump King says everyone pays.': [[0, 'glad', .6], [.45, 'angry', .9]], 'Same ink as the arm in the pump...': [[0, 'surprised', .7], [.5, 'afraid', .7]], 'Shut it.': ['furious', 1],
  'You’re late. That oil is mine.': ['angry', .8], 'This is Pump King business, Tamm.': ['contempt', .7], 'The Sump pays its water on the first, same as always. Tell Osgood.': [[0, 'grim', .8], [.7, 'angry', .8]], 'Well. The rice made it.': [[0, 'weary', .6], [.35, 'wry', .9]], 'You dropped my rice.': ['doubtful', .9], 'You put one down. With one hand and no light. Huh.': [[0, 'doubtful', .7], [.6, 'surprised', .5], [.88, 'warm', .7]],
  'You’re thinking about the two on the stair.': ['sad', .5], 'I’ve gone through better than them by the dozen.': ['angry', .8], 'With two arms and a lamp in your skin. Half the Pit saw that arm glowing on the wall.': [[0, 'contempt', .7], [.5, 'grim', .7]], 'Then you know what I was.': [[0, 'grim', .6], [.5, 'sad', .7]],
  'I know what you are. One-handed and slow. Same as my grandfather when he came out of the Poisoned River.': [[0, 'grim', .8], [.42, 'sad', .6], [.75, 'warm', .5]], 'He ran a fish stall down here for forty years. Nobody robbed him twice.': [[0, 'warm', .8], [.65, 'wry', 1]], 'Teach me.': ['grim', .8], 'Sun-up. Bring the knife.': ['wry', .7],
  'Empty side back. Knife close. Your feet are your other hand now.': [[0, 'grim', .6], [.55, 'wary', .5]], 'Don’t block. You’ve nothing to block with. Take it on the shoulder and walk in.': [[0, 'angry', .6], [.55, 'grim', .7]], 'Anything that reaches for you pays the toll.': ['sly', .9], 'Up from under. A man guards his face and forgets his belly.': [[0, 'grim', .6], [.4, 'sly', .9]],
  'Better.': ['wry', .7], 'That’s it.': ['warm', .8], 'Good.': ['warm', .8], 'Huh.': ['surprised', .7], 'Three touches.': ['grim', .7], 'First touch.': ['grim', .7], 'Again tomorrow.': ['weary', .6], 'Enough. Now properly.': ['angry', .6],
  'Enough. You get up every time. That’ll do.': [[0, 'grim', .5], [.3, 'warm', .95]], 'Door’s yours, Friday nights. Don’t kill anyone in my bar.': [[0, 'warm', .8], [.5, 'grim', .9]], 'And outside it?': ['wry', .9], 'Outside it, don’t let me hear about it.': ['wry', .95],
  // the masked ball's, for when it is in (claude/ballroom-band)
  'You have never danced this.': ['sly', .7], 'Is it that obvious?': ['wry', .7], 'You are watching your feet. We have not begun.': ['wry', .8], 'Your other left.': ['wry', .9], 'This one I know.': ['wry', .9], 'Nice knife.': ['wry', .8], 'Handsome whip.': ['sly', .95], 'Do practice the waltz.': ['wry', .9], 'Much better than your waltz. Thank you for the help.': ['warm', .8], 'I do hope I shall see you around.': ['sly', .8],
  // the Peacemaker's scene (sk_peace.js, sk_escort.js)
  'Honored guests. The Peacemaker.': [[0, 'glad', .7], [.5, 'warm', .9]], 'Up, up. You’ll ruin your knees.': [[0, 'warm', .8], [.35, 'glad', .7]], 'Half his barges are standing empty. How is your grain keeping?': [[0, 'sly', .35], [.55, 'warm', .8]], 'Your boy goes before the Council in spring. He has a vote, you know.': [[0, 'warm', .8], [.55, 'sly', .45]],
  'I don’t know this mask, sir.': ['grim', .7], 'There you are.': ['glad', .75], 'When did you last eat?': [[0, 'warm', .7], [.5, 'sad', .35]], 'Somebody asked me to dinner tonight. I couldn’t...': [[0, 'weary', .6], [.55, 'sad', .9]], '...stay. I know, dear.': [[0, 'sad', .6], [.4, 'warm', .7]],
  'You’ve seen it, haven’t you? The desert.': ['warm', .6], 'Most of my life.': ['weary', .45], 'I never have. What is it like?': [[0, 'sad', .6], [.4, 'surprised', .35]], 'Cold, at night. Nobody ever tells you that.': [[0, 'weary', .4], [.45, 'wry', .55]], 'No. Nobody ever did.': [[0, 'sad', .75], [.5, 'weary', .6]],
  'It’s beautiful, too. Everything alive out there had to earn it.': [[0, 'warm', .6], [.5, 'sad', .4]], 'There’s a flower that grows at the lip of old wells. Nowhere else.': [[0, 'warm', .5], [.6, 'sad', .6]], 'My mother would have liked that.': [[0, 'sad', .7], [.5, 'warm', .75]], 'There. Nobody will trouble you now.': [[0, 'warm', .8], [.4, 'glad', .5]],
  'Sable. And all those men, across my grandfather’s marble.': [[0, 'sad', .6], [.5, 'contempt', .6]], 'Such a tragedy, when the help become the mess.': ['glad', .7], 'I never did share his love of strays.': ['contempt', .9], 'And he is still breathing in there. I had expected more of you.': [[0, 'surprised', .5], [.5, 'sly', .8]], 'I was on my way.': ['wry', .8], 'Gentlemen. Kill him.': ['glad', 1], 'Blades, then.': ['grim', .9], 'Blades.': ['wry', .8],
  'Where have your guests gone, Tuiolet? What is this?': [[0, 'wary', .9], [.6, 'angry', .7]], 'Someone knew I was coming, that night. I have wondered who.': [[0, 'calm', 1], [.5, 'contempt', .95]], 'What a thing to say at a party.': [[0, 'surprised', .6], [.3, 'glad', .9]], 'And you. Still alive. How disappointing.': [[0, 'surprised', .5], [.55, 'disgusted', .5]], 'But two problems in one room is a gift, and I have new toys to test.': ['glad', .9],
  'Please see our guests out.\nPlease and thank you! \u2665\uFE0E': [[0, 'warm', .9], [.5, 'glad', 1]], 'If manners could kill.': ['contempt', .9], 'A disgraced lady and a stray. You do make a handsome pair.': [[0, 'contempt', .9], [.6, 'glad', .8]], 'Shall we?': ['sly', .8], 'I will lead.': ['wry', .9],
};
// ---------- and what it is heard with, by whoever it lands on (by name; `crew`: any hired man) ----------
const HEAR = {
  'Turn the bike around, elf. Hallowell’s paying, and there’s six of us.': { Ilyas: [[.6, 'contempt', .5]] }, 'I counted.': { crew: ['angry', .8] }, 'Then you’ve been overpaid.': { crew: ['furious', .8] }, 'Hallowell pays by the ear, elf. We’d have done you for nothing.': { Ilyas: ['contempt', .6] },
  'Ilyas. I set your table. I hoped you’d come to eat.': { Ilyas: [[.4, 'sad', .45]] }, 'What did you make?': { Qadir: ['warm', .8] }, 'Lamb. The way they do it at home.': { Ilyas: ['warm', .45] }, 'You never get it right.': { Qadir: [[.5, 'glad', .7]] }, 'No. But you always finish it.': { Ilyas: [[.3, 'warm', .5]] },
  'We drank from the same cup, Qadir.': { Qadir: ['sad', .8] }, 'Thirty years, and the family never once filled mine. Hallowell did.': { Ilyas: [[.3, 'sad', .5], [.8, 'grim', .7]] }, 'Did you bring one?': { Ilyas: [[.3, 'sad', .6]] }, 'Yes.': { Qadir: [[0, 'sad', .6], [.5, 'warm', .6]] }, 'Good. Then I’ve nothing to worry about.': { Ilyas: ['sad', .9] }, 'Last orders, old friend.': { Ilyas: [[.3, 'grim', .7]] },
  'Thirty years I kept your table, Ilyas.': { Ilyas: ['effort', .5] }, 'It was the only one I ever sat at.': { Qadir: ['grieving', .6] },
  'Qadir always said you’d come in through the front.': { Ilyas: ['wary', .5], Iyla: ['contempt', .5] }, 'He never said you’d bring the front with you.': { Brask: ['glad', .7] }, 'He’s on the step outside. Go and sit with him.': { Brask: [[.2, 'surprised', .7], [.6, 'angry', .7]], Iyla: [[.3, 'angry', .8]] },
  'Front of house was Qadir’s mess. Back of house is mine.': { Ilyas: ['calm', 1], Odile: ['wry', .6] }, 'I’m only passing through.': { Orrin: ['doubtful', .8] }, 'Chef. Eighty-six him.': { Orrin: ['glad', .8], Ilyas: ['wry', .5] },
  'The old man told my little ones an elf would come down the line.': { Ilyas: [[.3, 'wary', .7]] }, 'So he sent you to meet me.': { ixet: [[.4, 'sly', .6]] }, 'He sent you to feed them.': { Ilyas: [[.5, 'grim', .9]] },
  'Ranger mithril. That coat was worth more than all three of them.': { Ilyas: [[.3, 'weary', .6]] }, 'Send Hallowell the bill.': { Sable: ['wry', .8] }, 'Mr. Hallowell isn’t taking visitors.': { Ilyas: ['contempt', .5] }, 'He’ll make time.': { Kade: ['angry', .6], Hallowell: ['afraid', .7] }, 'You think the Sareths will thank you for this?': { Ilyas: ['grim', .6] }, 'Long way down.': { Ilyas: ['grim', .6] }, 'After you.': { Kade: ['horrified', 1] },
  'Ilyas. Clean work tonight. The family is grateful.': { Ilyas: ['weary', .7] }, 'Then take me home.': { 'The man in white': ['warm', .5] }, 'Lumen Vast will come asking who did this. The family was never here tonight.': { Ilyas: [[.5, 'wary', .7]] }, 'And a denial is only as good as its loose ends. You’re the last one, Ilyas.': { Ilyas: [[.3, 'wary', .9], [.7, 'surprised', .7]] }, 'And tonight the family drinks first. Nothing personal, Ilyas. It never is.': { Ilyas: ['angry', .95] }, 'By morning, you were never ours.': { Ilyas: ['furious', .7] },
  'Tamm! An elf came down in the birds’ hay!': { Ilyas: ['dead', .8] }, 'Hold his legs, Dob. And don’t look.': { Dob: [[.3, 'afraid', 1]], Ilyas: ['hurt', .8] }, 'My arm.': { Tamm: ['sad', .7], Dob: ['sad', .9] }, 'Whatever’s up that wall stays up that wall.': { Ilyas: ['grieving', .7], Dob: ['sad', .7] },
  'Three weeks. You talked the whole time.': { Ilyas: [[.4, 'surprised', .5]] }, 'Names, mostly. Then you begged somebody for water.': { Ilyas: [[.4, 'sad', .9]] }, 'The Sump. Bottom of the Pit. Nobody comes down here looking for anybody.': { Ilyas: [[.5, 'sad', .6]] }, 'Thirty years of drunks leave things behind. Take what fits.': { Ilyas: ['doubtful', .6] }, 'None of it fits.': { Tamm: ['wry', .6] },
  'Up and walking. Good. You can earn your soup.': { Ilyas: [[.5, 'wry', .5]] }, 'I’d do it myself, but I’m watching.': { Ilyas: ['doubtful', .7] }, 'You walk like a drunk on payday.': { Ilyas: ['weary', .6] }, 'I’m still finding where the floor is.': { Dob: ['glad', .8] },
  'Ranger gilt.': { Ilyas: ['surprised', .5] }, 'You know it?': { Nim: ['sly', .7] }, 'I know what it guarded. Valve’s two bits. For you, three.': { Ilyas: [[.3, 'sad', .5], [.75, 'wry', .6]] },
  'Water toll on goods, friend. A chit a bag.': { Ilyas: ['contempt', .7], 'Big collector': ['grim', .6] }, 'I’ve never paid a toll in my life.': { Collector: ['glad', .7], 'Big collector': ['angry', .7] }, 'Then you’ve been lucky. Pump King says everyone pays.': { Ilyas: [[.5, 'grim', .7]] }, 'Same ink as the arm in the pump...': { Ilyas: [[.3, 'surprised', 1], [.8, 'angry', .9]], 'Big collector': [[.5, 'furious', .8]] }, 'Shut it.': { Collector: ['afraid', .9], Ilyas: ['angry', .9] },
  'You’re late. That oil is mine.': { Ilyas: ['weary', .5], Collector: ['surprised', .7], 'Big collector': ['wary', .8] }, 'The Sump pays its water on the first, same as always. Tell Osgood.': { Collector: ['afraid', .5], 'Big collector': ['angry', .7] }, 'You dropped my rice.': { Ilyas: ['weary', .7] }, 'You put one down. With one hand and no light. Huh.': { Ilyas: [[.5, 'wry', .6]] },
  'You’re thinking about the two on the stair.': { Ilyas: ['grim', .7] }, 'I’ve gone through better than them by the dozen.': { Tamm: ['doubtful', .8] }, 'With two arms and a lamp in your skin. Half the Pit saw that arm glowing on the wall.': { Ilyas: [[.3, 'sad', .9]] }, 'Then you know what I was.': { Tamm: ['grim', .6] }, 'I know what you are. One-handed and slow. Same as my grandfather when he came out of the Poisoned River.': { Ilyas: [[.15, 'angry', .7], [.6, 'sad', .6]] }, 'He ran a fish stall down here for forty years. Nobody robbed him twice.': { Ilyas: [[.6, 'wry', .6]] }, 'Teach me.': { Tamm: [[0, 'surprised', .5], [.5, 'wry', .8]] },
  'Enough. You get up every time. That’ll do.': { Ilyas: [[.5, 'warm', .6]] }, 'Door’s yours, Friday nights. Don’t kill anyone in my bar.': { Ilyas: ['wry', .6] }, 'And outside it?': { Tamm: ['wry', .7] },
  'Up, up. You’ll ruin your knees.': { Tuiolet: [[.3, 'warm', .9]] }, 'I don’t know this mask, sir.': { Ilyas: ['wary', .9] }, 'There you are.': { Ilyas: [[.15, 'surprised', .7]], Guard: ['surprised', .6] }, 'When did you last eat?': { Ilyas: [[.35, 'surprised', .45]] }, 'Somebody asked me to dinner tonight. I couldn’t...': { Peacemaker: [[.3, 'sad', .6]] }, '...stay. I know, dear.': { Ilyas: [[.15, 'sad', .8]] },
  'You’ve seen it, haven’t you? The desert.': { Ilyas: [[.5, 'sad', .35]] }, 'I never have. What is it like?': { Ilyas: [[.3, 'surprised', .35], [.7, 'warm', .3]] }, 'Cold, at night. Nobody ever tells you that.': { Peacemaker: [[.3, 'sad', .5]] }, 'No. Nobody ever did.': { Ilyas: [[.3, 'sad', .5]] }, 'It’s beautiful, too. Everything alive out there had to earn it.': { Peacemaker: [[.4, 'warm', .6]] }, 'My mother would have liked that.': { Ilyas: [[.3, 'sad', .8]] }, 'There. Nobody will trouble you now.': { Ilyas: [[.3, 'warm', .5]] },
  'You are watching your feet. We have not begun.': { Ilyas: ['surprised', .5] }, 'Your other left.': { Ilyas: ['doubtful', .7] }, 'Someone knew I was coming, that night. I have wondered who.': { Tuiolet: [[.3, 'warm', .6]] }, 'What a thing to say at a party.': { Steeliea: ['angry', .7] }, 'And you. Still alive. How disappointing.': { Ilyas: ['contempt', .7] },
};
// what a list says at this far through a line: the last of it that has come; nothing before the first
const nowOf = (L, u) => { if (typeof L[0] === 'string') return L; let r = null; for (const e of L) if (u >= e[0]) r = [e[1], e[2]]; return r; };
// a line nobody has looked at: by how it ends
const guess = (t, H) => /!/.test(t) ? ['angry', .7] : /\?/.test(t) ? ['doubtful', .4] : /…|\.\.\./.test(t) ? ['weary', .5] : H.say;
// (what a line is said with, for whoever is not in the game: the test page)
export const lineOf = (text, id) => ({ mood: LINES[text], voice: VOICE[id] });
// (and how somebody who is not in the game hears it: speak.js)
export const heardBy = (text, name) => HEAR[text] && HEAR[text][name] || null;
const manner = K => Object.assign({}, EVERYONE, K.name === 'crew' ? HIRED : MIEN[K.name]);

// ---------- what has happened to each of them ----------
const SEEN = new WeakMap(); let seenAt = -1, fell = -99, fellF = null;
function look(now) { if (now === seenAt) return; if (now < seenAt - .05 || now > seenAt + 2) fell = -99; seenAt = now; for (const F of S.F) { let q = SEEN.get(F); if (!q || now < q.t - .05 || q.max !== F.maxHp) SEEN.set(F, q = { hp: F.hp, max: F.maxHp, dead: !!F.dead, t: now, hit: -99, k: 0, died: F.dead ? now - 9 : 1e9 }); if (F.hp < q.hp - .01) { q.hit = now; q.k = cl(.55 + (q.hp - F.hp) / (F.maxHp || 100) * 2.2, 0, 1.15); } if (F.dead && !q.dead) { q.died = now; if (F.hp <= 0) { fell = now; fellF = F; } } if (!F.dead) q.died = 1e9; q.hp = F.hp; q.dead = !!F.dead; q.t = now; } }
export const speaker = () => { const s = S.say; if (!s) return null; const n = s.who; return S.F.find(f => f.name === n) || (n === HERO_NAME ? S.F[0] : null) || S.F.find(f => f.name && n.startsWith(f.name + ' ')) || S.F.find(f => !f.dead && !f.hidden && f.idx !== 0 && (f.title === n || f.role === n)) || null; };
const foeOf = F => { let b = null, d = 1e9; for (const f of S.F) { if (f === F || f.dead || f.hidden || f.team === F.team) continue; const e = Math.abs(f.p[0].x - F.p[0].x) + Math.abs(f.dep - F.dep); if (e < d) { d = e; b = f; } } return b; };
// what he feels now: [mood, how much, how long it takes to come (seconds; 0: as fast as a face goes)]
function feels(F, f, H, now, X) {
  const q = SEEN.get(F) || { hit: -99, died: 1e9 }, a = F.feel; X.shut = 0;
  // (a scene that keeps his time says when his eyes are shut, and can say what is in his face: part = { t, shut, m, k })
  const pt = X.part && Math.abs(now - X.part.t) < .12 ? X.part : null; X.mine = !pt; if (pt) X.shut = pt.shut || 0;
  if (F.severed) { X.shut = .55; return ['dead', 1]; }
  if (F.dead) { const u = now - q.died; X.shut = F.human ? .30 * sm(.5, 1.6, u) : sm(.9, 1.8, u); return u < .55 ? ['hurt', 1] : ['dead', 1, .5]; }
  const s = S.say, mine = s && X.said === s && X.line; if (now - q.hit < (mine ? .22 : .55 + .35 * q.k)) return [H.hit[0], H.hit[1] * q.k];
  if (a && (a.until == null || now < a.until)) return [a.m, a.k ?? 1, a.in || 0];
  if (pt && pt.m && !mine) return [pt.m, pt.k, .5];
  if (mine) { const r = nowOf(X.line, (now - s.t0) / Math.max(.5, X.long || s.dur)) || H.say; X.left = [r[0], r[1] * .6, now]; return [r[0], r[1], .15]; }
  if (s && HEAR[s.text] && !F.downed) { const h = HEAR[s.text], L = h[f.K.name] || h[F.name], r = L && nowOf(typeof L[0] === 'string' ? [[.2, ...L]] : L, (now - s.t0) / Math.max(.8, s.text.length * .062)); if (r) { X.left = [r[0], r[1] * .6, now]; return [r[0], r[1], .3]; } }
  if (X.left && now >= X.left[2] && now - X.left[2] < 1.5 && (S.cut || s)) return [X.left[0], X.left[1], .5];   // (it does not go off his face as the words do)
  if (F.downed || F.daze > 0) return ['dazed', .8, .2];
  const cut = !!S.cut || !!(S.ex && S.ex.on), foe = !cut && foeOf(F), fast = f.m && f.m.fast || 0; if (F.clinch) return ['effort', .9];
  if (!cut && fast > .35) { X.strove = now; X.hard = Math.max(X.hard || 0, fast); } if (!cut && X.strove != null && now - X.strove < .28 && now >= X.strove) return ['effort', .55 + .45 * X.hard]; X.hard = 0;
  if (foe) { if (F.human && fellF && fellF !== F && fellF.team === F.team && now - fell < 1.3 && now >= fell) return ['horrified', .9]; if (fellF && fellF.team !== F.team && now - fell > .35 && now - fell < 2.4) return [H.win[0], H.win[1], .3]; const l = F.hp / (F.maxHp || 100); return l < .34 ? [F.human ? 'afraid' : 'weary', .8, .4] : [H.fight[0], H.fight[1], .3]; }
  return [H.easy[0], H.easy[1], .4]; }

// ---------- one of them, about to be drawn ----------
// f: his figure; px: how tall his head is on the canvas. A head too small to be read is let be, but not the speaker's; the smaller it is the more is made of what it does
export const FACES = { on: true, least: 20, now: false };   // (now: a face is made ready in one go, for a tool)
export function mien(f, F, K, now, px) { if (!(px > 0)) px = 90;   // (a beast's kit does not say how big its head is)
 
  look(now); if (!f.head || !FACES.on || S.classicLook || S.story && S.story.carry != null && F !== S.F[0]) {   // (Qadir's flower, carry.js: the dead man's eyelids and mouth are made for that scene)
    if (f.face) { f.face.free(); f.face = null; } return; } if (px < FACES.least && speaker() !== F) return;   // (whoever is speaking has his, however small he stands)
 
  if (f.face && f.face.K !== K) { f.face.free(); f.face = null; }
  if (!f.face) { const R = f.head.geometry.userData.face; if (!R || f.noFace === K) return; const kit = faceKit(f.head.geometry, K, FACES.now); if (kit === undefined) return; if (!kit) { f.noFace = K; return; } f.face = new Face(kit, f.head, f.headM, manner(K)); f.face.K = K; f.face.who = null; f.face.come = now - (f.at ?? -9) < .3; }
  const X = f.face, H = X.habit; if (X.who !== F) { X.who = F; X.seed = (F.seed || F.idx || 0) % 97 * .37; X.t = X.come ? now - .016 : null; X.come = false; X.said = null; X.talk = null; X.strove = null; }
  X.gain = 1 + .45 * (1 - sm(40, 130, px)); X.loud = 1 + (X.gain - 1) * .9;   // (and his mouth opens further, or his speaking is not seen)
  X.live = reduceMotion ? 0 : 1;
  const s = S.say, sp = s ? speaker() : null; if (s && sp === F && !F.dead) { if (X.said !== s) { X.said = s; X.line = LINES[s.text] || guess(s.text, H); if (!reduceMotion) { X.say(s.text, s.dur, s.vo && VOICE[s.vo]); X.long = X.talk.len; X.talk.t = Math.max(0, now - s.t0); } } } else if (X.said) { X.said = null; if (X.talk && X.talk.t < X.talk.len) X.talk = null; }
  const [m, k, slow] = feels(F, f, H, now, X); X.mood(m, k, slow || 0, H.side ? H.side === 'L' : (f.a === undefined ? F.facing < 0 : Math.cos(f.a) < 0) !== !!K.pit);
  // where he looks
  let g = F.gaze !== undefined ? F.gaze : sp && sp !== F ? sp : sp === F ? foeOf(F) || near(F) : S.cut ? null : foeOf(F); if (g && g.p) g = { x: g.p[2].x, y: g.p[2].y, dep: g.dep }; X.aim = g && !F.dead ? g : null; }
const near = F => { let b = null, d = 260; for (const f of S.F) { if (f === F || f.dead || f.hidden) continue; const e = Math.abs(f.p[0].x - F.p[0].x); if (e < d) { d = e; b = f; } } return b; };
