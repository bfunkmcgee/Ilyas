// The people at the ball, all of them at once: six guests (guests.js: three men and three women, from his pictures), each drawn as many times as there are of them in a single call,
// and those there is one of each of (standouts.js: the cobra and the peony; princes.js: the desert prince and the magpie; wilds.js: the stag and the pheasant; scaled.js: two women, the
// viper and the koi; sheer.js: two more, the orchid and the desert princess; wings.js: the beetle and the peacock; lords.js: the envoy and the fox; moth.js; board.js: three of the executives; band.js: the leader and the two violins; players.js, harpist.js: the cellist and the harpist; watch.js: her two bodyguards; groove.js: the five of the groove band), and twelve more of the
// crowd (gents.js, ladies.js, twelve.js), as many of each as there are, like the six,
// inked with everyone else in the picture (they write the same two pictures ink.js does, so its lines and planes fall on them too). Those with work to do (the band, the
// executives) wear the same clothes in colours of their own till they have pictures of theirs.
//
// How they move is worked out once for each body that is different (crowdScene, sk_ballroom.js: rows) and not once for each of them: its bones go into a small picture, a
// row a body, and each one of the crowd says which row is his, where he stands, how tall he is and what he wears. Three rows and three more do for sixteen dancers.
// Filmed, they are in the round (ball.js, put). On the page they are drawn as the page sees (page: its own slant, a run of them at a time, between the game's people).
import * as THREE from 'three';
import { inkOf } from './figs.js';
import { MAXW, MAXH } from './ink.js';
import { raw } from './set.js';
import { add, sub, mul, nrm, cross, dot, len, madd, cl, lerp, TAU, lin } from './shape.js';
import { TILT } from './figure.js';
import { N, B, BONES, HANDS, PLAYS, HELD, build, played, rest, atlas, faces, there, drop } from './guests.js';
import { ONES as TWO, cloths, dropCloths } from './standouts.js';
import { PRINCES, cloths as cloths2, dropCloths as dropCloths2 } from './princes.js';
import { WILDS, cloths as cloths3, dropCloths as dropCloths3 } from './wilds.js';
import { SCALED, cloths as cloths4, dropCloths as dropCloths4 } from './scaled.js';
import { SHEER, cloths as cloths5, dropCloths as dropCloths5 } from './sheer.js';
import { WINGS, cloths as cloths6, dropCloths as dropCloths6 } from './wings.js';
import { LORDS } from './lords.js';
import { MOTHS, cloths as cloths7, dropCloths as dropCloths7 } from './moth.js';
import { atlas2, dropAtlas2 } from './twelve.js';
import { GENTS } from './gents.js';
import { LADIES } from './ladies.js';
import { Folk, MADE_VS, MADE_FS } from './made.js';
import { BOARD, SELLER, cloths as cloths8, dropCloths as dropCloths8 } from './board.js';
import { BAND, VIOLIN, cloths as cloths9, dropCloths as dropCloths9 } from './band.js';
import { PLAYER, cloths as cloths10, dropCloths as dropCloths10 } from './players.js';
import { HARPER } from './harpist.js';
import { WATCH } from './watch.js';
import { SORREL, FS as HERS, pictures, dropPictures } from './sorrel.js';
import { FS as BANDS, pictures as pictures2, there as there2, dropPictures as dropPictures2 } from './groove.js';
import { BANDMEN } from './groove_m.js';
import { BANDWOMEN } from './groove_w.js';
import { Drape, CAGE } from './sorrel_cloth.js';
import { faceRow, CELLS, facesGone } from './speak.js';
/* global DANCE, S, PSX, PSY, GB, kaelLight, cam, DRESS */
// a row of the picture: the bones (three to a bone), then what hangs from the hips, level by level from there to the floor: its middle, which way is forward and to his right there
// (three), and how far the legs reach each of twelve ways round (three)
// (and after those the hands, the fingers and what swings, BONES, guests.js; and a face, speak.js)
const ROWS = 128, LV = 10, WAYS = 12, WIDE = BONES * 3 + CELLS;
const VS = `precision highp float;precision highp int;in vec3 position,normal;in vec4 bi,bw,look;in vec2 uv;uniform sampler2D bones;uniform mat4 viewMatrix,projectionMatrix;uniform vec4 page;
#ifdef MADE
${MADE_VS}
#else
in vec4 iPos,iA,iL;in vec3 iC,iH,iM,iS,iW,iT;
#endif
out vec3 vN,vC,vT,vS;out float vZ;out vec2 vU;flat out vec4 vI;flat out vec4 vL;
#ifdef OWN
out vec3 vP;
${CAGE}
#endif
// (which numbers a cloth's parts may have: not the skin's, the hair's or a machine's, ink.js. Each of them is dealt them from another place on, so that one is lined off from the next)
const float CL[17]=float[17](1.,2.,3.,4.,5.,6.,7.,8.,9.,12.,13.,17.,18.,20.,21.,22.,23.);
// (colours that are everyone's, from 15 on: SLOT, guests.js)
const vec3 XC[17]=vec3[17](vec3(0.561,0.212,0.133),vec3(0.749,0.533,0.212),vec3(0.482,0.545,0.486),vec3(0.769,0.651,0.478),vec3(0.278,0.282,0.235),vec3(0.337,0.122,0.035),vec3(0.208,0.129,0.102),vec3(0.663,0.678,0.702),vec3(0.455,0.075,0.047),vec3(0.102,0.227,0.573),vec3(0.259,0.439,0.706),vec3(0.639,0.694,0.761),vec3(0.082,0.082,0.114),vec3(0.059,0.376,0.282),vec3(0.612,0.439,0.122),vec3(0.235,0.318,0.412),vec3(0.11,0.353,0.431));
vec4 tx(int r,int k){return texelFetch(bones,ivec2(k,r),0);}
// A face that moves (guests.js, skinMoves: what each point has to do with it; speak.js: how far everything is now). Her jaw goes down and back, and the sheet of her skin parts along the line of her lips
in vec4 fw;out vec4 vF;flat out vec2 vE;const int FA=${BONES * 3};
vec3 lively(vec3 p,int r){float kd=floor(fw.w/256.);vec4 A=tx(r,FA),C=tx(r,FA+1),D=tx(r,FA+2),E=tx(r,FA+3);
 if(kd>.5){float e=mod(fw.z,256.),H=mod(fw.w,256.)/127.,lid=p.z>0.?E.x:E.y;e=(e-1.)/254.;if(kd>1.5&&kd<2.5){p.z+=E.z*.46;p.y+=E.w*.34;e+=E.w*.34/max(H,.3);}if(kd>2.5)p.y-=(lid>0.?.90*lid:.30*lid)*H;vF=vec4(9.,9.,e,0.);vE=vec2(kd,lid);return p;}
 float J=(floor(fw.x/256.)-1.)/254.,m=(mod(fw.x,256.)-1.)/254.*6.-3.,z=(floor(fw.y/256.)-1.)/254.*12.-6.,w=(mod(fw.y,256.)-1.)/254.*5.-2.5,br=(floor(fw.z/256.)-1.)/254.,h=(mod(fw.z,256.)-1.)/254.*16.-8.,a=abs(w),s=w<0.?-1.:1.,
  lip=exp(-h*h/2.4)*exp(-pow(a/1.2,4.)),cor=exp(-pow((a-1.05)/.6,2.))*exp(-h*h/3.2),chk=exp(-pow((a-1.4)/.75,2.))*exp(-pow((h-3.1)/1.7,2.)),sm=w>0.?C.x:C.y,inn=1.-smoothstep(1.4,3.8,abs(z)),ob=z>0.?D.y:D.z;
 p.y-=A.x*2.9*J;p.x-=A.x*J*(.8+.32*max(0.,-h));p.z-=z*.28*A.y*lip;p.x+=.62*A.y*lip;p.z+=z*.13*A.z*lip;p.x-=.25*A.z*lip+.20*A.w*lip;p.y-=(m>0.?.13:-.13)*A.w*exp(-h*h/.7)*step(a,1.);
 p.y+=.85*sm*cor+.32*sm*chk-.65*C.z*cor;p.z+=s*.42*sm*cor;p.x+=.26*sm*chk-.42*sm*cor;p.y+=.5*C.w*(m>0.?1.:0.)*exp(-pow((h-.5)/.9,2.))*exp(-a*a/.9);
 p.y+=br*(D.x*inn*1.05+ob*(1.-inn)*1.05-D.w*(.50+.50*inn));p.z-=(z<0.?-1.:1.)*br*inn*D.w*.42;vF=vec4(m,w,0.,A.x+.15*C.w);vE=vec2(0.);return p;}
struct Lev{vec3 c,f,r;vec4 a,b,d;};
Lev lev(int r,int i){int k=${N * 3}+i*6;return Lev(tx(r,k).xyz,tx(r,k+1).xyz,tx(r,k+2).xyz,tx(r,k+3),tx(r,k+4),tx(r,k+5));}
float way(Lev L,int j){j=(j+12)%12;return j<4?L.a[j]:j<8?L.b[j-4]:L.d[j-8];}
float reach(Lev L,float a){float x=a/${TAU.toFixed(6)}*12.;float j=floor(x+.5),t=x-j;int i=int(j);return .5*(.5-t)*(.5-t)*way(L,(i-1)%12)+(.75-t*t)*way(L,i%12)+.5*(.5+t)*(.5+t)*way(L,(i+1)%12);}
vec3 hung(Lev A,Lev Z,float u,float a,float q){vec3 c=mix(A.c,Z.c,u),f=normalize(mix(A.f,Z.f,u)),r=normalize(mix(A.r,Z.r,u));float h=max(0.,mix(reach(A,a),reach(Z,a),u)+1.2),k=max(2.4-abs(h-q),0.)/2.4,m=max(h,q)+k*k*.6;return c+(f*cos(a)+r*sin(a))*m;}
void main(){int r=int(iA.y+.5);float mt=look.w,pr=floor(mt/8.+.001);mt-=pr*8.;float on=mod(iA.w,2.),of=floor(iA.w*.5+.001);
 if(pr>.5&&(pr<6.5?abs(pr-iA.z)>.5:pr<7.5?on<.5:pr<8.5?on>.5:iA.z>.5)){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec3 p,n;vec4 q=vec4(position,1.);
#ifdef MADE
 if(bi.x<14.5){float h=0.;for(int i=0;i<4;i++)if(abs(bi[i]-2.)<.5)h+=bw[i];if(h>.004)q.xyz=mix(q.xyz,warp(q.xyz),h);}
 vP=vec4(fk(3).w,fk(4).w,fk(6).w,fk(8).w);vQ=vec4(fk(5).w,fk(9).w,0.,fk(7).w);
#endif
 vF=vec4(9.,9.,0.,0.);vE=vec2(0.);if(fw.x>0.||fw.w>200.)q.xyz=lively(q.xyz,r);

#ifndef OWN
 if(bi.x>14.5&&bi.x<15.5){float a=position.x,v=position.y,e=.06;Lev A,Z;float u;
  if(v<0.){A=lev(r,0);Z=lev(r,1);float L=length(tx(r,${N * 3}+${(LV - 1) * 6}).xyz-A.c);vec3 up=normalize(cross(A.r,A.f));A.c-=up*v*L;Z=A;Z.c-=up*L*.1;Z.a=Z.b=Z.d=A.a=A.b=A.d=vec4(-99.);u=0.;}
  else{float g=min(v,1.)*${(LV - 1).toFixed(1)};int i=min(int(g),${LV - 2});u=g-float(i);A=lev(r,i);Z=lev(r,i+1);}
  p=hung(A,Z,u,a,position.z);vec3 T=hung(A,Z,u,a+e,position.z)-p,D=u>.5?p-hung(A,Z,u-.4,a,position.z):hung(A,Z,u+.4,a,position.z)-p;T=normalize(T);D=normalize(D-T*dot(D,T));vec3 E=cross(D,T);vec3 o=(mix(A.f,Z.f,u)*cos(a)+mix(A.r,Z.r,u)*sin(a));if(dot(E,o)<0.)E=-E;
  p+=o*bw.y;
#ifdef MADE
  if(abs(look.y-103.)<.1)p-=o*1.1;   // (what is under another skirt stays under it over a raised knee)
#endif
n=normalize(E*normal.x+T*normal.y+D*normal.z);}
 else
#else
 float loose=0.;for(int i=0;i<4;i++)if(abs(bi[i]-13.)<.5)loose+=bw[i];
#endif
 {vec4 a=vec4(0.),b=a,c=a;for(int i=0;i<4;i++){float w=bw[i];if(w<.004)continue;int k=int(bi[i]+.5)*3;a+=tx(r,k)*w;b+=tx(r,k+1)*w;c+=tx(r,k+2)*w;}
  p=vec3(dot(a,q),dot(b,q),dot(c,q));n=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal));
#ifdef OWN
  // (what the cloth has gone from where it was made, and which way it faces for it)
  if(loose>.004){vec3 g=gone(position),t0=normalize(abs(normal.y)<.9?cross(normal,vec3(0.,1.,0.)):cross(normal,vec3(1.,0.,0.))),t1=cross(normal,t0);const float e=1.6;vec3 g0=(gone(position+t0*e)-g)/e*loose,g1=(gone(position+t1*e)-g)/e*loose,
   u0=vec3(dot(a.xyz,t0),dot(b.xyz,t0),dot(c.xyz,t0))+g0,u1=vec3(dot(a.xyz,t1),dot(b.xyz,t1),dot(c.xyz,t1))+g1,m=cross(u0,u1);p+=g*loose;p.y+=loose*(1.-smoothstep(1.,7.,position.y))*(abs(look.y-107.)<.1?1.9:.8);   // (what lies on the floor lies clear of it, the mantle over the coat)
   n=dot(m,n)<0.?-m:m;n=normalize(n+1e-6);}
#endif
 }
 float cy=cos(iPos.w),sy=sin(iPos.w);p*=iA.x;p=vec3(p.x*cy-p.z*sy,p.y,p.x*sy+p.z*cy);n=normalize(vec3(n.x*cy-n.z*sy,n.y,n.x*sy+n.z*cy));vec3 w=p+iPos.xyz;
 // (page: seen as the page sees: each set down by its slant, and himself as straight on as its people are)
 if(page.w>.5){w=vec3(w.x-page.x*iPos.z,w.y-page.y*iPos.z-page.z*p.z,w.z);}
 vec4 v=viewMatrix*vec4(w,1.);vZ=v.z;
#ifdef OWN
 vP=v.xyz;
#endif
 vN=mat3(viewMatrix)*n;int tl=int(look.x+.5),k=tl&31;
 vC=(k==0?iC:k==1?iS*.86:k==2?iH:k==3?iM:k==4?vec3(.150,.148,.170):k==5?iW:k==6?iT:k==7?vec3(.80,.77,.71):k==8?vec3(.56,.58,.56):k==9?vec3(.085,.082,.100):k==10?vec3(.34,.17,.08):k==11?vec3(.13,.09,.07):k==12?vec3(.62,.58,.54):k==13?vec3(.66,.53,.30):k==14?vec3(.21,.20,.10):XC[k-15])*look.z;
#ifdef MADE
 // (in their own colors: the trousers, the gloves, the eyes, the metal, what is over it all, the stones, the shoes; and what their cloths are)
 {vec3 o=k==4?fk(12).rgb:k==7?vec3(.55,.52,.47):k==8?fk(17).rgb:k==11?fk(15).rgb:k==13?fk(11).rgb:k==14?fk(6).rgb:k==15?fk(10).rgb:k==27?fk(16).rgb:vec3(-1.);if(o.x>=0.)vC=o*look.z;int t=tl/32;if(mt<.005)mt=t==17||t==19||t==21?fk(10).w:t==18?fk(11).w:t==20?fk(12).w:mt;}
#else
 if(tl/32==4||(tl/32>5&&tl/32!=11&&tl/32!=16))vC=vec3(look.z);
#endif

 float id=look.y;bool sk=id>13.5&&id<19.5;id=id>199.5?24.+mod((id-200.)*5.+of*11.,39.):id>99.5?CL[int(mod(id-100.+of*5.,17.))]:id;
 vT=k==1?iS*vec3(.70,.41,.38):iT;vS=iS*.86;vU=uv;vI=vec4(id,sk?.872:1.,mt,float(tl/32));vL=iL;
 // (what is painted on a surface, an eye on its ball, lies on it, and is drawn before it by this much: guests.js, gaze)
 if(mt>.005&&mt<.495){float e=mt*iA.x;if(projectionMatrix[2][3]<-.5)v.xyz*=1.-e/max(1.,-v.z);else v.z+=e;}
 gl_Position=projectionMatrix*v;}`;
