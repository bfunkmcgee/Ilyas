// ===== THE LOADING TEST =====
// How long the picture stands still as each place comes up, on the screen, with a switch between the new loading and the old one.
// The old: nothing made ahead in the story, and the whole picture painted at full size before its bands. The switch loads the page
// again, so that neither way finds textures the other has made. Not part of the game's build (spike/load/build_load.py).
(function(){
'use strict';
const KEY='sk_loadtest';let old=false;try{old=localStorage.getItem(KEY)==='old';}catch(e){old=false;}
if(old){SCENE_WARM.from=Infinity;if(window.LayerTest)LayerTest.readSmall=false;}
const box=document.createElement('div');box.id='loadTest';
box.style.cssText='position:fixed;right:8px;top:calc(env(safe-area-inset-top,0px) + 64px);z-index:9999;max-width:220px;font:12px/1.4 ui-monospace,Menlo,monospace;color:#f2e6c8;background:rgba(10,9,8,.82);border:1px solid #6b5a34;border-radius:6px;padding:8px';
const head=document.createElement('button');head.type='button';head.style.cssText='all:unset;cursor:pointer;display:block;min-height:28px;color:#e6c675';
const body=document.createElement('div'),sw=document.createElement('button');sw.type='button';
sw.style.cssText='all:unset;cursor:pointer;display:block;box-sizing:border-box;width:100%;text-align:center;margin-top:6px;padding:10px 6px;border:1px solid #6b5a34;border-radius:4px;color:#f2e6c8';
sw.textContent=old?'Use new loading':'Use old loading';
sw.addEventListener('click',()=>{try{localStorage.setItem(KEY,old?'new':'old');}catch(e){/* no storage: the page comes back as it was */}location.reload();});
box.append(head,body,sw);document.body.appendChild(box);
let open=true;const rows=[];let cur=null;
head.addEventListener('click',()=>{open=!open;draw();});
const secs=ms=>(ms/1000).toFixed(2)+' s';
function draw(){head.textContent=(old?'OLD loading':'NEW loading')+(open?' (hide)':cur?' '+secs(cur.ms):'');
  body.hidden=sw.hidden=!open;body.style.display=sw.style.display=open?'block':'none';
  body.textContent='';if(!rows.length){body.textContent='Longest freeze shows here as each place loads.';return;}
  for(const r of rows.slice(-6)){const d=document.createElement('div');d.textContent=secs(r.ms)+'  '+r.name;body.appendChild(d);}}
// (a place's freeze: the longest time between two frames in its first four seconds)
const NAMES={outskirts:'Sundown road',crops:'The Field',chase:'The Avenue',highway:'Tower Road',roadblock:'Checkpoint',street:'Lamplight St',dining:'Dining Room',kitchen:'Kitchen',shaft:'Shaft',station:'Station',tunnel:'The Line',lobby:'Lobby',office:'Office',gondola:'Gondola',roof:'Roof',fall:'The Fall',yard:'Yard',stairs:'Stairs',shelf:'Shelf',backroom:'Back Room',sumproof:'Sump roof',sumpkitchen:'Sump kitchen'};
let last=0,skey=null;
function tick(now){const gap=last?now-last:0;last=now;const k=S.story?S.story.key:null;
  if(k!==skey){skey=k;cur=k?{name:NAMES[stageScene(STAGES[stageIx(k)])]||k,ms:0,t:now}:null;if(cur){rows.push(cur);draw();}}
  if(cur&&now-cur.t<4000+cur.ms&&gap>cur.ms&&gap<60000&&!document.hidden){cur.ms=gap;draw();}
  requestAnimationFrame(tick);}
document.addEventListener('visibilitychange',()=>{last=0;});
draw();requestAnimationFrame(tick);
})();
