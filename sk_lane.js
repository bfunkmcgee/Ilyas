// ===== ACT I, THE LANE BEFORE THE SUMP =====
// The Floor of the Pit in front of Tamm's bar: out of the yard's gate and up the alley at the bar's side to the lane, the porch, the
// terrace over the drop, and down the stair to the cistern court. He goes about it as he likes, back to the yard and on up to the
// Lane stair, by the way he walks out of it. Looked at from the foot of the Pit's wall out over the open Pit, as the Sump's rooms
// look, so right here is left on the Pit map. The painter: envx/env_lane.js.
// Levels: the lane 0; the porch `porch.h`, the terrace `terrace.h` over it; the court `low` under it, by a stair of steps.n treads;
// the quay beside the court, level with the lane, where the stair to the Shelf starts (up).
ACT1_PLACES.lane={far:232,low:110,z0:-560,wall:-70,
  chit:{x1:44,d:196,d1:396,h:176,hatch:{x0:-44,x1:10,y0:64,y1:120}},
  alley:{x0:44,x1:172,gate:400},
  sump:{x0:172,x1:640,d:230,d1:380,eave:226,ridge:256,front:{x0:214,x1:590,h:306},door:{x:334,w:66,h:150},window:{x0:432,x1:566,y0:54,y1:124}},
  porch:{x0:172,x1:640,d0:168,h:14,posts:[180,288,384,508,632],lamps:[234,446,572]},
  terrace:{x0:652,x1:1010,d0:132,d1:424,h:22,tables:[[760,250],[890,330],[930,190]]},
  steps:{x0:262,x1:538,n:10,run:14},
  quay:{x0:704,d0:-330},
  up:{x0:884,x1:990,d0:-226,d1:-104,run:22,rise:8},
  cistern:{x0:330,x1:600,d0:-460,d1:-316,h:34},pipe:{x:150,d:-196},stall:{x0:52,x1:198,d:-404,d1:-344},den:{x0:706,x1:836,d0:-486,d1:-420,h:122},
  kegs:[[196,150,24,{top:'lid',mug:1}],[660,112,22,{}],[690,96,20,{top:'open'}],[70,118,22,{top:'water',moss:1}]],
  tub:[640,22],cart:[812,24],
  pails:[[196,-196,'#4e5a62'],[236,-190,'#6a4a34'],[276,-250,'#3e5a4a'],[560,-494,'#6a5a44']]};
function laneH(x,d){const G=ACT1_PLACES.lane,St=G.steps,U=G.up,T=G.terrace,Po=G.porch;
  if(d>=T.d0-11&&x>=T.x0&&x<=T.x1+20)return d>=T.d0?T.h:T.h/2;
  if(d>=Po.d0-10&&x>=Po.x0&&x<=Po.x1+11&&d<G.sump.d+4)return d>=Po.d0?Po.h:Po.h/2;
  if(x>=U.x0&&d>=U.d0&&d<=U.d1)return U.rise*(Math.floor((x-U.x0)/U.run)+1);
  if(d>=G.wall)return 0;if(x>=G.quay.x0&&d>=G.quay.d0)return 0;
  if(x>=St.x0&&x<=St.x1){const k=Math.ceil((G.wall-d)/St.run);if(k<=St.n)return-G.low*(k-1)/St.n;}
  return-G.low;}
