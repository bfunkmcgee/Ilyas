// ===== THE NEW FIGHT RULES ON THE PAGE (since V143; with spike/duel/duel.js; on the published page, not in test_page.html) =====
// One panel for the whole of a turn, in place of the five tabs, the stances, the Drives and the row that took the next blow ahead of time
// ("couldn't the UI options be simplified?"). The game's own buttons are still made, and hidden: this one presses them.
//   four commands   what each would do to the man picked, how sure it is, and who acts before Ilyas does again: a chip a man, in his colour.
//                   What a command always costs is not on it. It is marked only when it would leave him off balance
//   three below     Hold; Flow, all of it or none; Aether, which opens his spells in the commands' place
//   a gold strip    over them, only while the room offers something (a man to hurl into another, a table, a lamp)
//   down or held    the few things he can do then, in the commands' place
// Over each man: what he means to do and how hard, and the state he is in when it is one that matters.
(function(){
'use strict';
const DU=window.DUEL;if(!DU)return;
const TONE={guard:'#a9c8ff',open:'#ff9d7a',coming:'#ffd36b',wind:'#ff6f6f',set:'#f2cf86',down:'#b9ae94'};
const css=document.createElement('style');css.textContent=`
.wrap[data-duel] #commands>:not(#duDock),.wrap[data-duel] #feelNext{display:none!important}
.wrap.hud[data-duel] .commands{display:block!important}
.wrap.hud[data-duel]:not([data-mode="port"]) .commands{left:50%!important;right:auto!important;width:min(1120px,calc(100% - 20px));transform:translateX(-50%);padding:5px;background:rgba(10,8,14,.9);border:1px solid var(--gl-line2)}
.wrap:not([data-duel]) #duDock{display:none}
#duDock{display:grid;gap:5px;font-family:var(--ui)}
/* (a sideways phone, a tablet or a desk: all of it on one line, so that the fight keeps the height) */
.wrap:not([data-mode="port"]) #duDock{grid-template-columns:minmax(0,4fr) minmax(0,2.4fr)}
.wrap:not([data-mode="port"]) #duDock .du-rooms,.wrap:not([data-mode="port"]) #duDock .du-key,.wrap:not([data-mode="port"]) #duDock .du-few{grid-column:1/-1}
.wrap:not([data-mode="port"]) #duDock .du-grid{grid-template-columns:repeat(var(--n,4),minmax(0,1fr));min-height:0}
.wrap:not([data-mode="port"]) #duDock .du-row button{height:57px}
.wrap[data-mode="land"] #duDock{grid-template-columns:minmax(0,5fr) minmax(0,2.5fr)}
.wrap[data-mode="land"] #duDock .du-c{padding:0 7px 0 8px;column-gap:3px}.wrap[data-mode="land"] #duDock .du-c b{font-size:15px}.wrap[data-mode="land"] #duDock .du-c b i{font-size:10px;margin-left:3px}
.wrap[data-mode="land"] #duDock .du-c em{font-size:13.5px}.wrap[data-mode="land"] #duDock .du-c>span{font-size:12px}.wrap[data-mode="land"] #duDock .du-chip+.du-chip{margin-left:-5px}.wrap[data-mode="land"] #duDock .du-c .n:not(:last-child){display:none}
.wrap[data-mode="land"] #duDock .du-row button{padding:0 7px 0 8px;font-size:14px}.wrap[data-mode="land"] #duDock .du-row i{margin-left:3px;letter-spacing:0;font-size:12px}
#duDock button{appearance:none;min-width:0;margin:0;color:#f3ead6;font:500 14px/17px var(--ui);text-align:left;cursor:pointer;background:rgba(20,15,28,.72);border:1px solid rgba(226,182,90,.26);border-radius:2px;letter-spacing:0;text-transform:none}
#duDock button:disabled{opacity:.4;cursor:default}
#duDock button:active:not(:disabled){background:rgba(226,182,90,.2)}
#duDock button:focus-visible{outline:2px solid #e2b65a;outline-offset:-2px}
.du-grid{display:grid;grid-template-columns:1fr 1fr;gap:5px;min-height:119px;align-content:start}.du-few{min-height:0}
#duDock .du-c{display:grid;grid-template-columns:1fr auto;align-content:center;gap:3px 3px;height:57px;padding:0 10px 0 11px}
.du-c b{font-weight:600;font-size:17.5px;line-height:20px;white-space:nowrap}.du-c b i{font-style:normal;font-size:12px;color:#ff7a5c;margin-left:6px;vertical-align:1px}
.du-c em{font-style:normal;font-size:15px;line-height:20px;color:#cfc4a8;text-align:right}
.du-c span{font-size:14px;line-height:18px;color:#cfc4a8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.du-c .n{text-decoration:none}.du-c span q{quotes:none;color:#ffd98a}
.du-c u .du-chip+.du-chip{margin-left:-2px;box-shadow:0 0 0 1px #17111f}
/* (three or four of them leave the words their room) */
.du-c u .du-chip:nth-last-child(n+3)~.du-chip{margin-left:-2.5px}.du-c u .du-chip:nth-last-child(n+4)~.du-chip{margin-left:-6px}
.du-c u{display:flex;justify-content:flex-end;align-items:center;text-decoration:none;font-size:13px;line-height:18px;color:#8fe3b0}
p.du-key.du-say{color:#ffd98a}.du-chip.two{font-size:9px!important;letter-spacing:-.3px}.du-chip{display:inline-block;width:16px;height:16px;border-radius:50%;text-align:center;font:700 10.5px/16px var(--ui);color:#120d18;background:var(--c)}
#duDock .du-full{grid-column:1/-1}
.du-row{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:5px}
#duDock .du-row button{height:42px;padding:0 10px 0 11px;font-size:15px;white-space:nowrap;overflow:hidden}
.du-row small{display:block;font-size:12px;line-height:14px;color:#b9ae94;overflow:hidden;text-overflow:ellipsis}
.du-row i{font-style:normal;color:rgba(143,245,232,.3);letter-spacing:1px;margin-left:5px}.du-row i b{color:#8ff5e8;font-weight:400}
#duDock .du-row .on{border-color:#8ff5e8;background:rgba(40,96,96,.45)}.du-row .on small{color:#c9fff7}
.du-rooms{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:5px}
.du-room span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#duDock .du-room{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;height:36px;padding:0 11px;color:#ffe2a0;border-color:rgba(226,182,90,.75);background:linear-gradient(90deg,rgba(226,182,90,.24),rgba(226,182,90,.07))}
.du-room em{font-style:normal;color:#cfc4a8}
.du-key{margin:0;font-size:13px;line-height:18px;color:#b9ae94;text-align:center;white-space:nowrap;overflow:hidden}.du-key i{font-style:normal;color:#ff7a5c}
.du-key .du-chip{width:15px;height:15px;line-height:15px;font-size:10px;vertical-align:middle;position:relative;top:-1px}
.wrap.hud[data-duel] .opening.react .op-btns button.best,.wrap.hud[data-duel] .opening.react .op-btns button.flow-pick{background:none;box-shadow:none}
.wrap.hud[data-duel] .opening.react .op-btns button::before,.wrap.hud[data-duel] .opening.react .op-btns button.flow-pick>span:first-child::before{display:none!important;content:none!important}
.wrap.hud[data-duel] .opening.react .op-btns button>span::after{content:none!important}
.wrap.hud[data-duel] .opening.react .op-btns{grid-template-columns:repeat(var(--du-n,3),minmax(0,1fr))!important}
.wrap.hud[data-duel] .opening.react .op-btns button small{color:#e6dcc0;font-size:13px}
.wrap.hud[data-duel] .opening.flowq:not(.react) .op-btns{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.wrap.hud[data-duel] .opening.flowq:not(.react) .op-btns button{border-left:0!important;font-size:15px!important}`;
document.head.appendChild(css);
const live=()=>DU.live(),human=()=>{const g=S.game,K=hero();return!!g&&g.phase==='input'&&g.active===0&&!isAI(0)&&!S.opening&&!!K&&!K.dead;};
const plain=K=>!!K&&!K.downed&&!K.clinch&&K.weaponKey==='elven';
const pct=x=>Math.round(x*20)*5+'%';   // (to the nearest five: the dice are twenty-sided, and no finer than that)
// (his first letter; the first two while another man there has the same one)
const chip=f=>{const two=S.F.some(o=>o!==f&&o.team===1&&!o.dead&&o.name[0]===f.name[0]);return'<s class="du-chip'+(two?' two':'')+'" style="--c:'+f.color+';text-decoration:none">'+f.name.slice(0,two?2:1)+'</s>';};
// The first fight of the game says what each thing is as it first comes up: a line a turn, under the buttons, and never the same one twice
const TEACH={field:[['wind','Winding up: a big blow is next. Stop him, or Hold.'],['guard','Guard up: Sweep goes under it, Overhead breaks it.'],['coming','Coming in: Thrust hits hard, Sweep trips him.'],['open','Open: any blow is surer, and Thrust hits hardest.'],['two','Two men close: one killing blow can take both.'],['flow','Flow: tap it, and the next blow hits harder.']]};
let told={},line=null;V11.duelStart.push(()=>{told={};line=null;});
const pair=()=>{const F=foes().filter(f=>!f.walkIn&&!f.downed);return F.some(a=>F.some(b=>b!==a&&Math.abs(a.station-b.station)<104&&Math.abs(a.lane-b.lane)<66));};
function teach(D,fl){const L=S.story&&TEACH[S.story.key],n=S.game.turnNo;if(!L)return'';if(line&&line.n===n)return line.t;const st=[D,...foes().filter(f=>f!==D&&!f.walkIn)].map(f=>DU.state(f)),q=L.find(q=>!told[q[0]]&&(q[0]==='flow'?fl>0:q[0]==='two'?pair():st.includes(q[0])));if(q)told[q[0]]=1;line={n,t:q?q[1]:''};return line.t;}
// who acts before he does again: a chip a man, and again for a man who acts twice
const next=L=>L.length?L.slice(0,4).map(f=>chip(f)).join(''):'again';
// what a blow does, in as few words as there are
// (Iyla is a woman, names.md; the others in this room are men)
const him=D=>D.name==='Iyla'?'her':'him';
function what(o,D,k){const d=Math.round(o.dmg);if(o.kill)return'<q>Kills '+(o.both?'both':o.mayBoth?'1, maybe 2':him(D))+'</q>';
  const w=D._duW&&(k==='overhead'||o.down)?'stops '+him(D):o.brk?'breaks guard':o.down?'drops '+him(D):k==='sweep'&&o.s==='guard'?'opens guard':o.may?'may kill'+(o.mayBoth?' both':''):'';return'<s class="n">'+d+' </s>'+(w?'<q>'+w+'</q>':'damage');}
// what the room offers: in full when there is one thing, short when there are two side by side
const room=(m,two)=>m.cmd==='hurl'?(two?m.D.name+' into '+m.E.name:'Hurl '+m.D.name+' into '+m.E.name):m.cmd==='pane'?(two?m.D.name+' through '+divThe(m.w).replace(/^the /,''):'Put '+m.D.name+' through '+divThe(m.w)):m.cmd==='flip'?(two?'Flip the table':m.on?'Flip '+m.D.name+' off the table':'Flip the table on '+m.D.name):(two?'Lamp on '+m.D.name:'Drop the lamp on '+m.D.name);
let dock=null,spells=false,memo='';
function build(){if(dock)return dock;const c=$('commands');if(!c)return null;dock=document.createElement('div');dock.id='duDock';c.appendChild(dock);
  dock.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!human())return;const k=b.dataset.k,x=b.dataset.x;
    if(k){spells=false;humanCommand(k);}
    else if(b.dataset.s){spells=false;humanSpell(b.dataset.s);}
    else if(x==='flow'){DU.spend=DU.spend?0:DU.flow();memo='';draw();}
    else if(x==='aether'){spells=!spells;memo='';draw();}});return dock;}
