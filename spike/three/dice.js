// The bundle's own dice (build.py puts them in for every Math.random in it): three.js throws some for the name of every object it makes,
// and the game's checks seed Math.random and count on nobody else throwing it.
let a = 0x2F6E2B1;
export const threeDice = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
