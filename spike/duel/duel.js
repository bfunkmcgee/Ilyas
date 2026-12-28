// ===== THE NEW FIGHT RULES, A TRIAL (28 Dec; in the page on the branch claude/combat-phrases only, not in test_page.html) =====
// Asked for after the whole of the fighting was gone through: the four commands did nearly the same damage for their time, a fight
// stopped for a choice every two seconds, the Sareth cut had no rule of its own, and what his skill added could not be seen. Tried in
// one fight, the dining room, against the game's own rules (Options, "New fight rules"). What it is:
//   Commands   each has one job. Slash: damage, on a man who is set. Overhead: breaks a guard. Thrust: into a man who is open.
//              Sweep: puts a man down as he comes in. The right one hits more often and does its job; the wrong one is mostly stopped.
//   His state  what an enemy is in, shown over him and read from what he is really doing:
//                guard    he covers up: a blow has just landed on him or been stopped by him, he gave ground, or he is a keeper
//                open     his own blow came to nothing, his guard was broken, he is broken, dazed or off balance
//                coming   he means to strike and has to cross the floor to do it
//                set      none of these
//   The Sareth cut   Flow is its own: every takedown and break makes his next blow harder and its sequence
//              longer, and carries him on to the next man, once a turn, twice from Flow 3, three times from 5. A blow that lands
//              on him ends it.
//   Rank       his rank in the style is his skill, and nothing else adds to it. Options can set it by hand, to look at.
//   The whip   no stances. Out past his reach every command is the whip's, with no run in and no stop-hit; near, the blade; inside his
//              reach, the hilt.
//   Follow-ups gone, but for one timed choice a turn: which blow to carry on with. A Counter cuts back by itself, and so does the point
//              put out in front of a man who closes. Everything else a blow used to open is the man's state on his next turn.
// Every number is in N. The numbers of a blow are entries in RULES (src 'New rules'); what is wrapped is what an exchange is in hand for.
(function(){
'use strict';
const G=typeof window!=='undefined'?window:globalThis;
const N={
  // to hit, and times the damage, by the state he is in and the command
  m:{guard:{slash:[-5,.8],thrust:[-5,.8],sweep:[-3,.9],overhead:[4,1.15]},
     open:{slash:[2,1],thrust:[5,1.9],sweep:[2,1],overhead:[1,1]},
     coming:{slash:[-1,.9],thrust:[-1,.9],sweep:[5,1.2],overhead:[-4,1]},
     set:{slash:[3,1.35],thrust:[-2,.9],sweep:[-3,.9],overhead:[-2,.9]}},
  run:2,runMax:4,            // Flow: this much on each blow that lands, for each one in the count, up to runMax of them
  carry:[1,3,5],             // how many times a turn he carries on: at any count, from the second number, from the third
  near:16,                   // the whip: how far past his striking distance it takes over from the blade
  reach:200,                 // the whip: how far past his striking distance it still reaches; and how far off the next man may be
  foe:{hp:1.35,dmg:1.8},      // the men in the room, for this trial: one of them is worth three good blows, and what he lands is felt
  brk:30};                   // tempo a broken guard costs the man, over the game's own 15
const JOB={slash:'Damage',overhead:'Breaks a guard',thrust:'Punishes an opening',sweep:'Puts him down'};
const BEST={guard:'overhead',open:'thrust',coming:'sweep',set:'slash'};
const WORD={guard:'Guard up',open:'Open',coming:'Coming in',set:'Set',down:'Down'};
const WHY={guard:{slash:'his guard is up',thrust:'his guard is up',sweep:'his guard is up',overhead:'down through his guard'},
  open:{slash:'he is open',thrust:'straight into the opening',sweep:'he is open',overhead:'he is open'},
  coming:{slash:'he is moving',thrust:'he is moving',sweep:'his legs, as he comes',overhead:'too slow for a man coming in'},
  set:{slash:'he is set, and in reach',thrust:'nothing is open',sweep:'he sees it coming',overhead:'nothing to break'}};
const DU=G.DUEL={on:true,want:true,stages:['dining'],lab:false,rank:0,pol:'match',N,JOB,BEST,WORD,carry:0,stat:{}};
const live=()=>DU.on&&!!S.F[0]&&(S.story?DU.stages.includes(S.story.key):DU.lab);DU.live=live;
const mine=f=>live()&&f===hero()&&f.weaponKey==='elven'&&!f.wp.improv;
const foe=D=>!!D&&D.team===1&&!D.npc&&!D.dead;

// ---------- what state he is in ----------
function read(D){if(!foe(D))return null;if(D.downed)return'down';if(D.broken)return'open';if(D._du)return D._du;
  if(D.posture==='off'||D.daze)return'open';
  const K=hero(),it=D.intent;if(it&&ATTACKS.includes(it.cmd)&&Math.abs(D.station-K.station)-engageGap(D,K)>APPROACH_FREE)return'coming';return'set';}
// (from the moment he strikes until the exchange is over a man is in the state the player saw, or the one the blow has just put him in)
const state=D=>D&&D._duS&&!D.downed?D._duS:read(D);DU.state=state;
function put(D,s){D._du=s;if(D._duS)D._duS=s||'set';}
// (the switch takes hold as a fight starts, not in the middle of one)
// (and he comes in past the first screen, not up to it: the first blow of the fight would have to go round it)
V11.duelStart.push(()=>{DU.on=DU.want;const st=STAGES.find(q=>q.key==='dining');if(st&&st.spawn)st.spawn[0]=DU.on?[320,150]:[250,104];for(const f of S.F)if(f){f._du=f.team===1&&f.temper==='keeper'?'guard':null;f._duS=null;f._duUp=false;}DU.carry=0;DU.stat={own:0,ans:0,carry:0,auto:0};
  {const K=hero();if(K&&K._du0!=null){K.skill=K._du0;K._du0=null;}}   // (his own skill again, in whatever fight comes after)
  if(live()){const K=hero();K._du0=K.skill;K.skill=DU.rank||DU.rankNow();for(const f of S.F)if(f&&f.team===1&&!f.npc){f.maxHp=Math.round(f.maxHp*N.foe.hp);f.hp=f.maxHp;}}});
DU.rankNow=()=>clamp(Math.floor((styleLevelFor(hero(),'sareth')-1)/4)+1,1,5);
V11.turnStart.push(i=>{const f=S.F[i];if(!live()||!f)return;for(const q of S.F)q._duS=null;
  if(f===hero()){DU.carry=0;DU.stat.own++;return;}
  if(f.team!==1)return;if(f._du==='open')f._du=null;if(f.downed)f._duUp=true;});
V11.exchangeEnd.push(()=>{if(!live())return;for(const f of S.F){f._duS=null;if(f._duUp&&!f.downed&&!f.dead){f._duUp=false;f._du='guard';}}});
{const cm=command;command=function(i,c){const A=S.F[i];if(live()&&A){if(A===hero())for(const f of foes())f._duS=read(f);
    else if(A.team===1&&['wait','withdraw','sidestep'].includes(c))A._du='guard';}return cm.apply(this,arguments);};}
// a blow has come to something, or to nothing: what that does to the man
{const ap=applyImpact;applyImpact=function(ex,A,D,res){const on=live()&&ATTACKS.includes(res.kind),was=on&&foe(D)?state(D):null,q=ap.apply(this,arguments);if(!on)return q;
  const land=res.out==='hit'||res.out==='crit',K=hero();
  if(A===K&&D.team===1&&!D.dead){
    if(D.downed)put(D,null);
    else if(res.guardBreak){put(D,'open');D.ready+=N.brk;}
    else put(D,land||res.out==='block'?'guard':null);}
  else if(D===K&&A.team===1){put(A,land?null:'open');if(!land&&!A.dead&&!A.downed)popup(A,'Open','#ff9d7a',null,19);}
  return q;};}

// ---------- the numbers of his blows ----------
const at=x=>mine(x.A)&&foe(x.D)&&ATTACKS.includes(x.kind)&&!x.D.downed&&!(x.T&&(x.T.dirty||x.T.stop));
RULES.add({id:'duel.match',src:'New rules',on:'attack',to:'hit',when:at,mod:x=>{const s=state(x.D),m=N.m[s];return m?[WHY[s][x.kind],m[x.kind][0]]:null;}});
RULES.add({id:'duel.blow',src:'New rules',on:'dmg',when:at,edit:x=>{const r=x.r,s=state(x.D),m=N.m[s];if(!m)return;const land=r.out==='hit'||r.out==='crit',d0=r.dmg,n=chainSt().live?Math.min(N.runMax,chainSt().n):0;
  if(x.kind==='overhead'&&s==='guard'&&(land||r.out==='block'))r.guardBreak=true;
  if(!land)return;r.dmg=Math.max(1,Math.round(r.dmg*m[x.kind][1])+N.run*n);
  const dead=x.D.hp-r.dmg<=0;
  if(x.kind==='sweep'&&s==='coming'&&!dead)r.kd=true;
  // (which end a killing blow gets was picked before this changed how hard it lands)
  if(dead&&!(r.tech&&r.tech.fin)){const F=pickFinisher(x.A,x.D,x.kind,r.tech);r.tech={...r.tech,fin:F||{type:'none',knock:1}};}
  else if(!dead&&r.tech&&r.tech.fin)r.tech={...r.tech,fin:null};
  return[WHY[s][x.kind]+(n?', and Flow ×'+n:''),r.dmg-d0];}});
RULES.add({id:'duel.foe',src:'New rules',on:'dmg',when:x=>live()&&x.D===hero()&&!!x.A&&x.A.team===1,edit:x=>{const d0=x.r.dmg;if(!d0)return;x.r.dmg=Math.round(d0*N.foe.dmg);return['the room is harder',x.r.dmg-d0];}});
RULES.add({id:'duel.whip.near',src:'New rules',on:'approach',label:'the whip needs no run in',when:x=>mine(x.A)&&ATTACKS.includes(x.cmd)&&whipOK(x.A,x.D),set:0});

// ---------- the whip, the blade and the hilt: by how far off he is ----------
function whipOK(A,D){if(!A||!D||A.weaponKey!=='elven'||D.dead||D.downed||A.clinch||A.downed||D.clinch)return false;const g=lashGap(A,D);
  return g>N.near&&g<=N.reach&&!tableBetween(A,D)&&!(S.divs.length&&divBetween(A,D));}
DU.whipOK=whipOK;
const WHIP={slash:['Whipcrack','chest'],overhead:['High crack',null],thrust:['Lash dart','chest'],sweep:['Ankle wrap','shin']};
// (his technique with the stances and the old two-man strokes and flourishes standing down: those are whole blows of their own, and a
// sequence is made of its own)
{const so=stanceOn;stanceOn=function(f){return live()&&f===hero()?false:so.apply(this,arguments);};}
for(const k of['flourish','whirlPartner','cleavePartner','backThrustInfo'])eval('{const f0='+k+';'+k+'=function(A){return live()&&A===hero()?null:f0.apply(this,arguments);};}');
{const hc=haftCutOK;haftCutOK=function(A){return mine(A)?false:hc.apply(this,arguments);};}
{const lr=lashReady;lashReady=function(A){return mine(A)?false:lr.apply(this,arguments);};}
{const pt=pickTechnique;pickTechnique=function(A,D,kind){const T=pt.apply(this,arguments);if(!mine(A)||!foe(D)||D.downed||!WHIP[kind]||!whipOK(A,D))return T;const W=WHIP[kind];
  return{...T,key:'whip',name:W[0],why:'He is out of reach of the blade, so the segments come loose and the whip goes to him.',tags:['Whip'],acc:0,dmg:1,cost:0,along:null,ang:null,amp:1,overlap:0,reach:null,anchor:W[1],kick:false,vault:false,around:null,
    rising:false,descend:false,windCap:null,passing:false,flair:null,multi:null,knock:.15,kdEase:0,lash:true,move:true,wh:true,hook:kind==='overhead',recov:false};};}
{const sh=stopHitFor;stopHitFor=function(A,D,cmd){return mine(A)&&ATTACKS.includes(cmd)&&whipOK(A,D)?false:sh.apply(this,arguments);};}

// ---------- follow-ups: one timed choice a turn, and the rest is the man's state ----------
const cap=()=>{const n=chainSt().n;return 1+(n>=N.carry[1]?1:0)+(n>=N.carry[2]?1:0);};
{const co=considerOpening;considerOpening=function(ex,f,opp,src){if(!live()||f!==hero()||!foe(opp)||f.clinch||opp.clinch||src==='turn'||src==='clinch'||src==='gang')return co.apply(this,arguments);
  if(src==='counter'||src==='stop'){const q=co.apply(this,arguments);if(ex.openAt!=null)ex.duAuto=true;return q;}
  if(src==='broken'){if(opp.broken)opp.broken.paid=true;put(opp,'open');}};}
{const cf=considerFlow;considerFlow=function(ex,f){if(live()&&f===hero()&&DU.carry>=cap())return;return cf.apply(this,arguments);};}
{const ct=chainTarget;chainTarget=function(A){const r=CHAIN.reach;if(live()&&A===hero())CHAIN.reach=N.reach-40;try{return ct.apply(this,arguments);}finally{CHAIN.reach=r;}};}
// the blow that suits the man in front of him, if he can throw it
function suits(A,D,ok){const s=state(D);if(s==='down')return ok('thrust')?'thrust':ok('overhead')?'overhead':null;const k=BEST[s];return k&&ok(k)?k:['slash','thrust','overhead','sweep'].find(ok)||null;}
DU.suits=(A,D)=>suits(A,D,k=>cmdValid(A,D,k));
const linkPick=o=>{const ch=openingChoices(o),ok=k=>ch.includes(k)&&openValid(o,k);return o.source==='stop'&&ok('thrust')?'thrust':suits(o.f,o.opp,ok)||'hold';};
{const so=startOpening;startOpening=function(ex,f){const auto=ex.duAuto;ex.duAuto=false;const q=so.apply(this,arguments),o=S.opening;if(!live()||!o||o.f!==hero()||o.source==='react'||o.f.clinch)return q;
  if(o.source==='flow')DU.carry++;
  if(auto||o.source==='stop'||(o.source==='flow'&&DU.carry>1)){DU.stat.auto++;resolveOpening(linkPick(o));}else if(o.source==='flow')DU.stat.carry++;return q;};}
// (left alone, the chips take the blow that suits the man)
{const ao=aiOpening;aiOpening=function(o){return live()&&o&&o.f===hero()&&o.source!=='react'&&!o.f.clinch&&(o.source==='flow'||o.source==='stop'||o.source==='counter')?(DU.pol==='match'?linkPick(o):polPick(o.f,k=>openingChoices(o).includes(k)&&openValid(o,k))||ao.apply(this,arguments)):ao.apply(this,arguments);};}
{const h=S.hooks.react;S.hooks.react=function(D){if(live()&&D===hero())DU.stat.ans++;if(h)return h.apply(this,arguments);};}

// ---------- his rank, in the sequence (spike/phrase/phrase.js asks) ----------
// more: beats over what the moment gives him. A Novice throws the one blow and has nothing before it; a run of takedowns adds one, and
// then another. pace: how long each beat takes him. knows: what he has to have learned to do at all, by the least rank for it: the
// plain ones are everybody's.
DU.more=A=>{const n=chainSt().live?chainSt().n:0;return(A.skill<=1?-9:0)+(n>=2?1:0)+(n>=4?1:0);};
DU.pace=A=>[1.16,1.08,1.02,1,.97][clamp(A.skill,1,5)-1];
const LEARNED={2:['trade','hammer','hook','bind','boot','rush','slide','wcrack','wcross','wankle','back','fling','wreel'],
  3:['under','pommel','feint','stamp','wheel','lock','wrist','flick','rap','scythe','heel','rise','table','landed','fall','lay','tip','shield','cast','moonfall','leapt','kneels','hipup','hipcut','drawn','close','braced','around','lowhigh','underhim','heelpull','ringout','ring','wkeep','whold','wguard','wdart','wtrip','wfar','bent'],
  4:['bluff','barge','slip','grab','needles','feet','roll','skewer','drive','passing','rake','headoff','across','gone2','dart','again','ontoit','length','heeled','hauled','moon','thigh','wboth','wpoint'],
  5:['rain','round','throat','reaped','brow','wtake']};
const LEAST={};for(const r in LEARNED)for(const k of LEARNED[r])LEAST[k]=+r;DU.least=LEAST;
DU.knows=(A,k)=>A.skill>=(LEAST[k]||1);

// ---------- Ilyas on auto: he reads the man ----------
function polPick(A,ok){const L=ATTACKS.filter(ok);if(!L.length)return null;return DU.pol==='rand'?L[Math.floor(S.rng()*L.length)]:L.includes(DU.pol)?DU.pol:L[0];}
{const ac=aiChoice;aiChoice=function(i){const A=S.F[i];const was=ac.apply(this,arguments);if(!mine(A)||A.clinch||A.downed)return was;
  // whoever a blow would do most to: a man open, then a man who can be put down for good, then the nearest
  const L=foes().filter(f=>!f.walkIn&&!f.clinch&&!tableBetween(A,f)&&!(S.divs.length&&divBetween(A,f)));
  if(DU.pol==='match'&&L.length){const v=f=>{const s=read(f);return(s==='open'?60:s==='down'?90:0)+(f.hp<24?50:0)-Math.abs(f.station-A.station)*.35-Math.abs(f.lane-A.lane)*.3;};L.sort((a,b)=>v(b)-v(a));setTgt(A,L[0].idx);}
  const D=targetOf(A);if(!D)return was;const ok=k=>cmdValid(A,D,k);A.driveSel=null;
  return(DU.pol==='match'?suits(A,D,ok):polPick(A,ok))||was;};}
})();
