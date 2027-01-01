// ===== BATTLE START =====
// The end of the ballroom's team fight as a dance battle (his idea, 30 December 2026). Neither of the two warriors can be put down before the end: the first to come down to a third of
// his strength stops where he is, and when the other is there too somebody else has hold of them (Gobe.Lynn: never named here). Their violet light goes green and their eyes yellow, they
// get up, bow to each other, and waltz. Four rounds: their phrase in three, with a blade coming round on the turn, and the two of them answer it with a phrase of the groove they danced
// at the ball (prowl, roll, twirl, and the dip is the end of it). It is played by tapping as each ring closes. A beat missed costs strength and looks, and never the fight.
// Everything is on one beat map (BATTLE_MAP), as the ball's dances are, so it is the same with the sound off. Nothing here slows or stops the clock before the last blow: the music has to
// stay under it. The page's half (the rings, the taps, the click) is sk_battleui.js; the filmed shots are spike/three/ball.js's (h_ the hack, v_ theirs, s_ ours).

// ---------- the first of them stops ----------
const toyTwo=()=>S.F.filter(f=>isToy(f)),toyThird=D=>Math.ceil(D.maxHp/3);
// (no further than a third, either of them; and the second not quite so far till somebody has gone through a statue, or that would never be)
{const bf=ballFloor;ballFloor=function(D){const sv=S.story;if(D&&sv&&sv.key==='duet'&&sv.step==='fight'&&!S.cut&&isToy(D)&&!ballDone('same')){if(D.stalled!=null)return D.hp;const o=toyTwo().find(f=>f!==D);return o&&o.stalled!=null&&!(S.ball&&S.ball.down)?Math.ceil(D.maxHp*.36):toyThird(D);}return bf(D);};}
function kneelAction(f){const g=()=>({...f.guardBody(),crouch:.60,lean:.62}),a=f.arm,h=()=>({hand:{sh:[.42*a,.78*a]},wAng:.9,off:{sh:[.30*a,.86*a]},tilt:.5});return{t0:S.t,end:1e6,body:[{t:0,v:f.curBody||f.guardBody()},{t:.7,v:g,e:eIn},{t:1e6,v:g}],arm:[{t:0,v:f.curArm||f.guardArm()},{t:.7,v:h,e:eIn},{t:1e6,v:h}]};}
function toyStall(V){V.stalled=S.t;V.npc=true;V.guarding=V.counter=false;V.intent=null;if(V.downed)standUp(V);V.action=kneelAction(V);S.callouts.push({i:V.idx,text:'Shut down',age:0,life:1.4,dx:0,big:true});S.hooks.sound('fizzle',1);S.hooks.sound('clang',.5,{delay:.3});}
function stallDue(){const sv=S.story;if(!sv||sv.key!=='duet'||sv.step!=='fight'||S.cut||ballDone('same')||S.ball.fly)return null;const T=toyTwo().filter(f=>!f.dead);if(T.length<2||T.some(f=>f.stalled!=null))return null;const L=T.filter(f=>f.hp<=toyThird(f));return L.length===1&&!L[0].clinch?L[0]:null;}
{const stt=startTurn;startTurn=function(i){const V=stallDue();if(V){toyStall(V);if(S.F[i]===V)i=nextActor();}return stt(i);};}
// what is lit of them (spike/three/chaperone.js asks at every picture). on: their light at all; turn: how far it has gone green
function toyMood(kind){const B=S.ball,H=B&&B.hack,f=B&&B.toys&&B.toys[kind];if(H&&B.foes&&B.foes.cut!=null){const u=S.t-B.foes.cut-.12;return{on:u<0?1:u<.75?(Math.sin(u*47+kind*2)>.1?.9:.12):0,turn:1};}if(H){const u=S.t-H.t0-(kind?.22:0);return{on:u<0?0:u<.5&&Math.sin(u*70)<-.1?.15:clamp(u/.3,0,1),turn:1};}return{on:f&&f.stalled!=null?clamp(1-(S.t-f.stalled)/.5,0,1):B&&B.dark?0:1,turn:0};}

