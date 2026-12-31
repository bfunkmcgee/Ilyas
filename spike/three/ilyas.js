// Ilyas: the long black coat, the swept-back hair, the arc-blade. His head is ilyashead.js, what he wears ilyascoat.js.
import * as M from './model.js';
import { head, hair, faceTex } from './ilyashead.js';
import * as W from './ilyascoat.js';
const C = M.COL;
export const ILYAS = {
  name: 'Ilyas', col: { cloth: C.cloth, cuff: C.cloth2, trim: C.gold, trouser: C.trouser, neck: C.skinDk, glove: C.glove, toe: C.gold }, glow: [150, 250, 238],
  build: { wide: 1, span: 1, stance: 1, chest: 1, waist: 1, hips: 1, belly: 1, back: 1, neck: 1, shoulder: 1, arms: .93, legs: 1, hands: 1, feet: 1 }, headK: .98, hem: -.15, cuffEdge: true, collar: true, weapon: 'elven',
  head: head(true), faceTex, fineFace: 3, eyeY: .6, hair, bodyTex: W.bodyTex, sleeveTex: W.sleeveTex, legTex: W.legTex, vestTex: W.vestTex, armTex: W.armTex, collarTex: W.collarTex, armGrid: [27, 17], legGrid: [25, 17], yoke: W.yoke, creases: W.creases, extras: W.extras, fistOf: W.fist, openOf: W.openHand, shoeOf: W.boot,
  lean: .92, arc: true, wears: true, reach: [4.5, 58], bow: 5.4, gem: M.gem,
  skirt: { tex: W.skirtTex, lining: [.047, .165, .141], quilt: true, len: 62, at: .17, out: 1.10 } };
