// ===== BALL START =====
// The prologue's masked ball (docs/briefs/ballroom.md): from the locked door at the end of the Lobby's fight to the blown door of Hallowell's office. Five
// stages, between the Lobby's and the Office's:
//   ball      the ballroom: the reveal (scene 2), the walk across it (3), the dance (4) and the rest of the way (5). It is stage X; the others are part of it
//   wing      the service hallway and the security office, walked about in (6)
//   order     the hallway again: Tuiolet's order (7) and the gunfight, with the empty guns in the middle of it (8)
//   duet      the ballroom, empty: Steeliea and Tuiolet (9), two against two (10), and the same steps (11); then he walks out by the right-hand door
//   lobbyback the Lobby as he left it, and the breach (12)
// The first scene, at the locked door, is the Lobby's own (outro, walk and leave there call lockedDoor, lobbyWalk, lobbyLeave). Where everything is and who is at the ball:
// sk_ballroom.js. The dances: sk_dance.js. The guns, the cover, the warriors and the statues: sk_ballfight.js. The filmed shots are spike/three/ball.js's, by the names
// given here (ufilm); without them the side-on picture is moved about (camTo) and all that happens is the same.
// A scene ends in its own done function, watched or skipped, so the game stands the same after either.
//
// What he has on him goes with the night's flags: masked (the half mask, from the reveal to the hallway), pistols (the Aria Duet, from the security office till they are
// empty), rune (the BreachRune charge, from the security office; charged once it is on the door), danced, met (Tuiolet has given her order).

// ---------- the words ----------
// Every line of it, in one place. DRAFT until he has approved them. who: '' is his own thought (think), else who says it.
const LADY='Steeliea Razorgrove',STAR='Tuiolet Hallowell',LEADER='Band leader';
const BALLSAYS={
  // 1: the locked door
  locked:[[HERO_NAME,'High-grade. The blade will not touch it.'],[HERO_NAME,'It wants a key. Or a military rune charge.']],
  lockedLook:'High-grade security door. A key, or a military rune charge.',sableLook:'You kept a good door, Sable.',
  // 2: the reveal
  calm:'A gunfight through that wall, and nobody missed a step.',
  star:['Tuiolet Hallowell. The old man\u2019s granddaughter.','Society adores her. The best cybernetic hand in the city.','They say half the underworld has her number.'],
  service:['A service entrance. That will run to a security office.','And a security office will get me into Hallowell\u2019s.'],mask:'Nobody looks twice at a mask.',
  // 3 and 5: what he overhears. Each is said by whoever is standing there, a line at a time
  talk:{
    door:['What was that dreadful noise from the lobby?','Renovations. Auden is forever having something torn out.'],
    arms:['Bare arms, at a Hallowell ball.','It is a costume, dear. A desert Ranger.','How thorough. He even smells of smoke.'],
    lantern:['The Lantern Bistro is burning. One can see it from the terrace.','How tiresome. I had a table for Thursday.'],
    guns:['More Hallowell pistols have turned up in the underlevels.','Stolen, the board says.','The board says so every year. Lumen Vast must be livid.'],
    gods:['Four of the old-world evils, on a dance floor. How daring.','Antiques, Tuiolet says. She will not say where she found them.'],
    sareth:['No Sareths tonight, I see.','They have not been out since the daughter died.','Poor child. One is never told how.'],
    ear:['The Razorgrove woman came with her ear on show.','Silver. The Council took the tip, and she had it replaced in silver.','One is meant to hide a thing like that.'],
    lab:['Tuiolet grows hands in that laboratory of hers. Hands.','My brother has one. He says it is better than his own.']},
  stairLook:'Two guards and four admirers. Not tonight.',lampLook:'Those two are not like the others. That is armor plate.',godLook:'Somebody paid to have that carved.',
  // 4: the dance
  call:[LEADER,'Honored guests, take your lines. The courting waltz, as our grandmothers danced it.'],
  odd:[[LADY,'You have never danced this.'],[HERO_NAME,'Is it that obvious?'],[LADY,'You are watching your feet. We have not begun.']],
  foot:[LADY,'Your other left.'],
  turn:[LEADER,'And now a warmer climate. A groove, from the Desert Elf Confederacy.'],
  know:[HERO_NAME,'This one I know.'],
  glance:[[HERO_NAME,'Nice knife.'],[LADY,'Handsome whip.']],
  part:[LADY,'Do practice the waltz.'],
  // 6: the security office
  drop:'That is enough of that.',sleeper:'Let him sleep. It is the safest chair in the building.',
  pistols:['Maben. The Aria Duet, a matched pair.','Too good for a glass box. They need a new owner.'],
  keys:['A key card.','And a BreachRune charge. I like a key that knocks.'],
  notyet:{both:'Not without something for that door.',pistols:'Not without those pistols.',rune:'Not without something for that door.'},
  // 7: the order
  order:[[STAR,'Sable. And all those men, across my grandfather\u2019s marble.'],[STAR,'Such a tragedy, when the help become the mess.'],[STAR,'I never did share his love of strays.'],
    [STAR,'And he is still breathing in there. I had expected more of you.'],[HERO_NAME,'I was on my way.']],
  kill:[STAR,'Gentlemen. Kill him.'],
  // 8: the empty guns
  empty:[['Elite guard','Blades, then.'],[HERO_NAME,'Blades.']],boot:[[HERO_NAME,'After you.']],
  // 9: the empty ballroom
  challenge:[[LADY,'Where have your guests gone, Tuiolet? What is this?'],[LADY,'Someone knew I was coming, that night. I have wondered who.'],[STAR,'What a thing to say at a party.']],
  gift:[[STAR,'And you. Still alive. How disappointing.'],[STAR,'But two problems in one room is a gift, and I have new toys to test.']],
  drop2:[STAR,'Please see our guests out.\nPlease and thank you! \u2665\uFE0E'],
  manners:[['Dozo','Please expose your neck and arteries for a painless demise.'],['Domo','Thank you for your cooperation in your annihilation.'],[LADY,'If manners could kill.']],mock:[STAR,'A disgraced lady and a stray. You do make a handsome pair.'],
  pact:[[LADY,'Shall we?'],[HERO_NAME,'I will lead.']],
  // 11: the same steps
  thanks:[[LADY,'Much better than your waltz. Thank you for the help.'],[LADY,'I do hope I shall see you around.']],
  // 12: back at the door
  knock:'Knock, knock.'};
const PLATE={[LADY]:'#c3ccd8',[STAR]:'#c79be8',[LEADER]:'#d8c79a','Elite guard':'#aab4c8',Dozo:'#d9a441',Domo:'#c9563f'};
function* says(L,o={}){yield* speak(L[0],L[1],Object.assign({col:PLATE[L[0]]||null},o));}
// a line spoken over a film that is keeping time: said at its beat, gone in its own time
function* saysAt(b,L,dur){yield* untilBeat(b);yield* says(L,{timed:true,dur:dur||Math.max(1.5,.8+L[1].length*.05)});}
function* untilBeat(b){yield* until(()=>{const n=ballBeat();return n==null||n>=b;},90);}

// ---------- the pieces of these scenes ----------
// somebody put where a scene leaves him: he is only moved if he is not there already (watched, he has walked there). dsd: which side of each slab of cover he is on
function putAt(f,x,z,fa){const far=Math.hypot(x-f.p[PEL].x,z-f.dep)>5||f.downed||f.motor<.6;f.action=null;f.cutWalk=false;f.walkV=null;f.walkEnd=null;f.velX=0;f.vdep=0;if(far){shiftTo(f,x,z);f.dsd={};}f.station=x;f.lane=z;if(fa)f.facing=fa;if(far){f.dep=f.stepDep=z;f.build();}}
// one of the named two who are at the ball: herself, standing easy, never given a turn
function ballNpc(name,seed,x,z,fa,weapon='fists'){const f=new Fighter(S.F.length,1,name,PLATE[name===LADY_KEY?LADY:STAR]);f.npc=true;f.scfg={seed,weapon,skill:5,temper:'plain'};Object.assign(f,{seed,weaponKey:weapon,skill:5,temper:'plain'});
  f.zMax=BALL.land.d1;f.setup(seed,weapon,5,x,z);f.maxHp=f.hp=100;f.facing=fa;f.lane=f.dep=f.stepDep=z;f.build();f.side=1;f.reads={};f.wounds={head:0,arm:0,leg:0,body:0};f.marks=[];S.F.push(f);S.trails.push([]);standEasy(f);if(weapon!=='fists')f.stow=true;return f;}
const LADY_KEY='Steeliea',STAR_KEY='Tuiolet',LADY_SEED=7391,STAR_SEED=7417;
// the two big chandeliers of the ball: each is one of the warriors of scene 10, hung up. Till then they are nobody's enemies and in no list of the game's
const TOYNAME=['Dozo','Domo'];
function toysHung(){const R=STAGES[stageIx('duet')].foes;return BALL.toys.map((T,i)=>{const e=R[i],f=storyRosterMan(Object.assign({},e,{name:TOYNAME[i]}),1+i);f.setup(e.seed,e.weapon,e.skill,T.x,T.d);f.facing=i?-1:1;f.build();return f;});}
// the shot that is up, for so long, with what goes on in it
function* ballShot(name,dur,...G){const t=S.t+dur;ufilm(name,dur);yield* all(until(()=>S.t>=t),...G);}
// the side-on picture of the ballroom: x, how wide, and on an upright phone how wide and what of its height (top and foot of the band, in the world's y)
// (XR, XL: how far out from where they were first drawn the room's two ends are)
const XR=BALL.doors.lobby.x-1440,XL=BALL.doors.service.x+540;
function ballCam(x,w,k,o={}){camTo(x,w,k??1.6);const C=S.camCut;C.x0=BALL.x0-60;C.x1=BALL.x1+70;C.xn=o.xn??x;C.wn=o.wn??Math.min(430,w);if(o.band)C.band=C.bandN={top:o.band[0],foot:o.band[1]};return C;}
// where he is walking about: the picture rides with him, and goes on past the usual edges of a room
function wideCam(x0,x1){return C=>{C.x0=x0;C.x1=x1;};}
// what stands on the floor of a room he walks about in: the pieces that are whole, with a man's breadth round them
function roomBlocks(){const L=[];for(const P of S.props)if(!P.broken&&P.box)L.push({x0:P.box.l-15,x1:P.box.r+15,z0:P.dep-P.dz-7,z1:P.dep+P.dz+7});for(const w of S.divs)if(divSolid(w))L.push({x0:divL(w)-15,x1:divR(w)+15,z0:w.d0-7,z1:w.d1+7});return L;}
const WALK_HINT={touch:'Tap the floor to walk. Tap it twice to jog.',keys:'Arrows or WASD to walk. Shift to jog.'};

