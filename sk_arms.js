// ===== ARMS START =====
// The restaurant's weapons. Each named elf has his or her own: a signature weapon for the kind they start with, and elven work in
// their colours for any other kind they are given. The crews carry what their room has to hand: the dining room's sabres and
// carving knives, the kitchen's cleavers and spits, the lobby's issue arms, and out in the open, machetes and boat hooks. Every one
// keeps its kind's reach, weight, damage and tempo, so the fights are the same; what changes is what is in the hand and its name.
// A weapon carries its design (f.wdes, it.wdes on the floor) wherever it goes: dropped, left stuck in a body, picked up by someone
// else. The designs are drawn by sk_armsui.js; here they are only ids and names.
const ARMS={
  // each named elf's own weapon: the kind it is, and its name
  sig:{Qadir:{key:'axe',name:'Last Orders'},Iyla:{key:'spear',name:'Reservation'},Brask:{key:'dagger',name:'Corkscrew'},
    Orrin:{key:'sword',name:"Butcher's Bill"},Hesk:{key:'sword',name:'Cold Cut'},Odile:{key:'dagger',name:'Eighty-Six'},
    Sable:{key:'sword',name:'Clearance'},Doran:{key:'spear',name:'Doorman'},Kessa:{key:'dagger',name:'Skeleton Key'},
    Kade:{key:'sword',name:'Severance'},'Mr. Hallowell':{key:null,name:'Fine Print'}},
  // what each room's crew carries for each kind: [design, name]; where there are two, the man's seed picks
  crew:{
    dining:{sword:[['sabre','Champagne sabre']],dagger:[['carving','Carving knife'],['steak','Steak knife']],axe:[['fireaxe','Fire axe']],
      spear:[['windowpole','Window pole']],club:[['tableleg','Table leg']]},
    kitchen:{sword:[['kfalchion','Kitchen falchion']],dagger:[['boning','Boning knife'],['cleaver','Meat cleaver']],axe:[['meataxe',"Butcher's axe"]],
      spear:[['spit','Roasting spit']],club:[['rollingpin','Rolling pin'],['skillet','Skillet']]},
    lobby:{sword:[['gsword',"Guard's sword"]],dagger:[['gdagger',"Guard's dagger"]],axe:[['breachaxe','Breaching axe']],
      spear:[['halberd','Lobby halberd']],club:[['truncheon','Truncheon']]},
    street:{sword:[['machete','Machete']],dagger:[['flick','Flick knife'],['trench','Trench knife']],axe:[['fellingaxe','Felling axe']],
      spear:[['boathook','Boat hook']],club:[['pipe','Lead pipe'],['crowbar','Crowbar']]}}};
const ARMS_NAME={};for(const r in ARMS.crew)for(const k in ARMS.crew[r])for(const [d,n] of ARMS.crew[r][k])ARMS_NAME['crew:'+d]=n;
// a knife of the author's own (sk_noncadoui.js), Steeliea's: she wears it on her thigh, whichever side she is on
ARMS_NAME['crew:noncado']='Non Cado';ARMS_NAME['crew:leafblade']='Leafblade';
ARMS.own={Steeliea:{dagger:'crew:noncado'}};
// the room a crew member works in: where he comes in, or the street outside the restaurant
function armsRoom(f){return f.p2?'kitchen':f.p3?'lobby':S.arenaKey==='restaurant'?'dining':'street';}
// the design of a fighter's own weapon of this kind, or null: Amri's weapons, bare hands, and whatever lies about the room keep
// their old look; Kael's arc-blade is drawn by his own look. A crew member's table leg is his room's only if he came in with one.
function armsFor(f,key){
  if(!f||!key||!WEAPONS[key])return null;
  // Kael: his hip dagger, and any common weapon he is given, are made to go with the arc-blade (drawn by his own look)
  if(f.team===0&&!f.ally&&f.name===HERO_NAME)return key==='dagger'?'sig:Kael':key!=='elven'&&REAL_WEAPONS.includes(key)?'house:Kael:'+key:null;
  {const o=ARMS.own[f.name];if(o&&o[key])return o[key];}
  if(f.team!==1)return null;
  if(f.hench){const L=(ARMS.crew[armsRoom(f)]||{})[key];if(!L)return null;if(key==='club'&&!(f.hc&&f.hc.weapon==='club'))return null;
    return'crew:'+L[((f.seed||f.idx||0)>>>0)%L.length][0];}
  const s=ARMS.sig[f.name];if(!s||!REAL_WEAPONS.includes(key))return null;
  return s.key===key?'sig:'+f.name:'house:'+f.name+':'+key;}