const FS = `precision highp float;in vec3 vN,vC,vT,vS;in vec4 vF;flat in vec2 vE;in float vZ;in vec2 vU;flat in vec4 vI;flat in vec4 vL;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform sampler2D map;uniform float zAt,zR;uniform vec4 haze;
#ifdef ONE
uniform sampler2D scale,weave,piece,paint,bead,wild,net,lace,vein,pleat,skins,shell,plume,court;
#endif
#ifdef MADE
uniform sampler2DArray weaves;flat in vec4 vP,vQ;
#endif
void main(){vec3 n=normalize(vN),c=vC;bool in_=!gl_FrontFacing;if(in_)n=-n;float al=vI.y,id=vI.x,mt=vI.z,d=dot(n,vec3(.40,.52,.755)),glint=0.;
 // his pattern: the trimming's colour, how light, and the skin through it
 int tl=int(vI.w+.5);
#ifdef ONE
 // (snakeskin: each scale has a crown, blue, that shines where the light falls. Damask: its figure is dull where its ground shines, and the other way about)
 if(tl==1){vec4 t=texture(scale,vU);float f=1.;if(mt>1.5){f=.30;}t=mix(vec4(0.,.5,0.,1.),t,f);c=mix(c,vT,t.r)*t.g*2.;c*=d>.86?1.22:d>.52?1.08:d>.08?.94:.68;c+=(c*.62+vec3(.010,.022,.016))*t.b*smoothstep(.55,.72,d);}
 else if(tl==2){vec4 t=texture(weave,vU);c=mix(c,vT,t.r)*t.g*2.;c*=mix(d>.62?1.12:d>.16?1.:.80,d>.62?.98:d>.16?1.:.90,t.r);}
 // (a picture in its own colours; and beads on a string, each with a light in it)
 else if(tl==4||tl==6){c*=(tl==4?texture(paint,vU):texture(wild,vU)).rgb*.88;if(mt<4.5)c*=d>.66?1.10:d>.14?1.:.76;}
 // (a net of scales that goes on and on; lace, with holes right through it; petals with veins in them; and fine pleats)
 else if(tl>6&&tl<11){vec4 t=tl==7?texture(net,vU):tl==8?texture(lace,vU):tl==9?texture(vein,vU,-.6):texture(pleat,vU);if(t.a<.5)discard;c*=t.rgb*.88;if(tl>8)c*=mix(.74,1.20,smoothstep(-.35,.95,d));else if(mt<4.5)c*=d>.72?1.22:d>.40?1.06:d>.06?.92:.70;if((tl==8||tl==9)&&mt<.5)n=vec3(-.10,-.16,.98);}   // (no light along the edges of its holes: they are too many)
 // (a beetle's shell: green, gold toward the light and blue where it turns away; what goes with it, bronze and copper; and feathers)
 else if(tl==13||tl==14){vec4 t=tl==13?texture(shell,vU,-.5):texture(plume,vU,-.6);if(t.a<.5)discard;c*=t.rgb*(tl==13?.80:.74);if(tl==13&&mt>3.5&&mt<4.5){float e=1.-abs(n.z);c*=mix(vec3(.80),vec3(.26,.62,.98),smoothstep(.40,.90,e));c*=d>.90?vec3(1.62,1.50,.80):d>.68?vec3(1.20,1.20,.94):d>.26?vec3(.90):d>-.05?vec3(.60,.68,.74):vec3(.38,.48,.56);glint=smoothstep(.962,.976,d)*.16;mt=0.;}else if(mt<4.5)c*=d>.72?1.18:d>.30?1.04:d>.02?.90:.68;if(tl==14&&mt<.5||tl==13&&mt>1.5&&mt<2.5){n=vec3(-.10,-.16,.98);mt=0.;}}
 // (what the envoy, the fox and the moth wear: a picture in its own colors, and made of whatever it is made of)
 else if(tl==15){vec4 t=texture(court,vU,-.6);if(t.a<.5)discard;c*=t.rgb*.88;if(mt>.5&&mt<1.5){c*=d>.93?1.10:d>.80?.94:d>.50?.82:d>.16?.72:.58;mt=0.;}else if(mt<.5||mt>6.5)c*=d>.72?1.14:d>.30?1.03:d>.02?.90:.70;if(mt>6.5){n=vec3(-.10,-.16,.98);mt=0.;}}   // (7: openwork, no light along the edges of its holes)
 // (skin, as it is on whoever it is)
 else if(tl==12)c*=texture(skins,vU,-.4).rgb*.86;
 else if(tl==5){vec4 t=texture(bead,vU);c*=t.g*2.;c+=(c*1.1+vec3(.20,.10,.03))*t.b*smoothstep(.0,.5,d);}
 if(mt>4.5&&mt<5.5){float y=n.y*.72+n.x*.42;c*=d>.55?1.22:d>.05?1.:.62;c*=y<-.45?.7:1.;glint=max(smoothstep(.955,.972,d),smoothstep(.70,.73,-n.x*.55+n.y*.42+n.z*.60)*(1.-smoothstep(.78,.80,-n.x*.55+n.y*.42+n.z*.60))*.35);}
 else if(mt>5.5&&mt<6.5){float e=d>.80?1.20:d>.40?1.06:d>.0?.90:d>-.4?.76:.64;c*=e<1.?mix(vec3(1.10,.72,.78),vec3(1.),e)*e:vec3(e);if(in_)c*=2.1;}
 // (a cut stone: every face of it as light or dark as it happens to lie, and one of them white)
 else if(mt>6.5){float e=fract(dot(n,vec3(2.3,3.7,1.9))*1.7);c*=mix(.42,1.60,e);c+=step(.84,e)*(c*.5+.10);glint=smoothstep(.935,.955,d)*.75;}
#endif
#ifdef MADE
 // (cloth with one of the patterns on it, the top of a gown with its neck, a skirt with its hem, a mask: made_pic.js)
 ${MADE_FS}
 else
#endif
 if(vU.x>=0.&&(tl==0||tl==3||tl==11)){vec4 t=tl==0?texture(map,vU):
#ifdef ONE
 tl==3?texture(piece,vU):texture(vein,vU);
#else
 vec4(0.,.5,0.,1.);
#endif
c=mix(mix(c,vT,t.r),vS,t.b)*t.g*2.;if(t.b>.86){al=.872;mt=0.;id=19.;}}
 // (the second twelve's faces: how light and how red each place is beside the skin of whoever wears it)
 else if(tl==16)c*=texture(map,vU,-.4).rgb*2.;
 // what it is made of: satin and metal in hard bands of light, velvet lighter where it turns away
 if(mt>.5&&mt<1.5)c*=d>.86?1.75:d>.66?1.28:d>.2?1.:.78;else if(mt>1.5&&mt<2.5){float e=1.-abs(n.z);c*=.94+.55*e*e*smoothstep(-.2,.6,n.y*.4+n.x*.6+.3);}else if(mt>3.5&&mt<4.5){float e=dot(normalize(vec2(n.x,n.z)+1e-4),vec2(.5,.866));c*=e>.965?1.26:e>.80?1.05:e>.4?.92:.80;}else if(mt>2.5&&mt<3.5){float y=n.y*.8+n.x*.5;c*=y>.62?1.42:y>.22?1.14:y>-.18?.92:y>-.55?.72:.88;}
 // (a lid that comes down over an eye; and between lips that have parted, the dark, his teeth at the top of it and his tongue at the foot)
 if(vE.x>.5){if(vF.z>1.-vE.y){c=vS*1.06*(d>.5?1.10:d>.1?1.:.84);al=.872;id=14.;mt=0.;}}
 else if(vF.w>.035&&abs(vF.y)<.99&&abs(vF.x)<.042){c=vF.x>.012&&vF.w>.10?vec3(.58,.54,.47)*(1.-.45*vF.y*vF.y):vF.x<-.026&&vF.w>.22?vec3(.25,.075,.065):vec3(.040,.012,.014);al=1.;id=14.;mt=0.;}
 if(in_&&tl!=9)c*=tl==14?.80:.42;
 c*=vL.rgb*vL.a;
 // (close to a flame nothing they wear and nobody's skin goes near white: the light's planes, ink.js, and the finish's glow go over this, and take what is brighter to yellow)
 float most=al<.9?.57:id>23.5?.68:.62;
#ifdef ONE
 if((tl==3||tl==11)&&al>.9&&id<23.5)most=.60;if(tl==4||(tl>5&&tl<11))most=tl==9?.74:tl==10?.60:.68;if(tl>12)most=tl==14?.50:tl==15?.60:al>.9&&vI.z>3.5?.40:.52;
#endif
#ifdef VEIL
 // sheer: thin where it is seen straight on and thick where it turns away, its folds lighter on the side of the light; over whatever is behind it, and no part of the ink's pictures
 {float e=1.-abs(n.z),w=dot(normalize(n.xy+1e-4),vec2(.6,.8))*e,a0=0.;c=vC;if(tl==9){vec4 t=texture(vein,vU,-.9);if(t.a<.42)discard;c*=t.rgb*.96;a0=t.a*2.-1.;}else if(tl==13||tl==15){vec4 t=tl==13?texture(shell,vU,-.7):texture(court,vU,-.7);if(t.a<.06)discard;c*=t.rgb*1.05;a0=t.a;}c*=(1.+.55*smoothstep(.15,.7,w)-.30*smoothstep(.2,.8,-w));al=mt>2.5?1.:mt>1.5?mix(.55,.92,pow(e,1.4)):mt>.5?.80:mix(.33,.86,pow(e,1.5));al=max(al,a0);c*=vL.rgb*vL.a;c*=min(1.,.66/max(c.r,max(c.g,c.b)));if(haze.w>0.)c=mix(haze.rgb,c,exp(vZ*haze.w));o0=vec4(c,al);o1=vec4(0.);return;}
#endif
 // (a desert elf's skin is made as Ilyas's is, COL.skin in model.js: one plum black, flat, that the ink cuts in three by the light; and an ember in it is lit by nothing: his eyes)
#ifdef ONE
 if(al<.9&&vS.r<.045){if(vI.z>.34&&vI.z<.36){al=.55;most=.95;}else{al=1.;c*=1.163;}}
#endif
 // (skin keeps the light and dark that are painted on it: it is his skin itself that is held down, and all of it with that)
 if(al<.9){vec3 b=vS*vL.rgb*vL.a;c*=min(1.,most/max(b.r,max(b.g,b.b)));c*=min(1.,.58/max(c.r,max(c.g,c.b)));}else c*=min(1.,most/max(c.r,max(c.g,c.b)));c=mix(c,vec3(.93,.80,.76)*min(1.,vL.a),glint);
 if(haze.w>0.)c=mix(haze.rgb,c,exp(vZ*haze.w));o0=vec4(c,al);o1=vec4(n.xy*.5+.5,id/127.,clamp((vZ-zAt)/zR+.5,0.,1.));}`;