// ===== SCENE 1: THE LOCKED DOOR (the Lobby's) =====
// The new doorway in the lobby's back wall, left of the lift. S.lobbyWay: how far its door stands open, 0 to 1.
const LOBBY_WAY={x:-60,w:78,h:158};
S.lobbyWay=0;V11.duelStart.push(()=>{S.lobbyWay=0;});
function* lockedDoor(st){const K=hero(),X=EXEC_DOOR.x;
  K.zMax=LOBBY.far-12;yield* goTo(K,X-34,LOBBY.far-16,112);K.facing=1;camTo(X-40,520,1.5);Object.assign(S.camCut,{xn:X+10,wn:330});
  // his hand down the seam of it, to the lock
  K.action=plantAction(K,S.t,chargeHand(K));yield* wait(1.2);
  for(const L of BALLSAYS.locked)yield* says(L);
  // and he looks back along the lobby: there is one more way out of it, at the far end
  K.facing=-1;camTo(330,860,1.1);Object.assign(S.camCut,{xn:120,wn:430,x0:-150});yield* goTo(K,X-70,150,96);yield* wait(.7);}
function lockedDone(st){const K=hero();ufilm(null);K.guarding=K.counter=false;stowBlade(K);standEasy(K);K.offstage=false;K.zMax=LOBBY.far-10;putAt(K,EXEC_DOOR.x-70,150,-1);}
function lobbyWalk(st){const X=EXEC_DOOR.x;
  return{bounds:{x0:-96,x1:836,z0:22,z1:LOBBY.far-14},view:760,viewN:440,cam:wideCam(-150,W+200),blocks:roomBlocks(),goal:{text:'Find something that opens Hallowell\u2019s door',hint:WALK_HINT,done:()=>!!S.story.way},
    spots:[{id:'door',label:'Hallowell\u2019s door',verb:'Look',x:X-40,z:LOBBY.far-18,at:{x:X,y:GB-84,d:LOBBY.far},*run(){yield* wait(.15);yield* think(BALLSAYS.lockedLook);}},
      {id:'way',label:'The doorway',verb:'Open',key:true,x:LOBBY_WAY.x+4,z:LOBBY.far-18,at:{x:LOBBY_WAY.x,y:GB-96,d:LOBBY.far},*run(){S.story.way=true;}}]};}
function* lobbyLeave(st){const K=hero();letter(1);camTo(LOBBY_WAY.x+150,600,1.6);Object.assign(S.camCut,{xn:LOBBY_WAY.x+90,wn:360,x0:-150});K.facing=-1;lobbyKeep();
  // the door gives, and it is dark behind it
  S.hooks.sound('gate',.7,{take:0});yield* until(()=>{S.lobbyWay=Math.min(1,S.lobbyWay+DT*2.2);return S.lobbyWay>=1;},1);
  K.zMax=LOBBY.far+40;yield* all(goTo(K,LOBBY_WAY.x,LOBBY.far+18,74),(function*(){yield* wait(.35);yield* fadeTo(1,.6);})());}
STAGES[stageIx('lobby')].leaveSkip=()=>{lobbyKeep();S.fade=1;};
// ---------- the lobby kept ----------
// What the fight left, just as it is: the bodies, what they dropped, the blood, the broken things, his coat. Kept as it stands while the page is open (live), and as
// plain data in the night's record (saved), so that a night picked up again has it too. Every stage makes new lists for its room, so these are nobody else's.
const KEPT=['props','table','divs','wares','lamps','shards','spills','items','debris','rubble','stains','cloths'];
function lobbyKeep(){const SV=S.story;if(!SV)return;const F=S.F.filter(f=>f.team===1&&!f.npc),live={};for(const k of KEPT)live[k]=S[k];SV.left={F,live,saved:lobbyPlain(F,live)};}
function lobbyPlain(F,live){const o={men:F.map(f=>({name:f.name,seed:f.seed,weapon:f.weaponKey,skill:f.skill,facing:f.facing,dep:Math.round(f.dep*10)/10,p:f.p.map(q=>[Math.round(q.x*10)/10,Math.round(q.y*10)/10]),head:!!f.severed}))};
  // (and where the furniture has been pushed to: whoever lies beside it lies where it is not)
  o.broken=S.props.map(p=>p.broken?1:0);o.at=S.props.map(p=>p.broken||p.fixed||!p.pts?null:p.pts.map(q=>[Math.round(q.x*10)/10,Math.round(q.y*10)/10]));for(const k of['items','debris','stains'])o[k]=saveData((live[k]||[]).slice(-60))||[];return o;}
savePart('lobby',()=>S.story&&S.story.left&&S.story.left.saved||null,v=>{if(S.story)S.story.left={F:null,live:null,saved:v};});
// (a man put back from the record lies where it has him till the door is blown: what he came to rest against may not be there)
// the lobby put back: as it was kept; or from the record; or, for a chapter begun after it, a fight like it already lost by them
const LOBBY_LOST=[[566,150,1],[430,72,-1],[508,104,1],[640,52,1]];
function lobbyBack(){const SV=S.story,L=SV&&SV.left,K=hero();
  if(L&&L.F&&L.live){for(const k of KEPT)if(L.live[k]!==undefined)S[k]=L.live[k];S.F=[K,...L.F];S.F.forEach((f,i)=>{f.idx=i;f.dsd={};});S.trails=S.F.map(()=>[]);return'live';}
  const saved=L&&L.saved,st=STAGES[stageIx('lobby')];
  st.foes.forEach((e,i)=>{const f=storyRosterMan(e,S.F.length),m=saved&&saved.men[i],at=LOBBY_LOST[i];S.F.push(f);S.trails.push([]);initFighter(f,m?[m.p[PEL][0],m.dep,1]:at,[[150,140],...LOBBY_LOST]);f.hp=f.maxHp=e.hp;if(m)f.name=m.name;else if(i)f.name=['','Guard A','Guard B','Guard C'][i];f.lane=f.dep=f.stepDep=m?m.dep:at[1];if(i){f.setWeapon('baton');}});
  const men=S.F.slice(1);
  men.forEach((f,i)=>{const m=saved&&saved.men[i];const ns=S.stains.length;sceneKill(f,i%2?1:-1);if(m){f.dep=f.lane=f.stepDep=m.dep;f.facing=m.facing;f.motor=0;f.dyingUntil=0;f.station=m.p[PEL][0];const lie=()=>{m.p.forEach(([x,y],k)=>{const q=f.p[k];if(q){q.x=q.px=x;q.y=q.py=y;}});return null;};lie();f.pin=lie;}void ns;});
  if(saved){S.props.forEach((p,i)=>{if(saved.broken[i]&&!p.broken)p.gone=p.broken=true;const A=saved.at&&saved.at[i];if(A&&p.pts&&p.pts.length===A.length)p.pts.forEach((q,k)=>{q.x=q.px=A[k][0];q.y=q.py=A[k][1];});});for(const k of['items','debris','stains'])if(saved[k])S[k]=saved[k];}
  return saved?'saved':'made';}
// one of a stage's enemies, as its roster has him (storyRoster, sk_story.js)
function storyRosterMan(e,i){const f=new Fighter(i,1,e.name,e.color||FOE_COLORS[(i-1)%3]);f.scfg={seed:e.seed,weapon:e.weapon,skill:e.skill,temper:e.temper||'plain'};Object.assign(f,{seed:e.seed,weaponKey:e.weapon,skill:e.skill,temper:e.temper||'plain'});
  if(e.human){f.hench=true;f.hc=f.scfg;f.ward=e.ward||'street';f.armsRoom=e.arms||'street';}f.storyHp=e.hp;return f;}

