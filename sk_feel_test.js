// The feel of a fight (sk_feel.js): his flourishes not twice running, every version of every blow that has them, the special kills and
// what chooses them. What a blow did is the same with and without them, none of it throws the game's dice, a version keeps the
// blow's own beat (as near as the game's variants do), and every kill plays to its end on whoever it fits, with the man dead and the two of them on the stage.
const core=require('./sk_src.js')(process.argv[2]);
eval(core+`
(()=>{let nOk=0;const errs=[];let base=mulberry32(23),DICE=0,WANT=null;
const roll=()=>{DICE++;return base();};S.rng=roll;Math.random=roll;
const expect=(label,ok,extra)=>{if(ok)nOk++;else errs.push(label);console.log((ok?'ok   ':'FAIL ')+label+(extra!=null?'  '+extra:''));};
// a blow that hits (the die is picked to give it)
{const ra=resolveAttack;resolveAttack=function(A,D,kind,op,T){T=T||pickTechnique(A,D,kind);if(!WANT)return ra(A,D,kind,op,T);const want=WANT;WANT=null;
  const c=computeMods(A,D,kind,op,T);let pick=null;for(let v=19;v>1;v--)if(outcomeOf(v,v+c.bonus,c.def)===want){pick=v;break;}
  if(pick==null)return ra(A,D,kind,op,T);const save=S.rng;let first=true;S.rng=()=>{if(first){first=false;return(pick-.5)/20;}return roll();};const r=ra(A,D,kind,op,T);S.rng=save;return r;};}
aiReact=()=>null;let FLOURISH=0;styleRoll=()=>FLOURISH;const co=considerOpening,cf=considerFlow;considerOpening=()=>{};considerFlow=()=>{};considerGang=()=>{};
const MEN={man:{seed:7201,weapon:'sword',skill:3},knife:{seed:7261,weapon:'dagger',skill:3},goblin:{seed:8133,weapon:'boneclub',skill:2,beast:'goblin'},runt:{seed:8101,weapon:'shiv',skill:2,beast:'goblin'},lizard:{seed:6100,weapon:'glaive',skill:3,beast:'lizard'}};
// Ilyas with his own blade, and one or two set down for him
function setup(who,o={}){const m=MEN[who];S.t=0;S.freeze=S.slowT=0;S.arenaKey=o.ctx==='wall'?'wall':'street';S.auto=true;S.tableOn=false;S.divOn=false;S.cfg.n=o.two?2:1;S.cfg.crew=false;S.cfg.ally.on=false;S.introOn=false;base=mulberry32(o.seed||23);
  S.cfg.hero.weapon='elven';for(const f of S.cfg.foes)Object.assign(f,{seed:m.seed,weapon:m.weapon,skill:m.skill,temper:'plain'});
  S.F=[];rosterBuild();for(const f of S.F)if(f.team===1)f.beast=m.beast||null;initDuel();
  const K=S.F[0],D=S.F[1],E=S.F[2]||null;if(o.ctx==='table')buildTable(560,92);
  const x=o.ctx==='wall'?S.arena.wall-120:o.ctx==='table'?tableBox().l-74:460;
  const put=(f,px,z,fa)=>{f.station=px;f.lane=f.dep=f.stepDep=z;f.facing=fa;f.build();};
  put(D,x,92,o.back?1:-1);put(K,x-(o.gap||150),92,1);if(E)put(E,o.two==='far'?760:x+34,o.two==='far'?140:130,-1);
  if(o.stance)K.stance=o.stance;for(const f of S.F){f.maxHp=f.hp=f===D&&o.hp?o.hp:900;f.ready=1e9;}
  resyncSides();S.game.phase='held';S.game.ex=null;const face=()=>{if(o.back)D.facing=1;};
  if(o.down){knockDown(D);D.p[CHE].px-=1.2;D.knockUntil=S.t+99;for(let i=0;i<150;i++)simStep();}else for(let i=0;i<60;i++){simStep();face();}
  const g=S.game;g.phase='input';g.active=K.idx;g.aiAt=null;S.opening=null;g.ex=null;g.chain=null;for(const f of S.F){f.intent=null;f.foot=footMaxOf(f);f.reads={};f.sheath=null;f.arc=null;}face();setTgt(K,D.idx);if(o.off)K.posture='off';
  return{A:K,D,E};}
// one blow to the end of its exchange
function blow(st,kind){const{A,D}=st,d0=DICE;base=mulberry32(77);WANT='hit';const ok=command(A.idx,kind),ex=S.game.ex,P=ex&&ex.plan;WANT=null;if(!ok||!P)return{ok:false};
  const r={ok:true,P,ex,res:ex.res,dice:DICE-d0,nan:false,hp0:D.hp,far:0,impT:null,Timp:P.Timp,Td:P.Td,Tend:P.Tend};const t0=ex.t0;
  for(let n=0;n<120*8;n++){simStep();if(r.impT==null&&ex.impactDone){r.impT=S.t-t0;r.dmg=ex.res.dmg;}
    for(const f of[A,D])for(const q of f.p){if(!Number.isFinite(q.x+q.y))r.nan=true;r.far=Math.max(r.far,-q.x,q.x-W);}
    if(S.game.ex!==ex)break;}
  r.ended=S.game.ex!==ex;S.game.phase='held';for(let i=0;i<150;i++)simStep();r.A=A;r.D=D;r.feet=Math.abs((A.p[FTF].x+A.p[FTB].x)/2-A.station);return r;}
const off=fn=>{const s=[FEEL.fresh,FEEL.moves,FEEL.kills];FEEL.fresh=FEEL.moves=FEEL.kills=false;try{return fn();}finally{[FEEL.fresh,FEEL.moves,FEEL.kills]=s;}};

// ---------- every version of every blow that has them ----------
{const V=FEEL.VERS;let n=0,bad=[],beat=[],dice=[],moved=0;
  const need=k=>({cleave:{two:true},whirlwind:null})[k]||{};
  for(const key of Object.keys(V)){const B=V[key];if(!B.n||B.two==='behind')continue;const o={gap:B.gap,down:B.down,off:B.off,two:B.two==='beside'};FLOURISH=['whirl','spinsweep','leap','fleche'].includes(key)?0:1;S.animForce={combo:[]};
    for(const v of B.L){FEEL.forceVer=null;const a=off(()=>blow(setup('man',o),B.kind));FEEL.forceVer=v.k;FEEL.lastVer=null;const st=setup('man',o),r=blow(st,B.kind);n++;
      const id=key+':'+v.k;if(!r.ok||!a.ok){bad.push(id+' no blow');continue;}
      if(FEEL.lastVer!==id)bad.push(id+' came as '+FEEL.lastVer+' '+r.res.tech.key);if(r.nan||!r.ended||r.far>0||r.D.dead)bad.push(id+' '+JSON.stringify({nan:r.nan,ended:r.ended,far:r.far}));
      if(Math.abs(r.Timp-a.Timp)>.06||Math.abs((r.Td-r.Timp)-(a.Td-a.Timp))>1e-6||r.impT<r.Timp-.08||r.impT>r.Td+.1)beat.push(id+' '+[a.impT,r.impT].map(x=>x&&x.toFixed(3)));if(r.dice!==a.dice||r.res.dmg!==a.res.dmg)dice.push(id+' '+[a.dice,r.dice,a.res.dmg,r.res.dmg]);}}
  FEEL.forceVer=null;S.animForce=null;FLOURISH=0;
  expect('every version of a blow plays to its end, the man where he was',!bad.length&&n>=36,n+' versions'+(bad.length?': '+bad.join('; '):''));
  expect('each keeps the beat of the blow, within what the game moves it for its own variants, and lands inside the moment of its plan',!beat.length,beat.join('; ')||null);
  expect('and its dice and its damage',!dice.length,dice.join('; ')||null);}
{const seen=[];FLOURISH=1;const st=setup('man',{down:true,gap:90});for(let i=0;i<20&&seen.length<8;i++){FEEL.lastVer=null;st.D.downed=true;st.D.knockUntil=S.t+99;st.A.station=st.D.station-90;const g=S.game;g.phase='input';g.active=st.A.idx;g.ex=null;st.A.foot=footMaxOf(st.A);const r=blow(st,'slash');if(r.ok&&FEEL.lastVer&&FEEL.lastVer.startsWith('lowcut:'))seen.push(FEEL.lastVer.slice(7));}FLOURISH=0;
  expect('the version longest unseen comes next: four low cuts, four ways, before one comes again',seen.length>=8&&new Set(seen.slice(0,4)).size===4&&new Set(seen.slice(4,8)).size===4,seen.join(' '));}

// ---------- the special kills ----------
const KEYS=Object.keys(FEEL.KILLS),ctxOf=k=>{const K=FEEL.KILLS[k];return{ctx:K.ctx,back:K.ctx==='back',stance:K.ctx==='unbound'?'unbound':K.ctx==='close'?'close':null,down:!!K.down,gap:K.ctx==='unbound'?200:K.down?90:130,hp:1};};
{const bad=[],dice=[];let n=0;for(const who of Object.keys(MEN))for(const gore of who==='man'?['red','off']:['red'])for(const k of KEYS){const K=FEEL.KILLS[k];FLOURISH=1;
    if(who==='lizard'&&['haul','throw','wall','smash','table','edge','spine'].includes(k))continue;if(k==='own'&&who!=='man'&&who!=='knife')continue;
    S.gore=gore;const a=off(()=>blow(setup(who,ctxOf(k)),K.by[0]));FEEL.force=k;FEEL.lastKill=null;const r=blow(setup(who,ctxOf(k)),K.by[0]);n++;const id=who+'/'+k+(gore==='off'?'/no blood':'');
    if(!r.ok||FEEL.lastKill!==k){bad.push(id+' did not come '+(r.ok?r.res.tech.key:'no blow'));continue;}
    if(!r.D.dead||r.D.finType!=='feel'||r.D.finName!==K.n)bad.push(id+' he lives');if(r.nan||!r.ended||r.far>40)bad.push(id+' '+JSON.stringify({nan:r.nan,ended:r.ended,far:Math.round(r.far)}));
    if(r.A.dead||r.A.downed||r.feet>70||Math.abs(r.A.p[HEAD].y-r.A.gr(r.A.station))<90)bad.push(id+' how he is left '+Math.round(r.feet));
    if(a.ok&&(a.dice!==r.dice||a.res.dmg!==r.res.dmg))dice.push(id+' '+[a.dice,r.dice,a.res.dmg,r.res.dmg]);}
  FEEL.force=null;S.gore='red';
  expect('every special kill on everyone it fits: the man dead by it, the blow played out, Ilyas on his feet and both on the stage',!bad.length&&n>90,n+' kills'+(bad.length?': '+bad.join('; '):''));
  expect('the dice and the damage are the blow\\'s own',!dice.length,dice.slice(0,6).join('; ')||null);}
// ---------- what chooses them ----------
{const which=(o,kind,flow)=>{const st=setup('man',{hp:1,gap:130,two:'far',...o});if(flow){const c=chainSt();c.live=true;c.n=flow-1;c.f=st.A.idx;}FEEL.lastKill=null;const r=blow(st,kind||'thrust');return FEEL.lastKill;};FLOURISH=1;
  const T=k=>k&&(FEEL.KILLS[k].ctx||'x'+FEEL.KILLS[k].tier);
  expect('a first kill with nothing round them and another man to go is the plain one',which({})===null);
  expect('the last man standing gets one of the third count at the least',T(which({two:false}))==='x2');
  const got={wall:T(which({ctx:'wall'})),table:T(which({ctx:'table'})),back:T(which({back:true})),close:T(which({stance:'close'})),unbound:T(which({stance:'unbound',gap:200}))};
  expect('a wall, a table, a turned back, Close and Unbound each give their own, a first kill or not',Object.entries(got).every(([k,v])=>k===v),JSON.stringify(got));
  const by={2:new Set(),3:new Set(),5:new Set()};for(const n of[2,3,5])for(const kd of ATTACKS)by[n].add(T(which({},kd,n)));
  expect('and the Flow count its own: a second kill, a third, a fifth',[...by[2]].join()==='x1'&&[...by[3]].join()==='x2'&&[...by[5]].join()==='x3',JSON.stringify(Object.fromEntries(Object.entries(by).map(([k,v])=>[k,[...v]]))));
  FEEL.kills=false;const none=[which({ctx:'wall'}),which({},'thrust',5)];FEEL.kills=true;expect('none with the switch off',none.every(x=>x===null),none.join());}

// ---------- whole fights ----------
{considerOpening=co;considerFlow=cf;FLOURISH=0;let fights=0,kills=0,spins=0,twice=0,blows=0,lost=0;const seen=new Set();const fam=T=>T&&T.flair?(T.flair==='whirl'?'spin':T.flair):null;
  const pa=planAttack,L=[];planAttack=function(A,D,k,res){const r=pa.apply(this,arguments);if(A===S.F[0]&&!S.warming)L.push(r.feel?'kill':res.tech.key==='whirlwind'?'whirlwind':fam(res.tech)||'plain');return r;};
  for(const seed of[1,2,3,4,5,6]){L.length=0;S.arenaKey=seed%2?'street':'restaurant';S.auto=true;S.tableOn=true;S.cfg.n=3;S.cfg.crew=false;S.cfg.ally.on=false;base=mulberry32(seed*97);S.cfg.hero.weapon='elven';
    S.cfg.foes.forEach((f,i)=>Object.assign(f,{seed:7201+i*30,weapon:['sword','dagger','axe'][i%3],skill:2,temper:'plain'}));S.F=[];rosterBuild();initDuel();S.F[0].maxHp=S.F[0].hp=400;
    let n=0;for(;n<120*240&&S.game.phase!=='over';n++){simStep();if(S.opening&&n&1)tickOpening(1/60);for(const f of S.F)if(!Number.isFinite(f.p[PEL].x+f.p[PEL].y))lost++;}
    if(S.game.phase==='over')fights++;kills+=FEEL.stat.kills;blows+=L.length;for(const k of FEEL.used)seen.add(k);
    L.forEach((f,i)=>{if(f==='spin'||f==='leap'||f==='fleche'){spins++;if(L.slice(Math.max(0,i-2),i).some(q=>q===f||(f==='spin'&&q==='whirlwind')))twice++;}});}
  planAttack=pa;
  expect('six fights on auto are fought to their end',fights===6&&!lost,fights+' fights, '+blows+' blows');
  expect('with special kills in them, of several kinds',kills>=4&&seen.size>=4,kills+': '+[...seen].join(' '));
  expect('and no flourish within two blows of itself',spins>3&&twice===0,spins+' flourishes, '+twice);}
console.log(errs.length?'\\nFAILED '+errs.length+':\\n'+errs.join('\\n'):'\\nfeel: all '+nOk+' checks pass');if(errs.length)process.exit(1);
})();
`);