S.hooks.arms=armsFor;
function armsCrewName(id){return id?ARMS_NAME[id]||null:null;}
// a crew's weapon goes by its own name wherever the weapon's name is shown; an elf's keeps its kind's name in the running text
// (Qadir's greataxe) and has its own name on the bench and in the help
{const desc=Object.getOwnPropertyDescriptor(Fighter.prototype,'wp'),VIEW={};
  Object.defineProperty(Fighter.prototype,'wp',{configurable:true,get(){const id=this.wdes;if(!id)return WEAPONS[this.weaponKey];
    const c=this._wv;if(c&&c.id===id&&c.k===this.weaponKey)return c.v;const base=WEAPONS[this.weaponKey],nm=ARMS_NAME[id],key=id+'|'+this.weaponKey;
    const v=nm&&base?VIEW[key]||(VIEW[key]=Object.create(base,{name:{value:nm},short:{value:nm}})):base;this._wv={id,k:this.weaponKey,v};return v;}});
  void desc;}
// what a dead fighter's own weapon was called, for his card
function ownWeaponName(f){return armsCrewName(armsFor(f,f.ownWeapon))||WEAPONS[f.ownWeapon].name;}
// a weapon lying about or stuck in a body, by its short name
function itemShort(it){return armsCrewName(it&&it.wdes)||WEAPONS[it.key].short;}
// the signature weapon's name, if this design is one
function armsSigName(id){if(!id||!id.startsWith('sig:'))return null;const s=ARMS.sig[id.slice(4)];return s?s.name:null;}
// as an elf readies his own weapon at the start of a fight, its name shows over him
{const _ra=readyAction;readyAction=function(f,t0,ev){const r=_ra(f,t0,ev),nm=r!=null?armsSigName(f.wdes):null;
  if(nm)ev.push({t:t0+.15,fn:()=>{if(!f.dead)S.callouts.push({i:f.idx,text:nm,age:0,life:1.5,dy:-8,arms:true});}});return r;};}
// ---------- a blade worn on the thigh ----------
// (asked for, 29 December 2026: Non Cado, on Steeliea; in 3D spike/three/thighrig.js.) The mouth of its sheath is down her leading leg, at and fore units along and
// before the bone, and her hand takes the handle grip units above it, and brings it away on a line that bows a little to the front (bow: how far, and how soon). In a fight it is drawn as any dagger is (readyAction); takeOut and putAway are for a scene.
const THIGH={Steeliea:{at:11.5,fore:2.4,grip:11.5,len:23.4,bow:[1.7,2.2],
  // (asked for, 29 December 2026: a second one, "strapped to her same thigh as the other, she will use this one in her other hand". It hangs before the first, and her
  // left hand comes across for it as her right goes down to the other: pull, how far it comes out)
  second:{id:'crew:leafblade',at:9.4,fore:7.4,grip:3.7,len:24,pull:21}}};
function secondOf(f){const w=f&&THIGH[f.name];return w&&w.second||null;}
// whether it is out: whenever the first is
function secondOut(f){return!!secondOf(f)&&!f.stow&&f.weaponKey==='dagger';}
// (painted, where the 3D cannot be had: in her hand once the draw has begun)
function secondHeld(f){return secondOut(f)&&!(f.sheath&&(f.sheath.back?S.t>=f.sheath.t0+f.sheath.out:S.t<(f.sheath.from??f.sheath.t0)));}
// its sheath, as scabFrame has the other's; and her left hand on the handle, s units of the blade out
function secondFrame(f){const w=secondOf(f),P=f.p[PEL],K=f.p[KNF],fa=f.facing,dx=K.x-P.x,dy=K.y-P.y,L=Math.hypot(dx,dy)||1,sx=dx/L,sy=dy/L;
  return{mouth:{x:P.x+sx*w.at+sy*fa*w.fore,y:P.y+sy*w.at-sx*fa*w.fore},sx,sy,len:w.len,grip:w.grip,pull:w.pull};}
