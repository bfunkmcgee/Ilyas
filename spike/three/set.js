// The set the fall is filmed on (film.js): the house's tower with the city under it and the Pit's mouth at its foot, in the round, so
// a camera can stand over him, under him or beside him. The tower wears the fall's own painted windows (envx/env_fall.js, kit): a run of
// ten floors as a picture with every light out, the same run with every light on, and which window is which is chosen here, so floors can
// be lit and put out. The world is the game's units, y up; the tower's face is the plane z = 0, and he falls in front of it. Drawing only.
import * as THREE from 'three';
import { MAXW, MAXH } from './ink.js';
import { HV, HF, BEDF, RAD, shacks } from './pit.js';
import { SOLID, GLSL, layer, uniforms, Photo, picture } from './photo.js';
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2;
export const HOLE = 1500, DEPTH = 4300, EDGE = 175;      // the Pit's mouth across and its depth; the tower's corner, from where he falls
export const HEAD = `precision highp float;precision highp int;
float h1(float n){return fract(sin(n*91.345+3.1)*47453.5453);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.28+vn(p*4.3+19.)*.17;}
`;
export const VW = `precision highp float;in vec3 position;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;out vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
export const SCREEN = `precision highp float;in vec3 position;out vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
// ---------- the tower ----------
// ph: how far down the face y = 0 is; roof: where the roof is; blur: how far the face goes by while the lens is open; outAt: floors past it
// are dark, but from lit.x to lit.y every light is on (hotK: the newest of them brightest); gone: how much of it the sand has taken
const TOWER = HEAD + `in vec3 vP;out vec4 o;uniform sampler2D tD,tL;uniform float ph,roof,blur,side,fogK,gain,seed;uniform vec3 fog,eye;uniform vec2 lit;uniform float outAt,foot,gone,hotK;uniform vec4 sweep;
vec3 face(vec2 q,float fw){float i=floor(q.y/100.),j=floor(q.x/58.);vec2 uv=vec2(q.x/464.,-q.y/1000.);
 float r=h2(vec2(i+seed,j)),on=step(.60,r);on=mix(on,.40,smoothstep(.3,.9,fw));float hot=0.;
 if(i>outAt)on=0.;if(i>=lit.x&&i<=lit.y){on=1.;hot=exp(-(lit.y-i)*.16)*hotK;}
 vec3 a=texture(tD,uv).rgb,b=texture(tL,uv).rgb;vec3 c=mix(a,b,on);float l=max(0.,dot(b-a,vec3(.4)));return c*(1.+on*gain*l)+b*l*hot*1.5;}
void main(){if(vP.y>roof||vP.y<foot)discard;float gn=gone*1.5-.9*fb(vP.xy*.010+vP.z*.01)-.0004*abs(vP.y);if(gn>0.)discard;vec2 q=vec2(side>.5?-vP.z+31.:vP.x+232.,ph-vP.y);float fw=fwidth(q.y/100.)+fwidth(q.x/58.)*.5;
 vec3 c=vec3(0.);int N=blur<3.?1:5;for(int k=0;k<N;k++)c+=face(q+vec2(0.,N<2?0.:(float(k)*.25-.5)*blur),fw);c/=float(N);
 if(side>.5)c*=.62;
 // the gold of the corner, and the coping
 float e=side>.5?-vP.z:${EDGE.toFixed(1)}-vP.x;c=mix(c,vec3(1.,.80,.44),smoothstep(7.,4.,e));c=mix(c,vec3(1.,.82,.47),smoothstep(13.,10.,roof-vP.y));
 // a lamp's sweep going by (y, how wide, how strong): the light of a setback, of the sign
 c+=vec3(.42,.72,.70)*sweep.z*exp(-pow((vP.y-sweep.x)/sweep.y,2.))*.35;
 float d=length(vP-eye);c=mix(fog,c,exp(-d*fogK));if(gone>.001)c=mix(c,vec3(1.,.82,.50),smoothstep(-.16,0.,gn));o=vec4(c,1.);}`;
