// ===== LEAFBLADE UI =====
// Steeliea's second knife (his photograph of it, 29 December 2026): a slim curved blade with a band of leaves in relief down the middle of either face,
// a thin brass collar, a handle of dark wood cut with a lattice and a chevron that swells down into a round end, a brass tube through that for a cord; a
// sheath of black leather with a brass mouth worked in scrolls round a flower, a laced sleeve behind it, and a brass point covered in scales.
// `Leafblade` is a stand-in name. The tables are readings off the photograph in its own pixels; S of them make a unit. How thick it is, how big it is
// beside Non Cado (its handle is made as thick as that one's) and its other face are guesses: the photograph does not show them.
// It is painted here once, side on, and the 3D knife (spike/three/leafblade.js) wears the same painting.
// In the weapon's frame, as every design: x along it to the point, y across it, its belly (the edge) toward +y, the hand at 0. The sheath's: its mouth at 0.
if(ArmsLook.ok){const {def,SC,pPoly,pLine,pCirc}=ArmsLook.tools,TAU=Math.PI*2,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const S=74,kn=([x,y])=>[(x-560)/S,(y-432)/S],sh=([x,y])=>[(x-340)/S,(y-935)/S];
const PX={
  // the blade: its back, its belly; the two lines the band of leaves lies between, and the ridge they meet in
  back:[[826,343],[850,345],[900,349.5],[950,353],[1000,357],[1050,361],[1100,365.5],[1150,368],[1200,371],[1250,374],[1300,376],[1350,378],[1400,380.5],[1450,381.5],[1500,383],[1550,385],[1600,386.5],[1650,388],[1700,390],[1750,391],[1800,391.5],[1850,392],[1900,391.5],[1950,390.5],[2000,389],[2050,388],[2100,387],[2150,385],[2187,384]],
  belly:[[826,541],[850,542.5],[900,544.5],[950,546],[1000,547],[1050,547.5],[1100,548],[1150,547.5],[1200,547],[1250,546.5],[1300,545.5],[1350,544.5],[1400,543.5],[1450,542],[1500,540.5],[1550,538],[1600,535],[1650,533],[1700,530],[1750,526],[1800,521],[1850,514],[1900,506],[1950,497],[2000,484],[2050,465],[2100,442],[2150,413],[2170,401],[2187,384]],
  up:[[826,384],[885,386],[1000,395],[1100,401],[1200,404.5],[1300,408],[1400,412],[1500,415],[1550,417.5],[1600,419],[1700,420.5],[1800,421],[1900,421],[1950,424],[1983,428],[2050,414],[2100,403],[2150,391],[2187,384]],
  lo:[[826,479],[880,484],[950,490],[1000,493],[1050,495.5],[1100,497],[1150,498],[1200,498.5],[1300,499],[1400,499],[1500,498],[1600,494],[1650,490],[1700,486.5],[1750,482],[1800,476],[1850,469],[1900,459],[1950,444],[1983,428],[2050,414],[2100,403],[2150,391],[2187,384]],
  band:[880,1983],
  // the collar and the handle, a ring at a time: the end of it at the back, the end of it at the belly, how far through it is (in units, to one side)
  collar:[[[838,331],[822,545],.98],[[812,331],[803,545],1.0]],
  grip:[[[812,335],[804,541],.92],[[790,334],[782,539],.94],[[750,336],[742,531],.95],[[690,338.5],[684,522.5],.95],[[617,339],[620,518],.95],[[550,339.5],[550,519],.95],[[480,340.5],[488,522],.97],[[410,342],[425,530],1],[[350,343],[370,541],1.04],[[295,345],[325,556],1.09],[[240,348],[292,575],1.14],[[185,355],[268,596],1.18],[[136,368],[240,609],1.18],[[97,385],[203,614],1.14],[[68,408],[165,612],1.05],[[50,431],[128,601],.90],[[42,449],[98,583],.68],[[38,466],[72,557],.40],[[38.5,480],[50,522],.12]],
  tube:[145,511,17],
  // what is cut into it: rings right round it, the lattice, the chevron and the three nicks before the collar
  rings:[[305,352,304,549],[336,344,346,540],[343,344,354,540],[563,339,564,519],[571,339,572,519],[617,338,620,519]],
  cuts:[[345,372,385,343],[352,404,432,342],[358,438,480,341],[372,466,528,340],[395,492,562,350],[430,512,564,392],[470,520,565,430],[515,519,566,468],
    [345,345,412,398],[372,343,498,432],[418,342,564,428],[466,341,566,398],[512,340,566,370],[348,378,470,466],[352,414,436,480],[354,454,410,500],[480,440,566,498],
    [625,400,712,360],[712,360,804,337],[628,414,716,372],[716,372,806,350],[640,404,722,452],[722,452,806,480],[632,420,716,468],[716,468,804,496],[708,378,707,452],[745,364,744,466],[778,352,777,478]],
  // the sheath: its brass mouth, the leather behind that, the laced sleeve, the leather down to the point, the brass point: back and belly
  mouth:[[355,782],[543,787],[532,1088],[326,1086]],neck:[[543,791],[598,793],[588,1080],[536,1078]],sleeve:[[598,784],[700,788],[857,796],[855,1085],[700,1090],[585,1090]],
  top:[[343,800],[598,803],[857,807],[900,808],[1000,813],[1100,815],[1200,818],[1300,821],[1400,823.5],[1500,824],[1600,823],[1700,820],[1810,815],[1900,803],[2000,790],[2060,780],[2095,777],[2112,783]],
  foot:[[343,1072],[598,1076],[857,1073],[900,1070],[1000,1065],[1100,1059],[1200,1052],[1300,1045],[1400,1037],[1500,1027],[1600,1010],[1700,985],[1800,954],[1838,942],[1900,915],[1960,885],[2020,855],[2070,828],[2100,808],[2112,797]],
  eyes:[[615,877],[684,870],[748,873],[819,881],[613,978],[680,987],[743,987],[815,984]],point:[[1810,812],[1786,850],[1763,888],[1800,914],[1838,946]],
  flower:[430,927],curls:[[375,812,1],[412,803,-1],[424,838,1],[456,818,-1],[492,804,1],[517,820,-1],[362,857,-1],[400,862,1],[474,858,-1],[515,868,1],[362,912,1],[512,914,-1],[352,972,-1],[508,972,1],[378,1000,1],[426,1012,-1],[474,1008,1],[508,1032,-1],[366,1036,-1],[414,1050,1],[356,1066,1],[402,1070,-1],[452,1062,-1],[492,1064,1]]};
// one leaf of the band with what grows round it, traced over the second of them (the band is that leaf again and again, stamped: DX, DY are where each one lies)
const LEAF={wave:[1046,430.5,1060,433,1073,437,1085,441.5,1096,447,1107,450.5,1118,451.5,1130,450,1144,449.5,1158,446,1172,444,1186,446,1197,452,1204,460,1207,468,1206,475,1201,479,1193,479.5,1186,476.5,1192,474.5,1197,471,1199,466,1196,459,1189,454,1180,452,1172,453,1181,457,1187,463,1190,471,1185,467,1179,460.5,1170,456.5,1155,455.5,1140,457.5,1125,459.5,1113,458,1103,454,1092,447.5,1080,441,1064,435.5],
  leaf:[1050,439.5,1066,441.5,1078,445.5,1089,451.5,1100,457.5,1112,462,1124,465.5,1138,467,1149,465,1158,461,1165,457.5,1171,457.5,1169,465,1165,472,1158,477,1150,479,1142,478.5,1150,484,1157,485.5,1151,490,1142,493,1131,492,1121,487,1112,479,1112,484,1117,490,1108,489,1099,483,1091,473,1085,462,1078,453.5,1079,459,1081,465,1074,463.5,1067,457.5,1060,449],
  bud:[1076,425,1088,422.5,1100,423.5,1108,427,1112,433,1110,438.5,1104,440,1098,437,1090,432.5,1080,430],hook:[1121,441,1122,434,1127,429,1134,427.5,1141,429.5,1146,435,1148,441,1146,446,1140,450,1133,452,1127,450,1133,446,1136,440,1133,436,1128,436,1124,439],
  curl:[1148,445,1150,436,1154,429.5,1159,427,1163,430,1162,434,1159,431.5,1155,434,1153,440,1151,446],
  slits:[[1088,458,1097,466,1103,475,1110,486,1102,480,1097,471,1092,464],[1142,473.5,1152,471,1159,466.5,1164,462,1160,469,1152,473.5],[1116,472,1128,474,1139,480,1149,486.5,1136,484.5,1125,479]],
  vine:[1000,442,1012,436.5,1030,431,1055,425.5,1078,421,1086,416.5,1087,411,1082,406],groove:[1157,451,1172,448.5,1186,450.5,1195,456,1201,464,1201,472,1196,477],eye:[1099,431,1105,430.5,1107,434,1104,436.5],
  beads:[1092,453,1098,456.5,1104,459.5,1110,462.5,1116,464.5,1122,466.5,1128,468,1134,469,1134,432,1139,434,1140,440,1138,445,1133,449],
  DX:[-148,0,142,283,422,556,692,826],DY:[-6,0,-1,-1,-2,-4,-5,-7]};
const LF=ArmsLook.LEAFBLADE={hold:0,S,PX,kn,sh,
  // how deep it sits in its sheath: the place on it that is at the middle of the mouth; and how long the sheath is
  seat:[(830-560)/S,(443-432)/S],reach:[(838-560)/S,(2187-560)/S],len:(2112-340)/S};
// the y of a line of readings at x, both in pixels
const row=LF.row=(T,x)=>{let i=0;while(i<T.length-2&&T[i+1][0]<x)i++;const a=T[i],b=T[i+1];return lerp(a[1],b[1],clamp((x-a[0])/(b[0]-a[0]||1),0,1));};
const two=L=>{const o=[];for(let i=0;i<L.length;i+=2)o.push([L[i],L[i+1]]);return o;};
// a smooth line through readings, a sharp turn left sharp
const smooth=LF.smooth=(P,shut,n=4)=>{const N=P.length,g=i=>shut?P[(i+N)%N]:P[clamp(i,0,N-1)],T=(p,q,r)=>{const u=[q[0]-p[0],q[1]-p[1]],v=[r[0]-q[0],r[1]-q[1]],a=Math.hypot(...u)||1e9,b=Math.hypot(...v)||1e9;return u[0]*v[0]+u[1]*v[1]<0?[0,0]:[(u[0]/a+v[0]/b)/2,(u[1]/a+v[1]/b)/2];},o=[];
  for(let i=0;i<(shut?N:N-1);i++){const b=g(i),c=g(i+1),L=Math.hypot(c[0]-b[0],c[1]-b[1]),s=T(g(i-1),b,c),e=T(b,c,g(i+2));for(let k=0;k<n;k++){const t=k/n,q=t*t,w=q*t;o.push([0,1].map(j=>(2*w-3*q+1)*b[j]+(w-2*q+t)*s[j]*L+(3*q-2*w)*c[j]+(w-q)*e[j]*L));}}if(!shut)o.push(P[N-1]);return o;};
const STEEL='#cdd5de',BAND='#3d4754',RAISED='#c2ccd7',LOW='#8d9aa8',BEVEL='#5b6673',INK='#12141a',WOOD='#211a1d',WOODLT='#54454c',PIT='#070507',BRASS='#c2933f',BRASSLT='#f3d78f',BRASSDK='#6b4a19',HIDE='#1b1a1f',HIDELT='#3c3a43';
LF.col={STEEL,BAND,BEVEL,WOOD,BRASS,HIDE,INK};
const list=()=>{const L=[];return{L,fill:(p,f,a,rule)=>L.push({p,fill:f,a,rule}),line:(p,c,lw,a)=>L.push({p,stroke:c,lw,a})};};
const strip=(A,B,f,x0,x1)=>{const xs=[x0,...new Set([...A,...B].map(p=>p[0]).filter(x=>x>x0&&x<x1).sort((a,b)=>a-b)),x1];return pPoly([...xs.map(x=>f([x,row(A,x)])),...xs.slice().reverse().map(x=>f([x,row(B,x)]))]);};
const rings=(L,f,q0,q1)=>pPoly([...L.map(([a,b])=>f([lerp(a[0],b[0],q0),lerp(a[1],b[1],q0)])),...L.map(([a,b])=>f([lerp(a[0],b[0],q1),lerp(a[1],b[1],q1)])).reverse()]);
const gripOut=()=>pPoly([...PX.grip.map(g=>kn(g[0])),...PX.grip.map(g=>kn(g[1])).reverse()]),bladeOut=()=>strip(PX.back,PX.belly,kn,826,2187),collarOut=()=>rings(PX.collar,kn,0,1);
// ---------- the painting ----------
// bold: for the size it is in a fight, where a fine line is lost. wide: its colours carried out past its outline, for the 3D knife's skin
LF.paintKnife=(bold,wide)=>{const B=list(),w=wide?1.1:0,ln=bold?1.5:1;
  if(w){B.line(gripOut(),WOOD,w);B.line(pLine(PX.back.map(kn)),STEEL,w);B.line(pLine(PX.belly.map(kn)),'#e9eef3',w*.5);}
  // the blade: the band, its leaves, and over the ends of them the flat at the back and the ground edge
  B.fill(bladeOut(),BAND);
  {const all=new Path2D(),low=new Path2D(),slit=new Path2D(),vine=new Path2D(),gr=new Path2D(),bead=new Path2D(),end=PX.band[1];LEAF.DX.forEach((dx,i)=>{const f=q=>{const x=Math.min(end+6,q[0]+dx),y=q[1]+LEAF.DY[i];return kn([x,Math.min(y,row(PX.lo,x)+5)]);},P=(L,shut)=>smooth(two(L),shut).map(f);
      pPoly(P(LEAF.wave,1),all);pPoly(P(LEAF.leaf,1),all);pPoly(P(LEAF.bud,1),low);pPoly(P(LEAF.hook,1),low);pPoly(P(LEAF.curl,1),low);for(const s of LEAF.slits)pPoly(P(s,1),slit);pLine(P(LEAF.vine),vine);pLine(P(LEAF.groove),gr);pLine(P(LEAF.eye),gr);
      for(const q of two(LEAF.beads))if(q[0]+dx<end-10){const [x,y]=f(q);pCirc(x,y,bold?.020:.026,bead);}});
    // (relief: the shadow each stands in, the leaf, the light on its upper side)
    for(const [p,c] of [[low,LOW],[all,RAISED]]){B.line(p,INK,.10*ln,1);B.fill(p,c);if(!bold)B.line(p,'#f2f6fa',.018,.8);}B.line(vine,INK,.09*ln,.9);B.line(vine,RAISED,.035*ln,1);B.fill(slit,BAND);B.line(slit,INK,.03,1);B.line(gr,INK,.035*ln,.85);B.fill(bead,INK);}
  B.fill(strip([[826,384],[880,386]],[[826,479],[880,484]],kn,826,880),'#b4bec9');B.line(pLine([[880,386],[880,484]].map(kn)),INK,.05*ln,.9);
  B.fill(strip(PX.lo,PX.belly.map(([x,y])=>[x,y+(w?20:0)]),kn,826,2187),BEVEL);B.fill(strip(PX.belly.map(([x,y])=>[x,lerp(row(PX.lo,x),y,.78)]),PX.belly.map(([x,y])=>[x,y+(w?20:0)]),kn,826,2187),'#e9eef3');B.line(pLine([[1230,519],[1480,514]].map(kn)),'#a7b3c0',.05,.55);B.line(pLine([[1180,528],[1390,527]].map(kn)),'#a7b3c0',.03,.45);
  B.fill(strip(PX.back.map(([x,y])=>[x,y-(w?20:0)]),PX.up,kn,826,2187),STEEL);B.fill(strip(PX.back.map(([x,y])=>[x,y-(w?20:0)]),PX.back.map(([x,y])=>[x,lerp(y,row(PX.up,x),.30)]),kn,826,2187),'#f1f5f9');
  B.line(pLine(PX.up.filter(p=>p[0]<=1983).map(kn)),INK,.05*ln,.85);B.line(pLine(PX.lo.filter(p=>p[0]<=1983).map(kn)),'#f7fafc',.045*ln,.95);B.line(pLine(PX.up.filter(p=>p[0]>=1983).map(kn)),'#f7fafc',.05,.6);
  // the handle: the light along its back and on the round of its end, the shade under it, what is cut into it with a light on the lip of each cut
  B.fill(gripOut(),WOOD);B.fill(rings(PX.grip.slice(0,15),kn,.05,.20),WOODLT,.75);B.fill(rings(PX.grip.slice(0,14),kn,.09,.14),'#8a7680',.5);B.fill(rings(PX.grip.slice(0,16),kn,.74,1),'#0f0b0d',.8);{const p=new Path2D(),[x,y]=kn([185,428]);p.ellipse(x,y,.62,.42,-.5,0,TAU);B.fill(p,WOODLT,.55);}
  {const c=new Path2D(),l=new Path2D();for(const q of PX.cuts){const [a,b]=[kn(q),kn(q.slice(2))];pLine([a,b],c);pLine([[a[0]+.045,a[1]+.045],[b[0]+.045,b[1]+.045]],l);}for(const q of PX.rings){const [a,b]=[kn(q),kn(q.slice(2))],m=[(a[0]+b[0])/2-.06,(a[1]+b[1])/2];pLine([a,m,b],c);pLine([[a[0]+.06,a[1]],[m[0]+.06,m[1]],[b[0]+.06,b[1]]],l);}B.line(l,'#6d5a63',.05*ln,.75);B.line(c,PIT,.085*ln,1);}
  {const [x,y]=kn(PX.tube),r=PX.tube[2]/S;B.fill(pCirc(x,y,r*1.15),PIT);B.line(pCirc(x,y,r),BRASS,.09*ln,1);B.line(pLine([[x-r*.7,y-r*.7],[x-r*.1,y-r]]),BRASSLT,.05,1);}
  // the collar
  if(w)B.fill(rings(PX.collar,kn,-.15,1.15),BRASS);B.fill(collarOut(),BRASS);B.fill(rings(PX.collar,kn,.08,.34),BRASSLT);B.fill(rings(PX.collar,kn,.40,.58),BRASSDK,.7);B.fill(rings(PX.collar,kn,.62,.70),BRASSLT,.8);B.fill(rings(PX.collar,kn,.78,.92),BRASSDK,.6);B.line(pLine([PX.collar[0][0],PX.collar[0][1]].map(kn)),PIT,.09*ln,1);B.line(pLine([PX.collar[1][0],PX.collar[1][1]].map(kn)),PIT,.09*ln,1);
  return B.L;};
LF.paintSheath=(bold,wide)=>{const B=list(),w=wide?1.1:0,ln=bold?1.4:1,P=L=>pPoly(L.map(sh)),leather=strip(PX.top,PX.foot,sh,372,2112),tall=([a,b,c,d])=>P([[a[0],a[1]-30],[b[0],b[1]-30],[c[0],c[1]+30],[d[0],d[1]+30]]);
  if(w)B.line(leather,HIDE,w);B.fill(leather,HIDE);
  // the leather: the light along its back, the seam there, the creases of the hide
  const part=(q0,q1,x0,x1)=>{const A=[],C=[];for(let i=0;i<=24;i++){const x=lerp(x0,x1,i/24),a=row(PX.top,x),b=row(PX.foot,x);A.push([x,lerp(a,b,q0)]);C.push([x,lerp(a,b,q1)]);}return pPoly([...A,...C.reverse()].map(sh));};
  B.fill(part(.06,.26,860,1800),HIDELT,.8);B.fill(part(.10,.16,860,1800),'#5a5763',.6);B.fill(part(.76,1,860,1800),'#0c0b0e',.8);{const s=new Path2D(),c=new Path2D();pLine(Array.from({length:20},(_,i)=>{const x=lerp(862,1775,i/19);return sh([x,row(PX.top,x)+20]);}),s);for(let i=0;i<34;i++){const x=880+i*26.3,y=lerp(row(PX.top,x),row(PX.foot,x),.30+.38*((i*7)%11)/11),l=26+((i*13)%7)*5;pLine([[x,y],[x+l*.5,y+((i%3)-1)*5],[x+l,y+((i%5)-2)*3]].map(sh),c);}B.line(s,PIT,.05*ln,.9);B.line(c,'#4a4752',.03,.55);}
  // the laced sleeve: its own leather, brass eyes, the lace down between each two
  if(w){B.fill(tall(PX.neck),HIDE);B.fill(tall([PX.sleeve[0],PX.sleeve[2],PX.sleeve[3],PX.sleeve[5]]),'#232128');}B.fill(P(PX.neck),'#121115');B.fill(P(PX.sleeve),'#232128');B.fill(P([[600,796],[700,800],[856,808],[856,848],[700,842],[600,838]]),'#4b4853',.8);B.fill(P([[588,1050],[856,1048],[856,1085],[586,1090]]),'#0c0b0e',.8);B.line(P(PX.sleeve),PIT,.07*ln,1);
  {const lace=new Path2D(),eye=new Path2D(),hole=new Path2D();for(let i=0;i<4;i++){const a=PX.eyes[i],b=PX.eyes[i+4];pLine([a,b].map(sh),lace);}for(const e of PX.eyes){const [x,y]=sh(e);pCirc(x,y,.16,hole);pCirc(x,y,.185,eye);}B.fill(hole,PIT);B.line(lace,PIT,.24*ln,1);B.line(lace,'#45424d',.13,1);B.line(eye,'#d9ab55',.075*ln,1);}
  // (the dark of it is still brass: a line much darker than that is taken for no metal by the 3D's ink, and lit white at its edge)
  // its mouth: brass beaten up in scrolls round a flower, a plain rim at either end
  if(w)B.fill(tall(PX.mouth),BRASS);B.fill(P(PX.mouth),'#8a6326');B.fill(P([[355,782],[543,787],[540,868],[348,868]]),BRASS,.85);B.fill(P([[330,1035],[534,1035],[532,1088],[326,1086]]),'#835c20',.8);
  {const dk=new Path2D(),hi=new Path2D(),[fx,fy]=PX.flower,at=(x,y)=>sh([x,y]);for(const [x,y,s] of PX.curls){const q=[],r=[];for(let i=0;i<=12;i++){const a=i/12*TAU*1.15*s-1.9,l=lerp(21,6,i/12);q.push(at(x+Math.cos(a)*l*.95,y+Math.sin(a)*l));r.push(at(x+Math.cos(a)*(l-3)*.95-1.5,y+Math.sin(a)*(l-3)-2));}pLine(q,dk);pLine(r.slice(0,9),hi);}
    for(let i=0;i<10;i++){const a=i/10*TAU,c=(d,l)=>at(fx+Math.cos(a+d)*l*.92,fy+Math.sin(a+d)*l);pLine([c(-.26,40),c(-.20,58),c(0,66),c(.20,58),c(.26,40)],dk);pLine([c(-.12,46),c(-.10,56),c(0,61)],hi);}
    B.line(dk,'#85601f',.095*ln,.95);B.line(hi,BRASSLT,.065*ln,.95);const [x,y]=at(fx,fy);B.fill(pCirc(x,y,38/S),'#8a6326');const bd=new Path2D();for(let i=0;i<20;i++){const a=i/20*TAU;pCirc(x+Math.cos(a)*34/S,y+Math.sin(a)*34/S,.035,bd);}B.fill(bd,BRASSLT);B.fill(pCirc(x,y,27/S),BRASS);B.line(pCirc(x,y,27/S),'#85601f',.05*ln,1);
    B.line(pLine([at(fx+14,fy-16),at(fx-6,fy-18),at(fx-16,fy-2),at(fx-2,fy+6),at(fx+12,fy+2),at(fx+10,fy+16),at(fx-8,fy+18)]),'#85601f',.075*ln,1);
    for(const [a,b,c,d] of [[355,782,326,1086],[543,787,532,1088]]){B.line(pLine([at(a+(a<400?6:-6),b),at(c+(a<400?6:-6),d)]),BRASSLT,.10,1);B.line(pLine([at(a+(a<400?13:-13),b),at(c+(a<400?13:-13),d)]),'#85601f',.06*ln,1);}B.line(P(PX.mouth),PIT,.05*ln,.9);}
  // its point: brass, a rope round the edge of it, scales, and one long leaf laid over them
  {const edge=PX.point.map(sh),A=[],C=[];for(let i=0;i<=16;i++){const x=lerp(1810,2112,i/16);A.push([x,row(PX.top,x)-(w?16:0)]);}for(let i=0;i<=14;i++){const x=lerp(2112,1838,i/14);C.push([x,row(PX.foot,x)+(w?16:0)]);}const body=pPoly([...edge.slice(0,1),...A.slice(1).map(sh),...C.map(sh),...edge.slice(1,4).reverse()]);
    B.fill(body,BRASS);const sc=new Path2D(),sl=new Path2D();for(let r=0;r<17;r++)for(let k=0;k<7;k++){const x=1796+r*17+(k%2)*8.5,a=row(PX.top,Math.max(1810,x)),b=row(PX.foot,x),y=lerp(a,b,(k+.5)/7),l=(b-a)/7*.62;if(x<1810&&Math.abs(y-888)>34||x>2085)continue;pLine([[x-7,y-l],[x+5,y-l*.7],[x+8,y],[x+5,y+l*.7],[x-7,y+l]].map(sh),sc);pLine([[x-3,y-l*.5],[x+3,y-l*.2]].map(sh),sl);}
    B.line(sc,'#85601f',.06*ln,.95);B.line(sl,BRASSLT,.045*ln,.9);const lf=smooth([[1830,925],[1850,880],[1885,850],[1940,828],[2000,812],[1955,845],[1905,880],[1868,912]],1).map(sh);B.fill(pPoly(lf),'#dcb260');B.line(pPoly(lf),'#85601f',.05*ln,1);B.line(pLine(smooth([[1838,918],[1872,876],[1930,842],[1990,815]]).map(sh)),'#85601f',.05*ln,1);
    B.fill(part(.05,.16,1822,2095),BRASSLT,.55);B.fill(part(.84,1,1846,2095),'#85601f',.7);B.line(pLine(edge),'#2d1c06',.17*ln,1);B.line(pLine(edge.map(([x,y])=>[x+.09,y])),BRASSLT,.09*ln,1);}
  return B.L;};
def('leafblade','dagger','Leafblade','a slim curved knife with leaves in relief down its blade and a carved handle of dark wood',B=>{
  for(const p of [gripOut(),bladeOut(),collarOut()])B.line(p,'#08070a',.7,1);for(const o of LF.paintKnife(true))B.ops.push(o);
  B.rimE=pLine(PX.belly.map(kn));B.rimS=pLine(PX.back.map(kn));B.rimCol='#ffffff';B.rimW=.5;B.glintAt(6,20,.4);
},SC(HIDE,'brass',{kind:'leather',paint(c,k,paint){const L=LF.paintSheath(true);paint(c,{ops:[...[strip(PX.top,PX.foot,sh,372,2112),pPoly(PX.mouth.map(sh)),pPoly(PX.sleeve.map(sh))].map(p=>({p,stroke:'#050406',lw:.8})),...L]},k);}}));}
// ===== LEAFBLADE UI END =====