const MASKS = ['#c9a24a', '#b9c0cc', '#5a3a24', '#8a2f3e', '#2f7a68'], SKIN = ['#c99a78', '#e0b896', '#8a5a3e', '#b07c5a', '#d8c2b0', '#6e4630'], L3 = new Map(), L = h => { let v = L3.get(h); if (!v) L3.set(h, v = lin(h)); return v; };
// what somebody wears: his place in DRESS (sk_ballroom.js), or for one who has none yet his own colours on one of the six
const wears = o => o.wear || (o.wear = (() => { let h = 0; for (const c of o.id) h = h * 31 + c.charCodeAt(0) >>> 0; const f = o.fit ?? h % 3, D = o.look || {}; return { f, of: h % 17, col: D.col || o.col, vest: D.vest || D.col || o.col, trim: D.trim || '#b8935a', mask: D.mask || MASKS[(o.mask || 1) - 1], hair: D.hair || o.hair, skin: D.skin || SKIN[h % 6] }; })());
// (as many of each as there is room for: the ball has some hundred and thirty people, the crowd test on the test page twice that)
const MEN = [...TWO, ...PRINCES, ...WILDS, ...LORDS, ...BOARD, ...BAND, ...PLAYER, ...WATCH], ONES = [...MEN, ...SCALED, ...SHEER, ...WINGS, ...MOTHS, ...SORREL, ...SELLER, ...VIOLIN, ...HARPER, ...BANDMEN, ...BANDWOMEN], GROOVE = ONES.length - BANDMEN.length - BANDWOMEN.length, MANY = 110, TWELVE = [...GENTS, ...LADIES], SET2 = 14 + ONES.length * 2, SETS = SET2 + TWELVE.length * 2, FAR = 300, SMALL = 1.9, FARONE = 700, SMALLONE = 1.15, LEGS = { w: [7.2, 6.6, 5.6, 5.0, 4.9, 4.2, 3.6], m: [8.4, 7.9, 7.0, 6.4, 6.2, 5.8, 5.6] };
const inv = ([X, Y, Z, O]) => { const d = dot(X, cross(Y, Z)), a = mul(cross(Y, Z), 1 / d), b = mul(cross(Z, X), 1 / d), c = mul(cross(X, Y), 1 / d); return [a, b, c, [-dot(a, O), -dot(b, O), -dot(c, O)]]; };
// a body's bones: which way each one's own x, y and z go, and where it starts
// (tool, hold: a bow, a flute, a violin: where it is itself, as [its own x, y and z, where it starts]: sk_ballroom.js, the band)
export function frames(q) { const F = [], J = DANCE.joints(q), u = q.u, c0 = Math.cos(q.th || 0), s0 = Math.sin(q.th || 0), fh = madd(mul(q.f, c0), q.r, -s0), fo = v => nrm(madd(v, u, -dot(v, u))), Xh = fo(fh), Zh = cross(Xh, u), Xs = fo(madd(mul(q.f, Math.cos(q.ts || 0)), q.r, -Math.sin(q.ts || 0))), Zs = cross(Xs, u);
  const down = (a, c, f) => { const Y = nrm(sub(c, a)); let X = madd(f, Y, -dot(f, Y)); X = len(X) < .05 ? nrm(cross(Y, [0, 0, 1])) : nrm(X); return [X, Y, cross(X, Y), a]; };
  // (an arm goes round with its shoulder: hanging, its front is his front; reaching before him, its front is what was: upward)
  const arm = (a, c) => { const Y = nrm(sub(c, a)), v = madd([0, 0, 0], Xs, Math.max(-.2, -dot(Y, u)) + 1.2 * Math.abs(dot(Y, Zs)) + .15, u, dot(Y, Xs)); return down(a, c, v); };
  F[B.hip] = [Xh, u, Zh, q.P]; F[B.chest] = [Xs, u, Zs, q.P];
  // his head goes the way he looks, no further round or down than a neck does (neck: further, for one who is made looking over his shoulder)
  { const d = nrm(sub(q.look, q.head)), a = Math.atan2(dot(d, Zs), dot(d, Xs)), el = Math.asin(cl(d[1], -1, 1)), nk = q.neck || 1.15, A = nk * Math.tanh(a / nk), E = .8 * Math.tanh(el / .8) + (q.nod || 0), h = madd(mul(Xs, Math.cos(A)), Zs, Math.sin(A)), flat = nrm([h[0], h[1] * .4, h[2]]), X = nrm(madd(mul(flat, Math.cos(E)), [0, 1, 0], Math.sin(E))), Y0 = madd([0, 1, 0], u, .8), Z = nrm(cross(X, madd(Y0, Zs, (q.tilt || 0) * len(Y0)))); F[B.head] = [X, cross(Z, X), Z, q.head]; }
  F[B.uaR] = arm(q.sh[0], J.E[0]); F[B.faR] = arm(J.E[0], q.H[0]); F[B.uaL] = arm(q.sh[1], J.E[1]); F[B.faL] = arm(J.E[1], q.H[1]); F[B.thR] = down(J.hip[0], J.K[0], q.K[0]); F[B.shR] = down(J.K[0], q.A[0], q.K[0]); F[B.thL] = down(J.hip[1], J.K[1], q.K[1]); F[B.shL] = down(J.K[1], q.A[1], q.K[1]);
  // his hands: on from his forearms as they were made (KEPT), or turned at the wrist to where a scene has them (q.hd: d the way his fingers go, in the way his palm faces, both in his own terms; k how far; c how far his
  // fingers are bent from where they were made, and open below nought)
  for (const i of [0, 1]) { const K0 = (KEPT[q.one] || KEPT.any)[i], [X, Y, Z] = F[i ? B.faL : B.faR], w = v => [0, 1, 2].map(j => X[j] * v[0] + Y[j] * v[1] + Z[j] * v[2]), h = q.hd && q.hd[i], k = h ? h.k ?? 1 : 0, g = i ? -1 : 1; let d = w(K0.d), p = w(K0.in); if (k > 0) { const d1 = h.d ? nrm(h.d) : Y; let p1 = h.in ? madd(h.in, d1, -dot(h.in, d1)) : w([0, 0, g]); p1 = madd(p1, d1, -dot(p1, d1)); p1 = len(p1) < .05 ? p : nrm(p1); if (k >= 1) { d = d1; p = p1; } else { const e = Math.acos(cl(dot(d, d1), -1, 1)) > 2.6 ? madd(d1, w([1, 0, 0]), .6) : d1; d = nrm(add(mul(d, 1 - k), mul(e, k))); p = add(mul(p, 1 - k), mul(p1, k)); p = nrm(madd(p, d, -dot(p, d))); } }
    const x = mul(cross(d, p), g), H = q.H[i], z = K0.k, c = h && h.c || 0, c2 = c * 1.15, kn = madd(H, d, K0.u * z), turn = a => [madd(mul(d, Math.cos(a)), p, Math.sin(a)), madd(mul(p, Math.cos(a)), d, -Math.sin(a))], [d2, p2] = turn(c), [d3, p3] = turn(c + c2); F[i ? B.handL : B.handR] = [x, d, p, H]; F[i ? B.fpL : B.fpR] = [x, d2, p2, kn]; F[i ? B.fdL : B.fdR] = [x, d3, p3, madd(kn, d2, 3.8 * z)]; }
  // what swings from his head and before his chest (Sway)
  { const w = q.sway || STILL, [X, Y, Z, O] = F[B.head], rot = ([x, y, z], a, b, e) => { const yw = [madd(mul(x, Math.cos(e)), z, Math.sin(e)), y, madd(mul(z, Math.cos(e)), x, -Math.sin(e))], pt = [madd(mul(yw[0], Math.cos(a)), yw[1], Math.sin(a)), madd(mul(yw[1], Math.cos(a)), yw[0], -Math.sin(a)), yw[2]]; return [pt[0], madd(mul(pt[1], Math.cos(b)), pt[2], Math.sin(b)), madd(mul(pt[2], Math.cos(b)), pt[1], -Math.sin(b))]; }; F[B.hair] = [...rot([X, Y, Z], w[0], w[1], w[2]), O]; F[B.drop] = [...rot([Xs, u, Zs], w[3], w[4], 0), q.C]; }
  for (const i of [0, 1]) { const X = nrm(q.toe[i]), Z = nrm(cross(X, [0, 1, 0])); F[i ? B.ftL : B.ftR] = [X, cross(Z, X), Z, q.A[i]]; } for (const [b, k] of [[B.tool, 'tool'], [B.hold, 'hold']]) F[b] = q[k] || F[B.hip]; F.J = J; if (q.one === 'sorrel') hers().hangers(q, F, !!q.way); return F; }