// ---------- the steps ----------
// The two of them against their phrase: side by side, looking at it come. They stand along the room, the warriors behind (away from us), so each faces the back wall: at the first with him
// on the left of her (the couple's own turn is 0), after the prowl the other way about (half a turn), which is why his yaw and hers change signs. (at, hip and the rest: sk_dance.js)
const TPI=Math.PI*2,HPI=Math.PI/2,GUARDS={m:{R:[[0,'own',17,17,-30]],L:[[0,'own',14,11,-24]]},w:{R:[[0,'own',19,14,-17]],L:[[0,'own',15,15,-25]]}};
const faced=(r,o)=>Object.assign({},GUARDS[r],{look:[[0,'ahead'],[5.3,'ahead'],[6,'you']],bounce:[[0,2.5,0]]},o);
Object.assign(DANCE_STEPS,{
  watch:{beats:6,m:faced('m',{at:[[0,-34,0,-HPI]],hip:[[0,6,.05,0,0,0],[3,9,.09,.03,0,0],[6,9,.09,0,0,0]],feet:[[1,'R',{l:3}],[3,'L',{l:-4}]],look:[[0,'ahead']]}),w:faced('w',{at:[[0,34,0,HPI]],hip:[[0,6,.02,0,0,0],[3,9,.05,-.03,0,0],[6,9,.05,0,0,0]],feet:[[1.5,'L',{l:-3}],[3.5,'R',{l:3}]],look:[[0,'ahead']]})},
  // a glaive over their heads, and then the long blade: down, and down again
  duck:{beats:6,m:faced('m',{at:[[0,-34,0,-HPI],[5.2,-32,0,-HPI],[6,-30,0,0]],hip:[[0,9,.09,0,0,0],[1.2,8,.10,0,0,0],[1.9,38,.62,0,0,0],[2.35,38,.60,0,0,0],[3.1,10,.10,0,0,0],[4.2,8,.10,0,0,0],[4.9,38,.62,0,0,0],[5.3,35,.50,0,0,0],[6,9,.05,0,0,0]],feet:[[1,'R',{l:5}],[1.6,'L',{l:-6}],[3,'R'],[4.5,'L',{l:-5}],[5.5,'R']]}),
    w:faced('w',{at:[[0,34,0,HPI],[5.2,32,0,HPI],[6,30,0,0]],hip:[[0,9,.05,0,0,0],[1.2,8,.05,0,0,0],[1.9,39,.55,0,0,0],[2.35,39,.52,0,0,0],[3.1,10,.05,0,0,0],[4.2,8,.05,0,0,0],[4.9,24,-.72,0,0,0],[5.3,22,-.62,0,0,0],[6,9,.02,0,0,0]],feet:[[1.1,'L',{l:-5}],[1.7,'R',{l:6}],[3.1,'L'],[4.4,'R',{l:5}],[5.5,'L']]})},
  // straight down between them: they are not there; and one across their chests: they lie back under it
  part:{beats:6,m:faced('m',{at:[[0,-26,0,0],[.9,-34,0,HPI],[1.85,-66,0,HPI],[2.6,-66,0,HPI],[4,-38,0,HPI],[5.2,-34,0,HPI],[6,-19,0,0]],hip:[[0,8,.04,0,0,0],[1.0,9,.08,0,0,0],[1.85,17,.10,.34,0,0],[2.5,17,.10,.30,0,0],[3.4,10,.06,0,0,0],[4.2,8,.05,0,0,0],[4.9,24,-.74,0,0,0],[5.3,21,-.60,0,0,0],[6,9,.03,0,0,0]],feet:[[.8,'L'],[1.5,'R',{l:9}],[1.9,'L',{l:3}],[3,'L',{l:-4}],[3.7,'R'],[4.5,'L',{l:-5}],[5.6,'R']]}),
    w:faced('w',{at:[[0,26,0,0],[.9,34,0,-HPI],[1.85,66,0,-HPI],[2.6,66,0,-HPI],[4,38,0,-HPI],[5.2,34,0,-HPI],[6,19,0,0]],hip:[[0,8,.01,0,0,0],[1.0,9,.05,0,0,0],[1.85,17,.06,-.36,0,0],[2.5,17,.06,-.32,0,0],[3.4,10,.03,0,0,0],[4.2,8,.03,0,0,0],[4.9,25,-.80,0,0,0],[5.3,21,-.64,0,0,0],[6,9,-.02,0,0,0]],feet:[[.8,'R'],[1.5,'L',{l:-9}],[1.9,'R',{l:-3}],[3,'R',{l:4}],[3.7,'L'],[4.5,'R',{l:5}],[5.6,'L']]})},
  // one for each of them: he goes back as she goes down, and the other way about
  lean:{beats:6,m:faced('m',{at:[[0,-16,0,0],[.9,-34,0,HPI],[6,-27,0,HPI]],hip:[[0,8,.03,0,0,0],[1.1,8,.05,0,0,0],[1.9,24,-.78,0,0,0],[2.4,22,-.70,0,0,0],[3.2,9,.05,0,0,0],[4.2,8,.08,0,0,0],[4.9,38,.62,0,0,0],[5.3,35,.52,0,0,0],[6,9,.04,0,0,0]],feet:[[.8,'L'],[1.4,'R',{l:6}],[3,'L',{l:-4}],[4.4,'R',{l:5}],[5.6,'L']],look:[[0,'ahead']]}),
    w:faced('w',{at:[[0,11,0,-Math.PI],[.9,34,0,-HPI],[6,27,0,-HPI]],hip:[[0,8,0,0,0,0],[1.1,8,.03,0,0,0],[1.9,40,.55,0,0,0],[2.4,39,.50,0,0,0],[3.2,9,.03,0,0,0],[4.2,8,.03,0,0,0],[4.9,25,-.82,0,0,0],[5.3,22,-.66,0,0,0],[6,9,.02,0,0,0]],feet:[[.8,'R'],[1.4,'L',{l:-6}],[3,'R',{l:4}],[4.4,'L',{l:-5}],[5.6,'R']],look:[[0,'ahead']]})},
  // both blades, twice round: down and back, down and back
  mill:{beats:6,m:faced('m',{at:[[0,-17,-2,0],[.7,-34,0,HPI],[5.2,-33,0,HPI],[6,-17,-2,0]],hip:[[0,10,.05,0,0,0],[.4,12,.10,0,0,0],[.92,38,.62,0,0,0],[1.2,36,.52,0,0,0],[1.92,24,-.74,0,0,0],[2.3,21,-.62,0,0,0],[3.1,9,.08,0,0,0],[3.92,38,.62,0,0,0],[4.2,36,.52,0,0,0],[4.92,24,-.74,0,0,0],[5.3,20,-.50,0,0,0],[6,10,.05,0,0,0]],feet:[[.6,'L'],[.95,'R',{l:7}],[2.9,'L',{l:-5}],[3.6,'R',{l:6}],[5.5,'L'],[5.9,'R']]}),
    w:faced('w',{at:[[0,15,2,TPI],[.7,34,0,TPI-HPI],[5.2,33,0,TPI-HPI],[6,15,2,TPI]],hip:[[0,9,-.03,0,0,0],[.4,12,.05,0,0,0],[.92,40,.55,0,0,0],[1.2,38,.46,0,0,0],[1.92,25,-.80,0,0,0],[2.3,22,-.66,0,0,0],[3.1,9,.03,0,0,0],[3.92,40,.55,0,0,0],[4.2,38,.46,0,0,0],[4.92,25,-.80,0,0,0],[5.3,20,-.5,0,0,0],[6,9,-.03,0,0,0]],feet:[[.6,'R'],[.95,'L',{l:-7}],[2.9,'R',{l:5}],[3.6,'L',{l:-6}],[5.5,'R'],[5.9,'L']]})}});
