// Ilyas: the long black coat, the swept-back hair, the arc-blade.
import * as M from './model.js';
const C = M.COL;
export const ILYAS = {
  name: 'Ilyas', col: { cloth: C.cloth, cuff: C.cloth2, trim: C.gold, trouser: C.trouser, neck: C.skinDk, glove: C.glove, toe: C.gold }, glow: [150, 250, 238],
  build: { wide: 1, span: 1, stance: 1, chest: 1, waist: 1, hips: 1, belly: 1, back: 1, neck: 1, shoulder: 1, arms: 1, legs: 1, hands: 1, feet: 1 }, headK: 1.06, hem: -.15, cuffEdge: true, collar: true, weapon: 'elven',
  head: () => M.head({ skin: C.skin, eye: C.eye, scalp: C.hairDk, ear: [1.25, .42], bands: true, brow: [.5, .16, C.skinDk] }), hair: M.hair, bodyTex: M.bodyTex, sleeveTex: M.sleeveTex, arc: true, wears: true, reach: [4.5, 58], bow: 5.4, gem: M.gem,
  skirt: { tex: M.skirtTex, lining: [.047, .165, .141], len: 62, at: .17, out: 1.10 } };