const STILL = [0, 0, 0, 0, 0], KEPT = { any: [1, -1].map(g => ({ d: [0, 1, 0], in: [0, 0, g], k: 1, u: 5.6 })) };
// (how a hand that a scene turns was made, beside the forearm it is on: once, from the stance its body was made in)
function kept(id, q) { const L = HANDS[id]; if (!L) return; const F = frames(q); KEPT[id] = L.map((o, i) => { const [X, Y, Z] = F[i ? B.faL : B.faR], d = nrm(o.d || madd(Y, o.on, 1)), x = nrm(madd(o.thumb, d, -dot(o.thumb, d))), a = madd(o.in, d, -dot(o.in, d)), p = nrm(madd(a, x, -dot(a, x))), to = v => [dot(v, X), dot(v, Y), dot(v, Z)]; return { d: to(d), in: to(p), k: id === 'broad' ? 1.16 : .92, u: 6.5 }; }); }
// What hangs from a head, and before a chest, comes after it: a weight on a spring, pulled plumb when the head is bowed, left behind when it turns. at: where the body is in the room (q.at: { x, y, z, yaw, t, id })
class Sway { constructor() { this.a = Array(5).fill(0); this.v = Array(5).fill(0); this.t = null; }
  step(q, F) { const A = q.at, c = Math.cos(A.yaw), s = Math.sin(A.yaw), [X, Y] = F[B.head], yaw = A.yaw + Math.atan2(X[2], X[0]), O = F[B.head][3], p = [A.x + O[0] * c - O[2] * s, O[1] + (A.y || 0), A.z + O[0] * s + O[2] * c], dt = this.t == null ? 9 : A.t - this.t, pit = Math.asin(cl(X[1], -1, 1)), rol = Math.asin(cl(dot(Y, [0, 0, 1]), -1, 1)), lean = F[B.chest][1]; this.t = A.t; const eq = [-pit * .62, -rol * .62, 0, Math.asin(cl(lean[0], -1, 1)) * .75, -Math.asin(cl(lean[2], -1, 1)) * .75];
    this.hem(q, A, dt); if (dt <= 0 || dt > .3) { if (dt !== 0) { this.a = eq.slice(); this.v.fill(0); this.w = [0, 0]; } this.p = p; this.y = yaw; return this.a; }
    let dy = yaw - this.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); const w = [(p[0] - this.p[0]) / dt, (p[2] - this.p[2]) / dt], ac = [(w[0] - this.w[0]) / dt, (w[1] - this.w[1]) / dt].map(v => cl(v, -500, 500)), cy = Math.cos(yaw), sy = Math.sin(yaw), fa = ac[0] * cy + ac[1] * sy, ra = -ac[0] * sy + ac[1] * cy; this.p = p; this.y = yaw; this.w = w; this.a[2] = cl(this.a[2] - dy * .8, -.7, .7);
    const n = Math.max(1, Math.round(dt * 120)), h = dt / n, push = [-fa * .022, ra * .022, 0, -fa * .018, ra * .018]; for (let k = 0; k < n; k++) for (let i = 0; i < 5; i++) { this.v[i] += (-46 * (this.a[i] - eq[i]) - 5.6 * this.v[i] + push[i]) * h; this.a[i] = cl(this.a[i] + this.v[i] * h, -.9, .9); } return this.a; }
  // (and the foot of a coat or a gown: left behind a little as he goes, on past him as he stops, and round after him when he turns. q.hem: how far fore and aft, and to his right, at the floor, and how far round)
  hem(q, A, dt) { const c = Math.cos(A.yaw), s = Math.sin(A.yaw), p = [A.x + q.P[0] * c - q.P[2] * s, A.z + q.P[0] * s + q.P[2] * c], fem = q.B.heel > 0, H = this.h || (this.h = { a: [0, 0, 0], v: [0, 0, 0], w: [0, 0], p, y: A.yaw }); if (dt > 0 && dt <= .3) { let dy = A.yaw - H.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); const w = [(p[0] - H.p[0]) / dt, (p[1] - H.p[1]) / dt], k = Math.min(1, dt * 9), u = [lerp(H.w[0], w[0], k), lerp(H.w[1], w[1], k)], ac = [(u[0] - H.w[0]) / dt, (u[1] - H.w[1]) / dt].map(v => cl(v, -260, 260)), E = fem ? .085 : .050, eq = [-cl(u[0] * c + u[1] * s, -80, 80) * E, -cl(-u[0] * s + u[1] * c, -80, 80) * E, 0], push = [-(ac[0] * c + ac[1] * s) * .42, -(-ac[0] * s + ac[1] * c) * .42, 0], n = Math.max(1, Math.round(dt * 120)), h = dt / n, cd = Math.cos(dy), sd = Math.sin(dy), [x, z] = H.a; H.w = u; H.a[0] = x * cd + z * sd; H.a[1] = -x * sd + z * cd; H.a[2] = cl(H.a[2] - dy * .8, -.55, .55); for (let j = 0; j < n; j++) for (let i = 0; i < 3; i++) { H.v[i] += (-34 * (H.a[i] - eq[i]) - 6.2 * H.v[i] + push[i]) * h; H.a[i] = cl(H.a[i] + H.v[i] * h, i > 1 ? -.55 : -8, i > 1 ? .55 : 8); } } else if (dt) { H.a.fill(0); H.v.fill(0); H.w = [0, 0]; } H.p = p; H.y = A.yaw; q.hem = H.a; } }
