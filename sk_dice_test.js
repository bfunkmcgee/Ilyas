// The game's dice (sk_core.js, SimDice; since V122): one seeded stream for the rules' rolls and for everything the physics scatters.
// A fight on auto, stepped the same way, is the same fight from the same seed and another from another; the game asks Math.random
// for nothing while it runs (Math.random is poisoned for one run); a check that puts its own Math.random in is given its sequence,
// as before; a stream put in for a while (the breach's resting pieces) leaves the fight's dice where they were.
// usage: node sk_dice_test.js
const core=require('./sk_src.js')(process.argv[2]);
eval(core+`
// (in a scope of its own: the game's names are all in this one)
(()=>{const errs=[],rep=[];
const expect=(label,cond,info)=>{rep.push((cond?'ok   ':'FAIL ')+label+(info?'  '+info:''));if(!cond)errs.push(label+(info?' ('+info+')':''));};
const NATIVE=Math.random;
// what a fight has come to: every fighter's joints, health and depth, the blood and the stains, the clock, the dice drawn
const sig=()=>{let h=2166136261>>>0;const add=v=>{const s=typeof v==='number'?v.toString(36):String(v);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}};
  add(S.t.toFixed(4));add(S.game.phase);add(S.game.turnNo);for(const f of S.F){add(f.hp);add(f.dep);add(f.dead);for(const q of f.p){if(q){add(q.x);add(q.y);}}}
  add(S.blood.length);add(S.stains.length);for(const b of S.blood){add(b.x);add(b.y);}return h.toString(16);};
// a lab fight, two a side, all four on auto, stepped as a 60 Hz screen steps it (two steps a frame, a prompt's clock a frame at a time)
const fight=(seed,steps)=>{S.arenaKey='street';S.introOn=false;S.tableOn=false;S.divOn=false;S.cfg.n=2;S.cfg.crew=false;S.cfg.ally.on=true;S.auto=true;S.allyAuto=true;
  if(seed!=null)S.seedNext=seed;S.t=0;S.F=[];rosterBuild();initDuel();const marks=[];
  for(let i=0;i<steps;i++){simStep();if(i&1){if(S.opening)tickOpening(1/60);}if(i%1200===1199)marks.push(sig());}
  marks.push(sig());return{marks,n:SimDice.n,seed:S.seed,turn:S.game.turnNo,dead:S.F.filter(f=>f.dead).length,blood:S.stains.length};};
const same=(a,b)=>a.marks.join()===b.marks.join();
const STEPS=7200;

// ---------- the game's own dice ----------
expect('the rules\\' handle is the seeded stream, and Math.random is the machine\\'s own here',S.rng===simRand&&simOwnDice()===true);
const a=fight(0x1F2E3D4C,STEPS),b=fight(0x1F2E3D4C,STEPS),c=fight(0x1F2E3D4D,STEPS);
expect('a fight takes the seed asked for',a.seed===0x1F2E3D4C&&c.seed===0x1F2E3D4D,a.seed.toString(16)+' '+c.seed.toString(16));
expect('the fight is a fight: turns taken, blood on the floor, dice drawn',a.turn>4&&a.blood>0&&a.n>200,JSON.stringify({turn:a.turn,stains:a.blood,drawn:a.n,dead:a.dead}));
expect('the same seed is the same fight, at every mark and in every dice drawn',same(a,b)&&a.n===b.n,a.marks.join(' ')+' | '+b.marks.join(' '));
expect('another seed is another fight',!same(a,c),c.marks.join(' '));
const d=fight(null,600),e=fight(null,600);
expect('with no seed asked for a fight takes one no fight has had',d.seed!==e.seed&&d.seed!=null&&e.seed!=null,d.seed.toString(16)+' '+e.seed.toString(16));
S.seedFixed=77;const f1=fight(null,600),f2=fight(123,600);S.seedFixed=null;
expect('a seed fixed for the visit is every fight\\'s',f1.seed===77&&f2.seed===77&&same(f1,f2));

// ---------- the game asks Math.random for nothing ----------
{let asked=0,threw=null;SimDice.own=true;Math.random=function(){asked++;throw new Error('Math.random asked by the game');};
  let p=null;try{p=fight(0x1F2E3D4C,STEPS);}catch(err){threw=String(err&&err.stack||err).split('\\n').slice(0,4).join(' | ');}finally{Math.random=NATIVE;SimDice.own=false;}
  expect('a whole fight with Math.random poisoned: never asked, and the same fight',!threw&&asked===0&&p&&same(a,p),threw||('asked '+asked));}

// ---------- a check's own dice ----------
{const run=()=>{const r=mulberry32(7);Math.random=r;S.rng=Math.random;try{const n0=SimDice.n,x=fight(null,2400);return{x,drew:SimDice.n-n0,own:simOwnDice()};}finally{Math.random=NATIVE;S.rng=simRand;}};
  const x=run(),y=run();
  expect('a check that puts its own Math.random in is given it: the game\\'s stream is not drawn from, the fight has no seed',x.own===false&&x.drew===0&&x.x.seed===null,JSON.stringify({own:x.own,drew:x.drew,seed:x.x.seed}));
  expect('and its seeded run is the same run twice',same(x.x,y.x),x.x.marks.join(' ')+' | '+y.x.marks.join(' '));
  expect('with the machine\\'s own Math.random back, the game\\'s dice are its own again',simOwnDice()===true);}

// ---------- a stream put in for a while ----------
if(typeof restPieces==='function'){simSeed(5);simRand();const n0=SimDice.n,s0=SimDice.s,P1=restPieces(6,100,200,10,40,42),P2=restPieces(6,100,200,10,40,42);
  const flat=P=>P.map(q=>[q.x,q.y,q.d,q.w,q.h,q.kind,q.ang].join(',')).join(';');
  expect('the breach\\'s resting pieces are the same every time, and leave the fight\\'s dice where they were',flat(P1)===flat(P2)&&P1.length===6&&SimDice.n===n0&&SimDice.s===s0&&SimDice.sub===null,flat(P1).slice(0,60));}
else expect('the breach\\'s resting pieces are in the build',false);

console.log(rep.join('\\n'));
if(errs.length){console.log('\\nFAILED '+errs.length+':\\n'+errs.join('\\n'));process.exit(1);}
console.log('\\ndice: all '+rep.length+' checks pass');})();
`);
