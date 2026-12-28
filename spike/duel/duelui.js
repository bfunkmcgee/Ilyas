// ===== THE NEW FIGHT RULES ON THE PAGE (28 Dec; a trial, with spike/duel/duel.js; in the page on the branch claude/combat-phrases only) =====
// While the trial's rules are on: the Strike tab is the four commands with the job each does, the one that suits the man he faces lit;
// the stances, the Shove, the Feint and the Drives stand down; the label over each man leads with the state he is in; the line under the
// commands says what that state wants. A button on the title goes straight to the fight.
(function(){
'use strict';
const DU=window.DUEL;if(!DU)return;
const TONE={guard:'#a9c8ff',open:'#ff9d7a',coming:'#ffd36b',set:'#f3ead6',down:'#b9ae94'};
const SAY={guard:'Overhead breaks it.',open:'Thrust goes straight in.',coming:'Sweep takes his legs.',set:'Slash does the most.',down:'Any blow finishes what is started.'};
const css=document.createElement('style');css.textContent=`
.wrap[data-duel] #stnBar,.wrap[data-duel] #cmd-shove,.wrap[data-duel] #cmd-feint,.wrap[data-duel] #drives{display:none!important}
.wrap.hud[data-duel] .cg[data-g="strike"] .cg-grid{grid-template-columns:1fr 1fr!important}
.wrap.hud[data-mode="port"][data-duel] .cg[data-g="strike"] .cg-grid{grid-auto-rows:58px!important;min-height:117px}
.wrap.hud[data-mode="port"][data-duel] .cg[data-g="strike"] .cmd{padding:5px 8px 5px 14px;font-size:17px;line-height:20px}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd .tq{display:block!important;font-size:13.5px;line-height:16px;color:#cfc4a8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:none}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd small:not(.tq){position:absolute;right:10px;top:6px;font-size:13.5px;line-height:18px;color:#b9ae94}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd .ft{display:none}
.wrap.hud[data-duel] .cg[data-g="strike"] .cmd{position:relative}
.wrap.hud[data-duel] .cmd.fit{background:linear-gradient(180deg,rgba(233,196,110,.26),rgba(233,196,110,.07))!important;box-shadow:inset 0 0 0 1.5px #e2b65a}
.wrap.hud[data-duel] .cmd.fit .tq,.wrap.hud[data-duel] .cmd.fit small:not(.tq){color:#ffe2a0!important}
.wrap.hud[data-duel] .cmd.poor:not(.fit){opacity:.62}
.du-rank{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px;padding:4px 6px;border-top:1px solid rgba(226,182,90,.14)}
.du-rank b{display:block;font-size:15px;color:#f3ead6}.du-rank small{display:block;font-size:12.5px;color:#b9ae94}
.du-rank select{flex:0 0 auto;min-height:36px;background:#15101c;color:#f3ead6;border:1px solid rgba(226,182,90,.5);border-radius:2px;font:inherit;padding:4px 8px}`;
document.head.appendChild(css);
const live=()=>DU.live(),human=()=>{const g=S.game,K=hero();return!!g&&g.phase==='input'&&g.active===0&&!isAI(0)&&!S.opening&&!!K&&!K.dead;};
const plain=K=>!!K&&!K.downed&&!K.clinch&&K.weaponKey==='elven';
{const uc=updateCommands;updateCommands=function(){uc.apply(this,arguments);const w=document.getElementById('wrap'),on=live(),K=cmdHero();if(!w)return;
  if(on&&!w.hasAttribute('data-duel'))w.setAttribute('data-duel','1');else if(!on&&w.hasAttribute('data-duel')){w.removeAttribute('data-duel');for(const k of ATTACKS){const b=$('cmd-'+k);if(b)b.classList.remove('fit','poor');}}
  if(!on)return;const D=K&&!K.dead?targetOf(K):null,s=D?DU.state(D):null,ok=plain(K)&&D&&human();
  for(const k of ATTACKS){const b=$('cmd-'+k);if(!b)continue;const m=s&&DU.N.m[s];b.classList.toggle('fit',!!(ok&&DU.BEST[s]===k));b.classList.toggle('poor',!!(ok&&m&&m[k][0]<0));
    if(!plain(K)||!D)continue;$('t-'+k).textContent=DU.JOB[k];if(ok&&!b.disabled)$('h-'+k).textContent=Math.round(hitChance(K,D,k)*100)+'%';}};}
{const fl=footingLine;footingLine=function(){const K=cmdHero();if(!live()||!plain(K)||!human())return fl.apply(this,arguments);const D=targetOf(K);if(!D)return fl.apply(this,arguments);
  const s=DU.state(D);return`<span class="fl-tip">${DU.whipOK(K,D)?'<b>Whip</b> · ':''}${D.name}: <b style="color:${TONE[s]}">${DU.WORD[s]}</b>. ${SAY[s]}</span>`;};}
// over each man: the state he is in, and under it what he means to do and when
{const l0=flowLabel;flowLabel=function(f,it,a,b){const r=l0.apply(this,arguments)||{a,b};if(!live())return r;const s=DU.state(f);if(!s)return r;return{a:DU.WORD[s],b:r.a.replace(/^▸ /,'')+(r.b?' · '+r.b:''),tone:TONE[s]};};}
// ---------- the way in, and the rank to look at ----------
const RANKS=['His own','Novice','Trained','Veteran','Expert','Master'];
try{const r=+localStorage.getItem('sk_duel_rank');if(r>0&&r<6)DU.rank=r;}catch(e){/* nothing kept */}
DU.panel=host=>{const d=document.createElement('div');d.className='du-rank';d.innerHTML='<span><b>His rank, to look at</b><small>With the new fight rules, from the next fight on</small></span><select aria-label="His rank, to look at">'+RANKS.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')+'</select>';
  const s=d.querySelector('select');s.value=String(DU.rank);s.addEventListener('change',e=>{e.stopPropagation();DU.rank=+s.value;try{localStorage.setItem('sk_duel_rank',s.value);}catch(x){/* no storage */}});host.appendChild(d);};
const way=setInterval(()=>{const m=typeof ST_UI!=='undefined'&&ST_UI.menu,at=m&&m.querySelector('.st-btns');if(!at)return;clearInterval(way);if(m.querySelector('#stTrial'))return;
  const b=document.createElement('button');b.type='button';b.className='st-btn st-go';b.id='stTrial';b.textContent='Dining room, new rules';b.addEventListener('click',()=>{ensureAudio();DU.want=true;if(window.LOOK2){LOOK2.duel=true;}storyGo('dining');});at.insertBefore(b,at.firstChild);},120);
})();
