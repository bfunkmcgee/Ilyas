// ===== THE NEW FIGHT RULES ON THE PAGE (28 Dec; a trial, with spike/duel/duel.js; in the page on the branch claude/combat-phrases only) =====
// While the trial's rules are on the page shows what each choice would do and leaves the weighing to the player: nothing is lit.
//   a command      how sure it is, what it does to the man picked (its damage, and whether it kills him, breaks his guard, puts him down or
//                  stops his big blow), the balance it costs, and who acts before Ilyas does again if he picks it
//   the row under  Flow: a tap puts one more of it into the next blow, round to none again, and the numbers above change with it; Step back; Hold
//   over each man  the state he is in, and under it what he means to do, how hard it would land and when
// The stances, the Shove, the Feint and the Drives stand down. A button on the title goes straight to the fight.
(function(){
'use strict';
const DU=window.DUEL;if(!DU)return;
const TONE={guard:'#a9c8ff',open:'#ff9d7a',coming:'#ffd36b',wind:'#ff6f6f',set:'#f3ead6',down:'#b9ae94'};
const SAY={guard:'little gets through it.',open:'for one blow.',coming:'he has to cross the floor.',wind:'drop or break him to stop it.',set:'ready for him.',down:'on the floor.'};
const css=document.createElement('style');css.textContent=`
.wrap[data-duel] #stnBar,.wrap[data-duel] #cmd-shove,.wrap[data-duel] #cmd-feint,.wrap[data-duel] #drives{display:none!important}
.wrap.hud[data-duel] .cg[data-g="strike"] .cg-grid{grid-template-columns:1fr 1fr!important}
.wrap.hud[data-mode="port"][data-duel] .cg[data-g="strike"] .cg-grid{grid-auto-rows:67px!important;min-height:135px}
.wrap.hud[data-mode="port"][data-duel] .cg[data-g="strike"] .cmd{padding:6px 8px 5px 13px;font-size:17px;line-height:20px;justify-content:flex-start}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd{position:relative}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd .tq{display:block!important;font-size:14px;line-height:18px;font-style:normal;color:#e6dcc0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:none}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd .tq::before{content:none!important;display:none!important}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd .tq b{color:#ffd98a;font-weight:600;font-style:normal}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd small:not(.tq){position:absolute;right:9px;top:7px;font-size:15px;line-height:18px;color:#f3ead6}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd .ft{display:none}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd .du3{display:flex;gap:6px;font-size:12.5px;line-height:16px;color:#b9ae94;white-space:nowrap;overflow:hidden;text-transform:none;letter-spacing:0;font-weight:400;font-family:var(--ui,inherit)}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd .du3 i{font-style:normal;color:#e2b65a;letter-spacing:-.5px}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd .du3 i.low{color:#ff8a6b}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd .du3 em{font-style:normal;overflow:hidden;text-overflow:ellipsis}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd .du3 u{text-decoration:none;opacity:.86}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd .du3 em.ok{color:#8fe3b0}
.wrap:not([data-duel]) .du3,.wrap:not([data-duel]) .du-row{display:none!important}
.du-row{display:grid;grid-template-columns:1.2fr 1.1fr .9fr;gap:5px;margin-top:5px}
.du-row button{min-height:44px;padding:3px 9px;background:rgba(20,15,28,.72);border:1px solid rgba(226,182,90,.34);border-radius:2px;color:#f3ead6;font:inherit;font-size:14.5px;line-height:17px;text-align:left;cursor:pointer}
.du-row button small{display:block;font-size:12px;line-height:15px;color:#b9ae94}
.du-row button:disabled{opacity:.42}
.du-row #duFlow i{font-style:normal;color:rgba(143,245,232,.34);letter-spacing:1px;margin-left:5px}.du-row #duFlow i b{color:#8ff5e8;font-weight:400}
.du-row #duFlow.on{border-color:#8ff5e8;background:rgba(40,96,96,.42)}.du-row #duFlow.on small{color:#c9fff7}
.du-rank{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px;padding:4px 6px;border-top:1px solid rgba(226,182,90,.14)}
.du-rank b{display:block;font-size:15px;color:#f3ead6}.du-rank small{display:block;font-size:12.5px;color:#b9ae94}
.du-rank select{flex:0 0 auto;min-height:36px;background:#15101c;color:#f3ead6;border:1px solid rgba(226,182,90,.5);border-radius:2px;font:inherit;padding:4px 8px}`;
document.head.appendChild(css);
const live=()=>DU.live(),human=()=>{const g=S.game,K=hero();return!!g&&g.phase==='input'&&g.active===0&&!isAI(0)&&!S.opening&&!!K&&!K.dead;};
const plain=K=>!!K&&!K.downed&&!K.clinch&&K.weaponKey==='elven';
const pips=n=>'◆'.repeat(n);
// who acts before he does again, in a few words
function next(L){if(!L.length)return['Ilyas again',1];const c=[];for(const f of L){const q=c.find(x=>x[0]===f);if(q)q[1]++;else c.push([f,1]);}return[c.map(([f,n])=>'<u style="color:'+f.color+'">'+f.name+(n>1?' ×'+n:'')+'</u>').join(' '),0];}
function what(o,D,k,n){const d=Math.round(o.dmg),out=[];
  if(o.kill)return'<b>Kills</b> · '+d;
  if(o.brk)out.push('breaks guard');else if(o.down)out.push('puts him down');else if(k==='overhead'&&D._duW)out.push('stops it');else if(k==='sweep'&&o.s==='guard')out.push('drops guard');
  else if(o.may)out.push('may kill');else if(o.stays)out.push('from here');else if(o.wh)out.push(k==='thrust'?'pulls him in':'goes in');
  return d+(out.length?' · <b>'+out[0]+'</b>':' damage');}
let memo='';
function fill(K,D){const n=Math.min(DU.spend,DU.flow(),DU.N.flow.spend),key=[S.game.turnNo,D.idx,n,K.foot,D.foot,D.hp,DU.state(D),D._duW,K.station|0,D.station|0,S.F.map(f=>f.ready|0).join()].join();
  if(key!==memo){memo=key;for(const k of ATTACKS){const b=$('cmd-'+k);if(!b)continue;let l=b.querySelector('.du3');if(!l){l=document.createElement('span');l.className='du3';b.appendChild(l);}
    if(!cmdValid(K,D,k)){l.innerHTML='';continue;}const o=DU.odds(K,D,k,n),[t,ok]=next(DU.before(K,o.cost,D,DU.delayOf(k,o,D),o.kill?D:null)),left=K.foot-o.foot;
    b._du=[Math.round(o.h*100)+'%',what(o,D,k,n)];l.innerHTML='<i'+(left<2?' class="low"':'')+'>'+pips(o.foot)+'</i><em'+(ok?' class="ok"':'')+'>'+t+'</em>';}}
  for(const k of ATTACKS){const b=$('cmd-'+k);if(b&&b._du&&!b.disabled){$('h-'+k).textContent=b._du[0];$('t-'+k).innerHTML=b._du[1];}}}
let row=null;
function rowOf(){if(row)return row;const cg=document.querySelector('.cg[data-g="strike"]');if(!cg)return null;row=document.createElement('div');row.className='du-row';
  row.innerHTML='<button type="button" id="duFlow"></button><button type="button" id="duBack">Step back<small></small></button><button type="button" id="duHold">Hold<small></small></button>';cg.appendChild(row);
  row.querySelector('#duFlow').addEventListener('click',()=>{if(!human())return;const m=Math.min(DU.flow(),DU.N.flow.spend);DU.spend=DU.spend>=m?0:DU.spend+1;memo='';updateStatus();});
  row.querySelector('#duBack').addEventListener('click',()=>humanCommand('withdraw'));row.querySelector('#duHold').addEventListener('click',()=>humanCommand('wait'));return row;}
const set=(el,h)=>{if(el.innerHTML!==h)el.innerHTML=h;};
{const uc=updateCommands;updateCommands=function(){uc.apply(this,arguments);const w=document.getElementById('wrap'),on=live(),K=cmdHero();if(!w)return;
  if(on&&!w.hasAttribute('data-duel'))w.setAttribute('data-duel','1');else if(!on&&w.hasAttribute('data-duel')){w.removeAttribute('data-duel');memo='';}
  if(!on)return;const D=K&&!K.dead?targetOf(K):null,ok=plain(K)&&!!D&&human(),r=rowOf();
  if(ok)fill(K,D);else{memo='';for(const k of ATTACKS){const b=$('cmd-'+k),l=b&&b.querySelector('.du3');if(l&&!plain(K))l.innerHTML='';}}
  if(!r)return;const n=DU.flow(),m=Math.min(n,DU.N.flow.spend),put=Math.min(DU.spend,m),fb=r.children[0];fb.disabled=!ok||!n;fb.classList.toggle('on',put>0);
  set(fb,'Flow<i><b>'+'◆'.repeat(n)+'</b>'+'◆'.repeat(DU.N.flow.max-n)+'</i><small>'+(put?'Put in '+put+': +'+Math.round(DU.N.flow.dmg*put*100)+'%':n?'Tap to put some in':'None yet')+'</small>');
  for(const[k,b]of[['withdraw',r.children[1]],['wait',r.children[2]]]){const v=ok&&cmdValid(K,D,k);b.disabled=!v;const[t]=v?next(DU.before(K,actionCost(K,k),null,0,null)):[''];set(b.querySelector('small'),v?(k==='wait'?(K.foot<footMaxOf(K)?'<span style="color:#8fe3b0">+'+pips(Math.min(DU.N.hold.foot,footMaxOf(K)-K.foot))+'</span> ':'')+'braced':'dodge big blows'):'');b.title=t;}};}
{const fl=footingLine;footingLine=function(){const K=cmdHero();if(!live()||!plain(K)||!human())return fl.apply(this,arguments);const D=targetOf(K);if(!D)return fl.apply(this,arguments);
  if(DU.stat.own<=2)return'<span class="fl-tip"><b style="color:#e2b65a">◆</b> is balance spent. Names act before Ilyas again.</span>';
  const s=DU.state(D);return`<span class="fl-tip">${D.name}: <b style="color:${TONE[s]}">${DU.WORD[s]}</b>, ${SAY[s]}</span>`;};}
// over each man: the state he is in, and under it what he means to do, how hard and when
{const l0=flowLabel;flowLabel=function(f,it,a,b){const r=l0.apply(this,arguments)||{a,b};if(!live())return r;const s=DU.state(f);if(!s)return r;const t=DU.threat(f),d=Math.round(t.dmg);
  const does=t.up?'Winds up':f._duW?'Big blow '+d:r.a.replace(/^▸ /,'').replace(/^([^·]+?)( ·|$)/,(m,x,y)=>x+(t.k&&d?' '+d:'')+y);return{a:DU.WORD[s],b:does+(r.b?' · '+r.b:''),tone:TONE[s]};};}
// ---------- the way in, and the rank to look at ----------
const RANKS=['His own','Novice','Trained','Veteran','Expert','Master'];
try{const r=+localStorage.getItem('sk_duel_rank');if(r>0&&r<6)DU.rank=r;}catch(e){/* nothing kept */}
DU.panel=host=>{const d=document.createElement('div');d.className='du-rank';d.innerHTML='<span><b>His rank, to look at</b><small>With the new fight rules, from the next fight on</small></span><select aria-label="His rank, to look at">'+RANKS.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')+'</select>';
  const s=d.querySelector('select');s.value=String(DU.rank);s.addEventListener('change',e=>{e.stopPropagation();DU.rank=+s.value;try{localStorage.setItem('sk_duel_rank',s.value);}catch(x){/* no storage */}});host.appendChild(d);};
const way=setInterval(()=>{const m=typeof ST_UI!=='undefined'&&ST_UI.menu,at=m&&m.querySelector('.st-btns');if(!at)return;clearInterval(way);if(m.querySelector('#stTrial'))return;
  const b=document.createElement('button');b.type='button';b.className='st-btn st-go';b.id='stTrial';b.textContent='Dining room, new rules';b.addEventListener('click',()=>{ensureAudio();DU.want=true;if(window.LOOK2){LOOK2.duel=true;}storyGo('dining');});at.insertBefore(b,at.firstChild);},120);
})();