// ===== STAGE X: THE MASKED BALL =====
const BALL_STAGES=[{key:'ball',num:'X',title:'The Masked Ball',sub:'Hallowell Tower, one door down',arena:'ballroom',next:'wing',noFight:true,noXP:true,cardDur:0,foes:[],spawn:[[1440,150]],flagsOut:{masked:true,danced:true},
  setup(st){const K=hero(),B=ballNew();S.fade=1;statuesUp();standEasy(K);K.zMax=BALL.far-8;putAt(K,BALL.doors.lobby.x,BALL.end.d+10,-1);K.build();
    B.toys=toysHung();
    B.star=ballNpc(STAR_KEY,STAR_SEED,TUI_AT[0],TUI_AT[1],1);B.lady=ballNpc(LADY_KEY,LADY_SEED,BALL.at.her[0],BALL.at.her[1],-1,'dagger');},
  // ----- scene 2: the reveal -----
  *intro(st){const K=hero(),B=S.ball,D=BALL.doors.lobby,[ex,ez]=BALL.at.enter,T=BALLSAYS;
    letter(1);ballCam(1330+XR,620,0,{xn:1400+XR,wn:300,band:[60,470]});S.camCut.snap=true;ufilm('b_door',2.4);const t0=S.t;
    // through the door low, the blade coming out: he has just come from one fight and means to have the next one first
    stowBlade(K,false);standEasy(K,false);yield* all(fadeTo(0,.35),(function*(){S.hooks.sound('gate',1,{take:1});B.lobbyDoor=1;yield* goTo(K,ex-14,ez-20,74,{direct:true});})());K.facing=-1;S.hooks.sound('unroll',.8);
    yield* until(()=>S.t>=t0+2.4,2);
    // and stops
    ballCam(1390+XR,360,2.6,{xn:1392+XR,wn:230,band:[150,460]});yield* ballShot('b_stop',1.8,(function*(){yield* wait(.7);standEasy(K);})());
    ballCam(1200,900,1.0,{xn:1300,wn:430,band:[-210,480]});yield* ballShot('b_hall',4.2,(function*(){yield* wait(.5);yield* act(K,rollUpAction(K,S.t));stowBlade(K);})());B.lobbyDoor=0;
    // nobody has so much as turned round
    ballCam(1330+XR,480,1.8,{xn:1340+XR,wn:300,band:[60,460]});ufilm('b_look',3.4);lookAt(K,-1,1.4);yield* all(wait(3.2),(function*(){yield* wait(.4);yield* think(T.calm,{dur:2.6,gap:0});})());
    ballCam(1160,620,1.4,{xn:1160,wn:360,band:[40,420]});yield* ballShot('b_dancers',3.0);
    ballCam(GROUPS.arms[0],420,1.6,{xn:GROUPS.arms[0],wn:280,band:[60,420]});yield* ballShot('b_gossip',2.6);
    // up the stair, to who is at the top of it
    ballCam(500,760,.9,{xn:500,wn:430,band:[-240,440]});yield* ballShot('b_stair',3.6);
    ballCam(530,420,1.2,{xn:534,wn:300,band:[-230,60]});ufilm('b_star',4.6);yield* think(T.star[0],{dur:2.2,gap:.1});yield* think(T.star[1],{dur:2.4,gap:.1});
    ufilm('b_star2',3.2);yield* think(T.star[2],{dur:2.4,gap:.3});
    // and at the foot of it, someone who is not looking at her as the rest do
    ballCam(BALL.at.her[0]+22,380,1.6,{xn:BALL.at.her[0]+22,wn:250,band:[120,440]});yield* ballShot('b_lady',3.6);
    // the way on
    ballCam(-430+XL,620,.9,{xn:-440+XL,wn:340,band:[60,470]});ufilm('b_service',4.6);yield* think(T.service[0],{dur:2.4,gap:.1});yield* think(T.service[1],{dur:2.4,gap:.1});
    // a face to go there with: the nearest one that is not looking
    ballCam(1340+XR,400,2.4,{xn:1350+XR,wn:260,band:[90,450]});K.facing=-1;yield* ballShot('b_mark',1.2,goTo(K,BALL.at.masked[0]+10,BALL.at.masked[1]+4,90,{direct:true}));
    {const a=K.arm,t0=S.t;K.action={t0,end:1.5,body:[{t:0,v:()=>easyBody(K)},{t:.22,v:()=>({...easyBody(K),lean:.22}),e:eOut},{t:.6,v:()=>easyBody(K),e:sstep}],arm:[{t:0,v:()=>easyArm(K)},{t:.2,v:{hand:{sh:[.9*a,-.1*a]},wAng:0,off:{sh:[.1*a,.6*a]},tilt:0},e:eOut},{t:.55,v:{hand:{sh:[.25*a,-.42*a]},wAng:0,off:{sh:[.2*a,-.3*a]},tilt:.05},e:sstep},{t:1.1,v:{hand:{sh:[.25*a,-.42*a]},wAng:0,off:{sh:[.2*a,-.3*a]},tilt:.05}},{t:1.5,v:()=>easyArm(K),e:sstep}]};
      ufilm('b_grab',.8);yield* wait(.24);B.taken=true;S.hooks.sound('swoosh',.4);yield* wait(.5);ufilm('b_mask',2.2);yield* wait(.1);S.story.flags.masked=true;}
    yield* think(T.mask,{dur:2.0,gap:.1});
    // only now the chapter's card
    S.card={num:st.num,title:st.title,sub:st.sub,t0:S.t,dur:2.6};yield* wait(2.0);S.card.out=S.t;S.fade=0;
    yield* filmHome({x:1240+XR,w:760,xn:1300+XR,wn:430,x1:BALL.x1+70},{u:[.42,-.2],high:88,off:210});},
  introSkip(st){S.fade=0;S.card=null;},
  // ----- scenes 3 and 5: across the floor -----
  explore(st){const B=S.ball,D=BALL.doors.service;revealDone(st);
    return{bounds:{x0:BALL.x0+46,x1:BALL.x1-64,z0:14,z1:176,foot:null},view:780,viewN:430,cam:ballWalkCam,blocks:ballBlocks(),
      goal:{text:()=>B.met?'To the service door, at the far left of the floor':'Cross the floor to the service door',hint:WALK_HINT,done:()=>!!B.through},
      spots:[{id:'stair',label:'The stair',verb:'Look up',when:()=>!B.danced,x:560,z:118,at:{x:560,y:GB-40,d:170},*run(){yield* wait(.2);yield* think(BALLSAYS.stairLook);}},
        {id:'lamp',label:'The chandelier',verb:'Look up',when:()=>!B.danced,x:BALL.toys[1].x+116,z:112,at:{x:BALL.toys[1].x,y:GB-BALL.toy.y+90,d:BALL.toys[1].d},*run(){yield* lampLook();}},
        {id:'god',label:'The statue',verb:'Look',when:()=>!!B.met,x:BALL.statues[0].x-34,z:138,at:{x:BALL.statues[0].x,y:GB-120,d:BALL.statue.d},*run(){yield* wait(.2);yield* think(BALLSAYS.godLook);}}],
      exits:[{id:'center',x0:BALL.at.center[0]-60,x1:BALL.at.center[0],z0:0,z1:400,when:()=>!B.danced,label:'',auto:[BALL.at.center[0]-20,60],run:()=>danceScene(st),skip:()=>{danceDone(st);letter(0);}},
        {id:'service',x0:D.x-40,x1:D.x+44,z0:150,z1:400,when:()=>!!B.met,label:'The service door',auto:[D.x,172],*run(){B.through=true;}}]};},
  *outro(st){const K=hero(),D=BALL.doors.service;letter(1);ballCam(D.x+90,520,1.8,{xn:D.x+40,wn:320,band:[90,470]});K.facing=-1;K.zMax=BALL.end.d+40;S.hooks.sound('gate',.5,{take:0});
    B_door(1);yield* all(goTo(K,D.x,BALL.end.d+18,80),(function*(){yield* wait(.3);yield* fadeTo(1,.55);})());},
  outroSkip(st){S.fade=1;}}];
// he looks up at one of the two that are not like the others: seen as he sees it, and then as he was
function* lampLook(){const K=hero();K.facing=-1;letter(1);ufilm('b_lamp',3.4);yield* wait(.35);yield* think(BALLSAYS.lampLook,{dur:2.6,gap:.1});ufilm(null);letter(0);}
function B_door(v){if(S.ball)S.ball.door={v,t:S.t};}
// after the reveal, watched or skipped: he is on the floor in his mask, and the guest he had it from has not noticed yet
function revealDone(st){const K=hero(),B=S.ball;ufilm(null);S.fade=0;S.slowT=0;B.taken=true;S.story.flags.masked=true;stowBlade(K);standEasy(K);putAt(K,BALL.at.masked[0],BALL.at.masked[1],-1);}
// what he cannot walk through: the groups who stand and talk, the statues, the stair, the pit
function ballBlocks(){const L=[];for(const k in GROUPS){const[x,d]=GROUPS[k];L.push({x0:x-44,x1:x+44,z0:d-16,z1:d+40});}for(const g of GUESTS)if(g.pose)L.push({x0:g.at[0]-(g.trail||42),x1:g.at[0]+(g.train||42),z0:g.at[1]-20,z1:g.at[1]+34});for(const s of BALL.statues)L.push({x0:s.x-36,x1:s.x+36,z0:BALL.statue.d-32,z1:BALL.statue.d+30});
  L.push({x0:BALL.stair.x-BALL.stair.w/2-44,x1:BALL.stair.x+BALL.stair.w/2+44,z0:BALL.stair.foot-22,z1:400});return L;}
function ballWalkCam(C,K){C.x0=BALL.x0-8;C.x1=BALL.x1+10;C.bandN={top:-214,foot:496};C.band={top:36,foot:474};}   // (an upright phone sees up to the chandeliers; a wide screen has not the height for them, and keeps to the floor he walks on)
// (on auto he goes to what he can use first, and then to the way out that is open: an exit may say where to stand for it, auto)
V11.step.push(()=>{const E=S.ex;if(!exOn()||S.cut||S.warming||!(S.storyAuto||S.auto)||E.to||E.keys.x||E.keys.z||S.say||S.t-E.t0<.7||hero().action)return;if(E.spots.some(s=>exShown(s)&&!s.used&&!exWhyNot(s)))return;
  const X=E.exits.find(x=>x.auto&&(!x.when||x.when()));if(X&&Math.hypot(X.auto[0]-hero().station,X.auto[1]-hero().lane)>4)exGo(X.auto[0],X.auto[1],{run:true});});
// ---------- what he overhears ----------
// Walking near a group sets its talk going, once: a line at a time over whoever says it, while he goes on (S.ball.talk: {g, i, t0}). Nothing waits for it.
const HEAR={near:98,gone:300,line:t=>1.35+t.length*.047};
V11.step.push(()=>{const B=S.ball;if(!B)return;const T=B.talk;
  if(T){const L=BALLSAYS.talk[T.g];if(S.cut&&S.story.step!=='explore'||S.cut&&!B.keepTalk){B.talk=null;}else if(S.t-T.t0>=HEAR.line(L[T.i])){if(T.i+1<L.length){T.i++;T.t0=S.t;}else B.talk=null;}}
  if(!exOn()||S.cut||B.people==='gone')return;const K=hero();
  for(const g in GROUPS){if(B.heard[g])continue;const[x]=GROUPS[g];if(Math.abs(K.station-x)>HEAR.near)continue;if(B.talk&&Math.abs(K.station-GROUPS[B.talk.g][0])<HEAR.near)continue;if(B.talk)B.heard[B.talk.g]=false;B.heard[g]=true;B.talk={g,i:0,t0:S.t};S.hooks.ball('hear',g);break;}});
S.hooks.ball=()=>{};

// ===== SCENE 4: THE DANCE =====
// How long each part of it is on the screen, in seconds, up to the waltz; from there on the beats of the two tracks say (WALTZ, GROOVE, sk_dance.js)
const CALL={flute:2.6,lines:2.7,push:1.7,caught:3.0,opp:2.6};
// He does not know the waltz: he bows late and to the wrong side, watches his feet, comes in after the beat; by the balance he has it. Hers is as the crowd's, but
// that she watches him. (own: danceNew)
const LOST={m:{
  'honours#0':{hip:[[0,1,0,0,0,0],[1.6,1,.05,0,0,0],[2.6,3,.60,0,0,.45],[3.1,3,.60,0,0,.45],[4.2,1,.02,0,0,0],[5.6,3,-.03,0,0,0]],look:[[0,'left'],[1.2,'left'],[2.4,'right'],[3.3,'right'],[4,'you']],R:[[0,'side'],[2.2,'waist'],[3.3,'waist'],[4.6,'own',26,8,-10],[5.8,'back']]},
  'box#1':{hip:[[0,6,.10,0,0,0],[.7,11,.16,.08,0,.10],[1.7,5,.06,-.12,0,-.08],[2.6,4,.10,.05,0,0],[3.3,10,.02,.12,0,-.10],[4.7,6,.08,-.10,0,.08],[6,6,.04,0,0,0]],rise:[[0,0],[6,0]],feet:[[.34,'L',{how:'flat'}],[1.42,'R',{how:'flat'}],[2.3,'L',{how:'flat'}],[3.36,'R',{how:'flat'}],[4.4,'L',{how:'flat'}],[5.22,'R',{how:'flat'}]],look:[[0,'feet'],[2.2,'feet'],[2.8,'you'],[3.4,'feet'],[5.4,'feet']]},
  'natural#2':{rise:[[0,0],[1.6,.1],[2.9,0],[4.6,.16],[5.9,0]],feet:[[.24,'L',{how:'flat'}],[1.2,'R',{how:'flat'}],[2.1,'L'],[3.14,'R'],[4.08,'L',{how:'ball'}],[5.04,'R',{how:'ball'}]],look:[[0,'feet'],[2.4,'feet'],[3.4,'you']]}},w:{}};