// The warriors' own: a courting waltz by two machines that weigh a ton. The one leads and has the long blade out past the other's back; the other has the glaive in the hand he holds. So as
// they turn one comes round, and half a turn on the other. The couple's turn says when: the glaive points at us at half a turn, the blade at none and at a whole one (toyAim below).
const HOLDS={m:{R:[[0,'back']],L:[[0,'join']]},w:{R:[[0,'join']],L:[[0,'arm']]}},grand=(r,o)=>Object.assign({at:[[0,r==='m'?-25:25,0,0]],look:[[0,'you']],bounce:[[0,0,0]]},HOLDS[r],o),JOINT=[[0,0,-58,146]],six=[[0,'L',{how:'flat'}],[1,'R'],[2,'L'],[3,'R'],[4,'L'],[5,'R']],six2=six.map(([b,f,o])=>[b,f==='L'?'R':'L',o]);
const STAMP=[[0,5,0,0,0,0],[1.4,2,-.02,.06,0,0],[2,9,.06,0,0,0],[3,5,0,0,0,0],[4.4,2,-.02,-.06,0,0],[5,9,.06,0,0,0],[6,5,0,0,0,0]],tour=(go,o={})=>({beats:6,join:JOINT,go,m:grand('m',{hip:STAMP,feet:six,...o}),w:grand('w',{hip:STAMP,feet:six2,...o})});
Object.assign(DANCE_STEPS,{
  tbow:{beats:6,join:[[0,0,-40,110],[4,0,-46,128],[5.6,0,-58,146]],m:{at:[[0,-58,0,0],[3.4,-58,0,0],[5.5,-25,0,0]],hip:[[0,2,0,0,0,0],[.6,2,0,0,0,0],[1.5,8,.74,0,0,0],[2.7,8,.74,0,0,0],[3.6,3,0,0,0,0],[6,5,0,0,0,0]],R:[[0,'side'],[1.2,'own',14,26,-34],[2.8,'own',14,26,-34],[4.4,'own',30,16,-10],[5.6,'back']],L:[[0,'side'],[1.2,'waist'],[2.8,'waist'],[4.6,'join']],look:[[0,'you'],[1,'low'],[2.8,'low'],[3.5,'you']],feet:[[.9,'L',{a:-8}],[3.8,'L'],[4.6,'R'],[5.4,'L']]},
    w:{at:[[0,58,0,0],[3.4,58,0,0],[5.5,25,0,0]],hip:[[0,2,0,0,0,0],[.7,2,0,0,0,0],[1.7,30,.16,0,0,0],[2.7,30,.16,0,0,0],[3.7,3,0,0,0,0],[6,5,0,0,0,0]],R:[[0,'own',18,24,-20],[3.4,'own',18,24,-20],[4.6,'join']],L:[[0,'skirt'],[3.2,'skirt'],[5.4,'arm']],look:[[0,'you'],[1.1,'low'],[2.6,'low'],[3.4,'you']],feet:[[.8,'R',{a:-20,l:-6,how:'ball',mid:0}],[3.6,'R'],[4.4,'L'],[5.2,'R']]}},
  // half round on the first bar, half round on the second, and in toward the two of them as each blade comes
  tsweep:tour([[0,0,0,0],[1.45,0,14,1.0],[2,0,26,Math.PI],[2.55,0,22,4.5],[3.4,0,8,4.9],[4.45,0,14,5.3],[5,0,26,TPI],[5.5,0,18,TPI+.35],[6,0,8,TPI]]),
  tchop:tour([[0,0,-8,0],[1.1,0,0,2.7],[1.7,0,8,Math.PI],[2.3,0,18,Math.PI],[3.1,0,4,4.1],[4.45,0,12,5.2],[5,0,24,TPI],[5.5,0,16,TPI+.35],[6,0,0,TPI]]),
  treap:tour([[0,0,0,0],[1.45,0,10,1.0],[2,0,24,Math.PI],[2.55,0,20,4.5],[3.4,0,6,4.9],[4.45,0,12,5.3],[5,0,24,TPI],[5.5,0,16,TPI+.35],[6,0,6,TPI]]),
  tmill:tour([[0,0,0,0],[.5,0,10,.9],[1,0,24,Math.PI],[1.5,0,24,4.7],[2,0,26,TPI],[2.5,0,18,TPI+1.0],[3.4,0,8,TPI+1.4],[4,0,24,TPI+Math.PI],[4.5,0,24,TPI+4.7],[5,0,26,TPI*2],[5.5,0,14,TPI*2+.35],[6,0,4,TPI*2]]),
  // their partners' turn: they stand to it, and go on keeping time
  treel:{beats:8,join:JOINT,go:[[0,0,0,0],[2,0,-6,.10],[4,0,-8,-.06],[6,0,-8,.08],[8,0,-6,0]],m:grand('m',{hip:[[0,5,0,0,0,0],[2,7,-.04,.07,0,0],[4,5,0,-.07,0,0],[6,7,-.04,.07,0,0],[8,5,0,0,0,0]],feet:[[1,'R'],[3,'L'],[5,'R'],[7,'L']]}),w:grand('w',{hip:[[0,5,0,0,0,0],[2,7,-.04,-.07,0,0],[4,5,0,.07,0,0],[6,7,-.04,-.07,0,0],[8,5,0,0,0,0]],feet:[[1,'L'],[3,'R'],[5,'L'],[7,'R']]})}});
// which way each weapon goes: along the couple's own line across, so far up from level. [beat of the move, the long blade, the glaive]
const TOYAIM={tbow:[[0,-1.25,-1.2],[3.4,-1.25,-1.2],[4.6,-.4,.6],[6,.95,1.0]],tsweep:[[0,.95,1.0],[1.3,.9,.62],[1.8,.7,.02],[2.3,.7,0],[3.2,.85,.9],[4.3,.55,1.0],[4.8,.05,1.0],[5.3,.02,1.0],[6,.95,1.0]],tchop:[[0,.95,1.0],[1.2,.95,1.35],[1.75,.95,1.30],[2.0,.9,-.42],[2.5,.9,-.42],[3.3,.8,.9],[4.3,.55,1.0],[4.8,-.04,1.0],[5.3,-.06,1.0],[6,.95,1.0]],
  treap:[[0,.95,1.0],[1.3,.9,.6],[1.8,.7,-.06],[2.3,.7,-.06],[3.2,.85,.9],[4.3,.55,1.0],[4.8,-.02,1.0],[5.3,-.02,1.0],[6,.95,1.0]],tmill:[[0,.95,1.0],[.5,.5,.3],[.9,.1,0],[1.6,0,0],[2.2,0,.2],[3,.7,.8],[3.6,.2,.1],[4,0,0],[5.2,0,.1],[6,.95,1.0]],treel:[[0,.95,1.0],[2,1.05,.9],[4,.9,1.05],[6,1.05,.9],[8,.95,1.0]]};

