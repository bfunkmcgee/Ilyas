// ===== THE FIGHT FEEL TEST: its panel (Dec 22; spike/feel/README.md). Not part of the game's build. =====
// The six changes are the game's own since V124 (sk_feel.js, sk_feelui.js). This page puts a switch on each, starts its fights, and
// (watch.js) shows any special kill or version of a blow by itself.
(function(){
'use strict';
const KEYS=['cam','flash','flow','fresh','moves','kills'];
try{const o=JSON.parse(localStorage.getItem('sk_feel')||'null');if(o)for(const k of KEYS)if(typeof o[k]==='boolean')FEEL[k]=o[k];}catch(e){/* no storage: as it opens */}
const keep=()=>{try{localStorage.setItem('sk_feel',JSON.stringify(Object.fromEntries(KEYS.map(k=>[k,FEEL[k]]))));}catch(e){/* not kept */}};

// ---------- the page ----------
// (its headings and its line of counts have names of their own: the Phaser view puts its rows ahead of the panel's first .fw-h)
// the test's switches at the head of the Options panel (its button says Test here); New / Old beside it turns all six at once
const css=`
#feelReel{position:absolute;z-index:6;left:10px;right:10px;bottom:max(12px,env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:1fr auto auto auto;align-items:stretch;background:rgba(12,9,16,.9);border:1px solid rgba(226,182,90,.5);border-radius:2px;touch-action:manipulation}
#feelReel[hidden]{display:none}
#feelReel span{align-self:center;padding:0 10px;font:700 15px/1.15 "Barlow Semi Condensed","Arial Narrow",sans-serif;color:#f3ead6}
#feelReel small{display:block;font-weight:600;font-size:12px;color:#b9ae94}
#feelReel button{appearance:none;margin:0;min-width:66px;min-height:52px;padding:0 10px;background:none;border:0;border-left:1px solid rgba(226,182,90,.22);color:#ffe9b0;font:700 15px/1 "Barlow Semi Condensed","Arial Narrow",sans-serif;cursor:pointer}
body.feel-reel #commands,body.feel-reel #feelNext{visibility:hidden}
.feel-k{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.feel-h{margin:12px 0 6px;font:700 11px/1 "Barlow Semi Condensed","Arial Narrow",sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#8f866f}
#feelBtn{left:calc(max(10px,env(safe-area-inset-left,0px)) + 66px)}
#feelBtn[aria-pressed="true"]{background:#e2b65a;color:#17130c}
`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));
const PARTS=[['cam','Closer camera','In on the two fighting, wide on your turn (upright phone)'],['flash','Clear impacts','The burst goes behind the man you hit'],
  ['flow','Flow without the stop','Chips that play through, and a Next row to pick ahead'],['fresh','Nothing twice running','A flourish waits for two other blows'],
  ['moves','Every blow its versions','Three or four ways for each flourish, and for blows that had one'],['kills','Special kills','By the Flow, a wall, a table, a turned back, your stance, or the last man standing']];
const FIGHTS=[['kitchen','The Kitchen','Orrin, Hesk and Odile'],['dining','The Dining Room','Brask, Iyla and a waiter'],['vargo','Lamplight Street','Qadir, one on one'],['field','The Field','Three field hands: short, good for Flow'],
  ['deep','The Deep Station','Ixet and two goblins'],[2,'Goblin pack','A runt, a skulker and a brute, in the street']];