function duetDance(id){const K=hero(),L=S.ball.lady,b={m:DANCE.bodyOf(K),w:DANCE.bodyOf(L,LADY_HEEL)},[x,d]=BALL.at.dance;
  return id==='waltz'?ballDance('waltz',WALTZ,BEATS.waltz,{...b,own:LOST,x:x+BALL.drift,z:-d,turn:-Math.PI/2,travel:BALL.travel}):ballDance('groove',[...GROOVE,...CODA],BEATS.groove,{...b,x,z:-d,turn:0});}
const LADY_HEEL=7.2;
// while they dance their bodies are where the dance has them (every step, after the world's: f.pin, sk_gondola.js). A page that films it draws them itself from the same steps
function dancePin(f,r){f.pin=()=>{const B=S.ball,D=B&&B.dance;if(!D)return null;danceBody(f,DANCE.danceAt(D.D,clamp(DANCE.beatOf(D.map,S.t-D.t0),0,D.D.beats))[r]);return null;};}
function danceBody(f,q){const J=DANCE.joints(q),p=f.p,put=(i,v)=>{p[i].x=p[i].px=v[0];p[i].y=p[i].py=GB-v[1];};put(PEL,q.P);put(CHE,q.C);put(HEAD,q.head);put(ELF,J.E[0]);put(HAF,q.H[0]);put(ELB,J.E[1]);put(HAB,q.H[1]);put(KNF,J.K[0]);put(FTF,q.A[0]);put(KNB,J.K[1]);put(FTB,q.A[1]);
  put(TIP,[q.H[0][0]+q.f[0]*8,q.H[0][1]-6,q.H[0][2]]);f.dep=f.lane=f.stepDep=-q.P[2];f.station=q.P[0];if(Math.abs(q.f[0])>.2)f.facing=Math.sign(q.f[0]);f.velX=f.vdep=0;}
function* danceScene(st){const K=hero(),B=S.ball,L=B.lady,T=BALLSAYS,Dn=crowdDance('waltz'),[mx,md]=BALL.at.dance,h=DANCE.home(Dn,'m',0),w=DANCE.home(Dn,'w',0),mine=[mx+h[0],md-h[1]],hers=[mx+w[0],md-w[1]];
  letter(1);B.talk=null;S.hooks.ball('fade');
  // the flute
  ballCam(STAFF[0].at[0]-90,420,1.8,{xn:STAFF[0].at[0]-64,wn:270,band:[60,420]});B.call=S.t;S.hooks.ball('flute');yield* ballShot('d_flute',CALL.flute);
  // and all at once there are two lines, and he is in one of them
  B.people='lines';B.t0=S.t;ballCam(450,900,1.4,{xn:470,wn:430,band:[-160,480]});yield* ballShot('d_lines',CALL.lines);
  ballCam(mine[0],420,2.4,{xn:mine[0],wn:270,band:[110,470]});K.facing=-1;yield* ballShot('d_push',CALL.push,(function*(){S.hooks.sound('thud',90);K.action=shovedAction(K);yield* goTo(K,mine[0]-8,mine[1]+4,130,{direct:true});K.facing=1;})());
  ballCam(STAFF[0].at[0]-90,420,1.8,{xn:STAFF[0].at[0]-60,wn:270,band:[60,420]});ufilm('d_says',4.4);yield* says(T.call);
  // she was only standing there
  ballCam(L.station,360,2,{xn:L.station,wn:240,band:[110,440]});yield* ballShot('d_caught',CALL.caught,(function*(){yield* wait(CALL.caught-.7);yield* goTo(L,L.station-20,L.lane-6,80,{direct:true});})());
  ballCam(480,520,1.6,{xn:490,wn:300,band:[90,470]});yield* ballShot('d_opp',CALL.opp,goTo(L,hers[0],hers[1],112,{direct:true}));L.facing=-1;K.facing=1;K.action=chinDown(K,12);
  ufilm('d_odd1',2.6);yield* says(T.odd[0]);ufilm('d_odd2',2.2);yield* says(T.odd[1]);ufilm('d_odd1',2.6);yield* says(T.odd[2]);
  // the waltz: a shot to two bars
  K.action=null;duetDance('waltz');B.people='dance';dancePin(K,'m');dancePin(L,'w');S.hooks.ball('music','waltz');
  ballCam(480,620,1.2,{xn:480,wn:380,band:[-40,470]});
  yield* all(cutOnBeats([[0,'w_bow'],[6,'w_hold'],[9,'w_feet'],[12,'w_grin'],[18,'w_high'],[24,'w_line'],[30,'w_eyes'],[36,'w_sway'],[42,'w_under'],[48,null]],BEATS.waltz),saysAt(13,T.foot,1.7));
  // what is next, and who plays it: they come up out of the pit
  B.dance=null;K.pin=L.pin=null;settleDance(K,L);S.hooks.ball('music',null);
  ballCam(STAFF[0].at[0]-40,460,1.6,{xn:STAFF[0].at[0]-40,wn:300,band:[40,420]});ufilm('d_turn',4.2);yield* says(T.turn);
  ballCam(BALL.lift.x0+120,520,1.6,{xn:BALL.lift.x0+120,wn:330,band:[0,420]});S.hooks.ball('lift');yield* ballShot('d_lift',3.2,(function*(){const t0=S.t;yield* until(()=>{B.lift=clamp((S.t-t0)/2.6,0,1);return B.lift>=1;},3.2);})());
  ballCam(500,900,1.2,{xn:470,wn:430,band:[-160,480]});yield* ballShot('d_red',1.6,redTo(1,1.4));
  duetDance('groove');dancePin(K,'m');dancePin(L,'w');B.people='dance';S.hooks.ball('music','groove');ballCam(450,620,1.2,{xn:450,wn:380,band:[-40,470]});
  yield* all(cutOnBeats([[0,'g_all'],[4,'g_know'],[8,'g_rock'],[16,'g_prowl'],[24,'g_his'],[26,'g_knife'],[27.5,'g_hers'],[29,'g_whip'],[30.5,'g_meet'],[32,'g_roll'],[40,'g_hits'],[48,'g_twirl'],[56,'g_dip'],[60,'g_low'],[64,null]],BEATS.groove),
    saysAt(4.2,T.know,1.6),(function*(){yield* saysAt(26,T.glance[0],1.15);yield* saysAt(29,T.glance[1],1.3);})());
  // it is over, and the light is still red: what comes then is sk_peace.js's and sk_escort.js's, in the same scene
  ballCam(470,420,1.8,{xn:470,wn:280,band:[100,470]});yield* cutOnBeats([[64,'p_up'],[68,'p_bow'],[72,null]],BEATS.groove);
  B.danced=true;S.story.flags.danced=true;B.call=null;B.look='full';yield* peaceWhole();}
// after the dance, watched or skipped
function danceDone(st){const K=hero(),B=S.ball,L=B.lady;ufilm(null);S.slowT=0;B.dance=null;B.talk=null;B.danced=true;S.story.flags.danced=true;K.pin=L.pin=null;B.look='full';B.lookK=0;B.lift=1;B.call=null;S.hooks.ball('music',null);
  if(B.people!=='after'){B.people='after';B.t0=S.t-20;}standEasy(K);standEasy(L);stowBlade(K);putAt(L,BALL.at.her[0],BALL.at.her[1],-1);putAt(K,BALL.at.part[0],BALL.at.part[1],-1);}
// (their bodies are left as the dance had them: they take their own weight again from there)
function settleDance(...fs){for(const f of fs){f.action=null;f.velX=f.vdep=0;for(const s of f.steps)s.active=false;f.steps[0].plant={x:f.p[FTF].x,y:f.gr(f.p[FTF].x)-3};f.steps[1].plant={x:f.p[FTB].x,y:f.gr(f.p[FTB].x)-3};standEasy(f);}}
function* redTo(v,dur){const B=S.ball,k0=B.lookK,t0=S.t;yield* until(()=>{B.lookK=lerp(k0,v,sstep((S.t-t0)/dur));return S.t-t0>=dur;},dur+.2);B.lookK=v;}
// the shots of a dance, each cut to on its beat: [[beat, shot], ..., [the last beat, null]]
function* cutOnBeats(L,map){for(let i=0;i<L.length-1;i++){yield* untilBeat(L[i][0]);ufilm(L[i][1],DANCE.timeOf(map,L[i+1][0])-DANCE.timeOf(map,L[i][0]));}yield* untilBeat(L[L.length-1][0]);}
// his eyes on the floor in front of him, for so long; and knocked a step on by a shoulder
function chinDown(f,s){return{t0:S.t,end:s,body:[{t:0,v:()=>easyBody(f)},{t:s,v:()=>easyBody(f)}],arm:[{t:0,v:()=>easyArm(f)},{t:.5,v:()=>({...easyArm(f),tilt:.5}),e:sstep},{t:s,v:()=>({...easyArm(f),tilt:.5})}]};}
function shovedAction(f){const b=()=>easyBody(f);return{t0:S.t,end:.8,body:[{t:0,v:b},{t:.12,v:()=>({...b(),lean:.36,crouch:.86}),e:eOut},{t:.4,v:()=>({...b(),lean:-.12}),e:sstep},{t:.8,v:b,e:sstep}],arm:[{t:0,v:()=>easyArm(f)},{t:.14,v:{hand:{sh:[.5*f.arm,.2*f.arm]},wAng:.4,off:{sh:[.6*f.arm,.1*f.arm]},tilt:.2},e:eOut},{t:.8,v:()=>easyArm(f),e:sstep}]};}

