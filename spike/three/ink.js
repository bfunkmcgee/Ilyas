// How the model is made to look drawn. First every part is drawn plain, into two pictures: its colours, and which way each point faces
// with which part it is. Then one pass over those pictures inks him the way Noir Gilt is painted: flat planes of light with hard edges,
// a gilt line of one width down every edge that meets the light, dark ink where one part passes behind another, and the far side of him
// in violet. The lines are found on the picture, not the model, so they are the same width at every angle.
import * as THREE from 'three';
export const ids = { torso: 1, skirt: 2, lining: 3, armR: 4, armL: 5, cuffR: 6, cuffL: 7, handR: 8, handL: 9, legR: 10, legL: 11, shoeR: 12, shoeL: 13, face: 14, earR: 15, earL: 16, eye: 17, collar: 18, neck: 19, brow: 20, blade: 21, hilt: 22, gem: 23, scalp: 24, hair: 25 };   // (hair takes the numbers from 25 up)
export const machine = 64;   // from here up a part is a machine's: lacquer and chrome, not cloth (127 at most)
export const silver = 112;    // and two that are bright silver: its plate, and what stands up from it (113)
export const CUTS = 10;       // the most cuts one body shows
const VS = `precision highp float;precision highp int;
in vec3 position,normal,color;in vec2 uv,idem;in vec4 hroot;uniform vec4 hairB,hairF;uniform mat4 modelViewMatrix,projectionMatrix;uniform mat3 normalMatrix;uniform vec3 lean;uniform float talk,face,lidOn,gape;
out vec3 vN,vC,vW;out float vJ;out vec2 vU;flat out vec2 vI;out float vZ;
void main(){vC=color;vU=uv;vI=idem;vec3 at=position,nm=normal;vJ=lidOn>.1&&abs(at.z)<1.7&&at.x>3.?-1.:0.;
 // (hair: each lock goes over from its root toward where the air and his own moving take it (hairB, life.js), more the further out along it, a wave running out to
 // its end; in a strong wind it leaves its root at once and runs out straight, in a light one only its end curls over; it keeps its length, near enough, and lies on his skull and not in it)
 if(hairF.w>.5&&hroot.w>.001){vec3 r=at-hroot.xyz;float L=length(r),s=hroot.w;if(L>.02){float ph=idem.x*2.399+hroot.x*.61+hroot.z*.83,g=(.80+.40*fract(ph*.371))*(1.-.42*smoothstep(.5,5.5,hroot.x)),w=mix(s*(.45+.55*s),s*(2.-s),clamp(length(hairB.xyz)*.62,0.,1.));
  vec3 B=hairB.xyz,a1=normalize(cross(B+vec3(.013,.007,.02),vec3(.13,.21,1.))),a2=normalize(cross(a1,B+vec3(.013,.007,.02)));float q=hairB.w*hairF.z,v1=sin(q+ph-s*3.1)+.5*sin(q*1.73+ph*1.9-s*4.7),v2=sin(q*.79+ph*2.3-s*2.6);
  vec3 K=vec3(-.8,2.5,0.),R=vec3(8.4,8.6,6.05),u=r/L,o=normalize((hroot.xyz-K)/(R*R));
  // (one that lies into the wind is lifted off his brow and taken over the top, not pushed back through it)
  float ag=max(0.,-dot(u,B))*smoothstep(3.6,5.,hroot.x);vec3 v=normalize(u+B*g*w+normalize(vec3(o.x*.6,abs(o.y)+.3,o.z*.3))*min(2.6*ag,3.4)*w+(a1*v1*.75+a2*v2)*hairF.x*s*(1.+.6*length(B)*.4)),p=hroot.xyz+v*L*(1.+hairF.y*s);
  float h=length((p-K)/R),h0=min(length((at-K)/R),1.08+.46*s);if(h<h0)p=K+(p-K)*h0/max(h,.2);
  vec3 c=cross(u,v);float d=dot(u,v);if(d>-.95)nm=normal+cross(c,normal)+cross(c,cross(c,normal))/(1.+d);at=p;}}
 vN=normalMatrix*nm;
 // (his jaw as he speaks: what of his face is under the line of his lips goes down, and back a little; between them it is dark)
 if(talk>.01&&idem.x>13.5&&idem.x<14.5&&at.x>-2.){float s=smoothstep(2.0,3.8,abs(at.z)),k=1.-smoothstep(mix(-5.24,-7.6,s),mix(-4.96,-4.0,s),at.y),f=clamp((at.x+2.)/9.,0.,1.);vJ=(1.-smoothstep(1.9,3.0,abs(at.z)))*step(6.,at.x)*smoothstep(-5.34,-5.18,at.y)*(1.-smoothstep(-5.02,-4.90,at.y))*step(.05,talk);at.y-=talk*1.25*k*f;at.x-=talk*.35*k*f;}
 // (a face drawn fine: her lips part in the middle and meet at the corners, and her chin goes with them)
 if(face>1.5&&talk>.01&&idem.x>13.5&&idem.x<14.5&&position.x>2.){at=position;float w=clamp(1.-pow(abs(at.z)/1.86,2.),0.,1.),k=1.-smoothstep(-5.16,-4.94,at.y),c=smoothstep(-5.3,-6.9,at.y),s=1.-smoothstep(2.4,4.6,abs(at.z));vJ=smoothstep(.04,.16,w*talk)*smoothstep(-5.24,-5.12,at.y)*(1.-smoothstep(-5.02,-4.92,at.y));at.y-=talk*k*mix(.98*pow(w,.75),.80*s,c);at.x-=talk*.22*k*s;at.y+=talk*.12*(1.-k)*w*smoothstep(-4.0,-4.5,at.y);}
 // (a mouth opened, not speaking: his jaw goes round on its hinge before the ear, his lips part and stay together at the corners, and between them there is a hole)
 if(gape>.001&&idem.x>13.5&&idem.x<14.5){at=position;float z=abs(at.z),e=pow(clamp(z/2.55,0.,1.),2.2),r=1.-smoothstep(-7.6,-2.6,at.y),W=mix(step(at.y,-5.09),r,e)*smoothstep(-2.5,2.,at.x),a=gape*.42*W,c=cos(a),s=sin(a);vJ=(1.-smoothstep(2.30,2.70,z))*step(4.5,at.x)*smoothstep(-5.26,-5.17,at.y)*(1.-smoothstep(-5.01,-4.92,at.y));at.z*=1.-.10*gape*(1.-smoothstep(2.4,5.,z))*exp(-(at.y+5.1)*(at.y+5.1)*.22);vec2 d=at.xy-vec2(-1.,-2.);at.xy=vec2(-1.,-2.)+vec2(d.x*c+d.y*s,d.y*c-d.x*s);}
 vec4 p=modelViewMatrix*vec4(at,1.);vZ=p.z;if(idem.y>1.5){p.z+=.8;vZ-=.5;}vW=vec3(p.x,p.y+.16*p.z,p.z);p.xy+=lean.xy*(p.z-lean.z);gl_Position=projectionMatrix*p;}`;
