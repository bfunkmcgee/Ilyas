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
// the eyes); side: the side a crooked smile is always on (else the one we see); jaw: how wide he speaks; easy, fight, win, hit: what he wears when nothing is happening, in a fight, over a man he has put down, when he is struck
const EVERYONE = { gain: 1, blink: 1, live: 1, jaw: 1, easy: ['calm', 1], fight: ['wary', .7], win: ['wry', .5], hit: ['hurt', 1], say: ['calm', 1] };
export const MIEN = {
  // the desert taught him to show nothing. What gets out goes to one side of his mouth
  Ilyas: { gain: .9, blink: .7, live: .7, base: { dn: .08, press: .10 }, jaw: .85, fight: ['grim', .75], win: ['wry', .75] },
  // a hunter: she does not blink much, and her smile stays below the eyes
  Steeliea: { gain: .85, blink: .55, live: .5, base: { droop: .05 }, smile: { sq: .4, ch: .5 }, fight: ['sly', .75], win: ['contempt', .8], hit: ['angry', 1] },
  // sweet all over the mouth, and nothing at all in the eyes
  Tuiolet: { side: 'L', gain: 1, blink: .7, live: .8, base: { smL: .10 }, smile: { sq: .05, ch: .35, droop: .3, dn: 0 }, easy: ['warm', .55], fight: ['glad', .6], win: ['glad', .9], hit: ['furious', .9], say: ['warm', .6] },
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
  Amri: { gain: 1, easy: ['warm', .2] }, Tamm: { gain: 1.1, jaw: 1.15, base: { dn: .1 }, easy: ['wary', .3] }, Dob: { gain: 1.3, live: 1.6, easy: ['warm', .5] },
};
// a hired man: nobody taught him to hide it
const HIRED = { gain: 1.25, live: 1.3, fight: ['angry', .55], win: ['glad', .5] };
// ---------- what a line is said with: [mood, how much], or several, each from so far through it ----------
const LINES = {
  'The sun takes its time out here.': ['weary', .35], 'On the wire it dropped like a stone, and the cold came up out of the ground.': [[0, 'sad', .3], [.6, 'grim', .5]], 'Going to be a long night.': ['wry', .55],
  'Every floor lit. Hallowell knows I’m coming. Good.': [[0, 'wary', .5], [.8, 'wry', .95]], 'Turn the bike around, elf. Hallowell’s paying, and there’s six of us.': [[0, 'angry', .6], [.6, 'glad', .5]], 'I counted.': ['wry', .7],
  'Hallowell pays by the ear, elf. We’d have done you for nothing.': [[0, 'sly', .8], [.55, 'glad', .9]], 'Then you’ve been overpaid.': ['wry', .75], 'On your feet! It’s one elf! Put him down!': ['furious', .9], 'Qadir always did like a big entrance.': ['wry', .7],
  'Ilyas. I set your table. I hoped you’d come to eat.': [[0, 'warm', .7], [.55, 'sad', .75]], 'We drank from the same cup, Qadir.': ['sad', .6], 'Thirty years, and the family never once filled mine. Hallowell did.': [[0, 'sad', .6], [.35, 'angry', .7], [.8, 'grim', .8]], 'I met his money on the way here. It’s lying in the road.': [[0, 'calm', 1], [.6, 'grim', .7]],
  'Then there’s only me left. Last orders, old friend.': [[0, 'sad', .8], [.55, 'warm', .7]], 'I’ll settle the bill.': ['grim', .8], 'Qadir always said you’d come in through the front.': ['sly', .8], 'He never said you’d bring the front with you.': ['contempt', .8], 'He’s on the step outside. Go and sit with him.': [[0, 'grim', .5], [.55, 'angry', .7]],
  'Front of house was Qadir’s mess. Back of house is mine.': ['angry', .6], 'I’m only passing through.': ['wry', .5], 'Chef. Eighty-six him.': ['contempt', .8], 'Hold still. One clean cut.': ['glad', .6],
  'Ranger mithril. That coat was worth more than all three of them.': [[0, 'surprised', .35], [.35, 'wry', .8]], 'Send Hallowell the bill.': ['wry', .7], 'Mr. Hallowell isn’t taking visitors.': ['contempt', .6], 'He’ll make time.': ['grim', .6], 'You think the Sareths will thank you for this?': ['contempt', .8], 'I’m not paid to be thanked.': ['grim', .5],
  'Ilyas. Clean work tonight. The family is grateful.': ['warm', .6], 'Then take me home.': ['weary', .6], 'Thirty years I carried the family’s cup.': [[0, 'sad', .7], [.6, 'angry', .7]], 'And tonight the family drinks first. Nothing personal, Ilyas. It never is.': ['warm', .8], 'By morning, you were never ours.': ['warm', 1],
  'Thirty years I kept your table, Ilyas.': ['angry', .8], 'Then you know I never leave without paying.': ['effort', .5], 'The family’s helicopter. I know every face they keep. Not his.': [[0, 'surprised', .4], [.6, 'wary', .9]], 'Long way down.': ['sly', .8], 'After you.': ['wry', .6], 'Give him the drums!': ['furious', .8],
  // (the masked ball's, for when it is in: claude/ballroom-guests)
  'You have never danced this.': ['sly', .6], 'You are watching your feet. We have not begun.': ['wry', .7], 'Handsome whip.': ['sly', .9], 'Someone knew I was coming, that night. I have wondered who.': [[0, 'calm', 1], [.6, 'contempt', .9]], 'What a thing to say at a party.': [[0, 'surprised', .45], [.3, 'glad', .8]],
  'Please see our guests out.\nPlease and thank you! \u2665\uFE0E': [[0, 'warm', .8], [.5, 'glad', 1]], 'A disgraced lady and a stray. You do make a handsome pair.': [[0, 'contempt', .8], [.6, 'glad', .7]], 'If manners could kill.': ['contempt', .8], 'Much better than your waltz. Thank you for the help.': ['wry', .8], 'There’s more of us up top, elf.': ['glad', .7],
};
// a line nobody has looked at: by how it ends
const guess = (t, H) => /!/.test(t) ? ['angry', .7] : /\?/.test(t) ? ['doubtful', .4] : /…|\.\.\./.test(t) ? ['weary', .5] : H.say;
// (what a line is said with, for whoever is not in the game: the test page)
export const lineOf = (text, id) => ({ mood: LINES[text], voice: VOICE[id] });
const manner = K => Object.assign({}, EVERYONE, K.name === 'crew' ? HIRED : MIEN[K.name]);

