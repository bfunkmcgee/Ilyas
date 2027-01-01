// The faces of those at the ball who are drawn with the crowd and are seen close: the Peacemaker, the band leader, the guard, the two lords. What a face feels, says and looks at is worked out as
// for everybody else who has one (face.js, mien.js: the moods, the speech read off a line's letters, the blinks, the eyes that jump and rest); here it is made into a row of sixteen numbers, and
// the vertex shader moves their skin by it (crowd.js, lively; guests.js, skinMoves). A scene says it on the body: q.face = { id, name, m, k, slow, hush }: whose face it is, what name he speaks by,
// his mood and how much of it, how long it takes to come, and that his lips are still. Drawing only.
import { Face, XI } from './face.js';
import { lineOf, heardBy } from './mien.js';
import { cl, sub, nrm, dot } from './shape.js';
/* global S, reduceMotion */
const HABITS = {
  // she has seen everything, and is kind about it: her eyes smile before her mouth does
  peacemaker: { gain: 1.0, blink: .75, live: .8, jaw: .85, base: { ch: .1, in: .08 } },
  maestro: { gain: 1, blink: .9, live: 1.2, jaw: .8 }, guard: { gain: .9, blink: .45, live: .4, jaw: .9, base: { dn: .2, press: .1 } },
  lord: { gain: 1.2, blink: 1.1, live: 1.2, jaw: 1.1, base: { fr: .12 } } };
const WITS = new Map(), nowOf = (L, u) => { if (!L || typeof L[0] === 'string') return L; let r = null; for (const e of L) if (u >= e[0]) r = [e[1], e[2]]; return r; };
export const CELLS = 4;
// F: his head's bone (its own x, y and z and where it is), by which his eyes are turned the rest of the way to what he looks at
export function faceRow(q, F, out, at) { const f = q.face, now = f.t; let w = WITS.get(f.id); if (!w) { w = Object.create(Face.prototype).begin(HABITS[f.kind || f.id] || HABITS.lord); w.skin = w.lids = () => {}; w.seed = [...f.id].reduce((a, c) => a + c.charCodeAt(0) * .37, 0) % 19; WITS.set(f.id, w); }
  w.live = reduceMotion ? 0 : 1; const s = S.say, mine = s && f.name && s.who === f.name && !f.hush; let m = f.m || 'calm', k = f.k ?? .6, slow = f.slow ?? .4;
  if (mine) { if (w.said !== s) { w.said = s; w.line = lineOf(s.text).mood; if (!reduceMotion) { w.say(s.text, s.dur, null, 1.15); w.long = w.talk.len; w.talk.t = Math.max(0, now - s.t0); } } const r = nowOf(w.line, (now - s.t0) / Math.max(.5, w.long || s.dur)); if (r) { [m, k] = r; slow = .2; } } else { if (w.said) { w.said = null; w.talk = null; } const h = s && f.name && heardBy(s.text, f.name), r = h && nowOf(typeof h[0] === 'string' ? [[.2, ...h]] : h, (now - s.t0) / Math.max(.8, s.text.length * .062)); if (r) { [m, k] = r; slow = .5; } }
  // (words nobody hears: two lords at each other)
  if (f.mutter && !mine) { const n = Math.floor(now / 1.6); if (w.mut !== n) { w.mut = n; w.say(['You have no right to it, sir', 'I never said that and you know it', 'Your father would be ashamed', 'Not one sack, not one'][Math.abs(n + (f.kind ? w.seed | 0 : 0)) % 4], 1.5, null, 1.1); } } else if (w.mut != null && !f.mutter) { w.mut = null; if (!mine) w.talk = null; }
  w.mood(m, k, slow); const d = nrm(sub(q.eye || q.look, q.head)), a = dot(d, F[0]), y = Math.atan2(dot(d, F[2]), a), p = Math.asin(cl(dot(d, F[1]), -1, 1)); w.look(cl(y, -.6, .6), cl(p, -.45, .4)); w.shut = f.shut || 0; w.step(now);
  const v = n => w.w[XI[n]], seal = cl(v('seal'), 0, 1), cu = w.cu, lid = i => cl((cu[i] + cu[i + 1]) / 2, -.3, 1);
  out.set([cl(v('jaw'), 0, 1.2) * (1 - .94 * seal), cl(v('puck') + .75 * v('funn'), 0, 1.2), cl((v('stL') + v('stR')) / 2, 0, 1.2), cl(v('press') + .6 * seal + .4 * v('tuck'), 0, 1.2), v('smR'), v('smL'), (v('frL') + v('frR')) / 2, cl((v('snL') + v('snR')) / 2 * .6 + .35 * v('funn'), 0, 1.2), (v('inL') + v('inR')) / 2, v('outR'), v('outL'), (v('dnL') + v('dnR')) / 2, lid(0), lid(4), w.gz[0], w.gz[1]], at); return w; }
export const facesGone = () => WITS.clear();