const FS = `precision highp float;precision highp int;
in vec3 vN,vC,vW;in float vJ;in vec2 vU;flat in vec2 vI;in float vZ;uniform sampler2D map;uniform float useMap,backId,zAt,bare,wet,seed;uniform vec2 cut;uniform float quilt;uniform vec3 backCol,bareCol,bl0,bl1,under,dull;uniform vec4 card;uniform sampler2D dmg;uniform float gape,useDmg,thru,skin,peau,face,ink,drain,eyeDr,soot,tintK,zR,nCut,tone,zMe,polish;uniform vec3 tint,g0,g1,g2,wash;uniform vec4 haze,src;uniform vec2 mood;uniform mat4 cuts[${CUTS}];uniform highp sampler2D lidT;uniform sampler2D eyeT;uniform float lidOn;uniform vec4 lidR,lidL,gaze,eyeC;uniform vec2 eyeL;uniform vec3 eyeU[2],eyeP[2];
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
// a burnt thing's cracks: how far p is from the edge between the two pieces nearest it
float crack(vec2 p){vec2 i=floor(p),f=p-i;float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(float(x),float(y)),q=i+g;vec2 h=fract(sin(vec2(dot(q,vec2(127.1,311.7)),dot(q,vec2(269.5,183.3))))*43758.5453);float d=length(g+h*.86-f);if(d<a){b=a;a=d;}else b=min(b,d);}return b-a;}
// an eye that is painted on (face.js): what is painted at p (out to her right, up) as her lids and her gaze have it now. Over the upper lid's edge the lash goes down
// whole and the skin above it is drawn out; under the lower one the same, upward; between them is the eye itself, painted whole and turned (t.a under .8: lit from inside)
vec4 eyed(vec2 u){vec2 gx=dFdx(u),gy=dFdy(u),p=vec2((u.x-.5)*12.4,6.5-u.y*15.5);float g=(p.x/12.4+.5)*255.;int i=int(clamp(floor(g),0.,254.));vec4 T=mix(texelFetch(lidT,ivec2(i,0),0),texelFetch(lidT,ivec2(i+1,0),0),g-float(i));float h=T.x-T.y;
 if(h<.002||abs(p.y-T.x)>2.4)return textureGrad(map,u,gx,gy);
 bool r=p.x>0.;vec4 A=r?lidR:lidL;float top=T.x-mix(A.x,A.y,T.z)*h,bot=T.y+mix(A.z,A.w,T.z)*h,y=p.y;if(top<bot)top=bot=mix(top,bot,.5);
 if(y>=top){float b=top+.36,c=T.x+1.2;y=y<b?y+T.x-top+.02:y<c?T.x+.36+(y-b)*.84/(c-b):y;}
 else if(y<=bot){float b=bot-.14,c=T.y-.95;y=y>b?y+T.y-bot-.02:y>c?T.y-.14-(b-y)*.81/(b-c):y;}
 else{vec2 e=(p-(r?eyeC.xy:eyeC.zw)-(r?gaze.xy:gaze.zw))/4.4;float ld=(r?eyeL.x:eyeL.y)+top-T.x;const vec2 q=vec2(1.41,3.52);vec4 k=textureGrad(eyeT,vec2(clamp(.25+e.x*.5,.004,.496)+(r?0.:.5),clamp(.5-e.y,.004,.996)),gx*q,gy*q);vec3 c=mix(mix(k.rgb,r?eyeU[0]:eyeU[1],clamp((y-ld+.3)/.6,0.,1.)),k.rgb,smoothstep(.7,.8,k.a));
  c=mix(c,r?eyeP[0]:eyeP[1],.40*smoothstep(ld-.14,ld-.06,y));return vec4(c,.6);}
 return textureGrad(map,vec2(u.x,(6.5-y)/15.5),gx,gy);}
void main(){vec3 n=normalize(vN),c=vC;float id=vI.x,em=vI.y,clo=1.;
 if(card.x>0.){vec4 t=texture(map,vU*card.xz+card.yw);if(t.a<.5)discard;c=t.rgb;}   // (a weapon wearing its own picture)
 else if(card.x<0.)c=texture(map,vC.xy).rgb;   // (one made by hand: where on its picture each point of it is, is in the point's colour)
 else if(useMap>.5&&(face<.5||id==14.)&&(useMap<1.5||vU.x>-.5)){vec4 t=lidOn>.5&&vU.x>.03?eyed(vU):texture(map,vU);c=t.rgb;clo=t.a;if(face>.5&&clo<.8)em=1.;}   // (face: only her face wears it, and what is let through a little is lit from inside: her eyes. useMap 2: only what has a place on it wears it, the rest is in its own colour: clockwork.js)
 if(tintK>.5)c=tint;if(soot>.01)c=mix(c,vec3(.030,.026,.026)+c*.10,soot*.86);
 if(bare>.01&&vU.y>bare){c=bareCol;id=19.;}
 if(gape>.001){if(vJ>.6)discard;if(id==14.&&!gl_FrontFacing){c=vec3(.070,.014,.022);id=60.;}}   // (through his lips: the inside of him)
 else if(vJ>.35){c=face>1.5?vec3(.13,.030,.036):vec3(.020,.008,.012);em=0.;}
 float sk=skin>.5&&id!=19.||peau>.5&&clo<.92?1.:0.;   // (peau: where a cloth's picture is let through a little, it is skin)
 // ink in the skin, and the crystals in a vest: light, until it is burned out of him (drain): an ember, then a scar
 if(ink>.5){bool cy=c.g>c.r*1.3&&c.g>.25,go=sk>.5&&c.r>.45&&c.r>c.b*1.4;if(cy||go){float dr=src.w>0.?clamp(drain*2.5-length(vW-src.xyz)/src.w,0.,1.):drain;   // (src: burned out of him from there outward)
  vec3 q=mix(c,vec3(1.,.55,.25),sin(3.1416*dr)*.8);c=mix(q,dull,smoothstep(.4,.95,dr));if(cy&&dr<.6||src.w>0.&&dr>.12&&dr<.62)em=1.;}}
 if((id==17.||id==14.&&em>.5)&&eyeDr>0.){c=mix(c,vec3(.231,.263,.286)*(id==17.?1.:.35+.8*dot(c,vec3(.3,.6,.1))),eyeDr);if(eyeDr>.6)em=0.;}   // (14: eyes that are drawn, on a face of its own)
 // what has been done to the cloth: burns, holes (right through it, or to what is under), torn edges, the wound inside
 if(useDmg>.5){vec3 w=texture(dmg,vU).rgb;c=mix(c,vec3(.022,.014,.010),w.g*.9);if(w.g>.5)em=0.;
  if(w.r>.7){em=0.;if(w.b>.5)c=mix(bl0,bl1,clamp(w.b*2.-1.05,0.,.85));else if(thru>.5&&w.b<.2)discard;else{c=under;}}else if(w.r>.26){c=mix(c,vec3(.86,.68,.40),.78);em=0.;}}
 if(id>14.5&&id<16.5&&(vU.x>3.5&&vU.x<4.5||vU.x>5.2&&vU.x<6.0))c=vec3(.863,.682,.329);
 if(id>23.5&&id<24.5&&vU.y<0.)discard;
 // steel (its u runs from the guard to the point): not drawn where it is inside someone, red past where it has come out of him, and wet in
 // patches for a while after a cut, most at the point and along the edge
 if(id>20.5&&id<23.5&&vU.x>.001){float s=vU.x;if(s>cut.x&&s<cut.y)discard;
  if(id<21.5){float w=0.;if(s>=cut.y)w=.92;else if(wet>.02){float r=sin(s*31.+seed)+.7*sin(s*67.+seed*2.3+vU.y*2.)+.5*sin(s*13.+seed*.7);w=max(smoothstep(.15,.4,r+s*.9-.55+vU.y*.35),smoothstep(.80,.84,s+.04*sin(vU.y*7.+seed)))*smoothstep(.16,.3,s)*smoothstep(0.,.35,wet)*(.55+.4*wet);}
   c=mix(c,mix(bl0,bl1,smoothstep(.2,.8,.5+.5*sin(s*44.+vU.y*3.+seed))*.8),w);}}
 // cuts and bruises (cuts.js): each a place on a bone of his, which way out of it, which way the cut runs and which way its blood does
 for(int i=0;i<${CUTS};i++){if(float(i)>=nCut)break;mat4 M=cuts[i];float g=M[3].w;
  // the old pistol's round: a hole with its light still in it, a rim of ember, the cloth round it black and cracked with the same light, and burning
  // outward still at its edge (M[0].w how far it has got, M[2].w how hot it is)
  if(g>3.5){if(!(id<1.5||id>17.5&&id<19.5))continue;vec3 r=vW-M[0].xyz,N=M[1].xyz,D=M[2].xyz;float dp=dot(r,N);if(dp<-1.||dp>M[1].w)continue;float al=dot(r,D),ac=dot(r,cross(N,D)),d=length(vec2(al,ac)),an=atan(ac,al),gr=M[0].w,ht=M[2].w;if(d>19.)continue;
   float w1=1.+.15*sin(an*3.+1.)+.11*sin(an*7.+2.6)+.07*sin(an*12.+.4),w2=1.+.17*sin(an*2.+4.)+.13*sin(an*5.+.7)+.10*sin(an*9.+3.)+.06*sin(an*17.);float R0=2.5*w1*smoothstep(0.,.10,gr),R1=R0+(1.0+3.7*gr)*w2,x=(d-R0)/(R1-R0);
   if(d<R0){float t=d/R0;c=mix(vec3(1.,.94,1.),mix(vec3(.80,.52,1.),vec3(.50,.20,.92),smoothstep(.55,1.,t)),smoothstep(.10,.62,t+.10*sin(an*5.+ht*9.)));c=mix(vec3(.16,.05,.20),c,smoothstep(.05,.55,ht));em=1.;}
   else if(d<R0+.75){c=mix(vec3(.30,.06,.10),mix(vec3(1.,.90,.72),vec3(1.,.50,.26),(d-R0)/.75),smoothstep(.0,.5,ht));em=1.;}
   else if(d<R1){vec2 k=vec2(al,ac);k+=.9*sin(k.yx*1.1+vec2(1.,4.))+.35*sin(k.yx*2.9);float e=crack(k*.42+3.),w=(.15*(1.-x)*(1.-x)+.018)*(.35+.8*ht);c=mix(vec3(.026,.016,.034),vec3(.050,.034,.052),step(.45,e));em=0.;sk=0.;if(e<w){c=mix(vec3(.78,.50,1.),vec3(.46,.20,.86),x)*(.35+.75*ht);if(e<w*.4)c=mix(vec3(1.,.93,1.),vec3(.72,.42,1.),x)*(.5+.5*ht);em=1.;}}
   else if(d<R1+.55&&sin(an*13.+gr*7.)+.8*sin(an*5.+ht*9.)>-.25){float f=.5+.5*sin(an*11.+ht*40.);c=mix(vec3(.22,.05,.05),mix(vec3(1.,.46,.16),vec3(.80,.46,1.),f),smoothstep(.30,.9,ht)*(.5+.5*f));em=1.;}
   else {float o=d-R1,q=an+.16*sin(d*.9+an*3.)+.05*sin(d*2.7),v=abs(sin(q*3.5+.8)),L=2.4+4.4*gr*(.5+.5*sin(floor((q*3.5+.8)/3.14159+.5)*2.4));c*=mix(.20,1.,smoothstep(.2,5.0,o+1.1*sin(an*6.+2.)));
    // (and threads of it going on into him from the edge)
    if(v*d<.62*(1.-o/L)&&o<L){c=mix(vec3(.86,.62,1.),vec3(.46,.20,.90),o/L)*(.35+.75*ht);em=1.;}}
   continue;}
  if(id>20.5&&id<23.5||(g<.5?id>3.5&&id<17.5:g<1.5?id<3.5||id>9.5&&id<18.5:g<2.5?id>3.5&&id<9.5||id>13.5&&id<20.5:id<13.5))continue;
  vec3 r=vW-M[0].xyz,N=M[1].xyz,D=M[2].xyz,Y=M[3].xyz;float dp=dot(r,N);if(dp<1.||dp>M[1].w)continue;
  float al=dot(r,D),ac=dot(r,cross(N,D)),h=M[0].w,s=M[0].x*0.+M[2].w*7.3;
  if(h<.1){float d=length(vec2(al,ac*1.15))+.35*sin(atan(ac,al)*3.+s);if(d<3.1)c=mix(c,g0,d<1.7?.62:.34);continue;}
  float yy=dot(r-D*h*sign(dot(D,Y))*.8,Y),xx=dot(r-D*h*sign(dot(D,Y))*.8,cross(N,Y));
  if(yy>-.4&&yy<M[2].w&&abs(xx)<.95-.4*yy/M[2].w+.12*sin(yy*2.1+s))c=mix(c,g1,.9);
  float w=1.6*sqrt(max(0.,1.-al*al/(h*h)))*(1.+.22*sin(al*2.7+s)+.14*sin(al*6.1+s*2.));
  if(w>.1&&abs(ac)<w){c=abs(ac)<w*.46?g2:g0;em=0.;}else if(w>.1&&abs(ac)<w+.5)c*=.45;}
 if(!gl_FrontFacing){if(vJ<-.5&&id==14.){c=vec3(.10,.026,.040);em=1.;}n=-n;if(backId>.5){id=backId;c=backCol;
  // (a quilted lining: stitched in diamonds, a leaf in every one)
  if(quilt>.5){vec2 g=vU*vec2(17.,10.),h=vec2(g.x+g.y,g.x-g.y),f=fract(h)-.5;float l=.5-max(abs(f.x),abs(f.y));if(l<.035)c*=.50;else if(l<.075)c*=1.22;else{vec2 p=vec2(f.x+f.y,f.x-f.y);if(abs(p.y)<.115*(1.-pow(abs(p.x)/.40,2.))&&abs(p.x)<.40)c*=abs(p.y)<.016?.9:1.75;}}}}
 // among others in one picture (reel.js): the far side of him is found here, from his own middle (zMe), not from the picture's; the light where he
 // stands (wash), and the air between him and the lens (haze: its colour, how thick)
 if(zMe<0.&&em<.5){float fr=smoothstep(-2.2,-10.5,vZ-zMe),lm=dot(c,vec3(.3,.6,.1));if(!(id>23.5&&id<63.5)&&!(id>13.5&&id<16.5||id==19.||sk>.5)&&id!=3.&&!(c.r>.5&&c.r>c.b*1.5))c=mix(c,vec3(.170,.128,.262),fr*(id>63.5?.0:id>20.5&&id<23.5?.26:lm>.35?.40:.62));}
 if(em<.5)c*=wash;if(haze.w>0.)c=mix(haze.rgb,c,exp(vZ*haze.w));
 if(em>.5&&mood.x+mood.y>.001){vec3 g=vec3(c.g*.62,c.b,c.r*.52);if(abs(id-97.)<.5)g=mix(vec3(1.,.80,.14),vec3(1.,.97,.66),smoothstep(.55,.95,dot(c,vec3(.3,.6,.1))));c=mix(c,g,mood.x);c=mix(c,vec3(.085,.080,.10),mood.y);if(mood.y>.6)em=0.;}   // (mood: what burns in a machine, turned green by whoever has hold of it, or out)
 o0=vec4(em>.5?c:c*tone,em>.5?.55:face>2.5&&id==14.?(face>3.5?.8784:.872):face>1.5&&id==14.||em>.2?(id==21.?.96:.86):sk>.5?.82:polish>.5?.94:em>.1?.9882:1.);   // (.9882: a brow on a face that moves, which comes off the skin as it goes up: no gilt along it; .86: a face drawn fine, whose edges are inked lightly, or hair dyed violet, whose shade is violet too and not brown; .872: and skin all over, however light it is painted, never taken for gold; .94: polished steel, light or dark; .8784: the same, and dark: it keeps the light's edge down it as his clothes have it)
 o1=vec4(n.xy*.5+.5,id/127.,clamp((vZ-zAt)/zR+.5,0.,1.));}`;
