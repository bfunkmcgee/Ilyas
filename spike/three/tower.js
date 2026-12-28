// The top of Hallowell Tower from outside, solid, for the scene on the window cleaners' cradle (hang.js): its glass face with the rooms behind it, its
// corner, the roof with the arms the ropes hang from, the office with the pane gone, and the city a long way under it (set.js, the fall's own).
// Its places: x along the face (0 is the right rope), y up (0 is the drum that rope hangs the cradle from, as it hangs level), z out from the glass.
import * as THREE from 'three';
import { Set3, HEAD, VW, raw } from './set.js';
import { Place, Mesh3, MT, NL, rgb } from './place.js';
import { lerp, cl } from './shape.js';
import { Page } from './page.js';
/* global paneTeeth */
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), rnd = i => { const h = Math.sin(i * 127.1 + 3.7) * 43758.5453; return h - Math.floor(h); };
// a bay, a floor, where a mullion is, the corner, the line of the cradle's floor (the office is two over it), the roof, how far down the street is, the office's bay
export const BAY = 108, FL = 330, BX = -48, CORNER = BX + 3 * BAY, F0 = -201, ROOF = F0 + 3 * FL + 44, DOWN = 8600, SILL = 26, TOP = 253, GAP = { x0: BX, x1: BX + BAY, y0: F0 + 2 * FL + SILL, y1: F0 + 2 * FL + TOP, y: F0 + 2 * FL }, DEEP = 420;
// the tower's crown (a sketch, Dec 27, as envx/env_roof.js paints it): a stepped plinth, a sheaf of gold spires on it and the ring of light round them. a, y, c: its middle
export function crownOn(M, a, y, c) { const gi = [.82, .59, .25], st = rgb('#1b1c24'); for (const [w, d, h] of [[132, 56, 58], [112, 44, 96]]) { M.box([a - d, y, c - w], [a + d, y + h, c + w], MT.stone, st); M.box([a - d - 3, y + h, c - w - 4], [a + d + 3, y + h + 4.5, c + w + 4], MT.brass, gi); }
  for (let k = -4; k <= 4; k++) for (const s of [-1, 1]) M.box([a + s * 44 - 1, y + 64, c + k * 23 - 1.8], [a + s * 44 + 1, y + 88, c + k * 23 + 1.8], MT.glow, [.36, 1.05, 1.0]);
  for (const [dz, dx, h, w] of [[-84, 14, 210, 13], [-46, 16, 330, 15], [8, 18, 390, 16], [62, 15, 300, 15], [92, 12, 190, 12], [-66, -8, 270, 17], [-24, -6, 430, 20], [36, 0, 520, 24], [-100, -4, 150, 12], [74, -9, 390, 19], [12, -18, 250, 15], [-48, -20, 180, 13], [98, -12, 240, 14], [52, -22, 170, 12]]) { const x = a + dx, z = c + dz, b = y + 98, p = w * .62, q = w * .45, k = dx > 10 ? .55 : h > 380 ? 1.15 : .9, at = (r, i, v) => [x + r * [1, 0, -1, 0][i % 4], v, z + r * [0, 1, 0, -1][i % 4]]; for (let i = 0; i < 4; i++) { const g = [.26, .62, .42, .15][i] * k, col = [g, g * .76, g * .36]; M.quad([at(p, i, b), at(p, i + 1, b), at(q, i + 1, b + h * .7), at(q, i, b + h * .7)], MT.glow, col); M.quad([at(q, i, b + h * .7), at(q, i + 1, b + h * .7), at(.3, i + 1, b + h), at(.3, i, b + h)], MT.glow, col.map(v => v * 1.12)); } }
  const Q = []; for (let i = 0; i <= 56; i++) { const t = i / 56 * Math.PI * 2; Q.push([a + Math.cos(t) * 140, y + 318, c + Math.sin(t) * 140]); } M.pipe(Q, 4.2, MT.glow, [.62, 1.42, 1.36], 8); }