// ---------- the city, from above ----------
const CITY = HEAD + `in vec3 vP;out vec4 o;uniform sampler2D topP;uniform float topOn;uniform float R,T,fogK,dim;uniform vec3 fog,eye;uniform vec2 hc;
float road(float d,float w,float fw){return exp(-max(0.,d-w)/(9.+fw*.6));}
void main(){vec2 c=vP.xz-hc;float a=atan(c.y,c.x),r=length(c),e=R*(1.+.045*sin(a*5.+1.)+.03*sin(a*13.)+.05*(vn(vec2(a*7.+20.,3.))-.5));if(r<e)discard;
 vec2 p=vP.xz+vec2(110.,60.);float w=.21;vec2 g=vec2(p.x*cos(w)-p.y*sin(w),p.x*sin(w)+p.y*cos(w));float fw=length(vP-eye)*.0016;
 vec2 C=vec2(430.,330.),id=floor(g/C),f=fract(g/C)*C;vec2 d=min(f,C-f);vec2 ln=floor(g/C+.5);
 float av=step(.5,mod(ln.x,3.)==0.?1.:0.),bv=step(.5,mod(ln.y,4.)==0.?1.:0.);
 float n=fb(g*.00085),lively=smoothstep(.34,.70,n);vec3 blk=mix(vec3(.030,.032,.066),vec3(.085,.066,.115),n);
 // the lots of a block: roofs a little lighter or darker, their edges caught by the street, some with a yard of lamps
 vec2 lot=floor(g/vec2(107.5,82.5)),lf=abs(fract(g/vec2(107.5,82.5))-.5);float rh=h2(lot);blk*=.50+1.25*rh;blk+=vec3(.075,.052,.040)*smoothstep(.40,.44,max(lf.x,lf.y))*step(max(lf.x,lf.y),.47);
 blk+=mix(vec3(.95,.60,.28),vec3(.45,.95,.90),step(.985,rh))*step(.90,rh)*smoothstep(.17,.05,length(lf))*.7*lively*(1.-smoothstep(.2,.7,fw*.02));
 // the streets: the small ones lit here and dark there, the avenues all along
 vec2 sg=floor(vec2(g.y/330.,g.x/430.));float k1=h2(vec2(ln.x*1.7,sg.x)),k2=h2(vec2(ln.y*2.3+9.,sg.y)),m1=mix(.05+.80*lively*k1*k1,.75+.5*k1,av),m2=mix(.04+.75*lively*k2*k2,.70+.45*k2,bv);
 float s1=road(d.x,mix(4.,13.,av),fw)*m1,s2=road(d.y,mix(4.,13.,bv),fw)*m2;
 vec3 lamp=mix(vec3(1.,.52,.18),vec3(1.,.80,.50),max(av,bv)*.7);
 // the ways out from the Pit, and the road round it
 float sp=abs(fract(a*9./6.2832+.13)-.5)*6.2832/9.*r;sp=(.5*6.2832/9.*r)-sp;float ry=road(sp,11.,fw)*exp(-(r-e)/5200.),rg=road(abs(r-e*1.0-330.),12.,fw)+.7*road(abs(r-e-1250.),9.,fw);
 // the lit windows of what stands in the lots, as so many grains of light
 vec2 wg=floor(g/15.);blk+=mix(vec3(1.,.66,.34),vec3(.62,.86,1.),step(.86,h2(wg+3.)))*step(.80-.14*lively,h2(wg))*(.10+.42*lively)*step(10.,min(d.x,d.y))*mix(1.,.45,smoothstep(3.,12.,fw))*(1.-smoothstep(14.,34.,fw)*.7);
 blk+=vec3(.12,.070,.040)*lively*lively*(.6+.6*n);vec3 col=blk+lamp*(s1+s2)*.50+vec3(1.,.70,.36)*(ry*.50+rg*.34)+lamp*.13*(exp(-d.x/60.)*m1+exp(-d.y/60.)*m2)+vec3(1.,.62,.30)*.10*(exp(-sp/90.)*exp(-(r-e)/4200.)+exp(-abs(r-e-330.)/110.));
 // lamps along them, and what drives on them
 col+=lamp*.9*smoothstep(.12,.0,abs(fract(g.y/46.)-.5))*smoothstep(4.,0.,abs(d.x-mix(5.,12.,av)))*(1.-smoothstep(2.,9.,fw));
 if(fw<12.){float lane=step(f.x,C.x*.5)*2.-1.,k=ln.x*7.3+lane;float y=g.y/120.+lane*T*(.8+.5*h1(k));col+=mix(vec3(1.,.16,.08),vec3(1.,.96,.84),step(0.,lane))*step(.55,h1(floor(y)+k*3.1))*smoothstep(.14,.0,abs(fract(y)-.5))*smoothstep(5.,1.,abs(d.x-6.))*1.4*(1.-smoothstep(3.,12.,fw));}
 // (the same town as a photograph from above: its blocks and its small streets, larger and turned where it would be seen to come again; the ways out from the
 // Pit and what drives are still these)
 if(topOn>.5){vec2 q=g/2300.;vec3 p1=texture(topP,q).rgb,p2=texture(topP,vec2(-q.y,q.x)*.77+vec2(.31,.17)).rgb;float m=smoothstep(.42,.58,vn(g*.00033+9.));vec3 ph=mix(p1,p2,m);float L=dot(ph,vec3(.35,.5,.15));ph=ph*(.62+.55*smoothstep(.25,.75,n))+vec3(1.,.74,.44)*pow(L,2.2)*1.3;
  col=ph*.92+vec3(1.,.70,.36)*(ry*.42+rg*.30)+lamp*.10*(s1*av+s2*bv)+vec3(1.,.62,.30)*.06*exp(-sp/90.)*exp(-(r-e)/4200.);
  if(fw<14.){float lane=step(f.x,C.x*.5)*2.-1.,k=ln.x*7.3+lane;float y=g.y/120.+lane*T*(.8+.5*h1(k));col+=mix(vec3(1.,.16,.08),vec3(1.,.96,.84),step(0.,lane))*step(.55,h1(floor(y)+k*3.1))*smoothstep(.14,.0,abs(fract(y)-.5))*smoothstep(5.,1.,abs(d.x-6.))*1.2*av*(1.-smoothstep(3.,14.,fw));}}
 // the rim: the last streets run out in heaps, with lamps hung along the drop
 float z=(r-e)/170.;if(z<1.){vec3 j=mix(vec3(.030,.022,.030),vec3(.13,.085,.075),vn(vec2(a*160.,z*7.)));j+=vec3(1.,.62,.28)*step(.93,h2(floor(vec2(a*110.,z*5.))))*1.1;col=mix(j,col,smoothstep(.25,1.,z+.25*vn(c*.02)));col+=vec3(1.,.66,.34)*exp(-pow((z-.03)*16.,2.))*.35;}
 col*=dim;float q=length(vP-eye);col=mix(fog,col,exp(-q*fogK));o=vec4(col,1.);}`;