// ===== SCENE 6: THE SECURITY OFFICE =====
// S.wing: the mask where he let it fall, how far open the case is, what is still on the desk, how far the cover is out of the walls, and whether the ballroom's door stands open
S.wing=null;V11.duelStart.push(()=>{S.wing=null;});
// the door between the hallway and the ballroom, as the hallway has it: v 1 open, 0 shut, over .42 s; it goes the way it is pushed (swing: -1 into the ballroom, 1 into the hallway)
function wingDoor(v,swing){const W0=S.wing;W0.dr={t:S.t,a:wingDoorAt(W0),b:v};W0.door=v;if(swing)W0.swing=swing;}
function wingDoorAt(W0){const q=W0.dr;return q?lerp(q.a,q.b,sstep(clamp((S.t-q.t)/.42,0,1))):W0.door||0;}
function wingNew(o){return S.wing=Object.assign({mask:null,case:0,guns:true,charge:true,cover:0,door:0,inside:false},o);}
BALL_STAGES.push({key:'wing',num:'',title:'',sub:'',part:'ball',arena:'service',next:'order',noFight:true,noXP:true,cardDur:0,foes:[],spawn:[[812,150]],flagsOut:{masked:false,pistols:true,rune:true},
  setup(st){const K=hero(),W0=wingNew();S.fade=1;standEasy(K);stowBlade(K);K.zMax=WING.far+30;putAt(K,WING.at.enter[0],WING.at.enter[1],-1);K.build();
    const G=W0.sleeper=storyExtra('Guard',{seed:9131,ward:'lobby',arms:'lobby',x:WING.chair.x,dep:WING.chair.d,facing:1});sleepAt(G);},
  *intro(st){const K=hero(),W0=S.wing,[dx,dz]=WING.at.drop;letter(1);wingCam(700,620,0,680,400);yield* all(fadeTo(0,.5),goTo(K,dx,dz,84,{direct:true}));
    // he has no more use for it
    yield* act(K,dropAction(K,()=>{W0.mask=[K.station+K.facing*16,K.lane,K.facing,S.t];S.story.flags.masked=false;}));yield* think(BALLSAYS.drop,{dur:1.9});},
  introSkip(st){},
  explore(st){wingDone(st);const W0=S.wing,D=WING.desk,C=WING.case,F=S.story.flags,both=()=>F.pistols&&F.rune;
    return{bounds:{x0:-446,x1:846,z0:18,z1:186},view:700,viewN:420,cam:wideCam(WING.x0-40,WING.x1+60),blocks:[{x0:D.x-D.w/2-16,x1:D.x+D.w/2+16,z0:D.d-20,z1:WING.chair.d+34},{x0:WING.part.x-10,x1:WING.part.x+10,z0:132,z1:400}],
      goal:{text:()=>both()?'Back to Hallowell\u2019s door':W0.inside?'Find something that opens Hallowell\u2019s door':'Down the hallway, to the security office',hint:null,done:()=>!!W0.out},
      spots:[{id:'sleeper',label:'The guard',verb:'Look',when:()=>W0.inside,x:WING.desk.x-88,z:96,at:{x:WING.chair.x,y:GB-96,d:WING.chair.d},*run(){yield* wait(.15);yield* think(BALLSAYS.sleeper);}},
        {id:'case',label:'The locked case',verb:'Open',key:true,once:true,when:()=>W0.inside,x:WING.at.case[0],z:WING.at.case[1],at:{x:C.x,y:GB-C.y-C.h/2,d:C.d-18},run:()=>caseScene(),skip:()=>{caseDone();letter(0);}},
        {id:'desk',label:'The desk',verb:'Look over',key:true,once:true,when:()=>W0.inside,x:WING.at.desk[0],z:WING.at.desk[1],at:{x:D.x+34,y:GB-D.h-14,d:D.d},run:()=>deskScene(),skip:()=>{deskDone();letter(0);}}],
      exits:[{id:'in',x0:-440,x1:-60,z0:0,z1:400,when:()=>!W0.inside,auto:[-110,96],*run(){W0.inside=true;}},
        // out again only with both of them
        {id:'out',x0:4,x1:200,z0:0,z1:400,when:()=>W0.inside,auto:[30,96],*run(){if(both()){W0.out=true;return;}const K=hero();yield* think(BALLSAYS.notyet[!F.pistols&&!F.rune?'both':F.rune?'pistols':'rune']);yield* goTo(K,-70,96,90,{direct:true});}}]};},
  *outro(st){},outroSkip(st){}});
function wingCam(x,w,k,xn,wn){camTo(x,w,k??1.6);Object.assign(S.camCut,{x0:WING.x0-40,x1:WING.x1+60,xn:xn??x,wn:wn??Math.min(420,w)});}
function wingDone(st){const K=hero(),W0=S.wing,[dx,dz]=WING.at.drop;ufilm(null);S.fade=0;S.story.flags.masked=false;if(!W0.mask)W0.mask=[dx-16,dz,-1,S.t-9];stowBlade(K);standEasy(K);putAt(K,dx,dz,-1);}
// asleep at the desk: sat, folded forward over it, his head on his arms, breathing
function sleepAt(G){G.station=WING.chair.x;G.lane=G.dep=G.stepDep=WING.chair.d;const b=()=>({...sitBody(G,30),lean:1.02+.018*Math.sin(S.t*1.15),px:WING.chair.x-14});G.guardBody=b;G.guardArm=()=>({hand:{sh:[.60*G.arm,.30*G.arm]},wAng:1.55,off:{sh:[.42*G.arm,.32*G.arm]},tilt:.75});G.build();}
function dropAction(f,fn){const a=f.arm,b=()=>easyBody(f),up={hand:{sh:[.2*a,-.44*a]},wAng:0,off:{sh:[.05*a,.7*a]},tilt:.05},out={hand:{sh:[.42*a,.52*a]},wAng:.6,off:{sh:[.05*a,.7*a]},tilt:.12};let done=false;
  return{t0:S.t,end:1.5,body:[{t:0,v:b},{t:1.5,v:b}],arm:[{t:0,v:()=>easyArm(f)},{t:.4,v:up,e:sstep},{t:.6,v:up},{t:.95,v:()=>{if(!done){done=true;fn();}return out;},e:sstep},{t:1.2,v:out},{t:1.5,v:()=>easyArm(f),e:sstep}]};}
// the case: he says what they are; a finger on the lock, and the gilt in his arm runs into it; the lid lifts without a sound, and they are on his hips
function* caseScene(){const K=hero(),W0=S.wing,a=K.arm,T=BALLSAYS.pistols;letter(1);K.facing=1;
  // (the pair of them, close, before he touches anything; then back, for his hand)
  wingCam(WING.case.x+37,190,3.2,WING.case.x+37,122);{const y=GB-WING.case.y-WING.case.h/2-.75*(WING.far-20),B={top:y-44,foot:y+44};Object.assign(S.camCut,{near:110,band:B,bandN:B});}yield* wait(.5);yield* think(T[0],{dur:2.4,gap:.1});wingCam(WING.case.x+10,330,2.6,WING.case.x+14,230);Object.assign(S.camCut,{band:{top:150,foot:372},bandN:{top:150,foot:372}});
  const reach={hand:{sh:[.80*a,.50*a]},wAng:.1,off:{sh:[.05*a,.72*a]},tilt:.18},take={hand:{sh:[.84*a,.20*a]},wAng:.1,off:{sh:[.52*a,.26*a]},tilt:.14},hips={hand:{sh:[.02*a,.72*a]},wAng:1.4,off:{sh:[-.06*a,.74*a]},tilt:.06},b=()=>easyBody(K),near=()=>({...b(),lean:.20});
  K.action={t0:S.t,end:4.6,body:[{t:0,v:b},{t:.4,v:near,e:sstep},{t:2.5,v:near},{t:3.1,v:b,e:sstep},{t:4.6,v:b}],arm:[{t:0,v:()=>easyArm(K)},{t:.4,v:reach,e:sstep},{t:1.7,v:reach},{t:2.1,v:take,e:sstep},{t:2.5,v:take},{t:3.1,v:hips,e:sstep},{t:3.7,v:hips},{t:4.4,v:()=>easyArm(K),e:sstep}]};
  yield* wait(.5);W0.gilt=S.t;S.hooks.sound('click',.4);yield* wait(.9);S.hooks.sound('click',.6);const t0=S.t;yield* until(()=>{W0.case=clamp((S.t-t0)/.6,0,1);return W0.case>=1;},.8);
  yield* wait(.35);W0.guns=false;S.story.flags.pistols=true;K.holsters=true;yield* all(think(T[1],{dur:2.6,gap:.1}),(function*(){yield* wait(.55);S.hooks.sound('click',.5);yield* wait(.16);S.hooks.sound('click',.5);})());caseDone();letter(0);}
function caseDone(){const K=hero(),W0=S.wing;W0.case=1;W0.guns=false;S.story.flags.pistols=true;K.holsters=true;K.action=null;standEasy(K);}
// the desk: a key card, and beside it something better
function* deskScene(){const K=hero(),W0=S.wing,a=K.arm,T=BALLSAYS.keys,D=WING.desk;letter(1);K.facing=-1;
  // (the two things on it, close; then back, for what he does about them)
  const cx=D.x+52,cy=GB-D.h-.75*(D.d-6),B={top:cy-48,foot:cy+40};wingCam(cx,200,3.2,cx,126);Object.assign(S.camCut,{near:116,band:B,bandN:B});yield* wait(.6);yield* think(T[0],{dur:2.1,gap:.15});
  wingCam(D.x+50,340,2.6,D.x+70,236);Object.assign(S.camCut,{band:{top:150,foot:420},bandN:{top:150,foot:420}});yield* wait(.35);
  const b=()=>easyBody(K),low=()=>({...b(),lean:.62,crouch:.94}),reach={hand:{sh:[.60*a,.78*a]},wAng:.9,off:{sh:[.05*a,.7*a]},tilt:.2},belt={hand:{sh:[-.02*a,.72*a]},wAng:1.4,off:{sh:[.05*a,.72*a]},tilt:.05};
  K.action={t0:S.t,end:2.6,body:[{t:0,v:b},{t:.6,v:low,e:sstep},{t:1.0,v:low},{t:1.6,v:b,e:sstep},{t:2.6,v:b}],arm:[{t:0,v:()=>easyArm(K)},{t:.6,v:reach,e:sstep},{t:1.0,v:reach},{t:1.7,v:belt,e:sstep},{t:2.1,v:belt},{t:2.6,v:()=>easyArm(K),e:sstep}]};
  yield* all(think(T[1],{dur:3.0,gap:.1}),(function*(){yield* wait(.85);W0.charge=false;K.charge='belt';S.story.flags.rune=true;S.hooks.sound('click',.7);})());deskDone();letter(0);}
