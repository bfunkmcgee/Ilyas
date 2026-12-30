// The whole of how Steeliea fights, for her page (show_hunt.js): every move she has, under the weapon it is made with, and a sequence that shows it. 30 December 2026.
// What the parts of a sequence are is in spike/phrase/prowl.js (HUNT.B). show_hunt.js counts them against this list: T3.HUNT.missing is what she has and this has not.
// id; name; seq: its parts (in, mid, then, cut, ans, out, after); k: the part it is there to show, whose own words and commands are used where none are given here; w: what it is;
// when: what brings it; cmd, how: the blow the rules have for it, and how it comes out; gap: how far off he is; x: where she starts; ans: his answer;
// o: his: the blow is his; dodge: what she does about it; down: he is on the floor; back: he has his back to her; held: he has hold of her; then: what follows a grab; as: which throw; ok: false if it fails
const DEAD = 'A blow that kills him', I = '';   // (nothing for that part)
const move = (id, name, k, cmd, how, seq, gap, x, more) => ({ id, name, k, cmd, how, seq: { in: I, mid: I, ...seq }, gap, x, ...more });
const hold = (id, name, w, when, then, o, more) => ({ id, name, w, when, cmd: 'grab', how: 'ok', seq: {}, gap: 105, x: 300, o: { then, ...o }, ...more });
const his = (id, name, w, when, cmd, how, dodge, more) => ({ id, name, w, when, cmd, how, seq: {}, gap: 122, x: 300, o: { his: true, dodge }, ...more });
export const SECTIONS = [
  ['Coming in', 'Low, on hands and feet', [
    { id: 'wait', name: 'Waiting', w: 'Her weight shifts from side to side, and her head does not move', when: 'Between blows', seq: {}, gap: 150 },
    move('creep', 'The creep', 'creep', 'thrust', 'hit', { in: 'creep', cut: 'pounce', out: 'slink' }, 250, 0, { w: 'A paw at a time, and her head stays where it is', when: 'He is far off' }),
    move('bounds', 'Two bounds', 'bounds', 'overhead', 'kill', { in: 'bounds', cut: 'somer', after: 'perch' }, 240, 0, { w: 'The short way there', when: 'He is far off' }),
    move('dive', 'The dive', 'dive', 'sweep', 'kill', { in: 'dive', cut: 'risen', after: 'perch' }, 150, 0, { w: 'A roll under his swing, and she is inside his guard' })]],
  ['One knife', 'Non Cado, in her right hand', [
    move('rake', 'The rake', 'rake', 'slash', 'hit', { mid: 'rake', cut: 'by', out: 'slink' }, 130, 190),
    move('tendon', 'The tendon', 'tendon', 'sweep', 'kill', { mid: 'tendon', cut: 'nape', after: 'perch' }, 140, 230),
    move('pounce', 'The pounce', 'pounce', 'thrust', 'kill', { cut: 'pounce', after: 'perch' }, 190, 0, { w: 'Both points go in, and she rides him down' }),
    move('somer', 'Once over', 'somer', 'overhead', 'hit', { cut: 'somer', out: 'spring' }, 150),
    move('by', 'Going by', 'by', 'slash', 'hit', { cut: 'by', out: 'slink' }, 150, 190),
    move('risen', 'Up from the floor', 'risen', 'sweep', 'kill', { in: 'dive', cut: 'risen', after: 'perch' }, 160, 0, { w: 'Under his guard, and up with the whole of her behind it' }),
    move('low', 'The point', 'low', 'slash', 'hit', { mid: 'sting', cut: 'low', out: 'spring' }, 165, 0, { when: 'He has been brought low' }),
    move('nape', 'From behind him', 'nape', 'sweep', 'hit', { mid: 'tendon', cut: 'nape', out: 'slink' }, 130, 210, { w: 'He is still looking where she was', when: 'She is behind him' })]],
  ['Both knives', 'A blade in each hand', [
    move('trap', 'The trap', 'trap', 'thrust', 'hit', { mid: 'trap', cut: 'climb', out: 'spring' }, 155),
    move('climb', 'The climb', 'climb', 'thrust', 'kill', { cut: 'climb', after: 'perch' }, 160),
    move('saw', 'Twice round', 'saw', 'slash', 'hit', { cut: 'saw', out: 'slink' }, 160, 180),
    move('cross', 'Across his neck', 'cross', 'slash', 'kill', { mid: 'hook', cut: 'cross', after: 'perch' }, 160, 0, { w: 'He is brought low, and a blade goes to either side', when: 'He has been brought low' })]],
  ['Her heels', 'The steel in her shoes', [
    move('sting', 'The sting', 'sting', 'slash', 'hit', { mid: 'sting', cut: 'low', out: 'slink' }, 165),
    move('hook', 'The hook', 'hook', 'sweep', 'kill', { mid: 'hook', cut: 'wheel', after: 'perch' }, 160),
    move('nail', 'The nail', 'nail', 'thrust', 'kill', { mid: 'nail', cut: 'risen', after: 'perch' }, 150),
    move('scorp', 'The scorpion', 'scorp', 'overhead', 'hit', { cut: 'scorp', out: 'spring' }, 160),
    move('both', 'Both heels', 'both', 'thrust', 'hit', { cut: 'both', out: 'slink' }, 165),
    move('wheel', 'The wheel', 'wheel', 'sweep', 'kill', { mid: 'nail', cut: 'wheel', after: 'perch' }, 150, 0, { when: 'He has been brought low' }),
    move('off', 'Off his guard', 'off', 'thrust', 'block', { ans: 'off', out: 'slink' }, 150, 0, { ans: 'parry', when: 'He blocks her' })]],
  ['Her legs', 'Round him, and down with him', [
    move('snare', 'The snare', 'snare', 'slash', 'hit', { mid: 'snare', cut: 'cross', out: 'slink' }, 150),
    move('armlock', 'The arm', 'armlock', 'thrust', 'block', { ans: 'armlock', out: 'slink' }, 150, 0, { ans: 'parry', when: 'He blocks her' }),
    move('rana', 'Over by the neck', 'rana', 'overhead', 'hit', { cut: 'rana', out: 'slink' }, 150, 330),
    move('python', 'On his shoulders', 'python', 'overhead', 'kill', { cut: 'python', after: 'perch' }, 150),
    move('scissor', 'The scissors', 'scissor', 'sweep', 'kill', { cut: 'scissor', after: 'perch' }, 155),
    move('boa', 'The coil', 'boa', 'slash', 'kill', { mid: 'tendon', cut: 'boa', after: 'turnback' }, 140, 0, { when: 'She is behind him, and it kills him' })]],
  ['The thorn wire', 'From the reel on her left wrist', [
    move('lasso', 'The ankle', 'lasso', 'slash', 'kill', { mid: 'lasso', cut: 'wheel', after: 'perch' }, 165, 250),
    move('haul', 'The haul', 'haul', 'sweep', 'kill', { cut: 'haul', after: 'perch' }, 170, 330),
    move('reelin', 'The line', 'reelin', 'thrust', 'hit', { cut: 'reelin', out: 'spring' }, 200, 220),
    move('gallow', 'The gallows', 'gallow', 'overhead', 'hit', { cut: 'gallow', out: 'slink' }, 150, 200),
    move('windup', 'The spool', 'windup', 'slash', 'kill', { cut: 'windup', after: 'turnback' }, 150, 200),
    move('snag', 'The snag', 'snag', 'thrust', 'block', { ans: 'snag', out: 'slink' }, 165, 250, { ans: 'parry', when: 'He blocks her' })]],
  ['When she has hold of him', 'Her Grab, one time in five', [
    hold('grab', 'Up on him', 'Her legs round his waist, and the point under his chin', 'Grab', []),
    hold('grabback', 'On his back', 'Both blades at his throat', 'Grab, from behind him', [], { back: true }),
    hold('slipoff', 'He throws her off', 'His arms are up in time, and she lands on her feet', 'A Grab that fails', [], { ok: false }),
    hold('headbutt', 'Her forehead', 'She has him by the back of the neck', 'Headbutt', ['headbutt']),
    hold('knee', 'A heel to the kidneys', 'One leg comes away, and round into the back of him', 'Knee', ['knee']),
    hold('kneeback', 'A heel to the gut', 'From his back, round to the front of him', 'Knee, from behind him', ['knee'], { back: true }),
    hold('elbow', 'The pommel', 'The butt of the knife, on the side of his head', 'Elbow', ['elbow']),
    hold('push', 'Kicked away', 'Both heels on his chest, and off over backward', 'Push', ['push'], {}, { x: 330 }),
    hold('hip', 'Thrown by the neck', 'From his waist to his shoulders, and over', 'Throw', ['throw'], { as: 'hip' }, { x: 330 }),
    hold('slam', 'Ridden down', 'She takes him down under her', 'Throw', ['throw'], { as: 'slam' }),
    hold('hipback', 'Over, from his back', 'Both blades at his throat, and over', 'Throw, from behind him', ['throw'], { as: 'hip', back: true }, { x: 330 })]],
  ['When he has hold of her', 'She is not there for long', [
    { id: 'shoulder', name: 'Heels round his neck', w: 'Down on her hands, and he goes over her', when: 'Throw', cmd: 'throw', how: 'ok', seq: {}, gap: 50, x: 330, o: { held: true, as: 'shoulder' } },
    { id: 'freefront', name: 'Out from under him', w: 'A heel through his foot, and flat to the floor', when: 'Break free', cmd: 'breakfree', how: 'ok', seq: {}, gap: 50, x: 330, o: { held: 'front' } },
    { id: 'freeback', name: 'Out, and round', w: 'He has her from behind. A heel through his foot, and she turns to him', when: 'Break free', cmd: 'breakfree', how: 'ok', seq: {}, gap: 50, x: 330, o: { held: true } }]],
  ['When he swings', 'Out of its way, or stopped', [
    his('flat', 'Under it', 'Flat on the floor, and it goes over', 'She dodges', 'slash', 'dodge', 'flat'),
    his('leapover', 'Over it', 'Straight up off all fours', 'She dodges a Sweep', 'sweep', 'dodge', 'leap'),
    his('overback', 'Over backward', 'Off her hands, her heels past his face', 'She dodges a Thrust or a Sweep', 'thrust', 'dodge', 'over', { x: 330 }),
    his('round', 'Round it', 'Half a turn on her hands, to one side of it', 'She slips aside', 'overhead', 'dodge', 'round', { ans: 'slip' }),
    his('heel', 'The heel stops it', 'Back on one hand, and the steel of her shoe takes the blade', 'She blocks', 'slash', 'block', 'heel', { ans: 'parry' }),
    his('between', 'Between the two', 'Caught where her blades cross, and thrown aside', 'She blocks an Overhead', 'overhead', 'block', 'cross', { ans: 'parry' }),
    his('struck', 'She is hit', 'Knocked back along the floor, her hand dragging', 'It lands', 'thrust', 'hit', null, { x: 330 }),
    his('landed', 'She is hit hard', 'Over once, and down as she stood', 'It lands hard', 'slash', 'crit', null, { x: 330 }),
    move('past', 'Past him', 'past', 'thrust', 'dodge', { ans: 'past', out: 'slink' }, 150, 190, { ans: 'slip', when: 'He steps aside from her' })]],
  ['When he is down', 'She comes out of the air', [
    { id: 'prey', name: 'Down on him', w: 'Both points, and off him before he can take hold of her', when: 'Any blow at a man on the floor', cmd: 'thrust', how: 'hit', seq: {}, gap: 165, x: 210, o: { down: true, dodge: 'point' } },
    { id: 'preyheel', name: 'Both heels, on him', w: 'Over once in the air, and she lands on him', when: 'Any blow at a man on the floor', cmd: 'thrust', how: 'hit', seq: {}, gap: 165, x: 210, o: { down: true, dodge: 'heels' } }]],
  ['Going out', 'What she does when it is done', [
    move('spring', 'Over backward', 'spring', 'overhead', 'hit', { cut: 'scorp', out: 'spring' }, 160, 260, { when: 'He is still standing' }),
    move('leap', 'Off his back', 'leap', 'sweep', 'hit', { mid: 'tendon', cut: 'nape', out: 'leap' }, 130, 210, { when: 'She is up on his back' }),
    move('slink', 'Back down', 'slink', 'thrust', 'hit', { cut: 'pounce', out: 'slink' }, 165, 0, { when: 'He is still standing' }),
    move('perch', 'Stays over him', 'perch', 'thrust', 'kill', { cut: 'risen', after: 'perch' }, 130, 0, { when: 'He is dead' }),
    move('turnback', 'Looks back once', 'turnback', 'slash', 'kill', { cut: 'by', after: 'turnback' }, 150, 190, { when: 'He is dead, and she is past him' })]],
  ['All of it together', 'One way of hers behind another', [
    move('c1', 'Blade, heel, both blades', null, 'slash', 'kill', { mid: 'trap', then: ['sting'], cut: 'cross', after: 'perch' }, 150, 0, { when: DEAD, w: 'She takes his sword arm, brings his head down, and is waiting for it' }),
    move('c2', 'Three heels', null, 'slash', 'kill', { mid: 'nail', then: ['hook'], cut: 'wheel', after: 'perch' }, 145, 0, { when: DEAD, w: 'Through his foot, round his ankle, and round to his neck' }),
    move('c3', 'Held, pinned, climbed', null, 'thrust', 'kill', { mid: 'trap', then: ['nail'], cut: 'climb', after: 'perch' }, 150, 0, { when: DEAD, w: 'His blade, his foot, and then the rest of him' }),
    move('c4', 'Pinned, and up', null, 'overhead', 'hit', { mid: 'trap', then: ['nail'], cut: 'python', out: 'spring' }, 150, 0, { when: 'One of her best blows', w: 'He can not step back, and she is on his shoulders' }),
    move('c5', 'Wire, and both blades', null, 'slash', 'kill', { in: 'creep', mid: 'lasso', cut: 'cross', after: 'perch' }, 250, 200, { when: 'Slash', w: 'It brings him down to where she is' }),
    move('c6', 'Under, behind, and down', null, 'slash', 'kill', { in: 'dive', mid: 'tendon', cut: 'boa', after: 'turnback' }, 160, 0, { when: DEAD, w: 'A roll, the tendon, and her legs and both knives' }),
    hold('c7', 'All of the hold', 'Forehead, heel, pommel, and over by the neck', 'Grab, and all that follows it', ['headbutt', 'knee', 'elbow', 'throw'], { as: 'hip' }, { x: 330 }),
    move('c8', 'Everything', null, 'slash', 'kill', { in: 'creep', mid: 'trap', then: ['nail', 'snare'], cut: 'cross', after: 'perch' }, 250, 200, { w: 'A blade, a heel, her legs, and both blades', when: 'A blow that kills the last man standing' })]],
];
