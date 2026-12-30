// The people at supper in the Lantern Bistro's windows. They are seen from the street, a head the height of a thumbnail's edge, so each is a picture taken once in each of the ways
// he sits, drinks and stands up to look (envx/env_street.js, dSprite); the picture is of a figure, as everyone's is. The painter's own roll of each (dinerSpec: elf or human, man or
// woman, his cloth, his hair) is read here and put together on the shared body, as the crews are (crew.js).
import { Solid, madd } from './shape.js';
import { H, lock, skull } from './wardrobe.js';
import { crewKit, crewOK, hair as crewHair, head as crewHead } from './crew.js';
import { back, fall } from './elves.js';
const D = Math.PI / 180, KITS = new WeakMap(), PLAIN = new Set(['crop', 'sidepart', 'curly', 'bald']);
export const guestOK = sp => !!sp && !sp.room && !!sp.head && !!sp.outfit && !!sp.col && !sp.shape;
// a woman's hair, or an elf's: drawn back from the brow and falling, gathered low, or cropped close
function hairOf(sp) { const S = new Solid(), h = sp.head.hair, c = sp.col, C = [c.hair, c.hairShade || c.hair, c.hairHi || c.hair]; let n = back(S, C, { end: 196, wide: 70, w: 1.35, pinch: h === 'longfall' || h === 'platinum' ? .25 : .8, th: .7 });
  if (h === 'longfall' || h === 'platinum') for (const [z, L, w, x] of [[0, 30, 3.0, -9.2], [2.6, 28, 2.5, -8.7], [-2.6, 28, 2.5, -8.7], [4.6, 24, 1.8, -6.9], [-4.6, 24, 1.8, -6.9]]) { fall(S, [x, 2.6 - Math.abs(z) * .1, z], [-.35, -1, 0], L, w, C[n % 3], H + (n * 7) % 30, { g: .25, flat: .42, tip: 5 }); n++; }
  else if (h === 'lowtail' || h === 'silver') fall(S, [-9.4, -1.6, 0], [-.6, -1, 0], 19, 2.1, C[0], H + 9, { g: .3, flat: .7 });
  else if (h === 'pulled' || h === 'topknot') { const [p, o] = skull((h === 'topknot' ? 112 : 172) * D, 0), q = madd(p, o, 1.7); S.egg(q, [2.7, 0, 0], [0, 2.6, 0], [0, 0, 2.6], C[0], H + 9); S.egg(madd(q, o, .5), [2.0, 0, 0], [0, 2.1, 0], [0, 0, 2.1], C[1], H + 16); }
  else for (const s of [1, -1]) lock(S, [1.6, 4.8, 5.9 * s], [.1, -1, .2 * s], [0, -1, 0], 7, 1.7, .5, C[1], H + 12);
  return S.geo(); }
export function guestKit(sp, F) { let K = KITS.get(sp); if (K) return K; const elf = sp.race === 'elf', w = sp.head.hair === 'pulled' || ['longfall', 'platinum', 'pixie'].includes(sp.head.hair) || sp.outfit.top === 'vestTop', c = sp.col, plain = PLAIN.has(sp.head.hair), cloth = sp.outfit.top === 'coat' ? c.coat : c.suit || c.vest;
  // (a man of the crews, dressed for supper)
  const as = { race: 'human', room: 'dining', shape: { chest: 1, waist: w ? .9 : 1, hips: 1, belly: 1, back: 1, neck: w ? .8 : 1, shoulder: w ? .88 : 1, arms: w ? .84 : 1, legs: 1, hands: w ? .86 : 1 }, outfit: { top: 'suit', sleeves: 'jacket', neck: sp.outfit.neck, tie: w ? null : sp.outfit.tie === 'bow' ? 'bow' : 'tie' }, head: { skull: ['human', 'flat', 'round', 'gaunt'].includes(sp.head.skull) ? sp.head.skull : 'human', hat: null, hair: plain ? sp.head.hair : 'crop', beard: ['full', 'short', 'goatee'].includes(sp.head.beard) ? sp.head.beard : null },
    col: { ...c, suit: cloth, shirt: w ? c.vest || cloth : c.shirt, lapel: elf ? c.accent : c.lapel, trouser: c.trouser || cloth, tie: c.tie || '#0e0c0a' } }; if (!crewOK(as)) return null;
  const B = crewKit(as, F), skin = elf ? '#2c2433' : '#4a382e'; K = { ...B, name: 'guest', sig: null, col: { ...B.col, glove: skin, neck: elf ? '#1c1622' : '#2c201a' }, build: { ...B.build, fem: w, ...(w ? { bust: .36, full: 4.4, wide: .86, span: .87 } : {}) }, head: () => crewHead(as, skin, { man: !w, ear: elf ? [1, .32] : [0, 0] }), hair: () => plain ? crewHair(as, 7) : hairOf(sp) };
  KITS.set(sp, K); return K; }