// ---------- how it goes ----------
// (each round: what the warriors do, what of the groove answers it, and on which beats of each there is a tap)
const ROUNDS=[{ask:'tsweep',ward:'duck',go:'prowl'},{ask:'tchop',ward:'part',go:'roll'},{ask:'treap',ward:'lean',go:'twirl'},{ask:'tmill',ward:'mill',go:'dip'}];
const TAPS={tsweep:[2,5],tchop:[2,5],treap:[2,5],tmill:[1,2,4,5],prowl:[1,3,5,7],roll:[1,3,5,6,7],twirl:[1,2,3,4,6],dip:[1,2,3,4]};
const SPOT={x:450,d:-130,far:130};   // (where the two of them stand, and how far behind them the warriors: out on the open floor, where a glaive has room)
const PARTS=[{b0:0,n:6,m:3,kind:'bow',name:'tbow'}];for(const[i,R]of ROUNDS.entries()){const b=6+i*14;PARTS.push({b0:b,n:6,m:3,kind:'ask',i,name:R.ask},{b0:b+6,n:8,m:4,kind:'go',i,name:R.go});}PARTS.push({b0:62,n:4,m:4,kind:'end',name:'rise'});
const partAt=b=>{let P=PARTS[0];for(const q of PARTS)if(b>=q.b0-1e-6)P=q;return P;};
const BATTLE_MAP=(()=>{const M=DANCE.clickMap('battle',2,33);M.down=PARTS.flatMap(p=>Array.from({length:Math.floor(p.n/p.m)},(_,i)=>p.b0+i*p.m));M.part=b=>{const p=partAt(b);return{m:p.m,b:b-p.b0,p};};return M;})();
const LAST_BLOW=PARTS.find(p=>p.name==='dip').b0+4;
const BATTLE_NOTES=PARTS.flatMap(p=>(TAPS[p.name]||[]).map((b,k,L)=>({b:p.b0+b,part:p,k,n:L.length,kind:p.kind==='ask'?'dodge':'strike'})));
// (the same steps at the ball, lightly: four of the groove's eight have something to tap, and nothing comes of missing it)
const BALL_NOTES=GROOVE.flatMap((g,i)=>(ROUNDS.some(R=>R.go===g)?TAPS[g]:[]).map((b,k,L)=>({b:i*8+b,part:{b0:i*8,name:g},k,n:L.length,kind:'step'})));
// TAP: what is being played. notes: each {b, kind, st: null, 'hit' or 'missed', q: 1 on the beat, .7 close, at: when it was}; soft: nothing comes of it; lag: how late his taps come, on the
// whole (a phone's sound and glass are behind the picture: it learns by how much); sim: who plays it when he does not ('all', 'none', or a function of the note: seconds off, or null)
const TAP={on:null,lag:0,sim:null,ON:.085,NEAR:.19};
function tapStart(notes,o={}){TAP.on={notes:notes.map(n=>Object.assign({},n,{st:null,q:0,at:null,fired:false})),soft:!!o.soft,t0:S.t,run:0,best:0,said:null,hits:o.hits||null,miss:o.miss||null};return TAP.on;}
function tapStop(){const T=TAP.on;TAP.on=null;return T;}
const noteT=n=>{const D=S.ball&&S.ball.dance;return D?D.t0+DANCE.timeOf(D.map,n.b):1e9;};
function tapSelf(){return TAP.sim||(S.auto||S.storyAuto?'all':null);}
// he taps (t: the game's own time of it)
function tapAt(t){const T=TAP.on;if(!T||!S.ball||!S.ball.dance)return false;let best=null,bd=1e9;for(const n of T.notes){if(n.st)continue;const d=t-TAP.lag-noteT(n);if(Math.abs(d)<Math.abs(bd)){bd=d;best=n;}}
  if(!best||Math.abs(bd)>TAP.NEAR){T.stray=t;return false;}best.st='hit';best.q=Math.abs(bd)<=TAP.ON?1:.7;best.off=bd;best.at=t;TAP.lag=clamp(TAP.lag+bd*.18,-.05,.14);T.run++;T.best=Math.max(T.best,T.run);return true;}
V11.step.push(()=>{const T=TAP.on;if(!T)return;if(!S.ball||!S.ball.dance||!S.cut){TAP.on=null;return;}const who=tapSelf();
  for(const n of T.notes){if(n.fired)continue;const tn=noteT(n);if(!n.st&&who&&who!=='none'){const o=who==='all'?0:who(n);if(o!=null&&S.t>=tn+o){n.st='hit';n.q=Math.abs(o)<=TAP.ON?1:.7;n.at=S.t;T.run++;}}
    if(!n.st&&S.t>tn+TAP.NEAR+Math.max(0,TAP.lag)){n.st='missed';n.at=S.t;T.run=0;}
    // (what comes of it is on the beat, or as soon after it as he was)
    if(n.st==='hit'&&S.t>=tn-1e-6||n.st==='missed'){n.fired=true;const f=n.st==='hit'?T.hits:T.miss;if(f)f(n);if(n.st==='hit')S.hooks.ball('tap',n);}}});
// at the ball: with the groove, in the scene it belongs to
V11.step.push(()=>{const B=S.ball,D=B&&B.dance,on=D&&D.id==='groove'&&S.cut&&S.cut.name==='exit:center';if(on&&!TAP.on&&B.tapped!==D){B.tapped=D;tapStart(BALL_NOTES,{soft:true});}});

// ---------- what a blow does to a body that is dancing ----------
// (B.jolts: {who: 'm' 'w' the two of them, 0 1 the warriors; t0, v: which way and how far}. A body is thrown that way from the chest and comes back)
function jolt(who,v){const B=S.ball;(B.jolts||(B.jolts=[])).push({who,t0:S.t,v});if(B.jolts.length>14)B.jolts.shift();}
function jolted(q,who,t){const J=S.ball&&S.ball.jolts;if(!J)return q;let x=0,y=0,z=0;for(const j of J){const u=t-j.t0;if(j.who!==who||u<0||u>.9)continue;const k=Math.exp(-u*6.5)*Math.sin(Math.min(1,u*16)*HPI);x+=j.v[0]*k;y+=j.v[1]*k;z+=j.v[2]*k;}
  if(!x&&!y&&!z)return q;const mv=(p,k)=>[p[0]+x*k,p[1]+y*k,p[2]+z*k];return Object.assign({},q,{P:mv(q.P,.35),C:mv(q.C,1),head:mv(q.head,1.15),H:q.H.map(p=>mv(p,.8)),sh:q.sh.map(p=>mv(p,1))});}
function battlePair(D,b,t){const q=DANCE.danceAt(D,b);return Object.assign({},q,{m:jolted(q.m,'m',t),w:jolted(q.w,'w',t)});}
function battleToys(b,t){const F=S.ball&&S.ball.foes;if(!F)return null;const q=DANCE.danceAt(F.D,clamp(F.stop!=null?F.stop:b,0,F.D.beats));return Object.assign({},q,{m:jolted(q.m,0,t),w:jolted(q.w,1,t)});}
// which way the weapon of warrior i points at beat b
function toyAim(i,b,turn){const F=S.ball.foes;if(F.stop!=null)b=F.stop;let M=F.D.moves[0];for(const m of F.D.moves)if(b>=m.b0-1e-6)M=m;const p=DANCE.at(TOYAIM[M.name],b-M.b0)[i],s=i?-1:1,c=Math.cos(p);return[-Math.sin(turn)*s*c,Math.sin(p),Math.cos(turn)*s*c];}
function toyPin(f,i){f.pin=()=>{const b=ballBeat(),q=b==null?null:battleToys(b,S.t);if(!q)return null;danceBody(f,q[i?'w':'m']);return null;};}

