// The Lantern's solid front (spike/three/lanternshape.js) written out for front_light.py: node front.mjs, then python3 front_light.py
import fs from 'fs';
import { all, GLOWS } from '../../../spike/three/lanternshape.js';
const B = all(), f = (n, a, T) => fs.writeFileSync(new URL('front_' + n + '.bin', import.meta.url), Buffer.from(new T(a).buffer));
f('p', B.p, Float32Array); f('n', B.n, Float32Array); f('c', B.c, Float32Array); f('m', B.m, Uint8Array); f('i', B.i, Uint32Array); fs.writeFileSync(new URL('front_glows.json', import.meta.url), JSON.stringify(GLOWS)); console.log(B.size, 'points', B.i.length / 3, 'faces');