// the things he can do when he is down, held or without his blade: whatever the game's own buttons have to press now
function others(){let L=[];for(const k of CMD_ORDER){const b=$('cmd-'+k);if(!b||b.hidden||b.disabled)continue;const act=slotAction(hero(),targetOf(hero()),k),h=$('h-'+k).textContent,m=/\d+%/.exec(h);L.push([k,$('n-'+k).textContent,m?m[0]:'',$('t-'+k).textContent,act]);}
  // (the elbow, the knee and the head are one thing to choose: the surest of them. And to do nothing is only there when nothing else is)
  const d=L.filter(q=>DIRTY.includes(q[4])).sort((a,b)=>parseInt(b[2])-parseInt(a[2]));L=L.filter(q=>!DIRTY.includes(q[4])||q===d[0]);if(L.length>1)L=L.filter(q=>q[4]!=='wait');return L.slice(0,6);}
function draw(){const K=hero();if(!live()||!K||!build())return;const ok=human(),D=K.dead?null:targetOf(K),p=plain(K);if(!ok||!D){for(const b of dock.querySelectorAll('button'))b.disabled=true;memo='';return;}
  if(DU._turn!==S.game.turnNo){DU._turn=S.game.turnNo;spells=false;}
  const fl=DU.flow(),n=DU.spend?fl:0,ae=K.aether||0,rooms=p&&!spells?roomMoves(K).slice(0,2):[],oth=p?null:others(),
    key=[S.game.turnNo,D.idx,n,fl,ae,spells,p,K.foot,D.foot,D.hp,DU.state(D),K.station|0,D.station|0,rooms.map(m=>m.cmd+m.D.idx).join(),oth?oth.map(q=>q[0]).join():'',S.F.map(f=>(f.ready|0)+(f._duW?'w':'')).join()].join();
  if(key===memo)return;memo=key;let h='';
  if(rooms.length)h+='<div class="du-rooms">'+rooms.map((m,i)=>'<button type="button" class="du-room" data-k="room'+(i+1)+'"><span>'+room(m,rooms.length>1)+'</span><em>'+pct(roomChance(K,m))+'</em></button>').join('')+'</div>';
  h+='<div class="du-grid'+(oth?' du-few':'')+'" style="--n:'+(oth?Math.min(6,Math.max(2,oth.length)):spells?3:4)+'">';
  if(oth)h+=oth.map(([k,a,b,t])=>'<button type="button" class="du-c" data-k="'+k+'"><b>'+a+'</b><em>'+b+'</em><span>'+t+'</span></button>').join('')||'<button type="button" class="du-c du-full" data-k="wait"><b>Wait</b></button>';
  else if(spells)for(const k in SPELLS){const q=$('mg-'+k);if(!q||q.hidden)continue;const inf=spellInfo(K,D,k),m=/\d+%/.exec(inf.h||'');h+='<button type="button" class="du-c" data-s="'+k+'"'+(q.disabled?' disabled':'')+'><b>'+SPELLS[k].name+'</b><em>'+(m?m[0]:'')+'</em><span>'+(ae<SPELLS[k].cost?'Needs '+SPELLS[k].cost+' Aether':SPELLS[k].cost+' Aether')+'</span></button>';}
  else for(const k of ATTACKS){if(!cmdValid(K,D,k)){h+='<button type="button" class="du-c" disabled><b>'+ACTIONS[k].name+'</b><em></em><span>Out of reach</span></button>';continue;}
    const o=DU.odds(K,D,k,n),L=DU.after(K,k,D,o),w=what(o,D,k);
    h+='<button type="button" class="du-c" data-k="'+k+'"><b>'+ACTIONS[k].name+(K.foot-o.foot<2?'<i>◆</i>':'')+'</b><em>'+pct(o.h)+'</em><span>'+w+'</span><u>'+next(L)+'</u></button>';}
  h+='</div>';
  if(p){const st=DU.steps(K),short=footMaxOf(K)-K.foot,mage=$('magic')&&!$('magic').hidden,mx=DU.N.flow.max;
    h+='<div class="du-row"><button type="button" data-k="wait"'+(cmdValid(K,D,'wait')?'':' disabled')+'>Hold<small>'+(st?'steps back':short>0?'+'+Math.min(DU.N.hold.foot,short)+' balance':'braced')+'</small></button>'+
     '<button type="button" data-x="flow"'+(n?' class="on"':'')+(fl&&!spells?'':' disabled')+'>Flow<i><b>'+'◆'.repeat(fl)+'</b>'+'◆'.repeat(mx-fl)+'</i><small>'+(n?'+'+Math.round(DU.N.flow.dmg*fl*100)+'% this blow':fl?'tap to use':'none yet')+'</small></button>'+
     (mage?'<button type="button" data-x="aether"'+(spells?' class="on"':'')+'>Aether '+ae+'<small>'+(spells?'back':'spells')+'</small></button>':'')+'</div>';}
  if(p&&!spells&&DU.stat.own<=1){const f=foes()[0];if(f)h+='<p class="du-key">'+chip(f)+' acts before Ilyas again. <i>◆</i> Off balance after.</p>';}
  else if(p&&!spells){const t=teach(D,fl);if(t)h+='<p class="du-key du-say">'+t+'</p>';}
  dock.innerHTML=h;HUD.measAt=0;}
{const uc=updateCommands;updateCommands=function(){uc.apply(this,arguments);const w=document.getElementById('wrap'),on=live();if(!w)return;
  if(on!==w.hasAttribute('data-duel')){if(on)w.setAttribute('data-duel','1');else w.removeAttribute('data-duel');memo='';}if(on)draw();};}