function deskDone(){const K=hero();S.wing.charge=false;S.story.flags.rune=true;K.charge='belt';K.action=null;standEasy(K);}

// ===== SCENES 7 AND 8: THE ORDER, AND THE GUNFIGHT =====
// Five of them down the hallway between him and the ballroom, and her behind them. The fight's own parts (the pistols, the last guard who waits for his scene) are
// sk_ballfight.js's; here is what is said, and the two scenes.
BALL_STAGES.push({key:'order',num:'',title:'',sub:'',part:'ball',arena:'service',next:'duet',noXP:true,cardDur:0,flagsOut:{pistols:false,met:true,booted:5},
  foes:[0,1,2,3,4].map(i=>({name:'Elite guard',human:true,ward:'lobby',arms:'lobby',seed:9211+i*37,weapon:'rifle',skill:i===2?3:2,temper:'plain',hp:[22,24,30,24,22][i]})),
  spawn:[WING.at.fight,[400,124,1],[432,40,1],[486,46,1],[596,132,1],[640,70,1]],
  setup(st){const K=hero(),W0=wingNew({mask:[WING.at.drop[0]-16,WING.at.drop[1],-1,S.t-9],case:1,guns:false,charge:false,inside:true});S.fade=0;K.zMax=WING.far-14;K.holsters=true;
    standEasy(K);stowBlade(K);putAt(K,WING.at.out[0],WING.at.out[1],1);K.build();S.F.forEach((f,i)=>{if(f.team===1){f.name='Elite guard '+['','A','B','C','D','E'][i];f.facing=-1;f.build();}});
    W0.star=ballNpc(STAR_KEY,STAR_SEED,WING.at.star[0],WING.at.star[1],-1);W0.star.zMax=WING.far+20;W0.sleeper=storyExtra('Guard',{seed:9131,ward:'lobby',arms:'lobby',x:WING.chair.x,dep:WING.chair.d,facing:1});sleepAt(W0.sleeper);W0.sleeper.camSkip=true;},
  *intro(st){const K=hero(),W0=S.wing,Tu=W0.star,T=BALLSAYS;letter(1);wingCam(120,620,0,40,380);S.camCut.snap=true;
    yield* goTo(K,WING.at.fight[0],WING.at.fight[1],84,{direct:true});K.facing=1;
    // they are already there
    wingCam(440,760,1.8,500,430);S.hooks.sound('click',.8);yield* wait(1.1);wingCam(716,420,1.4,712,280);
    for(const L of T.order.slice(0,3))yield* says(L);wingCam(640,560,1.1,690,330);yield* says(T.order[3]);wingCam(130,380,2,120,260);yield* says(T.order[4]);
    wingCam(716,440,2,712,290);yield* says(T.kill);
    // and she does not stay for it
    S.hooks.sound('gate',.5,{take:0});wingDoor(1,-1);Tu.facing=1;yield* goTo(Tu,WING.door.x,WING.far-12,86,{direct:true});yield* goTo(Tu,WING.door.x,WING.far+12,70,{direct:true});Tu.gone=true;wingDoor(0);
    // the walls open: cover, his and theirs
    wingCam(430,900,1.6,330,430);S.hooks.sound('gate',1,{take:1});S.shake=Math.max(S.shake,6);const t0=S.t;wingCover();yield* until(()=>{W0.cover=clamp((S.t-t0)/.42,0,1);return W0.cover>=1;},.7);S.hooks.sound('thud',300);yield* wait(.45);},
  introSkip(st){},
  // (the picture goes with him, over the men he has left on the floor, to the ballroom's door)
  // (the last of them has gone through it before him, and the picture with him: BOOT, sk_ballfight.js. This is for a fight that ended without that)
  cutOn:()=>ballDone('boot'),
  *outro(st){if(ballDone('boot')){S.fade=1;return;}const K=hero(),W0=S.wing,at=()=>clamp(K.p[PEL].x+44,WING.at.fight[0],WING.door.x-54);let on=true;letter(1);wingCam(at(),520,2.6,at(),330);K.guarding=K.counter=false;
    yield* all(until(()=>{if(S.camCut)S.camCut.x=S.camCut.xn=at();return!on;},40),(function*(){yield* act(K,rollUpAction(K,S.t));stowBlade(K);standEasy(K);
      yield* goTo(K,WING.door.x,WING.far-18,112);wingDoor(1,-1);S.hooks.sound('gate',.7,{take:0});yield* all(goTo(K,WING.door.x,WING.far+12,80,{direct:true}),(function*(){yield* wait(.25);yield* fadeTo(1,.5);})());on=false;})());},
  outroSkip(st){S.fade=1;}});
// the cover out of the walls: four slabs of it, that nobody breaks (barrierNew, sk_story.js)
function wingCover(){if(S.divs.some(w=>w.pop))return;for(const[x,d0,d1]of WING.cover){const w=barrierNew(x,d0,d1);w.pop=true;}}
// and back into them again, when the guns are done with (wingCoverGone: at once)
function* wingCoverIn(){const W0=S.wing;if(!S.divs.some(w=>w.pop))return;W0.clear=true;S.hooks.sound('gate',1,{take:1});S.shake=Math.max(S.shake,5);const t0=S.t;yield* until(()=>{W0.cover=1-sstep(clamp((S.t-t0)/.62,0,1));return S.t>=t0+.62;},.9);S.hooks.sound('thud',300);S.shake=Math.max(S.shake,4);wingCoverGone();}
function wingCoverGone(){const W0=S.wing;for(let i=S.divs.length-1;i>=0;i--)if(S.divs[i].pop)S.divs.splice(i,1);if(W0){W0.cover=0;W0.clear=true;}}
{const sf=storyFight;storyFight=function(list){const k=S.story&&S.story.key;if(k==='order')orderDone();else if(k==='duet')duetReady();return sf.apply(this,arguments);};}
function orderDone(){const K=hero(),W0=S.wing;S.story.flags.met=true;if(W0.star){W0.star.gone=true;putAt(W0.star,WING.door.x,WING.far+12,1);}wingCover();W0.cover=1;W0.door=0;W0.dr=null;ufilm(null);putAt(K,WING.at.fight[0],WING.at.fight[1],1);K.stow=false;K.arc=null;armDuet(K);for(const f of S.F)if(f.team===1&&!f.npc){f.facing=-1;}}

// ===== SCENES 9 TO 11: THE EMPTY BALLROOM =====
BALL_STAGES.push({key:'duet',num:'',title:'',sub:'',part:'ball',arena:'ballroom',next:'lobbyback',noXP:true,cardDur:0,
  foes:[{name:'Dozo',seed:9311,weapon:'sword',skill:4,temper:'plain',hp:380,color:'#d9a441',human:true,ward:'lobby',arms:'lobby'},{name:'Domo',seed:9353,weapon:'axe',skill:4,temper:'rusher',hp:380,color:'#c9563f',human:true,ward:'lobby',arms:'lobby'}],
  spawn:[[408,84],[238,92,1],[662,76,1]],
  setup(st){const K=hero(),B=ballNew({look:'dim',people:'gone',lift:1,danced:true,taken:true});S.fade=1;K.zMax=BALL.far-8;standEasy(K);stowBlade(K);putAt(K,BALL.doors.service.x,BALL.end.d+10,1);K.build();statuesUp();
    B.star=ballNpc(STAR_KEY,STAR_SEED,TUI_AT[0],TUI_AT[1],1);const L=B.lady=ladyJoins(BALL.at.her[0]-30,BALL.at.her[1]-6);L.facing=-1;S.F.forEach((f,i)=>{if(f.team===1&&!f.npc){f.name=TOYNAME[i-1];f.hidden=true;f.offstage=true;}});B.toys=[S.F[1],S.F[2]];if(S.story.flags.booted)B.boot={F:bootMan(S.story.flags.booted),t0:S.t-99};},
  *intro(st){const K=hero(),B=S.ball,L=B.lady,Tu=B.star,T=BALLSAYS,W1=S.F[1],W2=S.F[2];letter(1);ballCam(-440+XL,560,0,{xn:-470+XL,wn:320,band:[80,470]});S.camCut.snap=true;
    if(B.boot)yield* bootIn(K,B);else{ufilm('e_in',2.4);yield* all(fadeTo(0,.5),goTo(K,-420+XL,120,96,{direct:true}));}
    ballCam(300,900,.9,{xn:420,wn:430,band:[-230,480]});putAt(K,-330,104,1);yield* ballShot('e_wide',3.0,goTo(K,250,96,240,{direct:true}));
    ballCam(BALL.at.her[0]-58,460,1.4,{xn:BALL.at.her[0]-18,wn:290,band:[80,440]});ufilm('e_ask',5.6);yield* says(T.challenge[0]);ufilm('e_ask2',5);yield* says(T.challenge[1]);
    ballCam(530,420,1.4,{xn:534,wn:300,band:[-230,60]});ufilm('e_star',3);yield* says(T.challenge[2]);
    K.facing=1;Tu.facing=-1;ufilm('e_star2',6);yield* says(T.gift[0]);yield* says(T.gift[1]);
    // the toys: the two big chandeliers that have hung over them all night
    ballCam(330,900,2,{xn:400,wn:430,band:[-300,480]});yield* ballShot('e_lamps',1.7,(function*(){yield* wait(.9);S.hooks.ball('toy','creak');})());
    // the first of them: a fire catches in it; it shuts; he draws his sword out of the foot of it, and lets go; and when he is down the head comes up out of him
    B.wake=S.t+.25;const W=[W1,W2],at=u=>until(()=>S.t>=B.wake+u-1e-6,12),off=[0,1].map(i=>TOY.wake[i]+TOY.open[i]);yield* all(...W.map((f,i)=>warriorDrop(f,i)),toySounds(B.wake),(function*(){ufilm('e_wake',.82);yield* at(.56);ufilm('e_fold',.80);yield* at(1.35);ufilm('e_draw',off[0]-1.29);yield* at(off[0]+.06);
      K.facing=-1;L.facing=1;ballCam(450,900,2,{xn:450,wn:480,band:[-160,480]});ufilm('e_drop',TOY.head-off[0]-.24);yield* at(TOY.head-.18);ufilm('e_head',TOY.wake[1]-TOY.head+.26);
      // the second: he looks out of it; it bursts, and he lets himself down out of it; the edge of his glaive goes through what holds him
      yield* at(TOY.wake[1]+.08);ufilm('e_bud',.86);yield* at(TOY.wake[1]+.94);ufilm('e_bloom',1.52);yield* at(TOY.wake[1]+2.46);ufilm('e_burn',TOY.open[1]-2.44);yield* at(off[1]+.04);ufilm('e_drop2',TOY.up[0]-off[1]);yield* at(TOY.up[0]-.10);ufilm('e_rise',1.4);yield* at(TOY.up[1]-.05);ufilm('e_rise2',2.1);yield* at(TOY.up[1]+2.0);})(),
      (function*(){yield* wait(.9);yield* all(goTo(K,TOGETHER[0][0],TOGETHER[0][1],110,{direct:true}),goTo(L,TOGETHER[1][0],TOGETHER[1][1],110,{direct:true}));K.facing=-1;L.facing=1;})(),(function*(){yield* at(TOY.up[0]);yield* says(T.drop2,{timed:true,dur:3.1});})());
    // on their feet, and the game's own from here
    for(const[i,f]of W.entries())toyUp(f,i);
    // the two of them have their own manners; and what she makes of them
    ufilm('e_please',5);yield* says(T.manners[0]);ufilm('e_thanks',5);yield* says(T.manners[1]);ufilm('e_manners',3);yield* says(T.manners[2]);
    ballCam(530,420,1.4,{xn:534,wn:300,band:[-230,60]});ufilm('e_mock',4);yield* all(says(T.mock),...W.map((f,i)=>goTo(f,st.spawn[i+1][0],st.spawn[i+1][1],46,{direct:true})));
    starTurns();yield* ballShot('e_flee',2.8);
    // (she does not leave: she goes up to the gallery over the door to watch, sk_battle.js)
    starComes();yield* ballShot('e_rail',3.3);yield* ballShot('e_over',2.3);starGone();
    // and the two of them look at each other
    ballCam(450,420,1.8,{xn:450,wn:290,band:[90,470]});K.facing=1;L.facing=-1;ufilm('e_pact',2.2);yield* says(T.pact[0]);ufilm('e_pact2',2.0);yield* says(T.pact[1]);
    duetReady();yield* filmHome({x:450,w:880,xn:450,wn:600},{u:[.5,-.25],high:88,off:220});},
  introSkip(st){S.fade=0;if(S.ball.boot)S.ball.boot.t0=S.t-99;},
  // (scene 11 is played in the fight, when the last of them is nearly done: sameSteps, below. What is left for the stage's end is to let him walk)
  *outro(st){},outroSkip(st){},
  walk(st){const K=hero(),B=S.ball,D=BALL.doors.lobby;duetOver();return{bounds:{x0:BALL.x0+46,x1:BALL.x1-64,z0:14,z1:176},view:780,viewN:430,cam:ballWalkCam,blocks:ballBlocksGone(),goal:{text:'Back to Hallowell\u2019s door: the door on the right',hint:WALK_HINT,done:()=>!!B.through},spots:[],
    exits:[{id:'lobby',x0:D.x-46,x1:D.x+46,z0:146,z1:400,label:'The lobby',auto:[D.x,170],*run(){B.through=true;}}]};},
  *leave(st){const K=hero(),D=BALL.doors.lobby;letter(1);ballCam(D.x-90,520,1.8,{xn:D.x-40,wn:320,band:[90,470]});K.zMax=BALL.end.d+40;S.hooks.sound('gate',.6,{take:0});B_door(2);yield* all(goTo(K,D.x,BALL.end.d+18,80,{direct:true}),(function*(){yield* wait(.3);yield* fadeTo(1,.55);})());},
  leaveSkip(st){S.fade=1;}});