storyArena('lane',{label:'Lane',name:'The Sump Lane',ground:(x,d)=>GB-laneH(x,d==null?100:d),wall:null,far:ACT1_PLACES.lane.far});
// what he walks round: the houses, the wall over the court (but for its stair), the rails, what stands on the ground
const LANE_BLOCKS=(()=>{const G=ACT1_PLACES.lane,B=G.sump,T=G.terrace,St=G.steps,W0=G.wall,Qy=G.quay,U=G.up,C0=G.cistern,S0=G.stall,D=G.den;
  return[{x0:-400,x1:G.chit.x1+10,z0:G.chit.d-20,z1:600},{x0:B.x0-12,x1:B.x1+8,z0:B.d-14,z1:600},{x0:T.x1,x1:1400,z0:60,z1:600},{x0:1000,x1:1400,z0:-100,z1:600},
    {x0:-400,x1:St.x0+10,z0:W0-10,z1:W0+12},{x0:St.x1-10,x1:Qy.x0+8,z0:W0-10,z1:W0+12},{x0:St.x0-10,x1:St.x0+12,z0:W0-St.run*St.n-6,z1:W0},{x0:St.x1-12,x1:St.x1+10,z0:W0-St.run*St.n-6,z1:W0},
    {x0:Qy.x0-10,x1:Qy.x0+10,z0:Qy.d0-10,z1:W0+12},{x0:Qy.x0-10,x1:1400,z0:Qy.d0-14,z1:Qy.d0+10},
    {x0:U.x0-2,x1:1400,z0:U.d1-4,z1:U.d1+8},{x0:U.x0+20,x1:1400,z0:U.d0-8,z1:U.d0+6},{x0:U.x0-70,x1:U.x0-46,z0:U.d0-30,z1:U.d0-14},
    {x0:C0.x0-14,x1:C0.x1+14,z0:C0.d0-14,z1:C0.d1+12},{x0:G.pipe.x-40,x1:G.pipe.x+44,z0:G.pipe.d-22,z1:G.pipe.d+20},{x0:S0.x0-14,x1:S0.x1+16,z0:S0.d-40,z1:S0.d1+16},{x0:D.x0-14,x1:D.x1+22,z0:D.d0-14,z1:D.d1+14},
    ...T.tables.map(([x,d])=>({x0:x-56,x1:x+56,z0:d-16,z1:d+18})),...G.kegs.map(([x,d,r])=>({x0:x-r-6,x1:x+r+6,z0:d-r*.6-4,z1:d+r*.6+6})),{x0:G.tub[0]-62,x1:G.tub[0]+72,z0:G.tub[1]-12,z1:G.tub[1]+50},{x0:G.cart[0]-68,x1:G.cart[0]+80,z0:G.cart[1]-12,z1:G.cart[1]+14},...G.pails.slice(2).map(([x,d])=>({x0:x-16,x1:x+16,z0:d-8,z1:d+10}))];})();
function laneBounds(){const G=ACT1_PLACES.lane;return{x0:36,x1:992,z0:G.z0,z1:G.terrace.d1-22};}
// The camera: it goes up and down the picture with him. At the back of the lane it looks up at the Pit and the tower over the bar; on
// the terrace the bar drops out of the way; in the court it comes down.
const LANE_VIEWN=440,LANE_VIEWS=900;
function laneExCam(C,K){const y=prjY(K.gr(K.station),K.dep),nx=clamp(prjX(K.station,K.dep)+(K.cutWalk?K.facing*36:0),150,912),fn=clamp(y+104,322,986),fw=clamp(y+96,300,1000);
  C.ws=LANE_VIEWS;C.x=clamp(prjX(K.station,K.dep),340,690);C.band={top:fw-360,foot:fw,low:40};C.bandN={top:fn-440,foot:fn,low:YARD_HUD};C.xn=nx;}
// who is about on the lane by day: [name, x, depth, facing, seed, how: 'sit' (at that height) or stand]
const LANE_FOLK=[['Townsfolk',560,200,-1,7603,'sit',30],['Grocer',118,-372,1,7523],['Townsfolk',803,253,-1,7617,'sit',34],['Townsfolk',717,246,1,7611,'sit',34],
  ['Townsfolk',214,-206,-1,7643],['Townsfolk',256,-200,-1,7659],['Child',300,-206,-1,7623],['Child',858,-452,-1,7629],['Townsfolk',78,-440,1,7671,'sit',39],['Townsfolk',470,-20,1,7683],['Child',524,-18,-1,7641]];
function laneFolk(A){A.folk=LANE_FOLK.map(([nm,x,d,fa,sd,how,h])=>{const f=act1Npc(nm,{x,dep:d,facing:fa,seed:sd});f.zMin=-700;f.zMax=460;f.lane=f.dep=f.stepDep=d;if(how==='sit'){f.guardBody=()=>sitBody(f,h);f.guardArm=()=>sitArm(f);}f.build();return f;});
  const c=act1Npc('Collector',{x:62,dep:158,facing:1});A.chitMan=c;return A.folk;}
