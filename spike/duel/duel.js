// ===== THE NEW FIGHT RULES (since V143: docs/how/combat-sequences.md; on the published page, not in test_page.html) =====
// Asked for after the whole of the fighting was gone through: the four commands did nearly the same damage for their time, a fight
// stopped for a choice every two seconds, the Sareth cut had no rule of its own, and what his skill added could not be seen. In
// one fight, the dining room (DUEL.stages); the others keep the game's own rules, and so does it with the switch off (Options, "New fight rules"). Its first form gave each state a man can be in
// one command that answers it; "always having one clear right choice makes things feel too linear", so in this one no command is an
// answer. Each is good at one thing and pays for it with another, and the state of the man only bends that:
//                damage          speed       balance    what else
//     Slash      fair            quick       1          nothing: the man still comes, but Ilyas is soon at it again
//     Thrust     the most        middling    3          nothing: a man it does not kill still comes
//     Overhead   good            slow        3          breaks a guard, stops a big blow, sets the man back; an open man goes down
//     Sweep      little          middling    2          puts down a man who is coming in, open or winding up; shakes who stands by him
//     Hold       none            quick       gives 2    harder to hit until his next turn; from a big blow he steps back, and it falls short
//   The clock  who acts before he does again depends on what he picks. It is the game's own (ready, actionCost); it is only shown now.
//   Balance    the game's own too: under 4 he is easier to hit, and at nothing he is Broken. Two come back each turn, so what costs 3 is
//              paid for later.
//   A man      guard   a blow has just landed on him or been stopped by him, he gave ground, or he is a keeper. Little gets through but an
//                      Overhead; a Sweep goes under it. He is a little slower to come from behind it.
//              open    his own blow came to nothing, his guard was broken, he is broken, dazed or off balance. For one blow: it can be
//                      spent on hurting him, on putting him down, or on time
//              coming  he means to strike and has to cross the floor to do it: he can be tripped, or run on to the point
//              wind    he spends a turn winding up, and the blow after it lands twice as hard. Killing him, breaking him, an Overhead that
//                      lands and putting him down stop it. Nothing else does, and a Parry is no good against it
//              set     none of these
//   Flow       it is spent, not had. A takedown, a break and a blow of theirs that comes to nothing give one each, three at most; a blow
//              that lands on him takes all of it. It goes into a blow all at once or not at all: each one is a blow more in the sequence,
//              and harder by a third.
//   Answers    to a blow of theirs, three and not five: the surest of the parry, the slip and the step back, which is his to know; the
//              Counter, riskier, and it cuts back; the Ward, the surest of all, for Aether. (To turn him too, when one of his own is behind him.)
//   The whip   no stances. Out past his reach a Slash or a Sweep is thrown from where he stands and he stays there; an Overhead takes him in
//              after it; a Thrust fetches the man to him where nobody is in the way. Near, the blade; inside his reach, the hilt.
//   Rank       his rank in the style is his skill, and nothing else adds to it. (DUEL.rank sets it by hand, for a probe.)
//   Follow-ups gone, but for one timed choice a turn: which blow to carry on with after a takedown. A Counter cuts back by itself, and so
//              does the point put out in front of a man who closes.
// Every number is in N. The numbers of a blow are entries in RULES (src 'New rules'); what is wrapped is what an exchange is in hand for.
(function(){
'use strict';
const G=typeof window!=='undefined'?window:globalThis;
const N={
  // to hit, and times the damage, by the state he is in and the command
  m:{guard:{slash:[-3,.7],thrust:[-5,1],overhead:[1,.6],sweep:[3,1.3]},
     open:{slash:[3,1.15],thrust:[3,2.2],overhead:[3,1.15],sweep:[3,1.2]},
     coming:{slash:[-2,.9],thrust:[1,2],overhead:[-3,1.1],sweep:[3,1.2]},
     wind:{slash:[2,1.05],thrust:[2,1.9],overhead:[3,1],sweep:[3,1.2]},
     set:{slash:[0,.95],thrust:[-1,1.7],overhead:[-1,1.05],sweep:[-1,1]}},
  tempo:{slash:.85,thrust:1.2,overhead:1.4,sweep:1.25,wait:1,withdraw:.64},  // times what the move costs in time
  foot:{slash:1,thrust:3,overhead:3,sweep:2},      // the balance each spends
  back:45,brk:45,cover:18,shake:16,fall:40,                // time a man loses: to an Overhead that lands, to a broken guard, covering up, stood by a man who is swept, put down
  hold:{foot:2,def:5,big:8},                       // Hold: balance back, and to his DEF until his next turn, against a blow and against a big one
  flow:{max:3,dmg:.34,hit:1},                      // Flow: the most he keeps, and what each does for the blow it goes into
  carry:6,                                         // follow-ups a turn: as many as there are men to fall, near enough
  cut:1.4,                                         // the cut back out of a Counter, against one out of a plain answer: what the risk is for
  counter:-2,                                      // to his DEF, for a Counter: it is the riskier answer, and the one that cuts back
  wind:{chance:{brute:.45,rusher:.35,keeper:.3,plain:.35},gap:4,dmg:2.8,crit:2,hit:3,parry:-4},   // a big blow: how likely on his turn, how hard, how surely, and what a Parry is worth
  whip:.7,                                         // times the damage of a blow thrown from out there: he is safe where he stands, and it hurts less than the blade
  near:16,reach:200,                               // the whip: from how far past his striking distance, to how far; and how far off the next man may be
  busy:.7,                                         // how often a man who would only fidget strikes instead
  foe:{hp:1.5,dmg:1.15,hit:3},                          // the men in the room, under these rules
  // (and where a fight has its own: the field is the first of the game, and six men who are not up to him)
  // (the prologue is not supposed to be a challenge. The dining room at foe's own numbers was: any command at all won it every time under the
  // older rules, with nine tenths of his health left, and three times in five under these)
  at:{field:{hp:1.9,dmg:1.6,hit:3,big:1.9},dining:{hp:1.5,dmg:.6,hit:0,big:2.2}}};   // (big: in place of wind.dmg)
const WORD={guard:'Guard up',open:'Open',coming:'Coming in',wind:'Winding up',set:'Set',down:'Down'};
const WHY={guard:{slash:'his guard is up',thrust:'his guard is up',sweep:'under his guard',overhead:'down through his guard'},
  open:{slash:'he is open',thrust:'straight into the opening',sweep:'he is open',overhead:'he is open'},
  coming:{slash:'as he comes',thrust:'he runs on to it',sweep:'his legs, as he comes',overhead:'too slow for a man coming in'},
  wind:{slash:'he is winding up',thrust:'he is winding up',sweep:'he is winding up',overhead:'he is winding up'},
  set:{slash:'he is set',thrust:'nothing is open',sweep:'he sees it coming',overhead:'he is set'}};
const DU=G.DUEL={on:true,want:true,stages:['field','dining'],lab:false,rank:0,pol:'plan',N,WORD,carry:0,spend:0,spent:0,stat:{}};
const live=()=>DU.on&&!!S.F[0]&&(S.story?DU.stages.includes(S.story.key):DU.lab);DU.live=live;
const foeN=()=>S.story&&N.at[S.story.key]||N.foe;DU.foeN=foeN;const bigN=()=>foeN().big||N.wind.dmg;
const stout=f=>{f.maxHp=Math.round(f.maxHp*foeN().hp);f.hp=f.maxHp;};
const mine=f=>live()&&f===hero()&&f.weaponKey==='elven'&&!f.wp.improv;
const foe=D=>!!D&&D.team===1&&!D.npc&&!D.dead;

// ---------- what state he is in ----------
function read(D){if(!foe(D))return null;if(D.downed)return'down';if(D.broken)return'open';if(D._du==='open')return'open';if(D._duW)return'wind';if(D._du)return D._du;
  if(D.posture==='off'||D.daze)return'open';
  const K=hero(),it=D.intent;if(it&&ATTACKS.includes(it.cmd)&&Math.abs(D.station-K.station)-engageGap(D,K)>APPROACH_FREE)return'coming';return'set';}
// (from the moment he strikes until the exchange is over a man is in the state the player saw, or the one the blow has just put him in)
const state=D=>D&&D._duS&&!D.downed?D._duS:read(D);DU.state=state;
function put(D,s){D._du=s;if(D._duS)D._duS=s||'set';}
// a big blow stopped before it came
function unwind(D,say){if(!D._duW)return;D._duW=D._duB=0;D.intent=null;if(say&&!D.dead)popup(D,'Stopped','#8ff5e8',null,20,-40);}
// (the switch takes hold as a fight starts, not in the middle of one)
// (and he comes in past the first screen, not up to it: the first blow of the fight would have to go round it)
V11.duelStart.push(()=>{DU.on=DU.want;const st=STAGES.find(q=>q.key==='dining');if(st&&st.spawn)st.spawn[0]=DU.on?[320,150]:[250,104];for(const f of S.F)if(f){f._du=f.team===1&&f.temper==='keeper'?'guard':null;f._duS=null;f._duUp=false;f._duW=f._duB=0;f._duL=null;}DU.carry=0;DU.spend=DU.spent=0;DU.held=false;DU.stat={own:0,ans:0,carry:0,auto:0,wind:0,stopped:0,big:0};
  {const K=hero();if(K&&K._du0!=null){K.skill=K._du0;K._du0=null;}}   // (his own skill again, in whatever fight comes after)
  if(live()){const K=hero();K._du0=K.skill;K.skill=DU.rank||DU.rankNow();for(const f of S.F)if(f&&f.team===1&&!f.npc)stout(f);}});
// (and the ones who come in later)
{const mk=crewMake;crewMake=function(){const f=mk.apply(this,arguments);if(f&&f.team===1&&S.story&&S.story.step==='fight'&&live())stout(f);return f;};}
// Time is what a man picks on his turn, and what is said here that a blow does to him; nothing else. (An answer cost five, a cut back or a
// follow-up half a turn, a knock ten or fifteen, on both sides, and none of it was shown: who comes next was a guess.)
{const oc=openCost;openCost=function(){return live()?0:oc.apply(this,arguments);};}
const COST0=[REACT.cost,REACT.turnCost];V11.duelStart.push(()=>{[REACT.cost,REACT.turnCost]=live()?[0,0]:COST0;});
FEEL.tier=(D,n,last)=>live()&&D.downed?3:null;   // (a man on the floor: any of the kills made there, and not by the count, which is spent here)
DU.rankNow=()=>clamp(Math.floor((styleLevelFor(hero(),'sareth')-1)/4)+1,1,5);
V11.turnStart.push(i=>{const f=S.F[i];if(!live()||!f)return;for(const q of S.F)q._duS=null;
  if(f===hero()){DU.carry=0;DU.held=false;DU.spent=0;DU.spend=0;DU.stat.own++;return;}
  if(f.team!==1)return;if(f._du==='open')f._du=null;if(f.downed)f._duUp=true;});
V11.exchangeEnd.push(()=>{if(!live())return;DU.spent=0;DU.ctr=false;for(const f of S.F){if(f._duW&&f.team===1&&(f.downed||f.broken||f.clinch||f.dead)){DU.stat.stopped++;unwind(f,true);}f._duB=0;f._duS=null;if(f._duUp&&!f.downed&&!f.dead){f._duUp=false;f._du='guard';}}});
{const cm=command;command=function(i,c){const A=S.F[i];if(live()&&A){if(A===hero()){for(const f of foes())f._duS=read(f);DU.spent=ATTACKS.includes(c)?DU.spend?flowN():0:0;if(DU.spent)pay(DU.spent);DU.spend=0;if(c==='wait'&&!A.downed&&!A.clinch){DU.held=true;gainFoot(A,N.hold.foot);if(DU.steps(A))c='withdraw';}}
    else if(A.team===1&&['wait','withdraw','sidestep'].includes(c))A._du='guard';}arguments[1]=c;return cm.apply(this,arguments);};}
// (what Hold will be: from a big blow he steps back, if there is anywhere to step)
DU.steps=A=>foes().some(f=>f._duW)&&!!targetOf(A)&&cmdValid(A,targetOf(A),'withdraw')&&!breakoutInfo(A);
// (who stands by him)
DU.near=D=>S.F.filter(E=>E!==D&&E.team===1&&!E.dead&&!E.downed&&!E.npc&&!E.gone&&Math.abs(E.station-D.station)<95&&Math.abs(E.lane-D.lane)<64);
// who covers up when he is hurt: the careful ones, and anybody with little left to lose. The others come back at him
function covers(D){return D.temper==='keeper'||D.hp<D.maxHp*.4;}DU.covers=covers;
// a blow has come to something, or to nothing: what that does to the man
{const ap=applyImpact;applyImpact=function(ex,A,D,res){const on=live()&&ATTACKS.includes(res.kind),was=on&&foe(D)?state(D):null,K=hero(),b0=on&&A===K?!!D.broken:false,dn0=!!D.downed,rA=A.ready,rD=D.ready,q=ap.apply(this,arguments);if(!on)return q;A.ready=rA;D.ready=rD;
  const land=res.out==='hit'||res.out==='crit';
  if(A===K&&D.team===1){const seen=DU.seenIt(D,res.kind);D._duL=res.kind;
    if(D.dead){D._duW=0;}
    else{const stop=D.downed||!!res.guardBreak||(!!D.broken&&!b0)||(land&&res.kind==='overhead');
      if(stop&&D._duW){DU.stat.stopped++;unwind(D,true);}
      if(D.downed){put(D,null);if(!dn0)D.ready+=N.fall;}
      else if(res.guardBreak){put(D,'open');D.ready+=N.brk;}
      else if(res.out==='block'||(land&&(seen||covers(D)&&res.kind!=='sweep'))){put(D,'guard');D.ready+=N.cover;}
      // (a blow at his legs brings his guard down after it; a man who does not cover up is just as he was, and coming back at him)
      else put(D,null);
      if(land&&res.kind==='overhead')D.ready+=N.back;}
    // whoever stands by a man who is swept is shaken too
    if(land&&res.kind==='sweep')for(const E of DU.near(D)){E.ready+=N.shake;knockBalance(E,1,K);popup(E,'Shaken','#cfe0ff',null,17);}}
  else if(D===K&&A.team===1){const big=!!A._duB;if(big)A._duW=A._duB=0;if(big)DU.stat.big+=land?1:0;put(A,land?null:'open');if(!land&&!A.dead){earn();if(!A.downed)popup(A,'Open','#ff9d7a',null,19);}}
  return q;};}

// ---------- Flow: spent, not had ----------
// (the count is the game's own, sk_chain.js: a takedown and a break add to it, and a blow that lands on him ends it)
function flowN(){const c=chainSt();return c.live?c.n:0;}DU.flow=flowN;
function earn(){if(flowN()<N.flow.max)chainAdd();}
function pay(k){const c=chainSt();c.n-=k;c.seq++;if(c.n<=0){c.n=0;c.live=false;}}
{const ca=chainAdd;chainAdd=function(){if(live()&&flowN()>=N.flow.max)return;return ca.apply(this,arguments);};}
// (it does nothing by itself: no blow is surer for a run that has not been spent on it)
{const ch=chainHit;chainHit=function(A){return live()&&A===hero()?0:ch.apply(this,arguments);};}

// ---------- a man who winds up a big blow ----------
const windable=f=>live()&&f.team===1&&!f.npc&&!f.dead&&!f.downed&&!f.clinch&&!f.broken&&!f.wp.unarmed&&!f.wp.gun;
const heavy=(f,D)=>cmdValid(f,D,'overhead')?'overhead':cmdValid(f,D,'thrust')?'thrust':cmdValid(f,D,'slash')?'slash':null;
// (what he would otherwise fidget about at: a wind up can come in its place, and more often than not a plain blow does)
const IDLE=['feint','sidestep','flank','withdraw','shove','wait','guard'];
{const ac=aiChoice;aiChoice=function(i){const f=S.F[i],P=!!(f&&f._duP);if(f)f._duP=false;const was=ac.apply(this,arguments),idle=IDLE.includes(was);if(!windable(f)||!ATTACKS.includes(was)&&!idle&&!f._duW)return was;const D=targetOf(f);if(!D||D!==hero())return was;
  if(f._duW)return heavy(f,D)||was;const hard=heavy(f,D);if(!hard)return was;
  if(P){f._duP=true;return'wait';}   // (once shown, he keeps to it)
  if((f._duN==null||S.game.turnNo-f._duN>=N.wind.gap)&&!S.F.some(o=>o!==f&&(o._duW||o._duP)&&!o.dead)&&S.rng()<(N.wind.chance[f.temper]??N.wind.chance.plain)){f._duN=S.game.turnNo;f._duP=true;return'wait';}
  return idle&&S.rng()<N.busy?hard:was;};}
// He keeps to the plan he shows for as long as he can carry it out. (The game has a man think again whenever anybody moves or loses his
// footing; here what is over his head is what the player chooses by, and one time in three it was not what came.)
{const ei=ensureIntents;ensureIntents=function(){if(live())for(const A of foes()){const it=A.intent,T=targetOf(A);if(!it||!T||it.tgt!==A.tgt||A.downed||A.broken||!cmdValid(A,T,it.cmd))continue;
  it.gap=Math.abs(A.station-T.station);it.dz=A.lane-T.lane;it.pinned=pinned(A);it.band=A.posture;it.tband=T.posture;it.tguard=!!T.guarding;it.tctr=!!T.counter;}
  return ei.apply(this,arguments);};}
// (the plan he shows is to wind up; when his turn comes he does)
{const cm=command;command=function(i,c){const f=S.F[i],go=live()&&f&&f.team===1&&c==='wait'&&f._duP;if(f)f._duP=false;if(live()&&f&&f.team===1)f._duB=f._duW&&ATTACKS.includes(c)?1:0;const q=cm.apply(this,arguments);if(go&&q!==false){f._duW=1;f._du=null;f.intent=null;DU.stat.wind++;S.callouts.push({i:f.idx,text:'Winds up',age:0,life:1.2,dx:0,dy:-22});S.hooks.sound('swoosh',.6,{A:f});}return q;};}
// how he stands while he does: the weapon drawn right back over him, low on his back foot
if(typeof styleGuard==='function'){const sg=styleGuard;styleGuard=function(f){const g=sg.apply(this,arguments);return f&&f._duW&&!f.dead?{...g,hx:-.16,hy:-.72,w:f.wp.len>70?-2.5:-2.2,off:[.44,-.12],crouch:.76,lean:-.08,sf:.38,sb:-.46}:g;};}

// ---------- the numbers of his blows ----------
const at=x=>mine(x.A)&&foe(x.D)&&ATTACKS.includes(x.kind)&&!x.D.downed&&!(x.T&&(x.T.dirty||x.T.stop));
RULES.add({id:'duel.match',src:'New rules',on:'attack',to:'hit',when:at,mod:x=>{const s=state(x.D),m=N.m[s];return m?[WHY[s][x.kind],m[x.kind][0]]:null;}});
// (he has just had that one: his guard goes up after it, on top of what the game's own memory of it does to the roll, readBonus)
DU.seenIt=(D,k)=>!!D&&D._duL===k;
const put2=x=>mine(x.A)&&foe(x.D)&&ATTACKS.includes(x.kind)&&spentOn(x.A)>0;
function spentOn(A){return S.game&&S.game.ex&&S.game.ex.A===A?DU.spent:DU.look!=null?DU.look:DU.spent;}
RULES.add({id:'duel.flow.hit',src:'New rules',on:'attack',to:'hit',label:'Flow put into it',when:put2,v:x=>N.flow.hit*spentOn(x.A)});
RULES.add({id:'duel.blow',src:'New rules',on:'dmg',when:at,edit:x=>{const r=x.r,s=state(x.D),m=N.m[s];if(!m)return;const land=r.out==='hit'||r.out==='crit',d0=r.dmg,n=spentOn(x.A);
  if(x.kind==='overhead'&&s==='guard'&&(land||r.out==='block'))r.guardBreak=true;
  if(!land)return;const far=!!(r.tech&&r.tech.wh&&DU.stays(x.kind));r.dmg=Math.max(1,Math.round(r.dmg*m[x.kind][1]*(1+N.flow.dmg*n)*(far?N.whip:1)*(DU.ctr?N.cut:1)));
  const dead=x.D.hp-r.dmg<=0;
  r.kd=!dead&&downs(x.kind,s);
  // (which end a killing blow gets was picked before this changed how hard it lands)
  if(dead&&!(r.tech&&r.tech.fin)){const F=pickFinisher(x.A,x.D,x.kind,r.tech);r.tech={...r.tech,fin:F||{type:'none',knock:1}};}
  else if(!dead&&r.tech&&r.tech.fin)r.tech={...r.tech,fin:null};
  return[WHY[s][x.kind]+(n?', and Flow ×'+n:''),r.dmg-d0];}});
RULES.add({id:'duel.flow.down',src:'New rules',on:'dmg',label:'Flow put into it',when:x=>put2(x)&&x.D.downed&&(x.r.out==='hit'||x.r.out==='crit'),add:x=>Math.round(x.r.dmg*N.flow.dmg*spentOn(x.A))});
// what puts a man down
function downs(k,s){return k==='sweep'?s==='coming'||s==='open'||s==='wind':k==='overhead'?s==='open':false;}DU.downs=downs;
// (a parry of his that works has worked: an Overhead breaks a guard it is stopped by, but not his. What he sees is a man taking it on his blade)
RULES.add({id:'duel.parry.holds',src:'New rules',on:'dmg',label:'he holds it',when:x=>live()&&x.D===hero()&&x.r.out==='block'&&!!x.r.guardBreak,edit:x=>{x.r.guardBreak=false;return['he holds it',0];}});
RULES.add({id:'duel.foe',src:'New rules',on:'dmg',when:x=>live()&&x.D===hero()&&!!x.A&&x.A.team===1,edit:x=>{const d0=x.r.dmg;if(!d0)return;x.r.dmg=Math.round(d0*foeN().dmg*(x.A._duB?x.r.out==='crit'?N.wind.crit:bigN():1));return[x.A._duB?'a big blow':'the room is harder',x.r.dmg-d0];}});
// (what they show him is worth believing: a blow he has seen coming and done nothing about mostly lands)
RULES.add({id:'duel.foe.hit',src:'New rules',on:'attack',to:'hit',label:'he means it',when:x=>live()&&x.D===hero()&&!!x.A&&x.A.team===1&&ATTACKS.includes(x.kind),v:()=>foeN().hit});
RULES.add({id:'duel.wind.hit',src:'New rules',on:'attack',to:'hit',label:'a big blow',when:x=>live()&&x.D===hero()&&!!x.A&&!!x.A._duB,v:()=>N.wind.hit});
// what is good against a big blow goes by what it is done with: a spear is too heavy to parry (slip it), a dagger is not, and a man with a club
// in his hand can be stepped back from. If he held, he is on his way back already
RULES.add({id:'duel.wind.parry',src:'New rules',on:'attack',to:'def',label:'what he has in his hands',when:x=>live()&&x.D===hero()&&!!x.A&&!!x.A._duB&&(x.D.react==='parry'||x.D.react==='back'),v:x=>{const L=x.A.wp.len,p=x.D.react==='parry';return p?(L>60?N.wind.parry:L<40?2:-1):(L>=40&&L<=60?2:0)+(DU.held?3:0);}});
RULES.add({id:'duel.counter',src:'New rules',on:'attack',to:'def',label:'he is cutting, not covering',when:x=>live()&&x.D===hero()&&x.D.react==='counter',v:()=>N.counter});
RULES.add({id:'duel.hold',src:'New rules',on:'attack',to:'def',label:'he held',when:x=>live()&&x.D===hero()&&DU.held&&!!x.A&&x.A.team===1,v:x=>x.A._duB?N.hold.big:N.hold.def});
for(const k in N.tempo)RULES.add({id:'duel.tempo.'+k,src:'New rules',on:'tempo',label:k==='slash'||k==='wait'||k==='withdraw'?'quick':'slow',when:x=>x.cmd===k&&mine(x.f),mul:N.tempo[k]});
RULES.add({id:'duel.foot',src:'New rules',on:'foot',label:'what it takes out of him',when:x=>mine(x.A)&&ATTACKS.includes(x.cmd)&&!(x.T&&x.T.recov),set:x=>-N.foot[x.cmd]});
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
// (nor does his own point stop a man who comes with a big blow: what he does about that is the player's to say)
{const sh=stopHitFor;stopHitFor=function(A,D,cmd){return live()&&A&&A._duB&&D===hero()||mine(A)&&ATTACKS.includes(cmd)&&whipOK(A,D)?false:sh.apply(this,arguments);};}

// ---------- follow-ups: one timed choice a turn, and the rest is the man's state ----------
// (one a turn, as these rules first had it, and what was missed was going from man to man for as long as they fall: he had asked for that, V124's
// uninterrupted Flow. So every man he puts out or down sends him on to the next, and so does a man whose guard or footing he has broken)
const cap=()=>N.carry;const BACK=['parry','block','dodge','dodgeOver','brace','fumble'];
{const oc=openingChoices;openingChoices=function(o){const r=oc.apply(this,arguments);return live()&&o&&o.f===hero()&&!o.f.clinch&&(BACK.includes(o.source)||o.source==='flow'||o.source==='broken'||o.source==='counter')?ATTACKS.some(k=>openValid(o,k))?[...ATTACKS]:['hold']:r;};}   // (the same four as on his turn, in the same places)
{const co=considerOpening;considerOpening=function(ex,f,opp,src){if(!live()||f!==hero()||!foe(opp)||f.clinch||opp.clinch||src==='turn'||src==='clinch'||src==='gang')return co.apply(this,arguments);
  if(src==='counter'||src==='stop'){const q=co.apply(this,arguments);if(ex.openAt!=null)ex.duAuto=true;return q;}
  // A blow of theirs that came to nothing: he cuts back, there and then. The game had always given him that, and these rules took it away, so he
  // defended and then stood waiting for his turn (3.6 s from one blow of his to the next, where it had been 2.5)
  if(BACK.includes(src)&&!DU.noBack){const q=co.apply(this,arguments);if(ex.openAt==null&&!f.dead&&!opp.dead&&!f.downed&&(ex.depth||0)<4){ex.openAt=S.t+.05;ex.openFor=f;ex.openSource=src;ex.openKind='riposte';}return q;}
  if(src==='broken'){put(opp,'open');if(DU.carry<cap()){const q=co.apply(this,arguments);if(ex.openAt!=null)DU.carry++;return q;}if(opp.broken)opp.broken.paid=true;}};}
{const cf=considerFlow;considerFlow=function(ex,f){if(live()&&f===hero()&&DU.carry>=cap())return;return cf.apply(this,arguments);};}
{const ct=chainTarget;chainTarget=function(A){const r=CHAIN.reach;if(live()&&A===hero())CHAIN.reach=N.reach-40;try{return ct.apply(this,arguments);}finally{CHAIN.reach=r;}};}
// (left alone, or on auto, he carries on with what his own judgement would pick: plan, below)
const linkPick=o=>{const ch=openingChoices(o),ok=k=>ch.includes(k)&&openValid(o,k);if(o.source==='stop')return ok('thrust')?'thrust':'hold';const L=ATTACKS.filter(ok).map(k=>[k,worth(o.f,o.opp,k,0,.5)]).sort((a,b)=>b[1]-a[1]);return L.length?L[0][0]:'hold';};
{const so=startOpening;startOpening=function(ex,f){const auto=ex.duAuto;ex.duAuto=false;const q=so.apply(this,arguments),o=S.opening;if(!live()||!o||o.f!==hero()||o.source==='react'||o.f.clinch)return q;
  DU.spent=0;DU.ctr=o.source==='counter';if(o.source==='flow')DU.carry++;
  if(auto||o.source==='stop'){DU.stat.auto++;resolveOpening(linkPick(o));}else if(o.source==='flow')DU.stat.carry++;return q;};}
// (left alone, the chips take the blow that suits the man)
{const ao=aiOpening;aiOpening=function(o){return live()&&o&&o.f===hero()&&o.source!=='react'&&!o.f.clinch&&(o.source==='flow'||o.source==='stop'||o.source==='counter'||o.source==='broken'||BACK.includes(o.source))?(DU.pol==='plan'||DU.pol==='look'?linkPick(o):polPick(o.f,k=>openingChoices(o).includes(k)&&openValid(o,k))||ao.apply(this,arguments)):ao.apply(this,arguments);};}
{const h=S.hooks.react;S.hooks.react=function(D){if(live()&&D===hero())DU.stat.ans++;if(h)return h.apply(this,arguments);};}

// ---------- the answers to a blow: three ----------
// (which of the plain ones is surest is his to know, not the player's to look up: it is picked here, and the button has its name)
let Q=null;const PLAIN=['parry','slip','back'];
{const ai=aiReact;aiReact=function(D,A,kind,T,op){const was=Q;Q={kind,T,op};try{return ai.apply(this,arguments);}finally{Q=was;}};}
{const rc=reactChoices;reactChoices=function(D,A){const ch=rc.apply(this,arguments);if(!live()||D!==hero()||!A)return ch;const o=S.opening,re=o&&o.source==='react'&&o.f===D,q=re?{kind:o.attack,T:o.tech,op:o.ex&&o.ex.pendReact?o.ex.pendReact.opening:false}:Q;if(!q)return ch;
  let best=re?o.duBest:null;if(!best){let v=9;for(const k of PLAIN){if(!ch.includes(k)||k==='slip'&&ch.some(x=>x==='parry'||x==='back'))continue;const p=reactLands(A,D,q.kind,q.op,q.T,k);if(p<v-1e-6){v=p;best=k;}}if(re)o.duBest=best;}
  // (and the Ward only where it is surer than that: it costs him)
  const lands=k=>reactLands(A,D,q.kind,q.op,q.T,k);if(re&&o.duWard==null)o.duWard=ch.includes('ward')&&lands('ward')<lands(best)-.06;
  const ward=re?o.duWard:ch.includes('ward')&&lands('ward')<lands(best)-.06;// (and the Slip beside it, always: it is not so sure, and it takes him to the man's back where there is floor for it)
  return[best,best!=='slip'&&ch.includes('slip')?'slip':null,...ch.filter(k=>!PLAIN.includes(k)&&(k!=='ward'||ward))].filter(Boolean);};}

// ---------- his rank, in the sequence (spike/phrase/phrase.js asks) ----------
// more: beats over what the moment gives him. A Novice throws the one blow and has nothing before it; each Flow put into it adds one. pace: how long each beat takes him. knows: what he has to have learned to do at all, by the least rank for it: the
// plain ones are everybody's.
DU.more=A=>(A.skill<=1?-9:0)+DU.spent;
// from out there: a Slash and a Sweep are thrown from where he stands, and so is a Thrust that comes to nothing; the others take him in
DU.stays=(cmd,miss)=>cmd==='slash'||cmd==='sweep'||(cmd==='thrust'&&miss);
DU.pace=A=>[1.16,1.08,1.02,1,.97][clamp(A.skill,1,5)-1];
const LEARNED={2:['trade','hammer','hook','bind','boot','rush','slide','wcrack','wcross','wankle','back','fling','wreel'],
  3:['under','pommel','feint','stamp','wheel','lock','wrist','flick','rap','scythe','heel','rise','table','landed','fall','lay','tip','shield','cast','moonfall','leapt','kneels','hipup','hipcut','drawn','close','braced','around','lowhigh','underhim','heelpull','ringout','ring','wkeep','whold','wguard','wdart','wtrip','wfar','bent'],
  4:['whirled','whirledk','crescent','crescentk','k_throat','k_spine','k_throw','bluff','barge','slip','grab','needles','feet','roll','skewer','drive','passing','rake','headoff','across','gone2','dart','again','ontoit','length','heeled','hauled','moon','thigh','wboth','wpoint'],
  5:['rain','round','throat','reaped','brow','wtake']};
const LEAST={};for(const r in LEARNED)for(const k of LEARNED[r])LEAST[k]=+r;DU.least=LEAST;
DU.knows=(A,k)=>A.skill>=(LEAST[k]||1);
// The flourishes were blows of their own, with their own odds and their own weight, and these rules threw none of them: a command had to be good
// at one thing. So the Moonwheel, the reap, Falling moon, the Silver dart and the two-man cuts were not seen at all, nor what a sequence makes
// of them. Here each is a way for a command to look and nothing else: when the moment suits it, more often with Flow in it, and never the one
// he did last or the time before. (its ways in: phrase.js FL, kills.js)
const FLAIR={slash:'spin',sweep:'spin',overhead:'leap',thrust:'burst'},ODDS={spin:.72,leap:.3,burst:.22};DU.flairs={};
DU.flair=c=>{if(c.A!==hero()||c.A.skill<3||c.whip&&DU.stays(c.cmd))return null;const past=(CHOREO.mem.fl||[]).slice(-2),r=mulberry32((c.seed^0x71c3a9)>>>0),E=c.E,far=(c.dx-c.ax)*c.fa>125,f=FLAIR[c.cmd],more=DU.spent?.25:0;let k=null;
  if((c.cmd==='slash'||c.cmd==='sweep')&&E&&!E._duW&&Math.abs(E.station-c.D.station)<150&&r()<.5+more)k='whirl';
  if(!k||past.includes(k))k=r()<(ODDS[f]||0)+more+(far&&f!=='spin'?.3:0)?f:null;return k&&!past.includes(k)?k:null;};

// ---------- his own judgement ----------
// What a move is worth, in health, theirs and his: the damage it should do (more for a man it should kill: he hits nobody again), what it
// takes away from the blows on their way (a man down, broken or set back comes later or not at all), less what should land on him before
// he can act again, less the balance it leaves him short of. It is for auto, for the chips left alone and for the probes; the page shows
// the player the same numbers and leaves the weighing to him.
const avg=(A,T)=>{const[n,s,b]=T.dice||A.wp.dice;return n*(s+1)/2+b;};
const costOf=(A,D,k)=>actionCost(A,k,D?moveCost(A,D,k):0)+(D?approachCost(A,D,k):0);
// what each thing counts for
const J=DU.J={deal:.8,kill:24,off:1,down:5,brk:7,under:4,back:2,stop:20,flow:5,wait:1.3,near:3,hit:.55,big:.8};
// what his blow should do: how sure, how hard, what comes of it
// (he answers every blow he can, and what he picks is not known until it comes: the odds are over all he might do, each as often as he does it,
// by the same read as aiReact in sk_react.js. Without this they came out eleven points too good, over eighty fights)
function answered(A,D,k,T,h){if(D.downed||D.dead||D.clinch||D.broken||D.npc||D.hidden)return h;const g=S.rng;let best;S.rng=()=>0;try{best=aiReact(D,A,k,T,false);}finally{S.rng=g;}if(!best)return h;
  const lands=q=>reactLands(A,D,k,false,T,q),L=reactChoices(D,A).filter(q=>q!==best&&q!=='turn'&&q!=='ward'),read=clamp(.25+.14*(D.skill||0)-.05*(A.skill||0)+(k==='thrust'?-.1:k==='overhead'?.1:0)-(D.daze?.15:0)-(feintBonus(A,D)>0?.3:0),.1,.92);
  if(!L.length)return lands(best);const hb=D.temper==='keeper'?'back':D.temper==='brute'?'counter':D.temper==='rusher'?'slip':null,each=L.reduce((p,q)=>p+lands(q),0)/L.length;
  return read*lands(best)+(1-read)*(L.includes(hb)?.5*lands(hb)+.5*each:each);}
function odds(A,D,k,n){const was=DU.look;DU.look=n||0;try{const T=pickTechnique(A,D,k),h=answered(A,D,k,T,hitChanceT(A,D,k,false,T)),s=state(D),m=N.m[s],c=D.downed?null:m&&m[k],dmg=avg(A,T)*ACTIONS[k].mult*(T.dmg||1)*(c?c[1]*(1+N.flow.dmg*(n||0)):1)*(T.wh&&DU.stays(k)?N.whip:1)*(A.posture==='off'?.75:1);
  return{T,h,dmg,s,kill:dmg*.88>=D.hp,both:dmg*.88>=D.hp&&DU.double?DU.double(A,D,k,dmg*.88):null,may:dmg*1.2>=D.hp,mayBoth:dmg*1.2>=D.hp&&DU.double?DU.double(A,D,k,dmg*1.2):null,down:!D.downed&&downs(k,s),brk:k==='overhead'&&s==='guard',cost:costOf(A,D,k),foot:N.foot[k],wh:!!T.wh,stays:!!T.wh&&DU.stays(k)};}finally{DU.look=was;}}DU.odds=odds;
// what a man's next blow should do to Ilyas: how hard if it lands, and what of that he should be counted on for
function threat(f){const K=hero(),it=f.intent,k=f._duW?'overhead':it&&ATTACKS.includes(it.cmd)?it.cmd:null;if(!k)return{k:null,up:!!f._duP,dmg:0,exp:it&&it.cmd==='grab'?9:0};const T=pickTechnique(f,K,k),d=avg(f,T)*ACTIONS[k].mult*(T.dmg||1)*foeN().dmg*(f._duW?bigN():1)*(f.hench?CREW.dmg:1);return{k,dmg:d,exp:d*(f._duW?J.big:J.hit)};}DU.threat=threat;
// who acts before he does again, if this is what he does: each man, and how many times
// (each man by what he means to do, not by a slash. A man on the floor rises free on his turn, and acts; one struck there has to get up first,
// which is that turn gone, and no man coming at Ilyas. to: what the blow is to do to the man: delay, out, ground, near)
const doing=f=>f._duW?heavy(f,hero())||'slash':f._duP?'wait':f.intent&&!f.downed?f.intent.cmd:'slash';
function before(K,cost,D,to){to=to||{};const r=S.F.map(f=>f.ready),L=[],n={};r[K.idx]+=cost;if(D&&to.delay)r[D.idx]+=to.delay;for(const E of to.near||[])r[E.idx]+=N.shake;
  for(let i=0;i<8;i++){const a=actorAt(r);if(a<0||a===K.idx)break;const f=S.F[a];if(f===to.out||to.too&&f===to.too){r[a]+=1e6;continue;}n[a]=(n[a]||0)+1;const up=n[a]===1&&(f.downed&&f.noRise||!!to.ground&&f===D);if(up){r[a]+=actionCost(f,'getup');continue;}
    L.push(f);const c=L.indexOf(f)===L.length-1&&!(f===D&&to.ground)?doing(f):'slash';r[a]+=actionCost(f,c,moveCost(f,K,c))+approachCost(f,K,c);}return L;}DU.before=before;
function delayOf(k,o,D){return D.downed?0:(o.down?N.fall:o.brk?N.brk:(covers(D)&&k!=='sweep')||DU.seenIt(D,k)?N.cover:0)+(k==='overhead'?N.back:0);}DU.delayOf=delayOf;
const EASE={wait:[.55,.45]};   // what is left of a blow, and of a big one, when he holds
// (what the page shows, and what his own judgement goes by: the men who come before him if this lands)
const does=(k,o,D,m)=>({delay:delayOf(k,o,D)*(m||1),out:o.kill?D:null,too:o.both||null,ground:D.downed,near:k==='sweep'?DU.near(D):null});
DU.after=(K,k,D,o)=>before(K,o.cost,D,does(k,o,D));
function risk(K,L,foot,how){const e=EASE[how]||[1,1];const p=footBand(clamp(foot,0,6)),w=p==='set'?1:p==='committed'?1.14:1.5;let t=0;const seen={};for(const f of L){seen[f.idx]=(seen[f.idx]||0)+1;t+=(seen[f.idx]>1?J.hit*18*e[0]:threat(f).exp*e[f._duW?1:0])*w;}return t+(foot<=1?6:0);}
function worth(K,D,k,n,half){const o=odds(K,D,k,n),deal=Math.min(o.dmg,D.hp),th=threat(D).exp,hit=o.h,alive=before(K,o.cost*(half||1),D,{...does(k,o,D,hit),out:null,too:null,ground:false}),foot=K.foot-o.foot+0;
  // (if it lands he may be dead, or on the floor, and what was coming from him does not come)
  const gone=before(K,o.cost*(half||1),D,{...does(k,o,D),out:D}),r1=risk(K,alive,foot),r2=risk(K,gone,foot),off=o.kill?1:o.down?(D._duW?1:.3):(k==='overhead'&&D._duW)?1:0;
  const v=hit*(deal*J.deal+(o.kill?J.kill+th*J.off+(o.both?J.kill+threat(o.both).exp*J.off:0):o.may?J.kill*.27:0)+(o.down?J.down:0)+(o.brk?J.brk:0)+(k==='sweep'&&o.s==='guard'&&!o.kill?J.under:0)+(k==='overhead'&&!o.kill?J.back:0)+(D._duW&&off&&!o.kill?J.stop:0));
  const near=k==='sweep'?hit*J.near*DU.near(D).length:0;
  return v+near-(1-hit*off)*r1-hit*off*r2-n*J.flow-(foot<2?5:0);}DU.worth=worth;
// everything he could do: each man he can reach, each blow, with and without Flow, and to hold or give ground. Best first
function plan(K){const L=[],fs=foes().filter(f=>!f.walkIn&&!f.clinch&&!tableBetween(K,f)&&!(S.divs.length&&divBetween(K,f))),was=getTgt(K),fl=flowN();
  for(const D of fs){setTgt(K,D.idx);for(const k of ATTACKS){if(!cmdValid(K,D,k))continue;for(const n of fl?[0,fl]:[0])L.push({D,k,n,v:worth(K,D,k,n)});}}
  if(fs.length){const D=S.F[was]&&!S.F[was].dead&&fs.includes(S.F[was])?S.F[was]:fs[0];setTgt(K,D.idx);
    if(cmdValid(K,D,'wait')){const c=costOf(K,D,'wait');L.push({D,k:'wait',n:0,v:-risk(K,before(K,c,null),K.foot+N.hold.foot,'wait')*J.wait+(K.foot<3?5:0)});}}
  if(was!=null&&S.F[was])setTgt(K,was);L.sort((a,b)=>b.v-a.v);return L;}DU.plan=plan;

// ---------- Ilyas on auto ----------
// pol: 'plan' (his judgement), 'look' (one command to a state, as these rules first had it), 'rand', or a command by name: the last three
// are what it was set against
const LOOK={guard:'overhead',open:'thrust',coming:'sweep',wind:'sweep',set:'slash',down:'thrust'};
function polPick(A,ok){const L=ATTACKS.filter(ok);if(!L.length)return null;return DU.pol==='rand'?L[Math.floor(S.rng()*L.length)]:L.includes(DU.pol)?DU.pol:L[0];}
{const ac=aiChoice;aiChoice=function(i){const A=S.F[i];const was=ac.apply(this,arguments);if(!mine(A)||A.clinch||A.downed)return was;A.driveSel=null;
  if(DU.pol==='plan'){const L=plan(A);if(!L.length)return was;if(DU.seen)DU.seen(L,A);setTgt(A,L[0].D.idx);DU.spend=L[0].n;return L[0].k;}
  const L=foes().filter(f=>!f.walkIn&&!f.clinch&&!tableBetween(A,f)&&!(S.divs.length&&divBetween(A,f)));if(L.length){L.sort((a,b)=>Math.abs(a.station-A.station)-Math.abs(b.station-A.station));setTgt(A,L[0].idx);}
  const D=targetOf(A);if(!D)return was;const ok=k=>cmdValid(A,D,k);DU.spend=flowN();
  return(DU.pol==='look'?(ok(LOOK[state(D)])?LOOK[state(D)]:null):polPick(A,ok))||was;};}
})();