// ---------- over each man ----------
// what he means to do and how hard; and over that the state he is in, when it is one that changes what works on him
{const l0=flowLabel;flowLabel=function(f,it,a,b){const r=l0.apply(this,arguments)||{a,b};if(!live())return r;const s=DU.state(f);if(!s)return r;const t=DU.threat(f),d=Math.round(t.dmg),nm=r.a.replace(/^▸ /,'').split(' · ')[0];
  const does=t.up?'winds up next':(t.k&&d?nm+' '+d:nm)+(f._back?', from behind':'');
  return s==='wind'?{a:'Big blow '+d,b:f._back?'from behind':'',tone:TONE.wind}:s==='set'?{a:does[0].toUpperCase()+does.slice(1),b:'',tone:TONE.set}:{a:DU.WORD[s],b:does,tone:TONE[s]};};}
// (a man at his back is in his own label now, and Flow is on its button: neither is said twice)
{let L=false;const fa=facingAway;facingAway=function(){return L?false:fa.apply(this,arguments);};const dl=drawLabels;drawLabels=function(){L=live();try{return dl.apply(this,arguments);}finally{L=false;}};}
{const hb=hudBadgeAt;hudBadgeAt=function(){return live()?{top:-9e3,right:0}:hb.apply(this,arguments);};}

