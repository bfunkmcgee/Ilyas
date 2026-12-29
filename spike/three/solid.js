// What is filmed with a place and belongs to it (the train, the trolley, the cradle, what lies about) in the place's own materials and light, where the
// people are inked: iron, enamel, brass and timber as photographs (photo.js), lit by the same lamps. It goes into the same picture as the people do (ink.js),
// so each hides the other as it should; the inking passes it by. It has a figure's uniforms besides, so whoever lights the figures can hand it the same.
import * as THREE from 'three';
import { mat } from './ink.js';
import { NL } from './place.js';
import { HEAD } from './set.js';
import { GLSL, SOLID, layer } from './photo.js';
const K = n => layer(SOLID, n);
const VS = `precision highp float;precision highp int;in vec3 position,normal,color;in vec2 uv,idem;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;out vec3 vP,vN,vC,vO,vM;flat out vec2 vI;out float vZ;
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vO=position;vM=normal;vC=color;vI=idem;vec4 p=viewMatrix*w;vZ=p.z;gl_Position=projectionMatrix*p;}`;
const FS = HEAD + GLSL + `in vec3 vP,vN,vC,vO,vM;flat in vec2 vI;in float vZ;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform mat4 viewMatrix;
uniform vec4 Lp[${NL}];uniform vec3 Lc[${NL}];uniform vec3 eye,amb,sky,fogC;uniform float fogK,T,zAt,zR,low,wear,gain;
void main(){if(vP.y<low)discard;vec3 N=normalize(vN),V=eye-vP;float dist=length(V);V/=dist;if(dot(N,V)<0.)N=-N;vec3 a=vC,em=vec3(0.);float L=dot(a,vec3(.3,.6,.1));
 vec3 nv=(viewMatrix*vec4(N,0.)).xyz;o1=vec4(nv.xy*.5+.5,vI.x/127.,clamp((vZ-zAt)/zR+.5,0.,1.));
 if(vI.y>.5){o0=vec4(mix(fogC,a,exp(-dist*fogK)),.55);return;}
 // what it is made of goes by what colour it was given: gold is brass, green and near black are enamel, brown is timber, the rest is steel
 bool gold=a.r>.40&&a.r>a.b*1.45,green=a.g>a.r*1.18&&!gold,wood=!gold&&a.r>a.b*1.35&&L>.06&&L<.42,dark=L<.13&&!wood;
 float k=gold?${K('brass')}:green||dark?${K('enamel')}:wood?${K('wood')}:${K('iron')},s=gold?1./36.:wood?1./38.:green||dark?1./70.:1./52.,gl=gold?1.4:green||dark?1.0:wood?.14:.8,ro=gold?30.:green||dark?90.:wood?14.:34.,b=gold?.7:wood?2.:.9;
 if(!gold&&!green&&!dark&&!wood)a=mix(a,L*vec3(1.,1.04,1.01),.7);   // (steel is grey, as it is in the pictures)
 vec3 q=abs(vM);vec2 u=q.y>q.x&&q.y>q.z?vO.xz:q.x>q.z?vO.zy:vO.xy;float fw=max(fwidth(u.x),fwidth(u.y)),near=clamp(1.3-fw*.5,0.,1.);
 if(phOn>.5){vec3 t=PH(u*s,k);float h=PL(t);vec2 g=PB(u*s,k,h,b)*near;a*=mix(vec3(1.),t,.92)*mix(1.,PL(PH(u.yx*s*.23+.4,k)),.4);gl*=smoothstep(.2,1.05,h);
  // (in the tangents of the side it lies on)
  vec3 X=q.y>q.x&&q.y>q.z?vec3(1.,0.,0.):q.x>q.z?vec3(0.,0.,1.):vec3(1.,0.,0.),Y=q.y>q.x&&q.y>q.z?vec3(0.,0.,1.):vec3(0.,1.,0.);N=normalize(N+X*g.x*.8+Y*g.y*.8);}
 float dirt=fb(vO.xz*.021+vO.y*.03);a*=.70+.6*dirt;a*=gain;vec3 R=reflect(-V,N);float F=(gold?.45:green||dark?.05:.18)+(gold?.4:.75)*pow(1.-max(0.,dot(N,V)),5.);
 vec3 rc=gold?vec3(1.,.80,.46):vec3(1.),c=a*mix(amb,sky,.5+.5*N.y);c+=rc*F*mix(sky*.35,sky*1.5+amb*.6,smoothstep(-.3,.5,R.y+.35*(vn(R.xz*5.+vO.xy*.02)-.5)));
 for(int i=0;i<${NL};i++){float Rr=Lp[i].w;if(Rr<=0.)continue;vec3 l=Lp[i].xyz-vP;float d=length(l);if(d>Rr)continue;l/=d;float w=1.-d/Rr;w*=w/(1.+d*d*.00009);float n=max(0.,dot(N,l)*.86+.14),sp=pow(max(0.,dot(N,normalize(l+V))),ro)*gl;c+=(a*n+rc*sp*.9)*Lc[i]*w;}
 o0=vec4(mix(fogC,c,exp(-dist*fogK)),.55);}`;
// P: the place whose light it stands in; gain: how much lighter its colours are taken than they were given (the inking gave them light of its own)
export function bind(m, P) { for (const k of ['Lp', 'Lc', 'eye', 'amb', 'sky', 'fogC', 'fogK', 'T', 'low', 'ph', 'phOn']) m.uniforms[k] = P.u[k]; return m; }
export function real(P, { gain = 1.5 } = {}) { const m = mat(), u = m.uniforms; m.vertexShader = VS; m.fragmentShader = FS; m.name = 'solid'; bind(m, P); u.gain = { value: gain }; u.wear = { value: 0 }; m.needsUpdate = true; return m; }
void THREE;