// the man Ilyas put through the service door (BOOT, sk_ballfight.js; n: which of the five he was): dead on the floor by it, and how he got there, from the room's side of it
// (spike/three/boot.js: t0 is when the door went)
function bootMan(n){const D=BALL.doors.service,G=storyExtra('Elite guard '+'ABCDE'[n-1],{seed:9211+(n-1)*37,ward:'lobby',arms:'lobby',x:D.x-24,dep:18,facing:-1});G.scab='sword';G.scabDes='crew:rapier';sceneKill(G,-1);return G;}
function* bootIn(K,B){const D=BALL.doors.service;S.fade=0;B.boot.t0=S.t+.10;ufilm('e_boot',1.35);S.hooks.sound('boom',.9,{delay:.1});S.hooks.sound('crack',1,{delay:.1});S.hooks.sound('thud',520,{delay:.52});S.hooks.sound('debris',.5,{delay:.24});yield* wait(1.35);
  putAt(K,D.x+4,BALL.end.d-8,1);K.build();ufilm('e_step',2.1);yield* wait(.25);yield* goTo(K,-420+XL,112,92,{direct:true});}
function ballBlocksGone(){const L=[];for(const P of S.props)if(!P.broken&&P.type==='statue')L.push({x0:P.box.cx-34,x1:P.box.cx+34,z0:BALL.statue.d-32,z1:BALL.statue.d+30});L.push({x0:BALL.stair.x-BALL.stair.w/2-44,x1:BALL.stair.x+BALL.stair.w/2+44,z0:BALL.stair.foot-22,z1:400});return L;}
// ready for the fight, watched or skipped: she beside him with the knife out, the two of them on their feet on the broken floor
function duetReady(){const K=hero(),B=S.ball,L=B.lady,st=STAGES[stageIx('duet')];if(B.ready)return;B.ready=true;S.arena=Object.assign({},ARENAS.ballroom,{minX:BALL.fight.x0,maxX:BALL.fight.x1});ufilm(null);S.fade=0;if(B.star){starGone();putAt(B.star,BALL.stair.x,BALL.land.d1-4,-1);}if(B.grand==null)B.grand=S.t-9;B.look='dim';
  if(B.wake==null)B.wake=S.t-9;st.spawn.slice(1).forEach(([x,z],i)=>{const f=S.F[i+1],T=BALL.toys[i];toyUp(f,i);f.pin=null;putAt(f,x,z,i?-1:1);if(!B.cracks.some(c=>c.i===i))B.cracks.push({i,x:T.x,d:T.d,t:S.t-9});});
  putAt(K,TOGETHER[0][0],TOGETHER[0][1],-1);putAt(L,TOGETHER[1][0],TOGETHER[1][1],1);standEasy(L,false);L.stow=false;K.stow=false;K.arc=null;K.zMax=L.zMax=BALL.fight.zMax;for(const f of S.F)if(f.team===1&&!f.npc)f.zMax=BALL.fight.zMax;}
// (where the two of them stand, back to back, with a warrior on either side)
const TOGETHER=[[408,84],[492,104]];
// one of the warriors on his feet: from here he is the game's own, and no part of the ceiling's
function toyUp(f,i){const B=S.ball;(B.up||(B.up={}))[i]=true;f.hidden=false;f.offstage=false;f.lift3=0;}
// what is heard of the two of them changing (when each thing of it is done: `first` and `second`, spike/three/toys.js). t0: when the first of them is woken
const TOYSOUNDS=[[[.02,'wake'],[.14,'stoke'],[.60,'branch'],[.70,'branch'],[.80,'branch'],[.98,'fan'],[1.02,'servo'],[1.08,'slats'],[1.18,'slats'],[1.42,'grip'],[1.52,'servo'],[1.62,'plates'],[1.70,'catch'],[1.86,'plates'],[2.55,'drop'],[TOY.head,'lid'],[TOY.head+.12,'rise'],[TOY.head+.54,'horns'],[TOY.head+.68,'eyes'],[TOY.head+.92,'roar']],
  [[.02,'wake'],[.36,'peep'],[.82,'burst'],[1.16,'climb'],[1.40,'climb'],[1.62,'climb'],[1.84,'climb'],[2.06,'climb'],[2.30,'plates'],[2.36,'catch'],[2.64,'burn'],[3.15,'snap']]];
function* toySounds(t0){yield* all(...TOYSOUNDS.flatMap((L,i)=>L.map(([u,v])=>(function*(){yield* until(()=>S.t>=t0+TOY.wake[i]+u,14);S.hooks.ball('toy',v);})())));}
// one of them down off his chain: the floor gives where he lands. (filmed, he is where spike/three/toys.js has him all the way: the fall here is for the picture under it)
function* warriorDrop(f,i){const B=S.ball,T=BALL.toys[i],go=B.wake+TOY.wake[i]+TOY.open[i];yield* until(()=>S.t>=go-1e-6,14);f.hidden=false;f.offstage=true;f.station=T.x;f.lane=f.dep=f.stepDep=T.d;f.facing=i?-1:1;f.build();const base=f.p.map(q=>[q.x,q.y]);
  f.pin=()=>{const u=clamp((S.t-go)/TOY.fall[i],0,1),y=(BALL.toy.y-60)*(1-u*u);f.p.forEach((q,k)=>{q.x=q.px=base[k][0];q.y=q.py=base[k][1]-y;});return null;};yield* until(()=>S.t>=go+TOY.fall[i],2);f.pin=null;
  B.cracks.push({i,x:T.x,d:T.d,t:S.t});S.shake=Math.max(S.shake,18);S.freeze=Math.max(S.freeze,.05);S.hooks.sound('boom',.9);S.hooks.sound('thud',800);dust(T.x-20,GB,1.6,T.d);dust(T.x+20,GB,1.6,T.d);ring(T.x,T.d,120,'#d8c2ff');
  f.action={t0:S.t,end:1.6,body:[{t:0,v:()=>({...f.guardBody(),crouch:.55,lean:.5})},{t:.5,v:()=>({...f.guardBody(),crouch:.55,lean:.5})},{t:1.6,v:()=>f.guardBody(),e:sstep}],arm:[{t:0,v:()=>f.guardArm()},{t:1.6,v:()=>f.guardArm()}]};}