// ---------- Tuiolet at the rail ----------
// (his idea, 31 December 2026.) She does not leave before the fight: she goes up to the gallery over the grand door to watch, and so she sees what is done to her two machines. She understands it and the
// player does not yet: what is in her face is a clue for later. She says nothing. B.watch: come, when she walks out to the rail; green, when she sees their light; search, when she starts to look for whoever it
// is; up, when Steeliea looks up at her, and meet, when she sees it; go, when she goes. Nobody walks up there in the game: she is posed here, and filmed (spike/three/ball.js)
const STARRAIL={y:520,x:450,d:426};
function starComes(){const B=S.ball,T=B.star;T.gone=false;T.feel={m:'glad',k:1.1,in:.2};return B.watch={from:null,come:S.t-1.75,green:null,said:[null,null],search:null,up:null,meet:null,go:null};}
function starWatches(){const W=starComes();W.come=S.t-30;return W;}
// (and before that: from where she stood over them, round, and away along the landing to the stair at the side of it)
function starTurns(){const W=starComes();W.from=S.t;return W;}
function starGone(){const B=S.ball,T=B.star;B.watch=null;if(T){T.gone=true;T.feel=null;}}
// (where she looks for them: when, how long her head takes to it, and where. No two alike: a start, a long look, one she does not finish, back to it, and along the gallery, where anybody could be)
const SEEK=[[0,.42,[-560,60,330]],[.86,.66,[1300,50,300]],[1.72,.34,[1080,150,-330]],[2.10,.40,[700,20,420]],[2.66,.44,[-330,600,-300]]];
const starBump=(t,a,d)=>{const u=clamp((t-a)/d,0,1);return Math.sin(Math.PI*u)**2;},starOnset=(t,a,lag,d)=>a==null?0:sstep((t-a-lag)/d);
function starStand(W,B,t){const h0=3.06*B.sz+B.heel,on=(a,lag,d)=>starOnset(t,a,lag,d),f=on(W.green,.20,.36),s=on(W.search,.05,.75),m=on(W.meet,0,.5),g0=W.green==null?-1e9:t-W.green-.2,
    // (she starts: back from it, her shoulders up, her breath held; and it comes again quick and high)
    jolt=W.green==null?0:starBump(t,W.green+.16,.62),held=W.green==null?0:sstep(g0/.15)*(1-sstep((g0-.75)/.5)),held2=W.meet==null?0:sstep((t-W.meet-.1)/.2)*.9,quick=W.green==null?0:sstep((g0-.75)/.6),br=lerp(Math.sin(t*1.5),Math.sin(g0*3.9),quick)*(1-Math.max(held,held2)),sw=(1-f)*Math.sin(t*.8),
    // (her arms fold when she has got there, and not both at once)
    set=W.come+(W.inn?W.inn.end:0),kL=sstep((t-set+.25)/.85),kR=sstep((t-set-.02)/.95),arc=(k,o)=>[3.5*Math.sin(Math.PI*k)*(1-f),o*Math.sin(Math.PI*k)*(1-f),0];
  // (which way she looks, as an angle from the way she stands: her head, and after it her body, a part of the way and slower)
  const ang=p=>Math.atan2(-(p[0]-STARRAIL.x),p[2]+STARRAIL.d),floor=[SPOT.x,lerp(330,110,f)-STARRAIL.y,-(SPOT.d+SPOT.far)];let a=floor,b=floor,e=0,turn=0;
  if(W.search!=null)for(const[u,d,p]of SEEK){const k=sstep((t-W.search-u)/d);if(k>0){a=e>=1?b:courtMix(a,b,e);b=[p[0],p[1]-STARRAIL.y,p[2]];e=k;}turn=lerp(turn,clamp(ang(p),-1.1,1.1)*.34,sstep((t-W.search-u-.10)/(d+.38)));}
  const L=[SPOT.x+104,140,-SPOT.d-44];if(m>0){a=e>=1?b:courtMix(a,b,e);b=[L[0],L[1]-STARRAIL.y,L[2]];e=sstep((t-W.meet)/.38);turn=lerp(turn,ang(L)*.5,m);}
  const q=standPose(B,{drop:1+.5*br*(1+.5*quick)+1.4*(1-f)-.8*jolt,pz:2.0*(1-f)+.8*sw-3.0*turn,px:-2.0*f*(1-s)-2.6*jolt+3.0*s*(1-m)-1.2*m,lean:.05*(1-f)-.05*f*(1-s)-.06*jolt+.12*s*(1-m)+.01*br,ts:.10*(1-f)+.25*turn,A:[[2.5,h0,5.2],[-2.8,h0,-4.8]],
    R:courtMix(courtMix(DANCE.madd(courtMix([4,8.5,-46],[13,-2,-10+.5*sw],kR),arc(kR,3.5),1),[11.5,-.5,-4-1.2*jolt],f),[10.5,.3*br,-7.5],s),
    L:courtMix(DANCE.madd(courtMix([4,8.5,-46],[13,-4,-27],kL),arc(kL,2.5),1),courtMix([10,6.5,-37],[12.5,1.5+2*turn,-33+.4*br],s),sstep((t-(W.green??1e9)-.30)/.55))});
  const up=1.3*f*(1-.6*s)+1.5*jolt+.5*quick*br;q.sh=q.sh.map(p=>[p[0],p[1]+up,p[2]]);
  courtHands(q,courtHdMix(courtHdMix(HANDS_OF.side[0],courtHd([-.22,.94,-.26],[-.90,-.22,-.36],.55-.12*Math.sin(t*2.1)),kR),courtHd([-.16,.78,-.60],[-.97,-.10,.10],.10+.10*s),f),courtHdMix(courtHdMix(HANDS_OF.side[1],courtHd([.20,-.10,.97],[-.25,.95,.15],.30),kL),courtHd([.62,-.74,.24],[-.40,-.55,.20],.05+.3*s),f));
  q.pole=[courtMix([-.25,-.9,.55],[-.05,-1,.30],Math.max(kR,f)),courtMix([-.25,-.9,-.55],[-.20,-.95,-.45],Math.max(kL,f))];
  const g={x:STARRAIL.x,z:-STARRAIL.d,y:0,yaw:Math.PI/2+.10*(1-f)+turn,h:1,q};return escLook2(g,a,b,e,1,f>0?0:.10);}