// where a stage of the Floor puts him, by the way he came (S.act1.from)
const LANE_IN={yard:[108,352,-1],stair:[960,-160,-1],start:[108,352,-1]};
function* roamOut(to,from){const A=act1State();yield* fadeTo(1,.45);A.from=from;S.camCut=null;storyStage(to);}
STAGES.push({key:'lane1',act:1,num:'',title:'',sub:'',arena:'lane',next:'stairsup',weapon:'fists',wear:'kit',cardDur:0,foes:[],spawn:[[108,100]],
  setup(st){const K=hero(),A=act1State(),at=LANE_IN[A.from]||LANE_IN.start;S.fade=1;standEasy(K);K.zMax=460;K.zMin=-700;K.station=at[0];K.lane=K.dep=K.stepDep=at[1];K.facing=1;K.build();A.errand=A.errand||errandNew();A.gate=1;A.laneUp=false;laneFolk(A);},
  *intro(st){const K=hero(),A=act1State(),first=!A.laneSeen;K.zMax=460;K.zMin=-700;
    letter(1);laneShot(prjX(K.station,K.dep),K);yield* fadeTo(0,.7);
    if(first&&A.from!=='stair'){A.laneSeen=true;yield* goTo(K,112,128,84,{direct:true});K.facing=1;
      // the first time: up, over the bar's name, to what stands on the rim
      {const C=S.camCut;C.xn=460;C.x=500;C.band={top:-90,foot:300};C.bandN={top:-330,foot:330};yield* wait(2.6);}}
    letter(0);},
  explore(st){const G=ACT1_PLACES.lane,A=act1State(),B=G.sump,T=G.terrace,E=errand(),look=(id,label,x,z,at,text,o)=>Object.assign({id,label,verb:'Look',x,z,at,*run(){const K=hero();yield* wait(.2);yield* think(text,{dur:Math.max(2.4,1.2+text.length*.05)});}},o||{});
    return{area:'lane',bounds:laneBounds(),view:760,viewN:LANE_VIEWN,cam:laneExCam,blocks:LANE_BLOCKS,map:true,hand:E.hand?{id:E.hand,name:GOODS[E.hand].name,good:true}:null,
      goal:{text:'Up the stair-street to the Shelf',done:()=>!!A.laneUp},
      spots:[look('door','The front door',B.door.x,190,{x:B.door.x,y:GB-96,d:B.d},'Tamm’s front door. I’m a back-door man now.'),
        {id:'tower','label':'The rail',verb:'Look up',x:836,z:T.d1-26,at:{x:836,y:GB-T.h-60,d:T.d1},*run(){const C=S.camCut;letter(1);C.bandN={top:-560,foot:120};C.band={top:-420,foot:120};C.xn=800;C.x=760;yield* wait(1.4);yield* think('Forty floors of glass on the other side. This side they left bare.',{dur:3.6});letter(0);}},
        look('hatch','The chit hatch',74,170,{x:-10,y:GB-92,d:G.chit.d},'Paper in, water out. The paper is his too.'),
        look('niche','The candles',92,G.wall-34,{x:92,y:GB+G.low-34,d:G.wall},'Somebody lights these every night. Nobody says who for.'),
        look('cistern','The cistern',470,G.cistern.d0-24,{x:470,y:GB+G.low-40,d:G.cistern.d0},'Free water. Green as bottle glass.'),
        look('den','The digger bucket',772,G.den.d0-22,{x:772,y:GB+G.low-90,d:G.den.d0},'A bucket off the big digger. Children live in it.')],
      exits:[{id:'yard',x0:36,x1:180,z0:380,z1:600,label:'The yard',*run(){yield* roamOut('yardroam','lane');}},
        {id:'up',x0:970,x1:1200,z0:G.up.d0-10,z1:G.up.d1+10,label:'Up to the Shelf',*run(){A.from='lane';A.laneUp=true;exGoalCheck();}}]};},
  *outro(st){yield* fadeTo(1,.7);}});