const SWAYS = new Map();
let DR = null; const hers = () => DR || (DR = new Drape());
export class Crowd {
  constructor() { this.data = new Float32Array(WIDE * ROWS * 4); this.tex = new THREE.DataTexture(this.data, WIDE, ROWS, THREE.RGBAFormat, THREE.FloatType); this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter; this.u = { bones: { value: this.tex }, map: { value: null }, page: { value: new THREE.Vector4() }, zAt: { value: 0 }, zR: { value: 300 }, haze: { value: new THREE.Vector4() } }; const back = q => frames(q).map(inv); for (const o of ONES) kept(o.id, o.stance()); this.back = { m: back(rest(false)), w: back(rest(true)) }; for (const o of ONES) this.back[o.id] = back(o.stance());
    this.m = raw(VS, FS, this.u, { side: THREE.DoubleSide }); this.two = raw(VS, FS, this.u2 = Object.assign({}, this.u, { map: { value: null } }), { side: THREE.DoubleSide }); this.one = raw(VS, '#define ONE\n' + FS, Object.assign(this.uo = { scale: { value: null }, weave: { value: null }, piece: { value: null }, paint: { value: null }, bead: { value: null }, wild: { value: null }, net: { value: null }, lace: { value: null }, vein: { value: null }, pleat: { value: null }, skins: { value: null }, shell: { value: null }, plume: { value: null }, court: { value: null } }, this.u), { side: THREE.DoubleSide }); this.veil = raw(VS, '#define ONE\n#define VEIL\n' + FS, Object.assign({}, this.uo, this.u), { side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor });
    // (the executives, and those who play: as those there is one of each of, with a picture of their own in the place of the envoy's: board.js, band.js, players.js)
    { const v = { side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor }; this.ub = {}; this.boards = {}; for (const k of [1, 2, 3]) { const u = Object.assign({}, this.uo, this.ub[k] = { court: { value: null } }); this.boards[k] = [raw(VS, '#define ONE\n' + FS, u, { side: THREE.DoubleSide }), raw(VS, '#define ONE\n#define VEIL\n' + FS, u, v)]; } }
    // (a main character has a material of her own, with pictures of her own: sorrel.js)
    { const V = '#define OWN\n' + VS, u = Object.assign(this.us = { cloth: { value: null }, relief: { value: null }, skin: { value: null }, cage: { value: hers().tex }, shove: { value: hers().shove } }, this.u), o = { side: THREE.DoubleSide }; this.own = [raw(V, HERS, u, o), raw(V, '#define VEIL\n' + HERS, u, { side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor })]; }
    // (so have the five of the groove band, one between them: groove.js)
    { const V = '#define OWN\n' + VS, u = Object.assign(this.ug = { cloth: { value: null }, relief: { value: null }, skin: { value: null } }, this.u); this.band = [raw(V, BANDS, u, { side: THREE.DoubleSide }), raw(V, '#define VEIL\n' + BANDS, u, { side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor })]; }
    this.scene = new THREE.Scene(); this.folk = new Folk(raw, VS, FS, this.u); this.scene.add(this.folk.scene); this.sets = Array(SETS).fill(null); }
  // one of the bodies: the six whole (0 to 5), the six for far off (6 to 11), what those who play have in their hands (12 for a man, 13 for a woman), from 14 the ones there is
  // one of each of, whole and for far off, and after them the crowd's second twelve, the same
  set(k) { if (this.sets[k]) return this.sets[k]; if (!this.u.map.value) this.u.map.value = atlas(); const Z = k >= SET2 ? TWELVE[k - SET2 >> 1] : null, O = k > 13 && !Z ? ONES[k - 14 >> 1] : null, w = k > 11 ? k - 12 : Math.floor(k % 6 / 3), g = O || Z ? (this.half && this.half.k === k ? this.half.kit : (O || Z).make(k % 2 > 0)).geo() : k > 11 ? played(w) : build(w ? 'w' : 'm', k % 3, k > 5), A = {}, MOST = O ? 4 : MANY; this.half = null; if (Z && !this.u2.map.value) this.u2.map.value = atlas2(); for (const [n, z] of [['iPos', 4], ['iA', 4], ['iL', 4], ['iC', 3], ['iH', 3], ['iM', 3], ['iS', 3], ['iW', 3], ['iT', 3]]) { A[n] = new THREE.InstancedBufferAttribute(new Float32Array(MOST * z), z); A[n].setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, A[n]); } g.instanceCount = 0; if (O && !this.uo.scale.value) { const c = Object.assign({}, cloths(), cloths2(), cloths3(), cloths4(), cloths5(), cloths6(), cloths7(), { skins: faces() }); for (const n in c) this.uo[n].value = c[n]; } if (O && O.board && !this.ub[O.board].court.value) this.ub[O.board].court.value = [cloths8, cloths9, cloths10][O.board - 1]().court; if (O && O.own === true && !this.us.cloth.value) { const c = pictures(); for (const n in c) this.us[n].value = c[n]; } if (O && O.own === 'band' && !this.ug.cloth.value) { const c = pictures2(); for (const n in c) this.ug[n].value = c[n]; } const q = new THREE.Mesh(g, O && (O.own || O.board) ? (m => g.groups.length ? m : m[0])(O.own === 'band' ? this.band : O.own ? this.own : this.boards[O.board]) : O ? g.groups.length ? [this.one, this.veil] : this.one : Z ? this.two : this.m); q.frustumCulled = false; this.scene.add(q); return this.sets[k] = { g, A, q, most: MOST, veil: g.groups.length > 0 }; }
  // made one at a time, a picture apart, while nothing of them is seen yet: true when they all are
  // (hers: Sorrel too. She is in no scene of the ball yet, and it does not wait for her: whoever brings her in asks for ready(true) while nothing of her is seen)
  // (later: one that is in no scene, as he stands in his picture: made when somebody asks to see him)
  ready(hers) { if (!this.u.map.value) { this.u.map.value = atlas(); return false; } if (!cloths(true) || !cloths2(true) || !cloths3(true) || !cloths4(true) || !cloths5(true) || !cloths6(true) || !cloths7(true) || !cloths8(true) || !cloths9(true) || !cloths10(true) || !pictures2(true) || hers && !pictures(true)) return false; if (!this.uo.skins.value) { this.uo.skins.value = faces(); return false; } if (!this.u2.map.value) { this.u2.map.value = atlas2(); return false; } if (!there() || !there2()) return false; if (!this.folk.ready()) return false; const k = this.sets.findIndex((s, i) => !s && !(i > 13 && i < SET2 && (ONES[i - 14 >> 1].later || !hers && ONES[i - 14 >> 1].own === true))); if (k > 13 && !this.half) { this.half = { k, kit: (k < SET2 ? ONES[k - 14 >> 1] : TWELVE[k - SET2 >> 1]).make(k % 2 > 0) }; return false; } if (k >= 0) this.set(k); return k < 0; }
  // the bodies' bones, a row each, as how far each has come from where it was when the body was made; and what hangs from the hips
  bones(rows) { const D = this.data; rows.slice(0, ROWS).forEach((q, r) => { let F = frames(q); const fem = q.B.heel > 0, bk = this.back[q.one || (fem ? 'w' : 'm')], o0 = r * WIDE * 4; if (q.face) { const w = faceRow(q, F[B.head], D, o0 + BONES * 12); q.nod = -.075 * w.nod; } else D.fill(0, o0 + BONES * 12, o0 + WIDE * 4); if (q.at) { let w = SWAYS.get(q.at.id); if (!w) SWAYS.set(q.at.id, w = new Sway()); q.sway = w.step(q, F); } if (q.face || q.at) F = frames(q); for (let b = 0; b < F.length; b++) { if (!F[b] || !bk[b]) continue; const [X, Y, Z, O] = F[b], [a, e, g, t] = bk[b], o = o0 + b * 12; for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) D[o + i * 4 + j] = X[i] * a[j] + Y[i] * e[j] + Z[i] * g[j]; D[o + i * 4 + 3] = X[i] * t[0] + Y[i] * t[1] + Z[i] * t[2] + O[i]; } } if (q.one === 'sorrel') { const o = o0 + B.hip * 12; hers().step(q, [0, 1, 2].map(i => D.slice(o + i * 4, o + i * 4 + 4)), F); } else this.hang(q, F, o0 + N * 12, fem); }); this.tex.needsUpdate = true; }
  // Down the line from his hips to the floor between his feet, how far out his legs are each way round: whatever of a leg is above a level holds the cloth out there too, since it
  // falls straight from it
  hang(q, F, o, fem) { const D = this.data, J = F.J, k = q.B.sz, R0 = LEGS[fem ? 'w' : 'm'], P = q.P, fl = [(q.A[0][0] + q.A[1][0]) / 2, 0, (q.A[0][2] + q.A[1][2]) / 2], base = Math.min(q.A[0][1], q.A[1][1]) - 3.06 * k - q.B.heel, M = [lerp(P[0], fl[0], .8), Math.max(0, base) + .5, lerp(P[2], fl[2], .8)], f0 = F[B.hip][0], r0 = F[B.hip][2], f1 = nrm([f0[0], 0, f0[2]]), r1 = [-f1[2], 0, f1[0]], pts = [];
    for (const i of [0, 1]) for (let j = 0; j < 7; j++) { const a = j < 4 ? J.hip[i] : J.K[i], b = j < 4 ? J.K[i] : q.A[i], t = j < 4 ? j / 3 : (j - 3) / 3; pts.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), R0[j] * k]); }
    const f9 = f1, r9 = r1, W = q.hem; for (let l = 0; l < LV; l++) { const v = l / (LV - 1), y = W ? v ** 1.5 : 0, tw = W ? W[2] * v : 0, c = [lerp(P[0], M[0], v), lerp(P[1], M[1], v), lerp(P[2], M[2], v)].map((p, i) => W ? p + (f9[i] * W[0] + r9[i] * W[1]) * y : p), ct = Math.cos(tw), st = Math.sin(tw), f1 = W ? f9.map((p, i) => p * ct + r9[i] * st) : f9, r1 = W ? r9.map((p, i) => p * ct - f9[i] * st) : r9, s = cl(v * 2.4, 0, 1), f = nrm([lerp(f0[0], f1[0], s), lerp(f0[1], f1[1], s), lerp(f0[2], f1[2], s)]), r = nrm([lerp(r0[0], r1[0], s), lerp(r0[1], r1[1], s), lerp(r0[2], r1[2], s)]), e = o + l * 24; for (let i = 0; i < 3; i++) { D[e + i] = c[i]; D[e + 4 + i] = f[i]; D[e + 8 + i] = r[i]; }
      for (let w = 0; w < WAYS; w++) { const x = COS[w], z = SIN[w]; let m = 0; for (const p of pts) { if (p[1] < c[1] - 5) continue; const dx = p[0] - c[0], dz = p[2] - c[2], h = (dx * f1[0] + dz * f1[2]) * x + (dx * r1[0] + dz * r1[2]) * z + p[3]; if (h > m) m = h; } D[e + 12 + w] = m; } } }
  // which of them, and what light each stands in (lit: where he is -> [r, g, b, how bright])
  // (eye: where they are seen from, in the round: whoever is further off than FAR has the light body. small: they all have, being small in the picture; 2: so have the ones there
  // is one of each of, whose whole ones go on being drawn further off)
  put(list, lit, eye, small) { let more = 0; const up = this.folk.make(30); this.folk.clear(); const n = Array(SETS).fill(0), one = (k, e, v) => { const s = this.set(k), i = n[k]; if (i >= s.most) return; n[k]++; const o = e.who, W = wears(o), A = s.A, on = o.mask && !(o.id === 'mark' && S.ball && S.ball.taken) ? 1 : 0; A.iPos.setXYZW(i, e.x, e.y, e.z, e.yaw); A.iA.setXYZW(i, e.h, e.row, o.band ? e.play === 'made' ? HELD : PLAYS.strum : (o.own ? !(e.play || '').endsWith(':plays') : o.part === 'flute' && e.play !== 'flute') && o.part ? HELD : PLAYS[o.part] || 0, on + W.of * 2); A.iL.setXYZW(i, ...v); A.iC.setXYZ(i, ...L(W.col)); A.iH.setXYZ(i, ...L(W.hair)); A.iM.setXYZ(i, ...L(W.mask)); A.iS.setXYZ(i, ...L(W.skin)); A.iW.setXYZ(i, ...L(W.vest)); A.iT.setXYZ(i, ...L(W.trim)); };
    for (const e of list) { const o = e.who, w = o.r === 'w' ? 1 : 0, f = wears(o).f; if (f > 39) { if (up) more += this.folk.put(f - 40, small || eye && Math.hypot(e.x - eye.x, e.z - eye.z) > FAR, e, o.mask ? 1 : 0, lit(e)); continue; } const Z = f > 19 && f < 30, O = f > 2 && !Z, far = (O ? small > 1 : small) || eye && Math.hypot(e.x - eye.x, e.z - eye.z) > (O ? FARONE : FAR), v = lit(e); one(Z ? SET2 + (f - 20 + w * GENTS.length) * 2 + (far ? 1 : 0) : O ? 14 + (f > 29 ? GROOVE + f - 30 + (w ? BANDMEN.length : 0) : f - 3 + (w ? MEN.length : 0)) * 2 + (far ? 1 : 0) : (far ? 6 : 0) + w * 3 + f, e, v); if (PLAYS[o.part] && !o.own && !o.band) one(12 + w, e, v); }
    let all = more; this.sheer = 0; this.sets.forEach((s, k) => { if (s && s.veil && n[k]) this.sheer = 1; if (k < 12 || k > 13) all += n[k]; if (!s) return; s.g.instanceCount = n[k]; s.q.visible = n[k] > 0; if (n[k]) for (const a in s.A) s.A[a].needsUpdate = true; }); return all; }
  // where each of them stands, for the dark under him
  spots(sc) { return sc.list.map(e => { const q = sc.rows[e.row], c = Math.cos(e.yaw), s = Math.sin(e.yaw), x = q.P[0] * e.h, z = q.P[2] * e.h; return [e.x + x * c - z * s, e.y, e.z + x * s + z * c, e.who.r === 'w' ? 34 : 27]; }); }
  free() { facesGone(); SWAYS.clear(); this.folk.free(); for (const s of this.sets) if (s) s.g.dispose(); this.tex.dispose(); this.m.dispose(); this.two.dispose(); this.one.dispose(); this.veil.dispose(); for (const m of [...this.own, ...this.boards[1], ...this.boards[2], ...this.boards[3], ...this.band]) m.dispose(); if (DR) { DR.free(); DR = null; } dropPictures(); dropPictures2(); drop(); dropAtlas2(); dropCloths(); dropCloths2(); dropCloths3(); dropCloths4(); dropCloths5(); dropCloths6(); dropCloths7(); dropCloths8(); dropCloths9(); dropCloths10(); } }