let sec=null,btn=null,at='kitchen',skip=false,booted=false;
function fill(){if(sec){sec.querySelectorAll('input[data-fl]').forEach(c=>{c.checked=FEEL[c.dataset.fl];});sec.querySelectorAll('button[data-ff]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ff===String(at))));
    const s=FEEL.stat,e=sec.querySelector('[data-fs]');e.textContent=`This fight: ${s.links} Flow link${s.links===1?'':'s'}, ${s.queued} blow${s.queued===1?'':'s'} picked ahead, ${s.kills||0} special kill${s.kills===1?'':'s'}, ${s.cards} full card${s.cards===1?'':'s'}.`;}
  if(btn){const all=KEYS.every(k=>FEEL[k]),none=KEYS.every(k=>!FEEL[k]);btn.textContent=all?'New':none?'Old':'Mixed';btn.setAttribute('aria-pressed',String(all));btn.setAttribute('aria-label',all?'All six changes on. Tap to play as the game is now':'Tap to turn all six changes on');}}
const apply0=FEEL.apply;FEEL.sync=()=>apply0();function apply(){FLOW.cam=FEEL.cam;FLOW.link=FEEL.flow;apply0();keep();fill();}
function start(k){if(FEEL.reelOff)FEEL.reelOff(true);at=k;if(typeof k==='number'){flowStart(k);return;}
  if(S.story)storyQuit();storyMenu(false);S.auto=false;skip=true;storyGo(k);fill();}
FEEL.start=start;FEEL.again=()=>start(at);FEEL.apply=apply;
// (a test page keeps no night: its fights are started the way a chapter is picked, and Continue would point into one)
if(typeof saveWrite==='function')saveWrite=function(){return false;};
function build(){if(sec||!FLOW.panel||!FLOW.btn)return;
  FLOW.btn.textContent='Test';FLOW.btn.setAttribute('aria-label','Test options');
  btn=Object.assign(document.createElement('button'),{type:'button',id:'feelBtn',className:'fw-btn'});FLOW.btn.after(btn);
  btn.addEventListener('click',()=>{ensureAudio();const to=!KEYS.every(k=>FEEL[k]);for(const k of KEYS)FEEL[k]=to;apply();});
  const host=FLOW.panel.querySelector('.fw-in');sec=document.createElement('div');
  sec.innerHTML='<p class="fw-k">Fight feel test</p><p class="fw-t">Six changes to try. Switch one off to feel the game as it is now.</p><div class="fw-parts">'+
    PARTS.map(([k,n,d])=>`<label class="fw-part"><input type="checkbox" data-fl="${k}"><span><b>${n}</b><small>${d}</small></span></label>`).join('')+'</div><button type="button" class="fw-go" data-fc style="width:100%;margin-top:8px">Back to the fight</button><p class="feel-h">Watch</p><div class="feel-k"><button type="button" class="fw-go" data-fk="kills">All '+Object.keys(FEEL.KILLS).length+' special kills</button><button type="button" class="fw-go" data-fk="moves">All '+FEEL.items.ver().length+' versions</button></div><p class="feel-h">Special kills</p><div class="fw-ros feel-k">'+
    FEEL.items.kill().map(q=>`<button type="button" data-fk="${q.kill}"><b>${q.t}</b><small>${q.s}</small></button>`).join('')+'</div><p class="feel-h">Blows</p><div class="fw-ros feel-k">'+
    Object.entries(FEEL.VERS).filter(([k,V])=>V.n).map(([k,V])=>`<button type="button" data-fk="${k}"><b>${V.n}</b><small>${V.L.length} versions</small></button>`).join('')+'</div><p class="feel-h">Fight</p><div class="fw-ros">'+
    FIGHTS.map(([k,n,d])=>`<button type="button" data-ff="${k}"><b>${n}</b><small>${d}</small></button>`).join('')+'</div><p class="fw-t" data-fs style="margin-top:10px"></p>';
  host.insertBefore(sec,host.firstChild);
  sec.addEventListener('change',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.fl;if(!k)return;e.stopPropagation();FEEL[k]=!!e.target.checked;apply();});
  sec.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-fc]')){e.stopPropagation();if(FEEL.reelOff)FEEL.reelOff();flowPanel(false);return;}
    const w=e.target.closest&&e.target.closest('button[data-fk]');if(w){e.stopPropagation();ensureAudio();flowPanel(false);FEEL.watch(w.dataset.fk);return;}
    const b=e.target.closest&&e.target.closest('button[data-ff]');if(!b)return;e.stopPropagation();ensureAudio();const f=FIGHTS.find(x=>String(x[0])===b.dataset.ff);flowPanel(false);start(f[0]);});
  {const pf=flowPanelFill;flowPanelFill=function(){pf.apply(this,arguments);fill();};}
  fill();}
V11UI.tick.push(()=>{build();
  // the page opens on its fight, once the title is up to put away
  if(!booted&&typeof ST_UI!=='undefined'&&ST_UI.menu&&!ST_UI.menu.hidden){booted=true;start(at);}
  if(skip&&S.story){if(S.story.step==='fight')skip=false;else if(S.cut&&S.cut.skip)cutSkip();}});
})();