function laneShot(x,K){const y=prjY(K.gr(K.station),K.dep),f=clamp(y+104,322,986);camTo(x,760,0);const C=S.camCut;C.wn=LANE_VIEWN;C.ws=LANE_VIEWS;C.band={top:f-360,foot:f,low:true};C.bandN={top:f-440,foot:f,low:YARD_HUD};C.xn=clamp(x,150,912);C.snap=true;return C;}
// the yard again, to go about in: the way back from the lane, its gate open
STAGES.push({key:'yardroam',act:1,num:'',title:'',sub:'',arena:'yard',next:'lane1',weapon:'fists',wear:'kit',cardDur:0,foes:[],spawn:[[780,120]],
  setup(st){const K=hero(),Y=ACT1_PLACES.yard,A=act1State();S.fade=1;standEasy(K);K.station=738;K.lane=K.dep=K.stepDep=Y.gate.d;K.facing=-1;K.build();A.gate=1;A.stairGate=0;A.outGate=false;const D=act1Npc('Dob',{x:Y.dobSeat.x,dep:Y.dobSeat.d,facing:1});D.guardBody=()=>sitBody(D,4);D.guardArm=()=>sitArm(D);A.dob=D;},
  *intro(st){letter(0);camTo(760,760,0);yield* fadeTo(0,.6);},
  explore(st){const Y=ACT1_PLACES.yard,A=act1State();return{area:'yard',bounds:yardBounds(),view:760,viewN:YARD_VIEWN,cam:yardExCam,blocks:YARD_BLOCKS,map:true,goal:{text:'Out the gate to the lane',done:()=>A.outGate},spots:[],
    exits:[{id:'gate',x0:786,x1:900,z0:84,z1:164,label:'The lane',*run(){A.outGate=true;exGoalCheck();}}]};},
  *outro(st){act1State().from='yard';yield* fadeTo(1,.45);}});
STAGES[stageIx('list')].next='lane1';{const L0=STAGES[stageIx('list')],o=L0.outro;L0.outro=function*(st){act1State().from='yard';yield* o(st);};}
// the Lane stair's foot goes back down to the lane
{const Sg=STAGES[stageIx('stairsup')],ex=Sg.explore,su=Sg.setup,it=Sg.intro;
  Sg.explore=function(st){const X=ex.call(this,st),F=ACT1_PLACES.stairs.floor;X.exits.push({id:'down',x0:F.x0,x1:F.x0+8,z0:F.z0,z1:F.z1,label:'The lane',*run(){yield* roamOut('lane1','stair');}});return X;};
  Sg.intro=function*(st){const A=act1State();if(A.stairSeen){letter(0);camTo(300,760,0);yield* fadeTo(0,.7);return;}yield* it.call(this,st);A.stairSeen=true;};}
// (on auto, once he has looked at everything there, he walks to the way on: a way out is no spot, so nothing else takes him to it)
V11.step.push(()=>{const st=act1Stage(),E=S.ex,k=st&&st.key;if((k!=='lane1'&&k!=='yardroam')||!E||!E.on||S.cut||E.to||S.say||S.thought||!(S.storyAuto||S.auto)||S.t-E.t0<.8||exAutoPick())return;
  if(k==='lane1')exGo(1000,(ACT1_PLACES.lane.up.d0+ACT1_PLACES.lane.up.d1)/2);else exGo(840,124);});
// (the lane is wider than a fight's stage: the stage's edges are off everyone in it, or his body stops at x 840 while his mark goes on)
V11.step.push(()=>{if(S.arenaKey!=='lane'||!S.story)return;for(const f of S.F)f.offstage=true;});
// (the yard's south runs past that edge too: by the shed over the drop he walked on the spot at x 840)
V11.step.push(()=>{if(S.arenaKey!=='yard'||!S.story||!S.ex||!S.ex.on||S.cut)return;const K=hero();if(K)K.offstage=true;});
// ===== THE LANE END =====