// what the glass gives back of the city (a sketch, Dec 27): the swell of green pipes climbing to SkyTier along the horizon
const SWELL = `
float tall(float a){float u=(a+1.25)/1.60;float h=a<.35?.014+.19*pow(clamp(u,0.,1.),2.):.15*exp(-(a-.35)*7.)+.012;float s=abs(a-.33);h=max(h,s<.016?.40:s<.036?.335:s<.060?.235:0.);float t=floor(a*21.);if(a>.55&&h2(vec2(t,4.))>.66&&abs(fract(a*21.)-.5)<.17)h=max(h,.07+.10*h2(vec2(t,9.)));return h;}
vec4 pipes(float a,float e,float w){float n=84.,hall=floor(a*n/4.),H=tall((hall+.5)*4./n)*(.95+.09*h2(vec2(hall,2.)));float p=fract(a*n)-.5;H-=.004*p*p*4.;float k=smoothstep(H+w,H-w,e)*step(-.004,e);float sh=mix(.35+1.05*smoothstep(-.5,-.12,p)*smoothstep(.5,.0,p),1.,smoothstep(.002,.006,w));
 vec3 c=vec3(.150,.430,.370)*sh;vec2 g=vec2(floor(a*n*3.),floor(e*260.));c+=vec3(1.,.72,.38)*step(.955,h2(g+11.))*1.1*(1.-smoothstep(.0015,.005,w));c=mix(vec3(.260,.170,.230),c,smoothstep(-.02,.10,e)*.92);return vec4(c,k);}`;
