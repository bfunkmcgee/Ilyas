// The faces of Dozo and Domo, which move (his word, 1 January 2027; only the jaw did). They are machines, and it is plates that move: half a brow each side, that goes up and down and tips;
// a shutter over each lens from above and another from below; the lens itself, which turns to what he looks at and opens; the plates of the cheeks; and the jaw on its pin. Each goes where it is
// told at one even speed and stops dead, as a servo does, and never eases as a face would.
// What he feels is read from what the game says already, as it is for everybody else (mien.js): what he says and when, whether he winds up, strikes, is struck, stands open, is down;
// somebody else in there (green, sk_battle.js: toyMood). A scene can say it outright: F.feel = { m: 'polite', k: 1 }.
// Drawing only: nothing here is written where the game could read it.
import { cl, lerp, sub, mul, nrm, cross, madd } from './shape.js';
import { frame, inside, turned, browPlate, cheekPlate, lid, lens, EYES, BROW, CHEEK, LID } from './clockwork.js';
/* global S, reduceMotion, HEAD */
const NAMES = ['Dozo', 'Domo'], BOTH = NAMES.join(' and ');
// ---------- what a mood is ----------
// bu: how far up his brow is; bt: how far it is tipped, its inner end down (over 0: a scowl; under 0: a plea); one: how much higher his right half is than his left; up, lo: how far the
// shutters are shut; ck: his cheeks, up; fl: and out from his face; iris: how large the light in his eyes is; jaw: how far open
const M = {
  calm: { bu: 0, bt: .12, up: .30, lo: .16, iris: 1 },
  // their manners: the brow goes up in the middle, and the eyes smile. It is the worst thing they do
  polite: { bu: .80, bt: -.62, up: .30, lo: .46, ck: .9, iris: 1.05 },
  glad: { bu: .25, bt: .55, up: .36, lo: .56, ck: 1, jaw: .16, iris: 1.08 },
  hard: { bu: -.35, bt: .70, up: .40, lo: .28, ck: .1, fl: .15, iris: .95 },
  aim: { bu: -.60, bt: .85, up: .56, lo: .50, iris: .80 },
  strike: { bu: -.70, bt: 1, up: .10, lo: .06, ck: .5, fl: 1, jaw: .36, iris: 1.15 },
  hit: { bu: 1, bt: -.45, up: 0, lo: 0, fl: .6, jaw: .24, iris: .70 },
  lost: { bu: .55, bt: -.35, one: .9, up: .22, lo: .05, jaw: .07, iris: 1.1 },
  // somebody else at the strings: his two halves do not agree, and he grins
  strung: { bu: .15, bt: .25, one: 1.5, up: .14, lo: .34, ck: 1, jaw: .13, iris: 1.12 },
  off: { bu: -.25, bt: -.30, up: .96, lo: .30, iris: .9 } };