// the blocks that stand up out of it
const BV = `precision highp float;in vec3 position,normal;in vec4 at;in vec3 size;uniform mat4 viewMatrix,projectionMatrix;uniform float ground;out vec3 vP,vL,vS;flat out vec3 vN;flat out float vR;
void main(){float w=-.21;vec3 p=position*size;p.y+=size.y*.5;vec2 q=vec2(p.x*cos(w)-p.z*sin(w),p.x*sin(w)+p.z*cos(w));vL=position*size;vS=size;vN=normal;vR=at.w;vP=vec3(q.x+at.x,p.y+ground,q.y+at.z);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
const BF = HEAD + `in vec3 vP,vL,vS;flat in vec3 vN;flat in float vR;out vec4 o;uniform float fogK,dim,T,topOn;uniform sampler2D topP,tD,tL;uniform vec3 fog,eye;
void main(){vec3 c;float d=length(vP-eye);if(topOn>.5){if(vN.y>.5){vec2 e=vS.xz*.5-abs(vL.xz);float m=min(e.x,e.y);c=vec3(.040,.046,.054)*(.6+.8*vR)*(.7+.6*fb(vL.xz*.05+vR*40.));c=mix(vec3(.16,.15,.14),c,smoothstep(1.5,4.+d*.0010,m));vec2 q=abs(vL.xz-vS.xz*(vR-.5)*.4)-vec2(9.,7.)*(1.+vR);if(max(q.x,q.y)<0.)c=vec3(.085,.088,.092)*(.7+.5*vR);if(vR>.8)c+=vec3(1.,.14,.08)*smoothstep(9.,2.,length(vL.xz))*(.4+.6*step(.5,fract(T*.8+vR*9.)));}
  else{vec2 q=vec2(abs(vN.x)>.5?vL.z:vL.x,vL.y)+vR*300.,k=floor(q/vec2(58.,50.));float on=step(.52,h2(k+vR*97.));vec2 uv=vec2(q.x/464.,q.y/500.);vec3 a=texture(tD,uv).rgb,b=texture(tL,uv).rgb;c=mix(a,b,mix(on,.4,smoothstep(.2,1.4,d*.0009)))*1.5;c+=vec3(.40,.24,.11)*exp(-(vL.y+vS.y*.5)/60.)*.5;}}
 else if(vN.y>.5){vec2 e=vS.xz*.5-abs(vL.xz);float m=min(e.x,e.y);c=mix(vec3(.080,.080,.145),vec3(.150,.122,.180),vR);c=mix(vec3(.62,.44,.27),c,smoothstep(2.,5.+d*.0012,m));c=mix(c,c*.6,step(length(vL.xz-vS.xz*(vR-.5)*.4),min(vS.x,vS.z)*.16));if(vR>.8)c+=vec3(1.,.14,.08)*smoothstep(9.,2.,length(vL.xz))*(.4+.6*step(.5,fract(T*.8+vR*9.)));}
 else{vec2 q=vec2(abs(vN.x)>.5?vL.z:vL.x,vL.y),k=floor(q/vec2(17.,26.)),f=fract(q/vec2(17.,26.));float far=smoothstep(.35,1.2,d*.0018*.5);float on=step(.58,h2(k+vR*97.))*step(.2,f.x)*step(f.x,.8)*step(.3,f.y)*step(f.y,.8);on=mix(on,.12,far);
  c=vec3(.040,.036,.070)+mix(vec3(1.,.66,.32),vec3(.50,.95,.92),step(.93,h2(k.yx+vR*31.)))*on*.85;c+=vec3(.55,.30,.12)*exp(-(vL.y+vS.y*.5)/60.)*.55;}
 c*=dim;c=mix(fog,c,exp(-d*fogK));o=vec4(c,1.);}`;
// ---------- the Pit, from its mouth to its floor ----------
const PIT = HEAD + `in vec3 vP;out vec4 o;uniform sampler2D pitP;uniform float pitOn;uniform float ground,T,fogK,glow;uniform vec3 eye;uniform vec2 hc;
void main(){float k=ground-vP.y,a=atan(vP.z-hc.y,vP.x-hc.x);float rag=60.+150.*vn(vec2(a*9.+30.,2.))+70.*vn(vec2(a*41.,5.));if(k<rag)discard;float u=clamp(k/${DEPTH.toFixed(1)},0.,1.);
 vec2 q=vec2(a*${HOLE.toFixed(1)}/64.,k/84.),i=floor(q),f=fract(q);float n=vn(vec2(q.x*1.7,q.y*2.3)),r=h2(i);
 vec3 c=mix(vec3(.085,.070,.090),vec3(.030,.022,.036),n);c*=mix(1.,.34,u);c=mix(c,c*1.9+vec3(.02,.014,.012),step(.90,f.y)*step(.2,r));c*=mix(.5,1.,smoothstep(0.,.2,f.y));
 if(pitOn>.5){vec3 p=texture(pitP,vec2(a*${HOLE.toFixed(1)}/1150.,-k/860.)).rgb;c=p*mix(1.15,.42,u)*(.6+.8*n);}
 vec3 L=r>.965?vec3(1.,.30,.85):r>.93?vec3(.45,.98,.92):vec3(1.,.70,.36);vec2 b=abs(f-vec2(.35+.3*h2(i+9.),.45));
 float d=length(vP-eye),far=smoothstep(900.,3200.,d);c+=L*step(pitOn>.5?.90:.66,r)*mix(step(b.x,.11)*step(b.y,.17),.085,far)*(.95-.35*u)*(.85+.15*sin(T*3.+r*90.));
 c+=vec3(1.,.66,.32)*(exp(-(k-rag)/9.)*.5+step(k-rag,26.)*step(.80,h1(floor(a*70.)))*1.1);c+=vec3(1.,.42,.14)*pow(u,3.5)*.30*glow;c=mix(pitOn>.5?vec3(.018,.021,.026):vec3(.020,.017,.032),c,exp(-d*fogK));o=vec4(c,1.);}`;
const FLOOR = HEAD + `in vec3 vP;out vec4 o;uniform vec2 hc;uniform float T,glow;void main(){vec2 c=vP.xz-hc;float r=length(c)/${HOLE.toFixed(1)};vec3 k=vec3(.016,.012,.020)+vec3(1.,.46,.16)*(exp(-r*r*16.)*.42+.05*vn(c*.012))*glow;k+=vec3(1.,.7,.36)*step(.972,h2(floor(c/42.)))*.8*glow*step(r,.86);o=vec4(k,1.);}`;
// ---------- the sky ----------
// a photograph of such a night, by the way it is looked at: along the horizon as it was taken, overhead laid flat, the one going into the other
export const NIGHT = `uniform sampler2D skyP;uniform float skyOn;
vec3 nightAt(vec3 d){float e=d.y;vec2 ua=vec2(atan(d.z,d.x)/2.4+.2,clamp(.03+.97*asin(clamp(e,0.,1.))/1.15,.01,.99)),ub=d.xz/(abs(e)+.34)*.42+vec2(.5,.62);vec3 c=mix(texture(skyP,ua).rgb,texture(skyP,ub).rgb,smoothstep(.30,.62,e))*1.05;c/=1.+max(dot(c,vec3(.35,.5,.15))-.26,0.)*2.4;c=mix(c,vec3(.098,.112,.112),smoothstep(.20,-.03,e)*.92);return c+vec3(.090,.062,.036)*exp(-abs(e+.03)*13.);}   // (low down it is the town's own haze, lit from under)
`;
const SKY = HEAD + NIGHT + `in vec2 u;out vec4 o;uniform mat4 inv;uniform float T,stars,lift;uniform vec3 moon;
void main(){vec4 q=inv*vec4(u*2.-1.,1.,1.);vec3 d=normalize(q.xyz/q.w);float e=d.y;vec3 c=mix(vec3(.215,.135,.170),vec3(.070,.075,.150),smoothstep(-.02,.30,e));c=mix(c,vec3(.022,.028,.070),smoothstep(.25,.85,e));
 vec2 p=d.xz/(abs(e)+.16);float n=fb(p*1.35+vec2(T*.012,3.)),m=fb(p*3.1+11.);float w=smoothstep(.46,.74,n*.72+m*.28);
 vec2 s=floor(p*52.),f=fract(p*52.)-.5;float h=h2(s);c+=vec3(.85,.92,1.)*step(.955,h)*smoothstep(.16,.02,length(f-(vec2(h1(h*7.),h1(h*13.))-.5)*.6))*(1.-w)*smoothstep(.12,.5,e)*stars*(.4+.6*h1(h*99.));
 vec3 cl=mix(vec3(.105,.095,.170),vec3(.330,.200,.205),smoothstep(.75,.15,e)*.8+.2*m);c=mix(c,cl,w*.72);
 if(skyOn>.5){vec3 ph=nightAt(d);c=ph+vec3(.75,.88,.95)*step(.965,h)*smoothstep(.16,.02,length(f-(vec2(h1(h*7.),h1(h*13.))-.5)*.6))*smoothstep(.16,.06,dot(ph,vec3(.35,.5,.15)))*smoothstep(.12,.5,e)*stars*(.3+.7*h1(h*99.));}
 float z=dot(d,normalize(moon));c+=vec3(.62,.70,.95)*(pow(max(0.,z),320.)*.55+pow(max(0.,z),24.)*.10);c=mix(c,vec3(.93,.95,1.),smoothstep(.99930,.99945,z));o=vec4(c+(skyOn>.5?vec3(.085,.105,.120):vec3(.13,.105,.17))*lift,1.);}`;
// ---------- what he lies on: the desert's sand, the Sump's hay ----------
// k: how much of it is there (it comes on a front, as sand blows in); shadow: the light's picture of him (sm, smM)
const GROUND = HEAD + `in vec3 vP;out vec4 o;uniform sampler2D map,sm;uniform mat4 smM;uniform float k,size,T,hay,edge;uniform vec3 lamp,shade;uniform vec2 mid;uniform vec4 wire;
float sh(vec2 p){if(min(p.x,p.y)<.02||max(p.x,p.y)>.98)return 0.;float s=0.;for(int i=0;i<8;i++){float a=float(i)*.785;s+=texture(sm,p+vec2(cos(a),sin(a))*(i%2==0?.004:.009)).r;}return s/8.;}
void main(){vec2 p=vP.xz-mid;float r=length(p),n=fb(p*.012+vec2(0.,T*.05)),q=k*1.5-.25*r/edge-.55*n;if(q<=0.)discard;
 vec3 c=texture(map,p/size).rgb;float big=fb(p*.0042+5.);c*=.86+.30*big;
 vec4 s=smM*vec4(vP,1.);float sd=sh(s.xy*.5+.5);
 // the wire's own shadow over the sand: a strand, its barbs, and a post
 if(wire.w>.001){vec2 wd=normalize(wire.xy);float al=dot(p,wd),ac=dot(p,vec2(-wd.y,wd.x))-wire.z;for(int i=0;i<3;i++){float y=ac-float(i)*46.-sin(al*.012+float(i))*3.;sd=max(sd,smoothstep(1.7,.7,abs(y))*wire.w);vec2 b=vec2(mod(al+float(i)*19.,58.)-29.,y);sd=max(sd,smoothstep(1.3,.5,min(abs(b.x-b.y),abs(b.x+b.y)))*step(length(b),6.5)*wire.w);}
  sd=max(sd,smoothstep(7.5,5.5,abs(al+150.))*step(-40.,ac)*wire.w);}
 c=mix(c,c*shade,sd);c*=lamp;
 c*=mix(1.,.40,smoothstep(edge*.45,edge*1.15,r)*hay);
 c=mix(c*1.5+vec3(.25,.16,.05),c,smoothstep(0.,.16,q));o=vec4(c,1.);}`;
// ---------- the wind of it: streaks going up past him ----------
const AV = `precision highp float;in vec3 position;in vec4 at;uniform mat4 viewMatrix,projectionMatrix;uniform vec3 eye,mid;uniform float go,len,wide,run;out float vA;
void main(){float y=mod(at.z*run+go*(.8+.4*at.w),run)-run*.5;vec3 p=mid+vec3(at.x,y+(position.y-.5)*len*(.5+at.w),at.y);vec3 s=normalize(cross(vec3(0.,1.,0.),p-eye)+1e-5);float d=length(p-eye);p+=s*position.x*wide*(.5+at.w);
 vA=(1.-pow(abs(y)/(run*.5),2.))*(1.-abs(position.y-.5)*1.7)*smoothstep(14.,60.,d)*smoothstep(1400.,300.,d);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const AF = `precision highp float;in float vA;uniform vec4 col;out vec4 o;void main(){o=vec4(col.rgb*col.a*max(0.,vA),0.);}`;
// ---------- the house's sign ----------
const SIGN = HEAD + `in vec3 vP;out vec4 o;uniform vec3 eye;uniform float fogK,cx,stone;uniform vec3 fog;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));float f=abs(n.z);float x=fract((vP.x-cx)/90.);vec3 c=f>.6?mix(vec3(1.,.70,.30),vec3(1.,.93,.70),.5+.5*sin((vP.x-cx)*.05+1.2)):mix(vec3(.52,.32,.11),vec3(.105,.095,.135)+.05*vn(vP.xz*.4),stone);c*=.9+.12*vn(vP.xy*.05);o=vec4(mix(fog,c,exp(-length(vP-eye)*fogK)),1.);}`;
// ---------- the roof he went off: wet slabs, the lamps let into its edge, and what he left on it ----------
const ROOF = HEAD + GLSL + `in vec3 vP;out vec4 o;uniform vec3 eye;void main(){vec2 p=vP.xz,s=vec2(64.,34.),i=vec2(0.,floor(p.y/s.y));p.x+=mod(i.y,2.)*32.;i.x=floor(p.x/s.x);vec2 f=abs(fract(p/s)-.5)*s;float n=fb(vP.xz*.03),r=h2(i);
 vec3 c=mix(vec3(.075,.085,.135),vec3(.125,.135,.205),r*.6+n*.5);float j=min(s.x*.5-f.x,s.y*.5-f.y);c*=smoothstep(0.,1.2,j)*.65+.35;c+=vec3(.10,.10,.16)*smoothstep(.55,.8,n);
 if(phOn>.5)c=vec3(.082,.094,.108)*PH(vP.xz/300.,${layer(SOLID, 'deck')})*(.6+.8*n);float g=exp(-abs(vP.z+9.)/1.1);c=mix(c,vec3(.86,.62,.28),g*.85);vec2 l=vec2(abs(fract(vP.x/46.)-.5)*46.,vP.z+9.);c+=vec3(.75,.95,1.)*exp(-dot(l,l)/5.)*1.2;c+=vec3(.20,.26,.34)*exp(-dot(l,l)/190.);
 // his blood, run and trodden, to the edge
 vec2 q=vec2(vP.x-6.,vP.z);float b=0.;for(int k=0;k<9;k++){float h=float(k);vec2 e=q-vec2((h1(h*3.)-.5)*22.,-h1(h*5.)*46.-1.);e.y*=.62;float a=atan(e.y,e.x);b=max(b,smoothstep(.9,.0,length(e)-(.35+1.5*h1(h*7.)*h1(h*7.))*(1.+.22*sin(a*3.+h)+.14*sin(a*7.+h*2.))));}c=mix(c,vec3(.36,.028,.052),b*.92);o=vec4(c,1.);}`;
// ---------- the lens ----------
// zoom: how the picture runs out from where he is falling to; edge: the dark round it; grade: a colour over it; white: a flash
export const LENS = `precision highp float;in vec2 u;out vec4 o;uniform sampler2D A;uniform vec2 part,c;uniform float zoom,edge,white,asp;uniform vec3 grade,flash;
void main(){vec3 s=vec3(0.);vec2 d=(u-c)*zoom;float w=0.;int N=zoom<.004?1:7;for(int i=0;i<N;i++){float t=float(i)/6.;float g=1.-t*.5;s+=texture(A,clamp(u-d*t,.002,.998)*part).rgb*g;w+=g;}s/=w;
 vec2 q=(u-.5)*vec2(asp,1.)/max(asp,1.);s*=1.-edge*smoothstep(.22,.78,length(q));s*=grade;s/=1.+max(s-.72,0.)*.62;s=mix(s,flash,white);o=vec4(s,1.);}`;

export const raw = (vertexShader, fragmentShader, uniforms, o = {}) => new THREE.RawShaderMaterial(Object.assign({ glslVersion: THREE.GLSL3, vertexShader, fragmentShader, uniforms }, o));
const lerpN = (a, b, t) => a + (b - a) * t;
const cvs = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// the gilt scaffold that holds the house up, standing off its back: standards, ledgers and braces, gone by in a blur with the floors
const SCAF = HEAD + `in vec3 vP;out vec4 o;uniform float ph,roof,foot,blur,fogK,gone;uniform vec3 fog,eye;
vec2 lat(vec2 q){float x=q.x/116.,y=q.y/100.,fx=abs(fract(x)-.5)*116.,fy=abs(fract(y)-.5)*100.,s=mod(floor(x)+floor(y),2.);float v=smoothstep(4.2,2.8,58.-fx),h=smoothstep(3.4,2.2,50.-fy),u=s<.5?fract(x):1.-fract(x);float d=smoothstep(2.9,1.7,abs(fract(y)-u)*75.);float a=max(max(v,h),d);return vec2(a,v>.5?1.-.55*smoothstep(-3.,3.,(fract(x+.5)-.5)*116.):.62);}
void main(){if(vP.y>roof-26.||vP.y<foot)discard;vec2 q=vec2(vP.x+18.,ph-vP.y),r=vec2(0.);int N=blur<3.?1:7;for(int k=0;k<N;k++)r+=lat(q+vec2(0.,N<2?0.:(float(k)/6.-.5)*blur));r/=float(N);float d=length(vP-eye);o=vec4(mix(fog,mix(vec3(.20,.13,.05),vec3(.86,.62,.28),r.y),exp(-d*fogK)),r.x*(1.-smoothstep(.0,.35,gone)));}`;
const pic = (c, wrap = THREE.RepeatWrapping) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = wrap; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; return t; };
const dice = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// ten floors of the face, eight bays of it, from the painter's own pieces: every light out, or every light on
function run(lit) { const K = EnvLook.S.fall.kit(), { FP, BAY, FH, SPAN } = K, sc = 1024 / 464, c = cvs(1024, 2048), g = c.getContext('2d'), sy = 2048 / 1000, r = dice(lit ? 5 : 9); g.setTransform(sc, 0, 0, sy, 0, 0);   /* global EnvLook */
  g.fillStyle = '#08080d'; g.fillRect(0, 0, 464, 1000);
  for (let i = 0; i < 10; i++) for (let j = 0; j < 8; j++) { const v = r(), L = !lit ? FP.dark : v < .84 ? FP.lit : v < .93 ? FP.cyan : FP.man; g.drawImage(L[r() * L.length | 0], j * BAY + 9, i * FH + SPAN, BAY - 18, FH - SPAN);
    if (lit) { const q = g.createLinearGradient(0, i * FH + FH - 2, 0, i * FH + FH + 34); q.addColorStop(0, 'rgba(255,190,110,.34)'); q.addColorStop(1, 'rgba(255,190,110,0)'); r.q = r.q || []; r.q.push([q, j * BAY + 6, (i * FH + FH) % 1000, BAY - 12]); } }
  for (let j = 0; j < 8; j++) { const x = j * BAY, q = g.createLinearGradient(x - 9, 0, x + 9, 0); q.addColorStop(0, '#05050a'); q.addColorStop(.5, '#1b1b25'); q.addColorStop(1, '#06060b'); g.fillStyle = q; g.fillRect(x - 9, 0, 18, 1000); if (j === 0) { g.fillStyle = q; g.save(); g.translate(464, 0); g.fillRect(-9, 0, 18, 1000); g.restore(); } if (j % 2 === 0) { g.fillStyle = '#b98a3c'; g.fillRect(x - 1.7, 0, 3.4, 1000); g.fillStyle = '#ffe3a4'; g.fillRect(x - .6, 0, 1.2, 1000); if (!j) { g.fillStyle = '#b98a3c'; g.fillRect(464 - 1.7, 0, 1.7, 1000); } } }
  for (let i = 0; i < 10; i++) { g.drawImage(FP.span, 0, 0, 464 * FP.sc, FP.span.height, 0, i * FH, 464, SPAN); if (i === 0) g.drawImage(FP.ledge, 0, 0, 464 * FP.sc, FP.ledge.height, 0, 0, 464, 16); }
  // the back of the tower: bare concrete between a few small windows, ducts and pipes down it
  { const q = dice(41), slab = (x, y, w, h) => { const k = 34 + q() * 9 | 0, G = g.createLinearGradient(x, 0, x + w, 0); G.addColorStop(0, `rgb(${k - 12},${k - 12},${k - 6})`); G.addColorStop(.5, `rgb(${k + 6},${k + 5},${k + 9})`); G.addColorStop(1, `rgb(${k - 10},${k - 10},${k - 5})`); g.fillStyle = G; g.fillRect(x, y, w, h); };
    for (let i = 0; i < 10; i++) { for (let j = 0; j < 8; j++) { const x = j * BAY, y = i * FH, win = j === 1 || j === 3 || j === 6; if (!win) slab(x, y, BAY, FH); else { slab(x, y, BAY, SPAN + 12); slab(x, y + SPAN + 12, 13, FH - SPAN - 12); slab(x + BAY - 13, y + SPAN + 12, 13, FH - SPAN - 12); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(x + 13, y + SPAN + 12, BAY - 26, 3); } }
      g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, i * FH, 464, 1.8); g.fillStyle = 'rgba(190,180,170,.10)'; g.fillRect(0, i * FH + 1.8, 464, 1.2); }
    for (let i = 0; i < 260; i++) { const x = q() * 464, y = q() * 1000, h = 20 + q() * 120; g.fillStyle = q() < .7 ? `rgba(0,0,0,${.06 + .10 * q()})` : `rgba(150,96,54,${.05 + .08 * q()})`; for (const d of [0, -1000]) g.fillRect(x, y + d, 1.5 + q() * 5, h); }
    for (const [x, w, a, b] of [[126, 30, '#0e0c0c', '#6a5a4a'], [162, 9, '#0c0a0a', '#7a4c30'], [250, 14, '#0e0c0c', '#5a5450'], [272, 8, '#0c0a0a', '#7a4c30'], [414, 34, '#100e0e', '#5e5044']]) { const G = g.createLinearGradient(x, 0, x + w, 0); G.addColorStop(0, a); G.addColorStop(.35, b); G.addColorStop(1, '#070606'); g.fillStyle = G; g.fillRect(x, 0, w, 1000); for (let y = 20; y < 1000; y += w > 20 ? 100 : 50) { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(x - 1.5, y, w + 3, 2.4); g.fillStyle = 'rgba(220,190,150,.28)'; g.fillRect(x - 1.5, y + 2.4, w + 3, 1.4); } } }
  for (const [q, x, y, w] of r.q || []) { if (![1, 3, 6].includes(Math.round((x - 6) / BAY))) continue; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,176,96,.10)'; g.fillRect(x, y, w, 22); g.restore(); void q; }
  return c; }