const FACE = HEAD + SWELL + `in vec3 vP;out vec4 o;uniform vec3 eye,fog;uniform float fogK,T,side,gapOn;uniform vec4 Lp[${NL}];uniform vec3 Lc[${NL}];
const float BAY=${BAY.toFixed(1)},FL=${FL.toFixed(1)},BX=${BX.toFixed(1)},F0=${F0.toFixed(1)},SILL=${SILL.toFixed(1)},TOP=${TOP.toFixed(1)};
// what the glass gives back: the sky, its haze low down, and under that the city, a carpet of lights running to it
vec3 seen(vec3 d,float w){float e=d.y;vec3 c=mix(vec3(.175,.112,.150),vec3(.040,.050,.120),smoothstep(-.01,.30,e));if(e>=-.004){float a=atan(d.x,max(d.z,.001));vec4 s=pipes(a,e,clamp(w*1.2,.0008,.012));c=mix(c,s.rgb,s.a);}if(e<.0){float k=smoothstep(0.,-.42,e);c=mix(vec3(.150,.098,.122),vec3(.018,.026,.044),smoothstep(0.,-.20,e));vec2 q=d.xz/max(.02,-e)*22.;float f=clamp(w*22./max(.02,-e*e),0.,1.5);vec2 i=floor(q),g=fract(q)-.5;float h=h2(i),n=smoothstep(.45,.58,fb(q*.055+3.))*1.1;vec3 L=h>.93?vec3(.70,.86,1.):vec3(1.,.70,.36);c+=L*step(.62,h)*smoothstep(.34,.06,length(g))*smoothstep(.30,.65,n)*(1.-smoothstep(.25,1.1,f))*.75+vec3(1.,.62,.32)*.10*smoothstep(.30,.65,n)*smoothstep(.2,1.1,f);
  c+=vec3(.20,.16,.20)*smoothstep(.62,.80,vn(vec2(q.x*.35,q.y*3.)))*.10*(1.-smoothstep(.3,1.2,f));}return c;}
// a room behind it: p where the eye's line goes in, d which way it goes; r its own number
vec3 room(vec3 p,vec3 d,float r,float r2){vec3 lo=vec3(3.,-SILL+0.,-168.),hi=vec3(BAY-3.,TOP-SILL,0.),q=mix(lo,hi,step(0.,d)),t=(q-p)/d;t=mix(t,vec3(1e5),step(t,vec3(1e-4)));float m=min(t.x,min(t.y,t.z));vec3 h=p+d*m;bool cool=r<.26;vec3 col=cool?vec3(.60,.74,.92):vec3(1.,.72,.40),c;float lx=26.+(BAY-56.)*r2;
 vec3 lamp=vec3(lx,44.,-70.);float l=1./(1.+dot(h-lamp,h-lamp)*.00042),y=h.y/(TOP-SILL);
 if(m==t.z){c=col*(.16+.50*l);float s=abs(fract(h.x/18.)-.5);c*=.80+.20*smoothstep(.02,.07,s);c*=.86+.14*step(56.,h.y);if(r2>.4){vec2 e=abs(h.xy-vec2(38.+30.*r,128.))-vec2(17.,23.);float g=max(e.x,e.y);if(g<0.)c=g>-2.5?vec3(.60,.42,.18)*.8:col*(.10+.22*vn(h.xy*.10+r*40.));}}
 else if(m==t.y){if(d.y>0.){c=col*.17;vec2 e=abs(h.xz-vec2(BAY*.5,-80.))-vec2(34.,3.);if(max(e.x,e.y)<0.)c=cool?vec3(.95,.98,1.):vec3(1.,.93,.78);}else{c=col*(.07+.24*l);c*=.86+.14*step(.5,fract(h.x/14.));}}
 else c=col*(.11+.34*l)*(.9+.1*step(.5,fract(h.z/20.)));
 c*=.62+.38*smoothstep(0.,.35,y);
 // his desk, his chair and the lamp left on: cards half way in
 float k=(-70.-p.z)/d.z;if(k>0.&&k<m){vec3 e=p+d*k;vec2 u=vec2(e.x-lx,e.y+SILL);float dk=min(max(abs(u.x)-26.,abs(u.y-44.)-2.6),max(abs(abs(u.x)-21.)-1.6,abs(u.y-21.)-21.));dk=min(dk,max(abs(u.x-34.)-6.5,abs(u.y-46.)-15.));dk=min(dk,max(abs(u.x-34.)-1.4,abs(u.y-16.)-16.));dk=min(dk,max(abs(u.x)-1.1,abs(u.y-56.)-10.));if(dk<0.)c=vec3(.030,.024,.030);
  float sh=max(abs(u.x)-(4.5+(75.-u.y)*.35),abs(u.y-69.)-5.5);if(sh<0.)c=col*1.25+.15;c+=col*.55*exp(-max(0.,length(u-vec2(0.,62.))-6.)*.055);}
 return c;}
void main(){float ux=(side>.5?-vP.z:vP.x-BX);float b=floor(ux/BAY),k=floor((vP.y-F0)/FL),u=ux-b*BAY,v=vP.y-F0-k*FL;bool in1=side<.5&&eye.z<0.;vec3 V=vP-eye;float dist=length(V);V/=dist;vec3 N=side>.5?vec3(1.,0.,0.):vec3(0.,0.,1.);float fw=max(fwidth(vP.y),fwidth(ux));
 bool gl=v>SILL&&v<TOP;float mu=min(u,BAY-u);bool gap=gapOn>.5&&side<.5&&b==0.&&k==2.;if(gl&&mu>3.&&(gap||in1))discard;
 float r=h2(vec2(b+side*31.,k)+7.),r2=h2(vec2(b*3.1+2.,k*1.7+side*9.)),on=side<.5&&(b==0.||b==-1.)&&(k==0.||k==1.)?1.:step(.66,r);float q1=fract(r*7.3),far=smoothstep(3.,16.,fw);
 vec3 c;float spec=0.;
 // the rain on it: runs of it down the glass, that catch whatever light is near
 float cx=floor(ux/2.7),hx=h1(cx*1.37+side*5.),run=0.;if(fw<1.2){float fy=vP.y*.011+T*(.22+.5*hx)+hx*9.,g=fract(fy),wv=sin(vP.y*.09+hx*40.)*.55;float a=abs(fract(ux/2.7)-.5+wv*.32);run=smoothstep(.20,.04,a)*smoothstep(.02,.10,g)*smoothstep(.62,.12,g)*step(.42,hx);run*=1.-smoothstep(.5,1.2,fw);}
 float drop=0.;if(fw<.5){vec2 q=vec2(ux,vP.y)/1.9,i=floor(q),f=fract(q)-.5;float h=h2(i);drop=step(.82,h)*smoothstep(.30,.12,length(f-(vec2(h1(h*7.),h1(h*13.))-.5)*.4))*(1.-smoothstep(.25,.5,fw));}
 if(gl){vec3 R=reflect(V,N);R.xy+=run*.05*vec2(1.,-1.)+drop*.08;float fr=.10+.80*pow(1.-abs(dot(V,N)),3.2);vec3 rf=seen(normalize(R),fw/dist*.6);
  vec3 dn=side>.5?vec3(-V.z,V.y,V.x):V;vec3 rm=on>.5?room(vec3(u,v-SILL,0.),dn,q1,r2):vec3(.020,.022,.036)+.012*r2;
  rm=mix(rm,on*(q1<.26?vec3(.30,.38,.48):vec3(.52,.36,.20))*.62+vec3(.012,.014,.024),far);
  // a blind part of the way down in some of them
  if(on>.5&&r2>.62){float bl=TOP-(TOP-SILL)*(.18+.42*q1);if(v>bl)rm=mix(vec3(.105,.088,.070)*(.7+.5*step(.4,fract(v/5.)))+rm*.16,rm,far);}
  c=mix(rm*.92,rf,fr)+rf*.10;c+=vec3(.10,.12,.16)*drop*.6+vec3(.16,.19,.25)*run*.32;spec=1.;c*=1.-.35*smoothstep(8.,3.,mu);
  c*=1.-.45*smoothstep(SILL+7.,SILL,v)-.35*smoothstep(TOP-9.,TOP,v);}
 else {float f=abs(fract(ux/13.5)-.5);c=mix(vec3(.052,.043,.046),vec3(.028,.024,.030),smoothstep(.30,.42,f)*(1.-far));c*=.8+.4*vn(vec2(ux*.05,vP.y*.21));float e=min(abs(v-TOP-3.),abs(v-SILL+3.));c=mix(vec3(.60,.42,.19),c,smoothstep(1.1,2.2+fw,e));spec=.35;}
 if(mu<3.&&gl){c=vec3(.040,.032,.030);}
 if(in1)c=vec3(.055,.040,.030)*(gl?.6:1.);
 for(int i=0;i<${NL};i++){float Rr=Lp[i].w;if(Rr<=0.)continue;vec3 l=Lp[i].xyz-vP;float d=length(l);if(d>Rr)continue;l/=d;float a=1.-d/Rr;a*=a/(1.+d*d*.00009);float n=max(0.,dot(N,l)),h=max(0.,dot(N,normalize(l-V)));vec3 w=gl?vec3(.030*n+(.55*run+.9*drop)*(.25+pow(h,6.))+pow(h,90.)*.7):c*n*3.2+.03*n+.10*pow(h,24.);c+=Lc[i]*a*w;}
 float g=dist*fogK;c=mix(fog,c,exp(-g));o=vec4(c,1.);}`;