const KEYS = ['bu', 'bt', 'one', 'up', 'lo', 'ck', 'fl', 'iris', 'jaw', 'yaw', 'nod'], RATE = { bu: 8, bt: 9, one: 9, up: 11, lo: 9, ck: 7, fl: 12, iris: 5, jaw: 3.4, yaw: 7, nod: 6 };
// ---------- what he says ----------
// his moods through a line, by its words: [how far through it, mood, how much]
const LINES = [[/^Please expose/, [[0, 'polite', 1], [.52, 'glad', .8], [.78, 'hard', 1]]], [/^Thank you for your coop/, [[0, 'polite', 1], [.58, 'glad', 1]]]];
// how he says it: each run of vowels is the jaw down and up again, by what the vowel is, at the pace of somebody reading it out
const WIDE = { a: 1, o: .9, e: .62, i: .5, u: .55, y: .45 }, SAID = new Map(), PACE = 15;
function syllables(t) { let L = SAID.get(t); if (L) return L; L = []; for (let i = 0; i < t.length; i++) { const v = WIDE[t[i].toLowerCase()]; if (v == null) continue; const e = t.slice(i + 1).search(/[^aeiouy]/i), n = e < 0 ? t.length - i : e + 1; if (/^e$/i.test(t.slice(i, i + n)) && /^($|[^a-z])/i.test(t.slice(i + n)) && L.length) { i += n; continue; } L.push([i - .5, i + n + .7, v]); i += n - 1; } SAID.set(t, L); return L; }
export function speech(s, now) { const t = now - s.t0, L = Math.max(.6, Math.min(s.text.length / PACE, (s.dur || 9) - .2)), u = t / L; if (!(u >= 0 && u <= 1)) return { on: false, u, jaw: 0, beat: 0 }; const at = u * s.text.length; for (const [a, b, v] of syllables(s.text)) if (at >= a && at <= b) return { on: true, u, jaw: (.07 + .27 * v) * Math.min(1, 3 * Math.min((at - a) / (b - a), (b - at) / (b - a))), beat: v }; return { on: true, u, jaw: .02, beat: 0 }; }
// ---------- which mood ----------
const hash = n => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };
function moodNow(kind, now, T, dead) { if (typeof S === 'undefined') return ['calm', 1]; const F = S.F && S.F.find(f => f && f.name === NAMES[kind]) || S.ball && S.ball.toys && S.ball.toys[kind], s = S.say, mine = s && (s.who === NAMES[kind] || s.who === BOTH) ? speech(s, S.t) : null;
  if (dead || F && F.dead) return ['off', .8, mine]; if (F && F.feel) return [F.feel.m, F.feel.k ?? 1, mine]; if (T.wake < .5 || T.cold) return ['off', 1, mine];
  if (T.turn > .5) return ['strung', 1, mine]; if (mine && mine.on) { const q = LINES.find(l => l[0].test(s.text)); if (q) { let r = q[1][0]; for (const e of q[1]) if (mine.u >= e[0]) r = e; return [r[1], r[2], mine]; } return ['polite', .7, mine]; }
  const fight = S.story && S.story.step === 'fight' && !S.cut, ex = fight && S.game && S.game.ex, P = ex && ex.plan, t = ex ? S.t - ex.t0 : 0, hit = P && P.Timp != null ? P.Timp : .4; if (!fight || !F) return ['calm', 1, mine];
  if (ex && ex.A === F) { if (t < hit - .16) return ['aim', 1, mine]; if (t < hit + .30) return ['strike', 1, mine]; } if (ex && ex.D === F && t > hit && t < hit + .55) return ['hit', 1, mine];
  if (F.downed || F._du === 'open' || F.broken || F.posture === 'off') return ['lost', 1, mine]; if (F._duW) return ['aim', 1, mine]; return ['hard', 1, mine]; }