function secondHilt(f,s){const q=secondFrame(f);return{x:q.mouth.x-q.sx*(q.grip+s),y:q.mouth.y-q.sy*(q.grip+s)};}
{const _sf=scabFrame;scabFrame=function(f,k){const w=THIGH[f.name];if(!w||(k||f.scab)!=='dagger')return _sf.apply(this,arguments);
  const P=f.p[PEL],K=f.p[KNF],fa=f.facing,dx=K.x-P.x,dy=K.y-P.y,L=Math.hypot(dx,dy)||1,sx=dx/L,sy=dy/L;
  return{mouth:{x:P.x+sx*w.at+sy*fa*w.fore,y:P.y+sy*w.at-sx*fa*w.fore},sx,sy,len:w.len,ang:Math.atan2(sy,sx*fa),grip:w.grip,bow:w.bow,fx:sy*fa,fy:-sx*fa};};
  // (the knife is curved, so its handle does not come away along the line of the sheath but a little before it)
  const _ha=hiltAt;hiltAt=function(f,s){const h=_ha.apply(this,arguments),q=scabFrame(f);if(q.bow){const b=q.bow[0]*(1-Math.exp(-Math.max(0,s)/q.bow[1]));h.x+=q.fx*b;h.y+=q.fy*b;}return h;};}
// (hilt: when her hand goes down to the handle and leaves it, from, by, from, by: the arm that hangs straight at her side bends for it. In a fight it is there from the start)
{const _ra=readyAction;readyAction=function(f,t0,ev){const r=_ra(f,t0,ev);if(!THIGH[f.name])return r;f.hilt=null;if(f.scab==='dagger'&&f.sheath&&readyKind(f)==='draw'){const R=READY.draw.dagger;f.sheath.from=t0+R.grip;for(const k of f.action.arm)if(typeof k.v==='object'&&k.t<=R.grip+R.pull){const v=k.v,w=secondOf(f),s=w&&k.t>R.grip?w.pull:0;k.v=()=>({...v,wAng:scabFrame(f,'dagger').ang,off:w?{fn:()=>secondHilt(f,s)}:v.off});}f.hilt=[t0-9,t0-8,t0+R.grip+R.pull,t0+R.grip+R.pull+R.swing];}return r;};}
// her hand on the hilt, s units of the blade out of the sheath
function atHilt(f,s){const q=scabFrame(f,f.weaponKey),G=f.guardArm(),w=secondOf(f);return{hand:{fn:()=>hiltAt(f,s)},wAng:q.ang,off:w?{fn:()=>secondHilt(f,s>0?w.pull:0)}:G.off,tilt:G.tilt||0};}
// taken out of its sheath: her hand down to it, a breath, the pull, and up into her guard. A scene steps it: yield* thighAct(f,true)
function takeOut(f,t0){const t1=.24,t2=t1+.10,t3=t2+.20,end=t3+.36,len=f.wp.len-6,E={...f.guardArm()},gB=()=>f.guardBody();
  f.scab=f.weaponKey;f.action={t0,end,body:[{t:0,v:gB},{t:end,v:gB}],arm:[{t:0,v:E},{t:t1,v:()=>atHilt(f,0),e:sstep},{t:t2,v:()=>atHilt(f,0)},{t:t3,v:()=>atHilt(f,len),e:u=>u*u*(3-2*u)},{t:end,v:()=>f.guardArm(),e:eOut}]};f.sheath={t0:t0+t1,out:t3-t1,from:t0+t2};f.hilt=[t0,t0+t1,t0+t3,t0+end];return{end:t0+end,at:t0+t1};}
// and back in it: over the mouth of it point down, in, and her hand let go
function putAway(f,t0){const t1=.36,t2=t1+.26,t3=t2+.12,end=t3+.34,len=f.wp.len-6,gA=()=>f.guardArm(),gB=()=>f.guardBody();
  f.scab=f.weaponKey;f.action={t0,end,body:[{t:0,v:gB},{t:end,v:gB}],arm:[{t:0,v:gA},{t:t1,v:()=>atHilt(f,len),e:sstep},{t:t2,v:()=>atHilt(f,0),e:sstep},{t:t3,v:()=>atHilt(f,0)},{t:end,v:gA,e:sstep}]};f.sheath={t0:t0+t1-.03,out:t3-t1+.05,back:true};f.hilt=[t0,t0+t1,t0+t3,t0+end];return{end:t0+end,at:t0+t3};}
function* thighAct(f,out){const A=out?takeOut(f,S.t):putAway(f,S.t);if(out)standEasy(f,false);let done=false;while(S.t<A.end){if(!done&&S.t>=A.at){done=true;if(out){f.stow=false;S.hooks.sound('shing',.6);}else{f.stow=true;f.sheath=null;standEasy(f,true);}}yield;}if(out)f.sheath=null;}
// ===== ARMS END =====