// ---------- what has happened to each of them ----------
const SEEN = new WeakMap(); let seenAt = -1, fell = -99, fellF = null;
function look(now) { if (now === seenAt) return; if (now < seenAt - .05 || now > seenAt + 2) fell = -99; seenAt = now; for (const F of S.F) { let q = SEEN.get(F); if (!q || now < q.t - .05 || q.max !== F.maxHp) SEEN.set(F, q = { hp: F.hp, max: F.maxHp, dead: !!F.dead, t: now, hit: -99, k: 0, died: F.dead ? now - 9 : 1e9 }); if (F.hp < q.hp - .01) { q.hit = now; q.k = cl(.55 + (q.hp - F.hp) / (F.maxHp || 100) * 2.2, 0, 1.15); } if (F.dead && !q.dead) { q.died = now; if (F.hp <= 0) { fell = now; fellF = F; } } if (!F.dead) q.died = 1e9; q.hp = F.hp; q.dead = !!F.dead; q.t = now; } }
export const speaker = () => { const s = S.say; if (!s) return null; const n = s.who; return S.F.find(f => f.name === n) || (n === HERO_NAME ? S.F[0] : null) || S.F.find(f => f.name && n.startsWith(f.name + ' ')) || S.F.find(f => !f.dead && !f.hidden && f.idx !== 0 && (f.title === n || f.role === n)) || null; };
const foeOf = F => { let b = null, d = 1e9; for (const f of S.F) { if (f === F || f.dead || f.hidden || f.team === F.team) continue; const e = Math.abs(f.p[0].x - F.p[0].x) + Math.abs(f.dep - F.dep); if (e < d) { d = e; b = f; } } return b; };
// what he feels now: [mood, how much, how long it takes to come (seconds; 0: as fast as a face goes)]
function feels(F, f, H, now, X) {
  const q = SEEN.get(F) || { hit: -99, died: 1e9 }, a = F.feel; X.shut = 0;
  if (F.severed) { X.shut = .55; return ['dead', 1]; }
  if (F.dead) { const u = now - q.died; X.shut = F.human ? .30 * sm(.5, 1.6, u) : sm(.9, 1.8, u); return u < .55 ? ['hurt', 1] : ['dead', 1, .5]; }
  if (now - q.hit < .55 + .35 * q.k) return [H.hit[0], H.hit[1] * q.k];
  if (a && (a.until == null || now < a.until)) return [a.m, a.k ?? 1, a.in || 0];
  const s = S.say; if (s && X.said === s && X.line) { const L = X.line; if (typeof L[0] === 'string') return [L[0], L[1], .15]; const u = (now - s.t0) / Math.max(.5, X.long || s.dur); let r = L[0]; for (const e of L) if (u >= e[0]) r = e; return [r[1], r[2], .15]; }
  if (F.downed || F.daze > 0) return ['dazed', .8, .2];
  const cut = !!S.cut || !!(S.ex && S.ex.on), foe = !cut && foeOf(F), fast = f.m && f.m.fast || 0; if (F.clinch) return ['effort', .9];
  if (!cut && fast > .35) { X.strove = now; X.hard = Math.max(X.hard || 0, fast); } if (!cut && X.strove != null && now - X.strove < .28 && now >= X.strove) return ['effort', .55 + .45 * X.hard]; X.hard = 0;
  if (foe) { if (F.human && fellF && fellF !== F && fellF.team === F.team && now - fell < 1.3 && now >= fell) return ['horrified', .9]; if (fellF && fellF.team !== F.team && now - fell > .35 && now - fell < 2.4) return [H.win[0], H.win[1], .3]; const l = F.hp / (F.maxHp || 100); return l < .34 ? [F.human ? 'afraid' : 'weary', .8, .4] : [H.fight[0], H.fight[1], .3]; }
  return [H.easy[0], H.easy[1], .4]; }