const NOCUT = new Float32Array(16 * CUTS);
// the blood's colours, everyone's: dark, middling, and the open cut's
export const G0 = new THREE.Vector3(.2, .02, .05), G1 = new THREE.Vector3(.45, .05, .11), G2 = new THREE.Vector3(.8, .1, .2);
export function mat(o = {}) { return new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS, side: THREE.DoubleSide, uniforms: { map: { value: o.map || null }, useMap: { value: o.map ? 1 : 0 }, backId: { value: o.back || 0 }, backCol: { value: new THREE.Vector3(...(o.backCol || [0, 0, 0])) }, quilt: { value: o.quilt ? 1 : 0 }, zAt: { value: 0 }, tone: { value: 1 }, zMe: { value: 0 }, lean: { value: new THREE.Vector3() }, talk: { value: 0 }, gape: { value: 0 }, hairB: { value: new THREE.Vector4(0, 0, 0, 0) }, hairF: { value: new THREE.Vector4(0, 0, 0, 0) }, wash: { value: new THREE.Vector3(1, 1, 1) }, mood: { value: new THREE.Vector2() }, haze: { value: new THREE.Vector4(0, 0, 0, 0) }, src: { value: new THREE.Vector4(0, 0, 0, 0) }, bare: { value: o.bare || 0 }, wet: { value: 0 }, seed: { value: 0 }, cut: { value: new THREE.Vector2(9, 9) }, bl0: { value: new THREE.Vector3(.36, .035, .086) }, bl1: { value: new THREE.Vector3(.65, .075, .17) }, bareCol: { value: new THREE.Vector3(...(o.bareCol || [0, 0, 0])) }, card: { value: new THREE.Vector4(0, 0, 0, 0) }, dmg: { value: o.holes || o.dmg || null }, useDmg: { value: o.holes ? 1 : 0 }, thru: { value: o.holes ? 1 : o.thru || 0 }, under: { value: new THREE.Vector3(...(o.under || [.012, .010, .016])) }, skin: { value: o.skin || 0 }, peau: { value: o.peau || 0 }, face: { value: o.face || 0 }, ink: { value: 0 }, drain: { value: 0 }, eyeDr: { value: 0 }, soot: { value: 0 }, polish: { value: o.polish || 0 }, tintK: { value: 0 }, zR: { value: 150 }, nCut: { value: 0 }, cuts: { value: NOCUT }, g0: { value: G0 }, g1: { value: G1 }, g2: { value: G2 }, lidT: { value: null }, eyeT: { value: null }, lidOn: { value: 0 }, lidR: { value: new THREE.Vector4() }, lidL: { value: new THREE.Vector4() }, gaze: { value: new THREE.Vector4() }, eyeC: { value: new THREE.Vector4() }, eyeL: { value: new THREE.Vector2() }, eyeU: { value: [new THREE.Vector3(), new THREE.Vector3()] }, eyeP: { value: [new THREE.Vector3(), new THREE.Vector3()] }, tint: { value: new THREE.Vector3(1, 1, 1) }, dull: { value: new THREE.Vector3(.373, .298, .337) } } }); }
const PV = `precision highp float;in vec3 position;out vec2 u;uniform vec2 part;void main(){u=(position.xy*.5+.5)*part;gl_Position=vec4(position.xy,0.,1.);}`;
const PF = `precision highp float;in vec2 u;out vec4 o;uniform sampler2D A,B;uniform vec2 px;uniform float unit,rimK,inkOn,sleeve,gapK,farK,veil;uniform vec3 key;uniform vec2 dir;uniform vec3 L;
const vec3 VIOLET=vec3(.170,.128,.262);
float idAt(vec2 q){return texture(A,q).a<.1?0.:floor(texture(B,q).z*127.+.5);}
bool hairId(float i){return i>23.5&&i<63.5;}
// how much nearer one part must be than the next for an edge between them: a sleeve grows out of the shoulder without one
bool limb(float i,float j){bool a=i>9.5&&i<11.5,b=j>9.5&&j<11.5;return a&&j==1.||b&&i==1.;}
float gapOf(float i,float j){bool a=i>3.5&&i<5.5,b=j>3.5&&j<5.5;return (a&&j==1.||b&&i==1.)&&sleeve>.5?.036:.010*gapK;}
void main(){vec4 a=texture(A,u),b=texture(B,u);float id=a.a<.1?0.:floor(b.z*127.+.5);
 if(id<.5){o=veil>.5?a:vec4(0.);return;}   // (veil: sheer cloth with nobody behind it is put down as it is; crowd.js)
 vec3 c=a.rgb;bool em=a.a<.7;vec2 nx=b.xy*2.-1.;vec3 n=vec3(nx,sqrt(max(0.,1.-dot(nx,nx))));float lum=dot(c,vec3(.3,.6,.1));
 float d=dot(n,L);bool own=a.a>.866&&a.a<.88,hair=hairId(id),skin=id>13.5&&id<16.5||id==19.||a.a>.7&&a.a<.9,mach=id>63.5,gold=c.r>.5&&c.r>c.b*1.5&&!own&&!hair&&!em&&!(mach&&c.g<c.r*.6);
 if(em){o=vec4(c,1.);return;}
 // the planes of light: a dark cloth takes the key's colour in one flat plane and a narrow brighter one; hair and gold have a shade
 if(hair){bool dyed=a.a<.9;float s=smoothstep(.16,.20,d),h=smoothstep(.80,.83,d);c=mix(c*(dyed?vec3(.56,.50,.70):lum>.6&&c.b>=c.r*.88?vec3(.64,.67,.75):vec3(.70,.64,.50)),c,s);c=mix(c,min(dyed?c*1.18+.035:c*1.12+.012,vec3(1.)),h*.8);}
 else if(gold){c*=mix(.62,1.,smoothstep(.05,.12,d));c=mix(c,min(c*1.2+.05,vec3(1.)),smoothstep(.86,.9,d)*.6);}
 else if(skin){float s=smoothstep(.10,.14,d),h=smoothstep(.70,.74,d);if(own){s=smoothstep(.07,.17,d);h=smoothstep(.66,.78,d);}c=mix(c*(own?.54:.40),c,s);c=mix(c,c*1.3+key*.03,h);}
 // the deep lacquer of the helicopter: a mirror for the night, so by which way each place on it throws the eye: up into the sky in two flat steps, along
 // the horizon in one bright line, or down into the dark
 else if(id>111.5&&id<113.5){float s=smoothstep(-.02,.03,d),h=smoothstep(.52,.56,d),rv=2.*n.z*n.y;c=mix(c*vec3(.34,.38,.50),c*vec3(.80,.84,.92),s);c=mix(c,min(c*1.30+.05,vec3(1.)),h);c=mix(c,vec3(.97,.985,1.),smoothstep(.40,.44,rv)*(1.-smoothstep(.60,.64,rv))*.75*step(.2,lum));}
 else if(id>119.5){float rv=2.*n.z*n.y;c*=mix(.60,1.,smoothstep(-.40,-.34,rv));c+=vec3(.018,.020,.040)*smoothstep(.17,.20,rv)+vec3(.036,.042,.078)*smoothstep(.56,.59,rv);c+=(key*.045+vec3(.02,.02,.032))*smoothstep(.0,.02,rv)*(1.-smoothstep(.07,.09,rv));c=mix(c,c*1.25+key*.09,smoothstep(.91,.925,d));}
 // a machine: chrome holds the sky, the dark of the road and the light on it in hard bands; lacquer is dark with one clean light along it
 // ground steel (.96: a blade that asks for it): it throws the light off in hard bands by which way each facet leans; the dark of it too, and what faces the light burns white, but not the blood on it
 else if(id==21.&&a.a>.95&&a.a<.97){float bled=step(1.7*c.g,c.r),y=n.y*.78+n.x*.56+(n.z-.8)*.35;if(lum>.42)c*=y>.46?1.04:y>.06?.86:y>-.34?.54:.72;else c=c*(y>.50?2.7:y>.10?1.55:y>-.30?.85:1.25)+key*(y>.50?.05:.012);c=mix(c,vec3(1.),smoothstep(.95,.98,d)*(lum>.42?.70:.35)*(1.-.85*bled));c=min(c,vec3(1.));}
 else if(mach){bool pol=abs(a.a-.94)<.015;float y=pol?n.y*.88+n.x*.48:n.y;if(lum>.42&&max(c.r,c.b)-min(c.r,c.b)<.16)c*=y>.62?1.34:y>.18?1.04:y>-.22?.42:y>-.62?.74:.5;
  // (polished: dark steel takes the same bands, and what stands upright has them down it)
  else if(pol)c*=y>.66?2.30:y>.26?1.30:y>-.20?.66:y>-.60?1.06:.60;else{float s=smoothstep(.06,.10,d),h=smoothstep(.76,.79,d);c=mix(c*.58,c,s);c=mix(c,c*1.45+key*.045,h);}}
 else {float s=smoothstep(.40,.44,d),h=smoothstep(.78,.81,d);c+=key*(.052*s+.06*h)*rimK*(lum>.25?.6:1.);c*=mix(.72,1.,smoothstep(-.25,-.2,d));}
 // the far side of him
 float far=smoothstep(.485,.43,b.w)*farK;if(!hair&&!gold&&!skin&&id!=3.)c=mix(c,VIOLET,far*(mach?.22:id>20.5&&id<23.5?.26:lum>.35?.40:.62));
 // where the light's edge falls: look a line's width toward the light; if he ends there, or a part further off begins, this is the edge
 vec2 w=dir*px;bool fine=(id==14.||id==19.)&&a.a>.84&&a.a<.88,lite=fine,keen=fine&&a.a>.8755,steel=id==21.&&a.a>.95&&a.a<.97;float rw=(keen?.80:fine?.42:steel?.62:1.12)*unit,lit=0.,ink=0.;
 for(int i=1;i<=4;i++){float t=float(i)/4.;vec2 q=u+w*rw*t;float j=idAt(q);if(j!=id&&(j<.5||texture(B,q).w<b.w-gapOf(id,j))&&!(hair&&hairId(j))){if((id==14.||id==19.)&&(j==19.||j==23.)&&texture(A,q).a<.7||id==20.&&j==14.&&a.a>.986&&a.a<.991)break;lit=1.;break;}}
 if(lit>.5&&!gold){float k=smoothstep(.02,.34,dot(normalize(nx+1e-4),dir));vec3 r=hair?min(c*1.18+.04,vec3(1.)):keen?mix(c,key,.80):fine?min(c*1.42+key*.10,vec3(1.)):steel&&c.r<1.7*c.g||id>111.5&&id<113.5?vec3(.93,.96,1.):key;c=mix(c,r,k*rimK*(hair?.7:mix(.92,.5,far)));}
 // ink: the further of two parts is dark along the line between them; hair is lined in its own shade
 if(inkOn>.5&&lit<.5){bool ag=false;float iw=.7*unit;for(int i=0;i<8;i++){float t=float(i)*.785398;vec2 q=u+vec2(cos(t),sin(t))*iw*px;float j=idAt(q);if(j>.5&&j!=id&&texture(B,q).w>b.w+gapOf(id,j)*.5&&!(skin&&limb(id,j)&&texture(A,q).a<.9&&texture(B,q).w<b.w+.03)){ink=1.;if(j>111.5&&j<113.5)ag=true;float w=texture(A,q).a;if(j==14.&&w>.84&&w<.88)lite=true;}}   // (limb: a bare hip and the thigh it goes into are one; ag: silver over hair is outlined dark, or it is lost on it)
  if(ink>.5){float j=id;c=hair&&!ag?c*(a.a<.9?vec3(.42,.36,.58):lum>.6&&c.b>=c.r*.88?vec3(.50,.53,.62):vec3(.66,.58,.42)):id>111.5&&id<113.5?c*vec3(.34,.38,.50):mix(c,vec3(.012,.008,.02),lite&&skin?.50:.86);}}
 // creases in the face: a hard change of facing toward the dark
 if(skin&&id==14.){vec2 q=u-dir*px*unit*.9;vec4 e=texture(B,q);if(floor(e.z*127.+.5)==id){float k=dot(b.xy-e.xy,b.xy-e.xy);c=mix(c,c*.45,smoothstep(.05,.09,k)*(fine?.25:.8));}}
 o=vec4(c,1.);}`;