// ----- scene 11: the same steps -----
// When the last of the two is down to a third (sk_ballfight.js says when): Ilyas and she go round him in the steps they danced. Four bars and two of the groove, its glance, its
// twirl and its dip, with him between them, and the cut lands on the dip's last beat.
const SAME=['prowl','roll','twirl','dip'],SAME_BEATS=DANCE.clickMap('same',4,8);
// (where on the floor: beside the last of them, clear of the room's ends)
// (and clear of the other one, wherever he has been left lying)
const SAME_D=88,sameAt=V=>{const c=V?V.station-40:450,down=S.F.filter(f=>f.team===1&&f.dead&&!f.npc).map(f=>f.p[PEL].x);let best=450,bs=-1e9;for(let x=240;x<=680;x+=20){const s=Math.min(190,...down.map(q=>Math.abs(q-x)))-Math.abs(x-c)*.25;if(s>bs){bs=s;best=x;}}return best;};
function* sameSteps(sv){const K=hero(),B=S.ball,L=B.lady,V=S.F.find(f=>f.team===1&&!f.npc&&!f.dead),T=BALLSAYS;letter(1);S.arena=ARENAS.ballroom;sv.sameX=sameAt(V);const x=sv.sameX,d=SAME_D;
  for(const f of [K,L,V])if(f){f.guarding=f.counter=false;f.action=null;f.intent=null;if(f.downed)standUp(f);}
  ballCam(x,460,2.2,{xn:x,wn:300,band:[80,470]});ufilm('f_look',1.5);K.facing=1;L.facing=-1;yield* all(goTo(K,x-32,d,220,{direct:true}),goTo(L,x+32,d,220,{direct:true}),V?goTo(V,clamp(x+(V.station<x?-124:124),BALL.fight.x0,BALL.fight.x1),BALL.fight.zMax,200,{direct:true}):wait(0),wait(1.4));
  // the decks are still down there in the pit, and the platter is still turning: a hand's weight of dust falls on the arm, and there it is again
  S.hooks.ball('music','groove');ufilm('f_needle',1.2);yield* all(redTo(1,1.0),wait(1.2));
  const D=ballDance('same',[...SAME,CODA[0]],SAME_BEATS,{m:DANCE.bodyOf(K),w:DANCE.bodyOf(L,LADY_HEEL),x,z:-d,turn:0});void D;dancePin(K,'m');dancePin(L,'w');K.stow=false;L.stow=false;
  // (he comes at them, and each time one of them is not where he struck, and the other is behind him)
  const swing=b=>(function*(){yield* untilBeat(b);if(V&&!V.dead){V.facing=Math.sign(x-V.station)||V.facing;V.action=foeSwing(V);S.hooks.sound('swoosh',2.2);}})(),cut=(b,who,k)=>(function*(){yield* untilBeat(b);if(V&&!V.dead)sameCut(V,who,k);})();
  if(V){V.zMax=BALL.fight.zMax+20;V.guarding=false;}
  yield* all(cutOnBeats([[0,'f_prowl'],[4,'f_prowl2'],[8,'f_roll'],[12,'f_low'],[16,'f_twirl'],[20,'f_twirl2'],[24,'f_dip'],[28,'f_end'],[32,null]],SAME_BEATS),V?circleHim(V,x,d):wait(0),swing(2),cut(4,L,.3),swing(9),cut(12,K,.4),swing(17),cut(20,L,.5),
    (function*(){yield* untilBeat(27.98);if(V&&!V.dead)sameKill(V);})());
  // (and he brings her up out of it, as he did)
  S.hooks.ball('music',null);yield* all(redTo(0,1.4),cutOnBeats([[32,'t_up'],[36,null]],SAME_BEATS));B.dance=null;K.pin=L.pin=null;settleDance(K,L);
  // she is pleased, and says so, and goes
  putAt(K,x-30,d,1);putAt(L,x+34,d,-1);K.facing=1;L.facing=-1;stowBlade(K);standEasy(K);standEasy(L);L.stow=true;ufilm('t_thanks',3.4);yield* says(T.thanks[0]);ufilm('t_around',3);yield* says(T.thanks[1]);
  ballCam(x+120,620,1.4,{xn:x+70,wn:360,band:[40,470]});yield* ballShot('t_go',2.6,goTo(L,x+430,130,150,{direct:true}));ufilm('t_grin',2.2);yield* wait(2.2);sameDone(sv);
  yield* filmHome({x:x+60,w:780,xn:x+30,wn:430,x1:BALL.x1+70},{u:[.42,-.2],high:88,off:210});}
// the warrior between them: he turns after whoever moved last, a step behind the beat
function* circleHim(V,x,d){yield* until(()=>{const b=ballBeat();if(b==null||V.dead)return true;const a=b<8?b*.32:b<16?2.6+(b-8)*.12:3.6;V.station=clamp(x+Math.cos(a)*(b<24?92:78),BALL.fight.x0,BALL.fight.x1);V.lane=clamp(d+Math.sin(a)*40+16,DEP_MIN,DEP_MAX);V.facing=Math.sign(x-V.station)||1;return b>=27.9;},30);}
function foeSwing(f){const a=f.arm,g=()=>f.guardBody();return{t0:S.t,end:1.0,body:[{t:0,v:g},{t:.3,v:()=>({...g(),lean:-.2}),e:sstep},{t:.5,v:()=>({...g(),lean:.5,crouch:.8}),e:eIn},{t:1.0,v:g,e:sstep}],arm:[{t:0,v:()=>f.guardArm()},{t:.3,v:{hand:{sh:[-.1*a,-.7*a]},wAng:-2.2,off:'grip',tilt:0},e:sstep},{t:.5,v:{hand:{sh:[.8*a,.2*a]},wAng:.7,off:'grip',tilt:.1},e:eIn},{t:1.0,v:()=>f.guardArm(),e:sstep}]};}
function sameCut(V,who,k){const c=V.p[CHE],fa=Math.sign(V.station-who.station)||1;V.motor=Math.min(V.motor,.55);for(const i of[CHE,HEAD,PEL])V.p[i].px-=fa*150*DT*k*2;if(S.gore!=='off')bleed({x:c.x,y:c.y+10},fa,10,V.dep,.5);sparks({x:c.x,y:c.y+4},12,'#fff1c9',V.dep);flash({x:c.x,y:c.y},24,'#fff1c9',V.dep);S.hooks.sound('hit',22,{A:who,D:V});S.shake=Math.max(S.shake,5);}
function sameKill(V){const c=V.p[CHE],K=hero(),fa=Math.sign(V.station-K.station)||1;S.slowT=Math.max(S.slowT,.6);S.freeze=Math.max(S.freeze,.08);S.shake=Math.max(S.shake,10);flash({x:c.x,y:c.y},40,'#fff1c9',V.dep);sparks({x:c.x,y:c.y},26,'#ffd36b',V.dep);S.hooks.sound('crit',40);if(S.gore!=='off')bleed({x:c.x,y:c.y},fa,26,V.dep,.9);sceneKill(V,fa);}
function sameDone(sv){const K=hero(),B=S.ball,L=B.lady,V=S.F.find(f=>f.team===1&&!f.npc&&!f.dead),x=sv.sameX??(sv.sameX=sameAt(V));ufilm(null);S.slowT=0;B.dance=null;K.pin=L.pin=null;B.look='dim';B.lookK=0;S.hooks.ball('music',null);if(V){V.zMax=null;sceneKill(V,1);}
  if(L.downed)standUp(L);putAt(L,x+430,130,1);L.gone=true;L.pin=null;L.stow=true;if(K.downed)standUp(K);K.guarding=K.counter=false;stowBlade(K);standEasy(K);putAt(K,x-30,SAME_D,1);}
function duetOver(){const K=hero(),B=S.ball;S.arena=ARENAS.ballroom;ufilm(null);B.look='dim';B.lady.gone=true;K.zMax=BALL.far-8;standEasy(K);stowBlade(K);}

// ===== SCENE 12: BACK TO THE DOOR =====
BALL_STAGES.push({key:'lobbyback',num:'',title:'',sub:'',part:'ball',arena:'restaurant',room:'lobby',next:'office',noFight:true,noXP:true,cardDur:0,foes:[],spawn:[[60,150]],flagsOut:{charged:true},
  setup(st){const K=hero(),B=S.story;S.lobbyWay=1;S.fade=1;B.lobbyFrom=lobbyBack();K.zMax=LOBBY.far+40;standEasy(K);stowBlade(K);putAt(K,LOBBY_WAY.x,LOBBY.far+14,1);K.build();},
  *intro(st){const K=hero();letter(1);camTo(200,700,0);Object.assign(S.camCut,{xn:80,wn:400,x0:-150});yield* all(fadeTo(0,.5),goTo(K,LOBBY_WAY.x+50,LOBBY.far-70,84,{direct:true}));},
  introSkip(st){},
  explore(st){const K=hero(),X=EXEC_DOOR.x;S.fade=0;K.zMax=LOBBY.far-10;putAt(K,LOBBY_WAY.x+50,LOBBY.far-70,1);
    return{bounds:{x0:-96,x1:836,z0:22,z1:LOBBY.far-14},view:760,viewN:440,cam:wideCam(-150,W+200),blocks:roomBlocks(),goal:{text:'Hallowell\u2019s door',hint:null,done:()=>!!S.story.atDoor},
      spots:[{id:'sable',label:'Sable',verb:'Look',when:()=>S.F.some(f=>f.name==='Sable'),x:clamp((S.F.find(f=>f.name==='Sable')||{p:[{x:500}]}).p[0].x-30,60,820),z:clamp((S.F.find(f=>f.name==='Sable')||{dep:120}).dep-14,24,200),at:{x:(S.F.find(f=>f.name==='Sable')||{p:[{x:500}]}).p[0].x,y:GB-22,d:(S.F.find(f=>f.name==='Sable')||{dep:120}).dep},*run(){yield* wait(.2);yield* think(BALLSAYS.sableLook);}},
        {id:'door',label:'Hallowell\u2019s door',verb:'Knock',key:true,x:X-40,z:LOBBY.far-20,at:{x:X,y:GB-84,d:LOBBY.far},*run(){S.story.atDoor=true;}}]};},
  *outro(st){const K=hero();letter(1);for(const f of S.F)if(f.dead)f.pin=null;camTo(EXEC_DOOR.x-80,800,1);Object.assign(S.camCut,{xn:EXEC_DOOR.x-40,wn:430});yield* think(BALLSAYS.knock,{dur:1.7,gap:.1});
    // the charge goes on the executive's door: the game's own breach
    const step=breachStart(null);yield* until(()=>{if(S.breach&&S.breach.charge&&K.charge){K.charge=null;S.story.flags.charged=true;}return step();},14);
    yield* wait(.4);yield* goTo(K,EXEC_DOOR.x,EXEC_DOOR.slots[0][1],100);K.offstage=true;yield* wait(.3);},
  outroSkip(st){S.story.flags.charged=true;hero().charge=null;}});
STAGES.splice(stageIx('office'),0,...BALL_STAGES);
// ===== BALL END =====