// the sand seen from over it: the wind's ripples, each a lip of light on a line of shade, and the glitter of the grains
function sand() { const n = 1024, c = cvs(n, n), g = c.getContext('2d'), r = dice(71); g.fillStyle = '#e2b166'; g.fillRect(0, 0, n, n); g.lineCap = 'round';
  for (let i = 0; i < 90; i++) { const x = r() * n, y = r() * n, R = 60 + r() * 170, q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, r() < .5 ? 'rgba(255,226,166,.16)' : 'rgba(178,112,52,.14)'); q.addColorStop(1, 'rgba(210,150,80,0)'); g.fillStyle = q; for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) { g.save(); g.translate(dx, dy); g.fillRect(x - R, y - R, 2 * R, 2 * R); g.restore(); } }
  const N = 34, W = (y, x) => Math.sin(x / n * TAU * 2 + y * .9) * 9 + Math.sin(x / n * TAU * 5 + y * 2.3) * 4;
  for (let i = 0; i < N; i++) { const y0 = (i + .5) * n / N; for (const [dy, col, w] of [[0, 'rgba(126,72,28,.42)', 6], [-6, 'rgba(255,240,204,.55)', 4]]) { let x = 0; const q = dice(i * 7 + 3); while (x < n) { const a = x, b = Math.min(n, x + 120 + q() * 380); g.strokeStyle = col; g.lineWidth = w * (.6 + q() * .6); for (const s of [-n, 0, n]) { g.beginPath(); for (let k = a; k <= b; k += 12) { const y = y0 + W(i % N, k) + dy + s; k === a ? g.moveTo(k, y) : g.lineTo(k, y); } g.stroke(); } x = b + 12 + q() * 60; } } }
  for (let i = 0; i < 5200; i++) { g.fillStyle = r() < .55 ? 'rgba(110,62,26,.20)' : 'rgba(255,248,226,.42)'; g.fillRect(r() * n, r() * n, 1.6 + r(), 1.6 + r()); } return c; }