// (and what the room offers is on the strip, in words: its lines over the picture stand down)
{const i=V11UI.world.indexOf(drawRoomGuides),g=drawRoomGuides;if(i>=0)V11UI.world[i]=()=>{if(!live())g();};}

// ---------- the answers to a blow ----------
// what each one is for, beside how often it works. (The game's own window says how often the blow still lands; here every number on every
// button is the chance that he does what it says, so more is always better)
// (a command has one name wherever it is offered)
{const ol=openingLabel;openingLabel=function(o,k){return live()&&o&&o.f===hero()&&!o.f.clinch&&o.source!=='react'&&o.source!=='stop'&&ATTACKS.includes(k)?ACTIONS[k].name:ol.apply(this,arguments);};}
{const oh=openingHint;openingHint=function(o,k){if(!live()||!o||o.f!==hero())return oh.apply(this,arguments);
  if(o.source!=='react'){if(k==='hold')return'';if(!ATTACKS.includes(k)||o.f.clinch)return oh.apply(this,arguments);const q=DU.odds(o.f,o.opp,k,0);return pct(q.h)+(q.kill?', kills'+(q.both?' both':''):q.down?', drops '+him(o.opp):'');}
  const p=100-reactPct(o,k)+'%';const P=k==='turn'?turnPartner(o.f,o.opp):null;
  if(k==='slip'&&window.SLIP&&o.attack!=='sweep'){const A=o.opp,D=o.f;if(SLIP.room(A,D,D.station-(Math.sign(D.station-A.station)||1)*66))return p+', to '+(him(A)==='him'?'his':'her')+' back';}
  return k==='counter'?p+', deep cut':k==='ward'?p+', 1 Aether':P?p+', into '+P.name:p;};}
{const h=S.hooks.opening;S.hooks.opening=function(o){const r=h.apply(this,arguments);if(live()&&o&&o.source==='react'){const n=openingChoices(o).length,e=$('opBtns');if(e)e.style.setProperty('--du-n',n===4?2:n);$('opSub').textContent='the chance that each works';if(o.opp._duB)$('opTitle').textContent='Big blow, '+Math.round(DU.threat(o.opp).dmg);}return r;};}
})();