export class Tower {
  constructor(ink) { this.ink = ink; this.room = new Page('office', (x, h, d) => [664 - x, GAP.y + h, d - 236], [-1, 0, 0], [0, 0, 1]); const P = this.P = new Place(ink), S = this.S = new Set3(ink); this.left = [() => { S.left = []; S.build(); S.ready = true; this.streets(); }, () => { const n = S.scene.children.length; this.face(); this.pane = S.scene.children.slice(n); }, () => this.roof(), () => this.office(), ...this.room.left, () => this.prime()]; void P; }
  warm() { const f = this.left.shift(); if (f) f(); return !this.left.length; }
  // (the Pit's mouth is off to one side of here: under them are the lit streets)
  streets() { const S = this.S, h = S.hc.value.set(2500, 3300), g = S.blocks.geometry, a = g.getAttribute('at'), z = g.getAttribute('size'); for (let i = 0; i < a.count; i++) if (Math.hypot(a.getX(i) - h.x, a.getZ(i) - h.y) < 1950) z.setXYZ(i, 0, 0, 0); z.needsUpdate = true; }
  face() { const S = this.S, u = this.P.u, mk = side => raw(VW, FACE, { eye: S.eye, fog: S.fog, fogK: S.fogK, T: S.T, side: { value: side }, gapOn: this.gapOn = this.gapOn || { value: 1 }, Lp: u.Lp, Lc: u.Lc }, { side: THREE.DoubleSide }), quad = (w, h, m, f) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.frustumCulled = false; f(q); S.scene.add(q); return q; }, H = F0 + 3 * FL + DOWN, y = F0 + 3 * FL - H / 2;
    this.front = quad(2600, H, mk(0), q => q.position.set(CORNER - 1300, y, 0)); this.flank = quad(1500, H, mk(1), q => { q.rotation.y = Math.PI / 2; q.position.set(CORNER, y, -750); });
    // the mullions, standing out from it, and the ledge at each floor near them: bronze, gilt on the edge
    const M = new Mesh3(), br = rgb('#33261c'), gi = rgb('#8f6a30'); for (let b = -9; b <= 3; b++) { const x = BX + b * BAY, e = b === 3 ? 7 : 0; M.box([x - 3.4, -2600, -1], [x + 3.4 - e * .2, F0 + 3 * FL, 8], MT.iron, br, { skip: 'tub' }); M.box([x - 1, -2600, 8], [x + 1, F0 + 3 * FL, 9.2], MT.brass, gi, { skip: 'tub' }); }
    for (let k = -4; k <= 2; k++) for (const [v, d, c, m] of [[SILL - 4, 7, br, MT.iron], [SILL - .6, 8.4, gi, MT.brass], [TOP, 5, br, MT.iron]]) { const y0 = F0 + k * FL + v, h = m === MT.brass ? 1.4 : 4; M.box([CORNER - 1100, y0, -1], [CORNER + (m === MT.brass ? 1 : 0), y0 + h, d], m, c, { skip: 'b' }); }
    M.box([CORNER - 5, -2600, -6], [CORNER + 6, F0 + 3 * FL, 9], MT.brass, rgb('#6d4f26'), { skip: 'tu' }); this.P.add(M, S.scene); }
  roof() { const M = new Mesh3(), st = rgb('#3a3b48'), y = F0 + 3 * FL, ir = rgb('#4a4d58'); M.box([CORNER - 1400, y, -40], [CORNER + 8, ROOF, 12], MT.stone, st); M.box([CORNER - 1400, ROOF, -44], [CORNER + 12, ROOF + 7, 16], MT.brass, rgb('#8a6630')); M.quad([[CORNER - 1400, y + 6, -40], [CORNER, y + 6, -40], [CORNER, y + 6, -900], [CORNER - 1400, y + 6, -900]], MT.stone, rgb('#2a2b36'));
    // the two arms the ropes hang from, each on its post, with its wheel out over the drop
    for (const x of [0, -610]) { M.box([x - 7, y + 6, -150], [x + 7, ROOF + 60, -132], MT.iron, ir); M.bar([x, ROOF + 50, -150], [x, ROOF + 34, 116], 11, MT.iron, ir, 13); M.bar([x, ROOF + 10, -141], [x, ROOF + 40, -30], 6, MT.iron, ir); M.pipe([[x - 5, ROOF + 30, 107], [x + 5, ROOF + 30, 107]], 13, MT.brass, rgb('#7a6a4c'), 14); M.box([x - 16, y + 6, -190], [x + 16, y + 40, -150], MT.stone, rgb('#50505c')); }
    crownOn(M, CORNER - 560, y + 6, -420); this.P.add(M, this.S.scene); }
  // the office as it is seen from out here, through the gap: its boards and its rug, the silk of the far wall in its walnut frames, the desk, the lamps, each
  // where the room has them (from inside it is the page's own picture of it: page.js)
  office() { const M = new Mesh3(), y = GAP.y, x0 = GAP.x0 - 4 * BAY, x1 = CORNER - 4, h = 271, wood = rgb('#40311c'), wall = rgb('#7c6840'), dk = rgb('#20160f'), gi = rgb('#a87c38'), lp = [1.25, 1.02, .66];
    M.quad([[x0, y, -1], [x1, y, -1], [x1, y, -DEEP], [x0, y, -DEEP]], MT.wood, wood, { uv: [[0, 0], [x1 - x0, 0], [x1 - x0, DEEP], [0, DEEP]] }); M.quad([[x0, y + h, -DEEP], [x1, y + h, -DEEP], [x1, y + h, 0], [x0, y + h, 0]], MT.plain, rgb('#2a1e12')); M.quad([[x0, y, -DEEP], [x1, y, -DEEP], [x1, y + h, -DEEP], [x0, y + h, -DEEP]], MT.plain, wall); M.quad([[x0, y, 0], [x0, y, -DEEP], [x0, y + h, -DEEP], [x0, y + h, 0]], MT.plain, wall); M.quad([[x1, y, -DEEP], [x1, y, 0], [x1, y + h, 0], [x1, y + h, -DEEP]], MT.plain, wall);
    for (let x = x0 + 30; x < x1; x += 58) M.box([x - 5, y, -DEEP], [x + 5, y + h, -DEEP + 4], MT.wood, dk); M.box([x0, y, -DEEP], [x1, y + 86, -DEEP + 5], MT.wood, dk); M.box([x0, y + 84, -DEEP], [x1, y + 87, -DEEP + 7], MT.brass, gi); M.box([x0, y + h - 14, -DEEP], [x1, y + h - 9, -DEEP + 8], MT.brass, gi); for (let z = -90; z > -DEEP; z -= 90) M.box([x0, y + h - 7, z - 4], [x1, y + h, z + 4], MT.wood, dk); for (let x = x0 + 30; x < x1; x += 124) M.box([x - 5, y + h - 7, -DEEP], [x + 5, y + h, 0], MT.wood, dk);
    // inside of the wall of glass: the sill's board, the head, the posts
    M.box([x0, y, -13], [x1, y + SILL, -1], MT.wood, dk); M.box([x0, y + SILL, -14], [x1, y + SILL + 2, 0], MT.brass, gi); M.box([x0, y + TOP, -13], [x1, y + h, -1], MT.wood, dk); for (let b = -4; b <= 2; b++) { const x = BX + b * BAY; M.box([x - 3.5, y + SILL, -9], [x + 3.5, y + TOP, 0], MT.brass, rgb('#5e4522')); }
    // the rug, his desk and its lamp, the lamp on its stand, the three long lamps
    M.box([-266, y + .4, -202], [144, y + 1, -40], MT.plain, rgb('#2e2512')); M.box([-258, y + .9, -194], [136, y + 1.3, -48], MT.plain, rgb('#4d4530')); M.box([-140, y + 4, -146], [-72, y + 45, -102], MT.wood, dk); M.box([-142, y + 45, -148], [-70, y + 48, -100], MT.wood, rgb('#3a2616')); M.pipe([[-88, y + 48, -124], [-88, y + 62, -124]], 1.2, MT.brass, gi); M.pipe([[-88, y + 60, -124], [-88, y + 70, -124]], [11, 6], MT.glow, [.35, .85, .45], 12);
    M.pipe([[116, y, -214], [116, y + 124, -214]], 1.6, MT.brass, gi); M.pipe([[116, y + 120, -214], [116, y + 146, -214]], [15, 9], MT.glow, lp, 12); for (const [x, z] of [[16, -172], [164, -132], [394, -124]]) if (x < x1) { M.box([x - 62, y + 184, z - 4], [Math.min(x1, x + 62), y + 190, z + 4], MT.brass, gi); M.box([x - 58, y + 180, z - 3], [Math.min(x1, x + 58), y + 184, z + 3], MT.glow, lp); }
    this.P.add(M, this.S.scene);
    // what is left of the pane in its frame: the page's own broken edges of it (paneTeeth, sk_storyui.js), each a strip from the frame to where it broke
    const J = [], B = [], { x0: a0, x1: a1, y0: b0, y1: b1 } = GAP, z = 2, X = x => a1 - (x - 604), Y = q => b0 + (444 - q), Q = paneTeeth({ seed: 7, x0: 604, x1: 712, y0: 444 - (b1 - b0), y1: 444 }).T; void a0;
    for (const sd of Q) { const a = sd[0], b = sd[sd.length - 1], ux = b[0] - a[0], uy = b[1] - a[1], L2 = ux * ux + uy * uy, foot = q => { const k = ((q[0] - a[0]) * ux + (q[1] - a[1]) * uy) / L2; return [a[0] + ux * k, a[1] + uy * k]; }, P = q => [X(q[0]), Y(q[1]), z]; for (let i = 1; i < sd.length; i++) { const p = sd[i - 1], q = sd[i], f = foot(p), g = foot(q); J.push(...P(p), ...P(q), ...P(f), ...P(q), ...P(g), ...P(f)); B.push(0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1); } }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(new Float32Array(J), 3)); G.setAttribute('bc', new THREE.BufferAttribute(new Float32Array(B), 3));
    const q = this.shards = new THREE.Mesh(G, raw(`precision highp float;in vec3 position,bc;uniform mat4 viewMatrix,projectionMatrix;out vec3 b,w;void main(){b=bc;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`, `precision highp float;in vec3 b,w;out vec4 o;uniform vec3 eye;void main(){float f=max(fwidth(b.x),1e-5),e=b.x/f,k=smoothstep(1.9,.6,e)*(1.-.85*smoothstep(.10,.45,f));vec3 V=normalize(w-eye);float g=pow(1.-abs(V.z),2.);vec3 c=mix(vec3(.10,.16,.20)+.25*g,vec3(.86,.96,1.),k);float a=mix(.22+.3*g,.95,k);o=vec4(c*a,a);}`, { eye: this.S.eye }, { side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })); q.frustumCulled = false; q.renderOrder = 5; this.S.scene.add(q); }
  prime() { const c = new THREE.PerspectiveCamera(60, 1, 3, 70000); c.position.set(-200, 100, 500); c.lookAt(0, 0, 0); c.updateMatrixWorld(true); this.lamps([[0, 0, 60, 300, [1, 1, 1]]]); this.draw(c, {}, 16, 16, 0); this.draw(c, { inside: 1 }, 16, 16, 0); }
  lamps(L) { this.P.lamps(L.slice(0, NL)); }
  at(p, cam) { return this.P.at(p, cam); }
  // the lamps that are always there: the office's, out of the gap; the street's, up the face
  own(inside) { return inside ? [[8, GAP.y + 170, -90, 640, [2.9, 2.2, 1.35]], [176, GAP.y + 120, -120, 460, [1.5, 1.15, .68]]] : [[8, GAP.y + 150, -110, 700, [9.5, 6.6, 3.5]]]; }
  // (from inside it is the room alone that is seen, and the night in its glass: page.js)
  draw(cam, Q, w, h, now) { const u = this.P.u, S = this.S; if (Q.inside) { const own = S.scene; S.scene = this.room.scene; try { S.draw(cam, Object.assign({ tower: false, city: false, pit: false, D: DOWN, ph: 0 }, Q), w, h, now); } finally { S.scene = own; } return; } u.eye.value.copy(cam.position); u.T.value = now % 600; u.amb.value.set(...(Q.amb || [.20, .20, .27])); u.sky.value.set(...(Q.sky || [.16, .18, .28])); u.fogC.value.set(...(Q.fog || [.115, .082, .115])); u.fogK.value = Q.fogK ?? .00006; u.wet.value = 0; this.gapOn.value = 1; const rm = typeof reduceMotion !== 'undefined' && reduceMotion;   /* global reduceMotion */
    const q = Object.assign({ tower: false, D: DOWN, ph: 0, fog: [.105, .078, .118], fogK: .00006, dim: 1.8, pit: true, stars: 1, edge: .5, grade: [1.12, 1.10, 1.12] }, Q); q.air = rm ? null : Object.assign({ len: 46, a: .20, w: .34, col: [.72, .82, 1], mid: [cam.position.x, cam.position.y, Math.max(cam.position.z, 60)] }, Q.air || {}); q.go = 1e5 - now * 1500; S.draw(cam, q, w, h, now); }
  // (from inside, or with him going in at the gap (open), the sheet of glass hides nothing beyond it)
  depth(r, cam, open = false, inside = false) { if (inside) { this.room.depth(r, cam, this.P.zMat); return; } const s = this.S.scene, V = s.children.map(m => [m, m.visible]); for (const m of s.children) if (m.renderOrder < 0 || m.renderOrder > 4 || m === this.S.city || m === this.S.blocks || ((open || cam.position.z < 0) && this.pane.includes(m))) m.visible = false; s.overrideMaterial = this.P.zMat; try { r.render(s, cam); } finally { s.overrideMaterial = null; for (const [m, v] of V) m.visible = v; } }
  free() { this.S.free(); this.P.free(); this.room.free(); } }
void cl; void V3;