// the hay from over it: straw on straw, dark in the depth of it and pale on top
function hay() { const n = 1024, c = cvs(n, n), g = c.getContext('2d'), r = dice(33); g.fillStyle = '#4a3212'; g.fillRect(0, 0, n, n); g.lineCap = 'round'; const COL = ['#6b4a1c', '#8a6226', '#ab7f34', '#c99a44', '#e2b75c', '#f6dc92'];
  for (let i = 0; i < 6400; i++) { const u = i / 6400, x = r() * n, y = r() * n, a = r() * TAU, L = 26 + r() * 74, b = (r() - .5) * 18, k = Math.min(5, (u * 5.2 + r() * 1.1) | 0); g.strokeStyle = COL[k]; g.lineWidth = 2 + r() * 2.4; for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) { if (x + dx < -90 || x + dx > n + 90 || y + dy < -90 || y + dy > n + 90) continue; g.beginPath(); g.moveTo(x + dx, y + dy); g.quadraticCurveTo(x + dx + Math.cos(a) * L * .5 - Math.sin(a) * b, y + dy + Math.sin(a) * L * .5 + Math.cos(a) * b, x + dx + Math.cos(a) * L, y + dy + Math.sin(a) * L); g.stroke(); } } return c; }

export class Set3 {
  constructor(ink) { this.ink = ink; this.left = [() => { this.tD = pic(run(false)); }, () => { this.tL = pic(run(true)); }, () => { this.sand = pic(sand()); }, () => { this.hay = pic(hay()); }, () => this.build(), () => this.prime()]; this.ready = false; }
  // everything it is made of, a piece at a time while nothing hangs on it
  warm() { if (this.ready) return true; const f = this.left.shift(); if (f) f(); if (!this.left.length) this.ready = true; return this.ready; }
  // the photographs, as they come in (envx/art_night.js; the surfaces are art_solid's): true once all there is is on the card
  dress() { if (this.dressed) return true; if (!this.ready) return false; const P = this.pho, E = EnvLook, A = E.ART && E.ART.night; if (A) { if (!E.pic || !E.pic('night')) return this.solids.step() && false; const R = { flip: true, wrap: 1, wrapT: 1 }, t = (n, o = R) => { const q = picture('night', n, o); if (q) (this.pics = this.pics || []).push(q); return q; }, mir = q => { if (q) q.wrapS = q.wrapT = THREE.MirroredRepeatWrapping; return q; };
    const face = t('face'), dark = t('dark'), top = t('top'), sky = mir(t('sky')), pit = t('pit'), hay = t('hay'), sand = t('sand'); if (face && dark) { this.tw.tL.value = face; this.tw.tD.value = dark; } if (top) { P.topP.value = top; P.topOn.value = 1; } if (sky) { P.skyP.value = sky; P.skyOn.value = 1; } if (pit) { P.pitP.value = pit; P.pitOn.value = 1; } if (hay) this.hayP = hay; if (sand) this.sandP = sand; }
    return this.dressed = this.solids.step(); }
  build() { const blank = new THREE.DataTexture(new Uint8Array([90, 90, 90, 255]), 1, 1), tx = () => ({ value: blank }), no = () => ({ value: 0 }); blank.needsUpdate = true; this.pho = { topP: tx(), topOn: no(), skyP: tx(), skyOn: no(), pitP: tx(), pitOn: no() }; const pho = this.pho;
    // (the light in the Pit for what is solid there, in a place's own terms: solid.js)
    this.u = { Lp: { value: [...Array(8)].map(() => new THREE.Vector4()) }, Lc: { value: [...Array(8)].map(() => V3()) }, amb: { value: V3(.10, .11, .13) }, sky: { value: V3(.12, .14, .17) }, fogC: { value: V3(.03, .035, .045) }, low: { value: -1e6 }, eye: { value: V3() }, fogK: { value: .0002 }, T: { value: 0 }, ...uniforms() }; this.solids = new Photo(this.u, SOLID, 'solid');
    const S = this.scene = new THREE.Scene(), fog = this.fog = { value: V3(.10, .07, .10) }, eye = this.eye = { value: V3() }, T = this.T = { value: 0 }, fogK = this.fogK = { value: .00018 }, hc = this.hc = { value: new THREE.Vector2(0, HOLE + 24) }, dim = this.dim = { value: 1 }, ground = this.ground = { value: -9000 };
    const add = (g, m, o = 0) => { const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = o; S.add(q); return q; };
    const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); this.tri = tri;
    this.sky = add(tri, raw(SCREEN, SKY, { ...pho, inv: { value: new THREE.Matrix4() }, T, stars: { value: 1 }, lift: { value: 0 }, moon: { value: V3(.5, .42, .7) } }, { depthTest: false, depthWrite: false }), -10);
    const tw = this.tw = { tD: { value: this.tD }, tL: { value: this.tL }, ph: { value: 0 }, roof: { value: 1e5 }, foot: { value: -1e5 }, blur: { value: 0 }, fogK, gain: { value: .5 }, seed: { value: 0 }, fog, eye, lit: { value: new THREE.Vector2(1, 0) }, outAt: { value: 1e9 }, sweep: { value: new THREE.Vector4(0, 1, 0, 0) }, gone: { value: 0 }, hotK: { value: 0 } };
    const quad = (w, h) => new THREE.PlaneGeometry(w, h, 1, 1); this.front = add(quad(1100, 1), raw(VW, TOWER, Object.assign({ side: { value: 0 } }, tw), { side: THREE.DoubleSide })); this.front.position.set(EDGE - 550, 0, 0);
    this.flank = add(quad(1000, 1), raw(VW, TOWER, Object.assign({ side: { value: 1 } }, tw), { side: THREE.DoubleSide })); this.flank.rotation.y = Math.PI / 2; this.flank.position.set(EDGE, 0, -500);
    this.scaf = add(quad(1100, 1), raw(VW, SCAF, tw, { side: THREE.DoubleSide, transparent: true, depthWrite: false }), 2); this.scaf.position.set(EDGE - 550, 0, 34);
    this.cop = add(new THREE.BoxGeometry(1100, 5, 7), raw(VW, SIGN, { eye, fogK, fog, cx: { value: 0 }, stone: { value: 1 } })); this.cop.position.set(EDGE - 543, -2.5, 5);
    this.top = add(quad(1100, 900), raw(VW, ROOF, { eye, ph: this.u.ph, phOn: this.u.phOn })); this.top.rotation.x = -Math.PI / 2;
    this.city = add(quad(60000, 60000), raw(VW, CITY, { ...pho, R: { value: HOLE }, T, fogK, fog, eye, hc, dim })); this.city.rotation.x = -Math.PI / 2;
    { const r = dice(17), N = 520, at = new Float32Array(N * 4), sz = new Float32Array(N * 3), w = -.21, c = Math.cos(w), s = Math.sin(w); let n = 0; for (let i = 0; i < 6000 && n < N; i++) { const bx = Math.floor((r() - .5) * 26), bz = Math.floor((r() - .5) * 34), q = r() * 4 | 0, gx = (bx + (q & 1 ? .72 : .28)) * 430, gz = (bz + (q & 2 ? .72 : .28)) * 330, x = gx * c - gz * s - 110, z = gx * s + gz * c - 60; if (Math.hypot(x, z - HOLE) < HOLE * 1.2 || x > -1150 && x < EDGE + 130 && z < 120 && z > -1150 || [...Array(n).keys()].some(k => Math.hypot(at[k * 4] - x, at[k * 4 + 2] - z) < 60)) continue;
      at.set([x, 0, z, r()], n * 4); const near = Math.exp(-Math.hypot(x, z) / 3800); sz.set([90 + r() * 70, 80 + r() * r() * (260 + 1500 * near), 70 + r() * 50], n * 3); n++; }
      const g = new THREE.InstancedBufferGeometry(), b = new THREE.BoxGeometry(1, 1, 1); g.index = b.index; g.setAttribute('position', b.getAttribute('position')); g.setAttribute('normal', b.getAttribute('normal')); g.setAttribute('at', new THREE.InstancedBufferAttribute(at, 4)); g.setAttribute('size', new THREE.InstancedBufferAttribute(sz, 3)); g.instanceCount = n; this.blocks = add(g, raw(BV, BF, { ...pho, tD: tw.tD, tL: tw.tL, ground, fogK, fog, eye, dim, T })); }
    const glow = this.glow = { value: 1 }; this.pit = add(new THREE.CylinderGeometry(HOLE * 1.02, HOLE * .74, DEPTH, 72, 1, true), raw(VW, PIT, { ...pho, ground, T, eye, hc, glow, fogK: this.pitK = { value: .00020 } }, { side: THREE.BackSide })); this.bed = add(new THREE.CircleGeometry(HOLE * .76, 48), raw(VW, FLOOR, { hc, T, glow })); this.bed.rotation.x = -Math.PI / 2;
    // (inside the Pit, for the blows on the way down it: pit.js)
    this.lampAt = { value: V3() }; this.lampC = { value: V3() }; this.shaft = add(shacks(), raw(HV, HEAD + HF, { ...pho, eye, T, dimS: dim, lampAt: this.lampAt, lampC: this.lampC })); this.behind = add(new THREE.CylinderGeometry(RAD + 92, RAD + 92, 4330, 40, 1, true), raw(VW, `precision highp float;in vec3 vP;out vec4 o;uniform vec3 eye;uniform float pitOn;void main(){float d=length(vP-eye),u=(vP.y-eye.y)/d;vec3 a=pitOn>.5?mix(mix(vec3(.050,.060,.072),vec3(.135,.160,.180),smoothstep(.05,.95,u)),vec3(.130,.078,.050),smoothstep(-.35,-1.,u)):mix(mix(vec3(.105,.090,.165),vec3(.235,.205,.345),smoothstep(.05,.95,u)),vec3(.150,.082,.062),smoothstep(-.35,-1.,u));o=vec4(mix(a,vec3(.014,.014,.018),exp(-d*.00135)),1.);}`, { ...pho, eye }, { side: THREE.BackSide })); this.behind.position.y = -2130; this.bottom = add(new THREE.CircleGeometry(440, 40), raw(VW, HEAD + BEDF, { T })); this.bottom.rotation.x = -Math.PI / 2; this.bottom.position.y = -4236;
    { const r = dice(91), N = 150, at = new Float32Array(N * 4); for (let i = 0; i < N; i++) { const a = r() * TAU, d = 24 + r() * 330; at.set([Math.cos(a) * d, Math.abs(Math.sin(a) * d) * .9 - 40, r(), r()], i * 4); } const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 0, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setAttribute('at', new THREE.InstancedBufferAttribute(at, 4)); g.instanceCount = N;
      this.air = add(g, raw(AV, AF, { eye, mid: { value: V3() }, go: { value: 0 }, len: { value: 60 }, wide: { value: .5 }, run: { value: 900 }, col: { value: new THREE.Vector4(.75, .84, 1, .2) } }, { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor }), 9); }
    { const bar = (w, h, x, y) => { const g = new THREE.BoxGeometry(w, h, 26); g.translate(x, y, 0); return g; }, m = this.signM = raw(VW, SIGN, { eye, fogK, fog, cx: { value: 0 } }); this.sign = new THREE.Group(); for (const g of [bar(92, 560, -164, 0), bar(92, 560, 164, 0), bar(240, 84, 0, 10)]) { const q = new THREE.Mesh(g, m); q.frustumCulled = false; this.sign.add(q); } S.add(this.sign); }
    this.sm = new THREE.WebGLRenderTarget(512, 512, { depthBuffer: false }); this.smCam = new THREE.OrthographicCamera(-130, 130, 130, -130, -600, 600); this.smMat = raw(`precision highp float;in vec3 position;uniform mat4 modelViewMatrix,projectionMatrix;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, `precision highp float;out vec4 o;void main(){o=vec4(1.);}`, {}, { side: THREE.DoubleSide, depthTest: false });
    this.floor = add(quad(1, 1), raw(VW, GROUND, { map: { value: this.sand }, sm: { value: this.sm.texture }, smM: { value: new THREE.Matrix4() }, k: { value: 0 }, size: { value: 260 }, T, hay: { value: 0 }, edge: { value: 400 }, lamp: { value: V3(1, 1, 1) }, shade: { value: V3(.42, .33, .36) }, mid: { value: new THREE.Vector2() }, wire: { value: new THREE.Vector4(1, 0, 0, 0) } }), 2); this.floor.rotation.x = -Math.PI / 2; this.floor.scale.set(9000, 9000, 1);
    this.rt = new THREE.WebGLRenderTarget(MAXW, MAXH, { samples: 4, depthBuffer: true, colorSpace: THREE.NoColorSpace }); this.lens = new THREE.Scene(); this.lu = { A: { value: this.rt.texture }, part: { value: new THREE.Vector2(1, 1) }, c: { value: new THREE.Vector2(.5, .5) }, zoom: { value: 0 }, edge: { value: .5 }, white: { value: 0 }, asp: { value: 1 }, grade: { value: V3(1, 1, 1) }, flash: { value: V3(1, .97, .88) } };
    const q = new THREE.Mesh(tri, raw(SCREEN, LENS, this.lu, { depthTest: false, depthWrite: false })); q.frustumCulled = false; this.lens.add(q); this.pc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); }
  // every part of it drawn once, a few pixels of it, so that no shader is built in the middle of a shot
  prime() { const c = new THREE.PerspectiveCamera(60, 1, 4, 70000); c.position.set(20, 60, 400); c.lookAt(0, -200, 60); c.updateMatrixWorld(true); this.draw(c, { D: 3000, ph: 0, roof: 40, slabs: true, sign: [0, 0], air: { len: 60, a: .1 }, floor: { y: -10, k: 1, size: 230, z: 80 }, shaft: true, lamp: [[0, 0, 0], [0, 0, 0]] }, 16, 16, 0); }
  // the light's picture of him: what lies under him is shaded by it (dir: where the light comes from; at: his middle; r: how far round him)
  shadow(scene, dir, at, r) { const c = this.smCam, R = this.ink.r; c.left = -r; c.right = r; c.top = r; c.bottom = -r; c.position.copy(at).addScaledVector(dir, 200); c.up.set(0, 0, 1); c.lookAt(at); c.updateMatrixWorld(true); c.updateProjectionMatrix(); this.floor.material.uniforms.smM.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
    scene.overrideMaterial = this.smMat; R.setRenderTarget(this.sm); R.clear(); try { R.render(scene, c); } finally { scene.overrideMaterial = null; R.setRenderTarget(null); } }
  // a picture of it: w by h of the canvas's pixels. Q: what stands and how it is lit (film.js); cam: the lens
  draw(cam, Q, w, h, now) { const { ink, tw } = this, r = ink.r, D = Q.D, G = this.floor.material.uniforms; this.T.value = now % 600; this.eye.value.copy(cam.position); this.ground.value = -D; this.dim.value = Q.dim ?? 1; this.glow.value = Q.glow ?? 1; this.fogK.value = Q.fogK ?? .00018; this.pitK.value = Q.pitK ?? .00020; { const f = Q.fog || [.115, .078, .105]; if (this.pho.topOn.value) { const l = f[0] * .35 + f[1] * .5 + f[2] * .15, w = Math.max(0, f[0] - f[2]) * .5; this.fog.value.set(lerpN(f[0], l * .86 + w, .8), lerpN(f[1], l * 1.02 + w * .5, .8), lerpN(f[2], l * 1.14, .8)); } else this.fog.value.set(...f); if (Q.mate) Q.mate.fogC.value.copy(this.fog.value); }
    // (what is solid in the Pit: the sky's light from over it, the fires' from under, and the lamp that matters)
    { const u = this.u, e = cam.position; u.eye.value.copy(e); u.fogK.value = .0004; u.T.value = now % 600; const L = [[e.x * .3, e.y + 420, 60, 1100, [.62, .74, .86]], [0, e.y - 520, 40, 1000, [.80, .44, .20]], [e.x + 90, e.y + 60, e.z + 60, 520, [.30, .33, .38]]]; if (Q.lamp && Q.lamp[1][0] + Q.lamp[1][1] + Q.lamp[1][2] > .02) L.push([...Q.lamp[0], 420, Q.lamp[1].map(v => v * 1.6)]); for (let i = 0; i < 8; i++) { const l = L[i]; if (l) { u.Lp.value[i].set(l[0], l[1], l[2], l[3]); u.Lc.value[i].set(...l[4]); } else u.Lp.value[i].w = 0; } }
    const vis = (m, v) => { m.visible = !!v; return v; }, top = Math.min(Q.roof ?? 1e5, 12000), bot = Math.max(-D, -14000), H = top - bot;
    for (const m of [this.front, this.flank, this.scaf]) if (vis(m, Q.tower !== false && H > 0)) { m.scale.y = H; m.position.y = (top + bot) / 2; }
    tw.ph.value = Q.ph % 1000 + 40000; const fl = Math.floor(Q.ph / 1000) * 10 - 400; tw.seed.value = fl % 1000; tw.roof.value = Q.roof ?? 1e5; tw.foot.value = -D; tw.blur.value = Q.blur || 0; tw.gain.value = Q.gain ?? .5; tw.lit.value.set((Q.lit ? Q.lit[0] : 1), (Q.lit ? Q.lit[1] : 0)); tw.outAt.value = Q.out ?? 1e9; tw.gone.value = Q.gone || 0; tw.hotK.value = Q.hot || 0; tw.sweep.value.set(...(Q.sweep || [0, 1, 0, 0]));
    if (vis(this.cop, Q.roof != null && Q.roof < 1e4 && Q.tower !== false)) this.cop.position.y = Q.roof - 2.5; if (vis(this.top, Q.slabs)) this.top.position.set(EDGE - 550, Q.roof - 1, -448.5);
    vis(this.city, Q.city !== false); vis(this.blocks, Q.city !== false); this.city.position.y = -D; vis(this.pit, Q.pit !== false); vis(this.bed, Q.pit !== false); { const h = this.hc.value; this.pit.position.set(h.x, -D - DEPTH / 2, h.y); this.bed.position.set(h.x, -D - DEPTH + 2, h.y); }
    vis(this.shaft, Q.shaft); vis(this.behind, Q.shaft); vis(this.bottom, Q.shaft); if (Q.shaft && Q.lamp) { this.lampAt.value.set(...Q.lamp[0]); this.lampC.value.set(...Q.lamp[1]); }
    if (vis(this.sign, Q.sign)) { this.sign.position.set(...Q.sign, 15); this.signM.uniforms.cx.value = Q.sign[0]; }
    const a = this.air.material.uniforms; if (vis(this.air, Q.air)) { if (Q.air.mid) a.mid.value.set(...Q.air.mid); else a.mid.value.set(0, Q.shaft ? cam.position.y : 0, Q.shaft ? 0 : 70); a.go.value = (Q.go || 0) % (900 * 50); a.len.value = Q.air.len; a.col.value.set(...(Q.air.col || [.75, .84, 1]), Q.air.a); a.wide.value = Q.air.w || .5; }
    if (vis(this.floor, Q.floor)) { const F = Q.floor; this.floor.position.set(0, F.y, 0); G.map.value = F.hay ? this.hayP || this.hay : this.sandP || this.sand; G.k.value = F.k; G.size.value = F.size * (F.hay && this.hayP ? .62 : 1); G.hay.value = F.hay ? 1 : 0; G.edge.value = F.edge || 420; G.lamp.value.set(...(F.lamp || [1, 1, 1])); G.shade.value.set(...(F.shade || [.42, .33, .36])); G.mid.value.set(0, F.z || 0); G.wire.value.set(...(F.wire || [1, 0, 0, 0])); }
    const sky = this.sky.material.uniforms; sky.inv.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); sky.stars.value = Q.stars ?? 1; sky.lift.value = Q.lift || 0; { const m = sky.inv.value.elements, e = cam.position; /* (the way a point of the picture looks, from the eye) */ const t = new THREE.Matrix4().makeTranslation(-e.x, -e.y, -e.z); sky.inv.value.premultiply(t); void m; }
    // the picture, then the lens
    const vp = V3(0, -1, 0).multiplyScalar(Q.vp || 1).transformDirection(cam.matrixWorldInverse), lu = this.lu, P = cam.projectionMatrix.elements, c = lu.c.value; if (vp.z > 0) vp.multiplyScalar(-1); c.set(.5 - .5 * P[0] * vp.x / vp.z, .5 - .5 * P[5] * vp.y / vp.z); if (!isFinite(c.x + c.y) || Math.abs(c.x) > 6 || Math.abs(c.y) > 6) c.set(.5, .5);
    lu.part.value.set(w / MAXW, h / MAXH); lu.zoom.value = typeof reduceMotion !== 'undefined' && reduceMotion ? 0 : Q.zoom || 0;   /* global reduceMotion */
     lu.edge.value = Q.edge ?? .55; lu.white.value = typeof reduceMotion !== 'undefined' && reduceMotion ? 0 : Q.white || 0; lu.asp.value = w / h; lu.grade.value.set(...(Q.grade || [1, 1, 1])); if (this.pho.skyOn.value && !Q.inside) { lu.grade.value.multiplyScalar(1.28); lu.edge.value *= .8; }   // (the pictures are of a night with more light in it)
      if (Q.flash) lu.flash.value.set(...Q.flash); else lu.flash.value.set(1, .97, .88);
    ink.size(w, h); this.rt.viewport.set(0, 0, w, h); r.setRenderTarget(this.rt); r.clear(); r.render(this.scene, cam); r.setRenderTarget(null); r.setViewport(0, 0, w, h); r.clear(); r.render(this.lens, this.pc); }
  free() { if (this.solids) this.solids.free(); for (const t of this.pics || []) t.dispose(); if (this.rt) { this.rt.dispose(); this.sm.dispose(); } for (const t of [this.tD, this.tL, this.sand, this.hay]) if (t) t.dispose(); if (this.scene) this.scene.traverse(m => { if (m.geometry) m.geometry.dispose(); }); }
}