// ---------- the plates of it ----------
export class Visor {
  // own: a stiff thing of his, drawn as the rest of him is; once: what is made for one kind is made one time
  constructor(kind, W, own, once) { this.kind = kind; this.o = W.face; this.v = null; this.t = null; this.visible = true; this.jaw = 0; const P = W.P, o = W.face, two = (k, f) => [1, -1].map(s => own(once(k + s, () => f(s)))); this.brow = two('brow', s => browPlate(P, o, s)); this.cheek = two('cheek', s => cheekPlate(P, o, s)); this.lens = two('lens', () => lens(o)); this.top = two('lidT', () => lid(P, o, true)); this.low = two('lidL', () => lid(P, o, false)); }
  open(i) { const v = this.v; return v ? cl(1 - v.up - v.lo * .6, 0, 1) : 1; }
  show(on, lit) { this.visible = lit; for (const k of ['brow', 'cheek', 'top', 'low']) for (const m of this[k]) m.visible = on; for (const m of this.lens) m.visible = lit; }
  // where each of them should be now, and how far it has got on its way there
  step(now, T, dead) { const [name, k, mine] = moodNow(this.kind, now, T, dead), A = M.calm, B = M[name] || A, still = typeof reduceMotion !== 'undefined' && reduceMotion, n = this.kind * 31, w = {}; for (const q of KEYS) w[q] = lerp(A[q] || 0, B[q] || 0, k);
    if (mine && mine.on) { w.jaw = Math.max(w.jaw * .4, mine.jaw); w.bu += .35 * mine.beat; w.ck = (w.ck || 0) + .3 * mine.beat; }
    // (he is taller than anybody he looks at; and he looks from one thing to another, and never drifts)
    w.nod = .20; if (!still && !dead && name !== 'off') { const b = Math.floor(now / .9 + n * .37), c = Math.floor(now / 3.1 + n * .21), e = now / 3.1 + n * .21 - c; w.yaw = name === 'aim' || name === 'strike' ? 0 : (hash(b + n) - .5) * .5 * (hash(b * 3 + n) > .45 ? 1 : .15); w.nod += (hash(b + n + 9) - .5) * .18;
      // a blink: both shutters to, and away
      if (e < .045 && name !== 'strike' && name !== 'hit') { w.up = 1; w.lo = .34; } if (name === 'strung') { const j = Math.floor(now * 11); w.one += (hash(j + n) - .5) * 1.0; if (hash(j + n + 3) > .82) w.up += .5; w.yaw += (hash(j + n + 5) - .5) * .5; } if (name === 'hit') { const j = Math.floor(now * 17); w.up += hash(j + n) > .6 ? .5 : 0; w.one = (hash(j + n + 2) - .5) * 1.2; } }
    const v = this.v, dt = this.t == null ? 9 : now - this.t; this.t = now; if (!v || dt > .5 || dt < 0) this.v = w; else for (const q of KEYS) { const d = (w[q] || 0) - (v[q] || 0), m = RATE[q] * dt; v[q] = (v[q] || 0) + cl(d, -m, m); } this.jaw = Math.max(this.v.jaw, dead ? .22 : 0) * (this.o.drop || 1); }
  set(f, b, T) { this.step(b.now, T, b.dead); const v = this.v, o = this.o, H = b.head, put = (m, g) => { const q = inside(H, g); f.put(m, q.x, q.y, q.z, q.o, q.k); };
    for (const i of [0, 1]) { const s = i ? -1 : 1, lift = v.bu + v.one * (i ? -.5 : .5), c = BROW(o, s), e = EYES(o, s), E = { o: madd(e.o, e.x, LID.at * e.R), x: e.x, y: nrm(madd([0, 1, 0], e.x, -e.x[1])), z: null, k: 1 }; E.z = cross(E.x, E.y);
      // (tipped about the line straight out of his face: its inner end goes down; and a little forward over the eye as it does)
      put(this.brow[i], turned(frame(madd(c, [0, 1, 0], lift * (lift > 0 ? 1.8 : 1.1), [1, 0, 0], .35 * Math.max(0, v.bt)), [1, 0, 0], [0, 1, 0], [0, 0, 1]), madd(c, [0, 1, 0], lift), [1, 0, 0], .44 * v.bt * s));
      put(this.top[i], turned(E, E.o, E.z, lerp(1.50, -.10, cl(v.up, 0, 1)))); put(this.low[i], turned(E, E.o, E.z, -lerp(1.45, .02, cl(v.lo, 0, 1))));
      put(this.lens[i], Object.assign(turned(turned(frame(e.o, E.x, E.y, E.z), e.o, E.y, -.42 * v.yaw), e.o, E.z, -.42 * v.nod), { k: .5 + .5 * v.iris }));
      const q = CHEEK(o, s); put(this.cheek[i], turned(turned(frame(madd(q, [0, 1, 0], .75 * (v.ck || 0), [0, 0, 1], s * .45 * (v.fl || 0)), [1, 0, 0], [0, 1, 0], [0, 0, 1]), q, [0, 0, 1], .10 * (v.ck || 0)), q, [0, 1, 0], -s * .16 * (v.fl || 0))); } } }
void sub; void mul;