// ---------- one of them, about to be drawn ----------
// f: his figure; px: how tall his head is on the canvas. A head too small to be read is let be; the smaller it is the more is made of what it does
export const FACES = { on: true, least: 20, now: false };   // (now: a face is made ready in one go, for a tool)
export function mien(f, F, K, now, px) {
  look(now); if (!f.head || !FACES.on || S.classicLook || S.story && S.story.carry != null) {   // (Qadir's flower, carry.js: its two men have eyelids and a mouth made for that scene)
    if (f.face) { f.face.free(); f.face = null; } return; } if (px < FACES.least) return;
  if (f.face && f.face.K !== K) { f.face.free(); f.face = null; }
  if (!f.face) { const R = f.head.geometry.userData.face; if (!R || f.noFace === K) return; const kit = faceKit(f.head.geometry, K, FACES.now); if (kit === undefined) return; if (!kit) { f.noFace = K; return; } f.face = new Face(kit, f.head, f.headM, manner(K)); f.face.K = K; f.face.who = null; f.face.come = now - (f.at ?? -9) < .3; }
  const X = f.face, H = X.habit; if (X.who !== F) { X.who = F; X.seed = (F.seed || F.idx || 0) % 97 * .37; X.t = X.come ? now - .016 : null; X.come = false; X.said = null; X.talk = null; X.strove = null; }
  X.gain = 1 + .45 * (1 - sm(40, 130, px)); X.live = reduceMotion ? 0 : 1;
  const s = S.say, sp = s ? speaker() : null; if (s && sp === F && !F.dead) { if (X.said !== s) { X.said = s; X.line = LINES[s.text] || guess(s.text, H); if (!reduceMotion) { X.say(s.text, s.dur, s.vo && VOICE[s.vo]); X.long = X.talk.len; X.talk.t = Math.max(0, now - s.t0); } } } else if (X.said) { X.said = null; if (X.talk && X.talk.t < X.talk.len) X.talk = null; }
  const [m, k, slow] = feels(F, f, H, now, X); X.mood(m, k, slow || 0, H.side ? H.side === 'L' : (f.a === undefined ? F.facing < 0 : Math.cos(f.a) < 0) !== !!K.pit);
  // where he looks
  let g = F.gaze !== undefined ? F.gaze : sp && sp !== F ? sp : sp === F ? foeOf(F) || near(F) : S.cut ? null : foeOf(F); if (g && g.p) g = { x: g.p[2].x, y: g.p[2].y, dep: g.dep }; X.aim = g && !F.dead ? g : null; }
const near = F => { let b = null, d = 260; for (const f of S.F) { if (f === F || f.dead || f.hidden) continue; const e = Math.abs(f.p[0].x - F.p[0].x); if (e < d) { d = e; b = f; } } return b; };