// whichever of the machines is speaking leans into it: nobody in there is used to his weight. (his head is turned at the picture: toyTurns)
function toySpeaks(f){const g=(c,l)=>()=>({...f.guardBody(),crouch:c,lean:l}),h=()=>f.guardArm();f.action={t0:S.t,end:12,body:[{t:0,v:g(1,.02)},{t:.14,v:g(.985,.05),e:sstep},{t:.34,v:g(.985,.045)},{t:.62,v:g(.955,.17),e:sstep},{t:1.5,v:g(.96,.15),e:sstep},{t:2.3,v:g(1,.03),e:sstep},{t:12,v:g(1,.02)}],arm:[{t:0,v:h},{t:12,v:h}]};}
// (round to us a notch at a time, and each notch a little too far; his chin after it)
function toyTurns(i,t){const W=S.ball.watch,a=W&&W.said[i];if(a==null)return null;const u=t-a,n=(v,d)=>{const k=clamp(u>v?(u-v)/d:0,0,1);return sstep(k)+.16*Math.sin(Math.PI*clamp((u-v)/(d*1.9),0,1))*(k>=.5?1:0);},back=1-sstep((u-2.6)/.5);return[(.30*n(.02,.11)+.26*n(.30,.12)+.14*n(.95,.10))*back,(.10*n(.30,.16)-.16*n(.62,.14)+.05*Math.sin(u*3.1)*sstep(u/.5))*back];}
// (walking up there: her own floor is under her, and not the landing below it)
const starOn=(way,t)=>{const g=Object.assign(manAt(way,t),{y:0});g.q.pole=[[-.25,-.9,.55],[-.25,-.9,-.55]];return g;},starOff=(a,b,u)=>{const g=escOff(a,b,u);if(u>0&&u<1)g.q.pole=[0,1].map(i=>courtMix(a.q.pole[i],b.q.pole[i],sstep(u)));return g;},starGait=B=>({B,wide:3.2,h:1,step:35,beat:.52});
function starPose(W,t){const B=W.B||(W.B=DANCE.bodyOf(S.ball.star,7.2)),o=starGait(B);if(W.from!=null)return starLeaves(W,B,t);if(!W.inn)W.inn=manWay([[STARRAIL.x+124,STARRAIL.d+46],[STARRAIL.x+40,STARRAIL.d+18],[STARRAIL.x,STARRAIL.d]],W.come,o);const st=starStand(W,B,t);
  if(W.go!=null&&t>W.go){const out=W.out||(W.out=manWay([[STARRAIL.x,STARRAIL.d],[STARRAIL.x+34,STARRAIL.d+34],[STARRAIL.x+190,STARRAIL.d+50]],W.go+.30,Object.assign({},o,{beat:.42}))),g=starOn(out,t);return starOff(st,escLook(g,escOut(g,DANCE.madd(g.q.head,[1,-.05,0],60))),(t-W.go)/.78);}
  if(t<W.come+8){const end=W.come+W.inn.end,u=(t-end+.60)/1.05;if(u<1){const g=escLook(starOn(W.inn,t),[STARRAIL.x-40,150-STARRAIL.y,-90],.8);return u>0?starOff(g,st,u):g;}}return st;}
// one hand at her hip and her weight on that side; she lets go of them with her eyes last
function starLeaves(W,B,t){const u=t-W.from,h0=3.06*B.sz+B.heel,br=Math.sin(t*1.5),[x,d]=TUI_AT,q=standPose(B,{drop:2.2+.4*br,pz:-2.2+.4*Math.sin(t*.7),lean:.02,ts:-.06,A:[[3,h0,6],[-2.6,h0,-4.4]],R:[3,9,-46],L:[-3,13,-34]});courtHands(q,HANDS_OF.side[0],courtHd([.55,-.70,.46],[-.28,-.28,.90],.35));q.pole=[[-.25,-.9,.55],[-.35,-.45,-.95]];
  const at=[450,90-BALL.land.h,-90],st=escLook({x,z:-d,y:0,yaw:Math.PI*.66,h:1,q},at),way=W.way||(W.way=manWay([[x,d],[x-52,d+14],[x-250,d+26]],W.from+.42,starGait(B))),w=starOn(way,t);escLook2(w,at,escOut(w,DANCE.madd(w.q.head,[1,.06,0],60)),sstep((u-1.0)/.7));return starOff(st,w,(u-.22)/.80);}
const starWatch=t=>{const W=S.ball.watch,g=courtFlow(u=>starPose(W,u),t,{s:1,twist:.16,calm:W.green!=null?1:0}),q=g.q,
  // (her eyes get there before her head does: where she would be looking in a tenth of a second, less where her head is turned now)
  way=(p,o,y)=>{const v=DANCE.nrm(DANCE.sub(p,o)),c=Math.cos(y),n=Math.sin(y);return[Math.atan2(v[0]*n+v[2]*c,v[0]*c-v[2]*n),Math.asin(clamp(v[1],-1,1))];},N=starPose(W,t+.10),e=way(N.q.look,N.q.head,N.yaw-g.yaw),h=way(q.look,q.head,0);q.eyes=[clamp(Math.atan2(Math.sin(e[0]-h[0]),Math.cos(e[0]-h[0])),-.5,.5),clamp(e[1]-h[1],-.35,.3)];return courtSet(g.q,g.x,W.from!=null?BALL.land.h:STARRAIL.y,-g.z,g.yaw);};

// ---------- scene 11: the dance battle ----------
const VOICE=TOYNAME.join(' and '),TOYVOICE='#86f5a0';   // (somebody else's voice, out of both of them at once)
Object.assign(BALLSAYS,{hack:[VOICE,'Every ball needs its entertainment.'],debts:[TOYNAME[0],'Please settle your debts.'],nothing:[TOYNAME[1],'Thank you for nothing.'],green:[[LADY,'That green. I have seen that green.'],[HERO_NAME,'A friend of yours?'],[LADY,'No.']],waltzing:[[HERO_NAME,'They are waltzing.'],[LADY,'Then we shall not.']],
  // (what she says of it after, by how much of it he was there for)
  steps:{good:'Much better than your waltz. Thank you for the help.',fair:'Better than your waltz. You only trod on me once.',poor:'You trod on me. Twice. Thank you for the help.'}});