// the most a figure's picture can be, in pixels: how fine it is drawn gives way to this, never the other way about
export const MAXW = 1024, MAXH = 1280;
export class Ink {
  constructor() {
    this.cv = document.createElement('canvas'); const r = this.r = new THREE.WebGLRenderer({ canvas: this.cv, alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' });
    r.setPixelRatio(1); r.autoClear = false; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.setClearColor(0, 0); this.w = this.h = 0;
    // one canvas and one target, made once: making them again for a figure of another size cost more than drawing all four of them
    r.setSize(MAXW, MAXH, false); this.rt = new THREE.WebGLRenderTarget(MAXW, MAXH, { count: 2, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true, stencilBuffer: false, colorSpace: THREE.NoColorSpace });
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -400, 400); this.pc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.u = { part: { value: new THREE.Vector2(1, 1) }, A: { value: null }, B: { value: null }, px: { value: new THREE.Vector2() }, unit: { value: 1 }, rimK: { value: 1 }, inkOn: { value: 1 }, sleeve: { value: 1 }, gapK: { value: 1 }, farK: { value: 1 }, veil: { value: 0 }, key: { value: new THREE.Vector3(1, .81, .53) }, dir: { value: new THREE.Vector2(.5, .8) }, L: { value: new THREE.Vector3(.4, .6, .6) } };
    this.post = new THREE.Scene(); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); const m = new THREE.Mesh(q, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: PV, fragmentShader: PF, uniforms: this.u, depthTest: false, depthWrite: false })); m.frustumCulled = false; this.post.add(m);
  }
  // how much of the canvas the next picture takes, from its lower left corner
  size(w, h) { this.w = w; this.h = h; this.rt.viewport.set(0, 0, w, h); this.r.setViewport(0, 0, w, h); }
  // the last picture, set down on another canvas
  put(c, x, y, w, h) { c.drawImage(this.cv, 0, MAXH - this.h, this.w, this.h, x, y, w, h); }
  // a scene as a lens sees it (film.js: cam is a perspective camera; box is not used)
  film(scene, cam, unit, light, pre) { this.pre = pre || null; const own = this.cam; this.cam = { updateProjectionMatrix() {} }; try { this.lens = cam; this.draw(scene, [0, 0, 0, 0], unit, light); } finally { this.cam = own; this.lens = this.pre = null; } }
  // the box of the world it pictures (x0, x1, y0, y1), unit: pixels to one of the game's units
  draw(scene, box, unit, light) { const { r, cam, u } = this; cam.left = box[0]; cam.right = box[1]; cam.bottom = box[2]; cam.top = box[3]; cam.updateProjectionMatrix();
    r.setRenderTarget(this.rt); r.clear(); if (this.pre) this.pre(r, this.lens); if (scene) for (const s of Array.isArray(scene) ? scene : [scene]) r.render(s, this.lens || cam); r.setRenderTarget(null); u.A.value = this.rt.textures[0]; u.B.value = this.rt.textures[1]; u.px.value.set(1 / MAXW, 1 / MAXH); u.part.value.set(this.w / MAXW, this.h / MAXH); u.unit.value = unit; u.key.value.set(...light.key); u.dir.value.set(...light.dir); u.L.value.set(...light.L); u.rimK.value = light.k; r.clear(); r.render(this.post, this.pc); return this.cv; }
}
