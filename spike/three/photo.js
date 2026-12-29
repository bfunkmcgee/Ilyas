// The photographed surfaces the filmed places are made of (V144; asked for on 29 December 2026: "alter the 3d scenes so they match the 2d ones"; the 2D ones are
// pictures since the 28th, envx/env_pics.js). A set of them is one picture-array of square tiles, each made to run on from itself; envx/art_solid.js has
// them (scripts in docs/art/prologue). A tile is kept as its colour over its own mean (REST is where 1 lies), so that it brings a surface its wear, its joints
// and its stains, and the colour is still the place's own. How high a point of it stands is read from how light it is.
// Until they are in, and where they cannot be had, a place is drawn as it was, from the shader's own patterns (phOn 0).
import * as THREE from 'three';
/* global EnvLook */
export const SIZE = 512, REST = .42;
// the sets: each a list of tiles, a tile's place in it is its layer; what each of them is in the shaders: how many units of the world one tile covers
export const SOLID = ['cream', 'green', 'brick', 'hex', 'stone', 'iron', 'wood', 'ballast', 'tread', 'brass', 'enamel', 'tin', 'deck'];
export const HALL = Object.assign(['nero', 'floor', 'walnut', 'velvet', 'onyx', 'brass'], { art: 'hall' });
export const LAND = ['road', 'grass', 'wheat', 'plough', 'stubble', 'sand', 'wood'];
export const layer = (set, n) => { const i = set.indexOf(n); if (i < 0) throw new Error('no tile ' + n); return i + '.'; };
const px = new THREE.DataArrayTexture(new Uint8Array(4), 1, 1, 1); px.needsUpdate = true;
export const GLSL = `uniform mediump sampler2DArray ph;uniform float phOn;
vec3 PH(vec2 u,float k){return texture(ph,vec3(u,k)).rgb*${(1 / REST).toFixed(4)};}
float PL(vec3 c){return dot(c,vec3(.35,.5,.15));}
// how a surface leans there, from the light and dark of it: s how deep, near how much of it can be seen
vec2 PB(vec2 u,float k,float h,float s){const float e=1.6/${SIZE}.;return vec2(h-PL(PH(u+vec2(e,0.),k)),h-PL(PH(u+vec2(0.,e),k)))*s;}
`;
export const uniforms = () => ({ ph: { value: px }, phOn: { value: 0 } });
const ON = new Set();
let work = null;
// a set of tiles for whoever has these uniforms: asked for, and put on the card a tile a call. Says true when it is in, or will not be
export class Photo {
  constructor(u, names, art = 'solid') { this.u = u; this.names = names; this.art = art; this.n = 0; this.tries = 0; this.tex = null; ON.add(this); }
  here() { const E = EnvLook; return !!(E.pic && E.ART && E.ART[this.art] && E.pic(this.art)); }
  step() { if (this.done) return true; const E = EnvLook, A = E.pic && E.ART && E.ART[this.art] ? E.pic(this.art) : null; if (!A) { if (++this.tries > 4000 || !E.pic || !E.ART || !E.ART[this.art]) return true; return false; }
    if (!this.data) { this.data = new Uint8Array(SIZE * SIZE * 4 * this.names.length); if (!work) { const c = document.createElement('canvas'); c.width = c.height = SIZE; work = c.getContext('2d', { willReadFrequently: true }); } }
    const im = A.im[this.names[this.n]]; if (im) { work.globalCompositeOperation = 'copy'; work.drawImage(im, 0, 0, SIZE, SIZE); this.data.set(work.getImageData(0, 0, SIZE, SIZE).data, this.n * SIZE * SIZE * 4); }
    if (++this.n < this.names.length) return false;
    const t = this.tex = new THREE.DataArrayTexture(this.data, SIZE, SIZE, this.names.length); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; this.u.ph.value = t; this.u.phOn.value = 1; return this.done = true; }
  free() { ON.delete(this); if (this.tex) this.tex.dispose(); this.data = null; this.u.ph.value = px; this.u.phOn.value = 0; }
}
// a plain picture from an art file on the card: a sky, a town (null until it is in)
export function picture(art, name, o = {}) { const A = EnvLook.pic && EnvLook.ART && EnvLook.ART[art] ? EnvLook.pic(art) : null, im = A && A.im[name]; if (!im) return null; const t = new THREE.Texture(im); t.colorSpace = THREE.NoColorSpace; t.flipY = !!o.flip; t.wrapS = o.wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.wrapT = o.wrapT ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; return t; }