const tint=(v,dur)=>(function*(){const B=S.ball,a=[B.lookK||0,B.lookG||0],t0=S.t;yield* until(()=>{const u=sstep((S.t-t0)/dur);B.lookK=lerp(a[0],v[0],u);B.lookG=lerp(a[1],v[1],u);return S.t-t0>=dur;},dur+.2);B.lookK=v[0];B.lookG=v[1];})();
function* danceBattle(sv){const K=hero(),B=S.ball,L=B.lady,V=toyTwo(),T=BALLSAYS,x=SPOT.x,d=SPOT.d,dv=d+SPOT.far;letter(1);S.arena=ARENAS.ballroom;sv.sameX=x;
  for(const f of[K,L,...V]){f.guarding=f.counter=false;f.action=null;f.intent=null;if(f.downed)standUp(f);f.zMax=null;}
  for(const f of V){f.npc=true;if(f.stalled==null)f.stalled=S.t-9;}
  // both of them have stopped. it is quiet
  V.forEach((f,i)=>{putAt(f,x+(i?62:-62),dv,i?-1:1);f.action=kneelAction(f);f.action.t0=S.t-3;});putAt(K,x-104,d+44,1);putAt(L,x+104,d+44,-1);K.stow=L.stow=false;B.dark=true;
  ballCam(x,460,2.2,{xn:x,wn:300,band:[80,470]});yield* ballShot('h_dark',1.9,(function*(){yield* wait(.5);S.hooks.ball('toy','creak');})());
  // and then somebody else is in there
  B.dark=false;B.hack={t0:S.t+.35};S.hooks.sound('hex_charge',.8,{delay:.3});yield* all(ballShot('h_eyes',1.35),(function*(){yield* wait(.4);S.hooks.sound('eye_light',1);yield* wait(.3);S.hooks.sound('fizzle',.7);})());
  const up=(f,i)=>(function*(){yield* wait(.10+i*.24);S.hooks.sound('clang_light',1);const g=c=>()=>({...f.guardBody(),crouch:c,lean:c<.8?.4:.02}),h=()=>f.guardArm();f.action={t0:S.t,end:9,body:[{t:0,v:g(.60)},{t:.10,v:g(.76)},{t:.34,v:g(.76)},{t:.42,v:g(.90)},{t:.62,v:g(.90)},{t:.70,v:g(1.0)},{t:9,v:g(1.0)}],arm:[{t:0,v:()=>({hand:{sh:[.42*f.arm,.78*f.arm]},wAng:.9,off:{sh:[.30*f.arm,.86*f.arm]},tilt:.5})},{t:.7,v:h},{t:9,v:h}]};yield* wait(.36);S.hooks.sound('clang_light',.8);})();
  ufilm('h_rise',3.0);yield* all(tint([0,1],.9),up(V[0],0),up(V[1],1),says(T.hack,{timed:true,dur:2.6,col:TOYVOICE}),wait(2.6));
  // what they say next is for somebody else, and she hears it: up at the rail she has been enjoying this. She is frightened, and not surprised, and it is not them she looks at: it is the room
  const W=starWatches();ufilm('h_star',1.8);yield* wait(.55);W.green=S.t;B.star.feel={m:'afraid',k:.62,in:.22};yield* wait(1.25);
  W.said[0]=S.t+.10;toySpeaks(V[0]);ufilm('h_debts',2.2);yield* says(T.debts,{dur:1.7,col:TOYVOICE});W.said[1]=S.t+.10;toySpeaks(V[1]);ufilm('h_nothing',2.0);yield* says(T.nothing,{dur:1.5,col:TOYVOICE});
  W.search=S.t+.30;B.star.feel={m:'afraid',k:.95,in:.5};yield* ballShot('h_search',3.6);
  // and Steeliea, who knows that green, looks up, and sees that she knows it too
  ufilm('h_lady',3);yield* says(T.green[0]);W.up=S.t+.28;W.meet=S.t+1.88;yield* ballShot('h_up',2.0);yield* ballShot('h_meet',1.5);W.go=S.t;yield* ballShot('h_leave',1.75);B.star.gone=true;
  ufilm('h_him',2);yield* says(T.green[1],{dur:1.5});W.down=S.t+.55;yield* ballShot('h_empty',1.35);W.up=null;ufilm('h_lady2',1.6);yield* says(T.green[2],{dur:1.1,gap:.35});starGone();
  // they bow to each other
  battleOn();const D=B.dance;tapStart(BATTLE_NOTES,{hits:battleHit,miss:battleMiss});sv.tap=TAP.on;
  const shots=[[0,'v_bow'],[3.1,'v_two'],[6,'v_sweep'],[12,'s_prowl'],[20,'v_chop'],[26,'s_roll'],[34,'v_reap'],[40,'s_twirl'],[48,'v_mill'],[54,'s_dip'],[LAST_BLOW-.06,'s_blow'],[LAST_BLOW+2.7,'s_end'],[62,null]],light=PARTS.filter(p=>p.kind==='ask'||p.kind==='go').map(p=>(function*(){yield* untilBeat(p.b0-.3);yield* tint(p.kind==='ask'?[0,1]:[1,0],.38);})());
  yield* all(cutOnBeats(shots,D.map),...light,saysAt(.6,T.waltzing[0],1.4),saysAt(3.2,T.waltzing[1],1.5),(function*(){yield* untilBeat(LAST_BLOW);battleKill(sv);yield* untilBeat(LAST_BLOW+1.45);battleFall();})());
  // (and he brings her up out of it, as he did)
  S.hooks.ball('music',null);yield* all(tint([0,0],1.4),cutOnBeats([[62,'t_up'],[66,null]],D.map));sv.tap=null;tapStop();battleOff();settleDance(K,L);
  yield* sameAfter(sv);}
// her thanks, and she goes (as sameSteps ends, sk_ball.js: the same shots, and what she says is by how he danced)
function* sameAfter(sv){const K=hero(),B=S.ball,L=B.lady,T=BALLSAYS,x=sv.sameX,d=SAME_D,q=sv.steps==null?1:sv.steps;putAt(K,x-30,d,1);putAt(L,x+34,d,-1);K.facing=1;L.facing=-1;stowBlade(K);standEasy(K);standEasy(L);L.stow=true;ufilm('t_thanks',3.4);yield* says([LADY,T.steps[q>=.85?'good':q>=.5?'fair':'poor']]);ufilm('t_around',3);yield* says(T.thanks[1]);
  ballCam(x+120,620,1.4,{xn:x+70,wn:360,band:[40,470]});yield* ballShot('t_go',2.6,goTo(L,x+430,130,150,{direct:true}));ufilm('t_grin',2.2);yield* wait(2.2);battleDone(sv);
  yield* filmHome({x:x+60,w:780,xn:x+30,wn:430,x1:BALL.x1+70},{u:[.42,-.2],high:88,off:210});}
// the two dances of it, on the one map
function battleOn(){const K=hero(),B=S.ball,L=B.lady,V=toyTwo(),x=SPOT.x,z=-SPOT.d,W=o=>o.map(k=>[k[0],k[1],k[2],k[3]+TPI]),St=DANCE_STEPS;
  const own={m:{'twirl#6':{at:[[0,-27,0,HPI],[.9,-24,0,.4],[1.6,-24,-2,0],[3,-24,-4,.05],[5,-22,0,0],[6.5,-20,0,0],[8,-17,-2,0]]}},w:{'twirl#6':{at:[[0,27,0,-HPI],[1.1,24,-1,-1.5],[1.6,22,0,-1.0],[2,22,0,-.3],[2.5,22,0,.7],[3,22,0,1.8],[3.5,22,0,3.05],[4,22,0,4.3],[4.6,22,0,5.6],[5.3,21,0,TPI],[6.5,18,1,TPI],[8,15,2,TPI]]},'dip#8':{at:W(St.dip.w.at)},'rise#9':{at:W(St.rise.w.at)}}};
  const D=ballDance('battle',['watch',...ROUNDS.flatMap(R=>[R.ward,R.go]),'rise'],BATTLE_MAP,{m:DANCE.bodyOf(K),w:DANCE.bodyOf(L,LADY_HEEL),own,x,z,turn:0});void D;
  B.dance.pose=battlePair;B.foes={D:DANCE.danceNew(['tbow',...ROUNDS.flatMap((R,i)=>[R.ask,'treel'])],{m:DANCE.bodyOf(V[0],TOYHEEL[0]),w:DANCE.bodyOf(V[1],TOYHEEL[1]),x,z:z-SPOT.far,turn:0}),V};
  B.jolts=[];B.fx=[];dancePin(K,'m');dancePin(L,'w');V.forEach((f,i)=>{f.action=null;toyPin(f,i);});K.stow=L.stow=false;S.hooks.ball('music','battle');}