const COS = Array.from({ length: WAYS }, (_, i) => Math.cos(i / WAYS * TAU)), SIN = Array.from({ length: WAYS }, (_, i) => Math.sin(i / WAYS * TAU)); void add;
let one = null; export const crowd = () => one || (one = new Crowd()); export const release = () => { if (one) { one.free(); one = null; } };
// ---------- on the page ----------
// A run of them in the side-on picture: list, some of sc's, set down on c in the world's own units. False if it cannot be
const CAM = new THREE.OrthographicCamera(-1, 1, 1, -1, -900, 900); void CAM; export const stat = { ms: 0, n: 0, calls: 0 }; let rowsOf = null;
export function page(c, list, sc) { const t0 = performance.now(), W = crowd(), ink = inkOf(), m = c.getTransform(), k = Math.hypot(m.a, m.b) || 1; if (rowsOf !== sc) { rowsOf = sc; W.bones(sc.rows); stat.calls = 0; }
  const vx0 = -m.e / m.a - 4, vx1 = (c.canvas.width - m.e) / m.a + 4; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 0; for (const e of list) { const q = sc.rows[e.row], X = e.x + (q.P[0] * Math.cos(e.yaw) - q.P[2] * Math.sin(e.yaw)) * e.h - PSX * e.z, Y = e.y - PSY * e.z; const wd = e.who.train || e.who.trail ? 100 : 66; x0 = Math.min(x0, X - wd); x1 = Math.max(x1, X + wd); y0 = Math.min(y0, Y - 16); y1 = Math.max(y1, Y + 196 * e.h); z0 += e.z; } x0 = Math.max(x0, vx0); x1 = Math.min(x1, vx1); if (x1 <= x0) return true; z0 /= list.length;
  const u = Math.min(k, (MAXW - 1) / (x1 - x0), (MAXH - 1) / (y1 - y0)), pw = Math.ceil((x1 - x0) * u), ph = Math.ceil((y1 - y0) * u), U = W.u, red = S.ball ? S.ball.lookK : 0, dim = S.ball && S.ball.look === 'dim', Lk = kaelLight({ p: [{ x: (x0 + x1) / 2, y: GB - 80 }], dep: 100, facing: 1, station: (x0 + x1) / 2 });
  U.page.value.set(PSX, PSY, TILT, 1); U.zAt.value = z0; U.zR.value = 420; U.haze.value.set(0, 0, 0, 0); W.put(list, () => red > 0 ? [lerp(1, 1.35, red), lerp(1, .26, red), lerp(1, .32, red), 1] : dim ? [.62, .66, .80, 1] : [1, 1, 1, 1], null, u < SMALLONE ? 2 : u < SMALL ? 1 : 0); ink.size(pw, ph); const g = ink.u.gapK.value, f = ink.u.farK.value; ink.u.gapK.value = 150 / 420; ink.u.farK.value = 0; ink.u.veil.value = W.sheer ? 1 : 0;
  try { const near = ink.cam.near, far = ink.cam.far; ink.cam.near = -900; ink.cam.far = 900; ink.draw(W.scene, [x0, x0 + pw / u, y0, y0 + ph / u], u, { key: L(Lk.col || '#ffe2b0').map(v => Math.sqrt(v)), dir: [.55, .835], L: [.40, .52, .755], k: .9 }); ink.cam.near = near; ink.cam.far = far; } finally { ink.u.gapK.value = g; ink.u.farK.value = f; ink.u.veil.value = 0; }
  c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'low'; ink.put(c, x0, GB - y0 - ph / u, pw / u, ph / u); c.restore(); stat.calls++; stat.n = list.length; stat.ms += (performance.now() - t0 - stat.ms) * .05; return true; }