const TOYHEEL=[4,4];
function battleOff(){const B=S.ball,K=hero(),L=B.lady;B.dance=null;B.foes=null;B.jolts=null;B.fx=null;K.pin=L.pin=null;for(const f of toyTwo())f.pin=null;}

// ---------- what comes of a tap ----------
// a blow of theirs, landed: from the one of them who struck to the warrior it was for. (B.fx: {t0, a, b: from and to in the room, who, q}: drawn by the film)
function battleHit(n){const B=S.ball,b=ballBeat();if(!B.foes||B.foes.stop!=null||n.b>=LAST_BLOW-.01)return;const V=B.foes.V;
  if(n.kind==='dodge'){S.hooks.sound('swoosh',2.4);return;}
  const i=n.k%2,who=(n.k+n.part.i)%2?'w':'m',Q=battleToys(b,S.t)[i?'w':'m'],P=battlePair(B.dance.D,b,S.t)[who],f=V[i],to=[Q.C[0]+(i?14:-14),Q.C[1]-10-(n.k%3)*9,Q.C[2]+16];
  B.fx.push({t0:S.t,a:P.H[0].slice(),b:to,who,q:n.q,s:n.k%2?1:-1});if(B.fx.length>10)B.fx.shift();jolt(i?1:0,[i?7:-7,-3,-26*n.q]);jolt(i?0:1,[0,-1,-7*n.q]);
  {f.hp=Math.max(2,Math.round(f.hp-toyThird(f)*(n.q===1?.095:.065)));S.hooks.sound('hit',n.q===1?26:16,{A:who==='m'?hero():B.lady,D:f});S.shake=Math.max(S.shake,n.q===1?5:3);}}
function battleMiss(n){const B=S.ball,K=hero();if(!B.foes||B.foes.stop!=null||n.b>=LAST_BLOW-.01)return;if(n.kind!=='dodge'){const b=ballBeat(),i=n.k%2,Q=battleToys(b,S.t)[i?'w':'m'];B.fx.push({t0:S.t,b:[Q.C[0]+(i?10:-10),Q.C[1]-4,Q.C[2]+22],q:0});S.hooks.sound('clang_light',.7);return;}
  // (it finds one of them: a knock and a little of his strength, and never the last of it)
  const w=n.k%2?'w':'m',P=battlePair(B.dance.D,ballBeat(),S.t)[w];jolt(w,[n.k%2?20:-20,-8,26]);B.fx.push({t0:S.t,b:[P.C[0],P.C[1]-6,P.C[2]-10],q:0,hurt:true});B.hurt=S.t;S.shake=Math.max(S.shake,7);S.hooks.sound('hit',12,{A:B.foes.V[n.k%2],D:w==='m'?K:B.lady});
  if(w==='m')K.hp=Math.max(Math.ceil(K.maxHp*.2),K.hp-4);else B.lady.hp=Math.max(20,B.lady.hp-6);S.hooks.status();}
// how much of it he was there for, 0 to 1
function battleScore(T){const L=T?T.notes.filter(n=>n.b<LAST_BLOW-.01):[];return L.length?L.reduce((a,n)=>a+(n.st==='hit'?n.q===1?1:.85:0),0)/L.length:1;}
// the dip's last beat: both of them, with one stroke, and the music stops on it. They stand there a moment as they were, their light going; and then they come down
function battleKill(sv){const B=S.ball,F=B.foes,b=ballBeat();if(!F)return;const Q=battleToys(b,S.t),z=-SPOT.d-SPOT.far,T=TAP.on;sv.steps=battleScore(T);if(T)T.over=S.t;F.stop=b;F.cut=S.t;
  B.fx.push({t0:S.t,a:[SPOT.x-165,96,z+34],m:[SPOT.x-10,100,z+80],b:[SPOT.x+170,150,z+10],who:'m',q:2,s:1});for(const[k,q]of[Q.m,Q.w].entries())B.fx.push({t0:S.t+.10+k*.07,b:[q.C[0],q.C[1]-8,q.C[2]+20],q:2});
  S.hooks.ball('music',null);S.slowT=Math.max(S.slowT,.45);S.freeze=Math.max(S.freeze,.08);S.shake=Math.max(S.shake,12);S.hooks.sound('crit',44);for(const f of F.V)f.hp=0.5;}
function battleFall(){const B=S.ball,V=toyTwo().filter(f=>!f.dead);B.foes=null;V.forEach((f,i)=>{const c=f.p[CHE];f.pin=null;f.npc=false;f.stalled=null;f.hp=1;sparks({x:c.x,y:c.y},34,'#a8ffb8',f.dep);sparks({x:c.x,y:c.y+40},20,'#fff1c9',f.dep);dust(c.x,GB,2.0,f.dep);sceneKill(f,i?1:-1);});S.shake=Math.max(S.shake,14);S.hooks.sound('boom',.8);S.hooks.sound('thud',700,{delay:.25});S.hooks.sound('debris_rattle',1,{delay:.3});}
// after it, watched or skipped
function battleDone(sv){const K=hero(),B=S.ball,L=B.lady,x=sv.sameX??(sv.sameX=SPOT.x);if(TAP.on)sv.steps=sv.steps??1;tapStop();battleOff();B.hack=B.hack||{t0:S.t-9};B.dark=false;B.lookG=0;starGone();B.hurt=null;for(const f of toyTwo()){f.npc=false;f.stalled=null;f.action=null;f.zMax=null;if(!f.dead){putAt(f,x+(f.name===TOYNAME[1]?86:-86),30,1);f.hp=1;sceneKill(f,1);}}sameDone(sv);}
// it is asked before every turn, as it was: both of them down to a third
{const P=SET_PIECES.find(p=>p.stage==='duet'&&p.key==='same');P.due=()=>{const V=toyTwo().filter(f=>!f.dead),K=hero(),L=S.F.find(f=>f.ally);return V.length>0&&V.every(f=>(f.stalled!=null||f.hp<=toyThird(f))&&!f.clinch)&&!K.dead&&!K.clinch&&!!L&&!L.dead&&!L.clinch&&!S.ball.fly;};P.run=danceBattle;P.skip=battleDone;}
// ===== BATTLE END =====
